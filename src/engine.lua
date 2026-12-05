-- RCS: sparse persistent overrides, pending once, ephemeral notice/effect. No fictional state writes.
local D=C.defaults
local function trim(s) return (s:gsub('^[ \t]+',''):gsub('[ \t]+$','')) end
local function has(a,v) for _,x in ipairs(a) do if x==v then return true end end return false end
local function copy(t) local o={} for k,v in pairs(t) do o[k]=v end return o end
local function valid(k,v)
 if not D[k] or type(v)~='string' then return false end
 if C.enums[k] then return has(C.enums[k],v) end
 if has(C.languages,k) then
  if v=='auto' or (k~='language' and v=='inherit') or (k=='dialogue_language' and v=='native') then return true end
  local a,b,c=v:match('^([a-z][a-z][a-z]?)%-([a-z]+)%-([a-z0-9]+)$')
  if a then return #b==4 and (c:match('^[a-z][a-z]$')~=nil or c:match('^%d%d%d$')~=nil) end
  a,b=v:match('^([a-z][a-z][a-z]?)%-([a-z0-9]+)$')
  if a then return b:match('^[a-z][a-z]$')~=nil or b:match('^[a-z][a-z][a-z][a-z]$')~=nil or b:match('^%d%d%d$')~=nil end
  return v:match('^[a-z][a-z][a-z]?$')~=nil
 end
 return v=='auto' or (v:match('^[0-5]$')~=nil and not ((k=='verbosity' or k=='pacing') and v=='0'))
end
local function parse(s,once)
 if type(s)~='string' or #s==0 or #s>2000 or (once and #s>180) or s:find('[\r\n%z]') then return nil end
 local p,n={},0
 for w in s:gmatch('[^ \t]+') do
  local k,v=w:match('^([a-z_]+)=([a-z0-9%-]+)$')
  if not k or p[k] or not valid(k,v) then return nil end
  p[k]=v;n=n+1
 end
 if n==0 or (once and n>8) then return nil end
 return p
end
local function serial(t,ks,sparse)
 local a={};for _,k in ipairs(ks) do if t[k] and (not sparse or t[k]~=D[k]) then a[#a+1]=k..'='..t[k] end end
 return table.concat(a,' ')
end
local keys={}; for _,g in ipairs(group_order) do for _,k in ipairs(C.groups[g]) do keys[#keys+1]=k end end
local function command(m)
 if type(m)~='string' then return 'other' end
 local s=trim(m);local l=s:lower();local body
 if l=='/rcs' then body='' elseif l:match('^/rcs[ \t]') then body=trim(l:sub(5))
 elseif l:match('^%(ooc:[ \t]*rcs[ \t%) ]') and l:sub(-1)==')' then body=trim((l:gsub('^%(ooc:[ \t]*rcs','',1)):sub(1,-2)) end
 if body==nil then
  if s=='' or l:match('^%s*/') or l:match('^%s*%(ooc:') or l:match('^%s*%[ooc:') or l:match('^%s*ooc:') then return 'other' end
  return 'rp'
 end
 if #s>2200 or s:find('[\r\n%z\1-\8\11\12\14-\31\127]') then return 'error' end
 if body=='' or body=='show' then return 'show' end
 local op,arg=body:match('^([a-z]+)[ \t]+(.+)$');if not op then op=body;arg='' end
 if has({'help','export','on','off'},op) then if arg=='' then return op else return 'error' end end
 if op=='reset' then if arg=='' or D[arg] then return op,arg else return 'error' end end
 if op=='profile' then arg=({['fast-rp']='fast',['+18']='adult',['18+']='adult'})[arg] or arg;if C.profiles[arg] then return op,arg else return 'error' end end
 if op=='once' and arg=='cancel' then return 'cancel' end
 if has({'set','once','restore'},op) then local p;if op=='restore' and arg=='' then p={} else p=parse(arg,op=='once') end;if p then return op,p end end
 return 'error'
end
local S=type(state)=='table' and state or {}
local cfg=copy(D);local pending={};local on=S.rcs_on~='off'
-- Recover only known, valid values; never pass arbitrary stored data to the model.
for _,g in ipairs(group_order) do
 local raw=S['rcs_cfg_'..g];if type(raw)=='string' and raw~='' then
  local p=parse(raw,false);if p then for _,k in ipairs(C.groups[g]) do if p[k] then cfg[k]=p[k] end end end
 end
end
if type(S.rcs_pending)=='string' and S.rcs_pending~='' then pending=parse(S.rcs_pending,true) or {} end
local op,arg=command(user_message);local effect={};local notice=''
if op=='rp' then if on then effect=pending;pending={} end
elseif op~='other' then
 notice=({set='UPDATED',restore='UPDATED',once='ONCE',cancel='CANCELLED',profile='PROFILE',reset='RESET',on='ENABLED',off='DISABLED',show='SHOW',help='HELP',export='EXPORT',error='ERROR_INVALID_COMMAND'})[op] or 'ERROR_INVALID_COMMAND'
 if op=='set' then for k,v in pairs(arg) do cfg[k]=v end
 elseif op=='restore' then cfg=copy(D);for k,v in pairs(arg) do cfg[k]=v end;pending={};on=true
 elseif op=='once' then pending=arg
 elseif op=='cancel' then pending={}
 elseif op=='profile' then cfg=copy(D);for k,v in pairs(C.profiles[arg]) do cfg[k]=v end;pending={}
 elseif op=='reset' then if arg=='' then cfg=copy(D);pending={};on=true else cfg[arg]=D[arg] end
 elseif op=='on' then on=true elseif op=='off' then on=false end
end
local out={rcs_on=on and 'on' or 'off',rcs_pending=serial(pending,keys,false),rcs_effect=serial(effect,keys,false),rcs_notice=notice}
for _,g in ipairs(group_order) do out['rcs_cfg_'..g]=serial(cfg,C.groups[g],true) end
-- All fields are bounded, atomic. No partial writes on an unexpected transport overflow.
for _,v in pairs(out) do if #v>200 then return {rcs_notice='ERROR_TRANSPORT_LIMIT',rcs_effect=''} end end
return out
