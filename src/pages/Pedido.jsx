import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCarrito } from '../context/Carrito';
import { euros, plazoPedido, costeEnvio } from '../utils/tienda';

const FUNCION_PEDIDO = 'https://europe-southwest1-golf-ciudad-real-50819.cloudfunctions.net/crearPedidoTienda';

const VACIO = { nombre: '', email: '', telefono: '', direccion: '', cp: '', ciudad: '', provincia: '', notas: '' };

export default function Pedido() {
  const { lineas, subtotal } = useCarrito();
  const [datos, setDatos] = useState(VACIO);
  const [entrega, setEntrega] = useState('domicilio');
  const [pago, setPago] = useState('tarjeta');
  const [acepto, setAcepto] = useState(false);
  const [error, setError] = useState('');
  const [enviando, setEnviando] = useState(false);

  if (lineas.length === 0)
    return (
      <div className="contenedor bloque centrado">
        <h1 className="titulo-bloque">No hay nada que tramitar</h1>
        <Link to="/catalogo" className="btn">Ir al catálogo</Link>
      </div>
    );

  const envio = costeEnvio(subtotal, entrega);
  const total = subtotal + envio;
  const plazo = plazoPedido(lineas);
  const campo = (k) => ({ value: datos[k], onChange: (e) => setDatos({ ...datos, [k]: e.target.value }) });

  const enviar = async (e) => {
    e.preventDefault();
    const obligatorios = ['nombre', 'email', 'telefono', ...(entrega === 'domicilio' ? ['direccion', 'cp', 'ciudad', 'provincia'] : [])];
    if (obligatorios.some((k) => !datos[k].trim())) return setError('Rellena todos los campos marcados con *.');
    if (!/^\S+@\S+\.\S+$/.test(datos.email)) return setError('El email no parece correcto.');
    if (!acepto) return setError('Debes aceptar las condiciones de compra.');
    setError('');
    setEnviando(true);
    try {
      const lineasPedido = lineas.map((l) => {
        const v = l.producto.variantes?.find((x) => x.talla === (l.variante || '')) || l.producto.variantes?.[0] || {};
        return { productoId: v.productoId || (v.idTpv ? `tpv-${v.idTpv}` : ''), cantidad: l.cantidad };
      });
      const r = await fetch(FUNCION_PEDIDO, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ data: { cliente: datos, entrega, metodo: pago, lineas: lineasPedido, urlVuelta: window.location.origin + '/' } }),
      });
      const j = await r.json();
      if (!r.ok || j.error) throw new Error(j.error?.message || 'No se ha podido iniciar el pago.');
      const { url, campos } = j.result;
      // Formulario oculto hacia la pasarela segura de Redsys
      const f = document.createElement('form');
      f.method = 'POST';
      f.action = url;
      Object.entries(campos).forEach(([k, v]) => {
        const i = document.createElement('input');
        i.type = 'hidden'; i.name = k; i.value = v;
        f.appendChild(i);
      });
      document.body.appendChild(f);
      f.submit();
    } catch (err) {
      setError(err.message);
      setEnviando(false);
    }
  };

  return (
    <div className="contenedor bloque">
      <h1 className="titulo-bloque">Tramitar pedido</h1>
      <form className="carrito" onSubmit={enviar}>
        <div className="formulario">
          <h3>1. Tus datos</h3>
          <div className="campos">
            <label>Nombre y apellidos *<input {...campo('nombre')} /></label>
            <label>Email *<input type="email" {...campo('email')} /></label>
            <label>Teléfono *<input type="tel" {...campo('telefono')} /></label>
          </div>

          <h3>2. Entrega</h3>
          <div className="opciones">
            <label className={entrega === 'domicilio' ? 'activo' : ''}>
              <input type="radio" checked={entrega === 'domicilio'} onChange={() => setEntrega('domicilio')} />
              <span><b>Envío a domicilio</b><small>{plazo.texto}</small></span>
            </label>
            <label className={entrega === 'recogida' ? 'activo' : ''}>
              <input type="radio" checked={entrega === 'recogida'} onChange={() => setEntrega('recogida')} />
              <span><b>Recoger en Golf Ciudad Real</b><small>Gratis · te avisamos cuando esté listo</small></span>
            </label>
          </div>
          {entrega === 'domicilio' && (
            <div className="campos">
              <label className="ancho">Dirección *<input {...campo('direccion')} /></label>
              <label>Código postal *<input {...campo('cp')} /></label>
              <label>Ciudad *<input {...campo('ciudad')} /></label>
              <label>Provincia *<input {...campo('provincia')} /></label>
            </div>
          )}
          <label className="ancho">Notas para el pedido<textarea rows="2" {...campo('notas')} /></label>

          <h3>3. Pago</h3>
          <div className="opciones">
            <label className={pago === 'tarjeta' ? 'activo' : ''}>
              <input type="radio" checked={pago === 'tarjeta'} onChange={() => setPago('tarjeta')} />
              <span><b>Tarjeta</b><small>Visa, Mastercard · pasarela segura Redsys</small></span>
            </label>
            <label className={pago === 'bizum' ? 'activo' : ''}>
              <input type="radio" checked={pago === 'bizum'} onChange={() => setPago('bizum')} />
              <span><b>Bizum</b><small>Pagas desde la app de tu banco</small></span>
            </label>
          </div>
          <label className="check">
            <input type="checkbox" checked={acepto} onChange={(e) => setAcepto(e.target.checked)} />
            <span>
              He leído y acepto las <a href="/condiciones-de-compra" target="_blank" rel="noopener">condiciones de compra</a> y
              la <a href="/privacidad" target="_blank" rel="noopener">política de privacidad</a>
            </span>
          </label>
          {error && <p className="error">{error}</p>}
        </div>

        <aside className="resumen">
          <h3>Tu pedido</h3>
          {lineas.map((l) => (
            <div key={l.id + l.variante}>
              <span>{l.cantidad} × {l.producto.nombre}{l.variante && ` (${l.variante})`}</span>
              <span>{euros(l.cantidad * l.producto.precio)}</span>
            </div>
          ))}
          <div><span>Envío</span><span>{envio === 0 ? 'Gratis' : euros(envio)}</span></div>
          <div className="total"><span>Total</span><span>{euros(total)}</span></div>
          <button className="btn btn-ancho" type="submit" disabled={enviando}>{enviando ? 'Conectando con el banco…' : `Pagar ${euros(total)}`}</button>
          <p className="nota">Serás redirigido a la pasarela segura de Redsys.</p>
        </aside>
      </form>
    </div>
  );
}
