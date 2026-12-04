'use strict';
const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { answerQuestion, CHANNELS } = require('../knowledge.js');
const field = require('../field-guide.js');
const bank = readFileSync(process.argv[2], 'utf8');

const counts = { c: 0, p: 0, v: 0 };
const prompts = Array.from(bank.matchAll(/^(\d+)\. (.+)$/gm));
assert.equal(prompts.length, 500);
for (const [, raw, text] of prompts) {
  const number = Number(raw);
  const record = field.get(number);
  const reply = answerQuestion(text);
  assert.equal(field.lookup(text).number, number, text);
  assert.equal(answerQuestion('第' + number + '问').id, 'field:' + number);
  assert.equal(reply.id, 'field:' + number);
  assert.equal(reply.language, 'zh');
  const card = [...reply.cards, ...reply.warnings][0];
  assert.ok(card.text.startsWith(record.answer));
  assert.match(card.reviewed, /^2026-12-0[23]$/);
  assert.ok(card.sources.length && card.sources.every(source => source.url.startsWith('https://')));
  assert.equal(card.fieldGuideLink, 'faq.html#q' + number);
  if (record.status === 'v') {
    assert.equal(reply.type, 'official');
    assert.ok(card.channels);
    assert.ok(card.text.includes(CHANNELS.phone));
  }
  counts[record.status]++;
}
for (const [text, id, language] of [
  ['太清宫要单买票吗？', 64, 'zh'], ['请问觅天洞多窄？', 152, 'zh'],
  ['崂山哪里没信号', 306, 'zh'], ['救援电话多少', 328, 'zh'],
  ['Is hot drinking water available?', 390, 'en'], ['Does Taiqing Palace require a separate ticket?', 64, 'en']
]) {
  const reply = answerQuestion(text);
  assert.equal(reply.id, 'field:' + id);
  assert.equal(reply.language, language);
}
assert.equal(field.search('', null).length, 500);
assert.equal(field.search('', 0).length, 25);
assert.equal(field.search('328', null)[0].number, 328);
assert.ok(field.search('太清宫', null).length > 20);
assert.equal(field.search('完全不可能命中的字段', null).length, 0);
assert.equal(answerQuestion('山上还有啥好吃的吗？').id, 'food:all');
assert.equal(answerQuestion('想看日出，只1小时，坐地铁').id, 'view:sunrise');
console.log('500 条原题及编号通过；21 个主题；类型分布', counts);
