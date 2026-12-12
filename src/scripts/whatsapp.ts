import type { OrderFormData } from "./order-form";

export interface OrderLineSummary {
  name: string;
  size: string;
  qty: number;
  lineTotal: number;
}

function formatDt(amount: number): string {
  return `${amount.toLocaleString("fr-FR", { maximumFractionDigits: 3 })} DT`;
}

export function buildOrderMessage(
  lines: OrderLineSummary[],
  total: number,
  form: OrderFormData,
): string {
  const formattedLines = lines.map(
    (l) => `• ${l.qty} × ${l.name} (${l.size}) = ${formatDt(l.lineTotal)}`,
  );
  return [
    "Bonjour Céleste Professional, je souhaite commander :",
    "",
    ...formattedLines,
    "",
    `Total produits : ${formatDt(total)}`,
    "Paiement à la livraison",
    "",
    `Nom : ${form.nom.trim()}`,
    `Téléphone : ${form.tel.trim()}`,
    `Gouvernorat : ${form.gov}`,
    `Adresse : ${form.adr.trim()}`,
  ].join("\n");
}

export function buildWhatsAppUrl(whatsappNumber: string, text: string): string {
  const digits = whatsappNumber.replace(/\D/g, "");
  return `https://wa.me/${digits}?text=${encodeURIComponent(text)}`;
}
