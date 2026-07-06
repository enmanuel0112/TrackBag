# Authentication

## Objetivo

Definir cómo debe funcionar la autenticación de TrackBag.

## Funcionalidades

El sistema debe permitir:

- Registrar usuario.
- Iniciar sesión.
- Mantener sesión activa.
- Proteger rutas privadas.
- Cerrar sesión.

## Registro

Campos requeridos:

- Nombre.
- Correo electrónico.
- Contraseña.
- Confirmación de contraseña.

Reglas:

- El correo debe ser único.
- La contraseña debe guardarse hasheada.
- Nunca guardar contraseñas en texto plano.
- Validar los datos antes de crear el usuario.

## Login

Campos requeridos:

- Correo electrónico.
- Contraseña.

Reglas:

- Validar que el usuario exista.
- Comparar contraseña usando bcrypt.
- Si las credenciales son válidas, crear sesión.
- Redirigir al dashboard.

## Sesión

Se recomienda usar cookies HttpOnly para manejar la sesión.

La cookie debe:

- Ser HttpOnly.
- Ser segura en producción.
- Tener expiración.
- No exponer datos sensibles.

## Middleware

El archivo `middleware.ts` debe proteger:

```text
/dashboard
/dashboard/:path*
```

Si el usuario no tiene sesión, debe ser enviado a:

```text
/auth/login
```

## Logout

El cierre de sesión debe:

- Eliminar la cookie.
- Redirigir al login.

## Seguridad mínima

- Hash de contraseña con bcrypt.
- Validación con Zod.
- Cookie HttpOnly.
- Protección de rutas privadas.
- Mensajes de error genéricos en login.
