'use strict';
const assert = require('node:assert/strict');
const {answerQuestion: ask, guideAnswer, CHANNELS} = require('../knowledge');
const {tariff} = require('../visitor-facts');
const date = value => new Date(value);
function on(q,time) { return ask(q, 'zh', undefined, undefined, undefined, date(time)); }
for (const [zh,en] of [
  ['能不能退票','Can I get a refund?'], ['能租轮椅吗','Can I rent a wheelchair?'],
  ['有讲解员吗','Is there an English guide?'], ['停车收费吗','Is there a parking fee?'],
  ['从青岛北站怎么去崂山','How do I get there from Qingdao North Railway Station?'],
  ['太清宫门票','How much is admission to Taiqing Palace?'], ['观光车要另买票吗','Do I pay extra for the shuttle bus?'],
  ['哪里接热水','Where can I get hot water?'], ['巨峰索道多少钱','How much is the Jufeng cable car?']
]) assert.equal(ask(zh).id, ask(en).id, zh);
for (const q of ['太清索道票价，能坐吗？','太清索道票价和现在能不能坐？','What is the Taiqing cableway fare and can we ride it?']) {
  const r=ask(q);
  assert.equal(r.type,'mixed',q);
  assert.ok(r.cards[0].text.includes('45'),q);
  assert.ok(r.warnings[0].channels && r.warnings[0].sources.some(s=>s.url.includes('6319')),q);
}
for (const q of ['门票多少钱，太清索道能坐吗？','How much is admission and can I ride the Taiqing cable car?']) {
  const result = ask(q);
  assert.equal(result.type, 'mixed', q);
  assert.ok(result.cards.some(card => card.sources.some(source => source.url.includes('6407'))), q);
  assert.ok(result.warnings.some(card => card.channels && card.sources.some(source => source.url.includes('6319'))), q);
}
for (const q of ['武夷山门票多少钱','黄山今天开放吗','When does the Forbidden City open?']) {
  assert.equal(ask(q).id, 'outside', q);
}
for (const q of ['常规开放时间','冬季几点开门？','第8问']) {
  assert.ok(on(q,'2026-12-31T15:59:59Z').cards.length);
  const r=on(q,'2026-12-31T16:00:00Z');
  assert.ok(r.warnings.some(c=>c.expired && c.channels && c.note.includes('适用期已过')),q);
}
assert.ok(guideAnswer('winter','en',date('2027-01-01T00:00Z')).warnings[0].expired);
for (const [time,expired] of [['2026-11-30T15:59Z',false],['2026-11-30T16:00Z',true]]) {
  const w=on('二龙山铁索桥能走吗？',time).warnings[0];
  assert.equal(Boolean(w.expired),expired);
  assert.ok(w.channels && w.sources.some(s=>s.url===CHANNELS.notices));
}
for (const q of ['第65问','太清有哪些景点','太清半日游怎么安排','太清索道票价']) {
  const r=ask(q);
  assert.ok([...r.cards,...r.warnings].some(c=>[c.text,c.note].join(' ').includes('2026-04-24') && c.sources.some(s=>s.url.includes('6319'))),q);
}
assert.equal(tariff.length,7);
for (const [, ,peak,low] of tariff) for (const cell of [peak,low]) {
  const [admission,shuttle,total]=cell.split(' / ').map(Number);
  if (Number.isFinite(total)) assert.equal(admission+shuttle,total);
}
console.log('Bilingual pairs, compound questions, calendar boundaries and source-linked notices passed.');
