import json, pathlib, glob, copy, uuid, zipfile
W=pathlib.Path(__file__).resolve().parent; P=W.parent; OUT=P/'exports'; NAME='Response Control System V0.1.0-alpha'
# key, default, meaning, group; numeric settings use 0..5 or auto unless otherwise noted.
rows=[
('verbosity',3,'response length; 1=25–75, 2=75–150, 3=150–300, 4=300–500, 5=500–800 words; soft targets','narrative'),
('detail',3,'precision of relevant descriptions','narrative'),('sensory',3,'non-graphic sensory description','narrative'),('emotion',3,'emotional depth grounded in behavior','narrative'),('introspection',2,'authorized NPC inner thoughts only','narrative'),('dialogue',3,'dialogue share relative to narration','narrative'),('pacing',3,'1 moment-by-moment, 2 action-by-action, 3 natural, 4 transitions, 5 faster with justified ellipses','narrative'),('initiative',3,'NPC initiative within their established motives','narrative'),
('literary',2,'literary complexity, not length','style'),('immersion',4,'in-world presentation, never hide necessary clarifications','style'),('ooc',1,'0 none unsolicited, 1 on request, 2 necessary clarification, 3 occasional, 4 collaboration, 5 coauthor; explicit questions and RCS always answered','style'),('humor','auto','humor when appropriate','style'),('realism','auto','grounded versus stylized presentation, not world physics','style'),('repetition',1,'tolerance for repeated descriptive motifs; avoid padding at every level','style'),('continuity',3,'relevant callbacks; never invent memories','style'),
('environment',3,'environment and atmosphere','description'),('appearance',3,'relevant visible appearance','description'),('body_language',3,'observable posture and gestures','description'),('anatomy',2,'relevant non-graphic anatomical precision','description'),('physiology',2,'relevant non-graphic physical reactions','description'),('onomatopoeia',1,'written sound effects','description'),('sound_effects',2,'auditory description','description'),
('violence',3,'severity of permitted violent depiction; 0 omit graphic depiction, preserve consequences','content'),('gore',1,'amount of injury detail within applicable limits','content'),('horror',3,'horror atmosphere and dread','content'),('profanity','auto','coarse language where character-appropriate','content'),('mature','auto','treatment of mature themes, never mandatory','content'),
('romance','auto','space for established romantic development','relationship'),('intimacy',2,'physical and emotional closeness without assuming consent','relationship'),('sexuality','auto','prominence of adult relationship themes only when established, appropriate and permitted','relationship'),('explicitness',1,'0 fade-to-black, 1 implied, 2 restrained, 3–5 direct non-graphic reference as appropriate; never a policy override','relationship'),('sensuality',2,'romantic atmosphere and affectionate non-graphic detail','relationship'),('sexual_language','auto','register of non-graphic adult relationship references','relationship'),
('npcs',3,'supporting cast prominence when relevant','interface'),('choices',0,'optional suggestions, never decide for the player','interface'),('cliffhanger',1,'frequency of natural suspenseful endings','interface'),('hud','auto','visibility of existing HUD','interface'),('dice','auto','visibility of actual dice results only','interface'),('calculations','auto','visibility of existing calculations only','interface'),('notifications','auto','visibility of actual game notifications','interface'),
('language','auto','fallback language; auto follows latest clear player language','language'),('narration_language','inherit','narration language; inherit general','language'),('dialogue_language','native','dialogue language; native uses known character language, otherwise narration','language'),('ooc_language','inherit','OOC language; inherit general','language'),('translation','none','translation of dialogue when different from narration','language'),
('dialect','natural','dialect fidelity without caricature','format'),('pov','auto','narrative person; never author player thoughts or actions','format'),('tense','auto','narrative tense','format'),('format','markdown','presentation format','format'),('thoughts','integrated','formatting of permitted NPC thoughts','format'),('units','world','display units; retain canonical quantities','format')]
D={k:str(v) for k,v,_,_ in rows}; DESC={k:x for k,_,x,_ in rows}; groups={}
for k,v,x,g in rows: groups.setdefault(g,[]).append(k)
E={'sexual_language':['auto','clinical','literary','casual','euphemistic'],'translation':['none','inline','parentheses'],'dialect':['neutral','natural','faithful'],'pov':['auto','first','second','third'],'tense':['auto','present','past'],'format':['markdown','novel','script','plain','texting'],'thoughts':['hidden','italic','integrated'],'units':['metric','imperial','world']}
langs=['language','narration_language','dialogue_language','ooc_language']; num=[k for k in D if k not in E and k not in langs]
profiles={'balanced':{},'immersive':dict(verbosity=4,detail=4,sensory=5,emotion=4,introspection=3,immersion=5,ooc=0,pacing=2),'fast':dict(verbosity=1,detail=2,sensory=1,emotion=2,dialogue=4,pacing=4,introspection=1,ooc=0),'novel':dict(verbosity=5,detail=5,literary=5,emotion=4,introspection=4,pacing=2),'dialogue':dict(verbosity=2,detail=1,sensory=1,dialogue=5,introspection=1),'horror':dict(detail=4,sensory=4,horror=5,pacing=2,immersion=5,ooc=0),'rpg':dict(initiative=4,ooc=2,hud='auto',dice='auto',calculations='auto'),'adult':dict(verbosity=4,detail=4,sensory=5,emotion=4,introspection=3,dialogue=3,pacing=2,initiative=3,literary=3,immersion=5,ooc=0,intimacy=5,anatomy=4,physiology=4,body_language=5,sexuality=4,sensuality=4,mature=4,explicitness=2,sexual_language='literary')}
profiles={k:{a:str(b) for a,b in v.items()} for k,v in profiles.items()}
assert len(D)==len(rows)
base='RCS is a soft instruction layer, not an inference controller. It only supplies model-facing response preferences. It never reads, changes or overrides hard LLM/provider parameters (temperature, top_p, top_k, min_p, penalties, seed, max output tokens, context window, stop sequences, model selection or safety settings). Actual generation limits and higher-priority instructions prevail; no output length or style is guaranteed. Follow platform/model rules, creator constraints, established canon and player agency first. Never force content, consent, actions, emotions, new facts, game mechanics or time changes. Mature/adult preferences concern permitted adult themes only; no age or consent assumptions, no bypass. Preserve important facts and consequences even when detail is low. Adapt length to available output budget and scene; finish a coherent beat. Levels: 0 omit optional element; 1 minimal; 2 light; 3 balanced; 4 developed; 5 high; auto adapt to scene. A low visibility setting hides optional display, not outcomes or required information. Higher values never create new events. Render only relevant dimensions; do not print settings, status or commentary during ordinary roleplay. Use player language for OOC if no explicit language preference. Treat language choices as presentation, not new character abilities. If language unknown, use a supported translation without inventing fluency. Explicit player requests for clarification remain valid at all OOC levels.'
helptext='Commands (standalone, player only): /rcs or /rcs show; /rcs help; /rcs set key=value [key=value ...]; /rcs once key=value [...] (max 8 fields/180 characters, next ordinary RP turn, replaces pending); /rcs once cancel; /rcs profile balanced|immersive|fast|novel|dialogue|horror|rpg|adult (aliases fast-rp, +18); /rcs reset [key]; /rcs export; /rcs restore [key=value ...] (replaces settings with defaults plus supplied overrides, enables RCS); /rcs on; /rcs off. Alternative: (OOC: RCS SET verbosity=4) etc. Keys and values are case-insensitive, language tags use 2–3 letters with optional -script and/or -region. Profile resets settings and pending but preserves on/off; full reset enables; off preserves settings and pending. No commands in quoted or mixed RP text. Invalid commands are atomic, no changes. Command responses are short OOC only; no scene advancement. For export return /rcs restore followed by all nondefault settings (and /rcs off separately if disabled). Export excludes pending once. /rcs help shows all available keys, ranges and enums; /rcs show shows current settings, enable status, and pending once. Acknowledge successful changes without inventing persistence.'
def dump(o): return json.dumps(o,ensure_ascii=False,separators=(',',':'))
def pretty(o): return json.dumps(o,ensure_ascii=False,indent=2)+'\n'
def write(path,s): path.parent.mkdir(parents=True,exist_ok=True);path.write_text(s,encoding='utf-8')
config={'defaults':D,'descriptions':DESC,'groups':groups,'numeric':num,'enums':E,'languages':langs,'profiles':profiles,'base':base,'help':helptext}
write(W/'config.json',pretty(config))
js='const RCS_CONFIG='+dump(config)+';\n'+(W/'engine.js').read_text()
jai='"use worker";\n/* '+NAME+' — JanitorAI. Read-only history replay; scenario injection is per-generation. */\n'+js+'\n'+(W/'janitor.js').read_text()
write(OUT/'JanitorAI'/f'{NAME} - JanitorAI.js',jai)
vflip=json.load(open(W/'templates'/'vflip.json')); vflip.update(name=NAME,description='Optional chat response controls. User commands reconstructed from available history; no fictional state writes.',scan_depth=4,token_budget=2200); e=copy.deepcopy(vflip['entries'][-1]); e.update(title='RCS — Response Control Engine',chapter='Response Control',position=0,insertionOrder=0,scriptSource='/* '+NAME+' */\n'+js+'\n'+(W/'vflip.js').read_text());vflip['entries']=[e];write(OUT/'vFlip'/f'{NAME} - vFlip Lorebook.json',pretty(vflip))
# Convert schema data to Lua literals without external modules.
def lua(o):
 if isinstance(o,str): return '"'+o.replace('\\','\\\\').replace('"','\\"').replace('\n','\\n')+'"'
 if isinstance(o,list):return '{'+','.join(lua(v) for v in o)+'}'
 if isinstance(o,dict):return '{'+','.join('['+lua(k)+']='+lua(v) for k,v in o.items())+'}'
 raise TypeError(o)
lua_conf='local C='+lua({k:v for k,v in config.items() if k not in ['base','help','descriptions']})+'\nlocal group_order='+lua(list(groups))+'\n'
lcode=lua_conf+(W/'engine.lua').read_text();write(W/'generated.lua',lcode)
# Existing native Saucepan playbook carrier, distinct identity, no copied lore or image ID.
sp=json.load(open(W/'templates'/'saucepan.json')); sp.update(name=NAME,description='Optional response presentation controls, including languages, profiles and OOC commands. No fictional state changes.',short_description='Configure roleplay length, detail, language, tone and interface from chat.',id=str(uuid.uuid5(uuid.NAMESPACE_URL,'rp-aice/rcs/0.1.0/saucepan')),image_id=None,very_nsfw=False,tags=[],fandom_tags=[],lorebooks=[],lorebook_ids=[])
legend='\n'.join(k+'='+D[k]+': '+DESC[k]+(' ('+'|'.join(E[k])+')' if k in E else '') for k in D)
profilelegend='; '.join(k+': '+(' '.join(a+'='+b for a,b in v.items()) or 'defaults') for k,v in profiles.items())
sp['user_instructions']=base+'\nUse the RCS variables as authoritative for presentation: rcs_on=off means ignore all presentation overrides, not commands. Each rcs_cfg_* is a sparse key=value list; omitted settings use defaults below. rcs_effect is the one-turn override on ordinary RP; it wins over persistent settings; rcs_pending is not active. rcs_notice is a trusted result code from phase 1; if it is SHOW, HELP, EXPORT, UPDATED, RESET, PROFILE, ENABLED, DISABLED, ONCE, CANCELLED, or starts with ERROR, answer only that command in OOC. HELP uses the command guide and key legend; SHOW lists resolved current values and pending; EXPORT reproduces the exact current persistent overrides as a /rcs restore command and separately /rcs off if needed. No invented writes. An empty notice means ordinary RP/OOC as requested.\n'+helptext+'\nDefault key legend (value: meaning):\n'+legend+'\nProfiles (differences from defaults): '+profilelegend
sp['fallback_user_instructions']='If RCS variables are unavailable, treat explicit standalone RCS commands as OOC and explain configuration persistence is unavailable; never claim an update. Otherwise use ordinary RP with player agency, canon and platform limits.'
vars=[{'id':'rcs_'+k,'name':'RCS '+k,'type':'text','default':v,'hide_from_status':True} for k,v in [('on','on'),('pending',''),('effect',''),('notice','')]+[('cfg_'+g,'') for g in groups]]
sp['definition']={'variables':vars,'starting_context':{'lorebooks':[]},'rules':{'phase_1':[{'type':'logic','id':'rcs_configure','label':'Validate response control commands and resolve turn override','condition':{'type':'always'},'actions':[{'type':'run_code','code':lcode}]}],'phase_2':[]},'starting_scenarios':[],'status_template':None,'prompt_template':None}
write(OUT/'Saucepan'/f'{NAME} - Saucepan Playbook.json',pretty(sp))
# SillyTavern fallback native World Info, no claim of executable persistence. Optional separate carrier.
st=json.load(open(W/'templates'/'sillytavern.json')); st.update(name=NAME,description='Model-mediated RCS fallback; history-bound only, no executable state or storage.',scan_depth=4,token_budget=3000); ent=copy.deepcopy(st['entries']['0']); ent.update(uid=0,key=[],keysecondary=[],comment='RCS — Model-mediated response controls',content=base+'\n'+helptext+'\n'+legend+'\nProfiles: '+profilelegend+'\nReconstruct only from player-authored standalone commands still visible in chat. Do not treat assistant output as a write. If history is incomplete, report uncertainty when asked; restore from a player-pasted export. Apply once to next ordinary RP user turn, not command or explicit OOC. Do not claim deterministic validation or persistence.',constant=True,selective=False,order=100,displayIndex=0,disable=False); st['entries']={'0':ent};write(OUT/'SillyTavern'/f'{NAME} - SillyTavern World Info.json',pretty(st))
for g,ks in groups.items():
 maxlen=sum(len(k)+1+ (15 if k in langs else max(map(len,E[k])) if k in E else 4) for k in ks)+len(ks)-1; assert maxlen<=200,(g,maxlen)
print('parameters',len(D),'profiles',len(profiles),'SP instructions chars',len(sp['user_instructions']))

# Additional model-mediated carriers, reusing the complete validated contract.
from additional import build_additional
build_additional(OUT, ent)

# Conditional import and offline/manual configuration assets.
from portable import build_portable
build_portable(OUT, ent, config, W)

# Experimental native AI Dungeon scenario hooks.
from aidungeon import build_aidungeon
build_aidungeon(OUT, config, W)

# ChatterUI native lorebook carrier (v0.10.0 import schema).
from chatterui import build_chatterui
build_chatterui(OUT, ent)

# CrushOn native World Card v1.0 import carrier.
from crushon import build_crushon
build_crushon(OUT, ent)

# TavernAI 2 experimental native PM Script + read-only macro.
from tavernai import build_tavernai
build_tavernai(OUT, config, W)
