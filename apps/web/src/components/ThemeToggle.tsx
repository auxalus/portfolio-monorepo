import { useEffect } from 'react';

const STORAGE_KEY = 'color-scheme';

function getSystemScheme(): 'light' | 'dark' {
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

function getStoredScheme(): 'light' | 'dark' | null {
  try {
    const value = localStorage.getItem(STORAGE_KEY);
    return value === 'light' || value === 'dark' ? value : null;
  } catch {
    return null;
  }
}

function applyMetaContent(content: 'light dark' | 'light' | 'dark') {
  const meta = document.querySelector<HTMLMetaElement>('meta[name="color-scheme"]');
  if (meta) {
    meta.content = content;
  }
}

export function ThemeToggle() {
  useEffect(() => {
    const onStorage = (e: StorageEvent) => {
      if (e.key !== STORAGE_KEY) return;
      const next = e.newValue === 'light' || e.newValue === 'dark' ? e.newValue : 'light dark';
      applyMetaContent(next);
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  const handleToggle = () => {
    const system = getSystemScheme();
    const current = getStoredScheme() ?? system;
    const target = current === 'dark' ? 'light' : 'dark';

    if (target !== system) {
      try {
        localStorage.setItem(STORAGE_KEY, target);
      } catch {
        // Ignore storage errors; still apply to the current page
      }
      applyMetaContent(target);
    } else {
      try {
        localStorage.removeItem(STORAGE_KEY);
      } catch {
        // Ignore storage errors
      }
      applyMetaContent('light dark');
    }
  };

  return (
    <button type="button" className="theme-toggle" onClick={handleToggle}>
      <span className="theme-option theme-option--to-light">
        <span aria-hidden="true">☀</span>
        <span>Light</span>
        <span className="visually-hidden">Switch to light theme</span>
      </span>
      <span className="theme-option theme-option--to-dark">
        <span aria-hidden="true">☾</span>
        <span>Dark</span>
        <span className="visually-hidden">Switch to dark theme</span>
      </span>
    </button>
  );
}
