# Sistema de Gestión de Consorcios

Sistema integral para la administración de consorcios de edificios, desarrollado con arquitectura DDD (Domain-Driven Design) en un monorepo Nx.

## 🏗️ Arquitectura

- **Backend**: NestJS + TypeORM + PostgreSQL
- **Frontend**: React + TailwindCSS + Zustand
- **Monorepo**: Nx Workspace
- **Autenticación**: JWT
- **Base de Datos**: PostgreSQL
- **Contenedores**: Docker + Docker Compose

## 🎯 Bounded Contexts

El sistema está organizado en 6 contextos delimitados:

1. **People**: Gestión de propietarios, inquilinos, empleados y proveedores
2. **Property**: Gestión de consorcios, edificios y unidades
3. **Billing**: Liquidación de expensas, cupones y fondo de reserva
4. **Work Orders**: Órdenes de trabajo, mantenimiento y presupuestos
5. **Communications**: Notificaciones, anuncios y mensajería
6. **Authorization**: Usuarios, roles, permisos y sesiones

## 🚀 Inicio Rápido

### Prerrequisitos

- Node.js 18+
- PostgreSQL 14+
- Docker (opcional)

### Instalación

1. **Clonar el repositorio**
   ```bash
   git clone <repository-url>
   cd edificios
   ```

2. **Instalar dependencias**
   ```bash
   npm install
   ```

3. **Configurar variables de entorno**
   ```bash
   cp .env.example .env
   # Editar .env con tus configuraciones
   ```

4. **Configurar base de datos**
   ```bash
   # Crear base de datos PostgreSQL
   createdb edificios
   
   # Las migraciones se ejecutan automáticamente en desarrollo
   ```

5. **Ejecutar la aplicación**
   ```bash
   # Backend (API)
   nx serve api
   
   # Frontend (cuando esté configurado)
   nx serve web
   ```

## 📁 Estructura del Proyecto

```
edificios/
├── apps/
│   ├── api/                    # Backend NestJS
│   └── web/                    # Frontend React (próximamente)
├── libs/
│   ├── shared/                 # Código compartido
│   │   ├── domain/            # Entidades y value objects compartidos
│   │   ├── infrastructure/    # Infraestructura compartida
│   │   └── application/       # Casos de uso compartidos
│   ├── people/                # Contexto People
│   ├── property/              # Contexto Property
│   ├── billing/               # Contexto Billing
│   ├── work-orders/           # Contexto Work Orders
│   ├── comms/                 # Contexto Communications
│   └── authz/                 # Contexto Authorization
├── docs/                      # Documentación
└── docker/                    # Configuraciones Docker
```

## 🔧 Comandos Disponibles

```bash
# Desarrollo
nx serve api                   # Ejecutar API en modo desarrollo
nx test api                    # Ejecutar tests del API
nx lint api                    # Linter del API

# Build
nx build api                   # Build de producción del API

# Tests
nx test                        # Ejecutar todos los tests
nx test:watch                  # Tests en modo watch
nx test:coverage               # Tests con coverage

# Linting
nx lint                        # Lint de todo el workspace
nx format                      # Formatear código

# Base de datos
nx migration:generate          # Generar nueva migración
nx migration:run              # Ejecutar migraciones pendientes
```

## 🎭 Roles del Sistema

- **Administrador de Consorcio**: Acceso completo al sistema
- **Admin**: Gestión operativa del consorcio
- **Propietario**: Acceso a información de sus unidades
- **Inquilino**: Acceso limitado según configuración
- **Proveedor/Contratista**: Acceso a órdenes de trabajo asignadas
- **Empleado**: Acceso a tareas de mantenimiento/limpieza

## 🌍 Internacionalización

El sistema soporta múltiples idiomas:
- **Español** (por defecto)
- **Inglés**

## 💰 Monedas Soportadas

- **ARS**: Peso Argentino
- **USD**: Dólar Estadounidense

## 📊 Auditoría

Todas las operaciones críticas son auditadas registrando:
- **Quién**: Usuario que realizó la acción
- **Qué**: Entidad y campos modificados
- **Cuándo**: Timestamp de la operación
- **Dónde**: IP y dispositivo del usuario

## 🔒 Seguridad

- Autenticación JWT
- Autorización basada en roles (RBAC)
- Encriptación de contraseñas con bcrypt
- Validación de entrada con class-validator
- Rate limiting en endpoints críticos

## 🐳 Docker

```bash
# Desarrollo con Docker Compose
docker-compose up -d

# Solo base de datos
docker-compose up -d postgres

# Build de producción
docker build -t edificios-api .
```

## 📚 Documentación

- [Bounded Contexts](./docs/bounded-contexts.md)
- [Matriz de Rutas y Roles](./docs/routes-roles-matrix.md)
- [Estructura i18n](./docs/i18n-structure.md)
- [Checklist de Auditoría](./docs/audit-checklist.md)

## 🧪 Testing

```bash
# Unit tests
nx test

# E2E tests
nx e2e api-e2e

# Coverage
nx test --coverage
```

## 📈 CI/CD

El proyecto incluye workflows de GitHub Actions para:
- **CI**: Lint, tests, build en cada PR
- **Staging**: Deploy automático en push a `develop`
- **Production**: Deploy manual en push a `main`

## 🤝 Contribución

1. Fork del proyecto
2. Crear feature branch (`git checkout -b feature/nueva-funcionalidad`)
3. Commit de cambios (`git commit -am 'Agregar nueva funcionalidad'`)
4. Push al branch (`git push origin feature/nueva-funcionalidad`)
5. Crear Pull Request

## 📄 Licencia

Este proyecto está bajo la Licencia MIT. Ver el archivo [LICENSE](LICENSE) para más detalles.

## 📞 Soporte

Para soporte técnico o consultas:
- Email: soporte@edificios.com
- Issues: [GitHub Issues](https://github.com/tu-usuario/edificios/issues)

## 🗺️ Roadmap

### MVP (v1.0)
- [x] Estructura base del proyecto
- [x] Bounded contexts definidos
- [ ] Módulos de backend implementados
- [ ] Frontend React
- [ ] Autenticación y autorización
- [ ] Gestión de expensas básica

### v1.1
- [ ] Notificaciones por email
- [ ] Reportes avanzados
- [ ] API móvil

### v2.0
- [ ] Integración con sistemas de pago
- [ ] Portal de proveedores
- [ ] Dashboard analítico avanzado
