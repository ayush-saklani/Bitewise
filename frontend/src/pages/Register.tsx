import { useState } from 'react';
import AppHeader from '../components/AppHeader';
import GoogleAuthButton from '../components/GoogleAuthButton';
import '../styles.css';

export default function Register() {
  const [created, setCreated] = useState(false);
  const [googleMessage, setGoogleMessage] = useState('');
  return (
    <div className="bg-mist min-h-screen">
      <AppHeader
        variant="auth"
        authPrompt={{ text: 'Already have an account?', linkText: 'Log in', to: '/login' }}
      />
      <main className="mx-auto grid max-w-7xl gap-8 px-6 py-8 md:min-h-[calc(100vh-130px)] md:grid-cols-[1fr_.72fr] md:px-12 md:py-12">
        <section className="max-w-xl rounded-2xl border border-[#e2ece3] bg-white p-7 shadow-[0_18px_45px_#7197781c] md:p-12">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-[#d8ebd5] px-3 py-2 text-[11px] font-bold text-[#47704c]">
            <i className="size-2 rounded-full bg-[#54ae5e]" />A fresh start, made simple
          </div>
          <h1 className="mb-5 text-5xl leading-[.95] font-bold md:text-7xl">
            Make room
            <br />
            for <span className="text-bite">better.</span>
          </h1>
          <p className="mb-8 max-w-sm text-sm leading-6 text-[#71817f]">
            Create your free account and start building habits that fit your real life.
          </p>
          <GoogleAuthButton
            label="Sign up with Google"
            onClick={() =>
              setGoogleMessage(
                'Google sign-up is not connected yet. You can create an account with email and password below.',
              )
            }
          />
          {googleMessage && (
            <p className="mt-3 text-center text-[11px] leading-5 text-[#71817f]" role="status">
              {googleMessage}
            </p>
          )}
          <div className="my-6 flex items-center gap-3 text-center text-[10px] font-semibold tracking-wide text-[#9aa9a5] before:h-px before:flex-1 before:bg-[#e4ece5] after:h-px after:flex-1 after:bg-[#e4ece5]">
            OR SIGN UP WITH EMAIL
          </div>
          <form
            className="flex flex-col"
            onSubmit={(e) => {
              e.preventDefault();
              setCreated(true);
            }}
          >
            <label className="mb-2 text-xs font-bold text-[#405652]" htmlFor="name">
              Your name
            </label>
            <input
              className="mb-5 rounded-lg border border-[#dce9df] bg-[#fbfdfb] px-3.5 py-3 text-sm outline-none focus:border-[#78ae7e] focus:ring-4 focus:ring-[#dcefdc]"
              id="name"
              name="name"
              type="text"
              autoComplete="name"
              placeholder="Alex Morgan"
              required
            />
            <label className="mb-2 text-xs font-bold text-[#405652]" htmlFor="register-email">
              Email address
            </label>
            <input
              className="mb-5 rounded-lg border border-[#dce9df] bg-[#fbfdfb] px-3.5 py-3 text-sm outline-none focus:border-[#78ae7e] focus:ring-4 focus:ring-[#dcefdc]"
              id="register-email"
              name="email"
              type="email"
              autoComplete="email"
              placeholder="you@example.com"
              required
            />
            <label className="mb-2 text-xs font-bold text-[#405652]" htmlFor="register-password">
              Create a password
            </label>
            <input
              className="rounded-lg border border-[#dce9df] bg-[#fbfdfb] px-3.5 py-3 text-sm outline-none focus:border-[#78ae7e] focus:ring-4 focus:ring-[#dcefdc]"
              id="register-password"
              name="password"
              type="password"
              autoComplete="new-password"
              minLength={8}
              placeholder="At least 8 characters"
              required
            />
            <button
              className="bg-bite mt-6 rounded-lg px-5 py-3.5 text-sm font-bold text-white hover:bg-[#e85c37]"
              type="submit"
            >
              Create my free account →
            </button>
            {created && (
              <p
                className="mt-3 rounded-lg bg-[#eaf5e8] px-3 py-2.5 text-xs text-[#47704c]"
                role="status"
              >
                You’re all set! Your account is ready to connect.
              </p>
            )}
          </form>
          <p className="mt-6 text-center text-[11px] text-[#869591]">
            By creating an account, you agree to our{' '}
            <a className="text-bite font-bold" href="#terms">
              Terms
            </a>{' '}
            and{' '}
            <a className="text-bite font-bold" href="#privacy">
              Privacy Policy
            </a>
            .
          </p>
        </section>
        <aside className="relative flex min-h-96 flex-col justify-between overflow-hidden rounded-2xl bg-[#294b43] p-8 text-white md:min-h-[560px] md:p-9">
          <div className="flex justify-between text-[10px] font-bold tracking-widest text-[#a9c0b7]">
            <span>YOUR NEXT CHAPTER</span>
            <span>01 / 01</span>
          </div>
          <div>
            <span className="grid size-10 place-items-center rounded-xl bg-[#ed8455] text-xl">
              ✦
            </span>
            <h2 className="my-5 text-4xl leading-none font-bold">
              Feel good
              <br />
              <em className="text-[#f8a176]">about food.</em>
            </h2>
            <p className="max-w-xs text-sm leading-6 text-[#bdd0c7]">
              A calmer way to keep track of meals, see your progress, and find your rhythm.
            </p>
          </div>
          <div className="flex gap-9 border-t border-white/15 pt-5">
            <span>
              <strong className="font-display block text-xl text-[#f8a176]">One day</strong>
              <small className="text-[10px] text-[#a9c0b7]">one choice at a time</small>
            </span>
            <span>
              <strong className="font-display block text-xl text-[#f8a176]">Your pace</strong>
              <small className="text-[10px] text-[#a9c0b7]">your goals, your way</small>
            </span>
          </div>
        </aside>
      </main>
      <footer className="mx-auto flex max-w-7xl justify-between px-6 pb-6 text-[10px] text-[#94a29f] md:px-12">
        <span>© 2025 Fit Bite</span>
        <span>Small choices. Stronger you.</span>
      </footer>
    </div>
  );
}
