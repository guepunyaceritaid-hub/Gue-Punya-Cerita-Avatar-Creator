"use client";

interface RandomButtonProps {
  onClick: () => void;
}

export default function RandomButton({ onClick }: RandomButtonProps) {
  return (
    <button
      onClick={onClick}
      className="flex items-center justify-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-brand-600 shadow-soft transition-all duration-150 hover:-translate-y-0.5 hover:shadow-softLg active:translate-y-0 active:animate-wiggle"
    >
      <span className="text-base">🎲</span>
      Randomize
    </button>
  );
}
