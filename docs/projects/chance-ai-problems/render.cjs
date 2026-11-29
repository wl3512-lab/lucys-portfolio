const { chromium } = require('/Users/lucyliu/Developer/edit-mode/node_modules/playwright');
const path = require('path'); const out = path.resolve(__dirname, '../../../assets/chance-ai');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:720,height:1561}});
await p.goto('file://'+path.join(__dirname,'marked.html'));await p.evaluate(()=>document.fonts.ready);
const names={p1:'old-result-marked',p2:'old-product-marked',p3:'old-home-marked'};
for(const [id,n] of Object.entries(names)) await (await p.$('#'+id)).screenshot({path:path.join(__dirname,n+'.png')});
await p.setViewportSize({width:1700,height:2080});await p.goto('file://'+path.join(__dirname,'skills.html'));await p.evaluate(()=>document.fonts.ready);await (await p.$('#p4')).screenshot({path:path.join(__dirname,'old-skills-marked.png')});
await b.close();})();
