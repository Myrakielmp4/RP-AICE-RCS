"""TavernAI 2 native editor assets: PM Script and read-only pre-gen macro."""
import json
from pathlib import Path

NAME = 'Response Control System V0.7.0-alpha'


def build_tavernai(out, config, src):
    src = Path(src)
    target = Path(out) / 'TavernAI 2'
    target.mkdir(parents=True, exist_ok=True)
    literal = json.dumps(config, ensure_ascii=False, separators=(',', ':'))
    prefix = 'const RCS_CONFIG=' + literal + ';\n' + (src / 'engine.js').read_text(encoding='utf-8') + '\n'
    shared = (src / 'tavernai.js').read_text(encoding='utf-8')
    panel = (src / 'tavernai_panel.js').read_text(encoding='utf-8')
    macro = (src / 'tavernai_macro.js').read_text(encoding='utf-8')
    assert '%>' not in prefix + shared + macro, 'Macro closing delimiter inside payload'
    (target / f'{NAME} - PM Script.js').write_text(prefix + shared + '\n' + panel, encoding='utf-8')
    (target / f'{NAME} - Prompt Macro.txt').write_text('<%\n' + prefix + shared + '\n' + macro + '%>\n', encoding='utf-8')
