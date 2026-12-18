import { Link } from 'react-router-dom';
import logo from '../../assets/images/logo-full.png';
export { default as PageHeader } from '../components/AppHeader';

export const linkButton =
  'inline-flex items-center rounded-lg bg-bite px-4 py-2.5 text-xs font-bold text-white transition hover:bg-[#e85c37]';
export const eyebrow = 'text-[10px] font-bold uppercase tracking-[.16em] text-[#6e8981]';

export function PageFooter() {
  return (
    <footer className="mx-auto flex max-w-7xl flex-col justify-between gap-4 border-t border-[#dfe9e1] px-6 py-7 text-xs text-[#8d9c9d] sm:flex-row sm:items-center md:px-12">
      <Link
        className="flex items-center"
        to="/"
        aria-label="Fit Bite home"
      >
        <img className="h-8 w-28 object-contain" src={logo} alt="Fit Bite" />
      </Link>
      <p>Small choices. Stronger you.</p>
      <span>© 2025 Fit Bite</span>
    </footer>
  );
}
