# Design decisions (current)

## Guiding priorities
- **Accessibility over everything.** Prefer clear contrast, readable type sizes, visible focus/interaction states, and semantic landmarks over stylistic trends. When in doubt, choose the more accessible option.
- **Never rely on hover.** Text links look like links at rest so they remain discoverable on touch devices.

## Audience and tone
- Target roles/audiences: technical, technical plus government (civic tech), or government/politics-related. The site should feel credible and appropriate across those contexts.
- Tone direction: think-tank/institutional clarity with a restrained, nonpartisan-leaning presentation (avoid cues that read as overtly partisan). Aim for neutral, plain, and useful language.
- Avoid “vibecoded” tells: no Inter, Instrument Serif, Geist, or monospace fonts; no em dashes in copy; no pill shapes; no borders everywhere; no complex line art; no micro text beneath UI components; no eyebrows.

## Theme and color
- Light theme only (paper-like). Base background `#F7F5F2`, primary text `#1C1B19`.
- Muted text: `#474541` (chosen to improve contrast over earlier lighter muted tones).
- Accent: muted burgundy `#722F37`, used sparingly for links, active navigation, and emphasis.
- A 26px burgundy band runs along the bottom edge of the page as the site's visual signature.
- Dividers/rules: kept light (1px at 12% black). Header, footer, and project entries use subtle separators; layout leans on spacing first.

## Typography
- Sans (body, UI, nav, labels): **Public Sans** (400, 500; with system fallbacks).
- Serif (wordmark, page titles, section headings, project titles): **Newsreader** (400, 500; with serif fallbacks).
- Type sizing: avoid very small uppercase UI text; nav uses legible sizes (~0.9rem) with moderate tracking. Body copy uses readable sizes (1rem body, 1.125rem lead) and prose is capped at 60–65ch.
- Uppercase is reserved for the primary nav and uses `letter-spacing: 0.03em`. Contact links are sentence case so they read as links, not labels.

## Layout
- Content width: max container width set to **1040px** on desktop. The projects list is narrower (780px) so titles and their links stay grouped.
- Alignment is left-aligned at every viewport size, including on mobile. No centered layout switch.
- Minimal chrome: simple header with site name and primary nav; footer is understated.
- Home: concise introduction plus contact links, vertically centered; primary navigation remains available in the header.
- Projects: the first entry is marked `featured` in data and gets a slightly larger title and description. All other entries share equal weight.
- Mobile: header stacks and stays left-aligned. At ≤480px the nav lays out as a left-aligned two-column grid.

## Navigation and interaction
- Primary nav uses uppercase styling with `letter-spacing`; active state is indicated by accent color **and** an underline (not color alone). React Router supplies `aria-current="page"`.
- Writing is hidden from the nav until posts exist. The `/writing` route, page component, and route title remain in place; re-enable by restoring the commented NavLink in `src/components/Nav.jsx`.
- Every external link opens in a new tab through the shared `ExternalLink` component and gets a visible `↗` plus screen-reader-only "opens in new tab" text.
- Text links, contact links, project titles, and project links are underlined at rest; hover thickens the underline. Color is never the only link affordance.
- Focus: visible focus outlines for keyboard users (accent-colored outline with offset).
- Skip link: first focusable element targets `<main id="main-content">`.
- Route changes update `document.title` and move focus to `<main>` so assistive tech is notified.
- Motion: smooth scrolling only when `prefers-reduced-motion` is not reduce.

## Content structure (current)
- Routes/pages: Home, Projects, Open Source, Writing (hidden from nav, route kept for easy re-enable), plus Not Found.
- Projects presented as a simple list with a clickable title (links to live site, falling back to source), explicit GitHub/Live links beside the title, description, and stack. The featured project (`featured: true` in data) is the CA Tenant Rights RAG.
- Open Source highlights curated contributions grouped by repository. Notes add scope or impact and avoid restating the title.

## Notes for future changes
- Any new components should preserve the accessibility baseline above (contrast, focus visibility, skip link, route announcements, no reliance on color or hover alone, readable font sizes).
- If adding new sections or patterns, prefer spacing and typography hierarchy over decorative borders or effects.
- Content lives only in `src/data/*.js`; `content/*.yaml` was removed as unused. Keep a single source of truth.
