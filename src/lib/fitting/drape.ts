/** 화면 좌표의 점. 아래로 갈수록 y 가 커진다. */
export type Point = readonly [x: number, y: number];

/**
 * 두 점에 걸린 줄이 늘어진 모양. `length` 는 줄의 길이, `charm` 은 가운데 매단 장식의 무게를 같은 무게의 줄 길이로 적은 값이다.
 * 현수선 공식을 써서 줄 길이가 화면에서도 그대로 지켜진다. 두 점의 높이가 다르면 그만큼 기울인다.
 */
export function drape(
  a: Point,
  b: Point,
  length: number,
  charm = 0,
  steps = 160,
): Point[] {
  const half = (b[0] - a[0]) / 2;
  const reach = Math.max(length / 2, Math.abs(half) * 1.0005);
  const from = charm / 2;
  const width = (k: number) =>
    k * (Math.asinh((from + reach) / k) - Math.asinh(from / k));
  // 폭은 k 와 함께 커지므로 반씩 좁혀 찾는다.
  let low = 1e-6;
  let high = reach * 400;
  for (let i = 0; i < 80; i++) {
    const middle = (low + high) / 2;
    if (width(middle) < Math.abs(half)) low = middle;
    else high = middle;
  }
  const k = (low + high) / 2;
  const edge = Math.hypot(k, from + reach);
  return Array.from({ length: steps + 1 }, (_, i): Point => {
    const t = (i / steps) * 2 - 1;
    const s = from + Math.abs(t) * reach;
    const x =
      Math.sign(t) *
      Math.sign(half || 1) *
      k *
      (Math.asinh(s / k) - Math.asinh(from / k));
    const tilt = a[1] + ((b[1] - a[1]) * (x + half)) / (half * 2 || 1);
    return [a[0] + half + x, tilt + edge - Math.hypot(k, s)];
  });
}

/** 손목이나 손가락을 가로지르는 줄. 가운데가 `sag` 만큼 처진다. */
export function band(a: Point, b: Point, sag: number, steps = 60): Point[] {
  const [dx, dy] = [b[0] - a[0], b[1] - a[1]];
  const size = Math.hypot(dx, dy) || 1;
  const [nx, ny] = [-dy / size, dx / size];
  return Array.from({ length: steps + 1 }, (_, i): Point => {
    const t = i / steps;
    const d = sag * 4 * t * (1 - t);
    return [a[0] + dx * t + nx * d, a[1] + dy * t + ny * d];
  });
}

export const lengthOf = (points: readonly Point[]) =>
  points
    .slice(1)
    .reduce(
      (sum, [x, y], i) => sum + Math.hypot(x - points[i][0], y - points[i][1]),
      0,
    );
