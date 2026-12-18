import { readToken } from '../utils/auth.js';
export function requireAuth(request, response, next) {
    const authorization = request.header('authorization');
    const userId = authorization?.startsWith('Bearer ') ? readToken(authorization.slice(7)) : null;
    if (!userId) {
        response.status(401).json({ error: 'Authentication required' });
        return;
    }
    request.userId = userId;
    next();
}
