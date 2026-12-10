/**
 * Case studies: the list page and one detail page per case
 * (src/pages/case-studies/[slug].astro). The client name and every result are
 * sample content: replace them with your real stories before you publish.
 */
import type { ComponentProps } from 'astro/types';
import type CaseArticle from '../sections/case-article/CaseArticle.astro';
import type CaseGrid from '../sections/case-grid/CaseGrid.astro';
import { image, photos, type ImageProp } from '../data/photos';

export interface CaseStudy {
  slug: string;
  client: string;
  title: string;
  subtitle: string;
  summary: string;
}

/** Invented client shown on every card (its mark is drawn in the case sections). */
export const caseClient = 'Cliffstone';

export const cases: CaseStudy[] = [
  {
    slug: 'retail-sales-lift',
    client: caseClient,
    title: 'Lifting Sales with Live Data',
    subtitle: 'How a Large Retailer Grew Its Revenue by 25%',
    summary: 'See how our analytics workspace helped a large retailer balance its stock levels and tailor its marketing campaigns.',
  },
  {
    slug: 'smarter-manufacturing',
    client: caseClient,
    title: 'Smarter Manufacturing',
    subtitle: 'How a Growing Producer Raised Its Output',
    summary: 'Peaky’s cloud workspace brings a set of finance tools built to simplify operations, help teams work together, and lift output.',
  },
  {
    slug: 'online-store-growth',
    client: caseClient,
    title: 'Online Store Growth',
    subtitle: 'Flexible Connection Options',
    summary: 'Learn how our flexible analytics platform helped a major retailer improve its fraud checks and tailor its customer service.',
  },
  {
    slug: 'power-of-planning',
    client: caseClient,
    title: 'The Power of Planning',
    subtitle: 'Using AI to Sharpen Clinical Reporting Results',
    summary: 'Find out how a well-known clinic group used our AI-assisted reporting tools to improve patient billing and cut costly errors.',
  },
  {
    slug: 'banking-made-clear',
    client: caseClient,
    title: 'Banking Made Clearer',
    subtitle: 'Shared Ledgers for Better Security and Openness',
    summary: 'See how a leading finance firm used our shared ledger tools to secure payments, cut down on fraud, and work more openly.',
  },
  {
    slug: 'better-customer-care',
    client: caseClient,
    title: 'Better Customer Care',
    subtitle: 'How a Growing Producer Raised Its Output',
    summary: 'Peaky has been a pillar of our business growth. The clear platform and dependable support team make all the difference.',
  },
];

export const caseListPage = {
  headingLevel: 'h1' as const,
  align: 'center' as const,
  title: 'Case Studies',
  intro: 'Read real case studies that show how our tools have changed businesses, improving efficiency, growth, and new ideas across many industries.',
  cta: 'Read Full Case Study',
  hrefBase: '/case-studies/',
} satisfies ComponentProps<typeof CaseGrid>;

export const relatedCases = {
  headingLevel: 'h2' as const,
  align: 'left' as const,
  title: 'More Case Studies Like This',
  intro: '',
  cta: 'Read Full Case Study',
  hrefBase: '/case-studies/',
} satisfies ComponentProps<typeof CaseGrid>;

/** Rich-text blocks of a case article. */
export type CaseBlock =
  | { type: 'h2' | 'h3' | 'lead' | 'p'; text: string }
  | { type: 'list'; items: { lead: string; text: string }[] }
  | { type: 'image'; image: ImageProp };

/** The article body shown on each case page (sample content shared by all six). */
export const caseArticle = {
  cover: image(photos.glassBuilding, 1200, 560),
  blocks: [
    { type: 'p', text: 'In a crowded retail market, growing sales while keeping costs low decides who wins. This case study looks at how our analytics workspace helped a large retailer reach strong results with clear, data-led decisions. In a crowded retail market, growing sales while keeping costs low decides who wins. This case study looks at how our analytics workspace helped a large retailer reach strong results.' },
    { type: 'h2', text: 'The Challenge' },
    { type: 'h3', text: 'Tough rivals and fast-changing shopper habits' },
    { type: 'p', text: 'Facing tough rivals and shifting shopper habits, our client needed fresh ways to run leaner and grow revenue. They struggled with messy stock planning, weak marketing campaigns, and sales results that rose and fell from month to month.' },
    { type: 'p', text: 'In a crowded retail market, growing sales while keeping costs low decides who wins. This case study looks at how our analytics workspace helped a large retailer reach strong results with clear, data-led decisions. In a crowded retail market, growing sales while keeping costs low decides who wins. This case study looks at how our analytics workspace helped a large retailer reach strong results.' },
    { type: 'h2', text: 'Our Approach' },
    { type: 'h3', text: 'We rolled out our modern analytics workspace' },
    { type: 'p', text: 'We rolled out our modern analytics workspace, giving the retailer a deeper view of shopper behaviour, stock trends, and sales patterns. Using machine learning models and forecasting, the platform gave clear guidance to every level of the business.' },
    { type: 'p', text: 'Facing tough rivals and shifting shopper habits, our client needed fresh ways to run leaner and grow revenue. They struggled with messy stock planning, weak marketing campaigns, and sales results that rose and fell from month to month.' },
    { type: 'image', image: image(photos.tablet, 1200, 400) },
    { type: 'h2', text: 'Key Gains' },
    {
      type: 'list',
      items: [
        { lead: 'Balanced Stock:', text: 'By forecasting demand and spotting trends early, the retailer kept the right stock on hand, cutting both empty shelves and excess inventory.' },
        { lead: 'Tailored Marketing:', text: 'With detailed customer groups and focused campaigns, the retailer delivered personal offers that raised engagement and repeat visits.' },
        { lead: 'Stronger Sales:', text: 'With clear, data-led insight, the sales teams focused on their best opportunities, which led to a 25% rise in total sales revenue.' },
      ],
    },
    { type: 'h2', text: 'Results' },
    { type: 'lead', text: 'Within six months of rolling out our platform, the retailer saw clear gains across its most important business measures:' },
    {
      type: 'list',
      items: [
        { lead: '25% Revenue Growth:', text: 'Through data-led planning, the retailer achieved a strong lift in sales revenue.' },
        { lead: 'Happier Customers:', text: 'Personal offers and better stock planning led to higher customer satisfaction scores.' },
        { lead: 'Leaner Operations:', text: 'Simpler processes and smarter use of resources brought better efficiency and real cost savings.' },
      ],
    },
    { type: 'h2', text: 'Conclusion' },
    { type: 'p', text: 'This case study shows the real effect of modern analytics on retail operations. By putting its data to work, our client grew sales, raised customer satisfaction, and set itself up for lasting success in a quickly changing market.' },
  ] satisfies CaseBlock[],
} satisfies ComponentProps<typeof CaseArticle>;
