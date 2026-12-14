import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { accesoriosDe, useCatalogo } from '../data/catalogo';
import { useCarrito } from '../context/Carrito';
import { SECCIONES, TEXTO_SOLO_TIENDA } from '../config';
import { disponibilidad, esSoloTienda, idDeRuta, rutaProducto, rutaSeccion, tieneTallas } from '../utils/tienda';
import { useSeo } from '../utils/seo';
import { Disponibilidad, Etiquetas, Ilustracion, Precio, TarjetaProducto, IconoWhatsApp, enlaceWhatsApp } from '../components/Comunes';

export default function Producto() {
  const { id: ruta } = useParams();
  const id = idDeRuta(ruta);
  const { productos, cargando } = useCatalogo();
  const p = productos.find((x) => x.id === id);
  const { añadir } = useCarrito();
  const ir = useNavigate();
  const [talla, setTalla] = useState('');
  const [cantidad, setCantidad] = useState(1);
  const [aviso, setAviso] = useState('');
  const [foto, setFoto] = useState(0);
  const canonica = p ? rutaProducto(p) : null;

  useSeo({
    titulo: p ? `${p.nombre}${p.marca ? ` · ${p.marca}` : ''}` : 'Producto',
    descripcion: p
      ? (p.descripcion || `Compra ${p.nombre} en ShopGolf, tienda de golf en Ciudad Real. Envío 24/48h si está en stock, recogida gratis en el club.`).slice(0, 160)
      : undefined,
    ruta: canonica,
  });

  // Si se entra con una dirección antigua o incompleta, se corrige a la buena
  useEffect(() => {
    if (canonica && window.location.pathname !== canonica) ir(canonica, { replace: true });
  }, [canonica]);

  if (!p) {
    return (
      <div className="contenedor bloque">
        <p>{cargando ? 'Cargando…' : 'Producto no encontrado.'}</p>
      </div>
    );
  }

  const conTallas = tieneTallas(p);
  const varianteElegida = conTallas ? talla || undefined : '';
  const disp = disponibilidad(p, varianteElegida);
  const sinPrecio = p.precio == null;
  const soloTienda = esSoloTienda(p);
  const seccion = SECCIONES.find((s) => s.id === p.seccion);
  const accesorios = accesoriosDe(p, productos);

  const comprar = (yaMismo) => {
    if (conTallas && !talla) { setAviso('Elige una talla u opción antes de añadir.'); return; }
    añadir(p.id, talla, cantidad);
    setAviso('');
    if (yaMismo) ir('/carrito'); else setAviso('Añadido al carrito ✓');
  };

  return (
    <div className="contenedor bloque">
      <div className="migas">
        <button type="button" className="btn-volver" onClick={() => (window.history.state?.idx > 0 ? ir(-1) : ir(rutaSeccion(p.seccion)))}>
          ← Volver
        </button>
        <Link to="/catalogo">Catálogo</Link> / <Link to={rutaSeccion(p.seccion)}>{seccion?.nombre}</Link> / {p.nombre}
      </div>

      <div className="ficha">
        <div className="tarjeta-foto">
          <Ilustracion seccion={p.seccion} grande foto={p.fotos?.[foto] || p.fotos?.[0]} />
          <Etiquetas p={p} />
          {p.fotos?.length > 1 && (
            <div className="miniaturas">
              {p.fotos.map((f, i) => (
                <button key={f} type="button" className={i === foto ? 'activa' : ''} onClick={() => setFoto(i)}>
                  <img src={f} alt="" loading="lazy" />
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="ficha-info">
          <span className="marca">{p.marca}</span>
          <h1>{p.nombre}</h1>
          <div className="precio">
            <Precio p={p} grande /> {!sinPrecio && !soloTienda && <small>IVA incluido</small>}
          </div>
          {!soloTienda && <Disponibilidad producto={p} talla={varianteElegida} completa />}
          {p.descripcion && <p className="descripcion">{p.descripcion}</p>}

          {conTallas && (
            <div className="variantes">
              <h4>Elige talla u opción</h4>
              {p.variantes.map((v) => (
                <button
                  key={v.talla}
                  className={`${talla === v.talla ? 'activo' : ''} ${v.stock > 0 ? 'hay' : 'pedir'}`}
                  onClick={() => setTalla(v.talla)}
                  title={v.stock > 0 ? 'En stock · 24/48h' : 'Bajo pedido · 72/120h'}
                >
                  {v.talla}
                </button>
              ))}
              <p className="nota">Punto verde = en stock (24/48h) · sin punto = bajo pedido (72/120h)</p>
            </div>
          )}

          {soloTienda ? (
            <div className="aviso-solo-tienda">
              <p>{TEXTO_SOLO_TIENDA}</p>
              <a className="btn" href="tel:+34692181748">Llamar al 692 18 17 48</a>
            </div>
          ) : sinPrecio ? (
            <p className="vacio">Precio pendiente de publicar. Consúltanos en la tienda.</p>
          ) : disp.tipo === 'agotado' ? (
            <p className="vacio">Este artículo no está disponible ahora mismo.</p>
          ) : (
            <>
              <div className="cantidad">
                <button onClick={() => setCantidad(Math.max(1, cantidad - 1))}>−</button>
                <span>{cantidad}</span>
                <button onClick={() => setCantidad(cantidad + 1)}>+</button>
              </div>
              <div className="ficha-botones">
                <button className="btn" onClick={() => comprar(true)}>Comprar ahora</button>
                <button className="btn btn-linea" onClick={() => comprar(false)}>Añadir al carrito</button>
              </div>
            </>
          )}
          {aviso && <p className="aviso-ficha">{aviso}</p>}

          <a
            className="btn-wa"
            target="_blank"
            rel="noopener noreferrer"
            href={enlaceWhatsApp(`Hola, tengo una consulta sobre: ${p.nombre}${talla ? ` (${talla})` : ''}. ${window.location.href}`)}
          >
            <IconoWhatsApp /> Consultar por WhatsApp
          </a>

          {!soloTienda && (
            <ul className="garantias">
              <li>{disp.tipo === 'pedido' ? 'Lo pedimos al proveedor en cuanto confirmes tu compra.' : 'Sale de nuestra tienda física.'}</li>
              <li>Pago seguro con tarjeta o Bizum.</li>
              <li>Recogida gratuita en Golf Ciudad Real si lo prefieres.</li>
            </ul>
          )}
        </div>
      </div>

      {accesorios.length > 0 && (
        <section className="accesorios-ficha">
          <h2 className="titulo-bloque">Accesorios para este producto</h2>
          <div className="rejilla">
            {accesorios.map((a) => <TarjetaProducto key={a.id} p={a} />)}
          </div>
        </section>
      )}
    </div>
  );
}
