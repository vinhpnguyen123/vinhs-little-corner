# Animation spec

Design intent. Nothing here is implemented or tested yet. Every check is **Planned** and is listed in `QA_AND_ACCESSIBILITY.md`.

## Principles

- The page is readable before any art or motion, and without them.
- Motion is optional and never carries meaning alone.
- Scrolling is never intercepted and wheel gestures are never counted.
- No animation or overlay can keep the page hidden or unclickable past its deadline.

## First entry

A small Sleepy Nori, a readable percentage and a thin progress bar appear only when needed. Nori's eyes open only on a genuine 100%. The art is Pending; see `ASSET_AND_FACT_CHECKLIST.md`.

**Entry** is the single start time shared by every task and deadline below.

### Readiness tasks

The four tasks run concurrently. Each starts at entry and times out 4 seconds after it starts.

| Task | Succeeds only when | Times out |
| --- | --- | --- |
| Critical fonts | The fonts needed for the first view report loaded | 4 seconds after entry |
| Decoded hero image | The hero image has loaded and decoded | 4 seconds after entry |
| Initial Nori art | The first Nori image has loaded and decoded | 4 seconds after entry |
| Hydration | The client application has hydrated | 4 seconds after entry |

Never readiness gates: GSAP, analytics, project media, below-fold assets.

### Deadlines

| Deadline | What must be true | Owned by |
| --- | --- | --- |
| Second 4 | Every task has succeeded, failed or timed out | Loader timers |
| Second 5 | Normal reveal, including any fade, has finished | Loader |
| Second 6 | The overlay is invisible and blocks no pointer, even if JavaScript broke | CSS alone |

All three are measured from entry. The second 6 failsafe is independent: it uses no script, timer callback, class change or network asset.

### Progress and reveal

- The percentage is the number of genuinely successful tasks out of four.
- 100% requires four genuine successes. Timeouts, failures, skipped requests and elapsed time never count.
- A successful task counts once, including a cache hit. Shared fetches are deduplicated. Duplicate callbacks are ignored.
- A task is settled by its first outcome. Late callbacks, including a success after timeout, are ignored.
- Any failure or timeout reveals the usable fallback content, with the percentage left below 100%.
- There is no minimum dwell. Four successes reveal at once.
- No document scroll lock and no focus trap. Nothing in the overlay takes focus.
- No layout shift on reveal.

### Replay

The loader is not replayed within a tab session, including reload, restored navigation and dialog use. It is optional and content is usable by default, so it shows only after the tab marker is safely stored:

1. Access `sessionStorage` and read the tab marker, guarding both.
2. If the marker is present, skip the loader.
3. If it is absent, write it, read it back, and only then show the loader.
4. If access, read, write or read-back fails, bypass the loader at once. Content stays visible and interactive.

A bypass shows no percentage and records no success. Because an unstored marker never shows the loader, blocked storage cannot cause a replay on reload. A failed write is not treated as persisted state.

### Accessibility

- One named `progressbar` with minimum, maximum and current value.
- No excessive announcements: no `aria-live` region repeating each step.
- Reduced motion skips the fade and the blink. State changes are instant.

### Without JavaScript

Server-rendered content is visible by default and shows immediately. No overlay is visible and nothing waits for a deadline.

## Project chapter motion

- The current beat comes from ordered markers observed with `IntersectionObserver` and resolved by viewport position, never from gesture counts.
- Speech bubble text is real DOM text without `aria-live` and is not duplicated for assistive technology.
- Reduced motion updates the text instantly and disables character animation.
- Without JavaScript or observer support, all approved beats show inline.

## Nori

- GSAP is loaded lazily, animates Nori only and is never a readiness gate. If it fails to load, the static art stays.
- Gestures are subtle and stay clear of controls.
- On unmount, cleanup kills GSAP tweens and timelines, clears timers, disconnects observers and removes listeners. The loader does the same; a callback after unmount changes nothing.
- Reduced motion, including a change while the page is open, stops blinking and gestures.

Art rules for poses and patches are in `MASCOT_SPEC.md`.

## Open for owner review

Each needs a decision before the loader is built (M4). Recommendations are not approvals.

| Question | Recommendation | Trade-off |
| --- | --- | --- |
| What exactly is entry? A CSS delay cannot count from navigation start. | The moment the document first styles the overlay; scripts read the same origin. | Slow HTML delivery is outside the 6 seconds. |
| What runs the 4 and 5 second timers if hydration never happens? | A small inline script, with CSS as the backstop. | Adds an inline script to any future content security policy. |
| How does the overlay stay absent without JavaScript and for later views in a tab? | The same inline script turns it on only for a first entry. | A blocked script means no loader at all. |
| Does a busy main thread count against the deadlines? | Yes. CSS covers the second 6 bound; lab throttling checks the second 5 bound. | Second 5 cannot be guaranteed by script on a stalled thread. |
