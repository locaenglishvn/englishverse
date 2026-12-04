# Xoá nền ảnh thẻ từ vựng (rembg, model isnet-general-use – cài: pip install "rembg[cpu]" pillow). Chạy từ gốc repo: python3 tools/cards/cut.py
import os, sys
from rembg import remove, new_session
from PIL import Image
s = new_session('isnet-general-use'); src = 'tools/cards/work/raw'; dst = 'tools/cards/work/cut'; os.makedirs(dst, exist_ok=True)
for fn in sorted(os.listdir(src)):
    out = os.path.join(dst, fn.rsplit('.', 1)[0] + '.webp')
    if os.path.exists(out): continue
    try: im = Image.open(os.path.join(src, fn)).convert('RGB'); im.thumbnail((640, 640))
    except Exception: continue
    c = remove(im, session=s, alpha_matting=False)
    bb = c.getchannel('A').point(lambda a: 255 if a > 40 else 0).getbbox()
    if not bb: continue
    c = c.crop(bb); w, h = c.size; S = int(max(w, h) * 1.08)
    sq = Image.new('RGBA', (S, S), (0, 0, 0, 0)); sq.paste(c, ((S - w) // 2, (S - h) // 2)); sq = sq.resize((256, 256), Image.LANCZOS)
    sq.save(out, 'WEBP', quality=82, method=6); print(fn, os.path.getsize(out) // 1024, 'KB', flush=True)
