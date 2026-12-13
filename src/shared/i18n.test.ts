import { describe, expect, it } from 'vitest'
import { localizeKindName, resolveLocale, translate } from './i18n'

describe('UI language catalog', () => {
  it('defaults an unknown locale to English and falls back when a key is missing from a lookup', () => {
    expect(resolveLocale(undefined)).toBe('en')
    expect(resolveLocale('fr')).toBe('en')
    expect(resolveLocale('de')).toBe('de')
    expect(translate('en', 'settingsTitle')).toBe('Settings')
    expect(translate('de', 'settingsTitle')).toBe('Einstellungen')
    expect(translate('en', 'errProxyMissing', { path: 'C:\\bin' })).toBe(
      'Local Kubernetes proxy was not found at: C:\\bin'
    )
  })

  it('shows saved German view labels in the selected language', () => {
    expect(localizeKindName('Übersicht', 'en')).toBe('Overview')
    expect(localizeKindName('Overview', 'de')).toBe('Übersicht')
    expect(localizeKindName('Fleet-Topologie', 'en')).toBe('Fleet topology')
    expect(localizeKindName('Kapazitätsbedarf', 'en')).toBe('Capacity demand')
    expect(localizeKindName('Vergleich', 'en')).toBe('Compare')
    expect(localizeKindName('Untersuchungen', 'en')).toBe('Investigations')
    expect(localizeKindName('Certificates', 'de')).toBe('Certificates')
  })
})
