import type { Category } from './categories';
import { categories } from './categories';

const overrides: Record<string, Partial<Category>> = {
  'real-estate-agency': {
    name: 'Agencia inmobiliaria',
    nameEs: 'Agencia inmobiliaria',
    classification: 'Empresas y Oficinas',
    classificationEn: 'Empresas y Oficinas',
    tagline: 'Agencias profesionales que acompañan tu proceso inmobiliario.',
    description:
      'Las agencias inmobiliarias en Samaná ofrecen servicios integrales: publicación de propiedades, representación de compradores y vendedores, análisis de mercado y apoyo en la negociación. Conocen el mercado local y ayudan a navegar la compra, venta o alquiler con mayor seguridad.',
    typicalServices: [
      'Representación de compradores y vendedores',
      'Búsqueda y preselección de propiedades',
      'Precios de mercado y análisis comparativo',
      'Marketing de la propiedad y fotografía',
      'Negociación y gestión de ofertas',
      'Coordinación del cierre con abogados y notarios',
      'Apoyo en reubicación y alquileres',
    ],
    howToChoose: [
      'Pida transacciones recientes en la zona o edificio específico que le interesa.',
      'Confirme a quién representa la agencia y solicite un acuerdo escrito de honorarios antes de ver propiedades.',
      'Verifique que puedan explicar con claridad título, deslinde y pasos del cierre, no solo mostrar listados.',
      'Pregunte por atención bilingüe si compra desde el extranjero y no podrá asistir a cada cita.',
    ],
    faqs: [
      {
        q: '¿Cuánto cobra una agencia inmobiliaria en Samaná?',
        a: 'La comisión es negociable y suele pagarla el vendedor en una reventa estándar, normalmente entre 3% y 6%. La representación del comprador, los alquileres y las ventas de proyectos pueden tener condiciones distintas. Solicite siempre la estructura de honorarios por escrito antes de comprometerse.',
      },
      {
        q: '¿Necesito una agencia inmobiliaria para comprar propiedad en Samaná?',
        a: 'No es obligatorio legalmente, pero una buena agencia local ahorra tiempo en búsqueda, análisis de precios y negociación. Aun así, debe contratar un abogado independiente para verificar el título y gestionar el cierre.',
      },
      {
        q: '¿Cómo verifico que una agencia inmobiliaria es confiable?',
        a: 'Pida dirección física de oficina, referencias recientes, ejemplos de operaciones cerradas y credenciales profesionales claras. Desconfíe de quien presione para pagar un depósito antes de ver el título y recibir asesoría legal independiente.',
      },
    ],
  },
  'real-estate-agent': {
    name: 'Agente inmobiliario',
    nameEs: 'Agente inmobiliario',
    classification: 'Asesores e Independientes',
    classificationEn: 'Asesores e Independientes',
    tagline: 'Experiencia personal para tus necesidades inmobiliarias.',
    description:
      'Los agentes inmobiliarios independientes en Samaná ofrecen atención personalizada y servicio uno a uno. Con conocimiento local y contactos del sector, ayudan a encontrar la propiedad adecuada o a vender al mejor precio.',
    typicalServices: [
      'Búsqueda personalizada de propiedades',
      'Presentación de oportunidades fuera de mercado',
      'Asesoría sobre barrios y edificios',
      'Precios y comercialización para vendedores',
      'Coordinación de visitas',
      'Negociación de ofertas',
      'Referencias a abogados, topógrafos y contratistas',
    ],
    howToChoose: [
      'Pregunte cuántas transacciones cerró en los últimos 12 meses y en qué zonas.',
      'Confirme si trabaja de forma independiente o bajo una agencia, y quién paga sus honorarios.',
      'Evalúe su conocimiento local con preguntas concretas sobre accesos, servicios, reglamento de condominio y demanda de reventa.',
      'Solicite referencias de compradores o vendedores recientes con necesidades similares.',
    ],
    faqs: [
      {
        q: '¿Cuál es la diferencia entre un agente y una agencia en Samaná?',
        a: 'Un agente independiente suele ofrecer un servicio más personal y cercano, y puede trabajar solo o bajo una marca pequeña. Una agencia tiene equipo, mayor inventario de propiedades y más capacidad de respaldo. La elección depende del tipo de propiedad y del nivel de acompañamiento que necesite.',
      },
      {
        q: '¿Debo usar un agente del comprador?',
        a: 'Un agente del comprador puede ayudar a comparar propiedades, negociar y evitar pagar de más, sobre todo si no conoce el mercado local. Aclare por escrito a quién representa cada parte y cómo se compensa al agente.',
      },
      {
        q: '¿Cómo puedo revisar el historial de un agente?',
        a: 'Pida operaciones cerradas recientes, referencias de clientes y ejemplos de propiedades vendidas o alquiladas. Verifique su presencia online y reseñas, y no dependa solo de historias de éxito autoinformadas.',
      },
    ],
  },
  'real-estate-developer': {
    name: 'Promotora inmobiliaria',
    nameEs: 'Promotora inmobiliaria',
    classification: 'Desarrollo y Proyectos',
    classificationEn: 'Desarrollo y Proyectos',
    tagline: 'Construyendo el futuro de Samaná.',
    description:
      'Las promotoras inmobiliarias en Samaná están transformando el paisaje con comunidades residenciales, condominios y proyectos de uso mixto. Gestionan desde la adquisición de terrenos hasta la construcción y venta, ofreciendo oportunidades de inversión en uno de los mercados de mayor crecimiento del Caribe.',
    typicalServices: [
      'Adquisición de terrenos y estudios de viabilidad',
      'Diseño del proyecto y permisos',
      'Construcción y entrega',
      'Ventas en preventa',
      'Financiamiento y planes de pago',
      'Transición a administración de propiedades',
      'Garantía y soporte posventa',
    ],
    howToChoose: [
      'Revise proyectos terminados de la promotora y visite al menos uno en persona.',
      'Solicite el permiso de construcción, aprobaciones ambientales y título del terreno del proyecto.',
      'Revise en el contrato el calendario de pagos, fecha de entrega, penalidades y garantías.',
      'Confirme quién administrará el proyecto después de la entrega y cuáles serán las cuotas de mantenimiento.',
    ],
    faqs: [
      {
        q: '¿Es seguro comprar en preventa en Samaná?',
        a: 'La preventa puede ofrecer mejores precios y planes de pago, pero conlleva riesgo de entrega y terminación. Protéjase verificando el historial de la promotora, permisos y título, revisando el contrato con un abogado y evitando pagos grandes sin recibo.',
      },
      {
        q: '¿Qué debe incluir un contrato de preventa?',
        a: 'Debe especificar unidad, acabados, fecha de entrega, calendario de pagos, penalidades por retraso, garantías, obligaciones de mantenimiento y el proceso para resolver defectos. Pida una versión en español y una traducción independiente si no domina el idioma.',
      },
      {
        q: '¿Cuánto debo presupuestar además del precio de compra?',
        a: 'Considere costos de cierre, mobiliario, cuotas de mantenimiento, impuesto inmobiliario, seguro y cargos por conexiones o mejoras. En preventa, presupueste también ajustes de precio, parqueo o trastero y el costo de mantener la propiedad hasta alquilarla u ocuparla.',
      },
    ],
  },
  'vacation-home-rental': {
    name: 'Alquiler de viviendas vacacionales',
    nameEs: 'Alquiler de viviendas vacacionales',
    classification: 'Alquileres Cortos y Turismo',
    classificationEn: 'Alquileres Cortos y Turismo',
    tagline: 'Tu hogar lejos de casa en el Caribe.',
    description:
      'Los servicios de alquiler vacacional en Samaná gestionan alquileres a corto plazo y por temporada para propietarios y turistas. Desde villas frente al mar hasta refugios en la montaña, ofrecen soluciones gestionadas que generan ingresos al propietario y experiencias memorables al huésped.',
    typicalServices: [
      'Creación de anuncios y fotografía',
      'Precios dinámicos y gestión de calendario',
      'Comunicación con huéspedes y check-in',
      'Limpieza y servicio de ropa de cama',
      'Coordinación de mantenimiento',
      'Informes y pagos al propietario',
      'Apoyo normativo y fiscal',
    ],
    howToChoose: [
      'Solicite ocupación real, tarifa promedio por noche y estados netos de los últimos 12 meses.',
      'Confirme qué incluye la comisión de gestión y qué se cobra por separado.',
      'Verifique cómo gestionan daños, cancelaciones, contracargos y reparaciones de emergencia.',
      'Compruebe que la propiedad esté registrada y cumpla las normas turísticas y fiscales locales.',
    ],
    faqs: [
      {
        q: '¿Cuánto cobran los gestores de alquiler vacacional en Samaná?',
        a: 'Las comisiones de gestión suelen oscilar entre 20% y 30% de los ingresos brutos, según el nivel de servicio y la propiedad. Algunas empresas cobran además configuración, fotografía o recargos de mantenimiento. Pida un cuadro completo de tarifas y un estado de cuenta de ejemplo.',
      },
      {
        q: '¿Cuánto puedo ganar con un alquiler a corto plazo en Las Terrenas?',
        a: 'Los ingresos dependen de ubicación, tamaño, amenidades, reseñas y estacionalidad. Un condominio de dos habitaciones bien ubicado y con gestión profesional puede superar a una villa más grande con mal acceso, pero evalúe con ocupación conservadora e ingresos netos después de comisiones, impuestos y vacancia.',
      },
      {
        q: '¿Necesito licencia para alquileres a corto plazo en República Dominicana?',
        a: 'Las normas de alquiler a corto plazo y las obligaciones fiscales pueden cambiar e incluir registro turístico y declaración de ITBIS. Confirme los requisitos vigentes con un contador local o la autoridad de turismo antes de publicar su propiedad.',
      },
    ],
  },
  'property-management': {
    name: 'Administración de propiedades',
    nameEs: 'Administración de propiedades',
    classification: 'Gestión y Administración',
    classificationEn: 'Gestión y Administración',
    tagline: 'Cuidado experto para tu inversión inmobiliaria.',
    description:
      'Las empresas de administración de propiedades en Samaná gestionan la operación diaria de inmuebles residenciales y comerciales: selección de inquilinos, cobro de alquileres, mantenimiento, reparaciones e informes financieros, para que el propietario disfrute de ingresos pasivos sin complicaciones.',
    typicalServices: [
      'Selección de inquilinos y arrendamiento',
      'Cobro de alquileres y seguimiento de mora',
      'Mantenimiento y coordinación de contratistas',
      'Pago de cuotas de condominio y servicios',
      'Inspecciones de la propiedad',
      'Informes financieros',
      'Administración de entrada y salida de inquilinos',
    ],
    howToChoose: [
      'Pida un estado de cuenta mensual de ejemplo y confirme cómo se aprueban y documentan los gastos.',
      'Aclare la estructura de honorarios: porcentaje del alquiler, tarifa mínima, comisión de arrendamiento y recargos de mantenimiento.',
      'Revise la velocidad de respuesta ante emergencias y quién está disponible fuera de horario.',
      'Pida referencias de propietarios con inmuebles similares y confirme su presencia local.',
    ],
    faqs: [
      {
        q: '¿Cuánto cuesta administrar una propiedad en Samaná?',
        a: 'La administración de alquileres de largo plazo suele oscilar entre 8% y 15% del alquiler mensual, a menudo con una tarifa mínima. La gestión de alquileres a corto plazo suele ser de 20% a 30% de los ingresos brutos. El arrendamiento, las reparaciones y los costos legales pueden cobrarse aparte.',
      },
      {
        q: '¿Qué debe incluir un contrato de administración de propiedades?',
        a: 'Debe definir el alcance de servicios, honorarios, límites de aprobación de reparaciones, frecuencia de informes, plazos de aviso y el proceso para terminar el acuerdo. Solicite un detalle claro de todos los cargos antes de firmar.',
      },
      {
        q: '¿Puede una empresa de administración ayudar si vivo en el extranjero?',
        a: 'Sí. Un gestor local confiable puede encargarse de inquilinos, mantenimiento, inspecciones y pagos mientras usted está fuera. La clave es un reporte claro, gastos documentados y un protocolo de comunicación que le resulte cómodo.',
      },
    ],
  },
  'real-estate-consultant': {
    name: 'Consultor inmobiliario',
    nameEs: 'Consultor inmobiliario',
    classification: 'Asesoría y Estrategia',
    classificationEn: 'Asesoría y Estrategia',
    tagline: 'Asesoría estratégica para decisiones inmobiliarias más inteligentes.',
    description:
      'Los consultores inmobiliarios en Samaná ofrecen análisis experto, investigación de mercado y orientación estratégica para inversores, desarrolladores y propietarios. Ayudan a tomar decisiones informadas sobre compra, venta, desarrollo o inversión en bienes raíces.',
    typicalServices: [
      'Investigación de mercado y barrios',
      'Estrategia de inversión y modelado financiero',
      'Análisis de mejor y mayor uso',
      'Viabilidad de desarrollo',
      'Coordinación de debida diligencia',
      'Planificación de portafolio y salida',
      'Apoyo en negociación',
    ],
    howToChoose: [
      'Pida un alcance de trabajo por escrito y las fuentes de datos que utilizará.',
      'Confirme si es independiente o si recibe comisiones de desarrolladores o agencias.',
      'Solicite ejemplos de trabajos anteriores y referencias de clientes institucionales o privados.',
      'Asegúrese de que el análisis incluya escenarios adversos, no solo proyecciones optimistas.',
    ],
    faqs: [
      {
        q: '¿Qué hace un consultor inmobiliario en Samaná?',
        a: 'Un consultor ayuda a compradores, desarrolladores e inversores a decidir con datos de mercado, modelado financiero y debida diligencia local. El trabajo puede ir desde la revisión de una propiedad hasta un estudio completo de viabilidad de desarrollo.',
      },
      {
        q: '¿Cuánto cuesta un consultor inmobiliario?',
        a: 'Los honorarios varían según el alcance y suelen cotizarse como tarifa fija por proyecto o por hora/día. Si se trata de asesoría de inversión, aclare si existe comisión o referido y pida un alcance escrito antes de comenzar.',
      },
      {
        q: '¿Cuándo debo contratar un consultor en lugar de un agente?',
        a: 'Use un agente cuando necesite ayuda para encontrar o vender una propiedad concreta. Use un consultor cuando necesite análisis independiente, estrategia de desarrollo, asesoría de portafolio o una segunda opinión antes de un compromiso importante.',
      },
    ],
  },
  'apartment-complex': {
    name: 'Complejo de apartamentos',
    nameEs: 'Complejo de apartamentos',
    classification: 'Proyectos y Ubicaciones',
    classificationEn: 'Proyectos y Ubicaciones',
    tagline: 'Espacios modernos para vivir en el paraíso.',
    description:
      'Los complejos de apartamentos en Samaná van desde edificios residenciales accesibles hasta condominios de lujo frente al mar. Estos desarrollos ofrecen amenidades como piscina, gimnasio, seguridad y parqueo, y son populares entre residentes e inversores en propiedades vacacionales.',
    typicalServices: [
      'Seguridad 24/7 y control de acceso',
      'Mantenimiento de piscina, gimnasio y áreas comunes',
      'Parqueo y trasteros',
      'Gestión de residuos y servicios',
      'Coordinación del seguro del edificio',
      'Administración de alquiler a corto plazo',
      'Planificación del fondo de reserva',
    ],
    howToChoose: [
      'Revise el presupuesto de mantenimiento, el fondo de reserva y posibles cuotas extraordinarias pendientes.',
      'Pregunte qué porcentaje de unidades está ocupado por propietarios y si se permiten alquileres a corto plazo.',
      'Compruebe presión de agua, respaldo de generador, internet y parqueo antes de comprar.',
      'Lea el reglamento de condominio y confirme el proceso para remodelaciones y alquileres.',
    ],
    faqs: [
      {
        q: '¿Cómo son las cuotas de mantenimiento en los complejos de Samaná?',
        a: 'Las cuotas mensuales varían mucho según amenidades y tamaño del edificio, normalmente desde unos US$100–$400 en edificios estándar y más en complejos premium frente al mar. Pregunte siempre qué cubre la cuota y si el fondo de reserva está financiado.',
      },
      {
        q: '¿Puedo alquilar un apartamento a corto plazo en Samaná?',
        a: 'Depende del reglamento del condominio y de cada edificio. Algunos complejos permiten alquileres a corto plazo, otros los restringen o exigen registro. Confirme las reglas por escrito antes de comprar con fines de alquiler.',
      },
      {
        q: '¿Qué debo revisar en un edificio de apartamentos?',
        a: 'Revise las finanzas del condominio, fondo de reserva, seguro, historial de mantenimiento, seguridad, respaldo de agua y energía, y obras previstas. Hable con propietarios y revise las actas de reuniones recientes si están disponibles.',
      },
    ],
  },
  'home-builder': {
    name: 'Constructor de viviendas',
    nameEs: 'Constructor de viviendas',
    classification: 'Construcción',
    classificationEn: 'Construcción',
    tagline: 'Casas a medida construidas según tu visión.',
    description:
      'Los constructores de viviendas en Samaná edifican propiedades residenciales a medida, desde casas familiares modestas hasta villas de lujo. Gestionan diseño, permisos, construcción y acabados, con materiales y mano de obra locales adaptados al clima caribeño.',
    typicalServices: [
      'Coordinación de diseño y permisos',
      'Preparación del sitio y cimentación',
      'Obra estructural y acabados',
      'Instalación eléctrica, plomería y aire acondicionado',
      'Piscina y obras exteriores',
      'Gestión de proyecto',
      'Garantía y corrección de defectos',
    ],
    howToChoose: [
      'Visite al menos un proyecto terminado y hable con el propietario sobre calidad y servicio posventa.',
      'Solicite un presupuesto detallado por partidas, hitos de pago y un cronograma realista.',
      'Confirme quién es responsable de permisos, inspecciones y conexiones de servicios.',
      'Obtenga una garantía por escrito y un mecanismo de retención por defectos después de la entrega.',
    ],
    faqs: [
      {
        q: '¿Cuánto cuesta construir una casa en Samaná?',
        a: 'Como referencia orientativa, la construcción estándar suele comenzar alrededor de US$400–$800 por metro cuadrado, mientras que los acabados de alta gama y sitios complejos pueden superar US$1,000–$1,500 por metro cuadrado. El acceso, la topografía, los materiales importados y la piscina u obras exteriores afectan mucho el costo final.',
      },
      {
        q: '¿Cómo se paga normalmente a los constructores en República Dominicana?',
        a: 'La mayoría usa pagos por hitos, a menudo con un anticipo de movilización y pagos posteriores según avance la obra. Evite pagar sumas grandes antes de verificar el avance y conserve recibos e informes firmados por cada pago.',
      },
      {
        q: '¿Necesito arquitecto y permisos?',
        a: 'Sí. Un arquitecto o ingeniero autorizado debe preparar y firmar los planos, y el proyecto debe contar con los permisos municipales y ambientales requeridos. Confirme quién se encarga de obtenerlos antes de iniciar la obra.',
      },
    ],
  },
  'real-estate-attorney': {
    name: 'Abogado inmobiliario',
    nameEs: 'Abogado inmobiliario',
    classification: 'Servicios Legales',
    classificationEn: 'Servicios Legales',
    tagline: 'Protección legal para tu transacción inmobiliaria.',
    description:
      'Los abogados inmobiliarios en Samaná brindan servicios legales esenciales para transacciones de propiedad: búsqueda de título, revisión de contratos, apoyo en el cierre y resolución de disputas. Aseguran que la inversión esté protegida legalmente y que todos los procedimientos cumplan la ley dominicana.',
    typicalServices: [
      'Búsqueda de título y revisión de certificado',
      'Verificación de deslinde y linderos',
      'Redacción y revisión de contratos',
      'Cierre y notarización',
      'Impuesto de transferencia y registro',
      'Poder notarial para compradores en el extranjero',
      'Apoyo en disputas y herencias',
    ],
    howToChoose: [
      'Elija un abogado independiente del vendedor, desarrollador o agencia.',
      'Pida un alcance escrito, estimado de honorarios y cronograma antes de comenzar.',
      'Confirme que tenga experiencia con el tipo de propiedad y el municipio específicos.',
      'Nunca envíe fondos a una cuenta personal sin instrucción escrita clara y recibo.',
    ],
    faqs: [
      {
        q: '¿Cuánto cuesta un abogado inmobiliario en Samaná?',
        a: 'En una transacción residencial estándar, los honorarios legales suelen oscilar entre US$500 y US$1,500, más impuestos y costos de registro. Asuntos complejos de título, proyectos de desarrollo o litigios pueden costar más. Solicite un presupuesto escrito y aclare qué incluye.',
      },
      {
        q: '¿Qué implica una búsqueda de título en República Dominicana?',
        a: 'El abogado revisa el certificado de título en el Registro de Títulos, verifica gravámenes, hipotecas, anotaciones e historial de propiedad, y confirma que el vendedor tiene capacidad legal para vender. Normalmente se necesita un deslinde para confirmar que los límites físicos coinciden con el título.',
      },
      {
        q: '¿Puedo comprar propiedad desde el extranjero usando un poder?',
        a: 'Sí, pero el poder debe otorgarse correctamente, apostillarse o legalizarse, y traducirse si es necesario. Su abogado debe confirmar el texto exacto y los requisitos de registro antes de firmar cualquier documento a distancia.',
      },
    ],
  },
  'real-estate-appraiser': {
    name: 'Tasador inmobiliario',
    nameEs: 'Tasador inmobiliario',
    classification: 'Valuación y Peritaje',
    classificationEn: 'Valuación y Peritaje',
    tagline: 'Valuaciones inmobiliarias precisas y confiables.',
    description:
      'Los tasadores inmobiliarios en Samaná realizan valuaciones profesionales para compra, venta, financiamiento y fines legales. Su experiencia en las condiciones del mercado local garantiza evaluaciones precisas y justas de propiedades residenciales y comerciales.',
    typicalServices: [
      'Valuación de mercado residencial',
      'Avalúo comercial y de terrenos',
      'Informes para bancos y financiamiento',
      'Valuaciones para sucesiones y procesos legales',
      'Valores de reposición para seguros',
      'Análisis de alquiler e inversión',
      'Informes de peritaje',
    ],
    howToChoose: [
      'Confirme las credenciales del tasador y su experiencia con el tipo de propiedad y ubicación.',
      'Pida un informe escrito que explique las ventas comparables, ajustes y supuestos.',
      'Aclare si el informe es para uso interno, financiamiento, procesos judiciales o impuestos.',
      'Verifique que el tasador inspeccione la propiedad en persona y no dependa solo de fotos.',
    ],
    faqs: [
      {
        q: '¿Cuánto cuesta una tasación de propiedad en Samaná?',
        a: 'Una tasación residencial estándar suele costar entre US$200 y US$500 según tamaño, complejidad y traslado. Los trabajos comerciales, de desarrollo o litigio se cotizan por separado.',
      },
      {
        q: '¿Por qué necesito una tasación?',
        a: 'Una tasación ofrece una opinión independiente de valor para compra, venta, financiamiento, seguro, sucesión o disputas legales. También ayuda a evitar pagar de más en un mercado donde los precios de oferta varían mucho.',
      },
      {
        q: '¿Cuánto tarda una tasación?',
        a: 'Una tasación residencial estándar suele completarse en 3–7 días hábiles tras la inspección, según la disponibilidad de documentos y la complejidad de la propiedad.',
      },
    ],
  },
};

export const categoriesEs: Category[] = categories.map((category) => ({
  ...category,
  ...(overrides[category.slug] ?? {}),
}));

export function getCategoryEsBySlug(slug: string): Category | undefined {
  return categoriesEs.find((category) => category.slug === slug);
}
