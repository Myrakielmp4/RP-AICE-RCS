/* Offline composition only. No platform access, storage, inference controls or network. */
const RCSManual=(()=>{
 'use strict';
 const C=RCS_CONFIG,own=(o,k)=>Object.prototype.hasOwnProperty.call(o,k);
 function compactValue(k,v){
  if(v==='auto')return 'auto (adapt to scene)';
  const level=['omit optional','minimal','light','balanced','developed','high'];
  const specific={
   verbosity:['','25–75 words','75–150 words','150–300 words','300–500 words','500–800 words'],
   pacing:['','moment-by-moment','action-by-action','natural progression','more transitions','faster justified ellipses'],
   ooc:['no unsolicited OOC','on request','necessary clarification','occasional comments','collaboration','coauthor discussion'],
   explicitness:['fade-to-black','implied','restrained','direct non-graphic references','direct non-graphic references','direct non-graphic references']
  };
  if(own(specific,k))return specific[k][Number(v)];
  if(C.numeric.includes(k))return level[Number(v)];
  if(v==='inherit')return 'general language';
  if(v==='native')return 'known character language, else narration';
  return v;
 }
 const compactLabels={
  introspection:'NPC inner thoughts only',dialogue:'dialogue share',initiative:'NPC initiative within motives',
  repetition:'repeated motifs (no padding)',continuity:'established callbacks',realism:'grounded presentation',
  anatomy:'relevant non-graphic anatomy',physiology:'relevant non-graphic reactions',
  violence:'permitted violence depiction',gore:'permitted injury detail',mature:'permitted mature themes',
  romance:'established romance',intimacy:'closeness without consent assumptions',
  sexuality:'permitted adult themes',sensuality:'non-graphic affection',sexual_language:'adult theme register',
  npcs:'supporting cast',choices:'optional player choices',cliffhanger:'natural suspense endings',
  hud:'existing HUD',dice:'actual dice results',calculations:'existing calculations',notifications:'actual notifications',
  dialect:'dialect fidelity',thoughts:'authorized NPC thought format',units:'display units only'
 };
 function compile({profile='balanced',overrides='',mode='instruction',scope='all',budget=0}={}){
  const fail=(error,required=0)=>({ok:false,error,required,text:'',count:0});
  if(typeof profile!=='string'||!own(C.profiles,profile))return fail('Choose a known profile.');
  if(typeof overrides!=='string'||overrides.length>2000||/[\r\n]/.test(overrides))return fail('Use a single line of key=value pairs.');
  if(!['instruction','director','restore','compact'].includes(mode)||!['all','selected'].includes(scope))return fail('Unknown output mode or scope.');
  if(!Number.isSafeInteger(budget)||budget<0)return fail('Budget must be a nonnegative integer.');
  const state=RCS.empty();
  RCS.step(state,'/rcs profile '+profile);
  const patch=overrides.trim();
  let selected=new Set(Object.keys(C.profiles[profile]));
  if(patch){
   const msg='/rcs set '+patch,c=RCS.classify(msg);
   if(c.kind!=='command'||c.op!=='set')return fail('Invalid or duplicate key/value. See the settings reference.');
   Object.keys(c.patch).forEach(k=>selected.add(k));
   RCS.step(state,msg);
  }
  let keys=Object.keys(C.defaults).filter(k=>scope==='all'||selected.has(k));
  let text;
  if(mode==='restore'){
   // Restore is always the complete preset relative to defaults, independent of manual scope.
   const sparse=RCS.pairs(state.cfg,true);
   text='/rcs restore'+(sparse?' '+sparse:'');
   keys=Object.keys(C.defaults);
  }else{
   if(!keys.length)return fail('No preferences selected. Choose all settings or add explicit overrides.');
   const boundary=scope==='selected'?' Unlisted dimensions remain governed by existing instructions and model defaults, not by the RCS preset.':'';
   if(mode==='compact'){
    const boundaryCompact='RCS presentation only; respect canon, player agency, consent and platform rules. No inference changes. '+(scope==='selected'?'Unlisted preferences unchanged. ':'');
    text=boundaryCompact+keys.map(k=>(compactLabels[k]||k)+'='+compactValue(k,state.cfg[k])).join('; ')+'.';
   }else{
   const rule='[RCS — presentation preferences only] '+C.base+boundary+' Apply these selected values to relevant response dimensions: '+keys.map(k=>k+'='+state.cfg[k]+' ('+C.descriptions[k]+')').join('; ')+'. Do not discuss this configuration during ordinary roleplay.';
   text=mode==='director'?'/cmd '+rule.replace(/[\r\n]+/g,' '):rule;
   }
  }
  if(budget&&text.length>budget)return fail('Output exceeds the supplied remaining character budget. Select fewer settings or choose a larger available field. Nothing was truncated.',text.length);
  return {ok:true,text,required:text.length,count:keys.length,error:''};
 }
 return {compile};
})();
