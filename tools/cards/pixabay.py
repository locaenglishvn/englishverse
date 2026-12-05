"""Lấy ảnh Pixabay cho thẻ từ vựng (giấy phép Pixabay: dùng tự do, không cần ghi tên).
Cần biến môi trường PIXABAY_KEY (đặt trong cài đặt môi trường englishverse). Chạy từ thư mục gốc repo:
  python3 tools/cards/pixabay.py "lychee" "papaya" "gold bar"      → tools/cards/work/raw/<từ>_p<n>.jpg + meta_pixabay.json
  Từ khoá riêng: "nut=hex nut hardware" (tên từ = từ khoá tìm), thêm ảnh: PER=8
  Vòng khác (không đè file cũ): TAG=q · hình minh hoạ: TYPE=illustration (hoặc vector/all) · bỏ chữ "isolated": ISO=0
Sau đó: python3 tools/cards/cut.py (xoá nền → tools/cards/work/cut/*.webp, 256 px) rồi chọn ảnh đẹp nhất,
chép vào assets/cards/photos/<từ-có-gạch>.webp, thêm từ vào PHOTOS trong parts/ui/icons.js và vào assets/cards/photos/CREDITS.json."""
import json, os, sys, time, urllib.parse, urllib.request
KEY = os.environ.get("PIXABAY_KEY")
if not KEY: sys.exit("Thiếu PIXABAY_KEY")
W = "tools/cards/work"; os.makedirs(W + "/raw", exist_ok=True)
mp = W + "/meta_pixabay.json"; meta = json.load(open(mp)) if os.path.exists(mp) else {}
UA = {"User-Agent": "EnglishVerseCardBot/1.0"}
PER = int(os.environ.get("PER", 4)); TAG = os.environ.get("TAG", "p"); TYPE = os.environ.get("TYPE", "photo"); ISO = " isolated" if os.environ.get("ISO", "1") == "1" else ""
for a in sys.argv[1:]:
    w, _, kw = a.partition("="); kw = kw or w
    q = urllib.parse.urlencode({"key": KEY, "q": kw + ISO, "image_type": TYPE, "safesearch": "true", "per_page": max(6, PER + 2)})
    if any(k.startswith(w.replace(' ', '_') + "_" + TAG) for k in meta): continue
    try: d = json.loads(urllib.request.urlopen(urllib.request.Request("https://pixabay.com/api/?" + q, headers=UA), timeout=30).read())
    except Exception as e: print(w, "LỖI", e, flush=True); time.sleep(5); continue
    hits = d.get("hits") or json.loads(urllib.request.urlopen(urllib.request.Request("https://pixabay.com/api/?" + q.replace("+isolated", ""), headers=UA), timeout=30).read()).get("hits", [])
    for n, h in enumerate(hits[:PER]):
        fn = f"{w.replace(' ', '_')}_{TAG}{n}.jpg"
        open(f"{W}/raw/{fn}", "wb").write(urllib.request.urlopen(urllib.request.Request(h["webformatURL"], headers=UA), timeout=30).read())
        meta[fn] = {"word": w, "source": "Pixabay", "license": "Pixabay Content License", "type": h.get("type"), "author": h.get("user"), "page": h.get("pageURL")}
    print(w, len(hits[:PER]), flush=True); time.sleep(1)
    json.dump(meta, open(mp, "w"), ensure_ascii=False, indent=1)
