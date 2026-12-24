import type { Query } from "@comwit/state";
import type { CartView } from "@/lib/commerce";
export type * from "@/lib/commerce";
export type CartState = {
  cart: Query<CartView | null, string>;
  isSaving: boolean;
  error: string | null;
};
export type CartActions = {
  add(skuId: string, quantity: number): Promise<boolean>;
  /** 여러 상품을 한 개씩 한 번에 담는다. */
  addAll(skuIds: string[]): Promise<boolean>;
  setQuantity(skuId: string, quantity: number): Promise<void>;
  refresh(): Promise<void>;
};
