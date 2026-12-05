(() => {
  const key = 'tsis-theme';
  const root = document.documentElement;
  const themeColor = document.querySelector('meta[name="theme-color"]');
  let toggle;
  let dark = false;

  function applyTheme() {
    root.dataset.theme = dark ? 'dark' : 'light';
    themeColor?.setAttribute('content', dark ? '#17181B' : '#F7F6F2');
    toggle?.setAttribute('aria-pressed', String(dark));
  }

  function readPreference() {
    try {
      dark = localStorage.getItem(key) === 'dark';
    } catch {
      // The current theme still works when storage is unavailable.
    }
    applyTheme();
  }

  readPreference();
  document.addEventListener('DOMContentLoaded', () => {
    toggle = document.querySelector('.theme-toggle');
    applyTheme();
    toggle.addEventListener('click', () => {
      dark = !dark;
      applyTheme();
      try {
        localStorage.setItem(key, dark ? 'dark' : 'light');
      } catch {
        // Switching remains available for this page.
      }
    });
  });
  window.addEventListener('pageshow', readPreference);
})();
