"use client";
import { Suspense, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Cog, ShieldCheck, ChevronRight } from "lucide-react";
import { db } from "@/lib/data";
import { login } from "@/lib/auth";
import { Avatar } from "@/components/ui/Avatar";

function LoginInner() {
  const router = useRouter();
  const search = useSearchParams();
  const from = search?.get("from") || "/dashboard";
  const [email, setEmail] = useState("admin@cncshop.mx");
  const [password, setPassword] = useState("demo123");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setTimeout(() => {
      const user = login(email, password);
      if (!user) {
        setError("Usuario o contraseña incorrectos.");
        setLoading(false);
        return;
      }
      router.push(from || "/dashboard");
    }, 400);
  };

  const useAccount = (em: string) => {
    setEmail(em);
    setPassword("demo123");
  };

  const demo = db.all.users.slice(0, 6);

  return (
    <div className="min-h-screen bg-mesh-blue flex items-center justify-center px-4 py-10 relative overflow-hidden">
      <div className="absolute -top-32 -left-32 h-96 w-96 rounded-full bg-brand-200/40 blur-3xl" />
      <div className="absolute -bottom-32 -right-32 h-96 w-96 rounded-full bg-accent-200/30 blur-3xl" />

      <div className="relative grid w-full max-w-5xl gap-6 lg:grid-cols-2">
        <div className="hidden lg:flex flex-col justify-between rounded-3xl bg-gradient-to-br from-brand-700 via-brand-800 to-ink-900 p-10 text-white shadow-2xl relative overflow-hidden">
          <div className="relative">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/15 backdrop-blur">
                <Cog className="h-6 w-6" />
              </div>
              <div>
                <div className="text-xl font-bold">CNC Shop</div>
                <div className="text-xs uppercase tracking-widest text-brand-200">ERP — Manufactura</div>
              </div>
            </div>
            <div className="mt-12">
              <h2 className="text-4xl font-bold leading-tight">
                Manufactura que<br />
                <span className="text-brand-200">sí se mide.</span>
              </h2>
              <p className="mt-4 text-brand-100/90 max-w-md leading-relaxed">
                ERP especializado para talleres pequeños de CNC, soldadura, automatización,
                ingeniería industrial y construcción.
              </p>
            </div>
            <div className="mt-10 grid grid-cols-3 gap-4">
              <div className="rounded-2xl bg-white/10 backdrop-blur p-4 ring-1 ring-white/10">
                <div className="text-2xl font-bold">3</div>
                <div className="text-[11px] uppercase tracking-wide text-brand-200">OTs activas</div>
              </div>
              <div className="rounded-2xl bg-white/10 backdrop-blur p-4 ring-1 ring-white/10">
                <div className="text-2xl font-bold">6</div>
                <div className="text-[11px] uppercase tracking-wide text-brand-200">Cotizaciones</div>
              </div>
              <div className="rounded-2xl bg-white/10 backdrop-blur p-4 ring-1 ring-white/10">
                <div className="text-2xl font-bold">98%</div>
                <div className="text-[11px] uppercase tracking-wide text-brand-200">Up-time</div>
              </div>
            </div>
          </div>
          <div className="relative mt-8 text-xs text-brand-200/80">
            © 2026 CNC Shop · Chihuahua, México
          </div>
        </div>

        <div className="rounded-3xl bg-white shadow-2xl p-8 lg:p-10">
          <div className="flex items-center gap-3 lg:hidden mb-6">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-brand-500 to-brand-700 text-white">
              <Cog className="h-5 w-5" />
            </div>
            <div className="text-base font-bold">CNC Shop ERP</div>
          </div>
          <div>
            <h1 className="text-2xl font-semibold tracking-tight text-ink-900">Bienvenido de vuelta</h1>
            <p className="mt-1 text-sm text-ink-500">Inicia sesión para acceder al sistema.</p>
          </div>

          <form className="mt-6 flex flex-col gap-4" onSubmit={onSubmit}>
            <div>
              <label className="label">Correo electrónico</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="input"
                placeholder="tu@empresa.com"
              />
            </div>
            <div>
              <label className="label">Contraseña</label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="input"
                placeholder="********"
              />
            </div>
            <div className="flex items-center justify-between text-xs">
              <label className="flex items-center gap-2 text-ink-600">
                <input type="checkbox" className="rounded border-ink-300" defaultChecked />
                Recordarme
              </label>
              <button type="button" className="text-brand-600 hover:text-brand-700 font-medium">
                ¿Olvidaste tu contraseña?
              </button>
            </div>
            {error && (
              <div className="rounded-xl border border-danger-200 bg-danger-50 px-3 py-2 text-xs text-danger-700">
                {error}
              </div>
            )}
            <button type="submit" disabled={loading} className="btn-primary mt-2 h-11">
              {loading ? "Verificando…" : "Iniciar sesión"}
              {!loading && <ChevronRight className="h-4 w-4" />}
            </button>
          </form>

          <div className="mt-8">
            <div className="flex items-center gap-3">
              <ShieldCheck className="h-4 w-4 text-brand-500" />
              <span className="text-xs font-medium uppercase tracking-wide text-ink-500">Cuentas demo</span>
            </div>
            <div className="mt-3 grid grid-cols-2 gap-2">
              {demo.map((u) => (
                <button
                  key={u.id}
                  type="button"
                  onClick={() => useAccount(u.email)}
                  className="flex items-center gap-2 rounded-xl border border-ink-200 bg-white p-2.5 text-left text-xs hover:border-brand-300 hover:bg-brand-50/30 transition"
                >
                  <Avatar name={u.nombre} size="sm" />
                  <div className="min-w-0">
                    <div className="truncate font-medium text-ink-800">
                      {u.nombre.split(" ")[0]} {u.nombre.split(" ")[1]?.[0]}.
                    </div>
                    <div className="truncate text-[10px] uppercase tracking-wide text-brand-600">{u.rol}</div>
                  </div>
                </button>
              ))}
            </div>
            <p className="mt-3 text-[11px] text-ink-400">Cualquier contraseña funciona en modo demo.</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-mesh-blue flex items-center justify-center">
        <div className="text-sm text-ink-500">Cargando…</div>
      </div>
    }>
      <LoginInner />
    </Suspense>
  );
}
