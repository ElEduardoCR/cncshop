"use client";
import { Wallet, Plus, CheckCircle2, Clock, Calculator, Download, TrendingUp } from "lucide-react";
import { db } from "@/lib/data";
import { PageHeader } from "@/components/ui/Common";
import { StatCard } from "@/components/ui/StatCard";
import { Badge } from "@/components/ui/Badge";
import { DataTable, FilterChip } from "@/components/ui/DataTable";
import { Modal } from "@/components/ui/Modal";
import { Avatar } from "@/components/ui/Avatar";
import { fmtCurrency, fmtDate } from "@/lib/utils";
import { useState } from "react";

export default function NominaPage() {
  const data = db.all;
  const [periodo, setPeriodo] = useState("all");
  const [openProcess, setOpenProcess] = useState(false);

  const totalBruto = data.nominas.reduce((a, n) => a + n.salarioBruto, 0);
  const totalNeto = data.nominas.reduce((a, n) => a + n.salarioNeto, 0);
  const deducciones = data.nominas.reduce((a, n) => a + n.deducciones, 0);
  const bonos = data.nominas.reduce((a, n) => a + n.bonos, 0);

  const periodos = Array.from(new Set(data.nominas.map(n => n.periodo))).sort().reverse();

  const filtered = data.nominas.filter((n) => periodo === "all" || n.periodo === periodo);

  const rows = filtered.map((n) => {
    const emp = data.empleados.find(e => e.id === n.empleadoId);
    return {
      id: n.id,
      empleado: (
        <div className="flex items-center gap-2 min-w-0">
          <Avatar name={`${emp?.nombre ?? ""} ${emp?.apellido ?? ""}`} size="xs" />
          <span className="truncate">{emp?.nombre} {emp?.apellido}</span>
        </div>
      ),
      periodo: <span className="font-mono text-xs">{n.periodo}</span>,
      dias: <span className="font-mono text-xs">{n.diasTrabajados}</span>,
      he: <span className="font-mono text-xs">{n.horasExtra}h</span>,
      bruto: <span>{fmtCurrency(n.salarioBruto)}</span>,
      bonos: <span className="text-success-600">{fmtCurrency(n.bonos)}</span>,
      ded: <span className="text-danger-600">−{fmtCurrency(n.deducciones)}</span>,
      neto: <span className="font-bold">{fmtCurrency(n.salarioNeto)}</span>,
      pago: <span className="text-xs text-ink-600">{fmtDate(n.fechaPago)}</span>,
      estatus: <span className={`chip capitalize ${
        n.estatus === "pagada" ? "bg-success-50 text-success-700" :
        n.estatus === "pendiente" ? "bg-warning-50 text-warning-700" :
        "bg-danger-50 text-danger-700"
      }`}>{n.estatus}</span>,
    };
  });

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Nómina"
        subtitle={`Periodo activo: ${periodos[0] ?? "—"}`}
        actions={
          <>
            <button className="btn-secondary"><Download className="h-4 w-4" /> Exportar CFDI</button>
            <button onClick={() => setOpenProcess(true)} className="btn-primary"><Calculator className="h-4 w-4" /> Procesar nómina</button>
          </>
        }
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="Salario bruto" value={totalBruto} icon={Wallet} tone="brand" />
        <StatCard label="Bonos / HE" value={bonos} icon={Plus} tone="success" />
        <StatCard label="Deducciones" value={deducciones} icon={TrendingUp} tone="warning" />
        <StatCard label="Neto a pagar" value={totalNeto} icon={CheckCircle2} tone="accent" />
      </div>

      <div className="card p-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <h3 className="text-sm font-semibold text-ink-900">Recibos de nómina</h3>
          <div className="flex flex-wrap gap-2">
            <FilterChip label="Todos" active={periodo === "all"} onClick={() => setPeriodo("all")} count={data.nominas.length} />
            {periodos.slice(0, 4).map((p) => (
              <FilterChip key={p} label={p} active={periodo === p} onClick={() => setPeriodo(p)} count={data.nominas.filter(n => n.periodo === p).length} />
            ))}
          </div>
        </div>
        <div className="mt-4">
          <DataTable
            empty={<div className="card p-12 text-center text-ink-500">Sin recibos.</div>}
            rows={rows}
            columns={[
              { key: "empleado", label: "Empleado" },
              { key: "periodo", label: "Periodo" },
              { key: "dias", label: "Días", align: "center" },
              { key: "he", label: "HE" },
              { key: "bruto", label: "Bruto", align: "right" },
              { key: "bonos", label: "Bonos", align: "right" },
              { key: "ded", label: "Deduc.", align: "right" },
              { key: "neto", label: "Neto", align: "right" },
              { key: "pago", label: "Fecha pago" },
              { key: "estatus", label: "Estatus" },
            ]}
          />
        </div>
      </div>

      <Modal
        open={openProcess}
        onClose={() => setOpenProcess(false)}
        title="Procesar nómina"
        footer={
          <>
            <button onClick={() => setOpenProcess(false)} className="btn-secondary">Cancelar</button>
            <button className="btn-primary"><Calculator className="h-4 w-4" /> Calcular y timbrar</button>
          </>
        }
      >
        <div className="space-y-3">
          <div className="rounded-xl bg-brand-50/60 border border-brand-100 p-4">
            <div className="text-sm text-brand-700 font-medium">Vista previa</div>
            <div className="mt-2 text-xs text-ink-600">Se procesarán {data.empleados.length} empleados · Periodo {new Date().toISOString().slice(0, 7)}</div>
          </div>
          <div className="grid grid-cols-3 gap-3 text-sm">
            <div className="rounded-xl bg-ink-50 p-3">
              <div className="text-xs text-ink-500">Subtotal</div>
              <div className="text-lg font-bold">{fmtCurrency(totalBruto)}</div>
            </div>
            <div className="rounded-xl bg-ink-50 p-3">
              <div className="text-xs text-ink-500">ISR + IMSS</div>
              <div className="text-lg font-bold text-danger-600">{fmtCurrency(deducciones)}</div>
            </div>
            <div className="rounded-xl bg-ink-50 p-3">
              <div className="text-xs text-ink-500">Total a pagar</div>
              <div className="text-lg font-bold text-brand-700">{fmtCurrency(totalNeto)}</div>
            </div>
          </div>
        </div>
      </Modal>
    </div>
  );
}
