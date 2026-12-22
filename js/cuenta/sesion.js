// ── AUTENTICACIÓN ──

async function signInWithGoogle() {
  if (typeof firebase === 'undefined') {
    showToast('Firebase no configurado');
    return;
  }
  try {
    const provider = new firebase.auth.GoogleAuthProvider();
    await firebase.auth().signInWithPopup(provider);
    closeAuthModal();
  } catch (e) {
    showToast('Error al iniciar sesión con Google');
  }
}

async function handleAuthSubmit() {
  const email    = document.getElementById('auth-email')?.value?.trim();
  const password = document.getElementById('auth-password')?.value;
  const isReg    = document.querySelector('.auth-tab.active')?.dataset.tab === 'register';

  if (!email || !password) { showToast('Completá todos los campos'); return; }
  if (password.length < 6) { showToast('La contraseña debe tener al menos 6 caracteres'); return; }
  if (isReg) {
    const confirm = document.getElementById('auth-password-confirm')?.value;
    if (!confirm) { showToast('Confirmá tu contraseña'); return; }
    if (password !== confirm) { showToast('Las contraseñas no coinciden'); return; }
  }

  if (typeof firebase === 'undefined') {
    currentUser = { email, displayName: email.split('@')[0], uid: 'local_' + email };
    localStorage.setItem('boutique_lee_user', JSON.stringify(currentUser));
    updateAuthUI();
    closeAuthModal();
    showToast(`¡Bienvenida, ${currentUser.displayName}! 💙`);
    return;
  }

  try {
    if (isReg) {
      await firebase.auth().createUserWithEmailAndPassword(email, password);
      showToast('¡Cuenta creada! Bienvenida a Boutique Lee 💙');
    } else {
      await firebase.auth().signInWithEmailAndPassword(email, password);
    }
    closeAuthModal();
  } catch (e) {
    const msgs = {
      'auth/user-not-found': 'No existe una cuenta con ese email',
      'auth/wrong-password': 'Contraseña incorrecta',
      'auth/email-already-in-use': 'Ya existe una cuenta con ese email',
      'auth/invalid-email': 'Email inválido',
    };
    showToast(msgs[e.code] || 'Error: ' + e.message);
  }
}

async function signOut() {
  if (typeof firebase === 'undefined') {
    currentUser = null;
    localStorage.removeItem('boutique_lee_user');
    updateAuthUI();
    showToast('Sesión cerrada. ¡Hasta pronto!');
    return;
  }
  try {
    await firebase.auth().signOut();
    currentUser = null;
    favorites.clear();
    favoritesData = {};
    updateAllHeartButtons();
    updateFavoritesCount();
  } catch (e) {}
}

