import { DetailScreen } from "@/lib/components/ui/app-screen";
import Orders from "@/services/app/page/orders";

export default function Page() {
  return (
    <DetailScreen fallback="/account" title="주문 내역">
      <Orders />
    </DetailScreen>
  );
}
