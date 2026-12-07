import { storybookTest } from '@storybook/addon-vitest/vitest-plugin';
import { playwright } from '@vitest/browser-playwright';
import path from 'node:path';
import { defineConfig } from 'vitest/config';

export default defineConfig({
  resolve: {
    alias: [
      {
        find: /^.*\.svg$/i,
        replacement: path.resolve(import.meta.dirname, 'src/common/config/tests/svg-mock.tsx'),
      },
      {
        find: '@common',
        replacement: path.resolve(import.meta.dirname, 'src/common'),
      },
      {
        find: '@modules',
        replacement: path.resolve(import.meta.dirname, 'src/modules'),
      },
      {
        find: '@pages',
        replacement: path.resolve(import.meta.dirname, 'src/pages'),
      },
    ],
  },
  test: {
    projects: [
      {
        extends: true,
        test: {
          name: 'jsdom',
          environment: 'jsdom',
          css: {
            modules: {
              classNameStrategy: 'non-scoped',
            },
          },
          setupFiles: ['./src/common/config/tests/setup.ts'],
        },
      },
      {
        extends: true,
        plugins: [
          storybookTest({
            configDir: path.join(import.meta.dirname, 'config', 'storybook'),
          }),
        ],
        test: {
          name: 'storybook',
          browser: {
            enabled: true,
            headless: true,
            provider: playwright({}),
            instances: [
              {
                browser: 'chromium',
              },
            ],
          },
        },
      },
    ],
  },
});
