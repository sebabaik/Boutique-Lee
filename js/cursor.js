/* ============================================================
   BOUTIQUE LEE — Script Principal
   1. Cursor personalizado
   2. Sistema de temporadas (Todo / Verano / Invierno)
   3. Filtro de categorías (dinámico según temporada)
   4. Animación de entrada (scroll)
   5. Slider de imágenes
   6. Zoom modal
   7. Ripple effect
   8. Partículas hero
   ============================================================ */


/* ── 1. CURSOR PERSONALIZADO ── */

const cursor     = document.getElementById('cursor');
const cursorRing = document.getElementById('cursor-ring');
let mouseX = 0, mouseY = 0;
let ringX  = 0, ringY  = 0;

document.addEventListener('mousemove', (e) => {
  mouseX = e.clientX;
  mouseY = e.clientY;
  cursor.style.left = mouseX + 'px';
  cursor.style.top  = mouseY + 'px';
});

(function animarAnillo() {
  ringX += (mouseX - ringX) * 0.12;
  ringY += (mouseY - ringY) * 0.12;
  cursorRing.style.left = ringX + 'px';
  cursorRing.style.top  = ringY + 'px';
  requestAnimationFrame(animarAnillo);
})();


