import { readFileSync, writeFileSync } from 'node:fs';

import { fetchRegistryItems } from './registry.js';
import { resolveTargetPath } from './rewrite-fragment-imports.js';

const HEADER = /^\s*(?:(?:\/\*[\s\S]*?\*\/|\/\/[^\n]*)\s*)+/;

const withoutImportPaths = (source: string): string =>
  source.replace(/\b(from|import)(\s*\(?\s*)(['"])[^'"\n]*\3/g, '$1$2').trim();

/**
 * Puts back the comment above a file's first statement, which shadcn deletes
 * when it transforms the file.
 *
 * Only a file whose code still equals the registry's gets its header back, so a
 * file that the project changed and did not overwrite stays as it is. Import
 * paths are left out of the comparison: shadcn rewrites them to the project's
 * aliases.
 */
export async function restoreHeaderComments(
  cwd: string,
  base: string,
  installedNames: string[]
): Promise<number> {
  const items = await fetchRegistryItems(base, installedNames);

  let restored = 0;
  for (const file of items.flatMap((item) => item?.files ?? [])) {
    const header = file.content?.match(HEADER)?.[0];
    if (!file.content || !header || !file.target) continue;

    const path = resolveTargetPath(cwd, file.target);
    if (!path) continue;

    const installed = readFileSync(path, 'utf8');
    const code = file.content.slice(header.length);
    if (withoutImportPaths(installed) !== withoutImportPaths(code)) continue;

    writeFileSync(path, header + installed.trimStart());
    restored++;
  }

  return restored;
}
