# Design system

## Principles

Design intent from the product spec; it approves no asset.

- Warm, refined 2D storybook: curated scrapbook details, restrained paper texture, margin notes, real photography and space.
- Original art and layout.
- Content first: text and Projects are readable before any art or motion.
- Editorial and calm: hierarchy comes from type and space.
- Progressive enhancement: the page works without JavaScript.
- Motion is optional and never carries meaning alone.
- Reversible until approved: open choices stay in tokens, not scattered in components.

## Type

| Role | Family class |
| --- | --- |
| Headings | Editorial serif |
| Body | Sans |
| Metadata | Mono |

Specific typefaces are **Pending** — evidence needed: owner choice and font license.

## Color

Shared palette: cream, sage, dusty blue and tan. Exact values are **Pending** — evidence needed: owner-approved swatches. The shell's current colors are placeholders.

Ink candidates, both **Pending** and reversible:

| Candidate | Status |
| --- | --- |
| Charcoal | Pending |
| Brown with rust | Pending |

Evidence needed: a side-by-side comparison using the same layout, actual artwork and shared palette at both widths, with contrast results, and the owner's choice. Define ink as one token set so switching changes no component.

Target contrast for either candidate: WCAG 2.2 AA.

## Responsive rules

- Design from 375px up; verify at 375px and 1440px.
- No horizontal scrolling and no content available only on hover or wide screens.
- Projects stays directly reachable at every width, exposed in the sticky navigation on compact screens.
- Reserve space for the sticky bar so headings stay visible.
- Narrow screens stack project chapters, turn the side index into a reachable strip and avoid viewport-height traps.

## Focus and input rules

- Every interactive element is reachable and usable by keyboard.
- Focus is always visible. Never remove an outline without an equal replacement.
- Focus order follows document order. Trap focus only inside an open, labelled dialog; closing it returns focus to its trigger, or to the chapter or Projects heading after direct entry.
- Use native links and buttons. Navigation anchors show the current section.
- Respect `prefers-reduced-motion`: update text instantly, disable character animation, and skip fades and blinking.
