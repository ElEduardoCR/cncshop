"use client";
import { useState } from "react";
import { Plus, Factory, Cog, ChevronRight, User as UserIcon, Calendar, AlertCircle, ChevronDown, Boxes } from "lucide-react";
import { db } from "@/lib/data";
import { PageHeader } from "@/components/ui/Common";
import { DataTable, FilterChip } from "@/components/ui/DataTable";
import { Modal } from "@/components/ui/Modal";
import { Avatar } from "@/components/ui/Avatar";
import { Badge } from "@/components/ui/Badge";
import { toast } from "@/components/ui/Toast";
import { fmtDate, statusColor } from "@/lib/utils";

const serviciosIcons = {
  cnc: "🛠️", soldadura: "🔥", automatizacion: "⚙️", ingenieria: "📐", construccion: "🏗️",
};

export default function ProduccionPage() {
  const data = db.all;
  const [estatus, setEstatus] = useState("all");
  const [openNew, setOpenNew] = useState(false);
  const [openOt, setOpenOt] = useState<string | null>(null);

  const filtered = data.ordenes.filter((o) => estatus === "all" || o.estatus === estatus);

  const selectOt = filtered.find((o) => o.id === openOt);

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Producción"
        subtitle={`${data.ordenes.length} órdenes de trabajo · ${data.ordenes.filter(o => o.estatus === "en_proceso").length} en proceso`}
        actions={<button onClick={() => setOpenNew(true)} className="btn-primary"><Plus className="h-4 w-4" /> Nueva OT</button>}
      />

      <div className="grid grid-cols-2 lg:grid-cols-5 gap-3">
        {["pendiente", "en_proceso", "pausada", "completada", "cancelada"].map((e) => {
          const items = data.ordenes.filter(o => o.estatus === e);
          return (
            <button
              key={e}
              onClick={() => setEstatus(estatus === e ? "all" : e)}
              className={`card p-4 text-left transition hover:border-brand-300 ${estatus === e ? "ring-2 ring-brand-400" : ""}`}
            >
              <div className="flex items-center gap-2">
                <span className={`chip capitalize ${statusColor(e)}`}>{e.replace("_", " ")}</span>
              </div>
              <div className="mt-3 text-3xl font-bold">{items.length}</div>
              <div className="text-xs text-ink-500 mt-1">OTs</div>
              <div className="mt-2 h-1 w-full bg-ink-100 rounded-full overflow-hidden">
                <div className="h-full bg-brand-500" style={{ width: `${items.length > 0 ? (items.reduce((a, x) => a + x.progreso, 0) / items.length) : 0}%` }} />
              </div>
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2 space-y-3">
          {filtered.length === 0 && (
            <div className="card p-12 text-center text-ink-500">Sin órdenes en este estatus.</div>
          )}
          {filtered.map((ot) => {
            const responsable = data.users.find(u => u.id === ot.responsableId);
            const operarios = ot.operariosAsignados.map(id => data.users.find(u => u.id === id)).filter(Boolean);
            const venta = data.ventas.find(v => v.id === ot.ventaId);
            const cliente = venta ? data.clientes.find(c => c.id === venta.clienteId) : null;
            return (
              <div key={ot.id} className="card p-5 hover:shadow-lg transition cursor-pointer" onClick={() => setOpenOt(ot.id)}>
                <div className="flex items-start gap-3">
                  <div className="text-3xl">{serviciosIcons[ot.servicioTipo]}</div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="font-mono text-xs font-semibold text-brand-700">{ot.folio}</span>
                      <Badge variant="outline">{ot.servicioTipo}</Badge>
                      <span className={`chip capitalize ${statusColor(ot.estatus)}`}>{ot.estatus.replace("_", " ")}</span>
                      {ot.prioridad === "alta" && <Badge variant="warning">Alta prioridad</Badge>}
                      {ot.prioridad === "urgente" && <Badge variant="danger">Urgente</Badge>}
                    </div>
                    <h3 className="mt-1.5 text-base font-semibold text-ink-900">{ot.descripcion}</h3>
                    {cliente && (
                      <div className="mt-1 text-xs text-ink-500 flex items-center gap-1.5">
                        Cliente: <span className="font-medium text-ink-700">{cliente.nombre}</span>
                      </div>
                    )}
                    <div className="mt-3 flex items-center gap-2 text-xs text-ink-500">
                      <Calendar className="h-3 w-3" />
                      {fmtDate(ot.fechaInicio)} → {fmtDate(ot.fechaEstimada)}
                    </div>
                  </div>
                  <ChevronDown className="h-4 w-4 text-ink-400 -rotate-90" />
                </div>

                <div className="mt-4">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-ink-500">Progreso</span>
                    <span className="font-semibold text-ink-800">{ot.progreso}%</span>
                  </div>
                  <div className="mt-1.5 h-2 w-full rounded-full bg-ink-100 overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all ${
                        ot.progreso >= 90 ? "bg-gradient-to-r from-success-400 to-success-600" :
                        ot.progreso >= 50 ? "bg-gradient-to-r from-brand-400 to-brand-600" :
                        "bg-gradient-to-r from-warning-400 to-warning-600"
                      }`}
                      style={{ width: `${ot.progreso}%` }}
                    />
                  </div>
                </div>

                <div className="mt-4 flex items-center justify-between">
                  <div className="flex -space-x-2">
                    {operarios.map((u) => u && <Avatar key={u.id} name={u.nombre} size="sm" className="ring-2 ring-white" />)}
                  </div>
                  <div className="text-xs text-ink-500 flex items-center gap-1.5">
                    <UserIcon className="h-3 w-3" />
                    {responsable?.nombre?.split(" ")[0]}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="space-y-4">
          <div className="card p-5">
            <h3 className="text-sm font-semibold text-ink-900 mb-3">Capacidad por área</h3>
            <div className="space-y-3">
              {[
                { area: "CNC — Torno", usado: 80, cap: 100 },
                { area: "CNC — Fresadora", usado: 60, cap: 100 },
                { area: "Soldadura", usado: 45, cap: 100 },
                { area: "Construcción", usado: 90, cap: 100 },
              ].map(a => (
                <div key={a.area}>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-ink-700">{a.area}</span>
                    <span className="font-semibold">{a.usado}%</span>
                  </div>
                  <div className="h-2 rounded-full bg-ink-100 overflow-hidden">
                    <div className={`h-full ${a.usado > 85 ? "bg-gradient-to-r from-warning-400 to-warning-600" : "bg-gradient-to-r from-brand-400 to-brand-600"}`} style={{ width: `${a.usado}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="card p-5">
            <h3 className="text-sm font-semibold text-ink-900 mb-3">Próximas entregas</h3>
            <div className="space-y-2">
              {data.entregas.slice(0, 3).map((e) => (
                <div key={e.id} className="rounded-xl border border-ink-100 p-3">
                  <div className="flex items-center justify-between">
                    <div className="font-mono text-xs text-brand-700">{e.folio}</div>
                    <span className={`chip ${statusColor(e.estatus)} capitalize`}>{e.estatus.replace("_", " ")}</span>
                  </div>
                  <div className="mt-1.5 text-sm font-medium">{fmtDate(e.fecha)} · {e.hora}</div>
                  <div className="text-xs text-ink-500">{data.clientes.find(c => c.id === e.clienteId)?.nombre}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Modal: Detalle OT */}
      <Modal
        open={!!selectOt}
        onClose={() => setOpenOt(null)}
        title={selectOt ? `Orden de Trabajo ${selectOt.folio}` : ""}
        size="lg"
        footer={
          <>
            <button onClick={() => setOpenOt(null)} className="btn-secondary">Cerrar</button>
            <button className="btn-secondary">Imprimir</button>
            <button className="btn-primary">Actualizar avance</button>
          </>
        }
      >
        {selectOt && (
          <div className="space-y-4">
            <div className="rounded-2xl bg-gradient-to-br from-brand-50/60 to-brand-100/40 p-5 border border-brand-100">
              <div className="flex items-center gap-3">
                <div className="text-4xl">{serviciosIcons[selectOt.servicioTipo]}</div>
                <div>
                  <div className="text-sm text-brand-700 font-medium">{selectOt.servicioTipo}</div>
                  <h3 className="text-lg font-semibold">{selectOt.descripcion}</h3>
                </div>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-3">
              <Stat label="Estatus" value={<span className={`chip capitalize ${statusColor(selectOt.estatus)}`}>{selectOt.estatus.replace("_", " ")}</span>} />
              <Stat label="Prioridad" value={<Badge variant={selectOt.prioridad === "urgente" ? "danger" : "warning"}>{selectOt.prioridad}</Badge>} />
              <Stat label="Progreso" value={<span className="text-lg font-bold text-brand-700">{selectOt.progreso}%</span>} />
              <Stat label="Inicio" value={fmtDate(selectOt.fechaInicio)} />
              <Stat label="Estimada" value={fmtDate(selectOt.fechaEstimada)} />
              <Stat label="Responsable" value={data.users.find(u => u.id === selectOt.responsableId)?.nombre ?? "—"} />
            </div>
            <div>
              <h4 className="text-sm font-semibold text-ink-900 mb-2">Operarios asignados</h4>
              <div className="flex items-center gap-2">
                {selectOt.operariosAsignados.map(id => {
                  const u = data.users.find(x => x.id === id);
                  return u ? (
                    <div key={id} className="flex items-center gap-2 rounded-xl border border-ink-200 bg-white px-3 py-1.5">
                      <Avatar name={u.nombre} size="sm" />
                      <div>
                        <div className="text-sm font-medium">{u.nombre}</div>
                        <div className="text-xs text-brand-600 capitalize">{u.rol}</div>
                      </div>
                    </div>
                  ) : null;
                })}
              </div>
            </div>
            {selectOt.notas && (
              <div className="rounded-xl bg-warning-50/60 border border-warning-200 p-3 text-sm">
                <span className="font-semibold text-warning-700">Notas: </span>{selectOt.notas}
              </div>
            )}
          </div>
        )}
      </Modal>

      {/* Modal: Nueva OT */}
      <Modal
        open={openNew}
        onClose={() => setOpenNew(false)}
        title="Nueva orden de trabajo"
        size="lg"
        footer={
          <>
            <button onClick={() => setOpenNew(false)} className="btn-secondary">Cancelar</button>
            <button className="btn-primary" onClick={() => { toast("success", "OT creada"); setOpenNew(false); }}>Crear OT</button>
          </>
        }
      >
        <div className="grid grid-cols-2 gap-3">
          <div className="col-span-2">
            <label className="label">Venta vinculada</label>
            <select className="input">{data.ventas.map((v) => <option key={v.id}>{v.folio} — {data.clientes.find(c => c.id === v.clienteId)?.nombre}</option>)}</select>
          </div>
          <div>
            <label className="label">Servicio</label>
            <select className="input">{["cnc", "soldadura", "automatizacion", "ingenieria", "construccion"].map(s => <option key={s} className="capitalize">{s}</option>)}</select>
          </div>
          <div>
            <label className="label">Prioridad</label>
            <select className="input">{["baja", "media", "alta", "urgente"].map(p => <option key={p} className="capitalize">{p}</option>)}</select>
          </div>
          <div className="col-span-2">
            <label className="label">Descripción</label>
            <textarea rows={2} className="input resize-none" placeholder="¿Qué hay que fabricar?"></textarea>
          </div>
          <div>
            <label className="label">Fecha inicio</label>
            <input type="date" className="input" defaultValue={new Date().toISOString().split("T")[0]} />
          </div>
          <div>
            <label className="label">Fecha estimada</label>
            <input type="date" className="input" defaultValue={new Date(Date.now() + 14 * 86400000).toISOString().split("T")[0]} />
          </div>
          <div>
            <label className="label">Responsable</label>
            <select className="input">{data.users.map((u) => <option key={u.id}>{u.nombre}</option>)}</select>
          </div>
          <div>
            <label className="label">Operarios</label>
            <select multiple className="input min-h-24">
              {data.users.filter(u => u.rol === "operador").map((u) => <option key={u.id}>{u.nombre}</option>)}
            </select>
          </div>
        </div>
      </Modal>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div className="rounded-xl border border-ink-200 bg-ink-50/40 p-3">
      <div className="text-[11px] uppercase tracking-wide text-ink-500">{label}</div>
      <div className="mt-1 text-sm font-medium text-ink-900">{value}</div>
    </div>
  );
}
