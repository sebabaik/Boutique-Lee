/* ── INICIALIZACIÓN ── */
// Activar temporada por defecto al cargar la página
document.addEventListener('DOMContentLoaded', () => {
  const btnDefault = document.getElementById('btn-todo');
  cambiarTemporada('todo', btnDefault);
});
