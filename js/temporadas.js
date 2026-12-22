/* ── 2. SISTEMA DE TEMPORADAS ── */

// Definición de cada temporada: qué categorías muestra y su etiqueta
const TEMPORADAS = {
  todo: {
    eyebrow: 'Toda la Colección 2026',
    tabs: null, // null = mostrar todas las categorías que existan
  },
  verano: {
    eyebrow: '☀ Temporada Verano 2026',
    tabs: [
      { cat: 'todo',       label: '✦ Todas',         icon: '' },
      { cat: 'remeras',    label: 'Remeras',          icon: '👕' },
      { cat: 'vestidos',   label: 'Vestidos',         icon: '👗' },
      { cat: 'blusas',     label: 'Blusas',           icon: '👚' },
      { cat: 'pantalones', label: 'Pantalones',       icon: '👖' },
      { cat: 'polleras',   label: 'Polleras',         icon: '🩴' },
      { cat: 'camisas',    label: 'Camisas',          icon: '👔' },
      { cat: 'blazers',    label: 'Blazers y Sacos',  icon: '👔' },
      { cat: 'fiesta',     label: 'Fiesta',           icon: '✨' },
    ]
  },
  invierno: {
    eyebrow: '❄ Temporada Invierno 2026',
    tabs: [
      { cat: 'todo',        label: '✦ Todas',          icon: '' },
      { cat: 'remeras-ml',  label: 'Remeras ML',       icon: '👕' },
      { cat: 'buzos',       label: 'Buzos',            icon: '🧥' },
      { cat: 'sacos',       label: 'Sacos de paño',    icon: '🧥' },
      { cat: 'pantalones',    label: 'pantalones',         icon: '🩳' },
      { cat: 'Calzas',    label: 'Calzas',         icon: '' },
      { cat: 'camperas',    label: 'Camperas',         icon: '🧥' },
      { cat: 'chalecos',    label: 'Chalecos',         icon: '🦺' },
      { cat: 'ruana',     label: 'ruana',          icon: '🧣' },
      { cat: 'Falsos conjuntos',     label: 'Falsos conjuntos',          icon: '👘' },
      { cat: 'Poleras',     label: 'Poleras',          icon: '' },
    ]
  }
};

let temporadaActual = 'todo'; // Temporada por defecto al cargar
let categoriaActual = 'todo';

function cambiarTemporada(temporada, boton) {
  temporadaActual = temporada;
  categoriaActual = 'todo';

  // Actualizar botones de temporada
  document.querySelectorAll('.season-btn').forEach(b => b.classList.remove('activa'));
  if (boton) boton.classList.add('activa');

  // Actualizar eyebrow
  const eyebrow = document.getElementById('cat-eyebrow');
  if (eyebrow) eyebrow.textContent = TEMPORADAS[temporada].eyebrow;

  // Regenerar tabs
  renderTabs(temporada);

  // Actualizar nav
  renderNavCats(temporada);

  // Aplicar filtro de visibilidad
  aplicarFiltro(temporada, 'todo');
}

function renderTabs(temporada) {
  const container = document.getElementById('tabs-dinamicos');
  if (!container) return;
  container.innerHTML = '';

  let tabsData;

  if (temporada === 'todo') {
    // Recopilar todas las categorías únicas existentes en el HTML
    const cats = new Set();
    document.querySelectorAll('.tarjeta[data-cat]').forEach(t => cats.add(t.dataset.cat));
    tabsData = [{ cat: 'todo', label: '✦ Todas', icon: '' }];
    cats.forEach(cat => {
      const sep = document.querySelector(`.cat-separador[data-sep="${cat}"]`);
      const label = sep ? sep.textContent.trim().replace(/^[^\s]+\s/, '') : cat;
      tabsData.push({ cat, label, icon: '' });
    });
  } else {
    tabsData = TEMPORADAS[temporada].tabs;
  }

  tabsData.forEach(({ cat, label, icon }) => {
    const btn = document.createElement('button');
    btn.className = 'tab' + (cat === 'todo' ? ' activo' : '');
    btn.textContent = icon ? `${icon} ${label}` : label;
    btn.onclick = () => filtrarCategoria(cat, btn);
    container.appendChild(btn);
  });
}

function renderNavCats(temporada) {
  const nav = document.getElementById('nav-cats-dynamic');
  if (!nav) return;
  nav.innerHTML = '';

  let tabsData;
  if (temporada === 'todo') {
    const cats = new Set();
    document.querySelectorAll('.tarjeta[data-cat]').forEach(t => cats.add(t.dataset.cat));
    tabsData = [{ cat: 'todo', label: 'Todo' }];
    cats.forEach(cat => {
      const sep = document.querySelector(`.cat-separador[data-sep="${cat}"]`);
      const label = sep ? sep.textContent.trim().replace(/^[^\s]+\s/, '') : cat;
      tabsData.push({ cat, label });
    });
  } else {
    tabsData = TEMPORADAS[temporada].tabs;
  }

  tabsData.forEach(({ cat, label }) => {
    const btn = document.createElement('button');
    btn.className = cat === categoriaActual ? 'activa' : '';
    btn.textContent = label;
    btn.onclick = () => filtrarCategoria(cat, null);
    nav.appendChild(btn);
  });
}

function aplicarFiltro(temporada, categoria) {
  const esTodo = categoria === 'todo';

  document.querySelectorAll('.tarjeta').forEach(tarjeta => {
    const tTemp = tarjeta.dataset.temporada;
    const tCat  = tarjeta.dataset.cat;

    let visible = false;
    if (temporada === 'todo') {
      visible = esTodo || tCat === categoria;
    } else {
      const enTemporada = tTemp === temporada;
      visible = enTemporada && (esTodo || tCat === categoria);
    }
    tarjeta.style.display = visible ? '' : 'none';
  });

  // Separadores de categoría
  document.querySelectorAll('.cat-separador').forEach(sep => {
    const sTemp = sep.dataset.temporada;
    const sCat  = sep.dataset.sep;

    let visible = false;
    if (temporada === 'todo') {
      visible = esTodo || sCat === categoria;
    } else {
      visible = sTemp === temporada && (esTodo || sCat === categoria);
    }
    sep.style.display = visible ? '' : 'none';
  });
}

