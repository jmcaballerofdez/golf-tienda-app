import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { campanasActivas } from '../data/campanas';

const DIBUJOS = {
  regalo: (
    <g>
      <rect x="40" y="90" width="120" height="90" rx="8" />
      <rect x="30" y="66" width="140" height="28" rx="6" />
      <path d="M100 66 V180" /><path d="M100 66 C 70 30, 50 50, 70 66 M100 66 C 130 30, 150 50, 130 66" />
      <circle cx="160" cy="40" r="14" className="relleno" />
    </g>
  ),
  rayo: <path d="M112 20 L58 112 H96 L84 182 L146 82 H106 Z" className="relleno" />,
  sol: (
    <g>
      <circle cx="100" cy="100" r="38" className="relleno" />
      {Array.from({ length: 12 }, (_, i) => {
        const a = (i * Math.PI) / 6;
        return <line key={i} x1={100 + Math.cos(a) * 54} y1={100 + Math.sin(a) * 54} x2={100 + Math.cos(a) * 76} y2={100 + Math.sin(a) * 76} />;
      })}
    </g>
  ),
  flor: (
    <g>
      <path d="M100 186 V100" /><path d="M100 150 q-30 -6 -40 -30 q30 0 40 30" />
      {Array.from({ length: 6 }, (_, i) => <ellipse key={i} cx="100" cy="64" rx="13" ry="30" transform={`rotate(${i * 60} 100 94)`} />)}
      <circle cx="100" cy="94" r="12" className="relleno" />
    </g>
  ),
  corbata: <path d="M84 30 h32 l-6 22 l22 108 l-32 30 l-32 -30 l22 -108 z M90 52 h20" />,
  bola: (
    <g>
      <circle cx="100" cy="100" r="66" />
      {[[80, 78], [104, 70], [124, 86], [88, 102], [112, 106], [134, 112], [96, 128], [120, 132]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r="5" className="relleno" />)}
    </g>
  ),
  etiqueta: (
    <g>
      <path d="M40 100 L100 40 H164 V104 L104 164 Z" />
      <circle cx="140" cy="64" r="9" className="relleno" />
      <text x="96" y="118" textAnchor="middle" transform="rotate(-45 96 112)">%</text>
    </g>
  ),
};

// Resalta una palabra del título (campo "destacado" de la campaña)
function Titulo({ texto, destacado }) {
  const i = destacado ? texto.indexOf(destacado) : -1;
  if (i < 0) return texto;
  return (
    <>
      {texto.slice(0, i)}
      <em className="slide-dest">{destacado}</em>
      {texto.slice(i + destacado.length)}
    </>
  );
}

// Colinas del campo con bandera, al pie de cada diapositiva
function Colinas() {
  return (
    <svg className="slide-colinas" viewBox="0 0 1200 130" preserveAspectRatio="none" aria-hidden="true">
      <path className="c1" d="M0 70 C 220 20, 420 40, 640 62 S 1000 30, 1200 52 V130 H0 Z" />
      <path className="c2" d="M0 104 C 260 70, 520 92, 760 96 S 1060 76, 1200 88 V130 H0 Z" />
      <path className="bandera" d="M1050 80 V40" />
      <path className="bandera-tela" d="M1050 40 L1072 46 L1050 52 Z" />
    </svg>
  );
}

export default function Carrusel() {
  const slides = campanasActivas();
  const pista = useRef(null);
  const [actual, setActual] = useState(0);
  const [pausa, setPausa] = useState(false);

  const ir = (i) => {
    const el = pista.current;
    if (!el) return;
    const n = (i + slides.length) % slides.length;
    el.scrollTo({ left: n * el.clientWidth, behavior: 'smooth' });
  };

  // Detecta la diapositiva visible
  useEffect(() => {
    const el = pista.current;
    if (!el) return;
    const alMover = () => setActual(Math.round(el.scrollLeft / el.clientWidth));
    el.addEventListener('scroll', alMover, { passive: true });
    return () => el.removeEventListener('scroll', alMover);
  }, []);

  // Paso automático cada 6 s (se detiene con el ratón encima o con movimiento reducido)
  useEffect(() => {
    if (pausa || slides.length < 2) return;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
    const t = setInterval(() => ir(actual + 1), 6000);
    return () => clearInterval(t);
  }, [actual, pausa, slides.length]);

  return (
    <section
      className={`carrusel ${pausa ? 'pausa' : ''}`}
      aria-roledescription="carrusel"
      aria-label="Campañas"
      onMouseEnter={() => setPausa(true)}
      onMouseLeave={() => setPausa(false)}
      onFocus={() => setPausa(true)}
      onKeyDown={(e) => { if (e.key === 'ArrowRight') ir(actual + 1); if (e.key === 'ArrowLeft') ir(actual - 1); }}
    >
      <div className="carrusel-pista" ref={pista}>
        {slides.map((c, i) => (
          <article key={c.id} className={`slide tema-${c.tema} ${i === actual ? 'activa' : ''}`} aria-label={`${i + 1} de ${slides.length}`}>
            <div className="slide-fondo">
              <span className="aurora a1" />
              <span className="aurora a2" />
              <Colinas />
            </div>
            <div className="slide-texto">
              <span className="slide-ante"><i />{c.antetitulo}</span>
              <h2><Titulo texto={c.titulo} destacado={c.destacado} /></h2>
              <p>{c.texto}</p>
              <div className="slide-botones">
                <Link to={c.enlace} className="btn slide-btn">{c.boton} <span>→</span></Link>
                <Link to="/catalogo" className="slide-link">Ver catálogo</Link>
              </div>
            </div>
            <div className="slide-arte" aria-hidden="true">
              <div className="orbe">
                <span className="orbe-anillo" />
                <svg className="slide-dibujo" viewBox="0 0 200 200">{DIBUJOS[c.dibujo]}</svg>
              </div>
              {c.sello && (
                <span className="slide-sello">
                  <small>{c.sello[0]}</small>
                  <strong>{c.sello[1]}</strong>
                </span>
              )}
            </div>
          </article>
        ))}
      </div>
      {slides.length > 1 && (
        <>
          <button className="carrusel-flecha izq" onClick={() => ir(actual - 1)} aria-label="Anterior">‹</button>
          <button className="carrusel-flecha der" onClick={() => ir(actual + 1)} aria-label="Siguiente">›</button>
          <div className="carrusel-contador">
            <b>{String(actual + 1).padStart(2, '0')}</b> / {String(slides.length).padStart(2, '0')}
          </div>
          <div className="carrusel-puntos">
            {slides.map((c, i) => (
              <button key={c.id} className={i === actual ? 'activo' : ''} onClick={() => ir(i)} aria-label={`Ir a ${c.antetitulo}`} />
            ))}
          </div>
        </>
      )}
    </section>
  );
}
