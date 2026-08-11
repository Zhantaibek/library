import {
  BookDto,
  BookListQueryDto,
  BookSearchQueryDto,
  PaginatedResponseDto,
} from '../dto/book.dto';
import { toBookDto } from '../mappers';
import { BookRepository } from '../repositories/book.repository';
import { parsePagination, parseSortField, parseSortOrder } from '../config';

export class BookService {
  constructor(private readonly bookRepository: BookRepository) {}

  async getBooks(query: BookListQueryDto): Promise<PaginatedResponseDto<BookDto>> {
    const { page, limit, skip } = parsePagination(query);
    const sortBy = parseSortField(query.sortBy);
    const sortOrder = parseSortOrder(query.sortOrder);

    const { items, total } = await this.bookRepository.findMany({
      skip,
      take: limit,
      sortBy,
      sortOrder,
    });

    return this.buildPaginatedResponse(items.map(toBookDto), page, limit, total);
  }

  async searchBooks(query: BookSearchQueryDto): Promise<PaginatedResponseDto<BookDto>> {
    const { page, limit, skip } = parsePagination(query);
    const sortBy = parseSortField(query.sortBy);
    const sortOrder = parseSortOrder(query.sortOrder);

    const { items, total } = await this.bookRepository.search({
      title: query.title,
      category: query.category,
      author: query.author,
      skip,
      take: limit,
      sortBy,
      sortOrder,
    });

    return this.buildPaginatedResponse(items.map(toBookDto), page, limit, total);
  }

  async getBookById(id: number): Promise<BookDto | null> {
    const book = await this.bookRepository.findById(id);
    return book ? toBookDto(book) : null;
  }

  private buildPaginatedResponse<T>(
    data: T[],
    page: number,
    limit: number,
    total: number,
  ): PaginatedResponseDto<T> {
    return {
      data,
      meta: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit) || 0,
      },
    };
  }
}
