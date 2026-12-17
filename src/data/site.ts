/**
 * Site-wide settings: brand, navigation, menus, footer, contact and socials.
 * The layout, the SEO head, the header and the footer read them. Edit them
 * once here and every page follows.
 */

import type { SocialName } from '../sections/site-footer/content';

export interface Link {
  label: string;
  href: string;
}

/** One column of the header's "Explore" menu. */
export interface MenuGroup {
  title: string;
  links: Link[];
}

export const site = {
  name: 'Escape From Lily',
  /** Short line used in the home page <title>; empty uses the name alone. */
  tagline: 'Beyond the Ordinary',
  description:
    'An experimental open-source Java project built for curiosity, creativity, and exploration.',
  /** BCP 47 language tag for <html lang> and og:locale. */
  locale: 'en-US',
  /** <meta name="theme-color">; keep it equal to --color-bg in src/styles/theme.css. */
  themeColor: '#08051a',
  /** Default social image (1200×630) in public/. null omits og:image. */
  ogImage: '/og-default.png' as string | null,
} as const;

/** Header: the links shown in the bar, the "Explore" menu and the call to action. */
export const header = {
  brand: site.name,
  homeHref: '/',
  menuLabel: "Explore",
  menu: [
    {
      title: "Project",
      links: [
        { label: "Home", href: "/" },
        { label: "Features", href: "/#features" },
        { label: "FAQ", href: "/#faq" },
      ],
    },
    {
      title: "Development",
      links: [
        { label: "Source Code", href: "https://github.com/MeowWow520/escape-from-lily-java" },
        { label: "Releases", href: "https://github.com/MeowWow520/escape-from-lily-java/releases" },
        { label: "Blog", href: "https://meowwow520.moe" },
      ],
    },
    {
      title: "Community",
      links: [
        { label: "Issues", href: "https://github.com/MeowWow520/escape-from-lily-java/issues" },
        { label: "Pull Request", href: "https://github.com/MeowWow520/escape-from-lily-java/pulls" },
      ],
    },
    {
      title: "Socials",
      links: [
        { label: "X/Twitter", href: "https://x.com/MeowWow520" },
        { label: "Bilibili", href: "https://space.bilibili.com/535544136" },
        { label: "Github", href: "https://github.com/MeowWow520" },
      ],
    },
  ] satisfies MenuGroup[],
  links: [
    { label: "Features", href: "/#features" },
    { label: "Blog", href: "/blog" },
  ] satisfies Link[],
  cta: { label: "Get start", href: "https://github.com/MeowWow520/escape-from-lily-java" } satisfies Link,
};

export type { SocialName } from '../sections/site-footer/content';

/** Footer: tagline beside the logo, the two link rows, copyright and socials. */
export const footer = {
  brand: site.name,
  homeHref: '/',
  tagline: 'Explore. Create. Discover.',
  primaryLinks: [
    { label: 'Features', href: '/#features' },
    { label: 'Source Code', href: 'https://github.com/MeowWow520/escape-from-lily-java' },
    { label: 'Releases', href: 'https://github.com/MeowWow520/escape-from-lily-java/releases' },
  ] satisfies Link[],
  legalLinks: [
    { label: 'Blog', href: '/blog' },
    { label: 'FAQ', href: '/#faq' },
  ] satisfies Link[],
  copyright: [`Copyright © ${new Date().getFullYear()} MeowWow520.`, 'All Rights Reserved.'],
    socials: [
    { name: 'x', label: 'X / Twitter', href: 'https://x.com/' },
    { name: 'bilibili', label: 'Bilibili', href: 'https://space.bilibili.com/' },
    { name: 'github', label: 'GitHub', href: 'https://github.com/MeowWow520' },
    { name: 'steam', label: 'Steam', href: 'https://steamcommunity.com/id/MeowWow520_Official/'}
  ] satisfies { name: SocialName; label: string; href: string }[],
};


/** Contact details used in the home page's contact section. Replace them with your own. */
export const contact = {
  email: 'MeowWow520@Gmail.com',
};
