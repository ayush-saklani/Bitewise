import { findAllRecipes } from '../models/recipeModel.js';
export function listRecipes(_request, response) {
    response.json(findAllRecipes());
}
