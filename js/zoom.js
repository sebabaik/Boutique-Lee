/* ── 6. ZOOM MODAL ── */

const modal    = document.getElementById('zoomModal');
const zoomImg  = document.getElementById('zoomImg');
const cerrar   = document.getElementById('zoomCerrar');
const zoomPrev = document.getElementById('zoomPrev');
const zoomNext = document.getElementById('zoomNext');

let zoomSlides = [];
let zoomIndex  = 0;

function abrirZoom(container) {
  const imgs = container.querySelectorAll('.slide img');

  if (imgs.length > 0) {
    zoomSlides = Array.from(imgs).map(img => img.src);
    const style = container.querySelector('.slides')?.style.transform ?? '';
    const match = style.match(/-?([\d.]+)%/);
    zoomIndex = match ? Math.round(parseFloat(match[1]) / 100) : 0;
  } else {
    const img  = container.querySelector('img');
    zoomSlides = img ? [img.src] : [];
    zoomIndex  = 0;
  }

  if (!zoomSlides.length) return;

  zoomImg.src = zoomSlides[zoomIndex];
  modal.classList.add('abierto');
  zoomPrev.style.display = zoomSlides.length > 1 ? 'flex' : 'none';
  zoomNext.style.display = zoomSlides.length > 1 ? 'flex' : 'none';
}

function cerrarZoom() { modal.classList.remove('abierto'); }

document.querySelectorAll('.lupa-overlay').forEach(lupa => {
  lupa.addEventListener('click', (e) => {
    e.preventDefault();
    e.stopPropagation();
    abrirZoom(lupa.closest('.tarjeta-img'));
  });
});

zoomPrev.addEventListener('click', (e) => {
  e.stopPropagation();
  zoomIndex = (zoomIndex - 1 + zoomSlides.length) % zoomSlides.length;
  zoomImg.src = zoomSlides[zoomIndex];
});

zoomNext.addEventListener('click', (e) => {
  e.stopPropagation();
  zoomIndex = (zoomIndex + 1) % zoomSlides.length;
  zoomImg.src = zoomSlides[zoomIndex];
});

cerrar.addEventListener('click', cerrarZoom);
modal.addEventListener('click', (e) => { if (e.target === modal) cerrarZoom(); });
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') cerrarZoom(); });


