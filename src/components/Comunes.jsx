import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { TIENDA, SECCIONES, ENVIO, MODO_PRUEBAS } from '../config';
import { disponibilidad, euros, descuento } from '../utils/tienda';
import { useCarrito } from '../context/Carrito';

// Imagen provisional por sección (se sustituye por la foto real del producto)
const DIBUJOS = {
  palos: <path d="M30 88 L62 22 M62 22 q6 -4 10 2 l-4 8 q-4 2 -8 -2" />,
  bolas: <><circle cx="50" cy="52" r="24" /><circle cx="42" cy="46" r="2" /><circle cx="52" cy="42" r="2" /><circle cx="58" cy="52" r="2" /><circle cx="46" cy="58" r="2" /></>,
  guantes: <path d="M36 80 V46 q0 -6 5 -6 V28 q0 -5 5 -5 t5 5 v-4 q0 -5 5 -5 t5 5 v6 q0 -4 5 -4 t5 4 v28 q0 22 -18 28 z" />,
  calzado: <path d="M20 66 q0 -16 12 -18 l18 -2 q8 6 18 8 l16 4 q8 3 8 10 v4 H20 z M20 72 h72" />,
  ropa: <path d="M36 24 l-16 10 8 14 8 -4 v40 h28 v-40 l8 4 8 -14 -16 -10 q-4 8 -14 8 t-14 -8 z" />,
  gorras: <path d="M22 64 q0 -32 30 -32 t30 32 z M52 32 v-4 M82 64 h16" />,
  gps: <><rect x="34" y="22" width="32" height="50" rx="8" /><path d="M42 22 v-8 h16 v8 M42 72 v8 h16 v-8" /><circle cx="50" cy="47" r="7" /></>,
  accesorios: <path d="M30 30 h40 v44 q0 6 -6 6 H36 q-6 0 -6 -6 z M42 30 v-8 h16 v8" />,
  carros: <><path d="M30 24 l14 44 h30 M44 68 l-6 14 M74 68 l6 14 M40 40 h30 l-4 18 H46" /><circle cx="36" cy="84" r="5" /><circle cx="82" cy="84" r="5" /></>,
  bolsas: <><rect x="34" y="34" width="30" height="52" rx="10" /><path d="M40 34 l-6 -16 M50 34 v-20 M58 34 l8 -14 M64 46 h8 v24 h-8" /></>,
  junior: <><circle cx="50" cy="30" r="9" /><path d="M50 40 v22 M50 62 l-10 20 M50 62 l10 20 M50 46 l16 -8 M66 38 l8 30" /></>,
  entrenamiento: <><circle cx="50" cy="50" r="28" /><circle cx="50" cy="50" r="16" /><circle cx="50" cy="50" r="4" /></>,
  taller: <><path d="M34 80 l30 -40 M58 30 l14 -6 6 14 -14 6 z" /><path d="M28 74 l12 12" /></>,
  club: <path d="M36 24 l-16 10 8 14 8 -4 v40 h28 v-40 l8 4 8 -14 -16 -10 q-4 8 -14 8 t-14 -8 z M44 50 h12" />,
};

// Logo oficial de ShopGolf. Coloca el archivo en public/logo-shopgolf.png.
// Mientras no exista, se muestra una versión en texto con los mismos colores.
export function Logo({ claro }) {
  const [falla, setFalla] = useState(false);
  if (!falla)
    return (
      <img
        className={`logo-img ${claro ? 'logo-img-claro' : ''}`}
        src="./logo-shopgolf.png"
        alt="ShopGolf.es"
        onError={() => setFalla(true)}
      />
    );
  return (
    <span className={`logo ${claro ? 'logo-claro' : ''}`}>
      <b className="l-s">S</b><b className="l-hop">HOP</b><b className="l-golf">GOLF</b><b className="l-es">.es</b>
    </span>
  );
}

export function Ilustracion({ seccion, grande }) {
  return (
    <div className={`ilus ${grande ? 'ilus-grande' : ''}`}>
      <svg viewBox="0 0 100 100" aria-hidden="true">{DIBUJOS[seccion] || DIBUJOS.accesorios}</svg>
    </div>
  );
}

export function Disponibilidad({ producto, talla, completa }) {
  const d = disponibilidad(producto, talla);
  return (
    <span className={`disp disp-${d.tipo}`}>
      <i />
      {d.etiqueta}
      {completa && d.tipo !== 'agotado' && <em> · {d.texto}</em>}
    </span>
  );
}

export function Etiquetas({ p }) {
  const d = descuento(p);
  return (
    <div className="etiquetas">
      {p.stock > 0 && <span className="et et-envio">Envío 24/48h</span>}
      {p.nuevo && <span className="et et-nuevo">Novedad</span>}
      {d > 0 && <span className="et et-oferta">-{d}%</span>}
    </div>
  );
}

export function Precio({ p, grande }) {
  const d = descuento(p);
  return (
    <span className={`precio-bloque ${grande ? 'grande' : ''}`}>
      <strong>{euros(p.precio)}</strong>
      {d > 0 && <s>{euros(p.precioAnterior)}</s>}
      {d > 0 && grande && <em>Ahorras {euros(p.precioAnterior - p.precio)}</em>}
    </span>
  );
}

export function TarjetaProducto({ p }) {
  return (
    <Link to={`/producto/${p.id}`} className="tarjeta">
      <div className="tarjeta-foto">
        <Ilustracion seccion={p.seccion} />
        <Etiquetas p={p} />
      </div>
      <div className="tarjeta-cuerpo">
        <span className="marca">{p.marca}</span>
        <h3>{p.nombre}</h3>
        <div className="tarjeta-pie">
          <Precio p={p} />
          <Disponibilidad producto={p} />
        </div>
      </div>
    </Link>
  );
}

export function Cabecera() {
  const { unidades } = useCarrito();
  const loc = useLocation();
  return (
    <header className="cabecera">
      {MODO_PRUEBAS && <div className="aviso-pruebas">MODO PRUEBAS · Los pagos son simulados, no se cobra dinero real</div>}
      <div className="aviso">
        Envío gratis desde {euros(ENVIO.gratisDesde)} · En stock: 24/48h · Bajo pedido: 72/120h
      </div>
      <div className="cabecera-fila contenedor">
        <Link to="/" className="logo-enlace" aria-label="Inicio">
          <Logo />
        </Link>
        <nav className="menu">
          {[
            ['/catalogo', 'Catálogo', ''],
            ['/catalogo?ofertas=1', 'Ofertas', 'menu-oferta'],
            ...SECCIONES.slice(0, 5).map((s) => [`/catalogo?seccion=${s.id}`, s.nombre, '']),
          ].map(([to, txt, cls]) => (
            <Link key={to} to={to} className={`${cls} ${loc.pathname + loc.search === to ? 'active' : ''}`}>{txt}</Link>
          ))}
        </nav>
        <div className="acciones">
          <Link to="/cuenta" className="btn-icono" title="Mi cuenta">
            <svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="4" /><path d="M4 21c0-4 4-6 8-6s8 2 8 6" /></svg>
          </Link>
          <Link to="/carrito" className="btn-icono carrito-btn" title="Carrito">
            <svg viewBox="0 0 24 24"><path d="M3 4h2l2.5 11h11L21 7H7" /><circle cx="9" cy="20" r="1.5" /><circle cx="18" cy="20" r="1.5" /></svg>
            {unidades > 0 && <b>{unidades}</b>}
          </Link>
        </div>
      </div>
    </header>
  );
}

export function Pie() {
  return (
    <footer className="pie">
      <div className="contenedor pie-grid">
        <div>
          <Logo claro />
          <p>Tienda de golf en {TIENDA.direccion}. Asesoramiento de profesional PGA.</p>
        </div>
        <div>
          <h4>Comprar</h4>
          <Link to="/catalogo">Catálogo</Link>
          <Link to="/carrito">Carrito</Link>
          <Link to="/cuenta">Mi cuenta</Link>
        </div>
        <div>
          <h4>Información</h4>
          <span>Envíos y plazos</span>
          <span>Devoluciones</span>
          <span>Aviso legal y privacidad</span>
        </div>
        <div>
          <h4>Pago seguro</h4>
          <p>Tarjeta y Bizum a través de Redsys.</p>
          <p>{TIENDA.email}</p>
        </div>
      </div>
      <div className="contenedor pie-legal">© {new Date().getFullYear()} {TIENDA.nombre} · {TIENDA.dominio}</div>
    </footer>
  );
}
