"use client";
import { useEffect, useRef, type ReactNode } from "react";
import { drawWear, lengthOfSku, type Layer } from "@/lib/fitting";
import type { FittingPhoto as Photo } from "@/lib/storefront";
import { cn } from "@/lib/utils";

const DURATION = 520;
type Shown = { length: number; alpha: number };

/** 목, 손, 귀 사진 위에 고른 상품을 실제 비율로 얹어 그린다. 길이를 바꾸면 줄이 새 길이까지 늘어진다. */
export function FittingPhoto({
  photo,
  layers,
  label,
  className,
  eager,
  children,
}: {
  photo: Photo;
  layers: Layer[];
  label: string;
  className?: string;
  eager?: boolean;
  children?: ReactNode;
}) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const loaded = useRef(new Map<string, HTMLImageElement>());
  const shown = useRef(new Map<string, Shown>());

  useEffect(() => {
    const el = canvas.current;
    const ctx = el?.getContext("2d");
    if (!el || !ctx) return;
    let frame = 0;
    let stopped = false;
    // 긴 줄을 먼저 그려 짧은 줄이 위에 오게 한다.
    const items = layers
      .flatMap(({ product, sku, spot }) =>
        product.detail.wear
          ? [
              {
                key: product.id,
                wear: product.detail.wear,
                spot,
                length: lengthOfSku(sku),
              },
            ]
          : [],
      )
      .map((item, index, all) => ({
        ...item,
        order: all.slice(0, index).filter(({ spot }) => spot === item.spot)
          .length,
      }))
      .toSorted((a, b) => b.length - a.length);

    function paint(values: ReadonlyMap<string, Shown>) {
      if (!el || !ctx) return;
      const { clientWidth: width, clientHeight: height } = el;
      if (!width) return;
      const ratio = Math.min(2, window.devicePixelRatio || 1);
      if (el.width !== Math.round(width * ratio)) {
        el.width = Math.round(width * ratio);
        el.height = Math.round(height * ratio);
      }
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, el.width, el.height);
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      for (const { key, wear, spot, order } of items) {
        const value = values.get(key);
        if (!value) continue;
        ctx.globalAlpha = value.alpha;
        drawWear(ctx, {
          photo,
          size: { width, height },
          wear,
          spot,
          order,
          length: value.length,
          images: loaded.current,
        });
      }
      ctx.globalAlpha = 1;
    }

    const target = new Map<string, Shown>(
      items.map(({ key, length }) => [key, { length, alpha: 1 }]),
    );
    const from = new Map<string, Shown>(
      items.map(({ key, length }) => [
        key,
        shown.current.get(key) ?? { length: length * 0.96, alpha: 0 },
      ]),
    );
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    void load(
      loaded.current,
      items.flatMap(({ wear }) =>
        [wear.chain?.url, wear.piece?.url].filter((url) => url !== undefined),
      ),
    ).then(() => {
      if (stopped) return;
      const started = performance.now();
      const step = (now: number) => {
        const t = still ? 1 : Math.min(1, (now - started) / DURATION);
        const eased = 1 - (1 - t) ** 3;
        const values = new Map<string, Shown>();
        for (const [key, to] of target) {
          const start = from.get(key) ?? to;
          values.set(key, {
            length: start.length + (to.length - start.length) * eased,
            alpha: start.alpha + (to.alpha - start.alpha) * eased,
          });
        }
        shown.current = values;
        paint(values);
        if (t < 1) frame = requestAnimationFrame(step);
      };
      frame = requestAnimationFrame(step);
    });
    const observer = new ResizeObserver(() => paint(shown.current));
    observer.observe(el);
    return () => {
      stopped = true;
      cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, [photo, layers]);

  return (
    <div className={cn("shop-fitting", className)}>
      <img
        src={photo.image.url}
        width={photo.image.width}
        height={photo.image.height}
        alt={label}
        loading={eager ? "eager" : "lazy"}
      />
      <canvas ref={canvas} aria-hidden="true" />
      {children}
    </div>
  );
}

/** 이미 받은 사진은 다시 받지 않는다. 못 받은 사진은 빼고 그린다. */
async function load(saved: Map<string, HTMLImageElement>, urls: string[]) {
  await Promise.all(
    urls.map(async (url) => {
      if (saved.has(url)) return;
      const image = new Image();
      image.src = url;
      await image.decode().then(
        () => saved.set(url, image),
        () => undefined,
      );
    }),
  );
}
