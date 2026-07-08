"use client";

import { useState } from "react";
import { downloadAvatarAsPng } from "@/lib/download";
import type { RenderLayer } from "@/lib/types";

interface DownloadButtonProps {
  layers: RenderLayer[];
}

export default function DownloadButton({ layers }: DownloadButtonProps) {
  const [isDownloading, setIsDownloading] = useState(false);

  const handleDownload = async () => {
    setIsDownloading(true);
    try {
      await downloadAvatarAsPng(layers, "gpc-avatar.png");
    } finally {
      setIsDownloading(false);
    }
  };

  return (
    <button
      onClick={handleDownload}
      disabled={isDownloading}
      className="flex items-center justify-center gap-2 rounded-xl bg-brand-500 px-5 py-3 text-sm font-semibold text-white shadow-soft transition-all duration-150 hover:-translate-y-0.5 hover:bg-brand-600 hover:shadow-softLg active:translate-y-0 disabled:cursor-wait disabled:opacity-70"
    >
      <span className="text-base">{isDownloading ? "⏳" : "⬇️"}</span>
      {isDownloading ? "Preparing…" : "Download PNG"}
    </button>
  );
}
