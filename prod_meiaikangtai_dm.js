'use strict';

const byId = id => document.getElementById(id);
const editor = byId('dmEditor');
const recognize = byId('recognize');
const status = byId('scanStatus');
const preview = byId('imagePreview');
const scanText = byId('scanText');
let sourceImage;
let previewUrl;
let workerFrame;
let scanTimer;

function showPreview(file) {
  if (!file || !file.type.startsWith('image/')) {
    status.textContent = '請選擇圖片格式的 PDF 截圖。';
    return;
  }
  if (workerFrame) finishScan("");
  if (previewUrl) URL.revokeObjectURL(previewUrl);
  sourceImage = file;
  previewUrl = URL.createObjectURL(file);
  preview.src = previewUrl;
  preview.hidden = false;
  scanText.value = '';
  recognize.disabled = Boolean(workerFrame);
  status.textContent = '截圖已載入。';
}

byId('sourceImage').addEventListener('change', event => showPreview(event.target.files[0]));
editor.addEventListener('paste', event => {
  const file = Array.from(event.clipboardData?.files || []).find(item => item.type.startsWith('image/'));
  if (!file) return;
  event.preventDefault();
  showPreview(file);
});

function finishScan(message) {
  clearTimeout(scanTimer);
  workerFrame.remove();
  workerFrame = null;
  recognize.disabled = !sourceImage;
  status.textContent = message;
}

recognize.addEventListener('click', () => {
  if (!sourceImage || workerFrame) return;
  const image = sourceImage;
  recognize.disabled = true;
  status.textContent = '正在載入辨識工具並讀取圖片……';
  const frame = document.createElement('iframe');
  frame.hidden = true;
  frame.title = '截圖文字辨識';
  frame.setAttribute('sandbox', 'allow-scripts');
  frame.src = 'prod_meiaikangtai_ocr.html?v=table';
  const mode = byId('scanMode').value;
  frame.addEventListener('load', () => frame.contentWindow.postMessage({type:'scan',image,mode}, '*'), {once:true});
  workerFrame = frame;
  scanTimer = setTimeout(() => finishScan('辨識逾時。可直接對照截圖填寫，或再試一次。'), 90000);
  document.body.append(frame);
});

window.addEventListener('message', event => {
  if (!workerFrame || event.source !== workerFrame.contentWindow) return;
  if (event.data?.type === 'scan-complete' && typeof event.data.text === 'string') {
    scanText.value = event.data.text;
    finishScan(scanText.value.trim() ? '辨識完成，請核對原圖並填入 PDF 欄位。' : '未讀到文字，可對照截圖填寫欄位。');
  } else if (event.data?.type === 'scan-error') {
    finishScan('辨識工具目前無法讀取此圖。可對照截圖填寫欄位。');
  }
});

const fields = Array.from(editor.querySelectorAll('[data-field]'));
const rawFields = () => Object.fromEntries(fields.map(field => [field.dataset.field, field.value.trim()]));
const amountFields = ['face','annual','paid3','death3','paidEnd','deathEnd','surrender','benefit1','benefit2','waiver'];

function updatePreview() {
  const values = rawFields();
  const profile = [values.age ? values.age + ' 歲' : '', values.sex, values.term + ' 年繳費'].filter(Boolean).join('／');
  const formatted = {...values, profile};
  for (const key of amountFields) {
    const source = values[key].replaceAll(',', '');
    const amount = /^\d+(\.\d{1,2})?$/.test(source) ? Number(source) : NaN;
    const unit = key === 'face' ? '美元' : values.currency + (values.currency === '新臺幣' ? '元' : '');
    formatted[key] = Number.isFinite(amount) ? amount.toLocaleString('zh-TW', {maximumFractionDigits:2}) + ' ' + unit : (source ? '待確認' : '未提供');
  }
  document.querySelectorAll('[data-value]').forEach(element => {
    element.textContent = formatted[element.dataset.value] || '';
  });
}

editor.addEventListener('input', updatePreview);
byId('printDm').addEventListener('click', () => {
  updatePreview();
  window.print();
});
updatePreview();
