'use strict';

const http = require('node:http');
const fs = require('node:fs/promises');
const path = require('node:path');
const { languageNames, seoText, translate } = require('./js/locale.js');
const { featureSeoCopy } = require('./js/seo-copy.js');
const { rewriteLinks, contentPath, timeGuides } = require('./js/localized-navigation.js');
const localizedContent = require('./content/localized-content.json');

const origin = 'https://clockdodo.com';
const localeSlugs = { ko: 'kr', pt: 'pt-br' };
const homePath = code => '/' + (localeSlugs[code] || code) + '/';
const localeCodes = new Map(Object.keys(languageNames).map(code => [homePath(code), code]));
const types = {
  '.html': 'text/html; charset=utf-8', '.xml': 'application/xml; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8', '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8', '.png': 'image/png',
  '.svg': 'image/svg+xml', '.webmanifest': 'application/manifest+json',
};

function escapeHtml(value) {
  return value.replace(/[&<>"]/g, char => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;',
  })[char]);
}

function localizedHome(template, code) {
  const seo = seoText[code];
  const locale = languageNames[code];
  const guidePrefix = homePath(code);
  const canonical = origin + guidePrefix;
  const head = template.slice(0, template.indexOf('<body>'))
    .replace(/<html lang="[^"]*">/, '<html lang="' + locale + '">')
    .replace(/<title>[^<]*<\/title>/, () => '<title>' + escapeHtml(seo.title) + '</title>')
    .replace(/((?:name="description"|property="og:description") content=")[^"]*/g,
      (_, prefix) => prefix + escapeHtml(seo.description))
    .replace(/(property="og:title" content=")[^"]*/, (_, prefix) => prefix + escapeHtml(seo.title))
    .replace(/<meta property="og:locale" content="[^"]*">/g, '')
    .replace(/((?:rel="canonical" href|property="og:url" content)=")[^"]*/g,
      (_, prefix) => prefix + canonical)
    .replaceAll('"url":"' + origin + '/?lang=ko"', '"url":"' + canonical + '"')
    .replace(/https:\/\/clockdodo\.com\/(?:ko|en|ja|zh|es|fr|pt|pt-br|de|hi|ru|cs)\/app\//g, match =>
      match.replace(/\/ko\/app\/$/, '/kr/').replace(/\/pt\/app\/$/, '/pt-br/').replace(/\/([a-z-]+)\/app\/$/, '/$1/'))
    .replace(/https:\/\/clockdodo\.com\/(?:ko|en|ja|zh|es|fr|pt|pt-br|de|hi|ru|cs)\//g, match =>
      match.replace(/\/ko\/$/, '/kr/').replace(/\/pt\/$/, '/pt-br/'))
    .replaceAll(origin + '/ko/app/', origin + '/kr/')
    .replaceAll(origin + '/ko/', origin + '/kr/')
    .replaceAll(origin + '/pt/app/', origin + '/pt-br/')
    .replaceAll(origin + '/' + code + '/app/', canonical)
    .replaceAll(origin + '/' + code + '/', canonical)
    .replaceAll('"url":"' + origin + '/?lang=' + code + '"', '"url":"' + canonical + '"')
    .replace(/<script type="application\/ld\+json">([^<]+)<\/script>/g, (tag, json) => {
      const data = JSON.parse(json);
      if (data['@type'] === 'WebSite') data.url = origin + '/';
      else if (data['@type'] === 'WebApplication') {
        data.name = seo.title;
        data.url = canonical;
        data.inLanguage = locale;
      } else return tag;
      return '<script type="application/ld+json">' + JSON.stringify(data).replace(/</g, '\\u003c') + '</script>';
    });

  const localizedBodyTemplate = template.slice(template.indexOf('<body>')).replace(/<section class="seo-feature-copy"[\s\S]*?<\/section>/, featureSeoCopy[code] || featureSeoCopy.en);
  const body = localizedBodyTemplate
    .replace('id="toolGuideLinks" aria-label="Tool guides"', 'id="toolGuideLinks" aria-label="도구 안내"')
    .replace(/(<(?:h2|p) id="seoIntro(?:Title|Text)">)[^<]*/g, (match, tag) =>
      tag + escapeHtml(tag.startsWith('<h2') ? seo.introTitle : seo.intro))
    .replace(/<[^>]+>|[^<]+/g, token => {
      if (token.startsWith('<')) {
        return token.replace(/((?:aria-label|alt)=")([^"]*)"/g, (_, prefix, label) =>
          prefix + escapeHtml(translate(label, code)) + '"');
      }
      const translated = translate(token, code);
      return translated === token ? token : escapeHtml(translated);
    })
    .replace(/(<option value="[^"]+")(?: selected)+/g, '$1')
    .replace('<option value="' + code + '"', '<option value="' + code + '" selected')
    .replaceAll('href="/ko/app/"', 'href="/kr/"')
    .replaceAll('href="/pt/app/"', 'href="/pt-br/"')
    .replace(new RegExp('href="/' + code + '/app/"', 'g'), 'href="' + canonical.replace(origin, '') + '"')
    .replace(/(id="toolGuideLinks"[^>]*>)([\s\S]*?)(<\/nav>)/,
      (_, start, links, end) => start + links.replaceAll('href="/', 'href="' + (code === 'ko' ? '/' : guidePrefix)) + end);
  const navCode = code === 'pt' ? 'pt-br' : code;
  const guideLinks = '<a class="hero-guide-link" href="' + contentPath(navCode,'learn') + '">' + escapeHtml(timeGuides[navCode]) + '</a>' +
    '<a class="hero-guide-link hero-guide-manual" href="' + contentPath(navCode,'guide') + '">' +
    escapeHtml(code === 'ko' ? '사용 가이드' : localizedContent[navCode].labels[2]) + '</a>';
  const linkedBody = body
    .replace(/(?:<a class="hero-guide-link(?: hero-guide-manual)?"[^>]*>[\s\S]*?<\/a>)+/, () => guideLinks)
    .replace(/<div class="ad-slot" aria-label="[^"]*"><span>[^<]*<\/span><small>[^<]*<\/small><\/div>/g, '');
  return head + rewriteLinks(linkedBody, navCode);
}

async function start() {
  const korean = await fs.readFile(path.join(__dirname, 'index.html'), 'utf8');
  const homes = new Map(await Promise.all(Object.entries(languageNames).map(async ([code, locale]) => {
    const directory = homePath(code).replace(/^\/|\/$/g, '');
    const html = await fs.readFile(path.join(__dirname, directory, 'index.html'), 'utf8');
    return [homePath(code), { html, locale }];
  })));
  const server = http.createServer(async (request, response) => {
    try {
      if (request.method !== 'GET' && request.method !== 'HEAD') {
        response.writeHead(405, { Allow: 'GET, HEAD' }).end();
        return;
      }

      const url = new URL(origin + request.url);
      const pathname = decodeURIComponent(url.pathname);
      if (pathname.includes(String.fromCharCode(92)) || pathname.startsWith('//')) {
        response.writeHead(400).end();
        return;
      }
      // Consolidate the public host before resolving any language or file aliases.
      if (/^www\.clockdodo\.com(?::\d+)?$/i.test(request.headers.host || '')) {
        response.writeHead(301, { Location: origin + url.pathname + url.search }).end();
        return;
      }
      // Directory index files are aliases of their directory URLs.
      if (pathname.endsWith('/index.html') && pathname !== '/index.html') {
        response.writeHead(301, { Location: url.pathname.slice(0, -'index.html'.length) + url.search }).end();
        return;
      }
      if (pathname === '/' || pathname === '/index.html') {
        const rawLanguage = url.searchParams.get('lang');
        const requested = { 'pt-br': 'pt', 'ko-kr': 'ko', kr: 'ko' }[rawLanguage] || rawLanguage;
        const code = Object.hasOwn(languageNames, requested) ? requested : 'ko';
        url.searchParams.delete('lang');
        response.writeHead(301, { Location: homePath(code) + url.search }).end();
        return;
      }

      const legacyHome = pathname.match(/^\/([a-z-]+)(?:\/app)?(?:\/index\.html|\/)?$/);
      const slug = legacyHome?.[1];
      const destination = localeCodes.has('/' + slug + '/') ? '/' + slug + '/' :
        Object.hasOwn(localeSlugs, slug) ? homePath(slug) : null;
      if (destination && pathname !== destination) {
        url.searchParams.delete('lang');
        response.writeHead(301, { Location: destination + url.search }).end();
        return;
      }
      const koreanFeature = pathname.match(/^\/(?:kr|ko)\/(online-clock|digital-clock|analog-clock|flip-clock|online-alarm-clock|countdown-timer|stopwatch-online|world-clock|time-zone-converter|pomodoro-timer|date-countdown)\/$/);
      if (koreanFeature) {
        response.writeHead(301, { Location: '/' + koreanFeature[1] + '/' + url.search }).end();
        return;
      }
      // Explicit language paths take precedence over obsolete query aliases.
      if (url.searchParams.has('lang') && (
        homes.has(pathname) || /^\/(?:[a-z-]+\/)?(?:online-clock|digital-clock|analog-clock|flip-clock|online-alarm-clock|countdown-timer|stopwatch-online|world-clock|time-zone-converter|pomodoro-timer|date-countdown)\/$/.test(pathname)
      )) {
        url.searchParams.delete('lang');
        response.writeHead(301, { Location: url.pathname + url.search }).end();
        return;
      }
      if (homes.has(pathname)) {
        const { html, locale } = homes.get(pathname);
        response.writeHead(200, {
          'Content-Type': types['.html'],
          'Content-Language': locale,
        }).end(request.method === 'HEAD' ? undefined : html);
        return;
      }

      const file = path.resolve(__dirname, '.' + pathname);
      const relative = path.relative(__dirname, file);
      if (!relative || relative.startsWith('..') || path.isAbsolute(relative) ||
          relative.split(path.sep).some(part => part.startsWith('.'))) {
        response.writeHead(404).end();
        return;
      }
      const stats = await fs.stat(file);
      if (stats.isDirectory() && !pathname.endsWith('/')) {
        response.writeHead(301, { Location: url.pathname + '/' + url.search }).end();
        return;
      }
      const asset = stats.isDirectory() ? path.join(file, 'index.html') : file;
      const type = types[path.extname(asset)];
      if (!type || relative === 'server.js') {
        response.writeHead(404).end();
        return;
      }
      const content = await fs.readFile(asset);
      response.writeHead(200, { 'Content-Type': type })
        .end(request.method === 'HEAD' ? undefined : content);
    } catch (error) {
      const status = error instanceof URIError ? 400 :
        ['ENOENT', 'ENOTDIR', 'EISDIR'].includes(error.code) ? 404 : 500;
      if (status === 500) console.error(error);
      response.writeHead(status).end();
    }
  });
  server.listen(Number(process.env.PORT || 8080));
  return server;
}

module.exports = { homePath, localizedHome, start };

if (require.main === module) {
  start().catch(error => {
    console.error(error);
    process.exitCode = 1;
  });
}
