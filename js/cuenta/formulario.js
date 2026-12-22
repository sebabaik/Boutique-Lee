// ── MOSTRAR/OCULTAR CONTRASEÑA ──

function togglePasswordVisibility(inputId, btn) {
  const input = document.getElementById(inputId);
  if (!input) return;
  if (input.type === 'password') {
    input.type = 'text';
    btn.textContent = '🙈';
  } else {
    input.type = 'password';
    btn.textContent = '👁';
  }
}

// ── ENTER EN MODAL ──

document.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' && document.getElementById('auth-modal')?.classList.contains('open')) {
    handleAuthSubmit();
  }
});
