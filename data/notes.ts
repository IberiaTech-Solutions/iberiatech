// Field notes: short, practical write-ups on the holes the review finds.
// They give visitors a reason to come back, and give search engines
// something specific to index. Each note exists in both languages. Bodies are
// plain blocks, rendered by NoteBody, so no HTML is ever injected.

type Bi<T = string> = { en: T; es: T }

export type Block =
  | { type: 'p'; text: string }
  | { type: 'h2'; text: string }
  | { type: 'ul'; items: string[] }
  | { type: 'ol'; items: string[] }
  | { type: 'pre'; text: string }

export interface Note {
  slug: string
  date: string // ISO, the day it was published
  minutes: number
  title: Bi
  summary: Bi
  body: Bi<Block[]>
}

export const NOTES: Note[] = [
  {
    slug: 'who-can-read-whose-data',
    date: '2026-12-05',
    minutes: 4,
    title: {
      en: 'Who can read whose data? The first thing I check',
      es: '¿Quién puede ver los datos de quién? Lo primero que reviso',
    },
    summary: {
      en: 'Most apps built with AI tools work fine and still let one customer read another’s records. How that happens, and how to test your own app in ten minutes.',
      es: 'La mayoría de las apps hechas con IA funcionan bien y aun así dejan que un cliente vea los registros de otro. Cómo pasa, y cómo probar tu app en diez minutos.',
    },
    body: {
      en: [
        { type: 'p', text: 'When an AI tool builds your app on Supabase, it usually gets the screens right. Each customer logs in and sees their own orders. What it often skips is the rule underneath that makes the database refuse everyone else.' },
        { type: 'p', text: 'That rule is called row level security. The browser talks to Supabase directly, using a public key that ships with your site. Anyone can find that key in a minute. If row level security is off on a table, or on with a policy that lets everyone in, that key is enough to read the whole table.' },
        { type: 'h2', text: 'How to test it yourself' },
        { type: 'ol', items: [
          'Open the Supabase dashboard and go to the Table Editor. Any table marked Unrestricted has row level security switched off.',
          'For each table that has it on, open Authentication, then Policies, and read each policy in plain words. A select policy that says true means everyone can read that table.',
          'Sign up as a second test user. Open a record that belongs to the first user by changing the ID in the address bar. If you can see it, so can anyone.',
        ] },
        { type: 'h2', text: 'What a good policy looks like' },
        { type: 'p', text: 'For a table where each row belongs to one user, the policy compares the row’s owner with the person asking:' },
        { type: 'pre', text: 'create policy "Owners read their rows"\non orders for select\nusing (auth.uid() = user_id);' },
        { type: 'p', text: 'You need one for each action you allow: select, insert, update and delete. An insert or update policy without a check clause lets someone write rows in another user’s name.' },
        { type: 'h2', text: 'What this doesn’t cover' },
        { type: 'p', text: 'Row level security protects the database from the browser. It doesn’t protect anything that runs with the service role key, which skips every policy. If your server code uses that key, it has to do its own checks. That’s the second thing I look at.' },
        { type: 'p', text: 'If this turned up a surprise, the free self-check walks through nine more of these in about two minutes.' },
      ],
      es: [
        { type: 'p', text: 'Cuando una herramienta de IA te monta la app sobre Supabase, las pantallas suelen quedar bien. Cada cliente entra y ve sus propios pedidos. Lo que muchas veces se salta es la regla de debajo, la que hace que la base de datos le diga que no a todos los demás.' },
        { type: 'p', text: 'Esa regla se llama seguridad a nivel de fila (row level security). El navegador habla directamente con Supabase usando una clave pública que va dentro de tu web. Cualquiera la encuentra en un minuto. Si una tabla tiene la seguridad a nivel de fila desactivada, o activada con una política que deja pasar a todo el mundo, con esa clave basta para leer la tabla entera.' },
        { type: 'h2', text: 'Cómo comprobarlo tú mismo' },
        { type: 'ol', items: [
          'Abre el panel de Supabase y ve al Table Editor. Cualquier tabla marcada como Unrestricted tiene la seguridad a nivel de fila desactivada.',
          'En cada tabla que la tenga activada, abre Authentication y luego Policies, y lee cada política con palabras normales. Una política de select que dice true significa que cualquiera puede leer la tabla.',
          'Regístrate con un segundo usuario de prueba. Abre un registro del primer usuario cambiando el ID en la barra de direcciones. Si lo ves, lo puede ver cualquiera.',
        ] },
        { type: 'h2', text: 'Cómo es una buena política' },
        { type: 'p', text: 'En una tabla donde cada fila es de un usuario, la política compara el dueño de la fila con quien la pide:' },
        { type: 'pre', text: 'create policy "Owners read their rows"\non orders for select\nusing (auth.uid() = user_id);' },
        { type: 'p', text: 'Necesitas una por cada acción que permitas: select, insert, update y delete. Una política de insert o update sin cláusula de comprobación deja que alguien escriba filas a nombre de otro usuario.' },
        { type: 'h2', text: 'Lo que esto no cubre' },
        { type: 'p', text: 'La seguridad a nivel de fila protege la base de datos del navegador. No protege nada que funcione con la clave service role, que se salta todas las políticas. Si tu código de servidor usa esa clave, tiene que hacer sus propias comprobaciones. Eso es lo segundo que miro.' },
        { type: 'p', text: 'Si esto te ha dado alguna sorpresa, la autoevaluación gratuita repasa nueve más como esta en unos dos minutos.' },
      ],
    },
  },
  {
    slug: 'is-your-paywall-in-the-browser',
    date: '2026-12-05',
    minutes: 4,
    title: {
      en: 'Is your paywall in the browser?',
      es: '¿Tu zona de pago está en el navegador?',
    },
    summary: {
      en: 'If the page decides who has paid, anyone can decide they have. A quick way to check, and what the fix looks like with Stripe.',
      es: 'Si es la página la que decide quién ha pagado, cualquiera puede decidir que ha pagado. Una forma rápida de comprobarlo, y cómo se arregla con Stripe.',
    },
    body: {
      en: [
        { type: 'p', text: 'A lot of apps built with AI tools hide paid features behind a check like “if the user’s plan is pro, show this.” That’s fine for showing or hiding a button. It isn’t fine if it’s the only thing between a free user and the paid feature, because that check runs in the browser, and whoever is using the browser can change it.' },
        { type: 'h2', text: 'The quick test' },
        { type: 'ol', items: [
          'Sign in as a paying user and open your browser’s developer tools on the Network tab. Use a paid feature and find the request it sends.',
          'Right-click the request and copy it as fetch.',
          'Sign in as a free user in a private window, open the console, paste the request and run it. If the paid data comes back, the paywall only exists on screen.',
        ] },
        { type: 'h2', text: 'Where the decision belongs' },
        { type: 'p', text: 'The server should decide, from records the user can’t edit. With Stripe, that means:' },
        { type: 'ul', items: [
          'Stripe tells your server about payments through a webhook. Your server checks the webhook’s signature and saves the subscription status in your database.',
          'Every paid route on the server reads that saved status before it does anything.',
          'Nothing the browser sends, such as a plan name, a price or a paid flag, is ever trusted.',
        ] },
        { type: 'h2', text: 'The two mistakes I see most' },
        { type: 'ul', items: [
          'The thank-you page marks the account as paid. Anyone can open the thank-you address without paying.',
          'The webhook doesn’t check the signature, so anyone who finds its address can tell your app a payment went through.',
        ] },
        { type: 'p', text: 'Both are an afternoon’s work to fix with the right prompt. The free self-check gives you one for each.' },
      ],
      es: [
        { type: 'p', text: 'Muchas apps hechas con IA esconden lo que es de pago detrás de una comprobación tipo “si el plan del usuario es pro, enséñale esto”. Para mostrar u ocultar un botón, perfecto. Pero si es lo único que separa a un usuario gratuito de la función de pago, no vale, porque esa comprobación se ejecuta en el navegador, y quien usa el navegador la puede cambiar.' },
        { type: 'h2', text: 'La prueba rápida' },
        { type: 'ol', items: [
          'Entra con un usuario que pague y abre las herramientas de desarrollo del navegador en la pestaña Network. Usa una función de pago y busca la petición que envía.',
          'Haz clic derecho en la petición y cópiala como fetch.',
          'Entra con un usuario gratuito en una ventana privada, abre la consola, pega la petición y ejecútala. Si vuelven los datos de pago, la zona de pago solo existe en pantalla.',
        ] },
        { type: 'h2', text: 'Dónde tiene que estar la decisión' },
        { type: 'p', text: 'Decide el servidor, con registros que el usuario no puede tocar. Con Stripe, eso significa:' },
        { type: 'ul', items: [
          'Stripe avisa a tu servidor de los pagos con un webhook. Tu servidor comprueba la firma del webhook y guarda el estado de la suscripción en tu base de datos.',
          'Cada ruta de pago del servidor lee ese estado guardado antes de hacer nada.',
          'Nunca se fía de nada que mande el navegador, como un nombre de plan, un precio o un indicador de pagado.',
        ] },
        { type: 'h2', text: 'Los dos errores que más veo' },
        { type: 'ul', items: [
          'La página de gracias marca la cuenta como pagada. Cualquiera puede abrir esa dirección sin pagar.',
          'El webhook no comprueba la firma, así que cualquiera que encuentre su dirección le puede decir a tu app que un pago ha salido bien.',
        ] },
        { type: 'p', text: 'Los dos se arreglan en una tarde con el prompt adecuado. La autoevaluación gratuita te da uno para cada uno.' },
      ],
    },
  },
  {
    slug: 'are-your-api-keys-public',
    date: '2026-12-05',
    minutes: 3,
    title: {
      en: 'Five minutes to find out whether your API keys are public',
      es: 'Cinco minutos para saber si tus claves de API son públicas',
    },
    summary: {
      en: 'Secret keys that end up in the browser are the easiest hole to find and one of the most expensive to leave open. Here’s where to look.',
      es: 'Las claves secretas que acaban en el navegador son el fallo más fácil de encontrar y de los más caros de dejar abiertos. Aquí tienes dónde mirar.',
    },
    body: {
      en: [
        { type: 'p', text: 'Your app probably talks to a few services that charge by use: an AI model, payments, email, maps. Each one gives you a secret key. If that key reaches a visitor’s browser, anyone can copy it and spend on your account.' },
        { type: 'h2', text: 'Look in the browser' },
        { type: 'ol', items: [
          'Open your live site, then the developer tools.',
          'Go to the Sources tab and press Ctrl+Shift+F (Cmd+Option+F on a Mac) to search every file the page loaded.',
          'Search for sk-, sk_live, service_role and secret. OpenAI keys start with sk-, and Stripe secret keys with sk_live_.',
        ] },
        { type: 'p', text: 'Some keys are meant to be public: Stripe keys that start with pk_, and the Supabase anon key. Those are fine, as long as your database policies are right.' },
        { type: 'h2', text: 'Look in the code' },
        { type: 'p', text: 'In a Next.js app, any environment variable whose name starts with NEXT_PUBLIC_ is sent to the browser. Vite apps do the same with VITE_. Open your env file and check that no secret has one of those prefixes.' },
        { type: 'h2', text: 'Look in the history' },
        { type: 'p', text: 'A key you deleted last month is still in your git history. If the repository is ever shared or made public, it can be read. A free tool called gitleaks scans the whole history from the project folder:' },
        { type: 'pre', text: 'gitleaks git -v' },
        { type: 'h2', text: 'If you find one' },
        { type: 'p', text: 'Rotate it first, then move it. A key that has been public is compromised even after you remove it, so create a new one in the provider’s dashboard, put it in a server-only variable, and delete the old one. Then set a monthly spending limit with the provider, so a leak can’t turn into a bill.' },
      ],
      es: [
        { type: 'p', text: 'Seguramente tu app habla con varios servicios que cobran por uso: un modelo de IA, pagos, email, mapas. Cada uno te da una clave secreta. Si esa clave llega al navegador de un visitante, cualquiera la puede copiar y gastar a tu cuenta.' },
        { type: 'h2', text: 'Mira en el navegador' },
        { type: 'ol', items: [
          'Abre tu web publicada y luego las herramientas de desarrollo.',
          'Ve a la pestaña Sources y pulsa Ctrl+Mayús+F (Cmd+Opción+F en Mac) para buscar en todos los archivos que ha cargado la página.',
          'Busca sk-, sk_live, service_role y secret. Las claves de OpenAI empiezan por sk-, y las claves secretas de Stripe por sk_live_.',
        ] },
        { type: 'p', text: 'Algunas claves están hechas para ser públicas: las de Stripe que empiezan por pk_ y la clave anon de Supabase. Esas no son problema, siempre que las políticas de tu base de datos estén bien.' },
        { type: 'h2', text: 'Mira en el código' },
        { type: 'p', text: 'En una app de Next.js, cualquier variable de entorno cuyo nombre empiece por NEXT_PUBLIC_ se envía al navegador. Las apps con Vite hacen lo mismo con VITE_. Abre tu archivo env y comprueba que ningún secreto lleva uno de esos prefijos.' },
        { type: 'h2', text: 'Mira en el historial' },
        { type: 'p', text: 'Una clave que borraste el mes pasado sigue en tu historial de git. Si alguna vez compartes el repositorio o lo haces público, se puede leer. Una herramienta gratuita llamada gitleaks revisa todo el historial desde la carpeta del proyecto:' },
        { type: 'pre', text: 'gitleaks git -v' },
        { type: 'h2', text: 'Si encuentras una' },
        { type: 'p', text: 'Primero rótala, luego muévela. Una clave que ha sido pública está comprometida aunque la quites, así que crea una nueva en el panel del proveedor, ponla en una variable solo de servidor y borra la antigua. Después pon un límite de gasto mensual con el proveedor, para que una filtración no se convierta en una factura.' },
      ],
    },
  },
]

export function getNote(slug: string) {
  return NOTES.find((n) => n.slug === slug)
}

/** Newest note's date, for the returning-visitor "new since" hint. */
export const LATEST_NOTE_DATE = NOTES.reduce((max, n) => (n.date > max ? n.date : max), '')
