// Páginas legales: aviso legal, condiciones de compra, envíos, devoluciones y privacidad
import { Link, useLocation } from 'react-router-dom';
import { TIENDA, ENVIO, PLAZOS } from '../config';
import { useSeo } from '../utils/seo';

// Datos del titular de la tienda
const TITULAR = {
  nombre: 'José Manuel Caballero Fernández',
  nif: '75096334T',
  domicilio: 'Carretera Nacional 401, Km 182 (Finca Valcansado), 13005 Ciudad Real, España',
};
const ACTUALIZADO = '3 de diciembre de 2026';
const eur = (n) => n.toFixed(2).replace('.', ',') + ' €';

export const PAGINAS_LEGALES = [
  { ruta: '/aviso-legal', titulo: 'Aviso legal' },
  { ruta: '/condiciones-de-compra', titulo: 'Condiciones de compra' },
  { ruta: '/envios', titulo: 'Envíos y plazos' },
  { ruta: '/devoluciones', titulo: 'Devoluciones y desistimiento' },
  { ruta: '/privacidad', titulo: 'Privacidad y cookies' },
];

const Contacto = () => (
  <>por email a <a href={`mailto:${TIENDA.email}`}>{TIENDA.email}</a>, por teléfono o WhatsApp al {TIENDA.telefono}, o en persona en la tienda</>
);

function AvisoLegal() {
  return (
    <>
      <p>En cumplimiento del artículo 10 de la Ley 34/2002, de Servicios de la Sociedad de la Información y de Comercio Electrónico (LSSI-CE), se informa de los datos del titular de este sitio web:</p>
      <ul>
        <li><b>Titular:</b> {TITULAR.nombre} (comercio con el nombre {TIENDA.nombre})</li>
        <li><b>NIF:</b> {TITULAR.nif}</li>
        <li><b>Domicilio y tienda física:</b> {TITULAR.domicilio}</li>
        <li><b>Email:</b> <a href={`mailto:${TIENDA.email}`}>{TIENDA.email}</a></li>
        <li><b>Teléfono y WhatsApp:</b> {TIENDA.telefono}</li>
        <li><b>Sitio web:</b> {TIENDA.dominio}</li>
      </ul>
      <h2>Uso del sitio web</h2>
      <p>El acceso a esta web es libre y gratuito. Quien la usa se compromete a hacerlo de forma lícita y a no dañar su funcionamiento. Los textos, el diseño y las fotografías propias de la tienda pertenecen a su titular; las marcas y fotografías de producto pertenecen a sus respectivos fabricantes y se muestran solo para identificar los artículos a la venta.</p>
      <h2>Responsabilidad</h2>
      <p>Cuidamos que la información de productos, precios y stock sea correcta y se actualiza de forma automática con la tienda física. Si detectas un error, avísanos <Contacto /> y lo corregiremos.</p>
      <h2>Legislación aplicable</h2>
      <p>Este sitio se rige por la legislación española.</p>
    </>
  );
}

function Condiciones() {
  return (
    <>
      <p>
        Estas condiciones regulan las compras realizadas en {TIENDA.dominio}. El vendedor es {TITULAR.nombre}, NIF {TITULAR.nif}, con domicilio en {TITULAR.domicilio} (ver{' '}
        <Link to="/aviso-legal">aviso legal</Link>). Al marcar la casilla de aceptación y realizar el pago, el cliente acepta estas condiciones.
      </p>
      <h2>1. Productos y precios</h2>
      <p>Todos los precios están en euros e incluyen el IVA. Los gastos de envío se muestran por separado antes de pagar. El stock que ves en la web es el de nuestra tienda física y se actualiza de forma automática. Si un artículo se agotara justo al hacer tu pedido, te avisaremos y podrás esperar a que llegue o recibir la devolución completa del importe.</p>
      <h2>2. Cómo comprar</h2>
      <ol>
        <li>Añade los productos al carrito y pulsa «Tramitar pedido».</li>
        <li>Indica tus datos y si prefieres envío a domicilio o recogida en el club.</li>
        <li>Acepta estas condiciones y paga con tarjeta o Bizum en la pasarela segura de Redsys.</li>
        <li>Recibirás un email de confirmación con el número de pedido. Ese email es la confirmación del contrato.</li>
      </ol>
      <h2>3. Formas de pago</h2>
      <p>Tarjeta de crédito o débito y Bizum, a través de Redsys, la pasarela de pago de los bancos españoles. No vemos ni guardamos los datos de tu tarjeta. El cargo se hace en el momento de la compra.</p>
      <h2>4. Envío y entrega</h2>
      <p>
        Envío a toda España peninsular por {eur(ENVIO.coste)}, gratis en pedidos desde {eur(ENVIO.gratisDesde)}. Recogida gratuita en Golf Ciudad Real. Plazos y detalles en{' '}
        <Link to="/envios">Envíos y plazos</Link>.
      </p>
      <h2>5. Derecho de desistimiento</h2>
      <p>
        Tienes 14 días naturales desde que recibes el pedido para devolverlo sin dar explicaciones. Cómo hacerlo, en{' '}
        <Link to="/devoluciones">Devoluciones y desistimiento</Link>.
      </p>
      <h2>6. Garantía</h2>
      <p>Todos los productos son nuevos y tienen la garantía legal de 3 años por falta de conformidad, según el Real Decreto Legislativo 1/2007. Si un artículo llega defectuoso o falla dentro de ese plazo, contáctanos <Contacto /> y lo repararemos, cambiaremos o devolveremos su importe, sin coste para ti.</p>
      <h2>7. Atención al cliente y reclamaciones</h2>
      <p>Para cualquier duda o reclamación, contacta <Contacto />. Responderemos en un máximo de 48 horas laborables. Tienes a tu disposición hojas de reclamaciones oficiales en la tienda física.</p>
      <h2>8. Ley aplicable</h2>
      <p>Estas condiciones se rigen por la ley española. Si eres consumidor, para cualquier conflicto serán competentes los juzgados de tu domicilio.</p>
    </>
  );
}

function Envios() {
  return (
    <>
      <table className="tabla-legal">
        <thead>
          <tr><th>Opción</th><th>Coste</th><th>Plazo</th></tr>
        </thead>
        <tbody>
          <tr>
            <td>Envío a domicilio, artículos en stock</td>
            <td>{eur(ENVIO.coste)} · gratis desde {eur(ENVIO.gratisDesde)}</td>
            <td>{PLAZOS.stock.texto.replace('Entrega en ', '')}</td>
          </tr>
          <tr>
            <td>Envío a domicilio, artículos bajo pedido</td>
            <td>{eur(ENVIO.coste)} · gratis desde {eur(ENVIO.gratisDesde)}</td>
            <td>{PLAZOS.pedido.texto.replace('Entrega en ', '')}</td>
          </tr>
          <tr>
            <td>Recogida en Golf Ciudad Real</td>
            <td>Gratis</td>
            <td>Te avisamos por email cuando esté listo</td>
          </tr>
        </tbody>
      </table>
      <p>Los plazos son en días laborables desde la confirmación del pago. Enviamos a toda España peninsular; para Baleares, Canarias, Ceuta y Melilla, contáctanos antes de comprar.</p>
      <p>Cuando tu pedido salga de la tienda recibirás un email con la empresa de transporte y el número de seguimiento. Si el paquete llega dañado, anótalo al transportista y avísanos en 24 horas.</p>
      <p><b>Recogida en el club:</b> {TITULAR.domicilio}, en horario de tienda. Trae tu número de pedido.</p>
    </>
  );
}

function Devoluciones() {
  return (
    <>
      <h2>Derecho de desistimiento: 14 días</h2>
      <p>Puedes devolver tu compra sin dar ninguna explicación en un plazo de 14 días naturales desde el día en que tú (o la persona que indiques) recibes el producto. Basta con comunicárnoslo <Contacto /> antes de que termine el plazo; puedes usar el formulario de abajo, aunque no es obligatorio.</p>
      <h2>Cómo devolverlo</h2>
      <ol>
        <li>Avísanos indicando tu número de pedido y qué artículos devuelves.</li>
        <li>Envíanos el producto o tráelo a la tienda en un plazo máximo de 14 días naturales desde tu aviso. Si lo envías, el coste del envío de vuelta corre de tu cuenta, salvo que el artículo sea defectuoso o no sea el que pediste.</li>
        <li>Te devolveremos el importe, incluidos los gastos de envío iniciales (hasta el coste del envío estándar), en un máximo de 14 días naturales desde tu aviso, por el mismo medio de pago que usaste. Podemos esperar a recibir el producto antes de hacer la devolución.</li>
      </ol>
      <p>Puedes manipular el producto lo justo para comprobarlo, como en una tienda. Si se ha usado más allá de eso (por ejemplo, palos jugados en el campo o guantes usados), podremos descontar la pérdida de valor.</p>
      <h2>Excepciones</h2>
      <p>No se puede desistir de artículos hechos a medida o personalizados a petición del cliente, como palos montados o ajustados con varillas, grips o medidas que tú has elegido en nuestro taller (artículo 103 del Real Decreto Legislativo 1/2007).</p>
      <h2>Productos defectuosos</h2>
      <p>
        Si un artículo llega defectuoso o dañado, no es una devolución por desistimiento sino garantía: nos hacemos cargo de todos los gastos. Ver punto 6 de las{' '}
        <Link to="/condiciones-de-compra">condiciones de compra</Link>.
      </p>
      <h2>Formulario de desistimiento</h2>
      <div className="formulario-legal">
        <p>A la atención de: {TITULAR.nombre} ({TIENDA.nombre}), {TITULAR.domicilio}, {TIENDA.email}</p>
        <p>Por la presente le comunico que desisto de mi contrato de venta del siguiente bien:</p>
        <p>— Número de pedido y artículo(s):</p>
        <p>— Pedido el / recibido el:</p>
        <p>— Nombre del consumidor:</p>
        <p>— Domicilio del consumidor:</p>
        <p>— Firma (solo si se envía en papel) y fecha:</p>
      </div>
    </>
  );
}

function Privacidad() {
  return (
    <>
      <h2>Responsable del tratamiento</h2>
      <p>{TITULAR.nombre}, NIF {TITULAR.nif}, {TITULAR.domicilio}. Contacto: <a href={`mailto:${TIENDA.email}`}>{TIENDA.email}</a>.</p>
      <h2>Qué datos tratamos y para qué</h2>
      <ul>
        <li><b>Datos de tu pedido</b> (nombre, email, teléfono, dirección de entrega y lo que compras): para gestionar el pedido, el envío, el cobro, la factura y la atención posventa. Base legal: el contrato de compraventa y las obligaciones fiscales.</li>
        <li><b>Consultas por WhatsApp, email o teléfono:</b> para responderte. Base legal: tu solicitud.</li>
        <li><b>Email tras la entrega:</b> te pediremos una única vez tu opinión sobre el pedido. Base legal: interés legítimo; si no quieres recibirlo, dínoslo.</li>
      </ul>
      <p>No usamos tus datos para publicidad ni los vendemos a nadie.</p>
      <h2>Quién más accede a tus datos</h2>
      <ul>
        <li><b>Redsys y el banco</b>, para procesar el pago. Nunca recibimos los datos de tu tarjeta.</li>
        <li><b>La empresa de transporte</b>, solo los datos necesarios para la entrega.</li>
        <li><b>Google (Firebase)</b>, que aloja la base de datos de la tienda, y nuestro proveedor de correo, como encargados del tratamiento. Google puede tratar datos fuera de la UE con las garantías del Marco de Privacidad de Datos UE-EE. UU.</li>
        <li><b>Nuestra gestoría</b> y la Administración Tributaria, por obligación legal.</li>
      </ul>
      <h2>Cuánto tiempo los guardamos</h2>
      <p>Los datos de los pedidos, durante los plazos que exige la ley fiscal y mercantil (en general, 6 años). Las consultas, el tiempo necesario para atenderlas.</p>
      <h2>Tus derechos</h2>
      <p>
        Puedes pedir acceso, rectificación, supresión, oposición, limitación y portabilidad de tus datos escribiendo a{' '}
        <a href={`mailto:${TIENDA.email}`}>{TIENDA.email}</a>. Si crees que no hemos atendido bien tu solicitud, puedes reclamar ante la Agencia Española de Protección de Datos (aepd.es).
      </p>
      <h2>Cookies y almacenamiento</h2>
      <p>Esta web no usa cookies de publicidad ni de analítica. Solo guarda en tu navegador el contenido de tu carrito, algo técnico y necesario para que funcione la compra, que no requiere consentimiento. Las tipografías se cargan desde los servidores de Google Fonts, que reciben la dirección IP de tu dispositivo para servirlas.</p>
    </>
  );
}

const CONTENIDO = {
  '/aviso-legal': AvisoLegal,
  '/condiciones-de-compra': Condiciones,
  '/envios': Envios,
  '/devoluciones': Devoluciones,
  '/privacidad': Privacidad,
};

export default function Legal() {
  const { pathname } = useLocation();
  const pagina = PAGINAS_LEGALES.find((p) => p.ruta === pathname) || PAGINAS_LEGALES[0];
  const Texto = CONTENIDO[pagina.ruta];
  useSeo({ titulo: pagina.titulo, descripcion: `${pagina.titulo} de ${TIENDA.nombre}, tienda de golf en Ciudad Real.`, ruta: pagina.ruta });
  return (
    <div className="contenedor bloque legal">
      <nav className="legal-menu" aria-label="Información legal">
        {PAGINAS_LEGALES.map((p) => (
          <Link key={p.ruta} to={p.ruta} className={p.ruta === pagina.ruta ? 'activo' : ''}>{p.titulo}</Link>
        ))}
      </nav>
      <article className="legal-texto">
        <h1>{pagina.titulo}</h1>
        <p className="legal-fecha">Última actualización: {ACTUALIZADO}</p>
        <Texto />
      </article>
    </div>
  );
}
