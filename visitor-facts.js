'use strict';

// Admission and shuttle are separate columns in the official 2026-06-04 tariff.
// Amounts in each cell are admission / shuttle / combined, in yuan.
const visitorFacts = (() => {
  const tariff = [
    ['南线含巨峰（巨峰、太清、华严、仰口），两日', 'South incl. Jufeng, Taiqing, Huayan & Yangkou · 2 days', '90 / 60 / 150', '60 / 60 / 120'],
    ['南线不含巨峰（太清、华严、仰口），两日', 'South excl. Jufeng (Taiqing, Huayan & Yangkou) · 2 days', '90 / 40 / 130', '60 / 40 / 100'],
    ['巨峰，当日', 'Jufeng · same day', '80 / 40 / 120', '50 / 40 / 90'],
    ['九水含华楼，当日', 'Jiushui incl. Hualou · same day', '60 / 30 / 90', '40 / 30 / 70'],
    ['华楼单区，当日', 'Hualou only · same day', '10 / — / —', '10 / — / —'],
    ['南线及九水一票制，三日', 'South and Jiushui all-area pass · 3 days', '140 / 70 / 210', '90 / 70 / 160'],
    ['二龙山，当日', 'Erlongshan · same day', '50 / — / —', '50 / — / —']
  ];
  const cable = /索道|缆车|纜車|\b(?:cable[ -]?(?:cars?|ways?)|ropeways?|gondolas?)\b/i;
  const taiqing = /太清|\btai\s*qing\b/i;
  const trail = /明霞洞|索道上站|垭口|桃园口|上清宫|yakou|mingxia|upper (?:station|terminal)|taoyuankou|shangqing/i;
  const erlong = /二龙山|黄岭后|塘子观|铁索桥|erlong\s*shan|huanglinghou|tangzi|suspension bridge/i;
  const notices = {
    cable: { source: 'taiqingCable', from: '2026-04-24', text: ['2026-04-18 公告：太清索道自 2026-04-24 起停运，恢复另行通知。', 'Notice dated 2026-04-18: Taiqing cableway service was suspended from 2026-04-24. Reopening requires a separate announcement.'] },
    trail: { source: 'taiqingTrails', from: '2026-09-05', text: ['2026-08-31 公告：自 2026-09-05 起，垭口经桃园口至太清索道上站、上站至明霞洞岔口、上清宫东侧岔口至上站封闭。公告指引由八水河经龙潭瀑往返明霞洞或上清宫。恢复另行通知。', 'The 2026-08-31 notice closed three paths from 2026-09-05: Yakou via Taoyuankou to the upper station, the upper station to Mingxia Cave junction, and the eastern Shangqing Palace junction to the upper station. The notice directs hikers via Bashuihe and Longtan Waterfall both ways. Reopening requires further notice.'] },
    bridge: { source: 'erlongTrails', from: '2026-10-08', until: '2026-11-30', text: ['2026-10-08 公告将黄岭后铁索桥至塘子观水渠路列为整治路段，公告期限为 2026-10-08 至 2026-11-30。', 'The notice dated 2026-10-08 scheduled works between Huanglinghou suspension bridge and the Tangziguan canal path from 2026-10-08 through 2026-11-30.'] },
    winter: { source: 'season', from: '2026-12-01', until: '2026-12-31', text: ['2026 年接待通告的冬季时段仅列至 2026-12-31。', 'The winter schedule in the 2026 visitor notice only covers dates through 2026-12-31.'] }
  };
  const shanghaiDate = (date = new Date()) => new Intl.DateTimeFormat('sv-SE', { timeZone: 'Asia/Shanghai', year:'numeric', month:'2-digit', day:'2-digit' }).format(date);
  const external = /故宫|长城|颐和园|黄山(?!路)|泰山(?!路)|华山(?!路)|峨眉山|九寨沟|张家界|西湖|趵突泉|长白山|兵马俑|迪士尼|(?:啤酒|青岛市?)博物馆|八大关|栈桥|奥帆中心|\b(?:forbidden city|great wall|summer palace|huangshan|yellow mountains?|mount (?:tai|hua|emei)|taishan|west lake|disneyland|(?:tsingtao|qingdao) (?:beer|brewery) museum|eiffel tower|grand canyon)\b/i;
  function outside(q) {
    if (external.test(q) && !/(?:从|from).*(?:到|to|去).*(?:崂山|laoshan|太清|taiqing|仰口|yangkou)/i.test(q)) return true;
    if (/股票|编程|写代码|Python|排序代码|汇率|总统|选举|发红包|足球比分|做一道数学题|\b(?:stock price|president|election|football score|bitcoin|javascript code|exchange rate)\b/i.test(q)) return true;
    const local = /崂山|嶗山|太清|上清|仰口|华严|华楼|巨峰|九水|二龙山|明霞洞|太平宫|觅天洞|八水河|龙潭|北宅|大河东|道观|\b(?:laoshan|taiqing|jufeng|yangkou|jiushui|huayan|hualou|shangqing|taiping|erlongshan|mingxia)\b/i.test(q);
    const mountain = q.replace(/^(?:请问|想问一下|想问问|去|到)/, '').match(/^([\p{Script=Han}]{2,5}山)(?=风景区|景区|门票|票价|几点|开放|营业|今天|明天)/u);
    if (mountain && !local && !/上山|下山|爬山|登山|进山|这座山|这里的山/.test(mountain[1])) return true;
    const namedLandmark = /[\u4e00-\u9fff]{2,}(?:寺|动物园|植物园|古镇|水族馆|博物院|欢乐谷)|\b(?:mount|mt\.)\s+[a-z]+|\b[a-z]+\s+(?:abbey|cathedral|palace|castle)\b/i.test(q);
    if (!local && namedLandmark) return true;
    const namedSite = /(?:博物馆|国家公园|动物园|游乐园|迪士尼|水族馆|缆车公园)|\b(?:museum|aquarium|theme park|national park|zoo)\b/i;
    return namedSite.test(q) && !/崂山|laoshan/i.test(q);
  }
  function passage(q) {
    if (/导盲犬|服务犬|心脏|入园规定|宠物|带狗|轮椅|婴儿车|停车|退票|优惠|预约|\b(?:wheelchair|stroller|dog|refund|booking|parking)\b/i.test(q)) return false;
    return /能(?:不能|否|不|够)?(?:步行|走|通行|爬|进山|进去|入园|坐索道|坐缆车)|可(?:不可以|以)(?:通行|入园)|(?:可以|可否)(?:从|走|进|坐|爬|步行)|走得通|步道通吗|通不通|让不让进|走得过去吗|还能走吗|能走吗|开不开|停没停|能坐吗|是否(?:通行|开放|停运)|\b(?:can|could|may) (?:i|we|visitors|tourists|hikers) (?:still )?(?:hike|walk|ride|enter|cross|access|take (?:the |a )?(?:cable|gondola|shuttle))\b|\b(?:is|are)\b.*\b(?:passable|open to (?:hikers|visitors)|still closed|suspended|in service)\b/i.test(q.replace(/可以\s+/g, '可以'));
  }
  return { tariff, cable, taiqing, trail, erlong, notices, shanghaiDate, outside, passage };
})();
if (typeof module !== 'undefined') module.exports = visitorFacts;
