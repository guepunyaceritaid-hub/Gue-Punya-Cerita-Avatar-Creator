"use client";

import { CATEGORIES } from "@/lib/assets";
import type { CategoryId } from "@/lib/types";

interface CategoryTabsProps {
  active: CategoryId;
  onChange: (id: CategoryId) => void;
  /** "vertical" for desktop sidebar, "horizontal" for mobile scroller. */
  orientation?: "vertical" | "horizontal";
}

export default function CategoryTabs({
  active,
  onChange,
  orientation = "vertical",
}: CategoryTabsProps) {
  const isVertical = orientation === "vertical";

  return (
    <div
      className={
        isVertical
          ? "flex flex-col gap-1"
          : "flex gap-2 overflow-x-auto pb-1 [-webkit-overflow-scrolling:touch]"
      }
    >
      {CATEGORIES.map((cat) => {
        const isActive = cat.id === active;
        return (
          <button
            key={cat.id}
            onClick={() => onChange(cat.id)}
            className={`flex shrink-0 items-center gap-2 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-all duration-150 ${
              isVertical ? "w-full justify-start" : "justify-center"
            } ${
              isActive
                ? "bg-brand-500 text-white shadow-soft"
                : "bg-white text-slate-500 hover:bg-brand-50 hover:text-brand-600"
            }`}
          >
            <span className="text-base leading-none">{cat.icon}</span>
            <span>{cat.label}</span>
          </button>
        );
      })}
    </div>
  );
}
