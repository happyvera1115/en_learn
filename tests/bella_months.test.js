const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
let data;
try { data = require('../bella_months.js'); } catch { data = {}; }

test('December includes all supplied remaining dates and usable sentence blanks', () => {
  const bank = data.banks.find(bank => bank.id === '2026-12');
  const expected = {
    17:['wonderful','ice-skate','bright','light','chocolate'],
    18:['sparkle','tunnel','transform','church','magical'],
    21:['chat','message','right away','while','gym'],
    22:['fancy','agree','decide','in person','interview'],
    23:['culture','present','major','wedding','useful'],
    24:['miss','hike','welcome','tricky','death'],
    25:['fresh','photo','farmer','visitor','soil'],
    28:['healthy','book club','budget','dollar','schedule'],
    29:['mitten','pocket','frog','rabbit','hop'],
    30:['crowded','wolf','bear','tiny','sneeze'],
    31:['time flies','in the blink of an eye','before you know it','from time to time','make time']
  };
  for (const [day, words] of Object.entries(expected)) {
    assert.deepEqual(bank.words.filter(word => word.date === `12/${day}`).map(word => word.word), words);
  }
  assert.equal(bank.words.length, 115);
  assert.equal(new Set(bank.words.map(word => word.id)).size, 115);
  assert.equal(new Set(bank.words.map(word => word.date)).size, 23);
  for (const word of bank.words) {
    assert.ok(word.sentenceComplete.toLowerCase().includes(word.word.toLowerCase()), word.word);
    assert.ok(word.sentence.includes(word.clue), word.word);
    assert.ok(!word.sentence.toLowerCase().includes(word.word.toLowerCase()), word.word);
    assert.ok(bank.weeks.some(week => week.id === word.week && week.days.includes(word.day)), word.word);
  }
  const initial = data.selectInitialLesson([bank], new Date('2026-12-27T04:00:00Z'));
  assert.equal(initial.word.date, '12/25');
});

test('textbook lessons 1–6 appear in order with usable spelling prompts', () => {
  const banks = data.banks.filter(bank => bank.id.startsWith('textbook-lesson-'));
  assert.deepEqual(banks.map(bank => bank.id), [1, 2, 3, 4, 5, 6].map(n => `textbook-lesson-${n}`));
  assert.deepEqual(banks.map(bank => bank.words.length), [43, 52, 44, 44, 47, 50]);
  assert.deepEqual(banks.map(bank => bank.weeks[0].days.map(day => bank.words.filter(word => word.day === day).length)),
    [[10, 10, 10, 10, 3], [10, 10, 10, 10, 10, 2], [10, 10, 10, 10, 4],
      [10, 10, 10, 10, 4], [10, 10, 10, 10, 7], [10, 10, 10, 10, 10]]);
  for (const bank of banks) {
    assert.deepEqual(bank.weeks[0].days.flatMap(day => bank.words.filter(word => word.day === day)), bank.words);
  }
  const lessonFive = banks[4];
  const lastWord = lessonFive.words.at(-1);
  assert.equal(lastWord.dayLabel, '第五課之五');
  assert.equal(lastWord.id, 'textbook_lesson_5_go_sightseeing');
  const words = banks.flatMap(bank => bank.words);
  assert.equal(new Set(words.map(word => word.id)).size, words.length);
  for (const word of words) {
    assert.ok(word.translation && word.sentence.includes(word.clue), word.word);
    assert.notEqual(word.sentence, word.sentenceComplete, word.word);
  }
  assert.ok(data.answersMatch('What’s up?', "What's up"));
  assert.ok(data.answersMatch('Ms', 'Ms.'));
  assert.ok(data.answersMatch('T-shirt', 'T-shirt'));
});

test('November bank covers all 21 teaching dates with unique questions and original blanks', () => {
  assert.ok(data.november, 'November bank must exist');
  const words = data.november.words;
  assert.equal(new Set(words.map(w => w.date)).size, 21);
  assert.equal(new Set(words.map(w => w.id)).size, words.length);
  assert.equal(words.find(w => w.word === 'kitten').date, '11/2');
  assert.equal(words.find(w => w.word === 'scooter').date, '11/30');
  for (const w of words) {
    assert.ok(w.sentenceComplete.toLowerCase().includes(w.word.toLowerCase()), w.word);
    assert.ok(w.sentence.includes(w.clue), w.word);
    assert.equal(w.sentence.includes(w.word), false, w.word);
  }
});

test('free spelling accepts case and spacing but rejects wrong or empty answers', () => {
  assert.equal(typeof data.answersMatch, 'function');
  assert.equal(data.answersMatch('  TAKE   care of ', 'take care of'), true);
  assert.equal(data.answersMatch('takecareof', 'take care of'), false);
  assert.equal(data.answersMatch('', 'kitten'), false);
  assert.equal(data.answersMatch('kiten', 'kitten'), false);
});

test('only explicitly verified pictures appear; abstract and placeholder images stay hidden', () => {
  assert.equal(typeof data.hasVerifiedImage, 'function');
  assert.equal(data.hasVerifiedImage({word:'reason', image:'images/reason.jpg'}), false);
  assert.equal(data.hasVerifiedImage({word:'kitten', image:'images/kitten.jpg', imageVerified:true}), true);
  assert.equal(data.hasVerifiedImage({word:'get around', image:'<svg>📖</svg>'}), false);
  assert.equal(data.hasVerifiedImage({word:'kitten', imageVerified:true}), false);
});

test('initial lesson uses Taiwan today or nearest earlier teaching day', () => {
  assert.equal(typeof data.selectInitialLesson, 'function');
  const banks = [{id:'legacy-september', words:[{date:'9/1',week:'week1',day:'day1'}]}, data.november];
  const pick = iso => data.selectInitialLesson(banks, new Date(iso));
  assert.equal(pick('2026-11-03T02:00:00Z').word.date, '11/3');
  assert.equal(pick('2026-11-07T02:00:00Z').word.date, '11/6');
  assert.equal(pick('2026-11-08T16:30:00Z').word.date, '11/9');
  assert.equal(pick('2026-12-02T02:00:00Z').word.date, '11/30');
  assert.equal(pick('2026-11-01T02:00:00Z').word.date, '11/2');
});

function appPrototype(storage = new Map(), bank) {
  const html = fs.readFileSync(require.resolve('../bella_en_learn.html'), 'utf8');
  const script = [...html.matchAll(/<script(?:\s[^>]*)?>([\s\S]*?)<\/script>/g)].at(-1)[1];
  const context = { BellaMonths: data, window: { addEventListener() {} },
    localStorage: { getItem: key => storage.get(key) || null, setItem: (key, value) => storage.set(key, value) },
    bank, document: {
      getElementById() { return { getContext() { return {}; } }; },
      createElement() { return { addEventListener() {} }; }
    } };
  vm.createContext(context);
  vm.runInContext(script + '\nif (bank) weeksConfig = bank.weeks; this.App = SpellingApp;', context);
  return context.App.prototype;
}

test('saved textbook completions appear in the correct unit buttons', () => {
  const bank = data.banks.find(entry => entry.id === 'textbook-lesson-5');
  const storage = new Map([['bella_spelling_profile_v4', JSON.stringify({
    Bella: { stars: 2, history: [], completed: {
      textbook_lesson_5_metro: { times: 1 },
      textbook_lesson_5_go_sightseeing: { times: 1 }
    } }
  })]]);
  const app = Object.create(appPrototype(storage, bank));
  app.currentLevel = 'easy';
  app.currentUser = 'Bella';
  app.currentWeek = 'week1';
  app.currentDay = 'day1';
  app.allWords = bank.words;
  app.profiles = app.loadProfiles();
  const buttons = [];
  app.dom = { dayTabs: { appendChild: button => buttons.push(button.innerHTML) } };
  app.renderDayTabs();
  assert.match(buttons[0], /第五課之一.*\(1\/10\)/);
  assert.match(buttons[1], /第五課之二.*\(0\/10\)/);
  assert.match(buttons[4], /第五課之五.*\(1\/7\)/);
});

test('advanced free answers route to success or failure without tile completion', () => {
  const proto = appPrototype();
  assert.equal(typeof proto.checkTypedAnswer, 'function');
  const app = Object.create(proto);
  app.currentLevel = 'advanced';
  app.isSolved = false;
  app.typedMistakes = 0;
  app.getCurrentWord = () => ({word: 'take care of'});
  let result;
  app.handleSuccess = () => { result = 'success'; };
  app.handleFailure = () => { result = 'failure'; };
  app.dom = { typedAnswer: {value: ' TAKE  CARE OF '}, answerMessage: {textContent: ''} };
  app.checkTypedAnswer();
  assert.equal(result, 'success');
  app.dom.typedAnswer.value = 'takecareof';
  app.checkTypedAnswer();
  assert.equal(result, 'failure');
});

test('advanced progress cannot overwrite existing easy September progress', () => {
  const old = { Bella: {stars: 8, completed: {sep_01_bill: {times: 1}}, history: []} };
  const storage = new Map([['bella_spelling_profile_v4', JSON.stringify(old)]]);
  const app = Object.create(appPrototype(storage));
  app.currentLevel = 'advanced';
  app.profiles = app.loadProfiles();
  assert.equal(app.profiles.Bella.stars, 0);
  app.profiles.Bella.stars = 1;
  app.saveProfiles();
  app.currentLevel = 'easy';
  assert.equal(app.loadProfiles().Bella.stars, 8);
  assert.equal(app.loadProfiles().Bella.completed.sep_01_bill.times, 1);
  app.currentLevel = 'advanced';
  assert.equal(app.loadProfiles().Bella.stars, 1);
});

test('textbook lesson 5 is selectable with complete spelling prompts and keeps the dated default', () => {
  const bank = data.banks.find(entry => entry.id === 'textbook-lesson-5');
  assert.ok(bank);
  assert.equal(bank.words.length, 47);
  assert.equal(new Set(bank.words.map(word => word.id)).size, 47);
  assert.deepEqual(bank.words.slice(0, 5).map(word => word.word), ['metro', 'lost', 'map', 'ask', 'Excuse me']);
  for (const target of ['bike', 'bicycle', 'go sightseeing']) {
    assert.ok(bank.words.some(word => word.word === target), target);
  }
  for (const word of bank.words) {
    assert.ok(bank.weeks.find(week => week.id === word.week)?.days.includes(word.day));
    assert.notEqual(word.sentence, word.sentenceComplete, word.word);
    assert.ok(word.sentence.includes(word.clue), word.word);
    assert.ok(data.answersMatch(word.word.toUpperCase(), word.word), word.word);
  }
  const today = new Date('2026-12-06T04:00:00Z');
  assert.equal(data.selectInitialLesson([bank], today).word.word, 'metro');
  assert.equal(data.selectInitialLesson(data.banks, today).bank.id, '2026-12');
});

test('December bank preserves the original 60 words and selects the correct teaching date', () => {
  const december = data.banks.find(bank => bank.id === '2026-12');
  assert.ok(december);
  const dates = [1, 2, 3, 4, 7, 8, 9, 10, 11, 14, 15, 16].map(day => '12/' + day);
  assert.deepEqual(december.words.slice(0, 60).map(word => word.date), dates.flatMap(date => Array(5).fill(date)));
  assert.equal(new Set(december.words.slice(0, 60).map(word => word.id)).size, 60);
  for (const entry of december.words) {
    assert.ok(entry.sentence.includes(entry.clue), entry.word);
    assert.equal(entry.sentence.replace(entry.clue, entry.word), entry.sentenceComplete, entry.word);
  }
  const pick = iso => data.selectInitialLesson(data.banks, new Date(iso)).word.date;
  assert.equal(pick('2026-12-06T15:59:00Z'), '12/4');
  assert.equal(pick('2026-12-06T16:00:00Z'), '12/7');
  assert.equal(pick('2026-12-17T02:00:00Z'), '12/17');
});

test('advanced spelling reveals the full answer after three nonempty mistakes', () => {
  const app = Object.create(appPrototype());
  app.currentLevel = 'advanced';
  app.isSolved = false;
  app.typedMistakes = 0;
  app.getCurrentWord = () => ({word: 'take care of'});
  app.handleSuccess = () => assert.fail('a revealed answer must not award credit');
  app.handleFailure = () => {};
  app.dom = {typedAnswer: {value: ''}, answerMessage: {textContent: ''}};
  const submit = value => {
    app.dom.typedAnswer.value = value;
    app.checkTypedAnswer();
    return app.dom.answerMessage.textContent;
  };
  assert.doesNotMatch(submit('takecareof'), /take care of/);
  assert.doesNotMatch(submit('   '), /take care of/);
  assert.doesNotMatch(submit('take care'), /take care of/);
  assert.match(submit('take care off'), /take care of/);
  assert.equal(app.isSolved, false);
});

test('mistake streak resets on a miss and clears after three independent rounds', () => {
  const app = Object.create(appPrototype());
  const word = {id: 'test-word'};
  app.currentUser = 'Bella';
  app.profiles = {Bella: {}};
  app.saveProfiles = () => {};
  app.beginUnit();
  app.recordMistake(word);
  app.recordIndependentCorrect(word);
  assert.equal(app.profiles.Bella.mistakes[word.id], 0);
  app.beginUnit();
  app.recordIndependentCorrect(word);
  app.recordIndependentCorrect(word);
  assert.equal(app.profiles.Bella.mistakes[word.id], 1);
  app.recordMistake(word);
  assert.equal(app.profiles.Bella.mistakes[word.id], 0);
  for (let i = 0; i < 3; i++) {
    app.beginUnit();
    app.recordIndependentCorrect(word);
  }
  assert.equal(Object.hasOwn(app.profiles.Bella.mistakes, word.id), false);
});

test('unit mistakes are replayed once after confirming unit completion', () => {
  const app = Object.create(appPrototype());
  const words = [{id: 'a'}, {id: 'b'}];
  app.beginUnit();
  app.words = words;
  app.unitMistakes.add('a');
  app.currentIndex = 1;
  app.loadWord = index => { app.currentIndex = index; };
  let advanced = false;
  let confirmation;
  app.advanceToNextDay = () => { advanced = true; };
  app.showUnitCompletion = (heading, message, button, proceed) => {
    confirmation = {heading, message, button, proceed};
  };
  app.handleNextWord();
  assert.deepEqual(app.words.map(word => word.id), ['a', 'b']);
  assert.equal(confirmation.heading, '這個單元已完成！');
  assert.match(confirmation.message, /1 題/);
  confirmation.proceed();
  assert.deepEqual(app.words.map(word => word.id), ['a']);
  assert.equal(advanced, false);
  app.handleNextWord();
  assert.equal(confirmation.heading, '錯題複習完成！');
  confirmation.proceed();
  assert.equal(advanced, true);
});

test('a perfect unit shows completion and continues without a review round', () => {
  const app = Object.create(appPrototype());
  app.beginUnit();
  let advanced = false;
  app.advanceToNextDay = () => { advanced = true; };
  let showedCompletion = false;
  app.showUnitCompletion = (heading, message, button, proceed) => {
    showedCompletion = true;
    assert.equal(heading, '這個單元已完成！');
    assert.equal(message, '這次全部答對！');
    assert.equal(advanced, false);
    proceed();
  };
  app.finishUnit();
  assert.equal(showedCompletion, true);
  assert.equal(advanced, true);
});

test('Bella remembers the main practice mode across app instances', () => {
  const storage = new Map();
  const first = Object.create(appPrototype(storage));
  assert.equal(first.loadPreferredLevel(), 'easy');
  first.savePreferredLevel('advanced');
  const reopened = Object.create(appPrototype(storage));
  assert.equal(reopened.loadPreferredLevel(), 'advanced');
  reopened.savePreferredLevel('easy');
  assert.equal(first.loadPreferredLevel(), 'easy');
});
