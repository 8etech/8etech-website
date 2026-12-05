(() => {
  const root = document.documentElement;
  const browserTheme = window.matchMedia('(prefers-color-scheme: dark)');
  const chromeColors = document.querySelectorAll('meta[name="theme-color"]');
  const storageKey = '8etech-theme';

  function applyTheme(theme) {
    root.dataset.theme = theme;
    chromeColors.forEach(meta => {
      meta.content = theme === 'dark' ? '#111622' : '#f5f6f9';
    });
  }

  function restoreTheme() {
    try {
      const savedTheme = localStorage.getItem(storageKey);
      if (savedTheme === 'light' || savedTheme === 'dark') {
        applyTheme(savedTheme);
      } else {
        delete root.dataset.theme;
        chromeColors.forEach((meta, index) => {
          meta.content = index === 0 ? '#f5f6f9' : '#111622';
        });
      }
    } catch {
      // The switch still works for this page when storage is unavailable.
    }
  }

  restoreTheme();

  document.addEventListener('DOMContentLoaded', () => {
    const control = document.querySelector('.theme-switch');
    const input = control.querySelector('input');

    function syncSwitch() {
      input.checked = root.dataset.theme ? root.dataset.theme === 'dark' : browserTheme.matches;
    }

    syncSwitch();
    browserTheme.addEventListener('change', syncSwitch);
    window.addEventListener('pageshow', event => {
      if (!event.persisted) return;
      restoreTheme();
      syncSwitch();
    });
    input.addEventListener('change', () => {
      const theme = input.checked ? 'dark' : 'light';
      applyTheme(theme);
      try {
        localStorage.setItem(storageKey, theme);
      } catch {
        // The selected theme remains active for this page.
      }
    });
    control.hidden = false;
  });
})();
