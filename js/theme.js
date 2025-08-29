const THEME_KEY = 'iaue_theme_v1';

    // possible values: 'light' | 'dark'
    function readSaved() {
      try {
        const v = localStorage.getItem(THEME_KEY);
        if (v === 'dark' || v === 'light') return v;
      } catch {}
      return null;
    }

    function save(theme) {
      try { localStorage.setItem(THEME_KEY, theme); } catch {}
    }

    export function applyTheme(theme) {
      const body = document.body;
      if (!body) return;
      body.classList.remove('theme-light', 'theme-dark');
      if (theme === 'dark') body.classList.add('theme-dark');
      else body.classList.add('theme-light');
      // set aria attribute for accessibility
      body.setAttribute('data-theme', theme);
    }

    export function initTheme() {
      // Force light theme for presentation (clears any dark preference)
      const forced = 'light';
      applyTheme(forced);
      save(forced);
      return forced;
    }

    export function toggleTheme() {
      const current = document.body.classList.contains('theme-dark') ? 'dark' : 'light';
      const next = current === 'dark' ? 'light' : 'dark';
      applyTheme(next);
      save(next);
      return next;
    }

    export function isDark() {
      return document.body.classList.contains('theme-dark');
    }
