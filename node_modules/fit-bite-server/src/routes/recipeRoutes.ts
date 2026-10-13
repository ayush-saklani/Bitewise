import { Router } from 'express';
import { listRecipes } from '../controllers/recipeController.js';

const recipeRouter = Router();
recipeRouter.get('/', listRecipes);

export default recipeRouter;