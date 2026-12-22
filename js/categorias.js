/* ── 3. FILTRO DE CATEGORÍAS ── */

function filtrarCategoria(categoria, botonClickeado) {
  categoriaActual = categoria;

  // Actualizar tabs activos
  document.querySelectorAll('.tab').forEach(b => b.classList.remove('activo'));
  if (botonClickeado) botonClickeado.classList.add('activo');

  // Actualizar nav-cats
  document.querySelectorAll('#nav-cats-dynamic button').forEach(b => {
    b.classList.toggle('activa', b.textContent.trim() === (botonClickeado?.textContent?.trim() || ''));
  });

  aplicarFiltro(temporadaActual, categoria);
}

// Alias para compatibilidad con nav-cats que aún usan onclick="filtrar(...)"
function filtrar(categoria, boton) {
  filtrarCategoria(categoria, boton);
}


