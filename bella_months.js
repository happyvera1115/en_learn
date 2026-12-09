/* November words transcribed from the user-opened HyRead November 2026 issue.
 * Example sentences below are independently authored practice material.
 * No reader sessions, access tokens, scans, or publisher audio are stored here.
 */
(function (root) {
  'use strict';
  const lessons = {
    2: [
      ['kitten','小貓','A kitten is hiding under my chair.'],
      ['lap','大腿膝上處','The baby fell asleep on her lap.'],
      ['playful','愛玩的','Our playful puppy loves this ball.'],
      ['bath','洗澡','The muddy puppy needs a bath.'],
      ['feed','餵食','Please feed the rabbit before school.']
    ],
    3: [
      ['building','建築物','There is a bakery in that building.'],
      ['excited','興奮的','Bella is excited about the class trip.'],
      ['fur','毛皮','The rabbit has soft white fur.'],
      ['lower','降低','Please lower your voice in the library.'],
      ['noisy','吵鬧的','The noisy bus woke the baby.']
    ],
    4: [
      ['coworker','同事','My new coworker brings lunch from home.'],
      ['worry','擔心','I worry about our lost puppy.'],
      ['sick','生病的','The sick child stayed home today.'],
      ['cross','交叉','You can cross your legs on this mat.'],
      ['arm','手臂','The nurse put a bandage on my arm.']
    ],
    5: [
      ['state','州','Texas is a large state in America.'],
      ['vacation','假期','Our summer vacation starts next week.'],
      ['kilometer','公里','The pool is one kilometer from here.'],
      ['gentle','溫和的','A gentle wind moved the curtains.'],
      ['wave','海浪','A big wave reached our sandcastle.']
    ],
    6: [
      ['rule','統治','Who will rule the kingdom after the queen?'],
      ['explore','探索','We can explore the island by bicycle.'],
      ['capital','首都','Paris is the capital of France.'],
      ['spice','香料','This spice makes the soup taste warm.'],
      ['garden','花園','We grow tomatoes in our garden.']
    ],
    9: [
      ['bench','長椅','We shared a bench near the playground.'],
      ['change','改變','Please change your shoes before the game.'],
      ['instead of','代替；而不是','We took the stairs instead of the elevator.'],
      ['on time','準時','Our train arrived on time this morning.'],
      ['hurry','趕快','Please hurry or we will miss the bus.']
    ],
    10: [
      ['king','國王','The king wore a purple coat.'],
      ['straw','稻草','The farmer covered the ground with straw.'],
      ['gold','黃金','This small coin is made of gold.'],
      ['cry','哭泣','Sad movies sometimes make me cry.'],
      ['surprised','驚訝的','I was surprised to find a gift in my bag.'],
      ['ring','戒指','Grandma keeps her ring in a little box.']
    ],
    11: [
      ['promise','承諾','I promise to bring your book tomorrow.'],
      ['queen','皇后；女王','The queen visited the village school.'],
      ['beg','懇求','Do not beg your sister for her toys.'],
      ['succeed','成功','Practice can help you succeed at school.'],
      ['scream','尖叫','Please do not scream beside the sleeping baby.']
    ],
    12: [
      ['museum','博物館','The museum has a room full of old clocks.'],
      ['painting','畫作','This painting shows a snowy mountain.'],
      ['paint','畫；塗顏料','We will paint a picture of our school.'],
      ['draw','畫','Can you draw a dinosaur for Tim?'],
      ['bridge','橋','A wooden bridge crosses the little river.']
    ],
    13: [
      ['painter','畫家','The painter uses many bright colors.'],
      ['drawing','圖畫；素描','Your drawing of the puppy is lovely.'],
      ['moment','片刻','Please wait a moment while I find my keys.'],
      ['style','風格','I like the simple style of this room.'],
      ['pond','池塘','Three ducks are swimming in the pond.'],
      ['especially','尤其','I enjoy fruit, especially sweet mangoes.']
    ],
    16: [
      ['hungry','飢餓的','I feel hungry after swimming.'],
      ['quick','快速的','Let us have a quick breakfast before school.'],
      ['snack','點心','An apple is a healthy afternoon snack.'],
      ['national','全國的；國家的','The national team won the final game.'],
      ['Coke','可口可樂','Dad ordered a Coke with his lunch.']
    ],
    17: [
      ['eye','眼睛','A little dust got into my eye.'],
      ['take care of','照顧','I can take care of the plants this week.'],
      ['tired','疲倦的','The tired runner sat down to rest.'],
      ['computer','電腦','My computer is on the desk upstairs.'],
      ['turn on','打開電源','Please turn on the light beside the sofa.']
    ],
    18: [
      ['dry','乾燥的','My shoes are dry after a day in the sun.'],
      ['rub','揉；擦','Do not rub your eyes with dirty hands.'],
      ['germ','細菌','A tiny germ can make a person ill.'],
      ['carrot','胡蘿蔔','The rabbit is eating a fresh carrot.'],
      ['sunglasses','太陽眼鏡','I wear sunglasses on bright summer days.']
    ],
    19: [
      ['fact','事實','Tell me one interesting fact about whales.'],
      ['wild','野生的','We saw a wild rabbit near the river.'],
      ['world','世界','People around the world enjoy music.'],
      ['drama','戲劇','This drama is about a family of doctors.'],
      ['part','部分；集','I missed the first part of the movie.']
    ],
    20: [
      ['challenge','挑戰','Learning this song is a fun challenge.'],
      ['race','比賽','The bicycle race begins at the park.'],
      ['win','贏得','Our team hopes to win the next game.'],
      ['cartoon','卡通','Tim watches a cartoon about brave dogs.'],
      ['adult','成人','An adult must go with children on this ride.']
    ],
    23: [
      ['party','派對','We are planning a party for Grandma.'],
      ['celebrate','慶祝','Let us celebrate your first swimming medal.'],
      ['reason','原因','What is the reason for the long delay?'],
      ['cake','蛋糕','Bella made a lemon cake for her friend.'],
      ['fill','裝滿','Please fill this bottle with cold water.']
    ],
    24: [
      ['host','主辦','Our class will host a game night on Friday.'],
      ['character','角色','My favorite character in the book is a fox.'],
      ['involve','涉及；包含','This project will involve three classes.'],
      ['quite','相當','The water in this pool is quite cold.'],
      ['pizza','披薩','We shared a cheese pizza after the game.']
    ],
    25: [
      ['thankful','感激的','We are thankful for the help from our neighbors.'],
      ['helpful','有幫助的','The helpful guide showed us the way.'],
      ['favor','幫忙','Could you do me a favor and close the door?'],
      ['value','珍惜；重視','I value the time we spend together.'],
      ['in return','作為回報','She gave me a cookie in return for my help.']
    ],
    26: [
      ['joy','喜悅','Music brings joy to our family.'],
      ['positive','正面的；積極的','A positive attitude can make hard days easier.'],
      ['stranger','陌生人','Never share your address with a stranger.'],
      ['happen','發生','What will happen if we miss the train?'],
      ['lady','女士','The lady in the blue coat is our teacher.']
    ],
    27: [
      ['America','美國','My uncle lives in America with his family.'],
      ['turkey','火雞','We saw a turkey walking across the farm.'],
      ['God','上帝','They thank God before their evening meal.'],
      ['prepare','準備','We will prepare sandwiches for the picnic.'],
      ['filling','餡料','This pie has a sweet apple filling.']
    ],
    30: [
      ['get around','四處移動','Bicycles help us get around this small town.'],
      ['train','火車','The train to the city leaves at noon.'],
      ['taxi','計程車','We took a taxi home in the rain.'],
      ['motorcycle','摩托車','A red motorcycle stopped beside our car.'],
      ['scooter','機車；速克達','She wears a helmet when she rides her scooter.']
    ]
  };
  function buildMonthlyBank(year, month, firstDay, lessons) {
    const weeks = [];
    const words = [];
    for (const [date, entries] of Object.entries(lessons)) {
      const dayNumber = Number(date);
      const weekIndex = Math.floor((dayNumber - firstDay) / 7);
      const week = weeks[weekIndex] ||= { id: `week${weekIndex + 1}`, name: '', icon: '📖', days: [], dateRange: '' };
      const day = `day${week.days.length + 1}`;
      week.days.push(day);
      const weekday = '日一二三四五六'[new Date(Date.UTC(year, month - 1, dayNumber)).getUTCDay()];
      for (const [word, translation, sentenceComplete] of entries) {
        const clue = word.replace(/[a-z]/gi, '_');
        words.push({ id: `${year}_${month}_${date}_${word.replaceAll(' ', '_')}`, word, translation,
          sentenceComplete, sentence: sentenceComplete.replace(new RegExp(`\\b${word}\\b`, 'i'), clue), clue,
          week: week.id, day, date: `${month}/${date}`, dayLabel: `${month}/${date} (${weekday})`,
          note: `【${year} 年 ${month} 月 ${date} 日・新編練習句】`, hint: '依中文意思與例句，拼出單字或片語',
          isProperNoun: ['Coke','America','God','Christmas'].includes(word),
          image: '' });
      }
    }
    for (const week of weeks) {
      const dates = [...new Set(words.filter(w => w.week === week.id).map(w => w.date))];
      week.dateRange = `${dates[0]} ~ ${dates.at(-1)} (共 ${dates.length} 天)`;
      week.name = `第 ${week.id.slice(4)} 週 (${dates[0]}~${dates.at(-1)})`;
    }
    return { id: `${year}-${String(month).padStart(2, "0")}`, label: `${year} 年 ${month} 月`, words, weeks,
      source: `《大家說英語》${year} 年 ${month} 月號 Key Words；例句為新編練習句`, originalExamples: true };
  }
  function answersMatch(answer, target) {
    const normalize = s => String(s).trim().replace(/[.!?]+$/, '').trim()
      .replace(/’/g, "'").replace(/\s+/g, ' ').toLowerCase();
    return normalize(answer) !== '' && normalize(answer) === normalize(target);
  }
  function hasVerifiedImage(word) {
    return !!(word && word.imageVerified === true && typeof word.image === 'string' && word.image.trim());
  }
  function selectInitialLesson(banks, now = new Date()) {
    const parts = new Intl.DateTimeFormat('en-US', {timeZone:'Asia/Taipei', year:'numeric', month:'2-digit', day:'2-digit'}).formatToParts(now);
    const part = type => parts.find(p => p.type === type).value;
    const today = Number(`${part('year')}${part('month')}${part('day')}`);
    const lessons = [];
    for (const bank of banks) {
      if (!/^\d{4}-\d{2}$/.test(bank.id)) continue;
      for (const word of bank.words) {
        const [month, day] = word.date.split('/');
        const date = Number(`${bank.id.slice(0,4)}${month.padStart(2,'0')}${day.padStart(2,'0')}`);
        lessons.push({bank, word, date});
      }
    }
    lessons.sort((a,b) => a.date - b.date);
    const available = lessons.filter(lesson => lesson.date <= today);
    return available.at(-1) || lessons[0] || {bank:banks.at(-1), word:banks.at(-1)?.words[0]};
  }
  const november = buildMonthlyBank(2026, 11, 2, lessons);
  // Dates and headwords from the supplied December 2026 Key Words page.
  const december = buildMonthlyBank(2026, 12, 1, {
    1: [
      ['train', '訓練', 'We train our puppy every morning.'],
      ['command', '指示；命令', 'The dog knows the command for sitting down.'],
      ['stay', '待著不動；留下', 'Please stay by the gate until I return.'],
      ['treat', '零食；點心', 'I gave the puppy a small treat.'],
      ['praise', '讚美', 'The class earned praise for helping clean the park.']
    ],
    2: [
      ['trick', '把戲；技巧', 'My brother showed me a card trick.'],
      ['energy', '精力；能量', 'I have more energy after a good sleep.'],
      ['sound', '聽起來像；似乎', 'You sound happy on the phone.'],
      ['besides', '除了……之外', 'What fruit do you like besides apples?'],
      ['reward', '獎賞', 'We got a reward for finding the lost dog.']
    ],
    3: [
      ['Christmas', '聖誕節', 'Our family bakes cookies for Christmas.'],
      ['look forward to', '期待', 'I look forward to seeing you next week.'],
      ['century', '世紀；一百年', 'This bridge is over a century old.'],
      ['poor', '貧窮的；窮困的', 'The poor farmer could hardly pay for food.'],
      ['window', '窗戶', 'Rain tapped against the window.']
    ],
    4: [
      ['grow up', '長大；成長', 'What do you want to do when you grow up?'],
      ['story', '故事', 'Dad told us a funny story after dinner.'],
      ['coin', '硬幣', 'I found a coin under the chair.'],
      ['kindness', '好意；仁慈', 'Her kindness made the new student feel welcome.'],
      ['tradition', '傳統', 'Making dumplings together is a family tradition.']
    ],
    7: [
      ['warm', '保暖的；溫暖的', 'This blanket keeps me warm at night.'],
      ['coat', '大衣；外套', 'I hung my coat by the door.'],
      ['glove', '手套', 'A red glove fell out of my bag.'],
      ['boot', '靴子', 'Water got into my left boot.'],
      ['closet', '衣櫃', 'My school uniform is in the closet.']
    ],
    8: [
      ['sweater', '毛衣', 'Grandma made me a blue sweater.'],
      ['size', '尺寸', 'What size are those shoes?'],
      ['expensive', '昂貴的；高價的', 'That watch is too expensive for me.'],
      ['sock', '襪子', 'I found one green sock under the bed.'],
      ['pants', '褲子', 'He wore black pants to the concert.']
    ],
    9: [
      ['quietly', '安靜地；輕聲地', 'We closed the door quietly.'],
      ['top', '最佳的；最好的', 'She is one of the top runners at school.'],
      ['reply', '回答', 'Can you reply to my email today?'],
      ['upset', '難過的；沮喪的', 'He felt upset after losing his favorite toy.'],
      ['toward', '朝；向', 'The cat ran toward the open door.']
    ],
    10: [
      ['history', '歷史', 'We learned about the history of Taipei.'],
      ['science', '科學', 'Our science class planted beans in cups.'],
      ['object', '物品；物體', 'A shiny object caught my eye.'],
      ['past', '過去；過去的事', 'These photos show life in the past.'],
      ['child', '小孩；兒童', 'The child drew a picture of a turtle.']
    ],
    11: [
      ['instant', '速食的；即溶的', 'Dad brought instant soup on our camping trip.'],
      ['passenger', '乘客', 'A passenger left a bag on the train.'],
      ['strange', '奇怪的；奇特的', 'We heard a strange noise in the attic.'],
      ['toilet', '馬桶；廁所', 'The toilet will not flush.'],
      ['hair', '頭髮；毛髮', 'She tied her hair back before the race.']
    ],
    14: [
      ['put on', '穿；戴', 'Please put on your helmet before riding.'],
      ['another', '再一個的；另一個', 'We need another chair for our guest.'],
      ['pair', '一對；一雙', 'I bought a pair of brown boots.'],
      ['step', '踏出；邁步', 'Please step back from the edge.'],
      ['go to the bathroom', '上廁所', 'May I go to the bathroom before class?']
    ],
    15: [
      ['nature', '大自然', 'We enjoy spending time in nature.'],
      ['form', '形成', 'Ice can form on the road at night.'],
      ['underground', '地下的', 'We parked in an underground garage.'],
      ['surface', '表面', 'The leaf floated on the surface of the lake.'],
      ['relax', '放鬆', 'I like to relax with a book after school.']
    ],
    16: [
      ['trip', '旅行', 'Our class took a trip to the zoo.'],
      ['pool', '水池；游泳池', 'The hotel has a small pool.'],
      ['temperature', '溫度', 'The temperature dropped after sunset.'],
      ['problem', '問題', 'Can you help me solve this math problem?'],
      ['pain', '疼痛', 'I felt a sharp pain in my knee.']
    ],
    17: [
      ['wonderful', '極好的；令人驚嘆的', 'We had a wonderful afternoon at the park.'],
      ['ice-skate', '溜冰', 'We can ice-skate at the new rink.'],
      ['bright', '明亮的', 'The bright moon lit up the garden.'],
      ['light', '燈；燈光', 'Please turn off the light before you leave.'],
      ['chocolate', '巧克力', 'Bella shared her chocolate with Tim.']
    ],
    18: [
      ['sparkle', '閃耀；閃爍', 'The stars sparkle above the quiet village.'],
      ['tunnel', '隧道；地道', 'Our train went through a long tunnel.'],
      ['transform', '徹底改變；變換', 'A few colorful pillows can transform this room.'],
      ['church', '教堂；教會', 'There is an old church beside the school.'],
      ['magical', '魔幻的；奇妙的', 'The snowy forest looked magical at sunrise.']
    ],
    21: [
      ['chat', '閒談；聊天', 'We often chat while we wait for the bus.'],
      ['message', '訊息', 'Please leave a message if I do not answer.'],
      ['right away', '馬上；立即', 'I will bring you some water right away.'],
      ['while', '片刻；一段時間', 'We sat by the river for a while.'],
      ['gym', '健身房', 'Dad goes to the gym before work.']
    ],
    22: [
      ['fancy', '華麗的；別緻的', 'She wore a fancy hat to the party.'],
      ['agree', '持相同意見；贊同', 'I agree with your plan for the picnic.'],
      ['decide', '決定', 'We need to decide which bus to take.'],
      ['in person', '親自；當面', 'I want to thank our teacher in person.'],
      ['interview', '採訪；訪談；面試', 'The singer gave an interview after the concert.']
    ],
    23: [
      ['culture', '文化', 'Food can teach us about a different culture.'],
      ['present', '禮物', 'I made a birthday present for Grandma.'],
      ['major', '主要的；重要的；重大的', 'The storm caused a major traffic problem.'],
      ['wedding', '婚禮；結婚慶典', 'We took many photos at my aunt\'s wedding.'],
      ['useful', '實用的；有用的', 'This map is useful when we visit a new city.']
    ],
    24: [
      ['miss', '想念；惦念', 'I miss my friends when I travel.'],
      ['hike', '健行；徒步旅行', 'Our hike took us past a beautiful waterfall.'],
      ['welcome', '不客氣', 'You are welcome. I am happy to help.'],
      ['tricky', '困難的；棘手的', 'This puzzle has one tricky question.'],
      ['death', '死；死亡', 'The death of the old tree made us sad.']
    ],
    25: [
      ['fresh', '新鮮的；清新的', 'The bakery sells fresh bread every morning.'],
      ['photo', '照片；相片', 'I keep a photo of my family on my desk.'],
      ['farmer', '農場主人；農夫', 'The farmer planted beans near the river.'],
      ['visitor', '遊客；參觀者', 'A visitor asked us where the museum was.'],
      ['soil', '土；土壤', 'We put the little plant in some wet soil.']
    ],
    28: [
      ['healthy', '健康的；強健的', 'Swimming helps us stay healthy.'],
      ['book club', '讀書俱樂部', 'Our book club meets at the library on Fridays.'],
      ['budget', '預算', 'We made a budget for our class party.'],
      ['dollar', '元；美元', 'This pencil costs one dollar.'],
      ['schedule', '計劃表；時程；進度表', 'The bus schedule is next to the door.']
    ],
    29: [
      ['mitten', '手套；連指手套', 'I found a red mitten in the snow.'],
      ['pocket', '口袋', 'My key is in the pocket of my coat.'],
      ['frog', '青蛙', 'A green frog sat on a leaf beside the pond.'],
      ['rabbit', '兔子', 'The rabbit is eating a leaf in the garden.'],
      ['hop', '（小動物）蹬足跳', 'We watched the little rabbit hop over a branch.']
    ],
    30: [
      ['crowded', '擁擠的', 'The crowded bus stopped outside our school.'],
      ['wolf', '狼', 'A gray wolf stood on the snowy hill.'],
      ['bear', '熊', 'We saw a bear near the forest.'],
      ['tiny', '極小的', 'A tiny bird landed on the fence.'],
      ['sneeze', '打噴嚏', 'Dust can make me sneeze.']
    ],
    31: [
      ['time flies', '光陰似箭；時光飛逝', 'On holidays, time flies when we play games together.'],
      ['in the blink of an eye', '一瞬間；眨眼的工夫', 'The little bird disappeared in the blink of an eye.'],
      ['before you know it', '在你察覺之前；不知不覺間', 'The holidays will be here before you know it.'],
      ['from time to time', '偶爾；有時', 'We visit that little bookstore from time to time.'],
      ['make time', '挪出時間；空出時間', 'I try to make time for reading every day.']
    ]
  });
  function createTextbookBank(number, entries) {
    const label = '英文第 ' + number + ' 課';
    const wordsPerUnit = 10;
    const numerals = '一二三四五六';
    const days = Array.from({ length: Math.ceil(entries.length / wordsPerUnit) }, (_, index) => 'day' + (index + 1));
    return {
      id: 'textbook-lesson-' + number,
      label,
      source: '使用者提供的第 ' + number + ' 課字彙照片',
      originalExamples: true,
      weeks: [{ id: 'week1', name: '第 ' + number + ' 課', icon: '📘', days }],
      words: entries.map(([word, translation, sentenceComplete], index) => {
        const unitIndex = Math.floor(index / wordsPerUnit);
        const clue = word.replace(/[a-z]/gi, '_');
        const escapedWord = word.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        const pattern = new RegExp('(?<![a-z])' + escapedWord + '(?![a-z])', 'i');
        return {
          id: 'textbook_lesson_' + number + '_' + word.toLowerCase().replaceAll(' ', '_'),
          word, translation, sentenceComplete, clue,
          sentence: sentenceComplete.replace(pattern, clue),
          week: 'week1', day: days[unitIndex], dayLabel: '第' + numerals[number - 1] + '課之' + numerals[unitIndex],
          note: '【' + label + '・新編練習句】',
          hint: '依中文意思與例句，拼出單字或片語',
          isProperNoun: /^[A-Z]/.test(word),
          image: ''
        };
      })
    };
  }
  const lesson1 = createTextbookBank(1, [
    ["summer vacation", "暑假", "We visited our cousins during summer vacation."],
    ["weather", "天氣", "The weather is warm today."],
    ["Taiwan", "臺灣", "My family lives in Taiwan."],
    ["fun", "樂趣；有趣的", "The school fair was a lot of fun."],
    ["snow", "下雪；雪", "The snow covered the roof."],
    ["send", "寄；送", "I will send you a picture."],
    ["postcard", "明信片", "She bought a postcard at the museum."],
    ["borrow", "借入", "May I borrow your pencil?"],
    ["lend", "借出", "Can you lend me an umbrella?"],
    ["glove", "手套", "I found a glove under the bench."],
    ["kind", "親切的；有同情心的", "Our new neighbor is very kind."],
    ["lovely", "可愛的；美好的", "What a lovely garden!"],
    ["jacket", "夾克", "Take a jacket with you."],
    ["give", "給予", "Please give this book to Mei."],
    ["hate", "討厭", "I hate getting up before sunrise."],
    ["heavy", "厚重的；大量的", "The heavy rain flooded the street."],
    ["season", "季節", "Which season do you like best?"],
    ["spring", "春天", "Flowers bloom in spring."],
    ["cloud", "雲", "A dark cloud moved over the hills."],
    ["sun", "太陽", "The sun came out after lunch."],
    ["autumn", "秋天", "The leaves turn red in autumn."],
    ["fall", "秋天（autumn 的同義詞）", "We pick apples in the fall."],
    ["wind", "風", "The wind blew my hat away."],
    ["winter", "冬天", "It gets dark early in winter."],
    ["sunny", "陽光普照的", "It was sunny at the beach."],
    ["snowy", "有雪的；下雪的", "We woke up on a snowy morning."],
    ["rainy", "有雨的；下雨的", "I read indoors on rainy days."],
    ["cloudy", "多雲的", "The sky stayed cloudy all afternoon."],
    ["windy", "風大的", "It is too windy to put up the tent."],
    ["cool", "涼爽的", "The air feels cool by the river."],
    ["speak", "講話", "Please speak a little louder."],
    ["mad", "生氣的", "He was mad about the broken window."],
    ["in fact", "事實上", "It looks hard, but in fact it is easy."],
    ["mean", "意指", "What does this sign mean?"],
    ["another", "另一個（的）", "Can I have another slice of bread?"],
    ["order", "點餐；訂購", "We can order rice and soup."],
    ["strange", "奇怪的；陌生的", "We heard a strange noise outside."],
    ["soon", "很快地", "The bus will arrive soon."],
    ["Rd.", "路（Road 的縮寫）", "The clinic is on Pine Rd."],
    ["ROC", "中華民國", "The stamp uses the abbreviation ROC."],
    ["Republic of China", "中華民國（ROC 的全稱）", "The form spells out Republic of China."],
    ["snowboard", "滑雪板", "He rented a snowboard for the day."],
    ["anyway", "無論如何", "It was cold, but we went outside anyway."]
  ]);
  const lesson2 = createTextbookBank(2, [
    ["club", "社團", "I joined the art club this year."],
    ["make up one's mind", "下定決心", "It can take time to make up one's mind."],
    ["interesting", "有趣的", "She shared an interesting story."],
    ["science", "科學", "We mixed two liquids in science class."],
    ["subject", "學科；主題", "Music is my favorite subject."],
    ["hear", "聽見", "Can you hear the birds?"],
    ["same", "相同的", "We chose the same color."],
    ["call", "打電話；呼叫", "Please call me after lunch."],
    ["tell", "告訴", "Can you tell me the time?"],
    ["pull one's leg", "開玩笑；捉弄某人", "To pull one's leg is to tease someone as a joke."],
    ["poor", "不佳的；貧窮的", "The team played in poor weather."],
    ["end", "結尾；結束", "We stayed until the end of the show."],
    ["whose", "誰的（東西）", "Whose bag is on the chair?"],
    ["camera", "相機", "I took this photo with my camera."],
    ["mine", "我的（東西）", "The red notebook is mine."],
    ["What's up", "怎麼了", "What's up? You look worried."],
    ["when", "當……時", "Wash your hands when you get home."],
    ["back", "返回", "She will be back before dinner."],
    ["sign up", "報名參加", "I want to sign up for the race."],
    ["wrong", "錯誤的", "We got off at the wrong stop."],
    ["hold on", "稍候", "Please hold on while I find a pen."],
    ["math", "數學", "I need help with my math homework."],
    ["mathematics", "數學（math 的完整形式）", "She studies mathematics at college."],
    ["soccer", "足球", "We play soccer after school."],
    ["Chinese", "中國的；中國人；中文", "We speak Chinese at home."],
    ["history", "歷史", "I borrowed a book about local history."],
    ["violin", "小提琴", "My sister plays the violin."],
    ["robot", "機器人", "The robot can pick up a cup."],
    ["health", "健康", "Regular exercise is good for your health."],
    ["PE", "體育", "We played basketball in PE today."],
    ["physical education", "體育（PE 的全稱）", "Our physical education teacher taught us how to stretch."],
    ["look for", "尋找", "I need to look for my glasses."],
    ["Ms.", "女士", "Our teacher is Ms. Lin."],
    ["engineer", "工程師", "My aunt is an engineer who designs bridges."],
    ["lesson", "課；課程", "We learned five new words in this lesson."],
    ["difficult", "困難的", "The last question was difficult."],
    ["teach", "教導", "Can you teach me that song?"],
    ["own", "自己的；擁有", "She has her own desk."],
    ["finish", "完成；結束", "I will finish the puzzle tonight."],
    ["festival", "節慶", "We saw lanterns at the festival."],
    ["start", "開始", "The movie will start at six."],
    ["choice", "選擇", "Blue is a good choice for the wall."],
    ["not at all", "一點也不……", "I did not at all expect to win."],
    ["free", "免費的", "The museum is free on Sundays."],
    ["show", "表演；節目", "We watched a magic show."],
    ["miss out", "錯過機會", "Book early so you do not miss out."],
    ["design", "設計", "We will design a poster for the fair."],
    ["swimmer", "泳者", "The swimmer reached the other side."],
    ["underwater", "水下的", "We used an underwater camera."],
    ["winner", "獲勝者", "The winner took home a medal."],
    ["contest", "競賽", "I entered a drawing contest."],
    ["guest", "客座的；賓客", "We set out a chair for our guest."]
  ]);
  const lesson3 = createTextbookBank(3, [
    ["someone", "某人", "Someone left a pen on my desk."],
    ["somebody", "某人（someone 的同義詞）", "Somebody is knocking at the door."],
    ["break", "打破；損壞", "Be careful not to break the glass."],
    ["do the dishes", "洗碗盤", "I do the dishes after dinner."],
    ["half", "一半；二分之一", "She ate half of the sandwich."],
    ["past", "經過；過去（的）", "We walked past the bakery."],
    ["leave", "離開", "We need to leave before eight."],
    ["quarter", "十五分鐘；四分之一", "The bus comes at a quarter past nine."],
    ["remember", "記得", "Please remember to lock the door."],
    ["take it easy", "放輕鬆", "You should take it easy this weekend."],
    ["cool down", "冷靜一下", "Take a deep breath to cool down."],
    ["close", "靠近的", "Our seats are close to the stage."],
    ["feed", "餵養", "Please feed the cat before you go."],
    ["pet", "寵物", "My first pet was a rabbit."],
    ["sweep", "掃", "Can you sweep the kitchen?"],
    ["floor", "地板；樓層", "The ball rolled across the floor."],
    ["fix", "修理；解決", "My dad can fix the broken chair."],
    ["drawer", "抽屜", "I keep my pens in this drawer."],
    ["mop", "拖地；拖把", "Please mop the hall after lunch."],
    ["stairs", "樓梯", "We used the stairs to reach the second floor."],
    ["wipe", "擦拭", "Wipe the table with this cloth."],
    ["window", "窗戶", "I opened the window for some fresh air."],
    ["dry", "（使）乾燥；乾的", "The towels are dry now."],
    ["hang", "吊；掛", "Please hang your coat by the door."],
    ["clothes", "衣服", "I packed warm clothes for the trip."],
    ["move", "搬遷；移動", "Could you move this chair closer?"],
    ["city", "城市", "The city has a big train station."],
    ["dream", "夢；夢想（的）", "Her dream is to open a bakery."],
    ["almost", "幾乎", "I almost missed the bus."],
    ["fall asleep", "睡著", "I often fall asleep when it rains."],
    ["scared", "害怕的", "The dog was scared of thunder."],
    ["problem", "問題", "We found a way to solve the problem."],
    ["tip", "訣竅", "My teacher gave me a tip for remembering it."],
    ["however", "然而", "I wanted to go outside. However, it began to rain."],
    ["nothing", "沒什麼；無事；無物", "There was nothing in the box."],
    ["catch", "捉；接", "Can you catch the ball with one hand?"],
    ["through", "穿越；從頭到尾", "We walked through a long tunnel."],
    ["finally", "終於；最後", "The bus finally came."],
    ["save", "拯救", "The firefighter ran in to save the cat."],
    ["terrible", "糟糕的；可怕的", "A terrible storm hit the coast."],
    ["monitor", "監視器", "The guard watched the door on a monitor."],
    ["sleepwalk", "夢遊", "Some people sleepwalk when they are tired."],
    ["web", "網子", "A spider built a web in the corner."],
    ["hole", "洞", "The rabbit ran into a hole."]
  ]);
  const lesson4 = createTextbookBank(4, [
    ["hope", "希望", "I hope the rain stops soon."],
    ["future", "未來（的）", "What job do you want in the future?"],
    ["plan", "規劃；計畫", "We made a plan for the trip."],
    ["lawyer", "律師", "The lawyer explained the rules to us."],
    ["job", "工作", "Ben has a new job at the library."],
    ["get butterflies in one's stomach", "感到緊張", "It is normal to get butterflies in one's stomach before a big test."],
    ["worry", "擔心", "Do not worry about the small mistake."],
    ["keep", "持續；保持", "Please keep the door open."],
    ["idea", "主意；想法", "That is a great idea for the poster."],
    ["right", "權利", "Everyone has the right to ask questions."],
    ["put on", "穿上", "Put on your coat before you go out."],
    ["reporter", "記者", "The reporter spoke to the players after the game."],
    ["interview", "採訪；面試", "My sister has a job interview tomorrow."],
    ["mail carrier", "郵差", "The mail carrier left a letter for us."],
    ["mailman", "郵差（mail carrier 的同義詞）", "The mailman brought a package today."],
    ["dentist", "牙醫", "I went to the dentist for a checkup."],
    ["factory", "工廠", "The factory makes bicycles."],
    ["fisherman", "漁夫", "The fisherman got up before sunrise."],
    ["secretary", "秘書", "The secretary answered the phone."],
    ["boss", "老闆", "My boss gave me the day off."],
    ["salesman", "銷售員；業務員", "The salesman showed us a new car."],
    ["farmer", "農夫", "The farmer grows rice."],
    ["grow", "種植；成長", "We grow tomatoes in the yard."],
    ["soldier", "士兵", "The soldier carried a heavy bag."],
    ["country", "國家", "Japan is an island country."],
    ["truck driver", "卡車司機", "The truck driver delivered fruit to the store."],
    ["drive", "開（車）", "I can drive you to the station."],
    ["successful", "成功的", "The school concert was successful."],
    ["find", "找到；發現", "Where did you find that old photo?"],
    ["grade", "年級", "My cousin is in the third grade."],
    ["decide", "決定", "We need to decide where to eat."],
    ["become", "成為", "She wants to become a doctor."],
    ["relative", "親戚", "A relative is coming to visit us."],
    ["believe", "相信", "I believe your story."],
    ["act", "表演", "I want to act in the school play."],
    ["all over", "遍及", "People came from all over the city."],
    ["make fun of", "取笑", "Please do not make fun of his drawing."],
    ["give up", "放棄", "Do not give up when the work gets hard."],
    ["channel", "頻道", "This channel shows nature programs."],
    ["wig", "假髮", "The actor wore a purple wig."],
    ["career", "職業", "He started his career as a teacher."],
    ["deliver", "投遞；運送", "We deliver bread every morning."],
    ["success", "成功", "The book fair was a big success."],
    ["audition", "試鏡", "She practiced a song for the audition."]
  ]);
  const lesson6 = createTextbookBank(6, [
    ["will", "將", "We will meet at the station tomorrow."],
    ["ugly", "醜的", "Ben thought the old lamp was ugly."],
    ["sweater", "毛衣", "I wore a warm sweater to school."],
    ["tonight", "今晚", "We are having soup tonight."],
    ["funny", "滑稽的", "The clown made a funny face."],
    ["cost", "價錢為；花費", "How much does this bag cost?"],
    ["price", "價格", "What is the price of this shirt?"],
    ["spend", "花費（時間、金錢）", "I spend an hour reading every day."],
    ["expensive", "昂貴的", "Those shoes are too expensive for me."],
    ["on sale", "特價中", "These coats are on sale this week."],
    ["pair", "（一）雙；（一）對", "I bought a pair of socks."],
    ["total", "總計（的）；全部（的）", "The total came to three hundred dollars."],
    ["pay", "付費；工資", "You can pay at the counter."],
    ["thousand", "千", "A taxi ride cost a thousand dollars."],
    ["tomorrow", "明天", "We have a test tomorrow."],
    ["high", "高的", "The price of the ticket is too high."],
    ["save", "節省", "Bring your own water to save money."],
    ["would like", "想要", "I would like a bowl of soup."],
    ["change", "找零", "Here is your change and receipt."],
    ["take", "花費（時間）", "The bus ride will take twenty minutes."],
    ["dress", "打扮；洋裝", "She wore a blue dress to the party."],
    ["cap", "（前有遮簷的）帽子", "He wore a baseball cap in the sun."],
    ["shirt", "襯衫", "This white shirt has a pocket."],
    ["belt", "腰帶", "I need a belt for these pants."],
    ["jeans", "牛仔褲", "He wore jeans to the picnic."],
    ["sock", "襪子", "I found one sock under the bed."],
    ["tie", "領帶", "Dad wore a red tie to the wedding."],
    ["pants", "長褲", "These pants are too long for me."],
    ["shoe", "鞋", "There was a small stone in my shoe."],
    ["T-shirt", "T 恤", "She bought a green T-shirt."],
    ["shorts", "短褲", "I wear shorts when it is hot."],
    ["hat", "帽子", "Take a hat to the beach."],
    ["coat", "外套", "I hung my coat by the door."],
    ["skirt", "裙子", "She wore a long skirt to the concert."],
    ["glasses", "眼鏡", "I need my glasses to read the sign."],
    ["ring", "戒指；環（狀物）", "She wore a silver ring on her finger."],
    ["take off", "脫下", "Please take off your shoes at the door."],
    ["fast", "快的；快速地", "That blue car is very fast."],
    ["low", "低的", "The store sells shirts at a low price."],
    ["cheap", "便宜的", "These notebooks are quite cheap."],
    ["what's more", "而且", "The sweater is warm, and what's more, it is on sale."],
    ["most", "大部分的", "Most of the coats were blue."],
    ["hurt", "傷害", "Those tight shoes might hurt your feet."],
    ["come off", "從……脫落", "A button may come off in the wash."],
    ["second", "秒", "The light flashed for one second."],
    ["checkout", "結帳處", "We paid for our groceries at the checkout."],
    ["cash", "現金", "I paid in cash for the bag."],
    ["truth", "真相", "Please tell me the truth."],
    ["fashion", "時尚", "My sister reads magazines about fashion."],
    ["environment", "環境", "Using a bag again helps the environment."]
  ]);
  const lessonFive = createTextbookBank(5, [
    ["metro", "捷運", "We rode the metro to the zoo."],
    ["lost", "迷路的", "I was lost and could not find my hotel."],
    ["map", "地圖", "Look at the map before we leave."],
    ["ask", "請求；詢問", "You can ask a police officer for help."],
    ["Excuse me", "（對不起）請問", "Excuse me, where is the restroom?"],
    ["straight", "直地；直的", "Walk straight until you see the park."],
    ["turn left", "向左轉", "Please turn left at the next light."],
    ["along", "沿著", "We walked along the river."],
    ["block", "街區", "The bakery is one block away."],
    ["corner", "轉角；角落", "There is a small shop on the corner."],
    ["across from", "在……的對面", "The park is across from the library."],
    ["supermarket", "超市", "We buy milk at the supermarket."],
    ["ground", "地面", "My keys fell to the ground."],
    ["sir", "先生", "Can I help you, sir?"],
    ["on foot", "步行", "I go to school on foot."],
    ["take", "搭乘（交通工具）", "We take the bus to school."],
    ["by", "搭乘；藉由……方式", "She goes to work by train."],
    ["get off", "下（車、飛機等）", "We need to get off at the next stop."],
    ["get", "到達", "What time will you get there?"],
    ["right", "右邊（的）", "The store is on your right."],
    ["ship", "輪船", "The ship carried cars across the sea."],
    ["taxi", "計程車", "Dad called a taxi to the airport."],
    ["bike", "單車；腳踏車", "My new bike has a blue seat."],
    ["bicycle", "單車；腳踏車（bike 的同義詞）", "I parked my bicycle beside the gate."],
    ["motorcycle", "機車；摩托車", "Her uncle rides a motorcycle to work."],
    ["scooter", "機車；速克達", "Mom put on her helmet before riding her scooter."],
    ["bank", "銀行；河岸", "Dad went to the bank to get some cash."],
    ["fire station", "消防局", "We saw a red truck outside the fire station."],
    ["toy", "玩具", "The child picked up a toy from the floor."],
    ["post office", "郵局", "I mailed a letter at the post office."],
    ["hospital", "醫院", "My aunt works at the hospital."],
    ["pool", "水池", "The ducks swam in a small pool."],
    ["go jogging", "慢跑", "I go jogging before breakfast."],
    ["go sailing", "玩帆船；航行", "We can go sailing when the wind is right."],
    ["go surfing", "衝浪", "They go surfing at this beach in summer."],
    ["fly", "飛行；駕駛（飛機）", "The pilot can fly a small plane."],
    ["bus stop", "公車站", "I waited at the bus stop after school."],
    ["go biking", "騎單車", "Let us go biking by the river."],
    ["go shopping", "購物", "We often go shopping on Saturday."],
    ["hit", "碰撞；打擊", "The ball might hit the window."],
    ["sound", "聲音", "I heard a strange sound in the kitchen."],
    ["bell", "鐘；鈴", "The bell rings at the start of class."],
    ["experience", "經歷；經驗", "My first camping trip was a fun experience."],
    ["wonderful", "美好的", "We had a wonderful time at the beach."],
    ["play", "戲劇", "Our class watched a play about a dragon."],
    ["around", "大約", "The movie starts at around seven."],
    ["go sightseeing", "觀光；遊覽（認識字彙）", "We plan to go sightseeing after lunch."]
  ]);
  const api = { november, banks: [november, december, lesson1, lesson2, lesson3, lesson4, lessonFive, lesson6],
    answersMatch, hasVerifiedImage, selectInitialLesson };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.BellaMonths = api;
})(typeof globalThis !== 'undefined' ? globalThis : this);
