import { sessionMaxAge } from "@/lib/session";

export function sessionCookieOptions() {
  return {
    httpOnly: true,
    secure: process.env.APP_URL?.startsWith("https://") ?? false,
    sameSite: "lax" as const,
    maxAge: sessionMaxAge,
    path: "/",
  };
}

export function expiredSessionCookieOptions() {
  return {
    httpOnly: true,
    secure: process.env.APP_URL?.startsWith("https://") ?? false,
    sameSite: "lax" as const,
    expires: new Date(0),
    path: "/",
  };
}
