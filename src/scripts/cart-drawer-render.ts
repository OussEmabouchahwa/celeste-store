import type { ClientCatalogEntry } from "./cart-store";
import type { OrderFormData } from "./order-form";

const ESC_MAP: Record<string, string> = {
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&#39;",
};

export function esc(text: string): string {
  return String(text).replace(/[&<>"']/g, (ch) => ESC_MAP[ch] || ch);
}

export function dt(amount: number): string {
  return `${amount.toLocaleString("fr-FR", { maximumFractionDigits: 3 })} DT`;
}

const MINUS_ICON =
  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M5 12h14"/></svg>';
const PLUS_ICON =
  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>';
const TRASH_ICON =
  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M4 7h16M10 11v6M14 11v6M5 7l1 13h12l1-13M9 7V4h6v3"/></svg>';
const WA_ICON = '<svg aria-hidden="true"><use href="#i-wa"/></svg>';

export function renderEmptyBody(productsHref: string): string {
  return `<div class="empty">
    <h3>Votre panier est vide</h3>
    <p>Ajoutez un produit ou un pack pour commander.</p>
    <a class="btn btn-navy" href="${esc(productsHref)}" data-close>Voir les produits</a>
  </div>`;
}

export function renderCartBody(
  entries: Array<{ item: ClientCatalogEntry; qty: number }>,
  form: OrderFormData,
  governorates: string[],
): string {
  const linesHtml = entries
    .map(
      ({ item, qty }) => `<div class="line">
      <div class="th"><img src="${esc(item.image)}" alt="" width="52" height="52" /></div>
      <div>
        <div class="nm">${esc(item.name)}</div>
        <div class="u">${dt(item.price)} · ${esc(item.size)}</div>
        <div class="qty">
          <button type="button" data-q="${esc(item.slug)}" data-d="-1" aria-label="Retirer un ${esc(item.name)}">${MINUS_ICON}</button>
          <span aria-live="polite">${qty}</span>
          <button type="button" data-q="${esc(item.slug)}" data-d="1" aria-label="Ajouter un ${esc(item.name)}">${PLUS_ICON}</button>
        </div>
      </div>
      <div>
        <div class="t">${dt(item.price * qty)}</div>
      </div>
      <button type="button" class="rm" data-rm="${esc(item.slug)}" aria-label="Retirer ${esc(item.name)} du panier">${TRASH_ICON}Retirer du panier</button>
    </div>`,
    )
    .join("");

  const govOptions = governorates
    .map(
      (g) =>
        `<option value="${esc(g)}"${g === form.gov ? " selected" : ""}>${esc(g)}</option>`,
    )
    .join("");

  return `${linesHtml}<form class="order" id="order" novalidate>
    <h3>Informations de livraison</h3>
    <div class="f" id="f-nom">
      <label for="nom">Nom et prénom</label>
      <input id="nom" name="nom" autocomplete="name" placeholder="Votre nom" value="${esc(form.nom)}" />
      <div class="err">Indiquez votre nom.</div>
    </div>
    <div class="two">
      <div class="f" id="f-tel">
        <label for="tel">Téléphone</label>
        <input id="tel" name="tel" type="tel" inputmode="tel" autocomplete="tel" placeholder="XX XXX XXX" value="${esc(form.tel)}" />
        <div class="err">8 chiffres, ex. 53 106 229.</div>
      </div>
      <div class="f" id="f-gov">
        <label for="gov">Gouvernorat</label>
        <select id="gov" name="gov"><option value="">Choisir</option>${govOptions}</select>
        <div class="err">Choisissez votre gouvernorat.</div>
      </div>
    </div>
    <div class="f" id="f-adr">
      <label for="adr">Adresse de livraison</label>
      <input id="adr" name="adr" autocomplete="street-address" placeholder="Ville, rue, repère" value="${esc(form.adr)}" />
      <div class="err">Indiquez votre adresse.</div>
    </div>
  </form>`;
}

export function renderCartFooter(
  total: number,
  deliveryLabel: string,
  waUrl: string,
): string {
  return `<div class="sum"><span>Livraison</span><span>${esc(deliveryLabel)}</span></div>
    <div class="sum tot"><span>Total produits</span><span>${dt(total)}</span></div>
    <a class="btn wa" id="waBtn" href="${esc(waUrl)}" target="_blank" rel="noopener noreferrer">${WA_ICON}Commander sur WhatsApp</a>
    <p class="note">Paiement à la livraison. Rien n’est payé en ligne.</p>`;
}

export function renderDoneBody(waUrl: string): string {
  return `<div class="done">
    <div class="ic">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>
    </div>
    <h3>Commande prête</h3>
    <p>WhatsApp s’est ouvert avec votre commande. Envoyez le message pour la confirmer.</p>
    <div class="acts">
      <a class="btn wa" href="${esc(waUrl)}" target="_blank" rel="noopener noreferrer">${WA_ICON}Rouvrir WhatsApp</a>
      <button type="button" class="btn btn-navy" id="newOrder">J’ai envoyé ma commande</button>
      <button type="button" class="btn btn-soft" id="backCart">Modifier la commande</button>
    </div>
  </div>`;
}
