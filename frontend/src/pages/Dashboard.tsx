import { useState } from 'react';
import { Link } from 'react-router-dom';
import '../styles.css';
import { PageFooter, PageHeader } from './PageLayout';

const initialMeals = [
  {
    icon: '☀',
    type: 'BREAKFAST',
    name: 'Greek yogurt & berries',
    protein: 22,
    kcal: 320,
    color: 'bg-[#fff0d9] text-[#d58a4f]',
  },
  {
    icon: '◒',
    type: 'LUNCH',
    name: 'Chicken avocado bowl',
    protein: 38,
    kcal: 510,
    color: 'bg-[#e8f2df] text-[#70976b]',
  },
];

export default function Dashboard() {
  const [snack, setSnack] = useState(false);
  const [water, setWater] = useState(5);
  const calories = snack ? 1420 : 1240;
  const calorieGoal = 2100;
  const calorieProgress = Math.round((calories / calorieGoal) * 100);
  const loggedMeals = snack
    ? [
        ...initialMeals,
        {
          icon: '✦',
          type: 'SNACK',
          name: 'Apple & almond butter',
          protein: 6,
          kcal: 180,
          color: 'bg-[#f1e9f6] text-[#957cb2]',
        },
      ]
    : initialMeals;

  return (
    <div className="min-h-screen bg-[#f5f7f3]">
      <PageHeader />
      <main className="mx-auto max-w-7xl px-5 pt-5 pb-20 md:px-12 md:pt-8">
        <section className="bg-forest relative isolate overflow-hidden rounded-[2rem] px-7 py-8 text-white shadow-[0_22px_55px_-35px_#243f3a] md:px-11 md:py-10">
          <div className="pointer-events-none absolute -top-32 -right-20 -z-10 size-[25rem] rounded-full border border-white/10" />
          <div className="grid gap-8 md:grid-cols-[1fr_auto] md:items-end">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-[10px] font-bold tracking-[.16em] text-[#c4d7cc]">
                <span className="size-1.5 rounded-full bg-[#a8d58e]" /> YOUR DAILY CHECK-IN
              </span>
              <p className="mt-5 text-xs font-medium text-[#b8cbc1]">TUESDAY, MAY 21</p>
              <h1 className="mt-2 text-5xl leading-none font-bold tracking-[-.06em] sm:text-6xl">
                Good morning, <span className="text-[#f7a27e]">Ayush.</span>
              </h1>
              <p className="mt-4 max-w-lg text-sm leading-6 text-[#c1d0c9]">
                You’re building a steady rhythm. Keep logging what you eat and the bigger picture
                will take care of itself.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <div className="flex items-center gap-3 rounded-xl border border-white/15 bg-white/5 px-4 py-3">
                <span className="grid size-10 place-items-center rounded-lg bg-[#fa744c] text-lg">
                  ✦
                </span>
                <span>
                  <strong className="font-display block text-lg">8 days</strong>
                  <small className="text-[10px] text-[#c1d0c9]">current streak</small>
                </span>
              </div>
              <Link
                className="rounded-xl bg-[#fa744c] px-5 py-4 text-xs font-bold text-white transition hover:bg-[#e85c37]"
                to="/recipes"
              >
                Log a meal <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </section>

        <section
          className="mt-6 grid gap-4 lg:grid-cols-[1.45fr_.75fr]"
          aria-label="Today's nutrition summary"
        >
          <article className="rounded-[1.5rem] border border-[#e5ebe3] bg-white p-6 shadow-[0_12px_32px_-28px_#243f3a] md:p-7">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <span className="text-[10px] font-bold tracking-[.16em] text-[#82918a]">
                  YOUR DAILY OVERVIEW
                </span>
                <h2 className="font-display mt-1 text-2xl font-bold tracking-tight text-[#243f3a]">
                  Nutrition so far
                </h2>
              </div>
              <span className="rounded-full bg-[#f4f6f2] px-3 py-2 text-[10px] font-semibold text-[#82918a]">
                Goal · {calorieGoal.toLocaleString()} kcal
              </span>
            </div>
            <div className="mt-7 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
              <div>
                <p className="text-xs font-medium text-[#82918a]">Calories logged</p>
                <p className="font-display mt-1 text-5xl font-bold tracking-[-.06em] text-[#243f3a] sm:text-6xl">
                  {calories.toLocaleString()}{' '}
                  <span className="text-base font-medium tracking-normal text-[#82918a]">kcal</span>
                </p>
              </div>
              <p className="text-sm font-semibold text-[#5b8064]">
                {(calorieGoal - calories).toLocaleString()} kcal to goal
              </p>
            </div>
            <div className="mt-5 h-3 overflow-hidden rounded-full bg-[#edf1eb]">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#86bf79] to-[#f1a16d] transition-all"
                style={{ width: `${calorieProgress}%` }}
              />
            </div>
            <div className="mt-2 flex justify-between text-[10px] text-[#9aa69f]">
              <span>0 kcal</span>
              <span>{calorieProgress}% of daily goal</span>
              <span>{calorieGoal.toLocaleString()} kcal</span>
            </div>

            <div className="mt-7 grid grid-cols-3 gap-2 sm:gap-3">
              {[
                {
                  label: 'Protein',
                  value: snack ? 84 : 68,
                  goal: 120,
                  color: 'bg-[#72ad73]',
                  tint: 'bg-[#edf6eb]',
                },
                {
                  label: 'Carbs',
                  value: snack ? 176 : 142,
                  goal: 220,
                  color: 'bg-[#e6a25d]',
                  tint: 'bg-[#fbf2e8]',
                },
                {
                  label: 'Fat',
                  value: snack ? 49 : 41,
                  goal: 70,
                  color: 'bg-[#9b84bf]',
                  tint: 'bg-[#f2eef7]',
                },
              ].map((macro) => (
                <div key={macro.label} className="rounded-xl border border-[#edf0eb] p-3 sm:p-4">
                  <div className="flex items-center gap-1.5 text-[10px] font-semibold text-[#82918a]">
                    <span className={`size-2 rounded-full ${macro.color}`} />
                    {macro.label}
                  </div>
                  <p className="font-display mt-3 text-xl font-bold text-[#243f3a] sm:text-2xl">
                    {macro.value}
                    <small className="ml-1 text-[10px] font-medium text-[#9aa69f]">g</small>
                  </p>
                  <p className="text-[9px] text-[#9aa69f]">of {macro.goal}g</p>
                  <div className={`mt-3 h-1.5 overflow-hidden rounded-full ${macro.tint}`}>
                    <div
                      className={`h-full rounded-full ${macro.color}`}
                      style={{ width: `${Math.min((macro.value / macro.goal) * 100, 100)}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </article>

          <article className="relative isolate overflow-hidden rounded-[1.5rem] bg-[#e8f1f0] p-6 shadow-[0_12px_32px_-28px_#243f3a] md:p-7">
            <div className="pointer-events-none absolute -right-10 -bottom-24 -z-10 size-64 rounded-full border border-[#bfd5d2]" />
            <div className="flex items-start justify-between">
              <div>
                <span className="text-[10px] font-bold tracking-[.16em] text-[#719094]">
                  A SMALL RESET
                </span>
                <h2 className="font-display mt-1 text-2xl font-bold text-[#294c55]">Water check</h2>
              </div>
              <span className="grid size-10 place-items-center rounded-xl bg-white/70 text-lg">
                💧
              </span>
            </div>
            <p className="font-display mt-8 text-5xl font-bold tracking-[-.05em] text-[#294c55]">
              {water}
              <span className="ml-2 text-sm font-medium tracking-normal text-[#81999d]">
                / 8 glasses
              </span>
            </p>
            <div
              className="mt-5 grid grid-cols-8 gap-1.5"
              aria-label={`${water} of 8 glasses of water`}
            >
              {Array.from({ length: 8 }, (_, index) => (
                <span
                  key={index}
                  className={`h-9 rounded-md border transition ${index < water ? 'border-[#6db6c1] bg-[#6db6c1]' : 'border-[#c7dddc] bg-white/60'}`}
                />
              ))}
            </div>
            <p className="mt-3 text-xs leading-5 text-[#719094]">
              {water >= 8
                ? 'Daily water goal reached. Nice work.'
                : `${8 - water} more ${8 - water === 1 ? 'glass' : 'glasses'} to reach your daily goal.`}
            </p>
            <button
              className="mt-6 rounded-xl bg-[#294c55] px-4 py-3 text-xs font-bold text-white transition hover:bg-[#1e3e46] disabled:cursor-default disabled:bg-[#6d9294]"
              onClick={() => setWater((current) => Math.min(current + 1, 8))}
              disabled={water >= 8}
            >
              {water >= 8 ? 'Goal complete ✓' : '+ Add a glass'}
            </button>
          </article>
        </section>

        <section className="mt-7">
          <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
            <div>
              <span className="text-[10px] font-bold tracking-[.16em] text-[#82918a]">
                YOUR FOOD LOG
              </span>
              <h2 className="font-display mt-1 text-2xl font-bold tracking-tight text-[#243f3a]">
                Today’s meals
              </h2>
            </div>
            <Link
              className="text-xs font-bold text-[#63856a] transition hover:text-[#345d3d]"
              to="/recipes"
            >
              Open meal library →
            </Link>
          </div>
          <div className="grid gap-3 md:grid-cols-2">
            {loggedMeals.map((meal, index) => (
              <article
                key={meal.type}
                className="flex items-center gap-3 rounded-2xl border border-[#e5ebe3] bg-white p-4 shadow-[0_8px_26px_-24px_#243f3a] sm:gap-4 sm:p-5"
              >
                <span
                  className={`grid size-12 shrink-0 place-items-center rounded-[1rem] text-xl ${meal.color}`}
                >
                  {meal.icon}
                </span>
                <div className="min-w-0 flex-1">
                  <span className="text-[9px] font-bold tracking-[.14em] text-[#82918a]">
                    {meal.type} · {index === 0 ? '8:30 AM' : index === 1 ? '12:45 PM' : 'JUST NOW'}
                  </span>
                  <h3 className="font-display mt-1 truncate text-base font-bold text-[#243f3a]">
                    {meal.name}
                  </h3>
                  <p className="mt-1 text-[10px] text-[#82918a]">{meal.protein}g protein</p>
                </div>
                <div className="text-right">
                  <strong className="font-display text-lg text-[#243f3a]">{meal.kcal}</strong>
                  <small className="ml-1 text-[9px] text-[#82918a]">kcal</small>
                  <span className="mt-1 block text-[9px] font-semibold text-[#6d9b70]">
                    Logged ✓
                  </span>
                </div>
              </article>
            ))}
            <Link
              to="/recipes"
              className="group flex min-h-24 items-center justify-center gap-3 rounded-2xl border border-dashed border-[#cedbcf] bg-[#fbfcfa] p-5 text-sm font-semibold text-[#63856a] transition hover:border-[#9bb99a] hover:bg-white"
            >
              <span className="grid size-9 place-items-center rounded-full bg-[#eaf4e8] text-lg transition group-hover:bg-[#dcedd8]">
                +
              </span>
              Log another saved meal
            </Link>
          </div>
        </section>

        <section className="mt-7 flex flex-col justify-between gap-5 rounded-[1.5rem] bg-[#fff0e7] p-6 sm:flex-row sm:items-center sm:p-7">
          <div>
            <span className="text-[10px] font-bold tracking-[.16em] text-[#b77b5e]">
              KEEP YOUR RHYTHM
            </span>
            <h2 className="font-display mt-1 text-xl font-bold text-[#4b3b32]">
              Small choices add up.
            </h2>
            <p className="mt-1 text-xs text-[#8e7668]">
              Your 8-day streak is a great start. Come back tomorrow and keep it going.
            </p>
          </div>
          <div className="flex items-center gap-2 rounded-xl bg-white/75 px-4 py-3">
            <span className="text-xl text-[#fa744c]">✦</span>
            <span>
              <strong className="font-display block text-sm text-[#4b3b32]">8 days</strong>
              <small className="text-[9px] text-[#8e7668]">in a row</small>
            </span>
          </div>
        </section>
      </main>
      <PageFooter />
    </div>
  );
}
