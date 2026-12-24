"use client";
import Link from "next/link";
import { useEffect, useRef, type CSSProperties } from "react";
import { band, drawChain } from "@/lib/fitting";
import { cn } from "@/lib/utils";

/**
 * 가는 은 줄 하나에 글자를 매단 로고. 이름을 바꾸면 글자 수에 맞춰 다시 나눈다.
 * 줄의 처짐은 CSS 변수 `--sag` 로 정하고, 줄과 글자가 같은 곡선을 따른다. 줄 사진은 `public/brand/chain.webp` 다.
 */
export function Wordmark({
  name,
  className,
}: {
  name: string;
  className?: string;
}) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const letters = Array.from(name.replaceAll(/\s/g, ""));

  useEffect(() => {
    const el = canvas.current;
    const ctx = el?.getContext("2d");
    if (!el || !ctx) return;
    const strip = new Image();
    strip.src = "/brand/chain.webp";
    const paint = () => {
      const { clientWidth: width, clientHeight: height } = el;
      if (!width || !strip.naturalWidth) return;
      const ratio = Math.min(2, window.devicePixelRatio || 1);
      el.width = Math.round(width * ratio);
      el.height = Math.round(height * ratio);
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      ctx.imageSmoothingQuality = "high";
      const style = getComputedStyle(el);
      const sag = Number.parseFloat(style.getPropertyValue("--sag")) || 0;
      const top = Number.parseFloat(style.getPropertyValue("--top")) || 4;
      const thick = Number.parseFloat(style.getPropertyValue("--chain")) || 3;
      ctx.shadowColor = "rgba(20, 20, 22, 0.16)";
      ctx.shadowBlur = 3 * ratio;
      ctx.shadowOffsetY = 2 * ratio;
      drawChain(ctx, strip, band([-6, top], [width + 6, top], sag, 200), thick);
    };
    strip.addEventListener("load", paint);
    const observer = new ResizeObserver(paint);
    observer.observe(el);
    return () => {
      strip.removeEventListener("load", paint);
      observer.disconnect();
    };
  }, []);

  return (
    <Link href="/" aria-label={name} className={cn("shop-wordmark", className)}>
      <canvas ref={canvas} aria-hidden="true" />
      {letters.map((letter, index) => (
        <span
          key={index}
          aria-hidden="true"
          style={{ "--at": (index + 0.5) / letters.length } as CSSProperties}
        >
          {letter}
        </span>
      ))}
    </Link>
  );
}
