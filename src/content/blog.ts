
/**
 * Blog: the list page (featured story + filterable grid) and one page per post
 * (src/pages/blog/[slug].astro).
 *
 * Posts are loaded from the Markdown content collection.
 */

import { getCollection, type CollectionEntry } from 'astro:content';
import type { ComponentProps } from 'astro/types';
import type BlogFeatured from '../sections/blog-featured/BlogFeatured.astro';
import type BlogGrid from '../sections/blog-grid/BlogGrid.astro';
import type { ImageProp } from '../data/photos';
import { defaultLocale, locales, supportedLocales, type Locale } from '../i18n/config';
import { getLocalizedPath, getLocaleFromUrl } from '../i18n/utils';
import { useTranslations } from '../i18n/translations';

export type BlogEntry = CollectionEntry<'blog'>;

export interface Post {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  /** ISO date for <time datetime>. */
  isoDate: string;
  author: string;
  photo?: ImageProp;
}

/** Convert a Markdown entry into the original post card format. */
export function getBlogSlug(entry: BlogEntry): string {
  return entry.id.split('/').at(-1) ?? entry.id;
}

/** A localized directory or explicit frontmatter marks the article language. */
export function getBlogLocale(entry: BlogEntry): Locale {
  const folder = entry.id.split('/')[0];
  const pathLocale = supportedLocales.find((locale) => locales[locale].path === folder && folder !== '');
  return pathLocale ?? entry.data.locale ?? defaultLocale;
}

export function toPost(entry: BlogEntry, locale: Locale = defaultLocale): Post {
  const { data } = entry;

  return {
    slug: getBlogSlug(entry),
    title: data.title,
    excerpt: data.description,
    category: data.category,
    date: data.pubDate.toLocaleDateString(locale, {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      timeZone: 'UTC',
    }),
    isoDate: data.pubDate.toISOString().slice(0, 10),
    author: data.author,
    photo: {
      src: data.cover ?? '/images/blog/default-cover.svg',
      alt: data.coverAlt ?? data.title,
    },
  };
}

/** Read published posts, newest first. */
async function getAllBlogEntries(): Promise<BlogEntry[]> {
  const entries = await getCollection(
    'blog',
    ({ data }) => !data.draft,
  );

  return entries.sort(
    (a, b) =>
      b.data.pubDate.getTime() - a.data.pubDate.getTime()
      || a.id.localeCompare(b.id),
  );
}

export async function getBlogEntries(locale: Locale = defaultLocale): Promise<BlogEntry[]> {
  return (await getAllBlogEntries()).filter((entry) => getBlogLocale(entry) === locale);
}

/** Only real article translations receive a link or SEO alternate. */
export async function getArticleLanguagePaths(url: URL): Promise<Partial<Record<Locale, string>>> {
  const locale = getLocaleFromUrl(url);
  const slug = url.pathname.replace(/\/$/, '').split('/').at(-1);
  const entries = await getAllBlogEntries();
  const current = entries.find((entry) => getBlogLocale(entry) === locale && getBlogSlug(entry) === slug);
  if (!current) return {};
  const key = current.data.translationKey ?? getBlogSlug(current);
  return Object.fromEntries(entries
    .filter((entry) => (entry.data.translationKey ?? getBlogSlug(entry)) === key)
    .map((entry) => [getBlogLocale(entry), getLocalizedPath(getBlogLocale(entry), `/blog/${getBlogSlug(entry)}/`)]));
}

/** Prepare the featured post, remaining posts and category filters. */
export async function getBlogData(locale: Locale = defaultLocale) {
  const entries = await getBlogEntries(locale);
  const t = useTranslations(locale);

  const featured =
    entries.find((entry) => entry.data.featured)
    ?? entries[0];

  const featuredPost = featured
    ? toPost(featured, locale)
    : undefined;

  const posts = entries
    .filter((entry) => entry.id !== featured?.id)
    .map((entry) => toPost(entry, locale));

  const categories = [
    t('blog.allTopics'),
    ...new Set(posts.map((post) => post.category)),
  ];

  return {
    featuredPost,
    posts,
    categories,
  };
}

export const blogPage = {
  hero: {
    headingLevel: 'h1',
    title: 'Notes from Lily',
    intro: 'Development logs, technical explorations, and thoughts along the way.',
    cta: 'Read the Full Story',
    hrefBase: '/blog/',
  } satisfies ComponentProps<typeof BlogFeatured>,

  grid: {
    title: 'Explore the Blog',
    intro: 'A collection of ideas, experiments, and development stories.',
    cta: 'Read the Full Post',
    hrefBase: '/blog/',
  } satisfies ComponentProps<typeof BlogGrid>,
};
