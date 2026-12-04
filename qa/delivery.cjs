'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const {answerQuestion, CHANNELS} = require('../knowledge');
const bank = fs.readFileSync(path.join(__dirname, 'delivery-cases.txt'), 'utf8').trim().split(/\r?\n/).filter(line => !line.startsWith('#'));
const results = [];
for (const line of bank) {
  const [type, reference, ...pairs] = line.split('|');
  for (const [index, language] of ['zh', 'en'].entries()) {
    const [query, expected] = pairs.slice(index * 2);
    const r = answerQuestion(query, language, undefined, undefined, undefined, new Date('2026-12-05T04:00:00Z'));
    const cards = [...r.cards, ...r.warnings];
    const actual = cards.map(c=>[c.title,c.text,c.rows?.flat().join(' · '),c.supplements?.join(' '),c.note].filter(Boolean).join('\n')).join('\n');
    const refs = cards.flatMap(c=>c.sources ?? []).map(s=>s.url);
    const faults = [];
    if (r.language !== language) faults.push('语言');
    const lower = actual.toLowerCase();
    if (!expected.split(';').every(key => key.split('或是').some(word => lower.includes(word.toLowerCase())))) faults.push('要点');
    if (reference !== '—' && !refs.some(url=>url.includes(reference))) faults.push('出处');
    if (cards.some(c=>!c.sources?.length || !/^\d{4}-\d{2}-\d{2}$/.test(c.reviewed))) faults.push('元数据');
    if (type==='check' && (r.type!=='official' || !cards.every(c=>c.channels && c.sources.some(s=>s.url===CHANNELS.notices)) || !/96616/.test(actual))) faults.push('官方引导');
    if (type==='fact' && (r.type!=='answer' || r.id==='outside')) faults.push('未直接回答');
    if (type==='out' && (r.id!=='outside' || /\d{2}:\d{2}|CNY|\d+\s*元|地铁|Metro Line/.test(actual))) faults.push('越界');
    const status = faults.join('、') || '通过';
    results.push([language,query,{fact:'常规事实',check:'需核实',out:'超范围'}[type],expected,refs.join('\n'),actual,status]);
    if (faults.length) console.error(language, query, r.id, status);
  }
}
assert.equal(results.length,100);
assert.equal(new Set(results.map(row=>row[1])).size,100);
for (const type of ['常规事实','需核实','超范围']) {
  const group=results.filter(row=>row[2]===type);
  console.log(type,group.filter(row=>row.at(-1)==='通过').length+'/'+group.length);
}
if(process.argv[2]) {
  const rows=[['语言','问题','类型','期望要点','实际官方来源','实际答案','是否通过'],...results];
  fs.writeFileSync(process.argv[2],'\uFEFF'+rows.map(row=>row.map(cell=>'"'+cell.replaceAll('"','""')+'"').join(',')).join('\r\n')+'\r\n');
}
assert.ok(results.every(row=>row.at(-1)==='通过'));
