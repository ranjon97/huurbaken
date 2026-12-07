#!/usr/bin/env python3
"""Generate Huurbaken brand assets (logo SVGs, favicons, icons, OG image).

Usage (from repo root):  python3 -I scripts/build-brand.py
Needs: fonttools + brotli (pip), rsvg-convert and ImageMagick `convert` on PATH.
Fonts are read from the self-hosted Fontsource packages in node_modules, and the
wordmark is converted to outlines so the SVGs never depend on an installed font.
"""
import subprocess
from pathlib import Path
from fontTools.ttLib import TTFont
from fontTools.varLib import instancer
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen

ROOT = Path(__file__).resolve().parent.parent
PUB = ROOT / "public"
BRAND = PUB / "brand"
FONT = ROOT / "node_modules/@fontsource-variable/familjen-grotesk/files/familjen-grotesk-latin-wght-normal.woff2"

INK, HARBOUR, FOG, SIGNAL = "#0A2F35", "#1E5A5E", "#EDF1F0", "#F4C21F"


def outline(text: str, wght: float, tracking: float = 0):
    font = instancer.instantiateVariableFont(TTFont(FONT), {"wght": wght})
    gs, cmap = font.getGlyphSet(), font.getBestCmap()
    x, parts = 0.0, []
    for ch in text:
        glyph = gs[cmap[ord(ch)]]
        pen = SVGPathPen(gs)
        glyph.draw(TransformPen(pen, (1, 0, 0, -1, x, 0)))
        parts.append(pen.getCommands())
        x += glyph.width + tracking
    return " ".join(parts), x, font["OS/2"].sCapHeight


def r(n):  # compact numbers
    return f"{n:.2f}".rstrip("0").rstrip(".")


def mark(bg=INK, house=FOG, lamp=SIGNAL, door=None, rounded=True, scale=1.0):
    """64x64 mark: gabled house with a beacon lamp on the roof apex."""
    door = door or bg
    rx = ' rx="14"' if rounded else ""
    t = f' transform="translate({r(32 - 32 * scale)} {r(32 - 32 * scale)}) scale({scale})"' if scale != 1.0 else ""
    return (
        f'<rect width="64" height="64"{rx} fill="{bg}"/>'
        f'<g{t}>'
        f'<path d="M13 51V31.2L32 19.6 51 31.2V51Z" fill="{house}"/>'
        f'<rect x="28" y="38.5" width="8" height="12.5" rx="1" fill="{door}"/>'
        f'<rect x="30.9" y="13" width="2.2" height="8" fill="{house}"/>'
        f'<circle cx="32" cy="11" r="5.2" fill="{lamp}"/>'
        f'</g>'
    )


def svg(w, h, body, title=None, extra=""):
    t = f"<title>{title}</title>" if title else ""
    return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" width="{w}" height="{h}"{extra} role="img">{t}{body}</svg>\n'


word_d, word_w, cap = outline("Huurbaken", 640, -8)
S = 26 / cap  # wordmark cap height = 26 units in a 64-unit lockup
lock_w = 80 + word_w * S + 4  # +4: breathing room so the final glyph is never clipped


def lockup(bg, house, lamp, text, door=None):
    return svg(
        round(lock_w), 64,
        mark(bg, house, lamp, door) + f'<path transform="translate(80 {r(32 + 13)}) scale({S:.5f})" d="{word_d}" fill="{text}"/>',
        title="Huurbaken",
    )


BRAND.mkdir(parents=True, exist_ok=True)
(BRAND / "logo.svg").write_text(lockup(INK, FOG, SIGNAL, INK))
(BRAND / "logo-on-dark.svg").write_text(lockup(HARBOUR, FOG, SIGNAL, FOG, door=HARBOUR))
(BRAND / "logo-mark.svg").write_text(svg(64, 64, mark(), title="Huurbaken"))

# Favicon: same mark, slightly larger lamp for legibility at 16px.
fav = (
    f'<rect width="32" height="32" rx="7" fill="{INK}"/>'
    f'<path d="M6.5 25.5V15.6L16 9.8l9.5 5.8v9.9Z" fill="{FOG}"/>'
    f'<rect x="14" y="19.2" width="4" height="6.3" rx=".5" fill="{INK}"/>'
    f'<rect x="15.1" y="6.5" width="1.8" height="4" fill="{FOG}"/>'
    f'<circle cx="16" cy="5.6" r="3.6" fill="{SIGNAL}"/>'
)
(PUB / "favicon.svg").write_text(svg(32, 32, fav, title="Huurbaken"))

# PNG + ICO set
def png(src: Path, out: Path, size: int):
    subprocess.run(["rsvg-convert", "-w", str(size), "-h", str(size), str(src), "-o", str(out)], check=True)

tmp = ROOT / ".brand-tmp"
tmp.mkdir(exist_ok=True)
(tmp / "full.svg").write_text(svg(64, 64, mark(rounded=False)))
(tmp / "maskable.svg").write_text(svg(64, 64, mark(rounded=False, scale=0.72)))
png(tmp / "full.svg", PUB / "apple-touch-icon.png", 180)
png(tmp / "full.svg", PUB / "icon-192.png", 192)
png(tmp / "full.svg", PUB / "icon-512.png", 512)
png(tmp / "maskable.svg", PUB / "icon-maskable-512.png", 512)
for s in (16, 32, 48):
    png(PUB / "favicon.svg", tmp / f"f{s}.png", s)
subprocess.run(["convert", str(tmp / "f16.png"), str(tmp / "f32.png"), str(tmp / "f48.png"), str(PUB / "favicon.ico")], check=True)

# Social share image 1200x630
tag_d, tag_w, tag_cap = outline("Wij kopen uw verhuurde pand.", 520, 0)
word_big, word_big_w, cap_big = outline("Huurbaken", 640, -8)
sb = 118 / cap_big
st = 46 / tag_cap
houses = ""
x = -20
import itertools
for i, (w, h) in enumerate(itertools.cycle([(120, 70), (96, 95), (130, 60), (110, 85), (100, 65)])):
    if x > 1220:
        break
    houses += f'<path d="M{x} 630V{630 - h}L{x + w / 2} {630 - h - w * 0.28}L{x + w} {630 - h}V630Z" fill="{HARBOUR}"/>'
    x += w + 6
og = (
    f'<rect width="1200" height="630" fill="{INK}"/>{houses}'
    f'<g transform="translate(80 70) scale(2.4)">{mark(bg=HARBOUR, door=HARBOUR)}</g>'
    f'<path transform="translate(80 392) scale({sb:.5f})" d="{word_big}" fill="{FOG}"/>'
    f'<path transform="translate(84 468) scale({st:.5f})" d="{tag_d}" fill="{SIGNAL}"/>'
)
(tmp / "og.svg").write_text(svg(1200, 630, og))
subprocess.run(["rsvg-convert", "-w", "1200", "-h", "630", str(tmp / "og.svg"), "-o", str(PUB / "og.png")], check=True)

# Outlined wordmark for the React <Logo/> component (single source of truth).
(ROOT / "src/components/logo-paths.ts").write_text(
    "// Generated by scripts/build-brand.py. Do not edit by hand.\n"
    f'export const WORDMARK_PATH = "{word_d}";\n'
    f"export const WORDMARK_SCALE = {S:.5f};\n"
    f"export const LOCKUP_WIDTH = {round(lock_w)};\n"
)

import shutil
shutil.rmtree(tmp)
print("brand assets written; lockup width", round(lock_w))
