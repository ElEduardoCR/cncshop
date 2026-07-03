// Mock data store — capa en memoria (compatible cliente + servidor)
// En producción reemplazar con Prisma + Postgres. La interfaz se conserva.

import type {
  User, Cliente, Proveedor, Empleado, NominaItem, Cotizacion, Venta,
  Compra, Factura, OrdenProduccion, RegistroCalidad, Documento, Entrega,
  Vehiculo, InventarioEquipo, MovimientoInventario, CuentaContable, Transaccion,
} from "./types";

interface DB {
  users: User[];
  clientes: Cliente[];
  proveedores: Proveedor[];
  empleados: Empleado[];
  nominas: NominaItem[];
  cotizaciones: Cotizacion[];
  ventas: Venta[];
  compras: Compra[];
  facturas: Factura[];
  ordenes: OrdenProduccion[];
  calidad: RegistroCalidad[];
  documentos: Documento[];
  entregas: Entrega[];
  vehiculos: Vehiculo[];
  inventario: InventarioEquipo[];
  movimientos: MovimientoInventario[];
  cuentas: CuentaContable[];
  transacciones: Transaccion[];
}

function seed(): DB {
  const now = new Date();
  const iso = (d: Date) => d.toISOString();
  const daysAgo = (n: number) => iso(new Date(now.getTime() - n * 86400000));
  const daysAhead = (n: number) => iso(new Date(now.getTime() + n * 86400000));

  return {
    users: [
      { id: "u1", nombre: "Marlen Martínez", email: "admin@cncshop.mx", rol: "admin", activo: true, creadoEn: daysAgo(180), ultimoAcceso: daysAgo(0), avatar: "MM" },
      { id: "u2", nombre: "Roberto Cárdenas", email: "gerente@cncshop.mx", rol: "gerente", activo: true, creadoEn: daysAgo(150), ultimoAcceso: daysAgo(1), avatar: "RC" },
      { id: "u3", nombre: "Lucía Hernández", email: "ventas@cncshop.mx", rol: "ventas", activo: true, creadoEn: daysAgo(120), ultimoAcceso: daysAgo(0), avatar: "LH" },
      { id: "u4", nombre: "Diego Soto", email: "produccion@cncshop.mx", rol: "produccion", activo: true, creadoEn: daysAgo(100), ultimoAcceso: daysAgo(0), avatar: "DS" },
      { id: "u5", nombre: "Ana Vargas", email: "compras@cncshop.mx", rol: "compras", activo: true, creadoEn: daysAgo(80), ultimoAcceso: daysAgo(2), avatar: "AV" },
      { id: "u6", nombre: "Fernando Ruiz", email: "contabilidad@cncshop.mx", rol: "contabilidad", activo: true, creadoEn: daysAgo(60), ultimoAcceso: daysAgo(0), avatar: "FR" },
      { id: "u7", nombre: "Patricia Núñez", email: "calidad@cncshop.mx", rol: "calidad", activo: true, creadoEn: daysAgo(45), ultimoAcceso: daysAgo(1), avatar: "PN" },
      { id: "u8", nombre: "Sofía Beltrán", email: "rh@cncshop.mx", rol: "rh", activo: true, creadoEn: daysAgo(40), ultimoAcceso: daysAgo(0), avatar: "SB" },
      { id: "u9", nombre: "Jorge Ramírez", email: "operador1@cncshop.mx", rol: "operador", activo: true, creadoEn: daysAgo(200), ultimoAcceso: daysAgo(0), avatar: "JR" },
      { id: "u10", nombre: "Mariana Castro", email: "operador2@cncshop.mx", rol: "operador", activo: true, creadoEn: daysAgo(170), ultimoAcceso: daysAgo(1), avatar: "MC" },
    ],
    clientes: [
      { id: "c1", nombre: "Industrias Delicias S.A.", empresa: "Industrias Delicias", email: "compras@inddelicias.com", telefono: "+52 639 111 2233", rfc: "IND940312ABC", direccion: "Av. Industria 245", ciudad: "Delicias", estado: "Chihuahua", tipo: "industrial", creadoEn: daysAgo(150) },
      { id: "c2", nombre: "Maquinados del Norte", empresa: "MaqNorte S. de R.L.", email: "contacto@maqnorte.mx", telefono: "+52 614 555 8842", rfc: "MAQ110621XYZ", direccion: "Parque Industrial Amefra", ciudad: "Chihuahua", estado: "Chihuahua", tipo: "industrial", creadoEn: daysAgo(120) },
      { id: "c3", nombre: "Construcciones Pecero", empresa: "Grupo Pecero", email: "pecero@grupopecero.mx", telefono: "+52 656 222 9911", rfc: "GPE870912DEF", direccion: "Blvd. Independencia 1500", ciudad: "Cd. Juárez", estado: "Chihuahua", tipo: "industrial", creadoEn: daysAgo(90) },
      { id: "c4", nombre: "Automotriz Cumbres", empresa: "AutoCumbres", email: "ingenieria@autocumbres.com", telefono: "+52 81 1234 5678", rfc: "AUC150330GHI", direccion: "Av. Constitución 800", ciudad: "Monterrey", estado: "Nuevo León", tipo: "industrial", creadoEn: daysAgo(60) },
      { id: "c5", nombre: "Talleres Romero", empresa: "Romero Herrería", email: "romero.h@hotmail.com", telefono: "+52 639 472 1100", rfc: "ROM920518JKL", direccion: "Calle 5 Norte 120", ciudad: "Meoqui", estado: "Chihuahua", tipo: "comercial", creadoEn: daysAgo(45) },
      { id: "c6", nombre: "Granja Avícola Tarahumara", empresa: "Avícola Tarahumara", email: "admin@avicola-tarahumara.mx", telefono: "+52 614 555 6622", rfc: "AVT780612MNO", direccion: "Km 32 Carretera a Cuauhtémoc", ciudad: "Cuauhtémoc", estado: "Chihuahua", tipo: "industrial", creadoEn: daysAgo(30) },
      { id: "c7", nombre: "Servicios Mineros del Cobre", empresa: "MinCobre S.A.", email: "logistica@mincobre.com", telefono: "+52 614 555 9911", rfc: "MIN010405PQR", direccion: "Av. Minería 250", ciudad: "Parral", estado: "Chihuahua", tipo: "industrial", creadoEn: daysAgo(20) },
    ],
    proveedores: [
      { id: "p1", nombre: "Aceros y Perfiles del Norte", empresa: "Aceros Norte", email: "ventas@acerosnorte.mx", telefono: "+52 614 555 1010", rfc: "APN880301STU", categoria: "materiales", direccion: "Av. Acero 350", creadoEn: daysAgo(200) },
      { id: "p2", nombre: "Sandvik Coromant México", empresa: "Sandvik", email: "mx@sandvik.com", telefono: "+52 55 1234 5678", rfc: "SCM900811VWX", categoria: "herramientas", direccion: "Querétaro, QRO", creadoEn: daysAgo(180) },
      { id: "p3", nombre: "Lincoln Electric", empresa: "Lincoln Electric", email: "mx@lincolnelectric.com", telefono: "+52 55 8765 4321", rfc: "LEM950612YZA", categoria: "equipo", direccion: "Monterrey, NL", creadoEn: daysAgo(160) },
      { id: "p4", nombre: "Refacciones Industriales López", empresa: "Refacciones López", email: "lopez@refacciones.mx", telefono: "+52 614 555 2200", rfc: "RIL880915BCD", categoria: "refacciones", direccion: "Chihuahua, CHIH", creadoEn: daysAgo(140) },
      { id: "p5", nombre: "Suministros Eléctricos del Bravo", empresa: "ElecBravo", email: "contacto@elecbravo.mx", telefono: "+52 656 555 3300", rfc: "SEB921010EFG", categoria: "materiales", direccion: "Cd. Juárez, CHIH", creadoEn: daysAgo(100) },
      { id: "p6", nombre: "Distribuidora Gases Industriales", empresa: "GasesInd", email: "pedidos@gasesind.mx", telefono: "+52 614 555 4400", rfc: "DGI040720HIJ", categoria: "consumibles", direccion: "Chihuahua, CHIH", creadoEn: daysAgo(60) },
    ],
    empleados: [
      { id: "e1", nombre: "Jorge", apellido: "Ramírez Pérez", email: "jorge@cncshop.mx", telefono: "+52 614 111 0001", puesto: "Operador CNC", departamento: "produccion", fechaIngreso: daysAgo(900).split("T")[0], salarioBase: 18500, tipoContrato: "planta", rfc: "RAPJ900101AAA", curp: "RAPJ900101HCHMRR01", nss: "12345678901", activo: true },
      { id: "e2", nombre: "Mariana", apellido: "Castro Ruiz", email: "mariana@cncshop.mx", telefono: "+52 614 111 0002", puesto: "Soldadora", departamento: "produccion", fechaIngreso: daysAgo(720).split("T")[0], salarioBase: 17500, tipoContrato: "planta", rfc: "CARM920215BBB", curp: "CARM920215MCHSZR07", nss: "23456789012", activo: true },
      { id: "e3", nombre: "Luis", apellido: "Domínguez Trejo", email: "luis@cncshop.mx", telefono: "+52 614 111 0003", puesto: "Ingeniero de Diseño", departamento: "ingenieria", fechaIngreso: daysAgo(450).split("T")[0], salarioBase: 28500, tipoContrato: "planta", rfc: "DOTL880810CCC", curp: "DOTL880810HCHDRM09", nss: "34567890123", activo: true },
      { id: "e4", nombre: "Carmen", apellido: "Espinoza López", email: "carmen@cncshop.mx", telefono: "+52 614 111 0004", puesto: "Ingeniera de Automatización", departamento: "ingenieria", fechaIngreso: daysAgo(380).split("T")[0], salarioBase: 32000, tipoContrato: "planta", rfc: "EILC910325DDD", curp: "EILC910325MCHSPR02", nss: "45678901234", activo: true },
      { id: "e5", nombre: "Andrés", apellido: "Morales Vega", email: "andres@cncshop.mx", telefono: "+52 614 111 0005", puesto: "Jefe de Producción", departamento: "produccion", fechaIngreso: daysAgo(1500).split("T")[0], salarioBase: 42000, tipoContrato: "planta", rfc: "MOVA850612EEE", curp: "MOVA850612HCHSRG04", nss: "56789012345", activo: true },
      { id: "e6", nombre: "Sofía", apellido: "Beltrán Cano", email: "sofia@cncshop.mx", telefono: "+52 614 111 0006", puesto: "Gerente RH", departamento: "administracion", fechaIngreso: daysAgo(1100).split("T")[0], salarioBase: 38000, tipoContrato: "planta", rfc: "BECS880420FFF", curp: "BECS880420MCHLNF00", nss: "67890123456", activo: true },
      { id: "e7", nombre: "Esteban", apellido: "Pérez Mendoza", email: "esteban@cncshop.mx", telefono: "+52 614 111 0007", puesto: "Auxiliar Contable", departamento: "administracion", fechaIngreso: daysAgo(200).split("T")[0], salarioBase: 16500, tipoContrato: "planta", rfc: "PEME930712GGG", curp: "PEME930712HCHRND03", nss: "78901234567", activo: true },
      { id: "e8", nombre: "Verónica", apellido: "Torres Gallegos", email: "veronica@cncshop.mx", telefono: "+52 614 111 0008", puesto: "Inspectora de Calidad", departamento: "calidad", fechaIngreso: daysAgo(300).split("T")[0], salarioBase: 21000, tipoContrato: "planta", rfc: "TOGV901122HHH", curp: "TOGV901122MCHRLR08", nss: "89012345678", activo: true },
      { id: "e9", nombre: "Ricardo", apellido: "Aguilar Beltrán", email: "ricardo@cncshop.mx", telefono: "+52 614 111 0009", puesto: "Chofer/Logística", departamento: "logistica", fechaIngreso: daysAgo(180).split("T")[0], salarioBase: 15500, tipoContrato: "planta", rfc: "AUBR920630III", curp: "AUBR920630HCHGLC06", nss: "90123456789", activo: true },
      { id: "e10", nombre: "Lucía", apellido: "Hernández Salas", email: "lucia.h@cncshop.mx", telefono: "+52 614 111 0010", puesto: "Ejecutiva de Ventas", departamento: "ventas", fechaIngreso: daysAgo(420).split("T")[0], salarioBase: 22000, tipoContrato: "planta", rfc: "HESL900403JJJ", curp: "HESL900403MCHRLC05", nss: "01234567890", activo: true },
    ],
    nominas: Array.from({ length: 9 }).map((_, i) => ({
      id: `n${i + 1}`,
      empleadoId: `e${(i % 9) + 1}`,
      periodo: new Date(now.getFullYear(), now.getMonth() - i, 1).toISOString().slice(0, 7),
      diasTrabajados: 15,
      horasExtra: 8,
      salarioBruto: 18500 + i * 100,
      bonos: 500,
      deducciones: 2200,
      salarioNeto: 16800,
      fechaPago: daysAgo(i * 15),
      estatus: "pagada" as const,
    })),
    cotizaciones: [
      { id: "q1", folio: "COT-2026-1042", clienteId: "c1", fecha: daysAgo(8), vigencia: daysAhead(22), servicioTipo: "cnc", subtotal: 145000, iva: 23200, total: 168200, estatus: "enviada", responsableId: "u3", notas: "Maquinado de brida según plano A-220", items: [{ id: "i1", descripcion: "Maquinado CNC brida 6\"", cantidad: 50, unidad: "pza", precioUnitario: 2900, subtotal: 145000 }] },
      { id: "q2", folio: "COT-2026-1043", clienteId: "c3", fecha: daysAgo(6), vigencia: daysAhead(24), servicioTipo: "construccion", subtotal: 380000, iva: 60800, total: 440800, estatus: "aprobada", responsableId: "u3", notas: "Nave industrial estructura metálica", items: [{ id: "i1", descripcion: "Estructura 24x40m con cubierta", cantidad: 1, unidad: "proy", precioUnitario: 380000, subtotal: 380000 }] },
      { id: "q3", folio: "COT-2026-1044", clienteId: "c4", fecha: daysAgo(4), vigencia: daysAhead(26), servicioTipo: "automatizacion", subtotal: 220000, iva: 35200, total: 255200, estatus: "enviada", responsableId: "u3", notas: "Línea de ensamble automatizada", items: [{ id: "i1", descripcion: "Diseño + programación PLC", cantidad: 1, unidad: "proy", precioUnitario: 220000, subtotal: 220000 }] },
      { id: "q4", folio: "COT-2026-1045", clienteId: "c5", fecha: daysAgo(3), vigencia: daysAhead(27), servicioTipo: "soldadura", subtotal: 48000, iva: 7680, total: 55680, estatus: "borrador", responsableId: "u3", items: [{ id: "i1", descripcion: "Rehabilitación de estructura soldada", cantidad: 1, unidad: "serv", precioUnitario: 48000, subtotal: 48000 }] },
      { id: "q5", folio: "COT-2026-1041", clienteId: "c2", fecha: daysAgo(15), vigencia: daysAgo(1), servicioTipo: "cnc", subtotal: 95000, iva: 15200, total: 110200, estatus: "vencida", responsableId: "u3", items: [{ id: "i1", descripcion: "Fabricación de carcasa aluminio", cantidad: 80, unidad: "pza", precioUnitario: 1187.5, subtotal: 95000 }] },
      { id: "q6", folio: "COT-2026-1046", clienteId: "c7", fecha: daysAgo(1), vigencia: daysAhead(29), servicioTipo: "ingenieria", subtotal: 175000, iva: 28000, total: 203000, estatus: "enviada", responsableId: "u3", items: [{ id: "i1", descripcion: "Ingeniería de detalle tolva 12 ton", cantidad: 1, unidad: "proy", precioUnitario: 175000, subtotal: 175000 }] },
    ],
    ventas: [
      { id: "v1", folio: "V-2026-0188", clienteId: "c1", cotizacionId: "q2", fecha: daysAgo(20), total: 168200, estatus: "completada", condicionesPago: "50% anticipo / 50% contra entrega" },
      { id: "v2", folio: "V-2026-0189", clienteId: "c2", fecha: daysAgo(15), total: 384000, estatus: "en_produccion", condicionesPago: "Crédito 30 días" },
      { id: "v3", folio: "V-2026-0190", clienteId: "c3", fecha: daysAgo(10), total: 440800, estatus: "en_produccion", condicionesPago: "40% anticipo / 60% al avance" },
      { id: "v4", folio: "V-2026-0191", clienteId: "c6", fecha: daysAgo(5), total: 92500, estatus: "pendiente", condicionesPago: "Contado contra entrega" },
      { id: "v5", folio: "V-2026-0192", clienteId: "c5", fecha: daysAgo(2), total: 55680, estatus: "en_produccion", condicionesPago: "50% anticipo / 50% entrega" },
    ],
    compras: [
      { id: "cm1", folio: "OC-2026-0214", proveedorId: "p1", fecha: daysAgo(7), items: [{ descripcion: "Placa A36 3/8\" 4x8", cantidad: 12, precioUnitario: 4500, subtotal: 54000 }], total: 62640, estatus: "recibida", facturaRef: "F-A3462" },
      { id: "cm2", folio: "OC-2026-0215", proveedorId: "p2", fecha: daysAgo(5), items: [{ descripcion: "Insertos CNMG 120408", cantidad: 30, precioUnitario: 320, subtotal: 9600 }], total: 11136, estatus: "recibida", facturaRef: "F-SVK-882" },
      { id: "cm3", folio: "OC-2026-0216", proveedorId: "p3", fecha: daysAgo(2), items: [{ descripcion: "Soldadura E7018 varilla", cantidad: 100, precioUnitario: 280, subtotal: 28000 }], total: 32480, estatus: "orden" },
      { id: "cm4", folio: "OC-2026-0217", proveedorId: "p5", fecha: daysAgo(1), items: [{ descripcion: "Cable THHN 8 AWG rojo", cantidad: 200, precioUnitario: 24, subtotal: 4800 }], total: 5568, estatus: "orden" },
    ],
    facturas: [
      { id: "f1", folio: "FAC-2026-0882", clienteId: "c1", ventaId: "v1", fecha: daysAgo(20), vencimiento: daysAgo(10), subtotal: 145000, iva: 23200, total: 168200, estatus: "pagada", metodoPago: "transferencia" },
      { id: "f2", folio: "FAC-2026-0883", clienteId: "c2", ventaId: "v2", fecha: daysAgo(15), vencimiento: daysAhead(15), subtotal: 331034, iva: 52966, total: 384000, estatus: "emitida", metodoPago: "transferencia" },
      { id: "f3", folio: "FAC-2026-0884", clienteId: "c3", ventaId: "v3", fecha: daysAgo(10), vencimiento: daysAhead(20), subtotal: 380000, iva: 60800, total: 440800, estatus: "emitida", metodoPago: "credito" },
      { id: "f4", folio: "FAC-2026-0885", clienteId: "c6", ventaId: "v4", fecha: daysAgo(5), vencimiento: daysAhead(10), subtotal: 79741, iva: 12759, total: 92500, estatus: "vencida", metodoPago: "transferencia" },
      { id: "f5", folio: "FAC-2026-0880", clienteId: "c1", fecha: daysAgo(45), vencimiento: daysAgo(15), subtotal: 95500, iva: 15280, total: 110780, estatus: "vencida", metodoPago: "transferencia" },
    ],
    ordenes: [
      { id: "op1", folio: "OP-2026-0421", ventaId: "v1", servicioTipo: "cnc", descripcion: "Maquinado de 50 bridas A-220 aluminio", fechaInicio: daysAgo(15), fechaEstimada: daysAhead(5), responsableId: "u4", operariosAsignados: ["u9", "u10"], progreso: 65, estatus: "en_proceso", prioridad: "alta", notas: "Acabado superficial Ra 1.6" },
      { id: "op2", folio: "OP-2026-0422", ventaId: "v2", servicioTipo: "cnc", descripcion: "Producción de carcasas MaqNorte", fechaInicio: daysAgo(12), fechaEstimada: daysAhead(10), responsableId: "u4", operariosAsignados: ["u9"], progreso: 40, estatus: "en_proceso", prioridad: "media" },
      { id: "op3", folio: "OP-2026-0423", ventaId: "v3", servicioTipo: "construccion", descripcion: "Nave industrial — estructura metálica 24x40m", fechaInicio: daysAgo(8), fechaEstimada: daysAhead(45), responsableId: "u4", operariosAsignados: ["u10", "u9"], progreso: 28, estatus: "en_proceso", prioridad: "alta" },
      { id: "op4", folio: "OP-2026-0424", ventaId: "v5", servicioTipo: "soldadura", descripcion: "Rehabilitación de estructura soldada", fechaInicio: daysAhead(2), fechaEstimada: daysAhead(15), responsableId: "u4", operariosAsignados: ["u10"], progreso: 0, estatus: "pendiente", prioridad: "media" },
      { id: "op5", folio: "OP-2026-0419", servicioTipo: "automatizacion", descripcion: "Diseño de línea de ensamble AutoCumbres", fechaInicio: daysAgo(20), fechaEstimada: daysAgo(2), responsableId: "u4", operariosAsignados: ["u9"], progreso: 100, estatus: "completada", prioridad: "urgente" },
    ],
    calidad: [
      { id: "qc1", ordenId: "op1", fecha: daysAgo(3), inspectorId: "u7", tipo: "dimensional", resultado: "aprobado", mediciones: [{ parametro: "Diámetro Ø", esperado: "150.00 ± 0.05", obtenido: "150.02" }, { parametro: "Acabado", esperado: "Ra 1.6", obtenido: "Ra 1.4" }] },
      { id: "qc2", ordenId: "op2", fecha: daysAgo(5), inspectorId: "u7", tipo: "dimensional", resultado: "condicional", mediciones: [{ parametro: "Tolerancia", esperado: "± 0.02", obtenido: "+ 0.04" }], observaciones: "Re-trabajo en 3 piezas" },
      { id: "qc3", ordenId: "op3", fecha: daysAgo(2), inspectorId: "u7", tipo: "soldadura", resultado: "aprobado", observaciones: "Inspección visual OK, WPS validado" },
      { id: "qc4", ordenId: "op5", fecha: daysAgo(2), inspectorId: "u7", tipo: "funcional", resultado: "aprobado" },
    ],
    documentos: [
      { id: "d1", nombre: "Plano A-220 Brida.pdf", tipo: "plano", modulo: "produccion", referenciaId: "op1", subidoPor: "u3", fecha: daysAgo(15), tamaño: 245_000, url: "/docs/Plano_A220.pdf" },
      { id: "d2", nombre: "Contrato Pecero Estructura.pdf", tipo: "contrato", modulo: "ventas", referenciaId: "q2", subidoPor: "u3", fecha: daysAgo(6), tamaño: 845_000, url: "/docs/Contrato_Pecero.pdf" },
      { id: "d3", nombre: "Certificado ISO 9001.pdf", tipo: "certificado", modulo: "calidad", subidoPor: "u7", fecha: daysAgo(90), tamaño: 1_240_000, url: "/docs/ISO_9001.pdf" },
      { id: "d4", nombre: "WPS Acero Estructural.pdf", tipo: "manual", modulo: "calidad", subidoPor: "u7", fecha: daysAgo(30), tamaño: 380_000, url: "/docs/WPS_Acero.pdf" },
      { id: "d5", nombre: "Reporte Ensayo Charpy.pdf", tipo: "reporte", modulo: "calidad", referenciaId: "op3", subidoPor: "u7", fecha: daysAgo(2), tamaño: 195_000, url: "/docs/Ensayo_Charpy.pdf" },
    ],
    entregas: [
      { id: "en1", folio: "ENT-2026-0188", ventaId: "v1", clienteId: "c1", fecha: daysAhead(5), hora: "10:00", direccion: "Av. Industria 245, Delicias, Chih.", responsableId: "u9", vehiculoId: "vh1", estatus: "programada" },
      { id: "en2", folio: "ENT-2026-0189", ventaId: "v2", clienteId: "c2", fecha: daysAhead(10), hora: "14:30", direccion: "Parque Industrial Amefra, Chihuahua", responsableId: "u9", vehiculoId: "vh2", estatus: "programada" },
      { id: "en3", folio: "ENT-2026-0190", ventaId: "v3", clienteId: "c3", fecha: daysAhead(45), hora: "09:00", direccion: "Blvd. Independencia 1500, Cd. Juárez", responsableId: "u9", estatus: "programada" },
      { id: "en4", folio: "ENT-2026-0185", ventaId: "v1", clienteId: "c1", fecha: daysAgo(10), hora: "11:00", direccion: "Av. Industria 245, Delicias, Chih.", responsableId: "u9", vehiculoId: "vh1", estatus: "entregada", recibidoPor: "Juan Pérez", firma: true },
    ],
    vehiculos: [
      { id: "vh1", placa: "ECH-123-A", marca: "Ford", modelo: "Ranger XLT", año: 2022, tipo: "camioneta", responsableId: "e9", kmActual: 48_500, estatus: "en_uso", polizaSeguro: "AXA-99800", vigenciaSeguro: daysAhead(120) },
      { id: "vh2", placa: "ECH-456-B", marca: "Toyota", modelo: "Hilux", año: 2023, tipo: "camioneta", responsableId: "e9", kmActual: 22_100, estatus: "disponible", polizaSeguro: "GNP-77520", vigenciaSeguro: daysAhead(220) },
      { id: "vh3", placa: "ECH-789-C", marca: "Kenworth", modelo: "T370", año: 2020, tipo: "camion", responsableId: "e9", kmActual: 145_200, estatus: "disponible", polizaSeguro: "AXA-44210", vigenciaSeguro: daysAhead(60) },
      { id: "vh4", placa: "ECH-321-D", marca: "Nissan", modelo: "Versa", año: 2021, tipo: "auto", kmActual: 78_000, estatus: "disponible", polizaSeguro: "GNP-99881", vigenciaSeguro: daysAhead(150) },
      { id: "vh5", placa: "ECH-654-E", marca: "Volkswagen", modelo: "Saveiro", año: 2019, tipo: "camioneta", responsableId: "e9", kmActual: 102_500, estatus: "taller", polizaSeguro: "AXA-11122", vigenciaSeguro: daysAhead(180) },
    ],
    inventario: [
      { id: "eq1", codigo: "CNC-001", nombre: "Torno CNC Haas ST-20", tipo: "maquina", categoria: "Torno CNC", marca: "Haas", modelo: "ST-20", serie: "HS20-199215", ubicacion: "Planta - Nave 1", estatus: "operativo", fechaAdquisicion: daysAgo(720).split("T")[0], costo: 1_850_000 },
      { id: "eq2", codigo: "CNC-002", nombre: "Fresadora CNC DMG MORI", tipo: "maquina", categoria: "Centro de maquinado", marca: "DMG MORI", modelo: "DMU 50", serie: "DM50-44120", ubicacion: "Planta - Nave 1", estatus: "operativo", fechaAdquisicion: daysAgo(540).split("T")[0], costo: 3_200_000 },
      { id: "eq3", codigo: "CNW-001", nombre: "Soldadora inverter Lincoln", tipo: "maquina", categoria: "Soldadura", marca: "Lincoln", modelo: "Power Wave S350", serie: "LWS-78200", ubicacion: "Planta - Nave 2", estatus: "operativo", fechaAdquisicion: daysAgo(360).split("T")[0], costo: 78_000 },
      { id: "eq4", codigo: "CNW-002", nombre: "Soldadora MIG Miller", tipo: "maquina", categoria: "Soldadura", marca: "Miller", modelo: "Millermatic 252", serie: "MIL-44188", ubicacion: "Planta - Nave 2", estatus: "taller", fechaAdquisicion: daysAgo(900).split("T")[0], costo: 62_000 },
      { id: "eq5", codigo: "HTA-001", nombre: "Juego de insertos CNMG Sandvik", tipo: "consumible", categoria: "Inserto", marca: "Sandvik", modelo: "CNMG 120408", ubicacion: "Almacén herramienta", estatus: "operativo", fechaAdquisicion: daysAgo(5).split("T")[0], costo: 9_600 },
      { id: "eq6", codigo: "HTA-002", nombre: "Calibrador digital Mitutoyo", tipo: "instrumento", categoria: "Metrología", marca: "Mitutoyo", modelo: "500-196-30", serie: "MT-00912", ubicacion: "Calidad", estatus: "operativo", fechaAdquisicion: daysAgo(420).split("T")[0], costo: 18_500 },
      { id: "eq7", codigo: "HTA-003", nombre: "Torquímetro digital", tipo: "instrumento", categoria: "Metrología", marca: "Norbar", modelo: "Pro 100", ubicacion: "Calidad", estatus: "operativo", fechaAdquisicion: daysAgo(200).split("T")[0], costo: 14_200 },
      { id: "eq8", codigo: "HTA-004", nombre: "Escuadra de precisión 12\"", tipo: "instrumento", categoria: "Metrología", marca: "Starrett", modelo: "20-12", ubicacion: "Calidad", estatus: "operativo", fechaAdquisicion: daysAgo(600).split("T")[0], costo: 3_400 },
      { id: "eq9", codigo: "MAQ-002", nombre: "Compresor de aire Atlas Copco", tipo: "maquina", categoria: "Compresor", marca: "Atlas Copco", modelo: "GA22", serie: "AC22-90112", ubicacion: "Planta - Patio", estatus: "operativo", fechaAdquisicion: daysAgo(1100).split("T")[0], costo: 245_000 },
      { id: "eq10", codigo: "MAQ-003", nombre: "Generador eléctrico Cummins", tipo: "maquina", categoria: "Energía", marca: "Cummins", modelo: "C110D5", serie: "CUM-2209911", ubicacion: "Planta - Patio", estatus: "operativo", fechaAdquisicion: daysAgo(900).split("T")[0], costo: 380_000 },
    ],
    movimientos: [
      { id: "mv1", inventarioId: "eq5", tipo: "entrada", cantidad: 30, fecha: daysAgo(5), responsableId: "u5", referencia: "OC-2026-0215" },
      { id: "mv2", inventarioId: "eq5", tipo: "salida", cantidad: 10, fecha: daysAgo(2), responsableId: "u4", referencia: "OP-2026-0421", notas: "Para serie brida A-220" },
    ],
    cuentas: [
      { id: "ct1", codigo: "1100", nombre: "Caja general", tipo: "activo", saldo: 85_000 },
      { id: "ct2", codigo: "1110", nombre: "Bancos — Banorte", tipo: "activo", saldo: 1_240_000 },
      { id: "ct3", codigo: "1120", nombre: "Cuentas por cobrar", tipo: "activo", saldo: 935_000 },
      { id: "ct4", codigo: "1130", nombre: "Inventario MP", tipo: "activo", saldo: 720_000 },
      { id: "ct5", codigo: "1140", nombre: "Inventario PT", tipo: "activo", saldo: 480_000 },
      { id: "ct6", codigo: "1200", nombre: "Equipo de taller", tipo: "activo", saldo: 6_400_000 },
      { id: "ct7", codigo: "2100", nombre: "Cuentas por pagar", tipo: "pasivo", saldo: 612_000 },
      { id: "ct8", codigo: "2200", nombre: "IVA por pagar", tipo: "pasivo", saldo: 84_000 },
      { id: "ct9", codigo: "2300", nombre: "Préstamo bancario", tipo: "pasivo", saldo: 1_850_000 },
      { id: "ct10", codigo: "3100", nombre: "Capital social", tipo: "capital", saldo: 5_200_000 },
      { id: "ct11", codigo: "4100", nombre: "Ventas — Manufactura", tipo: "ingreso", saldo: 3_840_000 },
      { id: "ct12", codigo: "5100", nombre: "Costo de ventas", tipo: "egreso", saldo: 2_300_000 },
      { id: "ct13", codigo: "5200", nombre: "Gastos de operación", tipo: "egreso", saldo: 480_000 },
      { id: "ct14", codigo: "5300", nombre: "Sueldos y salarios", tipo: "egreso", saldo: 720_000 },
    ],
    transacciones: [
      { id: "t1", fecha: daysAgo(20), cuentaId: "ct2", concepto: "Anticipo Factura FAC-2026-0882", tipo: "abono", monto: 84_100, referencia: "f1" },
      { id: "t2", fecha: daysAgo(15), cuentaId: "ct1", concepto: "Pago proveedor OC-2026-0214", tipo: "cargo", monto: 62_640 },
      { id: "t3", fecha: daysAgo(10), cuentaId: "ct7", concepto: "Compra refacciones Lincoln", tipo: "cargo", monto: 11_136 },
      { id: "t4", fecha: daysAgo(8), cuentaId: "ct2", concepto: "Transferencia sueldos quincena", tipo: "cargo", monto: 142_500 },
      { id: "t5", fecha: daysAgo(2), cuentaId: "ct2", concepto: "Pago de servicios (luz)", tipo: "cargo", monto: 18_500 },
    ],
  };
}

// Singleton — se inicializa una sola vez por instancia del módulo
let _db: DB | null = null;

function getDB(): DB {
  if (!_db) {
    _db = seed();
  }
  return _db;
}

export const db = {
  get all(): DB {
    return getDB();
  },
  reset() {
    _db = seed();
  },
  commit() {
    // No-op en memoria. Reemplazar por persistencia real.
  },
};

// Operaciones específicas
export function listClientes(q?: string) {
  const items = getDB().clientes;
  if (!q) return items;
  const s = q.toLowerCase();
  return items.filter(
    (x) => x.nombre.toLowerCase().includes(s) || x.email.toLowerCase().includes(s) || (x.empresa ?? "").toLowerCase().includes(s)
  );
}

export function getCliente(id: string) {
  return getDB().clientes.find((c) => c.id === id);
}

export function listCotizaciones(filter?: { estatus?: string; clienteId?: string }) {
  let items = getDB().cotizaciones;
  if (filter?.estatus) items = items.filter((x) => x.estatus === filter.estatus);
  if (filter?.clienteId) items = items.filter((x) => x.clienteId === filter.clienteId);
  return items;
}

export function listInventario(filter?: { tipo?: string; estatus?: string }) {
  let items = getDB().inventario;
  if (filter?.tipo) items = items.filter((x) => x.tipo === filter.tipo);
  if (filter?.estatus) items = items.filter((x) => x.estatus === filter.estatus);
  return items;
}
