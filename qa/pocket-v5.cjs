'use strict';

const assert = require('node:assert/strict');
const { answerQuestion, CHANNELS, REVIEWED } = require('../knowledge.js');
const data = require('../trip-data.js');
const decisions = require('../trip-decisions.js');
const pocket = require('../trip-pocket.js');

const cases = [
  ['如果九水关闭怎么办？', undefined, 'contingency:backup', 'taiqing'],
  ['What if Jiushui is closed?', undefined, 'contingency:backup', 'taiqing'],
  ['如果那里闭园怎么办？', 'yangkou', 'contingency:backup', 'taiqing'],
  ['如果索道停运怎么办？', 'jufeng', 'contingency:cable', 'jufeng'],
  ['Can I visit Taiqing without a cableway?', undefined, 'contingency:cable', 'taiqing'],
  ['如果九水下雨怎么办？', 'jiushui', 'contingency:weather', undefined],
  ['九水今天开放吗？', 'jiushui', 'live', undefined],
  ['太清索道停运了吗？', 'taiqing', 'live', undefined],
  ['如果今天九水关闭了吗？', 'jiushui', 'live', undefined]
];
for (const [q, context, expected, target] of cases) {
  const answer = answerQuestion(q, 'zh', context);
  assert.equal(answer.id, expected, q);
  if (target) {
    assert.equal(answer.cards[0].tripSelection, target);
    assert.equal(answer.cards[0].tripPace, 'compact');
    assert.equal(answer.contextArea, target);
  }
  if (expected === 'contingency:weather') assert.equal(answer.contextArea, null);
}

for (const area of Object.keys(data.routes)) {
  for (const pace of ['compact', 'extended']) {
    const file = pocket.create(area, pace, data, decisions, CHANNELS, REVIEWED);
    assert.equal(file.filename, `laoshan-${area}-${pace}-bilingual.html`);
    assert.match(file.html, /^<!doctype html>/);
    assert.match(file.html, /LAOSHAN POCKET ITINERARY/);
    assert.match(file.html, /tel:053296616/);
    assert.match(file.html, /官方依据/);
    assert.doesNotMatch(file.html, /<(?:script|img|iframe|link)(?: |>|\/)/i);
    assert.equal((file.html.match(/href="https:\/\/uri\.amap\.com\/search\?/g) || []).length, data.routes[area][pace].length);
  }
}
assert.equal(pocket.create('__proto__', 'compact', data, decisions, CHANNELS, REVIEWED), null);
assert.equal(pocket.create('jiushui', 'unknown', data, decisions, CHANNELS, REVIEWED), null);
console.log('通过 9 条变化预案及实时边界场景，10 种双语离线行程卡内容通过校验。');
