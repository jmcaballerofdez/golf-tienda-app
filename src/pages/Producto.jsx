import { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useCatalogo } from '../data/catalogo';
import { SECCIONES } from '../config';
import { Ilustracion, Disponibilidad, Precio, Etiquetas } from '../components/Comunes';
import { disponibilidad, tieneTallas } from '../utils/tienda';
import { useCarrito } from '../context/Carrito';

export default function Producto() {
  const { id } = useParams();
  const { productos: PRODUCTOS, cargando } = useCatalogo();
  const p = PRODUCTOS.find((x) => x.id === id);
  const { añadir } = useCarrito();
  const navigate = useNavigate();
  const [variante, setVariante] = useState('');
  const [cantidad, setCantidad] = useState(1);
  const [aviso, setAviso] = useState('');

  if (!p) return <div className="contenedor bloque"><p>{cargando ? 'Cargando…' : 'Producto no encontrado.'}</p></div>;

  const conTallas = tieneTallas(p);
  const tallaSel = conTallas ? (variante || undefined) : '';
  const d = disponibilidad(p, tallaSel);
  const sinPrecio = p.precio == null;
  const seccion = SECCIONES.find((s) => s.id === p.seccion);

  const comprar = (irAlCarrito) => {
    if (conTallas && !variante) { setAviso('Elige una talla u opción antes de añadir.'); return; }
    añadir(p.id, variante, cantidad);
    setAviso('');
    if (irAlCarrito) navigate('/carrito'); else setAviso('Añadido al carrito ✓');
  };

  return (
    <div className="contenedor bloque">
      <div className="migas">
        <Link to="/catalogo">Catálogo</Link> / <Link to={`/catalogo?seccion=${p.seccion}`}>{seccion?.nombre}</Link> / {p.nombre}
      </div>
      <div className="ficha">
        <div className="tarjeta-foto">
          <Ilustracion seccion={p.seccion} grande />
          <Etiquetas p={p} />
        </div>
        <div className="ficha-info">
          <span className="marca">{p.marca}</span>
          <h1>{p.nombre}</h1>
          <div className="precio"><Precio p={p} grande /> {!sinPrecio && <small>IVA incluido</small>}</div>
          <Disponibilidad producto={p} talla={tallaSel} completa />
          {p.descripcion && <p className="descripcion">{p.descripcion}</p>}

          {conTallas && (
            <div className="variantes">
              <h4>Elige talla u opción</h4>
              {p.variantes.map((v) => (
                <button
                  key={v.talla}
                  className={`${variante === v.talla ? 'activo' : ''} ${v.stock > 0 ? 'hay' : 'pedir'}`}
                  onClick={() => setVariante(v.talla)}
                  title={v.stock > 0 ? 'En stock · 24/48h' : 'Bajo pedido · 72/120h'}
                >
                  {v.talla}
                </button>
              ))}
              <p className="nota">Punto verde = en stock (24/48h) · sin punto = bajo pedido (72/120h)</p>
            </div>
          )}

          {sinPrecio ? (
            <p className="vacio">Precio pendiente de publicar. Consúltanos en la tienda.</p>
          ) : d.tipo !== 'agotado' ? (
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
          ) : (
            <p className="vacio">Este artículo no está disponible ahora mismo.</p>
          )}
          {aviso && <p className="aviso-ficha">{aviso}</p>}

          <ul className="garantias">
            <li>{d.tipo === 'pedido' ? 'Lo pedimos al proveedor en cuanto confirmes tu compra.' : 'Sale de nuestra tienda física.'}</li>
            <li>Pago seguro con tarjeta o Bizum.</li>
            <li>Recogida gratuita en Golf Ciudad Real si lo prefieres.</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
