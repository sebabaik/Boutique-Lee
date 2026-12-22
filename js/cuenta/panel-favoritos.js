// ── UI: PANEL FAVORITOS ──

function setupFavoritesPanel() {
  const panel = document.createElement('div');
  panel.id = 'favorites-panel';
  panel.innerHTML = `
    <div class="fav-panel-backdrop" onclick="closeFavoritesPanel()"></div>
    <div class="fav-panel-drawer">
      <div class="fav-panel-header">
        <h3>Mi lista de deseos</h3>
        <button class="fav-panel-close" onclick="closeFavoritesPanel()">✕</button>
      </div>
      <div id="fav-panel-body" class="fav-panel-body"></div>
    </div>
  `;
  document.body.appendChild(panel);
}

function toggleFavoritesPanel() {
  const panel = document.getElementById('favorites-panel');
  if (panel?.classList.contains('open')) closeFavoritesPanel();
  else openFavoritesPanel();
}

function openFavoritesPanel() {
  renderFavoritesPanel();
  document.getElementById('favorites-panel')?.classList.add('open');
}

function closeFavoritesPanel() {
  document.getElementById('favorites-panel')?.classList.remove('open');
}


function scrollToProduct(productId) {
  const btn = document.querySelector(`.heart-btn[data-product-id="${productId}"]`);
  if (!btn) return;
  const tarjeta = btn.closest('.tarjeta');
  if (!tarjeta) return;

  // Si la tarjeta está oculta, mostrar todas y resetear filtro
  if (tarjeta.style.display === 'none') {
    const btnTodo = document.getElementById('btn-todo');
    if (btnTodo) cambiarTemporada('todo', btnTodo);
  }

  setTimeout(() => {
    tarjeta.scrollIntoView({ behavior: 'smooth', block: 'center' });
    tarjeta.style.outline = '2px solid #c8d8e8';
    tarjeta.style.outlineOffset = '4px';
    setTimeout(() => {
      tarjeta.style.outline = '';
      tarjeta.style.outlineOffset = '';
    }, 2000);
  }, 300);
}
function renderFavoritesPanel() {
  const body = document.getElementById('fav-panel-body');
  if (!body) return;

  if (favorites.size === 0) {
    body.innerHTML = `
      <div class="fav-empty">
        <div class="fav-empty-icon">♡</div>
        <p>Tu lista está vacía</p>
        <span>Tocá el corazón en cualquier prenda para guardarla aquí</span>
      </div>`;
    return;
  }

  body.innerHTML = '';
  favorites.forEach(id => {
    const data = favoritesData[id] || {};
    const item = document.createElement('div');
item.className = 'fav-item';
item.style.cursor = 'pointer';
item.innerHTML = `
  <div class="fav-item-img">
    ${data.img ? `<img src="${data.img}" alt="${data.name}" onerror="this.style.display='none'">` : '<div class="fav-item-placeholder">👗</div>'}
  </div>
  <div class="fav-item-info">
    <div class="fav-item-cat">${data.cat || ''}</div>
    <div class="fav-item-name">${data.name || id}</div>
    <div class="fav-item-talles">${data.talles || ''}</div>
  </div>
  <button class="fav-item-remove" onclick="event.stopPropagation();toggleFavorite('${id}', ${JSON.stringify(data).replace(/"/g, '&quot;')})">✕</button>
`;
item.addEventListener('click', () => {
  closeFavoritesPanel();
  scrollToProduct(id);
});
body.appendChild(item);
  });

  if (!currentUser) {
    const prompt = document.createElement('div');
    prompt.className = 'fav-login-prompt';
    prompt.innerHTML = `
      <p>Iniciá sesión para sincronizar tu lista en todos tus dispositivos</p>
      <button onclick="openAuthModal();closeFavoritesPanel()">Ingresar / Registrarse</button>
    `;
    body.appendChild(prompt);
  }
}

