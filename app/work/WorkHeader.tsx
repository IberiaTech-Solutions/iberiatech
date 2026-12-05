'use client'

import { useLanguage } from '@/components/LanguageProvider'

export default function WorkHeader() {
  const { t } = useLanguage()

  return (
    <section className="gutter pt-10 md:pt-16">
      <div className="container-max">
        <div className="max-w-3xl">
          <h1 className="display-lg">{t('work.title')}</h1>
          <p className="lede mt-6 prose-measure">{t('work.subtitle')}</p>
        </div>
      </div>
    </section>
  )
}
