// Catálogo de la tienda: se lee EN DIRECTO de Firebase (colección pública tienda_catalogo),
// que se rellena sola desde el Proshop. Si no hay conexión, usa la última copia guardada en la web.
import { createContext, useContext, useEffect, useState } from 'react';
import { PRODUCTOS as COPIA } from './productos_tpv';

const URL =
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
function agrupar(filas) {
  const grupos = new Map();
  for (const f of filas) {
    const g = grupos.get(f.grupo) || { id: f.grupo, nombre: f.nombre, marca: f.marca, seccion: f.seccion, precios: [], precioAnterior: null, nuevo: false, pedible: true, descripcion: f.descripcion, fotos: f.fotos || [], variantes: [] };
    g.precios.push(f.precio);
    if (f.precioAnterior) g.precioAnterior = Math.max(g.precioAnterior || 0, f.precioAnterior);
    g.nuevo = g.nuevo || f.nuevo;
    g.pedible = g.pedible && f.pedible !== false;
    if (!g.fotos.length && f.fotos?.length) g.fotos = f.fotos;
    g.variantes.push({ talla: f.talla || '', stock: Number(f.stock) || 0, productoId: f.productoId });
    grupos.set(f.grupo, g);
  }
  return [...grupos.values()].map(({ precios, ...g }) => {
    const precio = precios.sort((a, b) => precios.filter((x) => x === b).length - precios.filter((x) => x === a).length)[0];
    return { ...g, precio, precioAnterior: g.precioAnterior > precio ? g.precioAnterior : null, stock: g.variantes.reduce((s, v) => s + Math.max(0, v.stock), 0) };
  });
}

async function cargar() {
  let token = '';
  const filas = [];
  do {
    const r = await fetch(URL + (token ? `&pageToken=${token}` : ''));
    if (!r.ok) throw new Error('HTTP ' + r.status);
    const j = await r.json();
    for (const d of j.documents || []) filas.push(Object.fromEntries(Object.entries(d.fields).map(([k, v]) => [k, valor(v)])));
    token = j.nextPageToken || '';
  } while (token);
  return agrupar(filas);
}

const Ctx = createContext({ productos: COPIA, cargando: false, enDirecto: false });

export function CatalogoProvider({ children }) {
  const [estado, setEstado] = useState({ productos: COPIA, cargando: true, enDirecto: false });
  useEffect(() => {
    let vivo = true;
    const leer = () =>
      cargar()
        .then((productos) => vivo && setEstado({ productos, cargando: false, enDirecto: true }))
        .catch(() => vivo && setEstado((e) => ({ ...e, cargando: false })));
    leer();
    const t = setInterval(leer, 60000); // refresca stock cada minuto
    return () => { vivo = false; clearInterval(t); };
  }, []);
  return <Ctx.Provider value={estado}>{children}</Ctx.Provider>;
}

export const useCatalogo = () => useContext(Ctx);
