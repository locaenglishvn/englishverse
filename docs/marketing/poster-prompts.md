# EnglishVerse – Prompt poster quảng bá (bản 1, 18/12/2026)

**Khổ:** 4:5 dọc (1080 × 1350), dùng cho Facebook / Instagram / Zalo.
**Công cụ:** Gemini (hoặc AI vẽ khác). Dán nguyên khối **STYLE** + **TAIL** vào cuối mỗi prompt.
**Ảnh mẫu đính kèm** (để nhân vật giống game): lấy trong `assets/concept/` (đường dẫn ghi ở từng mẫu).
**Chữ:** AI hay viết sai chữ → prompt luôn **chừa khoảng trống** cho chữ; tên game + khẩu hiệu chèn sau bằng Canva.

> **"Key art" là gì?** Là bức tranh chủ đạo của một game, vẽ đẹp và hoành tráng hơn hình trong game, dùng cho poster, bìa, trang tải game. Nhân vật và thế giới vẫn đúng như game để người chơi nhận ra.

---

## Khối dùng chung

**STYLE** (dán cuối mỗi prompt):
```
Art style: premium stylized 3D game key art, like a AAA animated movie poster. Characters are cute but heroic stylized 3D game characters (about 3.9 heads tall, slightly large heads, smooth clean materials), matching the attached reference images exactly (same faces, hair, outfits, colours). Cinematic lighting, strong rim light, volumetric light rays, rich depth, sharp focus on the main characters, painterly soft background. Kid-friendly, hopeful, epic, no blood, no gore, weapons are rounded and cartoony, not sharp.
```
**TAIL** (dán sau STYLE):
```
Vertical 4:5 poster composition. Leave clean empty space at the top 20% for the game title and at the bottom 12% for a slogan (keep these areas simple sky or soft gradient, no important details there). NO text, NO letters, NO logo, NO watermark anywhere in the image.
```
Riêng mẫu có chữ cái phát sáng (Word Spirits): AI có thể vẽ chữ cái lẻ, chấp nhận được; nếu ra chữ lộn xộn, thêm `glowing abstract letter-shaped light particles, not readable words`.

**Nhân vật & ảnh mẫu thường dùng**
| Nhân vật | Mô tả ngắn (đã có trong prompt) | Ảnh đính kèm |
|---|---|---|
| Voice Guard nam / nữ (người chơi) | teal Voice Guard uniform, white shirt, navy trousers | [voice-guard-v2-m](https://raw.githubusercontent.com/locaenglishvn/englishverse/main/assets/concept/characters/voice-guard-v2-m.webp), [voice-guard-v2-f](https://raw.githubusercontent.com/locaenglishvn/englishverse/main/assets/concept/characters/voice-guard-v2-f.webp) |
| Commander Vy | young Vietnamese woman, short teal cape with gold trim, gold winged headset, high black ponytail | [commander](https://raw.githubusercontent.com/locaenglishvn/englishverse/main/assets/concept/npcs/commander.webp) |
| The Oracle Lady | white robe glowing gold, sheer veil over lower face, glowing tuning-fork bell | [oracle](https://raw.githubusercontent.com/locaenglishvn/englishverse/main/assets/concept/npcs/oracle.webp) |
| Vocara | faceless being of golden-white light, crystal larynx at the throat, wings of sound-wave rings | [vocara](https://raw.githubusercontent.com/locaenglishvn/englishverse/main/assets/concept/vocara.webp) |
| Silentium | ash-grey cloak, body of static void, mouthless stone mask, finger on lips "shh", crown of flattened sound waves | [silentium](https://raw.githubusercontent.com/locaenglishvn/englishverse/main/assets/concept/silentium.webp) |
| 4 tướng The Mute | Distortia, Oblivia, Vorax, Tremora | [distortia](https://raw.githubusercontent.com/locaenglishvn/englishverse/main/assets/concept/distortia.webp), [vorax](https://raw.githubusercontent.com/locaenglishvn/englishverse/main/assets/concept/vorax.webp), [tremora](https://raw.githubusercontent.com/locaenglishvn/englishverse/main/assets/concept/tremora.webp) |
| Thần ngôn ngữ | Thoth, Odin, Hermes, Nabu, Ogma, Itzamna, Thương Hiệt | xem mục "Kho ảnh mẫu" bên dưới |
| Quái Việt | Bù Nhìn, Trâu Bùn, Tò He, Rối Nước, Ốc Mượn Hồn… | xem mục "Kho ảnh mẫu" bên dưới |

Gemini nhận khoảng 3–5 ảnh một lần → mỗi mẫu chỉ đính kèm những ảnh quan trọng nhất (ghi ở từng mẫu).

## Kho ảnh mẫu (bấm để xem / tải về rồi đính kèm vào Gemini)
Bấm link → ảnh mở thẳng trên trình duyệt → bấm giữ (điện thoại) hoặc chuột phải → Lưu ảnh, rồi đính kèm vào Gemini.

**Nhân vật:** [voice-guard-v2-m](https://raw.githubusercontent.com/locaenglishvn/englishverse/main/assets/concept/characters/voice-guard-v2-m.webp) · [voice-guard-v2-f](https://raw.githubusercontent.com/locaenglishvn/englishverse/main/assets/concept/characters/voice-guard-v2-f.webp) · [commander](https://raw.githubusercontent.com/locaenglishvn/englishverse/main/assets/concept/npcs/commander.webp) · [oracle](https://raw.githubusercontent.com/locaenglishvn/englishverse/main/assets/concept/npcs/oracle.webp) · [huy](https://raw.githubusercontent.com/locaenglishvn/englishverse/main/assets/concept/npcs/huy.webp) · [collector](https://raw.githubusercontent.com/locaenglishvn/englishverse/main/assets/concept/npcs/collector.webp)

**Thần & The Mute:** [vocara](https://raw.githubusercontent.com/locaenglishvn/englishverse/main/assets/concept/vocara.webp) · [silentium](https://raw.githubusercontent.com/locaenglishvn/englishverse/main/assets/concept/silentium.webp) · [distortia](https://raw.githubusercontent.com/locaenglishvn/englishverse/main/assets/concept/distortia.webp) · [vorax](https://raw.githubusercontent.com/locaenglishvn/englishverse/main/assets/concept/vorax.webp) · [tremora](https://raw.githubusercontent.com/locaenglishvn/englishverse/main/assets/concept/tremora.webp) · [thoth](https://raw.githubusercontent.com/locaenglishvn/englishverse/main/assets/concept/thoth.webp) · [odin](https://raw.githubusercontent.com/locaenglishvn/englishverse/main/assets/concept/odin.webp) · [hermes](https://raw.githubusercontent.com/locaenglishvn/englishverse/main/assets/concept/hermes.webp) · [nabu](https://raw.githubusercontent.com/locaenglishvn/englishverse/main/assets/concept/nabu.webp) · [ogma](https://raw.githubusercontent.com/locaenglishvn/englishverse/main/assets/concept/ogma.webp) · [itzamna](https://raw.githubusercontent.com/locaenglishvn/englishverse/main/assets/concept/itzamna.webp) · [thuong-hiet](https://raw.githubusercontent.com/locaenglishvn/englishverse/main/assets/concept/thuong-hiet.webp) · [kotodama](https://raw.githubusercontent.com/locaenglishvn/englishverse/main/assets/concept/kotodama.webp)

**Quái Việt:** [bu-nhin](https://raw.githubusercontent.com/locaenglishvn/englishverse/main/assets/concept/bu-nhin.webp) · [mud-buffalo](https://raw.githubusercontent.com/locaenglishvn/englishverse/main/assets/concept/mud-buffalo.webp) · [to-he](https://raw.githubusercontent.com/locaenglishvn/englishverse/main/assets/concept/to-he.webp) · [roi-nuoc](https://raw.githubusercontent.com/locaenglishvn/englishverse/main/assets/concept/roi-nuoc.webp) · [hermit-crab](https://raw.githubusercontent.com/locaenglishvn/englishverse/main/assets/concept/hermit-crab.webp) · [tacke-gecko](https://raw.githubusercontent.com/locaenglishvn/englishverse/main/assets/concept/tacke-gecko.webp) · [rooster-shrimp](https://raw.githubusercontent.com/locaenglishvn/englishverse/main/assets/concept/rooster-shrimp.webp) · [elephant-mouse](https://raw.githubusercontent.com/locaenglishvn/englishverse/main/assets/concept/elephant-mouse.webp) · [swan-toad](https://raw.githubusercontent.com/locaenglishvn/englishverse/main/assets/concept/swan-toad.webp) · [well-frog](https://raw.githubusercontent.com/locaenglishvn/englishverse/main/assets/concept/well-frog.webp) · [tempted-cat](https://raw.githubusercontent.com/locaenglishvn/englishverse/main/assets/concept/tempted-cat.webp) · [lucky-dog](https://raw.githubusercontent.com/locaenglishvn/englishverse/main/assets/concept/lucky-dog.webp) · [market-mouse](https://raw.githubusercontent.com/locaenglishvn/englishverse/main/assets/concept/market-mouse.webp) · [mudskipper](https://raw.githubusercontent.com/locaenglishvn/englishverse/main/assets/concept/mudskipper.webp) · [puffer-pop](https://raw.githubusercontent.com/locaenglishvn/englishverse/main/assets/concept/puffer-pop.webp) · [rain-dragonfly](https://raw.githubusercontent.com/locaenglishvn/englishverse/main/assets/concept/rain-dragonfly.webp) · [carp-dragon](https://raw.githubusercontent.com/locaenglishvn/englishverse/main/assets/concept/carp-dragon.webp) · [ong-ba-bi](https://raw.githubusercontent.com/locaenglishvn/englishverse/main/assets/concept/ong-ba-bi.webp) · [nine-tailed-fox](https://raw.githubusercontent.com/locaenglishvn/englishverse/main/assets/concept/nine-tailed-fox.webp)

---

## A. THÀNH PHỐ CUỐI CÙNG – "The Last Echo City" (hướng 2)

### A1 – Vòm Thần giữa thế giới im lặng
Đính kèm: [voice-guard-v2-m](https://raw.githubusercontent.com/locaenglishvn/englishverse/main/assets/concept/characters/voice-guard-v2-m.webp) · [voice-guard-v2-f](https://raw.githubusercontent.com/locaenglishvn/englishverse/main/assets/concept/characters/voice-guard-v2-f.webp) · [commander](https://raw.githubusercontent.com/locaenglishvn/englishverse/main/assets/concept/npcs/commander.webp)
```
Epic wide view at golden sunset from a high hill. In the valley below lies Verse City, a bright colourful Southeast Asian city with French-colonial yellow buildings, a town hall with a clock tower, a big plaza and tropical trees, protected by an enormous transparent golden dome made of shimmering sound-wave rings (the Resonance Dome). In the centre of the city rises the Babel Tower: the unfinished top of an ancient stone tower, glowing gold, sending pulses of light up into the dome. Outside the dome the whole world is grey, colourless and silent: skyscrapers covered in purple fog, frozen cars, no lights. In the foreground on a rocky ledge stand three heroes seen from behind and slightly from the side, looking at the city: Commander Vy in the middle (short teal cape with gold trim, gold winged headset, high black ponytail), a boy and a girl Voice Guard in teal uniforms on each side, holding rounded cartoon weapons. Strong contrast between warm golden city and cold grey world.
```
Chữ gợi ý (Canva): **ENGLISHVERSE** · *The last city that still speaks.* / *Thành phố cuối cùng còn tiếng nói.*

### A2 – Bóng Silentium trùm lên vòm
Đính kèm: [silentium](https://raw.githubusercontent.com/locaenglishvn/englishverse/main/assets/concept/silentium.webp) · [voice-guard-v2-f](https://raw.githubusercontent.com/locaenglishvn/englishverse/main/assets/concept/characters/voice-guard-v2-f.webp) · [voice-guard-v2-m](https://raw.githubusercontent.com/locaenglishvn/englishverse/main/assets/concept/characters/voice-guard-v2-m.webp)
```
Night scene. A glowing golden dome protects a small bright city full of lights. Above it, the sky is filled by a gigantic shadowy figure, Silentium: ash-grey hooded cloak, body made of black static noise, a smooth stone mask with no mouth, one long finger pressed to where its lips would be ("shh"), a crown of flattened, broken sound waves. Purple fog and silence pour from its cloak and press down on the dome, making cracks of grey light. On top of the city wall, a boy and a girl Voice Guard (teal uniforms) stand back to back, shouting upward; from their mouths burst bright golden sound-wave beams that push the fog back. Small glowing letter-shaped light particles swirl in the beams. Dramatic low angle looking up, huge scale difference.
```
Chữ gợi ý: **ENGLISHVERSE** · *Speak up. The world is listening.*

### A3 – Ranh giới vòm (nửa sáng nửa xám)
Đính kèm: [voice-guard-v2-m](https://raw.githubusercontent.com/locaenglishvn/englishverse/main/assets/concept/characters/voice-guard-v2-m.webp) · [mud-buffalo](https://raw.githubusercontent.com/locaenglishvn/englishverse/main/assets/concept/mud-buffalo.webp) · [bu-nhin](https://raw.githubusercontent.com/locaenglishvn/englishverse/main/assets/concept/bu-nhin.webp)
```
Ground-level view exactly at the edge of the golden Resonance Dome. The dome wall cuts vertically through the picture. Left side, inside the dome: green tropical park, colourful flowers, people chatting and laughing, warm sunlight. Right side, outside: grey silent wasteland with withered rice fields, purple mist, and cute but spooky Vietnamese folklore monsters lurking (a horned beetle-buffalo made of mud, a straw-hat scarecrow with spider legs). A boy Voice Guard in a teal uniform steps through the dome wall from inside to outside, one foot in colour, one foot in grey, raising a rounded cartoon megaphone-shaped weapon glowing gold, ready to speak. Brave, adventurous mood.
```
Chữ gợi ý: **ENGLISHVERSE** · *Step out. Speak out.*

---

## B. TRƯỚC & SAU – "Find your Voice" (hướng 5, cho người chơi lý trí, phụ huynh, giáo viên)

### B1 – Chia đôi khung hình
Đính kèm: [voice-guard-v2-f](https://raw.githubusercontent.com/locaenglishvn/englishverse/main/assets/concept/characters/voice-guard-v2-f.webp) · [tremora](https://raw.githubusercontent.com/locaenglishvn/englishverse/main/assets/concept/tremora.webp)
```
Split composition, diagonal divide. Left half (cold, grey-blue, desaturated): a Vietnamese school girl around 12 sits at a classroom desk, shoulders down, hand covering her mouth, too afraid to speak; behind her looms a tall trembling shadow figure with long shaky limbs holding a theatre spotlight pointed at her (Tremora, the fear of making mistakes). Grey fog fills the room. Right half (warm, golden, vibrant): the SAME girl, now wearing a teal Voice Guard uniform, standing tall and smiling, speaking confidently with one hand forward; golden sound waves and sparkling letter-shaped lights burst from her voice and chase the shadow away. Clear emotional contrast: fear vs confidence.
```
Chữ gợi ý: *Sai cũng được. Nói ra mới là sức mạnh.* · **ENGLISHVERSE** – *Learn English by speaking.*

### B2 – Tấm gương
Đính kèm: [voice-guard-v2-m](https://raw.githubusercontent.com/locaenglishvn/englishverse/main/assets/concept/characters/voice-guard-v2-m.webp)
```
A Vietnamese boy around 13 in a plain school uniform looks into a tall standing mirror in a quiet bedroom at night, holding a phone. In the reflection he is a heroic Voice Guard in a teal uniform with a glowing golden headset of sound waves, standing in a bright fantasy city full of floating glowing letters, a friendly giant monster made of rice straw behind him being defeated into sparkles. The real room is dim and blue, the reflection is warm, golden and full of energy. Hopeful, inspiring mood, focus on the reflection.
```
Chữ gợi ý: *Mỗi câu tiếng Anh bạn nói là một chiêu thức.* · **ENGLISHVERSE**

---

## C. HAI PHE – "Voice vs Silence"

> **Lưu ý cốt truyện:** thần (Chiều 3) và The Mute (Chiều 1) **không bao giờ đánh nhau trực tiếp**, chỉ con người ở giữa (Chiều 2) mới chiến đấu. Nên poster để 2 phe ở 2 nửa bầu trời, đối mặt nhau, còn **con người đứng giữa** – đúng truyện và cũng ý nghĩa hơn.

### C1 – Hai nửa bầu trời
Đính kèm: [vocara](https://raw.githubusercontent.com/locaenglishvn/englishverse/main/assets/concept/vocara.webp) · [silentium](https://raw.githubusercontent.com/locaenglishvn/englishverse/main/assets/concept/silentium.webp) · [voice-guard-v2-m](https://raw.githubusercontent.com/locaenglishvn/englishverse/main/assets/concept/characters/voice-guard-v2-m.webp) · [voice-guard-v2-f](https://raw.githubusercontent.com/locaenglishvn/englishverse/main/assets/concept/characters/voice-guard-v2-f.webp)
```
Vertical poster split horizontally into two skies that face each other, separated by a thin glowing horizon. Upper-left half: Vocara, a huge faceless being of golden-white light, genderless, with a glowing crystal larynx at the throat and wings made of concentric golden sound-wave rings, surrounded by soft golden clouds. Lower-right half: Silentium, a huge figure in an ash-grey cloak, body of black static noise, a mouthless stone mask, finger on its lips "shh", crown of flattened sound waves, surrounded by purple fog and cracked silent shapes. The two giants do NOT touch; they stare at each other across the horizon. Exactly in the middle, small but brightly lit, a boy and a girl Voice Guard in teal uniforms stand on a floating piece of city street, back to back, rounded cartoon weapons raised: golden light from above flows into them, purple fog from below reaches for them. Symmetrical, iconic, epic.
```
Chữ gợi ý: **ENGLISHVERSE** · *Gods can't fight. Monsters can't speak. Only you can.*

### C2 – Hai đội hình
Đính kèm: [odin](https://raw.githubusercontent.com/locaenglishvn/englishverse/main/assets/concept/odin.webp) · [thoth](https://raw.githubusercontent.com/locaenglishvn/englishverse/main/assets/concept/thoth.webp) · [vorax](https://raw.githubusercontent.com/locaenglishvn/englishverse/main/assets/concept/vorax.webp) · [distortia](https://raw.githubusercontent.com/locaenglishvn/englishverse/main/assets/concept/distortia.webp)
```
Two armies face each other on opposite sides of a glowing city at dusk, like a movie poster for a great battle. Left side, glowing gold: ghostly translucent giant figures of the gods of language standing in the clouds (Odin with a spear and one eye, Thoth with an ibis head holding a reed pen, Hermes with a winged helmet and staff, Thuong Hiet with four eyes holding a brush), and below them the Voice Guard: Commander Vy with teal cape and gold winged headset leading young heroes in teal uniforms. Right side, purple and grey: the four generals of the Mute (Distortia with a broken-mirror double face holding a twisted tuning fork, Oblivia in white paper robes with a smooth blank face holding a giant eraser, Vorax an elegant figure in a red mask holding a jar that sucks in letters, Tremora a tall trembling shadow with a spotlight), and below them a crowd of cute but spooky Vietnamese folklore monsters. Between the two sides a bright river of golden sound waves. Epic, balanced, colourful, kid-friendly.
```
Chữ gợi ý: **ENGLISHVERSE** · *Choose your side? No. Raise your voice.*

### C3 – Một chọi một (người chơi vs Silentium)
Đính kèm: [silentium](https://raw.githubusercontent.com/locaenglishvn/englishverse/main/assets/concept/silentium.webp) · [voice-guard-v2-f](https://raw.githubusercontent.com/locaenglishvn/englishverse/main/assets/concept/characters/voice-guard-v2-f.webp)
```
Low camera, close and intense. A young girl Voice Guard in a teal uniform, wind in her hair, shouts forward with all her strength; a powerful golden sound-wave beam full of sparkling light particles shoots from her toward the viewer's right. On the right, filling half of the frame, the mouthless stone mask of Silentium, cracked by the beam, purple static noise breaking apart into flying golden letter-shaped sparks (freed Word Spirits). Strong motion, speed lines made of light, dramatic warm vs cold lighting.
```
Chữ gợi ý: **ENGLISHVERSE** · *Your voice is your weapon.*

---

## D. HỘI ĐỒNG CÁC VỊ THẦN – "The Council of Langua"

### D1 – Bàn tròn trên mây
Đính kèm: [thoth](https://raw.githubusercontent.com/locaenglishvn/englishverse/main/assets/concept/thoth.webp) · [odin](https://raw.githubusercontent.com/locaenglishvn/englishverse/main/assets/concept/odin.webp) · [hermes](https://raw.githubusercontent.com/locaenglishvn/englishverse/main/assets/concept/hermes.webp) · [thuong-hiet](https://raw.githubusercontent.com/locaenglishvn/englishverse/main/assets/concept/thuong-hiet.webp) · [vocara](https://raw.githubusercontent.com/locaenglishvn/englishverse/main/assets/concept/vocara.webp)
```
A majestic round stone table floating among golden clouds in the realm of the gods (The Langua). Around it sit the gods of language, respectful and accurate to their mythology, glowing softly gold: Thoth (ibis head, holding a reed pen and scroll), Odin (one eye, long beard, spear, two ravens), Hermes (winged helmet and sandals, caduceus staff), Nabu (Mesopotamian god with a clay tablet and stylus), Ogma (Celtic god with stones carved in Ogham lines), Itzamna (Maya elder god with a glyph book), Thuong Hiet (Chinese sage with four eyes and a brush). In the centre of the table floats a glowing hologram of the Earth, almost all grey, with one tiny bright golden dome in Southeast Asia. Above the table, faceless and made of pure light, Vocara spreads wings of sound-wave rings. The gods lean forward, looking at the tiny golden spot with hope. Calm, sacred, wonder.
```
Chữ gợi ý: **ENGLISHVERSE** · *Every language matters. One voice can save them all.*

### D2 – Các thần trao sức mạnh
Đính kèm: [oracle](https://raw.githubusercontent.com/locaenglishvn/englishverse/main/assets/concept/npcs/oracle.webp) · [odin](https://raw.githubusercontent.com/locaenglishvn/englishverse/main/assets/concept/odin.webp) · [thoth](https://raw.githubusercontent.com/locaenglishvn/englishverse/main/assets/concept/thoth.webp) · [voice-guard-v2-m](https://raw.githubusercontent.com/locaenglishvn/englishverse/main/assets/concept/characters/voice-guard-v2-m.webp)
```
Inside the top of the glowing Babel Tower at night. The Oracle Lady (white robe glowing gold, sheer veil over the lower face, long silver hair, holding a glowing tuning-fork bell) stands in the centre ringing the bell. Around her, huge translucent golden holograms of the gods of language (Odin, Thoth, Hermes, Thuong Hiet) appear in a circle and each sends a ribbon of golden light down to a kneeling boy Voice Guard in a teal uniform. The light ribbons carry ancient symbols (runes, hieroglyphs, cuneiform, brush strokes) that turn into English sound waves as they reach him. Sacred, magical, warm gold and deep blue.
```
Chữ gợi ý: **ENGLISHVERSE** · *Blessed by the gods of every language.*

### D3 – Thần nhìn xuống thành phố
Đính kèm: [vocara](https://raw.githubusercontent.com/locaenglishvn/englishverse/main/assets/concept/vocara.webp) · [commander](https://raw.githubusercontent.com/locaenglishvn/englishverse/main/assets/concept/npcs/commander.webp)
```
Bird's-eye view from the clouds. In the foreground, the backs and shoulders of giant golden translucent gods (Odin's spear, Thoth's ibis head, Hermes' winged helmet) look down through a hole in the clouds. Far below, a tiny bright golden dome over a colourful city in a green Southeast Asian landscape with rice fields, rivers and bamboo, surrounded by a grey world. Inside the dome, tiny glowing dots of light rise up from the city like fireflies: the voices of the people. Sense of scale, hope and destiny.
```
Chữ gợi ý: **ENGLISHVERSE** · *The gods chose this land. Now it's your turn.*

---

## E. THÊM: ĐÁNH QUÁI VIỆT (hướng 1 + 4, hút người mê game)

### E1 – Hô to, quái vỡ tung
Đính kèm: [voice-guard-v2-m](https://raw.githubusercontent.com/locaenglishvn/englishverse/main/assets/concept/characters/voice-guard-v2-m.webp) · [bu-nhin](https://raw.githubusercontent.com/locaenglishvn/englishverse/main/assets/concept/bu-nhin.webp) · [mud-buffalo](https://raw.githubusercontent.com/locaenglishvn/englishverse/main/assets/concept/mud-buffalo.webp)
```
Action shot in a golden rice field at sunset. A boy Voice Guard in a teal uniform leaps forward, shouting; a big golden sound-wave blast bursts from his rounded cartoon megaphone weapon and hits a giant scarecrow monster with spider legs and a straw hat (Bu Nhin). The monster's belly cracks open and dozens of glowing letter-shaped spirits fly out into the sky like fireworks. Behind, a horned mud-buffalo beetle monster charges in. Dynamic, colourful, fun, like an action RPG cover.
```
Chữ gợi ý: **ENGLISHVERSE** · *Say it right. Hit it hard.*

### E2 – Diễu hành quái thành ngữ Việt
Đính kèm: [well-frog](https://raw.githubusercontent.com/locaenglishvn/englishverse/main/assets/concept/well-frog.webp) · [elephant-mouse](https://raw.githubusercontent.com/locaenglishvn/englishverse/main/assets/concept/elephant-mouse.webp) · [tempted-cat](https://raw.githubusercontent.com/locaenglishvn/englishverse/main/assets/concept/tempted-cat.webp) · [swan-toad](https://raw.githubusercontent.com/locaenglishvn/englishverse/main/assets/concept/swan-toad.webp)
```
A whimsical spooky parade of Vietnamese proverb monsters marching across a misty village road at dusk, lit by paper lanterns: a frog sitting inside a well on legs (the frog at the bottom of the well), an elephant head with a long mouse tail, a cat staring at a piece of fat hanging just in front of its mouth, a warty toad dreaming of a swan. In the foreground, a girl Voice Guard in a teal uniform and Commander Vy (teal cape, gold winged headset, black ponytail) block the road, ready to speak. Playful, mysterious, very Vietnamese, folklore picture-book feeling in 3D.
```
Chữ gợi ý: **ENGLISHVERSE** · *Học tiếng Anh, đánh thần quái Việt.*

---

## Mẹo khi vẽ
- Mỗi prompt chạy **2–4 lần**, chọn tấm đẹp nhất; nhân vật lệch thì đính lại đúng ảnh mẫu và thêm `match the attached reference exactly`.
- Gemini tự ra khổ vuông → thêm câu đầu `Generate a vertical 4:5 image.` hoặc cắt lại trong Canva.
- Còn dấu ✦ ở góc → che bằng chữ / logo khi chèn trong Canva.
- Chọn xong 2–3 tấm, mỗi tấm làm 1 bản có chữ tiếng Việt và 1 bản tiếng Anh.
