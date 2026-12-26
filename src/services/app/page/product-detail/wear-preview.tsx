"use client";
import { useMemo, useState } from "react";
import { Button } from "@/lib/components/ui/button";
import type { ProductView, SkuView } from "@/lib/commerce";
import { fingers, lengthOfSku, partOf, type Layer } from "@/lib/fitting";
import { FittingPhoto } from "@/services/app/_components/fitting-photo";
import { useCatalog } from "@/services/app/state/catalog";

/** 상세페이지에서 바로 보는 착용 모습. 길이 옵션이 있으면 길이를 바꿔 가며 본다. */
export function WearPreview({
  product,
  sku,
}: {
  product: ProductView;
  sku?: SkuView;
}) {
  const wear = product.detail.wear;
  const home = useCatalog((s) => s.home.suspend()).data;
  const [own, setOwn] = useState<{ after?: string; id: string }>();
  // 구매 옵션을 새로 고르면 그 길이를 따라가고, 여기서 누르면 여기 것을 따른다.
  const id = own && own.after === sku?.id ? own.id : sku?.id;
  const shown = product.skus.find((item) => item.id === id) ?? product.skus[0];
  const layers = useMemo<Layer[]>(
    () =>
      wear && shown
        ? [
            {
              product,
              sku: shown,
              spot: wear.place === "finger" ? fingers[0] : wear.place,
            },
          ]
        : [],
    [product, shown, wear],
  );
  const photo = home?.fitting?.find(
    ({ part }) => wear && part === partOf(wear.place),
  );
  if (!photo || !layers.length) return null;
  const lengths = product.skus.filter((item) => lengthOfSku(item) > 0);
  return (
    <section className="shop-wear">
      <div className="shop-wear-frame">
        <FittingPhoto
          photo={photo}
          layers={layers}
          label={`${product.name} 착용 모습`}
        />
      </div>
      {lengths.length > 1 && (
        <>
          <div
            className="shop-wear-lengths"
            role="group"
            aria-label="길이 미리보기"
          >
            <span>길이 미리보기</span>
            {lengths.map((item) => (
              <Button
                variant="plain"
                size="none"
                key={item.id}
                aria-pressed={item.id === shown.id}
                onClick={() => setOwn({ after: sku?.id, id: item.id })}
              >
                {lengthOfSku(item)}
                <small>cm</small>
              </Button>
            ))}
          </div>
          <p className="text-center text-body-sm" aria-live="polite">
            구매할 길이 ·{" "}
            {sku && lengthOfSku(sku)
              ? `${lengthOfSku(sku)}cm`
              : "옵션에서 선택"}
          </p>
        </>
      )}
    </section>
  );
}
