'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { FiX } from 'react-icons/fi'
import { useLanguage } from './LanguageProvider'
import { basePath } from '@/lib/i18n'
import { QUESTIONS, SELF_CHECK_STORAGE_KEY } from '@/data/selfcheck'
import { NOTES, LATEST_NOTE_DATE } from '@/data/notes'

const VISIT_KEY = 'iberiatech:lastVisit'
const DISMISS_KEY = 'iberiatech:welcomeDismissed'
// A visit counts as a return after half an hour away.
const RETURN_AFTER_MS = 30 * 60 * 1000

type Hint = { kind: 'check'; answered: number } | { kind: 'note'; slug: string }

/**
 * Remembers, in this browser only, when the visitor was last here. On a
 * return visit it offers one useful thing: finish the self-check they
 * started, or read the note published since they were last here.
 */
export default function WelcomeBack() {
  const { language, pathFor } = useLanguage()
  const pathname = usePathname() ?? '/'
  const [hint, setHint] = useState<Hint | null>(null)

  useEffect(() => {
    try {
      const now = Date.now()
      const last = Number(window.localStorage.getItem(VISIT_KEY) || 0)
      window.localStorage.setItem(VISIT_KEY, String(now))
      if (!last || now - last < RETURN_AFTER_MS) return
      if (window.sessionStorage.getItem(DISMISS_KEY)) return

      const raw = window.localStorage.getItem(SELF_CHECK_STORAGE_KEY)
      const saved = raw ? JSON.parse(raw) : null
      const answered = saved?.answers ? Object.keys(saved.answers).length : 0
      if (answered > 0 && answered < QUESTIONS.length) {
        setHint({ kind: 'check', answered })
        return
      }
      const lastDay = new Date(last).toISOString().slice(0, 10)
      if (LATEST_NOTE_DATE > lastDay) {
        const note = NOTES.find((n) => n.date === LATEST_NOTE_DATE)
        if (note) setHint({ kind: 'note', slug: note.slug })
      }
    } catch {
      // Storage unavailable: nothing to remember, nothing to show.
    }
  }, [])

  if (!hint) return null
  const current = basePath(pathname)
  if (hint.kind === 'check' && current === '/check') return null
  if (hint.kind === 'note' && current === `/notes/${hint.slug}`) return null

  const es = language === 'es'
  const dismiss = () => {
    window.sessionStorage.setItem(DISMISS_KEY, '1')
    setHint(null)
  }

  let text: string
  let href: string
  let action: string
  if (hint.kind === 'check') {
    text = es
      ? `Bienvenido de nuevo. Llevas ${hint.answered} de ${QUESTIONS.length} preguntas de la autoevaluación.`
      : `Welcome back. You’re ${hint.answered} of ${QUESTIONS.length} questions into the self-check.`
    href = pathFor('/check')
    action = es ? 'Seguir donde lo dejé' : 'Pick up where you left off'
  } else {
    const note = NOTES.find((n) => n.slug === hint.slug)!
    text = es ? `Nuevo desde tu última visita: ${note.title.es}` : `New since your last visit: ${note.title.en}`
    href = pathFor(`/notes/${note.slug}`)
    action = es ? 'Leer la nota' : 'Read the note'
  }

  return (
    <div
      role="status"
      className="fixed z-40 left-4 right-4 bottom-20 sm:right-auto sm:bottom-6 sm:left-6 sm:max-w-sm rounded-card border border-line bg-raised p-4 pr-12 fade-up"
      style={{ boxShadow: 'var(--shadow-report)' }}
    >
      <p className="text-[0.9375rem] text-fg leading-snug">{text}</p>
      <Link href={href} onClick={dismiss} className="link mt-2 inline-block text-[0.9375rem] font-semibold">
        {action}
      </Link>
      <button
        type="button"
        onClick={dismiss}
        className="absolute top-2 right-2 w-10 h-10 inline-flex items-center justify-center rounded-full text-faint hover:text-fg"
        aria-label={es ? 'Cerrar' : 'Dismiss'}
      >
        <FiX className="w-4 h-4" aria-hidden />
      </button>
    </div>
  )
}
