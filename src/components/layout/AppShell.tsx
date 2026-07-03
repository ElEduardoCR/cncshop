"use client";
import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  LayoutDashboard, FileText, ShoppingBag, Users, Boxes, Truck,
  Calculator, Wallet, FileSignature, ClipboardCheck, Wrench,
  Package, CarFront, FileStack, ShieldCheck, Receipt, CircleUser,
  LogOut, ChevronDown, Bell, Search, Cog, Factory,
} from "lucide-react";
import { cn, relativeTime } from "@/lib/utils";
import { Avatar } from "@/components/ui/Avatar";
import { Toaster } from "@/components/ui/Toast";
import type { User } from "@/lib/types";
import { useEffect } from "react";
import { logout, tienePermiso } from "@/lib/auth";

interface NavItem {
  label: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
  permiso?: string;
  badge?: string | number;
}

const NAV: NavItem[] = [
  { label: "Dashboard", href: "/dashboard", icon: LayoutDashboard, permiso: "dashboard.ver" },
  { label: "Cotizaciones", href: "/cotizaciones", icon: FileText, permiso: "cotizaciones.ver", badge: 4 },
  { label: "Ventas", href: "/ventas", icon: ShoppingBag, permiso: "ventas.ver" },
  { label: "Clientes", href: "/clientes", icon: Users, permiso: "clientes.ver" },
  { label: "Compras", href: "/compras", icon: Truck, permiso: "compras.ver" },
  { label: "Proveedores", href: "/proveedores", icon: Boxes, permiso: "proveedores.ver" },
  { label: "Producción", href: "/produccion", icon: Factory, permiso: "produccion.ver", badge: 3 },
  { label: "Calidad", href: "/calidad", icon: ClipboardCheck, permiso: "calidad.ver" },
  { label: "Inventario Equipo", href: "/inventario", icon: Wrench, permiso: "inventario.ver" },
  { label: "Autos", href: "/autos", icon: CarFront, permiso: "autos.ver" },
  { label: "Empleados", href: "/empleados", icon: CircleUser, permiso: "empleados.ver" },
  { label: "Nómina", href: "/nomina", icon: Wallet, permiso: "nomina.ver" },
  { label: "Facturas", href: "/facturas", icon: Receipt, permiso: "facturas.ver", badge: 3 },
  { label: "Contabilidad", href: "/contabilidad", icon: Calculator, permiso: "contabilidad.ver" },
  { label: "Entregas", href: "/entregas", icon: Package, permiso: "entregas.ver" },
  { label: "Documentos", href: "/documentos", icon: FileStack, permiso: "documentos.ver" },
  { label: "Usuarios", href: "/usuarios", icon: ShieldCheck, permiso: "usuarios.ver" },
];

export function AppShell({
  user,
  children,
}: {
  user: User;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const [collapsed, setCollapsed] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);

  // Cerrar menús al cambiar ruta
  useEffect(() => {
    setMenuOpen(false);
    setNotifOpen(false);
  }, [pathname]);

  const onLogout = () => {
    logout();
    router.push("/login");
  };

  const items = NAV.filter((n) => !n.permiso || tienePermiso(user.rol, n.permiso));

  return (
    <div className="min-h-screen bg-ink-50/40 bg-mesh-blue">
      {/* Sidebar */}
      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-30 hidden md:flex flex-col border-r border-ink-200/70 bg-white/90 backdrop-blur-xl shadow-soft transition-all duration-300",
          collapsed ? "w-[76px]" : "w-[264px]"
        )}
      >
        <div className="flex h-16 items-center justify-between border-b border-ink-100 px-4">
          <Link href="/dashboard" className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-brand-500 to-brand-800 text-white shadow-glow">
              <Cog className="h-5 w-5 animate-[spin_8s_linear_infinite]" />
            </div>
            {!collapsed && (
              <div>
                <div className="text-sm font-bold text-ink-900 leading-tight">CNC Shop</div>
                <div className="text-[10px] uppercase tracking-wider text-brand-600">ERP — Manufactura</div>
              </div>
            )}
          </Link>
        </div>
        <nav className="flex-1 overflow-y-auto px-3 py-4 scrollbar-thin">
          <div className={cn("mb-2 px-3", !collapsed && "text-[10px] font-semibold uppercase tracking-wider text-ink-400")}>
            {!collapsed ? "Módulos" : "•"}
          </div>
          <ul className="flex flex-col gap-0.5">
            {items.map((it) => {
              const active = pathname?.startsWith(it.href);
              return (
                <li key={it.href}>
                  <Link
                    href={it.href}
                    title={collapsed ? it.label : undefined}
                    className={cn(
                      "group flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all",
                      active
                        ? "bg-brand-600 text-white shadow-sm shadow-brand-500/20"
                        : "text-ink-600 hover:bg-brand-50/80 hover:text-brand-700"
                    )}
                  >
                    <it.icon className={cn("h-4.5 w-4.5 shrink-0", active ? "text-white" : "text-ink-500 group-hover:text-brand-600")} />
                    {!collapsed && <span className="flex-1 truncate">{it.label}</span>}
                    {!collapsed && it.badge && (
                      <span className={cn(
                        "rounded-full px-2 py-0.5 text-[10px] font-semibold",
                        active ? "bg-white/20 text-white" : "bg-brand-100 text-brand-700"
                      )}>
                        {it.badge}
                      </span>
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
        <div className="border-t border-ink-100 p-3">
          <button
            onClick={onLogout}
            className={cn(
              "flex w-full items-center gap-3 rounded-xl px-3 py-2 text-sm font-medium text-ink-600 hover:bg-danger-50 hover:text-danger-700 transition"
            )}
          >
            <LogOut className="h-4 w-4" />
            {!collapsed && <span>Cerrar sesión</span>}
          </button>
        </div>
      </aside>

      {/* Main */}
      <div className={cn("transition-all", collapsed ? "md:pl-[76px]" : "md:pl-[264px]")}>
        {/* Top bar */}
        <header className="sticky top-0 z-20 border-b border-ink-200/60 bg-white/80 backdrop-blur-xl">
          <div className="flex h-16 items-center gap-3 px-4 md:px-6">
            <button
              onClick={() => setCollapsed((s) => !s)}
              className="hidden md:flex h-9 w-9 items-center justify-center rounded-lg text-ink-500 hover:bg-ink-100"
              title="Colapsar"
            >
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>

            {/* Search */}
            <div className="hidden lg:flex flex-1 max-w-md items-center gap-2 rounded-xl border border-ink-200 bg-ink-50/50 px-3 h-10">
              <Search className="h-4 w-4 text-ink-400" />
              <input
                placeholder="Buscar clientes, cotizaciones, OTs..."
                className="flex-1 bg-transparent outline-none text-sm placeholder:text-ink-400"
              />
              <kbd className="hidden xl:inline rounded-md bg-white border border-ink-200 px-1.5 py-0.5 text-[10px] text-ink-500">⌘K</kbd>
            </div>

            <div className="flex-1 lg:hidden" />

            {/* Notificaciones */}
            <div className="relative">
              <button
                onClick={() => setNotifOpen((s) => !s)}
                className="relative h-10 w-10 flex items-center justify-center rounded-xl text-ink-600 hover:bg-ink-100 transition"
              >
                <Bell className="h-5 w-5" />
                <span className="absolute top-2.5 right-2.5 h-2 w-2 rounded-full bg-danger-500 ring-2 ring-white" />
              </button>
              {notifOpen && (
                <>
                  <div className="fixed inset-0 z-10" onClick={() => setNotifOpen(false)} />
                  <div className="absolute right-0 top-12 z-20 w-80 rounded-2xl border border-ink-200 bg-white shadow-2xl">
                    <div className="border-b border-ink-100 px-4 py-3">
                      <h3 className="text-sm font-semibold text-ink-900">Notificaciones</h3>
                      <p className="text-xs text-ink-500">Tienes 4 nuevas alertas</p>
                    </div>
                    <ul className="max-h-80 overflow-y-auto">
                      {[
                        { t: "Cotización por vencer", d: "COT-2026-1041 vence hoy", c: "text-warning-600" },
                        { t: "Nueva orden en producción", d: "OP-2026-0424 asignada a Jorge R.", c: "text-brand-600" },
                        { t: "Factura vencida", d: "FAC-2026-0880 — 15 días vencida", c: "text-danger-600" },
                        { t: "Inspección de calidad", d: "QC #qc2 — resultado condicional", c: "text-warning-600" },
                      ].map((n, i) => (
                        <li key={i} className="border-b border-ink-50 px-4 py-3 hover:bg-ink-50/50">
                          <div className={cn("text-sm font-medium", n.c)}>{n.t}</div>
                          <div className="text-xs text-ink-500 mt-0.5">{n.d}</div>
                        </li>
                      ))}
                    </ul>
                    <div className="px-4 py-2.5 border-t border-ink-100 text-center">
                      <button className="text-xs font-medium text-brand-600 hover:text-brand-700">Ver todas</button>
                    </div>
                  </div>
                </>
              )}
            </div>

            {/* User menu */}
            <div className="relative">
              <button
                onClick={() => setMenuOpen((s) => !s)}
                className="flex items-center gap-2.5 rounded-xl border border-ink-200 bg-white px-2.5 py-1.5 hover:bg-ink-50 transition"
              >
                <Avatar name={user.nombre} size="sm" />
                <div className="hidden md:block text-left">
                  <div className="text-sm font-medium text-ink-900 leading-tight">{user.nombre.split(" ")[0]}</div>
                  <div className="text-[11px] uppercase tracking-wide text-brand-600">{user.rol}</div>
                </div>
                <ChevronDown className="h-4 w-4 text-ink-400" />
              </button>
              {menuOpen && (
                <>
                  <div className="fixed inset-0 z-10" onClick={() => setMenuOpen(false)} />
                  <div className="absolute right-0 top-12 z-20 w-64 rounded-2xl border border-ink-200 bg-white shadow-2xl">
                    <div className="border-b border-ink-100 px-4 py-3">
                      <div className="text-sm font-semibold text-ink-900">{user.nombre}</div>
                      <div className="text-xs text-ink-500">{user.email}</div>
                    </div>
                    <div className="p-1.5">
                      <Link href="/usuarios" className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-ink-700 hover:bg-ink-50">
                        <CircleUser className="h-4 w-4" /> Mi perfil
                      </Link>
                      <Link href="/usuarios" className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-ink-700 hover:bg-ink-50">
                        <ShieldCheck className="h-4 w-4" /> Permisos
                      </Link>
                    </div>
                    <div className="border-t border-ink-100 p-1.5">
                      <button
                        onClick={onLogout}
                        className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm text-danger-600 hover:bg-danger-50"
                      >
                        <LogOut className="h-4 w-4" /> Cerrar sesión
                      </button>
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>
        </header>

        <main className="px-4 md:px-6 lg:px-8 py-6">
          {children}
        </main>
      </div>

      <Toaster />
    </div>
  );
}
