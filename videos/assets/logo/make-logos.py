import sys, numpy as np
# Guna: python3 make-logos.py <folder-logo-asal> <folder-output>
from PIL import Image, ImageDraw, ImageFilter
up, out = sys.argv[1], sys.argv[2]
BG = np.array([247, 205, 208], float)

def load(f): return np.asarray(Image.open(f'{up}/{f}').convert('RGB')).astype(float)

def white_on_bg(a):
    """Logo putih atas latar pink -> putih lutsinar (alpha dari kecerahan)."""
    alpha = np.clip((a[..., 1] - BG[1]) / (255 - BG[1]), 0, 1)
    rgba = np.dstack([np.full(a.shape[:2], 255.0)] * 3 + [alpha * 255]).astype(np.uint8)
    return Image.fromarray(rgba, 'RGBA')

def crop(img, pad=12):
    x0, y0, x1, y1 = img.getchannel('A').point(lambda v: 255 if v > 8 else 0).getbbox()
    return img.crop((max(0, x0 - pad), max(0, y0 - pad), x1 + pad, y1 + pad))

# 1) ikon bayi: versi putih lutsinar + versi bulat (dengan latar pink asal)
icon = load('asal-ikon.png')
crop(white_on_bg(icon)).save(f'{out}/icon-white.png')

a = (icon[..., 1] > 230)
ys, xs = np.where(a)
cx, cy = (xs.min() + xs.max()) / 2, (ys.min() + ys.max()) / 2
r = max(xs.max() - xs.min(), ys.max() - ys.min()) / 2 * 1.28
sq = Image.fromarray(icon.astype(np.uint8)).crop((int(cx - r), int(cy - r), int(cx + r), int(cy + r))).resize((512, 512), Image.LANCZOS)
m = Image.new('L', (2048, 2048), 0); ImageDraw.Draw(m).ellipse((0, 0, 2047, 2047), fill=255)
sq.putalpha(m.resize((512, 512), Image.LANCZOS)); sq.save(f'{out}/icon-round.png')

# 2) logo tulisan tangan "Info Sicomel" (putih)
crop(white_on_bg(load('asal-tulisan.png'))).save(f'{out}/logo-script.png')

# 3) wordmark INFO SICOMEL: buang latar yang bersambung dengan tepi sahaja (isi huruf kekal)
wm = load('asal-wordmark.png')
fl = Image.fromarray(wm.astype(np.uint8)).convert('RGB')
ImageDraw.floodfill(fl, (0, 0), (0, 255, 0), thresh=6)
bgmask = np.all(np.asarray(fl) == [0, 255, 0], -1) | (np.abs(wm - BG).max(-1) <= 6)  # termasuk poket latar yang tertutup
alpha = Image.fromarray(np.where(bgmask, 0, 255).astype(np.uint8))
alpha = alpha.filter(ImageFilter.GaussianBlur(1.2))           # lembutkan tepi
im = Image.fromarray(wm.astype(np.uint8)).convert('RGBA'); im.putalpha(alpha)
im = crop(im, 6)
im.resize((1200, round(im.height * 1200 / im.width)), Image.LANCZOS).save(f'{out}/wordmark.png')
for f in ['icon-white', 'icon-round', 'logo-script', 'wordmark']:
    print(f, Image.open(f'{out}/{f}.png').size)
