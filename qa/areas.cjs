'use strict';

const assert = require('node:assert/strict');
const { answerQuestion, CHANNELS } = require('../knowledge.js');

const cases = [
  ['主要景区有哪些', 'directory:all'],
  ['崂山一共有几个游览区？', 'directory:all'],
  ['崂山都分哪几个景区', 'directory:all'],
  ['崂山有哪些值得去的地方？', 'directory:all'],
  ['有什么好玩的？', 'directory:all'],
  ['崂山有什么必看的景点？', 'directory:all'],
  ['介绍一下崂山的主要景区', 'directory:all'],
  ['崂山景区导览图', 'directory:all'],
  ['Which are the main scenic areas?', 'directory:all'],
  ['What to see in Laoshan?', 'directory:all'],
  ['How many scenic areas does Laoshan have?', 'directory:all'],
  ['List the top sights in Laoshan', 'directory:all'],
  ['崂山南线有哪些景区？', 'directory:south'],
  ['北线有哪些主要景点？', 'directory:north'],
  ['What can I see on the east route?', 'directory:east'],
  ['Which scenic areas are on the north route?', 'directory:north'],
  ['仰口有哪些景点？', 'area:yangkou'],
  ['What to see in Yangkou?', 'area:yangkou'],
  ['华严值得看什么？', 'area:huayan'],
  ['华楼是个什么地方？', 'area:hualou'],
  ['What is Erlongshan known for?', 'area:erlong'],
  ['What are the highlights of Taiqing?', 'area:taiqing'],
  ['流清湾有什么看点？', 'area:liuqing'],
  ['潮音瀑属于哪个游览区？', 'area:jiushui'],
  ['太清宫在哪个景区？', 'area:taiqing'],
  ['What area is Taiping Palace in?', 'area:yangkou'],
  ['华严寺属于哪个景区？', 'area:huayan'],
  ['主要景区有哪些，华楼今天开吗？', 'directory:all+live'],
  ['有哪些景区今天开放？', 'live'],
  ['崂山哪些游览区开放？', 'live'],
  ['Which attractions are open?', 'live'],
  ['青岛有哪些景区？', 'unknown'],
  ['太清和仰口怎么选？', 'compare:areas'],
  ['太清宫在哪里？', 'point:taiqing'],
  ['九水怎么去？', 'north'],
  ['哪些景区的门票多少钱？', 'price']
];

const fails = [];
for (const [q, expected] of cases) {
  const result = answerQuestion(q);
  if (result.id !== expected) fails.push([q, expected, result.id]);
  for (const card of result.cards) assert.ok(card.sources.length > 0, q);
  for (const warning of result.warnings) assert.ok(warning.text.replaceAll('+86 532 96616', CHANNELS.phone).includes(CHANNELS.phone), q);
}
if (fails.length) console.error(fails);
assert.equal(fails.length, 0);

for (const [question, lang] of [['主要景区有哪些', 'zh'], ['What are the main scenic areas?', 'en']]) {
  const { language, cards: [card], contextArea } = answerQuestion(question);
  assert.equal(language, lang);
  assert.equal(contextArea, null);
  assert.equal(card.areaItems.length, 7);
  assert.equal(new Set(card.areaItems.map(item => item.name)).size, 7);
  assert.ok(card.sources.some(source => /Index-daolan\.html$/.test(source.url)));
  assert.ok(card.sources.some(source => source.published === '2026-10-12'));
  for (const item of card.areaItems) assert.match(answerQuestion(item.question).id, /^area:/);
}
const overview = answerQuestion('主要景区有哪些？');
assert.equal(answerQuestion('分别有什么特色？', 'zh', overview.contextArea, overview.contextTopic).id, 'directory:all');
const hualou = answerQuestion('华楼呢？', 'zh', overview.contextArea, overview.contextTopic);
assert.equal(hualou.id, 'area:hualou');
assert.match(hualou.cards[0].text, /华表峰.*华楼宫/);
assert.equal(answerQuestion('那怎么去？', 'zh', hualou.contextArea, hualou.contextTopic).id, 'north');
assert.equal(answerQuestion('How do I get there?', 'en', hualou.contextArea, hualou.contextTopic).id, 'north');
assert.equal(answerQuestion('那九水呢？', 'zh', hualou.contextArea, hualou.contextTopic).id, 'area:jiushui');
assert.equal(answerQuestion('那怎么去？', 'zh', 'yangkou', 'food').id, 'east');
console.log(cases.length + ' 条游览区问法及总览、来源和追问检查通过。');
