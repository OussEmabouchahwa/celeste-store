import { showToast } from "./toast";

export interface ClientCatalogEntry {
  slug: string;
  name: string;
  size: string;
  price: number;
  image: string;
}

const STORAGE_KEY = "celeste-cart-v1";
const catalogMap = new Map<string, ClientCatalogEntry>();
let cart: Record<string, number> = {};
let initialized = false;

function loadCatalog(): void {
  if (catalogMap.size > 0) return;
  const el = document.getElementById("catalog");
  if (!el?.textContent) return;
  try {
    const entries = JSON.parse(el.textContent) as ClientCatalogEntry[];
    for (const entry of entries) {
      catalogMap.set(entry.slug, entry);
    }
  } catch {
    // Ignore malformed catalog JSON
  }
}

function loadCart(): void {
  loadCatalog();
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const parsed = raw ? (JSON.parse(raw) as Record<string, number>) : {};
    cart = {};
    for (const [slug, qty] of Object.entries(parsed)) {
      if (catalogMap.has(slug) && typeof qty === "number" && qty > 0) {
        cart[slug] = Math.floor(qty);
      }
    }
  } catch {
    cart = {};
  }
}

function saveCart(): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
  } catch {
    // Storage unavailable
  }
}

function emitChange(): void {
  document.dispatchEvent(new CustomEvent("cart:change"));
}

export function getCatalogItem(slug: string): ClientCatalogEntry | undefined {
  loadCatalog();
  return catalogMap.get(slug);
}

export function getCart(): Record<string, number> {
  if (!initialized) {
    loadCart();
    initialized = true;
  }
  return { ...cart };
}

export function getCartCount(): number {
  return Object.values(getCart()).reduce((sum, q) => sum + q, 0);
}

export function getCartTotal(): number {
  loadCatalog();
  return Object.entries(getCart()).reduce((sum, [slug, qty]) => {
    const item = catalogMap.get(slug);
    return item ? sum + item.price * qty : sum;
  }, 0);
}

export function addToCart(slug: string, triggerEl?: HTMLElement | null): void {
  loadCatalog();
  const item = catalogMap.get(slug);
  if (!item) return;
  const current = getCart();
  cart = { ...current, [slug]: (current[slug] || 0) + 1 };
  saveCart();
  emitChange();

  const cartBtn = document.getElementById("cartBtn");
  if (cartBtn) {
    cartBtn.classList.remove("bump");
    void cartBtn.offsetWidth;
    cartBtn.classList.add("bump");
  }

  showToast(`${item.name} ajouté`);

  if (
    triggerEl?.classList.contains("add") &&
    !triggerEl.classList.contains("ok")
  ) {
    const original = triggerEl.innerHTML;
    triggerEl.classList.add("ok");
    triggerEl.textContent = "Ajouté";
    window.setTimeout(() => {
      triggerEl.classList.remove("ok");
      triggerEl.innerHTML = original;
    }, 1300);
  }
}

export function updateQty(slug: string, delta: number): void {
  const current = getCart();
  const next = (current[slug] || 0) + delta;
  if (next <= 0) {
    delete current[slug];
  } else {
    current[slug] = next;
  }
  cart = current;
  saveCart();
  emitChange();
}

export function removeLine(slug: string): void {
  const current = getCart();
  delete current[slug];
  cart = current;
  saveCart();
  emitChange();
}

export function clearCart(): void {
  cart = {};
  saveCart();
  emitChange();
}

export function initCartClicks(): void {
  loadCart();
  initialized = true;
  document.addEventListener("click", (event) => {
    const target = event.target as HTMLElement | null;
    const addBtn = target?.closest<HTMLElement>("[data-add]");
    if (addBtn) {
      const slug = addBtn.dataset.add;
      if (slug) addToCart(slug, addBtn);
    }
  });
}
