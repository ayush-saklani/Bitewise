import { Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { getRecipes } from '../controllers/recipeController';
import type { Recipe } from '../models/recipe';
import '../styles.css';

const button =
  'inline-flex items-center gap-2 rounded-lg bg-bite px-5 py-3.5 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:bg-[#e85c37]';
const eyebrow = 'text-[10px] font-bold uppercase tracking-[.16em] text-[#6e8981]';

export default function Home() {
  const [recipes, setRecipes] = useState<Recipe[]>([]);
  const [error, setError] = useState('');
  useEffect(() => {
    getRecipes()
      .then(setRecipes)
      .catch(() => setError('Could not load recipes.'));
  }, []);
  const featured = (
    recipes.length
      ? recipes
      : [
          { id: 1, name: 'Green glow bowl', calories: 420, protein: 18 },
          { id: 2, name: 'Power pasta', calories: 510, protein: 26 },
          { id: 3, name: 'Berry breakfast', calories: 280, protein: 14 },
        ]
  ).slice(0, 3);
  return (
    <div className="overflow-hidden">
      <header className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 md:px-12">
        <Link
          className="font-display flex items-center gap-2 text-xl font-bold tracking-tight"
          to="/"
        >
          <span className="bg-bite grid size-7 place-items-center rounded-lg text-white">+</span>fit
          <span className="text-bite -ml-2">bite</span>
        </Link>
        <nav className="hidden items-center gap-8 text-xs font-semibold text-[#65737a] md:flex">
          <a href="#features">Features</a>
          <a href="#how">How it works</a>
          <Link to="/recipes">Recipes</Link>
        </nav>
        <div className="flex items-center gap-5 text-xs font-semibold">
          <Link className="hidden text-[#65737a] sm:block" to="/login">
            Log in
          </Link>
          <Link className={`${button} px-4 py-2.5`} to="/register">
            Get started â†—
          </Link>
        </div>
      </header>
      <main>
        <section className="grid items-center gap-14 bg-[#eaf5e8] px-6 py-16 md:min-h-[640px] md:grid-cols-[.85fr_1.15fr] md:px-12 md:py-24">
          <div className="mx-auto w-full max-w-xl">
            <span className="inline-flex items-center gap-2 rounded-full bg-[#d8ebd5] px-3 py-2 text-[11px] font-bold text-[#47704c]">
              <i className="size-2 rounded-full bg-[#54ae5e]" />
              Your smarter food companion
            </span>
            <h1 className="my-7 text-7xl leading-[.9] font-bold tracking-[-.075em] sm:text-8xl">
              Eat smart.
              <br />
              <span className="text-bite">Feel strong.</span>
            </h1>
            <p className="max-w-md text-base leading-7 text-[#5f7074]">
              Fit Bite makes healthy choices easier. Log your meals in seconds, understand your
              nutrition, and build habits that actually last.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-5">
              <Link className={button} to="/register">
                Start logging free â†—
              </Link>
              <a className="text-sm font-bold text-[#476268]" href="#how">
                â–· &nbsp;See how it works
              </a>
            </div>
            <div className="mt-12 flex items-center gap-3 text-xs leading-5 text-[#758589]">
              <span className="flex -space-x-2">
                <i className="grid size-8 place-items-center rounded-full border-2 border-[#eaf5e8] bg-[#6e9a71] text-[9px] font-bold text-white">
                  AK
                </i>
                <i className="grid size-8 place-items-center rounded-full border-2 border-[#eaf5e8] bg-[#d7a386] text-[9px] font-bold text-white">
                  JM
                </i>
                <i className="grid size-8 place-items-center rounded-full border-2 border-[#eaf5e8] bg-[#9e7c65] text-[9px] font-bold text-white">
                  RS
                </i>
              </span>
              <span>
                <strong className="text-[#263b3e]">10,000+ people</strong>
                <br />
                are building better habits
              </span>
            </div>
          </div>
          <div className="md:rotate-1.5 relative mx-auto w-full max-w-xl rounded-2xl border border-[#deebe0] bg-white p-5 shadow-[0_25px_50px_#71977826]">
            <div className="flex items-center justify-between text-[10px] text-[#8a9a99]">
              <strong className="font-display text-sm text-[#19332d]">âœš fitbite</strong>
              <span>Tuesday, May 21ã€€â–£</span>
              <span className="grid size-7 place-items-center rounded-full bg-[#dcecdf] text-[#4f775a]">
                AS
              </span>
            </div>
            <div className="my-7 flex items-end justify-between">
              <div>
                <small className="text-[9px] font-bold tracking-widest text-[#8ea09a]">
                  GOOD MORNING, AYUSH
                </small>
                <h2 className="mt-1 text-3xl leading-none font-bold">
                  Ready to fuel
                  <br />
                  your day?
                </h2>
              </div>
              <span className="rounded-full bg-[#fff2e7] px-3 py-2 text-[10px] font-bold text-[#d2764d]">
                âœ¦ 8 day streak
              </span>
            </div>
            <div className="grid gap-3 sm:grid-cols-[1.15fr_1fr]">
              <div className="rounded-xl border border-[#e5eee6] bg-[#f7faf7] p-4">
                <div className="flex justify-between text-xs font-bold text-[#638078]">
                  <span>Today's calories</span>
                  <span>â€¢â€¢â€¢</span>
                </div>
                <div className="mx-auto my-4 grid size-32 place-items-center rounded-full border-[10px] border-[#d6ecda] border-r-[#64b872]">
                  <div className="text-center">
                    <strong className="font-display block text-2xl">1,240</strong>
                    <small className="text-[9px] text-[#8ba098]">of 2,100 kcal</small>
                  </div>
                </div>
                <div className="flex justify-between text-[9px] text-[#83938f]">
                  <span>
                    â— Protein <b className="block pl-3 text-[#435c58]">68g</b>
                  </span>
                  <span className="text-[#f4a35b]">
                    â— Carbs <b className="block pl-3 text-[#435c58]">142g</b>
                  </span>
                  <span className="text-[#9883c5]">
                    â— Fat <b className="block pl-3 text-[#435c58]">41g</b>
                  </span>
                </div>
              </div>
              <div className="rounded-xl border border-[#e5eee6] bg-[#f7faf7] p-4">
                <div className="text-xs font-bold text-[#638078]">Quick add</div>
                <div className="mt-4 grid grid-cols-2 gap-2">
                  {[
                    ['âœ¦', 'Ask AI'],
                    ['âŒ', 'Scan'],
                    ['â–£', 'Photo'],
                    ['â—‰', 'Voice'],
                  ].map(([icon, label]) => (
                    <button
                      key={label}
                      className="hover:border-bite flex flex-col items-center gap-2 rounded-lg border border-[#e0ebe2] bg-white py-3 text-[#50735b]"
                    >
                      <span>{icon}</span>
                      <small className="text-[10px] text-[#83938f]">{label}</small>
                    </button>
                  ))}
                </div>
              </div>
            </div>
            <div className="mt-3 rounded-xl border border-[#e5eee6] bg-[#f7faf7] p-4">
              <div className="flex justify-between text-xs font-bold text-[#638078]">
                Today's meals{' '}
                <Link className="text-bite" to="/dashboard">
                  View all
                </Link>
              </div>
              {[
                ['â˜€', 'Breakfast', 'Greek yogurt, berries & granola', '420'],
                ['â—’', 'Lunch', 'Chicken avocado salad', '510'],
                ['ï¼‹', 'Dinner', 'What are you having?', ''],
              ].map(([icon, name, desc, kcal]) => (
                <div
                  key={name}
                  className="mt-3 flex items-center gap-3 border-t border-[#e4eee5] pt-3"
                >
                  <span className="text-bite grid size-8 place-items-center rounded-lg bg-[#fff0dd]">
                    {icon}
                  </span>
                  <div className="flex-1">
                    <b className="block text-xs text-[#3c5551]">{name}</b>
                    <small className="text-[10px] text-[#91a09c]">{desc}</small>
                  </div>
                  <b className="text-xs text-[#4e6761]">
                    {kcal} <small className="font-normal">{kcal ? 'kcal' : 'Add meal'}</small>
                  </b>
                </div>
              ))}
            </div>
            <div className="absolute -bottom-6 -left-3 flex items-center gap-3 rounded-xl bg-[#243f3a] px-4 py-3 text-white shadow-lg">
              <span className="bg-bite grid size-8 place-items-center rounded-lg">âœ¦</span>
              <span>
                <b className="block text-[11px]">AI meal log</b>
                <small className="text-[9px] text-[#a9c0b7]">â€œ2 eggs and avocado toastâ€</small>
              </span>
              <b className="text-green-300">âœ“</b>
            </div>
          </div>
        </section>
        <section className="mx-auto flex max-w-7xl flex-wrap items-center gap-6 px-6 py-8 text-xs text-[#8b9a9b] md:px-12">
          <span className="font-bold tracking-widest">BUILT FOR REAL LIFE</span>
          <p className="font-display text-base">
            One simple place for your{' '}
            <strong className="text-[#253e3d]">food, fitness & focus.</strong>
          </p>
          <div className="h-px min-w-24 flex-1 bg-[#d9e6dc]" />
        </section>
        <section id="features" className="mx-auto max-w-7xl px-6 py-20 md:px-12 md:py-28">
          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <div>
              <span className={eyebrow}>01ã€€Everything in one place</span>
              <h2 className="mt-4 text-5xl leading-none font-bold md:text-7xl">
                Less tracking.
                <br />
                <em className="text-bite">More living.</em>
              </h2>
            </div>
            <p className="max-w-xs text-sm leading-6 text-[#6c7c7e]">
              Whether you type it, snap it, scan it, or say it, Fit Bite turns everyday meals into a
              clear picture of your health.
            </p>
          </div>
          <div className="mt-12 grid gap-4 md:grid-cols-3">
            {[
              [
                'âœ¦',
                'Log with AI',
                'Describe your meal naturally. Our AI creates an editable nutrition draft in seconds.',
              ],
              [
                'âŒ',
                'Know your numbers',
                'See calories, macros, and daily totals without the spreadsheet headache.',
              ],
              [
                'â—‰',
                'Build your rhythm',
                'Save recipes, spot patterns, and make small changes that add up over time.',
              ],
            ].map(([icon, title, copy], index) => (
              <article key={title} className="rounded-2xl border border-[#e0e9e2] p-7">
                <span
                  className={`grid size-11 place-items-center rounded-xl text-xl ${index === 0 ? 'bg-[#fff0e4] text-[#ed8455]' : index === 1 ? 'bg-[#e7f1f6] text-[#5b9db8]' : 'bg-[#e3f1e3] text-[#67a76c]'}`}
                >
                  {icon}
                </span>
                <h3 className="mt-6 text-xl font-bold">{title}</h3>
                <p className="mt-2 min-h-12 text-sm leading-6 text-[#718083]">{copy}</p>
                <Link
                  className="text-bite mt-4 inline-block text-xs font-bold"
                  to={index === 2 ? '/recipes' : '/register'}
                >
                  Explore more â†—
                </Link>
              </article>
            ))}
          </div>
        </section>
        <section
          id="how"
          className="bg-forest grid gap-12 px-6 py-20 text-white md:grid-cols-[.8fr_1.2fr] md:px-[10%] md:py-24"
        >
          <div>
            <span className="text-xs font-bold text-[#f98b64]">02ã€€FROM THOUGHT TO LOGGED</span>
            <h2 className="mt-4 text-5xl leading-none font-bold">
              Your meal.
              <br />
              <em className="text-bite">Made simple.</em>
            </h2>
            <p className="my-7 max-w-sm text-sm leading-6 text-[#abc0b7]">
              There is no perfect way to log. Fit Bite meets you where you are and keeps every entry
              editable, transparent, and yours.
            </p>
            <Link className={button} to="/register">
              Create your free account â†—
            </Link>
          </div>
          <div>
            {[
              [
                '01',
                'Tell us what you ate',
                'Type a quick note, record your voice, or take a photo of the label.',
              ],
              [
                '02',
                'Review your AI draft',
                'Check ingredients and serving sizes before anything is saved.',
              ],
              ['03', 'See the bigger picture', 'Watch your daily summary grow with every meal.'],
            ].map(([n, title, copy]) => (
              <article key={n} className="flex items-center gap-6 border-t border-[#49675e] py-6">
                <b className="text-bite text-xs">{n}</b>
                <div className="flex-1">
                  <h3 className="text-lg font-bold">{title}</h3>
                  <p className="mt-1 text-xs text-[#a7bdb4]">{copy}</p>
                </div>
                <span className="text-xl text-[#8da89b]">â†’</span>
              </article>
            ))}
          </div>
        </section>
        <section className="mx-auto max-w-7xl bg-[#fdfdfb] px-6 py-20 md:px-12 md:py-28">
          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <div>
              <span className={eyebrow}>03ã€€Fuel your day</span>
              <h2 className="mt-4 text-5xl leading-none font-bold md:text-7xl">
                Good food,
                <br />
                <em className="text-bite">ready to go.</em>
              </h2>
            </div>
            <p className="max-w-xs text-sm leading-6 text-[#6c7c7e]">
              Start with a little inspiration. Every recipe comes with nutrition you can understand
              and ingredients you can trust.
            </p>
          </div>
          {error ? (
            <p role="alert" className="text-bite mt-8">
              {error}
            </p>
          ) : (
            <div className="mt-12 grid gap-4 md:grid-cols-3">
              {featured.map((recipe, index) => (
                <Link
                  to="/recipes"
                  key={recipe.id}
                  className={`rounded-2xl p-5 transition hover:-translate-y-1 ${index === 0 ? 'bg-[#fff3e7]' : index === 1 ? 'bg-[#e9f4e5]' : 'bg-[#f1e9f6]'}`}
                >
                  <div className="mb-5 grid h-44 place-items-center rounded-xl bg-white/70 text-7xl">
                    {['ðŸ¥—', 'ðŸ', 'ðŸ«'][index]}
                  </div>
                  <small className="text-[10px] font-bold tracking-widest text-[#7f9289]">
                    {['20 MIN Â· LUNCH', '35 MIN Â· DINNER', '10 MIN Â· BREAKFAST'][index]}
                  </small>
                  <h3 className="mt-2 text-xl font-bold">{recipe.name}</h3>
                  <p className="mt-1 text-xs text-[#82918d]">
                    {recipe.calories} kcal <span className="text-bite">Â·</span> {recipe.protein}g
                    protein
                  </p>
                </Link>
              ))}
            </div>
          )}
          <div className="mt-8 text-center">
            <Link className="text-bite text-sm font-bold" to="/recipes">
              See all recipes â†’
            </Link>
          </div>
        </section>
      </main>
      <footer className="mx-auto flex max-w-7xl flex-col justify-between gap-4 border-t border-[#dfe9e1] px-6 py-7 text-xs text-[#8d9c9d] sm:flex-row sm:items-center md:px-12">
        <Link
          className="font-display flex items-center gap-2 text-lg font-bold text-[#17252c]"
          to="/"
        >
          <span className="bg-bite grid size-6 place-items-center rounded-md text-white">+</span>fit
          <span className="text-bite -ml-2">bite</span>
        </Link>
        <p>Small choices. Stronger you.</p>
        <span>Â© 2025 Fit Bite</span>
      </footer>
    </div>
  );
}
