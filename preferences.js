// Set the initial color scheme before the first paint.
(() => {
  let theme;
  try {
    theme = localStorage.getItem('theme');
  } catch {
    // Storage can be unavailable in private or embedded contexts.
  }
  document.documentElement.classList.toggle(
    'dark',
    theme === 'dark' || (theme !== 'light' && matchMedia('(prefers-color-scheme: dark)').matches),
  );
})();
