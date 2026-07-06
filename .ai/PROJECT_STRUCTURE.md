# Project Structure

## Objetivo

Este archivo define la estructura recomendada para el proyecto TrackBag usando únicamente Next.js.

## Estructura base

```text
TrackBag/
├── app/
│   ├── auth/
│   │   ├── login/
│   │   │   └── page.tsx
│   │   └── register/
│   │       └── page.tsx
│   │
│   ├── dashboard/
│   │   ├── page.tsx
│   │   ├── baggage/
│   │   │   ├── page.tsx
│   │   │   ├── new/
│   │   │   │   └── page.tsx
│   │   │   └── [id]/
│   │   │       ├── page.tsx
│   │   │       └── edit/
│   │   │           └── page.tsx
│   │   └── layout.tsx
│   │
│   ├── api/
│   │   ├── auth/
│   │   │   ├── login/
│   │   │   │   └── route.ts
│   │   │   ├── register/
│   │   │   │   └── route.ts
│   │   │   └── logout/
│   │   │       └── route.ts
│   │   └── baggage/
│   │       ├── route.ts
│   │       └── [id]/
│   │           └── route.ts
│   │
│   ├── layout.tsx
│   ├── page.tsx
│   └── globals.css
│
├── components/
│   ├── auth/
│   ├── dashboard/
│   ├── baggage/
│   └── ui/
│
├── lib/
│   ├── prisma.ts
│   ├── auth.ts
│   ├── validations.ts
│   └── utils.ts
│
├── prisma/
│   └── schema.prisma
│
├── middleware.ts
├── package.json
├── tailwind.config.ts
├── tsconfig.json
└── .ai/
```

## Reglas de organización

- Las páginas viven dentro de `app/`.
- Las rutas API viven dentro de `app/api/`.
- Los componentes reutilizables viven en `components/`.
- La configuración de Prisma vive en `lib/prisma.ts`.
- Las validaciones viven en `lib/validations.ts`.
- La lógica de autenticación vive en `lib/auth.ts`.
- No colocar lógica de base de datos directamente dentro de componentes visuales.

## Convenciones de carpetas

### app/auth

Contiene las pantallas públicas de autenticación.

### app/dashboard

Contiene todas las pantallas privadas.

### app/api

Contiene endpoints internos del mismo proyecto Next.js.

### components

Contiene componentes reutilizables por módulo.

### lib

Contiene lógica compartida, utilidades y configuración.

### prisma

Contiene el esquema de base de datos.
