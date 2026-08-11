import { Request, Response, NextFunction } from 'express';
import { BookService } from '../services/book.service';
import { AppError } from '../middleware/error.middleware';
import { BookListQueryDto, BookSearchQueryDto } from '../dto/book.dto';

export class BookController {
  constructor(private readonly bookService: BookService) {}

  list = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const query = req.query as BookListQueryDto;
      const result = await this.bookService.getBooks(query);
      res.json(result);
    } catch (error) {
      next(error);
    }
  };

  search = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const query = req.query as BookSearchQueryDto;
      const result = await this.bookService.searchBooks(query);
      res.json(result);
    } catch (error) {
      next(error);
    }
  };

  getById = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const id = parseInt(req.params.id, 10);
      if (Number.isNaN(id)) {
        throw new AppError(400, 'Invalid book id');
      }

      const book = await this.bookService.getBookById(id);
      if (!book) {
        throw new AppError(404, `Book with id ${id} not found`);
      }

      res.json(book);
    } catch (error) {
      next(error);
    }
  };
}
