'use strict';

// Blind regression: 100 independent Chinese/English visitor questions, phrased
// outside the site's own FAQ/alias banks. Checks that facts render with the
// expected key details, and that unverifiable questions route to official channels.
const assert = require('node:assert/strict');
const path = require('node:path');
const { answerQuestion, CHANNELS } = require('../../knowledge.js');

const cases = require('./cases.json');
const norm = value => String(value).replace(/[,\s]/g, '');

const cardText = card => [card.title, card.text, card.note, card.followUp]
  .concat((card.rows ?? []).flat())
  .concat(card.supplements ?? [])
  .filter(Boolean).join(' ');

let passed = 0;
const failures = [];
for (const c of cases) {
  const reply = answerQuestion(c.question);
  const text = reply.cards.map(cardText).join(' ');
  const problems = [];
  if (c.expect === 'fallback' || c.expect === 'decline') {
    if (c.expect === 'fallback') {
      const routed = reply.warnings.some(w => w.channels && w.sources.some(s => s.url === CHANNELS.notices));
      if (!routed) problems.push('fallback 未引导到官方公告渠道');
    }
    if (c.expect === 'decline' && reply.cards.length === 0) problems.push('超范围应给出拒绝卡');
  } else {
    if (reply.cards.length === 0) {
      problems.push('应给出答案卡却为空');
    } else if (c.must && c.must.length) {
      const joined = norm(text);
      const missing = c.must.filter(m => !joined.includes(norm(m)));
      if (missing.length) problems.push('缺少要点: ' + missing.join('、'));
    }
  }
  if (c.lang === 'en' && reply.language !== 'en') problems.push('英文问题应返回英文答案');
  if (problems.length) failures.push([c.id, c.question, reply.id, problems.join(' | ')]);
  else passed += 1;
}
for (const row of failures) console.error('FAIL', row[0], '|', row[1], '|', row[2], '|', row[3]);
console.log(`盲测通过 ${passed}/${cases.length}。`);
assert.equal(failures.length, 0, '盲测存在失败项');
