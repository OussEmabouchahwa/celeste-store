import type { Product } from "./types";

export const products: Product[] = [
  {
    slug: "gel-nettoyant",
    name: "Gel Nettoyant Visage",
    category: "visage",
    size: "200 ml",
    price: 27,
    image: "gel-nettoyant",
    tag: "Tous types de peau",
    short: "Purifie et matifie tous les types de peau, en douceur.",
    forWho: "Tous types de peau",
    description:
      "Formulé à un pH physiologique de 5,5 et enrichi à l'acide lactique, ce gel nettoyant visage nettoie les pores en douceur sans agresser ni dessécher l'épiderme. Sans sulfate ni paraben, il aide à réguler l'excès de sébum et laisse la peau nette et mate dès le rinçage.",
    points: [
      "pH physiologique 5,5",
      "À l'acide lactique",
      "Sans sulfate ni paraben",
    ],
    usage: [
      "Humidifiez votre visage à l'eau tiède matin et soir.",
      "Massez une noisette de gel en mouvements circulaires pendant 30 secondes.",
      "Rincez soigneusement et séchez sans frotter avant d'appliquer votre crème hydratante.",
    ],
  },
  {
    slug: "creme-hydratante",
    name: "Crème Hydratante Visage",
    category: "visage",
    size: "50 ml",
    price: 23,
    image: "creme-hydratante",
    tag: "Soin quotidien",
    short: "Hydrate et nourrit tous types de peau au quotidien.",
    forWho: "Tous types de peau",
    description:
      "Conçue pour hydrater et nourrir tous types de peau sans sensation grasse, cette crème quotidienne associe vitamines E et B3 à une texture riche en glycérine. Elle maintient la souplesse cutanée toute la journée et complète idéalement le nettoyage.",
    points: [
      "Vitamines E et B3",
      "Riche en glycérine",
      "Pour tous types de peau",
    ],
    usage: [
      "Prélevez une petite quantité sur peau propre et sèche, matin et soir.",
      "Répartissez par lissages ascendants sur le visage et le cou.",
      "Laissez pénétrer quelques instants avant le maquillage ou la protection solaire.",
    ],
  },
  {
    slug: "serum-lissant",
    name: "Sérum Lissant",
    category: "cheveux",
    size: "60 ml",
    price: 22,
    image: "serum-lissant",
    tag: "Sans rinçage",
    short: "Lisse, fait briller et protège la fibre de la chaleur.",
    forWho: "Tous types de cheveux",
    description:
      "Soin sans rinçage enrichi à la vitamine E, le Sérum Lissant gaine la fibre capillaire, apporte une brillance immédiate et offre une protection thermique avant le brushing ou le lisseur. Sa texture fluide discipline les longueurs et les pointes sans alourdir.",
    points: [
      "À la vitamine E",
      "Protection thermique",
      "Tous types de cheveux",
      "Sans rinçage",
    ],
    usage: [
      "Chauffez 2 à 3 gouttes de sérum entre vos paumes.",
      "Appliquez sur les longueurs et les pointes, sur cheveux essorés ou secs.",
      "Ne pas rincer ; procédez au séchage ou au coiffage habituel.",
    ],
  },
  {
    slug: "creme-coiffante",
    name: "Crème Coiffante",
    category: "cheveux",
    size: "150 ml",
    price: 22,
    image: "creme-coiffante",
    wide: true,
    tag: "Styling cream",
    short: "Coiffe avec une tenue naturelle et calme les frisottis.",
    forWho: "Femmes et hommes, cheveux rebelles ou indisciplinés",
    description:
      "La Crème Coiffante structure la coiffure avec une tenue naturelle tout en disciplinant les frisottis. Elle laisse les cheveux souples, doux et brillants sans effet cartonné, pour un coiffage rapide au quotidien.",
    points: ["Tenue naturelle", "Anti-frisottis", "Souplesse et brillance"],
    usage: [
      "Prélevez une noisette de crème dans les mains.",
      "Répartissez uniformément sur cheveux humides ou secs des mi-longueurs aux pointes.",
      "Modelez aux doigts ou à la brosse selon le style souhaité, sans rincer.",
    ],
  },
  {
    slug: "shampooing-curly",
    name: "Shampooing Curly",
    category: "boucles",
    size: "300 ml",
    price: 20,
    image: "shampooing-curly",
    tag: "Cheveux bouclés",
    short: "Nettoie en douceur, hydrate et facilite le démêlage.",
    forWho: "Cheveux bouclés, ondulés ou frisés",
    description:
      "Spécialement pensé pour les cheveux bouclés, ce shampooing sans sulfate ni paraben lave le cuir chevelu en douceur sans priver les boucles de leur hydratation naturelle. Il redessine la forme des boucles et facilite le démêlage sous la douche.",
    points: [
      "Redessine les boucles",
      "Démêlage facilité",
      "Sans sulfate ni paraben",
    ],
    usage: [
      "Mouillez abondamment la chevelure à l'eau tiède.",
      "Massez doucement le cuir chevelu du bout des doigts puis démêlez les longueurs.",
      "Rincez soigneusement et poursuivez avec la Crème Bouclante.",
    ],
  },
  {
    slug: "spray-curly",
    name: "Spray Curly",
    category: "boucles",
    size: "200 ml",
    price: 18,
    image: "spray-curly",
    tag: "Sans rinçage",
    short:
      "Réveille et sublime la forme naturelle des boucles entre deux lavages.",
    forWho: "Cheveux bouclés entre deux lavages",
    description:
      "Soin sans rinçage formulé sans sulfate ni paraben, le Spray Curly rafraîchit et ravive instantanément le ressort des boucles le matin ou après le sommeil. Il redonne souplesse et définition sans avoir besoin de relaver vos cheveux.",
    points: [
      "Soin sans rinçage",
      "Ravive les boucles",
      "Sans sulfate ni paraben",
    ],
    usage: [
      "Vaporisez généreusement sur cheveux secs ou légèrement humidifiés.",
      "Froissez les boucles de bas en haut (scrunch) pour réveiller leur dessin.",
      "Laissez sécher à l'air libre ou au diffuseur.",
    ],
  },
  {
    slug: "creme-boucle",
    name: "Crème Bouclante",
    category: "boucles",
    size: "200 ml",
    price: 24,
    image: "creme-boucle",
    tag: "Huile de ricin",
    short: "Définit et maintient les boucles, à l'huile de ricin.",
    forWho: "Cheveux bouclés à frisés",
    description:
      "Enrichie à l'huile de ricin, la Crème Bouclante nourrit la fibre tout en définissant et en maintenant durablement la forme des boucles. Elle aide à garder des boucles souples, dessinées et bien tenues tout au long de la journée.",
    points: ["À l'huile de ricin", "Définit les boucles", "Maintient la forme"],
    usage: [
      "Appliquez sur cheveux propres et humides, section par section.",
      "Définissez les boucles aux doigts ou en froissant délicatement vers le haut.",
      "Laissez sécher naturellement ou utilisez un diffuseur à température douce.",
    ],
  },
];

export const comingSoonNote =
  "Mousse Nettoyante Visage : rejoint prochainement le Pack Soin Visage.";
