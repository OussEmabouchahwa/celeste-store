export interface OrbitFrame {
  width: number;
  height: number;
  transform: string;
  zIndex: number;
  filter: string;
  isFront: boolean;
}

export function computeOrbitLayout(
  count: number,
  rot: number,
  stageW: number,
  stageH: number,
  isWide: (index: number) => boolean,
): { frames: OrbitFrame[]; frontIndex: number } {
  const step = (2 * Math.PI) / count;
  const rx = stageW * 0.4;
  const base = stageH * 0.76;
  const ry = stageH * 0.12;
  const bw0 = Math.min(stageW * 0.26, stageH * 0.4);
  const bh0 = stageH * 0.6;

  let bestZ = -2;
  let frontIndex = 0;

  const raw = Array.from({ length: count }, (_, i) => {
    const a = i * step + rot;
    const z = Math.cos(a);
    const t = (z + 1) / 2;
    const s = 0.5 + 0.5 * t;
    const x = Math.sin(a) * rx;
    const y = base - (1 - t) * ry * 2;
    const wide = isWide(i);
    const width = wide ? bw0 * 2 : bw0;
    const height = wide ? bh0 * 0.62 : bh0;
    if (z > bestZ) {
      bestZ = z;
      frontIndex = i;
    }
    return {
      width,
      height,
      transform: `translate(${x - width / 2}px,${y - height}px) scale(${s}) rotateY(${-Math.sin(a) * 24}deg)`,
      zIndex: Math.round(t * 100) + 1,
      filter: `brightness(${0.45 + 0.55 * t}) saturate(${0.6 + 0.4 * t})`,
    };
  });

  const frames = raw.map((f, i) => ({ ...f, isFront: i === frontIndex }));
  return { frames, frontIndex };
}

export function shortestSnapTarget(
  currentTarget: number,
  index: number,
  count: number,
): number {
  const step = (2 * Math.PI) / count;
  const cur = Math.round(-currentTarget / step);
  let diff = (((index - cur) % count) + count) % count;
  if (diff > count / 2) diff -= count;
  return -(cur + diff) * step;
}
