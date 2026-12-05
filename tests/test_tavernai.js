const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict'),path=require('node:path');
const root=path.join(__dirname,'..'),dir=path.join(root,'exports','TavernAI 2'),name='Response Control System V0.7.0-alpha';
const config=JSON.parse(fs.readFileSync(path.join(root,'src/config.json'),'utf8'));
const prefix='const RCS_CONFIG='+JSON.stringify(config)+';\n'+fs.readFileSync(path.join(root,'src/engine.js'),'utf8')+'\n';
const pure=vm.runInNewContext(prefix+fs.readFileSync(path.join(root,'src/tavernai.js'),'utf8')+'\nRCSTavern;');
const script=fs.readFileSync(path.join(dir,name+' - PM Script.js'),'utf8');
const macro=fs.readFileSync(path.join(dir,name+' - Prompt Macro.txt'),'utf8');
const execute=(code,context)=>new vm.Script(code).runInNewContext(context);

let raw=pure.encode(pure.decode(null)),set=pure.command(raw,'/rcs set verbosity=2 narration_language=fr ooc=0');assert(set.ok&&set.write);
assert(pure.prompt(set.record).includes('verbosity=2 ('));assert(pure.prompt(set.record).includes('narration_language=fr ('));
assert.equal(pure.command(set.record,'/rcs export').text,'/rcs restore verbosity=2 ooc=0 narration_language=fr');
for(const invalid of ['verbosity=9','verbosity=4 ooc=9','unknown=1','verbosity=2 verbosity=3'])assert.equal(pure.command(set.record,'/rcs set '+invalid).write,false);
assert.equal(pure.command(set.record,'/rcs once verbosity=5').write,false);
assert.equal(pure.command(set.record,'He says /rcs off').write,false);
let off=pure.command(set.record,'/rcs off').record;assert.equal(pure.prompt(off),'');assert.equal(pure.prompt(pure.command(off,'/rcs on').record),pure.prompt(set.record));
assert(pure.command(set.record,'/rcs help').text.includes('units=world'));
for(const [k,v] of Object.entries(config.defaults)){const r=pure.command(raw,'/rcs set '+k+'='+v);assert(r.ok,k);assert.equal(pure.decode(r.record).cfg[k],v,k);}
for(const [p,values] of Object.entries(config.profiles)){const r=pure.command(set.record,'/rcs profile '+p);assert(r.ok,p);const s=pure.decode(r.record);for(const [k,v] of Object.entries(values))assert.equal(s.cfg[k],v,p+' '+k);}
assert.equal(pure.prompt('{bad'),'');assert.equal(pure.command('{bad','/rcs set verbosity=4').write,false);assert(pure.command('{bad','/rcs reset').write);
assert.equal(pure.prompt(JSON.stringify({version:1,on:true,overrides:'verbosity=9'})),'');
assert(macro.startsWith('<%\n')&&macro.endsWith('%>\n'));assert.equal(macro.split('%>').length,2);
function inject(record){
 let output='',reads=0;
 execute(macro.slice(3,-3),{TAI:{store:{chat:{get(k){assert.equal(k,pure.key);reads++;return record;}}}},print(s){output+=s;}});
 assert.equal(reads,1);return output;
}
assert.equal(inject(set.record),pure.prompt(set.record));assert.equal(inject(off),'');assert.equal(inject('{bad'),'');assert.equal(inject(set.record),inject(set.record));
function host(){
 const events={},nodes={};
 for(const n of ['command','submit','help','result'])nodes[n]={value:'',textContent:'',disabled:false,events:{},addEventListener(e,h){this.events[e]=h;}};
 let store=new Map([['unrelated','retain']]),writes=0,fail=false,ignoreWrite=false;
 const TAI={on(e,h){events[e]=h;},ui:{container:{innerHTML:'',querySelector(q){return nodes[q.match(/"([^"]+)"/)[1]];}}},store:{chat:{async get(k){if(fail)throw Error('unavailable');return store.get(k);},async set(k,v){if(fail)throw Error('unavailable');writes++;if(!ignoreWrite)store.set(k,v);}}}};
 execute(script,{TAI});
 return {events,nodes,store,writes:()=>writes,fail(v){fail=v;},ignore(v){ignoreWrite=v;},async enter(s){nodes.command.value=s;await nodes.submit.events.click();}};
}
async function suite(){
 const h=host();await h.events['chat.load']();assert.equal(h.writes(),0);assert(h.nodes.result.textContent.includes('verbosity=3'));
 await h.enter('/rcs set verbosity=4 dialogue_language=ja');assert.equal(h.writes(),1);assert(h.nodes.result.textContent.includes('verbosity=4'));const stored=h.store.get(pure.key);assert(inject(stored).includes('dialogue_language=ja ('));assert.equal(h.store.get('unrelated'),'retain');
 await h.enter('/rcs set verbosity=2 bad=1');assert.equal(h.writes(),1);assert.equal(h.store.get(pure.key),stored);
 await h.enter('/rcs once detail=5');assert.equal(h.writes(),1);assert(h.nodes.result.textContent.includes('not supported'));
 await h.enter('/rcs export');assert.equal(h.nodes.result.textContent,'/rcs restore verbosity=4 dialogue_language=ja');assert.equal(h.writes(),1);
 h.ignore(true);await h.enter('/rcs off');assert(h.nodes.result.textContent.includes('could not be verified'));assert.equal(h.store.get(pure.key),stored);h.ignore(false);
 h.fail(true);await h.enter('/rcs off');assert(h.nodes.result.textContent.includes('failed'));h.fail(false);
 await h.enter('/rcs off');assert.equal(inject(h.store.get(pure.key)),'');
 const stale=h.nodes.submit.events.click;h.events['chat.unload']();await h.enter('/rcs on');assert.equal(inject(h.store.get(pure.key)),'');
 await h.events['chat.load']();await stale();assert.equal(inject(h.store.get(pure.key)),'');
 const fresh=host();await fresh.events['chat.load']();assert(fresh.nodes.result.textContent.includes('verbosity=3'));assert.equal(fresh.store.has(pure.key),false);
}

suite().then(()=>console.log('TavernAI 2: PASS (51 settings, 8 profiles, UI, read-only macro, storage errors, chat isolation, stale callbacks)')).catch(e=>{console.error(e);process.exitCode=1;});
