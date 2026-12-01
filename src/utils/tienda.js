import { PLAZOS, ENVIO } from '../config';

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
  p.precioAnterior && p.precioAnterior > p.precio ? Math.round((1 - p.precio / p.precioAnterior) * 100) : 0;
