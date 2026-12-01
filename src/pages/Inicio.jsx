import { Link } from 'react-router-dom';
import { useCatalogo } from '../data/catalogo';
import { SECCIONES, ENVIO } from '../config';
import { TarjetaProducto, Ilustracion } from '../components/Comunes';
import { euros, descuento } from '../utils/tienda';
import Carrusel from '../components/Carrusel';

// Trayectoria de bola tipo radar de lanzamiento (decorativa)
function Trayectoria() {
  return (
    <svg className="tray" viewBox="0 0 600 340" aria-hidden="true">
      <defs>
        <linearGradient id="estela" x1="0" x2="1">
          <stop offset="0" stopColor="#19d3ff" stopOpacity="0" />
          <stop offset=".6" stopColor="#19d3ff" stopOpacity=".9" />
          <stop offset="1" stopColor="#ffffff" />
        </linearGradient>
        <radialGradient id="halo"><stop offset="0" stopColor="#19d3ff" stopOpacity=".7" /><stop offset="1" stopColor="#19d3ff" stopOpacity="0" /></radialGradient>
      </defs>
      {/* rejilla de suelo en perspectiva */}
      <g className="tray-suelo">
        {Array.from({ length: 9 }, (_, i) => (
          <line key={'v' + i} x1={300 + (i - 4) * 18} y1="250" x2={300 + (i - 4) * 120} y2="340" />
        ))}
        {[258, 270, 286, 310, 340].map((y) => <line key={y} x1="0" y1={y} x2="600" y2={y} />)}
      </g>
      {/* curvas secundarias */}
      <path className="tray-fantasma" d="M60 300 C 200 40, 380 30, 540 250" />
      <path className="tray-fantasma" d="M60 300 C 180 110, 340 90, 470 260" />
      {/* curva principal */}
      <path className="tray-linea" d="M60 300 C 190 0, 400 -10, 560 230" stroke="url(#estela)" />
      <circle className="tray-bola-halo" r="22" fill="url(#halo)"><animateMotion dur="3.2s" repeatCount="indefinite" path="M60 300 C 190 0, 400 -10, 560 230" /></circle>
      <circle className="tray-bola" r="5"><animateMotion dur="3.2s" repeatCount="indefinite" path="M60 300 C 190 0, 400 -10, 560 230" /></circle>
      {/* marcador de vértice */}
      <g className="tray-dato" transform="translate(300 64)">
        <circle r="4" />
        <line x1="0" y1="0" x2="0" y2="-30" />
        <text x="8" y="-34">Vértice 32 m</text>
      </g>
      <g className="tray-dato" transform="translate(560 230)">
        <circle r="4" />
        <text x="-118" y="-12">Distancia 248 m</text>
      </g>
    </svg>
  );
}

function Fila({ titulo, enlace, lista }) {
  if (!lista.length) return null;
  return (
    <section className="contenedor bloque">
      <div className="titulo-fila">
        <h2 className="titulo-bloque">{titulo}</h2>
        <Link to={enlace}>Ver todo →</Link>
      </div>
      <div className="rejilla">{lista.slice(0, 4).map((p) => <TarjetaProducto key={p.id} p={p} />)}</div>
    </section>
  );
}

export default function Inicio() {
  const { productos: PRODUCTOS } = useCatalogo();
  const ofertas = [...PRODUCTOS].filter((p) => descuento(p) > 0).sort((a, b) => descuento(b) - descuento(a));
  const novedades = PRODUCTOS.filter((p) => p.nuevo);
  const enStock = PRODUCTOS.filter((p) => p.stock > 0 && !['taller', 'club'].includes(p.seccion)).sort((a, b) => b.stock - a.stock);
  return (
    <>
      <section className="portada">
        <div className="contenedor portada-carrusel">
          <Carrusel />
        </div>
        <div className="contenedor datos">
          <div><strong>24/48h</strong><span>Artículos en stock</span></div>
          <div><strong>72/120h</strong><span>Artículos bajo pedido</span></div>
          <div><strong>{euros(ENVIO.gratisDesde).replace(',00', '')}</strong><span>Envío gratis desde</span></div>
          <div><strong>Tarjeta · Bizum</strong><span>Pago seguro Redsys</span></div>
        </div>
      </section>

      <section className="contenedor bloque">
        <h2 className="titulo-bloque">Secciones</h2>
        <div className="secciones">
          {SECCIONES.map((s) => (
            <Link key={s.id} to={`/catalogo?seccion=${s.id}`} className="seccion">
              <Ilustracion seccion={s.id} />
              <span>{s.nombre}</span>
            </Link>
          ))}
        </div>
      </section>

      <Fila titulo="Ofertas" enlace="/catalogo?ofertas=1" lista={ofertas} />
      <Fila titulo="Novedades" enlace="/catalogo?novedades=1" lista={novedades} />

      <section className="contenedor banda-tray">
        <div>
          <h2>Del almacén a tu bolsa en 24/48h</h2>
          <p>Todo lo que ves en stock está en nuestra tienda física de Golf Ciudad Real y sale el mismo día.</p>
          <Link to="/catalogo?stock=1" className="btn btn-brillo">Ver lo que hay en stock</Link>
        </div>
        <Trayectoria />
      </section>

      <Fila titulo="Disponible ya" enlace="/catalogo?stock=1" lista={enStock} />
    </>
  );
}
