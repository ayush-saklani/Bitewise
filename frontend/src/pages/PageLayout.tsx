import { Link } from 'react-router-dom';
import SideMenu from '../components/SideMenu';

export const linkButton =
  'inline-flex items-center rounded-lg bg-bite px-4 py-2.5 text-xs font-bold text-white transition hover:bg-[#e85c37]';
export const eyebrow = 'text-[10px] font-bold uppercase tracking-[.16em] text-[#6e8981]';

export function PageHeader() {
  return (
    <header className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 md:px-12">
      <Link className="font-display flex items-center gap-2 text-xl font-bold" to="/">
        <span className="bg-bite grid size-7 place-items-center rounded-lg text-white">+</span>fit
        <span className="text-bite -ml-2">bite</span>
      </Link>
      <nav className="hidden gap-8 text-xs font-semibold text-[#65737a] md:flex">
        <Link to="/dashboard">Dashboard</Link>
        <Link to="/recipes">Meal library</Link>
      </nav>
      <div className="flex items-center gap-5 text-xs font-semibold">
        <Link className="text-[#65737a]" to="/">
          Home
        </Link>
        <Link className={linkButton} to="/dashboard">
          My day
        </Link>
        <SideMenu />
      </div>
    </header>
  );
}

export function PageFooter() {
  return (
    <footer className="mx-auto flex max-w-7xl flex-col justify-between gap-4 border-t border-[#dfe9e1] px-6 py-7 text-xs text-[#8d9c9d] sm:flex-row sm:items-center md:px-12">
      <Link
        className="font-display flex items-center gap-2 text-lg font-bold text-[#17252c]"
        to="/"
      >
        <span className="bg-bite grid size-6 place-items-center rounded-md text-white">+</span>fit
        <span className="text-bite -ml-2">bite</span>
      </Link>
      <p>Small choices. Stronger you.</p>
      <span>© 2025 Fit Bite</span>
    </footer>
  );
}
