"use client";
import { commerceText } from "@/lib/ui-text";
import { formatMoney, type CartView } from "@/lib/commerce";

/** 주문서의 상품과 배송비. 실제 주문서와 견본 주문서가 함께 쓴다. */
export function OrderLines({
  items,
  shippingFee,
}: Pick<CartView, "items" | "shippingFee">) {
  return (
    <div className="shop-order-lines">
      {items.map((line) => (
        <div key={line.skuId}>
          <span className="shop-cart-photo">
            {line.image && (
              <img
                src={line.image.thumb ?? line.image.url}
                width={line.image.width}
                height={line.image.height}
                alt=""
              />
            )}
          </span>
          <span>
            {line.name}
            <small>
              {[line.optionLabel, `${line.quantity}개`]
                .filter((label) => label !== commerceText.defaultOption)
                .join(" · ")}
            </small>
          </span>
          <b>{formatMoney(line.unitPrice * line.quantity)}</b>
        </div>
      ))}
      <div>
        <span>배송비</span>
        <b>{shippingFee ? formatMoney(shippingFee) : "무료"}</b>
      </div>
    </div>
  );
}
