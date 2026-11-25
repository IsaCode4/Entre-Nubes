
import {
  errorFromUnknown,
  errorResponse,
  successResponse,
} from "@/app/lib/api/response";
import { getSession } from "@/app/lib/auth/session";
import { catalogService } from "@/app/lib/services/catalog.service";
import { catActivityUpdateSchema } from "@/app/lib/schemas/entities";

type RouteContext = {
  params: Promise<{ id: string }>;
};

async function getActivityId(context: RouteContext): Promise<number | null> {
  const { id } = await context.params;
  const activityId = Number(id);

  if (!Number.isInteger(activityId) || activityId <= 0) {
    return null;
  }

  return activityId;
}

export async function PATCH(req: Request, context: RouteContext) {
  try {
    // 1.Verificar que exista una sesión.
    const session = getSession(req);

    if (!session) {
      return errorResponse("No has iniciado sesión", 401);
    }

    // 2.Verificar que el usuario sea administrador.
    if (session.role !== "admin") {
      return errorResponse(
        "Solo un administrador puede modificar actividades",
        403,
      );
    }

    // 3.Obtener y validar el ID de la actividad.
    const id = await getActivityId(context);

    if (id === null) {
      return errorResponse("ID de actividad inválido", 400);
    }

    // 4.Buscar la actividad.
    const activity = await catalogService.getActivity(id);

    if (!activity) {
      return errorResponse("Actividad no encontrada", 404);
    }

    // 5.Permitir modificaciones únicamente al registro temporal de prueba.
    if (activity.code !== 32765) {
      return errorResponse(
        "Por seguridad, solo se pueden modificar actividades temporales de demostración",
        403,
      );
    }

    // 6.Validar los datos recibidos.
    const body = await req.json();
    const data = catActivityUpdateSchema.parse(body);

    // 7.Actualizar la actividad.
    const updatedActivity = await catalogService.updateActivity(id, data);

    if (!updatedActivity) {
      return errorResponse("No fue posible actualizar la actividad", 404);
    }

    return successResponse(updatedActivity);
  } catch (error) {
    return errorFromUnknown(error);
  }
}

export async function DELETE(req: Request, context: RouteContext) {
  try {
    // 1.Verificar que exista una sesión.
    const session = getSession(req);

    if (!session) {
      return errorResponse("No has iniciado sesión", 401);
    }

    // 2.Verificar que el usuario sea administrador.
    if (session.role !== "admin") {
      return errorResponse(
        "Solo un administrador puede eliminar actividades",
        403,
      );
    }

    // 3.Obtener y validar el ID de la actividad.
    const id = await getActivityId(context);

    if (id === null) {
      return errorResponse("ID de actividad inválido", 400);
    }

    // 4.Buscar la actividad.
    const activity = await catalogService.getActivity(id);

    if (!activity) {
      return errorResponse("Actividad no encontrada", 404);
    }

    // 5.Permitir eliminar únicamente los registros temporales reservados.
    if (activity.code !== 32766 && activity.code !== 32767) {
      return errorResponse(
        "Por seguridad, solo se pueden eliminar actividades temporales de demostración",
        403,
      );
    }

    // 6.Eliminar la actividad.
    await catalogService.removeActivity(id);

    return successResponse({
      message: "Actividad eliminada correctamente",
    });
  } catch (error) {
    return errorFromUnknown(error);
  }
}
