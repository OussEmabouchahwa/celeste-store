// Copy to src/data/site.ts. Empty strings are hidden by the UI.
// TODO(owner): fill every empty value. Never invent one.
import type { SiteConfig } from "./types";

export const site: SiteConfig = {
  name: "Céleste Professional",
  url: "https://celeste-professional.tn", // TODO(owner): real domain
  locale: "fr-TN",
  description:
    "Soins visage et cheveux fabriqués et vendus directement par la marque. Commande sur WhatsApp, paiement à la livraison partout en Tunisie.",
  whatsapp: "21653106229", // digits only, e.g. "21698123456"
  phone: "+216 53 106 229", // display format, e.g. "+216 98 123 456"
  email: "",
  city: "",
  address: "",
  hours: "",
  social: {
    instagram: "https://www.instagram.com/celeste.professional/",
    facebook: "https://www.facebook.com/profile.php?id=61597368543668",
    tiktok: "https://www.tiktok.com/@cleste.profession",
  },
  deliveryFee: null, // TODO(owner): number in TND, or null = "confirmé sur WhatsApp"
};
