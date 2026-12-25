'use strict';

(() => {
  const panel = document.getElementById('imageImport');
  panel.innerHTML = `
    <h2>用左右兩張速報截圖試算</h2>
    <p>兩張須為同一期、相同同仁、相同列順序。請點選下列欄位範圍的兩個對角，只框資料列，盡量保留格線。</p>
    <div class="bonus-image-grid">
      <div><label>左圖｜序號到 12 工責任額<input id="bonusLeft" type="file" accept="image/*"></label>
      <div class="bonus-image-source" hidden><img alt="左半表預覽"><span class="bonus-image-box" hidden></span></div></div>
      <div><label>右圖｜累計業績 FYP（不含加計）到入選排名<input id="bonusRight" type="file" accept="image/*"></label>
      <div class="bonus-image-source" hidden><img alt="右半表預覽"><span class="bonus-image-box" hidden></span></div></div>
    </div>
    <div class="bonus-controls"><button type="button" id="scanBonusImages">辨識兩張截圖</button><button type="button" id="clearBonusCrops">清除框選</button></div>
    <p id="bonusImageStatus" role="status"></p>
    <details id="bonusReview"><summary>核對辨識結果／手動輸入</summary>
      <p>每人一行，欄位以 Tab 分隔。請逐列對照兩圖，確定姓名和金額屬於同一人。空白入選排名表示沒有排名，空白繼續率會列待核定。</p>
      <p>高峰序號、推展處、代號、姓名、12 工責任額、累計 FYP、A&amp;H FYP、13 個月繼續率、入選排名。業績請填速報表原數字，1P＝10,000。</p>
      <textarea id="bonusImageRows" aria-label="依欄位順序以 Tab 分隔的速報資料" spellcheck="false" rows="5"></textarea>
      <p><label><input id="confirmBonusRows" type="checkbox"> 我已確認兩張圖的列順序、金額和排名</label></p>
      <div class="bonus-controls"><button type="button" id="applyBonusImages">依上方工作月匯入並試算</button></div>
    </details>`;

  const get = id => document.getElementById(id);
  const status = get('bonusImageStatus'), run = get('scanBonusImages');
  const review = get('bonusImageRows'), confirmRows = get('confirmBonusRows');
  let frame, timer;
  const images = ['bonusLeft','bonusRight'].map(id => {
    const input = get(id);
    const wrapper = input.closest('label').nextElementSibling;
    const image = wrapper.querySelector('img'), box = wrapper.querySelector('span');
    const state = {input,wrapper,image,box};
    function clear() {
      state.first = state.crop = null;
      box.hidden = true;
      confirmRows.checked = false;
    }
    state.clear = clear;
    input.addEventListener('change', () => {
      if (frame) finish('已更換圖片，請重新辨識。');
      if (state.url) URL.revokeObjectURL(state.url);
      state.file = input.files[0];
      clear();
      review.value = '';
      wrapper.hidden = !state.file;
      if (!state.file) return;
      state.url = URL.createObjectURL(state.file);
      image.src = state.url;
    });
    image.addEventListener('error', () => {status.textContent = '圖片無法開啟，請改用 PNG、JPG 或 WebP。';});
    image.addEventListener('click', event => {
      if (frame || !image.naturalWidth) return;
      const bounds = image.getBoundingClientRect();
      const point = {x:(event.clientX-bounds.left)/bounds.width,y:(event.clientY-bounds.top)/bounds.height};
      if (!state.first) {
        clear();
        state.first = point;
        status.textContent = '再點資料區另一個對角。';
        return;
      }
      const first = state.first;
      state.first = null;
      const crop = {x:Math.min(first.x,point.x),y:Math.min(first.y,point.y),w:Math.abs(first.x-point.x),h:Math.abs(first.y-point.y)};
      if (crop.w < .05 || crop.h < .02) {status.textContent = '框選太小，請重新框選。';return;}
      state.crop = crop;
      box.style.cssText = `left:${crop.x*100}%;top:${crop.y*100}%;width:${crop.w*100}%;height:${crop.h*100}%`;
      box.hidden = false;
      status.textContent = '框選已設定。';
    });
    return state;
  });
  get('clearBonusCrops').addEventListener('click', () => {
    if (frame) finish('已清除框選，請重新選取。');
    images.forEach(image => image.clear());
    status.textContent = '已清除框選。';
  });
  review.addEventListener('input', () => {confirmRows.checked = false;});

  function finish(message) {
    clearTimeout(timer);
    frame.remove();
    frame = null;
    run.disabled = false;
    status.textContent = message;
  }

  run.addEventListener('click', () => {
    if (frame) return;
    if (images.some(image => !image.file || !image.crop)) {
      status.textContent = '請上傳兩張截圖，分別框出指定的資料欄與相同資料列。';
      return;
    }
    confirmRows.checked = false;
    run.disabled = true;
    status.textContent = '正在辨識兩張截圖……';
    const worker = document.createElement('iframe');
    worker.hidden = true;
    worker.title = '速報截圖辨識';
    worker.setAttribute('sandbox','allow-scripts');
    worker.src = 'event_bonus_image_ocr.html?v=1';
    worker.addEventListener('load', () => {
      worker.contentWindow.postMessage({type:'scan-bonus',images:images.map(({file,crop}) => ({file,crop}))},'*');
    }, {once:true});
    frame = worker;
    timer = setTimeout(() => finish('辨識逾時，可手動輸入或用清晰截圖重試。'),120000);
    document.body.append(worker);
  });

  window.addEventListener('message', event => {
    if (!frame || event.source !== frame.contentWindow) return;
    if (event.data?.type === 'scan-ok') {
      review.value = event.data.rows.map(row => row.join('\t')).join('\n');
      get('bonusReview').open = true;
      finish('已提取 '+event.data.rows.length+' 列。請對照兩圖核對列順序與數字，補齊空白欄位。');
    } else if (event.data?.type === 'scan-error') {
      get('bonusReview').open = true;
      finish(event.data.message || '辨識失敗，可手動輸入或重新框選。');
    }
  });

  get('applyBonusImages').addEventListener('click', () => {
    if (!confirmRows.checked) {status.textContent = '請先逐列核對結果並勾選確認。';return;}
    try {
      const entries = new Map();
      for (const [i,line] of review.value.split(/\r?\n/).entries()) {
        if (!line.trim()) continue;
        const [sequence,department,code,name,target,fyp,ah,retention,rank] = line.split('\t').map(value => value.trim());
        const summitRank = amount(sequence), goal = amount(target), raw = amount(fyp), health = amount(ah);
        const entryRank = amount(rank);
        if (!department || !code || !name || !Number.isInteger(summitRank) || summitRank < 1 ||
            goal === null || goal < 0 || raw === null || health === null || (rank && (!Number.isInteger(entryRank) || entryRank < 1))) {
          throw new Error('第 '+(i+1)+' 行有必填欄位缺漏或數字格式錯誤。');
        }
        if (entries.has(code)) throw new Error('第 '+(i+1)+' 行與前面代號重複。');
        entries.set(code,{code,name,department,summitRank,target:goal,fyp:raw,ah:health,retention,rank:entryRank,securities:null});
      }
      if (!entries.size) throw new Error('請先輸入至少一筆可試算資料。');
      const month = get('reportMonth').value;
      reports.set(month,entries);
      renderResults();
      status.textContent = month+' 工已匯入 '+entries.size+' 位同仁。';
    } catch (error) {status.textContent = error.message;}
  });
})();
