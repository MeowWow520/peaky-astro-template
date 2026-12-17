/**
 * Sample copy and item types for the journey bento section. Replace the copy
 * through the section's props; these defaults only make <JourneyBento />
 * render a complete section on its own.
 */

/** Icons drawn in Icon.astro. */
export type IconName = 'user' | 'pen' | 'flow' | 'shield' | 'star';

/** One row in the users panel: an icon chip, a bold title and a line of text. */
export interface PanelRow {
  /** An icon name from Icon.astro; an unknown name draws `flow`. */
  icon: IconName | (string & {});
  title: string;
  text: string;
}

/** One app tile in the integration panel (AppTile.astro draws the glyph). */
export type AppGlyph = 'chat' | 'swirl' | 'petals';

/** A custom technology logo displayed in an app tile. */
export interface CustomAppTile {
  name: string;
  /** Custom SVG path drawn on a 24px grid. */
  path?: string;
  /** URL of a local or external logo image. */
  src?: string;
  /** Custom icon colour. */
  color?: string;
}

/** An original glyph or a custom technology logo. */
export type AppTileData = AppGlyph | CustomAppTile;


export interface IntegrationCardData {
  title: string;
  text: string;
  /** Big figure in the panel, e.g. "200%". */
  stat: string;
  statLabel: string;
  /** Line under the app tiles; empty hides it. */
  note?: string;
  /** The tiles, joined by connector lines (three fit one row). */
  apps?: AppTileData[];
}

export interface InfrastructureCardData {
  title: string;
  text: string;
  /** Big figure in the panel, e.g. "120k+". */
  stat: string;
  /** Small trend beside the figure, e.g. "9.2%"; empty hides it. */
  trend?: string;
  statLabel: string;
  items: PanelRow[];
}

export const defaultApps: AppGlyph[] = ['chat', 'swirl', 'petals'];

export const defaultTitle = 'How We Got Here';

export const defaultIntro = 'A short look at where we started, what we care about and the promise behind every release we ship.';

export const defaultIntegration: IntegrationCardData = {
  title: 'Fast Connections',
  text: 'Open Connectors Keep Every Tool You Use in Step.',
  stat: '3x',
  statLabel: 'Faster Setup',
  note: 'Link the apps your team already uses in minutes.',
  apps: defaultApps,
};

export const defaultInfrastructure: InfrastructureCardData = {
  title: 'Room to Grow',
  text: 'Infrastructure That Scales with Your Traffic and Your Daily Workloads.',
  stat: '50k+',
  trend: '8.4%',
  statLabel: 'Teams working every day',
  items: [
    { icon: 'user', title: 'Flexible Journeys', text: 'Shaped Around Real Needs' },
    { icon: 'pen', title: 'Help Around the Clock', text: 'A Person Ready to Answer' },
  ],
};
