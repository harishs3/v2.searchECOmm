# SearchECOmm consumer MVP

Separate consumer rebuild on `codex/affiliate-mvp-redesign`, added under `consumer-mvp/`. The existing storefront and execution hub are preserved. No merge, DNS switch or live payment change has been made.

## Install and preview

Node 22+ and npm are required. In this directory:

```sh
npm ci
npm run dev
```

This runs a browser-only Vite preview with 31 archived personal-care listings. For Next.js with server routes:

```sh
cp .env.example .env.local
npm run dev:production
```

Keep `CATALOG_MODE=demo` to use historical data. Database mode requires a freshly rotated `MONGODB_URI`, dedicated `MONGODB_DB`, and `APP_ORIGIN`. Secrets stay server-side; never add NEXT_PUBLIC prefixes or commit credentials.

## Commands

- `npm test`: 20 behavioral and API tests.
- `npm run typecheck`: strict TypeScript check.
- `npm run build`: static Sites preview in dist.
- `npm run build:production`: Next.js Node deployment.
- `npm start`: run the built Next.js application.
- `npm run import -- feed.csv source-id`: dry-run CSV/JSON ingestion; writes ignored import-report.json.

To write drafts, provide Mongo variables in the process environment and append `--write`. The CLI does not automatically load .env.local. It validates, canonicalizes URLs, deduplicates, upserts by source identity and records job outcomes. All imports, including canonical records, become drafts. Review records before setting status to published. No public admin route is exposed.

Flat feed fields: name, brand, category, url, price, currency, image, ingredients, retailer, sourceRecordId, updatedAt, availability, priceStatus, affiliateUrl, affiliateApproved. Currency is USD. Price is decimal dollars in flat input; canonical offers store integer cents. Missing data stays unknown. JSON accepts arrays of flat rows or the canonical schema in src/model.ts. Use authorized data and verified affiliate agreements only.

## Deployment

For a separate Vercel/Node project, select this branch, set root directory to `consumer-mvp`, build command `npm run build:production`, and configure secrets through host settings. Do not switch the existing domain until launch gates are met. The private Sites publication serves the static preview only: it does not run MongoDB routes or send feedback. Preview feedback downloads a JSON file; Next feedback writes to the configured database.

## Implemented

Editorial homepage, category discovery, query/budget/claim parsing, hard filters, ingredient exclusions, preference weighting and reordering, deterministic ranking explanations, sorting, pagination, product/source details, safe retailer links, comparison (2–4), browser-local saved items and preferences, correction workflow, draft legal pages, Mongo catalog and importer.

## Validation and limits

20 tests, strict TypeScript, Vite build and Next production build pass on the restored source. No live Mongo or merchant integration was tested. No analytics provider is active; outbound event tracking remains a follow-up, not an implemented integration. No accounts, Stripe checkout or paywall are added to this affiliate-first consumer path.

The archive derives from 2023 repository records: 44 raw records deduplicated to 31 listings. Prices are historical, availability unknown, title-derived attributes are manufacturer claims, and no certifications are fabricated. Some images are unavailable and fall back to neutral placeholders. This is not a current commercial catalog.

The database endpoint returns at most 1,000 published products; filtering/pagination are client-side within that bounded set. Replace with indexed server queries before scaling. Feedback rate limiting is process-local and needs a distributed limiter and edge request-size cap before launch. Local favorites do not sync across devices. Physical mobile/assistive-technology testing remains required.

## Launch gates

1. Rotate credentials previously exposed in legacy code. This new folder avoids legacy handlers and secrets; Git history was not scrubbed.
2. Connect a dedicated database; integration-test import/upsert/indexes, queries, correction writes, backup and recovery.
3. Obtain merchant-approved CSV/JSON or affiliate feeds and image rights; review prices, freshness, ingredients, certifications and partner status. No authorized live feed was available here.
4. Add scheduled refresh, stale-offer policy, monitoring, distributed rate controls and correction triage.
5. Validate demand with target shoppers; review privacy/terms and accessibility before public publication.

The original Fall backend/PostgreSQL/Stripe Connect, Winter Algolia/vector search and Spring OAuth/security-hardening roadmap remains in the separate execution hub. The immediate Mongo-backed affiliate MVP should inform that roadmap, not silently replace it.
