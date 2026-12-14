// Título, descripción, dirección canónica y robots de cada página (para Google)
import { useEffect } from 'react';
import { TITULO_WEB, URL_WEB } from '../config';

function ponerEnCabecera(selector, crear, atributo, valor) {
  let el = document.head.querySelector(selector);
  if (!el) {
    el = document.createElement(crear.tag);
    Object.entries(crear.attrs).forEach(([k, v]) => el.setAttribute(k, v));
    document.head.appendChild(el);
  }
  el.setAttribute(atributo, valor);
}

// noIndexar: páginas que no deben salir en Google (carrito, filtros…)
export function useSeo({ titulo, descripcion, ruta, noIndexar = false }) {
  useEffect(() => {
    document.title = titulo ? `${titulo} · ShopGolf` : TITULO_WEB;
    if (descripcion) ponerEnCabecera('meta[name="description"]', { tag: 'meta', attrs: { name: 'description' } }, 'content', descripcion);
    if (ruta) ponerEnCabecera('link[rel="canonical"]', { tag: 'link', attrs: { rel: 'canonical' } }, 'href', URL_WEB + ruta);
    ponerEnCabecera('meta[name="robots"]', { tag: 'meta', attrs: { name: 'robots' } }, 'content', noIndexar ? 'noindex, follow' : 'index, follow');
  }, [titulo, descripcion, ruta, noIndexar]);
}
