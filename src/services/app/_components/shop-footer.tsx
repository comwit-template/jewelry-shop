import { shopInfo } from "@/lib/shop-info";
import { sampleShop } from "@/lib/shop-mode";

/** 가게 정보. 내용은 `src/lib/shop-info.ts` 에서 고친다. */
export function ShopFooter() {
  if (sampleShop)
    return (
      <footer className="shop-footer">
        <strong>{shopInfo.name}</strong>
        <p>실제 주문 접수와 결제, 배송은 없습니다.</p>
      </footer>
    );
  return (
    <footer className="shop-footer">
      <strong>{shopInfo.name}</strong>
      <p>
        {shopInfo.phone} · {shopInfo.email}
        {shopInfo.hours && (
          <>
            <br />
            {shopInfo.hours}
          </>
        )}
      </p>
      <p>
        {shopInfo.company} · 대표 {shopInfo.owner}
        <br />
        사업자등록번호 {shopInfo.businessNumber}
        <br />
        통신판매업 {shopInfo.mailOrderNumber}
        <br />
        {shopInfo.address}
      </p>
    </footer>
  );
}
