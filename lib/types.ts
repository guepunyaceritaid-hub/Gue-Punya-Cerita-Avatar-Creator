/**
 * Core types for the GPC Avatar Maker.
 *
 * The whole picker UI, the render stack, and the random/reset logic are all
 * derived from `CATEGORY_ORDER` + `assets.ts`. Nothing about individual
 * filenames is hardcoded anywhere outside of `lib/assets.ts`.
 */

export type CategoryId = "body" | "hair" | "clothes";

export interface CategoryDef {
  id: CategoryId;
  label: string;
  /** Folder under /public/assets/ that holds this category's PNGs. */
  folder: string;
  /** Whether "None" is a valid selection for this category. */
  allowNone: boolean;
  /** Small emoji used as a fallback / tab icon. */
  icon: string;
}

/**
 * Selection state: for every category we store either a filename
 * (e.g. "hair_001.png") or null (meaning "none selected").
 */
export type AvatarSelection = Record<CategoryId, string | null>;

/**
 * A single drawable layer, resolved from the current selection, in the
 * exact order it must be painted onto the canvas (back to front).
 */
export interface RenderLayer {
  key: string;
  src: string;
  category: CategoryId;
}
