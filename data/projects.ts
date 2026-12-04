export interface Project {
  slug: string
  title: string
  category: {
    en: string
    es: string
  }
  summary: {
    en: string
    es: string
  }
  problem: {
    en: string
    es: string
  }
  solution: {
    en: string
    es: string
  }
  role: {
    en: string
    es: string
  }
  technologies: string[]
  link?: string
  image: string
  // Pixel size of the screenshot, so it renders at its own proportions
  // instead of being cropped into a fixed frame.
  imageSize: { width: number; height: number }
  // Full-page capture of the live site, scrolled through on hover in the
  // /work grid. Only for public sites: client-owned or unreleased work keeps
  // its single screenshot.
  fullImage?: { src: string; width: number; height: number }
  // Phone screenshots shown as a strip under the problem and solution, for
  // projects with an app. Each caption says what the screen is for, not what
  // is visible on it: the picture already shows that.
  gallery?: {
    heading: { en: string; es: string }
    shots: {
      src: string
      width: number
      height: number
      caption: { en: string; es: string }
    }[]
  }
  // A second destination next to the live site, e.g. the App Store listing.
  appLink?: { href: string; label: { en: string; es: string } }
  featured?: boolean
  comingSoon?: boolean
  // Built unsolicited as a portfolio piece. Never a client, and the copy
  // must not read as if it were.
  concept?: boolean
}

export const PROJECTS: Project[] = [
  {
    slug: 'llm-audit',
    title: 'llm-audit',
    category: { en: 'Security Tooling', es: 'Herramienta de Seguridad' },
    // No rule count here.
    //
    // It said twelve, which was true and had already been five. The number
    // lives on the llm-audit page in the portfolio repo, where the rules
    // themselves are listed, and it moves whenever a rule is added. Repeating
    // it in a second repo means a figure that goes stale somewhere nobody is
    // looking, and this sentence loses nothing by describing the coverage
    // rather than counting it.
    summary: {
      en: 'An open source static analysis tool for LLM application code. Rules mapped to the OWASP LLM Top 10, run at commit time. Published on npm.',
      es: 'Una herramienta open source de análisis estático para código de aplicaciones LLM. Reglas mapeadas al OWASP LLM Top 10, ejecutadas en cada commit. Publicada en npm.',
    },
    problem: {
      en: 'Wiring up an LLM introduces a specific class of security bug. Hardcoded provider keys. Model output parsed without a schema. Untrusted input reaching a tool call. AI assistants write most of them, people write the rest, and no linter was looking for any of it.',
      es: 'Integrar un LLM introduce una clase concreta de fallo de seguridad. Claves de proveedor incrustadas en el código. Salida del modelo parseada sin esquema. Entrada no confiable que llega a una llamada de herramienta. Los asistentes de IA escriben la mayoría, las personas escriben el resto, y ningún linter estaba mirando.',
    },
    solution: {
      en: 'A Semgrep rule pack and CLI that catch them before the commit lands. Every finding carries its OWASP mapping, the risk, and the fix. Output is plain text, JSON, SARIF, or a standalone HTML report you can hand to someone who does not read terminals. Each rule ships with a vulnerable fixture and a safe one, so the rules are tested the same way the code is.',
      es: 'Un paquete de reglas Semgrep y una CLI que los detectan antes de que el commit entre. Cada hallazgo lleva su mapeo OWASP, el riesgo y la solución. La salida es texto plano, JSON, SARIF o un informe HTML independiente para quien no lee terminales. Cada regla incluye un fixture vulnerable y otro seguro, así que las reglas se prueban igual que el código.',
    },
    role: {
      en: 'Sole author. The rules, the CLI, the test harness, the docs. MIT licensed.',
      es: 'Autor único. Las reglas, la CLI, el arnés de tests, la documentación. Licencia MIT.',
    },
    technologies: ['Semgrep', 'Node.js', 'TypeScript', 'SARIF'],
    link: 'https://github.com/Javierlozo/llm-audit',
    image: '/images/portfolio/llm-audit.png',
    imageSize: { width: 1600, height: 800 },
    featured: true,
  },
  {
    slug: 'asi-index',
    title: 'ASI Index',
    category: { en: 'Security Intelligence', es: 'Inteligencia de Seguridad' },
    // No notice or product counts: the index grows every few hours and the
    // live site prints its own figures.
    summary: {
      en: 'A public index of vulnerabilities in the AI stack: LLM frameworks, MCP servers, agent platforms and AI gateways. Each one is filed as a numbered notice, matched to a product and classified against the OWASP Agentic Top 10. The website is live, and the iOS app is in App Review.',
      es: 'Un índice público de vulnerabilidades en el stack de IA: frameworks de LLM, servidores MCP, plataformas de agentes y gateways de IA. Cada una se registra como un aviso numerado, asociada a un producto y clasificada según el OWASP Agentic Top 10. La web está en marcha y la app de iOS, en revisión en la App Store.',
    },
    problem: {
      en: 'Advisories for AI tooling are scattered across CISA, GitHub and NVD, written for whoever maintains the package. A team running LiteLLM, LangChain and an MCP server has no single place that says which of them just had a flaw, how bad it is, and whether anyone is exploiting it.',
      es: 'Los avisos de seguridad sobre herramientas de IA están repartidos entre CISA, GitHub y NVD, escritos para quien mantiene el paquete. Un equipo que usa LiteLLM, LangChain y un servidor MCP no tiene un solo sitio que le diga cuál acaba de tener un fallo, cómo de grave es y si alguien lo está explotando.',
    },
    solution: {
      en: 'Scheduled workers pull from CISA’s Known Exploited Vulnerabilities list, GitHub’s advisory database and EPSS, and write only through database functions that hold the filing rules: exact product matches, the CVE as the identity, the raw payload kept before the record, and an OWASP class only from a reviewed CWE mapping. A flaw without one files as unclassed and never publishes. Every notice prints its sources and when they were last checked.\n\nThe Next.js site prerenders a page for every notice, product and rule, so the whole index can be found in search. The Expo app follows the products you run and alerts you when one of them lands on the exploited list, free on every plan. Pro, a StoreKit subscription verified on the server against Apple’s certificate chain, lifts the follow limit. The rules on file are llm-audit’s, mapped to the same classes, so each notice points to the checks for its class.',
      es: 'Unos procesos programados leen la lista de vulnerabilidades explotadas de CISA, la base de avisos de GitHub y EPSS, y solo escriben a través de funciones de base de datos que guardan las reglas de registro: coincidencia exacta de producto, el CVE como identidad, el dato original guardado antes que el registro, y una clase OWASP solo a partir de un mapeo CWE revisado. Un fallo sin mapeo se registra sin clasificar y nunca se publica. Cada aviso muestra sus fuentes y cuándo se comprobaron por última vez.\n\nLa web en Next.js prerenderiza una página por cada aviso, producto y regla, para que todo el índice aparezca en los buscadores. La app en Expo sigue los productos que usas y te avisa cuando uno entra en la lista de explotadas, gratis en todos los planes. Pro, una suscripción de StoreKit verificada en el servidor contra la cadena de certificados de Apple, quita el límite de productos seguidos. Las reglas registradas son las de llm-audit, mapeadas a las mismas clases, así que cada aviso apunta a las comprobaciones de su clase.',
    },
    // Same reasoning as Standshot: the company's own product.
    role: {
      en: 'Built and operated by IberiaTech Solutions LLC. Product, the filing rules and the CWE mapping, design, the website, the iOS app, and the ingestion pipeline behind them.',
      es: 'Creado y gestionado por IberiaTech Solutions LLC. Producto, las reglas de registro y el mapeo CWE, diseño, la web, la app de iOS y el flujo de ingesta detrás de ellas.',
    },
    technologies: ['Next.js 16', 'TypeScript', 'Expo', 'React Native', 'Supabase'],
    link: 'https://asi.iberiatechsolutions.com',
    image: '/images/portfolio/asi-index.jpg',
    imageSize: { width: 2420, height: 1370 },
    fullImage: { src: '/images/portfolio/full/asi-index.jpg', width: 960, height: 4000 },
    featured: true,
  },
  {
    slug: 'little-bolleria',
    title: 'Little Bolleria Bäckerei',
    category: { en: 'Ecommerce', es: 'Ecommerce' },
    summary: {
      en: 'A trilingual ecommerce site (EN/ES/DE) for a cottage bakery in Charleston, SC. Currently in development.',
      es: 'Una web de ecommerce trilingüe (EN/ES/DE) para una panadería casera en Charleston, SC. Actualmente en desarrollo.',
    },
    problem: {
      en: 'Details coming soon.',
      es: 'Detalles próximamente.',
    },
    solution: {
      en: 'Details coming soon.',
      es: 'Detalles próximamente.',
    },
    role: {
      en: 'End-to-end design and development.',
      es: 'Diseño y desarrollo de principio a fin.',
    },
    technologies: ['Next.js 16', 'React 19', 'TypeScript', 'Tailwind CSS', 'Stripe', 'Supabase'],
    image: '/images/portfolio/little-bolleria.jpg',
    imageSize: { width: 1800, height: 1065 },
    featured: true,
    comingSoon: true,
  },
  {
    slug: 'axis',
    title: 'Axis',
    category: { en: 'SaaS Platform', es: 'Plataforma SaaS' },
    summary: {
      en: 'A subscription platform for exit planning advisors and the business owners they work with. Built for Southern Exits and running in production.',
      es: 'Una plataforma de suscripción para asesores de planificación de salida y los propietarios con los que trabajan. Construida para Southern Exits y funcionando en producción.',
    },
    problem: {
      en: 'Owners start thinking about selling when a sale is already on top of them. By then the advisor is reacting instead of guiding. The opening had to come earlier, and it had to be worth an owner’s afternoon.',
      es: 'Los propietarios empiezan a pensar en vender cuando la venta ya se les ha echado encima. Para entonces el asesor reacciona en vez de guiar. La conversación tenía que empezar antes, y tenía que merecer la tarde del propietario.',
    },
    solution: {
      en: 'The advisor sends a link. The owner works through a readiness assessment. The advisor gets the results back and runs the next meeting off them. Around that sits the rest of a real product: subscription billing, an advisor dashboard, an admin console, transactional email on a verified domain, and PDF reports the owner keeps. Rate limiting and row level security throughout, because the data is somebody’s business.',
      es: 'El asesor envía un enlace. El propietario completa una evaluación de preparación. El asesor recibe los resultados y dirige con ellos la siguiente reunión. Alrededor de eso va el resto de un producto de verdad: facturación por suscripción, panel del asesor, consola de administración, email transaccional sobre dominio verificado e informes PDF que el propietario se queda. Límites de tasa y seguridad a nivel de fila en todo el sistema, porque los datos son el negocio de alguien.',
    },
    role: {
      en: 'Sole developer. Architecture, the build, the production deploy, and the maintenance since. Southern Exits owns the product, the brand, and the direction.',
      es: 'Único desarrollador. La arquitectura, el desarrollo, el despliegue en producción y el mantenimiento desde entonces. Southern Exits es dueño del producto, de la marca y de la dirección.',
    },
    technologies: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS'],
    link: 'https://axis.southernexits.com',
    image: '/images/portfolio/axis.png',
    imageSize: { width: 2292, height: 1362 },
    featured: true,
  },
  {
    slug: 'tinta-gallery',
    title: 'Tinta Gallery',
    category: { en: 'Online Gallery', es: 'Galería Online' },
    summary: {
      en: 'A bilingual online gallery for two Spanish watercolorists, bringing their work to US buyers.',
      es: 'Una galería online bilingüe para dos acuarelistas españoles, llevando su obra al mercado estadounidense.',
    },
    problem: {
      en: 'Two painters from Gijón with strong followings at home and no presence in the US. The site had to speak to American buyers without flattening the Spanish voice.',
      es: 'Dos pintores de Gijón con buen recorrido en España y nada de presencia en EE. UU. La web tenía que hablar al comprador americano sin limar lo español.',
    },
    solution: {
      en: 'Custom i18n with /en and /es routes and locale detection in middleware (cookie, IP geo, Accept-Language). Dimensions shown in inches for English and centimeters for Spanish. Inquiry form routed through Gmail SMTP. Paintings shown one at a time.',
      es: 'i18n a medida con rutas /en y /es y detección de idioma en middleware (cookie, IP geo, Accept-Language). Dimensiones en pulgadas en inglés y en centímetros en español. Formulario de contacto enrutado por Gmail SMTP. Cuadros mostrados de uno en uno.',
    },
    // Not a client build, and the page should not read like one.
    //
    // Tinta Gallery trades as a DBA of IberiaTech Solutions LLC, so "end to
    // end design and development" described the smallest part of it and
    // implied somebody else owned the rest. A reader who checks and finds the
    // client is the same company under another name starts re-auditing
    // everything else on the page, and there is nothing else here that
    // deserves that.
    //
    // It is also the stronger claim. Shipping an ecommerce site is a project;
    // running the shop, pricing the work and carrying the inventory is a
    // business.
    role: {
      en: 'Built and operated by IberiaTech Solutions LLC, which trades as Tinta Gallery. Design, development, and running the shop: pricing, listings, and the relationship with both painters.',
      es: 'Creada y gestionada por IberiaTech Solutions LLC, que opera como Tinta Gallery. Diseño, desarrollo y el día a día de la tienda: precios, catálogo y la relación con los dos pintores.',
    },
    technologies: ['Next.js 16', 'React 19', 'TypeScript', 'Tailwind CSS'],
    link: 'https://tinta.gallery',
    image: '/images/portfolio/tinta.png',
    imageSize: { width: 2420, height: 1370 },
    fullImage: { src: '/images/portfolio/full/tinta.jpg', width: 960, height: 4000 },
    featured: true,
  },
  {
    slug: 'standshot',
    title: 'Standshot',
    category: { en: 'Web + iOS App', es: 'Web + App iOS' },
    summary: {
      en: 'Self-guided tours of the places film and television were shot, from Charleston and Savannah to New Orleans, Albuquerque and London. Every location is free to read on the website. The iOS app, live on the App Store, carries the day.',
      es: 'Rutas autoguiadas por los lugares donde se rodaron películas y series, de Charleston y Savannah a Nueva Orleans, Albuquerque y Londres. Cada localización se lee gratis en la web. La app de iOS, ya en la App Store, te lleva el día.',
    },
    problem: {
      en: 'Anyone can find where Outer Banks or The Notebook was filmed. What nobody sells is the day: which stops are worth the drive, in what order, how long it takes, and whether the gate will let you through.',
      es: 'Cualquiera encuentra dónde se rodó Outer Banks o El diario de Noa. Lo que nadie vende es el día: qué paradas merecen el viaje, en qué orden, cuánto se tarda y si te van a dejar pasar la verja.',
    },
    // Paragraphs are separated by a blank line and rendered one <p> each.
    solution: {
      en: 'Two products on one database. The Next.js website lists every location, the scene shot there, the address and how to get in, free and indexable, because search is how anyone looks for a film location in the first place.\n\nThe Expo and React Native app carries the day itself. Routes are drawn in an order that never doubles back, the stops re-sort by how far away you are, the app tells you when you have arrived, and the map and the photographs download ahead of time (MapLibre and PMTiles) for the marsh roads where there is no signal.\n\nTicking a place off is free, and so is taking the same photograph where the scene was shot and sharing it from a public profile, with likes, comments and follows. The paid part is a pass, the Week or the Year: one App Store purchase that guides every route in every town and never renews. Supabase with row-level security sits behind both, and a new town is rows of data, never a schema change. The site and the app read their wording from one shared file, so a word cannot mean one thing on the storefront and another inside the product.',
      es: 'Dos productos sobre una misma base de datos. La web en Next.js recoge cada localización, la escena que se rodó allí, la dirección y cómo entrar, gratis e indexable, porque buscar en Google es como cualquiera empieza a buscar una localización.\n\nLa app en Expo y React Native te lleva el día. Las rutas están dibujadas en un orden que nunca vuelve sobre sus pasos, las paradas se reordenan según lo lejos que estés, la app te avisa cuando has llegado, y el mapa y las fotos se descargan antes de salir (MapLibre y PMTiles) para las carreteras entre marismas donde no hay cobertura.\n\nMarcar un sitio como visitado es gratis, y también hacer la misma foto donde se rodó la escena y compartirla desde un perfil público, con me gusta, comentarios y seguidores. Lo que se paga es un pase, the Week o the Year: una sola compra en la App Store que guía todas las rutas de todas las ciudades y no se renueva. Supabase con seguridad a nivel de fila detrás de las dos, y una ciudad nueva son filas de datos, nunca un cambio de esquema. La web y la app leen sus textos de un mismo archivo, para que una palabra no signifique una cosa en el escaparate y otra dentro del producto.',
    },
    // Same reasoning as Tinta Gallery: this is the company's own product, not
    // a client build, and the role says so.
    role: {
      en: 'Built and operated by IberiaTech Solutions LLC. Product, location research, design, the website, the iOS app, and the data behind them.',
      es: 'Creado y gestionado por IberiaTech Solutions LLC. Producto, investigación de localizaciones, diseño, la web, la app de iOS y los datos detrás de ellas.',
    },
    technologies: ['Next.js 16', 'React 19', 'TypeScript', 'Expo', 'React Native', 'MapLibre', 'Supabase'],
    link: 'https://standshot.com',
    image: '/images/portfolio/standshot.jpg',
    imageSize: { width: 2420, height: 1370 },
    fullImage: { src: '/images/portfolio/full/standshot.jpg', width: 960, height: 3494 },
    appLink: {
      href: 'https://apps.apple.com/us/app/standshot/id6806888742',
      label: { en: 'View on the App Store', es: 'Ver en la App Store' },
    },
    gallery: {
      heading: { en: 'Inside the app', es: 'Dentro de la app' },
      shots: [
        {
          src: '/images/portfolio/standshot/01-routes.jpg',
          width: 900,
          height: 1948,
          caption: {
            en: 'Every route in town, with the time, the drive and the distance before you pick one.',
            es: 'Todas las rutas de la ciudad, con el tiempo, el trayecto y la distancia antes de elegir una.',
          },
        },
        {
          src: '/images/portfolio/standshot/02-route-map.jpg',
          width: 900,
          height: 1948,
          caption: {
            en: 'The route drawn in the order you drive it, so nothing doubles back.',
            es: 'La ruta dibujada en el orden en que la recorres, sin volver sobre tus pasos.',
          },
        },
        {
          src: '/images/portfolio/standshot/03-stop.jpg',
          width: 900,
          height: 1948,
          caption: {
            en: 'Each stop: the scene shot there, how to get in, and directions in one tap.',
            es: 'Cada parada: la escena que se rodó allí, cómo entrar y cómo llegar con un toque.',
          },
        },
        {
          src: '/images/portfolio/standshot/04-near-you.jpg',
          width: 900,
          height: 1948,
          caption: {
            en: 'Every location in town, nearest first.',
            es: 'Cada localización de la ciudad, de la más cercana a la más lejana.',
          },
        },
        {
          src: '/images/portfolio/standshot/05-offline.jpg',
          width: 900,
          height: 1956,
          caption: {
            en: 'The map and the photographs downloaded, for where there is no signal.',
            es: 'El mapa y las fotos descargados, para donde no hay cobertura.',
          },
        },
        {
          src: '/images/portfolio/standshot/06-the-week.jpg',
          width: 900,
          height: 1948,
          caption: {
            en: 'The Week: seven days, every route guided, nothing renews.',
            es: 'The Week: siete días, todas las rutas guiadas, nada se renueva.',
          },
        },
      ],
    },
    featured: true,
  },
  {
    slug: 'five-blasts',
    title: 'Five Blasts',
    category: { en: 'Web + iOS App', es: 'Web + App iOS' },
    summary: {
      en: 'A harbor log built on the AIS signals ships broadcast. When a ship reports aground, an anchor drags or a ship stops in the channel, it posts a short card, next to the Coast Guard’s own notices for that water. Live for Charleston, Savannah, Tampa Bay and Baltimore, on the website and on the App Store.',
      es: 'Un diario del puerto construido sobre las señales AIS que emiten los barcos. Cuando un barco declara que ha encallado, un ancla garrea o un barco se para en el canal, publica una tarjeta breve, junto a los avisos de la Guardia Costera para esas aguas. En marcha en Charleston, Savannah, Tampa Bay y Baltimore, en la web y en la App Store.',
    },
    problem: {
      en: 'Ship trackers are maps. They show where every ship is, and they alert you about a ship you already follow. Nobody answers the question a boater actually has: what just happened on the water near me? The things worth knowing, a ship aground, an anchor dragging, a ship stopped in the channel, often never get called in.',
      es: 'Los localizadores de barcos son mapas. Te enseñan dónde está cada barco y te avisan de uno que ya sigues. Nadie responde a la pregunta que de verdad se hace quien navega: ¿qué acaba de pasar en el agua cerca de mí? Lo que merece saberse, un barco encallado, un ancla que garrea, un barco parado en el canal, muchas veces nadie lo comunica.',
    },
    solution: {
      en: 'A Python listener, always on at Fly.io, streams live AIS for every harbor and writes each vessel and its track to Supabase. An event engine checks each report against a few fixed rules built from the harbor’s own geometry: the federal shipping channel, the anchorages, the turning basins and the named places. A distress status only counts on two reports in a row, because one report can be a typo, and a ship that trips two rules at once becomes one story, not two cards. Every rule is replayed against recorded days before it changes, and a new harbor runs in shadow, recording but posting nothing, until its cards have been reviewed.\n\nThe Expo and React Native app is the log: a card for each event, with the wind and tide at the time and the track replayed from the vessel’s own reports, and a live map of every vessel in the harbor. Around it sit the Coast Guard notices in force, each harbor’s tides, forecast and opening bridges, the regattas and boat parades on the water, and short lessons on the rules of the road, each checked against its official source. Everything reads without an account, and distress alerts are free. The website keeps a public log for each harbor and explains every rule in plain English.',
      es: 'Un listener en Python, siempre encendido en Fly.io, recibe el AIS de cada puerto en directo y guarda cada barco y su trayectoria en Supabase. Un motor de eventos compara cada informe con unas pocas reglas fijas construidas a partir de la geometría del propio puerto: el canal de navegación federal, los fondeaderos, las dársenas de maniobra y los nombres de cada lugar. Un estado de emergencia solo cuenta si llega en dos informes seguidos, porque uno solo puede ser un error, y un barco que activa dos reglas a la vez se convierte en una sola historia, no en dos tarjetas. Cada regla se vuelve a pasar sobre días grabados antes de cambiarla, y un puerto nuevo funciona en la sombra, grabando sin publicar nada, hasta que se revisan sus tarjetas.\n\nLa app en Expo y React Native es el diario: una tarjeta por evento, con el viento y la marea de ese momento y la trayectoria reproducida a partir de los propios informes del barco, y un mapa en directo con cada barco del puerto. Alrededor están los avisos de la Guardia Costera en vigor, las mareas, la previsión y los puentes levadizos de cada puerto, las regatas y desfiles de barcos, y lecciones breves sobre las reglas de navegación, cada una comprobada con su fuente oficial. Todo se lee sin cuenta, y las alertas de emergencia son gratis. La web lleva un diario público de cada puerto y explica cada regla en lenguaje claro.',
    },
    // Same reasoning as Standshot: the company's own product.
    role: {
      en: 'Built and operated by IberiaTech Solutions LLC. Product, the detection rules, the harbor geometry, design, the website, the iOS app, and the data pipeline behind them.',
      es: 'Creado y gestionado por IberiaTech Solutions LLC. Producto, las reglas de detección, la geometría del puerto, diseño, la web, la app de iOS y el flujo de datos detrás de ellas.',
    },
    technologies: ['Next.js', 'TypeScript', 'Expo', 'React Native', 'Python', 'Supabase'],
    link: 'https://www.fiveblasts.com',
    image: '/images/portfolio/fiveblasts-live.jpg',
    imageSize: { width: 2420, height: 1370 },
    fullImage: { src: '/images/portfolio/full/fiveblasts-live.jpg', width: 960, height: 4000 },
    appLink: {
      href: 'https://apps.apple.com/us/app/five-blasts/id6835211698',
      label: { en: 'View on the App Store', es: 'Ver en la App Store' },
    },
    featured: true,
    // The App Store screenshots of 1.2.0: the harbor's real traffic, not
    // sample data. The development-build shots they replace were sample data
    // and said so; these need no such warning.
    gallery: {
      heading: { en: 'Inside the app', es: 'Dentro de la app' },
      shots: [
        {
          src: '/images/portfolio/fiveblasts/01-harbor.jpg',
          width: 900,
          height: 1956,
          caption: {
            en: 'The harbor right now, then a card for everything that happened on it today.',
            es: 'El puerto ahora mismo, y después una tarjeta por cada cosa que ha pasado hoy.',
          },
        },
        {
          src: '/images/portfolio/fiveblasts/02-map.jpg',
          width: 900,
          height: 1956,
          caption: {
            en: 'Every vessel AIS can see in the harbor, pointed the way it is heading.',
            es: 'Cada barco que el AIS ve en el puerto, apuntando hacia donde va.',
          },
        },
        {
          src: '/images/portfolio/fiveblasts/03-notices.jpg',
          width: 900,
          height: 1956,
          caption: {
            en: 'The Coast Guard notices in force for this water, in the Coast Guard’s own words.',
            es: 'Los avisos de la Guardia Costera en vigor para estas aguas, con sus propias palabras.',
          },
        },
        {
          src: '/images/portfolio/fiveblasts/04-water.jpg',
          width: 900,
          height: 1956,
          caption: {
            en: 'Regattas, boat parades and boat shows, with a date only once it is confirmed.',
            es: 'Regatas, desfiles y ferias náuticas, con fecha solo cuando está confirmada.',
          },
        },
        {
          src: '/images/portfolio/fiveblasts/05-learn.jpg',
          width: 900,
          height: 1956,
          caption: {
            en: 'Short lessons on the rules of the water, each checked against its official source.',
            es: 'Lecciones breves sobre las reglas del agua, cada una comprobada con su fuente oficial.',
          },
        },
      ],
    },
  },
  {
    slug: 'neva-estudio',
    title: 'NEVA Estudio',
    category: { en: 'Studio Website', es: 'Web de Estudio' },
    summary: {
      en: 'A concept redesign for an architecture studio in Asturias, built as a portfolio piece. Bilingual, 14 projects, full-screen galleries, and a site that loads in one frame over 3G.',
      es: 'Un rediseño conceptual para un estudio de arquitectura en Asturias, hecho como pieza de portfolio. Bilingüe, 14 proyectos, galerías a pantalla completa y una web que carga en un frame con 3G.',
    },
    problem: {
      en: 'A respected studio with more than a decade of work behind it. I wanted to see a site as considered as the buildings, that loads fast on the phones architects actually use.',
      es: 'Un estudio con más de una década de proyectos a la espalda. Quería ver una web tan cuidada como los edificios, que cargue rápido en los móviles donde los arquitectos realmente la ven.',
    },
    solution: {
      en: 'A custom build with full English/Spanish i18n and a 14-project gallery (keyboard navigation, image carousels). WCAG AA throughout, structured data for SEO, and the Spanish legal pages required by law: privacy, cookies, accessibility, legal notice.',
      es: 'Un build a medida con i18n completo inglés/español y una galería de 14 proyectos (teclado, carruseles). WCAG AA en toda la web, datos estructurados para SEO y las páginas legales obligatorias: privacidad, cookies, accesibilidad, aviso legal.',
    },
    role: {
      en: 'Concept, design, and development. Not commissioned by, affiliated with, or endorsed by NEVA Estudio.',
      es: 'Concepto, diseño y desarrollo. Sin encargo, afiliación ni respaldo de NEVA Estudio.',
    },
    technologies: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS'],
    concept: true,
    link: 'https://neva-estudio.vercel.app/es',
    image: '/images/portfolio/neva2.png',
    imageSize: { width: 1887, height: 839 },
    fullImage: { src: '/images/portfolio/full/neva.jpg', width: 960, height: 4000 },
  },
  {
    slug: 'coastal-millwork',
    title: 'Coastal Millwork & Supply',
    category: { en: 'Contractor Website', es: 'Web de Contratista' },
    summary: {
      en: 'A concept redesign for an award-winning commercial millwork contractor in South Carolina, built as a portfolio piece. The work speaks for itself. The site gets out of its way.',
      es: 'Un rediseño conceptual para un contratista premiado de carpintería comercial en Carolina del Sur, hecho como pieza de portfolio. El trabajo habla solo. La web lo deja hablar.',
    },
    problem: {
      en: 'AWI-QCP certified, 800+ projects shipped. I wanted to see what their site would look like with all of that up front.',
      es: 'Certificados AWI-QCP, más de 800 proyectos entregados. Quería ver cómo sería su web con todo eso en primer plano.',
    },
    solution: {
      en: 'A site with a proper project showcase, team bios, services catalog, and an interactive service-area map. Built around their photography, which turned out to be the whole pitch.',
      es: 'Un sitio con muestra de proyectos como se debe, bios del equipo, catálogo de servicios y un mapa interactivo del área de cobertura. Construido alrededor de su fotografía, que al final era el argumento entero.',
    },
    role: {
      en: 'Concept, design, and development. Not commissioned by, affiliated with, or endorsed by Coastal Millwork & Supply.',
      es: 'Concepto, diseño y desarrollo. Sin encargo, afiliación ni respaldo de Coastal Millwork & Supply.',
    },
    technologies: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS'],
    concept: true,
    link: 'https://coastal-millwork.vercel.app/',
    image: '/images/portfolio/coastal-millwork.png',
    imageSize: { width: 2102, height: 1348 },
    fullImage: { src: '/images/portfolio/full/coastal-millwork.jpg', width: 960, height: 4000 },
  },
  {
    slug: 'shop-essentials-hub',
    title: 'ShopEssentialsHub',
    category: { en: 'Curation Platform', es: 'Plataforma Editorial' },
    summary: {
      en: 'An affiliate platform for products vetted by actual YouTube and TikTok reviewers. One place, no scrolling through hours of video to find what\'s good.',
      es: 'Una plataforma de afiliados con productos revisados por YouTubers y TikTokers reales. Un solo sitio, sin tener que tragarse horas de vídeo para encontrar lo bueno.',
    },
    problem: {
      en: 'Product reviews live scattered across hundreds of creators. No buyer watches 40 videos before picking a kettle.',
      es: 'Las reseñas viven dispersas entre cientos de creadores. Nadie se ve 40 vídeos antes de comprar una tetera.',
    },
    solution: {
      en: 'A content site built around the products, not around the layout. Category browsing, image-first cards, and affiliate tracking that doesn\'t get in the reader\'s face.',
      es: 'Un sitio construido alrededor del producto, no del layout. Navegación por categoría, tarjetas con la imagen primero, y tracking de afiliación que no da la lata al lector.',
    },
    role: {
      en: 'Concept, design, and full-stack development.',
      es: 'Concepto, diseño y desarrollo full-stack.',
    },
    technologies: ['Next.js 14', 'TypeScript', 'Tailwind CSS'],
    link: 'https://www.shopessentialshub.com/',
    image: '/images/portfolio/shop-essentials-hub.png',
    imageSize: { width: 2212, height: 1404 },
    fullImage: { src: '/images/portfolio/full/shop-essentials-hub.jpg', width: 960, height: 4000 },
  },
]

export const FEATURED_PROJECTS = PROJECTS.filter((p) => p.featured)

export function getProjectBySlug(slug: string): Project | undefined {
  return PROJECTS.find((p) => p.slug === slug)
}
