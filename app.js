'use strict';

const labels = {
  zh: {
    skip: '跳到问答', brand: '崂山游览问答', navAsk: '问答', navTrip: '游览工具', navAreas: '游览区', navOfficial: '官方渠道', topics: '按主题找答案',
    backToAsk: '回到提问',
    ticketRates: '门票多少钱？', ticketRatesLabel: '门票价格',
    stationTransfer: '从青岛北站怎么去崂山？', stationTransferLabel: '交通换乘',
    visitorFacilities: '哪里可以免费寄存行李？', visitorFacilitiesLabel: '行李寄存',
    chipAreas: '主要景区', chipViews: '观景拍照', chipPersonal: '海景半日游', chipFood: '山上吃什么',
    chipCompare: '太清还是仰口', chipBackup: '九水关闭备选', chipLive: '今天开放吗',
    librarySearch: '搜索全部问题', libraryLanguage: '', libraryAction: '在题库中找相关问题',
    emergency: '紧急求助', emergencyPhones: { 110: '报警', 119: '消防与救援', 120: '医疗急救' },
    chineseAnswer: '',
    conditions: '观景与安全', around: '避峰与周边出游',
    location: '中国 · 青岛', headline: '去崂山，先问一问',
    intro: '查开放时间、门票、怎么换车，以及哪里能寄存行李或接水。',
    ask: '请输入你想查询的问题', submit: '查答案', exampleLabel: '试试这些问题', examples: '示例问题',
    dispatchTitle: '出发前核实', dispatchNote: '临时闭园、余票和索道运行请查景区官方动态。',
    answer: '查询结果', newQuestion: '新问题', continueQuestion: '接着问', scope: '接着问可沿用', related: '还可以问',
    essentials: '出发前要查的事', essentialsNote: '按主题直接查看，也可以在上方提问。',
    areas: '选游览区，查换乘', areasNote: '按目的地找车站、出口和接驳点。',
    transitGuide: '官方交通指引', officialKicker: '游客服务', official: '景区官方渠道',
    officialNote: '开闭园等即时信息，以景区最新公告为准。', about: '游客信息助手 · 依据公开官方资料整理',
    reviewed: '资料最近核对', dated: '官网发布', undated: '官网未标注发布日期', evidence: '官方来源',
    preferred: '更贴近你选的看点', backupSample: '如果九水关闭？', compareSample: '太清和仰口怎么选？', personalSample: '想看海景，只有 3 小时，坐地铁',
    foodSample: '山上还有啥好吃的吗？', foodFollowUps: ['太清附近吃什么？', '那九水呢？', '仰口附近有什么吃的？'],
    areaSample: '主要景区有哪些？', areaRelated: ['南线有哪些景区？', '北线有哪些景区？', '流清湾有什么看点？'],
    viewSample: '崂山有哪些观景拍照点？', sunriseSample: '想看日出去哪里？', sunsetSample: '哪里看日落和晚霞？', weather: '查看崂山天气预报',
    shortTime: '已按较紧凑的节奏选主要停留点。实际用时取决于出发地、排队和接驳，出发前留足返程时间。',
    groupNote: '已优先显示主线停留点。带老人或孩子时请按体力调整，台阶和通行条件可向景区核实。',
    lowWalkNote: '优先展示主要站点，现场步行量仍取决于入口和开放路段。',
    driveNote: '自驾游客先核实停车、道路管控和换乘安排。',
    chosen: '你选了这个游览区', wish: '按你的偏好推荐', check: '出发前核实', transfer: '公共交通接驳',
    highlights: '主要看点', pick: '打开这条行程', alternative: '备选游览区', compact: '主要停留点', extended: '进阶游览',
    map: '打开高德地图', plannerAction: '打开路线规划', foodAction: '查看餐饮推介',
    verified: '依据官方资料', planning: '游览建议', verify: '需向景区确认', notice: '查看官方公告', call: '拨打 0532-96616',
    booking: '官方购票查询', reserve: '打开官方预约平台', home: '崂山风景区官网',
    question: '问题', placeholder: '例如：太清宫还得单买票不？', blank: '请输入你想查询的问题。',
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
    skip: 'Skip to the question box', brand: 'Laoshan Visitor Guide', navAsk: 'Ask', navTrip: 'Visit tools', navAreas: 'Scenic areas', navOfficial: 'Official contacts', topics: 'Browse answers by topic',
    backToAsk: 'Back to the question box',
    ticketRates: 'What are the admission fees?', ticketRatesLabel: 'Ticket prices',
    stationTransfer: 'How do I get to Laoshan from Qingdao North Station?', stationTransferLabel: 'Getting here',
    visitorFacilities: 'Where can I leave my luggage?', visitorFacilitiesLabel: 'Bag storage',
    chipAreas: 'Scenic areas', chipViews: 'Photo spots', chipPersonal: 'Coastal half-day', chipFood: 'Local food',
    chipCompare: 'Taiqing or Yangkou', chipBackup: 'Jiushui alternatives', chipLive: 'Open today?',
    librarySearch: 'Search all questions', libraryAction: 'Find related library questions',
    libraryLanguage: 'Some questions are only available in Chinese. English keywords include toilet, ticket and wheelchair.',
    emergency: 'Emergency help', emergencyPhones: { 110: 'Police', 119: 'Fire and rescue', 120: 'Medical emergency' },
    chineseAnswer: 'This answer is available in Chinese below.',
    conditions: 'Views and safety', around: 'Crowds and nearby trips',
    location: 'QINGDAO · CHINA', headline: 'Ask before you go',
    intro: 'Ask about opening hours, tickets, transfers, bag storage or drinking water.',
    ask: 'Enter a question', submit: 'Find answers', exampleLabel: 'Try a question', examples: 'Example questions',
    dispatchTitle: 'Check before you go', dispatchNote: 'Check closures, tickets and cableways.',
    answer: 'Your results', newQuestion: 'New question', continueQuestion: 'Follow up', scope: 'Follow-ups can refer to', related: 'Related questions',
    essentials: 'Visitor essentials', essentialsNote: 'Browse the topics or ask above.',
    areas: 'Transfers by scenic area', areasNote: 'Find your station, exit and shuttle.',
    transitGuide: 'Official transit guide', officialKicker: 'Visitor services', official: 'Official contacts',
    officialNote: 'Check notices for current openings.',
    about: 'Visitor information · Based on public official sources',
    reviewed: 'Last checked', dated: 'Official publication', undated: 'No publication date shown', evidence: 'Official sources',
    preferred: 'Matches your interests more closely', backupSample: 'What if Jiushui is closed?', compareSample: 'Taiqing vs. Yangkou: which should I choose?', personalSample: 'I want sea views and have 3 hours by metro',
    foodSample: 'Any good places to eat on the mountain?', foodFollowUps: ['What can I eat near Taiqing?', 'What about Jiushui?', 'Where can I eat near Yangkou?'],
    areaSample: 'What are the main scenic areas?', areaRelated: ['Which scenic areas are on the south route?', 'Which scenic areas are on the north route?', 'What are the highlights of Liuqing Bay?'],
    viewSample: 'What are the best photo spots in Laoshan?', sunriseSample: 'Where can I watch the sunrise?', sunsetSample: 'Where can I watch the sunset?', weather: 'Check the Laoshan weather forecast',
    shortTime: 'Main stops are shown for a tighter schedule. Travel, queues and shuttles affect timing. Allow time for the return trip.',
    groupNote: 'Main stops are shown first. Adjust for your group and check steps and access with scenic area staff.',
    lowWalkNote: 'Main stops are shown first. Walking distance varies by entrance and trail access.',
    driveNote: 'Check parking, access restrictions and shuttle connections before driving.',
    chosen: 'Your chosen area', wish: 'Based on your interests', check: 'Check before departure', transfer: 'Public transport',
    highlights: 'Highlights', pick: 'Open this plan', alternative: 'Alternative area', compact: 'Main stops', extended: 'Extended visit',
    map: 'Open in Amap', plannerAction: 'Open route planner', foodAction: 'Explore local food',
    verified: 'Based on official information', planning: 'Visit suggestions', verify: 'Check with the scenic area', notice: 'View official notices',
    call: 'Call +86 532 96616', booking: 'Check official tickets', reserve: 'Open the official reservation platform',
    home: 'Laoshan Scenic Area website', question: 'Question',
    placeholder: 'e.g. Taiqing ticket?', blank: 'Enter a question to continue.',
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
let language = siteLanguage.read();
let lastQuery;
let conversationArea;
let conversationTopic;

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
  const general = [link(copy.notice, CHANNELS.notices), link(copy.call, copy === labels.en ? CHANNELS.telEn : CHANNELS.tel)];
  return ticket ? [link(copy.booking, CHANNELS.tickets), ...general] : general;
}

function setElementLanguage(element, lang) {
  element.lang = lang === 'zh' ? 'zh-CN' : 'en';
}

function planLink(value, area, pace, lang) {
  const element = node('a', value);
  element.href = tripDecisions.shareFragment(area, pace, lang);
  element.addEventListener('click', () => { if (location.hash === element.hash) restoreSharedPlan(); });
  return element;
}

function decisionDetails(card, lang) {
  const copy = labels[lang];
  const i = lang === 'en' ? 1 : 0;
  const block = node('div', '', 'decision-details');
  if (card.compare) {
    const group = node('div', '', 'decision-comparison');
    const pace = card.compare.preferences.pace ?? 'compact';
    for (const id of card.compare.areas) {
      const area = tripDecisions.areas[id];
      const option = node('section', '', 'decision-option');
      if (id === card.compare.preferred) {
        option.classList.add('decision-preferred');
        option.append(node('span', copy.preferred, 'decision-label'));
      }
      option.append(node('h4', tripData.routes[id].name[i]));
      const list = node('dl', '', 'decision-facts');
      for (const [title, detail] of [[copy.highlights, area.highlight[i]], [copy.transfer, area.access[i]], [copy.check, area.check[i]]]) {
        list.append(node('dt', title), node('dd', detail));
      }
      option.append(list, planLink(copy.pick + ' · ' + copy[pace], id, pace, lang));
      group.append(option);
    }
    block.append(group);
    if (pace === 'compact' && (card.compare.preferences.half || card.compare.preferences.hours !== null)) {
      block.append(node('p', copy.shortTime, 'note'));
    }
    if (card.compare.preferences.companions) block.append(node('p', copy.groupNote, 'note'));
    return block;
  }
  const data = card.decision;
  const pref = data.preferences;
  const area = tripDecisions.areas[data.area];
  const list = node('dl', '', 'decision-facts');
  const interests = pref.interests.filter(item => tripDecisions.interests[item].area === data.area);
  const reason = !data.fixed && interests.length
    ? interests.map(item => tripDecisions.interests[item].label[i]).join(lang === 'en' ? ', ' : '、')
    : area.highlight[i];
  for (const [title, detail] of [[data.fixed ? copy.chosen : copy.wish, reason], [copy.transfer, area.access[i]], [copy.check, area.check[i]]]) {
    list.append(node('dt', title), node('dd', detail));
  }
  block.append(list);
  if (pref.half || (pref.hours !== null && pref.hours <= 4)) block.append(node('p', copy.shortTime, 'note'));
  if (pref.companions) block.append(node('p', copy.groupNote, 'note'));
  else if (pref.lowWalk) block.append(node('p', copy.lowWalkNote, 'note'));
  if (pref.drive) block.append(node('p', copy.driveNote, 'note'));
  block.append(planLink(copy.alternative + ' · ' + tripData.routes[area.backup].name[i], area.backup, 'compact', lang));
  return block;
}

function renderCard(card, answerLang, isFallback = false, showTitle = true) {
  const copy = labels[language];
  const contentLanguage = card.answerLanguage ?? answerLang;
  const lang = language;
  const article = node('article', '', isFallback ? 'answer-card needs-check' : 'answer-card');
  setElementLanguage(article, lang);
  if (card.emergency) article.classList.add('emergency-card');
  const defaultBadge = isFallback || card.expired ? copy.verify : card.planning ? copy.planning : copy.verified;
  const badge = card.expired ? copy.verify : card.emergency ? copy.emergency : card.badge && lang === contentLanguage ? card.badge : defaultBadge;
  article.append(node('span', badge, 'answer-state'));
  if (lang === 'en' && contentLanguage === 'zh') article.append(node('p', copy.chineseAnswer, 'note'));
  if (showTitle) {
    const heading = node('h3', card.title);
    setElementLanguage(heading, contentLanguage);
    article.append(heading);
  }
  const body = node('p', card.text);
  setElementLanguage(body, contentLanguage);
  article.append(body);
  if (card.followUp) article.append(node('p', card.followUp, 'note'));
  if (card.question) article.prepend(node('p', copy.question + ' · ' + card.question, 'note'));
  if (card.fareTable) {
    const table = node('table', '', 'fare-table');
    const columns = contentLanguage === 'en' ? ['Area','Apr–Dec','Jan–Mar'] : ['游览区','4–12 月','1–3 月'];
    const head = table.createTHead().insertRow();
    for (const column of columns) {
      const cell = node('th', column); cell.scope = 'col'; head.append(cell);
    }
    const tbody = table.createTBody();
    for (const [area, values] of card.rows) {
      const row = tbody.insertRow();
      const label = node('th', area); label.scope = 'row'; row.append(label);
      for (const price of values.split('  ·  ')) row.insertCell().textContent = price;
    }
    const scroll = node('div', '', 'fare-scroll');
    scroll.tabIndex = 0;
    scroll.setAttribute('role', 'region');
    scroll.setAttribute('aria-label', lang === 'en' ? 'Official fare table, scroll horizontally' : '官方价目表，可左右滚动');
    scroll.append(table);
    article.append(scroll);
    for (const item of card.supplements) article.append(node('p', item));
  } else if (card.rows) {
    const list = node('dl', '', 'hours');
    for (const [date, time] of card.rows) list.append(node('dt', date), node('dd', time));
    article.append(list);
  }
  if (card.areaItems) {
    const list = node('ul', '', 'area-directory');
    for (const item of card.areaItems) {
      const row = node('li', '', 'follow-questions');
      const button = buttonFor(item.name, '', () => ask(item.question));
      button.setAttribute('aria-label', item.question);
      row.append(button, node('p', item.text));
      list.append(row);
    }
    article.append(list);
  }
  if (card.decision || card.compare) article.append(decisionDetails(card, lang));
  if (card.note) article.append(node('p', card.note, 'note'));
  if (card.tripSteps) {
    const steps = node('ol', '', 'answer-trip-stops');
    for (const stop of card.tripSteps) steps.append(node('li', stop));
    article.append(steps);
  }
  if (isFallback || card.channels || card.action || card.map || card.tripPanel || card.weatherLink || card.urgentPhone || card.phones || card.faqSearchLink) {
    const actions = node('div', '', 'channel-links');
    const phones = card.phones ?? (card.urgentPhone ? [card.urgentPhone] : []);
    for (const phone of phones) {
      const meaning = card.emergency ? copy.emergencyPhones[phone] : null;
      const phoneLink = link(meaning ? phone + ' · ' + meaning : (lang === 'en' ? 'Call ' : '拨打 ') + phone, 'tel:' + phone);
      if (card.emergency) phoneLink.classList.add('emergency-phone');
      actions.append(phoneLink);
    }
    if (card.faqSearchLink && showTitle) {
      const search = node('a', copy.libraryAction);
      search.href = '#topics';
      search.addEventListener('click', event => {
        event.preventDefault();
        const query = new URL(card.faqSearchLink, location.href).searchParams.get('q');
        homepageTopics.searchAll(query);
      });
      actions.append(search);
    }
    if (card.map) {
      const map = link(copy.map, card.map);
      map.setAttribute('aria-label', copy.map + ' · ' + card.title);
      actions.append(map);
    }
    if (card.weatherLink) actions.append(link(copy.weather, card.weatherLink));
    if (card.tripPanel) {
      const visit = node('a', card.tripPanel === 'food' ? copy.foodAction : copy.plannerAction);
      const shareable = card.tripPanel === 'planner' && card.tripSelection && card.tripPace;
      visit.href = shareable ? tripDecisions.shareFragment(card.tripSelection, card.tripPace, lang) : '#trip';
      if (shareable) visit.addEventListener('click', () => { if (location.hash === visit.hash) restoreSharedPlan(); });
      if (!shareable) visit.addEventListener('click', () => travelUI.open(card.tripPanel, card.tripSelection, card.tripPace));
      actions.append(visit);
    }
    if (card.action) actions.append(link(card.action === CHANNELS.tickets ? copy.booking : copy.reserve, card.action));
    if (isFallback || card.channels) actions.append(...channelActions(copy, card));
    article.append(actions);
  }
  if (card.sources) {
    const section = node('div', '', 'sources');
    section.append(node('strong', (contentLanguage === lang ? card.sourceLabel : null) ?? copy.evidence));
    const list = node('ul');
    for (const source of card.sources) {
      const item = node('li');
      const date = source.published ? copy.dated + ' ' + source.published : copy.undated;
      const citation = link(source.title, source.url);
      if (/\p{Script=Han}/u.test(source.title)) setElementLanguage(citation, 'zh');
      const host = new URL(source.url).hostname;
      const general = /(?:beijing\.gov|bjhd\.gov|sport\.gov|zibo\.gov)/.test(host);
      const agency = general ? ['通用安全参考', 'General safety reference'] : /qingdao\.gov\.cn$/.test(host) ? ['青岛政务来源', 'Qingdao government source'] : [];
      const origin = (agency.length ? ' · ' + agency[lang === 'en' ? 1 : 0] : '') + (lang === 'en' ? ' · Official page in Chinese' : '');
      item.append(citation, node('span', ' · ' + date + origin, 'source-date'));
      list.append(item);
    }
    section.append(list, node('p', copy.reviewed + ' ' + (card.reviewed ?? REVIEWED)));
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
  const dining = reply.cards.some(card => /^food(?:-near)?:/.test(card.id));
  const related = reply.cards.flatMap(card => relatedById[card.id] ?? []);
  if (reply.warnings.length) related.push('hours', 'booking');
  const options = [...new Set(related)].filter(id => !shown.has(id))
    .map(id => [presetText(id, reply.language), id]);
  if (reply.suggestions?.length) options.unshift(...reply.suggestions.map(item => [item.question]));
  if (dining) {
    const areas = ['taiqing', 'jiushui', 'yangkou'];
    labels[reply.language].foodFollowUps.forEach((question, index) => {
      if (areas[index] !== reply.contextArea) options.push([question]);
    });
  }
  if (shown.has('directory:all')) {
    for (const question of labels[reply.language].areaRelated) options.push([question]);
  } else if ([...shown].some(id => /^(?:area|directory):/.test(id))) options.push([labels[reply.language].areaSample]);
  if (!shown.has('view:all') && ([...shown].some(id => id.startsWith('view:')) || reply.warnings.some(card => card.weatherLink))) {
    const copy = labels[reply.language];
    options.unshift([copy.viewSample]);
    if (shown.has('view:sunrise')) options.unshift([copy.sunsetSample]);
    if (shown.has('view:sunset')) options.unshift([copy.sunriseSample]);
  }
  followUp.hidden = options.length === 0;
  followQuestions.replaceChildren(...options.slice(0, 3).map(([question, id]) => {
    const button = buttonFor(question, '', () => ask(question, id, reply.language));
    setElementLanguage(button, reply.language);
    return button;
  }));
}

function showAnswer(moveFocus) {
  const reply = lastQuery.preset
    ? guideAnswer(lastQuery.preset, language)
    : answerQuestion(lastQuery.text, language, lastQuery.contextArea, lastQuery.contextTopic, language === 'en' ? 'en' : undefined);
  if (moveFocus && reply.contextArea !== undefined) conversationArea = reply.contextArea;
  if (moveFocus && (lastQuery.preset || reply.contextTopic !== undefined)) conversationTopic = reply.contextTopic;
  const marker = document.querySelector('#reply-scope');
  const follow = document.querySelector('#continue-answer');
  const currentArea = conversationArea && areaName(conversationArea, language === 'en' ? 1 : 0);
  marker.hidden = !currentArea;
  follow.hidden = !currentArea && !['food', 'sights'].includes(conversationTopic) && !conversationTopic?.startsWith('view:');
  marker.textContent = currentArea ? labels[language].scope + ' · ' + currentArea : '';
  const asked = document.querySelector('#asked');
  setElementLanguage(asked, reply.language);
  asked.textContent = labels[reply.language].question + ' · ' + lastQuery.text;
  results.hidden = false;
  answerList.replaceChildren(...reply.warnings.map(card => renderCard(card, reply.language, true)),
    ...reply.cards.map(card => renderCard(card, reply.language)));
  renderRelated({ ...reply, language });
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
  lastQuery = { text: question, preset, presetLanguage, contextArea: conversationArea, contextTopic: conversationTopic };
  showAnswer(true);
}

document.querySelectorAll('[data-quick]').forEach(button => {
  button.addEventListener('click', () => {
    const task = labels[language].tasks.find(item => item[0] === button.dataset.quick);
    ask(task[4], task[0]);
  });
});

document.querySelector('#seasonal-question').addEventListener('click', () => ask(seasonalHero.question()));
document.querySelector('#season-gallery-question').addEventListener('click', event => {
  event.currentTarget.closest('dialog').close();
  ask(event.currentTarget.textContent);
});

const exampleButtons = [...chips.querySelectorAll('[data-example]')];
for (const button of exampleButtons) {
  button.addEventListener('click', () => ask(labels[language][button.dataset.example]));
}

const homepageTopics = topicGuide.mount((record, preferred) => {
  const query = '第 ' + record.number + ' 问';
  const reply = answerQuestion(query, preferred, undefined, undefined, preferred);
  const warning = reply.warnings[0];
  return renderCard(warning ?? reply.cards[0], reply.language, Boolean(warning), false);
});

function setLanguage(value) {
  language = value;
  const copy = labels[value];
  setElementLanguage(document.documentElement, value);
  document.querySelectorAll('[data-copy]').forEach(element => {
    element.textContent = copy[element.dataset.copy];
  });
  document.querySelectorAll('[data-quick]').forEach(button => {
    const task = copy.tasks.find(item => item[0] === button.dataset.quick);
    button.querySelector('strong').textContent = task[2];
    button.querySelector('span').textContent = task[3];
  });
  input.placeholder = copy.placeholder;
  input.setCustomValidity('');
  languageButtons.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.language === value)));
  chips.setAttribute('aria-label', copy.examples);
  if (typeof seasonalHero !== 'undefined') seasonalHero.setLanguage(value);
  homepageTopics.setLanguage(value);
  travelUI.setLanguage(value);
  document.querySelector('#official-links').replaceChildren(...channelActions(copy), link(copy.booking, CHANNELS.tickets),
    link(copy.home, CHANNELS.home));
  document.querySelector('#reviewed').textContent = language === 'en' ? 'See each answer for its review date.' : '最近核对日期见各条答复。';
  if (lastQuery) showAnswer(false);
}

languageButtons.forEach(button => button.addEventListener('click', () => {
  siteLanguage.write(button.dataset.language);
  setLanguage(button.dataset.language);
}));
input.addEventListener('input', () => input.setCustomValidity(''));
document.querySelector('.back-to-ask').addEventListener('click', () => input.focus({ preventScroll: true }));
form.addEventListener('submit', event => {
  event.preventDefault();
  ask(input.value);
});
document.querySelector('#continue-answer').addEventListener('click', () => {
  input.value = '';
  input.focus();
});
document.querySelector('#clear-answer').addEventListener('click', () => {
  results.hidden = true;
  lastQuery = undefined;
  conversationArea = undefined;
  conversationTopic = undefined;
  input.value = '';
  input.focus();
});
function restoreSharedPlan() {
  const shared = tripDecisions.readShare(location.hash);
  if (!shared) return;
  setLanguage(shared.lang);
  travelUI.open('planner', shared.area, shared.pace);
  document.querySelector('#trip').scrollIntoView({ block: 'start' });
}

window.addEventListener('hashchange', restoreSharedPlan);
const initialLanguage = language;
setLanguage(initialLanguage);
if (new URLSearchParams(location.search).has('lang')) siteLanguage.write(initialLanguage);
restoreSharedPlan();
const address = new URLSearchParams(location.search);
const numberedQuestion = address.get('question');
const initialQuery = address.get('q')?.trim().slice(0, 240);
if (/^[1-9]\d{0,2}$/.test(numberedQuestion ?? '') && Number(numberedQuestion) <= 500) {
  ask('第 ' + numberedQuestion + ' 问');
} else if (initialQuery) {
  const direct = fieldGuide.lookup(initialQuery) ?? fieldGuide.targeted(initialQuery);
  if (location.hash !== '#topics' && direct) ask(initialQuery);
  else homepageTopics.searchAll(initialQuery);
}
