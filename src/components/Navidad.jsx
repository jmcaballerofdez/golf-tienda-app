// Bloque de Navidad de la portada: carril de ofertas (o ideas de regalo) con
// cuenta atrás para recibirlo antes de Nochebuena o de Reyes.
// Solo aparece mientras la campaña "navidad" de data/campanas.js está activa.
import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { useCatalogo } from '../data/catalogo';
import { campanasActivas } from '../data/campanas';
import { descuento, rutaProducto } from '../utils/tienda';
import { Ilustracion, Precio } from './Comunes';

const DIA = 86400000;

// Días que quedan para pedir a tiempo (20 dic para Nochebuena, 3 ene para Reyes)
function cuentaAtras(hoy = new Date()) {
  const año = hoy.getMonth() === 0 ? hoy.getFullYear() - 1 : hoy.getFullYear();
  const nochebuena = new Date(año, 11, 20, 23, 59);
  const reyes = new Date(año + 1, 0, 3, 23, 59);
  if (hoy <= nochebuena) {
    const d = Math.ceil((nochebuena - hoy) / DIA);
    return { cifra: d, texto: d === 1 ? 'día para pedir y recibirlo antes de Nochebuena' : 'días para pedir y recibirlo antes de Nochebuena' };
  }
  if (hoy <= reyes) {
    const d = Math.ceil((reyes - hoy) / DIA);
    return { cifra: d, texto: d === 1 ? 'día para que llegue a tiempo para Reyes' : 'días para que llegue a tiempo para Reyes' };
  }
  return null;
}

function Copos() {
  return (
    <div className="nav-copos" aria-hidden="true">
      {Array.from({ length: 18 }, (_, i) => (
        <i
          key={i}
          style={{
            left: `${(i * 37) % 100}%`,
            animationDelay: `${(i * 0.7) % 9}s`,
            animationDuration: `${8 + (i % 5) * 2}s`,
            transform: `scale(${0.5 + (i % 4) * 0.25})`,
          }}
        />
      ))}
    </div>
  );
}

export default function Navidad() {
  const { productos } = useCatalogo();
  const pista = useRef(null);
  const [pausa, setPausa] = useState(false);
  const activa = campanasActivas().some((c) => c.id === 'navidad');

  const conFoto = (p) => p.fotos?.length > 0;
  const ofertas = productos
    .filter((p) => conFoto(p) && descuento(p) > 0 && p.stock + Number(!!p.pedible) > 0)
    .sort((a, b) => descuento(b) - descuento(a));
  const hayOfertas = ofertas.length > 0;
  const lista = hayOfertas
    ? ofertas.slice(0, 24)
    : productos.filter((p) => conFoto(p) && p.stock > 0 && p.precio != null).slice(0, 16);
  const maximo = hayOfertas ? descuento(ofertas[0]) : 0;
  const cuenta = cuentaAtras();

  const mover = (dir) => {
    const el = pista.current;
    if (!el) return;
    const ancho = el.querySelector('.nav-carta')?.offsetWidth || 260;
    const alFinal = el.scrollLeft + el.clientWidth >= el.scrollWidth - 4;
    if (dir > 0 && alFinal) el.scrollTo({ left: 0, behavior: 'smooth' });
    else el.scrollBy({ left: dir * (ancho + 16), behavior: 'smooth' });
  };

  // Avanza solo cada 4 s
  useEffect(() => {
    if (pausa || lista.length < 3) return;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
    const t = setInterval(() => mover(1), 4000);
    return () => clearInterval(t);
  }, [pausa, lista.length]);

  if (!activa || lista.length === 0) return null;

  return (
    <section className="contenedor bloque">
      <div className="navidad" onMouseEnter={() => setPausa(true)} onMouseLeave={() => setPausa(false)} onTouchStart={() => setPausa(true)}>
        <Copos />
        <div className="nav-cabeza">
          <div>
            <span className="nav-ante">🎄 Navidad y Reyes en ShopGolf</span>
            <h2>
              {hayOfertas ? <>Ofertas de Navidad <b>hasta -{maximo}%</b></> : <>Regala golf <b>esta Navidad</b></>}
            </h2>
            <p>
              {hayOfertas
                ? `${ofertas.length} productos rebajados de primeras marcas. Hasta fin de existencias.`
                : 'Ideas de regalo en stock, listas para enviar en 24/48h.'}
            </p>
          </div>
          {cuenta && (
            <div className="nav-cuenta">
              <strong>{cuenta.cifra}</strong>
              <span>{cuenta.texto}</span>
            </div>
          )}
        </div>
        <div className="nav-carril">
          <button className="nav-flecha izq" onClick={() => mover(-1)} aria-label="Anteriores">‹</button>
          <div className="nav-pista" ref={pista}>
            {lista.map((p) => {
              const d = descuento(p);
              return (
                <Link key={p.id} to={rutaProducto(p)} className="nav-carta">
                  <div className="nav-foto">
                    <Ilustracion seccion={p.seccion} foto={p.fotos?.[0]} />
                    {d > 0 && <span className={`nav-sello ${d >= 40 ? 'fuerte' : ''}`}>-{d}%</span>}
                    {p.stock > 0 && <span className="nav-stock">24/48h</span>}
                  </div>
                  <div className="nav-info">
                    <span className="marca">{p.marca}</span>
                    <h3>{p.nombre}</h3>
                    <Precio p={p} />
                  </div>
                </Link>
              );
            })}
          </div>
          <button className="nav-flecha der" onClick={() => mover(1)} aria-label="Siguientes">›</button>
        </div>
        <div className="nav-pie">
          <Link to={hayOfertas ? '/catalogo?ofertas=1' : '/catalogo?stock=1'} className="btn nav-btn">
            {hayOfertas ? 'Ver todas las ofertas' : 'Ver ideas de regalo'}
          </Link>
          <span>🎁 Recogida gratis en Golf Ciudad Real · Envío gratis desde 100 €</span>
        </div>
      </div>
    </section>
  );
}
