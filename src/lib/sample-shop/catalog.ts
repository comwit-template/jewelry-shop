import {
  formatMoney,
  formatOptions,
  formatPriceRange,
  type CategoryView,
  type ProductView,
  type SkuOption,
} from "@/lib/commerce";
import type { ImageAsset } from "@/lib/image";
import { shopInfo } from "@/lib/shop-info";
import type { StorefrontView } from "@/lib/storefront";
import type { CatalogAPI } from "@/services/app/api/catalog";
import type { StorefrontAPI } from "@/services/app/api/storefront";
import {
  banners,
  categories as groups,
  fitting,
  items,
  pictureSizes,
  sections,
  wrapItem,
  type SampleItem,
} from "./items";

const STOCK = 20;
const address = (file: string) => `/sample/${file}`;
function picture(file: string): ImageAsset {
  const [width, height] = pictureSizes[file] ?? [1000, 1250];
  return { url: address(file), width, height };
}

const categories: CategoryView[] = groups.map(({ id, name, image }) => ({
  id,
  slug: id,
  name,
  image: picture(image),
}));

/** 옵션마다 값을 모두 곱한다. 옵션이 없으면 빈 조합 하나다. */
const combine = (options: SampleItem["options"] = []) =>
  options.reduce<SkuOption[][]>(
    (rows, { name, values }) =>
      rows.flatMap((row) => values.map((value) => [...row, { name, value }])),
    [[]],
  );

const products: ProductView[] = items.map((item) => {
  const { wear } = item;
  const skus = combine(item.options).map((options, index) => {
    const key = options.map((option) => option.value).join("/");
    const available = item.soldOut?.includes(key) ? 0 : STOCK;
    return {
      id: `${item.id}-${index + 1}`,
      code: `${item.id}-${index + 1}`,
      options,
      optionLabel: formatOptions(options),
      price: item.price,
      priceLabel: formatMoney(item.price),
      onHand: available,
      reserved: 0,
      available,
      active: true,
    };
  });
  return {
    id: item.id,
    slug: item.id,
    name: item.name,
    description: item.description,
    categoryId: item.category,
    status: "active",
    statusLabel: "판매 중",
    images: item.images.map(picture),
    detail: {
      scenes: (item.scenes ?? []).map((scene) => ({
        ...scene,
        image: picture(scene.image),
      })),
      swatches: (item.swatches ?? []).map(({ image, ...swatch }) => ({
        ...swatch,
        ...(image ? { image: address(image) } : {}),
      })),
      facts: (item.facts ?? []).map(([name, value]) => ({ name, value })),
      table: item.table ?? { title: "", columns: [], rows: [] },
      ...(wear
        ? {
            wear: {
              place: wear.place,
              thickness: wear.thickness ?? 1.5,
              width: wear.width ?? 8,
              ...(wear.chain ? { chain: picture(wear.chain) } : {}),
              ...(wear.piece ? { piece: picture(wear.piece) } : {}),
            },
          }
        : {}),
      notice:
        wear?.place === "neck"
          ? "목 둘레와 체형에 따라 목걸이가 닿는 위치는 조금씩 다릅니다."
          : "",
    },
    skus,
    priceLabel: formatPriceRange(skus.map((sku) => sku.price)),
    createdLabel: "",
  };
});
const productById = new Map(products.map((product) => [product.id, product]));

const home: StorefrontView = {
  name: shopInfo.name,
  categories,
  banners: banners.map(({ image, mobileImage, title, text, color, href }) => ({
    image: picture(image),
    mobileImage: picture(mobileImage),
    alt: title,
    title,
    text,
    color,
    href,
    enabled: true,
  })),
  collections: sections.map(({ title, image, items }) => ({
    title,
    ...(image ? { image: picture(image) } : {}),
    products: items.flatMap((id) => productById.get(id) ?? []),
  })),
  fitting: fitting.map((photo) => ({ ...photo, image: picture(photo.image) })),
  wrap: productById.get(wrapItem) ?? null,
};

/** 화면, 테스트, 스토리, `pnpm seed:catalog` 가 함께 쓰는 견본 내용. */
export const sampleData = { products, categories, home };

export const sampleStorefront: StorefrontAPI = {
  find: async () => structuredClone(home),
};

const compact = (text: string) =>
  text.normalize("NFC").replaceAll(/\s/g, "").toLowerCase();

export const sampleCatalog: CatalogAPI = {
  find: async (id) => structuredClone(productById.get(id) ?? null),
  categories: async () => structuredClone(categories),
  async findAll(filter, { page, limit }) {
    const search = compact(filter.search);
    const found = products.filter(
      (product) =>
        (!filter.categoryId || product.categoryId === filter.categoryId) &&
        compact(product.name).includes(search),
    );
    return {
      items: structuredClone(found.slice((page - 1) * limit, page * limit)),
      page,
      limit,
      total: found.length,
      totalPages: Math.ceil(found.length / limit),
    };
  },
};
