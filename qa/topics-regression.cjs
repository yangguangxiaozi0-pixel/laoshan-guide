'use strict';
const assert = require('node:assert/strict');
const field = require('../field-guide');
const { answerQuestion, guideAnswer } = require('../knowledge');
const { groupedSearch, topics, numbersFor, stages, featured } = require('../topic-guide');

const ids = Object.keys(topics).flatMap(numbersFor).sort((a, b) => a - b);
assert.deepEqual(ids, Array.from({ length: 500 }, (_, index) => index + 1));
const coveredTopics = new Set(Object.entries(stages).filter(([key]) => key !== 'all').flatMap(([, stage]) => stage.topics));
assert.deepEqual([...coveredTopics].sort(), Object.keys(topics).sort());
for (const [key, numbers] of Object.entries(featured)) {
  assert.equal(new Set(numbers).size, 4, key);
  for (const number of numbers) {
    assert.ok(numbersFor(key).includes(number), key + ' ' + number);
    for (const language of ['zh', 'en']) {
      const question = '第 ' + number + ' 问';
      const answer = answerQuestion(question, language, undefined, undefined, language);
      const card = answer.cards[0] ?? answer.warnings[0];
      assert.equal(answer.id, 'field:' + number);
      assert.equal(card.answerLanguage, language, question);
      assert.ok(card.sources.length, question);
      if (answer.type === 'official') assert.ok(card.channels && card.faqSearchLink, question);
    }
  }
}
assert.ok(groupedSearch('granite boulders', 'zh').get('culture').some(item => item.number === 276));
assert.equal(groupedSearch('Can I save a trail map on my phone?', 'en').get('services')[0].number, 124);
for (const id of ['north', 'east', 'erlong', 'transport']) {
  const card = guideAnswer(id, 'en').cards[0];
  assert.match(card.text, /Metro Line 11 \(蓝谷快线\)/);
  assert.equal(card.sources[0].published, '2026-10-12');
}
for (const keyword of ['厕所', '有厕所吗', 'toilet']) {
  const matches = groupedSearch(keyword, 'en');
  assert.equal(matches.size, 1);
  assert.deepEqual(matches.get('services').map(item => item.number), [118, 147, 194]);
}
for (const keyword of ['轮椅', 'wheelchair']) {
  const matches = groupedSearch(keyword, 'en');
  assert.ok(!matches.has('services'));
  assert.ok(matches.get('access').some(item => item.number === 452 && item.language === 'en'));
}
assert.ok(groupedSearch('ticket', 'en').get('admission').some(item => item.language === 'en'));
assert.equal(field.targeted('太清宫要单独买票吗').number, 64);

const emergencies = [
  '急救电话是多少', '报警电话', '120电话是多少', '110', '119', '120', '急救', '报警',
  '受伤了怎么办', '迷路了怎么办', '中暑了怎么办', '今天受伤了怎么办', '有人晕倒了怎么办',
  'What is the emergency number?', 'Call an ambulance', 'I am injured',
  'What should I do if I get lost on a Laoshan trail?', 'My child is missing in the scenic area'
];
for (const question of emergencies) {
  const { cards } = answerQuestion(question);
  assert.ok(cards[0]?.emergency, question);
  assert.deepEqual([...cards[0].phones].sort(), ['110', '119', '120'], question);
  for (const number of ['110', '119', '120', '96616']) assert.ok(cards[0].text.includes(number), question);
}

const guards = [
  ['紧急求助', ['emergency', 'medical', 'police', 'rescue'], ['120 元的门票怎么买？', '景区旅游电话是多少？', '下雨还开放吗？']],
  ['自驾', ['driving'], ['怎么坐地铁去太清？', '不自驾怎么去太清？', '大河东停车免费吗？']],
  ['投诉', ['complaint'], ['山上还有啥好吃的吗？', '太清附近吃什么？', '仰口有没有本地小吃？']],
  ['串区', ['dayConnections'], ['主要景区有哪些？', '九水怎么去？', '太清和仰口怎么选？']],
  ['索道', ['cableways'], ['太清索道今天开吗？', '景区索道票价表在哪？', '哪些景区的门票多少钱？']],
  ['儿童购票', ['field:60'], ['小孩可以单独进景区吗？', '带小孩怎么玩？', '太清宫要不要单独买票？']],
  ['宠物入园', ['pets', 'field:459'], ['酒店可以带狗入住吗？', '导盲犬可以进景区吗？', '宠物寄养在哪？']]
];
for (const [rule, blocked, questions] of guards) {
  for (const question of questions) assert.ok(!blocked.includes(answerQuestion(question).id), rule + ' 抢答 ' + question);
}
console.log('500 topic assignments, six trip stages, 48 bilingual featured answers, 18 emergency prompts and 21 negative intent checks passed.');
