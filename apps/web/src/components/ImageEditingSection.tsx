const IMAGE_PROJECTS = [
  {
    id: 'campaign-retouch',
    category: 'Campaign Retouch',
    title: 'Editorial Campaign',
    description:
      'Clean skin work, color consistency, and polished campaign finishes across a complete set of deliverables.',
    details: ['Skin & texture', 'Color match', 'Web & print'],
  },
  {
    id: 'product-compositing',
    category: 'Product Compositing',
    title: 'Studio Product Series',
    description:
      'Precision cut-outs, reflection control, and cohesive product color for commerce and launch materials.',
    details: ['Masking', 'Compositing', 'Export prep'],
  },
  {
    id: 'photo-grading',
    category: 'Photo Grading',
    title: 'Cinematic Look Series',
    description:
      'Mood-led color grading with natural skin tones, controlled highlights, and a consistent visual language.',
    details: ['Look development', 'Batch matching', 'Print-safe color'],
  },
] as const;

export function ImageEditingSection() {
  return (
    <section id="image-editing" className="section image-editing-section">
      <div className="container">
        <div className="section-header">
          <div>
            <p className="section-eyebrow">Still Image Post Production</p>
            <h2 className="section-title">Image Editing &amp; Retouching</h2>
          </div>
          <a href="#contact" className="btn">
            Request an Image Edit
          </a>
        </div>

        <div className="image-project-grid">
          {IMAGE_PROJECTS.map((project, index) => (
            <article key={project.id} className="image-project-card">
              <div
                className={`image-preview image-preview--${index + 1}`}
                aria-label={`${project.title} image editing preview`}
              >
                <div className="image-preview-label">
                  <span>Before</span>
                  <span>After</span>
                </div>
                <div className="image-preview-shape image-preview-shape--one" />
                <div className="image-preview-shape image-preview-shape--two" />
              </div>

              <div className="image-project-body">
                <p className="card-category">{project.category}</p>
                <h3 className="card-title">{project.title}</h3>
                <p className="card-summary">{project.description}</p>
                <div className="resolve-tags" aria-label="Image editing services">
                  {project.details.map((detail) => (
                    <span key={detail} className="resolve-tag">
                      {detail}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
