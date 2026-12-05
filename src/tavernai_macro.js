/* Pre-generation Macro: read only, including in Preview. */
try{
 const raw=TAI.store.chat.get(RCSTavern.key);
 const text=RCSTavern.prompt(raw);
 if(text)print(text);
}catch(_){
 // Leave the original prompt intact when storage is unavailable.
}
