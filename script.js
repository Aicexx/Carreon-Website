(function () {
  const root = document.documentElement;
  const savedTheme = localStorage.getItem('theme');
  const prefersLight = window.matchMedia('(prefers-color-scheme: light)').matches;
  const initialTheme = savedTheme || (prefersLight ? 'light' : 'dark');
  root.setAttribute('data-theme', initialTheme);

  function syncToggle() {
    const btn = document.getElementById('themeToggle');
    if (!btn) return;
    const isLight = root.getAttribute('data-theme') === 'light';
    btn.setAttribute('aria-pressed', String(isLight));
    btn.querySelector('.theme-toggle-icon').textContent = isLight ? '☀' : '☾';
    btn.querySelector('.theme-toggle-text').textContent = isLight ? 'Light' : 'Dark';
  }

  document.addEventListener('DOMContentLoaded', function () {
    syncToggle();
    const btn = document.getElementById('themeToggle');
    const navToggle = document.getElementById('navToggle');
    const siteNav = document.getElementById('siteNav');

    if (btn) {
      btn.addEventListener('click', function () {
        const next = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
        root.setAttribute('data-theme', next);
        localStorage.setItem('theme', next);
        syncToggle();
      });
    }

    if (navToggle && siteNav) {
      navToggle.addEventListener('click', function () {
        const open = siteNav.classList.toggle('open');
        navToggle.setAttribute('aria-expanded', String(open));
      });
      siteNav.querySelectorAll('a').forEach(function (link) {
        link.addEventListener('click', function () {
          siteNav.classList.remove('open');
          navToggle.setAttribute('aria-expanded', 'false');
        });
      });
    }
  });
})();
