// ═══════════════════════════════════════════════════════════════════
// PÁGINAS PARA GOOGLE — se ejecuta solo después de "vite build"
// Lee el catálogo en directo y crea en dist/:
//   · una página HTML por producto, sección y página legal, con su título,
//     descripción, foto y datos de producto (schema.org) ya escritos,
//     para que Google las lea sin tener que ejecutar la web;
//   · sitemap.xml, robots.txt y google-merchant.xml (Google Shopping);
//   · 404.html para que GitHub Pages abra la web en cualquier dirección.
// ═══════════════════════════════════════════════════════════════════
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { cargarCatalogo } from '../src/data/lectura.js';
import { SECCIONES, ENVIO, TIENDA, URL_WEB, TITULO_WEB, TEXTO_SOLO_TIENDA } from '../src/config.js';
import { disponibilidad, esSoloTienda, rutaProducto, rutaSeccion } from '../src/utils/tienda.js';

const DIST = join(dirname(fileURLToPath(import.meta.url)), '..', 'dist');
const plantilla = readFileSync(join(DIST, 'index.html'), 'utf8');
const hoy = new Date().toISOString().slice(0, 10);

const esc = (t = '') => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const json = (o) => JSON.stringify(o).replace(/</g, '\\u003c');
const eur = (n) => n.toFixed(2).replace('.', ',') + ' €';
const DESCRIPCION_WEB = 'Tienda de golf en Ciudad Real: palos, bolas, guantes, ropa y accesorios. Envío 24/48h desde nuestra tienda física y recogida gratis en Golf Ciudad Real.';

const TIENDA_LD = {
  '@context': 'https://schema.org',
  '@type': 'SportingGoodsStore',
  name: 'ShopGolf',
  url: URL_WEB,
  telephone: '+34 692 18 17 48',
  email: TIENDA.email,
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Carretera Nacional 401, Km 182 (Finca Valcansado)',
    postalCode: '13005',
    addressLocality: 'Ciudad Real',
    addressRegion: 'Castilla-La Mancha',
    addressCountry: 'ES',
  },
  description: 'Tienda de golf en Golf Ciudad Real: palos, bolas, ropa, accesorios y taller de grips y varillas.',
};

const migas = (lista) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: lista.map(([nombre, ruta], i) => ({ '@type': 'ListItem', position: i + 1, name: nombre, item: URL_WEB + ruta })),
});

// Crea un archivo HTML a partir de la página compilada
function escribir(archivo, { titulo, descripcion = 'ShopGolf · Tienda de golf en Ciudad Real.', ruta, imagen, noIndexar, datos = [], cuerpo = '' }) {
  const tituloCompleto = titulo ? `${titulo} · ShopGolf` : TITULO_WEB;
  const cabecera = [
    `<title>${esc(tituloCompleto)}</title>`,
    `<meta name="description" content="${esc(descripcion)}" />`,
    `<meta name="robots" content="${noIndexar ? 'noindex, follow' : 'index, follow'}" />`,
    ruta && `<link rel="canonical" href="${URL_WEB}${ruta}" />`,
    `<meta property="og:site_name" content="ShopGolf" />`,
    `<meta property="og:locale" content="es_ES" />`,
    `<meta property="og:title" content="${esc(tituloCompleto)}" />`,
    `<meta property="og:description" content="${esc(descripcion)}" />`,
    ruta && `<meta property="og:url" content="${URL_WEB}${ruta}" />`,
    imagen && `<meta property="og:image" content="${esc(imagen)}" />`,
    `<meta name="twitter:card" content="${imagen ? 'summary_large_image' : 'summary'}" />`,
    ...datos.map((d) => `<script type="application/ld+json">${json(d)}</script>`),
  ].filter(Boolean).join('\n    ');
  const html = plantilla
    .replace(/<!-- seo:inicio[\s\S]*?<!-- seo:fin -->/, cabecera)
    .replace('<div id="root"></div>', `<div id="root">${cuerpo}</div>`);
  const destino = join(DIST, archivo);
  mkdirSync(dirname(destino), { recursive: true });
  writeFileSync(destino, html);
}

let productos;
try {
  productos = await cargarCatalogo();
} catch (e) {
  console.error('No se ha podido leer el catálogo para las páginas de Google:', e.message);
  process.exit(1);
}
const nombreSeccion = (id) => SECCIONES.find((s) => s.id === id)?.nombre || 'Catálogo';

// ── Portada, catálogo y páginas sin contenido para Google ──────────
const menuSecciones = SECCIONES.map((s) => `<a href="${rutaSeccion(s.id)}">${esc(s.nombre)}</a>`).join(' · ');
escribir('index.html', {
  descripcion: DESCRIPCION_WEB,
  ruta: '/',
  datos: [TIENDA_LD, { '@context': 'https://schema.org', '@type': 'WebSite', name: 'ShopGolf', url: URL_WEB }],
  cuerpo: `<h1>${esc(TITULO_WEB)}</h1><nav>${menuSecciones}</nav>`,
});
escribir('catalogo.html', {
  titulo: 'Catálogo',
  descripcion: 'Catálogo completo de ShopGolf: palos, bolas, guantes, calzado, ropa y accesorios de golf. Tienda física en Ciudad Real.',
  ruta: '/catalogo',
  cuerpo: `<h1>Catálogo</h1><ul>${productos.map((p) => `<li><a href="${rutaProducto(p)}">${esc(p.nombre)}</a></li>`).join('')}</ul>`,
});
for (const [archivo, titulo] of [['carrito.html', 'Carrito'], ['pedido.html', 'Tramitar pedido'], ['cuenta.html', 'Mi cuenta'], ['404.html', 'Página no encontrada']])
  escribir(archivo, { titulo, noIndexar: true });

// ── Secciones ──────────────────────────────────────────────────────
for (const s of SECCIONES) {
  const lista = productos.filter((p) => p.seccion === s.id);
  escribir(`seccion/${s.id}.html`, {
    titulo: `${s.nombre} de golf`,
    descripcion: `${s.nombre} de golf en ShopGolf, tienda en Ciudad Real. ${lista.length} productos con stock real, envío 24/48h y recogida gratis en el club.`,
    ruta: rutaSeccion(s.id),
    datos: [migas([['Inicio', '/'], [s.nombre, rutaSeccion(s.id)]])],
    cuerpo: `<h1>${esc(s.nombre)} de golf</h1><ul>${lista
      .map((p) => `<li><a href="${rutaProducto(p)}">${esc(p.nombre)}</a>${p.precio != null && !esSoloTienda(p) ? ` · ${eur(p.precio)}` : ''}</li>`)
      .join('')}</ul>`,
  });
}

// ── Páginas legales ────────────────────────────────────────────────
const LEGALES = [
  ['/aviso-legal', 'Aviso legal'],
  ['/condiciones-de-compra', 'Condiciones de compra'],
  ['/envios', 'Envíos y plazos'],
  ['/devoluciones', 'Devoluciones y desistimiento'],
  ['/privacidad', 'Privacidad y cookies'],
];
for (const [ruta, titulo] of LEGALES)
  escribir(`${ruta.slice(1)}.html`, { titulo, descripcion: `${titulo} de ShopGolf, tienda de golf en Ciudad Real.`, ruta, cuerpo: `<h1>${esc(titulo)}</h1>` });

// ── Productos ──────────────────────────────────────────────────────
for (const p of productos) {
  const ruta = rutaProducto(p);
  const url = URL_WEB + ruta;
  const soloTienda = esSoloTienda(p);
  const disp = disponibilidad(p);
  const foto = p.fotos?.[0];
  const textoDisp = disp.tipo === 'stock' ? 'En stock: envío en 24/48h.' : disp.tipo === 'pedido' ? 'Bajo pedido: entrega en 72/120h.' : 'Agotado ahora mismo.';
  const descripcion = (p.descripcion || `Compra ${p.nombre}${p.marca ? ` de ${p.marca}` : ''} en ShopGolf, tienda de golf en Ciudad Real. ${textoDisp} Recogida gratis en el club.`).slice(0, 160);
  const producto = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: p.nombre,
    sku: p.id,
    description: descripcion,
    ...(p.fotos?.length ? { image: p.fotos.slice(0, 4) } : {}),
    ...(p.marca ? { brand: { '@type': 'Brand', name: p.marca } } : {}),
  };
  if (!soloTienda && p.precio != null) {
    const envio = p.precio >= ENVIO.gratisDesde ? 0 : ENVIO.coste;
    producto.offers = {
      '@type': 'Offer',
      url,
      priceCurrency: 'EUR',
      price: p.precio.toFixed(2),
      availability: `https://schema.org/${disp.tipo === 'stock' ? 'InStock' : disp.tipo === 'pedido' ? 'BackOrder' : 'OutOfStock'}`,
      itemCondition: 'https://schema.org/NewCondition',
      seller: { '@type': 'Organization', name: 'ShopGolf' },
      shippingDetails: {
        '@type': 'OfferShippingDetails',
        shippingRate: { '@type': 'MonetaryAmount', value: String(envio), currency: 'EUR' },
        shippingDestination: { '@type': 'DefinedRegion', addressCountry: 'ES' },
        deliveryTime: {
          '@type': 'ShippingDeliveryTime',
          handlingTime: { '@type': 'QuantitativeValue', minValue: 0, maxValue: disp.tipo === 'stock' ? 1 : 3, unitCode: 'DAY' },
          transitTime: { '@type': 'QuantitativeValue', minValue: 1, maxValue: 2, unitCode: 'DAY' },
        },
      },
    };
  }
  const precioTexto = soloTienda
    ? TEXTO_SOLO_TIENDA
    : p.precio == null
      ? 'Precio a consultar'
      : `${eur(p.precio)} IVA incluido · ${disp.tipo === 'stock' ? 'En stock, entrega en 24/48h' : disp.tipo === 'pedido' ? 'Bajo pedido, entrega en 72/120h' : 'Agotado'}`;
  escribir(`producto/${ruta.slice('/producto/'.length)}.html`, {
    titulo: `${p.nombre}${p.marca ? ` · ${p.marca}` : ''}`,
    descripcion,
    ruta,
    imagen: foto,
    datos: [producto, migas([['Inicio', '/'], [nombreSeccion(p.seccion), rutaSeccion(p.seccion)], [p.nombre, ruta]])],
    cuerpo:
      `<nav><a href="/">Inicio</a> / <a href="${rutaSeccion(p.seccion)}">${esc(nombreSeccion(p.seccion))}</a></nav><h1>${esc(p.nombre)}</h1>` +
      (foto ? `<img src="${esc(foto)}" alt="${esc(p.nombre)}" width="600" height="600" />` : '') +
      `<p>${esc(precioTexto)}</p>`,
  });
}

// ── sitemap.xml ────────────────────────────────────────────────────
const urlMapa = (ruta, prioridad, imagen) =>
  `  <url><loc>${URL_WEB}${ruta}</loc><lastmod>${hoy}</lastmod><priority>${prioridad}</priority>${imagen ? `<image:image><image:loc>${esc(imagen)}</image:loc></image:image>` : ''}</url>`;
writeFileSync(
  join(DIST, 'sitemap.xml'),
  [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">',
    urlMapa('/', '1.0'),
    urlMapa('/catalogo', '0.8'),
    ...SECCIONES.map((s) => urlMapa(rutaSeccion(s.id), '0.8')),
    ...productos.map((p) => urlMapa(rutaProducto(p), '0.5', p.fotos?.[0])),
    ...LEGALES.map(([ruta]) => urlMapa(ruta, '0.3')),
    '</urlset>',
    '',
  ].join('\n')
);

// ── robots.txt ─────────────────────────────────────────────────────
writeFileSync(join(DIST, 'robots.txt'), `User-agent: *\nAllow: /\nDisallow: /carrito\nDisallow: /pedido\nDisallow: /cuenta\n\nSitemap: ${URL_WEB}/sitemap.xml\n`);

// ── google-merchant.xml (Google Shopping): con foto, precio y en stock ──
const enShopping = productos.filter((p) => !esSoloTienda(p) && p.precio != null && p.fotos?.length && p.stock > 0);
const itemMerchant = (p) => {
  const desc = p.descripcion || `${p.nombre}${p.marca ? ` de ${p.marca}` : ''}. Tienda de golf en Ciudad Real con stock real: envío en 24/48 h si está en stock y recogida gratis en Golf Ciudad Real.`;
  return (
    '<item>' +
    `<g:id>${esc(p.id)}</g:id><g:title>${esc(p.nombre)}</g:title><g:description>${esc(desc)}</g:description>` +
    `<g:link>${URL_WEB}${rutaProducto(p)}</g:link><g:image_link>${esc(p.fotos[0])}</g:image_link>` +
    `<g:availability>in_stock</g:availability>` +
    (p.precioAnterior > p.precio
      ? `<g:price>${p.precioAnterior.toFixed(2)} EUR</g:price><g:sale_price>${p.precio.toFixed(2)} EUR</g:sale_price>`
      : `<g:price>${p.precio.toFixed(2)} EUR</g:price>`) +
    `<g:condition>new</g:condition>${p.marca ? `<g:brand>${esc(p.marca)}</g:brand>` : ''}<g:identifier_exists>no</g:identifier_exists>` +
    `<g:product_type>${esc(nombreSeccion(p.seccion))}</g:product_type>` +
    '</item>'
  );
};
writeFileSync(
  join(DIST, 'google-merchant.xml'),
  '<?xml version="1.0" encoding="UTF-8"?>\n<rss version="2.0" xmlns:g="http://base.google.com/ns/1.0"><channel><title>ShopGolf</title>' +
    `<link>${URL_WEB}</link><description>Productos de ShopGolf, tienda de golf en Ciudad Real</description>\n` +
    enShopping.map(itemMerchant).join('\n') +
    '\n</channel></rss>\n'
);

console.log(`Páginas para Google: ${productos.length} productos, ${SECCIONES.length} secciones · Google Shopping: ${enShopping.length} artículos`);
