import { DetailScreen } from "@/lib/components/ui/app-screen";
import { buildMetadata } from "@/lib/seo";
import { storefrontText } from "@/lib/ui-text";
import GiftPage from "@/services/app/page/gift";

export const metadata = buildMetadata({
  title: storefrontText.pages.gift,
  description: "상자와 주머니 중 원하는 포장을 골라 장바구니에 추가하세요.",
  path: "/gift",
});

export default function Page() {
  return (
    <DetailScreen
      fallback="/"
      title={storefrontText.pages.gift}
      className="shop-product-screen"
    >
      <GiftPage />
    </DetailScreen>
  );
}
