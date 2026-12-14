# Chuyển ảnh thẻ (webp nền trong) của 14 mục phần A sang PNG nền trắng cho file Word. Chạy từ gốc repo: python3 tools/pilot/img.py
import os, re
from PIL import Image
src = open("docs/pilot/items.js", encoding="utf8").read()
words = re.findall(r'id: "[vc]:([a-z ]+)"', src)
os.makedirs("tools/pilot/img", exist_ok=True)
for w in words:
    f = "assets/cards/photos/" + w.replace(" ", "-") + ".webp"
    im = Image.open(f).convert("RGBA"); bg = Image.new("RGBA", im.size, (255, 255, 255, 255)); bg.alpha_composite(im)
    bg.convert("RGB").save("tools/pilot/img/" + w.replace(" ", "-") + ".png")
print(len(words), "ảnh")
