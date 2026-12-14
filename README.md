# ShopGolf · tienda online (shopgolf.eu)

Tienda online de JMCF (Pro Shop Golf Ciudad Real). React + Vite, publicada en GitHub Pages (rama `gh-pages`).

- Catálogo en directo desde Firebase (`tienda_catalogo`), que se rellena solo desde el Proshop
  (función `sincronizarCatalogoTienda` del repo golf-functions), con ofertas y accesorios.
- Pago con Redsys (tarjeta y Bizum) mediante `crearPedidoTienda` y `notificacionRedsys` (repo golf-functions).
- `src/config.js`: datos de la tienda, envíos, plazos, secciones, WhatsApp y marcas solo-tienda.
- `src/data/campanas.js`: campañas del carrusel por fechas.
- `src/pages/Legal.jsx`: aviso legal, condiciones, envíos, devoluciones y privacidad.
- `scripts/paginas.mjs`: tras compilar crea las páginas para Google (producto, sección, legales),
  `sitemap.xml`, `robots.txt` y `google-merchant.xml`.

Publicar (desde la carpeta de este proyecto):

    npm install
    npm run deploy

Nota: el código se reconstruyó el 14/12/2026 a partir de la web publicada el 6/12/2026,
porque el original no estaba guardado en GitHub.
