import { NOTES } from '@/data/notes'
import { localizePath, type Language } from '@/lib/i18n'

const BASE = 'https://iberiatechsolutions.com'

const esc = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

export function notesFeed(lang: Language) {
  const notes = [...NOTES].sort((a, b) => (a.date < b.date ? 1 : -1))
  const items = notes
    .map((n) => {
      const url = `${BASE}${localizePath(`/notes/${n.slug}`, lang)}`
      return `<item><title>${esc(n.title[lang])}</title><link>${url}</link><guid>${url}</guid><pubDate>${new Date(`${n.date}T12:00:00Z`).toUTCString()}</pubDate><description>${esc(n.summary[lang])}</description></item>`
    })
    .join('')
  const title = lang === 'es' ? 'IberiaTech: notas' : 'IberiaTech notes'
  const desc =
    lang === 'es'
      ? 'Notas prácticas sobre la seguridad de apps hechas con IA.'
      : 'Practical notes on securing apps built with AI tools.'
  const xml = `<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel><title>${title}</title><link>${BASE}${localizePath('/notes', lang)}</link><description>${desc}</description><language>${lang}</language>${items}</channel></rss>`
  return new Response(xml, {
    headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' },
  })
}
