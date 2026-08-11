import {
  AuthorSummaryDto,
  BookDto,
  CategoryDetailDto,
  CategoryDto,
  CategorySummaryDto,
} from '../dto/book.dto';
import { BookWithRelations, CategoryWithCounts } from '../types';
import type { BookWhereInput } from '../types/prisma.types';
export function toAuthorSummaryDto(author: { id: number; fullName: string; email: string }): AuthorSummaryDto {
  return {
    id: author.id,
    fullName: author.fullName,
    email: author.email,
  };
}

export function toCategorySummaryDto(category: {
  id: number;
  name: string;
  description: string | null;
  parentId: number | null;
}): CategorySummaryDto {
  return {
    id: category.id,
    name: category.name,
    description: category.description,
    parentId: category.parentId,
  };
}

export function toBookDto(book: BookWithRelations): BookDto {
  return {
    id: book.id,
    title: book.title,
    description: book.description,
    content: book.content,
    publishedYear: book.publishedYear,
    author: toAuthorSummaryDto(book.author),
    category: toCategorySummaryDto(book.category),
  };
}

export function toCategoryDto(category: CategoryWithCounts): CategoryDto {
  return {
    id: category.id,
    name: category.name,
    description: category.description,
    parentId: category.parentId,
    childrenCount: category._count?.children,
  };
}

export function toCategoryDetailDto(category: CategoryWithCounts): CategoryDetailDto {
  return {
    id: category.id,
    name: category.name,
    description: category.description,
    parentId: category.parentId,
    children: (category.children ?? []).map(toCategorySummaryDto),
    booksCount: category._count?.books ?? 0,
  };
}

export function buildBookWhereClause(filters: {
  title?: string;
  category?: string;
  author?: string;
}): BookWhereInput {
  const where: BookWhereInput = {};
  if (filters.title) {
    where.title = { contains: filters.title, mode: 'insensitive' };
  }

  if (filters.category) {
    const categoryId = parseInt(filters.category, 10);
    if (!Number.isNaN(categoryId)) {
      where.categoryId = categoryId;
    } else {
      where.category = { name: { contains: filters.category, mode: 'insensitive' } };
    }
  }

  if (filters.author) {
    const authorId = parseInt(filters.author, 10);
    if (!Number.isNaN(authorId)) {
      where.authorId = authorId;
    } else {
      where.author = { fullName: { contains: filters.author, mode: 'insensitive' } };
    }
  }

  return where;
}
