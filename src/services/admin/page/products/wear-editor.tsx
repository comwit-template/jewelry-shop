"use client";
import { Trash2 } from "lucide-react";
import { Button } from "@/lib/components/ui/button";
import { Input } from "@/lib/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/lib/components/ui/select";
import { TextField } from "@/lib/components/ui/text-field";
import type { Wear } from "@/lib/commerce";
import { ImageField } from "@/services/admin/_components";

const PLACES: Record<Wear["place"], string> = {
  neck: "목",
  wrist: "손목",
  finger: "손가락",
  lobe: "귓불",
  rim: "귓바퀴",
};

/** 겹쳐 보기에 얹는 줄과 조각. 자리를 고르지 않으면 겹쳐 보기에 나오지 않는다. */
export function WearEditor({
  wear,
  onChange,
}: {
  wear?: Wear;
  onChange(wear?: Wear): void;
}) {
  const update = (patch: Partial<Wear>) =>
    wear && onChange({ ...wear, ...patch });
  return (
    <div className="space-y-4">
      <TextField label="걸치는 자리">
        <Select
          value={wear?.place ?? "none"}
          onValueChange={(value) =>
            onChange(
              value === "none"
                ? undefined
                : {
                    thickness: 1.5,
                    width: 8,
                    ...wear,
                    place: value as Wear["place"],
                  },
            )
          }
        >
          <SelectTrigger className="w-full" aria-label="걸치는 자리">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="none">겹쳐 보기에 넣지 않음</SelectItem>
            {Object.entries(PLACES).map(([value, label]) => (
              <SelectItem key={value} value={value}>
                {label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </TextField>
      {wear && (
        <>
          {(wear.place === "neck" || wear.place === "wrist") && (
            <Part
              label="줄 사진"
              helperText="배경이 투명하고 좌우 끝까지 곧게 이어진 가로 사진입니다. 길이는 옵션 값(예: 45cm)에서 읽습니다."
              image={wear.chain}
              onImage={(chain) => update({ chain })}
            >
              <TextField label="줄 굵기 (mm)">
                <Input
                  type="number"
                  min={0.5}
                  max={20}
                  step={0.1}
                  value={wear.thickness}
                  onChange={(event) =>
                    update({ thickness: Number(event.target.value) })
                  }
                />
              </TextField>
            </Part>
          )}
          <Part
            label={wear.place === "neck" ? "펜던트 사진" : "걸친 모습 사진"}
            helperText="배경이 투명하고 여백을 자른 사진입니다. 반지와 뱅글은 앞에서 보이는 쪽만 찍은 사진을 넣으세요."
            image={wear.piece}
            onImage={(piece) => update({ piece })}
          >
            <TextField label="가로 길이 (mm)">
              <Input
                type="number"
                min={1}
                max={80}
                step={0.5}
                value={wear.width}
                onChange={(event) =>
                  update({ width: Number(event.target.value) })
                }
              />
            </TextField>
          </Part>
        </>
      )}
    </div>
  );
}

function Part({
  label,
  helperText,
  image,
  onImage,
  children,
}: {
  label: string;
  helperText: string;
  image?: Wear["chain"];
  onImage(image?: Wear["chain"]): void;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-3">
      {image ? (
        <div className="flex items-end gap-4">
          <img
            src={image.thumb ?? image.url}
            alt={label}
            className="h-20 w-32 bg-muted object-contain p-2"
          />
          <Button
            type="button"
            size="icon"
            variant="ghost"
            aria-label={`${label} 제거`}
            onClick={() => onImage(undefined)}
          >
            <Trash2 />
          </Button>
          {children}
        </div>
      ) : (
        <ImageField label={label} helperText={helperText} onImage={onImage} />
      )}
    </div>
  );
}
