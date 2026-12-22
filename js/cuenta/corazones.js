// ── CORAZONES EN TARJETAS ──

function addHeartButtonsToCards() {
  document.querySelectorAll('.tarjeta').forEach((tarjeta, index) => {
    const nombre = tarjeta.querySelector('.tarjeta-nombre')?.textContent?.trim() || `producto-${index}`;
    const productId = nombre.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '');

    const productData = {
      name: nombre,
      cat: tarjeta.querySelector('.tarjeta-cat')?.textContent?.trim() || '',
      talles: tarjeta.querySelector('.talles-row')?.textContent?.trim().replace(/\s+/g, ' ') || '',
      img: tarjeta.querySelector('.slide img')?.src || '',
    };

    const heartBtn = document.createElement('button');
    heartBtn.className = 'heart-btn';
    heartBtn.dataset.productId = productId;
    heartBtn.innerHTML = '♡';
    heartBtn.title = 'Agregar a mi lista';
    heartBtn.onclick = (e) => {
      e.stopPropagation();
      toggleFavorite(productId, productData);
      heartBtn.classList.add('heart-pulse');
      setTimeout(() => heartBtn.classList.remove('heart-pulse'), 400);
    };

    tarjeta.appendChild(heartBtn);
  });
  updateAllHeartButtons();
}

function updateAllHeartButtons() {
  document.querySelectorAll('.heart-btn').forEach(btn => updateHeartButton(btn.dataset.productId));
}

function updateHeartButton(productId) {
  const btn = document.querySelector(`.heart-btn[data-product-id="${productId}"]`);
  if (!btn) return;
  if (favorites.has(productId)) {
    btn.classList.add('active');
    btn.innerHTML = '♥';
    btn.title = 'Quitar de mi lista';
  } else {
    btn.classList.remove('active');
    btn.innerHTML = '♡';
    btn.title = 'Agregar a mi lista';
  }
}

function updateFavoritesCount() {
  const count = favorites.size;
  const badge = document.getElementById('fav-count');
  const menuCount = document.getElementById('menu-fav-count');
  if (badge) { badge.textContent = count; badge.classList.toggle('hidden', count === 0); }
  if (menuCount) menuCount.textContent = count;
}

