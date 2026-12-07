import type { Decorator } from '@storybook/tanstack-react';

import { ThemeProvider, type Theme } from '@modules/theme';

export const ThemeDecorator: Decorator = (Story, { globals }) => {
  const theme: Theme = globals.theme ?? 'light';

  // `key` remounts the provider when the toolbar value changes,
  // so the toolbar always wins over the provider's internal state.
  return (
    <ThemeProvider key={theme} initialTheme={theme}>
      <Story />
    </ThemeProvider>
  );
};
