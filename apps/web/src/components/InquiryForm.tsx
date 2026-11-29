import { useEffect, useRef, useState, type FormEvent } from 'react';
import { VIDEO_CATEGORIES } from '@portfolio/data';

interface InquiryFormProps {
  recipientEmail: string;
}

export function InquiryForm({ recipientEmail }: InquiryFormProps) {
  const formRef = useRef<HTMLFormElement>(null);
  const [submittedSummary, setSubmittedSummary] = useState<string | null>(null);

  useEffect(() => {
    const form = formRef.current;
    if (!form) return;

    const linkError = (el: HTMLElement, shown: boolean) => {
      const errorId = el.dataset.error;
      if (!errorId) return;
      const ids = (el.getAttribute('aria-describedby') || '')
        .split(/\s+/)
        .filter((id) => id && id !== errorId);
      if (shown) ids.push(errorId);
      if (ids.length) el.setAttribute('aria-describedby', ids.join(' '));
      else el.removeAttribute('aria-describedby');
    };

    const announcer = document.createElement('div');
    announcer.setAttribute('aria-live', 'polite');
    announcer.classList.add('visually-hidden');
    document.body.append(announcer);

    let announceTimer: ReturnType<typeof setTimeout> | undefined;
    let announcedField: Element | undefined;

    const spokenText = (node: Node) => {
      const copy = node.cloneNode(true) as HTMLElement;
      copy.querySelectorAll('[aria-hidden="true"]').forEach((n) => n.remove());
      copy.querySelectorAll('[role="img"][aria-label]').forEach((n) => {
        n.replaceWith(`${n.getAttribute('aria-label')}: `);
      });
      return (copy.textContent || '').replace(/\s+/g, ' ').trim();
    };

    const announceError = (el: HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement) => {
      const errorId = el.dataset.error;
      if (!errorId) return;
      const error = document.getElementById(errorId);
      if (!error) return;
      const label = el.labels?.[0] ? `${spokenText(el.labels[0])}: ` : '';
      clearTimeout(announceTimer);
      announcer.textContent = '';
      announcedField = el;
      announceTimer = setTimeout(() => {
        announcer.textContent = label + spokenText(error);
      }, 500);
    };

    const flagged = new WeakSet<Element>();
    const announced = new WeakSet<Element>();

    const syncAria = (target: EventTarget | null, announce = false) => {
      if (!(target instanceof HTMLElement)) return;
      if (!target.matches('input, select, textarea')) return;
      const el = target as HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement;
      const invalid = el.matches(':user-invalid');

      if (invalid) {
        if (announce && !announced.has(el)) {
          announceError(el);
          announced.add(el);
        }
        el.setAttribute('aria-invalid', 'true');
        linkError(el, true);
        flagged.add(el);
      } else if (flagged.has(el) || el.getAttribute('aria-invalid') !== 'true') {
        el.setAttribute('aria-invalid', 'false');
        linkError(el, false);
        flagged.delete(el);
        announced.delete(el);
        if (announcedField === el) {
          clearTimeout(announceTimer);
          announcer.textContent = '';
        }
      }
    };

    form.querySelectorAll('input, select, textarea').forEach((el) => syncAria(el));

    const onBlur = (e: FocusEvent) => syncAria(e.target, true);
    const onInput = (e: Event) => {
      if (e.target instanceof HTMLElement && e.target.hasAttribute('aria-invalid')) {
        syncAria(e.target);
      }
    };
    const onChange = (e: Event) => syncAria(e.target, true);
    const onInvalid = (e: Event) => {
      if (e.target instanceof Element) {
        announced.add(e.target);
        syncAria(e.target);
      }
    };
    const onReset = () => {
      setTimeout(() => {
        Array.from(form.elements).forEach((el) => syncAria(el));
      });
    };

    form.addEventListener('blur', onBlur, true);
    form.addEventListener('input', onInput);
    form.addEventListener('change', onChange, true);
    form.addEventListener('invalid', onInvalid, true);
    form.addEventListener('reset', onReset, true);

    return () => {
      clearTimeout(announceTimer);
      announcer.remove();
      form.removeEventListener('blur', onBlur, true);
      form.removeEventListener('input', onInput);
      form.removeEventListener('change', onChange, true);
      form.removeEventListener('invalid', onInvalid, true);
      form.removeEventListener('reset', onReset, true);
    };
  }, []);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    if (!form.reportValidity()) return;

    const data = new FormData(form);
    const name = String(data.get('name') || '').trim();
    const email = String(data.get('email') || '').trim();
    const category = String(data.get('category') || '').trim();
    const brief = String(data.get('brief') || '').trim();

    setSubmittedSummary(
      `Inquiry prepared for ${name} (${email}) — ${category}. Brief: "${brief}"`
    );
    form.reset();
  };

  return (
    <form ref={formRef} className="contact-form" onSubmit={handleSubmit}>
      <div className="field">
        <label htmlFor="inquiry-name">Your Name</label>
        <input
          id="inquiry-name"
          name="name"
          type="text"
          required
          autoComplete="name"
          placeholder="Alex Rivera"
          data-error="inquiry-name-error"
        />
        <div id="inquiry-name-error" className="error-msg">
          <span role="img" aria-label="Error">❌</span> Please enter your name.
        </div>
      </div>

      <div className="field">
        <label htmlFor="inquiry-email">Email Address</label>
        <span id="inquiry-email-hint" className="hint">Format: you@example.com</span>
        <input
          id="inquiry-email"
          name="email"
          type="email"
          required
          autoComplete="email"
          placeholder="you@studio.com"
          aria-describedby="inquiry-email-hint"
          data-error="inquiry-email-error"
        />
        <div id="inquiry-email-error" className="error-msg">
          <span role="img" aria-label="Error">❌</span> Enter an email address in the format you@example.com.
        </div>
      </div>

      <div className="field">
        <label htmlFor="inquiry-category">Video Type</label>
        <select id="inquiry-category" name="category" required defaultValue="" data-error="inquiry-category-error">
          <option value="" disabled>
            Select a deliverable type…
          </option>
          {VIDEO_CATEGORIES.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>
        <div id="inquiry-category-error" className="error-msg">
          <span role="img" aria-label="Error">❌</span> Please select a video type.
        </div>
      </div>

      <div className="field">
        <label htmlFor="inquiry-brief">Project Brief &amp; Reference Links</label>
        <span id="inquiry-brief-hint" className="hint">
          Share footage format, target runtime, timeline, or YouTube reference links.
        </span>
        <textarea
          id="inquiry-brief"
          name="brief"
          required
          minLength={12}
          aria-describedby="inquiry-brief-hint"
          placeholder="6K BRAW music video, 3:30 runtime, need edit + ACES color grade..."
          data-error="inquiry-brief-error"
        />
        <div id="inquiry-brief-error" className="error-msg">
          <span role="img" aria-label="Error">❌</span> Please include a short project brief (at least 12 characters).
        </div>
      </div>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', alignItems: 'center' }}>
        <button type="submit" className="btn btn-primary">
          Prepare Project Brief
        </button>
        <a className="btn" href={`mailto:${recipientEmail}`}>
          Email Directly
        </a>
      </div>

      {submittedSummary && (
        <div className="form-confirmation" role="status">
          <strong>Brief Ready:</strong> {submittedSummary}
        </div>
      )}
    </form>
  );
}
