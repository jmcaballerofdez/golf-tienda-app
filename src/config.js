// Ajustes generales de la tienda. Cambia aquí los valores y se aplican en toda la web.
// true = pagos de prueba (sin dinero real) y franja naranja arriba. Poner false al pasar a real.
export const MODO_PRUEBAS = true;

export const TIENDA = {
  nombre: 'Shop Golf',
  dominio: 'shopgolf.es',
  email: 'info@shopgolf.es',
  telefono: '',
  direccion: 'Golf Ciudad Real · Ciudad Real',
};

// Envíos (provisional: confirmar importes con José)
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
