import express, { Application } from 'express';
import swaggerUi from 'swagger-ui-express';
import { config } from './config';
import { swaggerSpec } from './config/swagger';
import { createAuthMiddleware } from './middleware/auth.middleware';
import { errorHandler, notFoundHandler } from './middleware/error.middleware';
import { bookRouter, categoryRouter } from './routes';

export function createApp(): Application {
  const app = express();

  app.use(express.json());

  app.get('/health', (_req, res) => {
    res.json({ status: 'ok', timestamp: new Date().toISOString() });
  });

  app.use('/api/docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec, {
    customSiteTitle: 'Book Library API Docs',
  }));

  app.get('/api/docs.json', (_req, res) => {
    res.json(swaggerSpec);
  });

  const authMiddleware = createAuthMiddleware();
  app.use('/api', authMiddleware);

  app.use('/api/books', bookRouter);
  app.use('/api/categories', categoryRouter);

  app.use(notFoundHandler);
  app.use(errorHandler);

  return app;
}

export { config };
