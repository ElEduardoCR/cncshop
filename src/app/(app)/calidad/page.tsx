"use client";
import { useState } from "react";
import { Plus, ClipboardCheck, FileCheck2, FileX2, AlertCircle, CheckCircle2, FileText, Calendar } from "lucide-react";
import { db } from "@/lib/data";
import { PageHeader } from "@/components/ui/Common";
import { DataTable, FilterChip } from "@/components/ui/DataTable";
import { Modal } from "@/components/ui/Modal";
import { Badge } from "@/components/ui/Badge";
import { Avatar } from "@/components/ui/Avatar";
import { StatCard } from "@/components/ui/StatCard";
import { toast } from "@/components/ui/Toast";
import { fmtDate, relativeTime } from "@/lib/utils";

export default function CalidadPage() {
  const data = db.all;
  const [openNew, setOpenNew] = useState(false);
  const resultados = data.calidad;
  const aprobados = resultados.filter(r => r.resultado === "aprobado").length;
  const rechazados = resultados.filter(r => r.resultado === "rechazado").length;
  const condicionales = resultados.filter(r => r.resultado === "condicional").length;
  const tasaAprob = resultados.length > 0 ? (aprobados / resultados.length * 100).toFixed(1) : "—";

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Calidad"
        subtitle={`Inspección, ensayos y certificaciones ISO 9001`}
        actions={<button onClick={() => setOpenNew(true)} className="btn-primary"><Plus className="h-4 w-4" /> Nueva inspección</button>}
      />

      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        <StatCard label="Inspecciones totales" value={resultados.length} icon={ClipboardCheck} tone="brand" format="number" />
        <StatCard label="Tasa de aprobación" value={Number(tasaAprob)} icon={FileCheck2} tone="success" />
        <StatCard label="Condicionales" value={condicionales} icon={AlertCircle} tone="warning" format="number" />
        <StatCard label="Rechazos" value={rechazados} icon={FileX2} tone="danger" format="number" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Lista de inspecciones */}
        <div className="lg:col-span-2 card p-5">
          <h3 className="text-sm font-semibold text-ink-900 mb-3">Registros recientes</h3>
          <div className="space-y-3">
            {resultados.map((r) => {
              const ot = data.ordenes.find(o => o.id === r.ordenId);
              const insp = data.users.find(u => u.id === r.inspectorId);
              const tone = r.resultado === "aprobado" ? "success" : r.resultado === "rechazado" ? "danger" : "warning";
              return (
                <div key={r.id} className="rounded-xl border border-ink-100 p-4 hover:border-brand-300 transition">
                  <div className="flex items-start gap-3">
                    <div className={`rounded-xl p-2 ${
                      r.resultado === "aprobado" ? "bg-success-50 text-success-600" :
                      r.resultado === "rechazado" ? "bg-danger-50 text-danger-600" :
                      "bg-warning-50 text-warning-600"
                    }`}>
                      {r.resultado === "aprobado" ? <CheckCircle2 className="h-5 w-5" /> :
                       r.resultado === "rechazado" ? <FileX2 className="h-5 w-5" /> :
                       <AlertCircle className="h-5 w-5" />}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="font-mono text-xs font-semibold text-brand-700">{ot?.folio ?? "OT"}</span>
                        <Badge variant="outline">{r.tipo}</Badge>
                        <Badge variant={tone as any}>{r.resultado}</Badge>
                      </div>
                      <div className="mt-1 text-sm font-medium text-ink-900">{ot?.descripcion}</div>
                      {r.observaciones && (
                        <div className="mt-1 text-xs text-ink-600">{r.observaciones}</div>
                      )}
                      {r.mediciones && r.mediciones.length > 0 && (
                        <div className="mt-2 flex flex-wrap gap-1.5">
                          {r.mediciones.slice(0, 4).map((m, i) => (
                            <div key={i} className="rounded-md bg-ink-50 px-2 py-1 text-[11px]">
                              <span className="text-ink-500">{m.parametro}:</span>{" "}
                              <span className="font-mono font-medium">{m.obtenido}</span>{" "}
                              <span className="text-ink-400">/ {m.esperado}</span>
                            </div>
                          ))}
                        </div>
                      )}
                      <div className="mt-2 flex items-center gap-2 text-xs text-ink-500">
                        <Calendar className="h-3 w-3" />
                        {fmtDate(r.fecha)} · Inspector: {insp?.nombre}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Certificaciones y normatividad */}
        <div className="space-y-4">
          <div className="card p-5">
            <h3 className="text-sm font-semibold text-ink-900 mb-3">Certificaciones</h3>
            <div className="space-y-2">
              {[
                { n: "ISO 9001:2015", v: "Vigente", e: "30 Sep 2026", ok: true },
                { n: "AWS D1.1 — Soldadura", v: "Vigente", e: "12 Feb 2027", ok: true },
                { n: "ASME Y14.5 — Tolerancias", v: "Por vencer", e: "8 Jul 2025", ok: false },
              ].map((c) => (
                <div key={c.n} className="rounded-xl border border-ink-100 p-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">{c.n}</span>
                    {c.ok ? <Badge variant="success">{c.v}</Badge> : <Badge variant="warning">{c.v}</Badge>}
                  </div>
                  <div className="mt-1.5 text-xs text-ink-500">Vence: {c.e}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="card p-5">
            <h3 className="text-sm font-semibold text-ink-900 mb-3">Indicadores del mes</h3>
            <div className="space-y-3">
              {[
                { k: "Defectos / 1000 pzas", v: "3.2", t: "success" },
                { k: "Retrabajos", v: "2", t: "warning" },
                { k: "Reclamos de cliente", v: "0", t: "success" },
                { k: "Pzas inspeccionadas", v: "1284", t: "brand" },
              ].map((k) => (
                <div key={k.k} className="flex items-center justify-between">
                  <span className="text-sm text-ink-600">{k.k}</span>
                  <span className={`text-base font-bold ${
                    k.t === "success" ? "text-success-600" : k.t === "warning" ? "text-warning-600" : "text-brand-600"
                  }`}>{k.v}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <Modal
        open={openNew}
        onClose={() => setOpenNew(false)}
        title="Nueva inspección"
        size="lg"
        footer={
          <>
            <button onClick={() => setOpenNew(false)} className="btn-secondary">Cancelar</button>
            <button className="btn-primary" onClick={() => { toast("success", "Inspección registrada"); setOpenNew(false); }}>Registrar inspección</button>
          </>
        }
      >
        <div className="grid grid-cols-2 gap-3">
          <div className="col-span-2">
            <label className="label">Orden de trabajo</label>
            <select className="input">
              {data.ordenes.filter(o => o.estatus === "en_proceso" || o.estatus === "completada").map((o) => (
                <option key={o.id}>{o.folio} — {o.descripcion}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="label">Tipo de inspección</label>
            <select className="input">{["dimensional", "visual", "funcional", "material", "soldadura"].map(t => <option key={t} className="capitalize">{t}</option>)}</select>
          </div>
          <div>
            <label className="label">Resultado</label>
            <select className="input">{["aprobado", "rechazado", "condicional"].map(t => <option key={t} className="capitalize">{t}</option>)}</select>
          </div>
          <div>
            <label className="label">Inspector</label>
            <select className="input">{data.users.map(u => <option key={u.id}>{u.nombre}</option>)}</select>
          </div>
          <div>
            <label className="label">Fecha</label>
            <input type="date" className="input" defaultValue={new Date().toISOString().split("T")[0]} />
          </div>
          <div className="col-span-2">
            <label className="label">Observaciones</label>
            <textarea rows={3} className="input resize-none" />
          </div>
        </div>
      </Modal>
    </div>
  );
}

