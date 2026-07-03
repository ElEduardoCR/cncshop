"use client";
import { cn } from "@/lib/utils";

export function DataTable({
  columns,
  rows,
  empty,
}: {
  columns: { key: string; label: string; align?: "left" | "right" | "center"; className?: string }[];
  rows: Record<string, any>[];
  empty?: React.ReactNode;
}) {
  if (!rows.length && empty) {
    return <div>{empty}</div>;
  }
  return (
    <div className="overflow-x-auto rounded-2xl border border-ink-200/70 bg-white shadow-card">
      <table className="w-full text-sm">
        <thead className="bg-ink-50/60">
          <tr>
            {columns.map((c) => (
              <th
                key={c.key}
                className={cn(
                  "table-th",
                  c.align === "right" && "text-right",
                  c.align === "center" && "text-center",
                  c.className
                )}
              >
                {c.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={r.id ?? i} className="hover:bg-brand-50/30 transition-colors">
              {columns.map((c) => (
                <td
                  key={c.key}
                  className={cn(
                    "table-td",
                    c.align === "right" && "text-right",
                    c.align === "center" && "text-center",
                    c.className
                  )}
                >
                  {r[c.key]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function FilterChip({
  label,
  active,
  onClick,
  count,
}: {
  label: string;
  active: boolean;
  onClick: () => void;
  count?: number;
}) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-medium transition",
        active
          ? "border-brand-600 bg-brand-600 text-white shadow-sm"
          : "border-ink-200 bg-white text-ink-600 hover:border-brand-300 hover:text-brand-700"
      )}
    >
      {label}
      {count !== undefined && (
        <span className={cn("rounded-full px-1.5 py-0.5 text-[10px] font-semibold",
          active ? "bg-white/25 text-white" : "bg-ink-100 text-ink-700"
        )}>{count}</span>
      )}
    </button>
  );
}
