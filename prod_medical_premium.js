/* Standard annual rates transcribed from supplied FG3 pages 1–2, CV4 page 1 and 新真全意 image. Columns: M10 male/female, M20 male/female, M30 male/female. */
(function(root){
"use strict";
const FG={"10": [[58140, 63364, 103760, 116279, 142010, 166667], [59034, 63990, 105579, 117809, 144476, 168750], [59928, 64723, 107398, 120220, 146942, 170833], [60822, 65774, 109217, 122756, 149408, 172916], [61716, 66819, 111036, 125204, 151874, 174999], [62750, 67870, 112855, 126849, 154340, 177909], [64032, 68933, 114674, 128505, 156806, 180852], [64398, 69999, 116493, 130170, 159272, 183819], [65292, 71076, 118312, 131841, 161738, 186809], [66186, 72160, 120131, 133524, 164204, 189824], [67837, 73251, 121951, 135211, 166667, 192865], [68453, 73627, 122576, 135968, 168293, 193875], [69072, 74001, 123201, 136725, 169919, 194885], [69762, 74375, 123826, 137482, 171545, 195896], [70656, 74749, 124451, 138236, 173171, 196904], [71566, 75121, 125076, 138993, 175044, 197915], [72444, 75500, 125701, 139748, 177995, 198926], [73469, 75873, 126326, 140505, 180417, 199936], [74232, 76247, 126951, 141263, 181322, 200949], [75391, 76621, 127576, 142019, 182222, 201958], [76028, 77001, 128372, 142772, 183800, 202974], [77542, 77147, 130367, 143152, 185675, 204000], [78380, 77296, 132529, 143639, 188009, 205500], [79914, 77446, 134691, 144644, 190550, 207000], [80760, 77594, 136853, 145649, 193091, 208500], [81606, 77903, 139015, 146654, 195632, 210000], [82454, 78455, 141177, 147659, 198173, 211500], [83299, 79007, 143339, 148664, 200714, 213000], [84148, 79559, 145501, 149669, 203255, 214500], [84994, 80111, 147663, 150674, 205796, 216000], [85839, 80663, 149824, 151679, 208333, 217500], [86972, 81215, 151278, 152684, 210645, 219000], [88102, 81767, 152732, 153689, 212957, 220500], [89233, 82319, 154340, 154694, 215269, 222000], [90364, 82871, 157650, 155699, 217581, 223500], [91495, 83423, 159607, 156704, 219893, 225000], [92627, 83975, 161561, 157709, 222205, 226500], [93756, 84527, 163517, 158714, 224517, 228000], [94888, 85079, 165475, 159719, 227494, 229500], [96018, 85631, 167429, 160724, 230781, 231000], [97151, 86183, 169379, 161730, 234087, 232503], [100453, 86735, 173517, 162953, 236623, 234455], [103753, 87287, 177655, 164176, 239001, 236407], [107057, 88805, 181792, 165399, 241492, 238359], [110356, 90615, 185926, 166622, 243983, 240311], [113657, 92423, 190065, 167845, 246343, 242263], [116954, 94228, 194195, 169068, 248911, 244215], [120254, 96037, 198330, 170291, 250654, 246167], [123551, 97843, 202459, 171514, 252679, 248119], [126763, 99650, 206581, 172737, 254134, 250071], [130055, 101450, 210544, 173960, 280782, 252025], [138890, 107573, 222446, 178462, 296700, 253742], [147724, 113782, 234346, 187270, 312611, 264037], [156556, 119986, 246241, 196265, 328522, 275653], [165387, 126191, 258136, 205258, 344427, 287263], [174216, 132394, 270023, 214247, 360326, 298868], [183044, 138596, 281913, 223234, 376229, 310472], [191872, 144796, 293799, 232218, 392123, 322068], [200692, 150993, 305680, 241196, 408011, 333655], [209515, 157188, 317556, 250169, 423894, 345236], [218329, 163372, 329426, 259136, 439770, 356807], [226997, 169968, 342637, 269629, 444307, 383000], [236201, 176865, 356545, 280566, 448944, 409147], [245794, 184031, 371013, 291960, 453539, 435167], [255762, 191503, 386079, 303796, 458079, 460992], [266132, 199271, 401743, 316111, 462549, 486518]], "20": [[29945, 32520, 53202, 59886, 72844, 84309], [30170, 32548, 53601, 59995, 73354, 84565], [31034, 32896, 54612, 60706, 74703, 85646], [31643, 32926, 55693, 60826, 76155, 85899], [32187, 33276, 56283, 61541, 76945, 86984], [32327, 33626, 56950, 62258, 77838, 88077], [32772, 33976, 57693, 62976, 78848, 89176], [32910, 34327, 58506, 63698, 79958, 90281], [33362, 34680, 59371, 64420, 81144, 91390], [33502, 35033, 60279, 65147, 82393, 92503], [33943, 35387, 60773, 65877, 83714, 93620], [34075, 35419, 61067, 66008, 85061, 93893], [34208, 35450, 61361, 66141, 86464, 94163], [34340, 35483, 61655, 66271, 87898, 94437], [34472, 35516, 61947, 66404, 88558, 94707], [34603, 35549, 62245, 66537, 88913, 94980], [35052, 35581, 62530, 66669, 89170, 95251], [35500, 35613, 62814, 66802, 89427, 95525], [35950, 35648, 63108, 66933, 89627, 95800], [36401, 35679, 63400, 67068, 90239, 96073], [36862, 35713, 64489, 67202, 91141, 96345], [37185, 35747, 65714, 67338, 91946, 96624], [37526, 35781, 66963, 67474, 92755, 96902], [37882, 35816, 68210, 67609, 93587, 97183], [38239, 35851, 69461, 67747, 94413, 97458], [38606, 35885, 70739, 67885, 95248, 97738], [38934, 35919, 71332, 68020, 96915, 98017], [39253, 35955, 71928, 68157, 98595, 98295], [39577, 35991, 72534, 68294, 100300, 98575], [39928, 36025, 73129, 68431, 102060, 98854], [40288, 36061, 73723, 68570, 103836, 99134], [40688, 36240, 73919, 69255, 104191, 100074], [41090, 36413, 74124, 69943, 104604, 101017], [41523, 36600, 74344, 70634, 105010, 101960], [41960, 36790, 74592, 71323, 105437, 102904], [42405, 36984, 74850, 72018, 105878, 103850], [42890, 37206, 75118, 72081, 106393, 103888], [43398, 37451, 75424, 72145, 106920, 103928], [43974, 37704, 75749, 72211, 107476, 103967], [44515, 37981, 76353, 72273, 108098, 104004], [45129, 38256, 77719, 72337, 108747, 104038], [45389, 38300, 78276, 72428, 109513, 104128], [45652, 38343, 78831, 72580, 110451, 104359], [45857, 38541, 79389, 72643, 111386, 104471], [46068, 38741, 79943, 72719, 112427, 104632], [46323, 38984, 80501, 72751, 113767, 104949], [46691, 39337, 81051, 73302, 115381, 105389], [47094, 39722, 81606, 73856, 117400, 106006], [47494, 40105, 82159, 74407, 119602, 106610], [47940, 40530, 82709, 74962, 122160, 107210], [48378, 40950, 83947, 75511, 125324, 108049], [48390, 40962, 84147, 76061, 125550, 108521], [48402, 40974, 84359, 76606, 125831, 108866], [48415, 40983, 84900, 77154, 126254, 109305], [48427, 40992, 85218, 77696, 126278, 109335], [48432, 41001, 85754, 77926, 126295, 109342]]};
const CV=[[2360, 2360, 3850, 3850, 5800, 5800], [2010, 2010, 3335, 3335, 5200, 5200], [2285, 2285, 3700, 3700, 5350, 5350], [2375, 2375, 3890, 3890, 5650, 5650], [2400, 2550, 3900, 4000, 5690, 5800], [2440, 2695, 4095, 4200, 5750, 6200], [2575, 5000, 4335, 7955, 6095, 11300], [3780, 5120, 6560, 8230, 9340, 11720], [5160, 5240, 9105, 8515, 13050, 12150], [6270, 5730, 11045, 9350, 15820, 13350], [7600, 6870, 13165, 11060, 18730, 15860], [9040, 7560, 15395, 12070, 21750, 17400], [11400, 9185, 19100, 14930, 26800, 21500], [14685, 12570, 24455, 19570, 34225, 27200], [18010, 16860, 30050, 26110, 42090, 36100], [23090, 21470, 38570, 33455, 54050, 46300], [23090, 21470, 38570, 33455, 54050, 46300]];
const OLD=[[1895, 1895, 2868, 2868, 4412, 4412], [2166, 2301, 3278, 3484, 5042, 5358], [2301, 2436, 3484, 3689, 5358, 5673], [2436, 2571, 3689, 3893, 5673, 5988], [2571, 2707, 3893, 4099, 5988, 6303], [2707, 3384, 4099, 5123, 6303, 7879], [3248, 3519, 4918, 5327, 7564, 8195], [3789, 4332, 5738, 6558, 8825, 10085], [4332, 4873, 6558, 7377, 10085, 11347], [4873, 5414, 7377, 8197, 11347, 12607], [6496, 6767, 9836, 10247, 15127, 15758], [8662, 8121, 13115, 12296, 20170, 18910], [10827, 9474, 16393, 14345, 25214, 22062]];
function calculate(age,sex,term,fgPlan,rider,riderPlan){
 if(!Number.isInteger(age)||age<0||![10,20].includes(term)||!FG[term][age])throw Error('請輸入有效年齡：10 年期 0～65 歲，20 年期 0～55 歲。');
 if(![0,1].includes(sex)||![10,20,30].includes(fgPlan)||![10,20,30].includes(riderPlan)||!['old','cv'].includes(rider))throw Error('請選擇有效計畫。');
 const end=rider==='old'?75:80,paidAge=age+term,annual=FG[term][age][(fgPlan/10-1)*2+sex],col=(riderPlan/10-1)*2+sex;
 const rateAt = a => rider === 'cv' ? CV[Math.floor(a / 5)][col] : OLD[a < 15 ? 0 : Math.min(12, Math.floor(a / 5) - 2)][col];
 const assumedAnnual = rateAt(end);
 const assumedTotal = assumedAnnual * (90 - end);
 let rc=0,fc=0,after=0;const rows=[];
 for(let a=age;a<=90;a++){
  const rate = a > end ? null : rateAt(a);
  const fg=a<paidAge?annual:0;rc+=rate??0;fc+=fg;if(a>=paidAge)after+=rate??0;
  rows.push({age:a,rider:rate,fg,rc,fc,assumed: a > end ? assumedAnnual : 0});
 }
 return {rows,annual,end,paidAge,after,rc,fc,assumedAnnual,assumedTotal};
}
root.MedicalPremiumMath={calculate,FG,CV,OLD};if(typeof module!=='undefined')module.exports=root.MedicalPremiumMath;if(typeof document==='undefined')return;
const $=id=>document.getElementById(id),money=n=>Math.round(n).toLocaleString('zh-TW')+' 元',form=$('premiumForm');let current;
const defaults=[...form.querySelectorAll('input,select')].map(e=>[e,e.value]);
const fgProductName = '倍愛醫靠';
function setNamedText(element, value) {
  const parts = String(value).split(fgProductName);
  if (parts.length === 1) {
    element.textContent = value;
    return;
  }
  element.replaceChildren();
  parts.forEach((part, index) => {
    if (index > 0) {
      const name = document.createElement('span');
      name.className = 'fg-product-name';
      name.textContent = fgProductName;
      element.append(name);
    }
    element.append(part);
  });
}
function text(id, value) { setNamedText($(id), value); }
function segment(el,years,label,kind,total){const x=document.createElement('div');x.className=kind;x.style.flex=years+' 0 0';setNamedText(x,label);x.title=label;el.append(x)}
function snapshot(){if(!current)return;const a=Number($('inspect').value),row=current.rows.find(r=>r.age===a);text('inspectAge',a);text('snapshot',`附約：${row.assumed ? money(row.assumed)+'（假設）' : money(row.rider)}　｜　倍愛醫靠：${row.fg?money(row.fg):'已繳清，0 元'}　｜　已列費率累計合計：${money(row.rc+row.fc)}`)}
function update(){try{
 const raw=$('age').value.trim();if(!/^\d+$/.test(raw))throw Error('請輸入整數保險年齡。');
 const age=Number(raw),sex=Number($('sex').value),term=Number($('term').value),rider=$('rider').value,fp=Number($('fgPlan').value),rp=Number($('riderPlan').value);
 const r=calculate(age,sex,term,fp,rider,rp);current=r;$('results').hidden=false;text('error','');
 text('riderAnnual',money(r.rows[0].rider));text('fgAnnual',money(r.annual));text('firstTotal',money(r.rows[0].rider+r.annual));text('riderLabel',(rider==='old'?'新真全意':'新實全心意 PLUS')+' M'+rp);text('fgLabel',`${fp} 萬計畫，固定繳 ${term} 年`);
 document.querySelector('.timeline').style.setProperty('--paid',((r.paidAge-age)/(90-age)*100)+'%');
 const riderName = rider === 'old' ? '新真全意' : '新實全心意 PLUS';
 const day = fp * 100;
 text('dmProfile', `${age} 歲・${sex === 0 ? '男性' : '女性'}｜倍愛醫靠 ${fp} 萬・${term} 年期 ＋ ${riderName} M${rp}`);
 if ($('riderTimelinePlan')) text('riderTimelinePlan', `${riderName} M${rp}`);
 if ($('mainTimelinePlan')) text('mainTimelinePlan', `倍愛醫靠 ${fp} 萬方案・繳費 ${term} 年`);
 text('dmBefore', `${age} 歲起至約 ${r.paidAge} 歲繳清。搭配 ${riderName}，附約費率試算至 ${r.end} 歲。`);
 const outpatient = money(10000 + rp * 500);
 const riderBenefits = rider === 'cv' ? [
   `住院實支：每日經常費用限額 ${money(rp * 100)}，每次住院醫療費用限額 ${money(rp * 10000)}。`,
   `住院日額：${money(rp * 100)}／日，同次住院與實支擇優。`,
   `門診手術、特定處置：各項每次限額 ${outpatient}，每次自負額 1,000 元，各項每保單年度限 6 次。`,
   '加護或燒燙傷病房：符合條件時，該次住院醫療費用限額提高為 2 倍，病房期間每日經常費用限額亦提高為 2 倍（提高日數最多 30 日）。',
   '重大住院慰問金：入住加護或燒燙傷病房，符合條件給付 6,000 元，同次住院限 1 次。',
   `每年保險金給付總限額：${money(250000 + rp * 25000)}。`,
   '符合條款所列未經健保給付情形時，實支按實際支付費用的 65% 計算，門診手術與特定處置另扣自負額，各項仍受約定限額限制。'
 ] : [
   `住院實支：每日經常費用限額 ${money(rp * 100)}，每次住院醫療費用限額 ${money(rp * 10000)}。入住加護病房時，該次住院醫療費用限額提高為 2 倍。`,
   `住院日額：${money(rp === 10 ? 1300 : rp * 100)}／日。每日經常費用與住院日額各依同次住院最高 365 日規定辦理。`,
   '門診手術：實支每次限額 10,000 元，定額每次 1,000 元，每保單年度最多 6 次。實支與日／定額擇一申請。',
   '無理賠優惠：連續有效 3 年且無理賠，符合條款時，次一保單年度各項限額、日額及定額提高 20%。'
 ];
 text('dmRiderTitle', `${riderName} M${rp} 理賠重點`);
 $('dmRiderCover').replaceChildren(...riderBenefits.map(benefit => {
   const item = document.createElement('li');
   item.textContent = benefit;
   return item;
 }));
 text('dmDay', money(day) + '／日');
 text('dmMaterials', `第 1～2 年每次 ${money(day * 5)}，第 3 年起每次 ${money(day * 10)}，繳費期間合計最多 10 次。`);
 text('dmAfter', `約 ${r.paidAge} 歲起，倍愛醫靠 繳費期滿後的醫療保障依約至 90 歲。`);
 text('dmHospital', money(fp * 10000) + '／次');
 text('dmCancer', money(fp * 12000) + '／次');
 text('dmCap', money(r.fc * 3.5) + '（主約總繳 × 3.5）');
 const benefitFields = ['dmDay','dmMaterials','dmHospital','dmCancer','dmCap'].map($);
 for (const element of [...$('dmRiderCover').children, ...benefitFields]) {
   const parts = element.textContent.split(/([\d,]+(?= 元))/g);
   element.replaceChildren(...parts.map((part, index) => {
     if (index % 2 === 0) return part;
     const amount = document.createElement('strong');
     amount.className = 'dm-claim-amount';
     amount.textContent = part;
     return amount;
   }));
 }
 text('dmFg', money(r.fc));
 text('dmRider', money(r.rc));
 text('dmTotal', money(r.fc + r.rc));
 text('timelineCaption',`${age} 歲起算 · 約 ${r.paidAge} 歲繳清 倍愛醫靠`);
 $('riderTrack').replaceChildren();$('fgTrack').replaceChildren();
 segment($('riderTrack'),term,'倍愛醫靠 繳費期間，同期續繳附約','rider');segment($('riderTrack'),r.end+1-r.paidAge,'繳清後，附約仍續繳','after');const afterBlock=$('riderTrack').lastElementChild;const afterAmount=document.createElement('strong');afterAmount.textContent=money(r.after);afterBlock.append(afterAmount);const endMarker=document.createElement('span');endMarker.className='rider-end-marker';endMarker.textContent=`費率表至 ${r.end} 歲`;endMarker.title=`本次費率表列至 ${r.end} 歲，實際續保截止日依契約。`;afterBlock.append(endMarker);afterBlock.setAttribute('aria-label',`倍愛繳費期滿後附約保費，${r.paidAge} 至 ${r.end} 歲，合計 ${money(r.after)}`);
 segment($('riderTrack'), 90 - r.end - 1, '假設保費', 'unknown');
 const assumptionAmount = document.createElement('strong');
 assumptionAmount.textContent = money(r.assumedTotal);
 $('riderTrack').lastElementChild.append(assumptionAmount);
 segment($('fgTrack'),term,`固定年繳 ${money(r.annual)}`,'fg');segment($('fgTrack'),90-r.paidAge,'繳清後免繳主約保費','paid');
 for(const id of ['startAge','fgStart'])text(id,age+' 歲');for(const id of ['paidAge','fgPaid'])text(id,r.paidAge+' 歲');
 text('riderTimelineNote',`表內列至 ${r.end} 歲，本次計入 ${r.end-age+1} 筆年繳保費。從 ${r.end+1} 至 90 歲（含），以 ${r.end} 歲年繳 ${money(r.assumedAnnual)} × ${90-r.end} 年，假設保費共 ${money(r.assumedTotal)}。含假設的附約合計 ${money(r.rc+r.assumedTotal)}。實際續保年齡與保費依契約及適用費率。`);text('fgTimelineNote',`第 1～${term} 年繳費，約 ${r.paidAge} 歲繳費期滿。保障期間與繳費期間分開看。`);
 text('afterTotal',money(r.after));text('afterNote',`從 ${r.paidAge} 歲至 ${r.end} 歲，合計 ${r.end-r.paidAge+1} 筆附約保費；已包含在附約總額內，不再重複加計。`);
 text('timelineFgTotal',money(r.fc));
 text('riderTotal',money(r.rc));text('fgTotal',money(r.fc));text('combinedTotal',money(r.rc+r.fc));
 $('inspect').min=age;$('inspect').value=Math.max(age,Number($('inspect').value));snapshot();
 const max=Math.max(r.rc,r.fc,1),x=a=>50+(a-age)/(90-age)*700,y=v=>240-v/max*190;
 const path=key=>r.rows.filter(row=>key!=='rc'||row.age<=r.end).map((row,i)=>(i?'L':'M')+x(row.age).toFixed(2)+','+y(row[key]).toFixed(2)).join(' ');
 $('chart').innerHTML=`<svg viewBox="0 0 800 290" role="img" aria-label="累計保費比較：附約 ${r.rc} 元，倍愛醫靠 ${r.fc} 元"><path d="M50 40V240H750" stroke="#bfd2c7" fill="none"/><text x="50" y="25">累計保費（最高 ${Math.round(max/10000)} 萬元）</text><path d="${path('rc')}" stroke="#2b75a4" stroke-width="4" fill="none"/><path d="${path('fc')}" stroke="#16805b" stroke-width="4" fill="none"/><text x="50" y="270">${age} 歲</text><text x="${x(r.paidAge)}" y="270">${r.paidAge} 歲繳清</text><text x="700" y="270">90 歲</text></svg>`;
 $('rows').replaceChildren();for(const row of r.rows){const tr=document.createElement('tr');if(row.age===r.paidAge)tr.className='boundary';for(const value of [row.age+' 歲',row.assumed ? money(row.assumed)+'（假設）' : money(row.rider),money(row.fg),money((row.rider ?? row.assumed) + row.fg) + (row.assumed ? '（含假設）' : ''),money(row.rc)+(row.rider===null?'（截至 '+r.end+' 歲）':''),money(row.fc)]){const td=document.createElement('td');setNamedText(td,value);tr.append(td)}$('rows').append(tr)}
 }catch(e){current=null;text('error',e.message);$('results').hidden=true}}
form.addEventListener('input',update);form.addEventListener('change',update);form.addEventListener('submit',e=>e.preventDefault());form.addEventListener('reset',e=>{e.preventDefault();defaults.forEach(([el,v])=>el.value=v);$('inspect').value=50;update()});$('inspect').addEventListener('input',snapshot);
const age=$('age');age.addEventListener('focus',()=>age.select());age.addEventListener('click',()=>age.select());age.addEventListener('touchend',()=>requestAnimationFrame(()=>{if(document.activeElement===age)age.select()}));
let closed=[];window.addEventListener('beforeprint',()=>{closed=[...document.querySelectorAll('details:not([open])')];closed.forEach(e=>e.open=true)});window.addEventListener('afterprint',()=>closed.forEach(e=>e.open=false));$('print').addEventListener('click',()=>window.print());$('printDM').addEventListener('click', () => {
  document.body.classList.add('print-medical-dm');
  window.print();
});
window.addEventListener('afterprint', () => document.body.classList.remove('print-medical-dm'));
update();
})(typeof window==='undefined'?globalThis:window);
