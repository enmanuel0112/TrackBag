import { jwtVerify, SignJWT, type JWTPayload } from "jose";

export const sessionCookieName = "trackbag_session";
export const sessionMaxAge = 60 * 60 * 24 * 7;

export type SessionPayloadData = {
  userId: string;
  email: string;
  name: string;
};

export type SessionPayload = JWTPayload & SessionPayloadData;

function getJwtSecret() {
  const secret = process.env.JWT_SECRET;

  if (!secret) {
    throw new Error("JWT_SECRET is required");
  }

  return new TextEncoder().encode(secret);
}

export async function createSessionToken(payload: SessionPayloadData) {
  return new SignJWT(payload)
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("7d")
    .sign(getJwtSecret());
}

export async function verifySessionToken(token?: string): Promise<SessionPayload | null> {
  if (!token) {
    return null;
  }

  try {
    const { payload } = await jwtVerify<SessionPayload>(token, getJwtSecret());

    if (!payload.userId || !payload.email || !payload.name) {
      return null;
    }

    return payload;
  } catch {
    return null;
  }
}
