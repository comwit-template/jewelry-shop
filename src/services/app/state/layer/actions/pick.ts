import { action } from "@comwit/state";
import type { ProductView } from "@/lib/commerce";
import { fingers, lengthOfSku, partOf } from "@/lib/fitting";
import type { FittingPart, FittingSpot } from "@/lib/storefront";
import { layer } from "../model";
import type { LayerActions, LayerPick } from "../types";

/** 자리마다 함께 걸 수 있는 개수. 넘치면 먼저 고른 것을 뺀다. */
const ROOM = { neck: 3, wrist: 2, finger: 4, lobe: 1, rim: 1 } as const;

function place(
  picks: LayerPick[],
  product: ProductView,
  taken: ReadonlySet<number>,
  skuId?: string,
) {
  const at = product.detail.wear?.place;
  const open = product.skus.filter((item) => item.active && item.available > 0);
  // 같은 길이로 포개지지 않게, 이미 걸친 줄과 길이가 다른 옵션을 먼저 고른다.
  const sku =
    product.skus.find(({ id }) => id === skuId) ??
    open.find((item) => !taken.has(lengthOfSku(item))) ??
    open[0];
  if (!at || !sku) return picks;
  const others = picks.filter(({ productId }) => productId !== product.id);
  const spots: FittingSpot[] = at === "finger" ? [...fingers] : [at];
  const same = others.filter(({ spot }) => spots.includes(spot));
  const kept =
    same.length < ROOM[at] ? others : others.filter((pick) => pick !== same[0]);
  const spot =
    spots.find((id) => at !== "finger" || !kept.some((p) => p.spot === id)) ??
    spots[0];
  return [...kept, { productId: product.id, skuId: sku.id, spot }];
}

export const pickActions = action<LayerActions>(({ state }) => {
  class PickActions {
    private model = state(layer);
    start(picks: LayerPick[]) {
      this.model.picks ??= picks;
    }
    bring(product: ProductView, taken: number[], skuId?: string) {
      this.model.picks = place(
        this.model.picks ?? [],
        product,
        new Set(taken),
        skuId,
      );
      if (product.detail.wear)
        this.model.part = partOf(product.detail.wear.place);
    }
    openPart(part: FittingPart) {
      this.model.part = part;
    }
    choosePhoto(part: FittingPart, index: number) {
      this.model.photos = { ...this.model.photos, [part]: index };
    }
    toggle(product: ProductView, taken: number[]) {
      const picks = this.model.picks ?? [];
      this.model.picks = picks.some((pick) => pick.productId === product.id)
        ? picks.filter((pick) => pick.productId !== product.id)
        : place(picks, product, new Set(taken));
    }
    setSku(productId: string, skuId: string) {
      this.model.picks = (this.model.picks ?? []).map((pick) =>
        pick.productId === productId ? { ...pick, skuId } : pick,
      );
    }
    /** 그 손가락에 다른 반지가 있으면 자리를 맞바꾼다. */
    setSpot(productId: string, spot: FittingSpot) {
      const picks = this.model.picks ?? [];
      const mine = picks.find((pick) => pick.productId === productId);
      if (!mine) return;
      this.model.picks = picks.map((pick) =>
        pick === mine
          ? { ...pick, spot }
          : pick.spot === spot
            ? { ...pick, spot: mine.spot }
            : pick,
      );
    }
  }
  return new PickActions();
});
