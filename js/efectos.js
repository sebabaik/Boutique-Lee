/* ── 7. RIPPLE EFFECT EN TARJETAS ── */

document.querySelectorAll('.tarjeta').forEach(tarjeta => {
  tarjeta.addEventListener('click', (e) => {
    const ripple = document.createElement('span');
    ripple.classList.add('ripple');
    const rect = tarjeta.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    ripple.style.cssText = `width:${size}px;height:${size}px;left:${e.clientX - rect.left - size / 2}px;top:${e.clientY - rect.top - size / 2}px`;
    tarjeta.appendChild(ripple);
    setTimeout(() => ripple.remove(), 600);
  });
});


/* ── 8. PARTÍCULAS HERO ── */

const particleContainer = document.getElementById('particles');
const fragment = document.createDocumentFragment();

for (let i = 0; i < 22; i++) {
  const p = document.createElement('span');
  p.classList.add('particle');
  p.textContent = '✦';
  p.style.cssText = `left:${Math.random() * 100}%;top:${Math.random() * 100}%;font-size:${0.4 + Math.random() * 0.7}rem`;
  p.style.setProperty('--dur',   (4 + Math.random() * 5) + 's');
  p.style.setProperty('--delay', (Math.random() * 6) + 's');
  fragment.appendChild(p);
}

particleContainer.appendChild(fragment);

