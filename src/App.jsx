import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import { CarritoProvider } from './context/Carrito';
import { CatalogoProvider } from './data/catalogo';
import { Cabecera, Pie, WhatsAppFlotante } from './components/Comunes';
import Inicio from './pages/Inicio';
import Catalogo from './pages/Catalogo';
import Producto from './pages/Producto';
import Carrito from './pages/Carrito';
import Pedido from './pages/Pedido';
import Cuenta from './pages/Cuenta';
import Resultado from './pages/Resultado';
import Legal from './pages/Legal';

// Vuelta desde Redsys: /?pedido=XXXX&resultado=ok|ko
const vuelta = new URLSearchParams(window.location.search);
const PEDIDO = vuelta.get('pedido');
const PAGO_OK = vuelta.get('resultado') === 'ok';

function SubirArriba() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return null;
}

export default function App() {
  return (
    <CatalogoProvider>
    <CarritoProvider>
      <BrowserRouter>
        <SubirArriba />
        <Cabecera />
        <main>
          {PEDIDO ? <Resultado pedido={PEDIDO} ok={PAGO_OK} /> : (
          <Routes>
            <Route path="/" element={<Inicio />} />
            <Route path="/catalogo" element={<Catalogo />} />
            <Route path="/seccion/:seccion" element={<Catalogo />} />
            <Route path="/producto/:id" element={<Producto />} />
            <Route path="/carrito" element={<Carrito />} />
            <Route path="/pedido" element={<Pedido />} />
            <Route path="/cuenta" element={<Cuenta />} />
            <Route path="/aviso-legal" element={<Legal />} />
            <Route path="/condiciones-de-compra" element={<Legal />} />
            <Route path="/envios" element={<Legal />} />
            <Route path="/devoluciones" element={<Legal />} />
            <Route path="/privacidad" element={<Legal />} />
            <Route path="*" element={<Inicio />} />
          </Routes>
          )}
        </main>
        <Pie />
        <WhatsAppFlotante />
      </BrowserRouter>
    </CarritoProvider>
    </CatalogoProvider>
  );
}
