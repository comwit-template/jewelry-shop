import { z } from "zod";
import type { ImageAsset } from "@/lib/image";
import {
  imageSchema,
  entityId,
  type ProductView,
  type CategoryView,
} from "@/lib/commerce";
// Keep links inside this shop; reject protocol-relative and script URLs.
export const storefrontHref = z
  .string()
  .trim()
  .max(500)
  .refine(
    (value) => /^\/(?!\/)/.test(value) && !/[\\\u0000-\u0020]/.test(value),
    "쇼핑몰 내부 주소를 입력해주세요.",
  );
/** 사진 위의 자리. 왼쪽 위가 0, 오른쪽 아래가 1 이다. */
const spotPoint = z.tuple([z.number().min(0).max(1), z.number().min(0).max(1)]);
export const fittingParts = ["neck", "hand", "ear"] as const;
export type FittingPart = (typeof fittingParts)[number];
/** 부위마다 사진에 찍어 두는 자리. */
export const fittingSpots = {
  neck: ["neck"],
  hand: ["index", "middle", "ring", "pinky", "wrist"],
  ear: ["lobe", "rim"],
} as const satisfies Record<FittingPart, readonly string[]>;
export type FittingSpot = (typeof fittingSpots)[FittingPart][number];
/** 겹쳐 보기의 바탕 사진. `width` 는 사진 가로에 담긴 실제 길이(cm)다. */
const fittingPhotoSchema = z.object({
  part: z.enum(fittingParts),
  name: z.string().trim().min(1).max(20),
  image: imageSchema,
  width: z.number().min(3).max(100),
  /** 줄이 목 뒤로 넘어가는 두 점, 손가락과 손목의 왼쪽과 오른쪽 끝, 귓불의 점. */
  spots: z
    .array(
      z.object({
        id: z.enum([
          ...fittingSpots.neck,
          ...fittingSpots.hand,
          ...fittingSpots.ear,
        ]),
        a: spotPoint,
        b: spotPoint,
      }),
    )
    .max(8),
});
export type FittingPhoto = z.infer<typeof fittingPhotoSchema>;
export const storefrontSchema = z.object({
  banners: z
    .array(
      z.object({
        image: imageSchema,
        /** 휴대폰에서 쓰는 가로로 낮은 사진. 비우면 위 사진을 잘라 쓴다. */
        mobileImage: imageSchema.optional(),
        alt: z.string().trim().min(1).max(160),
        href: storefrontHref,
        enabled: z.boolean(),
        /** 사진 위에 얹는 문구. 제목을 비우면 사진만 나온다(글자가 들어간 사진). */
        title: z.string().trim().max(60).optional(),
        text: z.string().trim().max(120).optional(),
        /** 사진 배경색. 문구 자리의 바탕을 여기에 맞춘다. */
        color: z
          .string()
          .regex(/^#[0-9a-f]{6}$/i)
          .optional(),
      }),
    )
    .max(12)
    .default([]),
  collections: z
    .array(
      z.object({
        title: z.string().trim().min(1).max(80),
        productIds: z.array(entityId).max(24),
        /** 상품과 함께 놓는 큰 사진. 비우면 상품만 나온다. */
        image: imageSchema.optional(),
      }),
    )
    .max(24)
    .default([]),
  /** 겹쳐 보기 바탕 사진. 비우면 겹쳐 보기 화면과 버튼이 나오지 않는다. */
  fitting: z.array(fittingPhotoSchema).max(12).optional(),
  /** 선물 포장으로 파는 상품. 장바구니와 선물 포장 화면에 나온다. */
  wrapProductId: entityId.optional(),
});
export type StorefrontInput = z.infer<typeof storefrontSchema>;
export type StorefrontView = {
  name: string;
  banners: StorefrontInput["banners"];
  collections: {
    title: string;
    image?: ImageAsset;
    products: ProductView[];
  }[];
  categories: CategoryView[];
  fitting: FittingPhoto[];
  wrap: ProductView | null;
};
export const emptyStorefront = (): StorefrontInput => ({
  banners: [],
  collections: [],
});
