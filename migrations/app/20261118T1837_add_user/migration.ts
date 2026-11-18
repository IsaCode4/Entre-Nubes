#!/usr/bin/env -S node
import type { Contract as Start } from '../../snapshots/1db3eec48a657547ec050718250b95c5e3f21c9bd5e5ce850f2fc2c7d04eb320/contract';
import startContract from '../../snapshots/1db3eec48a657547ec050718250b95c5e3f21c9bd5e5ce850f2fc2c7d04eb320/contract.json' with { type: 'json' };
import type { Contract as End } from '../../snapshots/85d04644caedb684f16100723fd989edef044f508d4193fdf966f8a09f46d155/contract';
import endContract from '../../snapshots/85d04644caedb684f16100723fd989edef044f508d4193fdf966f8a09f46d155/contract.json' with { type: 'json' };
import {
  Migration,
  MigrationCLI,
  checkExpression,
  col,
  fn,
  lit,
  primaryKey,
} from '@prisma/orm-postgres/migration';

export default class M extends Migration<Start, End> {
  override readonly startContractJson = startContract;
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.createTable({
        schema: 'public',
        table: 'User',
        columns: [
          col('createdAt', 'timestamptz', {
            notNull: true,
            default: fn('now()'),
            codecRef: { codecId: 'pg/timestamptz-temporal@1' },
          }),
          col('email', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('id', 'SERIAL', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
          col('name', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('passwordHash', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('role', 'text', {
            notNull: true,
            default: lit('user'),
            codecRef: { codecId: 'pg/text@1' },
          }),
        ],
        constraints: [
          primaryKey(['id']),
          checkExpression('User_role_check_b73ac96c', `"role" IN ('admin', 'user')`),
        ],
      }),
      this.addUnique({
        schema: 'public',
        table: 'User',
        constraint: 'User_email_key',
        columns: ['email'],
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
