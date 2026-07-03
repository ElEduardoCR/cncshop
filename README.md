# CNC Shop · ERP Manufactura

ERP especializado para talleres pequeños de manufactura. Cubre CNC, soldadura, automatización, ingeniería industrial y construcción.

## Stack

- **Next.js 14.2** (App Router) + **React 18** + **TypeScript**
- **Tailwind CSS** con paleta azul industrial
- **lucide-react** (iconos)
- **recharts** (gráficos)
- Capa de datos mock en memoria (reemplazable por Postgres + Prisma)

## Módulos incluidos

- Dashboard general con KPIs y gráficos
- Usuarios y permisos (9 roles)
- Clientes
- Proveedores
- Cotizaciones (CNC, soldadura, automatización, ingeniería, construcción)
- Ventas
- Compras
- Facturas
- Producción (OTs)
- Calidad (inspecciones + normas ISO)
- Inventario de equipo y herramienta
- Autos / vehículos
- Empleados
- Nómina
- Documentos
- Entregas y logística
- Contabilidad (catálogo de cuentas, movimientos, balance)

## Demo

Login con cualquier correo de la lista de cuentas demo. Contraseña cualquiera funciona en modo demo.

```
admin@cncshop.mx       → Administrador
gerente@cncshop.mx     → Gerente
ventas@cncshop.mx      → Ventas
produccion@cncshop.mx  → Producción
compras@cncshop.mx     → Compras
contabilidad@cncshop.mx→ Contabilidad
calidad@cncshop.mx     → Calidad
rh@cncshop.mx          → Recursos Humanos
operador1@cncshop.mx   → Operador
```

## Ejecutar

```bash
npm install
npm run dev    # http://localhost:3000
```

## Build de producción

```bash
npm run build
npm start
```

## Arquitectura

```
src/
├── app/                    # App Router
│   ├── (app)/             # Grupo autenticado
│   │   ├── dashboard/    # KPIs y resumen
│   │   ├── clientes/     # ... y 16 módulos más
│   │   └── layout.tsx    # ShellProvider + auth
│   ├── login/             # Login con cuentas demo
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Redirect a login o dashboard
├── components/
│   ├── layout/           # AppShell (sidebar+topbar), ShellProvider
│   └── ui/               # Avatar, Badge, Modal, DataTable, StatCard, Toast
└── lib/
    ├── auth.ts           # Login + RBAC (9 roles, 30+ permisos)
    ├── data.ts           # Mock store + seed realista (~100 entidades)
    ├── types.ts          # Tipos del dominio
    └── utils.ts          # Helpers (formatos, status, etc.)
```

## Datos de demo incluidos

- 10 usuarios (cubriendo todos los roles)
- 7 clientes industriales de Chihuahua
- 6 proveedores reales del sector
- 10 empleados con RFC/CURP/NSS
- 9 nóminas históricas
- 6 cotizaciones (estados: borrador, enviada, aprobada, vencida)
- 5 ventas en pipeline
- 4 órdenes de compra
- 5 facturas (pagada, emitida, vencida)
- 5 órdenes de trabajo con progreso
- 4 inspecciones de calidad (incluyendo condicional)
- 4 entregas (programadas y entregadas)
- 5 vehículos de la flotilla
- 10 activos de inventario
- Catálogo contable + movimientos
- 5 documentos (planos, contratos, certificados)

## Roles y permisos

| Rol | Acceso |
|-----|--------|
| Admin | Todo |
| Gerente | Vista global + aprobar cotizaciones |
| Ventas | Cotizaciones, ventas, clientes |
| Producción | OTs, inventario, entregas |
| Compras | Compras, proveedores |
| Contabilidad | Facturas, contabilidad, nóminas |
| Calidad | Inspecciones, certificados |
| RH | Empleados, nómina, autos |
| Operador | Vista limitada |

## Diseño

- Paleta azul industrial (brand-50 → brand-950)
- Sidebar colapsable, topbar con búsqueda + notificaciones + usuario
- Cards con sombra suave, gradients sutiles
- Charts con recharts (área, barras, dona)
- Modales para detalle y formularios
- Toasts animados
- Responsive desde móvil
- Animaciones fade-in / slide-up
- Soporte dark mode en CSS (sin implementar UI completa)

## Próximos pasos (para producción)

1. Reemplazar `data.ts` por Prisma + PostgreSQL
2. Implementar auth real (JWT + cookies HttpOnly) en lugar de localStorage
3. Subir archivos a S3/R2 para documentos
4. Conectar facturación al SAT (CFDI 4.0)
5. Notificaciones por email/WhatsApp
6. Reportes exportables a Excel/PDF
7. Multi-sucursal
