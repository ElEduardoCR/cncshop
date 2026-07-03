"use client";
import { useState } from "react";
import { Plus, Search, Receipt, AlertCircle, CheckCircle, Banknote, FileText, Download } from "lucide-react";
import { db } from "@/lib/data";
import { PageHeader } from "@/components/ui/Common";
import { DataTable, FilterChip } from "@/components/ui/DataTable";
import { Modal } from "@/components/ui/Modal";
import { Badge } from "@/components/ui/Badge";
import { Avatar } from "@/components/ui/Avatar";
import { StatCard } from "@/components/ui/StatCard";
import { toast } from "@/components/ui/Toast";
import { fmtCurrency, fmtDate, statusColor } from "@/lib/utils";

export default function FacturasPage() {
  const data = db.all;
  const [q, setQ] = useState("");
  const [estatus, setEstatus] = useState("all");

  const totalFacturado = data.facturas.reduce((a, f) => a + f.total, 0);
  const totalCobrado = data.facturas.filter(f => f.estatus === "pagada").reduce((a, f) => a + f.total, 0);
  const totalVencido = data.facturas.filter(f => f.estatus === "vencida").reduce((a, f) => a + f.total, 0);
  const totalPorCobrar = data.facturas.filter(f => f.estatus === "emitida").reduce((a, f) => a + f.total, 0);

  const filtered = data.facturas.filter((f) => {
    if (estatus !== "all" && f.estatus !== estatus) return false;
    const c = data.clientes.find(x => x.id === f.clienteId);
    if (q && !(f.folio + " " + (c?.nombre ?? "")).toLowerCase().includes(q.toLowerCase())) return false;
    return true;
  });

  const rows = filtered.map((f) => {
    const c = data.clientes.find((x) => x.id === f.clienteId);
    const days = Math.floor((Date.now() - new Date(f.vencimiento).getTime()) / 86400000);
    return {
      id: f.id,
      folio: <span className="font-mono text-xs font-semibold text-brand-700">{f.folio}</span>,
      cliente: (
        <div className="flex items-center gap-2 min-w-0">
          <Avatar name={c?.nombre ?? ""} size="xs" />
          <span className="truncate">{c?.nombre}</span>
        </div>
      ),
      fecha: <span className="text-ink-600">{fmtDate(f.fecha)}</span>,
      vencimiento: (
        <div className="text-xs">
          <div className={days > 0 && f.estatus !== "pagada" ? "text-danger-600 font-semibold" : "text-ink-600"}>
            {fmtDate(f.vencimiento)}
          </div>
          {days > 0 && f.estatus !== "pagada" && <div className="text-[10px] text-danger-500">{days} días</div>}
        </div>
      ),
      total: <span className="font-semibold">{fmtCurrency(f.total)}</span>,
      metodo: <Badge variant="outline">{f.metodoPago}</Badge>,
      estatus: <span className={`chip capitalize ${statusColor(f.estatus)}`}>{f.estatus}</span>,
      acciones: (
        <div className="flex justify-end gap-1">
          <button className="rounded-lg p-1.5 hover:bg-brand-50 text-brand-600" title="PDF"><Download className="h-4 w-4" /></button>
          {f.estatus !== "pagada" && (
            <button className="rounded-lg p-1.5 hover:bg-success-50 text-success-600" title="Marcar pagada" onClick={() => { f.estatus = "pagada"; db.commit(); toast("success", "Factura marcada como pagada"); setTimeout(() => window.location.reload(), 300); }}><CheckCircle className="h-4 w-4" /></button>
          )}
        </div>
      ),
    };
  });

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Facturas"
        subtitle={`${data.facturas.length} facturas emitidas`}
        actions={<button className="btn-primary"><Plus className="h-4 w-4" /> Nueva factura</button>}
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="Facturado total" value={totalFacturado} icon={Receipt} tone="brand" />
        <StatCard label="Por cobrar" value={totalPorCobrar} icon={FileText} tone="warning" />
        <StatCard label="Cobrado" value={totalCobrado} icon={CheckCircle} tone="success" />
        <StatCard label="Vencido" value={totalVencido} icon={AlertCircle} tone="danger" />
      </div>

      <div className="card p-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-ink-400" />
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Buscar factura..." className="input pl-10" />
          </div>
          <div className="flex flex-wrap gap-2">
            <FilterChip label="Todas" active={estatus === "all"} onClick={() => setEstatus("all")} count={data.facturas.length} />
            <FilterChip label="Emitidas" active={estatus === "emitida"} onClick={() => setEstatus("emitida")} count={data.facturas.filter(f => f.estatus === "emitida").length} />
            <FilterChip label="Pagadas" active={estatus === "pagada"} onClick={() => setEstatus("pagada")} count={data.facturas.filter(f => f.estatus === "pagada").length} />
            <FilterChip label="Vencidas" active={estatus === "vencida"} onClick={() => setEstatus("vencida")} count={data.facturas.filter(f => f.estatus === "vencida").length} />
          </div>
        </div>
        <div className="mt-4">
          <DataTable
            empty={<div className="card p-12 text-center text-ink-500">Sin facturas.</div>}
            rows={rows}
            columns={[
              { key: "folio", label: "Folio" },
              { key: "cliente", label: "Cliente" },
              { key: "fecha", label: "Fecha" },
              { key: "vencimiento", label: "Vencimiento" },
              { key: "total", label: "Total", align: "right" },
              { key: "metodo", label: "Método" },
              { key: "estatus", label: "Estatus" },
              { key: "acciones", label: "", align: "right" },
            ]}
          />
        </div>
      </div>
    </div>
  );
}
