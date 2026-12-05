import type { Metadata } from 'next'
import NotesIndex from '@/components/notes/NotesIndex'
import { alternatesFor } from '@/lib/i18n'

export const metadata: Metadata = {
  title: 'Notes',
  description:
    'Practical notes on securing apps built with AI tools: Supabase row level security, paywalls, exposed API keys, and how to check your own app.',
  alternates: {
    ...alternatesFor('/notes', 'en'),
    types: { 'application/rss+xml': '/notes/rss.xml' },
  },
}

export default function NotesPage() {
  return <NotesIndex lang="en" />
}
