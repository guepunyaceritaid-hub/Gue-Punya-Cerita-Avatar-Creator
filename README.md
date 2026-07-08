# GPC Avatar Maker

A Picrew-style, layered-PNG avatar builder for your own GPC character assets.
Next.js 15 + React + TypeScript + Tailwind CSS. No backend, no database —
everything runs client-side and avatars are exported straight to PNG.

Currently configured for **3 categories**: Body, Hair, Clothes — matching
the assets available right now. It's built so more categories (eyes,
accessories, backgrounds, etc.) can be added later without rewriting
anything — see "Adding more categories" below.

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Adding your own art

1. Drop your transparent PNG layers into the matching folder under
   `public/assets/`:

   ```
   public/assets/
     body/            body_001.png, body_002.png, ...
     hair-front/      hairstyles that sit IN FRONT of the face (most hair)
     hair-back/       hairstyles that sit BEHIND the head (ponytails, etc.)
     clothes/         full outfit PNGs (shirt+pants+shoes combined)
   ```

   For a hairstyle that needs both a back and front piece, use the **same
   filename** in both `hair-back/` and `hair-front/`. Most hairstyles only
   need `hair-front/`.

2. Register the filenames in `lib/assets.ts` — this is the **only** file you
   ever need to touch to add new content. Every picker, the randomizer, and
   the render stack rebuild themselves automatically from this file.

3. All PNGs for a given avatar should share the same canvas size (e.g.
   1000×1000px) with the character in the same position, so layers overlap
   perfectly. The app never resizes individual layers.

## How rendering works

The paint order (back → front) is fixed in `lib/avatarEngine.ts`:

```
Body → Clothes → Hair(back) → Hair(front)
```

> Note: the "Head" concept is treated as part of the Body PNG (the body
> asset already includes the head/face shape), since there's no separate
> head asset. Eyes, eyebrows, mouth, accessories, and background aren't
> wired up since there's no art for them yet — see below for how to add
> them when you do.

## Adding more categories later (eyes, accessories, backgrounds, etc.)

When you have more art, extending this is 3 small edits:

1. **`lib/types.ts`** — add the new id to `CategoryId`, e.g.:
   ```ts
   export type CategoryId = "body" | "hair" | "clothes" | "eyes";
   ```
2. **`lib/assets.ts`** — add a new array to `assets`, a new entry to
   `CATEGORIES`, and a new `case` in `optionsForCategory()`.
3. **`lib/avatarEngine.ts`** — add one `push("eyes", "eyes", selection.eyes);`
   line in `resolveLayers()` at the position in the stack where it should
   render (and to `getAllAssetSrcs()` for preloading).

No component code needs to change — pickers, randomizer, and the canvas all
read from `CATEGORIES`/`assets` automatically.

## Project structure

```
app/                 Next.js App Router pages, layout, global styles
components/          AvatarCanvas, LayerImage, CategoryTabs, AssetPicker,
                     Toolbar, RandomButton, DownloadButton
hooks/useAvatarState.ts   Centralized avatar selection state
lib/assets.ts        <-- EDIT THIS to add new art
lib/types.ts          Shared TypeScript types
lib/avatarEngine.ts   Default/random selection + layer resolution
lib/download.ts       Canvas compositing + PNG export
public/assets/        Your PNG art, organized by category
```

## Features

- Category sidebar (Body, Hair, Clothes)
- Live avatar preview, updates instantly with no page reloads
- 🎲 Randomize — picks a full random look
- ↺ Reset — returns to the default look
- ⬇️ Download PNG — composites all visible layers onto a canvas and exports
  `gpc-avatar.png` with a transparent background
- Fully responsive: sidebar + right panel on desktop, stacked scrollable
  tabs on mobile
- Lazy-loaded thumbnails, asset preloading to avoid flicker
- Graceful fallback thumbnails/layers if a listed PNG is missing, so the app
  stays usable while you're still producing art

## Deploying so anyone can use it (Vercel)

1. Push this project to a GitHub repo.
2. Go to vercel.com, sign in with GitHub, "Add New Project", pick the repo.
3. Vercel auto-detects Next.js — click Deploy.
4. You'll get a public link like `your-project.vercel.app`.

Every time you push new PNGs + update `lib/assets.ts` and push to GitHub,
Vercel redeploys automatically.

## Tech notes

- `next.config.mjs` sets `images.unoptimized: true` since layer PNGs are
  served as plain static files and swapped very frequently — Next's Image
  optimizer isn't a good fit here.
- PNG export uses the Canvas 2D API directly (`lib/download.ts`) rather than
  a screenshot library, so transparency is preserved exactly and there are
  no extra dependencies.
