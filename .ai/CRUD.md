# CRUD Requirements

## Objetivo

Definir el CRUD principal del proyecto TrackBag.

## Recurso principal

El CRUD principal será de equipajes.

## Campos del equipaje

```text
code
passengerName
flightNumber
description
status
```

## Operaciones requeridas

### Crear equipaje

Ruta sugerida:

```text
/dashboard/baggage/new
```

Endpoint sugerido:

```text
POST /api/baggage
```

Debe permitir registrar un equipaje asociado al usuario autenticado.

### Listar equipajes

Ruta sugerida:

```text
/dashboard/baggage
```

Endpoint sugerido:

```text
GET /api/baggage
```

Debe listar solo los equipajes del usuario autenticado.

### Ver detalle

Ruta sugerida:

```text
/dashboard/baggage/[id]
```

Endpoint sugerido:

```text
GET /api/baggage/[id]
```

Debe mostrar la información completa del equipaje.

### Editar equipaje

Ruta sugerida:

```text
/dashboard/baggage/[id]/edit
```

Endpoint sugerido:

```text
PUT /api/baggage/[id]
```

Debe permitir modificar los datos del equipaje.

### Eliminar equipaje

Endpoint sugerido:

```text
DELETE /api/baggage/[id]
```

Debe pedir confirmación antes de eliminar.

## Validaciones

- El código es requerido.
- El nombre del pasajero es requerido.
- El número de vuelo es requerido.
- El estado debe pertenecer al enum permitido.
- El usuario solo puede editar o eliminar sus propios equipajes.

## Respuestas API

Formato recomendado:

```json
{
  "success": true,
  "data": {},
  "message": "Operación realizada correctamente"
}
```

Formato de error:

```json
{
  "success": false,
  "message": "No se pudo completar la operación",
  "errors": []
}
```
