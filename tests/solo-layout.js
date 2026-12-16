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
