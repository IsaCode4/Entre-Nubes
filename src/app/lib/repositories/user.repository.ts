import type { CreateInput } from "@prisma/orm-postgres/orm-client";
import type { Scalars } from "@prisma/orm-postgres/family-contract/types";
import type { Contract, Models } from "@/prisma/contract.d";
import { db } from "@/prisma/db";

export type User = Scalars<Models.public_User>;

export const userRepository = {
  async findById(id: number): Promise<User | null> {
    return db.orm.public.User.first({ id });
  },

  async findByEmail(email: string): Promise<User | null> {
    return db.orm.public.User.where({ email }).first();
  },

  async create(data: CreateInput<Contract, "User">): Promise<User> {
    return db.orm.public.User.create(data);
  },
};
