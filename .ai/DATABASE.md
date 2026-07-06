# Database

## Objetivo

Definir el modelo de datos básico para TrackBag.

## ORM

Usar Prisma ORM.

## Base de datos

Para desarrollo local se puede usar SQLite.

Para producción se recomienda PostgreSQL.

## Modelos principales

### User

Representa a un usuario registrado en el sistema.

Campos sugeridos:

```text
id
name
email
password
createdAt
updatedAt
```

Reglas:

- `email` debe ser único.
- `password` debe guardarse hasheado.

### Baggage

Representa un equipaje registrado por un usuario.

Campos sugeridos:

```text
id
code
passengerName
flightNumber
description
status
userId
createdAt
updatedAt
```

Reglas:

- `code` debe ser único.
- Cada equipaje pertenece a un usuario.
- Un usuario puede tener muchos equipajes.

## Estados de equipaje

```text
REGISTERED
CHECKED_IN
IN_TRANSIT
ARRIVED
DELIVERED
LOST
DAMAGED
```

## Prisma schema sugerido

```prisma
model User {
  id        String    @id @default(cuid())
  name      String
  email     String    @unique
  password  String
  baggage   Baggage[]
  createdAt DateTime  @default(now())
  updatedAt DateTime  @updatedAt
}

model Baggage {
  id            String        @id @default(cuid())
  code          String        @unique
  passengerName String
  flightNumber  String
  description   String?
  status        BaggageStatus @default(REGISTERED)
  userId        String
  user          User          @relation(fields: [userId], references: [id], onDelete: Cascade)
  createdAt     DateTime      @default(now())
  updatedAt     DateTime      @updatedAt
}

enum BaggageStatus {
  REGISTERED
  CHECKED_IN
  IN_TRANSIT
  ARRIVED
  DELIVERED
  LOST
  DAMAGED
}
```

## Reglas

- No eliminar datos de usuario sin considerar sus equipajes.
- El código del equipaje debe generarse automáticamente o validarse como único.
- Toda operación CRUD debe validar que el equipaje pertenece al usuario autenticado.
