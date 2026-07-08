"use client";

import { useEffect } from "react";
import { useAvatarState } from "@/hooks/useAvatarState";
import { getAllAssetSrcs } from "@/lib/avatarEngine";
import AvatarCanvas from "@/components/AvatarCanvas";
import Toolbar from "@/components/Toolbar";
import CategoryTabs from "@/components/CategoryTabs";
import AssetPicker from "@/components/AssetPicker";

export default function Home() {
  const {
    selection,
    layers,
    activeCategory,
    setActiveCategory,
    selectAsset,
    randomize,
    reset,
  } = useAvatarState();

  // Preload every referenced PNG once on mount to avoid flicker when
  // switching between options that were already loaded.
  useEffect(() => {
    const srcs = getAllAssetSrcs();
    const imgs = srcs.map((src) => {
      const img = new Image();
      img.src = src;
      return img;
    });
    return () => {
      imgs.length = 0;
    };
  }, []);

  return (
    <main className="mx-auto flex min-h-screen w-full max-w-6xl flex-col gap-6 px-4 py-6 sm:px-6 lg:px-8">
      <header className="flex flex-col items-center gap-1 text-center">
        <h1 className="text-2xl font-extrabold tracking-tight text-slate-800 sm:text-3xl">
          🎨 GPC Avatar Maker
        </h1>
        <p className="text-sm text-slate-500">
          Mix, match, and download your own GPC character.
        </p>
      </header>

      <div className="flex flex-1 flex-col gap-6 lg:flex-row lg:items-start">
        {/* Left: category list (desktop only) */}
        <aside className="hidden w-44 shrink-0 lg:block">
          <CategoryTabs active={activeCategory} onChange={setActiveCategory} orientation="vertical" />
        </aside>

        {/* Center: avatar preview + toolbar */}
        <section className="order-1 flex flex-1 flex-col items-center gap-5 lg:order-2">
          <AvatarCanvas layers={layers} />
          <Toolbar layers={layers} onRandom={randomize} onReset={reset} />

          {/* Category tabs (mobile/tablet only), stacked under the canvas */}
          <div className="w-full max-w-[480px] lg:hidden">
            <CategoryTabs
              active={activeCategory}
              onChange={setActiveCategory}
              orientation="horizontal"
            />
          </div>
        </section>

        {/* Right: asset picker panel */}
        <aside className="order-2 w-full rounded-xl2 bg-brand-50/40 p-4 lg:order-3 lg:w-72 lg:shrink-0 lg:p-5">
          <AssetPicker
            category={activeCategory}
            selected={selection[activeCategory]}
            onSelect={(filename) => selectAsset(activeCategory, filename)}
          />
        </aside>
      </div>
    </main>
  );
}
