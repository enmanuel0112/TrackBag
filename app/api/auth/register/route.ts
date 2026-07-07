import bcrypt from "bcryptjs";
import { prisma } from "@/lib/prisma";
import { errorResponse, successResponse, zodFieldErrors } from "@/lib/api-response";
import { sessionCookieOptions } from "@/lib/cookies";
import { createSessionToken, sessionCookieName } from "@/lib/session";
import { registerSchema } from "@/lib/validations";

// Endpoint para registrar un nuevo usuario en TrackBag.
export async function POST(request: Request) {
  try {
    // Parsea el cuerpo de la peticion y valida los datos del formulario de registro.
    const body = await request.json().catch(() => null);
    const parsed = registerSchema.safeParse(body);

    if (!parsed.success) {
      return errorResponse("Revisa los campos del formulario.", 422, zodFieldErrors(parsed.error));
    }

    const existingUser = await prisma.user.findUnique({
      where: { email: parsed.data.email },
      select: { id: true },
    });

    if (existingUser) {
      return errorResponse("Este correo ya esta registrado.", 409, [
        { field: "email", message: "Este correo ya esta registrado." },
      ]);
    }

    const hashedPassword = await bcrypt.hash(parsed.data.password, 10);
    const user = await prisma.user.create({
      data: {
        name: parsed.data.name,
        email: parsed.data.email,
        password: hashedPassword,
      },
      select: {
        id: true,
        name: true,
        email: true,
      },
    });

    const token = await createSessionToken({
      userId: user.id,
      email: user.email,
      name: user.name,
    });
    const response = successResponse({ user }, "Registro completado correctamente.", 201);

    response.cookies.set(sessionCookieName, token, sessionCookieOptions());

    return response;
  } catch {
    return errorResponse("No se pudo registrar el usuario.", 500);
  }
}
