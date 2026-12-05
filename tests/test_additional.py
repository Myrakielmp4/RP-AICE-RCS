"""Verify native carriers retain every byte of the shared semantic contract."""
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
NAME = 'Response Control System V0.2.0-alpha'

def read(path):
    return json.loads((ROOT / path).read_text(encoding='utf-8'))

source = read('exports/SillyTavern/Response Control System V0.1.0-alpha - SillyTavern World Info.json')['entries']['0']
risu = read(f'exports/RisuAI/{NAME} - RisuAI Lorebook.json')
assert set(risu) == {'type', 'ver', 'data'}
assert risu['type'] == 'risu' and risu['ver'] == 1 and len(risu['data']) == 1
r = risu['data'][0]
assert r['alwaysActive'] is True and r['mode'] == 'normal' and r['selective'] is False
assert r['key'] == r['secondkey'] == '' and r['insertorder'] == 100
assert r['content'] == source['content']
aicc = read(f'exports/AICharacterCards/{NAME} - AICharacterCards Lorebook.json')
assert set(aicc) == {'entries'} and list(aicc['entries']) == ['0']
a = aicc['entries']['0']
assert a['constant'] is True and a['disable'] is False and a['probability'] == 100
assert a['key'] == a['keysecondary'] == [] and a['content'] == source['content']
config = read('src/config.json')
assert len(config['defaults']) == 51 and len(config['profiles']) == 8
for key, value in config['defaults'].items():
    assert f'{key}={value}:' in r['content'], key
for profile in config['profiles']:
    assert f'{profile}: ' in r['content'], profile
assert 'never reads, changes or overrides hard LLM/provider parameters' in r['content']
assert 'Do not claim deterministic validation or persistence.' in r['content']
print('Additional native carriers: PASS (format and full semantic parity)')
