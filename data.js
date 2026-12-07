/* LITTLE ENGLISH ADVENTURE — data: islands, 320 words, 30-day plan, stickers.
   ES5 only (old Android browsers). */
var LEA_DATA = (function () {

  // Islands (worlds). order = unlock order on the map.
  var ISLANDS = [
    { id: 'animals',   en: 'Animal Island',   ru: 'Hayvonlar oroli',      color: '#F6A04D', bg: '#FFE7C7', icon: 'lion',      x: 12, y: 30 },
    { id: 'fruit',     en: 'Fruit Island',    ru: 'Mevalar oroli',   color: '#7CC36E', bg: '#E3F5DA', icon: 'apple',     x: 27, y: 62 },
    { id: 'toys',      en: 'Toy Town',        ru: 'O\'yinchoqlar shaharchasi',      color: '#B48CE0', bg: '#EFE4FB', icon: 'teddy',     x: 40, y: 26 },
    { id: 'colors',    en: 'Color Forest',    ru: 'Ranglar o\'rmoni',        color: '#5FB7E8', bg: '#DFF1FB', icon: 'rainbow',   x: 52, y: 64 },
    { id: 'family',    en: 'Family Village',  ru: 'Oila qishlog\'i',      color: '#F28FA6', bg: '#FDE4EA', icon: 'family',    x: 64, y: 24 },
    { id: 'food',      en: 'Food Island',     ru: 'Taomlar oroli',         color: '#F3C64B', bg: '#FFF4D2', icon: 'cake',      x: 78, y: 56 },
    { id: 'body',      en: 'Body Island',     ru: 'Tana oroli',        color: '#F49A7E', bg: '#FDE6DE', icon: 'hand',      x: 88, y: 22 },
    { id: 'numbers',   en: 'Number Mountain', ru: 'Raqamlar tog\'i',         color: '#8A9BE8', bg: '#E6EAFB', icon: 'three',     x: 13, y: 132 },
    { id: 'weather',   en: 'Weather Island',  ru: 'Ob-havo oroli',      color: '#6CC5D6', bg: '#DDF4F8', icon: 'cloud',     x: 28, y: 100 },
    { id: 'adventure', en: 'Adventure World', ru: 'Sarguzashtlar olami',    color: '#D9A35B', bg: '#F8EBD7', icon: 'treasure',  x: 42, y: 136 },
    { id: 'home',      en: 'Home Island',     ru: 'Uy oroli',    color: '#E7A6C8', bg: '#FBE7F1', icon: 'house',     x: 55, y: 102 },
    { id: 'transport', en: 'Transport Island',ru: 'Transport oroli',  color: '#EE7F6B', bg: '#FDE2DD', icon: 'bus',       x: 68, y: 138 },
    { id: 'ocean',     en: 'Ocean World',     ru: 'Okean olami',         color: '#4FA3E0', bg: '#DCEEFB', icon: 'whale',     x: 81, y: 100 },
    { id: 'nature',    en: 'Nature World',    ru: 'Tabiat olami',        color: '#62B26A', bg: '#DFF2E0', icon: 'tree',      x: 90, y: 140 },
    { id: 'action',    en: 'Action World',    ru: 'Harakatlar olami',       color: '#F0915A', bg: '#FDE6D8', icon: 'jump',      x: 30, y: 172 },
    { id: 'phrases',   en: 'Hello Harbour',   ru: '«Salom» bandargohi',    color: '#9C8FE0', bg: '#ECE9FB', icon: 'hello',     x: 66, y: 176 }
  ];

  // id|english|russian|level  (id omitted => id = english lowercased)
  var RAW = {
    animals: "cat|cat|mushuk|1;dog|dog|it|1;bird|bird|qush|1;fish|fish|baliq|1;rabbit|rabbit|quyon|2;mouse|mouse|sichqon|2;cow|cow|sigir|2;pig|pig|cho'chqa|2;horse|horse|ot|2;sheep|sheep|qo'y|2;duck|duck|o'rdak|2;chicken|chicken|tovuq|2;bear|bear|ayiq|2;lion|lion|sher|3;tiger|tiger|yo'lbars|3;elephant|elephant|fil|3;monkey|monkey|maymun|3;frog|frog|qurbaqa|3;snake|snake|ilon|3;giraffe|giraffe|jirafa|3",
    fruit: "apple|apple|olma|1;banana|banana|banan|1;orange|orange|apelsin|2;grapes|grapes|uzum|2;pear|pear|nok|2;strawberry|strawberry|qulupnay|2;lemon|lemon|limon|2;cherry|cherry|olcha|2;watermelon|watermelon|tarvuz|3;pineapple|pineapple|ananas|3;peach|peach|shaftoli|3;plum|plum|olxo'ri|3;mango|mango|mango|3;kiwi|kiwi|kivi|3;coconut|coconut|kokos|3;melon|melon|qovun|3;apricot|apricot|o'rik|3;lime|lime|laym|4;raspberry|raspberry|malina|4;blueberry|blueberry|chernika|4",
    toys: "ball|ball|to'p|1;doll|doll|qo'g'irchoq|2;teddy|teddy bear|ayiqcha|2;kite|kite|varrak|2;robot|robot|robot|2;blocks|blocks|kubiklar|2;drum|drum|baraban|2;balloon|balloon|shar|2;yoyo|yo-yo|yo-yo|3;puzzle|puzzle|boshqotirma|3;top|spinning top|pirildoq|3;crayons|crayons|rangli qalamlar|3;bubbles|bubbles|sovun pufakchalari|3;slide|slide|sirpanchiq|3;swing|swing|arg'imchoq|3;whistle|whistle|hushtak|3;trumpet|trumpet|karnay|3;guitar|guitar|gitara|3;rockinghorse|rocking horse|tebranma ot|4;toybox|toy box|o'yinchoq qutisi|4",
    colors: "red|red|qizil|1;blue|blue|ko'k|1;green|green|yashil|1;yellow|yellow|sariq|2;c_orange|orange|to'q sariq|2;pink|pink|pushti|2;purple|purple|binafsha|2;brown|brown|jigarrang|2;black|black|qora|2;white|white|oq|2;heart|heart|yurakcha|2;grey|grey|kulrang|3;circle|circle|doira|3;square|square|kvadrat|3;triangle|triangle|uchburchak|3;gold|gold|oltin rang|4;silver|silver|kumush rang|4;rectangle|rectangle|to'rtburchak|4;oval|oval|oval|4;diamond|diamond|romb|4",
    family: "mum|Mum|oyi|1;dad|Dad|dada|1;baby|baby|chaqaloq|2;brother|brother|aka|2;sister|sister|opa|2;grandma|grandma|buvi|2;grandad|grandad|bobo|2;family|family|oila|2;boy|boy|o'g'il bola|2;girl|girl|qiz bola|2;man|man|erkak|3;woman|woman|ayol|3;friend|friend|do'st|3;teacher|teacher|o'qituvchi|3;doctor|doctor|shifokor|3;king|king|qirol|3;queen|queen|qirolicha|3;princess|princess|malika|3;farmer|farmer|fermer|4;cook|cook|oshpaz|4",
    food: "milk|milk|sut|1;water|water|suv|1;bread|bread|non|2;cheese|cheese|pishloq|2;egg|egg|tuxum|2;cake|cake|tort|2;juice|juice|sharbat|2;tea|tea|choy|2;pizza|pizza|pitsa|2;icecream|ice cream|muzqaymoq|2;carrot|carrot|sabzi|2;soup|soup|sho'rva|3;rice|rice|guruch|3;biscuit|biscuit|pechenye|3;chocolate|chocolate|shokolad|3;sandwich|sandwich|buterbrod|3;honey|honey|asal|3;potato|potato|kartoshka|3;tomato|tomato|pomidor|3;cucumber|cucumber|bodring|3",
    body: "head|head|bosh|2;eye|eye|ko'z|2;ear|ear|quloq|2;nose|nose|burun|2;mouth|mouth|og'iz|2;hand|hand|kaft|2;foot|foot|oyoq kafti|2;leg|leg|oyoq|3;arm|arm|qo'l|3;hair|hair|soch|3;teeth|teeth|tishlar|3;finger|finger|barmoq|3;face|face|yuz|3;tummy|tummy|qorincha|3;knee|knee|tizza|4;toes|toes|oyoq barmoqlari|4;neck|neck|bo'yin|4;shoulders|shoulders|yelkalar|4;chin|chin|iyak|4;thumb|thumb|bosh barmoq|4",
    numbers: "one|one|bir|2;two|two|ikki|2;three|three|uch|2;four|four|to'rt|2;five|five|besh|2;six|six|olti|3;seven|seven|yetti|3;eight|eight|sakkiz|3;nine|nine|to'qqiz|3;ten|ten|o'n|3;eleven|eleven|o'n bir|4;twelve|twelve|o'n ikki|4;thirteen|thirteen|o'n uch|4;fourteen|fourteen|o'n to'rt|4;fifteen|fifteen|o'n besh|4;sixteen|sixteen|o'n olti|5;seventeen|seventeen|o'n yetti|5;eighteen|eighteen|o'n sakkiz|5;nineteen|nineteen|o'n to'qqiz|5;twenty|twenty|yigirma|5",
    weather: "sun|sun|quyosh|1;rain|rain|yomg'ir|2;snow|snow|qor|2;cloud|cloud|bulut|2;rainbow|rainbow|kamalak|2;umbrella|umbrella|soyabon|2;hat|hat|shapka|2;wind|wind|shamol|3;storm|storm|momaqaldiroq|3;hot|hot|issiq|3;cold|cold|sovuq|3;snowman|snowman|qor odam|3;coat|coat|palto|3;scarf|scarf|sharf|3;boots|boots|etik|3;lightning|lightning|chaqmoq|4;fog|fog|tuman|4;gloves|gloves|qo'lqop|4;sunglasses|sunglasses|quyosh ko'zoynagi|4;puddle|puddle|ko'lmak|4",
    adventure: "book|book|kitob|1;bag|bag|sumka|2;key|key|kalit|2;door|door|eshik|2;box|box|quti|2;clock|clock|soat|2;phone|phone|telefon|2;pencil|pencil|qalam|2;present|present|sovg'a|2;map|map|xarita|3;treasure|treasure|xazina|3;torch|torch|fonar|3;crown|crown|toj|3;castle|castle|qasr|3;tent|tent|chodir|3;camera|camera|fotoapparat|3;bell|bell|qo'ng'iroqcha|3;rope|rope|arqon|4;compass|compass|kompas|4;ladder|ladder|narvon|4",
    home: "house|house|uy|1;bed|bed|karavot|2;chair|chair|stul|2;table|table|stol|2;window|window|deraza|2;cup|cup|chashka|2;spoon|spoon|qoshiq|2;sofa|sofa|divan|3;lamp|lamp|chiroq|3;plate|plate|likopcha|3;fork|fork|sanchqi|3;bath|bath|vanna|3;towel|towel|sochiq|3;soap|soap|sovun|3;toothbrush|toothbrush|tish cho'tkasi|3;tv|TV|televizor|3;fridge|fridge|muzlatkich|3;pillow|pillow|yostiq|3;mirror|mirror|ko'zgu|3;kettle|kettle|choynak|4",
    transport: "car|car|mashina|1;bus|bus|avtobus|2;train|train|poyezd|2;plane|plane|samolyot|2;boat|boat|qayiq|2;bike|bike|velosiped|2;lorry|lorry|yuk mashinasi|3;taxi|taxi|taksi|3;ship|ship|kema|3;helicopter|helicopter|vertolyot|3;rocket|rocket|raketa|3;tractor|tractor|traktor|3;scooter|scooter|samokat|3;motorbike|motorbike|mototsikl|4;fireengine|fire engine|o't o'chirish mashinasi|4;ambulance|ambulance|tez yordam mashinasi|4;policecar|police car|politsiya mashinasi|4;van|van|furgon|4;submarine|submarine|suv osti kemasi|4;airballoon|hot-air balloon|havo shari|4",
    ocean: "sea|sea|dengiz|3;whale|whale|kit|3;dolphin|dolphin|delfin|3;shark|shark|akula|3;octopus|octopus|sakkizoyoq|3;crab|crab|qisqichbaqa|3;turtle|turtle|toshbaqa|3;penguin|penguin|pingvin|3;shell|shell|chig'anoq|3;starfish|starfish|dengiz yulduzi|4;jellyfish|jellyfish|meduza|4;seahorse|seahorse|dengiz otchasi|4;seal|seal|tyulen|4;wave|wave|to'lqin|4;beach|beach|plyaj|4;sand|sand|qum|4;island|island|orol|4;lobster|lobster|omar|5;coral|coral|marjon|5;seaweed|seaweed|suv o'tlari|5",
    nature: "tree|tree|daraxt|1;flower|flower|gul|1;grass|grass|maysa|2;leaf|leaf|barg|2;moon|moon|oy|2;star|star|yulduzcha|2;butterfly|butterfly|kapalak|2;sky|sky|osmon|3;mountain|mountain|tog'|3;river|river|daryo|3;rock|rock|tosh|3;bee|bee|asalari|3;ant|ant|chumoli|3;ladybird|ladybird|xonqizi|3;spider|spider|o'rgimchak|3;snail|snail|shilliqqurt|3;mushroom|mushroom|qo'ziqorin|3;owl|owl|boyo'g'li|3;nest|nest|uya|4;worm|worm|chuvalchang|4",
    action: "run|run|yugurmoq|3;jump|jump|sakramoq|3;walk|walk|yurmoq|3;swim|swim|suzmoq|3;eat|eat|yemoq|3;drink|drink|ichmoq|3;sleep|sleep|uxlamoq|3;dance|dance|raqs tushmoq|3;clap|clap|qarsak chalmoq|3;sing|sing|qo'shiq aytmoq|4;read|read|o'qimoq|4;write|write|yozmoq|4;draw|draw|rasm chizmoq|4;sit|sit down|o'tirmoq|4;stand|stand up|turmoq|4;wave_hi|wave|qo'l silkitmoq|4;cry|cry|yig'lamoq|4;laugh|laugh|kulmoq|4;play|play|o'ynamoq|4;climb|climb|tirmashmoq|5",
    phrases: "hello|Hello!|Salom!|4;goodbye|Goodbye!|Xayr!|4;thankyou|Thank you!|Rahmat!|4;please|Please!|Iltimos!|4;yes|Yes!|Ha!|4;no|No!|Yo'q!|4;goodmorning|Good morning!|Xayrli tong!|4;goodnight|Good night!|Xayrli tun!|4;howareyou|How are you?|Qalaysan?|4;imfine|I'm fine, thank you!|Yaxshi, rahmat!|5;whatsyourname|What's your name?|Isming nima?|5;letsplay|Let's play!|Qani, o'ynaymiz!|5;comehere|Come here!|Bu yoqqa kel!|5;sitdown|Sit down, please.|Iltimos, o'tir.|5;imhappy|I'm happy!|Men xursandman!|5;imhungry|I'm hungry.|Qornim och.|5;iseeacat|I can see a cat.|Men mushukni ko'ryapman.|5;ilikeapples|I like apples.|Men olmani yaxshi ko'raman.|5;itsred|It's red.|U qizil.|5;iloveyou|I love you, Mum!|Oyijon, seni yaxshi ko'raman!|5"
  };

  var WORDS = [];
  var BY_ID = {};
  var ISLAND_WORDS = {};
  var i, j, parts, w;
  for (i = 0; i < ISLANDS.length; i++) {
    var isl = ISLANDS[i];
    ISLAND_WORDS[isl.id] = [];
    parts = RAW[isl.id].split(';');
    for (j = 0; j < parts.length; j++) {
      var f = parts[j].split('|');
      w = {
        id: f[0], en: f[1], ru: f[2], level: parseInt(f[3], 10),
        island: isl.id, category: isl.id,
        phrase: isl.id === 'phrases',
        art: f[0],          // key in LEA_ART
        audio: 'assets/audio/en/' + f[0] + '.mp3',
        custom: false
      };
      WORDS.push(w);
      BY_ID[w.id] = w;
      ISLAND_WORDS[isl.id].push(w.id);
    }
  }

  // ---- Island order: one island per day, easiest words first --------------------
  var ISLAND_ORDER = ['fruit', 'animals', 'colors', 'toys', 'food', 'family', 'body', 'numbers',
    'home', 'transport', 'weather', 'nature', 'ocean', 'adventure', 'action', 'phrases'];
  var BATCH = 10; // new words per lesson = stars per lesson
  function islandSorted(iid) {
    return ISLAND_WORDS[iid].slice().sort(function (a, b) {
      return BY_ID[a].level - BY_ID[b].level || ISLAND_WORDS[iid].indexOf(a) - ISLAND_WORDS[iid].indexOf(b);
    });
  }
  // LEARN_ORDER: island by island, easiest first (used for parent overview and fallbacks)
  var LEARN_ORDER = [];
  for (i = 0; i < ISLAND_ORDER.length; i++) LEARN_ORDER = LEARN_ORDER.concat(islandSorted(ISLAND_ORDER[i]));

  // ---- 30-day starter plan ---------------------------------------------------------
  // Days 1-16: a new island each day (its 10 easiest words). Days 17-30: second halves of
  // the islands. Every lesson starts with a check of old words; extra 10 words on the same
  // day unlock only after a 100% check. The app adapts: the plan is a guide, not a race.
  var GAME_ROT = [['listen', 'memory'], ['whatisit', 'puzzle'], ['tap', 'disappear'], ['animal', 'sort'], ['world', 'adventure']];
  var PLAN = [], seenBefore = [];
  for (i = 0; i < 30; i++) {
    var half = i < 16 ? 0 : 1, iid = ISLAND_ORDER[half ? i - 16 : i];
    var words = islandSorted(iid).slice(half * BATCH, half * BATCH + BATCH);
    PLAN.push({
      day: i + 1, island: iid, newWords: words,
      review: seenBefore.slice(-BATCH),           // previous lesson's words are checked first
      games: GAME_ROT[i % GAME_ROT.length],
      goal: (half ? 'Yana 10 ta so\'z: ' : 'Yangi orol: ') + ISLANDS.filter(function (x) { return x.id === iid; })[0].en + ' — 10 ta yangi so\'z, 10 ta yulduz',
      reward: i === 29 ? 'golden_trophy' : null
    });
    seenBefore = seenBefore.concat(words);
  }
  var PLAN_GAMES = GAME_ROT;

  // ---- Stickers -------------------------------------------------------------
  // type: what is counted; n: threshold. why: shown/spoken to the child.
  var STICKERS = [
    { id: 'happy_tiger',   en: 'Happy Tiger',   type: 'sessions', n: 1,  why: 'birinchi mashg\'ulot uchun' },
    { id: 'little_apple',  en: 'Little Apple',  type: 'words',    n: 1,  why: 'birinchi o\'rganilgan so\'z uchun' },
    { id: 'happy_banana',  en: 'Happy Banana',  type: 'sessions', n: 3,  why: 'uchta mashg\'ulot uchun' },
    { id: 'super_cat',     en: 'Super Cat',     type: 'words',    n: 5,  why: 'beshta yangi so\'z uchun' },
    { id: 'butterfly',     en: 'Butterfly',     type: 'games',    n: 1,  why: 'birinchi o\'yin uchun' },
    { id: 'sunny',         en: 'Sunny Day',     type: 'streak',   n: 3,  why: 'ketma-ket uch kun uchun' },
    { id: 'rainbow',       en: 'Rainbow',       type: 'words',    n: 10, why: 'o\'nta so\'z uchun' },
    { id: 'dinosaur',      en: 'Dinosaur',      type: 'sessions', n: 7,  why: 'yettita mashg\'ulot uchun' },
    { id: 'little_star',   en: 'Little Star',   type: 'stars',    n: 50, why: 'ellikta yulduz uchun' },
    { id: 'teddy_bear',    en: 'Teddy Bear',    type: 'games',    n: 5,  why: 'beshta o\'yin uchun' },
    { id: 'explorer',      en: 'Explorer',      type: 'islands',  n: 3,  why: 'uchta ochilgan orol uchun' },
    { id: 'gold_medal',    en: 'Gold Medal',    type: 'mastered', n: 1,  why: 'birinchi to\'liq o\'zlashtirilgan so\'z uchun' },
    { id: 'rocket',        en: 'Rocket',        type: 'words',    n: 20, why: 'yigirmata so\'z uchun' },
    { id: 'treasure_chest',en: 'Treasure',      type: 'adventure',n: 1,  why: 'birinchi sarguzasht uchun' },
    { id: 'memory_owl',    en: 'Memory Owl',    type: 'memory',   n: 3,  why: '«Juftini top» o\'yinini uch marta o\'ynagani uchun' },
    { id: 'super_week',    en: 'Super Week',    type: 'streak',   n: 7,  why: 'bir hafta to\'xtovsiz o\'qigani uchun' },
    { id: 'ocean_friend',  en: 'Ocean Friend',  type: 'island:ocean', n: 1, why: 'Okean olamini ochgani uchun' },
    { id: 'big_moon',      en: 'Big Moon',      type: 'stars',    n: 150,why: 'bir yuz ellikta yulduz uchun' },
    { id: 'super_brain',   en: 'Super Brain',   type: 'mastered', n: 10, why: 'o\'nta o\'zlashtirilgan so\'z uchun' },
    { id: 'magic_crown',   en: 'Magic Crown',   type: 'words',    n: 50, why: 'ellikta so\'z uchun' },
    { id: 'island_master', en: 'Island Master', type: 'completeIsland', n: 1, why: 'to\'liq o\'tilgan orol uchun' },
    { id: 'golden_trophy', en: 'Golden Trophy', type: 'sessions', n: 30, why: 'o\'ttizta mashg\'ulot uchun' },
    { id: 'unicorn',       en: 'Unicorn',       type: 'words',    n: 100,why: 'yuzta so\'z uchun' },
    { id: 'world_star',    en: 'World Star',    type: 'words',    n: 300,why: 'sarguzashtdagi barcha so\'zlar uchun' }
  ];

  var GAMES = [
    { id: 'listen',    en: 'Listen and Find',     ru: 'Tingla va top',    icon: 'ear',       color: '#5FB7E8' },
    { id: 'disappear', en: 'What Disappeared?',   ru: 'Nima yo\'qoldi?',        icon: 'box',       color: '#B48CE0' },
    { id: 'memory',    en: 'Memory Match',        ru: 'Juftini top',          icon: 'owl',       color: '#F28FA6' },
    { id: 'animal',    en: 'Find the Animal',     ru: 'Hayvonchani top',       icon: 'lion',      color: '#F6A04D' },
    { id: 'tap',       en: 'Listen and Tap',      ru: 'Sharni yor',         icon: 'balloon',   color: '#EE7F6B' },
    { id: 'puzzle',    en: 'Picture Puzzle',      ru: 'Rasmni yig\'',     icon: 'puzzle',    color: '#7CC36E' },
    { id: 'sort',      en: 'Sort the Things',     ru: 'Uychalarga joyla',  icon: 'toybox',    color: '#F3C64B' },
    { id: 'whatisit',  en: 'What Is It?',         ru: 'Bu nima?',            icon: 'bell',      color: '#8A9BE8' },
    { id: 'world',     en: 'Find It in the World',ru: 'Oroldan top',    icon: 'map',       color: '#6CC5D6' },
    { id: 'adventure', en: 'Little Adventure',    ru: 'Kichik sarguzasht',icon: 'treasure', color: '#D9A35B' }
  ];

  var PRAISE = ['Fantastic!', 'Great job!', 'Well done!', "You're amazing!", "That's right!", 'Brilliant!', 'Super!', 'Excellent!', 'Lovely!', 'Wonderful!'];
  var PRAISE_RU = ['Barakalla', 'Ofarin', 'Zo\'r', 'Juda yaxshi', 'Super', 'Ura', 'Ajoyib', 'Qoyil'];

  return {
    ISLANDS: ISLANDS, WORDS: WORDS, BY_ID: BY_ID, ISLAND_WORDS: ISLAND_WORDS,
    PLAN: PLAN, LEARN_ORDER: LEARN_ORDER, ISLAND_ORDER: ISLAND_ORDER, BATCH: BATCH, islandSorted: islandSorted, STICKERS: STICKERS, GAMES: GAMES,
    PRAISE: PRAISE, PRAISE_RU: PRAISE_RU
  };
})();
