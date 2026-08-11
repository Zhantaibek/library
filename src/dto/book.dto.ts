export interface AuthorSummaryDto {
  id: number;
  fullName: string;
  email: string;
}

export interface CategorySummaryDto {
  id: number;
  name: string;
  description: string | null;
  parentId: number | null;
}

export interface BookDto {
  id: number;
  title: string;
  description: string | null;
  content: string | null;
  publishedYear: number;
  author: AuthorSummaryDto;
  category: CategorySummaryDto;
}

export interface PaginatedResponseDto<T> {
  data: T[];
  meta: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

export interface BookSearchQueryDto {
  title?: string;
  category?: string;
  author?: string;
  page?: string;
  limit?: string;
  sortBy?: string;
  sortOrder?: string;
}

export interface BookListQueryDto {
  page?: string;
  limit?: string;
  sortBy?: string;
  sortOrder?: string;
}

export interface CategoryDto {
  id: number;
  name: string;
  description: string | null;
  parentId: number | null;
  childrenCount?: number;
}

export interface CategoryDetailDto extends CategoryDto {
  children: CategorySummaryDto[];
  booksCount: number;
}
