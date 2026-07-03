"use client";
import { Plus, CarFront, Calendar, Gauge, Shield, MapPin, User as UserIcon } from "lucide-react";
import { db } from "@/lib/data";
import { PageHeader } from "@/components/ui/Common";
import { Badge } from "@/components/ui/Badge";
import { Avatar } from "@/components/ui/Avatar";
import { DataTable, FilterChip } from "@/components/ui/DataTable";
import { fmtDate } from "@/lib/utils";
import { useState } from "react";

export default function AutosPage() {
  const data = db.all;
  const [estatus, setEstatus] = useState("all");

  const filtered = data.vehiculos.filter((v) => estatus === "all" || v.estatus === estatus);

  const rows = filtered.map((v) => {
    const resp = data.empleados.find(e => e.id === v.responsableId);
    return {
      id: v.id,
      placa: <span className="font-mono text-xs font-bold tracking-wider">{v.placa}</span>,
      vehiculo: (
        <div className="flex items-center gap-3 min-w-0">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-brand-500 to-brand-700 text-white shadow-sm">
            <CarFront className="h-4 w-4" />
          </div>
          <div>
            <div className="font-medium">{v.marca} {v.modelo}</div>
            <div className="text-xs text-ink-500">Año {v.año} · {v.tipo}</div>
          </div>
        </div>
      ),
      responsable: resp ? (
        <div className="flex items-center gap-2">
          <Avatar name={`${resp.nombre} ${resp.apellido}`} size="xs" />
          <span className="truncate">{resp.nombre} {resp.apellido}</span>
        </div>
      ) : <span className="text-ink-400 text-xs">Sin asignar</span>,
      km: <span className="font-mono text-xs">{v.kmActual.toLocaleString()} km</span>,
      poliza: <span className="font-mono text-xs">{v.polizaSeguro ?? "—"}</span>,
      vigencia: v.vigenciaSeguro ? <span className="text-xs text-ink-600">{fmtDate(v.vigenciaSeguro)}</span> : <span className="text-ink-400">—</span>,
      estatus: <span className={`chip capitalize ${
        v.estatus === "disponible" ? "bg-success-50 text-success-700" :
        v.estatus === "en_uso" ? "bg-brand-50 text-brand-700" :
        v.estatus === "taller" ? "bg-warning-50 text-warning-700" :
        "bg-danger-50 text-danger-700"
      }`}>{v.estatus.replace("_", " ")}</span>,
    };
  });

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Autos y vehículos"
        subtitle={`${data.vehiculos.length} vehículos en la flotilla`}
        actions={<button className="btn-primary"><Plus className="h-4 w-4" /> Agregar vehículo</button>}
      />

      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {[
          { e: "disponible", label: "Disponibles", t: "success" },
          { e: "en_uso", label: "En uso", t: "brand" },
          { e: "taller", label: "En taller", t: "warning" },
          { e: "fuera_servicio", label: "Fuera de servicio", t: "danger" },
        ].map((s) => {
          const count = data.vehiculos.filter(v => v.estatus === s.e).length;
          return (
            <button
              key={s.e}
              onClick={() => setEstatus(estatus === s.e ? "all" : s.e)}
              className={`card p-4 text-left transition ${estatus === s.e ? "ring-2 ring-brand-400" : ""}`}
            >
              <div className="flex items-center gap-2">
                <span className={`chip capitalize ${
                  s.t === "success" ? "bg-success-50 text-success-700" :
                  s.t === "brand" ? "bg-brand-50 text-brand-700" :
                  s.t === "warning" ? "bg-warning-50 text-warning-700" :
                  "bg-danger-50 text-danger-700"
                }`}>{s.e.replace("_", " ")}</span>
              </div>
              <div className="mt-3 text-3xl font-bold">{count}</div>
              <div className="text-xs text-ink-500 mt-1">{s.label}</div>
            </button>
          );
        })}
      </div>

      <div className="card p-4">
        <div className="mt-2">
          <DataTable
            empty={<div className="card p-12 text-center text-ink-500">Sin vehículos.</div>}
            rows={rows}
            columns={[
              { key: "placa", label: "Placa" },
              { key: "vehiculo", label: "Vehículo" },
              { key: "responsable", label: "Responsable" },
              { key: "km", label: "Kilometraje", align: "right" },
              { key: "poliza", label: "Póliza" },
              { key: "vigencia", label: "Vence seguro" },
              { key: "estatus", label: "Estatus" },
            ]}
          />
        </div>
      </div>

      {/* Card view for fun */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.slice(0, 3).map((v) => (
          <div key={v.id} className="card overflow-hidden group">
            <div className="relative h-32 bg-gradient-to-br from-brand-500 via-brand-700 to-ink-900 flex items-center justify-center">
              <CarFront className="h-16 w-16 text-white/90 transition-transform group-hover:scale-110" />
              <div className="absolute top-3 left-3 rounded-full bg-white/15 backdrop-blur px-2.5 py-0.5 text-[10px] font-bold text-white">
                {v.placa}
              </div>
              <div className="absolute top-3 right-3">
                <span className={`chip ${
                  v.estatus === "disponible" ? "bg-success-500 text-white" :
                  v.estatus === "en_uso" ? "bg-brand-500 text-white" :
                  v.estatus === "taller" ? "bg-warning-500 text-white" :
                  "bg-danger-500 text-white"
                }`}>{v.estatus.replace("_", " ")}</span>
              </div>
            </div>
            <div className="p-4">
              <div className="font-semibold text-ink-900">{v.marca} {v.modelo}</div>
              <div className="text-xs text-ink-500">Año {v.año}</div>
              <div className="mt-3 grid grid-cols-2 gap-2 text-xs">
                <div className="flex items-center gap-1.5 text-ink-700">
                  <Gauge className="h-3 w-3 text-brand-500" />
                  {v.kmActual.toLocaleString()} km
                </div>
                <div className="flex items-center gap-1.5 text-ink-700">
                  <Shield className="h-3 w-3 text-brand-500" />
                  {v.polizaSeguro}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
