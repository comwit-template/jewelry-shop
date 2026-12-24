"use client";
import { useState } from "react";
import { Button } from "@/lib/components/ui/button";
import { Input } from "@/lib/components/ui/input";
import { TextField } from "@/lib/components/ui/text-field";
import {
  fittingParts,
  fittingSpots,
  type FittingPart,
  type FittingPhoto,
  type FittingSpot,
} from "@/lib/storefront";
import { ImageField } from "@/services/admin/_components";

const PARTS: Record<FittingPart, string> = {
  neck: "목",
  hand: "손",
  ear: "귀",
};
const SPOTS: Record<FittingSpot, string> = {
  neck: "줄이 목 뒤로 넘어가는 두 점",
  ring: "넷째 손가락",
  middle: "가운뎃손가락",
  index: "집게손가락",
  pinky: "새끼손가락",
  wrist: "손목",
  lobe: "귓불",
  rim: "귓바퀴",
};
type Target = { spot: FittingSpot; end: "a" | "b" };

/** 겹쳐 보기 바탕 사진. 자리를 고른 뒤 사진에서 왼쪽 끝과 오른쪽 끝을 차례로 누른다. */
export function FittingEditor({
  photos,
  onChange,
}: {
  photos: FittingPhoto[];
  onChange(photos: FittingPhoto[]): void;
}) {
  const replace = (index: number, patch: Partial<FittingPhoto>) =>
    onChange(
      photos.map((photo, i) => (i === index ? { ...photo, ...patch } : photo)),
    );
  return (
    <div className="space-y-6">
      {photos.map((photo, index) => (
        <PhotoEditor
          key={photo.image.url}
          photo={photo}
          onChange={(patch) => replace(index, patch)}
          onRemove={() => onChange(photos.filter((_, i) => i !== index))}
        />
      ))}
      <div className="grid gap-3 sm:grid-cols-3">
        {fittingParts.map((part) => (
          <ImageField
            key={part}
            label={`${PARTS[part]} 사진 추가`}
            helperText="세로 4:5 사진. 아무것도 걸치지 않은 모습"
            disabled={photos.length >= 12}
            onImage={(image) =>
              onChange([
                ...photos,
                {
                  part,
                  name: PARTS[part],
                  image,
                  width: part === "ear" ? 14 : 24,
                  spots: fittingSpots[part].map((id) => ({
                    id,
                    a: [0.4, 0.5],
                    b: [0.6, 0.5],
                  })),
                },
              ])
            }
          />
        ))}
      </div>
    </div>
  );
}

function PhotoEditor({
  photo,
  onChange,
  onRemove,
}: {
  photo: FittingPhoto;
  onChange(patch: Partial<FittingPhoto>): void;
  onRemove(): void;
}) {
  const [target, setTarget] = useState<Target>({
    spot: fittingSpots[photo.part][0],
    end: "a",
  });
  // 귓불은 한 점이라 두 끝을 같이 옮긴다.
  const single = target.spot === "lobe";
  function mark(x: number, y: number) {
    const point: [number, number] = [
      Math.round(Math.min(1, Math.max(0, x)) * 1000) / 1000,
      Math.round(Math.min(1, Math.max(0, y)) * 1000) / 1000,
    ];
    onChange({
      spots: photo.spots.map((spot) =>
        spot.id !== target.spot
          ? spot
          : single
            ? { ...spot, a: point, b: point }
            : { ...spot, [target.end]: point },
      ),
    });
    if (!single) setTarget({ ...target, end: target.end === "a" ? "b" : "a" });
  }
  return (
    <section className="flex flex-wrap gap-5 rounded-card border border-border p-4">
      <Button
        type="button"
        variant="plain"
        size="none"
        className="relative w-56 cursor-crosshair self-start active:scale-100"
        aria-label={`${SPOTS[target.spot]} 자리 찍기`}
        onClick={(event) => {
          const box = event.currentTarget.getBoundingClientRect();
          mark(
            (event.clientX - box.left) / box.width,
            (event.clientY - box.top) / box.height,
          );
        }}
      >
        <img
          src={photo.image.url}
          width={photo.image.width}
          height={photo.image.height}
          alt=""
          className="h-auto w-full"
        />
        <svg
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 size-full"
        >
          {photo.spots.map(({ id, a, b }) => (
            <line
              key={id}
              x1={a[0] * 100}
              y1={a[1] * 100}
              x2={b[0] * 100 + 0.01}
              y2={b[1] * 100}
              stroke="currentColor"
              strokeLinecap="round"
              vectorEffect="non-scaling-stroke"
              className={
                id === target.spot
                  ? "text-destructive"
                  : "text-foreground opacity-40"
              }
              strokeWidth={id === target.spot ? 5 : 3}
            />
          ))}
        </svg>
      </Button>
      <div className="min-w-60 flex-1 space-y-3">
        <TextField label="사진 이름" required>
          <Input
            value={photo.name}
            maxLength={20}
            onChange={(event) => onChange({ name: event.target.value })}
          />
        </TextField>
        <TextField
          label="사진 가로에 담긴 길이 (cm)"
          helperText="줄 길이의 비율을 여기에 맞춥니다."
        >
          <Input
            type="number"
            min={3}
            max={100}
            step={0.5}
            value={photo.width}
            onChange={(event) =>
              onChange({ width: Number(event.target.value) })
            }
          />
        </TextField>
        <div
          className="flex flex-wrap gap-2"
          role="group"
          aria-label="찍을 자리"
        >
          {photo.spots.map(({ id }) => (
            <Button
              key={id}
              type="button"
              size="sm"
              variant={id === target.spot ? "default" : "outline"}
              aria-pressed={id === target.spot}
              onClick={() => setTarget({ spot: id, end: "a" })}
            >
              {SPOTS[id]}
            </Button>
          ))}
        </div>
        <p className="text-body-sm text-muted-foreground">
          {single
            ? "사진에서 귀걸이가 걸리는 점을 누르세요."
            : `사진에서 ${target.end === "a" ? "왼쪽" : "오른쪽"} 끝을 누르세요.`}
        </p>
        <Button type="button" size="sm" variant="ghost" onClick={onRemove}>
          사진 삭제
        </Button>
      </div>
    </section>
  );
}
