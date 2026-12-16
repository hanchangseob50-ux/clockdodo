'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const root = path.resolve(__dirname,'..');
const read = file => fs.readFileSync(path.join(root,file),'utf8');
const app = read('js/app.js');
const calendar = app.slice(app.indexOf('function nextKoreanNewYear('),app.indexOf('function dateView('));
assert.ok(calendar.startsWith('function nextKoreanNewYear('));
const next = vm.runInNewContext(calendar + ';nextKoreanNewYear',{Intl,Date});
assert.equal(next(new Date(2026,11,16)),'2027-02-07');
assert.equal(next(new Date(2027,11,16)),'2028-01-27');
const {translate} = require('../js/locale.js');
assert.equal(translate('현재 시각','en'),'Current time');
assert.equal(translate('중국 · 베이징','ja'),'中国 · 北京');
assert.equal(translate('인도 · 뉴델리','en'),'India · New Delhi');
const {contentPath} = require('../js/localized-navigation.js');
for (const lang of ['en','ja','zh','es','fr','pt-br','de','hi','ru','cs']) {
  for (const kind of ['about','guide','privacy','terms','contact']) {
    const url = contentPath(lang,kind);
    const html = read(url.slice(1) + 'index.html');
    assert.ok(html.includes('rel="canonical" href="https://clockdodo.com' + url + '"'),url);
    assert.ok(html.includes('hreflang="x-default"'),url);
  }
}
const sw = read('service-worker.js');
const core = JSON.parse(sw.match(/const CORE_URLS=(\[[^\n]*\]);/)[1]);
for (const url of core) {
  const file = path.join(root,url.slice(1));
  assert.ok(fs.existsSync(file), 'Missing service worker asset: ' + url);
  if (fs.statSync(file).isDirectory()) assert.ok(fs.existsSync(path.join(file,'index.html')),url);
}
console.log('Calendar, translation, policy routes, canonical links and service worker assets passed.');

