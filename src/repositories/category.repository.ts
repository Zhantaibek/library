import { prisma } from '../config/database';
import { CategoryWithCounts } from '../types';

export class CategoryRepository {
  async findAll(): Promise<CategoryWithCounts[]> {
    return prisma.category.findMany({
      orderBy: { name: 'asc' },
      include: {
        _count: {
          select: { children: true },
        },
      },
    });
  }

  async findById(id: number): Promise<CategoryWithCounts | null> {
    return prisma.category.findUnique({
      where: { id },
      include: {
        children: {
          orderBy: { name: 'asc' },
        },
        _count: {
          select: { books: true },
        },
      },
    });
  }
}
