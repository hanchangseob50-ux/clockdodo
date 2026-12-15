'use strict';

// Run after generating clock pages. Keep the existing localized titles, copy,
// canonical URLs and hreflang links, and put the working tool on each URL.
const fs = require('node:fs');
const path = require('node:path');
const { languageNames } = require('../js/locale.js');
const { homePath } = require('../server.js');

const root = path.resolve(__dirname, '..');
const tools = {
  'online-clock': ['clock', 'digital'],
  'digital-clock': ['clock', 'digital'],
  'analog-clock': ['clock', 'analog'],
  'flip-clock': ['clock', 'flip'],
  'online-alarm-clock': ['alarm'],
  'countdown-timer': ['timer'],
  'stopwatch-online': ['stopwatch'],
  'world-clock': ['world'],
  'time-zone-converter': ['zone'],
  'pomodoro-timer': ['pomodoro'],
  'date-countdown': ['date'],
};
const start = '<!-- clockdodo-tool -->';
const end = '<!-- /clockdodo-tool -->';
const block = /<!-- clockdodo-tool -->[\s\S]*?<!-- \/clockdodo-tool -->/g;
const assets = /<!-- clockdodo-tool-assets -->[\s\S]*?<!-- \/clockdodo-tool-assets -->/g;
const languageBlock = /<!-- clockdodo-tool-languages -->[\s\S]*?<!-- \/clockdodo-tool-languages -->/g;
const names = { ko: '한국어', en: 'English', ja: '日本語', zh: '简体中文', es: 'Español',
  fr: 'Français', pt: 'Português (Brasil)', de: 'Deutsch', hi: 'हिन्दी', ru: 'Русский', cs: 'Čeština' };
const styleLabels = {
  ko: ['온라인 시계', '디지털 시계', '아날로그 시계', '플립 시계', '다른 시계'],
  en: ['Online clock', 'Digital clock', 'Analog clock', 'Flip clock', 'Other clocks'],
  ja: ['オンライン時計', 'デジタル時計', 'アナログ時計', 'フリップ時計', 'ほかの時計'],
  zh: ['在线时钟', '数字时钟', '指针时钟', '翻页时钟', '其他时钟'],
  es: ['Reloj en línea', 'Reloj digital', 'Reloj analógico', 'Reloj de solapas', 'Otros relojes'],
  fr: ['Horloge en ligne', 'Horloge numérique', 'Horloge analogique', 'Horloge à volets', 'Autres horloges'],
  pt: ['Relógio online', 'Relógio digital', 'Relógio analógico', 'Relógio flip', 'Outros relógios'],
  de: ['Online-Uhr', 'Digitale Uhr', 'Analoge Uhr', 'Flip-Uhr', 'Weitere Uhren'],
  hi: ['ऑनलाइन घड़ी', 'डिजिटल घड़ी', 'एनालॉग घड़ी', 'फ्लिप घड़ी', 'अन्य घड़ियाँ'],
  ru: ['Онлайн-часы', 'Цифровые часы', 'Аналоговые часы', 'Перекидные часы', 'Другие часы'],
  cs: ['Online hodiny', 'Digitální hodiny', 'Analogové hodiny', 'Překlápěcí hodiny', 'Další hodiny'],
};

for (const code of Object.keys(languageNames)) {
  for (const [slug, [tool, mode]] of Object.entries(tools)) {
    const prefix = code === 'ko' ? '/' : homePath(code);
    const file = path.join(root, prefix.slice(1), slug, 'index.html');
    let page = fs.readFileSync(file, 'utf8').replace(block, '').replace(assets, '').replace(languageBlock, '')
      .replace(/<!-- clockdodo-related-clocks -->[\s\S]*?<!-- \/clockdodo-related-clocks -->/g, '')
      .replace(/<div class="toast" id="toast" role="status" aria-live="polite"><\/div><script src="\/js\/locale.js\?v=20261215-tools"><\/script><script src="\/js\/app.js\?v=20261215-tools"><\/script>/g, '');
    if (!page.includes('<section class="content-hero">') || !page.includes('</head>')) {
      throw new Error('Unexpected page structure: ' + file);
    }
    page = page.replace(/<body(?:\s[^>]*)?>/, '<body data-tool-page="' + tool +
      '" data-tool-lang="' + code + '"' + (mode ? ' data-clock-mode="' + mode + '"' : '') +
      (mode && slug !== 'online-clock' ? ' data-clock-fixed="true"' : '') + '>');
    page = page.replace(/<a class="primary-link"[^>]*>[\s\S]*?<\/a>/, '');
    // The older clock pages repeated their lead under "Use cases".
    if (mode || slug === 'online-clock') {
      page = page.replace(/<section class="content-section"><h2>[\s\S]*?<\/h2><p>[\s\S]*?<\/p><\/section>/, '');
      if (!page.includes('class="language-links')) {
        const links = Object.entries(languageNames).map(([other, lang]) => {
          const base = other === 'ko' ? '/' : homePath(other);
          return '<a href="' + base + slug + '/" lang="' + lang + '">' + names[other] + '</a>';
        }).join('');
        page = page.replace('</header>', '</header><!-- clockdodo-tool-languages -->' +
          '<nav class="related language-links" aria-label="Languages">' + links +
          '</nav><!-- /clockdodo-tool-languages -->');
      }
      page = page.replace(/<section class="content-section"><h2>[\s\S]*?<\/h2><nav class="related">[\s\S]*?<\/nav><\/section>/, '');
      const slugs = ['online-clock', 'digital-clock', 'analog-clock', 'flip-clock'];
      const base = code === 'ko' ? '/' : homePath(code);
      const links = slugs.map((other, index) => other === slug ? '' :
        '<a href="' + base + other + '/">' + styleLabels[code][index] + '</a>').join('');
      const related = '<!-- clockdodo-related-clocks --><section class="content-section"><h2>' +
        styleLabels[code][4] + '</h2><nav class="related">' + links +
        '</nav></section><!-- /clockdodo-related-clocks -->';
      page = page.replace('</main>', related + '</main>');
    }
    const widget = start + '<section class="feature-tool" aria-label="ClockDodo"><div class="toolbody" id="toolbody"></div></section>' + end;
    page = page.replace('</section>', '</section>' + widget);
    const css = '<!-- clockdodo-tool-assets --><link rel="stylesheet" href="/css/app.css"><link rel="stylesheet" href="/css/feature-tool.css"><!-- /clockdodo-tool-assets -->';
    page = page.replace('<head>', '<head>' + css);
    const scripts = '<div class="toast" id="toast" role="status" aria-live="polite"></div>' +
      '<script src="/js/locale.js?v=20261215-tools"></script><script src="/js/app.js?v=20261215-tools"></script>';
    page = page.replace('</body>', scripts + '</body>');
    fs.writeFileSync(file, page);
  }
}
