# Design decisions (current)

## Guiding priorities
- **Accessibility over everything.** Prefer clear contrast, readable type sizes, visible focus/interaction states, and semantic landmarks over stylistic trends. When in doubt, choose the more accessible option.

## Audience and tone
- Target roles/audiences: technical, technical plus government (civic tech), or government/politics-related. The site should feel credible and appropriate across those contexts.
- Tone direction: think-tank/institutional clarity with a restrained, nonpartisan-leaning presentation (avoid cues that read as overtly partisan). Aim for neutral, plain, and useful language.
- Avoid “vibecoded” tells: no Inter, Instrument Serif, Geist, or monospace fonts; no em dashes in copy; no pill shapes; no borders everywhere; no complex line art; no micro text beneath UI components; no eyebrows.

## Theme and color
- Light theme only (paper-like). Base background `#F7F5F2`, primary text `#1C1B19`.
- Muted text: `#474541` (chosen to improve contrast over earlier lighter muted tones).
- Accent: muted burgundy `#722F37`, used sparingly for links, active navigation, and emphasis.
- Dividers/rules: minimized. Layout favors spacing; header/footer and list separators do not use heavy rule lines by default.

## Typography
- Sans (body, UI, nav, labels): **Public Sans** (with system fallbacks).
- Serif (wordmark, page titles, section headings in content): **Newsreader** (with serif fallbacks).
- Type sizing: avoid very small uppercase UI text; nav and contact labels use legible sizes (e.g. ~0.9rem) with moderate tracking. Body copy uses readable sizes (e.g. 1rem for lead text).

## Layout
- Content width: max container width set to **1040px** on desktop to better use large screens while keeping prose line length controlled (lead text constrained to a comfortable measure).
- Minimal chrome: simple header with site name and primary nav; footer is understated.
- Home: concise introduction plus contact links; primary navigation remains available in the header (repeated in-page link blocks were removed to reduce redundancy).

## Navigation and interaction
- Primary nav links in uppercase small caps styling is used sparingly; active state is indicated by accent color **and** an underline (not color alone).
- Links are generally underlined or clearly indicated on hover/focus where appropriate (especially text links and key navigation affordances) to avoid color-only signaling.
- Focus: visible focus outlines for keyboard users (accent-colored outline with offset).
- External links use safe `rel` attributes when opening in a new tab.

## Content structure (current)
- Routes/pages: Home, Projects, Open Source, Writing (plus Not Found). Projects and Open Source are top-level sections in navigation.
- Projects presented as a simple list (no decorative mark icons in the current iteration) with titles, descriptions, stack, and outward links.
- Open Source highlights curated contributions (e.g. grouped by repository) with links to PRs/work.

## Notes for future changes
- Any new components should preserve the accessibility baseline above (contrast, focus visibility, no reliance on color alone, readable font sizes).
- If adding new sections or patterns, prefer spacing and typography hierarchy over decorative borders or effects.
