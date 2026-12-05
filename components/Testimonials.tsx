'use client'

import { useLanguage } from './LanguageProvider'

// Real client quotes only. Add one here, with the client's permission, and
// the section appears on the homepage. While the list is empty it renders
// nothing, so the page never shows an invented or placeholder quote.
type Quote = { quote: { en: string; es: string }; name: string; role: { en: string; es: string } }

export const TESTIMONIALS: Quote[] = []

export default function Testimonials() {
  const { language } = useLanguage()
  if (TESTIMONIALS.length === 0) return null
  const lang = language === 'es' ? 'es' : 'en'

  return (
    <section className="section-padding border-t border-line">
      <div className="container-max">
        <h2 className="display-lg">{lang === 'es' ? 'Lo que dicen los clientes' : 'What clients say'}</h2>
        <ul className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-10">
          {TESTIMONIALS.map((t) => (
            <li key={t.name}>
              <figure>
                <blockquote className="font-serif text-[1.4rem] leading-snug text-fg">“{t.quote[lang]}”</blockquote>
                <figcaption className="mt-4 text-muted">
                  <span className="font-semibold text-fg">{t.name}</span>, {t.role[lang]}
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
