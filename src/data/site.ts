import type { SiteConfig } from "./types";

// Empty values are hidden automatically by the UI.
// TODO(owner): fill remaining empty fields (email, city, address, hours, deliveryFee, real domain).
export const site: SiteConfig = {
  name: "Céleste Professional",
  url: "https://celeste-professional.tn", // TODO(owner): real production domain
  locale: "fr-TN",
  description:
    "Soins visage et cheveux fabriqués et vendus directement par la marque. Commande sur WhatsApp, paiement à la livraison partout en Tunisie.",
  whatsapp: "21653106229",
  phone: "+216 53 106 229",
  email: "",
  city: "",
  address: "",
  hours: "",
  social: {
    instagram: "https://www.instagram.com/celeste.professional/",
    facebook: "https://www.facebook.com/profile.php?id=61597368543668",
    tiktok: "https://www.tiktok.com/@cleste.profession",
  },
  deliveryFee: null, // TODO(owner): number in TND, or null = "confirmée sur WhatsApp"
};
