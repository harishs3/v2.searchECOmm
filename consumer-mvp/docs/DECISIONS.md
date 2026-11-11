# Audit, design and priorities

The connected repository was reviewed before the rebuild: its root and client manifests differ, the active application uses Next Pages Router with Mongo/Mongoose, and it contains Auth0/Stripe code, scrapers and ranking handlers. Presence in source does not establish production functionality. Historic catalog data has missing images and ingredients; existing product scores must not be interpreted as health certifications. Exposed legacy credentials require rotation. The legacy app was not run against its live database or payments.

The new folder isolates a shared React UI from server-only database handlers. Vite supports private visual review; Next App Router supports deployment on a Node host. Zod validates imports and catalog responses. Pure ranking functions are tested independently. This is an additive branch, preserving existing functionality for comparison.

## Design exploration

| Criterion | A: Editorial commerce | B: Product discovery | C: Minimal intelligent search |
|---|---|---|---|
| Visual appeal | Strong typography and whitespace | Compact, functional | Restrained |
| Comprehensibility | Clear hero/search | Clear browsing tools | Very clear entry; details delayed |
| Trust | Visible sources and careful claims | Direct comparison | Depends on explanations |
| Discoverability | Curated categories | Strong grid and filters | Dependent on query quality |
| Density | Moderate | High | Low initially |
| Accessibility | Simple hierarchy | Needs labeled controls | Simple entry |
| Mobile | Stacked editorial layout | Drawer and scrollable comparison | Excellent entry |
| Implementation | Moderate | Moderate | Simple UI, harder interpretation |

Selected A for the home page and B for results, with progressive explanation from C. `/design` preserves compact visual sketches. No fabricated trust badges, match percentages or product health scores.

## Research to roadmap

| Input | Decision | Follow-up evidence |
|---|---|---|
| Prior testers disliked the frontend (user report) | Rebuild hierarchy, cards and navigation | Five observed shopper tasks |
| User wants customized metrics | Hard filters separate from soft ReRank | Can shoppers explain why a result changed? |
| Incomplete historical catalog | Honest unknowns; source dates; draft review | Current authorized merchant feeds |
| User wants alternatives to scraping | CSV/JSON merchant-import seam | Partner access, image rights, refresh terms |
| Affiliate MVP scope | Guest discovery and retailer clickouts | Partner approval and conversion economics |
| Health/eco uncertainty | Evidence labels, no universal safety score | Define independent review standards |

These are inputs and hypotheses, not fabricated market validation. NVC readiness requires evidence of interviews, a current-data demo, acquisition economics and a pitch; record that in the execution hub.

## Next priorities

P0: rotate legacy credentials; verify dedicated Mongo and refreshed licensed catalog; test shopper flow and corrections.
P1: scheduled approved feeds, current-price freshness, indexed server search, outbound event tracking with consent policy, distributed limits.
P2: cross-device accounts only if demand warrants; preserve Winter search and Spring hardening milestones.
