/* ── 4. ANIMACIÓN DE ENTRADA AL SCROLL ── */

const observador = new IntersectionObserver((entradas) => {
  entradas.forEach((entrada, indice) => {
    if (entrada.isIntersecting) {
      setTimeout(() => entrada.target.classList.add('visible'), indice * 55);
    }
  });
}, { threshold: 0.08 });

document.querySelectorAll('.fade-in').forEach(el => {
  observador.observe(el);
  el.classList.add('visible');
});


