import { parsePagination, parseSortField, parseSortOrder } from '../src/config';

describe('Config helpers', () => {
  describe('parsePagination', () => {
    it('uses defaults when query is empty', () => {
      expect(parsePagination({})).toEqual({ page: 1, limit: 20, skip: 0 });
    });

    it('calculates skip correctly', () => {
      expect(parsePagination({ page: '3', limit: '10' })).toEqual({ page: 3, limit: 10, skip: 20 });
    });

    it('caps limit at max', () => {
      expect(parsePagination({ limit: '500' }).limit).toBe(100);
    });

    it('ensures minimum page is 1', () => {
      expect(parsePagination({ page: '-5' }).page).toBe(1);
    });
  });

  describe('parseSortField', () => {
    it('accepts valid fields', () => {
      expect(parseSortField('title')).toBe('title');
      expect(parseSortField('publishedYear')).toBe('publishedYear');
    });

    it('defaults to title for invalid field', () => {
      expect(parseSortField('invalid')).toBe('title');
    });
  });

  describe('parseSortOrder', () => {
    it('accepts asc and desc', () => {
      expect(parseSortOrder('asc')).toBe('asc');
      expect(parseSortOrder('desc')).toBe('desc');
    });

    it('defaults to asc', () => {
      expect(parseSortOrder(undefined)).toBe('asc');
    });
  });
});

describe('buildBookWhereClause', () => {
  const { buildBookWhereClause } = require('../src/mappers');

  it('builds title filter', () => {
    const where = buildBookWhereClause({ title: 'novel' });
    expect(where.title).toEqual({ contains: 'novel', mode: 'insensitive' });
  });

  it('builds category filter by id', () => {
    const where = buildBookWhereClause({ category: '42' });
    expect(where.categoryId).toBe(42);
  });

  it('builds category filter by name', () => {
    const where = buildBookWhereClause({ category: 'Fiction' });
    expect(where.category).toEqual({ name: { contains: 'Fiction', mode: 'insensitive' } });
  });

  it('builds author filter by name', () => {
    const where = buildBookWhereClause({ author: 'John' });
    expect(where.author).toEqual({ fullName: { contains: 'John', mode: 'insensitive' } });
  });
});
