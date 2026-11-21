# 🏋️‍♂️ Gym App API — Backend RESTful

Backend en **Node.js + Express + TypeScript** con arquitectura modular/hexagonal y persistencia con **Prisma ORM** sobre **PostgreSQL**. Proporciona autenticación segura con JWT, catálogo de ejercicios, gestión de rutinas/entrenamientos, favoritos y endpoints optimizados para aplicaciones móviles y web (como Ionic/Angular).

---

## 🛠️ Stack Tecnológico

- **Lenguaje:** TypeScript 5
- **Framework Web:** Express 4
- **ORM:** Prisma 6
- **Base de Datos:** PostgreSQL
- **Autenticación:** JWT (JSON Web Tokens) con rotación de Refresh Tokens y bcryptjs
- **Validación:** Zod
- **Documentación integrada:** Renderizador Markdown interactivo con Marked

---

## 📋 Requisitos Previos

1. **Node.js** (versión 18 o superior).
2. **npm** (incluido con Node.js).
3. **PostgreSQL** instalado y ejecutándose localmente (puerto por defecto: `5432`).

---

## 🚀 Pasos para Levantar el Proyecto desde Cero

### 1. Clonar o abrir el repositorio
Ubícate en la raíz del proyecto:
```bash
cd gym-appjose
```

### 2. Instalar dependencias
```bash
npm install
```

### 3. Configurar variables de entorno
Crea el archivo `.env` en la raíz (puedes basarte en `.env.example`):
```bash
cp .env.example .env
```

Asegúrate de configurar tus credenciales de PostgreSQL en `.env`:
```env
# Servidor
PORT=3000

# Base de Datos PostgreSQL
DB_HOST=localhost
DB_PORT=5432
DB_NAME=gym_db
DB_USER=tu_usuario_postgres
DB_PASSWORD=tu_password_postgres

# Autenticación JWT
JWT_ACCESS_SECRET=clave_secreta_jwt_para_desarrollo_local_gym_2026
```

### 4. Crear la base de datos local
Si aún no has creado la base de datos `gym_db`, créala en PostgreSQL (por ejemplo desde `psql` o pgAdmin):
```sql
CREATE DATABASE gym_db;
```

### 5. Generar cliente de Prisma y ejecutar migraciones
Aplica el esquema y las 7 migraciones de base de datos:
```bash
npm run prisma:generate
npm run prisma:migrate:deploy
```

### 6. Poblar datos iniciales (Seed de ejercicios)
Carga los 302 ejercicios preconfigurados con sus nombres traducidos, grupos musculares e instrucciones en español:
```bash
npm run seed
```

### 7. Iniciar el servidor en desarrollo
```bash
npm run dev
```

El servidor detectará tu IP local y mostrará en consola:
```text
========================================================
 🚀 BACKEND GYM APP ACTIVO Y LISTO PARA TU FRONTEND
========================================================
 💻 URL Local (Navegador):         http://localhost:3000
 📱 URL Red Local (Ionic / Móvil):   http://<TU_IP_LOCAL>:3000
 ⚡ Función con Todos los Datos:   http://localhost:3000/api/resumen-general
 🩺 Health Check:                  http://localhost:3000/api/health
 📚 Documentación Interactiva:     http://localhost:3000/docs
========================================================
```

---

## 🧪 Pruebas de Integración de Endpoints

Para verificar automáticamente que todos los endpoints (auth, ejercicios, rutinas, favoritos, docs y resumen general) funcionan correctamente contra la base de datos, ejecuta:

```bash
npm run test:endpoints
```

---

## 📱 Cómo Conectar tu Frontend (Ionic / Angular)

En tu proyecto frontend (en su carpeta independiente):

### 1. Configurar la URL Base (`baseUrl`)
Edita tu archivo de entorno (por ejemplo `src/environments/environment.ts`):

- **Si pruebas en el navegador web de tu PC:**
  ```typescript
  export const environment = {
    production: false,
    apiUrl: 'http://localhost:3000/api'
  };
  ```

- **Si pruebas en un dispositivo móvil físico (vía Wi-Fi) o emulador:**
  ```typescript
  export const environment = {
    production: false,
    // Reemplaza con la IP de tu PC en la red local mostrada por el servidor
    apiUrl: 'http://192.168.1.XX:3000/api'
  };
  ```

### 2. Usuario de Prueba Precargado
Puedes utilizar estas credenciales para probar el inicio de sesión inmediatamente:
- **Email:** `demo@gymapp.com`
- **Contraseña:** `passwordSeguro123`

---

## 📚 Endpoints Disponibles

### Públicos
| Método | Endpoint | Descripción |
| :--- | :--- | :--- |
| `GET` | `/api/health` | Estado del servidor |
| `GET` | `/api/attribution` | Información de licencia y autores de ejercicios |
| `POST` | `/api/auth/register` | Registro de nuevo usuario (devuelve tokens) |
| `POST` | `/api/auth/login` | Inicio de sesión (devuelve tokens) |
| `POST` | `/api/auth/refresh` | Rotación y refresco de Access Token |
| `GET` | `/api/resumen-general` | **Nueva función:** Todos los datos (perfil, métricas, rutina de hoy, historial, progreso y tips) |
| `GET` | `/docs` | Documentación interactiva en HTML |

### Protegidos (`Authorization: Bearer <accessToken>`)
| Método | Endpoint | Descripción |
| :--- | :--- | :--- |
| `GET` | `/api/users/me` | Perfil del usuario actual |
| `PATCH` | `/api/users/me` | Actualizar unidad preferida (`kg` o `lb`) |
| `GET` | `/api/exercises` | Listado paginado de ejercicios con filtros (`muscle`, `equipment`, etc.) |
| `GET` | `/api/exercises/:slug` | Detalle de un ejercicio por su slug |
| `GET` | `/api/exercises/filters` | Lista de músculos y equipamientos disponibles |
| `GET` | `/api/favorites` | Ejercicios marcados como favoritos por el usuario |
| `POST` | `/api/favorites` | Agregar ejercicio a favoritos (`{ exerciseId }`) |
| `DELETE` | `/api/favorites/:exerciseId` | Quitar ejercicio de favoritos |
| `GET` | `/api/favorites/:exerciseId/status` | Saber si un ejercicio es favorito |
| `POST` | `/api/workouts/sessions` | Iniciar nueva sesión de entrenamiento |
| `GET` | `/api/workouts/dashboard` | Resumen de racha, entrenamientos y estadísticas |
| `POST` | `/api/workouts/sessions/:sessionId/exercises` | Agregar ejercicio a la sesión |
| `POST` | `/api/workouts/sessions/:sessionId/sets` | Registrar serie realizada |
| `PATCH` | `/api/workouts/sessions/:sessionId/finish` | Finalizar sesión de entrenamiento |

---

## 🗂️ Estructura del Proyecto

```text
gym-appjose/
├── docs/                   # Documentación técnica en Markdown de cada módulo
├── prisma/
│   ├── migrations/         # 7 migraciones de base de datos
│   ├── seed/               # Script de carga inicial (302 ejercicios)
│   └── schema.prisma       # Definición de modelos de datos
├── scripts/
│   └── test-endpoints.ts   # Suite de pruebas automatizadas de integración
├── src/
│   ├── modules/
│   │   ├── exercises/      # Módulo de catálogo de ejercicios
│   │   ├── favorites/      # Módulo de favoritos
│   │   ├── overview/       # Módulo con la función general con todos los datos
│   │   ├── users/          # Módulo de autenticación y usuarios
│   │   └── workouts/       # Módulo de sesiones y registro de series
│   ├── shared/             # Configuración, cliente Prisma, errores y middleware
│   └── server.ts           # Punto de entrada y arranque del servidor
├── .env.example            # Plantilla de variables de entorno
├── package.json            # Scripts y dependencias
└── tsconfig.json           # Configuración de TypeScript
```
