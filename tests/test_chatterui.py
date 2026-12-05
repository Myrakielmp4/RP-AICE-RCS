"""Check ChatterUI's native import shape and exact semantic parity."""
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
NAME = 'Response Control System V0.5.0-alpha'
book = json.loads((ROOT / 'exports' / 'ChatterUI' / f'{NAME} - ChatterUI Lorebook.json').read_text(encoding='utf-8'))
source = json.loads((ROOT / 'exports/SillyTavern/Response Control System V0.1.0-alpha - SillyTavern World Info.json').read_text(encoding='utf-8'))['entries']['0']
assert set(book) == {'name','description','scan_depth','token_budget','recursive_scanning','entries'}
assert book['name'] == NAME and book['scan_depth'] == 4 and book['token_budget'] == 3000
assert book['recursive_scanning'] is False
assert len(book['entries']) == 1
entry = book['entries'][0]
assert set(entry) == {'keys','content','enabled','insertion_order','case_sensitive','name','priority','selective','constant','comment','secondary_keys'}
assert entry['keys'] == entry['secondary_keys'] == []
assert entry['enabled'] is True and entry['constant'] is True and entry['selective'] is False
assert entry['content'] == source['content']
config = json.loads((ROOT / 'src/config.json').read_text(encoding='utf-8'))
assert len(config['defaults']) == 51 and len(config['profiles']) == 8
for key, value in config['defaults'].items():
    assert f'{key}={value}:' in entry['content'], key
for profile in config['profiles']:
    assert f'{profile}: ' in entry['content'], profile
print('ChatterUI native carrier: PASS (schema, activation, semantic parity)')
