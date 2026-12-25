# Project facts

Single source of truth for business content. Copy these values into `src/data/`. Anything marked `TODO(owner)` must stay visibly unset until the owner answers.

## Brand

- Name: **Céleste Professional** (wordmark "céleste" + "PROFESSIONAL" underneath).
- Owner / maker: Nacer. Marketing and site: Oussema Bouchahwa.
- Positioning: professional face and hair care, **made and sold directly by the brand** (no middleman). Main promise: trust and transparency in a market with counterfeits.
- Audience: women 20–34 in Tunisia (also men for the styling cream).
- Payment: cash on delivery. Delivery: all of Tunisia. Ordering: WhatsApp.
- Delivery fee: `TODO(owner)`. Show "Frais de livraison confirmés sur WhatsApp" until set.
- Real logo file: `TODO(owner)` (SVG or transparent PNG). Until then, render the wordmark in text (Outfit 600).

## Products

Prices are proposals agreed with the owner; keep them in data so they are easy to change. Images are in `assets/images/products/` (transparent WebP cutouts).

| slug | name | category | size | price (TND) | short description | allowed points |
|---|---|---|---|---|---|---|
| gel-nettoyant | Gel Nettoyant Visage | visage | 200 ml | 27 | Purifie et matifie tous les types de peau, en douceur. | pH physiologique 5,5 · À l'acide lactique · Sans sulfate ni paraben |
| creme-hydratante | Crème Hydratante Visage | visage | 50 ml | 23 | Hydrate et nourrit tous types de peau au quotidien. | Vitamines E et B3 · Riche en glycérine · Pour tous types de peau |
| serum-lissant | Sérum Lissant | cheveux | 60 ml | 22 | Lisse, fait briller et protège la fibre de la chaleur. | À la vitamine E · Protection thermique · Tous types de cheveux · Sans rinçage |
| creme-coiffante | Crème Coiffante | cheveux | 150 ml | 22 | Coiffe avec une tenue naturelle et calme les frisottis. | Tenue naturelle · Anti-frisottis · Souplesse et brillance |
| shampooing-curly | Shampooing Curly | boucles | 300 ml | 20 | Nettoie en douceur, hydrate et facilite le démêlage. | Redessine les boucles · Démêlage facilité · Sans sulfate ni paraben |
| spray-curly | Spray Curly | boucles | 200 ml | 18 | Réveille et sublime la forme naturelle des boucles entre deux lavages. | Soin sans rinçage · Ravive les boucles · Sans sulfate ni paraben |
| creme-boucle | Crème Bouclante | boucles | 200 ml | 24 | Définit et maintient les boucles, à l'huile de ricin. | À l'huile de ricin · Définit les boucles · Maintient la forme |

Coming soon (show as "Bientôt", not buyable): Mousse Nettoyante Visage, will join the face pack.

## Packs

| slug | name | items | price (TND) | photo |
|---|---|---|---|---|
| pack-soin-visage | Pack Soin Visage | gel-nettoyant + creme-hydratante | 45 | lifestyle/femme-creme.webp |
| duo-cheveux | Duo Cheveux | serum-lissant + creme-coiffante | 39 | none (3D product scene) |
| pack-boucles | Pack Boucles | shampooing-curly + spray-curly + creme-boucle | 45 | lifestyle/femme-boucles.webp |

Old price = sum of item prices, computed in code, never typed by hand.

## Claims rules

- Allowed: only the points in the tables above.
- Forbidden: "hypoallergénique" (no proof yet), "sans silicone" on the sérum (label lists cyclopentasiloxane and dimethiconol), any medical claim, "n°1", "meilleur", fake reviews or star ratings.
- Known label issues for the owner: sérum label says "0% silicone" but lists silicones; shampooing label says 360 ml and 6.8 fl oz (owner confirmed 300 ml); gel label says "peau mixte à grasse" (owner wants "tous types de peau").

## Contact and social (`TODO(owner)` values stay empty, components hide them)

- WhatsApp: 21628472801
- Phone: +216 28 472 801
- Email: `TODO(owner)`
- Instagram: https://www.instagram.com/celeste.professional/
- Facebook: https://www.facebook.com/profile.php?id=61597368543668
- TikTok: https://www.tiktok.com/@cleste.profession
- City / address (optional), opening hours (optional): `TODO(owner)`
- Domain (for canonical, sitemap, Open Graph): `https://celeste-pro.tn` (registered at OVHcloud on 2026-12-25, renewal due 2027-12-25).

## Order message (WhatsApp)

```
Bonjour Céleste Professional, je souhaite commander :

• 1 × Pack Boucles (3 produits) = 45 DT
• 1 × Gel Nettoyant Visage (200 ml) = 27 DT

Total produits : 76 DT
Paiement à la livraison

Nom : …
Téléphone : …
Gouvernorat : …
Adresse : …
```

Form fields: Nom et prénom, Téléphone (8 digits starting 2–9, optional +216), Gouvernorat (select of the 24), Adresse. If the WhatsApp number is empty, open `https://wa.me/?text=…` so the customer picks the contact.
