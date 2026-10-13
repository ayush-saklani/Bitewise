import type { Recipe } from '../models/recipe';

interface RecipeListProps {
  recipes: Recipe[];
}

export function RecipeList({ recipes }: RecipeListProps) {
  return (
    <div className="recipe-grid">
      {recipes.map((recipe) => (
        <article className="recipe-card" key={recipe.id}>
          <h2>{recipe.name}</h2>
          <p>{recipe.calories} calories</p>
          <strong>{recipe.protein}g protein</strong>
        </article>
      ))}
    </div>
  );
}