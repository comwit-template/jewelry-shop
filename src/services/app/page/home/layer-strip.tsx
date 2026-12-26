"use client";
import Link from "next/link";
import { useMemo, useState } from "react";
import { Button } from "@/lib/components/ui/button";
import { firstLayers, lengthOfSku } from "@/lib/fitting";
import type { StorefrontView } from "@/lib/storefront";
import { storefrontText as text } from "@/lib/ui-text";
import { FittingPhoto } from "@/services/app/_components/fitting-photo";

/** 홈에서 바로 만져 보는 겹쳐 보기. 짧은 줄의 길이를 바꾸면 사진의 줄이 늘어난다. */
export function LayerStrip({ home }: { home: StorefrontView }) {
  const photo = home.fitting.find(({ part }) => part === "neck");
  const first = useMemo(
    () => firstLayers(home.collections.flatMap(({ products }) => products)),
    [home.collections],
  );
  const [skuId, setSkuId] = useState<string>();
  const [line] = first;
  const skus = line?.product.skus.filter((sku) => lengthOfSku(sku) > 0) ?? [];
  const chosen = skus.find(({ id }) => id === skuId) ?? line?.sku;
  const layers = useMemo(
    () =>
      first.map((layer, i) =>
        i || !chosen ? layer : { ...layer, sku: chosen },
      ),
    [first, chosen],
  );
  if (!photo || !line) return null;
  return (
    <section className="shop-layer-strip">
      <FittingPhoto
        photo={photo}
        layers={layers}
        label={`겹쳐 건 모습: ${layers.map(({ product }) => product.name).join(", ")}`}
      >
        <div
          className="shop-wear-lengths"
          role="group"
          aria-label="길이 미리보기"
        >
          {skus.map((sku) => (
            <Button
              variant="plain"
              size="none"
              key={sku.id}

              aria-pressed={sku.id === chosen?.id}
              onClick={() => setSkuId(sku.id)}
            >
              {lengthOfSku(sku)}
              <small>cm</small>
            </Button>
          ))}
        </div>
      </FittingPhoto>
      <div>
        <h2>Layer</h2>
        <p>
          {layers.length > 1
            ? "목걸이 길이를 바꿔 가며 두 줄 사이의 간격을 비교해 보세요."
            : "목걸이가 어디까지 내려오는지 착용 사진으로 확인해 보세요."}
        </p>
        <Button asChild variant="link" size="none" className="shop-textlink">
          <Link href="/layer">{text.layer.open}</Link>
        </Button>
      </div>
    </section>
  );
}
