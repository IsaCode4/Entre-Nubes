import { errorResponse, successResponse } from "@/app/lib/api/response";
import { getSession } from "@/app/lib/auth/session";

export async function GET(req: Request) {
  const session = getSession(req);
  if (!session) return errorResponse("No has iniciado sesión", 401);
  return successResponse({
    id: session.sub,
    name: session.name,
    email: session.email,
    role: session.role,
  });
}
