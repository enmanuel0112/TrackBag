# Coding Standards

## Objetivo

Definir las reglas de código para TrackBag.

## Lenguaje

Usar TypeScript en todo el proyecto.

## Principios

Aplicar:

- Clean Code.
- DRY.
- KISS.
- SOLID cuando aplique.
- Separación de responsabilidades.

## Reglas generales

- Usar nombres descriptivos.
- Evitar funciones demasiado largas.
- Evitar componentes gigantes.
- No duplicar lógica.
- No colocar lógica sensible en el cliente.
- Validar datos en el servidor.
- Manejar errores correctamente.

## Naming

### Componentes

Usar PascalCase.

```text
LoginForm
RegisterForm
BaggageTable
DashboardHeader
```

### Funciones

Usar camelCase.

```text
getCurrentUser
createBaggage
updateBaggage
```

### Archivos

Para componentes:

```text
LoginForm.tsx
BaggageTable.tsx
```

Para utilidades:

```text
auth.ts
prisma.ts
validations.ts
```

## Validación

Usar Zod para validar:

- Registro.
- Login.
- Crear equipaje.
- Editar equipaje.

## Manejo de errores

Nunca mostrar errores técnicos al usuario final.

Ejemplo correcto:

```text
No se pudo iniciar sesión. Verifica tus credenciales.
```

Ejemplo incorrecto:

```text
PrismaClientKnownRequestError P2002
```

## Comentarios

Comentar solo cuando el código no sea obvio.

No comentar cosas evidentes.

## Imports

Mantener imports limpios.

Eliminar imports no usados.

## Seguridad

- Nunca exponer password.
- Nunca enviar hash de password al frontend.
- Nunca confiar en datos enviados desde cliente.
