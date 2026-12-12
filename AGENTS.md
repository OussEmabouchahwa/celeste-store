# Céleste Professional — online store

Rules for every AI agent working in this repo (Antigravity, Claude Code, Cursor). Read this file first, then `docs/PROGRESS.md` to see where the last agent stopped.

## What we are building

A fast, premium, multi-page online store for **Céleste Professional**, a Tunisian brand that makes its own face and hair care products. Customers browse, add to a cart, fill a 4-field form, and the order is sent as a pre-filled **WhatsApp message**. No backend, no online payment: payment is cash on delivery.

- Market: Tunisia. Main audience: women 20–34. Site language: French (`lang="fr-TN"`).
- The working design prototype is `reference/prototype/index.html`. Keep its look, its 3D product orbit, its cart drawer and its WhatsApp flow. Rebuild it properly; do not copy it as one big file.
- Business facts, products, prices and claims: `docs/PROJECT.md`. Architecture: `docs/ARCHITECTURE.md`. Design: `docs/DESIGN.md`. SEO and AI discoverability: `docs/SEO.md`.

## Stack (decided, do not change without writing why in PROGRESS.md)

- **Astro** (latest stable, `npm create astro@latest`), static output (`output: 'static'`). TypeScript strict.
- No UI framework (no React/Vue). Interactivity = small vanilla TypeScript modules loaded only on the pages that need them.
- Styling: plain CSS. Global tokens in `src/styles/tokens.css`, component styles scoped inside each `.astro` file. No Tailwind, no CSS-in-JS.
- Images: `astro:assets` (`<Image>` / `<Picture>`), AVIF + WebP, explicit width/height, `loading="lazy"` except the hero image.
- Fonts: self-hosted with `@fontsource` (Outfit, Figtree), `font-display: swap`, only the weights used.
- Integrations allowed: `@astrojs/sitemap`. Anything else needs a reason in PROGRESS.md.
- Deploy target: static hosting (Netlify, Vercel or Cloudflare Pages).

## Hard rules

1. **No file over 200 lines.** Aim for under 150. If a file grows, split it into components or modules.
2. **One responsibility per file.** A component renders one thing; a module does one job (cart state, WhatsApp message, orbit math...).
3. **All business data lives in `src/data/`** (`products.ts`, `packs.ts`, `site.ts`). Never hard-code a price, a product name, a phone number or a social link inside a component.
4. **Contact and social links come from `src/data/site.ts`.** If a value is empty, the component hides that link. Never invent a phone number, email, address or social URL.
5. **Performance budget** (mobile, 4G, mid-range Android): LCP < 2.0 s, CLS < 0.05, INP < 200 ms, JS on the home page < 30 KB gzip, Lighthouse ≥ 95 in all four categories. Check after each phase.
6. **Works on any device**: mobile first, from 320 px wide. Touch targets ≥ 44 px, inputs 16 px font, visible keyboard focus, `prefers-reduced-motion` turns all animation off.
7. **SEO on every page**: unique `<title>` and meta description, canonical, Open Graph + Twitter tags, one `<h1>`, JSON-LD where `docs/SEO.md` says. Use the shared `<Seo>` component, never write meta tags by hand.
8. **Accessibility**: semantic HTML, alt text on every image, labels on every input, color contrast AA, the cart drawer traps focus and closes with Escape.
9. **Honest content**: no fake reviews, ratings, testimonials or certifications. Do not write "hypoallergénique" or "sans silicone" for the sérum (it contains silicones). Only use claims listed in `docs/PROJECT.md`.
10. **No secrets, no tracking scripts** unless the owner asks. No external CDN for scripts or fonts.

## Code style

- TypeScript strict, no `any`. Small pure functions. Names in English, UI text in French.
- Components: `PascalCase.astro`. Modules: `camelCase.ts`. Folders: `kebab-case`.
- Each component starts with a short comment saying what it renders and which props it takes.
- Format with Prettier (+ `prettier-plugin-astro`), lint with ESLint. Run `npm run check` (astro check + lint) before finishing a task.
- No dead code, no commented-out blocks, no console.log left behind.

## How to work

1. Read `docs/PROGRESS.md`, pick the first unchecked task, do it completely.
2. Run `npm run build` and `npm run check`. Fix every error and warning.
3. Tick the task in `docs/PROGRESS.md` and add one line to its **Log** (date, agent, what changed, what is next).
4. Commit with a clear message (`feat: product page JSON-LD`, `fix: cart focus trap`).
5. If you must stop (limit reached, blocked), write in the Log exactly where you stopped and what the next agent should do. The next agent may be a different tool.

## When unsure

- A business decision (price, policy, delivery fee, claim): do not guess. Put `TODO(owner):` in the data file and list it under **Questions for the owner** in PROGRESS.md.
- A technical decision: choose the simplest option that respects the rules above and write one line explaining it in the Log.
