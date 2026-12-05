import Link from 'next/link'
import { NOTES } from '@/data/notes'
import { localizePath, type Language } from '@/lib/i18n'
import { formatDate } from './format'

const COPY = {
  en: {
    title: 'Notes',
    lede: 'Short, practical write-ups on the holes I find in apps built with AI tools, and how to check for them yourself. No newsletter to sign up for: follow along with the RSS feed, or come back now and then.',
    read: (m: number) => `${m} min read`,
    rss: 'RSS feed',
  },
  es: {
    title: 'Notas',
    lede: 'Notas cortas y prácticas sobre los fallos que encuentro en apps hechas con IA, y cómo comprobarlos tú mismo. No hay newsletter: síguelas por RSS o vuelve de vez en cuando.',
    read: (m: number) => `${m} min de lectura`,
    rss: 'Feed RSS',
  },
}

export default function NotesIndex({ lang }: { lang: Language }) {
  const c = COPY[lang]
  const notes = [...NOTES].sort((a, b) => (a.date < b.date ? 1 : -1))

  return (
    <div className="section-padding pt-10 md:pt-16">
      <div className="container-max">
        <header className="max-w-3xl">
          <h1 className="display-lg">{c.title}</h1>
          <p className="lede mt-6 prose-measure">{c.lede}</p>
          <a href={localizePath('/notes/rss.xml', lang)} className="link inline-block mt-5 text-[0.9375rem]">
            {c.rss}
          </a>
        </header>

        <ul className="mt-14 md:mt-20 border-t border-line">
          {notes.map((note) => (
            <li key={note.slug} className="border-b border-line">
              <Link
                href={localizePath(`/notes/${note.slug}`, lang)}
                className="group grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-8 py-8 md:py-10"
              >
                <p className="md:col-span-3 text-[0.9375rem] text-faint tabular-nums">
                  <time dateTime={note.date}>{formatDate(note.date, lang)}</time>
                  <span className="block">{c.read(note.minutes)}</span>
                </p>
                <div className="md:col-span-9">
                  <h2 className="display-md group-hover:underline decoration-1 underline-offset-[0.18em]">
                    {note.title[lang]}
                  </h2>
                  <p className="mt-3 text-muted leading-relaxed prose-measure">{note.summary[lang]}</p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
