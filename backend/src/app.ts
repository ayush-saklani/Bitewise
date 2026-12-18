import cors from 'cors';
import express from 'express';
import { env } from './config/env.js';
import apiRoutes from './routes/apiRoutes.js';

const app = express();
app.use(cors({ origin: env.corsOrigins, credentials: true }));
app.use(express.json({ limit: '1mb' }));
app.get('/api/health', (_request, response) => response.json({ status: 'ok' }));
app.use('/api', apiRoutes);
app.use((_request, response) => response.status(404).json({ error: 'Endpoint not found' }));
app.use((error: unknown, _request: express.Request, response: express.Response, _next: express.NextFunction) => {
  if (error instanceof SyntaxError) { response.status(400).json({ error: 'Invalid JSON body' }); return; }
  console.error(error);
  response.status(500).json({ error: 'An unexpected server error occurred' });
});

export default app;
