import type { CategoryDef, CategoryId } from "./types";

/**
 * ============================================================================
 *  CENTRAL ASSET CONFIGURATION
 * ============================================================================
 * This is the ONLY file you need to edit when you add new PNG assets.
 * Drop your transparent PNGs into the matching folder under /public/assets/
 * and add the filename to the matching array below. The entire picker UI,
 * the randomizer, and the render stack rebuild themselves automatically —
 * no component code needs to change.
 *
 * Currently set up for 3 categories: Body, Hair, Clothes — matching the
 * assets you have right now. Adding more categories later (eyes, mouth,
 * accessories, backgrounds, etc.) just means adding a new array here plus
 * one entry in CATEGORIES — see the bottom of this file for how.
 *
 * NOTE ON HAIR: hair is split into two optional layers so hairstyles can
 * render both behind the head (ponytails, long hair) and in front of the
 * face (bangs, fringe). For a given hairstyle name, put the back piece in
 * /public/assets/hair-back/ and the front piece in /public/assets/hair-front/
 * using the SAME filename in both folders. If a hairstyle has no "back"
 * piece, just omit it from the hair-back array — only the front will render.
 * If your hair PNGs are single-piece (most common), just list them in
 * hairFront and leave hairBack empty.
 * ============================================================================
 */

export const assets = {
  body: ["body_001.png", "body_002.png"],

  // Rendered behind the head/face (e.g. ponytails, long hair falling behind shoulders)
  hairBack: [] as string[],

  // Rendered in front of the face (most hairstyles)
  hairFront: ["hair_001.png", "hair_002.png", "hair_003.png"],

  // Full outfit in one PNG (shirt + pants + shoes combined)
  clothes: ["clothes_001.png", "clothes_002.png"],
} as const;

/**
 * Ordered list of pickable categories, as shown in the sidebar/tabs.
 */
export const CATEGORIES: CategoryDef[] = [
  { id: "body", label: "Body", folder: "body", allowNone: false, icon: "🧍" },
  { id: "hair", label: "Hair", folder: "hair-front", allowNone: true, icon: "💇" },
  { id: "clothes", label: "Clothes", folder: "clothes", allowNone: true, icon: "👕" },
];

/** Filenames available for a given picker category (what shows up as thumbnails). */
export function optionsForCategory(id: CategoryId): string[] {
  switch (id) {
    case "body":
      return [...assets.body];
    case "hair":
      // Union of front/back filenames — the picker just needs to know which
      // hairstyle "names" exist; resolveLayers() figures out which pieces
      // to actually draw.
      return Array.from(new Set([...assets.hairFront, ...assets.hairBack]));
    case "clothes":
      return [...assets.clothes];
    default:
      return [];
  }
}

export function categoryFolder(id: CategoryId): string {
  return CATEGORIES.find((c) => c.id === id)?.folder ?? id;
}

/** Public path to a given category + filename. */
export function assetPath(folder: string, filename: string): string {
  return `/assets/${folder}/${filename}`;
}
