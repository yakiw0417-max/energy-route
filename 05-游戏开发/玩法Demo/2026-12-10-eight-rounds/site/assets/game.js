
'use strict';

const art = {
  splash: document.querySelector('#scene').src,
  port: './assets/images/port.jpg',
  redSea: './assets/images/redSea.jpg',
  loading: './assets/images/loading.jpg',
  berth: './assets/images/berth.jpg',
  strait: './assets/images/strait.jpg',
  tanks: './assets/images/tanks.jpg',
  canal: './assets/images/canal.jpg',
  sea: './assets/images/sea.jpg'
};

const names = ['能源安全', '经济高效', '环境友好', '设施安全'];
const letters = ['A', 'B', 'C'];
const delay = 1050;

function priorityOptions(left, right, twoExportMarkets = false) {
  return [
    {title:'先给' + left, text:right + '欠交按合同赔付。', cash:0, scores:[0,-1,0,0]},
    {title:'先给' + right, text:left + '欠交时赔 $2M。' + (twoExportMarkets ? '' : '若国内欠交，能源安全另扣 1 分。'), cash:0, scores:[0,2,0,0]},
    {title:'两边各一半', text:'按实际到货量对半分，各自最多收到本方订单量。', cash:0, scores:[0,0,0,0]}
  ];
}

const rounds = [
  {
    year: '2017', oil: 50, scene: 'port',
    tasks: [
      { title: '定航线', copy: '产油国开始联合减产，模拟油价回稳。集团手里有 40 万桶油。海湾内的老炼厂急着开工，鹿特丹的新买家出价更高，但要求按交货窗口靠港。',
        options: [
          { title: '卖给国内老炼厂', text: '走海湾内近路，5 天靠港，客户可接收 40 万桶。', cash: 1, volume: 40, scores: [1,1,0,0] },
          { title: '经苏伊士去鹿特丹', text: '约 19 天，可交 40 万桶。有 38% 概率延误，少交 12 万桶并损失 $7M。', cash: 4, volume: 40, scores: [0,2,0,0], risk: [.38,12,7,'红海及运河延误'] },
          { title: '绕好望角去鹿特丹', text: '约 35 天，避开曼德海峡和苏伊士运河。买家最多接收 35 万桶。', cash: 2, volume: 35, scores: [0,1,0,0] }
        ] },
      { title: '签采购合同', copy: '航线定了，采购员等你确认这趟能锁多少油。',
        options: [
          { title: '签三年长约', text: '锁定 40 万桶，先付定金，改量需付违约费。', cash: -2, volume: 40, scores: [0,1,0,0] },
          { title: '全部走现货', text: '先锁 21 万桶，省一笔钱，后续可灵活改量。', cash: 1, volume: 21, scores: [0,-1,0,0] },
          { title: '签短约，再补采', text: '先锁 32 万桶，今天无需垫钱。', cash: 0, volume: 32, scores: [0,0,0,0] }
        ] },
      { title: '找船', copy: '货量已经锁定。船务经纪手上有三种舱位方案。',
        options: [
          { title: '买一艘二手油轮', text: '整船可装 40 万桶，自有船可用于后续订单。', cash: -34, volume: 40, asset:26, ownShip:true, scores: [0,-2,0,0] },
          { title: '现租一班船', text: '支出较低，这趟可装 26 万桶。', cash: -6, volume: 26, scores: [0,1,0,0] },
          { title: '与同行拼船', text: '可装 32 万桶。', cash: -12, volume: 32, scores: [0,0,0,0] }
        ] }
    ]
  },
  {
    year: '2018', oil: 70, scene: 'sea',
    tasks: [
      { title: '换港口', copy: '贸易限制恢复，市场担心供应收紧。银行暂停转账，保险公司复核保单，原买家暂缓接货。油轮已在阿拉伯海，合同窗口快关了。',
        options: [
          { title: '改港卸货', text: '付款、保险和接货条件确认后，改去阿拉伯海东岸的备选港，按时交 40 万桶。', cash: -6, volume: 40, scores: [0,-1,0,0] },
          { title: '等原买家', text: '油轮在海上继续等，窗口内只能交 19 万桶。', cash: -1, volume: 19, scores: [0,1,0,0] },
          { title: '先卸一批', text: '先卸已获接收安排的一批，按时交 34 万桶，余货留船等候。', cash: -3, volume: 34, scores: [0,0,0,0] }
        ] },
      { title: '办手续', copy: '银行、港口和保险公司重新审查承运资格、保单和货权。你要确定这笔订单的手续方案。',
        options: [
          { title: '全面合规复核', text: '更新登记和保险，核对全部单据，避开本题的扣货风险。', cash: -3, scores: [0,-1,0,2] },
          { title: '选低价高风险方案', text: '查验概率 55%，若触发，少交 14 万桶并损失 $6M。', cash: -.5, scores: [0,1,0,-2], risk: [.55,14,6,'查验扣货'] },
          { title: '请第三方审计', text: '保单先不更换，查验概率 12%。若触发，少交 5 万桶并损失 $2M。', cash: -1.8, scores: [0,0,0,1], risk: [.12,5,2,'查验扣货'] }
        ] },
      { title: '先给谁', copy: '国内炼厂库存告急，海外客户也在等。按时到货的油先给哪一边？',
        options: [
          { title: '国内炼厂优先', text: '先补国内订单，海外欠交按合同赔付。', cash: 0, scores: [0,-1,0,0] },
          { title: '海外客户优先', text: '先保海外合同。国内欠交时赔 $2M，能源安全另扣 1 分。', cash: 0, scores: [0,2,0,0] },
          { title: '两边各一半', text: '按实际到货量平分，各自最多收到本方订单量。', cash: 0, scores: [0,0,0,0] }
        ] }
    ]
  },
  {
    year: '2019', oil: 64, scene: 'strait',
    tasks: [
      {title:'走哪条路', copy:'霍尔木兹海峡附近接连发生油轮遇袭，战争险上涨。湾内有常规和护航窗口，也可以启用海峡外的备用货。',
        options:[
          {title:'走霍尔木兹', text:'基准可交 40 万桶。事故概率 45%，投保前少交 18 万桶、损失 $10M。', cash:-2, volume:40, scores:[0,0,0,-2], risk:[.45,18,10,'海峡航行事故']},
          {title:'换海峡外备用货', text:'从阿曼湾一侧另行装船，接驳多烧油，按时交 22 万桶。', cash:-5, volume:22, scores:[0,-2,-1,0]},
          {title:'走霍尔木兹，安排护航', text:'基准可交 40 万桶。事故概率 13%，投保前少交 5 万桶、损失 $4M。', cash:-4, volume:40, scores:[0,-2,0,1], risk:[.13,5,4,'护航途中发生事故']}
        ]},
      {title:'保险', copy:'战争险报价上涨。保险经纪给出三份方案，你要决定由谁承担航线风险。',
        options:[
          {title:'买足战争险', text:'若遇事故，本回合货损和现金损失减半。', cash:-3, coverage:.5, scores:[0,-1,0,2]},
          {title:'由公司自担风险', text:'当前保费为零，事故损失由公司承担。', cash:0, coverage:1, scores:[0,0,0,-2]},
          {title:'与同行共保', text:'与同行分担，事故货损和现金损失减半。', cash:-1.5, coverage:.5, scores:[0,0,0,1]}
        ]},
      {title:'先给谁', copy:'国内电厂库存见底，海外炼厂也在等油，延误还可能产生违约金。谁先拿到这一批货？',
        options:priorityOptions('国内电厂','海外炼厂')}
    ]
  },
  {
    year: '2020', oil: 42, scene: 'tanks',
    tasks: [
      {title:'存还是卖', copy:'疫情压低需求，炼厂储罐已满，油轮在港外等了十天。客户同意在指定海上交接点签收。',
        options:[
          {title:'租浮仓船交接', text:'在合同约定的海上交接点由客户签收，按时交 40 万桶。', cash:-5, volume:40, scores:[0,-1,0,1]},
          {title:'降价出售', text:'尽快卖给可马上提货的客户，按时交 20 万桶，少回款 $2M。', cash:-2, volume:20, scores:[0,1,0,0]},
          {title:'卖一批，浮仓交一批', text:'可立即出售的货先卖，其余走浮仓，两批按时签收 32 万桶。', cash:-2.5, volume:32, scores:[0,0,0,0]}
        ]},
      {title:'加入信息共享？', copy:'G20 能源部长会成立跟踪小组。公司驻会代表问，是否跟进各国措施和港口动态？',
        options:[
          {title:'加入信息共享', text:'尽早掌握各国措施，减少误判；末期冲击损失减半。', cash:-.8, sharedInfo:true, scores:[0,1,0,1]},
          {title:'自行跟踪消息', text:'由公司自己收集信息，节省外部费用。', cash:0, scores:[0,-1,0,0]},
          {title:'加入共享并提供船期', text:'把公司船期也纳入共享，末期冲击损失减半。', cash:-1.4, sharedInfo:true, scores:[0,1,0,2]}
        ]},
      {title:'先给谁', copy:'医院和公交急需用油，海外合同也到了交付期。你要给有限的到货量排优先级。',
        options:priorityOptions('国内客户','海外客户')}
    ]
  },
  {
    year: '2021', oil: 70, scene: 'canal',
    tasks: [
      {title:'等还是绕', copy:'苏伊士运河搁浅堵航。公司船已到南口，另一艘合作船在好望角航线上，国内单可用本地库接驳。',
        options:[
          {title:'等苏伊士复航', text:'留在运河队列等候，窗口内可交 24 万桶。', cash:-.5, volume:24, scores:[0,1,0,0]},
          {title:'启用好望角合作船', text:'立刻通过换货合同锁舱，多烧油，窗口内可交 34 万桶。', cash:-5, volume:34, scores:[0,-2,-1,0]},
          {title:'先等两天再决定', text:'两天后仍不通就订合作船，可争取 30 万桶按时交付。', cash:-2.5, volume:30, scores:[0,0,0,0]}
        ]},
      {title:'投不投资', copy:'需求开始回升。技术经理给出三种油耗和排放方案，你决定这笔钱怎么花。',
        options:[
          {title:'买节能船并优化航线', text:'获得节能船队，降低后续油耗与排放，资产残值 $6M。', cash:-8, asset:6, efficientFleet:true, scores:[0,-2,4,0]},
          {title:'继续用现有船队', text:'保留现金，油耗和排放照旧。', cash:0, scores:[0,1,-2,0]},
          {title:'只优化航线和航速', text:'保留现有船队，小幅降低油耗与排放。', cash:-3, scores:[0,0,2,0]}
        ]},
      {title:'先给谁', copy:'运河堵航后，国内油站库存见底，海外客户合同也有罚则。先保哪一边？',
        options:priorityOptions('国内油站','海外客户')}
    ]
  },
  {
    year: '2022', oil: 100, scene: 'sea', markets:['亚洲','欧洲'],
    tasks: [
      {title:'改不改航线', copy:'地区冲突后，欧洲买家转向中东找货，愿意加价但要求更贵的保险。亚洲老客户也等着这船油。',
        options:[
          {title:'改去欧洲', text:'毛利多 $5M，航程和保险压力增加。基准可交 40 万桶。', cash:5, volume:40, scores:[0,2,0,-2]},
          {title:'保亚洲老客户', text:'少赚 $1M，走熟悉的航线，基准可交 40 万桶。', cash:-1, volume:40, scores:[0,-2,0,1]},
          {title:'改去欧洲，现货补亚洲', text:'净多 $2M，基准可交 40 万桶；补货有 24% 概率延误，少交 6 万桶。', cash:2, volume:40, scores:[0,0,0,-1], risk:[.24,6,0,'现货补货延误']}
        ]},
      {title:'接不接这单', copy:'经纪人来谈另一单运货业务，但要占用主单的亚洲接驳舱位。如果被扣留，主单也会少交。',
        options:[
          {title:'手续齐全才接', text:'核验价格文件、货主和保单，通过审核后承运。', cash:-3, scores:[0,-1,0,2]},
          {title:'接低价高风险方案', text:'有 52% 概率触发扣货，主单少交 20 万桶并损失 $9M。', cash:-.5, scores:[0,1,0,-3], risk:[.52,20,9,'经纪业务扣货']},
          {title:'不接经纪单', text:'放弃额外运费，保留原排班和接驳舱位。', cash:0, scores:[0,-1,0,1]}
        ]},
      {title:'先给谁', copy:'公司可调配中转库存履约。欧洲和亚洲的合同都压在本周，先给哪边？',
        options:priorityOptions('亚洲老客户','欧洲客户',true)}
    ]
  },
  {
    year:'2023–2024', oil:80, scene:'redSea',
    tasks:[
      {title:'走哪条路', copy:'红海商船遇袭增多，巴拿马运河限航又打乱了调船计划。红海航线有常规和护航窗口，也可以绕好望角。',
        options:[
          {title:'走红海常规窗口', text:'基准按时交 22 万桶。48% 概率遇袭，少交 13 万桶、损失 $8M。', cash:-1, volume:22, scores:[0,1,0,-2], risk:[.48,13,8,'红海航段遇袭']},
          {title:'绕行好望角', text:'避开红海，基准按时交 34 万桶。航程变长，油耗和排放增加。', cash:-4, volume:34, scores:[0,-2,-1,0]},
          {title:'走红海，护航并投保', text:'基准按时交 36 万桶。12% 概率出险，少交 5 万桶、损失 $2M。', cash:-3, volume:36, scores:[0,-1,0,0], risk:[.12,5,2,'护航窗口出险']}
        ]},
      {title:'建不建新路线', copy:'G20 新德里宣言强调多货源、多路线。财务提出新油库和备用路线的投资方案。',
        options:[
          {title:'新建油库并开设新路线', text:'第 8 回合库存增加 10 万桶，现货采购享受优惠。资产残值 $12M。', cash:-15, asset:12, storage:10, fullStorage:true, scores:[0,-1,0,0]},
          {title:'维持现有路线', text:'保留现金，继续使用现有油库和路线。', cash:0, scores:[0,1,0,0]},
          {title:'先建一半', text:'第 8 回合库存增加 5 万桶，资产残值 $6M。', cash:-7, asset:6, storage:5, scores:[0,0,0,0]}
        ]},
      {title:'先给谁', copy:'关键航道受阻，国内油站和海外客户都怕断供。按时到货的油先给哪边？',
        options:priorityOptions('国内油站','海外客户')}
    ]
  },
  {
    year:'2025–2026', oil:88, scene:'loading', demand:100, gross:18, domesticShare:.6,
    tasks:[null,
      {title:'用不用备用方案', copy:'霍尔木兹通航仍有压力。本期有 24% 概率遭遇冲击，基础损失为 10 万桶及 $4M；此前加入信息共享可减半。',
        options:[
          {title:'启用备用路线', text:'与同行提前协调，若发生冲击，货损和现金损失减半。', cash:-3, mitigation:.5, scores:[0,-1,0,2]},
          {title:'按现有能力处理', text:'无需额外支出，承担剩余的冲击风险。', cash:0, scores:[0,1,0,-1]},
          {title:'先向同行借油', text:'借 5 万桶成品油补缺，发运量以本期订单为上限。', cash:-1, borrowed:5, scores:[0,0,0,1]}
        ]}, null]
  }
].map(round => ({demand:40,gross:10,...round}));

// 金额单位为百万美元，货量单位为万桶。
const clamp = value => Math.max(0, Math.min(100, value));
const roundMoney = value => Math.round(value * 100) / 100;
const money = value => (value < 0 ? '−' : '') + '$' + Math.abs(roundMoney(value)) + 'M';
const signedMoney = value => value > 0 ? '+' + money(value) : money(value);
const signed = value => value > 0 ? '+' + value : value < 0 ? '−' + Math.abs(value) : '0';
const barrels = value => Number(value.toFixed(2)) + ' 万桶';

function initialState() {
  return { cash: 90, scores: [50,50,50,50], demand: 40, finance: .02, nextCost:0, insuranceDiscount:0, assets:0, storage:0, ownShip:false, sharedInfo:false, efficientFleet:false, fullStorage:false, highStreak:0, lowStreak:0, warnings:0, history:[] };
}

const eventTable = [
  [
    {label:'政府约谈', scene:'loading', demand:-10, copy:'最大客户把部分订单转交给了其他承运商。'},
    {label:'客户投诉', scene:'loading', cash:-4, copy:'客户催问剩余货量，暂缓了这一笔回款。'},
    {label:'政府表扬', scene:'loading', demand:5, copy:'交付稳定，公司获邀优先承接下一批订单。'},
    {label:'行业标杆', scene:'loading', cash:10, finance:.015, copy:'稳定供油获得行业认可，公司拿到奖励和更低的融资报价。'}
  ],[
    {label:'银行抽贷', scene:'tanks', cash:-15, finance:.025, copy:'银行收回部分贷款额度，下一期融资报价也随之上涨。'},
    {label:'授信下调', scene:'tanks', nextCost:3, copy:'银行缩减授信，下期将付出额外的运营与融资成本。'},
    {label:'授信提升', scene:'tanks', finance:.015, copy:'经营账目改善，银行降低下一期融资费率。'},
    {label:'低成本融资', scene:'tanks', cash:10, copy:'公司获得低成本资金支持，账面现金增加。'}
  ],[
    {label:'环保停工', scene:'canal', cash:-15, volume:10, copy:'因排放问题暂停作业，部分货物错过交付窗口。'},
    {label:'罚款或抗议', scene:'canal', cash:-6, copy:'运输排放引起投诉，公司收到整改罚单。'},
    {label:'绿色信贷', scene:'canal', cash:5, copy:'节能航线和减排表现改善，绿色授信资金到账。'},
    {label:'政府补贴或奖项', scene:'canal', cash:10, copy:'减排成效得到认可，公司收到绿色经营补贴。'}
  ],[
    {label:'扣船或事故', scene:'berth', cash:-15, volume:10, copy:'船舶暂停运营并接受调查，部分货量无法按期交付。'},
    {label:'海事检查', scene:'strait', cash:-4, copy:'监管方追加检查，公司需承担检查和延时费用。'},
    {label:'保险折扣', scene:'redSea', cash:4, copy:'船队安全记录改善，保险返利计入本期资金。'},
    {label:'行业安全奖', scene:'redSea', cash:8, insuranceDiscount:1, copy:'公司获得安全经营奖金，下一期另获保费优惠。'}
  ]
];

function eventFor(scores) {
  const metric = scores.reduce((best, score, index) =>
    Math.abs(score - 50) > Math.abs(scores[best] - 50) ? index : best, 0);
  const score = scores[metric];
  if (score >= 46 && score <= 54) return null;
  const tier = score <= 30 ? 0 : score <= 45 ? 1 : score <= 59 ? 2 : 3;
  return {...eventTable[metric][tier], metric, tier, score};
}

function quotas(demand, share = .5) {
  const domestic = Math.round(demand * share * 100) / 100;
  return [domestic, demand - domestic];
}

function allocate(volume, limits, priority) {
  const [left, right] = limits;
  if (priority === 2) {
    const domestic = volume * left / (left + right);
    return [domestic, volume - domestic];
  }
  const first = Math.min(volume, limits[priority]);
  return priority === 0 ? [first, volume - first] : [volume - first, first];
}

function procurementTask(state) {
  const inventory = 80 + state.storage;
  const gap = Math.max(0,state.demand - inventory);
  const full = state.fullStorage ? gap : Math.min(10,gap);
  const partial = Math.min(5,gap / 2);
  const discount = Number(state.ownShip) + 2 * Number(state.fullStorage);
  const price = amount => -roundMoney(amount * (.968 - discount / 10));
  return {title:'补不补货', copy:`成品油库存 ${barrels(inventory)}。本周国内要 ${barrels(quotas(state.demand,.6)[0])}，海外要 ${barrels(quotas(state.demand,.6)[1])}。采购价为 $96.80/桶${discount ? '，现货报价可享本公司的船舶或油库优惠' : ''}。`,
    options:[
      {title:'尽量把缺口补齐', text:`本方案可买 ${barrels(full)}成品油。`, cash:price(full), purchased:full, scores:[0,full > 0 ? -Math.min(3,Math.ceil(full / 5)) : 0,0,0]},
      {title:'先不补货', text:'暂用现有库存，保留现金。', cash:0, purchased:0, scores:[0,1,0,0]},
      {title:'先补一部分', text:`按缺口的一半采购，最多 5 万桶。本次买 ${barrels(partial)}。`, cash:price(partial), purchased:partial,scores:[0,partial > 0 ? -1 : 0,0,0]}
    ]};
}

function finalDispatch(state, picks, random = Math.random) {
  const supply = 80 + state.storage + picks[0].purchased + (picks[1].borrowed ?? 0);
  const factor = (state.sharedInfo ? .5 : 1) * (picks[1].mitigation ?? 1);
  const hit = random() < .24 ? {label:'末期通航冲击', volume:10*factor, cash:4*factor} : null;
  return {volume:Math.max(0,Math.min(state.demand,supply-(hit?.volume ?? 0))), hit};
}

function dispatchTask(state, dispatch) {
  const gap = state.demand - dispatch.volume;
  const lead = dispatch.hit ? `本期通航冲击减少了 ${barrels(dispatch.hit.volume)}可发运量，损失 ${money(dispatch.hit.cash)}。` : '';
  if (gap > 0) {
    const options = priorityOptions('国内','海外');
    options[2] = {...options[2],title:'按 3:2 分',text:'按两边订单比例分货，国内拿六成，海外拿四成。'};
    return {title:'货还差，先给谁', copy:`${lead}目前还能按时发 ${barrels(dispatch.volume)}，两张订单合计缺 ${barrels(gap)}。`, options};
  }
  return {title:'货补齐，留应急油？', copy:`${lead}两张订单都能足额发出。库管问要不要另外付费，替下周备一批油。`,
    options:[
      {title:'留 10 万桶', text:'今天的订单照发，另备 10 万桶供下周应急。', cash:-3, reserve:10, scores:[2,-1,0,0]},
      {title:'不留应急油', text:'本周足额发运，下周沿用工厂计划。', cash:0, reserve:0, scores:[-1,1,0,0]},
      {title:'留 5 万桶', text:'今天照常发运，下周保留一半应急量。', cash:-1.5, reserve:5, scores:[1,0,0,0]}
    ]};
}

function demandAfter(round, event) {
  return round.demand + (event?.demand ?? 0);
}

function settleRound(state, index, picks, random = Math.random, dispatch) {
  const round = rounds[index];
  const demand = state.demand;
  const limits = quotas(demand,round.domesticShare);
  const [leftQuota, rightQuota] = limits;
  const last = index === rounds.length - 1;
  const coverage = picks[1].coverage ?? 1;
  const insuranceDiscount = picks[1].coverage === undefined ? 0 : Math.min(state.insuranceDiscount, -picks[1].cash);
  const shippingDispatch = last ? dispatch ?? finalDispatch(state,picks,random) : null;
  const hits = shippingDispatch ? [shippingDispatch.hit].filter(Boolean) : picks.flatMap(option => {
    if (!option.risk || random() >= option.risk[0]) return [];
    const [, volume, cash, label] = option.risk;
    return [{volume: volume * coverage, cash: cash * coverage, label}];
  });
  let volume = shippingDispatch?.volume ?? Math.max(0,Math.min(demand,...picks.flatMap(option => option.volume ?? [])) -
    hits.reduce((total, hit) => total + hit.volume,0));
  const priority = last ? (shippingDispatch.volume === demand ? 2 : picks[2].priority) :
    round.tasks[2].options.indexOf(picks[2]);
  let split = index === 0 ? null : allocate(volume,limits,priority);
  const scores = [...state.scores];
  if (!split) {
    scores[0] = (volume >= 40 ? 55 : volume >= 35 ? 48 : volume >= 30 ? 46 : 44) + picks[0].scores[0];
  } else {
    const weighted = round.markets ? volume / demand : split[0] / leftQuota * .6 + split[1] / rightQuota * .4;
    scores[0] += (volume === demand ? (last ? 6 : 5) : weighted >= .90 ? -2 : weighted >= .70 ? -3 : -5)
      - Number(!round.markets && priority === 1 && split[0] < leftQuota);
  }
  scores[0] = clamp(scores[0]);

  const event = eventFor(scores);
  if (event?.volume) {
    const before = volume;
    volume = Math.max(0,volume-event.volume);
    event.actualLoss = before - volume;
    if (split) split = allocate(volume,limits,priority);
  }
  const financeFee = roundMoney(demand * round.oil / 100 * state.finance);
  let penalties = 0;
  if (split) {
    const leftMissing = leftQuota - split[0];
    const rightMissing = rightQuota - split[1];
    if (round.markets) {
      penalties = priority === 1 ? (leftMissing > 0 ? 2 : 0) : (leftMissing + rightMissing) * .2;
    } else {
      penalties = rightMissing * .2 + (priority === 1 && leftMissing > 0 ? 2 : 0);
    }
  }
  penalties = roundMoney(penalties);

  const choices = picks.reduce((sum,option) => sum + option.cash,0);
  const cashLoss = hits.reduce((total,hit) => total + hit.cash,0);
  const dispatchFee = last && !state.efficientFleet ? 4 : 0;
  const operating = roundMoney(round.gross - 4 - financeFee - penalties - cashLoss + (event?.cash ?? 0) -
    state.nextCost + insuranceDiscount - dispatchFee);
  const rate = volume / demand;
  const boss = rate < .6 ? -2 : rate >= .8 && operating + choices > 0 ? 2 : 0;
  const highStreak = rate >= .9 ? state.highStreak + 1 : 0;
  const lowStreak = rate < .6 ? state.lowStreak + 1 : 0;
  const streakBonus = highStreak === 3 ? 5 : 0;
  const reliability = (rate === 1 ? 3 : rate >= .9 ? 2 : 0) + streakBonus;
  const beforeLoan = roundMoney(state.cash + operating + boss + reliability);
  const ending = scores[0] < 20 ? '吊销许可' : lowStreak >= 4 || beforeLoan < -20 ? '被解职' : '';
  const loan = !ending && beforeLoan < 0 ? 20 : 0;
  const bossLine = boss < 0 ? '这船油呢？谁在等？' : rate < .8 ? '晚到的也算到了？下次别让我替你解释。' :
    boss > 0 ? '这个季度干得不错，董事会那边我去说。' : '钱花哪了？不过客户没投诉，先记你一功。';
  return {demand,volume,split,limits,rate,scores,hits,event,financeFee,penalties,choices,insuranceDiscount,
    dispatchFee,boss,bossLine,reliability,streakBonus,loan,highStreak,lowStreak,ending,
    domesticTracked:index>0 && !round.markets, reserve:picks[2].reserve, cash:roundMoney(beforeLoan + loan)};
}

function endingFor(state, rate, domesticRate) {
  const early = state.history.at(-1).ending;
  if (early) return early;
  const [energy,economy,environment,safety] = state.scores;
  const value = roundMoney(state.cash + state.assets);
  if (value >= 92 && rate >= .84 && domesticRate >= .85 &&
      energy >= 43 && economy >= 44 && environment >= 45 && safety >= 45) return '金牌调度';
  if (value >= 81) return rate >= .775 ? '稳健经营' : '赚钱但口碑差';
  if (rate >= .775) return domesticRate >= .8 ? '叫好不叫座' : '里外不是人';
  return rate >= .725 ? '照常运转' : '勉强维持';
}

const scene = document.querySelector('#scene');
const start = document.querySelector('#start');
const hud = document.querySelector('#hud');
const ledger = document.querySelector('#ledger');
const panel = document.querySelector('#panel');
panel.addEventListener('cancel', event => event.preventDefault());

let state = initialState();
let roundIndex = 0;
let picks = [];
let dispatchPlan = null;
let roundStarting = state;
let timer;
let busy = false;

const soundToggle = document.querySelector('#sound');
let muted = false;
let audio;

function readyAudio() {
  const Audio = window.AudioContext || window.webkitAudioContext;
  if (!Audio || muted) return Promise.resolve();
  try {
    audio ??= new Audio();
    if (audio.state === 'suspended') return audio.resume().catch(() => {});
  } catch {
    // Browsers without audio support still run the full game.
  }
  return Promise.resolve();
}

const cues = {
  click: [[420,0,.045,.045]],
  popup: [[330,0,.14,.054],[495,.035,.19,.032]],
  eventWarn: [[246,0,.18,.046],[196,.1,.24,.04]],
  eventGood: [[392,0,.15,.042],[523,.09,.22,.037]],
  move: [[390,0,.07,.039],[480,.07,.075,.032],[560,.14,.12,.025]],
  settle: [[290,0,.18,.052],[435,.085,.24,.044],[580,.17,.31,.036]]
};

function sound(cue, delaySeconds = 0) {
  if (muted || audio?.state !== 'running') return;
  for (const [frequency, offset, duration, volume] of cues[cue]) {
    const t = audio.currentTime + delaySeconds + offset;
    const tone = audio.createOscillator();
    const envelope = audio.createGain();
    tone.type = cue === 'click' ? 'triangle' : 'sine';
    tone.frequency.setValueAtTime(frequency, t);
    tone.frequency.exponentialRampToValueAtTime(frequency * (cue === 'click' ? .72 : .98), t + duration);
    envelope.gain.setValueAtTime(.0001, t);
    envelope.gain.exponentialRampToValueAtTime(volume, t + .009);
    envelope.gain.exponentialRampToValueAtTime(.0001, t + duration);
    tone.connect(envelope).connect(audio.destination);
    tone.start(t);
    tone.stop(t + duration + .01);
    tone.onended = () => { tone.disconnect(); envelope.disconnect(); };
  }
}

function clickSound() {
  if (audio?.state === 'running') sound('click');
  else readyAudio().then(() => sound('click'));
}

soundToggle.addEventListener('click', () => {
  muted = !muted;
  soundToggle.textContent = muted ? '音效 关' : '音效 开';
  soundToggle.setAttribute('aria-pressed', String(!muted));
  if (muted && audio?.state === 'running') audio.suspend().catch(() => {});
  if (!muted) clickSound();
});

const sceneImages = Object.fromEntries([...new Set(rounds.map(round => round.scene))].map(key => [key, new Image()]));
for (const [key, img] of Object.entries(sceneImages)) img.src = art[key];

function updateHud(before = state) {
  const animate = !matchMedia('(prefers-reduced-motion: reduce)').matches;
  hud.innerHTML = names.map((name, index) => {
    const value = state.scores[index];
    const changed = value !== before.scores[index];
    return `<div class="metric${changed ? ' changed' : ''}"><span>${name}</span><strong>${value}</strong><div class="track" role="meter" aria-label="${name}" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${value}"><i style="width:${animate && changed ? before.scores[index] : value}%"></i></div></div>`;
  }).join('');
  if (animate) {
    requestAnimationFrame(() => requestAnimationFrame(() =>
      hud.querySelectorAll('.track i').forEach((bar, index) => { bar.style.width = state.scores[index] + '%'; })
    ));
  }
  const latest = state.history.at(-1);
  const complete = latest && picks.length === 3;
  const order = complete ? `${Number(latest.volume.toFixed(2))} / ${barrels(latest.demand)}` : barrels(state.demand);
  ledger.innerHTML = `<div><span>资金</span><strong class="${before.cash !== state.cash ? 'changed' : ''}">${money(state.cash)}</strong></div><div><span>订单</span><strong>${order}</strong></div>`;
}

function displayScene(key) {
  scene.src = art[key];
  scene.alt = {splash:'能源航线，油轮码头启动页', port:'海湾原油码头，油轮正在靠泊', sea:'开阔海域中的待命油轮', strait:'油轮驶过霍尔木兹海峡', tanks:'陆上原油储罐区', canal:'集装箱船搁浅在苏伊士运河', redSea:'红海航段上的油轮', loading:'成品油装车区与待装油罐车', berth:'接受监管的油轮泊位'}[key];
  scene.dataset.scene = key;
  scene.classList.toggle('splash', key === 'splash');
  start.hidden = key !== 'splash';
  hud.hidden = ledger.hidden = soundToggle.hidden = key === 'splash';
  if (!hud.hidden) updateHud();
}

function showPanel({ title, subtitle, content, center = false }) {
  panel.classList.remove('event-positive','event-warning');
  panel.classList.toggle('center', center);
  panel.innerHTML = `<p class="kicker">${subtitle}</p><h1 id="heading" tabindex="-1">${title}</h1>${content}`;
  if (!panel.open) {
    panel.show();
    sound('popup');
  }
  panel.scrollTop = 0;
  panel.querySelector('h1').focus({preventScroll:true});
}

function action(label, listener) {
  const button = document.createElement('button');
  button.className = 'action';
  button.textContent = label;
  panel.append(button);
  button.addEventListener('click', () => {
    clickSound();
    listener();
  }, {once:true});
}

function guide() {
  displayScene('port');
  showPanel({title:'欢迎来到能源航线', subtitle:'玩法引导', center:true,
    content:'<p class="copy">你是能源航线公司的航运调度员。你要选航线、找船、安排卸货，把油按时交给客户。你会看到油轮如何从装港开到卸港，也会了解油价为何变动，以及它怎样影响货值和资金成本。</p>'});
  action('开始值班', beginTask);
}

async function beginTask() {
  clearTimeout(timer);
  panel.close();
  busy = true;
  const key = rounds[roundIndex].scene;
  displayScene(key);
  await sceneImages[key].decode().catch(() => {});
  timer = setTimeout(showTask, delay);
}

function currentTask() {
  const round = rounds[roundIndex];
  if (roundIndex === rounds.length - 1) {
    if (picks.length === 0) return procurementTask(state);
    if (picks.length === 2) return dispatchTask(state,dispatchPlan);
  }
  return round.tasks[picks.length];
}

function showTask() {
  const round = rounds[roundIndex];
  const task = currentTask();
  const oil = picks.length === 0 ? ` · 油价 $${round.oil}/桶` : '';
  showPanel({title:task.title, subtitle:`第 ${roundIndex + 1} 回合 · ${round.year}${oil}`,
    content:`<p class="copy">${task.copy}</p><div class="choice-list">${task.options.map((option, index) =>
      `<button class="choice" type="button" data-option="${index}"><span class="letter">${letters[index]}</span><span><span class="choice-head"><b>${option.title}</b><span class="cost">${option.cash ? signedMoney(option.cash) : ''}</span></span><span class="detail">${option.text}</span></span></button>`
    ).join('')}</div>`});
  panel.querySelectorAll('.choice').forEach((button, index) => {
    button.addEventListener('click', () => choose(index));
  });
  busy = false;
}

function figures(before, after) {
  return '<div class="figures">' + names.map((name, index) => {
    const delta = after.scores[index] - before.scores[index];
    return `<div><span>${name}</span><strong class="${delta > 0 ? 'up' : delta < 0 ? 'down' : ''}">${signed(delta)}</strong></div>`;
  }).join('') + '</div>';
}

function choose(index) {
  if (busy) return;
  busy = true;
  clickSound();
  const before = state;
  const task = currentTask();
  const option = task.options[index];
  picks.push(roundIndex === rounds.length - 1 && picks.length === 2 ? {...option,priority:index} : option);
  state = { ...state, cash: roundMoney(state.cash + option.cash),
    scores: state.scores.map((value, position) => clamp(value + option.scores[position])),
    storage: state.storage + (option.storage ?? 0), fullStorage:state.fullStorage || Boolean(option.fullStorage),
    ownShip:state.ownShip || Boolean(option.ownShip), efficientFleet:state.efficientFleet || Boolean(option.efficientFleet),
    sharedInfo:state.sharedInfo || Boolean(option.sharedInfo) };
  if (roundIndex === rounds.length - 1 && picks.length === 2) dispatchPlan = finalDispatch(state,picks);
  if (picks.length === 3) {
    showSettlement(before);
    return;
  }
  updateHud(before);
  if (before.cash !== state.cash || before.scores.some((value, i) => value !== state.scores[i])) sound('move', .06);
  const detail = option.purchased !== undefined ? '本次采购 ' + barrels(option.purchased) + '。' : option.volume === undefined ? '' :
    (roundIndex === 0 && picks.length === 2 ? '锁定货源 ' : '当前方案最多可交 ') + barrels(option.volume) + '。';
  showPanel({title:option.title, subtitle:'已确认',
    content:`<p class="copy">${detail} 资金变动 <strong>${signedMoney(option.cash)}</strong>。${option.risk ? ' 风险将在回合结算时判定。' : ''}</p>${figures(before, state)}`});
  action('继续', beginTask);
}

const endingCopy = {
  '金牌调度':'公司获得表彰，稳定履约也带来了新的合作机会。',
  '稳健经营':'交付与经营都站稳了脚跟，公司决定继续扩大航线。',
  '赚钱但口碑差':'账面赚钱，但多笔订单迟到，客户开始转单。',
  '叫好不叫座':'客户认可交付，公司账面却承受不起，最终被收购。',
  '里外不是人':'国内供油出现缺口，公司经营也承受了压力。',
  '照常运转':'船队继续运营，公司维持现有业务规模。',
  '勉强维持':'公司仍在运营，交付表现和资金状况都有待改善。',
  '吊销许可':'能源安全指数过低，监管方收回了公司的航线许可。',
  '被解职':'严重欠交或资金危机触及底线，董事会更换了调度员。'
};

function eventEffects(event) {
  return [
    event.cash ? ['本期资金',signedMoney(event.cash)] : null,
    event.volume ? ['按时交付','−' + barrels(event.actualLoss ?? event.volume)] : null,
    event.demand ? ['下期订单',signed(event.demand) + ' 万桶'] : null,
    event.finance ? ['下期融资费率',(event.finance * 100).toFixed(1) + '%'] : null,
    event.nextCost ? ['下期追加成本',money(event.nextCost)] : null,
    event.insuranceDiscount ? ['下期保费优惠',money(event.insuranceDiscount)] : null
  ].filter(Boolean);
}

function showEvent(event, next) {
  const positive = event.tier >= 2;
  const impact = eventEffects(event).map(([label,value]) =>
    `<div><span>${label}</span><strong class="${positive ? 'up' : 'down'}">${value}</strong></div>`).join('');
  showPanel({title:event.label, subtitle:`突发事件 · ${names[event.metric]} ${event.score}`,
    center:true, content:`<p class="copy">${event.copy}</p><div class="figures event-effects">${impact}</div>`});
  panel.classList.add(positive ? 'event-positive' : 'event-warning');
  sound(positive ? 'eventGood' : 'eventWarn',.11);
  action('查看回合结算',next);
}

function showSettlement(before) {
  const result = settleRound(state,roundIndex,picks,Math.random,dispatchPlan);
  state = {...state,cash:result.cash,scores:result.scores,
    warnings:state.warnings + Number(result.boss < 0),highStreak:result.highStreak,lowStreak:result.lowStreak,
    assets:state.assets + picks.reduce((sum,option) => sum + (option.asset ?? 0),0),
    history:[...state.history,result]};
  if (!result.event) {
    showLedger(result,before);
    return;
  }
  panel.close();
  displayScene(result.event.scene);
  updateHud(before);
  showEvent(result.event,() => {
    displayScene(rounds[roundIndex].scene);
    showLedger(result,before);
  });
}

function showLedger(result,before) {
  const round = rounds[roundIndex];
  updateHud(before);
  sound('settle',.08);
  const [left,right] = round.markets ?? ['国内','海外'];
  const hasNext = !result.ending && roundIndex + 1 < rounds.length;
  const details = [
    `按时交付 <strong>${barrels(result.volume)} / ${barrels(result.demand)}</strong>（${pct(result.rate)}）。`,
    result.split ? `${left} ${barrels(result.split[0])}，${right} ${barrels(result.split[1])}。` : '',
    result.reserve !== undefined ? `下周应急储备 ${barrels(result.reserve)}。` : '',
    ...result.hits.map(hit => `${hit.label}，少交 ${barrels(hit.volume)}${hit.cash ? '，损失 ' + money(hit.cash) : ''}。`),
    result.event ? `${result.event.label}${result.event.cash ? '，资金 ' + signedMoney(result.event.cash) : ''}${result.event.actualLoss ? '，少交 ' + barrels(result.event.actualLoss) : ''}${result.event.demand && hasNext ? '，下回合订单 ' + signed(result.event.demand) + ' 万桶' : ''}。` : '',
    result.lowStreak === 2 ? '连续两回合交付不足六成，老板考虑更换调度员。' : ''
  ].filter(Boolean);
  const accounting = [
    '合同毛利 ' + money(round.gross),'运营成本 −$4M','方案合计 ' + signedMoney(result.choices),
    '占用费 ' + signedMoney(-result.financeFee),
    result.dispatchFee ? '末期调度费 ' + signedMoney(-result.dispatchFee) : '',
    result.penalties ? '违约赔付 ' + signedMoney(-result.penalties) : '',
    result.insuranceDiscount ? '保费优惠 ' + signedMoney(result.insuranceDiscount) : '',
    result.boss ? '老板' + (result.boss > 0 ? '奖金 ' : '扣款 ') + signedMoney(result.boss) : '',
    result.reliability ? '履约奖励 ' + signedMoney(result.reliability) : '',
    result.streakBonus ? '含连续履约奖 ' + signedMoney(result.streakBonus) : '',
    state.nextCost ? '上期追加成本 ' + signedMoney(-state.nextCost) : '',
    result.loan ? '紧急贷款 ' + money(result.loan) : ''
  ].filter(Boolean).join('　');
  showPanel({title:`第 ${roundIndex + 1} 回合结算`,subtitle:round.year,
    content:`<p class="copy">${details.join('<br>')}</p>${figures(roundStarting,state)}
    <p class="copy">本回合资金变动 <strong>${signedMoney(state.cash-roundStarting.cash)}</strong><br><span class="detail">${accounting}</span></p>
    <p class="feedback">老板说：“${result.bossLine}”</p>`});
  action(hasNext ? `进入第 ${roundIndex + 2} 回合` : '查看本局结局',() => {
    if (!hasNext) {
      finish();
      return;
    }
    roundIndex++;
    state = {...state,demand:demandAfter(rounds[roundIndex],result.event),
      finance:result.event?.finance ?? .02,insuranceDiscount:result.event?.insuranceDiscount ?? 0,
      nextCost:(result.event?.nextCost ?? 0) + (result.loan ? 4 : 0)};
    picks = [];
    dispatchPlan = null;
    roundStarting = state;
    beginTask();
  });
}

const pct = rate => Number((rate * 100).toFixed(1)) + '%';

function finish() {
  const shipped = state.history.reduce((total,record) => total + record.volume,0);
  const ordered = state.history.reduce((total,record) => total + record.demand,0);
  const domestic = state.history.filter(record => record.domesticTracked);
  const domesticVolume = domestic.reduce((total,record) => total + record.split[0],0);
  const domesticDemand = domestic.reduce((total,record) => total + record.limits[0],0);
  const ending = endingFor(state,shipped / ordered,domesticDemand ? domesticVolume / domesticDemand : 0);
  const end = state.history.at(-1);
  const finalSplit = roundIndex === rounds.length - 1 ?
    `末轮国内 ${barrels(end.split[0])}，海外 ${barrels(end.split[1])}${end.reserve !== undefined ? '，应急储备 ' + barrels(end.reserve) : ''}。` : '';
  const scores = names.map((name,i) => `<div><span>${name}</span><strong>${state.scores[i]}</strong></div>`).join('');
  const report = state.history.map((record,i) =>
    `<div><span>第 ${i+1} 回合</span><strong>${Number(record.volume.toFixed(2))} / ${record.demand} 万桶</strong></div>`).join('');
  const historyNote = [
    '2016 年杭州峰会讨论能源合作与能效。',
    state.history.length >= 4 ? '2020 年 G20 能源部长会成立跟踪小组。' : '',
    state.history.length >= 7 ? '2023 年新德里宣言强调多货源、多路线。' : '',
    state.history.length === 8 ? '2026 年主席声明关注稳定通航和应急准备。' : ''
  ].filter(Boolean).join('');
  showPanel({title:ending,subtitle:`调度记录 · 已完成 ${state.history.length} 回合`,
    content:`<p class="copy">${endingCopy[ending]}</p>
    <p class="copy">公司价值 <strong>${money(state.cash+state.assets)}</strong><br>期末资金 ${money(state.cash)}，资产残值 ${money(state.assets)}。</p>
    <p class="copy">累计按时交付 <strong>${barrels(shipped)} / ${barrels(ordered)}（${pct(shipped/ordered)}）</strong>。${domesticDemand ? '国内交付率 ' + pct(domesticVolume/domesticDemand) + '。' : ''}<br>${finalSplit}</p>
    <div class="figures">${scores}</div><details><summary>各回合交付与新闻背景</summary><div class="figures">${report}</div><p class="copy">${historyNote}</p></details>`});
  action('重新试玩',reset);
}

function reset() {
  panel.close();
  state = initialState();
  roundStarting = state;
  roundIndex = 0;
  picks = [];
  dispatchPlan = null;
  displayScene('splash');
  start.focus();
}

start.addEventListener('click', () => {
  clickSound();
  guide();
});
