import { errorFromUnknown, errorResponse, successResponse } from "@/app/lib/api/response";
import { getSession } from "@/app/lib/auth/session";
import { registerSchema } from "@/app/lib/schemas/auth";
import { AuthError, authService, toPublicUser } from "@/app/lib/services/auth.service";

// Solo un administrador con sesión iniciada puede registrar usuarios.
export async function POST(req: Request) {
  const session = getSession(req);
  if (!session) return errorResponse("No has iniciado sesión", 401);
  if (session.role !== "admin") {
    return errorResponse("Solo un administrador puede registrar usuarios", 403);
  }

  try {
    const input = registerSchema.parse(await req.json());
    const user = await authService.register(input);
    return successResponse(toPublicUser(user), 201);
  } catch (err) {
    if (err instanceof AuthError) return errorResponse(err.message, err.status);
    return errorFromUnknown(err);
  }
}
