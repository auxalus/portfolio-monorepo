import { useEffect, useRef } from 'react';
import { getYouTubeEmbedUrl, isPlaceholderYouTubeUrl, type VideoProject } from '@portfolio/data';

export interface ActiveVideo {
  id: string;
  title: string;
  youtubeUrl: string;
  aspectRatio: '16:9' | '9:16' | '2.39:1';
  client?: string;
  format?: string;
  colorSpace?: string;
  notes?: string;
  summary?: string;
}

export function projectToActiveVideo(project: VideoProject): ActiveVideo {
  return {
    id: project.id,
    title: project.title,
    youtubeUrl: project.youtubeUrl,
    aspectRatio: project.aspectRatio,
    client: project.client,
    format: project.format,
    colorSpace: project.resolveWorkflow.colorSpace,
    notes: project.resolveWorkflow.notes,
    summary: project.summary,
  };
}

interface VideoModalProps {
  video: ActiveVideo | null;
  onClose: () => void;
}

export function VideoModal({ video, onClose }: VideoModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (video && !dialog.open) {
      dialog.showModal();
    } else if (!video && dialog.open) {
      dialog.close();
    }
  }, [video]);

  // Mandatory fallback for browsers without native <dialog closedby="any"> support (e.g. Safari)
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || 'closedBy' in HTMLDialogElement.prototype) return;

    const outside = (e: PointerEvent) => {
      const r = dialog.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };

    let pressedOutside = false;
    const onPointerDown = (e: PointerEvent) => {
      pressedOutside = outside(e);
    };
    const onPointerUp = (e: PointerEvent) => {
      if (pressedOutside && outside(e)) {
        dialog.close();
      }
    };

    dialog.addEventListener('pointerdown', onPointerDown);
    dialog.addEventListener('pointerup', onPointerUp);
    return () => {
      dialog.removeEventListener('pointerdown', onPointerDown);
      dialog.removeEventListener('pointerup', onPointerUp);
    };
  }, []);

  const handleClose = () => {
    const dialog = dialogRef.current;
    if (dialog) {
      dialog.returnValue = '';
    }
    onClose();
  };

  const embedUrl = video ? getYouTubeEmbedUrl(video.youtubeUrl) : null;
  const isPlaceholder = video ? isPlaceholderYouTubeUrl(video.youtubeUrl) : true;

  return (
    <dialog
      ref={dialogRef}
      className="video-modal"
      {...({ closedby: 'any' } as Record<string, string>)}
      aria-labelledby="video-modal-title"
      onClose={handleClose}
    >
      <div className="modal-header">
        <h1 id="video-modal-title" className="modal-title">
          {video?.title ?? 'Video Preview'}
        </h1>
        <form method="dialog">
          <button type="submit" className="modal-close" autoFocus>
            Close
          </button>
        </form>
      </div>

      {video && (
        <div className="modal-content">
          <div
            className={`modal-player-wrap ${
              video.aspectRatio === '9:16' ? 'modal-player-wrap--vertical' : ''
            }`}
          >
            {embedUrl && !isPlaceholder ? (
              <iframe
                className="modal-iframe"
                src={embedUrl}
                title={video.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            ) : (
              <div className="modal-placeholder-box">
                <span className="slate-badge">YOUTUBE LINK PLACEHOLDER</span>
                <strong>Ready for your YouTube URL</strong>
                <p style={{ margin: 0, maxWidth: '48ch', color: '#a1a7b3', fontSize: '0.9rem' }}>
                  Replace this slot&apos;s <code>youtubeUrl</code> in{' '}
                  <code>packages/portfolio-data/src/videos.ts</code> (or{' '}
                  <code>profile.ts</code> for the master reel) with any YouTube watch, share, or
                  Shorts link and the embedded player will load automatically.
                </p>
                <code className="modal-placeholder-code">{video.youtubeUrl}</code>
              </div>
            )}
          </div>

          {video.summary && (
            <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
              {video.summary}
            </p>
          )}

          {(video.client || video.format || video.colorSpace || video.notes) && (
            <div className="modal-details">
              {video.client && (
                <div>
                  <span className="modal-detail-label">CLIENT / PROJECT</span>
                  <span>{video.client}</span>
                </div>
              )}
              {video.format && (
                <div>
                  <span className="modal-detail-label">DELIVERY FORMAT</span>
                  <span>{video.format}</span>
                </div>
              )}
              {video.colorSpace && (
                <div>
                  <span className="modal-detail-label">COLOR PIPELINE</span>
                  <span>{video.colorSpace}</span>
                </div>
              )}
              {video.notes && (
                <div>
                  <span className="modal-detail-label">RESOLVE NOTES</span>
                  <span>{video.notes}</span>
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </dialog>
  );
}
