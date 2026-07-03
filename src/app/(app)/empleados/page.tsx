"use client";
import { useState } from "react";
import { Plus, CircleUser, Mail, Phone, Building2, DollarSign, Calendar } from "lucide-react";
import { db } from "@/lib/data";
import { PageHeader } from "@/components/ui/Common";
import { DataTable, FilterChip } from "@/components/ui/DataTable";
import { Modal } from "@/components/ui/Modal";
import { Avatar } from "@/components/ui/Avatar";
import { Badge } from "@/components/ui/Badge";
import { fmtCurrency, fmtDate } from "@/lib/utils";

export default function EmpleadosPage() {
  const data = db.all;
  const [depto, setDepto] = useState("all");
  const [openNew, setOpenNew] = useState(false);

  const filtered = data.empleados.filter((e) => depto === "all" || e.departamento === depto);
  const nominaTotal = data.empleados.reduce((a, e) => a + e.salarioBase, 0);

  const rows = filtered.map((e) => ({
    id: e.id,
    empleado: (
      <div className="flex items-center gap-3 min-w-0">
        <Avatar name={`${e.nombre} ${e.apellido}`} size="md" />
        <div className="min-w-0">
          <div className="font-medium text-ink-900">{e.nombre} {e.apellido}</div>
          <div className="text-xs text-ink-500">{e.email}</div>
        </div>
      </div>
    ),
    puesto: <span className="font-medium">{e.puesto}</span>,
    depto: <Badge variant="brand">{e.departamento}</Badge>,
    contrato: <Badge variant="outline">{e.tipoContrato}</Badge>,
    ingreso: <span className="text-xs text-ink-600">{fmtDate(e.fechaIngreso)}</span>,
    salario: <span className="font-semibold">{fmtCurrency(e.salarioBase)}</span>,
    acciones: (
      <div className="flex justify-end gap-1">
        <button className="rounded-lg p-1.5 hover:bg-brand-50 text-brand-600">
          <CircleUser className="h-4 w-4" />
        </button>
      </div>
    ),
  }));

  const deptos = Array.from(new Set(data.empleados.map(e => e.departamento)));

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Empleados"
        subtitle={`${data.empleados.length} colaboradores · Nómina mensual: ${fmtCurrency(nominaTotal)}`}
        actions={<button onClick={() => setOpenNew(true)} className="btn-primary"><Plus className="h-4 w-4" /> Nuevo empleado</button>}
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="card p-5 lg:col-span-2">
          <div className="flex items-center justify-between mb-3">
            <div>
              <h3 className="text-sm font-semibold text-ink-900">Plantilla activa</h3>
              <p className="text-xs text-ink-500">Por departamento</p>
            </div>
            <FilterChip label="Todos" active={depto === "all"} onClick={() => setDepto("all")} count={data.empleados.length} />
          </div>
          <div className="space-y-3">
            {deptos.map((d) => {
              const en = data.empleados.filter(e => e.departamento === d);
              const pct = (en.length / data.empleados.length) * 100;
              return (
                <button
                  key={d}
                  onClick={() => setDepto(depto === d ? "all" : d)}
                  className={`w-full text-left rounded-xl border p-3 transition ${
                    depto === d ? "border-brand-300 bg-brand-50/40" : "border-ink-100 hover:bg-ink-50"
                  }`}
                >
                  <div className="flex items-center justify-between text-sm mb-1.5">
                    <span className="font-medium capitalize">{d}</span>
                    <span className="text-ink-500">{en.length} ({pct.toFixed(0)}%)</span>
                  </div>
                  <div className="flex -space-x-2 mb-2">
                    {en.slice(0, 6).map((u) => (
                      <Avatar key={u.id} name={`${u.nombre} ${u.apellido}`} className="ring-2 ring-white" />
                    ))}
                  </div>
                  <div className="h-1.5 w-full rounded-full bg-ink-100 overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-brand-400 to-brand-600" style={{ width: `${pct}%` }} />
                  </div>
                </button>
              );
            })}
          </div>
        </div>
        <div className="card p-5">
          <h3 className="text-sm font-semibold text-ink-900 mb-3">Resumen RH</h3>
          <div className="space-y-3">
            {[
              { k: "Total empleados", v: data.empleados.length, t: "brand" },
              { k: "En planta", v: data.empleados.filter(e => e.tipoContrato === "planta").length, t: "success" },
              { k: "Temporales", v: data.empleados.filter(e => e.tipoContrato === "temporal").length, t: "warning" },
              { k: "Antigüedad prom.", v: "3.2 años", t: "brand" },
            ].map((s) => (
              <div key={s.k} className="flex items-center justify-between rounded-xl bg-ink-50/40 p-3">
                <span className="text-sm text-ink-600">{s.k}</span>
                <span className={`text-lg font-bold ${
                  s.t === "success" ? "text-success-600" : s.t === "warning" ? "text-warning-600" : "text-brand-600"
                }`}>{s.v}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="card p-4">
        <div className="mt-2">
          <DataTable
            empty={<div className="card p-12 text-center text-ink-500">Sin empleados.</div>}
            rows={rows}
            columns={[
              { key: "empleado", label: "Empleado" },
              { key: "puesto", label: "Puesto" },
              { key: "depto", label: "Departamento" },
              { key: "contrato", label: "Contrato" },
              { key: "ingreso", label: "Ingreso" },
              { key: "salario", label: "Salario", align: "right" },
              { key: "acciones", label: "", align: "right" },
            ]}
          />
        </div>
      </div>

      <Modal
        open={openNew}
        onClose={() => setOpenNew(false)}
        title="Nuevo empleado"
        size="lg"
        footer={
          <>
            <button onClick={() => setOpenNew(false)} className="btn-secondary">Cancelar</button>
            <button className="btn-primary">Dar de alta</button>
          </>
        }
      >
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="label">Nombre</label>
            <input className="input" />
          </div>
          <div>
            <label className="label">Apellido</label>
            <input className="input" />
          </div>
          <div className="col-span-2">
            <label className="label">Email</label>
            <input type="email" className="input" />
          </div>
          <div>
            <label className="label">Puesto</label>
            <input className="input" />
          </div>
          <div>
            <label className="label">Departamento</label>
            <select className="input">{["produccion", "ingenieria", "ventas", "administracion", "calidad", "logistica"].map(d => <option key={d}>{d}</option>)}</select>
          </div>
          <div>
            <label className="label">Salario base</label>
            <input type="number" className="input" />
          </div>
          <div>
            <label className="label">Tipo contrato</label>
            <select className="input">{["planta", "honorarios", "temporal"].map(t => <option key={t}>{t}</option>)}</select>
          </div>
          <div>
            <label className="label">RFC</label>
            <input className="input uppercase" />
          </div>
          <div>
            <label className="label">NSS</label>
            <input className="input" />
          </div>
        </div>
      </Modal>
    </div>
  );
}
