/**
 * Crea el primer administrador (no hay registro público).
 * Uso: pnpm create-admin <correo> "<Nombre>"
 * La contraseña se pide por teclado para que no quede en el historial.
 */
import { createInterface } from "node:readline/promises";
import { stdin, stdout } from "node:process";
import { db } from "../prisma/db";
import { registerSchema } from "../app/lib/schemas/auth";
import { authService } from "../app/lib/services/auth.service";

const [email, name] = process.argv.slice(2);
if (!email || !name) {
  console.error('Uso: pnpm create-admin <correo> "<Nombre>"');
  process.exit(1);
}

const rl = createInterface({ input: stdin, output: stdout });
const password = await rl.question("Contraseña del administrador (mín. 8 caracteres): ");
rl.close();

try {
  const input = registerSchema.parse({ email, name, password, role: "admin" });
  const admin = await authService.register(input);
  console.log(`✔ Administrador creado: ${admin.email} (id ${admin.id})`);
} catch (err) {
  console.error("✖ No se pudo crear el administrador:", err instanceof Error ? err.message : err);
  process.exitCode = 1;
} finally {
  await db.close();
}
