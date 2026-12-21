/* data_exam_extra.js — 多益 TOEIC ＆ 劍橋英檢（KET/PET/FCE）試場題庫（外掛檔）
   由 build_exam_extra.cjs 產生，請勿直接手改；改題目請改 JSON 來源後重建。
   EXAM_EXTRA[lv].listening/reading 由 index.html 併入 DATA[lv]；
   EXAM_SPEAKING[lv]／EXAM_WRITING[lv] 分別併入 SPEAKING／WRITING。
   第一波題量：多益 聽20/讀20/口說8/寫作6；劍橋各級 聽10/讀10/口說6/寫作6。 */

var EXAM_EXTRA = {
 "toeic": {
  "listening": [
   {
    "audio": "Woman: The meeting starts at three, right? Man: No, it was moved to four. We will meet in Room 502.",
    "q": "When will the meeting start?",
    "options": [
     "At 2:00",
     "At 3:00",
     "At 4:00",
     "At 5:00"
    ],
    "answer": 2,
    "explain": "男士說會議被改到四點（moved to four），所以答案是 At 4:00。At 3:00 是原本的時間，Room 502 則是地點不是時間。"
   },
   {
    "audio": "Man: This is Dan from Happy Office Supplies. Please tell Ms. Lee that her order of ten boxes of paper will arrive on Friday morning.",
    "q": "What is the message mainly about?",
    "options": [
     "A paper delivery",
     "A meeting time",
     "A new printer",
     "A job interview"
    ],
    "answer": 0,
    "explain": "留言說十箱紙張的訂單會在星期五早上送達，是關於紙張的配送（delivery）。其他選項留言中都沒有提到。"
   },
   {
    "audio": "Woman: Excuse me, Mr. Chen. Your flight to Tokyo is now leaving two hours later, at noon instead of ten.",
    "q": "What time will the flight leave?",
    "options": [
     "At ten",
     "At nine",
     "At three",
     "At noon"
    ],
    "answer": 3,
    "explain": "地勤說班機延後兩小時，從十點改成中午（noon）起飛。At ten 是原本的時間，不是新的起飛時間。"
   },
   {
    "audio": "Man: Hello, I would like to change my dinner reservation from seven to six thirty tonight. My name is Paul Wang.",
    "q": "Who is the speaker?",
    "options": [
     "A hotel worker",
     "A customer",
     "A cook",
     "A taxi driver"
    ],
    "answer": 1,
    "explain": "他說要更改自己的晚餐訂位，並說出自己的名字，所以他是顧客（customer）。接電話的店員才會是餐廳員工。"
   },
   {
    "audio": "Woman: Excuse me, this copy machine is not working. Man: The repairman will come tomorrow morning. Please use the machine on the third floor today.",
    "q": "What does the man say to do today?",
    "options": [
     "Buy a new machine",
     "Use the third-floor copy machine",
     "Wait until tomorrow",
     "Call the repairman again"
    ],
    "answer": 1,
    "explain": "男士說修理員明天才來，今天請先用三樓的影印機。Wait until tomorrow 與 Use the third-floor copy machine 中，正確的是今天先用三樓那台。"
   },
   {
    "audio": "Woman: Good morning, everyone, and welcome to Hope Trading Company. I am Grace Lin, and I will lead your training during this first week.",
    "q": "Who is the speaker?",
    "options": [
     "A new employee",
     "A customer",
     "A trainer",
     "A cook"
    ],
    "answer": 2,
    "explain": "她說自己是 Grace Lin，並且會在第一週帶領大家的教育訓練，所以她是訓練講師（trainer），不是新員工或顧客。"
   },
   {
    "audio": "Man: Hi, Sue, I lost my office ID card this morning. Woman: No problem. Please go to the service desk on the first floor, and they will make a new one for you.",
    "q": "What should the man do?",
    "options": [
     "Ask the police for help",
     "Visit the first-floor service desk",
     "Work from home today",
     "Wait for a phone call"
    ],
    "answer": 1,
    "explain": "Susan 請他去一樓服務台補辦新的識別證。The first-floor service desk 是同義改寫（the service desk on the first floor）。"
   },
   {
    "audio": "Woman: Please remember that our monthly news report is due next Tuesday, the tenth. Man: I started mine last night, and it is almost finished.",
    "q": "When is the report due?",
    "options": [
     "Tonight",
     "Last night",
     "Next Monday",
     "Tuesday, the tenth"
    ],
    "answer": 3,
    "explain": "女士提醒報告的繳交期限是下星期二、也就是十號。Last night 是男士開始寫報告的時間，不是期限。"
   },
   {
    "audio": "Man: The elevator in Building A is broken again. Woman: Thanks for telling me. I will take the stairs and put up a sign by lunchtime.",
    "q": "What will the woman probably do next?",
    "options": [
     "Fix the elevator herself",
     "Put up a sign",
     "Move offices",
     "Buy new stairs"
    ],
    "answer": 1,
    "explain": "女士說她會走樓梯，並在午餐前貼出一張公告（put up a sign）。Fix the elevator 是她自己不會做的事。"
   },
   {
    "audio": "Woman: Hello, this is Nina from Scene Movie House. May I speak to Mr. Ross about the tickets for Friday night? Man: I am sorry, he is in a meeting now, but I can take a message.",
    "q": "Where is Mr. Ross now?",
    "options": [
     "In a meeting",
     "At the movies",
     "On the phone with Nina",
     "On vacation"
    ],
    "answer": 0,
    "explain": "男士說 Mr. Ross 現在正在開會（in a meeting），所以不能接電話。其他選項對話中都沒有提到。"
   },
   {
    "audio": "Man: We need one more helper for the year-end party. Woman: I can bake thirty cookies and bring drinks. I will also ask Ken to design the posters.",
    "q": "What will the woman bring to the party?",
    "options": [
     "Posters",
     "A camera",
     "Cookies and drinks",
     "A birthday cake"
    ],
    "answer": 2,
    "explain": "女士說她會烤餅乾並帶飲料來。Posters 是她要請 Ken 設計的，不是她要帶的東西。"
   },
   {
    "audio": "Woman: Let us move our talk with the sales team from Monday to Wednesday at two, since Mr. Gomez flies in that morning. Man: OK, I will book Room 9.",
    "q": "When is the new meeting time?",
    "options": [
     "Monday at two",
     "Wednesday morning",
     "Tuesday at nine",
     "Wednesday at two"
    ],
    "answer": 3,
    "explain": "女士把會議從星期一改到星期三兩點（Wednesday at two）。Wednesday morning 只是 Mr. Gomez 抵達的時間。"
   },
   {
    "audio": "Man: Hi, I called last week about the broken chair in Room 200. Woman: Ah, yes. A new chair arrived today, and I will bring it up in ten minutes.",
    "q": "What will happen in ten minutes?",
    "options": [
     "Room 200 will close",
     "The man will make a phone call",
     "A meeting will start",
     "A new chair will be brought up"
    ],
    "answer": 3,
    "explain": "女士說新椅子今天到了，十分鐘內會送上去。所以十分鐘後會發生的是新椅子被送上樓這件事。"
   },
   {
    "audio": "Woman: Mr. Brown, could you please sign this order form? Man: Of course. Ah, the total says six hundred dollars, but it should be six hundred fifty.",
    "q": "What is wrong with the form?",
    "options": [
     "The total is wrong",
     "The form has no name",
     "The date is wrong",
     "Two items are missing"
    ],
    "answer": 0,
    "explain": "男士指出總金額寫成六百元，但正確應該是六百五十元，所以是金額（total）有錯。他沒有提到日期或品項問題。"
   },
   {
    "audio": "Man: Hi, Anna. Is your laptop still at the repair shop? Woman: No, I picked it up this morning, and it works fine now. Thank you again for lending me yours last week.",
    "q": "What does Anna say about her laptop?",
    "options": [
     "She got it back this morning",
     "It is still broken",
     "She lost it at the shop",
     "She borrowed it from Ken"
    ],
    "answer": 0,
    "explain": "Anna 說她今天早上把筆電修好拿回來了，功能正常。Still broken 與她說的 works fine 相反。"
   },
   {
    "audio": "Woman: Attention, shoppers. The second floor closes early today, at six. Everything upstairs is half price until we close. Come up and take a look.",
    "q": "What time does the second floor close today?",
    "options": [
     "At five",
     "At eight",
     "At six",
     "At nine"
    ],
    "answer": 2,
    "explain": "廣播說二樓今天提早於六點關門（closes early, at six），樓上全部半價。At six 是同義聽取重點。"
   },
   {
    "audio": "Man: Did you get the email about the office party? Woman: I just opened it. I can come early at four to help set up the tables, but I have to leave at eight.",
    "q": "What will the woman probably do?",
    "options": [
     "Come early at four to help set up",
     "Not join the party at all",
     "Cancel the email",
     "Leave the company"
    ],
    "answer": 0,
    "explain": "她說她可以四點早到幫忙擺桌子，只是八點要先離開。所以她會做的事是提前來布置會場。"
   },
   {
    "audio": "Woman: Our factory in Tainan makes five hundred boxes of tea every day. But next month we will start making juice, too. Man: That is a big change. Good luck!",
    "q": "What will the factory do next month?",
    "options": [
     "Close the factory",
     "Open a tea shop",
     "Stop making tea",
     "Begin making juice as well"
    ],
    "answer": 3,
    "explain": "女士說工廠下個月起也會開始製作果汁（start making juice, too），並不是停止做茶或關廠。"
   },
   {
    "audio": "Man: Karen, a customer just called. He says order number 305 arrived with two broken cups. Woman: OK, I will send him two new cups today and check the boxes we packed.",
    "q": "What problem did the customer have?",
    "options": [
     "His tea arrived late",
     "He lost his receipt",
     "Two cups in his order were broken",
     "He ordered the wrong size"
    ],
    "answer": 2,
    "explain": "顧客抱怨 305 號訂單送達時有兩個杯子是破的（two broken cups）。他沒有抱怨送達時間或尺寸問題。"
   },
   {
    "audio": "Woman: Good news, Mr. Wu. The boss liked your idea about a free gift with every large pizza. She wants you to test it for two weeks. Man: Great! I will design the card tonight.",
    "q": "What does the boss want Mr. Wu to do?",
    "options": [
     "Buy more cheese",
     "Test the free-gift idea for two weeks",
     "Fire the delivery man",
     "Close the store"
    ],
    "answer": 1,
    "explain": "老板很喜歡他那個加贈免費禮物的點子，想讓他試行兩週。Test the free-gift idea for two weeks 是同義改寫。"
   }
  ],
  "reading": [
   {
    "passage": "Dear Ms. Park, Thank you for your order of March 3. We are happy to tell you that all twenty office chairs are ready. They will leave our factory in Changhua on Friday and reach your Taipei store early next week. Our driver will call you one hour before he arrives. If you have any questions, please call us at 0912-345-678. Best wishes, Ken Wu, Fast Furniture Co.",
    "q": "When will the chairs leave the factory?",
    "options": [
     "On March 3",
     "On Friday",
     "Early next week",
     "One hour before arrival"
    ],
    "answer": 1,
    "explain": "信中說椅子星期五從彰化工廠出發，下週初送達台北。March 3 是下訂單的日期，early next week 則是到貨時間。"
   },
   {
    "passage": "To all employees: Starting next Monday, the third-floor cafeteria will open at 7:30 a.m. and close at 6:30 p.m., thirty minutes later than before. Hot lunch is served between 11:30 and 1:30 on weekdays. Please remember that no outside food may be taken into the cafeteria. Questions may be sent to the office manager, Ms. Reed, in Room 301.",
    "q": "Until what time will the cafeteria be open?",
    "options": [
     "7:30 a.m.",
     "11:30 a.m.",
     "1:30 p.m.",
     "6:30 p.m."
    ],
    "answer": 3,
    "explain": "公告說餐廳將開放到下午六點半（close at 6:30 p.m.），比以前晚三十分鐘。1:30 是熱食供應結束時間，不是打烊時間。"
   },
   {
    "passage": "Speak with confidence! Bright Talk School is starting a new evening English class for office workers on May 2. The class meets twice a week, from 7:00 to 8:30, and covers phone calls, emails, and small talk with foreign clients. The first five people to sign up will get a free study guide. The fee is $3,000 for eight weeks. Call 02-2345-6789 today!",
    "q": "How often does the evening class meet?",
    "options": [
     "Twice a week",
     "Five times a week",
     "Eight times a day",
     "Once a month"
    ],
    "answer": 0,
    "explain": "廣告寫著課程每週上兩次（twice a week），每次晚上七點到八點半。八週是指課程總長，不是上課次數。"
   },
   {
    "passage": "Dear team, I am pleased to announce that Simon Chen will join us on June 1 as our new sales manager. Simon worked for five years at Star Foods, where he helped the company grow its sales every year. He enjoys hiking and cooking. Please stop by his office, Room 210, to say hello and welcome him to the company. Sincerely, Jean Lee, director",
    "q": "What will Simon Chen's new job be?",
    "options": [
     "A director",
     "A cook",
     "A sales manager",
     "An office clerk"
    ],
    "answer": 2,
    "explain": "信中宣布 Simon Chen 六月一日起將擔任新的業務經理（sales manager）。Cooking 只是他喜歡的興趣，不是工作。"
   },
   {
    "passage": "Here is the plan for our two-day trip to Kaohsiung. On Day 1 we meet at the office at 7:00 and take the 8:30 high-speed train. After lunch, we will visit the harbor and the old town. Day 2 starts with the factory tour at 9:00 and ends with a team lunch. We return by the 5:00 train. Please bring your ID card and comfortable shoes.",
    "q": "What must everyone remember to bring?",
    "options": [
     "A camera",
     "A laptop",
     "An ID card",
     "A gift"
    ],
    "answer": 2,
    "explain": "行程說明最後提醒大家要帶身分證件（ID card）和好走的鞋子。攝影機或筆電都沒有出現在文中。"
   },
   {
    "passage": "NOTICE TO ALL STAFF: From April 10, cars without a blue parking card may not enter the basement car park. Cards are free and available at the front desk; please bring your employee ID when you apply. Each card is for one car only and may not be shared. Cars parked without a card will be towed, and the owner will pay a $500 fee. Thank you for your help.",
    "q": "How can employees get a parking card?",
    "options": [
     "Buy one for $500",
     "Apply at the front desk with an employee ID",
     "Share one with a friend",
     "Wait outside the car park on April 10"
    ],
    "answer": 1,
    "explain": "公告說停車卡免費，只要帶員工證到櫃檯申請即可。$500 是違規停車的罰款，不是卡片價格。"
   },
   {
    "passage": "To: All staff / From: Peter Hsu, office manager / Because of the Dragon Boat Festival, our company will be closed from Thursday, June 19, to Sunday, June 22. We will open again on Monday, June 23, at 9:00 a.m. Staff who must work during the holiday will get two extra days off later. Please finish all urgent work before June 19.",
    "q": "When does the company open again?",
    "options": [
     "Thursday morning",
     "Sunday at 9:00",
     "On June 19",
     "On June 23 at 9:00"
    ],
    "answer": 3,
    "explain": "備忘錄寫明公司六月二十三日星期一上午九點重新開工。June 19 是開始放假的日子。"
   },
   {
    "passage": "NOW HIRING: Weekend Shop Assistant. Sunny Bookstore on King Street needs a friendly shop assistant for Saturdays and Sundays, from 10:00 a.m. to 6:00 p.m. The job includes greeting customers, keeping shelves tidy, and working the cash register. No experience is needed; we will train you. The pay is $180 per hour plus a store discount. Send a short email about yourself to jobs@sunny.com before June 5.",
    "q": "What must job seekers do to apply?",
    "options": [
     "Send an email before June 5",
     "Visit the store in person on June 5",
     "Pay $180 first",
     "Have five years of experience"
    ],
    "answer": 0,
    "explain": "應徵方式是在六月五日前寄一封簡短的自我介紹信到指定信箱。廣告說不需要工作經驗，$180 是時薪不是費用。"
   },
   {
    "passage": "Thank you for buying the CleanMax Vacuum. Your vacuum comes with a two-year warranty. During this time, we will repair or replace broken parts for free. The warranty does not cover damage from water, drops, or the wrong charger. To ask for service, please keep your receipt and call our service line, 0800-123-456, seven days a week. Warranty service is not offered at stores.",
    "q": "Where should customers call for warranty service?",
    "options": [
     "At the store where they bought it",
     "At any shopping mall",
     "At the factory, in person",
     "At 0800-123-456"
    ],
    "answer": 3,
    "explain": "說明寫著保固服務不受理門市申請，必須打服務專線 0800-123-456。商店沒有提供這項服務。"
   },
   {
    "passage": "You are invited to our Customer Thank-You Day! On Saturday, July 12, Green Garden Cafe will give every customer a free drink with any cake purchase. Children can join a cupcake class at 2:00 p.m. for just $100. There will also be a small photo corner with cute garden animals. The event runs from 11:00 a.m. to 5:00 p.m. We hope to see you there!",
    "q": "How much does the cupcake class cost?",
    "options": [
     "Free with any drink",
     "$12",
     "$100",
     "$110"
    ],
    "answer": 2,
    "explain": "海報寫著杯子蛋糕DIY課程只要一百元（for just $100）。免費的是買蛋糕附贈的飲料，不是課程。"
   },
   {
    "passage": "Last month we asked 100 employees to choose a new team activity. Forty-five people picked a cooking class, thirty chose a hiking trip, and twenty preferred a board-game night. Only five people wanted a movie afternoon. The cooking class will be held on the last Friday of the month at 4:00 p.m. in the big meeting room. A teacher from a local cooking school will come to guide us.",
    "q": "Which activity was the most popular?",
    "options": [
     "A cooking class",
     "A hiking trip",
     "A board-game night",
     "A movie afternoon"
    ],
    "answer": 0,
    "explain": "一百人中四十五人選烹飪課，人數最多，所以最受歡迎。電影下午只有五人選擇，是最少人想要的。"
   },
   {
    "passage": "MEGA SALE at Blue Wave Sports! This weekend only, all swimsuits are 40 percent off, and every pair of swim goggles is buy one, get one free. We have also just received new beach towels in eight summer colors. The first 30 shoppers each day get a free water bottle. The sale ends Sunday at 9:00 p.m. Blue Wave Sports is on the second floor of Central Mall, next to the cinema.",
    "q": "What special gift can early shoppers get?",
    "options": [
     "Free beach towels",
     "A free water bottle",
     "Free swim goggles",
     "40 percent off swimsuits"
    ],
    "answer": 1,
    "explain": "每天前三十名的客人可以拿到一瓶免費的水。Beach towels 是新商品， goggles 是買一送一的促銷品，都不是贈禮。"
   },
   {
    "passage": "Please help us keep Training Room B clean and quiet. Food and drinks other than water are not allowed inside. If you need to print handouts, use the printer by the door and bring your own paper. After your meeting, please turn off the lights and the screen, and push the chairs back under the tables. Rooms may be booked up to two weeks ahead at the front desk.",
    "q": "What are visitors allowed to bring into the room?",
    "options": [
     "Only water",
     "Coffee and snacks",
     "Their own printer",
     "Their own lights"
    ],
    "answer": 0,
    "explain": "規則說除了水以外，其他食物和飲料都禁止帶入，所以只有白開水可以攜帶。印表機是房內現成的，不可自帶。"
   },
   {
    "passage": "Tonight from 10:00 p.m. to 2:00 a.m., our phone company will update the office phone system. During these four hours, outside calls cannot come in, and office phones will make no sound. Please tell your customers about this change. Voicemail will keep working, and all messages will be saved. If you find any problem after midnight tonight, call the help desk at extension 777.",
    "q": "What will still work during the update?",
    "options": [
     "Outside phone calls",
     "The lights in the office",
     "The fourth-floor phones",
     "Voicemail messages"
    ],
    "answer": 3,
    "explain": "文章說更新期間語音信箱仍會運作，留言也都會保存下來。而外部來電是打不進來的。"
   },
   {
    "passage": "Hi David, Thanks for asking about the Young Leaders Meeting on August 8. The morning talks are sold out, but there are still seats for the afternoon workshops. The fee is $200, and it includes tea and a printed guide. If you would like to come, please fill in the online form by this Friday and pay by bank transfer. I hope you can join us! Sincerely, Mandy",
    "q": "What is still available for David?",
    "options": [
     "Morning talks",
     "Afternoon workshops",
     "A free hotel room",
     "Sales talks from last year"
    ],
    "answer": 1,
    "explain": "Mandy 說上午的演講已經額滿，但下午的工作坊還有名額（still seats for the afternoon workshops）。信中沒有提到飯店房間。"
   },
   {
    "passage": "FRESH DEAL COUPON: Bring this coupon to any Grand Bakery in the city, and when you buy one large loaf of bread, you will get one small roll free. Please use only one coupon per person, per day. The offer is good until the end of August and cannot be used together with other coupons or on public holidays. Grand Bakery opens every day at 7:00 a.m., even on weekends.",
    "q": "When can customers begin using the coupon each day?",
    "options": [
     "At the end of August",
     "On two days at once",
     "At 7:00 a.m.",
     "Only in the afternoon"
    ],
    "answer": 2,
    "explain": "店家每天早上七點開門，所以每天最早能使用優惠券的時間就是七點。One per day 是使用張數限制，不是時間限制。"
   },
   {
    "passage": "Sign-up form / Time Management Workshop / Name: Lin Yu-Hao; Department: Customer Service. Please choose ONE class: Saturday 9:00-11:00, Saturday 2:00-4:00, or Wednesday 7:00-9:00. In this free workshop, a speaker will show you easy ways to plan your day, stop wasting time, and finish work early. Each class has room for only 15 people, and phones must be switched off during the class. Please put your form in the box outside Room 302.",
    "q": "Who must switch off phones during the workshop?",
    "options": [
     "Only the speaker",
     "Room 302 workers",
     "All members of the class",
     "The human resources department only"
    ],
    "answer": 2,
    "explain": "表格上寫著上課時手機必須關機（phones must be switched off during the class），所以是全班所有學員都要關機。"
   },
   {
    "passage": "Cloud Media Group is looking for ten summer interns. Interns will help the design team make posters, take photos at company events, and write short posts for our website. They work four hours a day, five days a week, for eight weeks. The pay is $170 per hour. Anyone who enjoys art and is ready to learn may apply; no design experience is needed. Send your one-page resume to hr@cloud.com by May 30.",
    "q": "How long is one working day for the interns?",
    "options": [
     "Four hours",
     "Five hours",
     "Eight hours",
     "Eight weeks"
    ],
    "answer": 0,
    "explain": "文章說實習生每天工作四小時、每週五天、共八週。Eight weeks 是整個實習期總長，不是一天的工作時數。"
   },
   {
    "passage": "Dear guest, thank you for choosing Sea View Hotel for your stay on July 3 and 4. Please remember our booking rules: if you cancel more than three days before check-in, you pay nothing. If you cancel within three days, the first night must be paid. Check-in is from 3:00 p.m., and check-out is before 11:00 a.m. Every room comes with free breakfast for two people. Call extension 9 for any extra needs during your stay.",
    "q": "What happens if a guest cancels one day before check-in?",
    "options": [
     "Nothing; the stay is free",
     "The first night must be paid",
     "The room price doubles",
     "The booking moves to August"
    ],
    "answer": 1,
    "explain": "規則寫著入住前三天內取消，必須支付第一晚的房費。一天前取消屬於三天內，所以要付一晚的錢。"
   },
   {
    "passage": "Notes from the July 5 team meeting. First, the new office in Taichung will open in October. Second, Ms. Lin will train five new staff members by the end of September. Third, the old printer in Room 104 will be replaced next week, not this week as first planned. Last, the company will decide the date of the year-end party in August. The next meeting is on July 19 at 10:00 a.m.",
    "q": "What change was announced about the printer?",
    "options": [
     "It will be moved to Room 104",
     "It will be repaired in October",
     "It was replaced last week",
     "It will be replaced next week"
    ],
    "answer": 3,
    "explain": "備忘錄說舊印表機改到下星期更換（next week），而不是原定的這星期。October 是台中辦公室開幕的月份。"
   }
  ]
 },
 "ket": {
  "listening": [
   {
    "audio": "Boy: Hi, Lucy! Are you coming to Tom's party on Saturday? — Girl: I'd love to. What time does it start? — Boy: Six o'clock, at their new house on Park Road. — Girl: Great! Can I bring some music? — Boy: Yes, please. Tom loves your songs.",
    "q": "What time does Tom's party start?",
    "options": [
     "At four o'clock",
     "At five o'clock",
     "At six o'clock",
     "At seven o'clock"
    ],
    "answer": 2,
    "explain": "女生問派對時間，男生明確回答 six o'clock；其他時間皆未在對話中出現。"
   },
   {
    "audio": "Woman: Excuse me, I'm looking for a present for my brother. He loves football. — Man: How about this blue football shirt? It's only fifteen dollars. — Woman: Do you have a bigger size? — Man: Yes, here — size large. — Woman: Perfect. I'll take it.",
    "q": "What does the woman buy?",
    "options": [
     "A blue football shirt",
     "A football",
     "A blue jacket",
     "A large bag"
    ],
    "answer": 0,
    "explain": "結尾女生說 I'll take it，指的是藍色足球衣；足球本身、外套與袋子都沒提到要買。"
   },
   {
    "audio": "Girl: Excuse me, what time does the library close today? — Man: At eight o'clock, but the computer room closes at seven. — Girl: Oh no, I need a computer for my homework. — Man: The town library stays open until nine if you want to go there.",
    "q": "Where should the girl go to do her homework?",
    "options": [
     "At the school library",
     "At the computer room",
     "At home",
     "At the town library"
    ],
    "answer": 3,
    "explain": "電腦室七點就關了，男生建議去開到九點的鎮立圖書館。"
   },
   {
    "audio": "Man: Good morning. Is this the right platform for the train to Greenfield? — Woman: Yes, but the next train leaves at half past nine. — Man: Half past nine? The website said nine o'clock. — Woman: That one is cancelled today. There is a problem with the line.",
    "q": "When will the man's train leave?",
    "options": [
     "At 9.00",
     "At 9.30",
     "At 10.00",
     "The train is cancelled"
    ],
    "answer": 1,
    "explain": "九點那班取消了，站務員說下一班 half past nine 出發，故選 9.30。"
   },
   {
    "audio": "Girl: Dad, what do we need for the camping trip? — Dad: The tents are already in the car. Can you put the torches in your bag? — Girl: OK. What about food? — Dad: We'll buy sandwiches at the market. Your mother is making a cake now. — Girl: Yum! I love her camping cake.",
    "q": "What will the family buy at the market?",
    "options": [
     "Sandwiches",
     "Torches",
     "A cake",
     "Tents"
    ],
    "answer": 0,
    "explain": "爸爸說三明治要去 market 買；蛋糕是媽媽自己做，手電筒與帳篷已經準備好。"
   },
   {
    "audio": "Guide: Good morning, everyone, and welcome to the school museum trip. First, we will visit the old toys room on the first floor. Then at eleven, we will watch a short film about our city one hundred years ago. Please stay with your group at all times. Lunch is at twelve in the park next to the museum.",
    "q": "What will the students do at eleven o'clock?",
    "options": [
     "Visit the old toys room",
     "Watch a short film",
     "Have lunch",
     "Walk back to school"
    ],
    "answer": 1,
    "explain": "導覽員說 at eleven we will watch a short film，故選此項；參觀舊玩具在之前，午餐是十二點。"
   },
   {
    "audio": "Woman: Hi, Ben! Are you having lunch here? — Boy: Yes, I'm waiting for my pizza. Do you want to sit with me? — Woman: Sure, but I don't eat pizza. I'll just have an orange juice. — Boy: The juice is two dollars. I have some money with me. — Woman: Thanks! But next time it's my turn.",
    "q": "What will the woman have?",
    "options": [
     "A pizza",
     "An apple juice",
     "An orange juice",
     "Nothing at all"
    ],
    "answer": 2,
    "explain": "女生說自己不吃披薩，只點一杯柳橙汁；蘋果汁是干擾選項。"
   },
   {
    "audio": "Boy: Mum, can I go swimming with Jack on Saturday? — Mum: OK, but you have to clean your room first. — Boy: It won't take long. Dad said he would take us after lunch. — Mum: Fine. Take your yellow towel; the blue one is still wet.",
    "q": "What must the boy do before swimming?",
    "options": [
     "Have lunch with Dad",
     "Wash a towel",
     "Call Jack",
     "Clean his room"
    ],
    "answer": 3,
    "explain": "媽媽答應但有條件：先 clean your room；午餐和毛巾都不是條件。"
   },
   {
    "audio": "Man: Hello, I would like to sign up my daughter for swimming classes. — Woman: Of course. This month we have classes on Monday, Thursday and Saturday. — Man: Saturday morning is best for us. How much is one class? — Woman: Eight dollars, but the first lesson this month is free. — Man: Wonderful! We will come this Saturday.",
    "q": "How much does one class usually cost?",
    "options": [
     "Four dollars",
     "Eight dollars",
     "Nine dollars",
     "It is always free"
    ],
    "answer": 1,
    "explain": "免費的只是這個月的第一堂，平常一堂是 eight dollars。"
   },
   {
    "audio": "Woman: Excuse me, officer, I can't find my yellow bag. — Man: Where did you see it last? — Woman: On the number five bus, I think. — Man: Then ask at the lost property office behind the ticket machines. Someone found a yellow bag there ten minutes ago. — Woman: Oh, thank you so much!",
    "q": "Where is the woman's bag now?",
    "options": [
     "At the lost property office",
     "On the number five bus",
     "Behind the ticket machines",
     "At the police station"
    ],
    "answer": 0,
    "explain": "警察說有人撿到黃色袋子並送到遺失物辦公室；公車上只是她最後記得的地方。"
   }
  ],
  "reading": [
   {
    "passage": "Hi Mia! We are having a great time at the beach. The weather is hot and sunny, so we swim every morning before breakfast. In the afternoons, we visit small shops or play volleyball with other children. Yesterday we saw dolphins from our hotel window! The sea is warm and the sand is white. We are coming home on Friday. See you soon! Emma",
    "q": "What did Emma see yesterday?",
    "options": [
     "Some shops",
     "Dolphins",
     "Her hotel",
     "A volleyball game"
    ],
    "answer": 1,
    "explain": "信中 Yesterday we saw dolphins from our hotel window 是關鍵句；商店和排球是平時的活動。"
   },
   {
    "passage": "Our school Sports Day is on Wednesday 12 June, on the big field. Please wear your team colour: red, yellow or green. Remember to bring a water bottle and a hat, because it will be sunny all day. The 100-metre race starts at ten o'clock. Parents can watch from the hill next to the field. If it rains on Wednesday, Sports Day will move to Friday. Good luck to every runner!",
    "q": "What should students do if it rains on Wednesday?",
    "options": [
     "Wear green",
     "Bring a hat",
     "Go on Friday",
     "Watch from home"
    ],
    "answer": 2,
    "explain": "公告末句說若星期三下雨，運動會改到星期五舉行。"
   },
   {
    "passage": "Hi Sam, Great news! Last weekend we got a small black kitten from the animal home. We called him Pepper because he loves to jump and run, and his whiskers look funny. He sleeps in a basket next to my bed, and my job is to feed him at breakfast time. Can you come and meet him after school on Tuesday? Katie",
    "q": "Why is the kitten called Pepper?",
    "options": [
     "Because his whiskers look funny",
     "Because it is black",
     "Because he is small",
     "Because he sleeps a lot"
    ],
    "answer": 0,
    "explain": "Katie 說取名的原因是他愛跳愛跑、鬍鬚 look funny；黑色與小只是描述。"
   },
   {
    "passage": "On Sunday, Leo walked to the park to fly his new kite. The wind was strong, and suddenly the string broke! The kite flew over the river and landed in a tall tree. Leo felt sad. Then a kind fisherman on a boat picked the kite out of the tree with his long fishing rod. Thank you, shouted Leo. The fisherman smiled and said, I broke a kite when I was eight years old, too.",
    "q": "Who helped Leo get his kite?",
    "options": [
     "Leo's dad",
     "A girl in the park",
     "A fisherman",
     "A boy on a boat"
    ],
    "answer": 2,
    "explain": "幫他把風箏從樹上鉤下來的是船上一位 fisherman，其他人物在故事中不存在。"
   },
   {
    "passage": "COME TO THE SUNSHINE FUN FAIR! Saturday and Sunday, 10 a.m. to 8 p.m., North Park. Buy tickets at the gate: adults 10 dollars, children 5 dollars. Ride the big wheel, play games and win toys. This weekend there are free drinks for all children under twelve. Please note: no dogs — leave your pets at home!",
    "q": "What is free this weekend?",
    "options": [
     "All rides",
     "Tickets for adults",
     "Games and toys",
     "Drinks for children under twelve"
    ],
    "answer": 3,
    "explain": "海報寫明十二歲以下兒童本週末飲料 free；門票與設施都要錢。"
   },
   {
    "passage": "Calling all young artists! Our school art competition starts next Monday. You can draw anything you like: your family, an animal or your dream holiday. Give your picture to Mrs Lee in Room 5 by Friday, three o'clock. Write your name and class on the back. The winner gets a box of new pencils and paints, and the best pictures from every class will go on the wall of the school hall.",
    "q": "What does the winner receive?",
    "options": [
     "A new school bag",
     "Pencils and paints",
     "Two pictures",
     "A trip to Room 5"
    ],
    "answer": 1,
    "explain": "冠軍獎品是一盒新鉛筆和顏料；上牆的是各班的長作品，不是獎品。"
   },
   {
    "passage": "Yesterday I found a small bird in our garden. Its wing looked hurt, so I carried it inside very carefully. Mum made a soft bed for the bird from a shoebox and an old T-shirt. We gave it water with a small spoon. The bird was frightened at first, but after two days it started to sing! Then we opened the window, and it flew happily to the apple tree.",
    "q": "Who made a bed for the bird?",
    "options": [
     "The writer's mum",
     "The writer",
     "A neighbour",
     "The bird itself"
    ],
    "answer": 0,
    "explain": "是媽媽用鞋盒和舊T恤幫小鳥做了軟墊床；敘述者只負責輕輕帶小鳥進屋。"
   },
   {
    "passage": "Dear Ben, Sorry I didn't write last week. My family helped Grandma move to her new flat on Saturday. We carried the small boxes, and Dad moved the heavy furniture. Grandma's new flat has a sunny balcony with flowers, and she can see the sea from there! She was tired but very happy. Next time, you can come and help too — we will cook a big lunch for you. Marco",
    "q": "What can Grandma see from her balcony?",
    "options": [
     "Heavy furniture",
     "Small boxes",
     "The sea",
     "A big lunch"
    ],
    "answer": 2,
    "explain": "信中說陽台上可以看到 the sea；家具、箱子和午餐都不是從陽台看到的。"
   },
   {
    "passage": "KITE FESTIVAL THIS SUNDAY, GREEN HILL PARK, 1-5 P.M. Watch fifty colourful kites dance in the sky! A kite-making lesson begins at 2 p.m. near the lake; paper and string are free. The best young kite-maker wins a prize. You can bring a picnic if you like, but please take your rubbish home with you.",
    "q": "What can children learn at two o'clock?",
    "options": [
     "How to dance",
     "How to take rubbish home",
     "How to make kites",
     "How to win a prize"
    ],
    "answer": 2,
    "explain": "兩點是在湖邊舉行做風箏的課程；得獎的是最好的風箏製作者，不是課程內容。"
   },
   {
    "passage": "Dear Tom, I am at Aunt Rosa's house until dinner time. Here is a list for you: first, water the plants on the balcony, because they get thirsty quickly. Then feed Whiskers, our cat. You can watch TV after your homework. If you feel hungry, there is cake in the blue box. Love, Mum",
    "q": "What must Tom do first?",
    "options": [
     "Watch TV",
     "Water the plants",
     "Eat some cake",
     "Do his homework"
    ],
    "answer": 1,
    "explain": "媽媽的清單寫 first 澆陽台上的植物，其他事都在之後。"
   }
  ]
 },
 "pet": {
  "listening": [
   {
    "audio": "Announcer: Good morning. This is a message for all members of the Riverside Youth Centre. We are sorry, but the centre will be closed this Saturday because of a water problem. The film afternoon planned for Saturday will now take place on Sunday at three o'clock. The climbing wall will reopen next week. If you have any questions, please call the office on Monday morning.",
    "q": "When can members watch the film?",
    "options": [
     "On Saturday afternoon",
     "On Sunday morning",
     "At three o'clock on Monday",
     "On Sunday at three"
    ],
    "answer": 3,
    "explain": "廣播明說電影改到星期日三點；星期六閉館，星期一只是辦公室接電話的時間。"
   },
   {
    "audio": "Boy: Hi! Did you sign up for the drama club auditions? — Girl: Yes! They have changed the times, though. Auditions are now on Thursday after school, not Wednesday. — Boy: Where do they happen? — Girl: In the big hall, because the music room is being painted. — Boy: Do we need to prepare anything? — Girl: Just learn a short song by heart. You can read your lines from cards.",
    "q": "Where will the auditions take place?",
    "options": [
     "In the school hall",
     "In the music room",
     "In the drama studio",
     "Outside after school"
    ],
    "answer": 0,
    "explain": "因音樂室在油漆，試鏡改到大禮堂；時間改了但地點是大廳是本題陷阱所在。"
   },
   {
    "audio": "Man: Hello, I am calling about volunteering at the animal shelter this summer. — Woman: Wonderful. The dogs need walks every weekday — can you come in the morning or afternoon? — Man: Mornings are better for me. What about training? — Woman: There is a short course on the first Saturday; it takes about two hours. Please wear old clothes and closed shoes, and bring your own hat for sunny days. We provide gloves.",
    "q": "What must volunteers bring themselves?",
    "options": [
     "Gloves",
     "The training course",
     "A hat",
     "Old shoes"
    ],
    "answer": 2,
    "explain": "女生說 bring your own hat，並說手套由機構提供；帽子才需要自備。"
   },
   {
    "audio": "Man: Hello, I am phoning about the flat near the station. — Woman: Oh yes. It has two bedrooms, a bright kitchen and a small balcony. — Man: Is it expensive? — Woman: The rent is 650 a month, and you pay one month in advance. Gas and internet are included, but electricity is separate. — Man: Can I see it tomorrow after five? — Woman: Let's say five thirty, because I teach until five.",
    "q": "What is included in the rent?",
    "options": [
     "Electricity and gas",
     "Gas and internet",
     "Internet and electricity",
     "Water and telephone"
    ],
    "answer": 1,
    "explain": "女士明確說 gas and internet 含在租金內，電費另計。"
   },
   {
    "audio": "Announcer: And now a message about tonight's Jazz in the Park concert. The concert will start half an hour later than planned, at half past seven, because the main stage still needs repairs. Singer Anna Lee has kindly agreed to perform twice to make up for the lost time. Tickets bought for six-thirty are still valid, and the food stalls will stay open until ten.",
    "q": "What time does the concert start now?",
    "options": [
     "At six o'clock",
     "At six thirty",
     "At seven thirty",
     "At ten o'clock"
    ],
    "answer": 2,
    "explain": "晚半小時即是 half past seven；六點半只是原訂時間。"
   },
   {
    "audio": "Host: Thanks for coming on the show. When did you start taking photos? — Guest: At sixteen I got a cheap second-hand camera for a school project, and I simply could not stop. — Host: Was it easy to become a professional? — Guest: Honestly, no. For three years I worked in a camera shop to pay my bills and took photos at weekends. Now I travel for magazines, which still amazes me.",
    "q": "Why did the guest work in a shop for three years?",
    "options": [
     "To pay for his daily costs",
     "To buy a better camera",
     "Because he loved the shop",
     "To finish a school project"
    ],
    "answer": 0,
    "explain": "他說在相機店工作是為了付生活費 to pay my bills；相機早在十六歲就有了。"
   },
   {
    "audio": "Teacher: Listen carefully, everyone. Friday's trip to the science centre leaves at eight sharp from the car park, not from the school gate. Bring a packed lunch, your student card and a waterproof jacket — the weather may change. We will be back around four. Mobile phones will stay in bags until lunchtime, I am afraid.",
    "q": "What are students asked not to do until lunchtime?",
    "options": [
     "Eat a packed lunch",
     "Use their student cards",
     "Wear waterproof jackets",
     "Use their phones"
    ],
    "answer": 3,
    "explain": "手機要留在袋子裡直到午餐時間；午餐、學生證與防水外套都是要求帶的。"
   },
   {
    "audio": "Man: Good afternoon, I am calling about the weekend job in your cafe. — Woman: Ah yes! Have you worked in a cafe before? — Man: Not in one, but I helped at my uncle's market stall for two summers. — Woman: That is fine. The job is from eight until two, Saturday and Sunday, and you would mainly serve at the tables and use the till. We can teach you the till on your first day.",
    "q": "What will the man learn on his first day?",
    "options": [
     "How to cook breakfast",
     "How to use the till",
     "How to run a market stall",
     "How to work until two o'clock"
    ],
    "answer": 1,
    "explain": "女士說第一天會教他使用收銀機 the till；市場經驗是過去的事。"
   },
   {
    "audio": "Girl: Hi, Marco, do you still meet your French exchange partner? — Marco: Yes, we talk every Tuesday after school, twenty minutes in French and twenty in English. — Girl: Nice! Where do you meet? — Marco: In the park usually, but when it rains we call each other online instead. — Girl: How do you remember new words? — Marco: We write the difficult ones in a shared notebook — well, a shared file really.",
    "q": "How long does each Tuesday meeting last?",
    "options": [
     "Twenty minutes",
     "Thirty minutes",
     "Forty minutes",
     "An hour"
    ],
    "answer": 2,
    "explain": "法語二十分加英語二十分，共四十分鐘；分開聽很容易只選二十分。"
   },
   {
    "audio": "Woman: I would like information about joining the fitness centre, please. — Man: Of course. Full membership costs 40 a month and gives you access to the pool, the gym and all classes. There is also a cheaper 25 plan, but that does not include the classes. — Woman: I mainly want the swimming pool and the Thursday yoga class. — Man: Then full membership is better value — the yoga class costs 10 per session without it.",
    "q": "What does the cheaper 25 plan not include?",
    "options": [
     "The gym",
     "The swimming pool",
     "The classes",
     "The changing rooms"
    ],
    "answer": 2,
    "explain": "較便宜方案不包含課程；泳池與健身房都可用，瑜伽課單買反而貴。"
   }
  ],
  "reading": [
   {
    "passage": "Hi Sandra, Sorry for the slow reply — we finally moved to Bristol last weekend! Our new flat is smaller than the old house, but the area is fantastic. There is a market two streets away and a huge park behind our building. I have already joined a badminton club near the river; training is on Wednesdays. Everything feels faster than our quiet town, but people here seem friendly. Please come and visit soon! Love, Amelia",
    "q": "What does Amelia think about Bristol?",
    "options": [
     "She misses her badminton club.",
     "It is a poor, unfriendly city.",
     "Some parts of it are already great.",
     "It is louder and smaller than her town."
    ],
    "answer": 2,
    "explain": "她稱讚區域 fantastic、環境好；只說整體步調快，但對新家整體是正面評價。"
   },
   {
    "passage": "When Ann started reading The Moon Stone, she expected a simple mystery. Instead, she found a story that never slows down. Three young cousins discover a strange garden behind their grandmother's house, and every chapter ends with a surprise. What Ann admires most, though, is the believable characters: even the grumpy neighbour has a good reason for being grumpy. She finished all 300 pages in a week and now recommends it to everyone in her book club.",
    "q": "What does Ann admire most about the book?",
    "options": [
     "Its mystery, which is quite simple",
     "Its realistic and believable characters",
     "Its long and slow early chapters",
     "Its clubhouse with a big garden"
    ],
    "answer": 1,
    "explain": "Ann 最佩服的是可信的角色塑造，連壞脾氣鄰居都有原因；簡單和緩慢都是她原本的期待而非讚美。"
   },
   {
    "passage": "NOTICE: New e-book service. From 1 June, all city library members can borrow up to five e-books or audio books at the same time, completely free. You will need your membership number, which is printed on your library card. Books return themselves after 21 days, so members never pay late fees. A free twenty-minute workshop explains the service every Saturday at ten o'clock, and full details are on the library website.",
    "q": "What do you need to use the new service?",
    "options": [
     "Twenty-one days of practice",
     "A twenty-minute workshop",
     "A website password",
     "Your library card number"
    ],
    "answer": 3,
    "explain": "公告指明需要會員卡上的會員號碼；工作坊只是選擇性說明會，不是必備條件。"
   },
   {
    "passage": "BLOG: Small Space, Big Harvest. When I moved into a flat with one grey balcony, I badly missed the garden I grew up with. So three years ago I started with two pots of tomatoes. Today my balcony holds more than twenty containers: strawberries, beans, even a little lemon tree. It costs surprisingly little, saves money at the market and takes only ten minutes of care a day. My advice? Start small, water before nine in the morning, and pick plants that suit your light.",
    "q": "Why did the writer start a balcony garden?",
    "options": [
     "Because she missed having a garden",
     "Because her neighbours suggested it",
     "To replace all her shopping",
     "To earn extra money each week"
    ],
    "answer": 0,
    "explain": "開頭就點出她很懷念以前的花園（badly missed the garden），這是起因；省錢只是附帶好處。"
   },
   {
    "passage": "SUMMER COOKING COURSE FOR TEENAGERS, Learning Kitchen Studio, 6-10 July, weekdays 4-6 p.m. Learn to cook five easy meals, plan a simple menu and shop like a professional. Price: 120, all food included. Bring only an apron and a plastic box for leftovers. Class size is a maximum of ten, so book early. To register, complete the form on our website by 25 June. Special offer: sign up with a friend in the same class and pay 100 each.",
    "q": "What must students do by 25 June?",
    "options": [
     "Choose a friend for the course",
     "Pay the special price of 100",
     "Complete the registration form",
     "Bring an apron to class"
    ],
    "answer": 2,
    "explain": "報名要在 6 月 25 日前填網站上的表格；圍裙是上課帶的，優惠價是結果而非期限任務。"
   },
   {
    "passage": "On the bus home, Nina reached into her bag for her phone and realised her wallet was gone. Her heart sank: inside it were her bus pass and all her pocket money. Then a quiet man across the aisle called out, Is this yours? Somebody had picked it up near the school gate and handed it in. Nina thanked him twice, embarrassed but deeply relieved. That evening she wrote in her diary: checked, held on tight, everyone careful is lucky.",
    "q": "How did Nina feel at the end of the story?",
    "options": [
     "Angry with the unknown thief",
     "Ashamed and yet relieved",
     "Bored with the slow bus ride",
     "Proud of her clever plan"
    ],
    "answer": 1,
    "explain": "文中直接寫出 embarrassed but deeply relieved；錢包被好心人撿到，所以最後是鬆了一口氣。"
   },
   {
    "passage": "Dear Class 9B, A quick change: your group will present the local history project next Wednesday, one day later than planned, because the hall is being used for exams on Tuesday. Each group has a maximum of ten minutes; posters are welcome but not compulsory. We will use Wednesday's usual lesson time, so no extra evening work is required. Please bring old photos or maps — either is fine. If your group has a problem with the new date, email me before Friday. Mr Diaz",
    "q": "When should a group email Mr Diaz?",
    "options": [
     "If they want to make a poster",
     "If they need more than ten minutes",
     "If they take old photos on Friday",
     "If they cannot present on Wednesday"
    ],
    "answer": 3,
    "explain": "只有在新日期有問題時才需在週五前來信；海報和十分鐘限制都不是寫信的理由。"
   },
   {
    "passage": "Most teenagers know they should sleep around nine hours a night. Surprisingly, research shows that regularity matters nearly as much as length: going to bed and waking up at the same time, even at weekends, trains your body clock. Screens are the biggest enemy, because bright light tricks the brain into staying awake, so experts suggest stopping scrolling half an hour before bed. Exercise helps too, although training hard late in the evening may have the opposite effect.",
    "q": "Why should screens be avoided before bedtime?",
    "options": [
     "Their bright light keeps the brain awake",
     "They train the body clock to change",
     "They make scrolling a habit that wastes sleep",
     "They stop people from doing hard exercise"
    ],
    "answer": 0,
    "explain": "文章指出亮光令大腦以為還要清醒（tricks the brain into staying awake），這是原因所在。"
   },
   {
    "passage": "We visited Invisible Forces at the City Science Museum last weekend, and I would recommend it to families with children aged eight or older. The exhibition explains magnetism and air pressure through hands-on games rather than long signs, which keeps visitors busy instead of bored. My favourite was the wind tunnel, where you test paper aeroplanes; my little brother adored the magnet wall. The only real weakness is that it gets very crowded after two o'clock, so go early. Tickets cost nine euros for under-sixteens.",
    "q": "What is the main disadvantage of the exhibition?",
    "options": [
     "The explanation signs are too long",
     "It is very busy after two o'clock",
     "The hands-on games are rather boring",
     "The tickets cost nine euros only"
    ],
    "answer": 1,
    "explain": "評論點出唯一缺點是兩點後人潮擁挤；動手遊戲和短標語反而是優點。"
   },
   {
    "passage": "Hi Rosa, Guess what — I am going on a two-day hiking trip in the northern hills with my classmates! We will sleep in small wooden cabins, so no tents are needed, but we must carry all our own food and water for the whole trip. My biggest worry is my old trainers: the letter says we need proper boots, and mine leak. I found a second-hand pair for twenty euros, and they look almost new. I will send you photos from the top! Ines",
    "q": "What is Ines's problem?",
    "options": [
     "She cannot carry food for two days.",
     "The wooden cabins are already full.",
     "She has no proper boots for hiking.",
     "She lost her second-hand trainers."
    ],
    "answer": 2,
    "explain": "她的煩惱是舊運動鞋會漏水、缺乏正式的登山靴；其他選項皆與信中事實不符。"
   }
  ]
 },
 "fce": {
  "listening": [
   {
    "audio": "Interviewer: Professor Hale, your study followed five hundred students taking online courses. — Professor: Yes, and the results surprised us. Students often believe online classes save time, but in fact they needed about the same hours as classroom learners. What really differed was flexibility: most students studied late in the evening, when their minds were tired. However, the students who messaged their teachers regularly scored far higher than those who worked alone. Video quality, interestingly, made almost no difference at all.",
    "q": "What surprised the professor's team?",
    "options": [
     "Students studied fewer hours online",
     "Online students scored lower overall",
     "Regular contact with teachers improved results",
     "Video quality affected learning greatly"
    ],
    "answer": 2,
    "explain": "教授說定期向老師訊息提問的學生成績明顯較高，這是超出預期的發現；時數其實相同，影片品質則幾乎沒有影響。"
   },
   {
    "audio": "Presenter: Councillor Ortiz, the city has been criticised recently for its air quality. — Councillor: It is true that the readings near the ring road are poor. Our first step, starting in March, is to make the whole bus fleet electric. Some people have suggested special charging roads for cars, but the evidence from other cities is disappointing. What has actually worked well already is the school street programme: closing the roads outside schools at drop-off time cut pollution there by a third, and parents have been very supportive.",
    "q": "Which measure has already reduced pollution?",
    "options": [
     "Closing roads outside schools",
     "Making all buses electric",
     "Building charging roads for cars",
     "Banning cars from the ring road"
    ],
    "answer": 0,
    "explain": "校門口街道在上下學時段封路已讓污染減少三分之一；電動公車三月才開始，充電道路則效果不佳。"
   },
   {
    "audio": "Man: People imagine journalism is all about dramatic events, but my week is mostly routine. I cover the local council, the courts and, twice a month, crime. The hardest stories are not the dramatic ones — they are the slow ones, like hospital waiting times, which take weeks of phone calls before anyone will talk to you. Young reporters often ask me which camera to buy. I tell them a phone is fine; what you really need is patience, because most people refuse to speak at first, and the story only appears after the fifth attempt.",
    "q": "What does the speaker say a young journalist really needs?",
    "options": [
     "An expensive camera",
     "A talent for drama",
     "A car for crime stories",
     "Patience"
    ],
    "answer": 3,
    "explain": "記者明說手機拍照就夠了，真正需要的是耐心，因為故事往往在第五次嘗試後才出現。"
   },
   {
    "audio": "Announcer: Welcome to tonight's festival information. The wall painting competition in Fabric Lane finishes one hour earlier than advertised, at five, because of the evening market. The guided walking tours are fully booked, but a second guide will lead an extra tour at six from the fountain — no booking needed. The music stage will move indoors to the old warehouse if it rains, and tonight's street food stalls near the bridge stay open until midnight. Please remember the lanes are closed to all traffic, including bicycles.",
    "q": "What can visitors do if they want a guided tour?",
    "options": [
     "Book a place online quickly",
     "Pay extra at the evening market",
     "Enter the painting competition instead",
     "Join the extra tour at six from the fountain"
    ],
    "answer": 3,
    "explain": "一般導覽已額滿，但六點在噴泉集合有加開一場，不需預約；其餘選項都與導覽無關。"
   },
   {
    "audio": "Presenter: Dana, you have worked from home for five years. What do people get wrong about it? — Dana: That it must be lonely. In my experience, loneliness comes from poor habits, not from the kitchen table. I know people who never leave the house and feel terrible; I cycle to a shared office two mornings a week. The real danger is quieter: work slowly spreads across your whole day, so answering messages at eleven at night starts to feel normal. My rule is simple — at six o'clock the laptop closes, and the phone goes downstairs.",
    "q": "What does Dana say is the real danger of working from home?",
    "options": [
     "A noisy kitchen table",
     "Work spreading across the whole day",
     "Terrible internet connections",
     "Cycling to a shared office"
    ],
    "answer": 1,
    "explain": "她指出真正的危險是工作悄悄占滿整天，深夜回訊息變成常態；孤獨感來自壞習慣，可以靠外出解決。"
   },
   {
    "audio": "Interviewer: Your documentary Salt and Steel follows two fishing families for a year. Why that subject? — Director: Because the story chose me, really. I filmed my first winter there for a different project, but the families were so open that I stayed. People expect a sad film about dying industries. It is partly that, but what surprises audiences is the humour — those boats are full of jokes. We filmed three hundred hours and used ninety minutes. The hardest choice was leaving out the storm scene; it was dramatic, but it made the film about one event instead of two years of ordinary courage.",
    "q": "What does the director say about her film?",
    "options": [
     "It centres on one big storm",
     "It hides the humour of fishing life",
     "She cut a dramatic scene on purpose",
     "She filmed it entirely with the families' cameras"
    ],
    "answer": 2,
    "explain": "她說刪掉暴風雨場面是最難的決定，因為那會讓整部片只圍繞單一事件；幽默反而是片中的意外亮點。"
   },
   {
    "audio": "Presenter: A reminder for tomorrow's beach clean-up with the Green Shore volunteers. We meet at eight by the lifeguard tower, not the car park, and we finish at midday with a picnic for everyone. Gloves and bags are provided; please bring your own water bottle. Two safety rules: never touch needles or oil containers — report them to a team leader — and if you find anything valuable, hand it in at the police tent on the promenade. Children under twelve must stay with an adult at all times.",
    "q": "What should volunteers do with valuable objects they find?",
    "options": [
     "Hand them in at the police tent",
     "Put them in a labelled bag",
     "Leave them where they are",
     "Take them to a team leader"
    ],
    "answer": 0,
    "explain": "貴重物品要送到海濱的警察帳篷；針筒和油桶才是報告給隊長，兩者不可混淆。"
   },
   {
    "audio": "Man: Let me finish with practical advice about phones and attention. First, silence is not enough — a phone lying face down still pulls at your attention, so distance is the cure: leave it in another room while you study. Second, turn off every notification except genuine calls from family. Third, do not fill every quiet moment with a screen; boredom is where your brain processes what you have learned. And finally, the students with the best concentration in my research did something unusual — they deleted, rather than limited, the apps that cost them the most time.",
    "q": "What does the speaker recommend doing with the most time-consuming apps?",
    "options": [
     "Restricting them to evenings",
     "Keeping their notifications on",
     "Using them only when bored",
     "Deleting them completely"
    ],
    "answer": 3,
    "explain": "講者說專注力最好的學生是直接刪除最耗時間的 app，而不是設限使用；其餘建議分別談距離、通知和無聊。"
   },
   {
    "audio": "Interviewer: Rosa, you translate novels from Spanish into English. Is machine translation a threat? — Rosa: It is a wonderful tool for shopping websites, and for a rough draft I sometimes use it myself. But a novel is not a list of sentences. Humour is the hardest part: a joke that lands perfectly in one language often dies quietly in another, and rebuilding it can take a whole afternoon. What machines cannot yet feel is rhythm — whether a paragraph sounds heavy or light. My advice to young translators is unromantic: learn to edit yourself without mercy, because the first version is never the book.",
    "q": "What does Rosa find hardest to translate?",
    "options": [
     "Long technical descriptions",
     "Shopping website texts",
     "Humour that works in both languages",
     "Lists of famous place names"
    ],
    "answer": 2,
    "explain": "她明說幽默最難，一個笑話換了語言常常失效，重建要花整個下午；粗稿反而可借助機器。"
   },
   {
    "audio": "Interviewer: Leo, your language app has two million users. What advice do you give to new app builders? — Leo: Start smaller than you want to. Beginners usually try to build a perfect product and spend two years hiding in a garage while their enthusiasm dies. My first version had three buttons and crashed constantly — but one hundred early users told me what mattered, and their complaints became my roadmap. The money followed much later. Another thing: download numbers feel wonderful, but they mean almost nothing; the figure that keeps an app alive is how many people come back the next morning.",
    "q": "What does Leo advise beginners to avoid?",
    "options": [
     "Waiting until the product is perfect",
     "Talking to early users",
     "Checking download numbers",
     "Starting with only three buttons"
    ],
    "answer": 0,
    "explain": "他勸新手不要等產品完美才推出；他的第一版只有三個按鈕，早期用戶的抱怨反而成了藍圖。"
   }
  ],
  "reading": [
   {
    "passage": "Last Sunday, Oakfield became the first city in the region to close its centre to cars for a whole day. I walked the length of King Street, which is normally a river of engines, and heard birdsong for the first time in years. Cafes moved their tables onto the pavement, and a retired teacher drew portraits of passing cyclists in chalk. Not everyone was delighted: two shop owners complained that delivery lorries could not reach them after midday, and a taxi driver called the experiment a festival for the fit. Still, the council reports that footfall in the pedestrian zone was forty per cent higher than on an ordinary Sunday — and a surprising number of people asked when it will happen again.",
    "q": "What is the writer's overall impression of the car-free day?",
    "options": [
     "It succeeded only because of the cafes",
     "It disappointed shoppers and cyclists alike",
     "It proved the city needs more delivery lorries",
     "It worked well and attracted real public interest"
    ],
    "answer": 3,
    "explain": "整體基調是成功：人潮比平常多四成，且許多人期待再辦；抱怨只來自少數商家與計程車司機。"
   },
   {
    "passage": "After my third phone upgrade in two years, I realised I was using a very expensive device mainly to scroll through other people's breakfasts. So last January I tried digital minimalism: thirty days with no social media, no streaming and only essential messages. The first week was genuinely hard — my hand kept reaching for a phone that was not there. But by week two, I was reading print novels again, sleeping better and actually calling old friends. When the month ended, I reinstalled just two apps and set strict limits. Six months later, my screen time has fallen from five hours a day to ninety minutes, and I cannot name a single thing I truly miss.",
    "q": "What does the writer say about the thirty-day experiment?",
    "options": [
     "It felt easy from the very first day",
     "It clearly changed her everyday habits",
     "It replaced all her old apps straight away",
     "It only worked until the month finished"
    ],
    "answer": 1,
    "explain": "她恢復閱讀、睡得更好、重新聯絡朋友，半年後螢幕時間銳減，可見習慣確實改變；第一週其實很難熬。"
   },
   {
    "passage": "Marta Vidal spent nine years as an accountant before quitting to train as a nurse. People assume I hated numbers, she laughs, but I was good at my job. What I could not accept was that I cared more about my spreadsheets than about anyone in them. Her decision followed a hospital stay: a nurse named Elena worked a double shift and still found time to make her grandmother laugh. I remember thinking, that is a life. The switch cost her three years of study and most of her savings, and her salary actually fell. Yet she says she has never once regretted it — Monday mornings are simply different now.",
    "q": "Why did Marta change careers?",
    "options": [
     "She wanted work centred on people, not spreadsheets",
     "She was never good at accountancy",
     "A nurse offered her a job during a shift",
     "Nursing paid more than her old salary"
    ],
    "answer": 0,
    "explain": "她說無法接受自己關心試算表勝過其中的人，醫院那段經歷讓她決定改行；薪資其實不升反降。"
   },
   {
    "passage": "Salt and Steel could easily have been another gloomy documentary about dying coastal industries. Director Ines Moreau, however, spent a full year with two fishing families, and their daily humour lifts the film: the boats may be cold, but the jokes never are. Moreau has admitted cutting the dramatic storm footage, and the decision proves inspired — without one spectacular crisis, the film becomes a patient study of courage expressed in routine: mending nets, sharing coffee, calling home. The hand-held camera occasionally wobbles distractingly, and viewers expecting a lecture on fishing quotas will search in vain. But as a portrait of a way of life measured in seasons, it is quietly magnificent.",
    "q": "What does the reviewer praise most about the film?",
    "options": [
     "Its exciting storm sequence",
     "Its clear explanations of fishing quotas",
     "Its patient portrait built from daily routine",
     "Its steady and professional camera work"
    ],
    "answer": 2,
    "explain": "評論認為刪去暴風雨後，影片以日常細節耐心呈現勇氣，是它最出色的地方；鏡頭搖晃反而是小缺點。"
   },
   {
    "passage": "A two-year study of three thousand app learners has produced results that the industry will not enjoy advertising. Learners who used a popular language app for fifteen minutes daily improved their word recognition impressively — but their speaking barely moved at all. The reason, researchers argue, is that tapping multiple-choice options never forces you to produce sentences under pressure. The clearest gains appeared among users who paired the app with a weekly conversation partner, even an online one; their fluency grew roughly twice as fast. Significantly, motivation mattered more than the app's clever games: learners with a concrete goal, such as a planned trip, stayed the course long after the novelty had worn off.",
    "q": "According to the study, which learners make the fastest progress?",
    "options": [
     "Those who enjoy the app's clever games",
     "Those who combine the app with conversation practice",
     "Those who give the app extra daily minutes",
     "Those who work in the app industry"
    ],
    "answer": 1,
    "explain": "研究顯示搭配每週會話練習的學習者流利度成長約兩倍；只點選題的學生單字進步但口說幾乎不動。"
   },
   {
    "passage": "The Night Shift, at the Harbour Gallery, collects photographs taken between midnight and dawn in twelve world cities. Curator Daniel Osei spent four years earning his subjects' trust before lifting a camera, and it shows: the security guard, the fish seller and the night nurse radiate none of the self-consciousness that ruins so much documentary work. Several images were shot on ordinary phones, which has divided the critics but is entirely convincing here. My one complaint is the catalogue — the print is so small that the photographers' own words, often the most moving element, are almost unreadable. Try to attend the evening opening: several of the subjects themselves will be there, answering questions between eight and ten.",
    "q": "What criticism does the reviewer make?",
    "options": [
     "The photographers never earned their subjects' trust",
     "The subjects look uncomfortably self-conscious",
     "Several images were shot on ordinary phones",
     "The catalogue text is too small to read"
    ],
    "answer": 3,
    "explain": "評論唯一的抱怨是圖錄字體太小，攝影者本人的文字幾乎讀不到；以手機拍攝反而被認為全然可信。"
   },
   {
    "passage": "Elio started as a kitchen apprentice at sixteen, peeling potatoes for a chef famous for shouting. The first month was torture: he burned three omelettes, cut his thumb and cried twice in the cold store. But he noticed that Chef Ravelli always stayed an extra hour after closing, testing sauces nobody had complained about. One night, Elio stayed too, silently tasting beside him. The old man grunted, handed him a spoon, and said that ten years of peeling vegetables teaches nothing, but tasting everything teaches everything. Elio now runs his own small restaurant and keeps that first spoon hanging above the door. Customers believe it is a charm for luck — and in a way, they are right.",
    "q": "What did Elio learn from Chef Ravelli?",
    "options": [
     "Customer complaints should always be ignored",
     "Longer working hours rebuild a kitchen",
     "Tasting everything teaches more than routine tasks",
     "A good chef must be famous for shouting"
    ],
    "answer": 1,
    "explain": "主廚正是示範了打烊後留下試醬，並告訴他品嚐一切比例行削菜更有價值；愛吼的名聲與加班時數都不是重點。"
   },
   {
    "passage": "Professional gamers are often accused of wasting their youth, yet research into complex strategy games tells a more interesting story. In one experiment, a hundred university students played a demanding city-building game for ten weeks, while a control group played a simple puzzle game. Only the strategy players improved significantly in tests of planning under pressure and flexible problem-solving. Brain imaging showed stronger activity in the prefrontal cortex, the region responsible for weighing long-term costs against short-term gains. The researchers are nevertheless careful: gaming did not make the volunteers more intelligent overall, and nine hours a day produced diminishing returns. Strategy, it seems, is a skill — not a shortcut.",
    "q": "What do the researchers conclude about strategy games?",
    "options": [
     "They raise overall intelligence considerably",
     "Nine hours of daily play brings the greatest benefit",
     "They train specific planning skills, not general intelligence",
     "Simple puzzle games exercise the prefrontal cortex"
    ],
    "answer": 2,
    "explain": "研究者的結論是策略遊戲訓練特定規劃技巧而非整體智力，玩太久效益遞減；簡單益智遊戲沒有同樣效果。"
   },
   {
    "passage": "Dear Editor, Your coverage of plastic-free supermarkets deserves one correction. Last week you wrote that shoppers do not want to bring their own containers. Having run a zero-waste section in a small grocery for eighteen months, I can report the opposite: the container scheme is popular with customers of all ages, and our sales have risen. The real barrier is not shoppers' unwillingness but suppliers' packaging contracts, which punish small shops that change. Three of my wholesalers quietly refused to deliver unpackaged goods, and one admitted this openly. Change will come when supermarkets, not customers, are asked to sign different contracts. Meanwhile, please stop suggesting that ordinary shoppers are the problem. — Helena Ruiz",
    "q": "What is Helena's main argument?",
    "options": [
     "Plastic-free schemes displease older customers",
     "Her packaging contracts are unfair to wholesalers",
     "The main obstacle lies with suppliers, not shoppers",
     "The editor should stop covering supermarkets"
    ],
    "answer": 2,
    "explain": "她主張真正的阻力是供應商的包裝合約，而非消費者不願自備容器；她的實務經驗恰好相反，銷售還成長了。"
   },
   {
    "passage": "Three years ago, I dropped out of a law degree halfway through my second year. It was not the workload — it was the slow discovery that I had chosen the course to please my parents. I failed two exams, hid it badly, and finally sat in a campus counsellor's office admitting that I did not want to be a lawyer. Retaking an entrance exam at twenty-one felt humiliating; my friends were already choosing offices and suits. But last June I qualified as a software engineer, and my only real regret is the two years I spent protecting a decision instead of changing it. If your course feels wrong for a whole year, that is information — use it.",
    "q": "Why did the writer leave the law course?",
    "options": [
     "She had chosen it to please her parents",
     "The workload was far too heavy",
     "She had already failed her software exams",
     "The campus counsellor told her to quit university"
    ],
    "answer": 0,
    "explain": "她發現選讀法律只是為了讓父母滿意，這才是退學的真正原因；輔導室是她說出心聲的地方，並非建議她退學。"
   }
  ]
 }
};

var EXAM_SPEAKING = {
 "toeic": [
  {
   "type": "repeat",
   "title": "跟讀：請對方回電",
   "sentence": "Please call me back before three this afternoon.",
   "sentenceZh": "請在下午三點前回電給我。"
  },
  {
   "type": "repeat",
   "title": "跟讀：請求寄送報告",
   "sentence": "Could you send me the report by tomorrow morning?",
   "sentenceZh": "麻煩你明早之前把報告寄給我嗎？"
  },
  {
   "type": "repeat",
   "title": "跟讀：產品完成時間",
   "sentence": "The new product will be ready next month.",
   "sentenceZh": "新產品下個月就會完成。"
  },
  {
   "type": "repeat",
   "title": "跟讀：樂在工作",
   "sentence": "I really enjoy working with this great team.",
   "sentenceZh": "我非常喜歡和這個很棒的團隊一起工作。"
  },
  {
   "type": "answer",
   "title": "回答問題：自我介紹工作內容",
   "seconds": 30,
   "promptEn": "Please introduce yourself and describe your job or your daily work. What do you usually do in a day?",
   "promptZh": "請介紹你自己，並描述你的工作內容或一天通常會做的事。試著把 30 秒說滿，說完工作內容後，可以再補充你最喜歡工作的哪一部分。",
   "patterns": [
    "I work for...",
    "Every day, I ...",
    "I am responsible for...",
    "My favorite part is..."
   ],
   "sample": "My name is Cindy, and I work for a small trading company in Taipei. Every day, I check emails in the morning and talk with customers on the phone. I am responsible for taking orders and sending them to our factory. Sometimes I also make short PowerPoint slides for our team meetings. My favorite part is helping customers, because they often say thank you. I am still learning English, but I use it in every email."
  },
  {
   "type": "answer",
   "title": "回答問題：描述一項產品",
   "seconds": 30,
   "promptEn": "Please describe one product from your company or a product you like. What is it, and why is it good?",
   "promptZh": "請描述你公司的一項產品，或你很喜歡的一項產品。試著說滿 30 秒，可以用它的顏色、價格、好用在哪裡來加分。",
   "patterns": [
    "I would like to talk about...",
    "It is made of...",
    "The best thing about it is...",
    "I use it almost every day."
   ],
   "sample": "I would like to talk about my thermos bottle. It is blue and made of steel, and it holds five hundred milliliters of water. The best thing about it is that tea stays hot for six hours, even in winter. It is not expensive, only about six hundred dollars. I take it to the office almost every day, so I never buy plastic bottles. My coworkers liked it, and now three of them have the same one."
  },
  {
   "type": "answer",
   "title": "回答問題：報告你的行程",
   "seconds": 30,
   "promptEn": "Please describe your plans for this weekend or your next business trip. Where will you go, and what will you do?",
   "promptZh": "請描述你這個週末或下次出差行程的計畫。試著說滿 30 秒，用未來式說出時間和地點，最後加上你的心情。",
   "patterns": [
    "This weekend, I am going to...",
    "First, I will ..., and then...",
    "I need to leave by...",
    "I am really excited about..."
   ],
   "sample": "This weekend, I am going to Kaohsiung for a short business trip. On Saturday morning, I will take the high-speed train and visit one of our customers in the afternoon. First, I will show him our new catalog, and then we will have dinner together. I need to leave home by seven, because the train leaves at half past eight. I am also going to walk by the river at night. I am really excited about this trip."
  },
  {
   "type": "answer",
   "title": "回答問題：接聽電話禮儀",
   "seconds": 30,
   "promptEn": "Imagine you answer the phone at your office. What would you say first, and how can you be polite to the caller?",
   "promptZh": "如果你在辦公室接起一通電話，你會先說什麼？要怎麼對來電者有禮貌？試著說滿 30 秒，可以舉一個例子。",
   "patterns": [
    "When I answer the phone, I say...",
    "I always try to speak...",
    "If I do not know the answer, I ...",
    "Good phone manners are..."
   ],
   "sample": "When I answer the phone at the office, I first say hello, the name of the company, and my own name, and then I ask how I can help. I always try to smile, because people can hear a smile in my voice. If I do not know the answer, I politely say I will check and call back in ten minutes. If the caller speaks too fast, I kindly ask him to repeat. Good phone manners make customers feel welcome."
  }
 ],
 "ket": [
  {
   "type": "repeat",
   "title": "跟讀：上學路上",
   "sentence": "I usually walk to school with my sister every morning.",
   "sentenceZh": "我通常每天早上和妹妹一起走路去上學。"
  },
  {
   "type": "repeat",
   "title": "跟讀：圖書館的書",
   "sentence": "There are three interesting books on the table in our school library.",
   "sentenceZh": "我們學校圖書館的桌子上放著三本有趣的書。"
  },
  {
   "type": "answer",
   "title": "回答問題：課後時光",
   "seconds": 30,
   "promptEn": "What do you like doing after school?",
   "promptZh": "介紹你放學後最喜歡做的事：做什麼、和誰一起、為什麼喜歡。句型說不完沒關係，勇敢說滿 30 秒！",
   "patterns": [
    "After school, I usually ...",
    "I like ... best because ...",
    "Sometimes I also ... with ...",
    "It is really fun because ..."
   ],
   "sample": "After school, I usually play football with my friends in the park near my house. We walk there together and play for about an hour. Sometimes I also read comic books at home, especially when it rains. I like football best because it is really fun, and I feel strong and happy after playing with my team."
  },
  {
   "type": "answer",
   "title": "回答問題：我的家人",
   "seconds": 30,
   "promptEn": "Can you tell me about your family?",
   "promptZh": "介紹家裡有誰、你最喜歡的人、你們常一起做什麼。慢慢說清楚，說滿 30 秒！",
   "patterns": [
    "There are ... people in my family: ...",
    "My favourite person is ... because ...",
    "At weekends, we often ... together.",
    "We also like to ..."
   ],
   "sample": "There are five people in my family: my dad, my mum, my brother Leo, my grandmother and me. My grandmother is my favourite person because she tells us exciting stories about the old days. At weekends, we often cook lunch together, and I help her make noodles. We also like riding our bikes by the river, which is our favourite family time."
  },
  {
   "type": "answer",
   "title": "回答問題：最愛的食物",
   "seconds": 30,
   "promptEn": "What is your favourite food? Why do you like it?",
   "promptZh": "說出你最喜歡的食物、誰做的或在哪裡吃、味道和感覺。補充小例子可以說得更久！",
   "patterns": [
    "My favourite food is ...",
    "My mum or dad makes ... every ...",
    "It tastes ..., and it smells ...",
    "I always order it when ..."
   ],
   "sample": "My favourite food is fried noodles with chicken and vegetables. My dad makes them every Friday evening, and the kitchen smells wonderful. The noodles taste a little salty and sweet at the same time, and I love that. I always order them when we eat out, but Dad's noodles are still the best in the world for me."
  },
  {
   "type": "answer",
   "title": "回答問題：週末生活",
   "seconds": 30,
   "promptEn": "What do you usually do at the weekend?",
   "promptZh": "用星期六、星期天的順序介紹你的週末，多做一點細節，說滿 30 秒！",
   "patterns": [
    "At the weekend, I usually ...",
    "On Saturday morning, ...",
    "In the afternoon, ... with ...",
    "On Sunday, I ... first, and then ..."
   ],
   "sample": "At the weekend, I usually get up late and have a big breakfast with my family. On Saturday morning, I clean my room and play games with my brother. In the afternoon, we often go to the park or visit my grandmother. On Sunday, I do my homework first, and then I have free time to ride my bike."
  }
 ],
 "pet": [
  {
   "type": "repeat",
   "title": "跟讀：夏日航行",
   "sentence": "Last summer my cousins and I spent a full week sailing near a little island.",
   "sentenceZh": "去年夏天，我和表兄妹們在一座小島附近整整航行了一個星期。"
  },
  {
   "type": "repeat",
   "title": "跟讀：週六志工",
   "sentence": "The city sports centre is looking for volunteers to help at the running club every Saturday.",
   "sentenceZh": "市立運動中心正在徵求每個星期六到跑步社團協助的志工。"
  },
  {
   "type": "answer",
   "title": "回答問題：我住的地方",
   "seconds": 30,
   "promptEn": "Tell me about where you live and what you like about it.",
   "promptZh": "描述你住的地區：位置、最好的地方、還有什麼設施，也可以提一個小缺點再轉正。說滿 30 秒！",
   "patterns": [
    "I live in a neighbourhood called ...",
    "The best thing about it is ...",
    "There is also a ... where people ...",
    "The only problem is ..., but ..."
   ],
   "sample": "I live in a neighbourhood called Old Bridge, about twenty minutes from the city centre. The best thing about it is the market on the main square, where you can buy fresh fruit and chat with everyone. There is also a small library and a park with a river running through it. The only problem is the traffic in the mornings, but it is still a friendly place, and I really enjoy living there."
  },
  {
   "type": "answer",
   "title": "回答問題：自由時間",
   "seconds": 30,
   "promptEn": "What do you enjoy doing in your free time?",
   "promptZh": "介紹你的興趣：做多久了、通常做什麼、最享受的部分，並說一句未來想嘗試的挑戰。說滿 30 秒！",
   "patterns": [
    "In my free time, I ...",
    "I have been ... for about ...",
    "What I enjoy most is ...",
    "Next year, I would like to ..."
   ],
   "sample": "In my free time, I belong to a photography club at school. I have been taking photos for about two years, mostly people and old buildings. What I enjoy most is walking around with friends at the weekend, finding unusual corners of the city and catching the morning light. It keeps me patient and creative. Next year, I would like to try a summer workshop and learn to use a better lens."
  },
  {
   "type": "answer",
   "title": "回答問題：重要的人",
   "seconds": 30,
   "promptEn": "Tell me about a person who is important to you.",
   "promptZh": "說出這位重要的人是誰、你們認識多久、常一起做什麼、他或她給你的影響。說滿 30 秒！",
   "patterns": [
    "My best friend is ..., and we have known each other since ...",
    "We usually ... together, especially ...",
    "He or she is the kind of person who ...",
    "Because of ..., I ..."
   ],
   "sample": "My best friend is Julia, and we have known each other since primary school — she was the first person to talk to me on my first day. We usually cycle to the lake together, especially in summer, and we love the same silly films. She is the kind of person who listens carefully and never judges anyone. Because of her, I joined the drama club, and that changed a lot for me."
  },
  {
   "type": "answer",
   "title": "回答問題：假期計畫",
   "seconds": 30,
   "promptEn": "What are your plans for the next school holiday?",
   "promptZh": "說明地點、和誰去、打算做的兩件事，以及假期前的準備。說滿 30 秒！",
   "patterns": [
    "During the next holiday, I am going to ...",
    "I plan to ... with ..., because ...",
    "I also want to spend some time ...",
    "After the holiday, I will ..."
   ],
   "sample": "During the next holiday, I am going to visit my aunt in the north of the country for two weeks. I plan to help her in her small cafe, because she is opening a new room and needs extra hands. I also want to spend some time walking in the hills nearby — she says the views are fantastic. After the holiday, I will start a new volleyball season, so I need to get fit first."
  }
 ],
 "fce": [
  {
   "type": "repeat",
   "title": "跟讀：少一點滑，多一點生活",
   "sentence": "In my opinion, spending less time on social media gives you more energy for the people around you.",
   "sentenceZh": "我認為，少花一點時間在社群媒體上，會讓你有更多心力留給身邊的人。"
  },
  {
   "type": "repeat",
   "title": "跟讀：每天一小步",
   "sentence": "The most effective way to learn a language is to practise a little every single day.",
   "sentenceZh": "學語言最有效的方法，就是每天練習一點點。"
  },
  {
   "type": "answer",
   "title": "回答問題：社群媒體",
   "seconds": 30,
   "promptEn": "Do you think social media does more good than harm? Why?",
   "promptZh": "說出你的立場、社群媒體對你生活的一個好處和一個壞處，並用小例子支持論點。說滿 30 秒！",
   "patterns": [
    "In my opinion, ..., as long as ...",
    "It helps me ... when ...",
    "The harm is real, though: ...",
    "My rule is simple — ... never just ..."
   ],
   "sample": "I believe social media brings more good than harm, as long as we control it instead of letting it control us. It helps me keep in touch with my cousins abroad, and our class group saved hours when we organised the science fair. The harm is real, though: endless scrolling eats whole evenings, and people start comparing their ordinary days with other people's highlights. My rule is simple — I open it to talk to people or to learn something, never just to fill silence. Used that way, it connects rather than replaces real life, and that difference is exactly what matters."
  },
  {
   "type": "answer",
   "title": "回答問題：群組學習",
   "seconds": 30,
   "promptEn": "Some students prefer studying in groups. What is your opinion?",
   "promptZh": "說出你偏好的學習方式、群組學習的一個明確優點和一個風險，並描述你們讓小組有效運作的方法。說滿 30 秒！",
   "patterns": [
    "Studying in a group works for me, although ...",
    "Explaining forces you to ..., and that is the real magic",
    "The risk is that ..., so we ...",
    "Structure plus friendship is ..."
   ],
   "sample": "Studying in a group works brilliantly for me, although it really depends on the group. When we prepared for the biology exam, each person explained one topic, and I still remember the digestive system because I had to teach it. Explaining forces you to understand; that is the real magic. Groups also rescue you when you get stuck on a problem at midnight. The risk is that sessions drift into gossip, so we always agree on a goal at the start — three chapters, one hour, phones in a drawer. Afterwards we reward ourselves with pizza. Structure plus friendship is the combination that works."
  },
  {
   "type": "answer",
   "title": "回答問題：城市綠地",
   "seconds": 30,
   "promptEn": "Why are parks and green spaces important in a city?",
   "promptZh": "從環境、健康與人際三個角度說明綠地的重要，並提出一個你想在自己城市增加的綠地想法。說滿 30 秒！",
   "patterns": [
    "Green spaces are essential because ...",
    "The social effect matters too: ...",
    "Doctors even prescribe ...",
    "If I could change one thing, I would ..."
   ],
   "sample": "Green spaces are essential for a healthy city, and I notice it every time I cycle home through our riverside park. Trees cool the streets in summer, and the grass absorbs rain, so there is less flooding after storms. The social effect matters too: the park is where pensioners play chess, teenagers rehearse dances and strangers end up chatting about their dogs. Our doctors even prescribe walks for mild depression now. A city without parks is merely efficient; with parks, it becomes a place worth living in. If I could change one thing about my town, I would add a small green square to every neighbourhood."
  },
  {
   "type": "answer",
   "title": "回答問題：語言學習",
   "seconds": 30,
   "promptEn": "Is it better to learn a language with an app or with a teacher?",
   "promptZh": "比較兩種方式的優缺點，說出你偏好的組合，並用你自己的語言學習經驗當例子。說滿 30 秒！",
   "patterns": [
    "For me, the ideal is ... because ...",
    "Apps are wonderful for ..., but ...",
    "My ... teacher does exactly that, and ...",
    "So my answer is: ... first, then ..."
   ],
   "sample": "For me, the ideal is a teacher supported by an app, because each one fixes the other's weakness. Apps are wonderful for drilling vocabulary on the bus, and they never get tired of repeating. But an app cannot correct your pronunciation kindly, notice when you are confused, or push a shy student to complete a full sentence. My French teacher does exactly that, and our weekly conversation is where everything finally clicks together. So my answer is: start with an app for the boring daily miles, then add a real person as soon as possible — after all, language exists between humans, not inside a screen."
  }
 ]
};

var EXAM_WRITING = {
 "toeic": [
  {
   "title": "寫作：回覆客戶的信",
   "target": [
    60,
    100
   ],
   "zh": "一位客戶寫信來說，他上週訂購的杯子送達時有兩個破了。請寫一封回信：為造成不便道歉、說明你會寄兩個新杯子補寄給他、並請他把破損杯子的照片傳給你參考。",
   "en": "A customer has written to say that two cups in his order arrived broken last week. Reply to his email: apologize for the problem, tell him that you will send two new cups today, and ask him to send you photos of the broken cups.",
   "words": [
    "apologize",
    "arrive broken",
    "send two new cups",
    "photos",
    "again",
    "sincerely"
   ],
   "patterns": [
    "I am very sorry that...",
    "To fix the problem, we will...",
    "Could you please send us...?",
    "Thank you for your patience."
   ],
   "sample": "Dear Mr. Torres, Thank you for telling us about your order. I am very sorry that two cups arrived broken last week. To fix the problem, we will send two new cups today by express delivery, so you will receive them within two days. Could you please send us a few photos of the broken cups? They will help us check our packing team and stop this problem from happening again. Thank you for your patience, and we hope to serve you better in the future. Sincerely, Karen Chen, Customer Service",
   "note": "開頭先道歉、中段講清楚解決方法，結尾表達感謝，是最標準的客訴回信三段式，切記語氣要友善。"
  },
  {
   "title": "寫作：向主管請假",
   "target": [
    60,
    100
   ],
   "zh": "你下星期四要看牙醫，需要請一天假。請寫一封短信給你的主管：說明請假原因、請假日期、你會事先把工作完成或交代給同事，並表示願意隨時用手機回覆緊急問題。",
   "en": "You need to see the dentist next Thursday and would like to take one day off. Write a short email to your manager: explain why you need the day off, give the date, say that you will finish your work early or ask a coworker to cover for you, and offer to answer urgent questions by phone.",
   "words": [
    "take one day off",
    "dentist",
    "next Thursday",
    "finish my work",
    "coworker",
    "urgent"
   ],
   "patterns": [
    "I am writing to ask for...",
    "I would like to take ... off on...",
    "I will make sure that...",
    "Please let me know if..."
   ],
   "sample": "Dear Ms. Wu, I am writing to ask for one day off on Thursday, October 10, because I need to see the dentist for a painful tooth. I will make sure that my report is finished and sent to you on Wednesday. I have also asked my coworker Ben to answer customer calls for me that day. If anything urgent happens, please call me, and I will reply right away. Thank you for understanding, and I am sorry for any trouble. Best regards, Amy Liu",
   "note": "請假信要包含三個關鍵：原因、日期、工作安排，最後加一句隨時可以聯絡的承諾，主管會安心很多。"
  },
  {
   "title": "寫作：回報商品問題",
   "target": [
    60,
    100
   ],
   "zh": "你向網路商店買了一支喇叭，用了三天就不會充電了。請寫信回報：描述問題、說明你買的時間和小票號碼、並詢問他們會修好它、換新的、還是退錢。",
   "en": "You bought a speaker from an online shop, but after three days it stopped charging. Write an email to report the problem: describe what is wrong, say when you bought it and your order number, and ask if they will repair it, replace it, or give you a refund.",
   "words": [
    "stop charging",
    "order number",
    "three days",
    "repair",
    "replace",
    "refund"
   ],
   "patterns": [
    "I am writing to report a problem with...",
    "It worked fine at first, but...",
    "My order number is...",
    "Could you please tell me...?"
   ],
   "sample": "Dear Sir or Madam, I am writing to report a problem with a speaker that I bought from your online shop on March 3. My order number is 20260303. It worked fine at first, but after three days it suddenly stopped charging, and now the battery is always empty. There is no water on it, and I only used the charger from the box. Could you please tell me if you will repair it, replace it, or give me a refund? I have kept the receipt. Thank you for your help. Best regards, Kevin Mao",
   "note": "回報問題時，訂單編號和發生時間一定要寫清楚，並保持中立的語氣描述問題，不要用生氣的字眼。"
  },
  {
   "title": "寫作：求職自我介紹",
   "target": [
    60,
    100
   ],
   "zh": "你想應徵一家英文補習班的櫃台行政人員。請寫自我介紹：說明你想應徵這個職缺、你的能力和相關經驗（例如接電話、排課程、使用電腦）、以及你的英文程度與工作態度。",
   "en": "You would like to apply for a front desk job at an English cram school. Write about yourself: say which job you want, describe your skills and any related experience such as answering phones, organizing class schedules, or using computers, and talk about your English level and your attitude to work.",
   "words": [
    "apply for",
    "front desk",
    "answer phones",
    "computer",
    "speak basic English",
    "hard-working"
   ],
   "patterns": [
    "I am writing to apply for...",
    "I have experience in...",
    "I can speak...",
    "I am looking forward to hearing from you."
   ],
   "sample": "Dear Hiring Manager, I am writing to apply for the front desk job at your cram school. My name is Lisa Bai, and I worked at a bookstore for two years, where I answered phones, helped customers, and used Excel every day to keep records. I can speak basic English, and I enjoy talking with students and parents. I am hard-working, friendly, and always on time. I am free for an interview on any afternoon next week, and I am looking forward to hearing from you. Sincerely, Lisa Bai",
   "note": "自我介紹要用具體例子（在哪裡工作過、做過什麼），而不是只寫我很努力，例句中的經驗描述最有說服力。"
  },
  {
   "title": "寫作：會議紀錄摘要",
   "target": [
    60,
    100
   ],
   "zh": "請根據以下提示寫一段會議紀錄摘要：開會日期是 6 月 5 日；會中決定新產品在 9 月上市；David 負責海報；Mandy 負責發在社群媒體的貼文；下一次會議在 6 月 19 日。",
   "en": "Write a short summary of a team meeting. Use these notes: the meeting was on June 5; the team decided that the new product will launch in September; David will design the posters; Mandy will write the posts for social media; the next meeting is on June 19.",
   "words": [
    "meeting",
    "June 5",
    "launch in September",
    "posters",
    "social media",
    "next meeting"
   ],
   "patterns": [
    "The team met on...",
    "We decided that...",
    "David will be responsible for...",
    "The next meeting will be held on..."
   ],
   "sample": "Meeting summary: The team met on June 5 to talk about the new product. First, we decided that the product will launch in September, before the busy fall season. David will be responsible for designing the posters, and they must be ready by the end of July. Mandy will write short posts for social media every week to tell people about the launch. The next meeting will be held on June 19 at three. Please email Miss Lu if you cannot come.",
   "note": "會議紀錄最好用被動或人名開頭的短句，把決議、負責人、日期寫清楚，讓沒來的人也一看就懂。"
  },
  {
   "title": "寫作：活動公告",
   "target": [
    60,
    100
   ],
   "zh": "請替公司寫一則活動公告：公司將在 5 月 20 日下午二點到五點舉辦家庭日，地點在一樓大廳，歡迎員工帶家人一起來，現場有遊戲、點心和免費照片，請在 5 月 10 日前向人力資源部報名。",
   "en": "Write an announcement for a company event: Family Day will be held on May 20 from 2:00 to 5:00 in the first-floor lobby. Employees may bring their families. There will be games, snacks, and free photos. Please sign up with the HR department before May 10.",
   "words": [
    "Family Day",
    "May 20",
    "lobby",
    "games and snacks",
    "free photos",
    "sign up"
   ],
   "patterns": [
    "We are happy to announce...",
    "The event will be held...",
    "Everyone is welcome to...",
    "Please sign up before..."
   ],
   "sample": "Family Day Announcement: We are happy to announce that our company will hold Family Day on May 20, from two to five in the afternoon. The event will be held in the first-floor lobby, and all employees are welcome to bring their families. There will be fun games, delicious snacks, and a photo corner with free pictures for everyone. Children can also join a small art class. Please sign up with the HR department before May 10, as space is limited. We hope to see your family there!",
   "note": "公告要有五要素：活動名稱、日期、時間、地點、報名方式，句子可以用驚嘆號讓氣氛更熱鬧，但別每句都用。"
  }
 ],
 "ket": [
  {
   "title": "寫作：海邊明信片",
   "target": [
    50,
    80
   ],
   "zh": "你正在海邊度假。寫一張 40–60 字的明信片給朋友 Mia，告訴她你在做什麼、天氣如何，以及什麼時候回家。",
   "en": "You are on a beach holiday. Write a postcard to your friend Mia. Say what you are doing, the weather, and when you will come home. Write 40-60 words.",
   "words": [
    "beach",
    "sunny",
    "swim",
    "Friday"
   ],
   "patterns": [
    "Hi ... ,",
    "I am having a great time at/in ...",
    "The weather is ..., so we ... every day.",
    "We are coming home on ... — see you soon!"
   ],
   "sample": "Hi Mia, I'm having a great time at the seaside with my family. The weather is hot and sunny, so we swim and play volleyball every day. Yesterday Dad saw dolphins from our hotel window! We are coming home on Friday, so I will tell you everything then. See you soon, Ann",
   "note": "明信片不用寫太長，開頭問候、兩三句近況、結尾約定回家時間就是完美架構。"
  },
  {
   "title": "寫作：接受聚會邀請",
   "target": [
    45,
    70
   ],
   "zh": "朋友 Sam 邀你參加他星期六下午五點的生日派對。用 40–60 字回覆：道謝、答應、並問一個關於派對的問題。",
   "en": "Your friend Sam invites you to his birthday party on Saturday at 5 p.m. Reply to the invitation. Say thank you, say yes, and ask one question about the party. Write 40-60 words.",
   "words": [
    "Saturday",
    "yes",
    "bring",
    "cake"
   ],
   "patterns": [
    "Hi ...,",
    "Thanks a lot for your invitation!",
    "Yes, I would love to come to ...",
    "Can I bring ...? / What time does ... finish?"
   ],
   "sample": "Hi Sam, Thank you for your invitation! Yes, I would love to come to your party on Saturday at five o'clock. I can bring some drinks and crisps if you like, and I can help you carry the cake. What time does the party finish? See you there, Ben",
   "note": "回覆邀請只要三個動作：道謝、答應、問一個問題，千萬不要漏掉任何一個。"
  },
  {
   "title": "寫作：婉拒看電影",
   "target": [
    45,
    70
   ],
   "zh": "朋友 Kate 約你星期日看電影，但你那天要幫奶奶整理花園。回覆她：道歉、說明原因，並建議改到另一天。",
   "en": "Your friend Kate asks you to go to the cinema on Sunday, but you must help your grandmother that day. Reply to Kate. Say sorry, explain why you cannot come, and suggest another day. Write 40-60 words.",
   "words": [
    "sorry",
    "Sunday",
    "grandmother",
    "Saturday"
   ],
   "patterns": [
    "Hi ...,",
    "Thanks for inviting me — ... looks great!",
    "I'm sorry, but I can't come on ... because ...",
    "Can we go ... instead? Enjoy the film!"
   ],
   "sample": "Hi Kate, Thanks for inviting me to the cinema — the new film looks great! I'm really sorry, but I can't come on Sunday because I have to help my grandmother in the garden. Can we go next Saturday after lunch instead? Enjoy the film on Sunday! Tom",
   "note": "婉拒時先稱讚對方的提議，再道歉說理由，最後提出替代方案，語氣會友好很多。"
  },
  {
   "title": "寫作：給老師的便條",
   "target": [
    45,
    70
   ],
   "zh": "你今天早上忘了帶英文作業。寫一張 40–60 字的便條給 Miss Bell：道歉、說明作業其實寫完了、並承諾明天帶來。",
   "en": "Write a note to your teacher, Miss Bell. Explain that you forgot your English homework at home, say it is finished, and promise to bring it tomorrow. Write 40-60 words.",
   "words": [
    "homework",
    "forgot",
    "finished",
    "tomorrow"
   ],
   "patterns": [
    "Dear Miss ...,",
    "I'm sorry, but I forgot my ... today.",
    "It is finished — I ...",
    "I will bring it ... and ..."
   ],
   "sample": "Dear Miss Bell, I'm sorry, but I forgot my English homework at home this morning. It is finished — I did it last night. I will bring it to school tomorrow and give it to you before the first lesson. Thank you, and sorry again. Daniel",
   "note": "便條的祕訣是短而清楚：問題、原因、解決方法，一句一個重點。"
  },
  {
   "title": "寫作：給媽媽的購物便條",
   "target": [
    45,
    70
   ],
   "zh": "媽媽下班會經過超市。寫一張便條（40–60 字）請她幫你買幾樣東西，說明需要的原因，並謝謝她。",
   "en": "Write a note to your mum. Ask her to buy some things at the supermarket on her way home, say what you need and why, and thank her. Write 40-60 words.",
   "words": [
    "milk",
    "bread",
    "apples",
    "breakfast"
   ],
   "patterns": [
    "Dear Mum,",
    "Please can you buy ... at the supermarket?",
    "We have no ..., and I ...",
    "Put the list ... / Thanks a lot!"
   ],
   "sample": "Dear Mum, Please can you buy some milk, bread and two apples at the supermarket on your way home? We have no milk for breakfast tomorrow, and I want an apple for my lunch box. I wrote the list on the table. Thanks a lot! Mia",
   "note": "說出「為什麼需要」會讓請求更有說服力，也是最後拿分的細節。"
  },
  {
   "title": "寫作：謝謝生日禮物",
   "target": [
    45,
    70
   ],
   "zh": "姑姑送你一條藍色圍巾當生日禮物。寫一張 40–60 字的感謝便條：道謝、描述禮物、並說你怎麼用或戴它。",
   "en": "Your aunt gave you a beautiful blue scarf for your birthday. Write a thank-you note to her. Thank her, describe the gift, and say how you use it. Write 40-60 words.",
   "words": [
    "blue scarf",
    "thank you",
    "warm",
    "wear"
   ],
   "patterns": [
    "Dear Aunt ...,",
    "Thank you very much for the ...!",
    "It is ..., and I wear it when ...",
    "I hope to see you soon. Love, ..."
   ],
   "sample": "Dear Aunt Rosa, Thank you very much for the blue scarf! It is my favourite colour, and it is really warm and soft. I wear it to school every morning, and my friends all like it too. I hope you can visit us soon. Lots of love, Emma",
   "note": "描述禮物時加上一個細節（顏色、觸感）和真實使用情況，感謝會更真誠。"
  }
 ],
 "pet": [
  {
   "title": "寫作：週末之約",
   "target": [
    85,
    135
   ],
   "zh": "英國朋友 Alex 下週末要來找你。用 70–100 字寫一封 email：建議兩個活動、說明時間地點，並對某個活動多加一個小提醒。",
   "en": "Your English friend Alex wants to meet you next weekend. Write an email. Suggest two activities, say where and when to meet, and give one practical reminder. Write 70-100 words.",
   "words": [
    "Saturday",
    "swimming pool",
    "science exhibition",
    "trainers",
    "bus stop"
   ],
   "patterns": [
    "Hi ..., It will be great to see you on ...",
    "Why don't we ... first?",
    "After that, we could ..., which would be ...",
    "Let's meet at ... — text me if you are late!"
   ],
   "sample": "Hi Alex, It will be great to see you on Saturday! Why don't we go swimming first? The pool near the station is quiet in the morning, and a quick race always wakes me up better than coffee. After that, we could visit the new science exhibition, which would give us something to talk about for weeks. Remember to wear trainers — the queue for the pool is outside! Let's meet at the bus stop at nine. Text me if you are late. See you, Sam",
   "note": "兩個建議之間用 After that 連接，活動選擇就有漂亮的順序感；實用提醒是 PET email 的加分位。"
  },
  {
   "title": "寫作：請假通知老師",
   "target": [
    85,
    135
   ],
   "zh": "你星期五要因牙醫預約缺席英文課。用 70–100 字寫 email 給 Mrs Carter：道歉、說明原因，並問該預習什麼。",
   "en": "You will miss Friday's English class because of a dentist appointment. Write an email to your teacher, Mrs Carter. Apologise, explain, and ask what to prepare before Monday. Write 70-100 words.",
   "words": [
    "dentist",
    "Friday",
    "apologise",
    "unit",
    "notes"
   ],
   "patterns": [
    "Dear Mrs ...,",
    "I am afraid I cannot come to ... because ...",
    "Could you tell me what ...? I am sorry for missing ...",
    "I will ... before Monday. Best wishes, ..."
   ],
   "sample": "Dear Mrs Carter, I am afraid I cannot come to Friday's English class because I have a dentist appointment at ten o'clock, and the appointment cannot be changed. I am sorry for missing the lesson, especially as we are starting a new unit. Could you tell me which pages to read and whether I should prepare any exercises for Monday? I will check the notes with my classmate Mia and catch up on everything. Thank you for understanding. Best wishes, Daniel",
   "note": "道歉加具體原因，再主動提出補救計畫，老師最欣賞的就是這封 email 的小計畫。"
  },
  {
   "title": "寫作：故事接龍",
   "target": [
    85,
    135
   ],
   "zh": "為校刊寫一則 70–100 字的短故事，開頭已給定：藏了五十年的舊地圖。請接續情節並好好收尾。",
   "en": "Continue and finish this story in 70-100 words: The old map had been hidden in Grandmother's attic for fifty years, and on Saturday it was finally ours.",
   "words": [
    "map",
    "attic",
    "fountain",
    "grandmother",
    "surprise"
   ],
   "patterns": [
    "At first, we ..., but then ...",
    "The closer we looked, the more ...",
    "Just when we thought ..., something ...",
    "In the end, ... — the best part was ..."
   ],
   "sample": "At first, we could not make sense of the faded drawings, but then my brother noticed that the smallest mark was our town square. The closer we looked, the more details matched, until we realised the route led straight to the old fountain. Just when we thought the map was useless, something glinted between the stones — Grandmother's silver hairpin, buried there by her own grandmother before the war. In the end, we found no gold, but the best part was hearing Gran tell the whole story at dinner.",
   "note": "故事結尾不一定要金銀財寶，情感上的重逢與回憶往往更動人。"
  },
  {
   "title": "寫作：青少年打工",
   "target": [
    85,
    135
   ],
   "zh": "老師問：課業期間打工對青少年好不好？用 70–100 字寫意見短文：舉一個優點、一個缺點，最後給建議。",
   "en": "Your teacher asks: Is it a good idea for teenagers to do part-time jobs during the school year? Write an opinion paragraph with one advantage, one disadvantage, and a final recommendation. Write 70-100 words.",
   "words": [
    "part-time job",
    "responsibility",
    "school nights",
    "weekend"
   ],
   "patterns": [
    "In my opinion, ..., although ...",
    "On the one hand, ...; on the other hand, ...",
    "The biggest advantage of ... is ...",
    "So I would say that teenagers should ..."
   ],
   "sample": "In my opinion, part-time jobs are good for teenagers, although the working hours matter a lot. On the one hand, a Saturday job teaches responsibility, and counting your own money suddenly makes school maths useful. On the other hand, working on school nights leaves no time for homework or sleep — my classmate Luca did both and nearly fell asleep in two tests. So I would say teenagers should work at weekends only, and never more than one shift a week.",
   "note": "意見文用「一優一劣一建議」三段式，結尾句呼應開頭立場，結構分就拿到了。"
  },
  {
   "title": "寫作：推薦新活動",
   "target": [
    85,
    135
   ],
   "zh": "朋友 Chris 暑假有三週空檔，想試試新東西。用 70–100 字寫 email 推薦一個活動：它是什麼、時間長度、適合誰，並邀他一起參加。",
   "en": "Your friend Chris has three free weeks in summer and wants to try something new. Write an email recommending an activity: what it is, how long it lasts, who it suits, and invite Chris to join you. Write 70-100 words.",
   "words": [
    "photography course",
    "ten days",
    "beginners",
    "sign up",
    "camera"
   ],
   "patterns": [
    "Hi ...,",
    "I have the perfect idea for your ...",
    "The course runs for ... and includes ...",
    "Should we sign up together?"
   ],
   "sample": "Hi Chris, I have a perfect idea for your free weeks: the photography course at the Arts Centre. It runs for ten days in July and is made for complete beginners, so you would not even need a professional camera — phones are fine for the first week. We would walk around the city, learn about light and finish with a small exhibition. It suits people who like being outside and noticing small details. Should we sign up together? The last day to register is Friday. Maya",
   "note": "推薦時先解除對方的疑慮（沒專業相機也行），說服力會比單純熱情高很多。"
  },
  {
   "title": "寫作：紙本或螢幕",
   "target": [
    85,
    135
   ],
   "zh": "寫一篇 70–100 字的意見短文：看紙本書和螢幕閱讀，哪一種對你更好？說出立場、一個理由加自己的例子。",
   "en": "Write an opinion paragraph of 70-100 words: Is it better to read paper books or to read on a screen? Give your opinion, one reason, and one example from your own experience.",
   "words": [
    "paper books",
    "screen",
    "concentrate",
    "before bed"
   ],
   "patterns": [
    "Some of my friends prefer ..., while I ...",
    "The main reason is that ...",
    "For example/For instance, ...",
    "That is why I would recommend ..."
   ],
   "sample": "Some of my friends prefer reading on their phones, while I am firmly on the side of paper books. The main reason is concentration: when I read on a screen, messages keep arriving, and twenty pages suddenly take an hour. For example, last month I read the same paperback novel in two evenings, but the electronic version is still only half-finished. That is why I would recommend paper books for study, and screens only for short articles.",
   "note": "用自己的真實例子比較兩種方式，比空談道理更有說服力，也更容易寫滿字數。"
  }
 ],
 "fce": [
  {
   "title": "寫作：雜誌投書",
   "target": [
    130,
    210
   ],
   "zh": "英語雜誌徵求意見文：年輕人應該被鼓勵從事志工服務嗎？寫 100–140 字，提出正反兩面與你的結論。",
   "en": "An international youth magazine asks: Should young people be encouraged to do voluntary work? Write an article of 100-140 words giving both sides and a clear conclusion.",
   "words": [
    "voluntary work",
    "experience",
    "confidence",
    "time"
   ],
   "patterns": [
    "Nowadays many schools encourage students to ...",
    "On the one hand, ...; on the other hand, ...",
    "In my view, the balance clearly favours ...",
    "For this reason, I would argue that ..."
   ],
   "sample": "Nowadays many schools encourage students to do voluntary work, but opinions differ about whether it should be pushed. On the one hand, volunteering gives teenagers experience they cannot buy: dealing with strangers, managing time and discovering what they are actually good at. Many students also report growing in confidence after their first month at animal shelters or libraries. On the other hand, if it is compulsory, it can feel like homework without marks, and tired students may do the minimum badly. In my view, the balance clearly favours encouragement — but as a genuine choice with real responsibility, not another box to tick. A school that offers real choices and proper training will find that most students say yes on their own.",
   "note": "意見文用一句立場句破題、正反兩段、結論收尾；結論最好對題目條件做修飾，例如當作自願而非義務。"
  },
  {
   "title": "寫作：電影評論",
   "target": [
    120,
    190
   ],
   "zh": "電影網站徵求 100–140 字影評：評論一部你最近的電影，介紹劇情、點出一個優點一個缺點，並說明值不值得去看。",
   "en": "A film website invites reviews of 100-140 words. Review a film you have seen recently: briefly describe the plot, mention one strength and one weakness, and say whether you recommend it.",
   "words": [
    "documentary",
    "characters",
    "episode",
    "recommend"
   ],
   "patterns": [
    "The film I have chosen is ...",
    "The story follows ..., who ...",
    "The weakest part is ..., but ...",
    "Overall, I would recommend it to ..."
   ],
   "sample": "The film I have chosen is Shoreline, a quiet documentary about a family running an old seaside hotel. The story follows Ana, a teenage girl who spends one last summer serving guests before the hotel closes forever. The strongest element is the characters: Ana's father, who refuses to discuss money, feels painfully real. The weakest part is the middle section, where three similar scenes in a row slow everything down. Nevertheless, the final twenty minutes — when the family finally talks — are worth the wait. Overall, I would recommend it to anyone who enjoys small, honest stories about ordinary people. Watch it on a big screen, though, so every wave shows.",
   "note": "影評公式是劇情一句話講完、優點具體、缺點客觀、結尾清楚表態，切忌把整個故事講完劇透。"
  },
  {
   "title": "寫作：餐廳評論",
   "target": [
    125,
    200
   ],
   "zh": "學生雜誌徵求餐廳評論（100–140 字）：評論你住的地區一家新開的咖啡餐廳，包含食物、服務、價格與氣氛，並給一句總評。",
   "en": "Your student magazine wants restaurant reviews of 100-140 words. Review a new cafe restaurant in your area: the food, the service, the prices and the atmosphere, with a final verdict.",
   "words": [
    "atmosphere",
    "service",
    "portions",
    "value"
   ],
   "patterns": [
    "It is rare to find a ..., but ...",
    "As for the food, ...",
    "The service was ..., when ...",
    "At around ... for two courses, ..."
   ],
   "sample": "It is rare to find a new restaurant that cares about students, but Yellow Door, near the station, genuinely does. As for the food, the menu is short: four main dishes, changed weekly, and everything we tried was fresh rather than frozen. Portions are generous without being wasteful. The service was swift at lunchtime, although it slowed noticeably when a large group arrived at half past one. The atmosphere is the real attraction — soft lights, quiet music and tables big enough for homework. At around twelve euros for two courses, it is acceptable value for money. Verdict: go on a weekday, and order the soup. Ask for the corner table by the window; it is the calmest spot in the room.",
   "note": "評論要有可驗證的細節（價格、時段、菜色數量），加一句環境描寫讓讀者身歷其境，結尾給一句總評。"
  },
  {
   "title": "寫作：報告－減少廚餘",
   "target": [
    140,
    225
   ],
   "zh": "你是學生會成員，受邀撰寫 100–140 字的正式報告：調查學校餐廳的食物浪費情形，提出兩個改善建議並說明效果與成本。",
   "en": "As a student council member, write a report of 100-140 words for the head teacher about food waste in the school canteen: what you found, two recommendations, and their costs and benefits.",
   "words": [
    "survey",
    "portions",
    "tray",
    "campaign"
   ],
   "patterns": [
    "Introduction: This report examines ... and is based on ...",
    "Findings: The main causes are ...",
    "Recommendation 1: We suggest ... because ...",
    "Conclusion: Both measures are ..., and we recommend ..."
   ],
   "sample": "Introduction: This report examines food waste in the school canteen and is based on a survey of 120 students and a week of observations. Findings: Unwanted side dishes cause most waste; nearly half of the salad portions go back untouched, and fixed portion sizes ignore the difference between a fourteen-year-old and a seventeen-year-old athlete. Recommendation 1: We suggest choosing two side dishes instead of three, which costs nothing and directly halves the waste. Recommendation 2: We propose a two-week campaign called Empty Trays, organised by volunteers, at the minor cost of posters. Conclusion: Both measures are cheap and popular, and we recommend starting them next term. If both steps succeed, waste should fall by at least a third; we will repeat the survey next spring to check the results honestly.",
   "note": "正式報告用標題式段落（Introduction／Findings／Recommendation／Conclusion），句子要客觀、有數據，不要用感嘆詞。"
  },
  {
   "title": "寫作：報告－圖書館自習區",
   "target": [
    135,
    215
   ],
   "zh": "校長請你調查圖書館自習空間的使用情況並提出建議。用 100–140 字撰寫報告：現況、兩個問題、兩個建議與預期效果。",
   "en": "The head teacher asks you to report on study space in the school library. Write a report of 100-140 words: the current situation, two problems, two recommendations and their expected benefits.",
   "words": [
    "capacity",
    "noise",
    "booking",
    "zone"
   ],
   "patterns": [
    "Purpose: The aim of this report is to ...",
    "Situation: At present, the library offers ...",
    "Problems include ... and ...",
    "We therefore recommend ..., which would ..."
   ],
   "sample": "Purpose: The aim of this report is to evaluate study space in the school library and suggest improvements. Situation: At present, the library offers forty seats, but the number of students seeking quiet study has risen by a third this year. Problems include noise from the computer area, which shares the same room, and unfair seating, since popular window desks are occupied before eight o'clock by bags rather than people. Recommendation 1: We recommend a sound-proof curtain separating the two zones, a low-cost solution. Recommendation 2: We propose a free booking system run by the library team. Expected benefit: quieter, fairer conditions would raise effective study time for everyone. The total cost for both changes is under one hundred euros, since booking can reuse software our teachers already run.",
   "note": "報告的問題要寫成事實描述而非抱怨；每個建議都附上成本或效益一句，才符合 FCE report 的評分重點。"
  },
  {
   "title": "寫作：雜誌文章－學會新技能",
   "target": [
    130,
    210
   ],
   "zh": "英語雜誌徵文：描述你學會一項新技能的經歷（100–140 字），包含起因、過程中的困難與轉折，以及學會之後的改變。",
   "en": "A magazine invites articles of 100-140 words about learning a new skill. Describe why you started, the difficulties and turning point, and how the skill has changed you.",
   "words": [
    "beginner",
    "frustrating",
    "progress",
    "patience"
   ],
   "patterns": [
    "I never expected to ..., until ...",
    "At first, ... felt ..., and I nearly ...",
    "The turning point came when ...",
    "A year later, ... has ..."
   ],
   "sample": "I never expected to love climbing, until a rainy school trip forced our class indoors to a climbing wall. At first, the beginner routes felt humiliating — my arms shook after ten minutes, and I nearly gave up in week two. The turning point came when my coach said something simple: the wall is a puzzle, not a fight. After that, I stopped using strength and started planning moves, and my progress accelerated immediately. A year later, climbing weekend routes outdoors has given me patience that spreads into everything else, from maths homework to arguments with my brother. My advice? Choose the skill that scares you slightly — fear is where the growth hides. Six months on, both my marks and my mood have climbed steadily too.",
   "note": "個人經歷文章要有情節轉折：起因、幾乎放棄的時刻、一句改變一切的話，最後把技能的意義昇華到人生層面。"
  }
 ]
};
