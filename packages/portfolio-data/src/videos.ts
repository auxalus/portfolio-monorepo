import type { VideoCategory, VideoProject } from './types.js';

export const VIDEO_CATEGORIES: readonly VideoCategory[] = [
  'Commercial',
  'Music Video',
  'Color Grading',
  'Narrative',
  'YouTube & Doc',
  'Vertical Reel',
] as const;

/**
 * Replace any `youtubeUrl` below with your actual YouTube link
 * (e.g. "https://www.youtube.com/watch?v=dQw4w9WgXcQ" or "https://youtu.be/...").
 * While a URL contains `PLACEHOLDER`, the UI renders an interactive DaVinci Resolve
 * slate placeholder with a direct "Placeholder" badge and instructions.
 */
export const VIDEO_PROJECTS: readonly VideoProject[] = [
  {
    id: 'apex-runner-campaign',
    title: 'Apex Runner — Night City Launch',
    category: 'Commercial',
    client: 'Kinetix Athletics',
    year: '2026',
    duration: '01:15',
    format: '4K DCI · ProRes 422 HQ',
    resolveWorkflow: {
      pages: ['Edit', 'Color', 'Fusion', 'Fairlight'],
      colorSpace: 'DaVinci Wide Gamut / Intermediate',
      notes: 'Rhythmic speed-ramping, Halation + Film Look Creator, and custom Fairlight riser stems.',
    },
    summary:
      'High-tempo footwear launch spot cut to percussion transients, graded with a split-tone sodium-vapor and cyan night palette.',
    youtubeUrl: 'https://www.youtube.com/watch?v=PLACEHOLDER_COMMERCIAL_01',
    aspectRatio: '16:9',
    slateTone: 'amber',
    featured: true,
  },
  {
    id: 'neon-mirage-mv',
    title: 'Neon Mirage — Official Music Video',
    category: 'Music Video',
    client: 'Solis & The Static',
    year: '2026',
    duration: '03:42',
    format: '6K BRAW · 2.39:1 Anamorphic',
    resolveWorkflow: {
      pages: ['Cut', 'Edit', 'Color', 'Fusion'],
      colorSpace: 'ACEScct',
      notes: 'Multi-cam sync on Cut page, Fusion planar-tracked lyric projections, and 35mm 2383 print emulation.',
    },
    summary:
      'Performance and narrative music video blending match-cut transitions, optical flow slow-motion, and rich anamorphic flare grading.',
    youtubeUrl: 'https://www.youtube.com/watch?v=PLACEHOLDER_MUSIC_VIDEO_01',
    aspectRatio: '2.39:1',
    slateTone: 'crimson',
    featured: true,
  },
  {
    id: 'monolith-look-reel',
    title: '2026 Color Grading & Look Dev Breakdown',
    category: 'Color Grading',
    client: 'Selected Commercial & Narrative',
    year: '2026',
    duration: '02:08',
    format: '4K UHD · 10-bit 4:2:2',
    resolveWorkflow: {
      pages: ['Color'],
      colorSpace: 'DaVinci Wide Gamut → Rec.709-A',
      notes: 'Node-tree breakdowns: CST, exposure/balance, Power Windows, Magic Mask subject isolation, and DCTL film curve.',
    },
    summary:
      'Before-and-after wipe reel demonstrating skin-tone preservation, shot matching across RED/Sony/Blackmagic cameras, and moody look development.',
    youtubeUrl: 'https://www.youtube.com/watch?v=PLACEHOLDER_COLOR_GRADE_01',
    aspectRatio: '16:9',
    slateTone: 'teal',
    featured: true,
  },
  {
    id: 'last-ferry-short',
    title: 'The Last Ferry Home',
    category: 'Narrative',
    client: 'Independent Short Film',
    year: '2025',
    duration: '11:24',
    format: '4K DCI · 24fps',
    resolveWorkflow: {
      pages: ['Edit', 'Color', 'Fairlight'],
      colorSpace: 'ACEScct',
      notes: 'Pacing-driven J/L-cut assembly, dialogue ADR cleanup, and overcast coastal LUT architecture.',
    },
    summary:
      'Quiet character drama edited for emotional breath and subtext, with atmospheric Fairlight soundscapes and restrained natural grading.',
    youtubeUrl: 'https://www.youtube.com/watch?v=PLACEHOLDER_NARRATIVE_01',
    aspectRatio: '2.39:1',
    slateTone: 'cobalt',
  },
  {
    id: 'studio-craft-doc',
    title: 'Inside the Luthier’s Workshop',
    category: 'YouTube & Doc',
    client: 'Crafted Originals Channel',
    year: '2026',
    duration: '14:50',
    format: '4K UHD · YouTube Master (-14 LUFS)',
    resolveWorkflow: {
      pages: ['Edit', 'Color', 'Fusion', 'Fairlight'],
      colorSpace: 'Rec.709 Gamma 2.4',
      notes: 'Story-arc documentary cut, Fusion lower-thirds & chapter callouts, Fairlight loudness normalization.',
    },
    summary:
      'Long-form YouTube mini-documentary balancing A-roll interview clarity, tactile B-roll sound design, and retention-focused chapter pacing.',
    youtubeUrl: 'https://www.youtube.com/watch?v=PLACEHOLDER_YOUTUBE_DOC_01',
    aspectRatio: '16:9',
    slateTone: 'emerald',
  },
  {
    id: 'espresso-kinetic-reel',
    title: 'Single Origin — 60s Kinetic Social Cut',
    category: 'Vertical Reel',
    client: 'Roast & Co.',
    year: '2026',
    duration: '00:48',
    format: '4K Vertical (2160×3840) · 60fps',
    resolveWorkflow: {
      pages: ['Cut', 'Fusion', 'Color', 'Fairlight'],
      colorSpace: 'DaVinci Wide Gamut',
      notes: 'Smart Reframe, Fusion whip-pan motion blur titles, and punchy Foley layering.',
    },
    summary:
      'Fast-paced vertical reel engineered for mobile retention with beat-synced macro shots, custom motion graphics, and tactile sound hits.',
    youtubeUrl: 'https://www.youtube.com/shorts/PLACEHOLDER_VERTICAL_REEL_01',
    aspectRatio: '9:16',
    slateTone: 'violet',
  },
  {
    id: 'horizon-ev-spec',
    title: 'Horizon GT — Spec Automotive Spot',
    category: 'Commercial',
    client: 'Spec / Passion Project',
    year: '2025',
    duration: '01:02',
    format: '4K DCI · BRAW 5:1',
    resolveWorkflow: {
      pages: ['Edit', 'Color', 'Fusion', 'Fairlight'],
      colorSpace: 'DaVinci Wide Gamut',
      notes: 'Tracking rig removal in Fusion, metallic paint specular control, and engine-note Fairlight mix.',
    },
    summary:
      'Rolling rig automotive spec commercial showcasing clean Fusion paint-outs, dynamic speed ramps, and rich tungsten-vs-twilight contrast.',
    youtubeUrl: 'https://www.youtube.com/watch?v=PLACEHOLDER_COMMERCIAL_02',
    aspectRatio: '2.39:1',
    slateTone: 'amber',
  },
  {
    id: 'creator-essay-edit',
    title: 'Why Cinema Lenses Feel Alive — Video Essay',
    category: 'YouTube & Doc',
    client: 'Frame & Focal',
    year: '2026',
    duration: '09:18',
    format: '4K UHD · YouTube Master',
    resolveWorkflow: {
      pages: ['Edit', 'Fusion', 'Fairlight'],
      colorSpace: 'Rec.709',
      notes: 'Fusion optical-diagram animations, side-by-side frame comparisons, and crisp voiceover chain.',
    },
    summary:
      'Visual video essay combining analytical Fusion motion graphics with cinema clip breakdowns and tight comedic/editorial timing.',
    youtubeUrl: 'https://www.youtube.com/watch?v=PLACEHOLDER_YOUTUBE_DOC_02',
    aspectRatio: '16:9',
    slateTone: 'cobalt',
  },
];
