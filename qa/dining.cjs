'use strict';

const assert = require('node:assert/strict');
const { answerQuestion } = require('../knowledge.js');

const cases = [
  ['山上还有啥好吃的吗？', 'food:all', /青山.*王哥庄.*北宅/],
  ['爬完山吃点啥？', 'food:all', /青山/],
  ['有啥能吃的？', 'food:all', /王哥庄/],
  ['爬完山想吃点东西', 'food:all', /炖鱼/],
  ['Any good places to eat on the mountain?', 'food:all', /Qingshan/],
  ['What’s good to eat up there?', 'food:all', /Beizhai/],
  ['Where can I grab a bite after the hike?', 'food:all', /Wanggezhuang/],
  ['太清有啥好吃的？', 'food:qingshan', /蛤蜊/],
  ['仰口附近有什么吃的？', 'food:wanggezhuang', /王哥庄/],
  ['Where can I eat near Jiushui?', 'food:beizhai', /Beizhai/],
  ['爬巨峰在哪儿吃饭？', 'food-near:jufeng', /大河东游客服务中心/],
  ['二龙山吃饭去哪儿？', 'food-near:erlong', /晓望/],
  ['哪里能买崂山茶？', 'food:tea', /王哥庄/],
  ['海鲜有啥推荐？', 'food:qingshan', /蛤蜊/],
  ['想吃本地大馒头', 'food:wanggezhuang', /王哥庄/],
  ['九水怎么走，附近有啥吃的？', 'north+food:beizhai', /北宅/],
  ['山上有啥好吃的, 今天开放吗？', 'food:all+live', /0532-96616/],
  ['太清和九水哪里有吃的？', 'food:all', /北宅/],
  ['门票多少钱，怎么预约？', 'price+booking', /实名/],
  ['山上哪家餐厅现在还开着？', 'live', /商家/],
  ['九水饭店营业到几点？', 'unknown', /商家/],
  ['青山渔村人均多少钱？', 'unknown', /商家/],
  ['哪家海鲜店离我最近？', 'unknown', /商家/],
  ['Is there a guaranteed peanut-free meal near Taiqing?', 'unknown', /business/],
  ['停车场在哪里？', 'parking', /车/],
  ['太清宫在哪里？', 'point:taiqing', /太清宫/]
];

let fails = 0;
for (const [q, id, expected] of cases) {
  const result = answerQuestion(q);
  const body = [...result.cards, ...result.warnings].map(card => [card.title, card.text, card.note].join(' ')).join(' ');
  try {
    assert.equal(result.id, id);
    assert.match(body, expected);
    assert.ok(result.cards.every(card => card.sources.length > 0));
    for (const warning of result.warnings) assert.match(warning.text, /(?:0532-96616|\+86 532 96616)/);
    if (id.startsWith('food-near:')) assert.match(result.cards[0].map, /^https:\/\/uri\.amap\.com\/search\?/);
  } catch (error) {
    fails += 1;
    console.error(q, error.message);
  }
}

const named = answerQuestion('仰口附近有什么吃的？');
assert.equal(named.contextArea, 'yangkou');
assert.equal(named.contextTopic, 'food');
assert.equal(answerQuestion('那附近呢？', 'zh', named.contextArea, named.contextTopic).id, 'food:wanggezhuang');
assert.equal(answerQuestion('那九水呢？', 'zh', named.contextArea, named.contextTopic).id, 'food:beizhai');
assert.equal(answerQuestion('那附近呢？', 'zh', 'yangkou').id, 'unknown');
assert.equal(answerQuestion('那边有啥好吃的？', 'zh', 'jiushui').id, 'food:beizhai');
assert.equal(answerQuestion('那边今天哪家开门？', 'zh', 'jiushui', 'food').id, 'live');
assert.equal(answerQuestion('那怎么去？', 'zh', 'yangkou', 'food').id, 'east');
assert.equal(answerQuestion('那怎么预约呢？', 'zh', 'yangkou', 'food').id, 'booking');
assert.equal(answerQuestion('What about Taiqing?', 'en', 'yangkou', 'food').id, 'food:qingshan');
assert.equal(answerQuestion('太清和九水哪里有吃的？', 'zh', 'yangkou', 'food').contextArea, null);
assert.equal(fails, 0);
console.log(cases.length + ' 条餐饮口语、混合问句和安全边界，以及 10 条上下文场景通过。');
