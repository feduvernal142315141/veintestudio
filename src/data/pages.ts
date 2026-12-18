// Topic pages: one per sector and per search intent, in Spanish and English.
// Every fact here (prices, timings, licence) must match src/data/site.ts.

export type Block = { h: string; p?: string[]; list?: string[] };
export type Loc = {
  slug: string;
  nav: string;
  title: string;
  desc: string;
  eyebrow: string;
  h1: string;
  lead: string;
  blocks: Block[];
  faq: [string, string][];
  wa: string;
};
export type Topic = { key: string; kind: 'sector' | 'guide'; reel?: string; img: string; alt: { es: string; en: string }; es: Loc; en: Loc };

export const topics: Topic[] = [
  {
    key: 'restaurantes',
    kind: 'sector',
    reel: 'brasa-norte',
    img: 's1',
    alt: { es: 'Reel de muestra para una parrilla', en: 'Sample reel for a grill restaurant' },
    es: {
      slug: 'reels-para-restaurantes',
      nav: 'Reels para restaurantes',
      title: 'Reels para restaurantes desde US$280 · Veinte Studio',
      desc: 'El reel publicitario de tu restaurante, sin que tengas que grabar: el plato, la oferta y cómo reservar en 15 a 30 segundos. Desde US$280, en 3 a 5 días hábiles.',
      eyebrow: 'Reels para restaurantes',
      h1: 'Reels para restaurantes que <em>dan hambre.</em>',
      lead: 'Veinte Studio hace reels publicitarios de 15 a 30 segundos para restaurantes, cafeterías, parrillas y negocios de comida. Tú envías tu logo y fotos de tus platos; nosotros entregamos el video listo para Instagram, Facebook y TikTok.',
      blocks: [
        {
          h: 'Qué muestra un buen reel de restaurante',
          p: ['En comida, la decisión se toma con los ojos. Por eso el primer segundo es el plato en su mejor momento: el corte, el queso que se estira, el vapor. Después viene la razón para ir hoy.'],
          list: ['Gancho: el plato en movimiento, que se entiende sin sonido.', 'Oferta: un combo, un precio o un día concreto, mostrado como un sello.', 'Cierre: tu logo, tu horario y un solo botón, reservar o escribir por WhatsApp.'],
        },
        {
          h: 'No tienes que cerrar el local para grabar',
          p: ['Trabajamos con las fotos de tus platos y tu logo. Las tomas se producen en el estudio con animación 3D e inteligencia artificial, y se montan con voz profesional, música con licencia y subtítulos.', 'Si ya tienes videos de tu cocina o de tu salón, también los podemos usar.'],
        },
        {
          h: 'Para qué sirve',
          list: ['Anunciar un plato nuevo, un combo o un menú de temporada.', 'Promocionar días flojos de la semana.', 'Presentar el restaurante en anuncios pagados a personas que viven cerca.', 'Tener una pieza fija en el perfil que explique qué vendes en 20 segundos.'],
        },
      ],
      faq: [
        ['¿Cuánto cuesta un reel para un restaurante?', 'Un reel de hasta 15 segundos cuesta US$280 y uno de 20 segundos cuesta US$350. El paquete con cortes de 15 y 6 segundos para anuncios cuesta US$480.'],
        ['¿Tengo que grabar mis platos en video?', 'No. Con fotos de tus platos y tu logo es suficiente. Si tienes videos propios, los aprovechamos.'],
        ['¿En cuánto tiempo lo entregan?', 'Entre 3 y 5 días hábiles desde que apruebas el guion y entregas tus materiales. Hay entrega urgente en 24 horas con un recargo del 30 %.'],
        ['¿Puedo usar el reel en anuncios de Instagram y Facebook?', 'Sí. La licencia cubre tus redes, tu sitio web y tus anuncios pagados, sin límite de tiempo.'],
      ],
      wa: 'Hola, quiero cotizar un reel para mi restaurante.',
    },
    en: {
      slug: 'reels-for-restaurants',
      nav: 'Reels for restaurants',
      title: 'Reels for restaurants: video ads from US$280 · Veinte Studio',
      desc: 'Your restaurant’s ad reel without filming anything: the dish, the offer and how to book in 15 to 30 seconds. From US$280, in 3 to 5 business days.',
      eyebrow: 'Reels for restaurants',
      h1: 'Restaurant reels that <em>make people hungry.</em>',
      lead: 'Veinte Studio makes 15 to 30 second ad reels for restaurants, cafés, grills and food businesses. You send your logo and photos of your dishes; we deliver the video ready for Instagram, Facebook and TikTok.',
      blocks: [
        {
          h: 'What a good restaurant reel shows',
          p: ['With food, people decide with their eyes. That is why the first second is the dish at its best: the cut, the cheese pull, the steam. Then comes the reason to visit today.'],
          list: ['Hook: the dish in motion, clear with the sound off.', 'Offer: a combo, a price or a specific day, shown as a seal.', 'Close: your logo, your hours and one button, book or message on WhatsApp.'],
        },
        {
          h: 'You don’t have to close the kitchen to film',
          p: ['We work from photos of your dishes and your logo. The shots are produced in the studio with 3D animation and artificial intelligence, then edited with a professional voice, licensed music and captions.', 'If you already have footage of your kitchen or dining room, we can use it too.'],
        },
        {
          h: 'What it is for',
          list: ['Announcing a new dish, a combo or a seasonal menu.', 'Promoting slow days of the week.', 'Introducing the restaurant in paid ads to people who live nearby.', 'Having a pinned piece on your profile that explains what you sell in 20 seconds.'],
        },
      ],
      faq: [
        ['How much does a reel for a restaurant cost?', 'A reel of up to 15 seconds costs US$280 and a 20-second reel costs US$350. The package with 15 and 6 second cuts for ads costs US$480.'],
        ['Do I have to film my dishes?', 'No. Photos of your dishes and your logo are enough. If you have your own footage, we use it.'],
        ['How long does it take?', 'Between 3 and 5 business days from the moment you approve the script and send your materials. Rush delivery in 24 hours is available for a 30% surcharge.'],
        ['Can I use the reel in Instagram and Facebook ads?', 'Yes. The licence covers your social profiles, your website and your paid ads, with no time limit.'],
      ],
      wa: 'Hi, I’d like a quote for a reel for my restaurant.',
    },
  },
  {
    key: 'dentales',
    kind: 'sector',
    reel: 'darmas-ortodoncia',
    img: 's2',
    alt: { es: 'Reel de ortodoncia hecho para Clínica Dental D’Armas', en: 'Orthodontics reel made for Clínica Dental D’Armas' },
    es: {
      slug: 'reels-para-clinicas-dentales',
      nav: 'Reels para clínicas dentales',
      title: 'Reels para clínicas dentales desde US$280 · Veinte Studio',
      desc: 'Reels publicitarios para clínicas dentales: el tratamiento explicado con animación 3D, sin miedo y sin promesas médicas. Desde US$280, en 3 a 5 días hábiles.',
      eyebrow: 'Reels para clínicas dentales',
      h1: 'El tratamiento, explicado <em>sin miedo.</em>',
      lead: 'Veinte Studio hace reels publicitarios para clínicas dentales, ortodoncistas y consultorios. Mostramos el tratamiento con animación 3D, en 15 a 30 segundos, para que el paciente lo entienda antes de escribir.',
      blocks: [
        {
          h: 'Por qué la animación funciona mejor que grabar en el consultorio',
          p: ['La mayoría de las personas no quiere ver una boca abierta ni instrumental. Una animación 3D limpia muestra lo mismo, cómo se alinea un diente o cómo se coloca un implante, sin incomodar.', 'Además no hay que pedir permiso a ningún paciente ni mostrar su rostro.'],
        },
        {
          h: 'Lo que cuidamos en un reel de salud',
          list: ['No usamos datos ni imágenes de pacientes reales.', 'No inventamos testimonios.', 'No incluimos promesas médicas ni resultados garantizados.', 'El texto final lo aprueba la clínica antes de producir.'],
        },
        {
          h: 'Tratamientos que más se piden',
          list: ['Ortodoncia y alineadores transparentes.', 'Implantes dentales.', 'Blanqueamiento.', 'Limpieza y primera consulta.'],
        },
      ],
      faq: [
        ['¿Cuánto cuesta un reel para una clínica dental?', 'Desde US$280 por un reel de hasta 15 segundos. El reel de 20 segundos cuesta US$350 y el pack mensual de 4 reels cuesta US$1.300.'],
        ['¿Necesitan grabar a mis pacientes?', 'No. El tratamiento se muestra con animación 3D. No se usan imágenes ni datos de pacientes reales.'],
        ['¿Pueden hacerlo en español y en inglés?', 'Sí. La versión en otro idioma, con voz y subtítulos, cuesta US$120 adicionales.'],
        ['¿Ya han trabajado con clínicas?', 'Sí. El reel de ortodoncia que aparece en esta página se hizo para Clínica Dental D’Armas y se publica con su autorización.'],
      ],
      wa: 'Hola, quiero cotizar un reel para mi clínica dental.',
    },
    en: {
      slug: 'reels-for-dental-clinics',
      nav: 'Reels for dental clinics',
      title: 'Reels for dental clinics from US$280 · Veinte Studio',
      desc: 'Ad reels for dental clinics: the treatment explained with 3D animation, without fear and without medical promises. From US$280, ready in 3 to 5 business days.',
      eyebrow: 'Reels for dental clinics',
      h1: 'The treatment, explained <em>without fear.</em>',
      lead: 'Veinte Studio makes ad reels for dental clinics, orthodontists and practices. We show the treatment with 3D animation, in 15 to 30 seconds, so the patient understands it before messaging you.',
      blocks: [
        {
          h: 'Why animation works better than filming in the practice',
          p: ['Most people don’t want to see an open mouth or instruments. A clean 3D animation shows the same thing, how a tooth aligns or how an implant is placed, without discomfort.', 'There is also no need to ask a patient for permission or show a face.'],
        },
        {
          h: 'What we take care of in a health reel',
          list: ['We don’t use data or images of real patients.', 'We don’t invent testimonials.', 'We don’t include medical promises or guaranteed results.', 'The clinic approves the final wording before production.'],
        },
        {
          h: 'Most requested treatments',
          list: ['Orthodontics and clear aligners.', 'Dental implants.', 'Whitening.', 'Cleaning and first visit.'],
        },
      ],
      faq: [
        ['How much does a reel for a dental clinic cost?', 'From US$280 for a reel of up to 15 seconds. A 20-second reel costs US$350 and the monthly pack of 4 reels costs US$1,300.'],
        ['Do you need to film my patients?', 'No. The treatment is shown with 3D animation. No images or data of real patients are used.'],
        ['Can you make it in Spanish and English?', 'Yes. A version in another language, with voice and captions, costs an additional US$120.'],
        ['Have you worked with clinics before?', 'Yes. The orthodontics reel on this page was made for Clínica Dental D’Armas and is published with their permission.'],
      ],
      wa: 'Hi, I’d like a quote for a reel for my dental clinic.',
    },
  },
  {
    key: 'belleza',
    kind: 'sector',
    reel: 'salon-alba',
    img: 's5',
    alt: { es: 'Reel de muestra para un salón de belleza, con una marca inventada', en: 'Sample reel for a beauty salon, with a made-up brand (in Spanish)' },
    es: {
      slug: 'reels-para-salones-de-belleza',
      nav: 'Reels para salones de belleza',
      title: 'Reels para salones de belleza, barberías y spas · Veinte Studio',
      desc: 'Reels publicitarios para salones de belleza, barberías, uñas y spas. El resultado, el precio y cómo agendar en 15 a 30 segundos. Desde US$280.',
      eyebrow: 'Reels para salones de belleza',
      h1: 'El resultado, <em>de un vistazo.</em>',
      lead: 'Veinte Studio hace reels publicitarios para salones de belleza, barberías, estudios de uñas, estética y spas. En 15 a 30 segundos mostramos el resultado, el precio y cómo agendar.',
      blocks: [
        {
          h: 'Qué vende un salón en un reel',
          p: ['En belleza se vende la transformación. El reel abre con el momento que detiene el dedo, el corte, el color recién hecho, el brillo, y termina con una oferta clara.'],
          list: ['Gancho: el resultado o el gesto que lo provoca.', 'Servicio: qué incluye, en tres palabras.', 'Oferta: un paquete con precio, mostrado como un sello.', 'Cierre: agenda por WhatsApp.'],
        },
        {
          h: 'Con tu estilo, no con una plantilla',
          p: ['Cada reel lleva la tipografía, los colores y la voz que le corresponden a tu marca. Un salón elegante no suena ni se ve igual que una barbería de barrio, y el video tiene que notarlo.'],
        },
        {
          h: 'Ideas de reels para un salón',
          list: ['Paquete de color, corte y brillo con precio cerrado.', 'Promoción para días entre semana.', 'Presentación de un servicio nuevo.', 'Reel fijo de bienvenida para el perfil.'],
        },
      ],
      faq: [
        ['¿Cuánto cuesta un reel para un salón de belleza?', 'Desde US$280 por un reel de hasta 15 segundos y US$350 por uno de 20 segundos.'],
        ['¿Necesito modelos o una sesión de fotos?', 'No. Trabajamos con tu logo y con fotos de tus trabajos. Las tomas que faltan se producen en el estudio.'],
        ['¿Sirve para barberías y estudios de uñas?', 'Sí. El método es el mismo: gancho, servicio, oferta y una sola acción al final.'],
        ['¿Me garantizan más citas?', 'No. Trabajamos para que el reel retenga desde el primer segundo, pero el alcance depende de cada plataforma y de lo que inviertas en anuncios.'],
      ],
      wa: 'Hola, quiero cotizar un reel para mi salón de belleza.',
    },
    en: {
      slug: 'reels-for-beauty-salons',
      nav: 'Reels for beauty salons',
      title: 'Reels for beauty salons, barbershops and spas · Veinte Studio',
      desc: 'Ad reels for beauty salons, barbershops, nail studios and spas. The result, the price and how to book in 15 to 30 seconds. From US$280.',
      eyebrow: 'Reels for beauty salons',
      h1: 'The result, <em>at a glance.</em>',
      lead: 'Veinte Studio makes ad reels for beauty salons, barbershops, nail studios, aesthetics and spas. In 15 to 30 seconds we show the result, the price and how to book.',
      blocks: [
        {
          h: 'What a salon sells in a reel',
          p: ['Beauty sells transformation. The reel opens with the moment that stops the thumb, the cut, the fresh colour, the shine, and ends with a clear offer.'],
          list: ['Hook: the result or the gesture that creates it.', 'Service: what is included, in three words.', 'Offer: a package with a price, shown as a seal.', 'Close: book on WhatsApp.'],
        },
        {
          h: 'In your style, not a template',
          p: ['Each reel carries the typography, colours and voice that belong to your brand. An elegant salon doesn’t sound or look like a neighbourhood barbershop, and the video has to show it.'],
        },
        {
          h: 'Reel ideas for a salon',
          list: ['Colour, cut and gloss package at a fixed price.', 'Weekday promotion.', 'Launch of a new service.', 'A pinned welcome reel for the profile.'],
        },
      ],
      faq: [
        ['How much does a reel for a beauty salon cost?', 'From US$280 for a reel of up to 15 seconds and US$350 for a 20-second reel.'],
        ['Do I need models or a photo shoot?', 'No. We work from your logo and photos of your work. Missing shots are produced in the studio.'],
        ['Does it work for barbershops and nail studios?', 'Yes. The method is the same: hook, service, offer and a single action at the end.'],
        ['Do you guarantee more bookings?', 'No. We work so the reel holds attention from the first second, but reach depends on each platform and on what you invest in ads.'],
      ],
      wa: 'Hi, I’d like a quote for a reel for my beauty salon.',
    },
  },
  {
    key: 'remodelacion',
    kind: 'sector',
    reel: 'nivel-cocinas',
    img: 's6',
    alt: { es: 'Reel de muestra para una empresa de cocinas y baños', en: 'Sample reel for a kitchen and bath company' },
    es: {
      slug: 'reels-para-remodelacion',
      nav: 'Reels para remodelación',
      title: 'Reels para remodelación, cocinas y baños · Veinte Studio',
      desc: 'Reels publicitarios para empresas de remodelación, cocinas, baños y contratistas. El antes, el después y el plazo en 15 a 30 segundos. Desde US$280.',
      eyebrow: 'Reels para remodelación',
      h1: 'El antes y el después, <em>en tres segundos.</em>',
      lead: 'Veinte Studio hace reels publicitarios para empresas de remodelación, cocinas, baños, pisos, techos y contratistas. Mostramos el cambio, el plazo y cómo pedir cotización, en 15 a 30 segundos.',
      blocks: [
        {
          h: 'El cambio es el anuncio',
          p: ['Nadie compra una remodelación por una lista de materiales. La compra por ver su cocina vieja convertida en otra. El reel abre con el golpe del antes y revela el después antes del segundo cuatro.'],
          list: ['Gancho: el antes, en acción.', 'Revelado: el después, con los detalles que se pagan.', 'Plazo: cuánto tarda, dicho con un número.', 'Cierre: cotización gratis y un botón de WhatsApp.'],
        },
        {
          h: 'Sin esperar a terminar una obra',
          p: ['No dependes de tener un proyecto recién terminado ni de un cliente que deje grabar su casa. Con fotos de tus trabajos y tu logo producimos las tomas en el estudio.'],
        },
        {
          h: 'Oficios para los que sirve',
          list: ['Cocinas y baños.', 'Pisos, pintura y carpintería.', 'Techos e impermeabilización.', 'Paisajismo, piscinas y exteriores.'],
        },
      ],
      faq: [
        ['¿Cuánto cuesta un reel para una empresa de remodelación?', 'Desde US$280 por un reel de hasta 15 segundos. El de 20 segundos cuesta US$350 y el de 30 segundos cuesta US$520.'],
        ['¿Tengo que tener una obra terminada para grabar?', 'No. Trabajamos con fotos de tus trabajos y con tomas producidas en el estudio.'],
        ['¿Las imágenes son de mis proyectos reales?', 'Usamos tus fotos cuando las tienes. Las tomas generadas con inteligencia artificial son ilustrativas, y así lo recomendamos indicar al publicar.'],
        ['¿Sirve para anuncios pagados?', 'Sí. La licencia cubre anuncios pagados sin límite de tiempo, y el paquete de US$480 incluye cortes de 15 y 6 segundos para pauta.'],
      ],
      wa: 'Hola, quiero cotizar un reel para mi empresa de remodelación.',
    },
    en: {
      slug: 'reels-for-remodeling',
      nav: 'Reels for remodeling',
      title: 'Reels for remodeling, kitchen and bath companies · Veinte Studio',
      desc: 'Ad reels for remodeling companies, kitchens, baths and contractors. The before, the after and the timeline in 15 to 30 seconds. From US$280.',
      eyebrow: 'Reels for remodeling',
      h1: 'Before and after, <em>in three seconds.</em>',
      lead: 'Veinte Studio makes ad reels for remodeling companies, kitchens, baths, flooring, roofing and contractors. We show the change, the timeline and how to get a quote, in 15 to 30 seconds.',
      blocks: [
        {
          h: 'The change is the ad',
          p: ['Nobody buys a remodel because of a list of materials. They buy it because they see their old kitchen become a different one. The reel opens with the hit of the before and reveals the after before second four.'],
          list: ['Hook: the before, in action.', 'Reveal: the after, with the details people pay for.', 'Timeline: how long it takes, said with a number.', 'Close: free quote and a WhatsApp button.'],
        },
        {
          h: 'No waiting for a finished job',
          p: ['You don’t depend on a freshly finished project or on a client who lets you film their home. From photos of your work and your logo we produce the shots in the studio.'],
        },
        {
          h: 'Trades it works for',
          list: ['Kitchens and baths.', 'Flooring, painting and carpentry.', 'Roofing and waterproofing.', 'Landscaping, pools and outdoor spaces.'],
        },
      ],
      faq: [
        ['How much does a reel for a remodeling company cost?', 'From US$280 for a reel of up to 15 seconds. A 20-second reel costs US$350 and a 30-second reel costs US$520.'],
        ['Do I need a finished project to film?', 'No. We work from photos of your work and shots produced in the studio.'],
        ['Are the images from my real projects?', 'We use your photos when you have them. Shots generated with artificial intelligence are illustrative, and we recommend labelling them as such when you post.'],
        ['Does it work for paid ads?', 'Yes. The licence covers paid ads with no time limit, and the US$480 package includes 15 and 6 second cuts for advertising.'],
      ],
      wa: 'Hi, I’d like a quote for a reel for my remodeling company.',
    },
  },
  {
    key: 'bienes-raices',
    kind: 'sector',
    img: 's3',
    alt: { es: 'Casa moderna con piscina iluminada al atardecer', en: 'Modern house with a lit pool at dusk' },
    es: {
      slug: 'reels-para-bienes-raices',
      nav: 'Reels para bienes raíces',
      title: 'Reels para bienes raíces y agentes inmobiliarios · Veinte Studio',
      desc: 'Reels publicitarios para agentes inmobiliarios y bienes raíces: la propiedad contada como una historia de 20 segundos. Desde US$280, en español o inglés.',
      eyebrow: 'Reels para bienes raíces',
      h1: 'La casa, contada como <em>una historia.</em>',
      lead: 'Veinte Studio hace reels publicitarios para agentes inmobiliarios, corredores y desarrolladoras. A partir de las fotos de la propiedad armamos un video de 15 a 30 segundos con gancho, recorrido y contacto.',
      blocks: [
        {
          h: 'De una galería de fotos a un video que se ve completo',
          p: ['Un carrusel de fotos se desliza. Un reel con historia se ve hasta el final. Ordenamos la propiedad como un recorrido: la imagen que enamora, los tres espacios que más pesan y el dato que hace escribir.'],
        },
        {
          h: 'También para tu marca personal',
          p: ['Un agente vende confianza antes que casas. Hacemos reels de presentación que explican en qué zona trabajas, a quién ayudas y cómo contactarte, con tu logo y tus colores exactos.'],
        },
        {
          h: 'Usos frecuentes',
          list: ['Lanzamiento de una propiedad nueva.', 'Casa abierta con fecha y hora.', 'Presentación del agente o del equipo.', 'Versión en inglés y en español para dos públicos.'],
        },
      ],
      faq: [
        ['¿Cuánto cuesta un reel inmobiliario?', 'Desde US$280 por un reel de hasta 15 segundos y US$350 por uno de 20 segundos. La versión en otro idioma cuesta US$120 adicionales.'],
        ['¿Tienen que ir a grabar la propiedad?', 'No. Somos un estudio en línea y trabajamos con las fotos y videos que nos envías.'],
        ['¿Modifican las fotos de la propiedad?', 'No alteramos cómo es la propiedad. Le damos movimiento, ritmo, texto y sonido a tu material.'],
        ['¿Hay descuento si publico varias propiedades al mes?', 'Sí. El pack mensual incluye 4 reels por US$1.300, es decir, US$325 por reel.'],
      ],
      wa: 'Hola, quiero cotizar un reel para bienes raíces.',
    },
    en: {
      slug: 'reels-for-real-estate',
      nav: 'Reels for real estate',
      title: 'Reels for real estate agents and realtors · Veinte Studio',
      desc: 'Ad reels for real estate agents: the property told as a 20-second story. From US$280, in English or Spanish.',
      eyebrow: 'Reels for real estate',
      h1: 'The house, told as <em>a story.</em>',
      lead: 'Veinte Studio makes ad reels for real estate agents, brokers and developers. From the property photos we build a 15 to 30 second video with a hook, a walkthrough and your contact.',
      blocks: [
        {
          h: 'From a photo gallery to a video people finish',
          p: ['A photo carousel gets swiped. A reel with a story gets watched to the end. We arrange the property as a walkthrough: the image people fall for, the three rooms that matter most and the fact that makes them message you.'],
        },
        {
          h: 'For your personal brand too',
          p: ['An agent sells trust before houses. We make introduction reels that explain which area you work in, who you help and how to reach you, with your exact logo and colours.'],
        },
        {
          h: 'Common uses',
          list: ['Launch of a new listing.', 'Open house with date and time.', 'Introduction of the agent or the team.', 'English and Spanish versions for two audiences.'],
        },
      ],
      faq: [
        ['How much does a real estate reel cost?', 'From US$280 for a reel of up to 15 seconds and US$350 for a 20-second reel. A version in another language costs an additional US$120.'],
        ['Do you have to visit the property to film?', 'No. We are an online studio and work from the photos and videos you send.'],
        ['Do you alter the property photos?', 'We don’t change what the property looks like. We add motion, rhythm, text and sound to your material.'],
        ['Is there a discount for several listings a month?', 'Yes. The monthly pack includes 4 reels for US$1,300, which is US$325 per reel.'],
      ],
      wa: 'Hi, I’d like a quote for a real estate reel.',
    },
  },
  {
    key: 'tiendas',
    kind: 'sector',
    img: 's4',
    alt: { es: 'Frasco de cosmética rodeado de una corona de agua', en: 'Cosmetics bottle surrounded by a crown of water' },
    es: {
      slug: 'reels-para-tiendas-y-productos',
      nav: 'Reels para tiendas y productos',
      title: 'Reels para tiendas en línea y productos · Veinte Studio',
      desc: 'Video publicitario de producto para tiendas en línea y marcas: tu producto en 3D como protagonista, en 15 a 30 segundos. Desde US$280.',
      eyebrow: 'Reels para tiendas y productos',
      h1: 'Tu producto, <em>protagonista.</em>',
      lead: 'Veinte Studio hace reels publicitarios de producto para tiendas en línea, marcas y emprendimientos. Convertimos las fotos de tu producto en un video de 15 a 30 segundos con animación 3D, voz y música.',
      blocks: [
        {
          h: 'Un comercial de producto sin estudio de grabación',
          p: ['Grabar un producto con calidad de comercial pide cámara, luces y un set. Nosotros lo recreamos en 3D a partir de tus fotos: gira, se abre, salpica o se arma en pantalla, con tu logo exacto.'],
        },
        {
          h: 'Hecho para vender, no solo para verse bien',
          list: ['Gancho: el producto haciendo algo que sorprende.', 'Problema: lo que tu cliente ya siente.', 'Solución: el producto resolviéndolo.', 'Cierre: precio u oferta y dónde comprar.'],
        },
        {
          h: 'Listo para anuncios',
          p: ['El paquete Reel + cortes incluye versiones de 15 y 6 segundos pensadas para pauta, en los formatos vertical, cuadrado y horizontal.'],
        },
      ],
      faq: [
        ['¿Cuánto cuesta un video publicitario de producto?', 'Desde US$280 por un reel de hasta 15 segundos. El paquete con cortes para anuncios cuesta US$480.'],
        ['¿Tengo que enviarles el producto?', 'No. Trabajamos con fotos del producto desde varios ángulos y con tu logo.'],
        ['¿En qué formatos lo entregan?', 'Vertical 9:16, cuadrado 1:1 y horizontal 16:9, con subtítulos y portada.'],
        ['¿Puedo pedir varios productos al mes?', 'Sí. El pack mensual incluye 4 reels por US$1.300.'],
      ],
      wa: 'Hola, quiero cotizar un reel para mi producto.',
    },
    en: {
      slug: 'reels-for-shops-and-products',
      nav: 'Reels for shops and products',
      title: 'Reels for online shops and products · Veinte Studio',
      desc: 'Product video ads for online shops and brands: your product in 3D as the star, in 15 to 30 seconds. From US$280.',
      eyebrow: 'Reels for shops and products',
      h1: 'Your product, <em>the star.</em>',
      lead: 'Veinte Studio makes product ad reels for online shops, brands and small businesses. We turn your product photos into a 15 to 30 second video with 3D animation, voice and music.',
      blocks: [
        {
          h: 'A product commercial without a film studio',
          p: ['Filming a product at commercial quality takes a camera, lights and a set. We recreate it in 3D from your photos: it spins, opens, splashes or assembles on screen, with your exact logo.'],
        },
        {
          h: 'Made to sell, not just to look good',
          list: ['Hook: the product doing something surprising.', 'Problem: what your customer already feels.', 'Solution: the product solving it.', 'Close: price or offer and where to buy.'],
        },
        {
          h: 'Ready for ads',
          p: ['The Reel + cuts package includes 15 and 6 second versions designed for advertising, in vertical, square and horizontal formats.'],
        },
      ],
      faq: [
        ['How much does a product video ad cost?', 'From US$280 for a reel of up to 15 seconds. The package with cuts for ads costs US$480.'],
        ['Do I have to ship you the product?', 'No. We work from photos of the product from several angles and your logo.'],
        ['Which formats do you deliver?', 'Vertical 9:16, square 1:1 and horizontal 16:9, with captions and a cover.'],
        ['Can I order several products a month?', 'Yes. The monthly pack includes 4 reels for US$1,300.'],
      ],
      wa: 'Hi, I’d like a quote for a reel for my product.',
    },
  },
  {
    key: 'precio',
    kind: 'guide',
    reel: 'veinte-presentacion',
    img: 's1',
    alt: { es: 'Reel de presentación de Veinte Studio', en: 'Veinte Studio presentation reel' },
    es: {
      slug: 'precio-reel-publicitario',
      nav: 'Cuánto cuesta un reel publicitario',
      title: 'Cuánto cuesta un reel publicitario: precios 2026 · Veinte Studio',
      desc: 'Precios de un reel publicitario: de US$90 a US$120 con tus propias fotos, US$280 hasta 15 segundos producido por nosotros, US$350 por 20 segundos, US$520 por 30 segundos y US$1.300 el pack mensual de 4 reels.',
      eyebrow: 'Precios',
      h1: 'Cuánto cuesta <em>un reel publicitario.</em>',
      lead: 'En Veinte Studio el precio de un reel depende de la producción. Con tus propias fotos y videos cuesta entre US$90 y US$120. Si creamos nosotros las imágenes, cuesta entre US$280 y US$520 según su duración. Precio fijo y sin costos ocultos. El pack mensual de 4 reels cuesta US$1.300.',
      blocks: [
        {
          h: 'Precios por duración',
          list: ['Reel de 12 a 15 segundos con tus propias fotos y videos: de US$90 a US$120.', 'Reel de hasta 15 segundos producido por nosotros: US$280.', 'Reel de 20 segundos: US$350.', 'Reel de 20 segundos con cortes de 15 y 6 segundos para anuncios: US$480.', 'Reel de 30 segundos: US$520.', 'Pack mensual de 4 reels de 20 segundos: US$1.300, es decir, US$325 por reel.'],
        },
        {
          h: 'Qué incluye el precio',
          list: ['Guion y tres ganchos para elegir.', 'Imagen: animación 3D y tomas en 1080p.', 'Voz profesional en español o inglés, música con licencia comercial y efectos.', 'Formatos 9:16, 1:1 y 16:9, con subtítulos y portada.', 'Dos rondas de cambios.', 'Licencia para redes, sitio web y anuncios pagados, sin límite de tiempo.'],
        },
        {
          h: 'Extras y forma de pago',
          list: ['Versión en otro idioma, con voz y subtítulos: US$120.', 'Ronda de cambios adicional: US$90.', 'Entrega urgente en 24 horas: +30 %.', 'Pago por PayPal: 50 % al aprobar la propuesta y 50 % al recibir el reel final.'],
        },
        {
          h: 'De qué depende el precio de un reel en el mercado',
          p: ['Un video publicitario se encarece por tres cosas: el rodaje (equipo, locación, modelos), la duración y la cantidad de versiones. Al producir en el estudio, sin rodaje, el precio se mantiene fijo y el plazo baja a 3 a 5 días hábiles.'],
        },
      ],
      faq: [
        ['¿Cuál es el reel más barato?', 'El reel hecho con tus propias fotos y videos: entre US$90 y US$120. Incluye guion, textos, voz, música y montaje.'],
        ['¿Por qué baja el precio si pongo mis fotos?', 'Porque lo que más cuesta de un reel es crear las imágenes. Si ya tienes fotos o videos de tu trabajo, esa parte no se cobra.'],
        ['¿Hay que pagar todo por adelantado?', 'No. Se paga el 50 % al aprobar la propuesta y el 50 % al recibir el reel final, por PayPal.'],
        ['¿El precio incluye la música y la voz?', 'Sí. Incluye voz profesional, música con licencia comercial, efectos y subtítulos.'],
        ['¿Cobran aparte por usarlo en anuncios?', 'No. La licencia ya cubre anuncios pagados, sin límite de tiempo.'],
      ],
      wa: 'Hola, quiero saber el precio de un reel para mi negocio.',
    },
    en: {
      slug: 'ad-reel-pricing',
      nav: 'How much an ad reel costs',
      title: 'How much does an ad reel cost? 2026 prices · Veinte Studio',
      desc: 'Ad reel prices: US$90 to US$120 with your own photos, US$280 up to 15 seconds produced by us, US$350 for 20 seconds, US$520 for 30 seconds and US$1,300 for the monthly pack of 4 reels.',
      eyebrow: 'Pricing',
      h1: 'How much <em>an ad reel costs.</em>',
      lead: 'At Veinte Studio the price of a reel depends on the production. With your own photos and videos it costs between US$90 and US$120. If we create the images, it costs between US$280 and US$520 depending on its length. Fixed price, no hidden costs. The monthly pack of 4 reels costs US$1,300.',
      blocks: [
        {
          h: 'Prices by length',
          list: ['12 to 15 second reel with your own photos and videos: US$90 to US$120.', 'Reel of up to 15 seconds produced by us: US$280.', '20-second reel: US$350.', '20-second reel with 15 and 6 second cuts for ads: US$480.', '30-second reel: US$520.', 'Monthly pack of four 20-second reels: US$1,300, which is US$325 per reel.'],
        },
        {
          h: 'What the price includes',
          list: ['Script and three hooks to choose from.', 'Picture: 3D animation and shots in 1080p.', 'Professional voice in English or Spanish, commercially licensed music and sound effects.', '9:16, 1:1 and 16:9 formats, with captions and a cover.', 'Two rounds of changes.', 'Licence for social media, website and paid ads, with no time limit.'],
        },
        {
          h: 'Extras and payment',
          list: ['Version in another language, with voice and captions: US$120.', 'Additional round of changes: US$90.', 'Rush delivery in 24 hours: +30%.', 'Payment via PayPal: 50% on approving the proposal and 50% on receiving the final reel.'],
        },
        {
          h: 'What drives the price of a reel in the market',
          p: ['A video ad gets expensive for three reasons: the shoot (crew, location, models), the length and the number of versions. By producing in the studio, with no shoot, the price stays fixed and the turnaround drops to 3 to 5 business days.'],
        },
      ],
      faq: [
        ['What is the cheapest reel?', 'The reel made with your own photos and videos: between US$90 and US$120. It includes script, on-screen text, voice, music and editing.'],
        ['Why is it cheaper if I provide my photos?', 'Because the most expensive part of a reel is creating the images. If you already have photos or videos of your work, that part is not charged.'],
        ['Do I have to pay everything up front?', 'No. You pay 50% on approving the proposal and 50% on receiving the final reel, via PayPal.'],
        ['Does the price include music and voice?', 'Yes. It includes a professional voice, commercially licensed music, sound effects and captions.'],
        ['Do you charge extra for using it in ads?', 'No. The licence already covers paid ads, with no time limit.'],
      ],
      wa: 'Hi, I’d like to know the price of a reel for my business.',
    },
  },
  {
    key: 'como-hacer',
    kind: 'guide',
    reel: 'veinte-presentacion',
    img: 's4',
    alt: { es: 'Reel de presentación de Veinte Studio', en: 'Veinte Studio presentation reel' },
    es: {
      slug: 'como-hacer-un-reel-para-mi-negocio',
      nav: 'Cómo hacer un reel para mi negocio',
      title: 'Cómo hacer un reel para mi negocio en 6 pasos · Veinte Studio',
      desc: 'Guía para hacer un reel que venda: gancho en el primer segundo, una sola idea, 15 a 30 segundos y una acción clara. O te lo hacemos desde US$280.',
      eyebrow: 'Guía',
      h1: 'Cómo hacer un reel <em>para tu negocio.</em>',
      lead: 'Un reel para un negocio funciona cuando detiene el dedo en el primer segundo, cuenta una sola idea en 15 a 30 segundos y termina con una acción clara. Esta es la estructura que usamos en Veinte Studio, paso a paso.',
      blocks: [
        {
          h: 'Los 6 pasos',
          list: ['1. Elige una sola idea: un producto, una oferta o un problema que resuelves. Un reel con tres mensajes no deja ninguno.', '2. Diseña el primer segundo: una imagen en movimiento que se entienda sin sonido. Nada de logos ni saludos al inicio.', '3. Muestra el problema: lo que tu cliente ya siente, en pantalla, no explicado.', '4. Muestra la solución: tu producto o servicio resolviéndolo, con un cambio cada 2 o 3 segundos.', '5. Añade subtítulos y sonido: la mayoría mira sin volumen, y quien lo sube espera voz y música cuidadas.', '6. Cierra con una sola acción: escribir por WhatsApp, reservar o visitar. Con tu logo y, si puedes, un precio.'],
        },
        {
          h: 'La estructura de 20 segundos',
          list: ['Segundo 0 a 1: gancho.', 'Segundo 1 a 6: problema.', 'Segundo 6 a 15: solución.', 'Segundo 15 a 20: cierre con oferta y contacto.'],
        },
        {
          h: 'Errores que hacen que la gente deslice',
          list: ['Empezar con el logo o con «hola, somos…».', 'Texto pequeño o que tapa el producto.', 'Querer contar toda la empresa en un video.', 'Terminar sin decir qué hacer después.'],
        },
        {
          h: 'Si prefieres que lo hagamos nosotros',
          p: ['Con tu logo y fotos de lo que vendes hacemos el reel completo: guion, imagen, voz, música y subtítulos. Desde US$280, listo en 3 a 5 días hábiles, sin que tengas que grabar.'],
        },
      ],
      faq: [
        ['¿Cuánto debe durar un reel para un negocio?', 'Entre 15 y 30 segundos. Es suficiente para un gancho, un problema, una solución y un cierre, y lo bastante corto para que se vea completo.'],
        ['¿Qué es lo más importante de un reel?', 'El primer segundo. Si la primera imagen no detiene el dedo, el resto no se ve.'],
        ['¿Necesito una cámara profesional?', 'No necesariamente. Importa más la idea, la luz y el primer segundo que el equipo. Si no quieres grabar, se puede producir con animación 3D a partir de fotos.'],
        ['¿Cada cuánto debo publicar?', 'No hay una cifra probada que sirva para todos. Es mejor publicar con constancia piezas cuidadas que muchas sin idea.'],
      ],
      wa: 'Hola, quiero que me hagan un reel para mi negocio.',
    },
    en: {
      slug: 'how-to-make-a-reel-for-your-business',
      nav: 'How to make a reel for your business',
      title: 'How to make a reel for your business in 6 steps · Veinte Studio',
      desc: 'A guide to making a reel that sells: a hook in the first second, one idea, 15 to 30 seconds and a clear action. Or we make it for you from US$280.',
      eyebrow: 'Guide',
      h1: 'How to make a reel <em>for your business.</em>',
      lead: 'A business reel works when it stops the thumb in the first second, tells one idea in 15 to 30 seconds and ends with a clear action. This is the structure we use at Veinte Studio, step by step.',
      blocks: [
        {
          h: 'The 6 steps',
          list: ['1. Pick one idea: a product, an offer or a problem you solve. A reel with three messages leaves none.', '2. Design the first second: a moving image that is clear with the sound off. No logos or greetings at the start.', '3. Show the problem: what your customer already feels, on screen, not explained.', '4. Show the solution: your product or service solving it, with a change every 2 or 3 seconds.', '5. Add captions and sound: most people watch muted, and those who turn it up expect a careful voice and music.', '6. Close with one action: message on WhatsApp, book or visit. With your logo and, if you can, a price.'],
        },
        {
          h: 'The 20-second structure',
          list: ['Second 0 to 1: hook.', 'Second 1 to 6: problem.', 'Second 6 to 15: solution.', 'Second 15 to 20: close with offer and contact.'],
        },
        {
          h: 'Mistakes that make people swipe',
          list: ['Starting with the logo or “hi, we are…”.', 'Small text or text that covers the product.', 'Trying to tell the whole company in one video.', 'Ending without saying what to do next.'],
        },
        {
          h: 'If you’d rather have us make it',
          p: ['From your logo and photos of what you sell we make the complete reel: script, picture, voice, music and captions. From US$280, ready in 3 to 5 business days, without you filming anything.'],
        },
      ],
      faq: [
        ['How long should a business reel be?', 'Between 15 and 30 seconds. That is enough for a hook, a problem, a solution and a close, and short enough to be watched in full.'],
        ['What matters most in a reel?', 'The first second. If the first image doesn’t stop the thumb, the rest isn’t seen.'],
        ['Do I need a professional camera?', 'Not necessarily. The idea, the light and the first second matter more than the gear. If you don’t want to film, it can be produced with 3D animation from photos.'],
        ['How often should I post?', 'There is no proven number that works for everyone. Posting careful pieces consistently beats posting many with no idea.'],
      ],
      wa: 'Hi, I’d like you to make a reel for my business.',
    },
  },
  {
    key: 'ia',
    kind: 'guide',
    reel: 'veinte-presentacion',
    img: 's6',
    alt: { es: 'Reel de presentación de Veinte Studio', en: 'Veinte Studio presentation reel' },
    es: {
      slug: 'reels-con-inteligencia-artificial',
      nav: 'Reels con inteligencia artificial',
      title: 'Reels con inteligencia artificial para negocios · Veinte Studio',
      desc: 'Reels publicitarios con inteligencia artificial, animación 3D y edición profesional. Sin rodaje, precio fijo desde US$280 y entrega en 3 a 5 días hábiles.',
      eyebrow: 'Inteligencia artificial',
      h1: 'Reels con inteligencia artificial, <em>hechos por un estudio.</em>',
      lead: 'Veinte Studio combina inteligencia artificial, animación 3D y edición profesional para producir reels publicitarios sin rodaje. El resultado: video de calidad de comercial desde US$280, en 3 a 5 días hábiles.',
      blocks: [
        {
          h: 'Qué se hace con inteligencia artificial y qué no',
          list: ['Con inteligencia artificial: algunas imágenes, tomas en movimiento y voces.', 'Con animación 3D: tu producto y tu logo, para que sean exactos.', 'A mano: el guion, el gancho, el montaje, la tipografía, la mezcla de sonido y la revisión de cada cuadro.'],
        },
        {
          h: 'Por qué no basta con una aplicación',
          p: ['Las herramientas generan imágenes; no deciden qué mostrar en el primer segundo, no cuidan que tu logo sea idéntico ni revisan que una mano tenga cinco dedos. Ese criterio es el trabajo del estudio.'],
        },
        {
          h: 'Lo que ganas frente a un rodaje',
          list: ['Precio fijo, sin equipo de grabación ni locación.', 'Entrega en días, no en semanas.', 'No tienes que salir en cámara ni grabar nada.', 'Versiones en español e inglés a partir del mismo reel.'],
        },
        {
          h: 'Transparencia',
          p: ['No inventamos testimonios ni usamos personas reales sin permiso. Al publicar, recomendamos marcar el contenido como generado con inteligencia artificial donde la plataforma lo pida.'],
        },
      ],
      faq: [
        ['¿Se nota que está hecho con inteligencia artificial?', 'Trabajamos para que se vea como un comercial: revisamos anatomía, objetos y coherencia cuadro por cuadro y descartamos las tomas que fallan.'],
        ['¿Puedo usar comercialmente un reel hecho con inteligencia artificial?', 'Sí. La licencia cubre tus redes, tu sitio web y tus anuncios pagados, y la música tiene licencia comercial.'],
        ['¿Mi logo sale exacto?', 'Sí. El logo se construye a partir de tu archivo, no se genera, para que sea idéntico.'],
        ['¿Cuánto cuesta?', 'Desde US$280 por un reel de hasta 15 segundos y US$350 por uno de 20 segundos.'],
      ],
      wa: 'Hola, quiero un reel con inteligencia artificial para mi negocio.',
    },
    en: {
      slug: 'ai-reels-for-business',
      nav: 'AI reels for business',
      title: 'AI reels for business: ad videos without a shoot · Veinte Studio',
      desc: 'Ad reels made with artificial intelligence, 3D animation and professional editing. No shoot, fixed price from US$280 and delivery in 3 to 5 business days.',
      eyebrow: 'Artificial intelligence',
      h1: 'AI reels, <em>made by a studio.</em>',
      lead: 'Veinte Studio combines artificial intelligence, 3D animation and professional editing to produce ad reels without a shoot. The result: commercial-quality video from US$280, in 3 to 5 business days.',
      blocks: [
        {
          h: 'What is made with AI and what is not',
          list: ['With artificial intelligence: some images, moving shots and voices.', 'With 3D animation: your product and your logo, so they are exact.', 'By hand: the script, the hook, the edit, the typography, the sound mix and the review of every frame.'],
        },
        {
          h: 'Why an app is not enough',
          p: ['Tools generate images; they don’t decide what to show in the first second, they don’t keep your logo identical and they don’t check that a hand has five fingers. That judgement is the studio’s job.'],
        },
        {
          h: 'What you gain over a shoot',
          list: ['Fixed price, with no film crew or location.', 'Delivery in days, not weeks.', 'You don’t have to be on camera or film anything.', 'English and Spanish versions from the same reel.'],
        },
        {
          h: 'Transparency',
          p: ['We don’t invent testimonials or use real people without permission. When you post, we recommend labelling the content as AI-generated where the platform asks for it.'],
        },
      ],
      faq: [
        ['Can you tell it was made with AI?', 'We work so it looks like a commercial: we check anatomy, objects and consistency frame by frame and discard the shots that fail.'],
        ['Can I use an AI-made reel commercially?', 'Yes. The licence covers your social profiles, your website and your paid ads, and the music is commercially licensed.'],
        ['Will my logo be exact?', 'Yes. The logo is built from your file, not generated, so it is identical.'],
        ['How much does it cost?', 'From US$280 for a reel of up to 15 seconds and US$350 for a 20-second reel.'],
      ],
      wa: 'Hi, I’d like an AI reel for my business.',
    },
  },
];

export const topicPath = (t: Topic, lang: 'es' | 'en') => (lang === 'en' ? `/en/${t.en.slug}/` : `/${t.es.slug}/`);
