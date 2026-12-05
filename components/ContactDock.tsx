'use client'

import { useEffect, useRef, useState } from 'react'
import { FiMessageCircle, FiMail, FiCalendar, FiZap, FiX } from 'react-icons/fi'
import { useLanguage } from './LanguageProvider'
import { CALENDLY_URL, EMAIL, whatsappLink } from '@/lib/site'

export default function ContactDock() {
  const { language, t } = useLanguage()
  const es = language === 'es'
  const [open, setOpen] = useState(false)
  const [shown, setShown] = useState(false)
  const panelRef = useRef<HTMLDivElement>(null)
  const buttonRef = useRef<HTMLButtonElement>(null)

  // Stays out of the way of the hero, which already has both actions.
  useEffect(() => {
    const onScroll = () => setShown(window.scrollY > 320)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false)
        buttonRef.current?.focus()
      }
    }
    const onDown = (e: PointerEvent) => {
      const target = e.target as Node
      if (panelRef.current?.contains(target) || buttonRef.current?.contains(target)) return
      setOpen(false)
    }
    document.addEventListener('keydown', onKey)
    document.addEventListener('pointerdown', onDown)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.removeEventListener('pointerdown', onDown)
    }
  }, [open])

  const items = [
    {
      icon: FiCalendar,
      title: t('cta.book'),
      body: es ? '30 minutos, por vídeo' : '30 minutes, on video',
      href: CALENDLY_URL,
      external: true,
    },
    {
      icon: FiMessageCircle,
      title: 'WhatsApp',
      body: es ? 'Un mensaje rápido' : 'A quick message',
      href: whatsappLink(
        es ? 'Hola Luis Javier, te escribo desde tu web.' : 'Hi Luis Javier, I’m writing from your website.'
      ),
      external: true,
    },
    {
      icon: FiMail,
      title: es ? 'Email' : 'Email',
      body: EMAIL,
      href: `mailto:${EMAIL}`,
    },
  ]

  const askAssistant = () => {
    setOpen(false)
    window.dispatchEvent(new Event('openAIChat'))
  }

  return (
    <>
      {/* Phones: a bottom bar, because the header has no room for the call button. */}
      <div
        className={`sm:hidden fixed inset-x-0 bottom-0 z-40 border-t border-line bg-[color-mix(in_oklch,var(--surface)_94%,transparent)] backdrop-blur-md px-4 py-3 flex gap-2 transition-transform duration-300 ${
          shown ? 'translate-y-0' : 'translate-y-full'
        }`}
      >
        <a href={CALENDLY_URL} target="_blank" rel="noopener noreferrer" className="btn btn-primary btn-sm flex-1">
          {t('cta.book')}
        </a>
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          className="btn btn-quiet btn-sm"
          aria-expanded={open}
          aria-controls="contact-dock"
        >
          {es ? 'Mensaje' : 'Message'}
        </button>
      </div>

      <button
        ref={buttonRef}
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-controls="contact-dock"
        className={`hidden sm:inline-flex fixed bottom-6 right-6 z-40 btn bg-raised text-fg border border-line hover:border-line-strong transition-[opacity,transform] duration-300 ${
          shown || open ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3 pointer-events-none'
        }`}
        style={{ boxShadow: 'var(--shadow-report)' }}
        tabIndex={shown || open ? 0 : -1}
      >
        {open ? <FiX className="w-4 h-4" aria-hidden /> : <FiMessageCircle className="w-4 h-4" aria-hidden />}
        {es ? '¿Hablamos?' : 'Talk to me'}
      </button>

      {open && (
        <div
          ref={panelRef}
          id="contact-dock"
          role="dialog"
          aria-label={es ? 'Formas de contactar' : 'Ways to get in touch'}
          className="fixed z-50 right-4 left-4 bottom-20 sm:left-auto sm:right-6 sm:bottom-24 sm:w-80 rounded-panel border border-line bg-raised p-2 fade-up"
          style={{ boxShadow: 'var(--shadow-report)' }}
        >
          <p className="px-3 pt-3 pb-2 text-[0.875rem] text-faint">{t('cta.reply')}</p>
          <ul>
            {items.map((item) => (
              <li key={item.title}>
                <a
                  href={item.href}
                  {...(item.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  className="flex items-center gap-3 rounded-card px-3 py-3 hover:bg-sunken transition-colors"
                  onClick={() => setOpen(false)}
                >
                  <item.icon className="w-[18px] h-[18px] text-muted shrink-0" aria-hidden />
                  <span className="min-w-0">
                    <span className="block font-medium text-fg leading-tight">{item.title}</span>
                    <span className="block text-[0.875rem] text-muted truncate">{item.body}</span>
                  </span>
                </a>
              </li>
            ))}
            <li className="border-t border-line mt-1 pt-1">
              <button
                type="button"
                onClick={askAssistant}
                className="w-full text-left flex items-center gap-3 rounded-card px-3 py-3 hover:bg-sunken transition-colors"
              >
                <FiZap className="w-[18px] h-[18px] text-muted shrink-0" aria-hidden />
                <span>
                  <span className="block font-medium text-fg leading-tight">
                    {es ? 'Pregunta al asistente' : 'Ask the assistant'}
                  </span>
                  <span className="block text-[0.875rem] text-muted">
                    {es ? 'Respuestas automáticas al momento' : 'Instant automatic answers'}
                  </span>
                </span>
              </button>
            </li>
          </ul>
        </div>
      )}
    </>
  )
}
