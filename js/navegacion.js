/* ── FLECHAS DEL NAV ── */
const navCats = document.getElementById('nav-cats-dynamic');
document.getElementById('nav-prev').addEventListener('click', () => {
  navCats.scrollBy({ left: -160, behavior: 'smooth' });
});
document.getElementById('nav-next').addEventListener('click', () => {
  navCats.scrollBy({ left: 160, behavior: 'smooth' });
});

