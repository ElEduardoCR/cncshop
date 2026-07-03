"use client";
import { useState } from "react";
import { Plus, Wrench, Search, Cog, Hammer, Activity, ClipboardList, MapPin, Calendar } from "lucide-react";
import { db } from "@/lib/data";
import { PageHeader } from "@/components/ui/Common";
import { DataTable, FilterChip } from "@/components/ui/DataTable";
import { Modal } from "@/components/ui/Modal";
import { Badge } from "@/components/ui/Badge";
import { StatCard } from "@/components/ui/StatCard";
import { toast } from "@/components/ui/Toast";
import { fmtCurrency, fmtDate, relativeTime } from "@/lib/utils";

export default function InventarioPage() {
  const data = db.all;
  const [tipo, setTipo] = useState("all");
  const [estatus, setEstatus] = useState("all");
  const [search, setSearch] = useState("");
  const [openItem, setOpenItem] = useState<string | null>(null);

  const filtered = data.inventario.filter((i) => {
    if (tipo !== "all" && i.tipo !== tipo) return false;
    if (estatus !== "all" && i.estatus !== estatus) return false;
    if (search && !(i.nombre + " " + i.codigo + " " + (i.marca ?? "")).toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  const totalInversion = data.inventario.reduce((a, i) => a + i.costo, 0);
  const operativos = data.inventario.filter(i => i.estatus === "operativo").length;
  const enTaller = data.inventario.filter(i => i.estatus === "taller").length;

  const rows = filtered.map((i) => ({
    id: i.id,
    codigo: <span className="font-mono text-xs font-semibold text-brand-700">{i.codigo}</span>,
    nombre: (
      <div className="flex items-center gap-3 min-w-0">
        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-brand-50 to-brand-100 text-brand-600">
          {i.tipo === "maquina" ? <Cog className="h-4 w-4" /> : i.tipo === "herramienta" ? <Wrench className="h-4 w-4" /> : i.tipo === "instrumento" ? <ClipboardList className="h-4 w-4" /> : <Hammer className="h-4 w-4" />}
        </div>
        <div className="min-w-0">
          <div className="font-medium truncate">{i.nombre}</div>
          <div className="text-xs text-ink-500 truncate">{i.marca} {i.modelo}</div>
        </div>
      </div>
    ),
    categoria: <Badge variant="outline">{i.categoria}</Badge>,
    ubicacion: <span className="text-xs text-ink-600">{i.ubicacion}</span>,
    costo: <span className="font-mono text-xs">{fmtCurrency(i.costo)}</span>,
    estatus: <span className={`chip capitalize ${i.estatus === "operativo" ? "bg-success-50 text-success-700" : i.estatus === "taller" ? "bg-warning-50 text-warning-700" : "bg-ink-100 text-ink-700"}`}>{i.estatus.replace("_", " ")}</span>,
    acciones: (
      <button onClick={() => setOpenItem(i.id)} className="text-xs text-brand-600 hover:underline">Ver detalle</button>
    ),
  }));

  const selected = filtered.find((i) => i.id === openItem) || data.inventario.find(i => i.id === openItem);

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Inventario de equipo y herramienta"
        subtitle={`${data.inventario.length} activos · ${fmtCurrency(totalInversion)} invertido`}
        actions={<button className="btn-primary"><Plus className="h-4 w-4" /> Registrar activo</button>}
      />

      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        <StatCard label="Activos totales" value={data.inventario.length} icon={Cog} tone="brand" format="number" />
        <StatCard label="Operativos" value={operativos} icon={Activity} tone="success" format="number" />
        <StatCard label="En taller/mantenimiento" value={enTaller} icon={Wrench} tone="warning" format="number" />
        <StatCard label="Inversión total" value={totalInversion} icon={Wrench} tone="accent" />
      </div>

      <div className="card p-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-ink-400" />
            <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Buscar por nombre, código, marca..." className="input pl-10" />
          </div>
          <div className="flex flex-wrap gap-2">
            <FilterChip label="Todos" active={tipo === "all"} onClick={() => setTipo("all")} count={data.inventario.length} />
            <FilterChip label="Máquinas" active={tipo === "maquina"} onClick={() => setTipo("maquina")} count={data.inventario.filter(i => i.tipo === "maquina").length} />
            <FilterChip label="Herramientas" active={tipo === "herramienta"} onClick={() => setTipo("herramienta")} count={data.inventario.filter(i => i.tipo === "herramienta").length} />
            <FilterChip label="Instrumentos" active={tipo === "instrumento"} onClick={() => setTipo("instrumento")} count={data.inventario.filter(i => i.tipo === "instrumento").length} />
            <FilterChip label="Consumibles" active={tipo === "consumible"} onClick={() => setTipo("consumible")} count={data.inventario.filter(i => i.tipo === "consumible").length} />
          </div>
        </div>
        <div className="mt-4">
          <DataTable
            empty={<div className="card p-12 text-center text-ink-500">Sin resultados.</div>}
            rows={rows}
            columns={[
              { key: "codigo", label: "Código" },
              { key: "nombre", label: "Activo" },
              { key: "categoria", label: "Categoría" },
              { key: "ubicacion", label: "Ubicación" },
              { key: "costo", label: "Valor", align: "right" },
              { key: "estatus", label: "Estatus" },
              { key: "acciones", label: "", align: "right" },
            ]}
          />
        </div>
      </div>

      <Modal
        open={!!selected}
        onClose={() => setOpenItem(null)}
        title={selected?.nombre ?? ""}
        size="lg"
        footer={
          <>
            <button onClick={() => setOpenItem(null)} className="btn-secondary">Cerrar</button>
            <button className="btn-secondary">Historial</button>
            <button className="btn-primary">Programar mantenimiento</button>
          </>
        }
      >
        {selected && (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-3 text-sm">
              <div><div className="label">Código</div><div className="font-mono">{selected.codigo}</div></div>
              <div><div className="label">Marca / Modelo</div><div>{selected.marca} {selected.modelo}</div></div>
              <div><div className="label">Serie</div><div className="font-mono">{selected.serie ?? "—"}</div></div>
              <div><div className="label">Ubicación</div><div>{selected.ubicacion}</div></div>
              <div><div className="label">Adquisición</div><div>{fmtDate(selected.fechaAdquisicion)}</div></div>
              <div><div className="label">Valor</div><div className="font-semibold">{fmtCurrency(selected.costo)}</div></div>
            </div>
            <div>
              <h4 className="text-sm font-semibold text-ink-900 mb-2">Movimientos recientes</h4>
              <div className="space-y-2">
                {data.movimientos.filter(m => m.inventarioId === selected.id).map((m) => (
                  <div key={m.id} className="flex items-center justify-between rounded-xl border border-ink-100 p-3 text-sm">
                    <div>
                      <div className="font-medium capitalize">{m.tipo} · {m.cantidad} ud</div>
                      <div className="text-xs text-ink-500">{m.notas ?? m.referencia}</div>
                    </div>
                    <div className="text-xs text-ink-500">{relativeTime(m.fecha)}</div>
                  </div>
                ))}
                {data.movimientos.filter(m => m.inventarioId === selected.id).length === 0 && (
                  <div className="text-xs text-ink-500 text-center py-4">Sin movimientos registrados.</div>
                )}
              </div>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
