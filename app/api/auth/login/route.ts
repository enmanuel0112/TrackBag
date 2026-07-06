import bcrypt from "bcryptjs";
import { prisma } from "@/lib/prisma";
import { errorResponse, successResponse, zodFieldErrors } from "@/lib/api-response";
import { sessionCookieOptions } from "@/lib/cookies";
import { createSessionToken, sessionCookieName } from "@/lib/session";
import { loginSchema } from "@/lib/validations";

const invalidLoginMessage = "No se pudo iniciar sesion. Verifica tus credenciales.";

export async function POST(request: Request) {
  try {
    const body = await request.json().catch(() => null);
    const parsed = loginSchema.safeParse(body);

    if (!parsed.success) {
      return errorResponse("Revisa los campos del formulario.", 422, zodFieldErrors(parsed.error));
    }

    const user = await prisma.user.findUnique({
      where: { email: parsed.data.email },
      select: {
        id: true,
        name: true,
        email: true,
        password: true,
      },
    });

    if (!user) {
      return errorResponse(invalidLoginMessage, 401);
    }

    const isValidPassword = await bcrypt.compare(parsed.data.password, user.password);

    if (!isValidPassword) {
      return errorResponse(invalidLoginMessage, 401);
    }

    const safeUser = {
      id: user.id,
      name: user.name,
      email: user.email,
    };
    const token = await createSessionToken({
      userId: user.id,
      email: user.email,
      name: user.name,
    });
    const response = successResponse({ user: safeUser }, "Sesion iniciada correctamente.");

    response.cookies.set(sessionCookieName, token, sessionCookieOptions());

    return response;
  } catch {
    return errorResponse("No se pudo iniciar sesion.", 500);
  }
}
