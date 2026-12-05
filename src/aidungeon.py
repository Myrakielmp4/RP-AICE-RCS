"""Generate the four AI Dungeon scenario scripting tab contents (no external dependencies)."""
import json
from pathlib import Path


def build_aidungeon(out, config, src):
    out, src = Path(out), Path(src)
    target = out / 'AI Dungeon'
    target.mkdir(parents=True, exist_ok=True)
    header = '/* Response Control System V0.4.0-alpha — AI Dungeon. Experimental native hook adapter. */\n'
    library = (header + 'const RCS_CONFIG=' + json.dumps(config, ensure_ascii=False, separators=(',', ':')) + ';\n'
               + (src / 'engine.js').read_text(encoding='utf-8') + '\n'
               + (src / 'aidungeon.js').read_text(encoding='utf-8'))
    scripts = {
        'Library': library,
        'Input': header + 'const modifier = (text) => RP_AICE_RCS_AID.input(text, state);\nmodifier(text)\n',
        'Context': header + 'const modifier = (text) => RP_AICE_RCS_AID.context(text, state, info);\nmodifier(text)\n',
        'Output': header + 'const modifier = (text) => RP_AICE_RCS_AID.output(text, state);\nmodifier(text)\n',
    }
    for name, script in scripts.items():
        (target / (name + '.js')).write_text(script, encoding='utf-8')
