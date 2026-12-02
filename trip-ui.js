'use strict';

const travelUI = (() => {
  const copy = {
    zh: {
      heading: '规划崂山行程', intro: '选游览区排停留顺序，查接驳点和当地吃什么。',
      planner: '路线规划', points: '点位导航', food: '餐饮推介',
      area: '游览区', pace: '游览节奏', pointSearch: '搜索点位', pointType: '点位类型', foodType: '餐饮类别',
      pointHint: '例如：太清宫、浦里站', openMap: '打开高德地图',
      notices: '查看景区公告', planLabel: '建议停留顺序',
      offline: '下载中英离线行程卡', offlineReady: '离线行程卡已准备下载', share: '复制行程链接', copied: '行程链接已复制', manualCopy: '请选择并复制行程链接',
      checklist: '出发前逐项核实', references: '路线说明与官方来源', book: '确认游览区预约与入园凭证', inbound: '核实接驳和返程时间',
      confirmTickets: '官方预约购票', confirmTransit: '官方交通指引',
      mapNote: '在高德选中对应地点后可规划导航。景区内步道和车辆通行以现场指引为准。',
      foodNote: '这些是按地区整理的特色。营业、菜单和价格请向商家核实。',
      count: n => '找到 ' + n + ' 个点位', empty: '没有找到点位，可换个名称或切回全部类型。',
      paces: { compact: '主要停留点', extended: '进阶游览' },
      pointTypes: { all: '全部点位', transfer: '公交与地铁', service: '游客中心与停车场', attraction: '景点与入口' },
      foodTypes: { all: '全部特色', seafood: '渔家海鲜', farm: '农家菜', snack: '点心与茶' }
    },
    en: {
      heading: 'Plan your Laoshan visit', intro: 'Plan a route, find a place or explore local food.',
      planner: 'Route planner', points: 'Find a place', food: 'Local food',
      area: 'Scenic area', pace: 'Visit pace', pointSearch: 'Search by name', pointType: 'Place type', foodType: 'Food category',
      pointHint: 'e.g. Taiqing Palace or Puli', openMap: 'Open in Amap',
      notices: 'Check official notices', planLabel: 'Suggested stop order',
      offline: 'Download bilingual offline card', offlineReady: 'Offline itinerary ready to download', share: 'Copy plan link', copied: 'Plan link copied', manualCopy: 'Select and copy the plan link',
      checklist: 'Before you leave', references: 'Route notes and official sources', book: 'Check the area reservation and entry documents', inbound: 'Confirm transfers and your return',
      confirmTickets: 'Official booking', confirmTransit: 'Official transit guide',
      mapNote: 'Select the matching place in Amap for directions. Follow on-site signs for scenic roads and trails.',
      foodNote: 'Specialties are grouped by area. Confirm opening hours, menus and prices with the business.',
      count: n => n + (n === 1 ? ' place found' : ' places found'), empty: 'No places found. Try another name or choose all place types.',
      paces: { compact: 'Main stops', extended: 'Extended visit' },
      pointTypes: { all: 'All places', transfer: 'Bus and metro', service: 'Visitor centers and parking', attraction: 'Attractions and entrances' },
      foodTypes: { all: 'All specialties', seafood: 'Seafood', farm: 'Farm-style meals', snack: 'Snacks and tea' }
    }
  };
  const checklistState = new Map();
  const state = { lang: 'zh', pane: 'planner', area: 'taiqing', pace: 'compact', query: '', pointType: 'all', foodType: 'all' };
  const root = document.querySelector('#trip');
  const area = document.querySelector('#trip-area');
  const pace = document.querySelector('#trip-pace');
  const query = document.querySelector('#trip-point-search');
  const pointType = document.querySelector('#trip-point-type');
  const foodType = document.querySelector('#trip-food-type');
  const planOutput = document.querySelector('#trip-plan-result');
  const pointsOutput = document.querySelector('#trip-point-results');
  const count = document.querySelector('#trip-point-count');
  const foodOutput = document.querySelector('#trip-food-results');
  const localized = item => item[state.lang === 'en' ? 1 : 0];
  const phrases = () => copy[state.lang];

  function textNode(tag, text, className) {
    const element = document.createElement(tag);
    if (text) element.textContent = text;
    if (className) element.className = className;
    return element;
  }

  function external(href, text, className) {
    const element = textNode('a', text, className);
    element.href = href;
    element.target = '_blank';
    element.rel = 'noopener noreferrer';
    return element;
  }

  function sourceLinks(keys) {
    const container = textNode('div', '', 'trip-sources');
    for (const key of [...new Set(keys)]) {
      const source = tripData.sources[key];
      container.append(external(source.url, localized(source.title) + (source.published ? ' · ' + source.published : '')));
    }
    return container;
  }

  function setOptions(select, items, selected) {
    select.replaceChildren(...items.map(([key, name]) => new Option(name, key, false, key === selected)));
  }

  function actions(value) {
    const links = textNode('div', '', 'trip-actions');
    const map = external(tripData.mapUrl(value.map), phrases().openMap, 'trip-map-link');
    map.setAttribute('aria-label', phrases().openMap + (state.lang === 'en' ? ': ' : '：') + localized(value.name));
    links.append(map);
    return links;
  }

  function planUrl() {
    const url = new URL(location.protocol === 'https:' ? location.href : 'https://yangguangxiaozi0-pixel.github.io/laoshan-guide/');
    url.search = '';
    url.hash = tripDecisions.shareFragment(state.area, state.pace, state.lang);
    return url.href;
  }

  function shareTools() {
    const t = phrases();
    const box = textNode('div', '', 'trip-share');
    const button = textNode('button', t.share, 'quiet-button');
    button.type = 'button';
    const status = textNode('span', '', 'trip-share-status');
    status.setAttribute('role', 'status');
    const field = document.createElement('input');
    field.readOnly = true;
    field.hidden = true;
    field.setAttribute('aria-label', t.manualCopy);
    field.value = planUrl();
    button.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(field.value);
        status.textContent = t.copied;
      } catch {
        field.hidden = false;
        status.textContent = t.manualCopy;
        field.focus();
        field.select();
      }
    });
    const download = textNode('button', t.offline, 'quiet-button');
    download.type = 'button';
    download.addEventListener('click', () => {
      const file = tripPocket.create(state.area, state.pace, tripData, tripDecisions, CHANNELS, REVIEWED);
      const blobUrl = URL.createObjectURL(new Blob([file.html], { type: 'text/html;charset=UTF-8' }));
      const save = document.createElement('a');
      save.href = blobUrl;
      save.download = file.filename;
      document.body.append(save);
      save.click();
      save.remove();
      setTimeout(() => URL.revokeObjectURL(blobUrl), 1000);
      status.textContent = t.offlineReady;
    });
    box.append(button, download, status, field);
    return box;
  }

  function checklist() {
    const t = phrases();
    const checks = checklistState.get(state.area) ?? new Set();
    checklistState.set(state.area, checks);
    const locationCheck = localized(tripDecisions.areas[state.area].check);
    const details = textNode('details', '', 'trip-checklist');
    details.append(textNode('summary', t.checklist));
    const list = textNode('ul');
    const rows = [
      [t.book, t.confirmTickets, CHANNELS.tickets],
      [t.inbound, t.confirmTransit, tripData.sources.transit.url],
      [locationCheck, t.notices, tripData.sources.notices.url]
    ];
    for (const [index, [hint, label, url]] of rows.entries()) {
      const item = textNode('li');
      const row = textNode('label');
      const checkbox = document.createElement('input');
      checkbox.type = 'checkbox';
      checkbox.checked = checks.has(index);
      checkbox.addEventListener('change', () => {
        if (checkbox.checked) checks.add(index);
        else checks.delete(index);
      });
      row.append(checkbox, textNode('span', hint));
      item.append(row, external(url, label));
      list.append(item);
    }
    details.append(list);
    return details;
  }

  function drawPlan() {
    const plan = tripData.routes[state.area];
    const el = textNode('article', '', 'trip-plan');
    el.append(textNode('h3', localized(plan.name)), textNode('p', localized(plan.summary)));
    const stops = textNode('ol', '', 'trip-stops');
    stops.setAttribute('aria-label', phrases().planLabel);
    for (const id of plan[state.pace]) {
      const point = tripData.points[id];
      const item = textNode('li');
      item.append(textNode('strong', localized(point.name)), actions(point));
      stops.append(item);
    }
    const references = textNode('details', '', 'trip-checklist');
    references.append(textNode('summary', phrases().references),
      textNode('p', localized(plan.note), 'trip-advisory'), textNode('p', phrases().mapNote, 'trip-note'),
      sourceLinks(plan.sources), external(tripData.sources.notices.url, phrases().notices, 'trip-map-link'));
    el.append(stops, shareTools(), checklist(), references);
    planOutput.replaceChildren(el);
  }

  function drawPoints() {
    const matched = tripData.findPoints(state.query, state.pointType);
    count.textContent = matched.length ? phrases().count(matched.length) : phrases().empty;
    pointsOutput.replaceChildren(...matched.map(([, point]) => {
      const el = textNode('article', '', 'trip-item');
      el.append(textNode('span', phrases().pointTypes[point.type], 'trip-category'),
        textNode('h3', localized(point.name)), actions(point), sourceLinks([point.source]));
      return el;
    }));
  }

  function drawFood() {
    const matched = Object.values(tripData.foods).filter(food => state.foodType === 'all' || state.foodType === food.type);
    foodOutput.replaceChildren(...matched.map(food => {
      const el = textNode('article', '', 'trip-item');
      el.append(textNode('span', phrases().foodTypes[food.type], 'trip-category'),
        textNode('h3', localized(food.name)), textNode('p', localized(food.text)), actions(food), sourceLinks([food.source]));
      return el;
    }));
  }

  function draw() {
    const selected = state.pane;
    root.querySelectorAll('[data-trip-pane]').forEach(button => {
      const active = button.dataset.tripPane === selected;
      button.setAttribute('aria-pressed', String(active));
      document.getElementById('trip-' + button.dataset.tripPane).hidden = !active;
    });
    if (selected === 'planner') drawPlan();
    if (selected === 'points') drawPoints();
    if (selected === 'food') drawFood();
  }

  function open(pane, selection, selectedPace) {
    state.pane = pane;
    if (pane === 'planner' && selection && Object.hasOwn(tripData.routes, selection)) {
      state.area = selection;
      area.value = selection;
    }
    if (pane === 'planner' && selectedPace && Object.hasOwn(phrases().paces, selectedPace)) {
      state.pace = selectedPace;
      pace.value = selectedPace;
    }
    if (pane === 'food' && selection && Object.hasOwn(tripData.foods, selection)) {
      state.foodType = tripData.foods[selection].type;
      foodType.value = state.foodType;
    }
    draw();
  }

  function setLanguage(lang) {
    state.lang = lang;
    const t = phrases();
    document.querySelectorAll('[data-trip-copy]').forEach(el => { el.textContent = t[el.dataset.tripCopy]; });
    setOptions(area, Object.entries(tripData.routes).map(([key, route]) => [key, localized(route.name)]), state.area);
    setOptions(pace, Object.entries(t.paces), state.pace);
    setOptions(pointType, Object.entries(t.pointTypes), state.pointType);
    setOptions(foodType, Object.entries(t.foodTypes), state.foodType);
    query.placeholder = t.pointHint;
    draw();
  }

  root.querySelectorAll('[data-trip-pane]').forEach(button => {
    button.addEventListener('click', () => open(button.dataset.tripPane));
  });
  document.querySelectorAll('[data-trip-open]').forEach(anchor => {
    anchor.addEventListener('click', () => open(anchor.dataset.tripOpen));
  });
  area.addEventListener('change', () => { state.area = area.value; drawPlan(); });
  pace.addEventListener('change', () => { state.pace = pace.value; drawPlan(); });
  query.addEventListener('input', () => { state.query = query.value; drawPoints(); });
  pointType.addEventListener('change', () => { state.pointType = pointType.value; drawPoints(); });
  foodType.addEventListener('change', () => { state.foodType = foodType.value; drawFood(); });
  return { setLanguage, open };
})();
