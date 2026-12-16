import type { Recipe } from '../models/recipe';

interface RecipeListProps {
  recipes: Recipe[];
}

export function RecipeList({ recipes }: RecipeListProps) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {recipes.map((recipe) => (
        <article className="rounded-xl border border-[#e4ece5] bg-white p-5" key={recipe.id}>
          <h2 className="font-display text-xl font-bold text-[#263f39]">{recipe.name}</h2>
          <p className="mt-3 text-sm text-[#82918d]">{recipe.calories} calories</p>
          <strong className="mt-1 block text-sm text-[#4e6761]">{recipe.protein}g protein</strong>
        </article>
      ))}
    </div>
  );
}
