'use client'

import Link from 'next/link'
import { useLanguage } from '@/components/LanguageProvider'
import AuditScan from '@/components/AuditScan'
import ReviewSection from '@/components/ReviewSection'
import NextSteps from '@/components/NextSteps'
import { CALENDLY_URL } from '@/lib/site'
import { CONTENT, TOOLS } from './content'

export default function SecurityReviewContent() {
  const { language, pathFor, t } = useLanguage()
  const c = CONTENT[language === 'es' ? 'es' : 'en']

  return (
    <>
      <section className="gutter pt-10 md:pt-16 pb-16 md:pb-24">
        <div className="container-max grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          <div className="lg:col-span-6">
            <h1 className="display-lg">{c.title}</h1>
            <p className="lede mt-6 prose-measure">{c.intro}</p>
            <div className="mt-8 flex flex-wrap items-center gap-2">
              <span className="text-[0.9375rem] text-faint mr-1">{c.toolsLabel}</span>
              {TOOLS.map((tool) => (
                <span key={tool} className="rounded-full border border-line px-3 py-1 text-[0.9rem] text-muted">
                  {tool}
                </span>
              ))}
            </div>
            <div className="mt-9 flex flex-col sm:flex-row gap-3">
              <Link href={`${pathFor('/contact')}?topic=review`} className="btn btn-primary">
                {c.cta}
              </Link>
              <a href={CALENDLY_URL} target="_blank" rel="noopener noreferrer" className="btn btn-quiet">
                {t('cta.book')}
              </a>
            </div>
            <p className="mt-4 text-[0.9375rem] text-faint">{c.terms}</p>
          </div>
          <div className="lg:col-span-6">
            <AuditScan />
          </div>
        </div>
      </section>

      <ReviewSection showMore={false} />

      <section className="section-padding border-t border-line">
        <div className="container-max grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
          <div className="lg:col-span-4">
            <h2 className="display-lg">{c.checksTitle}</h2>
            <p className="mt-5 text-muted leading-relaxed">
              {language === 'es' ? '¿Quieres ver dónde estás antes? ' : 'Want to see where you stand first? '}
              <Link href={pathFor('/check')} className="link">
                {language === 'es' ? 'Haz la autoevaluación gratis' : 'Take the free self-check'}
              </Link>
            </p>
          </div>
          <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-10">
            {c.checks.map((check) => (
              <div key={check.title} className="pt-5 border-t border-line">
                <h3 className="text-[1.25rem] font-semibold">{check.title}</h3>
                <p className="mt-2 text-muted leading-relaxed">{check.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding border-t border-line">
        <div className="container-max grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
          <div className="lg:col-span-4">
            <h2 className="display-lg">{c.faqTitle}</h2>
          </div>
          <div className="lg:col-span-8 border-t border-line">
            {c.faq.map((item) => (
              <details key={item.q} className="group border-b border-line" open>
                <summary className="cursor-pointer list-none py-6 text-[1.2rem] font-semibold leading-snug text-fg">{item.q}</summary>
                <p className="pb-7 -mt-1 text-muted leading-relaxed prose-measure">{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <NextSteps />
    </>
  )
}
