'use strict';

const fs = require('node:fs');
const path = require('node:path');
const { languageNames } = require('../js/locale.js');
const { homePath } = require('../server.js');
const copy = require('./tool-guide-content.js');
const root = path.resolve(__dirname, '..');
const escapeHtml = value => String(value).replace(/&/g, '&amp;').replace(/</g, '&lt;')
  .replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');

function guideUrl(lang, index) {
  const base = lang === 'ko' ? '/learn/' : '/en/learn/';
  const article = index < 4 ? 'clock-accuracy/' : index === 7 || index === 8
    ? 'time-zone-conversion/' : index === 10 ? '' : 'browser-timers-and-alarms/';
  return base + article;
}

function addGuide(page, lang, slug) {
  const index = copy.slugs.indexOf(slug);
  if (index < 0) return page;
  const labels = copy.labels[lang];
  const entry = copy.core[lang] ? copy.core[lang][index] : copy.localized[lang][index];
  const intro = entry[0];
  let steps, note = '';
  if (copy.core[lang]) {
    steps = '<ol>' + entry[1].map(step => '<li>' + escapeHtml(step) + '</li>').join('') + '</ol>';
    note = '<p><strong>' + escapeHtml(labels[1]) + '</strong> ' + escapeHtml(entry[2]) + '</p>';
  } else {
    steps = '<p>' + escapeHtml(entry[1]) + '</p>';
    if (index === 4 && copy.alarmWarnings[lang]) {
      note = '<p><strong>' + escapeHtml(labels[1]) + '</strong> ' + escapeHtml(copy.alarmWarnings[lang]) + '</p>';
    }
  }
  page = page.replace(/<!-- clockdodo-editorial-guide -->[\s\S]*?<!-- \/clockdodo-editorial-guide -->/g, '');
  page = page.replace(/<section class="content-section">(?:(?!<\/section>)[\s\S])*?<div class="use-grid">[\s\S]*?<\/div><\/section>/g, '');
  const oldLead = page.match(/<section class="content-hero">[\s\S]*?<p class="lead">([\s\S]*?)<\/p>/)?.[1];
  if (oldLead) page = page.replace(/<section class="content-section"><h2>[^<]+<\/h2><p>([\s\S]*?)<\/p><\/section>/g,
    (section, text) => text === oldLead ? '' : section);
  page = page.replace(/(<section class="content-hero">[\s\S]*?<p class="lead">)[\s\S]*?(<\/p>)/, '$1' + escapeHtml(intro) + '$2');
  page = page.replace(/(<meta name="description" content=")[^"]*(")/i, '$1' + escapeHtml(intro) + '$2');
  page = page.replace(/(<meta property="og:description" content=")[^"]*(")/i, '$1' + escapeHtml(intro) + '$2');
  const section = '<!-- clockdodo-editorial-guide --><section class="content-section tool-editorial-guide">' +
    '<h2>' + escapeHtml(labels[0]) + '</h2>' + steps + note +
    '<p><a class="text-link" href="' + guideUrl(lang, index) + '">' + escapeHtml(labels[2]) +
    '</a></p></section><!-- /clockdodo-editorial-guide -->';
  return page.replace('<!-- /clockdodo-tool -->', '<!-- /clockdodo-tool -->' + section);
}

if (require.main === module) {
  for (const code of Object.keys(languageNames)) {
    const lang = code === 'pt' ? 'pt-br' : code;
    const prefix = code === 'ko' ? '' : homePath(code).replace(/^\/|\/$/g, '');
    for (const slug of copy.slugs) {
      const file = path.join(root, prefix, slug, 'index.html');
      const page = fs.readFileSync(file, 'utf8');
      fs.writeFileSync(file, addGuide(page, lang, slug));
    }
  }
}
module.exports = { addGuide };
