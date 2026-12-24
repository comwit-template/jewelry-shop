import { DetailScreen } from "@/lib/components/ui/app-screen";
import { buildMetadata } from "@/lib/seo";
import { storefrontText } from "@/lib/ui-text";
import LayerPage from "@/services/app/page/layer";

export const metadata = buildMetadata({
  title: storefrontText.pages.layer,
  description:
    "목, 손, 귀 사진에 목걸이와 반지, 귀걸이를 얹어 길이와 굵기를 맞춰 보세요.",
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
