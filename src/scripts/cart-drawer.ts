import {
  clearCart,
  getCart,
  getCartCount,
  getCartTotal,
  getCatalogItem,
  initCartClicks,
  removeLine,
  updateQty,
  type ClientCatalogEntry,
} from "./cart-store";
import {
  renderCartBody,
  renderCartFooter,
  renderDoneBody,
  renderEmptyBody,
} from "./cart-drawer-render";
import { trapDrawerFocus } from "./focus-trap";
import {
  loadFormDraft,
  saveFormDraft,
  validateOrderForm,
  type OrderField,
  type OrderFormData,
} from "./order-form";
import { hideToast, registerToastCartHandler, showToast } from "./toast";
import { buildOrderMessage, buildWhatsAppUrl } from "./whatsapp";

export function initCartDrawer(): void {
  const drawer = document.getElementById("drawer");
  const panel = drawer?.querySelector<HTMLElement>(".panel");
  const body = document.getElementById("pb");
  const footer = document.getElementById("pf");
  const cartBtn = document.getElementById("cartBtn");
  const countEl = document.getElementById("cartCount");
  if (!drawer || !panel || !body || !footer || !countEl) return;

  const whatsapp = drawer.dataset.whatsapp || "";
  const deliveryLabel = drawer.dataset.delivery || "confirmée sur WhatsApp";
  const productsHref = drawer.dataset.productsUrl || "/produits";
  const governorates = JSON.parse(
    drawer.dataset.governorates || "[]",
  ) as string[];

  let form: OrderFormData = loadFormDraft();
  let lastFocus: HTMLElement | null = null;
  let doneState = false;

  const getEntries = (): Array<{ item: ClientCatalogEntry; qty: number }> =>
    Object.entries(getCart())
      .map(([slug, qty]) => ({ item: getCatalogItem(slug), qty }))
      .filter((e): e is { item: ClientCatalogEntry; qty: number } =>
        Boolean(e.item && e.qty > 0),
      );

  function currentWaUrl(): string {
    const lines = getEntries().map(({ item, qty }) => ({
      name: item.name,
      size: item.size,
      qty,
      lineTotal: item.price * qty,
    }));
    return buildWhatsAppUrl(
      whatsapp,
      buildOrderMessage(lines, getCartTotal(), form),
    );
  }

  function render(): void {
    countEl!.textContent = String(getCartCount());
    if (doneState) return;
    const entries = getEntries();
    if (entries.length === 0) {
      body!.innerHTML = renderEmptyBody(productsHref);
      footer!.innerHTML = "";
      return;
    }
    body!.innerHTML = renderCartBody(entries, form, governorates);
    footer!.innerHTML = renderCartFooter(
      getCartTotal(),
      deliveryLabel,
      currentWaUrl(),
    );
    bindFormEvents();
  }

  function bindFormEvents(): void {
    const formEl = document.getElementById("order");
    const waBtn = document.getElementById("waBtn") as HTMLAnchorElement | null;
    if (!formEl || !waBtn) return;

    formEl.addEventListener("input", (event) => {
      const target = event.target as
        HTMLInputElement | HTMLSelectElement | null;
      if (!target?.name) return;
      const key = target.name as OrderField;
      form = { ...form, [key]: target.value };
      target.closest(".f")?.classList.remove("bad");
      saveFormDraft(form);
      waBtn.href = currentWaUrl();
    });
    formEl.addEventListener("submit", (event) => event.preventDefault());

    waBtn.addEventListener("click", (event) => {
      const bad = validateOrderForm(form);
      (["nom", "tel", "gov", "adr"] as OrderField[]).forEach((field) => {
        document
          .getElementById(`f-${field}`)
          ?.classList.toggle("bad", bad.includes(field));
      });
      if (bad.length > 0) {
        event.preventDefault();
        document.getElementById(bad[0])?.focus();
        return;
      }
      const url = currentWaUrl();
      waBtn.href = url;
      window.setTimeout(() => showDone(url), 300);
    });
  }

  function showDone(url: string): void {
    doneState = true;
    body!.innerHTML = renderDoneBody(url);
    footer!.innerHTML = "";
    document.getElementById("newOrder")?.addEventListener("click", () => {
      clearCart();
      doneState = false;
      render();
      closeCart();
      showToast("Merci ! On vous contacte pour la livraison.");
    });
    document.getElementById("backCart")?.addEventListener("click", () => {
      doneState = false;
      render();
    });
  }

  function openCart(): void {
    hideToast();
    lastFocus = document.activeElement as HTMLElement | null;
    drawer!.classList.add("open");
    drawer!.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    window.setTimeout(
      () => drawer!.querySelector<HTMLElement>(".ph .x")?.focus(),
      50,
    );
  }

  function closeCart(): void {
    drawer!.classList.remove("open");
    drawer!.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    lastFocus?.focus();
  }

  cartBtn?.addEventListener("click", openCart);
  registerToastCartHandler(openCart);
  drawer.addEventListener("click", (event) => {
    if ((event.target as HTMLElement | null)?.closest("[data-close]"))
      closeCart();
  });
  body.addEventListener("click", (event) => {
    const target = event.target as HTMLElement | null;
    const qtyBtn = target?.closest<HTMLElement>("[data-q]");
    if (qtyBtn?.dataset.q && qtyBtn.dataset.d) {
      updateQty(qtyBtn.dataset.q, Number(qtyBtn.dataset.d));
      return;
    }
    const rmBtn = target?.closest<HTMLElement>("[data-rm]");
    if (rmBtn?.dataset.rm) removeLine(rmBtn.dataset.rm);
  });

  trapDrawerFocus(panel, closeCart, () => drawer.classList.contains("open"));
  document.addEventListener("cart:change", () => {
    // The "done" view links to the previous order, so any cart change makes it stale.
    doneState = false;
    render();
  });
  initCartClicks();
  render();
}
