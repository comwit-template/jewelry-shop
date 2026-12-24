"use client";
import { Button } from "@/lib/components/ui/button";
import type { ProductView } from "@/lib/commerce";

/** 지금 부위에 걸칠 수 있는 상품. 누르면 사진에 얹고, 다시 누르면 뺀다. */
export function LayerShelf({
  products,
  chosen,
  onToggle,
}: {
  products: ProductView[];
  chosen: string[];
  onToggle(product: ProductView): void;
}) {
  return (
    <ul className="shop-layer-shelf">
      {products.map((product) => {
        const [image] = product.images;
        const soldOut = !product.skus.some(
          (sku) => sku.active && sku.available > 0,
        );
        return (
          <li key={product.id}>
            <Button
              variant="plain"
              size="none"

              aria-pressed={chosen.includes(product.id)}
              disabled={soldOut}
              onClick={() => onToggle(product)}
            >
              {image && (
                <img
                  src={image.thumb ?? image.url}
                  width={image.width}
                  height={image.height}
                  alt=""
                />
              )}
              <span>{product.name}</span>
              <small>{soldOut ? "품절" : product.priceLabel}</small>
            </Button>
          </li>
        );
      })}
    </ul>
  );
}
