"use client";

import { useEffect, useState } from "react";

type Activity = {
  id: number;
  code: number;
  label: string;
};

export default function ActividadesPage() {
  const [activities, setActivities] = useState<Activity[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  async function loadActivities() {
    setLoading(true);
    setError("");

    try {
      const response = await fetch("/api/v1/catalogs/activities");
      const body = await response.json();

      if (!response.ok) {
        throw new Error(body.error ?? "No se pudieron consultar las actividades");
      }

      setActivities(body.data.items);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Ocurrió un error al consultar",
      );
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadActivities();
  }, []);

  async function handleUpdate(activity: Activity) {
    const newLabel = window.prompt("Nuevo nombre para la actividad:", activity.label);

    if (newLabel === null || newLabel.trim() === "") return;

    setError("");
    setMessage("");

    const response = await fetch(`/api/v1/activities/${activity.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ label: newLabel.trim() }),
    });

    const body = await response.json();

    if (!response.ok) {
      setError(body.error ?? "No se pudo modificar la actividad");
      return;
    }

    setMessage("Actividad modificada correctamente.");
    await loadActivities();
  }

  async function handleDelete(activity: Activity) {
    const confirmed = window.confirm(
      `¿Seguro que quieres eliminar "${activity.label}"?`,
    );

    if (!confirmed) return;

    setError("");
    setMessage("");

    const response = await fetch(`/api/v1/activities/${activity.id}`, {
      method: "DELETE",
    });

    const body = await response.json();

    if (!response.ok) {
      setError(body.error ?? "No se pudo eliminar la actividad");
      return;
    }

    setMessage("Actividad eliminada correctamente.");
    await loadActivities();
  }

  if (loading) {
    return <main className="p-8">Cargando actividades...</main>;
  }

  return (
    <main className="p-8">
      <h1 className="mb-6 text-2xl font-bold">
        Administración de actividades
      </h1>

      {error && <p className="mb-4 text-red-700">Error: {error}</p>}
      {message && <p className="mb-4 text-green-700">{message}</p>}

      <table className="w-full border-collapse border border-slate-300">
        <thead>
          <tr className="bg-slate-100">
            <th className="border border-slate-300 p-2 text-left">ID</th>
            <th className="border border-slate-300 p-2 text-left">Código</th>
            <th className="border border-slate-300 p-2 text-left">Actividad</th>
            <th className="border border-slate-300 p-2 text-left">Acciones</th>
          </tr>
        </thead>

        <tbody>
          {activities.map((activity) => (
            <tr key={activity.id}>
              <td className="border border-slate-300 p-2">{activity.id}</td>
              <td className="border border-slate-300 p-2">{activity.code}</td>
              <td className="border border-slate-300 p-2">{activity.label}</td>
              <td className="border border-slate-300 p-2">
                {activity.code === 32765 && (
                  <button
                    onClick={() => handleUpdate(activity)}
                    className="mr-2 rounded bg-blue-600 px-3 py-1 text-white"
                  >
                    Modificar
                  </button>
                )}

                {activity.code === 32767 && (
                  <button
                    onClick={() => handleDelete(activity)}
                    className="rounded bg-red-600 px-3 py-1 text-white"
                  >
                    Eliminar
                  </button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </main>
  );
}