import { NextResponse } from "next/server";
import { ZodError } from "zod";

export type FieldError = {
  field: string;
  message: string;
};

export function successResponse<T>(data: T, message = "Operacion realizada correctamente", status = 200) {
  return NextResponse.json(
    {
      success: true,
      data,
      message,
    },
    { status },
  );
}

export function errorResponse(message = "No se pudo completar la operacion", status = 400, errors: FieldError[] = []) {
  return NextResponse.json(
    {
      success: false,
      message,
      errors,
    },
    { status },
  );
}

export function zodFieldErrors(error: ZodError): FieldError[] {
  return error.issues.map((issue) => ({
    field: issue.path.join("."),
    message: issue.message,
  }));
}
