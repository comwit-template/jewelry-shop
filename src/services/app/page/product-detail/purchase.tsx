"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import type { ProductView, SkuView } from "@/lib/commerce";
import { useCart } from "@/services/app/state/cart";
import { useUser } from "@/services/app/state/user";
import { Button } from "@/lib/components/ui/button";
import { QuantityStepper } from "@/lib/components/quantity-stepper";
import { Alert } from "@/lib/components/ui/alert";
import {
  BottomSheet,
  BottomSheetContent,
  BottomSheetHeader,
  BottomSheetTitle,
} from "@/lib/components/ui/bottom-sheet";

const canSell = (sku: SkuView) => sku.active && sku.available > 0;
/** SKU 의 옵션을 이름별로 묶는다. 옵션이 없는 상품은 빈 목록이다. */
const axesOf = (product: ProductView) => {
  const axes = new Map<string, string[]>();
  for (const { options } of product.skus)
    for (const { name, value } of options) {
      const values = axes.get(name) ?? [];
      if (!values.includes(value)) axes.set(name, [...values, value]);
    }
  return [...axes];
};
const matches = (sku: SkuView, picked: Record<string, string>) =>
  Object.entries(picked).every(([name, value]) =>
    sku.options.some(
      (option) => option.name === name && option.value === value,
    ),
  );

/** 관리자가 옵션 값에 연결한 사진. 모든 값에 사진이 있으면 글자 대신 사진으로 고른다. */
const photoOf = (product: ProductView, value: string) =>
  product.detail.swatches.find((swatch) => swatch.value === value)?.image;

export function Purchase({
  product,
  mobile,
  onSelect,
}: {
  product: ProductView;
  mobile: boolean;
  onSelect?(sku: SkuView): void;
}) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [picked, setPicked] = useState<Record<string, string>>({});
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  const cart = useCart((s) => ({
    busy: s.isSaving,
    error: s.error,
    actions: s.actions,
  }));
  const me = useUser((s) => s.me.data);
  const axes = axesOf(product);
  const ready = axes.every(([name]) => picked[name]);
  const sku = ready
    ? product.skus.find((item) => matches(item, picked))
    : undefined;
  const max = sku ? Math.min(99, sku.available) : 1;
  const canBuy = product.skus.some(canSell);
  const blocked =
    !sku || !canSell(sku) || cart.busy || quantity < 1 || quantity > max;

  function pick(name: string, value: string) {
    const next = { ...picked, [name]: value };
    setPicked(next);
    setQuantity(1);
    setAdded(false);
    const found = product.skus.find((item) => matches(item, next));
    if (found && axes.every(([axis]) => next[axis])) onSelect?.(found);
  }
  async function submit(buy: boolean) {
    if (!sku || blocked) return;
    if (await cart.actions.add(sku.id, quantity)) {
      setAdded(true);
      setOpen(false);
      if (buy) router.push("/cart");
    }
  }
  const notice = added && (
    <p role="status" className="shop-added">
      장바구니에 담았습니다. <Link href="/cart">장바구니 보기</Link>
    </p>
  );
  const options = (
    <div className="shop-options">
      {axes.map(([name, values]) => (
        <fieldset key={name} disabled={cart.busy}>
          <legend>{name === "길이" ? "구매할 길이" : name}</legend>
          <div
            className={
              values.every((value) => photoOf(product, value))
                ? "shop-photo-choice"
                : "shop-choice"
            }
          >
            {values.map((value) => {
              const photo = values.every((v) => photoOf(product, v))
                ? photoOf(product, value)
                : undefined;
              return (
                <Button
                  key={value}
                  variant="plain"
                  size="none"
                  aria-pressed={picked[name] === value}
                  disabled={
                    !product.skus.some(
                      (item) =>
                        canSell(item) &&
                        matches(item, { ...picked, [name]: value }),
                    )
                  }
                  onClick={() => pick(name, value)}
                >
                  {photo && <img src={photo} alt="" />}
                  {value}
                </Button>
              );
            })}
          </div>
        </fieldset>
      ))}
      <div className="shop-quantity">
        <span>수량</span>
        <QuantityStepper
          label={product.name}
          value={quantity}
          max={max}
          disabled={!sku || cart.busy}
          onChange={setQuantity}
        />
      </div>
      {cart.error && <Alert tone="destructive">{cart.error}</Alert>}
      {!mobile && notice}
      {!me ? (
        <Button asChild size="lg">
          <Link href="/login">로그인하고 구매하기</Link>
        </Button>
      ) : (
        <div className="shop-purchase-actions">
          <Button
            size="lg"
            variant="outline"
            disabled={blocked}
            onClick={() => void submit(false)}
          >
            장바구니 담기
          </Button>
          <Button
            size="lg"
            disabled={blocked}
            onClick={() => void submit(true)}
          >
            담고 장바구니로
          </Button>
        </div>
      )}
    </div>
  );
  if (!mobile) return options;
  return (
    <>
      {notice}
      <div className="shop-buy-bar">
        <span>{product.priceLabel}</span>
        <Button size="lg" disabled={!canBuy} onClick={() => setOpen(true)}>
          {!canBuy ? "품절" : axes.length ? "옵션 선택" : "수량 선택"}
        </Button>
      </div>
      <BottomSheet open={open} onOpenChange={setOpen}>
        <BottomSheetContent>
          <BottomSheetHeader>
            <BottomSheetTitle>{product.name}</BottomSheetTitle>
          </BottomSheetHeader>
          <div className="min-h-0 overflow-y-auto px-5 pb-6">{options}</div>
        </BottomSheetContent>
      </BottomSheet>
    </>
  );
}
