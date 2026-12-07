import { defineConfig } from 'oxfmt';

export default defineConfig({
  sortImports: {
    groups: [
      'type-import',
      ['value-builtin', 'value-external'],
      'type-internal',
      'value-internal',
      ['type-parent', 'type-sibling', 'type-index'],
      ['value-parent', 'value-sibling', 'value-index'],
      'unknown',
    ],
  },
  ignorePatterns: ['src/common/config/i18n/resources.d.ts', 'src/app/router/routeTree.gen.ts'],
  printWidth: 120,
  singleQuote: true,
});
