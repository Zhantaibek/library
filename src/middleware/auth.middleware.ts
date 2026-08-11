import basicAuth from 'express-basic-auth';
import { RequestHandler } from 'express';
import { config } from '../config';

export function createAuthMiddleware(): RequestHandler | RequestHandler[] {
  if (!config.auth.enabled) {
    return (_req, _res, next) => next();
  }

  return basicAuth({
    users: { [config.auth.username]: config.auth.password },
    challenge: true,
    realm: 'Book Library API',
  });
}
