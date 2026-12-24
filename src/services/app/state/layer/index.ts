"use client";
export * from "./types";
import { create } from "@comwit/state";
import { layer } from "./model";
import { pickActions } from "./actions/pick";
import type { LayerActions, LayerState } from "./types";
export const useLayer = create<LayerState, LayerActions>(layer, {
  actions: [pickActions],
});
