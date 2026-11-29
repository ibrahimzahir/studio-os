#!/usr/bin/env python3
"""
Generate 4 visually distinct, mobile-readable 1000x1500 Pinterest pins
for the Short-Term Rental Guest Welcome Book (str-welcome-guide v0.1.0-draft),
plus clean web-preview PNGs for the public Rich Pin landing page.

Design rules applied:
- Exact 1000x1500 (2:3), PNG/JPG under 500 KB
- Bottom 18% kept free of critical text (avoids Pinterest UI pill overlap)
- Varied palettes & compositions across all 4 pins (no template fatigue)
- Zoomed/cropped readable previews of the actual PDF pages
- Honest product representation only (no fake reviews/scarcity/holidays)
"""

import hashlib
import json
import os
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

OUT_DIR = Path(__file__).resolve().parent.parent
PREVIEWS_DIR = OUT_DIR / "previews"
WEB_PREVIEWS_DIR = OUT_DIR / "web-previews"
PINTEREST_DIR = OUT_DIR / "pinterest"

W, H = 1000, 1500


def load_font(size: int, bold: bool = False, serif: bool = False):
    candidates = []
    if serif:
        candidates += [
            "/System/Library/Fonts/Supplemental/Georgia Bold.ttf" if bold else "/System/Library/Fonts/Supplemental/Georgia.ttf",
            "/System/Library/Fonts/Supplemental/Times New Roman Bold.ttf" if bold else "/System/Library/Fonts/Supplemental/Times New Roman.ttf",
        ]
    else:
        candidates += [
            "/System/Library/Fonts/Supplemental/Arial Bold.ttf" if bold else "/System/Library/Fonts/Supplemental/Arial.ttf",
            "/System/Library/Fonts/Helvetica.ttc",
        ]
    for p in candidates:
        if os.path.exists(p):
            try:
                return ImageFont.truetype(p, size=size)
            except Exception:
                continue
    return ImageFont.load_default()


def draw_wrapped(draw: ImageDraw.ImageDraw, text: str, font, x: int, y: int, max_w: int, fill, line_h: int, center: bool = False):
    words = text.split()
    lines = []
    line = ""
    for w in words:
        test = (line + " " + w).strip()
        bbox = draw.textbbox((0, 0), test, font=font)
        if bbox[2] - bbox[0] <= max_w:
            line = test
        else:
            if line:
                lines.append(line)
            line = w
    if line:
        lines.append(line)

    cy = y
    for ln in lines:
        bbox = draw.textbbox((0, 0), ln, font=font)
        lw = bbox[2] - bbox[0]
        dx = x + (max_w - lw) // 2 if center else x
        draw.text((dx, cy), ln, font=font, fill=fill)
        cy += line_h
    return cy


def draw_pill(draw: ImageDraw.ImageDraw, text: str, font, x: int, y: int, bg, fg, pad_x: int = 24, pad_y: int = 12, radius: int | None = None, outline=None):
    bbox = draw.textbbox((0, 0), text, font=font)
    tw = bbox[2] - bbox[0]
    th = bbox[3] - bbox[1]
    w = tw + pad_x * 2
    h = th + pad_y * 2
    r = min(h // 2, 16) if radius is None else min(radius, h // 2)
    draw.rounded_rectangle([x, y, x + w, y + h], radius=r, fill=bg, outline=outline, width=2 if outline else 0)
    draw.text((x + pad_x, y + (h - th) // 2 - bbox[1]), text, font=font, fill=fg)
    return w, h


def paste_with_shadow(base: Image.Image, img: Image.Image, x: int, y: int, border_color=(210, 218, 222), shadow_color=(195, 204, 208), shadow_offset=(10, 14)):
    pw, ph = img.size
    draw = ImageDraw.Draw(base)
    sx, sy = shadow_offset
    draw.rounded_rectangle([x + sx, y + sy, x + pw + sx, y + ph + sy], radius=14, fill=shadow_color)
    base.paste(img, (x, y))
    draw.rectangle([x, y, x + pw, y + ph], outline=border_color, width=2)


def sha256_file(path: Path) -> str:
    h = hashlib.sha256()
    with path.open("rb") as f:
        for chunk in iter(lambda: f.read(65536), b""):
            h.update(chunk)
    return h.hexdigest()


def prepare_web_previews():
    WEB_PREVIEWS_DIR.mkdir(parents=True, exist_ok=True)
    mapping = [
        ("guest-welcome-book-us-letter-1.png", "01-welcome-wifi-contacts.png"),
        ("guest-welcome-book-us-letter-2.png", "02-house-rules-appliances.png"),
        ("guest-welcome-book-us-letter-3.png", "03-local-favorites-guide.png"),
        ("guest-welcome-book-us-letter-4.png", "04-checkout-turnover-checklist.png"),
    ]
    results = []
    for src_name, dst_name in mapping:
        src = PREVIEWS_DIR / src_name
        dst = WEB_PREVIEWS_DIR / dst_name
        im = Image.open(src).convert("RGB")
        # Resize to crisp web width if larger than 1275
        if im.width > 1275:
            ratio = 1275 / im.width
            im = im.resize((1275, int(im.height * ratio)), Image.Resampling.LANCZOS)
        im.save(dst, format="PNG", optimize=True)
        results.append((dst_name, im.width, im.height, dst.stat().st_size))
    return results


def build_pin_01():
    """Pin 1: Warm Sand & Deep Coastal Teal Editorial Hero — Full 4-Page Welcome Book."""
    SAND = (247, 243, 236)
    TEAL = (14, 74, 88)
    GOLD = (196, 146, 62)
    CHARCOAL = (24, 34, 38)
    MUTED = (79, 93, 98)
    WHITE = (255, 255, 255)

    canvas = Image.new("RGB", (W, H), SAND)
    draw = ImageDraw.Draw(canvas)

    # Top accent bar
    draw.rectangle([0, 0, W, 18], fill=TEAL)

    # Eyebrow pill (centered)
    f_pill = load_font(26, bold=True)
    pill_text = "AIRBNB & SHORT-TERM RENTAL HOSTS"
    bbox = draw.textbbox((0, 0), pill_text, font=f_pill)
    pw = (bbox[2] - bbox[0]) + 48
    draw_pill(draw, pill_text, f_pill, (W - pw) // 2, 64, TEAL, WHITE, pad_x=24, pad_y=12)

    # Bold editorial headline
    f_title = load_font(76, bold=True, serif=True)
    y = draw_wrapped(draw, "Guest Welcome Book Template", f_title, 70, 148, W - 140, CHARCOAL, 88, center=True)

    # Subline
    f_sub = load_font(32, bold=False)
    y = draw_wrapped(
        draw,
        "4-page printable PDF · Wi-Fi, House Rules, Local Guide & Checkout",
        f_sub,
        90,
        y + 18,
        W - 180,
        MUTED,
        44,
        center=True,
    )

    # Divider line
    draw.rectangle([380, y + 20, 620, y + 25], fill=GOLD)

    # Layered crisp previews of Page 1 (front-left) and Page 4 (back-right)
    p1 = Image.open(PREVIEWS_DIR / "guest-welcome-book-us-letter-1.png").convert("RGB")
    p4 = Image.open(PREVIEWS_DIR / "guest-welcome-book-us-letter-4.png").convert("RGB")

    # Crop tight around actual page content (remove excess bottom white space)
    p1 = p1.crop((60, 50, p1.width - 60, int(p1.height * 0.78)))
    p4 = p4.crop((60, 50, p4.width - 60, int(p4.height * 0.72)))

    p4.thumbnail((520, 680), Image.Resampling.LANCZOS)
    p1.thumbnail((570, 740), Image.Resampling.LANCZOS)

    paste_with_shadow(canvas, p4, 425, 515, border_color=(200, 194, 184), shadow_color=(216, 209, 198))
    paste_with_shadow(canvas, p1, 65, 480, border_color=(170, 186, 190), shadow_color=(204, 198, 188))

    # Feature chips safely above bottom 15% (y = 1210..1265)
    f_chip = load_font(25, bold=True)
    chips = ["US Letter + A4", "Color & B&W Print", "Binder Ready"]
    total_w = sum(draw.textbbox((0, 0), c, font=f_chip)[2] + 44 for c in chips) + 20 * (len(chips) - 1)
    cx = (W - total_w) // 2
    for c in chips:
        cw, _ = draw_pill(draw, c, f_chip, cx, 1210, WHITE, TEAL, pad_x=22, pad_y=12, outline=TEAL)
        cx += cw + 20

    out = PINTEREST_DIR / "pin-01-airbnb-welcome-book-template.png"
    canvas.save(out, format="PNG", optimize=True)
    return out


def build_pin_02():
    """Pin 2: High-Contrast Problem/Solution Hook — Zoomed Readable Wi-Fi & Check-In Card."""
    BG = (255, 255, 255)
    NAVY = (16, 42, 67)
    TEAL_SOFT = (232, 244, 246)
    CORAL = (204, 85, 61)
    DARK = (20, 30, 40)
    MUTED = (82, 96, 109)
    WHITE = (255, 255, 255)

    canvas = Image.new("RGB", (W, H), BG)
    draw = ImageDraw.Draw(canvas)

    # Top colored hero block
    draw.rectangle([0, 0, W, 520], fill=NAVY)

    f_tag = load_font(26, bold=True)
    draw_pill(draw, "HOST TIME-SAVER", f_tag, 72, 60, CORAL, WHITE, pad_x=24, pad_y=11)

    f_head = load_font(74, bold=True)
    y = draw_wrapped(draw, "Stop Answering the Same Wi-Fi & Check-In Texts", f_head, 72, 134, W - 144, WHITE, 84)

    f_sub = load_font(31, bold=False)
    draw_wrapped(
        draw,
        "Put Wi-Fi, access codes, emergency numbers & check-out times on Page 1.",
        f_sub,
        72,
        y + 16,
        W - 144,
        (206, 224, 232),
        42,
    )

    # Soft tinted showcase panel
    draw.rounded_rectangle([54, 555, W - 54, 1285], radius=28, fill=TEAL_SOFT)

    # Zoomed-in crop of Page 1 (Header + Wi-Fi + Contacts) so EVERY word is crystal readable
    p1 = Image.open(PREVIEWS_DIR / "guest-welcome-book-us-letter-1.png").convert("RGB")
    crop = p1.crop((65, 55, p1.width - 65, int(p1.height * 0.72)))
    crop.thumbnail((820, 665), Image.Resampling.LANCZOS)
    cx = (W - crop.width) // 2
    cy = 555 + (730 - crop.height) // 2
    paste_with_shadow(canvas, crop, cx, cy, border_color=(175, 200, 208), shadow_color=(198, 218, 224))

    # Clean bottom safe zone (y > 1280 left clear for Pinterest UI overlays)
    out = PINTEREST_DIR / "pin-02-stop-repetitive-guest-texts.png"
    canvas.save(out, format="PNG", optimize=True)
    return out


def build_pin_03():
    """Pin 3: Checklist Infographic Style — House Rules & Appliance Guide."""
    SLATE_DARK = (15, 36, 46)
    CARD_BG = (244, 247, 249)
    TEAL = (20, 96, 112)
    MINT = (223, 242, 239)
    WHITE = (255, 255, 255)
    DARK = (22, 34, 42)
    MUTED = (78, 94, 102)

    canvas = Image.new("RGB", (W, H), CARD_BG)
    draw = ImageDraw.Draw(canvas)

    # Bold top banner
    draw.rounded_rectangle([48, 48, W - 48, 420], radius=28, fill=SLATE_DARK)
    f_badge = load_font(24, bold=True)
    draw_pill(draw, "PRINTABLE HOST GUIDE · PAGE 2", f_badge, 92, 90, TEAL, WHITE, pad_x=22, pad_y=10)

    f_title = load_font(66, bold=True, serif=True)
    y = draw_wrapped(draw, "Airbnb House Rules & Home Systems Guide", f_title, 92, 162, W - 184, WHITE, 78)

    f_sub = load_font(29, bold=False)
    draw_wrapped(draw, "Clear upfront notes for HVAC, TV remotes, coffee maker & parking.", f_sub, 92, y + 14, W - 184, (195, 218, 224), 38)

    # 2x2 highlight pills showing what guests actually look up
    f_item = load_font(26, bold=True)
    items = [
        "Quiet Hours & Parking",
        "Heating & AC Instructions",
        "TV, Streaming & Remotes",
        "Trash, Recycling & Laundry",
    ]
    pill_w = 428
    pill_h = 68
    for idx, label in enumerate(items):
        col = idx % 2
        row = idx // 2
        px = 58 + col * (pill_w + 28)
        py = 458 + row * (pill_h + 20)
        draw.rounded_rectangle([px, py, px + pill_w, py + pill_h], radius=16, fill=WHITE, outline=(196, 212, 218), width=2)
        # Teal check dot
        draw.ellipse([px + 22, py + 21, px + 48, py + 47], fill=TEAL)
        draw.text((px + 64, py + 19), label, font=f_item, fill=DARK)

    # Zoomed readable crop of Page 2 below the pills
    p2 = Image.open(PREVIEWS_DIR / "guest-welcome-book-us-letter-2.png").convert("RGB")
    crop = p2.crop((65, 55, p2.width - 65, int(p2.height * 0.67)))
    crop.thumbnail((884, 600), Image.Resampling.LANCZOS)
    cx = (W - crop.width) // 2
    paste_with_shadow(canvas, crop, cx, 646, border_color=(186, 202, 208), shadow_color=(212, 222, 226))

    out = PINTEREST_DIR / "pin-03-house-rules-appliance-guide.png"
    canvas.save(out, format="PNG", optimize=True)
    return out


def build_pin_04():
    """Pin 4: Warm Terracotta & Cream Save-Worthy Listicle — 5-Minute Checkout & Turnover Checklist."""
    CREAM = (252, 248, 242)
    TERRA = (168, 72, 48)
    TERRA_SOFT = (246, 232, 225)
    CHARCOAL = (32, 28, 26)
    MUTED = (96, 84, 78)
    WHITE = (255, 255, 255)

    canvas = Image.new("RGB", (W, H), CREAM)
    draw = ImageDraw.Draw(canvas)

    # Top warm strip
    draw.rectangle([0, 0, W, 20], fill=TERRA)

    f_eyebrow = load_font(25, bold=True)
    draw_pill(draw, "SAVE THIS FOR YOUR RENTAL", f_eyebrow, 72, 64, TERRA_SOFT, TERRA, pad_x=22, pad_y=10, outline=TERRA)

    f_title = load_font(70, bold=True, serif=True)
    y = draw_wrapped(draw, "5-Minute Guest Checkout & Host Turnover Checklist", f_title, 72, 138, W - 144, CHARCOAL, 80)

    # Quick-read 5-step list card (super save-worthy on Pinterest!)
    card_top = y + 26
    draw.rounded_rectangle([64, card_top, W - 64, card_top + 332], radius=22, fill=WHITE, outline=(228, 214, 204), width=2)
    steps = [
        "1.  Load used dishes or rinse & place in sink",
        "2.  Place used bath towels in laundry hamper",
        "3.  Bag household trash & set thermostat to eco",
        "4.  Check outlets & drawers for chargers",
        "5.  Return keys / lockbox & send checkout text",
    ]
    f_step = load_font(28, bold=False)
    sy = card_top + 28
    for st in steps:
        draw.text((98, sy), st, font=f_step, fill=CHARCOAL)
        sy += 58

    # Zoomed crisp preview of Page 4 (Guest Departure + Host Restock/Damage Check)
    p4 = Image.open(PREVIEWS_DIR / "guest-welcome-book-us-letter-4.png").convert("RGB")
    crop = p4.crop((65, 55, p4.width - 65, int(p4.height * 0.60)))
    crop.thumbnail((872, 510), Image.Resampling.LANCZOS)
    cx = (W - crop.width) // 2
    paste_with_shadow(canvas, crop, cx, card_top + 362, border_color=(214, 198, 188), shadow_color=(226, 216, 208))

    out = PINTEREST_DIR / "pin-04-checkout-turnover-checklist.png"
    canvas.save(out, format="PNG", optimize=True)
    return out


def main():
    PINTEREST_DIR.mkdir(parents=True, exist_ok=True)
    web_previews = prepare_web_previews()
    print("Web previews prepared:")
    for name, w, h, sz in web_previews:
        print(f"  {name}: {w}x{h}, {sz:,} bytes")

    pins = [build_pin_01(), build_pin_02(), build_pin_03(), build_pin_04()]
    print("\nPinterest pins generated:")
    pin_meta = []
    for p in pins:
        im = Image.open(p)
        sz = p.stat().st_size
        # If PNG > 480 KB, re-save as high-quality JPEG or quantized PNG; check size
        if sz > 480 * 1024:
            im.quantize(colors=256, method=Image.Quantize.FASTOCTREE).save(p, format="PNG", optimize=True)
            sz = p.stat().st_size
        digest = sha256_file(p)
        print(f"  {p.name}: {im.width}x{im.height}, {sz:,} bytes, sha256={digest[:12]}...")
        assert im.width == 1000 and im.height == 1500, f"Bad dims: {im.size}"
        assert sz <= 500 * 1024, f"Exceeds 500 KB: {sz}"
        pin_meta.append({
            "filename": f"pinterest/{p.name}",
            "mediaType": "image/png",
            "width": im.width,
            "height": im.height,
            "byteSize": sz,
            "sha256": digest,
        })

    # Update manifest.json with pinterestDrafts
    manifest_path = OUT_DIR / "manifest.json"
    if manifest_path.exists():
        manifest = json.loads(manifest_path.read_text())
        manifest["pinterestDrafts"] = pin_meta
        manifest["qaSummary"]["pinterestDraftDimensionsPassed"] = True
        manifest["unresolvedBlockers"] = [
            b for b in manifest.get("unresolvedBlockers", [])
            if "Pinterest draft pins not yet generated" not in b
        ]
        manifest_path.write_text(json.dumps(manifest, indent=2) + "\n")
        print(f"\nUpdated {manifest_path}")


if __name__ == "__main__":
    main()
