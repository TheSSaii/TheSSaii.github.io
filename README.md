# thessaii.github.io

Landing de servicios de Simón Morales: catálogos y cartas digitales con pedidos directos a WhatsApp para negocios locales.

Sitio estático (HTML, CSS y JavaScript, sin build) publicado con GitHub Pages en <https://thessaii.github.io/>.

## Estructura

- `index.html`: contenido, precios, preguntas frecuentes y enlaces de contacto.
- `styles.css`: estilos y puntos de quiebre.
- `script.js`: selector de catálogos con pestañas (teclado y clic) y datos de las tres demos.
- `assets/`: capturas de los catálogos y portada para redes.

## Editar

- **WhatsApp:** buscar `573150004510` en `index.html` y reemplazarlo por el número nuevo (solo dígitos, con indicativo).
- **Correo:** buscar `morales.ssimon2007@gmail.com`.
- **Demos:** nombre, descripción, imagen y enlace están en `demos` dentro de `script.js`.
- **Precios y preguntas:** directamente en `index.html`.
- **Portada para redes:** reemplazar `assets/og-cover.jpg` (1200×630).

## Publicar

Los cambios en `main` se publican solos con GitHub Pages. Para probar en local:

```bash
python3 -m http.server 8000
```

Y abrir `http://localhost:8000`.
