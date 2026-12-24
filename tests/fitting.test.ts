import { expect, it } from "vitest";
import { chainPath, drape, lengthOf, lengthOfSku } from "@/lib/fitting";
import { sampleData } from "@/lib/sample-shop";
import { fittingSpots } from "@/lib/storefront";

const photo = sampleData.home.fitting.find(({ part }) => part === "neck")!;
const WIDTH = 1000;
const at = ([x, y]: readonly [number, number]) =>
  [x * WIDTH, y * WIDTH * 1.25] as const;
const [spot] = photo.spots;
const hang = (length: number) =>
  chainPath(photo, [at(spot.a), at(spot.b)], { place: "neck" }, length, WIDTH);
const lowest = (length: number) => Math.max(...hang(length).map(([, y]) => y));

it("hangs a chain of exactly the given length between two points", () => {
  for (const charm of [0, 120]) {
    const path = drape([100, 80], [500, 120], 900, charm, 2000);
    expect(lengthOf(path)).toBeCloseTo(900, -1);
    expect(path[0][0]).toBeCloseTo(100, 3);
    expect(path[0][1]).toBeCloseTo(80, 3);
    expect(path.at(-1)![0]).toBeCloseTo(500, 3);
    expect(path.at(-1)![1]).toBeCloseTo(120, 3);
  }
});

it("draws a 5cm longer chain 5cm longer in the photo", () => {
  const cm = WIDTH / photo.width;
  // 몸 앞으로 휘어 짧아 보이는 만큼(10%)을 빼면 실제 길이의 차이와 같다.
  expect((lengthOf(hang(45)) - lengthOf(hang(40))) / cm).toBeCloseTo(4.5, 1);
  expect((lengthOf(hang(50)) - lengthOf(hang(45))) / cm).toBeCloseTo(4.5, 1);
  expect(lowest(45)).toBeGreaterThan(lowest(40));
  expect(lowest(50)).toBeGreaterThan(lowest(45));
});

it("reads the length from the option value", () => {
  const sku = (value: string) => ({ options: [{ name: "길이", value }] });
  expect(lengthOfSku(sku("45cm"))).toBe(45);
  expect(lengthOfSku(sku("42.5 cm"))).toBe(42.5);
  expect(lengthOfSku(sku("9호"))).toBe(0);
});

it("marks every spot a sample product can be worn on", () => {
  for (const { part, spots } of sampleData.home.fitting)
    expect(spots.map(({ id }) => id).toSorted()).toEqual(
      [...fittingSpots[part]].toSorted(),
    );
  for (const { detail, skus } of sampleData.products)
    if (detail.wear?.place === "neck")
      for (const sku of skus) expect(lengthOfSku(sku)).toBeGreaterThan(0);
});
