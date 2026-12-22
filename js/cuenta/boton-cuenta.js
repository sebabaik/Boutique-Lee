// ── UI: BOTONES NAV ──

function renderAuthButton() {
  const nav = document.querySelector('nav');
  if (!nav) return;

  try {
    const stored = localStorage.getItem('boutique_lee_user');
    if (stored) currentUser = JSON.parse(stored);
  } catch (e) {}

  const wrapper = document.createElement('div');
  wrapper.id = 'auth-wrapper';

  // Botón favoritos
  const favBtn = document.createElement('button');
  favBtn.id = 'fav-btn';
  favBtn.innerHTML = `<span class="fav-heart">♡</span><span id="fav-count" class="fav-count hidden">0</span>`;
  favBtn.title = 'Mi lista de deseos';
  favBtn.onclick = toggleFavoritesPanel;
  wrapper.appendChild(favBtn);

  // Botón usuario
  const userBtn = document.createElement('button');
  userBtn.id = 'user-btn';
  userBtn.onclick = () => currentUser ? showUserMenu() : openAuthModal();
  wrapper.appendChild(userBtn);

  // Insertar antes del link de Facebook
  const fbLink = nav.querySelector('.nav-fb');
  if (fbLink) nav.insertBefore(wrapper, fbLink);
  else nav.appendChild(wrapper);

  updateAuthUI();
}

function updateAuthUI() {
  const userBtn = document.getElementById('user-btn');
  if (!userBtn) return;
  if (currentUser) {
    const initial = (currentUser.displayName || currentUser.email || 'U')[0].toUpperCase();
    userBtn.innerHTML = `<span class="user-avatar">${initial}</span><span class="user-label">${currentUser.displayName || currentUser.email?.split('@')[0] || 'Mi cuenta'}</span>`;
  } else {
    userBtn.innerHTML = `<span style="font-size:0.9rem">👤</span><span class="user-label">Ingresar</span>`;
  }
}

function showUserMenu() {
  let menu = document.getElementById('user-menu');
  if (menu) { menu.remove(); return; }

  menu = document.createElement('div');
  menu.id = 'user-menu';
  menu.innerHTML = `
    <div class="user-menu-header">
      <div class="user-menu-avatar">${(currentUser.displayName || currentUser.email || 'U')[0].toUpperCase()}</div>
      <div>
        <div class="user-menu-name">${currentUser.displayName || 'Usuario'}</div>
        <div class="user-menu-email">${currentUser.email || ''}</div>
      </div>
    </div>
    <div class="user-menu-divider"></div>
    <button class="user-menu-item" onclick="toggleFavoritesPanel();document.getElementById('user-menu')?.remove()">
      ♡ Mi lista de deseos <span id="menu-fav-count">${favorites.size}</span>
    </button>
    <div class="user-menu-divider"></div>
    <button class="user-menu-item danger" onclick="signOut();document.getElementById('user-menu')?.remove()">
      Cerrar sesión
    </button>
  `;
  document.body.appendChild(menu);

  const btn = document.getElementById('user-btn');
  const rect = btn.getBoundingClientRect();
  menu.style.top = (rect.bottom + 8) + 'px';
  const rightVal = window.innerWidth - rect.right;
  menu.style.right = Math.max(8, rightVal) + 'px';
  menu.style.left = 'auto';
  menu.style.maxWidth = (window.innerWidth - 16) + 'px';

  setTimeout(() => {
    document.addEventListener('click', function handler(e) {
      if (!menu.contains(e.target) && e.target !== btn) {
        menu.remove();
        document.removeEventListener('click', handler);
      }
    });
  }, 100);
}

