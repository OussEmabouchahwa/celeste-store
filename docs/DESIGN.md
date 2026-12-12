# Design

Match `reference/prototype/index.html` (open it in a browser). This file explains the decisions so they survive the rebuild.

## Tokens

| token | value | use |
|---|---|---|
| --navy | #0F2A4D | text, dark sections, primary buttons |
| --deep | #0A1D38 | hero edge, top strip, footer |
| --porc | #F3F7F9 | light section and card backgrounds |
| --line | #DCE5EB | borders, dividers |
| --turq | #5CC6C1 | main action (add to cart, CTA on dark) |
| --turq-ink | #167E7A | turquoise text on white (contrast safe) |
| --gold | #C9A24B | small touches only: savings, arch outline, one hero number |
| --muted | #51667F | secondary text on white |
| leaf greens | #8FD3A3 → #3A9A62 → #1D6340 | SVG leaves only |

## Type

- Headlines: **Outfit** 600 (same as the wordmark; the owner found Bodoni Moda hard to read), line-height 1.1. h1 clamp(40px, 5.4vw, 68px), h2 clamp(32px, 4.4vw, 48px).
- Body, buttons, forms: **Figtree** 400/500/600/700, 16 px, line-height 1.55, lines under 70 characters.
- Wordmark: **Outfit** 600, lowercase "céleste".
- Sentence case everywhere. No all-caps labels except the "PROFESSIONAL" line of the wordmark.

## Signature elements

1. **Hero 3D orbit** (home): the 7 product cutouts orbit on an ellipse over a glowing floor; front item large and bright, back items small and dim; drag/swipe, arrow buttons, left/right keys; one gentle step every ~3.4 s, paused on hover, on interaction (resumes after 9 s) and when the tab is hidden; off with reduced motion. Behind them an **arched photo** (`lifestyle/femme-cheveux.webp`) with a thin gold outline. Caption pill under the floor: name, size, price, "Ajouter au panier".
2. **Nature**: SVG leaf sprigs (one `<symbol>` sprite in `Leaf.astro`) at section edges and behind product cutouts; small glass water droplets near products. Decoration must never cover text (check mobile).
3. **Photo packs**: Pack Soin Visage = large photo card, Pack Boucles = photo card, Duo Cheveux = 3D product scene. Dark gradient behind text on photos so white text stays readable.
4. **WhatsApp preview** in "Commander en une minute": a tilted phone showing a sample order message.

## Motion

- Only user-driven motion besides the orbit: card tilt on pointer move (desktop), drawer slide, toast, cart badge bump.
- No scroll-reveal animations on every section.
- Everything off under `prefers-reduced-motion: reduce`.

## Layout

- Max content width 1240 px, gutters 24 px (16 px under 400 px).
- Product grid: `repeat(auto-fill, minmax(250px, 1fr))`; the 8th slot is a navy "Moins cher en pack" card.
- Cart: right drawer (full width on mobile), lines with − / + and Retirer, form under the lines, sticky footer with total and green WhatsApp button (#1FA855).
