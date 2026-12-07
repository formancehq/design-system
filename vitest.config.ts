import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vitest/config';

export default defineConfig({
  resolve: {
    alias: [
      {
        find: '@/components/ui-fragments',
        replacement: fileURLToPath(
          new URL('registry/default/ui-fragments', import.meta.url)
        ),
      },
      { find: '@', replacement: fileURLToPath(new URL('.', import.meta.url)) },
    ],
  },
  test: {
    include: ['registry/**/*.test.{ts,tsx}'],
  },
});
