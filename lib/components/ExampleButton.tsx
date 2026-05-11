"use client";

interface ExampleButtonProps {
  label: string;
  onClick: () => void;
}

export function ExampleButton({ label, onClick }: ExampleButtonProps) {
  return (
    <button
      onClick={onClick}
      className="px-3 py-1.5 text-xs font-mono text-zinc-400 bg-zinc-800 hover:bg-zinc-700 hover:text-zinc-200 border border-zinc-700 rounded-md transition-colors"
    >
      {label}
    </button>
  );
}
