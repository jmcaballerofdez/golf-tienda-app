import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useCarrito } from '../context/Carrito';
import { TIENDA } from '../config';

// Página a la que vuelve el cliente desde Redsys: /?pedido=XXXX&resultado=ok|ko
export default function Resultado({ pedido, ok }) {
  const { vaciar } = useCarrito();
  useEffect(() => {
    if (ok) vaciar();
    // Limpia la dirección para que al recargar no se repita el mensaje
    window.history.replaceState(null, '', window.location.pathname + '#/');
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div className="contenedor bloque centrado resultado">
      {ok ? (
        <>
          <div className="resultado-icono ok">✓</div>
          <h1 className="titulo-bloque">¡Gracias! Pedido recibido</h1>
          <p>Tu número de pedido es <b>{pedido}</b>.</p>
          <p className="nota">Te enviaremos un email con el resumen y te avisaremos cuando salga hacia tu casa.</p>
        </>
      ) : (
        <>
          <div className="resultado-icono ko">!</div>
          <h1 className="titulo-bloque">El pago no se ha completado</h1>
          <p>No se ha hecho ningún cargo. Tu carrito sigue guardado para que lo intentes de nuevo.</p>
          <p className="nota">Si el problema continúa, escríbenos a {TIENDA.email} indicando el pedido {pedido}.</p>
        </>
      )}
      <div className="portada-botones">
        {!ok && <Link to="/pedido" className="btn">Volver a intentarlo</Link>}
        <Link to="/" className="btn btn-linea">Seguir comprando</Link>
      </div>
    </div>
  );
}
