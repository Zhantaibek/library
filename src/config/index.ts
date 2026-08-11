import dotenv from 'dotenv';

dotenv.config();

export const config = {
  port: parseInt(process.env.PORT ?? '3000', 10),
  nodeEnv: process.env.NODE_ENV ?? 'development',
  auth: {
    enabled: process.env.AUTH_ENABLED === 'true',
    username: process.env.AUTH_USERNAME ?? 'admin',
    password: process.env.AUTH_PASSWORD ?? 'secret',
  },
  pagination: {
    defaultPage: 1,
    defaultLimit: 20,
    maxLimit: 100,
  },
} as const;

export type SortField = 'title' | 'publishedYear';
export type SortOrder = 'asc' | 'desc';

export const ALLOWED_SORT_FIELDS: SortField[] = ['title', 'publishedYear'];

export function parseSortField(value: string | undefined): SortField {
  if (value === 'publishedYear' || value === 'title') {
    return value;
  }
  return 'title';
}

export function parseSortOrder(value: string | undefined): SortOrder {
  return value === 'desc' ? 'desc' : 'asc';
}

export function parsePagination(query: {
  page?: string;
  limit?: string;
}): { page: number; limit: number; skip: number } {
  const page = Math.max(1, parseInt(query.page ?? String(config.pagination.defaultPage), 10) || 1);
  let limit = parseInt(query.limit ?? String(config.pagination.defaultLimit), 10) || config.pagination.defaultLimit;
  limit = Math.min(Math.max(1, limit), config.pagination.maxLimit);
  const skip = (page - 1) * limit;
  return { page, limit, skip };
}
