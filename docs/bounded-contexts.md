# Bounded Contexts - Sistema de Gestión de Consorcios

## Visión General

El sistema está organizado en 6 bounded contexts principales que encapsulan las diferentes responsabilidades del dominio de gestión de consorcios.

## 1. People Context (Personas)

**Responsabilidad**: Gestión de todas las personas involucradas en el consorcio.

### Entidades Principales:
- **Propietario**: Dueño legal de una o más unidades
  - Datos personales (nombre, DNI, contacto)
  - Unidades que posee
  - Porcentaje de participación en expensas
  - Estado (activo/inactivo)

- **Inquilino**: Persona que habita una unidad sin ser propietaria
  - Datos personales
  - Unidad que habita
  - Contrato de alquiler (fechas, monto)
  - Responsable de expensas (sí/no)

- **Empleado**: Personal del consorcio (portero, limpieza, mantenimiento)
  - Datos personales
  - Tipo de empleado
  - Horarios de trabajo
  - Salario y beneficios

- **Proveedor/Contratista**: Empresas o personas que brindan servicios
  - Datos de la empresa
  - Servicios que ofrece
  - Calificaciones y referencias
  - Datos fiscales

### Value Objects:
- PersonalData (nombre, DNI, teléfono, email)
- Address (dirección completa)
- ContactInfo (múltiples formas de contacto)

## 2. Property Context (Propiedades)

**Responsabilidad**: Gestión de la estructura física del consorcio.

### Entidades Principales:
- **Consorcio**: Entidad legal que agrupa edificios
  - Nombre y datos legales
  - CUIT/CUIL
  - Administrador responsable
  - Reglamento interno

- **Edificio**: Estructura física dentro del consorcio
  - Dirección
  - Cantidad de pisos
  - Servicios disponibles
  - Espacios comunes

- **Unidad**: Departamento, oficina o local individual
  - Número/identificación
  - Tipo (departamento, oficina, cochera, baulera)
  - Superficie
  - Porcentaje de participación en expensas

- **Espacio Común**: Áreas compartidas del edificio
  - Tipo (hall, terraza, gimnasio, etc.)
  - Capacidad
  - Horarios de uso
  - Reglas de uso

### Value Objects:
- UnitIdentifier (piso, departamento)
- Surface (metros cuadrados)
- ParticipationPercentage (% en expensas)

## 3. Billing Context (Facturación)

**Responsabilidad**: Gestión de expensas, pagos y finanzas del consorcio.

### Entidades Principales:
- **Expensa**: Liquidación mensual de gastos
  - Período (mes/año)
  - Conceptos incluidos
  - Monto total por unidad
  - Estado (pendiente, pagada, vencida)

- **Cupón**: Comprobante de pago individual
  - Número de cupón
  - Unidad asociada
  - Monto a pagar
  - Fecha de vencimiento
  - Código de barras/QR

- **Fondo de Reserva**: Dinero ahorrado para gastos extraordinarios
  - Saldo actual
  - Movimientos (ingresos/egresos)
  - Destino de los fondos

- **Concepto de Gasto**: Categorías de gastos del consorcio
  - Nombre del concepto
  - Tipo (ordinario/extraordinario)
  - Forma de distribución entre unidades

### Value Objects:
- Money (monto, moneda)
- Period (mes/año)
- PaymentStatus (estado del pago)

## 4. Work Orders Context (Órdenes de Trabajo)

**Responsabilidad**: Gestión de mantenimiento, reparaciones y trabajos en el consorcio.

### Entidades Principales:
- **Orden de Trabajo**: Solicitud de trabajo a realizar
  - Descripción del problema/trabajo
  - Prioridad (baja, media, alta, urgente)
  - Estado (pendiente, en progreso, completada)
  - Solicitante
  - Asignado a (empleado/proveedor)

- **Mantenimiento**: Trabajos preventivos programados
  - Tipo de mantenimiento
  - Frecuencia
  - Última ejecución
  - Próxima fecha programada

- **Reparación**: Trabajos correctivos por daños
  - Descripción del daño
  - Causa del problema
  - Materiales necesarios
  - Costo estimado

- **Presupuesto**: Cotización para trabajos
  - Proveedor
  - Detalle de trabajos
  - Materiales y mano de obra
  - Validez de la oferta

### Value Objects:
- Priority (nivel de prioridad)
- WorkStatus (estado del trabajo)
- EstimatedCost (costo estimado)

## 5. Communications Context (Comunicaciones)

**Responsabilidad**: Gestión de comunicación entre administración y residentes.

### Entidades Principales:
- **Notificación**: Mensaje dirigido a usuarios específicos
  - Destinatarios
  - Asunto y contenido
  - Fecha de envío
  - Estado de lectura

- **Tablero de Anuncios**: Comunicados generales del consorcio
  - Título del anuncio
  - Contenido
  - Fecha de publicación
  - Vigencia

- **Mensajería**: Comunicación bidireccional
  - Remitente y destinatario
  - Hilo de conversación
  - Archivos adjuntos

- **Alerta**: Notificaciones urgentes o importantes
  - Tipo de alerta
  - Nivel de urgencia
  - Canales de envío (email, SMS, push)

### Value Objects:
- MessageContent (asunto, cuerpo, adjuntos)
- DeliveryStatus (estado de entrega)
- AlertLevel (nivel de alerta)

## 6. Authorization Context (Autorización)

**Responsabilidad**: Gestión de usuarios, autenticación y autorización.

### Entidades Principales:
- **Usuario**: Cuenta de acceso al sistema
  - Credenciales de acceso
  - Persona asociada
  - Estado (activo/inactivo/bloqueado)
  - Último acceso

- **Rol**: Conjunto de permisos agrupados
  - Nombre del rol
  - Descripción
  - Permisos incluidos

- **Permiso**: Acción específica que se puede realizar
  - Nombre del permiso
  - Recurso al que aplica
  - Tipo de operación (crear, leer, actualizar, eliminar)

- **Sesión**: Sesión activa de usuario
  - Token de acceso
  - Fecha de inicio
  - Fecha de expiración
  - Dispositivo/IP

### Value Objects:
- Credentials (usuario, contraseña)
- Token (JWT token)
- Permission (recurso, acción)

## Roles del Sistema

1. **Administrador de Consorcio**: Acceso completo al sistema
2. **Admin**: Gestión operativa del consorcio
3. **Propietario**: Acceso a sus expensas y comunicaciones
4. **Inquilino**: Acceso limitado según configuración
5. **Proveedor/Contratista**: Acceso a órdenes de trabajo asignadas
6. **Empleado**: Acceso a tareas de mantenimiento/limpieza

## Interacciones entre Contextos

- **People ↔ Property**: Propietarios/inquilinos asociados a unidades
- **Property → Billing**: Unidades generan expensas según participación
- **People → Billing**: Personas responsables de pagar expensas
- **Property → WorkOrders**: Espacios requieren mantenimiento
- **People → WorkOrders**: Personas solicitan trabajos
- **Authorization**: Controla acceso a todos los contextos
- **Communications**: Notifica eventos de todos los contextos
