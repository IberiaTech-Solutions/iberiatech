'use client'

import { useEffect, useMemo, useState } from 'react'
import Link from 'next/link'
import { FiCheck, FiCopy } from 'react-icons/fi'
import { useLanguage } from './LanguageProvider'
import { QUESTIONS, SELF_CHECK_STORAGE_KEY, type Answer } from '@/data/selfcheck'
import { CALENDLY_URL } from '@/lib/site'

type Answers = Record<string, Answer>

const COPY = {
  en: {
    title: 'Is your AI-built app safe to launch?',
    lede: 'Ten questions, about two minutes. You get a list of what to fix first, each with a prompt to paste into the tool you built the app with.',
    privacy: 'Your answers stay in this browser. Nothing is sent anywhere, and you can come back to finish later.',
    yes: 'Yes',
    no: 'No',
    unsure: 'Not sure',
    progress: (n: number, total: number) => `${n} of ${total} answered`,
    report: 'Your report',
    empty: 'Answer the first question and your report starts here.',
    passed: (p: number, t: number) => `${p} of ${t} checks passed`,
    fixFirst: 'Fix first',
    fixSoon: 'Fix soon',
    copy: 'Copy fix prompt',
    copied: 'Copied',
    copyAll: 'Copy all fix prompts',
    allClear:
      'Every check passed, by your own account. A self-check only knows what you tell it. The review reads the code itself.',
    caveat: 'A self-check only knows what you tell it. “Not sure” counts as a finding, because that is how it usually turns out.',
    nextTitle: 'Want the code checked for real?',
    nextBody: 'A review reads your actual code. Fixed scope, fixed price, back to you in one week.',
    book: 'Book a free call',
    review: 'Get a human review',
    reset: 'Start over',
    soFar: 'So far, every answer is a pass. Keep going.',
  },
  es: {
    title: '¿Tu app hecha con IA está lista para salir?',
    lede: 'Diez preguntas, unos dos minutos. Recibes una lista de lo que arreglar primero, cada cosa con un prompt para pegar en la herramienta con la que hiciste la app.',
    privacy: 'Tus respuestas se quedan en este navegador. No se envía nada, y puedes volver a terminar más tarde.',
    yes: 'Sí',
    no: 'No',
    unsure: 'No lo sé',
    progress: (n: number, total: number) => `${n} de ${total} respondidas`,
    report: 'Tu informe',
    empty: 'Responde la primera pregunta y tu informe empieza aquí.',
    passed: (p: number, t: number) => `${p} de ${t} comprobaciones superadas`,
    fixFirst: 'Arreglar primero',
    fixSoon: 'Arreglar pronto',
    copy: 'Copiar prompt',
    copied: 'Copiado',
    copyAll: 'Copiar todos los prompts',
    allClear:
      'Todo superado, según tus respuestas. Una autoevaluación solo sabe lo que tú le cuentas. La revisión lee el código.',
    caveat: 'Una autoevaluación solo sabe lo que tú le cuentas. “No lo sé” cuenta como fallo, porque normalmente lo acaba siendo.',
    nextTitle: '¿Quieres que alguien mire el código de verdad?',
    nextBody: 'Una revisión lee tu código de verdad. Alcance y precio cerrados, la tienes en una semana.',
    book: 'Reserva una llamada gratis',
    review: 'Pide una revisión humana',
    reset: 'Empezar de nuevo',
    soFar: 'De momento, todo superado. Sigue.',
  },
}

export function readSelfCheck(): { answers: Answers; updatedAt: number } | null {
  try {
    const raw = window.localStorage.getItem(SELF_CHECK_STORAGE_KEY)
    return raw ? JSON.parse(raw) : null
  } catch {
    return null
  }
}

export default function SelfCheck() {
  const { language, pathFor } = useLanguage()
  const lang = language === 'es' ? 'es' : 'en'
  const c = COPY[lang]
  const [answers, setAnswers] = useState<Answers>({})
  const [loaded, setLoaded] = useState(false)
  const [copied, setCopied] = useState<string | null>(null)

  useEffect(() => {
    const saved = readSelfCheck()
    if (saved?.answers) setAnswers(saved.answers)
    setLoaded(true)
  }, [])

  useEffect(() => {
    if (!loaded) return
    try {
      if (Object.keys(answers).length === 0) {
        window.localStorage.removeItem(SELF_CHECK_STORAGE_KEY)
      } else {
        window.localStorage.setItem(
          SELF_CHECK_STORAGE_KEY,
          JSON.stringify({ answers, updatedAt: Date.now() })
        )
      }
    } catch {
      // Private mode or storage full: the check still works, it just won't resume.
    }
  }, [answers, loaded])

  const answered = Object.keys(answers).length
  const applicable = QUESTIONS.filter((q) => answers[q.id] && answers[q.id] !== 'na')
  const passed = applicable.filter((q) => answers[q.id] === 'yes').length
  const findings = useMemo(
    () =>
      QUESTIONS.filter((q) => answers[q.id] === 'no' || answers[q.id] === 'unsure').sort(
        (a, b) => (a.severity === b.severity ? 0 : a.severity === 'high' ? -1 : 1)
      ),
    [answers]
  )
  const complete = answered === QUESTIONS.length

  const copy = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text)
      setCopied(id)
      window.setTimeout(() => setCopied((cur) => (cur === id ? null : cur)), 1800)
    } catch {
      setCopied(null)
    }
  }

  const choose = (id: string, value: Answer) => setAnswers((prev) => ({ ...prev, [id]: value }))

  return (
    <div className="section-padding pt-10 md:pt-16">
      <div className="container-max">
        <header className="max-w-3xl">
          <h1 className="display-lg">{c.title}</h1>
          <p className="lede mt-6 prose-measure">{c.lede}</p>
          <p className="mt-4 text-[0.9375rem] text-faint prose-measure">{c.privacy}</p>
        </header>

        <div className="mt-12 md:mt-16 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <div className="lg:col-span-7">
            <div className="flex items-center gap-4 mb-2" aria-live="polite">
              <div className="h-1.5 flex-1 rounded-full bg-sunken overflow-hidden" aria-hidden>
                <div
                  className="h-full bg-fg rounded-full transition-[width] duration-300"
                  style={{ width: `${(answered / QUESTIONS.length) * 100}%` }}
                />
              </div>
              <span className="text-[0.9375rem] text-muted tabular-nums shrink-0">
                {c.progress(answered, QUESTIONS.length)}
              </span>
            </div>

            <ol className="divide-y divide-line">
              {QUESTIONS.map((q, i) => {
                const current = answers[q.id]
                const options: { value: Answer; label: string }[] = [
                  { value: 'yes', label: c.yes },
                  { value: 'no', label: c.no },
                  { value: 'unsure', label: c.unsure },
                  ...(q.na ? [{ value: 'na' as Answer, label: q.na[lang] }] : []),
                ]
                return (
                  <li key={q.id} className="py-8">
                    <fieldset>
                      <legend className="w-full">
                        <span className="block text-[0.875rem] text-faint tabular-nums">
                          {i + 1}. {q.area[lang]}
                        </span>
                        <span className="mt-1.5 block text-[1.2rem] md:text-[1.3rem] font-semibold leading-snug text-fg">
                          {q.question[lang]}
                        </span>
                      </legend>
                      <p className="mt-2 text-muted leading-relaxed">{q.why[lang]}</p>
                      <div className="mt-5 flex flex-wrap gap-2">
                        {options.map((opt) => {
                          const selected = current === opt.value
                          const tone =
                            opt.value === 'yes'
                              ? 'bg-signal-soft border-signal text-fg'
                              : opt.value === 'na'
                                ? 'bg-sunken border-line-strong text-fg'
                                : 'bg-alert-soft border-alert text-fg'
                          return (
                            <label
                              key={opt.value}
                              className={`cursor-pointer select-none inline-flex items-center gap-2 min-h-[44px] px-4 rounded-full border text-[0.9375rem] font-medium transition-colors has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-[var(--focus)] ${
                                selected ? tone : 'border-line-strong text-muted hover:text-fg hover:border-fg'
                              }`}
                            >
                              <input
                                type="radio"
                                name={q.id}
                                value={opt.value}
                                checked={selected}
                                onChange={() => choose(q.id, opt.value)}
                                className="sr-only"
                              />
                              {selected && opt.value === 'yes' && <FiCheck className="w-4 h-4 text-signal" aria-hidden />}
                              {opt.label}
                            </label>
                          )
                        })}
                      </div>
                    </fieldset>
                  </li>
                )
              })}
            </ol>
          </div>

          <aside className="lg:col-span-5 lg:sticky lg:top-24" aria-label={c.report}>
            <div className="rounded-panel bg-raised border border-line overflow-hidden" style={{ boxShadow: 'var(--shadow-report)' }}>
              <div className="px-6 py-5 border-b border-line flex items-baseline justify-between gap-4">
                <h2 className="text-[1.25rem] font-semibold">{c.report}</h2>
                {answered > 0 && (
                  <span className="text-[0.9375rem] text-muted tabular-nums">{c.passed(passed, applicable.length)}</span>
                )}
              </div>

              <div className="px-6 py-5">
                {answered === 0 && <p className="text-muted">{c.empty}</p>}

                {answered > 0 && findings.length === 0 && (
                  <p className="flex gap-3 text-fg leading-relaxed">
                    <span aria-hidden className="mt-0.5 shrink-0 w-6 h-6 rounded-full bg-signal-soft text-signal inline-flex items-center justify-center">
                      <FiCheck className="w-3.5 h-3.5" strokeWidth={3} />
                    </span>
                    {complete ? c.allClear : c.soFar}
                  </p>
                )}

                {findings.length > 0 && (
                  <ul className="space-y-4">
                    {findings.map((q) => (
                      <li key={q.id} className="rounded-card border border-line p-4">
                        <div className="flex items-start gap-3">
                          <span
                            className={`shrink-0 rounded-md px-2 py-0.5 text-[0.75rem] font-semibold ${
                              q.severity === 'high' ? 'bg-alert text-raised' : 'bg-alert-soft text-alert'
                            }`}
                          >
                            {q.severity === 'high' ? c.fixFirst : c.fixSoon}
                          </span>
                          <p className="font-medium leading-snug text-fg">{q.finding[lang]}</p>
                        </div>
                        <button
                          type="button"
                          onClick={() => copy(q.id, q.prompt[lang])}
                          className="mt-3 inline-flex items-center gap-1.5 text-[0.9rem] font-medium text-muted hover:text-fg transition-colors"
                        >
                          {copied === q.id ? <FiCheck className="w-4 h-4 text-signal" aria-hidden /> : <FiCopy className="w-4 h-4" aria-hidden />}
                          <span aria-live="polite">{copied === q.id ? c.copied : c.copy}</span>
                        </button>
                      </li>
                    ))}
                  </ul>
                )}

                {findings.length > 1 && (
                  <button
                    type="button"
                    onClick={() => copy('all', findings.map((q, i) => `${i + 1}. ${q.prompt[lang]}`).join('\n\n'))}
                    className="btn btn-quiet btn-sm mt-5"
                  >
                    {copied === 'all' ? <FiCheck className="w-4 h-4 text-signal" aria-hidden /> : <FiCopy className="w-4 h-4" aria-hidden />}
                    {copied === 'all' ? c.copied : c.copyAll}
                  </button>
                )}

                {answered > 0 && <p className="mt-5 text-[0.875rem] text-faint leading-relaxed">{c.caveat}</p>}
              </div>

              <div className="px-6 py-6 border-t border-line bg-sunken">
                <p className="font-semibold text-fg">{c.nextTitle}</p>
                <p className="mt-1.5 text-[0.9375rem] text-muted leading-relaxed">{c.nextBody}</p>
                <div className="mt-5 flex flex-wrap gap-3">
                  <a href={CALENDLY_URL} target="_blank" rel="noopener noreferrer" className="btn btn-primary btn-sm">
                    {c.book}
                  </a>
                  <Link href={`${pathFor('/contact')}?topic=review`} className="btn btn-quiet btn-sm">
                    {c.review}
                  </Link>
                </div>
              </div>
            </div>

            {answered > 0 && (
              <button
                type="button"
                onClick={() => setAnswers({})}
                className="mt-4 text-[0.9375rem] text-faint hover:text-fg link"
              >
                {c.reset}
              </button>
            )}
          </aside>
        </div>
      </div>
    </div>
  )
}
