import type { Metadata } from 'next'
import SelfCheck from '@/components/SelfCheck'
import { alternatesFor } from '@/lib/i18n'

export const metadata: Metadata = {
  title: 'Free security self-check for AI-built apps',
  description:
    'Ten questions, two minutes. Find out whether your Lovable, Bolt, Cursor or Replit app has the holes I find most often, and get a fix prompt for each one. Free, and your answers never leave your browser.',
  alternates: alternatesFor('/check', 'en'),
}

export default function CheckPage() {
  return <SelfCheck />
}
