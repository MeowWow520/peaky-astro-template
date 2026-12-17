/**
 * Home page copy, one object per section, in page order. src/pages/index.astro
 * spreads each object into its section: <HeroDashboard {...home.hero} />.
 */
import type { ComponentProps } from 'astro/types';
import type IconCards from '../sections/icon-cards/IconCards.astro';
import type JourneyBento from '../sections/journey-bento/JourneyBento.astro';
import type FeatureRows from '../sections/feature-rows/FeatureRows.astro';
import type ContactSplit from '../sections/contact-split/ContactSplit.astro';
import { contact as contactDetails } from '../data/site';
import { faq } from './shared';
import type LogoMarquee from '../sections/logo-marquee/LogoMarquee.astro';
import {
  siOpenjdk,
  siOpengl,
  siApachemaven,
} from 'simple-icons';


export const home = {

  hero: {
    badge: { label: 'Currently in Development', href: 'https://github.com/MeowWow520/escape-from-lily-java' },
    title: ['Escape from Lily', 'Beyond the Ordinary'],
    intro: 'An experimental open-source Java project built for curiosity, creativity, and exploration.',
    primary: { label: 'Github', href: 'https://github.com/MeowWow520/escape-from-lily-java' },
    secondary: { label: 'Get Started', href: '/#features' },
    dashboardImage: null,
    dashboardCode: {
      project: 'escape-from-lily',
      filename: 'Main.java',
      branch: 'main',
      runtime: 'Java 25',
      code: `package moe.meowwow520.efl;

public class Main {

    public static void main(String[] args) {
        // Every great idea starts somewhere.
        System.out.println(
            "Beyond the ordinary."
        );
    }

}`,
    },
  },

  logos: {
    variant: 'band',
    caption: 'Built with modern technologies',
    duration: 40,
    logos: [
      { name: 'Java', path: siOpenjdk.path },
      { name: 'LWJGL', mark: 'none' },
      { name: 'GLFW', mark: 'none' },
      { name: 'OpenGL', path: siOpengl.path },
      { name: 'NanoVG', mark: 'none' },
      { name: 'Maven', path: siApachemaven.path },
    ],
  } satisfies ComponentProps<typeof LogoMarquee>,
  intro: {
    title: ['Built with Curiosity', 'Designed for Exploration'],
    intro: 'Exploring the possibilities of software development, one component at a time.',
    items: [
      {
        icon: 'flow',
        title: 'Built from the Ground Up',
        text: 'From window management to rendering and user interfaces, exploring how software works beneath the surface.',
      },
      {
        icon: 'shield',
        title: 'Driven by Curiosity',
        text: 'An open-ended project shaped by curiosity, creativity, experimentation, and the freedom to try something different.',
      },
    ],
  } satisfies ComponentProps<typeof IconCards>,
  journey: {
    title: 'Behind the Project',
    intro: 'A closer look at the architecture, ideas, and ongoing development of Escape from Lily.',
    integration: {
      title: 'Native Architecture',
      text: 'Exploring desktop application development through a modular architecture and native graphics APIs.',
      stat: 'Java 25',
      statLabel: 'The foundation of Escape from Lily',
      note: 'Powered by GLFW, OpenGL, and NanoVG through LWJGL.',
      apps: [
        {
          name: 'OpenJDK',
          path: siOpenjdk.path,
          color: '#f72585',
        },
        {
          name: 'LWJGL',
          color: '#c0b5dc',
        },
        {
          name: 'OpenGL',
          path: siOpengl.path,
          color: '#4895ef',
        },
      ],
    },
    infrastructure: {
      title: 'An Evolving Project',
      text: 'An independent project that grows through continuous learning, experimentation, and refinement.',
      stat: 'WIP',
      statLabel: 'Currently in development',
      items: [
        { icon: 'flow', title: 'Modular Design', text: 'Independent and reusable components' },
        { icon: 'pen', title: 'Open Development', text: 'Source code available on GitHub' },
      ],
    },
  } satisfies ComponentProps<typeof JourneyBento>,

  how: {
    title: 'Under the Hood',
    intro: 'Explore the systems and technologies behind Escape from Lily.',
    rows: [
      {
        preview: {
          kind: 'code',
          filename: 'Window.java',
          code: `public class Window implements AutoCloseable {

    private long handle;

    public long getHandle() {
        return handle;
    }

    @Override
    public void close() {
        glfwDestroyWindow(handle);
    }

}`,
        },
        title: 'Window System',
        text: 'Exploring window creation, lifecycle management, event handling, and OpenGL context configuration through GLFW and LWJGL.',
        cta: { label: 'View Source', href: 'https://github.com/MeowWow520/escape-from-lily-java' },
      },
      {
        preview: {
          kind: 'diagram',
          title: 'Rendering Architecture',
          nodes: [
            {
              title: 'UI Components',
              description: 'Reusable interface elements',
            },
            {
              title: 'NanoVG',
              description: 'Vector graphics rendering',
            },
            {
              title: 'OpenGL',
              description: 'Graphics rendering backend',
            },
            {
              title: 'Native Graphics',
              description: 'Hardware-accelerated rendering',
            },
          ],
        },
        title: 'Rendering & UI',
        text: 'Exploring graphics rendering with OpenGL and NanoVG, with the goal of building a flexible and reusable user interface system.',
        cta: { label: 'View Source', href: 'https://github.com/MeowWow520/escape-from-lily-java' },
      },
      {
        preview: {
          kind: 'code',
          filename: 'Logging Example.java',
          code: `private static final Logger LOGGER =
    LogManager.getLogger(Main.class);

public static void main(String[] args) {

    LOGGER.info("Application started");

    try {
        // Application logic
    } catch (Exception e) {
        LOGGER.error("Unexpected error", e);
    }

}`,
        },
        title: 'Diagnostics',
        text: 'Exploring structured logging, exception handling, and diagnostic tools to make application behavior easier to understand and debug.',
        cta: { label: 'View Source', href: 'https://github.com/MeowWow520/escape-from-lily-java' },
      },
    ],
  } satisfies ComponentProps<typeof FeatureRows>,

  faq,
  contact: {
    id: 'contact',
    headingLevel: 'h2' as const,
    title: ["Let's Get", 'in Touch'],
    intro:
      'Have an idea, found a bug, or simply want to talk about the project? Feel free to reach out.',
    infoTitle: 'Find Me On',
    info: [
      { label: 'GitHub:', value: 'MeowWow520', href: 'https://github.com/MeowWow520' },
      { label: 'Email:', value: contactDetails.email, href: `mailto:${contactDetails.email}` },
    ],
    feedback: {
      title: 'Join the Conversation',
      text: 'Share your ideas, report bugs, or contribute to Escape from Lily.',
      links: [
        { label: 'Open an Issue', href: 'https://github.com/MeowWow520/escape-from-lily-java/issues/new' },
        { label: 'Pull Requests', href: 'https://github.com/MeowWow520/escape-from-lily-java/pulls' },
        { label: 'View Repository', href: 'https://github.com/MeowWow520/escape-from-lily-java' },
      ],
    },
  } satisfies ComponentProps<typeof ContactSplit>,
};
