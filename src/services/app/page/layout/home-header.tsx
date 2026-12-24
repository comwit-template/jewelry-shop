"use client";
import { useMobile } from "@comwit/ui";
import { Wordmark } from "@/services/app/_components/wordmark";

/** PC 홈의 머리. 배너 오른쪽에 큰 로고를 놓는다. 휴대폰은 공용 상단 막대를 쓴다. */
export function HomeHeader({ name }: { name: string }) {
  const { isMobile } = useMobile();
  if (isMobile) return null;
  return (
    <header className="shop-home-header">
      <Wordmark name={name} />
    </header>
  );
}
