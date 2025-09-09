# Matriz de Rutas y Roles - Sistema de Gestión de Consorcios

## Roles del Sistema

| Rol | Código | Descripción |
|-----|--------|-------------|
| Administrador de Consorcio | ADMIN_CONSORCIO | Acceso completo al sistema, configuración global |
| Admin | ADMIN | Gestión operativa del consorcio |
| Propietario | PROPIETARIO | Acceso a información de sus unidades |
| Inquilino | INQUILINO | Acceso limitado según configuración |
| Proveedor/Contratista | PROVEEDOR | Acceso a órdenes de trabajo asignadas |
| Empleado | EMPLEADO | Acceso a tareas de mantenimiento/limpieza |

## Matriz de Permisos por Ruta

### Autenticación y Perfil
| Ruta | ADMIN_CONSORCIO | ADMIN | PROPIETARIO | INQUILINO | PROVEEDOR | EMPLEADO |
|------|-----------------|-------|-------------|-----------|-----------|----------|
| `/auth/login` | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| `/auth/logout` | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| `/profile` | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| `/profile/edit` | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| `/profile/change-password` | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |

### Dashboard
| Ruta | ADMIN_CONSORCIO | ADMIN | PROPIETARIO | INQUILINO | PROVEEDOR | EMPLEADO |
|------|-----------------|-------|-------------|-----------|-----------|----------|
| `/dashboard` | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| `/dashboard/admin` | ✅ | ✅ | ❌ | ❌ | ❌ | ❌ |
| `/dashboard/financial` | ✅ | ✅ | ❌ | ❌ | ❌ | ❌ |

### Gestión de Consorcios
| Ruta | ADMIN_CONSORCIO | ADMIN | PROPIETARIO | INQUILINO | PROVEEDOR | EMPLEADO |
|------|-----------------|-------|-------------|-----------|-----------|----------|
| `/consorcios` | ✅ | 👁️ | ❌ | ❌ | ❌ | ❌ |
| `/consorcios/create` | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ |
| `/consorcios/:id/edit` | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ |
| `/consorcios/:id/delete` | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ |

### Gestión de Edificios
| Ruta | ADMIN_CONSORCIO | ADMIN | PROPIETARIO | INQUILINO | PROVEEDOR | EMPLEADO |
|------|-----------------|-------|-------------|-----------|-----------|----------|
| `/edificios` | ✅ | ✅ | 👁️ | 👁️ | ❌ | ❌ |
| `/edificios/create` | ✅ | ✅ | ❌ | ❌ | ❌ | ❌ |
| `/edificios/:id/edit` | ✅ | ✅ | ❌ | ❌ | ❌ | ❌ |
| `/edificios/:id/delete` | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ |

### Gestión de Unidades
| Ruta | ADMIN_CONSORCIO | ADMIN | PROPIETARIO | INQUILINO | PROVEEDOR | EMPLEADO |
|------|-----------------|-------|-------------|-----------|-----------|----------|
| `/unidades` | ✅ | ✅ | 🔒 | 🔒 | ❌ | ❌ |
| `/unidades/create` | ✅ | ✅ | ❌ | ❌ | ❌ | ❌ |
| `/unidades/:id/edit` | ✅ | ✅ | ❌ | ❌ | ❌ | ❌ |
| `/unidades/:id/delete` | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ |

### Gestión de Personas
| Ruta | ADMIN_CONSORCIO | ADMIN | PROPIETARIO | INQUILINO | PROVEEDOR | EMPLEADO |
|------|-----------------|-------|-------------|-----------|-----------|----------|
| `/propietarios` | ✅ | ✅ | 🔒 | ❌ | ❌ | ❌ |
| `/propietarios/create` | ✅ | ✅ | ❌ | ❌ | ❌ | ❌ |
| `/propietarios/:id/edit` | ✅ | ✅ | 🔒 | ❌ | ❌ | ❌ |
| `/inquilinos` | ✅ | ✅ | 🔒 | 🔒 | ❌ | ❌ |
| `/inquilinos/create` | ✅ | ✅ | ❌ | ❌ | ❌ | ❌ |
| `/inquilinos/:id/edit` | ✅ | ✅ | 🔒 | 🔒 | ❌ | ❌ |
| `/empleados` | ✅ | ✅ | ❌ | ❌ | ❌ | 👁️ |
| `/empleados/create` | ✅ | ✅ | ❌ | ❌ | ❌ | ❌ |
| `/proveedores` | ✅ | ✅ | ❌ | ❌ | 👁️ | ❌ |
| `/proveedores/create` | ✅ | ✅ | ❌ | ❌ | ❌ | ❌ |

### Expensas y Facturación
| Ruta | ADMIN_CONSORCIO | ADMIN | PROPIETARIO | INQUILINO | PROVEEDOR | EMPLEADO |
|------|-----------------|-------|-------------|-----------|-----------|----------|
| `/expensas` | ✅ | ✅ | 🔒 | 🔒 | ❌ | ❌ |
| `/expensas/create` | ✅ | ✅ | ❌ | ❌ | ❌ | ❌ |
| `/expensas/:id/edit` | ✅ | ✅ | ❌ | ❌ | ❌ | ❌ |
| `/expensas/:id/liquidar` | ✅ | ✅ | ❌ | ❌ | ❌ | ❌ |
| `/cupones` | ✅ | ✅ | 🔒 | 🔒 | ❌ | ❌ |
| `/cupones/:id/download` | ✅ | ✅ | 🔒 | 🔒 | ❌ | ❌ |
| `/fondo-reserva` | ✅ | ✅ | 👁️ | ❌ | ❌ | ❌ |
| `/morosidad` | ✅ | ✅ | ❌ | ❌ | ❌ | ❌ |

### Órdenes de Trabajo
| Ruta | ADMIN_CONSORCIO | ADMIN | PROPIETARIO | INQUILINO | PROVEEDOR | EMPLEADO |
|------|-----------------|-------|-------------|-----------|-----------|----------|
| `/ordenes-trabajo` | ✅ | ✅ | 🔒 | 🔒 | 🔒 | 🔒 |
| `/ordenes-trabajo/create` | ✅ | ✅ | ✅ | ✅ | ❌ | ❌ |
| `/ordenes-trabajo/:id/edit` | ✅ | ✅ | 🔒 | 🔒 | 🔒 | 🔒 |
| `/ordenes-trabajo/:id/assign` | ✅ | ✅ | ❌ | ❌ | ❌ | ❌ |
| `/ordenes-trabajo/:id/complete` | ✅ | ✅ | ❌ | ❌ | ✅ | ✅ |
| `/mantenimiento` | ✅ | ✅ | ❌ | ❌ | 🔒 | ✅ |
| `/presupuestos` | ✅ | ✅ | ❌ | ❌ | ✅ | ❌ |

### Comunicaciones
| Ruta | ADMIN_CONSORCIO | ADMIN | PROPIETARIO | INQUILINO | PROVEEDOR | EMPLEADO |
|------|-----------------|-------|-------------|-----------|-----------|----------|
| `/notificaciones` | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| `/notificaciones/create` | ✅ | ✅ | ❌ | ❌ | ❌ | ❌ |
| `/tablero-anuncios` | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| `/tablero-anuncios/create` | ✅ | ✅ | ❌ | ❌ | ❌ | ❌ |
| `/mensajeria` | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |

### Administración del Sistema
| Ruta | ADMIN_CONSORCIO | ADMIN | PROPIETARIO | INQUILINO | PROVEEDOR | EMPLEADO |
|------|-----------------|-------|-------------|-----------|-----------|----------|
| `/usuarios` | ✅ | ✅ | ❌ | ❌ | ❌ | ❌ |
| `/usuarios/create` | ✅ | ✅ | ❌ | ❌ | ❌ | ❌ |
| `/roles` | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ |
| `/configuracion` | ✅ | ✅ | ❌ | ❌ | ❌ | ❌ |
| `/auditoria` | ✅ | ✅ | ❌ | ❌ | ❌ | ❌ |

## Leyenda

- ✅ **Acceso Completo**: Puede ver, crear, editar y eliminar
- 👁️ **Solo Lectura**: Puede ver pero no modificar
- 🔒 **Acceso Restringido**: Solo puede acceder a sus propios datos
- ❌ **Sin Acceso**: No puede acceder a la ruta

## Reglas de Acceso Restringido

### Propietarios (🔒)
- **Unidades**: Solo sus propias unidades
- **Expensas**: Solo expensas de sus unidades
- **Cupones**: Solo cupones de sus unidades
- **Órdenes de Trabajo**: Solo las que creó o afectan sus unidades
- **Propietarios**: Solo su propio perfil

### Inquilinos (🔒)
- **Unidades**: Solo la unidad que habita
- **Expensas**: Solo si es responsable de pago
- **Cupones**: Solo si es responsable de pago
- **Órdenes de Trabajo**: Solo las que creó
- **Inquilinos**: Solo su propio perfil

### Proveedores (🔒)
- **Órdenes de Trabajo**: Solo las asignadas a él
- **Mantenimiento**: Solo trabajos asignados
- **Presupuestos**: Solo los que él creó

### Empleados (🔒)
- **Órdenes de Trabajo**: Solo las asignadas a él
- **Mantenimiento**: Trabajos de su área (limpieza, portería, etc.)

## Configuración de Middleware de Autorización

```typescript
// Ejemplo de configuración de rutas protegidas
const routePermissions = {
  '/dashboard/admin': ['ADMIN_CONSORCIO', 'ADMIN'],
  '/consorcios/create': ['ADMIN_CONSORCIO'],
  '/expensas/:id/liquidar': ['ADMIN_CONSORCIO', 'ADMIN'],
  '/usuarios': ['ADMIN_CONSORCIO', 'ADMIN'],
  // ... más configuraciones
};
```
