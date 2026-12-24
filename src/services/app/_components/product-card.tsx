"use client";

import Link from "next/link";
import type { ProductView } from "@/lib/commerce";
import { Skeleton } from "@/lib/components/ui/skeleton";

/**
 * 상품 카드(목록·홈 공용). 배경이 투명한 상품 사진을 종이 위에 그대로 놓고, PC 에서 가리키면 둘째 사진(착용)이 나온다.
 * 정식 상세 주소로 가는 평범한 `<Link>` 다 — 클릭 액션이 없다. 상세는 detail 모델의 `seed` 가 list 캐시에서 이 항목을 찾아
 * 바로 그린다(state.ai.md → Detail seed).
 */
export function ProductCard({ product }: { product: ProductView }) {
  const [image, worn] = product.images;
  const soldOut = !product.skus.some((sku) => sku.active && sku.available > 0);
  return (
    <Link href={`/products/${product.id}`} className="shop-card">
      <span className="shop-card-photo">
        {image ? (
          <img
            src={image.thumb ?? image.url}
            width={image.width}
            height={image.height}
            alt=""
            loading="lazy"
            decoding="async"
          />
        ) : null}
        {worn ? (
          <img
            src={worn.thumb ?? worn.url}
            width={worn.width}
            height={worn.height}
            alt=""
            loading="lazy"
            decoding="async"
          />
        ) : null}
      </span>
      <span className="shop-card-name">{product.name}</span>
      <span className="shop-card-price">
        {soldOut ? "품절" : product.priceLabel}
      </span>
    </Link>
  );
}

/** ProductCard 와 같은 자리·크기의 뼈대. 목록·홈 Suspense fallback 이 쓴다. */
export function ProductCardBones() {
  return (
    <div aria-hidden>
      <Skeleton className="aspect-[4/5] w-full" />
      <Skeleton className="mx-auto mt-3 h-4 w-1/2" />
      <Skeleton className="mx-auto mt-2 h-4 w-1/3" />
    </div>
  );
}
