"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useHydrated } from "@/lib/use-hydrated";
import { useCart } from "@/services/app/state/cart";
import { useCheckout } from "@/services/app/state/checkout";
import { useUser } from "@/services/app/state/user";
import { Button } from "@/lib/components/ui/button";
import { OrderLines } from "./order-lines";

/** 견본 상점의 주문서. 배송지와 결제를 묻지 않고 이 브라우저에만 주문을 남긴다. */
export function SampleCheckout() {
  const router = useRouter();
  const shopper = useUser((s) => s.me.data);
  const { cart, cartActions } = useCart((s) => ({
    cart: shopper ? s.cart.load(shopper.id) : s.cart,
    cartActions: s.actions,
  }));
  const { actions, pending, error } = useCheckout((s) => ({
    actions: s.actions,
    pending: s.isSaving,
    error: s.error,
  }));
  const hydrated = useHydrated();
  if (!hydrated) return null;
  if (cart.isError)
    return (
      <p role="alert">
        장바구니를 불러오지 못했습니다.{" "}
        <Link href="/cart">장바구니로 돌아가기</Link>
      </p>
    );
  if (!cart.data) return <p role="status">주문서를 불러오는 중입니다.</p>;
  if (!cart.data.items.length)
    return (
      <div className="mx-auto max-w-xl space-y-5 px-5 py-12">
        <Link href="/cart">장바구니로 돌아가기</Link>
      </div>
    );
  return (
    <section className="shop-checkout">
      <h1 className="shop-page-title">주문서</h1>
      <OrderLines items={cart.data.items} shippingFee={cart.data.shippingFee} />
      <p className="rounded-card bg-muted p-4 text-body-sm">
        주문 내역은 이 브라우저에만 저장합니다. 판매자에게 주문을 보내지 않으며
        실제 결제나 배송은 없습니다.
      </p>
      {error && <p role="alert">{error}</p>}
      <Button
        className="w-full"
        size="lg"
        disabled={pending || cart.data.items.some((line) => !line.purchasable)}
        onClick={async () => {
          const id = await actions.placeSample();
          if (!id) return;
          router.replace("/account/orders/" + id);
          await cartActions.refresh();
        }}
      >
        {cart.data.totalLabel} 견본 주문 저장
      </Button>
    </section>
  );
}
