'use strict';

const tripPocket = (() => {
  const escape = value => String(value).replace(/[&<>"']/g, ch => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[ch]);
  const pair = ([zh, en]) => escape(zh) + '<span lang="en">' + escape(en) + '</span>';
  const link = (url, text) => '<a target="_blank" rel="noopener noreferrer" href="' + escape(url) + '">' + escape(text) + '</a>';

  function create(area, pace, catalog, decisions, channels, checked) {
    if (!Object.hasOwn(catalog.routes, area) || !['compact', 'extended'].includes(pace)) return null;
    const plan = catalog.routes[area];
    const selectedPace = pace === 'compact' ? ['主要停留点', 'Main stops'] : ['进阶游览', 'Extended visit'];
    const stops = plan[pace].map(id => {
      const point = catalog.points[id];
      return '<li><strong>' + pair(point.name) + '</strong>' + link(catalog.mapUrl(point.map), '高德地图 / Amap') + '</li>';
    }).join('');
    const sourceList = plan.sources.map(id => {
      const source = catalog.sources[id];
      return '<li>' + link(source.url, source.title.join(' / ') + (source.published ? ' · ' + source.published : '')) + '</li>';
    }).join('');
    const html = '<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">' +
      '<title>' + escape(plan.name[0]) + ' · 崂山随身行程卡</title><style>' +
      'body{max-width:48rem;margin:1.5rem auto;padding:0 1rem;font:1rem/1.6 system-ui,sans-serif;color:#173029}' +
      'h1,h2,p{margin:.45rem 0}h1{font-size:1.8rem}h2{font-size:1.18rem;margin-top:1rem}span[lang]{display:block;color:#3f6053;font-size:.92em}' +
      'header{border-bottom:2px solid #47826b;padding-bottom:.65rem}li{padding:.32rem 0}a{color:#215c4d}li>a{display:inline-block;margin-top:.15rem}' +
      '.check{background:#eef5ef;padding:.65rem .9rem;margin-top:.9rem}.meta{font-size:.87rem;color:#456055}@media print{body{margin:0}' +
      'section{break-inside:avoid}a{color:inherit;text-decoration:none}}</style></head><body><header>' +
      '<p class="meta">崂山随身行程卡 · LAOSHAN POCKET ITINERARY</p><h1>' + pair(plan.name) + '</h1><p>' +
      pair(selectedPace) + '</p></header><main><section><h2>接驳 / Getting there</h2><p>' + pair(decisions.areas[area].access) + '</p>' +
      '<h2>建议停留顺序 / Suggested stops</h2><ol>' + stops + '</ol></section>' +
      '<section class="check"><h2>出发前核实 / Before you go</h2><ul>' +
      '<li>' + pair(['核实预约与入园凭证。', 'Check reservations and entry documents.']) + '</li>' +
      '<li>' + pair(decisions.areas[area].check) + '</li><li>' + pair(plan.note) + '</li></ul>' +
      '<p>' + link(channels.notices, '景区公告 / Official notices') + ' · ' + link(channels.tel, channels.phone) + '</p></section>' +
      '<section><h2>官方依据 / Official sources</h2><ul>' + sourceList + '</ul><p class="meta">' +
      pair(['资料核对 ' + checked + '。本卡内容可离线阅读，地图和公告链接需要联网。', 'Information checked ' + checked + '. This card is readable offline. Maps and notices require internet access.']) +
      '</p></section></main></body></html>';
    return { filename: 'laoshan-' + area + '-' + pace + '-bilingual.html', html };
  }

  return { create };
})();

if (typeof module !== 'undefined') module.exports = tripPocket;
