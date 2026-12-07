import type { Preview } from '@storybook/tanstack-react';

import { I18nDecorator } from '../../src/common/config/storybook/i18n-decorator/i18n-decorator';
import { StyleDecorator } from '../../src/common/config/storybook/style-decorator/style-decorator';
import { ThemeDecorator } from '../../src/common/config/storybook/theme-decorator/theme-decorator';

const preview: Preview = {
  decorators: [StyleDecorator, ThemeDecorator, I18nDecorator],

  globalTypes: {
    theme: {
      description: 'Color theme',
      toolbar: {
        title: 'Theme',
        icon: 'mirror',
        items: [
          { value: 'light', title: 'Light', icon: 'sun' },
          { value: 'dark', title: 'Dark', icon: 'moon' },
        ],
        dynamicTitle: true,
      },
    },
    locale: {
      description: 'Language',
      toolbar: {
        title: 'Language',
        icon: 'globe',
        items: [
          { value: 'en', title: 'English' },
          { value: 'ru', title: 'Русский' },
        ],
        dynamicTitle: true,
      },
    },
  },

  initialGlobals: {
    theme: 'light',
    locale: 'en',
  },

  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },

    a11y: {
      // 'todo' - show a11y violations in the test UI only
      // 'error' - fail CI on a11y violations
      // 'off' - skip a11y checks entirely
      test: 'todo',
    },
  },
};

export default preview;
