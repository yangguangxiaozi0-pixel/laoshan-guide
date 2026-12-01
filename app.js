'use strict';

const labels = {
  zh: {
    skip: '跳到问答', brand: '崂山游览问答', navAsk: '问答', navTrip: '游览工具', navAreas: '游览区', navOfficial: '官方渠道',
    location: '中国 · 青岛', headline: '去崂山，先问一问',
    intro: '用中文或英语问崂山，也可以选游览路线、查地图点位和本地特色。',
    ask: '请输入你想查询的问题', submit: '查答案', exampleLabel: '试试这些问题', examples: '示例问题',
    dispatchTitle: '出发前核实', dispatchNote: '临时闭园、余票和索道运行请查景区官方动态。',
    answer: '查询结果', newQuestion: '再问一个', related: '还可以问',
    essentials: '出发前要查的事', essentialsNote: '按主题直接查看，也可以在上方提问。',
    areas: '选游览区，查换乘', areasNote: '按目的地找车站、出口和接驳点。',
    transitGuide: '官方交通指引', officialKicker: '游客服务', official: '景区官方渠道',
    officialNote: '开闭园等即时信息，以景区最新公告为准。', about: '项目演示 · 依据景区公开官方资料整理',
    reviewed: '资料最近核对', dated: '官网发布', undated: '官网未标注发布日期', evidence: '官方来源',
    map: '打开高德地图', plannerAction: '打开路线规划', foodAction: '查看餐饮推介',
    verified: '依据官方资料', verify: '需向景区确认', notice: '查看官方公告', call: '拨打 0532-96616',
    booking: '官方购票查询', reserve: '打开官方预约平台', home: '崂山风景区官网',
    question: '问题', placeholder: '例如：去巨峰在哪一站换乘？', blank: '请输入你想查询的问题。',
    live: '今天开放吗？', luggage: '哪里能免费存包？', multi: '冬季几点开园？今天开放吗？',
    tasks: [
      ['hours', '时', '开放时间', '分季节查常规开闭园时间', '崂山常规开放时间是几点？'],
      ['booking', '票', '预约购票', '实名预约与官方购票渠道', '崂山门票怎么预约？'],
      ['transport', '行', '交通换乘', '地铁、公交和景区观光车', '崂山公共交通怎么换乘？'],
      ['services', '服', '游客设施', '寄存、停车与游客中心', '游客中心有哪些服务？']
    ],
    areasList: [
      ['south', '南线', '巨峰、太清', '地铁 4 号线 · 大河东站 A 口', '去巨峰、太清在哪一站换乘？'],
      ['east', '东线', '仰口、华严', '浦里站 A 口 · 620 或 926 路', '去仰口、华严怎么换乘？'],
      ['north', '北线', '九水、华楼', '北九水站 B 口 · 九水换乘中心', '去九水、华楼怎么换乘？'],
      ['erlong', '东线', '二龙山', '浦里站换乘公交 · 晓望站下车', '去二龙山哪里下公交车？']
    ],
    extra: {
      cutoff: '游客中心一般几点停止售票？', storage: '景区哪里可以寄存行李？',
      parking: '哪里有游客停车场？', freepark: '游客中心哪里能免费停车？',
      charging: '哪些停车场有充电桩？', price: '官网门票价格表在哪？',
      discount: '学生票可以在现场办吗？', refund: '行程有变怎么退票？',
      rebook: '已购票还能预约其他游览区吗？', driving: '自驾去太清怎么换乘？'
    }
  },
  en: {
    skip: 'Skip to the question box', brand: 'Laoshan Visitor Guide', navAsk: 'Ask', navTrip: 'Visit tools', navAreas: 'Scenic areas', navOfficial: 'Official contacts',
    location: 'QINGDAO · CHINA', headline: 'Ask before you go',
    intro: 'Ask about Laoshan in English or Chinese, plan your visit, find places and explore local food.',
    ask: 'Enter a question', submit: 'Find answers', exampleLabel: 'Try a question', examples: 'Example questions',
    dispatchTitle: 'Check before you go', dispatchNote: 'See official updates for closures, tickets, and cableways.',
    answer: 'Your results', newQuestion: 'Ask another question', related: 'Related questions',
    essentials: 'Visitor essentials', essentialsNote: 'Choose a topic or ask your own question above.',
    areas: 'Transfers by scenic area', areasNote: 'Find the station, exit, and shuttle connection for your destination.',
    transitGuide: 'Official transit guide', officialKicker: 'Visitor services', official: 'Official contacts',
    officialNote: 'Check the latest notices for opening status and other changes.',
    about: 'Project demo · Based on public scenic area information',
    reviewed: 'Last checked', dated: 'Official publication', undated: 'No publication date shown', evidence: 'Official sources',
    map: 'Open in Amap', plannerAction: 'Open route planner', foodAction: 'Explore local food',
    verified: 'Based on official information', verify: 'Check with the scenic area', notice: 'View official notices',
    call: 'Call 0532-96616', booking: 'Check official tickets', reserve: 'Open the official reservation platform',
    home: 'Laoshan Scenic Area website', question: 'Question',
    placeholder: 'e.g. Where do I transfer for Jufeng?', blank: 'Enter a question to continue.',
    live: 'Is Laoshan open today?', luggage: 'Where can I leave my luggage?', multi: 'What are the winter hours? Is Laoshan open today?',
    tasks: [
      ['hours', '时', 'Opening hours', 'Regular hours by season', 'What are Laoshan’s regular opening hours?'],
      ['booking', '票', 'Ticket reservations', 'Booking requirements and official tickets', 'How do I book tickets for Laoshan?'],
      ['transport', '行', 'Public transport', 'Metro, bus, and scenic shuttle connections', 'How do I get to Laoshan by public transport?'],
      ['services', '服', 'Visitor facilities', 'Luggage, parking, and visitor centers', 'What services do the visitor centers offer?']
    ],
    areasList: [
      ['south', 'South', 'Jufeng and Taiqing', 'Line 4 · Dahedong Station, Exit A', 'Where do I transfer for Jufeng and Taiqing?'],
      ['east', 'East', 'Yangkou and Huayan', 'Puli Station, Exit A · bus 620 or 926', 'Where do I transfer for Yangkou and Huayan?'],
      ['north', 'North', 'Jiushui and Hualou', 'Beijiushui Station, Exit B · Jiushui Transfer Center', 'Where do I transfer for Jiushui and Hualou?'],
      ['erlong', 'East', 'Erlongshan', 'Change at Puli · get off at Xiaowang', 'Where do I get off the bus for Erlongshan?']
    ],
    extra: {
      cutoff: 'When do ticket counters stop selling tickets?', storage: 'Where can I leave my luggage?',
      parking: 'Where are the visitor car parks?', freepark: 'Where is there free parking?',
      charging: 'Which car parks have EV charging?', price: 'Where is the official ticket price table?',
      discount: 'Can I buy student tickets at the counter?', refund: 'How do refunds work if my plans change?',
      rebook: 'Can I reserve another area with an existing ticket?', driving: 'Where do I transfer if I drive to Taiqing?'
    }
  }
};

const relatedById = {
  hours: ['cutoff', 'booking'], spring: ['hours', 'booking'], summer: ['hours', 'booking'],
  autumn: ['hours', 'booking'], winter: ['hours', 'booking'], cutoff: ['hours', 'booking'],
  booking: ['price', 'discount', 'refund', 'rebook'], price: ['booking', 'discount'],
  discount: ['booking', 'price'], refund: ['booking'], rebook: ['booking'],
  transport: ['south', 'east', 'north', 'erlong'], south: ['driving', 'parking', 'booking'],
  east: ['driving', 'parking', 'booking'], north: ['storage', 'parking', 'booking'],
  erlong: ['east', 'booking'], driving: ['parking', 'charging'],
  services: ['storage', 'freepark', 'charging'], storage: ['services', 'parking'],
  parking: ['freepark', 'charging', 'driving'], freepark: ['parking', 'charging'],
  charging: ['parking', 'freepark'], accessible: ['parking', 'services']
};

const form = document.querySelector('#question-form');
const input = document.querySelector('#question');
const results = document.querySelector('#results');
const resultHeading = document.querySelector('#result-heading');
const answerList = document.querySelector('#answer-list');
const chips = document.querySelector('#chips');
const followUp = document.querySelector('#follow-up');
const followQuestions = document.querySelector('#follow-questions');
const languageButtons = [...document.querySelectorAll('[data-language]')];
let language = 'zh';
let lastQuery;
let conversationArea;

function node(tag, value, className) {
  const element = document.createElement(tag);
  if (value) element.textContent = value;
  if (className) element.className = className;
  return element;
}

function link(value, url) {
  const element = node('a', value);
  element.href = url;
  if (!url.startsWith('tel:')) {
    element.target = '_blank';
    element.rel = 'noopener noreferrer';
  }
  return element;
}

function channelActions(copy, { ticket = false } = {}) {
  const general = [link(copy.notice, CHANNELS.notices), link(copy.call, CHANNELS.tel)];
  return ticket ? [link(copy.booking, CHANNELS.tickets), ...general] : general;
}

function setElementLanguage(element, lang) {
  element.lang = lang === 'zh' ? 'zh-CN' : 'en';
}

function renderCard(card, lang, isFallback = false) {
  const copy = labels[lang];
  const article = node('article', '', isFallback ? 'answer-card needs-check' : 'answer-card');
  setElementLanguage(article, lang);
  article.append(node('span', isFallback ? copy.verify : copy.verified, 'answer-state'),
    node('h3', card.title), node('p', card.text));
  if (card.followUp) article.append(node('p', card.followUp, 'note'));
  if (card.question) article.prepend(node('p', copy.question + ' · ' + card.question, 'note'));
  if (card.rows) {
    const list = node('dl', '', 'hours');
    for (const [date, time] of card.rows) list.append(node('dt', date), node('dd', time));
    article.append(list);
  }
  if (card.note) article.append(node('p', card.note, 'note'));
  if (card.tripSteps) {
    const steps = node('ol', '', 'answer-trip-stops');
    for (const stop of card.tripSteps) steps.append(node('li', stop));
    article.append(steps);
  }
  if (isFallback || card.channels || card.action || card.map || card.tripPanel) {
    const actions = node('div', '', 'channel-links');
    if (card.map) actions.append(link(copy.map, card.map));
    if (card.tripPanel) {
      const visit = node('a', card.tripPanel === 'food' ? copy.foodAction : copy.plannerAction);
      visit.href = '#trip';
      visit.addEventListener('click', () => travelUI.open(card.tripPanel, card.tripSelection, card.tripPace));
      actions.append(visit);
    }
    if (card.action) actions.append(link(card.action === CHANNELS.tickets ? copy.booking : copy.reserve, card.action));
    if (isFallback || card.channels) actions.append(...channelActions(copy, card));
    article.append(actions);
  }
  if (card.sources) {
    const section = node('div', '', 'sources');
    section.append(node('strong', copy.evidence));
    const list = node('ul');
    for (const source of card.sources) {
      const item = node('li');
      const date = source.published ? copy.dated + ' ' + source.published : copy.undated;
      item.append(link(source.title, source.url), node('span', ' · ' + date, 'source-date'));
      list.append(item);
    }
    section.append(list, node('p', copy.reviewed + ' ' + REVIEWED));
    article.append(section);
  }
  return article;
}

function buttonFor(label, className, onClick) {
  const button = node('button', label, className);
  button.type = 'button';
  button.addEventListener('click', onClick);
  return button;
}

function presetText(id, lang) {
  const copy = labels[lang];
  return copy.extra[id] ?? copy.tasks.find(item => item[0] === id)?.[4] ?? copy.areasList.find(item => item[0] === id)?.[4];
}

function renderRelated(reply) {
  const shown = new Set(reply.cards.map(card => card.id));
  const related = reply.cards.flatMap(card => relatedById[card.id] ?? []);
  if (reply.warnings.length) related.push('hours', 'booking');
  const ids = [...new Set(related)].filter(id => !shown.has(id)).slice(0, 3);
  followUp.hidden = ids.length === 0;
  followQuestions.replaceChildren(...ids.map(id => {
    const question = presetText(id, reply.language);
    const button = buttonFor(question, '', () => ask(question, id, reply.language));
    setElementLanguage(button, reply.language);
    return button;
  }));
}

function showAnswer(moveFocus) {
  const reply = lastQuery.preset
    ? guideAnswer(lastQuery.preset, lastQuery.presetLanguage)
    : answerQuestion(lastQuery.text, language, lastQuery.contextArea);
  if (moveFocus && reply.contextArea !== undefined) conversationArea = reply.contextArea;
  const asked = document.querySelector('#asked');
  setElementLanguage(asked, reply.language);
  asked.textContent = labels[reply.language].question + ' · ' + lastQuery.text;
  results.hidden = false;
  answerList.replaceChildren(...reply.cards.map(card => renderCard(card, reply.language)),
    ...reply.warnings.map(card => renderCard(card, reply.language, true)));
  renderRelated(reply);
  if (moveFocus) {
    resultHeading.focus({ preventScroll: true });
    const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
    results.scrollIntoView({ block: 'start', behavior: reducedMotion ? 'instant' : 'smooth' });
  }
}

function ask(value, preset, presetLanguage = language) {
  const question = value.trim();
  if (!question) {
    input.setCustomValidity(labels[language].blank);
    input.reportValidity();
    return;
  }
  input.setCustomValidity('');
  input.value = question;
  lastQuery = { text: question, preset, presetLanguage, contextArea: conversationArea };
  showAnswer(true);
}

function renderShortcuts(copy) {
  const examples = [
    [copy.luggage, ''],
    [language === 'en' ? 'I want waterfalls and have half a day' : '想看瀑布，只有半天', ''],
    [copy.live, 'live-chip']
  ];
  chips.setAttribute('aria-label', copy.examples);
  chips.replaceChildren(...examples.map(([question, className]) => buttonFor(question, className, () => ask(question))));
  document.querySelector('#task-grid').replaceChildren(...copy.tasks.map(([id, icon, title, summary, question]) => {
    const button = buttonFor('', 'task', () => ask(question, id));
    const mark = node('span', icon, 'task-icon');
    mark.setAttribute('aria-hidden', 'true');
    button.append(mark, node('strong', title), node('span', summary));
    return button;
  }));
  document.querySelector('#area-grid').replaceChildren(...copy.areasList.map(([id, region, name, summary, question]) => {
    const button = buttonFor('', 'area-button', () => ask(question, id));
    button.append(node('span', region, 'area-region'), node('span', name, 'area-name'), node('span', summary, 'area-transfer'));
    return button;
  }));
}

function setLanguage(value) {
  language = value;
  const copy = labels[value];
  setElementLanguage(document.documentElement, value);
  document.querySelectorAll('[data-copy]').forEach(element => {
    element.textContent = copy[element.dataset.copy];
  });
  input.placeholder = copy.placeholder;
  input.setCustomValidity('');
  languageButtons.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.language === value)));
  renderShortcuts(copy);
  travelUI.setLanguage(value);
  document.querySelector('#official-links').replaceChildren(...channelActions(copy), link(copy.booking, CHANNELS.tickets),
    link(copy.home, CHANNELS.home));
  document.querySelector('#reviewed').textContent = copy.reviewed + ' ' + REVIEWED;
  if (lastQuery) showAnswer(false);
}

languageButtons.forEach(button => button.addEventListener('click', () => setLanguage(button.dataset.language)));
input.addEventListener('input', () => input.setCustomValidity(''));
form.addEventListener('submit', event => {
  event.preventDefault();
  ask(input.value);
});
document.querySelector('#clear-answer').addEventListener('click', () => {
  results.hidden = true;
  lastQuery = undefined;
  conversationArea = undefined;
  input.value = '';
  input.focus();
});
setLanguage('zh');
