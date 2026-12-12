export function initTilt(): void {
  const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!fine || reduced) return;

  function bind(host: Element, inner: HTMLElement | null, amt: number): void {
    if (!inner) return;
    host.addEventListener("pointermove", (event) => {
      const e = event as PointerEvent;
      const rect = host.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      inner.style.transform = `rotateY(${x * amt}deg) rotateX(${-y * amt}deg)`;
    });
    host.addEventListener("pointerleave", () => {
      inner.style.transform = "";
    });
  }

  document.querySelectorAll(".pic").forEach((host) => {
    bind(host, host.querySelector<HTMLElement>(".tilt"), 16);
  });

  document.querySelectorAll(".pk-scene").forEach((host) => {
    bind(host, host.querySelector<HTMLElement>(".t"), 12);
  });
}
