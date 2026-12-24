import { model } from "@comwit/state";
import type { LayerState } from "./types";

export const layer = model<LayerState>({
  part: "neck",
  photos: { neck: 0, hand: 0, ear: 0 },
  picks: null,
});
