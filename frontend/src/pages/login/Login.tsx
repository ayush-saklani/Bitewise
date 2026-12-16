import { FormEvent, useState } from 'react';
import '../../styles.css';

function Icon({ children }: { children: string }) {
  return <span className="icon" aria-hidden="true">{children}</span>;
}

export default function Login() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
  }

  return (
    <div className="login-page">
      <header className="header login-header">
        <a className="logo" href="/" aria-label="Fit Bite home">
          <span className="logo-mark">+</span> fit<span>bite</span>
        </a>
        <p>New to Fit Bite? <a href="/#get-started">Get started <Icon>↗</Icon></a></p>
      </header>

      <main className="login-main">
        <section className="login-card" aria-labelledby="login-title">
          <div className="login-intro">
            <div className="pill"><span className="pulse" /> Welcome back</div>
            <h1 id="login-title">Your best habits<br /><span>start here.</span></h1>
            <p>Log in to pick up where you left off and keep your day moving in the right direction.</p>
          </div>

          <form className="login-form" onSubmit={handleSubmit}>
            <label htmlFor="email">Email address</label>
            <input id="email" name="email" type="email" autoComplete="email" placeholder="you@example.com" required />

            <div className="password-label">
              <label htmlFor="password">Password</label>
              <a href="/login#forgot-password">Forgot password?</a>
            </div>
            <input id="password" name="password" type="password" autoComplete="current-password" placeholder="Enter your password" required />

            <label className="remember-me">
              <input type="checkbox" name="remember" />
              <span>Remember me</span>
            </label>

            <button className="button login-submit" type="submit">Log in <Icon>↗</Icon></button>
            {submitted && <p className="form-message" role="status">Thanks! Your login details are ready to be connected.</p>}
          </form>

          <div className="login-divider"><span>or continue with</span></div>
          <div className="social-login">
            <button type="button">G <span>Google</span></button>
            <button type="button"><span className="apple-mark">●</span> Apple</button>
          </div>
          <p className="login-signup">Don't have an account? <a href="/#get-started">Create one free</a></p>
        </section>

        <aside className="login-aside" aria-label="Fit Bite benefits">
          <div className="aside-topline"><span>FIT BITE DAILY</span><span>01 / 03</span></div>
          <div>
            <span className="feature-icon orange-icon">✦</span>
            <h2>Small choices.<br /><em>Stronger you.</em></h2>
            <p>Your meals, movement, and momentum — all in one calm place.</p>
          </div>
          <div className="aside-stats">
            <span><strong>10k+</strong><small>people building<br />better habits</small></span>
            <span><strong>8 day</strong><small>longest streak<br />this week</small></span>
          </div>
        </aside>
      </main>

      <footer className="login-footer"><p>© 2025 Fit Bite</p><p>Small choices. Stronger you.</p></footer>
    </div>
  );
}
