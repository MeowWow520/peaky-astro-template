import type { Locale } from './config';
import enHome from './locales/en-US/home.json';
import zhHome from './locales/zh-CN/home.json';
import jaHome from './locales/ja-JP/home.json';
import koHome from './locales/ko-KR/home.json';
import { home } from '../content/home';

const homeMessages = {
  'en-US': enHome,
  'zh-CN': zhHome,
  'ja-JP': jaHome,
  'ko-KR': koHome,
} satisfies Record<Locale, Record<keyof typeof enHome, string>>;

/** Replace only content fields with explicit translation keys; links and code stay intact. */
function applyMessages<T>(value: T, messages: Record<string, string>, path = ''): T {
  if (typeof value === 'string') return (messages[path] ?? value) as T;
  if (Array.isArray(value)) return value.map((item, index) => applyMessages(item, messages, `${path}.${index}`)) as T;
  if (value && typeof value === 'object') {
    return Object.fromEntries(Object.entries(value).map(([key, item]) => [
      key,
      applyMessages(item, messages, path ? `${path}.${key}` : key),
    ])) as T;
  }
  return value;
}

export function getHomeContent(locale: Locale) {
  return applyMessages(home, homeMessages[locale]);
}
