"use client";

import type { RenderLayer } from "@/lib/types";
import LayerImage from "./LayerImage";

interface AvatarCanvasProps {
  layers: RenderLayer[];
}

/**
 * The large center preview. Purely visual — stacks LayerImage components
 * in paint order inside a fixed square aspect-ratio box.
 */
export default function AvatarCanvas({ layers }: AvatarCanvasProps) {
  return (
    <div className="flex w-full flex-col items-center gap-4">
      <div
        className="relative aspect-square w-full max-w-[480px] overflow-hidden rounded-xl2 border border-brand-100 bg-white shadow-softLg transition-shadow duration-300"
        aria-label="Avatar preview"
      >
        {layers.length === 0 && (
          <div className="absolute inset-0 flex items-center justify-center text-sm text-brand-300">
            Your avatar will appear here
          </div>
        )}
        {layers.map((layer, i) => (
          <LayerImage key={layer.key} layer={layer} index={i} />
        ))}
      </div>
    </div>
  );
}
