# SMH One — Next.js redevelopment

Developer implementation based on **SMH One Website Brief, v1.2, 5 December 2026**. Includes the Phase 0 launch-page mode and the full-site route/template mode. This is a working-source starter, not a signed-off production release. No fabricated portfolio, client logos, certifications, legal policies, or stock/AI media are included. Interface copy is a draft and must be checked by the client's native Arabic reviewer.

## Run on Windows (PowerShell)

Install Node.js 22 LTS or a supported newer LTS. Open this extracted folder in VS Code, then:

```powershell
Copy-Item .env.example .env.local
npm install
npm run dev
```

Open http://localhost:3000/ar/ (default) or http://localhost:3000/en/. The website can be viewed without a Sanity account; content-dependent sections remain empty or hidden. Do not enable indexing on a preview. To see the first launch-page scope, set `SITE_PHASE=launch` in `.env.local` and restart. Full mode is the default.

```powershell
npm run typecheck
npm test
npm run build
npm start
```

No Docker is required. Installation/build could not be executed during preparation because the npm registry DNS was unavailable. No lockfile was generated; run `npm install` and commit the resulting lockfile after a successful dependency audit. Versions are starting ranges, not security-certified pins. The CI checks run after dependencies can be installed.

## Connect the CMS

1. Create a Sanity project **owned by SMH One**, choose a dataset and configure access roles and MFA.
2. Add the project ID, dataset and an optional server-only read token to `.env.local`. Use a private dataset with a limited read token if needed; never upload private certificates, personal data or signed permissions as publicly accessible Sanity assets.
3. Open a second PowerShell terminal:

```powershell
cd studio
Copy-Item .env.example .env
# Edit the two SANITY_STUDIO_ variables with the client's project values.
npm install
npm run dev
```

Studio normally opens on http://localhost:3333. Add the Studio origin in the Sanity project's CORS settings. Create the Site settings document, upload official public assets, and create approved bilingual records. Use lowercase English slugs. Content is fetched on the server, with a 60-second revalidation window. The website renders records only after both language approval switches are enabled, and checks visibility, permissions and expiry. The studio is a separate application; it is not a site admin endpoint. Actual reviewer role enforcement, live preview, revision/backup policies and approval workflow must be configured before production.

## Assets and content

Refer to chapter 28 of the brief. Configure official SVG logos, share images, hero poster and approved video URLs through Sanity or `.env.local`. Local files can go in `public/media/`, with paths starting `/media/`. The default wordmark is text, **not the official logo**. Missing images use flat panels or are omitted, no generated assets. Mux playback IDs are used for full films; actual captions need to be uploaded in Mux and tested in both languages. Hero loop: separate silent 1080p and 720p MP4 encodes plus a small real AVIF/WebP poster. Confirm client permission on every asset. No fake case study entries are seeded. Final privacy/cookie/terms/accessibility documents must be provided and approved by the client; placeholder messages are not launch-ready legal policies.

## Enquiry integration

The app has server actions with validation, honeypot, Turnstile verification and a basic in-memory rate limit. Forms fail closed when the integration is not configured. They do **not** claim success or log submissions to the console. Set Turnstile keys and implement a **client-owned HTTPS receiver** using `LEAD_WEBHOOK_URL` and `LEAD_WEBHOOK_TOKEN`. See `docs/INTEGRATION.md`. The supplied website doesn't include a CRM account, Saudi-region database, persistent queue worker, email delivery service or AI provider. No real submissions should be collected until those are implemented, retention and notices approved, and delivery confirmed. The optional AI brief summary is intentionally not activated: the builder creates a deterministic editable draft from answers without a model.

## File map

- `app/[lang]/[[...path]]/` — bilingual route dispatcher, route validation, metadata, and structured data
- `app/[lang]/layout.tsx` — document language/direction and fonts
- `app/globals.css`, `app/page-sections.css`, and `app/home-intro.css` — site styles, page and section layouts, and intro animation
- `components/pages/` and `components/home/` — individual page templates and homepage sections
- `components/layout/`, `components/sections/`, and `components/shared/` — navigation, page layout, and reusable content
- `components/forms/`, `components/media/`, `components/intro/`, and `components/brand/` — enquiries, playback, intro, and brand frame
- `lib/content.ts` — route helpers, eight services, localization, confirmed settings
- `lib/cms.ts` — Sanity read model and publication gates
- `lib/actions.ts` — validation, security checks and integration adapter
- `studio/` — separate Sanity Studio and content schemas
- `docs/` — acceptance, integration and implementation notes

## Routes

`/ar/` and `/en/` share paths: `/work/`, `/work/{slug}/`, `/services/`, `/services/{slug}/`, `/studio/`, `/about/`, `/credentials/`, `/press/`, `/insights/`, `/insights/{slug}/`, `/contact/`, `/contact/brief/`, `/talent/`, `/talent/{slug}/`, `/careers/`, `/careers/{slug}/`, `/legal/{privacy|cookies|terms|accessibility}/`, `/lp/{slug}/`, `/search/?q=`. Dynamic content pages return 404 until approved CMS records exist. `/robots.txt`, `/sitemap-ar.xml`, `/sitemap-en.xml` are generated; indexability is off by default.

## Before deployment

Do not treat the supplied source as evidence of WCAG, Saudi PDPL compliance, security Grade A, Core Web Vitals, native Arabic approval or acceptance. Test all ten sign-off categories in chapter 31. Read `docs/ACCEPTANCE.md` and `docs/REQUIREMENTS.tsv` for explicit gaps. Confirm official brand assets and all credentials; validate links, Mux, CMS, CRM, consent, data processing and legal texts on actual devices. Verify DNS, domain ownership, backups, full legacy redirect inventory, staging access and rollback plan. Use client-owned accounts. 
