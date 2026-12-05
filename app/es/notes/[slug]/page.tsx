import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import NoteArticle from '@/components/notes/NoteArticle'
import { NOTES, getNote } from '@/data/notes'
import { alternatesFor } from '@/lib/i18n'

interface PageProps {
  params: { slug: string }
}

export function generateStaticParams() {
  return NOTES.map((note) => ({ slug: note.slug }))
}

export function generateMetadata({ params }: PageProps): Metadata {
  const note = getNote(params.slug)
  if (!note) return { title: 'Nota no encontrada' }
  return {
    title: note.title.es,
    description: note.summary.es,
    alternates: alternatesFor(`/notes/${note.slug}`, 'es'),
    openGraph: { type: 'article', publishedTime: note.date },
  }
}

export default function NotePage({ params }: PageProps) {
  const note = getNote(params.slug)
  if (!note) notFound()
  return <NoteArticle note={note} lang="es" />
}
