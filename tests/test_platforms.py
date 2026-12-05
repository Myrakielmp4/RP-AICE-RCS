import json
from pathlib import Path
ROOT=Path(__file__).resolve().parents[1]
NAME='Response Control System V0.3.0-alpha'
source=json.loads((ROOT/'exports/SillyTavern/Response Control System V0.1.0-alpha - SillyTavern World Info.json').read_text(encoding='utf-8'))['entries']['0']['content']
book=json.loads((ROOT/'exports/Tipsy'/f'{NAME} - Tipsy World Book.json').read_text(encoding='utf-8'))
assert set(book)=={'entries'} and len(book['entries'])==1
entry=book['entries'][0]
assert set(entry)=={'keys','content','enabled'} and entry['enabled'] is True
assert '/rcs' in entry['keys'] and '(OOC: RCS' in entry['keys']
assert entry['content'].startswith(source+'\n')
assert 'only while' in entry['content'] and 'not an always-active' in entry['content']
prompt=(ROOT/'prompts'/f'{NAME} - Model-mediated instructions.txt').read_text(encoding='utf-8')
assert prompt==source+'\n'
assert 'no executable' not in prompt or 'Do not claim deterministic validation or persistence.' in prompt
print('Tipsy and reusable instructions: PASS (format and full semantic parity)')
