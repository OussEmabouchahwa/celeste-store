export function trapDrawerFocus(
  panel: HTMLElement,
  onEscape: () => void,
  isOpen: () => boolean,
): void {
  const selector =
    'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';

  document.addEventListener("keydown", (event) => {
    if (!isOpen()) return;
    if (event.key === "Escape") {
      onEscape();
      return;
    }
    if (event.key === "Tab") {
      const focusables = Array.from(
        panel.querySelectorAll<HTMLElement>(selector),
      );
      if (focusables.length === 0) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (!panel.contains(document.activeElement)) {
        // Re-rendering the cart removes the focused button.
        event.preventDefault();
        first.focus();
      } else if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
  });
}
