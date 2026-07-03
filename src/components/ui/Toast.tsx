"use client";
import { useEffect, useState } from "react";
import { CheckCircle2, AlertCircle, Info } from "lucide-react";
import { cn } from "@/lib/utils";

type Toast = { id: number; type: "success" | "error" | "info"; message: string };

let _listeners: ((t: Toast) => void)[] = [];
let _id = 0;

export function toast(type: Toast["type"], message: string) {
  const t: Toast = { id: ++_id, type, message };
  _listeners.forEach((l) => l(t));
}

export function Toaster() {
  const [items, setItems] = useState<Toast[]>([]);
  useEffect(() => {
    const fn = (t: Toast) => {
      setItems((p) => [...p, t]);
      setTimeout(() => setItems((p) => p.filter((x) => x.id !== t.id)), 3500);
    };
    _listeners.push(fn);
    return () => {
      _listeners = _listeners.filter((x) => x !== fn);
    };
  }, []);
  return (
    <div className="pointer-events-none fixed top-5 right-5 z-[60] flex w-80 flex-col gap-2">
      {items.map((t) => (
        <div
          key={t.id}
          className={cn(
            "pointer-events-auto flex items-start gap-3 rounded-xl border bg-white/95 backdrop-blur px-4 py-3 shadow-xl animate-slide-up",
            t.type === "success" && "border-success-200",
            t.type === "error" && "border-danger-200",
            t.type === "info" && "border-brand-200"
          )}
        >
          {t.type === "success" && <CheckCircle2 className="h-5 w-5 text-success-600 mt-0.5" />}
          {t.type === "error" && <AlertCircle className="h-5 w-5 text-danger-600 mt-0.5" />}
          {t.type === "info" && <Info className="h-5 w-5 text-brand-600 mt-0.5" />}
          <div className="text-sm text-ink-800">{t.message}</div>
        </div>
      ))}
    </div>
  );
}
