"use client";

import { useEffect, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";

type Me = { id: number; name: string; email: string; role: "admin" | "user" };

const inputClass =
  "w-full rounded-lg border border-slate-300 px-3 py-2 outline-none focus:border-slate-500";

export default function AdminUsuariosPage() {
  const router = useRouter();
  const [me, setMe] = useState<Me | null>(null);
  const [message, setMessage] = useState<{ ok: boolean; text: string } | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetch("/api/v1/auth/me").then(async (res) => {
      if (res.status === 401) return router.replace("/login");
      setMe((await res.json()).data);
    });
  }, [router]);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setMessage(null);
    setLoading(true);

    const formEl = e.currentTarget;
    const form = new FormData(formEl);
    const res = await fetch("/api/v1/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(Object.fromEntries(form)),
    });
    const body = await res.json();
    setLoading(false);

    if (!res.ok) {
      setMessage({ ok: false, text: body.error ?? "No se pudo registrar el usuario" });
      return;
    }
    setMessage({ ok: true, text: `Usuario ${body.data.email} registrado` });
    formEl.reset();
  }

  async function logout() {
    await fetch("/api/v1/auth/logout", { method: "POST" });
    router.replace("/login");
  }

  if (!me) return <p className="p-8 text-slate-500">Cargando...</p>;

  if (me.role !== "admin") {
    return (
      <main className="p-8">
        <p className="text-slate-700">Solo los administradores pueden registrar usuarios.</p>
      </main>
    );
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-100 p-6">
      <div className="w-full max-w-md space-y-5 rounded-2xl bg-white p-8 shadow-lg">
        <div className="flex items-start justify-between">
          <div>
            <h1 className="text-2xl font-semibold text-slate-900">Registrar usuario</h1>
            <p className="text-sm text-slate-500">Sesión: {me.email}</p>
          </div>
          <button onClick={logout} className="text-sm text-slate-500 hover:text-slate-900">
            Cerrar sesión
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <label className="block space-y-1">
            <span className="text-sm font-medium text-slate-700">Nombre</span>
            <input name="name" required minLength={2} className={inputClass} />
          </label>
          <label className="block space-y-1">
            <span className="text-sm font-medium text-slate-700">Correo</span>
            <input name="email" type="email" required className={inputClass} />
          </label>
          <label className="block space-y-1">
            <span className="text-sm font-medium text-slate-700">Contraseña</span>
            <input
              name="password"
              type="password"
              required
              minLength={8}
              autoComplete="new-password"
              className={inputClass}
            />
          </label>
          <label className="block space-y-1">
            <span className="text-sm font-medium text-slate-700">Rol</span>
            <select name="role" defaultValue="user" className={inputClass}>
              <option value="user">Usuario</option>
              <option value="admin">Administrador</option>
            </select>
          </label>

          {message && (
            <p
              className={`rounded-lg px-3 py-2 text-sm ${
                message.ok ? "bg-green-50 text-green-700" : "bg-red-50 text-red-700"
              }`}
            >
              {message.text}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-lg bg-slate-900 py-2 font-medium text-white hover:bg-slate-800 disabled:opacity-60"
          >
            {loading ? "Registrando..." : "Registrar"}
          </button>
        </form>
      </div>
    </main>
  );
}
