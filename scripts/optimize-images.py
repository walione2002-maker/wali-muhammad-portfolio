"""
Optimize project screenshots in scripts/source-images/ into:
  - public/projects/opt/<slug>-{640,960,1280}.avif  (quality 52, speed 6)
  - public/projects/opt/<slug>-{640,960,1280}.webp  (quality 78, method 6)
  - public/projects/og/<slug>.jpg                   (1200x630, quality 84, JPEG)
  - src/app/apple-icon.png                          (180x180, rendered from WM mark)

Usage:
  python scripts/optimize-images.py
"""
from __future__ import annotations

import shutil
from pathlib import Path
from PIL import Image, ImageDraw

ROOT = Path(__file__).resolve().parent.parent
PUBLIC_PROJECTS = ROOT / "public" / "projects"
SOURCE_DIR = ROOT / "scripts" / "source-images"
OPT_DIR = PUBLIC_PROJECTS / "opt"
OG_DIR = PUBLIC_PROJECTS / "og"

WIDTHS = (640, 960, 1280)
TARGET_ASPECT = 16 / 10  # 1.6
OG_SIZE = (1200, 630)

# Exact stepped ascending WM monogram path coordinates from BrandMark.tsx (viewBox 0 0 38 28)
WM_POLYGON = [
    (1.9, 9), (5.8, 24), (9.26, 24), (11.81, 17.05), (14.07, 24), (17.55, 24),
    (22.74, 9.59), (25.17, 19), (26.76, 19), (30.23, 9.52), (32.7, 19), (36.1, 19),
    (32.2, 4), (28.74, 4), (26.37, 10.46), (24.7, 4), (21.25, 4), (15.88, 18.91),
    (12.66, 9), (11.24, 9), (7.77, 18.48), (5.3, 9),
]


def crop_to_aspect(img: Image.Image, target_aspect: float, anchor_y: float = 0.0) -> Image.Image:
    w, h = img.size
    current_aspect = w / h
    if abs(current_aspect - target_aspect) < 0.02:
        return img
    if current_aspect > target_aspect:
        # Too wide: crop sides symmetrically (bias slightly left if right scrollbar exists)
        new_w = int(round(h * target_aspect))
        left = max(0, (w - new_w) // 2 - 8)
        if left + new_w > w:
            left = w - new_w
        return img.crop((left, 0, left + new_w, h))
    # Too tall: crop height anchored toward top
    new_h = int(round(w / target_aspect))
    top = int(round((h - new_h) * anchor_y))
    return img.crop((0, top, w, top + new_h))


def ensure_sources() -> list[Path]:
    SOURCE_DIR.mkdir(parents=True, exist_ok=True)
    # Move any raw PNGs currently sitting directly under public/projects/ into scripts/source-images/
    for png in sorted(PUBLIC_PROJECTS.glob("*.png")):
        dest = SOURCE_DIR / png.name
        if not dest.exists():
            shutil.move(str(png), str(dest))
        else:
            png.unlink()
    return sorted(SOURCE_DIR.glob("*.png"))


def generate_apple_icon() -> None:
    scale = 4  # 4x supersample for crisp anti-aliasing
    size = 180 * scale
    base = Image.new("RGBA", (size, size), (9, 9, 11, 255))
    overlay = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    draw = ImageDraw.Draw(overlay)

    # Subtle alpha-blended ember frame matching src/app/icon.svg
    pad = int(round(10 * scale))
    radius = int(round(28 * scale))
    draw.rounded_rectangle(
        [pad, pad, size - pad, size - pad],
        radius=radius,
        outline=(255, 107, 53, 92),
        width=int(round(2.5 * scale)),
    )

    # Scale WM polygon (38x28 viewBox) centered with generous margin
    vb_w, vb_h = 38.0, 28.0
    factor = (122 * scale) / vb_w
    ox = (size - vb_w * factor) / 2
    oy = (size - vb_h * factor) / 2
    pts = [(ox + x * factor, oy + y * factor) for x, y in WM_POLYGON]
    draw.polygon(pts, fill=(245, 242, 235, 255))

    composited = Image.alpha_composite(base, overlay)
    out = composited.resize((180, 180), Image.Resampling.LANCZOS).convert("RGB")
    target = ROOT / "src" / "app" / "apple-icon.png"
    out.save(target, format="PNG", optimize=True)
    print(f"apple-icon.png: {target.stat().st_size / 1024:.1f} KB (180x180)")


def optimize_all() -> None:
    OPT_DIR.mkdir(parents=True, exist_ok=True)
    OG_DIR.mkdir(parents=True, exist_ok=True)

    sources = ensure_sources()
    if not sources:
        print("No source PNGs found in scripts/source-images/")
        return

    total_src = 0
    total_avif_640 = 0
    total_avif_1280 = 0
    total_webp_1280 = 0
    total_og = 0

    for src in sources:
        slug = src.stem
        src_kb = src.stat().st_size / 1024
        total_src += src_kb

        with Image.open(src) as raw:
            rgb = raw.convert("RGB")
            cropped = crop_to_aspect(rgb, TARGET_ASPECT, anchor_y=0.0)
            cw, ch = cropped.size

            # Trim tiny scrollbar if digital-wedding-suite
            if slug == "digital-wedding-suite":
                cropped = crop_to_aspect(rgb.crop((0, 0, rgb.width - 18, rgb.height)), TARGET_ASPECT, anchor_y=0.0)
                cw, ch = cropped.size

            print(f"\n[{slug}] source={raw.size} ({src_kb:.1f} KB) -> 16:10 crop=({cw}x{ch})")
            for w in WIDTHS:
                h = int(round(w / TARGET_ASPECT))
                resized = cropped.resize((w, h), Image.Resampling.LANCZOS) if cw != w else cropped

                avif_path = OPT_DIR / f"{slug}-{w}.avif"
                webp_path = OPT_DIR / f"{slug}-{w}.webp"

                resized.save(avif_path, format="AVIF", quality=52, speed=6)
                resized.save(webp_path, format="WEBP", quality=78, method=6)

                ak = avif_path.stat().st_size / 1024
                wk = webp_path.stat().st_size / 1024
                if w == 640:
                    total_avif_640 += ak
                if w == 1280:
                    total_avif_1280 += ak
                    total_webp_1280 += wk
                print(f"  {w}x{h}: AVIF={ak:.1f} KB | WebP={wk:.1f} KB")

            # OG Card 1200x630 top-anchored
            og_img = crop_to_aspect(rgb, OG_SIZE[0] / OG_SIZE[1], anchor_y=0.0).resize(
                OG_SIZE, Image.Resampling.LANCZOS
            )
            og_path = OG_DIR / f"{slug}.jpg"
            og_img.save(og_path, format="JPEG", quality=84, optimize=True, progressive=True)
            ok = og_path.stat().st_size / 1024
            total_og += ok
            print(f"  OG 1200x630 JPG: {ok:.1f} KB")

    generate_apple_icon()

    print("\n=== SUMMARY ===")
    print(f"Original PNG total:     {total_src:.1f} KB")
    print(f"All 7 @ 640w AVIF:      {total_avif_640:.1f} KB")
    print(f"All 7 @ 1280w AVIF:     {total_avif_1280:.1f} KB")
    print(f"All 7 @ 1280w WebP:     {total_webp_1280:.1f} KB")
    print(f"All 7 OG JPG (1200x630):{total_og:.1f} KB")


if __name__ == "__main__":
    optimize_all()
