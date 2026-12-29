'use client';

import { ChevronRight } from 'lucide-react';
import {
  type FormEvent,
  type KeyboardEvent,
  useId,
  useRef,
  useState,
} from 'react';
import { flushSync } from 'react-dom';

import { cn } from '@/lib/utils';
import { formatJson, isJsonMediaType } from '@/registry/default/lib/json-text';
import {
  getSchemaLabel,
  groupParameters,
  resolveSchema,
  type TApiContent,
  type TApiOperation,
  type TApiParameter,
  type TApiSchema,
  type TApiSchemas,
} from '@/registry/default/lib/openapi';
import {
  getBodyError,
  getBodyExample,
  getParameterKey,
  getApiRequestFormErrors,
  toFieldText,
  type TApiRequestFormValue,
} from '@/registry/default/ui-fragments/_api-request-form/value';
import { ApiSchemaDescription } from '@/registry/default/ui-fragments/api-schema-tree';
import { Badge } from '@/registry/default/ui/badge';
import { Button } from '@/registry/default/ui/button';
import {
  CodeEditor,
  type TMonacoEditorInstance,
} from '@/registry/default/ui/code/code-editor';
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from '@/registry/default/ui/collapsible';
import {
  Field,
  FieldContent,
  FieldError,
  FieldLabel,
  FieldLegend,
  FieldSet,
} from '@/registry/default/ui/field';
import { Input } from '@/registry/default/ui/input';
import { Kbd, KbdGroup } from '@/registry/default/ui/kbd';
import {
  SectionLabel,
  sectionLabelVariants,
} from '@/registry/default/ui/section-label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/registry/default/ui/select';

const MAX_OPEN_OPTIONAL_PARAMETERS = 4;

const EDITOR_LINE_HEIGHT = 21;
const EDITOR_PADDING = 26;
const MIN_EDITOR_LINES = 5;
const MAX_EDITOR_LINES = 20;

type TControlProps = {
  id: string;
  schema: TApiSchema;
  value: string;
  isRequired: boolean;
  isInvalid: boolean;
  describedBy?: string;
  onValueChange: (value: string) => void;
};

function getOptions({ enum: values, type }: TApiSchema): string[] | undefined {
  if (values) {
    return values.filter((value) => value !== null).map(toFieldText);
  }

  return type === 'boolean' ? ['true', 'false'] : undefined;
}

function getInputMode(type?: string) {
  switch (type) {
    case 'integer':
      return 'numeric';
    case 'number':
      return 'decimal';
    default:
      return undefined;
  }
}

function OptionSelect({
  id,
  options,
  value,
  isRequired,
  isInvalid,
  describedBy,
  onValueChange,
}: Omit<TControlProps, 'schema'> & { options: string[] }) {
  return (
    <Select
      value={value || null}
      onValueChange={(next) => onValueChange(next ?? '')}
    >
      <SelectTrigger
        id={id}
        font="mono"
        aria-required={isRequired}
        aria-invalid={isInvalid}
        aria-describedby={describedBy}
      >
        <SelectValue placeholder={isRequired ? 'Select a value' : 'Not set'} />
      </SelectTrigger>
      <SelectContent>
        {!isRequired && (
          <SelectItem
            value={null}
            font="mono"
            className="text-muted-foreground"
          >
            Not set
          </SelectItem>
        )}
        {options.map((option) => (
          <SelectItem key={option} value={option} font="mono">
            {option}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}

function ParameterControl({ schema, ...props }: TControlProps) {
  const options = getOptions(schema);

  if (options) {
    return <OptionSelect {...props} options={options} />;
  }

  const example = toFieldText(schema.example);

  return (
    <Input
      id={props.id}
      font="mono"
      value={props.value}
      onChange={(event) => props.onValueChange(event.target.value)}
      placeholder={example && `e.g. ${example}`}
      inputMode={getInputMode(schema.type)}
      autoComplete="off"
      autoCapitalize="none"
      spellCheck={false}
      aria-required={props.isRequired}
      aria-invalid={props.isInvalid}
      aria-describedby={props.describedBy}
    />
  );
}

function RequiredMark() {
  return (
    <span aria-hidden className="text-destructive-foreground">
      *
    </span>
  );
}

type TParameterFieldProps = {
  id: string;
  parameter: TApiParameter;
  schemas: TApiSchemas;
  value: string;
  error?: string;
  onValueChange: (value: string) => void;
};

function ParameterField({
  id,
  parameter,
  schemas,
  value,
  error,
  onValueChange,
}: TParameterFieldProps) {
  const schema = resolveSchema(parameter.schema, schemas);
  const defaultText = toFieldText(schema.default);
  const typeId = `${id}-type`;
  const descriptionId = `${id}-description`;
  const errorId = `${id}-error`;

  return (
    <Field
      data-invalid={error !== undefined}
      className="gap-1.5 @lg/api-request-form:grid @lg/api-request-form:grid-cols-2 @lg/api-request-form:gap-x-6"
    >
      <FieldContent className="min-w-0 gap-1">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
          <FieldLabel
            htmlFor={id}
            className="min-w-0 gap-1 font-mono break-all"
          >
            {parameter.name}
            {parameter.required && <RequiredMark />}
          </FieldLabel>
          <span id={typeId} className="font-mono text-xs text-muted-foreground">
            {getSchemaLabel(parameter.schema, schemas)}
            {defaultText && ` · default ${defaultText}`}
          </span>
          {schema.deprecated && (
            <Badge variant="warning" size="sm" casing="normal">
              deprecated
            </Badge>
          )}
        </div>
        {schema.description && (
          <div id={descriptionId} className="line-clamp-2">
            <ApiSchemaDescription>{schema.description}</ApiSchemaDescription>
          </div>
        )}
      </FieldContent>
      <div className="flex min-w-0 flex-col gap-1.5">
        <ParameterControl
          id={id}
          schema={schema}
          value={value}
          isRequired={parameter.required ?? false}
          isInvalid={error !== undefined}
          describedBy={[
            error && errorId,
            typeId,
            schema.description && descriptionId,
          ]
            .filter(Boolean)
            .join(' ')}
          onValueChange={onValueChange}
        />
        {error && (
          <FieldError id={errorId} className="text-xs">
            {error}
          </FieldError>
        )}
      </div>
    </Field>
  );
}

type TParameterFieldsProps = {
  idPrefix: string;
  parameters: TApiParameter[];
  schemas: TApiSchemas;
  values: Record<string, string>;
  errors: Record<string, string>;
  onParameterChange: (key: string, value: string) => void;
};

function ParameterFields({
  idPrefix,
  parameters,
  schemas,
  values,
  errors,
  onParameterChange,
}: TParameterFieldsProps) {
  return parameters.map((parameter) => {
    const key = getParameterKey(parameter);

    return (
      <ParameterField
        key={key}
        id={`${idPrefix}-${key}`}
        parameter={parameter}
        schemas={schemas}
        value={values[key] ?? ''}
        error={errors[key]}
        onValueChange={(value) => onParameterChange(key, value)}
      />
    );
  });
}

function OptionalParameters(props: TParameterFieldsProps) {
  const { parameters, values } = props;
  const setCount = parameters.filter(
    (parameter) => values[getParameterKey(parameter)]
  ).length;

  return (
    <Collapsible defaultOpen={setCount > 0}>
      <CollapsibleTrigger
        render={
          <Button
            variant="outline"
            size="sm"
            className="group w-full justify-start gap-2 px-2"
          />
        }
      >
        <ChevronRight className="size-3.5 transition-transform group-aria-expanded:rotate-90" />
        {parameters.length} optional
        {setCount > 0 && (
          <span className="ml-auto font-mono text-xs text-muted-foreground">
            {setCount} set
          </span>
        )}
      </CollapsibleTrigger>
      <CollapsibleContent>
        <div className="flex flex-col gap-4 pt-4">
          <ParameterFields {...props} />
        </div>
      </CollapsibleContent>
    </Collapsible>
  );
}

function ParameterGroup({
  title,
  parameters,
  ...props
}: TParameterFieldsProps & { title: string }) {
  const required = parameters.filter((parameter) => parameter.required);
  const optional = parameters.filter((parameter) => !parameter.required);
  const Optional =
    optional.length > MAX_OPEN_OPTIONAL_PARAMETERS
      ? OptionalParameters
      : ParameterFields;

  return (
    <FieldSet className="min-w-0 gap-4">
      <FieldLegend
        className={cn(sectionLabelVariants(), 'data-[variant=legend]:text-xs')}
      >
        {title}
      </FieldLegend>
      <ParameterFields {...props} parameters={required} />
      {optional.length > 0 && <Optional {...props} parameters={optional} />}
    </FieldSet>
  );
}

function MediaTypeSelect({
  contents,
  value,
  onValueChange,
}: {
  contents: TApiContent[];
  value: string;
  onValueChange: (content: TApiContent) => void;
}) {
  return (
    <Select
      value={value}
      onValueChange={(next) => {
        const content = contents.find(({ mediaType }) => mediaType === next);

        if (content) {
          onValueChange(content);
        }
      }}
    >
      <SelectTrigger
        size="sm"
        font="mono"
        aria-label="Media type"
        className="w-auto min-w-0 px-2 text-xs"
      >
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        {contents.map(({ mediaType }) => (
          <SelectItem
            key={mediaType}
            value={mediaType}
            font="mono"
            className="text-xs"
          >
            {mediaType}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}

function getEditorLanguage(mediaType: string) {
  if (isJsonMediaType(mediaType)) {
    return 'json';
  }

  return /yaml/i.test(mediaType) ? 'yaml' : 'plaintext';
}

function getEditorHeight(body: string): number {
  const lines = Math.min(
    MAX_EDITOR_LINES,
    Math.max(MIN_EDITOR_LINES, body.split('\n').length)
  );

  return lines * EDITOR_LINE_HEIGHT + EDITOR_PADDING;
}

type TBodyFieldProps = {
  id: string;
  contents: TApiContent[];
  content: TApiContent;
  schemas: TApiSchemas;
  body: string;
  isRequired: boolean;
  error?: string;
  onBodyChange: (body: string, mediaType: string) => void;
  onEditorReady: (editor: TMonacoEditorInstance) => void;
};

function BodyField({
  id,
  contents,
  content,
  schemas,
  body,
  isRequired,
  error,
  onBodyChange,
  onEditorReady,
}: TBodyFieldProps) {
  const { mediaType } = content;
  const isJson = isJsonMediaType(mediaType);
  const labelId = `${id}-label`;
  const hintId = `${id}-hint`;
  const errorId = `${id}-error`;

  const handleMediaTypeChange = (next: TApiContent) => {
    const isEdited = body !== getBodyExample(content, schemas);

    onBodyChange(
      isEdited ? body : getBodyExample(next, schemas),
      next.mediaType
    );
  };

  return (
    <div
      role="group"
      aria-labelledby={labelId}
      aria-describedby={error ? `${errorId} ${hintId}` : hintId}
      className="group/body relative mb-2 flex min-w-0 flex-col gap-2"
    >
      <div className="flex flex-wrap items-center gap-2">
        <SectionLabel id={labelId}>
          Body
          {isRequired && (
            <>
              {' '}
              <RequiredMark />
              <span className="sr-only">required</span>
            </>
          )}
        </SectionLabel>
        {contents.length > 1 ? (
          <MediaTypeSelect
            contents={contents}
            value={mediaType}
            onValueChange={handleMediaTypeChange}
          />
        ) : (
          <span className="font-mono text-xs text-muted-foreground">
            {mediaType}
          </span>
        )}
        <div className="ml-auto flex gap-1">
          {isJson && (
            <Button
              variant="ghost"
              size="sm"
              className="px-2 text-xs"
              disabled={error !== undefined}
              onClick={() => onBodyChange(formatJson(body), mediaType)}
            >
              Format
            </Button>
          )}
          <Button
            variant="ghost"
            size="sm"
            className="px-2 text-xs"
            onClick={() =>
              onBodyChange(getBodyExample(content, schemas), mediaType)
            }
          >
            Reset
          </Button>
        </div>
      </div>
      <div style={{ height: getEditorHeight(body) }}>
        <CodeEditor
          fill
          value={body}
          language={getEditorLanguage(mediaType)}
          onChange={(next) => onBodyChange(next, mediaType)}
          onEditorReady={onEditorReady}
          className={cn('overflow-hidden', error && 'border-destructive')}
        />
      </div>
      {error && (
        <FieldError
          id={errorId}
          role="status"
          className="text-xs wrap-anywhere"
        >
          {error}
        </FieldError>
      )}
      <p
        id={hintId}
        className="invisible absolute inset-x-0 top-full truncate pt-1 text-xs text-muted-foreground group-focus-within/body:visible"
      >
        Ctrl+M (Mac: Ctrl+Shift+M) lets Tab leave the editor.
      </p>
    </div>
  );
}

type TApiRequestFormProps = {
  operation: TApiOperation;
  schemas: TApiSchemas;
  value: TApiRequestFormValue;
  onValueChange: (value: TApiRequestFormValue) => void;
  onSubmit: (value: TApiRequestFormValue) => void;
  isPending?: boolean;
  submitLabel?: string;
  className?: string;
};

function ApiRequestForm({
  operation,
  schemas,
  value,
  onValueChange,
  onSubmit,
  isPending = false,
  submitLabel = 'Send request',
  className,
}: TApiRequestFormProps) {
  const id = useId();
  const editorRef = useRef<TMonacoEditorInstance | null>(null);
  const [rejectedOperationId, setRejectedOperationId] = useState<string>();

  const contents = operation.requestBody?.contents ?? [];
  const content =
    contents.find(({ mediaType }) => mediaType === value.mediaType) ??
    contents[0];
  const parameterErrors =
    rejectedOperationId === operation.id
      ? getApiRequestFormErrors(operation, value).parameters
      : {};

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (isPending) {
      return;
    }

    const errors = getApiRequestFormErrors(operation, value);
    const hasParameterError = Object.keys(errors.parameters).length > 0;

    if (!hasParameterError && !errors.body) {
      setRejectedOperationId(undefined);
      onSubmit(value);

      return;
    }

    const form = event.currentTarget;
    flushSync(() => setRejectedOperationId(operation.id));

    if (hasParameterError) {
      form.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus();
    } else {
      editorRef.current?.focus();
    }
  };

  const handleKeyDownCapture = (event: KeyboardEvent<HTMLFormElement>) => {
    if (event.key !== 'Enter' || !(event.ctrlKey || event.metaKey)) {
      return;
    }

    event.preventDefault();
    event.stopPropagation();

    if (!event.repeat) {
      event.currentTarget.requestSubmit();
    }
  };

  return (
    <form
      noValidate
      aria-busy={isPending}
      onSubmit={handleSubmit}
      onKeyDownCapture={handleKeyDownCapture}
      className={cn(
        '@container/api-request-form flex w-full min-w-0 flex-col gap-6',
        className
      )}
    >
      {groupParameters(operation.parameters).map((group) => (
        <ParameterGroup
          key={`${operation.id}-${group.location}`}
          title={group.title}
          idPrefix={id}
          parameters={group.parameters}
          schemas={schemas}
          values={value.parameters}
          errors={parameterErrors}
          onParameterChange={(key, next) =>
            onValueChange({
              ...value,
              parameters: { ...value.parameters, [key]: next },
            })
          }
        />
      ))}
      {content && (
        <BodyField
          id={`${id}-body`}
          contents={contents}
          content={content}
          schemas={schemas}
          body={value.body}
          isRequired={operation.requestBody?.required ?? false}
          error={getBodyError(operation, value)}
          onBodyChange={(body, mediaType) =>
            onValueChange({ ...value, body, mediaType })
          }
          onEditorReady={(editor) => {
            editorRef.current = editor;
          }}
        />
      )}
      <div className="flex items-center gap-3">
        <Button
          type="submit"
          disabled={isPending}
          focusableWhenDisabled
          loading={isPending}
          aria-keyshortcuts="Control+Enter Meta+Enter"
          className="data-disabled:pointer-events-none data-disabled:opacity-50"
        >
          {submitLabel}
        </Button>
        <KbdGroup aria-hidden>
          <Kbd className="normal-case">⌘/Ctrl</Kbd>
          <Kbd>↵</Kbd>
        </KbdGroup>
      </div>
    </form>
  );
}

export { ApiRequestForm, type TApiRequestFormProps };
