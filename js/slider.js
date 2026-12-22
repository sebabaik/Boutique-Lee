/* ── 5. SLIDER DE IMÁGENES ── */

function initSliders() {
  document.querySelectorAll('.tarjeta-img').forEach(container => {
    const slidesContainer = container.querySelector('.slides');
    if (!slidesContainer) {
      container.querySelectorAll('.arrow').forEach(a => a.remove());
      return;
    }

    const slideEls = container.querySelectorAll('.slide');
    const dotsList = container.querySelectorAll('.dot');
    const total    = slideEls.length;
    let current    = 0;

    // Mostrar primer slide
    slideEls.forEach((s, i) => s.classList.toggle('activo', i === 0));

    if (total > 1) {
      container.classList.add('multi');
    } else {
      container.querySelectorAll('.arrow').forEach(a => a.remove());
      return;
    }

    function goTo(n) {
      slideEls[current].classList.remove('activo');
      current = (n + total) % total;
      slideEls[current].classList.add('activo');
      dotsList.forEach((d, i) => d.classList.toggle('activo', i === current));
    }

    const nextBtn = container.querySelector('.next');
    const prevBtn = container.querySelector('.prev');
    if (nextBtn) nextBtn.addEventListener('click', (e) => { e.stopPropagation(); goTo(current + 1); });
    if (prevBtn) prevBtn.addEventListener('click', (e) => { e.stopPropagation(); goTo(current - 1); });
  });
}

document.addEventListener('DOMContentLoaded', initSliders);
window.addEventListener('load', initSliders);


