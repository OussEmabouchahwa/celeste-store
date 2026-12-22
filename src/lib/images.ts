import type { ImageMetadata } from "astro";
import { getImage } from "astro:assets";
import cremeBoucle from "../assets/images/products/creme-boucle.webp";
import cremeCoiffante from "../assets/images/products/creme-coiffante.webp";
import cremeHydratante from "../assets/images/products/creme-hydratante.webp";
import gelNettoyant from "../assets/images/products/gel-nettoyant.webp";
import serumLissant from "../assets/images/products/serum-lissant.webp";
import shampooingCurly from "../assets/images/products/shampooing-curly.webp";
import sprayCurly from "../assets/images/products/spray-curly.webp";
import femmeBoucles from "../assets/images/lifestyle/femme-boucles.webp";
import femmeCheveux from "../assets/images/lifestyle/femme-cheveux.webp";
import femmeCreme from "../assets/images/lifestyle/femme-creme.webp";
import femmeDuo from "../assets/images/lifestyle/femme-duo.webp";

const productImages: Record<string, ImageMetadata> = {
  "creme-boucle": cremeBoucle,
  "creme-coiffante": cremeCoiffante,
  "creme-hydratante": cremeHydratante,
  "gel-nettoyant": gelNettoyant,
  "serum-lissant": serumLissant,
  "shampooing-curly": shampooingCurly,
  "spray-curly": sprayCurly,
};

const lifestyleImages: Record<string, ImageMetadata> = {
  "femme-boucles": femmeBoucles,
  "femme-cheveux": femmeCheveux,
  "femme-creme": femmeCreme,
  "femme-duo": femmeDuo,
};

export function getProductImage(name: string): ImageMetadata {
  const img = productImages[name];
  if (!img) {
    throw new Error(`Missing product image: ${name}`);
  }
  return img;
}

export function getLifestyleImage(name: string): ImageMetadata {
  const img = lifestyleImages[name];
  if (!img) {
    throw new Error(`Missing lifestyle image: ${name}`);
  }
  return img;
}

export async function getOptimizedSrc(
  meta: ImageMetadata,
  width = 480,
): Promise<string> {
  const result = await getImage({ src: meta, width, format: "webp" });
  return result.src;
}
