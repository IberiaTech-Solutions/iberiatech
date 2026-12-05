'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useLanguage } from './LanguageProvider'
import { CALENDLY_URL } from '@/lib/site'

const COPY = {
  en: {
    title: 'What happens when you get in touch',
    steps: [
      'You book a call or send a short note about what you built, or what you need built.',
      'I read it myself and reply within two business days, in English or Spanish.',
      'On a free 30-minute call we agree the scope and the price. You decide afterwards, with the number in front of you.',
    ],
    book: 'Book a free call',
    write: 'Write to me instead',
    sig: 'Luis Javier',
  },
  es: {
    title: 'Qué pasa cuando me escribes',
    steps: [
      'Reservas una llamada o me mandas una nota corta sobre lo que has hecho o lo que necesitas.',
      'La leo yo mismo y te contesto en dos días laborables, en inglés o en español.',
      'En una llamada gratis de 30 minutos cerramos el alcance y el precio. Decides después, con el número delante.',
    ],
    book: 'Reserva una llamada gratis',
    write: 'Prefiero escribirte',
    sig: 'Luis Javier',
  },
}

// The close of every page: a short signed note rather than a banner.
export default function NextSteps() {
  const { language, pathFor } = useLanguage()
  const c = COPY[language === 'es' ? 'es' : 'en']

  return (
    <section className="section-padding border-t border-line">
      <div className="container-max grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
        <div className="lg:col-span-5">
          <h2 className="display-lg max-w-[14ch]">{c.title}</h2>
          <div className="mt-8 flex items-center gap-4">
            <span className="relative w-14 h-14 rounded-full overflow-hidden bg-sunken shrink-0">
              <Image src="/images/luis-lozoya.jpg" alt="" fill sizes="56px" className="object-cover" />
            </span>
            <span className="font-serif italic text-[1.35rem] text-fg">{c.sig}</span>
          </div>
        </div>
        <div className="lg:col-span-7">
          <ol className="prose-notes !max-w-none list-none !pl-0 space-y-6">
            {c.steps.map((s, i) => (
              <li key={s} className="flex gap-5 !mt-0 pb-6 border-b border-line">
                <span className="font-sans text-[0.9375rem] font-semibold text-faint tabular-nums pt-1 w-4 shrink-0">{i + 1}</span>
                <span>{s}</span>
              </li>
            ))}
          </ol>
          <div className="mt-8 flex flex-col sm:flex-row gap-3">
            <a href={CALENDLY_URL} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
              {c.book}
            </a>
            <Link href={pathFor('/contact')} className="btn btn-quiet">
              {c.write}
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
