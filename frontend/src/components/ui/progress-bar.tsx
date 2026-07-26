/**
 * CS CAMPUS — XP Progress Bar
 * Gradient progress bar with glow effect
 */
"use client";

import { cn } from "@/lib/utils";

interface ProgressBarProps {
  value: number;
  max?: number;
  color?: "blue" | "purple" | "green" | "orange" | "cyan";
  size?: "sm" | "md" | "lg";
  showLabel?: boolean;
  label?: string;
  className?: string;
}

const colorMap = {
  blue: { bar: "from-blue-500 to-blue-400", glow: "shadow-[0_0_12px_rgba(59,130,246,0.5)]" },
  purple: { bar: "from-purple-500 to-purple-400", glow: "shadow-[0_0_12px_rgba(139,92,246,0.5)]" },
  green: { bar: "from-emerald-500 to-emerald-400", glow: "shadow-[0_0_12px_rgba(16,185,129,0.5)]" },
  orange: { bar: "from-amber-500 to-amber-400", glow: "shadow-[0_0_12px_rgba(245,158,11,0.5)]" },
  cyan: { bar: "from-cyan-500 to-cyan-400", glow: "shadow-[0_0_12px_rgba(6,182,212,0.5)]" },
};

const sizeMap = { sm: "h-1.5", md: "h-2.5", lg: "h-4" };

export default function ProgressBar({
  value, max = 100, color = "blue", size = "md", showLabel = false, label, className,
}: ProgressBarProps) {
  const percentage = Math.min((value / max) * 100, 100);
  const { bar, glow } = colorMap[color];

  return (
    <div className={cn("w-full", className)}>
      {showLabel && (
        <div className="flex justify-between items-center mb-1.5">
          <span className="text-xs text-slate-400">{label}</span>
          <span className="text-xs font-medium text-slate-300">{Math.round(percentage)}%</span>
        </div>
      )}
      <div className={cn("w-full rounded-full bg-white/[0.06] overflow-hidden", sizeMap[size])}>
        <div
          style={{ width: `${percentage}%`, transition: "width 0.8s ease" }}
          className={cn("h-full rounded-full bg-gradient-to-r", bar, glow)}
        />
      </div>
    </div>
  );
}
