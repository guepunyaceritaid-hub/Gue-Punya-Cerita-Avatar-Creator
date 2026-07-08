"use client";

import type { RenderLayer } from "@/lib/types";
import RandomButton from "./RandomButton";
import DownloadButton from "./DownloadButton";

interface ToolbarProps {
  layers: RenderLayer[];
  onRandom: () => void;
  onReset: () => void;
}

export default function Toolbar({ layers, onRandom, onReset }: ToolbarProps) {
  return (
    <div className="flex w-full max-w-[480px] flex-wrap items-center justify-center gap-2.5">
      <RandomButton onClick={onRandom} />
      <button
        onClick={onReset}
        className="flex items-center justify-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-slate-500 shadow-soft transition-all duration-150 hover:-translate-y-0.5 hover:text-brand-600 hover:shadow-softLg active:translate-y-0"
      >
        <span className="text-base">↺</span>
        Reset
      </button>
      <DownloadButton layers={layers} />
    </div>
  );
}
