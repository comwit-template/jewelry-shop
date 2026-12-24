import type { ProductView, SkuView } from "@/lib/commerce";

/** 고른 옵션에 관리자가 연결한 사진 주소. */
export const optionPhoto = (product: ProductView, sku: SkuView) =>
  product.detail.swatches.find(
    ({ value, image }) =>
      image && sku.options.some((option) => option.value === value),
  )?.image;
