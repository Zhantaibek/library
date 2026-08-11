import request from 'supertest';
import { app } from './setup';
import { BookRepository } from '../src/repositories/book.repository';
import { BookService } from '../src/services/book.service';
import { toBookDto } from '../src/mappers';

jest.mock('../src/repositories/book.repository');

describe('BookService', () => {
  let bookService: BookService;
  let mockRepository: jest.Mocked<BookRepository>;

  beforeEach(() => {
    mockRepository = new BookRepository() as jest.Mocked<BookRepository>;
    bookService = new BookService(mockRepository); 
  });

  it('returns paginated books with correct meta', async () => {
    const mockBook = {
      id: 1,
      title: 'Test Book',
      description: 'Desc',
      content: 'Content',
      publishedYear: 2020,
      authorId: 1,
      categoryId: 1,
      author: { id: 1, fullName: 'Author', email: 'a@test.com', birthdate: new Date() },
      category: { id: 1, name: 'Fiction', description: null, parentId: null },
    };

    mockRepository.findMany.mockResolvedValue({ items: [mockBook], total: 100 });

    const result = await bookService.getBooks({ page: '2', limit: '10', sortBy: 'title', sortOrder: 'asc' });

    expect(mockRepository.findMany).toHaveBeenCalledWith({
      skip: 10,
      take: 10,
      sortBy: 'title',
      sortOrder: 'asc',
    });
    expect(result.data).toHaveLength(1);
    expect(result.meta).toEqual({ page: 2, limit: 10, total: 100, totalPages: 10 });
    expect(result.data[0].title).toBe('aTest Book');
  });

  it('returns null when book not found', async () => {
    mockRepository.findById.mockResolvedValue(null);
    const result = await bookService.getBookById(999);
    expect(result).toBeNull();
  });

  it('searches books with filters', async () => {
    mockRepository.search.mockResolvedValue({ items: [], total: 0 });

    await bookService.searchBooks({
      title: 'novel',
      category: 'Fiction',
      author: 'John',
      sortBy: 'publishedYear',
      sortOrder: 'desc',
    });

    expect(mockRepository.search).toHaveBeenCalledWith(
      expect.objectContaining({
        title: 'novel',
        category: 'Fiction',
        author: 'John',
        sortBy: 'publishedYear',
        sortOrder: 'desc',
      }),
    );
  });
});

describe('Book mappers', () => {
  it('maps book entity to DTO without exposing internal fields', () => {
    const dto = toBookDto({
      id: 1,
      title: 'Book',
      description: null,
      content: null,
      publishedYear: 2021,
      authorId: 5,
      categoryId: 3,
      author: { id: 5, fullName: 'Jane', email: 'jane@test.com', birthdate: new Date() },
      category: { id: 3, name: 'Sci-Fi', description: 'Desc', parentId: 1 },
    });

    expect(dto).not.toHaveProperty('authorId');
    expect(dto).not.toHaveProperty('categoryId');
    expect(dto.author.fullName).toBe('Jane');
    expect(dto.category.name).toBe('Sci-Fi');
  });
});

describe('Book API', () => {
  it('GET /health returns ok', async () => {
    const res = await request(app).get('/health');
    expect(res.status).toBe(200);
    expect(res.body.status).toBe('ok');
  });

  it('GET /api/books returns paginated response shape', async () => {
    const res = await request(app).get('/api/books?page=1&limit=5');
    expect(res.status).toBe(200);
    expect(res.body).toHaveProperty('data');
    expect(res.body).toHaveProperty('meta');
    expect(res.body.meta).toHaveProperty('page');
    expect(res.body.meta).toHaveProperty('totalPages');
  });

  it('GET /api/books/invalid returns 400', async () => {
    const res = await request(app).get('/api/books/abc');
    expect(res.status).toBe(400);
  });

  it('GET /api/categories returns data array', async () => {
    const res = await request(app).get('/api/categories');
    expect(res.status).toBe(200);
    expect(res.body).toHaveProperty('data');
    expect(Array.isArray(res.body.data)).toBe(true);
  });
});
