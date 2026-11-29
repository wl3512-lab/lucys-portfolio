const { chromium } = require('/Users/lucyliu/Developer/edit-mode/node_modules/playwright');
const path = require('path');
(async () => { const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1440, height: 960 } });
  await p.goto('file://' + path.join(__dirname, 'work-cover.html')); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(300);
  await (await p.$('#c')).screenshot({ path: path.join(__dirname, 'work-cover.png') }); await b.close(); })();
