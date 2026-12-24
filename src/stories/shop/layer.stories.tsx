/* oxlint-disable custom/kebab-case-filename -- Storybook CSF convention. */
import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { expect, userEvent, within } from "storybook/test";
import DetailLayout from "@/app/(app)/(detail)/layout";
import { DetailScreen } from "@/lib/components/ui/app-screen";
import { lengthOfSku } from "@/lib/fitting";
import GiftPage from "@/services/app/page/gift";
import LayerPage from "@/services/app/page/layer";
import { sampleStore } from "../fixtures";

const search = Promise.resolve({});
const neck = sampleStore.products.filter(
  (product) => product.detail.wear?.place === "neck",
);
const meta = {
  title: "쇼핑몰/겹쳐 보기",
  parameters: {
    nextjs: { navigation: { pathname: "/layer" } },
    apiMock: { data: sampleStore },
  },
  render: () => (
    <DetailLayout>
      <DetailScreen
        fallback="/"
        title="겹쳐 보기"
        className="shop-product-screen"
      >
        <LayerPage searchParams={search} />
      </DetailScreen>
    </DetailLayout>
  ),
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

export const Sample: Story = {
  name: "견본 조합",
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const [line] = neck;
    const longest = line.skus.toSorted(
      (a, b) => lengthOfSku(b) - lengthOfSku(a),
    )[0];
    const group = within(
      await canvas.findByRole("group", { name: `${line.name} 길이` }),
    );
    const button = group.getByRole("button", {
      name: longest.options[0].value,
    });
    await userEvent.click(button);
    await expect(button).toHaveAttribute("aria-pressed", "true");
  },
};
export const NoPhotos: Story = {
  name: "바탕 사진 없음",
  parameters: {
    apiMock: {
      data: {
        ...sampleStore,
        storefront: { ...sampleStore.storefront, fitting: [] },
      },
    },
  },
};
export const Gift: Story = {
  name: "선물 포장",
  render: () => (
    <DetailLayout>
      <DetailScreen
        fallback="/"
        title="선물 포장"
        className="shop-product-screen"
      >
        <GiftPage />
      </DetailScreen>
    </DetailLayout>
  ),
};
