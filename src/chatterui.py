"""ChatterUI v0.10.0 lorebook carrier (documented upstream import schema)."""
import json
from pathlib import Path

NAME = 'Response Control System V0.5.0-alpha'


def build_chatterui(out, entry):
    book = {
        'name': NAME,
        'description': 'Optional model-mediated RCS. Constant entry; host context and lorebook budget still apply.',
        'scan_depth': 4,
        'token_budget': 3000,
        'recursive_scanning': False,
        'entries': [{
            'keys': [],
            'content': entry['content'],
            'enabled': True,
            'insertion_order': 100,
            'case_sensitive': False,
            'name': entry['comment'],
            'priority': 100,
            'selective': False,
            'constant': True,
            'comment': entry['comment'],
            'secondary_keys': [],
        }],
    }
    target = Path(out) / 'ChatterUI' / f'{NAME} - ChatterUI Lorebook.json'
    target.parent.mkdir(parents=True, exist_ok=True)
    target.write_text(json.dumps(book, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
