"use client";
import { useState } from "react";
import { Plus, Package, MapPin, Calendar, Truck, User as UserIcon, CarFront, CheckCircle2, Navigation } from "lucide-react";
import { db } from "@/lib/data";
import { PageHeader } from "@/components/ui/Common";
import { DataTable, FilterChip } from "@/components/ui/DataTable";
import { Modal } from "@/components/ui/Modal";
import { Badge } from "@/components/ui/Badge";
import { Avatar } from "@/components/ui/Avatar";
import { fmtDate, statusColor } from "@/lib/utils";

export default function EntregasPage() {
  const data = db.all;
  const [estatus, setEstatus] = useState("all");
  const [openNew, setOpenNew] = useState(false);

  const filtered = data.entregas.filter((e) => estatus === "all" || e.estatus === estatus);

  const rows = filtered.map((e) => {
    const cliente = data.clientes.find(c => c.id === e.clienteId);
    const vehiculo = data.vehiculos.find(v => v.id === e.vehiculoId);
    const resp = data.users.find(u => u.id === e.responsableId);
    return {
      id: e.id,
      folio: <span className="font-mono text-xs font-semibold text-brand-700">{e.folio}</span>,
      fecha: (
        <div className="text-xs">
          <div className="text-ink-700">{fmtDate(e.fecha)}</div>
          <div className="text-ink-500">{e.hora}</div>
        </div>
      ),
      cliente: <span className="font-medium">{cliente?.nombre}</span>,
      direccion: (
        <div className="flex items-center gap-1 text-xs text-ink-600">
          <MapPin className="h-3 w-3 text-ink-400 shrink-0" />
          <span className="truncate max-w-xs">{e.direccion}</span>
        </div>
      ),
      responsable: resp ? (
        <div className="flex items-center gap-1.5">
          <Avatar name={resp.nombre} size="xs" />
          <span className="text-xs">{resp.nombre.split(" ")[0]}</span>
        </div>
      ) : <span className="text-ink-400 text-xs">—</span>,
      vehiculo: vehiculo ? (
        <span className="text-xs">
          <span className="font-mono">{vehiculo.placa}</span> · {vehiculo.modelo.split(" ")[0]}
        </span>
      ) : <span className="text-ink-400 text-xs">—</span>,
      firma: e.firma ? <Badge variant="success">Firmada</Badge> : <Badge variant="outline">Pendiente</Badge>,
      estatus: <span className={`chip capitalize ${statusColor(e.estatus)}`}>{e.estatus.replace("_", " ")}</span>,
    };
  });

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Entregas y logística"
        subtitle={`${data.entregas.length} entregas registradas`}
        actions={<button onClick={() => setOpenNew(true)} className="btn-primary"><Plus className="h-4 w-4" /> Programar entrega</button>}
      />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {[
          { e: "programada", label: "Programadas", t: "brand" },
          { e: "en_ruta", label: "En ruta", t: "warning" },
          { e: "entregada", label: "Entregadas", t: "success" },
          { e: "cancelada", label: "Canceladas", t: "danger" },
        ].map((s) => {
          const c = data.entregas.filter(x => x.estatus === s.e).length;
          return (
            <button
              key={s.e}
              onClick={() => setEstatus(estatus === s.e ? "all" : s.e)}
              className={`card p-4 text-left ${estatus === s.e ? "ring-2 ring-brand-400" : ""}`}
            >
              <span className={`chip capitalize ${
                s.t === "success" ? "bg-success-50 text-success-700" :
                s.t === "brand" ? "bg-brand-50 text-brand-700" :
                s.t === "warning" ? "bg-warning-50 text-warning-700" :
                "bg-danger-50 text-danger-700"
              }`}>{s.e.replace("_", " ")}</span>
              <div className="mt-3 text-3xl font-bold">{c}</div>
              <div className="text-xs text-ink-500">{s.label}</div>
            </button>
          );
        })}
      </div>

      <div className="card p-4">
        <div className="mt-2">
          <DataTable
            empty={<div className="card p-12 text-center text-ink-500">Sin entregas.</div>}
            rows={rows}
            columns={[
              { key: "folio", label: "Folio" },
              { key: "fecha", label: "Fecha / Hora" },
              { key: "cliente", label: "Cliente" },
              { key: "direccion", label: "Dirección" },
              { key: "responsable", label: "Responsable" },
              { key: "vehiculo", label: "Vehículo" },
              { key: "firma", label: "Firma" },
              { key: "estatus", label: "Estatus" },
            ]}
          />
        </div>
      </div>

      <Modal
        open={openNew}
        onClose={() => setOpenNew(false)}
        title="Programar entrega"
        footer={
          <>
            <button onClick={() => setOpenNew(false)} className="btn-secondary">Cancelar</button>
            <button className="btn-primary">Programar</button>
          </>
        }
      >
        <div className="grid grid-cols-2 gap-3">
          <div className="col-span-2">
            <label className="label">Venta</label>
            <select className="input">{data.ventas.map(v => <option key={v.id}>{v.folio} — {data.clientes.find(c => c.id === v.clienteId)?.nombre}</option>)}</select>
          </div>
          <div>
            <label className="label">Fecha</label>
            <input type="date" className="input" />
          </div>
          <div>
            <label className="label">Hora</label>
            <input type="time" className="input" />
          </div>
          <div className="col-span-2">
            <label className="label">Dirección de entrega</label>
            <input className="input" />
          </div>
          <div>
            <label className="label">Responsable</label>
            <select className="input">{data.users.map(u => <option key={u.id}>{u.nombre}</option>)}</select>
          </div>
          <div>
            <label className="label">Vehículo</label>
            <select className="input">{data.vehiculos.filter(v => v.estatus !== "fuera_servicio" && v.estatus !== "taller").map(v => <option key={v.id}>{v.placa} · {v.modelo}</option>)}</select>
          </div>
        </div>
      </Modal>
    </div>
  );
}
