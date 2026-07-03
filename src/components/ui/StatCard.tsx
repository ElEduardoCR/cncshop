"use client";
import { cn, fmtCurrency } from "@/lib/utils";
import { type LucideIcon, ArrowUpRight, ArrowDownRight } from "lucide-react";

export function StatCard({
  label,
  value,
  delta,
  icon: Icon,
  tone = "brand",
  format = "currency",
}: {
  label: string;
  value: number;
  delta?: number; // % cambio
  icon: LucideIcon;
  tone?: "brand" | "accent" | "success" | "warning" | "danger" | "neutral";
  format?: "currency" | "number";
}) {
  const tones = {
    brand: "from-brand-500/90 to-brand-700/90 text-white shadow-brand-500/20",
    accent: "from-accent-500/90 to-accent-600/90 text-white shadow-accent-500/20",
    success: "from-success-500/90 to-success-700/90 text-white shadow-success-500/20",
    warning: "from-warning-500/90 to-warning-700/90 text-white shadow-warning-500/20",
    danger: "from-danger-500/90 to-danger-700/90 text-white shadow-danger-500/20",
    neutral: "from-ink-700/90 to-ink-900/90 text-white shadow-ink-500/20",
  };
  const positive = (delta ?? 0) >= 0;
  return (
    <div className="group relative overflow-hidden rounded-2xl bg-white border border-ink-200/70 p-5 shadow-card hover:shadow-lg transition-all">
      <div className="flex items-start justify-between gap-3">
        <div>
          <div className="text-xs font-medium uppercase tracking-wide text-ink-500">{label}</div>
          <div className="mt-2 text-2xl font-semibold text-ink-900">
            {format === "currency" ? fmtCurrency(value) : new Intl.NumberFormat("es-MX").format(value)}
          </div>
          {typeof delta === "number" && (
            <div className={cn(
              "mt-2 inline-flex items-center gap-1 text-xs font-medium",
              positive ? "text-success-700" : "text-danger-600"
            )}>
              {positive ? <ArrowUpRight className="h-3.5 w-3.5" /> : <ArrowDownRight className="h-3.5 w-3.5" />}
              {positive ? "+" : ""}{delta.toFixed(1)}% vs mes anterior
            </div>
          )}
        </div>
        <div className={cn(
          "rounded-xl p-2.5 shadow-lg",
          "bg-gradient-to-br",
          tones[tone]
        )}>
          <Icon className="h-5 w-5" />
        </div>
      </div>
      <div className="absolute inset-x-0 -bottom-px h-1 bg-gradient-to-r from-transparent via-brand-400/40 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
    </div>
  );
}
