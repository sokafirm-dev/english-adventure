/* data_friend_bonus.js — 好友專屬加碼題庫（每日新聞英文）
   只有持有「好友通行證」（gept_friend_pass）的訪客可玩。
   掛載：index.html #bonus-section 由 window.GEPT_FRIEND_BONUS 驅動；勿手動編輯。 */
var GEPT_FRIEND_BONUS = {
 updated: "2026-12-21",
 news: [
  {
   date: "2026-12-21",
   titleEn: "Diana's black dress sells for millions of dollars",
   titleZh: "黛安娜的黑色洋裝以數百萬美元售出",
   passage: "A famous black dress once worn by Princess Diana was sold at an auction in London. More than thirty years ago, she wore it to a big dinner about luxury goods. The small dress is rare because Diana only wore it once in public. After a long bidding war between four buyers on the phone, it finally sold for over one million dollars. The museum says it will put the dress on show so that everyone can see this important piece of fashion history.",
   words: [
    { en: "auction", zh: "拍賣會", def: "a sale where people bid money for things" },
    { en: "luxury", zh: "奢華；昂貴精品", def: "something expensive and special" },
    { en: "rare", zh: "罕見的", def: "not seen or found very often" },
    { en: "bidding", zh: "出價競標", def: "offering money to buy something at an auction" }
   ],
   questions: [
    {
     q: "Why is the black dress rare?",
     options: ["Diana only wore it once in public", "It is very small", "It has no price", "It was made in 1990"],
     answer: 0,
     explain: "文中說 The small dress is rare because Diana only wore it once in public（罕見是因為黛安娜只公開穿過一次）；跟尺寸、價格或年份無關。"
    },
    {
     q: "What will the museum do with the dress?",
     options: ["Sell it again", "Keep it hidden", "Put it on show", "Send it to Diana"],
     answer: 2,
     explain: "the museum says it will put the dress on show（博物館會把洋裝展示出來），讓大家都能看到；不是再賣一次，也不會藏起來。"
    },
    {
     q: "What does \"bidding war\" mean in this passage?",
     options: ["A fight about money", "Buyers competing by offering higher prices", "A war in London", "A game about dresses"],
     answer: 1,
     explain: "bidding war 是指拍賣時買家用更高的價錢互相競標；這裡不是真的戰爭或吵架，而是博物館常見的競價情形。"
    }
   ]
  },
  {
   date: "2026-12-20",
   titleEn: "Baby panda meets visitors for the first time",
   titleZh: "熊貓寶寶首次和遊客見面",
   passage: "A baby panda at the city zoo met visitors for the first time this weekend. The zoo closed the road in front of the panda house, and thousands of people waited in line for hours on a cold morning. The cub is only six months old, but it already weighs eighteen kilograms and can climb small trees alone. Zoo keepers say visitors should stay quiet, and they will watch over the cub carefully during the busy holiday season.",
   words: [
    { en: "cub", zh: "幼獸（獅、熊、熊貓的寶寶）", def: "the baby of some wild animals" },
    { en: "weighs", zh: "重達", def: "shows how heavy something is" },
    { en: "quiet", zh: "安靜的", def: "making little or no noise" },
    { en: "holiday season", zh: "連續假期、旺季", def: "a busy time with many holidays" }
   ],
   questions: [
    {
     q: "How does the passage describe the baby panda?",
     options: ["It is six months old and can climb small trees", "It is afraid of people", "It cannot walk yet", "It weighs eighteen grams today"],
     answer: 0,
     explain: "文中說 The cub is only six months old... can climb small trees alone（六個月大、會自己爬小樹）；牠並不怕人或還不會走路，重量是十八公斤不是十八公克。"
    },
    {
     q: "What do zoo keepers ask visitors to do?",
     options: ["Feed the panda", "Stay quiet", "Take photos with flash", "Touch the cub"],
     answer: 1,
     explain: "Zoo keepers say visitors should stay quiet（管理員請遊客保持安靜）；餵食、開閃光燈拍照、摸小熊貓文中都沒有提出。"
    },
    {
     q: "Why did thousands of people come to the zoo?",
     options: ["To see the baby panda's first public day", "To buy cold drinks", "To watch a tiger show", "To celebrate New Year with fireworks"],
     answer: 0,
     explain: "熊貓寶寶第一次和遊客見面（met visitors for the first time），所以大家排隊好幾個小時；看老虎表演、跨年煙火文中皆未提到。"
    }
   ]
  },
  {
   date: "2026-12-19",
   titleEn: "New deep-sea fish found near Taiwan",
   titleZh: "台灣附近發現新深海魚",
   passage: "Scientists say they have found a new kind of deep-sea fish near Taiwan this month. The fish lives more than one thousand meters under the sea, where sunlight cannot reach. It has a small light on its head, like a lamp, to help it find food in the dark water. The team spent three years taking photos with a special underwater camera before they were sure it was a new kind. Also, more than 90% of the deep sea is still unknown, so the scientists are still searching for more.",
   words: [
    { en: "deep-sea", zh: "深海的", def: "from far under the ocean surface" },
    { en: "sunlight", zh: "陽光", def: "light that comes from the sun" },
    { en: "unknown", zh: "未知的", def: "something people do not know about yet" },
    { en: "searching", zh: "搜尋中", def: "trying hard to find something" }
   ],
   questions: [
    {
     q: "Why does the fish need a light on its head?",
     options: ["To scare other fish", "To find food in the dark", "To warm itself", "To swim faster"],
     answer: 1,
     explain: "a small light on its head... to help it find food in the dark water（頭上的小燈是為了在黑暗的水中找食物）；不是為了嚇人、保暖或游得快。"
    },
    {
     q: "How did scientists know it was a new kind of fish?",
     options: ["A fisherman told them", "They read it in a book", "They took photos with a special underwater camera for three years", "The fish followed their ship to the surface"],
     answer: 2,
     explain: "文中說 The team spent three years taking photos with a special underwater camera before they were sure（花了三年用特別的水下相機拍照才確定）；其他的選項文中都沒有提到。"
    },
    {
     q: "What does the last sentence tell us about the deep sea?",
     options: ["All fish there are dangerous", "Most of it is still unknown", "It will disappear soon", "People know everything there"],
     answer: 1,
     explain: "more than 90% of the deep sea is still unknown（九成以上的深海仍是未知），所以要繼續搜尋新的海底生物；不代表那裡的魚都很危險或海會消失。"
    }
   ]
  },
  {
   date: "2026-12-18",
   titleEn: "Students win the national robot contest",
   titleZh: "學生贏得全國機器人大賽",
   passage: "A junior high school team from Tainan won the national robot contest on Friday. Their robot can pick up plastic bottles, sort them by color, and put them in the right box in less than a minute. The four students spent almost every weekend since September building and testing new parts in their classroom. Their science teacher says the prize is a bigger surprise than winning, because the team itself never believed they could beat ten times more experienced teams. Next year they hope to join the world contest in Japan.",
   words: [
    { en: "sort", zh: "分類", def: "to put things into groups" },
    { en: "plastic", zh: "塑膠的", def: "made of a light man-made material" },
    { en: "experienced", zh: "經驗豐富的", def: "having done something many times before" },
    { en: "prize", zh: "獎品、獎項", def: "something you win in a competition" }
   ],
   questions: [
    {
     q: "What can the students' robot do?",
     options: ["Talk with people", "Cook school lunch", "Pick up plastic bottles and sort them by color", "Fly around the school"],
     answer: 2,
     explain: "它會撿塑膠瓶、按顏色分類、放進正確的箱子（pick up plastic bottles, sort them by color）；說話、煮午餐、飛行都不是它的功能。"
    },
    {
     q: "How did the team prepare for the contest?",
     options: ["They worked every weekend since September", "They only practiced one week", "They hired a professional company", "They copied another team's design"],
     answer: 0,
     explain: "文中說 spent almost every weekend since September building and testing new parts（自九月起幾乎每個週末都在組裝和測試）；不是只練一週，也沒有外包或抄襲的敘述。"
    },
    {
     q: "What is the team's plan for next year?",
     options: ["To join the world contest in Japan", "To stop building robots", "To sell their robot to a factory", "To write a book about plastic"],
     answer: 0,
     explain: "Next year they hope to join the world contest in Japan（明年想參加在日本舉辦的世界賽）；他們並沒有要放棄、賣機器人或出書的計畫。"
    }
   ]
  }
 ]
};
