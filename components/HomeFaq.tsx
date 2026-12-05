'use client'

import { FiPlus } from 'react-icons/fi'
import { useLanguage } from './LanguageProvider'

// The questions a founder asks before sending code to a stranger. Every
// answer repeats a claim made elsewhere on the site: no new promises here.
export const HOME_FAQ = {
  en: [
    { q: 'Do I have to give you access to my code?', a: 'Yes, read access to the repository, for the week of the review. A scanner alone misses most of what matters, so I read the code itself. When the review is done, you remove my access.' },
    { q: 'Will you sign an NDA?', a: 'Yes. If you have one, send it over before you share anything. If you don’t, I can send mine.' },
    { q: 'What if you find something serious?', a: 'I tell you as soon as I find it, with what it means and how to fix it. Every finding comes with a prompt you can paste into the tool you built the app with.' },
    { q: 'How much does it cost?', a: 'Scope and price are fixed before I start, on a free 30-minute call, so the number you agree to is the number you pay. You decide after the call.' },
    { q: 'Do I have to stop building while you review?', a: 'No. Keep shipping. I review the code as it was when you shared it, and the fixes come as prompts you can apply whenever you are ready.' },
    { q: 'Can we work in Spanish?', a: 'Yes. I grew up in Spain. The report, the call and every message can be in Spanish, English, or both.' },
  ],
  es: [
    { q: '¿Tengo que darte acceso a mi código?', a: 'Sí, acceso de lectura al repositorio durante la semana de la revisión. Un escáner solo se pierde casi todo lo importante, así que leo el código. Cuando termino, me quitas el acceso.' },
    { q: '¿Firmas un acuerdo de confidencialidad?', a: 'Sí. Si tienes uno, mándamelo antes de compartir nada. Si no, te mando el mío.' },
    { q: '¿Y si encuentras algo grave?', a: 'Te lo cuento en cuanto lo veo, con lo que significa y cómo arreglarlo. Cada fallo viene con un prompt que puedes pegar en la herramienta con la que hiciste la app.' },
    { q: '¿Cuánto cuesta?', a: 'El alcance y el precio se cierran antes de empezar, en una llamada gratis de 30 minutos, así que lo que acuerdas es lo que pagas. Decides después de la llamada.' },
    { q: '¿Tengo que dejar de desarrollar mientras revisas?', a: 'No. Sigue publicando. Reviso el código tal como estaba cuando me lo pasaste, y los arreglos llegan como prompts que aplicas cuando quieras.' },
    { q: '¿Podemos trabajar en español?', a: 'Claro. Me crié en España. El informe, la llamada y cada mensaje pueden ser en español, en inglés o en los dos.' },
  ],
}

export default function HomeFaq() {
  const { language } = useLanguage()
  const lang = language === 'es' ? 'es' : 'en'
  const items = HOME_FAQ[lang]

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    inLanguage: lang,
    mainEntity: items.map((i) => ({ '@type': 'Question', name: i.q, acceptedAnswer: { '@type': 'Answer', text: i.a } })),
  }

  return (
    <section id="faq" className="section-padding border-t border-line">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <div className="container-max grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
        <div className="lg:col-span-4">
          <h2 className="display-lg">{lang === 'es' ? 'Antes de que preguntes' : 'Before you ask'}</h2>
        </div>
        <div className="lg:col-span-8 border-t border-line">
          {items.map((item) => (
            <details key={item.q} className="group border-b border-line">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 text-[1.2rem] font-semibold leading-snug text-fg">
                {item.q}
                <FiPlus className="w-5 h-5 shrink-0 text-muted transition-transform duration-200 group-open:rotate-45" aria-hidden />
              </summary>
              <p className="pb-7 -mt-1 text-muted leading-relaxed prose-measure">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
