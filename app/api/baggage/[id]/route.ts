import { Prisma } from "@prisma/client";
import { errorResponse, successResponse, zodFieldErrors } from "@/lib/api-response";
import { getCurrentUser } from "@/lib/auth";
import { baggageSelect, getBaggageByIdForUser } from "@/lib/baggage";
import { prisma } from "@/lib/prisma";
import { baggageSchema } from "@/lib/validations";

type RouteContext = {
  params: {
    id: string;
  };
};

function isUniqueCodeError(error: unknown) {
  return error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2002";
}

export async function GET(_request: Request, { params }: RouteContext) {
  const user = await getCurrentUser();

  if (!user) {
    return errorResponse("Debes iniciar sesion.", 401);
  }

  const baggage = await getBaggageByIdForUser(params.id, user.id);

  if (!baggage) {
    return errorResponse("Equipaje no encontrado.", 404);
  }

  return successResponse({ baggage }, "Equipaje obtenido correctamente.");
}

export async function PUT(request: Request, { params }: RouteContext) {
  const user = await getCurrentUser();

  if (!user) {
    return errorResponse("Debes iniciar sesion.", 401);
  }

  try {
    const existingBaggage = await prisma.baggage.findFirst({
      where: { id: params.id, userId: user.id },
      select: { id: true },
    });

    if (!existingBaggage) {
      return errorResponse("Equipaje no encontrado.", 404);
    }

    const body = await request.json().catch(() => null);
    const parsed = baggageSchema.safeParse(body);

    if (!parsed.success) {
      return errorResponse("Revisa los campos del formulario.", 422, zodFieldErrors(parsed.error));
    }

    const baggage = await prisma.baggage.update({
      where: { id: existingBaggage.id },
      data: parsed.data,
      select: baggageSelect,
    });

    return successResponse({ baggage }, "Equipaje actualizado correctamente.");
  } catch (error) {
    if (isUniqueCodeError(error)) {
      return errorResponse("Ya existe un equipaje con este codigo.", 409, [
        { field: "code", message: "Ya existe un equipaje con este codigo." },
      ]);
    }

    return errorResponse("No se pudo actualizar el equipaje.", 500);
  }
}

export async function DELETE(_request: Request, { params }: RouteContext) {
  const user = await getCurrentUser();

  if (!user) {
    return errorResponse("Debes iniciar sesion.", 401);
  }

  const existingBaggage = await prisma.baggage.findFirst({
    where: { id: params.id, userId: user.id },
    select: { id: true },
  });

  if (!existingBaggage) {
    return errorResponse("Equipaje no encontrado.", 404);
  }

  await prisma.baggage.delete({
    where: { id: existingBaggage.id },
  });

  return successResponse(null, "Equipaje eliminado correctamente.");
}
