import { Link } from 'react-router-dom';
import SideMenu from './SideMenu';

interface AppHeaderProps {
  variant?: 'app' | 'marketing' | 'auth';
  authPrompt?: {
    text: string;
    linkText: string;
    to: string;
  };
}

const actionClass =
  'inline-flex items-center justify-center gap-2 rounded-xl bg-bite px-4 py-3 text-xs font-bold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-[#e85c37]';

export default function AppHeader({ variant = 'app', authPrompt }: AppHeaderProps) {
  return (
    <header className="sticky top-0 z-30 border-b border-[#e5ebe3]/80 bg-[#f7f9f3]/90 backdrop-blur-xl">
      <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-5 md:px-12">
        <Link className="group flex items-center gap-2.5" to="/" aria-label="Fit Bite home">
          <span className="bg-bite font-display grid size-9 place-items-center rounded-xl text-xl font-bold text-white shadow-[0_5px_12px_#fa744c40] transition group-hover:rotate-6">
            +
          </span>
          <span className="font-display text-xl font-bold tracking-[-.07em] text-[#243f3a]">
            fit<span className="text-bite">bite</span>
          </span>
        </Link>

        <div className="flex items-center gap-3 sm:gap-4">
          {variant === 'marketing' && (
            <>
              <Link
                className="hidden px-2 py-2 text-xs font-semibold text-[#65737a] transition hover:text-[#243f3a] sm:inline-flex"
                to="/login"
              >
                Log in
              </Link>
              <Link className={actionClass} to="/register">
                Get started <span aria-hidden="true">↗</span>
              </Link>
            </>
          )}
          {variant === 'app' && (
            <Link className={actionClass} to="/recipes">
              <span className="text-base leading-none" aria-hidden="true">
                +
              </span>
              <span className="hidden sm:inline">Log a meal</span>
              <span className="sm:hidden">Log meal</span>
            </Link>
          )}
          {variant === 'auth' && authPrompt && (
            <p className="hidden text-xs text-[#82918f] sm:block">
              {authPrompt.text}{' '}
              <Link
                className="text-bite font-bold transition hover:text-[#d95636]"
                to={authPrompt.to}
              >
                {authPrompt.linkText} →
              </Link>
            </p>
          )}
          <span className="h-7 w-px bg-[#e1e8df]" aria-hidden="true" />
          <SideMenu />
        </div>
      </div>
    </header>
  );
}
