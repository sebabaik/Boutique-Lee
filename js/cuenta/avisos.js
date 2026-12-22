// ── TOAST ──

function showToast(message) {
  let toast = document.getElementById('bl-toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'bl-toast';
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toast._timeout);
  toast._timeout = setTimeout(() => toast.classList.remove('show'), 2800);
}

