// Ajustes generales de la tienda. Cambia aquí los valores y se aplican en toda la web.
export const TIENDA = {
  nombre: 'Shop Golf',
  dominio: 'shopgolf.eu',
  email: 'info@shopgolf.es',
  telefono: '692 18 17 48',
  direccion: 'Golf Ciudad Real · Ctra. Nacional 401, Km 182 (Finca Valcansado) · 13005 Ciudad Real',
};

// Envíos
export const ENVIO = {
  coste: 9.95,          // € IVA incluido
  gratisDesde: 100,     // pedidos iguales o superiores no pagan envío
  recogidaEnClub: true, // opción de recoger gratis en el club
};

// Plazos de entrega
export const PLAZOS = {
  stock: { texto: 'Entrega en 24/48h', etiqueta: 'En stock', horasMax: 48 },
  pedido: { texto: 'Entrega en 72/120h', etiqueta: 'Bajo pedido', horasMax: 120 },
};

export const SECCIONES = [
  { id: 'palos', nombre: 'Palos' },
  { id: 'bolas', nombre: 'Bolas' },
  { id: 'guantes', nombre: 'Guantes' },
  { id: 'calzado', nombre: 'Calzado' },
  { id: 'ropa', nombre: 'Ropa' },
  { id: 'gorras', nombre: 'Gorras' },
  { id: 'gps', nombre: 'GPS y medidores' },
  { id: 'carros', nombre: 'Carros' },
  { id: 'bolsas', nombre: 'Bolsas' },
  { id: 'junior', nombre: 'Junior' },
  { id: 'entrenamiento', nombre: 'Entrenamiento' },
  { id: 'accesorios', nombre: 'Accesorios' },
  { id: 'taller', nombre: 'Grips y varillas' },
  { id: 'club', nombre: 'Ropa oficial del club' },
];

// WhatsApp de la tienda (botón flotante y enlaces)
export const WHATSAPP = {
  numero: '34692181748',
  mensaje: 'Hola, tengo una consulta sobre la tienda ShopGolf.',
};

// Marcas que solo se venden en la tienda física: sin precio ni compra online
export const MARCAS_SOLO_TIENDA = ['taylormade', 'ping'];
export const TEXTO_SOLO_TIENDA =
  'Solo venta en tienda física. Si necesita conocer precio, preguntar en el tlfno: 692181748 o por WhatsApp';

// Buscadores (SEO)
export const TITULO_WEB = 'ShopGolf · Tienda de golf en Ciudad Real';
export const URL_WEB = 'https://shopgolf.eu';
