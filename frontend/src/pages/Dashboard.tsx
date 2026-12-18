import { useState } from 'react';
import { Link } from 'react-router-dom';
import '../styles.css';
import MagicBento from './MagicBento';
import { PageFooter, PageHeader } from './PageLayout';
const macros = [
  { label: 'Protein', value: 105, target: 140, color: 'bg-[#75af76]', tint: 'bg-[#eaf3e8]' },
  { label: 'Carbs', value: 180, target: 250, color: 'bg-[#e4a05f]', tint: 'bg-[#f8eee3]' },
  { label: 'Fat', value: 55, target: 75, color: 'bg-[#9b84bf]', tint: 'bg-[#f0ecf5]' },
];

const meals = [
  {
    icon: '☀',
    type: 'BREAKFAST',
    time: '8:30 AM',
    name: 'Greek yogurt & berries',
    protein: '22g protein',
    kcal: 320,
    color: 'bg-[#fff0d9] text-[#d58a4f]',
  },
  {
    icon: '◒',
    type: 'LUNCH',
    time: '12:45 PM',
    name: 'Chicken avocado bowl',
    protein: '38g protein',
    kcal: 510,
    color: 'bg-[#e8f2df] text-[#70976b]',
  },
];

function SmallMetric({ label, value, detail }: { label: string; value: string; detail: string }) {
  return (
    <div className="rounded-xl bg-[#f6f8f5] p-4">
      <p className="text-[10px] font-semibold text-[#82918a]">{label}</p>
      <p className="font-display mt-2 text-2xl font-bold tracking-tight text-[#243f3a]">{value}</p>
      <p className="mt-1 text-[10px] text-[#98a59f]">{detail}</p>
    </div>
  );
}

export default function Dashboard() {
  const [water, setWater] = useState(1600);
  const [snack, setSnack] = useState(false);
  const calorieGoal = 2200;
  const calories = snack ? 1830 : 1650;
  const remaining = Math.max(calorieGoal - calories, 0);
  const calorieProgress = Math.min((calories / calorieGoal) * 100, 100);
  const todaysMeals = snack
    ? [
        ...meals,
        {
          icon: '✦',
          type: 'SNACK',
          time: 'JUST NOW',
          name: 'Apple & almond butter',
          protein: '6g protein',
          kcal: 180,
          color: 'bg-[#f1e9f6] text-[#957cb2]',
        },
      ]
    : meals;

  return (
    <div className="min-h-screen bg-[#f5f7f3]">
      <PageHeader />
      <main className="mx-auto max-w-7xl px-5 pt-5 pb-20 md:px-12 md:pt-8">
        <section className="bg-forest relative isolate overflow-hidden rounded-[2rem] px-7 py-8 text-white shadow-[0_22px_55px_-35px_#243f3a] md:px-11 md:py-9">
          <div className="pointer-events-none absolute -top-32 -right-20 -z-10 size-[25rem] rounded-full border border-white/10" />
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-[10px] font-bold tracking-[.16em] text-[#c4d7cc]">
                  <span className="size-1.5 rounded-full bg-[#a8d58e]" /> YOUR DAILY CHECK-IN
                </span>
                <span className="rounded-full bg-[#f7a27e]/15 px-3 py-1.5 text-[9px] font-semibold text-[#f8b698]">
                  ILLUSTRATIVE SAMPLE DATA
                </span>
              </div>
              <p className="mt-5 text-xs font-medium text-[#b8cbc1]">TUESDAY, MAY 21</p>
              <h1 className="mt-2 text-5xl leading-none font-bold tracking-[-.06em] sm:text-6xl">
                Good morning, <span className="text-[#f7a27e]">Ayush.</span>
              </h1>
              <p className="mt-4 max-w-xl text-sm leading-6 text-[#c1d0c9]">
                Your food, body progress, activity, and logging habits in one clear view.
              </p>
            </div>
            <Link
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#fa744c] px-5 py-4 text-xs font-bold text-white transition hover:bg-[#e85c37]"
              to="/recipes"
            >
              Log a meal <span aria-hidden="true">→</span>
            </Link>
          </div>
        </section>

        <section className="mt-7" aria-labelledby="nutrition-title">
          <div className="mb-4 flex items-end justify-between gap-3">
            <div>
              <span className="text-[10px] font-bold tracking-[.16em] text-[#82918a]">
                01 · DAILY INTAKE
              </span>
              <h2
                id="nutrition-title"
                className="font-display mt-1 text-2xl font-bold tracking-tight text-[#243f3a]"
              >
                Nutrition
              </h2>
            </div>
            <span className="text-[10px] text-[#82918a]">Calculated from logged meals</span>
          </div>
          {/* <MagicBento
            columns={4}
            rowHeight={200}
            gap={12}
            radius={20}
            enableBorderGlow
            enableSpotlight
            spotlightRadius={300}
            clickEffect
            enableStars={false}
            particleCount={24}
            enableTilt={false}
            enableMagnetism={false}
            textAutoHide
            intro
          /> */}
          <div className="grid gap-4 lg:grid-cols-[1.55fr_.8fr]">
            <article className="rounded-[1.5rem] border border-[#e5ebe3] bg-white p-6 shadow-[0_12px_32px_-28px_#243f3a] md:p-7">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <span className="text-[10px] font-bold tracking-[.14em] text-[#82918a]">
                    CALORIES CONSUMED
                  </span>
                  <p className="font-display mt-2 text-5xl font-bold tracking-[-.06em] text-[#243f3a] sm:text-6xl">
                    {calories.toLocaleString()}
                    <span className="ml-2 text-sm font-medium tracking-normal text-[#82918a]">
                      kcal
                    </span>
                  </p>
                </div>
                <div className="rounded-xl bg-[#f6f8f5] px-4 py-3 text-right">
                  <p className="text-[10px] font-semibold text-[#82918a]">Daily target</p>
                  <p className="font-display mt-1 text-lg font-bold text-[#243f3a]">
                    {calorieGoal.toLocaleString()} kcal
                  </p>
                </div>
              </div>
              <div className="mt-6 h-3 overflow-hidden rounded-full bg-[#edf1eb]">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[#86bf79] to-[#f1a16d]"
                  style={{ width: `${calorieProgress}%` }}
                />
              </div>
              <div className="mt-2 flex justify-between text-[10px] text-[#98a59f]">
                <span>{Math.round(calorieProgress)}% of target</span>
                <strong className="font-semibold text-[#5b8064]">
                  {remaining.toLocaleString()} kcal remaining
                </strong>
              </div>
              <div className="mt-7 grid grid-cols-3 gap-2 sm:gap-3">
                {macros.map((macro) => (
                  <div key={macro.label} className="rounded-xl border border-[#edf0eb] p-3 sm:p-4">
                    <div className="flex items-center gap-1.5 text-[10px] font-semibold text-[#82918a]">
                      <span className={`size-2 rounded-full ${macro.color}`} />
                      {macro.label}
                    </div>
                    <p className="font-display mt-3 text-xl font-bold text-[#243f3a] sm:text-2xl">
                      {macro.value}
                      <small className="ml-1 text-[10px] font-medium text-[#9aa69f]">g</small>
                    </p>
                    <p className="text-[9px] text-[#9aa69f]">of {macro.target}g target</p>
                    <div className={`mt-3 h-1.5 overflow-hidden rounded-full ${macro.tint}`}>
                      <div
                        className={`h-full rounded-full ${macro.color}`}
                        style={{ width: `${Math.min((macro.value / macro.target) * 100, 100)}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-4 grid grid-cols-3 gap-2 border-t border-[#edf0eb] pt-4 sm:gap-3">
                <SmallMetric label="Fibre" value="24 g" detail="daily total" />
                <SmallMetric label="Sugar" value="38 g" detail="daily total" />
                <SmallMetric label="Sodium" value="1,850 mg" detail="daily total" />
              </div>
            </article>

            <article className="relative isolate overflow-hidden rounded-[1.5rem] bg-[#e8f1f0] p-6 shadow-[0_12px_32px_-28px_#243f3a] md:p-7">
              <div className="pointer-events-none absolute -right-10 -bottom-24 -z-10 size-64 rounded-full border border-[#bfd5d2]" />
              <div className="flex items-start justify-between">
                <div>
                  <span className="text-[10px] font-bold tracking-[.16em] text-[#719094]">
                    HYDRATION
                  </span>
                  <h3 className="font-display mt-1 text-2xl font-bold text-[#294c55]">Water</h3>
                </div>
                <span className="grid size-10 place-items-center rounded-xl bg-white/70 text-lg">
                  💧
                </span>
              </div>
              <p className="font-display mt-8 text-5xl font-bold tracking-[-.05em] text-[#294c55]">
                {(water / 1000).toFixed(2)}
                <span className="ml-2 text-sm font-medium tracking-normal text-[#81999d]">
                  / 2.0 L
                </span>
              </p>
              <div className="mt-5 h-2 overflow-hidden rounded-full bg-white/70">
                <div
                  className="h-full rounded-full bg-[#6db6c1] transition-all"
                  style={{ width: `${Math.min((water / 2000) * 100, 100)}%` }}
                />
              </div>
              <p className="mt-3 text-xs leading-5 text-[#719094]">
                {water >= 2000
                  ? 'Daily water target reached.'
                  : `${2000 - water} ml to your daily target.`}
              </p>
              <button
                className="mt-6 rounded-xl bg-[#294c55] px-4 py-3 text-xs font-bold text-white transition hover:bg-[#1e3e46] disabled:cursor-default disabled:bg-[#6d9294]"
                onClick={() => setWater((current) => Math.min(current + 250, 2000))}
                disabled={water >= 2000}
              >
                {water >= 2000 ? 'Target reached ✓' : '+ Add 250 ml'}
              </button>
            </article>
          </div>
        </section>

        <section className="mt-8" aria-labelledby="progress-title">
          <div className="mb-4">
            <span className="text-[10px] font-bold tracking-[.16em] text-[#82918a]">
              02 · YOUR TRENDS
            </span>
            <h2
              id="progress-title"
              className="font-display mt-1 text-2xl font-bold tracking-tight text-[#243f3a]"
            >
              Body progress
            </h2>
          </div>
          <article className="grid gap-3 rounded-[1.5rem] border border-[#e5ebe3] bg-white p-4 shadow-[0_12px_32px_-28px_#243f3a] sm:grid-cols-3 sm:p-5">
            <div className="rounded-xl bg-[#f6f8f5] p-5">
              <p className="text-[10px] font-semibold text-[#82918a]">CURRENT WEIGHT</p>
              <p className="font-display mt-2 text-3xl font-bold tracking-tight text-[#243f3a]">
                75.2 <small className="text-sm font-medium text-[#82918a]">kg</small>
              </p>
              <p className="mt-1 text-[10px] text-[#98a59f]">Latest recorded</p>
            </div>
            <div className="rounded-xl bg-[#f6f8f5] p-5">
              <p className="text-[10px] font-semibold text-[#82918a]">7-DAY AVERAGE</p>
              <p className="font-display mt-2 text-3xl font-bold tracking-tight text-[#243f3a]">
                75.5 <small className="text-sm font-medium text-[#82918a]">kg</small>
              </p>
              <p className="mt-1 text-[10px] text-[#98a59f]">Based on recorded weigh-ins</p>
            </div>
            <div className="rounded-xl bg-[#f6f8f5] p-5">
              <p className="text-[10px] font-semibold text-[#82918a]">TARGET WEIGHT</p>
              <p className="font-display mt-2 text-3xl font-bold tracking-tight text-[#243f3a]">
                70.0 <small className="text-sm font-medium text-[#82918a]">kg</small>
              </p>
              <p className="mt-1 text-[10px] text-[#98a59f]">Your personal goal</p>
            </div>
          </article>
        </section>

        <section className="mt-8 grid gap-4 lg:grid-cols-2" aria-label="Activity and consistency">
          <article className="rounded-[1.5rem] border border-[#e5ebe3] bg-white p-6 shadow-[0_12px_32px_-28px_#243f3a] md:p-7">
            <span className="text-[10px] font-bold tracking-[.16em] text-[#82918a]">
              03 · DAILY MOVEMENT
            </span>
            <h2 className="font-display mt-1 text-2xl font-bold tracking-tight text-[#243f3a]">
              Activity
            </h2>
            <div className="mt-5 grid grid-cols-2 gap-3">
              <div className="rounded-xl bg-[#f6f8f5] p-4">
                <p className="text-[10px] font-semibold text-[#82918a]">STEPS</p>
                <p className="font-display mt-2 text-3xl font-bold text-[#243f3a]">7,450</p>
                <p className="mt-1 text-[10px] text-[#98a59f]">steps today</p>
              </div>
              <div className="rounded-xl bg-[#f6f8f5] p-4">
                <p className="text-[10px] font-semibold text-[#82918a]">ACTIVE MINUTES</p>
                <p className="font-display mt-2 text-3xl font-bold text-[#243f3a]">
                  42 <small className="text-sm font-medium text-[#82918a]">min</small>
                </p>
                <p className="mt-1 text-[10px] text-[#98a59f]">movement today</p>
              </div>
            </div>
          </article>
          <article className="rounded-[1.5rem] border border-[#e5ebe3] bg-white p-6 shadow-[0_12px_32px_-28px_#243f3a] md:p-7">
            <span className="text-[10px] font-bold tracking-[.16em] text-[#82918a]">
              04 · BUILDING A RHYTHM
            </span>
            <h2 className="font-display mt-1 text-2xl font-bold tracking-tight text-[#243f3a]">
              Consistency
            </h2>
            <div className="mt-5 grid grid-cols-2 gap-3">
              <div className="rounded-xl bg-[#eaf3e8] p-4">
                <p className="text-[10px] font-semibold text-[#69866c]">DAYS LOGGED</p>
                <p className="font-display mt-2 text-3xl font-bold text-[#345d3d]">
                  5<span className="text-base font-medium text-[#78977b]"> / 7</span>
                </p>
                <div className="mt-3 flex gap-1">
                  {Array.from({ length: 7 }, (_, i) => (
                    <span
                      key={i}
                      className={`h-1.5 flex-1 rounded-full ${i < 5 ? 'bg-[#74ad76]' : 'bg-[#d9e7d6]'}`}
                    />
                  ))}
                </div>
              </div>
              <div className="rounded-xl bg-[#fff0e7] p-4">
                <p className="text-[10px] font-semibold text-[#ae795f]">LOGGING COMPLETENESS</p>
                <p className="font-display mt-2 text-3xl font-bold text-[#684a3e]">
                  85<span className="text-base font-medium">%</span>
                </p>
                <p className="mt-1 text-[10px] text-[#9d7f70]">of planned meals logged</p>
              </div>
            </div>
          </article>
        </section>

        <section className="mt-8" aria-labelledby="food-log-title">
          <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
            <div>
              <span className="text-[10px] font-bold tracking-[.16em] text-[#82918a]">
                TODAY’S ENTRIES
              </span>
              <h2
                id="food-log-title"
                className="font-display mt-1 text-2xl font-bold tracking-tight text-[#243f3a]"
              >
                Food log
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
            {todaysMeals.map((meal) => (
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
                    {meal.type} · {meal.time}
                  </span>
                  <h3 className="font-display mt-1 truncate text-base font-bold text-[#243f3a]">
                    {meal.name}
                  </h3>
                  <p className="mt-1 text-[10px] text-[#82918a]">{meal.protein}</p>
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
            <button
              disabled={snack}
              onClick={() => setSnack(true)}
              className="group flex min-h-24 items-center justify-center gap-3 rounded-2xl border border-dashed border-[#cedbcf] bg-[#fbfcfa] p-5 text-sm font-semibold text-[#63856a] transition hover:border-[#9bb99a] hover:bg-white disabled:cursor-default"
            >
              <span className="grid size-9 place-items-center rounded-full bg-[#eaf4e8] text-lg transition group-hover:bg-[#dcedd8]">
                +
              </span>
              {snack ? 'Snack logged for today' : 'Log a quick snack'}
            </button>
          </div>
        </section>
      </main>
      <PageFooter />
    </div>
  );
}
