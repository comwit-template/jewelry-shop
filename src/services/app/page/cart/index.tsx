"use client";
import { commerceText } from "@/lib/ui-text";
import Link from "next/link";
import { useCart } from "@/services/app/state/cart";
import { useUser } from "@/services/app/state/user";
import { useHydrated } from "@/lib/use-hydrated";
import { AppScreen } from "@/lib/components/ui/app-screen";
import { Button } from "@/lib/components/ui/button";
import { Alert } from "@/lib/components/ui/alert";
import { QuantityStepper } from "@/lib/components/quantity-stepper";
import { formatMoney } from "@/lib/commerce";
import { Plus } from "lucide-react";
import { useCatalog } from "@/services/app/state/catalog";
import { optionPhoto } from "@/services/app/page/product-detail/option-photo";
export default function Cart() {
  const me = useUser((s) => s.me.data);
  return (
    <AppScreen bar="tab" title="장바구니">
      <main className="shop-section">
        <h1 className="shop-page-title">장바구니</h1>
        {me ? (
          <CartItems userId={me.id} />
        ) : (
          <Button asChild>
            <Link href="/login">로그인하고 장바구니 보기</Link>
          </Button>
        )}
      </main>
    </AppScreen>
  );
}
function CartItems({ userId }: { userId: string }) {
  const state = useCart((s) => ({
    cart: s.cart.load(userId),
    error: s.error,
    busy: s.isSaving,
    actions: s.actions,
  }));
  // 상단 막대가 먼저 장바구니를 읽어 두면 서버가 그린 첫 화면과 달라진다.
  const hydrated = useHydrated();
  const cart = hydrated ? state.cart.data : null;
  if (hydrated && state.cart.isError)
    return (
      <Alert tone="destructive">
        장바구니를 불러오지 못했습니다.
        <Button onClick={() => void state.actions.refresh()}>다시 시도</Button>
      </Alert>
    );
  if (!cart) return <p role="status">장바구니를 불러오는 중…</p>;
  return (
    <>
      {state.error && <Alert tone="destructive">{state.error}</Alert>}
      {cart.items.length === 0 ? (
        <div className="shop-empty">
          <p>장바구니가 비어 있습니다.</p>
          <Button asChild size="lg">
            <Link href="/products">상품 둘러보기</Link>
          </Button>
        </div>
      ) : (
        <div className="shop-cart">
          <div>
            <ul className="shop-cart-list">
              {cart.items.map((item) => (
                <li key={item.skuId}>
                  <Link
                    href={`/products/${item.productId}`}
                    className="shop-cart-photo"
                  >
                    {item.image && (
                      <img
                        src={item.image.thumb ?? item.image.url}
                        width={item.image.width}
                        height={item.image.height}
                        alt=""
                      />
                    )}
                  </Link>
                  <div>
                    <h2>
                      <Link href={`/products/${item.productId}`}>
                        {item.name}
                      </Link>
                    </h2>
                    {item.optionLabel !== commerceText.defaultOption && (
                      <p>{item.optionLabel}</p>
                    )}
                    {!item.purchasable && (
                      <p className="text-destructive">품절 또는 구매 불가</p>
                    )}
                    <QuantityStepper
                      label={`${item.name} 수량`}
                      value={item.quantity}
                      max={Math.min(99, item.available)}
                      disabled={state.busy}
                      onChange={(quantity) =>
                        void state.actions.setQuantity(item.skuId, quantity)
                      }
                    />
                  </div>
                  <div className="shop-cart-side">
                    <strong>
                      {formatMoney(item.unitPrice * item.quantity)}
                    </strong>
                    <Button
                      variant="plain"
                      size="none"
                      disabled={state.busy}
                      aria-label={`${item.name} 삭제`}
                      onClick={() =>
                        void state.actions.setQuantity(item.skuId, 0)
                      }
                    >
                      삭제
                    </Button>
                  </div>
                </li>
              ))}
            </ul>
            <WrapOffer inCart={cart.items.map((item) => item.productId)} />
          </div>
          <div className="shop-cart-total">
            <dl>
              <div>
                <dt>상품</dt>
                <dd>{formatMoney(cart.subtotal)}</dd>
              </div>
              <div>
                <dt>배송비</dt>
                <dd>
                  {cart.shippingFee ? formatMoney(cart.shippingFee) : "무료"}
                </dd>
              </div>
              <div>
                <dt>합계</dt>
                <dd>{cart.totalLabel}</dd>
              </div>
            </dl>
            {state.busy || cart.items.some((item) => !item.purchasable) ? (
              <Button disabled size="lg">
                주문서 보기
              </Button>
            ) : (
              <Button asChild size="lg">
                <Link href="/checkout">주문서 보기</Link>
              </Button>
            )}
          </div>
        </div>
      )}
    </>
  );
}

/** 아직 담지 않은 선물 포장을 고른 옵션으로 바로 더한다. */
function WrapOffer({ inCart }: { inCart: string[] }) {
  const wrap = useCatalog((s) => s.home.load()).data?.wrap;
  const cart = useCart((s) => ({ busy: s.isSaving, actions: s.actions }));
  if (!wrap || inCart.includes(wrap.id)) return null;
  return (
    <section className="shop-wrap-offer" aria-label={wrap.name}>
      <h2>
        {wrap.name} <small>{wrap.priceLabel}</small>
      </h2>
      <ul>
        {wrap.skus.map((sku) => {
          const url = optionPhoto(wrap, sku) ?? wrap.images[0]?.url;
          return (
            <li key={sku.id}>
              <Button
                variant="plain"
                size="none"
                disabled={cart.busy || !sku.active || sku.available < 1}
                onClick={() => void cart.actions.add(sku.id, 1)}
              >
                {url && <img src={url} alt="" />}
                <span>
                  {sku.options.map(({ value }) => value).join(" ") || wrap.name}
                </span>
                <Plus aria-hidden="true" />
              </Button>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
