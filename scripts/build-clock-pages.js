'use strict';

const fs = require('node:fs');
const path = require('node:path');
const { languageNames } = require('../js/locale.js');
const { featureSeoCopy } = require('../js/seo-copy.js');

const root = path.resolve(__dirname, '..');
const origin = 'https://clockdodo.com';
const slugs = { ko: 'kr', pt: 'pt-br' };
const styleRoutes = [
  { slug: 'digital-clock', key: 'digital' },
  { slug: 'analog-clock', key: 'analog' },
  { slug: 'flip-clock', key: 'flip' },
];
const pageMetadata = {
  ko: [
    ["디지털 시계 · 숫자로 보는 현재시간", "시·분·초를 큰 숫자로 표시하는 디지털 시계를 브라우저에서 열어 보세요."],
    ["아날로그 시계 · 시침·분침·초침", "시침, 분침, 초침이 움직이는 온라인 아날로그 시계로 현재시간을 확인하세요."],
    ["플립 시계 · 숫자가 넘어가는 시계", "숫자판이 뒤집히는 플립 시계로 현재시간을 확인하세요. 브라우저에서 열 수 있습니다."],
  ],
  en: [
    ["Digital Clock · Hours, Minutes and Seconds", "Open a digital clock in your browser to read your local hours, minutes, and seconds at a glance."],
    ["Analog Clock · Live Clock with Hands", "Read the local time on a clock face with moving hour, minute, and second hands."],
    ["Flip Clock · Live Flipping Digits", "See your local time on a flip clock whose digits turn as time passes, right in your browser."],
  ],
  ja: [
    ["デジタル時計・時分秒の表示", "ブラウザでデジタル時計を開き、現在の時・分・秒を数字で確認できます。"],
    ["アナログ時計・針で見る現在時刻", "時針・分針・秒針が動く文字盤で、現在時刻を確認できます。"],
    ["フリップ時計・数字がめくれる時計", "時刻に合わせて数字がめくれるフリップ時計をブラウザで表示できます。"],
  ],
  zh: [
    ["数字时钟 · 显示时分秒", "在浏览器中打开数字时钟，一眼查看本地的小时、分钟和秒数。"],
    ["指针时钟 · 查看当前时间", "通过不断走动的时针、分针和秒针查看本地时间。"],
    ["翻页时钟 · 用翻页数字显示时间", "在浏览器中打开翻页时钟，查看随时间翻动的数字。"],
  ],
  es: [
    ["Reloj digital · Horas, minutos y segundos", "Mira la hora local en cifras con un reloj digital que puedes abrir en tu navegador."],
    ["Reloj analógico · Hora con agujas", "Lee la hora local en una esfera con agujas de horas, minutos y segundos en movimiento."],
    ["Reloj de solapas · Números abatibles", "Consulta la hora local con un reloj de solapas cuyos números cambian al pasar el tiempo."],
  ],
  fr: [
    ["Horloge numérique · Heures, minutes et secondes", "Affichez l’heure locale en chiffres, à la seconde près, sur une horloge ouverte dans votre navigateur."],
    ["Horloge analogique · Heure à aiguilles", "Lisez l’heure locale sur un cadran dont les aiguilles des heures, des minutes et des secondes avancent."],
    ["Horloge à volets · Chiffres basculants", "Affichez l’heure locale dans votre navigateur avec des chiffres qui basculent au fil du temps."],
  ],
  pt: [
    ["Relógio digital · Horas, minutos e segundos", "Abra o relógio digital no navegador e confira a hora local em números, com segundos."],
    ["Relógio analógico · Hora com ponteiros", "Confira a hora local em um mostrador com ponteiros de horas, minutos e segundos em movimento."],
    ["Relógio flip · Números que viram", "Veja a hora local no navegador com números que viram como as palhetas de um relógio flip."],
  ],
  de: [
    ["Digitale Uhr · Stunden, Minuten und Sekunden", "Lies die lokale Uhrzeit im Browser als Ziffern ab, einschließlich der laufenden Sekunden."],
    ["Analoge Uhr · Aktuelle Uhrzeit mit Zeigern", "Lies die Ortszeit auf einem Zifferblatt mit Stunden-, Minuten- und Sekundenzeiger ab."],
    ["Flip-Uhr · Uhrzeit mit Klappzahlen", "Zeige deine Ortszeit im Browser mit Zahlen an, die wie bei einer Klappuhr umschlagen."],
  ],
  hi: [
    ["डिजिटल घड़ी · घंटे, मिनट और सेकंड", "ब्राउज़र में डिजिटल घड़ी खोलें और स्थानीय समय घंटे, मिनट और सेकंड में पढ़ें।"],
    ["एनालॉग घड़ी · सुइयों से समय देखें", "घंटे, मिनट और सेकंड की चलती सुइयों वाले डायल पर स्थानीय समय देखें।"],
    ["फ्लिप घड़ी · पलटते अंकों में समय", "ब्राउज़र में फ्लिप घड़ी खोलें और समय के साथ पलटते अंकों में स्थानीय समय देखें।"],
  ],
  ru: [
    ["Цифровые часы · Часы, минуты и секунды", "Откройте цифровые часы в браузере и посмотрите местное время с точностью до секунды."],
    ["Аналоговые часы · Время на циферблате", "Смотрите местное время на циферблате с движущимися часовой, минутной и секундной стрелками."],
    ["Перекидные часы · Время с меняющимися цифрами", "Откройте в браузере часы с перекидными цифрами, чтобы следить за местным временем."],
  ],
  cs: [
    ["Digitální hodiny · Hodiny, minuty a sekundy", "Otevřete digitální hodiny v prohlížeči a přečtěte si místní čas včetně sekund."],
    ["Analogové hodiny · Čas na ciferníku", "Zjistěte místní čas na ciferníku s pohyblivou hodinovou, minutovou a sekundovou ručičkou."],
    ["Překlápěcí hodiny · Čas na otočných číslicích", "Zobrazte v prohlížeči svůj místní čas pomocí číslic, které se postupně překlápějí."],
  ],
};
const labels = {
  ko: ['시계 도구', '도구 열기', '활용 예시', '디지털 시계', '아날로그 시계', '플립 시계'],
  en: ['Clock tools', 'Open tool', 'Use cases', 'Digital Clock', 'Analog Clock', 'Flip Clock'],
  ja: ['時計ツール', 'ツールを開く', '活用例', 'デジタル時計', 'アナログ時計', 'フリップ時計'],
  zh: ['时钟工具', '打开工具', '使用场景', '数字时钟', '模拟时钟', '翻页时钟'],
  es: ['Herramientas de reloj', 'Abrir herramienta', 'Ejemplos de uso', 'Reloj digital', 'Reloj analógico', 'Reloj de flip'],
  fr: ['Outils d’horloge', 'Ouvrir l’outil', 'Exemples d’utilisation', 'Horloge numérique', 'Horloge analogique', 'Horloge à volets'],
  pt: ['Ferramentas de relógio', 'Abrir ferramenta', 'Exemplos de uso', 'Relógio digital', 'Relógio analógico', 'Relógio flip'],
  de: ['Uhrwerkzeuge', 'Werkzeug öffnen', 'Anwendungsbeispiele', 'Digitale Uhr', 'Analoge Uhr', 'Flip-Uhr'],
  hi: ['घड़ी टूल', 'टूल खोलें', 'उपयोग के उदाहरण', 'डिजिटल घड़ी', 'एनालॉग घड़ी', 'फ्लिप घड़ी'],
  ru: ['Инструменты часов', 'Открыть инструмент', 'Примеры использования', 'Цифровые часы', 'Аналоговые часы', 'Перекидные часы'],
  cs: ['Nástroje hodin', 'Otevřít nástroj', 'Příklady použití', 'Digitální hodiny', 'Analogové hodiny', 'Překlápěcí hodiny'],
};
const html = value => String(value).replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
const plain = value => value.replace(/<[^>]+>/g, '').replace(/&amp;/g, '&');
const copyEntries = code => [...featureSeoCopy[code].matchAll(/<article><h3>([\s\S]*?)<\/h3><p>([\s\S]*?)<\/p><\/article>/g)]
  .slice(0, 3).map(match => ({ heading: plain(match[1]), description: plain(match[2]) }));

for (const code of Object.keys(languageNames)) {
  const slug = slugs[code] || code;
  const lang = languageNames[code];
  const copy = copyEntries(code);
  const altLinks = Object.keys(languageNames).map(other => {
    const otherPrefix = other === 'ko' ? '' : '/' + (slugs[other] || other);
    return `<link rel="alternate" hreflang="${html(languageNames[other])}" href="${origin}${otherPrefix}/__STYLE__/">`;
  }).join('');
  for (let index = 0; index < styleRoutes.length; index++) {
    const route = styleRoutes[index];
    const homePath = code === 'ko' ? '/kr/' : `/${slug}/`;
    const url = `${code === 'ko' ? '' : '/' + slug}/${route.slug}/`;
    const [pageName, description] = pageMetadata[code][index];
    const title = pageName + ' | ClockDodo';
    const entry = copy[index];
    const label = labels[code];
    const alternate = altLinks.replaceAll('__STYLE__', route.slug);
    const page = `<!doctype html>
<html lang="${html(lang)}"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="index,follow"><title>${html(title)}</title>
<meta name="description" content="${html(description)}"><link rel="canonical" href="${origin}${url}">${alternate}
<link rel="alternate" hreflang="x-default" href="${origin}/en/${route.slug}/">
<meta property="og:type" content="website"><meta property="og:site_name" content="ClockDodo.com"><meta property="og:title" content="${html(title)}"><meta property="og:description" content="${html(description)}"><meta property="og:url" content="${origin}${url}">
<link rel="stylesheet" href="/css/content-pages.css"><link rel="stylesheet" href="/css/brand.css">
</head><body><div class="content-wrap"><header class="content-header"><a class="logo clockdodo-logo" href="${homePath}"><span class="logo-mark" aria-hidden="true"><span class="logo-clock"></span><span class="logo-beak"></span></span><span class="logo-wordmark"><span class="logo-name">ClockDodo<span class="logo-domain">.com</span></span><span class="logo-caption">CLOCK &amp; TIME TOOLS</span></span></a><a class="header-link" href="${homePath}">${html(label[0])}</a></header><main><section class="content-hero"><h1>${html(pageName)}</h1><p class="lead">${html(entry.description)}</p><a class="primary-link" href="${homePath}">${html(label[1])}</a></section><section class="content-section"><h2>${html(label[2])}</h2><p>${html(entry.description)}</p></section><section class="content-section"><h2>${html(label[0])}</h2><nav class="related"><a href="${homePath}">${html(label[index + 3])}</a><a href="${homePath}">ClockDodo</a></nav></section></main><footer class="content-footer"><a href="${homePath}">ClockDodo</a><a href="/about.html">About</a></footer></div></body></html>
`;
    const dir = path.join(code === 'ko' ? root : path.join(root, slug), route.slug);
    fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(path.join(dir, 'index.html'), page);
  }
}
