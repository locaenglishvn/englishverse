# Dựng video intro (bản nháp ảnh chuyển động): node tools/video/city_shots.js (chụp thành phố, cần python3 -m http.server 8765) rồi python3 tools/video/build_intro.py <ra.mp4> 1280 720. Sửa SRC bên dưới cho đúng thư mục ảnh chụp.
# EnglishVerse intro – motion-comic draft. Usage: python3 build.py <out.mp4> [w h]
import sys, subprocess, math, wave, numpy as np
from PIL import Image, ImageDraw, ImageFont, ImageFilter, ImageEnhance, ImageOps
OUT = sys.argv[1]; W = int(sys.argv[2]) if len(sys.argv) > 2 else 1280; H = int(sys.argv[3]) if len(sys.argv) > 3 else 720
FPS = 24; C = '/home/user/englishverse/assets/concept/'; SRC = '/tmp/claude-0/s/109291676929/scratchpad/vid/src/'
F_EN = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSerif-Bold.ttf', int(H * 0.05))
F_VI = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf', int(H * 0.034))
F_T = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSerif-Bold.ttf', int(H * 0.13))
rng = np.random.default_rng(7)
def grad(top, bot, w=W, h=H):
    t = np.linspace(0, 1, h)[:, None, None]; a = np.array(top)[None, None] * (1 - t) + np.array(bot)[None, None] * t
    return Image.fromarray(np.repeat(a, w, 1).astype(np.uint8))
def cut(path, top, bot, fit=0.92):   # concept sheet: grey background → scene gradient
    im = Image.open(path).convert('RGB'); w, h = im.size
    a = np.asarray(im).astype(np.float32); bg = np.median(np.concatenate([a[:20, :20].reshape(-1, 3), a[:20, -20:].reshape(-1, 3)]), 0)
    a[int(h * .78):, int(w * .86):] = bg   # ✦ watermark
    d = np.abs(a - bg).sum(2); m = np.clip((d - 18) / 30, 0, 1)
    mi = Image.fromarray((m * 255).astype(np.uint8)).filter(ImageFilter.MaxFilter(3)).filter(ImageFilter.GaussianBlur(1.5))
    fg = Image.fromarray(a.astype(np.uint8)); k = min(W / w, H / h) / fit * 0.98
    big = (int(w * k), int(h * k)); fg = fg.resize(big, Image.LANCZOS); mi = mi.resize(big, Image.LANCZOS)
    base = grad(top, bot); base.paste(fg, ((W - big[0]) // 2, (H - big[1]) // 2), mi); return base
def photo(path): im = Image.open(path).convert('RGB'); return ImageOps.fit(im, (W, H), Image.LANCZOS)
def kb(img, t, z0=1.0, z1=1.12, dx=0, dy=0):   # Ken Burns
    z = z0 + (z1 - z0) * t; w, h = img.size; cw, ch = w / z, h / z
    cx = w / 2 + dx * w * (t - .5); cy = h / 2 + dy * h * (t - .5)
    return img.crop((cx - cw / 2, cy - ch / 2, cx + cw / 2, cy + ch / 2)).resize((W, H), Image.BILINEAR)
def vign(img, s=0.55):
    y, x = np.ogrid[-1:1:H * 1j, -1:1:W * 1j]; v = 1 - s * np.clip(np.sqrt(x * x + y * y) - .35, 0, 1)
    return Image.fromarray((np.asarray(img) * v[..., None]).astype(np.uint8))
def grey(img, k): return Image.blend(img, ImageOps.grayscale(img).convert('RGB'), k)
def tint(img, col, k): return Image.blend(img, Image.new('RGB', img.size, col), k)
def babel(t):   # procedural ziggurat at sunset, unfinished top, people around it
    im = grad((255, 180, 100), (150, 70, 90)); d = ImageDraw.Draw(im, 'RGBA'); cx = W // 2; g = int(H * .84)
    for r, a in ((H * .42, 40), (H * .3, 70), (H * .2, 255)): d.ellipse((cx - r, H * .3 - r, cx + r, H * .3 + r), fill=(255, 225, 150, a))
    for k in range(6): y = H * (.12 + k * .05); x = (k * 211 + t * 60) % (W * 1.3) - W * .15; d.ellipse((x, y, x + W * .22, y + H * .04), fill=(255, 235, 220, 70))
    d.rectangle((0, g, W, H), fill=(110, 60, 60)); levels = 10; built = min(levels, 4 + t * 7); th = H * .068
    for i in range(int(built)):
        bw = W * .5 * (1 - i / 12.5); y1 = g - i * th; y0 = y1 - th; sh = 1 - i * .03
        d.polygon([(cx - bw / 2, y1), (cx + bw / 2, y1), (cx + bw / 2 - 10, y0), (cx - bw / 2 + 10, y0)], fill=(int(150 * sh), int(95 * sh), int(80 * sh)))
        d.rectangle((cx - bw / 2 + 10, y0, cx + bw / 2 - 10, y0 + 5), fill=(190, 130, 100))
        for k in range(int((bw - 30) // 34)): xx = cx - bw / 2 + 22 + k * 34; d.rounded_rectangle((xx, y0 + 16, xx + 12, y0 + th - 8), 5, fill=(255, 205, 120))
        rx = cx - bw / 2 + (i % 2) * bw * .55; d.polygon([(rx + 12, y1), (rx + bw * .4, y0 + 4), (rx + bw * .4 + 14, y0 + 4), (rx + 28, y1)], fill=(120, 75, 65))
    top = g - int(built) * th
    for k in range(5): x = cx - W * .08 + k * W * .04; d.line((x, top, x, top - H * .07), fill=(90, 55, 45), width=4)
    d.line((cx - W * .09, top - H * .05, cx + W * .09, top - H * .05), fill=(90, 55, 45), width=4)
    for k in range(90):
        x = (k * 97 % W); s = 5 + k % 4; y = g + 8 + (k * 13 % 50); d.ellipse((x, y, x + s, y + s), fill=(50, 25, 35)); d.rectangle((x, y + s, x + s, y + s * 3), fill=(50, 25, 35))
    return im.filter(ImageFilter.GaussianBlur(.8))
def rays(img, t, colors):   # one golden beam from the tower top splits into coloured beams
    ov = Image.new('RGB', img.size, (0, 0, 0)); d = ImageDraw.Draw(ov); n = len(colors); x0, y0 = W / 2, H * .17; L = H * 1.6
    for i, c in enumerate(colors):
        th = (i - (n - 1) / 2) * .45 * min(1, t * 1.5)
        for wdt, k in ((.09, .6), (.04, 1)):
            pts = [(x0, y0)] + [(x0 + math.sin(th + e) * L, y0 - math.cos(th + e) * L * -1 * -1) for e in (-wdt, wdt)]
            pts = [(x0, y0), (x0 + math.sin(th - wdt) * L, y0 - math.cos(th - wdt) * L), (x0 + math.sin(th + wdt) * L, y0 - math.cos(th + wdt) * L)]
            d.polygon(pts, fill=tuple(int(v * k) for v in c))
    ov = ov.filter(ImageFilter.GaussianBlur(6)); a = np.asarray(img).astype(np.int16) * (1 - .35 * min(1, t * 2)) + np.asarray(ov) * 1.3 * min(1, t * 2)
    return Image.fromarray(np.clip(a, 0, 255).astype(np.uint8))
SP = rng.random((90, 4))
def sparks(img, t, col=(255, 215, 120), up=True):
    d = ImageDraw.Draw(img, 'RGBA')
    for x, y, s, ph in SP:
        yy = ((y - t * .35 * (1 + s)) % 1) if up else y; a = int(160 * (.5 + .5 * math.sin(t * 9 + ph * 6)))
        r = 2 + s * 4; d.ellipse((x * W - r, yy * H - r, x * W + r, yy * H + r), fill=col + (a,))
    return img
def dome(img, t):   # grey world + golden dome in centre
    g = grey(img, .95); g = tint(g, (60, 60, 80), .25); a = np.asarray(img).astype(np.float32); b = np.asarray(g).astype(np.float32)
    y, x = np.ogrid[0:H, 0:W]; cx, cy, R = W * .5, H * .5, H * (.26 + .03 * math.sin(t * 6))
    m = np.clip((R - np.sqrt((x - cx) ** 2 + ((y - cy) * 1.25) ** 2)) / 25, 0, 1)[..., None]
    out = Image.fromarray((b * (1 - m) + a * m).astype(np.uint8)); d = ImageDraw.Draw(out, 'RGBA')
    for k in range(3): rr = R + k * 7; d.ellipse((cx - rr, cy - rr / 1.25, cx + rr, cy + rr / 1.25), outline=(255, 210, 100, 140 - k * 40), width=5)
    return out
def caption(img, en, vi, a):
    if a <= 0: return img
    lay = Image.new('RGBA', img.size, (0, 0, 0, 0)); d = ImageDraw.Draw(lay)
    d.rectangle((0, H * .78, W, H), fill=(0, 0, 0, int(120 * a)))
    for txt, f, y, col in ((en, F_EN, H * .815, (255, 236, 190)), (vi, F_VI, H * .9, (230, 230, 230))):
        w = d.textlength(txt, font=f)
        while w > W * .94: f = ImageFont.truetype(f.path, f.size - 1); w = d.textlength(txt, font=f)
        d.text(((W - w) / 2, y), txt, font=f, fill=col + (int(255 * a),), stroke_width=2, stroke_fill=(0, 0, 0, int(200 * a)))
    return Image.alpha_composite(img.convert('RGBA'), lay).convert('RGB')
def flash(img, k): return Image.blend(img, Image.new('RGB', img.size, (255, 245, 220)), max(0, min(1, k)))
# ---------- sources ----------
VOC = cut(C + 'vocara.webp', (10, 8, 30), (60, 40, 20)); SIL = cut(C + 'silentium.webp', (25, 10, 40), (5, 5, 10))
GODS = [cut(C + g + '.webp', (60, 40, 15), (15, 15, 40)) for g in ('thoth', 'odin', 'hermes', 'nabu', 'ogma', 'itzamna', 'thuong-hiet')]
CITY = photo(SRC + 'low.png'); AER = Image.open(SRC + 'aerial.png').convert('RGB'); AER = ImageOps.fit(AER.crop((0, 0, AER.width, int(AER.height * .82))), (W, H))
def trio():
    base = grad((20, 90, 100), (230, 170, 70)); parts = [C + 'characters/voice-guard-v2-m.webp', C + 'npcs/commander.webp', C + 'characters/voice-guard-v2-f.webp']
    for i, p in enumerate(parts):
        im = cut(p, (0, 0, 0), (0, 0, 0), fit=1.0); a = np.asarray(im).sum(2) > 12; m = Image.fromarray((a * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(1))
        k = 1.25 if i == 1 else 1.0; sz = (int(W * k), int(H * k)); im = im.resize(sz); m = m.resize(sz)
        base.paste(im, (int((i - 1) * W * .3 - (sz[0] - W) / 2), int(H * .02 - (sz[1] - H) * .6)), m)
    return base
TRIO = trio()
BOSS = [cut(C + b + '.webp', (40, 10, 60), (10, 5, 20)) for b in ('four-sacred', 'ninefold', 'bell-oni', 'fenrir', 'tiamat')]
# ---------- timeline: (dur, render(t,local_sec), en, vi) ----------
S = []
S.append((9, lambda t, s: vign(sparks(kb(VOC, t, 1.0, 1.15), t)), "Long ago, the gods gave us a gift: a Voice.", "Ngày xưa, các vị thần ban cho loài người một món quà: Tiếng Nói."))
S.append((8, lambda t, s: vign(kb(babel(t), t, 1.05, 1.0, dy=-.05)), "With one voice, we built a tower to the sky.", "Cùng một tiếng nói, loài người xây tòa tháp chạm trời."))
S.append((6, lambda t, s: vign(tint(kb(SIL, t, 1.25, 1.0), (60, 0, 90), .18), .7), "But the Mute was coming, to erase that one voice.", "Nhưng The Mute đang tới, định xoá tiếng nói chung ấy."))
S.append((7, lambda t, s: vign(rays(kb(babel(1), t, 1.0, 1.08), t, [(255, 80, 80), (255, 170, 60), (240, 230, 80), (80, 220, 120), (70, 160, 255), (170, 100, 255)])), "So Vocara broke our one voice into many.", "Vocara ra tay trước: tách tiếng nói ấy thành muôn thứ tiếng."))
S.append((12, lambda t, s: vign(sparks(kb(GODS[min(6, int(t * 7))], (t * 7) % 1, 1.0, 1.1), t)), "Many languages grew. We wrote, we learned, we built a new world.", "Các vị thần gieo mầm chữ. Loài người có chữ viết, khoa học, một thế giới mới."))
S.append((6, lambda t, s: vign(kb(CITY, t, 1.0, 1.1, dx=.06), .4), "Then the world shared one voice again: English.", "Rồi thế giới lại có một tiếng nói chung: tiếng Anh."))
S.append((8, lambda t, s: vign(Image.blend(grey(kb(CITY, t, 1.1, 1.18), min(1, t * 1.6)), kb(SIL, t, 1.3, 1.1), .0 if t < .35 else min(.55, (t - .35) * 1.4)), .7), "Then the Mute returned. It stole our voices and our science.", "Silentium quay lại, đánh cắp tiếng nói và tri thức của loài người."))
S.append((8, lambda t, s: vign(dome(kb(AER, t, 1.15, 1.0), t), .5), "Only one city still speaks: Verse City, under the gods' Dome.", "Chỉ một thành phố còn tiếng nói: Verse City, dưới Vòm Thần."))
S.append((8, lambda t, s: vign(sparks(kb(TRIO, t, 1.0, 1.08), t), .4), "You are a Voice. Every English word you say is power.", "Bạn là một Voice. Mỗi câu tiếng Anh bạn nói là sức mạnh."))
S.append((8, lambda t, s: vign(flash(sparks(kb(BOSS[min(4, int(t * 5))], (t * 5) % 1, 1.15, 1.0), t), 1 - ((t * 5) % 1) * 6), .6), "Speak. Free the words.", "Hãy nói. Giải thoát những con chữ."))
def title(t, s):
    im = vign(sparks(kb(CITY, t, 1.12, 1.0), t), .5); im = tint(im, (255, 190, 80), .15); d = ImageDraw.Draw(im, 'RGBA'); a = int(255 * min(1, t * 2.5))
    txt = 'ENGLISHVERSE'; w = d.textlength(txt, font=F_T); d.text(((W - w) / 2, H * .3), txt, font=F_T, fill=(255, 225, 140, a), stroke_width=5, stroke_fill=(60, 30, 0, a)); return im
S.append((8, title, "Bring the world's voice back!", "Cùng mang tiếng nói trở lại cho thế giới!"))
# ---------- render ----------
total = sum(d for d, *_ in S); XF = 0.6
p = subprocess.Popen(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{W}x{H}', '-r', str(FPS), '-i', '-', '-c:v', 'libx264', '-preset', 'medium', '-crf', '20', '-pix_fmt', 'yuv420p', OUT + '.v.mp4'], stdin=subprocess.PIPE)
starts = np.cumsum([0] + [d for d, *_ in S]); cuts = []
for i, (dur, fn, en, vi) in enumerate(S):
    n = int(dur * FPS)
    for f in range(n):
        s = f / FPS; t = s / dur; im = fn(t, s)
        if i == 0 and s < 1.5: im = Image.blend(Image.new('RGB', (W, H)), im, s / 1.5)
        if s < XF and i > 0: im = Image.blend(prev_last, im, s / XF)
        a = min(1, (s - .5) / .6, (dur - .3 - s) / .5) if dur > 2 else 1; im = caption(im, en, vi, a)
        if i == len(S) - 1 and s > dur - 1.2: im = Image.blend(im, Image.new('RGB', (W, H)), (s - dur + 1.2) / 1.2)
        p.stdin.write(im.tobytes())
    prev_last = fn(1, dur); cuts.append(starts[i])
p.stdin.close(); p.wait()
# ---------- music: slow pad + swells + boss hits ----------
SR = 44100; N = int(total * SR); tt = np.arange(N) / SR; aud = np.zeros(N)
chords = [[110, 164.8, 220, 277.2], [98, 146.8, 196, 246.9], [87.3, 130.8, 174.6, 220], [98, 146.8, 196, 293.7]]
for k, st in enumerate(starts[:-1]):
    a0 = int(st * SR); a1 = int(starts[k + 1] * SR) if k + 1 < len(starts) else N; seg = tt[a0:a1] - st; L = seg[-1] + 1e-6
    env = np.minimum(1, seg / 1.5) * np.minimum(1, (L - seg) / 1.0 + .3)
    dark = k in (2, 6); ch = chords[k % 4] if not dark else [55, 82.4, 116.5, 155.6]
    for fq in ch: aud[a0:a1] += np.sin(2 * np.pi * fq * seg + np.sin(2 * np.pi * .2 * seg)) * .05 * env * (1.4 if dark else 1)
    nz = rng.standard_normal(min(int(1.2 * SR), a1 - a0)); w = np.linspace(0, 1, len(nz)) ** 2 * np.linspace(1, 0, len(nz)) ** .5
    aud[a0:a0 + len(nz)] += np.convolve(nz, np.ones(60) / 60, 'same') * w * .25   # whoosh at each cut
for j in range(5):   # boss hits
    st = starts[9] + j * 8 / 5; a0 = int(st * SR); L = int(.9 * SR); s2 = np.arange(L) / SR
    aud[a0:a0 + L] += np.sin(2 * np.pi * 50 * s2 * np.exp(-s2 * 2)) * np.exp(-s2 * 5) * .5
for st in (starts[-2],):   # rising chime into the title
    a0 = int(st * SR); s2 = np.arange(int(8 * SR)) / SR
    for i, fq in enumerate([523, 659, 784, 1047]): aud[a0 + int(i * .25 * SR):a0 + len(s2)] += np.sin(2 * np.pi * fq * s2[:len(s2) - int(i * .25 * SR)]) * np.exp(-s2[:len(s2) - int(i * .25 * SR)] * 1.5) * .06
aud[-int(1.5 * SR):] *= np.linspace(1, 0, int(1.5 * SR)); aud = aud / max(1e-6, np.abs(aud).max()) * .8
with wave.open(OUT + '.wav', 'wb') as wf: wf.setnchannels(1); wf.setsampwidth(2); wf.setframerate(SR); wf.writeframes((aud * 32767).astype(np.int16).tobytes())
subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', OUT + '.v.mp4', '-i', OUT + '.wav', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '160k', '-shortest', OUT], check=True)
print('ok', total, 's', [round(x, 1) for x in starts])
