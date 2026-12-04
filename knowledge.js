'use strict';

const travelCatalog = typeof module !== 'undefined' ? require('./trip-data.js') : tripData;
const decisionEngine = typeof module !== 'undefined' ? require('./trip-decisions.js') : tripDecisions;
const fieldQuestions = typeof module !== 'undefined' ? require('./field-guide.js') : fieldGuide;
const visitCalendar = typeof module !== 'undefined' ? require('./seasonal-hero.js')
  : typeof seasonalHero !== 'undefined' ? seasonalHero : null;

const facts = typeof module !== 'undefined' ? require('./visitor-facts.js') : visitorFacts;
const AUDITED = '2026-12-03';
const REVIEWED = '2026-12-01';
const SEASON_REVIEWED = '2026-12-02';
const CHANNELS = {
  notices: 'https://www.qdlaoshan.cn/News-index-s1-1.html',
  home: 'https://www.qdlaoshan.cn/',
  bookingGuide: 'https://qdlaoshan.cn/News-info-nid-6565.html',
  tickets: 'https://dp.qdlaoshan.cn/fore/index?code=413809',
  weather: 'https://www.weather.com.cn/weather/101120202.shtml',
  phone: '0532-96616',
  tel: 'tel:053296616',
  telEn: 'tel:+8653296616'
};

const sources = {
  standingFares: ['景区长期优惠政策', 'Standing scenic area concessions', null, 'https://www.qdlaoshan.cn/Zixun-qinfo-qid-3.html'],
  entryGuide: ['入园证件与核验方式（春节指引）', 'Entry documents in the Spring Festival visitor guide', '2026-02-16', 'https://qdlaoshan.cn/News-info-nid-6226.html'],
  overseasBooking: ['境外游客预约入园说明', 'Official overseas booking and entry guide', '2024-06-22', 'https://www.qdlaoshan.cn/News-info-nid-5432.html'],
  hours: ['常规开放时间公告', 'Regular opening hours notice', '2025-10-11', 'https://qdlaoshan.cn/News-info-nid-6069.html'],
  guideStaff: ['景区导服中心', 'Scenic guide service directory', null, 'https://qdlaoshan.cn/Index-daofu.html'],
  multilingual: ['景区多语种讲解', 'Scenic area multilingual commentary', '2026-10-08', 'https://qdlaoshan.cn/News-info-nid-6578.html'],
  railApproach: ['景区铁路换乘指南', 'Rail and metro approach guide', '2025-03-12', 'https://qdlaoshan.cn/News-info-nid-5753.html'],
  metroAirport: ['青岛政务网 · 地铁 8 号线', 'Qingdao government · Metro Line 8', '2026-09-22', 'https://www.qingdao.gov.cn/zwgk/zdgk/zdlyzt/zdly/gzgqxx/qyyy/202610/t20261013_10752263.shtml'],
  airportMove: ['青岛政务网 · 流亭机场转场', 'Qingdao government · airport relocation', '2021-07-12', 'https://www.qingdao.gov.cn/zwgk/xxgk/jtys/ywfl/ysgl/202107/t20210712_3171203.shtml'],
  cableFares: ['景区索道票务', 'Official cableway tariffs', null, 'https://qdlaoshan.cn/Wap-Index-jinginfo-jid-257.html'],
  concessions: ['景区学生及儿童优惠说明', 'Official student and child concessions', '2026-09-04', 'https://qdlaoshan.cn/News-info-nid-6531.html'],
  parkingNotice: ['景区停车服务提示', 'Scenic area parking notice', '2026-02-16', 'https://qdlaoshan.cn/News-info-nid-6226.html'],
  season: ['2026 年旅游接待通告', '2026 visitor operations notice', '2026-04-05', 'https://qdlaoshan.cn/News-info-nid-6295.html'],
  transit: ['景区绿色出行指南', 'Scenic area public transport guide', '2026-10-12', 'https://qdlaoshan.cn/News-info-nid-6586.html'],
  areaMap: ['景区导览图', 'Official scenic area maps', null, 'https://www.qdlaoshan.cn/Index-daolan.html'],
  areaSights: ['各游览区代表景点', 'Official guide to scenic area highlights', '2025-05-27', 'https://qdlaoshan.cn/News-info-nid-5859.html'],
  hualouSights: ['华楼游步道与代表景点', 'Hualou walking trail and sights', '2025-12-30', 'https://qdlaoshan.cn/News-info-nid-6159.html'],
  liuqingSights: ['流清河沙滩与沿海线路', 'Liuqinghe Beach and coastal itinerary', '2026-09-06', 'https://qdlaoshan.cn/News-info-nid-6533.html'],
  liuqingRoute: ['流清—太清游览区攻略', 'Liuqing–Taiqing visitor guide', null, 'https://qdlaoshan.cn/Jing-info-jid-725.html'],
  taiqingTrails: ['太清部分游步道封闭公告', 'Official Taiqing trail closure notice', '2026-08-31', 'https://qdlaoshan.cn/News-info-nid-6527.html'],
  erlongTrails: ['二龙山部分游步道封闭公告', 'Official Erlongshan trail closure notice', '2026-10-08', 'https://qdlaoshan.cn/News-info-nid-6581.html'],
  lionSunrise: ['崂山官网 · 狮峰日出', 'Laoshan official guide to sunrise at Lion Peak', '2025-07-19', 'https://qdlaoshan.cn/News-info-nid-5923.html'],
  eastCoast: ['崂山官网 · 雕龙嘴村海上日出', 'Laoshan official guide to coastal sunrise at Diaolongzui', '2026-01-16', 'https://qdlaoshan.cn/News-info-nid-6176.html'],
  yangkouViews: ['崂山官网 · 仰口与海滩', 'Laoshan official Yangkou and beach guide', null, 'https://qdlaoshan.cn/Jing-info-jid-238.html'],
  coastalViews: ['崂山官网 · 流清河沙滩与仰口天苑', 'Laoshan official guide to Liuqinghe Beach and Tianyuan', '2026-09-06', 'https://qdlaoshan.cn/News-info-nid-6533.html'],
  evening: ['崂山官网 · 巨峰和太清晚霞', 'Laoshan official guide to evening skies at Jufeng and Taiqing', '2026-08-29', 'https://www.qdlaoshan.cn/News-info-nid-6524.html'],
  cloudViews: ['崂山概况 · 巨峰滨海云海', 'Laoshan overview and the Jufeng sea of clouds', null, 'https://www.qdlaoshan.cn/Index-laoshan.html'],
  jufengMorning: ['崂山官网 · 巨峰云海与观景路线', 'Laoshan official Jufeng viewpoints and cloud guide', '2025-09-08', 'https://qdlaoshan.cn/News-info-nid-6001.html'],
  moonViews: ['崂山官网 · 太清水月', 'Laoshan official Taiqing moonlit-water guide', '2026-09-24', 'https://qdlaoshan.cn/News-info-nid-6548.html'],
  autumnViews: ['崂山官网 · 赏秋地图', 'Laoshan official autumn foliage guide', '2025-10-18', 'https://qdlaoshan.cn/News-info-nid-6074.html'],
  springFlowers: ['崂山官网 · 春日赏花', 'Laoshan official spring flower guide', '2026-03-16', 'https://qdlaoshan.cn/News-info-nid-6268.html'],
  summerValleys: ['崂山官网 · 夏日纳凉', 'Laoshan official summer valley guide', '2026-07-31', 'https://qdlaoshan.cn/News-info-nid-6491.html'],
  autumnColors: ['崂山官网 · 秋分游览看点', 'Laoshan official autumn highlights', '2026-09-27', 'https://qdlaoshan.cn/News-info-nid-6549.html'],
  winterTaiqing: ['崂山官网 · 冬游太清', 'Laoshan official winter guide to Taiqing', '2026-02-07', 'https://qdlaoshan.cn/News-info-nid-6206.html'],
  visit: ['景区出游提示及预约指南', 'Visitor and booking guide', '2026-10-04', 'https://qdlaoshan.cn/News-info-nid-6565.html'],
  lost: ['游客中心失物招领服务', 'Visitor centre lost-property service', '2026-10-07', 'https://qdlaoshan.cn/News-info-nid-6577.html'],
  water: ['景区游客中心饮水服务', 'Visitor centre drinking water facilities', '2026-08-13', 'https://qdlaoshan.cn/News-info-nid-6508.html'],
  storage: ['官网常见问题 · 行李寄存', 'Official FAQ: luggage storage', null, 'https://qdlaoshan.cn/Zixun-qinfo-qid-1.html'],
  freepark: ['官网常见问题 · 停车', 'Official FAQ: parking', null, 'https://qdlaoshan.cn/Zixun-qinfo-qid-2.html'],
  parking: ['景区官方停车指南', 'Official parking guide', '2026-10-05', 'https://qdlaoshan.cn/News-info-nid-6575.html'],
  fares: ['崂山风景名胜区门票价格', 'Official scenic area price table', '2026-06-04', 'https://qdlaoshan.cn/News-info-nid-6407.html'],
  closure: ['恢复开放通告（含实时信息渠道）', 'Reopening notice with official update channels', '2026-07-14', 'https://www.qdlaoshan.cn/News-info-nid-6466.html'],
  safety: ['崂山风景区游客游览须知', 'Laoshan visitor safety rules', '2024-09-17', 'https://qdlaoshan.cn/News-info-nid-5571.html'],
  emergency: ['青岛市政府 · 110、119、120 应急协同', 'Qingdao emergency dispatch coordination', '2024-09-29', 'https://www.qingdao.gov.cn/zwgk/xxgk/yjj/gkml/gzxx/202409/t20240929_8335881.shtml'],
  complaints: ['青岛市场监管局 · 旅游消费维权', 'Qingdao market regulator: tourist consumer complaints', '2020-09-21', 'https://amr.qingdao.gov.cn/zwgk/gggs/xfgs/202202/t20220221_4403257.shtml'],
  laoshanTea: ['青岛政务网 · 崂山茶及王哥庄大馒头', 'Qingdao government · Laoshan tea and Wanggezhuang buns', '2026-05-15', 'https://www.qingdao.gov.cn/ywdt/bmdt/202605/t20260515_10595490.shtml'],
  beizhaiCherries: ['青岛政务网 · 北宅樱桃季与农家宴', 'Qingdao government · Beizhai cherry season and farm dining', '2026-05-14', 'https://www.qingdao.gov.cn/zwgk/xxgk/whly/gkml/gzxx/202605/t20260514_10594474.shtml'],
  taiqingCable: ['太清索道停运公告', 'Taiqing cableway suspension notice', '2026-04-18', 'https://qdlaoshan.cn/News-info-nid-6319.html'],
  ticketTerms: ['景区购票页 · 购票及交通须知', 'Official ticket page and visitor instructions', null, CHANNELS.tickets],
  rebooking: ['景区预约平台 · 游客须知', 'Official reservation platform instructions', null, 'https://dp.qdlaoshan.cn/api/booking/index']
};

const regular = '常规时段，节假日及临时调整以景区最新公告为准。';
const regularEn = 'These are regular hours. Check official notices for holiday schedules and temporary changes.';
const hours = [regular, regularEn];
const winterHoursNote = [
  '2026 年接待通告的冬季一栏只列到 12 月 31 日。次年 1–2 月和节假日出行前，请核对最新公告。',
  'The 2026 visitor notice lists winter hours through December 31 only. Check the latest notices for January and February of the following year and for holidays.'
];
const scheduleLead = [
  '官网常规开放时段见下表。2026 年接待通告也列出了 4–12 月对应时段。',
  'The official regular hours are listed below. The 2026 visitor notice also lists the corresponding hours for April through December.'
];
const scheduleRows = [
  ['3 月 1 日–6 月 30 日', 'Mar 1–Jun 30', '07:00–17:30'],
  ['7 月 1 日–8 月 31 日', 'Jul 1–Aug 31', '06:00–19:00'],
  ['9 月 1 日–11 月 30 日', 'Sep 1–Nov 30', '07:00–17:30'],
  ['12 月 1 日–次年 2 月 28 日', 'Dec 1–Feb 28', '07:30–17:00']
];

const zh = 0;
const en = 1;
const entries = {};
function entry(id, title, answer, evidence, extra = {}) {
  entries[id] = { id, title, answer, evidence, reviewed: REVIEWED, ...extra };
}

entry('hours', ['常规开放时间', 'Regular opening hours'], scheduleLead, ['season', 'hours'], { rows: scheduleRows, note: winterHoursNote, channels: true, reviewed: SEASON_REVIEWED });
entry('spring', ['3–6 月常规开放时间', 'Regular hours from March to June'],
  ['3 月 1 日至 6 月 30 日通常为 07:00–17:30。', 'Regular opening hours from March 1 through June 30 are 07:00–17:30.'], ['hours', 'season'], { note: hours });
entry('summer', ['7–8 月常规开放时间', 'Regular hours in July and August'],
  ['7 月 1 日至 8 月 31 日通常为 06:00–19:00。', 'Regular opening hours from July 1 through August 31 are 06:00–19:00.'], ['season', 'hours'], { note: hours });
entry('autumn', ['9–11 月常规开放时间', 'Regular hours from September to November'],
  ['9 月 1 日至 11 月 30 日通常为 07:00–17:30。', 'Regular opening hours from September 1 through November 30 are 07:00–17:30.'], ['season', 'hours'], { note: hours });
entry('winter', ['12–2 月常规开放时间', 'Regular hours from December to February'],
  ['常规公告列出的时段为 12 月 1 日至次年 2 月 28 日，07:30–17:00。', 'The regular-hours notice lists 07:30–17:00 from December 1 through February 28 of the following year.'], ['hours', 'season'], { note: winterHoursNote, channels: true, reviewed: SEASON_REVIEWED });
entry('cutoff', ['游客中心常规停售时间', 'Regular ticket counter cutoff'],
  ['景区常规开放公告说明，各游客服务中心通常比景区闭园提前约两小时停止售票。', 'The regular hours notice says visitor center ticket counters generally stop selling tickets about two hours before the scenic area closes.'], ['hours'], { note: hours });

entry('south', ['巨峰、太清 · 大河东换乘', 'Jufeng and Taiqing via Dahedong'],
  ['乘地铁 4 号线到大河东站，从 A 口出站，前往大河东游客服务中心，可换乘景区观光车去巨峰或太清。', 'Take Metro Line 4 to Dahedong, use Exit A, and transfer to a scenic shuttle for Jufeng or Taiqing at Dahedong Visitor Center.'], ['transit']);
entry('north', ['九水、华楼 · 北九水换乘', 'Jiushui and Hualou via Beijiushui'],
  ['乘地铁 11 号线（蓝谷快线）到北九水站，从 B 口前往九水换乘中心，换乘景区观光车去九水。官网也列出从九水换乘观光车前往华楼的方式。', 'Take Metro Line 11 (蓝谷快线) to Beijiushui and use Exit B for the Jiushui Transfer Center and scenic shuttle. The official guide also describes a shuttle transfer from Jiushui to Hualou.'], ['transit']);
entry('east', ['仰口、华严 · 浦里换乘', 'Yangkou and Huayan via Puli'],
  ['乘地铁 11 号线（蓝谷快线）到浦里站，从 A 口出站，换乘 620 路或 926 路公交，在仰口站下车。前往华严可在仰口换乘景区观光车。', 'Take Metro Line 11 (蓝谷快线) to Puli, use Exit A, and take bus 620 or 926 to Yangkou. Transfer to the scenic shuttle at Yangkou for Huayan.'], ['transit']);
entry('erlong', ['二龙山 · 晓望下车', 'Erlongshan via Xiaowang'],
  ['乘地铁 11 号线（蓝谷快线）到浦里站 A 口，换乘 620 路或 926 路公交，在晓望站下车。', 'Take Metro Line 11 (蓝谷快线) to Puli, use Exit A, and take bus 620 or 926 to Xiaowang.'], ['transit']);
entry('transport', ['景区公共交通换乘', 'Public transport connections'],
  ['南线巨峰、太清：地铁 4 号线大河东站 A 口转观光车。北线九水：地铁 11 号线（蓝谷快线）北九水站 B 口转观光车。东线仰口：同线浦里站 A 口换乘 620 或 926 路公交。官方指南也列出华严、华楼和二龙山的换乘。',
   'South (Jufeng and Taiqing): Metro Line 4 to Dahedong Exit A, then a shuttle. North (Jiushui): Metro Line 11 (蓝谷快线) to Beijiushui Exit B, then a shuttle. East (Yangkou): Line 11 to Puli Exit A, then bus 620 or 926. The official guide also covers Huayan, Hualou and Erlongshan.'], ['transit']);

entry('storage', ['免费行李寄存', 'Free luggage storage'],
  ['官网列出的免费寄存点有崂山游客服务中心、仰口游客服务中心、九水游客服务中心及九水游览区内的三水检票处。', 'The official FAQ lists free luggage storage at Laoshan, Yangkou and Jiushui visitor centers, and at the Sanshui ticket checkpoint in Jiushui.'], ['storage']);
entry('water', ['哪里可以接饮用水？', 'Where can I refill my water bottle?'],
  ['可以在游客中心接水。景区官网介绍，各游客中心设有直饮水点，提供常温水和热水。', 'You can refill your bottle at the visitor centres. The scenic area lists drinking water points with room-temperature and hot water.'],
  ['water'], { reviewed: '2026-12-02' });
entry('map', ['景区官方导览图', 'Official scenic area map'], [
  '打开景区官方导览图，可按游览区查看路线和点位。路段是否通行，请结合最新公告和现场标志核实。',
  'Open the official scenic area map for routes and locations by area. Check current notices and on-site signs for trail access.'
], ['areaMap'], { reviewed: '2026-12-05' });
entry('lost', ['向游客中心查询失物招领', 'Ask at a visitor centre about lost property'], [
  '景区各大游客服务中心提供失物招领服务。请向工作人员说明遗失物品和经过地点，或拨 0532-96616 联系景区协助。',
  'Visitor centres provide lost-property services. Describe the item and where you travelled to the staff, or call +86 532 96616 for assistance.'
], ['lost'], { reviewed: '2026-12-05', channels: true });
entry('services', ['游客中心咨询服务', 'Visitor center information services'],
  ['景区游客服务中心提供免费宣传资料和志愿者咨询，也有票务协助。官网列出四个免费行李寄存点，游客中心有常温及热水直饮水服务，并可查询失物招领。具体寄存点或停车场，可继续提问查看。',
   'Visitor centres offer free brochures, informational materials, help from volunteers and ticket assistance. The official FAQ lists four free luggage storage points. Visitor centres provide drinking water at room temperature and hot water, and lost-property assistance. Ask about storage or parking for the listed locations.'], ['season', 'storage', 'water', 'lost'], { reviewed: '2026-12-05' });
entry('parking', ['游客中心停车场', 'Visitor center parking'],
  ['官网停车指南列出了大河东（巨峰、太清方向）、仰口（仰口、华严方向）、九水及华楼临时客服中心停车场。具体点位请打开原文查看。', 'The official guide lists car parks at Dahedong (Jufeng and Taiqing), Yangkou (Yangkou and Huayan), Jiushui, and the temporary Hualou Visitor Center. See the official guide for locations.'], ['parking']);
entry('freepark', ['官网列出的免费停车点', 'Officially listed free parking'],
  ['景区官网常见问题列出的免费停车点为大河东、仰口和九水游客服务中心。其他停车点或过夜收费请看现场公示，或拨 0532-96616 核实。', 'The scenic area FAQ lists free parking at Dahedong, Yangkou, and Jiushui visitor centers. For other sites or overnight charges, check the posted tariff or call +86 532 96616.'], ['freepark','parkingNotice'], { channels: true, reviewed: AUDITED });
entry('charging', ['停车场充电设施', 'EV charging at car parks'],
  ['停车指南列出大河东南停车场 150 个可充电车位、仰口一号车场 23 个充电车位、九水地面停车场 49 个充电桩，以及华楼临时客服中心 14 个充电车位。', 'The official guide lists 150 charging spaces in Dahedong South, 23 at Yangkou Lot 1, 49 charging stations at the surface lot in Jiushui, and 14 charging spaces at the temporary Hualou center.'], ['parking']);
entry('accessible', ['华楼无障碍车位', 'Accessible parking at Hualou'],
  ['官网停车指南显示，华楼临时客服中心停车场设有 2 个无障碍车位。', 'The official parking guide lists two accessible spaces at the temporary Hualou Visitor Center.'], ['parking']);
entry('hotline', ['景区旅游服务热线', 'Scenic area visitor hotline'],
  ['旅游咨询可拨打崂山风景区服务热线 0532-96616。景区公告会发布开闭园及其他运营通知。', 'Call Laoshan Scenic Area at +86 532 96616 for visitor assistance. The official notices page publishes park closures and other operational updates.'], ['closure'], { channels: true });
entry('notice', ['景区官方公告渠道', 'Official scenic area notices'],
  ['请查看景区官网公告，也可关注「崂山风景区官方微博」或「青岛崂山风景名胜区」微信公众号。电话咨询请拨打 0532-96616。', 'Check the official notices or look up 崂山风景区官方微博 on Weibo and 青岛崂山风景名胜区 on WeChat. The visitor hotline is +86 532 96616.'], ['hours', 'closure'], { channels: true });

entry('booking', ['实名预约购票', 'Real-name ticket reservations'],
  ['景区实行实名制网上预约购票，预约通道提前 7 天开放。可在「崂山风景区」或「青岛崂山风景名胜区」官方微信公众号预约。', 'Laoshan uses real-name online ticket reservations. Booking opens seven days in advance. Use the official WeChat accounts 崂山风景区 or 青岛崂山风景名胜区 to reserve.'], ['visit'], { action: 'tickets' });
const policyCheck = { reviewed: '2026-12-04' };
entry('seniorFare', ['长者门票和交通优惠', 'Senior admission and transport fares'], [
  '年满 60 周岁，持有效证件，景区门票免费。观光车和索道各按半价，仍需按规定预约。',
  'From age 60 inclusive, visitors with valid ID get free scenic admission. The sightseeing shuttle and cableway are half price. Follow the usual reservation procedure.'
], ['standingFares','visit'], policyCheck);
entry('studentFare', ['在校学生门票优惠', 'Student admission discount'], [
  '全日制大学及以下在校学生，持有效证件可买半价景区门票。观光车按原价。请核对自己的学籍、证件和所购票种。',
  'Full-time students at university level or below with valid proof of eligibility pay half price for scenic admission. The sightseeing shuttle is charged at the regular fare. Check the requirements for your student status and ticket.'
], ['standingFares','concessions'], policyCheck);
entry('childHeight', ['儿童身高与免票条件', 'Child height and free admission'], [
  '身高不超过 1.4 米（含 140 厘米）的孩子，持有效证件免景区门票和观光车票。超过这条身高线，还可按年龄判断：6 周岁及以下也符合上述优惠。',
  'Children up to and including 1.4 m (140 cm) tall get free scenic admission and shuttle travel with valid ID. Above the height limit, children aged six or younger still qualify by age.'
], ['concessions','standingFares'], policyCheck);
entry('jufengIncludes', ['巨峰单区票包含什么', 'What the Jufeng single-area ticket covers'], [
  '先看票种：巨峰单区门票只含游览区入园；巨峰联票包含入园和观光车，索道另购。官方表列单区联票 4–12 月 120 元、1–3 月 90 元，当日有效。',
  'Check your product: Jufeng admission alone covers entry to the scenic area. The Jufeng combined ticket includes admission and the sightseeing shuttle. The cableway costs extra. The single-area combined fare is CNY 120 in April–December or CNY 90 in January–March and is valid for the day.'
], ['fares'], policyCheck);
entry('winterCutoff', ['冬季窗口通常约 15:00 停售', 'Winter ticket counters usually stop sales around 15:00'], [
  '按常规冬季 17:00 闭园、游客中心提前约两小时停售推算，窗口一般约 15:00 停售。这里说的是售票窗口。当天能否购票或入园，请查公告。',
  'With the regular winter closing time of 17:00 and counter sales ending about two hours earlier, the usual ticket cutoff is around 15:00. This is the sales cutoff. Check the notice for admission and ticket availability on your date.'
], ['hours','season'], { ...policyCheck, channels: true, note: winterHoursNote });
entry('vehicleBooking', ['车辆预约的历史规则与核实入口', 'Vehicle reservations and current confirmation'], [
  '2026-10-04 公告在 10 月 3–6 日的车辆管控说明中列出：车辆名额提前 5 天开放，每日 8:00 开始预约。该管控时段已过，当前车辆预约时限和通行条件请查官方入口或拨 0532-96616 核实。景区门票提前 7 天开放预约。',
  'The 2026-10-04 notice listed vehicle reservations five days ahead at 08:00 in its October 3–6 traffic-control instructions. That period has ended. Confirm current vehicle reservations and road access through official channels or +86 532 96616. Visitor admission tickets open seven days ahead.'
], ['visit'], { ...policyCheck, channels: true });
entry('entryDocuments', ['进山带什么证件', 'Identification for entry'], [
  '景区实名预约。建议带上预约时用的有效证件。景区 2026 年春节入园指引列有二代身份证原件或电子二维码两种核验方式。境外游客可带护照到窗口购票；按携程海外版预约的游客，官网说明可用订单二维码入园。具体以本人票种和订单核验要求为准。',
  'Booking is real-name. Bring the valid document used for your reservation. The scenic area’s 2026 Spring Festival guide listed an original Chinese resident ID or an electronic QR code for entry. Overseas visitors can bring their passport to buy tickets at the counter. For Trip.com bookings, the official guide says you can enter with the order QR code. Check the instructions on your own ticket.'
], ['visit','entryGuide','overseasBooking'], { ...policyCheck, channels: true });

entry('refund', ['因行程变化办理退票', 'Refunds when plans change'],
  ['因天气或其他原因改变行程时，官网提示在原预约入园时段结束前通过原购票渠道办理退票；改时间出游需重新预约购票。', 'If your plans change because of weather or for another reason, the official notice says to request a refund through the original booking channel before your reserved entry slot ends. Book again for a different visit time.'], ['season']);
const fareIntro = ['官方价目表按游览范围计价。每组依次是门票 / 观光车 / 联票（元）；前一组为 4–12 月，后一组为 1–3 月。— 表示原表未列。索道另购。', 'In the official table, read each group as admission / sightseeing shuttle / combined ticket (CNY). The first group covers April–December, the second January–March. A dash means no fare is listed. Tickets for cableways are separate.'];
const fareRows = facts.tariff.map(([zh, en, peak, low]) => [zh, en, peak + '  ·  ' + low]);
const concessions = ['持有效证件，6 周岁及以下或身高 1.4 米及以下儿童免门票及观光车票；索道免票看身高（1.4 米及以下）。超过 6 至 18 周岁及全日制大学及以下在校学生门票半价，其他收费项目另计。', 'With valid ID, children aged 6 or younger or up to 1.4 m tall get free admission and shuttle travel. Free cableway travel is based on height (up to 1.4 m). Ages over 6 through 18 and eligible full-time students up to university level receive half-price admission. Other charges are separate.'];
entry('price', ['分区、分季官方价目表', 'Official ticket price table by area and season'], fareIntro, ['fares', 'concessions'], { rows: fareRows, note: concessions, reviewed: AUDITED });
entry('cablePrice', ['索道单程票价', 'One-way cableway fares'], [
  '巨峰单程 40 元，仰口单程 35 元，均须另外购票。太清票务页列单程 45 元；2026-04-18 公告自 2026-04-24 起停运，恢复另行通知。巨峰、仰口当天能否乘坐请查公告。',
  'A separate one-way ticket costs CNY 40 for Jufeng or CNY 35 for Yangkou. The tariff lists CNY 45 for Taiqing. The 2026-04-18 notice suspended it from 2026-04-24 pending a reopening announcement. Check the day’s notices for Jufeng and Yangkou.'], ['cableFares','taiqingCable'], { channels: true, reviewed: AUDITED });
const railDirections = ['从青岛北站坐地铁 3 号线到李村换 2 号线。去太清或巨峰，在辽阳东路换 4 号线，到大河东 A 口接观光车。去九水或仰口，在苗岭路换地铁 11 号线（蓝谷快线）：九水在北九水 B 口转景区车；仰口在浦里 A 口转 620 或 926 路。', 'From Qingdao North Railway Station take Line 3 to Licun, then Line 2. For Taiqing or Jufeng, change at Liaoyang East Road to Line 4 for Dahedong Exit A and the shuttle. For Jiushui or Yangkou, change at Miaoling Road to Line 11 (蓝谷快线). Use Beijiushui Exit B for the Jiushui shuttle or Puli Exit A for bus 620 or 926 to Yangkou.'];
entry('railOrigin', ['从青岛北站出发', 'From Qingdao North Railway Station'], railDirections, ['railApproach','transit'], { reviewed: AUDITED });
entry('airportOrigin', ['从青岛机场出发', 'From Qingdao airport'], [
  '流亭机场于 2021-08-12 转场关闭。航班旅客从胶东机场乘地铁 8 号线到青岛北站。' + railDirections[0],
  'Liuting Airport closed when passenger flights moved on 2021-08-12. From Jiaodong Airport take Metro Line 8 to Qingdao North Railway Station. ' + railDirections[1]], ['airportMove','metroAirport','railApproach','transit'], { reviewed: AUDITED });
entry('guideService', ['讲解员与英语讲解', 'Guides and English commentary'], [
  '景区导服中心列有讲解员，其中有太清宫中英文讲解。具体日期、语种、费用和预约名额请向景区确认。自助游也可用“云游崂山”小程序的英、日、韩讲解。',
  'The guide directory lists guides, including Chinese–English interpretation at Taiqing Palace. Confirm staffing, language, price and availability for your date. The 云游崂山 mini program also offers English, Japanese and Korean commentary.'], ['guideStaff','multilingual'], { channels: true, reviewed: AUDITED });
entry('validity', ['门票有效期', 'Ticket validity'], [
  '官方价目表按游览范围标注有效期：南线（太清、华严、仰口，含或不含巨峰）两日有效；巨峰、九水（含华楼）、二龙山为当日有效；南线及九水一票制三日有效。二次入园以票面说明为准。',
  'The official price table lists validity by scope: the south line (Taiqing, Huayan, Yangkou, with or without Jufeng) is valid for two days; Jufeng, Jiushui (including Hualou) and Erlongshan are same-day; the South-and-Jiushui all-area pass is valid for three days. Re-entry follows the notes on your ticket.'
], ['fares'], { channels: true, reviewed: AUDITED });
entry('shuttleRequired', ['观光车是否必须乘坐', 'Is the sightseeing shuttle required?'], [
  '单买门票不含观光车，联票包含门票和观光车，索道另购。旅游专用路实行封闭管理，自驾车辆需在游客中心停车后换乘景区观光车。官方价目表列观光车票价：南线含巨峰 60 元、南线不含巨峰 40 元、巨峰 40 元、九水 30 元，华楼无观光车票。当天运行与末班车请查官方公告。',
  'Admission alone excludes the shuttle; the combined ticket includes admission and the shuttle; the cableway is separate. Scenic roads are closed to private cars, so park at the visitor center and transfer to the scenic shuttle. Shuttle fares in the official table are CNY 60 (south incl. Jufeng), CNY 40 (south excl. Jufeng and Jufeng) and CNY 30 (Jiushui); Hualou has no shuttle fare. Check official notices for daily operation and the last service.'
], ['fares','ticketTerms'], { channels: true, reviewed: AUDITED });
entry('parkingSpots', ['各停车场车位数', 'Parking space counts'], [
  '官网停车指南列出：大河东 2230 个（北场地上 550、地下 580，南场 1100 含 150 个充电位）；仰口 1232 个（一号 403 含 23 个充电位、二号 372、四号 94 个大巴位、五号 363）；九水 1400 个（地上 400 含 49 个充电桩、地下 1000）；华楼临时客服中心 98 个（大巴 10、社会 88 含 2 个无障碍和 14 个充电位）。',
  'The official parking guide lists: Dahedong 2,230 (north 550 surface + 580 underground, south 1,100 incl. 150 EV); Yangkou 1,232 (Lot 1: 403 incl. 23 EV, Lot 2: 372, Lot 4: 94 coach, Lot 5: 363); Jiushui 1,400 (400 surface incl. 49 EV, 1,000 underground); Hualou temporary center 98 (10 coach, 88 standard incl. 2 accessible and 14 EV).'
], ['parking'], { channels: true, reviewed: AUDITED });
entry('taiqingToYangkou', ['太清到仰口的接驳', 'Getting from Taiqing to Yangkou'], [
  '官方春节游览指引说明，太清广场设有三个方向的乘车站点，其中③号站点可乘车前往仰口游览区。当天班次与末班车请查官方公告或拨 0532-96616。',
  'The official visitor guide lists three boarding directions at Taiqing Square; stop ③ goes to the Yangkou scenic area. Check official notices or call +86 532 96616 for daily departures and the last service.'
], ['entryGuide','transit'], { channels: true, reviewed: AUDITED });
entry('specialty', ['崂山本地特产', 'Laoshan specialties'], [
  '崂山茶、王哥庄大馒头、北宅樱桃和海鲜农家宴是官方文旅资料常列的本地特色。营业、菜单和价格请向商家核实。',
  'Laoshan tea, Wanggezhuang steamed buns, Beizhai cherries and seafood farm-style meals are the local specialties featured in official tourism material. Confirm opening, menu and prices with the vendor.'
], ['laoshanTea','beizhaiCherries'], { channels: true, reviewed: AUDITED });
entry('combineDay', ['一天连玩两个游览区', 'Visiting two areas in one day'], [
  '一天连玩两个游览区要算上换乘和排队。官方把仰口→华严、九水→华楼列为可直接接驳的组合；太清与巨峰同在大河东换乘，但各走不同观光车方向，走完整条长线后另一条容易赶不上。南线门票两日有效，时间紧建议择一或分两日，先查第二段接驳和返程末班车。',
  'Visiting two areas in one day means accounting for transfers and queues. The official guide pairs Yangkou→Huayan and Jiushui→Hualou as direct connections. Taiqing and Jufeng both transfer at Dahedong but take different shuttle directions, so a full long route plus another is easy to miss. The south ticket is valid for two days; if time is tight, pick one or split across two days and check the second transfer and the last return shuttle.'
], ['fares','entryGuide','transit'], { channels: true, reviewed: AUDITED });
entry('elderlyArea', ['带老人或孩子怎么选游览区', 'Choosing an area for elderly visitors or children'], [
  '九水以溪谷栈道为主，观光车到观崂车场后仍有一段步行，台阶湿滑时需谨慎。巨峰、仰口台阶较多，可借索道减少部分爬升。带老人或孩子请量力而行，通行与开放细节请向景区核实。',
  'Jiushui is mainly valley walkways; after the shuttle reaches Guanzang you still walk a stretch, and steps can be slippery. Jufeng and Yangkou have more steps, though cableways reduce some climbing. With elderly visitors or children, pace yourselves and confirm access details with the scenic area.'
], ['areaSights','transit'], { channels: true, reviewed: AUDITED });
entry('cityTransfer', ['从市区出发怎么换乘', 'Getting here from the city'], [
  '官网绿色出行指南给出三条公共交通主线：南线巨峰、太清乘地铁 4 号线大河东站 A 口；北线九水乘蓝谷快线北九水站 B 口；东线仰口乘蓝谷快线浦里站 A 口换乘 620/926 路。从市区各站点出发，请按地铁线路图先到达上述换乘站，具体以当天地铁运营为准。',
  'The official public transport guide gives three main routes: Jufeng/Taiqing via Metro Line 4 to Dahedong Exit A; Jiushui via Line 11 (蓝谷快线) to Beijiushui Exit B; Yangkou via Line 11 to Puli Exit A, then bus 620/926. From your city location, follow the metro map to one of these transfer stations; confirm live metro operation before travel.'
], ['transit'], { channels: true, reviewed: AUDITED });
entry('outside', ['本页只回答崂山游览问题', 'This guide covers Laoshan only'], [
  '你问的地点或主题不在崂山游览问答范围内。请查该目的地自己的官方渠道。', 'This place or topic is outside the Laoshan visitor guide. Please use the official information for your destination.'], ['areaMap']);
entry('discount', ['优惠群体购票', 'Booking discounted tickets'],
  ['景区提示，老年人、未成年人、大学生等部分优惠群体可在网上预约购票，也可携带有效证件到景区购票窗口办理。全日制大学及以下在校学生持有效证件可享门票半价，观光车等另计。具体适用条件请以官方公示或热线为准。',
   'The official guide says some eligible groups, including seniors, minors and university students, can reserve online or present valid ID at a scenic area ticket counter. Full-time students up to university level get half-price admission with valid ID, while the shuttle and other charges are separate. See the official notice or call the hotline for eligibility details.'], ['visit', 'fares'], { channels: true });
entry('pets', ['宠物入园规定', 'Pet policy'],
  ['景区通告要求游客不要携带宠物入园。', 'The official visitor notice asks visitors to leave pets outside the scenic area.'], ['season']);
entry('drones', ['无人机使用规定', 'Drone policy'],
  ['景区规定，未经允许不得在景区内使用无人机等飞行器。', 'The scenic area prohibits drones and other aircraft without authorization.'], ['season']);

entry('driving', ['自驾游客换乘点', 'Transfers for visitors arriving by car'],
  ['从南线（流清）自驾去太清或巨峰，官方购票页提示先停在大河东游客服务中心，再购票换乘观光车。从东线（仰口）去华严或太清，官方指引是在仰口停车后换乘观光车。景区旅游专用路限制旅游车辆自驾驶入。',
   'For Taiqing or Jufeng via the south (Liuqing) approach, park at Dahedong Visitor Center and transfer to a scenic shuttle after buying your ticket. For Huayan or Taiqing via the east (Yangkou) approach, the official guide directs you to park at Yangkou and transfer there. Access to dedicated scenic roads is restricted.'], ['ticketTerms', 'parking', 'visit'], { note: ['临时交通管控请查景区公告。', 'Check official notices for temporary traffic controls.'] });
entry('rebook', ['持票预约其他游览区', 'Reserve another area with an existing ticket'],
  ['景区预约平台说明，已购票游客在门票有效期内可通过「门票预约」预约其他游览区。线上票使用购票时的身份证号，纸质票使用门票票号。',
   'Visitors with a valid ticket can choose 门票预约 (Ticket reservation) on the official reservation platform to reserve another area. Use the ID number used for an online ticket or the ticket number on a paper ticket.'], ['rebooking'], { action: 'rebooking' });
entry('fire', ['防火与游览规定', 'Fire prevention rules'],
  ['景区要求遵守山林防火规定。请勿携带易燃易爆物品入园、在景区内吸烟或在野外用火。', 'Follow the scenic area’s fire prevention rules. Do not bring flammable or explosive items, smoke in the scenic area, or light fires outdoors.'], ['safety', 'season']);
entry('childSafety', ['未成年人游览提示', 'Visiting with children'],
  ['景区通告要求未成年人由家长监护游览，请勿单独活动。具体优惠预约请查询官方购票指南。', 'The scenic area asks that a parent supervise minors throughout their visit. Check the official booking guide for details on discounted reservations.'], ['season', 'visit']);

const emergencyNumbers = [
  '110 报警，119 消防与被困救援，120 医疗急救。景区服务与现场协调可拨 0532-96616。',
  '110 for police, 119 for fire or rescue, and 120 for medical emergencies. Call +86 532 96616 for scenic area assistance.'
];
for (const [id, title, guidance, phones] of [
  ['emergency', ['紧急求助电话', 'Emergency numbers'], [
    '说明游览区、最近的路牌或地标、人数和伤情，并按调度人员指引行动。',
    'Tell the dispatcher your scenic area, nearest sign or landmark, number of people and any injuries.'
  ], ['110', '119', '120']],
  ['police', ['报警电话 110', 'Police: 110'], [
    '需要报警请立即拨打 110，告知位置、发生了什么和是否有人受伤。',
    'Call 110 for police. Give your location, explain what happened and tell them whether anyone is injured.'
  ], ['110', '119', '120']],
  ['medical', ['受伤或中暑时怎么求助', 'Medical help for injury or heat illness'], [
    '伤重、意识不清或无法安全移动时立即拨打 120。请附近人员协助定位，按调度指引行动。',
    'Call 120 immediately for serious injury, confusion or loss of consciousness, or if the person cannot be moved safely. Ask someone nearby to help identify your location and follow the dispatcher’s instructions.'
  ], ['120', '110', '119']],
  ['rescue', ['迷路或受困时怎么求助', 'Rescue if lost or trapped'], [
    '先停止盲走，避开崖边和水流。被困或无法安全返回时拨 119，说明最后经过的路牌和位置。',
    'Stop walking without a clear route and stay away from cliffs and water. If trapped or unable to return safely, call 119 and give your location and last known landmark.'
  ], ['119', '110', '120']]
]) {
  entry(id, title, guidance.map((text, index) => text + ' ' + emergencyNumbers[index]),
    ['emergency', 'safety', 'closure'], { phones, channels: true, emergency: true });
}
entry('safetyRules', ['入山与游览安全规定', 'Mountain access and safety rules'], [
  '景区禁止夜间入山、进入非开放区域、宿营、野炊、野外用火、吸烟，并禁止下水或游泳。请勿携带宠物入园。未经允许禁止使用无人机等飞行器。',
  'Do not enter the mountains at night or go into closed areas. Camping, outdoor cooking, open fires, smoking, and entering or swimming in the water are prohibited within the scenic area. Leave pets outside. Drones and other aircraft require authorization.'
], ['safety', 'season']);
entry('complaint', ['旅游消费投诉', 'Tourist consumer complaints'], [
  '遇到宰客或价格争议，保留菜单、订单、付款记录和小票，记下商家名称与地点。可拨青岛 12345 政务服务热线或 12315 市场监管投诉举报热线。',
  'If you are overcharged, keep the menu, order, payment record and receipt, and note the business name and location. Call Qingdao’s 12345 public service hotline or the 12315 market-regulation hotline.'
], ['complaints'], { phones: ['12345', '12315'] });
entry('dayConnections', ['一天怎么组合游览区', 'Which areas to combine in one day'], [
  '优先选一个主区。官网列出两组有景区接驳的组合：仰口 → 华严、九水 → 华楼。太清和巨峰都从大河东换乘，但各走自己的观光车方向；游完一条完整长线后，另一条容易赶不上。跨线耗时，先查第二段接驳和返程末班车。没核实班次，或到站时已赶不上，就只游主区。',
  'Choose one main area. The official guide lists Yangkou → Huayan and Jiushui → Hualou shuttle connections. Taiqing and Jufeng share the Dahedong transfer centre but use separate shuttles. After a full visit to one, you may miss the other. Check the onward transfer and last return shuttle before adding a second area.'
], ['transit', 'hours'], { channels: true });
entry('cableways', ['索道分布与少走路的选法', 'Cableway locations and lower-effort options'], [
  '景区资料列有巨峰、仰口和太清索道。巨峰或仰口索道可减少部分上下坡，沿途仍可能有台阶。太清索道自 2026 年 4 月 24 日起停运，恢复另行通知。想少爬坡，可先考虑太清宫主要停留点或仰口海边，巨峰、仰口索道当天是否开请查公告。',
  'Official visitor material lists cableways at Jufeng, Yangkou and Taiqing. At Jufeng or Yangkou a cableway can shorten uphill walking, but steps may remain. The Taiqing cableway was suspended from April 24, 2026, with reopening to be announced separately. For less climbing consider the main stops at Taiqing Palace or the Yangkou coast. Check current service before relying on any cableway.'
], ['areaSights', 'fares', 'taiqingCable'], { channels: true });
entry('restrooms', ['哪里可以找洗手间', 'Finding a restroom'], [
  '先打开官方导览图，或到所去游览区的游客中心询问最近的洗手间。沿步道的准确点位、间距和开放情况需要现场确认。',
  'Check the official scenic area map or ask staff at your visitor centre for the nearest restroom. Confirm the exact location, distance and access along a trail on site.'
], ['areaMap'], { channels: true });
entry('yangkouFromNorth', ['青岛北站出发去仰口', 'Qingdao North Railway Station to Yangkou'], [
  '从青岛北站坐地铁 3 号线到李村，换 2 号线到苗岭路，再换 11 号线（蓝谷快线）到浦里。浦里站 A 口出，换 620 或 926 路公交到仰口站下。当天班次分别看青岛地铁和公交站牌。',
  'Take Metro Line 3 from Qingdao North Railway Station to Licun, Line 2 to Miaoling Road, then Line 11 (蓝谷快线) to Puli. Use Exit A, and take bus 620 or 926 to Yangkou. Check metro and bus departures for your travel date.'
], ['railApproach', 'transit']);

const viewpoints = {
  sunrise: {
    title: ['海上日出与朝霞', 'Sunrise over the sea'], ask: ['想看日出去哪里？', 'Where can I watch the sunrise?'],
    text: ['想登高看海上日出，可以选仰口游览区的狮子峰，那里有“狮峰宾日”的传统景致。想少爬山，可以考虑东临黄海的雕龙嘴村，先核实当天能到达的海边观景位置。',
      'For sunrise from above the coast, choose Lion Peak in Yangkou, overlooking Yangkou Bay. For less climbing, consider Diaolongzui Village on the Yellow Sea and confirm which coastal viewpoints you can reach.'],
    note: ['日出可能早于景区开门和首班接驳。进山前要确认入园、步道及首班车时间；条件不合适时选当天可达的海边点位。',
      'Sunrise can be earlier than park opening or the first shuttle. Confirm admission, trail access and the first departure. Use a coastal viewpoint you can reach if the mountain option is unavailable.'],
    evidence: ['lionSunrise', 'eastCoast', 'hours']
  },
  sunset: {
    title: ['日落与山海晚霞', 'Sunset and evening skies'], ask: ['崂山哪里看日落和晚霞？', 'Where can I watch the sunset?'],
    text: ['想看夕阳映山和晚霞，崂山官网推荐太清和巨峰。太清侧重山海同框，巨峰适合看群山轮廓。实际能否看到太阳及落下的方向，受站位、山体和云层影响。',
      'Laoshan suggests Taiqing and Jufeng for evening skies. Taiqing frames mountains and sea together, while Jufeng looks across the ridges. Your viewpoint, terrain and cloud cover affect whether you can see the sun itself.'],
    note: ['先确认闭园时间和返程末班车，再决定能否留到日落。接驳赶不上就提前下山。',
      'Check closing time and the last return shuttle before deciding whether to stay for sunset. Leave earlier if the return connection will not work.'],
    evidence: ['evening', 'hours']
  },
  coast: {
    title: ['看海与海边拍照', 'Sea views and coastal photography'], ask: ['不爬山哪里看海？', 'Where can I enjoy the sea without hiking?'],
    text: ['想少走路，先看仰口海滩或流清河沙滩，适合从岸边拍海湾。愿意登高，可以看仰口天苑，从高处俯拍仰口湾。',
      'For less walking, start with Yangkou Beach or Liuqinghe Beach for views from the shore. If you want to climb, Tianyuan in Yangkou overlooks the bay.'],
    note: ['海边留在开放区域。是否适合步行或下水请看现场提示。', 'Stay in open coastal areas and follow local signs about walking access and swimming.'],
    evidence: ['yangkouViews', 'coastalViews']
  },
  clouds: {
    title: ['巨峰滨海云海', 'Jufeng sea of clouds'], ask: ['崂山哪里看云海？', 'Where can I see a sea of clouds?'],
    text: ['巨峰以滨海云海闻名。想看高处山海风光，可先了解巨峰的灵旗峰和摘星亭一带。',
      'Jufeng is known for its coastal sea of clouds. For high mountain and sea views, look into the Lingqi Peak and Zhaixing Pavilion area.'],
    note: ['能不能看到云海取决于当天的天气和能见度。山上下雨、积雾或预警时，先核实步道开放情况。',
      'Cloud views depend on the day’s weather and visibility. Check trail access if it is raining, foggy, or a warning is in effect.'],
    evidence: ['jufengMorning', 'cloudViews'], planner: 'jufeng'
  },
  moon: {
    title: ['赏月与太清水月', 'Moon views at Taiqing Bay'], ask: ['太清水月在哪里？', 'Where can I see the moon over the sea?'],
    text: ['“太清水月”是太清游览区的传统景致。太清湾一带以月光映海出名，白天可到太清广场看山海。',
      'Taiqing’s moonlit water is a traditional Laoshan sight. Taiqing Bay is known for moonlight on the sea. Taiqing Square has coastal views by day.'],
    note: ['赏月前要核实夜间开放和返程安排。当天能否看到还取决于月出时间、月相和云量。',
      'Confirm evening access and your return connection. Visibility depends on the moonrise time, moon phase and cloud cover.'],
    evidence: ['moonViews', 'hours'], planner: 'taiqing'
  },
  autumn: {
    title: ['秋色、红叶与飞瀑', 'Autumn colors and waterfalls'], ask: ['去哪里看红叶和瀑布？', 'Where can I see fall colors and waterfalls?'],
    text: ['想拍溪谷和飞瀑，选九水，代表点位有冷翠峡、潮音瀑。秋天还可了解九水红叶；想拍古建配银杏，可以看太清宫。',
      'Try Jiushui for valleys and waterfalls, including Lengcui Gorge and Chaoyin Waterfall. Jiushui also has autumn foliage. For historic buildings with ginkgo trees, consider Taiqing Palace.'],
    note: ['叶色、水量和溪谷步道通行会变化。出发前先确认景区公告。',
      'Leaf color, water flow and trail access vary. Check scenic area notices before heading out.'],
    evidence: ['autumnViews', 'areaSights'], planner: 'jiushui'
  }
};

const seasonalVisits = {
  spring: {
    title: ['春游崂山 · 赏花和踏青', 'Spring in Laoshan · Flowers and walks'],
    text: ['想赏花，可以先选太清宫或华严。想多爬一点，再考虑巨峰的山地杜鹃。', 'For spring flowers, start with Taiqing Palace or Huayan. If you prefer a longer climb, consider the rhododendrons at Jufeng.'],
    stops: [
      ['太清宫', 'Taiqing Palace', '看古建和三官殿前的耐冬山茶。', 'See the historic buildings and camellias by Sanguan Hall.', '太清宫要不要单独买票？', 'Does Taiqing Palace need a separate ticket?'],
      ['华严', 'Huayan', '在三圣殿附近看樱花，按现场花期安排。', 'Look for cherry blossoms near Sansheng Hall when they are in bloom.', '华严有哪些看点？', 'What are the highlights of Huayan?']
    ],
    note: ['花期随气温和降雨变化，出发前可查景区近期图文。', 'Bloom times vary with temperature and rainfall. Check recent updates from the scenic area before leaving.'],
    evidence: ['springFlowers']
  },
  summer: {
    title: ['夏游崂山 · 溪谷与海边', 'Summer in Laoshan · Valleys and coastline'],
    text: ['想看溪水和瀑布选九水，想少爬山看海可选仰口海滩。两处可以各排半天，先选你更想看的。', 'Choose Jiushui for streams and falls, or Yangkou Beach for sea views with less climbing. Consider one as a half-day outing.'],
    stops: [
      ['九水', 'Jiushui', '沿溪谷看冷翠峡、潮音瀑，按当天通行情况调整。', 'See Lengcui Gorge and Chaoyin Waterfall as trail access allows.', '九水有哪些看点？', 'What are the highlights of Jiushui?'],
      ['海边观景', 'Coastal views', '仰口海滩适合从岸边拍海湾。', 'Yangkou Beach offers bay views from the shore.', '不爬山哪里看海？', 'Where can I enjoy the sea without hiking?']
    ],
    note: ['高温、强降雨或溪谷水位变化时，先核实步道和景区公告。', 'During heat, heavy rain or changing water levels, check trail access and official notices.'],
    evidence: ['summerValleys', 'yangkouViews']
  },
  autumn: {
    title: ['秋游崂山 · 红叶和银杏', 'Autumn in Laoshan · Red leaves and ginkgo'],
    text: ['想拍溪水和红叶，优先看九水。想拍古建配银杏，可以选太清宫。', 'Choose Jiushui for streams and red leaves, or Taiqing Palace for ginkgo beside historic buildings.'],
    stops: [
      ['九水红叶', 'Jiushui foliage', '可从溪谷看秋色，开放步道以现场为准。', 'See autumn colors from the valley on open trails.', '崂山哪里看红叶？', 'Where can I see fall foliage in Laoshan?'],
      ['太清宫银杏', 'Taiqing Palace ginkgo', '把银杏和古建排在同一站。', 'See ginkgo trees and traditional architecture in one stop.', '太清有哪些看点？', 'What are the highlights of Taiqing?']
    ],
    note: ['着色和落叶时间每年会变，出发前查最近的景区图文和通行公告。', 'Color and leaf fall vary by year. Check recent photos from the scenic area and access notices before your visit.'],
    evidence: ['autumnViews', 'autumnColors']
  },
  winter: {
    title: ['冬游崂山 · 太清古建和海景', 'Winter in Laoshan · Historic Taiqing and sea views'],
    text: ['第一次冬游，可以先选太清宫看古建和耐冬山茶。想少爬山看海，可以考虑仰口海滩，按当天风况和开放情况决定。', 'For a first winter visit, try Taiqing Palace for historic buildings and winter camellias. Consider Yangkou Beach for sea views with less climbing, depending on wind and access.'],
    stops: [
      ['太清古建', 'Historic Taiqing', '以太清宫为主，出发前确认景区接驳和返程。', 'Start with Taiqing Palace and confirm shuttles and your return trip.', '太清有哪些看点？', 'What are the highlights of Taiqing?'],
      ['冬季开放时间', 'Winter opening hours', '先看常规开园时间，再核实出行当日安排。', 'Check regular hours and confirm arrangements for your travel date.', '冬季景区几点开园？', 'What are the winter opening hours?']
    ],
    note: ['冬季留足返程时间。遇结冰或大风，先查天气和景区公告，按现场提示调整行程。', 'Allow time for your return journey. If conditions are icy or windy, check the forecast and park notices and follow on-site instructions.'],
    evidence: ['winterTaiqing', 'yangkouViews', 'hours']
  }
};

function travelSeason(q) {
  const matches = [
    ['spring', /春天|春季|春日|春游|\bspring\b/i],
    ['summer', /夏天|夏季|夏日|夏游|\bsummer\b/i],
    ['autumn', /秋天|秋季|秋日|秋游|\b(?:autumn|fall)\b/i],
    ['winter', /冬天|冬季|冬日|冬游|\bwinter\b/i]
  ].filter(([, term]) => term.test(q)).map(([season]) => season);
  if (visitCalendar) {
    const monthNames = ['一', '二', '三', '四', '五', '六', '七', '八', '九', '十', '十一', '十二'];
    const beforeMay = q.match(/\b(?:in|during|for) may\b|\bmay (?:trip|visit)\b/i);
    const westernMonths = /\b(jan(?:uary)?|feb(?:ruary)?|mar(?:ch)?|apr(?:il)?|jun(?:e)?|jul(?:y)?|aug(?:ust)?|sep(?:t(?:ember)?)?|oct(?:ober)?|nov(?:ember)?|dec(?:ember)?)\b/gi;
    const westernStarts = ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec'];
    for (const [, numeric, named] of q.matchAll(/(?<!\d)(1[0-2]|[1-9])\s*月|(十二|十一|[一二三四五六七八九十])月/g)) {
      matches.push(visitCalendar.seasonForMonth(numeric ? Number(numeric) : monthNames.indexOf(named) + 1));
    }
    for (const [, month] of q.matchAll(westernMonths)) matches.push(visitCalendar.seasonForMonth(westernStarts.indexOf(month.slice(0, 3)) + 1));
    if (beforeMay) matches.push('spring');
    if (/这个季节|这个时候|这个月|当季|本月|\b(?:this (?:season|month)|current season)\b/i.test(q)) matches.push(visitCalendar.seasonFor());
  }
  return matches.length && matches.every(season => season === matches[0]) ? matches[0] : null;
}

function seasonalVisitRequest(q, topic, season) {
  if (!season) return null;
  const otherIntent = /几点|开放|关门|坐车|换乘|停车|门票|票价|预约|攻略.*(?:机场|高铁)|老人|孩子|小孩|轮椅|只(?:有|剩)|半天|一天|两天|\b(?:hours?|open|closing|transfer|bus|metro|parking|tickets?|reservations?|children|seniors?|wheelchairs?|half a day|one day|two days)\b/i;
  const specificPlace = Object.values(areaDirectory).some(area => area.match.test(q));
  if (otherIntent.test(q) || specificPlace || specialRequest.test(q)) return null;
  if (!/崂山|嶗山|\blaoshan\b/i.test(q) && /青岛|青島|山东|山東|\b(?:qingdao|shandong)\b/i.test(q)) return null;
  const plans = /怎么玩|咋玩|玩(?:啥|什么)|好玩|好去处|值得去|去哪[儿里]?|适合去|游览建议|踏青|赏花|看花|樱花|杜鹃|避暑|\b(?:things to do|what (?:to|can (?:i|we)|should (?:i|we)) (?:do|see|visit)|where (?:to|can (?:i|we)|should (?:i|we)) (?:go|visit)|(?:good|worth) (?:time to )?visit(?:ing)?|(?:visit|explore) laoshan|cherry blossoms|rhododendrons|trip ideas)\b/i;
  const followUp = topic?.startsWith('season:') && /^(?:那)?(?:春|夏|秋|冬)(?:天|季)呢$|^what about (?:the )?(?:spring|summer|autumn|fall|winter)$/i.test(q);
  return plans.test(q) || followUp ? 'season:' + season : null;
}

function viewingRequest(q, topic, scope, season) {
  const sunrise = /日出|朝霞|晨曦|旭照|狮峰宾日|獅峰賓日|\b(?:sunrise|daybreak|sun come up|sun ris(?:e|ing))\b/i.test(q);
  const sunset = /日落|落日|夕阳|夕陽|晚霞|暮色|黄昏|\b(?:sunset|golden hour|twilight|dusk|sun go down)\b/i.test(q);
  const clouds = /云海|雲海|云瀑|\b(?:sea of clouds|cloud sea|cloud inversion)\b/i.test(q);
  const moon = /太清水月|赏月|賞月|看月亮|月出|月光|\b(?:moonrise|moon over|watch the moon|moon viewing|moonlit)\b/i.test(q);
  const autumn = /红叶|紅葉|秋叶|秋色|秋景|赏秋|銀杏|银杏|秋瀑|\b(?:fall foliage|autumn colo[u]?rs?|fall colo[u]?rs?|ginkgo)\b/i.test(q)
    || /瀑布|潮音瀑|\bwaterfalls?\b/i.test(q) && /哪|拍|推荐|\b(?:where|photo\w*|which)\b/i.test(q);
  const coast = /海景|看海|观海|觀海|海滩|海灘|沙滩|沙灘|海边拍|\b(?:sea views?|ocean views?|coastal views?|beach(?:es)?|enjoy the sea|see the sea)\b/i.test(q);
  const coastalQuestion = /哪|推荐|不想?爬|少走|拍|海滩|海灘|沙滩|沙灘|\b(?:where|which|beach(?:es)?|without hiking|photograph|recommend)\b/i.test(q);
  const general = /观景(?:拍照)?点|拍照点|摄影点|摄影机位|哪里(?:适合|可以)?拍照|哪里出片|\b(?:viewpoints?|photo spots?|photography spots?)\b/i.test(q);
  const selected = sunrise && sunset ? 'light' : sunrise ? 'sunrise' : sunset ? 'sunset' : moon ? 'moon'
    : clouds ? 'clouds' : autumn ? 'autumn' : coast && coastalQuestion ? 'coast' : general ? 'all' : null;
  const time = /几点|什么时间|几时|日出时间|日落时间|月出时间|何时|来得及|赶得上|赶上|首班|头班|第一班|末班|最后一班|进得去|凌晨|夜爬|开园前|闭园后|夜间开放|日出前.*(?:入园|进山)|\b(?:what time|when (?:is|does|can|will)|first (?:bus|shuttle|train)|last (?:bus|shuttle|train)|before sunrise|after sunset|how early|early entry|open at night)\b/i;
  const priorView = typeof topic === 'string' && topic.startsWith('view:');
  if ((selected || (priorView && /^(?:那|接着|when\b|what time\b)/i.test(q))) && time.test(q)) {
    return { id: selected ? 'view:' + selected : topic, live: true };
  }
  if (!selected && priorView && /^(?:那)?(?:今天|明天|后天|周末|今晚)呢$|^(?:what about )?(?:today|tomorrow|tonight)$/i.test(q)) {
    return { id: topic, live: true };
  }
  if (!selected) return null;
  if (/多少钱|票价|停车收费|带狗|宠物|轮椅|属于|在哪个(?:景区|游览区)|地图|导航|\b(?:ticket prices?|wheelchair|pets?|map|navigate|which (?:scenic )?area)\b/i.test(q)) return null;
  if (selected === 'coast' && (scope || travelCatalog.areasIn(q).length) && /怎么玩|一日游|半日游|\b(?:itinerary|day trip)\b/i.test(q)) return null;
  const preferences = selected === 'sunrise' ? decisionEngine.preferences(q) : null;
  const shortWindow = preferences?.hours !== null && preferences?.hours !== undefined && preferences.hours <= 2;
  const easySunrise = selected === 'sunrise' && (shortWindow || /不想?爬|不用爬|少爬|少走|海边|\b(?:without hiking|no hiking|by the shore)\b/i.test(q));
  const conditions = /还能看|看得[到见]吗|还(?:有|能看)|\b(?:can (?:i|we) still see|still visible|still in bloom)\b/i;
  return { id: 'view:' + selected, easySunrise, shortWindow, transit: preferences?.transit, season, live: Boolean(season && conditions.test(q)) };
}

const areaGroups = {
  south: { name: ['南线', 'South route'], access: ['地铁 4 号线大河东站 A 口，转景区观光车。', 'Take Metro Line 4 to Dahedong Exit A, then a scenic area shuttle.'] },
  east: { name: ['东线', 'East route'], access: ['地铁 11 号线（蓝谷快线）浦里站 A 口，换乘 620 或 926 路。', 'Take Metro Line 11 (蓝谷快线) to Puli Exit A, then bus 620 or 926.'] },
  north: { name: ['北线', 'North route'], access: ['地铁 11 号线（蓝谷快线）北九水站 B 口，转景区观光车。', 'Take Metro Line 11 (蓝谷快线) to Beijiushui Exit B, then a scenic area shuttle.'] }
};

const areaDirectory = {
  jufeng: { name: ['巨峰', 'Jufeng'], group: 'south',
    match: /巨峰|灵旗峰|靈旗峰|摘星亭|八卦门|\b(?:ju\s*feng|lingqi peak|eight trigrams gates)\b/i,
    highlights: ['登山远眺，可了解灵旗峰、摘星亭和八卦门。', 'Mountain views, with Lingqi Peak, Zhaixing Pavilion and the Eight Trigrams Gates.'] },
  taiqing: { name: ['太清', 'Taiqing'], group: 'south',
    match: /太清|上清宫|上清宮|明霞洞|龙潭瀑|龍潭瀑|八水河|\b(?:tai\s*qing|shangqing palace|mingxia cave|longtan waterfall|bashuihe)\b/i,
    highlights: ['道教古建和山海景观，代表看点有太清宫、龙潭瀑、上清宫和明霞洞。', 'Taoist heritage and coastal scenery, including Taiqing Palace, Longtan Waterfall, Shangqing Palace and Mingxia Cave.'],
    note: ['部分步道有整治公告，去龙潭瀑、上清宫或明霞洞前请先核实通行情况。', 'Some trails are covered by a works notice. Confirm access before heading to Longtan Waterfall, Shangqing Palace or Mingxia Cave.'], evidence: ['taiqingTrails'] },
  yangkou: { name: ['仰口', 'Yangkou'], group: 'east',
    match: /仰口|太平宫|太平宮|觅天洞|覓天洞|寿字峰|壽字峰|\b(?:yang\s*kou|taiping palace|mitian cave)\b/i,
    highlights: ['山海观景，代表看点有太平宫、寿字峰和觅天洞。', 'Views of mountains and sea, with Taiping Palace, Shouzi Peak and Mitian Cave.'],
    arrival: ['在仰口站下车。', 'Get off at Yangkou.'] },
  huayan: { name: ['华严', 'Huayan'], group: 'east',
    match: /华严|華嚴|那罗延窟|那羅延窟|华藏世界门|華藏世界門|\b(?:hua\s*yan|naluoyan cave|huazang gate)\b/i,
    highlights: ['佛教文化，代表看点有华严寺、塔院和那罗延窟。', 'Buddhist heritage, including Huayan Temple, the pagoda courtyard and Naluoyan Cave.'],
    arrival: ['可在仰口换乘景区观光车。', 'Transfer to a scenic area shuttle at Yangkou.'], planner: 'yangkou' },
  jiushui: { name: ['九水', 'Jiushui'], group: 'north',
    match: /九水|俱化潭|潮音瀑|冷翠峡|冷翠峽|\b(?:(?:bei\s*)?jiu\s*shui|chaoyin waterfall|juhua pool)\b/i,
    highlights: ['溪谷和瀑布，代表看点有俱化潭、冷翠峡和潮音瀑。', 'Valley scenery and waterfalls, including Juhua Pool, Lengcui Gorge and Chaoyin Waterfall.'] },
  hualou: { name: ['华楼', 'Hualou'], group: 'north',
    match: /华楼|華樓|华表峰|華表峰|玉女盆|\b(?:hua\s*lou|huabiao peak|yunv pool)\b/i,
    highlights: ['山林奇石和道院，代表看点有玉女盆、华表峰和华楼宫。', 'Wooded trails, rock formations and Taoist heritage, including Yunv Pool, Huabiao Peak and Hualou Palace.'],
    arrival: ['官网列有从九水换乘前往华楼的安排。', 'The official guide lists a shuttle connection from Jiushui to Hualou.'], evidence: ['hualouSights'] },
  erlong: { name: ['二龙山', 'Erlongshan'], group: 'east',
    match: /二龙山|二龍山|二龙亭|塘子观|塘子觀|山门望海|\b(?:erlong\s*shan|erlong pavilion|tangzi temple)\b/i,
    highlights: ['乡野山水，代表看点有二龙亭、塘子观和山门望海。', 'Countryside and mountain scenery, including Erlong Pavilion, Tangzi Temple and the Shanmen sea viewpoint.'],
    arrival: ['在晓望站下车。', 'Get off at Xiaowang.'],
    note: ['铁索桥周边部分步道曾公告于 2026 年 10 月 8 日至 11 月 30 日封闭整治。是否恢复请查后续公告。', 'A notice scheduled works on some trails near the suspension bridge from October 8 to November 30, 2026. Check later notices for reopening.'], evidence: ['erlongTrails'] },
  liuqing: { name: ['流清湾', 'Liuqing Bay'], group: 'south',
    match: /流清|\bliu\s*qing\b/i,
    highlights: ['流清湾在崂山东南沿海，能看到沙滩和背后的崂山群峰。官网另有“流清—太清”游览资料。', 'Liuqing Bay is on the southeastern coast, with a beach and mountain views. The scenic area also publishes a Liuqing–Taiqing visitor guide.'],
    evidence: ['liuqingSights', 'liuqingRoute'] }
};
const listedAreas = Object.keys(areaGroups).flatMap(group => Object.keys(areaDirectory)
  .filter(id => id !== 'liuqing' && areaDirectory[id].group === group));

function areaName(id, index) {
  return travelCatalog.routes[id]?.name[index] ?? areaDirectory[id]?.name[index];
}

function sightseeingRequest(q, scope, topic) {
  const named = Object.keys(areaDirectory).filter(id => areaDirectory[id].match.test(q));
  const scenicWords = /景区|景區|景点|景點|游览区|遊覽區|\b(?:scenic areas?|attractions?|sights?|highlights?)\b/i;
  const overview = /导览图|導覽圖|(?:什么|啥|哪些)好玩的|值得去的(?:地方|景点)|分(?:为|哪)|\b(?:what (?:to|can (?:i|we)) see|what (?:is there|should (?:i|we)) to see|scenic area maps?)\b/i;
  const scopedRequest = /一天|半天|串联|串哪些|省力|台阶|索道|老人|孩子|小孩|轮椅|来得及|\b(?:one day|half a day|combine|least walking|easy for|steps|stairs|cableways?|cable cars?|seniors?|children|wheelchairs?|enough time)\b/i;
  if (scopedRequest.test(q)) return null;
  const list = /哪些|哪几个|多少(?:个|处)|几(?:个|处)|有什么|有啥|都有什么|分别|主要|代表|必看|介绍|\b(?:which|what|list|how many|main|top|best)\b/i;
  const detail = /看点|看點|值得看|看什么|看啥|介绍|什么地方|有什么好玩|有啥好玩|\b(?:highlights?|known for|what (?:to|can (?:i|we)) see|things to see|tell me about)\b/i;
  const relation = /(?:属于|屬於|在|算)(?:哪个|哪個|哪一)(?:游览区|遊覽區|景区|景區)|\b(?:which|what) (?:scenic )?area (?:is|contains|includes)|\b(?:part of|belong to)\b/i;
  const transportOrPolicy = /(?:怎么|如何|怎样)去|怎么走|换乘|坐车|地铁|公交|购票|买票|预约|门票|票价|多少钱|开放时间|几点|停车|设施|服务中心|轮椅|酒店|比较|对比|怎么选|哪个好|\b(?:vs|versus|compare|tickets?|book|price|opening hours|visitor cent\w+|facilities|wheelchair|transfer|bus|metro|hotel|parking|how (?:do|can) (?:i|we) get)\b/i;
  if (transportOrPolicy.test(q)) return null;
  const shortFollowUp = topic === 'sights' && /^(?:那)?.{1,18}呢$|^what about [\w ]{2,24}$/i.test(q);
  const nameOnly = /^(?:太清|巨峰|九水|仰口|华严|華嚴|华楼|華樓|二龙山|二龍山|流清湾|liu\s*qing bay|erlong\s*shan|(?:tai\s*qing|ju\s*feng|jiu\s*shui|yang\s*kou|hua\s*yan|hua\s*lou))(?:游览区|景区)?$/i.test(q);
  if (named.length === 1 && (relation.test(q) || detail.test(q) || nameOnly || shortFollowUp || (scenicWords.test(q) && list.test(q)))) {
    return 'area:' + named[0];
  }
  if (!named.length && scope && Object.hasOwn(areaDirectory, scope) && /^(?:那|这里|那里|there\b|what can (?:i|we) see there)/i.test(q)
      && (detail.test(q) || (scenicWords.test(q) && list.test(q)))) return 'area:' + scope;
  if (!/崂山|嶗山|\blaoshan\b/i.test(q) && /青岛|青島|山东|山東|\b(?:qingdao|shandong)\b/i.test(q)) return null;
  const directoryFollowUp = topic === 'sights' && !scope && /^(?:那)?(?:分别|各自)(?:有)?(?:什么|哪些)(?:特色|看点)|^(?:what are )?(?:the )?highlights of each\b/i.test(q);
  if (!directoryFollowUp && !overview.test(q) && !(scenicWords.test(q) && list.test(q))) return null;
  const groups = [['south', /南线|南線|\bsouth(?:ern)? (?:route|line)\b/i], ['east', /东线|東線|\beast(?:ern)? (?:route|line)\b/i],
    ['north', /北线|北線|\bnorth(?:ern)? (?:route|line)\b/i]].filter(([, rule]) => rule.test(q));
  return 'directory:' + (groups.length === 1 ? groups[0][0] : 'all');
}

const areaRules = [
  ['erlong', /二龙山|\berlong\s*shan\b|\bxiaowang\b|晓望/i],
  ['north', /九水|华楼|華樓|\b(?:bei\s*)?jiu\s*shui\b|\bhua\s*lou\b/i],
  ['east', /仰口|华严|華嚴|浦里|\byang\s*kou\b|\bhua\s*yan\b|\bpuli\b/i],
  ['south', /巨峰|太清|大河东|大河東|\bju\s*feng\b|\btai\s*qing\b|\bda\s*he\s*dong\b/i]
];

const specialRequest = /轮椅|輪椅|卫生间|洗手间|厕所|入园截止|停止入园|最晚入园|几点.*还能进|母婴|医务|寄存尺寸|储物柜尺寸|行李限重|寄存.*(?:几点|时间|多久)|存包.*(?:几点|时间|多久)|充电收费|導盲犬|导盲犬|服务犬|卫生室|语言服务|英文导游|停车收费|停车费多少|哪家|餐馆|餐厅|酒店|民宿|推荐.*路线|规划.*路线|导航到|多久.*游完|从.*(?:机场|火车站|青岛站|青岛北站|市区|酒店|民宿).*(?:怎么|到|出发)|\b(?:wheelchair|restroom|toilet|nursing room|first aid|service dog|guide dog|restaurant|hotel|itinerary|airport|locker size|storage size|luggage size|charging (?:cost|fee)|parking (?:cost|fee)s?|english.speaking guide|guided tour|last (?:bus|shuttle|train))\b/i;

function normalize(query) {
  return query.normalize('NFKC').toLowerCase().replace(/[’‘]/g, "'").trim();
}
function understandSpeech(query) {
  const ages = { 一: 1, 二: 2, 三: 3, 四: 4, 五: 5, 六: 6, 七: 7, 八: 8, 九: 9, 十: 10, sixty: 60, seventy: 70, eighty: 80, ninety: 90, one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9, ten: 10 };
  return normalize(query)
    .replace(/([一二三四五六七八九])十([一二三四五六七八九])?(?=周?岁)/g, (_, tens, ones) => String(ages[tens] * 10 + (ages[ones] ?? 0)))
    .replace(/([一二三四五六七八九十])(?=周?岁)/g, word => String(ages[word]))
    .replace(/\b(one|two|three|four|five|six|seven|eight|nine|ten|sixty|seventy|eighty|ninety)(?=[ -]years?[ -]old)/g, word => String(ages[word]))
    .replace(/\b(?:turned|aged?|age) (one|two|three|four|five|six|seven|eight|nine|ten|sixty|seventy|eighty|ninety)\b/g, (_, word) => 'age ' + ages[word])
    .replace(/今儿|今天个/g, '今天').replace(/明儿/g, '明天').replace(/这会儿|这阵儿|眼下/g, '现在')
    .replace(/台清宫|泰清宫/g, '太清宫').replace(/密天洞|秘天洞/g, '觅天洞').replace(/缆车|纜車/g, '索道')
    .replace(/咋走|咋过去|咋去|怎么过去/g, '怎么去').replace(/咋坐|咋换车/g, '怎么坐车')
    .replace(/开门没|开不开|还开不|门开着没|还营业不/g, '开了吗').replace(/能进不|让进不/g, '能进吗')
    .replace(/头一班|头班/g, '首班').replace(/最后一趟|最后一班|收车/g, '末班');
}
// These phrases ask about conditions at the time of the visit, even if a place or service also matches.
const currentConditions = /当前|关没关|营业了没|还剩(?:空位|车位|门票)|\b(?:at the moment|at present|still accessible|(?:parking spaces?|spots?|tickets?) (?:still )?left|have (?:they|services?) resumed)\b/i;
function requiresLive(q) {
  if (/(?:索道|缆车).{0,7}(?:能不能坐|能坐不|能坐吗|能坐上|开着没|开没开|运行不|还开)|(?:首班|末班).{0,8}(?:几|有|要|哪)|还有(?:票|位|车位)(?:没|不)/i.test(q)) return true;
  if (/(?:哪些|哪几个|还有什么).*(?:景区|景点|游览区).*(?:开放|营业|能去|能进)|(?:哪些|哪几个).*开放.*(?:景区|景点|游览区)|\b(?:which|what)\b.*\b(?:scenic areas?|attractions?|sights?)\b.*\b(?:are|remain) open\b/i.test(q)) return true;
  const liveStatus = /有没有开|还开着|关门了吗|休园|开放吗|開放嗎|能不能进|人流量|客流量|库存|还有票|约不到|是否开园|索道能坐|通车了吗|几点发车|多久一班|末班|\b(?:is .*\bopen\b|opening status|timetable|how often .*\b(?:run|depart)|last departure|how busy|nearly full|open as usual|shut down|on \d{1,2}\/\d{1,2}|right now)\b/i;
  const live = /临时|臨時|实时|實時|今天|今日|明天|明日|后天|现在|現在|此刻|目前|今晚|明早|本周|这周|周末|节假日|节期间|假期|国庆|中秋|春节|清明|元旦|五一|十一假|台风|颱風|下雨|暴雨|下雪|大雾|天气|天氣|余票|滿員|满员|限流|售罄|(?:有|剩)票(?:吗|嗎)|满了|预约满|封路|封闭|停运|暂停|关闭了|恢复了吗|开了吗|能进吗|还有.*(?:车位|票)|排队|人多|拥挤|\b(?:today|tomorrow|tonight|this (?:morning|afternoon|week)|next (?:week|year)|now|currently|current|live|latest|temporar\w*|reopen\w*|closed|closure\w*|running|operating today|availability|available|sold out|left for|rain(?:ing)?|snow(?:ing)?|storm\w*|typhoon|weather|holiday\w*|weekend\w*|crowd\w*|queue\w*|traffic control)\b/i.test(q);
  const genericNotice = /^(?:请问\s*)?(?:哪里|在哪|怎样|怎么|如何)?\s*(?:看|查|获取)?\s*(?:景区)?(?:官方)?(?:公告|通知|最新公告|实时公告)(?:在哪里|在哪看)?[？?。 ]*$|^\s*(?:official notices|where (?:can i|do i) find (?:the )?(?:(?:latest|official) ){0,2}(?:notices|announcements))\??$/i.test(q);
  const dated = /\b20\d{2}\b|\d{1,2}\s*月\s*\d{1,2}\s*[日号]|\b(?:jan\w*|feb\w*|mar\w*|apr\w*|may|jun\w*|jul\w*|aug\w*|sep\w*|oct\w*|nov\w*|dec\w*)\s+\d{1,2}\b/i.test(q);
  const refundPolicy = /(?:退票|退款|refund)/i.test(q) && !/今天|明天|现在|已购|订单|还能|\b(?:today|tomorrow|now|my booking|my order)\b/i.test(q);
  return !genericNotice && ((!refundPolicy && (live || liveStatus.test(q))) || dated);
}
function monthIntent(q) {
  const month = [
    ['spring', /(?:^|[^\d])(?:3|4|5|6)\s*月|三月|四月|五月|六月|\b(?:mar(?:ch)?|apr(?:il)?|may|jun(?:e)?|spring)\b/i],
    ['summer', /(?:^|[^\d])(?:7|8)\s*月|七月|七八月|八月|\b(?:jul(?:y)?|aug(?:ust)?|summer)\b/i],
    ['autumn', /(?:^|[^\d])(?:9|10|11)\s*月|九月|十月|十一月|\b(?:sep(?:tember)?|oct(?:ober)?|nov(?:ember)?|autumn|fall)\b/i],
    ['winter', /(?:^|[^\d])(?:12|1|2)\s*月|十二月|(?<!十)一月|二月|冬季|冬天|\b(?:dec(?:ember)?|jan(?:uary)?|feb(?:ruary)?|winter)\b/i]
  ].filter(([, rule]) => rule.test(q));
  return month.length === 1 ? month[0][0] : 'hours';
}
function emergencyIntent(q) {
  const shortNumber = q.match(/^(?:请问\s*)?(110|119|120)\s*(?:电话)?\s*(?:是多少|多少|怎么打|是什么)?$/);
  if (shortNumber) return { '110': 'police', '119': 'rescue', '120': 'medical' }[shortNumber[1]];
  if (/^(?:请问)?报警$|报警电话|报案电话|怎么报警|拨打110|\b(?:police (?:number|hotline)|call (?:the )?police)\b/i.test(q)) return 'police';
  if (/^(?:请问)?急救$|急救电话|救护车电话|紧急电话|应急电话|求助电话|\b(?:emergency (?:phone )?numbers?|ambulance (?:phone )?number|medical emergency number)\b/i.test(q)) return 'emergency';
  if (/受伤了|跌倒.*(?:怎么办|求助)|摔倒.*(?:怎么办|求助)|受伤.*(?:怎么办|怎么求助)|中暑了|中暑.*(?:怎么办|怎么求助)|摔伤|\b(?:got hurt|got injured|(?:i am|i'm|we are) injured|heatstroke|heat stroke|call an ambulance)\b/i.test(q) &&
      !/历史|新闻|医务室|药箱|应急物资|保险.*(?:报销|赔付)|\bfirst aid kit\b/i.test(q)) return 'medical';
  if (/迷路了|走丢了|(?:迷路|被困).*(?:怎么办|求救|求助|电话|打哪)|\b(?:we are lost|i am lost|i'm lost|i got lost|we got lost|stranded)\b/i.test(q)) return 'rescue';
  return null;
}

function priorityIntent(q) {
  if (/夜爬|夜间入山|晚上爬山|宿营|露营|野炊|抽烟|游泳|\b(?:night hik(?:e|ing)|hike at night|camping|can (?:i|we) camp|barbecue|swim(?:ming)?|can (?:i|we) smoke)\b/i.test(q) &&
      !/头灯|帐篷怎么选|装备|推荐.*营地|民宿|酒店|\bcamping gear\b/i.test(q)) return 'safetyRules';
  if (/无人机|航拍|\bdrones?\b/i.test(q)) return 'drones';
  if (/宠物|寵物|带狗|狗狗|带猫|\b(?:pets?|dogs?|cats?)\b/i.test(q) &&
      !/导盲犬|導盲犬|服务犬|服務犬|酒店|住宿|民宿|寄养|\b(?:service dog|guide dog|hotel|boarding)\b/i.test(q) &&
      /入园|入山|进|带|规定|政策|能不能|\b(?:allowed|bring|admission|policy|can)\b/i.test(q)) return 'pets';
  if (/投诉|宰客|被宰|被坑|被騙|被骗|欺诈|\b(?:overcharg\w*|scam\w*|rip[- ]?off|complaint\w*)\b/i.test(q)) return 'complaint';
  if (/自驾|驾车|开车|车牌|自己开去|\b(?:drive|driving|by car|licen[cs]e plate)\b/i.test(q) &&
      !/(?:不|不用|不想|不打算)自驾|(?:不|不用|不想|不打算)开车|by metro|no car|停车费|充电|无障碍车位|免费停车|\b(?:parking fee|free parking)\b/i.test(q)) {
    if (/车牌|\blicen[cs]e plate\b/i.test(q) && /报备|登记|预约|登记|permit|register/i.test(q)) return null;
    return 'driving';
  }
  if (/青岛北站|\bqingdao north(?: railway)? station\b/i.test(q) &&
      /仰口|\byangkou\b/i.test(q) && /怎么|如何|坐|换乘|\b(?:get|from|transfer)\b/i.test(q)) return 'yangkouFromNorth';
  if (/厕所|洗手间|卫生间|\b(?:toilets?|restrooms?|bathrooms?)\b/i.test(q) &&
      !/间距|多少个|无障碍|(?:巨峰|太清|九水|仰口|华严|二龙山|大河东)|\b(?:how (?:many|far)|accessible|along the trail|dahedong|jufeng|taiqing|jiushui|yangkou|huayan|erlongshan)\b/i.test(q)) return 'restrooms';
  if ((/索道|\b(?:cable cars?|cableways?)\b/i.test(q) || /(?:哪些|哪个|哪条).*(?:最省力|少爬坡)|\b(?:which|where).*(?:least walking|fewest steps)\b/i.test(q)) &&
      !/票|含|价格|钱|\b(?:fare|price|ticket|included)\b/i.test(q) &&
      /哪些|哪几|哪里有|最省力|少爬|\b(?:which|where|least walking)\b/i.test(q)) return 'cableways';
  if (/(?:一天|一日|半天).*(?:能|可以|怎么|如何)?串|\b(?:combine|visit .* areas?).*\b(?:one day|same day)\b/i.test(q)) return 'dayConnections';
  return null;
}

// Look for the requested attribute as well as the object. A place name alone is not a route request.
function asksOperatingStatus(q) {
  const transport = /观光车|接驳车|班车|公交|轮渡|索道|\b(?:shuttles?|bus(?:es)?|ferr(?:y|ies)|gondolas?|cable cars?)\b/i;
  if (transport.test(q) && /还跑|跑不跑|发不发|还发吗|还有(?:没有)?(?:车|班次|趟次)?吗|有没有班次|还有班次|\bstill (?:on|going|departing)\b/i.test(q)) return true;
  const state = /发车|出车|发班|停发|停班|运行|运营|营运|营业|开放|开园|通行|通车|通航|发船|能走|能坐(?:吗|么|不$)|开门|关门/;
  const yesNo = /是否|有没有|能否|让不让|还在|还能|还会|[吗没]|(?<!什)么$|[不否呀啊呢]$|不(?:营业|开放|运行|通行|发车)/;
  if (state.test(q) && yesNo.test(q) && !/几点|几时|什么时候|(?:开放|开园|营业)时间|为何|为什么|提前几天/.test(q)) return true;
  const operation = /\b(?:shuttles?|bus(?:es)?|cable[ -]?(?:car|way)s?|gondolas?|ferr(?:y|ies)|boats?|trails?|paths?|cent(?:re|er)s?|park|palace|shops?|restaurants?|office|laoshan|jufeng|taiqing|yangkou|jiushui)\b/i;
  return operation.test(q) && /\b(?:is|are|has|have|do|does|can|could|will)\b.*\b(?:running|run|operat(?:e|ing)|depart(?:ing)?|leaving|open|closed|passable|in service|still catch|still take|still ride)\b/i.test(q)
    && !/\b(?:what time|when|how often|how early|how late|hours|what does|which|where|how (?:can|do))\b/i.test(q);
}
function visitorPolicy(q) {
  const ticket = /票|入园|进山|入场|收钱|花钱|收费|优惠|免费|便宜|折|半价|\b(?:tickets?|pass(?:es)?|admission|entry|fare|pay|charged|free|half|discount\w*|concession|cheaper)\b/i;
  const inclusion = /包[括含不啥]|包在|含在|不含|已经含|包括|包含|算在|算.*车|算.*票|另|额外|还得|再掏|补票|涵盖|管索道|能坐车|\b(?:includ\w*|cover\w*|extra|separate|pay again|part of|comes? with|get with|already pay for)\b/i;
  const purchase = /预约|预订|预定|订票|购票|买票|放票|订门票|下单|票.*(?:订|买)|\b(?:book\w*|reserv\w*|buy tickets?|tickets? go on sale)\b/i;
  const leadTime = /提前|提早|早几天|最早|\b(?:ahead|advance|how early|how soon before|earliest|(?:days?|weeks?) before(?:hand)?)\b/i;
  const vehicleBooking = /车辆|自驾|车牌|进山车|vehicle|driving permit|by car/i.test(q);
  if (vehicleBooking && purchase.test(q) && leadTime.test(q)) return 'vehicleBooking';
  if (purchase.test(q) && leadTime.test(q) && !/退|改期|年卡|车牌|自驾|车辆|酒店|住宿|\b(?:car|hotel|cancel|refund|vehicle|annual pass)\b/i.test(q)) return 'booking';
  if (/身份证|证件|护照|二维码|\b(?:passport|QR code|id|identity card|documents?)\b/i.test(q) &&
      /入园|入景区|进园|进山|入场|进去|能进|进景区|进门|进场|检票|核验|\b(?:enter|entry|check(?:ing)? in|admission|gate|get in|get into|walk in)\b/i.test(q) &&
      !/丢|过期|复印|截[图屏]|照片|忘带|无证|没带|\b(?:lost|expired|photocopy|screenshot|without|forgot)\b/i.test(q)) return 'entryDocuments';
  if (/观光车|景区车|接驳车|\b(?:shuttle|scenic bus|sightseeing bus)\b/i.test(q) && /联票|套票|已经付|已经含|\b(?:combined|combo|part of)\b/i.test(q) && !/必须|强制|mandatory|required/i.test(q)) return 52;
  if (/巨峰|\bjufeng\b/i.test(q) && ticket.test(q) && inclusion.test(q) && !/南线|南部|全区|south|all.area/i.test(q)) return 'jufengIncludes';
  if (/太清宫|\btaiqing palace\b/i.test(q) && !/讲解|导游|餐|住宿|\b(?:guide|meal|hotel)\b/i.test(q) && (inclusion.test(q) || /花钱|付费|收费/.test(q))) return 64;
  const winter = /冬|十二月|一月|二月|(?:12|[12])\s*月|\b(?:winter|december|january|february)\b/i;
  const sales = /出票|售票|停售|卖票|买票|买不了票|还能买票|买不[到着]票|\b(?:ticket(?:s| sales?| counter| office)?|admission sales|box office)\b/i;
  const cutoff = /停售|停止|几点|最晚|下班|买不了|停卖|\b(?:stop|end|finish|last|close|cutoff|how late)\b/i;
  if (winter.test(q) && sales.test(q) && cutoff.test(q) && !/入园截止|最晚入园|last entry|online|网上/i.test(q)) return 'winterCutoff';
  const bag = /背包|行李|箱子|拉杆箱|书包|旅行包|存包|(?:^|我的|个)包|\b(?:bags?|backpacks?|rucksacks?|suitcases?|luggage|baggage)\b/i;
  const store = /寄存|寄放|存|保管|[放搁]哪|地方[放搁]|\b(?:stash|leave|store|deposit|storage|left luggage|drop off|kept|keep)\b/i;
  if (bag.test(q) && store.test(q) && /过夜|一[夜晚]|限重|尺寸|多久|几点|晚[上间]|overnight|weight limit|size limit|how late/i.test(q)) return 'unknown';
  if (bag.test(q) && store.test(q) && !/太清|巨峰|过夜|贵重|多久|限重|尺寸|丢|遗失|几点|柜|赔|\b(?:overnight|size|weight|locker|lost|valuables?|taiqing|jufeng)\b/i.test(q)) return 'storage';
  if (!ticket.test(q) || /现场|窗口|退票|实名|预约|携带什么|哪种证|\b(?:counter|book|refund|how to apply)\b/i.test(q)) return null;
  const student = /大学生|本科生|在校生|全日制学生|学生票|\b(?:undergraduates?|(?:university|college|full.time) students?|student (?:fare|discount|rate))\b/i;
  if (student.test(q) && /非全日制|自考|函授|远程|成人|在职|研究生|博士|硕士|distance.learning|non.full.time|part.time|postgrad|graduate student|doctoral/i.test(q)) return 'eligibilityCheck';
  if (student.test(q) && /折|半价|便宜|优惠|\b(?:discount\w*|concession|half|cheaper)\b/i.test(q)) return 'studentFare';
  const senior = /老人|长者|老年|爷爷|奶奶|(?:[5-9]\d|1\d\d|[六七八九]十)(?:周?岁|了)|\b(?:aged? (?:sixty|seventy|eighty|ninety)|sixty.year.old)\b|\b(?:seniors?|older visitors?|grand(?:ma|pa)|(?:[5-9]\d|1\d\d)[ -]years?[ -]old|age (?:[5-9]\d|1\d\d))\b/i;
  if (senior.test(q) && !/小孩|孩子|儿童|学生|\b(?:child|kid|teen|student)\b/i.test(q)) return 'seniorFare';
  const child = /孩子|娃|儿童|小朋友|小孩|\b(?:child|kid|daughter|son)\b/i;
  const height = /身高|一米|\d\s*(?:米|厘米|公分|cm\b|m\b|met(?:er|re)s?\b)/i;
  if (child.test(q) && height.test(q)) return 'childHeight';
  return null;
}

function serviceIntent(q) {
  const cost = /要钱|收不收费|收费|免费|多少钱|票价|价格|票钱|费用|价钱|\b(?:pay|extra|fee|fees|price|cost|fare|charge|how much)\b/i.test(q);
  if (/停车|停车场|\b(?:parking|car park)\b/i.test(q) && cost && !/华楼|哪个商场|酒店|民宿|几小时|过夜|hualou|hotel|overnight|hourly|充电|车位/i.test(q)) return 'freepark';
  if (/\bwhere (?:can|do|should) (?:i|we) park\b/i.test(q)) return 'parking';
  if (facts.cable.test(q) && cost && !/价目表|票价表|price table/i.test(q)) return 'cablePrice';
  if (/太清宫|taiqing palace/i.test(q) && /门票|票价|多少钱|\b(?:admission|ticket|entry fee)\b/i.test(q) && !/预约|退票|时间|小时|reserve|refund|hours/i.test(q)) return 64;
  if (/观光车|\bshuttle\b/i.test(q) && /包含|含不含|另外|另[买购付收费]|另.*票|单买|单独|included|include|extra|separate|pay for/i.test(q)) return 52;
  if (/轮椅|wheelchair/i.test(q) && /租|借|rent|borrow|hire/i.test(q)) return /大河东|dahedong/i.test(q) ? 'wheelchairCheck' : 452;
  if (/婴儿车|推车|stroller|pushchair|pram/i.test(q) && /推|上|租|借|带|use|push|rent|take|bring/i.test(q)) return 'strollerCheck';
  if (/讲解员|人工讲解|英语导游|英文导游|\b(?:english(?:.speaking)? guide|tour guides?|human guides?)\b/i.test(q) && !/guide dog|导盲犬/i.test(q)) return 'guideService';
  if (/热水|开水|hot water/i.test(q) && !/泡面|山顶|山泉|溪水|洗|步道|trail|summit|noodles|wash/i.test(q)) return 'water';
  const transfer = /几号出口|在哪站|哪个口|地铁|几号线|出口|怎么|怎样|如何|交通|换乘|坐车|坐哪|坐几|哪路车|\b(?:get|reach|travel|route|transfer|metro|transport)\b/i.test(q);
  if (transfer && !/多久|费用|打车|末班|住宿|停车|taxi|how long|cost|last train/i.test(q)) {
    if (/胶东机场|胶东国际机场|流亭机场|机场|\b(?:jiaodong|liuting|qingdao) (?:international )?airport\b/i.test(q) && !/送机|去机场|到机场|to (?:the |jiaodong )?airport/i.test(q)) return 'airportOrigin';
    if (/青岛北站|qingdao north(?: railway| train)? station/i.test(q) && !/到青岛北站|回青岛北站|to qingdao north/i.test(q)) return /仰口|yangkou/i.test(q) ? 'yangkouFromNorth' : 'railOrigin';
  }
  if (transfer && /地铁|出口|\b(?:metro|exit)\b/i.test(q) && !/多久|末班|how long|last train/i.test(q)) {
    const area = areaRules.find(([, pattern]) => pattern.test(q));
    if (area) return area[0];
  }
  return null;
}

function match(q) {
  if (specialRequest.test(q)) return null;
  if (/(?:持票|买了票|购票后|已购票|已经买票).*(?:其他|另一个|第二个|别的).*(?:区|景点)|(?:凭票|持票).*(?:二次预约|再次预约)|\b(?:(?:existing|valid|same) ticket|already (?:have|bought) (?:a|my|our) tickets?)\b.*\b(?:another|other|second)\b|\b(?:another|other|second) (?:scenic )?area\b.*\b(?:valid|existing|same) ticket\b/i.test(q)) return 'rebook';
  if (/携带.*火种|防火规定|能.*吸烟|禁烟|野外.*用火|\b(?:smok(?:e|ing)|fire prevention|open fires?)\b/i.test(q)) return 'fire';
  if (/未成年人.*(?:单独|一个人|陪同)|小孩.*(?:单独|一个人)|\b(?:minors?|children|kids)\b.*\b(?:alone|unaccompanied|supervised|adult supervision)\b/i.test(q)) return 'childSafety';
  if (/(?:自驾|开车).*(?:换乘|接驳|观光车)|(?:巨峰|太清|华严|仰口).*(?:自驾.*怎么|能开车)|(?:drive|driving|by car).*\b(?:transfer|shuttle)\b|\b(?:transfer|shuttle)\b.*\b(?:drive|driving|by car)\b/i.test(q)) return 'driving';
  if (/热线|熱線|电话|電話|96616|\b(?:hotline|telephone|phone number|contact number)\b/i.test(q)) return 'hotline';
  if (/公告|官方微博|官方通知|\b(?:notices|announcements|official weibo)\b/i.test(q)) return 'notice';
  if (/直饮水|饮用水|接水|\b(?:drinking water|refill (?:my |our |a |the )?(?:water )?bottles?)\b/i.test(q)) {
    const specific = /步道|山顶|山上|溪|山泉|每隔|多少钱|免费|洗澡|洗手|水质|消毒|检测|营业|关门|\b(?:trail|summit|stream|spring water|free|cost|price|quality|tested|filtered|closed)\b/i.test(q);
    return specific ? null : 'water';
  }
  if (/(?:行李|箱子).{0,5}(?:寄|存).*(?:过夜|一夜|几天|多久|多重|尺寸)/.test(q)) return null;
  if (/(?:行李|箱子).{0,4}(?:寄一下|存一下|寄放)|寄存|行李存|存包|放行李|寄放|luggage (?:storage|deposit)|(?:store|leave|drop off|keep|check) (?:my |our |the )?(?:bags?|luggage|suitcases?)|\b(?:lockers?|baggage storage|left luggage)\b/i.test(q)) {
    return /巨峰|太清|华严|華嚴|华楼|华樓|華樓|二龙山|\b(?:jufeng|taiqing|hualou|huayan|erlongshan)\b/i.test(q) ? null : 'storage';
  }
  if (/无障碍车位|无障碍停车|無障礙車位|\b(?:accessible|disabled) parking\b/i.test(q)) return /华楼|華樓|\bhualou\b/i.test(q) ? 'accessible' : null;
  if (/充电桩|充電|充电车位|\b(?:ev charg\w*|charging (?:stations?|spaces?))\b/i.test(q)) return 'charging';
  if (/免费停车|停[车車].*(?:免费|免費)|\b(?:free parking|parking free)\b/i.test(q)) return /华楼|華樓|华严|華嚴|二龙山|\b(?:hualou|huayan|erlongshan)\b/i.test(q) ? null : 'freepark';
  if (/停车|停車|\b(?:parking|car parks?|park (?:at|near|my|our|a))\b/i.test(q)) return 'parking';
  if (/停售|停止售票|(?:票|窗口).{0,10}停卖|几点不卖票|\b(?:ticket (?:counter|office|sales) (?:clos\w*|cutoff)|stop selling (?:admission )?tickets|last ticket sale)\b/i.test(q)) return 'cutoff';
  if (/退票|退款|\brefund\w*\b/i.test(q)) return 'refund';
  if (/宠物|寵物|带狗|狗狗|带猫|\b(?:pets?|dogs?|cats?)\b/i.test(q)) return 'pets';
  if (/无人机|無人機|\bdrones?\b/i.test(q)) return 'drones';
  if (/宣传资料|宣传册|志愿者|遊客中心.*服务|游客中心.*服务|visitor cent\w+ services|\b(?:brochures?|volunteers?|visitor information)\b/i.test(q)) return 'services';
  if (/优惠|優惠|学生票|老人票|老人.*免|儿童票|\b(?:discount\w*|concession\w*|student tickets?|senior tickets?)\b/i.test(q)) return 'discount';
  if (/票价|票價|价格表|门票价格|索道价格|门票多少钱|票.*多少钱|票价多少|\b(?:ticket prices?|how much.*(?:tickets?|admission|entry)|price table|admission (?:fees?|prices?)|cable (?:car|way) fares?)\b/i.test(q)) return 'price';
  if (/预约|預約|购票|購票|买票|实名|\b(?:reserv(?:e|ation)\w*|book(?:ing)? tickets?|(?:buy|purchase) tickets?)\b/i.test(q)) return 'booking';

  const places = areaRules.filter(([, rule]) => rule.test(q)).map(([id]) => id);
  const asksWhen = /开放时间|開放時間|开园时间|開園時間|什么时候开[门园放]|何时开[门园放]|几点|幾點|营业时间|營業時間|作息|常规时段|\b(?:(?:opening|open|closing|entry|visiting) (?:hours|times?)|what time|how early can (?:i|we) (?:get in|enter)|when (?:does|do) .*\b(?:open|close)|hours)\b/i.test(q);
  const asksTransport = /怎么去|怎样去|如何去|去往|怎么到|怎么走|怎么坐车|在哪下车|哪站|哪一站|在哪站|哪个站|到哪个站|哪个站下|怎么过去|怎麼去|如何到|怎样到|换乘|換乘|交通|地铁|地鐵|公交|哪路车|哪路公交|坐几路|接驳车|观光车|北线|南线|东线|\b(?:metro|transport|shuttle|bus|transfer|change for|exit|station|subway|stop|line|how (?:do|can) (?:i|we) (?:get|go)|get off|get to|get there|reach|arrive|travel(?:ling|ing)? to|travel between|direction\w*|route|via|which (?:metro|line|bus|station|exit|stop|number))\b/i.test(q);
  if (asksWhen) {
    if (/(?:索道|观光车|班车|地铁|公交|服务中心|售票处|寄存处|\b(?:cable\s*(?:car|way)|shuttle|bus|metro|station|visitor cent\w+|storage)\b)/i.test(q)) return null;
    if (/怎么去|怎么到|换乘|地铁|\b(?:get to|transfer|metro)\b/i.test(q)) return null;
    return monthIntent(q);
  }
  if (asksTransport) {
    if (places.length === 2 && places.includes('east') && places.includes('erlong') && /浦里|\bpuli\b/i.test(q)) {
      if (/(?:到|至|去往?|前往)(?:二龙山|晓望)|\bto (?:xiaowang|erlongshan)\b/i.test(q)) return 'erlong';
      if (/(?:回|到|去)浦里|\b(?:back )?to puli\b/i.test(q)) return null;
    }
    if (places.length === 1) return places[0];
    if (places.length > 1 || /^\s*(?:公共)?交通(?:换乘)?\s*$|崂山|嶗山|\blaoshan\b|\bpublic transport\b/i.test(q)) return 'transport';
  }
  return null;
}

// Month/season-specific opening-hours questions, e.g. "Is the park open in December?".
// These describe regular seasonal hours rather than today's live status.
function monthHoursIntent(q) {
  const month = /(?:1|2|3|4|5|6|7|8|9|10|11|12)\s*月|一月|二月|三月|四月|五月|六月|七月|七八月|八月|九月|十月|十一月|十二月|冬天|冬季|春天|夏天|秋天|秋季|暑假|\b(?:jan\w*|feb\w*|mar\w*|apr\w*|may|jun\w*|jul\w*|aug\w*|sep\w*|oct\w*|nov\w*|dec\w*|winter|spring|summer|autumn|fall)\b/i;
  const asksHours = /(?:开放|开园|闭园|关门|开门|营业|几点|时间|时段|迎客|开到|schedule|open|close|clos\w*|opening|hours|what time|when .*(?:open|close)|is .* open)/i;
  const liveToken = /今天|明天|现在|目前|本周|这周|这个月|today|tomorrow|now|current|this week|tonight/i;
  const cutoffToken = /停售|停止售票|停止卖票|售票|卖票|买票|买不了|买不到|买不着|出票|售票处|窗口|下班|cutoff|ticket (?:counter|office|sales?)|stop selling|last ticket|buy tickets/i;
  if (month.test(q) && asksHours.test(q) && !liveToken.test(q) && !cutoffToken.test(q) && !/\d+\s*[日号]/.test(q) && !/\b(?:jan\w*|feb\w*|mar\w*|apr\w*|may|jun\w*|jul\w*|aug\w*|sep\w*|oct\w*|nov\w*|dec\w*)\s+\d{1,2}\b/i.test(q)) return monthIntent(q);
  return null;
}

// Concept-level fact routing for high-frequency visitor questions that the alias and
// keyword index layers miss. Returns an entries id (fact card), or null to defer to the
// existing cascade. Rules are deliberately narrow so they do not shadow trip planning,
// dining or live-status handling.
function attributeIntent(q) {
  if (/地图|导览图|\b(?:map|maps)\b/i.test(q) && !/导航到|地图导航|离线|offline|directions/i.test(q)) {
    const point = travelCatalog.classify(q);
    const directory = sightseeingRequest(q);
    return point?.startsWith('point:') ? point : directory?.startsWith('directory:') ? directory : 'map';
  }
  if (/失物|失物招领|丢东西|东西落|遗失|\blost[- ](?:property|and[- ]found)|\blost property\b/i.test(q)) return 'lost';
  if (/小程序|mini program/i.test(q) && /讲解|语种|外国话|语言|commentary|audio|language/i.test(q)) return 'guideService';
  if (/门票|票|\b(?:ticket|admission)\b/i.test(q) && /退掉|退款|退票|钱.*退|cancel.*get.*money|money back/i.test(q)) return 'refund';
  const season = monthHoursIntent(q);
  if (season) return season;

  if (/(门票|票|票价|ticket|admission|pass|fare)/i.test(q) && /(玩几天|几天有效|有效期|有效|当天|当日|两日|三日|二次入园|how many days|valid|validity|same[- ]day|re[- ]?entry)/i.test(q) && !/(提前|提早|早几天|预约|预订|book|ahead|advance|in advance)/i.test(q)) return 'validity';

  if (/(观光车|景区车|接驳车|摆渡车|shuttle)/i.test(q) && /(必须|强制|一定要|要坐|要不要坐|怎么坐|含|包含|另|单买|多少钱|价格|票价|收费|required|mandatory|must|included|include|separate|extra|cost|price|fare)/i.test(q)) return 'shuttleRequired';

  if (/(索道|缆车|cable|gondola|ropeway)/i.test(q) && /(包含|含|另|单独|额外|多少钱|价格|票价|included|include|separate|extra|cost|price|fare)/i.test(q) && !/(在哪看|哪里看|怎么看|怎么查|表|where to (?:see|find)|price table)/i.test(q)) return 'cablePrice';

  const childWord = /小孩|儿童|孩子|娃|小朋友|婴儿|宝宝|\b(?:child(?:ren)?|kids?|toddler|daughter|son|baby|infant)\b/i;
  const ageM = q.match(/(\d{1,2})\s*(?:周?岁|岁|y\.?o\.?|\byo\b|[ -]?year[s]?[ -]old)|\bage\s+(\d{1,2})/i);
  const childAge = ageM ? Number(ageM[1] ?? ageM[2]) : null;
  const isChild = childWord.test(q) || (childAge !== null && childAge <= 18);
  if (isChild && /(免票|要票|买票|免费|多少钱|怎么算|收费|票价|free|admission|discount|ticket|fare|cost|price)/i.test(q)) return 'childHeight';

  if (/(学生|大学生|本科生|在校生|undergraduate\w*|undergrad\w*|student)/i.test(q) && /(半价|优惠|打折|折|多少钱|票价|discount\w*|half|concession|fare|price|how much|cost)/i.test(q) && !/(非全日制|自考|远程|在职|研究生|博士|硕士|成人|函授|distance[- ]learning|part[- ]time|postgrad|graduate|doctoral|masters?)/i.test(q)) return 'studentFare';

  if (/(多少钱|票价|价格|价钱|门票价格|how much|cost|price|fee|fees?|fares?)/i.test(q) && !/(索道|缆车|观光车|太清宫|学生|大学生|本科生|儿童|小孩|老人|爷爷|奶奶|爸妈|几天|有效期|cable|shuttle|palace|student|undergraduate|child|kid|senior|grandma|grandpa|elderly|passport|护照|免费|discount|valid|人均|吃|餐|饭|馒头|茶|海鲜|渔村|农家|餐厅|饭店|餐馆|菜单|食物|樱桃|特产|food|restaurant|dining|menu|eat|per person|tea|bun|meal|停售|停止|几点|何时|when|stop|clos|cutoff|截止|停车|车位|车停|泊车|parking)/i.test(q)) return 'price';

  if (/(充电|电车|新能源|充电桩|充电车位|\bev\b|electric (?:car|vehicle)|charging (?:station|space|point)|charge (?:my|an|the|our) (?:car|ev|vehicle))/i.test(q)) return 'charging';

  if (/(停车|车位|停车场|parking|car park|spaces?)/i.test(q) && /(多少|几个|数量|多少个|几个车位|how many|count|capacity|number)/i.test(q)) return 'parkingSpots';

  if (/(导游|讲解|导览|讲解器|电子导览|guided tour|tour guide|audio guide|commentary|english guide)/i.test(q) && !/导盲犬|导览图|地图|service dog|guide dog|guide map|map/i.test(q)) return 'guideService';

  if (/(特产|手信|伴手礼|当地特色|specialt\w*|souvenir\w*|local food|local products|gift\w*)/i.test(q) && !/(餐厅|饭店|餐馆|哪家|吃|eat|restaurant|dining|menu)/i.test(q)) return 'specialty';

  if (/(护照|外国|境外|外籍|passport|foreign|overseas)/i.test(q) && /(买票|购票|预约|预订|预定|订票|入园|进山|book|buy|reserv|ticket|enter|entry)/i.test(q)) return 'entryDocuments';

  if (/(一天|一日|半天|one day|a day|same day)/i.test(q) && /(太清|仰口|巨峰|九水|两个|两区|两处|玩完|来得及|能逛|能都|taiqing|yangkou|jufeng|jiushui|two|both|finish|feasible)/i.test(q) && /(能|可以|来得及|怎么|串|玩|逛|visit|do|combine|cover)/i.test(q)) return 'combineDay';

  if (/(适合|方便|累不累|省力|轻松|suit\w*|suitable|easy for|good for|convenient|tiring)/i.test(q) && /(老人|长辈|爸妈|小孩|孩子|娃|儿童|elderly|senior|grandpa|grandma|child|kid|children)/i.test(q)) return 'elderlyArea';

  if (/(太清|taiqing)/i.test(q) && /(仰口|yangkou)/i.test(q) && /(到|去|前往|走|坐|怎么走|怎么去|怎么到|travel|between|from|to|get|go|transfer|shuttle)/i.test(q)) return 'taiqingToYangkou';

  if (/(机场|airport)/i.test(q) && !/(班车|大巴|shuttle|bus)/i.test(q) && /(接驳|怎么去|怎么到|到|去|how do|how can|get to|get from|reach|transfer|arrive)/i.test(q)) return 'airportOrigin';

  if (!/(机场|airport|青岛北站|north railway|胶东|流亭|北京|上海|广州|深圳|济南|天津|武汉|成都|西安|南京|杭州|重庆|beijing|shanghai|guangzhou|shenzhen|jinan|tianjin|wuhan|chengdu|xian|nanjing|hangzhou|chongqing)/i.test(q) && /(市区|五四|栈桥|酒店|民宿|市南|市北|李村|台东|广场|火车站|青岛站|downtown|city cent\w*|hotel|hostel|square)/i.test(q) && /(怎么去|怎么到|怎么走|怎么坐|怎么过去|去|到|get to|get there|reach|arrive|how do|how can|travel)/i.test(q)) return 'cityTransfer';

  return null;
}

const fallback = {
  title: ['请通过官方渠道确认', 'Please confirm with the scenic area'],
  live: ['临时开闭园、实时客流、余票和索道运行等情况会变化。出发前请查看景区官方公告或致电 0532-96616 确认。',
    'Closures, crowd levels, ticket availability and cableway operations can change. Check official notices or call +86 532 96616 before you travel.'],
  unknown: ['现有官方资料不足以确认这个问题。请查看景区官方公告，或拨打 0532-96616 咨询工作人员。',
    'The available official material does not verify this answer. Please check official notices or call scenic area staff at +86 532 96616.']
};

function makeTravelCard(id, index, question, pace, decision, viewing) {
  const [kind, key] = id.split(':');
  const base = {
    id, question,
    sources: []
  };
  if (kind === 'season') {
    const visit = seasonalVisits[key];
    return { ...base, title: visit.title[index], text: visit.text[index], note: visit.note[index],
      areaItems: visit.stops.map(stop => ({ name: stop[index], text: stop[index + 2], question: stop[index + 4] })),
      planning: true, channels: true, weatherLink: CHANNELS.weather, reviewed: SEASON_REVIEWED, sources: officialSources(visit.evidence, index) };
  }
  if (kind === 'view') {
    if (key === 'all' || key === 'light') {
      const ids = key === 'all' ? Object.keys(viewpoints) : ['sunrise', 'sunset'];
      return { ...base, title: (key === 'all' ? ['崂山观景与拍照', 'Laoshan viewpoints and photography'] : ['日出和日落怎么选', 'Where to see sunrise and sunset'])[index],
        text: (key === 'all' ? ['按想看的风景来选。日出、日落、海景、云海、赏月和秋色，都可点开查位置和出行条件。',
          'Choose a view: sunrise, sunset, coastline, clouds, moonlight or autumn colors. Select a topic for locations and access.'] :
          ['清晨看海上日出可考虑仰口狮子峰或雕龙嘴村。傍晚看山海晚霞可考虑太清或巨峰。',
            'For sunrise, consider Lion Peak in Yangkou or Diaolongzui Village. For evening skies, look into Taiqing or Jufeng.'])[index],
        note: ['日出、日落及夜间观景要先核实当天开放和接驳时间。', 'Confirm the day’s opening and shuttle times for dawn, sunset or evening visits.'][index],
        areaItems: ids.map(item => {
          const detail = viewpoints[item];
          return { name: detail.title[index], text: detail.text[index], question: detail.ask[index] };
        }), channels: true, sources: officialSources([...new Set(ids.flatMap(item => viewpoints[item].evidence))], index) };
    }
    const detail = viewpoints[key];
    const easy = viewing?.easySunrise;
    let text = easy ? [
      '想少爬山看日出，可以先选海边，考虑东临黄海的雕龙嘴村并核实当天可达的观景位置。想登高俯瞰仰口湾，再考虑仰口狮子峰。',
      'For a coastal sunrise with less climbing, start with Diaolongzui Village on the Yellow Sea and confirm which viewpoints you can reach. For views above Yangkou Bay, consider Lion Peak.'
    ][index] : detail.text[index];
    if (viewing?.shortWindow) text += [
      ' 时间只够一两个小时的话，优先选离你已知出发点近的海边，预留换乘和步行时间。',
      ' With only an hour or two, prioritize a shore viewpoint near your starting point and allow time for transfers and walking.'
    ][index];
    if (viewing?.transit) text += [
      ' 去仰口可乘地铁 11 号线到浦里站 A 口，再换 620 或 926 路。查当日首班地铁和公交，提前确认能否在日出前到达。',
      ' For Yangkou, take Metro Line 11 to Puli Exit A and change to bus 620 or 926. Check the first metro and bus to see whether you can arrive before sunrise.'
    ][index];
    const seasonNote = key === 'coast' && viewing?.season ? {
      spring: ['春季出发前留意海雾和能见度。', 'In spring, check for sea fog and low visibility.'],
      summer: ['夏季看海时留意高温预警和海滨安全提示。', 'In summer, watch for heat warnings and coastal safety notices.'],
      autumn: ['秋季临近傍晚时，给返程和换乘留够时间。', 'In autumn, leave enough time for the return trip if visiting near dusk.'],
      winter: ['冬季看海先查沿海风况和步道是否结冰。', 'For winter coastal views, check the wind forecast and whether paths are icy.']
    }[viewing.season][index] : '';
    return { ...base, title: detail.title[index], text, note: [detail.note[index], seasonNote].filter(Boolean).join(' '), channels: true,
      tripPanel: detail.planner ? 'planner' : undefined, tripSelection: detail.planner, tripPace: detail.planner ? 'compact' : undefined,
      map: easy ? travelCatalog.mapUrl('青岛崂山雕龙嘴村') : undefined, weatherLink: CHANNELS.weather,
      sources: officialSources(viewing?.transit ? [...detail.evidence, 'transit'] : detail.evidence, index) };
  }
  if (kind === 'directory' || kind === 'area') {
    const opening = ['各点位的开放和通行以景区公告及现场指引为准。', 'Check official notices and follow on-site instructions for openings and access.'];
    if (kind === 'directory') {
      const group = areaGroups[key];
      const ids = group ? listedAreas.filter(area => areaDirectory[area].group === key) : listedAreas;
      const intro = group ? group.access[index] : [
        '崂山官网导览图列出七处游览目的地，按南线、东线、北线查看。点击名称看详细看点和换乘。',
        'The official map lists seven visitor destinations. Browse the south, east and north routes, or select a name for sights and transfers.'
      ][index];
      return { ...base, title: group ? group.name[index] + ['游览区', ' scenic areas'][index] : ['崂山主要游览区', 'Main scenic areas in Laoshan'][index],
        text: intro, areaItems: ids.map(area => {
          const item = areaDirectory[area];
          return { name: item.name[index], text: (group ? '' : areaGroups[item.group].name[index] + ' · ') + item.highlights[index],
            question: index === zh ? item.name[zh] + '有哪些看点？' : 'What are the highlights of ' + item.name[en] + '?' };
        }), note: group ? opening[index] : [
          '另可查询流清湾，官网有独立的景点介绍及“流清—太清”游览资料。' + opening[zh],
          'The scenic area also publishes a separate Liuqing Bay and Liuqing–Taiqing guide. ' + opening[en]
        ][index], channels: true, sources: officialSources(['areaMap', 'transit', 'areaSights',
          ...(ids.includes('hualou') ? ['hualouSights'] : []), ...(group ? [] : ['liuqingSights', 'liuqingRoute'])], index) };
    }
    const area = areaDirectory[key];
    const planner = area.planner ?? (Object.hasOwn(travelCatalog.routes, key) ? key : undefined);
    const directions = key === 'liuqing' ? '' : ' ' + areaGroups[area.group].access[index] + (area.arrival ? ' ' + area.arrival[index] : '');
    return { ...base, title: area.name[index] + [' · 代表看点', ' · Highlights'][index], text: area.highlights[index] + directions,
      note: area.note?.[index] ?? opening[index], tripPanel: planner ? 'planner' : undefined, tripSelection: planner,
      tripPace: planner ? 'compact' : undefined, channels: true, sources: officialSources(['areaMap',
        ...(key === 'liuqing' ? [] : ['transit', key === 'hualou' ? 'hualouSights' : 'areaSights']),
        ...(area.evidence ?? []).filter(key => key !== 'hualouSights')], index) };
  }
  const evidence = keys => keys.map(sourceId => {
    const source = travelCatalog.sources[sourceId];
    return { title: source.title[index], published: source.published, url: source.url };
  });
  if (kind === 'contingency') {
    const config = decision;
    const plan = config.area ? travelCatalog.routes[config.area] : null;
    const support = plan ? plan.sources : ['routes'];
    if (config.kind === 'weather') {
      return { ...base, title: ['天气变化时的出游备选', 'If the weather turns'][index],
        text: ['若遇恶劣天气、步道关闭或景区发布暂停开放通知，先暂停进山计划，按现场指引行动。待景区确认开放后再决定是否入园。',
          'If severe weather, a trail closure or a suspension notice affects the visit, pause the mountain trip and follow staff instructions. Reconsider only once access is confirmed.'][index],
        channels: true, sources: evidence([...new Set([...support, 'notices'])]) };
    }
    const target = travelCatalog.routes[config.target];
    const alternate = config.kind === 'backup';
    return { ...base,
      title: (alternate ? ['备选游览区 · ', 'Alternative area · '] : ['不依赖索道的停留方案 · ', 'Main stops without a cableway · '])[index] + target.name[index],
      text: alternate
        ? ['如果原游览区无法安排，可以把下面的游览区作为备选。请重新核实它的开放和预约，再改行程。',
           'If the original area is unavailable, consider this alternative. Confirm its opening and reservation requirements before changing plans.'][index]
        : ['以下为不依赖索道的主要停留点。请在出发前核实接驳与步道条件，并按现场标识调整。',
           'These main stops do not rely on a cableway. Check shuttle and trail access, then follow on-site signs.'][index],
      note: target.note[index], tripSteps: target.compact.map(point => travelCatalog.points[point].name[index]),
      tripPanel: 'planner', tripSelection: config.target, tripPace: 'compact', channels: true,
      sources: evidence([...new Set([...support, ...target.sources, 'notices'])]) };
  }
  if (kind === 'compare') {
    const keys = [...new Set(decision.areas.flatMap(area => travelCatalog.routes[area].sources))];
    return { ...base, title: ['两个游览区怎么选', 'Compare scenic areas'][index],
      text: ['先比较看点、换乘和需要确认的情况，再打开适合你的行程。', 'Compare highlights, transfers and what to check, then open the plan that fits.'][index],
      compare: decision, sources: evidence(keys), channels: true };
  }
  const warnings = ['先核实景区公告，再按现场指引游览。', 'Check official notices and follow on-site instructions.'];
  if (kind === 'route') {
    if (key === 'all') {
      return { ...base, title: ['崂山游览方案', 'Laoshan visit options'][index],
        text: ['可在「路线规划」选择太清、仰口与华严、九水、巨峰或二龙山，再按体力选择主要停留点或进阶游览。',
          'Choose Taiqing, Yangkou and Huayan, Jiushui, Jufeng, or Erlongshan in the planner. Select main stops or an extended visit.'][index],
        note: warnings[index], tripPanel: 'planner', channels: true, sources: evidence(['routes', 'transit']) };
    }
    const plan = travelCatalog.routes[key];
    return { ...base, title: plan.name[index], text: plan.summary[index], note: plan.note[index],
      tripSteps: plan[pace ?? 'compact'].map(point => travelCatalog.points[point].name[index]),
      tripPanel: 'planner', tripSelection: key, tripPace: pace ?? 'compact', decision, channels: true, sources: evidence(plan.sources) };
  }
  if (kind === 'point') {
    const point = travelCatalog.points[key];
    return { ...base, title: point.name[index],
      text: ['在高德打开同名点位，确认对应的车站、入口或景点后，可由地图规划路线。',
        'Open the named destination in Amap, confirm the correct entrance, station or attraction, and request directions there.'][index],
      note: ['景区内通行请遵循现场标识。', 'Follow on-site signs inside the scenic area.'][index],
      map: travelCatalog.mapUrl(point.map), sources: evidence([point.source]) };
  }
  const foodNote = ['营业、菜单和价格请向商家核实。', 'Check opening hours, menus and prices with the business.'][index];
  if (kind === 'food-near') {
    const entry = travelCatalog.points[travelCatalog.foodSearchAnchors[key]];
    const name = entry.name[index];
    const title = index === zh ? '从接驳点查找餐饮' : 'Find food around the transfer point';
    const text = index === zh
      ? `可用${name}作为地图搜索起点。山上具体有没有餐饮、走过去要多久，请向现场工作人员核实。`
      : `Use ${name} as a starting point for your map search. Ask on-site staff about food on the mountain and how far it is.`;
    return { ...base, title, text, note: foodNote, map: travelCatalog.mapUrl(entry.map + ' 附近餐饮'),
      tripPanel: 'food', sources: evidence([entry.source]) };
  }
  if (key === 'all') {
    return { ...base, title: ['崂山本地特色', 'Laoshan specialties'][index],
      text: ['想吃海鲜，可以看看青山渔村的蛤蜊、炖鱼。想带点小吃，可以看看王哥庄大馒头和崂山茶。走九水方向，也可以看北宅农家菜。你在哪个游览区？可以接着问「仰口附近吃什么」或「那九水呢」。',
        'Try Qingshan Fishing Village for clams and fish stew, Wanggezhuang for steamed buns and Laoshan tea, or Beizhai for farm-style food if you are visiting Jiushui. Tell me your scenic area, for example “What can I eat near Yangkou?”'][index],
      note: foodNote, tripPanel: 'food', sources: evidence(['food', 'wanggezhuang', 'beizhai']) };
  }
  const food = travelCatalog.foods[key];
  return { ...base, title: food.name[index], text: food.text[index], note: foodNote,
    map: travelCatalog.mapUrl(food.map), tripPanel: 'food', tripSelection: key, sources: evidence([food.source]) };
}

function makeCard(id, index, question, pace, decision, viewing) {
  if (id.includes(':')) return makeTravelCard(id, index, question, pace, decision, viewing);
  const data = entries[id];
  return {
    id, question,
    title: data.title[index], text: data.answer[index], note: data.note?.[index],
    reviewed: data.reviewed,
    rows: data.rows?.map(row => [row[index], row[2]]),
    channels: Boolean(data.channels),
    phones: data.phones,
    emergency: data.emergency,
    action: data.action === 'rebooking' ? sources.rebooking[3] : CHANNELS[data.action],
    sources: officialSources(data.evidence, index)
  };
}

function officialSources(keys, index) {
  return keys.map(key => {
    const source = sources[key];
    return { title: source[index], published: source[2], url: source[3] };
  });
}

function guideAnswer(id, language, asOf = new Date()) {
  const card = applyNotices(makeCard(id, language === 'en' ? en : zh), '', language, facts.shanghaiDate(asOf));
  return { type: card.expired ? 'official' : 'answer', id, language, warnings: card.expired ? [card] : [], cards: card.expired ? [] : [card] };
}

function makeWarning(id, q, index, question, dining, viewing) {
  if (id === 'wheelchairCheck' || id === 'strollerCheck') {
    const message = id === 'wheelchairCheck'
      ? ['官网未明确哪些服务点提供轮椅租借、库存和押金。请说明要去的游览区和日期，拨 0532-96616 核实。', 'The official information does not specify wheelchair rental sites, stock or deposits. Call +86 532 96616 with your area and date.']
      : ['官网导览图未标出连续无台阶的推车路线。请说明入口、终点和是否要坐观光车，拨 0532-96616 核实台阶和上下车条件。', 'The official map does not establish a continuous step-free stroller route. Give the entrance, destination and shuttle leg when calling +86 532 96616 to check steps and boarding.'];
    return { id: 'unknown', question, title: fallback.title[index], text: message[index], sources: officialSources(['areaMap'], index) };
  }
  if (viewing) {
    const angles = viewing.id === 'view:moon' ? [
      '赏月取决于月出时刻、月相和当天能见度。查天气后，请看景区公告或拨打 0532-96616 核实夜间开放和返程。',
      'Moon viewing depends on moonrise, phase and visibility. Check the forecast, then use official notices or call +86 532 96616 to confirm evening access and the return trip.'
    ] : ['view:clouds', 'view:autumn', 'view:coast'].includes(viewing.id) ? [
      '当天能见度和观景条件会随天气变化。请查崂山天气预报，再看景区公告，或拨打 0532-96616 核实通行。',
      'Visibility and viewing conditions depend on the day’s weather. Check the Laoshan forecast, then use official notices or call +86 532 96616 to confirm access.'
    ] : [
      '日出、日落时刻随日期变化，能见度取决于天气和观景位置。先查目的地当天的日出日落时刻及天气，再看景区公告，或拨打 0532-96616 核实入园、步道、首班车和返程末班车。',
      'Sunrise and sunset times vary by date. Weather and location affect visibility. Check the times and local forecast for your date, then use official notices or call +86 532 96616 to confirm admission, trail access, and the first and last shuttles.'
    ];
    return { id, question, title: ['先确认当天观景条件', 'Check viewing conditions for your visit'][index],
      text: angles[index], weatherLink: CHANNELS.weather };
  }
  if (id === 'eligibilityCheck') {
    return { id, question, title: fallback.title[index], text: [
      '官网明确列出的半价门票适用于全日制大学及以下在校学生。你所说的学籍能否按这项优惠购票，需凭具体证件向景区核实。请查官方公告或拨 0532-96616。',
      'The published half-price admission rule names full-time students up to university level. Confirm eligibility for your particular enrolment and documents with the scenic area. Check official notices or call +86 532 96616.'
    ][index], sources: officialSources(['standingFares'], index), reviewed: policyCheck.reviewed };
  }
  if (id === 'live' && asksOperatingStatus(q) && /发车|出车|停发|接驳|观光车|班车|\b(?:shuttles?|bus(?:es)?)\b/i.test(q)) {
    return { id, question, title: fallback.title[index], text: [
      '是否还发车要向景区核实。请先查官方公告，或拨 0532-96616，报出乘车点和目的地，确认当天班次与末班车。',
      'Please check official notices or call +86 532 96616 to confirm whether the shuttle is operating. Give your boarding point and destination to check departures and the last service.'
    ][index] };
  }
  const ticket = /余票|抢票|售罄|剩.*票|预约满|还有票|\b(?:tickets? availability|tickets? (?:still )?available|sold out|tickets? left)\b/i.test(q);
  if (id === 'unknown' && travelCatalog.needsChoice(q)) {
    return { id, question, title: ['先选一个游览区', 'Choose one scenic area first'][index],
      text: ['问题涉及多个游览区。可在路线规划先选一个目的地。跨区接驳请查看景区公告或咨询 0532-96616。',
        'Your question covers more than one area. Choose a destination in the planner. Check official notices or call +86 532 96616 for cross-area transfers.'][index],
      tripPanel: 'planner' };
  }
  if (dining) {
    return { id, question, title: ['请向商家核实', 'Check with the business'][index],
      text: ['营业、菜单、价格和过敏原请直接向商家核实。可先查看本地特色和地图。景区通行请咨询 0532-96616。',
        'Confirm hours, menus, prices and allergens directly with the business. Explore local specialties and map links below. For scenic area access, call +86 532 96616.'][index],
      tripPanel: 'food', ticket: false };
  }
  const bloom = /花开|开花|\b(?:in bloom|blooming)\b/i.test(q);
  if (id === 'live' && (bloom || /有雪|积雪|结冰|下雪|冰冻|\b(?:snow|icy|ice)\b/i.test(q))) {
    const conditions = bloom ? ['花开到什么程度会随气温和降雨变化。', 'The stage of bloom varies with temperature and rainfall.']
      : ['积雪和路面结冰情况会随天气变化。', 'Snow cover and ice on paths change with the weather.'];
    const check = ['先查预报和景区最新动态，或拨打 0532-96616 核实通行。',
      ' Check the forecast and the latest scenic area notices, or call +86 532 96616 to confirm access.'];
    return { id, question, title: ['先核实当天景况', 'Check current conditions'][index],
      text: conditions[index] + check[index],
      weatherLink: CHANNELS.weather };
  }
  const message = ticket ? [
    '这里无法确认此时的余票。请通过景区官方购票渠道核实；如需帮助，可拨打 0532-96616。',
    'Ticket availability cannot be confirmed here. Check official booking channels or call +86 532 96616 for help.'
  ][index] : fallback[id][index];
  return { id, question, title: fallback.title[index], text: message, ticket };
}

function makeFieldCard(researched, clause) {
  const { number, question, answer, language, status, sources, urgentPhone } = researched;
  const english = language === 'en';
  const emergency = Boolean(urgentPhone) || [327, 328, 335, 337, 342, 347].includes(number);
  const phones = emergency ? [...new Set([urgentPhone, '110', '119', '120'].filter(Boolean))] : undefined;
  const summary = emergency && !['110', '119', '120', '96616'].every(number => answer.includes(number))
    ? ' ' + emergencyNumbers[english ? en : zh] : '';
  const needsCheck = status === 'v';
  const suffix = needsCheck ? (english ? ' For scenic area information, check the official notices or call +86 532 96616.'
    : ' 景区事项可查官方公告或拨打 0532-96616。') : '';
  return { id: 'field:' + number, title: question,
    question: clause, text: answer + summary + suffix, sources, reviewed: researched.reviewed, answerLanguage: language,
    fieldGuideLink: 'faq.html#q' + number, urgentPhone, phones, emergency,
    badge: english ? { c: 'Documented information', p: 'Planning advice', v: 'Requires confirmation' }[status] : fieldQuestions.labels[status],
    sourceLabel: english ? 'References and verification' : '参考资料与核实入口',
    channels: emergency || needsCheck || sources.some(source => source.url === CHANNELS.notices) };
}

function attachFaq(warning, question, preferred) {
  warning.channels = true;
  warning.faqSearchLink = 'faq.html?q=' + encodeURIComponent(question);
  warning.suggestions = fieldQuestions.related(question, preferred).filter(item => warning.id !== 'field:' + item.number);
  warning.sources ??= [];
  if (!warning.sources.some(source => source.url === CHANNELS.notices)) warning.sources.push({ ...fieldQuestions.officialNotices });
  return warning;
}

// Attach restrictions at the card boundary, including exact FAQ hits and preset cards.
const checkedEntries = new Set(['hours','spring','summer','autumn','winter','cutoff','north','south','east','erlong','transport','booking','refund','freepark']);
function applyNotices(card, query, language, day) {
  const i = language === 'en' ? 1 : 0;
  if (card.id === 'childHeight') {
    const text = understandSpeech(query ?? '');
    const height = text.match(/(\d+(?:\.\d+)?)\s*(厘米|公分|cm\b|centimet(?:er|re)s?\b|米|m\b|met(?:er|re)s?\b)/i);
    const cm = height ? Number(height[1]) * (/厘米|公分|cm|centimet/i.test(height[2]) ? 1 : 100) : null;
    const age = text.match(/(\d{1,2})\s*(?:周?岁|[ -]years?[ -]old)|\bage\s+(\d{1,2})/i);
    const years = age ? Number(age[1] ?? age[2]) : null;
    const free = (cm !== null && cm > 0 && cm <= 140) || (years !== null && years <= 6);
    let lead = '';
    if (free) lead = i ? 'The child qualifies for free scenic admission and shuttle travel with valid ID. ' : (cm !== null && cm <= 140 ? '符合身高免票条件，持有效证件可免景区门票和观光车票。' : '符合年龄免票条件，持有效证件可免景区门票和观光车票。');
    else if (years !== null && years > 6 && years <= 18) lead = i
      ? (cm !== null ? 'The child qualifies for half-price scenic admission; the shuttle is charged at the regular fare. ' : 'Up to 1.4 m tall, admission and shuttle are free. Above that height, this age qualifies for half-price admission; the shuttle is charged at the regular fare. ')
      : (cm !== null ? '按这个年龄和身高，景区门票半价，观光车按原价。' : '还要看身高：不超过 1.4 米时门票和观光车免费；超过 1.4 米时，这个年龄可买半价门票，观光车按原价。');
    else if (cm !== null && cm > 140) lead = i ? 'That height is above the free height limit. Check the child’s age as well. ' : '这个身高超过身高免票线，还要看孩子年龄。';
    card.text = lead + card.text;
  }
  if (card.id === 'seniorFare') {
    const text = understandSpeech(query ?? '');
    const age = text.match(/(\d{2,3})\s*(?:周?岁|[ -]years?[ -]old)|\bage\s+(\d{2,3})/i);
    if (age) {
      const qualifies = Number(age[1] ?? age[2]) >= 60;
      card.text = (i ? (qualifies ? 'Yes, admission is free at that age. ' : 'Under age 60, this senior free-admission rule does not apply. ')
        : (qualifies ? '这个年龄符合长者免门票条件。' : '未满 60 周岁，不能按这项长者政策免门票。')) + card.text;
    }
  }
  const subject = [query, card.title, card.text, card.note].filter(Boolean).join(' ');
  const evidence = new Set(card.sources?.map(source => source.url));
  const alerts = [];
  const route = /^(?:area|route):taiqing$/.test(card.id);
  if (route || facts.taiqing.test(subject) && (facts.cable.test(subject) || facts.trail.test(subject))) alerts.push('cable');
  if (route || facts.trail.test(subject) && /太清|明霞洞|上清宫|垭口|桃园口|taiqing|mingxia|shangqing|yakou|taoyuankou/i.test(subject)) alerts.push('trail');
  if (facts.erlong.test(subject) && /桥|步道|整治|路段|bridge|trail|works|path/i.test(subject)) alerts.push('bridge');
  if (['hours','winter','winterCutoff','field:8','field:438'].includes(card.id)) alerts.push('winter');
  for (const key of alerts) {
    const notice = facts.notices[key];
    const source = officialSources([notice.source], i)[0];
    card.sources ??= [];
    if (!evidence.has(source.url)) { card.sources.push(source); evidence.add(source.url); }
    let note = notice.text[i];
    if (note && !card.text.includes(note) && !card.note?.includes(note)) card.note = [card.note, note].filter(Boolean).join(' ');
    card.channels = true;
    if (notice.until && day > notice.until) {
      card.expired = true;
      card.note += i ? ' This notice has expired. Confirm current arrangements with the scenic area.' : ' 这份公告的适用期已过，请向景区核实当前安排。';
    }
  }
  if (card.id === 'field:51' || card.id === 'price') {
    card.fareTable = true;
    card.supplements = [
      ['太清宫单票 27 元。巨峰索道单程 40 元，仰口 35 元。太清列价 45 元；2026-04-18 公告自 2026-04-24 起停运，恢复另行通知。',
       'Taiqing Palace admission is CNY 27. One-way cableway fares are CNY 40 at Jufeng and 35 at Yangkou. Taiqing lists CNY 45. The notice of 2026-04-18 suspended service from 2026-04-24 pending a reopening announcement.'][i]
    ];
    card.channels = true;
    card.sources.push(...officialSources(['cableFares','taiqingCable'], i));
  }
  if (card.id === 'field:51') {
    card.rows = fareRows.map(row => [row[i], row[2]]);
    card.note = [fareIntro[i], concessions[i]].join(' ');
    card.sources.push(...officialSources(['concessions'], i));
  }
  if (checkedEntries.has(card.id) || ['storage','services','water','lost','map','parking','parkingSpots','charging','accessible','vehicleBooking','childHeight','studentFare'].includes(card.id)) card.reviewed = '2026-12-05';
  card.reviewed ??= REVIEWED;
  return card;
}
function answerQuestion(raw, interfaceLanguage = 'zh', contextArea, contextTopic, preferredAnswerLanguage, asOf = new Date()) {
  const day = facts.shanghaiDate(asOf);
  const researched = fieldQuestions.lookup(raw, preferredAnswerLanguage);
  if (researched) {
    const needsCheck = asksOperatingStatus(normalize(raw)) || researched.status === 'v' || facts.passage(raw);
    const card = applyNotices(makeFieldCard(researched), raw, researched.language, day);
    if (asksOperatingStatus(normalize(raw))) {
      const warning = makeWarning('live', normalize(raw), researched.language === 'en' ? en : zh);
      card.title = warning.title;
      card.note = [warning.text, card.note].filter(Boolean).join(' ');
    }
    if (needsCheck && researched.status !== 'v') { card.badge = null; card.text += researched.language === 'en' ? ' Check official notices or call +86 532 96616 for access.' : ' 请查官方公告或拨 0532-96616 核实通行。'; }
    if (needsCheck || card.expired) attachFaq(card, raw, interfaceLanguage);
    return { type: needsCheck || card.expired ? 'official' : 'answer', id: card.id, language: researched.language, cards: needsCheck || card.expired ? [] : [card],
      warnings: needsCheck || card.expired ? [card] : [], suggestions: card.suggestions, contextArea: null, contextTopic: null, title: card.title, text: card.text };
  }
  const q = normalize(raw);
  const han = /\p{Script=Han}/u.test(q);
  const latin = /[a-z]/i.test(q);
  const englishLead = /^(?:please|is|are|what|where|when|how|can|do|does|which|could|may|i|we|will|would|if|any)\b/i.test(q);
  const language = preferredAnswerLanguage ?? (han ? (englishLead ? 'en' : 'zh') : latin ? 'en' : interfaceLanguage);
  const index = language === 'en' ? en : zh;
  const clauses = raw.normalize('NFKC').split(/[?？；;。！!]|[,，]\s*(?=(?:(?:太清|巨峰|仰口|九水|二龙山)(?:索道|步道|缆车)?|那边|附近|周边)?(?:能否|能不能|能走|能坐|是否开放|可不可以|(?:索道|缆车|联票|门票)?(?:票价|多少钱)|索道多少钱|有(?:啥|什么)|吃(?:啥|什么)|怎么(?:去|走|坐|换|预约|买票)|哪里(?:买票|停车)|门票多少钱|(?:那|还有)?(?:日出|日落|晚霞)(?:呢|几点)|(?:(?:太清|巨峰|仰口|华严|九水|华楼|二龙山)(?:索道|缆车)?)?(?:今天|今儿|明天|现在)(?:还能|能|几点|开放|开(?:门|吗|不)|还开)|(?:and\s+)?(?:where|how|what time|is it)\b))|\s+and\s+(?=(?:is|are|where|when|what|how|can|do|does|will)\b)|(?:和|还有|并且)(?=(?:现在|今天)?(?:能否|能不能|能坐|能走|开不开))|(?:另外(?=哪里|能否|还要)|以及(?=怎么|哪里|几点|能否))/i)
    .map(clause => clause.trim()).filter(Boolean);
  let scope = contextArea;
  let topic = contextTopic;
  let ambiguous = false;
  const usedAreas = new Set();
  let restrictionSubject = '';
  let fareSubject = '';
  const items = (clauses.length ? clauses : ['']).map(clause => {
    let text = understandSpeech(clause);
    if (facts.taiqing.test(text)) restrictionSubject = facts.trail.test(text) ? '太清索道上站 明霞洞 Taiqing upper station Mingxia Cave' : facts.cable.test(text) ? '太清索道 Taiqing cableway' : '太清 Taiqing';
    else if (facts.erlong.test(text)) restrictionSubject = '二龙山 Erlongshan';
    else if (facts.trail.test(text)) restrictionSubject = '明霞洞 Mingxia Cave';
    else if (restrictionSubject && /^(?:(?:现在|今天)?(?:能坐|能走|能不能|开不开|索道多少钱|票价|多少钱)|(?:is|can) (?:it|we ride it))/i.test(text)) text += ' ' + restrictionSubject;
    const fareEntity = text.match(/(观光车|索道|缆车|shuttle|cable)/i);
    if (fareEntity) fareSubject = fareEntity[1];
    else if (/^(?:多少钱|票价|价格|费用|收费吗|how much|price|fare)(?:呢|吗)?[？?]?$/i.test(text) && fareSubject) text += ' ' + fareSubject;
    if (facts.outside(text)) return { id: 'outside', question: clause, query: text };
    const exact = fieldQuestions.lookup(clause, language);
    const targeted = exact ? null : fieldQuestions.targeted(clause);
    const emergency = emergencyIntent(text);
    const urgentField = targeted && [327, 328, 329, 335, 337, 342].includes(targeted.number);
    if (emergency && !urgentField && !exact) return { id: emergency, question: clause, query: text };
    const attrText = (exact || targeted || emergency) ? null : attributeIntent(text);
    if (attrText && monthHoursIntent(text) === attrText) return { id: attrText, question: clause, query: text };
    const primary = priorityIntent(text);
    const unconditional = ['safetyRules', 'complaint', 'pets', 'drones'];
    const current = currentConditions.test(text);
    const liveQuestion = current || requiresLive(text.replace(/\bcurrent season\b/g, 'season'));
    const explicitLive = liveQuestion && /今天|明天|现在|最新|实时|恢复|开放|停运|余票|车位|\b(?:today|tomorrow|now|latest|live|open|running|available)\b/i.test(text);
    const policy = !exact && !urgentField && !current ? visitorPolicy(text) : null;
    if (!urgentField && !unconditional.includes(primary) && (asksOperatingStatus(text) || (policy !== 'entryDocuments' && facts.passage(text))) && !/如果|假如|what if|\bif\b/i.test(text)) {
      return { id: 'live', question: clause, query: text };
    }
    const service = !exact && !urgentField && !current && (!liveQuestion || /(?:wheelchair|guide).*available/i.test(text)) ? (policy ?? serviceIntent(text)) : null;
    if (service && !(targeted?.number === 32 && service === 'freepark')) {
      const row = typeof service === 'number' ? fieldQuestions.get(service, language) : null;
      return { id: row ? 'field:' + row.number : service, question: clause, query: text, fromGuide: row };
    }
    const variant = urgentField || !primary || (primary === 'pets' && targeted?.number === 459) ? targeted : null;
    const fromGuide = exact ?? (variant && language === 'en' && variant.language !== 'en'
      ? { ...fieldQuestions.get(variant.number, 'en'), urgentPhone: variant.urgentPhone } : variant);
    if (current && !exact && !urgentField && !unconditional.includes(primary)) {
      return { id: 'live', question: clause, query: text };
    }
    if (fromGuide) return { id: 'field:' + fromGuide.number, question: clause, fromGuide };
    if (primary && (unconditional.includes(primary) || !explicitLive)) return { id: primary, question: clause, query: text };
    if (attrText) return { id: attrText, question: clause, query: text };
    const dining = /坑|骗|難吃|难吃|overcharg|scam|complaint/i.test(text) ? null : travelCatalog.diningRequest(text, scope, topic);
    const season = !dining ? travelSeason(text) : null;
    const viewing = !dining ? viewingRequest(text, topic, scope, season) : null;
    const contingency = dining || viewing ? null : decisionEngine.contingency(text, scope);
    const accessibilityDog = /导盲犬|導盲犬|服务犬|服務犬|\b(?:service dog|guide dog)\b/i.test(text);
    const seasonalCondition = season && /花开了吗|开花(?:了)?没|有(?:积)?雪吗|结冰了吗|\b(?:are .* in bloom|is there (?:any )?snow|are .* icy)\b/i.test(text);
    const live = !contingency && !accessibilityDog && (viewing?.live || liveQuestion || seasonalCondition);
    const seasonalVisit = !dining && !viewing && !live && !contingency ? seasonalVisitRequest(text, topic, season) : null;
    if (seasonalVisit) {
      scope = undefined;
      usedAreas.clear();
      topic = seasonalVisit;
      return { id: seasonalVisit, question: clause, query: text };
    }
    const sights = !dining && !viewing && !live && !contingency ? sightseeingRequest(text, scope, topic) : null;
    const directory = sights?.startsWith('directory:');
    const decision = contingency ?? (live || dining || sights || viewing ? null : decisionEngine.request(text, scope));
    if (directory || (viewing?.id && !live)) {
      scope = undefined;
      usedAreas.clear();
    }
    if (dining?.ambiguous || travelCatalog.needsChoice(text) || decision?.type === 'compare' || contingency?.kind === 'weather') {
      ambiguous = true;
      scope = undefined;
    }
    const transferContext = topic === 'sights' && scope && Object.hasOwn(areaDirectory, scope)
      && /^(?:那|那里).*(?:怎么去|怎么走|如何到|怎么坐车)|^(?:then\s+)?how\b.*\bget there\b/i.test(text);
    const contextual = live || dining || sights || viewing ? null : transferContext
      ? (scope === 'erlong' ? 'erlong' : areaDirectory[scope].group) : travelCatalog.followUp(text, scope);
    const suggested = live || dining || sights || viewing ? null : travelCatalog.recommendation(text);
    const decisionId = contingency ? 'contingency:' + contingency.kind : decision?.type === 'compare' ? 'compare:areas' : decision ? 'route:' + decision.area : null;
    const id = live ? 'live' : contingency ? decisionId : dining ? dining.id ?? 'unknown'
      : viewing?.id ?? sights ?? contextual ?? decisionId ?? travelCatalog.classify(text) ?? suggested ?? match(text) ?? 'unknown';
    const transitAreas = ['north', 'south', 'east', 'erlong'].includes(id) ? travelCatalog.areasIn(text) : [];
    const area = sights?.startsWith('area:') ? sights.slice(5)
      : contingency?.target ?? dining?.area ?? travelCatalog.areaFrom(id) ?? (transitAreas.length === 1 ? transitAreas[0] : undefined);
    const resolved = contextual || decision?.revised || dining?.followUp ? scope : undefined;
    if (area) {
      usedAreas.add(area);
      scope = usedAreas.size === 1 ? area : undefined;
    }
    if (id !== 'live' && id !== 'unknown') topic = dining ? 'food' : sights ? 'sights' : viewing?.id ?? null;
    return { id, question: clause, query: text, resolved, decision, dining, viewing, pace: decision?.preferences?.pace ?? travelCatalog.paceFor(text) };
  });
  const ids = [...new Set(items.map(item => item.id))];
  const needsVerification = item => ['live','unknown','wheelchairCheck','strollerCheck','eligibilityCheck'].includes(item.id) || item.fromGuide?.status === 'v';
  const warnings = items.filter(needsVerification).map(item => {
    const question = clauses.length > 1 ? item.question : undefined;
    const warning = item.fromGuide ? makeFieldCard(item.fromGuide, question)
      : makeWarning(item.id, item.query, index, question, item.dining, item.viewing);
    applyNotices(warning, item.query ?? item.question, warning.answerLanguage ?? language, day);
    return attachFaq(warning, clauses.length > 1 ? item.question : raw, language);
  });
  const cards = ids.map(id => items.find(item => item.id === id)).filter(item => !needsVerification(item)).map(item => {
    const question = clauses.length > 1 ? item.question : undefined;
    const card = item.fromGuide ? makeFieldCard(item.fromGuide, question)
      : makeCard(item.id, index, question, item.pace, item.decision, item.viewing);
    if (item.resolved) {
      const area = areaName(item.resolved, index);
      card.followUp = index === zh ? '接续上文：' + area : 'Continuing from: ' + area;
    }
    return applyNotices(card, item.query ?? item.question, card.answerLanguage ?? language, day);
  }).filter(card => {
    if (!card.expired || /^(?:area|route|compare|directory):/.test(card.id)) return true;
    warnings.push(attachFaq(card, card.question ?? raw, language));
    return false;
  });
  const firstWarning = warnings[0];
  if (!cards.length) {
    const id = warnings.some(item => item.id === 'live') ? 'live' : firstWarning.id;
    const suggestions = firstWarning.suggestions;
    return { type: 'official', id, language, cards, warnings, suggestions,
      title: firstWarning.title, text: firstWarning.text, contextArea: ambiguous ? null : undefined };
  }
  return { type: warnings.length ? 'mixed' : 'answer', id: ids.join('+'), language, cards, warnings,
    contextArea: ambiguous || usedAreas.size > 1 ? null : scope ?? (topic === 'sights' || /^(?:view|season):/.test(topic ?? '') ? null : undefined), contextTopic: topic };
}

if (typeof module !== 'undefined') module.exports = { answerQuestion, guideAnswer, REVIEWED, CHANNELS, sources };
