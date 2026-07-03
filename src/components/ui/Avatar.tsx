"use client";
import { cn, initials } from "@/lib/utils";

export function Avatar({
  name,
  size = "md",
  className,
}: {
  name: string;
  size?: "xs" | "sm" | "md" | "lg" | "xl";
  className?: string;
}) {
  const sizes = {
    xs: "h-6 w-6 text-[10px]",
    sm: "h-8 w-8 text-xs",
    md: "h-10 w-10 text-sm",
    lg: "h-12 w-12 text-base",
    xl: "h-20 w-20 text-2xl",
  };
  const palette = [
    "from-brand-500 to-brand-700",
    "from-accent-500 to-brand-700",
    "from-brand-600 to-brand-900",
    "from-accent-400 to-brand-500",
  ];
  const idx = name.charCodeAt(0) % palette.length;
  return (
    <div
      className={cn(
        "inline-flex items-center justify-center rounded-full bg-gradient-to-br text-white font-semibold ring-2 ring-white shadow-sm",
        sizes[size],
        palette[idx],
        className
      )}
    >
      {initials(name)}
    </div>
  );
}
