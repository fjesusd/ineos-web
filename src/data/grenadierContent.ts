import type { VehicleVersion } from '../utils/booking';

export const ASSETS = {
  hero: '/src/assets/images/hero_grenadier_studio_1795837309979.jpg',
  heroVideoMp4: '/assets/aistudio/hero_oaxaca.mp4',
  cityDusk: '/assets/aistudio/grenadier-sw-ciudad_a166bcf7.jpg',
  offroadMexico: '/assets/aistudio/grenadier-sw-offroad_2106c28b.jpg',
  capCitySquare: '/assets/aistudio/grenadier-sw-ciudad-1_6512d7c5.jpg',
  capOffroadSquare: '/assets/aistudio/grenadier-sw-offroad-1_81828686.webp',
  fieldmaster: '/src/assets/images/grenadier_fieldmaster_1795837312286.jpg',
  trialmaster: '/src/assets/images/grenadier_trialmaster_1795837312923.jpg',
  pubHeritage: '/src/assets/images/london_pub_heritage_1795837313227.jpg',
  blogUtilityBelt: '/src/assets/images/blog_utility_belt_1795890829248.jpg',
  blogEngineering: '/src/assets/images/blog_chassis_engineering_1795890828995.jpg',
  blogLuxuryMexico: '/src/assets/images/grenadier_city_dusk_1795837310880.jpg',
  cockpitInterior: '/assets/aistudio/grenadier-interior-cockpit.jpg',
} as const;

export const HERO_CONTENT = {
  title: 'Hecho para el trabajo y para la aventura',
  modelLabel: 'Grenadier Station Wagon, el 4x4 definitivo',
  priceLead: 'Precio base desde $ 1,899,000 -',
  priceHighlight: '36 MSI*',
  ctaLabel: 'Agenda Prueba de Manejo',
  metrics: [
    { value: '282 hp', label: 'Motor BMW 6 cilindros' },
    { value: '450 Nm', label: 'Torque máximo disponible' },
    { value: '264 mm', label: 'Distancia libre al suelo' },
    { value: '800 mm', label: 'Profundidad de vadeo' },
  ],
};

export interface CapabilityBlock {
  id: 'ciudad' | 'offroad';
  title: string;
  subtitle: string;
  items: string[];
  image: string;
  imageAlt: string;
}

export const CAPABILITIES_DATA: CapabilityBlock[] = [
  {
    id: 'ciudad',
    title: 'Para la ciudad',
    subtitle: 'Precisión, visibilidad y comodidad en cada trayecto diario.',
    items: [
      'Maniobras con más seguridad en espacios reducidos con sus sensores de estacionamiento',
      'Mejor visibilidad al ir en reversa con su cámara trasera',
      'Comodidad en el tráfico y control cuando se quiere con su transmisión automática de 8 vel',
      'Confort en los trayectos diarios con sus asientos delanteros calefactables',
      'Más tranquilidad al dejarla estacionada con su alarma antirrobo e inmovilizador',
    ],
    image: ASSETS.capCitySquare,
    imageAlt: 'INEOS Grenadier Station Wagon circulando de noche por Paseo de la Reforma frente al Ángel de la Independencia',
  },
  {
    id: 'offroad',
    title: 'Para la aventura y el off-road',
    subtitle: 'Ingeniería mecánica diseñada para superar terreno real sin concesiones.',
    items: [
      'Agarre constante en superficies difíciles con su tracción 4x4 permanente',
      'Libra rocas, zanjas y desniveles con 264 mm de distancia al suelo',
      'Permite cruzar corrientes de agua con 800 mm de profundidad de vadeo',
      'Sube, baja y supera crestas reduciendo el riesgo de golpear la carrocería',
      'Reparte la fuerza entre ambos ejes cuando falta tracción con su bloqueo del diferencial central',
    ],
    image: ASSETS.capOffroadSquare,
    imageAlt: 'INEOS Grenadier Station Wagon roja cruzando un arroyo entre pinos y neblina con barra de luces auxiliar',
  },
];

export const VALUE_PROPOSITION_CONTENT = {
  kicker: 'Lo que obtienes',
  title: 'Una sola SUV para tu semana y tu escapada.',
  paragraphs: [
    'Quizá hoy tienes un SUV cómodo que dudas sacar del pavimento o necesitas un segundo vehículo para la aventura.',
    'La Station Wagon te acompaña de la junta del viernes al camino de terracería del sábado, con tu familia y tu equipo a bordo, sin tener que elegir entre comodidad, capacidad y lujo.',
    'La Fieldmaster está pensada para viajar con confort y salir del asfalto cuando quieras. La Trialmaster es para quien exige más.',
  ],
};

export const PRACTICAL_EXAMPLES = [
  {
    id: 'viernes',
    dayLabel: 'Viernes',
    title: 'Viernes en la ciudad',
    description:
      'Sales de una reunión y llegas a cenar. La transmisión automática facilita el tráfico; la cámara y los sensores te ayudan a estacionarte.',
    image: ASSETS.cityDusk,
    imageAlt: 'INEOS Grenadier Station Wagon azul marino estacionada en avenida urbana moderna',
  },
  {
    id: 'sabado',
    dayLabel: 'Sábado',
    title: 'Sábado de aventura',
    description:
      'Cargas el equipo y tomas camino hacia Valle de Bravo, Los Altos de Jalisco o Potrero Chico. Al terminar el asfalto, la tracción 4x4 permanente, la altura libre y el bloqueo central te dan confianza para continuar.',
    image: ASSETS.offroadMexico,
    imageAlt: 'INEOS Grenadier Station Wagon azul marino en camino rocoso de montaña rodeado de bosque',
  },
];

export interface VersionSpec {
  id: VehicleVersion;
  name: string;
  tagline: string;
  highlight: string;
  features: string[];
  ctaText: string;
  image: string;
  imageAlt: string;
}

export const VERSIONS_DATA: VersionSpec[] = [
  {
    id: 'fieldmaster',
    name: 'Fieldmaster',
    tagline: 'Para viajar con más confort',
    highlight: 'Sonido premium, ventanillas Safari y piso alfombrado',
    features: [
      'Sistema de sonido premium y detalles interiores en piel',
      'Ventanillas Safari abatibles para luz natural y ventilación en ruta',
      'Piso alfombrado de acabado refinado para trayectos largos',
      'Tracción 4x4 permanente con bloqueo de diferencial central',
    ],
    ctaText: 'Elegir Fieldmaster',
    image: ASSETS.fieldmaster,
    imageAlt: 'INEOS Grenadier Station Wagon edición Fieldmaster con ventanillas Safari abiertas',
  },
  {
    id: 'trialmaster',
    name: 'Trialmaster',
    tagline: 'Para terreno más exigente',
    highlight: 'Tres bloqueos de diferencial, toma de aire elevada y piso de uso rudo',
    features: [
      'Tres bloqueos de diferencial (delantero, central y trasero)',
      'Toma de aire elevada tipo snorkel para polvo intenso y vadeo profundo',
      'Piso de uso rudo lavable con válvulas de drenaje integradas',
      'Batería auxiliar y preinstalación eléctrica para equipo de expedición',
    ],
    ctaText: 'Elegir Trialmaster',
    image: ASSETS.trialmaster,
    imageAlt: 'INEOS Grenadier Station Wagon edición Trialmaster en cañón rocoso con toma de aire elevada',
  },
];

export const CONVERSION_BENEFITS = {
  title: 'Hecha para quien quiere más que un SUV de ciudad',
  items: [
    {
      lead: 'Una camioneta, dos vidas',
      detail: 'ciudad entre semana y aventura al salir.',
    },
    {
      lead: 'Capacidad real',
      detail: 'chasis de largueros, ejes rígidos y 4x4 permanente.',
    },
    {
      lead: 'Desempeño',
      detail: 'motor BMW de 6 cilindros, 282 hp y 450 Nm.',
    },
    {
      lead: 'Confort',
      detail: 'piel, asientos delanteros con calefacción y asistentes de estacionamiento.',
    },
    {
      lead: 'Distinción',
      detail: 'una propuesta distinta a las SUV de lujo habituales.',
    },
    {
      lead: 'Tranquilidad',
      detail: 'garantía de 5 años o 100,000 km.',
    },
  ],
};

export const HERITAGE_CONTENT = {
  kicker: 'La historia del Grenadier',
  title: 'Nacida en un pub. Hecha para más.',
  body: 'La idea surgió en 2017 en The Grenadier, un pub de Londres, donde Sir Jim Ratcliffe, presidente de INEOS y apasionado de los 4x4, bocetó en una servilleta un todoterreno utilitario construido para el uso real.',
  subNote: 'Diseño británico · Ingeniería alemana · Producción en Hambach · Garantía de 5 años o 100,000 km',
  image: ASSETS.pubHeritage,
  imageAlt: 'Boceto de diseño 4x4 y brújula sobre mesa de madera en el pub londinense The Grenadier',
  milestones: [
    {
      year: '2017',
      title: 'Un pub y un boceto',
      detail:
        'En el pub londinense The Grenadier, Sir Jim Ratcliffe traza la idea de recuperar el espíritu de los 4x4 auténticos.',
    },
    {
      year: '2018',
      title: 'Nace INEOS Automotive',
      detail:
        'Se reúne en Stuttgart un equipo de 200 ingenieros para combinar carácter británico con precisión de ingeniería alemana.',
    },
    {
      year: '2019',
      title: 'Nombre y socios clave',
      detail:
        'La comunidad global elige el nombre Grenadier; se integran Magna Steyr, motores BMW de 6 cilindros y transmisiones ZF.',
    },
    {
      year: '2020 – Hoy',
      title: 'Hambach y llegada a México',
      detail:
        'Se presenta el diseño definitivo, inicia la producción en Francia y aterriza en México probado en rutas off-road locales.',
    },
  ],
};

export interface NewsPost {
  id: string;
  category: string;
  title: string;
  excerpt: string;
  image: string;
  imageAlt: string;
  url: string;
}

export const NEWS_CONTENT = {
  kicker: 'Blog INEOS Grenadier México',
  title: 'Noticias y guías 4x4',
  subtitle:
    'Historias técnicas, equipamiento de expedición y análisis para aprovechar al máximo tu Grenadier en México.',
  posts: [
    {
      id: 'utility-belt',
      category: 'Equipamiento',
      title: 'Utility Belt: carga modular para expediciones reales',
      excerpt:
        'Conoce cómo funciona el cinturón utilitario exterior e interior con argollas de amarre para sujetar accesorios de campamento, recuperación y carga directa a la carrocería.',
      image: ASSETS.blogUtilityBelt,
      imageAlt: 'Detalle del riel utilitario Utility Belt montado en el lateral del INEOS Grenadier con correas de expedición',
      url: 'https://ineosgrenadier.com.mx/blog',
    },
    {
      id: 'ingenieria-tren-motriz',
      category: 'Ingeniería',
      title: 'Motor BMW de 6 cilindros, transmisión ZF y ejes rígidos',
      excerpt:
        'Un vistazo profundo al chasis de largueros, los ejes rígidos Carraro y la calibración mecánica de 282 hp pensada para ofrecer torque disponible en cualquier terreno.',
      image: ASSETS.blogEngineering,
      imageAlt: 'Chasis de largueros con ejes rígidos Carraro y motor de seis cilindros en línea del INEOS Grenadier',
      url: 'https://ineosgrenadier.com.mx/blog',
    },
    {
      id: 'lujo-funcional-mexico',
      category: 'Guía comparativa',
      title: 'Lujo funcional y comparativa: Station Wagon frente a Quartermaster',
      excerpt:
        'Descubre el equilibrio entre acabados interiores de alta gama y desempeño fuera del camino, además de cómo elegir entre Station Wagon y pick-up según tu rutina.',
      image: ASSETS.blogLuxuryMexico,
      imageAlt: 'INEOS Grenadier Station Wagon estacionada frente a residencia arquitectónica moderna al anochecer',
      url: 'https://ineosgrenadier.com.mx/blog',
    },
  ] as NewsPost[],
};

export interface CockpitHotspot {
  id: 'overhead' | 'speedo' | 'infotainment' | 'compass' | 'toot';
  label: string;
  title: string;
  description: string;
  xPct: number;
  yPct: number;
  popoverSide: 'below' | 'above-left' | 'above-right' | 'below-right';
}

export const COCKPIT_CONTENT = {
  kicker: 'Interior Station Wagon',
  title: 'Cabina diseñada para tener el control en cada ruta',
  subtitle:
    'Mandos físicos inspirados en la aviación y tecnología funcional pensada para operarse con claridad tanto en ciudad como fuera del asfalto.',
  hint: 'Selecciona cualquier punto + sobre la imagen para abrir el detalle.',
  image: ASSETS.cockpitInterior,
  imageAlt:
    'Interior de la cabina del INEOS Grenadier Station Wagon con panel de control superior, pantalla táctil de 12.3 pulgadas, brújula analógica y volante multifunción',
  hotspots: [
    {
      id: 'overhead',
      label: 'Panel superior',
      title: 'Panel de control superior',
      description:
        'Inspirado en la aviación, ubica al alcance de la mano los bloqueos de diferencial, modo vadeo y control de descenso, además de interruptores auxiliares precableados para barra de luces o cabestrante.',
      xPct: 42.2,
      yPct: 7.61,
      popoverSide: 'below',
    },
    {
      id: 'speedo',
      label: 'Panel digital',
      title: 'Instrumentación digital despejada',
      description:
        'Al prescindir de un cuadro tradicional detrás del volante, despeja la visibilidad frontal e integra velocidad, marcha seleccionada, autonomía y estado de tracción en el costado izquierdo de la pantalla.',
      xPct: 43.77,
      yPct: 53.25,
      popoverSide: 'above-left',
    },
    {
      id: 'infotainment',
      label: 'Pantalla 12.3"',
      title: 'Pantalla táctil de 12.3" y Pathfinder',
      description:
        'Integra Apple CarPlay y Android Auto inalámbricos junto con la navegación todoterreno Pathfinder para registrar rutas y coordenadas en zonas sin señal celular.',
      xPct: 56.82,
      yPct: 52.7,
      popoverSide: 'above-right',
    },
    {
      id: 'compass',
      label: 'Brújula y consola',
      title: 'Brújula con altímetro y consola física',
      description:
        'Brújula analógica central acompañada de botones y perillas mecánicas espaciadas para operarse con precisión incluso usando guantes o en terreno irregular.',
      xPct: 52.9,
      yPct: 62.52,
      popoverSide: 'below-right',
    },
    {
      id: 'toot',
      label: 'Botón Toot',
      title: 'Botón «Toot» en el volante',
      description:
        'Un segundo claxon de tono suave y amigable pensado para advertir con cortesía a ciclistas, peatones o fauna en el camino sin recurrir a la bocina principal.',
      xPct: 34.68,
      yPct: 67.97,
      popoverSide: 'above-left',
    },
  ] as CockpitHotspot[],
};

export interface FaqItem {
  question: string;
  answer: string;
}

export const FAQ_CONTENT = {
  kicker: 'Antes de agendar',
  title: 'Resolvemos tus dudas',
  subtitle:
    'Información clave sobre precios, dimensiones, consumo, garantía y opciones de compra en México.',
  items: [
    {
      question: '¿Cuánto cuesta la Station Wagon?',
      answer:
        'La versión Fieldmaster tiene precio desde $1,899,000 MXN. Consulta el precio de la versión Trialmaster con un asesor.',
    },
    {
      question: '¿Qué garantía y servicio tiene?',
      answer:
        'Garantía de 5 años o 100,000 km y servicio certificado. El intervalo de mantenimiento es de 1 año.',
    },
    {
      question: '¿Sirve para usarla diario en la ciudad?',
      answer:
        'Sí. Cuenta con transmisión automática, cámara de reversa y sensores delanteros y traseros. Mide 4.86 m de largo y 2.05 m de alto: revisa la altura de tu estacionamiento.',
    },
    {
      question: '¿Cuántos pasajeros viajan?',
      answer:
        'Nuestro diseño cuenta con una arquitectura de cinco plazas, asegurando un amplio espacio interior y libertad de movimiento. Como un auténtico SUV todoterreno 5 puertas, garantiza un acceso práctico al área de carga y un habitáculo climatizado donde el confort es prioridad durante cada expedición.',
    },
    {
      question: '¿Cuánto consume?',
      answer:
        'En ciclo combinado, 15.7 litros por cada 100 km (cerca de 6.4 km/l), según la ficha técnica.',
    },
    {
      question: '¿Qué formas de compra hay?',
      answer:
        '36 meses sin intereses con el 50% de enganche y planes de arrendamiento, sujetos a términos y condiciones.',
    },
  ] as FaqItem[],
};
