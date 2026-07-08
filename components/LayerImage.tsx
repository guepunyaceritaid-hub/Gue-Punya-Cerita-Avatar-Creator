"use client";

import { useState } from "react";
import type { RenderLayer } from "@/lib/types";

interface LayerImageProps {
  layer: RenderLayer;
  /** z-index-like paint order — higher renders on top. */
  index: number;
}

/**
 * A single absolutely-positioned PNG layer inside the avatar stack.
 * Every layer occupies the exact same box so PNGs overlap perfectly —
 * per the spec, individual layers are never resized.
 */
export default function LayerImage({ layer, index }: LayerImageProps) {
  const [errored, setErrored] = useState(false);

  if (errored) return null;

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={layer.src}
      alt=""
      draggable={false}
      onError={() => setErrored(true)}
      className="absolute inset-0 h-full w-full select-none object-contain"
      style={{ zIndex: index }}
    />
  );
}
