'use strict';

const { execFileSync } = require('node:child_process');
const path = require('node:path');

// Generate in dependency order. The tool enhancement must follow clock pages.
for (const script of ['build-localized-homes.js', 'build-clock-pages.js',
  'enhance-tool-pages.js', 'add-tool-guides.js', 'build-sitemap.js', 'build-learn-sitemap.js']) {
  execFileSync(process.execPath, [path.join(__dirname, script)], { stdio: 'inherit' });
}
