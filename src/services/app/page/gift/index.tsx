"use client";
import { Suspense } from "react";
import { useMobile } from "@comwit/ui";
import { Skeleton } from "@/lib/components/ui/skeleton";
import { storefrontText as text } from "@/lib/ui-text";
import { useCatalog } from "@/services/app/state/catalog";
import { Purchase } from "@/services/app/page/product-detail/purchase";

/** 선물 포장. 관리자에서 고른 포장 상품을 보여 준다. */
export default function GiftPage() {
  return (
    <Suspense fallback={<Skeleton className="aspect-[4/5] w-full" />}>
      <Gift />
    </Suspense>
  );
}

function Gift() {
  const { isMobile } = useMobile();
  const wrap = useCatalog((s) => s.home.suspend()).data?.wrap;
  if (!wrap) return <p className="shop-empty">{text.gift.empty}</p>;
  // 옵션에 연결한 사진은 고르는 자리에 나오고, 나머지 첫 장을 크게 보여 준다.
  const cover =
    wrap.images.find(
      ({ url }) => !wrap.detail.swatches.some(({ image }) => image === url),
    ) ?? wrap.images[0];
  return (
    <main className="shop-gift" data-mobile={isMobile || undefined}>
      {cover && (
        <img
          className="shop-gift-cover"
          src={cover.url}
          width={cover.width}
          height={cover.height}
          alt=""
        />
      )}
      <section className="shop-gift-side">
        <h1>{wrap.name}</h1>
        <p className="shop-price">{wrap.priceLabel}</p>
        <p className="shop-description">{wrap.description}</p>
        {!isMobile && <Purchase product={wrap} mobile={false} />}
      </section>
      {isMobile && <Purchase product={wrap} mobile />}
    </main>
  );
}
