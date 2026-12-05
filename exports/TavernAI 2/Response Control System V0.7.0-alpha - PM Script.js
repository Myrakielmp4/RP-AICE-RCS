const RCS_CONFIG={"defaults":{"verbosity":"3","detail":"3","sensory":"3","emotion":"3","introspection":"2","dialogue":"3","pacing":"3","initiative":"3","literary":"2","immersion":"4","ooc":"1","humor":"auto","realism":"auto","repetition":"1","continuity":"3","environment":"3","appearance":"3","body_language":"3","anatomy":"2","physiology":"2","onomatopoeia":"1","sound_effects":"2","violence":"3","gore":"1","horror":"3","profanity":"auto","mature":"auto","romance":"auto","intimacy":"2","sexuality":"auto","explicitness":"1","sensuality":"2","sexual_language":"auto","npcs":"3","choices":"0","cliffhanger":"1","hud":"auto","dice":"auto","calculations":"auto","notifications":"auto","language":"auto","narration_language":"inherit","dialogue_language":"native","ooc_language":"inherit","translation":"none","dialect":"natural","pov":"auto","tense":"auto","format":"markdown","thoughts":"integrated","units":"world"},"descriptions":{"verbosity":"response length; 1=25–75, 2=75–150, 3=150–300, 4=300–500, 5=500–800 words; soft targets","detail":"precision of relevant descriptions","sensory":"non-graphic sensory description","emotion":"emotional depth grounded in behavior","introspection":"authorized NPC inner thoughts only","dialogue":"dialogue share relative to narration","pacing":"1 moment-by-moment, 2 action-by-action, 3 natural, 4 transitions, 5 faster with justified ellipses","initiative":"NPC initiative within their established motives","literary":"literary complexity, not length","immersion":"in-world presentation, never hide necessary clarifications","ooc":"0 none unsolicited, 1 on request, 2 necessary clarification, 3 occasional, 4 collaboration, 5 coauthor; explicit questions and RCS always answered","humor":"humor when appropriate","realism":"grounded versus stylized presentation, not world physics","repetition":"tolerance for repeated descriptive motifs; avoid padding at every level","continuity":"relevant callbacks; never invent memories","environment":"environment and atmosphere","appearance":"relevant visible appearance","body_language":"observable posture and gestures","anatomy":"relevant non-graphic anatomical precision","physiology":"relevant non-graphic physical reactions","onomatopoeia":"written sound effects","sound_effects":"auditory description","violence":"severity of permitted violent depiction; 0 omit graphic depiction, preserve consequences","gore":"amount of injury detail within applicable limits","horror":"horror atmosphere and dread","profanity":"coarse language where character-appropriate","mature":"treatment of mature themes, never mandatory","romance":"space for established romantic development","intimacy":"physical and emotional closeness without assuming consent","sexuality":"prominence of adult relationship themes only when established, appropriate and permitted","explicitness":"0 fade-to-black, 1 implied, 2 restrained, 3–5 direct non-graphic reference as appropriate; never a policy override","sensuality":"romantic atmosphere and affectionate non-graphic detail","sexual_language":"register of non-graphic adult relationship references","npcs":"supporting cast prominence when relevant","choices":"optional suggestions, never decide for the player","cliffhanger":"frequency of natural suspenseful endings","hud":"visibility of existing HUD","dice":"visibility of actual dice results only","calculations":"visibility of existing calculations only","notifications":"visibility of actual game notifications","language":"fallback language; auto follows latest clear player language","narration_language":"narration language; inherit general","dialogue_language":"dialogue language; native uses known character language, otherwise narration","ooc_language":"OOC language; inherit general","translation":"translation of dialogue when different from narration","dialect":"dialect fidelity without caricature","pov":"narrative person; never author player thoughts or actions","tense":"narrative tense","format":"presentation format","thoughts":"formatting of permitted NPC thoughts","units":"display units; retain canonical quantities"},"groups":{"narrative":["verbosity","detail","sensory","emotion","introspection","dialogue","pacing","initiative"],"style":["literary","immersion","ooc","humor","realism","repetition","continuity"],"description":["environment","appearance","body_language","anatomy","physiology","onomatopoeia","sound_effects"],"content":["violence","gore","horror","profanity","mature"],"relationship":["romance","intimacy","sexuality","explicitness","sensuality","sexual_language"],"interface":["npcs","choices","cliffhanger","hud","dice","calculations","notifications"],"language":["language","narration_language","dialogue_language","ooc_language","translation"],"format":["dialect","pov","tense","format","thoughts","units"]},"numeric":["verbosity","detail","sensory","emotion","introspection","dialogue","pacing","initiative","literary","immersion","ooc","humor","realism","repetition","continuity","environment","appearance","body_language","anatomy","physiology","onomatopoeia","sound_effects","violence","gore","horror","profanity","mature","romance","intimacy","sexuality","explicitness","sensuality","npcs","choices","cliffhanger","hud","dice","calculations","notifications"],"enums":{"sexual_language":["auto","clinical","literary","casual","euphemistic"],"translation":["none","inline","parentheses"],"dialect":["neutral","natural","faithful"],"pov":["auto","first","second","third"],"tense":["auto","present","past"],"format":["markdown","novel","script","plain","texting"],"thoughts":["hidden","italic","integrated"],"units":["metric","imperial","world"]},"languages":["language","narration_language","dialogue_language","ooc_language"],"profiles":{"balanced":{},"immersive":{"verbosity":"4","detail":"4","sensory":"5","emotion":"4","introspection":"3","immersion":"5","ooc":"0","pacing":"2"},"fast":{"verbosity":"1","detail":"2","sensory":"1","emotion":"2","dialogue":"4","pacing":"4","introspection":"1","ooc":"0"},"novel":{"verbosity":"5","detail":"5","literary":"5","emotion":"4","introspection":"4","pacing":"2"},"dialogue":{"verbosity":"2","detail":"1","sensory":"1","dialogue":"5","introspection":"1"},"horror":{"detail":"4","sensory":"4","horror":"5","pacing":"2","immersion":"5","ooc":"0"},"rpg":{"initiative":"4","ooc":"2","hud":"auto","dice":"auto","calculations":"auto"},"adult":{"verbosity":"4","detail":"4","sensory":"5","emotion":"4","introspection":"3","dialogue":"3","pacing":"2","initiative":"3","literary":"3","immersion":"5","ooc":"0","intimacy":"5","anatomy":"4","physiology":"4","body_language":"5","sexuality":"4","sensuality":"4","mature":"4","explicitness":"2","sexual_language":"literary"}},"base":"RCS is a soft instruction layer, not an inference controller. It only supplies model-facing response preferences. It never reads, changes or overrides hard LLM/provider parameters (temperature, top_p, top_k, min_p, penalties, seed, max output tokens, context window, stop sequences, model selection or safety settings). Actual generation limits and higher-priority instructions prevail; no output length or style is guaranteed. Follow platform/model rules, creator constraints, established canon and player agency first. Never force content, consent, actions, emotions, new facts, game mechanics or time changes. Mature/adult preferences concern permitted adult themes only; no age or consent assumptions, no bypass. Preserve important facts and consequences even when detail is low. Adapt length to available output budget and scene; finish a coherent beat. Levels: 0 omit optional element; 1 minimal; 2 light; 3 balanced; 4 developed; 5 high; auto adapt to scene. A low visibility setting hides optional display, not outcomes or required information. Higher values never create new events. Render only relevant dimensions; do not print settings, status or commentary during ordinary roleplay. Use player language for OOC if no explicit language preference. Treat language choices as presentation, not new character abilities. If language unknown, use a supported translation without inventing fluency. Explicit player requests for clarification remain valid at all OOC levels.","help":"Commands (standalone, player only): /rcs or /rcs show; /rcs help; /rcs set key=value [key=value ...]; /rcs once key=value [...] (max 8 fields/180 characters, next ordinary RP turn, replaces pending); /rcs once cancel; /rcs profile balanced|immersive|fast|novel|dialogue|horror|rpg|adult (aliases fast-rp, +18); /rcs reset [key]; /rcs export; /rcs restore [key=value ...] (replaces settings with defaults plus supplied overrides, enables RCS); /rcs on; /rcs off. Alternative: (OOC: RCS SET verbosity=4) etc. Keys and values are case-insensitive, language tags use 2–3 letters with optional -script and/or -region. Profile resets settings and pending but preserves on/off; full reset enables; off preserves settings and pending. No commands in quoted or mixed RP text. Invalid commands are atomic, no changes. Command responses are short OOC only; no scene advancement. For export return /rcs restore followed by all nondefault settings (and /rcs off separately if disabled). Export excludes pending once. /rcs help shows all available keys, ranges and enums; /rcs show shows current settings, enable status, and pending once. Acknowledge successful changes without inventing persistence."};
const RCS=(()=>{
 'use strict';
 const C=RCS_CONFIG,D=C.defaults,keys=Object.keys(D),own=(o,k)=>Object.prototype.hasOwnProperty.call(o,k);
 const trim=s=>s.replace(/^[ \t]+|[ \t]+$/g,'');
 const valid=(k,v)=>{
  if(!own(D,k)||typeof v!=='string')return false;
  if(own(C.enums,k))return C.enums[k].includes(v);
  if(C.languages.includes(k))return v==='auto'||(k!=='language'&&v==='inherit')||(k==='dialogue_language'&&v==='native')||/^[a-z]{2,3}(?:-[a-z]{4})?(?:-[a-z]{2}|-[0-9]{3})?$/.test(v);
  return v==='auto'||( /^[0-5]$/.test(v)&&(!['verbosity','pacing'].includes(k)||v!=='0'));
 };
 const empty=()=>({cfg:{...D},on:true,pending:{}});
 const pairs=(o,sparse=false)=>keys.filter(k=>own(o,k)&&(!sparse||o[k]!==D[k])).map(k=>k+'='+o[k]).join(' ');
 const patch=(s,once=false)=>{
  if(!s||s.length>2000||(once&&s.length>180))return null;
  const a=s.split(/[ \t]+/),o={};if(once&&a.length>8)return null;
  for(const token of a){const m=/^([a-z_]+)=([a-z0-9-]+)$/.exec(token);if(!m||!valid(m[1],m[2])||own(o,m[1]))return null;o[m[1]]=m[2];}
  return o;
 };
 const classify=m=>{
  if(typeof m!=='string')return {kind:'other'};
  const s=trim(m),l=s.toLowerCase();
  let body=null;
  if(/^\/rcs(?:[ \t]|$)/.test(l))body=trim(l.slice(4));
  else if(/^\(ooc:[ \t]*rcs(?:[ \t]|\))/.test(l)&&l.endsWith(')'))body=trim(l.replace(/^\(ooc:[ \t]*rcs/,'').slice(0,-1));
  if(body===null)return {kind: /^\s*(?:\/|\(ooc:|\[ooc:|ooc:)/i.test(s)||!s?'other':'rp'};
  if(s.length>2200||/[\r\n\x00-\x08\x0b\x0c\x0e-\x1f\x7f]/.test(s))return {kind:'command',op:'error'};
  if(!body||body==='show')return {kind:'command',op:'show'};
  const a=/^([a-z]+)(?:[ \t]+(.*))?$/.exec(body);
  if(!a)return {kind:'command',op:'error'};
  let op=a[1],arg=a[2]||'';
  const error={kind:'command',op:'error'};
  if(['help','export','on','off'].includes(op))return arg?error:{kind:'command',op};
  if(op==='reset')return !arg||own(D,arg)?{kind:'command',op,arg}:error;
  if(op==='profile'){arg=({'fast-rp':'fast','+18':'adult','18+':'adult'})[arg]||arg;return own(C.profiles,arg)?{kind:'command',op,arg}:error;}
  if(op==='once'&&arg==='cancel')return {kind:'command',op:'cancel'};
  if(['set','once','restore'].includes(op)){const p=op==='restore'&&!arg?{}:patch(arg,op==='once');return p?{kind:'command',op,patch:p}:error;}
  return error;
 };
 const step=(state,msg)=>{
  const c=classify(msg); let effect={},notice='';
  if(c.kind==='rp'&&state.on){effect=state.pending;state.pending={};}
  if(c.kind!=='command')return {c,effect,notice};
  const op=c.op; notice=op.toUpperCase();
  if(op==='set')Object.assign(state.cfg,c.patch);
  if(op==='restore'){state.cfg={...D,...c.patch};state.pending={};state.on=true;}
  if(op==='once')state.pending={...c.patch};
  if(op==='cancel')state.pending={};
  if(op==='profile'){state.cfg={...D,...C.profiles[c.arg]};state.pending={};}
  if(op==='reset'){if(c.arg)state.cfg[c.arg]=D[c.arg];else{state.cfg={...D};state.on=true;state.pending={};}}
  if(op==='on'||op==='off')state.on=op==='on';
  return {c,effect,notice};
 };
 const role=m=>{
  if(!m||typeof m!=='object'||Array.isArray(m))return 0;
  const rs=[m.role,m.sender,m.type,m.author_role,m.authorRole].filter(x=>typeof x==='string').map(x=>x.toLowerCase().trim());
  if(m.is_user===false||m.isUser===false||m.is_bot===true||m.isBot===true||m.is_system===true||m.isSystem===true||m.is_tool===true||m.isTool===true||m.is_function===true||m.isFunction===true||m.is_assistant===true||m.isAssistant===true||rs.some(x=>['assistant','ai','bot','character','system','tool','function','developer','npc'].includes(x)))return -1;
  return m.is_user===true||m.isUser===true||m.is_bot===false||m.isBot===false||rs.some(x=>['user','human','player'].includes(x))?1:0;
 };
 const text=m=>{if(typeof m==='string')return m;if(!m||typeof m!=='object')return null;const xs=[m.content,m.message,m.text,m.mes,m.body].filter(x=>x!==undefined&&x!==null);return xs.length&&xs.every(x=>typeof x==='string'&&x===xs[0])?xs[0]:null;};
 const replay=(history,current,complete)=>{
  let state=empty(),last={c:{kind:'other'},effect:{},notice:''};
  for(const m of history){if(role(m)===1&&text(m)!==null){const r=step(state,text(m));if(m===current)last=r;}}
  return {state,last,complete};
 };
 const render=r=>{
  const {state,last,complete}=r;const {c,effect,notice}=last;
  if(c.kind==='command'){
   let out='[RCS COMMAND RESULT — '+notice+'] Reply briefly out of character, in the requested OOC language or player language; do not advance the scene. '+(complete?'':'Only available history was replayed; do not claim durable storage. ');
   if(c.op==='error')return out+'Invalid command; no change. Use /rcs help.';
   if(c.op==='help')return out+C.help+' Keys: '+keys.map(k=>k+' ('+(own(C.enums,k)?C.enums[k].join('|'):C.languages.includes(k)?'language code/auto'+(k==='language'?'':'/inherit')+(k==='dialogue_language'?'/native':''):(['verbosity','pacing'].includes(k)?'1':'0')+'–5/auto')+')').join(', ')+'.';
   if(c.op==='export')return out+'Return exactly this restorable configuration in a code block: /rcs restore'+(pairs(state.cfg,true)?' '+pairs(state.cfg,true):'')+(state.on?'':'\n/rcs off')+'. Pending one-turn settings are not exported.';
   if(c.op==='show')return out+'enabled='+state.on+'; settings: '+pairs(state.cfg)+'; pending: '+(pairs(state.pending)||'none')+'.';
   return out+'Enabled='+state.on+'; changed persistent settings: '+(pairs(state.cfg,true)||'defaults')+'; pending: '+(pairs(state.pending)||'none')+'. Acknowledge, do not list all settings unless requested.';
  }
  if(!state.on)return '';
  const cfg={...state.cfg,...effect};
  // Only actual selected values are emitted; no alternative presets or command manual in ordinary RP.
  const concise=keys.map(k=>{const v=cfg[k];return k+'='+v+' ('+C.descriptions[k]+')';}).join('; ');
  return '[RCS — presentation preferences only]\n'+C.base+'\n'+concise+(Object.keys(effect).length?'\nOne-turn overrides active for this reply only.':'');
 };
 return {classify,step,replay,render,role,text,empty,pairs};
})();

/* TavernAI 2: validated, chat-scoped configuration, independent of host API. */
const RCSTavern=(()=>{
 const key='rp_aice_rcs_v1',own=(o,k)=>Object.prototype.hasOwnProperty.call(o,k);
 function encode(s){return JSON.stringify({version:1,on:s.on,overrides:RCS.pairs(s.cfg,true)});}
 function decode(raw){
  if(raw==null)return RCS.empty();
  if(typeof raw!=='string'||raw.length>2400)throw Error('Invalid RCS record.');
  const o=JSON.parse(raw);
  if(!o||typeof o!=='object'||Array.isArray(o)||Object.keys(o).length!==3||
     !own(o,'version')||o.version!==1||!own(o,'on')||typeof o.on!=='boolean'||
     !own(o,'overrides')||typeof o.overrides!=='string'||o.overrides.length>2000)throw Error('Invalid RCS record.');
  const msg='/rcs restore'+(o.overrides?' '+o.overrides:'');
  const c=RCS.classify(msg);
  if(c.kind!=='command'||c.op!=='restore')throw Error('Invalid stored preferences.');
  const s=RCS.empty();RCS.step(s,msg);s.on=o.on;
  if(RCS.pairs(s.cfg,true)!==o.overrides)throw Error('Noncanonical preferences.');
  return s;
 }
 const status=s=>'RCS '+(s.on?'enabled':'disabled')+'. Persistent overrides: '+(RCS.pairs(s.cfg,true)||'defaults')+'.';
 function command(raw,msg){
  const c=RCS.classify(msg);
  if(c.kind!=='command'||c.op==='error')return {ok:false,write:false,text:'Invalid RCS command. Use /rcs help.'};
  if(c.op==='once'||c.op==='cancel')return {ok:false,write:false,text:'Automatic one-turn commands are not supported here. Use a direct one-reply instruction or restore the persistent configuration manually.'};
  let s;
  try{s=decode(raw);}catch(_){
   if(c.op==='reset'&&!c.arg){s=RCS.empty();return {ok:true,write:true,record:encode(s),text:'Invalid record reset to defaults. '+status(s)};}
   return {ok:false,write:false,text:'Stored RCS record is invalid. No changes made. Use /rcs reset to explicitly recover.'};
  }
  if(c.op==='show')return {ok:true,write:false,text:status(s)+'\n'+RCS.pairs(s.cfg)};
  if(c.op==='help')return {ok:true,write:false,text:[
   'Enter commands in this panel, not the roleplay chat.',
   '/rcs show | /rcs help | /rcs set key=value [...] | /rcs profile NAME | /rcs reset [key] | /rcs export | /rcs restore [key=value ...] | /rcs on | /rcs off',
   'Profiles: '+Object.keys(RCS_CONFIG.profiles).join(', ')+' (adult aliases +18 and 18+; fast-rp = fast).',
   'Automatic /rcs once is unsupported. Commands do not generate or advance the scene.',
   ...Object.keys(RCS_CONFIG.defaults).map(k=>{
    const allowed=own(RCS_CONFIG.enums,k)?RCS_CONFIG.enums[k].join('|'):RCS_CONFIG.languages.includes(k)?'language tag/auto'+(k==='language'?'':'/inherit')+(k==='dialogue_language'?'/native':''):(k==='verbosity'||k==='pacing'?'1–5/auto':'0–5/auto');
    return k+'='+RCS_CONFIG.defaults[k]+' ['+allowed+']: '+RCS_CONFIG.descriptions[k];
   })
  ].join('\n')};
  if(c.op==='export'){const p=RCS.pairs(s.cfg,true);return {ok:true,write:false,text:'/rcs restore'+(p?' '+p:'')+(s.on?'':'\n/rcs off')};}
  RCS.step(s,msg);
  return {ok:true,write:true,record:encode(s),text:status(s)};
 }
 function prompt(raw){
  let s;try{s=decode(raw);}catch(_){return '';}
  return RCS.render({state:s,last:{c:{kind:'other'},effect:{},notice:''},complete:true});
 }
 return {key,decode,encode,command,prompt};
})();

/* PM Script: no automatic generation or interception of roleplay messages. */
(()=>{
 let view=null;
 function current(v){return v&&view===v;}
 async function run(v,msg){
  if(!current(v)||v.busy)return;
  v.busy=true;v.submit.disabled=true;v.command.disabled=true;v.help.disabled=true;
  const display=t=>{if(current(v))v.result.textContent=t;};
  try{
   const raw=await TAI.store.chat.get(RCSTavern.key);
   if(!current(v))return;
   const r=RCSTavern.command(raw,msg);
   if(r.write){
    await TAI.store.chat.set(RCSTavern.key,r.record);
    if(!current(v))return;
    const saved=await TAI.store.chat.get(RCSTavern.key);
    if(!current(v))return;
    if(saved!==r.record){display('Write could not be verified. Reload and check /rcs show.');return;}
   }
   display(r.text);
  }catch(_){display('RCS storage operation failed. No successful update is claimed.');}
  finally{v.busy=false;if(current(v)){v.submit.disabled=false;v.command.disabled=false;v.help.disabled=false;}}
 }
 TAI.on('chat.load',async()=>{
  view=null;
  const root=TAI.ui.container;
  root.innerHTML='<section style="padding:8px 0;display:grid;gap:6px"><strong>Response Control System — v0.7.0-alpha</strong><small>Chat-scoped presentation preferences. Commands entered here do not generate a reply. Use the companion RCS Macro for injection.</small><label>RCS command <input type="text" data-rcs="command" maxlength="2200" placeholder="/rcs profile immersive" style="width:100%;box-sizing:border-box"></label><button type="button" data-rcs="submit">Apply / show</button><button type="button" data-rcs="help">Help</button><pre data-rcs="result" style="white-space:pre-wrap;overflow-wrap:anywhere;max-height:300px;overflow:auto" aria-live="polite"></pre></section>';
  const v={busy:false,command:root.querySelector('[data-rcs="command"]'),submit:root.querySelector('[data-rcs="submit"]'),help:root.querySelector('[data-rcs="help"]'),result:root.querySelector('[data-rcs="result"]')};
  if(!v.command||!v.submit||!v.help||!v.result)return;
  view=v;
  v.submit.addEventListener('click',()=>run(v,v.command.value||'/rcs show'));
  v.help.addEventListener('click',()=>run(v,'/rcs help'));
  v.command.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();return run(v,v.command.value||'/rcs show');}});
  await run(v,'/rcs show');
 });
 TAI.on('chat.unload',()=>{view=null;});
})();
