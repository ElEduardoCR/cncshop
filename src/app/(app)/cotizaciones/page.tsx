"use client";
import { useState, useMemo } from "react";
import { Plus, Search, FileText, Send, Eye, TrendingUp, Calendar, DollarSign } from "lucide-react";
import { db } from "@/lib/data";
import { PageHeader } from "@/components/ui/Common";
import { DataTable, FilterChip } from "@/components/ui/DataTable";
import { Modal } from "@/components/ui/Modal";
import { Badge } from "@/components/ui/Badge";
import { Avatar } from "@/components/ui/Avatar";
import { StatCard } from "@/components/ui/StatCard";
import { toast } from "@/components/ui/Toast";
import { fmtCurrency, fmtDate, statusColor } from "@/lib/utils";
import type { Cotizacion } from "@/lib/types";

export default function CotizacionesPage() {
  const data = db.all;
  const [q, setQ] = useState("");
  const [estatus, setEstatus] = useState<string>("all");
  const [openNew, setOpenNew] = useState(false);
  const [selected, setSelected] = useState<Cotizacion | null>(null);

  const filtered = useMemo(() => {
    return data.cotizaciones.filter((c) => {
      if (estatus !== "all" && c.estatus !== estatus) return false;
      if (q && !(c.folio + " " + (data.clientes.find(x => x.id === c.clienteId)?.nombre ?? "")).toLowerCase().includes(q.toLowerCase())) return false;
      return true;
    });
  }, [q, estatus, data]);

  const totalCot = data.cotizaciones.reduce((a, c) => a + c.total, 0);
  const aprobadas = data.cotizaciones.filter((c) => c.estatus === "aprobada").reduce((a, c) => a + c.total, 0);
  const enviadas = data.cotizaciones.filter((c) => c.estatus === "enviada").length;

  const rows = filtered.map((c) => {
    const cliente = data.clientes.find((x) => x.id === c.clienteId);
    return {
      id: c.id,
      folio: <span className="font-mono text-xs font-semibold text-brand-700">{c.folio}</span>,
      cliente: (
        <div className="flex items-center gap-2 min-w-0">
          <Avatar name={cliente?.nombre ?? ""} size="xs" />
          <span className="truncate">{cliente?.nombre}</span>
        </div>
      ),
      servicio: <Badge variant="outline">{c.servicioTipo}</Badge>,
      fecha: <span className="text-ink-600">{fmtDate(c.fecha)}</span>,
      vigencia: <span className="text-xs text-ink-500">{fmtDate(c.vigencia)}</span>,
      total: <span className="font-semibold">{fmtCurrency(c.total)}</span>,
      estatus: <span className={`chip capitalize ${statusColor(c.estatus)}`}>{c.estatus}</span>,
      acciones: (
        <div className="flex justify-end gap-1">
          <button onClick={() => setSelected(c)} className="rounded-lg p-1.5 hover:bg-brand-50 text-brand-600" title="Ver">
            <Eye className="h-4 w-4" />
          </button>
          <button className="rounded-lg p-1.5 hover:bg-brand-50 text-brand-600" title="Enviar">
            <Send className="h-4 w-4" />
          </button>
        </div>
      ),
    };
  });

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Cotizaciones"
        subtitle={`${data.cotizaciones.length} cotizaciones · Tasa de aprobación: 68%`}
        actions={<button onClick={() => setOpenNew(true)} className="btn-primary"><Plus className="h-4 w-4" /> Nueva cotización</button>}
      />

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <StatCard label="Total cotizado" value={totalCot} icon={DollarSign} tone="brand" />
        <StatCard label="Aprobado" value={aprobadas} icon={TrendingUp} tone="success" />
        <StatCard label="Pendientes" value={enviadas} icon={FileText} tone="warning" format="number" />
      </div>

      <div className="card p-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-ink-400" />
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Buscar por folio o cliente..." className="input pl-10" />
          </div>
          <div className="flex flex-wrap gap-2">
            <FilterChip label="Todas" active={estatus === "all"} onClick={() => setEstatus("all")} count={data.cotizaciones.length} />
            <FilterChip label="Borrador" active={estatus === "borrador"} onClick={() => setEstatus("borrador")} count={data.cotizaciones.filter(c => c.estatus === "borrador").length} />
            <FilterChip label="Enviadas" active={estatus === "enviada"} onClick={() => setEstatus("enviada")} count={data.cotizaciones.filter(c => c.estatus === "enviada").length} />
            <FilterChip label="Aprobadas" active={estatus === "aprobada"} onClick={() => setEstatus("aprobada")} count={data.cotizaciones.filter(c => c.estatus === "aprobada").length} />
            <FilterChip label="Vencidas" active={estatus === "vencida"} onClick={() => setEstatus("vencida")} count={data.cotizaciones.filter(c => c.estatus === "vencida").length} />
          </div>
        </div>
        <div className="mt-4">
          <DataTable
            empty={<div className="card p-12 text-center text-ink-500">Sin cotizaciones.</div>}
            rows={rows}
            columns={[
              { key: "folio", label: "Folio" },
              { key: "cliente", label: "Cliente" },
              { key: "servicio", label: "Servicio" },
              { key: "fecha", label: "Fecha" },
              { key: "vigencia", label: "Vigencia" },
              { key: "total", label: "Total", align: "right" },
              { key: "estatus", label: "Estatus" },
              { key: "acciones", label: "", align: "right" },
            ]}
          />
        </div>
      </div>

      {/* Modal: Detalle de cotización */}
      <Modal
        open={!!selected}
        onClose={() => setSelected(null)}
        title={`Cotización ${selected?.folio ?? ""}`}
        size="lg"
        footer={
          <>
            <button onClick={() => setSelected(null)} className="btn-secondary">Cerrar</button>
            <button className="btn-secondary"><FileText className="h-4 w-4" /> PDF</button>
            <button className="btn-primary" onClick={() => { toast("success", "Cotización enviada"); setSelected(null); }}><Send className="h-4 w-4" /> Enviar al cliente</button>
          </>
        }
      >
        {selected && (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <div className="label">Cliente</div>
                <div className="font-medium">{data.clientes.find(c => c.id === selected.clienteId)?.nombre}</div>
              </div>
              <div>
                <div className="label">Tipo de servicio</div>
                <Badge variant="brand">{selected.servicioTipo}</Badge>
              </div>
              <div>
                <div className="label">Fecha</div>
                <div>{fmtDate(selected.fecha)}</div>
              </div>
              <div>
                <div className="label">Vigencia</div>
                <div>{fmtDate(selected.vigencia)}</div>
              </div>
              <div>
                <div className="label">Estatus</div>
                <span className={`chip capitalize ${statusColor(selected.estatus)}`}>{selected.estatus}</span>
              </div>
              <div>
                <div className="label">Responsable</div>
                <div>{data.users.find(u => u.id === selected.responsableId)?.nombre}</div>
              </div>
            </div>

            <div className="rounded-xl border border-ink-200 overflow-hidden">
              <table className="w-full text-sm">
                <thead className="bg-ink-50/60">
                  <tr>
                    <th className="table-th">Descripción</th>
                    <th className="table-th text-center">Cant.</th>
                    <th className="table-th">Unidad</th>
                    <th className="table-th text-right">P. Unit.</th>
                    <th className="table-th text-right">Subtotal</th>
                  </tr>
                </thead>
                <tbody>
                  {selected.items.map(i => (
                    <tr key={i.id}>
                      <td className="table-td">{i.descripcion}</td>
                      <td className="table-td text-center font-mono">{i.cantidad}</td>
                      <td className="table-td">{i.unidad}</td>
                      <td className="table-td text-right">{fmtCurrency(i.precioUnitario)}</td>
                      <td className="table-td text-right font-semibold">{fmtCurrency(i.subtotal)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="ml-auto max-w-xs space-y-2 text-sm">
              <div className="flex justify-between"><span className="text-ink-500">Subtotal</span><span>{fmtCurrency(selected.subtotal)}</span></div>
              <div className="flex justify-between"><span className="text-ink-500">IVA 16%</span><span>{fmtCurrency(selected.iva)}</span></div>
              <div className="flex justify-between border-t border-ink-200 pt-2 text-base font-bold">
                <span>Total</span><span className="text-brand-700">{fmtCurrency(selected.total)}</span>
              </div>
            </div>

            {selected.notas && (
              <div className="rounded-xl bg-warning-50/60 border border-warning-200 p-3 text-sm">
                <span className="font-semibold text-warning-700">Nota: </span>
                {selected.notas}
              </div>
            )}
          </div>
        )}
      </Modal>

      {/* Modal: Nueva cotización */}
      <Modal
        open={openNew}
        onClose={() => setOpenNew(false)}
        title="Nueva cotización"
        size="lg"
        footer={
          <>
            <button onClick={() => setOpenNew(false)} className="btn-secondary">Cancelar</button>
            <button className="btn-secondary">Guardar borrador</button>
            <button className="btn-primary" onClick={() => { toast("success", "Cotización creada"); setOpenNew(false); }}>Crear cotización</button>
          </>
        }
      >
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="label">Cliente</label>
            <select className="input">
              {data.clientes.map((c) => <option key={c.id} value={c.id}>{c.nombre}</option>)}
            </select>
          </div>
          <div>
            <label className="label">Servicio</label>
            <select className="input">
              {["cnc", "soldadura", "automatizacion", "ingenieria", "construccion"].map((s) => (
                <option key={s} value={s} className="capitalize">{s}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="label">Vigencia</label>
            <input type="date" className="input" defaultValue={new Date(Date.now() + 30 * 86400000).toISOString().split("T")[0]} />
          </div>
          <div>
            <label className="label">Responsable</label>
            <select className="input">
              {data.users.map((u) => <option key={u.id}>{u.nombre}</option>)}
            </select>
          </div>
          <div className="col-span-2">
            <label className="label">Notas</label>
            <textarea rows={3} className="input resize-none" placeholder="Información adicional, condiciones..." />
          </div>
        </div>
        <div className="mt-5">
          <div className="flex items-center justify-between mb-2">
            <h4 className="text-sm font-semibold text-ink-900">Conceptos</h4>
            <button className="btn-ghost text-xs"><Plus className="h-3 w-3" /> Agregar línea</button>
          </div>
          <div className="space-y-2">
            {[
              { d: "Maquinado CNC", c: 50, u: "pza", p: 2900 },
              { d: "Acabado superficial", c: 50, u: "pza", p: 350 },
            ].map((it, i) => (
              <div key={i} className="grid grid-cols-12 gap-2">
                <input className="input col-span-5" placeholder="Descripción" defaultValue={it.d} />
                <input type="number" className="input col-span-2 text-center" defaultValue={it.c} />
                <input className="input col-span-2" defaultValue={it.u} />
                <input type="number" className="input col-span-2 text-right" defaultValue={it.p} />
                <input className="input col-span-1 text-right bg-ink-50" disabled value={(it.c * it.p).toLocaleString()} />
              </div>
            ))}
          </div>
          <div className="mt-3 flex items-center justify-end gap-6 text-sm">
            <span className="text-ink-500">Subtotal</span><span className="font-semibold w-24 text-right">{fmtCurrency(162500)}</span>
          </div>
          <div className="flex items-center justify-end gap-6 text-sm">
            <span className="text-ink-500">IVA 16%</span><span className="font-semibold w-24 text-right">{fmtCurrency(26000)}</span>
          </div>
          <div className="flex items-center justify-end gap-6 text-base font-bold border-t border-ink-200 pt-2 mt-2">
            <span>Total</span><span className="text-brand-700 w-24 text-right">{fmtCurrency(188500)}</span>
          </div>
        </div>
      </Modal>
    </div>
  );
}
