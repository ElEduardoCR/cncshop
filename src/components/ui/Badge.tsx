"use client";
import { cn } from "@/lib/utils";

export function Badge({
  children,
  variant = "brand",
  className,
}: {
  children: React.ReactNode;
  variant?: "brand" | "success" | "warning" | "danger" | "neutral" | "outline";
  className?: string;
}) {
  const variants = {
    brand: "bg-brand-50 text-brand-700 ring-brand-200",
    success: "bg-success-50 text-success-700 ring-success-200",
    warning: "bg-warning-50 text-warning-700 ring-warning-200",
    danger: "bg-danger-50 text-danger-700 ring-danger-200",
    neutral: "bg-ink-100 text-ink-700 ring-ink-200",
    outline: "bg-white text-ink-700 ring-ink-200",
  };
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-medium ring-1 ring-inset",
        variants[variant],
        className
      )}
    >
      {children}
    </span>
  );
}
