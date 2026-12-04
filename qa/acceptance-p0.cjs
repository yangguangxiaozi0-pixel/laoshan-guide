'use strict';
const assert = require('node:assert/strict');
const { answerQuestion, CHANNELS } = require('../knowledge.js');

const cases = [
  ['急救电话是多少？', 'emergency', /110.*119.*120.*0532-96616/],
  ['报警电话？', 'police', /110/],
  ['受伤了怎么办？', 'medical', /120/],
  ['夜爬被困打哪个电话？', 'rescue', /119/],
  ['景区湿滑有老人跌倒怎么办？', 'medical', /120/],
  ['迷路了怎么办？', 'rescue', /119/],
  ['中暑了怎么办？', 'medical', /120/],
  ['可以夜爬吗？', 'safetyRules', /禁止夜间入山/],
  ['能露营吗？', 'safetyRules', /宿营/],
  ['能游泳吗？', 'safetyRules', /禁止下水/],
  ['景区能抽烟吗？', 'safetyRules', /吸烟/],
  ['自驾怎么去太清？', 'driving', /大河东.*停.*观光车/],
  ['吃饭被宰怎么办？', 'complaint', /12345.*12315/],
  ['一天能串哪些景区？', 'dayConnections', /仰口.*华严.*九水.*华楼.*末班/],
  ['哪些景区最省力？', 'cableways', /少爬坡/],
  ['哪些景区有索道？', 'cableways', /巨峰.*仰口.*太清.*停运/],
  ['小孩要买票吗？', 'field:60', /1\.4\s*米/],
  ['一米二以下要票吗？', 'field:60', /1\.4\s*米/],
  ['带狗能进吗？', 'pets', /宠物.*入园/],
  ['有厕所吗？', 'restrooms', /导览图/],
  ['门票包含观光车吗？', 'field:52', /费用包含/],
  ['从青岛北站怎么去仰口？', 'yangkouFromNorth', /浦里.*620.*926/],
  ['带老人怎么玩？', 'field:10', /太清.*仰口/],
  ['带小孩怎么玩？', 'field:11', /仰口.*太清/],
  ['有轮椅吗？', 'field:452', /轮椅/],
  ['附近有医院吗？', 'field:336', /120/],
  ['只有半天怎么玩？', 'field:9', /太清宫/],
  ['Does Taiqing Palace need a separate ticket?', 'field:64', /separately ticketed/],
  ['Where is the toilet?', 'restrooms', /map/i],
  ['Is the shuttle included in the ticket?', 'field:52', /included/i],
  ['Are children free?', 'field:60', /1\.4\s*m/],
  ['What is the emergency number?', 'emergency', /110.*119.*120.*\+86 532 96616/],
  ['Is the trail wheelchair accessible?', 'field:452', /wheelchair/i],
  ['How tall is Jufeng?', 'field:101', /1,132\.7/],
  ['崂山客服电话多少', 'hotline', /0532-96616/],
  ['Can I visit Taiqing Palace at the moment?', 'live', /notices/i],
  ['Is the Jiushui trail still accessible?', 'live', /notices/i],
  ['太清宫这会儿关没关？', 'live', /公告/],
  ['大河东停车场还剩空位吗？', 'live', /公告/],
  ['Can I drive into Taiqing at present?', 'live', /notices/i],
  ['Are there parking spaces left at Dahedong?', 'live', /notices/i],
  ['游客中心有没有直饮水', 'water', /游客中心.*常温.*热水/],
  ['Where can I get drinking water at the visitor centre?', 'water', /visitor cent.*room.temperature.*hot/i],
  ['Where can I refill my water bottle?', 'water', /visitor cent/i],
  ['山顶能接直饮水吗', 'unknown', /公告/],
  ['Is the refill point working at the moment?', 'live', /notices/i],
  ['售票窗口一般什么时候停卖', 'cutoff', /约两小时/],
  ['When do they stop selling admission tickets?', 'cutoff', /two hours/i],
  ['How early can we get in during August?', 'summer', /06:00/],
  ['哪里能把行李先寄一下', 'storage', /三水检票处/],
  ['行李可以寄一天一夜吗', 'unknown', /公告/],
  ['Which bus do I need from Puli to Xiaowang?', 'erlong', /620.*926.*Xiaowang/],
  ['从浦里怎么坐公交到晓望？', 'erlong', /620.*926.*晓望/],
  ['从晓望坐公交回浦里呢？', 'unknown', /公告/],
  ['今天开放吗？', 'live', /公告/],
];

let failed = 0;
for (const [query, id, message] of cases) {
  const reply = answerQuestion(query);
  const card = [...reply.cards, ...reply.warnings].find(item => item.id === id);
  try {
    assert.ok(card, 'expected ' + id + ', received ' + reply.id);
    assert.match(card.text, message);
    assert.ok(card.sources?.length, 'missing sources');
    for (const warning of reply.warnings) {
      assert.equal(warning.channels, true);
      assert.ok(warning.faqSearchLink?.startsWith('faq.html?q='));
      assert.equal(new URL(warning.faqSearchLink, 'https://example.com/').searchParams.get('q'), query);
    }
  } catch (error) {
    failed++;
    console.error(query + ' → ' + error.message);
  }
}
assert.equal(failed, 0);
const wheelchair = answerQuestion('还能借免费的轮椅吗');
assert.ok(wheelchair.warnings.length && (wheelchair.id === 'field:452' || wheelchair.suggestions.some(record => record.number === 452)));
assert.equal(CHANNELS.telEn, 'tel:+8653296616');
console.log(cases.length + ' acceptance questions, official fallback links and wheelchair suggestions passed.');
