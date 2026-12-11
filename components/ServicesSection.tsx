'use client'

import Link from 'next/link'
import { useLanguage } from './LanguageProvider'

const SERVICES = [
  { titleKey: 'services.web.title', descKey: 'services.web.desc', evidenceKey: 'services.web.evidence' },
  { titleKey: 'services.bilingual.title', descKey: 'services.bilingual.desc', evidenceKey: 'services.bilingual.evidence' },
  { titleKey: 'services.apps.title', descKey: 'services.apps.desc', evidenceKey: 'services.apps.evidence' },
  { titleKey: 'services.mobile.title', descKey: 'services.mobile.desc', evidenceKey: 'services.mobile.evidence' },
  { titleKey: 'services.ai.title', descKey: 'services.ai.desc', evidenceKey: 'services.ai.evidence' },
] as const

interface ServicesSectionProps {
  // /services has its own page header and sits one link away from itself,
  // so it turns both off.
  showHeading?: boolean
  showCta?: boolean
}

export default function ServicesSection({ showHeading = true, showCta = true }: ServicesSectionProps = {}) {
  const { t, language, pathFor } = useLanguage()

  return (
    <section id="services" className="section-padding">
      <div className="container-max grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
        {showHeading && (
          <div className="lg:col-span-4">
            <h2 className="display-md">{t('services.title')}</h2>
            <p className="mt-5 text-muted leading-relaxed">{t('services.subtitle')}</p>
            {showCta && (
              <Link href={pathFor('/services')} className="link inline-block mt-6 text-[0.9375rem]">
                {t('services.cta')}
              </Link>
            )}
          </div>
        )}
        <ul className={`${showHeading ? 'lg:col-span-8' : 'lg:col-span-12'} border-t border-line`}>
          {SERVICES.map((s) => (
            <li key={s.titleKey} className="grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-8 py-8 border-b border-line">
              <h3 className="md:col-span-4 text-[1.3rem] font-semibold leading-snug">{t(s.titleKey)}</h3>
              <div className="md:col-span-8">
                <p className="text-muted leading-relaxed">{t(s.descKey)}</p>
                <p className="mt-3 text-[0.9375rem] text-faint">
                  {t(s.evidenceKey).replace(/ → /g, ': ').replace(/ · /g, ', ')}
                </p>
              </div>
            </li>
          ))}
        </ul>
        {!showHeading && (
          <p className="lg:col-span-12 text-[0.9375rem] text-faint">
            {language === 'es'
              ? 'Las revisiones de seguridad tienen su propia página.'
              : 'Security reviews have their own page.'}{' '}
            <Link href={pathFor('/security-review')} className="link">
              {language === 'es' ? 'Cómo funciona la revisión' : 'How the review works'}
            </Link>
          </p>
        )}
      </div>
    </section>
  )
}
