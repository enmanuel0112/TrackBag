# Frontend Guidelines

## Objetivo

Definir las reglas del frontend para TrackBag usando Next.js, TypeScript y Tailwind CSS.

## Stack

- Next.js App Router.
- React.
- TypeScript.
- Tailwind CSS.
- shadcn/ui opcional.
- React Hook Form opcional.
- Zod para validaciones.

## Páginas principales

```text
/
/auth/login
/auth/register
/dashboard
/dashboard/baggage
/dashboard/baggage/new
/dashboard/baggage/[id]
/dashboard/baggage/[id]/edit
```

## Reglas de UI

- El diseño debe ser limpio y moderno.
- Usar componentes reutilizables.
- Evitar duplicación de formularios.
- Mostrar estados de carga.
- Mostrar mensajes de error.
- Mostrar confirmaciones cuando una acción sea exitosa.
- El dashboard debe tener navegación clara.

## Componentes sugeridos

```text
components/auth/LoginForm.tsx
components/auth/RegisterForm.tsx
components/dashboard/DashboardSidebar.tsx
components/dashboard/DashboardHeader.tsx
components/baggage/BaggageForm.tsx
components/baggage/BaggageTable.tsx
components/baggage/DeleteBaggageButton.tsx
```

## Dashboard

El dashboard debe mostrar:

- Bienvenida al usuario.
- Total de equipajes registrados.
- Acceso rápido al CRUD.
- Tabla o cards de equipajes recientes.

## CRUD de equipajes

Cada equipaje debe mostrar:

- Código o identificador.
- Nombre del pasajero.
- Número de vuelo.
- Estado.
- Fecha de registro.
- Acciones: ver, editar y eliminar.

## Estados visuales

Usar badges para los estados del equipaje:

- REGISTERED.
- CHECKED_IN.
- IN_TRANSIT.
- ARRIVED.
- DELIVERED.
- LOST.
- DAMAGED.

## Buenas prácticas

- Usar nombres descriptivos.
- Separar formularios de páginas.
- No colocar consultas complejas dentro de componentes visuales.
- Mantener componentes pequeños.
- Evitar lógica duplicada.
