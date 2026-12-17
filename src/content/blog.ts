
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
export function toPost(entry: BlogEntry): Post {
  const { data } = entry;

  return {
    slug: entry.id,
    title: data.title,
    excerpt: data.description,
    category: data.category,
    date: data.pubDate.toLocaleDateString('en-US', {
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
export async function getBlogEntries(): Promise<BlogEntry[]> {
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

/** Prepare the featured post, remaining posts and category filters. */
export async function getBlogData() {
  const entries = await getBlogEntries();

  const featured =
    entries.find((entry) => entry.data.featured)
    ?? entries[0];

  const featuredPost = featured
    ? toPost(featured)
    : undefined;

  const posts = entries
    .filter((entry) => entry.id !== featured?.id)
    .map(toPost);

  const categories = [
    'All Topics',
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
