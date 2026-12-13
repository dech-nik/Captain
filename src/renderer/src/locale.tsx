import React, { createContext, useContext } from 'react'
import { translate, type AppLocale, type MessageKey } from '@shared/i18n'

const LocaleContext = createContext<AppLocale>('en')

export function LocaleProvider({
  locale,
  children
}: {
  locale: AppLocale
  children: React.ReactNode
}): React.ReactElement {
  return <LocaleContext.Provider value={locale}>{children}</LocaleContext.Provider>
}

export function useLocale(): AppLocale {
  return useContext(LocaleContext)
}

export function useT(): (
  key: MessageKey,
  vars?: Record<string, string | number>
) => string {
  const locale = useLocale()
  return (key, vars) => translate(locale, key, vars)
}
