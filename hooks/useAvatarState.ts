"use client";

import { useCallback, useMemo, useState } from "react";
import { getDefaultSelection, getRandomSelection, resolveLayers } from "@/lib/avatarEngine";
import type { AvatarSelection, CategoryId } from "@/lib/types";

/**
 * Single source of truth for the avatar being built. Keeping this in one
 * hook avoids duplicated state/logic across components — every component
 * reads/writes through here.
 */
export function useAvatarState() {
  const [selection, setSelection] = useState<AvatarSelection>(() => getDefaultSelection());
  const [activeCategory, setActiveCategory] = useState<CategoryId>("hair");

  const selectAsset = useCallback((category: CategoryId, filename: string | null) => {
    setSelection((prev) => ({ ...prev, [category]: filename }));
  }, []);

  const randomize = useCallback(() => {
    setSelection(getRandomSelection());
  }, []);

  const reset = useCallback(() => {
    setSelection(getDefaultSelection());
  }, []);

  const layers = useMemo(() => resolveLayers(selection), [selection]);

  return {
    selection,
    layers,
    activeCategory,
    setActiveCategory,
    selectAsset,
    randomize,
    reset,
  };
}
