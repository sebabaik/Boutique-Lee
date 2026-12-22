# Boutique Lee: catálogo web

Sitio de una tienda de ropa femenina de La Plata. Muestra la colección por temporada y categoría, con fotos, talles y colores.

**Sitio en línea:** [boutique-lee.vercel.app](https://boutique-lee.vercel.app)

![Portada del catálogo](docs/captura.png)

## Qué hace

- Filtra prendas por temporada y categoría.
- Muestra varias fotos por prenda, con ampliación.
- Permite guardar favoritos, con o sin cuenta.
- Indica dirección, horarios y mapa del local.

## Tecnologías

HTML, CSS y JavaScript sin framework, con Firebase para cuentas y favoritos.

## Cómo está organizado

```text
index.html            contenido y prendas del catálogo
IMG-SLR/              fotos, una carpeta por categoría
css/                  estilos, un archivo por sección
js/                   comportamiento del catálogo
  temporadas.js       temporadas y sus categorías
  categorias.js       filtro
  slider.js, zoom.js  fotos
  inicio.js           arranque de la página
  cuenta/             ingreso, favoritos y sus ventanas
```

Los archivos comparten variables y estilos, así que el orden en que los carga `index.html` importa.

## Agregar una prenda

1. Guardá la foto en la carpeta de su categoría, dentro de `IMG-SLR/`.
2. En `index.html`, copiá una tarjeta parecida de la misma categoría.
3. Cambiá foto, nombre, descripción, talles y colores.

## Verlo en tu computadora

```bash
python -m http.server 8000
```

Después abrí `http://localhost:8000`.
