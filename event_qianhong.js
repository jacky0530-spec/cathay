'use strict';
(() => {
  const { months, calculateAwards } = window.SummitBonus;
  const get = id => document.getElementById('qh-' + id);
  const form = get('form');
  const formatP = amount => (amount / 10000).toLocaleString('zh-TW', { maximumFractionDigits: 4 }) + 'P';
  const money = value => value.toLocaleString('zh-TW') + ' 元';

  get('months').innerHTML = months.map(month => `
    <fieldset><legend>${month} 工</legend>
      <label>當月原始 FYP（P）<input id="qh-fyp-${month}" type="number" step="0.0001"></label>
      <small>截至本月累計 FYP <output id="qh-fyp-total-${month}">—</output></small>
      <label>累計 A&amp;H（P）<input id="qh-ah-${month}" type="number" step="0.0001"></label>
      <label><input id="qh-duty-${month}" type="checkbox"> 當月職達</label>
    </fieldset>`).join('');

  const number = id => get(id).value === '' ? null : get(id).valueAsNumber;
  const toReportAmount = value => value === null ? null : Math.round(value * 10000);

  function render() {
    const valid = form.checkValidity();
    get('status').textContent = valid ? '' : '請核對輸入格式及數值範圍。';
    const target = toReportAmount(number('target'));
    const rank = number('rank');
    const retention = number('retention');
    const reports = new Map();
    let dutyCount = 0;
    let completedAH = false;
    let latestFyp = null;
    let latestAH = null;
    if (!valid) for (const month of months) get('fyp-total-' + month).value = '—';
    if (valid) {
      for (const month of months) {
        const fyp = toReportAmount(number('fyp-' + month));
        const ah = toReportAmount(number('ah-' + month));
        dutyCount += Number(get('duty-' + month).checked);
        completedAH ||= ah >= 240000;
        if (fyp !== null) latestFyp = (latestFyp ?? 0) + fyp;
        get('fyp-total-' + month).value = latestFyp === null ? '—' : formatP(latestFyp);
        if (fyp === null && ah === null) continue;
        latestAH = ah ?? latestAH;
        reports.set(month, new Map([['manual', {
          code: 'manual', fyp: latestFyp, ah: latestAH, target, rank,
          retention: retention === null ? '' : retention + '%', securities: null
        }]]));
      }
    }

    const duty = Math.min(dutyCount * 600, 2400);
    const entry = valid && rank !== null && rank <= 1350 ? 6000 : 0;
    const localAH = completedAH ? 2000 : 0;
    const local = Math.max(duty, entry) + localAH;
    const { hundred = 0, unitAH = 0, rankBonus = 0, companyAH = 0, previewUnitAH = 0, previewCompanyAH = 0 } = calculateAwards(reports)[0] ?? {};
    const summit = hundred + unitAH + rankBonus + companyAH;
    for (const [id, value] of Object.entries({ local, summit, total: local + summit })) {
      get(id).textContent = valid ? money(value) : '—';
    }
    const liveTotal = get('live-total');
    if (liveTotal) liveTotal.value = get('total').textContent;
    get('details').replaceChildren();
    if (!valid) { get('review').textContent = ''; return; }
    const lines = [
      ['千弘職達獎（' + dutyCount + ' 次）', duty],
      ['千弘高峰入選獎', entry],
      ['千弘職達／入選擇優採計', Math.max(duty, entry)],
      ['千弘 A&H 完成獎', localAH],
      ['高峰百 P 獎', hundred],
      ['高峰單位 A&H 獎', unitAH, previewUnitAH],
      ['高峰入選／名次獎', rankBonus],
      ['公司 A&H 獎', companyAH, previewCompanyAH]
    ];
    for (const [label, value, preview] of lines) {
      const row = document.createElement('div');
      const name = document.createElement('dt');
      const amount = document.createElement('dd');
      name.textContent = label;
      amount.textContent = preview ? money(preview) + '（預估，FYP 未達標）' : money(value);
      row.append(name, amount);
      get('details').append(row);
    }
    const notes = [];
    if (target === null) notes.push('未填 12 工責任額，需此門檻的高峰獎項暫未計入。');
    if (target !== null && latestFyp !== null && latestFyp < 1000000 + target) {
      const threshold = 1000000 + target;
      notes.push('高峰基本門檻為 100P＋12 工責任額，共 ' + formatP(threshold) +
        '。目前累計原始 FYP ' + formatP(latestFyp) + '，差 ' + formatP(threshold - latestFyp) +
        '。此門檻也適用公司 A&H 獎。');
    }
    if (latestAH !== null && latestAH < 240000) notes.push('公司 A&H 獎的累計 A&H 差 ' + formatP(240000 - latestAH) + ' 達 24P。');
    if (retention !== null && retention < 89) notes.push('公司 A&H 獎要求 13 個月繼續率達 89%。');
    if (rankBonus || companyAH) notes.push('高峰入選／名次獎及公司 A&H 獎依資格核定。');
    get('review').textContent = notes.join(' ');
  }

  function example(selected) {
    form.reset();
    for (const month of months) get('duty-' + month).checked = true;
    get('ah-' + (selected ? '1' : '3')).value = '24';
    if (selected) get('rank').value = '1350';
    render();
  }
  form.addEventListener('submit', event => event.preventDefault());
  form.addEventListener('input', render);
  form.addEventListener('change', render);
  form.addEventListener('reset', () => queueMicrotask(render));
  get('example-selected').addEventListener('click', () => example(true));
  get('example-new').addEventListener('click', () => example(false));
  render();
})();
