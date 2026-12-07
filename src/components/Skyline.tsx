"use client";

import { useEffect, useState } from "react";

type Gable = "tri" | "step" | "bell" | "neck" | "flat";
type House = { w: number; h: number; gable: Gable; cols: number; rows: number };

/** Viewbox height. Houses stand on the bottom edge. */
const H = 260;
const GAP = 4;
const VIEW_W = 1400;
/** Headroom above the tallest roof so the lamp's glow is never sliced off. */
const HEADROOM = 40;

// Listed outward from the beacon house, so the beacon stays centred on any screen.
const leftHouses: House[] = [
  { w: 112, h: 120, gable: "step", cols: 3, rows: 2 },
  { w: 96, h: 150, gable: "bell", cols: 2, rows: 3 },
  { w: 120, h: 105, gable: "neck", cols: 3, rows: 2 },
  { w: 100, h: 135, gable: "tri", cols: 2, rows: 2 },
  { w: 124, h: 118, gable: "flat", cols: 3, rows: 2 },
  { w: 92, h: 160, gable: "step", cols: 2, rows: 3 },
  { w: 116, h: 110, gable: "bell", cols: 3, rows: 2 },
  { w: 104, h: 140, gable: "neck", cols: 2, rows: 3 },
  { w: 120, h: 100, gable: "tri", cols: 3, rows: 2 },
];
const rightHouses: House[] = [
  { w: 108, h: 130, gable: "bell", cols: 2, rows: 3 },
  { w: 122, h: 108, gable: "step", cols: 3, rows: 2 },
  { w: 98, h: 150, gable: "neck", cols: 2, rows: 3 },
  { w: 118, h: 115, gable: "flat", cols: 3, rows: 2 },
  { w: 102, h: 138, gable: "tri", cols: 2, rows: 2 },
  { w: 126, h: 104, gable: "bell", cols: 3, rows: 2 },
  { w: 94, h: 156, gable: "step", cols: 2, rows: 3 },
  { w: 114, h: 118, gable: "neck", cols: 3, rows: 2 },
  { w: 106, h: 128, gable: "tri", cols: 2, rows: 2 },
];
const beacon: House = { w: 100, h: 146, gable: "tri", cols: 2, rows: 2 };

const n = (v: number) => Math.round(v * 10) / 10;

function housePath(x: number, w: number, h: number, gable: Gable): string {
  const top = H - h;
  const right = x + w;
  switch (gable) {
    case "tri":
      return `M${x} ${H}V${top}L${n(x + w / 2)} ${n(top - w * 0.32)}L${right} ${top}V${H}Z`;
    case "step": {
      const sw = w * 0.12;
      const sh = 10;
      let d = `M${x} ${H}V${top}`;
      for (let i = 0; i < 3; i++) d += `V${top - sh * (i + 1)}H${n(x + sw * (i + 1))}`;
      d += `H${n(right - sw * 3)}`;
      for (let i = 2; i >= 0; i--) d += `V${top - sh * i}H${n(right - sw * i)}`;
      return d + `V${H}Z`;
    }
    case "bell":
      return (
        `M${x} ${H}V${top}` +
        `Q${n(x + w * 0.02)} ${n(top - w * 0.14)} ${n(x + w * 0.2)} ${n(top - w * 0.18)}` +
        `Q${n(x + w * 0.36)} ${n(top - w * 0.22)} ${n(x + w * 0.5)} ${n(top - w * 0.34)}` +
        `Q${n(x + w * 0.64)} ${n(top - w * 0.22)} ${n(x + w * 0.8)} ${n(top - w * 0.18)}` +
        `Q${n(x + w * 0.98)} ${n(top - w * 0.14)} ${right} ${top}V${H}Z`
      );
    case "neck":
      return (
        `M${x} ${H}V${top}Q${n(x + w * 0.28)} ${top} ${n(x + w * 0.28)} ${n(top - w * 0.18)}` +
        `V${n(top - w * 0.34)}H${n(x + w * 0.72)}V${n(top - w * 0.18)}Q${n(x + w * 0.72)} ${top} ${right} ${top}V${H}Z`
      );
    case "flat":
      return `M${x} ${H}V${top - 6}H${right}V${H}Z`;
  }
}

function windows(x: number, w: number, h: number, cols: number, rows: number) {
  const top = H - h;
  const ww = Math.max(10, w * 0.15);
  const wh = 20;
  const out: { x: number; y: number; w: number; h: number }[] = [];
  for (let r = 0; r < rows; r++) {
    const y = top + 18 + r * (wh + 16);
    if (y + wh > H - 14) break;
    for (let c = 0; c < cols; c++) {
      out.push({ x: n(x + (w / (cols + 1)) * (c + 1) - ww / 2), y, w: n(ww), h: wh });
    }
  }
  return out;
}

type Placed = House & { x: number };

function layout() {
  const placed: Placed[] = [];
  let x = 0;
  for (const h of leftHouses) {
    x -= h.w + GAP;
    placed.push({ ...h, x });
  }
  const beaconPlaced: Placed = { ...beacon, x: 0 };
  x = beacon.w + GAP;
  for (const h of rightHouses) {
    placed.push({ ...h, x });
    x += h.w + GAP;
  }
  return { placed, beaconPlaced };
}

const { placed, beaconPlaced } = layout();
const beaconCx = beaconPlaced.x + beacon.w / 2;
const lampY = H - beacon.h - beacon.w * 0.32 - 30;

/**
 * Decorative row of Dutch gabled houses. The lamp on the beacon house comes on once
 * when the page loads (pure CSS, so it is already lit without JavaScript). A submitted
 * lead lights a wave of windows outward from the beacon.
 */
export function Skyline({ label }: { label: string }) {
  const [wave, setWave] = useState(false);

  useEffect(() => {
    const onSent = () => setWave(true);
    window.addEventListener("huurbaken:lead-sent", onSent);
    return () => window.removeEventListener("huurbaken:lead-sent", onSent);
  }, []);

  return (
    <svg
      className={wave ? "skyline skyline--wave" : "skyline"}
      viewBox={`${n(beaconCx - VIEW_W / 2)} ${-HEADROOM} ${VIEW_W} ${H + HEADROOM}`}
      preserveAspectRatio="xMidYMax slice"
      role="img"
      aria-label={label}
      focusable="false"
    >
      <defs>
        <radialGradient id="skyline-glow">
          <stop offset="0" stopColor="#F4C21F" stopOpacity="0.6" />
          <stop offset="0.45" stopColor="#F4C21F" stopOpacity="0.18" />
          <stop offset="1" stopColor="#F4C21F" stopOpacity="0" />
        </radialGradient>
      </defs>
      {/* Solid base: closes the gaps between houses where they meet the dark section below. */}
      <rect className="skyline__house" x={n(beaconCx - VIEW_W / 2)} y={H - 28} width={VIEW_W} height="29" />
      {[...placed, beaconPlaced].map((house) => {
        const isBeacon = house === beaconPlaced;
        return (
          <g key={house.x}>
            <path className="skyline__house" d={housePath(house.x, house.w, house.h, house.gable)} />
            {windows(house.x, house.w, house.h, house.cols, house.rows).map((win, i) => {
              const distance = Math.abs(win.x + win.w / 2 - beaconCx);
              // Roughly two thirds of windows join the wave; the rest stay dark, like a real street.
              const joins = (Math.round(house.x) + i * 7) % 3 !== 0;
              return (
                <rect
                  key={`${win.x}-${win.y}`}
                  className="skyline__window"
                  x={win.x}
                  y={win.y}
                  width={win.w}
                  height={win.h}
                  rx="2"
                  data-beacon={isBeacon ? "true" : undefined}
                  data-wave={joins ? "true" : undefined}
                  style={{ "--delay": `${Math.round(distance * 1.1)}ms` } as React.CSSProperties}
                />
              );
            })}
          </g>
        );
      })}
      <rect className="skyline__pole" x={n(beaconCx - 1.5)} y={lampY + 6} width="3" height={H - beacon.h - beacon.w * 0.32 - lampY - 4} />
      <g className="skyline__lamp">
        <circle className="skyline__glow" cx={n(beaconCx)} cy={lampY} r="50" fill="url(#skyline-glow)" />
        <circle className="skyline__bulb" cx={n(beaconCx)} cy={lampY} r="9" />
      </g>
    </svg>
  );
}
