import type { APIRoute } from "astro";
import { site } from "../data/site";
import { getPackOldPrice, getPacks, getProducts } from "../lib/catalog";
import { absoluteUrl, formatPrice, withBase } from "../lib/format";

export const GET: APIRoute = ({ site: astroSite }) => {
  const origin = (astroSite?.toString() || site.url).replace(/\/+$/, "");

  const productLines = getProducts().map((p) => {
    const url = absoluteUrl(origin, withBase(`/produits/${p.slug}`));
    return `- [${p.name} ${p.size}](${url}): ${p.points.join(", ")}. ${formatPrice(p.price)}.`;
  });

  const packLines = getPacks().map((pack) => {
    const url = absoluteUrl(origin, withBase(`/packs/${pack.slug}`));
    const old = getPackOldPrice(pack);
    return `- [${pack.name}](${url}): ${pack.short} ${formatPrice(pack.price)} au lieu de ${formatPrice(old)}.`;
  });

  const body = `# ${site.name}

> Marque tunisienne de soins visage et cheveux, fabriqués et vendus directement par la marque. Commande via WhatsApp, paiement à la livraison partout en Tunisie.

## Produits
${productLines.join("\n")}

## Packs
${packLines.join("\n")}

## Commander
- [Livraison et paiement](${absoluteUrl(origin, withBase("/livraison-paiement"))}): commande WhatsApp, paiement à la livraison.
- [À propos](${absoluteUrl(origin, withBase("/a-propos"))}): fabrication et vente directe par la marque.
- [Contact](${absoluteUrl(origin, withBase("/contact"))}): WhatsApp ${site.phone || "disponible sur le site"} et réseaux sociaux.
`;

  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
};
