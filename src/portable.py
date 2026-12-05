"""Additional conditional import and reusable manual installation assets."""
import json
from pathlib import Path

NAME='Response Control System V0.3.0-alpha'


def build_portable(out, entry, config, src):
    out, src = Path(out), Path(src)
    contract = entry['content']
    conditional = ('Tipsy carrier: this rulebook is available only while its RCS keywords activate it; it is not an always-active instruction. '
                   'Reconstruct from visible player commands only. Do not promise that settings remain active after the entry or history leaves context. '
                   'If settings are missing, paste a saved /rcs restore command to reactivate the book; do not invent the prior settings.')
    book = {'entries': [{'keys': ['/rcs', '(OOC: RCS', '(ooc: rcs'], 'content': contract+'\n'+conditional, 'enabled': True}]}
    target = out/'Tipsy'/f'{NAME} - Tipsy World Book.json'
    target.parent.mkdir(parents=True, exist_ok=True)
    target.write_text(json.dumps(book, ensure_ascii=False, indent=2)+'\n', encoding='utf-8')
    manual = out.parent/'prompts'/f'{NAME} - Model-mediated instructions.txt'
    manual.parent.mkdir(parents=True, exist_ok=True)
    manual.write_text(contract+'\n', encoding='utf-8')
    template = (src/'templates'/'configurator.html').read_text(encoding='utf-8')
    config_literal = json.dumps(config, ensure_ascii=False, separators=(',', ':')).replace('<', '\\u003c')
    code = 'const RCS_CONFIG='+config_literal+';\n'+(src/'engine.js').read_text(encoding='utf-8')+'\n'+(src/'manual.js').read_text(encoding='utf-8')
    assert template.count('__RCS_CODE__') == 1 and '</script' not in code.lower()
    html = out.parent/'tools'/'rcs-configurator.html'
    html.parent.mkdir(parents=True, exist_ok=True)
    html.write_text(template.replace('__RCS_CODE__',code),encoding='utf-8')
