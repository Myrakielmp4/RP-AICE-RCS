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
