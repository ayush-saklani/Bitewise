import { useMemo, useState } from 'react';
import '../styles.css';
import { PageHeader, PageFooter, eyebrow } from './PageLayout';

const recipes = [
  {
    name: 'Green glow bowl',
    category: 'Lunch',
    time: 20,
    kcal: 420,
    protein: 18,
    image: 'ðŸ¥—',
    description: 'Crunchy greens, creamy avocado, and a bright lemon dressing.',
  },
  {
    name: 'Power pasta',
    category: 'Dinner',
    time: 35,
    kcal: 510,
    protein: 26,
    image: 'ðŸ',
    description: 'A satisfying weeknight pasta with roasted tomatoes and herbs.',
  },
  {
    name: 'Berry breakfast',
    category: 'Breakfast',
    time: 10,
    kcal: 280,
    protein: 14,
    image: 'ðŸ«',
    description: 'A quick bowl of oats, berries, and toasted seeds.',
  },
  {
    name: 'Citrus salmon plate',
    category: 'Dinner',
    time: 30,
    kcal: 460,
    protein: 34,
    image: 'ðŸ‹',
    description: 'Tender salmon with greens and a simple citrus marinade.',
  },
  {
    name: 'Peanut crunch wrap',
    category: 'Lunch',
    time: 15,
    kcal: 390,
    protein: 21,
    image: 'ðŸŒ¯',
    description: 'Fresh vegetables and tofu wrapped with a creamy peanut sauce.',
  },
  {
    name: 'Banana oat pancakes',
    category: 'Breakfast',
    time: 18,
    kcal: 350,
    protein: 16,
    image: 'ðŸ¥ž',
    description: 'Fluffy, naturally sweet pancakes for a slower morning.',
  },
];
export default function Recipes() {
  const [filter, setFilter] = useState('All');
  const [query, setQuery] = useState('');
  const [saved, setSaved] = useState<string[]>([]);
  const visible = useMemo(
    () =>
      recipes.filter(
        (r) =>
          (filter === 'All' || r.category === filter) &&
          r.name.toLowerCase().includes(query.toLowerCase()),
      ),
    [filter, query],
  );
  return (
    <div className="bg-mist min-h-screen">
      <PageHeader />
      <main className="mx-auto max-w-6xl px-6 pt-12 pb-20 md:px-12">
        <section className="pb-10">
          <span className={eyebrow}>THE FIT BITE KITCHEN</span>
          <h1 className="my-4 text-6xl leading-[.92] font-bold md:text-8xl">
            Good food,
            <br />
            <em className="text-bite">ready to go.</em>
          </h1>
          <p className="text-sm text-[#71817f]">
            Simple, feel-good recipes for whatever your day has in store.
          </p>
        </section>
        <div className="flex flex-col justify-between gap-4 border-b border-[#e1e9e2] pb-4 md:flex-row md:items-center">
          <label className="flex max-w-xs items-center gap-2 rounded-lg border border-[#e0e9e2] bg-white px-3 text-[#81938d]">
            <span className="text-xl">âŒ•</span>
            <input
              className="w-full bg-transparent py-2.5 text-xs outline-none"
              aria-label="Search recipes"
              placeholder="Search recipes"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </label>
          <div className="flex gap-1" aria-label="Filter recipes">
            {['All', 'Breakfast', 'Lunch', 'Dinner'].map((category) => (
              <button
                key={category}
                className={`rounded-full border px-3 py-2 text-[11px] ${filter === category ? 'border-[#d9ead8] bg-[#eaf5e8] font-bold text-[#4f8057]' : 'border-transparent text-[#7a8b86]'}`}
                onClick={() => setFilter(category)}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
        <p className="my-5 text-[11px] text-[#81918b]">{visible.length} recipes to make your day</p>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((recipe, index) => (
            <article
              key={recipe.name}
              className="overflow-hidden rounded-xl border border-[#e4ece5] bg-white"
            >
              <div
                className={`relative grid h-44 place-items-center text-7xl ${index % 3 === 0 ? 'bg-[#fff2e6]' : index % 3 === 1 ? 'bg-[#e9f4e5]' : 'bg-[#f1e9f6]'}`}
              >
                <span>{recipe.image}</span>
                <button
                  aria-label={`${saved.includes(recipe.name) ? 'Unsave' : 'Save'} ${recipe.name}`}
                  className={`absolute top-3 right-3 grid size-9 place-items-center rounded-full bg-white/90 text-lg ${saved.includes(recipe.name) ? 'text-bite' : 'text-[#74837c]'}`}
                  onClick={() =>
                    setSaved((s) =>
                      s.includes(recipe.name)
                        ? s.filter((n) => n !== recipe.name)
                        : [...s, recipe.name],
                    )
                  }
                >
                  {saved.includes(recipe.name) ? 'â™¥' : 'â™¡'}
                </button>
              </div>
              <div className="p-4">
                <div className="flex justify-between text-[10px] text-[#899992] uppercase">
                  <span className="font-bold tracking-widest text-[#5c9064]">
                    {recipe.category}
                  </span>
                  <span>{recipe.time} min</span>
                </div>
                <h2 className="mt-2 text-lg font-bold">{recipe.name}</h2>
                <p className="mt-1 min-h-10 text-xs leading-5 text-[#7e8d88]">
                  {recipe.description}
                </p>
                <div className="mt-4 flex items-center gap-3 border-t border-[#edf1ed] pt-3 text-[11px]">
                  <strong>
                    {recipe.kcal} <small className="font-normal text-[#91a09b]">kcal</small>
                  </strong>
                  <strong>
                    {recipe.protein}g <small className="font-normal text-[#91a09b]">protein</small>
                  </strong>
                  <button
                    className="text-bite ml-auto font-bold"
                    onClick={() => window.alert(`${recipe.name} added to your meal plan.`)}
                  >
                    Add to plan â†’
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
        {visible.length === 0 && (
          <div className="py-20 text-center">
            <span className="text-bite text-3xl">âŒ•</span>
            <h2 className="mt-3 text-xl font-bold">No recipes found</h2>
            <p className="mt-1 text-xs text-[#778983]">
              Try another search or browse a different category.
            </p>
          </div>
        )}
      </main>
      <PageFooter />
    </div>
  );
}
