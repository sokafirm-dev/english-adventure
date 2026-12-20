/* 電影學院片庫：三級共 39 部（每部 = 官方預告片 + 主題 + 中文介紹 + 6 單字 + 1 測驗）。
   由 movie_section.js 於日期錯過時輪播備援使用。 */
var MOVIE_LIB = {
 "elem": [
  {
   "title": "Frozen",
   "zhTitle": "魔雪奇緣",
   "year": "2013",
   "theme": "冰雪與親情",
   "channel": "Walt Disney Animation Studios",
   "trailer": "TbQm5doF_Uc",
   "zhIntro": "艾莎公主的冰雪魔法差點傷到妹妹安娜，兩姊妹一起踏上了尋找和解的旅程。溫暖的歌曲《Let It Go》就出自這部電影！",
   "vocab": [
    [
     "sister",
     "/ˈsɪstɚ/",
     "名詞",
     "姊妹",
     "Elsa and Anna are sisters.",
     "艾莎和安娜是姊妹。"
    ],
    [
     "ice",
     "/aɪs/",
     "名詞",
     "冰",
     "Elsa makes ice with her magic.",
     "艾莎用魔法做出冰。"
    ],
    [
     "cold",
     "/kold/",
     "形容詞",
     "冷的",
     "The castle becomes cold and snowy.",
     "城堡變得又冷又有雪。"
    ],
    [
     "queen",
     "/kwin/",
     "名詞",
     "女王",
     "Elsa becomes the new queen.",
     "艾莎成為新的女王。"
    ],
    [
     "hug",
     "/hʌg/",
     "動詞",
     "擁抱",
     "A warm hug can melt ice.",
     "溫暖的擁抱可以融化冰。"
    ],
    [
     "magic",
     "/ˈmædʒɪk/",
     "名詞",
     "魔法",
     "The magic gets stronger every day.",
     "魔法一天比一天強。"
    ]
   ],
   "quiz": {
    "q": "Why does Elsa hide her magic?",
    "options": [
     "She doesn't like playing",
     "Her magic once hurt Anna",
     "She wants to be quiet",
     "Her mom tells her not to use it"
    ],
    "answer": 1,
    "explain": "小時候艾莎的魔法不小心打中了安娜，所以她害怕再傷害妹妹，才把魔法藏起來。"
   },
   "platform": "disney"
  },
  {
   "title": "Moana",
   "zhTitle": "海洋奇緣",
   "year": "2016",
   "theme": "大海與冒險",
   "channel": "Disney",
   "trailer": "n7f6hlKsxxo",
   "zhIntro": "來自大洋洲島嶼的莫娜，要划船越過大海去拯救家園，途中還遇到半人半神的毛伊。這部片充滿大海的歌聲！",
   "vocab": [
    [
     "ocean",
     "/ˈoʃən/",
     "名詞",
     "大海",
     "Moana loves the ocean.",
     "莫娜愛大海。"
    ],
    [
     "boat",
     "/bot/",
     "名詞",
     "船",
     "She sails a small boat.",
     "她駕著小船。"
    ],
    [
     "journey",
     "/ˈdʒɚni/",
     "名詞",
     "旅程",
     "Her journey is long and hard.",
     "她的旅程又長又難。"
    ],
    [
     "brave",
     "/brev/",
     "形容詞",
     "勇敢的",
     "Moana is brave and smart.",
     "莫娜又勇敢又聰明。"
    ],
    [
     "wave",
     "/wev/",
     "名詞",
     "波浪",
     "Big waves hit the boat.",
     "大浪拍打著船。"
    ],
    [
     "coconut",
     "/ˈkokəˌnʌt/",
     "名詞",
     "椰子",
     "People on the island eat coconuts.",
     "島上的人吃椰子。"
    ]
   ],
   "quiz": {
    "q": "What is Moana's journey for?",
    "options": [
     "To find a pet",
     "To save her island",
     "To visit her cousin",
     "To catch fish"
    ],
    "answer": 1,
    "explain": "島上的資源枯萎，莫娜出海是為了幫家園找回豐盛，所以她的旅程是為了拯救小島。"
   },
   "platform": "disney"
  },
  {
   "title": "Toy Story 5",
   "zhTitle": "玩具總動員 5",
   "year": "2026",
   "theme": "玩具的友情",
   "channel": "Pixar",
   "trailer": "c51ND9Hdbw0",
   "zhIntro": "胡迪和巴斯光年這些心愛的玩具又回來了！當新的電動玩具出現，傳統玩具遇到大挑戰，一群好朋友要一起想辦法。",
   "vocab": [
    [
     "toy",
     "/tɔɪ/",
     "名詞",
     "玩具",
     "The toys play together.",
     "玩具們一起玩。"
    ],
    [
     "friend",
     "/frɛnd/",
     "名詞",
     "朋友",
     "Woody is Buzz's best friend.",
     "胡迪是巴斯最好的朋友。"
    ],
    [
     "play",
     "/ple/",
     "動詞",
     "玩",
     "Kids play with toys every day.",
     "孩子每天玩玩具。"
    ],
    [
     "team",
     "/tim/",
     "名詞",
     "隊伍",
     "The toys make a great team.",
     "玩具們組成很棒的隊伍。"
    ],
    [
     "rescue",
     "/ˈrɛskju/",
     "動詞",
     "拯救",
     "The toys rescue each other.",
     "玩具們互相拯救。"
    ],
    [
     "happy",
     "/ˈhæpi/",
     "形容詞",
     "開心的",
     "The toys feel happy together.",
     "玩具們在一起很開心。"
    ]
   ],
   "quiz": {
    "q": "What do the toys want to do together?",
    "options": [
     "Sleep all day",
     "Stay in the box",
     "Help each other",
     "Watch TV"
    ],
    "answer": 2,
    "explain": "整套《玩具總動員》都在講玩具互相幫助的好朋友心情，所以他們最想的是幫助彼此。"
   },
   "platform": "disney"
  },
  {
   "title": "Paddington",
   "zhTitle": "柏靈頓熊",
   "year": "2014",
   "theme": "善良與家庭",
   "channel": "StudioCanal UK",
   "trailer": "qFuzMlfZGWM",
   "zhIntro": "一隻來自南美洲秘魯的小熊，戴著帽子來到倫敦，被布朗一家人收留。牠善良又愛幫助人，卻也常常鬧出爆笑的意外。",
   "vocab": [
    [
     "bear",
     "/bɛr/",
     "名詞",
     "熊",
     "Paddington is a small bear.",
     "柏靈頓是一隻小熊。"
    ],
    [
     "station",
     "/ˈsteʃən/",
     "名詞",
     "車站",
     "He arrives at the train station.",
     "他抵達火車站。"
    ],
    [
     "family",
     "/ˈfæməli/",
     "名詞",
     "家庭",
     "The Brown family helps him.",
     "布朗家庭幫助牠。"
    ],
    [
     "spill",
     "/spɪl/",
     "動詞",
     "溢出；打翻",
     "He spills orange marmalade.",
     "牠打翻了柳橙果醬。"
    ],
    [
     "polite",
     "/pəˈlaɪt/",
     "形容詞",
     "有禮貌的",
     "Paddington is very polite.",
     "柏靈頓非常有禮貌。"
    ],
    [
     "home",
     "/hom/",
     "名詞",
     "家",
     "The bears find a new home.",
     "熊找到新的家。"
    ]
   ],
   "quiz": {
    "q": "What kind of bear is Paddington?",
    "options": [
     "A very rude bear",
     "A kind and polite bear",
     "A scary bear",
     "A bear who sleeps all day"
    ],
    "answer": 1,
    "explain": "柏靈頓見到人都會脫帽說 Please 和 Thank you，是一隻善良又有禮貌的熊。"
   },
   "platform": "jw"
  },
  {
   "title": "Kung Fu Panda",
   "zhTitle": "功夫熊貓",
   "year": "2008",
   "theme": "相信自己",
   "channel": "Universal Kids",
   "trailer": "NRc-ze7Wrxw",
   "zhIntro": "胖胖的熊貓波是麵店兒子，卻夢想學功夫。意外的機會讓他成了神龍大俠，他要用努力證明自己可以做到！",
   "vocab": [
    [
     "panda",
     "/ˈpændə/",
     "名詞",
     "熊貓",
     "Po is a funny panda.",
     "波是一隻搞笑的熊貓。"
    ],
    [
     "dream",
     "/drim/",
     "名詞",
     "夢想",
     "His dream is to learn kung fu.",
     "他的夢想是學功夫。"
    ],
    [
     "train",
     "/tren/",
     "動詞",
     "訓練",
     "He trains very hard every day.",
     "他每天拼命練習。"
    ],
    [
     "strong",
     "/strɔŋ/",
     "形容詞",
     "強壯的",
     "Exercise makes him strong.",
     "運動讓他變強壯。"
    ],
    [
     "believe",
     "/bɪˈliv/",
     "動詞",
     "相信",
     "His friends believe in him.",
     "朋友們相信他。"
    ],
    [
     "noodle",
     "/ˈnudḷ/",
     "名詞",
     "麵條",
     "His dad makes noodles.",
     "他爸爸做麵條。"
    ]
   ],
   "quiz": {
    "q": "What is Po's dream?",
    "options": [
     "To sell noodles",
     "To learn kung fu",
     "To fly a kite",
     "To sleep all day"
    ],
    "answer": 1,
    "explain": "波一直夢想成為功夫高手，雖然一開始大家不相信他，最後他用努力完成了夢想。"
   },
   "platform": "netflix"
  },
  {
   "title": "Finding Nemo",
   "zhTitle": "海底總動員",
   "year": "2003",
   "theme": "爸爸的勇敢",
   "channel": "Pixar",
   "trailer": "SPHfeNgogVs",
   "zhIntro": "小丑魚尼莫被潛水夫抓走，膽小的爸爸馬林要游過整個大海去救他，一路上交到超多爆笑好朋友。",
   "vocab": [
    [
     "fish",
     "/fɪʃ/",
     "名詞",
     "魚",
     "Nemo is a little fish.",
     "尼莫是一條小魚。"
    ],
    [
     "swim",
     "/swɪm/",
     "動詞",
     "游泳",
     "Fish swim in the sea.",
     "魚在海裡游泳。"
    ],
    [
     "afraid",
     "/əˈfred/",
     "形容詞",
     "害怕的",
     "Marlin is afraid of sharks.",
     "馬林很怕鯊魚。"
    ],
    [
     "sea",
     "/si/",
     "名詞",
     "海",
     "The sea is big and deep.",
     "大海又大又深。"
    ],
    [
     "find",
     "/faɪnd/",
     "動詞",
     "找到",
     "Dory helps him find Nemo.",
     "多莉幫他找到尼莫。"
    ],
    [
     "danger",
     "/ˈdendʒɚ/",
     "名詞",
     "危險",
     "There is danger in the deep sea.",
     "深海裡有危險。"
    ]
   ],
   "quiz": {
    "q": "Why does Marlin travel across the sea?",
    "options": [
     "To go shopping",
     "To look for Nemo",
     "To visit friends",
     "To swim for fun"
    ],
    "answer": 1,
    "explain": "尼莫被帶走了，爸爸馬林為了找回兒子尼莫，才敢橫渡大海，所以答案是尋找尼莫。"
   },
   "platform": "disney"
  },
  {
   "title": "Zootopia",
   "zhTitle": "動物方城市",
   "year": "2016",
   "theme": "夢想與勇氣",
   "channel": "Walt Disney Animation Studios",
   "trailer": "jWM0ct-OLsM",
   "zhIntro": "兔子茱蒂是史上第一位兔警官，大家都不看好她，她卻要證明自己，還和狐狸尼克一起破了神祕大案！",
   "vocab": [
    [
     "rabbit",
     "/ˈræbɪt/",
     "名詞",
     "兔子",
     "Judy is a small rabbit.",
     "茱蒂是一隻小兔子。"
    ],
    [
     "police",
     "/pəˈlis/",
     "名詞",
     "警察",
     "She becomes a police officer.",
     "她成為警察。"
    ],
    [
     "city",
     "/ˈsɪti/",
     "名詞",
     "城市",
     "Zootopia is a big city.",
     "動物方城市是個大城市。"
    ],
    [
     "case",
     "/kes/",
     "名詞",
     "案件",
     "She solves a hard case.",
     "她偵破一個難案。"
    ],
    [
     "smart",
     "/smɑrt/",
     "形容詞",
     "聰明的",
     "Judy is smart and quick.",
     "茱蒂又聰明又敏捷。"
    ],
    [
     "try",
     "/traɪ/",
     "動詞",
     "嘗試",
     "She never stops trying.",
     "她從不停止嘗試。"
    ]
   ],
   "quiz": {
    "q": "What is Judy's job?",
    "options": [
     "A baker",
     "A teacher",
     "A police officer",
     "A doctor"
    ],
    "answer": 2,
    "explain": "茱蒂是動物方城市第一位兔子警察，工作是 police officer，選項三是正解。"
   },
   "platform": "disney"
  },
  {
   "title": "The Lion King",
   "zhTitle": "獅子王",
   "year": "1994",
   "theme": "責任與成長",
   "channel": "Disney",
   "trailer": "7TavVZMewpY",
   "zhIntro": "小獅子辛巴的爸爸過世後，他離開了家。多年後，他明白了「誰才是真正的自己」，返回榮耀之國保護家園。",
   "vocab": [
    [
     "lion",
     "/ˈlaɪən/",
     "名詞",
     "獅子",
     "Simba is a young lion.",
     "辛巴是一隻小獅子。"
    ],
    [
     "king",
     "/kɪŋ/",
     "名詞",
     "國王",
     "Mufasa is the lion king.",
     "木法沙是獅子王。"
    ],
    [
     "grow",
     "/gro/",
     "動詞",
     "長大；成長",
     "Simba grows up fast.",
     "辛巴很快長大。"
    ],
    [
     "return",
     "/rɪˈtɝn/",
     "動詞",
     "返回",
     "He returns to his home.",
     "他回到家鄉。"
    ],
    [
     "remember",
     "/rɪˈmɛmbɚ/",
     "動詞",
     "記得",
     "Remember who you are.",
     "記得自己是誰。"
    ],
    [
     "join",
     "/dʒɔɪn/",
     "動詞",
     "加入",
     "His friends join his team.",
     "朋友們加入他的行列。"
    ]
   ],
   "quiz": {
    "q": "What does Simba do at the end of the movie?",
    "options": [
     "Runs away again",
     "Stays in the forest",
     "Returns home to lead",
     "Sells toys"
    ],
    "answer": 2,
    "explain": "辛巴最後想起爸爸的話和自己的身分，回到家率領獅群，所以答案是返家領袖。"
   },
   "platform": "disney"
  },
  {
   "title": "Encanto",
   "zhTitle": "魔法滿屋",
   "year": "2021",
   "theme": "家人的魔法",
   "channel": "Walt Disney Animation Studios",
   "trailer": "CaimKeDcudo",
   "zhIntro": "馬德里加家族每個人都擁有神奇禮物，只有女主角茉莉沒有。當魔法開始消失，她要找出真正的問題在哪裡。",
   "vocab": [
    [
     "house",
     "/haʊs/",
     "名詞",
     "房子",
     "Their house is magical.",
     "他們的房子有魔法。"
    ],
    [
     "gift",
     "/ɡɪft/",
     "名詞",
     "禮物；天賦",
     "Each child gets a gift.",
     "每個孩子都有天賦。"
    ],
    [
     "door",
     "/dɔr/",
     "名詞",
     "門",
     "A new door appears tonight.",
     "今晚出現了一扇新門。"
    ],
    [
     "strong",
     "/strɔŋ/",
     "形容詞",
     "強壯的",
     "Her sister is very strong.",
     "她姊姊非常強壯。"
    ],
    [
     "help",
     "/hɛlp/",
     "動詞",
     "幫助",
     "Mirabel wants to help.",
     "茉莉想幫忙。"
    ],
    [
     "care",
     "/kɛr/",
     "名詞",
     "在乎；關心",
     "She shows care for her family.",
     "她很關心家人。"
    ]
   ],
   "quiz": {
    "q": "What is special about Mirabel?",
    "options": [
     "She sings the best",
     "She has the biggest room",
     "She gets no magic gift",
     "She can fly"
    ],
    "answer": 2,
    "explain": "全家只有茉莉沒有得到魔法天賦，但最後靠著她的關心與勇氣救了魔法。"
   },
   "platform": "disney"
  },
  {
   "title": "Up",
   "zhTitle": "天外奇蹟",
   "year": "2009",
   "theme": "夢想與陪伴",
   "channel": "Pixar",
   "trailer": "HWEW_qTLSEE",
   "zhIntro": "老爺爺卡爾用幾千顆氣球把房子飛上天，完成和亡妻的冒險約定，還不小心帶了活潑小男孩羅素同行。",
   "vocab": [
    [
     "balloon",
     "/bəˈlun/",
     "名詞",
     "氣球",
     "He uses many balloons.",
     "他用了很多氣球。"
    ],
    [
     "fly",
     "/flaɪ/",
     "動詞",
     "飛",
     "The house can fly!",
     "房子會飛了。"
    ],
    [
     "old",
     "/old/",
     "形容詞",
     "老的",
     "Carl is an old man.",
     "卡爾是個老爺爺。"
    ],
    [
     "boy",
     "/bɔɪ/",
     "名詞",
     "男孩",
     "Russell is a smart boy.",
     "羅素是個聰明的男孩。"
    ],
    [
     "adventure",
     "/ædˈvɛntʃɚ/",
     "名詞",
     "冒險",
     "They go on a big adventure.",
     "他們去一場大冒險。"
    ],
    [
     "promise",
     "/ˈprɑmɪs/",
     "名詞",
     "約定；承諾",
     "Carl keeps his promise.",
     "卡爾守住承諾。"
    ]
   ],
   "quiz": {
    "q": "How does Carl's house fly?",
    "options": [
     "With a rocket",
     "With thousands of balloons",
     "With big wings",
     "With the wind"
    ],
    "answer": 1,
    "explain": "卡爾綁上成千上萬顆氣球，房子才會飛起來，所以答案是用氣球。"
   },
   "platform": "disney"
  },
  {
   "title": "Ratatouille",
   "zhTitle": "料理鼠王",
   "year": "2007",
   "theme": "追夢的小老鼠",
   "channel": "Pixar",
   "trailer": "nfq_ZWM-1x0",
   "zhIntro": "小老鼠小米超會做菜，卻被認為老鼠不該進廚房。他跟小林合作，最後征服了全巴黎的味蕾！",
   "vocab": [
    [
     "mouse",
     "/maʊs/",
     "名詞",
     "老鼠",
     "Remy is a kitchen mouse.",
     "小米是隻愛廚房的老鼠。"
    ],
    [
     "cook",
     "/kʊk/",
     "動詞",
     "做菜",
     "Remy learns to cook well.",
     "小米學會了做菜。"
    ],
    [
     "restaurant",
     "/ˈrɛstrɑnt/",
     "名詞",
     "餐廳",
     "He works in a restaurant.",
     "他在餐廳工作。"
    ],
    [
     "dish",
     "/dɪʃ/",
     "名詞",
     "菜餚",
     "His dish becomes famous.",
     "他的菜變得有名。"
    ],
    [
     "taste",
     "/test/",
     "名詞",
     "味道",
     "People love the taste.",
     "大家愛上那個味道。"
    ],
    [
     "chef",
     "/ʃɛf/",
     "名詞",
     "主廚",
     "One day he becomes a chef.",
     "有一天他成了主廚。"
    ]
   ],
   "quiz": {
    "q": "What does Remy love to do?",
    "options": [
     "Sing songs",
     "Cook food",
     "Run fast",
     "Sleep in cheese"
    ],
    "answer": 1,
    "explain": "小米的天賦和夢想都是料理，所以答案是熱愛做菜。"
   },
   "platform": "disney"
  },
  {
   "title": "Coco",
   "zhTitle": "可可夜總會",
   "year": "2017",
   "theme": "家與記憶",
   "channel": "Pixar",
   "trailer": "Rvr68u6k5sI",
   "zhIntro": "熱愛音樂的小男孩米高，在亡靈節的夜晚走進了亡靈世界，他必須在日出前回到人間，並找回家人心中的記憶。",
   "vocab": [
    [
     "song",
     "/sɔŋ/",
     "名詞",
     "歌曲",
     "Miguel loves a famous song.",
     "米高愛一首名曲。"
    ],
    [
     "guitar",
     "/ɡɪˈtɑr/",
     "名詞",
     "吉他",
     "He uses a bright guitar.",
     "他拿起一把亮眼的吉他。"
    ],
    [
     "family",
     "/ˈfæməli/",
     "名詞",
     "家人",
     "Family matters most.",
     "家人最重要。"
    ],
    [
     "remember",
     "/rɪˈmɛmbɚ/",
     "動詞",
     "記得",
     "We remember people we love.",
     "我們記得所愛的人。"
    ],
    [
     "music",
     "/ˈmjuzɪk/",
     "名詞",
     "音樂",
     "Music makes him happy.",
     "音樂讓他快樂。"
    ],
    [
     "night",
     "/naɪt/",
     "名詞",
     "夜晚",
     "The journey starts at night.",
     "旅程從夜晚開始。"
    ]
   ],
   "quiz": {
    "q": "Why does Miguel travel to the land of the dead?",
    "options": [
     "To find a guitar and his family story",
     "To go to school",
     "To play soccer",
     "To buy shoes"
    ],
    "answer": 0,
    "explain": "米高想知道曾曾祖父是誰並拿到吉他，因此誤闖亡靈世界，答案是他想找出家族與音樂的秘密。"
   },
   "platform": "disney"
  },
  {
   "title": "Luca",
   "zhTitle": "路卡的夏天",
   "year": "2021",
   "theme": "友誼與勇氣",
   "channel": "Pixar",
   "trailer": "mYfJxlgR2jw",
   "zhIntro": "住在海底的海怪男孩路卡，上岸就會變成人形。他和新朋友阿貝托一起追求單車夢，經歷了一個難忘的夏天！",
   "vocab": [
    [
     "summer",
     "/ˈsʌmɚ/",
     "名詞",
     "夏天",
     "The movie happens in summer.",
     "電影發生在夏天。"
    ],
    [
     "friend",
     "/frɛnd/",
     "名詞",
     "朋友",
     "Luca finds a new friend.",
     "路卡交了新朋友。"
    ],
    [
     "swim",
     "/swɪm/",
     "動詞",
     "游泳",
     "Sea monsters can swim well.",
     "海怪游泳很厲害。"
    ],
    [
     "bicycle",
     "/ˈbaɪsɪkḷ/",
     "名詞",
     "腳踏車",
     "They want one bicycle.",
     "他們想要一輛腳踏車。"
    ],
    [
     "secret",
     "/ˈsikrɪt/",
     "名詞",
     "秘密",
     "Keeping a secret is hard.",
     "守住秘密不好當。"
    ],
    [
     "town",
     "/taʊn/",
     "名詞",
     "小鎮",
     "They walk into a little town.",
     "他們走進小鎮。"
    ]
   ],
   "quiz": {
    "q": "What happens to Luca on land?",
    "options": [
     "He feels cold",
     "He becomes a boy",
     "He forgets to talk",
     "He swims faster"
    ],
    "answer": 1,
    "explain": "路卡是海怪，上岸後會變成人形男孩，所以他在陸地看起來是普通孩子。"
   },
   "platform": "disney"
  },
  {
   "title": "Sing",
   "zhTitle": "歡樂好聲音",
   "year": "2016",
   "theme": "唱出自我",
   "channel": "Illumination",
   "trailer": "9zXiaDhAEwY",
   "zhIntro": "一場歌唱比賽，讓一群超緊張的動物鼓起勇氣上台：害羞的大象、喪志的豬爸爸、愛搶戲的老鼠……每個人都找到自己的歌聲！",
   "vocab": [
    [
     "sing",
     "/sɪŋ/",
     "動詞",
     "唱歌",
     "Buster loves to see people sing.",
     "劇場老闆最愛看人唱歌。"
    ],
    [
     "stage",
     "/stedʒ/",
     "名詞",
     "舞台",
     "Animals sing on the stage.",
     "動物們在舞台上唱歌。"
    ],
    [
     "voice",
     "/vɔɪs/",
     "名詞",
     "聲音",
     "Her voice is amazing.",
     "她的歌聲超美。"
    ],
    [
     "crowd",
     "/kraʊd/",
     "名詞",
     "觀眾",
     "The crowd cheers loudly.",
     "觀眾大聲歡呼。"
    ],
    [
     "shy",
     "/ʃaɪ/",
     "形容詞",
     "害羞的",
     "Meena is very shy.",
     "米娜非常害羞。"
    ],
    [
     "prize",
     "/praɪz/",
     "名詞",
     "大獎",
     "The winner gets a prize.",
     "贏家有大獎。"
    ]
   ],
   "quiz": {
    "q": "Why do the animals join the singing contest?",
    "options": [
     "To become detectives",
     "To show their talents",
     "To clean the theater",
     "To run a race"
    ],
    "answer": 1,
    "explain": "大家報名比賽是想秀出歌喉與才華，所以答案是展現自己的好聲音。"
   },
   "platform": "netflix"
  },
  {
   "title": "The Secret Life of Pets",
   "zhTitle": "寵物當家",
   "year": "2016",
   "theme": "寵物的一天",
   "channel": "Illumination",
   "trailer": "i-80SGWfEjM",
   "zhIntro": "主人出門上班後，家裡的寵物偷偷開派對、聊天、體驗大冒險。當狗狗麥斯和好兄弟被大紐約的流浪狗追捕，一場拯救行動展開！",
   "vocab": [
    [
     "pet",
     "/pɛt/",
     "名詞",
     "寵物",
     "Max is a happy pet.",
     "麥斯是一隻快樂的寵物。"
    ],
    [
     "dog",
     "/dɔɡ/",
     "名詞",
     "狗",
     "The dogs run in the park.",
     "狗狗在公園奔跑。"
    ],
    [
     "walk",
     "/wɔk/",
     "動詞",
     "散步",
     "They go for a walk.",
     "牠們去散步。"
    ],
    [
     "wait",
     "/wet/",
     "動詞",
     "等待",
     "Pets wait for owners.",
     "寵物等主人回家。"
    ],
    [
     "team",
     "/tim/",
     "名詞",
     "隊伍",
     "The pets make a team.",
     "寵物組成一支隊伍。"
    ],
    [
     "funny",
     "/ˈfʌni/",
     "形容詞",
     "搞笑的",
     "The movie is really funny.",
     "這部片超搞笑。"
    ]
   ],
   "quiz": {
    "q": "What do the pets do when owners leave home?",
    "options": [
     "They sleep all day",
     "They go out and have fun",
     "They read books",
     "They cook dinner"
    ],
    "answer": 1,
    "explain": "電影設定是：主人上班後，寵物會偷偷外出與聚會體驗自己的小世界，答案是外出開玩。"
   },
   "platform": "netflix"
  }
 ],
 "inter": [
  {
   "title": "Harry Potter and the Sorcerer's Stone",
   "zhTitle": "哈利波特：神秘的魔法石",
   "year": "2001",
   "theme": "魔法與友誼",
   "channel": "HBO Max",
   "trailer": "5wUzpKCAD6k",
   "zhIntro": "住樓梯下儲藏室的哈利，11 歲生日當天收到霍格華茲魔法學校的入學信，從此走進魔法世界，並和榮恩、妙麗結下深刻友誼。",
   "vocab": [
    [
     "wizard",
     "/ˈwɪzɚd/",
     "名詞",
     "巫師",
     "Harry is a young wizard.",
     "哈利是年輕的巫師。"
    ],
    [
     "letter",
     "/ˈlɛtɚ/",
     "名詞",
     "信件",
     "A magic letter arrives at his home.",
     "魔法信寄到家裡。"
    ],
    [
     "school",
     "/skul/",
     "名詞",
     "學校",
     "Hogwarts is a special school.",
     "霍格華茲是很特別的學校。"
    ],
    [
     "broomstick",
     "/ˈbrumˌstɪk/",
     "名詞",
     "飛天掃帚",
     "He rides a broomstick in games.",
     "他在賽程中騎飛天掃帚。"
    ],
    [
     "spell",
     "/spɛl/",
     "名詞",
     "咒語",
     "Students learn new spells.",
     "學生們學新咒語。"
    ],
    [
     "secret",
     "/ˈsikrɪt/",
     "名詞",
     "秘密",
     "The stone is a big secret.",
     "魔法石是個大秘密。"
    ]
   ],
   "quiz": {
    "q": "Why is Harry's life different on his 11th birthday?",
    "options": [
     "He moves to a new city",
     "He is invited to a magic school",
     "His uncle gets a new job",
     "He wins a prize"
    ],
    "answer": 1,
    "explain": "隨著魔法石事件的線索：「霍格華茲的邀請函」收到後，哈利才踏入魔法世界，所以答案是獲邀入魔法學校。"
   },
   "platform": "jw"
  },
  {
   "title": "Wonder",
   "zhTitle": "奇蹟男孩",
   "year": "2017",
   "theme": "善良與勇氣",
   "channel": "Lionsgate Movies",
   "trailer": "ZDPEKXx_lAI",
   "zhIntro": "患有面部差異的小男孩奧吉，第一次踏進一般學校。班上同學從異樣眼光，慢慢學會選擇善良與友誼。",
   "vocab": [
    [
     "kind",
     "/kaɪnd/",
     "形容詞",
     "善良的",
     "The movie says: choose kind.",
     "電影說：選擇善良。"
    ],
    [
     "classmate",
     "/ˈklæsˌmet/",
     "名詞",
     "同學",
     "Auggie meets new classmates.",
     "奧吉遇到新同學。"
    ],
    [
     "difficult",
     "/ˈdɪfəkəlt/",
     "形容詞",
     "困難的",
     "His first school day is difficult.",
     "他上學第一天很難熬。"
    ],
    [
     "support",
     "/səˈpɔrt/",
     "動詞",
     "支持",
     "His family supports him.",
     "家人支持他。"
    ],
    [
     "friendship",
     "/ˈfrɛndʃɪp/",
     "名詞",
     "友誼",
     "Real friendship grows slowly.",
     "真正的友誼慢慢長大。"
    ],
    [
     "smile",
     "/smaɪl/",
     "動詞",
     "微笑",
     "A smile can change a day.",
     "一句微笑能改變一天。"
    ]
   ],
   "quiz": {
    "q": "What does the movie mainly teach?",
    "options": [
     "How to win a contest",
     "To be kind to others",
     "How to cook dinner",
     "How to move house"
    ],
    "answer": 1,
    "explain": "《奇蹟男孩》主旨就是「Choose Kind 選擇善良」，所以核心訊息是善待他人。"
   },
   "platform": "jw"
  },
  {
   "title": "Roald Dahl's Matilda the Musical",
   "zhTitle": "瑪蒂達（音樂劇電影）",
   "year": "2022",
   "theme": "聰明與勇氣",
   "channel": "Netflix",
   "trailer": "mEEMbNS6fzY",
   "zhIntro": "熱愛看書的小女孩瑪蒂達，有超能力，還有超煩人的校長。她用聰明和勇氣為自己與同學找回公平。",
   "vocab": [
    [
     "library",
     "/ˈlaɪbrɛri/",
     "名詞",
     "圖書館",
     "Matilda loves the library.",
     "瑪蒂達超愛圖書館。"
    ],
    [
     "read",
     "/rid/",
     "動詞",
     "閱讀",
     "She reads books every day.",
     "她每天看好多書。"
    ],
    [
     "power",
     "/ˈpaʊɚ/",
     "名詞",
     "力量",
     "Her power moves objects.",
     "她的力量能推動物品。"
    ],
    [
     "teacher",
     "/ˈtitʃɚ/",
     "名詞",
     "老師",
     "Miss Honey is a kind teacher.",
     "蜜老師是個善良的老師。"
    ],
    [
     "unfair",
     "/ʌnˈfɛr/",
     "形容詞",
     "不公平的",
     "The school rule is unfair.",
     "學校太不公平。"
    ],
    [
     "corner",
     "/ˈkɔrnɚ/",
     "名詞",
     "角落",
     "She reads in a corner.",
     "她蜷在角落看書。"
    ]
   ],
   "quiz": {
    "q": "What does Matilda enjoy doing most?",
    "options": [
     "Playing sports",
     "Reading books",
     "Watching TV",
     "Fighting"
    ],
    "answer": 1,
    "explain": "瑪蒂達最大的樂趣是看書，圖書館幾乎是她的第二個家，答案是閱讀。"
   },
   "platform": "netflix"
  },
  {
   "title": "The Princess Bride",
   "zhTitle": "公主新娘",
   "year": "1987",
   "theme": "經典童話與勇氣",
   "channel": "LionsgateFilmsUK",
   "trailer": "P9FRDyTerZA",
   "zhIntro": "爺爺床邊故事的經典：劍客、公主、強盜、巨人與海盜船長，一段又驚險又爆笑的童話冒險。",
   "vocab": [
    [
     "princess",
     "/ˈprɪnsɛs/",
     "名詞",
     "公主",
     "The princess waits for love.",
     "公主等待真愛。"
    ],
    [
     "sword",
     "/sɔrd/",
     "名詞",
     "劍",
     "The heroes fight with swords.",
     "英雄用劍對決。"
    ],
    [
     "island",
     "/ˈaɪlənd/",
     "名詞",
     "小島",
     "Sailing starts on a quiet farm; but adventure reaches an island too.",
     "冒險一路航行到小島。"
    ],
    [
     "poison",
     "/ˈpɔɪzən/",
     "名詞",
     "毒藥",
     "The bad man uses poison.",
     "壞人下毒。"
    ],
    [
     "clever",
     "/ˈklɛvɚ/",
     "形容詞",
     "機智的",
     "Westley is very clever.",
     "威斯特利很機智。"
    ],
    [
     "escape",
     "/ɪˈskep/",
     "動詞",
     "逃脫",
     "They escape from danger.",
     "他們逃離危險。"
    ]
   ],
   "quiz": {
    "q": "What kind of movie is The Princess Bride?",
    "options": [
     "A documentary",
     "A fairytale adventure",
     "A news report",
     "A science lesson"
    ],
    "answer": 1,
    "explain": "它是童話風的冒險電影：公主、劍客、巨人和神話元素一次到位，答案是童話冒險片。"
   },
   "platform": "disney"
  },
  {
   "title": "Home Alone",
   "zhTitle": "小鬼當家",
   "year": "1990",
   "theme": "機智與家庭",
   "channel": "Park Circus",
   "trailer": "dzdpqRGA1qc",
   "zhIntro": "全家出國過聖誕節，卻把八歲的凱文落在家裡。兩個笨賊闖進來，凱文布下天羅地網守住家園！",
   "vocab": [
    [
     "alone",
     "/əˈlon/",
     "形容詞",
     "獨自的",
     "Kevin is home alone.",
     "凱文被獨留在家。"
    ],
    [
     "Christmas",
     "/ˈkrɪsməs/",
     "名詞",
     "聖誕節",
     "The story happens at Christmas.",
     "故事發生在聖誕節。"
    ],
    [
     "trap",
     "/træp/",
     "名詞",
     "陷阱",
     "He sets many clever traps.",
     "他設了很多聰明陷阱。"
    ],
    [
     "thief",
     "/θif/",
     "名詞",
     "小偷",
     "Two thieves enter the house.",
     "兩個小偷闖進房子。"
    ],
    [
     "neighbor",
     "/ˈnebɚ/",
     "名詞",
     "鄰居",
     "An old neighbor helps him.",
     "一位老鄰居幫了他。"
    ],
    [
     "plan",
     "/plæn/",
     "名詞",
     "計畫",
     "Kevin makes a smart plan.",
     "凱文想出聰明計畫。"
    ]
   ],
   "quiz": {
    "q": "Why is Kevin left at home?",
    "options": [
     "He hides from his parents",
     "The family forgets him",
     "He misses the school bus",
     "He is at a friend's house"
    ],
    "answer": 1,
    "explain": "一家人出國過節時太匆忙，把睡在閣樓的凱文忘了，所以答案是被家人漏掉。"
   },
   "platform": "disney"
  },
  {
   "title": "Jumanji",
   "zhTitle": "野蠻遊戲",
   "year": "1995",
   "theme": "冒險與責任",
   "channel": "Sony Pictures Entertainment",
   "trailer": "SLiWA0DIMQw",
   "zhIntro": "一副神祕桌上遊戲，每擲一次骰子就放出叢林裡的猛獸，直到有人完成遊戲，一切才會回到正常。多年後兩位孩子把遊戲挖出來……",
   "vocab": [
    [
     "board game",
     "/bɔrd ɡem/",
     "名詞",
     "桌上遊戲",
     "Jumanji is a board game.",
     "野蠻遊戲是一種桌上遊戲。"
    ],
    [
     "jungle",
     "/ˈdʒʌŋɡḷ/",
     "名詞",
     "叢林",
     "The game brings a jungle into the town.",
     "遊戲把叢林帶進小鎮。"
    ],
    [
     "roll",
     "/rol/",
     "動詞",
     "擲（骰）",
     "They roll the dice twice.",
     "他們擲了兩次骰子。"
    ],
    [
     "finish",
     "/ˈfɪnɪʃ/",
     "動詞",
     "完成",
     "Finish the game to end the chaos.",
     "完成遊戲才能結束混亂。"
    ],
    [
     "drum",
     "/drʌm/",
     "名詞",
     "鼓",
     "The drums beat from the floor.",
     "鼓聲從地板傳來。"
    ],
    [
     "ride",
     "/raɪd/",
     "動詞",
     "騎乘",
     "A rhino runs through the museum.",
     "犀牛衝過博物館。"
    ]
   ],
   "quiz": {
    "q": "What must players do to end the chaos?",
    "options": [
     "Throw the game away",
     "Finish the whole game",
     "Close the door",
     "Call the police"
    ],
    "answer": 1,
    "explain": "電影設定是誰把遊戲玩到最後一格，現實才會恢復正常，答案是把遊戲完成。"
   },
   "platform": "jw"
  },
  {
   "title": "How to Train Your Dragon",
   "zhTitle": "馴龍高手",
   "year": "2010",
   "theme": "偏見與友誼",
   "channel": "Universal Pictures",
   "trailer": "22w7z_lT6YM",
   "zhIntro": "維京村落世代與龍為敵，但少年小嗝嗝抓到受傷的龍卻換了想法。他無牙仔相處，讓全村慢慢改變。",
   "vocab": [
    [
     "dragon",
     "/ˈdræɡən/",
     "名詞",
     "龍",
     "Toothless is a young dragon.",
     "無牙仔是條小龍。"
    ],
    [
     "village",
     "/ˈvɪlɪdʒ/",
     "名詞",
     "村落",
     "The village trains fighters.",
     "村落訓練戰士。"
    ],
    [
     "trust",
     "/trʌst/",
     "動詞",
     "信任",
     "Hiccup learns to trust.",
     "小嗝嗝學會信任。"
    ],
    [
     "fly",
     "/flaɪ/",
     "動詞",
     "飛",
     "They fly together at sunset.",
     "他們在夕陽中一起飛。"
    ],
    [
     "hurt",
     "/hɝt/",
     "形容詞",
     "受傷的",
     "The dragon is hurt.",
     "那條龍受傷了。"
    ],
    [
     "change",
     "/tʃendʒ/",
     "動詞",
     "改變",
     "People start to change minds.",
     "大家慢慢改變想法。"
    ]
   ],
   "quiz": {
    "q": "What does Hiccup learn about dragons?",
    "options": [
     "They only fight",
     "They can be gentle friends",
     "They cannot fly",
     "They eat only rocks"
    ],
    "answer": 1,
    "explain": "他發現龍有其溫柔的一面，可以成為朋友，因此全村的觀念都被改變。"
   },
   "platform": "jw"
  },
  {
   "title": "Diary of a Wimpy Kid",
   "zhTitle": "遜咖日記",
   "year": "2021",
   "theme": "校園成長",
   "channel": "Wimpy Kid",
   "trailer": "a_DhEoPJHes",
   "zhIntro": "國中生葛瑞用日記記錄校園生活：減肉、報告、兄弟紛爭與友情考試，笑看大人的校園規則。",
   "vocab": [
    [
     "diary",
     "/ˈdaɪəri/",
     "名詞",
     "日記",
     "Greg writes in his diary.",
     "葛瑞在日記裡記錄。"
    ],
    [
     "middle school",
     "/ˈmɪdḷ skul/",
     "名詞",
     "國中",
     "New middle school is scary.",
     "新國中好可怕。"
    ],
    [
     "popular",
     "/ˈpɑpjəlɚ/",
     "形容詞",
     "受歡迎的",
     "He wants to be popular.",
     "他想變得受歡迎。"
    ],
    [
     "embarrass",
     "/ɪmˈbɛrəs/",
     "動詞",
     "使尷尬",
     "His dad embarrasses him.",
     "他爸爸令他丟臉。"
    ],
    [
     "honest",
     "/ˈɑnɪst/",
     "形容詞",
     "誠實的",
     "Greg learns to be honest.",
     "葛瑞學會誠實。"
    ],
    [
     "brother",
     "/ˈbrʌðɚ/",
     "名詞",
     "兄弟",
     "His brother plays jokes.",
     "他哥哥愛開玩笑。"
    ]
   ],
   "quiz": {
    "q": "Why does Greg keep a diary?",
    "options": [
     "For a history teacher",
     "To record his school life",
     "To learn English",
     "To find a lost pet"
    ],
    "answer": 1,
    "explain": "整部電影由葛瑞的日記視角展開，目的是記錄校園生活的點滴，答案是記錄校園生活。"
   },
   "platform": "disney"
  },
  {
   "title": "School of Rock",
   "zhTitle": "搖滾教室",
   "year": "2003",
   "theme": "自信與熱情",
   "channel": "Park Circus",
   "trailer": "KdzWQT0wLCY",
   "zhIntro": "失業搖滾客杜威冒名代課，把一班小學生變成真正的搖滾樂團，去參加大賽！一群孩子找到屬於自己的勇氣。",
   "vocab": [
    [
     "band",
     "/bænd/",
     "名詞",
     "樂團",
     "The class forms a band.",
     "全班組成一個樂團。"
    ],
    [
     "music",
     "/ˈmjuzɪk/",
     "名詞",
     "音樂",
     "Rock music fills the room.",
     "教室裡都是搖滾樂。"
    ],
    [
     "guitar",
     "/ɡɪˈtɑr/",
     "名詞",
     "吉他",
     "Someone plays loud guitar.",
     "有人大聲彈吉他。"
    ],
    [
     "confidence",
     "/ˈkɑnfɪdəns/",
     "名詞",
     "自信",
     "Music builds confidence.",
     "音樂建立了自信。"
    ],
    [
     "perform",
     "/pɚˈfɔrm/",
     "動詞",
     "表演",
     "They perform on a big stage.",
     "他們上大舞台表演。"
    ],
    [
     "hard work",
     "/hɑrd wɝk/",
     "名詞　",
     "努力",
     "Hard work wins the day.",
     "努力決定勝負。"
    ]
   ],
   "quiz": {
    "q": "What does the class do in the end?",
    "options": [
     "Go to a museum",
     "Perform in a big band contest",
     "Move to a new city",
     "Stop studying"
    ],
    "answer": 1,
    "explain": "孩子們最後站上搖滾大賽舞台，所以答案是去參加大賽演出。"
   },
   "platform": "netflix"
  },
  {
   "title": "Mary Poppins Returns",
   "zhTitle": "歡樂滿人間 2",
   "year": "2018",
   "theme": "想像力與希望",
   "channel": "Disney UK",
   "trailer": "gZgUW88D15w",
   "zhIntro": "神奇的保姆瑪莉包萍再次乘風而來，用音樂、魔法與想像力，幫麥可一家度過失去家園的難關。",
   "vocab": [
    [
     "imagination",
     "/ɪˌmædʒəˈneʃən/",
     "名詞",
     "想像力",
     "Imagination opens doors.",
     "想像力能開門。"
    ],
    [
     "hope",
     "/hop/",
     "名詞",
     "希望",
     "The song says nothing will break hope.",
     "歌詞說希望不會被打破。"
    ],
    [
     "family",
     "/ˈfæməli/",
     "名詞",
     "家人",
     "The family faces money trouble.",
     "這家人遇到金錢難關。"
    ],
    [
     "cloud",
     "/klaʊd/",
     "名詞",
     "雲",
     "She arrives with the clouds.",
     "她乘著雲而來。"
    ],
    [
     "laugh",
     "/læf/",
     "名詞．動詞",
     "笑",
     "A funny moment makes them laugh.",
     "搞笑的情節讓大家大笑。"
    ],
    [
     "borrow",
     "/ˈbɑro/",
     "動詞",
     "借",
     "They must pay, not borrow more.",
     "他們得還債，不能再借。"
    ]
   ],
   "quiz": {
    "q": "Why does Mary Poppins return?",
    "options": [
     "To catch a thief",
     "To help the family in hard times",
     "To sell a house",
     "To visit a museum"
    ],
    "answer": 1,
    "explain": "家人在失去房子邊緣時，瑪莉包萍回來幫大家找回勇氣與希望，答案是幫忙度過難關。"
   },
   "platform": "disney"
  },
  {
   "title": "A Dog's Purpose",
   "zhTitle": "為了與你相遇",
   "year": "2017",
   "theme": "陪伴與使命",
   "channel": "Universal Pictures",
   "trailer": "1jLOOCADTGs",
   "zhIntro": "一隻小狗輪迴轉世了好幾次，每次都努力找到自己存在的意義，最後回到最初的主人伊森身邊。",
   "vocab": [
    [
     "dog",
     "/dɔɡ/",
     "名詞",
     "狗",
     "The dog remembers his owner.",
     "那隻狗記得牠的主人。"
    ],
    [
     "purpose",
     "/ˈpɝpəs/",
     "名詞",
     "意義；目的",
     "The dog asks about life's purpose.",
     "狗一直在想生命的意義。"
    ],
    [
     "owner",
     "/ˈonɚ/",
     "名詞",
     "主人",
     "Bailey finds his first owner.",
     "貝利找到第一個主人。"
    ],
    [
     "farm",
     "/fɑrm/",
     "名詞",
     "農場",
     "Ethan grows up on a farm.",
     "伊森在農場長大。"
    ],
    [
     "miss",
     "/mɪs/",
     "動詞",
     "想念",
     "The dog misses Ethan.",
     "狗很想念伊森。"
    ],
    [
     "reunion",
     "/ˌriˈjunjən/",
     "名詞",
     "重逢",
     "The ending is a warm reunion.",
     "結局是溫暖的重逢。"
    ]
   ],
   "quiz": {
    "q": "What does the dog keep looking for?",
    "options": [
     "A new park",
     "His purpose in life",
     "A faster runner",
     "A bigger bone"
    ],
    "answer": 1,
    "explain": "劇情主軸就是小狗追尋生命意義，最後明白陪伴主人就是牠的使命，答案是生命的意義。"
   },
   "platform": "jw"
  }
 ],
 "high": [
  {
   "title": "The Pursuit of Happyness",
   "zhTitle": "當幸福來敲門",
   "year": "2006",
   "theme": "絕境中的奮鬥",
   "channel": "Sony Pictures Home Entertainment",
   "trailer": "5GYP-HSmtFY",
   "zhIntro": "克里斯・加德納是個破產推銷員，帶著兒子睡地鐵站、排收容所，卻從不放棄成為股票經紀人的夢想。這是真實故事改編的經典勵志片。",
   "vocab": [
    [
     "pursuit",
     "/pɚˈsut/",
     "名詞",
     "追求；追尋",
     "Never give up the pursuit of your dream.",
     "別放棄對夢想的追求。"
    ],
    [
     "internship",
     "/ˈɪntɚnʃɪp/",
     "名詞",
     "實習",
     "He fights for one unpaid internship.",
     "他拚命爭取一份無薪實習。"
    ],
    [
     "struggle",
     "/ˈstrʌɡḷ/",
     "動詞",
     "掙扎；奮鬥",
     "He struggles to pay the bills.",
     "他為付帳單苦苦掙扎。"
    ],
    [
     "homeless",
     "/ˈhomlɪs/",
     "形容詞",
     "無家可歸的",
     "One night they were homeless.",
     "有一晚他們無家可歸。"
    ],
    [
     "opportunity",
     "/ˌɑpɚˈtunəti/",
     "名詞",
     "機會",
     "Wait for the right opportunity.",
     "等候適當的時機。"
    ],
    [
     "determination",
     "/dɪˌtɝməˈneʃən/",
     "名詞",
     "毅力；決心",
     "His determination is amazing.",
     "他的毅力驚人。"
    ]
   ],
   "quiz": {
    "q": "What job does Chris dream of getting?",
    "options": [
     "A taxi driver",
     "A stockbroker",
     "A chef",
     "A lawyer"
    ],
    "answer": 1,
    "explain": "故事的重心是克里斯爭取證券公司的實習、最終成為股票經紀人（stockbroker）。"
   },
   "platform": "netflix"
  },
  {
   "title": "Hidden Figures",
   "zhTitle": "關鍵少數",
   "year": "2016",
   "theme": "打破偏見的女性",
   "channel": "20th Century Studios",
   "trailer": "5wfrDhgUMGI",
   "zhIntro": "三位非裔女性數學家在 NASA 被低估，卻用實力把太空人送上太空。她們必須同時對抗種族與性別的藩籬。",
   "vocab": [
    [
     "mathematician",
     "/ˌmæθəməˈtɪʃən/",
     "名詞",
     "數學家",
     "The three women are brilliant mathematicians.",
     "三位女性是傑出的數學家。"
    ],
    [
     "segregate",
     "/ˈsɛɡrɪɡet/",
     "動詞",
     "隔離",
     "Facilities were segregated by race.",
     "設施曾依種族隔離。"
    ],
    [
     "engineer",
     "/ˌɛndʒəˈnɪr/",
     "名詞",
     "工程師",
     "Mary fights to become an engineer.",
     "瑪麗力爭成為工程師。"
    ],
    [
     "launch",
     "/lɔntʃ/",
     "動詞",
     "發射",
     "NASA must launch the rocket safely.",
     "NASA 必須安全發射火箭。"
    ],
    [
     "discrimination",
     "/dɪˌskrɪməˈneʃən/",
     "名詞",
     "歧視",
     "They face discrimination every day.",
     "她們每天面對歧視。"
    ],
    [
     "breakthrough",
     "/ˈbrɛkˌθru/",
     "名詞",
     "突破",
     "Every calculation leads to a breakthrough.",
     "每個計算都通往突破。"
    ]
   ],
   "quiz": {
    "q": "Where do the three women work in the movie?",
    "options": [
     "At MIT",
     "At NASA",
     "At a bank",
     "At a newspaper"
    ],
    "answer": 1,
    "explain": "故事發生在 NASA，她們的計算直接支援美國太空任務。"
   },
   "platform": "disney"
  },
  {
   "title": "Apollo 13",
   "zhTitle": "阿波羅13號",
   "year": "1995",
   "theme": "危機中的團隊合作",
   "channel": "Universal Pictures Home Entertainment",
   "trailer": "e3ZtOS4MCkk",
   "zhIntro": "登月任務途中太空船爆炸，三名太空人在氧氣不足的艙內求生，地面團隊則用智慧與冷靜想出救人的辦法。",
   "vocab": [
    [
     "astronaut",
     "/ˈæstrəˌnɔt/",
     "名詞",
     "太空人",
     "Three astronauts board the spacecraft.",
     "三位太空人登上太空船。"
    ],
    [
     "oxygen",
     "/ˈɑksədʒən/",
     "名詞",
     "氧氣",
     "The oxygen is running out.",
     "氧氣快用完了。"
    ],
    [
     "mission",
     "/ˈmɪʃən/",
     "名詞",
     "任務",
     "The mission changes after the explosion.",
     "爆炸後任務全變了。"
    ],
    [
     "failure",
     "/ˈfeljɚ/",
     "名詞",
     "失敗",
     "Failure is not an option.",
     "失敗不是選項。"
    ],
    [
     "solve",
     "/sɑlv/",
     "動詞",
     "解決",
     "Engineers solve one problem at a time.",
     "工程師一次解決一個問題。"
    ],
    [
     "survive",
     "/sɚˈvaɪv/",
     "動詞",
     "生存；倖存",
     "The crew struggles to survive.",
     "組員努力求生。"
    ]
   ],
   "quiz": {
    "q": "What big problem happens on the mission?",
    "options": [
     "A storm",
     "An explosion on the spacecraft",
     "A fire on Earth",
     "A lost radio tower"
    ],
    "answer": 1,
    "explain": "太空艙氧氣槽爆炸，任務從登月變成如何讓三名太空人活著回地球。"
   },
   "platform": "jw"
  },
  {
   "title": "Ford v Ferrari",
   "zhTitle": "賽道狂人",
   "year": "2019",
   "theme": "熱血與專業極致",
   "channel": "20th Century Studios",
   "trailer": "I3h9Z89U9ZA",
   "zhIntro": "汽車大王福特要打敗法拉利，請來設計師與賽車手打造跑車。真實故事改編，全片都是引擎轟隆聲與不服輸的精神。",
   "vocab": [
    [
     "racing",
     "/ˈresɪŋ/",
     "名詞",
     "賽車",
     "Racing is about speed and timing.",
     "賽車關乎速度與時機。"
    ],
    [
     "engine",
     "/ˈɛndʒɪn/",
     "名詞",
     "引擎",
     "They redesign the engine.",
     "他們重新設計引擎。"
    ],
    [
     "contract",
     "/ˈkɑntrækt/",
     "名詞",
     "合約",
     "The driver reads every contract.",
     "車手細讀每份合約。"
    ],
    [
     "pressure",
     "/ˈprɛʃɚ/",
     "名詞",
     "壓力",
     "The pressure never stops.",
     "壓力從未停止。"
    ],
    [
     "design",
     "/dɪˈzaɪn/",
     "動詞",
     "設計",
     "He designs a car that can win.",
     "他設計出一輛能贏的車。"
    ],
    [
     "perfection",
     "/pɚˈfɛkʃən/",
     "名詞",
     "完美的極致",
     "The team chases perfection.",
     "團隊追求極致完美。"
    ]
   ],
   "quiz": {
    "q": "Who does Ford want to beat at Le Mans?",
    "options": [
     "Chevrolet",
     "Ferrari",
     "Mercedes",
     "Toyota"
    ],
    "answer": 1,
    "explain": "故事主線就是福特車隊挑戰連年奪冠的法拉利。"
   },
   "platform": "disney"
  },
  {
   "title": "Slumdog Millionaire",
   "zhTitle": "貧民百萬富翁",
   "year": "2008",
   "theme": "命運與真愛",
   "channel": "Searchlight Pictures",
   "trailer": "AIzbwV7on6Q",
   "zhIntro": "孟買貧民窟青年參加益智問答節目答到最後一題，卻被懷疑作弊。他答題的每個答案，其實都來自坎坷的人生經歷。",
   "vocab": [
    [
     "millionaire",
     "/ˌmɪljəˈnɛr/",
     "名詞",
     "百萬富翁",
     "Can a slum kid become a millionaire?",
     "貧民窟的孩子能變百萬富翁嗎。"
    ],
    [
     "contestant",
     "/kənˈtɛstənt/",
     "名詞",
     "參賽者",
     "The contestant answers every question.",
     "參賽者答對每一題。"
    ],
    [
     "cheat",
     "/tʃit/",
     "動詞",
     "作弊",
     "The police think he cheats.",
     "警察以為他作弊。"
    ],
    [
     "childhood",
     "/ˈtʃaɪldˌhʊd/",
     "名詞",
     "童年",
     "His childhood was full of hardship.",
     "他的童年充滿苦難。"
    ],
    [
     "fate",
     "/fet/",
     "名詞",
     "命運",
     "Is it fate, or luck?",
     "是命運，還是運氣。"
    ],
    [
     "destiny",
     "/ˈdɛstəni/",
     "名詞",
     "天命",
     "The film is written on destiny.",
     "電影主題正是天命。"
    ]
   ],
   "quiz": {
    "q": "Why do the police question Jamal?",
    "options": [
     "He stole money",
     "They believe he cheated",
     "He broke the buzzer",
     "He left the show"
    ],
    "answer": 1,
    "explain": "一個貧民窟青年答對那麼多題，節目與警方都懷疑他作弊，於是開庭訊問。"
   },
   "platform": "disney"
  },
  {
   "title": "The Greatest Showman",
   "zhTitle": "大娛樂家",
   "year": "2017",
   "theme": "夢想舞台與家庭",
   "channel": "20th Century Studios UK",
   "trailer": "EodWwczRIe4",
   "zhIntro": "馬戲團創辦人巴納姆從一無所有到打造「世界上最棒的表演」，中間有成功、迷失與家人，配上超好聽的《This Is Me》。",
   "vocab": [
    [
     "showman",
     "/ˈʃomən/",
     "名詞",
     "娛樂家",
     "Barnum is a born showman.",
     "巴納姆是天生娛樂家。"
    ],
    [
     "circus",
     "/ˈsɝkəs/",
     "名詞",
     "馬戲團",
     "His circus welcomes everyone.",
     "他的馬戲團歡迎所有人。"
    ],
    [
     "ambition",
     "/æmˈbɪʃən/",
     "名詞",
     "野心",
     "Ambition pushes him too far.",
     "野心推他走得太遠。"
    ],
    [
     "unique",
     "/juˈnik/",
     "形容詞",
     "獨一無二的",
     "The performers are all unique.",
     "表演者都與眾不同。"
    ],
    [
     "accept",
     "/əkˈsɛpt/",
     "動詞",
     "接納",
     "Learn to accept yourself.",
     "學會接納自己。"
    ],
    [
     "spotlight",
     "/ˈspɑtˌlaɪt/",
     "名詞",
     "聚光燈",
     "He loves the spotlight.",
     "他熱愛聚光燈。"
    ]
   ],
   "quiz": {
    "q": "What does the song 'This Is Me' celebrate?",
    "options": [
     "Being rich",
     "Being proud of who you are",
     "Traveling the world",
     "Winning a prize"
    ],
    "answer": 1,
    "explain": "《This Is Me》唱的是被排擠的人不再躲藏、驕傲地做自己。"
   },
   "platform": "disney"
  },
  {
   "title": "Forrest Gump",
   "zhTitle": "阿甘正傳",
   "year": "1994",
   "theme": "純真與堅持",
   "channel": "Paramount Movies",
   "trailer": "bLvqoHBptjg",
   "zhIntro": "智商不高但心地單純的阿甘，跑出了傳奇的一生：大學美式足球、戰場榮譽、乒乓外交、蝦船事業，他始終記得珍妮的話。",
   "vocab": [
    [
     "naive",
     "/naɪˈiv/",
     "形容詞",
     "天真的",
     "People think Forrest is naive.",
     "大家以為阿甘天真。"
    ],
    [
     "marathon",
     "/ˈmærəˌθɑn/",
     "名詞",
     "馬拉松",
     "He runs a long, long marathon.",
     "他跑了超長的馬拉松。"
    ],
    [
     "honor",
     "/ˈɑnɚ/",
     "名詞",
     "榮譽",
     "He receives a military honor.",
     "他獲頒軍事榮譽。"
    ],
    [
     "shrimp",
     "/ʃrɪmp/",
     "名詞",
     "蝦子",
     "He opens a shrimp boat company.",
     "他開了捕蝦公司。"
    ],
    [
     "loyal",
     "/ˈlɔɪəḷ/",
     "形容詞",
     "忠誠的",
     "He stays loyal to his friends.",
     "他對朋友始終忠誠。"
    ],
    [
     "destiny",
     "/ˈdɛstəni/",
     "名詞",
     "命運",
     "Is it destiny, or just floating?",
     "是命定，還是隨風飄零。"
    ]
   ],
   "quiz": {
    "q": "What is Forrest especially good at?",
    "options": [
     "Running fast",
     "Cooking",
     "Painting",
     "Singing"
    ],
    "answer": 0,
    "explain": "那雙矯正器拿掉後，阿甘最厲害的就是跑——跑進球場也跑遍全國。"
   },
   "platform": "jw"
  },
  {
   "title": "The Martian",
   "zhTitle": "絕地救援",
   "year": "2015",
   "theme": "科學求生",
   "channel": "20th Century Studios",
   "trailer": "ej3ioOneTy8",
   "zhIntro": "太空人被誤認失蹤而獨留在火星，他靠馬鈴薯、化學與幽默感，一個一個解決生存難題，等地球來救他。",
   "vocab": [
    [
     "abandoned",
     "/əˈbændənd/",
     "形容詞",
     "被留下的",
     "He is abandoned on Mars.",
     "他被遺留在火星上。"
    ],
    [
     "potato",
     "/pəˈteto/",
     "名詞",
     "馬鈴薯",
     "He grows potatoes indoors.",
     "他在室內種馬鈴薯。"
    ],
    [
     "water",
     "/ˈwɔtɚ/",
     "名詞",
     "水",
     "Making water is a science project.",
     "製水是個科學工程。"
    ],
    [
     "signal",
     "/ˈsɪɡnəḷ/",
     "名詞",
     "訊號",
     "He sends a signal to Earth.",
     "他對地球發出訊號。"
    ],
    [
     "survival",
     "/sɚˈvaɪvḷ/",
     "名詞",
     "生存",
     "Survival needs math and humor.",
     "生存需要數學和幽默感。"
    ],
    [
     "rescue",
     "/ˈrɛskju/",
     "動詞",
     "救援",
     "Everyone works on the rescue plan.",
     "大家在設計救援計畫。"
    ]
   ],
   "quiz": {
    "q": "How does Mark try to survive on Mars?",
    "options": [
     "By waiting alone",
     "By growing food and using science",
     "By walking home",
     "By building a spaceship"
    ],
    "answer": 1,
    "explain": "他用科學與種植作物活下去，把每個問題拆成一步一步的計算。"
   },
   "platform": "disney"
  },
  {
   "title": "The Intern",
   "zhTitle": "高年級實習生",
   "year": "2015",
   "theme": "職場與世代交流",
   "channel": "Warner Bros. Pictures",
   "trailer": "ZU3Xban0Y6A",
   "zhIntro": "七十歲的退休主管去新創公司當實習生，老派的西裝、手帕和白手帕，卻成了年輕女創辦人最可靠的支持。",
   "vocab": [
    [
     "intern",
     "/ˈɪntɝn/",
     "名詞",
     "實習生",
     "Ben becomes an intern again.",
     "班又變成實習生。"
    ],
    [
     "startup",
     "/ˈstɑrtʌp/",
     "名詞",
     "新創公司",
     "She runs the startup alone.",
     "她一個人撐起新創公司。"
    ],
    [
     "colleague",
     "/ˈkɑliɡ/",
     "名詞",
     "同事",
     "He supports every young colleague.",
     "他支持每位年輕同事。"
    ],
    [
     "professional",
     "/prəˈfɛʃənəḷ/",
     "形容詞",
     "專業的",
     "He is professional and calm.",
     "他專業又沉穩。"
    ],
    [
     "burnout",
     "/ˈbɝnˌaʊt/",
     "名詞",
     "身心耗竭",
     "She starts to burn out.",
     "她快累垮了。"
    ],
    [
     "retire",
     "/rɪˈtaɪr/",
     "動詞",
     "退休",
     "He retired but missed work.",
     "他退休了卻懷念工作。"
    ]
   ],
   "quiz": {
    "q": "What makes Ben a special intern?",
    "options": [
     "He is young and quiet",
     "His age and rich life experience",
     "He can code fast",
     "He owns the company"
    ],
    "answer": 1,
    "explain": "班的優勢正是人生閱歷：他的穩重與人情智慧對年輕創辦人是重要支柱。"
   },
   "platform": "netflix"
  },
  {
   "title": "The Theory of Everything",
   "zhTitle": "愛的萬物論",
   "year": "2014",
   "theme": "愛與科學的生命",
   "channel": "Universal Pictures UK",
   "trailer": "Salz7uGp72c",
   "zhIntro": "智能障礙被診斷擊倒的年輕物理學家霍金，在愛情與家庭的力量下，把短短的時間活成宇宙的奇蹟。",
   "vocab": [
    [
     "genius",
     "/ˈdʒinjəs/",
     "名詞",
     "天才",
     "Stephen is a physics genius.",
     "史蒂芬是物理天才。"
    ],
    [
     "diagnosis",
     "/ˌdaɪəɡˈnosɪs/",
     "名詞",
     "診斷",
     "The diagnosis is hard news.",
     "診斷結果是沉重消息。"
    ],
    [
     "wheelchair",
     "/ˈwilˌtʃɛr/",
     "名詞",
     "輪椅",
     "He writes with a wheelchair and a computer.",
     "他坐輪椅用電腦寫作。"
    ],
    [
     "research",
     "/rɪˈsɝtʃ/",
     "名詞",
     "研究",
     "His research is about time.",
     "他的研究關於時間。"
    ],
    [
     "determined",
     "/dɪˈtɝmɪnd/",
     "形容詞",
     "意志堅定的",
     "He stays determined and funny.",
     "他堅定又幽默。"
    ],
    [
     "universe",
     "/ˈjunəˌvɝs/",
     "名詞",
     "宇宙",
     "He studies the beginning of the universe.",
     "他研究宇宙的起源。"
    ]
   ],
   "quiz": {
    "q": "What disease does Stephen Hawking have in the film?",
    "options": [
     "A heart problem",
     "A motor neuron disease",
     "An eye injury",
     "A broken leg"
    ],
    "answer": 1,
    "explain": "他被診斷出運動神經元疾病，醫生說只剩短期壽命，但他活了許多年並完成重要研究。"
   },
   "platform": "jw"
  },
  {
   "title": "Good Will Hunting",
   "zhTitle": "心靈捕手",
   "year": "1997",
   "theme": "天賦與自我療癒",
   "channel": "Miramax",
   "trailer": "ReIJ1lbL-Q8",
   "zhIntro": " MIT 清潔工威爾是數學天才，卻因童年創傷把自己封閉起來。一位心理老師陪他打開心房、找回人生方向。",
   "vocab": [
    [
     "janitor",
     "/ˈdʒænətɚ/",
     "名詞",
     "清潔工",
     "Will works as a janitor.",
     "威爾當清潔工。"
    ],
    [
     "genius",
     "/ˈdʒinjəs/",
     "名詞",
     "天才",
     "A professor spots a genius.",
     "教授發現一位天才。"
    ],
    [
     "therapy",
     "/ˈθɛrəpi/",
     "名詞",
     "心理治療",
     "Therapy changes his life.",
     "心理治療改變了他。"
    ],
    [
     "potential",
     "/pəˈtɛnʃəḷ/",
     "名詞",
     "潛力",
     "He wastes his potential at first.",
     "一開始他浪費潛力。"
    ],
    [
     "vulnerable",
     "/ˈvʌlnɚəbḷ/",
     "形容詞",
     "脆弱的",
     "Opening up feels vulnerable.",
     "敞開心房令人不安。"
    ],
    [
     "past",
     "/pæst/",
     "名詞",
     "過去",
     "He must face his painful past.",
     "他必須面對痛苦過去。"
    ]
   ],
   "quiz": {
    "q": "What helps Will more than math?",
    "options": [
     "A big prize",
     "Facing his past through therapy",
     "A new job",
     "Moving away"
    ],
    "answer": 1,
    "explain": "威爾的天賦早已存在，真正的關鍵是在心理治療中療癒過去的傷。"
   },
   "platform": "disney"
  },
  {
   "title": "Sully",
   "zhTitle": "薩利機長：哈德遜奇蹟",
   "year": "2016",
   "theme": "專業與判斷",
   "channel": "Warner Bros. Pictures",
   "trailer": "mjKEXxO2KNE",
   "zhIntro": "飛機起飛不久鳥擊停擺引擎，機長沙林博格 208 秒決定迫降哈德遜河，全機 155 人全部生還。",
   "vocab": [
    [
     "pilot",
     "/ˈpaɪlət/",
     "名詞",
     "機長；飛行員",
     "The pilot stays calm.",
     "機長保持冷靜。"
    ],
    [
     "engine",
     "/ˈɛndʒɪn/",
     "名詞",
     "引擎",
     "Both engines stop working.",
     "兩具引擎都停止運作。"
    ],
    [
     "landing",
     "/ˈlændɪŋ/",
     "名詞",
     "降落",
     "The river landing is historic.",
     "河面降落是歷史奇蹟。"
    ],
    [
     "evacuate",
     "/ɪˈvækjuet/",
     "動詞",
     "撤離",
     "Passengers evacuate onto rescue boats.",
     "乘客撤離到救難船上。"
    ],
    [
     "judgment",
     "/ˈdʒʌdʒmənt/",
     "名詞",
     "判斷",
     "He trusts his judgment.",
     "他相信自己的判斷。"
    ],
    [
     "investigation",
     "/ɪnˌvɛstɪˈgeʃən/",
     "名詞",
     "調查",
     "The investigation reviews everything.",
     "調查單位重新檢視一切。"
    ]
   ],
   "quiz": {
    "q": "Where does Captain Sully land the plane?",
    "options": [
     "At a nearby airport",
     "On the Hudson River",
     "In a field",
     "Back at the start"
    ],
    "answer": 1,
    "explain": "評估後回了兩座機場都來不及，他選擇迫降哈德遜河，全機生還。"
   },
   "platform": "jw"
  },
  {
   "title": "The Social Network",
   "zhTitle": "社群網戰",
   "year": "2010",
   "theme": "野心與代價",
   "channel": "Sony Pictures Entertainment",
   "trailer": "lB95KLmpLR4",
   "zhIntro": "哈佛學生祖克柏在一夜間寫出臉書的雛形，成為最年輕的億萬富翁，也與摯友對簿公堂。",
   "vocab": [
    [
     "website",
     "/ˈwɛbˌsaɪt/",
     "名詞",
     "網站",
     "The website spreads to schools.",
     "網站在各校蔓延。"
    ],
    [
     "ambitious",
     "/æmˈbɪʃəs/",
     "形容詞",
     "有野心的",
     "He is brilliant and ambitious.",
     "他聰明又有野心。"
    ],
    [
     "lawsuit",
     "/ˈlɔˌsut/",
     "名詞",
     "訴訟",
     "Old friends file lawsuits.",
     "昔日好友提告。"
    ],
    [
     "betray",
     "/bɪˈtre/",
     "動詞",
     "背叛",
     "Did he betray his friend?",
     "他開始懷疑是否背叛了朋友。"
    ],
    [
     "expand",
     "/ɪkˈspænd/",
     "動詞",
     "擴張",
     "He wants to expand fast.",
     "他想快速擴張。"
    ],
    [
     "value",
     "/ˈvælju/",
     "名詞",
     "價值",
     "The company's value explodes.",
     "公司的價值暴漲。"
    ]
   ],
   "quiz": {
    "q": "What website does Mark create in the film?",
    "options": [
     "YouTube",
     "Facebook",
     "Twitter",
     "Amazon"
    ],
    "answer": 1,
    "explain": "影片改編自馬克・祖克柏創立 Facebook 的真實爭議故事。"
   },
   "platform": "netflix"
  }
 ]
};
