import React, { useEffect, useState } from 'react';

export interface NavItem {
  label: string;
  href: string;
}

interface HeaderProps {
  navItems?: NavItem[];
  onBookingClick?: () => void;
}

const DEFAULT_NAV_ITEMS: NavItem[] = [
  { label: 'ПОСЛУГИ', href: '#services' },
  { label: 'ПРОЦЕС', href: '#process' },
  { label: 'ПАКЕТИ', href: '#packages' },
  { label: 'ПИТАННЯ', href: '#faq' },
];

export const Header: React.FC<HeaderProps> = ({
  navItems = DEFAULT_NAV_ITEMS,
  onBookingClick,
}) => {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-white/10 bg-[#09090b]">
      <div className="mx-auto flex h-20 max-w-[1440px] items-center justify-between gap-2 px-3 sm:gap-4 sm:px-6 lg:px-8">
        {/* Логотип */}
        <a
          href="#top"
          aria-label="AUTO STUDIO — Головна"
          className="flex shrink-0 items-center gap-1.5 focus:outline-none sm:gap-2.5"
        >
          <span className="flex -skew-x-12 items-center text-2xl font-black italic tracking-tighter text-white sm:text-3xl">
            A<span className="text-[#e11d48]">.</span>
          </span>
          <span className="flex flex-col leading-none">
            <span className="text-xs font-extrabold tracking-[0.14em] text-white sm:text-sm sm:tracking-[0.16em]">
              AUTO
            </span>
            <span className="mt-1 text-[9px] font-medium tracking-[0.28em] text-zinc-400 sm:text-[10px] sm:tracking-[0.34em]">
              STUDIO
            </span>
          </span>
        </a>

        {/* Десктопна навігація */}
        <nav
          aria-label="Головна навігація"
          className="hidden items-center gap-8 md:flex lg:gap-10"
        >
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-xs font-medium uppercase tracking-[0.22em] text-zinc-300 transition-colors hover:text-white"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Справа: 1) Кнопка меню/закриття, 2) Червона кнопка ЗАПИСАТИСЯ */}
        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          <button
            type="button"
            onClick={() => setIsOpen((prev) => !prev)}
            aria-expanded={isOpen}
            aria-controls="mobile-nav-links"
            aria-label={isOpen ? 'Закрити меню' : 'Відкрити меню'}
            className="inline-flex size-10 cursor-pointer items-center justify-center border border-white/15 bg-transparent text-white transition-colors hover:border-white/35 hover:bg-white/5 sm:size-11 md:hidden"
          >
            {isOpen ? (
              <svg
                className="size-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <path d="M18 6L6 18" />
                <path d="M6 6l12 12" />
              </svg>
            ) : (
              <svg
                className="size-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <path d="M4 7h16" />
                <path d="M4 12h16" />
                <path d="M4 17h16" />
              </svg>
            )}
          </button>

          <a
            href="#booking"
            onClick={onBookingClick}
            style={{ backgroundColor: '#e11d48' }}
            className="group inline-flex h-10 items-center gap-1.5 bg-[#e11d48] px-3 text-[11px] font-bold uppercase tracking-[0.14em] text-white transition-colors hover:bg-[#be123c] sm:h-11 sm:gap-2 sm:px-4 sm:text-xs sm:tracking-[0.18em]"
          >
            <span>ЗАПИСАТИСЯ</span>
            <svg
              className="size-3.5 shrink-0 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              viewBox="0 0 16 16"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M4 12L12 4" />
              <path d="M5.5 4H12V10.5" />
            </svg>
          </a>
        </div>
      </div>

      {/* Випадаюче мобільне меню всередині хедера */}
      {isOpen && (
        <nav
          id="mobile-nav-links"
          aria-label="Мобільна навігація"
          className="flex flex-col border-t border-white/10 bg-[#09090b] px-4 py-2 sm:px-6 md:hidden"
        >
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setIsOpen(false)}
              className="border-b border-white/10 py-4 text-xs font-medium uppercase tracking-[0.22em] text-zinc-200 transition-colors last:border-b-0 hover:text-white"
            >
              {item.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
};
