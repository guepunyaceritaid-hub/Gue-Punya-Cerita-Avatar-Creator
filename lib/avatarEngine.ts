import { assets, CATEGORIES, optionsForCategory } from "./assets";
import type { AvatarSelection, CategoryId, RenderLayer } from "./types";

/**
 * The default avatar shown on first load / after Reset.
 * First available option per category, "none" for optional categories
 * that look better empty by default.
 */
export function getDefaultSelection(): AvatarSelection {
  const selection = {} as AvatarSelection;
  for (const cat of CATEGORIES) {
    const options = optionsForCategory(cat.id);
    selection[cat.id] = options[0] ?? null;
  }
  return selection;
}

/**
 * Builds a fully random avatar. Categories that allow "none" have a chance
 * of being skipped so randomized results feel varied rather than maximal.
 */
export function getRandomSelection(): AvatarSelection {
  const selection = {} as AvatarSelection;
  for (const cat of CATEGORIES) {
    const options = optionsForCategory(cat.id);
    if (options.length === 0) {
      selection[cat.id] = null;
      continue;
    }
    if (cat.allowNone && Math.random() < 0.2) {
      selection[cat.id] = null;
      continue;
    }
    const pick = options[Math.floor(Math.random() * options.length)];
    selection[cat.id] = pick;
  }
  return selection;
}

/**
 * Resolves the current selection into an ordered list of drawable layers,
 * back-to-front, exactly matching the required paint order:
 *
 * Body → Clothes → Hair(back) → Hair(front)
 *
 * (The "Body" layer already contains the head/face shape, so there is no
 * separate "Head" asset slot — see README for the rationale. Eyes,
 * eyebrows, mouth, background, and accessories aren't wired up yet since
 * there are no assets for them — see README "Adding more categories".)
 */
export function resolveLayers(selection: AvatarSelection): RenderLayer[] {
  const layers: RenderLayer[] = [];

  const push = (category: CategoryId, folder: string, filename: string | null) => {
    if (!filename) return;
    layers.push({
      key: `${category}-${filename}`,
      src: `/assets/${folder}/${filename}`,
      category,
    });
  };

  push("body", "body", selection.body);
  push("clothes", "clothes", selection.clothes);

  // Hair back piece: only draw if this hairstyle filename exists in hairBack
  if (selection.hair && assets.hairBack.includes(selection.hair as never)) {
    push("hair", "hair-back", selection.hair);
  }

  // Hair front piece: only draw if this hairstyle filename exists in hairFront
  if (selection.hair && assets.hairFront.includes(selection.hair as never)) {
    push("hair", "hair-front", selection.hair);
  }

  return layers;
}

/** All PNG src paths currently referenced by the app, used for preloading. */
export function getAllAssetSrcs(): string[] {
  const srcs: string[] = [];
  for (const cat of CATEGORIES) {
    const options = optionsForCategory(cat.id);
    for (const filename of options) {
      if (cat.id === "hair") {
        if (assets.hairBack.includes(filename as never)) {
          srcs.push(`/assets/hair-back/${filename}`);
        }
        if (assets.hairFront.includes(filename as never)) {
          srcs.push(`/assets/hair-front/${filename}`);
        }
      } else {
        srcs.push(`/assets/${cat.folder}/${filename}`);
      }
    }
  }
  return srcs;
}
