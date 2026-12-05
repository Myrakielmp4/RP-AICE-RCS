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
