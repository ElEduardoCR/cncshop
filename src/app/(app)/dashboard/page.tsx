"use client";
import { useMemo } from "react";
import Link from "next/link";
import {
  AreaChart, Area, BarChart, Bar, LineChart, Line, ResponsiveContainer,
  XAxis, YAxis, Tooltip, CartesianGrid, RadialBarChart, RadialBar,
  PieChart, Pie, Cell, Legend,
} from "recharts";
import {
  TrendingUp, ShoppingCart, Factory, Receipt, Users, Package, Wrench,
  AlertTriangle, ArrowRight, CheckCircle2, ClipboardList, Cog,
  Clock, Truck, ChevronRight, FileText,
} from "lucide-react";
import { db } from "@/lib/data";
import { StatCard } from "@/components/ui/StatCard";
import { Avatar } from "@/components/ui/Avatar";
import { Badge } from "@/components/ui/Badge";
import { PageHeader } from "@/components/ui/Common";
import { fmtCurrency, fmtDate, relativeTime, statusColor } from "@/lib/utils";

const COLORS = ["#2563eb", "#0ea5e9", "#1e40af", "#60a5fa", "#0284c7", "#93c5fd"];

export default function DashboardPage() {
  const data = db.all;

  const kpis = useMemo(() => {
    const ventasActivas = data.ventas
      .filter((v) => v.estatus !== "cancelada" && v.estatus !== "entregada")
      .reduce((acc, v) => acc + v.total, 0);
    const cotPorVencer = data.cotizaciones.filter((q) => q.estatus === "enviada").length;
    const facturasVencidas = data.facturas.filter((f) => f.estatus === "vencida").length;
    const otEnProceso = data.ordenes.filter((o) => o.estatus === "en_proceso" || o.estatus === "pendiente").length;
    return {
      ventasActivas,
      cotPorVencer,
      facturasVencidas,
      otEnProceso,
      totalClientes: data.clientes.length,
      totalProductos: data.inventario.length,
      nominaMes: data.nominas.slice(0, 1).reduce((a, n) => a + n.salarioNeto, 0) * data.empleados.length,
      cobrosDelMes: data.facturas
        .filter((f) => f.estatus === "pagada")
        .slice(0, 1)
        .reduce((a, f) => a + f.total, 0),
    };
  }, [data]);

  const ventasPorMes = [
    { m: "Sep", v: 1_120_000 }, { m: "Oct", v: 1_420_000 }, { m: "Nov", v: 1_650_000 },
    { m: "Dic", v: 1_280_000 }, { m: "Ene", v: 1_780_000 }, { m: "Feb", v: 2_180_000 },
    { m: "Mar", v: 2_540_000 }, { m: "Abr", v: 2_310_000 }, { m: "May", v: 2_920_000 },
    { m: "Jun", v: kpis.ventasActivas },
  ];

  const serviciosDist = useMemo(() => {
    const map: Record<string, number> = {};
    data.cotizaciones.forEach((c) => {
      map[c.servicioTipo] = (map[c.servicioTipo] ?? 0) + c.total;
    });
    return Object.entries(map).map(([k, v]) => ({ name: k, value: v }));
  }, [data]);

  const eficienciaOT = useMemo(() => {
    const data2 = data.ordenes.map((o) => ({
      name: o.folio,
      progreso: o.progreso,
      fill: o.progreso >= 90 ? "#10b981" : o.progreso >= 50 ? "#3b82f6" : "#f59e0b",
    }));
    return data2;
  }, [data]);

  const recentActivity = useMemo(() => {
    const items: { type: string; text: string; date: string; color: string }[] = [];
    data.cotizaciones.forEach((c) =>
      items.push({ type: "Cotización", text: `${c.folio} — ${data.clientes.find((x) => x.id === c.clienteId)?.nombre ?? ""}`, date: c.fecha, color: "brand" })
    );
    data.facturas.forEach((f) =>
      items.push({ type: "Factura", text: `${f.folio} — ${fmtCurrency(f.total)}`, date: f.fecha, color: f.estatus === "vencida" ? "danger" : "success" })
    );
    data.ordenes.forEach((o) =>
      items.push({ type: "OT", text: `${o.folio} — ${o.descripcion}`, date: o.fechaInicio, color: "brand" })
    );
    return items.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()).slice(0, 7);
  }, [data]);

  const tareasHoy = [
    { t: "Revisar OP-2026-0421 con Calidad", done: false, owner: "Diego" },
    { t: "Confirmar entrega COT-2026-1042 con cliente", done: true, owner: "Lucía" },
    { t: "Procesar nómina quincenal", done: false, owner: "Sofía" },
    { t: "Renovar licencia Sandvik", done: false, owner: "Ana" },
    { t: "Cargar factura FAC-2026-0883 al SAT", done: false, owner: "Fernando" },
  ];

  const ultCotizaciones = data.cotizaciones.slice(0, 5);

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Resumen general"
        subtitle={`Hola, Marlen. Aquí está el estado de tu taller al día de hoy — ${fmtDate(new Date())}.`}
        actions={
          <>
            <Link href="/cotizaciones" className="btn-secondary"><FileText className="h-4 w-4" /> Nueva cotización</Link>
            <Link href="/produccion" className="btn-primary"><Factory className="h-4 w-4" /> Abrir OT</Link>
          </>
        }
      />

      {/* Stat cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="Ventas activas" value={kpis.ventasActivas} delta={18.2} icon={TrendingUp} tone="brand" />
        <StatCard label="Órdenes en proceso" value={kpis.otEnProceso} delta={6.5} icon={Factory} tone="accent" format="number" />
        <StatCard label="Facturas vencidas" value={kpis.facturasVencidas * 110_780} delta={-12.0} icon={Receipt} tone="danger" format="currency" />
        <StatCard label="Cotizaciones por vencer" value={kpis.cotPorVencer} icon={ShoppingCart} tone="warning" format="number" />
      </div>

      {/* Charts row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="card p-6 lg:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-sm font-semibold text-ink-900">Ingresos por mes</h3>
              <p className="text-xs text-ink-500">Últimos 10 meses · MXN</p>
            </div>
            <Badge variant="brand">+24% YoY</Badge>
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={ventasPorMes}>
                <defs>
                  <linearGradient id="g1" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#3b82f6" stopOpacity={0.4} />
                    <stop offset="100%" stopColor="#3b82f6" stopOpacity={0.02} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
                <XAxis dataKey="m" stroke="#94a3b8" tick={{ fontSize: 11 }} tickLine={false} axisLine={false} />
                <YAxis stroke="#94a3b8" tick={{ fontSize: 11 }} tickLine={false} axisLine={false} tickFormatter={(v) => `${(v / 1_000_000).toFixed(1)}M`} />
                <Tooltip
                  contentStyle={{ borderRadius: 12, border: "1px solid #e2e8f0" }}
                  formatter={(v: any) => fmtCurrency(Number(v))}
                />
                <Area type="monotone" dataKey="v" stroke="#2563eb" strokeWidth={2.5} fill="url(#g1)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="card p-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-sm font-semibold text-ink-900">Mix de servicios</h3>
              <p className="text-xs text-ink-500">Por valor cotizado</p>
            </div>
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={serviciosDist}
                  dataKey="value"
                  nameKey="name"
                  innerRadius={50}
                  outerRadius={80}
                  paddingAngle={2}
                >
                  {serviciosDist.map((_, i) => (
                    <Cell key={i} fill={COLORS[i % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip formatter={(v: any) => fmtCurrency(Number(v))} contentStyle={{ borderRadius: 12, border: "1px solid #e2e8f0" }} />
                <Legend iconType="circle" wrapperStyle={{ fontSize: 11 }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Progress & Tasks */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="card p-6 lg:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-sm font-semibold text-ink-900">Avance de órdenes de producción</h3>
              <p className="text-xs text-ink-500">Estado actual de OTs activas</p>
            </div>
            <Link href="/produccion" className="text-xs text-brand-600 hover:underline flex items-center gap-1">
              Ver todas <ChevronRight className="h-3 w-3" />
            </Link>
          </div>
          <div className="space-y-3">
            {data.ordenes.slice(0, 6).map((ot) => (
              <Link
                key={ot.id}
                href={`/produccion`}
                className="group block rounded-xl border border-ink-100 hover:border-brand-200 hover:bg-brand-50/30 p-3.5 transition"
              >
                <div className="flex items-center justify-between gap-3">
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="font-mono text-xs font-semibold text-brand-700">{ot.folio}</span>
                      <Badge variant="outline" className="!py-0">
                        {ot.servicioTipo}
                      </Badge>
                      <span className={`chip ${statusColor(ot.estatus)} capitalize`}>{ot.estatus.replace("_", " ")}</span>
                    </div>
                    <div className="mt-1.5 text-sm font-medium text-ink-800 truncate">{ot.descripcion}</div>
                  </div>
                  <div className="text-right shrink-0">
                    <div className="text-sm font-semibold text-ink-900">{ot.progreso}%</div>
                    <div className="text-[11px] text-ink-500">progreso</div>
                  </div>
                </div>
                <div className="mt-3 h-1.5 w-full rounded-full bg-ink-100 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-brand-400 to-brand-600 transition-all"
                    style={{ width: `${ot.progreso}%` }}
                  />
                </div>
              </Link>
            ))}
          </div>
        </div>

        <div className="card p-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-sm font-semibold text-ink-900">Tareas de hoy</h3>
              <p className="text-xs text-ink-500">5 pendientes</p>
            </div>
            <span className="rounded-full bg-brand-100 px-2.5 py-0.5 text-xs font-semibold text-brand-700">2/5</span>
          </div>
          <ul className="space-y-2">
            {tareasHoy.map((t, i) => (
              <li key={i} className="flex items-start gap-3 rounded-xl p-2 hover:bg-ink-50/60">
                <button className={`mt-0.5 h-5 w-5 shrink-0 rounded-md border-2 flex items-center justify-center transition ${
                  t.done ? "bg-success-500 border-success-500" : "border-ink-300 hover:border-brand-400"
                }`}>
                  {t.done && <CheckCircle2 className="h-3.5 w-3.5 text-white" />}
                </button>
                <div className="flex-1 min-w-0">
                  <div className={`text-sm ${t.done ? "line-through text-ink-400" : "text-ink-700"}`}>
                    {t.t}
                  </div>
                  <div className="text-[11px] text-ink-500">Asignado a {t.owner}</div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Recent activity + Cotizaciones */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="card p-6 lg:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-sm font-semibold text-ink-900">Cotizaciones recientes</h3>
              <p className="text-xs text-ink-500">Actividad comercial reciente</p>
            </div>
            <Link href="/cotizaciones" className="text-xs text-brand-600 hover:underline flex items-center gap-1">
              Ver todas <ChevronRight className="h-3 w-3" />
            </Link>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr>
                  <th className="table-th">Folio</th>
                  <th className="table-th">Cliente</th>
                  <th className="table-th">Servicio</th>
                  <th className="table-th">Total</th>
                  <th className="table-th">Estatus</th>
                </tr>
              </thead>
              <tbody>
                {ultCotizaciones.map((c) => {
                  const cliente = data.clientes.find((x) => x.id === c.clienteId);
                  return (
                    <tr key={c.id} className="hover:bg-ink-50/40">
                      <td className="table-td font-mono text-xs">{c.folio}</td>
                      <td className="table-td">{cliente?.nombre}</td>
                      <td className="table-td"><Badge variant="outline">{c.servicioTipo}</Badge></td>
                      <td className="table-td font-semibold">{fmtCurrency(c.total)}</td>
                      <td className="table-td">
                        <span className={`chip capitalize ${statusColor(c.estatus)}`}>{c.estatus}</span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        <div className="card p-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-sm font-semibold text-ink-900">Actividad reciente</h3>
              <p className="text-xs text-ink-500">Eventos del sistema</p>
            </div>
          </div>
          <ul className="space-y-3">
            {recentActivity.map((a, i) => (
              <li key={i} className="flex items-start gap-3">
                <div className={`mt-0.5 h-8 w-8 shrink-0 rounded-xl flex items-center justify-center ${
                  a.color === "danger" ? "bg-danger-50 text-danger-600" : a.color === "success" ? "bg-success-50 text-success-600" : "bg-brand-50 text-brand-600"
                }`}>
                  {a.type === "Cotización" ? <FileText className="h-4 w-4" /> : a.type === "Factura" ? <Receipt className="h-4 w-4" /> : <Cog className="h-4 w-4" />}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="text-[11px] uppercase tracking-wide text-ink-400 font-medium">{a.type}</div>
                  <div className="text-sm text-ink-800 truncate">{a.text}</div>
                  <div className="text-[11px] text-ink-500">{relativeTime(a.date)}</div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Bottom row: alertas + KPIs equipo */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
        <div className="card p-5 lg:col-span-2">
          <div className="flex items-center gap-2 mb-3">
            <AlertTriangle className="h-4 w-4 text-warning-600" />
            <h3 className="text-sm font-semibold text-ink-900">Alertas</h3>
          </div>
          <div className="grid sm:grid-cols-2 gap-3">
            {[
              { t: "Cotización COT-2026-1041 vencida", b: "Renovar o cerrar", tone: "warning" },
              { t: "2 facturas con más de 15 días", b: "Gestionar cobranza", tone: "danger" },
              { t: "Compresor Atlas — mantenimiento", b: "Programar servicio", tone: "warning" },
              { t: "Stock bajo: insertos CNMG", b: "Reordenar 30 pzas", tone: "danger" },
            ].map((a, i) => (
              <div
                key={i}
                className={`rounded-xl border p-3 ${
                  a.tone === "danger" ? "border-danger-200 bg-danger-50/50" : "border-warning-200 bg-warning-50/50"
                }`}
              >
                <div className="text-sm font-medium text-ink-800">{a.t}</div>
                <div className="mt-0.5 text-xs text-ink-500">{a.b}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="card p-5">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-semibold text-ink-900">Empleados</h3>
            <Link href="/empleados" className="text-xs text-brand-600 hover:underline">Ver</Link>
          </div>
          <div className="mt-3 flex -space-x-2">
            {data.empleados.slice(0, 6).map((e) => (
              <Avatar key={e.id} name={`${e.nombre} ${e.apellido}`} className="ring-2 ring-white" />
            ))}
            <div className="h-10 w-10 rounded-full bg-brand-100 ring-2 ring-white flex items-center justify-center text-xs font-semibold text-brand-700">
              +{data.empleados.length - 6}
            </div>
          </div>
          <div className="mt-3 text-xs text-ink-500">Total: {data.empleados.length} empleados activos</div>
        </div>

        <div className="card p-5">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-semibold text-ink-900">Inventario</h3>
            <Link href="/inventario" className="text-xs text-brand-600 hover:underline">Ver</Link>
          </div>
          <div className="mt-3 grid grid-cols-2 gap-2 text-center">
            <div className="rounded-xl bg-success-50 p-3">
              <div className="text-2xl font-bold text-success-700">{data.inventario.filter(i => i.estatus === "operativo").length}</div>
              <div className="text-[11px] uppercase text-success-700">Operativos</div>
            </div>
            <div className="rounded-xl bg-warning-50 p-3">
              <div className="text-2xl font-bold text-warning-700">{data.inventario.filter(i => i.estatus === "taller").length}</div>
              <div className="text-[11px] uppercase text-warning-700">En taller</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
