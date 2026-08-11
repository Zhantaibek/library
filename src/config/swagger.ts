import swaggerJsdoc from 'swagger-jsdoc';

const bookSchema = {
  type: 'object',
  properties: {
    id: { type: 'integer', example: 1 },
    title: { type: 'string', example: 'The Great Novel' },
    description: { type: 'string', nullable: true, example: 'A fascinating story' },
    content: { type: 'string', nullable: true, example: 'Chapter 1...' },
    publishedYear: { type: 'integer', example: 2020 },
    author: {
      type: 'object',
      properties: {
        id: { type: 'integer', example: 5 },
        fullName: { type: 'string', example: 'John Doe' },
        email: { type: 'string', example: 'john@example.com' },
      },
    },
    category: {
      type: 'object',
      properties: {
        id: { type: 'integer', example: 2 },
        name: { type: 'string', example: 'Fiction' },
        description: { type: 'string', nullable: true, example: 'Fictional works' },
        parentId: { type: 'integer', nullable: true, example: null },
      },
    },
  },
};

const paginationMetaSchema = {
  type: 'object',
  properties: {
    page: { type: 'integer', example: 1 },
    limit: { type: 'integer', example: 20 },
    total: { type: 'integer', example: 10000 },
    totalPages: { type: 'integer', example: 500 },
  },
};

export const swaggerSpec = swaggerJsdoc({
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'Book Library API',
      version: '1.0.0',
      description:
        'REST API for managing books, authors and categories. Built with Express, Prisma and TypeScript.',
    },
    servers: [
      { url: 'http://localhost:3000', description: 'Local development' },
    ],
    tags: [
      { name: 'Books', description: 'Book operations' },
      { name: 'Categories', description: 'Category operations' },
    ],
    components: {
      schemas: {
        Book: bookSchema,
        PaginatedBooks: {
          type: 'object',
          properties: {
            data: { type: 'array', items: bookSchema },
            meta: paginationMetaSchema,
          },
        },
        Category: {
          type: 'object',
          properties: {
            id: { type: 'integer', example: 1 },
            name: { type: 'string', example: 'Literature' },
            description: { type: 'string', nullable: true },
            parentId: { type: 'integer', nullable: true },
            childrenCount: { type: 'integer', example: 3 },
          },
        },
        CategoryDetail: {
          type: 'object',
          properties: {
            id: { type: 'integer' },
            name: { type: 'string' },
            description: { type: 'string', nullable: true },
            parentId: { type: 'integer', nullable: true },
            children: {
              type: 'array',
              items: {
                type: 'object',
                properties: {
                  id: { type: 'integer' },
                  name: { type: 'string' },
                  description: { type: 'string', nullable: true },
                  parentId: { type: 'integer', nullable: true },
                },
              },
            },
            booksCount: { type: 'integer', example: 2500 },
          },
        },
        Error: {
          type: 'object',
          properties: {
            error: { type: 'string', example: 'Resource not found' },
          },
        },
      },
      securitySchemes: {
        basicAuth: {
          type: 'http',
          scheme: 'basic',
          description: 'Enable with AUTH_ENABLED=true',
        },
      },
    },
    security: [{ basicAuth: [] }],
  },
  apis: ['./src/routes/index.ts'],
});
