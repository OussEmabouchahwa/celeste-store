import type { Pack } from "./types";

export const packs: Pack[] = [
  {
    slug: "pack-soin-visage",
    name: "Pack Soin Visage",
    items: ["gel-nettoyant", "creme-hydratante"],
    price: 45,
    photo: "femme-creme",
    photoAlt:
      "Femme tenant la Crème Hydratante Visage, une touche de crème sur la joue",
    short: "Nettoyer, puis hydrater : la routine visage en deux gestes.",
    description:
      "La routine essentielle pour tous types de peau : le Gel Nettoyant Visage 200 ml purifie en douceur à pH 5,5, puis la Crème Hydratante Visage 50 ml nourrit et équilibre la peau au quotidien.",
  },
  {
    slug: "duo-cheveux",
    name: "Duo Cheveux",
    items: ["serum-lissant", "creme-coiffante"],
    price: 39,
    photo: "femme-duo",
    photoAlt: "Femme aux longues boucles brillantes tenant le Sérum Lissant",
    short: "Coiffer, discipliner et faire briller.",
    description:
      "Deux soins complémentaires pour une chevelure souple et maîtrisée : la Crème Coiffante 150 ml assure une tenue naturelle anti-frisottis et le Sérum Lissant 60 ml protège de la chaleur et apporte de l'éclat.",
  },
  {
    slug: "pack-boucles",
    name: "Pack Boucles",
    items: ["shampooing-curly", "spray-curly", "creme-boucle"],
    price: 45,
    photo: "femme-boucles",
    photoAlt:
      "Femme souriante aux boucles définies devant les trois soins du Pack Boucles",
    short: "Laver, raviver et définir les boucles.",
    description:
      "La routine complète pour cheveux bouclés : le Shampooing Curly nettoie sans sulfate ni paraben, la Crème Bouclante à l'huile de ricin définit et maintient la forme, et le Spray Curly ravive les boucles entre deux lavages.",
  },
];
