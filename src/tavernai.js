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
