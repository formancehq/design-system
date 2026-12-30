type TJson = Record<string, unknown>;

/**
 * A schema of a spec, ready to show. A schema with `ref` is a pointer to
 * `schemas[ref]`: its other fields win over the fields of the target.
 */
export type TApiSchema = {
  ref?: string;
  /** The display name of a schema that the spec names. */
  name?: string;
  type?: string;
  format?: string;
  description?: string;
  deprecated?: boolean;
  nullable?: boolean;
  readOnly?: boolean;
  writeOnly?: boolean;
  enum?: unknown[];
  const?: unknown;
  default?: unknown;
  example?: unknown;
  pattern?: string;
  minimum?: number;
  maximum?: number;
  exclusiveMinimum?: number;
  exclusiveMaximum?: number;
  multipleOf?: number;
  minLength?: number;
  maxLength?: number;
  minItems?: number;
  maxItems?: number;
  uniqueItems?: boolean;
  /** The properties of the target that a pointer makes required. */
  required?: string[];
  properties?: TApiField[];
  items?: TApiSchema;
  /** The schema of the values of a map, whose keys are free. */
  additionalProperties?: TApiSchema;
  /** The schemas of a `oneOf` or an `anyOf`. */
  variants?: TApiSchema[];
};

export type TApiDirection = 'request' | 'response';

export type TApiSchemas = Record<string, TApiSchema>;

export type TApiField = {
  name: string;
  required?: boolean;
  schema: TApiSchema;
};

export type TApiParameterLocation = 'path' | 'query' | 'header' | 'cookie';

export type TApiParameter = TApiField & { in: TApiParameterLocation };

export type TApiExample = { name: string; value: unknown };

export type TApiContent = {
  mediaType: string;
  schema?: TApiSchema;
  examples: TApiExample[];
};

export type TApiRequestBody = {
  description?: string;
  required?: boolean;
  contents: TApiContent[];
};

export type TApiResponse = {
  /** A status code, a range such as `4XX`, or `default`. */
  status: string;
  description?: string;
  headers: TApiField[];
  contents: TApiContent[];
};

export type TApiOperationSummary = {
  id: string;
  method: string;
  path: string;
  summary?: string;
  tags: string[];
  deprecated?: boolean;
};

export type TApiOperation = TApiOperationSummary & {
  description?: string;
  /** The OAuth scopes that the operation needs. */
  scopes: string[];
  parameters: TApiParameter[];
  requestBody?: TApiRequestBody;
  responses: TApiResponse[];
};

export type TApiOperationEntry = {
  operation: TApiOperation;
  schemas: TApiSchemas;
};

const METHODS = [
  'get',
  'put',
  'post',
  'delete',
  'options',
  'head',
  'patch',
  'trace',
];

const COPIED_KEYS = [
  'format',
  'description',
  'deprecated',
  'nullable',
  'readOnly',
  'writeOnly',
  'enum',
  'const',
  'default',
  'example',
  'pattern',
  'minimum',
  'maximum',
  'exclusiveMinimum',
  'exclusiveMaximum',
  'multipleOf',
  'minLength',
  'maxLength',
  'minItems',
  'maxItems',
  'uniqueItems',
] as const;

const SCHEMA_REF_PREFIX = '#/components/schemas/';

/** Marks a schema that the reader makes from the variants of two unions. */
const COMBINED_NAME_KEY = 'x-combined-name';

function isObject(value: unknown): value is TJson {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function toObject(value: unknown): TJson {
  return isObject(value) ? value : {};
}

function toObjects(value: unknown): TJson[] {
  return Array.isArray(value) ? value.filter(isObject) : [];
}

function toStrings(value: unknown): string[] {
  return Array.isArray(value)
    ? value.filter((item) => typeof item === 'string')
    : [];
}

function toText(value: unknown): string | undefined {
  return typeof value === 'string' && value.trim() ? value.trim() : undefined;
}

function decodePointer(segment: string): string {
  return segment
    .replace(/(?:%[\da-f]{2})+/gi, decodeURIComponent)
    .replace(/~1/g, '/')
    .replace(/~0/g, '~');
}

/** Follows the `$ref` of a node. The fields next to the `$ref` win. */
function dereference(document: TJson, node: TJson, seen: string[] = []): TJson {
  const { $ref: ref, ...siblings } = node;

  if (typeof ref !== 'string' || !ref.startsWith('#/') || seen.includes(ref)) {
    return node;
  }

  const target = ref
    .slice(2)
    .split('/')
    .map(decodePointer)
    .reduce<unknown>((value, key) => toObject(value)[key], document);

  return {
    ...dereference(document, toObject(target), [...seen, ref]),
    ...siblings,
  };
}

function getSchemaKey({ $ref: ref }: TJson): string | undefined {
  if (typeof ref !== 'string' || !ref.startsWith(SCHEMA_REF_PREFIX)) {
    return undefined;
  }

  const segment = ref.slice(SCHEMA_REF_PREFIX.length);

  return segment.includes('/') ? undefined : decodePointer(segment);
}

function hasContent(value: unknown): boolean {
  return Object.keys(toObject(value)).length > 0;
}

/** Whether a schema adds fields of its own to the schema that it points to. */
function hasOwnStructure(node: TJson): boolean {
  return (
    hasContent(node.properties) ||
    hasContent(node.items) ||
    hasContent(node.additionalProperties) ||
    getVariants(node).length > 0
  );
}

/** Reads a `$ref` with a structure next to it as an `allOf` of the two. */
function splitReference(node: TJson): TJson {
  const { $ref: ref, allOf, ...siblings } = node;
  const parts = toObjects(allOf);

  return typeof ref === 'string' && (hasOwnStructure(node) || parts.length > 0)
    ? { ...siblings, allOf: [{ $ref: ref }, ...parts] }
    : node;
}

function getComponentName(document: TJson, node: TJson): string | undefined {
  const key = getSchemaKey(node);

  return key === undefined
    ? undefined
    : (toText(dereference(document, node)['x-speakeasy-name-override']) ?? key);
}

function getVariants({ oneOf, anyOf }: TJson): TJson[] {
  return toObjects(oneOf ?? anyOf);
}

/** A value must follow both unions, so each variant is a pair. */
function combineUnions(document: TJson, first: TJson, second: TJson): TJson {
  const variants = getVariants(first);
  const others = getVariants(second);
  const hasOneUnion =
    variants.length === 0 ||
    others.length === 0 ||
    JSON.stringify(variants) === JSON.stringify(others);

  if (hasOneUnion) {
    return {};
  }

  return {
    anyOf: undefined,
    oneOf: variants.flatMap((variant) =>
      others.map((other) => {
        const names = [variant, other].map((node) =>
          getComponentName(document, node)
        );

        return {
          [COMBINED_NAME_KEY]: names.every(Boolean) ? names.join(' & ') : '',
          allOf: [variant, other],
        };
      })
    ),
  };
}

function readExample({ example, examples }: TJson): unknown {
  return example ?? (Array.isArray(examples) ? examples[0] : undefined);
}

/**
 * The example of one part does not have the properties of the other parts, so
 * its values go to the properties.
 */
function spreadPartExamples(merged: TJson, parts: TJson[], own: TJson): TJson {
  const { example: _example, examples: _examples, ...schema } = merged;
  const ownExample = readExample(own);

  if (ownExample !== undefined) {
    return { ...schema, example: ownExample };
  }

  const values: TJson = Object.assign(
    {},
    ...parts.map((part) => toObject(readExample(part)))
  );

  return {
    ...schema,
    properties: Object.fromEntries(
      Object.entries(toObject(merged.properties)).map(([name, property]) => [
        name,
        Object.hasOwn(values, name)
          ? { ...toObject(property), example: values[name] }
          : property,
      ])
    ),
  };
}

/** Merges the parts of an `allOf`, at any depth, into one schema. */
function mergeAllOf(document: TJson, raw: TJson, seen: string[] = []): TJson {
  const node = splitReference(raw);
  const ref = typeof node.$ref === 'string' ? node.$ref : undefined;

  if (ref && seen.includes(ref)) {
    return {};
  }

  const nextSeen = ref ? [...seen, ref] : seen;
  const { allOf, ...own } = dereference(document, node);
  // A pair does not make new pairs, so recursive unions stay finite.
  const isPair = COMBINED_NAME_KEY in node;
  const parts = toObjects(allOf).map((part) =>
    mergeAllOf(document, part, nextSeen)
  );
  const merged = [...parts, own].reduce<TJson>(
    (merged, part) => ({
      ...merged,
      ...part,
      ...(isPair ? {} : combineUnions(document, merged, part)),
      ...(merged.properties || part.properties
        ? {
            properties: {
              ...toObject(merged.properties),
              ...toObject(part.properties),
            },
          }
        : {}),
      ...(merged.required || part.required
        ? {
            required: [
              ...toStrings(merged.required),
              ...toStrings(part.required),
            ],
          }
        : {}),
    }),
    {}
  );
  const isComposed =
    [...parts, own].filter(({ properties }) => properties).length > 1;

  return isComposed ? spreadPartExamples(merged, parts, own) : merged;
}

function copyFacts(node: TJson): TApiSchema {
  const facts: TJson = {};

  for (const key of COPIED_KEYS) {
    if (node[key] !== undefined) {
      facts[key] = node[key];
    }
  }

  if (facts.example === undefined && Array.isArray(node.examples)) {
    facts.example = node.examples[0];
  }

  // In OpenAPI 3.0, an exclusive bound is a boolean next to the bound.
  for (const [bound, exclusiveBound] of [
    ['minimum', 'exclusiveMinimum'],
    ['maximum', 'exclusiveMaximum'],
  ] as const) {
    if (facts[exclusiveBound] === true) {
      facts[exclusiveBound] = facts[bound];
      delete facts[bound];
    } else if (facts[exclusiveBound] === false) {
      delete facts[exclusiveBound];
    }
  }

  return facts as TApiSchema;
}

function readType(node: TJson): Pick<TApiSchema, 'type' | 'nullable'> {
  if (Array.isArray(node.type)) {
    const types = toStrings(node.type).filter((type) => type !== 'null');

    return {
      type: types.join(' | '),
      ...(node.type.includes('null') && { nullable: true }),
    };
  }

  if (typeof node.type === 'string') {
    return { type: node.type };
  }

  if (node.properties || node.additionalProperties) {
    return { type: 'object' };
  }

  return node.items ? { type: 'array' } : {};
}

function createReader(document: TJson) {
  const schemas = new Map<string, TApiSchema>();
  const components = toObject(toObject(document.components).schemas);
  const openKeys = new Map<string, string>();
  const recursiveKeys = new Set<string>();
  let inlineCount = 0;

  /** Reads a schema without a name. When it contains itself, it gets a `ref`. */
  function readUnnamed(node: TJson): TApiSchema {
    // The merges make new objects, so the content identifies a schema.
    const content = JSON.stringify(node);
    const name =
      toText(node[COMBINED_NAME_KEY]) ?? toText(node.title) ?? 'recursive';
    const openKey = openKeys.get(content);

    if (openKey !== undefined) {
      recursiveKeys.add(openKey);

      return { ref: openKey, name };
    }

    const key = `inline:${inlineCount}`;
    inlineCount += 1;
    openKeys.set(content, key);
    const schema = readInline(node);
    openKeys.delete(content);

    if (!recursiveKeys.has(key)) {
      return schema;
    }

    schemas.set(key, schema);

    return { ref: key, name };
  }

  function readReference(key: string, siblings: TJson): TApiSchema {
    const target = toObject(components[key]);
    const required = toStrings(siblings.required);

    if (!schemas.has(key)) {
      // The entry exists before its fields are read, so a cycle ends here.
      schemas.set(key, {});
      schemas.set(key, readInline(target));
    }

    return {
      ref: key,
      name: toText(target['x-speakeasy-name-override']) ?? key,
      ...copyFacts(siblings),
      ...(required.length > 0 && { required }),
    };
  }

  function readSchema(raw: TJson): TApiSchema {
    const node = splitReference(raw);
    const key = getSchemaKey(node);

    if (key !== undefined) {
      return readReference(key, node);
    }

    const parts = toObjects(node.allOf);
    const onlyKey =
      parts.length === 1 &&
      splitReference(parts[0]!) === parts[0] &&
      getSchemaKey(parts[0]!);

    // The usual way to add a description to a `$ref` in OpenAPI 3.0.
    if (onlyKey && !hasOwnStructure(node)) {
      return readReference(onlyKey, node);
    }

    return readUnnamed(node);
  }

  function readFields(node: TJson): TApiField[] {
    const required = toStrings(node.required);

    return Object.entries(toObject(node.properties)).map(([name, value]) => ({
      name,
      ...(required.includes(name) && { required: true }),
      schema: readSchema(toObject(value)),
    }));
  }

  function readInline(raw: TJson): TApiSchema {
    const node = mergeAllOf(document, raw);
    const properties = readFields(node);
    const variants = getVariants(node);
    const values = node.additionalProperties;
    const name = toText(raw[COMBINED_NAME_KEY]);

    return {
      ...(name && { name }),
      ...copyFacts(node),
      ...readType(node),
      ...(properties.length > 0 && { properties }),
      ...(isObject(node.items) && { items: readSchema(node.items) }),
      ...(isObject(values) && { additionalProperties: readSchema(values) }),
      ...(values === true && { additionalProperties: {} }),
      ...(variants.length > 0 && { variants: variants.map(readSchema) }),
    };
  }

  function readExamples(node: TJson): TApiExample[] {
    // An example with only an `externalValue` has no value to show.
    const examples = Object.entries(toObject(node.examples))
      .map(([name, example]) => ({
        name: toText(toObject(example).summary) ?? name,
        value: dereference(document, toObject(example)).value,
      }))
      .filter(({ value }) => value !== undefined);

    return node.example === undefined
      ? examples
      : [{ name: 'Example', value: node.example }, ...examples];
  }

  function readContents(value: unknown): TApiContent[] {
    return Object.entries(toObject(value)).map(([mediaType, raw]) => {
      const content = toObject(raw);

      return {
        mediaType,
        ...(isObject(content.schema) && { schema: readSchema(content.schema) }),
        examples: readExamples(content),
      };
    });
  }

  /** Reads a parameter or a header: its own facts win over its schema. */
  function readField(name: string, node: TJson): TApiField {
    // A parameter has a `schema`, or a `content` with one media type.
    const [content] = readContents(node.content);
    const [example] = [...readExamples(node), ...(content?.examples ?? [])];

    return {
      name,
      ...(node.required === true && { required: true }),
      schema: {
        ...(content?.schema ?? readSchema(toObject(node.schema))),
        ...copyFacts({
          description: node.description,
          deprecated: node.deprecated,
          example: example?.value,
        }),
      },
    };
  }

  function readParameters(pathItem: TJson, operation: TJson): TApiParameter[] {
    const parameters = new Map<string, TApiParameter>();

    for (const raw of [
      ...toObjects(pathItem.parameters),
      ...toObjects(operation.parameters),
    ]) {
      const node = dereference(document, raw);
      const location = node.in as TApiParameterLocation;
      const name = String(node.name);

      parameters.set(`${location}:${name}`, {
        ...readField(name, node),
        in: location,
      });
    }

    return [...parameters.values()];
  }

  function readRequestBody(value: unknown): TApiRequestBody | undefined {
    if (!isObject(value)) {
      return undefined;
    }

    const body = dereference(document, value);

    return {
      description: toText(body.description),
      required: body.required === true,
      contents: readContents(body.content),
    };
  }

  function readResponses(value: unknown): TApiResponse[] {
    return Object.entries(toObject(value)).map(([status, raw]) => {
      const response = dereference(document, toObject(raw));

      return {
        status,
        description: toText(response.description),
        headers: Object.entries(toObject(response.headers)).map(
          ([name, header]) =>
            readField(name, dereference(document, toObject(header)))
        ),
        contents: readContents(response.content),
      };
    });
  }

  return {
    getSchemas: (): TApiSchemas => Object.fromEntries(schemas),
    readParameters,
    readRequestBody,
    readResponses,
  };
}

function* iterateOperations(document: TJson) {
  for (const [path, rawPathItem] of Object.entries(toObject(document.paths))) {
    const pathItem = dereference(document, toObject(rawPathItem));

    for (const method of METHODS) {
      const operation = pathItem[method];

      if (isObject(operation) && typeof operation.operationId === 'string') {
        const summary: TApiOperationSummary = {
          id: operation.operationId,
          method: method.toUpperCase(),
          path,
          summary: toText(operation.summary),
          tags: toStrings(operation.tags),
          ...(operation.deprecated === true && { deprecated: true }),
        };

        yield { summary, operation, pathItem };
      }
    }
  }
}

/** Lists the operations of an OpenAPI document that have an `operationId`. */
export function listOperations(document: object): TApiOperationSummary[] {
  return Array.from(
    iterateOperations(document as TJson),
    ({ summary }) => summary
  );
}

/**
 * Reads one operation, with only the schemas that it can reach, so the result
 * is small enough to send to a client component.
 */
export function readOperation(
  document: object,
  operationId: string
): TApiOperationEntry | null {
  const root = document as TJson;

  for (const { summary, operation, pathItem } of iterateOperations(root)) {
    if (summary.id !== operationId) {
      continue;
    }

    const reader = createReader(root);
    const security = toObjects(operation.security ?? root.security);

    return {
      operation: {
        ...summary,
        description: toText(operation.description),
        scopes: [
          ...new Set(
            security.flatMap((scheme) =>
              Object.values(scheme).flatMap(toStrings)
            )
          ),
        ],
        parameters: reader.readParameters(pathItem, operation),
        requestBody: reader.readRequestBody(operation.requestBody),
        responses: reader.readResponses(operation.responses),
      },
      schemas: reader.getSchemas(),
    };
  }

  return null;
}

const PARAMETER_GROUPS: { location: TApiParameterLocation; title: string }[] = [
  { location: 'path', title: 'Path parameters' },
  { location: 'query', title: 'Query parameters' },
  { location: 'header', title: 'Header parameters' },
  { location: 'cookie', title: 'Cookie parameters' },
];

/** Groups parameters by location, without the empty groups. */
export function groupParameters(parameters: TApiParameter[]) {
  return PARAMETER_GROUPS.map(({ location, title }) => ({
    location,
    title,
    parameters: parameters.filter((parameter) => parameter.in === location),
  })).filter((group) => group.parameters.length > 0);
}

/** Gives the schema that a `ref` points to. The fields of the pointer win. */
export function resolveSchema(
  schema: TApiSchema,
  schemas: TApiSchemas
): TApiSchema {
  if (schema.ref === undefined) {
    return schema;
  }

  const resolved = { ...schemas[schema.ref], ...schema };
  const { required, properties } = resolved;

  return required && properties
    ? {
        ...resolved,
        properties: properties.map((field) =>
          required.includes(field.name) ? { ...field, required: true } : field
        ),
      }
    : resolved;
}

/** Gives a short name for the type: `V2Posting[]`, `string (date-time)`. */
export function getSchemaLabel(
  schema: TApiSchema,
  schemas: TApiSchemas
): string {
  if (schema.name) {
    return schema.name;
  }

  const { type, format, items, variants, additionalProperties, properties } =
    resolveSchema(schema, schemas);

  if (items) {
    return `${getSchemaLabel(items, schemas)}[]`;
  }

  if (variants) {
    return 'one of';
  }

  if (additionalProperties && !properties) {
    return `map of ${getSchemaLabel(additionalProperties, schemas)}`;
  }

  return format ? `${type} (${format})` : (type ?? 'any');
}

function buildNumberExample({
  type,
  minimum = -Infinity,
  exclusiveMinimum = -Infinity,
  maximum = Infinity,
  exclusiveMaximum = Infinity,
  multipleOf,
}: TApiSchema): number {
  const step = multipleOf ?? (type === 'integer' ? 1 : undefined);
  const lower = Math.max(minimum, exclusiveMinimum);
  const upper = Math.min(maximum, exclusiveMaximum);
  const candidates =
    step === undefined
      ? [
          minimum,
          exclusiveMinimum + 1,
          0,
          maximum,
          exclusiveMaximum - 1,
          (lower + upper) / 2,
        ]
      : [
          Math.ceil(minimum / step),
          Math.floor(exclusiveMinimum / step) + 1,
          0,
          Math.floor(maximum / step),
          Math.ceil(exclusiveMaximum / step) - 1,
        ].map((count) => count * step);

  // An absent bound is infinite, and the strict comparisons refuse it.
  return (
    candidates.find(
      (value) =>
        value >= minimum &&
        value > exclusiveMinimum &&
        value <= maximum &&
        value < exclusiveMaximum
    ) ?? 0
  );
}

function buildPrimitiveExample(schema: TApiSchema): unknown {
  switch (schema.type) {
    case 'integer':
    case 'number':
      return buildNumberExample(schema);
    case 'boolean':
      return false;
    case 'object':
      return {};
    case 'array':
      return [];
    case 'string':
      return schema.format === 'date-time' ? '2026-01-01T00:00:00Z' : 'string';
    default:
      return null;
  }
}

/** Gives the documented examples, or one that is built from the schema. */
export function getContentExamples(
  { schema, examples }: TApiContent,
  schemas: TApiSchemas,
  direction: TApiDirection
): TApiExample[] {
  return examples.length > 0 || !schema
    ? examples
    : [{ name: 'Example', value: buildExample(schema, schemas, direction) }];
}

/**
 * Builds a value that follows a schema, from its examples and its defaults.
 * It leaves out the deprecated properties, the read-only properties of a
 * request and the write-only properties of a response.
 */
export function buildExample(
  schema: TApiSchema,
  schemas: TApiSchemas,
  direction: TApiDirection = 'request',
  parents: string[] = []
): unknown {
  const resolved = resolveSchema(schema, schemas);
  const { ref } = schema;
  const isCycle = ref !== undefined && parents.includes(ref);
  const nextParents = ref === undefined ? parents : [...parents, ref];

  if (resolved.const !== undefined) {
    return resolved.const;
  }

  if (resolved.example !== undefined) {
    return resolved.example;
  }

  if (resolved.default !== undefined) {
    return resolved.default;
  }

  if (resolved.enum) {
    return resolved.enum[0];
  }

  if (isCycle) {
    return buildPrimitiveExample(resolved);
  }

  if (resolved.properties) {
    const shared = Object.fromEntries(
      resolved.properties
        .map((field) => ({
          ...field,
          resolved: resolveSchema(field.schema, schemas),
        }))
        .filter(
          ({ resolved: { deprecated, readOnly, writeOnly } }) =>
            !deprecated && !(direction === 'request' ? readOnly : writeOnly)
        )
        .map((field) => [
          field.name,
          buildExample(field.schema, schemas, direction, nextParents),
        ])
    );
    const [variant] = resolved.variants ?? [];
    const variantExample =
      variant && buildExample(variant, schemas, direction, nextParents);

    return isObject(variantExample) ? { ...shared, ...variantExample } : shared;
  }

  if (resolved.variants) {
    return buildExample(resolved.variants[0]!, schemas, direction, nextParents);
  }

  if (resolved.items) {
    const { items, minItems = 1, maxItems = Infinity } = resolved;
    const isItemCycle =
      items.ref !== undefined && nextParents.includes(items.ref);
    const length = isItemCycle ? 0 : Math.min(Math.max(minItems, 1), maxItems);

    return Array.from({ length }, () =>
      buildExample(items, schemas, direction, nextParents)
    );
  }

  return buildPrimitiveExample(resolved);
}
