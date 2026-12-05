"""Additional import carriers, generated from the existing semantic RCS contract.
RisuAI: native v1 lorebook (upstream lorebook.svelte.ts import/export).
AICharacterCards: numbered World Info map (existing RP-AICE export format).
No executable state or native model setting overrides are added.
"""
import json
from pathlib import Path

NAME = 'Response Control System V0.2.0-alpha'


def build_additional(out, entry):
    content = entry['content']
    comment = entry['comment']
    risu = {'type': 'risu', 'ver': 1, 'data': [{
        'key': '', 'secondkey': '', 'comment': comment, 'content': content,
        'mode': 'normal', 'insertorder': 100, 'alwaysActive': True, 'selective': False,
    }]}
    aicc = {'entries': {'0': {
        'uid': 0, 'key': [], 'keysecondary': [], 'comment': comment, 'content': content,
        'constant': True, 'selective': False, 'selectiveLogic': 0, 'addMemo': True,
        'order': 100, 'position': 1, 'disable': False, 'excludeRecursion': True,
        'preventRecursion': True, 'probability': 100, 'useProbability': True,
        'displayIndex': 0, 'ignoreBudget': False,
    }}}
    for platform, book in [('RisuAI', risu), ('AICharacterCards', aicc)]:
        path = Path(out) / platform / f'{NAME} - {platform} Lorebook.json'
        path.parent.mkdir(parents=True, exist_ok=True)
        path.write_text(json.dumps(book, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
