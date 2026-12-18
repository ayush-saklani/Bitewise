import type { NextFunction, Request, Response } from 'express';
import { readToken } from '../utils/auth.js';

declare global {
  namespace Express { interface Request { userId?: string } }
}

export function requireAuth(request: Request, response: Response, next: NextFunction): void {
  const authorization = request.header('authorization');
  const userId = authorization?.startsWith('Bearer ') ? readToken(authorization.slice(7)) : null;
  if (!userId) { response.status(401).json({ error: 'Authentication required' }); return; }
  request.userId = userId;
  next();
}
