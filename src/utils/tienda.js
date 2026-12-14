import { PLAZOS, ENVIO, MARCAS_SOLO_TIENDA } from '../config.js';

// Stock de una talla concreta, o del total si no se indica
export function stockDe(p, talla) {
  if (talla !== undefined && p.variantes?.length) {
    const v = p.variantes.find((x) => x.talla === talla);
    if (v) return v.stock;
  }
  return p.stock;
}

export const tieneTallas = (p) => p.variantes?.length > 1 || (p.variantes?.[0]?.talla ?? '') !== '';

export function disponibilidad(p, talla) {
  const stock = stockDe(p, talla);
  if (stock > 0) return { tipo: 'stock', ...PLAZOS.stock };
  if (p.pedible) return { tipo: 'pedido', ...PLAZOS.pedido };
  return { tipo: 'agotado', etiqueta: 'Agotado', texto: 'No disponible', horasMax: null };
}

export const euros = (n) =>
  n == null ? 'Consultar' : n.toLocaleString('es-ES', { style: 'currency', currency: 'EUR' });

// El plazo del pedido es el del artículo más lento
export function plazoPedido(lineas) {
  const hayPedido = lineas.some((l) => disponibilidad(l.producto, l.variante).tipo === 'pedido');
  return hayPedido ? PLAZOS.pedido : PLAZOS.stock;
}

export function costeEnvio(subtotal, metodo) {
  if (metodo === 'recogida') return 0;
  return subtotal >= ENVIO.gratisDesde ? 0 : ENVIO.coste;
}

export const descuento = (p) =>
  !esSoloTienda(p) && p.precioAnterior && p.precioAnterior > p.precio
    ? Math.round((1 - p.precio / p.precioAnterior) * 100)
    : 0;

const normalizarMarca = (m = '') =>
  String(m).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]/g, '');

// Marcas que solo se venden en la tienda física (TaylorMade, Ping…)
export const esSoloTienda = (p) => !!p && MARCAS_SOLO_TIENDA.includes(normalizarMarca(p.marca));

// ── Direcciones limpias (SEO) ──────────────────────────────────────
export function slug(texto = '') {
  return String(texto)
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/ñ/g, 'n')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 70)
    .replace(/-+$/g, '');
}

// /producto/nombre-del-producto--id
export const rutaProducto = (p) => `/producto/${slug(p.nombre) || 'producto'}--${p.id}`;
// De "nombre-del-producto--id" saca el id (también acepta el id solo)
export const idDeRuta = (s = '') => (s.includes('--') ? s.slice(s.lastIndexOf('--') + 2) : s);
export const rutaSeccion = (id) => `/seccion/${id}`;
