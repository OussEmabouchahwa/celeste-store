import { products } from "../data/products";
import { packs } from "../data/packs";
import type { Category, Pack, Product } from "../data/types";

export interface CatalogItem {
  slug: string;
  kind: "product" | "pack";
  name: string;
  size: string;
  price: number;
  image: string;
}

const productMap = new Map<string, Product>(products.map((p) => [p.slug, p]));
const packMap = new Map<string, Pack>(packs.map((p) => [p.slug, p]));

export function getProducts(): readonly Product[] {
  return products;
}

export function getProduct(slug: string): Product | undefined {
  return productMap.get(slug);
}

export function byCategory(category: Category): Product[] {
  return products.filter((p) => p.category === category);
}

export function getPacks(): readonly Pack[] {
  return packs;
}

export function getPack(slug: string): Pack | undefined {
  return packMap.get(slug);
}

export function getPackItems(pack: Pack): Product[] {
  return pack.items
    .map((slug) => productMap.get(slug))
    .filter((p): p is Product => p !== undefined);
}

export function getPackOldPrice(pack: Pack): number {
  return getPackItems(pack).reduce((sum, item) => sum + item.price, 0);
}

export function getPackSavings(pack: Pack): number {
  return getPackOldPrice(pack) - pack.price;
}

export function getPackForProduct(productSlug: string): Pack | undefined {
  return packs.find((pack) => pack.items.includes(productSlug));
}

export function getRelatedProducts(product: Product, limit = 3): Product[] {
  const sameCategory = products.filter(
    (p) => p.category === product.category && p.slug !== product.slug,
  );
  const others = products.filter(
    (p) => p.category !== product.category && p.slug !== product.slug,
  );
  return [...sameCategory, ...others].slice(0, limit);
}

export function categoryLabel(category: Category): string {
  const labels: Record<Category, string> = {
    visage: "Visage",
    cheveux: "Cheveux",
    boucles: "Boucles",
  };
  return labels[category];
}

export function getItem(
  slug: string,
):
  | { kind: "product"; data: Product }
  | { kind: "pack"; data: Pack }
  | undefined {
  const product = productMap.get(slug);
  if (product) return { kind: "product", data: product };
  const pack = packMap.get(slug);
  if (pack) return { kind: "pack", data: pack };
  return undefined;
}
