import type { ProductView } from "@/lib/commerce";
import type { FittingPart, FittingSpot } from "@/lib/storefront";

export type LayerPick = {
  productId: string;
  skuId: string;
  spot: FittingSpot;
};
export type LayerState = {
  part: FittingPart;
  /** 부위마다 고른 바탕 사진의 순서. */
  photos: Record<FittingPart, number>;
  /** 아직 아무것도 고르지 않았으면 null. 화면이 처음 조합을 채운다. */
  picks: LayerPick[] | null;
};
export type LayerActions = {
  start(picks: LayerPick[]): void;
  /** 상품 상세에서 넘어온 상품을 지금 조합에 더한다. `taken` 은 이미 걸친 줄의 길이(cm)다. */
  bring(product: ProductView, taken: number[], skuId?: string): void;
  openPart(part: FittingPart): void;
  choosePhoto(part: FittingPart, index: number): void;
  toggle(product: ProductView, taken: number[]): void;
  setSku(productId: string, skuId: string): void;
  setSpot(productId: string, spot: FittingSpot): void;
};
