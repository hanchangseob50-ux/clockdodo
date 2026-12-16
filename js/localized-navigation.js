'use strict';
const content = require('../content/localized-content.json');
const timeGuides = {ko:'시간 가이드',en:'Time guides',ja:'時間ガイド',zh:'时间指南',es:'Guías de tiempo',fr:'Guides sur le temps','pt-br':'Guias de tempo',de:'Zeitratgeber',hi:'समय मार्गदर्शिका',ru:'Руководства по времени',cs:'Průvodce časem'};
const koLabels = ['홈','사이트 소개','사용 가이드','개인정보처리방침','이용약관','문의','운영자','브라우저 저장','광고 및 쿠키','보유와 삭제','방침 변경','서비스 이용','시각과 알림','허용되는 이용','권리와 책임','문의','브라우저 시계는 얼마나 정확할까요?','도시 간 시간 변환과 서머타임','브라우저 알람과 타이머의 작동 조건','단계','주의할 점'];
const tags = {ko:'ko-KR',en:'en',ja:'ja-JP',zh:'zh-Hans',es:'es',fr:'fr','pt-br':'pt-BR',de:'de',hi:'hi-IN',ru:'ru',cs:'cs-CZ'};
const original = {about:'/about.html',guide:'/guide.html',privacy:'/privacy.html',terms:'/terms.html',contact:'/contact.html',learn:'/learn/'};
const homePath = code => code === 'ko' ? '/kr/' : '/' + code + '/';
function contentPath(code, kind) {
  if (code === 'ko') return original[kind] || '/' + kind + '/';
  return '/' + code + '/' + kind + '/';
}
function languageCode(rel, html) {
  const tool = html.match(/data-tool-lang="([^"]+)"/)?.[1];
  const first = rel.split('/')[0];
  const raw = tool || (Object.hasOwn(tags,first) ? first : html.match(/<html[^>]* lang="([^"]+)"/)?.[1] || 'ko');
  const base = raw.toLowerCase().split('-')[0];
  return base === 'pt' ? 'pt-br' : Object.hasOwn(tags,base) ? base : 'ko';
}
function rewriteLinks(html, code) {
  const labels = code === 'ko' ? koLabels : content[code].labels;
  const esc = s => String(s).replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;');
  const kinds = ['about','guide','privacy','terms','contact'];
  return html.replace(/<a\b([^>]*?)href="([^"]+)"([^>]*)>([\s\S]*?)<\/a>/g,(all,before,href,after,label) => {
    // Cards contain headings and descriptions that must remain intact.
    if (/\bclass="[^"]*\blearn-card\b/.test(before + after)) return all;
    if (/\blang="/.test(before + after)) return all;
    let kind = kinds.find(k => href === original[k]);
    let target, title;
    if (kind) {
      target = contentPath(code,kind);
      title = labels[kinds.indexOf(kind) + 1];
    } else if (/class="hero-guide-link(?: |")/.test(before + after)) {
      kind = (before + after).includes('hero-guide-manual') ? 'guide' : 'learn';
      target = contentPath(code,kind);
      title = kind === 'guide' ? labels[2] : timeGuides[code];
    } else if (/^\/(?:en\/)?learn\/(?:clock-accuracy|time-zone-conversion|browser-timers-and-alarms)\/$/.test(href) || href === '/en/learn/' || href === '/learn/') {
      const slug = href.match(/\/learn\/([^/]+)\//)?.[1];
      target = contentPath(code, slug ? 'learn/' + slug : 'learn');
      title = slug ? labels[16 + ['clock-accuracy','time-zone-conversion','browser-timers-and-alarms'].indexOf(slug)] : timeGuides[code];
    } else return all;
    const attrs = (before + after).replace(/\s+hreflang="[^"]*"/g,'');
    return '<a' + attrs + ' href="' + esc(target) + '" hreflang="' + tags[code] + '">' + esc(title) + '</a>';
  });
}
module.exports = { rewriteLinks, languageCode, homePath, contentPath, timeGuides };

