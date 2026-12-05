'use client'

import dynamic from 'next/dynamic'
import ContactDock from './ContactDock'

const AIChatbot = dynamic(() => import('./AIChatbot'), { ssr: false })

// One launcher instead of two bubbles: ContactDock offers the assistant,
// WhatsApp, email and booking from a single button.
export default function FloatingChats() {
  return (
    <>
      <ContactDock />
      <AIChatbot showLauncher={false} />
    </>
  )
}
