/**
 * Copy shared by several pages: the FAQ, the testimonials, the pricing plans
 * and the logo rows. Each page file in src/content/ imports what it needs, so
 * a change here shows up everywhere the block is used.
 *
 * Every name, company and quote is sample content. Replace it with your own.
 */
import type { ComponentProps } from 'astro/types';
import { image, photos } from '../data/photos';
import type FaqSplit from '../sections/faq-split/FaqSplit.astro';
import type TestimonialGrid from '../sections/testimonial-grid/TestimonialGrid.astro';

export const faq = {
  title: ['Frequently Asked', 'Questions'],
  intro: 'Still have something to ask?',
  contact: { label: 'Open an Issue', href: 'https://github.com/MeowWow520/escape-from-lily-java/issues' },
  items: [
    {
      question: 'What is Escape from Lily?',
      answer:
        'Escape from Lily is an experimental Java project exploring desktop application development, graphics rendering, and user interface design.',
    },
    {
      question: 'Why is it called Escape from Lily?',
      answer:
        'There is no particular explanation yet. The name is part of the project\'s identity, just like its open-ended direction.',
    },
    {
      question: 'What technologies does it use?',
      answer:
        'The project uses Java, LWJGL, GLFW, OpenGL, NanoVG, and Maven, along with other libraries and development tools.',
    },
    {
      question: 'Is the application ready to use?',
      answer:
        'Not yet. Escape from Lily is currently in development, and its architecture and features are subject to change.',
    },
    {
      question: 'How can I contribute?',
      answer:
        'You can explore the source code on GitHub, report issues, share ideas, or submit pull requests.',
    },
    {
      question: 'What is the long-term goal?',
      answer:
        'There is no fixed destination yet. It may eventually become a practical desktop application, but exploration and learning remain central to the project.',
    },
  ],
} satisfies ComponentProps<typeof FaqSplit>;

export const testimonials = {
  title: 'Loved by 14,000+ users',
  intro: 'Real Stories of Progress and Change from Teams Who Run Their Daily Work on Peaky’s Platform',
  items: [
    {
      quote:
        '“Peaky changed how our whole business runs. The clean platform and helpful support team let us tidy up our operations and spend our time on the work that matters most. Easy to recommend!”',
      name: 'Samuel Torres',
      role: 'Creative Director',
      photo: image(photos.samuel, 96, 96),
    },
    {
      quote:
        '“I can’t praise Peaky enough, and their support team always answers fast. They helped us work better across our teams and reach our business goals sooner than we ever thought we could.”',
      name: 'Ethan Hughes',
      role: 'Art Director',
      photo: image(photos.ethan, 96, 96),
    },
    {
      quote:
        '“Moving to Peaky was one of the best calls we have made. The platform put all of our data in one place and smoothed out our processes, saving us hours and money. And their support team helps us whenever we ask.”',
      name: 'Jonah Dale',
      role: 'Researcher',
      photo: image(photos.jonah, 96, 96),
    },
    {
      quote:
        '“We tried other tools first, but none came close to Peaky. The platform is simple, dependable, and full of features that helped us raise output and efficiency across our whole company.”',
      name: 'Daniel Morgan',
      role: 'Engineer',
      photo: image(photos.daniel, 96, 96),
    },
    {
      quote:
        '“We have used Peaky for a few months now, and the results already speak for themselves. It has helped us automate dull, repeated tasks, tidy our workflows, and talk to each other better.”',
      name: 'Marcus Lane',
      role: 'Analyst',
      photo: image(photos.marcus, 96, 96),
    },
    {
      quote:
        '“Peaky has been central to reaching our business goals. The platform is easy to learn, and their support team is always ready to help the moment we need them. A partner we trust with Peaky.”',
      name: 'Derek Chang',
      role: 'Programmer',
      photo: image(photos.derek, 96, 96),
    },
  ],
} satisfies ComponentProps<typeof TestimonialGrid>;

/** Plan names, the per-period prices and the features every card lists. */
export const plans = {
  toggle: { monthly: 'Monthly', yearly: 'Yearly' },
  items: [
    {
      name: 'Starter',
      audience: 'For solo founders',
      price: { monthly: '$29', yearly: '$19' },
      period: 'per seat, per month',
      features: ['Full Overview Dashboard', 'Simple Budget Planner', 'Monthly Finance Reports', '3 Linked Bank Accounts', 'Email Help Desk'],
      cta: { label: 'Start for Free', href: '/#contact' },
    },
    {
      name: 'Growth',
      badge: 'Top pick',
      audience: 'For solo founders',
      price: { monthly: '$49', yearly: '$39' },
      period: 'per seat, per month',
      features: ['Full Overview Dashboard', 'Simple Budget Planner', 'Monthly Finance Reports', '3 Linked Bank Accounts', 'Email Help Desk'],
      cta: { label: 'Start for Free', href: '/#contact' },
      featured: true,
    },
    {
      name: 'Scale',
      audience: 'For solo founders',
      price: { monthly: '$119', yearly: '$99' },
      period: 'per seat, per month',
      features: ['Full Overview Dashboard', 'Simple Budget Planner', 'Monthly Finance Reports', '3 Linked Bank Accounts', 'Email Help Desk'],
      cta: { label: 'Start for Free', href: '/#contact' },
    },
  ],
};

/** Invented client names for the logo rows; the marks are drawn in the logo-marquee section. */
export const clientLogos = ['Voltly', 'Nodal Labs', 'Crafto', 'Beatline', 'glimmr'];
export const partnerLogos = [
  { name: 'Arcshift', mark: 'bolt' as const },
  { name: 'Cubebox', mark: 'cube' as const },
  { name: 'Quillpath', mark: 'stripes' as const },
  { name: 'Orbitra', mark: 'ring' as const },
  { name: 'Hexabank', mark: 'hex' as const },
  { name: 'Starloom', mark: 'burst' as const },
];
