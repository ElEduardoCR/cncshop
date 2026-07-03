// Tipos centrales del ERP — Talleres de Manufactura (CNC, soldadura, automatización, ingeniería, construcción)

export type UserRole = "admin" | "gerente" | "ventas" | "produccion" | "compras" | "contabilidad" | "calidad" | "rh" | "operador";

export interface User {
  id: string;
  nombre: string;
  email: string;
  rol: UserRole;
  activo: boolean;
  creadoEn: string;
  ultimoAcceso?: string;
  avatar?: string;
}

export interface Cliente {
  id: string;
  nombre: string;
  empresa?: string;
  email: string;
  telefono: string;
  rfc?: string;
  direccion: string;
  ciudad: string;
  estado: string;
  tipo: "industrial" | "comercial" | "gobierno" | "particular";
  notas?: string;
  creadoEn: string;
}

export interface Proveedor {
  id: string;
  nombre: string;
  empresa: string;
  email: string;
  telefono: string;
  rfc?: string;
  categoria: "materiales" | "herramientas" | "refacciones" | "servicios" | "consumibles" | "equipo";
  direccion: string;
  creadoEn: string;
}

export interface Empleado {
  id: string;
  nombre: string;
  apellido: string;
  email: string;
  telefono: string;
  puesto: string;
  departamento: "produccion" | "ingenieria" | "ventas" | "administracion" | "calidad" | "logistica";
  fechaIngreso: string;
  salarioBase: number;
  tipoContrato: "planta" | "honorarios" | "temporal";
  rfc: string;
  curp: string;
  nss?: string;
  activo: boolean;
  foto?: string;
}

export interface NominaItem {
  id: string;
  empleadoId: string;
  periodo: string; // YYYY-MM
  diasTrabajados: number;
  horasExtra: number;
  salarioBruto: number;
  bonos: number;
  deducciones: number;
  salarioNeto: number;
  fechaPago: string;
  estatus: "pendiente" | "pagada" | "cancelada";
}

export interface Cotizacion {
  id: string;
  folio: string;
  clienteId: string;
  fecha: string;
  vigencia: string;
  items: CotizacionItem[];
  subtotal: number;
  iva: number;
  total: number;
  estatus: "borrador" | "enviada" | "aprobada" | "rechazada" | "vencida";
  servicioTipo: "cnc" | "soldadura" | "automatizacion" | "ingenieria" | "construccion";
  notas?: string;
  responsableId: string;
}

export interface CotizacionItem {
  id: string;
  descripcion: string;
  cantidad: number;
  unidad: string;
  precioUnitario: number;
  subtotal: number;
}

export interface Venta {
  id: string;
  folio: string;
  cotizacionId?: string;
  clienteId: string;
  fecha: string;
  total: number;
  estatus: "pendiente" | "en_produccion" | "completada" | "entregada" | "cancelada";
  condicionesPago: string;
}

export interface Compra {
  id: string;
  folio: string;
  proveedorId: string;
  fecha: string;
  items: { descripcion: string; cantidad: number; precioUnitario: number; subtotal: number }[];
  total: number;
  estatus: "orden" | "recibida" | "pagada" | "cancelada";
  facturaRef?: string;
}

export interface Factura {
  id: string;
  folio: string;
  clienteId: string;
  ventaId?: string;
  fecha: string;
  vencimiento: string;
  subtotal: number;
  iva: number;
  total: number;
  estatus: "emitida" | "pagada" | "vencida" | "cancelada";
  metodoPago: "transferencia" | "efectivo" | "cheque" | "credito";
}

export interface OrdenProduccion {
  id: string;
  folio: string;
  ventaId?: string;
  servicioTipo: "cnc" | "soldadura" | "automatizacion" | "ingenieria" | "construccion";
  descripcion: string;
  fechaInicio: string;
  fechaEstimada: string;
  responsableId: string;
  operariosAsignados: string[];
  progreso: number; // 0-100
  estatus: "pendiente" | "en_proceso" | "pausada" | "completada" | "cancelada";
  prioridad: "baja" | "media" | "alta" | "urgente";
  notas?: string;
}

export interface RegistroCalidad {
  id: string;
  ordenId: string;
  fecha: string;
  inspectorId: string;
  tipo: "dimensional" | "visual" | "funcional" | "material" | "soldadura";
  resultado: "aprobado" | "rechazado" | "condicional";
  mediciones?: { parametro: string; esperado: string; obtenido: string }[];
  observaciones?: string;
}

export interface Documento {
  id: string;
  nombre: string;
  tipo: "contrato" | "plano" | "iso" | "manual" | "certificado" | "reporte" | "otro";
  modulo: string;
  referenciaId?: string;
  subidoPor: string;
  fecha: string;
  tamaño: number; // bytes
  url: string; // mock
}

export interface Entrega {
  id: string;
  folio: string;
  ventaId: string;
  clienteId: string;
  fecha: string;
  hora: string;
  direccion: string;
  responsableId: string;
  vehiculoId?: string;
  estatus: "programada" | "en_ruta" | "entregada" | "cancelada";
  recibidoPor?: string;
  firma?: boolean;
}

export interface Vehiculo {
  id: string;
  placa: string;
  modelo: string;
  marca: string;
  año: number;
  tipo: "camioneta" | "camion" | "auto" | "moto";
  responsableId?: string;
  kmActual: number;
  estatus: "disponible" | "en_uso" | "taller" | "fuera_servicio";
  polizaSeguro?: string;
  vigenciaSeguro?: string;
}

export interface InventarioEquipo {
  id: string;
  codigo: string;
  nombre: string;
  tipo: "maquina" | "herramienta" | "instrumento" | "consumible";
  categoria: string;
  marca?: string;
  modelo?: string;
  serie?: string;
  ubicacion: string;
  estatus: "operativo" | "taller" | "fuera_servicio" | "baja";
  fechaAdquisicion: string;
  costo: number;
  mantenimiento?: { fecha: string; descripcion: string; costo: number }[];
}

export interface MovimientoInventario {
  id: string;
  inventarioId: string;
  tipo: "entrada" | "salida" | "ajuste" | "reserva";
  cantidad: number;
  fecha: string;
  responsableId: string;
  referencia?: string;
  notas?: string;
}

export interface CuentaContable {
  id: string;
  codigo: string;
  nombre: string;
  tipo: "activo" | "pasivo" | "capital" | "ingreso" | "egreso";
  saldo: number;
  padre?: string;
}

export interface Transaccion {
  id: string;
  fecha: string;
  cuentaId: string;
  concepto: string;
  tipo: "cargo" | "abono";
  monto: number;
  referencia?: string;
  modulo?: string;
}
