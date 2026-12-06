"""Cứu ảnh "gần đạt" cho thẻ từ vựng: cắt khung, xoá nền, LÀM MỜ MẶT NGƯỜI, CHE NHÃN HÃNG.
Chạy từ gốc repo:  python3 tools/cards/fix.py danh_sach.txt   → tools/cards/work/fix/<từ>.webp (256 px)
Mỗi dòng danh sách:  <từ> <mã ảnh> <cách> [tuỳ chọn ...]
  mã ảnh: p0 / q1 / r2 / w0 … (file tools/cards/work/raw/<từ>_<mã>.jpg)
  cách:   cut  = xoá nền, giữ vật (như cut.py)
          crop = cắt khung vuông từ ảnh chụp (giữ cảnh), mặc định giữa ảnh
          keep = giữ nguyên cả ảnh, đệm trắng thành hình vuông (hợp với hình minh hoạ)
  tuỳ chọn: box=x0,y0,x1,y1   khung cắt (tỉ lệ 0–1 của ảnh gốc), làm TRƯỚC mọi bước khác
            hide=x0,y0,x1,y1  che nhãn hãng: tô kín vùng bằng màu nền của vùng đó + làm mịn mép (lặp được nhiều lần;
                               toạ độ 0–1 tính trên ảnh SAU khi cắt box)
            noface             không tự làm mờ mặt (vd. tượng, đồ chơi bị nhận nhầm là mặt)
Cần: pip install "rembg[cpu]" pillow "opencv-python-headless<5" (bản 5 bỏ bộ tìm mặt).
Mặt người (ảnh chụp) được tự tìm bằng OpenCV và làm mờ mạnh, để vật là trọng tâm."""
import os, sys
import numpy as np, cv2
from PIL import Image, ImageFilter
from rembg import remove, new_session
SRC = "tools/cards/work/raw"; DST = "tools/cards/work/fix"; os.makedirs(DST, exist_ok=True)
sess = new_session("isnet-general-use")
FACE = [cv2.CascadeClassifier(cv2.data.haarcascades + n) for n in ("haarcascade_frontalface_default.xml", "haarcascade_profileface.xml")]

def frac(s): return [float(v) for v in s.split(",")]

def blur_faces(im):
    a = np.array(im.convert("RGB")); g = cv2.cvtColor(a, cv2.COLOR_RGB2GRAY); n = 0
    for c in FACE:
        for (x, y, w, h) in c.detectMultiScale(g, 1.1, 6, minSize=(max(16, a.shape[1] // 25),) * 2):
            p = int(w * 0.25); x0, y0, x1, y1 = max(0, x - p), max(0, y - p), min(a.shape[1], x + w + p), min(a.shape[0], y + h + p)
            roi = a[y0:y1, x0:x1]; k = max(3, (x1 - x0) // 3) | 1
            a[y0:y1, x0:x1] = cv2.GaussianBlur(cv2.resize(cv2.resize(roi, (8, 8)), (x1 - x0, y1 - y0), interpolation=cv2.INTER_NEAREST), (k, k), 0); n += 1
    out = Image.fromarray(a)
    if im.mode == "RGBA": out.putalpha(im.getchannel("A"))
    return out, n

def hide(im, box):
    W, H = im.size; x0, y0, x1, y1 = int(box[0] * W), int(box[1] * H), int(box[2] * W), int(box[3] * H)
    rgb = np.array(im.convert("RGB")); reg = rgb[y0:y1, x0:x1].reshape(-1, 3)
    col = tuple(int(v) for v in np.median(reg, axis=0))           # màu chủ đạo của nhãn
    layer = Image.new("RGB", im.size, col); m = Image.new("L", im.size, 0)
    m.paste(255, (x0, y0, x1, y1)); m = m.filter(ImageFilter.GaussianBlur(max(2, (x1 - x0) // 30)))
    out = Image.composite(layer, im.convert("RGB"), m)
    if im.mode == "RGBA": out.putalpha(im.getchannel("A"))
    return out

def square(im, bg):
    w, h = im.size; S = int(max(w, h) * 1.06)
    sq = Image.new("RGBA", (S, S), bg); sq.paste(im, ((S - w) // 2, (S - h) // 2), im if im.mode == "RGBA" else None)
    return sq.resize((256, 256), Image.LANCZOS)

for line in open(sys.argv[1]):
    t = line.split()
    if len(t) < 3 or t[0].startswith("#"): continue
    # từ có thể có dấu cách: mã ảnh là phần tử dạng chữ+số ngay trước cách làm
    i = next(j for j in range(1, len(t)) if t[j] in ("cut", "crop", "keep")) 
    word, code, how, opts = " ".join(t[:i - 1]), t[i - 1], t[i], t[i + 1:]
    k = word.replace(" ", "_"); im = Image.open(f"{SRC}/{k}_{code}.jpg").convert("RGB"); im.thumbnail((800, 800))
    for o in opts:
        if o.startswith("box="):
            b = frac(o[4:]); W, H = im.size; im = im.crop((int(b[0] * W), int(b[1] * H), int(b[2] * W), int(b[3] * H)))
    nf = 0
    if "noface" not in opts: im, nf = blur_faces(im)
    for o in opts:
        if o.startswith("hide="): im = hide(im, frac(o[5:]))
    if how == "cut":
        c = remove(im, session=sess); bb = c.getchannel("A").point(lambda a: 255 if a > 40 else 0).getbbox()
        out = square(c.crop(bb) if bb else c, (0, 0, 0, 0))
    elif how == "crop":
        if not any(o.startswith("box=") for o in opts):
            W, H = im.size; S = min(W, H); im = im.crop(((W - S) // 2, (H - S) // 2, (W - S) // 2 + S, (H - S) // 2 + S))
        out = im.resize((256, 256), Image.LANCZOS).convert("RGBA")
    else:
        out = square(im.convert("RGBA"), (255, 255, 255, 255))
    out.save(f"{DST}/{k}.webp", "WEBP", quality=80, method=6)
    print(word, code, how, f"mặt mờ: {nf}" if nf else "", flush=True)
