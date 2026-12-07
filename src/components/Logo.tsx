import { LOCKUP_WIDTH, WORDMARK_PATH, WORDMARK_SCALE } from "./logo-paths";

/** Same artwork as public/brand/logo*.svg. `onDark` swaps to the dark-background colorway. */
export function Logo({ onDark = false, label }: { onDark?: boolean; label: string }) {
  const bg = onDark ? "#1E5A5E" : "#0A2F35";
  const text = onDark ? "#EDF1F0" : "#0A2F35";
  return (
    <svg className="logo" viewBox={`0 0 ${LOCKUP_WIDTH} 64`} role="img" aria-label={label} focusable="false">
      <rect width="64" height="64" rx="14" fill={bg} />
      <path d="M13 51V31.2L32 19.6 51 31.2V51Z" fill="#EDF1F0" />
      <rect x="28" y="38.5" width="8" height="12.5" rx="1" fill={bg} />
      <rect x="30.9" y="13" width="2.2" height="8" fill="#EDF1F0" />
      <circle cx="32" cy="11" r="5.2" fill="#F4C21F" />
      <path transform={`translate(80 45) scale(${WORDMARK_SCALE})`} d={WORDMARK_PATH} fill={text} />
    </svg>
  );
}
