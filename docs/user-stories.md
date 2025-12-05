# Historias de Usuario - Sistema de Cobranza

Este documento contiene todas las historias de usuario del sistema de cobranza, organizadas por rol y épica.

## Índice

- [Admin](#admin)
  - [Sincronización de Datos](#sincronización-de-datos)
  - [Conciliación de Pagos](#conciliación-de-pagos)
- [Vendedor](#vendedor)
  - [Gestión de Acceso](#gestión-de-acceso-vendedor)
  - [Consulta de Cartera](#consulta-de-cartera)
  - [Registro de Cobros](#registro-de-cobros)
- [Gerente](#gerente)
  - [Gestión de Acceso](#gestión-de-acceso-gerente)
  - [Dashboard (KPIs)](#dashboard-kpis)
  - [Dashboard (Rendimiento)](#dashboard-rendimiento)
  - [Dashboard (Auditoría)](#dashboard-auditoría)

---

## Admin

### Sincronización de Datos

#### HU-ADMIN-001: Subir Excel de Cuentas por Cobrar

**Como** Administrador  
**Quiero** un panel web simple para subir mi Excel de Cuentas por Cobrar  
**Para que** los vendedores vean la data actualizada

**Criterios de Aceptación:**
- [ ] El administrador puede acceder a un panel web dedicado
- [ ] El panel permite seleccionar y subir archivos Excel (.xlsx, .xls)
- [ ] El sistema valida el formato del archivo antes de procesarlo
- [ ] El sistema muestra el progreso de la carga
- [ ] Una vez procesado, los datos están disponibles para los vendedores
- [ ] El sistema muestra un resumen de registros cargados/actualizados
- [ ] Se registra la fecha y hora de la última sincronización

**Notas Técnicas:**
- **Estructura del Excel (Columnas identificadas):**
  - `nombre`: Nombre del Cliente (ej. AGRO-ACERO M Y M CA)
  - `N° Doc`: Número de Factura (ej. 2947, C269)
  - `Fecha`: Fecha de Emisión (ej. 10/1/2025)
  - `Días Crédito`: Días de crédito otorgados (ej. 15, 25)
  - `Días Vencido`: Días tras el vencimiento (ej. 0, 21)
  - `Vencimiento`: Descripción del estado (ej. Vence Hoy, No Vencido)
  - `SALDO`: Monto pendiente (ej. 1,032.40)
- Validar tipos de datos para cada columna
- Implementar procesamiento por lotes para archivos grandes
- Considerar manejo de duplicados y actualizaciones (usar `N° Doc` como identificador único de factura)

---

### Conciliación de Pagos

#### HU-ADMIN-002: Notificación Automática de Pagos

**Como** Administración  
**Quiero** recibir un correo automático instantáneo cuando un vendedor registra un pago, con todo el detalle  
**Para** acelerar la conciliación

**Criterios de Aceptación:**
- [ ] Al registrar un pago, se envía automáticamente un correo
- [ ] El correo incluye: vendedor, cliente, factura, monto, método de pago, referencia
- [ ] El correo se envía en tiempo real (máximo 1 minuto de retraso)
- [ ] El correo incluye fecha y hora del registro
- [ ] Si el pago es en Bs, incluye la tasa de cambio utilizada
- [ ] El sistema registra el envío exitoso del correo

**Notas Técnicas:**
- Configurar servicio de email (SMTP, SendGrid, etc.)
- Implementar cola de emails para garantizar entrega
- Plantilla de email profesional y clara

---

## Vendedor

### Gestión de Acceso (Vendedor)

#### HU-VEND-001: Login en App Móvil

**Como** Vendedor  
**Quiero** ingresar con un usuario y contraseña a la App Móvil  
**Para** acceder de forma segura a mi cartera

**Criterios de Aceptación:**
- [ ] La app muestra una pantalla de login al iniciar
- [ ] El vendedor puede ingresar usuario y contraseña
- [ ] El sistema valida las credenciales
- [ ] Si las credenciales son correctas, se accede a la app
- [ ] Si son incorrectas, se muestra un mensaje de error claro
- [ ] La sesión se mantiene activa (no requiere login cada vez)
- [ ] Existe opción para cerrar sesión

**Notas Técnicas:**
- Implementar autenticación con Clerk (ya integrado)
- Almacenar token de sesión de forma segura
- Implementar refresh token para sesiones largas

---

### Consulta de Cartera

#### HU-VEND-002: Ver Lista de Clientes Asignados

**Como** Vendedor  
**Al iniciar sesión, quiero** ver la lista de mis clientes asignados  
**Para** planificar mi ruta de cobranza

**Criterios de Aceptación:**
- [ ] Al iniciar sesión, se muestra la lista de clientes del vendedor
- [ ] Cada cliente muestra: nombre, RIF, saldo pendiente total
- [ ] La lista está ordenada (por defecto por nombre)
- [ ] Se muestra indicador visual de clientes con facturas vencidas
- [ ] La lista se actualiza con los datos más recientes del servidor

**Notas Técnicas:**
- Implementar endpoint para obtener clientes por vendedor
- Considerar paginación si hay muchos clientes
- Implementar caché local para acceso offline

---

#### HU-VEND-003: Buscar Cliente por Nombre o RIF

**Como** Vendedor  
**Quiero** poder buscar un cliente por nombre o RIF  
**Para** encontrarlo rápidamente

**Criterios de Aceptación:**
- [ ] Existe un campo de búsqueda en la lista de clientes
- [ ] La búsqueda funciona por nombre (parcial, case-insensitive)
- [ ] La búsqueda funciona por RIF (parcial)
- [ ] Los resultados se filtran en tiempo real mientras se escribe
- [ ] Si no hay resultados, se muestra un mensaje claro
- [ ] Se puede limpiar la búsqueda fácilmente

**Notas Técnicas:**
- Implementar búsqueda local (en datos ya cargados)
- Considerar debounce para optimizar rendimiento

---

#### HU-VEND-004: Ver Detalle de Cliente y Facturas

**Como** Vendedor  
**Al seleccionar un cliente, quiero** ver su información de contacto y su lista de facturas pendientes (con Nro., Fecha, Saldo Pendiente)  
**Para** conocer el estado de su cuenta

**Criterios de Aceptación:**
- [ ] Al tocar un cliente, se abre la pantalla de detalle
- [ ] Se muestra: nombre completo, RIF, teléfono, dirección, email
- [ ] Se muestra la lista de facturas pendientes
- [ ] Cada factura muestra: número, fecha de emisión, monto original, saldo pendiente
- [ ] Las facturas están ordenadas por fecha (más antiguas primero)
- [ ] Se indica visualmente las facturas vencidas
- [ ] Se muestra el total de saldo pendiente del cliente

**Notas Técnicas:**
- Implementar endpoint para obtener detalle de cliente
- Calcular días de vencimiento en el frontend
- Considerar mostrar historial de pagos

---

### Registro de Cobros

#### HU-VEND-005: Registrar Pago sobre Factura

**Como** Vendedor  
**Quiero** seleccionar una factura y registrar un pago (parcial o total) sobre ella  
**Para** actualizar el saldo del cliente

**Criterios de Aceptación:**
- [ ] Desde el detalle de factura, existe botón "Registrar Pago"
- [ ] Se puede ingresar el monto del pago
- [ ] El sistema valida que el monto no exceda el saldo pendiente
- [ ] Se puede registrar pago parcial o total
- [ ] El sistema muestra el nuevo saldo después del pago
- [ ] Se confirma el registro antes de guardarlo

**Notas Técnicas:**
- Validar montos en frontend y backend
- Actualizar saldo en tiempo real
- Considerar manejo de concurrencia (múltiples pagos simultáneos)

---

#### HU-VEND-006: Seleccionar Método de Pago y Referencia

**Como** Vendedor  
**Al registrar un pago, quiero** seleccionar el método (Efectivo $, Zelle, Pago Móvil Bs) e ingresar una referencia  
**Para** documentar correctamente el cobro

**Criterios de Aceptación:**
- [ ] Se muestra lista de métodos de pago: Efectivo $, Zelle, Pago Móvil Bs
- [ ] El vendedor debe seleccionar un método obligatoriamente
- [ ] Se puede ingresar número de referencia (opcional para Efectivo)
- [ ] Para Zelle y Pago Móvil, la referencia es obligatoria
- [ ] El sistema valida el formato de la referencia según el método
- [ ] Se guarda el método y referencia con el pago

**Notas Técnicas:**
- Implementar validaciones específicas por método de pago
- Considerar agregar foto de comprobante en futuras versiones

---

#### HU-VEND-007: Conversión Automática de Bs a USD

**Como** Vendedor  
**Si el pago es en Bs, quiero** que la app consulte la tasa BCV del día para calcular la conversión  
**Para** registrar el equivalente en dólares

**Criterios de Aceptación:**
- [ ] Al seleccionar "Pago Móvil Bs", se consulta automáticamente la tasa BCV
- [ ] Se muestra la tasa del día claramente
- [ ] El vendedor ingresa el monto en Bs
- [ ] El sistema calcula y muestra el equivalente en USD
- [ ] Se guardan ambos montos (Bs y USD) y la tasa utilizada
- [ ] Si no se puede obtener la tasa, se muestra error y no se permite continuar

**Notas Técnicas:**
- Integrar API del BCV o servicio alternativo confiable
- Cachear tasa del día para evitar múltiples consultas
- Considerar fallback si API no está disponible

---

## Gerente

### Gestión de Acceso (Gerente)

#### HU-GER-001: Login en Aplicación Web

**Como** Gerente  
**Quiero** ingresar con mi usuario y contraseña a la Aplicación Web  
**Para** acceder a los dashboards

**Criterios de Aceptación:**
- [ ] La web muestra pantalla de login
- [ ] El gerente puede ingresar usuario y contraseña
- [ ] El sistema valida las credenciales y el rol
- [ ] Solo usuarios con rol "Gerente" pueden acceder
- [ ] Si las credenciales son correctas, se redirige al dashboard
- [ ] La sesión se mantiene activa
- [ ] Existe opción para cerrar sesión

**Notas Técnicas:**
- Implementar autenticación web (puede ser Clerk también)
- Validar rol en backend
- Implementar protección de rutas por rol

---

### Dashboard (KPIs)

#### HU-GER-002: Ver KPIs Principales

**Como** Gerente  
**Al entrar a la web, quiero** ver un Dashboard con los KPIs principales: Monto Total Cobrado (Hoy/Mes), Total Cartera Pendiente, y % de Cartera Vencida  
**Para** tener una visión general del negocio

**Criterios de Aceptación:**
- [ ] Al iniciar sesión, se muestra el dashboard principal
- [ ] Se muestra "Monto Total Cobrado Hoy" en USD
- [ ] Se muestra "Monto Total Cobrado Este Mes" en USD
- [ ] Se muestra "Total Cartera Pendiente" en USD
- [ ] Se muestra "% de Cartera Vencida" con indicador visual
- [ ] Los datos se actualizan automáticamente
- [ ] Se puede refrescar manualmente

**Notas Técnicas:**
- Implementar endpoints para cada KPI
- Considerar caché para optimizar rendimiento
- Implementar gráficos visuales atractivos

---

### Dashboard (Rendimiento)

#### HU-GER-003: Ver Ranking de Vendedores

**Como** Gerente  
**Quiero** ver un ranking de Vendedores para saber quién ha cobrado más (en $ y en Bs)  
**Para** evaluar el desempeño del equipo

**Criterios de Aceptación:**
- [ ] Se muestra tabla/lista de vendedores ordenada por monto cobrado
- [ ] Cada vendedor muestra: nombre, monto cobrado en USD, monto cobrado en Bs
- [ ] Se puede filtrar por período (hoy, semana, mes)
- [ ] Se puede ordenar por USD o Bs
- [ ] Se muestra indicador visual del top 3
- [ ] Se muestra número de pagos registrados por vendedor

**Notas Técnicas:**
- Implementar endpoint con filtros de fecha
- Considerar paginación si hay muchos vendedores
- Implementar gráfico de barras para visualización

---

### Dashboard (Auditoría)

#### HU-GER-004: Ver Feed de Últimos Pagos

**Como** Gerente  
**Quiero** ver un "feed" de los últimos pagos registrados por todos los vendedores  
**Para** monitorear la actividad en tiempo real

**Criterios de Aceptación:**
- [ ] Se muestra lista de los últimos pagos (ej: últimos 50)
- [ ] Cada pago muestra: fecha/hora, vendedor, cliente, factura, monto, método
- [ ] Los pagos están ordenados por fecha/hora (más recientes primero)
- [ ] Se actualiza automáticamente cuando hay nuevos pagos
- [ ] Se puede filtrar por vendedor
- [ ] Se puede filtrar por método de pago
- [ ] Se puede hacer clic en un pago para ver más detalles

**Notas Técnicas:**
- Implementar endpoint de pagos recientes con filtros
- Considerar WebSockets o polling para actualizaciones en tiempo real
- Implementar paginación infinita o "load more"

---

## Resumen de Épicas

| Épica | Rol | Historias |
|-------|-----|-----------|
| Sincronización de Datos | Admin | 1 |
| Conciliación de Pagos | Admin | 1 |
| Gestión de Acceso | Vendedor | 1 |
| Consulta de Cartera | Vendedor | 3 |
| Registro de Cobros | Vendedor | 3 |
| Gestión de Acceso | Gerente | 1 |
| Dashboard (KPIs) | Gerente | 1 |
| Dashboard (Rendimiento) | Gerente | 1 |
| Dashboard (Auditoría) | Gerente | 1 |
| **TOTAL** | | **13** |

## Priorización Sugerida

### Sprint 1 - Fundamentos (2 semanas)
1. HU-VEND-001: Login en App Móvil
2. HU-VEND-002: Ver Lista de Clientes Asignados
3. HU-VEND-004: Ver Detalle de Cliente y Facturas
4. HU-ADMIN-001: Subir Excel de Cuentas por Cobrar

### Sprint 2 - Registro de Cobros (2 semanas)
5. HU-VEND-005: Registrar Pago sobre Factura
6. HU-VEND-006: Seleccionar Método de Pago y Referencia
7. HU-VEND-007: Conversión Automática de Bs a USD
8. HU-ADMIN-002: Notificación Automática de Pagos

### Sprint 3 - Dashboard Gerencial (2 semanas)
9. HU-GER-001: Login en Aplicación Web
10. HU-GER-002: Ver KPIs Principales
11. HU-GER-003: Ver Ranking de Vendedores
12. HU-GER-004: Ver Feed de Últimos Pagos

### Sprint 4 - Mejoras y Búsqueda (1 semana)
13. HU-VEND-003: Buscar Cliente por Nombre o RIF

## Notas de Implementación

### Arquitectura Sugerida
- **App Móvil**: React Native (ya iniciado)
- **Web Admin/Gerente**: React o Next.js
- **Backend**: Node.js/Express o Python/Django
- **Base de Datos**: PostgreSQL
- **Autenticación**: Clerk (ya integrado en mobile)
- **Email**: SendGrid o similar
- **API BCV**: Integración con servicio de tasas

### Consideraciones Técnicas
- Implementar sincronización offline para vendedores
- Manejar concurrencia en pagos
- Validaciones robustas en frontend y backend
- Auditoría completa de todas las operaciones
- Backup automático de datos
- Encriptación de datos sensibles
