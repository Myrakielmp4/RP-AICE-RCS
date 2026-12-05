const fs=require('fs'),path=require('path'),vm=require('vm'),assert=require('assert/strict');
const dir=path.join(__dirname,'..','exports','AI Dungeon');
const code=name=>fs.readFileSync(path.join(dir,name+'.js'),'utf8');
const library=code('Library');
function hook(name,text,state,info={maxChars:20000}) {
 const context={state:JSON.parse(JSON.stringify(state)),info,text};
 const result=vm.runInNewContext(library+'\n'+code(name),context,{timeout:1000});
 return {result:JSON.parse(JSON.stringify(result)),state:JSON.parse(JSON.stringify(context.state))};
}
function runInput(text,s){return hook('Input',text,s)}
let s={quest:{progress:7},memory:{authorsNote:'Keep this',frontMemory:'Other module'},message:'Other notice'};
let r=runInput('\n/rcs set verbosity=4 ooc=0\n',s);assert.equal(r.result.stop,true);s=r.state;assert.equal(s.rp_aice_rcs.prefs.cfg.verbosity,'4');assert.equal(s.quest.progress,7);assert.equal(s.message.startsWith('Other notice'),true);assert.equal(s.memory.frontMemory,'Other module');
r=runInput('/rcs set verbosity=2 invalid=4',s);assert.equal(r.result.stop,true);assert.equal(r.state.rp_aice_rcs.prefs.cfg.verbosity,'4');assert.match(r.state.message,/Invalid command/);s=r.state;
r=runInput('> You say "/rcs off"',s);assert.equal(r.result.stop,undefined);assert.equal(r.result.text,'> You say "/rcs off"');assert.equal(r.state.rp_aice_rcs.prefs.on,true);assert.equal(r.state.message,'Other notice');s=r.state;
r=runInput('/rcs once verbosity=5',s);s=r.state;r=runInput('/rcs show',s);s=r.state;assert.match(s.message,/pending: verbosity=5/);
r=runInput('Open the door.',s);assert.equal(r.result.text,'Open the door.');s=r.state;
let c=hook('Context','CANON\nHISTORY',s,{maxChars:20});assert.equal(c.result.text,'CANON\nHISTORY');assert.match(c.state.message,/context budget/);assert.equal(c.state.rp_aice_rcs.prefs.pending.verbosity,'5');
c=hook('Context','CANON\nHISTORY',c.state);assert.match(c.result.text,/verbosity=5/);assert(c.result.text.startsWith('CANON\nHISTORY'));assert.match(c.result.text,/never reads, changes or overrides hard LLM\/provider parameters/);assert.equal(c.state.message,'Other notice');
let repeated=hook('Context',c.result.text,c.state);assert.equal(repeated.result.text,c.result.text);assert.equal(repeated.state.rp_aice_rcs.turn.injected,true);
let o=hook('Output','The door opens.',repeated.state);assert.equal(o.result.text,'The door opens.');assert.deepEqual(o.state.rp_aice_rcs.prefs.pending,{});assert.equal(o.state.rp_aice_rcs.turn,null);s=o.state;
r=runInput('Step inside.',s);c=hook('Context','CANON',r.state);assert.match(c.result.text,/verbosity=4/);assert.doesNotMatch(c.result.text,/verbosity=5 \(/);
r=runInput('/rcs off',s);s=r.state;r=runInput('RP',s);c=hook('Context','CANON',r.state);assert.equal(c.result.text,'CANON');
r=runInput('/rcs on',r.state);r=runInput('/rcs export',r.state);assert.match(r.state.message,/\/rcs restore verbosity=4 ooc=0/);
r=runInput('/rcs profile +18',r.state);assert.equal(r.state.rp_aice_rcs.prefs.cfg.intimacy,'5');r=runInput('/rcs reset',r.state);assert.equal(r.state.rp_aice_rcs.prefs.cfg.intimacy,'2');
r=runInput('/rcs once verbosity=5',r.state);c=hook('Context','Continue',r.state);assert.match(c.result.text,/verbosity=3/);assert.equal(c.state.rp_aice_rcs.prefs.pending.verbosity,'5');
r=runInput('RP',r.state);c=hook('Context','CANON',r.state,{});assert.equal(c.result.text,'CANON');assert.equal(c.state.rp_aice_rcs.prefs.pending.verbosity,'5');
assert.deepEqual(c.state.quest,{progress:7});assert.deepEqual(c.state.memory,{authorsNote:'Keep this',frontMemory:'Other module'});
// An unexpected foreign state slot fails closed rather than replacing it.
r=runInput('/rcs on',{rp_aice_rcs:{foreign:true}});assert.deepEqual(r.state.rp_aice_rcs,{foreign:true});assert.equal(r.result.stop,true);
console.log('AI Dungeon isolated-hook simulations: PASS');
