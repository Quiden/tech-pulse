import type { Decorator } from '@storybook/tanstack-react';

import i18nForStorybook from '@common/config/i18n/i18n-for-storybook';
import { LANGUAGES, type Language } from '@common/config/i18n/languages';
import { type FC, type PropsWithChildren, useEffect } from 'react';
import { I18nextProvider } from 'react-i18next';

interface LocaleSyncProps extends PropsWithChildren {
  locale: Language;
}

const LocaleSync: FC<LocaleSyncProps> = ({ locale, children }) => {
  useEffect(() => {
    void i18nForStorybook.changeLanguage(locale);
  }, [locale]);

  return children;
};

export const I18nDecorator: Decorator = (Story, { globals }) => {
  const locale: Language = globals.locale ?? LANGUAGES.EN;

  return (
    <I18nextProvider i18n={i18nForStorybook}>
      <LocaleSync locale={locale}>
        <Story />
      </LocaleSync>
    </I18nextProvider>
  );
};
