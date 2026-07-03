"use client";
import { useState, useMemo } from "react";
import { Plus, Search, Phone, Mail, MapPin, Truck, Boxes, Tag } from "lucide-react";
import { db } from "@/lib/data";
import { PageHeader } from "@/components/ui/Common";
import { DataTable, FilterChip } from "@/components/ui/DataTable";
import { Modal } from "@/components/ui/Modal";
import { Badge } from "@/components/ui/Badge";
import { toast } from "@/components/ui/Toast";
import { fmtCurrency, fmtDate } from "@/lib/utils";

export default function ProveedoresPage() {
  const data = db.all;
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("all");
  const [openNew, setOpenNew] = useState(false);
  const [form, setForm] = useState({ nombre: "", empresa: "", email: "", telefono: "", categoria: "materiales", direccion: "" });

  const filtered = useMemo(() => {
    return data.proveedores.filter((p) => {
      if (cat !== "all" && p.categoria !== cat) return false;
      if (q && !(p.nombre + " " + p.empresa).toLowerCase().includes(q.toLowerCase())) return false;
      return true;
    });
  }, [q, cat, data.proveedores]);

  const rows = filtered.map((p) => {
    const compras = data.compras.filter((c) => c.proveedorId === p.id);
    const total = compras.reduce((a, c) => a + c.total, 0);
    return {
      id: p.id,
      proveedor: (
        <div>
          <div className="font-medium text-ink-900">{p.empresa}</div>
          <div className="text-xs text-ink-500">{p.nombre}</div>
        </div>
      ),
      categoria: <Badge variant="brand">{p.categoria}</Badge>,
      contacto: (
        <div className="text-xs space-y-0.5">
          <div className="flex items-center gap-1.5"><Mail className="h-3 w-3 text-ink-400" />{p.email}</div>
          <div className="flex items-center gap-1.5 text-ink-500"><Phone className="h-3 w-3 text-ink-400" />{p.telefono}</div>
        </div>
      ),
      direccion: (
        <div className="flex items-center gap-1 text-xs text-ink-600">
          <MapPin className="h-3 w-3 text-ink-400" />{p.direccion}
        </div>
      ),
      ordenes: <span className="font-mono text-xs">{compras.length}</span>,
      total: <span className="font-semibold">{fmtCurrency(total)}</span>,
    };
  });

  const cats = Array.from(new Set(data.proveedores.map(p => p.categoria)));

  const submitNew = () => {
    if (!form.nombre || !form.email) {
      toast("error", "Faltan datos requeridos");
      return;
    }
    db.all.proveedores.push({
      id: `p${Date.now()}`,
      ...form,
      categoria: form.categoria as any,
      creadoEn: new Date().toISOString(),
    });
    db.commit();
    toast("success", "Proveedor registrado.");
    setOpenNew(false);
    setForm({ nombre: "", empresa: "", email: "", telefono: "", categoria: "materiales", direccion: "" });
    setTimeout(() => window.location.reload(), 300);
  };

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Proveedores"
        subtitle={`${data.proveedores.length} proveedores registrados`}
        actions={<button onClick={() => setOpenNew(true)} className="btn-primary"><Plus className="h-4 w-4" /> Nuevo proveedor</button>}
      />

      <div className="card p-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-ink-400" />
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Buscar proveedor..." className="input pl-10" />
          </div>
          <div className="flex flex-wrap gap-2">
            <FilterChip label="Todos" active={cat === "all"} onClick={() => setCat("all")} count={data.proveedores.length} />
            {cats.map((c) => (
              <FilterChip key={c} label={c} active={cat === c} onClick={() => setCat(c)} count={data.proveedores.filter(p => p.categoria === c).length} />
            ))}
          </div>
        </div>
        <div className="mt-4">
          <DataTable
            empty={<div className="card p-12 text-center text-ink-500">No se encontraron proveedores.</div>}
            rows={rows}
            columns={[
              { key: "proveedor", label: "Proveedor" },
              { key: "categoria", label: "Categoría" },
              { key: "contacto", label: "Contacto" },
              { key: "direccion", label: "Ubicación" },
              { key: "ordenes", label: "Órdenes", align: "center" },
              { key: "total", label: "Total comprado", align: "right" },
            ]}
          />
        </div>
      </div>

      <Modal
        open={openNew}
        onClose={() => setOpenNew(false)}
        title="Nuevo proveedor"
        footer={
          <>
            <button onClick={() => setOpenNew(false)} className="btn-secondary">Cancelar</button>
            <button onClick={submitNew} className="btn-primary">Crear proveedor</button>
          </>
        }
      >
        <div className="grid grid-cols-2 gap-3">
          {[
            { k: "nombre", l: "Contacto principal" },
            { k: "empresa", l: "Empresa" },
            { k: "email", l: "Email", type: "email" },
            { k: "telefono", l: "Teléfono" },
            { k: "direccion", l: "Dirección" },
          ].map((f, i) => (
            <div key={f.k} className={i === 4 ? "col-span-2" : ""}>
              <label className="label">{f.l}</label>
              <input type={f.type ?? "text"} value={(form as any)[f.k]} onChange={(e) => setForm({ ...form, [f.k]: e.target.value })} className="input" />
            </div>
          ))}
          <div className="col-span-2">
            <label className="label">Categoría</label>
            <select value={form.categoria} onChange={(e) => setForm({ ...form, categoria: e.target.value })} className="input">
              {["materiales", "herramientas", "refacciones", "servicios", "consumibles", "equipo"].map(c => (
                <option key={c} value={c} className="capitalize">{c}</option>
              ))}
            </select>
          </div>
        </div>
      </Modal>
    </div>
  );
}
