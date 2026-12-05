"""Lấy ảnh Wikimedia Commons cho thẻ từ vựng (chỉ giữ ảnh CC0 / Public domain / CC BY / CC BY-SA).
Không cần khoá. Wikimedia giới hạn tốc độ theo IP (IP chung của máy cloud hay bị 429) → script tự chờ rồi thử lại.
Chạy từ gốc repo:  PER=3 python3 tools/cards/wikimedia.py "bunsen burner" "whiteboard=whiteboard classroom"
→ tools/cards/work/raw/<từ>_w<n>.jpg + work/meta_wiki.json. Sau đó cut.py (xoá nền) rồi chọn như pixabay.py."""
import json, os, re, sys, time, urllib.parse, urllib.request, urllib.error
W = "tools/cards/work"; os.makedirs(W + "/raw", exist_ok=True)
mp = W + "/meta_wiki.json"; meta = json.load(open(mp)) if os.path.exists(mp) else {}
UA = {"User-Agent": "EnglishVerseCardBot/1.0 (educational vocabulary cards)"}
PER = int(os.environ.get("PER", 3)); OK = ("cc0", "public domain", "pd", "cc by", "cc-by")
stat = {"ok": 0, "429": 0, "t0": time.time()}
def get(url, tries=8):
    wait = 5
    for _ in range(tries):
        try:
            r = urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=20).read(); stat["ok"] += 1; return r
        except urllib.error.HTTPError as e:
            if e.code != 429: raise
            stat["429"] += 1; time.sleep(wait); wait = min(wait * 2, 60)
        except Exception: time.sleep(wait); wait = min(wait * 2, 60)
    return None
for a in sys.argv[1:]:
    w, _, kw = a.partition("="); kw = kw or w; k = w.replace(" ", "_")
    if any(x.startswith(k + "_w") for x in meta) or (k + "_none") in meta: continue
    q = urllib.parse.urlencode({"action": "query", "generator": "search", "gsrsearch": kw + " filetype:bitmap", "gsrnamespace": 6, "gsrlimit": 12,
        "prop": "imageinfo", "iiprop": "url|extmetadata", "iiurlwidth": 500, "format": "json"})
    d = get("https://commons.wikimedia.org/w/api.php?" + q)
    pages = sorted((json.loads(d).get("query", {}).get("pages", {}) if d else {}).values(), key=lambda p: p.get("index", 99))
    n = 0
    for p in pages:
        ii = (p.get("imageinfo") or [{}])[0]; em = ii.get("extmetadata", {})
        lic = (em.get("LicenseShortName", {}).get("value") or "").strip()
        if not lic.lower().startswith(OK) or "nc" in lic.lower().split() or not ii.get("thumburl"): continue
        img = get(ii["thumburl"].replace("//thumb.wikimedia.org/", "//upload.wikimedia.org/").split("?")[0], tries=3)  # ảnh lỗi 429 mãi → bỏ, sang ảnh khác; máy chủ thumb.* bị chặn ở môi trường này
        if not img: continue
        fn = f"{k}_w{n}.jpg"; open(f"{W}/raw/{fn}", "wb").write(img)
        artist = re.sub("<[^>]+>", "", em.get("Artist", {}).get("value") or "").strip()[:120]
        meta[fn] = {"word": w, "source": "Wikimedia Commons", "license": lic, "author": artist, "page": (ii.get("descriptionurl") or "").split("?")[0]}
        n += 1
        if n >= PER: break
    if not n: meta[k + "_none"] = {}
    json.dump(meta, open(mp, "w"), ensure_ascii=False, indent=1)
    m = (time.time() - stat["t0"]) / 60
    print(f"{w} {n} | {m:.1f} phút, {stat['ok']} lượt ok, {stat['429']} lần bị chặn", flush=True)
