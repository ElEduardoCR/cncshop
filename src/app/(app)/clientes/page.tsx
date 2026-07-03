"use client";
import { useState, useMemo } from "react";
import { Search, Plus, Mail, Phone, MapPin, Building2, FileText, ShoppingCart } from "lucide-react";
import { db } from "@/lib/data";
import { PageHeader } from "@/components/ui/Common";
import { Avatar } from "@/components/ui/Avatar";
import { DataTable, FilterChip } from "@/components/ui/DataTable";
import { Modal } from "@/components/ui/Modal";
import { Badge } from "@/components/ui/Badge";
import { toast } from "@/components/ui/Toast";
import { fmtDate, relativeTime, fmtCurrency } from "@/lib/utils";

export default function ClientesPage() {
  const data = db.all;
  const [q, setQ] = useState("");
  const [tipo, setTipo] = useState<string>("all");
  const [openNew, setOpenNew] = useState(false);
  const [selected, setSelected] = useState<typeof data.clientes[number] | null>(null);
  const [form, setForm] = useState({
    nombre: "", empresa: "", email: "", telefono: "",
    direccion: "", ciudad: "", estado: "Chihuahua",
    tipo: "industrial" as "industrial" | "comercial" | "gobierno" | "particular",
  });

  const filtered = useMemo(() => {
    return data.clientes.filter((c) => {
      if (tipo !== "all" && c.tipo !== tipo) return false;
      if (q && !(c.nombre + " " + (c.empresa ?? "") + " " + c.email).toLowerCase().includes(q.toLowerCase())) return false;
      return true;
    });
  }, [q, tipo, data.clientes]);

  const rows = filtered.map((c) => {
    const cotCount = data.cotizaciones.filter((x) => x.clienteId === c.id).length;
    const ventaTotal = data.ventas.filter((v) => v.clienteId === c.id).reduce((a, v) => a + v.total, 0);
    return {
      id: c.id,
      cliente: (
        <div className="flex items-center gap-3 min-w-0">
          <Avatar name={c.nombre} size="sm" />
          <div className="min-w-0">
            <div className="font-medium text-ink-900 truncate">{c.nombre}</div>
            <div className="text-xs text-ink-500 truncate">{c.empresa}</div>
          </div>
        </div>
      ),
      contacto: (
        <div className="text-xs">
          <div className="flex items-center gap-1.5 text-ink-700"><Mail className="h-3 w-3 text-ink-400" />{c.email}</div>
          <div className="flex items-center gap-1.5 text-ink-500 mt-0.5"><Phone className="h-3 w-3 text-ink-400" />{c.telefono}</div>
        </div>
      ),
      tipo: <Badge variant="brand">{c.tipo}</Badge>,
      ubicacion: (
        <div className="text-xs">
          <div className="text-ink-700">{c.ciudad}</div>
          <div className="text-ink-500">{c.estado}</div>
        </div>
      ),
      cotizaciones: <span className="font-mono text-xs">{cotCount}</span>,
      ventas: <span className="font-semibold">{fmtCurrency(ventaTotal)}</span>,
      acciones: (
        <div className="flex items-center gap-1.5 justify-end">
          <button
            onClick={() => setSelected(c)}
            className="rounded-lg p-1.5 text-ink-500 hover:bg-brand-50 hover:text-brand-700"
            title="Ver"
          >
            <FileText className="h-4 w-4" />
          </button>
          <button className="rounded-lg p-1.5 text-ink-500 hover:bg-brand-50 hover:text-brand-700" title="Nueva cotización">
            <Plus className="h-4 w-4" />
          </button>
        </div>
      ),
    };
  });

  const submitNew = () => {
    if (!form.nombre || !form.email) {
      toast("error", "Faltan datos requeridos");
      return;
    }
    db.all.clientes.push({
      id: `c${Date.now()}`,
      ...form,
      creadoEn: new Date().toISOString(),
    });
    db.commit();
    toast("success", `Cliente "${form.nombre}" creado.`);
    setOpenNew(false);
    setForm({ nombre: "", empresa: "", email: "", telefono: "", direccion: "", ciudad: "", estado: "Chihuahua", tipo: "industrial" });
    setTimeout(() => window.location.reload(), 300);
  };

  const clientesCot = data.clientes.length;
  const newCotizaciones = data.cotizaciones.length;

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Clientes"
        subtitle={`${clientesCot} clientes registrados · ${newCotizaciones} cotizaciones activas`}
        actions={
          <button onClick={() => setOpenNew(true)} className="btn-primary"><Plus className="h-4 w-4" /> Nuevo cliente</button>
        }
      />

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="card p-5">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-brand-50 text-brand-600 p-2.5"><Building2 className="h-5 w-5" /></div>
            <div>
              <div className="text-xs uppercase text-ink-500 font-medium">Total clientes</div>
              <div className="text-2xl font-semibold">{data.clientes.length}</div>
            </div>
          </div>
        </div>
        <div className="card p-5">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-success-50 text-success-600 p-2.5"><FileText className="h-5 w-5" /></div>
            <div>
              <div className="text-xs uppercase text-ink-500 font-medium">Cotizaciones</div>
              <div className="text-2xl font-semibold">{data.cotizaciones.length}</div>
            </div>
          </div>
        </div>
        <div className="card p-5">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-accent-50 text-accent-500 p-2.5"><ShoppingCart className="h-5 w-5" /></div>
            <div>
              <div className="text-xs uppercase text-ink-500 font-medium">Ventas totales</div>
              <div className="text-2xl font-semibold">{data.ventas.length}</div>
            </div>
          </div>
        </div>
      </div>

      <div className="card p-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-ink-400" />
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Buscar clientes..."
              className="input pl-10"
            />
          </div>
          <div className="flex flex-wrap gap-2">
            <FilterChip label="Todos" active={tipo === "all"} onClick={() => setTipo("all")} count={data.clientes.length} />
            <FilterChip label="Industrial" active={tipo === "industrial"} onClick={() => setTipo("industrial")} count={data.clientes.filter(c => c.tipo === "industrial").length} />
            <FilterChip label="Comercial" active={tipo === "comercial"} onClick={() => setTipo("comercial")} count={data.clientes.filter(c => c.tipo === "comercial").length} />
            <FilterChip label="Gobierno" active={tipo === "gobierno"} onClick={() => setTipo("gobierno")} count={data.clientes.filter(c => c.tipo === "gobierno").length} />
          </div>
        </div>

        <div className="mt-4">
          <DataTable
            empty={<div className="card p-12 text-center text-ink-500">No se encontraron clientes.</div>}
            rows={rows}
            columns={[
              { key: "cliente", label: "Cliente" },
              { key: "contacto", label: "Contacto" },
              { key: "tipo", label: "Tipo" },
              { key: "ubicacion", label: "Ubicación" },
              { key: "cotizaciones", label: "Cots.", align: "center" },
              { key: "ventas", label: "Total ventas", align: "right" },
              { key: "acciones", label: "", align: "right" },
            ]}
          />
        </div>
      </div>

      {/* Modal: Detalle de cliente */}
      <Modal open={!!selected} onClose={() => setSelected(null)} title={selected?.nombre ?? ""} size="lg"
        footer={
          <>
            <button onClick={() => setSelected(null)} className="btn-secondary">Cerrar</button>
            <button className="btn-primary"><Plus className="h-4 w-4" /> Nueva cotización</button>
          </>
        }
      >
        {selected && (
          <div className="space-y-5">
            <div className="flex items-center gap-4 rounded-2xl bg-brand-50/60 p-4">
              <Avatar name={selected.nombre} size="xl" />
              <div className="flex-1">
                <div className="text-lg font-semibold text-ink-900">{selected.nombre}</div>
                <div className="text-sm text-ink-600">{selected.empresa}</div>
                <div className="mt-1.5 flex gap-2">
                  <Badge variant="brand">{selected.tipo}</Badge>
                  <Badge variant="outline">{selected.ciudad}, {selected.estado}</Badge>
                </div>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3 text-sm">
              <div>
                <div className="label">Email</div>
                <div className="text-ink-800">{selected.email}</div>
              </div>
              <div>
                <div className="label">Teléfono</div>
                <div className="text-ink-800">{selected.telefono}</div>
              </div>
              <div className="col-span-2">
                <div className="label">Dirección</div>
                <div className="text-ink-800">{selected.direccion}</div>
              </div>
              {selected.rfc && (
                <div className="col-span-2">
                  <div className="label">RFC</div>
                  <div className="font-mono text-ink-800">{selected.rfc}</div>
                </div>
              )}
            </div>
            <div>
              <h4 className="text-sm font-semibold text-ink-900 mb-2">Cotizaciones recientes</h4>
              <div className="space-y-2">
                {data.cotizaciones.filter(q => q.clienteId === selected.id).slice(0, 4).map(q => (
                  <div key={q.id} className="flex items-center justify-between rounded-xl border border-ink-100 p-3">
                    <div>
                      <div className="font-mono text-xs text-brand-700">{q.folio}</div>
                      <div className="text-sm text-ink-700 mt-0.5">{q.servicioTipo} · {fmtDate(q.fecha)}</div>
                    </div>
                    <div className="text-right">
                      <div className="font-semibold">{fmtCurrency(q.total)}</div>
                      <div className="text-xs text-ink-500 capitalize">{q.estatus}</div>
                    </div>
                  </div>
                ))}
                {data.cotizaciones.filter(q => q.clienteId === selected.id).length === 0 && (
                  <div className="text-xs text-ink-500 text-center py-4">Sin cotizaciones registradas.</div>
                )}
              </div>
            </div>
          </div>
        )}
      </Modal>

      {/* Modal: Nuevo cliente */}
      <Modal
        open={openNew}
        onClose={() => setOpenNew(false)}
        title="Nuevo cliente"
        size="lg"
        footer={
          <>
            <button onClick={() => setOpenNew(false)} className="btn-secondary">Cancelar</button>
            <button onClick={submitNew} className="btn-primary">Crear cliente</button>
          </>
        }
      >
        <div className="grid grid-cols-2 gap-3">
          {[
            { k: "nombre", l: "Nombre / Razón social", col: 2 },
            { k: "empresa", l: "Empresa", col: 2 },
            { k: "email", l: "Email", type: "email" },
            { k: "telefono", l: "Teléfono" },
            { k: "direccion", l: "Dirección", col: 2 },
            { k: "ciudad", l: "Ciudad" },
            { k: "estado", l: "Estado" },
          ].map((f) => (
            <div key={f.k} className={f.col === 2 ? "col-span-2" : ""}>
              <label className="label">{f.l}</label>
              <input
                type={f.type ?? "text"}
                value={(form as any)[f.k]}
                onChange={(e) => setForm({ ...form, [f.k]: e.target.value })}
                className="input"
              />
            </div>
          ))}
          <div className="col-span-2">
            <label className="label">Tipo de cliente</label>
            <div className="flex gap-2">
              {(["industrial", "comercial", "gobierno", "particular"] as const).map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setForm({ ...form, tipo: t })}
                  className={`flex-1 rounded-xl border px-3 py-2 text-sm capitalize transition ${
                    form.tipo === t ? "border-brand-600 bg-brand-50 text-brand-700" : "border-ink-200 text-ink-600"
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>
        </div>
      </Modal>
    </div>
  );
}
