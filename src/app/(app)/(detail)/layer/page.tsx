import { DetailScreen } from "@/lib/components/ui/app-screen";
import { buildMetadata } from "@/lib/seo";
import { storefrontText } from "@/lib/ui-text";
import LayerPage from "@/services/app/page/layer";

export const metadata = buildMetadata({
  title: storefrontText.pages.layer,
  description:
    "착용 사진에서 목걸이 길이와 반지, 팔찌, 귀걸이 조합을 비교하고 선택한 상품을 한 번에 담으세요.",
  path: "/layer",
});

export default function Page({ searchParams }: PageProps<"/layer">) {
  return (
    <DetailScreen
      fallback="/"
      title={storefrontText.pages.layer}
      appBarBehavior="pinned"
      className="shop-product-screen"
    >
      <LayerPage searchParams={searchParams} />
    </DetailScreen>
  );
}
