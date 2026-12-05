'use client'

import Link from 'next/link'
import { FiCheck } from 'react-icons/fi'
import { useLanguage } from './LanguageProvider'

const COPY = {
  en: {
    title: 'What you get, one week after you send the code',
    lede: 'It goes the same way every time. You give me read access to the repo, and a week later we’re on a call going through what I found.',
    steps: [
      { title: 'Automated scan', body: 'llm-audit runs over the whole repo and flags the known patterns.' },
      { title: 'Read by hand', body: 'I read the code an attacker would go after first, for what a scanner misses.' },
      { title: 'A fix for every finding', body: 'Each one written up in plain English, with a prompt you paste into your AI tool.' },
      { title: 'Walkthrough call', body: 'We go through it together until you know what to fix first and why.' },
    ],
    checksTitle: 'What I check',
    checks: [
      'Whether one user can read or change another user’s data',
      'Whether the paywall can be skipped',
      'API keys and secrets that reached the browser or the repo',
      'AI features a stranger can abuse, or use to run up your bill',
    ],
    termsTitle: 'The terms',
    terms: [
      'Fixed scope and fixed price, agreed before I start',
      'Back to you in one week',
      'Keep shipping while I review',
      'In English or Spanish, whichever you prefer',
    ],
    cta: 'Get a human review',
    more: 'How the review works in detail',
  },
  es: {
    title: 'Lo que recibes una semana después de mandarme el código',
    lede: 'Siempre va igual. Me das acceso de lectura al repositorio y una semana después estamos en una llamada repasando lo que he encontrado.',
    steps: [
      { title: 'Escaneo automático', body: 'llm-audit recorre todo el repositorio y marca los patrones conocidos.' },
      { title: 'Lectura a mano', body: 'Leo el código al que iría primero un atacante, para lo que el escáner no ve.' },
      { title: 'Un arreglo por fallo', body: 'Cada uno explicado sin tecnicismos, con un prompt para pegar en tu herramienta de IA.' },
      { title: 'Llamada final', body: 'Lo repasamos juntos hasta que sepas qué arreglar primero y por qué.' },
    ],
    checksTitle: 'Qué reviso',
    checks: [
      'Si un usuario puede ver o cambiar los datos de otro',
      'Si alguien puede saltarse el pago',
      'Claves y secretos que han acabado en el navegador o en el repositorio',
      'Funciones de IA que un desconocido puede usar mal o para dispararte la factura',
    ],
    termsTitle: 'Las condiciones',
    terms: [
      'Alcance y precio cerrados antes de empezar',
      'La tienes en una semana',
      'Sigue publicando mientras reviso',
      'En inglés o en español, como prefieras',
    ],
    cta: 'Pide una revisión humana',
    more: 'Cómo funciona la revisión, en detalle',
  },
}

export default function ReviewSection({ showMore = true }: { showMore?: boolean } = {}) {
  const { language, pathFor } = useLanguage()
  const c = COPY[language === 'es' ? 'es' : 'en']

  return (
    <section id="review" className="section-padding border-t border-line">
      <div className="container-max">
        <div className="max-w-3xl">
          <h2 className="display-lg">{c.title}</h2>
          <p className="lede mt-6 prose-measure">{c.lede}</p>
        </div>

        {/* A real sequence, so it is numbered. */}
        <ol className="mt-14 md:mt-20 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-10">
          {c.steps.map((step, i) => (
            <li key={step.title} className="relative pt-6 border-t-2 border-fg">
              <span className="block text-[0.9375rem] font-semibold text-faint tabular-nums">
                {language === 'es' ? `Paso ${i + 1}` : `Step ${i + 1}`}
              </span>
              <h3 className="mt-2 text-[1.35rem] font-semibold leading-tight">{step.title}</h3>
              <p className="mt-2 text-muted leading-relaxed">{step.body}</p>
            </li>
          ))}
        </ol>

        <div className="mt-16 md:mt-24 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
          <div className="lg:col-span-7">
            <h3 className="display-md">{c.checksTitle}</h3>
            <ul className="mt-6 divide-y divide-line border-y border-line">
              {c.checks.map((item) => (
                <li key={item} className="flex gap-4 py-4 text-[1.0625rem] leading-snug">
                  <span aria-hidden className="mt-0.5 shrink-0 w-6 h-6 rounded-full bg-signal-soft text-signal inline-flex items-center justify-center">
                    <FiCheck className="w-3.5 h-3.5" strokeWidth={3} />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-panel bg-raised border border-line p-7 md:p-9 h-full flex flex-col">
              <h3 className="display-md">{c.termsTitle}</h3>
              <ul className="mt-6 space-y-3 text-[1.0625rem]">
                {c.terms.map((term) => (
                  <li key={term} className="flex gap-3 leading-snug">
                    <span aria-hidden className="mt-[0.55em] w-1.5 h-1.5 rounded-full bg-fg shrink-0" />
                    {term}
                  </li>
                ))}
              </ul>
              <div className="mt-auto pt-8 flex flex-col gap-4 items-start">
                <Link href={`${pathFor('/contact')}?topic=review`} className="btn btn-primary">
                  {c.cta}
                </Link>
                {showMore && (
                  <Link href={pathFor('/security-review')} className="link text-[0.9375rem]">
                    {c.more}
                  </Link>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
