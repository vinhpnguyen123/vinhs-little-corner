# Decisions

Public-safe record of intent. Anything not recorded under Approved decisions is **Pending**.

## Visitor outcome

Design intent from the product spec. Owner approval of this wording is **Pending** — evidence needed: owner confirmation.

A recruiter reaches Projects in one activation from any section, including on mobile. A reader can take the slower illustrated route with Nori. For each published project, both can see what was built, what the owner contributed and what its limits are.

## Product principles

- Publish only what is approved. Missing approval means the item does not appear.
- The owner's voice stays the owner's: Spark and Lesson are owner-written.
- Projects are directly reachable. Nothing gates them.
- The page works without JavaScript, by keyboard and with reduced motion.
- No visitor tracking.

## Exclusions

- 3D
- Game mechanics
- Transition portals
- A separate backend
- CMS
- Authentication
- AI chat
- Visitor tracking and real-user monitoring
- End-to-end architecture playback

## Preserved behavior

- The page is usable without JavaScript.
- Scrolling stays natural and is never intercepted. Core content is server-rendered.
- Keyboard access, reduced motion and direct access to Projects are kept as UI lands.
- M1 is a noindex, content-free shell with no deployment.
- Unverified chapters, restricted footage, raw evidence, pending fields and private inventory stay out of public files, browser payloads and screenshots.
- Only approved art and text ship.

## Approved decisions

Recorded is the date written here, not the date of approval. Every original approval date is **Pending** — evidence needed: the dated owner approval.

Evidence references: **Summary** is the M1.1 public-safe summary, prepared for owner review; **Brief** is the M1.3 task brief; **Invariants** is `CLAUDE.md`.

Independently confirmed owner approvals: **Pending** — evidence needed: the owner's dated confirmation of each row. The groups below state what each row rests on until then.

### Task-authorized constraints

These bind the work on the authority of the Brief or Invariants. A Summary reference only corroborates them.

| Decision | Recorded | Evidence | Permitted scope |
| --- | --- | --- | --- |
| The repository is public. | 2026-12-29 | Summary, Brief | Public-safe files only. |
| MIT license is planned for owner-controlled code. | 2026-12-29 | Summary, Brief | Owner-controlled code only. Terms for art and written content are Pending (evidence needed: owner's stated terms). |
| CI runs from M1. | 2026-12-29 | Summary, Brief | Lint, type check, tests and build. CI files are owner-controlled. |
| Protected previews start in M2. | 2026-12-29 | Summary, Invariants | Vercel previews, after owner configuration. None in M1. |
| Production release needs a separate M6 approval. | 2026-12-29 | Summary, Invariants | No production deployment before that approval. |
| Measurement is lab-only. | 2026-12-29 | Summary, Invariants | Lab measurements. No visitor tracking or real-user monitoring. |
| No public metrics are approved, including new employment metrics. | 2026-12-29 | Summary, Brief | None may be published. |
| The audit stays private. | 2026-12-29 | Brief | Not committed, quoted or linked. |
| Node 24 and npm only. | 2026-12-29 | Invariants | Installs use `npm ci` with `package-lock.json`. |
| Chapter order: TicketQueue, GoalStream, QuorumKV, Software Factory. The first two have priority. | 2026-12-29 | Summary, Brief | Planning order only. It approves no chapter content. Incomplete chapters are hidden. |
| Each contribution and attribution is verified separately. | 2026-12-29 | Brief | Every chapter. |
| The owner writes Spark and Lesson before a chapter is finalized. | 2026-12-29 | Brief | Both stay empty until supplied. |
| The Nori sheet is the art reference when available. | 2026-12-29 | Brief | Reference only, after source and rights are verified. |

### Summary statements awaiting owner review

| Statement | Recorded | Evidence | Permitted scope |
| --- | --- | --- | --- |
| A chapter needs approved contributions, evidence, artwork and five beats. | 2026-12-29 | Summary | Applied as a publication condition. It approves no chapter. |

## Pending

| Item | Evidence needed |
| --- | --- |
| Ink color: charcoal, or brown with rust | A side-by-side comparison and the owner's choice. Both stay reversible until then. |
| Discrepancies T1–T3 and G1–G4 | The owner's resolution. Tracked in `ASSET_AND_FACT_CHECKLIST.md`. |
| Final artist, usage terms and production assets (deferred to M4–M5) | Named artist, written terms and delivered files. |
| Résumé download | Separate owner approval of a public PDF. No résumé edits are authorized. |
| Branch protection requiring the CI run | Owner confirmation of the repository setting. Planned verification, not yet checked. |

## Threat model

Scope: a static portfolio built from a public repository. The main assets are the owner's private material, the integrity of published claims and art, and visitors' ability to read the page. Checks marked with a milestone are planned, not yet run.

| Threat | Mitigation | Planned check |
| --- | --- | --- |
| Private data leaks through HTML | Build an allowlisted public projection before rendering. Unapproved values are never committed; types do not enforce this, so diffs are reviewed for it. | When content lands: scan the build output for synthetic canary values placed in non-allowlisted test fixtures. |
| Leaks through hydration data | Pass only projected data to components. | Same canary scan over inline scripts and server component payloads. |
| Leaks through client files | Client code never imports unprojected records or private material. | Same canary scan over built static files and source maps. |
| Leaks through metadata | Build titles, descriptions and social images from the projection only. | Browser test reads head tags per route; inspect generated image metadata. |
| Leaks through previews | Protected previews from M2; previews use the same projection as production. | M2: an unauthenticated request to a preview URL is refused. |
| Leaks through deep links | `?project=slug` and anchors resolve only against the public projection; other query parameters reveal nothing. | Browser test opens a withheld chapter's slug and finds no dialog and no chapter data. |
| Unsafe or unverified outbound links | Only approved `https` links are projected. Unapproved links are omitted. | Unit test rejects other schemes and unapproved entries; owner opens each link before M6. |
| Unknown project slugs | An unknown or unpublished slug opens nothing and leaves the page usable. | Browser test opens `/?project=unknown`, finds no dialog and reaches Projects. |
| Unauthorized art or match footage | Ship only assets with recorded source, permission and approval. No match footage without permission. | Compare shipped public files against approved rows in `ASSET_AND_FACT_CHECKLIST.md`. |
| Dependency compromise | Owner approves dependencies and lockfile changes; installs use `npm ci`. | Review lockfile diffs; test that manifest and lockfile agree; run `npm audit` before M6. |
| CI compromise | Owner controls CI files; CI needs no secrets for checks and uses least permissions. | Owner reviews workflow permissions and action versions on each CI change. Planned, pending owner confirmation: verify that branch protection requires the run. |
| A loader blocks the page | Server-rendered content is visible by default. The first-entry overlay times out each task at 4 seconds, finishes its reveal by second 5, has a CSS failsafe at second 6 and never locks scroll or traps focus. | Browser tests with JavaScript disabled, assets blocked, tasks stalled and scripts failing still reach Projects within those limits. |
