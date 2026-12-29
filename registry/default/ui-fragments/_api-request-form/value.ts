import { isJsonMediaType } from '@/registry/default/lib/json-text';
import {
  buildExample,
  resolveSchema,
  type TApiContent,
  type TApiOperation,
  type TApiParameter,
  type TApiSchemas,
} from '@/registry/default/lib/openapi';

export type TApiRequestFormValue = {
  /** Keyed by `${in}:${name}`. An empty string means that it is not set. */
  parameters: Record<string, string>;
  mediaType?: string;
  body: string;
};

export type TApiRequestFormErrors = {
  parameters: Record<string, string>;
  body?: string;
};

export function getParameterKey(parameter: TApiParameter): string {
  return `${parameter.in}:${parameter.name}`;
}

/** Writes an example, a default or an enum value the way a user types it. */
export function toFieldText(value: unknown): string {
  if (value === undefined || value === null) {
    return '';
  }

  if (Array.isArray(value)) {
    return value.map(toFieldText).join(',');
  }

  return typeof value === 'object' ? JSON.stringify(value) : String(value);
}

export function getBodyExample(
  content: TApiContent,
  schemas: TApiSchemas
): string {
  const [documented] = content.examples;

  if (!documented && !content.schema) {
    return '';
  }

  const example = documented
    ? documented.value
    : buildExample(content.schema!, schemas);

  return typeof example === 'string' && !isJsonMediaType(content.mediaType)
    ? example
    : JSON.stringify(example, null, 2);
}

export function getInitialApiRequestFormValue(
  operation: TApiOperation,
  schemas: TApiSchemas
): TApiRequestFormValue {
  const content = operation.requestBody?.contents[0];

  return {
    parameters: Object.fromEntries(
      operation.parameters.map((parameter) => {
        const schema = resolveSchema(parameter.schema, schemas);

        return [
          getParameterKey(parameter),
          parameter.required
            ? toFieldText(schema.const ?? schema.example ?? schema.default)
            : '',
        ];
      })
    ),
    mediaType: content?.mediaType,
    body: content ? getBodyExample(content, schemas) : '',
  };
}

/** The content that the form shows: the first one when the media type is unknown. */
export function getSelectedContent(
  { requestBody }: TApiOperation,
  { mediaType }: TApiRequestFormValue
): TApiContent | undefined {
  return (
    requestBody?.contents.find((content) => content.mediaType === mediaType) ??
    requestBody?.contents[0]
  );
}

function getJsonError(text: string): string | undefined {
  try {
    JSON.parse(text);

    return undefined;
  } catch (error) {
    return error instanceof Error ? error.message : String(error);
  }
}

export function getBodyError(
  operation: TApiOperation,
  value: TApiRequestFormValue
): string | undefined {
  const content = getSelectedContent(operation, value);

  if (!content) {
    return undefined;
  }

  if (!value.body.trim()) {
    return operation.requestBody?.required
      ? 'The body is required.'
      : undefined;
  }

  const jsonError = isJsonMediaType(content.mediaType)
    ? getJsonError(value.body)
    : undefined;

  return jsonError && `Invalid JSON: ${jsonError}`;
}

export function getApiRequestFormErrors(
  operation: TApiOperation,
  value: TApiRequestFormValue
): TApiRequestFormErrors {
  return {
    parameters: Object.fromEntries(
      operation.parameters
        .filter(
          (parameter) =>
            parameter.required &&
            !value.parameters[getParameterKey(parameter)]?.trim()
        )
        .map((parameter) => [
          getParameterKey(parameter),
          `${parameter.name} is required.`,
        ])
    ),
    body: getBodyError(operation, value),
  };
}
