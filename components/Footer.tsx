'use client'

import Link from 'next/link'
import Image from 'next/image'
import { useLanguage } from './LanguageProvider'
import { CALENDLY_URL, EMAIL, LINKEDIN_URL, GITHUB_LLM_AUDIT, whatsappLink } from '@/lib/site'

export default function Footer() {
  const { t, language, pathFor } = useLanguage()
  const es = language === 'es'
  const year = new Date().getFullYear()

  const cols = [
    {
      title: es ? 'Servicios' : 'Services',
      links: [
        { href: pathFor('/security-review'), label: es ? 'Revisión de seguridad' : 'Security review' },
        { href: pathFor('/services'), label: es ? 'Webs y software' : 'Websites & software' },
        { href: pathFor('/work'), label: t('nav.work') },
      ],
    },
    {
      title: es ? 'Gratis' : 'Free',
      links: [
        { href: pathFor('/check'), label: t('nav.check') },
        { href: pathFor('/notes'), label: t('nav.notes') },
        { href: pathFor('/notes/rss.xml'), label: 'RSS' },
        { href: GITHUB_LLM_AUDIT, label: 'llm-audit', external: true },
      ],
    },
    {
      title: t('footer.contact'),
      links: [
        { href: CALENDLY_URL, label: t('cta.book'), external: true },
        { href: `mailto:${EMAIL}`, label: EMAIL },
        { href: whatsappLink(), label: 'WhatsApp', external: true },
        { href: LINKEDIN_URL, label: 'LinkedIn', external: true },
      ],
    },
  ]

  return (
    <footer className="border-t border-line">
      <div className="container-max gutter py-14 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          <div className="md:col-span-4">
            <Link href={pathFor('/')} className="inline-flex items-center gap-2.5">
              <span className="w-8 h-8 relative">
                <Image src="/images/logos/light.png" alt="" fill sizes="32px" className="object-contain dark:hidden" />
                <Image src="/images/logos/dark.png" alt="" fill sizes="32px" className="object-contain hidden dark:block" />
              </span>
              <span className="font-semibold text-fg">IberiaTech Solutions</span>
            </Link>
            <p className="mt-4 text-muted max-w-xs leading-relaxed">{t('footer.tagline')}</p>
          </div>
          {cols.map((col) => (
            <nav key={col.title} className="md:col-span-2 lg:col-span-2 md:last:col-span-4" aria-label={col.title}>
              <h2 className="text-[0.9375rem] font-semibold text-fg">{col.title}</h2>
              <ul className="mt-4 space-y-2.5">
                {col.links.map((l) => (
                  <li key={l.href}>
                    {'external' in l && l.external ? (
                      <a href={l.href} target="_blank" rel="noopener noreferrer" className="text-[0.9375rem] text-muted hover:text-fg transition-colors break-all">
                        {l.label}
                      </a>
                    ) : (
                      <Link href={l.href} className="text-[0.9375rem] text-muted hover:text-fg transition-colors break-all">
                        {l.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        {/* The registered name, in full. "IberiaTech Solutions LLC" is what the
            State of South Carolina has on file, and Apple's Developer Program
            checks the legal entity name against the organisation's website. */}
        <div className="mt-14 pt-6 border-t border-line flex flex-wrap items-center gap-x-5 gap-y-2 text-[0.875rem] text-faint">
          <p>&copy; {year} IberiaTech Solutions LLC. {t('footer.rights')}</p>
          <Link href={pathFor('/privacy')} className="hover:text-fg transition-colors">
            {es ? 'Privacidad' : 'Privacy'}
          </Link>
          <Link href={pathFor('/terms')} className="hover:text-fg transition-colors">
            {es ? 'Aviso legal' : 'Terms'}
          </Link>
        </div>
      </div>
    </footer>
  )
}
