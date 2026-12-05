'use client'

import Image from 'next/image'
import { useLanguage } from './LanguageProvider'

export default function AboutSection() {
  const { t, language } = useLanguage()
  const es = language === 'es'

  return (
    <section id="about" className="section-padding border-t border-line">
      <div className="container-max grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-14 items-start">
        <div className="md:col-span-4">
          <div className="relative aspect-[4/5] max-w-xs rounded-panel overflow-hidden bg-sunken">
            <Image
              src="/images/luis-lozoya.jpg"
              alt={t('about.photoAlt')}
              fill
              sizes="(max-width: 768px) 80vw, 320px"
              className="object-cover"
            />
          </div>
          <p className="mt-4 text-[0.9375rem] text-muted">
            Luis Javier Lozoya
            <span className="block text-faint">{es ? 'Charleston, SC. De España.' : 'Charleston, SC. From Spain.'}</span>
          </p>
        </div>

        <div className="md:col-span-8">
          <h2 className="display-md max-w-[30ch]">
            {es ? 'Soy yo solo, y leo tu código yo mismo' : 'It’s just me, and I read your code myself'}
          </h2>
          <div className="mt-8 prose-notes">
            <p>{t('about.heading')}</p>
            <p>{t('about.body')}</p>
          </div>
          <p className="mt-6 text-muted leading-relaxed prose-measure">{t('about.security')}</p>
        </div>
      </div>
    </section>
  )
}
