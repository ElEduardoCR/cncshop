import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function fmtCurrency(n: number) {
  return new Intl.NumberFormat("es-MX", {
    style: "currency",
    currency: "MXN",
    maximumFractionDigits: 0,
  }).format(n);
}

export function fmtNumber(n: number, decimals = 0) {
  return new Intl.NumberFormat("es-MX", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(n);
}

export function fmtDate(d: string | Date) {
  const date = typeof d === "string" ? new Date(d) : d;
  return new Intl.DateTimeFormat("es-MX", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(date);
}

export function fmtDateTime(d: string | Date) {
  const date = typeof d === "string" ? new Date(d) : d;
  return new Intl.DateTimeFormat("es-MX", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(date);
}

export function relativeTime(d: string | Date) {
  const date = typeof d === "string" ? new Date(d) : d;
  const diff = Date.now() - date.getTime();
  const sec = Math.floor(diff / 1000);
  if (sec < 60) return `hace ${sec}s`;
  const min = Math.floor(sec / 60);
  if (min < 60) return `hace ${min}m`;
  const hr = Math.floor(min / 60);
  if (hr < 24) return `hace ${hr}h`;
  const days = Math.floor(hr / 24);
  if (days < 30) return `hace ${days}d`;
  return fmtDate(date);
}

export function statusColor(s: string) {
  const map: Record<string, string> = {
    aprobada: "bg-success-50 text-success-700",
    aprobado: "bg-success-50 text-success-700",
    pagada: "bg-success-50 text-success-700",
    pagadas: "bg-success-50 text-success-700",
    completada: "bg-success-50 text-success-700",
    entregada: "bg-success-50 text-success-700",
    operativa: "bg-success-50 text-success-700",
    disponible: "bg-success-50 text-success-700",
    enviada: "bg-brand-50 text-brand-700",
    pendiente: "bg-warning-50 text-warning-700",
    en_proceso: "bg-brand-50 text-brand-700",
    en_produccion: "bg-brand-50 text-brand-700",
    en_ruta: "bg-brand-50 text-brand-700",
    en_uso: "bg-brand-50 text-brand-700",
    emitida: "bg-brand-50 text-brand-700",
    rechazada: "bg-danger-50 text-danger-700",
    rechazado: "bg-danger-50 text-danger-700",
    cancelada: "bg-danger-50 text-danger-700",
    cancelado: "bg-danger-50 text-danger-700",
    vencida: "bg-danger-50 text-danger-700",
    baja: "bg-ink-100 text-ink-700",
    pausada: "bg-warning-50 text-warning-700",
    condicional: "bg-warning-50 text-warning-700",
    borrador: "bg-ink-100 text-ink-700",
    fuera_servicio: "bg-danger-50 text-danger-700",
    taller: "bg-warning-50 text-warning-700",
    recibida: "bg-success-50 text-success-700",
  };
  return map[s] ?? "bg-ink-100 text-ink-700";
}

export function initials(nombre: string) {
  return nombre
    .trim()
    .split(/\s+/)
    .map((p) => p[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

export function passwordHashDemo(p: string) {
  // Demo: no real hashing — solo normalización
  return `demo:${p}`;
}

export function generarFolio(prefijo: string) {
  const n = Math.floor(1000 + Math.random() * 9000);
  return `${prefijo}-${new Date().getFullYear()}-${n}`;
}
