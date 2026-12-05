'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useLanguage } from './LanguageProvider'
import { QUESTIONS, SELF_CHECK_STORAGE_KEY, type Answer } from '@/data/selfcheck'

/**
 * The self-check's first question, answerable right here. Answering saves it
 * and carries on at /check, so the visitor has already started.
 */
export default function CheckTeaser() {
  const { language, pathFor } = useLanguage()
  const router = useRouter()
  const es = language === 'es'
  const lang = es ? 'es' : 'en'
  const q = QUESTIONS[0]

  const answer = (value: Answer) => {
    try {
      const raw = window.localStorage.getItem(SELF_CHECK_STORAGE_KEY)
      const saved = raw ? JSON.parse(raw) : { answers: {} }
      saved.answers = { ...saved.answers, [q.id]: value }
      saved.updatedAt = Date.now()
      window.localStorage.setItem(SELF_CHECK_STORAGE_KEY, JSON.stringify(saved))
    } catch {
      // Without storage the check still opens, just without this answer.
    }
    router.push(pathFor('/check'))
  }

  const options: { value: Answer; label: string }[] = [
    { value: 'yes', label: es ? 'Sí' : 'Yes' },
    { value: 'no', label: 'No' },
    { value: 'unsure', label: es ? 'No lo sé' : 'Not sure' },
    ...(q.na ? [{ value: 'na' as Answer, label: q.na[lang] }] : []),
  ]

  return (
    <section className="section-padding bg-sunken border-y border-line">
      <div className="container-max grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
        <div className="lg:col-span-5">
          <h2 className="display-md">
            {es ? 'Antes de hablar conmigo, revisa tu app tú mismo' : 'Before you talk to me, check your app yourself'}
          </h2>
          <p className="mt-4 text-muted leading-relaxed">
            {es
              ? 'Diez preguntas, unos dos minutos, gratis. Te llevas una lista de qué arreglar primero y un prompt para cada cosa. Tus respuestas no salen de tu navegador.'
              : 'Ten questions, about two minutes, free. You leave with a list of what to fix first and a prompt for each item. Your answers never leave your browser.'}
          </p>
          <Link href={pathFor('/check')} className="link inline-block mt-5 text-[0.9375rem]">
            {es ? 'Ver las diez preguntas' : 'See all ten questions'}
          </Link>
        </div>
        <fieldset className="lg:col-span-7 lg:pl-14 lg:border-l border-line">
          <legend className="text-[0.9375rem] text-faint tabular-nums">
            {es ? `Pregunta 1 de ${QUESTIONS.length}` : `Question 1 of ${QUESTIONS.length}`}
          </legend>
          <p className="mt-2 text-[1.5rem] md:text-[1.75rem] font-semibold leading-snug text-fg" style={{ fontStretch: '88%', fontVariationSettings: "'wdth' 88" }}>
            {q.question[lang]}
          </p>
          <p className="mt-3 text-muted leading-relaxed prose-measure">{q.why[lang]}</p>
          <div className="mt-6 flex flex-wrap gap-2">
            {options.map((o) => (
              <button
                key={o.value}
                type="button"
                onClick={() => answer(o.value)}
                className="min-h-[44px] px-5 rounded-full border border-line-strong bg-raised text-[0.9375rem] font-medium text-fg hover:border-fg transition-colors"
              >
                {o.label}
              </button>
            ))}
          </div>
        </fieldset>
      </div>
    </section>
  )
}
