import type { StorybookConfig } from '@storybook/tanstack-react';

import { mergeConfig } from 'vite';
import svgr from 'vite-plugin-svgr';

const config: StorybookConfig = {
  stories: ['../../src/**/*.stories.@(ts|tsx)'],
  addons: [
    '@chromatic-com/storybook',
    '@storybook/addon-vitest',
    '@storybook/addon-a11y',
    '@storybook/addon-docs',
    '@storybook/addon-onboarding',
  ],
  framework: '@storybook/tanstack-react',
  viteFinal: (viteConfig) =>
    mergeConfig(viteConfig, {
      resolve: { tsconfigPaths: true },
      define: { __IS_DEV__: JSON.stringify(true) },
      plugins: [svgr({ include: '**/*.svg', svgrOptions: { exportType: 'default' } })],
    }),
};

export default config;
