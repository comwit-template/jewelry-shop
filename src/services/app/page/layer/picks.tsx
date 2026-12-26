"use client";
import { useRef } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { XIcon } from "@comwit/ui/icons";
import { formatMoney, type ProductView } from "@/lib/commerce";
import { Alert } from "@/lib/components/ui/alert";
import { Button } from "@/lib/components/ui/button";
import type { Layer } from "@/lib/fitting";
import { useCart } from "@/services/app/state/cart";
import { useUser } from "@/services/app/state/user";

/** 고른 조합. 길이와 호수를 바꾸고 한 번에 담는다. */
export function LayerPicks({
  layers,
  onSku,
  onRemove,
}: {
  layers: Layer[];
  onSku(productId: string, skuId: string): void;
  onRemove(product: ProductView): void;
}) {
  const picks = useRef<HTMLUListElement>(null);
  const router = useRouter();
  const me = useUser((s) => s.me.data);
  const cart = useCart((s) => ({
    busy: s.isSaving,
    error: s.error,
    actions: s.actions,
  }));
  const total = layers.reduce((sum, { sku }) => sum + sku.price, 0);
  return (
    <>
      <ul ref={picks} className="shop-layer-picks" aria-label="선택 상품 전체">
        {layers.map(({ product, sku }) => (
          <li key={product.id}>
            <Link href={`/products/${product.id}`}>{product.name}</Link>
            {product.skus.length > 1 && (
              <div
                className="shop-choice"
                role="group"
                aria-label={`${product.name} ${sku.options[0]?.name ?? "옵션"}`}
              >
                {product.skus.map((item) => (
                  <Button
                    variant="plain"
                    size="none"
                    key={item.id}
                    aria-pressed={item.id === sku.id}
                    disabled={!item.active || item.available < 1}
                    onClick={() => onSku(product.id, item.id)}
                  >
                    {item.options.map(({ value }) => value).join(" ")}
                  </Button>
                ))}
              </div>
            )}
            <span className="shop-layer-price">{sku.priceLabel}</span>
            <Button
              variant="plain"
              size="none"
              className="shop-layer-remove"
              aria-label={`${product.name} 빼기`}
              onClick={() => onRemove(product)}
            >
              <XIcon aria-hidden="true" />
            </Button>
          </li>
        ))}
      </ul>
      {cart.error && <Alert tone="destructive">{cart.error}</Alert>}
      <div className="shop-buy-bar" data-inline="">
        <span>
          <b>{formatMoney(total)}</b>
          <small>
            {layers.length ? (
              <Button
                variant="plain"
                size="none"
                className="underline underline-offset-4"
                onClick={() =>
                  picks.current?.scrollIntoView({ block: "start" })
                }
              >
                선택 상품 {layers.length}개 보기
              </Button>
            ) : (
              "선택 상품 없음"
            )}
          </small>
        </span>
        {me ? (
          <Button
            size="lg"
            disabled={
              !layers.length ||
              cart.busy ||
              layers.some(({ sku }) => !sku.active || sku.available < 1)
            }
            onClick={async () => {
              if (await cart.actions.addAll(layers.map(({ sku }) => sku.id)))
                router.push("/cart");
            }}
          >
            선택 상품 모두 담기
          </Button>
        ) : (
          <Button asChild size="lg">
            <Link href="/login">로그인하고 담기</Link>
          </Button>
        )}
      </div>
    </>
  );
}
