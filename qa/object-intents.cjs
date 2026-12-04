'use strict';
const assert = require('node:assert/strict');
const { answerQuestion, CHANNELS } = require('../knowledge');
const cases = [
  {
    key: 'operation', source: 'News-index', facts: ['96616', '96616'],
    zh: '大河东观光车还发车吗|接驳车还出车不|仰口缆车在运行吗|九水步道让通行吗|游客中心营业不营业|太清景区对外开放了吗|大河东的车停发没',
    en: 'Is the Dahedong shuttle still departing?|Are buses operating from Yangkou?|Does the visitor centre remain open?|Is the trail open for walking?|Has the shuttle stopped running?|Can we still catch a shuttle from Dahedong?'
  },{
    key: 'advance booking', source: '6565', facts: ['7 天','seven days'],
    zh: '网上订票能提前几天|票最早啥时候能订|能早几天订门票|门票提前多久放票|预约窗口提前多少天开|提前几天能下单买门票',
    en: 'How far ahead can I book?|How early can we reserve tickets?|How far in advance do reservations open?|How many days ahead can I buy tickets?|When does advance booking open?|How soon before my visit can I book a ticket?'
  },{
    key: 'bag storage',source:'qid-1',facts:['三水检票处','Sanshui'],
    zh:'包能存在哪儿|背包有地方搁吗|想找个地方存包|拉杆箱在哪儿寄放|行李可以先放哪里|哪里能帮忙保管背包',
    en:'Where can I stash a backpack?|Can I leave my suitcase somewhere?|Is there somewhere to store bags?|Where is the left luggage service?|Can we drop off our bags?|Where can my luggage be kept?'
  },{
    key:'palace admission',source:'6407',facts:['27','27'],
    zh:'太清宫要另外花钱吗|进太清宫得再掏钱不|太清宫算在联票里吗|看太清宫用补票吗|大门票包不包太清宫|太清宫还得另付费啊',
    en:'Is Taiqing Palace an extra charge?|Is Taiqing Palace covered by admission?|Do we pay again at Taiqing Palace?|Does my pass cover Taiqing Palace?|Is entrance to Taiqing Palace separate?|Is Taiqing Palace part of the ticket?'
  },{
    key:'child fare',source:'6531',facts:['1.4','1.4'],
    zh:'1.3米的孩子要票吗|我家娃130厘米要花钱不|小朋友一米三得买票吗|娃身高一米四要门票吗|身高135公分的小孩收钱吗|孩子1.35米有优惠吗',
    en:'Does my 1.3 m child pay?|Is admission free for a 130 cm kid?|Does a child 1.35 metres tall need a ticket?|My daughter is 140 cm. Does she pay?|Does my 1.32 meter son get free entry?|What is the admission fee for a child of 135 cm?'
  },{
    key:'senior fare',source:'qid-3',facts:['60','60'],
    zh:'70岁老人要门票吗|爷爷七十了门票免费不|老年人进山收钱吗|六十周岁能免景区门票不|我妈65岁景区怎么收费|长者有门票优惠吗',
    en:'Is admission free for a 70-year-old?|Does my 65 year old dad need a ticket?|Are seniors charged admission?|What concession do older visitors get?|Does grandma get a reduced fare?|At age 60 do I pay for entry?'
  },{
    key:'Jufeng ticket contents',source:'6407',facts:['索道','cableway'],
    zh:'巨峰门票都包啥|巨峰联票包括哪些项目|巨峰票里算观光车吗|巨峰套票管索道吗|巨峰门票涵盖什么|买巨峰的票能坐车不',
    en:'What does the Jufeng ticket include?|What comes with a Jufeng pass?|Is the shuttle covered by my Jufeng pass?|Does a Jufeng ticket cover the cable car?|What is included in Jufeng admission?|What do I get with the Jufeng combo ticket?'
  },{
    key:'winter ticket cutoff',source:'6069',facts:['15:00','15:00'],
    zh:'冬季几点停售|冬天几点就买不了票了|十二月窗口几点停止卖票|一月份售票处几点下班|冬季售票到几点|冬天最晚啥时候还能买票',
    en:'When do ticket sales stop in winter?|When does the ticket counter close in December?|What is the winter box office cutoff?|How late can we buy tickets in January?|When do they stop selling tickets in February?|What time is last ticket sale in winter?'
  },{
    key:'entry documents',source:'6565',facts:['实名','real-name'],
    zh:'进山要带身份证吗|入园查什么证件|检票时要出示身份证不|进景区带护照行吗|刷身份证才能进园吗|入场需要证件原件吗',
    en:'Do I need my passport to enter?|Must I bring ID for entry?|Which documents do I show at the gate?|Can I use a passport for admission?|Should I bring an identity card to get in?|What ID do I need when checking in?'
  },{
    key:'student discount',source:'qid-3',facts:['半价','half'],
    zh:'大学生票半价吗|在校大学生买门票打几折|本科生有门票优惠没|全日制学生进山能便宜些吗|大学生门票打五折不|大学生坐观光车也打折吗',
    en:'Do university students pay half price?|Is admission discounted for undergraduates?|Can college students get a cheaper ticket?|What is the student discount on admission?|Is there a concession for full-time students?|Does the student discount cover the shuttle?'
  }
];
let count=0, failures=0;
for(const c of cases) for(const [i,lang] of ['zh','en'].entries()) for(const question of c[lang].split('|')){
  const r=answerQuestion(question,lang,undefined,undefined,undefined,new Date('2026-12-04T04:00:00Z'));
  const cards=[...r.cards,...r.warnings];
  const body=cards.map(v=>[v.text,v.note].join(' ')).join(' ');
  const official=c.key==='operation';
  const matches=r.type===(official?'official':'answer') && body.toLowerCase().includes(c.facts[i].toLowerCase()) &&
    cards.some(v=>v.sources.some(s=>s.url.includes(c.source))) && (!official||cards.every(v=>v.channels && v.sources.some(s=>s.url===CHANNELS.notices)));
  if(!matches){console.error(c.key,question,'=>',r.type,r.id);failures++;}
  count++;
}
console.log(count-failures+'/'+count+' object + intent rephrasings');
assert.equal(failures,0);

// Boundaries and near misses: check the substance even if two cards share vocabulary.
for (const [question,pattern] of [
  ['一米三的娃要门票吗', /1\.4 米/], ['我家孩子140厘米要买票吗', /符合身高免票条件/],
  ['Does a 141 cm child pay?', /above the free height limit/], ['入园要带身份证吗', /身份证原件或电子二维码/],
  ['凭身份证原件进景区吗', /实名预约/], ['进园时看身份证吗', /身份证原件/], ['入场可以刷身份证吗', /二维码/],
  ['要拿身份证进山吗', /实名/], ['Can I enter with a passport?', /passport.*counter/i],
  ['Can I show my passport at the gate?', /Trip.com.*QR code/i], ['Can I use my passport to get in?', /passport/i],
  ['Is my passport enough for entry?', /own ticket/], ['Is a passport needed for admission?', /QR code/],
  ['车辆预约提前几天', /提前 5 天/], ['How far ahead can I reserve vehicle access?', /five days/i],
  ['70岁老人要门票吗', /符合长者免门票条件/], ['大学生买票打几折', /半价.*观光车按原价/],
  ['网上门票能提早几天买', /7 天/], ['包包搁哪儿', /三水检票处/],
  ['Do tickets go on sale a week before?', /seven days/], ['Can I get into the park with my passport?', /QR code/],
  ['冬天景区窗口最晚几点出票', /15:00/], ['What does the Jufeng ticket include?', /admission alone.*combined ticket includes admission and the sightseeing shuttle.*cableway costs extra/i]
]) assert.match(answerQuestion(question).cards[0]?.text ?? '', pattern, question);
for (const question of ['非全日制大学生票半价吗','Are part-time university students eligible for half price?',
  '过期护照能进吗','游客中心现在营业吗','明天大河东车还发吗','大河东观光车还跑不跑','仰口观光车还有班次吗','大河东接驳车还有吗','Is the Taiqing bus still on?', 'Where can I leave my bags overnight?','Is the Jufeng shuttle running today?']) {
  const r=answerQuestion(question);
  assert.ok(r.warnings.some(w=>w.channels && w.sources.some(s=>s.url===CHANNELS.notices)),question);
}
console.log('34 additional policy, document and availability boundaries passed.');
