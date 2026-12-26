export default function Tag({ children, accent = false }) {
  const base =
    'inline-flex max-w-full items-center truncate rounded-md px-2 py-0.5 text-[11px] font-medium ring-1 ring-inset';

  return (
    <span
      className={
        accent
          ? `${base} bg-[#8b5cf6]/15 text-[#c4b5fd] ring-[#8b5cf6]/25`
          : `${base} bg-white/[0.06] text-neutral-300 ring-white/5`
      }
    >
      {children}
    </span>
  );
}
