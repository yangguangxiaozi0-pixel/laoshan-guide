'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { answerQuestion, CHANNELS } = require('../knowledge.js');
const field = require('../field-guide.js');
const plain = fs.readFileSync(path.join(__dirname, 'field-guide', 'plain.txt'), 'utf8').trim().split('\n');
assert.equal(plain.length, 500);
for (const [offset, record] of plain.entries()) {
  const [number, question] = record.split('|');
  assert.equal(Number(number), offset + 1);
  for (const wording of [question, '麻烦问一下，' + question + '呀？']) {
    const answer = answerQuestion(wording);
    assert.equal(answer.id, 'field:' + number, wording);
    const card = [...answer.cards, ...answer.warnings][0];
    assert.ok(card.sources.length, wording);
    assert.ok(card.text.startsWith(field.get(Number(number)).answer), wording);
    if (field.get(Number(number)).status === 'v') {
      assert.equal(answer.type, 'official', wording);
      assert.ok(card.text.includes(CHANNELS.phone));
    }
  }
}

const unseen = [
  ['柜台买的门票里包括太清宫吗，到了还得再掏钱？', 'field:64', '另行购票'],
  ['到了太清宫要单独掏钱吗', 'field:64', '另行购票'],
  ['想给太清宫另外付费请讲解', 'guide-or-official'],
  ['太清缆车今儿能坐不', 'live', CHANNELS.phone],
  ['太清缆车能不能坐？', 'live', CHANNELS.phone],
  ['仰口缆车这会儿还开不开？', 'live', CHANNELS.phone],
  ['南线还有车位不？', 'live', CHANNELS.phone],
  ['今儿大河东还有票没？', 'live', CHANNELS.phone],
  ['巨峰到底有多高啊', 'field:101', '1132.7'],
  ['巨峰兜一圈走多久呀', 'field:102', '开放路段'],
  ['巨峰环线要爬升多少米', 'field:4', '累计爬升'],
  ['我个子很高，密天洞会卡住不', 'field:152', '入口说明'],
  ['山上游客中心能不能打点热水', 'water', '游客中心'],
  ['想问问，山里这口泉水接来喝行吗', 'field:395', '未经处理'],
  ['路边的溪水也能喝吗', 'field:395', '未经处理'],
  ['仰口游客服务中心停个车要收钱不', 'field:32', '免费停车'],
  ['车停这儿要收费吗', 'unknown', CHANNELS.phone],
  ['巨峰上山出了事打哪个救援电话', 'field:328', '119'],
  ['海边涨潮卡住回不了岸咋办', 'field:342', '119'],
  ['跟老外去玩有英语语音导览不', 'field:222', '云游崂山'],
  ['买了崂山门票下雨想退钱怎么操作', 'field:59', '原渠道'],
  ['下雨住不成民宿能退钱吗', 'field:362', '订单免费取消'],
  ['老带着服务犬能进不', 'unknown', CHANNELS.phone],
  ['我带狗去崂山大门让进吗', 'field:459', '宠物入园'],
  ['门票多少钱，怎么预约？', 'price+booking', '实名'],
  ['进了崂山还得给太清宫买票不？今儿索道能坐不？', 'field:64+live', '另行购票'],
  ['太清宫要另外买票吗，太清缆车明天还能坐吗', 'field:64+live', '另行购票'],
  ['巨峰环线多少公里？太清宫另外收费不？', 'field:102+field:64', '另行购票'],
  ['What number should I call for rescue in Laoshan?', 'field:328', '119'],
  ['请问，第64问：进了崂山还得给太清宫买票不？', 'field:64', '另行购票'],
  ['想看日出，只 1 小时，坐地铁', 'view:sunrise', '浦里站'],
  ['九水咋过去？', 'north', '北九水'],
  ['今天太清步道什么时候恢复？', 'live', CHANNELS.phone]
];
unseen.push(
  ['山上有人出事打哪个电话？', 'field:328', '119'],
  ['今儿有人在巨峰晕倒了打啥电话？', 'field:335', '立即拨打 120'],
  ['现在有个人被涨潮堵在礁石上，回不了岸咋办？', 'field:342', '119'],
  ['山里没信号手机也没电了先干嘛？', 'field:329', '定位'],
  ['孩子跟我在景区走散了咋办？', 'field:337', '110'],
  ['我们现在在崂山走错路迷路了', 'field:327', '停止盲走'],
  ['Someone fainted at Jufeng. What should I do?', 'field:335', 'Call 120'],
  ['巨峰路上补给点有几个', 'field:111', '游客中心有饮水'],
  ['巨峰环线导览轨迹文件在哪能存', 'field:124', '官方 GPX'],
  ['崂山太清宫法会日期哪里能查', 'field:149', '法会日期'],
  ['崂山客服电话多少', 'hotline', CHANNELS.phone]
);
const errors = [];
for (const [query, id, fact] of unseen) {
  const a = answerQuestion(query);
  const body = [...a.cards, ...a.warnings].map(c => c.text).join(' ');
  if (id === 'guide-or-official' ? a.id === 'field:64' : a.id !== id || !body.includes(fact)) {
    errors.push({ query, expected: id, actual: a.id, body });
  }
}
if (errors.length) console.error(errors);
assert.equal(errors.length, 0);
assert.equal(field.search('想问问，山里这口泉水接来喝行吗', null)[0].number, 395);
assert.equal(field.search('进了崂山还得给太清宫买票不', null)[0].number, 64);
assert.deepEqual(answerQuestion('老带着服务犬能进不').suggestions, []);
console.log('500 道口语题、500 道带语气词版本及 ' + unseen.length + ' 条独立混淆场景通过。');
