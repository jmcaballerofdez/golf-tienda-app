// Catálogo de la tienda: se lee EN DIRECTO de Firebase (colección pública tienda_catalogo),
// que se rellena sola desde el Proshop. Si no hay conexión, usa la última copia guardada en la web.
import { createContext, useContext, useEffect, useState } from 'react';
import { PRODUCTOS as COPIA } from './productos_tpv';
import { cargarCatalogo } from './lectura';

const Ctx = createContext({ productos: COPIA, cargando: false, enDirecto: false });

export function CatalogoProvider({ children }) {
  const [estado, setEstado] = useState({ productos: COPIA, cargando: true, enDirecto: false });
  useEffect(() => {
    let vivo = true;
    const leer = () =>
      cargarCatalogo()
        .then((productos) => vivo && setEstado({ productos, cargando: false, enDirecto: true }))
        .catch(() => vivo && setEstado((e) => ({ ...e, cargando: false })));
    leer();
    const t = setInterval(leer, 60000); // refresca stock cada minuto
    return () => { vivo = false; clearInterval(t); };
  }, []);
  return <Ctx.Provider value={estado}>{children}</Ctx.Provider>;
}

export const useCatalogo = () => useContext(Ctx);

// Fichas que son accesorios de un producto (por los ids que se marcan en el Proshop)
export function accesoriosDe(producto, productos) {
  const ids = producto?.accesorios || [];
  if (!ids.length) return [];
  return productos.filter((p) => p.id !== producto.id && p.variantes?.some((v) => ids.includes(v.productoId)));
}
