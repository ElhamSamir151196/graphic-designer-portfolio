# Book Design: React + Sanity CMS

| | URL |
|---|---|
| Website (Vercel) | https://graphic-designer-portfolio-chi-six.vercel.app (English: `/en`) |
| Studio (editing, login required) | https://graphic-designer-portfolio.sanity.studio |

Vercel project `graphic-designer-portfolio`, **Root Directory = `web`**, env vars set for Production/Preview/Development.

```
React with CMS/
├─ web/      React (Vite + TS) public site. Read-only, no token.
└─ studio/   Sanity Studio. Editors log in with their Sanity account.
```

## 1. Environment variables

| File | Variable | Value |
|---|---|---|
| `web/.env.local` | `VITE_SANITY_PROJECT_ID` | your project ID |
| | `VITE_SANITY_DATASET` | `production` |
| | `VITE_SANITY_API_VERSION` | a fixed date, e.g. `2025-02-19` (pin it, never "today") |
| | `VITE_SANITY_USE_CDN` | `true` |
| `studio/.env.local` | `SANITY_STUDIO_PROJECT_ID` | your project ID |
| | `SANITY_STUDIO_DATASET` | `production` |
| | `SANITY_STUDIO_HOSTNAME` | optional, for `npm run deploy` |

Both `.env.local` files are git-ignored; the `.env.example` files are the committed templates.
Project ID and dataset name are **public identifiers**, not secrets.

### Security rules
- **No API tokens anywhere in this repo.** The site reads the *public* dataset anonymously with
  `perspective: 'published'`, so drafts never leak.
- `web/vite.config.ts` **refuses to build** if any `VITE_*` variable name contains
  `TOKEN`, `SECRET`, `PASSWORD` or `PRIVATE` (anything `VITE_*` is shipped to browsers).
- Writing content happens only in the Studio, authenticated by Sanity login.
  Manage who can edit in **sanity.io/manage → project → Members** (give editors the *Editor* role, not *Administrator*).
- If a future feature needs writes from outside the Studio (e.g. the contact form),
  do it in a serverless function with a server-only token. Never do it from the React app.

## 2. CORS origins

Go to **sanity.io/manage → your project → API → CORS origins → Add CORS origin**.

| Origin | Allow credentials | Why |
|---|---|---|
| `http://localhost:5173` | ❌ No | React dev server (public reads only) |
| `http://localhost:4173` | ❌ No | `npm run preview` of the production build |
| `http://localhost:3333` | ✅ **Yes** | Local Studio (needs login cookies) |
| `https://<your-domain>` | ❌ No | Production site, e.g. `https://bookdesign.com` |
| `https://www.<your-domain>` | ❌ No | Only if you serve the `www` variant too |
| `https://<host>.sanity.studio` | ✅ Yes | Hosted Studio (add it yourself if `deploy` didn't) |
| `https://graphic-designer-portfolio-*-elhamsamir151196s-projects.vercel.app` | ❌ No | Every per-deployment / branch URL of this Vercel project |

Current list: `localhost:3333`, `localhost:5173`, `graphic-designer-portfolio.sanity.studio`,
`graphic-designer-portfolio-chi-six.vercel.app`, and the scoped Vercel wildcard above.

Rules of thumb:
- Exact scheme + host + port, **no trailing slash, no paths**.
- Turn on **Allow credentials** only for Studio origins. The public site never sends credentials.
- Never use a broad wildcard like `https://*.vercel.app` (that's every Vercel site in the world).
  A wildcard scoped to this project's prefix and team suffix, **without credentials**, is fine for public read data.

Or with the CLI (from `studio/`, after `npx sanity login`):

```powershell
npx sanity cors add http://localhost:5173 --no-credentials
```
```powershell
npx sanity cors add http://localhost:3333 --credentials
```
```powershell
npx sanity cors add https://your-domain.com --no-credentials
```

## 3. Run

```powershell
cd studio; npm run dev      # http://localhost:3333 (log in with your Sanity account)
```
```powershell
cd web; npm run dev         # http://localhost:5173 (shows the connection check panel)
```
```powershell
cd web; npm run check:sanity   # Node check: anonymous read of the public dataset
```

Deploy the Studio (hosted at `https://<host>.sanity.studio`, login-protected):
```powershell
cd studio; npm run deploy
```

## 4. Content model (bilingual: Arabic primary, English secondary)

Field-level localization: every text field is `{ ar, en }` (`localeString` / `localeText`).
Arabic is **required** (validation error); missing English is a **warning** and doesn't block publishing.
Arabic inputs render right-to-left in the Studio. Languages are defined once in `studio/schemaTypes/languages.ts`.

| Type | Kind | Holds |
|---|---|---|
| `siteSettings` | singleton | brand name, logo mark "BD", owner, tagline, footer, WhatsApp, email, SEO |
| `homePage` | singleton | about/hero (character image, badge, headline, bio, stats, highlights, ribbon), section headings, financial terms, printing standards + note, contact project types |
| `project` | collection | title, slug, category →, summary, cover image, page images (viewer), featured, order |
| `category` | collection | title, slug, order (books, chemistry A3, history A4, English) |
| `service` | collection | tag (A4 / B5…), title, description, ✓ features, order |
| `workflowStep` | collection | step number, stage label, title, description |

Reusable objects: `localizedImage` (image + bilingual alt), `sectionHeading`, `stat`, `infoCard`.

Reading in React: `t(doc.title, locale)` from `web/src/lib/i18n.ts` falls back to Arabic.

## 5. The website (`web/`)

One page, two languages:

| URL | Language | Direction |
|---|---|---|
| `/` | Arabic (default) | RTL |
| `/en` | English | LTR |

- All content comes from Sanity in one GROQ query (`web/src/lib/queries.ts`).
- Interface labels (nav, buttons, form labels) are in `web/src/lib/i18n.ts` → `ui`, since they're part of the UI, not editorial content.
- Sections: header, about, ribbons, works (category filter + page viewer), services, workflow, payments, printing, contact, footer (`web/src/components/`).
- The contact form **stores nothing**. It opens WhatsApp or the visitor's email app with a pre-filled message.
- Empty categories are hidden from the filter automatically.

**Hosting:** `/en` must serve the same page. `web/vercel.json` rewrites `/en` → `/`
(don't turn on `cleanUrls` there: it breaks that rewrite). When you add a custom domain, also add it to CORS (section 2).

**Content changes** appear after a page reload; with the CDN on, allow up to ~1 minute.

`npm run check:sanity` still verifies the anonymous public connection from the command line.
