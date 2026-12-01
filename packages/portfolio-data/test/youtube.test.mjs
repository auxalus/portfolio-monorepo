import test from 'node:test';
import assert from 'node:assert/strict';
import {
  VIDEO_PROJECTS,
  EDITOR_PROFILE,
  INITIAL_DYNAMIC_VIDEOS,
  parseYouTubeId,
  isPlaceholderYouTubeUrl,
  getYouTubeEmbedUrl,
  getYouTubeThumbnailUrl,
} from '../dist/index.js';

test('parseYouTubeId extracts IDs from standard YouTube URL formats', () => {
  assert.equal(parseYouTubeId('https://www.youtube.com/watch?v=dQw4w9WgXcQ'), 'dQw4w9WgXcQ');
  assert.equal(parseYouTubeId('https://youtu.be/dQw4w9WgXcQ?t=42'), 'dQw4w9WgXcQ');
  assert.equal(parseYouTubeId('https://www.youtube.com/shorts/dQw4w9WgXcQ'), 'dQw4w9WgXcQ');
  assert.equal(parseYouTubeId('https://www.youtube.com/embed/dQw4w9WgXcQ'), 'dQw4w9WgXcQ');
});

test('parseYouTubeId treats placeholder URLs as null', () => {
  assert.equal(parseYouTubeId('https://www.youtube.com/watch?v=PLACEHOLDER_COMMERCIAL_01'), null);
  assert.equal(isPlaceholderYouTubeUrl(EDITOR_PROFILE.showreelYoutubeUrl), true);
  assert.equal(getYouTubeEmbedUrl('https://www.youtube.com/watch?v=PLACEHOLDER_01'), null);
  assert.equal(getYouTubeThumbnailUrl('https://www.youtube.com/watch?v=PLACEHOLDER_01'), null);
});

test('getYouTubeEmbedUrl uses privacy-enhanced youtube-nocookie domain', () => {
  assert.equal(
    getYouTubeEmbedUrl('https://youtu.be/dQw4w9WgXcQ'),
    'https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ?rel=0&modestbranding=1'
  );
});

test('all portfolio projects have unique IDs and valid YouTube placeholder or URL strings', () => {
  const ids = new Set();
  for (const project of VIDEO_PROJECTS) {
    assert.ok(project.id.length > 0, 'Project ID should be non-empty');
    assert.equal(ids.has(project.id), false, `Duplicate project ID: ${project.id}`);
    ids.add(project.id);
    assert.ok(project.youtubeUrl.startsWith('https://'), `Expected https URL for ${project.id}`);
  }
});

test('initial dynamic video entries have headings, features, notes, and https YouTube URLs', () => {
  assert.ok(INITIAL_DYNAMIC_VIDEOS.length >= 2);
  for (const entry of INITIAL_DYNAMIC_VIDEOS) {
    assert.ok(entry.heading.length > 0);
    assert.ok(Array.isArray(entry.features) && entry.features.length > 0);
    assert.ok(entry.notes.length > 0);
    assert.ok(entry.youtubeUrl.startsWith('https://'));
  }
});
