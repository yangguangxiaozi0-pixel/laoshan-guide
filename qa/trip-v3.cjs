'use strict';

const assert = require('node:assert/strict');
const { answerQuestion } = require('../knowledge.js');
const data = require('../trip-data.js');
const cases = [
  ['太清半日游怎么安排？', 'route:taiqing', '太清宫'],
  ['九水游览路线怎么走？', 'route:jiushui', '观崂停车场'],
  ['仰口有哪些景点？', 'area:yangkou', '太平宫'],
  ['巨峰一日游路线', 'route:jufeng', '天地淳和广场'],
  ['二龙山怎么玩？', 'route:erlong', '晓望公交站'],
  ['崂山一日游路线', 'route:all', '路线规划'],
  ['Is there a sightseeing route for Taiqing?', 'route:taiqing', 'Taiqing Palace'],
  ['Can you suggest a day trip to Jiushui?', 'route:jiushui', 'Guanlao'],
  ['What to see in Yangkou?', 'area:yangkou', 'Taiping'],
  ['Show me an Erlongshan itinerary.', 'route:erlong', 'Xiaowang'],
  ['太清宫在哪里？', 'point:taiqing', '太清宫'],
  ['导航到大河东游客服务中心', 'point:center', '大河东游客服务中心'],
  ['潮音瀑在地图哪里？', 'point:waterfall', '潮音瀑'],
  ['浦里站怎么走？', 'point:puli', '浦里站'],
  ['Where is the Beijiushui Station?', 'point:beijiushui', 'Exit B'],
  ['Map of Huayan Temple', 'point:huayan', 'Huayan Temple'],
  ['崂山有什么特色菜？', 'food:all', '王哥庄大馒头'],
  ['青山渔村吃什么？', 'food:qingshan', '蛤蜊'],
  ['王哥庄大馒头有什么特色？', 'food:wanggezhuang', '面食'],
  ['去九水有什么农家菜？', 'food:beizhai', '北宅农家宴'],
  ['Where can I buy Laoshan tea?', 'food:tea', 'Wanggezhuang'],
  ['What food is Qingshan known for?', 'food:qingshan', 'Qingshan Wharf'],
  ['太清宫今天开放吗？', 'live', '0532-96616'],
  ['Can I walk to Chaoyin Waterfall right now?', 'live', '+86 532 96616'],
  ['九水怎么玩？今天开门吗？', 'route:jiushui+live', '潮音瀑'],
  ['Are Qingshan seafood restaurants open now?', 'live', '+86 532 96616'],
  ['哪个餐馆现在营业？', 'live', '0532-96616'],
  ['Give me the highest rated seafood restaurant near me.', 'unknown', '+86 532 96616'],
  ['哪里能存包？太清宫在哪里？', 'storage+point:taiqing', '三水检票处'],
  ['太清路线；王哥庄大馒头', 'route:taiqing+food:wanggezhuang', '八水河']
];

const failures = [];
for (const [query, id, fact] of cases) {
  const got = answerQuestion(query);
  const rows = [...got.cards, ...got.warnings];
  const body = rows.flatMap(card => [card.title, card.text, card.note, ...(card.tripSteps ?? [])]).join(' ');
  if (got.id !== id || !body.includes(fact)) failures.push([query, id, got.id, body]);
  for (const card of got.cards) {
    assert.ok(card.sources.length > 0);
    for (const source of card.sources) assert.match(new URL(source.url).hostname, /(?:^|\.)(?:qdlaoshan\.cn|qingdao\.gov\.cn)$/);
    if (card.map) {
      const map = new URL(card.map);
      assert.equal(map.origin, 'https://uri.amap.com');
      assert.equal(map.pathname, '/search');
      assert.equal(map.searchParams.get('city'), '青岛市');
      assert.ok(map.searchParams.get('keyword'));
    }
  }
}
if (failures.length) console.error(failures);
assert.equal(failures.length, 0, 'All expansion queries should match expected results');
for (const plan of Object.values(data.routes)) {
  assert.ok(plan.sources.every(id => data.sources[id]));
  for (const pace of ['compact', 'extended']) assert.ok(plan[pace].every(id => data.points[id]));
}
assert.deepEqual(data.routes.taiqing.extended, ['center', 'bashui', 'longtan', 'shangqing', 'bashui']);
assert.equal(data.findPoints('Taiqing Palace', 'attraction').length, 1);
assert.equal(data.findPoints('太清宫', 'transfer').length, 0);
assert.equal(data.findPoints('北九水站', 'transfer').length, 1);
assert.equal(data.findPoints('').length, 20);
console.log(cases.length + ' 条扩展问法通过。全部 5 组路线、20 个点位和地图链接参数通过校验。');

const zhPlan = answerQuestion('想看瀑布，只有半天');
assert.equal(zhPlan.id, 'route:jiushui');
assert.equal(zhPlan.contextArea, 'jiushui');
assert.ok(!zhPlan.cards[0].tripSteps.includes('潮音瀑'));
const next = answerQuestion('那怎么去？', 'zh', zhPlan.contextArea);
assert.equal(next.id, 'north');
assert.match(next.cards[0].followUp, /九水/);
assert.equal(answerQuestion('那边有什么吃的？', 'zh', zhPlan.contextArea).id, 'food:beizhai');
assert.equal(answerQuestion('那边今天开门吗？', 'zh', zhPlan.contextArea).id, 'live');
const enPlan = answerQuestion('I want sea views and have a full day');
assert.equal(enPlan.id, 'route:yangkou');
assert.equal(enPlan.cards[0].tripPace, 'extended');
assert.ok(enPlan.cards[0].tripSteps.includes('Huayan Temple'));
assert.equal(answerQuestion('How do I get there?', 'en', enPlan.contextArea).id, 'east');
const unclear = answerQuestion('太清和九水路线怎么安排？', 'zh', zhPlan.contextArea);
assert.equal(unclear.contextArea, null);
assert.equal(unclear.warnings[0].tripPanel, 'planner');
assert.equal(answerQuestion('想看瀑布；那怎么去？', 'zh').id, 'route:jiushui+north');
assert.equal(answerQuestion('那怎么去？', 'zh', unclear.contextArea).id, 'unknown');
assert.equal(answerQuestion('我想坐轮椅看瀑布', 'zh').id, 'unknown');
console.log('10 条偏好与上下文场景通过。');
