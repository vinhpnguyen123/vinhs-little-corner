# QA and accessibility

Maps visitor journeys to proof. Every check below is **Planned** unless it is listed under Existing checks. A planned check has no result and is not passing.

## Existing checks

Run with `npm ci`, then `npm exec -- playwright install chromium` if needed, then `npm run verify`. Results belong in `TASKS.md`; this file claims none.

| File | Covers |
| --- | --- |
| `tests/docs.test.ts` | Required documents, their tables and no contact details |
| `tests/smoke.test.ts` | Manifest, lockfile and Node version agree |
| `e2e/smoke.spec.ts` | Chromium without JavaScript at 375 and 1440 px: response, noindex, heading, no horizontal overflow |

## Method

- **Browsers:** Playwright on Chromium, Firefox and WebKit. Only Chromium is configured today; adding the others changes owner-controlled CI (M2).
- **Manual:** desktop and mobile review. Physical devices are chosen at QA from what is available, and missing ones are recorded as gaps.
- **Screen reader:** manual VoiceOver with Safari on a Mac. Recorded as blocked if unavailable.
- **Accessibility target:** WCAG 2.2 AA.
- **Measurement:** lab only, using Lighthouse, Playwright, bundle analysis and simulated network throttling. No real-user monitoring, Speed Insights, traffic analytics, visitor events or telemetry scripts. Lab numbers are never presented as field results.

## Evidence

- UI changes need screenshots at 375 and 1440 px.
- Dynamic behavior also needs a trace or short recording, kept from passing runs too. The current Playwright config keeps a trace only on failure, so these runs must record one explicitly.
- The owner keeps sanitized evidence under `.factory/evidence/`, by default for 30 days. No agent writes to `.factory/`, and nothing is deleted automatically.
- Sanitized means no private or pending content and no contact details.
- A record names the date, commit, browser or device, steps, expected result, actual result and outcome: passed, failed or blocked.

## Journeys

The "Automated" lines name future suites. None of those files exists yet.

## Journey: Recruiter

- **Milestone:** M2; repeated with real chapters in M3 and M5.
- **Steps:** At 375 px and 1440 px, start at each of Home, About, Experience, Projects, Contact and inside a project chapter. Activate Projects once by click or tap, then by keyboard Enter. Repeat with JavaScript disabled.
- **Automated (Planned):** Playwright `e2e/navigation.spec.ts`. One activation reaches Projects from any section; the heading's box lies below the sticky bar; document width does not exceed the viewport; every anchor moves to its target without JavaScript; Projects is visible without opening a menu; the current section is marked (with JavaScript).
- **Manual (Planned):** Tab through the navigation and check visible focus; review at 200% zoom.
- **Evidence:** test report and screenshots at both widths showing focus and the unobscured heading.
- **Failure cases:** Projects needs a second activation or a hidden menu; focus is invisible; the sticky bar covers a heading; horizontal overflow; a dead anchor without JavaScript.

## Journey: Privacy

- **Milestone:** M3 when content lands; M2 checks preview protection; repeated against the approved-content build in M5, before production authorization, and again in M6.
- **Steps:** Put the synthetic sentinel `VLC-PENDING-SENTINEL-7f3a9c` in pending and non-allowlisted fields of a test fixture, including a whole withheld chapter with its own slug. Put a different synthetic marker in an approved field. Build with that fixture and search every output. In M5, add the same fixtures to the approved content in a local build that is never deployed, and repeat the search; a failed or missing M5 scan blocks the M6 approval request.
- **Automated (Planned):** Vitest `tests/projection.test.ts` for the allowlist; Playwright `e2e/privacy.spec.ts` for served output. The sentinel must be absent from:
  - HTML of every route and deep link
  - hydration data: inline scripts and server component payloads
  - client files: built static files and source maps
  - metadata: head tags, social images and their text, manifest, sitemap
  - downloads: every public file, including any résumé PDF
  - the chapter index, its count and its links
- **Positive control:** the approved marker must appear in the HTML, otherwise the fixture never reached the build and the run fails.
- **Manual (Planned):** read the diff for unapproved text; inspect images and PDF contents that text search cannot read.
- **Evidence:** list of outputs searched with a zero count for each, the positive control, and the refused unauthenticated preview request (M2).
- **Failure cases:** sentinel found anywhere; withheld slug opens something; index counts a withheld chapter; vacuous pass from a fixture that was not built; fixture reaching a deployed build.

## Journey: Reader

- **Milestone:** M3; Nori expressions in M4.
- **Steps:** At 1440 px scroll within a tall chapter and past its end. At 375 px use the index strip and scroll through stacked chapters. Scroll each chapter forward and backward; jump with the side index and with Home and End; resize across the narrow and wide layouts mid-chapter; reload partway down and use Back to restore position; repeat with reduced motion, without JavaScript and without `IntersectionObserver`.
- **Automated (Planned):** Playwright `e2e/reader.spec.ts`. The bubble matches the marker at the viewport position after reverse scrolling, fast jumps, resize and restored position; reduced motion changes text instantly with no character animation; without JavaScript or observer support all five beats show inline in order with stack, limitations and links; the index lists visible chapters only, numbered from 01, and marks the current one; each summary card has title, contribution, "More info" and any verified key result, and each chapter has its illustration slot, Nori slot and speech bubble. At 1440 px the left summary card stays in place while its chapter scrolls, then leaves with the chapter; a non-sticky card fails. At 375 px content stacks, every index link is reachable and navigates, the document does not overflow horizontally and scrolling passes every chapter.
- **Manual (Planned):** VoiceOver reads each beat once with no automatic announcements; natural scrolling feels unchanged on a touch device.
- **Evidence:** test report; Playwright trace of the passing run covering jumps, reverse scrolling, resize and restored position; screenshots at both widths, including the no-JavaScript view; recorded card positions or video of the sticky release; 375 px index navigation result.
- **Failure cases:** summary card not sticky or stuck past its chapter; unreachable index link or horizontal overflow at 375 px; stale beat after a jump; wheel counting or intercepted scroll; duplicated accessible text; `aria-live` on the bubble; viewport-height trap on a narrow screen; beats missing without JavaScript.

## Journey: Dialog

- **Milestone:** M3.
- **Steps:** From a chapter on `/?ref=test`, open "More info" by keyboard; Tab and Shift Tab through it; close by Escape and by button; reopen, then use Back and Forward, and refresh while open. Separately, open `/?project=slug&ref=test` in a fresh tab with no earlier history, refresh, then close by Escape and, in another fresh tab, by button. Try `/?project=unknown`, an unpublished slug and a repeated `project` parameter. Repeat on a narrow screen with long content.
- **Automated (Planned):** Playwright `e2e/dialog.spec.ts`. The dialog is labelled and shows the complete approved beats, stack, limitations and links; focus stays inside. Opened from a chapter: normal close returns focus to the trigger, Back closes it, Forward reopens it, refresh restores it and scroll position survives. Direct entry: refresh restores it, and closing stays in the page and focuses the chapter or Projects heading. In both, `ref=test` survives. Unknown or unpublished slugs open nothing and leave the page usable. Vitest rejects duplicate slugs in the data. Proposed for owner review: a repeated `project` parameter opens nothing. One approved fixture rendered inline and in the dialog gives the same shared fields.
- **Manual (Planned):** VoiceOver announces the dialog and its title; mobile scrolling works inside and is restored afterwards; inspect imports to confirm both views read one typed data source with no duplicated hardcoded content.
- **Evidence:** test report; trace or short recording of the passing run showing focus movement and return, Back, Forward, refresh and direct close; screenshots of the open dialog at both widths and the import review record.
- **Failure cases:** inline and dialog fields differ or come from separate copies; focus escapes or is lost; closing after direct entry navigates away from the page; Back or Forward fails to close or reopen a dialog opened from a chapter; other query parameters dropped; page stays scroll locked; duplicate slugs pass the build.

## Journey: Readiness

- **Milestone:** M4.
- **Steps:** Enter cold; enter with a warm cache; stall or fail each of the four tasks in turn and all together; deliver a late success; reload, restore and open a dialog in the same tab; separately deny `sessionStorage` access and reads, fail writes and fail the read-back, then reload repeatedly; disable JavaScript; enable reduced motion; throttle the network.
- **Automated (Planned):** Vitest `tests/loader.test.ts` with a fake clock: each task times out at second 4; 100% only after four genuine successes; timeout, failure, skip and elapsed time add nothing; duplicate and late callbacks are ignored; no minimum dwell; denied access or read, failed write and failed read-back each bypass the loader without throwing or reporting progress; cleanup on unmount leaves no timer or listener; two consumers of one shared source start one fetch and count one success; the `progressbar` has minimum 0, maximum 100 and a current value of 0, 25, 50, 75 or 100 that equals the successful tasks and the visible percentage at every step, staying below 100 after a failure; Nori's eye state stays sleepy at 0, 25, 50 and 75, including after any task fails or times out and after a late success, and opens only on four genuine successes. Bundle analysis and Playwright: GSAP is in a separate chunk that the initial scripts do not include, and is requested only once Nori mounts; a page rendered without Nori never requests it. Playwright `e2e/loader.spec.ts`: with each task stalled in turn and all together, browser timestamps measured from entry show each stalled task timing out at second 4 (proposed tolerance for owner review: never earlier, at most 100 ms later) and reveal finished by second 5 including the fade, so a timer that starts late fails even if reveal is on time; the fake clock alone does not prove this; timestamps stay in the test run and are never sent anywhere; a normal same-tab reload skips the loader; under each storage failure, on first load and repeated reloads, no overlay appears or blocks a click and anchors work; GSAP blocked does not delay readiness; no overlay without JavaScript; reduced motion has no fade or blink; with one task failed or hung after the other three succeed, Nori's eyes are still closed until the overlay is gone.
- **Manual (Planned):** VoiceOver hears a named progressbar without repeated announcements; no visible layout shift; a recording at both widths shows subtle gestures that never cover or block controls, and no character animation with reduced motion; inspect imports to confirm only the Nori module imports GSAP and every tween targets Nori.
- **Evidence:** bundle report, network log, import review record, fake-clock report, throttled Playwright trace of the passing run, browser timestamps from entry for each task timeout and for finished reveal, screenshots of loading, fallback and revealed states at both widths, motion recording with its outcome or a recorded gap, and captures of the eyes during partial progress, failure, timeout and genuine 100% (art approval Pending).
- **Failure cases:** eyes open before four genuine successes, including on failure or timeout; GSAP in the initial scripts, requested before Nori mounts, or used outside Nori; a shared source fetched or counted twice; progressbar value differing from the successes or the visible percentage; gesture over a control; character animation with reduced motion; overlay shown when the marker could not be stored; 100% with a failed or skipped task; reveal after second 5; waiting out a minimum time; loader replay; a storage error or late callback changes the page.

## Journey: Recovery

- **Milestone:** M4 for the loader; M2, M3 and M5 for the rest.
- **Steps:** Disable JavaScript; block the application bundle; make a script throw before and after the overlay appears; block fonts, images and GSAP; remove `IntersectionObserver`; open unknown routes and slugs.
- **Automated (Planned):** Playwright `e2e/recovery.spec.ts`. With broken JavaScript the CSS failsafe clears visibility and pointer blocking at second 6; a click at second 6 reaches Projects; the document scrolls and focus is not trapped; blocked assets still leave readable content; without JavaScript content is immediate.
- **Manual (Planned):** repeat one broken-script run in desktop and mobile Safari.
- **Evidence:** trace with timestamps and a screenshot after second 6.
- **Failure cases:** overlay visible or clickable after second 6; failsafe depending on JavaScript; blank page; scroll lock; broken image hides text.

## Journey: Art and facts

- **Milestone:** M5; art first appears in M4.
- **Steps:** Compare every shipped file and published claim with an Approved row in `ASSET_AND_FACT_CHECKLIST.md` or an approved content field. Check expressions and poses against the actual sheet.
- **Automated (Planned):** Vitest `tests/assets.test.ts`: each public asset has a fully resolved, Approved row; images declare dimensions and descriptions. Playwright `e2e/content.spec.ts`: on the approved-content build, every required element in the product contract trace is present.
- **Manual (Planned):** owner confirms authorship, permission, attribution, dates, results with their limits, and that Spark and Lesson are owner-written; check patch edges at each scale; compare the two ink candidates with contrast results; contact destinations and résumé are the approved public ones.
- **Evidence:** dated owner approval by reference ID, side-by-side comparison, contrast results. Never the private evidence itself.
- **Failure cases:** unapproved or AI-regenerated art; SVG redraw; match footage; unapproved metric; drafted Spark or Lesson; unchecked link.

## Journey: Release

- **Milestone:** M6; CI from M1 and previews from M2.
- **Steps:** Confirm CI passes on the release commit, branch protection requires it and deployment waits for it. Review the protected preview. On that preview, list the landmarks and the heading outline, walk the whole page and dialog by keyboard only, check contrast, and inspect SEO output (title, description, canonical URL, social metadata, robots and sitemap). Run Lighthouse several times with an empty cache and several times with a warm one, recording browser, device, network profile and command. Confirm the M5 privacy scan passed. Obtain the owner's written production approval. Deploy, then check the public URL and rehearse rollback.
- **Automated (Planned):** `npm run verify` in CI; Playwright smoke run against the preview; `npm audit`; bundle analysis; Lighthouse in the lab; a check that no analytics, monitoring or telemetry script or request is present.
- **Manual (Planned):** cross-browser and device pass; VoiceOver pass; one `main` landmark, labelled navigation and a single top-level heading with no skipped levels; every control reachable and operable by keyboard with visible focus and no trap outside the open dialog; SEO output matches approved content; owner opens each link; owner decides on removing noindex.
- **Evidence:** CI run link, branch protection confirmation, landmark and heading outline, keyboard review record, contrast results, SEO inspection record, each cold and warm lab run labelled as lab with its conditions, approval reference, post-deploy check.
- **Failure cases:** missing or duplicate `main` landmark, unlabelled navigation or broken heading order; control unreachable by keyboard, invisible focus or trap; missing, wrong or unapproved SEO metadata; a single run or only one cache state reported; missing or failed M5 privacy scan; deploy before CI passes; production without M6 approval; unprotected preview; visitor instrumentation; lab numbers described as field data; blocked VoiceOver pass recorded as passed.

## Product contract trace

The product contract is held outside this repository. Each requirement is paraphrased. The journey named in a check holds its full steps. All checks are planned.

| Requirement | Milestone | Planned check | Fails when | Evidence |
| --- | --- | --- | --- | --- |
| One page, natural scrolling, readable server-rendered content | M2, M3 | Recruiter and Recovery without JavaScript; Reader touch pass | Content missing without JavaScript or scroll intercepted | Test report, screenshots |
| One activation to Projects, sticky anchors, current section, focus, unobscured headings | M2 | Recruiter | Second activation, hidden focus or covered heading | Test report, screenshots at both widths |
| Home, About, Experience, Projects, Contact content, approved only | M5 | Art and facts against approved fields; Privacy | Unapproved text, date or photo ships | Approval reference IDs |
| Home has identity, a short value proposition, work and contact actions and a lightweight illustration | M5 | Art and facts content presence check | Any element missing or an action leads nowhere | Test report, screenshots |
| About has bio, education, values and genuine photos; Beyond the Screen is optional | M5 | Art and facts content presence check; owner review | A required element missing without a recorded gap | Test report, approval reference IDs |
| Experience is one readable timeline of both work and leadership, with contributions, scope and dates where approved | M5 | Art and facts content presence check; owner review | Work or leadership absent, or an entry unreadable | Test report, screenshots |
| Each chapter summary card has title, contribution, "More info" and any verified key result; each chapter has its illustration, Nori and speech bubble | M3, M4, M5 | Reader; Art and facts content presence check | An element missing from a published chapter | Test report, screenshots |
| Contact ends with a letter motif and offers the approved email, GitHub, LinkedIn and résumé destinations | M5 | Art and facts content presence check and link check | Motif or an approved destination missing | Test report, owner link record |
| Essentials visible to a reader skipping animation | M3 | Reader without JavaScript and with reduced motion | Essential field appears only through animation | Screenshots |
| Contact shows only checked public destinations | M5 | Art and facts link check | Unchecked or private destination | Owner link record |
| Sticky summary card on the left, narrow stacking, no viewport-height trap | M3 | Reader at 1440 and 375 px | Card not sticky, overflow or trapped scroll | Positions or video, screenshot |
| Key result shown only if verified | M5 | Art and facts; Privacy sentinel | Unverified metric shown | Approval reference ID |
| Chapter index, five beats, expression per beat | M3, M4 | Reader | Withheld chapter counted, wrong order or expression | Test report, screenshots |
| Dialog and deep links | M3 | Dialog, Privacy | Lost focus, broken history or leaked slug | Test report, screenshots |
| One typed data source for inline and dialog views | M3 | Dialog fixture comparison and import review | Fields differ or content duplicated | Test output, review record |
| Nori identity, WebP base, retouched patches, static fallback | M4, M5 | Art and facts comparison; Recovery with GSAP blocked | Sheet mismatch, visible seam or missing fallback | Side-by-side comparison |
| Lazy GSAP for Nori only, and cleanup | M4 | Readiness unit, browser, bundle and import checks | GSAP loads eagerly, is used outside Nori or gates readiness, or work survives unmount | Test and bundle reports, network log, import review |
| Subtle gestures clear of controls, none with reduced motion | M4 | Readiness manual motion review | Control covered or character moves under reduced motion | Recording, outcome or gap |
| First-entry readiness, deadlines, replay, progressbar | M4 | Readiness, Recovery | False 100%, eyes open early, double count, wrong progressbar value, late reveal or replay | Fake-clock report, trace, eye-state captures |
| Optimized responsive images with dimensions | M5 | Art and facts asset test; Release lab run | Missing dimensions or layout shift | Test and lab reports |
| Stack, no backend, CMS, authentication or chat, owner-approved dependencies | M1 to M6 | Owner diff review | Unapproved dependency or service | Review record |
| Design comments kept, causes fixed | M1 to M6 | Owner and reviewer diff review | Suppressed check or defended shortcut | Review record |
| Lab-only measurement | M6 | Release instrumentation check | Analytics or telemetry script or request | Request log, lab reports |
| Storybook look, type, palette, original layout, reference used for rhythm only | M2 to M5 | Gap: owner judgment, no automated check | Owner rejects the look | Owner review note |
| No 3D, game mechanics, transition portals or architecture playback | M3 to M5 | Gap: owner diff and visual review only | An excluded feature appears | Review record |

## Recorded gaps

- The journey blueprint is not in the repository; journeys here are derived from the product contract and task brief. Owner review confirms them.
- No pass threshold is set for Lighthouse or bundle size. Owner sets them before M5.
- Lighthouse, bundle analysis and any accessibility library are not installed; adding them needs owner approval.
- Physical devices and browser versions are unknown until QA.
- Branch protection is unconfirmed.
- Loader mechanism questions are open in `ANIMATION_SPEC.md`.
