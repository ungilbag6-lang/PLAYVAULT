'use client';

import { useMemo, useState } from 'react';
import FilterBar from '@/components/FilterBar';
import GameCard from '@/components/GameCard';
import GameModal from '@/components/GameModal';
import { categoriesOf, isMobileCrossPlatform, matchesSearch, sortGames } from '@/lib/games';

export default function GameCollection({ games }) {
  const [genre, setGenre] = useState('전체');
  const [platform, setPlatform] = useState('전체');
  const [tier, setTier] = useState('전체');
  const [query, setQuery] = useState('');
  const [sort, setSort] = useState('title');
  const [selectedGame, setSelectedGame] = useState(null);

  const visibleGames = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    const filtered = games.filter((game) => {
      if (genre !== '전체' && !categoriesOf(game).includes(genre)) return false;

      const crossPlatform = isMobileCrossPlatform(game);
      if (platform === 'PC 전용' && crossPlatform) return false;
      if (platform === 'PC+모바일 크로스 플랫폼' && !crossPlatform) return false;

      if (tier !== '전체' && game.tier !== tier) return false;
      if (normalizedQuery && !matchesSearch(game, normalizedQuery)) return false;

      return true;
    });

    return sortGames(filtered, sort);
  }, [games, genre, platform, tier, query, sort]);

  const isFiltered =
    genre !== '전체' || platform !== '전체' || tier !== '전체' || query.trim() !== '';

  const resetFilters = () => {
    setGenre('전체');
    setPlatform('전체');
    setTier('전체');
    setQuery('');
  };

  return (
    <div className="min-h-screen bg-[#1a1a1a]">
      <header className="sticky top-0 z-30 border-b border-white/5 bg-[#1a1a1a]/85 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-[#8b5cf6] text-[13px] font-black text-white shadow-[0_8px_24px_-8px_rgba(139,92,246,0.9)]">
              GV
            </span>
            <div>
              <p className="text-sm font-semibold tracking-tight text-white">게임 컬렉션</p>
              <p className="text-[11px] text-neutral-500">무료 PC 게임 {games.length}종</p>
            </div>
          </div>
          <p className="hidden text-xs text-neutral-500 sm:block">
            장르 · 플랫폼 · 등급으로 골라보기
          </p>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 pb-20 pt-8 sm:px-6 lg:px-8">
        <div className="mb-6">
          <h1 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
            무료 게임 컬렉션
          </h1>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-neutral-400">
            지금 바로 무료로 즐길 수 있는 PC 게임 {games.length}종. 카드를 눌러 상세 정보를
            확인하세요.
          </p>
        </div>

        <FilterBar
          genre={genre}
          platform={platform}
          tier={tier}
          query={query}
          sort={sort}
          onGenre={setGenre}
          onPlatform={setPlatform}
          onTier={setTier}
          onQuery={setQuery}
          onSort={setSort}
        />

        <div className="mt-5 flex items-center justify-between gap-3 text-xs text-neutral-500">
          <p>
            전체 {games.length}개 · 표시{' '}
            <span className="font-semibold text-neutral-200">{visibleGames.length}</span>개
          </p>
          {isFiltered && (
            <button
              type="button"
              onClick={resetFilters}
              className="rounded-lg border border-white/10 px-2.5 py-1 text-[11px] font-medium text-neutral-300 transition hover:border-white/20 hover:text-white"
            >
              필터 초기화
            </button>
          )}
        </div>

        {visibleGames.length > 0 ? (
          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {visibleGames.map((game) => (
              <GameCard key={game.id} game={game} onSelect={setSelectedGame} />
            ))}
          </div>
        ) : (
          <div className="mt-10 rounded-2xl border border-dashed border-white/10 bg-[#212121] px-6 py-16 text-center">
            <p className="text-sm font-medium text-neutral-300">조건에 맞는 게임이 없습니다.</p>
            <p className="mt-1 text-xs text-neutral-500">필터를 바꾸거나 검색어를 지워보세요.</p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-4 rounded-lg bg-[#8b5cf6] px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-[#7c3aed]"
            >
              필터 초기화
            </button>
          </div>
        )}
      </main>

      {selectedGame && (
        <GameModal game={selectedGame} onClose={() => setSelectedGame(null)} />
      )}
    </div>
  );
}
