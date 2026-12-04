'use strict';

const assert = require('node:assert/strict');
const { answerQuestion } = require('../knowledge.js');
const { request, preferences, shareFragment, readShare } = require('../trip-decisions.js');

const profiles = [
  ['想看海景，只有 3 小时，坐地铁', 'yangkou', 'compact', 3],
  ['想看瀑布，有三个小时，坐公交', 'jiushui', 'compact', 3],
  ['I want coastal views and have 3 hours by metro', 'yangkou', 'compact', 3],
  ['想看古建，带老人，尽量少走', 'taiqing', 'compact', null],
  ['I want a mountain hike and have a full day', 'jufeng', 'extended', null],
  ['二龙山半日游怎么安排', 'erlong', 'compact', null]
];
for (const [question, area, pace, hours] of profiles) {
  const reply = answerQuestion(question);
  assert.equal(reply.id, 'route:' + area);
  assert.equal(reply.contextArea, area);
  assert.equal(reply.cards[0].tripPace, pace);
  assert.equal(reply.cards[0].decision.preferences.hours, hours);
}
const revisited = answerQuestion('改成一天', 'zh', 'jiushui');
assert.equal(revisited.id, 'route:jiushui');
assert.equal(revisited.cards[0].tripPace, 'extended');
assert.ok(revisited.cards[0].tripSteps.includes('潮音瀑'));
assert.match(revisited.cards[0].followUp, /九水/);
assert.equal(answerQuestion('Make it a half-day visit', 'en', 'jufeng').cards[0].tripPace, 'compact');
assert.equal(answerQuestion('改成一天').id, 'unknown');

for (const [q, want] of [
  ['太清和仰口怎么选？', ['taiqing', 'yangkou']],
  ['Taiqing vs. Yangkou: which should I choose?', ['taiqing', 'yangkou']],
  ['想看海和瀑布，只有半天', ['yangkou', 'jiushui']]
]) {
  const answer = answerQuestion(q);
  assert.equal(answer.id, 'compare:areas');
  assert.deepEqual(answer.cards[0].compare.areas, want);
  assert.equal(answer.contextArea, null);
}
assert.equal(answerQuestion('太清和仰口怎么选？我想看海景；').id, 'compare:areas+route:yangkou');
assert.equal(answerQuestion('想看海，太清和仰口怎么选？').cards[0].compare.preferred, 'yangkou');
assert.equal(answerQuestion('今天想看海，仰口开放吗？').id, 'live');
assert.equal(answerQuestion('想去太清怎么买票？').id, 'booking');
assert.equal(answerQuestion('想用轮椅看海').id, 'unknown');
assert.equal(request('太清和仰口哪个地铁站换乘'), null);
assert.equal(preferences('想看海景 0.25 小时').hours, null);
assert.equal(preferences('想看海景 3.5 小时').hours, 3.5);

for (const area of ['taiqing', 'yangkou', 'jiushui', 'jufeng', 'erlong']) {
  for (const pace of ['compact', 'extended']) {
    for (const lang of ['zh', 'en']) {
      assert.deepEqual(readShare(shareFragment(area, pace, lang)), { area, pace, lang });
    }
  }
}
assert.equal(readShare('#plan=constructor.extended.en'), null);
assert.equal(readShare('#plan=jiushui.compact.zh&t=hidden'), null);
assert.equal(shareFragment('unknown', 'compact', 'zh'), '#trip');
console.log('通过行程偏好、对比、追问、实时边界和 20 种分享组合检查。');
