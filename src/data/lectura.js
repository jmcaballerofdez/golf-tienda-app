// Lectura del catálogo público (tienda_catalogo) y agrupación por tallas.
// Sin React: lo usan la web y el programa que crea las páginas para Google (scripts/paginas.mjs).

export const URL_CATALOGO =
  'https://firestore.googleapis.com/v1/projects/golf-ciudad-real-50819/databases/(default)/documents/tienda_catalogo?pageSize=300';

const valor = (v) => {
  if (!v) return null;
  if ('stringValue' in v) return v.stringValue;
  if ('integerValue' in v) return Number(v.integerValue);
  if ('doubleValue' in v) return Number(v.doubleValue);
  if ('booleanValue' in v) return v.booleanValue;
  if ('nullValue' in v) return null;
  if ('arrayValue' in v) return (v.arrayValue.values || []).map(valor);
  return null;
};

// Junta las tallas de un mismo producto (mismo "grupo") en una sola ficha
export function agrupar(filas) {
  const grupos = new Map();
  for (const f of filas) {
    const g = grupos.get(f.grupo) || { id: f.grupo, nombre: f.nombre, marca: f.marca, seccion: f.seccion, precios: [], precioAnterior: null, nuevo: false, pedible: true, descripcion: f.descripcion, fotos: f.fotos || [], accesorios: [], variantes: [] };
    g.precios.push(f.precio);
    if (f.precioAnterior) g.precioAnterior = Math.max(g.precioAnterior || 0, f.precioAnterior);
    g.nuevo = g.nuevo || f.nuevo;
    g.pedible = g.pedible && f.pedible !== false;
    if (!g.fotos.length && f.fotos?.length) g.fotos = f.fotos;
    // Accesorios recomendados (ids de productos del Proshop), sin repetir
    for (const a of f.accesorios || []) if (!g.accesorios.includes(a)) g.accesorios.push(a);
    g.variantes.push({ talla: f.talla || '', stock: Number(f.stock) || 0, productoId: f.productoId });
    grupos.set(f.grupo, g);
  }
  return [...grupos.values()].map(({ precios, ...g }) => {
    const precio = precios.sort((a, b) => precios.filter((x) => x === b).length - precios.filter((x) => x === a).length)[0];
    return { ...g, precio, precioAnterior: g.precioAnterior > precio ? g.precioAnterior : null, stock: g.variantes.reduce((s, v) => s + Math.max(0, v.stock), 0) };
  });
}

export async function cargarCatalogo() {
  let token = '';
  const filas = [];
  do {
    const r = await fetch(URL_CATALOGO + (token ? `&pageToken=${token}` : ''));
    if (!r.ok) throw new Error('HTTP ' + r.status);
    const j = await r.json();
    for (const d of j.documents || []) filas.push(Object.fromEntries(Object.entries(d.fields).map(([k, v]) => [k, valor(v)])));
    token = j.nextPageToken || '';
  } while (token);
  return agrupar(filas);
}

