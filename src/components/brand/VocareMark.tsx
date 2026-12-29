import React from "react";

interface VocareMarkProps {
  className?: string;
  strokeColor?: string;
  accentColor?: string;
}

/**
 * Architectural Vocare emblem:
 * A slender lancet cloister arch sheltering two organic pathways that rise
 * and converge toward a single understated four-point guiding star.
 */
export function VocareMark({
  className = "h-8 w-8",
  strokeColor = "currentColor",
  accentColor = "#C9A66B",
}: VocareMarkProps) {
  return (
    <svg
      viewBox="0 0 40 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Outer lancet arch */}
      <path
        d="M5.5 43V21.5C5.5 11.4 13.4 4.2 20 2.5C26.6 4.2 34.5 11.4 34.5 21.5V43"
        stroke={strokeColor}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Delicate inner arch hairline */}
      <path
        d="M9.5 43V22.2C9.5 14.3 15.2 8.7 20 7.2C24.8 8.7 30.5 14.3 30.5 22.2V43"
        stroke={accentColor}
        strokeOpacity="0.55"
        strokeWidth="0.95"
        strokeLinecap="round"
      />
      {/* Converging pathways meeting inside the arch */}
      <path
        d="M11 43C12.2 34.5 16.4 28.4 20 22.5C23.6 28.4 27.8 34.5 29 43"
        stroke={accentColor}
        strokeWidth="1.45"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Ground threshold */}
      <path
        d="M4 43H36"
        stroke={strokeColor}
        strokeOpacity="0.45"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      {/* Four-point subtle guiding star */}
      <path
        d="M20 12.2L21.05 15.25L24.1 16.3L21.05 17.35L20 20.4L18.95 17.35L15.9 16.3L18.95 15.25L20 12.2Z"
        fill={accentColor}
      />
    </svg>
  );
}

interface VocareLogoProps {
  inverted?: boolean;
  compact?: boolean;
  className?: string;
}

export function VocareLogo({
  inverted = false,
  compact = false,
  className = "",
}: VocareLogoProps) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <VocareMark
        className={compact ? "h-6 w-5" : "h-7 w-6"}
        strokeColor={inverted ? "#F5EFE4" : "#193D32"}
        accentColor={inverted ? "#DFC08A" : "#C9A66B"}
      />
      {!compact && (
        <span
          className={`font-editorial text-[1.48rem] font-medium leading-none tracking-[0.04em] ${
            inverted ? "text-ivory" : "text-evergreen"
          }`}
        >
          Vocare
        </span>
      )}
    </span>
  );
}
