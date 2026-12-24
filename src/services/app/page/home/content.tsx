"use client";
import Link from "next/link";
import { useMobile } from "@comwit/ui";
import { Fragment, type ReactNode } from "react";
import { BannerRail } from "./banner-rail";
import { LayerStrip } from "./layer-strip";
import { useCatalog } from "@/services/app/state/catalog";
import { ProductCard } from "@/services/app/_components/product-card";
import { ShopFooter } from "@/services/app/_components/shop-footer";
import { HomeHeader } from "@/services/app/page/layout/home-header";
import { AccountLinks } from "@/services/app/page/layout/shop-header";

/** PC 는 왼쪽 배너가 화면에 머물고 오른쪽 상품이 흐른다. 휴대폰은 낮은 배너 아래로 바로 상품이 이어진다. */
export function HomeContent({ newArrivals }: { newArrivals: ReactNode }) {
  const home = useCatalog((s) => s.home.suspend()).data;
  const { isMobile } = useMobile();
  if (!home) return null;
  return (
    <main
      className="shop-home"
      data-split={home.banners.length > 0 || undefined}
    >
      {home.banners.length > 0 && <BannerRail banners={home.banners} />}
      <div className="shop-home-flow">
        <HomeHeader name={home.name} />
        {home.categories.length > 0 && (
          <nav aria-label="상품 카테고리" className="shop-categories">
            <div>
              {home.categories
                .filter(({ id }) => id !== home.wrap?.categoryId)
                .map((category) => (
                  <Link
                    key={category.id}
                    href={`/products?category=${category.id}`}
                  >
                    {category.name}
                  </Link>
                ))}
              {home.fitting?.length > 0 && <Link href="/layer">겹쳐 보기</Link>}
              {home.wrap && <Link href="/gift">선물 포장</Link>}
            </div>
            {!isMobile && (
              <div>
                <AccountLinks />
              </div>
            )}
          </nav>
        )}
        {home.collections.map((collection, index) => (
          <Fragment key={collection.title + index}>
            <section
              className="shop-section"
              data-photo={
                collection.image ? (index % 2 ? "left" : "right") : undefined
              }
            >
              <h2>{collection.title}</h2>
              <ul className="shop-product-grid">
                {collection.image && (
                  <li className="shop-section-photo">
                    <img
                      src={collection.image.url}
                      width={collection.image.width}
                      height={collection.image.height}
                      alt=""
                      loading="lazy"
                    />
                  </li>
                )}
                {collection.products.map((product) => (
                  <li key={product.id}>
                    <ProductCard product={product} />
                  </li>
                ))}
              </ul>
            </section>
            {index === 0 && <LayerStrip home={home} />}
          </Fragment>
        ))}
        {/* 진열을 하나도 만들지 않은 가게는 새 상품을 보여 준다. */}
        {home.collections.length === 0 && newArrivals}
        {home.wrap?.images[0] && (
          <Link href="/gift" className="shop-gift-strip">
            <img
              src={home.wrap.images[0].url}
              width={home.wrap.images[0].width}
              height={home.wrap.images[0].height}
              alt=""
              loading="lazy"
            />
            <span>
              <strong>{home.wrap.name}</strong>
              <span>{home.wrap.priceLabel}</span>
            </span>
          </Link>
        )}
        <ShopFooter />
      </div>
    </main>
  );
}
