# Ảnh concept (sổ tay) → mô hình 3D tĩnh Tripo (image_to_model P1, 50 credit, chưa gắn xương). Chạy LẦN LƯỢT (Tripo chặn >5 việc cùng lúc).
# Cách dùng: python3 tools/tripo/image_to_model.py <concept.webp> <ra.glb>  → rồi nén: python3 tools/tripo/shrink_glb.py <ra.glb> assets/.../<mã>.glb 1024 82
import sys, json, time, io, requests
from PIL import Image, ImageDraw
H = {"Authorization": "Bearer proxy-injected"}; API = "https://api.tripo3d.ai/v2/openapi"
src, out = sys.argv[1], sys.argv[2]; ver = sys.argv[3] if len(sys.argv) > 3 else "P1-20260311"
im = Image.open(src).convert("RGB"); w, h = im.size
bg = im.getpixel((20, 20))
ImageDraw.Draw(im).rectangle([w - 140, h - 150, w, h], fill=bg)   # xoá dấu ✦ góc phải dưới
S = max(w, h); sq = Image.new("RGB", (S, S), bg); sq.paste(im, ((S - w) // 2, (S - h) // 2)); sq = sq.resize((1024, 1024))
buf = io.BytesIO(); sq.save(buf, "PNG"); buf.seek(0); sq.save(out + ".in.png")
bal = lambda: requests.get(API + "/user/balance", headers=H).json()["data"]["balance"]
b0 = bal()
up = requests.post(API + "/upload", headers=H, files={"file": ("a.png", buf, "image/png")}).json()
tok = up["data"]["image_token"]
body = {"type": "image_to_model", "model_version": ver, "file": {"type": "png", "file_token": tok}, "texture": True, "pbr": False}
r = requests.post(API + "/task", headers=H, json=body).json(); print(r, flush=True)
tid = r["data"]["task_id"]
while True:
    time.sleep(8); t = requests.get(API + "/task/" + tid, headers=H).json()["data"]
    if t["status"] in ("success", "failed", "cancelled", "banned", "expired"): break
print(t["status"], json.dumps(t.get("output", {}))[:300])
url = t["output"].get("pbr_model") or t["output"].get("model")
open(out, "wb").write(requests.get(url).content)
print("cost", b0 - bal(), "task", tid)
