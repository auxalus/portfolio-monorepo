import { getYouTubeThumbnailUrl, isPlaceholderYouTubeUrl, type VideoProject } from '@portfolio/data';

interface ProjectCardProps {
  project: VideoProject;
  onSelect: (project: VideoProject) => void;
}

export function ProjectCard({ project, onSelect }: ProjectCardProps) {
  const thumbUrl = getYouTubeThumbnailUrl(project.youtubeUrl);
  const isPlaceholder = isPlaceholderYouTubeUrl(project.youtubeUrl);

  return (
    <article className="project-card">
      <button
        type="button"
        className="card-media-btn"
        onClick={() => onSelect(project)}
        aria-label={`Open ${project.title} video preview`}
      >
        <div className={`slate-frame slate-frame--${project.slateTone}`}>
          {thumbUrl && !isPlaceholder && (
            <img
              className="thumb-img"
              src={thumbUrl}
              alt={`${project.title} thumbnail`}
              loading="lazy"
            />
          )}

          <div className="slate-top" style={{ position: 'relative', zIndex: 1 }}>
            <span className="slate-badge">
              {isPlaceholder ? 'YT PLACEHOLDER' : 'YOUTUBE READY'}
            </span>
            <span>{project.aspectRatio} · {project.duration}</span>
          </div>

          <div className="slate-center" style={{ position: 'relative', zIndex: 1 }}>
            <span className="play-circle" aria-hidden="true">
              ▶
            </span>
            {isPlaceholder && (
              <span className="slate-placeholder-note" title={project.youtubeUrl}>
                {project.youtubeUrl.split('v=')[1] ?? project.youtubeUrl.split('/').pop()}
              </span>
            )}
          </div>

          <div className="slate-bottom" style={{ position: 'relative', zIndex: 1 }}>
            <span>{project.format}</span>
            <span>{project.year}</span>
          </div>
        </div>
      </button>

      <div className="card-body">
        <div className="card-meta-row">
          <span className="card-category">{project.category}</span>
          <span>{project.client}</span>
        </div>

        <h3 className="card-title">{project.title}</h3>
        <p className="card-summary">{project.summary}</p>

        <div className="resolve-tags" aria-label="DaVinci Resolve pages used">
          {project.resolveWorkflow.pages.map((page) => (
            <span key={page} className="resolve-tag">
              {page}
            </span>
          ))}
          <span className="resolve-tag">{project.resolveWorkflow.colorSpace}</span>
        </div>
      </div>
    </article>
  );
}
