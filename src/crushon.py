"""CrushOn native World Card import format v1.0 (official World Card Guides)."""
import json
from pathlib import Path

NAME = 'Response Control System V0.6.0-alpha'
NOTE_NAME = 'RP-AICE RCS — Response Control System'


def build_crushon(out, entry):
    card = {
        'spec': 'crushon_world_card',
        'spec_version': '1.0',
        'name': NAME,
        'introduction': 'Optional model-mediated roleplay response preferences; no change to native inference settings or existing world canon.',
        'notes': [{
            'note_type': 'rules',
            'items': [{
                'name': NOTE_NAME,
                'description': entry['content'],
                'trigger_mode': 'always_on',
                'key_words': [],
                'priority_level': 3,
            }],
        }],
    }
    target = Path(out) / 'CrushOn' / f'{NAME} - CrushOn World Card.json'
    target.parent.mkdir(parents=True, exist_ok=True)
    target.write_text(json.dumps(card, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
