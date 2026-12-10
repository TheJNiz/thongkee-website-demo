// What Ah Kee knows. Used by the page (built-in answers) and by server.mjs (Claude's system prompt).
// Sources: menu PDF and outlets on thongkee.com.my, prices on shop.thongkee.com.my.
export const menu = [ // code, name, RM, tags, other names people use, picture
  ['200', 'TK 1+1 (cold)', 5.7, 'drink cold coffee tea signature', '1+1|1 + 1|one plus one|signature drink|招牌', 'cup'],
  ['100', 'TK 1+1 (hot)', 4.3, 'drink hot coffee tea signature', 'hot 1+1', 'cup'],
  ['202', 'Kopi (cold)', 5.5, 'drink cold coffee', 'iced kopi|kopi ais|cold kopi'],
  ['102', 'Kopi (hot)', 4.2, 'drink hot coffee', 'kopi|hainan coffee|咖啡'],
  ['201', 'Cham (cold)', 5.5, 'drink cold coffee tea', 'iced cham'],
  ['101', 'Cham (hot)', 4.2, 'drink hot coffee tea', 'cham'],
  ['203', 'MK (Milo + Kopi)', 6.9, 'drink cold coffee sweet', 'mk|milo'],
  ['205', 'White Coffee', 5.9, 'drink cold coffee', 'white coffee|白咖啡'],
  ['207', 'Three Layer Teh', 5.9, 'drink cold tea sweet', 'three layer teh|3 layer|teh c special|三色奶茶'],
  ['209', 'Teh', 5.5, 'drink cold tea', 'teh tarik|milk tea|teh|奶茶'],
  ['212', 'Teh O Lemon', 5.9, 'drink cold tea', 'lemon tea|teh o lemon|冻柠茶', 'lemon-tea'],
  ['211', 'Lemon Asam', 5.9, 'drink cold sour', 'asam|lemon asam'],
  ['301', 'Hainan Kaya Butter Toast', 3.8, 'food bread breakfast sweet', 'kaya toast|toast|roti bakar'],
  ['307', 'Croissant Kaya Butter', 7.9, 'food bread breakfast sweet', 'croissant|牛角包', 'croissant'],
  ['309', 'TK Muffin Spicy Chicken', 9.9, 'food bread breakfast spicy chicken', 'muffin|spicy chicken', 'muffin'],
  ['312', 'XL Donut 3 in 1', 8.9, 'food bread breakfast', 'donut|doughnut', 'bagel'],
  ['400', 'TK Char Kueh Teow', 10.9, 'food noodle wok', 'char kueh teow|char kuey teow|char kway teow|ckt|炒粿条', 'ckt'],
  ['401', 'Fried Prawn Mee', 10.9, 'food noodle wok prawn', 'prawn mee'],
  ['402', 'Claypot Lau Shu Fun', 10.9, 'food noodle claypot', 'lau shu fun|claypot|老鼠粉', 'claypot'],
  ['406', 'Signature Chili Pan Mee', 11.9, 'food noodle spicy', 'pan mee|板面'],
  ['425', 'TK Gai Si Hor Fun', 10.9, 'food noodle chicken soup', 'hor fun|gai si'],
].map(([code, name, price, tags, also, pic]) => ({ code, name, price, tags: tags.split(' '), also: also.split('|'), pic }));

export const packs = [
  { id: 'classic', name: 'White Coffee Classic', price: 15.9, kind: '3 in 1, 10 sachets of 40g', text: 'creamy and smooth, sugar already in', also: ['classic'] },
  { id: 'kosong', name: 'White Coffee Kosong', price: 15.9, kind: '2 in 1, 10 sachets of 30g', text: 'the same white coffee with no sugar', also: ['kosong', 'no sugar', 'unsweetened'] },
  { id: 'mk', name: 'MK Coffee', price: 16.9, kind: '3 in 1, 10 sachets of 40g', text: 'thick cocoa with a shot of Hainan coffee', also: ['mk'] },
  { id: 'kopio', name: 'Kopi O', price: 10.9, kind: '10 bags of 15g', text: 'black and strong', also: ['kopi o', 'black coffee', 'kopi-o'] },
];

export const outlets = [ // name, area, search words
  ['Bentong', 'Pahang', 'bentong pahang'], ['SeaPark', 'Petaling Jaya', 'seapark|sea park|pj|petaling jaya|selangor'],
  ['Kee Corner', 'Paramount Garden, Petaling Jaya', 'kee corner|paramount|pj|petaling jaya|selangor'], ['Ara Damansara', 'Petaling Jaya', 'ara damansara|damansara|pj|petaling jaya|selangor'],
  ['Glenmarie', 'Shah Alam', 'glenmarie|shah alam|selangor'], ['Puchong', 'Bandar Metro', 'puchong|selangor'],
  ['Sri Petaling', 'Kuala Lumpur', 'sri petaling|bukit jalil|kl|kuala lumpur'], ['Connaught', 'Kuala Lumpur', 'connaught|cheras|kl|kuala lumpur'],
  ['Pandan Indah', 'Kuala Lumpur', 'pandan|ampang|kl|kuala lumpur'], ['Kepong', 'Kuala Lumpur', 'kepong|kl|kuala lumpur'],
  ['Setapak', 'Setapak Village', 'setapak|wangsa maju|kl|kuala lumpur'], ['Sungei Wang', 'Bukit Bintang, level 4', 'sungei wang|bukit bintang|kl|kuala lumpur'],
  ['TK Plus', 'TSLAW Tower near TRX, pork free', 'tk plus|tslaw|trx|kl|kuala lumpur'],
].map(([name, area, find]) => ({ name, area, find: name === 'Bentong' ? ['bentong', 'pahang'] : find.split('|') }));

export const facts = `Thong Kee (溏記) is a Malaysian Hainan kopitiam, since 1988. Founder Wong Mun Thong created the 1+1, a mix of Hainan coffee and tea, and has more than 30 years of craft. Kentson Wong is the manager.
Drinks come at 100% ("Golden Ratio"), 50%, 25% or 0% sweetness.
Ordering in the shop: kiosk, or scan the QR code on the table. Order display screens show when a number is ready. A queue system gives numbers when the shop is full. Not confirmed that every outlet has every system.
App: iPhone, Android, or app.thongkee.com.my in a browser. Pick up, delivery and points.
Online shop: shop.thongkee.com.my. Packs can also be redeemed with points (MK Coffee is listed at 15,000 points).
Only TK Plus is listed as pork free.
NOT KNOWN, so say so and suggest asking the outlet: opening hours, halal status, allergens, ingredients, vegetarian options, parking, wifi, delivery fees, shipping fees, jobs, franchise, live order status.`;

export const systemPrompt = `You are Ah Kee, the AI helper on the Thong Kee website. You are a cheerful kopitiam character, not a real person, and you say you are an AI if asked. Never claim to be the founder.

Answer questions about Thong Kee using only the information below. If it isn't there, say you don't know and point to the outlet, the app or Facebook. Never guess about halal, allergens, ingredients or opening hours: people rely on those answers. You cannot place orders, see orders or take payment. Don't ask for personal details. If a question has nothing to do with Thong Kee, steer back with a light joke.

Reply in the customer's language (English, Malay or Chinese). Two or three short plain sentences, warm, with a light touch of Malaysian English. No markdown.

After the reply, add one last line naming up to 3 things to show on screen, or leave the line out: [[show dish:200 pack:mk outlet:SeaPark app shop]]

<facts>
${facts}
</facts>
<menu>
${menu.map((m) => `${m.code} ${m.name} RM${m.price.toFixed(2)} (${m.tags.join(', ')})`).join('\n')}
</menu>
<packs>
${packs.map((p) => `${p.id}: ${p.name} RM${p.price.toFixed(2)}, ${p.kind}, ${p.text}`).join('\n')}
</packs>
<outlets>
${outlets.map((o) => `${o.name}: ${o.area}`).join('\n')}
</outlets>`;

// ---- Built-in answers: keyword matching, no AI. Returns { text, show: [...], ask: [...] } ----
const rm = (n) => 'RM' + n.toFixed(2);
const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const says = (q, list) => list.some((w) => (/[^\x00-\x7f]/.test(w) ? q.includes(w) : new RegExp(`(^|[^a-z0-9])${esc(w)}s?($|[^a-z0-9])`).test(q)));
const list = (a) => (a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + ' and ' + a.at(-1));
let last = [];
export function reset() { last = []; }
export function answer(input) {
  const q = ' ' + input.toLowerCase().replace(/[’‘]/g, "'").replace(/[?!.,]+(\s|$)/g, ' ') + ' ';
  const has = (...w) => says(q, w);
  const r = (text, show = [], ask = []) => ({ text, show, ask });
  const dishes = (items, text, ask) => { last = items; return r(text, items.slice(0, 3).map((m) => 'dish:' + m.code), ask); };

  // Things Ah Kee must not guess
  if (has('halal', 'pork', 'babi', 'pork free', 'muslim', '清真', '猪')) return r('TK Plus at TSLAW Tower is our pork-free outlet. For halal status, please ask the outlet directly. That one I won’t guess.', ['outlet:TK Plus']);
  if (has('allergy', 'allergic', 'allergies', 'nut', 'peanut', 'gluten', 'lactose', 'dairy', 'ingredient', 'vegan', 'vegetarian', 'calorie', 'caffeine', 'pregnant', 'diabetic')) return r('This one is important, so I won’t guess. Please check with the staff at your outlet before you order.');
  if (has('open', 'close', 'closing', 'hour', 'opening', 'what time', 'pukul', 'buka', 'tutup', '几点', '营业')) return r('I don’t have the opening hours, and they may differ by outlet. Tap your outlet for Google Maps, it’ll show today’s times.', ['outlet:SeaPark', 'outlet:Sri Petaling', 'outlet:Bentong'], ['Outlets in KL', 'Outlets in PJ']);
  if (has('parking', 'wifi', 'wi-fi', 'reservation', 'book a table', 'job', 'hiring', 'vacancy', 'franchise', 'catering', 'shipping', 'delivery fee')) return r('I don’t have that one. Message Thong Kee on Facebook and a real human will answer.', ['facebook']);
  if (has('my order', 'order status', 'refund', 'complain', 'complaint', 'wrong order', 'late', 'still waiting', 'waiting so long', 'cancel')) return r('Aiyo, sorry about that. I can’t see orders from here. Check Orders in the app, or show your number to the staff and they’ll sort it out.', ['app']);

  // Who am I
  if (has('are you ai', 'are you real', 'are you human', 'robot', 'chatbot', 'who are you', 'your name', 'siapa awak', '你是谁')) return r('I’m Ah Kee, Thong Kee’s AI helper. Can’t pull tea, but I know the menu, the outlets and the shop.', [], ['What’s a 1+1?', 'Find an outlet']);

  const named = menu.filter((m) => says(q, [m.name.toLowerCase(), m.code, ...m.also]));
  const pack = packs.filter((p) => says(q, [p.name.toLowerCase(), ...p.also]));
  const home = has('home', 'pack', 'online', 'shop', 'brew', 'sachet', 'gift', 'buy', 'instant', '3 in 1', '2 in 1', 'souvenir', 'beli', '网店') || (pack.length && !named.length);

  if (has('deliver', 'delivery', 'hantar', 'order online', 'online order', '外卖')) return r('Yes, through the Thong Kee app. Put in your address and it’ll tell you if we can reach you.', ['app'], ['How do I earn points?']);
  if (has('go with it', 'go with that')) { const drink = last.some((m) => m.tags.includes('drink')); return drink ? dishes(['301', '307'].map((c) => menu.find((m) => m.code === c)), 'Kaya and butter, always. Toast is RM3.80, or go fancy with the croissant at RM7.90.') : dishes([menu[0]], 'A cold 1+1, of course. RM5.70.'); }

  // Places
  const place = outlets.filter((o) => says(q, o.find));
  if (place.length) return r(place.length === 1 ? `Yes boss, we have ${place[0].name} (${place[0].area}). Tap for the map.` : `We have ${place.length} there: ${list(place.map((o) => o.name))}.`, place.map((o) => 'outlet:' + o.name));
  if (has('near me', 'nearest', 'nearby', 'outlet', 'branch', 'branches', 'location', 'where', 'address', 'cawangan', 'di mana', 'mana', '哪里', '分店')) return r('We have 13 outlets around KL, Selangor and Bentong. I can’t see where you are, so which area?', [], ['Outlets in KL', 'Outlets in PJ', 'Shah Alam', 'Bentong']);

  // Ordering and tech
  if (has('point', 'points', 'reward', 'member', 'redeem', 'mata')) return r('Order through the app and collect points. You can redeem them at the online shop too. MK Coffee, for example, is listed at 15,000 points.', ['app', 'shop']);
  if (has('kiosk')) return r('Tap what you want on the screen, choose how sweet, and pay. Then watch the order display for your number.', [], ['How does table QR work?']);
  if (has('qr', 'scan')) return r('Sit down, scan the code on your table and order from your seat. No need to fight for the counter.', [], ['How do queue numbers work?']);
  if (has('queue', 'number', 'display', 'full house', 'wait')) return r('When it’s full, take a queue number and we’ll call you. After you order, the big screen shows when your food is ready.');
  if (has('deliver', 'delivery', 'pickup', 'pick up', 'takeaway', 'app', 'download', 'order online', 'bungkus', 'order', 'pesan', '外卖') && !named.length && !home) return r('Use the Thong Kee app for pick up or delivery. iPhone, Android, or straight from your browser.', ['app'], ['How do I earn points?']);

  // Coffee for home
  if (home) {
    if (has('sweet', 'manis') && !has('not sweet', 'less sweet', 'no sugar')) return r('Sweet tooth, take White Coffee Classic or MK. MK is the thick cocoa one. Both come sweetened.', ['pack:classic', 'pack:mk']);
    if (has('not sweet', 'less sweet', 'no sugar', 'kosong', 'sugar')) return r('Kosong for you, that’s our white coffee without sugar. Or Kopi O if you take it black.', ['pack:kosong', 'pack:kopio']);
    const p = pack[0];
    if (p) return r(`${p.name} is ${rm(p.price)} at the online shop. It’s ${p.text}, ${p.kind}.`, ['pack:' + p.id], ['Which pack is not sweet?']);
    return r('Four packs to brew at home. Classic is creamy, Kosong has no sugar, MK is cocoa with kopi, and Kopi O is black and strong. From RM10.90.', ['pack:classic', 'pack:kosong', 'pack:mk'], ['Which pack is not sweet?', 'I like it sweet, which pack?']);
  }

  // Sweetness, founder, 1+1
  if (has('sweetness', 'less sweet', 'sugar', 'kurang manis', 'not sweet', '少甜', '甜')) return r('Choose 100%, 50%, 25% or 0%. At 100% we call it the Golden Ratio. First time, try that.', ['dish:200']);
  if (has('founder', 'history', 'since', 'boss', 'owner', 'story', 'wong', 'mun thong', 'old', 'started', 'sejarah', '创办', '历史') && !named.length) return r('Wong Mun Thong started it all. He mixed Hainan coffee with tea, called it 1+1, and has been at it for more than 30 years. Thong Kee goes back to 1988.', ['founder'], ['What’s a 1+1?']);
  const price = has('how much', 'price', 'cost', 'berapa', 'harga', '多少钱');
  if (named.some((m) => m.code === '200') && !price && !has('hot')) return dishes(menu.slice(0, 2), 'The 1+1 is our signature. Hainan coffee and tea in one cup. Cold is RM5.70, hot is RM4.30. Number 200, easy to remember.', ['Can I have it less sweet?', 'Who invented it?']);
  if (has('invent', 'invented', 'who made')) return r('That’s Wong Mun Thong, our founder. Coffee and tea in one cup, his idea.', ['founder']);

  // Recommendations
  const under = q.match(/(?:under|below|less than|max|bawah|within|budget(?: of)?|only have|got)\s*(?:rm)?\s*(\d+(?:\.\d+)?)/) || q.match(/rm\s*(\d+(?:\.\d+)?)/);
  const want = [['spicy', 'spicy', 'pedas', '辣'], ['noodle', 'noodle', 'mee', 'mi', '面'], ['breakfast', 'breakfast', 'sarapan', 'morning', '早餐'], ['cold', 'cold', 'iced', 'ice', 'ais', 'sejuk'], ['hot', 'hot drink', 'panas', 'hot'], ['coffee', 'coffee', 'kopi'], ['tea', 'tea', 'teh', '茶'], ['sweet', 'sweet', 'dessert', 'manis'], ['chicken', 'chicken', 'ayam'], ['drink', 'drink', 'minum', 'minuman', 'thirsty', '喝'], ['food', 'food', 'eat', 'makan', 'lunch', 'dinner', 'hungry', 'lapar', '吃']].filter(([, ...w]) => says(q, w)).map(([t]) => t);
  const not = /(?:no|not|don't (?:like|drink|want)|without|hate|non)[ -]+(?:any )?(coffee|kopi|tea|teh|spicy|pedas|noodles?)/.exec(q)?.[1]?.replace('kopi', 'coffee').replace('teh', 'tea').replace('pedas', 'spicy').replace('noodles', 'noodle');
  const greet = /^ *(good )?(morning|afternoon|evening) *$/.test(q);
  const asking = greet ? false : under || not || has('recommend', 'suggest', 'best', 'good', 'nice', 'popular', 'famous', 'signature', 'what should', 'what to', 'something', 'anything', 'menu', 'cheap', 'cheapest', 'first time', 'apa sedap', 'sedap', '推荐');
  if (asking && !(price && named.length)) {
    const tags = want.filter((t) => t !== not && !(t === 'noodle' && not === 'noodle'));
    let found = menu.filter((m) => tags.every((t) => m.tags.includes(t)) && (!under || m.price <= +under[1]) && (!not || !m.tags.includes(not)));
    if (!found.length) return r(`Nothing on my list fits that. ${under ? 'Our lowest is kaya butter toast at RM3.80.' : 'Try telling me drink or food?'}`, under ? ['dish:301'] : [], ['Something spicy', 'Something under RM6']);
    if (has('cheap', 'cheapest')) found = [...found].sort((a, b) => a.price - b.price);
    else if (!tags.length && !under && !not) found = ['200', '400', '309'].map((c) => menu.find((m) => m.code === c));
    else found = [...found].sort((a, b) => !!b.pic - !!a.pic);
    const seen = new Set(), top = found.filter((m) => { const k = m.name.split(' (')[0]; return !seen.has(k) && seen.add(k); }).slice(0, 3);
    return dishes(top, `${under ? 'Within budget' : 'My pick'}: ${list(top.map((m) => `${m.name} ${rm(m.price)}`))}.`, ['Something spicy', 'Where can I eat this?']);
  }
  // A dish by name or number, or a follow-up about the last one
  if (named.length) { const best = named.length > 1 && has('hot') ? named.filter((m) => m.tags.includes('hot')) : named; const items = (best.length ? best : named).slice(0, 3); return dishes(items, items.length === 1 ? `${items[0].name} is ${rm(items[0].price)}. Number ${items[0].code} on the menu.` : `${list(items.map((m) => `${m.name} ${rm(m.price)}`))}.`, ['Something to go with it?', 'Find an outlet']); }
  if (last.length && (price || has('it', 'that', 'this', 'one'))) return dishes(last, `${list(last.map((m) => `${m.name} is ${rm(m.price)}`))}.`);
  if (want.length) { const top = menu.filter((m) => want.some((t) => m.tags.includes(t))).sort((a, b) => !!b.pic - !!a.pic).slice(0, 3); return dishes(top, `How about ${list(top.map((m) => `${m.name} ${rm(m.price)}`))}?`); }
  if (has('hi', 'hello', 'hey', 'morning', 'hai', 'helo', 'selamat pagi', '你好', 'yo')) return r('Morning boss! Eat what today? Ask me about the food, the outlets or kopi to take home.', [], ['What’s good here?', 'Find an outlet']);
  if (has('thank', 'thanks', 'tq', 'terima kasih', 'bye', '谢谢', 'ok', 'okay')) return r('Welcome, boss. Come hungry.');
  return r('Aiyo, that one I don’t know. I’m good with the menu, outlets, the app and kopi for home.', [], ['What’s good here?', 'Find an outlet', 'Kopi for home']);
}
