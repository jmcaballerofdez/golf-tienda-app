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
      className="carrusel"
      aria-roledescription="carrusel"
      aria-label="Campañas"
      onMouseEnter={() => setPausa(true)}
      onMouseLeave={() => setPausa(false)}
      onFocus={() => setPausa(true)}
      onKeyDown={(e) => { if (e.key === 'ArrowRight') ir(actual + 1); if (e.key === 'ArrowLeft') ir(actual - 1); }}
    >
      <div className="carrusel-pista" ref={pista}>
        {slides.map((c, i) => (
          <article key={c.id} className={`slide tema-${c.tema}`} aria-label={`${i + 1} de ${slides.length}`}>
            <div className="slide-texto">
              <span className="slide-ante">{c.antetitulo}</span>
              <h2>{c.titulo}</h2>
              <p>{c.texto}</p>
              <Link to={c.enlace} className="btn slide-btn">{c.boton}</Link>
            </div>
            <svg className="slide-dibujo" viewBox="0 0 200 200" aria-hidden="true">{DIBUJOS[c.dibujo]}</svg>
          </article>
        ))}
      </div>
      {slides.length > 1 && (
        <>
          <button className="carrusel-flecha izq" onClick={() => ir(actual - 1)} aria-label="Anterior">‹</button>
          <button className="carrusel-flecha der" onClick={() => ir(actual + 1)} aria-label="Siguiente">›</button>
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
