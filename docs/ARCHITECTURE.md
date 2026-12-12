# Architecture

Static Astro site. Every page is pre-rendered HTML. JavaScript is only shipped for: cart + drawer (all pages), 3D orbit (home), card tilt (product grids, desktop only), quick filters (products page).

## Folder tree (target)

```
src/
  data/
    products.ts        # Product[] — from docs/PROJECT.md
    packs.ts           # Pack[] — items by slug, oldPrice computed
    site.ts            # name, url, whatsapp, phone, email, socials, address
    governorates.ts    # the 24 governorates
    types.ts           # Product, Pack, CartLine, SiteConfig
  lib/
    format.ts          # formatPrice(27) -> "27 DT"
    catalog.ts         # getProduct, getPack, getItem(slug), byCategory
    seo.ts             # buildTitle, productJsonLd, packJsonLd, orgJsonLd, breadcrumbJsonLd
  scripts/             # client-side modules (each < 150 lines)
    cart-store.ts      # state + localStorage + 'cart:change' event
    cart-drawer.ts     # open/close, focus trap, render lines
    order-form.ts      # validation + saved draft
    whatsapp.ts        # buildMessage(cart, form), buildUrl(number, text)
    orbit.ts           # 3D carousel math + drag + autoplay
    tilt.ts            # pointer tilt for cards (hover devices only)
    toast.ts
  components/
    layout/   Header.astro, Footer.astro, TopStrip.astro, Seo.astro, SocialLinks.astro
    ui/       Button.astro, Price.astro, Leaf.astro (SVG sprite), Drop.astro
    product/  ProductCard.astro, ProductGrid.astro, ProductGallery.astro, ProductInfo.astro, AddToCart.astro
    pack/     PackCard.astro, PackGrid.astro
    home/     Hero.astro, Orbit.astro, HowToOrder.astro, WhatsAppPreview.astro
    cart/     CartDrawer.astro, CartLine.astro, OrderForm.astro
    contact/  ContactCard.astro, ContactList.astro
  layouts/
    BaseLayout.astro   # html shell, fonts, tokens, Seo, Header, Footer, CartDrawer
  pages/
    index.astro
    produits/index.astro           # all products + filters (visage / cheveux / boucles)
    produits/[slug].astro          # one page per product (getStaticPaths)
    packs/index.astro
    packs/[slug].astro             # one page per pack
    contact.astro                  # WhatsApp, phone, email, socials (from site.ts)
    a-propos.astro                 # brand story: made by the brand
    livraison-paiement.astro       # how ordering, delivery and payment work
    mentions-legales.astro         # TODO(owner) legal text placeholders
    404.astro
    llms.txt.ts                    # generated from data (see SEO.md)
    robots.txt.ts                  # generated, points to sitemap
  styles/
    tokens.css   # colors, type scale, spacing, radius, shadows
    base.css     # reset, body, headings, focus, reduced motion
public/
  favicon.svg, og/ (social share images 1200x630)
assets/images/   # source images (optimised by astro:assets)
```

## Data flow

1. Pages import from `src/data/` through `src/lib/catalog.ts` only.
2. `AddToCart.astro` renders a `<button data-add="slug">`. No inline handlers.
3. `cart-store.ts` listens for clicks on `[data-add]`, updates state, saves to `localStorage` key `celeste-cart-v1` (wrapped in try/catch), dispatches `cart:change`.
4. `cart-drawer.ts` re-renders the drawer on `cart:change`. The cart needs product names and prices on the client: pass a small JSON catalog (`slug, name, size, price, image`) once in `BaseLayout` via `<script type="application/json" id="catalog">`.
5. `order-form.ts` validates; `whatsapp.ts` builds the text; the submit button is an `<a target="_blank">` whose `href` is the wa.me URL (works without popups).
6. After sending: show "Commande prête", buttons "Rouvrir WhatsApp", "J'ai envoyé ma commande" (clears cart), "Modifier la commande".

## Client script loading

- Use Astro `<script>` tags inside the component that needs them (bundled, deduped, deferred).
- `orbit.ts` only imported by `Orbit.astro` (home). `tilt.ts` checks `matchMedia('(hover:hover) and (pointer:fine)')` first.
- No script runs before first paint. The hero text and first product image must render without JS.

## Contact and social

- `site.ts` holds all links. `SocialLinks.astro` renders icons for non-empty values only (Instagram, Facebook, TikTok, WhatsApp).
- Shown in: Footer (all pages), Contact page, Header on desktop (WhatsApp button).
- Contact page also outputs `Organization` + `ContactPoint` JSON-LD from the same data.

## Quality gates (each phase)

- `npm run build` clean, `npm run check` clean.
- Lighthouse mobile ≥ 95 ×4 on home and one product page.
- Manual test: add 2 products + 1 pack, change quantities, submit with errors, submit valid, check the WhatsApp text.
- No file > 200 lines: `find src -name "*.*" | xargs wc -l | sort -n | tail`.
