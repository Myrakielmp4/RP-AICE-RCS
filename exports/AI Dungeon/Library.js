/* Response Control System V0.4.0-alpha — AI Dungeon. Experimental native hook adapter. */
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

/* AI Dungeon scenario adapter: only preferences and an owned notice, never fictional state. */
const RP_AICE_RCS_AID = (() => {
 'use strict';
 const SLOT='rp_aice_rcs', TAG='[RP-AICE RCS] ', VERSION=1;
 const own=(o,k)=>Object.prototype.hasOwnProperty.call(o,k);
 const obj=o=>o&&typeof o==='object'&&!Array.isArray(o);
 const keys=Object.keys(RCS_CONFIG.defaults);
 function validPairs(o,full=false){
  if(!obj(o)||(full&&Object.keys(o).length!==keys.length))return false;
  return Object.keys(o).every(k=>keys.includes(k)&&typeof o[k]==='string'&&RCS.classify('/rcs set '+k+'='+o[k]).op==='set');
 }
 function get(host){
  if(!own(host,SLOT))host[SLOT]={version:VERSION,prefs:RCS.empty(),turn:null,notice:'',block:''};
  const s=host[SLOT];
  if(!obj(s)||s.version!==VERSION||!obj(s.prefs)||typeof s.prefs.on!=='boolean'||!validPairs(s.prefs.cfg,true)||!validPairs(s.prefs.pending)||typeof s.notice!=='string'||typeof s.block!=='string')return null;
  if(s.turn!==null&&(!obj(s.turn)||!validPairs(s.turn.effect)||typeof s.turn.injected!=='boolean'))return null;
  return s;
 }
 // Clear our exact previous suffix, never an unrelated notification.
 function clearNotice(host,s){
  if(s.notice&&typeof host.message==='string'){
   if(host.message===s.notice)delete host.message;
   else if(host.message.endsWith('\n'+s.notice))host.message=host.message.slice(0,-s.notice.length-1);
  }
  s.notice='';
 }
 function notice(host,s,text){
  clearNotice(host,s);
  s.notice=TAG+text;
  host.message=(typeof host.message==='string'&&host.message?host.message+'\n':'')+s.notice;
 }
 function result(s,c){
  const p=s.prefs, pending=RCS.pairs(p.pending)||'none';
  if(c.op==='error')return 'Invalid command; no change. Use /rcs help.';
  if(c.op==='help')return RCS.render({state:p,last:{c,effect:{},notice:'HELP'},complete:true});
  if(c.op==='show')return 'enabled='+p.on+'; settings: '+RCS.pairs(p.cfg)+'; pending: '+pending;
  if(c.op==='export')return '/rcs restore'+(RCS.pairs(p.cfg,true)?' '+RCS.pairs(p.cfg,true):'')+(p.on?'':'\n/rcs off');
  return c.op.toUpperCase()+': enabled='+p.on+'; overrides: '+(RCS.pairs(p.cfg,true)||'defaults')+'; pending: '+pending;
 }
 function input(text,host){
  if(typeof text!=='string')return {text};
  // Only raw standalone Story-mode commands are recognized. Do/Say wrappers remain fictional input.
  const message=text.trim(), c=RCS.classify(message), s=get(host);
  if(!s){
   if(c.kind==='command'){
    const msg=TAG+'Incompatible stored state; no change. Use the manual configuration route.';
    host.message=(typeof host.message==='string'&&host.message?host.message+'\n':'')+msg;
    return {text,stop:true};
   }
   return {text};
  }
  clearNotice(host,s);s.turn=null;
  if(c.kind==='command'){
   RCS.step(s.prefs,message);notice(host,s,result(s,c));
   // Official API stops the game loop, but can surface a host error banner.
   return {text,stop:true};
  }
  // Do not consume a pending override until an ordinary input actually gets a successful output.
  if(c.kind==='rp'&&s.prefs.on)s.turn={effect:{...s.prefs.pending},injected:false};
  return {text};
 }
 function context(text,host,info){
  if(typeof text!=='string')return {text};
  const s=get(host);if(!s)return {text};
  // Remove only an exact suffix previously inserted by this module; never strip unrelated content.
  const original=s.block&&text.endsWith(s.block)?text.slice(0,-s.block.length):text;
  s.block='';if(s.turn)s.turn.injected=false;
  if(!s.prefs.on)return {text:original};
  const rendered=RCS.render({state:s.prefs,last:{c:{kind:'rp'},effect:s.turn?s.turn.effect:{},notice:''},complete:true});
  const block='\n\n[[RP-AICE::RCS::AID::BEGIN]]\n'+rendered+'\n[[RP-AICE::RCS::AID::END]]\n';
  // Never truncate the story or other instructions, or change the native context limit.
  if(!info||!Number.isSafeInteger(info.maxChars)||info.maxChars<=0||original.length+block.length>info.maxChars){
   notice(host,s,'Insufficient or unknown context budget; RCS preferences were not injected. Pending one-turn settings are retained.');
   return {text:original};
  }
  clearNotice(host,s);s.block=block;if(s.turn)s.turn.injected=true;
  return {text:original+block};
 }
 function output(text,host){
  const s=get(host);
  if(s&&s.turn){
   if(s.turn.injected&&typeof text==='string'&&text.trim()&&RCS.pairs(s.turn.effect)===RCS.pairs(s.prefs.pending))s.prefs.pending={};
   s.turn=null;
  }
  return {text};
 }
 return {input,context,output};
})();
