'use strict';
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname,'..');
const read = file => fs.readFileSync(path.join(root,file),'utf8');
const home = read('index.html');
const ads = read('ads.txt');
const publisher = home.match(/<meta\s+name="google-adsense-account"\s+content="ca-(pub-\d+)"/)?.[1];
const authorized = ads.match(/^\s*google\.com\s*,\s*(pub-\d+)\s*,\s*DIRECT\s*,/im)?.[1];
const matches = Boolean(publisher && authorized && publisher === authorized);
const adScript = /pagead2\.googlesyndication\.com\/pagead\/js\/adsbygoogle\.js/.test(home);
console.log('AdSense verification meta:', publisher ? 'present' : 'missing');
console.log('ads.txt publisher matches:', matches ? 'yes' : 'no');
console.log('Ad serving script:', adScript ? 'present' : 'not enabled');
console.log('Check consent and account approval in AdSense before enabling ads.');
if (!matches) process.exitCode = 1;

