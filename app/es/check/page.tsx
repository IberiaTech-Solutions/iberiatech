import type { Metadata } from 'next'
import SelfCheck from '@/components/SelfCheck'
import { alternatesFor } from '@/lib/i18n'

export const metadata: Metadata = {
  title: 'Autoevaluación de seguridad gratis para apps hechas con IA',
  description:
    'Diez preguntas, dos minutos. Descubre si tu app hecha con Lovable, Bolt, Cursor o Replit tiene los fallos que más encuentro, y recibe un prompt para arreglar cada uno. Gratis, y tus respuestas no salen de tu navegador.',
  alternates: alternatesFor('/check', 'es'),
}

export default function CheckPageEs() {
  return <SelfCheck />
}
