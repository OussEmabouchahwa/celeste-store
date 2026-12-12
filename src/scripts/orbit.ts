import { addToCart } from "./cart-store";
import { computeOrbitLayout, shortestSnapTarget } from "./orbit-math";

interface OrbitProduct {
  slug: string;
  name: string;
  size: string;
  priceText: string;
  href: string;
  wide?: boolean;
}

export function initOrbit(): void {
  const stage = document.getElementById("stage");
  const capName = document.getElementById("capName");
  const capSize = document.getElementById("capSize");
  const capPrice = document.getElementById("capPrice");
  const capLink = document.getElementById(
    "capLink",
  ) as HTMLAnchorElement | null;
  const capAdd = document.getElementById("capAdd");
  const prevBtn = document.getElementById("prev");
  const nextBtn = document.getElementById("next");
  if (
    !stage ||
    !capName ||
    !capSize ||
    !capPrice ||
    !capAdd ||
    !prevBtn ||
    !nextBtn
  )
    return;

  const orbs = Array.from(stage.querySelectorAll<HTMLButtonElement>(".orb"));
  const items = JSON.parse(stage.dataset.items || "[]") as OrbitProduct[];
  if (orbs.length === 0 || items.length === 0) return;

  const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const N = items.length;
  const STEP = (2 * Math.PI) / N;

  let rot = 0;
  let target = 0;
  let front = 0;
  let anim = 0;
  let width = 0;
  let height = 0;

  function render(): void {
    const { frames, frontIndex } = computeOrbitLayout(
      N,
      rot,
      width,
      height,
      (i) => Boolean(items[i].wide),
    );
    front = frontIndex;
    frames.forEach((f, i) => {
      const orb = orbs[i];
      orb.style.width = `${f.width}px`;
      orb.style.height = `${f.height}px`;
      orb.style.transform = f.transform;
      orb.style.zIndex = String(f.zIndex);
      orb.style.filter = f.filter;
      orb.tabIndex = f.isFront ? 0 : -1;
    });
    const active = items[front];
    capName!.textContent = active.name;
    capSize!.textContent = active.size;
    capPrice!.textContent = active.priceText;
    if (capLink) capLink.href = active.href;
  }

  function tick(): void {
    rot += (target - rot) * 0.09;
    if (Math.abs(target - rot) < 0.0008) rot = target;
    render();
    anim = rot !== target ? window.requestAnimationFrame(tick) : 0;
  }

  function go(nextTarget: number): void {
    target = nextTarget;
    if (still) {
      rot = nextTarget;
      render();
      return;
    }
    if (!anim) anim = window.requestAnimationFrame(tick);
  }

  let autoTimer: number | undefined;
  let idleTimer: number | undefined;
  const play = (): void => {
    if (still || autoTimer !== undefined) return;
    autoTimer = window.setInterval(() => {
      if (!document.hidden) go(Math.round(target / STEP) * STEP - STEP);
    }, 3400);
  };
  const pause = (): void => {
    if (autoTimer !== undefined) window.clearInterval(autoTimer);
    autoTimer = undefined;
    if (idleTimer !== undefined) window.clearTimeout(idleTimer);
    idleTimer = window.setTimeout(play, 9000);
  };

  nextBtn.addEventListener("click", () => {
    pause();
    go(Math.round(target / STEP) * STEP - STEP);
  });
  prevBtn.addEventListener("click", () => {
    pause();
    go(Math.round(target / STEP) * STEP + STEP);
  });
  capAdd.addEventListener("click", () => addToCart(items[front].slug, capAdd));

  stage.addEventListener("keydown", (event) => {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      nextBtn.click();
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      prevBtn.click();
    }
  });

  let dragStartX: number | null = null;
  let dragStartRot = 0;
  let dragMoved = 0;

  stage.addEventListener("pointerdown", (event) => {
    const el = event.target as HTMLElement | null;
    if (el?.closest("button:not(.orb), a")) return;
    dragStartX = event.clientX;
    dragStartRot = target;
    dragMoved = 0;
    stage.classList.add("drag");
    pause();
  });
  window.addEventListener("pointermove", (event) => {
    if (dragStartX === null) return;
    const dx = event.clientX - dragStartX;
    dragMoved = Math.max(dragMoved, Math.abs(dx));
    target = dragStartRot + (dx / Math.max(width, 1)) * Math.PI * 1.4;
    rot = target;
    render();
  });
  const endDrag = (): void => {
    if (dragStartX === null) return;
    dragStartX = null;
    stage.classList.remove("drag");
    go(Math.round(target / STEP) * STEP);
  };
  window.addEventListener("pointerup", endDrag);
  // Touch scrolling over the stage ends the gesture with pointercancel.
  window.addEventListener("pointercancel", endDrag);
  stage.addEventListener("click", (event) => {
    const orb = (
      event.target as HTMLElement | null
    )?.closest<HTMLButtonElement>(".orb");
    if (!orb || dragMoved > 6) return;
    const i = Number(orb.dataset.i);
    if (i === front) window.location.href = items[i].href;
    else {
      pause();
      go(shortestSnapTarget(target, i, N));
    }
  });
  stage.addEventListener("pointerenter", () => {
    if (autoTimer !== undefined) window.clearInterval(autoTimer);
    autoTimer = undefined;
  });
  stage.addEventListener("pointerleave", () => {
    if (dragStartX === null) pause();
  });

  new ResizeObserver(() => {
    width = stage.clientWidth;
    height = stage.clientHeight;
    render();
  }).observe(stage);

  width = stage.clientWidth;
  height = stage.clientHeight;
  render();
  play();
}
