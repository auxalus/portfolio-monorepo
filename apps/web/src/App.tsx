import { useMemo, useState } from 'react';
import {
  EDITOR_PROFILE,
  RESOLVE_WORKFLOW_STAGES,
  VIDEO_CATEGORIES,
  VIDEO_PROJECTS,
  getYouTubeThumbnailUrl,
  isPlaceholderYouTubeUrl,
  type VideoCategory,
} from '@portfolio/data';
import { DynamicVideoSection } from './components/DynamicVideoSection';
import { ImageEditingSection } from './components/ImageEditingSection';
import { InquiryForm } from './components/InquiryForm';
import { ProjectCard } from './components/ProjectCard';
import { ThemeToggle } from './components/ThemeToggle';
import { VideoModal, projectToActiveVideo, type ActiveVideo } from './components/VideoModal';

type FilterValue = 'All' | VideoCategory;

export function App() {
  const [selectedCategory, setSelectedCategory] = useState<FilterValue>('All');
  const [activeVideo, setActiveVideo] = useState<ActiveVideo | null>(null);

  const filteredProjects = useMemo(() => {
    if (selectedCategory === 'All') return VIDEO_PROJECTS;
    return VIDEO_PROJECTS.filter((project) => project.category === selectedCategory);
  }, [selectedCategory]);

  const showreelThumb = getYouTubeThumbnailUrl(EDITOR_PROFILE.showreelYoutubeUrl);
  const showreelIsPlaceholder = isPlaceholderYouTubeUrl(EDITOR_PROFILE.showreelYoutubeUrl);

  const openShowreel = () => {
    setActiveVideo({
      id: 'master-showreel',
      title: `${EDITOR_PROFILE.name} — Master Showreel`,
      youtubeUrl: EDITOR_PROFILE.showreelYoutubeUrl,
      aspectRatio: '16:9',
      client: 'Selected Works',
      format: '4K DCI · DaVinci Resolve Studio',
      colorSpace: 'DaVinci Wide Gamut / ACEScct',
      summary:
        'A fast-paced compilation of commercial edits, music videos, narrative cuts, and color grading breakdowns.',
    });
  };

  return (
    <>
      <header className="site-header">
        <div className="container header-inner">
          <a href="#top" className="brand">
            <span className="brand-wheels" aria-hidden="true">
              <span className="wheel-dot wheel-dot--amber" />
              <span className="wheel-dot wheel-dot--teal" />
              <span className="wheel-dot wheel-dot--crimson" />
            </span>
            <span>{EDITOR_PROFILE.moniker}</span>
          </a>

          <nav className="nav-links" aria-label="Primary">
            <a href="#work">Selected Cuts</a>
            <a href="#image-editing">Image Editing</a>
            <a href="#studio-updates">Client Studio</a>
            <a href="#pipeline">Resolve Pipeline</a>
            <ThemeToggle />
            <a href="#contact" className="nav-cta">
              Book a Cut
            </a>
          </nav>
        </div>
      </header>

      <main id="top">
        <section className="hero">
          <div className="container hero-grid">
            <div>
              <div className="status-pill">
                <span className="status-dot" aria-hidden="true" />
                <span>{EDITOR_PROFILE.availability}</span>
              </div>

              <h1 className="hero-title">
                Cutting stories &amp; grading worlds in <span>DaVinci Resolve</span>.
              </h1>

              <p className="hero-bio">{EDITOR_PROFILE.bio}</p>

              <p className="hero-meta">
                {EDITOR_PROFILE.role} · {EDITOR_PROFILE.location}
              </p>

              <div className="hero-actions">
                <button type="button" className="btn btn-primary" onClick={openShowreel}>
                  ▶ Watch Master Showreel
                </button>
                <a href="#work" className="btn">
                  Browse by Video Type
                </a>
              </div>
            </div>

            <button
              type="button"
              className="card-media-btn"
              onClick={openShowreel}
              aria-label="Open Master Showreel player"
            >
              <div className="slate-frame slate-frame--amber">
                {showreelThumb && !showreelIsPlaceholder && (
                  <img
                    className="thumb-img"
                    src={showreelThumb}
                    alt="Master Showreel thumbnail"
                  />
                )}

                <div className="slate-top" style={{ position: 'relative', zIndex: 1 }}>
                  <span className="slate-badge">
                    {showreelIsPlaceholder ? 'MASTER REEL · YT PLACEHOLDER' : 'MASTER SHOWREEL'}
                  </span>
                  <span>TC 01:00:00:00</span>
                </div>

                <div className="slate-center" style={{ position: 'relative', zIndex: 1 }}>
                  <span className="play-circle" aria-hidden="true">
                    ▶
                  </span>
                  <strong style={{ fontSize: '1rem' }}>2026 Showreel</strong>
                  {showreelIsPlaceholder && (
                    <span className="slate-placeholder-note">
                      PLACEHOLDER_MASTER_SHOWREEL
                    </span>
                  )}
                </div>

                <div className="slate-bottom" style={{ position: 'relative', zIndex: 1 }}>
                  <span>{EDITOR_PROFILE.suite}</span>
                </div>
              </div>
            </button>
          </div>
        </section>

        <section id="work" className="section">
          <div className="container">
            <div className="section-header">
              <div>
                <p className="section-eyebrow">Portfolio Archive</p>
                <h2 className="section-title">Selected Cuts &amp; Grades</h2>
              </div>

              <div className="filter-bar" role="group" aria-label="Filter videos by category">
                {(['All', ...VIDEO_CATEGORIES] as const).map((category) => (
                  <button
                    key={category}
                    type="button"
                    className="filter-pill"
                    aria-pressed={selectedCategory === category}
                    onClick={() => setSelectedCategory(category)}
                  >
                    {category}
                  </button>
                ))}
              </div>
            </div>

            <div className="projects-grid">
              {filteredProjects.map((project) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  onSelect={(item) => setActiveVideo(projectToActiveVideo(item))}
                />
              ))}
            </div>
          </div>
        </section>

        <ImageEditingSection />

        <DynamicVideoSection
          onOpenModal={(entry) =>
            setActiveVideo({
              id: entry.id,
              title: entry.heading,
              youtubeUrl: entry.youtubeUrl,
              aspectRatio: '16:9',
              client: entry.category,
              summary: entry.notes,
            })
          }
        />

        <section id="pipeline" className="section workflow-section">
          <div className="container">
            <div className="section-header">
              <div>
                <p className="section-eyebrow">End-to-End Post Production</p>
                <h2 className="section-title">Inside the DaVinci Resolve Suite</h2>
              </div>
            </div>

            <div className="workflow-grid">
              {RESOLVE_WORKFLOW_STAGES.map((stage) => (
                <article key={stage.page} className="workflow-card">
                  <span className="workflow-page-tag">{stage.page} Page</span>
                  <h3>{stage.title}</h3>
                  <p className="workflow-subtitle">{stage.subtitle}</p>
                  <ul className="workflow-list">
                    {stage.capabilities.map((cap) => (
                      <li key={cap}>{cap}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="section">
          <div className="container contact-grid">
            <div>
              <p className="section-eyebrow">Bookings &amp; Inquiries</p>
              <h2 className="section-title" style={{ marginBottom: '0.85rem' }}>
                Let&apos;s cut your next film.
              </h2>
              <p style={{ color: 'var(--text-secondary)', marginTop: 0 }}>
                Whether you need a punchy commercial edit, a full ACEScct color grade, Fusion
                cleanup, or a retention-focused YouTube documentary cut, send over your footage
                specs and target delivery date.
              </p>
              <p className="hero-meta" style={{ marginTop: '1.25rem' }}>
                Direct email: <a href={`mailto:${EDITOR_PROFILE.email}`}>{EDITOR_PROFILE.email}</a>
              </p>
            </div>

            <InquiryForm recipientEmail={EDITOR_PROFILE.email} />
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-inner">
          <span>
            © {new Date().getFullYear()} {EDITOR_PROFILE.name} · Built with DaVinci Resolve Studio
          </span>
          <div className="footer-links">
            {EDITOR_PROFILE.socials.map((social) => (
              <a key={social.label} href={social.href} target="_blank" rel="noreferrer">
                {social.label}
              </a>
            ))}
          </div>
        </div>
      </footer>

      <VideoModal video={activeVideo} onClose={() => setActiveVideo(null)} />
    </>
  );
}
