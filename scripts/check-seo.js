'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const http = require('node:http');
const path = require('node:path');
const { once } = require('node:events');
const { start } = require('../server.js');

async function check() {
  process.env.PORT = '0';
  const server = await start();
  if (!server.listening) await once(server, 'listening');
  const port = server.address().port;
  const request = (url, host = 'clockdodo.com') => new Promise((resolve, reject) => {
    const req = http.get({ hostname: '127.0.0.1', port, path: url, headers: { host } }, res => {
      let body = '';
      res.setEncoding('utf8');
      res.on('data', chunk => { body += chunk; });
      res.on('end', () => resolve({ status: res.statusCode, location: res.headers.location, body }));
    });
    req.on('error', reject);
  });
  try {
    for (const [url, host, location] of [
      ['/', 'clockdodo.com', '/kr/'],
      ['/?lang=es', 'clockdodo.com', '/es/'],
      ['/?lang=pt-br', 'clockdodo.com', '/pt-br/'],
      ['/en/digital-clock/?ref=test', 'www.clockdodo.com', 'https://clockdodo.com/en/digital-clock/?ref=test'],
      ['/en/app/', 'clockdodo.com', '/en/'],
      ['/en/digital-clock/index.html', 'clockdodo.com', '/en/digital-clock/'],
      ['/kr/time-zone-converter/', 'clockdodo.com', '/time-zone-converter/'],
      ['/es/?lang=es', 'clockdodo.com', '/es/'],
    ]) {
      const result = await request(url, host);
      assert.equal(result.status, 301, url);
      assert.equal(result.location, location, url);
    }
    assert.equal((await request('/not-a-real-page/')).status, 404);
    const sitemap = fs.readFileSync(path.join(__dirname, '..', 'sitemap.xml'), 'utf8');
    const urls = [...sitemap.matchAll(/<loc>(https:\/\/clockdodo\.com[^<]+)<\/loc>/g)].map(m => m[1]);
    assert.equal(new Set(urls).size, urls.length, 'Duplicate sitemap URLs');
    assert.ok(urls.length > 0, 'Empty sitemap');
    for (const url of urls) {
      const result = await request(new URL(url).pathname);
      assert.equal(result.status, 200, url);
      const head = result.body.split('</head>')[0];
      const canonical = [...head.matchAll(/<link rel="canonical" href="([^"]+)">/g)];
      assert.equal(canonical.length, 1, url);
      assert.equal(canonical[0][1], url, url);
      assert.doesNotMatch(head, /name="robots"[^>]*\bnoindex\b/i, url);
    }
    console.log(`Passed redirect, 404 and ${urls.length} sitemap URL checks.`);
  } finally {
    await new Promise(resolve => server.close(resolve));
  }
}

check().catch(error => { console.error(error); process.exitCode = 1; });
