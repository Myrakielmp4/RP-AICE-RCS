const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict'),path=require('node:path');
const root=path.join(__dirname,'..');
const config=JSON.parse(fs.readFileSync(path.join(root,'src/config.json'),'utf8'));
const sandbox={};
vm.runInNewContext('const RCS_CONFIG='+JSON.stringify(config)+';\n'+fs.readFileSync(path.join(root,'src/engine.js'),'utf8')+'\n'+fs.readFileSync(path.join(root,'src/manual.js'),'utf8')+'\nglobalThis.manual=RCSManual;',sandbox);
const compile=(profile='balanced',overrides='',mode='instruction',scope='all',budget=0)=>sandbox.manual.compile({profile,overrides,mode,scope,budget});
let r=compile();assert(r.ok);assert.equal(r.count,51);for(const [k,v] of Object.entries(config.defaults))assert(r.text.includes(k+'='+v+' ('),k);assert(r.text.includes(config.base));
for(const p of Object.keys(config.profiles)){r=compile(p,'','restore');assert(r.ok);assert(r.text.startsWith('/rcs restore'));for(const [k,v] of Object.entries(config.profiles[p]))if(v!==config.defaults[k])assert(r.text.includes(k+'='+v),p+' '+k);}
r=compile('immersive','verbosity=2 narration_language=fr ooc=0','instruction','selected');assert(r.ok);assert(r.text.includes('verbosity=2 ('));assert(r.text.includes('narration_language=fr ('));assert(r.text.includes('ooc=0 ('));assert(!r.text.includes('units=world ('));assert(r.text.includes('Unlisted dimensions'));assert(r.count<51);
r=compile('balanced','detail=3','director','selected');assert(r.ok);assert.equal(r.count,1);assert(r.text.startsWith('/cmd '));assert(!/[\r\n]/.test(r.text));assert(r.text.includes('detail=3 ('));
assert(!compile('balanced','','instruction','selected').ok);
for(const bad of ['verbosity=0','detail=6','bad=1','verbosity=2 verbosity=3','language=inherit','detail=4\n/rcs off','pov=<script>'])assert(!compile('balanced',bad).ok,bad);
assert(!compile('unknown').ok);assert(!compile('balanced','','unknown').ok);assert(!compile('balanced','','instruction','invalid').ok);assert(!compile('balanced','','instruction','all',-1).ok);assert(!compile('balanced','','instruction','all',1.5).ok);
r=compile('balanced','detail=4','instruction','selected',20);assert(!r.ok);assert.equal(r.text,'');assert(r.required>20);assert(compile('balanced','detail=4','instruction','selected',r.required).ok);
r=compile('balanced','language=fr dialogue_language=ja','restore','selected');assert(r.ok);assert(r.text.includes('language=fr'));assert(r.text.includes('dialogue_language=ja'));
const html=fs.readFileSync(path.join(root,'tools/rcs-configurator.html'),'utf8');const scripts=[...html.matchAll(/<script>([\s\S]*?)<\/script>/g)];assert.equal(scripts.length,1);new vm.Script(scripts[0][1]);assert(html.includes('51 settings'));assert(!html.includes('src="http'));assert(!html.includes('fetch('));
console.log('Manual composer: PASS (51 settings, 8 profiles, validation, budget, generated HTML syntax)');

r=compile('balanced','verbosity=2 ooc=0 narration_language=fr','compact','selected',300);
assert(r.ok);assert.equal(r.count,3);assert(r.text.includes('75–150 words'));assert(r.text.includes('no unsolicited OOC'));assert(r.text.includes('narration_language=fr'));assert(r.text.includes('Unlisted preferences unchanged'));assert(r.text.includes('No inference changes'));assert(r.required<=300);
assert(!compile('balanced','verbosity=2 ooc=0 narration_language=fr','compact','selected',r.required-1).ok);
assert(compile('balanced','verbosity=2 ooc=0 narration_language=fr','compact','selected',r.required).ok);
assert(!compile('balanced','','compact','selected').ok);
assert(!compile('balanced','verbosity=0','compact','selected').ok);
for(const [k,v] of Object.entries(config.defaults)){const c=compile('balanced',k+'='+v,'compact','selected');assert(c.ok,k);assert.equal(c.count,1);assert(!c.text.includes('undefined'),k);}
for(const p of Object.keys(config.profiles)){const c=compile(p,'','compact','all');assert(c.ok,p);assert.equal(c.count,51);assert(!c.text.includes('undefined'),p);}
console.log('Compact composer: PASS (small fields, all settings and profiles, exact budget and invalid input)');
