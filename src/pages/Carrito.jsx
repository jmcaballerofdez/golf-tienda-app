import { Link } from 'react-router-dom';
import { useCarrito } from '../context/Carrito';
import { Ilustracion, Disponibilidad } from '../components/Comunes';
import { euros, plazoPedido, costeEnvio, rutaProducto } from '../utils/tienda';
import { ENVIO } from '../config';

export default function Carrito() {
  const { lineas, subtotal, cambiar } = useCarrito();

  if (lineas.length === 0)
    return (
      <div className="contenedor bloque centrado">
        <h1 className="titulo-bloque">Tu carrito está vacío</h1>
        <Link to="/catalogo" className="btn">Ir al catálogo</Link>
      </div>
    );

  const envio = costeEnvio(subtotal, 'domicilio');
  const plazo = plazoPedido(lineas);
  const falta = ENVIO.gratisDesde - subtotal;

  return (
    <div className="contenedor bloque">
      <h1 className="titulo-bloque">Carrito</h1>
      <div className="carrito">
        <div className="lineas">
          {lineas.map((l) => (
            <div className="linea" key={l.id + l.variante}>
              <Ilustracion seccion={l.producto.seccion} foto={l.producto.fotos?.[0]} />
              <div className="linea-info">
                <Link to={rutaProducto({ ...l.producto, id: l.id })}><strong>{l.producto.nombre}</strong></Link>
                <span>{l.producto.marca}{l.variante && ` · ${l.variante}`}</span>
                <Disponibilidad producto={l.producto} talla={l.variante} completa />
              </div>
              <div className="cantidad pequeña">
                <button onClick={() => cambiar(l.id, l.variante, l.cantidad - 1)}>−</button>
                <span>{l.cantidad}</span>
                <button onClick={() => cambiar(l.id, l.variante, l.cantidad + 1)}>+</button>
              </div>
              <strong className="linea-total">{euros(l.cantidad * l.producto.precio)}</strong>
            </div>
          ))}
        </div>
        <aside className="resumen">
          <h3>Resumen</h3>
          <div><span>Subtotal</span><span>{euros(subtotal)}</span></div>
          <div><span>Envío a domicilio</span><span>{envio === 0 ? 'Gratis' : euros(envio)}</span></div>
          {falta > 0 && <p className="nota">Te faltan {euros(falta)} para el envío gratis.</p>}
          <div className="total"><span>Total</span><span>{euros(subtotal + envio)}</span></div>
          <p className="nota">Plazo estimado del pedido: <b>{plazo.texto.replace('Entrega en ', '')}</b></p>
          <Link to="/pedido" className="btn btn-ancho">Tramitar pedido</Link>
        </aside>
      </div>
    </div>
  );
}
