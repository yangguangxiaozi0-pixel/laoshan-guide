from collections import Counter
from pathlib import Path
import argparse
import json
import re

folder = Path(__file__).resolve().parent
site = folder.parent.parent
reviewed = '2026-12-02'
labels = {'c': '资料可核', 'p': '行程建议', 'v': '需要核实'}

parser = argparse.ArgumentParser(description='Build the static site FAQ and Markdown answers from the numbered question bank.')
parser.add_argument('question_bank', type=Path, nargs='?', default=folder / 'questions.md')
parser.add_argument('answer_book', type=Path, nargs='?')
args = parser.parse_args()

sections = []
questions = {}
for line in args.question_bank.read_text(encoding='utf-8').splitlines():
    heading = re.fullmatch(r'## (.+)（(\d+)–(\d+)）', line)
    if heading:
        sections.append([heading[1], int(heading[2]), int(heading[3])])
    question = re.fullmatch(r'(\d+)\. (.+)', line)
    if question:
        number = int(question[1])
        assert sections and number not in questions
        assert sections[-1][1] <= number <= sections[-1][2], number
        questions[number] = [len(sections) - 1, question[2]]

def input_lines(name):
    return (folder / name).read_text(encoding='utf-8').splitlines()

sources = {}
for line in input_lines('sources.txt'):
    key, title, date, url = line.split('|')
    assert key not in sources and url.startswith('https://')
    date = date.strip()
    assert not date or re.fullmatch(r'\d{4}-\d{2}-\d{2}', date), line
    sources[key] = {'title': title, 'published': date or None, 'url': url}

records = {}
for line in input_lines('answers.txt'):
    number, status, keys, checked, answer = line.split('|', 4)
    assert re.fullmatch(r'\d{4}-\d{2}-\d{2}', checked), line
    number = int(number)
    section, question = questions[number]
    assert status in labels and number not in records and len(answer.strip()) > 12, number
    source_keys = keys.split(',')
    assert all(key in sources for key in source_keys), line
    assert len(source_keys) == len(set(source_keys)), line
    records[number] = [section, question, status, answer, source_keys, checked]

assert list(questions) == list(records) == list(range(1, 501))
assert len(sections) == 21 and sections[0][1] == 1 and sections[-1][2] == 500
aliases = {}
for line in input_lines('phrases.txt'):
    number, *phrases = line.split('|')
    for phrase in phrases:
        assert phrase not in aliases and int(number) in records
        aliases[phrase] = int(number)

plain = {}
for line in input_lines('plain.txt'):
    number, question = line.split('|', 1)
    assert int(number) not in plain and question.strip()
    plain[int(number)] = question
assert list(plain) == list(records)
for number, question in plain.items():
    assert question not in aliases or aliases[question] == number, question
    aliases[question] = number

english = {}
for line in input_lines('english.txt'):
    number, question, answer = line.split('|', 2)
    assert number not in english and int(number) in records
    english[number] = [question, answer]

english_aliases = {}
for line in input_lines('english-phrases.txt'):
    number, *phrases = line.split('|')
    assert number in english, line
    for phrase in phrases:
        assert phrase not in english_aliases, phrase
        english_aliases[phrase] = int(number)

def js(value):
    return json.dumps(value, ensure_ascii=False, separators=(',', ':'))

runtime = """  const normalize = (query) => query.normalize('NFKC').toLowerCase().trim()
    .replace(/^(?:第\\s*\\d{1,3}\\s*[问题]\\s*[:、.]|\\d{1,3}[.、])\\s*(?=\\S)/, '').replace(/[\\p{P}\\s]/gu, '');
  const colloquial = (text) => text.replace(/^(?:那个|麻烦问一下|麻烦问下|想问一下|想问问|我想问|请问|问一下|问个事)+/, '')
    .replace(/[吗嘛么呀啊哈呗呢咧]+$/, '').replace(/台清宫|泰清宫/g, '太清宫').replace(/密天洞|秘天洞/g, '觅天洞')
    .replace(/怎麼|咋样|咋弄|咋办/g, '怎么').replace(/缆车|纜車/g, '索道').replace(/狗子|狗狗/g, '狗');
  const indexed = new Map();
  const variants = new Map();
  function indexPhrase(phrase, number) {
    const text = normalize(phrase);
    if (indexed.has(text) && indexed.get(text) !== number) throw new Error('Conflicting question phrases: ' + phrase);
    indexed.set(text, number);
    const variant = colloquial(text);
    variants.set(variant, !variants.has(variant) || variants.get(variant) === number ? number : null);
  }
  for (const [offset, [, question]] of records.entries()) indexPhrase(question, offset + 1);
  for (const [phrase, number] of Object.entries(aliases)) indexPhrase(phrase, number);
  const englishIndex = new Map(Object.entries(english).map(([number, [question]]) => [normalize(question), Number(number)]));
  for (const [phrase, number] of Object.entries(englishAliases)) {
    const key = normalize(phrase);
    if (englishIndex.has(key) && englishIndex.get(key) !== number) throw new Error('Conflicting English phrase: ' + phrase);
    englishIndex.set(key, number);
  }
  const get = (number, preferred = 'zh') => {
    const source = records[number - 1];
    if (!source) return null;
    const [section, originalQuestion, status, originalAnswer, keys, reviewed] = source;
    const translation = preferred === 'en' ? english[number] : null;
    const [question, answer] = translation ?? [originalQuestion, originalAnswer];
    return { number, section, question, status, answer, reviewed, language: translation ? 'en' : 'zh',
      sources: keys.map(key => sources[key]) };
  };
  function lookup(query, preferred) {
    const text = normalize(query);
    const numbered = text.match(/^(?:第?(\\d{1,3})(?:问|题)|(?:faq|question)(\\d{1,3}))$/i);
    const englishNumber = englishIndex.get(text);
    const number = numbered ? Number(numbered[1] ?? numbered[2]) : englishNumber ?? indexed.get(text) ?? variants.get(colloquial(text));
    return number ? get(number, preferred ?? (englishNumber || numbered?.[2] ? 'en' : 'zh')) : null;
  }
  function targeted(query) {
    const text = colloquial(normalize(query));
    const has = (rule) => rule.test(text);
    if (!/[\\p{Script=Han}]/u.test(text)) {
      if (has(/someone(?:has)?(?:fainted|collapsed)|(?:is|became)unconscious|cantbreathe|seriouslyinjured/)) {
        return { ...get(335), question: 'Emergency medical help in Laoshan', language: 'en', urgentPhone: '120',
          answer: 'Call 120 for emergency medical help now. Give your location, a nearby sign or landmark, and what happened. If the person is also trapped and needs rescue, call 119. Follow the dispatcher’s instructions.' };
      }
      return null;
    }
    if (has(/涨潮|潮水/) && has(/被困|卡住|回不了岸|困住/)) return { ...get(342), language: 'zh', urgentPhone: '119' };
    if (has(/(?:有人|朋友|同伴|老人|游客|家人|孩子|我爸|我妈).{0,8}(?:晕倒|昏倒|昏迷|叫不醒|喘不上气|呼吸困难|胸口疼|重伤|流血不止)|(?:山上|景区|海边).{0,8}(?:晕倒|昏倒|昏迷|叫不醒|重伤)/)) {
      return { ...get(335), question: '山上有人晕倒或受重伤，怎么求助？', language: 'zh', urgentPhone: '120',
        answer: '立即拨打 120，说清所在游览区、最近的路牌或地标、伤病情况。若人员受困需要消防救援，可拨 119。按调度人员指引，请附近工作人员协助接应。' };
    }
    if (has(/(?:孩子|小孩|娃).{0,6}(?:走散|走丢|不见了)/) && !has(/电影|故事|表演/)) return { ...get(337), language: 'zh', urgentPhone: '110' };
    if (has(/没信号|没有信号|手机没电|手机关机/) && has(/求救|求助|迷路|走丢|被困|山[里上].{0,12}(?:怎么办|先干(?:嘛)?)/)) {
      return { ...get(329), language: 'zh' };
    }
    if (has(/救援电话|求救电话|救命电话|山上.{0,12}(?:出事|出人命|有人身故|出了事)|迷路.{0,8}打哪|山里被困.{0,8}打/)) {
      return { ...get(328), language: 'zh' };
    }
    if (has(/山里|山上|崂山|景区/) && has(/迷路了|走丢了|下不了山|被困在山上/)) return { ...get(327), language: 'zh', urgentPhone: '119' };
    if (has(/民宿|订房|酒店|住宿/) && has(/退钱|退费|取消|不住了|住不成/) && !has(/入园|门票|景区票/)) {
      return { ...get(362), language: 'zh' };
    }
    if (has(/今天|今儿|明天|明儿|现[在時]|这会儿?|此刻|眼下|周末|本周|国庆|春节|刚才|节假日|余票|剩票|爆满|售罄|还开|开不开|开没开|封了|恢复没|停没停|排队/)) return null;
    let number;
    if (has(/太清宫/) && has(/(?:(?:单独|另外|另|额外|重新|再)(?:掏钱|付费|付款|购票|买票|收费)|还(?:得|要).{0,6}(?:买票|门票|付钱|掏钱)|二次收费|票里(?:包|有).*太清宫)/)
      && !has(/讲解|导游|讲解器|索道|香火|上香|法会|讲经/)) number = 64;
    else if (has(/巨峰/) && has(/海拔|多少米高|几米高|多高|有多高|多么高/)) number = 101;
    else if (has(/巨峰/) && has(/环线|一圈|兜一圈|绕一圈/) && has(/多久|多长|多远|公里|爬升|几个钟头/)) number = has(/爬升/) ? 4 : 102;
    else if (has(/巨峰/) && has(/补给点|路上.{0,10}(?:买水|补水)|哪里可以买水/)) number = 111;
    else if (has(/巨峰/) && has(/导览图|轨迹文件/) && has(/下载|保存|哪|能存/)) number = 124;
    else if (has(/觅天洞/) && has(/钻|过得去|卡|多宽|多窄|高个|胖|多久/)) number = 152;
    else if (has(/(?:哪里|哪儿|哪能|有没|有地方|能不能|找个地方).{0,8}(?:接|取|打|灌|续)(?:点|杯|些)?(?:热水|开水)|游客中心.{0,8}(?:热水|开水)/) && !has(/山泉|溪水|自然|洗/)) number = 390;
    else if (has(/山泉|溪水|泉水/) && has(/喝|饮用/) && !has(/买|瓶装|矿泉水|有什么牌/)) number = 395;
    else if (has(/(?:大河东|仰口|九水)(?:游客|客服)?(?:服务)?中心/) && has(/停车|停个车|车位/) && has(/免费|收费|收钱|多少钱/)) number = 32;
    else if (has(/太清宫|道观/) && has(/法会|科仪/) && has(/日期|什么时候|查|几点|几号/)) number = 149;
    else if (has(/太清宫|道教/) && has(/讲解|讲一讲|解说/) && has(/哪.{0,4}(?:问|约|找)|怎么约|咋约|多少钱/)) number = 245;
    else if (has(/语言|语音|多语种|英语|英文|韩语|日语/) && has(/讲解|解说|导览/) && !has(/多少钱|费用|人工导游|价格|预定/)) number = 222;
    else if (has(/景区|崂山|门票|已购票|买了票/) && has(/淋雨|下雨|天气/) && has(/退票|退钱|退费|改签|改天/) && !has(/住宿|房间|酒店|民宿|核销|过期/)) number = 59;
    else if (has(/带狗|带猫|带上宠物|狗能|宠物能/) && has(/入园|进(?:去|山|景区|崂山|九水)|让进/) && !has(/导盲犬|服务犬|住宿|民宿|酒店|寄养/)) number = 459;
    const record = number && get(number);
    return record ? { ...record, language: 'zh' } : null;
  }
  const topics = [
    [/厕所|卫生间|洗手间|\\b(?:toilets?|restrooms?|bathrooms?)\\b/i, [118, 147, 194]],
    [/轮椅|輪椅|无障碍|\\b(?:wheelchairs?|step[- ]free|accessible trails?)\\b/i, [452, 10, 453]],
    [/医院|医务室|卫生室|\\b(?:hospital|clinic)\\b/i, [336, 335, 328]],
    [/半天|\\b(?:half[- ]day|half a day)\\b/i, [9, 25, 6]],
    [/海拔|多高|\\b(?:altitude|elevation|how (?:tall|high))\\b/i, [101, 104, 102]],
    [/停车|停車|车位|\\b(?:parking|car parks?)\\b/i, [32, 31, 33]],
    [/退票|退款|退钱|\\brefund\\w*\\b/i, [59, 58, 74]],
    [/关门|开园|开放|闭园|\\b(?:open|opening|closed|closing)\\b/i, [8, 13, 16]],
    [/青岛北站.*仰口|qingdao north.*yangkou/i, [29, 28, 27]],
    [/观光车.*(?:包含|含|票)|(?:票|包含).*观光车|\\bshuttle\\b.*\\b(?:ticket|included)\\b/i, [52, 39, 66]]
  ];
  function search(query, section, preferred = 'zh') {
    const text = normalize(query);
    const numbered = text.match(/^(?:第|q|faq|question)?(\\d{1,3})(?:问|题)?$/i);
    if (numbered) {
      const match = get(Number(numbered[1]), preferred);
      return match ? [match] : [];
    }
    const exact = text && (lookup(query, preferred) ?? targeted(query));
    if (exact && (section === null || exact.section === section)) return [get(exact.number, preferred)];
    const matches = [];
    for (let number = 1; number <= records.length; number++) {
      const row = get(number, preferred);
      if (section !== null && row.section !== section) continue;
      const original = records[number - 1];
      const translation = english[number];
      if (!text || normalize(original[1] + ' ' + original[3] + ' ' + (translation?.join(' ') ?? '')).includes(text)) matches.push(row);
    }
    const relatedMatches = text ? related(query, preferred).filter(row => section === null || row.section === section) : [];
    const results = [...relatedMatches, ...matches.filter(row => !relatedMatches.some(match => match.number === row.number))];
    return !text && preferred === 'en' ? results.sort((a, b) => Number(b.language === 'en') - Number(a.language === 'en')) : results;
  }
  function related(query, preferred = 'zh') {
    const normalized = colloquial(normalize(query));
    const matches = new Set(topics.filter(([rule]) => rule.test(query)).flatMap(([, ids]) => ids));
    if (matches.size < 3 && normalized.length >= 5 && normalized.length <= 45 && /[\\p{Script=Han}]/u.test(normalized)) {
      const grams = (value) => new Set([...value].slice(1).map((char, index) => value[index] + char));
      const input = grams(normalized);
      const scored = new Map();
      for (const [phrase, number] of variants) {
        if (!number || phrase.length < 5) continue;
        const candidate = grams(phrase);
        const joint = [...input].filter(gram => candidate.has(gram)).length;
        if (joint < 3) continue;
        const score = 2 * joint / (candidate.size + input.size);
        if (score >= .44 && score > (scored.get(number) ?? 0)) scored.set(number, score);
      }
      for (const [number] of [...scored].sort((a, b) => b[1] - a[1])) matches.add(number);
    }
    return [...matches].slice(0, 3).map(number => get(number, preferred));
  }
  const hasEnglish = number => Object.hasOwn(english, number);
  return { lookup, targeted, related, get, search, sections, labels, reviewed, hasEnglish,
    officialNotices: sources.notices, hotline: sources.hotline };
})();
if (typeof module !== 'undefined') module.exports = fieldGuide;
"""
lines = ["'use strict';", '// Generated by qa/field-guide/build.py.', 'const fieldGuide = (() => {']
for key, value in [('reviewed', reviewed), ('labels', labels), ('sections', sections), ('sources', sources), ('aliases', aliases), ('english', english), ('englishAliases', english_aliases)]:
    lines.append(f'  const {key} = {js(value)};')
lines += ['  const records = ['] + [f'    {js(record)},' for record in records.values()] + ['  ];', runtime]
(site / 'field-guide.js').write_text('\n'.join(lines), encoding='utf-8')

counts = Counter(row[2] for row in records.values())
book = ['# 崂山行前调研 · 500 问逐题答复', '',
        f'整理日期 {reviewed}。按附件原编号编排。资料可核 {counts["c"]} 条、行程建议 {counts["p"]} 条、需要核实 {counts["v"]} 条。',
        '', '涉及即时开放、天气、票务、交通、经营信息时，请按答复中的具体渠道确认。',
        '', '[景区官方公告][notices] · [景区服务热线 0532-96616](tel:053296616) · [在线行前问答](https://yangguangxiaozi0-pixel.github.io/laoshan-guide/faq.html)', '']
book.append('## 先看附件里的 12 个关键问题')
book += ['', ' · '.join(f'[第 {number} 问](#q{number})' for number in (2, 51, 53, 31, 78, 102, 152, 179, 306, 328, 354, 450)), '']
for number, (section, question, status, answer, keys, checked) in records.items():
    if number == sections[section][1]:
        book += [f'## {sections[section][0]}（{sections[section][1]}–{sections[section][2]}）', '']
    references = ' · '.join(f'[{sources[key]["title"]}][{key}]' + (f'（{sources[key]["published"]}）' if sources[key]["published"] else '') for key in keys)
    book += [f'<a id="q{number}"></a>', f'### {number}. {question}', '', f'**{labels[status]}**', '', answer, '', references, '']
book += [f'[{key}]: {source["url"]}' for key, source in sources.items()]
if args.answer_book:
    args.answer_book.parent.mkdir(parents=True, exist_ok=True)
    args.answer_book.write_text('\n'.join(book) + '\n', encoding='utf-8')
print(f'{len(records)} answers · {len(sections)} topics · {len(aliases)} Chinese variants · {len(english)} English versions · {dict(counts)}')
