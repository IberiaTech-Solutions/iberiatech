// The free self-check at /check. Ten questions on the holes the paid review
// looks for first. Every question is phrased so "Yes" is the safe answer.
// A "No" or "Not sure" becomes a finding with a fix prompt the visitor can
// paste into the AI tool they built the app with. Nothing here is sent
// anywhere: answers stay in the browser's localStorage.

export type Answer = 'yes' | 'no' | 'unsure' | 'na'
export type Severity = 'high' | 'medium'

type Bi = { en: string; es: string }

export interface CheckQuestion {
  id: string
  area: Bi
  question: Bi
  why: Bi
  // Offered when the question may not apply (no Supabase, no Stripe, no AI).
  na?: Bi
  severity: Severity
  finding: Bi
  prompt: Bi
}

export const SELF_CHECK_STORAGE_KEY = 'iberiatech:selfcheck:v1'

export const QUESTIONS: CheckQuestion[] = [
  {
    id: 'rls',
    area: { en: 'Data access', es: 'Acceso a datos' },
    question: {
      en: 'Is row level security turned on, with policies, for every table in your database?',
      es: '¿Tienes activada la seguridad a nivel de fila, con políticas, en todas las tablas de tu base de datos?',
    },
    why: {
      en: 'Without it, anyone with your public Supabase key, which every visitor’s browser has, can read the whole table.',
      es: 'Sin ella, cualquiera con tu clave pública de Supabase, que tiene el navegador de cada visitante, puede leer la tabla entera.',
    },
    na: { en: 'I don’t use Supabase', es: 'No uso Supabase' },
    severity: 'high',
    finding: {
      en: 'Tables may be readable by anyone with the public key',
      es: 'Puede que cualquiera con la clave pública lea tus tablas',
    },
    prompt: {
      en: 'Audit every table in my Supabase project. For each one, enable row level security and write policies so a signed-in user can only select, insert, update and delete rows they own (for example user_id = auth.uid()). Then list every table or view the anon role can still read, and explain why each one needs to be public.',
      es: 'Revisa todas las tablas de mi proyecto de Supabase. En cada una, activa la seguridad a nivel de fila y escribe políticas para que un usuario con sesión solo pueda consultar, insertar, actualizar y borrar sus propias filas (por ejemplo user_id = auth.uid()). Después haz una lista de las tablas o vistas que el rol anon todavía puede leer y explica por qué cada una tiene que ser pública.',
    },
  },
  {
    id: 'idor',
    area: { en: 'Data access', es: 'Acceso a datos' },
    question: {
      en: 'Have you tested that a signed-in user can’t open another user’s record by changing an ID in the URL or the request?',
      es: '¿Has comprobado que un usuario con sesión no puede abrir el registro de otro cambiando un ID en la URL o en la petición?',
    },
    why: {
      en: 'This is the most common hole in apps built with AI: the page checks you are logged in, but not that the record is yours.',
      es: 'Es el fallo más común en apps hechas con IA: la página comprueba que tienes sesión, pero no que el registro sea tuyo.',
    },
    severity: 'high',
    finding: {
      en: 'Users may be able to open each other’s records',
      es: 'Puede que los usuarios abran los registros de otros',
    },
    prompt: {
      en: 'Go through every API route and server action in my app that reads or changes a record by ID. For each one, make sure the server checks that the signed-in user owns that record, or has a role that allows access, before returning or changing it. Never rely on the ID being hard to guess. Show me each route you changed and the check you added.',
      es: 'Revisa cada ruta de la API y cada server action de mi app que lea o cambie un registro por su ID. En cada una, asegúrate de que el servidor comprueba que el usuario con sesión es el dueño del registro, o tiene un rol que se lo permite, antes de devolverlo o cambiarlo. No confíes en que el ID sea difícil de adivinar. Enséñame cada ruta que cambies y la comprobación que añades.',
    },
  },
  {
    id: 'keys',
    area: { en: 'Keys and secrets', es: 'Claves y secretos' },
    question: {
      en: 'Are your secret keys (OpenAI, Stripe secret, Supabase service role) only ever used on the server?',
      es: '¿Tus claves secretas (OpenAI, la secreta de Stripe, la service role de Supabase) se usan solo en el servidor?',
    },
    why: {
      en: 'A key that reaches the browser can be copied by anyone who opens the developer tools.',
      es: 'Una clave que llega al navegador la puede copiar cualquiera que abra las herramientas de desarrollo.',
    },
    severity: 'high',
    finding: {
      en: 'Secret keys may be visible in the browser',
      es: 'Puede que haya claves secretas visibles en el navegador',
    },
    prompt: {
      en: 'Find every place my app uses a secret key: OpenAI or other AI providers, the Stripe secret key, the Supabase service role key, and any other private API key. Make sure each one is read from a server-only environment variable and never sent to the browser. In Next.js, no secret may use the NEXT_PUBLIC_ prefix. List what you moved, and tell me which keys I should rotate because they were exposed.',
      es: 'Encuentra cada sitio donde mi app usa una clave secreta: OpenAI u otros proveedores de IA, la clave secreta de Stripe, la service role de Supabase y cualquier otra clave privada. Asegúrate de que cada una se lee de una variable de entorno solo de servidor y nunca llega al navegador. En Next.js, ninguna clave secreta puede llevar el prefijo NEXT_PUBLIC_. Haz una lista de lo que has movido y dime qué claves debería rotar porque han estado expuestas.',
    },
  },
  {
    id: 'history',
    area: { en: 'Keys and secrets', es: 'Claves y secretos' },
    question: {
      en: 'Have you checked that no key was ever committed to your git history, even one you later deleted?',
      es: '¿Has comprobado que nunca se ha subido una clave al historial de git, ni siquiera una que borraste después?',
    },
    why: {
      en: 'Deleting a key from the code doesn’t remove it from the history. If the repo is ever shared or made public, it’s still there.',
      es: 'Borrar una clave del código no la quita del historial. Si alguna vez compartes el repositorio o lo haces público, sigue ahí.',
    },
    severity: 'medium',
    finding: {
      en: 'Old keys may still be in your git history',
      es: 'Puede que queden claves antiguas en el historial de git',
    },
    prompt: {
      en: 'Help me scan the full git history of this repository for committed secrets using gitleaks (or trufflehog). Give me the exact commands to run. For each secret found, tell me which service it belongs to and how to rotate it. Then add a .gitignore entry for env files and a pre-commit check so it can’t happen again.',
      es: 'Ayúdame a buscar secretos en todo el historial de git de este repositorio con gitleaks (o trufflehog). Dame los comandos exactos. Para cada secreto que aparezca, dime de qué servicio es y cómo rotarlo. Después añade los archivos env al .gitignore y una comprobación pre-commit para que no vuelva a pasar.',
    },
  },
  {
    id: 'paywall',
    area: { en: 'Payments', es: 'Pagos' },
    question: {
      en: 'Is access to paid features decided on the server, from your payment records, and never by the browser?',
      es: '¿El acceso a lo que es de pago se decide en el servidor, según tus registros de pago, y nunca en el navegador?',
    },
    why: {
      en: 'If the browser decides who has paid, anyone can flip that switch and get your product for free.',
      es: 'Si es el navegador el que decide quién ha pagado, cualquiera puede cambiarlo y usar tu producto gratis.',
    },
    na: { en: 'Nothing in my app is paid', es: 'No hay nada de pago en mi app' },
    severity: 'high',
    finding: {
      en: 'The paywall may be skippable',
      es: 'Puede que se pueda saltar el pago',
    },
    prompt: {
      en: 'Find every paid feature in my app. Make sure access is checked on the server, using the subscription status stored in my database from Stripe webhooks, and not from anything the browser sends (such as a plan field, a query string, or local storage). Paid API routes must refuse requests from users without an active subscription. Show me each check you added.',
      es: 'Encuentra cada función de pago de mi app. Asegúrate de que el acceso se comprueba en el servidor, con el estado de la suscripción guardado en mi base de datos a partir de los webhooks de Stripe, y no con nada que mande el navegador (como un campo de plan, un parámetro en la URL o el local storage). Las rutas de pago de la API tienen que rechazar a los usuarios sin una suscripción activa. Enséñame cada comprobación que añadas.',
    },
  },
  {
    id: 'webhook',
    area: { en: 'Payments', es: 'Pagos' },
    question: {
      en: 'Does your Stripe webhook verify the signature on every event before it acts on it?',
      es: '¿Tu webhook de Stripe verifica la firma de cada evento antes de hacer nada con él?',
    },
    why: {
      en: 'An unsigned webhook endpoint will believe anyone who tells it a payment succeeded.',
      es: 'Un webhook sin firma se cree a cualquiera que le diga que un pago ha salido bien.',
    },
    na: { en: 'I don’t use Stripe', es: 'No uso Stripe' },
    severity: 'medium',
    finding: {
      en: 'Fake payment events may be accepted',
      es: 'Puede que se acepten eventos de pago falsos',
    },
    prompt: {
      en: 'Review my Stripe webhook handler. Make sure it reads the raw request body and verifies the Stripe-Signature header with stripe.webhooks.constructEvent and my webhook signing secret before doing anything. Reject the request with a 400 if verification fails. Make the handler safe to run twice for the same event.',
      es: 'Revisa el manejador del webhook de Stripe. Asegúrate de que lee el cuerpo sin procesar de la petición y verifica la cabecera Stripe-Signature con stripe.webhooks.constructEvent y mi secreto de firma antes de hacer nada. Si la verificación falla, que responda con un 400. Haz que el manejador se pueda ejecutar dos veces con el mismo evento sin problemas.',
    },
  },
  {
    id: 'aiLimits',
    area: { en: 'AI features', es: 'Funciones de IA' },
    question: {
      en: 'If your app calls an AI model, is there a per-user rate limit and a spending cap?',
      es: 'Si tu app llama a un modelo de IA, ¿hay un límite de uso por usuario y un tope de gasto?',
    },
    why: {
      en: 'Without limits, one script hammering your AI route can run up a bill of thousands overnight.',
      es: 'Sin límites, un solo script atacando tu ruta de IA te puede dejar una factura de miles en una noche.',
    },
    na: { en: 'My app doesn’t use AI', es: 'Mi app no usa IA' },
    severity: 'medium',
    finding: {
      en: 'Someone could run up your AI bill',
      es: 'Alguien podría dispararte la factura de IA',
    },
    prompt: {
      en: 'Add protection to every route in my app that calls an AI model: require a signed-in user, add a per-user rate limit (for example 20 requests per minute and a daily cap), cap the input length and max output tokens, and return a clear error when a limit is hit. Then tell me where to set a monthly spending limit in my AI provider’s dashboard.',
      es: 'Protege cada ruta de mi app que llame a un modelo de IA: exige un usuario con sesión, añade un límite por usuario (por ejemplo 20 peticiones por minuto y un tope diario), limita la longitud de la entrada y los tokens máximos de salida, y devuelve un error claro cuando se alcance un límite. Después dime dónde poner un límite de gasto mensual en el panel de mi proveedor de IA.',
    },
  },
  {
    id: 'aiOutput',
    area: { en: 'AI features', es: 'Funciones de IA' },
    question: {
      en: 'Do you check what the AI model returns before your app acts on it, runs a tool, or shows it as HTML?',
      es: '¿Compruebas lo que devuelve el modelo de IA antes de que tu app actúe, ejecute una herramienta o lo muestre como HTML?',
    },
    why: {
      en: 'A user can talk the model into returning something you didn’t plan for. If your app trusts it blindly, so does the attacker.',
      es: 'Un usuario puede convencer al modelo de que devuelva algo que no esperabas. Si tu app se lo cree sin mirar, el atacante también gana.',
    },
    na: { en: 'My app doesn’t use AI', es: 'Mi app no usa IA' },
    severity: 'medium',
    finding: {
      en: 'AI output may be trusted without checking',
      es: 'Puede que la salida de la IA se use sin comprobar',
    },
    prompt: {
      en: 'Find every place my app uses AI model output to make a decision, call a function or tool, write to the database, or render HTML. Validate the output against a strict schema (for example with zod) before using it, allowlist which tools can be called and check their arguments, and render model text as plain text rather than HTML. Show me each change.',
      es: 'Encuentra cada sitio donde mi app usa la salida del modelo de IA para tomar una decisión, llamar a una función o herramienta, escribir en la base de datos o mostrar HTML. Valida la salida con un esquema estricto (por ejemplo con zod) antes de usarla, limita qué herramientas se pueden llamar y comprueba sus argumentos, y muestra el texto del modelo como texto plano y no como HTML. Enséñame cada cambio.',
    },
  },
  {
    id: 'admin',
    area: { en: 'Access control', es: 'Control de acceso' },
    question: {
      en: 'Are admin pages and admin API routes blocked on the server for normal users, not just hidden from the menu?',
      es: '¿Las páginas y rutas de administración están bloqueadas en el servidor para usuarios normales, y no solo ocultas en el menú?',
    },
    why: {
      en: 'Hiding a link isn’t the same as locking the door. Anyone who guesses the address can walk in.',
      es: 'Ocultar un enlace no es cerrar la puerta. Cualquiera que adivine la dirección puede entrar.',
    },
    na: { en: 'My app has no admin area', es: 'Mi app no tiene zona de administración' },
    severity: 'high',
    finding: {
      en: 'Admin features may be open to normal users',
      es: 'Puede que las funciones de administración estén abiertas a cualquiera',
    },
    prompt: {
      en: 'List every admin page, admin API route and admin server action in my app. Make sure each one checks on the server that the signed-in user has the admin role, read from the database or a verified token and never from the browser, and returns 403 otherwise. Show me each check you added.',
      es: 'Haz una lista de cada página, ruta de la API y server action de administración de mi app. Asegúrate de que cada una comprueba en el servidor que el usuario con sesión tiene el rol de administrador, leído de la base de datos o de un token verificado y nunca del navegador, y que si no responde con un 403. Enséñame cada comprobación que añadas.',
    },
  },
  {
    id: 'input',
    area: { en: 'Input', es: 'Entradas' },
    question: {
      en: 'Does every API route check the data it receives (types, lengths, allowed values) before using it?',
      es: '¿Cada ruta de la API comprueba los datos que recibe (tipos, longitudes, valores permitidos) antes de usarlos?',
    },
    why: {
      en: 'Unchecked input is how a form field ends up changing someone’s role, price, or another user’s data.',
      es: 'Por las entradas sin comprobar es como un campo de un formulario acaba cambiando un rol, un precio o los datos de otro usuario.',
    },
    severity: 'medium',
    finding: {
      en: 'Routes may accept data they shouldn’t',
      es: 'Puede que las rutas acepten datos que no deberían',
    },
    prompt: {
      en: 'Add input validation to every API route and server action in my app with a schema library such as zod. Only accept the fields each route needs, with types, lengths and allowed values, and reject anything else with a 400. Make sure fields like role, price, user_id or is_admin can never be set from the request body.',
      es: 'Añade validación de entradas a cada ruta de la API y server action de mi app con una librería de esquemas como zod. Acepta solo los campos que necesita cada ruta, con tipos, longitudes y valores permitidos, y rechaza todo lo demás con un 400. Asegúrate de que campos como role, price, user_id o is_admin no se puedan cambiar nunca desde el cuerpo de la petición.',
    },
  },
]
