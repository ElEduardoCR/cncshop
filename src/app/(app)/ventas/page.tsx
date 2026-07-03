"use client";
import { useState, useMemo } from "react";
import { Plus, Search, ShoppingBag, DollarSign, Calendar, ArrowRight, Factory, Eye } from "lucide-react";
import Link from "next/link";
import { db } from "@/lib/data";
import { PageHeader } from "@/components/ui/Common";
import { DataTable, FilterChip } from "@/components/ui/DataTable";
import { Modal } from "@/components/ui/Modal";
import { Badge } from "@/components/ui/Badge";
import { Avatar } from "@/components/ui/Avatar";
import { StatCard } from "@/components/ui/StatCard";
import { fmtCurrency, fmtDate, statusColor } from "@/lib/utils";

export default function VentasPage() {
  const data = db.all;
  const [q, setQ] = useState("");
  const [estatus, setEstatus] = useState("all");
  const [openNew, setOpenNew] = useState(false);

  const totalVentas = data.ventas.reduce((a, v) => a + v.total, 0);
  const completadas = data.ventas.filter((v) => v.estatus === "completada" || v.estatus === "entregada").reduce((a, v) => a + v.total, 0);
  const enProceso = data.ventas.filter((v) => v.estatus === "en_produccion").length;

  const filtered = data.ventas.filter((v) => {
    if (estatus !== "all" && v.estatus !== estatus) return false;
    const cliente = data.clientes.find((c) => c.id === v.clienteId);
    if (q && !(v.folio + " " + (cliente?.nombre ?? "")).toLowerCase().includes(q.toLowerCase())) return false;
    return true;
  });

  const rows = filtered.map((v) => {
    const cliente = data.clientes.find((c) => c.id === v.clienteId);
    const orden = data.ordenes.find((o) => o.ventaId === v.id);
    return {
      id: v.id,
      folio: <span className="font-mono text-xs font-semibold text-brand-700">{v.folio}</span>,
      cliente: (
        <div className="flex items-center gap-2 min-w-0">
          <Avatar name={cliente?.nombre ?? ""} size="xs" />
          <span className="truncate">{cliente?.nombre}</span>
        </div>
      ),
      fecha: <span className="text-ink-600">{fmtDate(v.fecha)}</span>,
      total: <span className="font-semibold">{fmtCurrency(v.total)}</span>,
      orden: orden ? (
        <Link href="/produccion" className="font-mono text-xs text-accent-600 hover:underline">
          {orden.folio}
        </Link>
      ) : <span className="text-ink-400 text-xs">—</span>,
      condiciones: <span className="text-xs text-ink-500">{v.condicionesPago}</span>,
      estatus: <span className={`chip capitalize ${statusColor(v.estatus)}`}>{v.estatus.replace("_", " ")}</span>,
      acciones: (
        <div className="flex justify-end">
          <button className="rounded-lg p-1.5 hover:bg-brand-50 text-brand-600"><Eye className="h-4 w-4" /></button>
        </div>
      ),
    };
  });

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Ventas"
        subtitle={`${data.ventas.length} ventas en pipeline`}
        actions={<button onClick={() => setOpenNew(true)} className="btn-primary"><Plus className="h-4 w-4" /> Nueva venta</button>}
      />

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <StatCard label="Total ventas" value={totalVentas} icon={DollarSign} tone="brand" />
        <StatCard label="Completadas" value={completadas} icon={ShoppingBag} tone="success" />
        <StatCard label="En producción" value={enProceso} icon={Factory} tone="warning" format="number" />
      </div>

      <div className="card p-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-ink-400" />
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Buscar venta..." className="input pl-10" />
          </div>
          <div className="flex flex-wrap gap-2">
            <FilterChip label="Todas" active={estatus === "all"} onClick={() => setEstatus("all")} count={data.ventas.length} />
            <FilterChip label="Pendientes" active={estatus === "pendiente"} onClick={() => setEstatus("pendiente")} count={data.ventas.filter(v => v.estatus === "pendiente").length} />
            <FilterChip label="En producción" active={estatus === "en_produccion"} onClick={() => setEstatus("en_produccion")} count={data.ventas.filter(v => v.estatus === "en_produccion").length} />
            <FilterChip label="Completadas" active={estatus === "completada"} onClick={() => setEstatus("completada")} count={data.ventas.filter(v => v.estatus === "completada").length} />
            <FilterChip label="Entregadas" active={estatus === "entregada"} onClick={() => setEstatus("entregada")} count={data.ventas.filter(v => v.estatus === "entregada").length} />
          </div>
        </div>
        <div className="mt-4">
          <DataTable
            empty={<div className="card p-12 text-center text-ink-500">Sin ventas.</div>}
            rows={rows}
            columns={[
              { key: "folio", label: "Folio" },
              { key: "cliente", label: "Cliente" },
              { key: "fecha", label: "Fecha" },
              { key: "total", label: "Total", align: "right" },
              { key: "orden", label: "OT" },
              { key: "condiciones", label: "Condiciones" },
              { key: "estatus", label: "Estatus" },
              { key: "acciones", label: "", align: "right" },
            ]}
          />
        </div>
      </div>

      <Modal
        open={openNew}
        onClose={() => setOpenNew(false)}
        title="Nueva venta"
        footer={
          <>
            <button onClick={() => setOpenNew(false)} className="btn-secondary">Cancelar</button>
            <button className="btn-primary">Crear venta</button>
          </>
        }
      >
        <div className="grid grid-cols-2 gap-3">
          <div className="col-span-2">
            <label className="label">Cliente</label>
            <select className="input">{data.clientes.map((c) => <option key={c.id}>{c.nombre}</option>)}</select>
          </div>
          <div className="col-span-2">
            <label className="label">Cotización vinculada (opcional)</label>
            <select className="input">
              <option>Sin cotización</option>
              {data.cotizaciones.map((q) => <option key={q.id}>{q.folio} — {q.total.toLocaleString()}</option>)}
            </select>
          </div>
          <div>
            <label className="label">Total</label>
            <input type="number" className="input" placeholder="$0" />
          </div>
          <div>
            <label className="label">Condiciones de pago</label>
            <select className="input">
              <option>Contado</option><option>Crédito 15 días</option><option>Crédito 30 días</option><option>Anticipo + entrega</option>
            </select>
          </div>
        </div>
      </Modal>
    </div>
  );
}
