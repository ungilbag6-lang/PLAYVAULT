const TIER_STYLES = {
  AAA: 'border-[#8b5cf6]/50 bg-[#8b5cf6]/15 text-[#c4b5fd]',
  AA: 'border-white/10 bg-white/[0.04] text-neutral-400',
};

export default function TierBadge({ tier }) {
  return (
    <span
      className={`inline-flex items-center rounded-md border px-2 py-0.5 text-[11px] font-bold tracking-wide ${
        TIER_STYLES[tier] ?? TIER_STYLES.AA
      }`}
    >
      {tier}
    </span>
  );
}
