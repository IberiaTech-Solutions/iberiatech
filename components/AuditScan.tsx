'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { FiRotateCcw } from 'react-icons/fi'
import { useLanguage } from './LanguageProvider'
import { GITHUB_LLM_AUDIT } from '@/lib/site'

// Illustrative route handler with the three bug classes llm-audit is built
// for. Not real llm-audit output: the findings name the OWASP category, not
// a rule id, so nothing here goes stale when rules are renamed.
const CODE: { text: string; finding?: number }[] = [
  { text: "import OpenAI from 'openai'" },
  { text: "import { tools } from './tools'" },
  { text: '' },
  { text: "const ai = new OpenAI({ apiKey: 'sk-proj-9f2c…' })", finding: 0 },
  { text: '' },
  { text: 'export async function POST(req: Request) {' },
  { text: '  const { prompt } = await req.json()' },
  { text: '  const res = await ai.responses.create({' },
  { text: "    model: 'gpt-4.1'," },
  { text: '    input: prompt,' },
  { text: '  })' },
  { text: '  const call = JSON.parse(res.output_text)', finding: 1 },
  { text: '  return tools[call.name](call.args)', finding: 2 },
  { text: '}' },
]

const FINDINGS = [
  {
    owasp: 'LLM02',
    line: 4,
    en: { title: 'Provider key hardcoded in source', fix: 'Move it to a server env var and rotate it.' },
    es: { title: 'Clave del proveedor en el código', fix: 'Pásala a una variable de entorno y rótala.' },
  },
  {
    owasp: 'LLM05',
    line: 12,
    en: { title: 'Model output parsed without a schema', fix: 'Validate it before anything uses it.' },
    es: { title: 'Salida del modelo parseada sin esquema', fix: 'Valídala antes de que nada la use.' },
  },
  {
    owasp: 'LLM06',
    line: 13,
    en: { title: 'The model picks which tool runs', fix: 'Allowlist the tools and check the args.' },
    es: { title: 'El modelo elige qué herramienta se ejecuta', fix: 'Limita las herramientas y valida los argumentos.' },
  },
] as const

const DURATION = 3400

const clamp = (n: number) => Math.min(1, Math.max(0, n))
const ease = (t: number) => 1 - Math.pow(1 - t, 2)

/**
 * The page's one piece of unprompted motion: the scan runs once, when the
 * report first comes into view, and can be replayed. No scroll pinning.
 */
export default function AuditScan() {
  const { language } = useLanguage()
  const panelRef = useRef<HTMLDivElement>(null)
  const frame = useRef(0)
  const [scan, setScan] = useState(0)

  const run = useCallback(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setScan(1)
      return
    }
    cancelAnimationFrame(frame.current)
    const start = performance.now()
    const tick = (now: number) => {
      const t = clamp((now - start) / DURATION)
      setScan(ease(t))
      if (t < 1) frame.current = requestAnimationFrame(tick)
    }
    setScan(0)
    frame.current = requestAnimationFrame(tick)
  }, [])

  useEffect(() => {
    const el = panelRef.current
    if (!el) return
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          // A short beat after the headline lands.
          window.setTimeout(run, 500)
          obs.disconnect()
        }
      },
      { threshold: 0.35 }
    )
    obs.observe(el)
    return () => {
      obs.disconnect()
      cancelAnimationFrame(frame.current)
    }
  }, [run])

  const done = scan >= 1
  // A line counts as scanned once the beam has passed its middle.
  const scannedLines = Math.floor(scan * CODE.length + 0.5)
  const found = CODE.slice(0, scannedLines).filter((l) => l.finding !== undefined).length
  const es = language === 'es'

  const status = done
    ? es
      ? `${found} hallazgos`
      : `${found} findings`
    : scan > 0
      ? es
        ? 'Analizando'
        : 'Scanning'
      : es
        ? 'En cola'
        : 'Queued'

  return (
    <figure
      ref={panelRef}
      className="relative rounded-panel bg-raised border border-line overflow-hidden"
      style={{ boxShadow: 'var(--shadow-report)' }}
      aria-label={es ? 'Ejemplo de revisión de un archivo' : 'Example review of one file'}
    >
      <div className="flex items-center justify-between gap-3 px-5 py-3.5 border-b border-line">
        <div className="min-w-0">
          <p className="text-[0.8125rem] font-semibold text-fg truncate">
            {es ? 'Revisión de seguridad, ejemplo' : 'Security review, sample'}
          </p>
          <p className="font-mono text-[0.75rem] text-faint truncate">app/api/chat/route.ts</p>
        </div>
        <span
          aria-live="polite"
          className={`shrink-0 inline-flex items-center gap-2 rounded-full px-3 py-1 text-[0.8125rem] font-medium tabular-nums transition-colors duration-300 ${
            done ? 'bg-alert-soft text-alert' : 'bg-sunken text-muted'
          }`}
        >
          <span
            aria-hidden
            className={`w-1.5 h-1.5 rounded-full ${done ? 'bg-alert' : scan > 0 ? 'bg-signal animate-pulse' : 'bg-faint'}`}
          />
          {status}
        </span>
      </div>

      <div className="relative bg-sunken py-3 font-mono text-[11px] sm:text-[12.5px] leading-[1.7]">
        {CODE.map((line, i) => {
          const flagged = line.finding !== undefined && i < scannedLines
          return (
            <div
              key={i}
              className={`flex whitespace-pre border-l-2 transition-colors duration-500 ${
                flagged
                  ? 'bg-alert-soft border-alert text-fg'
                  : i < scannedLines
                    ? 'border-transparent text-muted'
                    : 'border-transparent text-faint/70'
              }`}
            >
              <span aria-hidden className="w-10 shrink-0 pr-3 text-right text-faint/70 select-none tabular-nums">
                {i + 1}
              </span>
              <span className="min-w-0 overflow-hidden text-ellipsis pr-4">{line.text || ' '}</span>
            </div>
          )
        })}

        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 h-12 -translate-y-1/2 transition-opacity duration-300"
          style={{
            top: `calc(0.75rem + ${scan} * (100% - 1.5rem))`,
            opacity: scan > 0 && !done ? 1 : 0,
            background: 'linear-gradient(to bottom, transparent, color-mix(in oklch, var(--signal) 14%, transparent) 50%, transparent)',
            borderBottom: '1px solid color-mix(in oklch, var(--signal) 60%, transparent)',
          }}
        />
      </div>

      <ol className="divide-y divide-line">
        {FINDINGS.map((f, i) => {
          const shown = i < found
          const copy = f[es ? 'es' : 'en']
          return (
            <li
              key={f.owasp}
              className="flex gap-4 px-5 py-3.5 transition-[opacity,transform] duration-500"
              style={{ opacity: shown ? 1 : 0.28, transform: shown ? 'none' : 'translateY(3px)' }}
            >
              <span className="shrink-0 mt-0.5 rounded-md border border-alert/40 text-alert px-1.5 py-0.5 text-[0.75rem] font-semibold tabular-nums h-fit">
                {f.owasp}
              </span>
              <span className="min-w-0 text-[0.9rem] leading-snug">
                <span className="block font-medium text-fg">{copy.title}</span>
                <span className="block text-muted">
                  {es ? `Línea ${f.line}. ` : `Line ${f.line}. `}
                  {copy.fix}
                </span>
              </span>
            </li>
          )
        })}
      </ol>

      <figcaption className="flex items-center justify-between gap-4 px-5 py-3 border-t border-line text-[0.8125rem] text-faint">
        <span>
          {es ? 'Escaneo con ' : 'Scanned with '}
          <a href={GITHUB_LLM_AUDIT} target="_blank" rel="noopener noreferrer" className="link text-muted">
            llm-audit
          </a>
          {es ? ', luego leído a mano.' : ', then read by hand.'}
        </span>
        <button
          type="button"
          onClick={run}
          className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-muted hover:text-fg hover:bg-sunken transition-[opacity,color,background-color] ${
            done ? 'opacity-100' : 'opacity-0 pointer-events-none'
          }`}
          tabIndex={done ? 0 : -1}
        >
          <FiRotateCcw className="w-3.5 h-3.5" aria-hidden />
          {es ? 'Repetir' : 'Replay'}
        </button>
      </figcaption>
    </figure>
  )
}
