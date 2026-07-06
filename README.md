# TrackBag

TrackBag es una aplicacion web construida con Next.js para registrar usuarios, iniciar sesion y administrar equipajes desde un dashboard protegido.

## Stack

- Next.js App Router
- TypeScript
- Tailwind CSS
- Prisma ORM
- SQLite para desarrollo
- bcryptjs para hash de contrasenas
- jose para sesion con JWT en cookie HttpOnly
- Zod para validaciones

## Funcionalidades

- Registro de usuario
- Login y logout
- Sesion con cookie HttpOnly
- Dashboard protegido
- CRUD completo de equipajes
- Validacion de formularios
- Manejo de errores
- UI responsive

## Requisitos

- Node.js 20 o superior
- npm

## Instalacion

Instala las dependencias:

```bash
npm install
```

Crea el archivo `.env` desde `.env.example` si no existe:

```bash
cp .env.example .env
```

En Windows PowerShell:

```powershell
Copy-Item .env.example .env
```

Variables requeridas:

```env
DATABASE_URL="file:./dev.db"
JWT_SECRET="change-this-secret-before-production"
APP_URL="http://localhost:3000"
```

## Base de datos

Inicializa SQLite y genera Prisma Client:

```bash
npm run db:init
```

El archivo de desarrollo se crea en:

```text
prisma/dev.db
```

Tambien existe el comando oficial de Prisma:

```bash
npm run db:push:prisma
```

Si `prisma db push` falla por el schema engine local, usa `npm run db:init`, que inicializa las tablas con Prisma Client.

## Ejecutar en desarrollo

```bash
npm run dev
```

Abre:

```text
http://localhost:3000
```

## Ejecutar en produccion local

Genera la build:

```bash
npm run build
```

Inicia el servidor:

```bash
npm run start
```

## Scripts disponibles

```bash
npm run dev              # servidor de desarrollo
npm run build            # genera Prisma Client y build de Next.js
npm run start            # inicia la build de produccion
npm run typecheck        # revisa TypeScript
npm run lint             # revisa ESLint
npm run db:init          # genera Prisma Client e inicializa SQLite
npm run db:push          # alias de db:init
npm run db:push:prisma   # ejecuta prisma db push
npm run db:studio        # abre Prisma Studio
```

## Rutas principales

```text
/                              Pagina publica
/auth/login                    Login
/auth/register                 Registro
/dashboard                     Dashboard protegido
/dashboard/baggage             Lista de equipajes
/dashboard/baggage/new         Crear equipaje
/dashboard/baggage/[id]        Detalle de equipaje
/dashboard/baggage/[id]/edit   Editar equipaje
```

## Rutas API

```text
POST   /api/auth/register
POST   /api/auth/login
POST   /api/auth/logout
GET    /api/baggage
POST   /api/baggage
GET    /api/baggage/[id]
PUT    /api/baggage/[id]
DELETE /api/baggage/[id]
```

## Modelos

### User

- id
- name
- email
- password
- createdAt
- updatedAt

### Baggage

- id
- code
- ownerName
- flightNumber
- origin
- destination
- status
- description
- userId
- createdAt
- updatedAt

Estados permitidos:

```text
REGISTERED
CHECKED_IN
IN_TRANSIT
ARRIVED
DELIVERED
LOST
DAMAGED
```

## Estructura

```text
app/                Paginas y rutas API de Next.js
components/         Componentes reutilizables
lib/                Prisma, auth, validaciones y utilidades
prisma/             Schema y base SQLite local
scripts/            Scripts de soporte del proyecto
middleware.ts       Proteccion de rutas privadas
.ai/                Documentacion de contexto del proyecto
```

## Verificacion

Antes de entregar o subir cambios, ejecuta:

```bash
npm run db:init
npm run typecheck
npm run lint
npm run build
```
