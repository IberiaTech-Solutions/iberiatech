'use client'

import { useState, useEffect, useRef } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import { useTheme } from 'next-themes'
import { FiMenu, FiX, FiSun, FiMoon } from 'react-icons/fi'
import { useLanguage } from './LanguageProvider'
import { basePath } from '@/lib/i18n'
import { CALENDLY_URL } from '@/lib/site'

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { resolvedTheme, setTheme } = useTheme()
  const { language, setLanguage, t, mounted, pathFor } = useLanguage()
  // The theme is only known in the browser. Until mount, render the light
  // label so server and client HTML match for visitors who chose dark.
  const isDark = mounted && resolvedTheme === 'dark'
  const pathname = usePathname()
  const menuRef = useRef<HTMLDivElement>(null)
  const menuButtonRef = useRef<HTMLButtonElement>(null)

  // The bar is borderless at the top of the page and gains its hairline once
  // the page moves under it.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setIsMenuOpen(false)
  }, [pathname])

  useEffect(() => {
    if (!isMenuOpen) return

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsMenuOpen(false)
        menuButtonRef.current?.focus()
      }
    }

    const handlePointerDown = (e: PointerEvent) => {
      const target = e.target as Node
      if (menuRef.current?.contains(target) || menuButtonRef.current?.contains(target)) return
      setIsMenuOpen(false)
    }

    document.addEventListener('keydown', handleKey)
    document.addEventListener('pointerdown', handlePointerDown)
    return () => {
      document.removeEventListener('keydown', handleKey)
      document.removeEventListener('pointerdown', handlePointerDown)
    }
  }, [isMenuOpen])

  const navItems = [
    { key: 'nav.services', href: '/security-review', label: language === 'es' ? 'Revisión de seguridad' : 'Security review' },
    { key: 'nav.work', href: '/work' },
    { key: 'nav.services', href: '/services', label: language === 'es' ? 'Webs y software' : 'Websites & software' },
    { key: 'nav.notes', href: '/notes' },
    { key: 'nav.check', href: '/check' },
  ]

  // Nav hrefs are English paths; compare against the English form of the URL.
  const isActive = (href: string) => {
    const current = basePath(pathname)
    if (href === '/') return current === '/'
    return current.startsWith(href)
  }

  return (
    <header
      className={`sticky top-0 z-50 transition-[background-color,border-color] duration-300 border-b ${
        scrolled || isMenuOpen
          ? 'bg-[color-mix(in_oklch,var(--surface)_94%,transparent)] border-line backdrop-blur-md'
          : 'bg-paper border-transparent'
      }`}
    >
      <div className="container-max gutter">
        <div className="flex items-center justify-between gap-4 h-16">
          <Link href={pathFor('/')} className="flex items-center gap-2.5 min-w-0 -m-2 p-2 rounded-lg">
            <span className="w-8 h-8 relative flex-shrink-0">
              <Image src="/images/logos/light.png" alt="" fill sizes="32px" className="object-contain dark:hidden" priority />
              <Image src="/images/logos/dark.png" alt="" fill sizes="32px" className="object-contain hidden dark:block" />
            </span>
            <span className="text-[1.05rem] font-semibold tracking-[-0.01em] text-fg">IberiaTech</span>
          </Link>

          <nav aria-label={language === 'es' ? 'Principal' : 'Main'} className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={pathFor(item.href)}
                aria-current={isActive(item.href) ? 'page' : undefined}
                className={`px-3 py-2 rounded-full text-[0.9375rem] transition-colors duration-150 ${
                  isActive(item.href) ? 'text-fg bg-sunken' : 'text-muted hover:text-fg'
                }`}
              >
                {item.label ?? t(item.key)}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-1">
            <button
              onClick={() => setLanguage(language === 'en' ? 'es' : 'en')}
              className="min-w-[44px] min-h-[44px] px-2 inline-flex items-center justify-center text-[0.9375rem] font-medium text-muted hover:text-fg transition-colors rounded-full"
              aria-label={language === 'en' ? 'Leer en español' : 'Read in English'}
              lang={language === 'en' ? 'es' : 'en'}
            >
              {language === 'en' ? 'Español' : 'English'}
            </button>

            <button
              onClick={() => setTheme(isDark ? 'light' : 'dark')}
              className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center text-muted hover:text-fg transition-colors rounded-full"
              aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
            >
              {isDark ? <FiSun className="w-[18px] h-[18px]" aria-hidden /> : <FiMoon className="w-[18px] h-[18px]" aria-hidden />}
            </button>

            <a
              href={CALENDLY_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary btn-sm hidden sm:inline-flex ml-2"
            >
              {t('cta.book')}
            </a>

            <button
              ref={menuButtonRef}
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="lg:hidden min-w-[44px] min-h-[44px] inline-flex items-center justify-center text-fg rounded-full"
              aria-label={isMenuOpen ? (language === 'es' ? 'Cerrar menú' : 'Close menu') : (language === 'es' ? 'Abrir menú' : 'Open menu')}
              aria-expanded={isMenuOpen}
              aria-controls="mobile-menu"
            >
              {isMenuOpen ? <FiX className="w-5 h-5" aria-hidden /> : <FiMenu className="w-5 h-5" aria-hidden />}
            </button>
          </div>
        </div>
      </div>

      {isMenuOpen && (
        <div ref={menuRef} id="mobile-menu" className="lg:hidden border-t border-line bg-paper">
          <nav className="container-max gutter py-4" aria-label={language === 'es' ? 'Principal' : 'Main'}>
            <ul className="divide-y divide-line">
              {navItems.map((item) => (
                <li key={item.href}>
                  <Link
                    href={pathFor(item.href)}
                    aria-current={isActive(item.href) ? 'page' : undefined}
                    className={`flex items-center justify-between py-4 text-xl font-medium ${isActive(item.href) ? 'text-fg' : 'text-muted'}`}
                  >
                    {item.label ?? t(item.key)}
                  </Link>
                </li>
              ))}
              <li>
                <Link href={pathFor('/contact')} className="flex py-4 text-xl font-medium text-muted">
                  {t('nav.contact')}
                </Link>
              </li>
            </ul>
            <a href={CALENDLY_URL} target="_blank" rel="noopener noreferrer" className="btn btn-primary w-full mt-4">
              {t('cta.bookLong')}
            </a>
          </nav>
        </div>
      )}
    </header>
  )
}
