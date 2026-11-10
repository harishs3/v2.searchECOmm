# SearchECOmm Execution Hub

Private quarterly execution workspace. Preserves Fall 2026 PostgreSQL + Stripe Connect, Winter 2027 Algolia/vector search, and Spring 2027 OAuth/security hardening.

## Local setup

Node >=22.13.0. Run `npm ci`, `npm run build`, then apply the generated migration locally:

```sh
node --import ./scripts/sites-env.mjs ./node_modules/wrangler/bin/wrangler.js d1 execute DB --local --config dist/server/wrangler.json --persist-to .wrangler/state --file drizzle/0000_lively_freak.sql
npm run dev
```

Hosted through Sites with owner-private access. The D1 database stores execution records; it is independent of the marketplace's planned PostgreSQL backend. Keep the Site private: this single-owner workspace relies on the hosting access boundary, not an app-level multi-user auth system.

## Features

Editable prioritized backlog, completion evidence, dependencies, estimates vs actual hours, research-to-task links, NVC evidence checklist, immutable review snapshots, quarter templates, JSON export. Template copies reset execution status and remap internal dependency IDs. D1 revisions reject stale writes from another tab.

## Provenance and limits

Seeded from retrievable SearchECOmm conversations and reviewed `harishs3/v2.searchECOmm` main at `5d657deb3201336b06a108ac3dff93be172afdaa`. Prior code dumps were not recovered in full. Code presence is not runtime completion. Research hypotheses and official NVC requirements remain explicitly unverified. The hub is not a live marketplace, payment processor or automatic GitHub sync.

No credentials, customer data or biometric records belong in this workspace. Exposed repository credentials require provider-side rotation.
