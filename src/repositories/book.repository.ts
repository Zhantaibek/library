import { prisma } from '../config/database';
import { buildBookWhereClause } from '../mappers';
import { BookFilterParams, BookListParams, BookWithRelations } from '../types';

const bookInclude = {
  author: true,
  category: true,
} as const;

export class BookRepository {
  async findMany(params: BookListParams): Promise<{ items: BookWithRelations[]; total: number }> {
    const [items, total] = await Promise.all([
      prisma.book.findMany({
        skip: params.skip,
        take: params.take,
        orderBy: { [params.sortBy]: params.sortOrder },
        include: bookInclude,
      }),
      prisma.book.count(),
    ]);

    return { items, total };
  }

  async search(params: BookFilterParams): Promise<{ items: BookWithRelations[]; total: number }> {
    const where = buildBookWhereClause({
      title: params.title,
      category: params.category,
      author: params.author,
    });

    const [items, total] = await Promise.all([
      prisma.book.findMany({
        where,
        skip: params.skip,
        take: params.take,
        orderBy: { [params.sortBy]: params.sortOrder },
        include: bookInclude,
      }),
      prisma.book.count({ where }),
    ]);

    return { items, total };
  }

  async findById(id: number): Promise<BookWithRelations | null> {
    return prisma.book.findUnique({
      where: { id },
      include: bookInclude,
    });
  }
}
