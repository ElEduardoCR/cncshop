"use client";
import { useState } from "react";
import { Plus, Search, Truck, Eye, CheckCircle, Clock, Package } from "lucide-react";
import { db } from "@/lib/data";
import { PageHeader } from "@/components/ui/Common";
import { DataTable, FilterChip } from "@/components/ui/DataTable";
import { Modal } from "@/components/ui/Modal";
import { Badge } from "@/components/ui/Badge";
import { StatCard } from "@/components/ui/StatCard";
import { toast } from "@/components/ui/Toast";
import { fmtCurrency, fmtDate, statusColor } from "@/lib/utils";

export default function ComprasPage() {
  const data = db.all;
  const [q, setQ] = useState("");
  const [estatus, setEstatus] = useState("all");
  const [openNew, setOpenNew] = useState(false);

  const totalCompras = data.compras.reduce((a, c) => a + c.total, 0);
  const pendientes = data.compras.filter((c) => c.estatus === "orden").length;

  const filtered = data.compras.filter((c) => {
    if (estatus !== "all" && c.estatus !== estatus) return false;
    const prov = data.proveedores.find((p) => p.id === c.proveedorId);
    if (q && !(c.folio + " " + (prov?.empresa ?? "")).toLowerCase().includes(q.toLowerCase())) return false;
    return true;
  });

  const rows = filtered.map((c) => {
    const prov = data.proveedores.find((p) => p.id === c.proveedorId);
    return {
      id: c.id,
      folio: <span className="font-mono text-xs font-semibold text-brand-700">{c.folio}</span>,
      proveedor: <span className="font-medium">{prov?.empresa}</span>,
      fecha: <span className="text-ink-600">{fmtDate(c.fecha)}</span>,
      items: <span className="text-xs text-ink-500">{c.items.length} {c.items.length === 1 ? "concepto" : "conceptos"}</span>,
      total: <span className="font-semibold">{fmtCurrency(c.total)}</span>,
      factura: c.facturaRef ? (
        <Badge variant="outline">{c.facturaRef}</Badge>
      ) : <span className="text-ink-400 text-xs">—</span>,
      estatus: <span className={`chip capitalize ${statusColor(c.estatus)}`}>{c.estatus}</span>,
      acciones: (
        <div className="flex justify-end gap-1">
          <button className="rounded-lg p-1.5 hover:bg-brand-50 text-brand-600"><Eye className="h-4 w-4" /></button>
          {c.estatus === "orden" && (
            <button className="rounded-lg p-1.5 hover:bg-success-50 text-success-600" onClick={() => { toast("success", "Orden marcada como recibida"); }}><CheckCircle className="h-4 w-4" /></button>
          )}
        </div>
      ),
    };
  });

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Compras"
        subtitle={`${data.compras.length} órdenes de compra`}
        actions={<button onClick={() => setOpenNew(true)} className="btn-primary"><Plus className="h-4 w-4" /> Nueva compra</button>}
      />

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <StatCard label="Total comprado" value={totalCompras} icon={Truck} tone="brand" />
        <StatCard label="Pendientes de recibir" value={pendientes} icon={Clock} tone="warning" format="number" />
        <StatCard label="Recibidas este mes" value={data.compras.filter(c => c.estatus === "recibida").length} icon={Package} tone="success" format="number" />
      </div>

      <div className="card p-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-ink-400" />
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Buscar orden..." className="input pl-10" />
          </div>
          <div className="flex flex-wrap gap-2">
            <FilterChip label="Todas" active={estatus === "all"} onClick={() => setEstatus("all")} count={data.compras.length} />
            <FilterChip label="En orden" active={estatus === "orden"} onClick={() => setEstatus("orden")} count={data.compras.filter(c => c.estatus === "orden").length} />
            <FilterChip label="Recibidas" active={estatus === "recibida"} onClick={() => setEstatus("recibida")} count={data.compras.filter(c => c.estatus === "recibida").length} />
            <FilterChip label="Pagadas" active={estatus === "pagada"} onClick={() => setEstatus("pagada")} count={data.compras.filter(c => c.estatus === "pagada").length} />
          </div>
        </div>
        <div className="mt-4">
          <DataTable
            empty={<div className="card p-12 text-center text-ink-500">Sin compras.</div>}
            rows={rows}
            columns={[
              { key: "folio", label: "Folio" },
              { key: "proveedor", label: "Proveedor" },
              { key: "fecha", label: "Fecha" },
              { key: "items", label: "Items" },
              { key: "total", label: "Total", align: "right" },
              { key: "factura", label: "Factura" },
              { key: "estatus", label: "Estatus" },
              { key: "acciones", label: "", align: "right" },
            ]}
          />
        </div>
      </div>

      <Modal
        open={openNew}
        onClose={() => setOpenNew(false)}
        title="Nueva orden de compra"
        size="lg"
        footer={
          <>
            <button onClick={() => setOpenNew(false)} className="btn-secondary">Cancelar</button>
            <button className="btn-primary">Crear orden</button>
          </>
        }
      >
        <div className="grid grid-cols-2 gap-3">
          <div className="col-span-2">
            <label className="label">Proveedor</label>
            <select className="input">{data.proveedores.map((p) => <option key={p.id}>{p.empresa}</option>)}</select>
          </div>
          <div>
            <label className="label">Fecha requerida</label>
            <input type="date" className="input" />
          </div>
          <div>
            <label className="label">Condiciones</label>
            <select className="input">
              <option>Contado</option><option>Crédito 15</option><option>Crédito 30</option>
            </select>
          </div>
        </div>
      </Modal>
    </div>
  );
}
