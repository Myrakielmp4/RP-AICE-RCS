import ctypes as C,json,pathlib
lib=C.CDLL('liblua5.4.so.0');lib.luaL_newstate.restype=C.c_void_p
lib.luaL_openlibs.argtypes=[C.c_void_p];lib.luaL_loadstring.argtypes=[C.c_void_p,C.c_char_p];lib.lua_pcallk.argtypes=[C.c_void_p,C.c_int,C.c_int,C.c_int,C.c_longlong,C.c_void_p];lib.lua_tolstring.argtypes=[C.c_void_p,C.c_int,C.c_void_p];lib.lua_tolstring.restype=C.c_char_p;lib.lua_close.argtypes=[C.c_void_p]
code=json.loads(next((pathlib.Path(__file__).resolve().parents[1]/'exports'/'Saucepan').glob('*.json')).read_text())['definition']['rules']['phase_1'][0]['actions'][0]['code']
harness='local function run(state,user_message)\n'+code+'\nend\n'+'''
local s=run({},'/rcs set verbosity=4 language=fr'); assert(s.rcs_notice=='UPDATED' and s.rcs_cfg_narrative=='verbosity=4' and s.rcs_cfg_language=='language=fr')
s=run(s,'/rcs set verbosity=2 bad=4'); assert(s.rcs_notice=='ERROR_INVALID_COMMAND' and s.rcs_cfg_narrative=='verbosity=4')
s=run(s,'/rcs once verbosity=5'); assert(s.rcs_pending=='verbosity=5')
s=run(s,'/rcs show');assert(s.rcs_pending=='verbosity=5' and s.rcs_effect=='')
s=run(s,'RP');assert(s.rcs_effect=='verbosity=5' and s.rcs_pending=='')
s=run(s,'RP');assert(s.rcs_effect=='' and s.rcs_cfg_narrative=='verbosity=4')
s=run(s,'/rcs off');assert(s.rcs_on=='off' and s.rcs_cfg_narrative=='verbosity=4')
s=run(s,'/rcs on');assert(s.rcs_on=='on' and s.rcs_cfg_narrative=='verbosity=4')
s=run(s,'/rcs profile adult');assert(s.rcs_notice=='PROFILE' and s.rcs_cfg_relationship:find('intimacy=5',1,true))
s=run(s,'/rcs reset');assert(s.rcs_cfg_relationship=='')
s=run(s,'(OOC: RCS SET verbosity=4)');assert(s.rcs_cfg_narrative=='verbosity=4')
s=run(s,'/rcs restore language=zh-hant-tw dialogue_language=ja');assert(s.rcs_cfg_language=='language=zh-hant-tw dialogue_language=ja')
s=run(s,'/rcs set language=en-us-x');assert(s.rcs_notice=='ERROR_INVALID_COMMAND')
s=run(s,'/rcs once detail=5');s=run(s,'/rcs off');s=run(s,'RP');assert(s.rcs_pending=='detail=5' and s.rcs_effect=='');s=run(s,'/rcs on');s=run(s,'RP');assert(s.rcs_effect=='detail=5')
for _,v in pairs(s) do assert(#v<=200) end
'''
L=lib.luaL_newstate();lib.luaL_openlibs(L)
rc=lib.luaL_loadstring(L,harness.encode());rc=rc or lib.lua_pcallk(L,0,0,0,0,None)
if rc: raise RuntimeError(lib.lua_tolstring(L,-1,None).decode())
lib.lua_close(L); print('Lua 5.4 simulated checks: PASS')
