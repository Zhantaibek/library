import { Router } from 'express';
import { BookController } from '../controllers/book.controller';
import { CategoryController } from '../controllers/category.controller';
import { BookRepository } from '../repositories/book.repository';
import { CategoryRepository } from '../repositories/category.repository';
import { BookService } from '../services/book.service';
import { CategoryService } from '../services/category.service';

const bookRepository = new BookRepository();
const categoryRepository = new CategoryRepository();
const bookService = new BookService(bookRepository);
const categoryService = new CategoryService(categoryRepository);
const bookController = new BookController(bookService);
const categoryController = new CategoryController(categoryService);

export const bookRouter = Router();

/**
 * @swagger
 * /api/books:
 *   get:
 *     summary: Get paginated list of books
 *     tags: [Books]
 *     parameters:
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *           default: 1
 *         description: Page number
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *           default: 20
 *         description: Items per page (max 100)
 *       - in: query
 *         name: sortBy
 *         schema:
 *           type: string
 *           enum: [title, publishedYear]
 *           default: title
 *         description: Sort field
 *       - in: query
 *         name: sortOrder
 *         schema:
 *           type: string
 *           enum: [asc, desc]
 *           default: asc
 *         description: Sort direction
 *     responses:
 *       200:
 *         description: Paginated book list
 *         content:
 *           application/json:
 *             example:
 *               data:
 *                 - id: 1
 *                   title: "The Great Novel"
 *                   description: "A fascinating story"
 *                   content: "Chapter 1..."
 *                   publishedYear: 2020
 *                   author:
 *                     id: 5
 *                     fullName: "John Doe"
 *                     email: "john@example.com"
 *                   category:
 *                     id: 2
 *                     name: "Fiction"
 *                     description: "Fictional works"
 *                     parentId: null
 *               meta:
 *                 page: 1
 *                 limit: 20
 *                 total: 10000
 *                 totalPages: 500
 */
bookRouter.get('/', bookController.list);

/**
 * @swagger
 * /api/books/search:
 *   get:
 *     summary: Search and filter books
 *     tags: [Books]
 *     parameters:
 *       - in: query
 *         name: title
 *         schema:
 *           type: string
 *         description: Filter by title (partial match, case-insensitive)
 *       - in: query
 *         name: category
 *         schema:
 *           type: string
 *         description: Filter by category name or id
 *       - in: query
 *         name: author
 *         schema:
 *           type: string
 *         description: Filter by author name or id
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *           default: 1
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *           default: 20
 *       - in: query
 *         name: sortBy
 *         schema:
 *           type: string
 *           enum: [title, publishedYear]
 *           default: title
 *       - in: query
 *         name: sortOrder
 *         schema:
 *           type: string
 *           enum: [asc, desc]
 *           default: asc
 *     responses:
 *       200:
 *         description: Filtered paginated book list
 *         content:
 *           application/json:
 *             example:
 *               data:
 *                 - id: 42
 *                   title: "Science Today"
 *                   description: null
 *                   content: null
 *                   publishedYear: 2019
 *                   author:
 *                     id: 10
 *                     fullName: "Jane Smith"
 *                     email: "jane@example.com"
 *                   category:
 *                     id: 3
 *                     name: "Science"
 *                     description: "Scientific literature"
 *                     parentId: 1
 *               meta:
 *                 page: 1
 *                 limit: 20
 *                 total: 150
 *                 totalPages: 8
 */
bookRouter.get('/search', bookController.search);

/**
 * @swagger
 * /api/books/{id}:
 *   get:
 *     summary: Get book by ID
 *     tags: [Books]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Book details
 *         content:
 *           application/json:
 *             example:
 *               id: 1
 *               title: "The Great Novel"
 *               description: "A fascinating story"
 *               content: "Chapter 1..."
 *               publishedYear: 2020
 *               author:
 *                 id: 5
 *                 fullName: "John Doe"
 *                 email: "john@example.com"
 *               category:
 *                 id: 2
 *                 name: "Fiction"
 *                 description: "Fictional works"
 *                 parentId: null
 *       404:
 *         description: Book not found
 */
bookRouter.get('/:id', bookController.getById);

export const categoryRouter = Router();

/**
 * @swagger
 * /api/categories:
 *   get:
 *     summary: Get all categories
 *     tags: [Categories]
 *     responses:
 *       200:
 *         description: List of categories
 *         content:
 *           application/json:
 *             example:
 *               data:
 *                 - id: 1
 *                   name: "Literature"
 *                   description: "Root category"
 *                   parentId: null
 *                   childrenCount: 3
 */
categoryRouter.get('/', categoryController.list);

/**
 * @swagger
 * /api/categories/{id}:
 *   get:
 *     summary: Get category by ID
 *     tags: [Categories]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Category details with children
 *         content:
 *           application/json:
 *             example:
 *               id: 1
 *               name: "Literature"
 *               description: "Root category"
 *               parentId: null
 *               children:
 *                 - id: 2
 *                   name: "Fiction"
 *                   description: "Fictional works"
 *                   parentId: 1
 *               booksCount: 2500
 *       404:
 *         description: Category not found
 */
categoryRouter.get('/:id', categoryController.getById);
