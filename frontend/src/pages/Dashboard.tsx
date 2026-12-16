import { useState } from 'react';
import { Link } from 'react-router-dom';
import '../styles.css';
import { PageHeader, PageFooter, linkButton, eyebrow } from './PageLayout';

export default function Dashboard() {
  const [snack, setSnack] = useState(false);
  const [water, setWater] = useState(5);
  return (
    <div className="bg-mist min-h-screen">
      <PageHeader />
      <main className="mx-auto max-w-6xl px-6 pt-8 pb-20 md:px-12">
        <section className="flex items-end justify-between gap-5 py-5">
          <div>
            <span className={eyebrow}>TUESDAY, MAY 21 Â· YOUR DAILY CHECK-IN</span>
            <h1 className="my-4 text-6xl leading-[.92] font-bold md:text-8xl">
              Good morning,
              <br />
              <em className="text-bite">Ayush.</em>
            </h1>
            <p className="text-sm text-[#71817f]">
              A little progress goes a long way. Youâ€™re off to a great start.
            </p>
          </div>
          <div className="grid grid-cols-[40px_auto] items-center rounded-xl bg-[#fff1e6] p-3 text-[#d2764d]">
            <span className="bg-bite row-span-2 mr-2 grid size-10 place-items-center rounded-lg text-xl text-white">
              âœ¦
            </span>
            <strong className="font-display">8 days</strong>
            <small className="text-[10px] text-[#a07f6a]">current streak</small>
          </div>
        </section>
        <section
          className="mt-8 grid gap-4 md:grid-cols-[1.65fr_1fr]"
          aria-label="Today's nutrition overview"
        >
          <article className="rounded-2xl border border-[#e3ece4] bg-white p-6">
            <div className="flex items-center justify-between">
              <div>
                <span className={eyebrow}>YOUR PROGRESS</span>
                <h2 className="mt-1 text-xl font-bold">Daily nutrition</h2>
              </div>
              <span className="text-[10px] text-[#83938f]">Daily goal Â· 2,100 kcal</span>
            </div>
            <div className="mt-6 grid items-center gap-8 sm:grid-cols-[174px_1fr]">
              <div className="relative grid size-40 place-items-center rounded-full bg-[conic-gradient(#68b778_0deg_213deg,#eaf3e9_213deg_360deg)] after:absolute after:size-[124px] after:rounded-full after:bg-white">
                <div className="z-10 text-center">
                  <strong className="font-display block text-3xl">
                    {snack ? '1,420' : '1,240'}
                  </strong>
                  <small className="text-[10px] text-[#83938f]">kcal eaten</small>
                </div>
              </div>
              <div className="space-y-5">
                {[
                  ['Protein', snack ? 84 : 68, 120, 'bg-[#69b778]'],
                  ['Carbs', snack ? 176 : 142, 220, 'bg-[#f3a15a]'],
                  ['Fat', snack ? 49 : 41, 70, 'bg-[#9a83c3]'],
                ].map(([name, value, goal, color]) => (
                  <div key={String(name)}>
                    <div className="mb-2 flex justify-between text-xs text-[#697b76]">
                      <span>{name}</span>
                      <strong className="text-[#3d5551]">
                        {value}
                        <small className="font-normal text-[#9aaba5]"> / {goal}g</small>
                      </strong>
                    </div>
                    <div className="h-1.5 overflow-hidden rounded-full bg-[#edf2ed]">
                      <div
                        className={`h-full rounded-full ${color}`}
                        style={{ width: `${Math.min((Number(value) / Number(goal)) * 100, 100)}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </article>
          <article className="rounded-2xl border border-[#dcebed] bg-[#edf6f7] p-6">
            <span className={eyebrow}>KEEP IT FLOWING</span>
            <h2 className="mt-1 text-xl font-bold">Water</h2>
            <p className="font-display my-4 text-3xl font-bold text-[#294c55]">
              {water}{' '}
              <small className="font-sans text-xs font-normal text-[#81999d]">of 8 glasses</small>
            </p>
            <div className="mb-5 flex gap-1.5">
              {Array.from({ length: 8 }, (_, i) => (
                <i
                  key={i}
                  className={`h-7 w-5 rounded-t rounded-b-md border ${i < water ? 'border-[#7ec5ce] bg-[#7ec5ce]' : 'border-[#c8e0e3] bg-white'}`}
                />
              ))}
            </div>
            <button
              className="rounded-lg bg-[#d9eef0] px-3 py-2.5 text-xs font-bold text-[#416a70] hover:bg-[#c8e7e9]"
              onClick={() => setWater((n) => Math.min(n + 1, 8))}
            >
              ï¼‹ Add a glass
            </button>
          </article>
        </section>
        <section className="mt-5 rounded-2xl border border-[#e3ece4] bg-white p-6">
          <div className="mb-5 flex items-center justify-between">
            <div>
              <span className={eyebrow}>KEEP YOUR MOMENTUM</span>
              <h2 className="mt-1 text-xl font-bold">Todayâ€™s meals</h2>
            </div>
            <Link className="text-bite text-xs font-bold" to="/recipes">
              Find inspiration â†’
            </Link>
          </div>
          {[
            ['â˜€', 'Breakfast', 'Greek yogurt & berries', '22g protein', '320'],
            ['â—‰', 'Lunch', 'Chicken avocado bowl', '38g protein', '510'],
            ...(snack ? [['âœ¦', 'Snack', 'Apple & almond butter', '6g protein', '180']] : []),
          ].map(([icon, type, name, protein, kcal]) => (
            <article key={type} className="flex items-center gap-3 border-t border-[#edf1ed] py-4">
              <span className="grid size-10 place-items-center rounded-lg bg-[#fff0dd] text-lg text-[#e58e4e]">
                {icon}
              </span>
              <div className="flex-1">
                <small className="block text-[10px] text-[#90a09b]">{type}</small>
                <strong className="text-xs text-[#405852]">{name}</strong>
              </div>
              <span className="hidden text-[11px] text-[#83938f] sm:block">{protein}</span>
              <strong className="text-xs text-[#4e6761]">
                {kcal} <small className="font-normal text-[#91a09c]">kcal</small>
              </strong>
              <span className="grid size-5 place-items-center rounded-full bg-[#d8efd9] text-[10px] text-[#55a65e]">
                âœ“
              </span>
            </article>
          ))}
          <button
            disabled={snack}
            className="text-bite w-full rounded-lg border border-dashed border-[#d7e3d9] py-3 text-xs font-bold disabled:text-[#6c9d68]"
            onClick={() => setSnack(true)}
          >
            {snack ? 'Snack added to your day âœ“' : 'ï¼‹ Log a quick snack'}
          </button>
        </section>
        <section className="mt-5 flex flex-col justify-between gap-5 rounded-2xl bg-[#eaf5e8] p-6 sm:flex-row sm:items-center">
          <div>
            <span className={eyebrow}>A LITTLE INSPIRATION</span>
            <h2 className="mt-1 text-xl font-bold">Good food makes a good day.</h2>
            <p className="mt-1 text-xs text-[#74877f]">
              Find your next go-to meal in the recipe collection.
            </p>
          </div>
          <Link className={linkButton} to="/recipes">
            Browse recipes â†’
          </Link>
        </section>
      </main>
      <PageFooter />
    </div>
  );
}
