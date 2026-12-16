import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import '../styles.css';

export default function Login() {
  const [submitted, setSubmitted] = useState(false);
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
  }
  return (
    <div className="bg-mist min-h-screen">
      <header className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 md:px-12">
        <Link className="font-display flex items-center gap-2 text-xl font-bold" to="/">
          <span className="bg-bite grid size-7 place-items-center rounded-lg text-white">+</span>fit
          <span className="text-bite -ml-2">bite</span>
        </Link>
        <p className="text-xs text-[#82918f]">
          New to Fit Bite?{' '}
          <Link className="text-bite font-bold" to="/register">
            Get started â†—
          </Link>
        </p>
      </header>
      <main className="mx-auto grid max-w-7xl items-stretch gap-8 px-6 py-8 md:min-h-[calc(100vh-130px)] md:grid-cols-[1fr_.72fr] md:px-12 md:py-12">
        <section
          className="max-w-xl rounded-2xl border border-[#e2ece3] bg-white p-7 shadow-[0_18px_45px_#7197781c] md:p-12"
          aria-labelledby="login-title"
        >
          <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-[#d8ebd5] px-3 py-2 text-[11px] font-bold text-[#47704c]">
            <i className="size-2 rounded-full bg-[#54ae5e]" />
            Welcome back
          </div>
          <h1 id="login-title" className="mb-5 text-5xl leading-[.95] font-bold md:text-7xl">
            Your best habits
            <br />
            <span className="text-bite">start here.</span>
          </h1>
          <p className="mb-8 max-w-sm text-sm leading-6 text-[#71817f]">
            Log in to pick up where you left off and keep your day moving in the right direction.
          </p>
          <form className="flex flex-col" onSubmit={handleSubmit}>
            <label className="mb-2 text-xs font-bold text-[#405652]" htmlFor="email">
              Email address
            </label>
            <input
              className="mb-5 rounded-lg border border-[#dce9df] bg-[#fbfdfb] px-3.5 py-3 text-sm transition outline-none focus:border-[#78ae7e] focus:ring-4 focus:ring-[#dcefdc]"
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              placeholder="you@example.com"
              required
            />
            <div className="flex items-center justify-between">
              <label className="mb-2 text-xs font-bold text-[#405652]" htmlFor="password">
                Password
              </label>
              <a className="text-bite mb-2 text-[11px] font-bold" href="#forgot-password">
                Forgot password?
              </a>
            </div>
            <input
              className="rounded-lg border border-[#dce9df] bg-[#fbfdfb] px-3.5 py-3 text-sm transition outline-none focus:border-[#78ae7e] focus:ring-4 focus:ring-[#dcefdc]"
              id="password"
              name="password"
              type="password"
              autoComplete="current-password"
              placeholder="Enter your password"
              required
            />
            <label className="my-5 flex cursor-pointer items-center gap-2 text-xs text-[#778683]">
              <input className="accent-bite size-3.5" type="checkbox" name="remember" />
              Remember me
            </label>
            <button
              className="bg-bite rounded-lg px-5 py-3.5 text-sm font-bold text-white transition hover:bg-[#e85c37]"
              type="submit"
            >
              Log in â†—
            </button>
            {submitted && (
              <p
                className="mt-3 rounded-lg bg-[#eaf5e8] px-3 py-2.5 text-xs leading-5 text-[#47704c]"
                role="status"
              >
                Thanks! Your login details are ready to be connected.
              </p>
            )}
          </form>
          <div className="my-7 flex items-center gap-3 text-center text-[10px] text-[#9aa9a5] before:h-px before:flex-1 before:bg-[#e4ece5] after:h-px after:flex-1 after:bg-[#e4ece5]">
            or continue with
          </div>
          <div className="grid grid-cols-2 gap-2.5">
            <button
              className="hover:border-bite rounded-lg border border-[#dce9df] py-3 text-xs font-bold text-[#3d5551]"
              type="button"
            >
              Gã€€Google
            </button>
            <button
              className="hover:border-bite rounded-lg border border-[#dce9df] py-3 text-xs font-bold text-[#3d5551]"
              type="button"
            >
              â—ã€€Apple
            </button>
          </div>
          <p className="mt-6 text-center text-xs text-[#869591]">
            Don't have an account?{' '}
            <Link className="text-bite font-bold" to="/register">
              Create one free
            </Link>
          </p>
        </section>
        <aside
          className="bg-forest relative flex min-h-96 flex-col justify-between overflow-hidden rounded-2xl p-8 text-white md:min-h-[560px] md:p-9"
          aria-label="Fit Bite benefits"
        >
          <div className="absolute top-24 -right-36 size-96 rounded-full border border-white/10" />
          <div className="relative z-10 flex justify-between text-[10px] font-bold tracking-widest text-[#a9c0b7]">
            <span>FIT BITE DAILY</span>
            <span>01 / 03</span>
          </div>
          <div className="relative z-10">
            <span className="grid size-10 place-items-center rounded-xl bg-[#ed8455] text-xl">
              âœ¦
            </span>
            <h2 className="my-5 text-4xl leading-none font-bold">
              Small choices.
              <br />
              <em className="text-[#f8a176]">Stronger you.</em>
            </h2>
            <p className="max-w-xs text-sm leading-6 text-[#bdd0c7]">
              Your meals, movement, and momentum â€” all in one calm place.
            </p>
          </div>
          <div className="relative z-10 flex gap-9 border-t border-white/15 pt-5">
            <span>
              <strong className="font-display block text-xl text-[#f8a176]">10k+</strong>
              <small className="text-[10px] leading-4 text-[#a9c0b7]">
                people building
                <br />
                better habits
              </small>
            </span>
            <span>
              <strong className="font-display block text-xl text-[#f8a176]">8 day</strong>
              <small className="text-[10px] leading-4 text-[#a9c0b7]">
                longest streak
                <br />
                this week
              </small>
            </span>
          </div>
        </aside>
      </main>
      <footer className="mx-auto flex max-w-7xl justify-between px-6 pb-6 text-[10px] text-[#94a29f] md:px-12">
        <span>Â© 2025 Fit Bite</span>
        <span>Small choices. Stronger you.</span>
      </footer>
    </div>
  );
}
