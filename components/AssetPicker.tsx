"use client";

import { useState } from "react";
import { CATEGORIES, assetPath, optionsForCategory } from "@/lib/assets";
import type { CategoryId } from "@/lib/types";

interface AssetPickerProps {
  category: CategoryId;
  selected: string | null;
  onSelect: (filename: string | null) => void;
}

function Thumb({
  folder,
  filename,
  label,
  isSelected,
  onClick,
}: {
  folder: string;
  filename: string;
  label: string;
  isSelected: boolean;
  onClick: () => void;
}) {
  const [errored, setErrored] = useState(false);

  return (
    <button
      onClick={onClick}
      title={label}
      className={`group relative aspect-square overflow-hidden rounded-xl border-2 bg-brand-50/60 transition-all duration-150 hover:scale-[1.04] hover:shadow-soft active:scale-95 ${
        isSelected ? "border-brand-500 ring-2 ring-brand-200" : "border-transparent"
      }`}
    >
      {!errored ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={assetPath(folder, filename)}
          alt={label}
          loading="lazy"
          draggable={false}
          onError={() => setErrored(true)}
          className="h-full w-full select-none object-contain p-1.5"
        />
      ) : (
        <div className="flex h-full w-full flex-col items-center justify-center gap-1 p-1 text-center">
          <span className="text-lg">🖼️</span>
          <span className="text-[10px] leading-tight text-brand-300">{label}</span>
        </div>
      )}
      {isSelected && (
        <span className="absolute right-1 top-1 flex h-4 w-4 items-center justify-center rounded-full bg-brand-500 text-[10px] text-white shadow">
          ✓
        </span>
      )}
    </button>
  );
}

export default function AssetPicker({ category, selected, onSelect }: AssetPickerProps) {
  const catDef = CATEGORIES.find((c) => c.id === category);
  const options = optionsForCategory(category);
  const folder = catDef?.folder ?? category;

  return (
    <div className="animate-popIn">
      <h3 className="mb-3 text-sm font-semibold text-slate-500">
        {catDef?.icon} {catDef?.label}
      </h3>
      <div className="grid grid-cols-4 gap-2.5 sm:grid-cols-5">
        {catDef?.allowNone && (
          <button
            onClick={() => onSelect(null)}
            title="None"
            className={`flex aspect-square flex-col items-center justify-center gap-1 rounded-xl border-2 bg-white text-slate-400 transition-all duration-150 hover:scale-[1.04] hover:shadow-soft active:scale-95 ${
              selected === null ? "border-brand-500 ring-2 ring-brand-200" : "border-slate-100"
            }`}
          >
            <span className="text-lg">🚫</span>
            <span className="text-[10px]">None</span>
          </button>
        )}
        {options.map((filename) => (
          <Thumb
            key={filename}
            folder={folder}
            filename={filename}
            label={filename.replace(/\.png$/i, "")}
            isSelected={selected === filename}
            onClick={() => onSelect(filename)}
          />
        ))}
      </div>
      {options.length === 0 && (
        <p className="mt-3 text-sm text-brand-300">
          No assets yet — drop PNGs into{" "}
          <code className="rounded bg-brand-50 px-1 py-0.5 text-xs">/public/assets/{folder}</code>{" "}
          and list them in <code className="rounded bg-brand-50 px-1 py-0.5 text-xs">lib/assets.ts</code>.
        </p>
      )}
    </div>
  );
}
