import type { Recipe } from '../models/recipe';

export async function getRecipes(): Promise<Recipe[]> {
  const response = await fetch('/api/recipes');

  if (!response.ok) {
    throw new Error('Unable to load recipes');
  }

  return response.json() as Promise<Recipe[]>;
}
