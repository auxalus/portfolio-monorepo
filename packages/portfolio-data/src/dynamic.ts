import type { DynamicVideoEntry } from './types.js';

export const INITIAL_DYNAMIC_VIDEOS: readonly DynamicVideoEntry[] = [
  {
    id: 'dyn-color-reel-breakdown',
    heading: 'DaVinci Wide Gamut — Client Look Breakdown',
    subheading: 'Commercial Grade & Node Architecture',
    category: 'Color Grading',
    youtubeUrl: 'https://www.youtube.com/watch?v=PLACEHOLDER_DYNAMIC_01',
    features: [
      'ACEScct / DaVinci Wide Gamut intermediate pipeline',
      'Skin-tone isolation with Qualifier + Magic Mask',
      '35mm 2383 print emulation + subtle halation pass',
      'Delivered in 4K DCI ProRes 422 HQ & Rec.709 web master',
    ],
    notes:
      'Client requested a warm tungsten highlight roll-off while keeping shadow detail clean in night exteriors. Use this section to add new cuts, update features, or paste live YouTube links directly from the browser.',
    updatedAt: '2026-12-01T12:00:00.000Z',
  },
  {
    id: 'dyn-yt-retention-cut',
    heading: 'Creator Documentary — Retention Cut v2',
    subheading: 'Story Assembly, Fusion Callouts & Fairlight Mix',
    category: 'YouTube & Doc',
    youtubeUrl: 'https://www.youtube.com/watch?v=PLACEHOLDER_DYNAMIC_02',
    features: [
      'Tightened 45-second cold open hook with J-cut pacing',
      'Custom Fusion lower-thirds and animated chapter markers',
      'Fairlight Voice Isolation + -14 LUFS YouTube loudness master',
    ],
    notes:
      'Updated after client review: swapped intro B-roll at 00:18 and boosted room ambience under the workshop sequence.',
    updatedAt: '2026-12-01T12:00:00.000Z',
  },
];
