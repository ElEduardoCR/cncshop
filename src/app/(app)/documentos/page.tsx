"use client";
import { useState } from "react";
import { Plus, FileText, FileSignature, FileCheck2, FileCog, Upload, Search, FileBox } from "lucide-react";
import { db } from "@/lib/data";
import { PageHeader } from "@/components/ui/Common";
import { DataTable, FilterChip } from "@/components/ui/DataTable";
import { StatCard } from "@/components/ui/StatCard";
import { Badge } from "@/components/ui/Badge";
import { Modal } from "@/components/ui/Modal";
import { toast } from "@/components/ui/Toast";
import { fmtDate, relativeTime } from "@/lib/utils";

const tipoIcon = {
  plano: FileCog,
  contrato: FileSignature,
  iso: FileCheck2,
  manual: FileText,
  certificado: FileCheck2,
  reporte: FileText,
  otro: FileBox,
};

export default function DocumentosPage() {
  const data = db.all;
  const [tipo, setTipo] = useState("all");
  const [q, setQ] = useState("");
  const [openUpload, setOpenUpload] = useState(false);

  const filtered = data.documentos.filter((d) => {
    if (tipo !== "all" && d.tipo !== tipo) return false;
    if (q && !d.nombre.toLowerCase().includes(q.toLowerCase())) return false;
    return true;
  });

  const totalSize = data.documentos.reduce((a, d) => a + d.tamaño, 0);
  const totalSizeMB = (totalSize / 1_048_576).toFixed(1);

  const rows = filtered.map((d) => {
    const Icon = tipoIcon[d.tipo] ?? FileText;
    const uploader = data.users.find(u => u.id === d.subidoPor);
    return {
      id: d.id,
      doc: (
        <div className="flex items-center gap-3 min-w-0">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-brand-50 to-brand-100 text-brand-600">
            <Icon className="h-4 w-4" />
          </div>
          <div className="min-w-0">
            <div className="font-medium truncate">{d.nombre}</div>
            <div className="text-xs text-ink-500">{d.url}</div>
          </div>
        </div>
      ),
      tipo: <Badge variant="brand">{d.tipo}</Badge>,
      modulo: <Badge variant="outline">{d.modulo}</Badge>,
      tamaño: <span className="font-mono text-xs">{(d.tamaño / 1024).toFixed(0)} KB</span>,
      subido: <span className="text-xs text-ink-600">{relativeTime(d.fecha)}</span>,
      autor: uploader?.nombre ?? "—",
      acciones: (
        <button className="rounded-lg p-1.5 text-brand-600 hover:bg-brand-50 text-xs">Descargar</button>
      ),
    };
  });

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Documentos"
        subtitle={`${data.documentos.length} archivos · ${totalSizeMB} MB usados`}
        actions={<button onClick={() => setOpenUpload(true)} className="btn-primary"><Upload className="h-4 w-4" /> Subir documento</button>}
      />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {[
          { t: "plano", label: "Planos", icon: FileCog, c: "brand" },
          { t: "contrato", label: "Contratos", icon: FileSignature, c: "accent" },
          { t: "certificado", label: "Certificados", icon: FileCheck2, c: "success" },
          { t: "manual", label: "Manuales/WPS", icon: FileText, c: "warning" },
        ].map((c) => {
          const count = data.documentos.filter(d => d.tipo === c.t).length;
          const Icon = c.icon;
          return (
            <button
              key={c.t}
              onClick={() => setTipo(tipo === c.t ? "all" : c.t)}
              className={`card p-4 text-left hover:shadow-lg transition ${tipo === c.t ? "ring-2 ring-brand-400" : ""}`}
            >
              <div className={`rounded-xl p-2 mb-3 inline-flex ${
                c.c === "brand" ? "bg-brand-50 text-brand-600" :
                c.c === "accent" ? "bg-accent-50 text-accent-500" :
                c.c === "success" ? "bg-success-50 text-success-600" :
                "bg-warning-50 text-warning-600"
              }`}>
                <Icon className="h-5 w-5" />
              </div>
              <div className="text-3xl font-bold">{count}</div>
              <div className="text-xs text-ink-500">{c.label}</div>
            </button>
          );
        })}
      </div>

      <div className="card p-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-ink-400" />
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Buscar documento..." className="input pl-10" />
          </div>
          <div className="flex flex-wrap gap-2">
            <FilterChip label="Todos" active={tipo === "all"} onClick={() => setTipo("all")} count={data.documentos.length} />
            {Object.keys(tipoIcon).map((t) => (
              <FilterChip key={t} label={t} active={tipo === t} onClick={() => setTipo(t)} count={data.documentos.filter(d => d.tipo === t).length} />
            ))}
          </div>
        </div>
        <div className="mt-4">
          <DataTable
            empty={<div className="card p-12 text-center text-ink-500">Sin documentos.</div>}
            rows={rows}
            columns={[
              { key: "doc", label: "Documento" },
              { key: "tipo", label: "Tipo" },
              { key: "modulo", label: "Módulo" },
              { key: "tamaño", label: "Tamaño", align: "right" },
              { key: "subido", label: "Subido" },
              { key: "autor", label: "Autor" },
              { key: "acciones", label: "", align: "right" },
            ]}
          />
        </div>
      </div>

      <Modal
        open={openUpload}
        onClose={() => setOpenUpload(false)}
        title="Subir documento"
        footer={
          <>
            <button onClick={() => setOpenUpload(false)} className="btn-secondary">Cancelar</button>
            <button className="btn-primary" onClick={() => { toast("success", "Documento subido"); setOpenUpload(false); }}>Subir</button>
          </>
        }
      >
        <div className="rounded-2xl border-2 border-dashed border-brand-200 bg-brand-50/30 p-10 text-center">
          <Upload className="h-10 w-10 text-brand-400 mx-auto mb-3" />
          <div className="text-sm font-medium text-ink-800">Arrastra y suelta archivos</div>
          <div className="text-xs text-ink-500">o haz clic para seleccionar</div>
          <input type="file" className="hidden" />
        </div>
        <div className="grid grid-cols-2 gap-3 mt-4">
          <div>
            <label className="label">Tipo</label>
            <select className="input">{Object.keys(tipoIcon).map(t => <option key={t}>{t}</option>)}</select>
          </div>
          <div>
            <label className="label">Módulo</label>
            <select className="input">
              <option>ventas</option><option>compras</option><option>produccion</option>
              <option>calidad</option><option>clientes</option><option>empleados</option>
            </select>
          </div>
        </div>
      </Modal>
    </div>
  );
}
