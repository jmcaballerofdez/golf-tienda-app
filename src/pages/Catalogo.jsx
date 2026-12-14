import { useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { useCatalogo } from '../data/catalogo';
import { SECCIONES } from '../config';
import { TarjetaProducto } from '../components/Comunes';
import { descuento, rutaSeccion } from '../utils/tienda';
import { useSeo } from '../utils/seo';

export default function Catalogo() {
  const { productos: PRODUCTOS } = useCatalogo();
  const [params, setParams] = useSearchParams();
  const { seccion: seccionRuta } = useParams(); // /seccion/:seccion
  const ir = useNavigate();
  const seccion = seccionRuta || params.get('seccion') || '';
  const marca = params.get('marca') || '';
  const soloStock = params.get('stock') === '1';
  const orden = params.get('orden') || 'relevancia';
  const q = (params.get('q') || '').toLowerCase();
  const soloOfertas = params.get('ofertas') === '1';
  const soloNovedades = params.get('novedades') === '1';

  const fijar = (clave, valor) => {
    const p = new URLSearchParams(params);
    if (clave === 'seccion') {
      // Las secciones tienen dirección propia: /seccion/bolas
      p.delete('seccion');
      const resto = p.toString() ? `?${p}` : '';
      ir((valor ? rutaSeccion(valor) : '/catalogo') + resto);
      return;
    }
    if (valor) p.set(clave, valor); else p.delete(clave);
    setParams(p);
  };

  const marcas = [...new Set(PRODUCTOS.map((p) => p.marca))].sort();

  let lista = PRODUCTOS.filter(
    (p) =>
      (!seccion || p.seccion === seccion) &&
      (!marca || p.marca === marca) &&
      (!soloStock || p.stock > 0) &&
      (!soloOfertas || descuento(p) > 0) &&
      (!soloNovedades || p.nuevo) &&
      (!q || `${p.nombre} ${p.marca}`.toLowerCase().includes(q))
  );
  if (orden === 'precio-asc') lista = [...lista].sort((a, b) => (a.precio ?? 1e9) - (b.precio ?? 1e9));
  if (orden === 'precio-desc') lista = [...lista].sort((a, b) => (b.precio ?? -1) - (a.precio ?? -1));
  if (orden === 'descuento') lista = [...lista].sort((a, b) => descuento(b) - descuento(a));
  if (orden === 'relevancia') lista = [...lista].sort((a, b) => (b.stock > 0) - (a.stock > 0));

  const titulo = SECCIONES.find((s) => s.id === seccion)?.nombre || (soloOfertas ? 'Ofertas' : soloNovedades ? 'Novedades' : 'Catálogo');
  const conFiltros = !!(marca || soloStock || q || soloOfertas || soloNovedades || params.get('orden') || params.get('seccion'));
  useSeo({
    titulo: seccion ? `${titulo} de golf` : titulo,
    descripcion: seccion
      ? `${titulo} de golf en ShopGolf, tienda en Ciudad Real. Stock real de nuestra tienda física, envío 24/48h y recogida gratis en el club.`
      : 'Catálogo completo de ShopGolf: palos, bolas, guantes, calzado, ropa y accesorios de golf. Tienda física en Ciudad Real.',
    ruta: seccion ? rutaSeccion(seccion) : '/catalogo',
    noIndexar: conFiltros,
  });

  return (
    <div className="contenedor bloque catalogo">
      <aside className="filtros">
        <input
          className="buscador"
          placeholder="Buscar producto o marca"
          value={params.get('q') || ''}
          onChange={(e) => fijar('q', e.target.value)}
        />
        <h4>Sección</h4>
        <button className={!seccion ? 'activo' : ''} onClick={() => fijar('seccion', '')}>Todas</button>
        {SECCIONES.map((s) => (
          <button key={s.id} className={seccion === s.id ? 'activo' : ''} onClick={() => fijar('seccion', s.id)}>
            {s.nombre}
          </button>
        ))}
        <h4>Marca</h4>
        <select value={marca} onChange={(e) => fijar('marca', e.target.value)}>
          <option value="">Todas las marcas</option>
          {marcas.map((m) => <option key={m}>{m}</option>)}
        </select>
        <label className="check">
          <input type="checkbox" checked={soloStock} onChange={(e) => fijar('stock', e.target.checked ? '1' : '')} />
          Solo en stock (24/48h)
        </label>
        <label className="check">
          <input type="checkbox" checked={soloOfertas} onChange={(e) => fijar('ofertas', e.target.checked ? '1' : '')} />
          Solo ofertas
        </label>
        <label className="check">
          <input type="checkbox" checked={soloNovedades} onChange={(e) => fijar('novedades', e.target.checked ? '1' : '')} />
          Solo novedades
        </label>
      </aside>

      <section>
        <div className="titulo-fila">
          <h1 className="titulo-bloque">{titulo} <small>{lista.length} artículos</small></h1>
          <select value={orden} onChange={(e) => fijar('orden', e.target.value)}>
            <option value="relevancia">Primero en stock</option>
            <option value="precio-asc">Precio: menor a mayor</option>
            <option value="precio-desc">Precio: mayor a menor</option>
            <option value="descuento">Mayor descuento</option>
          </select>
        </div>
        {lista.length === 0 ? (
          <p className="vacio">No hay artículos con estos filtros.</p>
        ) : (
          <div className="rejilla">{lista.map((p) => <TarjetaProducto key={p.id} p={p} />)}</div>
        )}
      </section>
    </div>
  );
}
