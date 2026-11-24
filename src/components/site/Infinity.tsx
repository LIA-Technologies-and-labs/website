const PATH =
  "M400 150 C460 60 600 60 600 150 C600 240 460 240 400 150 C340 60 200 60 200 150 C200 240 340 240 400 150 Z";

export function InfinityLine({
  className = "",
  animated = true,
}: {
  className?: string;
  animated?: boolean;
}) {
  return (
    <svg viewBox="0 0 800 300" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="lia-inf" x1="200" y1="0" x2="600" y2="0" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="var(--indigo)" />
          <stop offset="0.5" stopColor="var(--violet-soft)" />
          <stop offset="1" stopColor="var(--indigo)" />
        </linearGradient>
      </defs>
      <path d={PATH} fill="none" stroke="var(--border)" strokeWidth="18" strokeOpacity="0.5" />
      <path
        d={PATH}
        fill="none"
        stroke="url(#lia-inf)"
        strokeWidth="3"
        strokeLinecap="round"
        pathLength={1}
        className={animated ? "animate-draw" : ""}
      />
      {animated && (
        <circle
          r="5"
          fill="var(--violet-soft)"
          className="animate-travel"
          style={{ offsetPath: `path("${PATH}")` }}
        />
      )}
      <circle cx="400" cy="150" r="4" fill="var(--foreground)" />
    </svg>
  );
}
