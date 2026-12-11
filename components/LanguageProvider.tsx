'use client'

import { createContext, useContext, useState, useEffect, ReactNode } from 'react'
import { usePathname, useRouter } from 'next/navigation'
import { basePath, languageFromPath, localizePath, type Language } from '@/lib/i18n'

interface LanguageContextType {
  language: Language
  setLanguage: (lang: Language) => void
  t: (key: string) => string
  /** An English path, in the current language: '/work' becomes '/es/work'. */
  pathFor: (path: string) => string
  mounted: boolean
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined)

const translations = {
  en: {
    // Navigation
    'nav.home': 'Home',
    'nav.work': 'Work',
    'nav.services': 'Services',
    'nav.contact': 'Contact',
    'nav.notes': 'Notes',
    'nav.check': 'Free self-check',
    'cta.book': 'Book a free call',
    'cta.bookLong': 'Book a free 30-minute call',
    'cta.check': 'Check your app in 2 minutes',
    'cta.reply': 'I read every message and reply within two business days.',

    // Hero
    'hero.title': 'Your AI built the app. I make sure it doesn’t get you hacked.',
    'hero.subtitle':
      'Apps built with AI tools ship fast and skip the part where someone checks who can read whose data. I go through yours the way an attacker would, tell you what’s broken in plain English, and hand you the fixes.',
    'hero.cta.work': 'See my work',
    'hero.cta.contact': 'Get in touch',

    // Services overview
    'services.title': 'Other things I build',
    'services.subtitle':
      'The review is the main thing I do. I also build the software around it, in English and Spanish, and I write every line myself.',
    'services.web.title': 'Web & Ecommerce',
    'services.web.desc':
      'Your site is slow, looks like a template, or loses customers at checkout. Usually all three at once. I rebuild it so pages load fast on a phone and the checkout doesn’t leak buyers.',
    'services.bilingual.title': 'Bilingual & Multilingual Sites',
    'services.bilingual.desc':
      'Half your customers speak Spanish and your site is English-only. That is money walking out the door. I build sites in English, Spanish, and German where each language reads like it was written there, because it was.',
    'services.apps.title': 'Custom Business Applications',
    'services.apps.desc':
      'You run the business on spreadsheets, email, and three SaaS tools that don’t talk to each other. I replace the stack with one piece of software built around how you actually work. A dashboard, a portal, a marketplace, or an internal tool nobody outside the office will ever see.',
    'services.mobile.title': 'Mobile Apps',
    'services.mobile.desc':
      'You have an app idea, or an app someone started and never finished. I build iPhone apps end to end, from the first screen to the App Store, and I write every line myself.',
    'services.security.title': 'AI App Security Reviews',
    'services.security.desc':
      'You built the app with Lovable, Bolt, Cursor or another AI tool, and it works. What nobody has checked is whether a stranger can read your customers’ data, get past the paywall, or run up your OpenAI bill. A review has a fixed scope and a fixed price, and you get it back in one week. I run an automated scan with llm-audit, then read the code by hand to catch what a scanner misses. You get every finding written up with a prompt you can paste into your AI tool to fix it, plus a call where I walk you through all of it.',
    'services.ai.title': 'AI Integrations',
    'services.ai.desc':
      'If your staff spends half the day answering the same five questions, or you’re bleeding money to no shows, automate it. I build bilingual chatbots and WhatsApp flows that take bookings, answer FAQs, capture leads, and chase follow-ups, in whatever language the customer texted in.',
    'services.web.evidence': 'Concept redesign → Coastal Millwork & Supply',
    'services.bilingual.evidence':
      'Recently shipped → Tinta Gallery · Concept → NEVA Estudio',
    'services.apps.evidence': 'Live → Axis, a platform for exit-planning advisors',
    'services.mobile.evidence':
      'Live now: Standshot, filming locations for movie lovers, and Five Blasts, live vessel tracking for Charleston Harbor.',
    'services.security.evidence':
      'GIAC GCIH · GSEC · GFACT certified · 1st place, HackOps 2024 · author of llm-audit',
    'services.ai.evidence':
      'In build → bilingual booking bot + WhatsApp flow',
    'services.security.cta': 'Get a human review',
    'services.security.more': 'How the review works',
    'services.cta': 'See all services',

    // Process
    'process.title': 'How I work',
    'process.discovery.title': 'Discovery',
    'process.discovery.desc':
      'A call. What the business does, who buys from it, and what this thing has to accomplish.',
    'process.design.title': 'Design & planning',
    'process.design.desc':
      'Wireframes and architecture, plus a scope and a date. You approve both before I write code.',
    'process.build.title': 'Build',
    'process.build.desc':
      'I build it on a real URL you can open any time. Feedback goes in as we go, not in one pile at the end.',
    'process.launch.title': 'Launch & support',
    'process.launch.desc':
      'Deploy, hand over the keys, walk your team through running it. I stay on for maintenance if you want me on.',

    // Portfolio / Work
    'work.title': 'Selected work',
    'work.subtitle':
      'Recent projects, starting with the security side: llm-audit, the open source scanner behind my security reviews for apps built with AI. Next to it, the client builds. Websites, online stores, marketplaces, and the kind of custom software businesses build when the SaaS options stop fitting. Some shipped, some still in the oven.',
    'work.view': 'View project',
    'work.viewLive': 'View live site',
    'work.cta': 'See all work',
    'work.comingSoon': 'Coming soon',
    'work.concept': 'Concept redesign',
    'work.role': 'Role',
    'work.problem': 'The problem',
    'work.solution': 'The solution',
    'work.tech': 'Technologies',
    'work.back': 'Back to all work',

    // Contact
    'contact.title': 'Tell me about your project.',
    'contact.subtitle':
      'You’ll hear back within two business days, from Luis Javier directly.',
    'contact.email.label': 'Email',
    'contact.book.label': 'Book a call',
    'contact.book.desc': 'Schedule a 30-minute call at a time that works for you.',

    // About
    'about.kicker': 'Meet the founder',
    'about.heading': 'I’m Luis Javier. Founders now ship apps built with AI, and nobody checks the locks. I started IberiaTech to be the one who checks. It’s just me: I read your code myself and tell you straight what I find.',
    'about.body':
      'Security-focused software engineer based in the Charleston, SC area, originally from Spain. I studied architectural engineering at IE University and spent six years in commercial construction before switching to software in 2020. I work directly with every client, write the code myself, and think about security from day one of the project.',
    'about.security':
      'GIAC GCIH, GSEC and GFACT certified, the GCIH earned through the SANS CyberTalent Academy. 1st place at HackOps 2024, speaker and judge at HarborHack, and SANS Cyber Academy scholarship recipient.',
    'about.photoAlt': 'Luis Javier Lozoya, founder of IberiaTech Solutions',

    // Footer
    'footer.tagline': 'Charleston, SC. Bilingual by design.',
    'footer.services': 'Services',
    'footer.contact': 'Contact',
    'footer.rights': 'All rights reserved.',
  },
  es: {
    // Navegación
    'nav.home': 'Inicio',
    'nav.work': 'Proyectos',
    'nav.services': 'Servicios',
    'nav.contact': 'Contacto',
    'nav.notes': 'Notas',
    'nav.check': 'Autoevaluación gratis',
    'cta.book': 'Reserva una llamada gratis',
    'cta.bookLong': 'Reserva una llamada gratis de 30 minutos',
    'cta.check': 'Revisa tu app en 2 minutos',
    'cta.reply': 'Leo cada mensaje y contesto en dos días laborables como mucho.',

    // Hero
    'hero.title': 'La IA te hizo la app. Yo me aseguro de que no te la hackeen.',
    'hero.subtitle':
      'Las apps hechas con herramientas de IA salen rápido y se saltan la parte en la que alguien comprueba quién puede ver los datos de quién. Reviso la tuya como lo haría un atacante, te cuento qué falla sin tecnicismos y te doy los arreglos.',
    'hero.cta.work': 'Ver proyectos',
    'hero.cta.contact': 'Contactar',

    // Servicios overview
    'services.title': 'Otras cosas que construyo',
    'services.subtitle':
      'La revisión es lo principal. También construyo el software de alrededor, en inglés y español, y escribo cada línea yo mismo.',
    'services.web.title': 'Web y Ecommerce',
    'services.web.desc':
      'Tu web va lenta, parece una plantilla o pierde clientes en el checkout. Normalmente las tres cosas a la vez. La reconstruyo para que cargue rápido en móvil y que el checkout no pierda compradores por el camino.',
    'services.bilingual.title': 'Sitios Bilingües y Multilingües',
    'services.bilingual.desc':
      'La mitad de tus clientes hablan español y tu web es solo en inglés. Eso son ventas que se escapan. Hago webs en inglés, español y alemán donde cada idioma suena como si se hubiera escrito ahí, porque se ha escrito ahí.',
    'services.apps.title': 'Aplicaciones de Negocio a Medida',
    'services.apps.desc':
      'Llevas el negocio con hojas de cálculo, email y tres herramientas SaaS que no se hablan entre sí. Lo sustituyo por un software hecho a tu forma de trabajar. Un panel, un portal, un marketplace o una herramienta interna que no va a ver nadie de fuera.',
    'services.mobile.title': 'Apps Móviles',
    'services.mobile.desc':
      'Tienes una idea de app, o una app que alguien empezó y nunca terminó. Hago apps para iPhone de principio a fin, desde la primera pantalla hasta la App Store, y escribo cada línea yo mismo.',
    'services.security.title': 'Revisiones de Seguridad para Apps Hechas con IA',
    'services.security.desc':
      'Has hecho la app con Lovable, Bolt, Cursor u otra herramienta de IA, y funciona. Lo que nadie ha comprobado es si un desconocido puede ver los datos de tus clientes, saltarse el pago o dispararte la factura de OpenAI. La revisión tiene un alcance cerrado y un precio cerrado, y la tienes en una semana. Paso un escaneo automático con llm-audit y luego leo el código a mano para encontrar lo que el escáner no ve. Recibes cada fallo por escrito con un prompt que puedes pegar en tu herramienta de IA para arreglarlo, y una llamada en la que te lo explico todo.',
    'services.ai.title': 'Integraciones de IA',
    'services.ai.desc':
      'Si tu equipo pasa medio día respondiendo las mismas cinco preguntas, o estás perdiendo dinero por no shows, se automatiza. Construyo chatbots bilingües y flujos de WhatsApp que cogen reservas, responden FAQs, captan leads y persiguen seguimientos, en el idioma en el que el cliente te escribió.',
    'services.web.evidence': 'Rediseño conceptual → Coastal Millwork & Supply',
    'services.bilingual.evidence':
      'Recién entregado → Tinta Gallery · Concepto → NEVA Estudio',
    'services.apps.evidence': 'En producción → Axis, plataforma para asesores de salida',
    'services.mobile.evidence':
      'Ya disponibles: Standshot, localizaciones de rodaje para amantes del cine, y Five Blasts, seguimiento de barcos en directo en el puerto de Charleston.',
    'services.security.evidence':
      'GIAC GCIH · GSEC · GFACT · 1º puesto HackOps 2024 · autor de llm-audit',
    'services.ai.evidence':
      'En desarrollo → bot de reservas bilingüe + flujo WhatsApp',
    'services.security.cta': 'Pide una revisión humana',
    'services.security.more': 'Cómo funciona la revisión',
    'services.cta': 'Ver todos los servicios',

    // Proceso
    'process.title': 'Cómo trabajo',
    'process.discovery.title': 'Descubrimiento',
    'process.discovery.desc':
      'Una llamada. Qué hace el negocio, quién le compra y qué tiene que conseguir esto.',
    'process.design.title': 'Diseño y planificación',
    'process.design.desc':
      'Wireframes y arquitectura, más un alcance y una fecha. Apruebas los dos antes de que escriba código.',
    'process.build.title': 'Desarrollo',
    'process.build.desc':
      'Lo construyo en una URL real que puedes abrir cuando quieras. El feedback entra sobre la marcha, no todo junto al final.',
    'process.launch.title': 'Lanzamiento y soporte',
    'process.launch.desc':
      'Despliegue, te entrego las llaves y le enseño a tu equipo a manejarlo. Sigo con el mantenimiento si me quieres ahí.',

    // Portafolio / Proyectos
    'work.title': 'Proyectos seleccionados',
    'work.subtitle':
      'Proyectos recientes, empezando por la parte de seguridad: llm-audit, el escáner open source que uso en mis revisiones de seguridad de apps hechas con IA. Al lado, los proyectos para clientes. Webs, tiendas online, marketplaces y el tipo de software a medida que se construye cuando las opciones SaaS dejan de encajar. Algunos ya entregados, otros todavía en el horno.',
    'work.view': 'Ver proyecto',
    'work.viewLive': 'Ver sitio en vivo',
    'work.cta': 'Ver todos los proyectos',
    'work.comingSoon': 'Próximamente',
    'work.concept': 'Rediseño conceptual',
    'work.role': 'Rol',
    'work.problem': 'El problema',
    'work.solution': 'La solución',
    'work.tech': 'Tecnologías',
    'work.back': 'Volver a todos los proyectos',

    // Contacto
    'contact.title': 'Cuéntame tu proyecto.',
    'contact.subtitle':
      'Te contesto yo mismo en un máximo de dos días laborables.',
    'contact.email.label': 'Email',
    'contact.book.label': 'Reservar llamada',
    'contact.book.desc':
      'Agenda una llamada de 30 minutos en el horario que mejor te venga.',

    // Sobre nosotros
    'about.kicker': 'Conoce al fundador',
    'about.heading': 'Soy Luis Javier. Hoy los fundadores lanzan apps hechas con IA y nadie comprueba si han echado el cerrojo. Fundé IberiaTech para ser quien lo comprueba. Soy yo solo: leo tu código yo mismo y te digo sin rodeos lo que encuentro.',
    'about.body':
      'Ingeniero de software con enfoque en seguridad, basado en el área de Charleston, SC, originario de España. Estudié arquitectura técnica en IE University y trabajé seis años en construcción comercial antes de pasarme al software en 2020. Trabajo directamente con cada cliente, escribo el código yo mismo, y pienso en la seguridad desde el primer día del proyecto.',
    'about.security':
      'Certificado GIAC GCIH, GSEC y GFACT, el GCIH obtenido a través de la SANS CyberTalent Academy. Primer puesto en HackOps 2024, ponente y jurado en HarborHack, y becario de la SANS Cyber Academy.',
    'about.photoAlt': 'Luis Javier Lozoya, fundador de IberiaTech Solutions',

    // Footer
    'footer.tagline': 'Charleston, SC. Bilingüe por diseño.',
    'footer.services': 'Servicios',
    'footer.contact': 'Contacto',
    'footer.rights': 'Todos los derechos reservados.',
  },
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  // The language is the URL's, so the server renders the right one and each
  // language has addresses search engines can index. /es is Spanish.
  const pathname = usePathname() ?? '/'
  const router = useRouter()
  const language = languageFromPath(pathname)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  const setLanguage = (lang: Language) => {
    if (lang === language) return
    router.push(localizePath(basePath(pathname), lang))
  }

  const pathFor = (path: string) => localizePath(path, language)

  const t = (key: string): string => {
    const langDict = translations[language] as Record<string, string>
    return langDict[key] ?? key
  }

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t, pathFor, mounted }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const ctx = useContext(LanguageContext)
  if (!ctx) {
    throw new Error('useLanguage must be used within a LanguageProvider')
  }
  return ctx
}
