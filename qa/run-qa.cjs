'use strict';
const assert = require('node:assert/strict');
const { spawnSync } = require('node:child_process');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const fieldGuide = require('../field-guide.js');
const { answerQuestion } = require('../knowledge.js');

const data = filename => readFileSync(join(__dirname, 'field-guide', filename), 'utf8').trim()
  .split(/\r?\n/).map(line => line.split('|'));
const aliases = new Map();
for (const file of ['phrases.txt', 'plain.txt']) {
  for (const [number, ...phrases] of data(file)) {
    for (const phrase of phrases) {
      if (aliases.has(phrase)) assert.equal(aliases.get(phrase), number, phrase);
      aliases.set(phrase, number);
    }
  }
}
for (const [phrase, number] of aliases) assert.equal(answerQuestion(phrase).id, 'field:' + number, phrase);
console.log(aliases.size + '/' + aliases.size + ' Chinese aliases matched the correct FAQ.');

for (const [file, expectedLanguage] of [['english.txt', 'en'], ['english-phrases.txt', 'en']]) {
  const questions = data(file).flatMap(([number, ...fields]) => (file === 'english.txt' ? fields.slice(0, 1) : fields)
    .map(phrase => [number, phrase]));
  for (const [number, phrase] of questions) {
    const reply = answerQuestion(phrase);
    assert.equal(reply.id, 'field:' + number, phrase);
    assert.equal(reply.language, expectedLanguage, phrase);
  }
  console.log(questions.length + '/' + questions.length + ' English questions passed from ' + file + '.');
}
for (let number = 1; number <= 100; number++) assert.ok(fieldGuide.hasEnglish(number), 'Missing translation ' + number);
const translated = answerQuestion('太清宫要不要单独买票？', 'en', undefined, undefined, 'en').cards[0];
assert.equal(translated.answerLanguage, 'en');
assert.doesNotMatch(translated.title, /Question 64/);
assert.match(translated.title, /Taiqing Palace/);
const untranslated = answerQuestion('Question 500', 'en', undefined, undefined, 'en');
assert.equal([...untranslated.cards, ...untranslated.warnings][0].answerLanguage, 'zh');
assert.equal(fieldGuide.search('Where is the toilet?', null, 'en')[0].number, 118);
assert.equal(fieldGuide.search('轮椅', null, 'en')[0].number, 452);

const suites = [
  ['field-guide', join(__dirname, 'field-guide', 'questions.md')], ['colloquial'],
  ['run-original'], ['run-v2'], ['trip-v3'], ['decisions-v4'], ['pocket-v5'],
  ['dining'], ['areas'], ['views'], ['acceptance-p0'], ['topics-regression'], ['seasonal-hero'], ['review'], ['review-boundaries'], ['object-intents'], ['blind/run'], ['delivery']
];
for (const [file, ...args] of suites) {
  const result = spawnSync(process.execPath, [join(__dirname, file + '.cjs'), ...args], { stdio: 'inherit' });
  if (result.error) throw result.error;
  assert.equal(result.status, 0, file + ' failed');
}
