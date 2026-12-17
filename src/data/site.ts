// Single source of truth for brand, prices, reels and copy.
// Brand: Veinte Studio (manual V2, 17-dic-2026). Logo markup lives in index.astro; files in public/marca.

export const brand = {
  name: 'Veinte Studio',
  short: 'veinte',
  tagline: 'Tu negocio merece ser visto.',
  taglineEn: 'Your business deserves to be seen.',
  // Digits only, with country code.
  whatsapp: '50587564277',
  year: 2027,
};

export const wa = (text: string) =>
  `https://wa.me/${brand.whatsapp}?text=${encodeURIComponent(text)}`;

export const waDefault = 'Hola, quiero cotizar un reel para mi negocio.';

export type Reel = {
  id: string;
  title: string;
  sector: string;
  seconds: number;
  temporary?: boolean;
};

// Adding a reel = drop <id>.mp4 and <id>.jpg in public/reels and add one entry here.

// Client reels go here (drop <id>.mp4 and <id>.jpg in public/reels). Empty until there are real ones.
export const reels: Reel[] = [];

// Style samples shown in the portfolio section while there are no client reels.
export const styles = [
  { img: 's1', title: 'Que se antoje', sector: 'Restaurantes', alt: 'Hamburguesa doble con queso derretido y vapor' },
  { img: 's2', title: 'Sin miedo al sillón', sector: 'Clínicas dentales', alt: 'Manos con guantes sosteniendo un alineador transparente' },
  { img: 's3', title: 'La casa que quieren ver', sector: 'Bienes raíces', alt: 'Casa moderna con piscina iluminada al atardecer' },
  { img: 's4', title: 'El producto, protagonista', sector: 'Tiendas y productos', alt: 'Frasco de cosmética rodeado de una corona de agua' },
  { img: 's5', title: 'El resultado, de un vistazo', sector: 'Belleza', alt: 'Melena castaña con ondas en un salón' },
  { img: 's6', title: 'El después que venden', sector: 'Cocinas y baños', alt: 'Cocina remodelada con isla de cuarzo iluminada' },
];

export const anatomy = [
  { at: 0, to: 1, label: 'Gancho', text: 'Una imagen que se entiende sin sonido. Aquí se decide si te ven.' },
  { at: 1, to: 6, label: 'Problema', text: 'Lo que tu cliente ya siente, mostrado, no explicado.' },
  { at: 6, to: 15, label: 'Solución', text: 'Tu producto o servicio resolviéndolo, con un avance cada 2 o 3 segundos.' },
  { at: 15, to: 20, label: 'Cierre', text: 'Tu logo exacto, la oferta y una sola acción: escribir o llamar.' },
];

export const includes = [
  { k: 'Guion y gancho', v: 'Tres aperturas distintas para el primer segundo. Tú eliges una antes de producir.' },
  { k: 'Imagen', v: 'Animación 3D de lo que vendes y tomas cinematográficas en 1080p.' },
  { k: 'Sonido', v: 'Voz profesional en español o inglés, música con licencia comercial y efectos sincronizados.' },
  { k: 'Formatos', v: 'Vertical 9:16, cuadrado 1:1 y horizontal 16:9, con subtítulos y portada.' },
  { k: 'Cambios', v: 'Dos rondas de ajustes incluidas.' },
  { k: 'Licencia', v: 'Uso en tus redes, tu sitio y tus anuncios pagados, sin límite de tiempo.' },
];

export const plans = [
  {
    id: 'esencial',
    name: 'Reel esencial',
    sub: 'Un reel de 20 segundos',
    price: 350,
    regular: 400,
    unit: '',
    features: ['3 ganchos a elegir', 'Voz, música y subtítulos', 'Formatos 9:16, 1:1 y 16:9', '2 rondas de cambios'],
    featured: false,
    wa: 'Hola, me interesa el Reel esencial de US$350.',
  },
  {
    id: 'cortes',
    name: 'Reel + cortes',
    sub: '20 segundos, más versiones de 15 y 6 segundos para anuncios',
    price: 480,
    regular: 550,
    unit: '',
    features: ['Todo lo del esencial', 'Corte de 15 s para pauta', 'Corte de 6 s'],
    featured: true,
    wa: 'Hola, me interesa el paquete Reel + cortes de US$480.',
  },
  {
    id: 'mensual',
    name: 'Pack mensual',
    sub: '4 reels de 20 segundos al mes',
    price: 1300,
    regular: null,
    unit: '/ mes',
    features: ['US$325 por reel', 'Calendario de temas', 'Prioridad de entrega'],
    featured: false,
    wa: 'Hola, me interesa el Pack mensual de 4 reels.',
  },
];

export const extras = [
  ['Reel de hasta 15 segundos', 'US$280'],
  ['Reel de 30 segundos', 'US$520'],
  ['Versión en otro idioma (voz y subtítulos)', 'US$120'],
  ['Ronda de cambios adicional', 'US$90'],
  ['Entrega urgente en 24 horas, con los materiales ya entregados', '+30 %'],
];

export const steps = [
  { day: 'Antes', title: 'Nos escribes', text: 'Nos cuentas qué vendes y a quién. Aceptas la propuesta, pagas el 50 % y nos envías tu logo y tus fotos.' },
  { day: 'Día 1', title: 'Guion y 3 ganchos', text: 'Recibes tres aperturas con su primer cuadro. Eliges una; el plazo corre desde tu aprobación.' },
  { day: 'Días 1–3', title: 'Producción', text: 'Imagen, voz, música y montaje.' },
  { day: 'Día 3', title: 'Primera versión', text: 'Ves el reel y pides cambios.' },
  { day: 'Días 4–5', title: 'Entrega final', text: 'Archivos finales y pago del 50 % restante.' },
];

export const faq = [
  ['¿Tengo que grabar algo?', 'No. Solo necesitamos tu logo, tus colores y fotos de tu producto o de tu trabajo. Si tienes videos propios, también los podemos usar.'],
  ['¿Usan inteligencia artificial?', 'Sí. Algunas imágenes, tomas y voces se crean con inteligencia artificial y se combinan con animación 3D y edición. Al publicar, recomendamos marcar el contenido como generado con inteligencia artificial donde la plataforma lo pida.'],
  ['¿Puedo usar el reel en anuncios pagados?', 'Sí. La licencia cubre tus redes, tu sitio web y tus anuncios pagados, sin límite de tiempo.'],
  ['¿Garantizan vistas o ventas?', 'No. Trabajamos para que el reel retenga desde el primer segundo, pero el alcance depende de cada plataforma y de lo que inviertas en anuncios.'],
  ['¿Cómo se paga?', 'Por PayPal: 50 % al aprobar la propuesta y 50 % al recibir el reel final.'],
  ['¿Qué no hacen?', 'No inventamos testimonios ni usamos datos de pacientes o clientes reales. Tampoco incluimos promesas médicas, legales o de resultados que tu negocio no pueda respaldar.'],
];

export const nav = [
  { href: '#portafolio', label: 'Portafolio', img: 's1' },
  { href: '#rubros', label: 'Para quién', img: 's2' },
  { href: '#anatomia', label: 'Método', img: 's4' },
  { href: '#precios', label: 'Precios', img: 's3' },
  { href: '#proceso', label: 'Proceso', img: 's6' },
  { href: '#preguntas', label: 'Preguntas', img: 's7' },
];

// Each row opens WhatsApp with the sector already written.
export const sectors = [
  { name: 'Restaurantes', idea: 'El plato que se antoja antes de leer el nombre.', img: 's1' },
  { name: 'Clínicas dentales', idea: 'El tratamiento explicado sin miedo.', img: 's2' },
  { name: 'Bienes raíces', idea: 'La casa contada como una historia de veinte segundos.', img: 's3' },
  { name: 'Tiendas y productos', idea: 'Tu producto como protagonista.', img: 's4' },
  { name: 'Belleza y bienestar', idea: 'La transformación, de un vistazo.', img: 's5' },
  { name: 'Cocinas y baños', idea: 'El antes y el después en tres segundos.', img: 's6' },
  { name: 'Techos e impuestos', idea: 'El problema resuelto ante la cámara.', img: 's3' },
  { name: 'Tu negocio', idea: 'Cuéntanos qué vendes y te proponemos tres ganchos.', img: 's7' },
];

export const why = [
  { k: 'El primer segundo', v: 'Diseñamos el gancho antes que el resto. Si no detiene el dedo, lo demás no existe.' },
  { k: 'Una historia, no un catálogo', v: 'Problema, solución y un motivo para escribirte hoy, en ese orden.' },
  { k: 'Lo ves antes de pagar el resto', v: 'Guion aprobado, dos rondas de cambios y tres formatos listos para publicar.' },
];
