import { DetailScreen } from "@/lib/components/ui/app-screen";
import { buildMetadata } from "@/lib/seo";
import { storefrontText } from "@/lib/ui-text";
import GiftPage from "@/services/app/page/gift";

export const metadata = buildMetadata({
  title: storefrontText.pages.gift,
  description: "상자와 주머니 가운데 하나를 골라 주문과 함께 담아 보세요.",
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
