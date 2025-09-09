# Estructura de Internacionalización (i18n)

## Configuración General

El sistema soporta **Español** e **Inglés** como idiomas principales, con la posibilidad de agregar más idiomas en el futuro.

### Idiomas Soportados
- **es**: Español (idioma por defecto)
- **en**: Inglés

## Estructura de Archivos

```
libs/shared/i18n/
├── src/
│   ├── locales/
│   │   ├── es/
│   │   │   ├── common.json
│   │   │   ├── auth.json
│   │   │   ├── people.json
│   │   │   ├── property.json
│   │   │   ├── billing.json
│   │   │   ├── work-orders.json
│   │   │   ├── communications.json
│   │   │   └── validation.json
│   │   └── en/
│   │       ├── common.json
│   │       ├── auth.json
│   │       ├── people.json
│   │       ├── property.json
│   │       ├── billing.json
│   │       ├── work-orders.json
│   │       ├── communications.json
│   │       └── validation.json
│   ├── config/
│   │   └── i18n.config.ts
│   └── index.ts
```

## Namespaces por Bounded Context

### 1. Common (Elementos Comunes)
```json
{
  "buttons": {
    "save": "Guardar",
    "cancel": "Cancelar",
    "delete": "Eliminar",
    "edit": "Editar",
    "create": "Crear",
    "search": "Buscar",
    "filter": "Filtrar",
    "export": "Exportar",
    "import": "Importar",
    "back": "Volver",
    "next": "Siguiente",
    "previous": "Anterior",
    "confirm": "Confirmar",
    "close": "Cerrar"
  },
  "labels": {
    "name": "Nombre",
    "description": "Descripción",
    "date": "Fecha",
    "status": "Estado",
    "actions": "Acciones",
    "total": "Total",
    "amount": "Monto",
    "currency": "Moneda",
    "phone": "Teléfono",
    "email": "Email",
    "address": "Dirección"
  },
  "messages": {
    "success": "Operación exitosa",
    "error": "Ha ocurrido un error",
    "loading": "Cargando...",
    "noData": "No hay datos disponibles",
    "confirmDelete": "¿Está seguro que desea eliminar este elemento?",
    "unsavedChanges": "Tiene cambios sin guardar. ¿Desea continuar?"
  },
  "navigation": {
    "dashboard": "Tablero",
    "logout": "Cerrar Sesión",
    "profile": "Perfil",
    "settings": "Configuración"
  }
}
```

### 2. Auth (Autenticación)
```json
{
  "login": {
    "title": "Iniciar Sesión",
    "username": "Usuario",
    "password": "Contraseña",
    "rememberMe": "Recordarme",
    "forgotPassword": "¿Olvidó su contraseña?",
    "loginButton": "Ingresar"
  },
  "errors": {
    "invalidCredentials": "Usuario o contraseña incorrectos",
    "accountLocked": "Cuenta bloqueada",
    "sessionExpired": "Su sesión ha expirado"
  },
  "profile": {
    "changePassword": "Cambiar Contraseña",
    "currentPassword": "Contraseña Actual",
    "newPassword": "Nueva Contraseña",
    "confirmPassword": "Confirmar Contraseña"
  }
}
```

### 3. People (Personas)
```json
{
  "propietarios": {
    "title": "Propietarios",
    "create": "Nuevo Propietario",
    "edit": "Editar Propietario",
    "fields": {
      "dni": "DNI",
      "firstName": "Nombre",
      "lastName": "Apellido",
      "phone": "Teléfono",
      "email": "Email",
      "address": "Dirección",
      "units": "Unidades",
      "participationPercentage": "Porcentaje de Participación"
    }
  },
  "inquilinos": {
    "title": "Inquilinos",
    "create": "Nuevo Inquilino",
    "fields": {
      "contractStart": "Inicio de Contrato",
      "contractEnd": "Fin de Contrato",
      "rentAmount": "Monto de Alquiler",
      "responsibleForExpenses": "Responsable de Expensas"
    }
  },
  "empleados": {
    "title": "Empleados",
    "types": {
      "portero": "Portero",
      "limpieza": "Limpieza",
      "mantenimiento": "Mantenimiento",
      "administracion": "Administración"
    }
  },
  "proveedores": {
    "title": "Proveedores",
    "fields": {
      "companyName": "Razón Social",
      "cuit": "CUIT",
      "services": "Servicios",
      "rating": "Calificación"
    }
  }
}
```

### 4. Property (Propiedades)
```json
{
  "consorcios": {
    "title": "Consorcios",
    "create": "Nuevo Consorcio",
    "fields": {
      "name": "Nombre",
      "cuit": "CUIT",
      "address": "Dirección",
      "administrator": "Administrador",
      "regulations": "Reglamento"
    }
  },
  "edificios": {
    "title": "Edificios",
    "create": "Nuevo Edificio",
    "fields": {
      "floors": "Pisos",
      "unitsPerFloor": "Unidades por Piso",
      "commonAreas": "Espacios Comunes",
      "services": "Servicios"
    }
  },
  "unidades": {
    "title": "Unidades",
    "types": {
      "apartment": "Departamento",
      "office": "Oficina",
      "garage": "Cochera",
      "storage": "Baulera"
    },
    "fields": {
      "number": "Número",
      "floor": "Piso",
      "surface": "Superficie",
      "type": "Tipo",
      "participationPercentage": "Porcentaje de Participación"
    }
  }
}
```

### 5. Billing (Facturación)
```json
{
  "expensas": {
    "title": "Expensas",
    "create": "Nueva Liquidación",
    "fields": {
      "period": "Período",
      "dueDate": "Fecha de Vencimiento",
      "concepts": "Conceptos",
      "totalAmount": "Monto Total"
    },
    "status": {
      "pending": "Pendiente",
      "paid": "Pagada",
      "overdue": "Vencida",
      "partial": "Pago Parcial"
    }
  },
  "cupones": {
    "title": "Cupones de Pago",
    "generate": "Generar Cupones",
    "download": "Descargar",
    "fields": {
      "number": "Número",
      "unit": "Unidad",
      "amount": "Monto",
      "dueDate": "Vencimiento"
    }
  },
  "fondoReserva": {
    "title": "Fondo de Reserva",
    "balance": "Saldo Actual",
    "movements": "Movimientos",
    "deposit": "Depósito",
    "withdrawal": "Retiro"
  },
  "conceptos": {
    "title": "Conceptos de Gasto",
    "types": {
      "ordinary": "Ordinario",
      "extraordinary": "Extraordinario"
    },
    "distribution": {
      "equal": "Partes Iguales",
      "percentage": "Por Porcentaje",
      "surface": "Por Superficie"
    }
  }
}
```

### 6. Work Orders (Órdenes de Trabajo)
```json
{
  "ordenesTrabajos": {
    "title": "Órdenes de Trabajo",
    "create": "Nueva Orden",
    "fields": {
      "description": "Descripción",
      "priority": "Prioridad",
      "assignedTo": "Asignado a",
      "requestedBy": "Solicitado por",
      "estimatedCost": "Costo Estimado",
      "completionDate": "Fecha de Finalización"
    },
    "priority": {
      "low": "Baja",
      "medium": "Media",
      "high": "Alta",
      "urgent": "Urgente"
    },
    "status": {
      "pending": "Pendiente",
      "inProgress": "En Progreso",
      "completed": "Completada",
      "cancelled": "Cancelada"
    }
  },
  "mantenimiento": {
    "title": "Mantenimiento",
    "preventive": "Preventivo",
    "corrective": "Correctivo",
    "frequency": {
      "daily": "Diario",
      "weekly": "Semanal",
      "monthly": "Mensual",
      "quarterly": "Trimestral",
      "annual": "Anual"
    }
  },
  "presupuestos": {
    "title": "Presupuestos",
    "request": "Solicitar Presupuesto",
    "fields": {
      "supplier": "Proveedor",
      "validUntil": "Válido hasta",
      "materials": "Materiales",
      "labor": "Mano de Obra"
    }
  }
}
```

### 7. Communications (Comunicaciones)
```json
{
  "notificaciones": {
    "title": "Notificaciones",
    "create": "Nueva Notificación",
    "fields": {
      "recipients": "Destinatarios",
      "subject": "Asunto",
      "content": "Contenido",
      "sendDate": "Fecha de Envío"
    },
    "status": {
      "sent": "Enviada",
      "read": "Leída",
      "pending": "Pendiente"
    }
  },
  "tableroAnuncios": {
    "title": "Tablero de Anuncios",
    "create": "Nuevo Anuncio",
    "fields": {
      "title": "Título",
      "content": "Contenido",
      "publishDate": "Fecha de Publicación",
      "expiryDate": "Fecha de Vencimiento"
    }
  },
  "mensajeria": {
    "title": "Mensajería",
    "newMessage": "Nuevo Mensaje",
    "reply": "Responder",
    "forward": "Reenviar",
    "attachments": "Archivos Adjuntos"
  }
}
```

### 8. Validation (Validaciones)
```json
{
  "required": "Este campo es obligatorio",
  "email": "Debe ser un email válido",
  "phone": "Debe ser un teléfono válido",
  "dni": "Debe ser un DNI válido",
  "cuit": "Debe ser un CUIT válido",
  "minLength": "Debe tener al menos {{min}} caracteres",
  "maxLength": "No puede tener más de {{max}} caracteres",
  "numeric": "Debe ser un número",
  "positive": "Debe ser un número positivo",
  "percentage": "Debe ser un porcentaje válido (0-100)",
  "date": "Debe ser una fecha válida",
  "futureDate": "La fecha debe ser futura",
  "pastDate": "La fecha debe ser pasada"
}
```

## Configuración Técnica

### Frontend (React)
```typescript
// libs/shared/i18n/src/config/i18n.config.ts
import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

// Importar traducciones
import esCommon from '../locales/es/common.json';
import esAuth from '../locales/es/auth.json';
// ... más imports

const resources = {
  es: {
    common: esCommon,
    auth: esAuth,
    // ... más namespaces
  },
  en: {
    common: enCommon,
    auth: enAuth,
    // ... más namespaces
  }
};

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: 'es', // idioma por defecto
    fallbackLng: 'es',
    interpolation: {
      escapeValue: false
    },
    ns: ['common', 'auth', 'people', 'property', 'billing', 'work-orders', 'communications', 'validation'],
    defaultNS: 'common'
  });

export default i18n;
```

### Backend (NestJS)
```typescript
// Configuración para mensajes de error y respuestas del API
export const I18N_CONFIG = {
  fallbackLanguage: 'es',
  loaderOptions: {
    path: path.join(__dirname, '/i18n/'),
    watch: true,
  },
};
```

## Uso en Componentes

```typescript
// Ejemplo de uso en React
import { useTranslation } from 'react-i18next';

const PropietariosComponent = () => {
  const { t } = useTranslation(['people', 'common']);
  
  return (
    <div>
      <h1>{t('people:propietarios.title')}</h1>
      <button>{t('common:buttons.create')}</button>
    </div>
  );
};
```

## Monedas Soportadas

```json
{
  "currencies": {
    "ARS": {
      "symbol": "$",
      "name": "Peso Argentino",
      "code": "ARS"
    },
    "USD": {
      "symbol": "US$",
      "name": "Dólar Estadounidense",
      "code": "USD"
    }
  }
}
```
