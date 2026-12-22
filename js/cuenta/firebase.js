/* ============================================================
   BOUTIQUE LEE — Auth & Favoritos
   ============================================================ */

const FIREBASE_CONFIG = {
  apiKey: "AIzaSyB5qyVnTbvsXCjmao5a8MUTCV2URavsxLk",
  authDomain: "boutique-lee-25701.firebaseapp.com",
  projectId: "boutique-lee-25701",
  storageBucket: "boutique-lee-25701.firebasestorage.app",
  messagingSenderId: "1094313435526",
  appId: "1:1094313435526:web:479350d3bd52852f548c07"
};

let currentUser = null;
let favorites = new Set();
let favoritesData = {};

document.addEventListener('DOMContentLoaded', () => {
  initFirebase();
  renderAuthButton();
  setupAuthModal();
  setupFavoritesPanel();
  addHeartButtonsToCards();
});

// ── FIREBASE ──

function initFirebase() {
  if (typeof firebase === 'undefined') {
    loadLocalFavorites();
    updateAuthUI();
    return;
  }
  if (!firebase.apps.length) firebase.initializeApp(FIREBASE_CONFIG);
  firebase.auth().onAuthStateChanged(user => {
    currentUser = user;
    updateAuthUI();
    if (user) loadFavorites();
    else loadLocalFavorites();
  });
}

