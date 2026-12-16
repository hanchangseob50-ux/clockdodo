'use strict';
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname,'..');
function walk(dir) {
  return fs.readdirSync(dir,{withFileTypes:true}).flatMap(e => {
    if (e.name.startsWith('.') || ['node_modules','scripts','content','js','css'].includes(e.name)) return [];
    const p = path.join(dir,e.name);
    return e.isDirectory() ? walk(p) : e.name.endsWith('.html') ? [p] : [];
  });
}
let errors = [], count = 0;
for (const file of walk(root)) {
  const html = fs.readFileSync(file,'utf8');
  if (!html.includes('<html')) continue;
  count++;
  const visible = html.replace(/<script\b[\s\S]*?<\/script>/gi,'').replace(/<style\b[\s\S]*?<\/style>/gi,'');
  if (/>\s*(?:undefined|null|\[object Object\])\s*</.test(visible))
    errors.push([path.relative(root,file),'Invalid rendered text']);
  if (['learn/index.html','en/learn/index.html'].includes(path.relative(root,file).replace(/\\/g,'/'))) {
    const cards = visible.match(/<a class="learn-card"[^>]*>[\s\S]*?<\/a>/g) || [];
    if (cards.length !== 3 || cards.some(card => !/<h[23]>[^<]+<\/h[23]>/.test(card) || !/<p>[^<]+<\/p>/.test(card)))
      errors.push([path.relative(root,file),'Learning cards need headings and descriptions']);
  }
  for (const m of html.matchAll(/\b(?:href|src)="(\/[^"#?]*)(?:[?#][^"]*)?"/g)) {
    const url = m[1];
    if (url.startsWith('//')) continue;
    const target = path.resolve(root, '.' + decodeURIComponent(url));
    if (!target.startsWith(root + path.sep) && target !== root) { errors.push([file,url]); continue; }
    if (!fs.existsSync(target) || (fs.statSync(target).isDirectory() && !fs.existsSync(path.join(target,'index.html'))))
      errors.push([path.relative(root,file),url]);
  }
}
console.log('HTML pages:',count,'Quality errors:',errors.length);
for (const [file,url] of errors.slice(0,35)) console.log(file,'→',url);
if (errors.length) process.exitCode = 1;

