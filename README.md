# ShopGolf · tienda online (shopgolf.eu)

Tienda online de JMCF (Pro Shop Golf Ciudad Real). React + Vite.

- Catálogo en directo desde Firebase (`tienda_catalogo`, se rellena sola desde el Proshop).
- Pago con Redsys (tarjeta y Bizum) mediante las funciones `crearPedidoTienda` y `notificacionRedsys` (repo golf-functions).
- `src/config.js`: envíos, plazos, secciones y MODO_PRUEBAS.
- `src/data/campanas.js`: campañas del carrusel por fechas.

Publicar: `npm.cmd run deploy`
