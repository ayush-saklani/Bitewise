export interface Recipe {
  id: number;
  name: string;
  calories: number;
  protein: number;
}

const recipes: Recipe[] = [
  { id: 1, name: 'Green Power Bowl', calories: 480, protein: 22 },
  { id: 2, name: 'Citrus Chicken Plate', calories: 560, protein: 38 },
];

export function findAllRecipes(): Recipe[] {
  return recipes;
}