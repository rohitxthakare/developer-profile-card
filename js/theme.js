const THEME_KEY = 'developer-profile-theme';

function applyTheme(theme, button) {
  const isDark = theme === 'dark';
  document.documentElement.dataset.theme = isDark ? 'dark' : 'light';
  const themeColor = document.querySelector('meta[name="theme-color"]');
  if (themeColor) themeColor.content = isDark ? '#10151e' : '#f3f6fb';
  button.setAttribute('aria-pressed', String(isDark));
  button.setAttribute('aria-label', `Switch to ${isDark ? 'light' : 'dark'} mode`);
}

export function initThemeToggle() {
  const button = document.querySelector('.theme-toggle');
  if (!button) return;

  let storedTheme;
  try {
    storedTheme = window.localStorage.getItem(THEME_KEY);
  } catch {
    // Private browsing or browser settings can make local storage unavailable.
  }
  const initialTheme = storedTheme === 'dark' || storedTheme === 'light'
    ? storedTheme
    : (window.matchMedia?.('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  applyTheme(initialTheme, button);

  button.addEventListener('click', () => {
    const nextTheme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    applyTheme(nextTheme, button);
    try {
      window.localStorage.setItem(THEME_KEY, nextTheme);
    } catch {
      // Keep the current page usable even when persistence is blocked.
    }
  });
}
