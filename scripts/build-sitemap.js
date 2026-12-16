'use strict';

const fs = require('node:fs');
const path = require('node:path');
const { languageNames } = require('../js/locale.js');
const { homePath } = require('../server.js');

const root = path.resolve(__dirname, '..');
const origin = 'https://clockdodo.com';
const toolSlugs = [
  'online-clock', 'digital-clock', 'analog-clock', 'flip-clock', 'online-alarm-clock',
  'countdown-timer', 'stopwatch-online', 'world-clock', 'time-zone-converter',
  'pomodoro-timer', 'date-countdown',
];
const sitePages = ['about', 'guide', 'privacy', 'terms', 'contact'];
const learnPages = [
  ['/learn/', 'ko-KR', '/en/learn/'],
  ['/en/learn/', 'en', '/learn/'],
  ['/learn/clock-accuracy/', 'ko-KR', '/en/learn/clock-accuracy/'],
  ['/en/learn/clock-accuracy/', 'en', '/learn/clock-accuracy/'],
  ['/learn/time-zone-conversion/', 'ko-KR', '/en/learn/time-zone-conversion/'],
  ['/en/learn/time-zone-conversion/', 'en', '/learn/time-zone-conversion/'],
  ['/learn/browser-timers-and-alarms/', 'ko-KR', '/en/learn/browser-timers-and-alarms/'],
  ['/en/learn/browser-timers-and-alarms/', 'en', '/learn/browser-timers-and-alarms/'],
];
const entries = [];

function addEntry(route, language, alternates = new Map()) {
  const file = route.endsWith('/') ? route + 'index.html' : route;
  const head = fs.readFileSync(path.join(root, file), 'utf8').split('</head>')[0];
  const url = origin + route;
  const canonical = [...head.matchAll(/<link rel="canonical" href="([^"]+)">/g)];
  const links = [...head.matchAll(/<link rel="alternate" hreflang="([^"]+)" href="([^"]+)">/g)];

  if (canonical.length !== 1 || canonical[0][1] !== url || /name="robots"[^>]*\bnoindex\b/i.test(head)) {
    throw new Error(`Expected an indexable page with a self-referencing canonical at ${route}`);
  }
  if (language && !head.includes(`<html lang="${language}">`)) {
    throw new Error(`Expected HTML lang="${language}" at ${route}`);
  }
  if (links.length !== alternates.size || new Map(links.map(([, code, href]) => [code, href])).size !== alternates.size ||
      links.some(([, code, href]) => alternates.get(code) !== href)) {
    throw new Error(`Incorrect hreflang set at ${route}`);
  }

  entries.push([
    '  <url>',
    `    <loc>${url}</loc>`,
    ...Array.from(alternates, ([code, href]) =>
      `    <xhtml:link rel="alternate" hreflang="${code}" href="${href}" />`),
    '  </url>',
  ].join('\n'));
}

for (const slug of ['', ...toolSlugs]) {
  const routes = Object.entries(languageNames).map(([code, language]) => [
    language, slug ? `${code === 'ko' ? '/' : homePath(code)}${slug}/` : homePath(code),
  ]);
  const alternates = new Map(routes.map(([language, route]) => [language, origin + route]));
  alternates.set('x-default', origin + (slug ? '/en/' + slug + '/' : homePath('ko')));
  for (const [language, route] of routes) addEntry(route, language, alternates);
}

for (const page of sitePages) addEntry('/' + page + '.html');
for (const [route, language, translatedRoute] of learnPages) {
  const alternates = new Map([
    ['ko-KR', origin + (language === 'ko-KR' ? route : translatedRoute)],
    ['en', origin + (language === 'en' ? route : translatedRoute)],
    ['x-default', origin + (language === 'en' ? route : translatedRoute)],
  ]);
  addEntry(route, language, alternates);
}

fs.writeFileSync(path.join(root, 'sitemap.xml'), [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">',
  ...entries,
  '</urlset>',
  '',
].join('\n'));
console.log(`Generated sitemap with ${entries.length} canonical URLs.`);
