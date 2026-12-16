import { useMemo, useState } from 'react';
import '../styles.css';
import { PageFooter, PageHeader, eyebrow } from './PageLayout';

const meals = [
  {
    name: 'Green glow bowl',
    category: 'Lunch',
    kcal: 420,
    protein: 18,
    image: '🥗',
    description: 'Mixed greens, avocado, cucumber, and lemon dressing.',
  },
  {
    name: 'Power pasta',
    category: 'Dinner',
    kcal: 510,
    protein: 26,
    image: '🍝',
    description: 'Pasta with roasted tomatoes, herbs, and parmesan.',
  },
  {
    name: 'Berry breakfast',
    category: 'Breakfast',
    kcal: 280,
    protein: 14,
    image: '🫐',
    description: 'Oats with berries, yogurt, and toasted seeds.',
  },
  {
    name: 'Citrus salmon plate',
    category: 'Dinner',
    kcal: 460,
    protein: 34,
    image: '🍋',
    description: 'Salmon with leafy greens and citrus.',
  },
  {
    name: 'Peanut crunch wrap',
    category: 'Lunch',
    kcal: 390,
    protein: 21,
    image: '🌯',
    description: 'Tofu, fresh vegetables, and peanut sauce in a wrap.',
  },
  {
    name: 'Banana oat pancakes',
    category: 'Breakfast',
    kcal: 350,
    protein: 16,
    image: '🥞',
    description: 'Banana oat pancakes with yogurt and berries.',
  },
];

export default function Recipes() {
  const [filter, setFilter] = useState('All');
  const [query, setQuery] = useState('');
  const [loggedMeal, setLoggedMeal] = useState<string | null>(null);
  const visible = useMemo(
    () =>
      meals.filter(
        (meal) =>
          (filter === 'All' || meal.category === filter) &&
          meal.name.toLowerCase().includes(query.toLowerCase()),
      ),
    [filter, query],
  );

  return (
    <div className="bg-mist min-h-screen">
      <PageHeader />
      <main className="mx-auto max-w-6xl px-6 pt-12 pb-20 md:px-12">
        <section className="pb-10">
          <span className={eyebrow}>YOUR MEAL LIBRARY</span>
          <h1 className="my-4 text-6xl leading-[.92] font-bold md:text-8xl">
            Saved meals,
            <br />
            <em className="text-bite">ready to log.</em>
          </h1>
          <p className="text-sm text-[#71817f]">
            Choose a saved meal to add its nutrition to today’s food log.
          </p>
        </section>

        <div className="flex flex-col justify-between gap-4 border-b border-[#e1e9e2] pb-4 md:flex-row md:items-center">
          <label className="flex max-w-xs items-center gap-2 rounded-lg border border-[#e0e9e2] bg-white px-3 text-[#81938d]">
            <span className="text-xl">⌕</span>
            <input
              className="w-full bg-transparent py-2.5 text-xs outline-none"
              aria-label="Search saved meals"
              placeholder="Search saved meals"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
            />
          </label>
          <div className="flex gap-1" aria-label="Filter saved meals">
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

        <p className="my-5 text-[11px] text-[#81918b]">{visible.length} saved meals</p>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((meal, index) => (
            <article
              key={meal.name}
              className="overflow-hidden rounded-xl border border-[#e4ece5] bg-white"
            >
              <div
                className={`grid h-44 place-items-center text-7xl ${index % 3 === 0 ? 'bg-[#fff2e6]' : index % 3 === 1 ? 'bg-[#e9f4e5]' : 'bg-[#f1e9f6]'}`}
                aria-hidden="true"
              >
                {meal.image}
              </div>
              <div className="p-4">
                <div className="flex justify-between text-[10px] text-[#899992] uppercase">
                  <span className="font-bold tracking-widest text-[#5c9064]">{meal.category}</span>
                  <span>Saved meal</span>
                </div>
                <h2 className="mt-2 text-lg font-bold">{meal.name}</h2>
                <p className="mt-1 min-h-10 text-xs leading-5 text-[#7e8d88]">{meal.description}</p>
                <div className="mt-4 flex items-center gap-3 border-t border-[#edf1ed] pt-3 text-[11px]">
                  <strong>
                    {meal.kcal} <small className="font-normal text-[#91a09b]">kcal</small>
                  </strong>
                  <strong>
                    {meal.protein}g <small className="font-normal text-[#91a09b]">protein</small>
                  </strong>
                  <button
                    className="text-bite ml-auto font-bold"
                    onClick={() => setLoggedMeal(meal.name)}
                  >
                    {loggedMeal === meal.name ? 'Logged ✓' : 'Log meal →'}
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

        {loggedMeal && (
          <p className="mt-5 text-sm font-semibold text-[#4f8057]" role="status">
            {loggedMeal} added to today’s food log.
          </p>
        )}
        {visible.length === 0 && (
          <div className="py-20 text-center">
            <span className="text-bite text-3xl">⌕</span>
            <h2 className="mt-3 text-xl font-bold">No saved meals found</h2>
            <p className="mt-1 text-xs text-[#778983]">
              Try another search or browse a different meal category.
            </p>
          </div>
        )}
      </main>
      <PageFooter />
    </div>
  );
}
