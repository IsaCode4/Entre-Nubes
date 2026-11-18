import jwt from "jsonwebtoken";

export const SESSION_COOKIE = "session";
const SESSION_MAX_AGE = 60 * 60 * 8; // 8 horas

export type SessionPayload = {
  sub: number;
  email: string;
  name: string;
  role: "admin" | "user";
};

function getSecret(): string {
  const secret = process.env["JWT_SECRET_KEY"];
  if (!secret) throw new Error("JWT_SECRET_KEY no está definida en el .env");
  return secret;
}

export function signSession(payload: SessionPayload): string {
  return jwt.sign(payload, getSecret(), { expiresIn: SESSION_MAX_AGE });
}

export function verifySession(token: string | undefined): SessionPayload | null {
  if (!token) return null;
  try {
    return jwt.verify(token, getSecret()) as unknown as SessionPayload;
  } catch {
    return null;
  }
}

/** Lee la cookie de sesión de una petición y devuelve el usuario, o null si no hay sesión válida. */
export function getSession(req: Request): SessionPayload | null {
  const cookieHeader = req.headers.get("cookie") ?? "";
  const token = cookieHeader
    .split(";")
    .map((c) => c.trim())
    .find((c) => c.startsWith(`${SESSION_COOKIE}=`))
    ?.slice(SESSION_COOKIE.length + 1);
  return verifySession(token ? decodeURIComponent(token) : undefined);
}

export const sessionCookieOptions = {
  httpOnly: true,
  sameSite: "lax" as const,
  secure: process.env.NODE_ENV === "production",
  path: "/",
  maxAge: SESSION_MAX_AGE,
};
