/** import simple-icons */
import {
  siGithub,
  siBilibili,
  siDiscord,
  siYoutube,
  siSteam,
  siTelegram,
} from 'simple-icons';

/** Types and sample content for the footer. Pass your own from the page (src/data/site.ts). */

export interface Link {
  label: string;
  href: string;
}

export type SocialName =
  | 'facebook'
  | 'instagram'
  | 'x'
  | 'linkedin'
  | 'github'
  | 'bilibili'
  | 'discord'
  | 'youtube'
  | 'steam'
  | 'telegram';

export interface Social {
  name: SocialName;
  /** Accessible name of the icon link, e.g. "Northpeak on X". */
  label: string;
  href: string;
}

export const samplePrimaryLinks: Link[] = [
  { label: 'Integrations', href: '/integrations' },
  { label: 'Pricing', href: '/pricing' },
  { label: 'Contact', href: '/contact' },
];

export const sampleLegalLinks: Link[] = [
  { label: 'Privacy Policy', href: '/privacy' },
  { label: 'Terms of Use', href: '/terms' },
];

export const sampleSocials: Social[] = [
  { name: 'facebook', label: 'Facebook', href: 'https://www.facebook.com/' },
  { name: 'instagram', label: 'Instagram', href: 'https://www.instagram.com/' },
  { name: 'x', label: 'X', href: 'https://x.com/' },
  { name: 'linkedin', label: 'LinkedIn', href: 'https://www.linkedin.com/' },
];

/** SVG path data of each social icon (20px, drawn on a 24px grid). */
export const socialIcons: Record<SocialName, string> = {
  facebook:
    'M12 2.5a9.5 9.5 0 0 0-1.5 18.9v-6.6H8.2V12h2.3V9.9c0-2.3 1.4-3.6 3.5-3.6 1 0 2 .2 2 .2v2.2h-1.1c-1.1 0-1.5.7-1.5 1.4V12h2.6l-.4 2.8h-2.2v6.6A9.5 9.5 0 0 0 12 2.5Z',
  instagram:
    'M8 3h8a5 5 0 0 1 5 5v8a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5V8a5 5 0 0 1 5-5Zm0 2a3 3 0 0 0-3 3v8a3 3 0 0 0 3 3h8a3 3 0 0 0 3-3V8a3 3 0 0 0-3-3H8Zm4 3.2a3.8 3.8 0 1 1 0 7.6 3.8 3.8 0 0 1 0-7.6Zm0 2a1.8 1.8 0 1 0 0 3.6 1.8 1.8 0 0 0 0-3.6Zm4.4-3.5a1 1 0 1 1 0 2 1 1 0 0 1 0-2Z',
  x: 'M17.6 3h3.1l-6.8 7.7L22 21h-6.3l-4.9-6.4L5.2 21H2.1l7.3-8.3L1.8 3h6.4l4.4 5.8L17.6 3Zm-1.1 16.2h1.7L7.6 4.7H5.8l10.7 14.5Z',
  linkedin:
    'M4 3h16a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1Zm2.6 7.2V18h2.6v-7.8H6.6Zm1.3-4a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3Zm3.2 4V18h2.6v-4.1c0-1.1.2-2.1 1.5-2.1s1.4 1.2 1.4 2.2v4h2.6v-4.5c0-2.2-.5-3.9-3.1-3.9-1.2 0-2.1.7-2.4 1.3v-1.1h-2.6Z',
  github: siGithub.path,
  bilibili: siBilibili.path,
  discord: siDiscord.path,
  youtube: siYoutube.path,
  steam: siSteam.path,
  telegram: siTelegram.path,
};