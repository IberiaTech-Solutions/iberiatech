'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useLanguage } from './LanguageProvider'
import AuditScan from './AuditScan'
import { CALENDLY_URL } from '@/lib/site'

const PROOF = {
  en: [
    { title: 'GIAC GCIH, GSEC, GFACT', body: 'Certified in incident handling and security essentials' },
    { title: '1st place, HackOps 2024', body: 'Speaker and judge at HarborHack' },
    { title: 'Author of llm-audit', body: 'The open source scanner I run on every review' },
    { title: 'One week, fixed price', body: 'Scope and price agreed before I start' },
  ],
  es: [
    { title: 'GIAC GCIH, GSEC, GFACT', body: 'Certificado en gestión de incidentes y seguridad' },
    { title: '1º puesto, HackOps 2024', body: 'Ponente y jurado en HarborHack' },
    { title: 'Autor de llm-audit', body: 'El escáner open source que paso en cada revisión' },
    { title: 'Una semana, precio cerrado', body: 'Alcance y precio acordados antes de empezar' },
  ],
}

export default function HeroSection() {
  const { t, language, pathFor } = useLanguage()
  const proof = PROOF[language === 'es' ? 'es' : 'en']

  return (
    <section id="home" className="relative gutter pt-10 md:pt-16 lg:pt-20 pb-16 md:pb-24">
      <div className="container-max">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          <div className="min-w-0 lg:col-span-6 fade-up">
            <h1 className="display-xl max-w-[15ch]">{t('hero.title')}</h1>
            <p className="lede mt-7 max-w-[46ch]">{t('hero.subtitle')}</p>

            <div className="mt-9 flex flex-col sm:flex-row gap-3">
              <a href={CALENDLY_URL} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                {t('cta.bookLong')}
              </a>
              <Link href={pathFor('/check')} className="btn btn-quiet">
                {t('cta.check')}
              </Link>
            </div>
            <p className="mt-6 flex items-center gap-3 text-[0.9375rem] text-muted">
              <span className="relative w-9 h-9 rounded-full overflow-hidden bg-sunken shrink-0">
                <Image src="/images/luis-lozoya.jpg" alt="" fill sizes="36px" className="object-cover" priority />
              </span>
              <span>
                <span className="font-semibold text-fg">Luis Javier.</span> {t('cta.reply')}
              </span>
            </p>
          </div>

          <div className="min-w-0 lg:col-span-6 fade-up" style={{ animationDelay: '120ms' }}>
            <AuditScan />
          </div>
        </div>

        <dl className="mt-16 md:mt-24 grid grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-8 border-t border-line pt-8">
          {proof.map((p) => (
            <div key={p.title}>
              <dt className="font-semibold text-fg leading-snug">{p.title}</dt>
              <dd className="mt-1 text-[0.9375rem] text-muted leading-snug">{p.body}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
