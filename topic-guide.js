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
    admission: { title: ['开放时间与票务', 'Hours and tickets'], note: ['开园、实名预约、票种、退改和优惠', 'Opening hours, reservations, ticket types, refunds and discounts'] },
    services: { title: ['游客中心与服务设施', 'Visitor facilities'], note: ['寄存、洗手间、饮水、导览和讲解', 'Luggage storage, restrooms, drinking water, maps and guides'] },
    access: { title: ['亲子、长辈与无障碍', 'Families and accessibility'], note: ['少台阶路线、婴儿车、轮椅和宠物入园', 'Routes with fewer steps, pushchairs, wheelchairs and pets'] },
    transit: { title: ['交通接驳与停车', 'Transport and parking'], note: ['火车站、机场、自驾停车、观光车和返程', 'Train stations, airport, parking, shuttles and return trips'] },
    areas: { title: ['各游览区怎么玩', 'Guide to each scenic area'], note: ['巨峰、太清、仰口、九水和华楼的看点与步道', 'Highlights and trails in Jufeng, Taiqing, Yangkou, Jiushui and Hualou'] },
    culture: { title: ['宫观、石刻与自然', 'Culture and nature'], note: ['太清宫、华严寺、摩崖石刻、古树与地貌', 'Temples, rock inscriptions, ancient trees and landforms'] },
    route: { title: ['路线选择与游览时长', 'Routes and visit duration'], note: ['半日、一日、跨区游览和行程取舍', 'Half-day, full-day and multi-area plans'] },
    food: { title: ['餐饮、住宿与补给', 'Food, stays and supplies'], note: ['当地吃什么、住哪里、怎么补给和维权', 'Local food, accommodation, supplies and consumer complaints'] },
    views: { title: ['天气、日出与摄影', 'Weather, sunrise and photography'], note: ['海景、晚霞、云海、海雾和拍摄条件', 'Seascapes, sunset, clouds, sea fog and photo conditions'] },
    safety: { title: ['登山安全与应急', 'Hiking safety and emergencies'], note: ['受伤、迷路、玩水、雷雨、装备和求助', 'Injuries, lost hikers, water, storms, gear and emergency help'] },
    timing: { title: ['人流、排队与避峰', 'Crowds and queues'], note: ['节假日、热门时段、现场等待和备选安排', 'Holidays, busy periods, waiting and alternatives'] },
    nearby: { title: ['周边玩法与出游预算', 'Nearby trips and budgets'], note: ['连游青岛和周边、住宿天数及费用估算', 'Trips around Qingdao, time needed and cost estimates'] }
  };

  const topicByNumber = new Map();
  for (const [key, first, last] of groups) {
    for (let number = first; number <= last; number++) topicByNumber.set(number, key);
  }
  for (const [key, numbers] of Object.entries(moves)) {
    for (const number of numbers) topicByNumber.set(number, key);
  }
  const numbersFor = key => [...topicByNumber].filter(([, topic]) => topic === key).map(([number]) => number);

  function mount(makeAnswer) {
    const headings = new Map();
    const previews = new Map();
    let language = 'zh';
    const pageSize = 5;
    const copy = {
      zh: { search: '查本主题', placeholder: '关键词、原题或题号', previous: '上一页', next: '下一页',
        empty: '这个主题没有匹配项。可换关键词或到顶部提问。',
        count: (first, last, total) => '显示 ' + first + '–' + last + '，共 ' + total + ' 条' },
      en: { search: 'Search this topic', placeholder: 'Keyword or question number', previous: 'Previous', next: 'Next',
        empty: 'No results in this topic. Try another keyword or use the question box above.',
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
        if (detail.open && detail.childElementCount === 1) detail.append(makeAnswer(record));
      }
      detail.open = open;
      openAnswer();
      detail.addEventListener('toggle', openAnswer);
      return detail;
    }

    const menu = document.querySelector('#topic-directory-links');
    for (const [key, topic] of Object.entries(topics)) {
      const panel = document.querySelector('#topic-' + key);
      const link = element('a');
      link.href = '#' + panel.id;
      menu.append(link);
      const summary = element('summary', 'topic-summary');
      const description = element('span', 'topic-summary-text');
      const title = element('strong');
      const note = element('span', 'topic-note');
      description.append(title, note);
      summary.append(description);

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
      const list = element('div', 'topic-questions');
      const pageControls = element('div', 'topic-pagination');
      const previous = element('button', 'quiet-button');
      const next = element('button', 'quiet-button');
      previous.type = next.type = 'button';
      pageControls.append(previous, next);
      body.append(label, status, list, pageControls);
      panel.append(summary, body);

      const numbers = numbersFor(key);
      let page = 0;
      function render() {
        const labels = copy[language];
        const query = input.value.trim();
        const found = query ? fieldGuide.search(query, null).filter(item => topicByNumber.get(item.number) === key)
          : numbers.map(number => fieldGuide.get(number));
        const start = page * pageSize;
        const items = found.slice(start, start + pageSize);
        list.replaceChildren(...items.map(record => addQuestion(record, Boolean(query && found.length === 1))));
        status.textContent = items.length ? labels.count(start + 1, start + items.length, found.length) : labels.empty;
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
        link.textContent = title.textContent = topic.title[index];
        note.textContent = topic.note[index];
        const labels = copy[language];
        input.placeholder = labels.placeholder;
        labelText.textContent = labels.search;
        previous.textContent = labels.previous;
        next.textContent = labels.next;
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
      setLanguage(value) {
        language = value;
        for (const update of previews.values()) update();
        followHash();
      }
    };
  }
  return { mount, numbersFor, topics };
})();

if (typeof module !== 'undefined') module.exports = topicGuide;
