import { useEffect, useState, type FormEvent } from 'react';
import {
  INITIAL_DYNAMIC_VIDEOS,
  VIDEO_CATEGORIES,
  getYouTubeEmbedUrl,
  getYouTubeThumbnailUrl,
  isPlaceholderYouTubeUrl,
  type DynamicVideoEntry,
} from '@portfolio/data';

const STORAGE_KEY = 'portfolio-dynamic-videos-v1';

function loadStoredVideos(): DynamicVideoEntry[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [...INITIAL_DYNAMIC_VIDEOS];
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed) && parsed.length > 0) {
      return parsed;
    }
  } catch {
    // Fall back to seed entries if storage is unavailable or corrupted
  }
  return [...INITIAL_DYNAMIC_VIDEOS];
}

function saveVideos(entries: DynamicVideoEntry[]) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
  } catch {
    // Ignore storage quota / privacy-mode errors; keep in-memory state working
  }
}

interface DynamicVideoSectionProps {
  onOpenModal?: (entry: DynamicVideoEntry) => void;
}

export function DynamicVideoSection({ onOpenModal }: DynamicVideoSectionProps) {
  const [videos, setVideos] = useState<DynamicVideoEntry[]>(() => loadStoredVideos());
  const [selectedId, setSelectedId] = useState<string>(() => loadStoredVideos()[0]?.id ?? '');
  const [editorMode, setEditorMode] = useState<'view' | 'add' | 'edit'>('view');

  // Form state for add/edit
  const [heading, setHeading] = useState('');
  const [subheading, setSubheading] = useState('');
  const [category, setCategory] = useState<string>(VIDEO_CATEGORIES[0]);
  const [youtubeUrl, setYoutubeUrl] = useState('');
  const [featuresText, setFeaturesText] = useState('');
  const [notes, setNotes] = useState('');

  // Keep synced across browser tabs
  useEffect(() => {
    const onStorage = (e: StorageEvent) => {
      if (e.key !== STORAGE_KEY) return;
      const next = loadStoredVideos();
      setVideos(next);
      if (next.length > 0 && !next.some((v) => v.id === selectedId)) {
        setSelectedId(next[0].id);
      }
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, [selectedId]);

  const activeVideo = videos.find((v) => v.id === selectedId) ?? videos[0] ?? null;

  const openAddForm = () => {
    setHeading('');
    setSubheading('');
    setCategory(VIDEO_CATEGORIES[0]);
    setYoutubeUrl(`https://www.youtube.com/watch?v=PLACEHOLDER_DYNAMIC_${String(videos.length + 1).padStart(2, '0')}`);
    setFeaturesText('4K DaVinci Resolve Edit\nACEScct Color Grade\nFairlight Loudness Mix');
    setNotes('');
    setEditorMode('add');
  };

  const openEditForm = () => {
    if (!activeVideo) return;
    setHeading(activeVideo.heading);
    setSubheading(activeVideo.subheading);
    setCategory(activeVideo.category);
    setYoutubeUrl(activeVideo.youtubeUrl);
    setFeaturesText(activeVideo.features.join('\n'));
    setNotes(activeVideo.notes);
    setEditorMode('edit');
  };

  const handleSave = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!e.currentTarget.reportValidity()) return;

    const cleanFeatures = featuresText
      .split('\n')
      .map((line) => line.trim())
      .filter(Boolean);

    const normalizedUrl =
      youtubeUrl.trim() ||
      `https://www.youtube.com/watch?v=PLACEHOLDER_DYNAMIC_${Date.now()}`;

    if (editorMode === 'add') {
      const newEntry: DynamicVideoEntry = {
        id: `dyn-${Date.now()}`,
        heading: heading.trim(),
        subheading: subheading.trim(),
        category: category.trim() || 'Commercial',
        youtubeUrl: normalizedUrl,
        features: cleanFeatures.length > 0 ? cleanFeatures : ['DaVinci Resolve Studio Edit'],
        notes: notes.trim() || 'Added via client-side studio editor.',
        updatedAt: new Date().toISOString(),
      };
      const next = [newEntry, ...videos];
      setVideos(next);
      saveVideos(next);
      setSelectedId(newEntry.id);
    } else if (editorMode === 'edit' && activeVideo) {
      const next = videos.map((item) =>
        item.id === activeVideo.id
          ? {
              ...item,
              heading: heading.trim(),
              subheading: subheading.trim(),
              category: category.trim() || item.category,
              youtubeUrl: normalizedUrl,
              features: cleanFeatures.length > 0 ? cleanFeatures : item.features,
              notes: notes.trim(),
              updatedAt: new Date().toISOString(),
            }
          : item
      );
      setVideos(next);
      saveVideos(next);
    }

    setEditorMode('view');
  };

  const handleDeleteActive = () => {
    if (!activeVideo || videos.length <= 1) return;
    const next = videos.filter((v) => v.id !== activeVideo.id);
    setVideos(next);
    saveVideos(next);
    setSelectedId(next[0]?.id ?? '');
    setEditorMode('view');
  };

  const handleResetDefaults = () => {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore
    }
    const defaults = [...INITIAL_DYNAMIC_VIDEOS];
    setVideos(defaults);
    setSelectedId(defaults[0]?.id ?? '');
    setEditorMode('view');
  };

  const activeEmbedUrl = activeVideo ? getYouTubeEmbedUrl(activeVideo.youtubeUrl) : null;
  const activeIsPlaceholder = activeVideo ? isPlaceholderYouTubeUrl(activeVideo.youtubeUrl) : true;

  return (
    <section id="studio-updates" className="section dynamic-section">
      <div className="container">
        <div className="section-header">
          <div>
            <p className="section-eyebrow">Client Showcase &amp; Live Notes</p>
            <h2 className="section-title">Dynamic Video Studio</h2>
          </div>

          <div className="dynamic-toolbar">
            <button
              type="button"
              className="btn btn-primary"
              onClick={openAddForm}
            >
              + Add New Video
            </button>
            {activeVideo && editorMode === 'view' && (
              <button type="button" className="btn" onClick={openEditForm}>
                Edit Info &amp; Notes
              </button>
            )}
            <button type="button" className="btn" onClick={handleResetDefaults}>
              Reset Defaults
            </button>
          </div>
        </div>

        <div className="dynamic-split">
          {/* LEFT: Video Stage + Video List */}
          <div className="dynamic-left">
            {activeVideo && (
              <div className="dynamic-stage">
                {activeEmbedUrl && !activeIsPlaceholder ? (
                  <div className="dynamic-player-wrap">
                    <iframe
                      className="modal-iframe"
                      src={activeEmbedUrl}
                      title={activeVideo.heading}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    />
                  </div>
                ) : (
                  <div className="slate-frame slate-frame--amber">
                    <div className="slate-top" style={{ position: 'relative', zIndex: 1 }}>
                      <span className="slate-badge">YT PLACEHOLDER</span>
                      <span>{activeVideo.category}</span>
                    </div>

                    <div className="slate-center" style={{ position: 'relative', zIndex: 1 }}>
                      <button
                        type="button"
                        className="play-circle"
                        style={{ border: 0, cursor: 'pointer' }}
                        onClick={() => onOpenModal?.(activeVideo)}
                        aria-label={`Preview ${activeVideo.heading} in modal`}
                      >
                        ▶
                      </button>
                      <span className="slate-placeholder-note" title={activeVideo.youtubeUrl}>
                        {activeVideo.youtubeUrl}
                      </span>
                    </div>

                    <div className="slate-bottom" style={{ position: 'relative', zIndex: 1 }}>
                      <span>Paste a real YouTube link via &ldquo;Edit Info &amp; Notes&rdquo;</span>
                    </div>
                  </div>
                )}
              </div>
            )}

            <div className="dynamic-list" role="list" aria-label="Dynamic videos">
              {videos.map((item) => {
                const thumb = getYouTubeThumbnailUrl(item.youtubeUrl);
                const isSelected = item.id === activeVideo?.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="listitem"
                    className={`dynamic-list-item ${isSelected ? 'is-selected' : ''}`}
                    aria-current={isSelected ? 'true' : undefined}
                    onClick={() => {
                      setSelectedId(item.id);
                      setEditorMode('view');
                    }}
                  >
                    <div className="dynamic-list-thumb">
                      {thumb ? (
                        <img src={thumb} alt="" loading="lazy" />
                      ) : (
                        <span>YT</span>
                      )}
                    </div>
                    <div className="dynamic-list-meta">
                      <span className="dynamic-list-cat">{item.category}</span>
                      <strong className="dynamic-list-title">{item.heading}</strong>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* RIGHT: Video Info, Features, Notes OR Client Add/Edit Form */}
          <div className="dynamic-right">
            {editorMode === 'view' && activeVideo ? (
              <article className="dynamic-info-card">
                <div className="card-meta-row">
                  <span className="card-category">{activeVideo.category}</span>
                  <span>
                    Updated {new Date(activeVideo.updatedAt).toLocaleDateString()}
                  </span>
                </div>

                <h3 className="dynamic-heading">{activeVideo.heading}</h3>
                {activeVideo.subheading && (
                  <p className="dynamic-subheading">{activeVideo.subheading}</p>
                )}

                <div className="dynamic-block">
                  <h4 className="dynamic-block-title">Key Features &amp; Specs</h4>
                  <ul className="dynamic-features-list">
                    {activeVideo.features.map((feat, idx) => (
                      <li key={`${idx}-${feat}`}>{feat}</li>
                    ))}
                  </ul>
                </div>

                <div className="dynamic-block">
                  <h4 className="dynamic-block-title">Client &amp; Editorial Notes</h4>
                  <p className="dynamic-notes-text">{activeVideo.notes}</p>
                </div>

                <div className="dynamic-info-actions">
                  <button type="button" className="btn" onClick={openEditForm}>
                    Edit Heading, Features &amp; Notes
                  </button>
                  {onOpenModal && (
                    <button
                      type="button"
                      className="btn"
                      onClick={() => onOpenModal(activeVideo)}
                    >
                      Open Theater Modal
                    </button>
                  )}
                </div>
              </article>
            ) : (
              <form className="dynamic-editor-form" onSubmit={handleSave}>
                <div className="dynamic-editor-header">
                  <h3 style={{ margin: 0 }}>
                    {editorMode === 'add' ? 'Add New Video' : 'Edit Video Info & Notes'}
                  </h3>
                  <button
                    type="button"
                    className="btn"
                    onClick={() => setEditorMode('view')}
                  >
                    Cancel
                  </button>
                </div>

                <div className="field">
                  <label htmlFor="dyn-heading">Video Heading</label>
                  <input
                    id="dyn-heading"
                    type="text"
                    required
                    value={heading}
                    onChange={(e) => setHeading(e.target.value)}
                    placeholder="e.g. Summer Campaign — Director’s Cut"
                  />
                </div>

                <div className="field">
                  <label htmlFor="dyn-subheading">Sub-heading</label>
                  <input
                    id="dyn-subheading"
                    type="text"
                    value={subheading}
                    onChange={(e) => setSubheading(e.target.value)}
                    placeholder="e.g. 60s Commercial · DaVinci Wide Gamut Grade"
                  />
                </div>

                <div className="dynamic-form-row">
                  <div className="field">
                    <label htmlFor="dyn-category">Category</label>
                    <select
                      id="dyn-category"
                      value={category}
                      onChange={(e) => setCategory(e.target.value)}
                    >
                      {VIDEO_CATEGORIES.map((cat) => (
                        <option key={cat} value={cat}>
                          {cat}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="field">
                    <label htmlFor="dyn-youtube">YouTube Link (or Placeholder)</label>
                    <input
                      id="dyn-youtube"
                      type="url"
                      value={youtubeUrl}
                      onChange={(e) => setYoutubeUrl(e.target.value)}
                      placeholder="https://www.youtube.com/watch?v=..."
                    />
                  </div>
                </div>

                <div className="field">
                  <label htmlFor="dyn-features">Features (one per line)</label>
                  <textarea
                    id="dyn-features"
                    value={featuresText}
                    onChange={(e) => setFeaturesText(e.target.value)}
                    placeholder={'ACEScct Color Pipeline\nFusion Motion Titles\nFairlight -14 LUFS Master'}
                  />
                </div>

                <div className="field">
                  <label htmlFor="dyn-notes">Client &amp; Editorial Notes</label>
                  <textarea
                    id="dyn-notes"
                    required
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Add revision notes, grading decisions, or client deliverables..."
                  />
                </div>

                <div className="dynamic-info-actions">
                  <button type="submit" className="btn btn-primary">
                    {editorMode === 'add' ? 'Publish Video to Left Panel' : 'Save Changes'}
                  </button>
                  {editorMode === 'edit' && videos.length > 1 && (
                    <button
                      type="button"
                      className="btn"
                      onClick={handleDeleteActive}
                    >
                      Delete Video
                    </button>
                  )}
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
