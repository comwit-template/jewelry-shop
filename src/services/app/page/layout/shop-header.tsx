"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense } from "react";
import { useMobile } from "@comwit/ui";
import { shopInfo } from "@/lib/shop-info";
import { useHydrated } from "@/lib/use-hydrated";
import { useCatalog } from "@/services/app/state/catalog";
import { useCart } from "@/services/app/state/cart";
import { useUser } from "@/services/app/state/user";
import { Wordmark } from "@/services/app/_components/wordmark";

// Non-tab desktop routes have no mobile back bar. Keep their navigation in the group.
export function DesktopShopNavigation() {
  const { isMobile, detected } = useMobile();
  return detected && !isMobile ? <StoreNavigation showMenu /> : null;
}

export function ShopHeader() {
  const { isMobile } = useMobile();
  return (
    <Suspense fallback={null}>
      <TabHeader mobile={isMobile} />
    </Suspense>
  );
}

/** PC 홈은 배너 옆에 자기 머리를 그리므로 공용 머리를 뺀다. */
function TabHeader({ mobile }: { mobile: boolean }) {
  const pathname = usePathname();
  if (!mobile && pathname === "/") return null;
  return <StoreNavigation showMenu={!mobile} />;
}

function StoreNavigation({ showMenu }: { showMenu: boolean }) {
  const home = useCatalog((s) => s.home.load()).data;
  return (
    <header className="shop-header" data-menu={showMenu || undefined}>
      {showMenu && (
        <nav aria-label="쇼핑 메뉴">
          <Link href="/products">전체</Link>
          {home?.categories
            ?.filter(({ id }) => id !== home.wrap?.categoryId)
            .map((category) => (
              <Link
                key={category.id}
                href={`/products?category=${category.id}`}
              >
                {category.name}
              </Link>
            ))}
        </nav>
      )}
      <Wordmark name={home?.name ?? shopInfo.name} />
      {showMenu && (
        <nav aria-label="내 메뉴">
          {home?.fitting?.length ? <Link href="/layer">겹쳐 보기</Link> : null}
          {home?.wrap && <Link href="/gift">선물 포장</Link>}
          <AccountLinks />
        </nav>
      )}
    </header>
  );
}

export function AccountLinks() {
  const me = useUser((s) => s.me?.data);
  const cart = useCart((s) => (me ? s.cart.load(me.id) : s.cart))?.data;
  const hydrated = useHydrated();
  const count =
    (hydrated && cart?.items.reduce((sum, line) => sum + line.quantity, 0)) ||
    0;
  return (
    <>
      <Link href="/cart">
        장바구니{count > 0 && <span aria-label={`${count}개`}> {count}</span>}
      </Link>
      <Link href="/account">내 계정</Link>
    </>
  );
}
