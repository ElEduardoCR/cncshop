"use client";
import { useMemo } from "react";
import { Calculator, TrendingUp, TrendingDown, Wallet, PiggyBank, FileText, Banknote } from "lucide-react";
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid, Legend } from "recharts";
import { db } from "@/lib/data";
import { PageHeader } from "@/components/ui/Common";
import { StatCard } from "@/components/ui/StatCard";
import { fmtCurrency, fmtDate, relativeTime } from "@/lib/utils";

const COLORS = ["#2563eb", "#0ea5e9", "#10b981", "#f59e0b", "#ef4444", "#8b5cf6"];

export default function ContabilidadPage() {
  const data = db.all;

  const grupos = useMemo(() => {
    const map = { activo: 0, pasivo: 0, capital: 0, ingreso: 0, egreso: 0 };
    data.cuentas.forEach(c => {
      map[c.tipo as keyof typeof map] += c.saldo;
    });
    return Object.entries(map).map(([k, v]) => ({ name: k, value: v }));
  }, [data]);

  const ingresosVsEgresos = [
    { m: "Ene", ingresos: 2_540_000, egresos: 1_780_000 },
    { m: "Feb", ingresos: 2_910_000, egresos: 1_950_000 },
    { m: "Mar", ingresos: 3_120_000, egresos: 2_100_000 },
    { m: "Abr", ingresos: 2_870_000, egresos: 2_050_000 },
    { m: "May", ingresos: 3_400_000, egresos: 2_240_000 },
    { m: "Jun", ingresos: 3_840_000, egresos: 2_530_000 },
  ];

  const totalActivo = data.cuentas.filter(c => c.tipo === "activo").reduce((a, c) => a + c.saldo, 0);
  const totalPasivo = data.cuentas.filter(c => c.tipo === "pasivo").reduce((a, c) => a + c.saldo, 0);
  const capital = data.cuentas.filter(c => c.tipo === "capital").reduce((a, c) => a + c.saldo, 0);
  const ingresos = data.cuentas.filter(c => c.tipo === "ingreso").reduce((a, c) => a + c.saldo, 0);
  const egresos = data.cuentas.filter(c => c.tipo === "egreso").reduce((a, c) => a + c.saldo, 0);
  const utilidad = ingresos - egresos;

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Contabilidad"
        subtitle="Resumen financiero · Ejercicio 2026"
        actions={
          <>
            <button className="btn-secondary"><FileText className="h-4 w-4" /> Balance general</button>
            <button className="btn-secondary"><Banknote className="h-4 w-4" /> Estado de resultados</button>
          </>
        }
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="Total activo" value={totalActivo} icon={Wallet} tone="brand" />
        <StatCard label="Pasivo total" value={totalPasivo} icon={TrendingDown} tone="warning" />
        <StatCard label="Capital contable" value={capital} icon={PiggyBank} tone="success" />
        <StatCard label="Utilidad del ejercicio" value={utilidad} icon={TrendingUp} tone="accent" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="card p-5">
          <h3 className="text-sm font-semibold text-ink-900 mb-3">Ingresos vs Egresos</h3>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={ingresosVsEgresos}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
                <XAxis dataKey="m" stroke="#94a3b8" tick={{ fontSize: 11 }} tickLine={false} axisLine={false} />
                <YAxis stroke="#94a3b8" tick={{ fontSize: 11 }} tickLine={false} axisLine={false} tickFormatter={v => `${(v / 1_000_000).toFixed(1)}M`} />
                <Tooltip formatter={(v: any) => fmtCurrency(Number(v))} contentStyle={{ borderRadius: 12, border: "1px solid #e2e8f0" }} />
                <Legend wrapperStyle={{ fontSize: 11 }} />
                <Bar dataKey="ingresos" fill="#3b82f6" radius={[8, 8, 0, 0]} />
                <Bar dataKey="egresos" fill="#f59e0b" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="card p-5">
          <h3 className="text-sm font-semibold text-ink-900 mb-3">Composición del balance</h3>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={grupos} dataKey="value" nameKey="name" innerRadius={60} outerRadius={100} paddingAngle={2}>
                  {grupos.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                </Pie>
                <Tooltip formatter={(v: any) => fmtCurrency(Number(v))} contentStyle={{ borderRadius: 12, border: "1px solid #e2e8f0" }} />
                <Legend wrapperStyle={{ fontSize: 11 }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Catálogo de cuentas */}
        <div className="card p-5 lg:col-span-2">
          <h3 className="text-sm font-semibold text-ink-900 mb-3">Catálogo de cuentas</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-ink-50/60">
                <tr>
                  <th className="table-th">Código</th>
                  <th className="table-th">Cuenta</th>
                  <th className="table-th">Tipo</th>
                  <th className="table-th text-right">Saldo</th>
                </tr>
              </thead>
              <tbody>
                {data.cuentas.map(c => (
                  <tr key={c.id} className="hover:bg-brand-50/30">
                    <td className="table-td font-mono text-xs">{c.codigo}</td>
                    <td className="table-td font-medium">{c.nombre}</td>
                    <td className="table-td">
                      <span className={`chip capitalize ${
                        c.tipo === "activo" ? "bg-brand-50 text-brand-700" :
                        c.tipo === "pasivo" ? "bg-warning-50 text-warning-700" :
                        c.tipo === "capital" ? "bg-success-50 text-success-700" :
                        c.tipo === "ingreso" ? "bg-accent-50 text-accent-600" :
                        "bg-danger-50 text-danger-700"
                      }`}>{c.tipo}</span>
                    </td>
                    <td className="table-td text-right font-semibold">{fmtCurrency(c.saldo)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Movimientos recientes */}
        <div className="card p-5">
          <h3 className="text-sm font-semibold text-ink-900 mb-3">Movimientos recientes</h3>
          <ul className="space-y-3">
            {data.transacciones.slice(0, 8).map(t => {
              const c = data.cuentas.find(x => x.id === t.cuentaId);
              return (
                <li key={t.id} className="flex items-start gap-2 border-b border-ink-50 pb-2 last:border-0">
                  <div className={`mt-0.5 h-7 w-7 rounded-lg flex items-center justify-center ${
                    t.tipo === "abono" ? "bg-success-50 text-success-600" : "bg-danger-50 text-danger-600"
                  }`}>
                    {t.tipo === "abono" ? <TrendingUp className="h-4 w-4" /> : <TrendingDown className="h-4 w-4" />}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-medium truncate">{t.concepto}</div>
                    <div className="text-xs text-ink-500">{c?.nombre} · {relativeTime(t.fecha)}</div>
                  </div>
                  <div className={`text-sm font-bold ${t.tipo === "abono" ? "text-success-600" : "text-danger-600"}`}>
                    {t.tipo === "abono" ? "+" : "−"}{fmtCurrency(t.monto).replace("-", "")}
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </div>
  );
}
