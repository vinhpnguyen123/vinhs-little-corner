# Implementation plan

Proposed phase split, pending owner approval. Milestone status and evidence are in `TASKS.md`; checks are defined in `QA_AND_ACCESSIBILITY.md`.

| Milestone | Phase | Outcome | Depends on |
| --- | --- | --- | --- |
| M1 | P0 | Foundation: toolchain, GitHub Actions CI, noindex content-free shell, product and verification documents | Nothing |
| M2 | P1 | Page structure and navigation, protected Vercel previews | M1 and the recorded owner review |
| M3 | P2 | Public projection, project chapters, beats and dialog | M2 |
| M4 | P3 | Nori, first art and the first-entry loader | M3 |
| M5 | P4 | Approved content, final assets and full QA | M4 |
| M6 | P5 | Separately authorized production release | M5 |

## Rules for every phase

- CI runs lint, type check, tests and build on every pull request and push to `main`, from M1. Later suites join it when written; no empty or skipped placeholders.
- Branch protection requires the CI run, and preview and production deployments wait for it. The owner configures both.
- The owner approves dependencies, lockfile, CI, public content, architecture and deployment.
- Measurement is lab-only. No analytics or real-user monitoring at any phase.
- Unapproved content is never committed or rendered.

## M1 (P0): foundation

- **Entry:** repository created.
- **Exit:** CI passes on the milestone commit; the owner confirms branch protection; the M1 documents are reviewed and that review is recorded in `TASKS.md`. No deployment.

## M2 (P1): structure and navigation

- **Entry:** M1 exit met. No M2 UI work starts before the recorded owner review of the current M1 documents; the gate and re-review rule are in `TASKS.md`.
- **Work:** sticky anchors, five sections, design tokens with both ink candidates reversible, no-JavaScript and reduced-motion behavior. Owner configures protected Vercel previews and extends CI to Firefox and WebKit.
- **Exit:** Recruiter checks pass at 375 and 1440 px; an unauthenticated preview request is refused; screenshots retained.

## M3 (P2): chapters and dialog

- **Entry:** M2 exit met; owner approves Radix Dialog and the test fixture approach for the privacy scan.
- **Work:** allowlisted projection, chapters, index, beats, dialog and deep links. Unapproved chapters stay hidden.
- **Exit:** Privacy, Reader and Dialog checks pass.

## M4 (P3): Nori and first entry

- **Entry:** M3 exit met; art with recorded permission, or reserved space; owner answers the open loader questions in `ANIMATION_SPEC.md` and approves GSAP.
- **Work:** static Nori, lazy GSAP, loader and failsafe.
- **Exit:** Readiness and Recovery checks pass within the deadlines.

## M5 (P4): content and quality

- **Entry:** M4 exit met; owner supplies approved content, Spark, Lesson and final assets, and sets the Lighthouse and bundle-size pass thresholds. Final artist and terms are settled in M4 to M5.
- **Work:** publish approved items only; run cross-browser, device, VoiceOver, accessibility and lab performance passes. Owner sets the ink color.
- **Exit:** Art and facts checks pass; the Privacy sentinel scan passes on the approved-content build; every journey has evidence or a recorded gap or block.

## M6 (P5): production

- **Entry:** M5 exit met; owner gives a separate written production approval.
- **Work:** deploy the CI-passed commit; decide on noindex; verify the live page.
- **Exit:** Release checks recorded, including rollback to the previous deployment.
