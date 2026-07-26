/**
 * CS CAMPUS — GlassCard Component
 * Reusable glassmorphism card with hover effects
 */
"use client";

import { cn } from "@/lib/utils";
import React from "react";

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
  onClick?: () => void;
  padding?: "sm" | "md" | "lg";
}

const paddingSizes = { sm: "p-4", md: "p-5", lg: "p-6" };

export default function GlassCard({
  children, className, hover = true, onClick, padding = "md",
}: GlassCardProps) {
  return (
    <div
      onClick={onClick}
      className={cn(
        "rounded-2xl border border-white/[0.06] bg-white/[0.03]",
        "transition-all duration-300",
        paddingSizes[padding],
        hover && "hover-lift cursor-pointer",
        className
      )}
    >
      {children}
    </div>
  );
}
