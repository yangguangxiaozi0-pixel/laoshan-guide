'use strict';

const assert = require('node:assert/strict');
const { answerQuestion, CHANNELS } = require('../knowledge.js');
const cases = [
  ['我想看日出呢？', 'view:sunrise', /狮子峰.*雕龙嘴村/],
  ['崂山看海上日出去哪里？', 'view:sunrise', /仰口/],
  ['想看日出，只1小时，坐地铁', 'view:sunrise', /换乘和步行.*浦里站.*620.*首班/],
  ['不想爬山，想看日出', 'view:sunrise', /海边.*雕龙嘴村/],
  ['哪里可以拍朝霞？', 'view:sunrise', /狮峰/],
  ['Where can I watch the sunrise in Laoshan?', 'view:sunrise', /Lion Peak/],
  ['还有日落呢？', 'view:sunset', /太清.*巨峰|巨峰.*太清/],
  ['哪里拍夕阳和晚霞？', 'view:sunset', /晚霞/],
  ['Any good sunset spots?', 'view:sunset', /Taiqing/],
  ['Where can I photograph golden hour?', 'view:sunset', /Jufeng/],
  ['日出和日落去哪看？', 'view:light', /狮子峰.*太清/],
  ['不爬山哪里看海？', 'view:coast', /仰口海滩.*流清河沙滩/],
  ['推荐崂山海景拍照点', 'view:coast', /天苑/],
  ['Where can I enjoy the sea without hiking?', 'view:coast', /Yangkou Beach/],
  ['崂山哪里有云海？', 'view:clouds', /巨峰/],
  ['Where can I see a sea of clouds?', 'view:clouds', /Jufeng/],
  ['太清水月是什么？', 'view:moon', /太清湾/],
  ['晚上去哪赏月？', 'view:moon', /太清/],
  ['Where can I see the moon over the sea?', 'view:moon', /Taiqing Bay/],
  ['去哪里看红叶和瀑布？', 'view:autumn', /九水.*潮音瀑/],
  ['崂山瀑布哪里拍比较好？', 'view:autumn', /潮音瀑/],
  ['Where can I see fall foliage?', 'view:autumn', /Jiushui/],
  ['崂山有哪些观景拍照点？', 'view:all', /日出.*日落/],
  ['What are the best photo spots in Laoshan?', 'view:all', /sunrise.*sunset/i],
  ['明天日出几点？', 'live', /日期.*天气/],
  ['今天巨峰能看到云海吗？', 'live', /能见度/],
  ['看完日落还有末班车吗？', 'live', /末班/],
  ['几点能看到海上日出？', 'live', /时刻/],
  ['Can I reach Lion Peak before sunrise tomorrow?', 'live', /admission/],
  ['When is sunset?', 'live', /Sunrise and sunset times/],
  ['太清晚霞今天能看吗？', 'live', /能见度/],
  ['太清今晚能赏月吗？', 'live', /月出时刻/],
  ['凌晨能进景区去狮子峰看日出吗？', 'live', /首班车/],
  ['现在红叶还有吗？', 'live', /能见度/],
  ['想看海景，只有 3 小时，坐地铁', 'route:yangkou', /仰口/],
  ['想看瀑布，只有半天', 'route:jiushui', /九水/],
  ['太清和仰口怎么选？', 'compare:areas', /游览区/],
  ['山上还有啥好吃的吗？', 'food:all', /青山/],
  ['主要景区有哪些', 'directory:all', /七处/]
];
let fails = 0;
for (const [question, id, fact] of cases) {
  const answer = answerQuestion(question);
  const content = [...answer.cards, ...answer.warnings].flatMap(card => [card.title, card.text, card.note, ...((card.areaItems ?? []).flatMap(item => [item.name, item.text]))]).join(' ');
  try {
    assert.equal(answer.id, id);
    assert.match(content, fact);
    for (const card of answer.cards) assert.ok(card.sources?.length);
    if (id === 'live') {
      assert.ok(answer.warnings[0].text.replaceAll('+86 532 96616', CHANNELS.phone).includes(CHANNELS.phone));
      assert.ok(answer.warnings[0].weatherLink);
    }
  } catch (error) {
    fails += 1;
    console.error(question, error.message);
  }
}
const first = answerQuestion('崂山哪里看日出？');
assert.equal(first.contextTopic, 'view:sunrise');
assert.equal(answerQuestion('那日落呢？', 'zh', first.contextArea, first.contextTopic).id, 'view:sunset');
assert.equal(answerQuestion('那几点合适？', 'zh', first.contextArea, first.contextTopic).id, 'live');
assert.equal(answerQuestion('那明天呢？', 'zh', first.contextArea, first.contextTopic).id, 'live');
assert.equal(answerQuestion('我只想看日出；那日落呢？').id, 'view:sunrise+view:sunset');
assert.equal(fails, 0);
console.log(cases.length + ' 条观景、实时边界与既有问答检查通过。');
