'use strict';

const tripData = (() => {
  const sources = {
    routes: { title: ['崂山官网 · 游览线路指引', 'Laoshan scenic route guide'], published: '2025-05-27', url: 'https://qdlaoshan.cn/News-info-nid-5859.html' },
    transit: { title: ['崂山官网 · 公共交通指引', 'Laoshan public transport guide'], published: '2026-10-12', url: 'https://qdlaoshan.cn/News-info-nid-6586.html' },
    taiqingCable: { title: ['太清索道停运公告', 'Taiqing cableway suspension notice'], published: '2026-04-18', url: 'https://qdlaoshan.cn/News-info-nid-6319.html' },
    erlongTrail: { title: ['二龙山步道封闭公告', 'Erlongshan trail closure notice'], published: '2026-10-08', url: 'https://qdlaoshan.cn/News-info-nid-6581.html' },
    taiqingAlert: { title: ['太清部分游步道封闭公告', 'Taiqing trail closure notice'], published: '2026-08-31', url: 'https://qdlaoshan.cn/News-info-nid-6527.html' },
    notices: { title: ['崂山景区公告', 'Official scenic area notices'], published: null, url: 'https://www.qdlaoshan.cn/News-index-s1-1.html' },
    parking: { title: ['崂山官网 · 停车指南', 'Laoshan official parking guide'], published: '2026-10-05', url: 'https://qdlaoshan.cn/News-info-nid-6575.html' },
    food: { title: ['景区官网 · 青山码头农家宴', 'Laoshan guide to Qingshan Wharf farm-style meals'], published: null, url: 'https://qdlaoshan.cn/Jing-einfo-jid-485.html' },
    wanggezhuang: { title: ['青岛政务网 · 王哥庄特色产业', 'Qingdao government on Wanggezhuang specialties'], published: '2026-04-29', url: 'https://www.qingdao.gov.cn/zwgk/xxgk/nync/gkml/gzxx/202604/t20260429_10581773.shtml' },
    beizhai: { title: ['青岛政务网 · 北宅樱桃与农家宴', 'Qingdao government on Beizhai cherries and farm meals'], published: '2026-05-14', url: 'https://www.qingdao.gov.cn/zwgk/xxgk/whly/gkml/gzxx/202605/t20260514_10594474.shtml' }
  };

  const points = {
    dahedong: { name: ['大河东站 A 口', 'Dahedong Station · Exit A'], map: '青岛地铁大河东站A口', type: 'transfer', source: 'transit' },
    center: { name: ['大河东游客服务中心', 'Dahedong Visitor Center'], map: '青岛崂山大河东游客服务中心', type: 'service', source: 'transit' },
    jufeng: { name: ['天地淳和广场', 'Tiandi Chunhe Square, Jufeng'], map: '青岛崂山巨峰天地淳和广场', type: 'attraction', source: 'routes' },
    lifeng: { name: ['灵旗峰', 'Lingqi Peak'], map: '青岛崂山巨峰灵旗峰', type: 'attraction', source: 'routes' },
    taiqing: { name: ['太清宫', 'Taiqing Palace'], map: '青岛崂山太清宫', type: 'attraction', source: 'routes' },
    bashui: { name: ['八水河广场', 'Bashuihe Square'], map: '青岛崂山太清八水河广场', type: 'attraction', source: 'routes' },
    longtan: { name: ['龙潭瀑', 'Longtan Waterfall'], map: '青岛崂山太清龙潭瀑', type: 'attraction', source: 'taiqingAlert' },
    shangqing: { name: ['上清宫', 'Shangqing Palace'], map: '青岛崂山上清宫', type: 'attraction', source: 'taiqingAlert' },
    puli: { name: ['浦里站 A 口', 'Puli Station · Exit A'], map: '青岛地铁浦里站A口', type: 'transfer', source: 'transit' },
    yangkou: { name: ['仰口公交站', 'Yangkou bus stop'], map: '青岛崂山仰口公交站', type: 'transfer', source: 'transit' },
    taiping: { name: ['太平宫', 'Taiping Palace'], map: '青岛崂山仰口太平宫', type: 'attraction', source: 'routes' },
    yangkouPark: { name: ['仰口游览区停车场', 'Yangkou car parks'], map: '青岛崂山仰口游览区停车场', type: 'service', source: 'parking' },
    huayan: { name: ['华严寺', 'Huayan Temple'], map: '青岛崂山华严寺', type: 'attraction', source: 'routes' },
    beijiushui: { name: ['北九水站 B 口', 'Beijiushui Station · Exit B'], map: '青岛地铁北九水站B口', type: 'transfer', source: 'transit' },
    jiushui: { name: ['九水换乘中心', 'Jiushui Transfer Center'], map: '青岛崂山九水换乘中心', type: 'service', source: 'transit' },
    guanlao: { name: ['观崂停车场', 'Guanlao car park'], map: '青岛崂山九水观崂停车场', type: 'service', source: 'routes' },
    juhua: { name: ['俱化潭', 'Juhua Pool'], map: '青岛崂山九水俱化潭', type: 'attraction', source: 'routes' },
    waterfall: { name: ['潮音瀑', 'Chaoyin Waterfall'], map: '青岛崂山九水潮音瀑', type: 'attraction', source: 'routes' },
    xiaowang: { name: ['晓望公交站', 'Xiaowang bus stop'], map: '青岛崂山晓望公交站', type: 'transfer', source: 'transit' },
    erlong: { name: ['二龙山景区检票口', 'Erlongshan ticket checkpoint'], map: '青岛崂山二龙山景区检票口', type: 'attraction', source: 'routes' }
  };

  const routes = {
    taiqing: {
      name: ['太清 · 古建人文', 'Taiqing · Heritage'],
      summary: ['从大河东换乘太清方向观光车，可选太清宫短线，或按景区公告从八水河往返上清宫。太清索道自 2026-04-24 起停运，恢复另行通知。', 'Take the Taiqing shuttle from Dahedong for a short visit to Taiqing Palace, or choose the out-and-back hike from Bashuihe to Shangqing Palace described in the official notice. The Taiqing cableway was suspended from 2026-04-24 pending a reopening notice.'],
      compact: ['center', 'taiqing'], extended: ['center', 'bashui', 'longtan', 'shangqing', 'bashui'],
      note: ['2026-04-18 公告：太清索道自 2026-04-24 起停运，恢复另行通知。进阶路线由八水河沿龙潭瀑往返上清宫，不经过公告封闭的索道路段。请出发前确认步道状态。', 'The 2026-04-18 notice suspended the Taiqing cableway from 2026-04-24 pending a further announcement. The extended hike returns to Bashuihe via Longtan Waterfall and avoids the cableway sections identified in the notice. Confirm access before leaving.'],
      sources: ['routes', 'transit', 'taiqingAlert', 'taiqingCable']
    },
    yangkou: {
      name: ['仰口与华严 · 山海与寺院', 'Yangkou & Huayan · Coast and temples'],
      summary: ['在浦里站换乘公交，到仰口后按现场指引前往太平宫。时间充裕且接驳开放时，可继续去华严。', 'Change to a bus at Puli, then follow local signs from Yangkou to Taiping Palace. Add Huayan if time and shuttle operations allow.'],
      compact: ['puli', 'yangkou', 'taiping'], extended: ['puli', 'yangkou', 'taiping', 'huayan'],
      note: ['浦里站 A 口可换 620 或 926 路。继续去华严请先在仰口核实观光车和入园安排。', 'Change to bus 620 or 926 at Puli Exit A. If continuing to Huayan, confirm shuttle and entry arrangements at Yangkou.'],
      sources: ['routes', 'transit']
    },
    jiushui: {
      name: ['九水 · 溪谷观景', 'Jiushui · Valley and waterfall'],
      summary: ['从北九水站到换乘中心，乘景区观光车到观崂停车场。沿开放步道游览，潮音瀑可作为进阶目标。', 'Transfer at Beijiushui to the scenic shuttle for Guanlao car park. Follow open trails and consider Chaoyin Waterfall if conditions allow.'],
      compact: ['beijiushui', 'jiushui', 'guanlao', 'juhua'], extended: ['beijiushui', 'jiushui', 'guanlao', 'juhua', 'waterfall'],
      note: ['峡谷步道可能受雨雪、涨水或结冰影响。请以现场通告为准，留足返程时间。', 'Rain, rising water, snow or ice may affect valley trails. Check on-site notices and allow time for the return trip.'],
      sources: ['routes', 'transit']
    },
    jufeng: {
      name: ['巨峰 · 登山观景', 'Jufeng · Mountain viewpoints'],
      summary: ['从大河东乘巨峰方向观光车到天地淳和广场。体力及天气允许时，再考虑前往灵旗峰。', 'Take the Jufeng shuttle from Dahedong to Tiandi Chunhe Square. Consider Lingqi Peak if your fitness and the weather allow.'],
      compact: ['center', 'jufeng'], extended: ['center', 'jufeng', 'lifeng'],
      note: ['进阶段含登山步道。索道是否运行、哪些步道开放，以景区当天公告为准。', 'The extended option includes mountain trails. Check the day’s official notices for trail access and cableway operations.'],
      sources: ['routes', 'transit']
    },
    erlong: {
      name: ['二龙山 · 乡野短线', 'Erlongshan · Short countryside visit'],
      summary: ['乘公交到晓望站，按现场指引前往景区检票口。进园后选择已开放的步道。', 'Get off the bus at Xiaowang and follow local signs to the ticket checkpoint. Use trails marked open after entering.'],
      compact: ['xiaowang', 'erlong'], extended: ['puli', 'xiaowang', 'erlong'],
      note: ['2026-10-08 公告的整治期限至 2026-11-30，铁索桥至塘子观水渠路能否通行须另行核实。请查看最新公告并遵循现场指引。', 'The 2026-10-08 notice ran through 2026-11-30. Confirm passage between the suspension bridge and the Tangziguan canal path. Check updated notices and follow on-site signs.'],
      sources: ['routes', 'transit', 'erlongTrail', 'notices']
    }
  };

  const foods = {
    qingshan: {
      name: ['青山渔村 · 渔家海鲜', 'Qingshan Fishing Village · Seafood'],
      text: ['景区官网介绍了青山码头的农家宴。可向店家问询蛤蜊、海水豆腐和本地炖鱼等菜品。', 'The scenic area lists farm-style dining at Qingshan Wharf. Ask restaurants about clams, local tofu or fish stew.'],
      map: '青岛崂山青山渔村码头 农家宴', source: 'food', type: 'seafood'
    },
    wanggezhuang: {
      name: ['王哥庄 · 大馒头', 'Wanggezhuang · Steamed buns'],
      text: ['王哥庄大馒头是当地公开介绍的特色面食。可在王哥庄街道找门店，问询现蒸和礼盒规格。', 'Large steamed buns are a documented Wanggezhuang specialty. Search for stores in the subdistrict and ask about fresh buns and gift sizes.'],
      map: '青岛崂山王哥庄大馒头', source: 'wanggezhuang', type: 'snack'
    },
    beizhai: {
      name: ['北宅 · 农家菜', 'Beizhai · Farm-style meals'],
      text: ['九水方向可以把北宅农家宴作为餐饮备选。北宅樱桃有季节性，是否供应以店家或果园当天情况为准。', 'Consider farm-style meals in Beizhai on the Jiushui side. Cherries are seasonal. Check availability with the restaurant or orchard.'],
      map: '青岛崂山北宅 农家宴', source: 'beizhai', type: 'farm'
    },
    tea: {
      name: ['王哥庄 · 崂山茶', 'Wanggezhuang · Laoshan tea'],
      text: ['青岛政务网将茶列为王哥庄当地特色。可在街道范围内查找茶店，并向店家确认试饮与营业安排。', 'Qingdao’s government lists tea as a local specialty in Wanggezhuang. Look for tea shops in the subdistrict and check opening hours and tastings with them.'],
      map: '青岛崂山王哥庄 崂山茶', source: 'wanggezhuang', type: 'snack'
    }
  };

  const mapUrl = keyword => 'https://uri.amap.com/search?' + new URLSearchParams({
    keyword, city: '青岛市', view: 'list', callnative: '0', src: 'laoshan-guide'
  }).toString();
  const findPoints = (term, type = 'all') => {
    const q = term.normalize('NFKC').trim().toLowerCase().replace(/\s+/g, '');
    return Object.entries(points).filter(([, point]) => (type === 'all' || point.type === type) &&
      [...point.name, point.map].some(value => value.toLowerCase().replace(/\s+/g, '').includes(q)));
  };
  const routeRule = {
    taiqing: /太清|\btai\s*qing\b/i, yangkou: /仰口|华严|華嚴|\b(?:yang\s*kou|hua\s*yan)\b/i,
    jiushui: /九水|\b(?:bei\s*)?jiu\s*shui\b/i, jufeng: /巨峰|\bju\s*feng\b/i,
    erlong: /二龙山|\berlong\s*shan\b/i
  };
  const pointRules = {
    dahedong: /大河东站|大河東站|\bda\s*he\s*dong station\b/i,
    center: /大河东.*(?:中心|客服)|大河東.*中心|\bda\s*he\s*dong visitor cent/i,
    jufeng: /天地淳和|tiandi chunhe/i, lifeng: /灵旗峰|靈旗峰|lingqi peak/i,
    taiqing: /太清宫|太清宮|taiqing palace/i, bashui: /八水河广场|bashuihe square/i, longtan: /龙潭瀑|longtan waterfall/i,
    shangqing: /上清宫|shangqing palace/i, juhua: /俱化潭|juhua pool/i, puli: /浦里站|\bpuli station\b/i,
    yangkou: /仰口公交站|yangkou bus stop/i, taiping: /太平宫|太平宮|taiping palace/i,
    yangkouPark: /仰口.*停车场|yangkou car park/i, huayan: /华严寺|華嚴寺|huayan temple/i,
    beijiushui: /北九水站|beijiushui station/i, jiushui: /九水换乘中心|jiushui transfer center/i,
    guanlao: /观崂停车场|guanlao car park/i, waterfall: /潮音瀑|chaoyin waterfall/i,
    xiaowang: /晓望站|晓望公交站|xiaowang bus stop/i,
    erlong: /二龙山.*检票|erlongshan ticket checkpoint/i
  };
  const foodRules = {
    tea: /崂山茶|嶗山茶|试饮|\b(?:laoshan tea|tea shops?)\b/i,
    wanggezhuang: /大馒头|大饅頭|王哥庄|\b(?:steamed buns?|wanggezhuang)\b/i,
    qingshan: /青山(?:渔村|碼頭|码头)|渔家宴|海鲜|蛤蜊|\b(?:qingshan|fishing village|seafood|clams?)\b/i,
    beizhai: /北宅|樱桃|\b(?:beizhai|cherr(?:y|ies))\b/i
  };
  const foodByArea = { taiqing: 'qingshan', yangkou: 'wanggezhuang', jiushui: 'beizhai' };
  const foodSearchAnchors = { jufeng: 'center', erlong: 'xiaowang' };
  const diningWords = /美食|吃(?:什么|啥|点啥|点什么|点东西|个饭|饭|的)|好吃|能吃的|有吃的|饭吃|用餐|午饭|晚饭|午餐|晚餐|早餐|特色菜|餐饮|餐飲|餐馆|餐厅|饭店|小吃|农家菜|農家|农家宴|大馒头|崂山茶|海鲜|人均|忌口|过敏|\b(?:food|eat(?:ing)?|specialties|local dishes|farm.style meals|steamed buns?|laoshan tea|restaurants?|food stalls?|cafes?|meals?|dining|lunch|dinner|breakfast|grab a bite|snacks?|seafood|allerg(?:y|ies|en|ens))\b/i;
  const diningDetails = /营业|开门|关门|卖完|多少钱|价格|人均|预算|最低消费|排队|订座|预约|菜单|忌口|过敏|保证|清真|离我|最近|哪家|哪一家|一家.*(?:餐厅|饭店|餐馆)|附近.*(?:餐厅|饭店|餐馆)|身边|评价|评分|步行.*(?:多久|多远)|\b(?:open(?:ing)?|closed?|hours|how much|price|budget|menu|reserv\w*|book\w*|nearest|closest|near me|best.rated|reviews?|allerg\w*|(?:gluten|peanut|nut)-free|halal|guaranteed|how (?:long|far)|walkable|which (?:restaurant|cafe|food stall))\b/i;

  function areasIn(q) {
    return Object.keys(routeRule).filter(id => routeRule[id].test(q));
  }

  function diningRequest(q, area, topic) {
    const places = areasIn(q);
    const asksNearby = /^(?:那?(?:附近|周边|那里|那边|山上)呢|(?:what about |and )?(?:nearby|up there|around there))$/i.test(q);
    const asksAnotherArea = places.length === 1 && /^(?:那\s*(?:太清|仰口|华严|九水|巨峰|二龙山)(?:附近)?呢|what about (?:tai\s*qing|yang\s*kou|hua\s*yan|jiu\s*shui|ju\s*feng|erlong\s*shan))$/i.test(q);
    const menuFollowUp = topic === 'food' && (asksNearby || asksAnotherArea);
    const dish = Object.keys(foodRules).find(key => foodRules[key].test(q));
    const referringBack = /^(?:那边|那里|那儿|附近)|\b(?:there|nearby)\b/i.test(q);
    const dining = diningWords.test(q) || menuFollowUp || (topic === 'food' && referringBack && diningDetails.test(q))
      || (dish && /哪里的|在哪里|哪里买|哪儿买|哪有|推荐|\b(?:where|try|buy|taste)\b/i.test(q));
    if (!dining) return null;
    const explicit = places.length === 1 ? places[0] : undefined;
    const followUp = !places.length && area && !/崂山(?:景区|风景区)?(?:有|吃|美食)|\blaoshan\b/i.test(q)
      && (menuFollowUp || /附近|那里|那边|山上|山下|还有|接着|\b(?:there|nearby|after the hike)\b/i.test(q));
    const selected = explicit ?? (followUp ? area : undefined);
    if (diningDetails.test(q) || /自带|带(?:饭|吃的|食物|零食)|\bbring .*\b(?:food|lunch|meal)\b/i.test(q)) return { id: null, area: selected };
    const region = selected && foodByArea[selected];
    const id = places.length > 1 ? 'food:all' : dish ? 'food:' + dish : region ? 'food:' + region
      : selected && foodSearchAnchors[selected] ? 'food-near:' + selected : 'food:all';
    return { id, area: selected, ambiguous: places.length > 1, followUp: Boolean(followUp) };
  }

  function classify(q) {
    if (/开放吗|开门|营业|几点|多久|预约|多少钱|价格|预算|附近.*(?:哪家|一家)|身边|离我|最便宜|评价|\b(?:hours|how much|how long|price|nearest|near me|best rated|open|book(?:ing)?|reserv\w*|wheelchair)\b/i.test(q)) return null;
    if (/导航|導航|定位|地图|地圖|在哪儿|在哪里|在哪|怎么走|怎么到|如何到|\b(?:map|navigate|directions|location of|where is)\b/i.test(q)) {
      const ids = Object.keys(pointRules).filter(id => pointRules[id].test(q));
      if (ids.length === 1) return 'point:' + ids[0];
    }
    if (/怎么游|怎麼玩|怎么玩|游览线路|游览路线|路线规划|行程|路线|一日游|半日游|有什么景点|有什么看点|有哪些景点|\b(?:itinerary|visit plan|sightseeing route|travel plan|day trip|what to see|highlights)\b/i.test(q)
      && !/地铁|公交|换乘|自驾|景区之间|机场|火车站|\b(?:transfer|bus|metro|airport|railway station|from my)\b/i.test(q)) {
      const ids = areasIn(q);
      if (ids.length === 1) return 'route:' + ids[0];
      if (/崂山|嶗山|\blaoshan\b/i.test(q) && !ids.length) return 'route:all';
    }
    return null;
  }

  const pointArea = {
    taiqing: 'taiqing', bashui: 'taiqing', longtan: 'taiqing', shangqing: 'taiqing',
    jufeng: 'jufeng', lifeng: 'jufeng', yangkou: 'yangkou', taiping: 'yangkou', yangkouPark: 'yangkou',
    huayan: 'yangkou', beijiushui: 'jiushui', jiushui: 'jiushui', guanlao: 'jiushui',
    juhua: 'jiushui', waterfall: 'jiushui', xiaowang: 'erlong', erlong: 'erlong'
  };
  const transferByArea = { taiqing: 'south', jufeng: 'south', yangkou: 'east', jiushui: 'north', erlong: 'erlong' };

  function paceFor(q) {
    if (/半天|半日|时间不多|少走|短线|\b(?:half[ -]day|limited time|short visit|main stops)\b/i.test(q)) return 'compact';
    if (/全天|时间充裕|进阶|多走|\b(?:full[ -]day|extended visit|more time)\b/i.test(q)) return 'extended';
    return undefined;
  }

  function recommendation(q) {
    if (!/想看|喜欢|偏好|想去|推荐|安排|路线|怎么游|适合|我想|\b(?:prefer|looking for|want|suggest|visit|itinerary|route)\b/i.test(q)) return null;
    if (/轮椅|腿脚|无障碍|受伤|\b(?:wheelchair|mobility|accessible|disabled)\b/i.test(q)) return null;
    const preferences = [
      ['jiushui', /瀑布|山溪|溪谷|\b(?:waterfalls?|streams?|valley)\b/i],
      ['yangkou', /看海|海景|山海|\b(?:sea views?|sea coast|coast\w*|ocean view)\b/i],
      ['taiqing', /古建|道教|人文|文化|\b(?:heritage|taoist|historic buildings?)\b/i],
      ['jufeng', /登山|爬山|登高|\b(?:climb\w*|mountain hike|summit)\b/i]
    ].filter(([, pattern]) => pattern.test(q));
    if (preferences.length !== 1) return null;
    const matches = Object.keys(routeRule).filter(id => routeRule[id].test(q));
    if (matches.length) return null;
    return 'route:' + preferences[0][0];
  }

  function followUp(q, area) {
    if (!area || !Object.hasOwn(routes, area)) return null;
    if (!/^(?:那|那么|这个|那里|那边|它|接着|然后|这个地方|then\b|there\b|what about\b|and\b)|(?:there|that area|that place)\b/i.test(q)) return null;
    if (Object.values(routeRule).some(pattern => pattern.test(q))) return null;
    if (/怎么去|怎么到|如何到|坐什么车|在哪换乘|\b(?:how .*\bget|transfer|take .*bus|directions)\b/i.test(q)) return transferByArea[area];
    if (/怎么玩|怎么游|路线|什么景点|\b(?:itinerary|route|what to see)\b/i.test(q)) return 'route:' + area;
    return null;
  }

  function needsChoice(q) {
    if (!/路线|行程|怎么游|怎么玩|\b(?:route|itinerary|day trip)\b/i.test(q)) return false;
    return Object.values(routeRule).filter(pattern => pattern.test(q)).length > 1;
  }

  function areaFrom(id) {
    const [kind, key] = id.split(':');
    if (kind === 'route' && Object.hasOwn(routes, key)) return key;
    if (kind === 'point') return pointArea[key];
    return undefined;
  }

  return { sources, points, routes, foods, foodSearchAnchors, mapUrl, findPoints, classify, diningRequest, areasIn,
    recommendation, followUp, areaFrom, paceFor, needsChoice };
})();

if (typeof module !== 'undefined') module.exports = tripData;
