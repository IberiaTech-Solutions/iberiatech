'use client'

import Link from 'next/link'
import { useLanguage } from '@/components/LanguageProvider'
import ServicesSection from '@/components/ServicesSection'
import NextSteps from '@/components/NextSteps'

const PROCESS = [
  { titleKey: 'process.discovery.title', descKey: 'process.discovery.desc' },
  { titleKey: 'process.design.title', descKey: 'process.design.desc' },
  { titleKey: 'process.build.title', descKey: 'process.build.desc' },
  { titleKey: 'process.launch.title', descKey: 'process.launch.desc' },
] as const

export default function ServicesPage() {
  const { t, language, pathFor } = useLanguage()
  const es = language === 'es'

  return (
    <>
      <section className="gutter pt-10 md:pt-16">
        <div className="container-max max-w-3xl mx-0">
          <h1 className="display-lg">{es ? 'Webs y software, en inglés y español' : 'Websites and software, in English and Spanish'}</h1>
          <p className="lede mt-6 prose-measure">{t('services.subtitle')}</p>
          <p className="mt-5 text-[0.9375rem] text-faint">
            {es ? '¿Buscas la revisión de seguridad? ' : 'Looking for the security review? '}
            <Link href={pathFor('/security-review')} className="link">
              {es ? 'Tiene su propia página' : 'It has its own page'}
            </Link>
          </p>
        </div>
      </section>

      <ServicesSection showHeading={false} showCta={false} />

      <section className="section-padding pt-0">
        <div className="container-max grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
          <div className="lg:col-span-4">
            <h2 className="display-lg">{t('process.title')}</h2>
          </div>
          <ol className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-10">
            {PROCESS.map((step, i) => (
              <li key={step.titleKey} className="pt-5 border-t-2 border-fg">
                <span className="block text-[0.9375rem] font-semibold text-faint tabular-nums">
                  {es ? `Paso ${i + 1}` : `Step ${i + 1}`}
                </span>
                <h3 className="mt-2 text-[1.3rem] font-semibold">{t(step.titleKey)}</h3>
                <p className="mt-2 text-muted leading-relaxed">{t(step.descKey)}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <NextSteps />
    </>
  )
}
