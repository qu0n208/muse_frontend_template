import i18next from 'i18next'
import { initReactI18next } from 'react-i18next'

import { DEFAULT_LOCALE, type Locale } from './locale'

/**
 * Catalogs are loaded lazily per locale via dynamic import, so the
 * initial bundle only contains the locale actually being viewed
 * (plus i18next itself). Adding a locale means adding one loader
 * entry here and a matching catalog directory; see README.
 */
const catalogLoaders: Record<Locale, () => Promise<{ default: Record<string, unknown> }>> = {
  ja: () => import('./locales/ja/common.json'),
  en: () => import('./locales/en/common.json'),
}

const loading = new Map<Locale, Promise<void>>()

export function ensureLocaleLoaded(locale: Locale): Promise<void> {
  if (i18next.hasResourceBundle(locale, 'common')) return Promise.resolve()
  let pending = loading.get(locale)
  if (!pending) {
    pending = catalogLoaders[locale]().then((catalog) => {
      i18next.addResourceBundle(locale, 'common', catalog.default, true, true)
    })
    loading.set(locale, pending)
  }
  return pending
}

/** Load the locale's catalog (if needed) and make it active. */
export async function setLocale(locale: Locale): Promise<void> {
  await ensureLocaleLoaded(locale)
  if (i18next.language !== locale) {
    await i18next.changeLanguage(locale)
  }
}

let initialized: Promise<void> | null = null

/**
 * Initialize i18next and load the starting locale before first render
 * (called from main.tsx) so no translation keys flash on screen.
 */
export function initI18n(locale: Locale = DEFAULT_LOCALE): Promise<void> {
  if (!initialized) {
    initialized = (async () => {
      await i18next.use(initReactI18next).init({
        lng: locale,
        fallbackLng: DEFAULT_LOCALE,
        supportedLngs: ['ja', 'en'],
        ns: ['common'],
        defaultNS: 'common',
        resources: {},
        interpolation: { escapeValue: false },
        react: { useSuspense: false },
      })
      await setLocale(locale)
    })()
  } else {
    initialized = initialized.then(() => setLocale(locale))
  }
  return initialized
}

export { i18next }
