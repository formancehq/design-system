import { defineConfig } from 'oxfmt';

export default defineConfig({
  tabWidth: 2,
  singleQuote: true,
  arrowParens: 'always',
  trailingComma: 'es5',
  printWidth: 80,
  sortPackageJson: false,
  ignorePatterns: [
    '.next/**',
    'next-env.d.ts',
    'build/**',
    'dist/**',
    'node_modules',
    'public/r/**',
  ],
});
