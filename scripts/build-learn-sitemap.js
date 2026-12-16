'use strict';

const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const origin = 'https://clockdodo.com';
const guides = [
  ['learn', 'clock-accuracy'],
  ['learn', 'time-zone-conversion'],
  ['learn', 'browser-timers-and-alarms'],
];
const pages = [
  ['/learn/', '/en/learn/'],
  ...guides.map(([section, slug]) => [`/${section}/${slug}/`, `/en/${section}/${slug}/`]),
].flat();

for (const route of pages) {
  const html = fs.readFileSync(path.join(root, route, 'index.html'), 'utf8');
  const head = html.split('</head>')[0];
  if (!head.includes(`<link rel="canonical" href="${origin + route}">`)) {
    throw new Error(`Expected a self-referencing canonical at ${route}`);
  }
}

const groups = [
  ['/learn/', '/en/learn/'],
  ...guides.map(([section, slug]) => [`/${section}/${slug}/`, `/en/${section}/${slug}/`]),
];
const entries = groups.flatMap(([korean, english]) => {
  const alternates = [
    ['ko-KR', origin + korean],
    ['en', origin + english],
    ['x-default', origin + english],
  ];
  return [korean, english].map(route => [
    '  <url>',
    `    <loc>${origin + route}</loc>`,
    ...alternates.map(([language, href]) =>
      `    <xhtml:link rel="alternate" hreflang="${language}" href="${href}" />`),
    '  </url>',
  ].join('\n'));
});

fs.writeFileSync(path.join(root, 'learn-sitemap.xml'), [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">',
  ...entries,
  '</urlset>',
  '',
].join('\n'));
console.log(`Generated learning sitemap with ${pages.length} URLs.`);
