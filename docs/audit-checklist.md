# Checklist de Auditoría - Sistema de Gestión de Consorcios

## Objetivo

Registrar **quién**, **qué** y **cuándo** para todas las operaciones de alta, actualización y eliminación en el sistema.

## Entidades Base de Auditoría

### AuditableEntity (Entidad Base)
```typescript
export abstract class AuditableEntity {
  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  @DeleteDateColumn()
  deletedAt?: Date;

  @Column({ nullable: true })
  createdBy?: string; // ID del usuario

  @Column({ nullable: true })
  updatedBy?: string; // ID del usuario

  @Column({ nullable: true })
  deletedBy?: string; // ID del usuario
}
```

### AuditLog (Registro de Auditoría)
```typescript
export class AuditLog {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  entityName: string; // Nombre de la entidad (ej: "Propietario")

  @Column()
  entityId: string; // ID de la entidad afectada

  @Column()
  action: AuditAction; // CREATE, UPDATE, DELETE

  @Column('json', { nullable: true })
  oldValues?: Record<string, any>; // Valores anteriores

  @Column('json', { nullable: true })
  newValues?: Record<string, any>; // Valores nuevos

  @Column()
  userId: string; // Usuario que realizó la acción

  @Column()
  userEmail: string; // Email del usuario

  @Column()
  ipAddress: string; // IP desde donde se realizó la acción

  @Column({ nullable: true })
  userAgent?: string; // Navegador/dispositivo

  @CreateDateColumn()
  timestamp: Date;

  @Column({ nullable: true })
  reason?: string; // Motivo del cambio (opcional)
}

export enum AuditAction {
  CREATE = 'CREATE',
  UPDATE = 'UPDATE',
  DELETE = 'DELETE',
  LOGIN = 'LOGIN',
  LOGOUT = 'LOGOUT',
  PASSWORD_CHANGE = 'PASSWORD_CHANGE'
}
```

## Entidades que Requieren Auditoría

### ✅ Contexto People
- [x] **Propietario**: Cambios en datos personales, unidades asignadas
- [x] **Inquilino**: Cambios en contrato, datos personales
- [x] **Empleado**: Cambios en datos laborales, horarios
- [x] **Proveedor**: Cambios en datos de empresa, servicios

### ✅ Contexto Property
- [x] **Consorcio**: Cambios en datos legales, administrador
- [x] **Edificio**: Cambios en estructura, servicios
- [x] **Unidad**: Cambios en tipo, superficie, porcentaje participación
- [x] **Espacio Común**: Cambios en reglas de uso, capacidad

### ✅ Contexto Billing
- [x] **Expensa**: Creación, modificación, liquidación
- [x] **Cupón**: Generación, anulación
- [x] **Fondo de Reserva**: Movimientos de dinero
- [x] **Concepto de Gasto**: Cambios en distribución, montos

### ✅ Contexto Work Orders
- [x] **Orden de Trabajo**: Creación, asignación, cambios de estado
- [x] **Mantenimiento**: Programación, ejecución
- [x] **Presupuesto**: Creación, aprobación, rechazo

### ✅ Contexto Communications
- [x] **Notificación**: Envío, lectura
- [x] **Anuncio**: Publicación, modificación
- [x] **Mensaje**: Envío, respuesta

### ✅ Contexto Authorization
- [x] **Usuario**: Creación, cambios de rol, bloqueo
- [x] **Sesión**: Login, logout
- [x] **Rol**: Cambios en permisos
- [x] **Permiso**: Asignación, revocación

## Implementación Técnica

### 1. Decorador de Auditoría
```typescript
// libs/shared/infrastructure/src/decorators/auditable.decorator.ts
export function Auditable(entityName: string) {
  return function (target: any) {
    // Registrar la entidad para auditoría automática
    AuditRegistry.register(entityName, target);
  };
}
```

### 2. Interceptor de Auditoría
```typescript
// libs/shared/infrastructure/src/interceptors/audit.interceptor.ts
@Injectable()
export class AuditInterceptor implements NestInterceptor {
  constructor(private auditService: AuditService) {}

  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    const request = context.switchToHttp().getRequest();
    const user = request.user;
    const ip = request.ip;
    const userAgent = request.headers['user-agent'];

    return next.handle().pipe(
      tap((data) => {
        // Registrar la acción en el log de auditoría
        this.auditService.log({
          user,
          ip,
          userAgent,
          action: this.getActionFromContext(context),
          data
        });
      })
    );
  }
}
```

### 3. Subscriber de TypeORM
```typescript
// libs/shared/infrastructure/src/subscribers/audit.subscriber.ts
@EventSubscriber()
export class AuditSubscriber implements EntitySubscriberInterface {
  constructor(private auditService: AuditService) {}

  afterInsert(event: InsertEvent<any>) {
    this.auditService.logEntityChange({
      action: AuditAction.CREATE,
      entity: event.entity,
      entityName: event.metadata.name,
      newValues: event.entity
    });
  }

  afterUpdate(event: UpdateEvent<any>) {
    this.auditService.logEntityChange({
      action: AuditAction.UPDATE,
      entity: event.entity,
      entityName: event.metadata.name,
      oldValues: event.databaseEntity,
      newValues: event.entity
    });
  }

  afterSoftRemove(event: SoftRemoveEvent<any>) {
    this.auditService.logEntityChange({
      action: AuditAction.DELETE,
      entity: event.entity,
      entityName: event.metadata.name,
      oldValues: event.entity
    });
  }
}
```

## Campos Obligatorios por Acción

### CREATE (Alta)
- ✅ **Quién**: `createdBy` (ID del usuario)
- ✅ **Qué**: Entidad creada y todos sus valores
- ✅ **Cuándo**: `createdAt` (timestamp automático)
- ✅ **Dónde**: `ipAddress` y `userAgent`

### UPDATE (Actualización)
- ✅ **Quién**: `updatedBy` (ID del usuario)
- ✅ **Qué**: Campos modificados (antes y después)
- ✅ **Cuándo**: `updatedAt` (timestamp automático)
- ✅ **Dónde**: `ipAddress` y `userAgent`
- ✅ **Por qué**: `reason` (opcional, para cambios importantes)

### DELETE (Eliminación)
- ✅ **Quién**: `deletedBy` (ID del usuario)
- ✅ **Qué**: Entidad eliminada y sus valores
- ✅ **Cuándo**: `deletedAt` (timestamp automático)
- ✅ **Dónde**: `ipAddress` y `userAgent`
- ✅ **Por qué**: `reason` (obligatorio para eliminaciones)

## Configuración de Retención

### Políticas de Retención
- **Logs de Auditoría**: 7 años (requerimiento legal)
- **Datos de Sesión**: 1 año
- **Cambios de Configuración**: Permanente
- **Datos Financieros**: 10 años

### Archivado Automático
```typescript
// Configuración de archivado automático
export const AUDIT_RETENTION_CONFIG = {
  auditLogs: {
    retentionYears: 7,
    archiveAfterMonths: 12
  },
  sessionLogs: {
    retentionYears: 1,
    archiveAfterMonths: 6
  },
  financialAudits: {
    retentionYears: 10,
    archiveAfterMonths: 24
  }
};
```

## Reportes de Auditoría

### 1. Reporte de Actividad por Usuario
- Acciones realizadas en un período
- Entidades modificadas
- Horarios de actividad

### 2. Reporte de Cambios por Entidad
- Historial completo de una entidad específica
- Comparación de valores entre fechas
- Usuarios que realizaron cambios

### 3. Reporte de Seguridad
- Intentos de acceso fallidos
- Cambios de permisos
- Actividad sospechosa

### 4. Reporte de Cumplimiento
- Verificación de trazabilidad completa
- Identificación de gaps en auditoría
- Métricas de integridad de datos

## Alertas de Auditoría

### Alertas Automáticas
- ✅ **Eliminación masiva**: Más de 10 registros eliminados por un usuario
- ✅ **Cambios fuera de horario**: Modificaciones entre 22:00 y 06:00
- ✅ **Cambios críticos**: Modificación de datos financieros importantes
- ✅ **Acceso desde IP nueva**: Usuario accede desde IP no reconocida
- ✅ **Cambios de permisos**: Modificación de roles o permisos

### Configuración de Notificaciones
```typescript
export const AUDIT_ALERTS_CONFIG = {
  massiveDeletion: {
    threshold: 10,
    recipients: ['admin@consorcio.com'],
    severity: 'HIGH'
  },
  afterHoursChanges: {
    timeRange: { start: '22:00', end: '06:00' },
    recipients: ['security@consorcio.com'],
    severity: 'MEDIUM'
  },
  financialChanges: {
    entities: ['Expensa', 'FondoReserva'],
    recipients: ['admin@consorcio.com', 'contador@consorcio.com'],
    severity: 'HIGH'
  }
};
```

## Verificación de Integridad

### Checksums de Datos
- ✅ Hash MD5 de registros críticos
- ✅ Verificación periódica de integridad
- ✅ Detección de modificaciones no autorizadas

### Backup de Auditoría
- ✅ Backup diario de logs de auditoría
- ✅ Almacenamiento en ubicación separada
- ✅ Verificación de integridad de backups

## Cumplimiento Legal

### Normativas Aplicables
- ✅ **Ley de Protección de Datos Personales** (Argentina)
- ✅ **Código Civil y Comercial** (Consorcios)
- ✅ **Normativas contables** (Registros financieros)

### Documentación Requerida
- ✅ Políticas de auditoría documentadas
- ✅ Procedimientos de retención de datos
- ✅ Procesos de respuesta a incidentes
- ✅ Capacitación del personal en auditoría
