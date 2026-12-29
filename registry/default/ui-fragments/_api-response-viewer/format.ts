import { formatJson } from '@/registry/default/lib/json-text';

export type TFormattedBody = { language: 'json' | 'plaintext'; text: string };

function isJson(text: string) {
  try {
    JSON.parse(text);

    return true;
  } catch {
    return false;
  }
}

export function formatBody(body: string): TFormattedBody {
  return isJson(body)
    ? { language: 'json', text: formatJson(body) }
    : { language: 'plaintext', text: body };
}

export function getByteSize(text: string) {
  return new TextEncoder().encode(text).length;
}

export function formatByteSize(bytes: number) {
  if (bytes < 1000) return `${bytes} B`;
  if (bytes < 999_950) return `${(bytes / 1000).toFixed(1)} KB`;

  return `${(bytes / 1_000_000).toFixed(1)} MB`;
}

export function formatDuration(durationMs: number) {
  const rounded = Math.round(durationMs);

  return rounded < 1000 ? `${rounded} ms` : `${(rounded / 1000).toFixed(2)} s`;
}
