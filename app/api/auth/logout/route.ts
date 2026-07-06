import { successResponse } from "@/lib/api-response";
import { expiredSessionCookieOptions } from "@/lib/cookies";
import { sessionCookieName } from "@/lib/session";

export async function POST() {
  const response = successResponse(null, "Sesion cerrada correctamente.");

  response.cookies.set(sessionCookieName, "", expiredSessionCookieOptions());

  return response;
}
