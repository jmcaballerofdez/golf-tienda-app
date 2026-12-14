import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { useCatalogo } from '../data/catalogo';
import { esSoloTienda } from '../utils/tienda';

const Ctx = createContext(null);
const CLAVE = 'shopgolf_carrito';

function leer() {
  try { return JSON.parse(localStorage.getItem(CLAVE)) || []; } catch { return []; }
}

export function CarritoProvider({ children }) {
  const { productos: PRODUCTOS } = useCatalogo();
  const [items, setItems] = useState(leer); // [{id, variante, cantidad}]

  useEffect(() => {
    try { localStorage.setItem(CLAVE, JSON.stringify(items)); } catch { /* sin almacenamiento */ }
  }, [items]);

  const añadir = (id, variante = '', cantidad = 1) =>
    setItems((prev) => {
      const i = prev.findIndex((x) => x.id === id && x.variante === variante);
      if (i >= 0) {
        const copia = [...prev];
        copia[i] = { ...copia[i], cantidad: copia[i].cantidad + cantidad };
        return copia;
      }
      return [...prev, { id, variante, cantidad }];
    });

  const cambiar = (id, variante, cantidad) =>
    setItems((prev) =>
      cantidad <= 0
        ? prev.filter((x) => !(x.id === id && x.variante === variante))
        : prev.map((x) => (x.id === id && x.variante === variante ? { ...x, cantidad } : x))
    );

  const vaciar = () => setItems([]);

  const lineas = useMemo(
    () =>
      items
        .map((it) => ({ ...it, producto: PRODUCTOS.find((p) => p.id === it.id) }))
        .filter((l) => l.producto && !esSoloTienda(l.producto)), // las marcas solo-tienda no se compran online
    [items, PRODUCTOS]
  );
  const unidades = lineas.reduce((s, l) => s + l.cantidad, 0);
  const subtotal = lineas.reduce((s, l) => s + l.cantidad * l.producto.precio, 0);

  return (
    <Ctx.Provider value={{ lineas, unidades, subtotal, añadir, cambiar, vaciar }}>
      {children}
    </Ctx.Provider>
  );
}

export const useCarrito = () => useContext(Ctx);
