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
      <path d={PATH} fill="none" stroke="var(--border)" strokeWidth="18" strokeOpacity="0.5" />
      <path
        d={PATH}
        fill="none"
        stroke="var(--violet-soft)"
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
