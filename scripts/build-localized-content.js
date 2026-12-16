'use strict';
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const content = require('../content/localized-content.json');
const examples = require('../content/tool-examples.json');
const guideSteps = require('../content/guide-steps.json');
const { rows, langs } = require('../js/localization-data.js');
const { dateDescriptions } = require('../js/locale.js');
const { rewriteLinks, languageCode, homePath, contentPath, timeGuides } = require('../js/localized-navigation.js');
const codes = ['ko', 'en', 'ja', 'zh', 'es', 'fr', 'pt-br', 'de', 'hi', 'ru', 'cs'];
const tags = { ko: 'ko-KR', ja: 'ja-JP', 'pt-br': 'pt-BR', cs: 'cs-CZ', hi: 'hi-IN', ru: 'ru', de: 'de', fr: 'fr', es: 'es', zh: 'zh-Hans', en: 'en' };
const slugs = ['digital-clock', 'analog-clock', 'flip-clock', 'online-alarm-clock', 'countdown-timer', 'stopwatch-online', 'world-clock', 'pomodoro-timer', 'date-countdown', 'time-zone-converter'];
const nativeNames = {ko:'한국어',en:'English',ja:'日本語',zh:'简体中文',es:'Español',fr:'Français','pt-br':'Português (Brasil)',de:'Deutsch',hi:'हिन्दी',ru:'Русский',cs:'Čeština'};
const languageLabels = {ko:'언어',en:'Language',ja:'言語',zh:'语言',es:'Idioma',fr:'Langue','pt-br':'Idioma',de:'Sprache',hi:'भाषा',ru:'Язык',cs:'Jazyk'};
const koreanOriginal = {en:'Korean original',ja:'韓国語の原文',zh:'韩文原文',es:'Original en coreano',fr:'Original coréen','pt-br':'Original em coreano',de:'Koreanisches Original',hi:'मूल कोरियाई पाठ',ru:'Корейский оригинал',cs:'Korejský originál'};
const toolNames = {
  ja:['デジタル時計','タイムゾーン変換','オンライン目覚まし時計'],zh:['数字时钟','时区转换器','在线闹钟'],
  es:['Reloj digital','Conversor de zonas horarias','Alarma online'],fr:['Horloge numérique','Convertisseur de fuseaux horaires','Réveil en ligne'],
  'pt-br':['Relógio digital','Conversor de fusos horários','Alarme online'],de:['Digitaluhr','Zeitzonen-Umrechner','Online-Wecker'],
  hi:['डिजिटल घड़ी','समय क्षेत्र परिवर्तक','ऑनलाइन अलार्म'],ru:['Цифровые часы','Конвертер часовых поясов','Онлайн-будильник'],
  cs:['Digitální hodiny','Převodník časových pásem','Online budík']
};
const exampleLabels = {ko:'사용 예시',en:'Worked example',ja:'使用例',zh:'使用示例',es:'Ejemplo práctico',fr:'Exemple pratique','pt-br':'Exemplo prático',de:'Praxisbeispiel',hi:'व्यावहारिक उदाहरण',ru:'Пример',cs:'Praktický příklad'};
const koLabels = ['홈','사이트 소개','사용 가이드','개인정보처리방침','이용약관','문의','운영자','브라우저 저장','광고 및 쿠키','보유와 삭제','방침 변경','서비스 이용','시각과 알림','허용되는 이용','권리와 책임','문의','브라우저 시계 정확도','시간대와 서머타임','브라우저 알람과 타이머','단계','주의할 점'];
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const labels = code => code === 'ko' ? koLabels : content[code].labels;
const origin = 'https://clockdodo.com';
function alternates(kind) {
  return codes.map(code => '<link rel="alternate" hreflang="' + tags[code] + '" href="' + origin + contentPath(code, kind) + '">').join('') +
    '<link rel="alternate" hreflang="x-default" href="' + origin + contentPath('ko', kind) + '">';
}
function section(title, body) { return '<section><h2>' + esc(title) + '</h2><p>' + esc(body) + '</p></section>'; }
function anchor(url, label) { return '<a href="' + esc(url) + '">' + esc(label) + '</a>'; }
function languageNav(code,kind) {
  return '<nav class="language-nav" aria-label="' + esc(languageLabels[code]) + '">' + codes.map(c =>
    '<a href="' + contentPath(c,kind) + '" lang="' + tags[c] + '" hreflang="' + tags[c] + '"' +
    (c === code ? ' aria-current="page"' : '') + '>' + esc(nativeNames[c]) + '</a>').join('') + '</nav>';
}
function footer(code) {
  const l = labels(code);
  return '<footer><nav aria-label="' + esc(l[0]) + '">' + ['about','guide','privacy','terms','contact'].map((k,i) => anchor(contentPath(code,k),l[i+1])).join(' · ') + '</nav></footer>';
}
function page(code, kind, title, body, summary = title) {
  const l = labels(code);
  return '<!doctype html><html lang="' + tags[code] + '"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">' +
    '<title>' + esc(title) + ' | ClockDodo</title><meta name="description" content="' + esc(Array.from(summary).slice(0,160).join('')) + '">' +
    '<link rel="canonical" href="' + origin + contentPath(code,kind) + '">' + alternates(kind) +
    '<link rel="stylesheet" href="/css/localized-content.css?v=20261216-nav"></head><body><header>' + anchor(homePath(code),'ClockDodo') +
    '<nav>' + anchor(homePath(code),l[0]) + '</nav></header><main><h1>' + esc(title) + '</h1>' + body +
    languageNav(code,kind) + '</main>' + footer(code) + '</body></html>';
}
function write(url, html) {
  const file = path.join(root, url.replace(/^\//,'') + 'index.html');
  fs.mkdirSync(path.dirname(file), {recursive:true});
  fs.writeFileSync(file, html + '\n');
}
const generated = [];
for (const code of codes.filter(c => c !== 'ko')) {
  const d = content[code], l = d.labels;
  const operator = '<section><h2>' + esc(l[6]) + '</h2><p>ClockDodo · 이민정<br>' + anchor('mailto:han111104@naver.com','han111104@naver.com') + '</p></section>';
  const adLinks = '<p>' + anchor('https://policies.google.com/technologies/ads','Google') + ' · ' + anchor('https://adssettings.google.com/','Google Ads Settings') + '</p>';
  const pages = {
    privacy: '<p>' + esc(d.privacy[0]) + '</p>' + operator + d.privacy.slice(1).map((p,i) => section(l[7+i],p)).join('') + adLinks,
    terms: d.terms.map((p,i) => section(l[11+i],p)).join('') + '<p>' + anchor(contentPath(code,'contact'),l[5]) + '</p>',
    about: d.about.map(p => '<p>' + esc(p) + '</p>').join('') + '<p>' + anchor(contentPath(code,'guide'),l[2]) + '</p>',
    contact: '<p>' + esc(d.contact) + '</p><p>' + anchor('mailto:han111104@naver.com','han111104@naver.com') + '</p>',
    guide: d.about.slice(1).map(p => '<p>' + esc(p) + '</p>').join('') + '<h2>' + esc(timeGuides[code]) + '</h2>' +
      ['clock-accuracy','time-zone-conversion','browser-timers-and-alarms'].map((slug,i) => '<section><h3>' +
        anchor(contentPath(code,'learn') + slug + '/',l[16+i]) + '</h3><p>' + esc(d.guides[i]) + '</p></section>').join('')
  };
  if (code !== 'en') {
    pages.learn = '<p>' + esc(d.about[0]) + '</p>' + ['clock-accuracy','time-zone-conversion','browser-timers-and-alarms'].map((slug,i) =>
      '<section><h2>' + anchor(contentPath(code,'learn') + slug + '/',l[16+i]) + '</h2><p>' + esc(d.guides[i]) + '</p></section>').join('');
    ['clock-accuracy','time-zone-conversion','browser-timers-and-alarms'].forEach((slug,i) => {
      const kind = 'learn/' + slug;
      const tool = ['digital-clock','time-zone-converter','online-alarm-clock'][i];
      const steps = '<h2>' + esc(l[19]) + '</h2><ol>' + guideSteps[code][i].map(step => '<li>' + esc(step) + '</li>').join('') + '</ol>';
      write(contentPath(code,kind), page(code,kind,l[16+i],'<p>' + esc(d.guides[i]) + '</p>' + steps +
        '<p>' + anchor(homePath(code) + tool + '/',toolNames[code][i]) + '</p>',d.guides[i]));
      generated.push(contentPath(code,kind));
    });
  }
  for (const [kind, body] of Object.entries(pages)) {
    const title = kind === 'learn' ? timeGuides[code] : l[({about:1,guide:2,privacy:3,terms:4,contact:5})[kind]];
    const summary = ({privacy:d.privacy[0],terms:d.terms[0],about:d.about[0],contact:d.contact,guide:d.about[1],learn:d.about[0]})[kind];
    const original = ['privacy','terms'].includes(kind) ? '<p>' + anchor(contentPath('ko',kind),koreanOriginal[code]) + '</p>' : '';
    write(contentPath(code,kind), page(code,kind,title,body + original,summary));
    generated.push(contentPath(code,kind));
  }
}
function walk(dir) {
  return fs.readdirSync(dir,{withFileTypes:true}).flatMap(entry => {
    if (entry.name.startsWith('.') || ['node_modules','scripts','content','js','css'].includes(entry.name)) return [];
    const file = path.join(dir,entry.name);
    return entry.isDirectory() ? walk(file) : entry.name.endsWith('.html') ? [file] : [];
  });
}
for (const file of walk(root)) {
  const rel = path.relative(root,file).replace(/\\/g,'/');
  if (generated.includes('/' + rel.replace(/index\.html$/,''))) continue;
  let html = fs.readFileSync(file,'utf8');
  const code = languageCode(rel,html);
  const tool = html.match(/data-tool-page="([^"]+)"/)?.[1];
  if (!html.includes('/js/locale.js')) {
    if (rel.startsWith('learn/') || rel.startsWith('en/learn/')) {
      fs.writeFileSync(file,rewriteLinks(html,code));
    }
    continue;
  }
  html = html.replace(/<script src="\/js\/localization-data\.js[^"]*"><\/script>/g,'');
  html = html.replace(/(<script src="\/js\/locale\.js[^"]*"><\/script>)/,'<script src="/js/localization-data.js?v=20261216-quality"></script>$1');
  html = html.replace(/(\/js\/(?:locale|app|guide-links)\.js)(?:\?[^"]*)?(?=")/g,'$1?v=20261216-quality');
  html = rewriteLinks(html,code);
  const decorKo = {'CLOCK & TIME TOOLS':'시계와 시간 도구','LOCAL TIME /':'현지 시각 /','TIME':'시간','A LITTLE MORE ON TIME':'시간을 더 알차게','01 — MAKE TIME YOURS':'01 — 나만의 시간','01 / SEE':'01 / 확인','02 / FOCUS':'02 / 집중','03 / CONNECT':'03 / 연결','01 — WORLD CLOCK':'01 — 세계 시계','02 — TIME TOOLS':'02 — 시간 도구','STUDY · FOCUS · EVERYDAY':'공부 · 집중 · 일상'};
  const bodyIndex = html.indexOf('<body');
  if (bodyIndex >= 0) {
    const head = html.slice(0,bodyIndex), body = html.slice(bodyIndex);
    html = head + body.split(/(<script\b[\s\S]*?<\/script>)/gi).map(part => /^<script\b/i.test(part) ? part :
      part.replace(/>([^<>]+)</g,(match,value) => {
        const raw = value.trim().replace(/&amp;/g,'&');
        const index = langs.indexOf(code === 'pt-br' ? 'pt' : code);
        const translated = code === 'ko' ? decorKo[raw] : rows[raw]?.[index];
        return translated ? '>' + value.replace(value.trim(),esc(translated)) + '<' : match;
      })).join('');
  }
  if (tool) {
    const l = labels(code);
    html = html.replace(/<footer class="content-footer">[\s\S]*?<\/footer>/,
      '<footer class="content-footer">' + anchor(homePath(code),'ClockDodo') +
      ['about','guide','privacy','terms','contact'].map((k,i) => anchor(contentPath(code,k),l[i+1])).join('') + '</footer>');
    const slug = rel.split('/').at(-2);
    let index = slugs.indexOf(slug);
    if (slug === 'online-clock') index = 0;
    if (index >= 0) {
      const example = examples[code === 'pt-br' ? 'pt' : code][index];
      html = html.replace(/<!-- clockdodo-example:start -->[\s\S]*?<!-- clockdodo-example:end -->/g,'');
      html = html.replace('</main>','<!-- clockdodo-example:start --><section class="content-section"><h2>' + esc(exampleLabels[code]) +
        '</h2><p>' + esc(example) + '</p></section><!-- clockdodo-example:end --></main>');
    }
    if (tool === 'date') {
      const heading = html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/)?.[1]?.replace(/<[^>]*>/g,'').trim();
      if (heading) {
        html = html.replace(/<title>[\s\S]*?<\/title>/,'<title>' + heading + ' | ClockDodo</title>');
        html = html.replace(/(<meta property="og:title" content=")[^"]*"/,'$1' + heading + ' | ClockDodo"');
      }
      const desc = dateDescriptions[code === 'pt-br' ? 'pt' : code];
      html = html.replace(/(<meta (?:name="description"|property="og:description") content=")[^"]*"/g,(_,prefix) => prefix + esc(desc) + '"');
    }
  }
  fs.writeFileSync(file,html);
}
const existing = [
  ['about.html','about'],['guide.html','guide'],['privacy.html','privacy'],['terms.html','terms'],['contact.html','contact'],
  ...['','clock-accuracy','time-zone-conversion','browser-timers-and-alarms'].flatMap(slug => {
    const suffix = slug ? slug + '/' : '';
    const kind = slug ? 'learn/' + slug : 'learn';
    return [['learn/' + suffix + 'index.html',kind],['en/learn/' + suffix + 'index.html',kind]];
  })
];
for (const [file,kind] of existing) {
  const target = path.join(root,file);
  if (!fs.existsSync(target)) continue;
  let html = fs.readFileSync(target,'utf8');
  html = html.replace(/<link\b[^>]*rel="alternate"[^>]*hreflang="[^"]*"[^>]*>/g,'');
  html = html.replace('</head>',alternates(kind) + '</head>');
  html = html.replace(/<nav class="language-nav"[^>]*>[\s\S]*?<\/nav>/g,'');
  html = html.replace(/<nav class="related"[^>]*>(?=[\s\S]*?lang="ko-KR")[\s\S]*?<\/nav>/, '');
  html = html.replace('</main>', languageNav(file.startsWith('en/') ? 'en' : 'ko',kind) + '</main>');
  fs.writeFileSync(target,html);
}
const xml = '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
  generated.map(url => '  <url><loc>' + origin + url + '</loc></url>').join('\n') + '\n</urlset>\n';
fs.writeFileSync(path.join(root,'localized-content-sitemap.xml'),xml);

