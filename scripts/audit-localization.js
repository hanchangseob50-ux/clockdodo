'use strict';
const { translate } = require('../js/locale.js');
const { langs, rows } = require('../js/localization-data.js');
const required = ['현재 시각','빠른 접근','서울','뉴욕','베이징','뉴델리','마드리드','베를린','모스크바','한국 설날','선택한 날짜까지'];
const failures = [];
for (const lang of langs) {
  for (const key of required) {
    const value = translate(key,lang);
    if (!value || /[가-힣]/.test(value)) failures.push([lang,key,value]);
  }
  for (const [key, values] of Object.entries(rows)) {
    if (!values[langs.indexOf(lang)]) failures.push([lang,key,'missing']);
  }
}
if (failures.length) {
  console.error(failures);
  process.exitCode = 1;
} else console.log('Localized UI terms and city names passed for',langs.length,'languages.');

