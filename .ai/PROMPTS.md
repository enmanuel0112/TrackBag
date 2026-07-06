# Prompts

## Objetivo

Este archivo contiene prompts reutilizables para trabajar con IA dentro del proyecto TrackBag.

## Prompt base

```text
Actúa como un Senior Next.js Developer. Antes de generar código, revisa el contexto del proyecto TrackBag en la carpeta .ai. El proyecto debe ser únicamente Next.js con TypeScript. No uses backend separado, microservicios, Redis, mobile ni WebSockets. Mantén el código simple, limpio y funcional.
```

## Crear una pantalla

```text
Crea la pantalla [nombre] para TrackBag usando Next.js App Router, TypeScript y Tailwind CSS. Debe respetar la estructura definida en .ai/PROJECT_STRUCTURE.md y el estilo visual de .ai/UI_GUIDELINES.md.
```

## Crear un formulario

```text
Crea un formulario para [acción] usando TypeScript, validación con Zod y un diseño limpio. Debe mostrar errores por campo, estado de carga y mensaje de éxito.
```

## Crear endpoint API

```text
Crea el endpoint [método] [ruta] dentro de app/api. Debe validar los datos, verificar sesión cuando sea necesario, usar Prisma y retornar respuestas con el formato definido en .ai/CRUD.md.
```

## Crear autenticación

```text
Implementa autenticación para TrackBag con registro, login, logout, bcrypt, cookies HttpOnly y protección de rutas del dashboard usando middleware.ts. Sigue las reglas de .ai/AUTH.md.
```

## Crear CRUD de equipajes

```text
Implementa el CRUD completo de equipajes para TrackBag. Debe permitir crear, listar, ver, editar y eliminar equipajes. Cada equipaje debe pertenecer al usuario autenticado. Sigue .ai/CRUD.md y .ai/DATABASE.md.
```

## Revisar código

```text
Revisa este código y dime si cumple con la arquitectura, estructura y estándares definidos en la carpeta .ai. Señala problemas y propón una versión mejorada si es necesario.
```

## Refactorizar

```text
Refactoriza este código manteniendo la misma funcionalidad. Mejora legibilidad, separación de responsabilidades, validación, manejo de errores y consistencia con TrackBag.
```

## Crear modelo Prisma

```text
Crea o ajusta el modelo Prisma necesario para [funcionalidad]. Debe respetar el modelo de datos definido en .ai/DATABASE.md.
```

## Crear dashboard

```text
Crea un dashboard protegido para TrackBag con sidebar, header, cards de resumen y acceso al CRUD de equipajes. Debe ser responsive y visualmente limpio.
```
