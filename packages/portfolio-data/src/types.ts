export type VideoCategory =
  | 'Commercial'
  | 'Music Video'
  | 'Color Grading'
  | 'Narrative'
  | 'YouTube & Doc'
  | 'Vertical Reel';

export type ResolvePage =
  | 'Edit'
  | 'Cut'
  | 'Color'
  | 'Fusion'
  | 'Fairlight';

export interface VideoProject {
  /** Unique slug identifier */
  id: string;
  /** Project title displayed on cards and in the player modal */
  title: string;
  /** Primary video category used for filtering */
  category: VideoCategory;
  /** Client, artist, or channel name */
  client: string;
  /** Release year */
  year: string;
  /** Formatted runtime (e.g. "02:45") */
  duration: string;
  /** Source camera / delivery format */
  format: string;
  /** DaVinci Resolve pages & techniques used */
  resolveWorkflow: {
    pages: ResolvePage[];
    colorSpace: string;
    notes: string;
  };
  /** Short editorial summary */
  summary: string;
  /**
   * Paste your real YouTube URL here (supports watch?v=, youtu.be/, shorts/, or embed/).
   * Leave as a PLACEHOLDER_* URL to display the cinema slate placeholder card.
   */
  youtubeUrl: string;
  /** Aspect ratio of the deliverable */
  aspectRatio: '16:9' | '9:16' | '2.39:1';
  /** Accent gradient for the placeholder slate */
  slateTone: 'amber' | 'teal' | 'crimson' | 'cobalt' | 'emerald' | 'violet';
  /** Whether to highlight in the featured showreel/top section */
  featured?: boolean;
}

export interface EditorProfile {
  name: string;
  moniker: string;
  role: string;
  location: string;
  availability: string;
  bio: string;
  suite: string;
  showreelYoutubeUrl: string;
  email: string;
  socials: Array<{ label: string; href: string }>;
}

export interface WorkflowStage {
  page: ResolvePage;
  title: string;
  subtitle: string;
  capabilities: string[];
}

export interface DynamicVideoEntry {
  /** Unique client-generated ID */
  id: string;
  /** Main heading shown in the right-hand info panel */
  heading: string;
  /** Optional sub-heading / tagline */
  subheading: string;
  /** Category or client label */
  category: VideoCategory | string;
  /** YouTube URL or PLACEHOLDER_* string */
  youtubeUrl: string;
  /** Key features / highlights (rendered as structured list on the right) */
  features: string[];
  /** Client-side editorial or project notes */
  notes: string;
  /** ISO timestamp of last client-side update */
  updatedAt: string;
}
