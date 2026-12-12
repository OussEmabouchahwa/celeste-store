export type Category = "visage" | "cheveux" | "boucles";

export interface Product {
  slug: string;
  name: string;
  category: Category;
  size: string;
  price: number; // TND
  image: string; // file name in src/assets/images/products (no extension)
  tag: string;
  short: string;
  forWho: string;
  description: string;
  points: string[];
  usage: string[];
  wide?: boolean; // wide jar: rendered shorter in the orbit and scenes
}

export interface Pack {
  slug: string;
  name: string;
  items: string[]; // product slugs
  price: number; // TND; old price = sum of items, computed
  photo: string | null; // file in src/assets/images/lifestyle, or null for a 3D product scene
  photoAlt: string;
  short: string;
  description: string;
}

export interface SiteConfig {
  name: string;
  url: string;
  locale: string;
  description: string;
  whatsapp: string;
  phone: string;
  email: string;
  city: string;
  address: string;
  hours: string;
  social: {
    instagram: string;
    facebook: string;
    tiktok: string;
  };
  deliveryFee: number | null;
}

export interface CartLine {
  slug: string;
  qty: number;
}
