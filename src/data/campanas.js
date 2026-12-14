// CAMPAÑAS DEL CARRUSEL DE PORTADA
// Cada campaña se muestra sola entre sus fechas "desde" y "hasta" (formato MM-DD, se repite cada año).
// Si "desde" es mayor que "hasta" (ej. 12-01 a 01-06) la campaña cruza el cambio de año.
// "siempre: true" = se muestra todo el año (de relleno, al final del carrusel).
// tema: 'noche' | 'rojo' | 'oro' | 'verde' | 'cian' | 'violeta'
// dibujo: 'regalo' | 'rayo' | 'sol' | 'flor' | 'corbata' | 'bola' | 'etiqueta'
// destacado = palabra del título que sale resaltada; sello = pegatina redonda [línea pequeña, línea grande].
export const CAMPANAS = [
  { id: 'rebajas', destacado: '-40%', sello: ['Rebajas', '-40%'], desde: '01-07', hasta: '02-28', tema: 'rojo', dibujo: 'etiqueta',
    antetitulo: 'Rebajas de invierno', titulo: 'Hasta -40% en golf', texto: 'Palos, ropa y calzado de temporada con descuentos de verdad.',
    boton: 'Ver rebajas', enlace: '/catalogo?ofertas=1' },
  { id: 'padre', destacado: 'juega', sello: ['Marzo', '19'], desde: '03-01', hasta: '03-19', tema: 'noche', dibujo: 'corbata',
    antetitulo: 'Día del Padre · 19 de marzo', titulo: 'Para un padre que juega', texto: 'Ideas de regalo para todos los bolsillos. Envío en 24/48h.',
    boton: 'Ideas de regalo', enlace: '/catalogo?stock=1' },
  { id: 'primavera', destacado: 'temporada', desde: '03-20', hasta: '05-31', tema: 'verde', dibujo: 'flor',
    antetitulo: 'Vuelta al campo', titulo: 'Empieza la temporada', texto: 'Renueva bolas, guantes y calzado para la primavera.',
    boton: 'Preparar la bolsa', enlace: '/catalogo?seccion=bolas' },
  { id: 'verano', destacado: 'fresco', sello: ['Protección', 'UV'], desde: '06-01', hasta: '08-31', tema: 'cian', dibujo: 'sol',
    antetitulo: 'Golf de verano', titulo: 'Juega fresco', texto: 'Polos técnicos, gorras y protección UV para las horas de calor.',
    boton: 'Ver ropa de verano', enlace: '/catalogo?seccion=ropa' },
  { id: 'otono', destacado: 'Novedades', desde: '09-01', hasta: '11-19', tema: 'oro', dibujo: 'bola',
    antetitulo: 'Otoño en el campo', titulo: 'Novedades de temporada', texto: 'Llegan los nuevos modelos de las primeras marcas.',
    boton: 'Ver novedades', enlace: '/catalogo?novedades=1' },
  { id: 'black-friday', destacado: '-50%', sello: ['Black', 'Friday'], desde: '11-20', hasta: '11-30', tema: 'noche', dibujo: 'rayo',
    antetitulo: 'Black Friday', titulo: 'Hasta -50%', texto: 'Productos seleccionados de primeras marcas. Solo esta semana.',
    boton: 'Ver ofertas', enlace: '/catalogo?ofertas=1' },
  { id: 'navidad', destacado: 'Navidad', sello: ['Pide antes del', '20 dic'], desde: '12-01', hasta: '01-06', tema: 'rojo', dibujo: 'regalo',
    antetitulo: 'Navidad y Reyes', titulo: 'Regala golf esta Navidad', texto: 'Pide antes del 20 de diciembre y llega a tiempo. Recogida gratis en el club.',
    boton: 'Ideas de regalo', enlace: '/catalogo?stock=1' },

  // Siempre visibles
  { id: 'envio', destacado: '24/48h', sello: ['Gratis desde', '100 €'], siempre: true, tema: 'violeta', dibujo: 'rayo',
    antetitulo: 'Envíos rápidos', titulo: 'En stock = 24/48h', texto: 'Todo lo que ves en stock sale de nuestra tienda física. Envío gratis desde 100 €.',
    boton: 'Ver lo que hay en stock', enlace: '/catalogo?stock=1' },
  { id: 'ofertas', destacado: 'todo el año', siempre: true, tema: 'oro', dibujo: 'etiqueta',
    antetitulo: 'Outlet y ofertas', titulo: 'Precios rebajados todo el año', texto: 'Liquidamos modelos anteriores con descuentos permanentes.',
    boton: 'Ver ofertas', enlace: '/catalogo?ofertas=1' },
];

function mmdd(fecha) {
  return String(fecha.getMonth() + 1).padStart(2, '0') + '-' + String(fecha.getDate()).padStart(2, '0');
}

export function campanasActivas(fecha = new Date()) {
  const hoy = mmdd(fecha);
  const temporada = CAMPANAS.filter((c) => {
    if (c.siempre) return false;
    return c.desde <= c.hasta ? hoy >= c.desde && hoy <= c.hasta : hoy >= c.desde || hoy <= c.hasta;
  });
  return [...temporada, ...CAMPANAS.filter((c) => c.siempre)];
}
