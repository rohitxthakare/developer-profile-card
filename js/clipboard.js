export function initClipboard() {
  const button = document.querySelector('.copy-button');
  const status = document.querySelector('.copy-status');
  if (!button || !status) return;
  const label = button.querySelector('span');
  if (!label) return;
  let feedbackTimer;

  button.addEventListener('click', async () => {
    const email = button.dataset.email;
    if (!email) return;

    window.clearTimeout(feedbackTimer);
    try {
      if (!navigator.clipboard?.writeText) {
        throw new Error('Clipboard API unavailable');
      }
      await navigator.clipboard.writeText(email);
      status.textContent = 'Email copied to clipboard.';
      label.textContent = 'Copied!';
    } catch {
      status.textContent = 'Could not copy the email. You can select and copy the address shown here.';
      label.textContent = 'Try again';
    }
    feedbackTimer = window.setTimeout(() => {
      label.textContent = 'Copy email';
      status.textContent = '';
    }, 2500);
  });
}
