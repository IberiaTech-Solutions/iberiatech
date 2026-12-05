'use client'

import { useEffect, useMemo, useState } from 'react'
import { FiMail, FiMessageCircle } from 'react-icons/fi'
import { useLanguage } from '@/components/LanguageProvider'
import NextSteps from '@/components/NextSteps'
import { CALENDLY_URL, EMAIL, whatsappLink } from '@/lib/site'

type Option = { id: string; en: string; es: string }

const NEEDS: Option[] = [
  { id: 'review', en: 'A security review of my app', es: 'Una revisión de seguridad de mi app' },
  { id: 'website', en: 'A new website or online store', es: 'Una web o tienda online nueva' },
  { id: 'bilingual', en: 'My site in English and Spanish', es: 'Mi web en inglés y español' },
  { id: 'software', en: 'Custom software for my business', es: 'Software a medida para mi negocio' },
  { id: 'ai', en: 'An AI chatbot or automation', es: 'Un chatbot o automatización con IA' },
  { id: 'unsure', en: 'Not sure yet', es: 'Todavía no lo sé' },
]

const TOOLS = ['Lovable', 'Bolt', 'Cursor', 'Replit', 'v0', 'Claude Code']

const WHEN: Option[] = [
  { id: 'asap', en: 'As soon as possible', es: 'Lo antes posible' },
  { id: 'month', en: 'In the next month or two', es: 'En el próximo mes o dos' },
  { id: 'exploring', en: 'Just exploring', es: 'Solo estoy mirando' },
]

const COPY = {
  en: {
    title: 'Tell me what you’re working on.',
    letter:
      'Pick what fits below and I’ll turn it into a short message you can send by email or WhatsApp. No long forms, no funnels. You’ll hear back from me within two business days.',
    sig: 'Luis Javier Lozoya, founder',
    need: 'What do you need?',
    tool: 'What did you build it with?',
    other: 'Something else',
    when: 'When?',
    about: 'Anything else I should know?',
    aboutPh: 'A link to the app or site, what it does, what worries you about it',
    name: 'Your name',
    preview: 'Your message',
    email: 'Send by email',
    whatsapp: 'Send on WhatsApp',
    pick: 'Pick at least what you need, and the message writes itself.',
    callTitle: 'Rather talk?',
    callBody: 'A free 30-minute video call. We go through what you have and agree the scope and the price.',
    book: 'Book a free call',
    direct: 'Or write directly',
  },
  es: {
    title: 'Cuéntame en qué estás trabajando.',
    letter:
      'Elige lo que encaje y lo convierto en un mensaje corto que puedes mandar por email o WhatsApp. Sin formularios largos ni embudos. Te contesto yo mismo en dos días laborables como mucho.',
    sig: 'Luis Javier Lozoya, fundador',
    need: '¿Qué necesitas?',
    tool: '¿Con qué la has hecho?',
    other: 'Otra cosa',
    when: '¿Para cuándo?',
    about: '¿Algo más que deba saber?',
    aboutPh: 'Un enlace a la app o la web, qué hace, qué te preocupa',
    name: 'Tu nombre',
    preview: 'Tu mensaje',
    email: 'Enviar por email',
    whatsapp: 'Enviar por WhatsApp',
    pick: 'Elige al menos qué necesitas y el mensaje se escribe solo.',
    callTitle: '¿Prefieres hablar?',
    callBody: 'Una videollamada gratis de 30 minutos. Repasamos lo que tienes y cerramos alcance y precio.',
    book: 'Reserva una llamada gratis',
    direct: 'O escríbeme directamente',
  },
}

function Chip({
  selected,
  onClick,
  children,
}: {
  selected: boolean
  onClick: () => void
  children: React.ReactNode
}) {
  return (
    <button
      type="button"
      aria-pressed={selected}
      onClick={onClick}
      className={`min-h-[44px] px-4 rounded-full border text-[0.9375rem] font-medium transition-colors ${
        selected ? 'bg-fg text-paper border-fg' : 'border-line-strong text-muted hover:text-fg hover:border-fg'
      }`}
    >
      {children}
    </button>
  )
}

export default function ContactPage() {
  const { language } = useLanguage()
  const lang = language === 'es' ? 'es' : 'en'
  const c = COPY[lang]

  const [needs, setNeeds] = useState<string[]>([])
  const [tool, setTool] = useState<string | null>(null)
  const [when, setWhen] = useState<string | null>(null)
  const [about, setAbout] = useState('')
  const [name, setName] = useState('')

  // Links like /contact?topic=review arrive with the need already picked.
  useEffect(() => {
    const topic = new URLSearchParams(window.location.search).get('topic')
    if (topic && NEEDS.some((n) => n.id === topic)) setNeeds([topic])
  }, [])

  const toggleNeed = (id: string) =>
    setNeeds((prev) => (prev.includes(id) ? prev.filter((n) => n !== id) : [...prev, id]))

  const message = useMemo(() => {
    if (needs.length === 0) return ''
    const label = (list: Option[], id: string) => list.find((o) => o.id === id)?.[lang].toLowerCase() ?? ''
    const parts: string[] = []
    parts.push(lang === 'es' ? 'Hola Luis Javier,' : 'Hi Luis Javier,')
    parts.push('')
    const needText = needs.map((n) => label(NEEDS, n)).join(lang === 'es' ? ' y ' : ' and ')
    parts.push(lang === 'es' ? `Me interesa: ${needText}.` : `I’m looking for: ${needText}.`)
    if (needs.includes('review') && tool) {
      parts.push(lang === 'es' ? `La app está hecha con ${tool}.` : `The app is built with ${tool}.`)
    }
    if (when) parts.push(lang === 'es' ? `Plazo: ${label(WHEN, when)}.` : `Timing: ${label(WHEN, when)}.`)
    if (about.trim()) {
      parts.push('')
      parts.push(about.trim())
    }
    parts.push('')
    parts.push(name.trim() || (lang === 'es' ? 'Gracias' : 'Thanks'))
    return parts.join('\n')
  }, [needs, tool, when, about, name, lang])

  const subject =
    lang === 'es'
      ? `Proyecto: ${needs.map((n) => NEEDS.find((o) => o.id === n)?.es).join(', ') || 'consulta'}`
      : `Project: ${needs.map((n) => NEEDS.find((o) => o.id === n)?.en).join(', ') || 'enquiry'}`

  const mailto = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message)}`

  return (
    <>
      <div className="section-padding pt-10 md:pt-16">
        <div className="container-max">
          <header className="max-w-3xl">
            <h1 className="display-lg">{c.title}</h1>
            <p className="mt-6 prose-notes text-muted">{c.letter}</p>
            <p className="mt-3 text-[0.9375rem] text-faint font-serif italic">{c.sig}</p>
          </header>

          <div className="mt-12 md:mt-16 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <form className="lg:col-span-7 space-y-10" onSubmit={(e) => e.preventDefault()}>
              <fieldset>
                <legend className="text-[1.15rem] font-semibold text-fg">{c.need}</legend>
                <div className="mt-4 flex flex-wrap gap-2">
                  {NEEDS.map((n) => (
                    <Chip key={n.id} selected={needs.includes(n.id)} onClick={() => toggleNeed(n.id)}>
                      {n[lang]}
                    </Chip>
                  ))}
                </div>
              </fieldset>

              {needs.includes('review') && (
                <fieldset className="fade-up">
                  <legend className="text-[1.15rem] font-semibold text-fg">{c.tool}</legend>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {[...TOOLS, c.other].map((tl) => (
                      <Chip key={tl} selected={tool === tl} onClick={() => setTool(tool === tl ? null : tl)}>
                        {tl}
                      </Chip>
                    ))}
                  </div>
                </fieldset>
              )}

              <fieldset>
                <legend className="text-[1.15rem] font-semibold text-fg">{c.when}</legend>
                <div className="mt-4 flex flex-wrap gap-2">
                  {WHEN.map((w) => (
                    <Chip key={w.id} selected={when === w.id} onClick={() => setWhen(when === w.id ? null : w.id)}>
                      {w[lang]}
                    </Chip>
                  ))}
                </div>
              </fieldset>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <label className="sm:col-span-2 block">
                  <span className="text-[1.15rem] font-semibold text-fg">{c.about}</span>
                  <textarea
                    value={about}
                    onChange={(e) => setAbout(e.target.value)}
                    rows={3}
                    placeholder={c.aboutPh}
                    className="mt-3 w-full rounded-card border border-line-strong bg-raised px-4 py-3 text-fg placeholder:text-faint focus:outline-none focus:border-fg"
                  />
                </label>
                <label className="block">
                  <span className="text-[1.15rem] font-semibold text-fg">{c.name}</span>
                  <input
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    autoComplete="name"
                    className="mt-3 w-full rounded-card border border-line-strong bg-raised px-4 py-3 text-fg focus:outline-none focus:border-fg"
                  />
                </label>
              </div>

              <div className="rounded-panel border border-line bg-raised overflow-hidden">
                <p className="px-5 py-3 border-b border-line text-[0.9375rem] font-medium text-muted">{c.preview}</p>
                <pre className="px-5 py-4 whitespace-pre-wrap font-sans text-fg leading-relaxed min-h-[7rem]" aria-live="polite">
                  {message || <span className="text-faint">{c.pick}</span>}
                </pre>
                <div className="px-5 py-4 border-t border-line flex flex-col sm:flex-row gap-3">
                  <a
                    href={message ? mailto : undefined}
                    aria-disabled={!message}
                    className={`btn btn-primary ${message ? '' : 'opacity-40 pointer-events-none'}`}
                  >
                    <FiMail className="w-4 h-4" aria-hidden />
                    {c.email}
                  </a>
                  <a
                    href={message ? whatsappLink(message) : undefined}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-disabled={!message}
                    className={`btn btn-quiet ${message ? '' : 'opacity-40 pointer-events-none'}`}
                  >
                    <FiMessageCircle className="w-4 h-4" aria-hidden />
                    {c.whatsapp}
                  </a>
                </div>
              </div>
            </form>

            <aside className="lg:col-span-5 lg:sticky lg:top-24 space-y-4">
              <div className="rounded-panel bg-fg text-paper p-7">
                <p className="text-[1.25rem] font-semibold">{c.callTitle}</p>
                <p className="mt-2 text-paper/75 leading-relaxed">{c.callBody}</p>
                <a href={CALENDLY_URL} target="_blank" rel="noopener noreferrer" className="btn bg-paper text-fg hover:bg-paper/90 mt-6">
                  {c.book}
                </a>
              </div>
              <div className="rounded-panel border border-line p-7">
                <p className="text-[0.9375rem] text-faint">{c.direct}</p>
                <a href={`mailto:${EMAIL}`} className="link mt-2 inline-block text-[1.1rem] font-semibold break-all">
                  {EMAIL}
                </a>
                <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="link mt-2 block text-[1.1rem] font-semibold">
                  WhatsApp
                </a>
              </div>
            </aside>
          </div>
        </div>
      </div>
      <NextSteps />
    </>
  )
}
