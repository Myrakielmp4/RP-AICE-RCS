(()=>{
 if(typeof context!=='object'||!context||!context.character||typeof context.character.scenario!=='string'||!context.chat)return;
 const h=context.chat, a=Array.isArray(h.last_messages)?h.last_messages:[];
 const raw=RCS.text(h.last_message);let current=a[a.length-1],history=a.slice();
 if((!raw&&raw!=='')||RCS.role(h)<0||RCS.role(h.last_message)<0)return;
 if(current&&RCS.role(current)===1&&RCS.text(current)===raw){}
 else if(current&&RCS.role(current)===1)return; // inconsistent latest user source
 else if(current&&RCS.role(current)===0&&RCS.text(current)===raw)return; // ambiguous author
 else if(RCS.role(h.last_message)===1){current=h.last_message;history.push(current);}else return; // positive user author signal required
 const complete=Number.isSafeInteger(h.message_count)&&h.message_count<=history.length;
 const result=RCS.render(RCS.replay(history,current,complete));
 const A='[[RP-AICE::RCS::BEGIN]]',B='[[RP-AICE::RCS::END]]';let s=context.character.scenario;
 const p=s.indexOf(A),q=s.indexOf(B);
 if(p!==-1||q!==-1){if(p<0||q<p+A.length||s.indexOf(A,p+A.length)!==-1||s.indexOf(B,q+B.length)!==-1)return;s=s.slice(0,p)+s.slice(q+B.length);}
 if(result)s+=(s?'\n\n':'')+A+'\n'+result+'\n'+B;
 context.character.scenario=s;
})();
