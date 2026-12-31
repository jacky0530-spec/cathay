(() => {
'use strict';
const WORK_MONTHS = ['13', '1', '2', '3'];
const UNIT_AWARDS = [4000, 3000, 1500, 1000];
const P = 10000;
const el = id => document.getElementById(id);
const money = value => value.toLocaleString('zh-TW') + ' 元';
const points = value => (value / P).toFixed(1) + 'P';
const normalize = value => String(value ?? '').normalize('NFKC').replace(/\s+/g, '');
const reports = new Map();

function amount(value) {
  const clean = normalize(value).replaceAll(',', '');
  return /^-?\d+(\.\d+)?$/.test(clean) && Number.isFinite(Number(clean)) ? Number(clean) : null;
}

function parseReport(rows) {
  const headerIndex = rows.findIndex(row => row.some(cell => normalize(cell) === '12工責任額') &&
    row.some(cell => normalize(cell).includes('A&H業績FYP')));
  if (headerIndex < 0) throw new Error('找不到高峰速報表表頭。請匯入含 12 工責任額和 A&H 業績 FYP 的檔案。');
  const header = rows[headerIndex].map(normalize);
  const find = label => header.indexOf(label);
  const rawFyp = header.findIndex((label,index) =>
    label.startsWith('累計業績FYP') && (label + normalize(rows[headerIndex+1]?.[index])).includes('不含加計'));
  const ah = header.findIndex((label,index) =>
    label.startsWith('A&H業績FYP') && (label + normalize(rows[headerIndex+1]?.[index])).includes('不含加計'));
  const upper = (rows[headerIndex-1] || []).map(normalize);
  const nameCol = Math.max(find('姓名'), upper.indexOf('姓名'));
  const unitCol = Math.max(find('單位'), upper.indexOf('單位'));
  const departmentCol = Math.max(find('推展處'), upper.indexOf('推展處'));
  const codeCol = Math.max(find('代號'), upper.indexOf('代號'));
  const sequenceCol = Math.max(find('序號'), upper.indexOf('序號'));
  const rankCol = Math.max(find('入選排名'), upper.indexOf('入選排名'));
  const goal = find('12工責任額');
  const productionColumns = WORK_MONTHS.map(month => find(month + '工業績')).filter(index => index >= 0);
  const security = header.findIndex(label => label.startsWith('證券扣除'));
  const retention = find('13個月');
  if ([nameCol,Math.max(unitCol,departmentCol),codeCol,sequenceCol,rankCol,goal,rawFyp,ah].some(index => index < 0)) {
    throw new Error('缺少姓名、單位、代號、序號、入選排名或不含加計的試算欄位。');
  }
  const records = new Map();
  for (const row of rows.slice(headerIndex+1)) {
    const code = normalize(row[codeCol]);
    const name = String(row[nameCol] ?? '').trim();
    if (!code || !name || code === '代號' || name === '姓名') continue;
    if ([rawFyp,ah,goal].every(index => amount(row[index]) === null)) continue;
    const department = normalize(row[departmentCol]) || normalize(row[unitCol]) || '報表未列推展處';
    const record = {
      code, name, department, fyp:amount(row[rawFyp]), target:amount(row[goal]), ah:amount(row[ah]),
      hasMonthlyProduction:productionColumns.some(index => amount(row[index]) > 0),
      summitRank:amount(row[sequenceCol]), rank:amount(row[rankCol]), retention:row[retention] ?? '',
      securities:amount(row[security])
    };
    if (records.has(code)) throw new Error('同一份報表有重複代號，請先核對資料。');
    records.set(code, record);
  }
  if (!records.size) throw new Error('這份高峰速報表沒有可試算的同仁資料。');
  return records;
}

const meetsBase = row => row.fyp !== null && row.target !== null && row.target >= 0 && row.fyp >= 100 * P + row.target;
const meetsAH = row => row.ah !== null && row.ah >= 24 * P;
const meetsBoth = row => meetsBase(row) && meetsAH(row);
const rankAward = rank => Number.isInteger(rank) && rank >= 1 && rank <= 1350 ? (rank <= 20 ? 20000 : rank <= 90 ? 10000 : 5000) : 0;

function calculateAwards(snapshots) {
  const histories = new Map();
  for (const month of WORK_MONTHS) {
    for (const row of snapshots.get(month)?.values() || []) {
      if (!histories.has(row.code)) histories.set(row.code, []);
      histories.get(row.code).push({month,row});
    }
  }
  return Array.from(histories.values(), history => {
    const {month,row} = history.at(-1);
    const hundredMonth = history.find(entry => meetsBase(entry.row))?.month;
    const ahMonth = history.find(entry => meetsBoth(entry.row))?.month;
    const baseAndAH = meetsBoth(row);
    const percent = String(row.retention).trim();
    const rate = amount(percent.replace(/[%％]$/, ''));
    const continuation = rate === null ? null : (rate > 0 && rate <= 1 && !/[%％]$/.test(percent) ? rate*100 : rate);
    const companyAHAmount = meetsAH(row) && (continuation === null || continuation >= 89)
      ? Math.floor((row.ah - 24*P) / P) * 1000 : 0;
    const fypPending = row.fyp !== null && row.target !== null && row.target >= 0 && !meetsBase(row);
    return {
      previewUnitAH:fypPending && meetsAH(row) && !ahMonth ? UNIT_AWARDS[WORK_MONTHS.indexOf(month)] : 0,
      previewCompanyAH:fypPending ? companyAHAmount : 0,
      ...row, month, hundredMonth, ahMonth,
      hundred:UNIT_AWARDS[WORK_MONTHS.indexOf(hundredMonth)] || 0,
      unitAH:UNIT_AWARDS[WORK_MONTHS.indexOf(ahMonth)] || 0,
      rankBonus:baseAndAH ? rankAward(row.rank) : 0,
      companyAH:baseAndAH ? companyAHAmount : 0,
      reviewBase:row.securities !== 0,
      continuation
    };
  }).sort((a,b) => (b.hundred+b.unitAH) - (a.hundred+a.unitAH) || (b.fyp ?? -Infinity) - (a.fyp ?? -Infinity));
}

window.SummitBonus = { months: WORK_MONTHS, calculateAwards };
if (!el('keepSnapshots')) return;

function targetGaps(row) {
  return {
    hundred:row.fyp === null || row.target === null || row.target < 0 ? null : Math.max(0,100*P + row.target - row.fyp),
    health:row.ah === null ? null : Math.max(0,24*P - row.ah)
  };
}

const hasProduction = row => row.fyp > 0 || row.ah > 0 || row.hasMonthlyProduction;
const precisePoints = value => (value/P).toLocaleString('zh-TW',{minimumFractionDigits:1,maximumFractionDigits:4}) + 'P';
const gapLabel = gap => '差 ' + precisePoints(gap);

function renderGaps(records) {
  const body = el('gapRows');
  body.replaceChildren();
  for (const row of records) {
    if (!hasProduction(row)) continue;
    const gaps = targetGaps(row);
    if (!(gaps.hundred > 0 || gaps.health > 0)) continue;
    const entry = body.insertRow();
    entry.insertCell().textContent = row.name + '（' + row.department + '・' + row.month + ' 工）';
    for (const gap of [gaps.hundred,gaps.health]) {
      const cell = entry.insertCell();
      cell.textContent = gap === null ? '待核對' : gap === 0 ? '已達標' : gapLabel(gap);
      if (gap > 0) cell.className = 'conditional';
    }
  }
  el('gapEmpty').hidden = body.rows.length > 0;
  el('gapTable').hidden = body.rows.length === 0;
}

function summarizeDepartments(records) {
  const departments = new Map();
  for (const row of records) {
    if (!departments.has(row.department)) {
      departments.set(row.department,{count:0,fyp:0,ah:0,hasFyp:false,hasAH:false,hundred:0,unitAH:0,rankBonus:0,companyAH:0});
    }
    const group = departments.get(row.department);
    group.count++;
    for (const key of ['fyp','ah','hundred','unitAH','rankBonus','companyAH']) group[key] += row[key] ?? 0;
    group.hasFyp ||= row.fyp !== null;
    group.hasAH ||= row.ah !== null;
  }
  return [...departments.entries()].sort(([a],[b]) => a.localeCompare(b,'zh-TW'));
}

function renderDepartmentTotals(records) {
  const body = el('departmentRows');
  body.replaceChildren();
  for (const [department,group] of summarizeDepartments(records)) {
    const row = body.insertRow();
    const unit = group.hundred + group.unitAH;
    for (const value of [department,group.count,group.hasFyp ? points(group.fyp) : '待核對',
      group.hasAH ? points(group.ah) : '待核對',money(group.hundred),money(group.unitAH),
      money(unit),money(unit*.4)+'／'+money(unit*.6),money(group.rankBonus),money(group.companyAH)]) {
      row.insertCell().textContent = value;
    }
  }
}

const hasRank = rank => Number.isInteger(rank) && rank > 0;
function sortDetails(records) {
  const index = row => hasRank(row.summitRank) ? row.summitRank : Infinity;
  return [...records].sort((a,b) => (index(a) - index(b)) || 0);
}

function renderResults() {
  const records = calculateAwards(reports);
  renderGaps(records);
  renderDepartmentTotals(records);
  const total = key => records.reduce((sum,row) => sum + row[key],0);
  const hundred = total('hundred'), health = total('unitAH'), unit = hundred + health;
  el('hundredTotal').textContent = money(hundred);
  el('healthTotal').textContent = money(health);
  el('unitTotal').textContent = money(unit);
  el('splitTotal').textContent = money(unit*.4) + '／' + money(unit*.6);
  el('splitDetail').textContent = '推展處 40% ／ 單位 60%';
  const body = el('bonusRows');
  body.replaceChildren();
  for (const row of sortDetails(records)) {
    const tr = body.insertRow();
    const gaps = targetGaps(row);
    const awardDetail = (prize, month, gap) => {
      if (prize) return [money(prize), month+' 工達標', 'award'];
      if (gap === null) return ['待核對', '', ''];
      if (hasProduction(row) && gap > 0) return ['未達標', gapLabel(gap), 'inline-gap'];
      return ['未達標', '', ''];
    };
    const estimate = row.hundred + row.unitAH + row.rankBonus + row.companyAH;
    const details = [
      [row.name,row.department+'・'+row.month+' 工速報'],
      [hasRank(row.summitRank) ? row.summitRank.toLocaleString('zh-TW') : '—',''],
      [row.fyp === null ? '待核對' : points(row.fyp), row.reviewBase ? '證券 P 待核對' : ''],
      [row.target === null ? '待核對' : points(row.target),''],
      [row.ah === null ? '待核對' : points(row.ah),''],
      awardDetail(row.hundred,row.hundredMonth,gaps.hundred),
      row.previewUnitAH ? [money(row.previewUnitAH) + '（預估）', 'FYP 未達標・' + gapLabel(gaps.hundred), 'inline-gap']
        : !row.unitAH && gaps.hundred > 0
        ? ['未達標', 'FYP ' + gapLabel(gaps.hundred) + (gaps.health > 0 ? '・A&H ' + gapLabel(gaps.health) : ''), 'inline-gap']
        : awardDetail(row.unitAH,row.ahMonth,gaps.hundred === null ? null : gaps.health),
      [row.rankBonus ? money(row.rankBonus) : '—',row.rankBonus ? (row.rank <= 20 ? '首席團' : row.rank <= 90 ? '名次獎' : '入選獎')+'・待核定' : '','conditional'],
      row.previewCompanyAH ? [money(row.previewCompanyAH) + '（預估）', 'FYP 未達標・' + gapLabel(gaps.hundred), 'inline-gap'] : [row.companyAH ? money(row.companyAH) : '—',row.companyAH ? '資格待核定' : row.continuation !== null && row.continuation < 89 ? '繼續率未達 89%' : '','conditional'],
      [money(estimate),row.rankBonus || row.companyAH ? '含待核定獎金' : '','estimate']
    ];
    for (const [value,note,className] of details) {
      const cell = tr.insertCell();
      cell.textContent = value;
      if (className) cell.className = className;
      if (note) {
        const detail = document.createElement('small');
        detail.textContent = note;
        cell.append(detail);
      }
    }
  }
  el('results').hidden = false;
  el('resultsTitle').textContent = '試算結果｜已匯入 ' + WORK_MONTHS.filter(month => reports.has(month)).join('、') + ' 工';
}

const snapshotStorage = 'cathay-bonus-month-history-v1:' + location.pathname;
const keepSnapshots = el('keepSnapshots');

function describeSnapshots() {
  const loaded = WORK_MONTHS.filter(month => reports.has(month));
  const missing = loaded.length ? WORK_MONTHS.slice(0,WORK_MONTHS.indexOf(loaded.at(-1))).filter(month => !reports.has(month)) : [];
  el('snapshotMonths').textContent = loaded.length ? '已匯入：' + loaded.join('、') + ' 工' : '尚未匯入速報。';
  el('snapshotWarning').textContent = missing.length
    ? '缺少 ' + missing.join('、') + ' 工速報。目前達標月份只依已匯入資料試算，補齊前期後才能確認級距。'
    : '';
}

function saveSnapshots() {
  try {
    if (keepSnapshots.checked) {
      const data = [...reports].map(([month,rows]) => [month,[...rows.values()]]);
      localStorage.setItem(snapshotStorage,JSON.stringify(data));
    } else {
      localStorage.removeItem(snapshotStorage);
    }
    return '';
  } catch {
    return ' 此瀏覽器無法更新本機保存設定。';
  }
}

keepSnapshots.addEventListener('change', () => {
  const warning = saveSnapshots();
  el('importStatus').textContent = warning.trim() || (keepSnapshots.checked
    ? '已啟用本機保存，之後匯入的工作月也會保留。'
    : '已移除本機保存的副本，這次開啟的試算資料仍可使用。');
});

function restoreSnapshots() {
  try {
    const stored = localStorage.getItem(snapshotStorage);
    if (!stored) return;
    const restored = new Map();
    for (const [month,rows] of JSON.parse(stored)) {
      if (!WORK_MONTHS.includes(month) || !Array.isArray(rows)) throw new Error('Invalid history');
      const byCode = new Map();
      for (const row of rows) {
        if (!row || typeof row.code !== 'string' || typeof row.name !== 'string' ||
            typeof row.department !== 'string' || ['fyp','target','ah'].some(key=>row[key] !== null && !Number.isFinite(row[key]))) {
          throw new Error('Invalid report row');
        }
        byCode.set(row.code,row);
      }
      if (byCode.size) restored.set(month,byCode);
    }
    for (const [month,rows] of restored) reports.set(month,rows);
    keepSnapshots.checked = true;
    if (reports.size) renderResults();
  } catch {
    el('importStatus').textContent = '本機紀錄無法讀取，請重新匯入速報。';
  }
}

restoreSnapshots();
describeSnapshots();

async function readReportFile(file) {
  if (!window.XLSX) throw new Error('試算表讀取工具未載入，請重新整理後再試。');
  const book = XLSX.read(await file.arrayBuffer(), {type:'array'});
  let error;
  for (const name of book.SheetNames) {
    try {
      return parseReport(XLSX.utils.sheet_to_json(book.Sheets[name], {header:1,defval:null}));
    } catch (problem) { error = problem; }
  }
  throw error || new Error('找不到可讀取的工作表。');
}

function compareVerifiedReports(previous, verified, decreasesOnly = true) {
  const changes = [];
  let matched = 0, missingValues = 0;
  for (const [code,row] of previous) {
    const next = verified.get(code);
    if (!next) continue;
    matched++;
    for (const [field,label] of [['fyp','累計業績 FYP'],['ah','A&H 業績 FYP']]) {
      if (!Number.isFinite(row[field]) || !Number.isFinite(next[field])) {
        missingValues++;
        continue;
      }
      if (decreasesOnly ? next[field] < row[field] : next[field] !== row[field]) changes.push({code,name:row.name,department:row.department,field,label,before:row[field],after:next[field]});
    }
  }
  return {changes,matched,missingValues};
}

function applyVerifiedDecreases(previous, changes) {
  const updated = new Map(previous);
  for (const change of changes) {
    updated.set(change.code,{...updated.get(change.code),[change.field]:change.after});
  }
  return updated;
}

let pendingVerification;
const reconcileStatus = el('reconcileStatus');
const reconcileTable = el('reconcileChanges');
const verifiedFile = el('verifiedReportFile');
const verifiedMonth = el('verifiedMonth');
const previousComparison = el('previousComparison');
let comparisonMonths = [];
const priorMonthOf = month => WORK_MONTHS[WORK_MONTHS.indexOf(month)-1];
function clearVerification() {
  pendingVerification = null;
  reconcileTable.hidden = true;
  previousComparison.hidden = true;
  comparisonMonths = [];
  el('previousComparisonRows').replaceChildren();
  el('reconcileRows').replaceChildren();
}
for (const input of [verifiedFile,verifiedMonth]) input.addEventListener('change', () => {
  clearVerification();
  reconcileStatus.textContent = '';
});

el('compareVerified').addEventListener('click', async () => {
  const file = verifiedFile.files[0];
  const month = verifiedMonth.value, previousMonth = priorMonthOf(month);
  const baseline = reports.get(month), previous = reports.get(previousMonth);
  clearVerification();
  if (!baseline && !previous) {reconcileStatus.textContent = '請先匯入 '+month+' 工'+(previousMonth ? '或 '+previousMonth+' 工' : '')+'速報。';return;}
  if (!file) {reconcileStatus.textContent = '請選擇 '+month+' 工核實報表。';return;}
  const button = el('compareVerified');
  button.disabled = true;
  reconcileStatus.textContent = '正在依同仁代號比對…';
  try {
    const verified = await readReportFile(file);
    if (baseline !== reports.get(month) || previous !== reports.get(previousMonth) ||
        month !== verifiedMonth.value || file !== verifiedFile.files[0]) throw new Error('比對期間資料已變更，請重新比對。');
    comparisonMonths = [month,previousMonth];
    const {changes,matched,missingValues} = compareVerifiedReports(baseline ?? new Map(),verified);
    const crossMonth = previous ? compareVerifiedReports(previous,verified,false) : null;
    if (crossMonth?.changes.length) {
      el('previousComparisonTitle').textContent = previousMonth+' 工速報 → '+month+' 工核實｜僅供核對';
      const body = el('previousComparisonRows');
      for (const change of crossMonth.changes) {
        const tr = body.insertRow();
        const difference = change.after-change.before;
        for (const value of [change.name+'（'+change.department+'）',change.label,
          precisePoints(change.before),precisePoints(change.after),(difference > 0 ? '+' : '')+precisePoints(difference)]) {
          tr.insertCell().textContent = value;
        }
      }
      previousComparison.hidden = false;
    }
    if (!matched && !crossMonth?.matched) throw new Error('所選速報與核實報表無相同的同仁代號。');
    const body = el('reconcileRows');
    const entries = changes.map(change => {
      const tr = body.insertRow();
      const checkbox = document.createElement('input');
      checkbox.type = 'checkbox';
      checkbox.setAttribute('aria-label', '採用 '+change.name+' 的'+change.label+'核實值');
      tr.insertCell().append(checkbox);
      for (const value of [change.name+'（'+change.department+'）',change.label,
        precisePoints(change.before),precisePoints(change.after),precisePoints(change.before-change.after)]) {
        tr.insertCell().textContent = value;
      }
      return {change,checkbox};
    });
    if (entries.length) {
      pendingVerification = {month,baseline,entries};
      reconcileTable.hidden = false;
    }
    const currentNote = baseline
      ? month+' 工同月比對 '+matched+' 位，找到 '+entries.length+' 項減少。' +
        (baseline.size > matched ? ' '+(baseline.size-matched)+' 位未配對。' : '') +
        (missingValues ? ' '+missingValues+' 個欄位缺值。' : '')
      : '尚未匯入 '+month+' 工速報，補匯後才能勾選同月調整。';
    const previousNote = crossMonth
      ? ' 與 '+previousMonth+' 工速報配對 '+crossMonth.matched+' 位，列出 '+crossMonth.changes.length+' 項跨月差額。'
      : previousMonth ? ' 尚未匯入 '+previousMonth+' 工速報。' : '';
    reconcileStatus.textContent = currentNote + previousNote;
  } catch (error) {
    reconcileStatus.textContent = '無法比對。'+error.message;
  } finally {
    button.disabled = false;
  }
});

el('applyVerified').addEventListener('click', () => {
  if (!pendingVerification) return;
  const {month,baseline,entries} = pendingVerification;
  if (baseline !== reports.get(month)) {
    clearVerification();
    reconcileStatus.textContent = month+' 工速報已變更，請重新比對。';
    return;
  }
  const selected = entries.filter(entry=>entry.checkbox.checked).map(entry=>entry.change);
  if (!selected.length) {reconcileStatus.textContent = '請勾選要採用的核實項目。';return;}
  reports.set(month,applyVerifiedDecreases(baseline,selected));
  renderResults();
  describeSnapshots();
  const saveWarning = keepSnapshots.checked ? saveSnapshots() : '';
  clearVerification();
  reconcileStatus.textContent = '已調整 '+selected.length+' 項 '+month+' 工業績，並依各期速報重新試算獎金。'+saveWarning;
});

const uploadSchedule = [
  {month:'13',opens:'2026-12-03',lastDay:'2026-12-31'},
  {month:'1',opens:'2026-12-31',lastDay:'2027-01-28'},
  {month:'2',opens:'2027-01-28',lastDay:'2027-02-25'},
  {month:'3',opens:'2027-02-25',lastDay:'2027-03-25'}
];
const taipeiFormatter = new Intl.DateTimeFormat('en-CA',{
  timeZone:'Asia/Taipei',year:'numeric',month:'2-digit',day:'2-digit'
});

function taipeiDate(now = new Date()) {
  const parts = taipeiFormatter.formatToParts(now);
  const value = type => parts.find(part => part.type === type).value;
  return [value('year'),value('month'),value('day')].join('-');
}

function uploadOptions(day) {
  return uploadSchedule.filter(period => period.opens <= day && day <= period.lastDay);
}

let uploadBusy = false;
let listedDate;
function refreshUploadOptions() {
  const day = taipeiDate();
  const active = uploadOptions(day);
  const select = el('reportMonth');
  if (listedDate !== day) {
    const selected = select.value;
    select.replaceChildren();
    for (const {month,lastDay} of active) {
      const option = document.createElement('option');
      option.value = month;
      option.textContent = month+' 工'+(lastDay === day ? '（今日最後上傳）' : '');
      select.append(option);
    }
    if (!active.length) {
      const unavailable = document.createElement('option');
      unavailable.value = '';
      unavailable.textContent = '目前無可上傳工作月';
      select.append(unavailable);
    } else if (active.some(period => period.month === selected)) {
      select.value = selected;
    }
    el('uploadWindow').textContent = '台灣日期 '+day+'｜'+(active.length
      ? active.map(({month,lastDay}) => month+' 工上傳至 '+lastDay).join('；')
      : '目前不在速報上傳期間。可查看已匯入資料或進行核實比對。');
    listedDate = day;
  }
  select.disabled = uploadBusy || !active.length;
  el('loadReport').disabled = uploadBusy || !active.length;
}

refreshUploadOptions();
window.addEventListener('focus',refreshUploadOptions);
document.addEventListener('visibilitychange',refreshUploadOptions);

el('loadReport').addEventListener('click', async () => {
  const file = el('reportFile').files[0];
  const month = el('reportMonth').value;
  const status = el('importStatus');
  refreshUploadOptions();
  if (uploadBusy || !uploadOptions(taipeiDate()).some(period => period.month === month)) {
    status.textContent = '原選工作月已逾上傳期限。請確認檔案所屬月份後重新選擇。';
    return;
  }
  if (!file) { status.textContent = '請先選擇速報表。'; return; }
  if (!window.XLSX) { status.textContent = '試算表讀取工具未載入，請重新整理後再試。'; return; }
  uploadBusy = true;
  refreshUploadOptions();
  status.textContent = '正在讀取速報表…';
  try {
    const records = await readReportFile(file);
    if (reports.has(month) && !window.confirm('已匯入 '+month+' 工資料。要用這份更正版取代該期並重新計算嗎？')) {
      status.textContent = '已保留原本各期速報。';
      return;
    }
    if (!uploadOptions(taipeiDate()).some(period => period.month === month)) throw new Error('此工作月上傳期限已過。');
    reports.set(month,records);
    if (comparisonMonths.includes(month)) {
      clearVerification();
      reconcileStatus.textContent = month+' 工速報已更新。請重新比對核實報表。';
    }
    renderResults();
    describeSnapshots();
    const saveWarning = keepSnapshots.checked ? saveSnapshots() : '';
    status.textContent = month + ' 工已匯入 ' + records.size + ' 位同仁，涵蓋 ' + new Set(Array.from(records.values(), row => row.department)).size + ' 個推展處／單位。' + saveWarning;
  } catch (error) {
    status.textContent = '匯入失敗。' + error.message;
  } finally {
    uploadBusy = false;
    refreshUploadOptions();
  }
});

})();
