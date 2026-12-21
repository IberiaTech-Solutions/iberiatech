import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import NoteArticle from '@/components/notes/NoteArticle'
import { NOTES, getNote } from '@/data/notes'
import { alternatesFor } from '@/lib/i18n'

interface PageProps {
  params: Promise<{ slug: string }>
}

export function generateStaticParams() {
  return NOTES.map((note) => ({ slug: note.slug }))
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const note = getNote((await params).slug)
  if (!note) return { title: 'Nota no encontrada' }
  return {
    title: note.title.es,
    description: note.summary.es,
    alternates: alternatesFor(`/notes/${note.slug}`, 'es'),
    openGraph: { type: 'article', publishedTime: note.date },
  }
}

export default async function NotePage({ params }: PageProps) {
  const note = getNote((await params).slug)
  if (!note) notFound()
  return <NoteArticle note={note} lang="es" />
}
