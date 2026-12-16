'use strict';

const fs = require('node:fs');
const path = require('node:path');
const { languageNames } = require('../js/locale.js');
const { homePath, localizedHome } = require('../server.js');

const root = path.resolve(__dirname, '..');
const template = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const normalizeLinks = html => html
  .replace(/\/ko\/app\//g, '/kr/')
  .replace(/\/pt\/app\//g, '/pt-br/')
  .replace(/\/ko\//g, '/kr/')
  .replace(/\/pt\//g, '/pt-br/');

for (const code of Object.keys(languageNames)) {
  const output = path.join(root, homePath(code));
  fs.mkdirSync(output, { recursive: true });
  const html = normalizeLinks(localizedHome(template, code))
    .replace(/(href|src)="(?!https?:|\/|#)([^"]+)"/g, '$1="/$2"')
    .replace(/\/([a-z]{2}|pt-br)\/app\//g, (_, slug) => `/${slug === 'ko' ? 'kr' : slug === 'pt' ? 'pt-br' : slug}/`);
  fs.writeFileSync(path.join(output, 'index.html'), html.trimEnd() + '\n');
}

// Make the root document safe for static hosts: Korean is the default page,
// while its canonical URL remains /kr/.
const rootHome = normalizeLinks(localizedHome(template, 'ko'))
  .replace(/(href|src)="(?!https?:|\/|#)([^"]+)"/g, '$1="/$2"');
fs.writeFileSync(path.join(root, 'index.html'), rootHome.trimEnd() + '\n');

// Keep the old generated app paths as redirects for existing links.
for (const code of Object.keys(languageNames)) {
  const output = path.join(root, code, 'app');
  fs.mkdirSync(output, { recursive: true });
  const target = homePath(code);
  fs.writeFileSync(path.join(output, 'index.html'), `<!doctype html><html><head><meta name="robots" content="noindex,follow"><meta http-equiv="refresh" content="0;url=${target}"><link rel="canonical" href="https://clockdodo.com${target}"></head><body><a href="${target}">Continue</a></body></html>`);
}

require('./build-localized-content.js');
