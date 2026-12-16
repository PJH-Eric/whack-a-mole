'use strict';
// 單機設定頁防回歸：開始鍵列必須在捲動區（.panel）之外，不可再用 sticky 疊在選項上，底色不可半透明。
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const pub = path.resolve(__dirname, '../public');
const html = fs.readFileSync(path.join(pub, 'index.html'), 'utf8');
const start = html.indexOf('id="s-solo"');
const sec = html.slice(start, html.indexOf('</section>', start));
assert.ok(/<\/div>\s*<div class="panel-foot solo-foot">/.test(sec), '開始鍵列應緊接在 .panel 結尾之後（捲動區之外）');
const css = fs.readFileSync(path.join(pub, 'css/style.css'), 'utf8');
const foot = css.slice(css.indexOf('.solo-foot{'), css.indexOf('}', css.indexOf('.solo-foot{')));
assert.ok(!/sticky/.test(foot), '.solo-foot 不可 sticky');
assert.ok(!/linear-gradient/.test(foot), '.solo-foot 底色不可半透明漸層');
assert.ok(/#s-solo > \.panel\{[^}]*overflow-y:auto/.test(css), '設定內容應在 .panel 內捲動');
console.log('solo-layout ok');

// 線上大廳：標題列 sticky 且不透明、房號輸入與加入鈕同一列、「用房號加入」在「開一間新房」之前（DOM 順序＝焦點順序）
{
  const ls = html.indexOf('id="s-lobby"');
  const lsec = html.slice(ls, html.indexOf('</section>', ls));
  assert.ok(lsec.indexOf('id="b-join"') < lsec.indexOf('id="b-create"'), '大廳：加入區應在建立房間之前');
  assert.ok(/<div class="join-row">\s*<input[^>]*id="join-code"[\s\S]*?id="b-join"[\s\S]*?<\/div>/.test(lsec), '大廳：#join-code 與 #b-join 應在同一列');
  const head = css.match(/#s-lobby > \.panel > \.panel-head\{([^}]*)\}/);
  assert.ok(head && /position:sticky/.test(head[1]) && /background:rgb\(/.test(head[1]), '大廳標題列應 sticky 並使用不透明底色');
  assert.ok(/#s-lobby\{[^}]*scroll-padding-top/.test(css), '#s-lobby 應設定 scroll-padding-top');
  assert.ok(/#s-lobby > \.panel\{[^}]*padding-top:0/.test(css), '大廳 panel 上方不可留空隙');
}
console.log('lobby-layout ok');
