# IberiaTech Solutions

The website of IberiaTech Solutions, live at [iberiatechsolutions.com](https://www.iberiatechsolutions.com), in English
and Spanish. IberiaTech reviews the security of apps built with AI tools (Lovable, Bolt, Cursor, Replit, v0, Claude
Code), and builds websites and online shops, custom business applications, mobile apps and AI integrations for
small businesses in the United States and Spain.

## What's on the site

Every page has a Spanish version under `/es`.

| Page | What it is |
|---|---|
| `/` | Home: services, recent work, reviews, frequently asked questions |
| `/services` | The four services, with what each includes |
| `/work`, `/work/<slug>` | Projects, one page each (`data/projects.ts`) |
| `/notes`, `/notes/<slug>` | Notes, with an RSS feed at `/notes/rss.xml` (`data/notes.ts`) |
| `/check` | A free security self-check for apps built with AI (`data/selfcheck.ts`) |
| `/security-review` | The paid security review for those apps |
| `/contact` | How to get in touch |
| `/privacy`, `/terms` | Privacy policy and terms |

The site's chat assistant answers through `app/api/chat/route.ts`. It is rate limited and in production it only
answers requests from the site's own pages.

## Stack

Next.js 16 (App Router), React 19, TypeScript and Tailwind CSS 3, with `next-themes` for light and dark mode and
`react-icons`. Node.js 20.9 or later. Translations live in `components/LanguageProvider.tsx` and `lib/i18n.ts`. Hosted on Vercel, which
deploys every push to `main`.

## Running it locally

```bash
git clone https://github.com/IberiaTech-Solutions/iberiatech.git
cd iberiatech
npm install
npm run dev
```

Then open http://localhost:3000. The chat assistant needs `OPENAI_API_KEY` in `.env.local`. That file is ignored by
git and must never be committed. The rest of the site runs without it.

```bash
npm run build   # production build
npm run lint    # ESLint (eslint.config.mjs)
```

## Where things are

| Folder | Holds |
|---|---|
| `app/` | Routes, the `/es` mirror, the chat API, sitemap, robots and the share image |
| `components/` | Page sections and shared pieces |
| `data/` | Projects, notes and the self-check questions |
| `lib/` | Site settings, translations and the RSS feed |
| `public/` | Favicons and images |

## Licence

All rights reserved. The code is public so clients can see how their site is built. It is not licensed for reuse.
