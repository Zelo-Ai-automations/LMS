export default function BlogArtwork({
  label,
  bg = '#E7DFF9',
  accent = '#5B3DF5',
  size = 'card',
  className = '',
}) {
  const large = size !== 'card';

  return (
    <div
      className={`relative isolate flex w-full items-center justify-center overflow-hidden rounded-xl ${className}`}
      style={{ backgroundColor: bg }}
      aria-label={label}
      role="img"
    >
      <div
        className={`pointer-events-none absolute rounded-full bg-white/45 ${
          large ? 'right-[-8%] top-[-48%] h-[125%] aspect-square' : 'right-[-12%] top-[-42%] h-[115%] aspect-square'
        }`}
      />
      <div
        className={`pointer-events-none absolute rounded-full border border-white/40 ${
          large ? 'right-[8%] top-[13%] h-[42%] aspect-square' : 'right-[10%] top-[13%] h-[38%] aspect-square'
        }`}
      />
      <span
        className={`relative z-10 select-none font-serif font-bold tracking-[-0.045em] ${
          large
            ? 'px-5 text-center text-[clamp(2rem,5vw,3.6rem)] leading-none'
            : 'text-[2rem] leading-none'
        }`}
        style={{ color: accent }}
      >
        {label}
      </span>
    </div>
  );
}
