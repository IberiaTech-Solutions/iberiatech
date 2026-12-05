import type { Metadata } from 'next'
import NotesIndex from '@/components/notes/NotesIndex'
import { alternatesFor } from '@/lib/i18n'

export const metadata: Metadata = {
  title: 'Notas',
  description:
    'Notas prácticas sobre la seguridad de apps hechas con IA: seguridad a nivel de fila en Supabase, zonas de pago, claves de API expuestas y cómo revisar tu propia app.',
  alternates: {
    ...alternatesFor('/notes', 'es'),
    types: { 'application/rss+xml': '/es/notes/rss.xml' },
  },
}

export default function NotesPageEs() {
  return <NotesIndex lang="es" />
}
