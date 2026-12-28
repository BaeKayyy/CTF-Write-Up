const statusText = document.getElementById('status-text');
const flagArea = document.getElementById('flag-area');
const flagText = document.getElementById('flag-text');
const copyBtn = document.getElementById('copy-btn');
const logoutBtn = document.getElementById('logout-btn');

async function loadArchive() {
  const res = await fetch('/api/archive');
  if (!res.ok) {
    statusText.textContent = 'Access denied — redirecting';
    setTimeout(() => {
      window.location.href = 'sign-in.html';
    }, 1200);
    return;
  }
  const data = await res.json();
  statusText.textContent = 'Clearance verified.';
  statusText.classList.add('done');
  flagText.textContent = data.flag;
  flagArea.style.display = 'block';
}

copyBtn.addEventListener('click', async () => {
  await navigator.clipboard.writeText(flagText.textContent);
  copyBtn.innerHTML = '<i class="ph ph-check"></i>';
  setTimeout(() => {
    copyBtn.innerHTML = '<i class="ph ph-copy"></i>';
  }, 1200);
});

logoutBtn.addEventListener('click', async () => {
  await fetch('/api/auth/logout', { method: 'POST' });
  window.location.href = 'sign-in.html';
});

loadArchive();
