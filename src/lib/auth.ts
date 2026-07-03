import type { UserRole } from "./types";
import type { User } from "./types";
import { db } from "./data";

export const ROLES: { value: UserRole; label: string; descripcion: string; color: string }[] = [
  { value: "admin", label: "Administrador", descripcion: "Acceso total al sistema", color: "bg-brand-50 text-brand-700" },
  { value: "gerente", label: "Gerente", descripcion: "Vista global, aprueba cotizaciones y revisa KPIs", color: "bg-brand-50 text-brand-700" },
  { value: "ventas", label: "Ventas", descripcion: "Cotizaciones, ventas, clientes", color: "bg-brand-50 text-brand-700" },
  { value: "produccion", label: "Producción", descripcion: "Órdenes de producción, inventario de equipo", color: "bg-brand-50 text-brand-700" },
  { value: "compras", label: "Compras", descripcion: "Compras, proveedores, ordenes", color: "bg-brand-50 text-brand-700" },
  { value: "contabilidad", label: "Contabilidad", descripcion: "Facturas, contabilidad, nóminas", color: "bg-brand-50 text-brand-700" },
  { value: "calidad", label: "Calidad", descripcion: "Inspecciones, certificados, normas", color: "bg-brand-50 text-brand-700" },
  { value: "rh", label: "Recursos Humanos", descripcion: "Empleados, nómina, autos", color: "bg-brand-50 text-brand-700" },
  { value: "operador", label: "Operador", descripcion: "Vista limitada a producción y entregas", color: "bg-ink-100 text-ink-700" },
];

export const PERMISOS: Record<string, string> = {
  "dashboard.ver": "Ver dashboard",
  "cotizaciones.ver": "Ver cotizaciones",
  "cotizaciones.crear": "Crear cotizaciones",
  "cotizaciones.aprobar": "Aprobar cotizaciones",
  "ventas.ver": "Ver ventas",
  "ventas.crear": "Crear ventas",
  "clientes.ver": "Ver clientes",
  "clientes.editar": "Editar clientes",
  "proveedores.ver": "Ver proveedores",
  "proveedores.editar": "Editar proveedores",
  "compras.ver": "Ver compras",
  "compras.crear": "Crear compras",
  "produccion.ver": "Ver producción",
  "produccion.editar": "Editar producción",
  "calidad.ver": "Ver calidad",
  "calidad.editar": "Editar calidad",
  "documentos.ver": "Ver documentos",
  "documentos.subir": "Subir documentos",
  "entregas.ver": "Ver entregas",
  "entregas.editar": "Editar entregas",
  "facturas.ver": "Ver facturas",
  "facturas.crear": "Crear facturas",
  "contabilidad.ver": "Ver contabilidad",
  "empleados.ver": "Ver empleados",
  "empleados.editar": "Editar empleados",
  "nomina.ver": "Ver nómina",
  "nomina.procesar": "Procesar nómina",
  "inventario.ver": "Ver inventario",
  "inventario.editar": "Editar inventario",
  "autos.ver": "Ver autos",
  "usuarios.ver": "Ver usuarios",
  "usuarios.editar": "Editar usuarios",
};

export const PERMISOS_POR_ROL: Record<UserRole, string[]> = {
  admin: Object.keys(PERMISOS),
  gerente: [
    "dashboard.ver", "cotizaciones.ver", "cotizaciones.aprobar",
    "ventas.ver", "clientes.ver", "proveedores.ver",
    "compras.ver", "produccion.ver", "calidad.ver",
    "entregas.ver", "facturas.ver", "contabilidad.ver",
    "empleados.ver", "nomina.ver", "inventario.ver", "autos.ver",
    "usuarios.ver", "documentos.ver",
  ],
  ventas: [
    "dashboard.ver", "cotizaciones.ver", "cotizaciones.crear",
    "ventas.ver", "ventas.crear", "clientes.ver", "clientes.editar",
    "documentos.ver", "documentos.subir", "facturas.crear",
  ],
  produccion: [
    "dashboard.ver", "produccion.ver", "produccion.editar",
    "inventario.ver", "inventario.editar", "cotizaciones.ver",
    "documentos.ver", "entregas.ver", "calidad.ver",
  ],
  compras: [
    "dashboard.ver", "compras.ver", "compras.crear",
    "proveedores.ver", "proveedores.editar",
    "inventario.ver", "inventario.editar", "documentos.subir",
  ],
  contabilidad: [
    "dashboard.ver", "facturas.ver", "facturas.crear",
    "contabilidad.ver", "nomina.ver", "compras.ver",
    "ventas.ver", "clientes.ver",
  ],
  calidad: [
    "dashboard.ver", "calidad.ver", "calidad.editar",
    "documentos.ver", "documentos.subir", "produccion.ver",
  ],
  rh: [
    "dashboard.ver", "empleados.ver", "empleados.editar",
    "nomina.ver", "nomina.procesar", "autos.ver",
    "documentos.subir",
  ],
  operador: [
    "produccion.ver", "inventario.ver", "documentos.ver",
  ],
};

export function tienePermiso(rol: UserRole, permiso: string): boolean {
  return PERMISOS_POR_ROL[rol]?.includes(permiso) ?? false;
}

// Sesión simple — en producción usar JWT/cookies HttpOnly
const SESSION_KEY = "cncshop_session_user_id";

export function login(email: string, _password: string) {
  // Demo: aceptar cualquier password, match por email
  const user = db.all.users.find((u) => u.email === email && u.activo);
  if (!user) return null;
  if (typeof window !== "undefined") {
    localStorage.setItem(SESSION_KEY, user.id);
  }
  return user;
}

export function logout() {
  if (typeof window !== "undefined") {
    localStorage.removeItem(SESSION_KEY);
  }
}

export function currentUser(): User | null {
  if (typeof window === "undefined") return null;
  const id = localStorage.getItem(SESSION_KEY);
  if (!id) return null;
  return db.all.users.find((u) => u.id === id) ?? null;
}
