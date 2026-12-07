# Implementation status and acceptance plan

**Status:** developer starter. Source syntax parsed; dependency installation, full type checking, Next.js build, Studio build, browser rendering, and service integration not verified in this environment. This is not an acceptance certificate. The source contains all core route families and starter components, not all detailed rules in the 72-page brief.

## Present in source
- Arabic-first paired routes, language switch, direction-aware CSS, IBM Plex fonts and palette. Mobile grids, footer bar, design devices, print CSS.
- Phase 0 mode reuses hero/services/work/credentials/contact sections; real assets omitted until configured. Full mode includes service templates, case studies, studio, credentials, about, press, insights, contact, guided brief, talent, careers, legal, campaigns and search.
- Server-side Sanity reads with approval and credential expiry gates; Studio schema files. Mux player lazily loaded on click, hero video visibility and data/reduced motion handling.
- Work filters in query string, Arabic text normalization, basic SEO metadata, hreflang, sitemaps and robots, organization/service/article/breadcrumb starter JSON-LD.
- Server-action enquiry validation, honeypot, basic rate limit, Turnstile, external integration contract, consent banner and optional analytics loader.

## Required next work (not complete)
- Brand: official logo SVGs, favicon/share image package, verified photos/films, 8–12 real case studies, correct typography/contrast/asset budgets, native Arabic and legal approvals. No stock/AI media. Design review against chapter 6 and reference layouts, including responsive mockups.
- Navigation: consolidate duplicate desktop/mobile links into one DOM, exact mega menu layout and featured case, header transparency/scroll-hide behavior, focus trapping and Escape/back handling. Preserve filter query on language switch. Full 301 redirect inventory and Phase 0 legacy URL handling outside language paths. Next permanent redirects use 308, so configure 301s at the hosting edge.
- Home: approved intro animation, real client logo strip, why/facts, exact section controls and sizing, hover previews. Add per-section CMS visibility. Finish actual media optimization and 60fps review.
- Work/service/studio: shared view transitions, precise scroll restoration, credits/quotes approvals, lightbox, service deliverables and safety/capacity facts, full studio tour and floor plan, equipment import. Exact captions/default language, transcript and player event coverage; verify all Mux props against installed version. VideoObject and FAQ/LocalBusiness schema extensions.
- Credentials: legal/ownership text and registrations approved by humans, document groupings, accessible PDF and validity alerts, procurement mailbox. About founder message and team review. Press full kit, role structured data, article rich blocks and related links, open-call workflow and localized 404/error templates. No invented content.
- CMS: role approval enforcement, preview in both languages/phone, focal crops, advanced rich text components, language status indicators, editor counters, audit history, expiry emails, nightly export/restore and training. Redirect/menu schemas exist but runtime wiring is incomplete.
- Forms: persistent retry queue and real CRM/email adapters, durable idempotency, distributed rate limiter, exact per-form validation, campaign metadata, full localized error focus/values preservation and Turnstile refresh, phone country menu and WhatsApp brief handoff, newsletter double opt-in, consent records and retention. No-JS form cannot complete Turnstile without approved alternative; resolve with client. AI optional step not implemented (plain editable brief only).
- Privacy/security: approved privacy notices, strict CSP without unsafe-inline if feasible, confirm provider script policy, revoke consent including provider-specific cookie cleanup, event tracking/Consent Mode and cookieless server counts, monitoring, data retention, MFA and security scanning. Staging password protection and deployment environments are not configured. No regulatory compliance claim.
- Performance/QA: real approved assets, actual budgets, PageSpeed/WebPageTest/axe/keyboard/screen reader across device matrix, no layout overflow, Safari/RTL review, test reduced motion, no JS and zoom, security headers, dependency audit, accessibility and SEO structured-data checks. Document all results in chapter 31 acceptance table.

## Release gates

1. Approve scope and missing client inputs. 2. Install dependencies and run typecheck, tests and build; fix findings, commit lockfiles. 3. Deploy password-protected staging with test CRM, Sanity and Mux. 4. Perform native Arabic review, browser/device/accessibility and privacy testing. 5. Confirm actual forms, CRM and inbox plus retention, redirect matrix, and performance. 6. Obtain client acceptance, deploy with DNS/rollback plan, enable indexing only then. 7. Train editors, rotate secrets, export backups and transfer ownership.

No actual deadline or cost is promised by this source package. See the client's chapters 29–31 for sign-off milestones and responsibilities.
