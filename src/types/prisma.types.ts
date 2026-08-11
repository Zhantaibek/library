import type { PrismaClient } from '@prisma/client';

type BookFindManyArgs = NonNullable<Parameters<PrismaClient['book']['findMany']>[0]>;

export type BookWhereInput = NonNullable<BookFindManyArgs['where']>;
