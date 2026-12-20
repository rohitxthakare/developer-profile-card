import { initThemeToggle } from './theme.js';
import { initClipboard } from './clipboard.js';

function initializeProfileCard() {
  initThemeToggle();
  initClipboard();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initializeProfileCard, { once: true });
} else {
  initializeProfileCard();
}
