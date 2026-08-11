import { Author, Book, Category } from '@prisma/client';

export type BookWithRelations = Book & {
  author: Author;
  category: Category;
};

export type CategoryWithCounts = Category & {
  _count?: {
    children?: number;
    books?: number;
  };
  children?: Category[];
};

export interface BookFilterParams {
  title?: string;
  category?: string;
  author?: string;
  skip: number;
  take: number;
  sortBy: 'title' | 'publishedYear';
  sortOrder: 'asc' | 'desc';
}

export interface BookListParams {
  skip: number;
  take: number;
  sortBy: 'title' | 'publishedYear';
  sortOrder: 'asc' | 'desc';
}
