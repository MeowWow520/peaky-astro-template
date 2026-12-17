/**
 * Site-wide settings: brand, navigation, menus, footer, contact and socials.
 * The layout, the SEO head, the header and the footer read them. Edit them
 * once here and every page follows.
 */
import type { Locale } from '../i18n/config';
import type { TranslationKey } from '../i18n/translations';
import { useTranslations } from '../i18n/translations';
import { getLocalizedPath } from '../i18n/utils';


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



/* ------------------------------------------------------------
 * Internationalized site navigation.
 * ------------------------------------------------------------ */

/** Maps existing navigation labels to translation keys. */
const navigationKeys: Partial<Record<string, TranslationKey>> = {
  'Home': 'nav.home',
  'Explore': 'nav.explore',
  'Features': 'nav.features',
  'Blog': 'nav.blog',

  'Get Start': 'nav.getStarted',
  'Get start': 'nav.getStarted',
  'Get Started': 'nav.getStarted',

  'Documentation': 'nav.documentation',
  'Docs': 'nav.documentation',
  'Download': 'nav.download',
  'Changelog': 'nav.changelog',
  'Source Code': 'nav.sourceCode',
  'Releases': 'nav.releases',
  'Issues': 'nav.issues',
  'Pull Request': 'nav.pullRequest',
  'Contribute': 'nav.contribute',
  'Contact': 'nav.contact',
  'FAQ': 'nav.faq',

  'Project': 'menu.project',
  'Development': 'menu.development',
  'Community': 'menu.community',
  'Socials': 'menu.socials',
};

/**
 * Generate localized header and footer configurations.
 *
 * Original navigation URLs and social links are preserved.
 */
export function getLocalizedNavigation(locale: Locale) {
  const t = useTranslations(locale);

  /** Translate known labels and preserve unknown labels. */
  const translateLabel = (label: string): string => {
    const key = navigationKeys[label];

    return key ? t(key) : label;
  };

  /** Translate a navigation link. */
  const translateLink = <T extends Link>(link: T): T => ({
    ...link,
    label: translateLabel(link.label),
    href: getLocalizedPath(locale, link.href),
  });

  return {
    header: {
      ...header,

      homeHref: getLocalizedPath(locale, header.homeHref),

      menuLabel: translateLabel(header.menuLabel),

      menu: header.menu.map(group => ({
        ...group,
        title: translateLabel(group.title),
        links: group.links.map(translateLink),
      })),

      links: header.links.map(translateLink),

      cta: header.cta
        ? translateLink(header.cta)
        : null,
    },

    footer: {
      ...footer,

      homeHref: getLocalizedPath(locale, footer.homeHref),

      tagline: t('footer.tagline'),

      copyright: [
        t('footer.copyright').replace('{year}', String(new Date().getFullYear())),
        t('footer.rights'),
      ],

      primaryLinks: footer.primaryLinks.map(translateLink),

      legalLinks: footer.legalLinks.map(translateLink),
    },
  };
}
