import type { CodecField } from "@prisma/orm-postgres/orm-client";
import type { Scalars } from "@prisma/orm-postgres/family-contract/types";
import type { Contract, Models } from "@/prisma/contract.d";
import { db } from "@/prisma/db";

type CodeField = CodecField<Contract, "pg/int2@1">;
const byCode = (code: number) => (row: { code: CodeField }) => row.code.eq(code);

export const catGenderRepository = {
  findAll: () => db.orm.public.CatGender.all(),
  findByCode: (code: number) => db.orm.public.CatGender.where(byCode(code)).first(),
};

export const catAnswerRepository = {
  findAll: () => db.orm.public.CatAnswer.all(),
  findByCode: (code: number) => db.orm.public.CatAnswer.where(byCode(code)).first(),
};

//Modificar el repositorio de actividades

type CatActivity = Scalars<Models.public_CatActivity>;
type CatActivityUpdateInput = Partial<Omit<CatActivity, "id">>;

export const catActivityRepository = {
  findAll: () =>
    db.orm.public.CatActivity.orderBy((activity) => activity.id.asc()).all(),

  findByCode: (code: number) =>
    db.orm.public.CatActivity.where(byCode(code)).first(),

  findOne: (id: number) =>
    db.orm.public.CatActivity.first({ id }),

  async update(
    id: number,
    data: CatActivityUpdateInput,
  ): Promise<CatActivity | null> {
    return db.orm.public.CatActivity.where({ id }).update(data);
  },

  async delete(id: number): Promise<void> {
    await db.orm.public.CatActivity.where({ id }).delete();
  },
};


export const catHealthStatusRepository = {
  findAll: () => db.orm.public.CatHealthStatus.all(),
  findByCode: (code: number) => db.orm.public.CatHealthStatus.where(byCode(code)).first(),
};

export const catRiskRepository = {
  findAll: () => db.orm.public.CatRisk.all(),
  findByCode: (code: number) => db.orm.public.CatRisk.where(byCode(code)).first(),
};

export const catEducationLevelRepository = {
  findAll: () => db.orm.public.CatEducationLevel.all(),
  findByCode: (code: number) => db.orm.public.CatEducationLevel.where(byCode(code)).first(),
};

export const catFirstUseTimingRepository = {
  findAll: () => db.orm.public.CatFirstUseTiming.all(),
  findByCode: (code: number) => db.orm.public.CatFirstUseTiming.where(byCode(code)).first(),
};
