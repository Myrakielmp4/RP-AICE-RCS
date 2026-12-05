function run(context){
 const c=context||{}, state=Object.prototype.hasOwnProperty.call(c,'state')?c.state:null;
 const h=Array.isArray(c.recentMessages)?c.recentMessages:[],current=h[h.length-1];
 if(RCS.role(c)<0||RCS.role(current)!==1||RCS.text(current)===null)return {text:'',state};
 const complete=Number.isSafeInteger(c.messageCount)&&c.messageCount<=h.length;
 return {text:RCS.render(RCS.replay(h,current,complete)),state};
}
