/* ===== 1. DỮ LIỆU BÀI HỌC (sửa phần này để đổi nội dung, không cần đụng code) ===== */
/* x, z = vị trí NPC trên bản đồ. Nếu có place: "id" (id trong places.js) thì NPC đứng TRONG nhà đó,
   và x, z tính từ giữa phòng (z âm = phía quầy).
   Mỗi bước có thể có "card": trả lời đúng bước đó thì người chơi nhận thẻ từ vựng.
   w = từ/cụm từ, pic = hình (emoji), ex = câu ví dụ. */
const LESSONS = [
/* ===== ĐIỂM NHIỆM VỤ NGOÀI TRỜI (01/12, parts/world/questspots.js): thợ mỏ Sunset Canyon, bác nông dân Maple Highlands, nhạc công quảng trường ===== */
{
  name: "Rocco – Miner", color: 0xe8590c, x: 192, z: -5.2,
  steps: [
    { say: "Hello there! Be careful. This is an old mine.",
      card: { w: "mine", pic: "⛏️", ex: "People dig for rocks in a mine." },
      choices: [
        { t: "OK, I’ll be careful. What do you dig for?", ok: true,  fb: "Good question! +10" },
        { t: "I careful be.",                             ok: false, fb: "Hãy nói: “I’ll be careful.”" },
        { t: "I want to sleep in the mine.",              ok: false, fb: "Ối, trong mỏ tối và nguy hiểm lắm :)" } ] },
    { say: "We dig for coal. Coal burns and makes heat for trains.",
      card: { w: "coal", pic: "🪨", ex: "Coal is black and it burns." },
      choices: [
        { t: "So old trains used coal!",  ok: true,  fb: "Yes, steam trains! +10" },
        { t: "Coal are white.",           ok: false, fb: "Than màu đen: “Coal is black.”" },
        { t: "So trains eat coal for lunch.", ok: false, fb: "Haha! Than được đốt để tạo hơi nước." } ] },
    { say: "Some rocks here are special. Scientists study them in labs.",
      q: { w: "What do … study?", pic: "🔬", ex: "What do scientists study?" },
      card: { w: "study", pic: "📚", ex: "Scientists study rocks in the lab." },
      choices: [
        { t: "Can I take a rock to the lab?", ok: true,  fb: "Sure! Take one from the cart. +10" },
        { t: "Can I taking a rock?",          ok: false, fb: "Sau “can” dùng động từ nguyên mẫu: “Can I take…?”" },
        { t: "Rocks are boring.",             ok: false, fb: "Không đâu! Có những viên đá rất đặc biệt đấy." } ] }
  ]
},
{
  name: "Grandpa Hai – Dairy Farmer", color: 0x8d5a2b, x: 181.5, z: -167.2,
  steps: [
    { say: "Good morning! My cows give fresh milk every day.",
      card: { w: "fresh milk", pic: "🥛", ex: "The cows give fresh milk every day." },
      choices: [
        { t: "Wow! Can I see the cows?", ok: true,  fb: "Of course! +10" },
        { t: "Cows gives milk.",         ok: false, fb: "“Cows” số nhiều → “give”." },
        { t: "Milk comes from the shop only.", ok: false, fb: "Haha! Sữa đến từ những chú bò này đấy." } ] },
    { say: "Milk goes bad fast on hot days. So I keep it cold.",
      card: { w: "go bad", pic: "🤢", ex: "Milk goes bad on hot days." },
      choices: [
        { t: "Good idea! Cold milk stays fresh longer.", ok: true,  fb: "That’s right! +10" },
        { t: "Milk go bad cold.",                        ok: false, fb: "Hãy nói: “Cold milk stays fresh longer.”" },
        { t: "I put my milk in the sun.",                ok: false, fb: "Ối! Để ngoài nắng sữa sẽ hỏng nhanh." } ] },
    { say: "Can you help me carry this milk can to the gate?",
      q: { w: "Can you help me…?", pic: "🤝", ex: "Can you help me carry this?" },
      card: { w: "carry", pic: "🫴", ex: "I can carry the milk can." },
      choices: [
        { t: "Sure! I can carry it for you.", ok: true,  fb: "Thank you, kind helper! +10" },
        { t: "Sure! I carrying it.",          ok: false, fb: "Hãy nói: “I can carry it.”" },
        { t: "No, I am a cow.",               ok: false, fb: "Haha! Hãy giúp bác nhé :)" } ] }
  ]
},
{
  name: "Lena – Street Musician", color: 0xae3ec9, x: -3.4, z: 19.6,
  steps: [
    { say: "Hi! Do you like my song? I play the violin every afternoon.",
      card: { w: "violin", pic: "🎻", ex: "She plays the violin in the square." },
      choices: [
        { t: "Yes! It’s beautiful.",   ok: true,  fb: "Thank you! +10" },
        { t: "Yes! It beautiful.",     ok: false, fb: "Thiếu “is”: “It’s beautiful.”" },
        { t: "I play the violin yesterday.", ok: false, fb: "Chuyện hôm qua dùng quá khứ: “I played…”" } ] },
    { say: "Music is like math. The notes follow a pattern.",
      card: { w: "pattern", pic: "🔁", ex: "The notes follow a pattern." },
      choices: [
        { t: "Cool! Music and math go together.", ok: true,  fb: "Exactly! +10" },
        { t: "Music is not sound.",               ok: false, fb: "Âm nhạc là âm thanh có quy luật (pattern) đấy." },
        { t: "Pattern is a food.",                ok: false, fb: "Haha! Pattern là quy luật lặp lại." } ] },
    { say: "Can you clap the rhythm with me? One, two, three!",
      q: { w: "Can you clap…?", pic: "👏", ex: "Can you clap with me?" },
      card: { w: "clap", pic: "👏", ex: "Let’s clap the rhythm together." },
      choices: [
        { t: "Sure! One, two, three!",    ok: true,  fb: "Great rhythm! +10" },
        { t: "Sure! I clapping.",         ok: false, fb: "Hãy nói: “Sure! Let’s clap!”" },
        { t: "No, my hands are sleeping.", ok: false, fb: "Haha! Thử vỗ tay cùng nhé :)" } ] }
  ]
},
{
  name: "Oscar – Projectionist", color: 0x495057, place: "cinema", x: -5, z: -3,
  steps: [
    { say: "Hello! I show the movies here. Do you like old films?",
      card: { w: "film", pic: "🎞️", ex: "This is a very old film." },
      choices: [
        { t: "Yes! Old films are cool.", ok: true,  fb: "Me too! +10" },
        { t: "Yes! Old film is cool are.", ok: false, fb: "Hãy nói: “Old films are cool.”" },
        { t: "I eat films.",             ok: false, fb: "Haha! Phim để xem, không để ăn :)" } ] },
    { say: "A film reel is a long strip of small pictures. The pictures move very fast.",
      card: { w: "film reel", pic: "🎬", ex: "The film reel goes round and round." },
      choices: [
        { t: "So the pictures look like they move!", ok: true,  fb: "Exactly! +10" },
        { t: "So pictures is moving slow.",         ok: false, fb: "Các hình chạy rất NHANH nên trông như đang chuyển động." },
        { t: "A reel is a fish.",                    ok: false, fb: "Haha! Reel ở đây là cuộn phim." } ] },
    { say: "What kind of movies do you like?",
      q: { w: "What kind of…?", pic: "🍿", ex: "What kind of movies do you like?" },
      card: { w: "cartoons", pic: "📺", ex: "I like cartoons and space movies." },
      choices: [
        { t: "I like cartoons and space movies.", ok: true,  fb: "Great taste! +10" },
        { t: "I likes cartoons.",                 ok: false, fb: "“I” đi với “like” (không có s)." },
        { t: "Movies like me.",                   ok: false, fb: "Hãy nói: “I like cartoons.”" } ] }
  ]
},
{
  name: "Gus – Gardener", color: 0x2f9e44, place: "garden", x: -4, z: 4,
  steps: [
    { say: "Hello! These plants look dry. What do they need?",
      card: { w: "They need water.", pic: "💧", ex: "The plants are dry. They need water." },
      choices: [
        { t: "They need water.", ok: true, fb: "Yes! Water helps them grow. +10" },
        { t: "They need a phone.", ok: false, fb: "Plants don’t use phones :)" },
        { t: "Need water they.", ok: false, fb: "Say “They need water.”" } ] },
    { say: "Good! And what else do plants need to grow?",
      q: { w: "What else…?", pic: "❓", ex: "What else do plants need?" },
      card: { w: "sunlight", pic: "☀️", ex: "Plants need sunlight to grow." },
      choices: [
        { t: "They need sunlight.", ok: true, fb: "Right! Sun and water. +10" },
        { t: "They need loud music.", ok: false, fb: "Hmm, not music. Think of the sun!" },
        { t: "Sun plants need.", ok: false, fb: "Say “They need sunlight.”" } ] },
    { say: "I water the plants early. When do you water plants?",
      q: { w: "When do you…?", pic: "⏰", ex: "When do you water the plants?" },
      card: { w: "every morning", pic: "🌅", ex: "I water the plants every morning." },
      choices: [
        { t: "I water them every morning.", ok: true, fb: "Nice routine! +10" },
        { t: "I water them with the moon.", ok: false, fb: "Haha! Try “every morning.”" },
        { t: "Morning water I every.", ok: false, fb: "Say “every morning.”" } ] }
  ]
},
{
  name: "Ms. Daisy – Pea Guide", color: 0x9c36b5, place: "garden", x: -3.6, z: -6.5,
  steps: [
    { say: "Look at these pea flowers. What colour are they?",
      card: { w: "purple", pic: "🟣", ex: "The pea flowers are purple and white." },
      choices: [
        { t: "They are purple and white.", ok: true, fb: "Yes! Two colours. +10" },
        { t: "They are blue elephants.", ok: false, fb: "Haha! Look again: purple and white." },
        { t: "They is purple white.", ok: false, fb: "Say “They are purple and white.”" } ] },
    { say: "Peas are special. A baby plant is like its mother and father. What does it look like?",
      q: { w: "What does it look like?", pic: "🔍", ex: "What does the baby plant look like?" },
      card: { w: "parents", pic: "👨‍👩‍👧", ex: "A baby plant looks like its parents." },
      choices: [
        { t: "It looks like its parents.", ok: true, fb: "Exactly! +10" },
        { t: "It looks like a car.", ok: false, fb: "Not a car :) Think of mum and dad." },
        { t: "Parents like it looks.", ok: false, fb: "Say “It looks like its parents.”" } ] },
    { say: "A man called Mendel studied peas. What did he do with the plants?",
      card: { w: "count", pic: "🔢", ex: "He counted the plants carefully." },
      choices: [
        { t: "He counted the plants.", ok: true, fb: "Great! He counted and wrote everything. +10" },
        { t: "He ate all the peas.", ok: false, fb: "Haha, no! He counted them." },
        { t: "He count plant.", ok: false, fb: "Past tense: “He counted the plants.”" } ] }
  ]
},
{
  name: "Grandma Lua – Herbalist", color: 0xb08968, place: "garden", x: 4.5, z: -4.5,
  steps: [
    { say: "Welcome! This is lemongrass. It smells fresh. Do you like the smell?",
      card: { w: "smell", pic: "👃", ex: "Lemongrass smells fresh." },
      choices: [
        { t: "Yes, it smells fresh!", ok: true, fb: "Lovely! +10" },
        { t: "Yes, it smell eat.", ok: false, fb: "Say “It smells fresh.”" },
        { t: "No, I smell with my hand.", ok: false, fb: "We smell with our nose :)" } ] },
    { say: "If you feel sick, who do you ask first?",
      q: { w: "Who do you ask…?", pic: "❓", ex: "Who do you ask when you feel sick?" },
      card: { w: "Ask a doctor.", pic: "👩‍⚕️", ex: "If you feel sick, ask a doctor." },
      choices: [
        { t: "I ask a doctor.", ok: true, fb: "Very wise! +10" },
        { t: "I ask my pet fish.", ok: false, fb: "Haha! A doctor knows best." },
        { t: "Doctor ask I.", ok: false, fb: "Say “I ask a doctor.”" } ] },
    { say: "Good! This ginger tea is warm. Would you like to smell it?",
      card: { w: "warm", pic: "🍵", ex: "Ginger tea is warm." },
      choices: [
        { t: "Yes, please. It’s warm!", ok: true, fb: "Polite! +10" },
        { t: "Yes, it is ice.", ok: false, fb: "Warm, not ice :)" },
        { t: "Please yes warm.", ok: false, fb: "Try “Yes, please.”" } ] }
  ]
},
{
  name: "Pam – Garden Volunteer", color: 0xe8590c, place: "garden", x: 4.5, z: 4.5, minLv: 5,
  steps: [
    { say: "Hi! I’m a volunteer. Have you ever grown a plant?",
      q: { w: "Have you ever…?", pic: "🌱", ex: "Have you ever grown a plant?" },
      card: { w: "I’ve grown…", pic: "🌻", ex: "I’ve grown a sunflower at home." },
      choices: [
        { t: "Yes, I’ve grown a sunflower.", ok: true, fb: "Wonderful! +10" },
        { t: "Yes, I grow yesterday.", ok: false, fb: "Try “I’ve grown…”" },
        { t: "Plant has ever me.", ok: false, fb: "Say “Yes, I’ve grown a plant.”" } ] },
    { say: "If it doesn’t rain, what should we do for the plants?",
      card: { w: "We should water them.", pic: "🚿", ex: "If it doesn’t rain, we should water them." },
      choices: [
        { t: "We should water them.", ok: true, fb: "Correct! +10" },
        { t: "We should cut them.", ok: false, fb: "Cutting won’t help :)" },
        { t: "Water should we them.", ok: false, fb: "Try “We should water them.”" } ] },
    { say: "Why is it important to take care of plants?",
      q: { w: "Why is it important…?", pic: "🌍", ex: "Why is it important to take care of plants?" },
      card: { w: "fresh air", pic: "🌬️", ex: "Plants give us fresh air." },
      choices: [
        { t: "Because plants give us fresh air.", ok: true, fb: "Great answer! +10" },
        { t: "Because they are noisy.", ok: false, fb: "Think about air and food!" },
        { t: "Because plant air.", ok: false, fb: "Try “Because plants give us fresh air.”" } ] }
  ]
},
/* ===== MẶT TRĂNG (rift-moon.js, 01/12): 2 NPC ngoài trời, toạ độ thế giới (tâm khu = 2300, 0) ===== */
{
  name: "Astro Rey – Moon Guide", color: 0xf1f3f5, x: 2304.5, z: 5.5,
  steps: [
    { say: "Welcome to the Moon! Look up. Can you see the Earth?",
      card: { w: "Earth", pic: "🌍", ex: "I can see the Earth in the sky." },
      choices: [
        { t: "Yes, I can see the Earth!", ok: true, fb: "Yes! It is blue and beautiful. +10" },
        { t: "Yes, I can see a banana.", ok: false, fb: "Haha! Look up: it’s the blue Earth." },
        { t: "I see can Earth.", ok: false, fb: "Say “I can see the Earth.”" } ] },
    { say: "There is no air on the Moon. What do we wear to breathe?",
      q: { w: "What do we wear…?", pic: "🧑‍🚀", ex: "What do we wear on the Moon?" },
      card: { w: "space suit", pic: "🧑‍🚀", ex: "We wear a space suit on the Moon." },
      choices: [
        { t: "We wear a space suit.", ok: true, fb: "Right! The suit gives us air. +10" },
        { t: "We wear a swimsuit.", ok: false, fb: "Not a swimsuit :) Try “space suit.”" },
        { t: "Wear we suit space.", ok: false, fb: "Say “We wear a space suit.”" } ] },
    { say: "The Moon is light, so we can jump very high! How high can you jump?",
      q: { w: "How high can you…?", pic: "🦘", ex: "How high can you jump?" },
      card: { w: "jump high", pic: "🦘", ex: "I can jump very high on the Moon." },
      choices: [
        { t: "I can jump very high here!", ok: true, fb: "Yes! Gravity is small here. +10" },
        { t: "I can swim high.", ok: false, fb: "Jump, not swim :)" },
        { t: "I jumping high Moon.", ok: false, fb: "Say “I can jump high.”" } ] }
  ]
},
{
  name: "Dr. Selene – Moon Scientist", color: 0x7048e8, x: 2311.5, z: -1,
  steps: [
    { say: "Look at the footprints. They stay here for a very long time. Why?",
      card: { w: "There is no wind.", pic: "💨", ex: "There is no wind on the Moon." },
      choices: [
        { t: "Because there is no wind.", ok: true, fb: "Exactly! Nothing moves the dust. +10" },
        { t: "Because the Moon is hot soup.", ok: false, fb: "Haha, no! Think about wind." },
        { t: "Because wind is many.", ok: false, fb: "Try “Because there is no wind.”" } ] },
    { say: "Good! Is there any air on the Moon?",
      q: { w: "Is there any…?", pic: "❓", ex: "Is there any air on the Moon?" },
      card: { w: "There is no air.", pic: "🚫", ex: "There is no air on the Moon." },
      choices: [
        { t: "No, there isn’t any air.", ok: true, fb: "Correct! +10" },
        { t: "Yes, there is air tea.", ok: false, fb: "Haha! No air on the Moon." },
        { t: "No air there is not.", ok: false, fb: "Say “There isn’t any air.”" } ] },
    { say: "From the Moon, the Earth looks small and blue. What do you think?",
      card: { w: "beautiful", pic: "🌍", ex: "The Earth looks small and beautiful." },
      choices: [
        { t: "It looks small and beautiful.", ok: true, fb: "Lovely answer! +10" },
        { t: "It looks like a pizza.", ok: false, fb: "Haha! It is blue and round." },
        { t: "Beautiful small looks it.", ok: false, fb: "Say “It looks beautiful.”" } ] }
  ]
},
/* ===== GREEN GARDEN (khu vườn lớn học trái cây – rau củ – hoa – bộ phận cây, 01/12 – 80 × 80 m; x, z tính từ giữa vườn) ===== */
{
  name: "Uncle Xuan – Fruit Grower", color: 0xe8590c, place: "greengarden", x: -19.5, z: -8.5,
  steps: [
    { say: "Hello! Welcome to my orchard. Which fruit do you like?",
      card: { w: "I like mangoes.", pic: "🥭", ex: "I like mangoes. They are sweet." },
      choices: [
        { t: "I like mangoes.", ok: true, fb: "Yummy choice! +10" },
        { t: "Like I mango.", ok: false, fb: "Say “I like mangoes.”" },
        { t: "I am a mango tree.", ok: false, fb: "Haha, you are not a tree!" } ] },
    { say: "Good! Mangoes are yellow. What color are the apples?",
      q: { w: "What color…?", pic: "🎨", ex: "What color are the apples?" },
      card: { w: "Apples are red.", pic: "🍎", ex: "Apples are red and round." },
      choices: [
        { t: "Apples are red.", ok: true, fb: "Right! Red apples. +10" },
        { t: "Apples are blue music.", ok: false, fb: "Haha! Think of a red fruit." },
        { t: "Red are apples they.", ok: false, fb: "Say “Apples are red.”" } ] },
    { say: "The oranges are ready. Can you pick some for me?",
      q: { w: "Can you…?", pic: "🙋", ex: "Can you pick some oranges?" },
      card: { w: "Sure, I can.", pic: "🧺", ex: "Sure, I can pick some oranges." },
      choices: [
        { t: "Sure, I can pick some oranges.", ok: true, fb: "Thank you! Here is a basket. +10" },
        { t: "Yes, I picks orange.", ok: false, fb: "Try “I can pick some oranges.”" },
        { t: "No, I am sleeping in the tree.", ok: false, fb: "Haha! Please help me pick them." } ] }
  ]
},
{
  name: "Aunt Mai – Vegetable Farmer", color: 0x2f9e44, place: "greengarden", x: 18.75, z: -8.5,
  steps: [
    { say: "Good morning! My garden has many vegetables. What do you see?",
      card: { w: "I see carrots and tomatoes.", pic: "🥕", ex: "I see carrots and tomatoes." },
      choices: [
        { t: "I see carrots and tomatoes.", ok: true, fb: "Good eyes! +10" },
        { t: "I see carrot is tomato.", ok: false, fb: "Say “I see carrots and tomatoes.”" },
        { t: "I see a flying pizza.", ok: false, fb: "Haha! Look at the beds." } ] },
    { say: "Carrots grow under the ground. Where do tomatoes grow?",
      q: { w: "Where do … grow?", pic: "❓", ex: "Where do tomatoes grow?" },
      card: { w: "They grow on the plant.", pic: "🍅", ex: "Tomatoes grow on the plant." },
      choices: [
        { t: "They grow on the plant.", ok: true, fb: "Correct! Red and round. +10" },
        { t: "They grow in the sea.", ok: false, fb: "Haha! Not in the sea." },
        { t: "Grow they plant on.", ok: false, fb: "Say “They grow on the plant.”" } ] },
    { say: "I make a salad for lunch. What do you want in your salad?",
      q: { w: "What do you want…?", pic: "🥗", ex: "What do you want in your salad?" },
      card: { w: "I want lettuce and cucumber.", pic: "🥒", ex: "I want lettuce and cucumber." },
      choices: [
        { t: "I want lettuce and cucumber.", ok: true, fb: "Fresh and healthy! +10" },
        { t: "I want lettuce cucumber want.", ok: false, fb: "Say “I want lettuce and cucumber.”" },
        { t: "I want a shoe in my salad.", ok: false, fb: "Haha! Not a shoe, please!" } ] }
  ]
},
{
  name: "Ms. Violet – Flower Seller", color: 0xf06595, place: "greengarden", x: -23.5, z: 28,
  steps: [
    { say: "Hello! These flowers are beautiful. What is your favorite flower?",
      card: { w: "My favorite flower is the rose.", pic: "🌹", ex: "My favorite flower is the rose." },
      choices: [
        { t: "My favorite flower is the rose.", ok: true, fb: "Lovely! Roses smell sweet. +10" },
        { t: "My favorite is rose flower the.", ok: false, fb: "Say “My favorite flower is the rose.”" },
        { t: "My favorite flower is a car.", ok: false, fb: "Haha! A car is not a flower." } ] },
    { say: "Be careful! This rose has sharp thorns. Is it OK to touch them?",
      q: { w: "Is it OK to…?", pic: "❓", ex: "Is it OK to touch the thorns?" },
      card: { w: "No, it isn’t.", pic: "🚫", ex: "No, it isn’t. It is sharp." },
      choices: [
        { t: "No, it isn’t. It is sharp.", ok: true, fb: "Right! Be careful. +10" },
        { t: "Yes, it is soft like a cat.", ok: false, fb: "Careful! Thorns are sharp." },
        { t: "No it not sharp is.", ok: false, fb: "Say “No, it isn’t. It is sharp.”" } ] },
    { say: "Do you want some flowers for your mom?",
      q: { w: "Would you like…?", pic: "💐", ex: "Would you like some flowers?" },
      card: { w: "I’d like some tulips.", pic: "🌷", ex: "I’d like some tulips, please." },
      choices: [
        { t: "I’d like some tulips, please.", ok: true, fb: "What a nice gift! +10" },
        { t: "I like buy tulips some.", ok: false, fb: "Say “I’d like some tulips, please.”" },
        { t: "I’d like some rocks, please.", ok: false, fb: "Haha! Flowers, please!" } ] }
  ]
},
{
  name: "Dr. Fern – Botanist", color: 0x0b7285, place: "greengarden", x: 3.6, z: -24, minLv: 5,
  steps: [
    { say: "Welcome to the Plant Lab! Plants make their own food. What do plants need?",
      card: { w: "Plants need sunlight and water.", pic: "☀️", ex: "Plants need sunlight and water." },
      choices: [
        { t: "Plants need sunlight and water.", ok: true, fb: "Exactly! Sun and water. +10" },
        { t: "Plants need pizza and candy.", ok: false, fb: "Haha! Plants don’t eat pizza." },
        { t: "Need plants sunlight water.", ok: false, fb: "Say “Plants need sunlight and water.”" } ] },
    { say: "Good! Now look at this plant. What does the root do?",
      q: { w: "What does … do?", pic: "❓", ex: "What does the root do?" },
      card: { w: "The root takes water.", pic: "💧", ex: "The root takes water from the soil." },
      choices: [
        { t: "It takes water from the soil.", ok: true, fb: "Well done! +10" },
        { t: "It sings a song.", ok: false, fb: "Haha! Think about water." },
        { t: "Water soil from takes it.", ok: false, fb: "Say “It takes water from the soil.”" } ] },
    { say: "Excellent! And the leaves? What do leaves do?",
      q: { w: "What do … do?", pic: "❓", ex: "What do leaves do?" },
      card: { w: "Leaves make food.", pic: "🍃", ex: "Leaves use sunlight to make food." },
      choices: [
        { t: "They use sunlight to make food.", ok: true, fb: "You think like a scientist! +10" },
        { t: "They make shoes for plants.", ok: false, fb: "Haha! Not shoes. Think of food." },
        { t: "Use sunlight food make they.", ok: false, fb: "Say “They use sunlight to make food.”" } ] }
  ]
},
{
  name: "Zack – Strawberry Picker", color: 0xe03131, place: "greengarden", x: -28.5, z: 0.5,
  steps: [
    { say: "Hi! I am picking strawberries. Do you want to help me?",
      q: { w: "Do you want to…?", pic: "🙋", ex: "Do you want to help me?" },
      card: { w: "Yes, I do.", pic: "🍓", ex: "Yes, I do. I want to help." },
      choices: [
        { t: "Yes, I do. I want to help.", ok: true, fb: "Thanks! Let’s pick together. +10" },
        { t: "Yes, I am strawberry.", ok: false, fb: "Haha! Say “Yes, I do.”" },
        { t: "No, I want do help.", ok: false, fb: "Try “Yes, I want to help.”" } ] },
    { say: "Put the red strawberries in the basket. What about the green ones?",
      card: { w: "Leave the green ones.", pic: "🟢", ex: "Leave the green ones. They aren’t ready." },
      choices: [
        { t: "Leave the green ones. They aren’t ready.", ok: true, fb: "Smart! Wait for red. +10" },
        { t: "Eat the green ones with a shoe.", ok: false, fb: "Haha! Wait until they are red." },
        { t: "Green ones leave the.", ok: false, fb: "Say “Leave the green ones.”" } ] },
    { say: "We have ten strawberries. You eat two. How many are left?",
      q: { w: "How many…?", pic: "🔢", ex: "How many strawberries are left?" },
      card: { w: "Eight are left.", pic: "8️⃣", ex: "Eight strawberries are left." },
      choices: [
        { t: "Eight are left.", ok: true, fb: "Correct! Ten minus two. +10" },
        { t: "Twelve are left.", ok: false, fb: "Count again: ten minus two." },
        { t: "Eight left are.", ok: false, fb: "Say “Eight are left.”" } ] }
  ]
},
{
  name: "Hugo – Beekeeper", color: 0xf59f00, place: "greengarden", x: 30, z: 27.5, minLv: 5,
  steps: [
    { say: "Shh! The bees are working. They fly to flowers. What do bees make?",
      card: { w: "Bees make honey.", pic: "🍯", ex: "Bees make honey." },
      choices: [
        { t: "Bees make honey.", ok: true, fb: "Sweet answer! +10" },
        { t: "Bees make milk tea.", ok: false, fb: "Haha! Think of something golden and sweet." },
        { t: "Honey make bees.", ok: false, fb: "Say “Bees make honey.”" } ] },
    { say: "Bees visit many flowers. Why do flowers need bees?",
      q: { w: "Why do … need …?", pic: "❓", ex: "Why do flowers need bees?" },
      card: { w: "Bees carry pollen.", pic: "🌼", ex: "Bees carry pollen to other flowers." },
      choices: [
        { t: "Because bees carry pollen.", ok: true, fb: "Great! Bees help flowers make seeds. +10" },
        { t: "Because bees want pizza.", ok: false, fb: "Haha! Think about pollen." },
        { t: "Because pollen carry bees.", ok: false, fb: "Say “Because bees carry pollen.”" } ] },
    { say: "I wear a hat and gloves near the hive. Why do I wear them?",
      q: { w: "Why do you…?", pic: "🧤", ex: "Why do you wear gloves?" },
      card: { w: "To stay safe.", pic: "🧤", ex: "You wear gloves to stay safe." },
      choices: [
        { t: "To stay safe.", ok: true, fb: "Yes! Safety first. +10" },
        { t: "To look like a robot.", ok: false, fb: "Haha! It is for safety." },
        { t: "Safe to stay wear.", ok: false, fb: "Say “To stay safe.”" } ] }
  ]
},
/* ===== CITY ZOO PARK (công viên sở thú lớn, 01/12 – 90 × 90 m; x, z tính từ giữa sở thú) ===== */
{
  name: "Uncle Giang – Elephant Keeper", color: 0x5c940d, place: "bigzoo", x: -13.4, z: -27.5,
  steps: [
    { say: "Hello! This is Mimi, our big elephant. What can you see?",
      card: { w: "I see a big elephant.", pic: "🐘", ex: "I see a big elephant with a long trunk." },
      choices: [
        { t: "I see a big elephant.", ok: true, fb: "Right! Mimi says hello. +10" },
        { t: "I see big a elephant.", ok: false, fb: "Say “I see a big elephant.”" },
        { t: "I see a purple airplane.", ok: false, fb: "Haha! Look at the grey animal." } ] },
    { say: "Mimi is hungry. What does an elephant eat?",
      q: { w: "What does … eat?", pic: "❓", ex: "What does an elephant eat?" },
      card: { w: "It eats grass and fruit.", pic: "🍌", ex: "It eats grass and fruit." },
      choices: [
        { t: "It eats grass and fruit.", ok: true, fb: "Yes! Elephants love bananas, too. +10" },
        { t: "It eats pizza and ice cream.", ok: false, fb: "Haha! Not pizza. Think of plants." },
        { t: "Eats it grass fruit and.", ok: false, fb: "Say “It eats grass and fruit.”" } ] },
    { say: "Look! She drinks water with her trunk. What can she do with it?",
      q: { w: "What can … do?", pic: "❓", ex: "What can an elephant do with its trunk?" },
      card: { w: "She can pick things up.", pic: "🥜", ex: "She can pick things up with her trunk." },
      choices: [
        { t: "She can pick things up.", ok: true, fb: "Great! A trunk is like a hand. +10" },
        { t: "She can drive a car.", ok: false, fb: "Haha! Not a car. Think of a hand." },
        { t: "Can she up pick things.", ok: false, fb: "Say “She can pick things up.”" } ] }
  ]
},
{
  name: "Dr. Willow – Zoo Vet", color: 0x0ca678, place: "bigzoo", x: 35, z: 41, minLv: 5,
  steps: [
    { say: "Hello! I am the zoo vet. Today a little monkey is sick. How does it feel?",
      card: { w: "It has a fever.", pic: "🌡️", ex: "The monkey has a fever and feels hot." },
      choices: [
        { t: "It has a fever.", ok: true, fb: "Yes, it feels hot. Let’s help it. +10" },
        { t: "It have a fever.", ok: false, fb: "Say “It has a fever.” (it → has)" },
        { t: "It is a fever.", ok: false, fb: "Try “It has a fever.”" } ] },
    { say: "I check the monkey every morning. What do I check first?",
      q: { w: "What do I check…?", pic: "🩺", ex: "What do I check first?" },
      card: { w: "You check its heart.", pic: "💓", ex: "You check its heart and its tail." },
      choices: [
        { t: "You check its heart.", ok: true, fb: "Correct! Listen to the heartbeat. +10" },
        { t: "You check its shoes.", ok: false, fb: "Haha! Monkeys don’t wear shoes." },
        { t: "Heart you its check.", ok: false, fb: "Say “You check its heart.”" } ] },
    { say: "The monkey must rest and drink water. What should it do?",
      q: { w: "What should … do?", pic: "❓", ex: "What should the monkey do?" },
      card: { w: "It should rest.", pic: "😴", ex: "It should rest and drink water." },
      choices: [
        { t: "It should rest and drink water.", ok: true, fb: "Good advice, Doctor! +10" },
        { t: "It should run a marathon.", ok: false, fb: "Haha! A sick monkey needs rest." },
        { t: "Rest should it water.", ok: false, fb: "Say “It should rest and drink water.”" } ] }
  ]
},
{
  name: "Ranger Dax – Safari Guide", color: 0xd9480f, place: "bigzoo", x: -5.5, z: 7.2,
  steps: [
    { say: "Welcome, explorer! I am a safari guide. Which animal is the tallest?",
      card: { w: "The giraffe is the tallest.", pic: "🦒", ex: "The giraffe is the tallest animal." },
      choices: [
        { t: "The giraffe is the tallest.", ok: true, fb: "Right! Up, up, up! +10" },
        { t: "The giraffe is most tall.", ok: false, fb: "Say “the tallest.”" },
        { t: "The mouse is the tallest.", ok: false, fb: "Haha! The mouse is tiny." } ] },
    { say: "Look at the zebra! How is it different from a horse?",
      q: { w: "How is it different?", pic: "❓", ex: "How is a zebra different from a horse?" },
      card: { w: "It has stripes.", pic: "🦓", ex: "A zebra has black and white stripes." },
      choices: [
        { t: "A zebra has stripes.", ok: true, fb: "Exactly! No two zebras are the same. +10" },
        { t: "A zebra have stripe.", ok: false, fb: "Say “A zebra has stripes.”" },
        { t: "A zebra has wheels.", ok: false, fb: "Haha! Zebras don’t have wheels." } ] },
    { say: "Our jeep tour starts soon. Which animal do you want to see first?",
      q: { w: "Which … do you want…?", pic: "🚙", ex: "Which animal do you want to see?" },
      card: { w: "I want to see the lions.", pic: "🦁", ex: "I want to see the lions first." },
      choices: [
        { t: "I want to see the lions.", ok: true, fb: "Brave choice! Hold on tight. +10" },
        { t: "I want see the lions.", ok: false, fb: "Say “I want to see the lions.”" },
        { t: "I want to see my bed.", ok: false, fb: "Haha! We are on safari!" } ] }
  ]
},
{
  name: "Ms. Coco – Penguin Feeder", color: 0x1971c2, place: "bigzoo", x: 7.2, z: -12.2,
  steps: [
    { say: "Brrr! It is cold here. It is time to feed the penguins. What do they eat?",
      card: { w: "They eat fish.", pic: "🐟", ex: "Penguins eat small fish." },
      choices: [
        { t: "They eat fish.", ok: true, fb: "Yes! Fresh fish for lunch. +10" },
        { t: "They eats fish.", ok: false, fb: "Say “They eat fish.” (they + eat)" },
        { t: "They eat chocolate.", ok: false, fb: "Haha! Penguins like fish." } ] },
    { say: "Penguins can’t fly. But they are great at something. What?",
      q: { w: "Can penguins…?", pic: "❓", ex: "Can penguins fly? Can they swim?" },
      card: { w: "They can swim.", pic: "🏊", ex: "They can’t fly, but they can swim." },
      choices: [
        { t: "They can’t fly, but they can swim.", ok: true, fb: "Great! Fast swimmers. +10" },
        { t: "They can fly, but can’t swim.", ok: false, fb: "Careful! It’s the other way." },
        { t: "They can swims fly not.", ok: false, fb: "Say “They can swim.”" } ] },
    { say: "Be gentle with them. Please give the fish to the little one. Who is it?",
      q: { w: "Who is it?", pic: "🐧", ex: "Who is the little one?" },
      card: { w: "He is the baby.", pic: "🍼", ex: "He is the baby penguin." },
      choices: [
        { t: "He is the baby penguin.", ok: true, fb: "Awww! So cute. +10" },
        { t: "He baby is penguin.", ok: false, fb: "Say “He is the baby penguin.”" },
        { t: "He is a big truck.", ok: false, fb: "Haha! Look at the small penguin." } ] }
  ]
},
{
  name: "Bobby – Little Visitor", color: 0xe8590c, place: "bigzoo", x: -4.2, z: 15,
  steps: [
    { say: "Hi! I am Bobby. I am at the zoo with my mom. What animal do you like?",
      card: { w: "I like pandas.", pic: "🐼", ex: "I like pandas. They are cute." },
      choices: [
        { t: "I like pandas.", ok: true, fb: "Me too! They are so fluffy. +10" },
        { t: "I likes pandas.", ok: false, fb: "Say “I like pandas.”" },
        { t: "I like pandas are.", ok: false, fb: "Try “I like pandas.”" } ] },
    { say: "Look at my map! Where is the monkey house?",
      q: { w: "Where is…?", pic: "🗺️", ex: "Where is the monkey house?" },
      card: { w: "It is next to the tigers.", pic: "📍", ex: "It is next to the tigers." },
      choices: [
        { t: "It is next to the tigers.", ok: true, fb: "Found it! Thank you. +10" },
        { t: "It next the tigers is.", ok: false, fb: "Say “It is next to the tigers.”" },
        { t: "It is under the moon.", ok: false, fb: "Haha! Look at the map again." } ] },
    { say: "I am tired. Let’s have a picnic! What do you have in your bag?",
      q: { w: "What do you have…?", pic: "🧺", ex: "What do you have in your bag?" },
      card: { w: "I have a sandwich.", pic: "🥪", ex: "I have a sandwich and some juice." },
      choices: [
        { t: "I have a sandwich and some juice.", ok: true, fb: "Yummy! Let’s share. +10" },
        { t: "I has sandwich and juice.", ok: false, fb: "Say “I have a sandwich.”" },
        { t: "I have a sleeping lion.", ok: false, fb: "Haha! Not a lion in a bag!" } ] }
  ]
},
{
  name: "Wanda – Wildlife Photographer", color: 0x364fc7, place: "bigzoo", x: 8, z: 18.5, minLv: 5,
  steps: [
    { say: "Shh! I am taking a photo of the flamingos. Why are they pink?",
      card: { w: "They are pink because of their food.", pic: "🦩", ex: "They are pink because of their food." },
      choices: [
        { t: "They are pink because of their food.", ok: true, fb: "Wow, you are right! Shrimp makes them pink. +10" },
        { t: "They are pink because they paint.", ok: false, fb: "Haha! Think about what they eat." },
        { t: "Because food their pink are.", ok: false, fb: "Say “They are pink because of their food.”" } ] },
    { say: "Good light is important. When is the best time for photos?",
      q: { w: "When is the best time…?", pic: "📸", ex: "When is the best time for photos?" },
      card: { w: "In the early morning.", pic: "🌅", ex: "I take photos in the early morning." },
      choices: [
        { t: "In the early morning.", ok: true, fb: "Yes! Soft, golden light. +10" },
        { t: "At the middle of night.", ok: false, fb: "Hmm, too dark! Try the morning." },
        { t: "Morning early in the.", ok: false, fb: "Say “In the early morning.”" } ] },
    { say: "I waited for two hours. The eagle opened its wings. What did I do?",
      q: { w: "What did you do?", pic: "❓", ex: "What did you do when the eagle opened its wings?" },
      card: { w: "You took a photo.", pic: "🦅", ex: "You took a photo of the eagle." },
      choices: [
        { t: "You took a photo.", ok: true, fb: "Click! A perfect picture. +10" },
        { t: "You taked a photo.", ok: false, fb: "Say “took” (take → took)." },
        { t: "You sing to the eagle.", ok: false, fb: "Haha! Shh, the eagle is shy." } ] }
  ]
},
/* ===== CODEBREAK ROOM (Phòng máy Codebreak, tầng trên Grand Archive, 01/12 – 26 × 30 m) ===== */
{
  name: "Ms. Kira – Codebreaker", color: 0x2f9e44, place: "codebreak", x: 5.2, z: 5.4,
  steps: [
    { say: "Psst! This is a secret message. Can you help me read it?",
      card: { w: "secret", pic: "🤫", ex: "This is a secret message." },
      choices: [
        { t: "Sure! I love puzzles.",   ok: true,  fb: "Great! +10" },
        { t: "Sure! I loving puzzles.", ok: false, fb: "Hãy nói: “I love puzzles.”" },
        { t: "I will tell everyone.",   ok: false, fb: "Shh! Bí mật thì phải giữ kín nhé :)" } ] },
    { say: "Each letter moves one step. B is A, C is B. So what is “DBU”?",
      q: { w: "What is…?", pic: "❓", ex: "What is this word?" },
      card: { w: "code", pic: "🔐", ex: "We break the code letter by letter." },
      choices: [
        { t: "It’s “CAT”!",  ok: true,  fb: "You broke the code! +10" },
        { t: "It’s “DOG”!",  ok: false, fb: "Lùi mỗi chữ 1 bước: D→C, B→A, U→T." },
        { t: "It are cat.",  ok: false, fb: "Hãy nói: “It’s CAT!”" } ] },
    { say: "Well done! Long ago, codebreakers worked here day and night.",
      card: { w: "day and night", pic: "🌗", ex: "They worked day and night." },
      choices: [
        { t: "They worked very hard!", ok: true,  fb: "Yes, they did! +10" },
        { t: "They work very hard yesterday.", ok: false, fb: "Chuyện đã qua dùng quá khứ: “They worked…”" },
        { t: "Night is for sleeping only.", ok: false, fb: "Haha! Nhưng họ phải làm việc rất chăm chỉ." } ] }
  ]
},
{
  name: "Mr. Long – Network Engineer", color: 0x1971c2, place: "codebreak", x: -4.2, z: -7.8,
  steps: [
    { say: "Hello! This map shows a network. Computers talk to each other on it.",
      card: { w: "network", pic: "🕸️", ex: "The computers are on the same network." },
      choices: [
        { t: "How do they talk?",      ok: true,  fb: "Good question! +10" },
        { t: "How they talking?",      ok: false, fb: "Câu hỏi cần “do”: “How do they talk?”" },
        { t: "Computers can’t talk.",  ok: false, fb: "Chúng “nói chuyện” bằng tin nhắn qua dây cáp đấy!" } ] },
    { say: "A message goes from node to node. If one road is broken, it takes another road.",
      card: { w: "another road", pic: "🛣️", ex: "If one road is broken, take another road." },
      choices: [
        { t: "So the message still arrives!", ok: true,  fb: "Exactly! That’s the big idea. +10" },
        { t: "So the message stop forever.",  ok: false, fb: "Không đâu! Tin nhắn đi đường khác và vẫn tới nơi." },
        { t: "Message is road.",              ok: false, fb: "Hãy nói: “The message still arrives!”" } ] },
    { say: "Please plug in this network cable for me.",
      q: { w: "Please plug in…", pic: "🔌", ex: "Please plug in the cable." },
      card: { w: "plug in", pic: "🔌", ex: "Plug in the network cable." },
      choices: [
        { t: "OK. It’s plugged in now.", ok: true,  fb: "Thanks! The light is green. +10" },
        { t: "OK. I plug it yesterday.", ok: false, fb: "Hãy nói: “It’s plugged in now.”" },
        { t: "I eat the cable.",         ok: false, fb: "Ối! Cáp không ăn được đâu :)" } ] }
  ]
},
{
  name: "Khang – Young Coder", color: 0xfab005, place: "codebreak", x: -5.6, z: 3.2,
  steps: [
    { say: "Hi! Look, this card has holes. The holes tell the machine what to do.",
      card: { w: "hole", pic: "🕳️", ex: "The card has many small holes." },
      choices: [
        { t: "Wow! Like a secret code for machines!", ok: true,  fb: "Yes! +10" },
        { t: "Holes is broken card.",                 ok: false, fb: "Lỗ không phải bị hỏng đâu, đó là “lệnh” cho máy." },
        { t: "Wow! The holes tells it.",              ok: false, fb: "“The holes” số nhiều → “tell” (không có s)." } ] },
    { say: "A program is a list of steps. The computer follows the steps in order.",
      card: { w: "in order", pic: "🔢", ex: "Follow the steps in order." },
      choices: [
        { t: "Like a recipe for a cake!",   ok: true,  fb: "Great example! +10" },
        { t: "Computer follow step order.", ok: false, fb: "Hãy nói: “The computer follows the steps in order.”" },
        { t: "Steps are for stairs only.",  ok: false, fb: "Haha! Ở đây “steps” là các bước làm việc." } ] },
    { say: "Do you want to learn coding with me?",
      q: { w: "Do you want to…?", pic: "💻", ex: "Do you want to learn coding?" },
      card: { w: "learn coding", pic: "💻", ex: "I want to learn coding." },
      choices: [
        { t: "Yes, I’d love to!", ok: true,  fb: "Let’s start! +10" },
        { t: "Yes, I love to learning.", ok: false, fb: "Hãy nói: “Yes, I’d love to!”" },
        { t: "No, coding is a fish.", ok: false, fb: "Haha! Coding là lập trình nhé." } ] }
  ]
},
{
  name: "Professor Elsa – Math Teacher", color: 0x862e9c, place: "codebreak", x: 4.2, z: -8.6, minLv: 5,
  steps: [
    { say: "Good afternoon! Can you solve this? x plus three equals seven.",
      card: { w: "solve", pic: "🟰", ex: "Can you solve this equation?" },
      choices: [
        { t: "x is four, because seven minus three is four.", ok: true,  fb: "Perfect reasoning! +10" },
        { t: "x is ten.",                                     ok: false, fb: "Thử lại: 7 − 3 = ?" },
        { t: "x are four.",                                   ok: false, fb: "“x” là số ít: “x is four.”" } ] },
    { say: "Our numbers 0 to 9 travelled from India to Arab lands, then to Europe.",
      card: { w: "travel", pic: "🧳", ex: "The numbers travelled a long way." },
      choices: [
        { t: "Wow, numbers are great travellers!", ok: true,  fb: "Ha! They are. +10" },
        { t: "Numbers travel by bus.",             ok: false, fb: "Haha! Ý là cách viết số được truyền từ nơi này sang nơi khác." },
        { t: "They travel yesterday.",             ok: false, fb: "Chuyện đã qua: “They travelled…”" } ] },
    { say: "Which is easier to write: “XLVIII” or “48”?",
      q: { w: "Which is easier…?", pic: "🤔", ex: "Which is easier to write?" },
      card: { w: "easier", pic: "✍️", ex: "48 is easier to write than XLVIII." },
      choices: [
        { t: "“48” is much easier!",     ok: true,  fb: "That’s why the world uses these numbers. +10" },
        { t: "“48” is more easy.",       ok: false, fb: "So sánh của “easy” là “easier”." },
        { t: "“XLVIII” is a pizza.",     ok: false, fb: "Haha! Đó là số La Mã: 48." } ] }
  ]
},
/* ===== CITY OBSERVATORY (Đài Thiên Văn, 01/12 – 28 × 34 m, kính thiên văn giữa phòng, vòm sao) ===== */
{
  name: "Dr. Celeste – Astronomer", color: 0x364fc7, place: "observatory", x: -1.6, z: 2.6,
  steps: [
    { say: "Welcome to the observatory! What can you see in the sky at night?",
      q: { w: "What can you see…?", pic: "🌌", ex: "What can you see in the sky at night?" },
      card: { w: "stars and the Moon", pic: "🌙", ex: "I can see stars and the Moon." },
      choices: [
        { t: "I can see stars and the Moon.", ok: true,  fb: "Lovely! +10" },
        { t: "I can seeing stars.",           ok: false, fb: "Sau “can” dùng động từ nguyên mẫu: “I can see…”" },
        { t: "The sky is my breakfast.",      ok: false, fb: "Haha! Hãy kể bạn thấy gì: stars, the Moon…" } ] },
    { say: "This telescope is very big. It makes far things look near.",
      card: { w: "far", pic: "🔭", ex: "The stars are very far away." },
      choices: [
        { t: "Can I look through it, please?", ok: true,  fb: "Of course! +10" },
        { t: "I look it through please.",      ok: false, fb: "Hãy nói: “Can I look through it, please?”" },
        { t: "It makes near things far.",      ok: false, fb: "Ngược rồi :) Kính làm vật ở XA trông GẦN." } ] },
    { say: "Look! That bright light is Jupiter. It has four big moons.",
      card: { w: "bright", pic: "✨", ex: "Jupiter is very bright tonight." },
      choices: [
        { t: "Wow! I can see the little moons!", ok: true,  fb: "You’re an astronomer now! +10" },
        { t: "Jupiter have four moon.",          ok: false, fb: "Nhớ “has” và số nhiều: “It has four moons.”" },
        { t: "Jupiter is a kind of fruit.",      ok: false, fb: "Jupiter là một hành tinh (planet) nhé!" } ] }
  ]
},
{
  name: "Mr. Khanh – Planetarium Guide", color: 0x1098ad, place: "observatory", x: -4.4, z: 6.8,
  steps: [
    { say: "Hello! This is a model of the solar system. Which planet do we live on?",
      q: { w: "Which planet…?", pic: "🪐", ex: "Which planet do we live on?" },
      card: { w: "the Earth", pic: "🌍", ex: "We live on the Earth." },
      choices: [
        { t: "We live on the Earth.",   ok: true,  fb: "Right! +10" },
        { t: "We live in the Sun.",     ok: false, fb: "Mặt Trời rất nóng :) Chúng ta sống trên Trái Đất." },
        { t: "We living on Earth.",     ok: false, fb: "Thiếu động từ đúng: “We live on the Earth.”" } ] },
    { say: "The Earth goes around the Sun. One trip takes one year.",
      card: { w: "go around", pic: "🔄", ex: "The Earth goes around the Sun." },
      choices: [
        { t: "So one year is one trip around the Sun!", ok: true,  fb: "Exactly! +10" },
        { t: "The Sun go around me.",                   ok: false, fb: "Trái Đất quay quanh Mặt Trời: “The Earth goes around the Sun.”" },
        { t: "One trip takes one day.",                 ok: false, fb: "Một vòng quanh Mặt Trời mất một NĂM (year)." } ] },
    { say: "Which planet is the biggest? Look at the model.",
      card: { w: "the biggest", pic: "🪐", ex: "Jupiter is the biggest planet." },
      choices: [
        { t: "Jupiter is the biggest planet.", ok: true,  fb: "Great looking! +10" },
        { t: "Jupiter is the most big.",       ok: false, fb: "So sánh nhất của “big” là “the biggest”." },
        { t: "My cat is the biggest.",         ok: false, fb: "Haha! Hãy nhìn mô hình hành tinh nhé." } ] }
  ]
},
{
  name: "Commander Iris – Astronaut Trainer", color: 0xf1f3f5, place: "observatory", x: 7.2, z: 5.8, minLv: 5,
  steps: [
    { say: "Hi, cadet! On the Moon, you weigh much less than on the Earth.",
      card: { w: "weigh less", pic: "⚖️", ex: "On the Moon, you weigh less." },
      choices: [
        { t: "So I can jump much higher there!", ok: true,  fb: "Yes! About six times higher. +10" },
        { t: "So I am more heavy there.",        ok: false, fb: "Ngược lại: trên Mặt Trăng mình NHẸ hơn." },
        { t: "I weighing less there.",           ok: false, fb: "Hãy nói: “I weigh less there.”" } ] },
    { say: "There is no air on the Moon. What do astronauts need to breathe?",
      q: { w: "What do … need?", pic: "🫁", ex: "What do astronauts need to breathe?" },
      card: { w: "oxygen", pic: "🫧", ex: "Astronauts need oxygen to breathe." },
      choices: [
        { t: "They need oxygen in their backpacks.", ok: true,  fb: "Correct! +10" },
        { t: "They need popcorn.",                   ok: false, fb: "Ngon đấy, nhưng để thở cần oxygen :)" },
        { t: "They needs oxygen.",                   ok: false, fb: "“They” đi với “need” (không có s)." } ] },
    { say: "In 1969, two astronauts walked on the Moon for the first time.",
      card: { w: "for the first time", pic: "👣", ex: "He walked on the Moon for the first time." },
      choices: [
        { t: "I would like to go to the Moon one day!", ok: true,  fb: "Train hard, cadet! +10" },
        { t: "I would like go Moon.",                   ok: false, fb: "Thêm “to”: “I would like to go to the Moon.”" },
        { t: "They walked there yesterday.",            ok: false, fb: "Đó là năm 1969, lâu lắm rồi!" } ] }
  ]
},
{
  name: "Pia – Space Camp Student", color: 0xf783ac, place: "observatory", x: -2.6, z: -11.2,
  steps: [
    { say: "Look at this old photo! It's on a glass plate, not on paper.",
      card: { w: "old photo", pic: "🎞️", ex: "This old photo is on a glass plate." },
      choices: [
        { t: "Cool! What is in the photo?", ok: true,  fb: "Good question! +10" },
        { t: "Photo is on glass is.",       ok: false, fb: "Hãy hỏi: “What is in the photo?”" },
        { t: "I don’t like glass.",         ok: false, fb: "Cẩn thận nhé, kính dễ vỡ :)" } ] },
    { say: "It's a galaxy. A galaxy is a big group of stars.",
      card: { w: "a group of", pic: "🌀", ex: "A galaxy is a big group of stars." },
      choices: [
        { t: "How many stars are in a galaxy?", ok: true,  fb: "Millions and millions! +10" },
        { t: "How much stars?",                 ok: false, fb: "Đếm được thì dùng “How many stars…?”" },
        { t: "A galaxy is a chocolate.",        ok: false, fb: "Haha! Ở đây galaxy là thiên hà." } ] },
    { say: "My dream is to be an astronaut. What is your dream?",
      q: { w: "What is your dream?", pic: "💭", ex: "What is your dream?" },
      card: { w: "I want to be…", pic: "🌟", ex: "I want to be a scientist." },
      choices: [
        { t: "I want to be a scientist.", ok: true,  fb: "Great dream! +10" },
        { t: "I want be scientist.",      ok: false, fb: "Nhớ “to” và “a”: “I want to be a scientist.”" },
        { t: "My dream is sleeping.",     ok: false, fb: "Haha! Hãy nói về nghề bạn thích :)" } ] }
  ]
},
{
  name: "Mia – Barista", color: 0xe03131, place: "cafe", x: 0, z: -16.7,
  steps: [
    { say: "Hi! Welcome to Cafe Sua Da. What would you like to drink?",
      card: { w: "I’d like…", pic: "☕", ex: "I’d like a coffee, please." },
      q: { w: "What would you like…?", pic: "🙋", ex: "What would you like to drink?" },
      choices: [
        { t: "I’d like a coffee, please.", ok: true,  fb: "Great! Polite and natural. +10" },
        { t: "Give me coffee.",            ok: false, fb: "Understandable, but a bit rude. Try “I’d like…”" },
        { t: "Coffee is I want.",          ok: false, fb: "Word order: say “I want coffee.”" } ] },
    { say: "Sure! Would you like it hot or iced?",
      card: { w: "iced", pic: "🧊", ex: "Iced coffee, please." },
      q: { w: "Hot or iced?", pic: "🌡️", ex: "Would you like it hot or iced?" },
      choices: [
        { t: "Iced, please.",      ok: true,  fb: "Perfect! Short and polite. +10" },
        { t: "I am cold coffee.",  ok: false, fb: "That means YOU are cold! Say “iced coffee.”" },
        { t: "Yesterday.",         ok: false, fb: "That answers a different question." } ] },
    { say: "That’s 40,000 dong. Here you go!",
      card: { w: "Thank you very much!", pic: "🙏", ex: "Thank you very much!" },
      choices: [
        { t: "Thank you very much!", ok: true,  fb: "Lovely! +10" },
        { t: "Bye bye.",             ok: false, fb: "Don’t forget to say thanks first :)" },
        { t: "No.",                  ok: false, fb: "Hmm, try “Thank you!”" } ] }
  ]
},
{
  name: "Tom – Tourist", color: 0x2b8a3e, x: -4, z: 30,
  steps: [
    { say: "Excuse me! Is there a train station near here?",
      card: { w: "train station", pic: "🚉", ex: "The train station is near here." },
      choices: [
        { t: "Yes, it’s about five minutes from here.", ok: true,  fb: "Clear and helpful! +10" },
        { t: "Yes, station is near here.",              ok: false, fb: "Almost! Say “the station is near here.”" },
        { t: "I like trains.",                          ok: false, fb: "Nice, but he asked for directions." } ] },
    { say: "Great! How do I get there?",
      card: { w: "turn left", pic: "⬅️", ex: "Go straight, then turn left." },
      choices: [
        { t: "Go straight, then turn left.", ok: true,  fb: "Perfect directions! +10" },
        { t: "Straight go and left turn.",   ok: false, fb: "Natural order: “Go straight, then turn left.”" },
        { t: "You are there.",               ok: false, fb: "Not quite. He needs directions." } ] },
    { say: "Thank you so much! You’re very kind.",
      card: { w: "You’re welcome!", pic: "😊", ex: "You’re welcome!" },
      choices: [
        { t: "You’re welcome!",           ok: true,  fb: "Perfect! +10" },
        { t: "Yes, I am kind.",           ok: false, fb: "Funny, but say “You’re welcome!”" },
        { t: "No problem at all.",        ok: true,  fb: "Also great, very natural! +10" } ] }
  ]
}
/* ===== NPC Ở CÁC ĐỊA ĐIỂM MỚI (mỗi nơi một người, dạy mẫu câu dùng ở nơi đó) =====
   Có place: "id" → đứng trong nhà đó (x, z tính từ giữa phòng). Không có place → đứng ngoài trời tại x, z. */
,{
  name: "Mr. Huy – Teacher", color: 0x1971c2, place: "school", x: -3, z: -13, model: "huy",
  steps: [
    { say: "Good morning, class! Please open your books to page ten.",
      card: { w: "page", pic: "📖", ex: "Open your book to page ten." },
      choices: [
        { t: "Sorry, which page?",  ok: true,  fb: "Great! Asking again is smart. +10" },
        { t: "Book is open me.",    ok: false, fb: "Say “My book is open.”" },
        { t: "I am page ten.",      ok: false, fb: "You are not a page :) Try “Which page?”" } ] },
    { say: "Page ten. Can you read the first sentence for me?",
      card: { w: "sentence", pic: "📝", ex: "I can read the first sentence." },
      choices: [
        { t: "Sure. I’ll try my best.",  ok: true,  fb: "Brave! Trying is how we learn. +10" },
        { t: "No. I am shy always.",     ok: false, fb: "It’s OK to be shy. Try: “Sure, I’ll try.”" },
        { t: "Yes, I read yesterday.",   ok: false, fb: "He means now. Say “Sure, I’ll try.”" } ] },
    { say: "Well done! Do you have any questions?",
      card: { w: "question", pic: "❓", ex: "Can I ask a question?" },
      choices: [
        { t: "Yes. What does this word mean?", ok: true,  fb: "Perfect question! +10" },
        { t: "Question is me no.",             ok: false, fb: "Say “No, I don’t have any questions.”" },
        { t: "Mean word what?",                ok: false, fb: "Word order: “What does this word mean?”" } ] }
  ]
},
{
  name: "Leo – Museum Guide", color: 0x5c5f66, place: "museum", x: -3.8, z: 18,
  steps: [
    { say: "Welcome to the City Museum! This dinosaur is sixty-six million years old.",
      card: { w: "dinosaur", pic: "🦖", ex: "This dinosaur is very old." },
      choices: [
        { t: "Wow! That’s really old!",       ok: true,  fb: "Great reaction! +10" },
        { t: "It is old very.",               ok: false, fb: "Say “It is very old.”" },
        { t: "How old are you?",              ok: false, fb: "Ha! Ask about the dinosaur, not Leo." } ] },
    { say: "Please don’t touch the bones. Do you have any questions?",
      card: { w: "Don’t touch.", pic: "🚫", ex: "Please don’t touch the bones." },
      choices: [
        { t: "Can I take a photo?",    ok: true,  fb: "Polite and useful! +10" },
        { t: "I touch it now.",        ok: false, fb: "He said don’t touch! Ask “Can I take a photo?”" },
        { t: "Photo me can?",          ok: false, fb: "Word order: “Can I take a photo?”" } ] },
    { say: "Yes, you can. But no flash, please.",
      card: { w: "museum", pic: "🏛️", ex: "I love the city museum." },
      choices: [
        { t: "OK. Thanks for the tour!", ok: true,  fb: "Lovely! +10" },
        { t: "Flash is good.",           ok: false, fb: "He said no flash. Say “OK, thanks!”" },
        { t: "Bye.",                     ok: false, fb: "Say thank you first :)" } ] }
  ]
},
{
  name: "Ms. Green – Librarian", color: 0x364fc7, place: "library", x: 0, z: 0,
  steps: [
    { say: "Shh… Hello! Can I help you?",
      card: { w: "borrow", pic: "📚", ex: "I’d like to borrow this book." },
      choices: [
        { t: "Yes, please. I’d like to borrow this book.", ok: true,  fb: "Perfect! +10" },
        { t: "Give book.",                                 ok: false, fb: "Too short. Try “I’d like to borrow…”" },
        { t: "I want to lend a book.",                     ok: false, fb: "“Lend” = cho mượn. You want to BORROW." } ] },
    { say: "Sure. Do you have a library card?",
      card: { w: "library card", pic: "🪪", ex: "Here is my library card." },
      choices: [
        { t: "Yes. Here you are.",   ok: true,  fb: "Great! +10" },
        { t: "Yes, I have it card.", ok: false, fb: "Say “Yes, I have one.”" },
        { t: "I am a card.",         ok: false, fb: "Ha! Say “Here you are.”" } ] },
    { say: "Thank you. Please bring it back in two weeks.",
      card: { w: "two weeks", pic: "📅", ex: "I’ll bring it back in two weeks." },
      choices: [
        { t: "OK, I will. Thank you!",  ok: true,  fb: "Lovely! +10" },
        { t: "I will bring it before.", ok: false, fb: "Nearly. Say “OK, I will.”" },
        { t: "Two weeks is me.",        ok: false, fb: "Hmm. Try “OK, I will. Thank you!”" } ] }
  ]
},
{
  name: "Linh – Bank Teller", color: 0x1b5e3b, place: "bank", x: 0, z: -10.3,
  steps: [
    { say: "Good afternoon! How can I help you today?",
      card: { w: "save money", pic: "🐷", ex: "I want to save money." },
      choices: [
        { t: "I’d like to open an account, please.", ok: true,  fb: "Excellent! +10" },
        { t: "Money give me.",                       ok: false, fb: "Ha! Try “I’d like to open an account.”" },
        { t: "I am a bank.",                         ok: false, fb: "You are a customer :)" } ] },
    { say: "Sure. Can I see your ID card, please?",
      card: { w: "ID card", pic: "🪪", ex: "Here is my ID card." },
      choices: [
        { t: "Here you are.",     ok: true,  fb: "Natural! +10" },
        { t: "You can see.",      ok: false, fb: "Say “Here you are.” and give it." },
        { t: "ID is good card.",  ok: false, fb: "Try “Here you are.”" } ] },
    { say: "Thank you. How much money would you like to put in?",
      card: { w: "How much…?", pic: "💰", ex: "How much is it?" },
      choices: [
        { t: "Fifty coins, please.",  ok: true,  fb: "Clear! +10" },
        { t: "Much money is many.",   ok: false, fb: "Give a number: “Fifty coins, please.”" },
        { t: "Yes.",                  ok: false, fb: "She asked how much. Give a number." } ] }
  ]
},
{
  name: "Mr. Brown – Postman", color: 0xe8590c, place: "post", x: -10.9, z: -10,
  steps: [
    { say: "Hello! Do you want to send something?",
      q: { w: "Do you want to…?", pic: "🙋", ex: "Do you want to send something?" },
      card: { w: "send a letter", pic: "✉️", ex: "I want to send a letter." },
      choices: [
        { t: "Yes. I want to send this letter to Hanoi.", ok: true,  fb: "Clear and complete! +10" },
        { t: "Letter go Hanoi.",                          ok: false, fb: "Say “I want to send this letter to Hanoi.”" },
        { t: "I want to eat a letter.",                   ok: false, fb: "Haha, letters are not food!" } ] },
    { say: "OK. You need a stamp. It’s three coins.",
      card: { w: "stamp", pic: "📮", ex: "Can I have a stamp, please?" },
      choices: [
        { t: "Here you are. Three coins.", ok: true,  fb: "Great! +10" },
        { t: "Stamp is expensive me.",     ok: false, fb: "Say “It’s expensive!” or just pay :)" },
        { t: "Three coins is stamp.",      ok: false, fb: "Try “Here you are.”" } ] },
    { say: "Thanks! It will arrive in two days.",
      card: { w: "arrive", pic: "📬", ex: "The letter will arrive in two days." },
      choices: [
        { t: "Great. Thank you very much!", ok: true,  fb: "Polite! +10" },
        { t: "I arrive two days.",          ok: false, fb: "The LETTER arrives, not you :)" },
        { t: "No thank.",                   ok: false, fb: "Say “Thank you!”" } ] }
  ]
},
{
  name: "Dr. Nova – Scientist", color: 0x0b7285, place: "lab", x: 0, z: -3.6,
  steps: [
    { say: "Welcome to the lab! First, put on your safety goggles.",
      card: { w: "safety goggles", pic: "🥽", ex: "Put on your safety goggles." },
      choices: [
        { t: "OK. I’m wearing them now.", ok: true,  fb: "Safe scientist! +10" },
        { t: "Goggles are on me put.",    ok: false, fb: "Say “I’m wearing them now.”" },
        { t: "No, I like danger.",        ok: false, fb: "Safety first! Put them on :)" } ] },
    { say: "Good. Now, what happens when we mix water and oil?",
      card: { w: "mix", pic: "🧪", ex: "Let’s mix water and oil." },
      choices: [
        { t: "I think they don’t mix.", ok: true,  fb: "Correct! Oil floats on water. +10" },
        { t: "They become juice.",      ok: false, fb: "Not juice :) Oil and water don’t mix." },
        { t: "Mix is happen.",          ok: false, fb: "Try “I think they don’t mix.”" } ] },
    { say: "Exactly! Oil is lighter, so it floats. Great thinking!",
      card: { w: "float", pic: "🛟", ex: "Oil floats on water." },
      choices: [
        { t: "Science is fun!",          ok: true,  fb: "Yes it is! +10" },
        { t: "I am float.",              ok: false, fb: "Say “Oil floats!”" },
        { t: "Thinking is great me.",    ok: false, fb: "Try “Thank you!” or “Science is fun!”" } ] }
  ]
},
{
  name: "Mina – Lab Technician", color: 0x2b8a3e, place: "lab", x: -2.8, z: -10.8,
  steps: [
    { say: "Hi! I grow bacteria in petri dishes. Do you know what bacteria are?",
      q: { w: "Do you know what…?", pic: "❓", ex: "Do you know what bacteria are?" },
      card: { w: "bacteria", pic: "🦠", ex: "Bacteria are very small living things." },
      choices: [
        { t: "Bacteria are tiny living things.", ok: true,  fb: "Right! You need a microscope to see them. +10" },
        { t: "Bacteria is a big animal.",        ok: false, fb: "Bacteria rất, rất nhỏ :) Try “Bacteria are tiny.”" },
        { t: "I am bacteria.",                   ok: false, fb: "Haha, no! Try “Bacteria are tiny.”" } ] },
    { say: "Look at this dish. The bacteria need a warm place to grow. Where do I put it?",
      card: { w: "incubator", pic: "🌡️", ex: "Put the dish in the incubator." },
      choices: [
        { t: "Put it in the incubator, please.", ok: true,  fb: "Yes! It is warm in there. +10" },
        { t: "Put it on the playground.",        ok: false, fb: "Not outside :) Say “In the incubator.”" },
        { t: "Incubator in the put.",            ok: false, fb: "Sắp xếp lại: “Put it in the incubator.”" } ] },
    { say: "Great! One last thing. Why do we wash our hands after the lab?",
      q: { w: "Why do we…?", pic: "🧼", ex: "Why do we wash our hands?" },
      card: { w: "germs", pic: "🦠", ex: "Soap kills the germs." },
      choices: [
        { t: "To stay clean and kill the germs.", ok: true,  fb: "Perfect! Clean hands, safe scientist. +10" },
        { t: "Because the water is cold.",        ok: false, fb: "Not quite. Think about germs!" },
        { t: "Wash hand because germs.",          ok: false, fb: "Try “To kill the germs.”" } ] }
  ]
},
{
  name: "Dr. Elio – Chemist", color: 0x862e9c, place: "lab", x: -4.3, z: 3,
  steps: [
    { say: "Careful! This is a Bunsen burner. What do we do before we light it?",
      card: { w: "Tie back your hair.", pic: "💇", ex: "Tie back your hair before you light the burner." },
      choices: [
        { t: "I tie back my hair first.",  ok: true,  fb: "Safe and smart! +10" },
        { t: "I put my paper on it.",      ok: false, fb: "Paper burns! Try “I tie back my hair.”" },
        { t: "I touch the flame.",         ok: false, fb: "Ouch! Please don’t touch the flame." } ] },
    { say: "Good. This test tube is very hot. How do you hold it?",
      q: { w: "How do you…?", pic: "🤔", ex: "How do you hold a hot tube?" },
      card: { w: "tongs", pic: "🥢", ex: "I hold the hot tube with tongs." },
      choices: [
        { t: "I hold it with tongs.",   ok: true,  fb: "Yes! Never use your hand. +10" },
        { t: "I hold it with my hand.", ok: false, fb: "Too hot! Use tongs." },
        { t: "Tongs hold I it.",        ok: false, fb: "Say “I hold it with tongs.”" } ] },
    { say: "Perfect. Look at the burner. What colour is the flame?",
      q: { w: "What colour is…?", pic: "🎨", ex: "What colour is the flame?" },
      card: { w: "The flame is blue.", pic: "🔵", ex: "The flame is blue and very hot." },
      choices: [
        { t: "The flame is blue.",       ok: true,  fb: "Correct! Blue flames are the hottest. +10" },
        { t: "The flame is a banana.",  ok: false, fb: "Haha! Look again: it is blue." },
        { t: "Blue is flame the.",       ok: false, fb: "Say “The flame is blue.”" } ] }
  ]
},
{
  name: "Nate – Lab Intern", color: 0xe67700, place: "lab", x: 6.2, z: -8.5, minLv: 5,
  steps: [
    { say: "Hi! I’m new here. Could you help me heat some milk?",
      q: { w: "Could you help me…?", pic: "🙏", ex: "Could you help me heat some milk?" },
      card: { w: "I’d be happy to help.", pic: "😊", ex: "Of course! I’d be happy to help." },
      choices: [
        { t: "Of course! I’d be happy to help.", ok: true,  fb: "So kind! +10" },
        { t: "No, I’m busy. Do it yourself.",    ok: false, fb: "Be kind :) Try “Of course!”" },
        { t: "Help I could milk.",               ok: false, fb: "Say “I’d be happy to help.”" } ] },
    { say: "Thanks! How can we know how hot the milk is?",
      card: { w: "thermometer", pic: "🌡️", ex: "We can use a thermometer to measure the heat." },
      choices: [
        { t: "We can use a thermometer.",    ok: true,  fb: "Exactly! The red line goes up. +10" },
        { t: "We can ask the milk.",         ok: false, fb: "Milk can’t talk :) Use a thermometer." },
        { t: "We use thermometer to hot.",   ok: false, fb: "Try “We can use a thermometer.”" } ] },
    { say: "It says sixty degrees now. What will happen if we heat it more?",
      q: { w: "What will happen if…?", pic: "🔮", ex: "What will happen if we heat it more?" },
      card: { w: "It will boil.", pic: "♨️", ex: "If we heat it more, it will boil." },
      choices: [
        { t: "If we heat it more, it will boil.", ok: true,  fb: "Great thinking! +10" },
        { t: "It will become ice.",               ok: false, fb: "Heat does the opposite :)" },
        { t: "It boil will if heat.",             ok: false, fb: "Try “It will boil.”" } ] }
  ]
},
{
  name: "Hank – Mechanic", color: 0x495057, place: "workshop", x: -9.0, z: 12.0,
  steps: [
    { say: "Hi there! What’s the problem?",
      card: { w: "flat tire", pic: "🚲", ex: "My bike has a flat tire." },
      choices: [
        { t: "My bike has a flat tire.", ok: true,  fb: "Clear! +10" },
        { t: "Bike is problem.",         ok: false, fb: "Be specific: “My bike has a flat tire.”" },
        { t: "I have a flat head.",      ok: false, fb: "Ha! Your BIKE has a flat tire." } ] },
    { say: "No problem. I can fix it. Come back in one hour.",
      card: { w: "fix", pic: "🔧", ex: "Can you fix my bike?" },
      choices: [
        { t: "How much will it cost?", ok: true,  fb: "Smart question! +10" },
        { t: "One hour is long me.",   ok: false, fb: "Say “That’s a long time!”" },
        { t: "Fix you me.",            ok: false, fb: "Try “How much will it cost?”" } ] },
    { say: "Just five coins. See you later!",
      card: { w: "See you later!", pic: "👋", ex: "See you later!" },
      choices: [
        { t: "See you later. Thanks!", ok: true,  fb: "Natural! +10" },
        { t: "Later you see.",         ok: false, fb: "Say “See you later!”" },
        { t: "Five is coins.",         ok: false, fb: "Try “Thanks! See you later.”" } ] }
  ]
},
{
  name: "Officer Ben – Police Officer", color: 0x1864ab, place: "police", x: 6, z: 2,
  steps: [
    { say: "Hello. Is everything OK?",
      card: { w: "lost", pic: "🔍", ex: "I lost my wallet." },
      choices: [
        { t: "I lost my wallet.",      ok: true,  fb: "Clear! +10" },
        { t: "My wallet is lose.",     ok: false, fb: "Say “I lost my wallet.”" },
        { t: "Everything is police.",  ok: false, fb: "Hmm. Tell him your problem." } ] },
    { say: "I’m sorry. Where did you last see it?",
      card: { w: "Where did you…?", pic: "📍", ex: "Where did you last see it?" },
      choices: [
        { t: "I think it was in the park.", ok: true,  fb: "Helpful! +10" },
        { t: "It was in yesterday.",        ok: false, fb: "He asked WHERE. Name a place." },
        { t: "Park in it was.",             ok: false, fb: "Word order: “It was in the park.”" } ] },
    { say: "OK. What color is it?",
      card: { w: "What color…?", pic: "🎨", ex: "It’s a brown wallet." },
      choices: [
        { t: "It’s small and brown.",   ok: true,  fb: "Perfect description! +10" },
        { t: "Color is wallet.",        ok: false, fb: "Say “It’s brown.”" },
        { t: "I like blue.",            ok: false, fb: "Describe the wallet, not your favourite color :)" } ] }
  ]
},
{
  name: "Captain Son – Firefighter", color: 0xc92a2a, place: "fire", x: 3, z: 6,
  steps: [
    { say: "Hi! Do you know the fire number in Vietnam?",
      card: { w: "emergency", pic: "🚨", ex: "In an emergency, call 114." },
      choices: [
        { t: "Yes. It’s one one four.", ok: true,  fb: "Correct! 114 = fire. +10" },
        { t: "It’s one one one.",       ok: false, fb: "Not quite. Fire is 114." },
        { t: "Fire is hot.",            ok: false, fb: "True, but she asked the number :)" } ] },
    { say: "Great! If there is smoke, what should you do?",
      card: { w: "smoke", pic: "💨", ex: "Stay low under the smoke." },
      choices: [
        { t: "Stay low and get out fast.", ok: true,  fb: "Life-saving answer! +10" },
        { t: "Hide under the bed.",        ok: false, fb: "No! Get out of the building." },
        { t: "Smoke is fly.",              ok: false, fb: "Try “Stay low and get out.”" } ] },
    { say: "Exactly. Never go back inside for your things.",
      card: { w: "safe", pic: "✅", ex: "Stay safe!" },
      choices: [
        { t: "OK. Safety first!",       ok: true,  fb: "Yes! +10" },
        { t: "I go back for my phone.", ok: false, fb: "Never go back! Your life is more important." },
        { t: "Things are back.",        ok: false, fb: "Say “OK, safety first!”" } ] }
  ]
},
{
  name: "Mr. Tan – Bus Driver", color: 0xf59f00, x: 108, z: -94.5,
  steps: [
    { say: "Hello! Where are you going?",
      card: { w: "bus", pic: "🚌", ex: "Does this bus go to the zoo?" },
      choices: [
        { t: "Does this bus go to the zoo?", ok: true,  fb: "Perfect question! +10" },
        { t: "Bus go zoo?",                  ok: false, fb: "Say “Does this bus go to the zoo?”" },
        { t: "I am going a bus.",            ok: false, fb: "Try “I’m going to the zoo.”" } ] },
    { say: "Yes, it does. A ticket is two coins.",
      card: { w: "ticket", pic: "🎫", ex: "One ticket, please." },
      choices: [
        { t: "One ticket, please.", ok: true,  fb: "Natural! +10" },
        { t: "Ticket me two.",      ok: false, fb: "Say “One ticket, please.”" },
        { t: "It’s free?",          ok: false, fb: "He said two coins :)" } ] },
    { say: "Here you go. Please hold on tight!",
      card: { w: "hold on", pic: "✊", ex: "Hold on tight!" },
      choices: [
        { t: "OK, thank you!",     ok: true,  fb: "+10" },
        { t: "I hold the driver.", ok: false, fb: "Hold the handle, not the driver! :)" },
        { t: "Tight is good.",     ok: false, fb: "Say “OK, thank you!”" } ] }
  ]
},
{
  name: "Aunt Lan – Fruit Seller", color: 0xd9480f, x: 120, z: 4.5,
  steps: [
    { say: "Fresh mangoes! Very sweet! Do you want some?",
      card: { w: "mango", pic: "🥭", ex: "These mangoes are very sweet." },
      choices: [
        { t: "How much are the mangoes?", ok: true,  fb: "Good! Always ask the price. +10" },
        { t: "How many is mango?",        ok: false, fb: "For price: “How MUCH are the mangoes?”" },
        { t: "I am sweet.",               ok: false, fb: "Haha. Ask the price!" } ] },
    { say: "Twenty coins for a kilo.",
      card: { w: "a bit expensive", pic: "🤏", ex: "That’s a bit expensive." },
      choices: [
        { t: "That’s a bit expensive. Fifteen?", ok: true,  fb: "Nice bargaining! +10" },
        { t: "Expensive you are.",               ok: false, fb: "Be polite: “That’s a bit expensive.”" },
        { t: "OK, fifty coins.",                 ok: false, fb: "That’s MORE money! Try fifteen :)" } ] },
    { say: "Hmm… OK, seventeen. Deal?",
      card: { w: "Deal!", pic: "🤝", ex: "OK, deal!" },
      choices: [
        { t: "Deal! Thank you.",  ok: true,  fb: "You did it! +10" },
        { t: "No deal never.",    ok: false, fb: "She was kind. Say “Deal!”" },
        { t: "Seventeen is me.",  ok: false, fb: "Say “Deal! Thank you.”" } ] }
  ]
},
{
  name: "Zoe – Zookeeper", color: 0x5c940d, x: 51.5, z: 70.4,   // 01/12 đợt 4: bỏ City Zoo cũ → đứng cạnh cổng City Zoo Park
  steps: [
    { say: "Welcome to the zoo! Which animal do you want to see?",
      card: { w: "elephant", pic: "🐘", ex: "I want to see the elephants." },
      choices: [
        { t: "I want to see the elephants.", ok: true,  fb: "Great choice! +10" },
        { t: "Elephant see want I.",         ok: false, fb: "Word order: “I want to see the elephants.”" },
        { t: "I am an animal.",              ok: false, fb: "Haha! Choose an animal to see." } ] },
    { say: "The elephants are next to the giraffes. Please don’t feed them!",
      card: { w: "next to", pic: "↔️", ex: "The elephants are next to the giraffes." },
      choices: [
        { t: "OK. What do they eat?",   ok: true,  fb: "Curious mind! +10" },
        { t: "I feed them my bread.",   ok: false, fb: "She said don’t feed them!" },
        { t: "Giraffe is next me.",     ok: false, fb: "Try “What do they eat?”" } ] },
    { say: "They eat grass, fruit and leaves. A lot every day!",
      card: { w: "leaves", pic: "🍃", ex: "Elephants eat leaves." },
      choices: [
        { t: "Wow! Thank you, Zoe!",   ok: true,  fb: "+10" },
        { t: "I eat leaves too.",      ok: false, fb: "Really? :) Say “Thank you!”" },
        { t: "Every day is a lot.",    ok: false, fb: "Try “Wow! Thank you!”" } ] }
  ]
},
{
  name: "Farmer Joe – Farmer", color: 0x8d5a2b, x: -51.5, z: 70.4,   // 01/12 đợt 4: bỏ Green Farm cũ → đứng cạnh cổng Green Garden
  steps: [
    { say: "Good morning! Can you help me water the vegetables?",
      card: { w: "water the plants", pic: "🪴", ex: "I water the plants every morning." },
      choices: [
        { t: "Of course! I’d love to help.", ok: true,  fb: "So kind! +10" },
        { t: "Water is me help.",            ok: false, fb: "Say “Of course! I can help.”" },
        { t: "No. Vegetables are bad.",      ok: false, fb: "Vegetables are good for you!" } ] },
    { say: "Thanks! These are carrots and those are tomatoes.",
      card: { w: "carrot", pic: "🥕", ex: "These are carrots." },
      choices: [
        { t: "When can we pick them?",  ok: true,  fb: "Good question! +10" },
        { t: "These are tomato carrot.", ok: false, fb: "Hmm. Ask “When can we pick them?”" },
        { t: "Pick when we?",            ok: false, fb: "Word order: “When can we pick them?”" } ] },
    { say: "Next month! I’ll give you some. Come back soon!",
      card: { w: "next month", pic: "🗓️", ex: "See you next month!" },
      choices: [
        { t: "Thanks, Joe! See you next month.", ok: true,  fb: "+10" },
        { t: "Month is next.",                   ok: false, fb: "Say “See you next month!”" },
        { t: "Give me now.",                     ok: false, fb: "Be patient :) Say thank you." } ] }
  ]
},
{
  name: "Coach Kai – Coach", color: 0xe03131, x: 7, z: -83.6,   // 02/12 đợt 5: đứng trước cửa Mega Stadium
  steps: [
    { say: "Hey! Before we play, we need to warm up. Are you ready?",
      card: { w: "warm up", pic: "🤸", ex: "Let’s warm up before we play." },
      choices: [
        { t: "Yes, I’m ready!",    ok: true,  fb: "Let’s go! +10" },
        { t: "I am warm already.", ok: false, fb: "Warm up = khởi động. Say “I’m ready!”" },
        { t: "Ready is me.",       ok: false, fb: "Say “I’m ready!”" } ] },
    { say: "Great! What sport do you like best?",
      card: { w: "football", pic: "⚽", ex: "I like football best." },
      choices: [
        { t: "I like football best.",  ok: true,  fb: "Me too! +10" },
        { t: "Sport is like me.",      ok: false, fb: "Say “I like football best.”" },
        { t: "I like sleeping best.",  ok: false, fb: "Haha. That’s not a sport!" } ] },
    { say: "Cool! Remember: teamwork makes the dream work!",
      card: { w: "teamwork", pic: "🤝", ex: "Teamwork makes the dream work!" },
      choices: [
        { t: "Let’s win together!",    ok: true,  fb: "Team spirit! +10" },
        { t: "I win alone.",           ok: false, fb: "Teamwork is better :)" },
        { t: "Dream is work.",         ok: false, fb: "Try “Let’s win together!”" } ] }
  ]
},
{
  name: "Eli – Engineer", color: 0xfab005, x: 75, z: -105,
  steps: [
    { say: "Hi! This power plant makes electricity for the whole city.",
      card: { w: "electricity", pic: "⚡", ex: "The power plant makes electricity." },
      choices: [
        { t: "Wow! How does it work?",   ok: true,  fb: "Great question! +10" },
        { t: "City is electricity.",     ok: false, fb: "Try “How does it work?”" },
        { t: "I make electricity too.",  ok: false, fb: "Really? :) Ask how it works." } ] },
    { say: "We use the sun and the wind. That’s clean energy!",
      card: { w: "solar panel", pic: "☀️", ex: "Solar panels use the sun." },
      choices: [
        { t: "Clean energy is good for the Earth.", ok: true,  fb: "Exactly! +10" },
        { t: "The wind is dirty.",                  ok: false, fb: "No, wind energy is clean!" },
        { t: "Sun use we.",                         ok: false, fb: "Word order: “We use the sun.”" } ] },
    { say: "Yes! Please turn off the lights when you leave a room.",
      card: { w: "turn off", pic: "💡", ex: "Turn off the lights, please." },
      choices: [
        { t: "OK, I will save energy!",  ok: true,  fb: "Planet hero! +10" },
        { t: "I turn on all lights.",    ok: false, fb: "Turn them OFF to save energy :)" },
        { t: "Off is lights.",           ok: false, fb: "Say “OK, I will turn them off.”" } ] }
  ]
},
{
  name: "Captain Sky – Pilot", color: 0x1c7ed6, x: 125, z: -111,
  steps: [
    { say: "Hello! The plane leaves in ten minutes. Do you have your boarding pass?",
      card: { w: "boarding pass", pic: "🎫", ex: "Here is my boarding pass." },
      choices: [
        { t: "Yes, here it is.",       ok: true,  fb: "Ready to fly! +10" },
        { t: "Boarding is me pass.",   ok: false, fb: "Say “Here it is.”" },
        { t: "I have a plane.",        ok: false, fb: "Show your boarding pass :)" } ] },
    { say: "Thank you. Window seat or aisle seat?",
      card: { w: "window seat", pic: "🪟", ex: "A window seat, please." },
      choices: [
        { t: "A window seat, please.", ok: true,  fb: "Enjoy the view! +10" },
        { t: "Seat me window.",        ok: false, fb: "Say “A window seat, please.”" },
        { t: "I sit on the wing.",     ok: false, fb: "Haha, no! Choose window or aisle." } ] },
    { say: "Great choice! Please fasten your seat belt.",
      card: { w: "fasten", pic: "🪢", ex: "Fasten your seat belt." },
      choices: [
        { t: "Done! Let’s fly!",       ok: true,  fb: "+10" },
        { t: "Belt is fast.",          ok: false, fb: "Fasten = thắt. Say “Done!”" },
        { t: "No belt for me.",        ok: false, fb: "Safety first! Fasten it :)" } ] }
  ]
}
/* ===== CAFE SUA DA: thêm nhân viên và khách trong quán (quán rộng 20 × 48 m, z âm = quầy pha chế phía sau)
   minLv = cấp tối thiểu để NPC này chịu nói chuyện (nội dung khó hơn) ===== */
,{
  name: "Liam – Waiter", color: 0x2b8a3e, place: "cafe", x: 0, z: 1,
  steps: [
    { say: "Good afternoon! Table for how many?",
      q: { w: "Table for how many?", pic: "🍽️", ex: "Good afternoon! Table for how many?" },
      card: { w: "A table for two, please.", pic: "👫", ex: "A table for two, please." },
      choices: [
        { t: "A table for two, please.", ok: true,  fb: "Perfect! +10" },
        { t: "Two table.",               ok: false, fb: "Say “A table for two, please.”" },
        { t: "I am two.",                ok: false, fb: "Haha, you are one person :)" } ] },
    { say: "Would you like to sit inside or by the window?",
      card: { w: "by the window", pic: "🪟", ex: "I’d like to sit by the window." },
      choices: [
        { t: "By the window, please.", ok: true,  fb: "Nice view! +10" },
        { t: "Window is sit.",         ok: false, fb: "Say “By the window, please.”" },
        { t: "Yes.",                   ok: false, fb: "He asked which one: inside or by the window?" } ] },
    { say: "Here is the menu. Take your time!",
      card: { w: "Take your time.", pic: "⏳", ex: "Take your time, there’s no hurry." },
      choices: [
        { t: "Thank you. I’ll call you when I’m ready.", ok: true,  fb: "Very natural! +10" },
        { t: "Time is take.",                            ok: false, fb: "Try “Thank you!”" },
        { t: "Give food fast.",                          ok: false, fb: "Be polite :)" } ] }
  ]
},
{
  name: "Chloe – Cashier", color: 0xe64980, place: "cafe", x: 5, z: -16.7,
  steps: [
    { say: "That’s 45,000 dong. Cash or card?",
      q: { w: "Cash or card?", pic: "💵", ex: "Would you like to pay by cash or card?" },
      card: { w: "pay by card", pic: "💳", ex: "Can I pay by card, please?" },
      choices: [
        { t: "Can I pay by card, please?", ok: true,  fb: "Polite! +10" },
        { t: "Card I pay.",                ok: false, fb: "Word order: “Can I pay by card?”" },
        { t: "No money.",                  ok: false, fb: "Hmm. Try “Can I pay by card?”" } ] },
    { say: "Of course. Would you like a receipt?",
      q: { w: "Would you like…?", pic: "🎁", ex: "Would you like a receipt?" },
      card: { w: "Yes, please.", pic: "👍", ex: "Yes, please. Thank you." },
      choices: [
        { t: "Yes, please.",          ok: true,  fb: "Short and polite! +10" },
        { t: "Yes, I like receipt.",  ok: false, fb: "Just say “Yes, please.”" },
        { t: "Receipt is me.",        ok: false, fb: "Try “Yes, please.”" } ] },
    { say: "Here you are. Have a nice day!",
      card: { w: "You too!", pic: "😊", ex: "Have a nice day! – Thanks, you too!" },
      choices: [
        { t: "Thanks! You too!", ok: true,  fb: "Lovely! +10" },
        { t: "Me too!",          ok: false, fb: "Say “You too!”" },
        { t: "Day is nice.",     ok: false, fb: "Try “Thanks! You too!”" } ] }
  ]
},
{
  name: "Grace – Customer", color: 0xfab005, place: "cafe", x: -7, z: 3.4,
  steps: [
    { say: "Excuse me, is this seat taken?",
      q: { w: "Is this seat taken?", pic: "💺", ex: "Excuse me, is this seat taken?" },
      card: { w: "Go ahead.", pic: "👉", ex: "No, it’s free. Go ahead!" },
      choices: [
        { t: "No, it’s free. Go ahead!", ok: true,  fb: "Friendly! +10" },
        { t: "Yes, I take seat.",        ok: false, fb: "If it’s free, say “No, it’s free. Go ahead!”" },
        { t: "Seat is no.",              ok: false, fb: "Try “No, it’s free.”" } ] },
    { say: "Thanks! What do you recommend here?",
      q: { w: "What do you recommend?", pic: "🤔", ex: "What do you recommend here?" },
      card: { w: "I recommend…", pic: "⭐", ex: "I recommend the iced milk coffee." },
      choices: [
        { t: "I recommend the iced milk coffee.", ok: true,  fb: "Great tip! +10" },
        { t: "Recommend coffee me.",              ok: false, fb: "Say “I recommend the…”" },
        { t: "I don’t know you.",                 ok: false, fb: "Be friendly :)" } ] },
    { say: "Great! By the way, I’m Grace. I’m from Canada.",
      card: { w: "I’m from Vietnam.", pic: "🇻🇳", ex: "Nice to meet you. I’m from Vietnam." },
      choices: [
        { t: "Nice to meet you, Grace. I’m from Vietnam.", ok: true,  fb: "Perfect introduction! +10" },
        { t: "I from Vietnam.",                            ok: false, fb: "Don’t forget “am”: I’m from Vietnam." },
        { t: "Canada is cold.",                            ok: false, fb: "Introduce yourself first :)" } ] }
  ]
},
{
  name: "Mr. Kha – Plant Seller", color: 0x5c940d, place: "cafe", x: 7.2, z: 13,
  steps: [
    { say: "Hello! Do you like plants? These are succulents.",
      card: { w: "They look…", pic: "🌵", ex: "They look so cute!" },
      choices: [
        { t: "Yes! They look so cute!", ok: true,  fb: "+10" },
        { t: "They looks cute.",        ok: false, fb: "“They look” – no s." },
        { t: "I eat plants.",           ok: false, fb: "Haha, please don’t!" } ] },
    { say: "How often do you water your plants?",
      q: { w: "How often…?", pic: "🔁", ex: "How often do you water your plants?" },
      card: { w: "once a week", pic: "📅", ex: "I water my plants once a week." },
      choices: [
        { t: "About once a week.", ok: true,  fb: "Good answer! +10" },
        { t: "Water is often.",    ok: false, fb: "Try “Once a week.”" },
        { t: "Yesterday.",         ok: false, fb: "He asked HOW OFTEN, not when." } ] },
    { say: "Good! This one is easy to care for. Only 30,000 dong.",
      card: { w: "I’ll take it.", pic: "🛍️", ex: "It’s lovely. I’ll take it!" },
      choices: [
        { t: "It’s lovely. I’ll take it!", ok: true,  fb: "Sold! +10" },
        { t: "I take it yesterday.",       ok: false, fb: "Say “I’ll take it.”" },
        { t: "Too lovely no.",             ok: false, fb: "Try “I’ll take it!”" } ] }
  ]
},
{
  name: "Uncle Tu – Cafe Owner", color: 0x6c4a2f, place: "cafe", x: 6.5, z: -8, minLv: 5,
  steps: [
    { say: "Welcome back, my friend! How long have you been learning English?",
      q: { w: "How long have you been…?", pic: "⏱️", ex: "How long have you been learning English?" },
      card: { w: "for six months", pic: "📆", ex: "I’ve been learning English for six months." },
      choices: [
        { t: "I’ve been learning it for six months.", ok: true,  fb: "Excellent grammar! +10" },
        { t: "I learning six months.",                ok: false, fb: "Say “I’ve been learning…”" },
        { t: "Since English.",                        ok: false, fb: "Try “For six months.”" } ] },
    { say: "Wonderful! Do you know why our coffee is so special?",
      card: { w: "I have no idea.", pic: "🤷", ex: "I have no idea. Can you tell me?" },
      choices: [
        { t: "I have no idea. Can you tell me?", ok: true,  fb: "Curious and polite! +10" },
        { t: "No idea have I.",                  ok: false, fb: "Say “I have no idea.”" },
        { t: "Coffee is coffee.",                ok: false, fb: "Be curious :)" } ] },
    { say: "We use a phin filter. The coffee drips slowly, drop by drop.",
      card: { w: "drop by drop", pic: "💧", ex: "The coffee drips slowly, drop by drop." },
      choices: [
        { t: "Wow, that’s why it tastes so rich!", ok: true,  fb: "Great reaction! +10" },
        { t: "Drop is slow me.",                   ok: false, fb: "Try “That’s why it tastes so rich!”" },
        { t: "I like tea.",                        ok: false, fb: "Stay on topic :)" } ] }
  ]
}
/* ===== POST OFFICE (sảnh lớn 24 × 48 m, quầy giao dịch 2 bên, quầy lưu niệm giữa sảnh) ===== */
,{
  name: "Ms. Laura – Counter Clerk", color: 0x2b8a3e, place: "post", x: 10.9, z: -10,
  steps: [
    { say: "Good morning! What’s inside the parcel?",
      q: { w: "What’s inside…?", pic: "📦", ex: "What’s inside the parcel?" },
      card: { w: "It’s a gift.", pic: "🎁", ex: "It’s a gift for my friend." },
      choices: [
        { t: "It’s a gift for my friend. Some books.", ok: true,  fb: "Clear answer! +10" },
        { t: "Inside is gift is.",                     ok: false, fb: "Say “It’s a gift.”" },
        { t: "I don’t tell you.",                      ok: false, fb: "She needs to know. Be polite :)" } ] },
    { say: "OK. Let me weigh it. It’s two kilos. Where are you sending it?",
      q: { w: "Where are you sending it?", pic: "📍", ex: "Where are you sending it?" },
      card: { w: "send it to…", pic: "✈️", ex: "I’m sending it to Da Nang." },
      choices: [
        { t: "I’m sending it to Da Nang.", ok: true,  fb: "+10" },
        { t: "Send Da Nang it.",           ok: false, fb: "Say “I’m sending it to Da Nang.”" },
        { t: "Two kilos.",                 ok: false, fb: "She asked WHERE, not how heavy." } ] },
    { say: "Express or standard? Express takes one day.",
      card: { w: "express", pic: "⚡", ex: "Express, please. It’s urgent." },
      choices: [
        { t: "Express, please. It’s urgent.", ok: true,  fb: "Great word: urgent! +10" },
        { t: "Fast fast.",                     ok: false, fb: "Say “Express, please.”" },
        { t: "One day is me.",                 ok: false, fb: "Try “Express, please.”" } ] }
  ]
},
{
  name: "Kevin – Tourist", color: 0x1c7ed6, place: "post", x: -1, z: 7,
  steps: [
    { say: "Hi! Sorry, where can I buy stamps?",
      q: { w: "Where can I buy…?", pic: "🛒", ex: "Where can I buy stamps?" },
      card: { w: "over there", pic: "👉", ex: "You can buy stamps over there." },
      choices: [
        { t: "At the counter over there.", ok: true,  fb: "Helpful! +10" },
        { t: "Stamp is there buy.",        ok: false, fb: "Say “At the counter over there.”" },
        { t: "I am a stamp.",              ok: false, fb: "Haha, no :)" } ] },
    { say: "Thanks! This building is beautiful. Is it very old?",
      q: { w: "Is it very old?", pic: "🏛️", ex: "Is this building very old?" },
      card: { w: "more than 100 years old", pic: "💯", ex: "It’s more than one hundred years old." },
      choices: [
        { t: "Yes, it’s more than 100 years old.", ok: true,  fb: "Correct! +10" },
        { t: "It old very.",                       ok: false, fb: "Say “It’s very old.”" },
        { t: "I am 100 years old.",                ok: false, fb: "You’re not that old :)" } ] },
    { say: "Amazing! I want to send postcards to my family in Australia.",
      card: { w: "That’s a great idea!", pic: "💡", ex: "Postcards? That’s a great idea!" },
      choices: [
        { t: "That’s a great idea! They’ll love it.", ok: true,  fb: "Friendly! +10" },
        { t: "Idea is great that.",                  ok: false, fb: "Say “That’s a great idea!”" },
        { t: "Australia is far.",                    ok: false, fb: "True, but be encouraging :)" } ] }
  ]
},
{
  name: "Mrs. Molly – Souvenir Seller", color: 0xc92a2a, place: "post", x: 2.8, z: -2,
  steps: [
    { say: "Hello dear! Postcards, magnets, keychains! What are you looking for?",
      q: { w: "What are you looking for?", pic: "🔍", ex: "What are you looking for?" },
      card: { w: "I’m looking for…", pic: "🏞️", ex: "I’m looking for postcards." },
      choices: [
        { t: "I’m looking for postcards.", ok: true,  fb: "+10" },
        { t: "Look postcard I.",           ok: false, fb: "Say “I’m looking for postcards.”" },
        { t: "I look you.",                ok: false, fb: "Try “I’m looking for…”" } ] },
    { say: "Here they are. How many would you like?",
      q: { w: "How many would you like?", pic: "🔢", ex: "How many would you like?" },
      card: { w: "five, please", pic: "5️⃣", ex: "Five postcards, please." },
      choices: [
        { t: "Five, please.",    ok: true,  fb: "Short and polite! +10" },
        { t: "Much five.",       ok: false, fb: "Say “Five, please.”" },
        { t: "How many is it?",  ok: false, fb: "She asked you. Give a number :)" } ] },
    { say: "That’s 50,000 dong. Do you want a bag?",
      card: { w: "No, thanks.", pic: "🙅", ex: "No, thanks. I have a bag." },
      choices: [
        { t: "No, thanks. I have a bag.", ok: true,  fb: "Good for the planet! +10" },
        { t: "No bag me.",                ok: false, fb: "Say “No, thanks.”" },
        { t: "Bag is good.",              ok: false, fb: "Try “Yes, please” or “No, thanks.”" } ] }
  ]
},
{
  name: "Uncle Bay – Letter Writer", color: 0x495057, place: "post", x: -6, z: -18.5, minLv: 5,
  steps: [
    { say: "Hello, young friend. Who would you like to write to?",
      q: { w: "Who would you like to…?", pic: "✍️", ex: "Who would you like to write to?" },
      card: { w: "I’d like to write to…", pic: "💌", ex: "I’d like to write to my pen pal." },
      choices: [
        { t: "I’d like to write to my pen pal in England.", ok: true,  fb: "Lovely! +10" },
        { t: "Write pen pal I.",                            ok: false, fb: "Say “I’d like to write to…”" },
        { t: "England is write.",                           ok: false, fb: "Try “I’d like to write to my pen pal.”" } ] },
    { say: "A good letter starts with “Dear…”. How do you end a letter?",
      card: { w: "Best wishes,", pic: "🌟", ex: "Best wishes, Lily." },
      choices: [
        { t: "Best wishes, and then my name.", ok: true,  fb: "Perfect ending! +10" },
        { t: "Goodbye forever.",               ok: false, fb: "Too sad! Try “Best wishes,”" },
        { t: "Dear end.",                      ok: false, fb: "“Dear” is for the beginning :)" } ] },
    { say: "Excellent. Remember: write clearly, and always say thank you.",
      card: { w: "I’ll keep that in mind.", pic: "🧠", ex: "Thank you. I’ll keep that in mind." },
      choices: [
        { t: "Thank you. I’ll keep that in mind.", ok: true,  fb: "Wise words! +10" },
        { t: "Mind is keep.",                      ok: false, fb: "Say “I’ll keep that in mind.”" },
        { t: "OK bye.",                            ok: false, fb: "Say thank you first :)" } ] }
  ]
}
/* ===== VERSE LIBRARY (phòng đọc bầu dục 28 × 40 m, quầy thủ thư ở tâm, bàn đọc tỏa nan quạt) ===== */
,{
  name: "Oliver – Student", color: 0x1c7ed6, place: "library", x: 8.7, z: 2.3,
  steps: [
    { say: "Hi! Are you looking for a seat?",
      q: { w: "Is this seat free?", pic: "🪑", ex: "Excuse me, is this seat free?" },
      card: { w: "Is this seat free?", pic: "🪑", ex: "Excuse me, is this seat free?" },
      choices: [
        { t: "Yes. Is this seat free?",  ok: true,  fb: "Polite question! +10" },
        { t: "Seat free me?",            ok: false, fb: "Say “Is this seat free?”" },
        { t: "Move, please.",            ok: false, fb: "Too rude. Ask “Is this seat free?”" } ] },
    { say: "Sure, sit down. I’m doing my homework. What are you reading?",
      q: { w: "What are you reading?", pic: "📖", ex: "What are you reading?" },
      card: { w: "I’m reading…", pic: "📖", ex: "I’m reading a book about space." },
      choices: [
        { t: "I’m reading a book about space.", ok: true,  fb: "Great! +10" },
        { t: "Read I space book.",              ok: false, fb: "Say “I’m reading a book about…”" },
        { t: "Homework is you.",                ok: false, fb: "He asked about YOUR book :)" } ] },
    { say: "Cool! Shh… we have to speak quietly here.",
      card: { w: "speak quietly", pic: "🤫", ex: "Please speak quietly in the library." },
      choices: [
        { t: "Oh, sorry. I’ll speak quietly.", ok: true,  fb: "Good manners! +10" },
        { t: "I speak loud!",                  ok: false, fb: "Not in a library :)" },
        { t: "Quiet is speak.",                ok: false, fb: "Say “I’ll speak quietly.”" } ] }
  ]
},
{
  name: "Mrs. Helen – Book Shelver", color: 0x9c36b5, place: "library", x: 9.2, z: -9.2,
  steps: [
    { say: "Hello! I’m putting books back on the shelves. Can I help you?",
      q: { w: "Can I help you?", pic: "🙋", ex: "Hello! Can I help you?" },
      card: { w: "Where can I find…?", pic: "🔎", ex: "Where can I find books about animals?" },
      choices: [
        { t: "Where can I find books about animals?", ok: true,  fb: "Clear question! +10" },
        { t: "Animal book where?",                    ok: false, fb: "Say “Where can I find books about…?”" },
        { t: "I am an animal.",                       ok: false, fb: "Haha! Ask for the books :)" } ] },
    { say: "They’re on the second shelf, next to the science books.",
      card: { w: "next to", pic: "↔️", ex: "The atlas is next to the dictionary." },
      choices: [
        { t: "Next to the science books. Got it!", ok: true,  fb: "You listened well! +10" },
        { t: "Science is animals.",                ok: false, fb: "Repeat: “next to the science books”" },
        { t: "On the floor?",                      ok: false, fb: "She said the second SHELF." } ] },
    { say: "When you finish, please don’t put the book back. Leave it on the cart.",
      card: { w: "leave it on…", pic: "🛒", ex: "Leave it on the cart, please." },
      choices: [
        { t: "OK, I’ll leave it on the cart.", ok: true,  fb: "Perfect! +10" },
        { t: "I put it back shelf.",           ok: false, fb: "She said leave it on the cart." },
        { t: "Cart is book.",                  ok: false, fb: "Say “I’ll leave it on the cart.”" } ] }
  ]
},
{
  name: "Mila – Little Reader", color: 0xf06595, place: "library", x: -8.7, z: 2.3,
  steps: [
    { say: "Hi! Do you like reading?",
      q: { w: "Do you like…?", pic: "❤️", ex: "Do you like reading?" },
      card: { w: "I love reading.", pic: "❤️", ex: "Yes! I love reading." },
      choices: [
        { t: "Yes! I love reading.", ok: true,  fb: "Me too! +10" },
        { t: "Reading is like.",     ok: false, fb: "Say “I love reading.”" },
        { t: "No books.",            ok: false, fb: "Try “Yes, I love reading.”" } ] },
    { say: "What’s your favourite book?",
      q: { w: "What’s your favourite…?", pic: "⭐", ex: "What’s your favourite book?" },
      card: { w: "My favourite book is…", pic: "⭐", ex: "My favourite book is Harry Potter." },
      choices: [
        { t: "My favourite book is a comic about a robot.", ok: true,  fb: "Sounds fun! +10" },
        { t: "Favourite me book.",                          ok: false, fb: "Say “My favourite book is…”" },
        { t: "Yes, favourite.",                             ok: false, fb: "She asked WHAT. Name a book :)" } ] },
    { say: "Can you read this word for me? I don’t know it.",
      card: { w: "Let me see.", pic: "👀", ex: "Let me see. It says “dinosaur”." },
      choices: [
        { t: "Let me see. It says “dinosaur”.", ok: true,  fb: "Kind helper! +10" },
        { t: "No time.",                        ok: false, fb: "Be kind :) Say “Let me see.”" },
        { t: "See me word.",                    ok: false, fb: "Say “Let me see.”" } ] }
  ]
},
{
  name: "Grandpa Vinh – Old Reader", color: 0x495057, place: "library", x: -8.5, z: -8.5, minLv: 5,
  steps: [
    { say: "Ah, a young reader! I come here every morning to read the newspaper.",
      q: { w: "How often do you…?", pic: "🔁", ex: "How often do you come here?" },
      card: { w: "every morning", pic: "🌅", ex: "I read every morning." },
      choices: [
        { t: "Every morning? That’s a good habit.", ok: true,  fb: "Nice reply! +10" },
        { t: "Morning is every.",                   ok: false, fb: "Say “That’s a good habit.”" },
        { t: "I hate newspapers.",                  ok: false, fb: "Be polite :)" } ] },
    { say: "When I was young, this library had no computers. We used paper cards to find books.",
      card: { w: "When I was young…", pic: "👴", ex: "When I was young, there were no phones." },
      choices: [
        { t: "Really? How did you find books?", ok: true,  fb: "Curious question! +10" },
        { t: "You young was.",                  ok: false, fb: "Ask “How did you find books?”" },
        { t: "Computers are paper.",            ok: false, fb: "Listen again :)" } ] },
    { say: "We looked at the cards in big drawers. It was slow, but fun! Now, tell me: why do you read?",
      q: { w: "Why do you…?", pic: "❓", ex: "Why do you read?" },
      card: { w: "because…", pic: "💭", ex: "I read because it’s fun." },
      choices: [
        { t: "I read because I want to learn new things.", ok: true,  fb: "Wonderful reason! +10" },
        { t: "Because read.",                              ok: false, fb: "Say “I read because…”" },
        { t: "Slow and fun.",                              ok: false, fb: "He asked WHY you read." } ] }
  ]
}
/* ===== VERSE BANK (sảnh lớn 28 × 44 m: cột đá granite, giếng trời kính cam, quầy giao dịch chữ U, phòng két) ===== */
,{
  name: "Mr. Frank – Security Guard", color: 0x343a40, place: "bank", x: 3.5, z: 15,
  steps: [
    { say: "Good morning! Welcome to Verse Bank. What do you need today?",
      q: { w: "What do you need?", pic: "🙋", ex: "What do you need today?" },
      card: { w: "I need to…", pic: "🏦", ex: "I need to open an account." },
      choices: [
        { t: "I need to open an account.", ok: true,  fb: "Clear! +10" },
        { t: "Need bank I.",               ok: false, fb: "Say “I need to…”" },
        { t: "You are a guard.",           ok: false, fb: "True :) But tell him what you need." } ] },
    { say: "OK. Please take a number from the machine and wait for your turn.",
      card: { w: "wait for your turn", pic: "⏳", ex: "Please wait for your turn." },
      choices: [
        { t: "OK. I’ll take a number and wait.", ok: true,  fb: "Good listener! +10" },
        { t: "I go first!",                      ok: false, fb: "Wait for your turn :)" },
        { t: "Number is wait.",                  ok: false, fb: "Say “I’ll take a number and wait.”" } ] },
    { say: "Your number will appear on the screen. Have a nice day!",
      card: { w: "Have a nice day!", pic: "☀️", ex: "Thank you. Have a nice day!" },
      choices: [
        { t: "Thank you. You too!", ok: true,  fb: "Friendly! +10" },
        { t: "Day nice.",           ok: false, fb: "Say “You too!”" },
        { t: "Screen.",             ok: false, fb: "Say thank you :)" } ] }
  ]
},
{
  name: "Ms. Julia – Currency Exchange", color: 0x1b5e3b, place: "bank", x: 7.2, z: -5,
  steps: [
    { say: "Hello! This is the currency exchange counter. How can I help?",
      card: { w: "change money", pic: "💱", ex: "I’d like to change some money." },
      choices: [
        { t: "I’d like to change dollars into dong.", ok: true,  fb: "Perfect! +10" },
        { t: "Dollar dong change.",                   ok: false, fb: "Say “I’d like to change dollars into dong.”" },
        { t: "I want a dollar shop.",                 ok: false, fb: "Try “I’d like to change…”" } ] },
    { say: "Of course. How many dollars do you have?",
      q: { w: "How many…do you have?", pic: "🔢", ex: "How many dollars do you have?" },
      card: { w: "one hundred dollars", pic: "💵", ex: "I have one hundred dollars." },
      choices: [
        { t: "I have one hundred dollars.", ok: true,  fb: "+10" },
        { t: "Many dollars.",               ok: false, fb: "Give a number: “I have…”" },
        { t: "Yes, I have.",                ok: false, fb: "She asked HOW MANY." } ] },
    { say: "Today’s exchange rate is on the board. Please count your money before you leave.",
      card: { w: "count your money", pic: "🧮", ex: "Count your money before you leave." },
      choices: [
        { t: "OK, I’ll count it now. Thank you.", ok: true,  fb: "Smart! +10" },
        { t: "Money count no.",                   ok: false, fb: "Say “I’ll count it now.”" },
        { t: "Board is money.",                   ok: false, fb: "Try “Thank you.”" } ] }
  ]
},
{
  name: "Grandma Sau – Customer", color: 0x862e9c, place: "bank", x: 10.8, z: 13.5,
  steps: [
    { say: "Oh dear, this machine is new. Can you help me, please?",
      q: { w: "Can you help me?", pic: "🆘", ex: "Excuse me, can you help me, please?" },
      card: { w: "Sure, I can help.", pic: "🤝", ex: "Sure, I can help you." },
      choices: [
        { t: "Sure, I can help you.", ok: true,  fb: "So kind! +10" },
        { t: "Help is machine.",      ok: false, fb: "Say “Sure, I can help.”" },
        { t: "No.",                   ok: false, fb: "Be kind to Grandma :)" } ] },
    { say: "Thank you! What do I do first?",
      card: { w: "insert your card", pic: "💳", ex: "First, insert your card." },
      choices: [
        { t: "First, insert your card here.", ok: true,  fb: "Clear instruction! +10" },
        { t: "Card the in.",                  ok: false, fb: "Say “First, insert your card.”" },
        { t: "Give me your card.",            ok: false, fb: "Never take someone’s card! Say “Insert your card.”" } ] },
    { say: "Now it asks for my PIN. Should I tell you?",
      card: { w: "Keep it secret.", pic: "🤐", ex: "Don’t tell anyone your PIN. Keep it secret." },
      choices: [
        { t: "No! Don’t tell anyone. Keep it secret.", ok: true,  fb: "Safe and smart! +10" },
        { t: "Yes, tell me.",                          ok: false, fb: "Never ask for a PIN!" },
        { t: "PIN is 1234.",                           ok: false, fb: "Keep it secret :)" } ] }
  ]
},
{
  name: "Mr. Quang – Bank Manager", color: 0x0b3d2a, place: "bank", x: -4, z: -17, minLv: 5,
  steps: [
    { say: "Welcome! I’m the manager. Behind me is our vault. Do you know what a vault is?",
      q: { w: "Do you know what…is?", pic: "❓", ex: "Do you know what a vault is?" },
      card: { w: "vault", pic: "🏦", ex: "The bank keeps gold in the vault." },
      choices: [
        { t: "It’s a strong room for money and gold.", ok: true,  fb: "Excellent! +10" },
        { t: "Vault is eat.",                          ok: false, fb: "A vault is a strong room for money." },
        { t: "I don’t care.",                          ok: false, fb: "Be curious :)" } ] },
    { say: "Right! Now, a question for you: if you get 100,000 dong, what will you do?",
      card: { w: "I’ll save half.", pic: "🐷", ex: "I’ll save half and spend half." },
      choices: [
        { t: "I’ll save half and spend half.", ok: true,  fb: "Smart plan! +10" },
        { t: "Spend all now!",                 ok: false, fb: "Hmm. Try saving some :)" },
        { t: "Half is money.",                 ok: false, fb: "Say “I’ll save half.”" } ] },
    { say: "Very wise. Saving a little every week makes a big difference.",
      card: { w: "make a big difference", pic: "📈", ex: "Small steps make a big difference." },
      choices: [
        { t: "I’ll start saving this week.", ok: true,  fb: "Great goal! +10" },
        { t: "Difference big make.",         ok: false, fb: "Say “I’ll start saving.”" },
        { t: "Week is save.",                ok: false, fb: "Try “I’ll start saving this week.”" } ] }
  ]
}
/* ===== CITY MUSEUM (60 × 72 m: sảnh chính + 4 khu – khủng long, điêu khắc & cổ vật, tranh nổi tiếng, khoa học & vũ trụ) ===== */
,{
  name: "Dr. Rex – Paleontologist", color: 0x8d5a2b, place: "museum", x: -11.5, z: 13,
  steps: [
    { say: "Hello, explorer! I study dinosaur fossils. Do you know what a fossil is?",
      q: { w: "Do you know what…is?", pic: "❓", ex: "Do you know what a fossil is?" },
      card: { w: "fossil", pic: "🪨", ex: "A fossil is a very old bone in a rock." },
      choices: [
        { t: "Is it a very old bone in a rock?", ok: true, fb: "Great guess! +10" },
        { t: "Fossil is eat.", ok: false, fb: "Not food :) Ask “Is it an old bone?”" },
        { t: "I don’t know fossil.", ok: false, fb: "Try a guess: “Is it a very old bone?”" } ] },
    { say: "Exactly! This T. rex lived about sixty-six million years ago.",
      card: { w: "million years ago", pic: "⏳", ex: "Dinosaurs lived millions of years ago." },
      choices: [
        { t: "Wow, sixty-six million years ago!", ok: true, fb: "You listened well! +10" },
        { t: "It is sixty years.", ok: false, fb: "Listen again: sixty-six MILLION." },
        { t: "It lived yesterday.", ok: false, fb: "Haha, no :)" } ] },
    { say: "We dig very slowly with small brushes. Why do you think we are so careful?",
      q: { w: "Why do you think…?", pic: "🤔", ex: "Why do you think we are careful?" },
      card: { w: "so we don’t break…", pic: "🦴", ex: "We are careful so we don’t break the bones." },
      choices: [
        { t: "So you don’t break the bones.", ok: true, fb: "Smart answer! +10" },
        { t: "Because brush.", ok: false, fb: "Say “So we don’t break the bones.”" },
        { t: "Dig fast is good.", ok: false, fb: "Fossils break easily :)" } ] }
  ]
},
{
  name: "Max – Kid Explorer", color: 0x1c7ed6, place: "museum", x: -24, z: 19,
  steps: [
    { say: "Look at that long neck! How tall do you think it is?",
      q: { w: "How tall…?", pic: "📏", ex: "How tall is it?" },
      card: { w: "It’s about … metres tall.", pic: "📏", ex: "It’s about twelve metres tall." },
      choices: [
        { t: "I think it’s about twelve metres tall.", ok: true, fb: "Good guess! +10" },
        { t: "Tall is it.", ok: false, fb: "Say “It’s about … metres tall.”" },
        { t: "It is a neck.", ok: false, fb: "He asked HOW TALL." } ] },
    { say: "Twelve metres! Taller than my house! What did it eat?",
      card: { w: "leaves", pic: "🌿", ex: "It ate leaves from tall trees." },
      choices: [
        { t: "It ate leaves from tall trees.", ok: true, fb: "Correct! +10" },
        { t: "It eat people.", ok: false, fb: "Long-necked dinosaurs ate plants :)" },
        { t: "Eat leaf it.", ok: false, fb: "Say “It ate leaves.”" } ] },
    { say: "Cool! Which dinosaur is your favourite?",
      q: { w: "Which…is your favourite?", pic: "⭐", ex: "Which dinosaur is your favourite?" },
      card: { w: "My favourite is…", pic: "🦖", ex: "My favourite is the T. rex." },
      choices: [
        { t: "My favourite is the T. rex.", ok: true, fb: "Roar! +10" },
        { t: "Favourite is me.", ok: false, fb: "Say “My favourite is…”" },
        { t: "Yes, dinosaur.", ok: false, fb: "He asked WHICH one." } ] }
  ]
},
{
  name: "Ms. Ivy – Museum Guide", color: 0x2b8a3e, place: "museum", x: -8.5, z: 22.5,
  steps: [
    { say: "Welcome to the Dinosaur Hall! Is this your first visit?",
      q: { w: "Is this your first…?", pic: "1️⃣", ex: "Is this your first visit?" },
      card: { w: "first visit", pic: "🎉", ex: "This is my first visit." },
      choices: [
        { t: "Yes, it’s my first visit.", ok: true, fb: "Welcome! +10" },
        { t: "First me.", ok: false, fb: "Say “It’s my first visit.”" },
        { t: "Visit is first.", ok: false, fb: "Try “Yes, it’s my first visit.”" } ] },
    { say: "Lovely! You can take photos, but please don’t climb on the stairs.",
      card: { w: "climb", pic: "🧗", ex: "Please don’t climb on the stairs." },
      choices: [
        { t: "OK, I won’t climb on the stairs.", ok: true, fb: "Thank you! +10" },
        { t: "I climb now!", ok: false, fb: "Please follow the rules :)" },
        { t: "Stairs climb no.", ok: false, fb: "Say “I won’t climb.”" } ] },
    { say: "The flying reptile above you is a pterosaur. It is not a dinosaur!",
      card: { w: "above you", pic: "⬆️", ex: "Look! There is a pterosaur above you." },
      choices: [
        { t: "Really? I thought it was a dinosaur!", ok: true, fb: "Great reaction! +10" },
        { t: "Above is you.", ok: false, fb: "Say “Really? I thought…”" },
        { t: "It is a bird.", ok: false, fb: "Not a bird either :)" } ] }
  ]
},
{
  name: "Dr. Alan – Fossil Scientist", color: 0x5f3dc4, place: "museum", x: -26.5, z: 15.5, minLv: 5,
  steps: [
    { say: "Do you know why the dinosaurs disappeared?",
      q: { w: "Do you know why…?", pic: "❓", ex: "Do you know why the dinosaurs disappeared?" },
      card: { w: "disappear", pic: "💨", ex: "The dinosaurs disappeared long ago." },
      choices: [
        { t: "Was it a big rock from space?", ok: true, fb: "Good thinking! +10" },
        { t: "Dinosaurs go home.", ok: false, fb: "Hmm. Think about space :)" },
        { t: "Why is disappear.", ok: false, fb: "Try “Was it a rock from space?”" } ] },
    { say: "Many scientists think a huge meteorite hit the Earth. The sky became dark and cold.",
      card: { w: "hit the Earth", pic: "☄️", ex: "A huge meteorite hit the Earth." },
      choices: [
        { t: "So the plants died, and then the dinosaurs died?", ok: true, fb: "Excellent thinking! +10" },
        { t: "Earth hit me.", ok: false, fb: "Say “A meteorite hit the Earth.”" },
        { t: "The sky was hot.", ok: false, fb: "She said dark and COLD." } ] },
    { say: "Yes! But some dinosaurs became birds. Do you believe that?",
      q: { w: "Do you believe…?", pic: "🐦", ex: "Do you believe that birds are dinosaurs?" },
      card: { w: "I can’t believe it!", pic: "😲", ex: "Birds are dinosaurs? I can’t believe it!" },
      choices: [
        { t: "Wow, I can’t believe it! Birds are dinosaurs!", ok: true, fb: "Amazing fact! +10" },
        { t: "Believe is bird.", ok: false, fb: "Say “I can’t believe it!”" },
        { t: "No birds.", ok: false, fb: "Birds really are dinosaurs :)" } ] }
  ]
},
{
  name: "Marco – Sculptor", color: 0xadb5bd, place: "museum", x: -19, z: -26.5,
  steps: [
    { say: "Ciao! I make statues. What do you think this horse statue is made of?",
      q: { w: "What is it made of?", pic: "🪨", ex: "What is it made of?" },
      card: { w: "It’s made of…", pic: "🤍", ex: "It’s made of marble." },
      choices: [
        { t: "I think it’s made of marble.", ok: true, fb: "Correct! +10" },
        { t: "Made horse marble.", ok: false, fb: "Say “It’s made of marble.”" },
        { t: "It is a real horse.", ok: false, fb: "Haha, it’s stone :)" } ] },
    { say: "Right! Marble is hard. It takes me one year to make one statue.",
      card: { w: "It takes…", pic: "📅", ex: "It takes one year to make a statue." },
      choices: [
        { t: "One year? That’s a long time!", ok: true, fb: "Nice reaction! +10" },
        { t: "Year one take.", ok: false, fb: "Say “That’s a long time!”" },
        { t: "It takes one day.", ok: false, fb: "He said one YEAR." } ] },
    { say: "Would you like to try making a small statue from clay?",
      q: { w: "Would you like to try…?", pic: "🙋", ex: "Would you like to try?" },
      card: { w: "I’d love to!", pic: "😍", ex: "I’d love to try!" },
      choices: [
        { t: "Yes, I’d love to!", ok: true, fb: "Great! +10" },
        { t: "Try clay me.", ok: false, fb: "Say “I’d love to!”" },
        { t: "Clay is dirty, no.", ok: false, fb: "Be brave and try :)" } ] }
  ]
},
{
  name: "Bella – Art Student", color: 0xe64980, place: "museum", x: -16, z: -15,
  steps: [
    { say: "Hi! I’m drawing the statues for my art class.",
      q: { w: "What are you drawing?", pic: "✏️", ex: "What are you drawing?" },
      card: { w: "What are you drawing?", pic: "✏️", ex: "What are you drawing?" },
      choices: [
        { t: "Cool! What are you drawing now?", ok: true, fb: "Good question! +10" },
        { t: "Draw you what?", ok: false, fb: "Say “What are you drawing?”" },
        { t: "I don’t like art.", ok: false, fb: "Be kind :)" } ] },
    { say: "The man with his arm up. It’s difficult to draw hands!",
      card: { w: "difficult", pic: "😓", ex: "Drawing hands is difficult." },
      choices: [
        { t: "Yes, hands are difficult. Your drawing looks great!", ok: true, fb: "So kind! +10" },
        { t: "Hands easy.", ok: false, fb: "She thinks it’s difficult :)" },
        { t: "Difficult is hand.", ok: false, fb: "Say “Hands are difficult.”" } ] },
    { say: "Thanks! Do you like drawing too?",
      q: { w: "Do you like…?", pic: "❤️", ex: "Do you like drawing?" },
      card: { w: "I’m not very good at…", pic: "🙈", ex: "I’m not very good at drawing." },
      choices: [
        { t: "I like it, but I’m not very good at it.", ok: true, fb: "Honest answer! +10" },
        { t: "Good at drawing not.", ok: false, fb: "Say “I’m not very good at it.”" },
        { t: "Drawing is you.", ok: false, fb: "Answer about YOU :)" } ] }
  ]
},
{
  name: "Uncle Peter – Security Guard", color: 0x343a40, place: "museum", x: -8.5, z: -14,
  steps: [
    { say: "Hello! Please don’t touch the statues. They are very old.",
      card: { w: "Don’t touch.", pic: "🚫", ex: "Please don’t touch the statues." },
      choices: [
        { t: "Sorry! I won’t touch them.", ok: true, fb: "Polite! +10" },
        { t: "I touch a little.", ok: false, fb: "No touching, please :)" },
        { t: "Touch is no.", ok: false, fb: "Say “I won’t touch them.”" } ] },
    { say: "Thank you. Can I help you find something?",
      q: { w: "Can I help you find…?", pic: "🔎", ex: "Can I help you find something?" },
      card: { w: "Where is…?", pic: "📍", ex: "Where is the bronze drum?" },
      choices: [
        { t: "Yes. Where is the bronze drum?", ok: true, fb: "Clear question! +10" },
        { t: "Drum where?", ok: false, fb: "Say “Where is the bronze drum?”" },
        { t: "I find me.", ok: false, fb: "Ask “Where is…?”" } ] },
    { say: "It’s at the end of the room, near the door to the Dinosaur Hall.",
      card: { w: "at the end of", pic: "➡️", ex: "It’s at the end of the room." },
      choices: [
        { t: "At the end of the room. Thank you!", ok: true, fb: "You listened well! +10" },
        { t: "End is room.", ok: false, fb: "Say “At the end of the room.”" },
        { t: "In the dinosaur?", ok: false, fb: "Near the door, not in it :)" } ] }
  ]
},
{
  name: "Dr. Phuong – Archaeologist", color: 0x8c6a3a, place: "museum", x: -14.5, z: -4, minLv: 5,
  steps: [
    { say: "This is a Dong Son bronze drum from Vietnam. Do you know how old it is?",
      q: { w: "How old is it?", pic: "⏳", ex: "How old is this drum?" },
      card: { w: "more than 2,000 years old", pic: "🥁", ex: "It’s more than two thousand years old." },
      choices: [
        { t: "Is it more than two thousand years old?", ok: true, fb: "Correct! +10" },
        { t: "Old is drum.", ok: false, fb: "Ask “How old is it?”" },
        { t: "It is new.", ok: false, fb: "It’s very old :)" } ] },
    { say: "Yes! Look at the top. There is a star in the middle and birds around it.",
      card: { w: "in the middle", pic: "🎯", ex: "There is a star in the middle." },
      choices: [
        { t: "I can see the star in the middle and the birds!", ok: true, fb: "Great eyes! +10" },
        { t: "Middle is star bird.", ok: false, fb: "Say “There is a star in the middle.”" },
        { t: "I see a car.", ok: false, fb: "Look again :)" } ] },
    { say: "People played these drums at festivals. Why do you think they are important?",
      q: { w: "Why are they important?", pic: "❓", ex: "Why are bronze drums important?" },
      card: { w: "They show our history.", pic: "📜", ex: "Bronze drums show our history." },
      choices: [
        { t: "Because they show our history and culture.", ok: true, fb: "Wonderful! +10" },
        { t: "Important is drum.", ok: false, fb: "Say “They show our history.”" },
        { t: "Because they are loud.", ok: false, fb: "True :) But think about history." } ] }
  ]
},
{
  name: "Mrs. Rose – Art Guide", color: 0xc2255c, place: "museum", x: 21.5, z: -30,
  steps: [
    { say: "This is the Mona Lisa. Do you know who painted it?",
      q: { w: "Who painted it?", pic: "🎨", ex: "Who painted the Mona Lisa?" },
      card: { w: "painted by…", pic: "🖌️", ex: "It was painted by Leonardo da Vinci." },
      choices: [
        { t: "Leonardo da Vinci painted it.", ok: true, fb: "Correct! +10" },
        { t: "Mona Lisa painted me.", ok: false, fb: "Haha! It was Leonardo da Vinci." },
        { t: "Who is painted?", ok: false, fb: "Say “Leonardo da Vinci painted it.”" } ] },
    { say: "Well done! Many people say her smile is a mystery. What do you think?",
      q: { w: "What do you think?", pic: "💭", ex: "What do you think about her smile?" },
      card: { w: "I think she looks…", pic: "🙂", ex: "I think she looks happy." },
      choices: [
        { t: "I think she looks happy, but a little sad too.", ok: true, fb: "Great opinion! +10" },
        { t: "Smile is think.", ok: false, fb: "Say “I think she looks…”" },
        { t: "No smile.", ok: false, fb: "Look again – she is smiling :)" } ] },
    { say: "Interesting! Please stay behind the rope, and no flash photos.",
      card: { w: "behind the rope", pic: "🟥", ex: "Please stay behind the rope." },
      choices: [
        { t: "OK, I’ll stay behind the rope.", ok: true, fb: "Thank you! +10" },
        { t: "I go over rope.", ok: false, fb: "Please stay behind it :)" },
        { t: "Rope behind no flash yes.", ok: false, fb: "Say “I’ll stay behind the rope.”" } ] }
  ]
},
{
  name: "Noah – Young Painter", color: 0xf08c00, place: "museum", x: 13, z: -7.5,
  steps: [
    { say: "Hi! I’m copying a painting to practise. Can you guess which one?",
      q: { w: "Can you guess…?", pic: "🤔", ex: "Can you guess which one?" },
      card: { w: "Is it…?", pic: "❓", ex: "Is it the rice field painting?" },
      choices: [
        { t: "Is it the rice field painting?", ok: true, fb: "Yes! +10" },
        { t: "Guess painting it.", ok: false, fb: "Ask “Is it the…?”" },
        { t: "I can’t see.", ok: false, fb: "Have a guess :)" } ] },
    { say: "Yes! I need more green. Which two colours make green?",
      q: { w: "Which colours make…?", pic: "🎨", ex: "Which colours make green?" },
      card: { w: "Blue and yellow make green.", pic: "💙💛", ex: "Blue and yellow make green." },
      choices: [
        { t: "Blue and yellow make green.", ok: true, fb: "Correct! +10" },
        { t: "Red and white.", ok: false, fb: "That makes pink :)" },
        { t: "Green is colour.", ok: false, fb: "Say “Blue and yellow make green.”" } ] },
    { say: "Thanks! One day I want to have my painting in this museum.",
      card: { w: "One day…", pic: "🌟", ex: "One day I want to be a painter." },
      choices: [
        { t: "I’m sure you will. Keep practising!", ok: true, fb: "Encouraging! +10" },
        { t: "One day museum.", ok: false, fb: "Say “Keep practising!”" },
        { t: "Your painting is bad.", ok: false, fb: "Be kind :)" } ] }
  ]
},
{
  name: "Sophie – Tourist", color: 0x15aabf, place: "museum", x: 24, z: -15,
  steps: [
    { say: "Bonjour! I’m from France. Excuse me, can you take a photo of me?",
      q: { w: "Can you take a photo…?", pic: "📷", ex: "Can you take a photo of me?" },
      card: { w: "Sure. Say cheese!", pic: "📸", ex: "Sure. Say cheese!" },
      choices: [
        { t: "Sure. Say cheese!", ok: true, fb: "Fun! +10" },
        { t: "Photo take you.", ok: false, fb: "Say “Sure. Say cheese!”" },
        { t: "No photo.", ok: false, fb: "Be helpful :)" } ] },
    { say: "Merci! Where are you from?",
      q: { w: "Where are you from?", pic: "🌏", ex: "Where are you from?" },
      card: { w: "I’m from Vietnam.", pic: "🇻🇳", ex: "I’m from Vietnam." },
      choices: [
        { t: "I’m from Vietnam.", ok: true, fb: "+10" },
        { t: "From I Vietnam.", ok: false, fb: "Say “I’m from Vietnam.”" },
        { t: "I’m from France too.", ok: false, fb: "Tell her where YOU are from." } ] },
    { say: "Vietnam! I want to visit Ha Long Bay. Is it beautiful?",
      q: { w: "Is it beautiful?", pic: "🏞️", ex: "Is Ha Long Bay beautiful?" },
      card: { w: "You should visit…", pic: "✈️", ex: "You should visit Ha Long Bay." },
      choices: [
        { t: "Yes, it’s beautiful. You should visit it!", ok: true, fb: "Great advice! +10" },
        { t: "Beautiful is bay.", ok: false, fb: "Say “You should visit it!”" },
        { t: "No, don’t go.", ok: false, fb: "It IS beautiful :)" } ] }
  ]
},
{
  name: "Mr. Henry – Art Critic", color: 0x495057, place: "museum", x: 25.5, z: -27.5, minLv: 5,
  steps: [
    { say: "Ah, The Starry Night. Some people love it, some don’t. What’s your opinion?",
      q: { w: "What’s your opinion?", pic: "💬", ex: "What’s your opinion?" },
      card: { w: "In my opinion…", pic: "💬", ex: "In my opinion, it’s beautiful." },
      choices: [
        { t: "In my opinion, it’s beautiful and full of energy.", ok: true, fb: "A real critic! +10" },
        { t: "Opinion is starry.", ok: false, fb: "Say “In my opinion…”" },
        { t: "I don’t know.", ok: false, fb: "Try: “In my opinion, it’s…”" } ] },
    { say: "Interesting. Van Gogh sold only one or two paintings in his life. Is that surprising?",
      q: { w: "Is that surprising?", pic: "😲", ex: "Is that surprising?" },
      card: { w: "surprising", pic: "😲", ex: "That’s really surprising!" },
      choices: [
        { t: "Yes! That’s really surprising, because now he is famous.", ok: true, fb: "Excellent reason! +10" },
        { t: "Surprise me Van Gogh.", ok: false, fb: "Say “That’s really surprising!”" },
        { t: "He sold a million.", ok: false, fb: "Listen again: only one or two." } ] },
    { say: "Indeed. Which painting in this room would you put in your bedroom?",
      q: { w: "Which…would you…?", pic: "🛏️", ex: "Which painting would you put in your bedroom?" },
      card: { w: "I’d choose…because…", pic: "👉", ex: "I’d choose The Great Wave because I love the sea." },
      choices: [
        { t: "I’d choose The Great Wave because I love the sea.", ok: true, fb: "Wonderful choice! +10" },
        { t: "Bedroom wave.", ok: false, fb: "Say “I’d choose… because…”" },
        { t: "I sleep.", ok: false, fb: "Choose a painting :)" } ] }
  ]
},
{
  name: "Captain Orion – Astronaut", color: 0xf1f3f5, place: "museum", x: 14.5, z: 11,
  steps: [
    { say: "Hello, future astronaut! Which planet is the biggest?",
      q: { w: "Which…is the biggest?", pic: "🪐", ex: "Which planet is the biggest?" },
      card: { w: "the biggest", pic: "🪐", ex: "Jupiter is the biggest planet." },
      choices: [
        { t: "Jupiter is the biggest.", ok: true, fb: "Correct! +10" },
        { t: "Biggest is me.", ok: false, fb: "Haha! Say “Jupiter is the biggest.”" },
        { t: "The Moon.", ok: false, fb: "The Moon is not a planet :)" } ] },
    { say: "Right! In space there is no gravity, so we float. What do you think we eat?",
      card: { w: "float", pic: "🎈", ex: "In space, astronauts float." },
      choices: [
        { t: "Do you eat special food in bags?", ok: true, fb: "Great question! +10" },
        { t: "Float eat.", ok: false, fb: "Ask “Do you eat special food?”" },
        { t: "Pizza from the shop.", ok: false, fb: "No shops in space :)" } ] },
    { say: "Yes, food in bags! Would you like to be an astronaut one day?",
      q: { w: "Would you like to be…?", pic: "👨‍🚀", ex: "Would you like to be an astronaut?" },
      card: { w: "I’d like to be…", pic: "👩‍🚀", ex: "I’d like to be an astronaut." },
      choices: [
        { t: "Yes! I’d like to be an astronaut.", ok: true, fb: "Ready for launch! +10" },
        { t: "Astronaut me be.", ok: false, fb: "Say “I’d like to be an astronaut.”" },
        { t: "No, space is food.", ok: false, fb: "Hmm, try again :)" } ] }
  ]
},
{
  name: "Ms. Stella – Science Teacher", color: 0x7048e8, place: "museum", x: 25.5, z: 25.5,
  steps: [
    { say: "Welcome to the lab corner! What happens if you put a magnet near a nail?",
      q: { w: "What happens if…?", pic: "❓", ex: "What happens if you heat ice?" },
      card: { w: "It sticks.", pic: "🧲", ex: "The nail sticks to the magnet." },
      choices: [
        { t: "The nail sticks to the magnet.", ok: true, fb: "Correct! +10" },
        { t: "Magnet nail is.", ok: false, fb: "Say “The nail sticks to the magnet.”" },
        { t: "The nail flies away.", ok: false, fb: "Look again :)" } ] },
    { say: "Good! Now, look in the microscope. What can you see?",
      q: { w: "What can you see?", pic: "👀", ex: "What can you see?" },
      card: { w: "I can see…", pic: "🔬", ex: "I can see tiny cells." },
      choices: [
        { t: "I can see tiny cells.", ok: true, fb: "Sharp eyes! +10" },
        { t: "See I cell.", ok: false, fb: "Say “I can see tiny cells.”" },
        { t: "I see nothing.", ok: false, fb: "Try again :)" } ] },
    { say: "Science is about asking questions. Do you have a question for me?",
      card: { w: "I wonder why…", pic: "💭", ex: "I wonder why the sky is blue." },
      choices: [
        { t: "Yes! I wonder why the sky is blue.", ok: true, fb: "Great question! +10" },
        { t: "Question no.", ok: false, fb: "Try “I wonder why…”" },
        { t: "Sky is blue why.", ok: false, fb: "Say “I wonder why the sky is blue.”" } ] }
  ]
},
{
  name: "Robo-7 – Museum Robot", color: 0x868e96, place: "museum", x: 13.5, z: 22.5,
  steps: [
    { say: "BEEP! Hello, human. I am Robo-7. What is your name?",
      q: { w: "What is your name?", pic: "🤖", ex: "What is your name?" },
      card: { w: "My name is…", pic: "📛", ex: "My name is Lan." },
      choices: [
        { t: "Hello, Robo-7! My name is …", ok: true, fb: "Nice to meet you! +10" },
        { t: "Name me.", ok: false, fb: "Say “My name is…”" },
        { t: "I am a robot.", ok: false, fb: "You are a human :)" } ] },
    { say: "BEEP BOOP. I can help with directions. Where do you want to go?",
      q: { w: "Where do you want to go?", pic: "🧭", ex: "Where do you want to go?" },
      card: { w: "I want to go to…", pic: "🏛️", ex: "I want to go to the Dinosaur Hall." },
      choices: [
        { t: "I want to go to the Dinosaur Hall.", ok: true, fb: "Clear! +10" },
        { t: "Go dinosaur.", ok: false, fb: "Say “I want to go to…”" },
        { t: "I want a robot.", ok: false, fb: "Choose a place :)" } ] },
    { say: "Go out to the lobby and go straight across. The Dinosaur Hall is in front of you. BEEP!",
      card: { w: "go straight across", pic: "⬆️", ex: "Go straight across the lobby." },
      choices: [
        { t: "Go straight across the lobby. Thank you, Robo-7!", ok: true, fb: "Perfect listening! +10" },
        { t: "Turn left and go up.", ok: false, fb: "Listen again: go STRAIGHT across." },
        { t: "Robot is lobby.", ok: false, fb: "Say “Go straight across. Thank you!”" } ] }
  ]
},
{
  name: "Dr. Minh – Physicist", color: 0x0b7285, place: "museum", x: 21, z: 7, minLv: 5,
  steps: [
    { say: "Why don’t we fly off the Earth? Have you heard of gravity?",
      q: { w: "Have you heard of…?", pic: "👂", ex: "Have you heard of gravity?" },
      card: { w: "gravity", pic: "🍎", ex: "Gravity pulls things down." },
      choices: [
        { t: "Yes. Gravity pulls things down.", ok: true, fb: "Correct! +10" },
        { t: "Gravity is fly.", ok: false, fb: "Gravity pulls DOWN :)" },
        { t: "Heard no of.", ok: false, fb: "Say “Yes, I’ve heard of it.”" } ] },
    { say: "Good! If you drop a ball and a feather on the Moon, which one lands first?",
      q: { w: "Which one…first?", pic: "🥇", ex: "Which one lands first?" },
      card: { w: "at the same time", pic: "⏱️", ex: "They land at the same time." },
      choices: [
        { t: "They land at the same time, because there is no air.", ok: true, fb: "Brilliant! +10" },
        { t: "The ball, it’s heavy.", ok: false, fb: "On the Moon there is no air!" },
        { t: "Feather first fly.", ok: false, fb: "Think about no air :)" } ] },
    { say: "Excellent! Real scientists test their ideas. How can you test an idea?",
      q: { w: "How can you…?", pic: "🧪", ex: "How can you test an idea?" },
      card: { w: "do an experiment", pic: "🧪", ex: "We can do an experiment." },
      choices: [
        { t: "We can do an experiment.", ok: true, fb: "Spoken like a scientist! +10" },
        { t: "Idea test how.", ok: false, fb: "Say “We can do an experiment.”" },
        { t: "Ask my mom.", ok: false, fb: "Try “do an experiment” :)" } ] }
  ]
},
/* ----- Verse Plaza (mall) ----- */
{
  name: "Amy – Information Staff", color: 0x0b7285, place: "mall", x: -6, z: 14,
  steps: [
    { say: "Welcome to Verse Plaza! Where do you want to go?",
      card: { w: "I’m going to…", pic: "🚶", ex: "I’m going to the food court." },
      q: { w: "Where is the food court?", pic: "🍔", ex: "Where is the food court, please?" },
      choices: [
        { t: "I want to go to the food court.", ok: true,  fb: "Great! Clear and polite. +10" },
        { t: "Go to food court I want.",        ok: false, fb: "Word order: “I want to go to the food court.”" },
        { t: "Food court is my mother.",        ok: false, fb: "Haha! Mums are not shops :) Try “I want to go to the food court.”" } ] },
    { say: "The food court is at the back, on the right.",
      card: { w: "at the back", pic: "🔙", ex: "The food court is at the back." },
      choices: [
        { t: "Thank you! The food court is at the back.", ok: true,  fb: "Nice! You understood the map. +10" },
        { t: "Back the food court is at.",                ok: false, fb: "Word order: “The food court is at the back.”" },
        { t: "Yes, I like pizza and cats!",               ok: false, fb: "Yummy! Now try “Thank you! The food court is at the back.”" } ] },
    { say: "Would you like a map? It’s free at the desk.",
      card: { w: "I’d like a map, please.", pic: "🗺️", ex: "I’d like a map, please." },
      choices: [
        { t: "Yes, I’d like a map, please.", ok: true,  fb: "Perfect! Maps help you find shops. +10" },
        { t: "Map, yes, I like to would.",   ok: false, fb: "Word order: “I’d like a map, please.”" },
        { t: "Maps are for eating.",         ok: false, fb: "Haha! Maps are not food :) Try “I’d like a map, please.”" } ] }
  ]
},
{
  name: "George – Security Guard", color: 0x2f9e44, place: "mall", x: 6, z: 16,
  steps: [
    { say: "Hello! Are you lost? Don’t worry. Tell me what happened.",
      card: { w: "I’m lost.", pic: "😟", ex: "I’m lost. I can’t find my mom." },
      q: { w: "What happened?", pic: "❓", ex: "What happened? Are you OK?" },
      choices: [
        { t: "I’m lost. I can’t find my mom.", ok: true,  fb: "Good! Tell the guard clearly. +10" },
        { t: "Find lost mom I can’t I.",       ok: false, fb: "Word order: “I’m lost. I can’t find my mom.”" },
        { t: "Okay, I’ll go with him.",        ok: false, fb: "Careful! Never go with a stranger. Say “I’m lost.” instead." } ] },
    { say: "Stay here with me. We will find your mom together.",
      card: { w: "I will wait here.", pic: "⏳", ex: "I will wait here with you." },
      choices: [
        { t: "Thank you! I will wait here with you.", ok: true,  fb: "Brave and safe! +10" },
        { t: "Here wait with you I will thank.",      ok: false, fb: "Word order: “I will wait here with you.”" },
        { t: "Here I wait, I am the mom.",             ok: false, fb: "Haha! You are not the mom :) Try “Thank you! I will wait here with you.”" } ] },
    { say: "Where did you last see your mom? Let’s meet at the information desk.",
      card: { w: "We will meet at…", pic: "📍", ex: "We will meet at the information desk." },
      q: { w: "Where did you see her?", pic: "👀", ex: "Where did you see her last?" },
      choices: [
        { t: "Okay! We will meet at the information desk.", ok: true,  fb: "Great plan! Staff can help. +10" },
        { t: "Meet desk information at we will.",           ok: false, fb: "Word order: “We will meet at the information desk.”" },
        { t: "I like the desk, it’s very soft!",            ok: false, fb: "Haha, a soft desk! Now try “We will meet at the information desk.”" } ] }
  ]
},
{
  name: "Tony – Toy Seller", color: 0xe8590c, place: "mall", x: -12, z: 1,
  steps: [
    { say: "Welcome to Toy Island! Are you looking for a birthday gift?",
      card: { w: "a birthday gift", pic: "🎁", ex: "I’m looking for a birthday gift." },
      q: { w: "How much is it?", pic: "💲", ex: "How much is this teddy bear?" },
      choices: [
        { t: "Yes, I’m looking for a birthday gift.", ok: true,  fb: "Nice! Birthday gifts make friends happy. +10" },
        { t: "Yes, I am birthday gift.",              ok: false, fb: "Almost! Say “I’m looking for a birthday gift.”" },
        { t: "Yes, I am a birthday cake!",            ok: false, fb: "Haha! Cakes are yummy, but try “I’m looking for a birthday gift.”" } ] },
    { say: "This robot costs 150,000 dong. Which color do you like?",
      card: { w: "I’d like the red one.", pic: "🔴", ex: "I’d like the red one, please." },
      q: { w: "Which color?", pic: "🎨", ex: "Which color do you like?" },
      choices: [
        { t: "I’d like the red one, please.", ok: true,  fb: "Good! Red is bright and happy. +10" },
        { t: "Red one like I’d please.",      ok: false, fb: "Word order: “I’d like the red one, please.”" },
        { t: "The red is my teacher.",        ok: false, fb: "Haha! Teachers are not toys :) Try “I’d like the red one, please.”" } ] },
    { say: "Great! Would you like a gift box? I can wrap it.",
      card: { w: "Yes, please!", pic: "🎀", ex: "Yes, please! I will give it to my friend." },
      choices: [
        { t: "Yes, please! I will give it to my friend.", ok: true,  fb: "Lovely! A happy surprise. +10" },
        { t: "Yes, please! I giving it friend.",          ok: false, fb: "Word order: “I will give it to my friend.”" },
        { t: "Box is fish, I think.",                     ok: false, fb: "Haha! Boxes are not fish :) Try “Yes, please!”" } ] }
  ]
},
{
  name: "Nina – Electronics Seller", color: 0x7048e8, place: "mall", x: 12, z: 1, minLv: 5,
  steps: [
    { say: "Hi! This tablet is bigger. That smartphone is cheaper.",
      card: { w: "is cheaper than", pic: "💰", ex: "The smartphone is cheaper than the tablet." },
      q: { w: "Which one is cheaper?", pic: "❓", ex: "Which one is cheaper, the tablet or the phone?" },
      choices: [
        { t: "The smartphone is cheaper than the tablet.", ok: true,  fb: "Excellent! Comparing is smart. +10" },
        { t: "Smartphone cheap is than tablet the.",       ok: false, fb: "Word order: “The smartphone is cheaper than the tablet.”" },
        { t: "The smartphone is more cheap than tablet.",  ok: false, fb: "Almost! Say “cheaper”, not “more cheap”." } ] },
    { say: "I like the tablet. It is bigger, so it is better for reading.",
      card: { w: "better because…", pic: "👍", ex: "The tablet is better because it’s bigger." },
      choices: [
        { t: "The tablet is better because it’s bigger.", ok: true,  fb: "Great reason! +10" },
        { t: "Because bigger tablet is better it.",       ok: false, fb: "Word order: “The tablet is better because it’s bigger.”" },
        { t: "Tablet is better, because bigger is me.",   ok: false, fb: "Haha! Say “The tablet is better because it’s bigger.”" } ] },
    { say: "Be careful! Do not play games too long. Your eyes need rest.",
      card: { w: "I’ll stop after twenty minutes.", pic: "⏰", ex: "I’ll stop after twenty minutes." },
      q: { w: "How long do you play?", pic: "🎮", ex: "How long do you play games?" },
      choices: [
        { t: "Okay, I’ll stop after twenty minutes.", ok: true,  fb: "Smart! Rest your eyes. +10" },
        { t: "Twenty minutes after I’ll stop okay.",  ok: false, fb: "Word order: “I’ll stop after twenty minutes.”" },
        { t: "No, I play all day and night!",         ok: false, fb: "Oh no! Your eyes need rest. Try “I’ll stop after twenty minutes.”" } ] }
  ]
},
{
  name: "Jake – Sports Seller", color: 0x862e9c, place: "mall", x: -11, z: -15,
  steps: [
    { say: "Welcome to Sport Star! What size shoes do you wear?",
      card: { w: "I wear size…", pic: "👟", ex: "I wear size thirty-six shoes." },
      q: { w: "What size do you wear?", pic: "📏", ex: "What size do you wear?" },
      choices: [
        { t: "I wear size thirty-six shoes.",    ok: true,  fb: "Great! Clear and correct. +10" },
        { t: "Shoes wear I size is thirty-six.", ok: false, fb: "Word order: “I wear size thirty-six shoes.”" },
        { t: "My shoes are very happy!",         ok: false, fb: "Haha! Happy shoes! Now try “I wear size thirty-six shoes.”" } ] },
    { say: "Which sport do you like? Football, swimming or tennis?",
      card: { w: "I like swimming.", pic: "🏊", ex: "I like swimming very much." },
      choices: [
        { t: "I like swimming very much.",   ok: true,  fb: "Splash! Great choice. +10" },
        { t: "Swimming like I very much am.", ok: false, fb: "Word order: “I like swimming very much.”" },
        { t: "I can fly like a bird!",        ok: false, fb: "Wow! Birds are great. Try “I like swimming very much.”" } ] },
    { say: "Here are some shoes. Would you like to try them on?",
      card: { w: "Can I try them on?", pic: "🥾", ex: "Can I try them on, please?" },
      q: { w: "Do they fit?", pic: "🤏", ex: "Do they fit you well?" },
      choices: [
        { t: "Yes! Can I try them on, please?", ok: true,  fb: "Good! Always try shoes first. +10" },
        { t: "Try on me them can I please.",    ok: false, fb: "Word order: “Can I try them on, please?”" },
        { t: "Yes, I will eat them!",            ok: false, fb: "Haha! Shoes are not food :) Try “Can I try them on?”" } ] }
  ]
},
{
  name: "Rita – Food Court Cook", color: 0xd9480f, place: "mall", x: 10, z: -15,
  steps: [
    { say: "Hi! What would you like to eat today?",
      card: { w: "a pizza, please", pic: "🍕", ex: "I’d like a pizza, please." },
      choices: [
        { t: "I’d like a pizza, please.", ok: true,  fb: "Yummy! Good order. +10" },
        { t: "Pizza like I’d a please.",  ok: false, fb: "Word order: “I’d like a pizza, please.”" },
        { t: "Pizza is my teacher.",      ok: false, fb: "Haha! Pizza cannot teach :) Try “I’d like a pizza, please.”" } ] },
    { say: "Would you like to eat here, or take away?",
      card: { w: "eat here", pic: "🍽️", ex: "I’ll eat here, please." },
      q: { w: "Eat here or take away?", pic: "🥡", ex: "Would you like to eat here or take away?" },
      choices: [
        { t: "I’ll eat here, please.",     ok: true,  fb: "Great! Enjoy your meal. +10" },
        { t: "Eat I’ll here please, yes.", ok: false, fb: "Word order: “I’ll eat here, please.”" },
        { t: "Yes, I am a hungry dragon!", ok: false, fb: "Roar! Try “I’ll eat here, please.”" } ] },
    { say: "Your number is 24. Your food will be ready soon.",
      card: { w: "How long will it take?", pic: "⏱️", ex: "How long will it take, please?" },
      q: { w: "What number is your order?", pic: "🔢", ex: "What number is your order?" },
      choices: [
        { t: "How long will it take, please?", ok: true,  fb: "Polite question! +10" },
        { t: "Take long how will it, please.", ok: false, fb: "Word order: “How long will it take, please?”" },
        { t: "I take long, I am a turtle!",    ok: false, fb: "Haha, turtles are slow! Try “How long will it take?”" } ] }
  ]
},
{
  name: "Paul – Desk Officer", color: 0x1971c2, place: "police", x: -5, z: 8,
  steps: [
    { say: "Hello! How can we help you today?",
      card: { w: "report", pic: "📝", ex: "I want to report a lost bag." },
      q: { w: "How can we help?", pic: "🙋", ex: "How can we help you today?" },
      choices: [
        { t: "I want to report a lost bag.", ok: true,  fb: "Clear and polite! +10" },
        { t: "Bag I want lost report.",      ok: false, fb: "Word order: “I want to report a lost bag.”" },
        { t: "I am a bag, lost today.",      ok: false, fb: "Haha, you are not a bag :) Try “I want to report a lost bag.”" } ] },
    { say: "Oh no! When did you lose it?",
      card: { w: "yesterday", pic: "📅", ex: "I lost it yesterday." },
      q: { w: "When…?", pic: "🗓️", ex: "When did you lose it?" },
      choices: [
        { t: "I lost it yesterday.",           ok: true,  fb: "Great! Time helps us find it. +10" },
        { t: "I lose it yesterday.",           ok: false, fb: "Past tense: “I lost it yesterday.”" },
        { t: "Yesterday is my favourite day.", ok: false, fb: "Nice! But tell me WHEN you lost it." } ] },
    { say: "Thank you. Please fill in this claim form.",
      card: { w: "Thank you!", pic: "🙏", ex: "Thank you! I’ll fill in the form." },
      choices: [
        { t: "Thank you! I’ll fill in the form.", ok: true,  fb: "Polite and clear! +10" },
        { t: "Form is I fill thank you.",         ok: false, fb: "Word order: “Thank you! I’ll fill in the form.”" },
        { t: "I am the form, please.",            ok: false, fb: "Haha! You are not a form :) Try “I’ll fill in the form.”" } ] }
  ]
},
{
  name: "Kate – Dispatcher", color: 0x0b7285, place: "police", x: -7, z: -6,
  steps: [
    { say: "Hi! Where do you want to go?",
      card: { w: "directions", pic: "🧭", ex: "Can you tell me the way, please?" },
      choices: [
        { t: "Can you tell me the way to the park?", ok: true,  fb: "Clear question! +10" },
        { t: "Way park the to me tell?",              ok: false, fb: "Word order: “Can you tell me the way to the park?”" },
        { t: "I am the park, yes.",                   ok: false, fb: "Haha! Try “Can you tell me the way to the park?”" } ] },
    { say: "The park is near the bank. Go straight, then turn left.",
      card: { w: "at the bank", pic: "🏦", ex: "Turn left at the bank." },
      q: { w: "Which way?", pic: "❓", ex: "Which way is the park?" },
      choices: [
        { t: "OK. I’ll turn left at the bank.", ok: true,  fb: "Great! Now you know the way. +10" },
        { t: "Left turn I bank at.",            ok: false, fb: "Word order: “Turn left at the bank.”" },
        { t: "Bank the at left I turn.",        ok: false, fb: "Almost! Say “I’ll turn left at the bank.”" } ] },
    { say: "If you are in danger, call one one three.",
      card: { w: "113", pic: "📞", ex: "Call 113 for the police." },
      choices: [
        { t: "Yes. I’ll call 113 if I need help.", ok: true,  fb: "Brilliant! Always ask for help. +10" },
        { t: "One one four is the police.",        ok: false, fb: "Close! 114 is fire. Police is 113." },
        { t: "I will hide and not call.",          ok: false, fb: "No! Call 113 or find an adult for help." } ] }
  ]
},
{
  name: "Mike – Traffic Officer", color: 0xe8590c, place: "police", x: 7, z: -9,
  steps: [
    { say: "Hello! Wear a helmet when you ride. Do you ride a bike?",
      card: { w: "wear a helmet", pic: "⛑️", ex: "Always wear a helmet on your bike." },
      q: { w: "Do you ride a bike?", pic: "🚲", ex: "Do you ride a bike?" },
      choices: [
        { t: "Yes, I always wear a helmet.", ok: true,  fb: "Great! Safety first. +10" },
        { t: "Helmet is wear I always.",     ok: false, fb: "Word order: “I always wear a helmet.”" },
        { t: "No, I don’t need a helmet.",   ok: false, fb: "Helmets keep your head safe. Try “I always wear one.”" } ] },
    { say: "Stop at the red light. Then look before you cross.",
      card: { w: "cross the road", pic: "🚸", ex: "Look left and right before you cross the road." },
      choices: [
        { t: "Look left, look right, then cross.", ok: true,  fb: "Safe crossing! +10" },
        { t: "Cross fast when I see a dog.",       ok: false, fb: "Look at the traffic first, not the dog :)" },
        { t: "Left right look cross then.",        ok: false, fb: "Word order: “Look left, look right, then cross.”" } ] },
    { say: "Good! Wear a reflective vest at night, too.",
      card: { w: "reflective vest", pic: "🦺", ex: "A reflective vest helps drivers see me." },
      choices: [
        { t: "Drivers can see me in the dark.", ok: true,  fb: "Bright idea! +10" },
        { t: "Vest is reflective I am.",        ok: false, fb: "Try “Drivers can see me in the dark.”" },
        { t: "Yellow is my favourite vest.",    ok: false, fb: "Nice colour! But tell me WHY the vest helps." } ] }
  ]
},
{
  name: "Owen – Detective", color: 0x495057, place: "police", x: -2, z: -11, minLv: 5,
  steps: [
    { say: "Hello! I’m looking for a lost cat. Have you seen it?",
      card: { w: "missing", pic: "🐱", ex: "My cat is missing since morning." },
      q: { w: "Have you seen it?", pic: "👀", ex: "Have you seen my cat?" },
      choices: [
        { t: "No, but I can help you look.", ok: true,  fb: "Kind! Let’s look together. +10" },
        { t: "Cat seen, I have it not.",     ok: false, fb: "Word order: “No, I didn’t see it.”" },
        { t: "I am the cat, meow!",          ok: false, fb: "Haha! Meow! But try “No, I didn’t see it.”" } ] },
    { say: "Thank you! It’s black and white. When did you last see it?",
      card: { w: "this morning", pic: "🌅", ex: "I saw it this morning in the park." },
      choices: [
        { t: "I saw it this morning in the park.", ok: true,  fb: "Helpful! Time and place! +10" },
        { t: "I see it morning yesterday.",        ok: false, fb: "Word order: “I saw it this morning.”" },
        { t: "It is a very nice cat, I think.",    ok: false, fb: "Nice cat! But tell me WHEN you saw it." } ] },
    { say: "Great! Let’s find it together.",
      card: { w: "together", pic: "🤝", ex: "We will find it together." },
      choices: [
        { t: "Thank you! Let’s find it together.", ok: true,  fb: "Lovely teamwork! +10" },
        { t: "Together is we find it, OK.",        ok: false, fb: "Word order: “Let’s find it together.”" },
        { t: "I will find it alone, fast.",        ok: false, fb: "Two people can find it faster. Try “Let’s find it together.”" } ] }
  ]
},
{
  name: "Adam – Firefighter", color: 0xc92a2a, place: "fire", x: -1, z: -4,
  steps: [
    { say: "Hi! This is our big red fire truck. Do you like it?",
      card: { w: "fire truck", pic: "🚒", ex: "The fire truck is big and red." },
      q: { w: "Do you like it?", pic: "👍", ex: "Do you like our fire truck?" },
      choices: [
        { t: "Yes, I like it. It’s big and red.", ok: true,  fb: "Great! Big and red! +10" },
        { t: "Fire truck is big red is.",          ok: false, fb: "Word order: “The fire truck is big and red.”" },
        { t: "I am a fire truck, yes.",            ok: false, fb: "Haha! You are not a truck :) Try “I like it.”" } ] },
    { say: "Listen! If you hear the siren, move to the side.",
      card: { w: "siren", pic: "🚨", ex: "Move to the side when you hear a siren." },
      q: { w: "What should you do?", pic: "❓", ex: "What should you do?" },
      choices: [
        { t: "I move to the side and wait.", ok: true,  fb: "Right! Make room for the truck. +10" },
        { t: "I run to the siren to see!",   ok: false, fb: "No! Stay away. Let the truck pass safely." },
        { t: "Siren is music, I dance.",     ok: false, fb: "Fun! But first, move to the side." } ] },
    { say: "Good job! Tell me one fire safety rule.",
      card: { w: "fire safety", pic: "🔥", ex: "Fire safety is important for everyone." },
      choices: [
        { t: "Never play with matches.",   ok: true,  fb: "Excellent! Matches are not toys. +10" },
        { t: "Matches are toys. I play.",  ok: false, fb: "No! Matches can start a fire. Keep them away." },
        { t: "Fire is my favourite game.", ok: false, fb: "Fire is not a game! Try “Never play with matches.”" } ] }
  ]
},
{
  name: "Lucas – Firefighter", color: 0xe03131, place: "fire", x: 8, z: -6,
  steps: [
    { say: "Hi! I wear special clothes at work. Do you like my helmet?",
      card: { w: "protective gear", pic: "🧥", ex: "Firefighters wear protective gear." },
      choices: [
        { t: "Yes! Your red helmet is cool.", ok: true,  fb: "Nice! Clear and friendly. +10" },
        { t: "Helmet is red, I like.",        ok: false, fb: "Try “I like your red helmet.”" },
        { t: "Helmet, you are very red!",     ok: false, fb: "Haha, the helmet is red, not you! Try “Your helmet is cool.”" } ] },
    { say: "Firefighters wear boots and gloves. Why?",
      card: { w: "to be safe", pic: "🛡️", ex: "We wear gloves to be safe." },
      q: { w: "Why?", pic: "❓", ex: "Why do firefighters wear boots?" },
      choices: [
        { t: "To keep their feet and hands safe.", ok: true,  fb: "Yes! Safety first. +10" },
        { t: "Because gloves are nice.",           ok: false, fb: "Nice, but gloves keep hands safe. Try “To keep safe.”" },
        { t: "Because boots are very big.",        ok: false, fb: "Big boots are fun! But they keep feet safe." } ] },
    { say: "Thank you for talking to me! Have a good day.",
      card: { w: "goodbye", pic: "👋", ex: "Goodbye! Have a good day." },
      choices: [
        { t: "Thank you! Goodbye!",      ok: true,  fb: "Friendly! +10" },
        { t: "Thank you, I am goodbye.", ok: false, fb: "Try “Thank you! Goodbye!”" },
        { t: "Goodbye, I am helmet.",    ok: false, fb: "Haha! Try “Goodbye! Have a good day.”" } ] }
  ]
},
{
  name: "Harry – Fire Cook", color: 0xe8590c, place: "fire", x: 8, z: 8,
  steps: [
    { say: "Hi! I cook lunch for the team. Are you hungry?",
      card: { w: "hungry", pic: "🍜", ex: "I’m hungry. What’s for lunch?" },
      q: { w: "Are you hungry?", pic: "🍽️", ex: "Are you hungry?" },
      choices: [
        { t: "Yes, I’m hungry. What’s for lunch?", ok: true,  fb: "Yum! +10" },
        { t: "Hungry I am, yes lunch.",            ok: false, fb: "Word order: “I’m hungry. What’s for lunch?”" },
        { t: "Lunch is my favourite fire.",        ok: false, fb: "Ha! Fire is not food. Try “Yes, I’m hungry.”" } ] },
    { say: "Remember, turn off the stove when you finish cooking.",
      card: { w: "stove", pic: "🍳", ex: "Turn off the stove after cooking." },
      choices: [
        { t: "OK. I will turn off the stove.",   ok: true,  fb: "Great! A safe kitchen. +10" },
        { t: "Stove off I turn will.",           ok: false, fb: "Word order: “I will turn off the stove.”" },
        { t: "I leave the stove on, it’s fine.", ok: false, fb: "Careful! A stove can start a fire. Turn it off." } ] },
    { say: "Good! Would you like some soup?",
      card: { w: "would like", pic: "🥣", ex: "I would like some soup, please." },
      choices: [
        { t: "Yes, please. I would like some soup.", ok: true,  fb: "Polite! +10" },
        { t: "Soup is I would like please.",         ok: false, fb: "Word order: “I would like some soup, please.”" },
        { t: "No, soup is a bike.",                  ok: false, fb: "Haha! Bikes are not soup :) Try “No, thank you.”" } ] }
  ]
},
{
  name: "Olivia – Safety Instructor", color: 0x2f9e44, place: "fire", x: -6, z: 10, minLv: 5,
  steps: [
    { say: "Hello! Today we practise a fire escape plan. Are you ready?",
      card: { w: "escape plan", pic: "🗺️", ex: "Every family needs an escape plan." },
      choices: [
        { t: "Yes, I am ready. Show me!", ok: true,  fb: "Great! Let’s practise. +10" },
        { t: "I ready am, yes is.",       ok: false, fb: "Word order: “Yes, I am ready. Show me!”" },
        { t: "Plan is my escape, I run.", ok: false, fb: "Try “Yes, I am ready. Show me!”" } ] },
    { say: "If your clothes catch fire, what should you do?",
      card: { w: "stop, drop and roll", pic: "🔥", ex: "Stop, drop and roll on the floor." },
      q: { w: "What do you do first?", pic: "❓", ex: "What do you do first?" },
      choices: [
        { t: "Stop, drop and roll on the floor.", ok: true,  fb: "Correct! Stop, drop and roll. +10" },
        { t: "Run fast to find my mum.",          ok: false, fb: "No! Running makes the fire bigger. Stop, drop and roll." },
        { t: "Wave my hands and jump around.",    ok: false, fb: "Waving can spread the fire. Try “Stop, drop and roll.”" } ] },
    { say: "Very good! In a fire, use the stairs, not the lift.",
      card: { w: "use the stairs", pic: "🪜", ex: "Use the stairs, not the lift." },
      choices: [
        { t: "We use the stairs, not the lift.", ok: true,  fb: "Right! Lifts can stop in a fire. +10" },
        { t: "Stairs is the lift, we use.",      ok: false, fb: "Word order: “We use the stairs, not the lift.”" },
        { t: "I take the lift with my toys.",    ok: false, fb: "Toys can wait! In a fire, use the stairs." } ] }
  ]
},
/* ----- Town Hall (townhall) ----- */
{
  name: "Ana – Receptionist", color: 0x9c36b5, place: "townhall", x: -6, z: 12,
  steps: [
    { say: "Welcome to Town Hall! How can I help you today?",
      card: { w: "I have an appointment.", pic: "📅", ex: "I have an appointment at ten." },
      q: { w: "How can I help you?", pic: "🙋", ex: "How can I help you today?" },
      choices: [
        { t: "I have an appointment at ten.",  ok: true,  fb: "Great! Clear and polite. +10" },
        { t: "Appointment I have at ten is.",  ok: false, fb: "Almost! Try “I have an appointment at ten.”" },
        { t: "I am an appointment.",           ok: false, fb: "Funny! But you are a visitor :) Try “I have an appointment.”" } ] },
    { say: "Please take a number and sit down. Which office do you need?",
      card: { w: "take a number", pic: "🎫", ex: "I’ll take a number, please." },
      q: { w: "Which office…?", pic: "🏢", ex: "Which office do you need?" },
      choices: [
        { t: "I need the office for ID cards.", ok: true,  fb: "Perfect! Now the clerk can help. +10" },
        { t: "Office I need is.",               ok: false, fb: "Word order: “I need the office for ID cards.”" },
        { t: "Yes, the office is green.",       ok: false, fb: "Green is nice, but she asked which office." } ] },
    { say: "Thank you! Your number is twelve. Please wait a moment.",
      card: { w: "in a moment", pic: "⏳", ex: "Your turn is coming in a moment." },
      choices: [
        { t: "Thank you! I’ll wait a moment.", ok: true,  fb: "Lovely! +10" },
        { t: "Thank you! I am wait.",          ok: false, fb: "Try “I’ll wait a moment.”" },
        { t: "Twelve is my favourite number.", ok: false, fb: "Fun fact! Now try “I’ll wait a moment.”" } ] }
  ]
},
{
  name: "Victor – Records Clerk", color: 0x0b7285, place: "townhall", x: -10, z: 0,
  steps: [
    { say: "Hi! Do you want to register your new address?",
      card: { w: "register", pic: "✍️", ex: "I want to register my address." },
      choices: [
        { t: "I want to register my address.", ok: true,  fb: "Excellent! Clear and correct. +10" },
        { t: "Address register me want.",      ok: false, fb: "Word order: “I want to register my address.”" },
        { t: "I am a register.",               ok: false, fb: "Ha! A register is a machine. Try “I want to register.”" } ] },
    { say: "Please fill in this form. What is your address?",
      card: { w: "fill in", pic: "🖊️", ex: "Please fill in the form." },
      q: { w: "What is your address?", pic: "🏠", ex: "What is your address?" },
      choices: [
        { t: "Number 5, Maple Street.",    ok: true,  fb: "Clear and complete! +10" },
        { t: "Street is my address five.", ok: false, fb: "Word order: “Number 5, Maple Street.”" },
        { t: "I live in a big pizza.",     ok: false, fb: "Yummy! But please give your street address." } ] },
    { say: "Thank you. Sign here, please. Your card will be ready tomorrow.",
      card: { w: "tomorrow", pic: "📆", ex: "It will be ready tomorrow." },
      choices: [
        { t: "Thank you! I’ll come back tomorrow.", ok: true,  fb: "Perfect! +10" },
        { t: "Tomorrow I back come.",               ok: false, fb: "Word order: “I’ll come back tomorrow.”" },
        { t: "Yesterday, thank you.",               ok: false, fb: "Yesterday is the past. The clerk said tomorrow." } ] }
  ]
},
{
  name: "Dylan – Quest Board Officer", color: 0xe64980, place: "townhall", x: 11, z: 2,
  steps: [
    { say: "Hi! Our city needs help. Do you want a quest today?",
      card: { w: "quest", pic: "📜", ex: "I want to do a quest." },
      q: { w: "What can I do?", pic: "🤔", ex: "What can I do to help?" },
      choices: [
        { t: "Yes! I want to help the city.", ok: true,  fb: "Wonderful! +10" },
        { t: "Help is I want.",               ok: false, fb: "Word order: “I want to help.”" },
        { t: "I am a city!",                  ok: false, fb: "Haha, a city is big! Try “I want to help the city.”" } ] },
    { say: "Great! Today we need to pick up rubbish in the park.",
      card: { w: "pick up rubbish", pic: "🗑️", ex: "We pick up rubbish every Sunday." },
      choices: [
        { t: "I can pick up rubbish.", ok: true,  fb: "Thank you! Helping keeps the park clean. +10" },
        { t: "Rubbish pick up can I.", ok: false, fb: "Word order: “I can pick up rubbish.”" },
        { t: "I can eat the park.",    ok: false, fb: "Oops! Try “I can pick up rubbish.”" } ] },
    { say: "Thank you! Can you plant a tree too? Trees make the city cool.",
      card: { w: "plant a tree", pic: "🌳", ex: "We can plant a tree today." },
      q: { w: "Why are trees good?", pic: "🌿", ex: "Why are trees good for the city?" },
      choices: [
        { t: "Yes! Trees make the air clean.", ok: true,  fb: "Excellent! +10" },
        { t: "Tree is clean the air.",         ok: false, fb: "Word order: “Trees make the air clean.”" },
        { t: "Yes, I am a tree.",              ok: false, fb: "Haha! You are a student, not a tree :)" } ] }
  ]
},
{
  name: "Mrs. Clara – Council Member", color: 0x364fc7, place: "townhall", x: -8, z: -12,
  steps: [
    { say: "Welcome to the meeting! What do you think about our city park?",
      card: { w: "I think…", pic: "💭", ex: "I think the park is nice." },
      q: { w: "What do you think of…?", pic: "💭", ex: "What do you think of our park?" },
      choices: [
        { t: "I think the park needs more trees.", ok: true,  fb: "Great opinion! Clear and polite. +10" },
        { t: "Park think I is more.",              ok: false, fb: "Word order: “I think the park needs more trees.”" },
        { t: "Yes, park is big park.",             ok: false, fb: "True! Now give your idea: “I think…”" } ] },
    { say: "Good idea! And what about the buses? They are often late.",
      card: { w: "We should…", pic: "🚌", ex: "We should have more buses." },
      choices: [
        { t: "We should have more buses.", ok: true,  fb: "Yes! “We should…” is perfect for ideas. +10" },
        { t: "Buses should more have we.", ok: false, fb: "Word order: “We should have more buses.”" },
        { t: "Bus is yellow and blue.",    ok: false, fb: "Colourful! But give an idea: “We should…”" } ] },
    { say: "Thank you! Your ideas are very helpful. We will think about them.",
      card: { w: "helpful", pic: "👍", ex: "Your ideas are very helpful." },
      q: { w: "Can you help us next time?", pic: "🙋", ex: "Can you help us next time?" },
      choices: [
        { t: "Thank you! I hope they help the city.", ok: true,  fb: "Lovely! Kind words for the city. +10" },
        { t: "Thank you! I am helpful.",              ok: false, fb: "Kind, but say “I hope they help the city.”" },
        { t: "Thank you! I want some pizza.",         ok: false, fb: "Yummy! Now try: “I hope they help the city.”" } ] }
  ]
},
{
  name: "Mr. Daniel – Vice Mayor", color: 0x7048e8, place: "townhall", x: 8, z: -12, minLv: 5,
  steps: [
    { say: "Hello! Would you like to help make our city better?",
      card: { w: "I would like to help.", pic: "🙋", ex: "I would like to help my city." },
      q: { w: "Why would you help?", pic: "❓", ex: "Why would you like to help?" },
      choices: [
        { t: "Yes, I would like to help my city.", ok: true,  fb: "Excellent! Polite and strong. +10" },
        { t: "Yes, city is I help would.",         ok: false, fb: "Word order: “I would like to help my city.”" },
        { t: "I would like a big pizza.",          ok: false, fb: "Pizza sounds fun! But try: “I would like to help.”" } ] },
    { say: "Good! Tell me one problem in our city, and why it is a problem.",
      card: { w: "too many cars", pic: "🚗", ex: "There are too many cars in the city." },
      q: { w: "What is one problem?", pic: "🤔", ex: "What is one problem in our city?" },
      choices: [
        { t: "There are too many cars because the roads are narrow.", ok: true,  fb: "Clear and smart! A good reason. +10" },
        { t: "Cars is too many, because road small.",                 ok: false, fb: "Almost! Say “There are too many cars because…”" },
        { t: "Cars are red and I like them.",                         ok: false, fb: "Nice colours! But tell a problem and a reason." } ] },
    { say: "Thank you! What should we do first to fix it?",
      card: { w: "We should build…", pic: "🏗️", ex: "We should build more bike lanes." },
      choices: [
        { t: "We should build bike lanes, because bikes are clean.", ok: true,  fb: "Excellent reasoning! +10" },
        { t: "Bridge new should we build.",                        ok: false, fb: "Word order: “We should build bike lanes.”" },
        { t: "Fish like the bridge a lot.",                        ok: false, fb: "Fish would love it! Now say what WE should do." } ] }
  ]
},
/* ----- City Hospital (hospital) ----- */
{
  name: "Jenny – Receptionist", color: 0x1098ad, place: "hospital", x: -6, z: 10,
  steps: [
    { say: "Hello! What’s your name, please?",
      card: { w: "first name", pic: "📛", ex: "My first name is Nam." },
      choices: [
        { t: "My name is Nam.",  ok: true,  fb: "Great! Short and clear. +10" },
        { t: "I am name Nam.",   ok: false, fb: "Word order: “My name is Nam.”" },
        { t: "Yes, I am ten.",   ok: false, fb: "Good to know, but first say your name." } ] },
    { say: "How old are you? And what’s the matter?",
      card: { w: "I have a headache.", pic: "🤕", ex: "I have a headache." },
      q: { w: "What’s the matter?", pic: "❓", ex: "What’s the matter?" },
      choices: [
        { t: "I’m ten. I have a headache.", ok: true,  fb: "Clear and complete! +10" },
        { t: "I have ten old headache.",    ok: false, fb: "Word order: “I’m ten. I have a headache.”" },
        { t: "I am headache.",              ok: false, fb: "Almost! Say “I have a headache.”" } ] },
    { say: "Please sit down. The doctor will see you soon.",
      card: { w: "I’ll sit down here.", pic: "🪑", ex: "I’ll sit down here." },
      choices: [
        { t: "Thank you. I’ll sit down here.", ok: true,  fb: "Polite and clear! +10" },
        { t: "Sit down is I here.",            ok: false, fb: "Word order: “I’ll sit down here.”" },
        { t: "Yes, I am the chair.",           ok: false, fb: "Haha! You are not a chair :) Try “I’ll sit down here.”" } ] }
  ]
},
{
  name: "Dr. Ngoc – Doctor", color: 0x228be6, place: "hospital", x: -9, z: -2,
  steps: [
    { say: "Hello! Where does it hurt?",
      card: { w: "My head hurts.", pic: "🤕", ex: "My head hurts a lot." },
      q: { w: "Where does it hurt?", pic: "🤔", ex: "Where does it hurt?" },
      choices: [
        { t: "My head hurts a lot.",        ok: true,  fb: "Clear! Doctors need to know where. +10" },
        { t: "I am head pain.",             ok: false, fb: "Almost! Say “My head hurts.”" },
        { t: "I like my doctor a lot.",     ok: false, fb: "Kind! But first tell me where it hurts." } ] },
    { say: "Let me check. Open your mouth, please.",
      card: { w: "Open your mouth.", pic: "😮", ex: "Open your mouth, please." },
      choices: [
        { t: "Okay. Ah!",                 ok: true,  fb: "Good job! That helps the doctor. +10" },
        { t: "Mouth open you.",           ok: false, fb: "Try “Okay. Ah!” Easy!" },
        { t: "No, I don’t like mouth.",   ok: false, fb: "It’s OK to feel a little shy. Try “Okay. Ah!”" } ] },
    { say: "You have a fever. Rest and drink lots of water.",
      card: { w: "drink lots of water", pic: "💧", ex: "I’ll drink lots of water." },
      choices: [
        { t: "Thank you, Doctor. I’ll rest and drink water.", ok: true,  fb: "Great! Following advice is smart. +10" },
        { t: "Water is drink me.",                            ok: false, fb: "Word order: “I’ll drink lots of water.”" },
        { t: "Doctor, I like pizza!",                         ok: false, fb: "Pizza is yummy later! Try “Thank you, Doctor.”" } ] }
  ]
},
{
  name: "Rosa – Pharmacist", color: 0x66a80f, place: "hospital", x: 13.5, z: 2,
  steps: [
    { say: "Hello! Here is your medicine. Do you know how to take it?",
      card: { w: "after meals", pic: "🍽️", ex: "Take the pills after meals." },
      q: { w: "How do I take it?", pic: "💊", ex: "How do I take it?" },
      choices: [
        { t: "I’ll take it after meals.", ok: true,  fb: "Perfect! +10" },
        { t: "After meals is I take.",    ok: false, fb: "Word order: “I’ll take it after meals.”" },
        { t: "I’ll take it on the bus.",  ok: false, fb: "Ha! Not on the bus :) Try “after meals.”" } ] },
    { say: "Take one pill three times a day. Got it?",
      card: { w: "three times a day", pic: "3️⃣", ex: "I take it three times a day." },
      choices: [
        { t: "Got it! Three times a day, after meals.", ok: true,  fb: "Great! You repeated it clearly. +10" },
        { t: "Three day times, I am.",                  ok: false, fb: "Word order: “three times a day.”" },
        { t: "Medicine is a blue box.",                 ok: false, fb: "Nice box! But say when: “three times a day.”" } ] },
    { say: "Good! Drink lots of water and rest. Get well soon!",
      card: { w: "get well soon", pic: "🌈", ex: "I hope you get well soon." },
      choices: [
        { t: "Thank you! I hope I get well soon.", ok: true,  fb: "Lovely wish! +10" },
        { t: "Thank you! I am soon well.",         ok: false, fb: "Almost! Say “I hope I get well soon.”" },
        { t: "Thank you! I like pills very much.", ok: false, fb: "Pills are not candy! Say “Thank you!”" } ] }
  ]
},
{
  name: "Toby – Young Patient", color: 0xf59f00, place: "hospital", x: -8, z: -15,
  steps: [
    { say: "Hi! I broke my arm. But I feel better now!",
      card: { w: "feel better", pic: "😊", ex: "I feel better today." },
      choices: [
        { t: "I’m glad you feel better!", ok: true,  fb: "Kind and happy! +10" },
        { t: "You are a broken arm!",     ok: false, fb: "Oops! Try “I’m glad you feel better.”" },
        { t: "Yes, I broke a pizza.",     ok: false, fb: "Pizza is yummy! But say “I’m glad you feel better.”" } ] },
    { say: "Thank you! My arm is in a plaster cast. Can you sign it?",
      card: { w: "plaster cast", pic: "🦴", ex: "My arm is in a plaster cast." },
      q: { w: "Can you sign it?", pic: "✍️", ex: "Can you sign my plaster cast?" },
      choices: [
        { t: "Sure! I’ll sign it.",   ok: true,  fb: "Great! Nice and friendly. +10" },
        { t: "Sign I am it.",         ok: false, fb: "Word order: “I’ll sign it.”" },
        { t: "Plaster is very cold!", ok: false, fb: "It is a bit cold! Say “Sure! I’ll sign it.”" } ] },
    { say: "I can play football again soon!",
      card: { w: "again", pic: "🔁", ex: "I can play again soon." },
      choices: [
        { t: "That’s great! You can play again soon.", ok: true,  fb: "Lovely news! +10" },
        { t: "I am football again.",                   ok: false, fb: "Almost! Say “You can play again soon.”" },
        { t: "Yes, I like cake and cats.",             ok: false, fb: "Cake and cats are nice! Now say: “You can play again soon.”" } ] }
  ]
},
{
  name: "Ada – Lab Scientist", color: 0x5c7cfa, place: "hospital", x: 8, z: -15, minLv: 5,
  steps: [
    { say: "Hello! Look through the microscope. What can you see?",
      card: { w: "bacteria", pic: "🦠", ex: "Bacteria are very tiny." },
      q: { w: "What can you see?", pic: "🔬", ex: "What can you see?" },
      choices: [
        { t: "I can see some tiny bacteria.", ok: true,  fb: "Great observation! +10" },
        { t: "Microscope is see I.",          ok: false, fb: "Word order: “I can see some tiny bacteria.”" },
        { t: "Bacteria is a big cat.",        ok: false, fb: "Haha! Bacteria are tiny, not big cats :)" } ] },
    { say: "Bacteria can make you sick. How can we stop them?",
      card: { w: "wash your hands", pic: "🧼", ex: "Wash your hands with soap." },
      q: { w: "How can we stop germs?", pic: "🧼", ex: "How can we stop germs?" },
      choices: [
        { t: "We should wash our hands with soap.", ok: true,  fb: "Correct! Soap helps remove germs. +10" },
        { t: "We should play with bacteria.",       ok: false, fb: "Careful! Bacteria can make us sick. Try “wash our hands.”" },
        { t: "Hands are very big.",                 ok: false, fb: "They are! But how do we stop germs?" } ] },
    { say: "Good! Scientists also make vaccines. A vaccine helps your body fight germs.",
      card: { w: "vaccine", pic: "💉", ex: "A vaccine helps you stay healthy." },
      choices: [
        { t: "A vaccine helps my body fight germs.", ok: true,  fb: "Excellent science! +10" },
        { t: "Vaccine is my body fight.",            ok: false, fb: "Word order: “A vaccine helps my body fight germs.”" },
        { t: "A vaccine is a cold pizza.",           ok: false, fb: "Haha! Vaccines are medicine, not pizza." } ] }
  ]
},
{
  name: "Hana – Visitor", color: 0xc2255c, place: "hospital", x: 6, z: 12,
  steps: [
    { say: "Excuse me! Where is the children’s ward?",
      card: { w: "ward", pic: "🛏️", ex: "The ward is at the back, on the left." },
      q: { w: "Where is the ward?", pic: "🛏️", ex: "Where is the ward, please?" },
      choices: [
        { t: "It’s at the back, on the left.", ok: true,  fb: "Clear directions! +10" },
        { t: "Back left it at is.",  ok: false, fb: "Word order: “It’s at the back, on the left.”" },
        { t: "I am a nurse!",             ok: false, fb: "Haha! You are a visitor :) Try “It’s at the back, on the left.”" } ] },
    { say: "Thank you! Is it far from here?",
      card: { w: "not far", pic: "🚶", ex: "It’s not far from here." },
      choices: [
        { t: "No, it’s not far. Just go straight.", ok: true,  fb: "Helpful! +10" },
        { t: "Far, far, I like stairs.",            ok: false, fb: "Ha! Try “No, it’s not far.”" },
        { t: "Yes, the stairs are my friend.",      ok: false, fb: "Friendly stairs! But they asked how far. Try “It’s not far.”" } ] },
    { say: "Thank you! We are waiting for our turn.",
      card: { w: "our turn", pic: "🙋", ex: "It’s our turn now!" },
      choices: [
        { t: "Sure! I hope it’s your turn soon.", ok: true,  fb: "Kind words! +10" },
        { t: "Our turn I am.",                    ok: false, fb: "Word order: “It’s our turn now!”" },
        { t: "Yes, I like turns on the bus.",     ok: false, fb: "Buses are fun! Try “I hope it’s your turn soon.”" } ] }
  ]
},
/* ----- Verse School (school) ----- */
{
  name: "Mr. Carter – Science Teacher", color: 0x0ca678, place: "school", x: -11, z: -7,
  steps: [
    { say: "Hello, class! Today we will learn about magnets. Are you ready?",
      card: { w: "magnet", pic: "🧲", ex: "This magnet picks up nails." },
      q: { w: "Are you ready?", pic: "🙋", ex: "Are you ready for science?" },
      choices: [
        { t: "Yes, I’m ready!",        ok: true,  fb: "Great energy! +10" },
        { t: "I ready am.",            ok: false, fb: "Word order: “I’m ready!” is easy." },
        { t: "Magnets are my pets!",   ok: false, fb: "Haha, pets! Try: “Yes, I’m ready!”" } ] },
    { say: "A magnet pulls metal. Can it pull a paper clip?",
      card: { w: "pull", pic: "🧲", ex: "A magnet can pull metal." },
      choices: [
        { t: "Yes, it can pull a paper clip.", ok: true,  fb: "Correct! Metal sticks to magnets. +10" },
        { t: "Yes, magnet can paper pull.",    ok: false, fb: "Word order: “Yes, it can pull a paper clip.”" },
        { t: "Paper clip is very red.",        ok: false, fb: "Red is nice! But the question is: can the magnet pull it?" } ] },
    { say: "Excellent! Now tell me, what did the magnet do?",
      card: { w: "stuck to", pic: "📎", ex: "The paper clip is stuck to the magnet." },
      q: { w: "What did it do?", pic: "🔍", ex: "What did the magnet do?" },
      choices: [
        { t: "The paper clip stuck to the magnet.",   ok: true,  fb: "Perfect past tense! +10" },
        { t: "Clip magnet to stuck.",           ok: false, fb: "Word order: “The paper clip stuck to the magnet.”" },
        { t: "The magnet is a nail, I think.",  ok: false, fb: "Ha! A magnet is not a nail. Try “stuck to”." } ] }
  ]
},
{
  name: "Ruby – Art Teacher", color: 0xd6336c, place: "school", x: 11, z: -7,
  steps: [
    { say: "Hi! Do you like painting or music?",
      card: { w: "I like to paint.", pic: "🎨", ex: "I like to paint pictures." },
      q: { w: "Painting or music?", pic: "🎵", ex: "Do you like painting or music?" },
      choices: [
        { t: "I like to paint pictures.", ok: true,  fb: "Lovely! +10" },
        { t: "Paint is like I.",          ok: false, fb: "Word order: “I like to paint pictures.”" },
        { t: "Yes, music is my brother.", ok: false, fb: "Fun idea! But tell me: “I like to paint pictures.”" } ] },
    { say: "Good! Let’s mix colours. What do you want to make?",
      card: { w: "mix colours", pic: "🎨", ex: "Let’s mix colours together." },
      choices: [
        { t: "I want to make green.", ok: true,  fb: "Nice! Blue and yellow make green. +10" },
        { t: "Colour is mix me.",     ok: false, fb: "Word order: “I want to make green.”" },
        { t: "Paint is my dog!",      ok: false, fb: "Ha! Dogs and paint... Try “I want to make green.”" } ] },
    { say: "Wonderful! Can you play the guitar?",
      card: { w: "guitar", pic: "🎸", ex: "I can play the guitar." },
      q: { w: "Can you play…?", pic: "🎸", ex: "Can you play the guitar?" },
      choices: [
        { t: "No, I can’t. But I can sing a song!", ok: true,  fb: "Great! Singing counts too. +10" },
        { t: "Yes, I can guitar play.",             ok: false, fb: "Word order: “I can play the guitar.”" },
        { t: "Guitar is a big cake.",               ok: false, fb: "Haha! Guitars make music, not cake :)" } ] }
  ]
},
{
  name: "Ethan – Student", color: 0x3b5bdb, place: "school", x: -11, z: 9,
  steps: [
    { say: "Oh no! I forgot my homework. What should I do?",
      card: { w: "I forgot…", pic: "😵", ex: "I forgot my homework today." },
      q: { w: "What should I do?", pic: "🤔", ex: "What should I do?" },
      choices: [
        { t: "Don’t worry. Ask the teacher.", ok: true,  fb: "Kind advice! +10" },
        { t: "Homework is you forgot I.",     ok: false, fb: "Word order: “I forgot my homework.”" },
        { t: "Homework is a big cake.",       ok: false, fb: "Ha! Homework is not cake. Try: “Don’t worry.”" } ] },
    { say: "Thank you! Do you want to play tag at break time?",
      card: { w: "play tag", pic: "🏃", ex: "Let’s play tag at break time." },
      choices: [
        { t: "Yes, let’s play tag at break time!", ok: true,  fb: "Fun! +10" },
        { t: "Tag is play, yes, I.",               ok: false, fb: "Word order: “Yes, let’s play tag!”" },
        { t: "No, I am a tag.",                    ok: false, fb: "Ha! You are a student :) Try “Yes, let’s play tag!”" } ] },
    { say: "Great! See you at break. Bring your ball!",
      card: { w: "See you at break", pic: "⏰", ex: "See you at break!" },
      choices: [
        { t: "OK! See you at break time.", ok: true,  fb: "Perfect! +10" },
        { t: "See break you at time.",     ok: false, fb: "Word order: “See you at break time.”" },
        { t: "Ball is my bag, bye.",       ok: false, fb: "Ha! Try: “OK! See you at break time.”" } ] }
  ]
},
{
  name: "Mrs. Bich – Canteen Lady", color: 0xf08c00, place: "school", x: 11, z: 9, minLv: 5,
  steps: [
    { say: "Hello! Would you like soup or rice today?",
      card: { w: "I’d prefer…", pic: "🍲", ex: "I’d prefer the soup, please." },
      q: { w: "Soup or rice?", pic: "🍚", ex: "Would you prefer soup or rice?" },
      choices: [
        { t: "I’d prefer the soup, please.", ok: true,  fb: "Excellent! Polite and clear. +10" },
        { t: "Soup is my prefer.",           ok: false, fb: "Word order: “I’d prefer the soup.”" },
        { t: "I am soup hot.",               ok: false, fb: "Almost! Say “I’d prefer the soup.”" } ] },
    { say: "Good choice! That’s five thousand dong. Would you like a drink too?",
      card: { w: "I’ll have…", pic: "🥤", ex: "I’ll have a juice, please." },
      choices: [
        { t: "I’ll have a juice, please.", ok: true,  fb: "Great! +10" },
        { t: "Juice have I please will.",  ok: false, fb: "Word order: “I’ll have a juice, please.”" },
        { t: "No, juice is for my shoes.", ok: false, fb: "Haha! Shoes don’t drink juice. Try “I’ll have a juice, please.”" } ] },
    { say: "Here you are. Be careful, the soup is hot!",
      card: { w: "be careful", pic: "⚠️", ex: "Be careful, it’s hot!" },
      q: { w: "Is it hot?", pic: "🌡️", ex: "Is the soup hot?" },
      choices: [
        { t: "Thank you! I’ll be careful.", ok: true,  fb: "Sensible! Hot soup needs care. +10" },
        { t: "Careful is me be.",           ok: false, fb: "Word order: “I’ll be careful.”" },
        { t: "Hot soup is my friend, yes.", ok: false, fb: "Soup is not a friend! Try “I’ll be careful.”" } ] }
  ]
},
/* ----- Banh Mi Bakery (bakery) ----- */
{
  name: "Finn – Baker Helper", color: 0xe8590c, place: "bakery", x: -6.5, z: -16,
  steps: [
    { say: "Hi! I make the bread here. Would you like a warm roll?",
      card: { w: "I’d like a roll.", pic: "🥖", ex: "I’d like a warm roll, please." },
      q: { w: "Would you like a roll?", pic: "🥯", ex: "Would you like a warm roll?" },
      choices: [
        { t: "Yes, I’d like a warm roll, please.", ok: true,  fb: "Yummy! Great order. +10" },
        { t: "Roll warm I like a, yes.",          ok: false, fb: "Word order: “I’d like a warm roll, please.”" },
        { t: "Yes, I am a roll.",                 ok: false, fb: "Haha! You are not bread :) Try “I’d like a warm roll.”" } ] },
    { say: "Here it is! The bread came out of the oven this morning.",
      card: { w: "came out of the oven", pic: "🔥", ex: "The bread came out of the oven." },
      q: { w: "Where did the bread come from?", pic: "❓", ex: "Where did the bread come from?" },
      choices: [
        { t: "It came out of the oven this morning.", ok: true,  fb: "Correct! Past tense: came. +10" },
        { t: "Bread is oven of the this came.",       ok: false, fb: "Word order: “It came out of the oven.”" },
        { t: "The bread is a big blue hat.",          ok: false, fb: "Ha! Bread is not a hat :) Try “It came out of the oven.”" } ] },
    { say: "Can you help me? Please put the bread on the shelf.",
      card: { w: "I’ll put it on the shelf.", pic: "🥖", ex: "I’ll put it on the shelf now." },
      choices: [
        { t: "OK! I’ll put it on the shelf.", ok: true,  fb: "Thank you! Very helpful. +10" },
        { t: "Shelf is put I on the it.",     ok: false, fb: "Word order: “I’ll put it on the shelf.”" },
        { t: "Yes, I can sing the shelf.",    ok: false, fb: "Singing is nice, but first the bread! Try “I’ll put it on the shelf.”" } ] }
  ]
},
{
  name: "Grandma Tam – Customer", color: 0x9c36b5, place: "bakery", x: 6.5, z: -2,
  steps: [
    { say: "Excuse me, how much is the cake? It looks lovely!",
      card: { w: "twenty thousand dong", pic: "💰", ex: "It’s twenty thousand dong." },
      q: { w: "How much is it?", pic: "💰", ex: "How much is the cake?" },
      choices: [
        { t: "It’s twenty thousand dong.", ok: true,  fb: "Correct! Say the number, then “dong”. +10" },
        { t: "Thousand twenty dong it’s.", ok: false, fb: "Word order: “It’s twenty thousand dong.”" },
        { t: "The cake is very old.",      ok: false, fb: "Ha! Cakes here are fresh :) Try “It’s twenty thousand dong.”" } ] },
    { say: "Do you like sweet cakes? I love the strawberry tart!",
      card: { w: "I like sweet cakes.", pic: "🍓", ex: "I like sweet cakes very much." },
      choices: [
        { t: "Yes, I like sweet cakes very much!", ok: true,  fb: "Lovely! Sweet things make me happy too. +10" },
        { t: "Yes, I like cakes sweet very much.", ok: false, fb: "Almost! Put the adjective first: “sweet cakes”." },
        { t: "Yes, I am a strawberry tart.",       ok: false, fb: "Haha! You are not a tart :) Try “I like sweet cakes.”" } ] },
    { say: "I will make a cake tomorrow. Will you come to my party?",
      card: { w: "I will come.", pic: "🎉", ex: "Yes, I will come to your party." },
      choices: [
        { t: "Yes, I will come to your party!", ok: true,  fb: "Lovely! will + verb. +10" },
        { t: "Party will I come to yes your.",  ok: false, fb: "Word order: “Yes, I will come to your party.”" },
        { t: "Yes, I can cake the party.",      ok: false, fb: "Almost! Say “I will come to your party.”" } ] }
  ]
},
{
  name: "Lucy – Tourist", color: 0x5f3dc4, place: "bakery", x: -6.5, z: 1,
  steps: [
    { say: "Hi! Do you know what this bread is called?",
      card: { w: "It’s called banh mi.", pic: "🥖", ex: "It’s called banh mi. It’s tasty!" },
      q: { w: "What is it called?", pic: "❓", ex: "What is this bread called?" },
      choices: [
        { t: "It’s called banh mi. It’s tasty!", ok: true,  fb: "Yes! Banh mi is a Vietnamese sandwich. +10" },
        { t: "Called it banh mi is.",            ok: false, fb: "Word order: “It’s called banh mi.”" },
        { t: "Bread is a green dog, I think.",   ok: false, fb: "Haha! Dogs don’t make bread :) Try “It’s called banh mi.”" } ] },
    { say: "I’m hungry! What do you recommend for lunch?",
      card: { w: "I suggest…", pic: "⭐", ex: "I suggest the banh mi. It’s delicious!" },
      choices: [
        { t: "I recommend the banh mi. It’s delicious!", ok: true,  fb: "Great advice! +10" },
        { t: "Recommend the is I bread banh.",          ok: false, fb: "Word order: “I recommend the banh mi.”" },
        { t: "Lunch is my big yellow car.",             ok: false, fb: "Ha! Lunch is not a car :) Try “I recommend the banh mi.”" } ] },
    { say: "Did you eat bread for breakfast yesterday?",
      card: { w: "I ate bread.", pic: "🍞", ex: "I ate bread for breakfast." },
      choices: [
        { t: "Yes, I ate bread for breakfast.", ok: true,  fb: "Great! Past tense: ate. +10" },
        { t: "Breakfast is eat I bread yes.",   ok: false, fb: "Word order: “I ate bread for breakfast.”" },
        { t: "Yesterday I am a red bicycle.",   ok: false, fb: "Haha! Bicycles don’t eat bread :) Try “I ate bread.”" } ] }
  ]
},
{
  name: "Mrs. Wendy – Shopper", color: 0xd6336c, place: "bakery", x: 5, z: 10, minLv: 5,
  steps: [
    { say: "Hi! My son wants cake. Should I buy bread instead?",
      card: { w: "I think you should…", pic: "🤔", ex: "I think you should buy bread." },
      q: { w: "Cake or bread?", pic: "🍰", ex: "Should I buy cake or bread?" },
      choices: [
        { t: "I think you should buy bread, because it’s healthier.", ok: true,  fb: "Excellent! A clear reason with “because”. +10" },
        { t: "Bread should buy you I think.",                          ok: false, fb: "Word order: “I think you should buy bread.”" },
        { t: "Cake is my son, yes.",                                   ok: false, fb: "Haha! Your son is not a cake :) Try “I think you should…”" } ] },
    { say: "Good idea! Which one is more filling: the banh mi or the roll?",
      card: { w: "is more filling than", pic: "⚖️", ex: "The banh mi is more filling than the roll." },
      choices: [
        { t: "The banh mi is more filling than the roll.", ok: true,  fb: "Great comparison! +10" },
        { t: "Filling more banh mi is than the roll.",     ok: false, fb: "Word order: “The banh mi is more filling than the roll.”" },
        { t: "Roll is my car, it is very fast.",           ok: false, fb: "Ha! Rolls are not cars :) Try “…more filling than the roll.”" } ] },
    { say: "I’ll take the bread now. What will you do after this?",
      card: { w: "I will go to the park.", pic: "🌳", ex: "I will go to the park with my son." },
      choices: [
        { t: "I will go to the park with my son.", ok: true,  fb: "Lovely plan! will + verb. +10" },
        { t: "Park will go I to the my son.",       ok: false, fb: "Word order: “I will go to the park.”" },
        { t: "I will eat the park, yes.",           ok: false, fb: "Ha! Parks are not for eating :) Try “I will go to the park.”" } ] }
  ]
},
/* ----- Pho Corner (restaurant) ----- */
{
  name: "Trang – Waiter", color: 0xc92a2a, place: "restaurant", x: -5, z: -2,
  steps: [
    { say: "Hi! Welcome to Pho Corner! How many people today?",
      card: { w: "Two people, please.", pic: "🍽️", ex: "Two people, please. Thank you." },
      q: { w: "How many people?", pic: "👥", ex: "How many people are there?" },
      choices: [
        { t: "A table for two, please.",    ok: true,  fb: "Great! Short and polite. +10" },
        { t: "Two table is please for me.", ok: false, fb: "Word order: “A table for two, please.”" },
        { t: "Yes, I am a table.",          ok: false, fb: "Haha! You are not a table :) Try “A table for two, please.”" } ] },
    { say: "Here is the menu. Do you want pho or fried rice?",
      card: { w: "I’d like the pho.", pic: "🍜", ex: "I’d like the pho, please." },
      q: { w: "Pho or fried rice?", pic: "🍜", ex: "Do you want pho or fried rice?" },
      choices: [
        { t: "I’d like the pho, please.", ok: true,  fb: "Yummy choice! +10" },
        { t: "Pho like I please would.",  ok: false, fb: "Word order: “I’d like the pho, please.”" },
        { t: "Fried rice is my cat.",     ok: false, fb: "Ha! Cats don’t eat fried rice :) Try “I’d like the pho.”" } ] },
    { say: "Your pho is ready! Be careful, the bowl is hot.",
      card: { w: "It smells good!", pic: "👃", ex: "It smells good! Thank you." },
      choices: [
        { t: "It smells good! Thank you very much.", ok: true,  fb: "Yes! Polite and happy. +10" },
        { t: "Good smell is it, bowl hot me.",       ok: false, fb: "Word order: “It smells good!”" },
        { t: "Bowl is my friend, yes.",              ok: false, fb: "Ha! A bowl is not a friend :) Try “It smells good!”" } ] }
  ]
},

{
  name: "Emma – Tourist", color: 0xf08c00, place: "restaurant", x: -5, z: 4,
  steps: [
    { say: "Hi! Is this soup spicy? I don’t like chilli.",
      card: { w: "It isn’t very spicy.", pic: "🌶️", ex: "No, it isn’t very spicy. Try it!" },
      q: { w: "Is it spicy?", pic: "🌶️", ex: "Is this soup spicy?" },
      choices: [
        { t: "No, it isn’t very spicy. Try it!", ok: true,  fb: "Good! Friendly and clear. +10" },
        { t: "Not spicy very it is, no.",        ok: false, fb: "Word order: “No, it isn’t very spicy.”" },
        { t: "Soup is blue, my friend.",         ok: false, fb: "Ha! The soup is not blue :) Try “No, it isn’t very spicy.”" } ] },
    { say: "What is in pho? I can see noodles and meat!",
      card: { w: "beef and noodles", pic: "🍜", ex: "Pho has beef and noodles." },
      choices: [
        { t: "Pho has beef and noodles in it.", ok: true,  fb: "Yes! That’s pho. +10" },
        { t: "Beef has pho and noodles me.",    ok: false, fb: "Word order: “Pho has beef and noodles.”" },
        { t: "Pho is a red shoe, I think.",     ok: false, fb: "Ha! Pho is soup, not shoes :) Try “Pho has beef and noodles.”" } ] },
    { say: "Can I take a photo of the lantern? It’s so pretty!",
      card: { w: "Yes, you can.", pic: "📷", ex: "Yes, you can take a photo." },
      choices: [
        { t: "Yes, you can take a photo. Enjoy!", ok: true,  fb: "Nice! Enjoy your visit. +10" },
        { t: "Photo can lantern you yes take.",   ok: false, fb: "Word order: “Yes, you can take a photo.”" },
        { t: "No, lantern is my cat.",            ok: false, fb: "Haha! Lanterns are not cats :) Try “Yes, you can.”" } ] }
  ]
},
{
  name: "Mr. Dat – Food Critic", color: 0x495057, place: "restaurant", x: 5, z: 4, minLv: 5,
  steps: [
    { say: "This pho is better than yesterday’s, I think. Do you agree?",
      card: { w: "I agree, because…", pic: "👍", ex: "I agree, because the broth is tastier." },
      q: { w: "Do you agree?", pic: "🤔", ex: "Do you agree with me?" },
      choices: [
        { t: "I agree, because the broth is tastier.", ok: true,  fb: "Excellent! A clear reason with “because”. +10" },
        { t: "Better is agree I, because soup.",       ok: false, fb: "Word order: “I agree, because the broth is tastier.”" },
        { t: "Yesterday is my cat, yes.",              ok: false, fb: "Haha! Cats don’t eat pho :) Try “I agree, because…”" } ] },
    { say: "Which is more delicious: spring rolls or soup?",
      card: { w: "more delicious than", pic: "⚖️", ex: "Soup is more delicious than spring rolls." },
      q: { w: "Which is more delicious?", pic: "⚖️", ex: "Which is more delicious, spring rolls or soup?" },
      choices: [
        { t: "I think soup is more delicious than spring rolls.", ok: true,  fb: "Great comparison! +10" },
        { t: "Soup more delicious is than rolls I.",               ok: false, fb: "Word order: “Soup is more delicious than spring rolls.”" },
        { t: "Spring rolls are hungry bicycles.",                  ok: false, fb: "Ha! Rolls are not bicycles :) Try “…more delicious than…”" } ] },
    { say: "I will write a review tomorrow. Will you come back soon?",
      card: { w: "I will come back.", pic: "🔁", ex: "Yes, I will come back soon." },
      choices: [
        { t: "Yes, I will come back soon, because it’s great!", ok: true,  fb: "Lovely! will + verb. +10" },
        { t: "Back come will I soon yes.",                       ok: false, fb: "Word order: “Yes, I will come back soon.”" },
        { t: "Review is a big elephant.",                        ok: false, fb: "Ha! Reviews are not elephants :) Try “Yes, I will come back.”" } ] }
  ]
},
/* ----- Shop 24h (supermarket) ----- */
{
  name: "Hannah – Shop Assistant", color: 0x2f9e44, place: "supermarket", x: 3.5, z: -9.5,
  steps: [
    { say: "Hello! Can I help you? We have fresh fruit today.",
      card: { w: "Can I have an apple?", pic: "🍎", ex: "Can I have an apple, please?" },
      q: { w: "Can I help you?", pic: "🙋", ex: "Can I help you?" },
      choices: [
        { t: "Yes, please. Can I have an apple?", ok: true,  fb: "Polite and clear! +10" },
        { t: "Apple is have I can yes.",          ok: false, fb: "Word order: “Can I have an apple?”" },
        { t: "I am an apple, thank you.",         ok: false, fb: "Haha! You are not a fruit :) Try “Can I have an apple?”" } ] },
    { say: "A plastic bag costs one thousand dong. Do you want one?",
      card: { w: "No, thank you.", pic: "👜", ex: "No, thank you. I have a bag." },
      choices: [
        { t: "No, thank you. I have a bag.", ok: true,  fb: "Good! Saving bags is great. +10" },
        { t: "Bag thank you no have I.",     ok: false, fb: "Word order: “No, thank you. I have a bag.”" },
        { t: "Yes, I am a plastic bag.",     ok: false, fb: "Haha! Bags don’t talk :) Try “No, thank you.”" } ] },
    { say: "Your total is fifty thousand dong. Can you pay now?",
      card: { w: "Here is the money.", pic: "💵", ex: "Here is the money, thank you." },
      choices: [
        { t: "Here is the money. Thank you!", ok: true,  fb: "Perfect! Money first, then thanks. +10" },
        { t: "Money is the here, thank you.", ok: false, fb: "Word order: “Here is the money.”" },
        { t: "Fifty thousand is my dog.",     ok: false, fb: "Haha! Dogs don’t pay :) Try “Here is the money.”" } ] }
  ]
},
{
  name: "Billy – Kid Shopper", color: 0xf59f00, place: "supermarket", x: -3.5, z: -4.5,
  steps: [
    { say: "Hi! I love snacks! What is your favourite snack?",
      card: { w: "My favourite snack is…", pic: "🍿", ex: "My favourite snack is popcorn." },
      q: { w: "Favourite snack?", pic: "🍿", ex: "What is your favourite snack?" },
      choices: [
        { t: "My favourite snack is popcorn. And you?", ok: true,  fb: "Yum! A friendly question back. +10" },
        { t: "Snack favourite is popcorn my.",          ok: false, fb: "Word order: “My favourite snack is popcorn.”" },
        { t: "I am a snack, I think.",                  ok: false, fb: "Haha! You are a friend, not a snack :) Try “My favourite snack is…”" } ] },
    { say: "I have ten thousand dong. Is it enough for a soda?",
      card: { w: "Yes, it’s enough.", pic: "✅", ex: "Yes, it’s enough for a soda." },
      choices: [
        { t: "Yes, it’s enough for a soda!", ok: true,  fb: "Great counting! +10" },
        { t: "Enough it’s yes soda a for.",  ok: false, fb: "Word order: “Yes, it’s enough for a soda.”" },
        { t: "No, soda is my shoes.",        ok: false, fb: "Haha! Shoes don’t drink soda :) Try “Yes, it’s enough.”" } ] },
    { say: "I drank a soda after school. Did you drink water yesterday?",
      card: { w: "I drank water.", pic: "💧", ex: "I drank water yesterday after school." },
      choices: [
        { t: "Yes, I drank water yesterday after school.", ok: true,  fb: "Great! Past tense: drank. +10" },
        { t: "Water drank yesterday I after yes.",          ok: false, fb: "Word order: “I drank water yesterday.”" },
        { t: "Yesterday water is my bicycle.",              ok: false, fb: "Ha! Water is not a bicycle :) Try “I drank water.”" } ] }
  ]
},
{
  name: "Ryan – Tourist", color: 0x1c7ed6, place: "supermarket", x: -7.5, z: 7,
  steps: [
    { say: "Excuse me! Where are the cold drinks?",
      card: { w: "in the fridge", pic: "🧊", ex: "The cold drinks are in the fridge." },
      q: { w: "Where are the drinks?", pic: "❓", ex: "Where are the cold drinks?" },
      choices: [
        { t: "They’re in the fridge, over there.", ok: true,  fb: "Correct! Use “in the fridge”. +10" },
        { t: "Fridge in drinks cold the are.",     ok: false, fb: "Word order: “They’re in the fridge.”" },
        { t: "Drinks are very tall, I think.",     ok: false, fb: "Ha! Drinks are not tall :) Try “They’re in the fridge.”" } ] },
    { say: "Thanks! Is the orange juice fresh today?",
      card: { w: "Yes, it’s fresh.", pic: "🍊", ex: "Yes, it’s very fresh today." },
      choices: [
        { t: "Yes, it’s very fresh today!", ok: true,  fb: "Great! Short and clear. +10" },
        { t: "Fresh is very it yes today.", ok: false, fb: "Word order: “Yes, it’s very fresh today.”" },
        { t: "Juice is a fresh bicycle.",   ok: false, fb: "Ha! Juice is not a bicycle :) Try “Yes, it’s very fresh.”" } ] },
    { say: "I will buy two bottles. Can you help me carry them?",
      card: { w: "I can help you.", pic: "🤝", ex: "Yes, I can help you carry them." },
      choices: [
        { t: "Yes, I can help you carry them.", ok: true,  fb: "Kind! can + verb. +10" },
        { t: "Help can I you carry yes them.",  ok: false, fb: "Word order: “Yes, I can help you carry them.”" },
        { t: "Bottles can fly to the moon.",    ok: false, fb: "Ha! Bottles can’t fly :) Try “Yes, I can help you.”" } ] }
  ]
},
{
  name: "Mr. Mark – Dad Shopper", color: 0x099268, place: "supermarket", x: 7, z: 10, minLv: 5,
  steps: [
    { say: "My daughter wants snacks. Which is healthier: crisps or fruit?",
      card: { w: "is healthier than", pic: "🥗", ex: "Fruit is healthier than crisps." },
      q: { w: "Which is healthier?", pic: "🥗", ex: "Which is healthier, crisps or fruit?" },
      choices: [
        { t: "I think fruit is healthier, because it’s natural.", ok: true,  fb: "Excellent! A clear reason with “because”. +10" },
        { t: "Healthier fruit is than crisps I.",                 ok: false, fb: "Word order: “Fruit is healthier than crisps.”" },
        { t: "Crisps are my shoes, I think.",                     ok: false, fb: "Ha! Shoes are not snacks :) Try “Fruit is healthier…”" } ] },
    { say: "Okay, I’ll buy fruit. Should I buy mangoes or grapes?",
      card: { w: "You should buy mangoes.", pic: "🥭", ex: "You should buy mangoes, because they’re sweet." },
      choices: [
        { t: "You should buy mangoes, because they’re sweet.", ok: true,  fb: "Good advice! should + verb. +10" },
        { t: "Mangoes should buy you, because sweet.",          ok: false, fb: "Word order: “You should buy mangoes.”" },
        { t: "Grapes are a loud drum, I think.",                ok: false, fb: "Ha! Grapes are not drums :) Try “You should buy mangoes.”" } ] },
    { say: "What will you do after the shop? Maybe you will go home.",
      card: { w: "I will go home.", pic: "🏠", ex: "I will go home and eat dinner." },
      choices: [
        { t: "I will go home and eat dinner with my family.", ok: true,  fb: "Lovely plan! will + verb. +10" },
        { t: "Home will I go and dinner eat.",                ok: false, fb: "Word order: “I will go home and eat dinner.”" },
        { t: "Dinner is my pencil, yes.",                     ok: false, fb: "Ha! Pencils don’t eat dinner :) Try “I will go home.”" } ] }
  ]
},
/* ----- Green Cross Pharmacy (pharmacy) ----- */
{
  name: "Penny – Pharmacy Helper", color: 0x0b7285, place: "pharmacy", x: 0, z: -2.4,
  steps: [
    { say: "Hello! I work inside this round counter. How can I help you?",
      card: { w: "I have a sore throat.", pic: "🤒", ex: "I have a sore throat today." },
      q: { w: "How can I help?", pic: "🙋", ex: "How can I help you today?" },
      choices: [
        { t: "I have a sore throat today.", ok: true,  fb: "Great! Clear and short. +10" },
        { t: "Throat sore I have a today.", ok: false, fb: "Word order: “I have a sore throat today.”" },
        { t: "I am a sore pharmacist.",     ok: false, fb: "Haha! You are not a pharmacist :) Try “I have a sore throat.”" } ] },
    { say: "Ask a grown-up or the pharmacist before you take medicine. OK?",
      card: { w: "I will tell my mum.", pic: "👩", ex: "Yes, I will tell my mum first." },
      choices: [
        { t: "Yes, I will tell my mum first.", ok: true,  fb: "Very wise! Safety first. +10" },
        { t: "Mum first tell I will yes.",     ok: false, fb: "Word order: “Yes, I will tell my mum first.”" },
        { t: "Medicine is a big blue cloud.",  ok: false, fb: "Ha! Medicine is not a cloud :) Try “I will tell my mum.”" } ] },
    { say: "We have plasters and gauze on the shelf. What do you need?",
      card: { w: "I need a plaster.", pic: "🩹", ex: "I need a plaster for my knee." },
      choices: [
        { t: "I need a plaster for my knee, please.", ok: true,  fb: "Great! Short and clear. +10" },
        { t: "Plaster need I a knee for.",            ok: false, fb: "Word order: “I need a plaster for my knee.”" },
        { t: "Knee is my plaster, I think.",          ok: false, fb: "Ha! A knee is not a plaster :) Try “I need a plaster.”" } ] }
  ]
},
{
  name: "Timmy – Little Patient", color: 0xe03131, place: "pharmacy", x: -6, z: 6,
  steps: [
    { say: "Ouch! I fell down. My knee hurts!",
      card: { w: "Don’t worry.", pic: "😊", ex: "Don’t worry. Let’s clean it first." },
      q: { w: "Does it hurt?", pic: "❓", ex: "Does your knee hurt?" },
      choices: [
        { t: "Don’t worry. Let’s clean it first.", ok: true,  fb: "Kind words! +10" },
        { t: "Worry clean is knee, don’t.",       ok: false, fb: "Word order: “Don’t worry. Let’s clean it first.”" },
        { t: "Your knee is a big mountain!",      ok: false, fb: "Ha! A knee is not a mountain :) Try “Don’t worry.”" } ] },
    { say: "Can you give me a plaster? Please!",
      card: { w: "Here is a plaster.", pic: "🩹", ex: "Here is a plaster for you." },
      choices: [
        { t: "Here is a plaster for you.",  ok: true,  fb: "Thank you for helping! +10" },
        { t: "Plaster is you here, a for.", ok: false, fb: "Word order: “Here is a plaster for you.”" },
        { t: "Plasters are people, yes!",   ok: false, fb: "Haha! Plasters are not people :) Try “Here is a plaster.”" } ] },
    { say: "Thank you! I fell yesterday too. Did you fall before?",
      card: { w: "I fell off my bike.", pic: "🚲", ex: "I fell off my bike yesterday." },
      choices: [
        { t: "Yes, I fell off my bike yesterday.", ok: true,  fb: "Great! Past tense: fell. +10" },
        { t: "Bike off fell yesterday my I.",      ok: false, fb: "Word order: “I fell off my bike yesterday.”" },
        { t: "Yes, my bike is a big fish.",        ok: false, fb: "Ha! Bikes are not fish :) Try “I fell off my bike.”" } ] }
  ]
},
{
  name: "Grandpa Thanh – Customer", color: 0x868e96, place: "pharmacy", x: 6, z: -12,
  steps: [
    { say: "Good morning! I feel tired. What should I do?",
      card: { w: "You should rest.", pic: "😴", ex: "You should drink water and rest." },
      q: { w: "What should I do?", pic: "🤔", ex: "What should I do when I feel tired?" },
      choices: [
        { t: "You should drink water and rest a little.", ok: true,  fb: "Good advice! should + verb. +10" },
        { t: "Water should drink you tired, yes.",         ok: false, fb: "Word order: “You should drink water and rest.”" },
        { t: "Tired is a big yellow boat.",                ok: false, fb: "Ha! Tired is a feeling, not a boat :) Try “You should…”" } ] },
    { say: "Can you read this label for me? It’s too small.",
      card: { w: "It says…", pic: "🔍", ex: "It says: take one tablet a day." },
      choices: [
        { t: "Yes, it says: take one tablet a day.", ok: true,  fb: "Good reading! Ask a pharmacist if unsure. +10" },
        { t: "Tablet day one take a, it says.",       ok: false, fb: "Word order: “It says: take one tablet a day.”" },
        { t: "The label is a red bird.",             ok: false, fb: "Ha! Labels are not birds :) Try “Yes, it says…”" } ] },
    { say: "Thank you! I’ll buy it tomorrow. Will you come with me?",
      card: { w: "I will come with you.", pic: "🤝", ex: "Yes, I will come with you." },
      choices: [
        { t: "Yes, I will come with you tomorrow!", ok: true,  fb: "Lovely! will + verb. +10" },
        { t: "Come with you will I yes, tomorrow.", ok: false, fb: "Word order: “Yes, I will come with you.”" },
        { t: "Tomorrow is my dinosaur, I think.",   ok: false, fb: "Ha! Dinosaurs are not days :) Try “Yes, I will come with you.”" } ] }
  ]
},
{
  name: "Mrs. Susan – Mum Shopper", color: 0xae3ec9, place: "pharmacy", x: 6, z: 6, minLv: 5,
  steps: [
    { say: "My son has a cold. Should I ask the pharmacist first?",
      card: { w: "You should ask the pharmacist.", pic: "💬", ex: "You should ask the pharmacist first, because children need care." },
      q: { w: "What should I do?", pic: "❓", ex: "What should I do for my son?" },
      choices: [
        { t: "Yes, you should ask the pharmacist, because children need care.", ok: true,  fb: "Excellent! Safety first, with a reason. +10" },
        { t: "Pharmacist should ask you, because son.",                           ok: false, fb: "Word order: “You should ask the pharmacist.”" },
        { t: "Cold is a big red banana.",                                         ok: false, fb: "Ha! A cold is not a banana :) Try “You should ask the pharmacist.”" } ] },
    { say: "Which is easier for him to take: syrup or pills?",
      card: { w: "is easier than", pic: "🧴", ex: "Syrup is easier than pills." },
      q: { w: "Which is easier?", pic: "🧴", ex: "Which is easier, syrup or pills?" },
      choices: [
        { t: "I think syrup is easier, because children like it.", ok: true,  fb: "Good comparison and reason! +10" },
        { t: "Easier syrup is than pills I.",                       ok: false, fb: "Word order: “Syrup is easier than pills.”" },
        { t: "Pills are my green shoes.",                           ok: false, fb: "Ha! Pills are not shoes :) Try “Syrup is easier…”" } ] },
    { say: "Thank you for helping! I’ll come back tomorrow. Will you be here?",
      card: { w: "Yes, I will be here.", pic: "😊", ex: "Yes, I will be here tomorrow." },
      choices: [
        { t: "Yes, I will be here tomorrow. See you!", ok: true,  fb: "Nice! See you soon. +10" },
        { t: "Here be will I tomorrow, yes.",          ok: false, fb: "Word order: “Yes, I will be here tomorrow.”" },
        { t: "Tomorrow is a bear, I think.",           ok: false, fb: "Ha! Tomorrow is a day, not a bear :) Try “Yes, I will be here.”" } ] }
  ]
},
/* ----- Clothes Shop (clothes) ----- */
{
  name: "Zara – Shop Assistant", color: 0xf783ac, place: "clothes", x: -6, z: -10,
  steps: [
    { say: "Hello! Are you looking for a T-shirt or a jacket?",
      card: { w: "I’m looking for a jacket.", pic: "🧥", ex: "I’m looking for a jacket for winter." },
      q: { w: "What are you looking for?", pic: "🙋", ex: "What are you looking for today?" },
      choices: [
        { t: "I’m looking for a jacket, please.", ok: true,  fb: "Great! Clear and polite. +10" },
        { t: "Jacket looking I for am.",           ok: false, fb: "Word order: “I’m looking for a jacket.”" },
        { t: "A jacket is my big cat.",            ok: false, fb: "Ha! A jacket is not a cat :) Try “I’m looking for a jacket.”" } ] },
    { say: "Great! What size do you need? Small, medium or large?",
      card: { w: "I need a medium.", pic: "📏", ex: "I need a medium, please." },
      choices: [
        { t: "I need a medium, please.", ok: true,  fb: "Perfect! Sizes: small, medium, large. +10" },
        { t: "Medium need I a please.",  ok: false, fb: "Word order: “I need a medium, please.”" },
        { t: "Medium is my sweet dog.",  ok: false, fb: "Ha! Medium is a size, not a dog :) Try “I need a medium.”" } ] },
    { say: "Want to try it? The fitting room is at the back.",
      card: { w: "Can I try it on?", pic: "🪞", ex: "Can I try it on, please?" },
      choices: [
        { t: "Yes, can I try it on, please?", ok: true,  fb: "Yes, go ahead! Asking first is polite. +10" },
        { t: "Try on it I can, yes mirror.",  ok: false, fb: "Word order: “Can I try it on?”" },
        { t: "The fitting room is my blue cow.", ok: false, fb: "Ha! A fitting room is not a cow :) Try “Can I try it on?”" } ] }
  ]
},
{
  name: "Megan – Teen Shopper", color: 0xf06595, place: "clothes", x: 6, z: -10,
  steps: [
    { say: "This shirt is too big for me. What should I do?",
      card: { w: "Try a smaller size.", pic: "🔎", ex: "Try a smaller size, it might fit better." },
      q: { w: "What should I do?", pic: "🤔", ex: "What should I do when clothes are too big?" },
      choices: [
        { t: "Try a smaller size, it might fit better.", ok: true,  fb: "Good idea! A smaller size fits better. +10" },
        { t: "Smaller size a try, big me shirt.",        ok: false, fb: "Word order: “Try a smaller size.”" },
        { t: "Shirts are my green sandwich.",            ok: false, fb: "Ha! Shirts are not sandwiches :) Try “Try a smaller size.”" } ] },
    { say: "Thanks! Which colour do you like? Red, blue or white?",
      card: { w: "I like blue.", pic: "🔵", ex: "I like blue, because it’s cool." },
      q: { w: "Which colour?", pic: "🎨", ex: "Which colour do you like, blue or red?" },
      choices: [
        { t: "I like blue, because it’s cool.", ok: true,  fb: "Nice colour, and a good reason! +10" },
        { t: "Blue like I, cool because it’s.", ok: false, fb: "Word order: “I like blue, because it’s cool.”" },
        { t: "Colour is my pink bicycle.",      ok: false, fb: "Ha! A colour is not a bicycle :) Try “I like blue.”" } ] },
    { say: "Blue is cool! Will you buy a shirt too?",
      card: { w: "Yes, I will buy one.", pic: "🛍️", ex: "Yes, I will buy one for school." },
      choices: [
        { t: "Yes, I will buy one for school.", ok: true,  fb: "Lovely! will + verb. +10" },
        { t: "Buy one school will I for yes.",  ok: false, fb: "Word order: “Yes, I will buy one for school.”" },
        { t: "Shirts are a big purple moon.",   ok: false, fb: "Ha! Shirts are not moons :) Try “Yes, I will buy one.”" } ] }
  ]
},
{
  name: "Mr. Steve – Dad Shopper", color: 0x5c940d, place: "clothes", x: 10, z: 4,
  steps: [
    { say: "Excuse me! Where are the sandals? I need size five.",
      card: { w: "They’re on the shoe shelf.", pic: "👟", ex: "They’re on the shoe shelf, over there." },
      choices: [
        { t: "They’re on the shoe shelf, over there.", ok: true,  fb: "Yes! Easy to find. +10" },
        { t: "Shelf shoe on the are they, sandals.",   ok: false, fb: "Word order: “They’re on the shoe shelf.”" },
        { t: "Sandals are my big banana.",             ok: false, fb: "Ha! Sandals are not bananas :) Try “They’re on the shoe shelf.”" } ] },
    { say: "Thanks! Which is cheaper, the boots or the sneakers?",
      card: { w: "The sneakers are cheaper.", pic: "💲", ex: "The sneakers are cheaper than the boots." },
      q: { w: "Which is cheaper?", pic: "💲", ex: "Which is cheaper, the boots or the sneakers?" },
      choices: [
        { t: "The sneakers are cheaper than the boots.", ok: true,  fb: "Good comparison! +10" },
        { t: "Cheaper boots the are than sneakers.",     ok: false, fb: "Word order: “The sneakers are cheaper than the boots.”" },
        { t: "Boots are my tall spaceship.",             ok: false, fb: "Ha! Boots are not spaceships :) Try “The sneakers are cheaper…”" } ] },
    { say: "Okay, I’ll take the sneakers! Where do I pay?",
      card: { w: "The counter is at the back.", pic: "🧾", ex: "The counter is at the back of the shop." },
      choices: [
        { t: "The counter is at the back of the shop.", ok: true,  fb: "Great! Thank you for helping. +10" },
        { t: "Back the at shop is counter the.",        ok: false, fb: "Word order: “The counter is at the back.”" },
        { t: "Pay is my big blue cloud.",               ok: false, fb: "Ha! Money is not a cloud :) Try “The counter is at the back.”" } ] }
  ]
},
{
  name: "Ms. Vivian – Fashion Shopper", color: 0xd6336c, place: "clothes", x: -10, z: 6, minLv: 5,
  steps: [
    { say: "Should I buy the red dress or the yellow one?",
      card: { w: "You should buy the red dress.", pic: "👗", ex: "You should buy the red dress, because it’s pretty." },
      q: { w: "Which one should I buy?", pic: "❓", ex: "Which one should I buy, red or yellow?" },
      choices: [
        { t: "You should buy the red dress, because it’s pretty.", ok: true,  fb: "Excellent! A good choice with a reason. +10" },
        { t: "Dress should buy red you the, because.",            ok: false, fb: "Word order: “You should buy the red dress.”" },
        { t: "Yellow is my tall giraffe.",                        ok: false, fb: "Ha! Yellow is a colour, not a giraffe :) Try “You should buy…”" } ] },
    { say: "Is the red dress cheaper than the jacket?",
      card: { w: "Yes, it’s cheaper than the jacket.", pic: "💲", ex: "Yes, it’s cheaper than the jacket, I think." },
      choices: [
        { t: "Yes, it’s cheaper than the jacket.", ok: true,  fb: "Good comparison! A good deal. +10" },
        { t: "Cheaper jacket than yes it’s, the.", ok: false, fb: "Word order: “Yes, it’s cheaper than the jacket.”" },
        { t: "Jackets are my blue clouds.",        ok: false, fb: "Ha! Jackets are not clouds :) Try “Yes, it’s cheaper…”" } ] },
    { say: "Great, I’ll buy it! Would you like to see the hats too?",
      card: { w: "I’d like to see them.", pic: "🧢", ex: "I’d like to see the hats, please." },
      choices: [
        { t: "Yes, I’d like to see them, please.", ok: true,  fb: "Lovely! would like + verb. +10" },
        { t: "See them like to I’d, please, yes.", ok: false, fb: "Word order: “Yes, I’d like to see them, please.”" },
        { t: "Hats are my fast rocket.",           ok: false, fb: "Ha! Hats are not rockets :) Try “I’d like to see them.”" } ] }
  ]
},
/* ----- Saigon Barber (salon) ----- */
{
  name: "Jason – Junior Barber", color: 0x5c7cfa, place: "salon", x: -5, z: -2,
  steps: [
    { say: "Hi! Do you want short hair or long hair today?",
      card: { w: "I’d like short hair.", pic: "✂️", ex: "I’d like short hair, please." },
      q: { w: "Short or long hair?", pic: "💇", ex: "Do you want short or long hair today?" },
      choices: [
        { t: "I’d like short hair, please.", ok: true,  fb: "Great! Short and clear. +10" },
        { t: "Hair short like I’d, please.", ok: false, fb: "Word order: “I’d like short hair.”" },
        { t: "Hair is my big blue bicycle.", ok: false, fb: "Ha! Hair is not a bicycle :) Try “I’d like short hair.”" } ] },
    { say: "Okay! Shall I wash your hair first, or cut it first?",
      card: { w: "Wash it first, please.", pic: "🚿", ex: "Wash it first, please, then cut it." },
      choices: [
        { t: "Wash it first, please, then cut it.", ok: true,  fb: "Good plan! Wash first, then cut. +10" },
        { t: "First wash, please it, cut then.",    ok: false, fb: "Word order: “Wash it first, please.”" },
        { t: "Hair is a big yellow cloud.",         ok: false, fb: "Ha! Hair is not a cloud :) Try “Wash it first, please.”" } ] },
    { say: "Great! The basin is at the back. Please lean back now.",
      card: { w: "That feels nice, thanks!", pic: "😌", ex: "That feels nice, thank you!" },
      choices: [
        { t: "That feels nice, thank you!",     ok: true,  fb: "Lovely! Thank you :) +10" },
        { t: "Nice feels thank that you, yes.", ok: false, fb: "Word order: “That feels nice, thank you!”" },
        { t: "Basin is my blue pencil.",        ok: false, fb: "Ha! A basin is not a pencil :) Try “That feels nice…”" } ] }
  ]
},
{
  name: "Danny – Young Customer", color: 0xe8590c, place: "salon", x: 5, z: -2,
  steps: [
    { say: "My hair is wet. Can I have a towel, please?",
      card: { w: "Sure, here is a towel.", pic: "🧻", ex: "Sure, here is a towel for you." },
      choices: [
        { t: "Sure, here is a towel for you.", ok: true,  fb: "Thank you! Very kind. +10" },
        { t: "Towel for you here is sure a.",  ok: false, fb: "Word order: “Sure, here is a towel.”" },
        { t: "Towels are my green frogs.",     ok: false, fb: "Ha! Towels are not frogs :) Try “Sure, here is a towel.”" } ] },
    { say: "Thanks! Which is better for me, short or long hair?",
      card: { w: "Short hair is better for you.", pic: "💇", ex: "Short hair is better for you, I think." },
      q: { w: "Short or long?", pic: "❓", ex: "Which is better, short or long hair?" },
      choices: [
        { t: "Short hair is better for you, I think.", ok: true,  fb: "Good advice, kind and honest. +10" },
        { t: "Better hair short you for is.",          ok: false, fb: "Word order: “Short hair is better for you.”" },
        { t: "Long hair is my tall tower.",            ok: false, fb: "Ha! Hair is not a tower :) Try “Short hair is better…”" } ] },
    { say: "Okay! I’ll wait in the chair by the door. How long?",
      card: { w: "About twenty minutes.", pic: "⏱️", ex: "It takes about twenty minutes." },
      choices: [
        { t: "It takes about twenty minutes.", ok: true,  fb: "Thanks! Now I can plan my time. +10" },
        { t: "Minutes twenty about takes it.", ok: false, fb: "Word order: “It takes about twenty minutes.”" },
        { t: "Twenty is my tall tree.",        ok: false, fb: "Ha! Twenty is a number, not a tree :) Try “It takes…”" } ] }
  ]
},


/* ----- Home & Cozy (furniture) ----- */
{
  name: "Eric – Delivery Helper", color: 0x2f9e44, place: "furniture", x: -5, z: 16,
  steps: [
    { say: "Hi! Which room are you decorating? Living room, bedroom or kitchen?",
      card: { w: "I am decorating the living room.", pic: "🛋️", ex: "I am decorating the living room with a big rug." },
      q: { w: "Which room are you decorating?", pic: "🏠", ex: "Which room are you decorating, the bedroom or the kitchen?" },
      choices: [
        { t: "I’m decorating the living room, please.", ok: true,  fb: "Great! Let’s look at the living room first. +10" },
        { t: "Room living the decorating am I.",         ok: false, fb: "Word order: “I am decorating the living room.”" },
        { t: "Kitchen is my big green whale.",           ok: false, fb: "Ha! A kitchen is not a whale :) Try “I am decorating…”" } ] },
    { say: "Here’s a rug. Brown or grey, which do you like?",
      card: { w: "I like the brown one.", pic: "🟫", ex: "I like the brown one, because it’s warm." },
      q: { w: "Which colour do you like?", pic: "🎨", ex: "Which colour do you like, brown or grey?" },
      choices: [
        { t: "I like the brown one, because it’s warm.", ok: true,  fb: "Lovely choice with a reason! +10" },
        { t: "One brown the like I, warm because it’s.", ok: false, fb: "Word order: “I like the brown one, because it’s warm.”" },
        { t: "Rug is my big green fish.",                ok: false, fb: "Ha! A rug is not a fish :) Try “I like the brown one.”" } ] },
    { say: "Good choice! Shall I deliver it to your home?",
      card: { w: "Yes, please deliver it to my home.", pic: "🚚", ex: "Yes, please deliver it to my home on Friday." },
      choices: [
        { t: "Yes, please deliver it to my home.", ok: true,  fb: "Perfect! We will bring it home. +10" },
        { t: "Home my to deliver it, yes please.", ok: false, fb: "Word order: “Yes, please deliver it to my home.”" },
        { t: "Delivery is my big red whale.",      ok: false, fb: "Haha! A delivery is not a whale :) Try “Yes, please deliver it…”" } ] }
  ]
},
{
  name: "Grandma Hien – Customer", color: 0x845ef7, place: "furniture", x: 9, z: 6,
  steps: [
    { say: "This dining room is small. What should I do first?",
      card: { w: "Measure the room first.", pic: "📏", ex: "Measure the room first, then choose a bigger table." },
      choices: [
        { t: "Measure the room first, then choose a bigger one.", ok: true,  fb: "Wise idea! Measure before you buy. +10" },
        { t: "Room the measure first, bigger choose.",            ok: false, fb: "Word order: “Measure the room first.”" },
        { t: "Tables are my tall green trees.",                   ok: false, fb: "Ha! Tables are not trees :) Try “Measure the room first.”" } ] },
    { say: "Thanks! Now I need a towel rack for my bathroom.",
      card: { w: "A wall rack saves space.", pic: "🧻", ex: "A wall rack saves space in a small bathroom." },
      q: { w: "Which rack fits a small room?", pic: "❓", ex: "Which rack fits a small bathroom, the wall one or the floor one?" },
      choices: [
        { t: "A wall rack saves space in a small bathroom.", ok: true,  fb: "Smart! Small rooms need smart choices. +10" },
        { t: "Space a saves rack wall in small.",            ok: false, fb: "Word order: “A wall rack saves space in a small bathroom.”" },
        { t: "Racks are my blue bananas.",                   ok: false, fb: "Ha! Racks are not bananas :) Try “A wall rack saves space…”" } ] },
    { say: "Okay! Can you deliver them on Sunday morning?",
      card: { w: "Yes, we can deliver them.", pic: "🗓️", ex: "Yes, we can deliver them on Sunday morning." },
      choices: [
        { t: "Yes, we can deliver them on Sunday morning.", ok: true,  fb: "Great! Sunday morning, thank you. +10" },
        { t: "Sunday on deliver them can we, yes.",         ok: false, fb: "Word order: “Yes, we can deliver them on Sunday morning.”" },
        { t: "Dishes are my orange dragon.",                ok: false, fb: "Ha! Dishes are not dragons :) Try “Yes, we can deliver them…”" } ] }
  ]
},
{
  name: "Ellie – Kid Shopper", color: 0x12b886, place: "furniture", x: -9, z: -8,
  steps: [
    { say: "Wow! Can I try this bed? It looks so soft!",
      card: { w: "Yes, you can try it.", pic: "🛏️", ex: "Yes, you can try it, it’s very soft." },
      choices: [
        { t: "Yes, you can try it. It’s very soft!", ok: true,  fb: "Yay! Lie down and relax. +10" },
        { t: "Try you can it, very soft yes.",       ok: false, fb: "Word order: “Yes, you can try it.”" },
        { t: "Bed is my blue monkey.",               ok: false, fb: "Ha! A bed is not a monkey :) Try “Yes, you can try it.”" } ] },
    { say: "Thanks! Is there a lamp for my bedside table?",
      card: { w: "Yes, it’s next to the bed.", pic: "📍", ex: "Yes, the table lamp is next to the bed." },
      q: { w: "Where is the lamp?", pic: "❓", ex: "Where is the lamp, please?" },
      choices: [
        { t: "Yes, it’s next to the bed.",     ok: true,  fb: "Great! Now my room is bright. +10" },
        { t: "Next bed the to it’s, yes table.", ok: false, fb: "Word order: “Yes, it’s next to the bed.”" },
        { t: "Lamp is my tall giant hippo.",   ok: false, fb: "Ha! A lamp is not a hippo :) Try “Yes, it’s next to the bed.”" } ] },
    { say: "Thanks! I also want a bright night light. Can I have it?",
      card: { w: "Yes, you can have it for your room.", pic: "✅", ex: "Yes, you can have it for your room at night." },
      choices: [
        { t: "Yes, you can have it for your room.", ok: true,  fb: "Lovely! Sweet dreams. +10" },
        { t: "Have it can you room for yes, your.", ok: false, fb: "Word order: “Yes, you can have it for your room.”" },
        { t: "Night light is my fast red car.",     ok: false, fb: "Ha! A night light is not a car :) Try “Yes, you can have it…”" } ] }
  ]
},
{
  name: "Mrs. Fiona – Home Shopper", color: 0xc2255c, place: "furniture", x: 8, z: -14, minLv: 5,
  steps: [
    { say: "Should I buy a desk with drawers or a plain one?",
      card: { w: "You should buy a desk with drawers.", pic: "🗄️", ex: "You should buy a desk with drawers, because it’s tidy." },
      q: { w: "Desk with drawers or plain?", pic: "🗄️", ex: "Should I buy a desk with drawers or a plain one?" },
      choices: [
        { t: "You should buy a desk with drawers, because it’s tidy.", ok: true,  fb: "Excellent! A tidy desk helps you study. +10" },
        { t: "Desk drawers with a should buy you, because.",           ok: false, fb: "Word order: “You should buy a desk with drawers.”" },
        { t: "Plain is my blue elephant.",                             ok: false, fb: "Ha! Plain is a word, not an elephant :) Try “You should buy…”" } ] },
    { say: "Thanks! Is a wooden chair better than a plastic one?",
      card: { w: "Yes, it’s stronger and nicer.", pic: "🪵", ex: "Yes, it’s stronger and nicer than plastic." },
      q: { w: "Which chair is better?", pic: "🪑", ex: "Which chair is better, wooden or plastic?" },
      choices: [
        { t: "Yes, a wooden chair is stronger than plastic.", ok: true,  fb: "Good comparison! Strong and nice. +10" },
        { t: "Stronger chair wooden a is than yes plastic.",  ok: false, fb: "Word order: “Yes, a wooden chair is stronger than plastic.”" },
        { t: "Plastic is my big blue cloud.",                 ok: false, fb: "Ha! Plastic is not a cloud :) Try “Yes, a wooden chair…”" } ] },
    { say: "Okay! The desk will come on Monday. Will you be home?",
      card: { w: "Yes, I will be home on Monday.", pic: "🏠", ex: "Yes, I will be home on Monday." },
      choices: [
        { t: "Yes, I will be home on Monday.", ok: true,  fb: "Perfect! See you then. +10" },
        { t: "Monday home be will I yes, on.", ok: false, fb: "Word order: “Yes, I will be home on Monday.”" },
        { t: "Monday is my big purple whale.", ok: false, fb: "Ha! Monday is a day, not a whale :) Try “Yes, I will be home…”" } ] }
  ]
},

/* ----- Verse Electronics (electronics) ----- */
{
  name: "Brian – Sales Assistant", color: 0x1c7ed6, place: "electronics", x: -8, z: 14,
  steps: [
    { say: "Hi! Are you looking for a new TV today?",
      card: { w: "Yes, I want a bigger one.", pic: "📺", ex: "Yes, I want a bigger one, but not too expensive." },
      q: { w: "Do you want a bigger one?", pic: "❓", ex: "Do you want a bigger one, or a smaller one?" },
      choices: [
        { t: "Yes, I want a bigger one, please.", ok: true,  fb: "Great! Big screens are fun to watch. +10" },
        { t: "One bigger want I yes, please.",    ok: false, fb: "Word order: “Yes, I want a bigger one, please.”" },
        { t: "TV is my tall green banana.",       ok: false, fb: "Ha! A TV is not a banana :) Try “Yes, I want a bigger one.”" } ] },
    { say: "Good! This smart TV is cheaper than that one.",
      card: { w: "This one is cheaper and clearer.", pic: "💰", ex: "This one is cheaper and clearer than the old TV." },
      q: { w: "Which TV is better for you?", pic: "🤔", ex: "Which TV is better for you, the cheap one or the big one?" },
      choices: [
        { t: "This one is cheaper and clearer, so I’ll buy it.", ok: true,  fb: "Smart choice! Compare the price and the picture. +10" },
        { t: "Cheaper is one this and clearer.",                 ok: false, fb: "Word order: “This one is cheaper and clearer.”" },
        { t: "Picture is my big orange hippo.",                  ok: false, fb: "Ha! A picture is not a hippo :) Try “This one is cheaper…”" } ] },
    { say: "Okay! Would you like the two-year warranty?",
      card: { w: "Yes, I want the two-year warranty.", pic: "📄", ex: "Yes, I want the two-year warranty, please." },
      choices: [
        { t: "Yes, I want the two-year warranty, please.", ok: true,  fb: "Good! Two years of safety for your TV. +10" },
        { t: "Warranty two-year the want I yes, please.",  ok: false, fb: "Word order: “Yes, I want the two-year warranty, please.”" },
        { t: "Warranty is my tiny purple cat.",            ok: false, fb: "Ha! A warranty is not a cat :) Try “Yes, I want the two-year warranty…”" } ] }
  ]
},
{
  name: "Cindy – Phone Expert", color: 0xe64980, place: "electronics", x: 10, z: 2,
  steps: [
    { say: "Hi! My phone battery is always low. What should I do?",
      card: { w: "Lower the screen brightness.", pic: "🔆", ex: "Lower the screen brightness to save battery." },
      q: { w: "What should I do?", pic: "❓", ex: "What should I do when my battery is low?" },
      choices: [
        { t: "You should lower the screen brightness to save battery.", ok: true,  fb: "Good tip! A dim screen saves power. +10" },
        { t: "Brightness the lower should you screen.",                 ok: false, fb: "Word order: “You should lower the screen brightness.”" },
        { t: "Battery is my big red frog.",                             ok: false, fb: "Ha! A battery is not a frog :) Try “You should lower…”" } ] },
    { say: "Thanks! Can I use any charger for my phone?",
      card: { w: "Use the charger from the box.", pic: "🔌", ex: "Use the charger from the box, it’s safer." },
      q: { w: "Which charger is safe?", pic: "🔌", ex: "Which charger is safe for my phone?" },
      choices: [
        { t: "Use the charger from the box, it’s safer.", ok: true,  fb: "Safe choice! Wrong chargers can get very hot. +10" },
        { t: "Box the from charger use the.",             ok: false, fb: "Word order: “Use the charger from the box.”" },
        { t: "Chargers are my fast purple turtle.",       ok: false, fb: "Ha! Chargers are not turtles :) Try “Use the charger from the box…”" } ] },
    { say: "Good! How long do you watch videos each day?",
      card: { w: "About one hour is enough.", pic: "⏰", ex: "About one hour is enough, then I read a book." },
      choices: [
        { t: "About one hour is enough, then I read a book.", ok: true,  fb: "Great! Balance is healthy. +10" },
        { t: "Hour one enough is about, read.",               ok: false, fb: "Word order: “About one hour is enough.”" },
        { t: "Phone is my tall yellow bear.",                 ok: false, fb: "Ha! A phone is not a bear :) Try “About one hour is enough…”" } ] }
  ]
},
{
  name: "Quan – Delivery Driver", color: 0x495057, place: "electronics", x: -10, z: -10,
  steps: [
    { say: "Hi! I have your fridge. Where should I put it?",
      card: { w: "Put it in the kitchen, please.", pic: "🍳", ex: "Please put it in the kitchen, next to the wall." },
      q: { w: "Where should I put the fridge?", pic: "🧊", ex: "Where should I put the fridge, in the kitchen?" },
      choices: [
        { t: "Please put it in the kitchen, next to the wall.", ok: true,  fb: "Thanks! Now it has a good place. +10" },
        { t: "Kitchen the in it put, please.",                  ok: false, fb: "Word order: “Please put it in the kitchen.”" },
        { t: "Fridge is my big blue bird.",                     ok: false, fb: "Ha! A fridge is not a bird :) Try “Please put it in the kitchen…”" } ] },
    { say: "Thanks! Your washing machine comes at two o’clock. Is that okay?",
      card: { w: "Yes, two o’clock is fine.", pic: "⏰", ex: "Yes, two o’clock is fine for me." },
      q: { w: "What time is good for you?", pic: "⏰", ex: "What time is good for you, two or four o’clock?" },
      choices: [
        { t: "Yes, two o’clock is fine for me.", ok: true,  fb: "Great! I will bring it at two o’clock. +10" },
        { t: "Fine two o’clock for is yes, me.", ok: false, fb: "Word order: “Yes, two o’clock is fine for me.”" },
        { t: "Machine is my tall pink giraffe.", ok: false, fb: "Ha! A machine is not a giraffe :) Try “Yes, two o’clock…”" } ] },
    { say: "Okay! Please sign here. Shall I take the box away?",
      card: { w: "Yes, please take the box away.", pic: "📦", ex: "Yes, please take the box away, thank you." },
      choices: [
        { t: "Yes, please take the box away, thank you.", ok: true,  fb: "Thanks! Have a nice day. +10" },
        { t: "Away the box take, please yes.",            ok: false, fb: "Word order: “Yes, please take the box away.”" },
        { t: "Box is my tiny orange kite.",               ok: false, fb: "Ha! A box is not a kite :) Try “Yes, please take the box away.”" } ] }
  ]
},
{
  name: "Derek – Technician", color: 0x868e96, place: "electronics", x: 8, z: -16, minLv: 5,
  steps: [
    { say: "Hi! Your TV is on all day. What should you do?",
      card: { w: "Turn off the TV when you leave.", pic: "💡", ex: "Turn off the TV when you leave the room." },
      q: { w: "What should you do with the TV?", pic: "📺", ex: "What should you do when the TV is on all day?" },
      choices: [
        { t: "You should turn off the TV, because it saves power.", ok: true,  fb: "Excellent! Turning off saves electricity. +10" },
        { t: "TV off should you turn the, because.",                ok: false, fb: "Word order: “You should turn off the TV, because it saves power.”" },
        { t: "Power is my soft blue cloud.",                        ok: false, fb: "Ha! Power is not a cloud :) Try “You should turn off the TV…”" } ] },
    { say: "Good! Safety first. Can you touch a plug with wet hands?",
      card: { w: "Never touch a plug with wet hands.", pic: "⚠️", ex: "Never touch a plug with wet hands, it is dangerous." },
      q: { w: "Is it safe with wet hands?", pic: "⚠️", ex: "Is it safe to touch a plug with wet hands?" },
      choices: [
        { t: "No, never touch a plug with wet hands.", ok: true,  fb: "Correct! Water and electricity are dangerous. +10" },
        { t: "Hands wet with plug a touch, yes.",      ok: false, fb: "Word order: “No, never touch a plug with wet hands.”" },
        { t: "Plug is my big green turtle.",           ok: false, fb: "Ha! A plug is not a turtle :) Try “No, never touch…”" } ] },
    { say: "Thanks! My fan does not spin. What should you do first?",
      card: { w: "Unplug the fan and check it.", pic: "🔧", ex: "Unplug the fan first, then check the blades." },
      choices: [
        { t: "Unplug the fan first, then check the blades.", ok: true,  fb: "Smart! Always unplug before you fix. +10" },
        { t: "Blades the check first fan, unplug.",          ok: false, fb: "Word order: “Unplug the fan first, then check the blades.”" },
        { t: "Fan is my tall orange dinosaur.",              ok: false, fb: "Ha! A fan is not a dinosaur :) Try “Unplug the fan first…”" } ] }
  ]
},
{
  name: "Captain Echo – Gate Guide", color: 0x7048e8, x: 4, z: 40,
  steps: [
    { say: "Hello, new friend! I am Captain Echo, the gate guide. Beyond our walls, the grey fog of The Mute is waiting. Do you want to go out there?",
      card: { w: "Let’s go!", pic: "🚀", ex: "Let’s go! The wild is waiting." },
      choices: [
        { t: "Yes, let’s go!",    ok: true,  fb: "Brave! The wild lands are waiting. +10" },
        { t: "No, I am scared.",  ok: false, fb: "Không sao, ai cũng hơi sợ lúc đầu. Thử nói “Yes, let’s go!” nhé." },
        { t: "Yes, go let’s!",    ok: false, fb: "Gần đúng rồi! Thứ tự đúng là “Yes, let’s go!”." } ] },
    { say: "Great courage! In the wild, English is your power. Are you ready?",
      card: { w: "I can do it!", pic: "💪", ex: "I can do it! I am brave." },
      q: { w: "Are you ready?", pic: "❓", ex: "Are you ready for the wild?" },
      choices: [
        { t: "Yes, I can do it!", ok: true,  fb: "Yes! You are strong. +10" },
        { t: "Yesterday, I can.", ok: false, fb: "Câu này nói về hôm qua rồi. Thử “Yes, I can do it!” nhé." },
        { t: "Ready I am do.",    ok: false, fb: "Gần đúng! Thứ tự đúng là “Yes, I can do it!”." } ] },
    { say: "Oh no! The fog is coming fast. What do you say when you need help?",
      card: { w: "Help me, please!", pic: "🆘", ex: "Help me, please! The fog is big." },
      choices: [
        { t: "Help me, please!", ok: true,  fb: "Perfect! Welcome to the wild lands. +10" },
        { t: "I like the fog.",  ok: false, fb: "Sương mù không phải bạn đâu! Thử “Help me, please!” nhé." },
        { t: "Please help, me.", ok: false, fb: "Gần đúng rồi! Thứ tự đúng là “Help me, please!”." } ] }
  ]
},
{
  name: "The Knowledge Collector – Archive Keeper", color: 0x2f5d3a, place: "archive", x: 0, z: -14.6, model: "collector",
  steps: [
    { say: "Ah, a new Voice! Welcome to the Grand Archive. I am the Knowledge Collector.",
      card: { w: "Nice to meet you.", pic: "🤝", ex: "Nice to meet you, Mr. Collector." },
      choices: [
        { t: "Nice to meet you!", ok: true , fb: "Lovely! Polite and friendly. +10" },
        { t: "I am nice to meet you.", ok: false, fb: "Almost! Just say “Nice to meet you!”" },
        { t: "Goodbye!", ok: false, fb: "Bạn vừa mới tới mà! Hãy chào “Nice to meet you!”" } ] },
    { say: "Look at these books. General Oblivia erased science. The pages are empty!",
      card: { w: "empty", pic: "📃", ex: "The pages are empty." },
      q: { w: "What happened?", pic: "❓", ex: "What happened to the books?" },
      choices: [
        { t: "Oh no! What happened?", ok: true , fb: "Good question! +10" },
        { t: "The pages is empty.", ok: false, fb: "Pages = nhiều trang → dùng “are”: “The pages are empty.”" },
        { t: "I like empty books.", ok: false, fb: "Sách trống là chuyện buồn đấy! Thử hỏi “What happened?”" } ] },
    { say: "The great minds are in the Hall of Scholars. They forgot everything. Will you help them remember?",
      card: { w: "remember", pic: "💭", ex: "Help them remember." },
      choices: [
        { t: "Yes, I will help them!", ok: true , fb: "Wonderful! Go to the Hall of Scholars, south of the plaza. +10" },
        { t: "Yes, I help will them.", ok: false, fb: "Word order: “I will help them.”" },
        { t: "No, I am busy.", ok: false, fb: "Họ cần bạn lắm! Thử “Yes, I will help them!”" } ] }
  ]
},
{
  name: "Ms. Page – Archivist", color: 0x3b4f7a, place: "archive", x: -2.2, z: 5,
  steps: [
    { say: "Hello! Can I help you find a book?",
      card: { w: "Can I help you?", pic: "🙋", ex: "Can I help you find a book?" },
      choices: [
        { t: "Yes, please. I'm looking for a science book.", ok: true , fb: "Perfect! +10" },
        { t: "Yes, I find book science.", ok: false, fb: "Say “I'm looking for a science book.”" },
        { t: "I am a book.", ok: false, fb: "Haha, you are not a book! Try “I'm looking for…”" } ] },
    { say: "Science books are on the left. But be careful, many pages are blank.",
      card: { w: "on the left", pic: "⬅️", ex: "The science books are on the left." },
      q: { w: "Where are…?", pic: "📍", ex: "Where are the science books?" },
      choices: [
        { t: "Thank you. I'll be careful.", ok: true , fb: "Great! +10" },
        { t: "Thank you. I careful.", ok: false, fb: "Thiếu động từ: “I'll be careful.”" },
        { t: "On the right?", ok: false, fb: "She said on the LEFT. Listen again :)" } ] },
    { say: "Please return the books on time. The Archive closes at six.",
      card: { w: "on time", pic: "⏰", ex: "Please return the books on time." },
      choices: [
        { t: "OK, I will return them on time.", ok: true , fb: "Thank you! +10" },
        { t: "OK, I will return they on time.", ok: false, fb: "Sau động từ dùng “them”: “return them”." },
        { t: "At six o'clock morning.", ok: false, fb: "The Archive closes at six in the evening. Just say OK!" } ] }
  ]
},
{
  name: "Sami – Apprentice", color: 0xe8590c, place: "archive", x: -7.4, z: -13,
  steps: [
    { say: "Hi! I'm Sami. I help the Collector. Do you like experiments?",
      card: { w: "experiment", pic: "🧪", ex: "I like science experiments." },
      choices: [
        { t: "Yes, I love experiments!", ok: true , fb: "Me too! +10" },
        { t: "Yes, I am love experiments.", ok: false, fb: "Bỏ “am”: “I love experiments.”" },
        { t: "I don't know he.", ok: false, fb: "Hmm, try “Yes, I love experiments!”" } ] },
    { say: "Look! This boat is in the water. I put a toy elephant in the boat, and the boat goes down.",
      card: { w: "heavy", pic: "🐘", ex: "The elephant is very heavy." },
      q: { w: "Why does…?", pic: "🤔", ex: "Why does the boat go down?" },
      choices: [
        { t: "Why does the boat go down?", ok: true , fb: "Great question! +10" },
        { t: "Why the boat go down?", ok: false, fb: "Thêm “does”: “Why does the boat go down?”" },
        { t: "The boat is a fish.", ok: false, fb: "Haha! Ask “Why does the boat go down?”" } ] },
    { say: "Because the elephant is heavy! Long ago, a clever man weighed an elephant like this.",
      card: { w: "clever", pic: "💡", ex: "He was a very clever man." },
      choices: [
        { t: "Wow! He was very clever.", ok: true , fb: "Yes! Ask the Collector about him. +10" },
        { t: "Wow! He is very clever yesterday.", ok: false, fb: "Chuyện quá khứ → “He was very clever.”" },
        { t: "Elephants can fly.", ok: false, fb: "Not this one! Say “He was very clever.”" } ] }
  ]
},
{
  name: "Dr. Quill – Restorer", color: 0x7a2f4f, place: "archive", x: 2.4, z: -5, minLv: 5,
  steps: [
    { say: "Shh… I am fixing a torn page. It is very old and very thin.",
      card: { w: "thin", pic: "📄", ex: "This old page is very thin." },
      choices: [
        { t: "Sorry! I will be quiet.", ok: true , fb: "Thank you. +10" },
        { t: "Sorry! I will quiet.", ok: false, fb: "Thiếu “be”: “I will be quiet.”" },
        { t: "LOUDER, PLEASE!", ok: false, fb: "Shh! Thư viện cần yên lặng. Try “I will be quiet.”" } ] },
    { say: "This page is three hundred years old. It is older than this building!",
      card: { w: "older than", pic: "⏳", ex: "The page is older than the building." },
      q: { w: "How old…?", pic: "🎂", ex: "How old is this page?" },
      choices: [
        { t: "Really? It is older than my grandma!", ok: true , fb: "Haha, much older! +10" },
        { t: "Really? It is more old than my grandma!", ok: false, fb: "Old → older (không dùng “more old”)." },
        { t: "It is three hundred years young.", ok: false, fb: "Funny! But we say “years old”." } ] },
    { say: "When we find the lost words, I can write them again. Can you help me look?",
      card: { w: "look for", pic: "🔎", ex: "Let's look for the lost words." },
      choices: [
        { t: "Of course! Let's look for them together.", ok: true , fb: "Wonderful! +10" },
        { t: "Of course! Let's look them for together.", ok: false, fb: "Đúng thứ tự: “look for them”." },
        { t: "I lost my words.", ok: false, fb: "Hmm, try “Let's look for them together.”" } ] }
  ]
},
{
  name: "Mr. Tuan – Hall Keeper", color: 0x9b1c1c, place: "scholars", x: 2.6, z: 47,
  steps: [
    { say: "Welcome to the Hall of Scholars. Please walk quietly here.",
      card: { w: "quietly", pic: "🤫", ex: "Please walk quietly." },
      choices: [
        { t: "OK. I will walk quietly.", ok: true , fb: "Thank you! +10" },
        { t: "OK. I will walk quiet.", ok: false, fb: "Đi thế nào? → “quietly” (trạng từ có -ly)." },
        { t: "Let's run and shout!", ok: false, fb: "Not here, please! Say “I will walk quietly.”" } ] },
    { say: "These statues are great minds from all over the world. Some of them are from Viet Nam.",
      card: { w: "all over the world", pic: "🌍", ex: "Great minds come from all over the world." },
      q: { w: "Who is…?", pic: "🧑‍🏫", ex: "Who is this statue?" },
      choices: [
        { t: "Who is this statue?", ok: true , fb: "Good question! +10" },
        { t: "Who this statue is?", ok: false, fb: "Câu hỏi: “Who is this statue?”" },
        { t: "How much is this statue?", ok: false, fb: "It is not for sale :) Ask “Who is…?”" } ] },
    { say: "Nobody knows now. Their memories are gone. Talk to the Knowledge Collector in the Grand Archive.",
      card: { w: "memory", pic: "💭", ex: "Their memories are gone." },
      choices: [
        { t: "OK. Where is the Grand Archive?", ok: true , fb: "Next to the plaza, opposite the cafe. +10" },
        { t: "OK. Where the Grand Archive is?", ok: false, fb: "Hỏi đường: “Where is the Grand Archive?”" },
        { t: "I have no memory.", ok: false, fb: "Haha! Ask “Where is the Grand Archive?”" } ] }
  ]
},
{
  name: "Ms. Jade – Guide", color: 0x2f9e44, place: "scholars", x: -9.9, z: 10.6,
  steps: [
    { say: "Look at this chapter. These great minds made everyday life better.",
      card: { w: "better", pic: "👍", ex: "They made life better." },
      choices: [
        { t: "How did they make life better?", ok: true , fb: "Great question! +10" },
        { t: "How they made life better?", ok: false, fb: "Thêm “did”: “How did they make life better?”" },
        { t: "Life is a banana.", ok: false, fb: "Hmm? Ask “How did they make life better?”" } ] },
    { say: "One gave us the toothbrush. One gave us the bandage. And one taught us to wash our hands!",
      card: { w: "wash your hands", pic: "🧼", ex: "Wash your hands with soap." },
      q: { w: "Do you…?", pic: "🙋", ex: "Do you wash your hands before lunch?" },
      choices: [
        { t: "I wash my hands before lunch.", ok: true , fb: "Good habit! +10" },
        { t: "I wash my hand before lunch.", ok: false, fb: "Hai bàn tay → “hands”." },
        { t: "I wash my lunch.", ok: false, fb: "Haha, wash your HANDS, not your lunch!" } ] },
    { say: "Great! When a statue turns gold, its memory is back.",
      card: { w: "gold", pic: "🥇", ex: "The statue turns gold." },
      choices: [
        { t: "I want to make them all gold!", ok: true , fb: "That's the spirit! +10" },
        { t: "I want make them all gold!", ok: false, fb: "Want TO: “I want to make…”" },
        { t: "Gold is my favorite food.", ok: false, fb: "Not food :) Try “I want to make them all gold!”" } ] }
  ]
},
{
  name: "Khoa – Student", color: 0x1c7ed6, place: "scholars", x: -6.4, z: 15.4,
  steps: [
    { say: "Hi! I'm writing my name with an ink brush. It's hard!",
      card: { w: "hard", pic: "😣", ex: "Writing with a brush is hard." },
      choices: [
        { t: "Can I try, too?", ok: true , fb: "Sure! +10" },
        { t: "Can I tries, too?", ok: false, fb: "Sau “can” dùng động từ nguyên mẫu: “Can I try?”" },
        { t: "Your name is ugly.", ok: false, fb: "Hãy nói lịch sự nhé! Try “Can I try, too?”" } ] },
    { say: "Sure! Hold the brush like this. Write slowly.",
      card: { w: "slowly", pic: "🐌", ex: "Write slowly and carefully." },
      choices: [
        { t: "Like this? Slowly and carefully?", ok: true , fb: "Yes, perfect! +10" },
        { t: "Like this? Slow and careful write?", ok: false, fb: "Say “slowly and carefully”." },
        { t: "I write fast fast fast!", ok: false, fb: "Slow down :) Try “slowly and carefully”." } ] },
    { say: "Wow, beautiful! Who is your favorite great mind?",
      card: { w: "favorite", pic: "⭐", ex: "My favorite scientist is Marie Curie." },
      q: { w: "Who is your favorite…?", pic: "⭐", ex: "Who is your favorite scientist?" },
      choices: [
        { t: "My favorite is Isaac Newton.", ok: true , fb: "Cool choice! +10" },
        { t: "My favorite are Isaac Newton.", ok: false, fb: "Một người → “is”." },
        { t: "My favorite is pizza.", ok: false, fb: "Pizza is yummy, but it is not a scientist!" } ] }
  ]
},
{
  name: "Mrs. Thu – Historian", color: 0x7048e8, place: "scholars", x: 0, z: -5.2, minLv: 5,
  steps: [
    { say: "This light comes from the Babel Tower. It calls the great minds back to our city.",
      card: { w: "call back", pic: "📣", ex: "The light calls them back." },
      choices: [
        { t: "Why did they leave?", ok: true , fb: "Good question! +10" },
        { t: "Why they left?", ok: false, fb: "Thêm “did”: “Why did they leave?”" },
        { t: "Turn off the light, please.", ok: false, fb: "Không tắt được đâu! Ask “Why did they leave?”" } ] },
    { say: "General Oblivia erased science from people's minds. Without science, there is no medicine and no electricity.",
      card: { w: "without", pic: "🚫", ex: "Without electricity, there is no light." },
      q: { w: "What happens without…?", pic: "🤔", ex: "What happens without medicine?" },
      choices: [
        { t: "That's terrible! We need science.", ok: true , fb: "Yes, we do! +10" },
        { t: "That's terrible! We needs science.", ok: false, fb: "We → need (không thêm s)." },
        { t: "No electricity? Great, no homework!", ok: false, fb: "Haha! But no lights and no fridge, too…" } ] },
    { say: "Each great mind you help gives you a new skill. Knowledge is power!",
      card: { w: "Knowledge is power.", pic: "💪", ex: "Knowledge is power." },
      choices: [
        { t: "Knowledge is power!", ok: true , fb: "Exactly! +10" },
        { t: "Knowledge are power!", ok: false, fb: "Knowledge (không đếm được) → “is”." },
        { t: "Power is pizza!", ok: false, fb: "Try “Knowledge is power!”" } ] }
  ]
},
{
  name: "Walter – Electrician", color: 0x2b6cb0, place: "invent", x: -1.2, z: -12.0,
  steps: [
    { say: "Hello! This lamp does not work. I think the battery is old.",
      card: { w: "old battery", pic: "🔋", ex: "The lamp has an old battery." },
      choices: [
        { t: "Let's try a new battery.", ok: true , fb: "Good idea! +10" },
        { t: "We try new battery.", ok: false, fb: "Dùng “Let's try…” để rủ nhau thử, và thêm “a”: a new battery." },
        { t: "I like the battery sandwich.", ok: false, fb: "Haha! Battery không ăn được đâu. Thử “Let's try a new battery.”" } ] },
    { say: "A battery has two ends, plus and minus. Connect them with a wire.",
      card: { w: "connect", pic: "🔌", ex: "Connect the wire to the battery." },
      q: { w: "What is … for?", pic: "🤔", ex: "What is this wire for?" },
      choices: [
        { t: "OK. Then electricity can go around.", ok: true , fb: "Yes, it goes around the circle! +10" },
        { t: "OK. Then electricity can goes around.", ok: false, fb: "Sau “can” dùng động từ nguyên mẫu: “can go”." },
        { t: "OK. I connect the lamp to my shoe.", ok: false, fb: "Haha, đừng nhé! Dây nối pin với bóng đèn." } ] },
    { say: "Now push the switch. Look! The bulb is on!",
      card: { w: "turn on", pic: "💡", ex: "Turn on the light, please." },
      choices: [
        { t: "Wow, the bulb is bright!", ok: true , fb: "It is! +10" },
        { t: "Wow, the bulb is brightly!", ok: false, fb: "Sau “is” dùng tính từ: “bright”." },
        { t: "Wow, the bulb is eat!", ok: false, fb: "“Eat” là ăn. Thử “The bulb is bright!”" } ] }
  ]
},
{
  name: "Tessa – Coil Engineer", color: 0x7048e8, place: "invent", x: -10.0, z: -9.0,
  steps: [
    { say: "This is a coil of copper wire. Electricity makes it a magnet!",
      card: { w: "magnet", pic: "🧲", ex: "A magnet pulls iron." },
      choices: [
        { t: "A magnet? Can I try it?", ok: true , fb: "Sure, but be careful! +10" },
        { t: "A magnet? I can to try?", ok: false, fb: "Sau “can” không có “to”: “Can I try it?”" },
        { t: "A magnet is my friend name.", ok: false, fb: "Haha! Nam châm chưa là bạn đâu. Thử “Can I try it?”" } ] },
    { say: "Be careful. A small spark can be hot, but it is safe if you stay back.",
      card: { w: "safe", pic: "🛡️", ex: "Stay back. Be safe!" },
      q: { w: "Is it safe …?", pic: "❓", ex: "Is it safe to touch?" },
      choices: [
        { t: "OK. I will stay back.", ok: true , fb: "Good! Safety first. +10" },
        { t: "OK. I stay back will.", ok: false, fb: "Trật tự từ: “I will stay back.”" },
        { t: "OK. I touch it now!", ok: false, fb: "Đừng chạm nhé! Hãy đứng xa: “I will stay back.”" } ] },
    { say: "Nikola Tesla made big sparks. They look like small lightning.",
      card: { w: "lightning", pic: "⚡", ex: "Lightning is bright and fast." },
      choices: [
        { t: "Wow! It looks like lightning.", ok: true , fb: "Yes, a little lightning! +10" },
        { t: "Wow! It look like lightning.", ok: false, fb: "“It” là số ít nên “looks”." },
        { t: "Wow! It looks like a banana.", ok: false, fb: "Haha! Tia sáng không giống chuối đâu. Thử “It looks like lightning.”" } ] }
  ]
},
{
  name: "Vinh – Cooling Mechanic", color: 0x0c8599, place: "invent", x: 9.0, z: 0.5,
  steps: [
    { say: "It's hot today! This old machine makes the air cool.",
      card: { w: "cool", pic: "❄️", ex: "The cool air feels nice." },
      choices: [
        { t: "Great! Can you turn it on?", ok: true , fb: "Nice and polite! +10" },
        { t: "Great! You can turn it on?", ok: false, fb: "Hỏi lịch sự: “Can you turn it on?”" },
        { t: "Great! I am cool, too.", ok: false, fb: "Haha! Bạn ngầu rồi, nhưng hãy hỏi “Can you turn it on?”" } ] },
    { say: "Copper pipes carry cold liquid. The liquid takes heat from the air.",
      card: { w: "take away", pic: "🚚", ex: "The ice takes away the heat." },
      q: { w: "How does … work?", pic: "🤔", ex: "How does a fridge work?" },
      choices: [
        { t: "I see. So the air gets cold.", ok: true , fb: "Exactly! +10" },
        { t: "I see. So the air get cold.", ok: false, fb: "“The air” là số ít nên “gets”." },
        { t: "I see. So the pipe eats the air.", ok: false, fb: "Ống đồng không ăn không khí đâu! Nó lấy nhiệt đi." } ] },
    { say: "Ice is frozen water. It melts when it is warm.",
      card: { w: "melt", pic: "🫠", ex: "Ice melts in the sun." },
      choices: [
        { t: "So ice melts in the sun?", ok: true , fb: "Yes, it does! +10" },
        { t: "So ice melt in the sun?", ok: false, fb: "“Ice” là số ít nên “melts”." },
        { t: "So ice is a hot soup?", ok: false, fb: "Haha! Băng lạnh, không phải súp nóng. Thử “So ice melts in the sun?”" } ] }
  ]
},
{
  name: "Wendy – Aviation Engineer", color: 0xd9480f, place: "invent", x: 8.0, z: 9.5, minLv: 5,
  steps: [
    { say: "People need oxygen to breathe. High in the sky, the air is thin.",
      card: { w: "breathe", pic: "😮‍💨", ex: "We breathe air every day." },
      choices: [
        { t: "So pilots take oxygen with them?", ok: true , fb: "Yes, in an oxygen tank! +10" },
        { t: "So pilots takes oxygen with them?", ok: false, fb: "“Pilots” là số nhiều nên “take”." },
        { t: "So pilots breathe a water?", ok: false, fb: "Phi công cần oxy, không phải nước. Thử “take oxygen with them”." } ] },
    { say: "The Wright brothers built a plane with two wings. Their first flight was in 1903.",
      card: { w: "wings", pic: "🛩️", ex: "A bird has two wings." },
      q: { w: "When was …?", pic: "📅", ex: "When was your birthday?" },
      choices: [
        { t: "Wow! That was a long time ago.", ok: true , fb: "It was! +10" },
        { t: "Wow! That is a long time ago.", ok: false, fb: "Chuyện đã xảy ra nên dùng quá khứ “was”." },
        { t: "Wow! That was long time ago.", ok: false, fb: "Thiếu “a”: “a long time ago”." } ] },
    { say: "A plane flies because air moves over the wings. It pushes the plane up.",
      card: { w: "push up", pic: "⬆️", ex: "The wind can push a kite up." },
      choices: [
        { t: "Interesting! I want to build a plane.", ok: true , fb: "Great dream! +10" },
        { t: "Interesting! I want build a plane.", ok: false, fb: "Sau “want” cần “to”: “want to build”." },
        { t: "Interesting! I want to eat a plane.", ok: false, fb: "Haha! Máy bay không ăn được. Thử “I want to build a plane.”" } ] }
  ]
},
{
  name: "Rex – Reef Diver", color: 0x4063fd, place: "aquarium", x: -16, z: 21.4,
  steps: [
    { say: "Hello! I'm a diver. I feed the fish every day.",
      card: { w: "feed", pic: "🍤", ex: "I feed the fish at ten o'clock." },
      choices: [
        { t: "Wow! Can I help you feed them?", ok: true, fb: "Nice and polite! +10" },
        { t: "Wow! Can I help you feeding them?", ok: false, fb: "Sau “help you” dùng “feed”, không thêm -ing." },
        { t: "Wow! I am a fish, too.", ok: false, fb: "Haha! Bạn không phải cá đâu. Thử “Can I help you feed them?”" } ] },
    { say: "Look! The small fish eat first. The big fish wait.",
      card: { w: "wait", pic: "⏳", ex: "Please wait for me." },
      q: { w: "What do … eat?", pic: "🍽️", ex: "What do turtles eat?" },
      choices: [
        { t: "What do the big fish eat?", ok: true, fb: "Good question! +10" },
        { t: "What the big fish eat?", ok: false, fb: "Thiếu “do”: “What do the big fish eat?”" },
        { t: "I eat the big fish.", ok: false, fb: "Haha! Đừng ăn cá nhé. Hỏi “What do the big fish eat?”" } ] },
    { say: "They eat small shrimp and fish food. I swim and drop it.",
      card: { w: "drop", pic: "⬇️", ex: "Drop the food slowly." },
      choices: [
        { t: "That sounds fun! I like swimming.", ok: true, fb: "Me too! +10" },
        { t: "That sounds fun! I like swim.", ok: false, fb: "Sau “like” dùng “swimming” (động từ + -ing)." },
        { t: "That sounds fun! I like swims.", ok: false, fb: "Sau “I like” dùng “swimming”." } ] }
  ]
},
{
  name: "Nia – Marine Biologist", color: 0x1492a7, place: "aquarium", x: -8.4, z: 20.4, minLv: 5,
  steps: [
    { say: "I study sea animals. This reef is a home for many fish.",
      card: { w: "study", pic: "📚", ex: "I study English every day." },
      q: { w: "Why is … important?", pic: "❓", ex: "Why is water important?" },
      choices: [
        { t: "Really? Why is the reef important?", ok: true, fb: "Great question! +10" },
        { t: "Really? Why the reef is important?", ok: false, fb: "Đưa “is” lên trước: “Why is the reef important?”" },
        { t: "Really? Why important is the reef?", ok: false, fb: "Thứ tự từ: “Why is the reef important?”" } ] },
    { say: "Fish hide in the coral. They find food and stay safe there.",
      card: { w: "safe", pic: "🛟", ex: "The fish are safe in the coral." },
      choices: [
        { t: "I see. The coral is their home.", ok: true, fb: "Exactly! +10" },
        { t: "I see. The coral are their home.", ok: false, fb: "“The coral” là số ít nên dùng “is”." },
        { t: "I see. The coral is their house of eat.", ok: false, fb: "Nói đơn giản: “The coral is their home.”" } ] },
    { say: "Warm water and trash can hurt the coral. We must take care of it.",
      card: { w: "take care of", pic: "🤲", ex: "I take care of my little dog." },
      choices: [
        { t: "I will take care of the ocean.", ok: true, fb: "Lovely promise! +10" },
        { t: "I will taking care of the ocean.", ok: false, fb: "Sau “will” dùng động từ nguyên mẫu: “take”." },
        { t: "I will take care the ocean.", ok: false, fb: "Thiếu “of”: “take care of”." } ] }
  ]
},
{
  name: "Quynh – Tunnel Guide", color: 0x10b981, place: "aquarium", x: 5.6, z: 0.4,
  steps: [
    { say: "Welcome to the glass tunnel! Please walk slowly and look up.",
      card: { w: "look up", pic: "👀", ex: "Look up! There is a bird." },
      choices: [
        { t: "Thank you! I can see a big shark.", ok: true, fb: "Yes, it's right above you! +10" },
        { t: "Thank you! I can saw a big shark.", ok: false, fb: "Sau “can” dùng “see”, không dùng “saw”." },
        { t: "Thank you! I can see a big sharks.", ok: false, fb: "“a big shark” – dùng “a” thì danh từ số ít." } ] },
    { say: "That big shark swims over our heads. It looks scary, but it is calm.",
      card: { w: "calm", pic: "😌", ex: "The sea is calm today." },
      q: { w: "Is it …?", pic: "🤔", ex: "Is it a fish?" },
      choices: [
        { t: "Is the shark dangerous?", ok: true, fb: "Good question! +10" },
        { t: "The shark is dangerous?", ok: false, fb: "Câu hỏi: đưa “Is” lên trước: “Is the shark dangerous?”" },
        { t: "Are the shark dangerous?", ok: false, fb: "“The shark” là số ít nên dùng “Is”." } ] },
    { say: "The jellyfish glows in the dark. Many deep sea animals make light.",
      card: { w: "glow", pic: "✨", ex: "The star glows at night." },
      choices: [
        { t: "Wow! It glows blue.", ok: true, fb: "So pretty! +10" },
        { t: "Wow! It glow blue.", ok: false, fb: "“It” là số ít nên “glows”." },
        { t: "Wow! It glowing blue.", ok: false, fb: "Thiếu “is”: “It is glowing” hoặc “It glows”." } ] }
  ]
},
{
  name: "Sandy – Turtle Keeper", color: 0xe67e22, place: "aquarium", x: -4.2, z: 8, minLv: 5,
  steps: [
    { say: "This turtle ate a plastic bag. It thought the bag was a jellyfish.",
      card: { w: "plastic", pic: "🛍️", ex: "Plastic bags are bad for the sea." },
      choices: [
        { t: "Oh no! Is the turtle OK now?", ok: true, fb: "Kind question! +10" },
        { t: "Oh no! The turtle is OK now?", ok: false, fb: "Câu hỏi: đưa “Is” lên trước: “Is the turtle OK now?”" },
        { t: "Oh no! Are turtle OK now?", ok: false, fb: "Dùng “Is the turtle OK now?”" } ] },
    { say: "Yes, it is better now. We helped it and it can swim again.",
      card: { w: "better", pic: "📈", ex: "I feel better today." },
      q: { w: "How can we …?", pic: "🙋", ex: "How can we help animals?" },
      choices: [
        { t: "How can we help the ocean?", ok: true, fb: "Great idea! +10" },
        { t: "How we can help the ocean?", ok: false, fb: "Thứ tự từ: “How can we help the ocean?”" },
        { t: "How can we helping the ocean?", ok: false, fb: "Sau “can” dùng “help”." } ] },
    { say: "Use a bottle, not a bag. Pick up trash on the beach, too.",
      card: { w: "pick up", pic: "🧤", ex: "Please pick up the trash." },
      choices: [
        { t: "I will pick up the trash.", ok: true, fb: "Thank you! +10" },
        { t: "I will picks up the trash.", ok: false, fb: "Sau “will” dùng động từ nguyên mẫu: “pick up”." },
        { t: "I will pick up trash the.", ok: false, fb: "Thứ tự từ: “pick up the trash”." } ] }
  ]
},
{
  name: "Poppy – Young Visitor", color: 0xfc776c, place: "aquarium", x: 6.4, z: 15.2,
  steps: [
    { say: "Hi! I'm Poppy. Look! I found a crab. It walks sideways!",
      card: { w: "sideways", pic: "↔️", ex: "The crab walks sideways." },
      choices: [
        { t: "Wow! It is so funny.", ok: true, fb: "It is! +10" },
        { t: "Wow! It so funny.", ok: false, fb: "Thiếu “is”: “It is so funny.”" },
        { t: "Wow! It are so funny.", ok: false, fb: "“It” đi với “is”." } ] },
    { say: "I like the penguins best. They look like little waiters!",
      card: { w: "waiter", pic: "🤵", ex: "The waiter brings the food." },
      q: { w: "Which … do you like?", pic: "👉", ex: "Which animal do you like?" },
      choices: [
        { t: "Which animal do you like best?", ok: true, fb: "Nice question! +10" },
        { t: "Which animal you like best?", ok: false, fb: "Thiếu “do”: “Which animal do you like best?”" },
        { t: "Which animal do you likes best?", ok: false, fb: "Sau “do you” dùng “like”, không thêm s." } ] },
    { say: "My favourite is the seahorse. The dad seahorse carries the babies!",
      card: { w: "carry", pic: "🎒", ex: "I carry my bag to school." },
      choices: [
        { t: "Really? That is amazing!", ok: true, fb: "It is amazing! +10" },
        { t: "Really? That is amazed!", ok: false, fb: "Nói về sự việc: “amazing”." },
        { t: "Really? That amazing!", ok: false, fb: "Thiếu “is”: “That is amazing!”" } ] }
  ]
},
{
  name: "Stella – Touch Pool Staff", color: 0xca5e83, place: "aquarium", x: -21.8, z: -27.2,
  steps: [
    { say: "Welcome to the touch pool! Use two fingers and be gentle.",
      card: { w: "gentle", pic: "🤏", ex: "Be gentle with the baby." },
      choices: [
        { t: "OK. Can I touch the starfish?", ok: true, fb: "Polite question! +10" },
        { t: "OK. I can touch the starfish?", ok: false, fb: "Hỏi lịch sự: “Can I touch the starfish?”" },
        { t: "OK. Can I touching the starfish?", ok: false, fb: "Sau “Can I” dùng “touch”." } ] },
    { say: "Yes, you can. But wash your hands first, and don't pick it up.",
      card: { w: "wash", pic: "🧼", ex: "Wash your hands before lunch." },
      q: { w: "Can I …?", pic: "🙋", ex: "Can I try?" },
      choices: [
        { t: "OK. I will wash my hands.", ok: true, fb: "Good habit! +10" },
        { t: "OK. I will washing my hands.", ok: false, fb: "Sau “will” dùng “wash”." },
        { t: "OK. I will wash me hands.", ok: false, fb: "Dùng “my” (của tôi): “my hands”." } ] },
    { say: "Now feel the starfish. It has tiny feet under its arms.",
      card: { w: "feel", pic: "🖐️", ex: "Feel the soft sand." },
      choices: [
        { t: "Wow! It feels rough.", ok: true, fb: "Yes, a bit rough! +10" },
        { t: "Wow! It feel rough.", ok: false, fb: "“It” là số ít nên “feels”." },
        { t: "Wow! It feels roughly.", ok: false, fb: "Sau “feels” dùng tính từ “rough”." } ] }
  ]
},
{
  name: "Nora – Weather Forecaster", color: 0x3b82f6, place: "nature", x: -17, z: -5.2,
  steps: [
    { say: "Good morning! I tell people about the weather. Today will be sunny.",
      card: { w: "sunny", pic: "☀️", ex: "It is sunny and warm." },
      choices: [
        { t: "Great! Can I go to the park?", ok: true, fb: "Fun idea! +10" },
        { t: "Great! Can I going to the park?", ok: false, fb: "Sau “Can I” dùng “go”." },
        { t: "Great! I can to go to the park?", ok: false, fb: "Hỏi lịch sự: “Can I go to the park?”" } ] },
    { say: "I read the degrees on this board. It shows how hot or cold the air is.",
      card: { w: "degree", pic: "🌡️", ex: "It is thirty degrees today." },
      q: { w: "What's the weather like …?", pic: "🌤️", ex: "What's the weather like today?" },
      choices: [
        { t: "What is the weather like tomorrow?", ok: true, fb: "Good question! +10" },
        { t: "What the weather like tomorrow?", ok: false, fb: "Thiếu “is”: “What is the weather like?”" },
        { t: "How the weather tomorrow?", ok: false, fb: "Hỏi thời tiết: “What is the weather like?”" } ] },
    { say: "Tomorrow it will rain in the afternoon. Please take an umbrella!",
      card: { w: "afternoon", pic: "🌇", ex: "I play games in the afternoon." },
      choices: [
        { t: "Thank you. I will take an umbrella.", ok: true, fb: "Good plan! +10" },
        { t: "Thank you. I will taking an umbrella.", ok: false, fb: "Sau “will” dùng “take”." },
        { t: "Thank you. I will take a umbrella.", ok: false, fb: "Trước nguyên âm dùng “an”: “an umbrella”." } ] }
  ]
},
{
  name: "Rowan – Geographer", color: 0xcc6600, place: "nature", x: 20.5, z: 15.8, minLv: 5,
  steps: [
    { say: "A geographer studies the Earth. We look at mountains, rivers and deserts.",
      card: { w: "geographer", pic: "🧑‍🏫", ex: "A geographer reads many maps." },
      choices: [
        { t: "That sounds interesting! Where is the biggest desert?", ok: true, fb: "Great question! +10" },
        { t: "That sounds interesting! Where the biggest desert is?", ok: false, fb: "Câu hỏi: “Where is the biggest desert?”" },
        { t: "That sounds interesting! Where are the biggest desert?", ok: false, fb: "“desert” là số ít nên dùng “is”." } ] },
    { say: "There are seven continents. Asia is the biggest one, and Viet Nam is in Asia.",
      card: { w: "biggest", pic: "📏", ex: "Asia is the biggest continent." },
      q: { w: "Which … is the …?", pic: "❓", ex: "Which animal is the biggest?" },
      choices: [
        { t: "Which continent is the smallest?", ok: true, fb: "Oceania! +10" },
        { t: "Which continent the smallest is?", ok: false, fb: "Thứ tự từ: “Which continent is the smallest?”" },
        { t: "Which continent is the small?", ok: false, fb: "So sánh nhất: “the smallest”." } ] },
    { say: "A compass shows north, south, east and west. The needle points north.",
      card: { w: "point", pic: "👉", ex: "The arrow points to the left." },
      choices: [
        { t: "Cool! Which way is east?", ok: true, fb: "That way! +10" },
        { t: "Cool! Which way east is?", ok: false, fb: "Thứ tự từ: “Which way is east?”" },
        { t: "Cool! Where way is east?", ok: false, fb: "Hỏi hướng đi: “Which way is east?”" } ] }
  ]
},
{
  name: "Ranger Pete – Forest Ranger", color: 0x2ca02c, place: "nature", x: 3.8, z: 3.6,
  steps: [
    { say: "I look after this forest. Trees give us clean air and homes for animals.",
      card: { w: "forest", pic: "🌲", ex: "Many animals live in the forest." },
      choices: [
        { t: "Wow! Trees help us a lot.", ok: true, fb: "They do! +10" },
        { t: "Wow! Trees helps us a lot.", ok: false, fb: "“Trees” là số nhiều nên dùng “help”." },
        { t: "Wow! Trees help we a lot.", ok: false, fb: "Sau động từ dùng “us”." } ] },
    { say: "Please don't pick the flowers. Don't leave rubbish in the forest, too.",
      card: { w: "leave", pic: "🚮", ex: "Don't leave your bag here." },
      q: { w: "Can I …?", pic: "🙋", ex: "Can I take a photo?" },
      choices: [
        { t: "OK. Can I take a photo?", ok: true, fb: "Yes, you can! +10" },
        { t: "OK. I can take a photo?", ok: false, fb: "Hỏi lịch sự: “Can I take a photo?”" },
        { t: "OK. Can I taking a photo?", ok: false, fb: "Sau “Can I” dùng “take”." } ] },
    { say: "Every tree starts as a seed. We plant new trees every year.",
      card: { w: "seed", pic: "🌰", ex: "A small seed grows into a big tree." },
      choices: [
        { t: "Can I plant a tree, too?", ok: true, fb: "Of course! +10" },
        { t: "Can I plants a tree, too?", ok: false, fb: "Sau “Can I” dùng “plant”." },
        { t: "Can I plant a tree to?", ok: false, fb: "“too” (cũng) viết có hai chữ o." } ] }
  ]
},
{
  name: "Sue – Recycling Guide", color: 0x109fba, place: "nature", x: -6, z: -26.5,
  steps: [
    { say: "Welcome! We sort our rubbish here. Plastic goes in the yellow bin.",
      card: { w: "sort", pic: "🗂️", ex: "Sort the toys by colour." },
      choices: [
        { t: "Where does paper go?", ok: true, fb: "In the blue bin! +10" },
        { t: "Where paper goes?", ok: false, fb: "Thiếu “does”: “Where does paper go?”" },
        { t: "Where does paper goes?", ok: false, fb: "Sau “does” dùng “go”." } ] },
    { say: "Paper goes in the blue bin. Glass goes in the green bin.",
      card: { w: "throw away", pic: "🗑️", ex: "Don't throw away old books." },
      q: { w: "What goes in …?", pic: "❓", ex: "What goes in the red bin?" },
      choices: [
        { t: "What goes in the gray bin?", ok: true, fb: "Metal cans! +10" },
        { t: "What go in the gray bin?", ok: false, fb: "“What goes …” – dùng “goes” (số ít)." },
        { t: "What goes the gray bin?", ok: false, fb: "Thiếu “in”: “What goes in the gray bin?”" } ] },
    { say: "Metal cans go in the gray bin. Food waste can become compost.",
      card: { w: "reuse", pic: "♻️", ex: "We reuse old jars." },
      choices: [
        { t: "Great! I will recycle at home.", ok: true, fb: "Lovely! +10" },
        { t: "Great! I will recycling at home.", ok: false, fb: "Sau “will” dùng “recycle”." },
        { t: "Great! I will recycle in home.", ok: false, fb: "Ở nhà: “at home”." } ] }
  ]
},
{
  name: "Nam – Little Gardener", color: 0x81d41a, place: "nature", x: -23, z: -8.6,
  steps: [
    { say: "Hi! I'm Nam. I'm planting a small tree. Do you want to help me?",
      card: { w: "plant", pic: "🌳", ex: "We plant a tree today." },
      choices: [
        { t: "Yes, I do. What can I do?", ok: true, fb: "Thank you! +10" },
        { t: "Yes, I want. What can I do?", ok: false, fb: "Trả lời “Yes, I do.”" },
        { t: "Yes, I do. What I can do?", ok: false, fb: "Thứ tự từ: “What can I do?”" } ] },
    { say: "First, dig a small hole. Then put the seedling in the soil.",
      card: { w: "dig", pic: "⛏️", ex: "Dig a hole for the seed." },
      q: { w: "How do you …?", pic: "🤔", ex: "How do you plant a seed?" },
      choices: [
        { t: "How do you water it?", ok: true, fb: "With a little water! +10" },
        { t: "How you water it?", ok: false, fb: "Thiếu “do”: “How do you water it?”" },
        { t: "How do you watering it?", ok: false, fb: "Sau “do you” dùng “water”." } ] },
    { say: "Water it every day. In one month, it will grow big.",
      card: { w: "grow", pic: "📈", ex: "Plants grow in the sun." },
      choices: [
        { t: "I will water it every day.", ok: true, fb: "Great helper! +10" },
        { t: "I will waters it every day.", ok: false, fb: "Sau “will” dùng “water”." },
        { t: "I will water it every days.", ok: false, fb: "“every day” – “day” ở số ít." } ] }
  ]
},
{
  name: "Piper – Climate Scientist", color: 0xb75355, place: "nature", x: 21.5, z: -5.5, minLv: 5,
  steps: [
    { say: "I study the weather over many years. We call that the climate.",
      card: { w: "climate", pic: "🌐", ex: "The climate here is warm and wet." },
      choices: [
        { t: "What is the climate like in Viet Nam?", ok: true, fb: "Good question! +10" },
        { t: "What the climate like in Viet Nam?", ok: false, fb: "Thiếu “is”: “What is the climate like …?”" },
        { t: "How is the climate Viet Nam?", ok: false, fb: "Dùng “What is the climate like in Viet Nam?”" } ] },
    { say: "Viet Nam is warm and wet. It has a rainy season and a dry season.",
      card: { w: "season", pic: "🗓️", ex: "My favourite season is spring." },
      q: { w: "What's your favourite …?", pic: "⭐", ex: "What's your favourite season?" },
      choices: [
        { t: "I like the dry season best.", ok: true, fb: "Nice answer! +10" },
        { t: "I like dry season best.", ok: false, fb: "Dùng “the dry season”." },
        { t: "I likes the dry season best.", ok: false, fb: "“I” đi với “like”." } ] },
    { say: "The Earth is getting warmer, but we can help. Small things matter: save energy and plant trees.",
      card: { w: "save energy", pic: "🔋", ex: "Turn off the light to save energy." },
      choices: [
        { t: "I will turn off the light.", ok: true, fb: "Every little helps! +10" },
        { t: "I will turning off the light.", ok: false, fb: "Sau “will” dùng “turn off”." },
        { t: "I will turn off light the.", ok: false, fb: "Thứ tự từ: “turn off the light”." } ] }
  ]
},
/* ===== 01/12 đợt 4: NPC CÔNG XƯỞNG CƠ KHÍ (place: "workshop") – thêm ngay dưới dòng này ===== */
{
  name: "Bruno – Bike Mechanic", color: 0x1971c2, place: "workshop", x: -24.4, z: 15.6,
  steps: [
    { say: "Hi! Your bike looks sad. What is wrong with it?",
      card: { w: "The chain is loose.", pic: "🚲", ex: "The chain is loose, so the bike is slow." },
      choices: [
        { t: "The chain is loose.", ok: true, fb: "I can fix it. +10" },
        { t: "The chain are loose.", ok: false, fb: "“Chain” là số ít: “The chain is loose.”" },
        { t: "My bike is eating.", ok: false, fb: "Haha! Tell me what is wrong with the chain." } ] },
    { say: "I need a tool to fix it. What do you use to tighten a bolt?",
      q: { w: "What do you use to …?", pic: "❓", ex: "What do you use to tighten a bolt?" },
      card: { w: "I use a wrench.", pic: "🔧", ex: "I use a wrench to tighten a bolt." },
      choices: [
        { t: "I use a wrench.", ok: true, fb: "Right! A wrench turns the bolt. +10" },
        { t: "I use a banana.", ok: false, fb: "Haha! Think of a tool." },
        { t: "Use I a wrench.", ok: false, fb: "Thứ tự: “I use a wrench.”" } ] },
    { say: "All done! Put some oil on the chain every week.",
      card: { w: "Thank you very much!", pic: "🙏", ex: "Thank you very much for your help." },
      choices: [
        { t: "Thank you very much!", ok: true, fb: "You are welcome! +10" },
        { t: "Thanks you very much.", ok: false, fb: "Nói “Thank you” hoặc “Thanks”, không ghép “Thanks you”." },
        { t: "Very thank!", ok: false, fb: "Say “Thank you very much!”" } ] }
  ]
},
{
  name: "Uncle Bay – Bus Driver", color: 0xe8590c, place: "workshop", x: 3.2, z: -22.4,
  steps: [
    { say: "Hello! I drive the number 7 bus. How do you go to school?",
      q: { w: "How do you go to …?", pic: "❓", ex: "How do you go to school?" },
      card: { w: "I go to school by bus.", pic: "🚌", ex: "I go to school by bus." },
      choices: [
        { t: "I go to school by bus.", ok: true, fb: "Nice! Buses are fun. +10" },
        { t: "I go to school on bus the.", ok: false, fb: "Thứ tự: “by bus”." },
        { t: "I am go to school by bus.", ok: false, fb: "Sau “I” dùng “go”, không dùng “am go”." } ] },
    { say: "Some children walk or ride a bike. Do you ever take a train?",
      card: { w: "I sometimes go by train.", pic: "🚆", ex: "I sometimes go to the city by train." },
      choices: [
        { t: "Yes, I sometimes go by train.", ok: true, fb: "Great! +10" },
        { t: "Yes, I sometimes by go train.", ok: false, fb: "Thứ tự: “go by train”." },
        { t: "Yes, I sometimes goes by train.", ok: false, fb: "Với “I” dùng “go”, không phải “goes”." } ] },
    { say: "The bus is full today. Please be kind to the other people.",
      card: { w: "Can I sit here, please?", pic: "💺", ex: "Excuse me, can I sit here, please?" },
      choices: [
        { t: "Can I sit here, please?", ok: true, fb: "Very polite! +10" },
        { t: "I sit here can?", ok: false, fb: "Câu hỏi: “Can I sit here?”" },
        { t: "Where sit I?", ok: false, fb: "Try “Can I sit here, please?”" } ] }
  ]
},
{
  name: "Tomas – Tool Keeper", color: 0x7f5539, place: "workshop", x: -30.0, z: 7.8,
  steps: [
    { say: "Welcome to the tool wall! What do you need today?",
      card: { w: "I need a screwdriver, please.", pic: "🪛", ex: "I need a screwdriver, please." },
      choices: [
        { t: "I need a screwdriver, please.", ok: true, fb: "Here you are. +10" },
        { t: "I needs a screwdriver.", ok: false, fb: "Với “I” dùng “need”, không thêm s." },
        { t: "Screwdriver need I.", ok: false, fb: "Thứ tự: “I need a screwdriver.”" } ] },
    { say: "It has a yellow handle. What do you want to do with it?",
      q: { w: "What do you want to do …?", pic: "❓", ex: "What do you want to do with it?" },
      card: { w: "I want to fix my toy.", pic: "🧸", ex: "I want to fix my toy robot." },
      choices: [
        { t: "I want to fix my toy.", ok: true, fb: "A good plan! +10" },
        { t: "I want fix my toy.", ok: false, fb: "Sau “want” cần “to”: “want to fix”." },
        { t: "I want to fixing my toy.", ok: false, fb: "Sau “to” dùng động từ nguyên mẫu: “to fix”." } ] },
    { say: "Be careful! Ask an adult before you use a power tool.",
      card: { w: "Can you help me, please?", pic: "🤝", ex: "Can you help me, please?" },
      choices: [
        { t: "Can you help me, please?", ok: true, fb: "Safe and smart! +10" },
        { t: "You can help me please?", ok: false, fb: "Câu hỏi: “Can you help me?”" },
        { t: "Help me can you?", ok: false, fb: "Thứ tự: “Can you help me?”" } ] }
  ]
},
{
  name: "Wanda – Welder", color: 0xf03e3e, place: "workshop", x: -22.2, z: 24.0,
  steps: [
    { say: "Hi, I am a welder. I join metal with hot sparks. What do I wear on my face?",
      q: { w: "What do I wear …?", pic: "❓", ex: "What do I wear on my face?" },
      card: { w: "You wear a welding mask.", pic: "🥽", ex: "You wear a welding mask to protect your eyes." },
      choices: [
        { t: "You wear a welding mask.", ok: true, fb: "Yes! It protects your eyes. +10" },
        { t: "You wear a swimming hat.", ok: false, fb: "Haha! Not for swimming. Think of sparks." },
        { t: "You wearing a welding mask.", ok: false, fb: "Dùng “You wear …”, không dùng -ing." } ] },
    { say: "Right! The machines are very loud. What do I put on my ears?",
      card: { w: "You put on ear muffs.", pic: "🎧", ex: "You put on ear muffs near loud machines." },
      choices: [
        { t: "You put on ear muffs.", ok: true, fb: "Good job! +10" },
        { t: "You put ear muffs on in.", ok: false, fb: "Nói “put on ear muffs”." },
        { t: "You eat ear muffs.", ok: false, fb: "Haha! Not food. We wear them." } ] },
    { say: "Safety first! Look, the metal is still hot. Can I touch it?",
      card: { w: "You must not touch it.", pic: "🔥", ex: "You must not touch the hot metal." },
      choices: [
        { t: "No, you must not touch it.", ok: true, fb: "Correct! It can burn you. +10" },
        { t: "Yes, you must touch it.", ok: false, fb: "Kim loại nóng sẽ làm bỏng tay!" },
        { t: "No, you not must touch it.", ok: false, fb: "Dùng “must not”, không phải “not must”." } ] }
  ]
},
{
  name: "Maya – Helicopter Pilot", color: 0x1098ad, place: "workshop", x: -9.0, z: -9.5,
  steps: [
    { say: "Hello! I fly a helicopter. What can a helicopter do?",
      q: { w: "What can … do?", pic: "❓", ex: "What can a helicopter do?" },
      card: { w: "It can fly up and down.", pic: "🚁", ex: "A helicopter can fly up and down." },
      choices: [
        { t: "It can fly up and down.", ok: true, fb: "Yes! It can even stay in the air. +10" },
        { t: "It can swims in the sea.", ok: false, fb: "Cá mới bơi; trực thăng thì bay." },
        { t: "It can flying up and down.", ok: false, fb: "Sau “can” dùng động từ nguyên mẫu: “can fly”." } ] },
    { say: "Today I will take a sick man to the hospital. Where will I fly?",
      card: { w: "You will fly to the hospital.", pic: "🏥", ex: "You will fly to the hospital." },
      choices: [
        { t: "You will fly to the hospital.", ok: true, fb: "Right. Safe flight! +10" },
        { t: "You will to fly to hospital.", ok: false, fb: "Sau “will” không có “to”: “will fly”." },
        { t: "You will fly to the moon.", ok: false, fb: "Haha! Not that far." } ] },
    { say: "It is windy today. What is the weather like?",
      card: { w: "It's windy and cloudy.", pic: "☁️", ex: "It's windy and cloudy today." },
      choices: [
        { t: "It's windy and cloudy.", ok: true, fb: "Good! Hold on tight. +10" },
        { t: "It windy and cloudy.", ok: false, fb: "Thiếu “is”: “It's windy”." },
        { t: "It's wind and cloud.", ok: false, fb: "Dùng tính từ: windy, cloudy." } ] }
  ]
},
{
  name: "Captain Roy – Ship Captain", color: 0x1864ab, place: "workshop", x: 29.7, z: -27.4, minLv: 5,
  steps: [
    { say: "Ahoy! I am Captain Roy. Look at my big ship. What does a cargo ship carry?",
      q: { w: "What does … carry?", pic: "❓", ex: "What does a ship carry?" },
      card: { w: "It carries big boxes.", pic: "🚢", ex: "A cargo ship carries big boxes." },
      choices: [
        { t: "It carries big boxes.", ok: true, fb: "Yes! Boxes from far away. +10" },
        { t: "It carry big boxes.", ok: false, fb: "Với “It” động từ thêm -s: “carries”." },
        { t: "It carries big a box.", ok: false, fb: "Thứ tự: “a big box”." } ] },
    { say: "Last week we sailed for five days. How did you travel on your last trip?",
      q: { w: "How did you …?", pic: "❓", ex: "How did you travel on your last trip?" },
      card: { w: "I travelled by train.", pic: "🚆", ex: "I travelled by train last summer." },
      choices: [
        { t: "I travelled by train.", ok: true, fb: "Nice trip! +10" },
        { t: "I travel by train yesterday.", ok: false, fb: "Quá khứ: “travelled”." },
        { t: "I did travelled by train.", ok: false, fb: "Sau “did” dùng nguyên mẫu; nói “I travelled”." } ] },
    { say: "Look! A submarine is under the water. Would you like to go inside?",
      card: { w: "Yes, I would like to go.", pic: "🌊", ex: "Yes, I would like to go inside the submarine." },
      choices: [
        { t: "Yes, I would like to go inside.", ok: true, fb: "Great! Hold your breath. +10" },
        { t: "Yes, I would like go inside.", ok: false, fb: "Cần “to”: “would like to go”." },
        { t: "Yes, I like would to go inside.", ok: false, fb: "Thứ tự: “would like to”." } ] }
  ]
},
{
  name: "Lina – Robot Technician", color: 0x7048e8, place: "workshop", x: 22.5, z: -2.8, minLv: 5,
  steps: [
    { say: "Hi! I program this robot arm. It works on the conveyor belt. What does it do?",
      q: { w: "What does … do?", pic: "❓", ex: "What does the robot arm do?" },
      card: { w: "It picks up the boxes.", pic: "🦾", ex: "The robot arm picks up the boxes." },
      choices: [
        { t: "It picks up the boxes.", ok: true, fb: "Yes! It never gets tired. +10" },
        { t: "It pick up the boxes.", ok: false, fb: "Với “It” thêm -s: “picks up”." },
        { t: "It picks the up boxes.", ok: false, fb: "Thứ tự: “picks up the boxes”." } ] },
    { say: "The robot works all day. Who is faster at this job, a robot or a person?",
      card: { w: "A robot is faster than me.", pic: "⚡", ex: "A robot is faster than a person at this job." },
      choices: [
        { t: "A robot is faster than me.", ok: true, fb: "True! Good comparison. +10" },
        { t: "A robot is more fast than me.", ok: false, fb: "Nhanh hơn: fast → faster." },
        { t: "A robot is fastest than me.", ok: false, fb: "So sánh hơn: “faster … than”." } ] },
    { say: "But a person has ideas. Can a robot think like you?",
      card: { w: "A robot can't think like me.", pic: "🧠", ex: "A robot can't think like a person." },
      choices: [
        { t: "No, a robot can't think like me.", ok: true, fb: "Right! You are creative. +10" },
        { t: "No, a robot not can think.", ok: false, fb: "Dùng “can't”, không phải “not can”." },
        { t: "Yes, a robot can thinking.", ok: false, fb: "Sau “can” dùng nguyên mẫu: “can think”." } ] }
  ]
},
{
  name: "Ms. Dung – Safety Officer", color: 0x2f9e44, place: "workshop", x: -6.2, z: 24.0,
  steps: [
    { say: "Good morning! Welcome to the workshop. We have safety rules here. Can we run in the workshop?",
      card: { w: "No, we can't run here.", pic: "🚫", ex: "No, we can't run in the workshop." },
      choices: [
        { t: "No, we can't run here.", ok: true, fb: "Right! Walk, please. +10" },
        { t: "Yes, we can running here.", ok: false, fb: "Chạy trong xưởng rất nguy hiểm!" },
        { t: "No, we not run here.", ok: false, fb: "Dùng “can't” hoặc “don't”: “we don't run”." } ] },
    { say: "Good! What should you do when you see a warning sign?",
      q: { w: "What should you do …?", pic: "❓", ex: "What should you do when you see a warning sign?" },
      card: { w: "I should read it.", pic: "⚠️", ex: "I should read the warning sign." },
      choices: [
        { t: "I should read it.", ok: true, fb: "Yes! Signs keep us safe. +10" },
        { t: "I should to read it.", ok: false, fb: "Sau “should” không có “to”." },
        { t: "I should eat it.", ok: false, fb: "Haha! Please read it." } ] },
    { say: "Last one. The floor is wet. How do you walk?",
      card: { w: "I walk slowly.", pic: "🐢", ex: "I walk slowly on a wet floor." },
      choices: [
        { t: "I walk slowly.", ok: true, fb: "Smart! You are safe. +10" },
        { t: "I walk slow.", ok: false, fb: "Dùng trạng từ: “slowly”." },
        { t: "I run fast.", ok: false, fb: "Sàn ướt thì dễ ngã!" } ] }
  ]
},
/* ===== hết NPC công xưởng ===== */


/* ===== 01/12 đợt 4: NPC WORLD FOOD EXPO (place: "foodexpo") – thêm ngay dưới dòng này ===== */
{
  name: "Chef Sakura – Japan Stand", color: 0xd7263d, place: "foodexpo", x: 37.4, z: -32.3,
  steps: [
    { say: "Welcome to the Japan stand! This is hot ramen. Would you like to try it?",
      card: { w: "Can I try the ramen, please?", pic: "🍜", ex: "Can I try the ramen, please?" },
      choices: [
        { t: "Can I try the ramen, please?", ok: true, fb: "Sure! Careful, it's hot. +10" },
        { t: "I try ramen can please.", ok: false, fb: "Say “Can I try the ramen, please?”" },
        { t: "Give me the ramen now!", ok: false, fb: "Be polite. Say “Can I try …, please?”" } ] },
    { say: "Look at this white triangle. It's rice with seaweed. What is it?",
      q: { w: "What is it?", pic: "❓", ex: "What is this food?" },
      card: { w: "It's an onigiri.", pic: "🍙", ex: "It's an onigiri. It's a rice ball." },
      choices: [
        { t: "It's an onigiri.", ok: true, fb: "Yes! An onigiri is a rice ball. +10" },
        { t: "It an onigiri is.", ok: false, fb: "Say “It's an onigiri.”" },
        { t: "It's an elephant.", ok: false, fb: "Haha! Look at the white rice ball." } ] },
    { say: "In Japan, we eat noodles with chopsticks. What do you use?",
      q: { w: "What do you use?", pic: "❓", ex: "What do you use to eat noodles?" },
      card: { w: "I use chopsticks.", pic: "🥢", ex: "I use chopsticks to eat noodles." },
      choices: [
        { t: "I use chopsticks.", ok: true, fb: "Great! You eat like a Japanese chef. +10" },
        { t: "I use chopsticks eat.", ok: false, fb: "Say “I use chopsticks.”" },
        { t: "I use a bicycle.", ok: false, fb: "Haha! A bicycle is not for eating." } ] }
  ]
},
{
  name: "Chef Bao – Vietnam Stand", color: 0xd62828, place: "foodexpo", x: -1, z: -32.3,
  steps: [
    { say: "Hello! Welcome to Vietnam! This is bun cha. Where is it from?",
      q: { w: "Where is it from?", pic: "❓", ex: "Where is bun cha from?" },
      card: { w: "Bun cha is from Vietnam.", pic: "🍜", ex: "Bun cha is from Vietnam." },
      choices: [
        { t: "Bun cha is from Vietnam.", ok: true, fb: "Yes! Bun cha is from Hanoi. +10" },
        { t: "Bun cha from Vietnam is.", ok: false, fb: "Say “Bun cha is from Vietnam.”" },
        { t: "Bun cha is from the moon.", ok: false, fb: "Haha! It's from Vietnam." } ] },
    { say: "Egg coffee is my favourite drink. Is it sweet or bitter?",
      q: { w: "Is it … or …?", pic: "❓", ex: "Is it sweet or bitter?" },
      card: { w: "It's sweet and creamy.", pic: "☕", ex: "It's sweet and creamy." },
      choices: [
        { t: "It's sweet and creamy.", ok: true, fb: "Right! Egg coffee is like a dessert. +10" },
        { t: "It sweet creamy and.", ok: false, fb: "Say “It's sweet and creamy.”" },
        { t: "It's a big blue car.", ok: false, fb: "Haha! Think about the taste." } ] },
    { say: "Please take a fresh summer roll. It's for you!",
      card: { w: "Thank you very much!", pic: "🌯", ex: "Thank you very much! It's delicious." },
      choices: [
        { t: "Thank you very much!", ok: true, fb: "You're welcome! Enjoy it. +10" },
        { t: "You very thank much.", ok: false, fb: "Say “Thank you very much!”" },
        { t: "No. Go away.", ok: false, fb: "Be kind. Say “Thank you.”" } ] }
  ]
},
{
  name: "Chef Priya – India Stand", color: 0xff9933, place: "foodexpo", x: -26.6, z: -32.3, minLv: 5,
  steps: [
    { say: "Namaste! It's a hot day. Which drink is cold and sweet?",
      card: { w: "I'd like a mango lassi, please.", pic: "🥛", ex: "I'd like a mango lassi, please." },
      choices: [
        { t: "I'd like a mango lassi, please.", ok: true, fb: "Nice! A lassi is cold and sweet. +10" },
        { t: "I like a mango lassi please would.", ok: false, fb: "Say “I'd like a mango lassi, please.”" },
        { t: "I'd like a hot soup, please.", ok: false, fb: "Soup is hot. We want a cold drink." } ] },
    { say: "This curry is very spicy. Can you eat spicy food?",
      q: { w: "Can you …?", pic: "❓", ex: "Can you eat spicy food?" },
      card: { w: "Yes, I can, but not too spicy.", pic: "🌶️", ex: "Yes, I can, but not too spicy." },
      choices: [
        { t: "Yes, I can, but not too spicy.", ok: true, fb: "Good! Drink some water if it's hot. +10" },
        { t: "Yes, I can eat not too spicy.", ok: false, fb: "Say “Yes, I can, but not too spicy.”" },
        { t: "No, I can fly.", ok: false, fb: "Haha! Answer about spicy food." } ] },
    { say: "Naan is soft bread. What do we eat with naan?",
      q: { w: "What do we …?", pic: "❓", ex: "What do we eat with naan?" },
      card: { w: "We eat naan with curry.", pic: "🫓", ex: "We eat naan with curry." },
      choices: [
        { t: "We eat naan with curry.", ok: true, fb: "Yes! Naan and curry are best friends. +10" },
        { t: "We eat with curry naan.", ok: false, fb: "Say “We eat naan with curry.”" },
        { t: "We eat naan with a shoe.", ok: false, fb: "Haha! Not a shoe. Think of food." } ] }
  ]
},
{
  name: "Chef Giulia – Italy Stand", color: 0x2f9e44, place: "foodexpo", x: -34.3, z: -8.9,
  steps: [
    { say: "Welcome to Italy! We have pasta and lasagna. What would you like?",
      card: { w: "I'd like pasta, please.", pic: "🍝", ex: "I'd like pasta, please." },
      choices: [
        { t: "I'd like pasta, please.", ok: true, fb: "Perfetto! Here you are. +10" },
        { t: "I like pasta would please.", ok: false, fb: "Say “I'd like pasta, please.”" },
        { t: "I'd like a bicycle, please.", ok: false, fb: "Haha! We have food here." } ] },
    { say: "Great choice! Do you want cheese on your pasta?",
      q: { w: "Do you want …?", pic: "❓", ex: "Do you want cheese?" },
      card: { w: "Yes, please. A little cheese.", pic: "🧀", ex: "Yes, please. A little cheese." },
      choices: [
        { t: "Yes, please. A little cheese.", ok: true, fb: "Bene! A little cheese is nice. +10" },
        { t: "Yes, please. Cheese a little.", ok: false, fb: "Say “A little cheese.”" },
        { t: "Yes, I'm a cheese.", ok: false, fb: "Haha! You are not a cheese." } ] },
    { say: "Gelato is Italian ice cream. What flavour do you like?",
      q: { w: "What flavour do you like?", pic: "❓", ex: "What flavour do you like?" },
      card: { w: "I like chocolate gelato.", pic: "🍨", ex: "I like chocolate gelato." },
      choices: [
        { t: "I like chocolate gelato.", ok: true, fb: "Yum! Chocolate is a good flavour. +10" },
        { t: "I like gelato chocolate the.", ok: false, fb: "Say “I like chocolate gelato.”" },
        { t: "I like blue chairs.", ok: false, fb: "Haha! Tell me an ice cream flavour." } ] }
  ]
},
{
  name: "Chef Lupe – Mexico Stand", color: 0x17a2b8, place: "foodexpo", x: 34.3, z: -11.6,
  steps: [
    { say: "Hola! Welcome to Mexico! This is a taco. What is in a taco?",
      q: { w: "What is in …?", pic: "❓", ex: "What is in a taco?" },
      card: { w: "A taco has meat and lettuce.", pic: "🌮", ex: "A taco has meat, tomato and lettuce." },
      choices: [
        { t: "A taco has meat and lettuce.", ok: true, fb: "Yes! And tomato, too. +10" },
        { t: "A taco has meat lettuce and.", ok: false, fb: "Say “A taco has meat and lettuce.”" },
        { t: "A taco has a green frog.", ok: false, fb: "Haha! No frogs in tacos." } ] },
    { say: "Do you like guacamole? It is made from avocado.",
      q: { w: "Do you like …?", pic: "❓", ex: "Do you like guacamole?" },
      card: { w: "Yes, I do. It's delicious!", pic: "🥑", ex: "Yes, I do. It's delicious!" },
      choices: [
        { t: "Yes, I do. It's delicious!", ok: true, fb: "Great! Guacamole is good with nachos. +10" },
        { t: "Yes, I does. It's delicious!", ok: false, fb: "Say “Yes, I do.”" },
        { t: "Yes, I like do. It delicious.", ok: false, fb: "Say “Yes, I do. It's delicious!”" } ] },
    { say: "You want more? Ask me politely!",
      card: { w: "Can I have a burrito, please?", pic: "🌯", ex: "Can I have a burrito, please?" },
      choices: [
        { t: "Can I have a burrito, please?", ok: true, fb: "Of course! Here is your burrito. +10" },
        { t: "I can have burrito please a?", ok: false, fb: "Say “Can I have a burrito, please?”" },
        { t: "Give me a burrito, now!", ok: false, fb: "Be polite. Say “Can I have …, please?”" } ] }
  ]
},
{
  name: "Waiter Theo – Tableware Corner", color: 0x4dabf7, place: "foodexpo", x: -18, z: -7.3,
  steps: [
    { say: "Welcome to the tableware corner! You want some hot tea. What do you use?",
      card: { w: "I use a teacup.", pic: "🍵", ex: "I use a teacup for hot tea." },
      choices: [
        { t: "I use a teacup.", ok: true, fb: "Yes! A small teacup is perfect. +10" },
        { t: "I use teacup a.", ok: false, fb: "Say “I use a teacup.”" },
        { t: "I use a pillow.", ok: false, fb: "Haha! A pillow is for sleeping." } ] },
    { say: "The soup is hot! What do you use to eat soup?",
      q: { w: "What do you use to …?", pic: "❓", ex: "What do you use to eat soup?" },
      card: { w: "I use a spoon.", pic: "🥄", ex: "I use a spoon to eat soup." },
      choices: [
        { t: "I use a spoon.", ok: true, fb: "Right! A spoon is best for soup. +10" },
        { t: "I use soup a spoon.", ok: false, fb: "Say “I use a spoon.”" },
        { t: "I use a pencil.", ok: false, fb: "Haha! Not a pencil. Think of tableware." } ] },
    { say: "Now we eat pasta. Do you use chopsticks or a fork?",
      q: { w: "Do you use … or …?", pic: "❓", ex: "Do you use chopsticks or a fork?" },
      card: { w: "I use a fork for pasta.", pic: "🍴", ex: "I use a fork for pasta." },
      choices: [
        { t: "I use a fork for pasta.", ok: true, fb: "Great! Chopsticks are good for noodles. +10" },
        { t: "I use for pasta a fork.", ok: false, fb: "Say “I use a fork for pasta.”" },
        { t: "I use a fork for the moon.", ok: false, fb: "Haha! The question is about pasta." } ] }
  ]
},
{
  name: "Trader Omar – Spice Market", color: 0xe8590c, place: "foodexpo", x: 18, z: -7.2,
  steps: [
    { say: "Smell this! It's cinnamon. How does it smell?",
      q: { w: "How does it smell?", pic: "❓", ex: "How does cinnamon smell?" },
      card: { w: "It smells sweet.", pic: "🍂", ex: "It smells sweet and warm." },
      choices: [
        { t: "It smells sweet.", ok: true, fb: "Yes! Cinnamon is sweet and warm. +10" },
        { t: "It smell sweets.", ok: false, fb: "Say “It smells sweet.”" },
        { t: "It smells like a car.", ok: false, fb: "Haha! Smell the spice again." } ] },
    { say: "Black pepper is in this jar. What does pepper taste like?",
      q: { w: "What does … taste like?", pic: "❓", ex: "What does pepper taste like?" },
      card: { w: "It tastes hot and spicy.", pic: "🌶️", ex: "It tastes hot and spicy." },
      choices: [
        { t: "It tastes hot and spicy.", ok: true, fb: "Right! A little pepper is enough. +10" },
        { t: "It taste hot spicy and.", ok: false, fb: "Say “It tastes hot and spicy.”" },
        { t: "It tastes like ice cream.", ok: false, fb: "Haha! Ice cream is sweet. Pepper is hot." } ] },
    { say: "Soy sauce is dark and salty. Do you want some?",
      q: { w: "Do you want …?", pic: "❓", ex: "Do you want some soy sauce?" },
      card: { w: "Just a little, please.", pic: "🍶", ex: "Just a little, please." },
      choices: [
        { t: "Just a little, please.", ok: true, fb: "Good! It is very salty. +10" },
        { t: "Just little please a.", ok: false, fb: "Say “Just a little, please.”" },
        { t: "Just a little, go away!", ok: false, fb: "Be polite. Say “Just a little, please.”" } ] }
  ]
},
{
  name: "Chef Wren – Cooking Class", color: 0xf59f00, place: "foodexpo", x: -18, z: 1.5, minLv: 5,
  steps: [
    { say: "Let's cook fried rice today! First, what do we need?",
      q: { w: "What do we need?", pic: "❓", ex: "What do we need to cook fried rice?" },
      card: { w: "We need a pan and rice.", pic: "🍳", ex: "We need a pan, rice and an egg." },
      choices: [
        { t: "We need a pan and rice.", ok: true, fb: "Yes! And an egg, too. +10" },
        { t: "We need pan and a rice we.", ok: false, fb: "Say “We need a pan and rice.”" },
        { t: "We need a pan and a rocket.", ok: false, fb: "Haha! A rocket is not for cooking." } ] },
    { say: "Now we cut the carrots. Where do you cut them?",
      q: { w: "Where do you …?", pic: "❓", ex: "Where do you cut the carrots?" },
      card: { w: "I cut them on the cutting board.", pic: "🪵", ex: "I cut them on the cutting board." },
      choices: [
        { t: "I cut them on the cutting board.", ok: true, fb: "Good! Always use a cutting board. +10" },
        { t: "I cut on them cutting board the.", ok: false, fb: "Say “I cut them on the cutting board.”" },
        { t: "I cut them on the roof.", ok: false, fb: "Haha! Not on the roof!" } ] },
    { say: "The pan is very hot! What do you wear?",
      card: { w: "I wear an oven mitt.", pic: "🧤", ex: "I wear an oven mitt. The pan is hot!" },
      choices: [
        { t: "I wear an oven mitt.", ok: true, fb: "Safe cooking! Well done. +10" },
        { t: "I wear oven a mitt.", ok: false, fb: "Say “I wear an oven mitt.”" },
        { t: "I wear a swimming hat.", ok: false, fb: "Haha! A mitt keeps your hand safe." } ] }
  ]
},
{
  name: "Ms. Kim – Expo Guide", color: 0x7048e8, place: "foodexpo", x: 7.6, z: 31,
  steps: [
    { say: "Welcome to the World Food Expo! There are eleven countries here. Where are you from?",
      q: { w: "Where are you from?", pic: "❓", ex: "Where are you from?" },
      card: { w: "I'm from Vietnam.", pic: "🌏", ex: "I'm from Vietnam. I like noodles." },
      choices: [
        { t: "I'm from Vietnam.", ok: true, fb: "Nice! Vietnam has a stand here. +10" },
        { t: "I from Vietnam am.", ok: false, fb: "Say “I'm from Vietnam.”" },
        { t: "I'm from the sun.", ok: false, fb: "Haha! Tell me your country." } ] },
    { say: "Look at the big globe. Which food is from Italy?",
      q: { w: "Which … is from …?", pic: "❓", ex: "Which food is from Italy?" },
      card: { w: "Pasta is from Italy.", pic: "🍝", ex: "Pasta is from Italy." },
      choices: [
        { t: "Pasta is from Italy.", ok: true, fb: "Yes! Italy's stand is on the left. +10" },
        { t: "Pasta from is Italy.", ok: false, fb: "Say “Pasta is from Italy.”" },
        { t: "Pasta is from Mars.", ok: false, fb: "Haha! Look at the globe again." } ] },
    { say: "The Expo is big. Can I help you find a stand?",
      card: { w: "Where is the Japan stand?", pic: "🗺️", ex: "Excuse me, where is the Japan stand?" },
      choices: [
        { t: "Where is the Japan stand?", ok: true, fb: "It's at the back, on the right. Have fun! +10" },
        { t: "Where the Japan stand is?", ok: false, fb: "Say “Where is the Japan stand?”" },
        { t: "Japan stand where you?", ok: false, fb: "Say “Where is the Japan stand?”" } ] }
  ]
},
/* ===== hết NPC Food Expo ===== */


/* ===== 01/12 đợt 4: NPC HEART & MIND CENTER (place: "mindcenter") – thêm ngay dưới dòng này ===== */
{
  name: "Ms. Hope – School Counselor", color: 0xae3ec9, place: "mindcenter", x: -12, z: 22.4,
  steps: [
    { say: "Hello! Welcome to the Heart & Mind Center. How do you feel today?",
      card: { w: "I feel happy.", pic: "😊", ex: "I feel happy today." },
      choices: [
        { t: "I feel happy.", ok: true, fb: "Lovely! All feelings are OK. +10" },
        { t: "I am feel happy.", ok: false, fb: "Say “I feel happy.” (no “am”)" },
        { t: "I feel a banana.", ok: false, fb: "Haha! Name a feeling: happy, sad, calm…" } ] },
    { say: "Thank you for telling me. Why do you feel happy?",
      q: { w: "Why do you feel …?", pic: "❓", ex: "Why do you feel happy?" },
      card: { w: "I feel happy because I see my friends.", pic: "👭", ex: "I feel happy because I see my friends." },
      choices: [
        { t: "I feel happy because I see my friends.", ok: true, fb: "Great reason! Friends are special. +10" },
        { t: "I feel happy because see my friends.", ok: false, fb: "Say “because I see my friends.” (add I)" },
        { t: "Because the cat drives a bus.", ok: false, fb: "Haha! Give a real reason." } ] },
    { say: "Good! Some days we feel nervous. When do you feel nervous?",
      q: { w: "When do you feel …?", pic: "❓", ex: "When do you feel nervous?" },
      card: { w: "I feel nervous before a test.", pic: "😬", ex: "I feel nervous before a test, and that is OK." },
      choices: [
        { t: "I feel nervous before a test.", ok: true, fb: "Yes! It is normal to feel nervous. +10" },
        { t: "I feeling nervous before a test.", ok: false, fb: "Say “I feel nervous.” (feel, not feeling)" },
        { t: "I am nervous the test before.", ok: false, fb: "Say “before a test.”" } ] }
  ]
},
{
  name: "Tom – Boy After the Match", color: 0x1c7ed6, place: "mindcenter", x: -26, z: 22.4,
  steps: [
    { say: "Hi… My team lost the football match today. I feel sad.",
      card: { w: "I am sorry you feel sad.", pic: "🤗", ex: "I am sorry you feel sad. I am here." },
      choices: [
        { t: "I am sorry you feel sad.", ok: true, fb: "That is kind. Tom smiles a little. +10" },
        { t: "You are sad is bad.", ok: false, fb: "Say “I am sorry you feel sad.”" },
        { t: "Ha ha, you lost!", ok: false, fb: "That is not kind. Try “I am sorry you feel sad.”" } ] },
    { say: "Thanks. I tried my best, but we lost. What can I say to myself?",
      q: { w: "What can I say to myself?", pic: "💭", ex: "What can I say to myself?" },
      card: { w: "You did your best.", pic: "💪", ex: "You did your best. Next time will be better." },
      choices: [
        { t: "You did your best.", ok: true, fb: "Yes! Be kind to yourself. +10" },
        { t: "You are the worst.", ok: false, fb: "Be kind to yourself. Say “You did your best.”" },
        { t: "Did you best your.", ok: false, fb: "Say “You did your best.”" } ] },
    { say: "I feel a little better. Will you play with me tomorrow?",
      card: { w: "Yes, let's play together.", pic: "⚽", ex: "Yes, let's play together tomorrow." },
      choices: [
        { t: "Yes, let's play together.", ok: true, fb: "A good friend! Tom feels happy. +10" },
        { t: "Yes, let's playing together.", ok: false, fb: "Say “let's play” (no -ing)" },
        { t: "No, play alone is fine.", ok: false, fb: "Try to be a good friend: “Yes, let's play together.”" } ] }
  ]
},
{
  name: "Mia – Girl Before a Test", color: 0xf08c00, place: "mindcenter", x: -20, z: -1.2,
  steps: [
    { say: "Tomorrow I have a big test. I feel nervous. My hands are cold!",
      card: { w: "Don't worry. Take a deep breath.", pic: "🌬️", ex: "Don't worry. Take a deep breath." },
      choices: [
        { t: "Don't worry. Take a deep breath.", ok: true, fb: "Good advice! Mia breathes slowly. +10" },
        { t: "Don't worrying. Take deep breath.", ok: false, fb: "Say “Don't worry. Take a deep breath.”" },
        { t: "Worry more! The test is scary.", ok: false, fb: "Be kind: help her feel calm." } ] },
    { say: "My heart goes fast. What can I do?",
      q: { w: "What can I do?", pic: "❓", ex: "What can I do to calm down?" },
      card: { w: "You can count to ten.", pic: "🔟", ex: "You can count to ten slowly." },
      choices: [
        { t: "You can count to ten.", ok: true, fb: "One, two, three… Mia feels calmer. +10" },
        { t: "You can to count ten.", ok: false, fb: "Say “You can count to ten.”" },
        { t: "You can eat ten pizzas.", ok: false, fb: "Haha! Try something calm." } ] },
    { say: "I studied a lot. I think I can do it!",
      card: { w: "I believe in you.", pic: "⭐", ex: "I believe in you. Good luck!" },
      choices: [
        { t: "I believe in you.", ok: true, fb: "Mia smiles. Good luck, Mia! +10" },
        { t: "I believing you.", ok: false, fb: "Say “I believe in you.”" },
        { t: "I no believe you.", ok: false, fb: "Be kind: “I believe in you.”" } ] }
  ]
},
{
  name: "Coach Ben – Team Coach", color: 0x2f9e44, place: "mindcenter", x: 20.6, z: -1.2, minLv: 5,
  steps: [
    { say: "Look at Sam! He always helps his team. What is Sam like?",
      card: { w: "He is helpful and kind.", pic: "🤗", ex: "He is helpful and kind." },
      choices: [
        { t: "He is helpful and kind.", ok: true, fb: "Right! Sam is a great teammate. +10" },
        { t: "He helpful and kind.", ok: false, fb: "Say “He is helpful.” (add “is”)" },
        { t: "He is rude and selfish.", ok: false, fb: "Not this time! Sam is good to people." } ] },
    { say: "Anna practises every day. She never gives up. What is she like?",
      q: { w: "What is she like?", pic: "❓", ex: "What is she like?" },
      card: { w: "She is hard-working.", pic: "💪", ex: "She is hard-working and never gives up." },
      choices: [
        { t: "She is hard-working.", ok: true, fb: "Yes! Hard work makes us stronger. +10" },
        { t: "She is lazy.", ok: false, fb: "Lazy is the opposite. Anna works hard!" },
        { t: "She work hardly.", ok: false, fb: "Say “She is hard-working.”" } ] },
    { say: "I want to praise Sam. What can I say to him?",
      q: { w: "What can I say?", pic: "❓", ex: "What can I say to Sam?" },
      card: { w: "Thank you for helping us.", pic: "🙏", ex: "Thank you for helping us, Sam." },
      choices: [
        { t: "Thank you for helping us.", ok: true, fb: "Great! Kind words make a team strong. +10" },
        { t: "Thank you for help we.", ok: false, fb: "Say “Thank you for helping us.”" },
        { t: "You are selfish, Sam.", ok: false, fb: "Praise good things: “Thank you for helping us.”" } ] }
  ]
},
{
  name: "Lan – Calm Corner Guide", color: 0x0c8599, place: "mindcenter", x: -3.8, z: -16.8,
  steps: [
    { say: "Welcome to the Calm Corner. When you feel angry, stop and breathe. Show me.",
      card: { w: "I breathe in and out.", pic: "🌬️", ex: "I breathe in slowly and out slowly." },
      choices: [
        { t: "I breathe in and out.", ok: true, fb: "Good! Slow and quiet. +10" },
        { t: "I shout in and out.", ok: false, fb: "Shouting does not help. Breathe slowly." },
        { t: "I breathing in and out.", ok: false, fb: "Say “I breathe in and out.”" } ] },
    { say: "Well done! What else helps you feel calm?",
      q: { w: "What helps you feel calm?", pic: "❓", ex: "What helps you feel calm?" },
      card: { w: "Music helps me feel calm.", pic: "🎧", ex: "Listening to music helps me feel calm." },
      choices: [
        { t: "Music helps me feel calm.", ok: true, fb: "Yes! Soft music is relaxing. +10" },
        { t: "Music help me calm feel.", ok: false, fb: "Say “Music helps me feel calm.”" },
        { t: "A big fight helps me feel calm.", ok: false, fb: "Fighting is not calm. Try music, a hug or a journal." } ] },
    { say: "A journal is a good friend. What do you write in it?",
      q: { w: "What do you write?", pic: "📔", ex: "What do you write in your journal?" },
      card: { w: "I write about my day.", pic: "📔", ex: "I write about my day in my journal." },
      choices: [
        { t: "I write about my day.", ok: true, fb: "Lovely! Writing helps your heart. +10" },
        { t: "I writing about my day.", ok: false, fb: "Say “I write about my day.”" },
        { t: "I eat my journal.", ok: false, fb: "Haha! A journal is for writing." } ] }
  ]
},
{
  name: "Leo – Boy Who Broke a Toy", color: 0xe8590c, place: "mindcenter", x: -8.6, z: 12.4,
  steps: [
    { say: "Oh no! I broke my friend's toy car by accident. I feel bad. What should I say?",
      card: { w: "I'm sorry. It was an accident.", pic: "💐", ex: "I'm sorry. It was an accident." },
      choices: [
        { t: "I'm sorry. It was an accident.", ok: true, fb: "Good! Saying sorry is brave. +10" },
        { t: "Sorry I am it was accident.", ok: false, fb: "Say “I'm sorry. It was an accident.”" },
        { t: "It's not my problem.", ok: false, fb: "That is not kind. Say sorry." } ] },
    { say: "My friend is a little sad. How can I help him?",
      q: { w: "How can I help?", pic: "❓", ex: "How can I help my friend?" },
      card: { w: "I can fix it for you.", pic: "🔧", ex: "I can fix it for you. I'm sorry." },
      choices: [
        { t: "I can fix it for you.", ok: true, fb: "Nice idea! Leo feels better. +10" },
        { t: "I can fixing it you.", ok: false, fb: "Say “I can fix it for you.”" },
        { t: "I can break another toy.", ok: false, fb: "Haha! No more broken toys." } ] },
    { say: "My friend says: “It's OK. I forgive you.” What do I say?",
      card: { w: "Thank you for forgiving me.", pic: "🕊️", ex: "Thank you for forgiving me." },
      choices: [
        { t: "Thank you for forgiving me.", ok: true, fb: "Perfect! Friends are back together. +10" },
        { t: "Thank you for forgive me.", ok: false, fb: "After “for”, say “forgiving me.”" },
        { t: "Whatever.", ok: false, fb: "Be polite. Say thank you." } ] }
  ]
},
{
  name: "Dr. Sunny – Mood Meter Guide", color: 0xf59f00, place: "mindcenter", x: 7.4, z: 19.8, minLv: 5,
  steps: [
    { say: "This is the mood meter. Yellow means happy with lots of energy. How do you feel on your birthday?",
      card: { w: "I feel excited and happy.", pic: "🤩", ex: "On my birthday I feel excited and happy." },
      choices: [
        { t: "I feel excited and happy.", ok: true, fb: "Yes! That is the yellow zone. +10" },
        { t: "I feel exciting and happy.", ok: false, fb: "Use “excited” for a feeling, not “exciting”." },
        { t: "I feel sad and lonely.", ok: false, fb: "Think of your birthday. It is a happy day!" } ] },
    { say: "Green means calm and relaxed. Where do you feel calm at school?",
      q: { w: "Where do you feel calm?", pic: "❓", ex: "Where do you feel calm at school?" },
      card: { w: "I feel calm in the library.", pic: "📚", ex: "I feel calm in the library." },
      choices: [
        { t: "I feel calm in the library.", ok: true, fb: "Quiet books, calm heart. +10" },
        { t: "I feel calm on the library.", ok: false, fb: "Say “in the library.”" },
        { t: "I feel calm in a noisy storm.", ok: false, fb: "Think of a quiet place, like a library." } ] },
    { say: "Blue means sad or tired. If a friend is in the blue, what can you do?",
      q: { w: "What can you do?", pic: "❓", ex: "What can you do for a sad friend?" },
      card: { w: "I can listen to my friend.", pic: "👂", ex: "I can listen to my friend and help." },
      choices: [
        { t: "I can listen to my friend.", ok: true, fb: "Wonderful! Listening is a gift. +10" },
        { t: "I can listening my friend.", ok: false, fb: "Say “I can listen to my friend.”" },
        { t: "I can laugh at my friend.", ok: false, fb: "That is not kind. Try listening." } ] }
  ]
},
{
  name: "Grace – Gratitude Club Leader", color: 0xd6336c, place: "mindcenter", x: 15.8, z: 9.6,
  steps: [
    { say: "In our club we say thank you every day. Your friend gives you a gift. What do you say?",
      card: { w: "Thank you for the gift.", pic: "🎁", ex: "Thank you for the gift. I love it!" },
      choices: [
        { t: "Thank you for the gift.", ok: true, fb: "So polite! Grace claps. +10" },
        { t: "Thank you to the gift.", ok: false, fb: "Say “Thank you for the gift.”" },
        { t: "I do not like it.", ok: false, fb: "Be polite. Say “Thank you for the gift.”" } ] },
    { say: "Feeling grateful makes us happy. What are you grateful for?",
      q: { w: "What are you grateful for?", pic: "❓", ex: "What are you grateful for?" },
      card: { w: "I am grateful for my family.", pic: "👪", ex: "I am grateful for my family and friends." },
      choices: [
        { t: "I am grateful for my family.", ok: true, fb: "Beautiful! Family is a treasure. +10" },
        { t: "I grateful my family.", ok: false, fb: "Say “I am grateful for my family.”" },
        { t: "I am grateful about my family.", ok: false, fb: "Say “grateful for”, not “about”." } ] },
    { say: "A new classmate looks shy. How can you help him feel welcome?",
      card: { w: "I smile and say hello.", pic: "😄", ex: "I smile and say hello to a new friend." },
      choices: [
        { t: "I smile and say hello.", ok: true, fb: "A kind start to a new friendship! +10" },
        { t: "I smiling and say hello.", ok: false, fb: "Say “I smile and say hello.”" },
        { t: "I look away and say nothing.", ok: false, fb: "Be friendly: smile and say hello!" } ] }
  ]
},
/* ===== hết NPC Heart & Mind ===== */


/* ===== 02/12 đợt 5: NPC MEGA STADIUM (place: "stadium") – thêm ngay dưới dòng này ===== */
{
  name: "Marco – Referee", color: 0x212529, place: "stadium", x: 3.8, z: 16.0,
  steps: [
    { say: "Hello! I am the referee. Are you ready to play?",
      card: { w: "I’m ready.", pic: "👍", ex: "I’m ready to play the game." },
      choices: [
        { t: "Yes, I’m ready!", ok: true, fb: "Let’s play! +10" },
        { t: "Yes, I ready.", ok: false, fb: "Cần “am”: “I’m ready.”" },
        { t: "No, I am a ball.", ok: false, fb: "Haha! Say “Yes, I’m ready!”" } ] },
    { say: "Remember the rules. Can you carry the ball in your hands in football?",
      q: { w: "Can you …?", pic: "❓", ex: "Can you carry the ball in your hands?" },
      card: { w: "No, I can’t.", pic: "🚫", ex: "No, I can’t. Only the goalkeeper can." },
      choices: [
        { t: "No, I can’t.", ok: true, fb: "Right! Only the goalkeeper can. +10" },
        { t: "Yes, I can carry.", ok: false, fb: "In football, players use their feet, not their hands." },
        { t: "No, I am not.", ok: false, fb: "Hỏi “Can you…?” thì trả lời “No, I can’t.”" } ] },
    { say: "Good game, everyone! Now shake hands.",
      card: { w: "Good game!", pic: "🤝", ex: "Good game! Thank you." },
      choices: [
        { t: "Good game! Thank you.", ok: true, fb: "Fair play! +10" },
        { t: "I win. You lose.", ok: false, fb: "That isn’t kind. Say “Good game!”" },
        { t: "Game good you.", ok: false, fb: "Thứ tự: “Good game!”" } ] }
  ]
},
{
  name: "Lina – Swimming Coach", color: 0x1c7ed6, place: "stadium", x: -24.0, z: 1.2,
  steps: [
    { say: "Hi! Welcome to the pool. Can you swim?",
      card: { w: "Can you swim?", pic: "🏊", ex: "Can you swim? Yes, I can." },
      choices: [
        { t: "Yes, I can swim.", ok: true, fb: "Great! +10" },
        { t: "Yes, I can swimming.", ok: false, fb: "Sau “can” dùng động từ nguyên mẫu: “I can swim.”" },
        { t: "Yes, I swim can.", ok: false, fb: "Thứ tự: “I can swim.”" } ] },
    { say: "Safety first! Do not run near the pool. It is slippery.",
      card: { w: "Don’t run!", pic: "🚫", ex: "Don’t run near the pool." },
      choices: [
        { t: "OK, I will walk slowly.", ok: true, fb: "Good and safe! +10" },
        { t: "No, I will run fast.", ok: false, fb: "That is not safe. Walk slowly." },
        { t: "OK, I will walks slowly.", ok: false, fb: "Sau “will” dùng “walk”: “I will walk slowly.”" } ] },
    { say: "How often do you swim?",
      q: { w: "How often …?", pic: "❓", ex: "How often do you swim?" },
      card: { w: "twice a week", pic: "📅", ex: "I swim twice a week." },
      choices: [
        { t: "I swim twice a week.", ok: true, fb: "Nice habit! +10" },
        { t: "I swims twice a week.", ok: false, fb: "Chủ ngữ “I” thì “swim”, không có “s”." },
        { t: "Twice a week swim I.", ok: false, fb: "Thứ tự: “I swim twice a week.”" } ] }
  ]
},
{
  name: "Gabe – Goalkeeper", color: 0x2f9e44, place: "stadium", x: 14.0, z: -23.0,
  steps: [
    { say: "Hi! I’m the goalkeeper. What do I do?",
      q: { w: "What do I do?", pic: "❓", ex: "What do I do? You stop the ball." },
      card: { w: "You stop the ball.", pic: "🧤", ex: "The goalkeeper stops the ball." },
      choices: [
        { t: "You stop the ball.", ok: true, fb: "Yes! Safe hands! +10" },
        { t: "You stops the ball.", ok: false, fb: "Với “you” dùng “stop”, không có “s”." },
        { t: "You stop the goal.", ok: false, fb: "You stop the ball, not the goal." } ] },
    { say: "Now you try. Can you shoot the ball into the goal?",
      card: { w: "Can you shoot?", pic: "⚽", ex: "Yes, I can shoot with my left foot." },
      choices: [
        { t: "Yes, I can shoot!", ok: true, fb: "Go for it! +10" },
        { t: "Yes, I shoot can.", ok: false, fb: "Thứ tự: “I can shoot.”" },
        { t: "No, I am shoot.", ok: false, fb: "Say “Yes, I can shoot!”" } ] },
    { say: "Great shot! Let’s play again tomorrow.",
      card: { w: "See you tomorrow.", pic: "👋", ex: "See you tomorrow at the stadium." },
      choices: [
        { t: "See you tomorrow!", ok: true, fb: "Bye! +10" },
        { t: "See you yesterday.", ok: false, fb: "Yesterday = hôm qua. Tomorrow = ngày mai." },
        { t: "Tomorrow see you.", ok: false, fb: "Thứ tự: “See you tomorrow.”" } ] }
  ]
},
{
  name: "Jordan – Basketball Player", color: 0xf76707, place: "stadium", x: 28.0, z: 10.5,
  steps: [
    { say: "Hey! What sport do you like?",
      q: { w: "What sport …?", pic: "❓", ex: "What sport do you like?" },
      card: { w: "I like basketball.", pic: "🏀", ex: "I like basketball. It is fun." },
      choices: [
        { t: "I like basketball.", ok: true, fb: "Me too! +10" },
        { t: "I likes basketball.", ok: false, fb: "Chủ ngữ “I” thì “like”, không có “s”." },
        { t: "Basketball like I.", ok: false, fb: "Thứ tự: “I like basketball.”" } ] },
    { say: "I play every day. When do you play?",
      card: { w: "on Sundays", pic: "📅", ex: "I play basketball on Sundays." },
      choices: [
        { t: "I play on Sundays.", ok: true, fb: "Cool! +10" },
        { t: "I plays on Sundays.", ok: false, fb: "Chủ ngữ “I” thì “play”." },
        { t: "I play in Sundays.", ok: false, fb: "Dùng “on” với thứ trong tuần: “on Sundays”." } ] },
    { say: "Let’s shoot some hoops! Can you pass me the ball?",
      card: { w: "Pass me the ball.", pic: "🏀", ex: "Pass me the ball, please." },
      choices: [
        { t: "Sure! Here you are.", ok: true, fb: "Nice pass! +10" },
        { t: "Sure! Here you is.", ok: false, fb: "Dùng “Here you are.”" },
        { t: "No pass ball.", ok: false, fb: "Be kind: “Sure! Here you are.”" } ] }
  ]
},
{
  name: "Sam – Commentator", color: 0x7048e8, place: "stadium", x: 36.5, z: -3.2, minLv: 5,
  steps: [
    { say: "Welcome, everyone! The game is exciting. Who is winning now?",
      q: { w: "Who is winning?", pic: "❓", ex: "Who is winning? The blue team is." },
      card: { w: "The blue team is winning.", pic: "📣", ex: "The blue team is winning now." },
      choices: [
        { t: "The blue team is winning.", ok: true, fb: "Right! +10" },
        { t: "The blue team winning.", ok: false, fb: "Thiếu “is”: “The blue team is winning.”" },
        { t: "The blue team win is.", ok: false, fb: "Thứ tự: “is winning”." } ] },
    { say: "What is the score?",
      card: { w: "The score is two to one.", pic: "📟", ex: "The score is two to one." },
      choices: [
        { t: "The score is two to one.", ok: true, fb: "Correct! +10" },
        { t: "The score are two to one.", ok: false, fb: "“Score” là số ít: “The score is…”" },
        { t: "Score the is two.", ok: false, fb: "Thứ tự: “The score is two to one.”" } ] },
    { say: "What a goal! How do you feel?",
      q: { w: "How do you feel?", pic: "❓", ex: "How do you feel? I feel happy." },
      card: { w: "I’m so excited!", pic: "🤩", ex: "I’m so excited about this game!" },
      choices: [
        { t: "I’m so excited!", ok: true, fb: "Me too! +10" },
        { t: "I’m so excite!", ok: false, fb: "Cảm xúc dùng “excited”." },
        { t: "I excited so.", ok: false, fb: "Thứ tự: “I’m so excited!”" } ] }
  ]
},
{
  name: "Fiona – Fan", color: 0xe03131, place: "stadium", x: -33.0, z: -30.0,
  steps: [
    { say: "Go team, go! Which team do you like?",
      q: { w: "Which team …?", pic: "❓", ex: "Which team do you like?" },
      card: { w: "I like the blue team.", pic: "💙", ex: "I like the blue team." },
      choices: [
        { t: "I like the blue team.", ok: true, fb: "Go blue! +10" },
        { t: "I likes the blue team.", ok: false, fb: "Chủ ngữ “I” thì “like”." },
        { t: "I like blue the team.", ok: false, fb: "Thứ tự: “the blue team”." } ] },
    { say: "Cheer with me! What do we shout?",
      card: { w: "Come on, team!", pic: "📣", ex: "Come on, team! You can do it!" },
      choices: [
        { t: "Come on, team!", ok: true, fb: "Louder! +10" },
        { t: "Go to bed, team!", ok: false, fb: "Haha! We cheer: “Come on, team!”" },
        { t: "Come on, teams is!", ok: false, fb: "Say “Come on, team!”" } ] },
    { say: "Shouting is hard work! Do you want some water?",
      card: { w: "I’m thirsty.", pic: "💧", ex: "Yes, please. I’m thirsty." },
      choices: [
        { t: "Yes, please. I’m thirsty.", ok: true, fb: "Here you are! +10" },
        { t: "Yes, please. I thirsty.", ok: false, fb: "Cần “am”: “I’m thirsty.”" },
        { t: "No, please. I am water.", ok: false, fb: "Say “Yes, please. I’m thirsty.”" } ] }
  ]
},
{
  name: "Mia – Sprinter", color: 0xfab005, place: "stadium", x: -7.0, z: -11.0,
  steps: [
    { say: "Hi! I run the 100 metres. Can you run fast?",
      card: { w: "I can run fast.", pic: "🏃", ex: "I can run very fast." },
      choices: [
        { t: "Yes, I can run fast.", ok: true, fb: "Awesome! +10" },
        { t: "Yes, I can running fast.", ok: false, fb: "Sau “can” dùng “run”." },
        { t: "Yes, I run can fast.", ok: false, fb: "Thứ tự: “I can run fast.”" } ] },
    { say: "Before we run, we must stretch. What do we stretch?",
      card: { w: "stretch", pic: "🧘", ex: "We stretch our legs before we run." },
      choices: [
        { t: "We stretch our legs.", ok: true, fb: "Good! No pain, no gain. +10" },
        { t: "We eat our legs.", ok: false, fb: "Haha! We stretch our legs." },
        { t: "We stretchs our legs.", ok: false, fb: "Chủ ngữ “we” thì “stretch”." } ] },
    { say: "Race you to the finish line! Who is faster, you or me?",
      card: { w: "faster than", pic: "💨", ex: "You are faster than me." },
      choices: [
        { t: "You are faster than me.", ok: true, fb: "Hehe, thank you! +10" },
        { t: "You are fast than me.", ok: false, fb: "So sánh hơn: “faster than”." },
        { t: "You faster are me.", ok: false, fb: "Thứ tự: “You are faster than me.”" } ] }
  ]
},
{
  name: "Tom – Gym Trainer", color: 0x343a40, place: "stadium", x: -26.5, z: 34.8,
  steps: [
    { say: "Welcome to the gym! Do you exercise every day?",
      card: { w: "I exercise every day.", pic: "💪", ex: "I exercise every day to stay healthy." },
      choices: [
        { t: "I exercise every day.", ok: true, fb: "Great! +10" },
        { t: "I exercises every day.", ok: false, fb: "Chủ ngữ “I” thì “exercise”." },
        { t: "I am exercise every day.", ok: false, fb: "Không cần “am”: “I exercise.”" } ] },
    { say: "How many push-ups can you do?",
      q: { w: "How many …?", pic: "❓", ex: "How many push-ups can you do?" },
      card: { w: "I can do ten.", pic: "🔟", ex: "I can do ten push-ups." },
      choices: [
        { t: "I can do ten push-ups.", ok: true, fb: "Strong! +10" },
        { t: "I can does ten push-ups.", ok: false, fb: "Sau “can” dùng “do”." },
        { t: "I can do push-ups ten.", ok: false, fb: "Số đứng trước: “ten push-ups”." } ] },
    { say: "Good! Now drink water and rest. It’s good for your body.",
      card: { w: "Drink water.", pic: "💧", ex: "Drink water after exercise." },
      choices: [
        { t: "OK, I will drink water.", ok: true, fb: "Healthy! +10" },
        { t: "OK, I will drinks water.", ok: false, fb: "Sau “will” dùng “drink”." },
        { t: "OK, I will eat water.", ok: false, fb: "We drink water!" } ] }
  ]
},
{
  name: "Yuki – Judo Teacher", color: 0xf8f9fa, place: "stadium", x: 39.2, z: 13.8, minLv: 5,
  steps: [
    { say: "Hello! In judo, we bow first to say thank you. Do you bow to your teacher?",
      card: { w: "bow", pic: "🙇", ex: "We bow to our teacher." },
      choices: [
        { t: "Yes, I bow to my teacher.", ok: true, fb: "Respect! +10" },
        { t: "Yes, I bows to my teacher.", ok: false, fb: "Chủ ngữ “I” thì “bow”." },
        { t: "Yes, I bow at my teacher.", ok: false, fb: "Dùng “to”: “bow to my teacher”." } ] },
    { say: "Are you strong?",
      card: { w: "not very strong", pic: "💪", ex: "I’m not very strong yet." },
      choices: [
        { t: "No, I’m not very strong yet.", ok: true, fb: "You will be! +10" },
        { t: "No, I not strong.", ok: false, fb: "Phủ định với “be”: “I’m not strong.”" },
        { t: "Yes, I am a table.", ok: false, fb: "Haha! Say “No, I’m not very strong yet.”" } ] },
    { say: "Practise every day, and you will get better.",
      card: { w: "practice makes perfect", pic: "🥋", ex: "Practice makes perfect." },
      choices: [
        { t: "I will practise every day.", ok: true, fb: "Well done! +10" },
        { t: "I will practises every day.", ok: false, fb: "Sau “will” dùng “practise”." },
        { t: "I practise will every day.", ok: false, fb: "Thứ tự: “I will practise.”" } ] }
  ]
},
{
  name: "Leo – Lifeguard", color: 0xe8590c, place: "stadium", x: -38.5, z: 17.4,
  steps: [
    { say: "Stop! Is it safe to swim alone?",
      card: { w: "It isn’t safe.", pic: "⚠️", ex: "No, it isn’t safe to swim alone." },
      choices: [
        { t: "No, it isn’t safe.", ok: true, fb: "Always swim with a friend. +10" },
        { t: "Yes, it’s safe alone.", ok: false, fb: "Never swim alone!" },
        { t: "No, it isn’t safes.", ok: false, fb: "Dùng tính từ “safe”, không thêm “s”." } ] },
    { say: "If a friend needs help in the water, what do you shout?",
      card: { w: "Help!", pic: "🆘", ex: "Help! My friend needs help!" },
      choices: [
        { t: "I shout “Help!”", ok: true, fb: "And tell me fast! +10" },
        { t: "I shout “Hello!”", ok: false, fb: "“Hello” is not for danger. Shout “Help!”" },
        { t: "I shouts “Help!”", ok: false, fb: "Chủ ngữ “I” thì “shout”." } ] },
    { say: "Good! One more rule. What do you do before you swim?",
      q: { w: "What do you do …?", pic: "❓", ex: "What do you do before you swim?" },
      card: { w: "Take a shower.", pic: "🚿", ex: "I take a shower before I swim." },
      choices: [
        { t: "I take a shower first.", ok: true, fb: "Clean and safe! +10" },
        { t: "I takes a shower first.", ok: false, fb: "Chủ ngữ “I” thì “take”." },
        { t: "I take a dinner first.", ok: false, fb: "Haha! Before we swim, we take a shower." } ] }
  ]
},
{
  name: "Ava – Archery Coach", color: 0x2b8a3e, place: "stadium", x: 28.5, z: 39.5,
  steps: [
    { say: "Hello! Look at the target. What colour is the middle?",
      q: { w: "What colour …?", pic: "❓", ex: "What colour is the middle?" },
      card: { w: "It’s gold.", pic: "🟡", ex: "The middle is gold." },
      choices: [
        { t: "It’s gold.", ok: true, fb: "Yes! Aim for the gold. +10" },
        { t: "It gold.", ok: false, fb: "Thiếu “is”: “It’s gold.”" },
        { t: "They are gold.", ok: false, fb: "“The middle” là số ít: “It’s gold.”" } ] },
    { say: "Archery is not easy. Is it easy or difficult for you?",
      card: { w: "difficult, but fun", pic: "😅", ex: "It’s difficult, but fun!" },
      choices: [
        { t: "It’s difficult, but fun!", ok: true, fb: "Keep trying! +10" },
        { t: "It difficult, but fun.", ok: false, fb: "Thiếu “is”: “It’s difficult.”" },
        { t: "It’s difficult, but funs.", ok: false, fb: "“Fun” không thêm “s”." } ] },
    { say: "Nice shot! You hit the target! How many points do you get?",
      card: { w: "ten points", pic: "🎯", ex: "I get ten points!" },
      choices: [
        { t: "I get ten points!", ok: true, fb: "Bullseye! +10" },
        { t: "I gets ten points!", ok: false, fb: "Chủ ngữ “I” thì “get”." },
        { t: "I get ten point.", ok: false, fb: "Số nhiều: “ten points”." } ] }
  ]
},
/* ===== hết NPC MEGA STADIUM ===== */


/* ===== 02/12 đợt 5: NPC ROBOTICS LAB (place: "robotics") – thêm ngay dưới dòng này ===== */
{
  name: "Dr. Mira – Robot Engineer", color: 0x364fc7, place: "robotics", x: -8.5, z: 20.5,
  steps: [
    { say: "Welcome to the Robotics Lab! Look at our robots. What can this robot do?",
      q: { w: "What can it do?", pic: "❓", ex: "What can your robot do?" },
      card: { w: "It can walk and talk.", pic: "🤖", ex: "My robot can walk and talk." },
      choices: [
        { t: "It can walk and talk.", ok: true, fb: "Yes! Robots can do many things. +10" },
        { t: "It can to walk and talk.", ok: false, fb: "Sau “can” dùng động từ nguyên mẫu, không có “to”: “It can walk.”" },
        { t: "It cans walk and talk.", ok: false, fb: "“Can” không thêm -s: “It can walk.”" } ] },
    { say: "Our robot dog is very friendly. Can it jump?",
      card: { w: "Yes, it can jump.", pic: "🐕", ex: "Yes, it can jump and run." },
      choices: [
        { t: "Yes, it can jump.", ok: true, fb: "Right! It jumps very high. +10" },
        { t: "Yes, it jumps can.", ok: false, fb: "Thứ tự: “Yes, it can jump.”" },
        { t: "Yes, it is can.", ok: false, fb: "Không dùng “is” với “can”: “Yes, it can.”" } ] },
    { say: "Robots are helpers. How do they help people?",
      card: { w: "Robots help people.", pic: "🤝", ex: "Robots help people at home and at work." },
      choices: [
        { t: "Robots help people.", ok: true, fb: "Great! They clean, carry and teach. +10" },
        { t: "Robots helps people.", ok: false, fb: "“Robots” là số nhiều nên dùng “help”, không thêm -s." },
        { t: "Robots help to people.", ok: false, fb: "Sau “help” không cần “to”: “help people”." } ] }
  ]
},
{
  name: "Ms. Pixel – Coding Teacher", color: 0x7048e8, place: "robotics", x: -16, z: 6.5,
  steps: [
    { say: "Hello! In coding, we give the robot a command. How do you make it go ahead?",
      q: { w: "What is a command?", pic: "❓", ex: "What is a command? It tells the robot what to do." },
      card: { w: "Move forward!", pic: "⬆️", ex: "Move forward three steps!" },
      choices: [
        { t: "Move forward!", ok: true, fb: "Perfect! A command starts with a verb. +10" },
        { t: "Forward move!", ok: false, fb: "Lệnh bắt đầu bằng động từ: “Move forward!”" },
        { t: "Moving forward!", ok: false, fb: "Dùng động từ nguyên mẫu: “Move forward!”" } ] },
    { say: "Good! Now the robot is at the wall. What command do you give?",
      card: { w: "Turn left!", pic: "↰", ex: "Turn left at the wall." },
      choices: [
        { t: "Turn left!", ok: true, fb: "Yes! Now it can go on. +10" },
        { t: "Turn to left!", ok: false, fb: "Nói “Turn left!”, không có “to”." },
        { t: "Left turn!", ok: false, fb: "Động từ đứng trước: “Turn left!”" } ] },
    { say: "Oh no! Our program has a bug. The robot does not stop. What do we do?",
      q: { w: "What do we do?", pic: "❓", ex: "What do we do with a bug?" },
      card: { w: "Let's fix the bug.", pic: "🐞", ex: "Let's fix the bug in the program." },
      choices: [
        { t: "Let's fix the bug.", ok: true, fb: "Good team! The robot stops now. +10" },
        { t: "Let's fixing the bug.", ok: false, fb: "Sau “Let's” dùng động từ nguyên mẫu: “Let's fix”." },
        { t: "Let's to fix the bug.", ok: false, fb: "Sau “Let's” không có “to”." } ] }
  ]
},
{
  name: "Ken – Young Racer", color: 0x12b886, place: "robotics", x: 8, z: 19.5,
  steps: [
    { say: "Hi! I race my robot on the line track. Do you like robots?",
      q: { w: "Do you like …?", pic: "❓", ex: "Do you like robots?" },
      card: { w: "I like robots.", pic: "🤖", ex: "I like robots very much." },
      choices: [
        { t: "I like robots.", ok: true, fb: "Me too! Robots are cool. +10" },
        { t: "I likes robots.", ok: false, fb: "Với “I” dùng “like”, không thêm -s." },
        { t: "I am like robots.", ok: false, fb: "Không dùng “am” trước “like”: “I like robots.”" } ] },
    { say: "My robot won the race! Who is faster, my robot or yours?",
      card: { w: "Your robot is faster.", pic: "🏎️", ex: "Your robot is faster than mine." },
      choices: [
        { t: "Your robot is faster.", ok: true, fb: "Thanks! But mine will win next time. +10" },
        { t: "Your robot is more fast.", ok: false, fb: "Từ ngắn thêm -er: “faster”, không dùng “more fast”." },
        { t: "Your robot fast more.", ok: false, fb: "Thứ tự: “Your robot is faster.”" } ] },
    { say: "Let's race again. Are you ready?",
      card: { w: "Ready, steady, go!", pic: "🏁", ex: "Ready, steady, go!" },
      choices: [
        { t: "Ready, steady, go!", ok: true, fb: "Go go go! +10" },
        { t: "Go, steady, ready!", ok: false, fb: "Thứ tự đúng: “Ready, steady, go!”" },
        { t: "Ready go steady!", ok: false, fb: "Thứ tự đúng: “Ready, steady, go!”" } ] }
  ]
},
{
  name: "Mr. Volt – Sensor Technician", color: 0xf76707, place: "robotics", x: 21.5, z: -4.5,
  steps: [
    { say: "A sensor helps a robot see or feel. What does a light sensor do?",
      q: { w: "What does it do?", pic: "❓", ex: "What does a sensor do?" },
      card: { w: "It sees the light.", pic: "🔆", ex: "It sees the light." },
      choices: [
        { t: "It sees the light.", ok: true, fb: "Right! It knows day and night. +10" },
        { t: "It see the light.", ok: false, fb: "Chủ ngữ “It” thì động từ thêm -s: “sees”." },
        { t: "It seeing the light.", ok: false, fb: "Dùng “sees”: “It sees the light.”" } ] },
    { say: "A motion sensor sees movement. When do the lights turn on?",
      card: { w: "They turn on when I walk in.", pic: "📡", ex: "They turn on when I walk in." },
      choices: [
        { t: "They turn on when I walk in.", ok: true, fb: "Smart! The sensor sees you. +10" },
        { t: "They turn on when I walking in.", ok: false, fb: "Sau “when I” dùng “walk”: “when I walk in”." },
        { t: "They turns on when I walk in.", ok: false, fb: "“They” dùng “turn”, không thêm -s." } ] },
    { say: "Be careful! The battery is hot. What should we do?",
      card: { w: "We should wear gloves.", pic: "🧤", ex: "We should wear gloves and glasses." },
      choices: [
        { t: "We should wear gloves.", ok: true, fb: "Safety first! +10" },
        { t: "We should wearing gloves.", ok: false, fb: "Sau “should” dùng động từ nguyên mẫu: “wear”." },
        { t: "We should to wear gloves.", ok: false, fb: "Sau “should” không có “to”." } ] }
  ]
},
{
  name: "Coach Bao – Arena Referee", color: 0xc92a2a, place: "robotics", x: -11.6, z: -3,
  steps: [
    { say: "Welcome to the arena! What is the rule for the sumo ring?",
      card: { w: "Stay in the ring.", pic: "⭕", ex: "Stay in the ring. Do not fall out." },
      choices: [
        { t: "Stay in the ring.", ok: true, fb: "Yes! The robot outside the ring loses. +10" },
        { t: "Stays in the ring.", ok: false, fb: "Câu lệnh dùng động từ nguyên mẫu: “Stay”." },
        { t: "Staying in ring.", ok: false, fb: "Nói “Stay in the ring.”" } ] },
    { say: "Your robot hit the obstacle. What does it do now?",
      q: { w: "What does it do?", pic: "❓", ex: "What does your robot do?" },
      card: { w: "It stops and turns.", pic: "🚧", ex: "It stops and turns around the obstacle." },
      choices: [
        { t: "It stops and turns.", ok: true, fb: "Good robot! It goes around. +10" },
        { t: "It stop and turn.", ok: false, fb: "Chủ ngữ “It”: “stops” và “turns”." },
        { t: "It stops and turning.", ok: false, fb: "Hai động từ cùng dạng: “stops and turns”." } ] },
    { say: "Safety first! Before the race, where do you stand?",
      q: { w: "Where do you stand?", pic: "❓", ex: "Where do you stand?" },
      card: { w: "I stand behind the line.", pic: "🧍", ex: "I stand behind the line." },
      choices: [
        { t: "I stand behind the line.", ok: true, fb: "Correct! Keep your hands away. +10" },
        { t: "I stand behind of the line.", ok: false, fb: "Nói “behind the line”, không có “of”." },
        { t: "I standing behind the line.", ok: false, fb: "Với “I” dùng “stand”." } ] }
  ]
},
{
  name: "Zed – Drone Pilot", color: 0x1864ab, place: "robotics", x: -6.5, z: -5, minLv: 5,
  steps: [
    { say: "My drone has a camera. It flew over the mountain yesterday. What did it see?",
      q: { w: "What did it see?", pic: "❓", ex: "What did the drone see?" },
      card: { w: "It saw a big lake.", pic: "🚁", ex: "The drone saw a big lake." },
      choices: [
        { t: "It saw a big lake.", ok: true, fb: "Wow! A big blue lake. +10" },
        { t: "It seed a big lake.", ok: false, fb: "“See” là động từ bất quy tắc: quá khứ là “saw”." },
        { t: "It sees a big lake yesterday.", ok: false, fb: "“Yesterday” là quá khứ: dùng “saw”." } ] },
    { say: "If it is windy, the drone will not fly. What will you do?",
      card: { w: "If it is windy, I will wait.", pic: "💨", ex: "If it is windy, I will wait for a calm day." },
      choices: [
        { t: "If it is windy, I will wait.", ok: true, fb: "Safe pilot! +10" },
        { t: "If it will be windy, I wait.", ok: false, fb: "Mệnh đề “if” dùng hiện tại: “If it is windy”." },
        { t: "If it is windy, I waiting.", ok: false, fb: "Sau “will” dùng động từ nguyên mẫu: “will wait”." } ] },
    { say: "How high can the drone fly?",
      card: { w: "It can fly 100 meters high.", pic: "📏", ex: "It can fly 100 meters high." },
      choices: [
        { t: "It can fly 100 meters high.", ok: true, fb: "Yes! Very high. +10" },
        { t: "It can flies 100 meters high.", ok: false, fb: "Sau “can” dùng động từ nguyên mẫu: “fly”." },
        { t: "It can to fly 100 meters high.", ok: false, fb: "Sau “can” không có “to”." } ] }
  ]
},
{
  name: "Dr. Iris – AI Researcher", color: 0x862e9c, place: "robotics", x: 0, z: -20.5, minLv: 5,
  steps: [
    { say: "AI means artificial intelligence. A chatbot is an example. Would you like to talk to it?",
      q: { w: "Would you like to …?", pic: "❓", ex: "Would you like to talk to the chatbot?" },
      card: { w: "I would like to talk to it.", pic: "💬", ex: "I would like to talk to the chatbot." },
      choices: [
        { t: "I would like to talk to it.", ok: true, fb: "Nice! Say hello to it. +10" },
        { t: "I would like talk to it.", ok: false, fb: "“Would like” + to + động từ: “would like to talk”." },
        { t: "I like would to talk to it.", ok: false, fb: "Thứ tự: “I would like to talk to it.”" } ] },
    { say: "The voice assistant learned to understand children. What did it learn?",
      q: { w: "What did it learn?", pic: "❓", ex: "What did the assistant learn?" },
      card: { w: "It learned to understand you.", pic: "🗣️", ex: "It learned to understand you." },
      choices: [
        { t: "It learned to understand you.", ok: true, fb: "Yes! It listens to many voices. +10" },
        { t: "It learn to understand you.", ok: false, fb: "Quá khứ của “learn” là “learned”." },
        { t: "It learned understand you.", ok: false, fb: "Sau “learned” cần “to”: “learned to understand”." } ] },
    { say: "AI can help us, but people must decide. Why do we check the answer?",
      card: { w: "Because AI can make mistakes.", pic: "✅", ex: "Because AI can make mistakes." },
      choices: [
        { t: "Because AI can make mistakes.", ok: true, fb: "Wise thinking! Always check. +10" },
        { t: "Because AI can makes mistakes.", ok: false, fb: "Sau “can” dùng động từ nguyên mẫu: “make”." },
        { t: "Because AI make mistake can.", ok: false, fb: "Thứ tự: “AI can make mistakes.”" } ] }
  ]
},
/* ===== hết NPC ROBOTICS LAB ===== */


/* ===== 02/12 đợt 5: NPC BOOKSHOP (place: "bookshop") – thêm ngay dưới dòng này ===== */
{
  name: "Penny – Book Lover", color: 0xf08c00, place: "bookshop", x: -7.4, z: -2.5,
  steps: [
    { say: "Hi! I come here every Saturday. What kind of book do you like?",
      card: { w: "favorite book", pic: "📚", ex: "My favorite book is about a dragon." },
      choices: [
        { t: "My favorite book is about a dragon.", ok: true,  fb: "Great answer! +10" },
        { t: "I like book dragon.",                 ok: false, fb: "Say “My favorite book is about a dragon.”" },
        { t: "Books are my favorite eat.",          ok: false, fb: "Hmm, we read books, we don’t eat them!" } ] },
    { say: "Nice! This fairy tale is very good. Do you want to read it?",
      card: { w: "recommend", pic: "👍", ex: "Can you recommend a book for me?" },
      q: { w: "fairy tale", pic: "🧚", ex: "I read a fairy tale before bed." },
      choices: [
        { t: "Can you recommend a book for me?", ok: true,  fb: "Polite and clear! +10" },
        { t: "You recommend book me.",           ok: false, fb: "Word order: “Can you recommend a book for me?”" },
        { t: "I am a fairy tale.",               ok: false, fb: "Ha! You READ a fairy tale." } ] },
    { say: "Try this one. It’s funny, and the pictures are big. You can read it in two days.",
      card: { w: "in two days", pic: "📆", ex: "I can finish it in two days." },
      choices: [
        { t: "Thank you! I will read it tonight.", ok: true,  fb: "Lovely! +10" },
        { t: "Thank you! I read it yesterday night.", ok: false, fb: "It’s a new book. Use “I will read it tonight.”" },
        { t: "Thanks book you.",                    ok: false, fb: "Try “Thank you! I will read it.”" } ] }
  ]
},
{
  name: "Leo – Stationery Clerk", color: 0x1c7ed6, place: "bookshop", x: 7.4, z: -2.5,
  steps: [
    { say: "Welcome! Pens, paper and paint are on this side. Can I help you?",
      card: { w: "How much is…?", pic: "💰", ex: "How much is this notepad?" },
      choices: [
        { t: "How much is this notepad?", ok: true,  fb: "Perfect shopping English! +10" },
        { t: "How many is this notepad?", ok: false, fb: "For price we say “How much”." },
        { t: "What is cost notepad?",     ok: false, fb: "Say “How much is this notepad?”" } ] },
    { say: "It’s ten coins. The gel pens are only five coins each.",
      card: { w: "I’ll take it.", pic: "🛒", ex: "I’ll take two gel pens, please." },
      q: { w: "gel pen", pic: "🖋️", ex: "I’ll take two gel pens, please." },
      choices: [
        { t: "I’ll take two gel pens, please.", ok: true,  fb: "Clear order! +10" },
        { t: "I take two gel pens.",             ok: false, fb: "Add “I’ll” and “please” to be polite." },
        { t: "Two gel pens is me.",              ok: false, fb: "Say “I’ll take two gel pens, please.”" } ] },
    { say: "Two gel pens, ten coins. Do you need a bag?",
      card: { w: "No, thanks.", pic: "🙅", ex: "No, thanks. I have a bag." },
      choices: [
        { t: "No, thanks. I have a bag.", ok: true,  fb: "Natural! +10" },
        { t: "No thanks bag I have.",     ok: false, fb: "Word order: “No, thanks. I have a bag.”" },
        { t: "Yes, I am a bag.",          ok: false, fb: "Ha! You HAVE a bag." } ] }
  ]
},
{
  name: "Prof. Hale – Storyteller", color: 0x7048e8, place: "bookshop", x: -7, z: 11.6, minLv: 5,
  steps: [
    { say: "Shh… the reading corner is for quiet readers. Which story are you reading?",
      card: { w: "I’m reading…", pic: "📖", ex: "I’m reading a book about a brave girl." },
      choices: [
        { t: "I’m reading a book about a brave girl.", ok: true,  fb: "Present continuous! +10" },
        { t: "I read a book now about brave girl.",     ok: false, fb: "Use “I’m reading…” for something happening now." },
        { t: "I’m reader a book.",                      ok: false, fb: "The verb is “reading”: “I’m reading a book.”" } ] },
    { say: "Wonderful! Who is your favorite character, and why?",
      card: { w: "character", pic: "🦸", ex: "My favorite character is brave because she helps people." },
      q: { w: "because", pic: "💡", ex: "I like her because she is kind." },
      choices: [
        { t: "I like her because she is kind.", ok: true,  fb: "Good reason! +10" },
        { t: "I like her because kind.",         ok: false, fb: "You need a verb: “because she is kind.”" },
        { t: "I like her, so she is kind because.", ok: false, fb: "Put “because” before the reason." } ] },
    { say: "A good reader always says thank you to the author. Would you like a bookmark?",
      card: { w: "Would you like…?", pic: "🔖", ex: "Yes, please. I’d like a blue bookmark." },
      choices: [
        { t: "Yes, please. I’d like a blue bookmark.", ok: true,  fb: "Polite! +10" },
        { t: "Yes, I want blue bookmark give.",         ok: false, fb: "Try “I’d like a blue bookmark, please.”" },
        { t: "No, the bookmark is yes.",                ok: false, fb: "Answer her question: “Yes, please.” or “No, thanks.”" } ] }
  ]
},
/* ===== hết NPC BOOKSHOP ===== */


/* ===== 02/12 đợt 5: NPC TOY STORE (place: "toystore") – thêm ngay dưới dòng này ===== */
{
  name: "Bella – Toy Shopper", color: 0xf06595, place: "toystore", x: -2.6, z: 5.5,
  steps: [
    { say: "Hi! I’m looking for a present for my little brother. He is five. What do you think?",
      card: { w: "How old…?", pic: "🎂", ex: "How old is your brother?" },
      choices: [
        { t: "How old is your brother?", ok: true,  fb: "Good question! +10" },
        { t: "How year is your brother?", ok: false, fb: "For age we say “How old”." },
        { t: "Your brother is how many?", ok: false, fb: "Try “How old is your brother?”" } ] },
    { say: "He is five. He loves animals. Maybe a stuffed rabbit?",
      card: { w: "Good idea", pic: "💡", ex: "That’s a good idea. It’s soft and safe." },
      q: { w: "soft", pic: "🧸", ex: "The stuffed rabbit is very soft." },
      choices: [
        { t: "That’s a good idea. It’s soft and safe.", ok: true,  fb: "Great! Safe toys matter! +10" },
        { t: "That is idea good, soft safe.",             ok: false, fb: "Say “That’s a good idea.”" },
        { t: "No, rabbit is eat vegetable.",              ok: false, fb: "It’s a TOY rabbit. Answer her idea." } ] },
    { say: "Thanks for your help! Small toys can be dangerous for small children, right?",
      card: { w: "safe", pic: "🛡️", ex: "Choose toys with no small parts." },
      choices: [
        { t: "Yes. Choose toys with no small parts.", ok: true,  fb: "Smart and safe! +10" },
        { t: "Yes. Small toys is delicious.",          ok: false, fb: "Never put toys in your mouth!" },
        { t: "No. Children can eat all toys.",         ok: false, fb: "Careful! Small parts are dangerous." } ] }
  ]
},
{
  name: "Max – Little Builder", color: 0x4dabf7, place: "toystore", x: 2.8, z: -0.5,
  steps: [
    { say: "Look! I am building a tall tower with blocks. Do you want to play?",
      card: { w: "Let’s play!", pic: "🧱", ex: "Yes! Let’s build a bridge together." },
      choices: [
        { t: "Yes! Let’s build a bridge together.", ok: true,  fb: "Teamwork! +10" },
        { t: "Yes! We build bridge you.",            ok: false, fb: "Say “Let’s build a bridge together.”" },
        { t: "No, the tower is a bridge.",           ok: false, fb: "He asked: Do you want to play?" } ] },
    { say: "OK! Can you pass me the red block?",
      card: { w: "Here you are.", pic: "🔴", ex: "Here you are. Is it OK?" },
      q: { w: "red block", pic: "🟥", ex: "Pass me the red block, please." },
      choices: [
        { t: "Here you are. Is it OK?", ok: true,  fb: "Friendly! +10" },
        { t: "Here is you.",             ok: false, fb: "When you give something say “Here you are.”" },
        { t: "I am the red block.",      ok: false, fb: "You are not a block! Give him the block." } ] },
    { say: "Wow, it’s very tall! It’s taller than me. Let’s take turns now.",
      card: { w: "It’s my turn.", pic: "🔁", ex: "OK. Now it’s my turn." },
      choices: [
        { t: "OK. Now it’s my turn.", ok: true,  fb: "Sharing is caring! +10" },
        { t: "OK. Now is turn I.",     ok: false, fb: "Say “It’s my turn.”" },
        { t: "No. Always my turn.",    ok: false, fb: "Take turns. Say “OK. Now it’s my turn.”" } ] }
  ]
},
{
  name: "Grandpa Tuan – Toy Maker", color: 0x2f9e44, place: "toystore", x: 6.5, z: 11.5, minLv: 5,
  steps: [
    { say: "Ah, a new visitor! I made all the wooden toys on that shelf. Do you like them?",
      card: { w: "handmade", pic: "🪵", ex: "Wow! Did you make them by hand?" },
      choices: [
        { t: "Wow! Did you make them by hand?", ok: true,  fb: "Curious! +10" },
        { t: "Wow! You made hand?",              ok: false, fb: "Say “Did you make them by hand?”" },
        { t: "I do not like, I am wood.",        ok: false, fb: "Be kind to the toy maker!" } ] },
    { say: "Yes, it takes me two days to make one train. Which toy is your favorite?",
      card: { w: "My favorite is…", pic: "🚂", ex: "My favorite toy is the red train because it moves." },
      q: { w: "because", pic: "💡", ex: "I like it because it moves." },
      choices: [
        { t: "My favorite toy is the red train because it moves.", ok: true,  fb: "Good reason! +10" },
        { t: "Favorite toy me train red.",                          ok: false, fb: "Say “My favorite toy is the red train.”" },
        { t: "My favorite is moves because.",                       ok: false, fb: "“Because” comes before the reason." } ] },
    { say: "You have a good eye! Remember: a good toy is safe, strong and fun. Have a nice day!",
      card: { w: "safe, strong and fun", pic: "✅", ex: "A good toy is safe, strong and fun." },
      choices: [
        { t: "Thank you, Grandpa. I will remember that!", ok: true,  fb: "Respectful! +10" },
        { t: "Thank you, Grandpa. I forget that.",         ok: false, fb: "He wants you to REMEMBER." },
        { t: "Grandpa thank remember you.",                ok: false, fb: "Say “Thank you. I will remember that!”" } ] }
  ]
},
/* ===== hết NPC TOY STORE ===== */


/* ===== 02/12 đợt 5: NPC GIFT SHOP (place: "giftshop") – thêm ngay dưới dòng này ===== */
{
  name: "Lily – Birthday Planner", color: 0xe64980, place: "giftshop", x: -7.2, z: -3,
  steps: [
    { say: "Hi! My best friend’s birthday is tomorrow. I need a present. What do you think?",
      card: { w: "birthday present", pic: "🎂", ex: "What does your friend like?" },
      choices: [
        { t: "What does your friend like?", ok: true,  fb: "Good question! +10" },
        { t: "What your friend like does?", ok: false, fb: "Word order: “What does your friend like?”" },
        { t: "Tomorrow is my present.",     ok: false, fb: "She needs help choosing a gift." } ] },
    { say: "She likes flowers and pink things. Maybe a bouquet and a card?",
      card: { w: "How about…?", pic: "💐", ex: "How about a bouquet and a greeting card?" },
      q: { w: "bouquet", pic: "💐", ex: "I bought a bouquet for her." },
      choices: [
        { t: "How about a bouquet and a greeting card?", ok: true,  fb: "Lovely idea! +10" },
        { t: "How about bouquet card is pink?",           ok: false, fb: "Say “How about a bouquet and a greeting card?”" },
        { t: "She likes pink so she is a flower.",        ok: false, fb: "Ha! She LIKES flowers." } ] },
    { say: "Perfect! I will write “Happy birthday!” inside. Thank you for your help!",
      card: { w: "Happy birthday!", pic: "🎉", ex: "I hope she likes it. Happy birthday to her!" },
      choices: [
        { t: "I hope she likes it. Have fun at the party!", ok: true,  fb: "Kind words! +10" },
        { t: "I hope she like it, party have fun.",          ok: false, fb: "Say “I hope she likes it.”" },
        { t: "I hope the party is tomorrow.",                ok: false, fb: "Wish her a nice party instead." } ] }
  ]
},
{
  name: "Tom – Wrapping Helper", color: 0xf08c00, place: "giftshop", x: 6.8, z: -3,
  steps: [
    { say: "Hello! This is the wrapping table. Do you want me to wrap your present?",
      card: { w: "wrap", pic: "🎁", ex: "Yes, please. Can you wrap this gift?" },
      choices: [
        { t: "Yes, please. Can you wrap this gift?", ok: true,  fb: "Polite and clear! +10" },
        { t: "Yes, you wrap gift is me.",              ok: false, fb: "Say “Can you wrap this gift?”" },
        { t: "No, I want to wrap you.",                ok: false, fb: "Wrap the GIFT, not Tom!" } ] },
    { say: "Sure! What color paper do you want? We have red, blue and gold.",
      card: { w: "What color…?", pic: "🎨", ex: "I’d like gold paper and a red ribbon." },
      q: { w: "gold", pic: "🥇", ex: "The paper is gold and shiny." },
      choices: [
        { t: "I’d like gold paper and a red ribbon.", ok: true,  fb: "Great choice! +10" },
        { t: "I like gold paper ribbon red.",           ok: false, fb: "Say “I’d like gold paper and a red ribbon.”" },
        { t: "Color is me gold.",                       ok: false, fb: "Tell him the paper color." } ] },
    { say: "All done! It looks beautiful. That’s eight coins for the paper and the ribbon.",
      card: { w: "How much…?", pic: "💰", ex: "Here are eight coins. Thank you!" },
      choices: [
        { t: "Here are eight coins. Thank you!", ok: true,  fb: "Perfect! +10" },
        { t: "Here is eight coins you.",          ok: false, fb: "Say “Here are eight coins.”" },
        { t: "Eight coins is gift.",              ok: false, fb: "Pay him and say thanks." } ] }
  ]
},
{
  name: "Mrs. Lan – Souvenir Maker", color: 0xc92a2a, place: "giftshop", x: 6.5, z: 8, minLv: 5,
  steps: [
    { say: "Xin chào! Welcome! These crafts are from Viet Nam. My friend from Canada wants a souvenir. Which one is good?",
      card: { w: "souvenir for a friend", pic: "🇻🇳", ex: "I want a souvenir for my friend from Canada." },
      choices: [
        { t: "I want a souvenir for my friend from Canada.", ok: true,  fb: "Clear! +10" },
        { t: "I want souvenir friend is Canada.",             ok: false, fb: "Say “a souvenir for my friend from Canada.”" },
        { t: "My friend is a souvenir.",                      ok: false, fb: "Ha! The souvenir is the gift." } ] },
    { say: "Then take this lacquer box or a water puppet. A water puppet is a very old Vietnamese art.",
      card: { w: "traditional", pic: "🎎", ex: "I’ll take the water puppet. It’s traditional." },
      q: { w: "water puppet", pic: "🎎", ex: "The water puppet dances on the pond." },
      choices: [
        { t: "I’ll take the water puppet. It’s traditional.", ok: true,  fb: "Culture and English! +10" },
        { t: "I take the water puppet is old.",                 ok: false, fb: "Say “It’s traditional.” or “It’s old.”" },
        { t: "The pond takes me, puppet.",                      ok: false, fb: "Choose a gift: “I’ll take the water puppet.”" } ] },
    { say: "Very nice. Shall I put it in a gift bag with a thank-you card?",
      card: { w: "Shall I…?", pic: "🛍️", ex: "Yes, please. That would be great." },
      choices: [
        { t: "Yes, please. That would be great.", ok: true,  fb: "Polite! +10" },
        { t: "Yes, shall you be great.",           ok: false, fb: "Say “That would be great.”" },
        { t: "No, the bag is a card.",             ok: false, fb: "Answer her offer: “Yes, please.”" } ] }
  ]
},
/* ===== hết NPC GIFT SHOP ===== */

];
