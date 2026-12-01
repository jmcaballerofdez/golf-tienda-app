import { useState } from 'react';

// Fase 1: solo diseño. En la fase 3 se conecta a Firebase Auth y se envía el email de bienvenida.
export default function Cuenta() {
  const [modo, setModo] = useState('entrar');
  const [enviado, setEnviado] = useState(false);
  return (
    <div className="contenedor bloque cuenta">
      <div className="pestañas">
        <button className={modo === 'entrar' ? 'activo' : ''} onClick={() => { setModo('entrar'); setEnviado(false); }}>Entrar</button>
        <button className={modo === 'registro' ? 'activo' : ''} onClick={() => { setModo('registro'); setEnviado(false); }}>Crear cuenta</button>
      </div>
      {enviado ? (
        <p className="nota">Vista previa: aquí se crearía la cuenta y recibirías el email de bienvenida (se conecta en la fase 3).</p>
      ) : (
        <form className="formulario" onSubmit={(e) => { e.preventDefault(); setEnviado(true); }}>
          {modo === 'registro' && <label>Nombre y apellidos<input required /></label>}
          <label>Email<input type="email" required /></label>
          <label>Contraseña<input type="password" required minLength={6} /></label>
          <button className="btn btn-ancho">{modo === 'entrar' ? 'Entrar' : 'Crear cuenta'}</button>
          {modo === 'entrar' && <a className="nota">¿Has olvidado la contraseña?</a>}
        </form>
      )}
    </div>
  );
}
