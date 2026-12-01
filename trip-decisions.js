'use strict';

const tripDecisions = (() => {
  const areas = {
    taiqing: {
      find: /太清|\btai\s*qing\b/i,
      highlight: ['古建、太清宫', 'Heritage and Taiqing Palace'],
      access: ['地铁 4 号线大河东站 A 口，换景区观光车', 'Metro Line 4, Dahedong Exit A, then the scenic shuttle'],
      check: ['太清索道及相关步道整治公告；确认本次可通行路段', 'Check the Taiqing cableway and trail works notice and confirm access'],
      backup: 'yangkou'
    },
    yangkou: {
      find: /仰口|华严|華嚴|\b(?:yang\s*kou|hua\s*yan)\b/i,
      highlight: ['山海景色、太平宫；可选华严', 'Coastal mountain views and Taiping Palace, with Huayan as an option'],
      access: ['浦里站 A 口，换 620 或 926 路到仰口', 'Puli Exit A, then bus 620 or 926 to Yangkou'],
      check: ['若加游华严，先确认观光车、预约和返程', 'For Huayan, confirm the shuttle, entry reservation and return connection'],
      backup: 'taiqing'
    },
    jiushui: {
      find: /九水|\b(?:bei\s*)?jiu\s*shui\b/i,
      highlight: ['溪谷、俱化潭；进阶可选潮音瀑', 'Valley and Juhua Pool, with Chaoyin Waterfall on the extended visit'],
      access: ['北九水站 B 口到九水换乘中心，换景区观光车', 'Beijiushui Exit B to Jiushui Transfer Center, then the scenic shuttle'],
      check: ['雨雪、涨水及结冰时核实峡谷步道；确认返程车', 'Check valley trail access after rain, snow, high water or ice, and confirm your return shuttle'],
      backup: 'taiqing'
    },
    jufeng: {
      find: /巨峰|\bju\s*feng\b/i,
      highlight: ['登山观景；进阶可选灵旗峰', 'Mountain viewpoints, with Lingqi Peak on the extended visit'],
      access: ['地铁 4 号线大河东站 A 口，换巨峰方向观光车', 'Metro Line 4, Dahedong Exit A, then the Jufeng shuttle'],
      check: ['开放步道、山顶天气和返程；索道当天运行另行确认', 'Check open trails, summit weather and your return; confirm cableway operations separately'],
      backup: 'taiqing'
    },
    erlong: {
      find: /二龙山|\berlong\s*shan\b/i,
      highlight: ['乡野景观、开放步道', 'Countryside scenery and open trails'],
      access: ['浦里站换乘东线公交，在晓望站下车', 'Change to an east-route bus at Puli and get off at Xiaowang'],
      check: ['二龙山铁索桥周边步道开放情况', 'Check trail access around the Erlongshan suspension bridge'],
      backup: 'yangkou'
    }
  };

  const interests = {
    coast: { area: 'yangkou', pattern: /海景|看海|山海|\b(?:ocean|sea views?|coastal? views?|coastline)\b/i, label: ['山海景色', 'coastal views'] },
    water: { area: 'jiushui', pattern: /瀑布|山溪|溪谷|\b(?:waterfalls?|streams?|valley)\b/i, label: ['溪谷和瀑布', 'valleys and waterfalls'] },
    culture: { area: 'taiqing', pattern: /古建|人文|道教|文化|古迹|\b(?:heritage|taoist|historic buildings?)\b/i, label: ['古建与人文', 'heritage'] },
    climb: { area: 'jufeng', pattern: /登高|登山|爬山|\b(?:mountain hike|summit|climb\w*)\b/i, label: ['登山观景', 'a mountain hike'] }
  };

  function namedAreas(q) {
    return Object.keys(areas).filter(id => areas[id].find.test(q));
  }

  function preferences(q) {
    const hourMatch = q.match(/(\d+(?:\.\d+)?)\s*(?:个?小时|(?:hours?|hrs?)\b)|([一二两三四五六七八九十])\s*个?小时/i);
    const chineseHours = '一二三四五六七八九十';
    let hours = hourMatch?.[1] ? Number(hourMatch[1]) : hourMatch?.[2] ? (hourMatch[2] === '两' ? 2 : chineseHours.indexOf(hourMatch[2]) + 1) : null;
    if (hours !== null && (hours < 0.5 || hours > 24)) hours = null;
    const half = /半[天日]|时间不多|\b(?:half[ -](?:a[ -])?day|limited time)\b/i.test(q);
    const full = /全天|一整天|一日游|改成一天|留一整天|\b(?:full[ -]day|full day|whole day|day trip)\b/i.test(q);
    const lowWalk = /少走|少爬|不爬|少步行|轻松|\b(?:less walking|minimal walking|easy walking|avoid climbing)\b/i.test(q);
    const mobility = /轮椅|無障礙|无障碍|腿脚不便|行动不便|\b(?:wheelchair|accessible route|mobility)\b/i.test(q);
    const companions = /老人|老年人|带孩子|带娃|小朋友|亲子|\b(?:seniors?|elderly|kids?|children)\b/i.test(q);
    const transit = /地铁|公交|公共交通|不开车|\b(?:metro|subway|public (?:transport|transit)|no car)\b/i.test(q);
    const drive = /自驾|开车|\b(?:driv(?:e|ing)|by car)\b/i.test(q) && !transit;
    const interestsFound = Object.keys(interests).filter(key => interests[key].pattern.test(q));
    let pace;
    if (half || lowWalk || companions || (hours !== null && hours <= 4)) pace = 'compact';
    else if (full || /延长|多走|进阶|时间充裕|\bextended\b/i.test(q) || (hours !== null && hours >= 7)) pace = 'extended';
    return { hours, half, full, lowWalk, companions, mobility, transit, drive, interests: interestsFound, pace };
  }

  function request(q, context) {
    const names = namedAreas(q);
    const pref = preferences(q);
    if (pref.mobility) return null;
    const logistics = /在哪站|哪一站|哪个出口|怎么换乘|哪个站换乘|票价|门票|购票|买票|预约|退款|退票|多少钱|停车费|哪里停车|海鲜餐厅|餐厅|餐馆|饭店|餐饮|美食|Where is|restaurants?|menus?|reservations?|booking|which (?:station|exit|bus)|ticket prices?|parking fees?/i;
    if (logistics.test(q)) return null;
    const compare = /对比|比较|怎么选|哪个好|哪个更适合|哪个适合|区别|选哪|\b(?:vs\.?|versus|compare|which .*(?:better|choose|suit))\b/i.test(q);
    const fitsInterest = candidates => {
      const matched = candidates.filter(id => pref.interests.some(key => interests[key].area === id));
      return matched.length === 1 ? matched[0] : undefined;
    };
    if (compare && names.length === 2) return { type: 'compare', areas: names, preferred: fitsInterest(names), preferences: pref };
    const revision = /^(?:那)?(?:改成|改为|换成|再多|少走一点)|\b(?:make it|switch to|now i have)\b/i.test(q);
    if (revision && pref.pace && context && Object.hasOwn(areas, context) && !names.length) {
      return { type: 'single', area: context, fixed: true, revised: true, preferences: pref };
    }
    const planning = /想看|想玩|想去|想逛|就选|决定去|改去|推荐|怎么安排|计划|路线|行程|半天|半日|怎么玩|怎么游|\b(?:plan|itinerary|route|suggest|visit|want|looking for|prefer)\b/i.test(q);
    if (!planning || names.length > 1) return null;
    if (names.length === 1) return { type: 'single', area: names[0], fixed: true, preferences: pref };
    const intent = /想看|我想|喜欢|偏好|推荐|\b(?:prefer|looking for|want|suggest)\b/i.test(q);
    if (intent && pref.interests.length === 1) {
      return { type: 'single', area: interests[pref.interests[0]].area, fixed: false, preferences: pref };
    }
    if (intent && pref.interests.length === 2) {
      const candidates = pref.interests.map(key => interests[key].area);
      return { type: 'compare', areas: candidates, preferences: pref };
    }
    return null;
  }

  function contingency(q, context) {
    const hypothetical = /假如|万一|如果|倘若|要是|预案|备用方案|\b(?:what if|if|backup plan|plan b)\b/i.test(q);
    const assessStatus = /是否|开放吗|开门吗|停运了吗|闭园了吗|关闭了吗|确定关闭|会不会|\b(?:is .* (?:open|closed)|has .* closed|currently|right now|will .* be closed)\b/i.test(q);
    const noCable = /不坐索道|不走索道|不用索道|避免索道|\b(?:without (?:(?:the|a) )?cable(?:way| car)|skip the cable(?:way| car)|avoid cable(?:ways| cars))\b/i.test(q);
    if (assessStatus || (!hypothetical && !noCable)) return null;
    const named = namedAreas(q);
    if (named.length > 1) return null;
    const area = named[0] ?? (context && Object.hasOwn(areas, context) ? context : null);
    if (hypothetical && /暴雨|强降雨|下雨|积雪|结冰|台风|雷雨|\b(?:storms?|heavy rain|icy|ice|snow|typhoon|rain)\b/i.test(q)) {
      return { kind: 'weather', area };
    }
    if (!area) return null;
    if (noCable || (hypothetical && /索道|\b(?:cable car|cableway|gondola)\b/i.test(q))) {
      if (!['jufeng','taiqing','yangkou'].includes(area)) return null;
      return { kind: 'cable', area, target: area };
    }
    if (hypothetical && /关闭|封闭|停开|闭园|走不了|去不了|备选|备用|\b(?:closed|closes|cannot visit|backup)\b/i.test(q)) {
      return { kind: 'backup', area, target: areas[area].backup };
    }
    return null;
  }

  function shareFragment(area, pace, lang) {
    if (!Object.hasOwn(areas, area) || !['compact', 'extended'].includes(pace)) return '#trip';
    return '#plan=' + area + '.' + pace + '.' + (lang === 'en' ? 'en' : 'zh');
  }

  function readShare(hash) {
    const match = hash.match(/^#plan=([a-z]+)\.(compact|extended)\.(zh|en)$/);
    if (!match || !Object.hasOwn(areas, match[1])) return null;
    return { area: match[1], pace: match[2], lang: match[3] };
  }

  return { areas, interests, request, preferences, contingency, shareFragment, readShare };
})();

if (typeof module !== 'undefined') module.exports = tripDecisions;
