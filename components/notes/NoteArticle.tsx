import Link from 'next/link'
import { FiArrowLeft } from 'react-icons/fi'
import { NOTES, type Block, type Note } from '@/data/notes'
import { localizePath, type Language } from '@/lib/i18n'
import NextSteps from '@/components/NextSteps'
import { formatDate } from './format'

function NoteBody({ blocks }: { blocks: Block[] }) {
  return (
    <div className="prose-notes">
      {blocks.map((b, i) => {
        switch (b.type) {
          case 'h2':
            return <h2 key={i}>{b.text}</h2>
          case 'ul':
            return (
              <ul key={i}>
                {b.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            )
          case 'ol':
            return (
              <ol key={i}>
                {b.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ol>
            )
          case 'pre':
            return (
              <pre key={i}>
                <code>{b.text}</code>
              </pre>
            )
          default:
            return <p key={i}>{b.text}</p>
        }
      })}
    </div>
  )
}

export default function NoteArticle({ note, lang }: { note: Note; lang: Language }) {
  const others = NOTES.filter((n) => n.slug !== note.slug)
  const es = lang === 'es'

  return (
    <>
      <article className="section-padding pt-10 md:pt-16">
        <div className="container-max">
          <Link
            href={localizePath('/notes', lang)}
            className="inline-flex items-center gap-2 text-[0.9375rem] text-muted hover:text-fg transition-colors"
          >
            <FiArrowLeft className="w-4 h-4" aria-hidden />
            {es ? 'Todas las notas' : 'All notes'}
          </Link>

          <header className="mt-10 max-w-3xl">
            <p className="text-[0.9375rem] text-faint">
              <time dateTime={note.date}>{formatDate(note.date, lang)}</time>
              {es ? `, ${note.minutes} min de lectura. Por Luis Javier Lozoya.` : `, ${note.minutes} min read. By Luis Javier Lozoya.`}
            </p>
            <h1 className="display-lg mt-4">{note.title[lang]}</h1>
            <p className="lede mt-6 prose-measure">{note.summary[lang]}</p>
          </header>

          <div className="mt-12 md:mt-16 grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-8">
              <NoteBody blocks={note.body[lang]} />
            </div>
            <aside className="lg:col-span-4">
              <div className="lg:sticky lg:top-24 rounded-panel border border-line bg-raised p-6">
                <p className="font-semibold text-fg">
                  {es ? 'Comprueba tu app en dos minutos' : 'Check your app in two minutes'}
                </p>
                <p className="mt-2 text-[0.9375rem] text-muted leading-relaxed">
                  {es
                    ? 'Diez preguntas como esta, con un prompt para arreglar cada fallo. Gratis, y no sale nada de tu navegador.'
                    : 'Ten questions like this one, with a fix prompt for every gap. Free, and nothing leaves your browser.'}
                </p>
                <Link href={localizePath('/check', lang)} className="btn btn-primary btn-sm mt-5">
                  {es ? 'Empezar la autoevaluación' : 'Start the self-check'}
                </Link>
              </div>
            </aside>
          </div>

          {others.length > 0 && (
            <div className="mt-20 pt-10 border-t border-line">
              <h2 className="text-[1.25rem] font-semibold">{es ? 'Más notas' : 'More notes'}</h2>
              <ul className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-8">
                {others.slice(0, 2).map((n) => (
                  <li key={n.slug}>
                    <Link href={localizePath(`/notes/${n.slug}`, lang)} className="group block">
                      <p className="text-[1.2rem] font-semibold leading-snug group-hover:underline underline-offset-[0.18em] decoration-1">
                        {n.title[lang]}
                      </p>
                      <p className="mt-2 text-muted leading-relaxed">{n.summary[lang]}</p>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </article>
      <NextSteps />
    </>
  )
}
