import { Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { getRecipes } from '../../controllers/recipeController';
import type { Recipe } from '../../models/recipe';
import '../../styles.css';

function Icon({ children }: { children: string }) {
  return <span className="icon" aria-hidden="true">{children}</span>;
}

function HomePage() {
  const [recipes, setRecipes] = useState<Recipe[]>([]);
  const [error, setError] = useState('');

  useEffect(() => {
    getRecipes().then(setRecipes).catch(() => setError('Could not load recipes.'));
  }, []);

  return (
    <div className="app-shell">
      <header className="header">
        <Link className="logo" to="/" aria-label="Fit Bite home"><span className="logo-mark">+</span> fit<span>bite</span></Link>
        <nav aria-label="Main navigation">
          <a href="#features">Features</a>
          <a href="#how-it-works">How it works</a>
          <a href="#recipes">Recipes</a>
        </nav>
        <div className="header-actions"><Link className="login-link" to="/login">Log in</Link><a className="button button-small" href="#get-started">Get started <Icon>↗</Icon></a></div>
      </header>

      <main>
        <section className="hero" id="get-started">
          <div className="hero-content">
            <div className="pill"><span className="pulse" /> Your smarter food companion</div>
            <h1>Eat smart.<br /><span>Feel strong.</span></h1>
            <p className="hero-subtitle">Fit Bite makes healthy choices easier. Log your meals in seconds, understand your nutrition, and build habits that actually last.</p>
            <div className="hero-actions"><a className="button" href="#how-it-works">Start logging free <Icon>↗</Icon></a><a className="play-link" href="#how-it-works"><span className="play">▶</span> See how it works</a></div>
            <div className="hero-note"><span className="avatars"><i>AK</i><i>JM</i><i>RS</i></span><span><strong>10,000+ people</strong><br />are building better habits</span></div>
          </div>
          <div className="dashboard-wrap" aria-label="Fit Bite nutrition dashboard preview">
            <div className="dashboard">
              <div className="dash-top"><span className="dash-brand"><span className="logo-mark">+</span> fitbite</span><span className="dash-date">Tuesday, May 21 <b>⌄</b></span><span className="dash-user">AS</span></div>
              <div className="dash-greeting"><div><small>GOOD MORNING, AYUSH</small><h2>Ready to fuel<br />your day?</h2></div><span className="streak">🔥 8 day streak</span></div>
              <div className="dash-grid">
                <div className="calorie-card"><div className="card-heading"><span>Today's calories</span><b>•••</b></div><div className="calorie-ring"><strong>1,240</strong><small>of 2,100 kcal</small></div><div className="macro-row"><span><i className="green" /> Protein <b>68g</b></span><span><i className="orange" /> Carbs <b>142g</b></span><span><i className="purple" /> Fat <b>41g</b></span></div></div>
                <div className="quick-card"><div className="card-heading"><span>Quick add</span><b>＋</b></div><div className="quick-items"><button><Icon>✦</Icon><small>Ask AI</small></button><button><Icon>⌁</Icon><small>Scan</small></button><button><Icon>▣</Icon><small>Photo</small></button><button><Icon>◉</Icon><small>Voice</small></button></div></div>
              </div>
              <div className="meals-card"><div className="card-heading"><span>Today's meals</span><a href="#recipes">View all</a></div><div className="meal-row"><span className="meal-emoji breakfast">☀</span><div><b>Breakfast</b><small>Greek yogurt, berries &amp; granola</small></div><strong>420 <small>kcal</small></strong><span className="check">✓</span></div><div className="meal-row"><span className="meal-emoji lunch">◒</span><div><b>Lunch</b><small>Chicken avocado salad</small></div><strong>510 <small>kcal</small></strong><span className="check">✓</span></div><div className="meal-row faded"><span className="meal-emoji dinner">＋</span><div><b>Dinner</b><small>What are you having?</small></div><a href="#get-started">Add meal</a></div></div>
            </div>
            <div className="floating-ai"><span>✦</span><div><b>AI meal log</b><small>“2 eggs and avocado toast”</small></div><strong>✓</strong></div>
          </div>
        </section>

        <section className="trusted"><span>BUILT FOR REAL LIFE</span><p>One simple place for your <strong>food, fitness &amp; focus.</strong></p><div className="trusted-line" /></section>

        <section className="feature-section" id="features">
          <div className="section-intro"><div><span className="section-number">01</span><p className="eyebrow">Everything in one place</p><h2>Less tracking.<br /><em>More living.</em></h2></div><p>Whether you type it, snap it, scan it, or say it — Fit Bite turns everyday meals into a clear picture of your health.</p></div>
          <div className="feature-grid"><article><span className="feature-icon orange-icon">✦</span><h3>Log with AI</h3><p>Describe your meal naturally. Our AI creates an editable nutrition draft in seconds.</p><a href="#get-started">Try it out <Icon>↗</Icon></a></article><article><span className="feature-icon blue-icon">⌁</span><h3>Know your numbers</h3><p>See calories, macros, and daily totals without the spreadsheet headache.</p><a href="#get-started">See your progress <Icon>↗</Icon></a></article><article><span className="feature-icon green-icon">◉</span><h3>Build your rhythm</h3><p>Save recipes, spot patterns, and make small changes that add up over time.</p><a href="#recipes">Explore recipes <Icon>↗</Icon></a></article></div>
        </section>

        <section className="how-section" id="how-it-works"><div className="how-copy"><span className="section-number">02</span><p className="eyebrow">From thought to logged</p><h2>Your meal.<br /><em>Made simple.</em></h2><p>There is no perfect way to log. Fit Bite meets you where you are and keeps every entry editable, transparent, and yours.</p><a className="button button-light" href="#get-started">Create your free account <Icon>↗</Icon></a></div><div className="steps"><div className="step active"><b>01</b><div><h3>Tell us what you ate</h3><p>Type a quick note, record your voice, or take a photo of the label.</p></div><span>→</span></div><div className="step"><b>02</b><div><h3>Review your AI draft</h3><p>Check ingredients and serving sizes before anything is saved.</p></div><span>→</span></div><div className="step"><b>03</b><div><h3>See the bigger picture</h3><p>Watch your daily summary grow with every meal.</p></div><span>✓</span></div></div></section>

        <section className="recipes-section" id="recipes"><div className="section-intro"><div><span className="section-number">03</span><p className="eyebrow">Fuel your day</p><h2>Good food,<br /><em>ready to go.</em></h2></div><p>Start with a little inspiration. Every recipe comes with nutrition you can understand and ingredients you can trust.</p></div>{error ? <p className="error-message" role="alert">{error}</p> : <div className="recipe-row">{(recipes.length ? recipes : [{ id: 1, name: 'Green glow bowl', calories: 420, protein: 18 }, { id: 2, name: 'Power pasta', calories: 510, protein: 26 }, { id: 3, name: 'Berry breakfast', calories: 280, protein: 14 }]).slice(0, 3).map((recipe, index) => <article className={`recipe-tile tile-${index}`} key={recipe.id}><div className="recipe-image">{['🥗', '🍝', '🫐'][index]}</div><small>{['20 MIN · LUNCH', '35 MIN · DINNER', '10 MIN · BREAKFAST'][index]}</small><h3>{recipe.name}</h3><p>{recipe.calories} kcal <span>·</span> {recipe.protein}g protein</p></article>)}</div>}</section>
      </main>
      <footer><Link className="logo" to="/" aria-label="Fit Bite home"><span className="logo-mark">+</span> fit<span>bite</span></Link><p>Small choices. Stronger you.</p><span>© 2025 Fit Bite</span></footer>
    </div>
  );
}

export default HomePage;
