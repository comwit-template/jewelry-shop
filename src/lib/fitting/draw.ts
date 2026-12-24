import { lengthOf, type Point } from "./drape";

/** 사진으로 찍은 곧은 줄을 곡선을 따라 잘게 잘라 붙인다. 줄이 좌우로 이어지는 사진이어야 한다. */
export function drawChain(
  ctx: CanvasRenderingContext2D,
  strip: HTMLImageElement,
  points: readonly Point[],
  thickness: number,
) {
  const scale = thickness / strip.naturalHeight;
  const tile = strip.naturalWidth * scale;
  const total = lengthOf(points);
  // 마지막 고리가 잘리지 않게 사진 폭을 곡선에 맞춰 조금 늘이거나 줄인다.
  const step = Math.max(0.75, thickness / 5);
  let travelled = 0;
  let next = 0;
  for (let i = 1; i < points.length; i++) {
    const [x0, y0] = points[i - 1];
    const [x1, y1] = points[i];
    const size = Math.hypot(x1 - x0, y1 - y0);
    const angle = Math.atan2(y1 - y0, x1 - x0);
    while (next <= travelled + size && next < total) {
      const t = size ? (next - travelled) / size : 0;
      const source = ((next % tile) / tile) * strip.naturalWidth;
      const width = Math.min(
        step / scale + 1.2 / scale,
        strip.naturalWidth - source,
      );
      ctx.save();
      ctx.translate(x0 + (x1 - x0) * t, y0 + (y1 - y0) * t);
      ctx.rotate(angle);
      ctx.drawImage(
        strip,
        source,
        0,
        width,
        strip.naturalHeight,
        0,
        -thickness / 2,
        width * scale,
        thickness,
      );
      ctx.restore();
      next += step;
    }
    travelled += size;
  }
}

/** 줄과 조각이 살에 떨구는 그림자. `paint` 를 흐리게 한 번 그린 뒤 그 위에 또렷하게 다시 그린다. */
export function withShadow(
  ctx: CanvasRenderingContext2D,
  size: number,
  paint: (ctx: CanvasRenderingContext2D) => void,
) {
  const { canvas } = ctx;
  const layer = document.createElement("canvas");
  layer.width = canvas.width;
  layer.height = canvas.height;
  const own = layer.getContext("2d");
  if (!own) return;
  own.setTransform(ctx.getTransform());
  own.imageSmoothingQuality = "high";
  paint(own);
  ctx.save();
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  const ratio = canvas.width / (canvas.clientWidth || canvas.width);
  ctx.shadowColor = "rgba(38, 22, 14, 0.42)";
  ctx.shadowBlur = size * 1.6 * ratio;
  ctx.shadowOffsetX = size * 0.35 * ratio;
  ctx.shadowOffsetY = size * 0.9 * ratio;
  ctx.drawImage(layer, 0, 0);
  ctx.restore();
}
