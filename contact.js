const copyButton = document.querySelector('.email-copy');
copyButton.addEventListener('click', async () => {
  const email = 'csrainyhu@163.com';
  const status = document.querySelector('.copy-status');
  let copied = false;
  try { await navigator.clipboard.writeText(email); copied = true; } catch (_) {
    const field = document.createElement('textarea');
    field.value = email;
    field.style.cssText = 'position:fixed;left:-9999px';
    document.body.appendChild(field); field.select();
    try { copied = document.execCommand('copy'); } catch (_) {}
    field.remove(); copyButton.focus();
  }
  status.textContent = copied ? 'Email copied!' : 'Copy email: ' + email;
});
