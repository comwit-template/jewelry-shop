import { buildMetadata } from "@/lib/seo";
import Products from "@/services/app/page/products";

export const metadata = buildMetadata({
  title: "전체 상품",
  description: "목걸이, 귀걸이, 반지, 팔찌를 골라 보세요.",
  path: "/products",
});

export default function Page({ searchParams }: PageProps<"/products">) {
  return <Products searchParams={searchParams} />;
}
