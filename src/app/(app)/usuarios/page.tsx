"use client";
import { useState } from "react";
import { Plus, ShieldCheck, Search, User as UserIcon, Check, X } from "lucide-react";
import { db } from "@/lib/data";
import { PageHeader } from "@/components/ui/Common";
import { DataTable, FilterChip } from "@/components/ui/DataTable";
import { Modal } from "@/components/ui/Modal";
import { Avatar } from "@/components/ui/Avatar";
import { Badge } from "@/components/ui/Badge";
import { ROLES, PERMISOS, PERMISOS_POR_ROL, tienePermiso } from "@/lib/auth";
import { toast } from "@/components/ui/Toast";
import { relativeTime, fmtDate } from "@/lib/utils";

export default function UsuariosPage() {
  const data = db.all;
  const [tab, setTab] = useState<"usuarios" | "roles">("usuarios");
  const [rol, setRol] = useState("all");
  const [q, setQ] = useState("");
  const [openNew, setOpenNew] = useState(false);
  const [selectedRol, setSelectedRol] = useState<string | null>(null);

  const filtered = data.users.filter((u) => {
    if (rol !== "all" && u.rol !== rol) return false;
    if (q && !(u.nombre + " " + u.email).toLowerCase().includes(q.toLowerCase())) return false;
    return true;
  });

  const rows = filtered.map((u) => ({
    id: u.id,
    usuario: (
      <div className="flex items-center gap-3 min-w-0">
        <Avatar name={u.nombre} />
        <div className="min-w-0">
          <div className="font-medium text-ink-900 truncate">{u.nombre}</div>
          <div className="text-xs text-ink-500 truncate">{u.email}</div>
        </div>
      </div>
    ),
    rol: <Badge variant="brand">{ROLES.find((r) => r.value === u.rol)?.label}</Badge>,
    estatus: (
      <span className={`chip ${u.activo ? "bg-success-50 text-success-700" : "bg-ink-100 text-ink-700"}`}>
        {u.activo ? "Activo" : "Inactivo"}
      </span>
    ),
    ultimo: <span className="text-xs text-ink-600">{u.ultimoAcceso ? relativeTime(u.ultimoAcceso) : "—"}</span>,
    creado: <span className="text-xs text-ink-500">{fmtDate(u.creadoEn)}</span>,
    acciones: <button className="text-xs text-brand-600 hover:underline">Editar</button>,
  }));

  const selectRol = selectedRol ? ROLES.find((r) => r.value === selectedRol) : null;

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Usuarios y permisos"
        subtitle="Administra el acceso y los roles del personal"
        actions={
          <button onClick={() => setOpenNew(true)} className="btn-primary">
            <Plus className="h-4 w-4" /> Nuevo usuario
          </button>
        }
      />

      <div className="card p-1.5 inline-flex w-fit">
        <button
          onClick={() => setTab("usuarios")}
          className={`px-4 py-2 rounded-xl text-sm font-medium transition ${tab === "usuarios" ? "bg-brand-600 text-white shadow-sm" : "text-ink-600 hover:bg-ink-50"}`}
        >
          <UserIcon className="inline h-4 w-4 mr-1.5 -mt-0.5" /> Usuarios
        </button>
        <button
          onClick={() => setTab("roles")}
          className={`px-4 py-2 rounded-xl text-sm font-medium transition ${tab === "roles" ? "bg-brand-600 text-white shadow-sm" : "text-ink-600 hover:bg-ink-50"}`}
        >
          <ShieldCheck className="inline h-4 w-4 mr-1.5 -mt-0.5" /> Roles y permisos
        </button>
      </div>

      {tab === "usuarios" && (
        <div className="card p-4">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-ink-400" />
              <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Buscar usuario..." className="input pl-10" />
            </div>
            <div className="flex flex-wrap gap-2">
              <FilterChip label="Todos" active={rol === "all"} onClick={() => setRol("all")} count={data.users.length} />
              {ROLES.map((r) => (
                <FilterChip key={r.value} label={r.label} active={rol === r.value} onClick={() => setRol(r.value)} count={data.users.filter((u) => u.rol === r.value).length} />
              ))}
            </div>
          </div>
          <div className="mt-4">
            <DataTable
              empty={<div className="card p-12 text-center text-ink-500">Sin usuarios.</div>}
              rows={rows}
              columns={[
                { key: "usuario", label: "Usuario" },
                { key: "rol", label: "Rol" },
                { key: "estatus", label: "Estatus" },
                { key: "ultimo", label: "Último acceso" },
                { key: "creado", label: "Creado" },
                { key: "acciones", label: "", align: "right" },
              ]}
            />
          </div>
        </div>
      )}

      {tab === "roles" && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {ROLES.map((r) => {
            const count = data.users.filter((u) => u.rol === r.value).length;
            const permisosCount = PERMISOS_POR_ROL[r.value]?.length ?? 0;
            return (
              <button
                key={r.value}
                onClick={() => setSelectedRol(r.value)}
                className="card p-5 text-left hover:shadow-lg transition"
              >
                <div className="flex items-center gap-3">
                  <div className="rounded-xl bg-gradient-to-br from-brand-500 to-brand-700 text-white p-2.5">
                    <ShieldCheck className="h-5 w-5" />
                  </div>
                  <div className="flex-1">
                    <div className="font-semibold text-ink-900">{r.label}</div>
                    <div className="text-xs text-ink-500">{permisosCount} permisos</div>
                  </div>
                </div>
                <p className="mt-3 text-sm text-ink-600">{r.descripcion}</p>
                <div className="mt-4 flex items-center justify-between text-xs">
                  <span className="text-ink-500">{count} usuarios con este rol</span>
                  <span className="text-brand-600 font-medium">Ver detalle →</span>
                </div>
              </button>
            );
          })}
        </div>
      )}

      <Modal
        open={!!selectedRol}
        onClose={() => setSelectedRol(null)}
        title={selectRol ? `Permisos del rol: ${selectRol.label}` : ""}
        size="lg"
        footer={
          <>
            <button onClick={() => setSelectedRol(null)} className="btn-secondary">Cerrar</button>
            <button className="btn-primary">Editar permisos</button>
          </>
        }
      >
        {selectRol && (
          <div className="space-y-3">
            <div className="rounded-xl bg-brand-50/60 border border-brand-100 p-3 text-sm text-brand-700">
              {selectRol.descripcion}
            </div>
            <div className="space-y-1 max-h-96 overflow-y-auto scrollbar-thin">
              {Object.entries(PERMISOS).map(([k, label]) => {
                const activo = tienePermiso(selectRol.value, k);
                return (
                  <div key={k} className="flex items-center justify-between rounded-lg border border-ink-100 px-3 py-2">
                    <div className="flex items-center gap-3 min-w-0">
                      {activo ? <Check className="h-4 w-4 text-success-600" /> : <X className="h-4 w-4 text-ink-300" />}
                      <div className="min-w-0">
                        <div className="text-sm font-medium">{label}</div>
                        <div className="text-[11px] font-mono text-ink-500">{k}</div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </Modal>

      <Modal
        open={openNew}
        onClose={() => setOpenNew(false)}
        title="Nuevo usuario"
        footer={
          <>
            <button onClick={() => setOpenNew(false)} className="btn-secondary">Cancelar</button>
            <button className="btn-primary" onClick={() => { toast("success", "Usuario creado"); setOpenNew(false); }}>
              Crear usuario
            </button>
          </>
        }
      >
        <div className="grid grid-cols-2 gap-3">
          <div className="col-span-2">
            <label className="label">Nombre completo</label>
            <input className="input" />
          </div>
          <div>
            <label className="label">Email</label>
            <input type="email" className="input" />
          </div>
          <div>
            <label className="label">Rol</label>
            <select className="input">{ROLES.map((r) => <option key={r.value} value={r.value}>{r.label}</option>)}</select>
          </div>
          <div>
            <label className="label">Contraseña inicial</label>
            <input type="password" className="input" />
          </div>
          <div>
            <label className="label">Confirmar contraseña</label>
            <input type="password" className="input" />
          </div>
        </div>
      </Modal>
    </div>
  );
}
