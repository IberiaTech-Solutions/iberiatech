/** @type {import('tailwindcss').Config} */

// 2026 redesign: "the inspection report".
// Cool white paper, deep navy ink, and colour used only as a signal: green
// means checked and safe, red means a finding. Semantic colours (paper, fg,
// muted, line, raised, signal, alert) read CSS variables so light and dark
// themes switch in one place, globals.css, without dark: variants everywhere.
// Lets opacity modifiers (text-faint/70, border-alert/40) work on variable
// colours, which Tailwind 3 cannot split into channels by itself.
const v = (name) => `color-mix(in oklch, var(${name}) calc(<alpha-value> * 100%), transparent)`

module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx,css}',
    './data/**/*.{js,ts}',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        paper: v('--surface'),
        raised: v('--surface-2'),
        sunken: v('--surface-3'),
        fg: v('--text'),
        muted: v('--text-muted'),
        faint: v('--text-faint'),
        line: v('--border'),
        'line-strong': v('--border-strong'),
        signal: v('--signal'),
        'signal-soft': v('--signal-soft'),
        alert: v('--alert'),
        'alert-soft': v('--alert-soft'),
        // Brand navy, anchored at #002F71 (primary-800).
        primary: {
          50: 'oklch(96.5% 0.012 262)',
          100: 'oklch(92.5% 0.025 262)',
          200: 'oklch(85% 0.05 262)',
          300: 'oklch(74% 0.08 262)',
          400: 'oklch(60% 0.11 262)',
          500: 'oklch(46% 0.13 262)',
          600: 'oklch(36% 0.14 262)',
          700: 'oklch(29% 0.135 262)',
          800: 'oklch(23% 0.12 262)',
          900: 'oklch(18.5% 0.085 262)',
          950: 'oklch(14% 0.05 262)',
        },
        // Signal green, anchored at the brand's #00C389 (accent-500).
        accent: {
          50: 'oklch(97% 0.025 160)',
          100: 'oklch(93.5% 0.05 160)',
          200: 'oklch(88% 0.085 160)',
          300: 'oklch(82% 0.125 160)',
          400: 'oklch(77% 0.15 160)',
          500: 'oklch(72% 0.165 160)',
          600: 'oklch(60% 0.15 160)',
          700: 'oklch(50% 0.125 160)',
          800: 'oklch(41% 0.1 160)',
          900: 'oklch(31% 0.075 160)',
        },
        // Neutrals tinted toward the navy, so grey text still reads as ink.
        ink: {
          50: 'oklch(98.4% 0.004 255)',
          100: 'oklch(96.2% 0.007 255)',
          200: 'oklch(91.5% 0.011 258)',
          300: 'oklch(83% 0.016 258)',
          400: 'oklch(68% 0.022 260)',
          500: 'oklch(55% 0.028 260)',
          600: 'oklch(44% 0.034 262)',
          700: 'oklch(34% 0.04 262)',
          800: 'oklch(25% 0.045 262)',
          900: 'oklch(20% 0.05 262)',
          950: 'oklch(15% 0.045 262)',
        },
      },
      fontFamily: {
        sans: ['var(--font-sans)', 'system-ui', 'sans-serif'],
        display: ['var(--font-sans)', 'system-ui', 'sans-serif'],
        serif: ['var(--font-serif)', 'Georgia', 'serif'],
        mono: ['var(--font-mono)', 'ui-monospace', 'monospace'],
      },
      borderRadius: {
        panel: '1rem',
        card: '0.75rem',
      },
      maxWidth: {
        page: '76rem',
      },
    },
  },
  plugins: [],
}
