import cors from 'cors';
import express from 'express';
import recipeRoutes from './routes/recipeRoutes.js';

const app = express();
app.use(cors());
app.use(express.json());
app.get('/api/health', (_request, response) => response.json({ status: 'ok' }));
app.use('/api/recipes', recipeRoutes);

export default app;