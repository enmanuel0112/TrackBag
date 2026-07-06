# TrackBag AI Harness

## Objetivo

Este archivo define el contexto principal del proyecto TrackBag para trabajar con asistentes de IA como Codex, Cursor, ChatGPT o Claude.

La IA debe entender que TrackBag es una aplicación web desarrollada únicamente con Next.js. El alcance actual es simple: registro de usuario, inicio de sesión, dashboard y CRUD de equipajes.

## Descripción del proyecto

TrackBag es una aplicación web para administrar el registro y seguimiento básico de equipajes. El sistema permite que un usuario se registre, inicie sesión y acceda a un dashboard donde puede gestionar equipajes mediante operaciones CRUD.

## Alcance actual

El proyecto debe incluir:

- Registro de usuarios.
- Inicio de sesión.
- Cierre de sesión.
- Dashboard protegido.
- CRUD de equipajes.
- Validación de formularios.
- Manejo de sesión.
- Diseño responsive.
- Persistencia en base de datos.

## Fuera de alcance

No implementar en esta versión:

- Aplicación móvil.
- Backend separado.
- Microservicios.
- WebSockets.
- Redis.
- Notificaciones push.
- RFID.
- Tracking en tiempo real.
- Arquitectura empresarial compleja.

## Stack principal

- Next.js con App Router.
- TypeScript.
- Tailwind CSS.
- Prisma ORM.
- SQLite para desarrollo o PostgreSQL si se despliega.
- bcrypt para contraseñas.
- JWT o sesión basada en cookies.
- Zod para validación.
- shadcn/ui opcional.

## Reglas para la IA

La IA debe:

- Mantener el proyecto simple.
- Usar solo Next.js.
- No crear backend externo.
- No introducir tecnologías innecesarias.
- Mantener código limpio y fácil de entender.
- Priorizar funcionalidad clara sobre complejidad.
- Respetar la estructura definida en PROJECT_STRUCTURE.md.
- Validar datos antes de guardar.
- Proteger las rutas del dashboard.

## Resultado esperado

Al finalizar, la aplicación debe permitir:

1. Registrar un usuario.
2. Iniciar sesión.
3. Entrar al dashboard.
4. Crear equipajes.
5. Listar equipajes.
6. Editar equipajes.
7. Eliminar equipajes.
8. Cerrar sesión.
