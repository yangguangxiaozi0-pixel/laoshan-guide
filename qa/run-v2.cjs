'use strict';

const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const { answerQuestion, guideAnswer, CHANNELS, REVIEWED } = require('../knowledge.js');

const read = filename => fs.readFileSync(path.join(__dirname, filename), 'utf8')
  .split(/\r?\n/).filter(line => line && !line.startsWith('#')).map(line => line.split('|'));
const original = read('questions.txt').map(([lang, id, facts, query]) => [lang === 'zh' ? 'en' : 'zh', lang, id, facts, query]);
const extra = read('questions-v2.txt');
assert.equal(original.length, 100);
assert.equal(extra.length, 40);
const records = [...original, ...extra].map(([ui, lang, expected, facts, question], index) => {
  const reply = answerQuestion(question, ui);
  const cards = reply.cards ?? [];
  const warnings = reply.warnings ?? [];
  const expectsWarnings = expected.split('+').filter(id => id === 'live' || id === 'unknown');
  const warningIds = warnings.map(warning => warning.id);
  const type = expectsWarnings.length ? (expected.includes('+') ? 'mixed' : 'official') : 'answer';
  const sources = [...new Set(cards.flatMap(card => card.sources.map(source => source.url)))];
  if (warnings.length) sources.push(CHANNELS.notices, CHANNELS.tel);
  if (warnings.some(warning => warning.ticket)) sources.push(CHANNELS.tickets);
  const body = [...cards, ...warnings].map(card => [card.title, card.text, card.note, card.rows?.flat().join(' ')]
    .filter(Boolean).join(' ')).join(' / ');
  const checks = [
    [reply.id === expected, '意图'], [reply.language === lang, '应答语言'], [reply.type === type, '应答方式'],
    [expectsWarnings.every(id => warningIds.includes(id)), '官方引导'],
    [facts.split(';').every(fact => body.replaceAll('+86 532 96616', '0532-96616').includes(fact)), '关键内容'],
    [cards.every(card => card.sources.length > 0) && sources.length > 0, '已确认答复的来源'],
    [sources.every(url => /^(?:https:\/\/(?:[a-z]+\.)?qdlaoshan\.cn\/|tel:053296616$)/.test(url)), '官方地址'],
    [warnings.every(warning => /(?:0532-96616|\+86 532 96616)/.test(warning.text)), '引导热线']
  ];
  const failure = checks.filter(([ok]) => !ok).map(([, label]) => label).join(' / ');
  return [index + 1, lang, question, expected, reply.id, failure || '通过', body, sources.join(' '), REVIEWED];
});
for (const id of ['hours', 'booking', 'transport', 'services', 'south', 'north', 'east', 'erlong', 'cutoff', 'storage',
  'parking', 'freepark', 'charging', 'price', 'discount', 'refund', 'rebook', 'driving']) {
  for (const lang of ['zh', 'en']) {
    const reply = guideAnswer(id, lang);
    assert.ok(reply.cards[0].sources.length);
  }
}
const fails = records.filter(row => row[5] !== '通过');
const official = records.filter(row => /(?:^|\+)(?:live|unknown)(?:\+|$)/.test(row[3]));
for (const row of fails) console.error(row.slice(0, 6).join(' | '));
console.log(`自测通过 ${records.length - fails.length}/${records.length}。含官方引导 ${official.filter(row => row[5] === '通过').length}/${official.length}。`);
if (process.argv[2]) {
  const csv = [['编号', '语言', '问题', '预期意图', '实际意图', '检查结果', '网页答复正文', '官方链接', '资料核对日期'], ...records]
    .map(row => row.map(value => '"' + String(value).replaceAll('"', '""') + '"').join(',')).join('\r\n');
  fs.writeFileSync(process.argv[2], '\uFEFF' + csv + '\r\n');
}
process.exitCode = fails.length ? 1 : 0;
