'use client';

import { GENRE_FILTERS, PLATFORM_FILTERS, SORT_OPTIONS, TIER_FILTERS } from '@/lib/games';

function Chip({ active, onClick, children }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`rounded-full border px-3 py-1.5 text-xs font-medium transition ${
        active
          ? 'border-transparent bg-[#8b5cf6] text-white shadow-[0_6px_18px_-8px_rgba(139,92,246,0.9)]'
          : 'border-white/10 bg-white/[0.03] text-neutral-400 hover:border-white/20 hover:bg-white/[0.06] hover:text-neutral-200'
      }`}
    >
      {children}
    </button>
  );
}

function FilterRow({ label, children }) {
  return (
    <div className="flex flex-col gap-2 sm:flex-row sm:items-start">
      <span className="w-12 shrink-0 pt-1.5 text-[11px] font-semibold tracking-wider text-neutral-500">
        {label}
      </span>
      <div className="flex flex-wrap gap-1.5">{children}</div>
    </div>
  );
}

export default function FilterBar({
  genre,
  platform,
  tier,
  query,
  sort,
  onGenre,
  onPlatform,
  onTier,
  onQuery,
  onSort,
}) {
  return (
    <section className="rounded-2xl border border-white/[0.06] bg-[#212121] p-4 sm:p-5">
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
        <label className="relative flex-1">
          <span className="sr-only">게임 검색</span>
          <svg
            aria-hidden="true"
            viewBox="0 0 20 20"
            fill="none"
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-500"
          >
            <circle cx="9" cy="9" r="6" stroke="currentColor" strokeWidth="1.6" />
            <path d="m13.5 13.5 3 3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          </svg>
          <input
            type="search"
            value={query}
            onChange={(event) => onQuery(event.target.value)}
            placeholder="게임 이름, 장르, 태그 검색"
            className="w-full rounded-xl border border-white/10 bg-[#2a2a2a] py-2.5 pl-9 pr-3 text-sm text-neutral-100 outline-none transition placeholder:text-neutral-500 focus:border-[#8b5cf6]/70 focus:ring-2 focus:ring-[#8b5cf6]/20"
          />
        </label>

        <div className="flex items-center gap-2">
          <span className="text-[11px] font-semibold tracking-wider text-neutral-500">정렬</span>
          <div className="flex flex-wrap gap-1 rounded-xl border border-white/10 bg-[#2a2a2a] p-1">
            {SORT_OPTIONS.map((option) => {
              const active = option.key === sort;
              return (
                <button
                  key={option.key}
                  type="button"
                  onClick={() => onSort(option.key)}
                  aria-pressed={active}
                  className={`rounded-lg px-2.5 py-1 text-[11px] font-medium transition ${
                    active
                      ? 'bg-[#8b5cf6] text-white'
                      : 'text-neutral-400 hover:bg-white/[0.06] hover:text-neutral-200'
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div className="mt-4 grid gap-3 border-t border-white/5 pt-4">
        <FilterRow label="장르">
          {GENRE_FILTERS.map((option) => (
            <Chip key={option} active={option === genre} onClick={() => onGenre(option)}>
              {option}
            </Chip>
          ))}
        </FilterRow>

        <FilterRow label="플랫폼">
          {PLATFORM_FILTERS.map((option) => (
            <Chip key={option} active={option === platform} onClick={() => onPlatform(option)}>
              {option}
            </Chip>
          ))}
        </FilterRow>

        <FilterRow label="등급">
          {TIER_FILTERS.map((option) => (
            <Chip key={option} active={option === tier} onClick={() => onTier(option)}>
              {option}
            </Chip>
          ))}
        </FilterRow>
      </div>
    </section>
  );
}
