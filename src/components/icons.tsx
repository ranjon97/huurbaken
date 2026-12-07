/** Small line icons for the "what we buy" cards. Decorative: the card heading carries the meaning. */
const common = { width: 26, height: 26, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.7, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": true, focusable: false } as const;

export function HomeIcon() {
  return (
    <svg {...common}>
      <path d="M3 11.5 12 4l9 7.5M5.5 10v9.5h13V10M10 19.5v-5h4v5" />
    </svg>
  );
}
export function BuildingIcon() {
  return (
    <svg {...common}>
      <path d="M5 20V5.5a1 1 0 0 1 1-1h8a1 1 0 0 1 1 1V20M15 9.5h3a1 1 0 0 1 1 1V20M3 20h18M8.5 8.5h3M8.5 12h3M8.5 15.5h3" />
    </svg>
  );
}
export function MixedIcon() {
  return (
    <svg {...common}>
      <path d="m4 9.5 1.5-5h13L20 9.5M4 9.5a2.5 2.5 0 0 0 5 0 2.5 2.5 0 0 0 5 0 2.5 2.5 0 0 0 5 0M5.5 12.5V20h13v-7.5M10 20v-4.5h4V20" />
    </svg>
  );
}
export const buyIcons = [HomeIcon, BuildingIcon, MixedIcon];
