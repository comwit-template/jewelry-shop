import type { Wear } from "@/lib/commerce/product-detail";
import type { FittingPhoto } from "@/lib/storefront";

/**
 * 견본 상점의 내용. 연결하기 전에는 이 파일을 고치면 화면이 바뀌고, `pnpm seed:catalog` 가 그대로 DB 로 옮긴다.
 * 사진은 `public/sample/` 에 두고 확장자까지 적는다. 카테고리와 상품의 `id` 는 주소로도 쓰므로 영문 소문자, 숫자, 하이픈만 쓴다.
 */
type Option = { name: string; values: string[] };
export type SampleItem = {
  id: string;
  name: string;
  category: string;
  price: number;
  description: string;
  /** 첫 장은 배경이 투명한 상품 사진, 다음은 착용 사진과 가까이 찍은 사진이다. */
  images: string[];
  /** 옵션마다 값을 모두 곱해 SKU 를 만든다. 비우면 옵션 없는 상품 하나다. */
  options?: Option[];
  /** 품절로 보일 옵션 조합. 값을 `/` 로 잇는다. */
  soldOut?: string[];
  /** 옵션 값에 붙이는 색과 사진. */
  swatches?: { value: string; color?: string; image?: string }[];
  scenes?: { image: string; title: string; text: string }[];
  facts?: [name: string, value: string][];
  table?: { title: string; columns: string[]; rows: string[][] };
  /** 겹쳐 보기에 얹는 모습. `chain` 과 `piece` 는 `public/sample/` 의 투명한 사진이다. */
  wear?: {
    place: Wear["place"];
    chain?: string;
    piece?: string;
    /** 줄 굵기(mm). */
    thickness?: number;
    /** 조각의 가로 길이(mm). */
    width?: number;
  };
};

/** 견본 사진의 크기. 여기 없는 파일은 세로로 긴 상품 사진(1000×1250)으로 본다. */
export const pictureSizes: Record<string, [width: number, height: number]> = {
  "banner-1.webp": [1200, 1800],
  "banner-2.webp": [1200, 1800],
  "banner-3.webp": [1200, 1800],
  "banner-4.webp": [1200, 1800],
  "banner-1-m.webp": [1200, 960],
  "banner-2-m.webp": [1200, 960],
  "banner-3-m.webp": [1200, 960],
  "banner-4-m.webp": [1200, 960],
  "fit/neck-1.webp": [1120, 1400],
  "fit/neck-2.webp": [1120, 1400],
  "fit/hand-1.webp": [1120, 1400],
  "fit/hand-2.webp": [1120, 1400],
  "fit/ear-1.webp": [1120, 1400],
  "fit/ear-2.webp": [1120, 1400],
  "fit/line.webp": [1536, 60],
  "fit/bead.webp": [1536, 54],
  "fit/clip.webp": [1536, 58],
  "fit/drop.webp": [222, 480],
  "fit/disc.webp": [297, 480],
  "fit/thin.webp": [480, 49],
  "fit/dome.webp": [480, 133],
  "fit/twist.webp": [480, 71],
  "fit/flat.webp": [480, 266],
  "fit/dot.webp": [473, 480],
  "fit/fold.webp": [108, 480],
  "fit/thread.webp": [77, 1200],
  "fit/cuff.webp": [480, 148],
  "fit/bangle.webp": [480, 54],
};

export const categories = [
  { id: "necklace", name: "목걸이", image: "bead-necklace-worn.webp" },
  { id: "earring", name: "귀걸이", image: "fold-earring-worn.webp" },
  { id: "ring", name: "반지", image: "flat-ring-worn.webp" },
  { id: "bracelet", name: "팔찌", image: "open-bangle-worn.webp" },
  { id: "gift", name: "선물 포장", image: "gift-box.webp" },
];

const photos = (id: string) => [
  `${id}.webp`,
  `${id}-worn.webp`,
  `${id}-macro.webp`,
];
const lengths: Option[] = [{ name: "길이", values: ["40cm", "45cm", "50cm"] }];
const sizes: Option[] = [
  { name: "호수", values: ["9호", "11호", "13호", "15호"] },
];
const wrists: Option[] = [{ name: "길이", values: ["16cm", "18cm"] }];
const lengthTable = {
  title: "길이 안내",
  columns: ["길이", "닿는 자리"],
  rows: [
    ["40cm", "쇄골 바로 위"],
    ["45cm", "쇄골 아래"],
    ["50cm", "가슴 위쪽"],
  ],
};
const sizeTable = {
  title: "호수 안내",
  columns: ["호수", "안쪽 둘레", "안쪽 지름"],
  rows: [
    ["9호", "50mm", "15.9mm"],
    ["11호", "52mm", "16.6mm"],
    ["13호", "54mm", "17.2mm"],
    ["15호", "56mm", "17.8mm"],
  ],
};
/** 소재와 도금은 견본값이다. 파는 상품의 성적서를 보고 바꾼다. */
const silver = (
  ...rest: [name: string, value: string][]
): [name: string, value: string][] => [
  ["소재", "은 925 (견본값)"],
  ["표면", "로듐 도금 (견본값)"],
  ...rest,
];

export const items: SampleItem[] = [
  {
    id: "line-necklace",
    name: "Line 목걸이",
    category: "necklace",
    price: 39000,
    description:
      "가는 타원 고리만 이은 체인이에요. 한 줄로도, 겹치는 첫 줄로도 걸어요.",
    images: photos("line-necklace"),
    options: lengths,
    scenes: [
      {
        image: "look-layer.webp",
        title: "길이가 다른 세 줄",
        text: "가장 짧은 Line 아래로 Bead와 Clip을 걸었어요.",
      },
    ],
    facts: silver(["줄 굵기", "1.3mm"], ["잠금", "랍스터 고리"]),
    table: lengthTable,
    wear: { place: "neck", chain: "fit/line.webp", thickness: 1.5 },
  },
  {
    id: "thread-earring",
    name: "Thread 귀걸이",
    category: "earring",
    price: 46000,
    description:
      "작은 볼 아래로 가는 줄이 곧게 떨어져요. 고개를 돌리면 끝의 막대가 따라 움직여요.",
    images: photos("thread-earring"),
    facts: silver(["전체 길이", "57mm"], ["구성", "한 쌍"]),
    wear: { place: "lobe", piece: "fit/thread.webp", width: 4 },
  },
  {
    id: "dome-ring",
    name: "Dome 반지",
    category: "ring",
    price: 78000,
    description:
      "위로 둥글게 솟은 반지예요. 창가의 빛이 면을 따라 길게 휘어요.",
    images: photos("dome-ring"),
    options: sizes,
    facts: silver(["앞쪽 폭", "8mm"], ["뒤쪽 폭", "4mm"]),
    table: sizeTable,
    wear: { place: "finger", piece: "fit/dome.webp" },
  },
  {
    id: "clip-necklace",
    name: "Clip 목걸이",
    category: "necklace",
    price: 89000,
    description:
      "길쭉한 고리를 같은 크기로 이었어요. 니트 위에 걸면 고리 모양이 또렷해요.",
    images: photos("clip-necklace"),
    options: lengths,
    facts: silver(["줄 굵기", "3.5mm"], ["잠금", "랍스터 고리"]),
    table: lengthTable,
    wear: { place: "neck", chain: "fit/clip.webp", thickness: 3.5 },
  },
  {
    id: "fold-earring",
    name: "Fold 귀걸이",
    category: "earring",
    price: 49000,
    description: "두꺼운 띠를 한 번 접은 작은 링이에요. 귓불에 바짝 붙어요.",
    images: photos("fold-earring"),
    facts: silver(["바깥지름", "13mm"], ["구성", "한 쌍"]),
    wear: { place: "lobe", piece: "fit/fold.webp", width: 3.8 },
  },
  {
    id: "open-bangle",
    name: "Open 뱅글",
    category: "bracelet",
    price: 88000,
    description: "앞이 트인 뱅글이에요. 손목 옆으로 밀어 끼워요.",
    images: photos("open-bangle"),
    facts: silver(["봉 굵기", "3.5mm"], ["트인 폭", "20mm"]),
    wear: { place: "wrist", piece: "fit/bangle.webp" },
  },
  {
    id: "drop-necklace",
    name: "Drop 목걸이",
    category: "necklace",
    price: 58000,
    description:
      "물에 닳은 조약돌 모양 펜던트를 달았어요. 쇄골 사이에 조용히 놓여요.",
    images: photos("drop-necklace"),
    options: lengths,
    facts: silver(["펜던트", "높이 9mm"], ["줄 굵기", "1.3mm"]),
    table: lengthTable,
    wear: {
      place: "neck",
      chain: "fit/line.webp",
      thickness: 1.5,
      piece: "fit/drop.webp",
      width: 7,
    },
  },
  {
    id: "disc-necklace",
    name: "Disc 목걸이",
    category: "necklace",
    price: 64000,
    description: "결을 살린 타원 판 하나예요. 테두리만 반짝여요.",
    images: photos("disc-necklace"),
    options: lengths,
    soldOut: ["50cm"],
    facts: silver(["펜던트", "높이 13mm"], ["줄 굵기", "1.3mm"]),
    table: lengthTable,
    wear: {
      place: "neck",
      chain: "fit/line.webp",
      thickness: 1.5,
      piece: "fit/disc.webp",
      width: 10,
    },
  },
  {
    id: "bead-necklace",
    name: "Bead 목걸이",
    category: "necklace",
    price: 62000,
    description:
      "2.5mm 볼을 촘촘히 이었어요. 셔츠 깃 안쪽에 두면 볼이 하나씩 빛나요.",
    images: photos("bead-necklace"),
    options: lengths,
    facts: silver(["볼 지름", "2.5mm"], ["잠금", "랍스터 고리"]),
    table: lengthTable,
    wear: { place: "neck", chain: "fit/bead.webp", thickness: 2.5 },
  },
  {
    id: "clip-bracelet",
    name: "Clip 팔찌",
    category: "bracelet",
    price: 72000,
    description: "Clip 목걸이와 같은 고리로 만든 팔찌예요.",
    images: photos("clip-bracelet"),
    options: wrists,
    facts: silver(["줄 굵기", "3.5mm"], ["잠금", "랍스터 고리"]),
    wear: { place: "wrist", chain: "fit/clip.webp", thickness: 3.5 },
  },
  {
    id: "line-bracelet",
    name: "Line 팔찌",
    category: "bracelet",
    price: 35000,
    description: "시계 옆에 한 줄 더하기 좋은 가는 체인이에요.",
    images: photos("line-bracelet"),
    options: wrists,
    facts: silver(["줄 굵기", "1.3mm"], ["잠금", "랍스터 고리"]),
    wear: { place: "wrist", chain: "fit/line.webp", thickness: 1.5 },
  },
  {
    id: "thin-ring",
    name: "Thin 반지",
    category: "ring",
    price: 29000,
    description:
      "1.4mm 선 하나로 만든 반지예요. 두세 개를 나란히 껴도 가벼워요.",
    images: photos("thin-ring"),
    options: sizes,
    facts: silver(["폭", "1.4mm"]),
    table: sizeTable,
    wear: { place: "finger", piece: "fit/thin.webp" },
  },
  {
    id: "twist-ring",
    name: "Twist 반지",
    category: "ring",
    price: 52000,
    description: "은선 두 가닥을 꼬았어요. 민무늬 반지 옆에서 결이 살아나요.",
    images: photos("twist-ring"),
    options: sizes,
    scenes: [
      {
        image: "look-stack.webp",
        title: "한 손가락에 두 개",
        text: "Thin 반지를 옆에 붙여 끼면 꼬임이 더 또렷해요.",
      },
    ],
    facts: silver(["폭", "3mm"]),
    table: sizeTable,
    wear: { place: "finger", piece: "fit/twist.webp" },
  },
  {
    id: "flat-ring",
    name: "Flat 반지",
    category: "ring",
    price: 66000,
    description: "아무것도 새기지 않은 타원 면이에요. 무광으로 결을 냈어요.",
    images: photos("flat-ring"),
    options: sizes,
    facts: silver(["앞면", "폭 10mm"]),
    table: sizeTable,
    wear: { place: "finger", piece: "fit/flat.webp" },
  },
  {
    id: "dot-earring",
    name: "Dot 귀걸이",
    category: "earring",
    price: 28000,
    description: "6mm 볼 하나예요. 매일 빼지 않고 두기 좋은 크기예요.",
    images: photos("dot-earring"),
    facts: silver(["볼 지름", "6mm"], ["구성", "한 쌍"]),
    wear: { place: "lobe", piece: "fit/dot.webp", width: 6 },
  },
  {
    id: "cuff-earring",
    name: "Cuff 이어커프",
    category: "earring",
    price: 32000,
    description: "구멍 없이 귓바퀴에 끼워요. 한 개씩 팔아요.",
    images: photos("cuff-earring"),
    facts: silver(["바깥지름", "11mm"], ["구성", "한 개"]),
    wear: { place: "rim", piece: "fit/cuff.webp", width: 11 },
  },
  {
    id: "gift-wrap",
    name: "선물 포장",
    category: "gift",
    price: 3000,
    description:
      "돌빛 상자는 검은 끈으로 묶고, 주머니에는 부드러운 펠트를 써요. 카드에 적을 말은 주문서의 배송 메모에 남겨 주세요.",
    images: ["gift-box.webp", "gift-pouch.webp", "gift-tie.webp"],
    options: [{ name: "포장", values: ["상자", "주머니"] }],
    swatches: [
      { value: "상자", image: "gift-box.webp" },
      { value: "주머니", image: "gift-pouch.webp" },
    ],
    facts: [
      ["상자", "9 × 9 × 4cm"],
      ["주머니", "8 × 10cm"],
    ],
  },
];

/** 장바구니와 선물 포장 화면에 나오는 상품. */
export const wrapItem = "gift-wrap";

/** 앞의 사진은 PC 세로 배너, 뒤의 사진은 휴대폰 배너다. */
export const banners: {
  image: string;
  mobileImage: string;
  color: string;
  title: string;
  text: string;
  href: string;
}[] = [
  {
    image: "banner-1.webp",
    mobileImage: "banner-1-m.webp",
    color: "#dcdbd8",
    title: "한 줄 위에 한 줄",
    text: "길이가 다른 두 줄을 겹쳐 보세요.",
    href: "/layer",
  },
  {
    image: "banner-2.webp",
    mobileImage: "banner-2-m.webp",
    color: "#dcdbd8",
    title: "귀 옆으로 57mm",
    text: "곧게 떨어지는 Thread 귀걸이",
    href: "/products/thread-earring",
  },
  {
    image: "banner-3.webp",
    mobileImage: "banner-3-m.webp",
    color: "#dcdbd8",
    title: "세 손가락, 세 가지 굵기",
    text: "Dome, Twist, Thin 반지",
    href: "/products?category=ring",
  },
  {
    image: "banner-4.webp",
    mobileImage: "banner-4-m.webp",
    color: "#dcdbd8",
    title: "소매를 걷으면",
    text: "Clip 팔찌와 Open 뱅글",
    href: "/products?category=bracelet",
  },
];

export const sections: { title: string; image?: string; items: string[] }[] = [
  {
    title: "New",
    items: [
      "line-necklace",
      "thread-earring",
      "dome-ring",
      "clip-necklace",
      "fold-earring",
      "open-bangle",
    ],
  },
  {
    title: "Three lengths",
    image: "look-layer.webp",
    items: [
      "bead-necklace",
      "drop-necklace",
      "disc-necklace",
      "clip-bracelet",
      "line-bracelet",
    ],
  },
  {
    title: "Stack",
    image: "look-stack.webp",
    items: [
      "thin-ring",
      "twist-ring",
      "flat-ring",
      "dot-earring",
      "cuff-earring",
    ],
  },
];

/** 겹쳐 보기 바탕 사진과 걸치는 자리. 자리는 사진의 왼쪽 위를 0, 오른쪽 아래를 1 로 적는다. */
export const fitting: (Omit<FittingPhoto, "image"> & { image: string })[] = [
  {
    part: "neck",
    name: "검정 니트",
    image: "fit/neck-1.webp",
    width: 24.5,
    spots: [{ id: "neck", a: [0.215, 0.3], b: [0.79, 0.3] }],
  },
  {
    part: "neck",
    name: "흰 티셔츠",
    image: "fit/neck-2.webp",
    width: 24,
    spots: [{ id: "neck", a: [0.205, 0.31], b: [0.8, 0.31] }],
  },
  {
    part: "hand",
    name: "가는 손",
    image: "fit/hand-1.webp",
    width: 21,
    spots: [
      { id: "ring", a: [0.345, 0.312], b: [0.425, 0.31] },
      { id: "middle", a: [0.448, 0.302], b: [0.529, 0.302] },
      { id: "index", a: [0.554, 0.312], b: [0.63, 0.316] },
      { id: "pinky", a: [0.254, 0.362], b: [0.328, 0.35] },
      { id: "wrist", a: [0.334, 0.755], b: [0.582, 0.755] },
    ],
  },
  {
    part: "hand",
    name: "굵은 손",
    image: "fit/hand-2.webp",
    width: 22.6,
    spots: [
      { id: "ring", a: [0.335, 0.317], b: [0.43, 0.314] },
      { id: "middle", a: [0.44, 0.305], b: [0.532, 0.305] },
      { id: "index", a: [0.558, 0.322], b: [0.655, 0.326] },
      { id: "pinky", a: [0.238, 0.386], b: [0.322, 0.373] },
      { id: "wrist", a: [0.345, 0.8], b: [0.605, 0.8] },
    ],
  },
  {
    part: "ear",
    name: "묶은 머리",
    image: "fit/ear-1.webp",
    width: 14,
    spots: [
      { id: "lobe", a: [0.598, 0.536], b: [0.598, 0.536] },
      { id: "rim", a: [0.353, 0.325], b: [0.415, 0.315] },
    ],
  },
  {
    part: "ear",
    name: "짧은 머리",
    image: "fit/ear-2.webp",
    width: 14,
    spots: [
      { id: "lobe", a: [0.604, 0.576], b: [0.604, 0.576] },
      { id: "rim", a: [0.348, 0.345], b: [0.412, 0.335] },
    ],
  },
];

export const detailNotice =
  "견본 상품이에요. 사진, 가격, 재고와 함께 은 함량과 도금 표기를 실제 상품에 맞게 확인해 바꿔 주세요.";
