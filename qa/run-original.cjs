'use strict';

const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const { answerQuestion, CHANNELS, REVIEWED } = require('../knowledge.js');
const fixtures = fs.readFileSync(path.join(__dirname, 'questions.txt'), 'utf8')
  .split(/\r?\n/).filter(line => line && !line.startsWith('#'))
  .map(line => line.split('|'));

assert.equal(fixtures.length, 100, '自测应有 100 条');
assert.equal(new Set(fixtures.map(row => row[3])).size, 100, '自测题不应重复');
assert.equal(fixtures.filter(row => row[0] === 'zh').length, 50, '中文应有 50 条');
assert.equal(fixtures.filter(row => row[0] === 'en').length, 50, '英文应有 50 条');
assert.equal(new URL(CHANNELS.notices).host, 'www.qdlaoshan.cn');
assert.equal(CHANNELS.tel, 'tel:053296616');

const records = fixtures.map(([language, expected, facts, query], index) => {
  const result = answerQuestion(query, language === 'zh' ? 'en' : 'zh');
  const fallback = expected === 'unknown' || expected === 'live';
  const actualSources = result.cards.flatMap(card => card.sources.map(source => source.url));
  const officialLinks = fallback ? [CHANNELS.notices, CHANNELS.tel] : actualSources;
  const content = fallback ? result.text : result.cards.map(card => [card.text, card.note, card.rows?.flat().join(' ')].filter(Boolean).join(' ')).join(' / ');
  const findings = [];
  if (result.id !== expected) findings.push('意图');
  if (result.language !== language) findings.push('语言');
  if ((result.type === 'official') !== fallback) findings.push('应答方式');
  if (facts.split(';').some(fact => !content?.replaceAll('+86 532 96616', '0532-96616').includes(fact))) findings.push('应含信息');
  if (!officialLinks.length || !officialLinks.every(url => /^(?:https:\/\/(?:www\.)?qdlaoshan\.cn\/|tel:053296616$)/.test(url))) findings.push('官方链接');
  if (!fallback && !result.cards.every(card => card.sources.length > 0)) findings.push('每张答卡应有来源');
  return [index + 1, language, query, expected, result.id, findings.join(' / ') || '通过', content || '', officialLinks.join(' '), REVIEWED];
});
const failures = records.filter(record => record[5] !== '通过');
for (const row of failures) console.error(row.slice(0, 6).join(' | '));
const fallbackRecords = records.filter(row => row[3] === 'live' || row[3] === 'unknown');
console.log(`通过 ${records.length - failures.length}/${records.length}；官方引导 ${fallbackRecords.filter(row => row[5] === '通过').length}/${fallbackRecords.length}。`);
if (process.argv[2]) {
  const csv = [['编号', '语言', '问题', '预期意图', '实际意图', '检查结果', '网页答复正文', '官方链接', '资料核对日期'], ...records]
    .map(row => row.map(value => '"' + String(value).replaceAll('"', '""') + '"').join(',')).join('\r\n');
  fs.writeFileSync(process.argv[2], '\uFEFF' + csv + '\r\n');
}
process.exitCode = failures.length ? 1 : 0;
