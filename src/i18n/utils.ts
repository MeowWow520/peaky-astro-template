
/**
 * Internationalization utilities.
 *
 * Handles locale detection and localized URL generation.
 */

import {
  defaultLocale,
  locales,
  supportedLocales,
  type Locale,
} from './config';

/** Get the locale from the current URL. */
export function getLocaleFromUrl(url: URL): Locale {
  const prefix = url.pathname.split('/')[1];

  return supportedLocales.find(
    locale => locales[locale].path === prefix,
  ) ?? defaultLocale;
}

/** Remove the locale prefix from a pathname. */
export function removeLocalePrefix(pathname: string): string {
  const segments = pathname.split('/');

  const hasLocalePrefix = supportedLocales.some(
    locale =>
      locales[locale].path !== ''
      && locales[locale].path === segments[1],
  );

  if (hasLocalePrefix) {
    segments.splice(1, 1);
  }

  return segments.join('/') || '/';
}

/** Generate an internal URL for the selected locale. */
export function getLocalizedPath(
  locale: Locale,
  path: string = '/',
): string {
  // External URLs and non-root-relative URLs remain unchanged.
  if (!path.startsWith('/') || path.startsWith('//')) {
    return path;
  }

  const suffixIndex = path.search(/[?#]/);

  const pathname = suffixIndex === -1
    ? path
    : path.slice(0, suffixIndex);

  const suffix = suffixIndex === -1
    ? ''
    : path.slice(suffixIndex);

  const normalizedPath = removeLocalePrefix(pathname);
  const prefix = locales[locale].path;

  if (!prefix) {
    return normalizedPath + suffix;
  }

  return `/${prefix}${normalizedPath}${suffix}`;
}
