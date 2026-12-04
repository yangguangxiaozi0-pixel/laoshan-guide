'use strict';
const assert = require('node:assert/strict');
const { existsSync } = require('node:fs');
const { join } = require('node:path');
const { seasonFor, imageFor, exampleFor, guideFor } = require('../seasonal-hero.js');
const { answerQuestion, CHANNELS } = require('../knowledge.js');

for (const [time, expected] of [
  ['2026-02-28T15:59:59Z', 'winter'], ['2026-02-28T16:00:00Z', 'spring'],
  ['2026-05-31T15:59:59Z', 'spring'], ['2026-05-31T16:00:00Z', 'summer'],
  ['2026-08-31T15:59:59Z', 'summer'], ['2026-08-31T16:00:00Z', 'autumn'],
  ['2026-11-30T15:59:59Z', 'autumn'], ['2026-11-30T16:00:00Z', 'winter'],
  ['2027-01-01T00:00:00Z', 'winter']
]) assert.equal(seasonFor(new Date(time)), expected, time);

for (const [season, id] of Object.entries({ spring: 'season:spring', summer: 'view:coast', autumn: 'view:autumn', winter: 'winter' })) {
  for (const mobile of [true, false]) assert.ok(existsSync(join(__dirname, '..', imageFor(season, mobile))));
  for (const language of ['zh', 'en']) {
    const [, query] = exampleFor(season, language);
    const reply = answerQuestion(query, language);
    assert.equal(reply.id, id, query);
    assert.equal(reply.language, language, query);
    assert.ok(reply.cards[0].sources.length, query);
    const visit = answerQuestion(guideFor(season, language), language);
    assert.equal(visit.id, 'season:' + season);
    assert.equal(visit.language, language);
    assert.ok(visit.cards[0].planning && visit.cards[0].channels);
    assert.ok(visit.cards[0].sources.every(source => source.url.startsWith('https://')));
    assert.equal(visit.cards[0].areaItems.length, 2);
    for (const stop of visit.cards[0].areaItems) {
      assert.ok(answerQuestion(stop.question, language).cards[0]?.sources.length, stop.question);
    }
  }
}

const season = seasonFor();
const questions = [
  ['春天去崂山有什么好玩的', 'season:spring', /太清宫.*华严/],
  ['崂山春天玩什么', 'season:spring', /山地杜鹃/],
  ['崂山春天什么时候能看见樱花', 'season:spring', /花期/],
  ['Is Laoshan worth visiting in spring?', 'season:spring', /Huayan/],
  ['夏天可以去哪玩', 'season:summer', /九水.*仰口海滩/],
  ['6月怎么玩', 'season:summer', /冷翠峡.*潮音瀑/],
  ['秋天有什么好玩的', 'season:autumn', /九水.*银杏/],
  ['12月崂山怎么玩', 'season:winter', /太清宫.*耐冬/],
  ['十二月份去哪儿逛', 'season:winter', /太清宫/],
  ['May I visit Laoshan in winter?', 'season:winter', /camellias/],
  ['What can I do in December?', 'season:winter', /Taiqing Palace/],
  ['这个时候怎么玩', 'season:' + season],
  ['What can I do in the current season?', 'season:' + season],
  ['这个月去哪儿看海', 'view:coast', /仰口海滩/],
  ['Where can I see the sea this month?', 'view:coast', /Yangkou Beach/],
  ['12月去崂山几点开门', 'winter', /07:30–17:00.*12 月 31 日/],
  ['What are the winter opening hours?', 'winter', /07:30–17:00.*December 31/],
  ['6月崂山几点开园', 'spring', /07:00–17:30/],
  ['冬天能游泳吗', 'safetyRules'],
  ['冬天去太清怎么换乘', 'south'],
  ['二月太清宫门票多少钱', 'field:64'],
  ['这个月九水开放吗', 'live'],
  ['这个月还有红叶吗', 'live'],
  ['这个月有积雪吗', 'live', /预报/],
  ['这周末还能看到红叶吗', 'live', /能见度/],
  ['青岛冬天有什么好玩', 'unknown']
];
for (const [query, id, pattern] of questions) {
  const answer = answerQuestion(query);
  assert.equal(answer.id, id, query);
  const card = answer.cards[0] ?? answer.warnings[0];
  assert.ok(card.sources.length, query);
  if (pattern) assert.match([card.title, card.text, card.note, ...((card.areaItems ?? []).map(stop => stop.text))].join(' '), pattern, query);
  if (id === 'live') {
    assert.ok(card.channels);
    assert.ok(card.text.includes(CHANNELS.phone) || card.text.includes('+86 532 96616'));
  }
}
const prior = answerQuestion('春天怎么玩');
assert.equal(answerQuestion('那冬天呢', 'zh', prior.contextArea, prior.contextTopic).id, 'season:winter');
assert.equal(answerQuestion('春天怎么玩；冬天几点开园').id, 'season:spring+winter');
console.log('Shanghai season boundaries, WebP assets, 16 bilingual season buttons and ' + questions.length + ' query and live-status cases passed.');
