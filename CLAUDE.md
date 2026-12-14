# Instrucciones para Claude (ShopGolf, tienda online)

Parte de **Golf B** (Golf Ciudad Real). El propietario es José, que no programa.

- Responde siempre **en español**, sencillo y sin tecnicismos.
- Trabaja en `main` y haz push a `main`. Guardar en `main` NO publica la web.
- La web se publica con `npm run deploy` (compila y sube `dist/` a la rama `gh-pages`).
  Publica solo cuando José lo pida o lo apruebe; avisa de que tarda 1–2 minutos.
- Antes de publicar: `npm ci && npm run build` y revisa que no falle.
- No toques `public/CNAME` (dominio shopgolf.eu).
- Los precios, ofertas, stock y accesorios vienen del Proshop por Firebase; el cobro lo
  calcula el servidor (repo golf-functions). No pongas claves ni secretos en el código.
