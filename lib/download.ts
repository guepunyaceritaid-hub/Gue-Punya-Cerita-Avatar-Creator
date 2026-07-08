import type { RenderLayer } from "./types";

/** Canvas is drawn at this square size, then exported at native resolution. */
export const CANVAS_SIZE = 1000;

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error(`Failed to load image: ${src}`));
    img.src = src;
  });
}

/**
 * Composites all visible layers onto an offscreen canvas, in order, and
 * triggers a PNG download with a transparent background preserved.
 */
export async function downloadAvatarAsPng(
  layers: RenderLayer[],
  filename = "gpc-avatar.png"
): Promise<void> {
  const canvas = document.createElement("canvas");
  canvas.width = CANVAS_SIZE;
  canvas.height = CANVAS_SIZE;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Canvas 2D context unavailable");

  ctx.clearRect(0, 0, CANVAS_SIZE, CANVAS_SIZE);

  for (const layer of layers) {
    try {
      const img = await loadImage(layer.src);
      ctx.drawImage(img, 0, 0, CANVAS_SIZE, CANVAS_SIZE);
    } catch {
      // Skip missing/broken assets rather than failing the whole export —
      // lets the app remain usable before all real PNGs are supplied.
      continue;
    }
  }

  const dataUrl = canvas.toDataURL("image/png");
  const link = document.createElement("a");
  link.href = dataUrl;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
