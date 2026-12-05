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
