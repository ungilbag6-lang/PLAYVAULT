import Tag from '@/components/Tag';
import TierBadge from '@/components/TierBadge';
import { categoriesOf } from '@/lib/games';

const KOREAN_DOT = {
  '한국어 지원': 'bg-emerald-400',
  '지원 확인': 'bg-emerald-400',
  '확인 필요': 'bg-amber-400',
  '미지원': 'bg-rose-400',
  '미지원 확인': 'bg-rose-400',
};

export default function GameCard({ game, onSelect }) {
  const primaryGenre = categoriesOf(game)[0] ?? game.genre;

  return (
    <button
      type="button"
      onClick={() => onSelect(game)}
      className="group flex h-full cursor-pointer flex-col gap-3 rounded-2xl border border-white/[0.06] bg-[#2a2a2a] p-5 text-left transition duration-200 ease-out hover:-translate-y-1 hover:scale-[1.02] hover:border-[#8b5cf6]/60 hover:shadow-[0_22px_45px_-18px_rgba(139,92,246,0.55)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8b5cf6]/70"
    >
      <div className="flex items-center justify-between gap-2">
        <TierBadge tier={game.tier} />
        <span className="text-[11px] font-medium tabular-nums text-neutral-500">
          {game.year}
        </span>
      </div>

      <div>
        <span className="block line-clamp-2 text-[15px] font-semibold leading-snug text-neutral-50">
          {game.title}
        </span>
        <span className="mt-1 block line-clamp-1 text-[11px] text-neutral-400">
          {game.vibe}
        </span>
      </div>

      <div className="mt-auto flex flex-wrap items-center gap-1.5 pt-1">
        <Tag accent>{primaryGenre}</Tag>
        <Tag>{game.platform}</Tag>
      </div>

      <div className="flex items-center justify-between gap-2 border-t border-white/5 pt-3">
        <span className="text-[11px] font-semibold text-[#c4b5fd]">{game.price}</span>
        <span className="flex min-w-0 items-center gap-1.5 text-[11px] text-neutral-500">
          <span
            className={`h-1.5 w-1.5 shrink-0 rounded-full ${
              KOREAN_DOT[game.koreanSupport] ?? 'bg-neutral-500'
            }`}
          />
          <span className="truncate">{game.koreanSupport}</span>
        </span>
      </div>
    </button>
  );
}
