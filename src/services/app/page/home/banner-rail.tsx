"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import { ChevronLeftIcon, ChevronRightIcon } from "@comwit/ui/icons";
import { Button } from "@/lib/components/ui/button";
import { storefrontText as text } from "@/lib/ui-text";
import type { StorefrontView } from "@/lib/storefront";

const INTERVAL = 6000;

export function BannerRail({
  banners,
}: {
  banners: StorefrontView["banners"];
}) {
  const rail = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(true);
  const current = Math.min(index, banners.length - 1);
  const count = banners.length;
  const show = useCallback((next: number) => {
    const el = rail.current;
    if (!el?.clientWidth) return;
    el.scrollTo({
      left: next * el.clientWidth,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "instant"
        : "smooth",
    });
  }, []);
  // 저절로 넘어간다. 손으로 넘기거나 멈춤을 누르면 그대로 둔다.
  useEffect(() => {
    if (!playing || count < 2) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setTimeout(() => {
      if (!document.hidden) show((current + 1) % count);
    }, INTERVAL);
    return () => window.clearTimeout(timer);
  }, [playing, current, count, show]);
  function step(direction: number) {
    setPlaying(false);
    show((current + direction + count) % count);
  }
  return (
    <section aria-label={text.banners} className="shop-stage">
      <div
        className="shop-banners"
        ref={rail}
        onPointerDown={() => setPlaying(false)}
        onScroll={(event) => {
          const el = event.currentTarget;
          if (el.clientWidth)
            setIndex(Math.max(0, Math.round(el.scrollLeft / el.clientWidth)));
        }}
      >
        {banners.map((banner, i) => (
          <Link
            key={banner.image.url + i}
            href={banner.href}
            className="shop-banner"
            style={{ background: banner.color }}
          >
            <picture>
              {banner.mobileImage && (
                <source
                  media="(max-width: 768px)"
                  srcSet={banner.mobileImage.url}
                  width={banner.mobileImage.width}
                  height={banner.mobileImage.height}
                />
              )}
              <img
                src={banner.image.url}
                width={banner.image.width}
                height={banner.image.height}
                alt={banner.title ? "" : banner.alt}
                loading={i === 0 ? "eager" : "lazy"}
                fetchPriority={i === 0 ? "high" : "auto"}
              />
            </picture>
            {banner.title && (
              <span className="shop-banner-text">
                <strong>{banner.title}</strong>
                {banner.text && <span>{banner.text}</span>}
              </span>
            )}
          </Link>
        ))}
      </div>
      {count > 1 && (
        <div className="shop-banner-nav">
          <Button
            variant="plain"
            size="none"
            aria-label={playing ? text.pauseBanner : text.playBanner}
            onClick={() => setPlaying(!playing)}
          >
            {playing ? <Pause /> : <Play />}
          </Button>
          <Button
            variant="plain"
            size="none"
            aria-label={text.previousBanner}
            onClick={() => step(-1)}
          >
            <ChevronLeftIcon />
          </Button>
          <span aria-live={playing ? "off" : "polite"}>
            {current + 1} / {count}
          </span>
          <Button
            variant="plain"
            size="none"
            aria-label={text.nextBanner}
            onClick={() => step(1)}
          >
            <ChevronRightIcon />
          </Button>
        </div>
      )}
    </section>
  );
}
