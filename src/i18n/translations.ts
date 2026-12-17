/**
 * Internationalization translation manager.
 *
 * Loads translation resources and provides type-safe
 * access to localized strings.
 */

import {
  defaultLocale,
  type Locale,
} from './config';

import enUS from './locales/en-US/common.json';
import zhCN from './locales/zh-CN/common.json';
import jaJP from './locales/ja-JP/common.json';
import koKR from './locales/ko-KR/common.json';

/** All available translation keys. */
export type TranslationKey = keyof typeof enUS;

/** Translation dictionary structure. */
export type TranslationDictionary = Record<
  TranslationKey,
  string
>;

/** Translation resources for each supported locale. */
export const translations = {
  'en-US': enUS,
  'zh-CN': zhCN,
  'ja-JP': jaJP,
  'ko-KR': koKR,
} satisfies Record<Locale, TranslationDictionary>;

/**
 * Get a translated string.
 *
 * @param locale Target language.
 * @param key Translation key.
 * @returns Localized string.
 */
export function t(
  locale: Locale,
  key: TranslationKey,
): string {
  return translations[locale][key]
    ?? translations[defaultLocale][key]
    ?? key;
}

/**
 * Create a translator bound to a specific locale.
 *
 * @param locale Target language.
 * @returns Translation function.
 */
export function useTranslations(locale: Locale) {
  return (key: TranslationKey): string => {
    return t(locale, key);
  };
}
