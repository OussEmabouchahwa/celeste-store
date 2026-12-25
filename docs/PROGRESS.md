# Progress

Tick tasks in order. After each task add one line to the Log. Any agent can continue from here.

## Phase 1 — Foundation
- [x] Create the Astro project in this folder (TypeScript strict, static), add Prettier + prettier-plugin-astro + ESLint, scripts `dev`, `build`, `preview`, `check`.
- [x] Add `@astrojs/sitemap`, set `site` from `src/data/site.ts`.
- [x] Self-host fonts with @fontsource (`Outfit` 500/600 for headlines/wordmark, `Inter` 400/500/600/700 for body clarity).
- [x] `src/styles/tokens.css` + `base.css` from docs/DESIGN.md.
- [x] `src/data/` (types, products, packs, site, governorates) from docs/PROJECT.md and `seed/site.example.ts`.
- [x] Move `assets/images/` into `src/assets/images/` and use them through astro:assets.

## Phase 2 — Layout and shared UI
- [x] `Seo.astro` + `src/lib/seo.ts` (meta, OG, canonical, Organization + WebSite JSON-LD).
- [x] `BaseLayout.astro`, `TopStrip`, `Header` (nav + cart button + WhatsApp on desktop), `Footer` with `SocialLinks` and contact.
- [x] `Leaf.astro` SVG sprite and `Drop.astro`.

## Phase 3 — Cart and WhatsApp order
- [x] `cart-store.ts`, `whatsapp.ts`, `order-form.ts`, `toast.ts` (pure logic first, then DOM).
- [x] `CartDrawer`, focus trap, Escape, saved form draft.
- [ ] Manual test of the full order flow in a live browser (see ARCHITECTURE.md quality gates).

## Phase 4 — Pages
- [x] Home: Hero + Orbit (3D) + arch photo, product grid preview, packs, HowToOrder + WhatsAppPreview, SocialSection.
- [x] `/produits` with filters, `/produits/[slug]` with gallery, info, usage steps, related, Product + Breadcrumb JSON-LD.
- [x] `/packs` and `/packs/[slug]`.
- [x] `/contact`, `/a-propos`, `/livraison-paiement`, `/mentions-legales`, `404`.

## Phase 5 — SEO, AI, performance
- [x] `robots.txt.ts`, `llms.txt.ts`, sitemap check, OG images (1200×630) for home, products, packs.
- [ ] Lighthouse mobile ≥ 95 ×4 on home + one product page; fix issues.
- [ ] Rich Results Test on one product and one pack page.
- [ ] Test on a small Android screen (320–360 px) and iPhone Safari.

## Phase 6 — Launch
- [ ] Fill remaining owner data (`email`, `city`, `address`, `hours`, `deliveryFee`, SVG `logo`).
- [x] Deploy with the GitHub Pages workflow and connect the domain (`celeste-pro.tn`, registered at OVHcloud).
- [ ] Submit `https://celeste-pro.tn/sitemap-index.xml` in Search Console.

## Questions for the owner
- Email, city/address, opening hours (if any).
- Delivery fee and delivery time; return / exchange policy.
- Real logo (SVG).
- Shampooing Curly: owner confirmed 300 ml, label photo still reads 360 ml. Gel: site says "tous types de peau", label says "peau mixte à grasse".
- Proof for "hypoallergénique" before using it.

## Log
- 2026-12-12 · Claude (chat) · Kit created: rules, docs, product data, images, working prototype in `reference/prototype/`. Next: Phase 1.
- 2026-12-12 · Antigravity · Phase 1–4 + Phase 5.1 built: Astro 5 static store, Outfit + Inter self-hosted fonts (switched body text from Figtree to Inter with higher muted contrast per owner feedback), owner WhatsApp/socials from updated prototype in `src/data/site.ts`, 18 static pages + `robots.txt` + `llms.txt` + 1200x630 OG PNGs + Product/Pack/ItemList/Breadcrumb JSON-LD + GitHub Pages deploy workflow. Next: live browser Lighthouse/device checks and GitHub push.
- 2026-12-12 · Claude Code · Review fixes: stale "Commande prête" view after a new add, "Ajouté" label stuck on double click, orbit stuck after touch scroll, cart focus trap after re-render, JSON-LD URLs missing the base path. Cart + WhatsApp link checked in a browser. Next: GitHub Pages must be enabled (Settings > Pages > GitHub Actions); Astro 5 has audit advisories, plan the major upgrade.
- 2026-12-12 · Claude Code · Responsive pass (12 pages, 320–1920 px): header no longer squeezed on phones, menu button up to 1080 px, 2-column product grid on phones, pack cards relaid for 801–1180 px, usable cart on landscape phones, 44 px touch targets. Site live on GitHub Pages. Next: real-device check, Lighthouse.
- 2026-12-12 · Claude Code · Hero portrait recentred on the face (object-position 33%). Next: real-device check, Lighthouse.
- 2026-12-12 · Claude Code · Owner price change: Crème Hydratante Visage 27 → 23 DT (data, docs, OG image). Pack Soin Visage stays 45 DT, savings now 5 DT.
- 2026-12-12 · Claude Code · Owner price change: Shampooing Curly 17 → 20 DT, Spray Curly 19 → 18 DT (data, docs, OG images; home OG now "Dès 18 DT"). Pack Boucles stays 49 DT, savings now 13 DT (−21 %).
- 2026-12-12 · Claude Code · Owner confirmed Crème Hydratante Visage is 50 ml (a 60 ml change was published briefly and reverted). The label in the product photo still reads 60 ml.
- 2026-12-15 · Claude Code · Owner changes: gel "tous types de peau", Shampooing Curly 300 ml, cart "Retirer" is a red button.
- 2026-12-20 · Claude Code · Owner changes: Crème Hydratante Visage and Pack Soin Visage now "tous types de peau" (data, à-propos, PROJECT.md); Pack Boucles 49 → 45 DT (data, docs, OG image); the 3 lifestyle photos replaced by crops of the owner's new curly-haired model sheet (upscaled from ~180 px wide cells, soft on the wide pack card: a full-resolution photo is needed). Not committed or pushed, at the owner's request.
- 2026-12-20 · Claude Code · Owner feedback: Duo Cheveux gets a lifestyle photo (femme-duo); wide pack cards show the portrait on the side (container query, pack-card-wide.css) instead of a blurry full-bleed crop; pack product thumbnails larger; hero portrait recentred. Canva 4x upscale needs a paid plan, so crops are still Lanczos-enlarged. celeste-pro.tn does not resolve yet (NXDOMAIN): do not push the uncommitted deploy.yml/site.ts/CNAME domain switch until the domain is registered and its DNS points to GitHub Pages. Nothing committed or pushed.
- 2026-12-22 · Claude Code · Lifestyle photos replaced by the owner's 4 full-size images (928×1152: hero, 3 packs), alt texts updated, smaller thumbnails on phone pack cards. The small print on the bottles in these generated photos is garbled: ask the owner for real product shots. Domain switch (deploy.yml, site.ts url, public/CNAME) still local only, waiting for the .tn registration.
- 2026-12-25 · Claude (chat) · Domain switch published: celeste-pro.tn was registered on 25 Dec, so deploy.yml now builds for `https://celeste-pro.tn` with base `/`, `site.url` updated, `public/CNAME` added. DNS at OVHcloud: 4 A records and `www` CNAME to GitHub Pages were already there; the AAAA record still pointed to OVH's free hosting (it would have blocked the HTTPS certificate) and now points to GitHub Pages. The custom domain itself is set in Settings > Pages (with an Actions deploy GitHub ignores the CNAME file). Do not follow OVH's email asking for A 188.165.53.185: that is for OVH hosting, not used here. Next: check "Enforce HTTPS" is ticked in Settings > Pages, submit the sitemap in Search Console.
