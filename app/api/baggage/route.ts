import { Prisma } from "@prisma/client";
import { errorResponse, successResponse, zodFieldErrors } from "@/lib/api-response";
import { getCurrentUser } from "@/lib/auth";
import { baggageSelect, getBaggageForUser } from "@/lib/baggage";
import { prisma } from "@/lib/prisma";
import { baggageSchema } from "@/lib/validations";

function isUniqueCodeError(error: unknown) {
  return error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2002";
}

export async function GET() {
  const user = await getCurrentUser();

  if (!user) {
    return errorResponse("Debes iniciar sesion.", 401);
  }

  const baggage = await getBaggageForUser(user.id);
  return successResponse({ baggage }, "Equipajes obtenidos correctamente.");
}

export async function POST(request: Request) {
  const user = await getCurrentUser();

  if (!user) {
    return errorResponse("Debes iniciar sesion.", 401);
  }

  try {
    const body = await request.json().catch(() => null);
    const parsed = baggageSchema.safeParse(body);

    if (!parsed.success) {
      return errorResponse("Revisa los campos del formulario.", 422, zodFieldErrors(parsed.error));
    }

    const baggage = await prisma.baggage.create({
      data: {
        ...parsed.data,
        userId: user.id,
      },
      select: baggageSelect,
    });

    return successResponse({ baggage }, "Equipaje registrado correctamente.", 201);
  } catch (error) {
    if (isUniqueCodeError(error)) {
      return errorResponse("Ya existe un equipaje con este codigo.", 409, [
        { field: "code", message: "Ya existe un equipaje con este codigo." },
      ]);
    }

    return errorResponse("No se pudo registrar el equipaje.", 500);
  }
}
