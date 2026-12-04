'use strict';

const topicGuide = (() => {
  // Default homes for the original question-bank sections.
  const groups = [
    ['route', 1, 25], ['transit', 26, 50], ['admission', 51, 75], ['views', 76, 100],
    ['areas', 101, 225], ['culture', 226, 300], ['safety', 301, 350],
    ['food', 351, 400], ['views', 401, 425], ['timing', 426, 450],
    ['access', 451, 470], ['nearby', 471, 500]
  ];

  // Put questions that cross the original section boundaries under their main subject.
  const moves = {
    route: [117, 125, 175, 196, 200, 215, 301, 302, 318, 440, 444, 445],
    transit: [23, 114, 139, 158, 167, 169, 170, 188, 203, 219, 439, 441],
    admission: [7, 8, 122, 128, 137, 187, 435, 438],
    services: [47, 70, 111, 118, 124, 147, 194, 210, 222, 306, 324, 442, 461, 462, 464],
    views: [12, 14, 15, 16, 107, 109, 112, 113, 120, 129, 133, 154, 160, 171, 173, 174, 179, 183, 186, 192, 198, 218, 220, 436, 446, 450, 488],
    safety: [13, 43, 106, 121, 123, 141, 150, 157, 166, 184, 185, 195, 197, 206, 207, 208, 209, 211, 221, 225, 447, 457, 458, 463, 465, 470],
    access: [10, 11, 110, 142, 163, 178, 191, 224, 308, 433, 443],
    food: [140, 143, 161, 165, 190, 223, 305, 323, 437, 448, 460, 487, 489],
    culture: [127, 144, 148, 149, 155, 212, 213, 214],
    timing: [19, 20, 40, 41, 164, 193, 204],
    nearby: [17, 18, 49, 162, 172, 189, 199, 216, 217, 316]
  };

  const topics = {
    admission: { title: ['开放时间与票务', 'Hours & tickets'], note: ['开园、实名预约、票种、退改和优惠', 'Opening hours, reservations, ticket types, refunds and discounts'] },
    services: { title: ['游客中心与服务设施', 'Visitor facilities'], note: ['寄存、洗手间、饮水、导览和讲解', 'Luggage storage, restrooms, drinking water, maps and guides'] },
    access: { title: ['亲子、长辈与无障碍', 'Families & access'], note: ['少台阶路线、婴儿车、轮椅和宠物入园', 'Routes with fewer steps, pushchairs, wheelchairs and pets'] },
    transit: { title: ['交通接驳与停车', 'Transport & parking'], note: ['火车站、机场、自驾停车、观光车和返程', 'Train stations, airport, parking, shuttles and return trips'] },
    areas: { title: ['各游览区怎么玩', 'Scenic area guide'], note: ['巨峰、太清、仰口、九水和华楼的看点与步道', 'Highlights and trails in Jufeng, Taiqing, Yangkou, Jiushui and Hualou'] },
    culture: { title: ['宫观、石刻与自然', 'Culture and nature'], note: ['太清宫、华严寺、摩崖石刻、古树与地貌', 'Temples, rock inscriptions, ancient trees and landforms'] },
    route: { title: ['路线选择与游览时长', 'Routes & timing'], note: ['半日、一日、跨区游览和行程取舍', 'Half-day, full-day and multi-area plans'] },
    food: { title: ['餐饮、住宿与补给', 'Food & stays'], note: ['当地吃什么、住哪里、怎么补给和维权', 'Local food, accommodation, supplies and consumer complaints'] },
    views: { title: ['天气、日出与摄影', 'Weather & views'], note: ['海景、晚霞、云海、海雾和拍摄条件', 'Seascapes, sunset, clouds, sea fog and photo conditions'] },
    safety: { title: ['登山安全与应急', 'Safety & emergencies'], note: ['受伤、迷路、玩水、雷雨、装备和求助', 'Injuries, lost hikers, water, storms, gear and emergency help'] },
    timing: { title: ['人流、排队与避峰', 'Crowds & queues'], note: ['节假日、热门时段、现场等待和备选安排', 'Holidays, busy periods, waiting and alternatives'] },
    nearby: { title: ['周边玩法与出游预算', 'Nearby trips & costs'], note: ['连游青岛和周边、住宿天数及费用估算', 'Trips around Qingdao, time needed and cost estimates'] }
  };

  const stages = {
    all: { label: ['全部', 'All topics'], topics: ['admission','transit','services','access','safety','areas','route','timing','culture','views','food','nearby'] },
    prepare: { label: ['出发前', 'Prepare'], topics: ['admission', 'route', 'views', 'timing', 'access'] },
    arrive: { label: ['到达换乘', 'Getting there'], topics: ['transit', 'admission', 'services', 'timing'] },
    explore: { label: ['选区游览', 'Explore'], topics: ['areas', 'route', 'culture', 'views', 'access'] },
    visit: { label: ['途中服务', 'On site'], topics: ['services', 'food', 'access'] },
    safety: { label: ['安全应急', 'Get help'], topics: ['safety', 'services', 'views'] },
    return: { label: ['返程与周边', 'Return & nearby'], topics: ['transit', 'nearby', 'timing', 'food'] }
  };

  const featured = {
    admission: [8, 52, 59, 60],
    services: [47, 118, 124, 462],
    access: [10, 11, 452, 459],
    transit: [27, 28, 32, 441],
    areas: [104, 151, 182, 201],
    culture: [226, 230, 252, 276],
    route: [9, 117, 175, 302],
    food: [353, 376, 385, 399],
    views: [12, 76, 401, 413],
    safety: [328, 327, 337, 208],
    timing: [426, 427, 429, 449],
    nearby: [216, 471, 475, 491]
  };

  // Fold close variants in the browse view. Direct questions, search and old links retain each answer.
  const browseGroups = new Map([
    [427, { label: ['客流与避峰', 'Crowds and peak times'], numbers: [427, 426, 431, 432, 434] }],
    [491, { label: ['估算出游预算', 'Estimating trip costs'], numbers: [491, 492, 495] }]
  ]);

  const topicByNumber = new Map();
  for (const [key, first, last] of groups) {
    for (let number = first; number <= last; number++) topicByNumber.set(number, key);
  }
  for (const [key, numbers] of Object.entries(moves)) {
    for (const number of numbers) topicByNumber.set(number, key);
  }
  const library = typeof module !== 'undefined' ? require('./field-guide.js') : fieldGuide;
  const numbersFor = key => [...topicByNumber].filter(([, topic]) => topic === key).map(([number]) => number);

  function groupedSearch(query, language) {
    const matches = library.search(query, null, language);
    const grouped = new Map();
    for (const record of matches) {
      const theme = topicByNumber.get(record.number);
      if (!grouped.has(theme)) grouped.set(theme, []);
      grouped.get(theme).push(record);
    }
    return grouped;
  }

  function mount(makeAnswer) {
    const headings = new Map();
    const previews = new Map();
    let language = 'zh';
    const pageSize = 5;
    const copy = {
      zh: { search: '查本主题', placeholder: '关键词、原题或题号', previous: '上一页', next: '下一页',
        empty: '未找到匹配问题。可试试其他关键词。',
        elsewhere: count => '其他主题有 ' + count + ' 条结果',
        more: '显示更多', stages: '按出游环节浏览', featured: '先看这些问题', browse: '更多问题', total: count => '共找到 ' + count + ' 条问题',
        searchHint: '例如：厕所、轮椅、退票',
        count: (first, last, total) => '显示 ' + first + '–' + last + '，共 ' + total + ' 条' },
      en: { search: 'Search this topic', placeholder: 'Keyword or question number', previous: 'Previous', next: 'Next',
        empty: 'No matches. Try Chinese keywords such as 厕所 (toilet), 门票 (ticket), or 轮椅 (wheelchair).',
        elsewhere: count => count + ' matches in other topics',
        more: 'Show more', stages: 'Browse by trip stage', featured: 'Start with these questions', browse: 'More questions', total: count => count + ' matching questions',
        searchHint: 'e.g. toilet or wheelchair',
        count: (first, last, total) => 'Showing ' + first + '–' + last + ' of ' + total }
    };

    function element(tag, className = '') {
      const node = document.createElement(tag);
      node.className = className;
      return node;
    }

    function addQuestion(record, open) {
      const detail = element('details', 'topic-question');
      const summary = element('summary');
      summary.textContent = record.question;
      summary.lang = record.language === 'en' ? 'en' : 'zh-CN';
      detail.append(summary);
      function openAnswer() {
        if (detail.open && detail.childElementCount === 1) detail.append(makeAnswer(record, language));
      }
      detail.open = open;
      openAnswer();
      detail.addEventListener('toggle', openAnswer);
      return detail;
    }

    function browseItem(number) {
      const group = browseGroups.get(number);
      if (!group) return addQuestion(library.get(number, language), false);
      const detail = element('details', 'topic-question');
      const label = element('summary');
      label.textContent = group.label[language === 'en' ? 1 : 0];
      detail.append(label);
      for (const member of group.numbers) detail.append(addQuestion(library.get(member, language), false));
      return detail;
    }

    const menu = document.querySelector('#topic-directory-links');
    const menuLinks = document.querySelector('#topic-menu-links');
    const stageList = document.querySelector('#topic-stages');
    const topicLinks = new Map(Object.keys(topics).map(key => [key, menu.querySelector('a[href="#topic-' + key + '"]')]));
    let stage = 'all';
    const stageButtons = Object.entries(stages).map(([id, data]) => {
      const button = element('button');
      button.type = 'button';
      button.setAttribute('aria-controls', 'topic-menu-links');
      button.addEventListener('click', () => {
        stage = id;
        renderStage();
      });
      stageList.append(button);
      return { id, data, button };
    });
    function renderStage() {
      const index = language === 'en' ? 1 : 0;
      stageList.setAttribute('aria-label', copy[language].stages);
      for (const { id, data, button } of stageButtons) {
        button.textContent = data.label[index];
        button.setAttribute('aria-pressed', String(id === stage));
      }
      const visibleTopics = stages[stage].topics;
      for (const [key, link] of topicLinks) link.hidden = !visibleTopics.includes(key);
      for (const key of visibleTopics) menuLinks.append(topicLinks.get(key));
    }
    stageList.hidden = false;
    const globalForm = document.querySelector('#topic-search-form');
    const globalInput = document.querySelector('#topic-search-all');
    const globalStatus = document.querySelector('#topic-search-status');
    const globalResults = document.querySelector('#topic-search-results');
    const languageNote = document.querySelector('#topic-language-note');

    function renderGlobal() {
      const query = globalInput.value.trim();
      const labels = copy[language];
      const index = language === 'en' ? 1 : 0;
      menu.hidden = Boolean(query);
      globalResults.hidden = !query;
      globalResults.replaceChildren();
      globalStatus.textContent = '';
      if (!query) return;
      const matches = groupedSearch(query, language);
      const total = [...matches.values()].reduce((count, records) => count + records.length, 0);
      globalStatus.textContent = total ? labels.total(total) : labels.empty;
      for (const [key, records] of matches) {
        const group = element('section', 'topic-search-group');
        const heading = element('h3');
        heading.textContent = topics[key].title[index] + '（' + records.length + '）';
        const answers = element('div');
        const more = element('button', 'quiet-button');
        more.type = 'button';
        more.textContent = labels.more;
        let shown = 0;
        function showPage() {
          const batch = records.slice(shown, shown + pageSize);
          answers.append(...batch.map(record => addQuestion(record, false)));
          shown += batch.length;
          more.hidden = shown >= records.length;
        }
        more.addEventListener('click', showPage);
        group.append(heading, answers, more);
        globalResults.append(group);
        showPage();
      }
    }

    function searchAll(query, focus = true) {
      globalInput.value = query;
      renderGlobal();
      if (focus) {
        globalInput.focus({ preventScroll: true });
        document.querySelector('#topics').scrollIntoView({ block: 'start' });
      }
    }
    globalInput.addEventListener('input', renderGlobal);
    globalForm.addEventListener('submit', event => { event.preventDefault(); renderGlobal(); });

    for (const [key, topic] of Object.entries(topics)) {
      const panel = document.querySelector('#topic-' + key);
      const link = topicLinks.get(key);
      const title = panel.querySelector('summary strong');
      const note = panel.querySelector('summary .topic-note');

      const body = element('div', 'topic-body');
      const label = element('label', 'topic-search');
      const labelText = element('span');
      const input = element('input');
      input.type = 'search';
      input.maxLength = 240;
      input.autocomplete = 'off';
      label.append(labelText, input);
      const status = element('p', 'topic-status');
      status.setAttribute('role', 'status');
      const localLanguage = element('p', 'topic-status');
      localLanguage.hidden = true;
      const highlight = element('div', 'topic-featured');
      const highlightTitle = element('h3');
      const highlights = element('div');
      highlight.append(highlightTitle, highlights);
      const browse = element('h3', 'topic-browse-title');
      const list = element('div', 'topic-questions');
      const pageControls = element('div', 'topic-pagination');
      const previous = element('button', 'quiet-button');
      const next = element('button', 'quiet-button');
      previous.type = next.type = 'button';
      pageControls.append(previous, next);
      const elsewhere = element('a', 'topic-cross-link');
      elsewhere.href = '#topics';
      elsewhere.hidden = true;
      elsewhere.addEventListener('click', event => {
        event.preventDefault();
        searchAll(input.value.trim());
      });
      body.append(label, localLanguage, highlight, browse, status, elsewhere, list, pageControls);
      panel.append(body);

      const numbers = numbersFor(key);
      const priority = featured[key];
      const nested = [...browseGroups.values()].flatMap(group => group.numbers.slice(1));
      const remaining = numbers.filter(number => !priority.includes(number) && !nested.includes(number));
      link.querySelector('small').textContent = numbers.length;
      let page = 0;
      function render() {
        const labels = copy[language];
        const query = input.value.trim();
        const matches = query ? groupedSearch(query, language) : null;
        const found = matches ? matches.get(key) ?? [] : remaining.map(number => library.get(number, language));
        const otherCount = matches ? [...matches.values()].reduce((count, records) => count + records.length, 0) - found.length : 0;
        elsewhere.hidden = Boolean(found.length) || !otherCount;
        elsewhere.textContent = labels.elsewhere(otherCount);
        const start = page * pageSize;
        const items = found.slice(start, start + pageSize);
        highlight.hidden = browse.hidden = Boolean(query);
        localLanguage.hidden = language !== 'en' || !items.some(record => record.language !== 'en');
        localLanguage.textContent = languageNote.textContent;
        list.replaceChildren(...items.map(record => query ? addQuestion(record, found.length === 1) : browseItem(record.number)));
        status.textContent = items.length ? labels.count(start + 1, start + items.length, found.length) : otherCount ? '' : labels.empty;
        pageControls.hidden = found.length <= pageSize;
        previous.disabled = page === 0;
        next.disabled = start + pageSize >= found.length;
      }
      input.addEventListener('input', () => { page = 0; render(); });
      previous.addEventListener('click', () => { page--; render(); });
      next.addEventListener('click', () => { page++; render(); });
      panel.addEventListener('toggle', () => { if (panel.open && !status.textContent) render(); });
      function update() {
        const index = language === 'en' ? 1 : 0;
        link.firstElementChild.textContent = title.textContent = topic.title[index];
        note.textContent = topic.note[index];
        const labels = copy[language];
        input.placeholder = labels.placeholder;
        labelText.textContent = labels.search;
        previous.textContent = labels.previous;
        next.textContent = labels.next;
        highlightTitle.textContent = labels.featured;
        browse.textContent = labels.browse;
        highlights.replaceChildren(...priority.map(browseItem));
        if (panel.open) render();
        else status.textContent = '';
      }
      link.addEventListener('click', () => { panel.open = true; });
      headings.set('#' + panel.id, panel);
      previews.set(key, update);
    }
    function followHash() {
      const panel = headings.get(location.hash);
      if (panel) panel.open = true;
    }
    window.addEventListener('hashchange', followHash);
    return {
      searchAll,
      setLanguage(value) {
        language = value;
        renderStage();
        globalInput.placeholder = copy[language].searchHint;
        languageNote.hidden = language !== 'en';
        renderGlobal();
        for (const update of previews.values()) update();
        followHash();
      }
    };
  }
  return { mount, numbersFor, topics, groupedSearch, stages, featured };
})();

if (typeof module !== 'undefined') module.exports = topicGuide;
