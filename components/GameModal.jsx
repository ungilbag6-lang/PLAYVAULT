'use client';

import { useEffect } from 'react';
import Tag from '@/components/Tag';
import TierBadge from '@/components/TierBadge';

function Info({ label, value }) {
  return (
    <div>
      <dt className="text-[11px] font-medium tracking-wide text-neutral-500">{label}</dt>
      <dd className="mt-0.5 text-[13px] text-neutral-200">{value}</dd>
    </div>
  );
}

export default function GameModal({ game, onClose }) {
  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
    };

    document.addEventListener('keydown', onKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [onClose]);

  return (
    <div
      className="modal-backdrop fixed inset-0 z-50 flex items-end justify-center bg-black/75 p-4 backdrop-blur-sm sm:items-center"
      onClick={onClose}
      role="presentation"
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="game-modal-title"
        onClick={(event) => event.stopPropagation()}
        className="modal-panel relative max-h-[88vh] w-full max-w-lg overflow-y-auto rounded-3xl border border-white/10 bg-[#262626] shadow-[0_40px_80px_-30px_rgba(0,0,0,0.95)]"
      >
        <div className="pointer-events-none absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-[#8b5cf6]/25 to-transparent" />

        <div className="relative p-6">
          <button
            type="button"
            onClick={onClose}
            aria-label="닫기"
            className="absolute right-4 top-4 grid h-9 w-9 place-items-center rounded-full border border-white/10 bg-white/5 text-sm text-neutral-300 transition hover:bg-white/10 hover:text-white"
          >
            ✕
          </button>

          <div className="flex items-center gap-2">
            <TierBadge tier={game.tier} />
            <span className="text-xs text-neutral-400">{game.year}</span>
            <span className="text-xs text-neutral-600">·</span>
            <span className="text-xs text-neutral-400">{game.price}</span>
          </div>

          <h2
            id="game-modal-title"
            className="mt-3 pr-10 text-xl font-bold leading-snug text-white"
          >
            {game.title}
          </h2>
          <p className="mt-1 text-sm text-[#c4b5fd]">{game.vibe}</p>

          <div className="mt-4 flex flex-wrap gap-1.5">
            {game.tags.map((tag) => (
              <Tag key={tag}>{tag}</Tag>
            ))}
          </div>

          <dl className="mt-5 grid grid-cols-2 gap-4 rounded-2xl border border-white/5 bg-[#2f2f2f] p-4">
            <Info label="장르" value={game.genre} />
            <Info label="플랫폼" value={game.platform} />
            <Info label="등급" value={game.tier} />
            <Info label="한국어" value={game.koreanSupport} />
          </dl>

          <p className="mt-4 text-sm leading-relaxed text-neutral-300">{game.note}</p>

          <a
            href={game.url}
            target="_blank"
            rel="noreferrer"
            className="mt-5 flex items-center justify-center gap-2 rounded-xl bg-[#8b5cf6] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#7c3aed]"
          >
            스토어에서 보기
            <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
    </div>
  );
}
