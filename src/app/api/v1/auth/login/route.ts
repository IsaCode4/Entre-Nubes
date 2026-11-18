import { NextResponse } from "next/server";
import { errorFromUnknown, errorResponse } from "@/app/lib/api/response";
import { loginSchema } from "@/app/lib/schemas/auth";
import { AuthError, authService, toPublicUser, toSession } from "@/app/lib/services/auth.service";
import { SESSION_COOKIE, sessionCookieOptions, signSession } from "@/app/lib/auth/session";

export async function POST(req: Request) {
  try {
    const input = loginSchema.parse(await req.json());
    const user = await authService.login(input);

    const res = NextResponse.json({ data: toPublicUser(user) }, { status: 200 });
    res.cookies.set(SESSION_COOKIE, signSession(toSession(user)), sessionCookieOptions);
    return res;
  } catch (err) {
    if (err instanceof AuthError) return errorResponse(err.message, err.status);
    return errorFromUnknown(err);
  }
}
