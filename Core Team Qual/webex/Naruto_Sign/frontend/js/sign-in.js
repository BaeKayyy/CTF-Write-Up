const form = document.getElementById('login-form');
const card = document.getElementById('auth-card');
const message = document.getElementById('form-message');
const messageText = document.getElementById('form-message-text');
const submitBtn = document.getElementById('submit-btn');

function showError(text) {
  messageText.textContent = text;
  message.classList.add('visible');
  card.classList.remove('shake');
  card.offsetWidth;
  card.classList.add('shake');
}

form.addEventListener('submit', async (event) => {
  event.preventDefault();
  message.classList.remove('visible');
  submitBtn.disabled = true;
  submitBtn.classList.add('is-loading');

  const username = document.getElementById('username').value;
  const password = document.getElementById('password').value;

  try {
    const res = await fetch('/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password })
    });
    const data = await res.json();

    if (res.ok && data.success) {
      window.location.href = 'archive.html';
      return;
    }
    showError(data.message || 'Invalid credentials.');
  } catch (err) {
    showError('Could not reach the archive. Try again.');
  } finally {
    submitBtn.disabled = false;
    submitBtn.classList.remove('is-loading');
  }
});
