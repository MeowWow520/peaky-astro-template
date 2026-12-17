import { defaultLocale, locales, supportedLocales, type Locale } from './config';
import { getLocalizedPath, getLocaleFromUrl, removeLocalePrefix } from './utils';

export type RouteKind = 'home' | 'blog' | 'article' | '404';

/** Only published content routes have language alternates. */
export function getRouteKind(pathname: string): RouteKind | null {
  const path = removeLocalePrefix(pathname).replace(/\/$/, '') || '/';
  if (path === '/') return 'home';
  if (path === '/blog') return 'blog';
  if (path === '/404') return '404';
  if (/^\/blog\/[^/]+$/.test(path)) return 'article';
  return null;
}

/** Current site has English-only articles. Switch to a translated list when the post is unavailable. */
export function getLanguageOptions(url: URL, articlePaths: Partial<Record<Locale, string>> = {}) {
  const current = getLocaleFromUrl(url);
  const kind = getRouteKind(url.pathname);
  return supportedLocales.map((locale) => ({
    locale,
    label: locales[locale].nativeName,
    current: locale === current,
    unavailable: kind === 'article' && !articlePaths[locale],
    href: kind === 'article'
      ? articlePaths[locale] ?? getLocalizedPath(locale, '/blog')
      : kind === '404'
        ? locale === defaultLocale ? '/404.html' : getLocalizedPath(locale, '/404/')
      : kind === null
        ? getLocalizedPath(locale, '/')
        : getLocalizedPath(locale, url.pathname),
  }));
}

/** Every generated page in one translation group, excluding unavailable articles. */
export function getPageAlternates(url: URL, articlePaths: Partial<Record<Locale, string>> = {}): { locale: Locale | 'x-default'; path: string }[] {
  const kind = getRouteKind(url.pathname);
  if (!kind || kind === '404') return [];
  const path = removeLocalePrefix(url.pathname);
  if (kind === 'article') {
    const available = supportedLocales.flatMap((locale) => articlePaths[locale] ? [{ locale, path: articlePaths[locale] }] : []);
    return articlePaths[defaultLocale]
      ? [...available, { locale: 'x-default', path: articlePaths[defaultLocale] }]
      : available;
  }
  return [
    ...supportedLocales.map((locale) => ({ locale, path: getLocalizedPath(locale, path) })),
    { locale: 'x-default' as const, path: getLocalizedPath(defaultLocale, path) },
  ];
}
