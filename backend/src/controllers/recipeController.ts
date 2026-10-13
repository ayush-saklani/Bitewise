import type { Request, Response } from 'express';
import { findAllRecipes } from '../models/recipeModel.js';

export function listRecipes(_request: Request, response: Response): void {
  response.json(findAllRecipes());
}