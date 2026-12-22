// Split into src/data/products.ts and src/data/packs.ts. Values from docs/PROJECT.md.
import type { Product, Pack } from "./types";

export const products: Product[] = [
  { slug: "gel-nettoyant", name: "Gel Nettoyant Visage", category: "visage", size: "200 ml", price: 27, image: "gel-nettoyant",
    tag: "Tous types de peau", short: "Purifie et matifie tous les types de peau, en douceur.",
    points: ["pH physiologique 5,5", "À l'acide lactique", "Sans sulfate ni paraben"] },
  { slug: "creme-hydratante", name: "Crème Hydratante Visage", category: "visage", size: "50 ml", price: 23, image: "creme-hydratante",
    tag: "Soin quotidien", short: "Hydrate et nourrit la peau mixte à grasse au quotidien.",
    points: ["Vitamines E et B3", "Riche en glycérine", "Pour peau mixte à grasse"] },
  { slug: "serum-lissant", name: "Sérum Lissant", category: "cheveux", size: "60 ml", price: 22, image: "serum-lissant",
    tag: "Sans rinçage", short: "Lisse, fait briller et protège la fibre de la chaleur.",
    points: ["À la vitamine E", "Protection thermique", "Tous types de cheveux"] },
  { slug: "creme-coiffante", name: "Crème Coiffante", category: "cheveux", size: "150 ml", price: 22, image: "creme-coiffante", wide: true,
    tag: "Styling cream", short: "Coiffe avec une tenue naturelle et calme les frisottis.",
    points: ["Tenue naturelle", "Anti-frisottis", "Souplesse et brillance"] },
  { slug: "shampooing-curly", name: "Shampooing Curly", category: "boucles", size: "300 ml", price: 20, image: "shampooing-curly",
    tag: "Cheveux bouclés", short: "Nettoie en douceur, hydrate et facilite le démêlage.",
    points: ["Redessine les boucles", "Démêlage facilité", "Sans sulfate ni paraben"] },
  { slug: "spray-curly", name: "Spray Curly", category: "boucles", size: "200 ml", price: 18, image: "spray-curly",
    tag: "Sans rinçage", short: "Réveille et sublime la forme naturelle des boucles entre deux lavages.",
    points: ["Soin sans rinçage", "Ravive les boucles", "Sans sulfate ni paraben"] },
  { slug: "creme-boucle", name: "Crème Bouclante", category: "boucles", size: "200 ml", price: 24, image: "creme-boucle",
    tag: "Huile de ricin", short: "Définit et maintient les boucles, à l'huile de ricin.",
    points: ["À l'huile de ricin", "Définit les boucles", "Maintient la forme"] },
];

export const packs: Pack[] = [
  { slug: "pack-soin-visage", name: "Pack Soin Visage", items: ["gel-nettoyant", "creme-hydratante"], price: 45,
    photo: "femme-creme", short: "Nettoyer, puis hydrater : la routine visage en deux gestes." },
  { slug: "duo-cheveux", name: "Duo Cheveux", items: ["serum-lissant", "creme-coiffante"], price: 39,
    photo: null, short: "Coiffer, discipliner et faire briller." },
  { slug: "pack-boucles", name: "Pack Boucles", items: ["shampooing-curly", "spray-curly", "creme-boucle"], price: 45,
    photo: "femme-boucles", short: "Laver, raviver et définir les boucles." },
];
