// ── FAVORITOS ──

function loadLocalFavorites() {
  try {
    const stored = localStorage.getItem('boutique_lee_favorites');
    if (stored) {
      favoritesData = JSON.parse(stored);
      favorites = new Set(Object.keys(favoritesData));
      updateAllHeartButtons();
      updateFavoritesCount();
    }
  } catch (e) {}
}

function saveLocalFavorites() {
  try { localStorage.setItem('boutique_lee_favorites', JSON.stringify(favoritesData)); } catch (e) {}
}

async function loadFavorites() {
  if (!currentUser) return;
  if (typeof firebase === 'undefined') { loadLocalFavorites(); return; }
  try {
    const snap = await firebase.firestore()
      .collection('users').doc(currentUser.uid).collection('favorites').get();
    favorites.clear();
    favoritesData = {};
    snap.forEach(d => { favorites.add(d.id); favoritesData[d.id] = d.data(); });
    updateAllHeartButtons();
    updateFavoritesCount();
  } catch (e) { loadLocalFavorites(); }
}

async function toggleFavorite(productId, productData) {
  if (favorites.has(productId)) {
    favorites.delete(productId);
    delete favoritesData[productId];
    if (currentUser && typeof firebase !== 'undefined') {
      try {
        await firebase.firestore()
          .collection('users').doc(currentUser.uid).collection('favorites').doc(productId).delete();
      } catch (e) {}
    }
    showToast('Quitado de tu lista 💔');
  } else {
    favorites.add(productId);
    favoritesData[productId] = productData;
    if (currentUser && typeof firebase !== 'undefined') {
      try {
        await firebase.firestore()
          .collection('users').doc(currentUser.uid).collection('favorites').doc(productId).set(productData);
      } catch (e) {}
    } else {
      showToast('¡Guardado! Iniciá sesión para sincronizar 💙');
    }
    if (currentUser) showToast('¡Agregado a tu lista! 💙');
  }
  updateHeartButton(productId);
  updateFavoritesCount();
  renderFavoritesPanel();
  saveLocalFavorites();
}

