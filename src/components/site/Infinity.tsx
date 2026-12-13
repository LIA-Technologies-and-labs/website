import { useId } from "react";

const PATH =
  "M400 150 C460 60 600 60 600 150 C600 240 460 240 400 150 C340 60 200 60 200 150 C200 240 340 240 400 150 Z";

export function InfinityLine({
  className = "",
  animated = true,
}: {
  className?: string;
  animated?: boolean;
}) {
  const gradientId = `infinity-gradient-${useId().replace(/:/g, "")}`;
  return (
    <svg viewBox="0 0 800 300" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={gradientId} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="var(--violet-soft)" />
          <stop offset="50%" stopColor="var(--indigo)" />
          <stop offset="100%" stopColor="var(--violet)" />
          {animated && (
            <animate
              attributeName="x1"
              values="0%;100%;0%"
              dur="8s"
              repeatCount="indefinite"
            />
          )}
          {animated && (
            <animate
              attributeName="x2"
              values="100%;200%;100%"
              dur="8s"
              repeatCount="indefinite"
            />
          )}
        </linearGradient>
        <radialGradient id={`${gradientId}-orb`}>
          <stop offset="0%" stopColor="white" />
          <stop offset="35%" stopColor="var(--violet-soft)" />
          <stop offset="100%" stopColor="var(--indigo)" />
        </radialGradient>
      </defs>
      <path d={PATH} fill="none" stroke="var(--border)" strokeWidth="18" strokeOpacity="0.5" />
      <path
        d={PATH}
        fill="none"
        stroke={`url(#${gradientId})`}
        strokeWidth="3"
        strokeLinecap="round"
        pathLength={1}
        className={animated ? "animate-draw" : ""}
      />
      {animated && (
        <circle
          r="5"
          fill={`url(#${gradientId}-orb)`}
          className="animate-travel"
          style={{ offsetPath: `path("${PATH}")` }}
        />
      )}
      <circle cx="400" cy="150" r="4" fill="var(--foreground)" />
    </svg>
  );
}
