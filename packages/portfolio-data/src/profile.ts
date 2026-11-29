import type { EditorProfile, WorkflowStage } from './types.js';

export const EDITOR_PROFILE: EditorProfile = {
  name: 'Your Name',
  moniker: 'CUT // GRADE',
  role: 'Video Editor & Colorist · DaVinci Resolve Studio',
  location: 'Remote / Worldwide',
  availability: 'Available for Q4/Q1 bookings',
  bio: 'I cut, grade, and finish commercials, music videos, narrative shorts, and high-retention YouTube films end-to-end inside DaVinci Resolve Studio — from assembly and Fusion motion work to ACES color pipelines and Fairlight mastering.',
  suite: 'DaVinci Resolve Studio 19 · ACEScct & DaVinci Wide Gamut · Fairlight 5.1/Stereo',
  // Replace with your master showreel YouTube link when ready:
  showreelYoutubeUrl: 'https://www.youtube.com/watch?v=PLACEHOLDER_MASTER_SHOWREEL',
  email: 'hello@yourdomain.com',
  socials: [
    { label: 'YouTube', href: 'https://www.youtube.com/@yourchannel' },
    { label: 'Instagram', href: 'https://instagram.com/yourhandle' },
    { label: 'Vimeo', href: 'https://vimeo.com/yourhandle' },
  ],
};

export const RESOLVE_WORKFLOW_STAGES: readonly WorkflowStage[] = [
  {
    page: 'Edit',
    title: 'Story & Rhythm',
    subtitle: 'Edit & Cut Pages',
    capabilities: [
      'Commercial, music video, and narrative assembly',
      'Multi-cam sync, speed-ramping & J/L-cut pacing',
      'YouTube retention-driven storytelling & chapter flow',
    ],
  },
  {
    page: 'Color',
    title: 'Color & Look Dev',
    subtitle: 'Color Page · Wide Gamut',
    capabilities: [
      'DaVinci Wide Gamut & ACEScct node pipelines',
      'Multi-camera matching (BRAW, RED, S-Log3, C-Log)',
      'Film print emulation, halation, grain & skin-tone isolation',
    ],
  },
  {
    page: 'Fusion',
    title: 'Motion & Cleanup',
    subtitle: 'Fusion VFX Page',
    capabilities: [
      'Kinetic typography, lower-thirds & UI callouts',
      'Planar tracking, screen replacements & rig/wire paint-out',
      'Custom transition rigs & optical-flow retiming',
    ],
  },
  {
    page: 'Fairlight',
    title: 'Sound & Delivery',
    subtitle: 'Fairlight Audio Page',
    capabilities: [
      'Dialogue EQ, de-reverb & Voice Isolation cleanup',
      'Foley layering, risers, impacts & music stem ducking',
      'Broadcast (-23 LUFS) & YouTube (-14 LUFS) masters',
    ],
  },
];
