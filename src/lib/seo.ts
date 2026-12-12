import { site } from "../data/site";
import type { Pack, Product } from "../data/types";
import { getPackItems } from "./catalog";
import { absoluteUrl, withBase } from "./format";

export interface BreadcrumbItem {
  name: string;
  path: string;
}

export function buildTitle(pageTitle?: string): string {
  if (!pageTitle) {
    return `Soins visage et cheveux en Tunisie | ${site.name}`;
  }
  return `${pageTitle} | ${site.name}`;
}

export function organizationJsonLd(
  baseSiteUrl: string,
): Record<string, unknown> {
  const sameAs = Object.values(site.social).filter((url) => url.length > 0);
  const org: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: site.name,
    url: absoluteUrl(baseSiteUrl, withBase("/")),
  };
  if (sameAs.length > 0) {
    org.sameAs = sameAs;
  }
  const tel = site.phone || (site.whatsapp ? `+${site.whatsapp}` : "");
  if (tel) {
    org.contactPoint = {
      "@type": "ContactPoint",
      telephone: tel,
      contactType: "customer service",
      areaServed: "TN",
      availableLanguage: ["fr", "ar"],
    };
  }
  return org;
}

export function webSiteJsonLd(baseSiteUrl: string): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: site.name,
    url: absoluteUrl(baseSiteUrl, withBase("/")),
    inLanguage: site.locale,
  };
}

export function productJsonLd(
  product: Product,
  imageUrls: string[],
  pageUrl: string,
): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: `${product.name} (${product.size})`,
    description: product.description,
    image: imageUrls,
    sku: product.slug,
    brand: {
      "@type": "Brand",
      name: site.name,
    },
    offers: {
      "@type": "Offer",
      url: pageUrl,
      priceCurrency: "TND",
      price: product.price.toFixed(2),
      availability: "https://schema.org/InStock",
      itemCondition: "https://schema.org/NewCondition",
    },
  };
}

export function packJsonLd(
  pack: Pack,
  imageUrls: string[],
  pageUrl: string,
  baseSiteUrl: string,
): Record<string, unknown> {
  const items = getPackItems(pack);
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: pack.name,
    description: pack.description,
    image: imageUrls,
    sku: pack.slug,
    brand: {
      "@type": "Brand",
      name: site.name,
    },
    isRelatedTo: items.map((item) => ({
      "@type": "Product",
      name: item.name,
      url: absoluteUrl(baseSiteUrl, withBase(`/produits/${item.slug}`)),
    })),
    offers: {
      "@type": "Offer",
      url: pageUrl,
      priceCurrency: "TND",
      price: pack.price.toFixed(2),
      availability: "https://schema.org/InStock",
      itemCondition: "https://schema.org/NewCondition",
    },
  };
}

export function itemListJsonLd(
  entries: { name: string; url: string }[],
): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: entries.map((entry, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: entry.name,
      url: entry.url,
    })),
  };
}

export function breadcrumbJsonLd(
  items: BreadcrumbItem[],
  baseSiteUrl: string,
): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: absoluteUrl(baseSiteUrl, withBase(item.path)),
    })),
  };
}
