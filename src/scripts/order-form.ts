export interface OrderFormData {
  nom: string;
  tel: string;
  gov: string;
  adr: string;
}

export type OrderField = keyof OrderFormData;

const FORM_STORAGE_KEY = "celeste-form-v1";

export function loadFormDraft(): OrderFormData {
  const draft: OrderFormData = { nom: "", tel: "", gov: "", adr: "" };
  try {
    const raw = localStorage.getItem(FORM_STORAGE_KEY);
    if (!raw) return draft;
    const parsed = JSON.parse(raw) as Partial<OrderFormData>;
    return {
      nom: typeof parsed.nom === "string" ? parsed.nom : "",
      tel: typeof parsed.tel === "string" ? parsed.tel : "",
      gov: typeof parsed.gov === "string" ? parsed.gov : "",
      adr: typeof parsed.adr === "string" ? parsed.adr : "",
    };
  } catch {
    return draft;
  }
}

export function saveFormDraft(form: OrderFormData): void {
  try {
    localStorage.setItem(FORM_STORAGE_KEY, JSON.stringify(form));
  } catch {
    // Ignore storage error
  }
}

export function isValidTunisianPhone(tel: string): boolean {
  const cleaned = tel.replace(/\D/g, "").replace(/^216(?=\d{8}$)/, "");
  return /^[2-9]\d{7}$/.test(cleaned);
}

export function validateOrderForm(form: OrderFormData): OrderField[] {
  const bad: OrderField[] = [];
  if (form.nom.trim().length < 2) bad.push("nom");
  if (!isValidTunisianPhone(form.tel)) bad.push("tel");
  if (!form.gov) bad.push("gov");
  if (form.adr.trim().length < 4) bad.push("adr");
  return bad;
}
