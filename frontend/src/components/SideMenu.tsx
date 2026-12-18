import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { createPortal } from 'react-dom';

export interface SideMenuItem {
  to: string;
  title: string;
  detail: string;
  icon: string;
}

interface SideMenuProps {
  profileName?: string;
  initials?: string;
  items?: SideMenuItem[];
}

const defaultItems: SideMenuItem[] = [
  { to: '/dashboard', title: 'Dashboard', detail: 'Your daily overview', icon: '◫' },
  { to: '/recipes', title: 'Meal library', detail: 'Saved meals for quick logging', icon: '▤' },
  { to: '/', title: 'Home', detail: 'Back to the welcome page', icon: '⌂' },
];

export default function SideMenu({
  profileName = 'Ayush Saklani',
  initials = 'AS',
  items = defaultItems,
}: SideMenuProps) {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  useEffect(() => setOpen(false), [location.pathname]);

  useEffect(() => {
    if (!open) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
  }, [open]);

  return (
    <>
      <button
        type="button"
        aria-label="Open profile and navigation menu"
        aria-expanded={open}
        aria-controls="profile-navigation"
        onClick={() => setOpen((current) => !current)}
        className="grid size-10 place-items-center rounded-full border border-[#dfe8df] bg-white text-xs font-bold text-[#426c50] shadow-sm transition hover:border-[#b7cfb8] hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6b9b70]"
      >
        {initials}
      </button>
      {open &&
        createPortal(
          <>
            <button
              type="button"
              aria-label="Close profile menu"
              className="fixed inset-x-0 top-[72px] bottom-0 z-40 cursor-default bg-[#172c25]/30 backdrop-blur-[2px]"
              onClick={() => setOpen(false)}
            />
            <aside
              id="profile-navigation"
              role="dialog"
              aria-modal="true"
              aria-label="Profile and navigation"
              className="fixed inset-y-0 right-0 z-50 flex w-full max-w-sm flex-col border-l border-[#e6ebe4] bg-[#fbfcfa] p-4 shadow-[-24px_0_70px_-35px_#142a20] sm:p-5"
            >
              <div className="flex items-center justify-between pb-4">
                <span className="text-[10px] font-bold tracking-[.16em] text-[#82918a]">
                  YOUR ACCOUNT
                </span>
                <button
                  type="button"
                  aria-label="Close menu"
                  onClick={() => setOpen(false)}
                  className="grid size-9 place-items-center rounded-full text-lg text-[#71817a] transition hover:bg-[#eef2ed]"
                >
                  ×
                </button>
              </div>

              <section className="rounded-2xl border border-[#e5ebe3] bg-white p-4 shadow-[0_8px_24px_-20px_#243f3a]">
                <div className="flex items-center gap-3">
                  <span className="font-display grid size-14 place-items-center rounded-full bg-gradient-to-br from-[#243f3a] to-[#527c62] text-lg font-bold text-white ring-4 ring-[#eef4ec]">
                    {initials}
                  </span>
                  <div className="min-w-0">
                    <h2 className="font-display truncate text-base font-bold text-[#243f3a]">
                      {profileName}
                    </h2>
                    <p className="mt-0.5 text-xs text-[#82918a]">Your Fit Bite profile</p>
                  </div>
                </div>
                <div className="mt-4 flex items-center gap-2 border-t border-[#edf0eb] pt-3 text-[10px] text-[#82918a]">
                  <span className="size-1.5 rounded-full bg-[#76af77]" /> Personal account
                </div>
              </section>

              <nav className="mt-6" aria-label="Quick navigation">
                <p className="mb-2 px-3 text-[9px] font-bold tracking-[.16em] text-[#9aa69f]">
                  QUICK NAVIGATION
                </p>
                <div className="space-y-1">
                  {items.map((item) => (
                    <Link
                      key={`${item.to}-${item.title}`}
                      to={item.to}
                      onClick={() => setOpen(false)}
                      className="group flex items-center gap-3 rounded-xl px-3 py-3 transition hover:bg-[#edf4eb]"
                    >
                      <span className="grid size-10 place-items-center rounded-xl bg-[#f1f5ef] text-lg text-[#5c8062] transition group-hover:bg-white">
                        {item.icon}
                      </span>
                      <span className="min-w-0 flex-1">
                        <strong className="block text-sm font-semibold text-[#314c3e]">
                          {item.title}
                        </strong>
                        <small className="mt-0.5 block text-[10px] text-[#8a9991]">
                          {item.detail}
                        </small>
                      </span>
                      <span
                        aria-hidden="true"
                        className="text-sm text-[#9aa69f] transition group-hover:translate-x-0.5 group-hover:text-[#5c8062]"
                      >
                        →
                      </span>
                    </Link>
                  ))}
                </div>
              </nav>

              <div className="mt-auto rounded-2xl bg-[#edf4eb] p-4">
                <p className="text-xs font-bold text-[#365640]">Small choices. Stronger you.</p>
                <p className="mt-1 text-[10px] leading-4 text-[#718675]">
                  Keep your food log and daily progress close at hand.
                </p>
              </div>
            </aside>
          </>,
          document.body,
        )}
    </>
  );
}
