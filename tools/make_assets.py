#!/usr/bin/env python3
"""Generate print.png and demo.gif (PIL only, offline, deterministic)."""
import math, os
from PIL import Image, ImageDraw, ImageFont
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")
ACCENT = "#fbbf24"; ACCENT2 = "#34d399"; KIND = "pins"
TITLE = "ARA 1897 · South America Backpack Planner"; SUB = "Continent route pins · seasons & budget"; CARDS = [('STOPS', '6'), ('DAYS', '22'), ('COST (USD)', '1,170')]
def font(size, bold=False):
    p = "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf" if bold else "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf"
    return ImageFont.truetype(p, size) if os.path.exists(p) else ImageFont.load_default()
def hx(c): return tuple(int(c[i:i+2], 16) for i in (1, 3, 5))
def frame(t=0.0):
    W, H = 1200, 750
    img = Image.new("RGB", (W, H), hx("#0c0a04")); d = ImageDraw.Draw(img, "RGBA")
    for y in range(H):
        d.line([(0, y), (W, y)], fill=tuple(min(255, c + int(14 * y / H)) for c in hx("#0c0a04")))
    d.ellipse([-200, -240, 440, 300], fill=hx(ACCENT) + (52,))
    d.ellipse([840, 430, 1380, 920], fill=hx(ACCENT2) + (42,))
    d.rounded_rectangle([48, 36, 620, 92], 28, fill=(255,255,255,18), outline=(255,255,255,45))
    d.text((72, 50), TITLE, font=font(26, True), fill=(248,250,252))
    for i, lab in enumerate(["EN", "PT", "ES"]):
        x = 930 + i * 72
        d.rounded_rectangle([x, 36, x + 60, 92], 28, fill=hx(ACCENT) if i == 0 else (255,255,255,20))
        d.text((x + 16, 52), lab, font=font(20, True), fill=(17,24,39) if i == 0 else (226,232,240))
    d.text((52, 118), SUB, font=font(30, True), fill=(248,250,252))
    d.rounded_rectangle([48, 180, 700, 690], 32, fill=(255,255,255,16), outline=(255,255,255,50), width=2)
    if KIND == "branch":
        d.line([(110, 640), (640, 260)], fill=(120, 72, 40), width=14)
        for i in range(9):
            x = 150 + i * 56; y = 610 - i * 40
            d.ellipse([x-58, y-96, x+10, y-30], fill=(34,197,94,200))
            r = 20 + (i % 3) * 5 + int(3 * math.sin(t * 6 + i))
            d.ellipse([x-r, y-r+34, x+r, y+r+34], fill=(220,38,38) if i % 2 else hx(ACCENT), outline=(255,255,255), width=3)
        d.text((96, 210), "HARVEST", font=font(22, True), fill=hx(ACCENT))
    elif KIND == "shield":
        cx, cy = 374, 420
        d.polygon([(cx-170, cy-190), (cx+170, cy-190), (cx+170, cy+40), (cx, cy+210), (cx-170, cy+40)], fill=(22,101,52,235), outline=(255,255,255), width=6)
        d.rounded_rectangle([cx-170, cy-190, cx+170, cy-108], 8, fill=hx(ACCENT))
        d.text((cx-58, cy-176), "BR", font=font(54, True), fill=(17,24,39))
        d.text((cx-96, cy-64), "101 · 116", font=font(52, True), fill=(255,255,255))
        pts = [(110 + i * 60, 660 - int(26 * math.sin(i / 2 + t * 6))) for i in range(10)]
        d.line(pts, fill=hx(ACCENT), width=7)
    elif KIND == "pins":
        d.polygon([(250,230),(470,215),(560,330),(505,500),(415,655),(345,560),(300,420),(215,330)], fill=(255,255,255,26), outline=hx(ACCENT), width=4)
        pts = [(330,300),(430,360),(470,470),(400,575),(300,500)]
        d.line(pts + [pts[0]], fill=hx(ACCENT2), width=6)
        for i, (x, y) in enumerate(pts):
            r = 20 + int(4 * math.sin(t * 6 + i * 2))
            d.ellipse([x-r, y-r, x+r, y+r], fill=hx(ACCENT), outline=(255,255,255), width=3)
            d.text((x-7, y-13), str(i+1), font=font(24, True), fill=(17,24,39))
    elif KIND == "suitcase":
        d.rounded_rectangle([150, 280, 600, 640], 42, fill=(30,64,175,220), outline=hx(ACCENT), width=5)
        d.rounded_rectangle([300, 215, 450, 290], 30, outline=(226,232,240), width=12)
        d.line([(150, 400), (600, 400)], fill=hx(ACCENT), width=8)
        words = [("EN", "ticket"), ("PT", "passagem"), ("ES", "boleto")]
        for i, (k, v) in enumerate(words):
            x = 185 + i * 140; y = 440 + int(8 * math.sin(t * 6 + i))
            d.rounded_rectangle([x, y, x+128, y+118], 18, fill=(255,255,255,235))
            d.text((x+16, y+14), k, font=font(26, True), fill=hx(ACCENT2))
            d.text((x+14, y+58), v, font=font(20, True), fill=(30,41,59))
    else:  # rings
        cx, cy = 374, 435
        for r in (200, 148, 96):
            d.ellipse([cx-r, cy-r, cx+r, cy+r], outline=hx(ACCENT), width=5)
        for i in range(12):
            ang = i * math.pi / 6 + t * 0.9; r = (200, 148, 96)[i % 3]
            x, y = cx + r * math.cos(ang), cy + r * math.sin(ang)
            d.ellipse([x-15, y-15, x+15, y+15], fill=hx(ACCENT2), outline=(255,255,255), width=3)
        d.ellipse([cx-44, cy-44, cx+44, cy+44], fill=hx(ACCENT))
        d.text((cx-30, cy-17), "18xx", font=font(32, True), fill=(17,24,39))
    for i, (lab, val) in enumerate(CARDS):
        y = 180 + i * 132
        d.rounded_rectangle([732, y, 1152, y + 112], 28, fill=(255,255,255,18), outline=(255,255,255,45))
        d.text((762, y + 18), lab, font=font(19, True), fill=hx(ACCENT))
        d.text((762, y + 48), val, font=font(38, True), fill=(255,255,255))
    d.rounded_rectangle([732, 576, 1152, 690], 28, fill=hx(ACCENT) + (235,))
    d.text((762, 606), "127.0.0.1 · local", font=font(30, True), fill=(17,24,39))
    d.text((762, 646), "EN · PT · ES", font=font(22, True), fill=(17,24,39))
    return img
def main():
    os.makedirs(os.path.join(ROOT, "assets"), exist_ok=True)
    frame(0.0).save(os.path.join(ROOT, "assets", "print.png"))
    frames = [frame(i / 12).resize((800, 500)) for i in range(12)]
    frames[0].save(os.path.join(ROOT, "assets", "demo.gif"), save_all=True,
                   append_images=frames[1:], duration=140, loop=0)
    print("wrote assets/print.png assets/demo.gif")
if __name__ == "__main__":
    main()
