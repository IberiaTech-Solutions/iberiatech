import type { Metadata } from 'next'
import { Instrument_Sans, Newsreader, JetBrains_Mono } from 'next/font/google'
import './globals.css'
import { alternatesFor } from '@/lib/i18n'
import { ThemeProvider } from '@/components/ThemeProvider'
import { LanguageProvider } from '@/components/LanguageProvider'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import FloatingChats from '@/components/FloatingChats'
import WelcomeBack from '@/components/WelcomeBack'
import HtmlLangUpdater from '@/components/HtmlLangUpdater'
import StructuredData from '@/components/StructuredData'

// One working family, Instrument Sans, narrowed on its width axis for
// headlines. Newsreader only for long reading (notes, the founder letter),
// JetBrains Mono only for real code.
const sans = Instrument_Sans({
  subsets: ['latin', 'latin-ext'],
  axes: ['wdth'],
  variable: '--font-sans',
  display: 'swap',
})

const serif = Newsreader({
  subsets: ['latin', 'latin-ext'],
  style: ['normal', 'italic'],
  variable: '--font-serif',
  display: 'swap',
})

const mono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL('https://iberiatechsolutions.com'),
  title: {
    default: 'IberiaTech Solutions: security reviews for vibe coded and AI built apps',
    template: '%s | IberiaTech Solutions',
  },
  description:
    'Your AI built the app. I make sure it doesn’t get you hacked. Security reviews for vibe coded apps built with Lovable, Bolt, Cursor, Replit or v0: fixed scope, fixed price, with an automated scan, a human code review, fix prompts, and a walkthrough call, delivered in one week. I also build websites, online stores, and custom software in English and Spanish. Charleston, SC, working with clients across the US and Europe.',
  keywords: [
    'AI app security review',
    'security review for AI generated code',
    'vibe coding security',
    'vibe coded app security review',
    'Lovable app security',
    'Bolt app security',
    'Cursor app security',
    'Supabase row level security review',
    'application security',
    'web development',
    'Next.js development',
    'React development',
    'custom web applications',
    'bilingual websites',
    'multilingual websites',
    'ecommerce development',
    'SaaS development',
    'OWASP audits',
    'Supabase',
    'Stripe',
    'Charleston SC',
  ],
  authors: [{ name: 'Luis Javier Lozoya' }],
  creator: 'IberiaTech Solutions',
  publisher: 'IberiaTech Solutions',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  alternates: alternatesFor('/', 'en'),
  icons: {
    icon: [
      { url: '/favicon-light.png', media: '(prefers-color-scheme: light)', type: 'image/png' },
      { url: '/favicon-dark.png', media: '(prefers-color-scheme: dark)', type: 'image/png' },
    ],
    shortcut: '/favicon.ico',
    apple: [
      { url: '/favicon-light.png', sizes: '180x180', type: 'image/png' },
    ],
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://iberiatechsolutions.com',
    title: 'IberiaTech Solutions: security reviews for vibe coded and AI built apps',
    description:
      'Your AI built the app. I make sure it doesn’t get you hacked. Fixed scope, fixed price security reviews delivered in one week, from a GIAC certified engineer.',
    siteName: 'IberiaTech Solutions',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'IberiaTech Solutions: security reviews for vibe coded and AI built apps',
    description:
      'Your AI built the app. I make sure it doesn’t get you hacked. Fixed scope, fixed price security reviews delivered in one week, from a GIAC certified engineer.',
    creator: '@iberiatech',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: '1SYO_u8pe78j-Ye3Sp5M-tRV3lPRimKvrJaTdugusoM',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${sans.variable} ${serif.variable} ${mono.variable}`} suppressHydrationWarning>
      <body className="font-sans antialiased">
        <noscript>
          <style>{`.reveal { opacity: 1 !important; transform: none !important; }`}</style>
        </noscript>
        <StructuredData />
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem={false}
          disableTransitionOnChange
        >
          <LanguageProvider>
            <HtmlLangUpdater />
            <a href="#main" className="skip-link">Skip to content</a>
            <div className="min-h-screen flex flex-col">
              <Header />
              <main id="main" className="flex-1 pb-16 sm:pb-0">{children}</main>
              <Footer />
              <FloatingChats />
              <WelcomeBack />
            </div>
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
