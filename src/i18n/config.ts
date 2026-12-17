
/**
 * Internationalization configuration.
 *
 * Defines supported languages and their corresponding URL prefixes.
 */

export const defaultLocale = 'en-US';

export const locales = {
  'en-US': {
    name: 'English',
    nativeName: 'English (US)',
    path: '',
    direction: 'ltr',
  },

  'zh-CN': {
    name: 'Simplified Chinese',
    nativeName: '简体中文',
    path: 'zh-cn',
    direction: 'ltr',
  },

  'ja-JP': {
    name: 'Japanese',
    nativeName: '日本語',
    path: 'ja-jp',
    direction: 'ltr',
  },

  'ko-KR': {
    name: 'Korean',
    nativeName: '한국어',
    path: 'ko-kr',
    direction: 'ltr',
  },
} as const;

/** All supported locale codes. */
export type Locale = keyof typeof locales;

/** All supported locale codes as an array. */
export const supportedLocales =
  Object.keys(locales) as Locale[];

/** Locales requiring a URL prefix. */
export const localizedLocales =
  supportedLocales.filter(
    locale => locale !== defaultLocale,
  );

/** Check whether a locale is supported. */
export function isLocale(value: string): value is Locale {
  return Object.hasOwn(locales, value);
}
