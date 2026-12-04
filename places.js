/* ===== DỮ LIỆU THÀNH PHỐ: vật phẩm, cửa hàng, địa điểm =====
   Sửa ở đây để đổi tên, giá, tác dụng – không cần đụng code game (index.html).
   Tên vật phẩm là tiếng Anh vì đó cũng là từ vựng người chơi sẽ học. */

/* VẬT PHẨM
   price  = giá (xu 🪙)
   energy = hồi bao nhiêu máu ❤️ khi dùng (đồ ăn)
   mana   = hồi bao nhiêu mana 💧 khi dùng (đồ uống)
   cure   = true: chữa trúng độc "Mute poison" ☠️
   protect = số giây miễn nhiễm độc sau khi dùng */
const ITEMS = {
  banhmi:     { name: "Banh mi",       icon: "🥖", price: 8,  energy: 30, desc: "A Vietnamese sandwich. +30 HP ❤️." },
  donut:      { name: "Donut",         icon: "🍩", price: 5,  energy: 15, desc: "Sweet and soft. +15 HP ❤️." },
  milk:       { name: "Milk",          icon: "🥛", price: 4,  energy: 10, desc: "A glass of fresh milk. +10 HP ❤️." },
  icedcoffee: { name: "Iced coffee",   icon: "🧋", price: 6,  energy: 20, desc: "Cold and strong. +20 HP ❤️." },
  syrup:      { name: "Throat syrup",  icon: "🧴", price: 12, cure: true, desc: "Cures Mute poison." },
  vaccine:    { name: "Voice vaccine", icon: "💉", price: 25, cure: true, protect: 300, desc: "Cures poison and protects you for 5 minutes." },
  apple:      { name: "Apple",         icon: "🍎", price: 3,  energy: 8,  desc: "A red, crunchy apple. +8 HP ❤️." },
  banana:     { name: "Banana",        icon: "🍌", price: 3,  energy: 8,  desc: "Yellow and sweet. +8 HP ❤️." },
  water:      { name: "Water",         icon: "💧", price: 2,  energy: 5,  desc: "A bottle of water. +5 HP ❤️." },
  riceball:   { name: "Rice ball",     icon: "🍙", price: 6,  energy: 20, desc: "Rice with a little salt. +20 HP ❤️." },
  pho:        { name: "Pho",           icon: "🍜", price: 15, energy: 50, desc: "Hot beef noodle soup. +50 HP ❤️." },
  springroll: { name: "Spring rolls",  icon: "🌯", price: 10, energy: 30, desc: "Fresh rolls with shrimp. +30 HP ❤️." },
  lemontea:   { name: "Lemon tea",     icon: "🍹", price: 5,  energy: 12, desc: "Cold lemon tea. +12 HP ❤️." },
  popcorn:    { name: "Popcorn",       icon: "🍿", price: 6,  energy: 15, desc: "Salty popcorn for the movie. +15 HP ❤️." },
  // 🥤 Đồ uống hồi mana (Shop 24h)
  lemon_tea:  { name: "Lemon juice",   icon: "🍋", price: 5,  mana: 30, desc: "Fresh and cool. +30 mana 💧." },
  coconut:    { name: "Coconut water", icon: "🥥", price: 8,  mana: 50, desc: "Fresh and cool. +50 mana 💧." },
  sugarcane:  { name: "Sugarcane juice", icon: "🧃", price: 12, mana: 80, desc: "Fresh and cool. +80 mana 💧." },
  // 💇 Dịch vụ cắt tóc (Saigon Barber): đổi khuôn mặt + kiểu tóc ngay, không vào túi
  "hair_m-classic":  { name: "Classic cut",  icon: "💇‍♂️", price: 12, hair: "m-classic",  desc: "The classic Voice Guard look (boys)." },
  "hair_m-undercut": { name: "Undercut",     icon: "💈", price: 12, hair: "m-undercut", desc: "Short sides, long top swept back (boys)." },
  "hair_m-spiky":    { name: "Spiky hero",   icon: "⚡", price: 12, hair: "m-spiky",    desc: "Spiky anime hero hair (boys)." },
  "hair_m-korean":   { name: "K-style",      icon: "🎤", price: 12, hair: "m-korean",   desc: "Soft Korean cut with bangs (boys)." },
  "hair_m-ponytail": { name: "Samurai tail", icon: "🗡️", price: 12, hair: "m-ponytail", desc: "Long hair in a small ponytail (boys)." },
  "hair_m-curly":    { name: "Curly",        icon: "🌀", price: 12, hair: "m-curly",    desc: "Short thick curly hair (boys)." },
  "hair_f-classic":  { name: "Classic long",  icon: "💇‍♀️", price: 12, hair: "f-classic",  desc: "The classic Voice Guard look (girls)." },
  "hair_f-ponytail": { name: "High ponytail", icon: "🎀", price: 12, hair: "f-ponytail", desc: "Sporty high ponytail (girls)." },
  "hair_f-braids":   { name: "Two braids",    icon: "🌾", price: 12, hair: "f-braids",   desc: "Two long braids (girls)." },
  "hair_f-bob":      { name: "Bob cut",       icon: "✂️", price: 12, hair: "f-bob",      desc: "Chin-length bob (girls)." },
  "hair_f-buns":     { name: "Space buns",    icon: "🍡", price: 12, hair: "f-buns",     desc: "Twin buns on top (girls)." },
  "hair_f-wavy":     { name: "Long waves",    icon: "🌊", price: 12, hair: "f-wavy",     desc: "Long wavy hair (girls)." },
  hair_dye:        { name: "Hair dye",     icon: "🎨", price: 8,  dye: true,          desc: "Change your hair color (next color each time)." },
  // 📜 Nhiệm vụ danh nhân (quests.js): mảnh tri thức, Trang Ghi Chép, quà – cất túi, trao đổi, bán được
  q_ltv_story:    { name: "Elephant story scroll", icon: "📜", price: 15, quest: "ltv", desc: "An old story: a visitor asked how to weigh an elephant. (Knowledge piece · Luong The Vinh)" },
  q_ltv_rope:     { name: "Water-line rope",       icon: "🪢", price: 15, quest: "ltv", desc: "A rope with knots to mark the water line on a boat. (Knowledge piece · Luong The Vinh)" },
  q_ltv_bell:     { name: "Bronze elephant bell",  icon: "🔔", price: 20, quest: "ltv", rarity: "uncommon", desc: "An elephant bell. Dropped by Mud Buffalo in Maple Highlands. (Knowledge piece · Luong The Vinh)" },
  q_ltv_note:     { name: "Note page: the boat test", icon: "📄", price: 30, quest: "ltv", rarity: "uncommon", desc: "Rice paper with a boat and a water line. Give it to Luong The Vinh." },
  g_ltv_boat:     { name: "Model boat",       icon: "⛵", price: 40, rarity: "uncommon", desc: "A gift from Luong The Vinh. A small wooden boat." },
  g_ltv_abacus:   { name: "Wooden abacus",    icon: "🧮", price: 40, rarity: "uncommon", desc: "A gift from Luong The Vinh. Count fast like a math master!" },
  g_ltv_elephant: { name: "★ Golden elephant", icon: "🐘", price: 150, rarity: "epic", desc: "A rare gift from Luong The Vinh. A tiny golden elephant." },
  // 🛋️ Nội thất (Home & Cozy): giao thẳng về nhà (🏠 My Home); decor = mô hình trong assets/furniture
  d_couch:   { name: "Sofa",          icon: "🛋️", price: 60, decor: "couch_pillows",            desc: "A soft sofa for your home." },
  d_chair:   { name: "Armchair",      icon: "💺", price: 35, decor: "armchair_pillows",         desc: "A cosy armchair." },
  d_lamp:    { name: "Floor lamp",    icon: "💡", price: 25, decor: "lamp_standing",            desc: "A tall lamp." },
  d_cactus:  { name: "Cactus",        icon: "🌵", price: 15, decor: "cactus_medium_A",          desc: "A plant that needs little water." },
  d_shelf:   { name: "Bookshelf",     icon: "📚", price: 70, decor: "shelf_B_large_decorated",  desc: "A big shelf full of books." },
  d_table:   { name: "Table",         icon: "🪑", price: 40, decor: "table_medium",             desc: "A wooden table." },
  d_cabinet: { name: "Cabinet",       icon: "🗄️", price: 45, decor: "cabinet_medium_decorated", desc: "A cabinet with nice things on top." },
  d_rug:     { name: "Round rug",     icon: "🟠", price: 20, decor: "rug_oval_A",               desc: "A round rug for the floor." },
  // 🛍️ Tiệm nhỏ Market District (02/12 đợt 5): Bookshop / Toy Store / Gift Shop – đồ sưu tầm, cất túi, không ăn được
  bk_story:   { name: "Story book",     icon: "📖", price: 12, desc: "A short story with big pictures. (Bookshop)" },
  bk_pencils: { name: "Color pencils",  icon: "🖍️", price: 8,  desc: "Twelve color pencils in a tin. (Bookshop)" },
  bk_diary:   { name: "Little diary",   icon: "📔", price: 15, desc: "A small diary with a lock. (Bookshop)" },
  bk_marker:  { name: "Bookmark",       icon: "🔖", price: 5,  desc: "A paper bookmark with a star. (Bookshop)" },
  ty_yoyo:    { name: "Yo-yo",          icon: "🪀", price: 8,  desc: "Up and down, up and down! (Toy Store)" },
  ty_puzzle:  { name: "Jigsaw puzzle",  icon: "🧩", price: 20, desc: "A fifty-piece puzzle of a farm. (Toy Store)" },
  ty_rabbit:  { name: "Stuffed rabbit", icon: "🐰", price: 25, desc: "A soft rabbit with long ears. (Toy Store)" },
  ty_bubble:  { name: "Bubble wand",    icon: "🫧", price: 5,  desc: "Blow big shiny bubbles. (Toy Store)" },
  ty_marbles: { name: "Marbles",        icon: "🔮", price: 6,  desc: "A bag of ten glass marbles. (Toy Store)" },
  gf_card:    { name: "Greeting card",  icon: "💌", price: 5,  desc: "A card for a special day. (Gift Shop)" },
  gf_ribbon:  { name: "Red ribbon",     icon: "🎀", price: 5,  desc: "A long red ribbon for a present. (Gift Shop)" },
  gf_crane:   { name: "Paper crane",    icon: "🕊️", price: 10, desc: "A folded crane for good luck. (Gift Shop)" },
  gf_box:     { name: "Gift box",       icon: "🎁", price: 12, desc: "A small box with a bow. (Gift Shop)" },
  gf_bouquet: { name: "Flower bouquet", icon: "💐", price: 18, desc: "Fresh flowers for a teacher or a friend. (Gift Shop)" }
};

/* TRANG PHỤC (mặc vào nhân vật, bán ở Clothes Shop)
   slot   = ô trang bị: hat (🧢 nón), armor (🛡️ áo giáp/áo), pants (👖 quần), shoes (👟 giày), gloves (🧤 găng tay), belt (🎗️ thắt lưng), cape (🧣 áo choàng)
   model  = lấy bộ phận từ nhân vật nào: Rogue, Knight, Mage, Barbarian (hat thì thêm part = tên mũ; hood = mũ trùm thay cả đầu)
   plain  = true: bản vải trơn (đen trắng) để nhuộm màu bằng tint; tint = màu nhuộm (0xRRGGBB)
   rarity = common | uncommon | rare | epic | legendary;  lv = cấp cần có để mặc
   stats  = voice (sát thương), ears (thêm giây trả lời), stamina (tốn ít năng lượng, hồi nhanh), resist (khó trúng độc), luck (thêm xu),
            hp (máu tối đa +), mana (mana tối đa +), hpRegen (hồi máu mỗi giây), mpRegen (% hồi mana nhanh hơn), speed (% chạy nhanh hơn)
   Legendary KHÔNG bán: chỉ nhận được bằng thành tích tiếng Anh (xem LEGENDS bên dưới). */
const RARITY = {
  common:    { name: "Common",    color: "#adb5bd" },
  uncommon:  { name: "Uncommon",  color: "#40c057" },
  rare:      { name: "Rare",      color: "#339af0" },
  epic:      { name: "Epic",      color: "#9775fa" },
  legendary: { name: "Legendary", color: "#fab005" }
};
Object.assign(ITEMS, {
  // 👕 Áo
  tee_basic:   { name: "Basic T-shirt",   icon: "👕", slot: "armor", model: "Rogue", plain: true, flat: true, sleeves: true, tint: 0xeceff4, rarity: "common", lv: 1, price: 10, stats: {}, desc: "A plain T-shirt. Everyone starts here." },
  tee_white:   { name: "White T-shirt",   icon: "👕", slot: "armor", model: "Rogue", plain: true, tint: 0xffffff, rarity: "common", lv: 1, price: 15, stats: {}, desc: "A simple white T-shirt." },
  tee_red:     { name: "Red T-shirt",     icon: "👕", slot: "armor", model: "Rogue", plain: true, tint: 0xff8787, rarity: "common", lv: 1, price: 20, stats: { stamina: 2 }, desc: "A bright red T-shirt." },
  tee_blue:    { name: "Blue T-shirt",    icon: "👕", slot: "armor", model: "Rogue", plain: true, tint: 0x74c0fc, rarity: "common", lv: 1, price: 20, stats: { ears: 1 }, desc: "A cool blue T-shirt." },
  tee_yellow:  { name: "Yellow T-shirt",  icon: "👕", slot: "armor", model: "Rogue", plain: true, tint: 0xffe066, rarity: "common", lv: 1, price: 25, stats: { luck: 2 }, desc: "A sunny yellow T-shirt." },
  jacket:      { name: "Explorer Jacket", icon: "🧥", slot: "armor", model: "Rogue", rarity: "uncommon", lv: 3, price: 90, stats: { stamina: 5, luck: 3 }, desc: "A jacket with many pockets." },
  vest:        { name: "Viking Vest",     icon: "🦺", slot: "armor", model: "Barbarian", rarity: "uncommon", lv: 3, price: 80, stats: { stamina: 8 }, desc: "Warm and strong." },
  robe:        { name: "Wizard Robe",     icon: "🥻", slot: "armor", model: "Mage", rarity: "rare", lv: 5, price: 280, stats: { voice: 10, ears: 2 }, desc: "Your words sound more powerful." },
  armor:       { name: "Knight Armor",    icon: "🛡️", slot: "armor", model: "Knight", rarity: "rare", lv: 5, price: 340, stats: { resist: 20 }, desc: "The Mute can’t poison you easily." },
  royal:       { name: "Royal Armor",     icon: "👑", slot: "armor", model: "Knight", tint: 0xd0b8ff, rarity: "epic", lv: 10, price: 900, stats: { voice: 15, resist: 25 }, desc: "Shiny purple armor for heroes." },
  // 👟 Quần + giày
  shorts_basic: { name: "Basic shorts",   icon: "🩳", slot: "pants", model: "Rogue", plain: true, flat: true, shorts: true, tint: 0x3a4a6b, rarity: "common", lv: 1, price: 10, stats: {}, desc: "Plain shorts. Bare legs, ready to run." },
  pants_plain: { name: "Grey Pants",      icon: "👖", slot: "pants", model: "Rogue", plain: true, tint: 0xb0bccb, rarity: "common", lv: 1, price: 15, stats: {}, desc: "Simple grey pants and shoes." },
  jeans:       { name: "Blue Jeans",      icon: "👖", slot: "pants", model: "Rogue", plain: true, tint: 0x74a9e8, rarity: "common", lv: 1, price: 20, stats: { stamina: 1 }, desc: "Everyone loves jeans." },
  boots_exp:   { name: "Explorer Boots",  icon: "🥾", slot: "shoes", model: "Rogue", rarity: "uncommon", lv: 3, price: 60, stats: { stamina: 4 }, desc: "Good for long walks." },
  boots_vik:   { name: "Viking Boots",    icon: "👢", slot: "shoes", model: "Barbarian", rarity: "uncommon", lv: 3, price: 70, stats: { stamina: 5, resist: 3 }, desc: "Fur boots for cold days." },
  boots_wiz:   { name: "Wizard Boots",    icon: "👞", slot: "shoes", model: "Mage", rarity: "rare", lv: 5, price: 220, stats: { ears: 2, luck: 3 }, desc: "Quiet boots. You hear better." },
  boots_kn:    { name: "Knight Boots",    icon: "🦿", slot: "shoes", model: "Knight", rarity: "rare", lv: 5, price: 250, stats: { resist: 10 }, desc: "Heavy metal boots." },
  // 🧢 Mũ
  straw_hat:   { name: "Straw Hat",       icon: "👒", slot: "hat", model: "Barbarian", part: "Barbarian_Hat", tint: 0xffe8a3, rarity: "common", lv: 1, price: 25, stats: { luck: 2 }, desc: "A sunny summer hat." },
  viking_hat:  { name: "Viking Hat",      icon: "🪖", slot: "hat", model: "Barbarian", part: "Barbarian_Hat", rarity: "uncommon", lv: 3, price: 80, stats: { resist: 5 }, desc: "A hat with horns!" },
  hood:        { name: "Ninja Hood",      icon: "🥷", slot: "hat", model: "Rogue_Hooded", hood: true, rarity: "uncommon", lv: 3, price: 70, stats: { luck: 5 }, desc: "Quiet like a ninja." },
  wizard_hat:  { name: "Wizard Hat",      icon: "🎩", slot: "hat", model: "Mage", part: "Mage_Hat", rarity: "rare", lv: 5, price: 260, stats: { voice: 5, ears: 2 }, desc: "A tall, magic hat." },
  helmet:      { name: "Knight Helmet",   icon: "⛑️", slot: "hat", model: "Knight", part: "Knight_Helmet", rarity: "rare", lv: 5, price: 300, stats: { resist: 15 }, desc: "Protects your head." },
  crown:       { name: "Crown of Voices", icon: "🏆", slot: "hat", model: "Knight", part: "Knight_Helmet", tint: 0xffd43b, rarity: "legendary", lv: 15, stats: { voice: 20, resist: 20, luck: 10 }, desc: "Only for true speakers. Not for sale!" },
  // 🎒 Phụ kiện (áo choàng)
  cape_exp:    { name: "Explorer Cape",   icon: "🧣", slot: "cape", model: "Rogue", rarity: "uncommon", lv: 3, price: 70, stats: { luck: 5 }, desc: "A short travel cape." },
  cape_vik:    { name: "Viking Cape",     icon: "🧣", slot: "cape", model: "Barbarian", rarity: "uncommon", lv: 3, price: 80, stats: { stamina: 5 }, desc: "A warm fur cape." },
  cape_wiz:    { name: "Wizard Cape",     icon: "🧣", slot: "cape", model: "Mage", rarity: "rare", lv: 5, price: 240, stats: { voice: 8 }, desc: "A long magic cape." },
  cape_kn:     { name: "Knight Cape",     icon: "🧣", slot: "cape", model: "Knight", rarity: "rare", lv: 5, price: 260, stats: { resist: 8 }, desc: "A red cape for brave knights." },
  cape_star:   { name: "Star Cape",       icon: "🌟", slot: "cape", model: "Mage", tint: 0xffe066, rarity: "epic", lv: 10, price: 850, stats: { voice: 12, luck: 12 }, desc: "It shines like the stars." },
  // 👟 Giày (không có model, chỉ có màu tint)
  shoes_run:    { name: "Running Shoes",   icon: "👟", slot: "shoes", tint: 0xa5d8ff, rarity: "common", lv: 1, price: 20, stats: { speed: 3 }, desc: "Light shoes for quick steps." },
  shoes_hike:   { name: "Hiking Shoes",    icon: "👟", slot: "shoes", tint: 0x8ce99a, rarity: "uncommon", lv: 3, price: 75, stats: { speed: 6 }, desc: "Strong shoes for long trails." },
  shoes_jet:    { name: "Jet Shoes",       icon: "👟", slot: "shoes", tint: 0x4dabf7, rarity: "rare", lv: 5, price: 250, stats: { speed: 10, hp: 10 }, desc: "Fast and comfy. Your heart is strong." },
  shoes_rocket: { name: "Rocket Shoes",    icon: "👟", slot: "shoes", tint: 0xffa94d, rarity: "epic", lv: 10, price: 900, stats: { speed: 15, hp: 20 }, desc: "Fly across the wild lands!" },
  // 🧤 Găng tay (không có model, chỉ có màu tint)
  gloves_cloth:   { name: "Cloth Gloves",    icon: "🧤", slot: "gloves", tint: 0xdee2e6, rarity: "common", lv: 1, price: 18, stats: { voice: 3 }, desc: "Soft gloves for little hands." },
  gloves_leather: { name: "Leather Gloves",  icon: "🧤", slot: "gloves", tint: 0x9c6b3c, rarity: "uncommon", lv: 3, price: 80, stats: { voice: 6 }, desc: "Strong gloves for brave speakers." },
  gloves_steel:   { name: "Steel Gloves",    icon: "🧤", slot: "gloves", tint: 0x868e96, rarity: "rare", lv: 5, price: 280, stats: { voice: 10 }, desc: "Shiny gloves. Your words hit hard." },
  gloves_power:   { name: "Power Gloves",    icon: "🧤", slot: "gloves", tint: 0x9775fa, rarity: "epic", lv: 10, price: 950, stats: { voice: 15, luck: 5 }, desc: "Glowing gloves full of luck." },
  // 🎗️ Thắt lưng (không có model, chỉ có màu tint)
  belt_cloth:   { name: "Cloth Belt",      icon: "🎗️", slot: "belt", tint: 0xe9ecef, rarity: "common", lv: 1, price: 22, stats: { mana: 5 }, desc: "A simple belt with a small pouch." },
  belt_leather: { name: "Leather Belt",    icon: "🎗️", slot: "belt", tint: 0x8d5a2b, rarity: "uncommon", lv: 3, price: 90, stats: { mana: 10, mpRegen: 10 }, desc: "Holds more mana and refills it faster." },
  belt_silver:  { name: "Silver Belt",     icon: "🎗️", slot: "belt", tint: 0xc0c0c0, rarity: "rare", lv: 5, price: 300, stats: { mana: 15, mpRegen: 20 }, desc: "A shiny belt full of magic." },
  belt_magic:   { name: "Magic Belt",      icon: "🎗️", slot: "belt", tint: 0x3bc9db, rarity: "epic", lv: 10, price: 1000, stats: { mana: 25, mpRegen: 30 }, desc: "Mana flows through it like a river." },
  // 🧢 Nón thêm (dùng lại mô hình nón có sẵn)
  ear_hat:  { name: "Big Ear Hat",   icon: "🧢", slot: "hat", model: "Barbarian", part: "Barbarian_Hat", tint: 0x74c0fc, rarity: "uncommon", lv: 3, price: 85, stats: { ears: 2 }, desc: "A cap with big listening ears." },
  ear_helm: { name: "Listening Helm", icon: "⛑️", slot: "hat", model: "Knight", part: "Knight_Helmet", tint: 0xffa94d, rarity: "rare", lv: 5, price: 300, stats: { ears: 3, resist: 10 }, desc: "A helmet that hears every word." },
  // 🧣 Áo choàng hồi máu (dùng lại mô hình áo choàng có sẵn, khác màu)
  cape_mend: { name: "Mending Cape",  icon: "🧣", slot: "cape", model: "Rogue", tint: 0x69db7c, rarity: "uncommon", lv: 3, price: 85, stats: { hpRegen: 0.2 }, desc: "A green cape that slowly heals you." },
  cape_aid:  { name: "Healer Cape",   icon: "🧣", slot: "cape", model: "Knight", tint: 0x51cf66, rarity: "rare", lv: 5, price: 320, stats: { hpRegen: 0.4, luck: 5 }, desc: "Warm healing cape for brave friends." },
  cape_life: { name: "Life Cape",     icon: "🧣", slot: "cape", model: "Mage", tint: 0xf783ac, rarity: "epic", lv: 10, price: 880, stats: { hpRegen: 0.7, hp: 20 }, desc: "Heals you as you walk and talk." }
});

/* ĐỒ HUYỀN THOẠI: chỉ nhận bằng thành tích tiếng Anh (không mua được)
   spirits = số Word Spirit đã giải thoát;  spoken = số câu TỰ NÓI qua micro được máy chấm đúng */
const LEGENDS = [
  { item: "crown", need: { spirits: 30, spoken: 300 }, title: "Voice of the City", desc: "Free 30 Word Spirits and speak 300 sentences by yourself." }
];

/* Quà cho người chơi mới: chỉ có áo thun trắng + quần xám. Muốn đẹp hơn thì đi mua! */
const STARTER = { coins: 20, items: { banhmi: 1 }, equip: { armor: "tee_basic", pants: "shorts_basic", hat: null, cape: null } };

/* ĐỊA ĐIỂM TRONG THÀNH PHỐ (nhà có mái, đi vào được)
   x, z   = vị trí giữa tòa nhà trên bản đồ;  w, d = rộng, sâu (mét)
   door   = cửa quay về hướng nào: "south" (xuống), "north" (lên), "east", "west"
   color/roof/awning = màu tường / mái / mái hiên
   keeper = người bán: tên, màu áo, câu chào, câu gợi ý cho người chơi nói (null = không có người bán)
   sells  = các món bán (id trong ITEMS ở trên). Để trống [] nếu chưa bán gì
   model  = mô hình 3D bên ngoài (building_A … building_H trong assets/city); scale = độ phóng to (mặc định 5)
   exterior = ngoại thất vẽ riêng (townhall, hospital, school, cafe, home – xem mục 8c trong index.html); khi có thì bỏ qua model */
const CITY = [
  { id: "bakery", name: "Banh Mi Bakery", type: "bakery", x: 56, z: -10, w: 10, d: 10, door: "south", exterior: "banhmi", layout: "bakeryshop", size: { w: 20, d: 48, h: 8 },
    color: 0xffe8cc, roof: 0xc0392b, awning: 0xe67e22, floor: 0xe9c99a, wall: 0xfff4e0,
    keeper: { name: "Anna – Baker", color: 0xf08c00, greet: "Good morning! Everything is fresh today. What would you like?", hint: "Can I have a banh mi, please?" },
    sells: ["banhmi", "donut", "milk"] },
  { id: "pharmacy", name: "Green Cross Pharmacy", type: "pharmacy", x: 68, z: -10, w: 10, d: 10, door: "south", exterior: "pharmacy", layout: "pharmacyshop", size: { w: 20, d: 48, h: 8 },
    color: 0xe6fcf5, roof: 0x2b8a3e, awning: 0x37b24d, floor: 0xdee2e6, wall: 0xf8f9fa,
    keeper: { name: "Sam – Pharmacist", color: 0x1c7ed6, greet: "Hello! How are you feeling today?", hint: "I have a sore throat. Can I have some throat syrup?" },
    sells: ["syrup", "vaccine"] },
  { id: "clothes", name: "Clothes Shop", type: "clothes", x: 80, z: -10, w: 10, d: 10, door: "south", exterior: "clothes", layout: "clothesshop", size: { w: 32, d: 36, h: 6 },
    color: 0xfff0f6, roof: 0x9c36b5, awning: 0xe64980, floor: 0xf1e3d3, wall: 0xfff5f9,
    keeper: { name: "Kim – Designer", color: 0xe64980, greet: "Hi! Welcome to the Clothes Shop. Do you like hats, T-shirts or capes?", hint: "Can I have the red T-shirt, please?" },
    sells: ["tee_red", "tee_blue", "tee_yellow", "straw_hat", "jacket", "vest", "boots_exp", "boots_vik", "viking_hat", "hood", "cape_exp", "cape_vik", "robe", "armor", "boots_wiz", "boots_kn", "wizard_hat", "helmet", "cape_wiz", "cape_kn", "royal", "cape_star", "shoes_run", "shoes_hike", "shoes_jet", "shoes_rocket", "gloves_cloth", "gloves_leather", "gloves_steel", "gloves_power", "belt_cloth", "belt_leather", "belt_silver", "belt_magic", "ear_hat", "ear_helm", "cape_mend", "cape_aid", "cape_life"] },
  { id: "townhall", name: "Town Hall", type: "townhall", x: 0, z: -44, w: 32, d: 13, door: "south", exterior: "townhall", layout: "cityhall", size: { w: 32, d: 40, h: 10 },
    color: 0xf1f3f5, roof: 0x495057, awning: 0x1c7ed6, floor: 0xc9a27e, wall: 0xf8f0e3,
    keeper: { name: "Mr. Lee – Mayor", color: 0x343a40, greet: "Welcome to Town Hall! The quest board will open soon.", hint: "I'd like to take a quest." },
    sells: [] },
  { id: "hospital", name: "City Hospital", type: "hospital", x: -62, z: -40, w: 20, d: 11, door: "east", exterior: "hospital", layout: "hospitalhall", size: { w: 30, d: 44, h: 6 },
    color: 0xffffff, roof: 0xc92a2a, awning: 0xfa5252, floor: 0xe7f5ff, wall: 0xffffff,
    keeper: { name: "Nurse Mai", color: 0x74c0fc, greet: "Hello! Doctor Pasteur is working in his lab. He will need your help soon.", hint: "I feel sick." },
    sells: [] },
  { id: "cafe", name: "Cafe Sua Da", type: "cafe", x: -32, z: 0, w: 19, d: 10, door: "east", exterior: "cafe", layout: "greenhouse", size: { w: 20, d: 48, h: 8 },
    color: 0xfff1e0, roof: 0xd62828, awning: 0xe8590c, floor: 0xe9d8b4, wall: 0xfff4e6,
    keeper: null,   // không có người bán: Mia (trong lessons.js) đứng sau quầy và nói chuyện với khách
    sells: [] },
  /* --- Các địa điểm mới (ngoại thất tạm dùng mô hình nhà phố, sẽ thay sau) ---
     layout = kiểu bày nội thất: shop | tables | shelves | desks | museum | cinema | salon | lab | home
     goods  = đồ trưng bày (emoji). NPC hội thoại của từng nơi nằm trong lessons.js (place: "id"). */
  // Hàng phía bắc (cửa nhìn ra North Avenue)
  { id: "school", name: "Verse School", type: "school", x: -82, z: -14, w: 24, d: 18, door: "south", exterior: "school", layout: "schoolhall", size: { w: 30, d: 36, h: 5 },
    color: 0xfff3bf, roof: 0x1971c2, awning: 0xfab005, floor: 0xd9b38c, wall: 0xfff9db, goods: ["📚", "✏️", "📐", "🌍", "🎒", "🧮"], keeper: null, sells: [] },
  { id: "museum", name: "City Museum", type: "museum", x: -35, z: 40, w: 26, d: 12, door: "east", exterior: "museum", layout: "museumhall", size: { w: 60, d: 72, h: 14 },
    color: 0xf1f3f5, roof: 0x5c5f66, awning: 0x868e96, floor: 0xe9ecef, wall: 0xf8f9fa, goods: ["🦖", "🏺", "🗿", "⚱️", "🦴", "👑"], keeper: null, sells: [] },
  { id: "library", name: "Verse Library", type: "library", x: 35, z: 40, w: 20, d: 12, door: "west", exterior: "library", layout: "oval", size: { w: 28, d: 40, h: 12 },
    color: 0xe7f5ff, roof: 0x364fc7, awning: 0x4c6ef5, floor: 0xc9a27e, wall: 0xf3f0ff, goods: ["📕", "📗", "📘", "📙", "📖", "📚"], keeper: null, sells: [] },
  { id: "bank", name: "Verse Bank", type: "bank", x: 33, z: -40, w: 20, d: 14, door: "west", exterior: "bank", layout: "bankhall", size: { w: 28, d: 44, h: 13 },
    color: 0xf8f9fa, roof: 0x2b8a3e, awning: 0x2f9e44, floor: 0xdee2e6, wall: 0xf1f3f5, goods: ["💰", "💳", "🪙", "💵", "🏦", "📈"], keeper: null, sells: [] },
  { id: "post", name: "Post Office", type: "post office", x: -33, z: -40, w: 28, d: 12, door: "east", exterior: "post", layout: "posthall", size: { w: 24, d: 48, h: 9 },
    color: 0xfff4e6, roof: 0xe8590c, awning: 0xfd7e14, floor: 0xe9d8b4, wall: 0xfff4e6, goods: ["📮", "✉️", "📦", "📬", "🏷️", "📫"], keeper: null, sells: [] },
  { id: "lab", name: "Science Lab", type: "science lab", x: -75, z: -112, w: 20, d: 14, door: "south", exterior: "sciencelab", layout: "labhall", size: { w: 30, d: 40, h: 8 },
    color: 0xe3fafc, roof: 0x0b7285, awning: 0x15aabf, floor: 0xdee2e6, wall: 0xf8f9fa, goods: ["🧪", "🔬", "🧫", "🧲", "🔭", "⚗️"], keeper: null, sells: [] },
  // Hàng giữa (cửa nhìn ra Market Street)
  { id: "furniture", name: "Home & Cozy", type: "furniture store", x: 62, z: 44, w: 22, d: 16, door: "west", exterior: "furniturebig", layout: "furnihall", size: { w: 40, d: 54, h: 10 },   // cạnh Verse Plaza (phía nam)
    color: 0xf8f0e3, roof: 0x8d5a2b, awning: 0xa0522d, floor: 0xd9b38c, wall: 0xfff8f0, goods: [],
    keeper: { name: "Omar – Seller", color: 0x8d5a2b, greet: "Hello! Welcome to Home & Cozy. Do you need furniture for your home?", hint: "I’d like the sofa, please." },
    sells: ["d_couch", "d_chair", "d_lamp", "d_cactus", "d_shelf", "d_table", "d_cabinet", "d_rug"] },
  { id: "restaurant", name: "Pho Corner", type: "restaurant", x: 108, z: -10, w: 10, d: 10, door: "south", model: "building_E", layout: "phoshop", size: { w: 16, d: 18, h: 4.5 },
    color: 0xfff5f5, roof: 0xc92a2a, awning: 0xf03e3e, floor: 0xe9c99a, wall: 0xfff4e6, goods: ["🍜", "🌯", "🍹", "🥢", "🍚", "🌶️"],
    keeper: { name: "Chef Bao – Cook", color: 0xf8f9fa, greet: "Welcome to Pho Corner! Are you hungry?", hint: "Can I have a bowl of pho, please?" },
    sells: ["pho", "springroll", "lemontea"] },
  { id: "salon", name: "Saigon Barber", type: "barber shop", x: 92, z: -10, w: 10, d: 10, door: "south", exterior: "barber", layout: "barbershop", size: { w: 16, d: 18, h: 4.5 },
    color: 0xf3f0ff, roof: 0x7048e8, awning: 0x9775fa, floor: 0xf1f3f5, wall: 0xf8f0fc, goods: ["✂️", "💈", "🪮", "🧴", "💇", "🪞"],
    keeper: { name: "Lily – Hairdresser", color: 0x9775fa, greet: "Hi! Welcome to Saigon Barber. What hairstyle would you like today?", hint: "I’d like short hair, please." },
    sells: ["hair_m-classic", "hair_m-undercut", "hair_m-spiky", "hair_m-korean", "hair_m-ponytail", "hair_m-curly", "hair_f-classic", "hair_f-ponytail", "hair_f-braids", "hair_f-bob", "hair_f-buns", "hair_f-wavy", "hair_dye"] },
  { id: "supermarket", name: "Shop 24h", type: "convenience store", x: 134, z: -11, w: 12, d: 12, door: "south", exterior: "shop24", layout: "martshop", size: { w: 20, d: 48, h: 8 },
    color: 0xebfbee, roof: 0x2f9e44, awning: 0x40c057, floor: 0xf1f3f5, wall: 0xf8f9fa, goods: ["🍎", "🍌", "🥛", "🍙", "💧", "🥕"],
    keeper: { name: "Nam – Cashier", color: 0x40c057, greet: "Hi! Shop 24h is open all day and all night. Can I help you?", hint: "Can I have an apple and some water, please?" },
    sells: ["apple", "banana", "water", "riceball", "milk", "lemon_tea", "coconut", "sugarcane"] },
  // 01/12 (đợt 4): FIX-IT WORKSHOP thành CÔNG XƯỞNG CƠ KHÍ LỚN (cả ô khu công nghiệp): phương tiện giao thông + công cụ cơ khí. Nội thất parts/interiors/workshop.js, ngoại thất parts/exteriors/workshop.js
  { id: "workshop", name: "Fix-It Workshop", type: "mechanical workshop", x: 72, z: -82, w: 38, d: 26, door: "north", exterior: "mechworks", layout: "mechhall", size: { w: 72, d: 64, h: 16 },
    color: 0xe9ecef, roof: 0x495057, awning: 0xfab005, floor: 0x868e96, wall: 0xdee2e6, goods: [], keeper: null, sells: [] },
  { id: "police", name: "Police Station", type: "police station", x: -62, z: 12, w: 16, d: 12, door: "north", exterior: "police", layout: "policehall", size: { w: 24, d: 30, h: 5 },
    color: 0xe7f5ff, roof: 0x1864ab, awning: 0x1c7ed6, floor: 0xdee2e6, wall: 0xf1f3f5, goods: ["🚓", "🔦", "📋", "🗺️", "🔑", "🚨"], keeper: null, sells: [] },
  { id: "fire", name: "Fire Station", type: "fire station", x: -78, z: 12, w: 10, d: 10, door: "north", exterior: "fire", layout: "firehall", size: { w: 24, d: 32, h: 8 },
    color: 0xfff5f5, roof: 0xc92a2a, awning: 0xe03131, floor: 0xadb5bd, wall: 0xfff5f5, goods: ["🚒", "🧯", "🪜", "⛑️", "🚨", "🧑‍🚒"], keeper: null, sells: [] },
  { id: "electronics", name: "Verse Electronics", type: "electronics store", x: 86, z: 44, w: 22, d: 16, door: "east", exterior: "electronics", layout: "electrohall", size: { w: 40, d: 54, h: 10 },   // siêu thị điện máy (phong cách điện máy xanh – lá, vàng), cạnh Home & Cozy
    color: 0x2b8a3e, roof: 0x2b8a3e, awning: 0xfab005, floor: 0xf1f3f5, wall: 0xf8f9fa, goods: [], keeper: null, sells: [] },
  { id: "mall", name: "Verse Plaza", type: "shopping mall", x: 64.5, z: 16, w: 24, d: 20, door: "west",   // quay mặt về quảng trường (phía tây)
    exterior: "mall", layout: "mallhall", size: { w: 36, d: 44, h: 12 },
    color: 0xf1f3f5, roof: 0x748ffc, awning: 0x4c6ef5, floor: 0xf1f3f5, wall: 0xf8f9fa, goods: ["🛍️", "👟", "🎮", "📱", "🧸", "⌚"], keeper: null, sells: [] },
  // Hàng phía nam (cửa nhìn lên Market Street)
  { id: "home", name: "My Home", type: "home", x: -125, z: -14, w: 12, d: 11, door: "south", exterior: "home", layout: "home", size: { w: 34, d: 26, h: 4.6 },
    color: 0xfff4e6, roof: 0xd9480f, awning: 0xfd7e14, floor: 0xd9b38c, wall: 0xfff8f0, keeper: null, sells: [] },
  { id: "cinema", name: "Star Cinema", type: "cinema", x: 85, z: 18, w: 12, d: 12, door: "north", model: "building_H", scale: 6, layout: "cinema",
    color: 0x343a40, roof: 0x212529, awning: 0xfab005, floor: 0x5c1a1a, wall: 0x3b2f2a, goods: ["🎬", "🍿", "🎟️", "🥤", "🎥", "⭐"],
    keeper: { name: "Jack – Ticket Seller", color: 0xfab005, greet: "Hi! The movie starts at seven. Would you like some popcorn?", hint: "Can I have some popcorn, please?" },
    sells: ["popcorn", "water"] },
  // 01/12: Vườn khoa học (ô đất cũ "Botanical Garden", Wild Woods) – Mendel (đậu Hà Lan), Hải Thượng Lãn Ông (vườn thuốc nam)
  { id: "garden", name: "Science Garden", type: "science garden", x: 80, z: 125, w: 20, d: 18, door: "north", exterior: "sciencegarden", layout: "gardenhall", size: { w: 32, d: 40, h: 9 },
    color: 0xf1f3f5, roof: 0x74c0fc, awning: 0x51cf66, floor: 0xdfe8dc, wall: 0xe6fcf5, goods: [], keeper: null, sells: [] },
  // 01/12: Đài Thiên Văn (ô đất cũ "Space Center", Tech Valley) – Galileo, Hubble, Armstrong (nhiệm vụ chương 4)
  { id: "observatory", name: "City Observatory", type: "observatory", x: -125, z: -87, w: 16, d: 12, door: "north", exterior: "observatory", layout: "observatoryhall", size: { w: 28, d: 34, h: 12 },
    color: 0xf1f3f5, roof: 0x1b2a4a, awning: 0x4dabf7, floor: 0x2b3550, wall: 0x1b2a4a, goods: [], keeper: null, sells: [] },
  // 30/11: nhiệm vụ danh nhân – Grand Archive (nhà The Knowledge Collector, ô đất cũ "Verse Hotel") + Đền Danh Nhân (cả ô phía nam, chỗ cũ nhà ga + hồ)
  { id: "archive", name: "Grand Archive", type: "archive", x: 34, z: 1, w: 30, d: 18, door: "west", exterior: "archive", layout: "archivehall", size: { w: 32, d: 44, h: 14 },
    color: 0xe9dcc0, roof: 0x3d4f5c, awning: 0x2f5d3a, floor: 0x6b4a32, wall: 0xe9dcc0, goods: [], keeper: null, sells: [] },
  // 01/12: Phòng máy Codebreak = TẦNG TRÊN Grand Archive (inside: không có nhà riêng; lên bằng cầu thang xoắn trong Archive, mở từ minLv)
  { id: "codebreak", name: "Codebreak Room", type: "computer room", inside: "archive", minLv: 64, x: 34, z: 1, w: 30, d: 18, door: "west", layout: "codebreakhall", size: { w: 26, d: 30, h: 6 },
    color: 0x24332c, roof: 0x24332c, awning: 0x51cf66, floor: 0x4a3628, wall: 0x24332c, goods: [], keeper: null, sells: [] },
  { id: "scholars", name: "Hall of Scholars", type: "hall of scholars", x: 0, z: 112, w: 56, d: 56, door: "north", exterior: "scholarhall", layout: "scholarhall", size: { w: 108, d: 108, h: 22 },
    color: 0xd9a441, roof: 0x6e3326, awning: 0x9b1c1c, floor: 0x7a3b2a, wall: 0xd9a441, goods: [], keeper: null, sells: [] },
  // 30/11: nhiệm vụ danh nhân chương 3 – Xưởng Phát Minh (ô đất cũ "Tech Park"): xưởng gạch đỏ mái răng cưa, lắp ráp phát minh của Edison, Tesla, Carrier, Armstrong…
  { id: "invent", name: "Invention Workshop", type: "invention workshop", x: -125, z: -112, w: 20, d: 16, door: "south", exterior: "inventshop", layout: "inventhall", size: { w: 32, d: 40, h: 10 },
    color: 0x9a4a37, roof: 0x4c5560, awning: 0xc9a227, floor: 0x6e5a46, wall: 0x9a4a37, goods: [], keeper: null, sells: [] },
  // 01/12: Ocean Aquarium (ô đất cũ "Fish Pond"): thuỷ cung lớn – rạn san hô, đường hầm kính, bờ biển, bể chạm
  { id: "aquarium", name: "Ocean Aquarium", type: "aquarium", x: -80, z: 125, w: 18, d: 16, door: "north", exterior: "aquarium", layout: "aquariumhall", size: { w: 50, d: 64, h: 12 },
    color: 0x1c8fa8, roof: 0x2bb3c0, awning: 0x4dd0e1, floor: 0x2b6f86, wall: 0x0b4a63, goods: [], keeper: null, sells: [] },
  // 01/12: Earth & Nature Center (ô đất cũ "Orchard"): thời tiết, địa lý, môi trường, bốn mùa + vòng tuần hoàn nước
  { id: "nature", name: "Earth & Nature Center", type: "nature center", x: -125, z: 80, w: 20, d: 18, door: "north", exterior: "naturecenter", layout: "naturehall", size: { w: 50, d: 60, h: 14 },
    color: 0x6bbf59, roof: 0x4f9d3a, awning: 0x94d36b, floor: 0xcfe6c4, wall: 0xe9f5e1, goods: [], keeper: null, sells: [] },
  // 02/12 (đợt 5): MEGA STADIUM – cả ô khu thể thao (bỏ SPOT Stadium + ô Sports Center, Swimming Pool): sân bóng, đường chạy, hồ bơi, sân bóng rổ/cầu lông, dụng cụ, luật chơi
  { id: "stadium", name: "Verse Mega Stadium", type: "stadium", x: 0, z: -114, w: 80, d: 56, door: "north", exterior: "megastadium", layout: "stadiumhall", keys: ["stadium", "sport", "football", "swim", "pool"], size: { w: 100, d: 96, h: 24 },
    color: 0xf1f3f5, roof: 0x1c7ed6, awning: 0x40c057, floor: 0xc9d4e0, wall: 0xdee2e6, goods: [], keeper: null, sells: [] },
  // 02/12 (đợt 5): ROBOTICS LAB (ô đất cũ, Tech Valley): robot, lập trình, cảm biến, mạch điện
  { id: "robotics", name: "Robotics Lab", type: "robotics lab", x: -72, z: -82, w: 30, d: 22, door: "north", exterior: "robotics", layout: "roboticshall", size: { w: 50, d: 50, h: 12 },
    color: 0xe7f5ff, roof: 0x364fc7, awning: 0x15aabf, floor: 0xdee2e6, wall: 0xf8f9fa, goods: [], keeper: null, sells: [] },
  // 02/12 (đợt 5): 3 TIỆM NHỎ Market District (ô đất cũ): hiệu sách, cửa hàng đồ chơi, tiệm quà lưu niệm
  { id: "bookshop", name: "Bookshop", type: "bookshop", x: 145, z: -10, w: 9, d: 10, door: "south", exterior: "bookshop", layout: "bookshophall", size: { w: 22, d: 28, h: 6 },
    color: 0xfff4e6, roof: 0x7f5539, awning: 0x2f9e44, floor: 0xb08968, wall: 0xfff9f0, goods: [], keeper: { name: "Wendy – Bookseller", color: 0x2f9e44, greet: "Welcome to the Bookshop! Stories, pens and paper are all here.", hint: "How much is this story book?" },
    sells: ["bk_story", "bk_pencils", "bk_diary", "bk_marker"] },
  { id: "toystore", name: "Toy Store", type: "toy store", x: 145, z: 11, w: 9, d: 10, door: "north", exterior: "toystore", layout: "toystorehall", size: { w: 22, d: 28, h: 6 },
    color: 0xfff0f6, roof: 0xe64980, awning: 0xfab005, floor: 0xf1f3f5, wall: 0xfff9db, goods: [], keeper: { name: "Toby – Toy Seller", color: 0xe64980, greet: "Hello! Welcome to the Toy Store. Do you want to play?", hint: "How much is the yo-yo?" },
    sells: ["ty_yoyo", "ty_puzzle", "ty_rabbit", "ty_bubble", "ty_marbles"] },
  { id: "giftshop", name: "Gift Shop", type: "gift shop", x: 120, z: -10, w: 10, d: 10, door: "south", exterior: "giftshop", layout: "giftshophall", size: { w: 22, d: 28, h: 6 },
    color: 0xf3f0ff, roof: 0x7048e8, awning: 0xf783ac, floor: 0xe9d8b4, wall: 0xfff4e6, goods: [], keeper: { name: "Gina – Gift Wrapper", color: 0x7048e8, greet: "Hi! Welcome to the Gift Shop. I can wrap a present for you.", hint: "Can you wrap this gift, please?" },
    sells: ["gf_card", "gf_ribbon", "gf_crane", "gf_box", "gf_bouquet"] },
  // 01/12 (đợt 4): góc đường sau Bảo tàng, đối diện hông Green Garden (khu Maple Town, phía nam): 2 toà lớn quay mặt về phía nam (Green Garden – chỗ Green Farm cũ)
  { id: "mindcenter", name: "Heart & Mind Center", type: "personality and emotion center", x: -61, z: 43, w: 21, d: 28, door: "south", exterior: "mindcenter", layout: "mindhall", size: { w: 66, d: 66, h: 14 },
    color: 0xf3d9fa, roof: 0x9c36b5, awning: 0xf783ac, floor: 0xf8f0fc, wall: 0xfff0f6, goods: [], keeper: null, sells: [] },
  { id: "foodexpo", name: "World Food Expo", type: "food exhibition center", x: -86, z: 43, w: 21, d: 28, door: "south", exterior: "foodexpo", layout: "foodhall", size: { w: 80, d: 76, h: 14 },
    color: 0xfff4e6, roof: 0xe8590c, awning: 0xfab005, floor: 0xf1e4cf, wall: 0xfff9f0, goods: [], keeper: null, sells: [] },
  // 01/12: GREEN GARDEN – cổng vườn gỗ dây leo cạnh Green Farm, phía đông, quay ra đường vành đai x = -47 (SPOT farm giữ nguyên); vào là khu vườn lớn 80 × 80 m học trái cây, rau củ, hoa, bộ phận cây, dụng cụ
  { id: "greengarden", name: "Green Garden", type: "garden", x: -55, z: 80, w: 16, d: 6, door: "east", exterior: "gardengate", keys: ["farm", "vegetable", "fruit", "flower"], layout: "greengardenhall", size: { w: 80, d: 80, h: 20 },
    color: 0xd3f9d8, roof: 0x2f9e44, awning: 0x51cf66, floor: 0x8ec97a, wall: 0xd3f9d8, goods: [], keeper: null, sells: [] },
  // 01/12: CITY ZOO lớn – cổng sở thú cạnh SPOT zoo (giữ nguyên), phía tây, quay ra đường vành đai x = 47; vào là công viên thú 90 × 90 m (thú cử động)
  { id: "bigzoo", name: "City Zoo Park", type: "big zoo", x: 55, z: 80, w: 16, d: 6, door: "west", exterior: "zoogate", keys: ["zoo", "animal"], layout: "zoohall", size: { w: 90, d: 90, h: 20 },
    color: 0xfff3bf, roof: 0xe8590c, awning: 0xfab005, floor: 0x8ec97a, wall: 0xfff3bf, goods: [], keeper: null, sells: [] }
];

/* ĐỊA ĐIỂM NGOÀI TRỜI (không có nhà, đi thẳng vào): x, z = tâm khu; keys = từ khóa khi hỏi "Where is …?" */
const SPOTS = [
  { id: "busstop",  name: "Bus Stop",    type: "busstop",  x: 104, z: -97, keys: ["bus"] },   // 30/11: dời theo nhà ga lên khu công nghiệp
  { id: "market",   name: "Wet Market",  type: "market",   x: 120, z: 6,   keys: ["market", "fruit"] },
  { id: "power",    name: "Power Plant", type: "power",    x: 75, z: -120,  keys: ["power", "electric"] },
  { id: "park",     name: "Misty Park",  type: "park",     x: 125, z: 82,   keys: ["park", "ghost", "misty"] },
  { id: "airfield", name: "Airfield",    type: "airfield", x: 125, z: -125,  keys: ["airfield", "airport", "plane"] }
];

/* ===== QUY HOẠCH THÀNH PHỐ =====
   Thành phố chia 9 khu như bàn cờ 3 × 3, khu hành chính ở giữa (Town Hall + quảng trường đi bộ dài).
   Bắc = phía z âm (trên bản đồ). Đường vành đai: x = ±47, z = ±63.
   ZONES: x0..x1, z0..z1 = phạm vi khu; color = màu nền trên bản đồ. */
const ZONES = [
  { id: "admin",    name: "Civic Center",      vi: "Khu hành chính",        x0: -44, x1: 44,   z0: -60,  z1: 60,   color: "#f1e3c6" },
  { id: "sports",   name: "Sports District",   vi: "Khu thể thao",          x0: -44, x1: 44,   z0: -150, z1: -66,  color: "#c3e6b4" },
  { id: "tech",     name: "Tech Valley",       vi: "Khu công nghệ cao",     x0: -150, x1: -50, z0: -150, z1: -66,  color: "#c5dcf0" },
  { id: "industry", name: "Industrial Park",   vi: "Khu công nghiệp",       x0: 50,  x1: 150,  z0: -150, z1: -66,  color: "#d6d6d6" },
  { id: "living",   name: "Maple Town",        vi: "Khu dân cư & công cộng", x0: -150, x1: -50, z0: -60,  z1: 60,   color: "#e8dcc8" },
  { id: "market",   name: "Market District",   vi: "Khu thương mại, dịch vụ", x0: 50, x1: 150,  z0: -60,  z1: 60,   color: "#f5d9c8" },
  { id: "transit",  name: "Hall of Scholars",  vi: "Đền Danh Nhân",         x0: -44, x1: 44,   z0: 66,   z1: 150,  color: "#e6d7b8" },   // 30/11: cả ô dành cho Đền Danh Nhân (nhà ga dời lên khu công nghiệp)
  { id: "arena",    name: "Verse Arena",       vi: "Đảo đấu trường",        x0: -310, x1: -210, z0: -80, z1: 80,   color: "#e9dcc0" },
  { id: "farm",     name: "Green Fields",      vi: "Khu nông nghiệp",       x0: -150, x1: -50, z0: 66,   z1: 150,  color: "#d9ecb0" },
  { id: "nature",   name: "Wild Woods",        vi: "Khu thiên nhiên",       x0: 50,  x1: 150,  z0: 66,   z1: 150,  color: "#b9e0a5" }
];

/* METRO: mỗi khu một trạm nhỏ, đứng gần bấm 🚇 để đi nhanh tới khu khác */
const METRO = [
  { zone: "admin",    name: "City Hall",       x: -9,   z: 46 },
  { zone: "sports",   name: "Stadium",         x: 10,   z: -72 },
  { zone: "tech",     name: "Tech Valley",     x: -94,  z: -74 },
  { zone: "industry", name: "Industrial Park", x: 94,   z: -74 },
  { zone: "living",   name: "Maple Town",      x: -94,  z: 8 },
  { zone: "market",   name: "Market Street",   x: 106,  z: 8 },
  { zone: "transit",  name: "Scholars Gate",   x: -30,  z: 71, door: "north" },
  { zone: "arena",    name: "Verse Arena",     x: -224, z: 10, door: "east" },
  { zone: "farm",     name: "Green Fields",    x: -106, z: 70, door: "north" },
  { zone: "nature",   name: "Wild Woods",      x: 106,  z: 70, door: "north" }
];

/* Ô ĐẤT CHỜ XÂY: hiện hàng rào + bảng "Coming soon". big = công trình công cộng lớn (có cần cẩu). door = mặt tiền quay hướng nào */
const LOTS = [
  { name: "House",            x: -140, z: -14,  w: 10, d: 10, door: "south" },
  { name: "House",            x: -110, z: -14,  w: 10, d: 10, door: "south" },
  { name: "House",            x: -140, z: 14,   w: 10, d: 10, door: "north" },
  { name: "House",            x: -125, z: 14,   w: 10, d: 10, door: "north" },
  { name: "Clinic",           x: -110, z: 14,   w: 10, d: 10, door: "north" },
  { name: "Rice Field",       x: -125, z: 125,  w: 20, d: 18, door: "north" },
  // Đảo đấu trường: các trạm trò chơi đồng đội sẽ làm (mê cung The Maze đã có)
  { name: "Quiz Tower",       x: -240, z: -52, w: 16, d: 14, door: "east",  big: true },
  { name: "Word Race",        x: -240, z: 52,  w: 16, d: 14, door: "east",  big: true },
  { name: "Treasure Hunt",    x: -290, z: -55, w: 18, d: 14, door: "south", big: true },
  { name: "Team Battle",      x: -290, z: 55,  w: 18, d: 14, door: "north", big: true }
];

/* NPC ĐI TUẦN / TRỰC GÁC (không nói chuyện được, chỉ chào khi mình đi ngang)
   path = các điểm đi qua lại (1 điểm = đứng gác tại chỗ); look = bộ nhân vật; say = câu chào */
const AMBIENT = [
  { name: "Officer Duc – Police Officer",  color: 0x1864ab, look: "Knight",    path: [[-70, 1.6], [-54, 1.6]],  say: "Hello! Stay safe!" },
  { name: "Officer Ray – Police Officer",   color: 0x1864ab, look: "Rogue",     path: [[-66.4, 3.2]],            say: "Good morning! Can I help you?" },
  { name: "Officer Hugo – Police Officer", color: 0x1864ab, look: "Barbarian", path: [[-57.6, 3.2]],            say: "Please walk on the sidewalk." },
  { name: "Nick – Firefighter",            color: 0xc92a2a, look: "Knight",    path: [[-84, 4.4], [-79.5, 4.4]], say: "Fire safety first!" },
  { name: "Sara – Firefighter",             color: 0xc92a2a, look: "Mage",      path: [[-72.6, 2.5], [-72.6, 8]], say: "Our fire truck is ready!" },
  { name: "Guard Felix – Arena Guard",       color: 0xb02a2a, look: "Knight",    path: [[-206, -10.5]],           say: "Welcome to Verse Arena!" },
  { name: "Guard Nora – Arena Guard",       color: 0xb02a2a, look: "Knight",    path: [[-206, 10.5]],            say: "Find a team and play together!" }
];

/* THẺ TỪ VỰNG 📦: đồ trưng bày trong từng nơi (theo id trong CITY). Giữ nút 🎤 và hỏi "What is this?" → nhận thẻ.
   w = từ, pic = hình, pos = loại từ, say = câu NPC trả lời, ex = câu ví dụ ngắn, tự nhiên (tính từ / trạng từ chỉ thêm khi hợp lý)
   kind = nhóm đồ: từ Lv.20 người chơi hỏi rõ hơn "What is this drink / food / tool / machine / plant / furniture / thing?"
   at = đồ bày ở khu nào trong nơi đó (đúng ngữ cảnh) – xem anchors trong index.html */
const VOCAB = {
  // VƯỜN KHOA HỌC (01/12): 26 món, thứ tự khớp chỗ bày trong parts/interiors/garden.js
  garden: [
    // peas
    { w: "pea pod",           pic: "🫛", pos: "noun", kind: "plant", at: "peas", say: "It's a pea pod.", ex: "Open the pea pod and count the peas." },
    { w: "pea seed",          pic: "🟢", pos: "noun", kind: "thing", at: "peas", say: "It's a pea seed.", ex: "Plant one pea seed in the soil." },
    { w: "trellis",           pic: "🪜", pos: "noun", kind: "thing", at: "peas", say: "It's a trellis.", ex: "The pea plant climbs up the trellis." },
    { w: "sprout",            pic: "🌱", pos: "noun", kind: "plant", at: "peas", say: "It's a sprout.", ex: "A small sprout comes out of the seed." },
    { w: "tendril",           pic: "🌀", pos: "noun", kind: "plant", at: "peas", say: "It's a tendril.", ex: "The tendril holds the trellis." },
    { w: "seedling tray",     pic: "🪴", pos: "noun", kind: "tool", at: "peas", say: "It's a seedling tray.", ex: "Put the seeds in the seedling tray." },
    { w: "tally board",       pic: "📊", pos: "noun", kind: "thing", at: "peas", say: "It's a tally board.", ex: "Write 3 purple and 1 white on the tally board." },
    // herbs
    { w: "lemongrass",        pic: "🌿", pos: "noun", kind: "plant", at: "herbs", say: "It's lemongrass.", ex: "Lemongrass smells fresh and nice." },
    { w: "perilla",           pic: "🍃", pos: "noun", kind: "plant", at: "herbs", say: "It's perilla.", ex: "Perilla leaves are green and purple." },
    { w: "ginger",            pic: "🫚", pos: "noun", kind: "plant", at: "herbs", say: "It's ginger.", ex: "Ginger tea is warm." },
    { w: "mugwort",           pic: "🌾", pos: "noun", kind: "plant", at: "herbs", say: "It's mugwort.", ex: "Mugwort leaves are grey-green." },
    { w: "pennywort",         pic: "☘️", pos: "noun", kind: "plant", at: "herbs", say: "It's pennywort.", ex: "Pennywort grows in wet places." },
    { w: "mortar and pestle", pic: "🥣", pos: "noun", kind: "tool", at: "herbs", say: "It's a mortar and pestle.", ex: "Crush the leaves with a mortar and pestle." },
    { w: "earthenware pot",   pic: "🍯", pos: "noun", kind: "tool", at: "herbs", say: "It's an earthenware pot.", ex: "The old herbalist cooks herbs in an earthenware pot." },
    { w: "herb cabinet",      pic: "🗄️", pos: "noun", kind: "furniture", at: "herbs", say: "It's a herb cabinet.", ex: "Each drawer of the herb cabinet has a name." },
    // tools
    { w: "hand trowel",       pic: "🥄", pos: "noun", kind: "tool", at: "tools", say: "It's a hand trowel.", ex: "Dig a small hole with a hand trowel." },
    { w: "garden gloves",     pic: "🧤", pos: "noun", kind: "thing", at: "tools", say: "It's a pair of garden gloves.", ex: "Wear garden gloves to protect your hands." },
    { w: "pruning shears",    pic: "✂️", pos: "noun", kind: "tool", at: "tools", say: "They're pruning shears.", ex: "Cut the dry branch with pruning shears." },
    { w: "seed packet",       pic: "📦", pos: "noun", kind: "thing", at: "tools", say: "It's a seed packet.", ex: "Read the seed packet before you plant." },
    { w: "plant label",       pic: "🏷️", pos: "noun", kind: "thing", at: "tools", say: "It's a plant label.", ex: "Write the name on the plant label." },
    { w: "hand lens",         pic: "🔍", pos: "noun", kind: "tool", at: "tools", say: "It's a hand lens.", ex: "Look at the leaf with a hand lens." },
    // pond
    { w: "water lily",        pic: "🪷", pos: "noun", kind: "plant", at: "pond", say: "It's a water lily.", ex: "The water lily has a pink flower." },
    { w: "lily pad",          pic: "🟩", pos: "noun", kind: "plant", at: "pond", say: "It's a lily pad.", ex: "A small frog sits on the lily pad." },
    { w: "stone frog",        pic: "🐸", pos: "noun", kind: "thing", at: "pond", say: "It's a stone frog.", ex: "The stone frog sits by the pond." },
    { w: "dragonfly",         pic: "🦋", pos: "noun", kind: "animal", at: "pond", say: "It's a dragonfly.", ex: "The dragonfly flies over the water." },
    { w: "koi",               pic: "🐟", pos: "noun", kind: "animal", at: "pond", say: "It's a koi.", ex: "The orange koi swims under the lilies." }
  ],
  // PHÒNG MÁY CODEBREAK (01/12, tầng trên Grand Archive): 24 món, thứ tự khớp chỗ bày trong parts/interiors/codebreak.js
  codebreak: [
    // thẻ đục lỗ & máy bánh răng (cards)
    { w: "punch card",       pic: "🎫", pos: "noun", kind: "thing",   at: "cards", say: "It's a punch card.",       ex: "The holes in a punch card tell the machine what to do." },
    { w: "loom",             pic: "🧶", pos: "noun", kind: "machine", at: "cards", say: "It's a loom.",             ex: "The loom makes cloth with a pattern." },
    { w: "brass gear",       pic: "⚙️", pos: "noun", kind: "thing",   at: "cards", say: "It's a brass gear.",       ex: "One brass gear turns the next one." },
    { w: "crank",            pic: "🔃", pos: "noun", kind: "thing",   at: "cards", say: "It's a crank.",            ex: "Turn the crank to start the machine." },
    { w: "card punch",       pic: "🕳️", pos: "noun", kind: "machine", at: "cards", say: "It's a card punch.",       ex: "The card punch makes small holes." },
    { w: "stack of cards",   pic: "🗂️", pos: "noun", kind: "thing",   at: "cards", say: "It's a stack of cards.",   ex: "Keep the stack of cards in order." },
    // máy mật mã & đàn piano (codes)
    { w: "code machine",     pic: "🔐", pos: "noun", kind: "machine", at: "codes", say: "It's a code machine.",     ex: "The code machine hides a message." },
    { w: "rotor",            pic: "🎡", pos: "noun", kind: "thing",   at: "codes", say: "It's a rotor.",            ex: "The rotor turns after every letter." },
    { w: "secret message",   pic: "✉️", pos: "noun", kind: "thing",   at: "codes", say: "It's a secret message.",   ex: "Can you read this secret message?" },
    { w: "codebreaking machine", pic: "🧮", pos: "noun", kind: "machine", at: "codes", say: "It's a codebreaking machine.", ex: "The codebreaking machine found the key." },
    { w: "player piano",     pic: "🎹", pos: "noun", kind: "machine", at: "codes", say: "It's a player piano.",     ex: "A player piano plays by itself." },
    { w: "piano roll",       pic: "📜", pos: "noun", kind: "thing",   at: "codes", say: "It's a piano roll.",       ex: "The holes in the piano roll make music." },
    // mạng lưới (network)
    { w: "network map",      pic: "🕸️", pos: "noun", kind: "thing",   at: "network", say: "It's a network map.",    ex: "The network map shows many paths." },
    { w: "server rack",      pic: "🗄️", pos: "noun", kind: "machine", at: "network", say: "It's a server rack.",    ex: "The server rack is full of computers." },
    { w: "network cable",    pic: "🔌", pos: "noun", kind: "thing",   at: "network", say: "It's a network cable.",  ex: "Plug in the network cable, please." },
    { w: "modem",            pic: "📟", pos: "noun", kind: "machine", at: "network", say: "It's a modem.",          ex: "The modem sends messages down the line." },
    { w: "status light",     pic: "🟢", pos: "noun", kind: "thing",   at: "network", say: "It's a status light.",   ex: "A green status light means OK." },
    { w: "node",             pic: "🔵", pos: "noun", kind: "thing",   at: "network", say: "It's a node.",           ex: "Each node talks to the nodes near it." },
    // toán học (math)
    { w: "equation",         pic: "🟰", pos: "noun", kind: "thing",   at: "math", say: "It's an equation.",         ex: "Can you solve this equation?" },
    { w: "Roman numerals",   pic: "🏛️", pos: "noun", kind: "thing",   at: "math", say: "They're Roman numerals.",  ex: "IV and VI are Roman numerals." },
    { w: "astrolabe",        pic: "🧭", pos: "noun", kind: "tool",    at: "math", say: "It's an astrolabe.",        ex: "People used an astrolabe to read the stars." },
    { w: "algebra book",     pic: "📕", pos: "noun", kind: "thing",   at: "math", say: "It's an algebra book.",     ex: "The algebra book is very old." },
    { w: "book rack",        pic: "📚", pos: "noun", kind: "furniture", at: "math", say: "It's a book rack.",       ex: "The math books are on the book rack." },
    { w: "digit",            pic: "🔢", pos: "noun", kind: "thing",   at: "math", say: "It's a digit.",             ex: "Seven is a digit." }
  ],
  // ĐÀI THIÊN VĂN (01/12): 28 món, thứ tự khớp chỗ bày trong parts/interiors/observatory.js
  observatory: [
    // kính thiên văn lớn (telescope)
    { w: "eyepiece",         pic: "👁️", pos: "noun", kind: "thing",     at: "telescope", say: "It's an eyepiece.",         ex: "Look through the eyepiece." },
    { w: "finder scope",     pic: "🔭", pos: "noun", kind: "tool",      at: "telescope", say: "It's a finder scope.",      ex: "Use the finder scope to find the Moon." },
    { w: "telescope mount",  pic: "🗼", pos: "noun", kind: "machine",   at: "telescope", say: "It's a telescope mount.",   ex: "The telescope mount turns slowly." },
    { w: "observing chair",  pic: "🪑", pos: "noun", kind: "furniture", at: "telescope", say: "It's an observing chair.",  ex: "Sit on the observing chair and look up." },
    { w: "logbook",          pic: "📓", pos: "noun", kind: "thing",     at: "telescope", say: "It's a logbook.",           ex: "Write the time in the logbook." },
    { w: "star atlas",       pic: "📘", pos: "noun", kind: "thing",     at: "telescope", say: "It's a star atlas.",        ex: "Find the stars in the star atlas." },
    { w: "red flashlight",   pic: "🔦", pos: "noun", kind: "tool",      at: "telescope", say: "It's a red flashlight.",    ex: "A red flashlight is good at night." },
    { w: "star dome",        pic: "🌌", pos: "noun", kind: "thing",     at: "telescope", say: "It's a star dome.",         ex: "Look up! The star dome is beautiful." },
    // mô hình hệ Mặt Trời (planets)
    { w: "solar system",     pic: "☀️", pos: "noun", kind: "thing",     at: "planets", say: "It's the solar system.",     ex: "There are eight planets in the solar system." },
    { w: "orbit",            pic: "🔄", pos: "noun", kind: "thing",     at: "planets", say: "It's an orbit.",             ex: "The Earth moves in an orbit around the Sun." },
    { w: "Jupiter",          pic: "🪐", pos: "noun", kind: "thing",     at: "planets", say: "It's Jupiter.",              ex: "Jupiter is the biggest planet." },
    { w: "Mars",             pic: "🔴", pos: "noun", kind: "thing",     at: "planets", say: "It's Mars.",                 ex: "Mars is a red planet." },
    { w: "asteroid",         pic: "🪨", pos: "noun", kind: "thing",     at: "planets", say: "It's an asteroid.",          ex: "An asteroid is a big space rock." },
    { w: "display case",     pic: "🗄️", pos: "noun", kind: "furniture", at: "planets", say: "It's a display case.",       ex: "Don't touch the display case, please." },
    { w: "comet",            pic: "☄️", pos: "noun", kind: "thing",     at: "planets", say: "It's a comet.",              ex: "A comet has a long, bright tail." },
    // góc du hành vũ trụ (space)
    { w: "visor",            pic: "🥽", pos: "noun", kind: "thing",     at: "space", say: "It's a visor.",                ex: "The gold visor stops the bright sunlight." },
    { w: "moon boots",       pic: "🥾", pos: "noun", kind: "thing",     at: "space", say: "They're moon boots.",          ex: "Moon boots leave big footprints." },
    { w: "spacesuit",        pic: "🧑‍🚀", pos: "noun", kind: "thing",     at: "space", say: "It's a spacesuit.",            ex: "An astronaut wears a spacesuit." },
    { w: "moon rock",        pic: "🌑", pos: "noun", kind: "thing",     at: "space", say: "It's a moon rock.",            ex: "This moon rock is very old." },
    { w: "lunar module",     pic: "🛸", pos: "noun", kind: "machine",   at: "space", say: "It's a lunar module.",         ex: "The lunar module landed on the Moon." },
    { w: "landing leg",      pic: "🦿", pos: "noun", kind: "thing",     at: "space", say: "It's a landing leg.",          ex: "The landing leg stands on the dust." },
    { w: "model rocket",     pic: "🚀", pos: "noun", kind: "thing",     at: "space", say: "It's a model rocket.",         ex: "We built a model rocket at school." },
    // ảnh thiên văn + cổng Mặt Trăng (photo)
    { w: "glass plate",      pic: "🎞️", pos: "noun", kind: "thing",     at: "photo", say: "It's a glass plate.",          ex: "Old star photos are on a glass plate." },
    { w: "light box",        pic: "💡", pos: "noun", kind: "machine",   at: "photo", say: "It's a light box.",            ex: "Put the photo on the light box." },
    { w: "lens cap",         pic: "⚫", pos: "noun", kind: "thing",     at: "photo", say: "It's a lens cap.",             ex: "Put the lens cap back, please." },
    { w: "galaxy",           pic: "🌀", pos: "noun", kind: "thing",     at: "photo", say: "It's a galaxy.",               ex: "A galaxy has millions of stars." },
    { w: "full moon",        pic: "🌕", pos: "noun", kind: "thing",     at: "photo", say: "It's a full moon.",            ex: "Tonight there is a full moon." },
    { w: "portal",           pic: "⭕", pos: "noun", kind: "thing",     at: "photo", say: "It's a portal.",               ex: "The portal goes to the Moon." }
  ],
  police: [
    // quầy tiếp dân (desk)
    { w: "service counter",  pic: "🛎️", pos: "noun", kind: "furniture", at: "desk", say: "It's a service counter.",     ex: "Ask for help at the service counter." },
    { w: "claim form",       pic: "📝", pos: "noun", kind: "thing",     at: "desk", say: "It's a claim form.",          ex: "Fill in the claim form, please." },
    { w: "ballpoint pen",    pic: "🖊️", pos: "noun", kind: "tool",      at: "desk", say: "It's a ballpoint pen.",       ex: "Write your name with a ballpoint pen." },
    { w: "bulletin board",   pic: "📌", pos: "noun", kind: "thing",     at: "desk", say: "It's a bulletin board.",      ex: "Read the notices on the bulletin board." },
    { w: "queue number",     pic: "🔢", pos: "noun", kind: "thing",     at: "desk", say: "It's a queue number.",        ex: "Take a queue number and wait, please." },
    // văn phòng (office)
    { w: "desktop computer", pic: "🖥️", pos: "noun", kind: "machine",   at: "office", say: "It's a desktop computer.",   ex: "The officer types on the desktop computer." },
    { w: "photocopier",      pic: "🖨️", pos: "noun", kind: "machine",   at: "office", say: "It's a photocopier.",        ex: "The photocopier makes two copies." },
    { w: "filing cabinet",   pic: "🗄️", pos: "noun", kind: "furniture", at: "office", say: "It's a filing cabinet.",     ex: "The papers are in the filing cabinet." },
    { w: "file folder",      pic: "📁", pos: "noun", kind: "thing",     at: "office", say: "It's a file folder.",        ex: "Put the report in the file folder." },
    { w: "desk phone",       pic: "☎️", pos: "noun", kind: "machine",   at: "office", say: "It's a desk phone.",         ex: "Call me on the desk phone." },
    // phòng điều phối (dispatch)
    { w: "big map",          pic: "🗺️", pos: "noun", kind: "thing",     at: "dispatch", say: "It's a big map.",          ex: "The big map shows every street." },
    { w: "walkie-talkie",    pic: "📻", pos: "noun", kind: "machine",   at: "dispatch", say: "It's a walkie-talkie.",    ex: "The officer talks on a walkie-talkie." },
    { w: "radar screen",     pic: "📡", pos: "noun", kind: "machine",   at: "dispatch", say: "It's a radar screen.",     ex: "The radar screen shows the cars." },
    { w: "traffic light",    pic: "🚦", pos: "noun", kind: "machine",   at: "dispatch", say: "It's a traffic light.",    ex: "Stop when the traffic light is red." },
    { w: "headset",          pic: "🎧", pos: "noun", kind: "thing",     at: "dispatch", say: "It's a headset.",          ex: "The officer wears a headset." },
    // trang bị (gear)
    { w: "helmet",           pic: "⛑️", pos: "noun", kind: "thing",     at: "gear", say: "It's a helmet.",               ex: "Always wear a helmet when you ride a bike." },
    { w: "reflective vest",  pic: "🦺", pos: "noun", kind: "thing",     at: "gear", say: "It's a reflective vest.",      ex: "The vest helps drivers see you." },
    { w: "bicycle",          pic: "🚲", pos: "noun", kind: "thing",     at: "gear", say: "It's a bicycle.",              ex: "The police ride a bicycle on the street." },
    { w: "traffic cone",     pic: "🚧", pos: "noun", kind: "thing",     at: "gear", say: "It's a traffic cone.",         ex: "Walk around the traffic cone." },
    { w: "stop sign",        pic: "🛑", pos: "noun", kind: "thing",     at: "gear", say: "It's a stop sign.",            ex: "Stop at the stop sign." },
    // kệ đồ thất lạc (lost and found)
    { w: "keys",             pic: "🔑", pos: "noun", kind: "thing",     at: "lostfound", say: "They're keys.",           ex: "I lost my keys at school." },
    { w: "scarf",            pic: "🧣", pos: "noun", kind: "thing",     at: "lostfound", say: "It's a scarf.",           ex: "My scarf is warm and blue." },
    { w: "water bottle",     pic: "💧", pos: "noun", kind: "thing",     at: "lostfound", say: "It's a water bottle.",    ex: "Is this your water bottle?" },
    { w: "raincoat",         pic: "🧥", pos: "noun", kind: "thing",     at: "lostfound", say: "It's a raincoat.",        ex: "Wear a raincoat when it rains." }
  ],
  fire: [
    // nhà xe (garage)
    { w: "fire truck",       pic: "🚒", pos: "noun", kind: "machine",   at: "garage", say: "It's a fire truck.",          ex: "The fire truck is big and red." },
    { w: "fire hose",        pic: "💦", pos: "noun", kind: "tool",      at: "garage", say: "It's a fire hose.",           ex: "The fire hose is long and heavy." },
    { w: "siren",            pic: "🚨", pos: "noun", kind: "machine",   at: "garage", say: "It's a siren.",               ex: "We hear the siren from far away." },
    { w: "water tank",       pic: "🛢️", pos: "noun", kind: "thing",     at: "garage", say: "It's a water tank.",          ex: "The truck carries a big water tank." },
    { w: "flashlight",       pic: "🔦", pos: "noun", kind: "tool",      at: "garage", say: "It's a flashlight.",          ex: "Use a flashlight in the dark." },
    { w: "toolbox",          pic: "🧰", pos: "noun", kind: "tool",      at: "garage", say: "It's a toolbox.",             ex: "The toolbox has many tools inside." },
    // giá đồ bảo hộ (gear)
    { w: "fire helmet",      pic: "⛑️", pos: "noun", kind: "thing",     at: "gear", say: "It's a fire helmet.",         ex: "A fire helmet keeps your head safe." },
    { w: "fire extinguisher", pic: "🧯", pos: "noun", kind: "tool",     at: "gear", say: "It's a fire extinguisher.",   ex: "The fire extinguisher is red." },
    { w: "fire boots",       pic: "🥾", pos: "noun", kind: "thing",     at: "gear", say: "They're fire boots.",         ex: "The fire boots keep my feet safe." },
    { w: "fire gloves",      pic: "🧤", pos: "noun", kind: "thing",     at: "gear", say: "They're fire gloves.",        ex: "Fire gloves protect your hands." },
    { w: "fire jacket",      pic: "🧥", pos: "noun", kind: "thing",     at: "gear", say: "It's a fire jacket.",         ex: "The fire jacket is thick and strong." },
    // góc báo động (alarm)
    { w: "fire alarm",       pic: "🚨", pos: "noun", kind: "machine",   at: "alarm", say: "It's a fire alarm.",         ex: "Leave the building when you hear the fire alarm." },
    { w: "smoke detector",   pic: "📟", pos: "noun", kind: "machine",   at: "alarm", say: "It's a smoke detector.",     ex: "The smoke detector beeps when there is smoke." },
    { w: "sprinkler",        pic: "🚿", pos: "noun", kind: "machine",   at: "alarm", say: "It's a sprinkler.",          ex: "The sprinkler is on the ceiling." },
    { w: "exit sign",        pic: "🚪", pos: "noun", kind: "thing",     at: "alarm", say: "It's an exit sign.",         ex: "Follow the exit sign to get out." },
    // khu nghỉ và bếp (rest)
    { w: "team photo",       pic: "🖼️", pos: "noun", kind: "thing",     at: "rest", say: "It's a team photo.",          ex: "Our team photo hangs on the wall." },
    { w: "bunk bed",         pic: "🛏️", pos: "noun", kind: "furniture", at: "rest", say: "It's a bunk bed.",            ex: "I sleep on the top bunk bed." },
    { w: "water cooler",     pic: "🚰", pos: "noun", kind: "machine",   at: "rest", say: "It's a water cooler.",        ex: "Get cold water from the water cooler." },
    { w: "water jug",        pic: "🍶", pos: "noun", kind: "thing",     at: "rest", say: "It's a water jug.",         ex: "Fill the water jug for the team." },
    { w: "couch",            pic: "🛋️", pos: "noun", kind: "furniture", at: "rest", say: "It's a couch.",               ex: "We watch TV on the couch." },
    // góc tập huấn (training)
    { w: "whistle",          pic: "📯", pos: "noun", kind: "thing",     at: "training", say: "It's a whistle.",         ex: "The coach blows a whistle to start." },
    { w: "training mat",     pic: "🧘", pos: "noun", kind: "thing",     at: "training", say: "It's a training mat.",    ex: "We practise on the training mat." },
    { w: "rope",             pic: "🪢", pos: "noun", kind: "thing",     at: "training", say: "It's a rope.",            ex: "Hold the rope tight and walk slowly." }
  ],
  mall: [
    // sảnh giữa (atrium)
    { w: "escalator",     pic: "🪜", pos: "noun", kind: "machine", at: "atrium", say: "It's an escalator.",       ex: "We take the escalator to the second floor." },
    { w: "fountain",      pic: "⛲", pos: "noun", kind: "thing",   at: "atrium", say: "It's a fountain.",         ex: "Children play near the fountain." },
    { w: "trash bin",     pic: "🗑️", pos: "noun", kind: "thing",   at: "atrium", say: "It's a trash bin.",        ex: "Please put the paper in the trash bin." },
    { w: "shopping cart", pic: "🛒", pos: "noun", kind: "thing",   at: "atrium", say: "It's a shopping cart.",    ex: "Mom pushes the shopping cart." },
    { w: "elevator",      pic: "🛗", pos: "noun", kind: "machine", at: "atrium", say: "It's an elevator.",        ex: "The elevator goes up to floor three." },
    // Toy Island (toys)
    { w: "toy robot",     pic: "🤖", pos: "noun", kind: "thing",   at: "toys", say: "It's a toy robot.",          ex: "My brother has a toy robot." },
    { w: "doll",          pic: "🪆", pos: "noun", kind: "thing",   at: "toys", say: "It's a doll.",               ex: "She hugs her doll every night." },
    { w: "toy car",       pic: "🚗", pos: "noun", kind: "thing",   at: "toys", say: "It's a toy car.",            ex: "The toy car is red and fast." },
    { w: "building blocks", pic: "🧱", pos: "noun", kind: "thing", at: "toys", say: "They're building blocks.",   ex: "I build a castle with building blocks." },
    { w: "kite",          pic: "🪁", pos: "noun", kind: "thing",   at: "toys", say: "It's a kite.",               ex: "We fly a kite at the park." },
    // Tech Zone (electronics)
    { w: "tablet",        pic: "📱", pos: "noun", kind: "machine", at: "electronics", say: "It's a tablet.",      ex: "I read stories on my tablet." },
    { w: "smartphone",    pic: "📲", pos: "noun", kind: "machine", at: "electronics", say: "It's a smartphone.",  ex: "My smartphone has a big screen." },
    { w: "speaker",       pic: "🔊", pos: "noun", kind: "machine", at: "electronics", say: "It's a speaker.",     ex: "The speaker plays loud music." },
    { w: "camera",        pic: "📷", pos: "noun", kind: "machine", at: "electronics", say: "It's a camera.",      ex: "I take photos with a camera." },
    { w: "game console",  pic: "🎮", pos: "noun", kind: "machine", at: "electronics", say: "It's a game console.", ex: "Turn off the game console after one hour." },
    // Sport Star (sports)
    { w: "basketball",    pic: "🏀", pos: "noun", kind: "thing",   at: "sports", say: "It's a basketball.",      ex: "I bounce the basketball on the floor." },
    { w: "running shoes", pic: "👟", pos: "noun", kind: "thing",   at: "sports", say: "They're running shoes.",  ex: "These running shoes are light." },
    { w: "tennis racket", pic: "🎾", pos: "noun", kind: "tool",    at: "sports", say: "It's a tennis racket.",   ex: "She hits the ball with a tennis racket." },
    { w: "jump rope",     pic: "🪢", pos: "noun", kind: "tool",    at: "sports", say: "It's a jump rope.",       ex: "I skip with a jump rope every day." },
    { w: "skateboard",    pic: "🛹", pos: "noun", kind: "thing",   at: "sports", say: "It's a skateboard.",      ex: "He rides his skateboard to school." },
    // Food Court (foodcourt)
    { w: "pizza",         pic: "🍕", pos: "noun", kind: "food", at: "foodcourt", say: "It's a pizza.",            ex: "Let’s share a big pizza." },
    { w: "hamburger",     pic: "🍔", pos: "noun", kind: "food", at: "foodcourt", say: "It's a hamburger.",        ex: "The hamburger is hot and tasty." },
    { w: "sushi",         pic: "🍣", pos: "noun", kind: "food", at: "foodcourt", say: "It's sushi.",              ex: "I like sushi with soy sauce." },
    { w: "fried chicken", pic: "🍗", pos: "noun", kind: "food", at: "foodcourt", say: "It's fried chicken.",      ex: "Fried chicken is my favorite." },
    { w: "ice cream",     pic: "🍦", pos: "noun", kind: "food", at: "foodcourt", say: "It's ice cream.",          ex: "I’d like ice cream, please." },
    { w: "french fries",  pic: "🍟", pos: "noun", kind: "food", at: "foodcourt", say: "They're french fries.",    ex: "French fries are crispy and hot." },
    // trần (ceiling)
    { w: "chandelier",    pic: "💡", pos: "noun", kind: "thing", at: "ceiling", say: "It's a chandelier.",      ex: "The chandelier is very bright." },
  ],
  cafe: [
    // quầy pha chế
    { w: "espresso machine", pic: "☕", pos: "noun", kind: "machine", at: "bar", say: "It's an espresso machine.", ex: "The espresso machine makes coffee." },
    { w: "coffee grinder",   pic: "⚙️", pos: "noun", kind: "machine", at: "bar", say: "It's a coffee grinder.",    ex: "The coffee grinder is noisy." },
    { w: "phin filter",      pic: "⏳", pos: "noun", kind: "tool",    at: "bar", say: "It's a phin filter.",       ex: "Vietnamese coffee drips slowly from a phin filter." },
    { w: "coffee beans",     pic: "🫘", pos: "noun", kind: "food",    at: "bar", say: "They're coffee beans.",     ex: "These coffee beans smell good." },
    { w: "cup",              pic: "🍵", pos: "noun", kind: "thing",   at: "bar", say: "It's a cup.",               ex: "A cup of hot tea, please." },
    { w: "mug",              pic: "☕", pos: "noun", kind: "thing",   at: "bar", say: "It's a mug.",               ex: "I drink coffee from a big mug." },
    { w: "milk jug",         pic: "🥛", pos: "noun", kind: "thing",   at: "bar", say: "It's a milk jug.",          ex: "The milk jug is full." },
    { w: "kettle",           pic: "🫖", pos: "noun", kind: "machine", at: "bar", say: "It's a kettle.",            ex: "The water in the kettle is hot." },
    { w: "ice cubes",        pic: "🧊", pos: "noun", kind: "thing",   at: "bar", say: "They're ice cubes.",        ex: "Can I have some ice cubes?" },
    { w: "straw",            pic: "🥤", pos: "noun", kind: "thing",   at: "bar", say: "It's a straw.",             ex: "Can I have a straw, please?" },
    { w: "spoon",            pic: "🥄", pos: "noun", kind: "tool",    at: "bar", say: "It's a spoon.",             ex: "Stir your coffee with a spoon." },
    { w: "tray",             pic: "🍽️", pos: "noun", kind: "thing",   at: "bar", say: "It's a tray.",              ex: "The waiter carries a tray." },
    { w: "napkin",           pic: "🧻", pos: "noun", kind: "thing",   at: "bar", say: "It's a napkin.",            ex: "Here is a napkin for you." },
    { w: "milk tea",         pic: "🧋", pos: "noun", kind: "drink",   at: "bar", say: "It's milk tea.",            ex: "Milk tea is popular in Vietnam." },
    // tủ bánh
    { w: "croissant",        pic: "🥐", pos: "noun", kind: "food",    at: "cake", say: "It's a croissant.",        ex: "I'd like a warm croissant." },
    { w: "cake",             pic: "🍰", pos: "noun", kind: "food",    at: "cake", say: "It's a piece of cake.",    ex: "This cake is soft and sweet." },
    { w: "cupcake",          pic: "🧁", pos: "noun", kind: "food",    at: "cake", say: "It's a cupcake.",          ex: "I love pink cupcakes." },
    { w: "cookie",           pic: "🍪", pos: "noun", kind: "food",    at: "cake", say: "It's a cookie.",           ex: "Can I have a cookie, please?" },
    { w: "doughnut",         pic: "🍩", pos: "noun", kind: "food",    at: "cake", say: "It's a doughnut.",         ex: "The doughnut has sugar on top." },
    // quầy tính tiền
    { w: "cash register",    pic: "🖥️", pos: "noun", kind: "machine", at: "cashier", say: "It's a cash register.", ex: "The money is in the cash register." },
    { w: "card machine",     pic: "💳", pos: "noun", kind: "machine", at: "cashier", say: "It's a card machine.",  ex: "You can pay with the card machine." },
    { w: "receipt",          pic: "🧾", pos: "noun", kind: "thing",   at: "cashier", say: "It's a receipt.",       ex: "Here is your receipt." },
    { w: "tip jar",          pic: "🫙", pos: "noun", kind: "thing",   at: "cashier", say: "It's a tip jar.",       ex: "Put some coins in the tip jar." },
    { w: "menu",             pic: "📋", pos: "noun", kind: "thing",   at: "cashier", say: "It's the menu.",        ex: "Can I see the menu, please?" },
    // kệ tường sau
    { w: "condensed milk",   pic: "🥫", pos: "noun", kind: "food",    at: "shelf", say: "It's condensed milk.",    ex: "Condensed milk is very sweet." },
    { w: "honey",            pic: "🍯", pos: "noun", kind: "food",    at: "shelf", say: "It's honey.",             ex: "I put honey in my tea." },
    { w: "sugar",            pic: "🧂", pos: "noun", kind: "food",    at: "shelf", say: "It's sugar.",             ex: "No sugar, please." },
    { w: "tea leaves",       pic: "🍃", pos: "noun", kind: "food",    at: "shelf", say: "They're tea leaves.",     ex: "We make green tea with tea leaves." },
    { w: "bottle",           pic: "🍾", pos: "noun", kind: "thing",   at: "shelf", say: "It's a bottle.",          ex: "There is juice in the bottle." },
    { w: "glass",            pic: "🥛", pos: "noun", kind: "thing",   at: "shelf", say: "It's a glass.",           ex: "Can I have a glass of water?" },
    { w: "coffee bag",       pic: "🛍️", pos: "noun", kind: "thing",   at: "shelf", say: "It's a bag of coffee.",   ex: "This bag of coffee is heavy." },
    // quầy gỗ cạnh cửa kính
    { w: "stool",            pic: "🪑", pos: "noun", kind: "furniture", at: "window", say: "It's a stool.",        ex: "Sit on the stool by the window." },
    { w: "laptop",           pic: "💻", pos: "noun", kind: "machine", at: "window", say: "It's a laptop.",         ex: "He works on his laptop." },
    { w: "notebook",         pic: "📓", pos: "noun", kind: "thing",   at: "window", say: "It's a notebook.",       ex: "I write new words in my notebook." },
    { w: "headphones",       pic: "🎧", pos: "noun", kind: "thing",   at: "window", say: "They're headphones.",    ex: "She listens to music with headphones." },
    { w: "phone charger",    pic: "🔌", pos: "noun", kind: "thing",   at: "window", say: "It's a phone charger.",  ex: "Can I borrow your phone charger?" },
    { w: "wifi password",    pic: "📶", pos: "noun", kind: "thing",   at: "window", say: "It's the wifi password.", ex: "What's the wifi password?" },
    // góc sofa
    { w: "sofa",             pic: "🛋️", pos: "noun", kind: "furniture", at: "sofa", say: "It's a sofa.",           ex: "This sofa is very comfortable." },
    { w: "cushion",          pic: "🟧", pos: "noun", kind: "thing",   at: "sofa", say: "It's a cushion.",          ex: "The cushion is soft." },
    { w: "board game",       pic: "🎲", pos: "noun", kind: "thing",   at: "sofa", say: "It's a board game.",       ex: "Let's play a board game!" },
    { w: "newspaper",        pic: "📰", pos: "noun", kind: "thing",   at: "sofa", say: "It's a newspaper.",        ex: "My grandpa reads the newspaper." },
    { w: "book",             pic: "📖", pos: "noun", kind: "thing",   at: "sofa", say: "It's a book.",             ex: "This book is interesting." },
    { w: "candle",           pic: "🕯️", pos: "noun", kind: "thing",   at: "sofa", say: "It's a candle.",           ex: "There is a candle on the table." },
    // góc cây
    { w: "succulent",        pic: "🌵", pos: "noun", kind: "plant",   at: "plants", say: "It's a succulent.",      ex: "A succulent needs very little water." },
    { w: "terrarium",        pic: "🫙", pos: "noun", kind: "plant",   at: "plants", say: "It's a terrarium.",      ex: "There is a tiny garden in the terrarium." },
    { w: "potted plant",     pic: "🪴", pos: "noun", kind: "plant",   at: "plants", say: "It's a potted plant.",   ex: "Water the potted plant every week." },
    { w: "watering can",     pic: "🚿", pos: "noun", kind: "tool",    at: "plants", say: "It's a watering can.",   ex: "Fill the watering can with water." },
    { w: "seeds",            pic: "🌱", pos: "noun", kind: "plant",   at: "plants", say: "They're seeds.",         ex: "Plant the seeds in the soil." },
    { w: "flower",           pic: "🌸", pos: "noun", kind: "plant",   at: "plants", say: "It's a flower.",         ex: "What a beautiful flower!" },
    { w: "price tag",        pic: "🏷️", pos: "noun", kind: "thing",   at: "plants", say: "It's a price tag.",      ex: "Look at the price tag." },
    // trần
    { w: "light bulb",       pic: "💡", pos: "noun", kind: "thing",   at: "ceiling", say: "It's a light bulb.",    ex: "The light bulbs are bright." },
    { w: "hanging plant",    pic: "🌿", pos: "noun", kind: "plant",   at: "ceiling", say: "It's a hanging plant.", ex: "The hanging plants are green." },
    { w: "glass roof",       pic: "🪟", pos: "noun", kind: "thing",   at: "ceiling", say: "It's a glass roof.",    ex: "I can see the sky through the glass roof." },
    // lối vào
    { w: "air conditioner",  pic: "❄️", pos: "noun", kind: "machine", at: "door", say: "It's an air conditioner.", ex: "The air conditioner keeps the room cool." },
    { w: "umbrella",         pic: "☂️", pos: "noun", kind: "thing",   at: "door", say: "It's an umbrella.",        ex: "Take an umbrella. It's raining." },
    { w: "doormat",          pic: "🟫", pos: "noun", kind: "thing",   at: "door", say: "It's a doormat.",          ex: "Wipe your shoes on the doormat." },
    { w: "trash can",        pic: "🗑️", pos: "noun", kind: "thing",   at: "door", say: "It's a trash can.",        ex: "Put your cup in the trash can." },
    { w: "open sign",        pic: "🪧", pos: "noun", kind: "thing",   at: "door", say: "It's an open sign.",       ex: "The sign says the cafe is open." }
  ],
  post: [
    // quầy giao dịch (2 bên)
    { w: "stamp",            pic: "📮", pos: "noun", kind: "thing",   at: "counter", say: "It's a stamp.",         ex: "I need a stamp for this letter." },
    { w: "envelope",         pic: "✉️", pos: "noun", kind: "thing",   at: "counter", say: "It's an envelope.",     ex: "Put the letter in the envelope." },
    { w: "letter",           pic: "💌", pos: "noun", kind: "thing",   at: "counter", say: "It's a letter.",        ex: "I'm writing a letter to my grandma." },
    { w: "parcel",           pic: "📦", pos: "noun", kind: "thing",   at: "counter", say: "It's a parcel.",        ex: "This parcel is heavy." },
    { w: "scale",            pic: "⚖️", pos: "noun", kind: "machine", at: "counter", say: "It's a scale.",         ex: "Put the parcel on the scale." },
    { w: "form",             pic: "📝", pos: "noun", kind: "thing",   at: "counter", say: "It's a form.",          ex: "Please fill in this form." },
    { w: "pen",              pic: "🖊️", pos: "noun", kind: "tool",    at: "counter", say: "It's a pen.",           ex: "Can I borrow a pen?" },
    { w: "tape",             pic: "🩹", pos: "noun", kind: "tool",    at: "counter", say: "It's tape.",            ex: "Close the box with tape." },
    { w: "scissors",         pic: "✂️", pos: "noun", kind: "tool",    at: "counter", say: "They're scissors.",     ex: "Cut the paper with scissors." },
    { w: "rubber stamp",     pic: "🔖", pos: "noun", kind: "tool",    at: "counter", say: "It's a rubber stamp.",  ex: "The clerk uses a rubber stamp." },
    { w: "glue",             pic: "🧴", pos: "noun", kind: "thing",   at: "counter", say: "It's glue.",            ex: "Use glue to stick the stamp." },
    { w: "address label",    pic: "🏷️", pos: "noun", kind: "thing",   at: "counter", say: "It's an address label.", ex: "Write the address on the label." },
    { w: "cardboard box",    pic: "📦", pos: "noun", kind: "thing",   at: "counter", say: "It's a cardboard box.", ex: "I need a big cardboard box." },
    { w: "queue ticket",     pic: "🎫", pos: "noun", kind: "thing",   at: "counter", say: "It's a queue ticket.",  ex: "Take a queue ticket and wait." },
    // quầy lưu niệm giữa sảnh
    { w: "postcard",         pic: "🏞️", pos: "noun", kind: "thing",   at: "kiosk", say: "It's a postcard.",        ex: "I'm sending a postcard to my friend." },
    { w: "souvenir",         pic: "🎁", pos: "noun", kind: "thing",   at: "kiosk", say: "It's a souvenir.",        ex: "I bought a souvenir for my mom." },
    { w: "keychain",         pic: "🔑", pos: "noun", kind: "thing",   at: "kiosk", say: "It's a keychain.",        ex: "This keychain is cute." },
    { w: "fridge magnet",    pic: "🧲", pos: "noun", kind: "thing",   at: "kiosk", say: "It's a fridge magnet.",   ex: "I collect fridge magnets." },
    { w: "conical hat",      pic: "👒", pos: "noun", kind: "thing",   at: "kiosk", say: "It's a conical hat.",     ex: "A conical hat is called non la in Vietnam." },
    { w: "calendar",         pic: "📅", pos: "noun", kind: "thing",   at: "kiosk", say: "It's a calendar.",        ex: "Look at the calendar. Today is Monday." },
    // ghế chờ
    { w: "bench",            pic: "🪑", pos: "noun", kind: "furniture", at: "bench", say: "It's a bench.",         ex: "Let's sit on the bench and wait." },
    { w: "newspaper",        pic: "📰", pos: "noun", kind: "thing",   at: "bench", say: "It's a newspaper.",       ex: "He reads the newspaper." },
    { w: "backpack",         pic: "🎒", pos: "noun", kind: "thing",   at: "bench", say: "It's a backpack.",        ex: "My backpack is on the bench." },
    { w: "potted plant",     pic: "🪴", pos: "noun", kind: "plant",   at: "bench", say: "It's a potted plant.",    ex: "There is a big plant next to the bench." },
    // tường cuối sảnh
    { w: "clock",            pic: "🕰️", pos: "noun", kind: "thing",   at: "wall", say: "It's a clock.",            ex: "The clock says ten o'clock." },
    { w: "map",              pic: "🗺️", pos: "noun", kind: "thing",   at: "wall", say: "It's a map.",              ex: "Look at the old map of the city." },
    { w: "world map",        pic: "🌏", pos: "noun", kind: "thing",   at: "wall", say: "It's a world map.",        ex: "Find Vietnam on the world map." },
    // buồng điện thoại
    { w: "phone booth",      pic: "☎️", pos: "noun", kind: "furniture", at: "booth", say: "It's a phone booth.",   ex: "You can call from the phone booth." },
    { w: "telephone",        pic: "📞", pos: "noun", kind: "machine", at: "booth", say: "It's a telephone.",       ex: "The old telephone still works." },
    { w: "phone card",       pic: "💳", pos: "noun", kind: "thing",   at: "booth", say: "It's a phone card.",      ex: "Buy a phone card to make a call." },
    // bàn viết thư
    { w: "desk",             pic: "🗄️", pos: "noun", kind: "furniture", at: "desk", say: "It's a desk.",           ex: "The letter writer sits at his desk." },
    { w: "magnifying glass", pic: "🔍", pos: "noun", kind: "tool",    at: "desk", say: "It's a magnifying glass.", ex: "Use a magnifying glass to read small words." },
    { w: "ink",              pic: "🖋️", pos: "noun", kind: "thing",   at: "desk", say: "It's ink.",                ex: "He writes with blue ink." },
    { w: "dictionary",       pic: "📕", pos: "noun", kind: "thing",   at: "desk", say: "It's a dictionary.",       ex: "Look up the word in the dictionary." },
    { w: "glasses",          pic: "👓", pos: "noun", kind: "thing",   at: "desk", say: "They're glasses.",         ex: "Grandpa wears glasses to read." },
    // lối vào, trần
    { w: "mailbox",          pic: "📫", pos: "noun", kind: "thing",   at: "door", say: "It's a mailbox.",          ex: "Put your letter in the mailbox." },
    { w: "ATM",              pic: "🏧", pos: "noun", kind: "machine", at: "door", say: "It's an ATM.",             ex: "I take money from the ATM." },
    { w: "fan",              pic: "🌪️", pos: "noun", kind: "machine", at: "ceiling", say: "It's a fan.",           ex: "The fan keeps us cool." },
    { w: "lamp",             pic: "💡", pos: "noun", kind: "thing",   at: "ceiling", say: "It's a lamp.",          ex: "The lamps hang from the ceiling." },
    { w: "arch",             pic: "🌉", pos: "noun", kind: "thing",   at: "ceiling", say: "It's an arch.",         ex: "The green arches are very old." }
  ],
  library: [
    // quầy thủ thư (giữa phòng)
    { w: "library card",     pic: "🪪", pos: "noun", kind: "thing",     at: "desk", say: "It's a library card.",   ex: "Show your library card, please." },
    { w: "stamp pad",        pic: "🟦", pos: "noun", kind: "tool",      at: "desk", say: "It's a stamp pad.",      ex: "She uses the stamp pad every day." },
    { w: "computer",         pic: "🖥️", pos: "noun", kind: "machine",   at: "desk", say: "It's a computer.",       ex: "Search for books on the computer." },
    { w: "scanner",          pic: "📠", pos: "noun", kind: "machine",   at: "desk", say: "It's a scanner.",        ex: "The scanner reads the barcode." },
    { w: "bell",             pic: "🛎️", pos: "noun", kind: "thing",     at: "desk", say: "It's a bell.",           ex: "Ring the bell for help." },
    { w: "return box",       pic: "📥", pos: "noun", kind: "thing",     at: "desk", say: "It's a return box.",     ex: "Put old books in the return box." },
    // bàn đọc
    { w: "desk lamp",        pic: "💡", pos: "noun", kind: "thing",     at: "table", say: "It's a desk lamp.",     ex: "Turn on the desk lamp." },
    { w: "sticky note",      pic: "🗒️", pos: "noun", kind: "thing",     at: "table", say: "It's a sticky note.",   ex: "Write the page number on a sticky note." },
    { w: "pencil",           pic: "✏️", pos: "noun", kind: "tool",      at: "table", say: "It's a pencil.",        ex: "Can I borrow your pencil?" },
    { w: "eraser",           pic: "🧽", pos: "noun", kind: "tool",      at: "table", say: "It's an eraser.",       ex: "I need an eraser." },
    { w: "ruler",            pic: "📏", pos: "noun", kind: "tool",      at: "table", say: "It's a ruler.",          ex: "Draw a line with a ruler." },
    { w: "bookmark",         pic: "🔖", pos: "noun", kind: "thing",     at: "table", say: "It's a bookmark.",      ex: "Put a bookmark in your book." },
    { w: "storybook",        pic: "📖", pos: "noun", kind: "thing",     at: "table", say: "It's a storybook.",     ex: "This storybook is about a brave cat." },
    { w: "bookend",          pic: "🧱", pos: "noun", kind: "thing",     at: "table", say: "It's a bookend.",       ex: "The bookend holds the books up." },
    // kệ sách sát tường
    { w: "bookshelf",        pic: "📚", pos: "noun", kind: "furniture", at: "shelf", say: "It's a bookshelf.",     ex: "The bookshelf is full of books." },
    { w: "novel",            pic: "📗", pos: "noun", kind: "thing",     at: "shelf", say: "It's a novel.",         ex: "This novel is very exciting." },
    { w: "comic book",       pic: "💥", pos: "noun", kind: "thing",     at: "shelf", say: "It's a comic book.",    ex: "Kids love comic books." },
    { w: "encyclopedia",     pic: "📘", pos: "noun", kind: "thing",     at: "shelf", say: "It's an encyclopedia.", ex: "The encyclopedia has many facts." },
    { w: "atlas",            pic: "🗺️", pos: "noun", kind: "thing",     at: "shelf", say: "It's an atlas.",        ex: "Find Vietnam in the atlas." },
    { w: "magazine",         pic: "📰", pos: "noun", kind: "thing",     at: "shelf", say: "It's a magazine.",      ex: "I read a science magazine." },
    { w: "cookbook",         pic: "🍳", pos: "noun", kind: "thing",     at: "shelf", say: "It's a cookbook.",      ex: "Mom found a recipe in the cookbook." },
    { w: "picture book",     pic: "🖼️", pos: "noun", kind: "thing",     at: "shelf", say: "It's a picture book.",  ex: "My little sister likes picture books." },
    { w: "ladder",           pic: "🪜", pos: "noun", kind: "tool",      at: "shelf", say: "It's a ladder.",        ex: "Use the ladder for the top shelf." },
    { w: "globe",            pic: "🌍", pos: "noun", kind: "thing",     at: "shelf", say: "It's a globe.",         ex: "Spin the globe and find Japan." },
    // ban công tầng trên
    { w: "railing",          pic: "🚧", pos: "noun", kind: "thing",     at: "gallery", say: "It's a railing.",     ex: "Hold the railing on the stairs." },
    { w: "old book",         pic: "📜", pos: "noun", kind: "thing",     at: "gallery", say: "It's an old book.",   ex: "This old book is 200 years old." },
    { w: "statue",           pic: "🗿", pos: "noun", kind: "thing",     at: "gallery", say: "It's a statue.",      ex: "There is a statue of a writer." },
    { w: "poster",           pic: "🪧", pos: "noun", kind: "thing",     at: "gallery", say: "It's a poster.",      ex: "The poster says “Quiet, please”." },
    // trần, cửa
    { w: "dome",             pic: "⛪", pos: "noun", kind: "thing",     at: "ceiling", say: "It's a dome.",        ex: "The library has a big dome." },
    { w: "skylight",         pic: "🪟", pos: "noun", kind: "thing",     at: "ceiling", say: "It's a skylight.",    ex: "Light comes in through the skylight." },
    { w: "quiet sign",       pic: "🤫", pos: "noun", kind: "thing",     at: "door", say: "It's a quiet sign.",     ex: "The sign says: Be quiet!" },
    { w: "locker",           pic: "🔐", pos: "noun", kind: "furniture", at: "door", say: "It's a locker.",         ex: "Leave your bag in the locker." }
  ],
  bank: [
    // quầy giao dịch
    { w: "cash",             pic: "💵", pos: "noun", kind: "thing",     at: "counter", say: "It's cash.",           ex: "Do you pay by cash or card?" },
    { w: "coin",             pic: "🪙", pos: "noun", kind: "thing",     at: "counter", say: "It's a coin.",         ex: "I have three coins." },
    { w: "bank statement",   pic: "🧾", pos: "noun", kind: "thing",     at: "counter", say: "It's a bank statement.", ex: "My bank statement shows my money." },
    { w: "passbook",         pic: "📒", pos: "noun", kind: "thing",     at: "counter", say: "It's a passbook.",      ex: "Grandma keeps her passbook safe." },
    { w: "calculator",       pic: "🧮", pos: "noun", kind: "machine",   at: "counter", say: "It's a calculator.",   ex: "She adds the numbers on a calculator." },
    { w: "money counter",    pic: "🎰", pos: "noun", kind: "machine",   at: "counter", say: "It's a money counter.", ex: "The money counter is very fast." },
    { w: "card reader",      pic: "📟", pos: "noun", kind: "machine",   at: "counter", say: "It's a card reader.",  ex: "Put your card in the card reader." },
    { w: "deposit slip",     pic: "📝", pos: "noun", kind: "thing",     at: "counter", say: "It's a deposit slip.",  ex: "Fill in a deposit slip, please." },
    { w: "signature",        pic: "✍️", pos: "noun", kind: "thing",     at: "counter", say: "It's a signature.",    ex: "Write your signature here." },
    // tủ trưng bày tiền xưa (2 bên)
    { w: "banknote",         pic: "💴", pos: "noun", kind: "thing",     at: "display", say: "It's a banknote.",     ex: "This banknote is very old." },
    { w: "gold bar",         pic: "🥇", pos: "noun", kind: "thing",     at: "display", say: "It's a gold bar.",     ex: "A gold bar is very heavy." },
    { w: "piggy bank",       pic: "🐷", pos: "noun", kind: "thing",     at: "display", say: "It's a piggy bank.",   ex: "I put coins in my piggy bank." },
    { w: "wallet",           pic: "👛", pos: "noun", kind: "thing",     at: "display", say: "It's a wallet.",       ex: "My wallet is in my bag." },
    { w: "credit card",      pic: "💳", pos: "noun", kind: "thing",     at: "display", say: "It's a credit card.",  ex: "Can I pay by credit card?" },
    { w: "cheque",           pic: "🗒️", pos: "noun", kind: "thing",     at: "display", say: "It's a cheque.",       ex: "People used cheques in the past." },
    { w: "dollar",           pic: "💲", pos: "noun", kind: "thing",     at: "display", say: "It's a dollar.",       ex: "I want to change dollars to dong." },
    { w: "treasure chest",   pic: "💰", pos: "noun", kind: "thing",     at: "display", say: "It's a treasure chest.", ex: "The treasure chest is full of gold." },
    // khu chờ, ATM
    { w: "brochure",         pic: "📄", pos: "noun", kind: "thing",     at: "waiting", say: "It's a brochure.",     ex: "Take a brochure about saving money." },
    { w: "screen",           pic: "📺", pos: "noun", kind: "machine",   at: "waiting", say: "It's a screen.",       ex: "Look at the number on the screen." },
    { w: "water dispenser",  pic: "🚰", pos: "noun", kind: "machine",   at: "waiting", say: "It's a water dispenser.", ex: "Get a cup from the water dispenser." },
    { w: "plant",            pic: "🪴", pos: "noun", kind: "plant",     at: "waiting", say: "It's a plant.",        ex: "Water the plant every week." },
    { w: "ATM",              pic: "🏧", pos: "noun", kind: "machine",   at: "atm", say: "It's an ATM.",             ex: "I get money from the ATM." },
    { w: "bank card",        pic: "💳", pos: "noun", kind: "thing",     at: "atm", say: "It's a bank card.",        ex: "Insert your bank card." },
    { w: "keypad",           pic: "🔢", pos: "noun", kind: "thing",     at: "atm", say: "It's a keypad.",           ex: "Type your PIN on the keypad." },
    // phòng két, trần, cửa
    { w: "safe",             pic: "🗄️", pos: "noun", kind: "thing",     at: "vault", say: "It's a safe.",           ex: "The money is in the safe." },
    { w: "key",              pic: "🔑", pos: "noun", kind: "thing",     at: "vault", say: "It's a key.",            ex: "Don't lose your key." },
    { w: "lock",             pic: "🔒", pos: "noun", kind: "thing",     at: "vault", say: "It's a lock.",           ex: "The door has a big lock." },
    { w: "security camera",  pic: "📹", pos: "noun", kind: "machine",   at: "ceiling", say: "It's a security camera.", ex: "The security camera is always on." },
    { w: "glass ceiling",    pic: "🪟", pos: "noun", kind: "thing",     at: "ceiling", say: "It's a glass ceiling.", ex: "The glass ceiling is orange and yellow." },
    { w: "column",           pic: "🏛️", pos: "noun", kind: "thing",     at: "wall", say: "It's a column.",          ex: "The column is made of stone." },
    { w: "logo",             pic: "🟢", pos: "noun", kind: "thing",     at: "wall", say: "It's the bank's logo.",   ex: "The bank's logo is green." },
    { w: "exchange rate",    pic: "💱", pos: "noun", kind: "thing",     at: "wall", say: "It's an exchange rate board.", ex: "Check the exchange rate first." },
    { w: "security gate",    pic: "🚪", pos: "noun", kind: "thing",     at: "door", say: "It's a security gate.",   ex: "Walk through the security gate." },
    { w: "rope barrier",     pic: "🪢", pos: "noun", kind: "thing",     at: "door", say: "It's a rope barrier.",    ex: "Please wait behind the rope barrier." }
  ],
  museum: [
    // sảnh chính
    { w: "ticket", pic: "🎟️", pos: "noun", kind: "thing", at: "lobby", say: "It's a ticket.", ex: "One ticket for the museum, please." },
    { w: "museum map", pic: "🗺️", pos: "noun", kind: "thing", at: "lobby", say: "It's a museum map.", ex: "Look at the museum map to find the dinosaurs." },
    { w: "audio guide", pic: "🎧", pos: "noun", kind: "machine", at: "lobby", say: "It's an audio guide.", ex: "The audio guide tells you about each room." },
    { w: "donation box", pic: "🗳️", pos: "noun", kind: "thing", at: "lobby", say: "It's a donation box.", ex: "Put a coin in the donation box." },
    { w: "keyring", pic: "🔑", pos: "noun", kind: "thing", at: "shop", say: "It's a keyring.", ex: "I bought a dinosaur keyring." },
    { w: "toy dinosaur", pic: "🦖", pos: "noun", kind: "thing", at: "shop", say: "It's a toy dinosaur.", ex: "My brother loves his toy dinosaur." },
    { w: "snow globe", pic: "🔮", pos: "noun", kind: "thing", at: "shop", say: "It's a snow globe.", ex: "Shake the snow globe!" },
    { w: "tote bag", pic: "👜", pos: "noun", kind: "thing", at: "shop", say: "It's a tote bag.", ex: "Put your books in the tote bag." },
    // khu khủng long
    { w: "skeleton", pic: "💀", pos: "noun", kind: "thing", at: "dino", say: "It's a skeleton.", ex: "This skeleton is very big." },
    { w: "T. rex", pic: "🦖", pos: "noun", kind: "thing", at: "dino", say: "It's a T. rex.", ex: "The T. rex had very big teeth." },
    { w: "long-necked dinosaur", pic: "🦕", pos: "noun", kind: "thing", at: "dino", say: "It's a long-necked dinosaur.", ex: "The long-necked dinosaur ate leaves." },
    { w: "skull", pic: "💀", pos: "noun", kind: "thing", at: "dino", say: "It's a skull.", ex: "This skull has three horns." },
    { w: "claw", pic: "🦅", pos: "noun", kind: "thing", at: "dino", say: "It's a claw.", ex: "The dinosaur had sharp claws." },
    { w: "tooth", pic: "🦷", pos: "noun", kind: "thing", at: "dino", say: "It's a tooth.", ex: "This tooth is as long as my hand." },
    { w: "fossil", pic: "🪨", pos: "noun", kind: "thing", at: "fossil", say: "It's a fossil.", ex: "Fossils are millions of years old." },
    { w: "dinosaur egg", pic: "🥚", pos: "noun", kind: "thing", at: "fossil", say: "It's a dinosaur egg.", ex: "The dinosaur egg is very old." },
    { w: "nest", pic: "🪺", pos: "noun", kind: "thing", at: "fossil", say: "It's a nest.", ex: "There are four eggs in the nest." },
    { w: "footprint", pic: "👣", pos: "noun", kind: "thing", at: "fossil", say: "It's a footprint.", ex: "Look at this huge footprint!" },
    { w: "amber", pic: "🟠", pos: "noun", kind: "thing", at: "fossil", say: "It's amber.", ex: "There is a tiny insect in the amber." },
    { w: "ammonite", pic: "🐚", pos: "noun", kind: "thing", at: "fossil", say: "It's an ammonite.", ex: "An ammonite is a sea animal fossil." },
    { w: "meteorite", pic: "☄️", pos: "noun", kind: "thing", at: "fossil", say: "It's a meteorite.", ex: "A meteorite is a rock from space." },
    { w: "brush", pic: "🖌️", pos: "noun", kind: "tool", at: "fossil", say: "It's a brush.", ex: "Scientists clean fossils with a brush." },
    // khu điêu khắc, cổ vật
    { w: "sculpture", pic: "🗿", pos: "noun", kind: "thing", at: "statue", say: "It's a sculpture.", ex: "This sculpture shows a man with his arm up." },
    { w: "marble", pic: "🤍", pos: "noun", kind: "thing", at: "statue", say: "It's marble.", ex: "This statue is made of marble." },
    { w: "horse statue", pic: "🐎", pos: "noun", kind: "thing", at: "statue", say: "It's a horse statue.", ex: "The horse statue looks strong." },
    { w: "lion statue", pic: "🦁", pos: "noun", kind: "thing", at: "statue", say: "It's a lion statue.", ex: "A lion statue guards the door." },
    { w: "bust", pic: "👤", pos: "noun", kind: "thing", at: "statue", say: "It's a bust.", ex: "A bust shows only the head and shoulders." },
    { w: "pedestal", pic: "🏛️", pos: "noun", kind: "thing", at: "statue", say: "It's a pedestal.", ex: "The statue stands on a pedestal." },
    { w: "tree", pic: "🌳", pos: "noun", kind: "plant", at: "statue", say: "It's a tree.", ex: "There are two trees in the courtyard." },
    { w: "vase", pic: "🏺", pos: "noun", kind: "thing", at: "antique", say: "It's a vase.", ex: "This vase is 2,000 years old." },
    { w: "bronze drum", pic: "🥁", pos: "noun", kind: "thing", at: "antique", say: "It's a bronze drum.", ex: "The Dong Son bronze drum is from Vietnam." },
    { w: "sword", pic: "🗡️", pos: "noun", kind: "thing", at: "antique", say: "It's a sword.", ex: "The king had a golden sword." },
    { w: "shield", pic: "🛡️", pos: "noun", kind: "thing", at: "antique", say: "It's a shield.", ex: "Soldiers used a shield." },
    { w: "crown", pic: "👑", pos: "noun", kind: "thing", at: "antique", say: "It's a crown.", ex: "The queen wore a crown." },
    { w: "suit of armour", pic: "🤺", pos: "noun", kind: "thing", at: "antique", say: "It's a suit of armour.", ex: "Knights wore a suit of armour." },
    { w: "golden mask", pic: "🎭", pos: "noun", kind: "thing", at: "antique", say: "It's a golden mask.", ex: "The golden mask is shiny." },
    { w: "clay pot", pic: "🫙", pos: "noun", kind: "thing", at: "antique", say: "It's a clay pot.", ex: "People cooked rice in a clay pot." },
    // khu tranh
    { w: "painting", pic: "🖼️", pos: "noun", kind: "thing", at: "painting", say: "It's a painting.", ex: "I like this painting of the sea." },
    { w: "frame", pic: "🟨", pos: "noun", kind: "thing", at: "painting", say: "It's a frame.", ex: "The painting has a gold frame." },
    { w: "portrait", pic: "👩", pos: "noun", kind: "thing", at: "painting", say: "It's a portrait.", ex: "A portrait is a painting of a person." },
    { w: "landscape", pic: "🏞️", pos: "noun", kind: "thing", at: "painting", say: "It's a landscape.", ex: "This landscape shows rice fields." },
    { w: "still life", pic: "🌻", pos: "noun", kind: "thing", at: "painting", say: "It's a still life.", ex: "A still life shows flowers or fruit." },
    { w: "night sky", pic: "🌌", pos: "noun", kind: "thing", at: "painting", say: "It's a night sky.", ex: "Van Gogh painted the night sky." },
    { w: "masterpiece", pic: "⭐", pos: "noun", kind: "thing", at: "painting", say: "It's a masterpiece.", ex: "The Mona Lisa is a masterpiece." },
    { w: "label", pic: "🏷️", pos: "noun", kind: "thing", at: "painting", say: "It's a label.", ex: "Read the label to find the artist's name." },
    { w: "easel", pic: "🪧", pos: "noun", kind: "tool", at: "studio", say: "It's an easel.", ex: "Put the canvas on the easel." },
    { w: "palette", pic: "🎨", pos: "noun", kind: "tool", at: "studio", say: "It's a palette.", ex: "Mix the colours on the palette." },
    { w: "paintbrush", pic: "🖌️", pos: "noun", kind: "tool", at: "studio", say: "It's a paintbrush.", ex: "Dip the paintbrush in blue paint." },
    { w: "canvas", pic: "⬜", pos: "noun", kind: "thing", at: "studio", say: "It's a canvas.", ex: "The artist paints on a canvas." },
    { w: "sketchbook", pic: "📒", pos: "noun", kind: "thing", at: "studio", say: "It's a sketchbook.", ex: "She draws statues in her sketchbook." },
    { w: "velvet rope", pic: "🟥", pos: "noun", kind: "thing", at: "studio", say: "It's a velvet rope.", ex: "Don't cross the velvet rope." },
    { w: "spotlight", pic: "🔦", pos: "noun", kind: "machine", at: "studio", say: "It's a spotlight.", ex: "The spotlight shines on the painting." },
    // khu khoa học, vũ trụ
    { w: "planet Earth", pic: "🌍", pos: "noun", kind: "thing", at: "space", say: "It's planet Earth.", ex: "We live on planet Earth." },
    { w: "rocket", pic: "🚀", pos: "noun", kind: "machine", at: "space", say: "It's a rocket.", ex: "The rocket flies to the Moon." },
    { w: "astronaut", pic: "👨‍🚀", pos: "noun", kind: "thing", at: "space", say: "It's an astronaut.", ex: "An astronaut works in space." },
    { w: "space station", pic: "🛰️", pos: "noun", kind: "machine", at: "space", say: "It's a space station.", ex: "Astronauts live on a space station." },
    { w: "Saturn", pic: "🪐", pos: "noun", kind: "thing", at: "space", say: "It's Saturn.", ex: "Saturn has beautiful rings." },
    { w: "moon", pic: "🌕", pos: "noun", kind: "thing", at: "space", say: "It's the moon.", ex: "The moon is bright tonight." },
    { w: "star map", pic: "✨", pos: "noun", kind: "thing", at: "space", say: "It's a star map.", ex: "Find the Big Dipper on the star map." },
    { w: "airplane", pic: "✈️", pos: "noun", kind: "machine", at: "space", say: "It's an airplane.", ex: "The airplane flies over the clouds." },
    { w: "microscope", pic: "🔬", pos: "noun", kind: "machine", at: "lab", say: "It's a microscope.", ex: "Look at the cells with a microscope." },
    { w: "robot", pic: "🤖", pos: "noun", kind: "machine", at: "lab", say: "It's a robot.", ex: "The robot can say hello." },
    { w: "magnet", pic: "🧲", pos: "noun", kind: "tool", at: "lab", say: "It's a magnet.", ex: "A magnet picks up nails." },
    { w: "DNA model", pic: "🧬", pos: "noun", kind: "thing", at: "lab", say: "It's a DNA model.", ex: "DNA is inside every living thing." },
    { w: "test tube", pic: "🧪", pos: "noun", kind: "tool", at: "lab", say: "It's a test tube.", ex: "The test tube has blue water." },
    { w: "volcano model", pic: "🌋", pos: "noun", kind: "thing", at: "lab", say: "It's a volcano model.", ex: "The volcano model can erupt!" },
    { w: "telescope", pic: "🔭", pos: "noun", kind: "machine", at: "lab", say: "It's a telescope.", ex: "I can see stars with a telescope." },
    { w: "Tesla coil", pic: "⚡", pos: "noun", kind: "machine", at: "lab", say: "It's a Tesla coil.", ex: "A Tesla coil makes big sparks." }
  ],
  townhall: [
    // sảnh (lobby)
    { w: "reception desk",   pic: "🛎️", pos: "noun", kind: "furniture", at: "lobby", say: "It's a reception desk.",   ex: "Ask at the reception desk." },
    { w: "flag",             pic: "🚩", pos: "noun", kind: "thing",     at: "lobby", say: "It's a flag.",             ex: "The flag is red and yellow." },
    { w: "city map",         pic: "🗺️", pos: "noun", kind: "thing",     at: "lobby", say: "It's a city map.",         ex: "Look at the city map to find the park." },
    { w: "city model",       pic: "🏙️", pos: "noun", kind: "thing",     at: "lobby", say: "It's a city model.",       ex: "The city model shows every building." },
    { w: "welcome sign",     pic: "🪧", pos: "noun", kind: "thing",     at: "lobby", say: "It's a welcome sign.",     ex: "The welcome sign is near the door." },
    { w: "visitor badge",    pic: "🪪", pos: "noun", kind: "thing",     at: "lobby", say: "It's a visitor badge.",    ex: "Wear your visitor badge, please." },
    // quầy dịch vụ (counter)
    { w: "ticket dispenser", pic: "🎫", pos: "noun", kind: "machine",   at: "counter", say: "It's a ticket dispenser.", ex: "Take a number from the ticket dispenser." },
    { w: "ID card",          pic: "🪪", pos: "noun", kind: "thing",     at: "counter", say: "It's an ID card.",         ex: "Show your ID card, please." },
    { w: "application form", pic: "📄", pos: "noun", kind: "thing",     at: "counter", say: "It's an application form.", ex: "Fill in the application form." },
    { w: "paper clip",       pic: "📎", pos: "noun", kind: "tool",      at: "counter", say: "It's a paper clip.",       ex: "Use a paper clip to hold the papers." },
    { w: "folder",           pic: "📁", pos: "noun", kind: "thing",     at: "counter", say: "It's a folder.",           ex: "The papers are in a blue folder." },
    { w: "printer",          pic: "🖨️", pos: "noun", kind: "machine",   at: "counter", say: "It's a printer.",          ex: "The printer makes copies fast." },
    // bảng nhiệm vụ, thông báo (board)
    { w: "notice board",     pic: "📋", pos: "noun", kind: "furniture", at: "board", say: "It's a notice board.",     ex: "Read the news on the notice board." },
    { w: "notice",           pic: "📢", pos: "noun", kind: "thing",     at: "board", say: "It's a notice.",           ex: "There is a notice about the park." },
    { w: "pushpin",          pic: "📌", pos: "noun", kind: "tool",      at: "board", say: "It's a pushpin.",          ex: "Put the poster up with a pushpin." },
    { w: "recycling bin",    pic: "♻️", pos: "noun", kind: "thing",     at: "board", say: "It's a recycling bin.",    ex: "Put the bottles in the recycling bin." },
    { w: "broom",            pic: "🧹", pos: "noun", kind: "tool",      at: "board", say: "It's a broom.",            ex: "Use a broom to clean the street." },
    { w: "shovel",           pic: "🪏", pos: "noun", kind: "tool",      at: "board", say: "It's a shovel.",           ex: "Dig a hole with a shovel to plant a tree." },
    // phòng họp (meeting)
    { w: "microphone",       pic: "🎤", pos: "noun", kind: "machine",   at: "meeting", say: "It's a microphone.",     ex: "Speak into the microphone, please." },
    { w: "gavel",            pic: "🔨", pos: "noun", kind: "tool",      at: "meeting", say: "It's a gavel.",          ex: "The leader uses a gavel." },
    { w: "long table",       pic: "🪑", pos: "noun", kind: "furniture", at: "meeting", say: "It's a long table.",     ex: "We sit at the long table." },
    { w: "ballot box",       pic: "🗳️", pos: "noun", kind: "thing",     at: "meeting", say: "It's a ballot box.",     ex: "Put your vote in the ballot box." },
    { w: "name card",        pic: "📇", pos: "noun", kind: "thing",     at: "meeting", say: "It's a name card.",      ex: "Put your name card on the table." },
    { w: "projector",        pic: "📽️", pos: "noun", kind: "machine",   at: "meeting", say: "It's a projector.",      ex: "The projector shows the new park plan." },
    // văn phòng (office)
    { w: "file cabinet",     pic: "🗄️", pos: "noun", kind: "furniture", at: "office", say: "It's a file cabinet.",    ex: "The files are in the file cabinet." },
    { w: "office chair",     pic: "💺", pos: "noun", kind: "furniture", at: "office", say: "It's an office chair.",   ex: "Sit on the office chair." },
    { w: "keyboard",         pic: "⌨️", pos: "noun", kind: "machine",   at: "office", say: "It's a keyboard.",        ex: "Type on the keyboard, please." },
    { w: "computer mouse",   pic: "🖱️", pos: "noun", kind: "machine",   at: "office", say: "It's a computer mouse.",  ex: "Click the computer mouse twice." },
    { w: "stapler",          pic: "🖇️", pos: "noun", kind: "tool",      at: "office", say: "It's a stapler.",         ex: "Use the stapler to join the papers." },
    { w: "office phone",     pic: "📞", pos: "noun", kind: "machine",   at: "office", say: "It's an office phone.",   ex: "The office phone is ringing." }
  ],
  hospital: [
    // quầy tiếp nhận (reception)
    { w: "clipboard",        pic: "📋", pos: "noun", kind: "thing",     at: "reception", say: "It's a clipboard.",         ex: "Write your name on the clipboard." },
    { w: "wristband",        pic: "🎗️", pos: "noun", kind: "thing",     at: "reception", say: "It's a wristband.",         ex: "The nurse gives me a wristband." },
    { w: "health card",      pic: "🪪", pos: "noun", kind: "thing",     at: "reception", say: "It's a health card.",       ex: "Show your health card, please." },
    { w: "information desk", pic: "ℹ️", pos: "noun", kind: "furniture", at: "reception", say: "It's an information desk.", ex: "Ask at the information desk." },
    { w: "name tag",         pic: "🏷️", pos: "noun", kind: "thing",     at: "reception", say: "It's a name tag.",          ex: "Wear your name tag, please." },
    // khu chờ (waiting)
    { w: "chair",            pic: "🪑", pos: "noun", kind: "furniture", at: "waiting", say: "It's a chair.",          ex: "Please sit on the chair and wait." },
    { w: "wheelchair",       pic: "♿", pos: "noun", kind: "furniture", at: "waiting", say: "It's a wheelchair.",     ex: "Grandma uses a wheelchair." },
    { w: "tissues",          pic: "🧻", pos: "noun", kind: "thing",     at: "waiting", say: "They're tissues.",       ex: "Can I have some tissues, please?" },
    { w: "teddy bear",       pic: "🧸", pos: "noun", kind: "thing",     at: "waiting", say: "It's a teddy bear.",     ex: "The child hugs a teddy bear." },
    { w: "hand gel",         pic: "🧴", pos: "noun", kind: "thing",     at: "waiting", say: "It's hand gel.",         ex: "Use hand gel before you eat." },
    // quầy thuốc (pharmacy)
    { w: "medicine",         pic: "💊", pos: "noun", kind: "thing",     at: "pharmacy", say: "It's medicine.",        ex: "Take your medicine after meals." },
    { w: "cough syrup",      pic: "🧴", pos: "noun", kind: "thing",     at: "pharmacy", say: "It's cough syrup.",     ex: "Cough syrup helps a sore throat." },
    { w: "eye drops",        pic: "👁️", pos: "noun", kind: "thing",     at: "pharmacy", say: "They're eye drops.",    ex: "Use eye drops when your eyes are dry." },
    { w: "vitamins",         pic: "🍊", pos: "noun", kind: "food",      at: "pharmacy", say: "They're vitamins.",     ex: "Vitamins are good for your body." },
    { w: "syringe",          pic: "💉", pos: "noun", kind: "tool",      at: "pharmacy", say: "It's a syringe.",       ex: "The nurse uses a syringe for the vaccine." },
    // phòng khám (clinic)
    { w: "stethoscope",      pic: "🩺", pos: "noun", kind: "tool",      at: "clinic", say: "It's a stethoscope.",       ex: "The doctor uses a stethoscope." },
    { w: "thermometer",      pic: "🌡️", pos: "noun", kind: "tool",      at: "clinic", say: "It's a thermometer.",       ex: "Check your temperature with a thermometer." },
    { w: "bandage",          pic: "🩹", pos: "noun", kind: "thing",     at: "clinic", say: "It's a bandage.",           ex: "I put a bandage on my knee." },
    { w: "exam table",       pic: "🛏️", pos: "noun", kind: "furniture", at: "clinic", say: "It's an exam table.",       ex: "Sit on the exam table, please." },
    { w: "eye chart",        pic: "👀", pos: "noun", kind: "thing",     at: "clinic", say: "It's an eye chart.",        ex: "Read the letters on the eye chart." },
    { w: "X-ray",            pic: "🩻", pos: "noun", kind: "thing",     at: "clinic", say: "It's an X-ray.",            ex: "The X-ray shows the bones in my arm." },
    // phòng bệnh (ward)
    { w: "hospital bed",     pic: "🛏️", pos: "noun", kind: "furniture", at: "ward", say: "It's a hospital bed.",     ex: "The patient rests in a hospital bed." },
    { w: "plaster cast",     pic: "🦴", pos: "noun", kind: "thing",     at: "ward", say: "It's a plaster cast.",     ex: "My arm is in a plaster cast." },
    { w: "crutches",         pic: "🩼", pos: "noun", kind: "thing",     at: "ward", say: "They're crutches.",        ex: "I use crutches to walk." },
    { w: "drip",             pic: "💧", pos: "noun", kind: "machine",   at: "ward", say: "It's a drip.",             ex: "The nurse checks the drip." },
    { w: "blanket",          pic: "🛌", pos: "noun", kind: "thing",     at: "ward", say: "It's a blanket.",          ex: "Keep warm under a blanket." },
    // phòng xét nghiệm (lab)
    { w: "germ",             pic: "🦠", pos: "noun", kind: "thing",     at: "lab", say: "It's a germ.",              ex: "Germs can make you sick." },
    { w: "petri dish",       pic: "🧫", pos: "noun", kind: "tool",      at: "lab", say: "It's a petri dish.",        ex: "The bacteria grow in a petri dish." },
    { w: "gloves",           pic: "🧤", pos: "noun", kind: "thing",     at: "lab", say: "They're gloves.",           ex: "Wear gloves when you clean." },
    { w: "mask",             pic: "😷", pos: "noun", kind: "thing",     at: "lab", say: "It's a mask.",              ex: "Wear a mask to stop germs." },
    { w: "lab coat",         pic: "🥼", pos: "noun", kind: "thing",     at: "lab", say: "It's a lab coat.",          ex: "The scientist wears a white lab coat." },
    // trần (ceiling)
    { w: "ceiling light",    pic: "💡", pos: "noun", kind: "thing",     at: "ceiling", say: "It's a ceiling light.",  ex: "The ceiling light is very bright." }
  ],
  school: [
    // bảng (board)
    { w: "whiteboard",       pic: "🪧", pos: "noun", kind: "furniture", at: "board", say: "It's a whiteboard.",        ex: "Write the word on the whiteboard." },
    { w: "marker",           pic: "🖊️", pos: "noun", kind: "tool",      at: "board", say: "It's a marker.",            ex: "Use a red marker to write." },
    { w: "chalk",            pic: "🖍️", pos: "noun", kind: "tool",      at: "board", say: "It's chalk.",               ex: "Chalk writes on the board." },
    { w: "class schedule",   pic: "🗓️", pos: "noun", kind: "thing",     at: "board", say: "It's a class schedule.",    ex: "Look at the class schedule for Monday." },
    { w: "pointer",          pic: "👉", pos: "noun", kind: "tool",      at: "board", say: "It's a pointer.",           ex: "Use the pointer to show the word." },
    // lớp học (classroom)
    { w: "student desk",     pic: "🪑", pos: "noun", kind: "furniture", at: "classroom", say: "It's a student desk.",   ex: "Sit at your student desk, please." },
    { w: "teacher’s desk",   pic: "🗄️", pos: "noun", kind: "furniture", at: "classroom", say: "It's a teacher’s desk.", ex: "The books are on the teacher’s desk." },
    { w: "pencil case",      pic: "✏️", pos: "noun", kind: "thing",     at: "classroom", say: "It's a pencil case.",    ex: "My pencils are in my pencil case." },
    { w: "textbook",         pic: "📘", pos: "noun", kind: "thing",     at: "classroom", say: "It's a textbook.",       ex: "Open your textbook to page ten." },
    { w: "alphabet chart",   pic: "🔤", pos: "noun", kind: "thing",     at: "classroom", say: "It's an alphabet chart.", ex: "The alphabet chart has 26 letters." },
    { w: "worksheet",        pic: "📄", pos: "noun", kind: "thing",     at: "classroom", say: "It's a worksheet.",      ex: "Do the worksheet with your partner." },
    // phòng khoa học (science)
    { w: "beaker",           pic: "🧪", pos: "noun", kind: "tool",      at: "science", say: "It's a beaker.",              ex: "Pour the water into the beaker." },
    { w: "safety goggles",   pic: "🥽", pos: "noun", kind: "thing",     at: "science", say: "They're safety goggles.",     ex: "Wear safety goggles in the lab." },
    { w: "stopwatch",        pic: "⏱️", pos: "noun", kind: "tool",      at: "science", say: "It's a stopwatch.",           ex: "Start the stopwatch when I say go." },
    { w: "prism",            pic: "🔺", pos: "noun", kind: "thing",     at: "science", say: "It's a prism.",               ex: "Light goes through a prism." },
    { w: "measuring cup",    pic: "🥛", pos: "noun", kind: "tool",      at: "science", say: "It's a measuring cup.",       ex: "Use a measuring cup for the water." },
    // góc nghệ thuật (art)
    { w: "paint",            pic: "🎨", pos: "noun", kind: "thing",     at: "art", say: "It's paint.",                     ex: "Blue paint is on the table." },
    { w: "crayon",           pic: "🖍️", pos: "noun", kind: "tool",      at: "art", say: "It's a crayon.",                  ex: "I draw a sun with a yellow crayon." },
    { w: "guitar",           pic: "🎸", pos: "noun", kind: "thing",     at: "art", say: "It's a guitar.",                  ex: "I can play the guitar." },
    { w: "piano",            pic: "🎹", pos: "noun", kind: "thing",     at: "art", say: "It's a piano.",                   ex: "She plays the piano every day." },
    { w: "clay",             pic: "🟫", pos: "noun", kind: "thing",     at: "art", say: "It's clay.",                      ex: "Make a little dog with clay." },
    // tủ đồ (lockers)
    { w: "lunch box",        pic: "🍱", pos: "noun", kind: "thing",     at: "lockers", say: "It's a lunch box.",         ex: "My lunch box has rice and fish." },
    { w: "sports bag",       pic: "👜", pos: "noun", kind: "thing",     at: "lockers", say: "It's a sports bag.",        ex: "Put your shoes in the sports bag." },
    { w: "gym shoes",        pic: "👟", pos: "noun", kind: "thing",     at: "lockers", say: "They're gym shoes.",        ex: "My gym shoes are white." },
    { w: "school uniform",   pic: "👔", pos: "noun", kind: "thing",     at: "lockers", say: "It's a school uniform.",    ex: "Wear your school uniform on Monday." },
    { w: "jacket",           pic: "🧥", pos: "noun", kind: "thing",     at: "lockers", say: "It's a jacket.",            ex: "Hang your jacket in the locker." },
    // căng tin (canteen)
    { w: "bowl",             pic: "🥣", pos: "noun", kind: "thing",     at: "canteen", say: "It's a bowl.",              ex: "Eat your soup from a bowl." },
    { w: "chopsticks",       pic: "🥢", pos: "noun", kind: "tool",      at: "canteen", say: "They're chopsticks.",       ex: "I can use chopsticks well." },
    { w: "rice",             pic: "🍚", pos: "noun", kind: "food",      at: "canteen", say: "It's rice.",                ex: "I eat rice for lunch." },
    { w: "soup",             pic: "🍲", pos: "noun", kind: "food",      at: "canteen", say: "It's soup.",                ex: "The soup is hot, be careful." }
  ],
  // Banh Mi Bakery – tiệm bánh mì (bakery)
  bakery: [
    // lò nướng & bột (oven)
    { w: "oven",             pic: "♨️", pos: "noun", kind: "machine", at: "oven", say: "It's an oven.",          ex: "The oven is hot, so be careful." },
    { w: "baking tray",      pic: "🍳", pos: "noun", kind: "tool",    at: "oven", say: "It's a baking tray.",    ex: "Put the rolls on the baking tray." },
    { w: "rolling pin",      pic: "🪵", pos: "noun", kind: "tool",    at: "oven", say: "It's a rolling pin.",    ex: "Roll the dough with a rolling pin." },
    { w: "mixing bowl",      pic: "🥣", pos: "noun", kind: "thing",   at: "oven", say: "It's a mixing bowl.",    ex: "Mix the flour in a big mixing bowl." },
    { w: "timer",            pic: "⏲️", pos: "noun", kind: "tool",    at: "oven", say: "It's a timer.",          ex: "The timer rings when the bread is ready." },
    { w: "flour bag",        pic: "🌾", pos: "noun", kind: "thing",   at: "oven", say: "It's a flour bag.",      ex: "The flour bag is white and heavy." },
    // quầy thu ngân (counter)
    { w: "menu board", pic: "📋", pos: "noun", kind: "thing", at: "counter", say: "It's a menu board.", ex: "Read the menu board for the prices." },
    { w: "cake box",         pic: "📦", pos: "noun", kind: "thing",   at: "counter", say: "It's a cake box.",      ex: "Put the cake in a cake box." },
    { w: "paper bag",        pic: "🛍️", pos: "noun", kind: "thing",   at: "counter", say: "It's a paper bag.",     ex: "Do you need a paper bag?" },
    { w: "cash box", pic: "💰", pos: "noun", kind: "machine", at: "counter", say: "It's a cash box.", ex: "The money goes in the cash box." },
    { w: "tongs",            pic: "🥢", pos: "noun", kind: "tool",    at: "counter", say: "They're tongs.",        ex: "Use tongs to pick up the bread." },
    // kệ bánh mì (bread)
    { w: "banh mi",          pic: "🥖", pos: "noun", kind: "food",    at: "bread", say: "It's a banh mi.",          ex: "A banh mi has meat and vegetables." },
    { w: "baguette",         pic: "🥖", pos: "noun", kind: "food",    at: "bread", say: "It's a baguette.",         ex: "The baguette is long and crispy." },
    { w: "pretzel", pic: "🥨", pos: "noun", kind: "food", at: "bread", say: "It's a pretzel.", ex: "The pretzel is salty and twisted." },
    { w: "bagel",            pic: "🥯", pos: "noun", kind: "food",    at: "bread", say: "It's a bagel.",            ex: "A bagel is round and a little chewy." },
    { w: "sliced bread",     pic: "🍞", pos: "noun", kind: "food",    at: "bread", say: "It's sliced bread.",       ex: "Sliced bread is good for breakfast." },
    { w: "bread roll",       pic: "🍞", pos: "noun", kind: "food",    at: "bread", say: "It's a bread roll.",       ex: "I eat one bread roll for breakfast." },
    { w: "loaf of bread",    pic: "🍞", pos: "noun", kind: "food",    at: "bread", say: "It's a loaf of bread.",    ex: "Buy a loaf of bread for the family." },
    { w: "sandwich",         pic: "🥪", pos: "noun", kind: "food",    at: "bread", say: "It's a sandwich.",         ex: "This sandwich has ham and cheese." },
    // tủ kính bánh ngọt (cakes)
    { w: "brownie", pic: "🍫", pos: "noun", kind: "food", at: "cakes", say: "It's a brownie.", ex: "The brownie is dark and very sweet." },
    { w: "cheesecake",       pic: "🍰", pos: "noun", kind: "food",    at: "cakes", say: "It's a cheesecake.",       ex: "Cheesecake is creamy and sweet." },
    { w: "birthday cake",    pic: "🎂", pos: "noun", kind: "food",    at: "cakes", say: "It's a birthday cake.",    ex: "Happy birthday! Here is your cake." },
    { w: "chocolate cake",   pic: "🍫", pos: "noun", kind: "food",    at: "cakes", say: "It's a chocolate cake.",   ex: "I’d like a slice of chocolate cake." },
    { w: "sponge cake",      pic: "🍰", pos: "noun", kind: "food",    at: "cakes", say: "It's a sponge cake.",      ex: "Sponge cake is light and soft." },
    { w: "carrot cake",      pic: "🥕", pos: "noun", kind: "food",    at: "cakes", say: "It's a carrot cake.",      ex: "Carrot cake is my dad’s favourite." },
    { w: "chocolate muffin", pic: "🍫", pos: "noun", kind: "food",    at: "cakes", say: "It's a chocolate muffin.", ex: "I’d like a chocolate muffin, please." },
    { w: "pancake",          pic: "🥞", pos: "noun", kind: "food",    at: "cakes", say: "It's a pancake.",          ex: "We eat pancakes with honey for breakfast." },
    // tủ tráng miệng mát (desserts)
    { w: "custard tart",     pic: "🥧", pos: "noun", kind: "food",    at: "desserts", say: "It's a custard tart.",     ex: "This custard tart is sweet and soft." },
    { w: "strawberry tart",  pic: "🍓", pos: "noun", kind: "food",    at: "desserts", say: "It's a strawberry tart.",  ex: "The strawberry tart looks delicious." },
    { w: "apple pie",        pic: "🍎", pos: "noun", kind: "food",    at: "desserts", say: "It's an apple pie.",       ex: "Apple pie is my favourite dessert." },
    { w: "macaron",          pic: "🍬", pos: "noun", kind: "food",    at: "desserts", say: "It's a macaron.",          ex: "Macarons come in many colours." },
    { w: "pudding",          pic: "🍮", pos: "noun", kind: "food",    at: "desserts", say: "It's a pudding.",          ex: "Pudding is soft and sweet." },
    { w: "flan",             pic: "🍮", pos: "noun", kind: "food",    at: "desserts", say: "It's a flan.",             ex: "A flan is smooth and creamy." },
    // bàn ngồi gần cửa kính (seating)
    { w: "plate",            pic: "🍽️", pos: "noun", kind: "thing",   at: "seating", say: "It's a plate.",            ex: "The bread is on a white plate." },
    { w: "fork",             pic: "🍴", pos: "noun", kind: "tool",    at: "seating", say: "It's a fork.",             ex: "Use a fork to eat the cake." },
    { w: "butter",           pic: "🧈", pos: "noun", kind: "food",    at: "seating", say: "It's butter.",             ex: "Put some butter on the bread." },
    { w: "knife", pic: "🔪", pos: "noun", kind: "tool", at: "seating", say: "It's a knife.", ex: "Cut the cake with a knife, carefully." },
    { w: "high chair",       pic: "🪑", pos: "noun", kind: "furniture", at: "seating", say: "It's a high chair.",     ex: "The baby sits in a high chair." }
  ],
  // Pho Corner – quán phở (restaurant)
  restaurant: [
    // bếp mở (kitchen)
    { w: "stove",            pic: "🔥", pos: "noun", kind: "machine", at: "kitchen", say: "It's a stove.",           ex: "The soup is cooking on the stove." },
    { w: "big pot",          pic: "🍲", pos: "noun", kind: "thing",   at: "kitchen", say: "It's a big pot.",         ex: "The broth is in a big pot." },
    { w: "ladle",            pic: "🥄", pos: "noun", kind: "tool",    at: "kitchen", say: "It's a ladle.",           ex: "Use a ladle to serve the soup." },
    { w: "noodles",          pic: "🍜", pos: "noun", kind: "food",    at: "kitchen", say: "They're noodles.",        ex: "The noodles are soft and hot." },
    { w: "beef",             pic: "🥩", pos: "noun", kind: "food",    at: "kitchen", say: "It's beef.",              ex: "Pho has thin slices of beef." },
    { w: "bean sprouts",     pic: "🌱", pos: "noun", kind: "food",    at: "kitchen", say: "They're bean sprouts.",   ex: "Bean sprouts are crunchy and fresh." },
    // bàn ăn có gia vị (table)
    { w: "spring roll",      pic: "🥟", pos: "noun", kind: "food",    at: "table", say: "It's a spring roll.",       ex: "I'd like one spring roll, please." },
    { w: "soup spoon",       pic: "🥄", pos: "noun", kind: "tool",    at: "table", say: "It's a soup spoon.",        ex: "Use a soup spoon for the broth." },
    { w: "lime",             pic: "🍋", pos: "noun", kind: "food",    at: "table", say: "It's a lime.",              ex: "Squeeze a lime over your soup." },
    { w: "chilli",           pic: "🌶️", pos: "noun", kind: "food",    at: "table", say: "It's a chilli.",            ex: "This chilli is very hot!" },
    { w: "fish sauce",       pic: "🫙", pos: "noun", kind: "food",    at: "table", say: "It's fish sauce.",          ex: "Add a little fish sauce, please." },
    { w: "salt",             pic: "🧂", pos: "noun", kind: "thing",   at: "table", say: "It's salt.",                ex: "Pass me the salt, please." },
    // tủ đồ uống (drinks)
    { w: "lemon tea",        pic: "🍋", pos: "noun", kind: "drink",   at: "drinks", say: "It's lemon tea.",          ex: "Lemon tea is cold and sweet." },
    { w: "sugarcane juice",  pic: "🥤", pos: "noun", kind: "drink",   at: "drinks", say: "It's sugarcane juice.",    ex: "Sugarcane juice is sweet and cold." },
    { w: "soy milk",         pic: "🥛", pos: "noun", kind: "drink",   at: "drinks", say: "It's soy milk.",           ex: "I drink soy milk for breakfast." },
    { w: "coconut water",    pic: "🥥", pos: "noun", kind: "drink",   at: "drinks", say: "It's coconut water.",      ex: "Coconut water is good on a hot day." },
    // tường treo đèn lồng, thực đơn (wall)
    { w: "paper lantern",    pic: "🏮", pos: "noun", kind: "thing",   at: "wall", say: "It's a paper lantern.",      ex: "The red paper lantern is very pretty." },
    { w: "price list",       pic: "🏷️", pos: "noun", kind: "thing",   at: "wall", say: "It's a price list.",         ex: "Look at the price list first." },
    { w: "photo frame",      pic: "🖼️", pos: "noun", kind: "thing",   at: "wall", say: "It's a photo frame.",        ex: "A photo frame hangs on the wall." },
    { w: "mirror",           pic: "🪞", pos: "noun", kind: "thing",   at: "wall", say: "It's a mirror.",             ex: "Check your hair in the mirror." }
  ],
  // Shop 24h – cửa hàng tiện lợi (supermarket)
  supermarket: [
    // tủ lạnh đồ uống (fridge)
    { w: "fridge",           pic: "🧊", pos: "noun", kind: "machine", at: "fridge", say: "It's a fridge.",          ex: "The milk is in the fridge." },
    { w: "yogurt",           pic: "🥛", pos: "noun", kind: "food",    at: "fridge", say: "It's yogurt.",            ex: "I have yogurt for breakfast." },
    { w: "orange juice",     pic: "🍊", pos: "noun", kind: "drink",   at: "fridge", say: "It's orange juice.",      ex: "Orange juice is cold and sweet." },
    { w: "soda",             pic: "🥤", pos: "noun", kind: "drink",   at: "fridge", say: "It's soda.",              ex: "Soda is fizzy and very cold." },
    { w: "iced tea",         pic: "🧋", pos: "noun", kind: "drink",   at: "fridge", say: "It's iced tea.",          ex: "Iced tea is cold and refreshing." },
    { w: "cheese",           pic: "🧀", pos: "noun", kind: "food",    at: "fridge", say: "It's cheese.",            ex: "Cheese is good in sandwiches." },
    { w: "eggs",             pic: "🥚", pos: "noun", kind: "food",    at: "fridge", say: "They're eggs.",           ex: "Buy six eggs for breakfast." },
    // kệ snack (snacks)
    { w: "crisps",           pic: "🥔", pos: "noun", kind: "food",    at: "snacks", say: "They're crisps.",         ex: "I like crisps after school." },
    { w: "chocolate bar",    pic: "🍫", pos: "noun", kind: "food",    at: "snacks", say: "It's a chocolate bar.",   ex: "This chocolate bar is my favourite." },
    { w: "biscuit",          pic: "🍪", pos: "noun", kind: "food",    at: "snacks", say: "It's a biscuit.",         ex: "The biscuit is crunchy and sweet." },
    { w: "wafer", pic: "🍪", pos: "noun", kind: "food", at: "snacks", say: "It's a wafer.", ex: "The wafer is light and crispy." },
    { w: "crackers",         pic: "🍘", pos: "noun", kind: "food",    at: "snacks", say: "They're crackers.",       ex: "Crackers are good with cheese." },
    { w: "popcorn",          pic: "🍿", pos: "noun", kind: "food",    at: "snacks", say: "It's popcorn.",           ex: "We eat popcorn at the cinema." },
    { w: "candy",            pic: "🍬", pos: "noun", kind: "food",    at: "snacks", say: "It's candy.",             ex: "Candy is sweet, but don't eat too much." },
    { w: "gum",              pic: "🫧", pos: "noun", kind: "thing",   at: "snacks", say: "It's gum.",               ex: "Don't chew gum in class." },
    // đồ gia dụng (household)
    { w: "washing powder",   pic: "🧼", pos: "noun", kind: "thing",   at: "household", say: "It's washing powder.",  ex: "Put washing powder in the machine." },
    { w: "sponge",           pic: "🧽", pos: "noun", kind: "thing",   at: "household", say: "It's a sponge.",        ex: "Clean the plates with a sponge." },
    { w: "dish soap",        pic: "🧴", pos: "noun", kind: "thing",   at: "household", say: "It's dish soap.",       ex: "Dish soap cleans the plates well." },
    { w: "paper towel",      pic: "🧻", pos: "noun", kind: "thing",   at: "household", say: "They're paper towels.", ex: "Dry your hands with paper towels." },
    { w: "toilet paper",     pic: "🧻", pos: "noun", kind: "thing",   at: "household", say: "It's toilet paper.",    ex: "Buy two rolls of toilet paper." },
    { w: "batteries", pic: "🔋", pos: "noun", kind: "thing", at: "household", say: "They're batteries.", ex: "Buy batteries for the torch." },
    // quầy trái cây (fruit)
    { w: "mango",            pic: "🥭", pos: "noun", kind: "food",    at: "fruit", say: "It's a mango.",            ex: "The mango is sweet and yellow." },
    { w: "grapes",           pic: "🍇", pos: "noun", kind: "food",    at: "fruit", say: "They're grapes.",          ex: "Grapes are small and green." },
    { w: "pear",             pic: "🍐", pos: "noun", kind: "food",    at: "fruit", say: "It's a pear.",             ex: "I eat a pear every day." },
    { w: "pineapple",        pic: "🍍", pos: "noun", kind: "food",    at: "fruit", say: "It's a pineapple.",        ex: "Pineapple is sweet and a little sour." },
    { w: "watermelon",       pic: "🍉", pos: "noun", kind: "food",    at: "fruit", say: "It's a watermelon.",       ex: "Watermelon is very juicy in summer." },
    { w: "banana",           pic: "🍌", pos: "noun", kind: "food",    at: "fruit", say: "It's a banana.",           ex: "A banana is a good snack." },
    // tủ đông kem (frozen)
    { w: "frozen pizza", pic: "🍕", pos: "noun", kind: "food", at: "frozen", say: "It's a frozen pizza.", ex: "A frozen pizza is quick to cook." },
    { w: "ice lolly",        pic: "🍧", pos: "noun", kind: "food",    at: "frozen", say: "It's an ice lolly.",      ex: "This ice lolly is orange and cold." },
    { w: "frozen peas",      pic: "🟢", pos: "noun", kind: "food",    at: "frozen", say: "They're frozen peas.",    ex: "Keep the frozen peas in the freezer." },
    { w: "frozen fish",      pic: "🐟", pos: "noun", kind: "food",    at: "frozen", say: "It's frozen fish.",       ex: "Frozen fish keeps for a long time." },
    { w: "frozen berries", pic: "🫐", pos: "noun", kind: "food", at: "frozen", say: "They're frozen berries.", ex: "Frozen berries are good in yogurt." },
    // quầy thu ngân (counter)
    { w: "banh bao",         pic: "🥟", pos: "noun", kind: "food",    at: "counter", say: "It's a banh bao.",       ex: "The banh bao is hot and soft." },
    { w: "sausage",          pic: "🌭", pos: "noun", kind: "food",    at: "counter", say: "It's a sausage.",        ex: "This sausage is good for lunch." },
    { w: "plastic bag",      pic: "🛍️", pos: "noun", kind: "thing",   at: "counter", say: "It's a plastic bag.",    ex: "Do you need a plastic bag?" },
    { w: "barcode scanner",  pic: "📟", pos: "noun", kind: "machine", at: "counter", say: "It's a barcode scanner.", ex: "The barcode scanner beeps when it works." },
    { w: "shopping basket",  pic: "🧺", pos: "noun", kind: "thing",   at: "counter", say: "It's a shopping basket.", ex: "Put your snacks in the shopping basket." },
    { w: "payment terminal", pic: "💳", pos: "noun", kind: "machine", at: "counter", say: "It's a payment terminal.", ex: "Tap your card on the payment terminal." },
  ],
  // Green Cross Pharmacy – nhà thuốc (pharmacy)
  pharmacy: [
    // quầy thuốc (counter)
    { w: "prescription",     pic: "📄", pos: "noun", kind: "thing",   at: "counter", say: "It's a prescription.",     ex: "The doctor writes a prescription for you." },
    { w: "pill box",         pic: "💊", pos: "noun", kind: "thing",   at: "counter", say: "It's a pill box.",         ex: "Keep your pills in a pill box." },
    { w: "capsule",          pic: "💊", pos: "noun", kind: "thing",   at: "counter", say: "It's a capsule.",          ex: "Only take a capsule when an adult says so." },
    { w: "pill bottle", pic: "💊", pos: "noun", kind: "thing", at: "counter", say: "It's a pill bottle.", ex: "Close the pill bottle after you take a pill." },
    { w: "measuring spoon",  pic: "🥄", pos: "noun", kind: "tool",    at: "counter", say: "It's a measuring spoon.",  ex: "Use the measuring spoon for the syrup." },
    { w: "medicine cup",     pic: "🧪", pos: "noun", kind: "tool",    at: "counter", say: "It's a medicine cup.",     ex: "Use the medicine cup to measure the syrup." },
    { w: "cough drops",      pic: "🍬", pos: "noun", kind: "thing",   at: "counter", say: "They're cough drops.",     ex: "These cough drops taste like honey." },
    { w: "medicine label",   pic: "🏷️", pos: "noun", kind: "thing",   at: "counter", say: "It's a medicine label.",   ex: "Always read the label before you take medicine." },
    // kệ thuốc (shelf)
    { w: "plasters",         pic: "🩹", pos: "noun", kind: "thing",   at: "shelf", say: "They're plasters.",          ex: "Put a plaster on the small cut." },
    { w: "sling", pic: "🤕", pos: "noun", kind: "thing", at: "shelf", say: "It's a sling.", ex: "Your arm rests in the sling." },
    { w: "cotton wool",      pic: "☁️", pos: "noun", kind: "thing",   at: "shelf", say: "It's cotton wool.",          ex: "Clean the cut with cotton wool." },
    { w: "gauze",            pic: "🧻", pos: "noun", kind: "thing",   at: "shelf", say: "It's gauze.",                ex: "Wrap the cut with gauze, gently." },
    { w: "ointment",         pic: "🧴", pos: "noun", kind: "thing",   at: "shelf", say: "It's an ointment.",          ex: "Put this ointment on the bite." },
    { w: "nose spray", pic: "👃", pos: "noun", kind: "thing", at: "shelf", say: "It's a nose spray.", ex: "Use nose spray only when a grown-up says so." },
    { w: "hand sanitiser",   pic: "🧴", pos: "noun", kind: "thing",   at: "shelf", say: "It's hand sanitiser.",       ex: "Use hand sanitiser before you eat." },
    { w: "ice pack",         pic: "🧊", pos: "noun", kind: "thing",   at: "shelf", say: "It's an ice pack.",          ex: "Put an ice pack on your head." },
    // góc chăm sóc cá nhân (care)
    { w: "toothpaste",       pic: "🪥", pos: "noun", kind: "thing",   at: "care", say: "It's toothpaste.",            ex: "Use a little toothpaste on your brush." },
    { w: "toothbrush",       pic: "🪥", pos: "noun", kind: "thing",   at: "care", say: "It's a toothbrush.",          ex: "My toothbrush is blue." },
    { w: "shampoo",          pic: "🧴", pos: "noun", kind: "thing",   at: "care", say: "It's shampoo.",               ex: "This shampoo smells like lemon." },
    { w: "soap",             pic: "🧼", pos: "noun", kind: "thing",   at: "care", say: "It's soap.",                  ex: "Wash your hands with soap." },
    { w: "sunscreen",        pic: "🧴", pos: "noun", kind: "thing",   at: "care", say: "It's sunscreen.",             ex: "Wear sunscreen when it is sunny." },
    { w: "deodorant",        pic: "🧴", pos: "noun", kind: "thing",   at: "care", say: "It's deodorant.",             ex: "Use deodorant after your shower." },
    { w: "lip balm",         pic: "🧴", pos: "noun", kind: "thing",   at: "care", say: "It's lip balm.",              ex: "Put lip balm on dry lips." },
    { w: "cotton pads", pic: "⚪", pos: "noun", kind: "thing", at: "care", say: "They're cotton pads.", ex: "Clean your face with cotton pads." },
    // góc sức khoẻ (health)
    { w: "scales",           pic: "⚖️", pos: "noun", kind: "machine", at: "health", say: "They're scales.",          ex: "Stand on the scales, please." },
    { w: "blood pressure monitor", pic: "🩺", pos: "noun", kind: "machine", at: "health", say: "It's a blood pressure monitor.", ex: "The nurse uses a blood pressure monitor." },
    { w: "first aid kit",    pic: "🧰", pos: "noun", kind: "thing",   at: "health", say: "It's a first aid kit.",    ex: "The first aid kit is in the cupboard." },
    { w: "hot water bottle", pic: "♨️", pos: "noun", kind: "thing", at: "health", say: "It's a hot water bottle.", ex: "A hot water bottle keeps my tummy warm." },
    { w: "health chart",     pic: "📊", pos: "noun", kind: "thing",   at: "health", say: "It's a health chart.",     ex: "The health chart shows healthy food." },
    // góc mẹ & bé (baby)
    { w: "baby bottle",      pic: "🍼", pos: "noun", kind: "thing",   at: "baby", say: "It's a baby bottle.",        ex: "Wash the baby bottle after every feed." },
    { w: "baby wipes",       pic: "🧻", pos: "noun", kind: "thing",   at: "baby", say: "They're baby wipes.",        ex: "Use baby wipes to clean the baby's hands." },
    { w: "nappies",          pic: "🩲", pos: "noun", kind: "thing",   at: "baby", say: "They're nappies.",           ex: "The baby needs clean nappies." },
    { w: "pram",             pic: "🛒", pos: "noun", kind: "furniture", at: "baby", say: "It's a pram.",             ex: "The baby sleeps in the pram." },
    { w: "baby powder",      pic: "🧴", pos: "noun", kind: "thing",   at: "baby", say: "It's baby powder.",          ex: "Put a little baby powder on the baby." }
  ],
  // Clothes Shop – shop quần áo (clothes)
  clothes: [
    // giá treo quần áo (rack)
    { w: "clothes rack",     pic: "👚", pos: "noun", kind: "furniture", at: "rack", say: "It's a clothes rack.",       ex: "The shirts are on the clothes rack." },
    { w: "T-shirt",          pic: "👕", pos: "noun", kind: "thing",     at: "rack", say: "It's a T-shirt.",            ex: "This T-shirt is blue and very soft." },
    { w: "coat",             pic: "🧥", pos: "noun", kind: "thing",     at: "rack", say: "It's a coat.",               ex: "Wear a coat when it’s cold." },
    { w: "dress",            pic: "👗", pos: "noun", kind: "thing",     at: "rack", say: "It's a dress.",              ex: "The yellow dress is very pretty." },
    { w: "skirt",            pic: "👗", pos: "noun", kind: "thing",     at: "rack", say: "It's a skirt.",              ex: "I like this long skirt." },
    { w: "sweater",          pic: "🧶", pos: "noun", kind: "thing",     at: "rack", say: "It's a sweater.",            ex: "A warm sweater is good in winter." },
    { w: "jeans",            pic: "👖", pos: "noun", kind: "thing",     at: "rack", say: "They're jeans.",             ex: "These jeans are blue and comfortable." },
    { w: "mannequin",        pic: "🧍", pos: "noun", kind: "thing",     at: "rack", say: "It's a mannequin.",          ex: "The mannequin wears a red dress." },
    // bàn đồ gấp & giá tròn (table)
    { w: "display table",    pic: "🪑", pos: "noun", kind: "furniture", at: "table", say: "It's a display table.",     ex: "Put the folded shirts on the display table." },
    { w: "folded shirt",     pic: "👔", pos: "noun", kind: "thing",     at: "table", say: "It's a folded shirt.",      ex: "The folded shirt is on the table." },
    { w: "shorts",           pic: "🩳", pos: "noun", kind: "thing",     at: "table", say: "They're shorts.",           ex: "Shorts are cool in summer." },
    { w: "pyjamas",          pic: "🛏️", pos: "noun", kind: "thing",     at: "table", say: "They're pyjamas.",          ex: "I wear soft pyjamas at night." },
    { w: "polo shirt",       pic: "👕", pos: "noun", kind: "thing",     at: "table", say: "It's a polo shirt.",        ex: "Try the polo shirt in blue." },
    { w: "hoodie",           pic: "🧥", pos: "noun", kind: "thing",     at: "table", say: "It's a hoodie.",            ex: "My hoodie has a big pocket." },
    { w: "tracksuit",        pic: "🎽", pos: "noun", kind: "thing",     at: "table", say: "It's a tracksuit.",         ex: "I wear a tracksuit to play sports." },
    { w: "round stand",      pic: "🔘", pos: "noun", kind: "furniture", at: "table", say: "It's a round stand.",       ex: "The shirts are on the round stand." },
    // kệ giày (shoes)
    { w: "sneakers",         pic: "👟", pos: "noun", kind: "thing",     at: "shoes", say: "They're sneakers.",         ex: "My sneakers are white and new." },
    { w: "sandals",          pic: "🩴", pos: "noun", kind: "thing",     at: "shoes", say: "They're sandals.",          ex: "Sandals are cool in summer." },
    { w: "boots",            pic: "🥾", pos: "noun", kind: "thing",     at: "shoes", say: "They're boots.",            ex: "The boots keep my feet warm." },
    { w: "high heels",       pic: "👠", pos: "noun", kind: "thing",     at: "shoes", say: "They're high heels.",       ex: "High heels are hard to walk in." },
    { w: "slippers",         pic: "🥿", pos: "noun", kind: "thing",     at: "shoes", say: "They're slippers.",         ex: "Wear slippers at home." },
    { w: "shoe box",         pic: "📦", pos: "noun", kind: "thing",     at: "shoes", say: "It's a shoe box.",          ex: "Put the shoes back in the shoe box." },
    // phụ kiện (accessories)
    { w: "cap",              pic: "🧢", pos: "noun", kind: "thing",     at: "accessories", say: "It's a cap.",          ex: "Wear a cap when it is sunny." },
    { w: "bandana",          pic: "🧣", pos: "noun", kind: "thing",     at: "accessories", say: "It's a bandana.",      ex: "A red bandana is nice on a hot day." },
    { w: "belt",             pic: "👔", pos: "noun", kind: "thing",     at: "accessories", say: "It's a belt.",         ex: "Put on your belt before you go." },
    { w: "socks",            pic: "🧦", pos: "noun", kind: "thing",     at: "accessories", say: "They're socks.",       ex: "My socks are white and warm." },
    { w: "mittens", pic: "🧤", pos: "noun", kind: "thing", at: "accessories", say: "They're mittens.", ex: "Mittens keep your hands warm in the snow." },
    { w: "handbag",          pic: "👜", pos: "noun", kind: "thing",     at: "accessories", say: "It's a handbag.",      ex: "My mum has a black handbag." },
    { w: "sunglasses",       pic: "🕶️", pos: "noun", kind: "thing",     at: "accessories", say: "They're sunglasses.",  ex: "Wear sunglasses in bright sun." },
    // vải & may mặc (fabric)
    { w: "silk",             pic: "🧵", pos: "noun", kind: "thing",     at: "fabric", say: "It's silk.",                ex: "Silk is smooth and very soft." },
    { w: "cotton",           pic: "🧵", pos: "noun", kind: "thing",     at: "fabric", say: "It's cotton.",              ex: "Cotton shirts are cool in summer." },
    { w: "wool",             pic: "🧶", pos: "noun", kind: "thing",     at: "fabric", say: "It's wool.",                ex: "Wool is warm for winter." },
    { w: "denim",            pic: "👖", pos: "noun", kind: "thing",     at: "fabric", say: "It's denim.",               ex: "Denim is strong and good for jeans." },
    { w: "buttons",          pic: "🔘", pos: "noun", kind: "thing",     at: "fabric", say: "They're buttons.",          ex: "Sew the buttons on the shirt." },
    { w: "zipper",           pic: "🤐", pos: "noun", kind: "thing",     at: "fabric", say: "It's a zipper.",            ex: "Close the zipper of your jacket." },
    // gương & phòng thử (mirror)
    { w: "full-length mirror", pic: "🪞", pos: "noun", kind: "thing",   at: "mirror", say: "It's a full-length mirror.", ex: "Look at yourself in the full-length mirror." },
    { w: "fitting room",     pic: "🚪", pos: "noun", kind: "thing",     at: "mirror", say: "It's a fitting room.",       ex: "Try it on in the fitting room." },
    { w: "curtain",          pic: "🪟", pos: "noun", kind: "thing",     at: "mirror", say: "It's a curtain.",            ex: "Close the curtain, please." },
    { w: "hanger",           pic: "🪝", pos: "noun", kind: "thing",     at: "mirror", say: "It's a hanger.",             ex: "Hang your coat on a hanger." },
    { w: "changing stool",   pic: "🪑", pos: "noun", kind: "furniture", at: "mirror", say: "It's a changing stool.",     ex: "You can sit on the changing stool." },
    // quầy thu ngân (counter)
    { w: "cash desk",        pic: "💵", pos: "noun", kind: "machine",   at: "counter", say: "It's a cash desk.",         ex: "Pay for your clothes at the cash desk." },
    { w: "size label",       pic: "🏷️", pos: "noun", kind: "thing",     at: "counter", say: "It's a size label.",        ex: "Check the size label before you buy." },
    { w: "bill",             pic: "🧾", pos: "noun", kind: "thing",     at: "counter", say: "It's a bill.",              ex: "Keep the bill, please." },
    { w: "shopping bag",     pic: "🛍️", pos: "noun", kind: "thing",     at: "counter", say: "It's a shopping bag.",      ex: "Do you need a shopping bag?" },
    { w: "purse",            pic: "👛", pos: "noun", kind: "thing",     at: "counter", say: "It's a purse.",             ex: "Keep your money safe in your purse." }
  ],
  // Saigon Barber – tiệm cắt tóc (salon)
  salon: [
    // ghế cắt tóc (chair)
    { w: "barber chair",     pic: "💺", pos: "noun", kind: "furniture", at: "chair", say: "It's a barber chair.",      ex: "Sit in the barber chair, please." },
    { w: "hair cape",        pic: "🧣", pos: "noun", kind: "thing",     at: "chair", say: "It's a hair cape.",         ex: "Put the hair cape on, please." },
    { w: "hair dryer",       pic: "💨", pos: "noun", kind: "machine",   at: "chair", say: "It's a hair dryer.",        ex: "The hair dryer is hot, so be careful." },
    { w: "hair scissors",    pic: "✂️", pos: "noun", kind: "tool",      at: "chair", say: "They're hair scissors.",    ex: "Be careful with the hair scissors." },
    { w: "comb",             pic: "🪮", pos: "noun", kind: "tool",      at: "chair", say: "It's a comb.",              ex: "Use a comb to make your hair neat." },
    { w: "hair clippers",    pic: "✂️", pos: "noun", kind: "machine",   at: "chair", say: "They're hair clippers.",    ex: "The hair clippers buzz when they work." },
    // bồn gội đầu (wash)
    { w: "wash basin",       pic: "🛁", pos: "noun", kind: "thing",     at: "wash", say: "It's a wash basin.",         ex: "Lean back over the wash basin." },
    { w: "shower head",      pic: "🚿", pos: "noun", kind: "thing",     at: "wash", say: "It's a shower head.",        ex: "The water comes from the shower head." },
    { w: "towel",            pic: "🧻", pos: "noun", kind: "thing",     at: "wash", say: "It's a towel.",              ex: "Dry your hair with a soft towel." },
    { w: "conditioner",      pic: "🧴", pos: "noun", kind: "thing",     at: "wash", say: "It's conditioner.",          ex: "Use conditioner after you wash your hair." },
    // kệ sản phẩm (products)
    { w: "hair gel",         pic: "🧴", pos: "noun", kind: "thing",     at: "products", say: "It's hair gel.",         ex: "Put a little hair gel on your hair." },
    { w: "hair spray",       pic: "🧴", pos: "noun", kind: "thing",     at: "products", say: "It's hair spray.",       ex: "Hair spray keeps my hair in place." },
    { w: "hair clip",        pic: "📎", pos: "noun", kind: "thing",     at: "products", say: "It's a hair clip.",      ex: "This hair clip is pink and pretty." },
    { w: "hair band",        pic: "🎀", pos: "noun", kind: "thing",     at: "products", say: "It's a hair band.",      ex: "She wears a red hair band." },
    { w: "hairbrush",        pic: "🪮", pos: "noun", kind: "tool",      at: "products", say: "It's a hairbrush.",      ex: "Brush your hair every morning." },
    // ghế chờ gần cửa (waiting)
    { w: "wall clock",       pic: "🕐", pos: "noun", kind: "thing",     at: "waiting", say: "It's a wall clock.",      ex: "The wall clock shows it’s ten o’clock." },
    { w: "number ticket",    pic: "🎫", pos: "noun", kind: "thing",     at: "waiting", say: "It's a number ticket.",   ex: "Take a number ticket and wait, please." },
    { w: "hairstyle book",   pic: "📖", pos: "noun", kind: "thing",     at: "waiting", say: "It's a hairstyle book.",  ex: "Look at the hairstyle book for ideas." },
    { w: "photo album",      pic: "📒", pos: "noun", kind: "thing",     at: "waiting", say: "It's a photo album.",     ex: "The photo album has many hairstyles." },
    { w: "ceiling fan",      pic: "🌀", pos: "noun", kind: "machine",   at: "waiting", say: "It's a ceiling fan.",     ex: "The ceiling fan is cool on a hot day." }
  ],
  // Home & Cozy – cua hang noi that (furniture): 48 mon
  furniture: [
    // phong khach (living) – 8
    { w: "corner sofa",      pic: "🛋️", pos: "noun", kind: "furniture", at: "living", say: "It's a corner sofa.",      ex: "Our corner sofa is big enough for four." },
    { w: "armchair",         pic: "💺", pos: "noun", kind: "furniture", at: "living", say: "It's an armchair.",        ex: "Grandpa reads a book in the armchair." },
    { w: "coffee table",     pic: "🪵", pos: "noun", kind: "furniture", at: "living", say: "It's a coffee table.",     ex: "Put your cup on the coffee table." },
    { w: "rug",              pic: "🟫", pos: "noun", kind: "thing",     at: "living", say: "It's a rug.",              ex: "The rug is soft under my feet." },
    { w: "TV stand",         pic: "📺", pos: "noun", kind: "furniture", at: "living", say: "It's a TV stand.",         ex: "The TV stand is under the big screen." },
    { w: "beanbag",          pic: "🔴", pos: "noun", kind: "thing",     at: "living", say: "It's a beanbag.",          ex: "Sit on the beanbag and read." },
    { w: "side table",       pic: "🪑", pos: "noun", kind: "furniture", at: "living", say: "It's a side table.",       ex: "Put your glass on the side table." },
    { w: "throw pillow",     pic: "🟠", pos: "noun", kind: "thing",     at: "living", say: "It's a throw pillow.",     ex: "The orange throw pillow is very soft." },
    // phong ngu (bedroom) – 7
    { w: "double bed",       pic: "🛏️", pos: "noun", kind: "furniture", at: "bedroom", say: "It's a double bed.",      ex: "We have a big double bed." },
    { w: "single bed",       pic: "🛏️", pos: "noun", kind: "furniture", at: "bedroom", say: "It's a single bed.",      ex: "My brother sleeps in the single bed." },
    { w: "bedside table",    pic: "🪑", pos: "noun", kind: "furniture", at: "bedroom", say: "It's a bedside table.",   ex: "Put the clock on the bedside table." },
    { w: "wardrobe",         pic: "🚪", pos: "noun", kind: "furniture", at: "bedroom", say: "It's a wardrobe.",        ex: "My clothes are in the wardrobe." },
    { w: "dresser",          pic: "🗄️", pos: "noun", kind: "furniture", at: "bedroom", say: "It's a dresser.",         ex: "The socks are in the top drawer of the dresser." },
    { w: "pillow",           pic: "🛌", pos: "noun", kind: "thing",     at: "bedroom", say: "It's a pillow.",          ex: "Rest your head on the soft pillow." },
    { w: "duvet",            pic: "🪶", pos: "noun", kind: "thing",     at: "bedroom", say: "It's a duvet.",           ex: "The duvet is warm and soft at night." },
    // phong an (dining) – 6
    { w: "dining table",     pic: "🍽️", pos: "noun", kind: "furniture", at: "dining", say: "It's a dining table.",     ex: "We eat dinner at the dining table." },
    { w: "dining chair",     pic: "🪑", pos: "noun", kind: "furniture", at: "dining", say: "It's a dining chair.",     ex: "Sit on the dining chair, please." },
    { w: "sideboard",        pic: "🗃️", pos: "noun", kind: "furniture", at: "dining", say: "It's a sideboard.",        ex: "The plates are on the sideboard." },
    { w: "bar stool",        pic: "🪑", pos: "noun", kind: "furniture", at: "dining", say: "It's a bar stool.",        ex: "Sit on the bar stool by the counter." },
    { w: "tablecloth",       pic: "🧺", pos: "noun", kind: "thing",     at: "dining", say: "It's a tablecloth.",       ex: "The tablecloth is blue with white flowers." },
    { w: "place mat",        pic: "🍴", pos: "noun", kind: "thing",     at: "dining", say: "It's a place mat.",        ex: "Put your plate on the place mat." },
    // bep (kitchen) – 6
    { w: "kitchen cabinet",  pic: "🗄️", pos: "noun", kind: "furniture", at: "kitchen", say: "It's a kitchen cabinet.", ex: "The cups are in the kitchen cabinet." },
    { w: "kitchen island",   pic: "🍳", pos: "noun", kind: "furniture", at: "kitchen", say: "It's a kitchen island.",  ex: "We cut the bread on the kitchen island." },
    { w: "spice rack",       pic: "🧂", pos: "noun", kind: "thing",     at: "kitchen", say: "It's a spice rack.",      ex: "The salt is on the spice rack." },
    { w: "dish rack",        pic: "🧽", pos: "noun", kind: "thing",     at: "kitchen", say: "It's a dish rack.",       ex: "Put the wet plates on the dish rack." },
    { w: "kitchen sink",     pic: "🚰", pos: "noun", kind: "thing",     at: "kitchen", say: "It's a kitchen sink.",    ex: "Wash your hands in the kitchen sink." },
    { w: "kitchen shelf",    pic: "🥫", pos: "noun", kind: "thing",     at: "kitchen", say: "It's a kitchen shelf.",   ex: "The cans are on the kitchen shelf." },
    // phong tam (bathroom) – 6
    { w: "bathtub",          pic: "🛁", pos: "noun", kind: "furniture", at: "bathroom", say: "It's a bathtub.",         ex: "I take a bath in the bathtub." },
    { w: "shower curtain",   pic: "🚿", pos: "noun", kind: "thing",     at: "bathroom", say: "It's a shower curtain.",  ex: "Close the shower curtain after you shower." },
    { w: "bath mat",         pic: "🟩", pos: "noun", kind: "thing",     at: "bathroom", say: "It's a bath mat.",        ex: "Stand on the bath mat when you get out." },
    { w: "towel rack",       pic: "🧻", pos: "noun", kind: "furniture", at: "bathroom", say: "It's a towel rack.",      ex: "Hang the towel on the towel rack." },
    { w: "bathroom cabinet", pic: "🧴", pos: "noun", kind: "furniture", at: "bathroom", say: "It's a bathroom cabinet.", ex: "The soap is in the bathroom cabinet." },
    { w: "toilet",           pic: "🚽", pos: "noun", kind: "furniture", at: "bathroom", say: "It's a toilet.",          ex: "Please flush the toilet after you use it." },
    // goc hoc tap (study) – 5
    { w: "study desk",       pic: "📝", pos: "noun", kind: "furniture", at: "study", say: "It's a study desk.",       ex: "I do my homework at the study desk." },
    { w: "desk chair",       pic: "💺", pos: "noun", kind: "furniture", at: "study", say: "It's a desk chair.",       ex: "Sit up straight in the desk chair." },
    { w: "bookcase",         pic: "📚", pos: "noun", kind: "furniture", at: "study", say: "It's a bookcase.",         ex: "The bookcase is full of storybooks." },
    { w: "computer desk",    pic: "📐", pos: "noun", kind: "furniture", at: "study", say: "It's a computer desk.",    ex: "The computer desk is next to the window." },
    { w: "pencil holder",    pic: "✏️", pos: "noun", kind: "thing",     at: "study", say: "It's a pencil holder.",    ex: "My pens are in the pencil holder." },
    // do san vuon (outdoor) – 6
    { w: "hammock",          pic: "🌿", pos: "noun", kind: "furniture", at: "outdoor", say: "It's a hammock.",        ex: "I read a book in the hammock." },
    { w: "patio table",      pic: "🏡", pos: "noun", kind: "furniture", at: "outdoor", say: "It's a patio table.",    ex: "We have lemonade at the patio table." },
    { w: "patio chair",      pic: "🪑", pos: "noun", kind: "furniture", at: "outdoor", say: "It's a patio chair.",    ex: "Sit on the patio chair and enjoy the sun." },
    { w: "parasol",          pic: "⛱️", pos: "noun", kind: "thing",     at: "outdoor", say: "It's a parasol.",        ex: "The parasol keeps us cool in the sun." },
    { w: "sun lounger",      pic: "🏖️", pos: "noun", kind: "furniture", at: "outdoor", say: "It's a sun lounger.",    ex: "Lie on the sun lounger and relax." },
    { w: "garden hose",      pic: "🌱", pos: "noun", kind: "thing",     at: "outdoor", say: "It's a garden hose.",    ex: "Water the flowers with the garden hose." },
    // khu den (lighting) – 4
    { w: "floor lamp",       pic: "💡", pos: "noun", kind: "thing",     at: "lighting", say: "It's a floor lamp.",     ex: "Turn on the floor lamp, please." },
    { w: "table lamp",       pic: "🪔", pos: "noun", kind: "thing",     at: "lighting", say: "It's a table lamp.",     ex: "Turn on the table lamp at night." },
    { w: "wall lamp",        pic: "🔆", pos: "noun", kind: "thing",     at: "lighting", say: "It's a wall lamp.",      ex: "The wall lamp makes the hall bright." },
    { w: "pendant lamp",     pic: "✨", pos: "noun", kind: "thing",     at: "lighting", say: "It's a pendant lamp.",   ex: "The pendant lamp hangs over the dining table." }
  ],

  // Verse Electronics – sieu thi dien may (electronics): 44 mon
  electronics: [
    // TV (tv) – 7
    { w: "smart TV",         pic: "📺", pos: "noun", kind: "machine", at: "tv", say: "It's a smart TV.",          ex: "This smart TV shows movies from the internet." },
    { w: "flat-screen TV",   pic: "📺", pos: "noun", kind: "machine", at: "tv", say: "It's a flat-screen TV.",    ex: "A flat-screen TV is thin and light." },
    { w: "TV remote",        pic: "🎛️", pos: "noun", kind: "thing",   at: "tv", say: "It's a TV remote.",         ex: "Where is the TV remote?" },
    { w: "streaming box",    pic: "📦", pos: "noun", kind: "machine", at: "tv", say: "It's a streaming box.",     ex: "The streaming box plays films from the internet." },
    { w: "TV antenna",       pic: "📡", pos: "noun", kind: "thing",   at: "tv", say: "It's a TV antenna.",        ex: "The TV antenna gets clear pictures." },
    { w: "satellite dish",   pic: "🛰️", pos: "noun", kind: "thing",   at: "tv", say: "It's a satellite dish.",    ex: "The satellite dish is on the roof." },
    { w: "TV wall mount",    pic: "🔩", pos: "noun", kind: "thing",   at: "tv", say: "It's a TV wall mount.",     ex: "The TV wall mount holds the TV on the wall." },
    // dien thoai (phones) – 7
    { w: "power bank",       pic: "🔋", pos: "noun", kind: "thing",   at: "phones", say: "It's a power bank.",        ex: "Charge your phone with the power bank." },
    { w: "charging cable",   pic: "🔌", pos: "noun", kind: "thing",   at: "phones", say: "It's a charging cable.",    ex: "Use the charging cable to charge your phone." },
    { w: "phone case",       pic: "🛡️", pos: "noun", kind: "thing",   at: "phones", say: "It's a phone case.",        ex: "My phone case is pink and very strong." },
    { w: "screen protector", pic: "🪟", pos: "noun", kind: "thing",   at: "phones", say: "It's a screen protector.",  ex: "A screen protector stops scratches." },
    { w: "selfie stick",     pic: "🤳", pos: "noun", kind: "thing",   at: "phones", say: "It's a selfie stick.",      ex: "We take a photo with the selfie stick." },
    { w: "phone stand",      pic: "📱", pos: "noun", kind: "thing",   at: "phones", say: "It's a phone stand.",       ex: "Put your phone on the phone stand to watch." },
    { w: "cordless phone",   pic: "☎️", pos: "noun", kind: "machine", at: "phones", say: "It's a cordless phone.",    ex: "Grandma talks on the cordless phone." },
    // may tinh (computers) – 7
    { w: "gaming PC",        pic: "🖥️", pos: "noun", kind: "machine", at: "computers", say: "It's a gaming PC.",         ex: "My brother plays games on a gaming PC." },
    { w: "monitor",          pic: "🖵", pos: "noun", kind: "machine", at: "computers", say: "It's a monitor.",           ex: "The monitor shows the picture very clearly." },
    { w: "wireless mouse",   pic: "🖱️", pos: "noun", kind: "machine", at: "computers", say: "It's a wireless mouse.",    ex: "This wireless mouse has no cable." },
    { w: "USB drive",        pic: "💾", pos: "noun", kind: "thing",   at: "computers", say: "It's a USB drive.",         ex: "Save your homework on the USB drive." },
    { w: "webcam",           pic: "📹", pos: "noun", kind: "machine", at: "computers", say: "It's a webcam.",            ex: "The webcam lets me see my friend." },
    { w: "router",           pic: "📶", pos: "noun", kind: "machine", at: "computers", say: "It's a router.",            ex: "The router gives us Wi-Fi at home." },
    { w: "hard drive",       pic: "💽", pos: "noun", kind: "thing",   at: "computers", say: "It's a hard drive.",        ex: "All my photos are on the hard drive." },
    // bep (kitchen) – 8
    { w: "rice cooker", pic: "🍚", pos: "noun", kind: "machine", at: "kitchen", say: "It's a rice cooker.", ex: "The rice cooker makes hot rice." },
    { w: "microwave",        pic: "🍱", pos: "noun", kind: "machine", at: "kitchen", say: "It's a microwave.",         ex: "Heat the soup in the microwave." },
    { w: "blender",          pic: "🍹", pos: "noun", kind: "machine", at: "kitchen", say: "It's a blender.",           ex: "Make a mango smoothie in the blender." },
    { w: "electric kettle",  pic: "🫖", pos: "noun", kind: "machine", at: "kitchen", say: "It's an electric kettle.",  ex: "Boil water quickly in the electric kettle." },
    { w: "air fryer",        pic: "🍟", pos: "noun", kind: "machine", at: "kitchen", say: "It's an air fryer.",        ex: "Cook the chips in the air fryer." },
    { w: "toaster",          pic: "🍞", pos: "noun", kind: "machine", at: "kitchen", say: "It's a toaster.",           ex: "Put the bread in the toaster." },
    { w: "coffee maker",     pic: "☕", pos: "noun", kind: "machine", at: "kitchen", say: "It's a coffee maker.",      ex: "Mum makes coffee with the coffee maker." },
    { w: "electric oven",    pic: "♨️", pos: "noun", kind: "machine", at: "kitchen", say: "It's an electric oven.",    ex: "The cake bakes in the electric oven." },
    // do gia dung (appliances) – 7
    { w: "refrigerator",     pic: "🧊", pos: "noun", kind: "machine", at: "appliances", say: "It's a refrigerator.",         ex: "The milk is cold in the refrigerator." },
    { w: "washing machine",  pic: "🫧", pos: "noun", kind: "machine", at: "appliances", say: "It's a washing machine.",      ex: "The washing machine cleans our clothes." },
    { w: "air purifier", pic: "🌬️", pos: "noun", kind: "machine", at: "appliances", say: "It's an air purifier.", ex: "The air purifier cleans the air." },
    { w: "electric fan",     pic: "🌀", pos: "noun", kind: "machine", at: "appliances", say: "It's an electric fan.",        ex: "The electric fan is cool on hot days." },
    { w: "vacuum cleaner",   pic: "🧹", pos: "noun", kind: "machine", at: "appliances", say: "It's a vacuum cleaner.",       ex: "The vacuum cleaner picks up the dust." },
    { w: "water purifier",   pic: "💧", pos: "noun", kind: "machine", at: "appliances", say: "It's a water purifier.",       ex: "The water purifier makes the water clean." },
    { w: "water heater",     pic: "🔥", pos: "noun", kind: "machine", at: "appliances", say: "It's a water heater.",         ex: "The water heater makes hot water for showers." },
    // am thanh (audio) – 5
    { w: "earphones",        pic: "🎧", pos: "noun", kind: "thing",   at: "audio", say: "They're earphones.",         ex: "I listen to songs with my earphones." },
    { w: "soundbar",         pic: "🔈", pos: "noun", kind: "machine", at: "audio", say: "It's a soundbar.",           ex: "The soundbar makes the film sound great." },
    { w: "karaoke microphone", pic: "🎤", pos: "noun", kind: "thing", at: "audio", say: "It's a karaoke microphone.", ex: "Sing a song into the karaoke microphone." },
    { w: "radio",            pic: "📻", pos: "noun", kind: "machine", at: "audio", say: "It's a radio.",              ex: "Grandpa listens to the news on the radio." },
    { w: "amplifier",        pic: "🎚️", pos: "noun", kind: "machine", at: "audio", say: "It's an amplifier.",         ex: "The amplifier makes the music louder." },
    // quay thu ngan (cashier) – 3
    { w: "PIN pad",          pic: "💳", pos: "noun", kind: "machine", at: "cashier", say: "It's a PIN pad.",          ex: "Type your PIN on the PIN pad." },
    { w: "receipt printer",  pic: "🧾", pos: "noun", kind: "machine", at: "cashier", say: "It's a receipt printer.",  ex: "The receipt printer gives you a bill." },
    { w: "warranty card",    pic: "📄", pos: "noun", kind: "thing",   at: "cashier", say: "It's a warranty card.",    ex: "Keep the warranty card for two years." }
  ],
  // SCIENCE LAB (30/11): phòng thí nghiệm – 28 món, thứ tự khớp chỗ bày trong parts/interiors/sciencelab.js
  lab: [
    // biology
    { w: "microscope slide",  pic: "🔬", pos: "noun", kind: "thing", at: "biology", say: "It's a microscope slide.", ex: "Put a drop of water on the microscope slide." },
    { w: "pipette",           pic: "💧", pos: "noun", kind: "tool", at: "biology", say: "It's a pipette.", ex: "Use a pipette to take one drop." },
    { w: "incubator",         pic: "🌡️", pos: "noun", kind: "machine", at: "biology", say: "It's an incubator.", ex: "The bacteria grow in the incubator." },
    { w: "biosafety cabinet", pic: "🧫", pos: "noun", kind: "machine", at: "biology", say: "It's a biosafety cabinet.", ex: "Work with germs in the biosafety cabinet." },
    { w: "specimen jar",      pic: "🫙", pos: "noun", kind: "thing", at: "biology", say: "It's a specimen jar.", ex: "The leaf is in the specimen jar." },
    { w: "agar plate",        pic: "🧫", pos: "noun", kind: "thing", at: "biology", say: "It's an agar plate.", ex: "Germs grow on the agar plate." },
    { w: "cotton swab",       pic: "🧵", pos: "noun", kind: "tool", at: "biology", say: "It's a cotton swab.", ex: "Touch the table with a cotton swab." },
    // chemistry
    { w: "fume hood",         pic: "💨", pos: "noun", kind: "machine", at: "chemistry", say: "It's a fume hood.", ex: "Open the bottle in the fume hood." },
    { w: "periodic table",    pic: "🧮", pos: "noun", kind: "thing", at: "chemistry", say: "It's a periodic table.", ex: "Find oxygen on the periodic table." },
    { w: "test tube rack",    pic: "🧪", pos: "noun", kind: "furniture", at: "chemistry", say: "It's a test tube rack.", ex: "Put the tubes in the test tube rack." },
    { w: "conical flask",     pic: "⚗️", pos: "noun", kind: "tool", at: "chemistry", say: "It's a conical flask.", ex: "Pour the blue water into the conical flask." },
    { w: "Bunsen burner",     pic: "🔥", pos: "noun", kind: "machine", at: "chemistry", say: "It's a Bunsen burner.", ex: "Light the Bunsen burner carefully." },
    { w: "funnel",            pic: "🔻", pos: "noun", kind: "tool", at: "chemistry", say: "It's a funnel.", ex: "Use a funnel to pour water." },
    { w: "distilled water",   pic: "💧", pos: "noun", kind: "thing", at: "chemistry", say: "It's distilled water.", ex: "We wash the glass with distilled water." },
    // physics
    { w: "horseshoe magnet",  pic: "🧲", pos: "noun", kind: "thing", at: "physics", say: "It's a horseshoe magnet.", ex: "The horseshoe magnet pulls the nails." },
    { w: "X-ray tube",        pic: "☢️", pos: "noun", kind: "machine", at: "physics", say: "It's an X-ray tube.", ex: "Röntgen found X-rays with a tube like this." },
    { w: "tuning fork",       pic: "🎵", pos: "noun", kind: "tool", at: "physics", say: "It's a tuning fork.", ex: "The tuning fork makes a clear sound." },
    { w: "battery",           pic: "🔋", pos: "noun", kind: "thing", at: "physics", say: "It's a battery.", ex: "The battery makes the bulb light up." },
    { w: "convex lens",       pic: "🔎", pos: "noun", kind: "tool", at: "physics", say: "It's a convex lens.", ex: "A convex lens makes things look bigger." },
    { w: "pendulum",          pic: "⏳", pos: "noun", kind: "thing", at: "physics", say: "It's a pendulum.", ex: "The pendulum swings left and right." },
    { w: "hot plate",         pic: "♨️", pos: "noun", kind: "machine", at: "physics", say: "It's a hot plate.", ex: "Heat the milk on the hot plate." },
    // safety
    { w: "apron",             pic: "🥼", pos: "noun", kind: "thing", at: "safety", say: "It's an apron.", ex: "Wear an apron to keep your clothes clean." },
    { w: "face shield",       pic: "😷", pos: "noun", kind: "thing", at: "safety", say: "It's a face shield.", ex: "Wear a face shield when you pour acid." },
    { w: "hand sanitizer",    pic: "🧴", pos: "noun", kind: "thing", at: "safety", say: "It's hand sanitizer.", ex: "Use hand sanitizer before you leave." },
    { w: "eye wash station",  pic: "👁️", pos: "noun", kind: "machine", at: "safety", say: "It's an eye wash station.", ex: "Go to the eye wash station if water splashes your eyes." },
    { w: "fire blanket",      pic: "🧯", pos: "noun", kind: "thing", at: "safety", say: "It's a fire blanket.", ex: "Cover the small fire with a fire blanket." },
    { w: "safety shower",     pic: "🚿", pos: "noun", kind: "machine", at: "safety", say: "It's a safety shower.", ex: "Pull the handle of the safety shower." },
    { w: "spill kit",         pic: "🪣", pos: "noun", kind: "thing", at: "safety", say: "It's a spill kit.", ex: "Use the spill kit to clean the floor." }
  ],
  // GRAND ARCHIVE (30/11): kho lưu trữ cổ của The Knowledge Collector – 23 món, thứ tự khớp chỗ bày trong parts/interiors/archive.js
  archive: [
    // gian kệ (stacks)
    { w: "rolling ladder",   pic: "🪜", pos: "noun", kind: "furniture", at: "stacks", say: "It's a rolling ladder.",   ex: "Climb the rolling ladder to reach the top shelf." },
    { w: "book cart",        pic: "🛒", pos: "noun", kind: "thing",     at: "stacks", say: "It's a book cart.",        ex: "Put the old books on the book cart." },
    { w: "archive box",      pic: "🗃️", pos: "noun", kind: "thing",     at: "stacks", say: "It's an archive box.",     ex: "The old letters are in an archive box." },
    { w: "index card",       pic: "🗂️", pos: "noun", kind: "thing",     at: "stacks", say: "It's an index card.",      ex: "The index card tells you where the book is." },
    { w: "blank page",       pic: "📃", pos: "noun", kind: "thing",     at: "stacks", say: "It's a blank page.",       ex: "Oblivia erased the words. Now it is a blank page." },
    { w: "torn page",        pic: "📄", pos: "noun", kind: "thing",     at: "stacks", say: "It's a torn page.",        ex: "Be careful with the torn page." },
    { w: "bookworm",         pic: "🐛", pos: "noun", kind: "thing",     at: "stacks", say: "It's a bookworm.",         ex: "My sister reads all day. She is a bookworm!" },
    // bàn làm việc của Collector (study)
    { w: "scroll",           pic: "📜", pos: "noun", kind: "thing",     at: "study", say: "It's a scroll.",            ex: "Open the scroll and read the old story." },
    { w: "quill",            pic: "🪶", pos: "noun", kind: "tool",      at: "study", say: "It's a quill.",             ex: "People wrote with a quill a long time ago." },
    { w: "ink bottle",       pic: "🫙", pos: "noun", kind: "thing",     at: "study", say: "It's an ink bottle.",       ex: "Dip the quill into the ink bottle." },
    { w: "wax seal",         pic: "🔴", pos: "noun", kind: "thing",     at: "study", say: "It's a wax seal.",          ex: "The letter has a red wax seal." },
    { w: "parchment",        pic: "📜", pos: "noun", kind: "thing",     at: "study", say: "It's parchment.",           ex: "This old map is on parchment." },
    { w: "hourglass",        pic: "⏳", pos: "noun", kind: "thing",     at: "study", say: "It's an hourglass.",        ex: "The sand in the hourglass falls slowly." },
    { w: "old map",          pic: "🗺️", pos: "noun", kind: "thing",     at: "study", say: "It's an old map.",          ex: "The old map shows a hidden city." },
    { w: "compass",          pic: "🧭", pos: "noun", kind: "tool",      at: "study", say: "It's a compass.",           ex: "A compass always points north." },
    // trạm thí nghiệm (lab)
    { w: "balance scale",    pic: "⚖️", pos: "noun", kind: "tool",      at: "lab", say: "It's a balance scale.",       ex: "Which side is heavier on the balance scale?" },
    { w: "weight",           pic: "🏋️", pos: "noun", kind: "thing",     at: "lab", say: "It's a weight.",              ex: "Put one more weight on the scale." },
    { w: "measuring jug",    pic: "🥛", pos: "noun", kind: "tool",      at: "lab", say: "It's a measuring jug.",       ex: "Fill the measuring jug with water." },
    { w: "measuring tape",   pic: "📏", pos: "noun", kind: "tool",      at: "lab", say: "It's a measuring tape.",      ex: "Use the measuring tape. How long is the boat?" },
    { w: "oil lamp",         pic: "🪔", pos: "noun", kind: "thing",     at: "lab", say: "It's an oil lamp.",           ex: "Before electricity, people used an oil lamp." },
    // cầu thang lên phòng Codebreak (stairs)
    { w: "spiral staircase", pic: "🌀", pos: "noun", kind: "thing",     at: "stairs", say: "It's a spiral staircase.", ex: "The spiral staircase goes up and up." },
    { w: "padlock",          pic: "🔒", pos: "noun", kind: "thing",     at: "stairs", say: "It's a padlock.",          ex: "The door has a big padlock." },
    { w: "handrail",         pic: "🦯", pos: "noun", kind: "thing",     at: "stairs", say: "It's a handrail.",         ex: "Hold the handrail on the stairs." }
  ],
  // XƯỞNG PHÁT MINH (30/11): 28 món, thứ tự khớp chỗ bày trong parts/interiors/invent.js (mỗi khu đúng thứ tự chỗ bày)
  invent: [
    // bàn điện (electric)
    { w: "battery pack", pic: "🔋", pos: "noun", kind: "thing", at: "electric", say: "It's a battery pack.", ex: "The battery pack gives power to the lamp." },
    { w: "light switch", pic: "💡", pos: "noun", kind: "thing", at: "electric", say: "It's a light switch.", ex: "Push the light switch to turn on the lamp." },
    { w: "copper wire", pic: "🧵", pos: "noun", kind: "thing", at: "electric", say: "It's copper wire.", ex: "Electricity runs through the copper wire." },
    { w: "filament", pic: "🌟", pos: "noun", kind: "thing", at: "electric", say: "It's a filament.", ex: "The thin filament glows inside the bulb." },
    { w: "hand generator", pic: "🔌", pos: "noun", kind: "machine", at: "electric", say: "It's a hand generator.", ex: "Turn the handle of the hand generator." },
    { w: "wire coil", pic: "🌀", pos: "noun", kind: "thing", at: "electric", say: "It's a wire coil.", ex: "A wire coil can make a magnet." },
    { w: "spark", pic: "⚡", pos: "noun", kind: "thing", at: "electric", say: "It's a spark.", ex: "Look! A blue spark jumps from the coil." },
    // bàn máy & di chuyển (engine)
    { w: "steam engine", pic: "🚂", pos: "noun", kind: "machine", at: "engine", say: "It's a steam engine.", ex: "The steam engine makes the wheel go round." },
    { w: "gear", pic: "⚙️", pos: "noun", kind: "thing", at: "engine", say: "It's a gear.", ex: "One gear turns the next gear." },
    { w: "crank handle", pic: "🔧", pos: "noun", kind: "tool", at: "engine", say: "It's a crank handle.", ex: "Turn the crank handle with your hand." },
    { w: "propeller", pic: "🌪️", pos: "noun", kind: "thing", at: "engine", say: "It's a propeller.", ex: "The wooden propeller spins very fast." },
    { w: "bicycle wheel", pic: "🚲", pos: "noun", kind: "thing", at: "engine", say: "It's a bicycle wheel.", ex: "The bicycle wheel has many thin spokes." },
    { w: "toy train", pic: "🚆", pos: "noun", kind: "thing", at: "engine", say: "It's a toy train.", ex: "The toy train runs around the track." },
    { w: "biplane", pic: "🛩️", pos: "noun", kind: "thing", at: "engine", say: "It's a biplane.", ex: "A biplane has two pairs of wings." },
    // làm lạnh & không gian (cooling)
    { w: "copper pipe", pic: "🟠", pos: "noun", kind: "thing", at: "cooling", say: "It's a copper pipe.", ex: "Cold water runs through the copper pipe." },
    { w: "cooling fan", pic: "🌬️", pos: "noun", kind: "machine", at: "cooling", say: "It's a cooling fan.", ex: "The cooling fan blows cool air." },
    { w: "cooling unit", pic: "❄️", pos: "noun", kind: "machine", at: "cooling", say: "It's a cooling unit.", ex: "The old cooling unit makes the room cold." },
    { w: "ice block", pic: "🧊", pos: "noun", kind: "thing", at: "cooling", say: "It's an ice block.", ex: "The ice block melts in the sun." },
    { w: "pressure gauge", pic: "⏲️", pos: "noun", kind: "tool", at: "cooling", say: "It's a pressure gauge.", ex: "Read the pressure gauge before you open the valve." },
    { w: "oxygen tank", pic: "🫧", pos: "noun", kind: "thing", at: "cooling", say: "It's an oxygen tank.", ex: "Divers and pilots carry an oxygen tank." },
    { w: "space helmet", pic: "👨‍🚀", pos: "noun", kind: "thing", at: "cooling", say: "It's a space helmet.", ex: "An astronaut wears a space helmet." },
    // bàn thợ & bản vẽ (tools)
    { w: "vise", pic: "🗜️", pos: "noun", kind: "tool", at: "tools", say: "It's a vise.", ex: "The vise holds the metal tight." },
    { w: "soldering iron", pic: "🔥", pos: "noun", kind: "tool", at: "tools", say: "It's a soldering iron.", ex: "Be careful! The soldering iron is very hot." },
    { w: "pliers", pic: "🪛", pos: "noun", kind: "tool", at: "tools", say: "They're pliers.", ex: "Hold the thin wire with the pliers." },
    { w: "hammer", pic: "🔨", pos: "noun", kind: "tool", at: "tools", say: "It's a hammer.", ex: "Hit the nail with the hammer." },
    { w: "saw", pic: "🪚", pos: "noun", kind: "tool", at: "tools", say: "It's a saw.", ex: "Cut the wood with the saw." },
    { w: "anvil", pic: "⚒️", pos: "noun", kind: "tool", at: "tools", say: "It's an anvil.", ex: "The smith hits hot iron on the anvil." },
    { w: "blueprint", pic: "📘", pos: "noun", kind: "thing", at: "tools", say: "It's a blueprint.", ex: "The blueprint shows how to build the machine." }
  ],
  // ĐỀN DANH NHÂN (30/11): 24 món, thứ tự khớp chỗ bày trong parts/interiors/scholars.js
  scholars: [
    // đường hầm + sân giữa + bậc thang (hall)
    { w: "red carpet",       pic: "🟥", pos: "noun", kind: "thing",     at: "hall", say: "It's a red carpet.",         ex: "Walk on the red carpet to the light." },
    { w: "step",             pic: "🪜", pos: "noun", kind: "thing",     at: "hall", say: "It's a step.",               ex: "Walk up the steps to meet the great minds." },
    { w: "floor tile",       pic: "🟫", pos: "noun", kind: "thing",     at: "hall", say: "It's a floor tile.",         ex: "Each floor tile has an old pattern." },
    { w: "drum",             pic: "🥁", pos: "noun", kind: "thing",     at: "hall", say: "It's a drum.",               ex: "This bronze drum is very, very old." },
    { w: "glass door",       pic: "🚪", pos: "noun", kind: "thing",     at: "hall", say: "It's a glass door.",         ex: "Push the glass door to go out." },
    { w: "star",             pic: "⭐", pos: "noun", kind: "thing",     at: "hall", say: "It's a star.",               ex: "There is a big star in the middle of the drum." },
    { w: "pattern",          pic: "🌀", pos: "noun", kind: "thing",     at: "hall", say: "It's a pattern.",            ex: "Look at the pattern of birds and people." },
    // các tượng danh nhân (statues)
    { w: "name plate",       pic: "🏷️", pos: "noun", kind: "thing",     at: "statues", say: "It's a name plate.",      ex: "The name plate says who this great mind is." },
    { w: "plaque",           pic: "🪧", pos: "noun", kind: "thing",     at: "statues", say: "It's a plaque.",          ex: "Read the plaque above the door." },
    { w: "banner",           pic: "🎌", pos: "noun", kind: "thing",     at: "statues", say: "It's a banner.",          ex: "The banner says Chapter One." },
    { w: "spirit",           pic: "👻", pos: "noun", kind: "thing",     at: "statues", say: "It's a spirit.",          ex: "The spirit forgot its name. Can you help?" },
    { w: "frog",             pic: "🐸", pos: "noun", kind: "thing",     at: "statues", say: "It's a frog.",            ex: "Four little frogs sit on the drum." },
    { w: "bronze bird",      pic: "🐦", pos: "noun", kind: "thing",     at: "statues", say: "It's a bronze bird.",     ex: "The bronze bird has a long beak." },
    { w: "stone tablet",     pic: "🪦", pos: "noun", kind: "thing",     at: "statues", say: "It's a stone tablet.",    ex: "Great names are on the stone tablet." },
    // đài ánh sáng (light)
    { w: "light beam",       pic: "🔦", pos: "noun", kind: "thing",     at: "light", say: "It's a light beam.",        ex: "A light beam comes down from the sky." },
    { w: "glowing book",     pic: "📖", pos: "noun", kind: "thing",     at: "light", say: "It's a glowing book.",      ex: "The glowing book flies in the light." },
    { w: "firefly",          pic: "✨", pos: "noun", kind: "thing",     at: "light", say: "It's a firefly.",           ex: "Each firefly here carries a letter." },
    { w: "crystal",          pic: "💎", pos: "noun", kind: "thing",     at: "light", say: "It's a crystal.",           ex: "The crystal shines in the light." },
    { w: "lotus",            pic: "🪷", pos: "noun", kind: "plant",     at: "light", say: "It's a lotus.",             ex: "The lotus grows in the water." },
    // góc thư pháp (desk)
    { w: "ink brush",        pic: "🖌️", pos: "noun", kind: "tool",      at: "desk", say: "It's an ink brush.",         ex: "He writes with an ink brush." },
    { w: "inkstone",         pic: "⚫", pos: "noun", kind: "tool",      at: "desk", say: "It's an inkstone.",          ex: "Make the ink on the inkstone." },
    { w: "rice paper",       pic: "📄", pos: "noun", kind: "thing",     at: "desk", say: "It's rice paper.",           ex: "Write your name on the rice paper." },
    { w: "paperweight",      pic: "🪨", pos: "noun", kind: "thing",     at: "desk", say: "It's a paperweight.",       ex: "The paperweight keeps the paper flat." },
    { w: "brush stand",      pic: "🖌️", pos: "noun", kind: "thing",     at: "desk", say: "It's a brush stand.",       ex: "Put the ink brush in the brush stand." },
  ],
  // OCEAN AQUARIUM (01/12): 45 món, thứ tự khớp chỗ bày trong parts/interiors/aquarium.js
  aquarium: [
    // rạn san hô: hồ san hô (reef) rồi bể dài sát tường
    { w: "starfish", pic: "⭐", pos: "noun", kind: "thing", at: "reef", say: "It's a starfish.", ex: "A starfish has five arms." },
    { w: "sea urchin", pic: "🟣", pos: "noun", kind: "thing", at: "reef", say: "It's a sea urchin.", ex: "Do not touch the sea urchin. It has spines." },
    { w: "sea anemone", pic: "🌺", pos: "noun", kind: "thing", at: "reef", say: "It's a sea anemone.", ex: "The sea anemone moves like a flower." },
    { w: "coral", pic: "🪸", pos: "noun", kind: "thing", at: "reef", say: "It's a coral.", ex: "The coral is pink and orange." },
    { w: "clownfish", pic: "🐠", pos: "noun", kind: "thing", at: "reef", say: "It's a clownfish.", ex: "The clownfish hides in the sea anemone." },
    { w: "stingray", pic: "🦈", pos: "noun", kind: "thing", at: "reef", say: "It's a stingray.", ex: "The stingray glides over the sand." },
    { w: "sea turtle", pic: "🐢", pos: "noun", kind: "thing", at: "reef", say: "It's a sea turtle.", ex: "The sea turtle swims very slowly." },
    { w: "seahorse", pic: "🐴", pos: "noun", kind: "thing", at: "reef", say: "It's a seahorse.", ex: "The seahorse holds the plant with its tail." },
    { w: "angelfish", pic: "🐟", pos: "noun", kind: "thing", at: "reef", say: "It's an angelfish.", ex: "The angelfish is yellow and blue." },
    { w: "pufferfish", pic: "🐡", pos: "noun", kind: "thing", at: "reef", say: "It's a pufferfish.", ex: "The pufferfish gets big and round." },
    { w: "parrotfish", pic: "🦜", pos: "noun", kind: "thing", at: "reef", say: "It's a parrotfish.", ex: "The parrotfish eats the coral." },
    // đường hầm kính dưới đáy biển (deep)
    { w: "shark", pic: "🦈", pos: "noun", kind: "thing", at: "deep", say: "It's a shark.", ex: "Look up! A shark swims over us." },
    { w: "whale", pic: "🐋", pos: "noun", kind: "thing", at: "deep", say: "It's a whale.", ex: "The whale is the biggest animal." },
    { w: "octopus", pic: "🐙", pos: "noun", kind: "thing", at: "deep", say: "It's an octopus.", ex: "An octopus has eight arms." },
    { w: "jellyfish", pic: "🪼", pos: "noun", kind: "thing", at: "deep", say: "It's a jellyfish.", ex: "The jellyfish glows in the dark." },
    { w: "squid", pic: "🦑", pos: "noun", kind: "thing", at: "deep", say: "It's a squid.", ex: "The squid swims fast." },
    { w: "sunfish", pic: "🌕", pos: "noun", kind: "thing", at: "deep", say: "It's a sunfish.", ex: "The sunfish is round and flat." },
    { w: "dolphin", pic: "🐬", pos: "noun", kind: "thing", at: "deep", say: "It's a dolphin.", ex: "The dolphin jumps and plays." },
    { w: "manta ray", pic: "🦅", pos: "noun", kind: "thing", at: "deep", say: "It's a manta ray.", ex: "The manta ray looks like a big kite." },
    { w: "eel", pic: "🐍", pos: "noun", kind: "thing", at: "deep", say: "It's an eel.", ex: "The eel hides between the rocks." },
    { w: "glass tunnel", pic: "🚇", pos: "noun", kind: "thing", at: "deep", say: "It's a glass tunnel.", ex: "We walk in a glass tunnel under the sea." },
    { w: "bubbles", pic: "🫧", pos: "noun", kind: "thing", at: "deep", say: "They're bubbles.", ex: "Bubbles go up to the top of the tank." },
    { w: "scuba diver", pic: "🤿", pos: "noun", kind: "thing", at: "deep", say: "It's a scuba diver.", ex: "The scuba diver feeds the fish." },
    { w: "anglerfish", pic: "💡", pos: "noun", kind: "thing", at: "deep", say: "It's an anglerfish.", ex: "The anglerfish has a light on its head." },
    // bờ biển (shore)
    { w: "crab", pic: "🦀", pos: "noun", kind: "thing", at: "shore", say: "It's a crab.", ex: "The crab walks sideways on the sand." },
    { w: "shrimp", pic: "🦐", pos: "noun", kind: "thing", at: "shore", say: "It's a shrimp.", ex: "The shrimp is very small." },
    { w: "clam", pic: "🦪", pos: "noun", kind: "thing", at: "shore", say: "It's a clam.", ex: "The clam closes its shell." },
    { w: "seaweed", pic: "🌿", pos: "noun", kind: "plant", at: "shore", say: "It's a seaweed.", ex: "The seaweed moves with the water." },
    { w: "penguin", pic: "🐧", pos: "noun", kind: "thing", at: "shore", say: "It's a penguin.", ex: "The penguin walks and swims." },
    { w: "seal", pic: "🦭", pos: "noun", kind: "thing", at: "shore", say: "It's a seal.", ex: "The seal lies in the sun." },
    { w: "seagull", pic: "🕊️", pos: "noun", kind: "thing", at: "shore", say: "It's a seagull.", ex: "A seagull flies over the beach." },
    { w: "lobster", pic: "🦞", pos: "noun", kind: "thing", at: "shore", say: "It's a lobster.", ex: "The lobster has two big claws." },
    { w: "oyster", pic: "🦪", pos: "noun", kind: "thing", at: "shore", say: "It's an oyster.", ex: "An oyster can make a pearl." },
    { w: "pearl", pic: "⚪", pos: "noun", kind: "thing", at: "shore", say: "It's a pearl.", ex: "The pearl is white and round." },
    // bể chạm + bảng khoa học (touch)
    { w: "gills", pic: "🫁", pos: "noun", kind: "thing", at: "touch", say: "They're gills.", ex: "Fish breathe with their gills." },
    { w: "fin", pic: "🔺", pos: "noun", kind: "thing", at: "touch", say: "It's a fin.", ex: "A fish moves its fin to turn." },
    { w: "ocean", pic: "🌊", pos: "noun", kind: "thing", at: "touch", say: "It's an ocean.", ex: "The ocean is very big and deep." },
    { w: "plankton", pic: "🔬", pos: "noun", kind: "thing", at: "touch", say: "It's a plankton.", ex: "Plankton is food for small fish." },
    { w: "school of fish", pic: "🐟", pos: "noun", kind: "thing", at: "touch", say: "It's a school of fish.", ex: "A school of fish swims together." },
    { w: "fish scales", pic: "🐠", pos: "noun", kind: "thing", at: "touch", say: "They're fish scales.", ex: "Fish scales are small and shiny." },
    { w: "wave", pic: "🌊", pos: "noun", kind: "thing", at: "touch", say: "It's a wave.", ex: "A big wave comes to the beach." },
    { w: "tide", pic: "🌙", pos: "noun", kind: "thing", at: "touch", say: "It's a tide.", ex: "The tide goes in and out." },
    { w: "shell", pic: "🐚", pos: "noun", kind: "thing", at: "touch", say: "It's a shell.", ex: "The snail has a hard shell." },
    { w: "tentacle", pic: "🦑", pos: "noun", kind: "thing", at: "touch", say: "It's a tentacle.", ex: "The jellyfish has long tentacles." },
    { w: "flipper", pic: "🪭", pos: "noun", kind: "thing", at: "touch", say: "It's a flipper.", ex: "A flipper helps the turtle swim." }
  ],
  // EARTH & NATURE CENTER (01/12): 45 món, thứ tự khớp chỗ bày trong parts/interiors/nature.js
  nature: [
    // phòng thời tiết (weather)
    { w: "cloud", pic: "☁️", pos: "noun", kind: "thing", at: "weather", say: "It's a cloud.", ex: "The cloud is white and soft." },
    { w: "raindrop", pic: "💧", pos: "noun", kind: "thing", at: "weather", say: "It's a raindrop.", ex: "One raindrop fell on my nose." },
    { w: "lightning", pic: "⚡", pos: "noun", kind: "thing", at: "weather", say: "It's a lightning.", ex: "The lightning is very bright." },
    { w: "thunder", pic: "🌩️", pos: "noun", kind: "thing", at: "weather", say: "It's thunder.", ex: "We hear thunder after the lightning." },
    { w: "storm", pic: "⛈️", pos: "noun", kind: "thing", at: "weather", say: "It's a storm.", ex: "The storm will end soon." },
    { w: "snowflake", pic: "❄️", pos: "noun", kind: "thing", at: "weather", say: "It's a snowflake.", ex: "Every snowflake is different." },
    { w: "rainbow", pic: "🌈", pos: "noun", kind: "thing", at: "weather", say: "It's a rainbow.", ex: "A rainbow has seven colours." },
    { w: "wind", pic: "💨", pos: "noun", kind: "thing", at: "weather", say: "It's wind.", ex: "The wind moves the leaves." },
    { w: "temperature", pic: "🌡️", pos: "noun", kind: "thing", at: "weather", say: "It's temperature.", ex: "The temperature is twenty degrees." },
    { w: "forecast", pic: "📋", pos: "noun", kind: "thing", at: "weather", say: "It's a forecast.", ex: "The forecast says it will be sunny." },
    { w: "fog", pic: "🌫️", pos: "noun", kind: "thing", at: "weather", say: "It's fog.", ex: "There is thick fog on the road." },
    // địa lý (geography)
    { w: "Earth", pic: "🌍", pos: "noun", kind: "thing", at: "geography", say: "It's Earth.", ex: "Earth is our home planet." },
    { w: "mountain", pic: "⛰️", pos: "noun", kind: "thing", at: "geography", say: "It's a mountain.", ex: "We climbed the mountain." },
    { w: "volcano", pic: "🌋", pos: "noun", kind: "thing", at: "geography", say: "It's a volcano.", ex: "The volcano is hot inside." },
    { w: "river", pic: "🏞️", pos: "noun", kind: "thing", at: "geography", say: "It's a river.", ex: "The river runs to the sea." },
    { w: "lake", pic: "🛶", pos: "noun", kind: "thing", at: "geography", say: "It's a lake.", ex: "We swim in the lake." },
    { w: "waterfall", pic: "🏔️", pos: "noun", kind: "thing", at: "geography", say: "It's a waterfall.", ex: "The waterfall is very tall." },
    { w: "island", pic: "🏝️", pos: "noun", kind: "thing", at: "geography", say: "It's an island.", ex: "The island is small and green." },
    { w: "desert", pic: "🏜️", pos: "noun", kind: "thing", at: "geography", say: "It's a desert.", ex: "It is hot and dry in the desert." },
    { w: "rainforest", pic: "🌴", pos: "noun", kind: "thing", at: "geography", say: "It's a rainforest.", ex: "Many animals live in the rainforest." },
    { w: "continent", pic: "🗺️", pos: "noun", kind: "thing", at: "geography", say: "It's a continent.", ex: "Asia is a big continent." },
    { w: "wall map", pic: "📍", pos: "noun", kind: "thing", at: "geography", say: "It's a wall map.", ex: "Find Viet Nam on the wall map." },
    { w: "compass rose", pic: "🧭", pos: "noun", kind: "thing", at: "geography", say: "It's a compass rose.", ex: "The compass rose shows north and south." },
    // môi trường (environment)
    { w: "plastic", pic: "🧴", pos: "noun", kind: "thing", at: "environment", say: "It's plastic.", ex: "Put the plastic in the yellow bin." },
    { w: "paper", pic: "📄", pos: "noun", kind: "thing", at: "environment", say: "It's paper.", ex: "We can use paper again." },
    { w: "glass bottle", pic: "🍾", pos: "noun", kind: "thing", at: "environment", say: "It's a glass bottle.", ex: "Wash the glass bottle first." },
    { w: "metal can", pic: "🥫", pos: "noun", kind: "thing", at: "environment", say: "It's a metal can.", ex: "A metal can goes in the gray bin." },
    { w: "compost", pic: "🍂", pos: "noun", kind: "thing", at: "environment", say: "It's compost.", ex: "Compost helps the plants grow." },
    { w: "sorting bin", pic: "🗑️", pos: "noun", kind: "thing", at: "environment", say: "It's a sorting bin.", ex: "Use the right sorting bin." },
    { w: "solar panel", pic: "🔆", pos: "noun", kind: "machine", at: "environment", say: "It's a solar panel.", ex: "The solar panel uses sunlight." },
    { w: "wind turbine", pic: "🌬️", pos: "noun", kind: "machine", at: "environment", say: "It's a wind turbine.", ex: "The wind turbine makes electricity." },
    { w: "LED bulb", pic: "💡", pos: "noun", kind: "machine", at: "environment", say: "It's a LED bulb.", ex: "An LED bulb saves energy." },
    { w: "pollution", pic: "🏭", pos: "noun", kind: "thing", at: "environment", say: "It's pollution.", ex: "Pollution makes the air dirty." },
    { w: "seedling", pic: "🌱", pos: "noun", kind: "plant", at: "environment", say: "It's a seedling.", ex: "Plant the seedling in the soil." },
    { w: "rain barrel", pic: "🛢️", pos: "noun", kind: "thing", at: "environment", say: "It's a rain barrel.", ex: "The rain barrel saves water." },
    // bốn mùa + vòng tuần hoàn nước (seasons)
    { w: "spring", pic: "🌸", pos: "noun", kind: "thing", at: "seasons", say: "It's spring.", ex: "Flowers open in spring." },
    { w: "summer", pic: "☀️", pos: "noun", kind: "thing", at: "seasons", say: "It's summer.", ex: "It is hot in summer." },
    { w: "autumn", pic: "🍁", pos: "noun", kind: "thing", at: "seasons", say: "It's autumn.", ex: "The leaves fall in autumn." },
    { w: "winter", pic: "🧣", pos: "noun", kind: "thing", at: "seasons", say: "It's winter.", ex: "We wear warm coats in winter." },
    { w: "blossom", pic: "🌺", pos: "noun", kind: "plant", at: "seasons", say: "It's a blossom.", ex: "The cherry tree has pink blossom." },
    { w: "snowman", pic: "⛄", pos: "noun", kind: "thing", at: "seasons", say: "It's a snowman.", ex: "We made a snowman." },
    { w: "evaporation", pic: "♨️", pos: "noun", kind: "thing", at: "seasons", say: "It's evaporation.", ex: "In evaporation, water goes up as vapour." },
    { w: "condensation", pic: "🫧", pos: "noun", kind: "thing", at: "seasons", say: "It's condensation.", ex: "Condensation makes the clouds." },
    { w: "precipitation", pic: "🌧️", pos: "noun", kind: "thing", at: "seasons", say: "It's precipitation.", ex: "Rain and snow are precipitation." },
    { w: "water cycle", pic: "🔁", pos: "noun", kind: "thing", at: "seasons", say: "It's a water cycle.", ex: "The water cycle never stops." },
  ],
  // GREEN GARDEN (01/12): 59 món, khớp chỗ bày trong parts/interiors/greengarden.js (anchors lấy theo thứ tự trong từng khu)
  greengarden: [
    // vườn cây ăn quả (fruit)
    { w: "apple",         pic: "🍎", pos: "noun", kind: "food",   at: "fruit", say: "It's an apple.",            ex: "The apple tree has red apples." },
    { w: "orange",        pic: "🍊", pos: "noun", kind: "food",   at: "fruit", say: "It's an orange.",           ex: "An orange is sweet and juicy." },
    { w: "banana",        pic: "🍌", pos: "noun", kind: "food",   at: "fruit", say: "It's a banana.",            ex: "Monkeys love a ripe banana." },
    { w: "mango",         pic: "🥭", pos: "noun", kind: "food",   at: "fruit", say: "It's a mango.",             ex: "I like a sweet yellow mango." },
    { w: "grape",         pic: "🍇", pos: "noun", kind: "food",   at: "fruit", say: "It's a grape.",             ex: "A grape grows on the vine." },
    { w: "strawberry",    pic: "🍓", pos: "noun", kind: "food",   at: "fruit", say: "It's a strawberry.",        ex: "The strawberry is small and red." },
    { w: "watermelon",    pic: "🍉", pos: "noun", kind: "food",   at: "fruit", say: "It's a watermelon.",        ex: "We eat a cold watermelon in summer." },
    { w: "pineapple",     pic: "🍍", pos: "noun", kind: "food",   at: "fruit", say: "It's a pineapple.",         ex: "A pineapple has a crown of leaves." },
    { w: "papaya",        pic: "🍈", pos: "noun", kind: "food",   at: "fruit", say: "It's a papaya.",            ex: "The papaya is orange inside." },
    { w: "lychee",        pic: "🔴", pos: "noun", kind: "food",   at: "fruit", say: "It's a lychee.",            ex: "A lychee has red, rough skin." },
    { w: "peach",         pic: "🍑", pos: "noun", kind: "food",   at: "fruit", say: "It's a peach.",             ex: "The peach is soft and pink." },
    { w: "coconut",       pic: "🥥", pos: "noun", kind: "food",   at: "fruit", say: "It's a coconut.",           ex: "A coconut grows on a tall palm tree." },
    { w: "dragon fruit",  pic: "🐉", pos: "noun", kind: "food",   at: "fruit", say: "It's a dragon fruit.",      ex: "A dragon fruit is pink outside." },
    { w: "cherry",        pic: "🍒", pos: "noun", kind: "food",   at: "fruit", say: "It's a cherry.",            ex: "A red cherry is on the top of the cake." },
    { w: "lemon",         pic: "🍋", pos: "noun", kind: "food",   at: "fruit", say: "It's a lemon.",             ex: "A lemon is yellow and sour." },
    // luống rau củ (veg)
    { w: "carrot",        pic: "🥕", pos: "noun", kind: "food",   at: "veg", say: "It's a carrot.",            ex: "Rabbits like to eat a carrot." },
    { w: "cabbage",       pic: "🥬", pos: "noun", kind: "food",   at: "veg", say: "It's a cabbage.",           ex: "The cabbage is big and green." },
    { w: "tomato",        pic: "🍅", pos: "noun", kind: "food",   at: "veg", say: "It's a tomato.",            ex: "A tomato is red and round." },
    { w: "corn",          pic: "🌽", pos: "noun", kind: "food",   at: "veg", say: "It's corn.",                ex: "The corn is tall and yellow." },
    { w: "potato",        pic: "🥔", pos: "noun", kind: "food",   at: "veg", say: "It's a potato.",            ex: "We cook a potato and eat it with rice." },
    { w: "onion",         pic: "🧅", pos: "noun", kind: "food",   at: "veg", say: "It's an onion.",            ex: "An onion can make you cry." },
    { w: "chili",         pic: "🌶️", pos: "noun", kind: "food",   at: "veg", say: "It's a chili.",             ex: "The red chili is very hot." },
    { w: "pumpkin",       pic: "🎃", pos: "noun", kind: "food",   at: "veg", say: "It's a pumpkin.",           ex: "A pumpkin is big and orange." },
    { w: "bean",          pic: "🫘", pos: "noun", kind: "food",   at: "veg", say: "It's a bean.",              ex: "Every bean grows in a pod." },
    { w: "cucumber",      pic: "🥒", pos: "noun", kind: "food",   at: "veg", say: "It's a cucumber.",          ex: "A cucumber is cool and green." },
    { w: "garlic",        pic: "🧄", pos: "noun", kind: "food",   at: "veg", say: "It's garlic.",              ex: "Garlic has a strong smell." },
    { w: "eggplant",      pic: "🍆", pos: "noun", kind: "food",   at: "veg", say: "It's an eggplant.",         ex: "An eggplant is purple and shiny." },
    { w: "lettuce",       pic: "🥗", pos: "noun", kind: "food",   at: "veg", say: "It's lettuce.",             ex: "We put lettuce in a salad." },
    { w: "broccoli",      pic: "🥦", pos: "noun", kind: "food",   at: "veg", say: "It's broccoli.",            ex: "Broccoli looks like a small tree." },
    // vườn hoa & cây (flower)
    { w: "sunflower",     pic: "🌻", pos: "noun", kind: "plant",  at: "flower", say: "It's a sunflower.",         ex: "A sunflower turns to the sun." },
    { w: "rose",          pic: "🌹", pos: "noun", kind: "plant",  at: "flower", say: "It's a rose.",              ex: "A red rose has sharp thorns." },
    { w: "tulip",         pic: "🌷", pos: "noun", kind: "plant",  at: "flower", say: "It's a tulip.",             ex: "The pink tulip is in the pot." },
    { w: "orchid",        pic: "🪻", pos: "noun", kind: "plant",  at: "flower", say: "It's an orchid.",           ex: "An orchid is a beautiful flower." },
    { w: "daisy",         pic: "🌼", pos: "noun", kind: "plant",  at: "flower", say: "It's a daisy.",             ex: "A white daisy has a yellow center." },
    { w: "cactus",        pic: "🌵", pos: "noun", kind: "plant",  at: "flower", say: "It's a cactus.",            ex: "A cactus lives in the desert." },
    { w: "bamboo",        pic: "🎋", pos: "noun", kind: "plant",  at: "flower", say: "It's bamboo.",              ex: "Pandas eat bamboo." },
    { w: "grass",         pic: "🌾", pos: "noun", kind: "plant",  at: "flower", say: "It's grass.",               ex: "The cow eats green grass." },
    { w: "mushroom",      pic: "🍄", pos: "noun", kind: "plant",  at: "flower", say: "It's a mushroom.",          ex: "A red mushroom grows in the shade." },
    { w: "fern",          pic: "☘️", pos: "noun", kind: "plant",  at: "flower", say: "It's a fern.",              ex: "A fern has long green leaves." },
    // bộ phận cây (plant)
    { w: "root",          pic: "🫚", pos: "noun", kind: "plant",  at: "plant", say: "It's a root.",              ex: "The root drinks water from the soil." },
    { w: "stem",          pic: "🌱", pos: "noun", kind: "plant",  at: "plant", say: "It's a stem.",              ex: "The stem holds up the flower." },
    { w: "leaf",          pic: "🍃", pos: "noun", kind: "plant",  at: "plant", say: "It's a leaf.",              ex: "A green leaf makes food from sunlight." },
    { w: "seed",          pic: "🌰", pos: "noun", kind: "plant",  at: "plant", say: "It's a seed.",              ex: "Plant a seed and it will grow." },
    { w: "bud",           pic: "🌸", pos: "noun", kind: "plant",  at: "plant", say: "It's a bud.",               ex: "A flower bud opens in spring." },
    { w: "bark",          pic: "🪵", pos: "noun", kind: "plant",  at: "plant", say: "It's bark.",                ex: "Bark protects the tree." },
    { w: "branch",        pic: "🌲", pos: "noun", kind: "plant",  at: "plant", say: "It's a branch.",            ex: "A bird sits on the branch." },
    { w: "petal",         pic: "🌺", pos: "noun", kind: "plant",  at: "plant", say: "It's a petal.",             ex: "Every petal is soft and pink." },
    { w: "trunk",         pic: "🌳", pos: "noun", kind: "plant",  at: "plant", say: "It's a trunk.",             ex: "The tree trunk is thick and strong." },
    { w: "vine",          pic: "🌿", pos: "noun", kind: "plant",  at: "plant", say: "It's a vine.",              ex: "The vine climbs up the wall." },
    { w: "thorn",         pic: "🌹", pos: "noun", kind: "plant",  at: "plant", say: "It's a thorn.",             ex: "Be careful! The thorn is sharp." },
    // nhà kho & dụng cụ (tools)
    { w: "rake",          pic: "🧹", pos: "noun", kind: "tool",   at: "tools", say: "It's a rake.",              ex: "Use a rake to clean the leaves." },
    { w: "wheelbarrow",   pic: "🛒", pos: "noun", kind: "tool",   at: "tools", say: "It's a wheelbarrow.",       ex: "Put the soil in the wheelbarrow." },
    { w: "scarecrow",     pic: "🧑‍🌾", pos: "noun", kind: "thing",  at: "tools", say: "It's a scarecrow.",         ex: "A scarecrow keeps the birds away." },
    { w: "compost bin",   pic: "🍂", pos: "noun", kind: "thing",  at: "tools", say: "It's a compost bin.",       ex: "Old leaves go into the compost bin." },
    { w: "hose",          pic: "🚿", pos: "noun", kind: "tool",   at: "tools", say: "It's a hose.",              ex: "Use the hose to water the flowers." },
    { w: "spade",         pic: "⛏️", pos: "noun", kind: "tool",   at: "tools", say: "It's a spade.",             ex: "Dig a hole with a spade." },
    { w: "bucket",        pic: "🪣", pos: "noun", kind: "tool",   at: "tools", say: "It's a bucket.",            ex: "Fill the bucket with water." },
    { w: "basket",        pic: "🧺", pos: "noun", kind: "tool",   at: "tools", say: "It's a basket.",            ex: "Pick the fruit and put it in the basket." },
    { w: "beehive",       pic: "🐝", pos: "noun", kind: "thing",  at: "tools", say: "It's a beehive.",           ex: "Bees live in the beehive." }
  ],
  // CITY ZOO (01/12): 46 món, khớp chỗ bày trong parts/interiors/zoo.js (anchors khớp theo từ)
  bigzoo: [
    // khu thảo nguyên (safari)
    { w: "lion",          pic: "🦁", pos: "noun", kind: "animal", at: "safari", say: "It's a lion.",              ex: "The lion is the king of the zoo." },
    { w: "elephant",      pic: "🐘", pos: "noun", kind: "animal", at: "safari", say: "It's an elephant.",         ex: "The elephant is very big and strong." },
    { w: "giraffe",       pic: "🦒", pos: "noun", kind: "animal", at: "safari", say: "It's a giraffe.",           ex: "A giraffe is very tall." },
    { w: "zebra",         pic: "🦓", pos: "noun", kind: "animal", at: "safari", say: "It's a zebra.",             ex: "The zebra has black and white stripes." },
    { w: "rhino",         pic: "🦏", pos: "noun", kind: "animal", at: "safari", say: "It's a rhino.",             ex: "A rhino has a big, strong horn." },
    { w: "hippo",         pic: "🦛", pos: "noun", kind: "animal", at: "safari", say: "It's a hippo.",             ex: "The hippo likes to swim in the water." },
    { w: "tusk",            pic: "🐘", pos: "noun", kind: "thing",  at: "safari", say: "It's a tusk.",            ex: "The elephant has two long white tusks." },
    { w: "mane",          pic: "🦁", pos: "noun", kind: "thing",  at: "safari", say: "It's a mane.",              ex: "The lion has a big, golden mane." },
    { w: "horn",          pic: "🦏", pos: "noun", kind: "thing",  at: "safari", say: "It's a horn.",              ex: "The rhino has a horn on its nose." },
    // khu rừng nhiệt đới (jungle)
    { w: "monkey",        pic: "🐒", pos: "noun", kind: "animal", at: "jungle", say: "It's a monkey.",            ex: "The monkey eats a banana." },
    { w: "tiger",         pic: "🐅", pos: "noun", kind: "animal", at: "jungle", say: "It's a tiger.",             ex: "The tiger is big and orange." },
    { w: "panda",         pic: "🐼", pos: "noun", kind: "animal", at: "jungle", say: "It's a panda.",             ex: "The panda eats bamboo all day." },
    { w: "parrot",        pic: "🦜", pos: "noun", kind: "animal", at: "jungle", say: "It's a parrot.",            ex: "The parrot can say hello!" },
    { w: "snake",         pic: "🐍", pos: "noun", kind: "animal", at: "jungle", say: "It's a snake.",             ex: "The snake moves without legs." },
    { w: "chameleon",     pic: "🦎", pos: "noun", kind: "animal", at: "jungle", say: "It's a chameleon.",         ex: "A chameleon can change its color." },
    { w: "stripe",        pic: "🦓", pos: "noun", kind: "thing",  at: "jungle", say: "It's a stripe.",            ex: "The tiger has black stripes." },
    { w: "tongue",        pic: "👅", pos: "noun", kind: "thing",  at: "jungle", say: "It's a tongue.",            ex: "The chameleon has a long tongue." },
    // khu vùng cực (polar)
    { w: "penguin",       pic: "🐧", pos: "noun", kind: "animal", at: "polar", say: "It's a penguin.",           ex: "The penguin walks on the ice." },
    { w: "polar bear",    pic: "🐻‍❄️", pos: "noun", kind: "animal", at: "polar", say: "It's a polar bear.",        ex: "A polar bear lives in the cold." },
    { w: "seal",          pic: "🦭", pos: "noun", kind: "animal", at: "polar", say: "It's a seal.",              ex: "The seal swims and plays." },
    { w: "flipper",       pic: "🐧", pos: "noun", kind: "thing",  at: "polar", say: "It's a flipper.",           ex: "The penguin swims with its flippers." },
    { w: "iceberg",       pic: "🧊", pos: "noun", kind: "thing",  at: "polar", say: "It's an iceberg.",          ex: "An iceberg floats in the cold sea." },
    // khu nông trại (farm)
    { w: "chicken",       pic: "🐔", pos: "noun", kind: "animal", at: "farm", say: "It's a chicken.",           ex: "The chicken lays eggs." },
    { w: "duck",          pic: "🦆", pos: "noun", kind: "animal", at: "farm", say: "It's a duck.",              ex: "The duck swims in the pond." },
    { w: "cow",           pic: "🐄", pos: "noun", kind: "animal", at: "farm", say: "It's a cow.",               ex: "The cow gives us milk." },
    { w: "sheep",         pic: "🐑", pos: "noun", kind: "animal", at: "farm", say: "It's a sheep.",             ex: "The sheep is white and fluffy." },
    { w: "goat",          pic: "🐐", pos: "noun", kind: "animal", at: "farm", say: "It's a goat.",              ex: "The goat likes to climb." },
    { w: "rabbit",        pic: "🐇", pos: "noun", kind: "animal", at: "farm", say: "It's a rabbit.",            ex: "The rabbit hops and eats carrots." },
    { w: "hay",           pic: "🌾", pos: "noun", kind: "thing",  at: "farm", say: "It's hay.",                 ex: "The cow eats hay." },
    { w: "barn",          pic: "🛖", pos: "noun", kind: "thing",  at: "farm", say: "It's a barn.",              ex: "The animals sleep in the barn." },
    // khu chim (birds)
    { w: "peacock",       pic: "🦚", pos: "noun", kind: "animal", at: "birds", say: "It's a peacock.",           ex: "The peacock has a beautiful tail." },
    { w: "flamingo",      pic: "🦩", pos: "noun", kind: "animal", at: "birds", say: "It's a flamingo.",          ex: "A flamingo is pink and stands on one leg." },
    { w: "eagle",         pic: "🦅", pos: "noun", kind: "animal", at: "birds", say: "It's an eagle.",            ex: "An eagle can fly very high." },
    { w: "owl",           pic: "🦉", pos: "noun", kind: "animal", at: "birds", say: "It's an owl.",              ex: "The owl sleeps in the day." },
    { w: "feather",       pic: "🪶", pos: "noun", kind: "thing",  at: "birds", say: "It's a feather.",           ex: "A feather is light and soft." },
    { w: "beak",          pic: "🐦", pos: "noun", kind: "thing",  at: "birds", say: "It's a beak.",              ex: "The bird opens its beak." },
    { w: "wing",          pic: "🪽", pos: "noun", kind: "thing",  at: "birds", say: "It's a wing.",              ex: "The bird flaps its wing." },
    { w: "perch",         pic: "🪵", pos: "noun", kind: "thing",  at: "birds", say: "It's a perch.",             ex: "The owl sits on the perch." },
    // góc chăm sóc & lối vào (care)
    { w: "cage",          pic: "🔒", pos: "noun", kind: "thing",  at: "care", say: "It's a cage.",              ex: "The little bird is in the cage." },
    { w: "keeper",        pic: "🧑‍🌾", pos: "noun", kind: "thing",  at: "care", say: "It's a keeper.",            ex: "The keeper feeds the animals." },
    { w: "feed",          pic: "🥕", pos: "noun", kind: "thing",  at: "care", say: "It's feed.",                ex: "It is time to feed the rabbits." },
    { w: "tail",          pic: "🦊", pos: "noun", kind: "thing",  at: "care", say: "It's a tail.",              ex: "The fox has a long tail." },
    { w: "fur",           pic: "🐻", pos: "noun", kind: "thing",  at: "care", say: "It's fur.",                 ex: "The bear has thick, soft fur." },
    { w: "paw",           pic: "🐾", pos: "noun", kind: "thing",  at: "care", say: "It's a paw.",               ex: "The cat has a soft paw." },
    { w: "zoo map",       pic: "🗺️", pos: "noun", kind: "thing",  at: "care", say: "It's a zoo map.",           ex: "Look at the zoo map to find the lions." },
    { w: "binoculars",    pic: "🔭", pos: "noun", kind: "tool",   at: "care", say: "They're binoculars.",       ex: "Use binoculars to see the birds." }
  ],
  /* ---- 01/12 đợt 4: CÔNG XƯỞNG CƠ KHÍ (parts/interiors/workshop.js) ---- */
  workshop: [
    { w: "car", pic: "🚗", pos: "noun", kind: "machine", at: "vehicles", say: "It's a car.", ex: "My dad drives a blue car." },
    { w: "taxi", pic: "🚕", pos: "noun", kind: "machine", at: "vehicles", say: "It's a taxi.", ex: "We take a taxi to the airport." },
    { w: "bus", pic: "🚌", pos: "noun", kind: "machine", at: "vehicles", say: "It's a bus.", ex: "I go to school by bus." },
    { w: "truck", pic: "🚚", pos: "noun", kind: "machine", at: "vehicles", say: "It's a truck.", ex: "The truck carries big boxes." },
    { w: "van", pic: "🚐", pos: "noun", kind: "machine", at: "vehicles", say: "It's a van.", ex: "The van brings fresh bread." },
    { w: "tractor", pic: "🚜", pos: "noun", kind: "machine", at: "vehicles", say: "It's a tractor.", ex: "The farmer drives a green tractor." },
    { w: "ambulance", pic: "🚑", pos: "noun", kind: "machine", at: "vehicles", say: "It's an ambulance.", ex: "The ambulance takes sick people to the hospital." },
    { w: "police car", pic: "🚓", pos: "noun", kind: "machine", at: "vehicles", say: "It's a police car.", ex: "The police car has a loud siren." },
    { w: "motorbike", pic: "🏍️", pos: "noun", kind: "machine", at: "vehicles", say: "It's a motorbike.", ex: "Many people in Viet Nam ride a motorbike." },
    { w: "scooter", pic: "🛵", pos: "noun", kind: "machine", at: "vehicles", say: "It's a scooter.", ex: "He rides his scooter to the park." },
    { w: "train", pic: "🚆", pos: "noun", kind: "machine", at: "vehicles", say: "It's a train.", ex: "The train is very long." },
    { w: "tram", pic: "🚋", pos: "noun", kind: "machine", at: "vehicles", say: "It's a tram.", ex: "The tram runs along the street." },
    { w: "helicopter", pic: "🚁", pos: "noun", kind: "machine", at: "vehicles", say: "It's a helicopter.", ex: "A helicopter can fly over the city." },
    { w: "boat", pic: "⛵", pos: "noun", kind: "machine", at: "vehicles", say: "It's a boat.", ex: "We sail a small boat on the lake." },
    { w: "ship", pic: "🚢", pos: "noun", kind: "machine", at: "vehicles", say: "It's a ship.", ex: "A big ship carries boxes across the sea." },
    { w: "submarine", pic: "🌊", pos: "noun", kind: "machine", at: "vehicles", say: "It's a submarine.", ex: "A submarine goes under the water." },
    { w: "hot-air balloon", pic: "🎈", pos: "noun", kind: "machine", at: "vehicles", say: "It's a hot-air balloon.", ex: "The hot-air balloon floats in the sky." },
    { w: "bulldozer", pic: "🚧", pos: "noun", kind: "machine", at: "vehicles", say: "It's a bulldozer.", ex: "The bulldozer pushes the soil." },
    { w: "wheel", pic: "🛞", pos: "noun", kind: "thing", at: "parts", say: "It's a wheel.", ex: "The car has four wheels." },
    { w: "tire", pic: "⭕", pos: "noun", kind: "thing", at: "parts", say: "It's a tire.", ex: "My bike has a flat tire." },
    { w: "engine", pic: "🏎️", pos: "noun", kind: "thing", at: "parts", say: "It's an engine.", ex: "The engine is loud and hot." },
    { w: "brake", pic: "🛑", pos: "noun", kind: "thing", at: "parts", say: "It's a brake.", ex: "Press the brake to stop the car." },
    { w: "steering wheel", pic: "🕹️", pos: "noun", kind: "thing", at: "parts", say: "It's a steering wheel.", ex: "Hold the steering wheel with both hands." },
    { w: "seat belt", pic: "💺", pos: "noun", kind: "thing", at: "parts", say: "It's a seat belt.", ex: "Always wear your seat belt." },
    { w: "headlight", pic: "🔦", pos: "noun", kind: "thing", at: "parts", say: "It's a headlight.", ex: "Turn on the headlights at night." },
    { w: "side mirror", pic: "🪞", pos: "noun", kind: "thing", at: "parts", say: "It's a side mirror.", ex: "Look in the side mirror before you turn." },
    { w: "pedal", pic: "🦶", pos: "noun", kind: "thing", at: "parts", say: "It's a pedal.", ex: "Push the pedal to go faster." },
    { w: "chain", pic: "⛓️", pos: "noun", kind: "thing", at: "parts", say: "It's a chain.", ex: "The bike chain is dirty." },
    { w: "exhaust pipe", pic: "💨", pos: "noun", kind: "thing", at: "parts", say: "It's an exhaust pipe.", ex: "The exhaust pipe is very hot." },
    { w: "bumper", pic: "🚙", pos: "noun", kind: "thing", at: "parts", say: "It's a bumper.", ex: "The car has a small dent on the bumper." },
    { w: "handlebar", pic: "🚲", pos: "noun", kind: "thing", at: "parts", say: "It's a handlebar.", ex: "Hold the handlebar and look ahead." },
    { w: "windshield", pic: "🪟", pos: "noun", kind: "thing", at: "parts", say: "It's a windshield.", ex: "The windshield is dirty." },
    { w: "license plate", pic: "🔢", pos: "noun", kind: "thing", at: "parts", say: "It's a license plate.", ex: "The license plate has numbers and letters." },
    { w: "fuel tank", pic: "⛽", pos: "noun", kind: "thing", at: "parts", say: "It's a fuel tank.", ex: "The fuel tank is almost empty." },
    { w: "wrench", pic: "🔧", pos: "noun", kind: "tool", at: "tools", say: "It's a wrench.", ex: "Use a wrench to turn the bolt." },
    { w: "screwdriver", pic: "🪛", pos: "noun", kind: "tool", at: "tools", say: "It's a screwdriver.", ex: "I use a screwdriver to tighten the screw." },
    { w: "drill", pic: "🛠️", pos: "noun", kind: "tool", at: "tools", say: "It's a drill.", ex: "The drill makes a hole in the wall." },
    { w: "nail", pic: "📌", pos: "noun", kind: "tool", at: "tools", say: "It's a nail.", ex: "Hit the nail with a hammer." },
    { w: "screw", pic: "🔩", pos: "noun", kind: "tool", at: "tools", say: "It's a screw.", ex: "The screw holds the two boards together." },
    { w: "bolt", pic: "🔩", pos: "noun", kind: "tool", at: "tools", say: "It's a bolt.", ex: "The bolt is long and strong." },
    { w: "nut", pic: "⚙️", pos: "noun", kind: "tool", at: "tools", say: "It's a nut.", ex: "Put the nut on the bolt." },
    { w: "sandpaper", pic: "📄", pos: "noun", kind: "tool", at: "tools", say: "It's sandpaper.", ex: "Rub the wood with sandpaper." },
    { w: "paint roller", pic: "🖌️", pos: "noun", kind: "tool", at: "tools", say: "It's a paint roller.", ex: "Use a paint roller to paint the wall." },
    { w: "workbench", pic: "🪵", pos: "noun", kind: "tool", at: "tools", say: "It's a workbench.", ex: "He fixes the bike at the workbench." },
    { w: "car jack", pic: "⬆️", pos: "noun", kind: "machine", at: "machines", say: "It's a car jack.", ex: "Use a car jack to lift the car." },
    { w: "air pump", pic: "🌬️", pos: "noun", kind: "machine", at: "machines", say: "It's an air pump.", ex: "Pump the tire with an air pump." },
    { w: "oil can", pic: "🛢️", pos: "noun", kind: "machine", at: "machines", say: "It's an oil can.", ex: "Put a little oil on the chain." },
    { w: "forklift", pic: "📦", pos: "noun", kind: "machine", at: "machines", say: "It's a forklift.", ex: "The forklift lifts heavy boxes." },
    { w: "conveyor belt", pic: "🏭", pos: "noun", kind: "machine", at: "machines", say: "It's a conveyor belt.", ex: "Boxes move along the conveyor belt." },
    { w: "robot arm", pic: "🦾", pos: "noun", kind: "machine", at: "machines", say: "It's a robot arm.", ex: "The robot arm picks up the box." },
    { w: "crane", pic: "🏗️", pos: "noun", kind: "machine", at: "machines", say: "It's a crane.", ex: "The crane lifts the steel beam." },
    { w: "car lift", pic: "⏫", pos: "noun", kind: "machine", at: "machines", say: "It's a car lift.", ex: "The car is up on the car lift." },
    { w: "generator", pic: "⚡", pos: "noun", kind: "machine", at: "machines", say: "It's a generator.", ex: "The generator makes electricity." },
    { w: "hard hat", pic: "👷", pos: "noun", kind: "thing", at: "safety", say: "It's a hard hat.", ex: "Wear a hard hat on the building site." },
    { w: "welding mask", pic: "🥽", pos: "noun", kind: "thing", at: "safety", say: "It's a welding mask.", ex: "The welder wears a welding mask." },
    { w: "ear muffs", pic: "🎧", pos: "noun", kind: "thing", at: "safety", say: "They're ear muffs.", ex: "Wear ear muffs near loud machines." },
    { w: "safety boots", pic: "🥾", pos: "noun", kind: "thing", at: "safety", say: "They're safety boots.", ex: "Safety boots protect your feet." },
    { w: "work gloves", pic: "🧤", pos: "noun", kind: "thing", at: "safety", say: "They're work gloves.", ex: "Put on work gloves before you carry metal." },
    { w: "dust mask", pic: "😷", pos: "noun", kind: "thing", at: "safety", say: "It's a dust mask.", ex: "A dust mask keeps the dust out." },
    { w: "warning sign", pic: "⚠️", pos: "noun", kind: "thing", at: "safety", say: "It's a warning sign.", ex: "Read the warning sign: wet floor." }
  ],
  /* ---- (ngăn cách: mỗi nơi 1 khối, agent chỉ sửa khối của mình) ----
     ......
     ...... */
  /* ---- 01/12 đợt 4: WORLD FOOD EXPO (parts/interiors/foodexpo.js) ---- */
  foodexpo: [
    // ---- VIETNAM ----
    { w: "bun cha",           pic: "🍜", pos: "noun", kind: "food",  at: "vietnam",  say: "It's bun cha.",            ex: "Bun cha is from Vietnam." },
    { w: "egg coffee",        pic: "☕", pos: "noun", kind: "drink", at: "vietnam",  say: "It's egg coffee.",         ex: "Egg coffee is sweet and creamy." },
    { w: "summer roll",       pic: "🌯", pos: "noun", kind: "food",  at: "vietnam",  say: "It's a summer roll.",      ex: "I dip my summer roll in sauce." },
    { w: "rice noodles",      pic: "🍜", pos: "noun", kind: "food",  at: "vietnam",  say: "They're rice noodles.",    ex: "Rice noodles are thin and soft." },
    // ---- THAILAND ----
    { w: "pad thai",          pic: "🍝", pos: "noun", kind: "food",  at: "thailand", say: "It's pad thai.",           ex: "Pad thai is from Thailand." },
    { w: "tom yum",           pic: "🍲", pos: "noun", kind: "food",  at: "thailand", say: "It's tom yum soup.",       ex: "Tom yum is hot and sour." },
    { w: "green curry",       pic: "🍛", pos: "noun", kind: "food",  at: "thailand", say: "It's green curry.",        ex: "Green curry is spicy. I drink water." },
    { w: "mango sticky rice", pic: "🥭", pos: "noun", kind: "food",  at: "thailand", say: "It's mango sticky rice.",  ex: "Mango sticky rice is a sweet dessert." },
    // ---- JAPAN ----
    { w: "ramen",             pic: "🍜", pos: "noun", kind: "food",  at: "japan",    say: "It's ramen.",              ex: "Ramen is a hot noodle soup from Japan." },
    { w: "tempura",           pic: "🍤", pos: "noun", kind: "food",  at: "japan",    say: "It's tempura.",            ex: "I like shrimp tempura." },
    { w: "onigiri",           pic: "🍙", pos: "noun", kind: "food",  at: "japan",    say: "It's an onigiri.",         ex: "An onigiri is a rice ball." },
    { w: "mochi",             pic: "🍡", pos: "noun", kind: "food",  at: "japan",    say: "It's mochi.",              ex: "Mochi is soft and sweet." },
    // ---- KOREA ----
    { w: "kimchi",            pic: "🥬", pos: "noun", kind: "food",  at: "korea",    say: "It's kimchi.",             ex: "Kimchi is spicy cabbage from Korea." },
    { w: "bibimbap",          pic: "🍚", pos: "noun", kind: "food",  at: "korea",    say: "It's bibimbap.",           ex: "I mix my bibimbap with a spoon." },
    { w: "gimbap",            pic: "🍙", pos: "noun", kind: "food",  at: "korea",    say: "It's gimbap.",             ex: "Gimbap is a rice roll with vegetables." },
    // ---- CHINA ----
    { w: "dumplings",         pic: "🥟", pos: "noun", kind: "food",  at: "china",    say: "They're dumplings.",       ex: "We eat dumplings with chopsticks." },
    { w: "dim sum",           pic: "🥟", pos: "noun", kind: "food",  at: "china",    say: "It's dim sum.",            ex: "Dim sum comes in small baskets." },
    { w: "hot pot",           pic: "🍲", pos: "noun", kind: "food",  at: "china",    say: "It's a hot pot.",          ex: "We cook meat and vegetables in the hot pot." },
    { w: "fried rice",        pic: "🍚", pos: "noun", kind: "food",  at: "china",    say: "It's fried rice.",         ex: "Fried rice has egg and peas." },
    // ---- INDIA ----
    { w: "naan",              pic: "🫓", pos: "noun", kind: "food",  at: "india",    say: "It's naan.",               ex: "Naan is soft bread from India." },
    { w: "samosa",            pic: "🥟", pos: "noun", kind: "food",  at: "india",    say: "It's a samosa.",           ex: "A samosa is crispy and spicy." },
    { w: "biryani",           pic: "🍛", pos: "noun", kind: "food",  at: "india",    say: "It's biryani.",            ex: "Biryani is rice with spices and chicken." },
    { w: "lassi",             pic: "🥛", pos: "noun", kind: "drink", at: "india",    say: "It's a lassi.",            ex: "A mango lassi is a cold, sweet drink." },
    // ---- TURKEY ----
    { w: "kebab",             pic: "🍢", pos: "noun", kind: "food",  at: "turkey",   say: "It's a kebab.",            ex: "Kebab is from Turkey." },
    { w: "baklava",           pic: "🍯", pos: "noun", kind: "food",  at: "turkey",   say: "It's baklava.",            ex: "Baklava is very sweet." },
    { w: "turkish delight",   pic: "🍬", pos: "noun", kind: "food",  at: "turkey",   say: "It's Turkish delight.",    ex: "Turkish delight is a soft candy." },
    // ---- ITALY ----
    { w: "pasta",             pic: "🍝", pos: "noun", kind: "food",  at: "italy",    say: "It's pasta.",              ex: "Pasta is from Italy." },
    { w: "lasagna",           pic: "🍝", pos: "noun", kind: "food",  at: "italy",    say: "It's lasagna.",            ex: "Lasagna has cheese and tomato sauce." },
    { w: "gelato",            pic: "🍨", pos: "noun", kind: "food",  at: "italy",    say: "It's gelato.",             ex: "Gelato is Italian ice cream." },
    { w: "tiramisu",          pic: "🍰", pos: "noun", kind: "food",  at: "italy",    say: "It's tiramisu.",           ex: "Tiramisu is a cake with coffee." },
    // ---- FRANCE ----
    { w: "crepe",             pic: "🥞", pos: "noun", kind: "food",  at: "france",   say: "It's a crepe.",            ex: "I'd like a crepe with strawberries." },
    { w: "eclair",            pic: "🍫", pos: "noun", kind: "food",  at: "france",   say: "It's an eclair.",          ex: "An eclair has cream inside." },
    { w: "quiche",            pic: "🥧", pos: "noun", kind: "food",  at: "france",   say: "It's a quiche.",           ex: "A quiche has eggs and vegetables." },
    // ---- MEXICO ----
    { w: "taco",              pic: "🌮", pos: "noun", kind: "food",  at: "mexico",   say: "It's a taco.",             ex: "Can I try a taco, please?" },
    { w: "burrito",           pic: "🌯", pos: "noun", kind: "food",  at: "mexico",   say: "It's a burrito.",          ex: "A burrito is big. I eat it with my hands." },
    { w: "nachos",            pic: "🧀", pos: "noun", kind: "food",  at: "mexico",   say: "They're nachos.",          ex: "Nachos have cheese on top." },
    { w: "guacamole",         pic: "🥑", pos: "noun", kind: "food",  at: "mexico",   say: "It's guacamole.",          ex: "Guacamole is made from avocado." },
    // ---- USA ----
    { w: "burger",            pic: "🍔", pos: "noun", kind: "food",  at: "usa",      say: "It's a burger.",           ex: "I'd like a burger, please." },
    { w: "hot dog",           pic: "🌭", pos: "noun", kind: "food",  at: "usa",      say: "It's a hot dog.",          ex: "A hot dog has mustard and ketchup." },
    { w: "donut",             pic: "🍩", pos: "noun", kind: "food",  at: "usa",      say: "It's a donut.",            ex: "The donut is pink and sweet." },
    { w: "waffle",            pic: "🧇", pos: "noun", kind: "food",  at: "usa",      say: "It's a waffle.",           ex: "I eat a waffle with syrup." },
    // ---- CUTLERY: đồ ăn uống ----
    { w: "teaspoon",          pic: "🥄", pos: "noun", kind: "tool",  at: "cutlery",  say: "It's a teaspoon.",         ex: "Use a teaspoon for your tea." },
    { w: "steak knife",       pic: "🔪", pos: "noun", kind: "tool",  at: "cutlery",  say: "It's a steak knife.",      ex: "A steak knife is sharp. Be careful!" },
    { w: "saucer",            pic: "🍽️", pos: "noun", kind: "thing", at: "cutlery",  say: "It's a saucer.",           ex: "The cup is on the saucer." },
    { w: "teapot",            pic: "🫖", pos: "noun", kind: "thing", at: "cutlery",  say: "It's a teapot.",           ex: "The teapot is full of hot tea." },
    { w: "teacup",            pic: "🍵", pos: "noun", kind: "thing", at: "cutlery",  say: "It's a teacup.",           ex: "My teacup is small and white." },
    { w: "jug",               pic: "🏺", pos: "noun", kind: "thing", at: "cutlery",  say: "It's a jug.",              ex: "There is cold water in the jug." },
    { w: "placemat",          pic: "🧺", pos: "noun", kind: "thing", at: "cutlery",  say: "It's a placemat.",         ex: "Put the plate on the placemat." },
    { w: "wine glass",        pic: "🍷", pos: "noun", kind: "thing", at: "cutlery",  say: "It's a wine glass.",       ex: "The wine glass is tall." },
    { w: "salad bowl",        pic: "🥗", pos: "noun", kind: "thing", at: "cutlery",  say: "It's a salad bowl.",       ex: "We mix the salad in a big salad bowl." },
    { w: "toothpick",         pic: "🪥", pos: "noun", kind: "thing", at: "cutlery",  say: "It's a toothpick.",        ex: "A toothpick is small and thin." },
    // ---- KITCHEN: bếp, dụng cụ nấu ----
    { w: "frying pan",        pic: "🍳", pos: "noun", kind: "tool",  at: "kitchen",  say: "It's a frying pan.",       ex: "I fry an egg in the frying pan." },
    { w: "pot",               pic: "🥘", pos: "noun", kind: "tool",  at: "kitchen",  say: "It's a pot.",              ex: "The soup is in the big pot." },
    { w: "cutting board",     pic: "🪵", pos: "noun", kind: "tool",  at: "kitchen",  say: "It's a cutting board.",    ex: "Cut the carrots on the cutting board." },
    { w: "whisk",             pic: "🥣", pos: "noun", kind: "tool",  at: "kitchen",  say: "It's a whisk.",            ex: "I mix the eggs with a whisk." },
    { w: "grater",            pic: "🧀", pos: "noun", kind: "tool",  at: "kitchen",  say: "It's a grater.",           ex: "Use the grater for cheese." },
    { w: "chef's hat",        pic: "👨‍🍳", pos: "noun", kind: "thing", at: "kitchen",  say: "It's a chef's hat.",       ex: "The chef wears a tall white hat." },
    { w: "wok",               pic: "🥘", pos: "noun", kind: "tool",  at: "kitchen",  say: "It's a wok.",              ex: "We cook fried rice in a wok." },
    { w: "spatula",           pic: "🍳", pos: "noun", kind: "tool",  at: "kitchen",  say: "It's a spatula.",          ex: "Turn the pancake with the spatula." },
    { w: "colander",          pic: "🥣", pos: "noun", kind: "tool",  at: "kitchen",  say: "It's a colander.",         ex: "Put the pasta in the colander." },
    { w: "oven mitt",         pic: "🧤", pos: "noun", kind: "thing", at: "kitchen",  say: "It's an oven mitt.",       ex: "Wear an oven mitt. The pan is hot!" },
    // ---- SPICE: gia vị ----
    { w: "pepper",            pic: "🌶️", pos: "noun", kind: "food",  at: "spice",    say: "It's black pepper.",       ex: "Add a little pepper to the soup." },
    { w: "cinnamon",          pic: "🍂", pos: "noun", kind: "food",  at: "spice",    say: "It's cinnamon.",           ex: "Cinnamon smells sweet and warm." },
    { w: "turmeric",          pic: "🟡", pos: "noun", kind: "food",  at: "spice",    say: "It's turmeric.",           ex: "Turmeric makes curry yellow." },
    { w: "star anise",        pic: "⭐", pos: "noun", kind: "food",  at: "spice",    say: "It's star anise.",         ex: "Star anise looks like a little star." },
    { w: "basil",             pic: "🌿", pos: "noun", kind: "plant", at: "spice",    say: "It's basil.",              ex: "I put fresh basil on my pizza." },
    { w: "mint",              pic: "🍃", pos: "noun", kind: "plant", at: "spice",    say: "It's mint.",               ex: "Mint tea is cool and fresh." },
    { w: "soy sauce",         pic: "🍶", pos: "noun", kind: "food",  at: "spice",    say: "It's soy sauce.",          ex: "Soy sauce is salty and dark." },
    { w: "vanilla",           pic: "🌼", pos: "noun", kind: "food",  at: "spice",    say: "It's vanilla.",            ex: "I like vanilla ice cream." },
    { w: "mustard",           pic: "🌭", pos: "noun", kind: "food",  at: "spice",    say: "It's mustard.",            ex: "Mustard is yellow and a bit spicy." },
    { w: "vinegar",           pic: "🍾", pos: "noun", kind: "food",  at: "spice",    say: "It's vinegar.",            ex: "Vinegar tastes sour." },
    { w: "curry powder",      pic: "🥄", pos: "noun", kind: "food",  at: "spice",    say: "It's curry powder.",       ex: "Curry powder is a mix of spices." },
    // ---- TASTE: vị ----
    { w: "sweet",             pic: "🧁", pos: "adj",  kind: "thing", at: "taste",    say: "It's sweet.",              ex: "The cupcake is very sweet." },
    { w: "sour",              pic: "🍋", pos: "adj",  kind: "thing", at: "taste",    say: "It's sour.",               ex: "A lemon is sour." },
    { w: "salty",             pic: "🧂", pos: "adj",  kind: "thing", at: "taste",    say: "It's salty.",              ex: "The chips are too salty." },
    { w: "bitter",            pic: "☕", pos: "adj",  kind: "thing", at: "taste",    say: "It's bitter.",             ex: "Black coffee is bitter." },
    { w: "spicy",             pic: "🔥", pos: "adj",  kind: "thing", at: "taste",    say: "It's spicy.",              ex: "Chili is hot and spicy." }
  ],
  /* ---- (ngăn cách) ----
     ......
     ...... */
  /* ---- 01/12 đợt 4: HEART & MIND CENTER – tính cách & cảm xúc (parts/interiors/mindcenter.js) ---- */
  mindcenter: [
    // khu cảm xúc (emotions) – tính từ
    { w: "happy",        pic: "😊", pos: "adjective", kind: "feeling", at: "emotions", say: "It means you feel good and glad.",            ex: "I feel happy when I play with my friends." },
    { w: "sad",          pic: "😢", pos: "adjective", kind: "feeling", at: "emotions", say: "It means you feel unhappy.",                  ex: "She feels sad because her pet is sick." },
    { w: "angry",        pic: "😠", pos: "adjective", kind: "feeling", at: "emotions", say: "It means you feel very cross.",               ex: "He is angry because his toy is broken." },
    { w: "scared",       pic: "😨", pos: "adjective", kind: "feeling", at: "emotions", say: "It means you feel afraid.",                   ex: "I feel scared in the dark." },
    { w: "surprised",    pic: "😲", pos: "adjective", kind: "feeling", at: "emotions", say: "It means something new happens suddenly.",    ex: "She was surprised by the birthday party." },
    { w: "excited",      pic: "🤩", pos: "adjective", kind: "feeling", at: "emotions", say: "It means you are very happy about something.", ex: "I am excited about our school trip." },
    { w: "bored",        pic: "😑", pos: "adjective", kind: "feeling", at: "emotions", say: "It means you have nothing fun to do.",        ex: "I feel bored on rainy days." },
    { w: "tired",        pic: "😴", pos: "adjective", kind: "feeling", at: "emotions", say: "It means you need to rest.",                  ex: "I am tired after the football game." },
    { w: "worried",      pic: "😟", pos: "adjective", kind: "feeling", at: "emotions", say: "It means you think something bad may happen.", ex: "She is worried about her exam." },
    { w: "nervous",      pic: "😬", pos: "adjective", kind: "feeling", at: "emotions", say: "It means you feel a little afraid before something.", ex: "I feel nervous before a test." },
    { w: "proud",        pic: "🏅", pos: "adjective", kind: "feeling", at: "emotions", say: "It means you feel good about what you did.",  ex: "I am proud of my drawing." },
    { w: "shy",          pic: "🙈", pos: "adjective", kind: "feeling", at: "emotions", say: "It means you feel nervous with new people.", ex: "She is shy on the first day of school." },
    { w: "lonely",       pic: "😔", pos: "adjective", kind: "feeling", at: "emotions", say: "It means you feel alone and want a friend.",  ex: "He feels lonely in his new school." },
    { w: "calm",         pic: "😌", pos: "adjective", kind: "feeling", at: "emotions", say: "It means you feel quiet and relaxed.",        ex: "I feel calm when I listen to soft music." },
    { w: "confused",     pic: "😕", pos: "adjective", kind: "feeling", at: "emotions", say: "It means you do not understand.",             ex: "I am confused. Can you help me?" },
    { w: "embarrassed",  pic: "😳", pos: "adjective", kind: "feeling", at: "emotions", say: "It means you feel silly in front of people.", ex: "He was embarrassed when he fell in class." },
    { w: "jealous",      pic: "😒", pos: "adjective", kind: "feeling", at: "emotions", say: "It means you want what another person has.",  ex: "She felt jealous of her friend's new bike." },
    { w: "grateful",     pic: "🙏", pos: "adjective", kind: "feeling", at: "emotions", say: "It means you feel thankful.",                 ex: "I am grateful for my kind teacher." },
    { w: "upset",        pic: "🙁", pos: "adjective", kind: "feeling", at: "emotions", say: "It means you feel sad and a little angry.",   ex: "He is upset because he lost the game." },
    { w: "disappointed", pic: "😞", pos: "adjective", kind: "feeling", at: "emotions", say: "It means you wanted something good, but it did not happen.", ex: "I was disappointed when the trip was cancelled." },
    // khu tính cách (personality) – tính từ; hàng cuối là 3 cặp đối lập
    { w: "friendly",     pic: "👋", pos: "adjective", kind: "trait", at: "personality", say: "She is friendly.",         ex: "My new classmate is friendly and says hello to everyone." },
    { w: "brave",        pic: "🦁", pos: "adjective", kind: "trait", at: "personality", say: "He is brave.",             ex: "The brave boy helped the little dog." },
    { w: "honest",       pic: "⚖️", pos: "adjective", kind: "trait", at: "personality", say: "He is honest.",            ex: "She is honest. She always tells the truth." },
    { w: "funny",        pic: "😂", pos: "adjective", kind: "trait", at: "personality", say: "She is funny.",            ex: "My brother is funny. He makes us laugh." },
    { w: "polite",       pic: "🎩", pos: "adjective", kind: "trait", at: "personality", say: "He is polite.",            ex: "A polite child says please and thank you." },
    { w: "patient",      pic: "⏳", pos: "adjective", kind: "trait", at: "personality", say: "She is patient.",          ex: "Our teacher is patient. She waits for us." },
    { w: "helpful",      pic: "🤲", pos: "adjective", kind: "trait", at: "personality", say: "He is helpful.",           ex: "Tom is helpful. He carries my heavy bag." },
    { w: "creative",     pic: "🎨", pos: "adjective", kind: "trait", at: "personality", say: "She is creative.",         ex: "My sister is creative. She makes toys from paper." },
    { w: "careful",      pic: "🔎", pos: "adjective", kind: "trait", at: "personality", say: "He is careful.",           ex: "Be careful with the hot soup." },
    { w: "curious",      pic: "🐱", pos: "adjective", kind: "trait", at: "personality", say: "She is curious.",          ex: "I am curious about stars and planets." },
    { w: "cheerful",     pic: "🌞", pos: "adjective", kind: "trait", at: "personality", say: "He is cheerful.",          ex: "My grandpa is cheerful every morning." },
    { w: "clever",       pic: "🧠", pos: "adjective", kind: "trait", at: "personality", say: "She is clever.",           ex: "The clever girl solved the puzzle quickly." },
    { w: "hard-working", pic: "🐝", pos: "adjective", kind: "trait", at: "personality", say: "He is hard-working.",      ex: "A hard-working student does homework every day." },
    { w: "lazy",         pic: "🦥", pos: "adjective", kind: "trait", at: "personality", say: "He is lazy. It is the opposite of hard-working.", ex: "The lazy cat sleeps all day." },
    { w: "generous",     pic: "🎁", pos: "adjective", kind: "trait", at: "personality", say: "She is generous.",         ex: "She is generous. She gives food to her friends." },
    { w: "selfish",      pic: "🙅", pos: "adjective", kind: "trait", at: "personality", say: "He is selfish. It is the opposite of generous.", ex: "A selfish child does not share toys." },
    { w: "kind",         pic: "🤗", pos: "adjective", kind: "trait", at: "personality", say: "She is kind.",             ex: "My teacher is kind to everyone." },
    { w: "rude",         pic: "🙄", pos: "adjective", kind: "trait", at: "personality", say: "He is rude. It is the opposite of polite.", ex: "It is rude to shout at people." },
    // khu bình tĩnh (calm)
    { w: "deep breath",    pic: "🌬️", pos: "noun", kind: "tool", at: "calm", say: "It means breathing in slowly and out slowly.", ex: "Take a deep breath when you feel angry." },
    { w: "hug",            pic: "🧸", pos: "noun", kind: "tool", at: "calm", say: "It means holding someone with your arms.",     ex: "A hug from Mum makes me feel better." },
    { w: "journal",        pic: "📔", pos: "noun", kind: "tool", at: "calm", say: "It's a book for your feelings.",               ex: "I write my feelings in my journal every night." },
    { w: "stress ball",    pic: "🥎", pos: "noun", kind: "tool", at: "calm", say: "It's a soft ball you squeeze.",                ex: "I squeeze a stress ball when I feel nervous." },
    { w: "music",          pic: "🎧", pos: "noun", kind: "tool", at: "calm", say: "It's sound that makes you feel calm or happy.", ex: "Soft music helps me feel calm." },
    { w: "feelings chart", pic: "📊", pos: "noun", kind: "tool", at: "calm", say: "It's a picture chart of faces and feelings.",  ex: "I point to the feelings chart and say how I feel." },
    { w: "mood meter",     pic: "🎚️", pos: "noun", kind: "tool", at: "calm", say: "It's a four-colour board for your mood.",      ex: "Today I am in the yellow on the mood meter." },
    { w: "stretch",        pic: "🧘", pos: "verb", kind: "tool", at: "calm", say: "It means you make your body long and loose.",  ex: "Stretch your arms up and breathe slowly." },
    { w: "count to ten",   pic: "🔟", pos: "verb", kind: "tool", at: "calm", say: "It means you say one to ten slowly.",          ex: "Count to ten before you answer when you are angry." },
    // khu kết bạn (friends)
    { w: "share",      pic: "🍰", pos: "verb",   kind: "action", at: "friends", say: "It means you give a part to another person.",     ex: "I share my cake with my friend." },
    { w: "say sorry",  pic: "💐", pos: "verb",   kind: "action", at: "friends", say: "It means you tell someone you are sorry.",        ex: "I say sorry when I make a mistake." },
    { w: "thank you",  pic: "🎁", pos: "phrase", kind: "action", at: "friends", say: "It means you show you are grateful.",             ex: "I say thank you when someone helps me." },
    { w: "listen",     pic: "👂", pos: "verb",   kind: "action", at: "friends", say: "It means you hear and pay attention.",            ex: "A good friend listens to you." },
    { w: "take turns", pic: "🔁", pos: "verb",   kind: "action", at: "friends", say: "It means one person goes first, then the next.", ex: "We take turns on the swing." },
    { w: "smile",      pic: "😄", pos: "verb",   kind: "action", at: "friends", say: "It means your mouth goes up when you are happy.", ex: "I smile at my new classmate." },
    { w: "compliment", pic: "💬", pos: "noun",   kind: "action", at: "friends", say: "It's a kind thing you say about someone.",        ex: "She gave me a nice compliment about my drawing." },
    { w: "forgive",    pic: "🕊️", pos: "verb",   kind: "action", at: "friends", say: "It means you are not angry with someone any more.", ex: "I forgive my friend because she said sorry." }
  ],
  /* ---- (ngăn cách) ----
     ......
     ...... */
  /* ---- 02/12 đợt 5: MEGA STADIUM (parts/interiors/stadium.js) ---- */
  stadium: [
    { w: "pitch", pic: "🏟️", pos: "noun", kind: "place", at: "field", say: "It's the green field where we play football.", ex: "The players run onto the pitch." },
    { w: "goal", pic: "🥅", pos: "noun", kind: "equipment", at: "field", say: "It's a goal. The ball goes in here.", ex: "He kicks the ball into the goal." },
    { w: "football", pic: "⚽", pos: "noun", kind: "equipment", at: "field", say: "It's a football.", ex: "I kick the football to my friend." },
    { w: "corner flag", pic: "🚩", pos: "noun", kind: "equipment", at: "field", say: "It's a small flag in the corner of the pitch.", ex: "The ball goes out near the corner flag." },
    { w: "track", pic: "🏃", pos: "noun", kind: "place", at: "field", say: "It's the road around the pitch. Runners use it.", ex: "She runs fast on the track." },
    { w: "finish line", pic: "🏁", pos: "noun", kind: "place", at: "field", say: "It's the line at the end of a race.", ex: "He crosses the finish line first." },
    { w: "starting block", pic: "⏱️", pos: "noun", kind: "equipment", at: "field", say: "Runners put their feet on it to start fast.", ex: "The runner is on the starting block." },
    { w: "baton", pic: "📏", pos: "noun", kind: "equipment", at: "field", say: "It's a short stick. Runners pass it in a relay race.", ex: "She gives the baton to her friend." },
    { w: "hurdle", pic: "🚧", pos: "noun", kind: "equipment", at: "field", say: "It's a low fence. Runners jump over it.", ex: "He jumps over the hurdle." },
    { w: "grandstand", pic: "🏟️", pos: "noun", kind: "place", at: "stands", say: "It's a big place with many seats. Fans sit here.", ex: "The grandstand is full of fans." },
    { w: "scoreboard", pic: "📟", pos: "noun", kind: "equipment", at: "stands", say: "It shows the score and the time.", ex: "Look at the scoreboard. It is two to one." },
    { w: "floodlight", pic: "💡", pos: "noun", kind: "equipment", at: "stands", say: "It's a very strong light for night games.", ex: "The floodlights are on tonight." },
    { w: "big screen", pic: "📺", pos: "noun", kind: "equipment", at: "stands", say: "It's a very large TV. You can see the game on it.", ex: "We watch the replay on the big screen." },
    { w: "megaphone", pic: "📣", pos: "noun", kind: "equipment", at: "stands", say: "It makes your voice loud.", ex: "The fan shouts through a megaphone." },
    { w: "tunnel", pic: "🕳️", pos: "noun", kind: "place", at: "stands", say: "It's the way the players walk onto the pitch.", ex: "The team walks out of the tunnel." },
    { w: "commentary box", pic: "🎙️", pos: "noun", kind: "place", at: "stands", say: "It's a small room. A commentator talks about the game here.", ex: "He talks in the commentary box." },
    { w: "substitute bench", pic: "🪑", pos: "noun", kind: "place", at: "stands", say: "Players sit here when they are not playing.", ex: "The new player sits on the substitute bench." },
    { w: "pom-poms", pic: "🎉", pos: "noun", kind: "equipment", at: "stands", say: "They are soft balls on sticks. Cheerleaders shake them.", ex: "The cheerleaders shake their pom-poms." },
    { w: "swimming pool", pic: "🏊", pos: "noun", kind: "place", at: "pool", say: "It's a big pool for swimming.", ex: "We swim in the swimming pool." },
    { w: "lane", pic: "🔢", pos: "noun", kind: "place", at: "pool", say: "It's one path for one swimmer or runner.", ex: "I swim in lane four." },
    { w: "diving board", pic: "🤸", pos: "noun", kind: "equipment", at: "pool", say: "You jump from it into the water.", ex: "She jumps off the diving board." },
    { w: "goggles", pic: "🥽", pos: "noun", kind: "equipment", at: "pool", say: "You wear them to keep water out of your eyes.", ex: "I wear goggles in the pool." },
    { w: "swim cap", pic: "🧢", pos: "noun", kind: "clothing", at: "pool", say: "You wear it on your head to swim.", ex: "She puts on a swim cap." },
    { w: "lifeguard chair", pic: "⛑️", pos: "noun", kind: "equipment", at: "pool", say: "It's a high chair. The lifeguard watches the pool.", ex: "The lifeguard sits on the high chair." },
    { w: "kickboard", pic: "🟦", pos: "noun", kind: "equipment", at: "pool", say: "It's a foam board. You hold it to learn to kick.", ex: "I hold the kickboard and kick my legs." },
    { w: "life ring", pic: "⭕", pos: "noun", kind: "equipment", at: "pool", say: "It's a ring that floats. It can save a person.", ex: "He throws the life ring to the swimmer." },
    { w: "flippers", pic: "🦶", pos: "noun", kind: "equipment", at: "pool", say: "You wear them on your feet to swim fast.", ex: "I wear flippers to swim fast." },
    { w: "swimsuit", pic: "🩱", pos: "noun", kind: "clothing", at: "pool", say: "You wear it to go swimming.", ex: "She wears a pink swimsuit." },
    { w: "basketball court", pic: "🏀", pos: "noun", kind: "place", at: "court", say: "It's the floor where people play basketball.", ex: "They play on the basketball court." },
    { w: "hoop", pic: "🏀", pos: "noun", kind: "equipment", at: "court", say: "It's the ring you throw the ball into.", ex: "He shoots the ball into the hoop." },
    { w: "volleyball", pic: "🏐", pos: "noun", kind: "sport", at: "court", say: "It's a game. Two teams hit a ball over a net.", ex: "We play volleyball after school." },
    { w: "badminton racket", pic: "🏸", pos: "noun", kind: "equipment", at: "court", say: "You hit the shuttlecock with it.", ex: "I hold a badminton racket." },
    { w: "shuttlecock", pic: "🏸", pos: "noun", kind: "equipment", at: "court", say: "It's a small thing with feathers. You hit it in badminton.", ex: "The shuttlecock flies over the net." },
    { w: "table tennis", pic: "🏓", pos: "noun", kind: "sport", at: "court", say: "It's a small game on a table with a little ball.", ex: "My brother plays table tennis well." },
    { w: "boxing", pic: "🥊", pos: "noun", kind: "sport", at: "court", say: "It's a sport. Two people fight with gloves in a ring.", ex: "Boxing is a hard sport." },
    { w: "boxing gloves", pic: "🥊", pos: "noun", kind: "equipment", at: "court", say: "You wear them on your hands to box.", ex: "He puts on red boxing gloves." },
    { w: "punching bag", pic: "🎒", pos: "noun", kind: "equipment", at: "court", say: "It's a heavy bag. You hit it to get strong.", ex: "She hits the punching bag." },
    { w: "judo", pic: "🥋", pos: "noun", kind: "sport", at: "court", say: "It's a sport from Japan. People wear white clothes.", ex: "My sister learns judo on Saturday." },
    { w: "trophy", pic: "🏆", pos: "noun", kind: "award", at: "gear", say: "It's a golden cup. The winner gets it.", ex: "Our team wins the trophy." },
    { w: "medal", pic: "🏅", pos: "noun", kind: "award", at: "gear", say: "It's a small round prize. You wear it on your neck.", ex: "She gets a gold medal." },
    { w: "jersey", pic: "👕", pos: "noun", kind: "clothing", at: "gear", say: "It's a sports shirt with a number.", ex: "He wears a red jersey." },
    { w: "shin guard", pic: "🦵", pos: "noun", kind: "clothing", at: "gear", say: "It protects the front of your leg.", ex: "I put on my shin guards." },
    { w: "football boots", pic: "👟", pos: "noun", kind: "clothing", at: "gear", say: "They are shoes for football.", ex: "My football boots are new." },
    { w: "red card", pic: "🟥", pos: "noun", kind: "equipment", at: "gear", say: "The referee shows it. The player must leave.", ex: "The referee shows a red card." },
    { w: "yellow card", pic: "🟨", pos: "noun", kind: "equipment", at: "gear", say: "The referee shows it as a warning.", ex: "He gets a yellow card." },
    { w: "armband", pic: "💪", pos: "noun", kind: "clothing", at: "gear", say: "The team leader wears it on the arm.", ex: "The captain wears an armband." },
    { w: "referee", pic: "🧑‍⚖️", pos: "noun", kind: "person", at: "gear", say: "The referee decides the rules in a game.", ex: "The referee blows the whistle." },
    { w: "goalkeeper", pic: "🧤", pos: "noun", kind: "person", at: "gear", say: "This player stops the ball near the goal.", ex: "The goalkeeper catches the ball." },
    { w: "starting gun", pic: "💥", pos: "noun", kind: "equipment", at: "gear", say: "It makes a loud sound. A race begins.", ex: "The starting gun goes bang!" },
    { w: "cone", pic: "🔺", pos: "noun", kind: "equipment", at: "gear", say: "It's an orange marker for training.", ex: "We run around the cones." },
    { w: "podium", pic: "🥇", pos: "noun", kind: "place", at: "gear", say: "It's a stand with three steps. Winners stand on it.", ex: "The winner stands on the podium." },
    { w: "trampoline", pic: "🤸", pos: "noun", kind: "equipment", at: "gym", say: "You jump high on it.", ex: "The children jump on the trampoline." },
    { w: "balance beam", pic: "🤸", pos: "noun", kind: "equipment", at: "gym", say: "It's a narrow wood bar. Gymnasts walk on it.", ex: "She walks along the balance beam." },
    { w: "parallel bars", pic: "🤸", pos: "noun", kind: "equipment", at: "gym", say: "They are two bars. Gymnasts swing on them.", ex: "He swings on the parallel bars." },
    { w: "pull-up bar", pic: "💪", pos: "noun", kind: "equipment", at: "gym", say: "You hang on it and pull your body up.", ex: "I do ten pull-ups on the bar." },
    { w: "yoga mat", pic: "🧘", pos: "noun", kind: "equipment", at: "gym", say: "It's a soft mat for stretching.", ex: "She sits on a yoga mat." },
    { w: "treadmill", pic: "🏃", pos: "noun", kind: "equipment", at: "gym", say: "You run on it, but you stay in the room.", ex: "My dad runs on the treadmill." },
    { w: "exercise bike", pic: "🚴", pos: "noun", kind: "equipment", at: "gym", say: "It's a bike that does not move.", ex: "I ride the exercise bike." },
    { w: "medicine ball", pic: "⚫", pos: "noun", kind: "equipment", at: "gym", say: "It's a heavy ball for strong arms.", ex: "We throw the medicine ball." },
    { w: "kettlebell", pic: "🏋️", pos: "noun", kind: "equipment", at: "gym", say: "It's a heavy iron ball with a handle.", ex: "He lifts a small kettlebell." },
    { w: "dumbbell", pic: "🏋️", pos: "noun", kind: "equipment", at: "gym", say: "It's a short bar with a weight on each end.", ex: "I lift a dumbbell with my arm." },
    { w: "barbell", pic: "🏋️", pos: "noun", kind: "equipment", at: "gym", say: "It's a long bar with heavy weights.", ex: "He lifts the barbell over his head." },
    { w: "climbing wall", pic: "🧗", pos: "noun", kind: "equipment", at: "gym", say: "It's a tall wall with colourful holds. You climb it.", ex: "I climb the wall to the top." },
    { w: "javelin", pic: "🏹", pos: "noun", kind: "equipment", at: "athletics", say: "It's a long stick. Athletes throw it far.", ex: "She throws the javelin far." },
    { w: "archery target", pic: "🎯", pos: "noun", kind: "equipment", at: "athletics", say: "It's a round board with circles. You shoot arrows at it.", ex: "The arrow hits the archery target." },
    { w: "discus", pic: "🥏", pos: "noun", kind: "equipment", at: "athletics", say: "It's a flat, round plate. Athletes throw it.", ex: "He throws the discus." },
    { w: "shot put", pic: "⚫", pos: "noun", kind: "equipment", at: "athletics", say: "It's a heavy metal ball. Athletes push it far.", ex: "The shot put is very heavy." },
    { w: "sandpit", pic: "🏖️", pos: "noun", kind: "place", at: "athletics", say: "It's a box of sand. Athletes land in it.", ex: "She lands in the sandpit after the long jump." },
    { w: "high jump", pic: "🤸", pos: "noun", kind: "sport", at: "athletics", say: "Athletes jump over a high bar.", ex: "He wins the high jump." },
    { w: "stretcher", pic: "🚑", pos: "noun", kind: "equipment", at: "athletics", say: "It's a bed to carry a hurt person.", ex: "They carry him on a stretcher." }
  ],
  /* ---- (ngăn cách) ----
     ......
     ...... */
  /* ---- 02/12 đợt 5: ROBOTICS LAB (parts/interiors/robotics.js) ---- */
  robotics: [
    /* robots – phòng trưng bày robot (tây-bắc) */
    { w: "humanoid robot", pic: "🤖", pos: "noun", kind: "machine", at: "robots", say: "It's a humanoid robot.", ex: "The humanoid robot can walk and wave." },
    { w: "robot dog", pic: "🐕", pos: "noun", kind: "machine", at: "robots", say: "It's a robot dog.", ex: "The robot dog can sit and run." },
    { w: "drone", pic: "🚁", pos: "noun", kind: "machine", at: "robots", say: "It's a drone.", ex: "The drone flies over the park." },
    { w: "mars rover", pic: "🛰️", pos: "noun", kind: "machine", at: "robots", say: "It's a Mars rover.", ex: "The Mars rover drives on red sand." },
    { w: "robot vacuum", pic: "🧹", pos: "noun", kind: "machine", at: "robots", say: "It's a robot vacuum.", ex: "The robot vacuum cleans my room." },
    { w: "delivery robot", pic: "📦", pos: "noun", kind: "machine", at: "robots", say: "It's a delivery robot.", ex: "The delivery robot brings a small box." },
    { w: "robot spider", pic: "🕷️", pos: "noun", kind: "machine", at: "robots", say: "It's a robot spider.", ex: "The robot spider has eight legs." },
    { w: "robot fish", pic: "🐟", pos: "noun", kind: "machine", at: "robots", say: "It's a robot fish.", ex: "The robot fish swims in the tank." },
    { w: "robot snake", pic: "🐍", pos: "noun", kind: "machine", at: "robots", say: "It's a robot snake.", ex: "The robot snake can go into small holes." },
    { w: "robot waiter", pic: "🍽️", pos: "noun", kind: "machine", at: "robots", say: "It's a robot waiter.", ex: "The robot waiter brings us juice." },
    { w: "robot bird", pic: "🐦", pos: "noun", kind: "machine", at: "robots", say: "It's a robot bird.", ex: "The robot bird can sing and fly." },
    /* parts – bộ phận robot (đông-bắc) */
    { w: "servo motor", pic: "⚙️", pos: "noun", kind: "machine", at: "parts", say: "It's a servo motor.", ex: "A servo motor turns the robot's arm." },
    { w: "motion sensor", pic: "📡", pos: "noun", kind: "machine", at: "parts", say: "It's a motion sensor.", ex: "The motion sensor turns on the light." },
    { w: "light sensor", pic: "🔆", pos: "noun", kind: "machine", at: "parts", say: "It's a light sensor.", ex: "The light sensor sees day and night." },
    { w: "touch sensor", pic: "👆", pos: "noun", kind: "machine", at: "parts", say: "It's a touch sensor.", ex: "Touch the sensor and the robot stops." },
    { w: "circuit board", pic: "🟩", pos: "noun", kind: "machine", at: "parts", say: "It's a circuit board.", ex: "The circuit board is the robot's brain." },
    { w: "microchip", pic: "🔲", pos: "noun", kind: "machine", at: "parts", say: "It's a microchip.", ex: "A microchip is very small." },
    { w: "charging station", pic: "🔋", pos: "noun", kind: "machine", at: "parts", say: "It's a charging station.", ex: "The robot sleeps at the charging station." },
    { w: "power cable", pic: "🔌", pos: "noun", kind: "machine", at: "parts", say: "It's a power cable.", ex: "Plug the power cable into the wall." },
    { w: "light strip", pic: "☀️", pos: "noun", kind: "machine", at: "parts", say: "It's a light strip.", ex: "The light strip glows blue on the robot." },
    { w: "voice sensor", pic: "🎤", pos: "noun", kind: "machine", at: "parts", say: "It's a voice sensor.", ex: "The robot hears you with a voice sensor." },
    { w: "smart camera", pic: "📷", pos: "noun", kind: "machine", at: "parts", say: "It's a smart camera.", ex: "The smart camera is the robot's eye." },
    /* coding – lập trình + AI cơ bản (tây) */
    { w: "program", pic: "💻", pos: "noun", kind: "thing", at: "coding", say: "It's a program.", ex: "I wrote a program for my robot." },
    { w: "code block", pic: "🧩", pos: "noun", kind: "thing", at: "coding", say: "It's a code block.", ex: "Drag a code block to the screen." },
    { w: "loop", pic: "🔁", pos: "noun", kind: "thing", at: "coding", say: "It's a loop.", ex: "A loop does the same thing again and again." },
    { w: "command", pic: "📢", pos: "noun", kind: "thing", at: "coding", say: "It's a command.", ex: "\"Turn left\" is a command." },
    { w: "bug", pic: "🐞", pos: "noun", kind: "thing", at: "coding", say: "It's a bug.", ex: "There is a bug in my program." },
    { w: "sequence", pic: "🔢", pos: "noun", kind: "thing", at: "coding", say: "It's a sequence.", ex: "Put the commands in the right sequence." },
    { w: "algorithm", pic: "📝", pos: "noun", kind: "thing", at: "coding", say: "It's an algorithm.", ex: "An algorithm is a list of steps." },
    { w: "chatbot", pic: "💬", pos: "noun", kind: "thing", at: "coding", say: "It's a chatbot.", ex: "The chatbot answers my questions." },
    { w: "voice assistant", pic: "🗣️", pos: "noun", kind: "thing", at: "coding", say: "It's a voice assistant.", ex: "Ask the voice assistant about the weather." },
    { w: "touch screen", pic: "📱", pos: "noun", kind: "thing", at: "coding", say: "It's a touch screen.", ex: "I control the robot with a touch screen." },
    { w: "flowchart", pic: "🔀", pos: "noun", kind: "thing", at: "coding", say: "It's a flowchart.", ex: "The flowchart shows every step." },
    /* build – lắp ráp (đông) */
    { w: "robot kit", pic: "🧰", pos: "noun", kind: "tool", at: "build", say: "It's a robot kit.", ex: "We build a robot with this kit." },
    { w: "multimeter", pic: "🔥", pos: "noun", kind: "tool", at: "build", say: "It's a multimeter.", ex: "A multimeter checks the power." },
    { w: "tweezers", pic: "🥢", pos: "noun", kind: "tool", at: "build", say: "They are tweezers.", ex: "Use tweezers to hold a tiny part." },
    { w: "glue gun", pic: "🔫", pos: "noun", kind: "tool", at: "build", say: "It's a glue gun.", ex: "The glue gun is hot. Be careful." },
    { w: "robot claw", pic: "🦀", pos: "noun", kind: "tool", at: "build", say: "It's a robot claw.", ex: "The robot claw picks up a small ball." },
    { w: "rubber band", pic: "🌀", pos: "noun", kind: "tool", at: "build", say: "It's a rubber band.", ex: "A rubber band can pull the little car." },
    { w: "pulley", pic: "⛓️", pos: "noun", kind: "tool", at: "build", say: "It's a pulley.", ex: "A pulley lifts heavy things." },
    { w: "lever", pic: "🕹️", pos: "noun", kind: "tool", at: "build", say: "It's a lever.", ex: "Push the lever down to lift the box." },
    { w: "wiring diagram", pic: "📐", pos: "noun", kind: "thing", at: "build", say: "It's a wiring diagram.", ex: "The wiring diagram shows where each wire goes." },
    { w: "3D printer", pic: "🖨️", pos: "noun", kind: "machine", at: "build", say: "It's a 3D printer.", ex: "The 3D printer makes robot hands." },
    { w: "wire cutter", pic: "✂️", pos: "noun", kind: "tool", at: "build", say: "It's a wire cutter.", ex: "Use a wire cutter to cut the wire." },
    /* arena – sân thử robot (giữa) */
    { w: "remote control", pic: "🎮", pos: "noun", kind: "tool", at: "arena", say: "It's a remote control.", ex: "I drive the robot with a remote control." },
    { w: "joystick", pic: "🕹️", pos: "noun", kind: "tool", at: "arena", say: "It's a joystick.", ex: "Move the joystick to the left." },
    { w: "line track", pic: "➰", pos: "noun", kind: "thing", at: "arena", say: "It's a line track.", ex: "The robot follows the black line." },
    { w: "sumo ring", pic: "⭕", pos: "noun", kind: "thing", at: "arena", say: "It's a sumo ring.", ex: "Two robots push each other in the sumo ring." },
    { w: "obstacle", pic: "🚧", pos: "noun", kind: "thing", at: "arena", say: "It's an obstacle.", ex: "The robot goes around the obstacle." },
    { w: "ramp", pic: "📈", pos: "noun", kind: "thing", at: "arena", say: "It's a ramp.", ex: "The robot goes up the ramp." },
    { w: "finish gate", pic: "🏁", pos: "noun", kind: "thing", at: "arena", say: "It's a finish gate.", ex: "My robot goes through the finish gate first." },
    { w: "checkpoint", pic: "🚩", pos: "noun", kind: "thing", at: "arena", say: "It's a checkpoint.", ex: "The robot stops at every checkpoint." },
    { w: "lap timer", pic: "⏱️", pos: "noun", kind: "tool", at: "arena", say: "It's a lap timer.", ex: "The lap timer shows the robot's time." },
    { w: "points display", pic: "🔢", pos: "noun", kind: "thing", at: "arena", say: "It's a points display.", ex: "Look at the points display. We have ten points." },
    { w: "robot cup", pic: "🏆", pos: "noun", kind: "thing", at: "arena", say: "It's a robot cup.", ex: "The best robot wins the robot cup." },
  ],
  /* ---- (ngăn cách) ----
     ......
     ...... */
  /* ---- 02/12 đợt 5: BOOKSHOP (parts/interiors/bookshop.js) ---- */
  bookshop: [
    // shelf – kệ sách tường trái
    { w: "fairy tale", pic: "🧚", pos: "noun", kind: "book", at: "shelf", say: "It's a fairy tale.", ex: "I read a fairy tale every night." },
    { w: "comic", pic: "💥", pos: "noun", kind: "book", at: "shelf", say: "It's a comic.", ex: "This comic is funny and colorful." },
    { w: "poetry book", pic: "🪶", pos: "noun", kind: "book", at: "shelf", say: "It's a poetry book.", ex: "Mom reads a poem from the poetry book." },
    { w: "coloring book", pic: "🖍️", pos: "noun", kind: "book", at: "shelf", say: "It's a coloring book.", ex: "Open the coloring book and draw." },
    { w: "activity book", pic: "🧩", pos: "noun", kind: "book", at: "shelf", say: "It's an activity book.", ex: "The activity book has games and puzzles." },
    { w: "paperback", pic: "📘", pos: "noun", kind: "book", at: "shelf", say: "It's a paperback.", ex: "A paperback is light and cheap." },
    { w: "hardcover", pic: "📕", pos: "noun", kind: "book", at: "shelf", say: "It's a hardcover.", ex: "The hardcover book is thick and strong." },
    // reading – góc đọc truyện
    { w: "reading lamp", pic: "💡", pos: "noun", kind: "thing", at: "reading", say: "It's a reading lamp.", ex: "Turn on the reading lamp, please." },
    { w: "reading glasses", pic: "👓", pos: "noun", kind: "thing", at: "reading", say: "It's a reading glasses.", ex: "Grandpa needs his reading glasses." },
    { w: "sticker book", pic: "⭐", pos: "noun", kind: "book", at: "reading", say: "It's a sticker book.", ex: "I put a star in my sticker book." },
    { w: "bestseller", pic: "🏆", pos: "noun", kind: "book", at: "reading", say: "It's a bestseller.", ex: "This bestseller is on the red table." },
    // counter – quầy thu ngân
    { w: "stamp card", pic: "🔖", pos: "noun", kind: "thing", at: "counter", say: "It's a stamp card.", ex: "Get a stamp on your stamp card." },
    { w: "loyalty card", pic: "💳", pos: "noun", kind: "thing", at: "counter", say: "It's a loyalty card.", ex: "Show your loyalty card to the cashier." },
    { w: "bookmark holder", pic: "📑", pos: "noun", kind: "thing", at: "counter", say: "It's a bookmark holder.", ex: "Take a bookmark from the bookmark holder." },
    // stationery – kệ văn phòng phẩm
    { w: "highlighter", pic: "🖊️", pos: "noun", kind: "tool", at: "stationery", say: "It's a highlighter.", ex: "Use a highlighter for the key words." },
    { w: "sticky notes", pic: "🗒️", pos: "noun", kind: "tool", at: "stationery", say: "It's a sticky notes.", ex: "Write it on sticky notes." },
    { w: "glue stick", pic: "🧴", pos: "noun", kind: "tool", at: "stationery", say: "It's a glue stick.", ex: "A glue stick is clean and easy." },
    { w: "sharpener", pic: "✏️", pos: "noun", kind: "tool", at: "stationery", say: "It's a sharpener.", ex: "My pencil is dull. I need a sharpener." },
    { w: "notepad", pic: "📝", pos: "noun", kind: "tool", at: "stationery", say: "It's a notepad.", ex: "I write a shopping list on the notepad." },
    { w: "gel pen", pic: "🖋️", pos: "noun", kind: "tool", at: "stationery", say: "It's a gel pen.", ex: "My gel pen has purple ink." },
    { w: "binder", pic: "📒", pos: "noun", kind: "tool", at: "stationery", say: "It's a binder.", ex: "Put your papers in the binder." },
    { w: "planner", pic: "🗓️", pos: "noun", kind: "tool", at: "stationery", say: "It's a planner.", ex: "My planner shows my homework." },
    // art – đồ vẽ & viết
    { w: "crayons", pic: "🖍️", pos: "noun", kind: "tool", at: "art", say: "It's a crayons.", ex: "The crayons come in twelve colors." },
    { w: "watercolors", pic: "🎨", pos: "noun", kind: "tool", at: "art", say: "It's a watercolors.", ex: "Paint a rainbow with watercolors." },
    { w: "fountain pen", pic: "✒️", pos: "noun", kind: "tool", at: "art", say: "It's a fountain pen.", ex: "The fountain pen writes with blue ink." },
    { w: "diary", pic: "📔", pos: "noun", kind: "book", at: "art", say: "It's a diary.", ex: "I keep a diary under my pillow." }
  ],
  /* ---- (ngăn cách) ----
     ......
     ...... */
  /* ---- 02/12 đợt 5: TOY STORE (parts/interiors/toystore.js) ---- */
  toystore: [
    // shelf – kệ đồ chơi
    { w: "jigsaw puzzle", pic: "🧩", pos: "noun", kind: "toy", at: "shelf", say: "It's a jigsaw puzzle.", ex: "The jigsaw puzzle has a hundred pieces." },
    { w: "yo-yo", pic: "🪀", pos: "noun", kind: "toy", at: "shelf", say: "It's a yo-yo.", ex: "The yo-yo goes up and down." },
    { w: "spinning top", pic: "🌀", pos: "noun", kind: "toy", at: "shelf", say: "It's a spinning top.", ex: "Spin the spinning top on the floor." },
    { w: "marbles", pic: "🔮", pos: "noun", kind: "toy", at: "shelf", say: "It's a marbles.", ex: "I have ten blue marbles." },
    { w: "rubber duck", pic: "🦆", pos: "noun", kind: "toy", at: "shelf", say: "It's a rubber duck.", ex: "A rubber duck floats in the bath." },
    { w: "music box", pic: "🎶", pos: "noun", kind: "toy", at: "shelf", say: "It's a music box.", ex: "The music box plays a soft song." },
    { w: "xylophone", pic: "🎼", pos: "noun", kind: "toy", at: "shelf", say: "It's a xylophone.", ex: "Hit the xylophone with two sticks." },
    // plush – khu thú bông
    { w: "stuffed rabbit", pic: "🐰", pos: "noun", kind: "toy", at: "plush", say: "It's a stuffed rabbit.", ex: "The stuffed rabbit has long soft ears." },
    { w: "stuffed cat", pic: "🐱", pos: "noun", kind: "toy", at: "plush", say: "It's a stuffed cat.", ex: "I sleep with my stuffed cat." },
    { w: "stuffed elephant", pic: "🐘", pos: "noun", kind: "toy", at: "plush", say: "It's a stuffed elephant.", ex: "The stuffed elephant is as big as a pillow." },
    { w: "stuffed giraffe", pic: "🦒", pos: "noun", kind: "toy", at: "plush", say: "It's a stuffed giraffe.", ex: "The stuffed giraffe has a long neck." },
    { w: "stuffed panda", pic: "🐼", pos: "noun", kind: "toy", at: "plush", say: "It's a stuffed panda.", ex: "The stuffed panda is black and white." },
    // blocks – khu xếp hình
    { w: "play dough", pic: "🟣", pos: "noun", kind: "toy", at: "blocks", say: "It's a play dough.", ex: "We make animals with play dough." },
    { w: "dominoes", pic: "🎲", pos: "noun", kind: "toy", at: "blocks", say: "It's a dominoes.", ex: "Line up the dominoes and push one." },
    { w: "toy castle", pic: "🏰", pos: "noun", kind: "toy", at: "blocks", say: "It's a toy castle.", ex: "The toy castle has two tall towers." },
    { w: "dollhouse", pic: "🏠", pos: "noun", kind: "toy", at: "blocks", say: "It's a dollhouse.", ex: "The dollhouse has tiny chairs and beds." },
    { w: "magic cube", pic: "🧊", pos: "noun", kind: "toy", at: "blocks", say: "It's a magic cube.", ex: "Turn the magic cube to match the colors." },
    // active – đồ chơi vận động
    { w: "hula hoop", pic: "⭕", pos: "noun", kind: "toy", at: "active", say: "It's a hula hoop.", ex: "I spin the hula hoop around my waist." },
    { w: "bouncy ball", pic: "🏀", pos: "noun", kind: "toy", at: "active", say: "It's a bouncy ball.", ex: "The bouncy ball goes very high." },
    { w: "frisbee", pic: "🥏", pos: "noun", kind: "toy", at: "active", say: "It's a frisbee.", ex: "Throw the frisbee to your friend." },
    { w: "bubble wand", pic: "🫧", pos: "noun", kind: "toy", at: "active", say: "It's a bubble wand.", ex: "Blow through the bubble wand." },
    { w: "water gun", pic: "🔫", pos: "noun", kind: "toy", at: "active", say: "It's a water gun.", ex: "A water gun is fun on a hot day." },
    // train – khu tàu hoả & xe
    { w: "toy bus", pic: "🚌", pos: "noun", kind: "toy", at: "train", say: "It's a toy bus.", ex: "The toy bus is yellow and long." },
    { w: "toy helicopter", pic: "🚁", pos: "noun", kind: "toy", at: "train", say: "It's a toy helicopter.", ex: "The toy helicopter has a red propeller." },
    { w: "toy fire truck", pic: "🚒", pos: "noun", kind: "toy", at: "train", say: "It's a toy fire truck.", ex: "The toy fire truck has a tall ladder." },
    { w: "toy rocket", pic: "🚀", pos: "noun", kind: "toy", at: "train", say: "It's a toy rocket.", ex: "The toy rocket flies to the moon." }
  ],
  /* ---- (ngăn cách) ----
     ......
     ...... */
  /* ---- 02/12 đợt 5: GIFT SHOP (parts/interiors/giftshop.js) ---- */
  giftshop: [
    // wrap – quầy giấy gói
    { w: "wrapping paper", pic: "🎁", pos: "noun", kind: "thing", at: "wrap", say: "It's a wrapping paper.", ex: "Wrap the present in wrapping paper." },
    { w: "ribbon", pic: "🎀", pos: "noun", kind: "thing", at: "wrap", say: "It's a ribbon.", ex: "Tie a red ribbon around the box." },
    { w: "gift box", pic: "📦", pos: "noun", kind: "thing", at: "wrap", say: "It's a gift box.", ex: "Put the watch in a small gift box." },
    { w: "gift bag", pic: "🛍️", pos: "noun", kind: "thing", at: "wrap", say: "It's a gift bag.", ex: "The gift bag has two handles." },
    { w: "bow", pic: "🎀", pos: "noun", kind: "thing", at: "wrap", say: "It's a bow.", ex: "Put a big bow on top." },
    { w: "tissue paper", pic: "📄", pos: "noun", kind: "thing", at: "wrap", say: "It's a tissue paper.", ex: "Put pink tissue paper inside the bag." },
    { w: "gift tag", pic: "🏷️", pos: "noun", kind: "thing", at: "wrap", say: "It's a gift tag.", ex: "Write your name on the gift tag." },
    // cards – kệ thiệp
    { w: "greeting card", pic: "💌", pos: "noun", kind: "thing", at: "cards", say: "It's a greeting card.", ex: "I made a greeting card for Mom." },
    { w: "gift card", pic: "💳", pos: "noun", kind: "thing", at: "cards", say: "It's a gift card.", ex: "A gift card is a good present." },
    { w: "thank-you card", pic: "🙏", pos: "noun", kind: "thing", at: "cards", say: "It's a thank-you card.", ex: "Send a thank-you card to your teacher." },
    { w: "sticker", pic: "🌟", pos: "noun", kind: "thing", at: "cards", say: "It's a sticker.", ex: "Put a sticker on the card." },
    // party – góc tiệc
    { w: "party hat", pic: "🥳", pos: "noun", kind: "thing", at: "party", say: "It's a party hat.", ex: "Wear a party hat at the party." },
    { w: "balloon", pic: "🎈", pos: "noun", kind: "thing", at: "party", say: "It's a balloon.", ex: "The balloon is red and round." },
    { w: "streamer", pic: "🎊", pos: "noun", kind: "thing", at: "party", say: "It's a streamer.", ex: "Hang a streamer on the wall." },
    { w: "confetti", pic: "🎉", pos: "noun", kind: "thing", at: "party", say: "It's a confetti.", ex: "Throw confetti in the air!" },
    // souvenir – đồ lưu niệm Việt Nam
    { w: "bamboo flute", pic: "🎵", pos: "noun", kind: "thing", at: "souvenir", say: "It's a bamboo flute.", ex: "The bamboo flute makes a sweet sound." },
    { w: "lacquer box", pic: "🧧", pos: "noun", kind: "thing", at: "souvenir", say: "It's a lacquer box.", ex: "The lacquer box is red and shiny." },
    { w: "water puppet", pic: "🎎", pos: "noun", kind: "thing", at: "souvenir", say: "It's a water puppet.", ex: "The water puppet dances on the pond." },
    { w: "paper crane", pic: "🕊️", pos: "noun", kind: "thing", at: "souvenir", say: "It's a paper crane.", ex: "Fold a paper crane for good luck." },
    { w: "pottery bowl", pic: "🍲", pos: "noun", kind: "thing", at: "souvenir", say: "It's a pottery bowl.", ex: "The pottery bowl is handmade." },
    // jewelry – quầy trang sức
    { w: "bracelet", pic: "📿", pos: "noun", kind: "thing", at: "jewelry", say: "It's a bracelet.", ex: "She wears a silver bracelet." },
    { w: "necklace", pic: "💎", pos: "noun", kind: "thing", at: "jewelry", say: "It's a necklace.", ex: "The necklace has a small heart." },
    { w: "jewelry box", pic: "💍", pos: "noun", kind: "thing", at: "jewelry", say: "It's a jewelry box.", ex: "Keep your rings in a jewelry box." },
    // basket – quầy quà tặng
    { w: "gift basket", pic: "🧺", pos: "noun", kind: "thing", at: "basket", say: "It's a gift basket.", ex: "The gift basket has fruit and tea." },
    { w: "bouquet", pic: "💐", pos: "noun", kind: "thing", at: "basket", say: "It's a bouquet.", ex: "I bought a bouquet for my teacher." },
    { w: "perfume", pic: "🧴", pos: "noun", kind: "thing", at: "basket", say: "It's a perfume.", ex: "The perfume smells like flowers." }
  ]
};
