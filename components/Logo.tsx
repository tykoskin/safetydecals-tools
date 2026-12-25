interface LogoProps {
  className?: string;
  markOnly?: boolean;
  inverted?: boolean;
  compact?: boolean;
}

export function Logo({ className = "", markOnly = false, inverted = false, compact = false }: LogoProps) {
  const wordmark = inverted ? "text-white" : "text-sd-black";
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <svg
        viewBox="0 0 120 120"
        className={`${compact ? "h-9 w-9" : "h-11 w-11"} shrink-0`}
        role="img"
        aria-label="SafetyDecals round retro badge"
      >
        <circle cx="60" cy="60" r="58" fill="#FF8200" />
        <circle cx="60" cy="60" r="50" fill="#FFFFFF" />
        <circle cx="60" cy="60" r="46.5" fill="none" stroke="#FF8200" strokeWidth="2.5" />
        <text
          x="60"
          y="56"
          textAnchor="middle"
          fill="#111111"
          fontFamily="var(--font-pacifico), cursive"
          fontSize="22"
        >
          SAFETY
        </text>
        <text
          x="60"
          y="80"
          textAnchor="middle"
          fill="#FF8200"
          fontFamily="var(--font-oswald), sans-serif"
          fontWeight="700"
          fontSize="18"
          letterSpacing="1.5"
        >
          DECALS
        </text>
      </svg>
      {markOnly ? null : (
        <span className={`leading-none ${wordmark} ${compact ? "hidden sm:inline" : ""}`}>
          <span className="block font-display text-[1.15rem] font-semibold tracking-wide uppercase">
            SafetyDecals
          </span>
          <span className="mt-0.5 block text-[11px] font-medium tracking-[0.16em] text-sd-orange uppercase">
            .com
          </span>
        </span>
      )}
    </span>
  );
}
