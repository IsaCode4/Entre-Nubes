import bcrypt from "bcrypt";
import { userRepository, type User } from "@/app/lib/repositories/user.repository";
import type { LoginInput, RegisterInput } from "@/app/lib/schemas/auth";
import type { SessionPayload } from "@/app/lib/auth/session";

const SALT_ROUNDS = 10;

export class AuthError extends Error {
  constructor(
    message: string,
    public readonly status: number,
  ) {
    super(message);
  }
}

/** Datos del usuario que se pueden enviar al cliente (nunca el hash). */
export function toPublicUser(user: User) {
  return { id: user.id, name: user.name, email: user.email, role: user.role };
}

export function toSession(user: User): SessionPayload {
  return { sub: user.id, email: user.email, name: user.name, role: user.role };
}

export const authService = {
  async login({ email, password }: LoginInput): Promise<User> {
    const user = await userRepository.findByEmail(email);
    // Mismo mensaje en ambos casos para no revelar qué correos existen.
    if (!user || !(await bcrypt.compare(password, user.passwordHash))) {
      throw new AuthError("Correo o contraseña incorrectos", 401);
    }
    return user;
  },

  async register({ name, email, password, role }: RegisterInput): Promise<User> {
    if (await userRepository.findByEmail(email)) {
      throw new AuthError("Ya existe un usuario con ese correo", 409);
    }
    const passwordHash = await bcrypt.hash(password, SALT_ROUNDS);
    return userRepository.create({ name, email, passwordHash, role });
  },
};
