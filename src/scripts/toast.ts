let hideTimer: number | undefined;
let onOpenCart: (() => void) | null = null;

export function registerToastCartHandler(handler: () => void): void {
  onOpenCart = handler;
  const goBtn = document.getElementById("toastGo");
  if (goBtn) {
    goBtn.addEventListener("click", () => {
      hideToast();
      onOpenCart?.();
    });
  }
}

export function showToast(message: string): void {
  const txt = document.getElementById("toastTxt");
  const el = document.getElementById("toast");
  if (!txt || !el) return;
  txt.textContent = message;
  el.classList.add("show");
  if (hideTimer !== undefined) window.clearTimeout(hideTimer);
  hideTimer = window.setTimeout(() => {
    el.classList.remove("show");
  }, 2600);
}

export function hideToast(): void {
  const el = document.getElementById("toast");
  if (el) el.classList.remove("show");
}
