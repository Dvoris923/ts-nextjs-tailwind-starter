import React, { useState } from 'react';

const ASSET_PATH_PREFIX = '/assets';
const STUDIO_TOP_HREF = '#top';
const FOCUS_STYLE =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e11d48] focus-visible:ring-offset-4 focus-visible:ring-offset-[#090909]';

interface DesignIconProps {
  name: 'location' | 'instagram';
}

const DesignIcon: React.FC<DesignIconProps> = ({ name }) => {
  const [failed, setFailed] = useState(false);
  const isLocation = name === 'location';

  if (failed) {
    return (
      <svg
        width={isLocation ? 16 : 19}
        height={isLocation ? 16 : 19}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        aria-hidden="true"
        className="shrink-0"
      >
        {isLocation ? (
          <>
            <path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z" />
            <circle cx="12" cy="10" r="2.5" />
          </>
        ) : (
          <>
            <rect x="3" y="3" width="18" height="18" rx="5" />
            <circle cx="12" cy="12" r="4" />
            <circle cx="17.5" cy="6.5" r=".7" fill="currentColor" />
          </>
        )}
      </svg>
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={`${ASSET_PATH_PREFIX}/${isLocation ? '5c11a.svg' : 'd56b2.svg'}`}
      alt=""
      width={isLocation ? 16 : 19}
      height={isLocation ? 16 : 19}
      className="block shrink-0"
      onError={() => setFailed(true)}
    />
  );
};

interface FooterProps {
  className?: string;
}

export const Footer: React.FC<FooterProps> = ({ className = '' }) => {
  return (
    <footer
      aria-label="Контакти AUTO STUDIO"
      className={`border-t border-[#28282b] bg-[#090909] text-[#f4f4f5] ${className}`}
    >
      <div className="mx-auto w-[calc(100%-48px)] max-w-[1200px] md:w-4/5">
        <div className="grid min-w-0 grid-cols-[1fr_auto] items-start gap-x-6 gap-y-8 py-[30px] md:grid-cols-[1.05fr_1fr_.95fr_auto]">
          <a
            href={STUDIO_TOP_HREF}
            aria-label="AUTO STUDIO — на головну"
            className={`flex min-h-11 w-fit items-center gap-[7.26px] rounded-sm ${FOCUS_STYLE}`}
          >
            <span
              className="flex h-[32px] w-[37px] -skew-x-12 items-center font-black leading-[31.478px] tracking-[-3.0463px]"
              aria-hidden="true"
            >
              <span className="text-[26.6px]">A</span>
              <span className="text-[30.1px] text-[#e11d48]">.</span>
            </span>
            <span className="flex flex-col gap-[4px] font-extrabold">
              <span className="text-[13px] leading-[14.3px] tracking-[2px]">
                AUTO
              </span>
              <span className="text-xs leading-[13px] tracking-[3px] text-[#a4a4a8]">
                STUDIO
              </span>
            </span>
          </a>

          <a
            href="#"
            target="_blank"
            rel="noreferrer"
            className={`col-start-1 row-start-2 flex min-h-11 min-w-0 items-start gap-[10px] rounded-sm text-sm transition-colors hover:text-white md:col-start-auto md:row-start-auto ${FOCUS_STYLE}`}
            aria-label="Київ, вул. Кільцева, 12 — відкрити карту"
          >
            <span className="pt-[3px] text-[#e11d48]">
              <DesignIcon name="location" />
            </span>
            <span className="flex min-w-0 flex-col gap-1">
              <span className="leading-[20px] text-[#ddd]">
                Київ, вул. Кільцева, 12
              </span>
              <span className="text-sm leading-[20px] text-[#a4a4a8]">
                Заїзд з боку сервісного центру
              </span>
            </span>
          </a>

          <div className="col-start-1 flex min-w-0 flex-col gap-[12.5px] text-sm md:col-start-auto">
            <span className="text-xs leading-[16px] tracking-[1.4px] text-[#a4a4a8]">
              ГРАФІК РОБОТИ
            </span>
            <span className="leading-[20px]">Пн–Сб · 09:00–20:00</span>
          </div>

          <a
            href="https://instagram.com/"
            target="_blank"
            rel="noreferrer"
            aria-label="Інстаграм студії (відкриється в новій вкладці)"
            className={`col-start-2 row-start-1 flex size-11 items-center justify-center border border-[#3a3a3d] text-[#f4f4f5] transition-colors hover:border-[#e11d48] hover:bg-[#e11d48]/15 md:col-start-auto md:row-start-auto ${FOCUS_STYLE}`}
          >
            <DesignIcon name="instagram" />
          </a>
        </div>

        <div className="flex flex-col justify-between gap-4 border-t border-[#242427] py-4 text-xs leading-[18px] tracking-[.8px] text-[#a4a4a8] md:flex-row">
          <span>© 2026 AUTO STUDIO. УСІ ПРАВА ЗАХИЩЕНІ.</span>
          <span>
            СТВОРЕНО З УВАГОЮ ДО ДЕТАЛЕЙ{' '}
            <span className="text-[#e11d48]">↗</span>
          </span>
        </div>
      </div>
    </footer>
  );
};
