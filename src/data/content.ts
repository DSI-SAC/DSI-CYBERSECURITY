export interface SolutionItem {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  badge: string;
  image: string;
  imageAlt?: string;
  seoTitle?: string;
  seoDescription?: string;
  shortDesc: string;
  businessBenefit: string;
  fullDesc: string;
  bulletPoints: string[];
  keyMetrics: { label: string; value: string }[];
  deliverables: string[];
  faqs: { q: string; a: string }[];
}

export const SOLUTIONS_DATA: SolutionItem[] = [
  {
    id: 'proteccion-informacion',
    slug: 'proteccion-informacion',
    badge: 'Protección de Datos',
    image: '/assets/images/sol_backup_vault.jpg',
    imageAlt: 'Protección de información empresarial y respaldo de datos en todo el Perú - DSI Cybersecurity',
    seoTitle: 'Protección de Información Empresarial y Backup en todo el Perú | DSI Cybersecurity',
    seoDescription: 'Protección de información empresarial, respaldo de datos híbrido, backup inmutable anti-ransomware y recuperación de datos para empresas en todo el Perú.',
    title: 'Protección de información',
    subtitle: 'Respaldo de datos empresarial, backup híbrido e inmutable y recuperación ante pérdida de información.',
    shortDesc: 'Respaldo inmutable y copias híbridas para proteger los datos críticos de su empresa en todo el Perú.',
    businessBenefit: 'Evita que un ataque de ransomware, fallo de servidores o borrado accidental comprometa los datos contables, comerciales y operativos de su negocio.',
    fullDesc: 'Implementamos respaldos de información y copias de seguridad híbridas para empresas en todo el Perú. Sus bases de datos, sistemas de facturación o ERP y archivos importantes se resguardan de forma local y en la nube con protección contra modificación o borrado.',
    bulletPoints: [
      'Respaldo inmutable local y en la nube para reducir el impacto del ransomware.',
      'Esquema híbrido práctico (regla 3-2-1) para servidores, equipos clave y nube.',
      'Copias programadas, historial de versiones y control de acceso a los respaldos.',
      'Pruebas periódicas de restauración para confirmar que los datos se recuperan bien.'
    ],
    keyMetrics: [
      { label: 'Esquema de respaldo', value: 'Híbrido 3-2-1' },
      { label: 'Cifrado de copias', value: 'Extremo a extremo' },
      { label: 'Frecuencia de copia', value: 'Según el negocio' },
      { label: 'Defensa de copias', value: 'Inmutable' }
    ],
    deliverables: [
      'Revisión de archivos, bases de datos y sistemas críticos del negocio',
      'Configuración de respaldos automáticos (Local + Nube)',
      'Reglas de retención y protección de copias contra borrado',
      'Guía de recuperación de datos y prueba de restauración'
    ],
    faqs: [
      {
        q: '¿Cómo protege el respaldo inmutable a la empresa frente a un ataque de ransomware?',
        a: 'El ransomware suele buscar dañar o borrar las copias de seguridad antes de cifrar los archivos del trabajo. Con respaldos inmutables, las copias quedan protegidas contra alteración o eliminación durante el plazo definido, permitiendo recuperar información limpia.'
      },
      {
        q: '¿Qué sistemas y archivos empresariales pueden incluirse en el respaldo de datos?',
        a: 'Podemos respaldar bases de datos (SQL Server, PostgreSQL, MySQL), sistemas contables o ERP, carpetas compartidas, máquinas virtuales y documentos clave según la prioridad de cada área.'
      },
      {
        q: '¿El respaldo de información interrumpe o vuelve lenta la red de la empresa?',
        a: 'No. Se configuran copias incrementales ligeras y horarios programados para no afectar el trabajo diario del equipo.'
      }
    ]
  },
  {
    id: 'ciberseguridad',
    slug: 'ciberseguridad',
    badge: 'Defensa Activa',
    image: '/assets/images/sol_cyber_soc.jpg',
    imageAlt: 'Seguridad informática para empresas y protección de equipos en todo el Perú - DSI Cybersecurity',
    seoTitle: 'Seguridad Informática para Empresas en todo el Perú | DSI Cybersecurity',
    seoDescription: 'Seguridad informática para empresas en todo el Perú: protección de equipos (EDR), prevención de ransomware, seguridad de correo y control de amenazas.',
    title: 'Seguridad informática',
    subtitle: 'Protección práctica de computadoras, servidores y correo corporativo frente a virus, ransomware y phishing.',
    shortDesc: 'Defensa activa para equipos de trabajo, servidores y correo empresarial en todo el Perú.',
    businessBenefit: 'Ayuda a detener amenazas digitales, correos engañosos y accesos indebidos antes de que paralicen el trabajo o comprometan información del negocio.',
    fullDesc: 'Brindamos seguridad informática para empresas en todo el Perú con protección centralizada para computadoras, servidores y correo corporativo. Buscamos detectar y frenar comportamientos sospechosos, malware moderno y campañas de phishing de forma ordenada.',
    bulletPoints: [
      'Protección por comportamiento en computadoras y servidores frente a amenazas actuales.',
      'Aislamiento rápido de un equipo ante actividad sospechosa para proteger al resto de la red.',
      'Filtros y controles para correo corporativo frente a phishing, enlaces engañosos y suplantación.',
      'Control de dispositivos USB y programas no autorizados en los equipos de la empresa.'
    ],
    keyMetrics: [
      { label: 'Protección de equipos', value: 'EDR / Antimalware' },
      { label: 'Respuesta ante alertas', value: 'Rápida y guiada' },
      { label: 'Seguridad de correo', value: 'Anti-Phishing' },
      { label: 'Administración', value: 'Centralizada' }
    ],
    deliverables: [
      'Instalación y configuración en computadoras y servidores clave',
      'Panel centralizado para revisar el estado de protección de los equipos',
      'Reglas básicas de control de dispositivos y aplicaciones',
      'Resumen periódico del estado de seguridad y bloqueos relevantes'
    ],
    faqs: [
      {
        q: '¿Por qué un antivirus básico no basta para proteger a una empresa?',
        a: 'Las amenazas actuales usan técnicas más variadas y correos engañosos que un antivirus básico puede pasar por alto. Una solución empresarial vigila comportamientos anómalos y ayuda a contener el problema a tiempo.'
      },
      {
        q: '¿La seguridad informática cubre a quienes trabajan de forma remota o desde otras ciudades?',
        a: 'Sí. La protección acompaña al equipo corporativo dentro de la oficina, en casa o en cualquier sede del país con conexión a internet.'
      },
      {
        q: '¿Cómo ayudan a reducir fraudes y suplantación en el correo corporativo?',
        a: 'Aplicamos filtros antiphishing, revisión de adjuntos y enlaces sospechosos, y recomendaciones prácticas para que el equipo detecte intentos de fraude.'
      }
    ]
  },
  {
    id: 'continuidad',
    slug: 'continuidad',
    badge: 'Resiliencia Operativa',
    image: '/assets/images/sol_continuity_hardware.jpg',
    imageAlt: 'Continuidad de negocio y recuperación ante desastres en todo el Perú - DSI Cybersecurity',
    seoTitle: 'Continuidad de Negocio y Recuperación ante Desastres en todo el Perú | DSI Cybersecurity',
    seoDescription: 'Planes prácticos de continuidad de negocio, recuperación ante desastres y respaldo operativo para evitar paradas en empresas de todo el Perú.',
    title: 'Continuidad de negocio',
    subtitle: 'Recuperación ante fallas, respaldo de sistemas críticos y pasos claros para seguir operando.',
    shortDesc: 'Planes concretos y medidas de contingencia para que su empresa en todo el Perú siga operando ante fallas o incidentes.',
    businessBenefit: 'Reduce las horas o días de paralización en ventas, facturación, almacén o atención al cliente cuando ocurre una falla técnica o un incidente digital.',
    fullDesc: 'Ayudamos a empresas en todo el Perú a preparar su continuidad operativa ante fallas de servidores, cortes de energía, errores humanos o incidentes de seguridad. Definimos qué sistemas son prioritarios y cómo volver a ponerlos en marcha de forma ordenada.',
    bulletPoints: [
      'Identificación de procesos y sistemas críticos que no pueden detenerse por mucho tiempo.',
      'Definición de tiempos objetivo de recuperación (RTO y RPO) acordes a cada área.',
      'Esquemas de respaldo y contingencia para restablecer servicios clave.',
      'Pasos claros de actuación para que el equipo sepa qué hacer ante una caída.'
    ],
    keyMetrics: [
      { label: 'Tiempos objetivo', value: 'Definidos por área' },
      { label: 'Enfoque operativo', value: 'Sistemas clave' },
      { label: 'Verificación', value: 'Pruebas periódicas' },
      { label: 'Base técnica', value: 'Buenas prácticas' }
    ],
    deliverables: [
      'Mapa de sistemas y procesos críticos del negocio',
      'Plan práctico de continuidad y recuperación ante fallas',
      'Configuración de respaldo y contingencia acordada',
      'Checklist de actuación y registro de pruebas de recuperación'
    ],
    faqs: [
      {
        q: '¿Cuál es la diferencia entre tener copias de seguridad y tener continuidad de negocio?',
        a: 'La copia de seguridad guarda la información; la continuidad de negocio ordena cómo volver a operar los sistemas y procesos importantes rápido y sin improvisaciones cuando ocurre un problema.'
      },
      {
        q: '¿Cómo se comprueba que el plan funciona antes de una emergencia real?',
        a: 'Hacemos pruebas programadas para validar que los respaldos y pasos de recuperación funcionan en la práctica sin frenar el trabajo del día a día.'
      },
      {
        q: '¿Qué situaciones ayuda a cubrir este enfoque?',
        a: 'Fallas de discos o servidores, daños en archivos o bases de datos, cortes de servicio o incidentes que obliguen a detener temporalmente un sistema.'
      }
    ]
  },
  {
    id: 'gestion-seguridad',
    slug: 'gestion-seguridad',
    badge: 'Gobierno y Control',
    image: '/assets/images/sol_governance_board.jpg',
    imageAlt: 'Gestión de seguridad de la información y control de accesos en todo el Perú - DSI Cybersecurity',
    seoTitle: 'Gestión de Seguridad de la Información y Control de Accesos en Perú | DSI Cybersecurity',
    seoDescription: 'Gestión de seguridad de la información en todo el Perú: control de accesos, doble factor (MFA), políticas claras y prevención de errores humanos.',
    title: 'Gestión de seguridad',
    subtitle: 'Control de accesos, doble factor (MFA), reglas internas claras y buenas prácticas del equipo.',
    shortDesc: 'Orden en accesos, contraseñas y normas internas para reducir riesgos en empresas de todo el Perú.',
    businessBenefit: 'Disminuye incidentes por contraseñas débiles, permisos innecesarios o descuidos cotidianos, dando mayor orden sobre quién accede a qué.',
    fullDesc: 'Ordenamos la gestión de seguridad de la información para empresas en todo el Perú mediante control de accesos, doble factor de autenticación (MFA), permisos por función y pautas sencillas para el equipo. Buscamos seguridad útil y manejable, sin trámites ni procesos pesados.',
    bulletPoints: [
      'Activación de doble factor (MFA) y mejores prácticas en cuentas y correos clave.',
      'Revisión de permisos para que cada persona acceda solo a lo que necesita.',
      'Políticas internas claras y breves sobre uso de equipos, claves e información.',
      'Charlas o pautas prácticas para prevenir fraudes y descuidos comunes.'
    ],
    keyMetrics: [
      { label: 'Control de acceso', value: 'MFA + Permisos' },
      { label: 'Cambios de personal', value: 'Baja ordenada' },
      { label: 'Referencia', value: 'Buenas prácticas' },
      { label: 'Equipo humano', value: 'Pautas prácticas' }
    ],
    deliverables: [
      'Diagnóstico simple de accesos, cuentas y permisos actuales',
      'Propuesta de doble factor (MFA) y orden de accesos por rol',
      'Documento base de políticas internas de seguridad',
      'Material o sesión práctica de prevención para colaboradores'
    ],
    faqs: [
      {
        q: '¿Cómo aplicar medidas de seguridad sin complicar el trabajo diario?',
        a: 'Proponemos controles proporcionados al tamaño de la empresa: doble factor en cuentas sensibles, permisos acordes al puesto y reglas cortas que el equipo pueda cumplir sin fricción.'
      },
      {
        q: '¿Qué pasa con los accesos cuando alguien deja la empresa?',
        a: 'Tener un orden de cuentas y permisos facilita retirar accesos a correos, sistemas y archivos de forma rápida y evitar cuentas olvidadas.'
      },
      {
        q: '¿Sirve para empresas que recién están ordenando su seguridad?',
        a: 'Sí, está pensado justamente para avanzar paso a paso desde lo más urgente y práctico, sin exigir estructuras gigantes desde el primer día.'
      }
    ]
  }
];

export const WORK_PROCESS_STEPS = [
  {
    step: '01',
    title: 'Evaluamos',
    description: 'Revisión clara de sus equipos, respaldos actuales, accesos y puntos más expuestos.',
    details: 'Conversamos sobre cómo trabaja su empresa y revisamos lo esencial para detectar puntos débiles sin tecnicismos innecesarios.'
  },
  {
    step: '02',
    title: 'Diseñamos',
    description: 'Propuesta a la medida de su negocio, priorizando lo crítico y cuidando el presupuesto.',
    details: 'Definimos qué proteger primero, cómo respaldarlo y qué pasos seguir según el tamaño y ritmo real de su operación.'
  },
  {
    step: '03',
    title: 'Protegemos',
    description: 'Implementación ordenada de respaldos, protección de equipos y controles de acceso.',
    details: 'Configuramos y probamos las soluciones buscando no detener la operación diaria de su empresa.'
  },
  {
    step: '04',
    title: 'Acompañamos',
    description: 'Revisión periódica, pruebas de recuperación y ajustes a medida que crece su empresa.',
    details: 'La seguridad se mantiene viva con seguimiento y mejoras continuas conforme cambian sus sistemas y sedes.'
  }
];

export const PILLARS_DATA = [
  {
    number: '01',
    title: 'Protección práctica',
    subtitle: 'Enfocada en las amenazas que más afectan a las empresas.',
    description: 'Ayudamos a prevenir y contener ransomware, phishing, pérdida de archivos y accesos indebidos en equipos y cuentas clave.',
    highlight: 'Prevención y respaldo en lo esencial'
  },
  {
    number: '02',
    title: 'Continuidad operativa',
    subtitle: 'Capacidad para recuperarse rápido ante una falla o incidente.',
    description: 'Copias protegidas y pasos definidos para que su facturación, sistemas y datos vuelvan a estar operativos sin largas pausas.',
    highlight: 'Menos tiempo detenido ante imprevistos'
  },
  {
    number: '03',
    title: 'Escala a su medida',
    subtitle: 'Soluciones claras que crecen con su negocio en todo el Perú.',
    description: 'Comenzamos por lo que su empresa necesita hoy y escalamos por etapas cuando sume más equipos, usuarios o sedes.',
    highlight: 'Sin complejidades ni gastos innecesarios'
  }
];

export interface SectorItem {
  id: string;
  name: string;
  description: string;
  image: string;
  icon: string;
  threatScenario: string;
  solutionApproach: string;
}

export const SECTORS_DATA: SectorItem[] = [
  {
    id: 'comercio',
    name: 'Comercio y distribución',
    description:
      'Soluciones de ciberseguridad para proteger ventas, facturación, inventarios y datos de clientes en comercios y distribuidoras de todo el Perú.',
    image: '/assets/images/sector_commerce.jpg',
    icon: 'Store',
    threatScenario:
      'Pausas en sistemas de venta o facturación, pérdida de información comercial, correos engañosos o accesos no autorizados.',
    solutionApproach:
      'Respaldo periódico de bases de datos, protección de equipos y medidas prácticas para mantener la operación comercial.'
  },
  {
    id: 'industria',
    name: 'Industria',
    description:
      'Protección de equipos, redes internas, información operativa y datos clave para empresas industriales en todo el Perú.',
    image: '/assets/images/sector_industry.jpg',
    icon: 'Factory',
    threatScenario:
      'Incidentes en redes o puestos de trabajo que afecten archivos operativos, sistemas de gestión o continuidad del área.',
    solutionApproach:
      'Protección de equipos, respaldo de información crítica y planes de recuperación ante fallas o incidentes.'
  },
  {
    id: 'logistica',
    name: 'Logística y transporte',
    description:
      'Ciberseguridad para empresas de logística y transporte en todo el Perú que resguardan despachos, almacenes, guías y seguimiento.',
    image: '/assets/images/sector_logistics.jpg',
    icon: 'Truck',
    threatScenario:
      'Pérdida o bloqueo de información de despacho e inventario, interrupciones en sistemas clave o accesos indebidos.',
    solutionApproach:
      'Copias de seguridad confiables, protección de estaciones de trabajo y pautas de recuperación rápida.'
  },
  {
    id: 'servicios',
    name: 'Servicios empresariales',
    description:
      'Protección de documentos, expedientes, información contable, correos y archivos de trabajo para empresas de servicios en todo el Perú.',
    image: '/assets/images/sol_governance_board.jpg',
    icon: 'Briefcase',
    threatScenario:
      'Pérdida accidental de archivos, suplantación por correo, accesos sin control o exposición de información de clientes.',
    solutionApproach:
      'Control de accesos, doble factor, protección de correo y respaldos periódicos de información importante.'
  },
  {
    id: 'infraestructura',
    name: 'Infraestructura tecnológica',
    description:
      'Seguridad y respaldo para negocios en todo el Perú que dependen de servidores, redes, bases de datos y aplicaciones de trabajo.',
    image: '/assets/images/sector_datacenter.jpg',
    icon: 'Server',
    threatScenario:
      'Ataques de ransomware, fallas de servidores, corrupción de datos o caídas que detengan servicios internos.',
    solutionApproach:
      'Respaldos híbridos e inmutables, protección de servidores y procedimientos ordenados de recuperación.'
  }
];

export const FAQS_DATA = [
  {
    id: 'faq-1',
    question: '¿Por qué mi empresa necesita una estrategia de continuidad?',
    answer: 'Porque ante una falla de equipo, corte de energía o incidente digital, contar con respaldos y pasos claros permite retomar el trabajo mucho más rápido y evitar pérdidas mayores.'
  },
  {
    id: 'faq-2',
    question: '¿Qué información debería respaldar?',
    answer: 'Lo que sostiene la operación diaria: bases de datos, sistemas de facturación o gestión, archivos de clientes, documentos contables y correos importantes.'
  },
  {
    id: 'faq-3',
    question: '¿Qué sucede si mis sistemas sufren un incidente o ataque?',
    answer: 'Con protección activa y copias respaldadas, se busca frenar el avance del problema a tiempo y restaurar la información afectada desde respaldos limpios.'
  },
  {
    id: 'faq-4',
    question: '¿Puedo implementar soluciones según el tamaño de mi empresa?',
    answer: 'Sí. Adaptamos la propuesta al tamaño y presupuesto de cada negocio en todo el Perú, priorizando lo indispensable sin sobrecargar con herramientas que no se van a usar.'
  },
  {
    id: 'faq-5',
    question: '¿Qué diferencia existe entre respaldo y recuperación?',
    answer: 'El respaldo es tener la copia guardada; la recuperación es lograr que esa información y sus sistemas vuelvan a estar operativos cuando hace falta.'
  }
];