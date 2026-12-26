"use client";
import { Suspense, use, useEffect, useMemo } from "react";
import { useCatalog } from "@/services/app/state/catalog";
import { useLayer } from "@/services/app/state/layer";
import { FittingPhoto } from "@/services/app/_components/fitting-photo";
import { Button } from "@/lib/components/ui/button";
import { Skeleton } from "@/lib/components/ui/skeleton";
import type { ProductView } from "@/lib/commerce";
import {
  fingers,
  firstLayers,
  lengthOfSku,
  partOf,
  type Layer,
} from "@/lib/fitting";
import { fittingParts, type FittingPart } from "@/lib/storefront";
import { storefrontText as text } from "@/lib/ui-text";
import { LayerPicks } from "./picks";
import { LayerShelf } from "./shelf";

/** 겹쳐 보기가 읽는 상품. 관리자에서 겹쳐 보기 사진을 넣은 상품만 나온다. */
const EVERY_PRODUCT = {
  filter: { search: "", status: "" },
  pageable: { page: 1, limit: 100 },
};

type Props = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

export default function LayerPage(props: Props) {
  return (
    <Suspense fallback={<LayerSkeleton />}>
      <LayerBuilder {...props} />
    </Suspense>
  );
}

function LayerBuilder({ searchParams }: Props) {
  const { item, sku: skuId } = use(searchParams);
  const { home, list } = useCatalog((s) => ({
    home: s.home.suspend().data,
    list: s.list.suspend(EVERY_PRODUCT),
  }));
  const layer = useLayer((s) => ({
    part: s.part,
    photos: s.photos,
    picks: s.picks,
    actions: s.actions,
  }));
  const products = useMemo(
    () => list.data.items.filter((product) => product.detail.wear),
    [list.data.items],
  );
  const { actions } = layer;
  useEffect(() => {
    const wanted = products.find(({ id }) => id === item);
    if (wanted) actions.bring(wanted, [], String(skuId ?? ""));
    else if (products.length)
      actions.start(
        firstLayers(products).map(({ product, sku, spot }) => ({
          productId: product.id,
          skuId: sku.id,
          spot,
        })),
      );
  }, [item, skuId, products, actions]);

  const layers = useMemo(
    () =>
      (layer.picks ?? []).flatMap(({ productId, skuId, spot }): Layer[] => {
        const product = products.find(({ id }) => id === productId);
        const sku = product?.skus.find(({ id }) => id === skuId);
        return product && sku ? [{ product, sku, spot }] : [];
      }),
    [layer.picks, products],
  );
  const { part } = layer;
  const toggle = (product: ProductView) =>
    actions.toggle(
      product,
      layers
        .filter((entry) => sameSpot(entry.product, product))
        .map(({ sku }) => lengthOfSku(sku))
        .filter(Boolean),
    );
  const shown = useMemo(
    () =>
      layers.filter(
        ({ product }) => partOf(product.detail.wear!.place) === part,
      ),
    [layers, part],
  );
  const photos = home?.fitting.filter((photo) => photo.part === part) ?? [];
  const photo = photos[layer.photos[part]] ?? photos[0];
  const parts = fittingParts.filter((id) =>
    home?.fitting.some((entry) => entry.part === id),
  );
  if (!home || !parts.length || !products.length)
    return <p className="shop-empty">{text.layer.empty}</p>;

  // 반지는 사진의 손가락을 눌러 옮긴다. 마지막에 고른 반지가 움직인다.
  const ring = shown.findLast(
    ({ product }) => product.detail.wear?.place === "finger",
  );
  return (
    <main className="shop-layer">
      <h1 className="sr-only">{text.pages.layer}</h1>
      <div className="shop-layer-stage">
        {photo && (
          <FittingPhoto
            key={photo.image.url}
            photo={photo}
            layers={shown}
            eager
            label={
              shown.length
                ? `${text.layer.parts[part]} 사진에 얹은 ${shown.map(({ product }) => product.name).join(", ")}`
                : `${text.layer.parts[part]} 사진`
            }
          >
            {ring &&
              fingers.map((id) => {
                const spot = photo.spots.find((entry) => entry.id === id);
                if (!spot) return null;
                return (
                  <Button
                    variant="plain"
                    size="none"
                    key={id}
                    className="shop-layer-spot"
                    data-worn={
                      shown.some((entry) => entry.spot === id) || undefined
                    }
                    aria-pressed={ring.spot === id}
                    aria-label={`${ring.product.name} · ${text.layer.fingers[id]}`}
                    style={{
                      left: `${((spot.a[0] + spot.b[0]) / 2) * 100}%`,
                      top: `${((spot.a[1] + spot.b[1]) / 2) * 100}%`,
                    }}
                    onClick={() => actions.setSpot(ring.product.id, id)}
                  />
                );
              })}
          </FittingPhoto>
        )}
        {photos.length > 1 && (
          <div
            className="shop-layer-photos"
            role="group"
            aria-label="바탕 사진"
          >
            {photos.map((entry, index) => (
              <Button
                variant="plain"
                size="none"
                key={entry.image.url}
                aria-label={entry.name}
                aria-pressed={entry === photo}
                onClick={() => actions.choosePhoto(part, index)}
              >
                <img
                  src={entry.image.thumb ?? entry.image.url}
                  width={entry.image.width}
                  height={entry.image.height}
                  alt=""
                />
              </Button>
            ))}
          </div>
        )}
      </div>
      <div className="shop-layer-side">
        <div className="shop-layer-parts" role="group" aria-label="착용 부위">
          {parts.map((id: FittingPart) => (
            <Button
              variant="plain"
              size="none"
              key={id}

              aria-pressed={id === part}
              onClick={() => actions.openPart(id)}
            >
              {text.layer.parts[id]}
            </Button>
          ))}
        </div>
        <LayerShelf
          products={products.filter(
            (product) => partOf(product.detail.wear!.place) === part,
          )}
          chosen={shown.map(({ product }) => product.id)}
          onToggle={toggle}
        />
        <LayerPicks layers={layers} onSku={actions.setSku} onRemove={toggle} />
      </div>
    </main>
  );
}

const sameSpot = (a: ProductView, b: ProductView) =>
  a.detail.wear?.place === b.detail.wear?.place;

function LayerSkeleton() {
  return (
    <div className="shop-layer" aria-busy="true">
      <div className="shop-layer-stage">
        <Skeleton className="aspect-[4/5] w-full" />
      </div>
      <div className="shop-layer-side">
        <Skeleton className="h-8 w-40" />
        <Skeleton className="h-40 w-full" />
      </div>
    </div>
  );
}
