# Lấy ảnh động vật / cây từ iNaturalist (CC0 / CC BY / CC BY-SA). Sửa bảng T rồi chạy từ gốc repo: python3 tools/cards/inat.py
import json, time, urllib.request, urllib.parse, os, sys
UA = "EnglishVerseCardBot/1.0 (educational game; non-commercial)"
T = {"eel": "Muraenidae", "papaya": "Carica papaya", "seahorse": "Hippocampus", "parrotfish": "Scaridae", "sea urchin": "Echinoidea", "lychee": "Litchi chinensis", "manta ray": "Mobula birostris"}
get = lambda u: urllib.request.urlopen(urllib.request.Request(u, headers={"User-Agent": UA}), timeout=30).read()
import os; os.makedirs("tools/cards/work/raw", exist_ok=True); meta = json.load(open("tools/cards/work/meta_inat.json")) if os.path.exists("tools/cards/work/meta_inat.json") else {}
for w, q in T.items():
    tid = json.loads(get("https://api.inaturalist.org/v1/taxa?" + urllib.parse.urlencode({"q": q, "per_page": 1})))["results"][0]["id"]; time.sleep(1.2)
    d = json.loads(get("https://api.inaturalist.org/v1/observations?" + urllib.parse.urlencode({"taxon_id": tid, "photo_license": "cc0,cc-by,cc-by-sa", "quality_grade": "research", "per_page": 8, "order_by": "votes"})))
    n = 0
    for o in d["results"]:
        ph = o["photos"][0]
        if ph.get("license_code") not in ("cc0", "cc-by", "cc-by-sa"): continue
        fn = f"{w.replace(' ', '_')}_o{n}.jpg"; open("tools/cards/work/raw/" + fn, "wb").write(get(ph["url"].replace("square", "medium")))
        meta[fn] = {"word": w, "source": "iNaturalist", "license": ph["license_code"], "artist": ph.get("attribution"), "page": f"https://www.inaturalist.org/photos/{ph['id']}"}
        n += 1; time.sleep(1)
        if n >= 4: break
    print(w, n, flush=True); time.sleep(1)
json.dump(meta, open("tools/cards/work/meta_inat.json", "w"), ensure_ascii=False, indent=1)
