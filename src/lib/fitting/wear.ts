import type { ProductView, SkuView, Wear, WearPlace } from "@/lib/commerce";
import {
  fittingSpots,
  type FittingPart,
  type FittingPhoto,
  type FittingSpot,
} from "@/lib/storefront";
import { band, drape, type Point } from "./drape";
import { drawChain, withShadow } from "./draw";

/** 겹쳐 보기에 얹은 상품 하나. */
export type Layer = { product: ProductView; sku: SkuView; spot: FittingSpot };

export const partOf = (place: WearPlace): FittingPart =>
  place === "neck"
    ? "neck"
    : place === "lobe" || place === "rim"
      ? "ear"
      : "hand";

/** 반지를 끼울 수 있는 손가락. 앞에서부터 빈 손가락을 찾는다. */
export const fingers = [
  "ring",
  "middle",
  "index",
  "pinky",
] as const satisfies (typeof fittingSpots.hand)[number][];

/** 옵션 값에서 읽은 줄 길이(cm). 길이 옵션이 없으면 0 이다. */
export function lengthOfSku(sku: Pick<SkuView, "options">) {
  for (const { value } of sku.options) {
    const found = /^(\d+(?:\.\d+)?)\s*cm$/i.exec(value);
    if (found) return Number(found[1]);
  }
  return 0;
}

/** 목 뒤로 넘어가 보이지 않는 줄은 목 폭의 1.2배로 보고, 앞으로 휘어 짧아 보이는 만큼을 10퍼센트로 본다. */
const BEHIND_NECK = 1.2;
const FACING = 0.9;

/** 줄이 지나는 길. 사진 폭과 실제 길이의 비율로 계산해 40cm 와 50cm 의 차이가 사진에서도 같다. */
export function chainPath(
  photo: Pick<FittingPhoto, "width">,
  [a, b]: readonly [Point, Point],
  wear: Pick<Wear, "place" | "piece">,
  length: number,
  photoWidth: number,
): Point[] {
  const unit = photoWidth / photo.width;
  if (wear.place !== "neck")
    return band(a, b, unit * (0.45 + Math.max(0, length - 16) * 0.32));
  const span = Math.hypot(b[0] - a[0], b[1] - a[1]);
  const visible = ((length || 45) * unit - span * BEHIND_NECK) * FACING;
  return drape(a, b, visible, wear.piece ? unit * 5 : 0);
}

type Drawing = {
  photo: FittingPhoto;
  size: { width: number; height: number };
  wear: Wear;
  spot: FittingSpot;
  length: number;
  /** 같은 손목에 여러 개를 찼을 때의 순서. */
  order: number;
  images: ReadonlyMap<string, HTMLImageElement>;
};

/** 상품 하나를 사진 위에 그린다. */
export function drawWear(
  ctx: CanvasRenderingContext2D,
  { photo, size, wear, spot, length, order, images }: Drawing,
) {
  const place = photo.spots.find(({ id }) => id === spot);
  if (!place) return;
  const unit = size.width / photo.width;
  const mm = unit / 10;
  const shift = spot === "wrist" ? order * unit * 0.95 : 0;
  const at = ([x, y]: readonly [number, number]): Point => [
    x * size.width,
    y * size.height + shift,
  ];
  const [a, b] = [at(place.a), at(place.b)];
  const span = Math.hypot(b[0] - a[0], b[1] - a[1]);
  const angle = span ? Math.atan2(b[1] - a[1], b[0] - a[0]) : 0;
  const chain = wear.chain && images.get(wear.chain.url);
  const piece = wear.piece && images.get(wear.piece.url);
  const thickness = Math.max(1.4, wear.thickness * mm);

  withShadow(
    ctx,
    chain ? Math.min(6, thickness) : Math.min(7, mm * 2.2),
    (c) => {
      let hang: Point = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
      if (chain) {
        const path = chainPath(photo, [a, b], wear, length, size.width);
        drawChain(c, chain, path, thickness);
        hang = path[path.length >> 1];
      }
      if (!piece) return;
      const ratio = piece.naturalHeight / piece.naturalWidth;
      const wraps = !chain && spot !== "lobe";
      const width = wraps && span ? span * 1.05 : wear.width * mm;
      const height = width * ratio;
      c.save();
      if (chain) c.translate(hang[0], hang[1] - thickness * 0.2);
      else c.translate(...hang);
      if (wraps) c.rotate(angle);
      // 매단 것은 위쪽을 걸고, 감는 것은 가운데를 맞춘다.
      const top = chain ? 0 : wraps ? -height / 2 : -width / 2;
      c.drawImage(piece, -width / 2, top, width, height);
      c.restore();
    },
  );
}

/** 처음 열었을 때의 조합: 가장 짧은 민 줄 하나와 가장 긴 펜던트 하나. */
export function firstLayers(products: ProductView[]): Layer[] {
  const open = (product: ProductView) =>
    product.skus
      .filter((sku) => sku.active && sku.available > 0)
      .toSorted((a, b) => lengthOfSku(a) - lengthOfSku(b));
  const necks = products.filter(
    (product) => product.detail.wear?.place === "neck" && open(product).length,
  );
  const plain = necks.find((product) => !product.detail.wear?.piece);
  const charm = necks.find((product) => product.detail.wear?.piece);
  return [
    ...(plain ? [{ product: plain, sku: open(plain)[0] }] : []),
    ...(charm ? [{ product: charm, sku: open(charm).at(-1)! }] : []),
  ].map((layer) => ({ ...layer, spot: "neck" as const }));
}
