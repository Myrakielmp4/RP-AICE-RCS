"""Check the CrushOn carrier and lossless, conflict-safe local merge."""
import copy
import importlib.util
import json
from pathlib import Path
import subprocess
import sys
import tempfile
import unittest

ROOT = Path(__file__).resolve().parents[1]
NAME = 'Response Control System V0.6.0-alpha'
RCS_PATH = ROOT / 'exports' / 'CrushOn' / f'{NAME} - CrushOn World Card.json'
RCS = json.loads(RCS_PATH.read_text(encoding='utf-8'))
SOURCE = json.loads((ROOT / 'exports/SillyTavern/Response Control System V0.1.0-alpha - SillyTavern World Info.json').read_text(encoding='utf-8'))['entries']['0']
CONFIG = json.loads((ROOT / 'src/config.json').read_text(encoding='utf-8'))
TOOL = ROOT / 'tools' / 'merge_crushon.py'
spec = importlib.util.spec_from_file_location('merge_crushon', TOOL)
merger = importlib.util.module_from_spec(spec)
spec.loader.exec_module(merger)


def fixture(with_rules=True):
    card = {
        'spec': 'crushon_world_card', 'spec_version': '1.0',
        'name': 'Fixture world', 'introduction': 'A test world.',
        'notes': [{'note_type': 'locations', 'items': [{
            'name': 'Library', 'description': 'A public archive.',
            'trigger_mode': 'keyword', 'key_words': ['library'], 'priority_level': 2,
        }]}],
        'custom_metadata': {'retain': ['exact', 1]},
    }
    if with_rules:
        card['notes'].append({'note_type': 'rules', 'items': [{
            'name': 'Existing rule', 'description': 'Maintain continuity.',
            'trigger_mode': 'always_on', 'key_words': [], 'priority_level': 5,
        }]})
    return card


class CrushOnTests(unittest.TestCase):
    def test_native_shape_and_complete_contract(self):
        self.assertEqual(set(RCS), {'spec', 'spec_version', 'name', 'introduction', 'notes'})
        self.assertEqual(RCS['spec'], 'crushon_world_card')
        self.assertEqual(RCS['spec_version'], '1.0')
        self.assertEqual(len(RCS['notes']), 1)
        self.assertEqual(RCS['notes'][0]['note_type'], 'rules')
        self.assertEqual(len(RCS['notes'][0]['items']), 1)
        note = RCS['notes'][0]['items'][0]
        self.assertEqual(set(note), {'name', 'description', 'trigger_mode', 'key_words', 'priority_level'})
        self.assertEqual(note['trigger_mode'], 'always_on')
        self.assertEqual(note['key_words'], [])
        self.assertEqual(note['priority_level'], 3)
        self.assertEqual(note['description'], SOURCE['content'])
        self.assertEqual(len(CONFIG['defaults']), 51)
        self.assertEqual(len(CONFIG['profiles']), 8)
        for key, value in CONFIG['defaults'].items():
            self.assertIn(f'{key}={value}:', note['description'])
        for profile in CONFIG['profiles']:
            self.assertIn(f'{profile}: ', note['description'])

    def test_existing_world_preserved_and_no_input_mutation(self):
        world = fixture()
        before = copy.deepcopy(world)
        rcs_before = copy.deepcopy(RCS)
        merged = merger.merge_card(world, RCS)
        self.assertEqual(world, before)
        self.assertEqual(RCS, rcs_before)
        restored = copy.deepcopy(merged)
        restored['notes'][1]['items'].pop()
        self.assertEqual(restored, before)
        self.assertEqual(merged['notes'][1]['items'][-1], RCS['notes'][0]['items'][0])
        self.assertEqual(merger.merge_card(merged, RCS), merged)

    def test_missing_rules_group(self):
        world = fixture(False)
        merged = merger.merge_card(world, RCS)
        self.assertEqual(merged['notes'][:-1], world['notes'])
        self.assertEqual(merged['notes'][-1], RCS['notes'][0])

    def test_refuses_conflicts_duplicates_and_wrong_format(self):
        world = merger.merge_card(fixture(), RCS)
        world['notes'][1]['items'][-1]['description'] = 'Conflicting version'
        with self.assertRaises(ValueError):
            merger.merge_card(world, RCS)
        world = merger.merge_card(fixture(), RCS)
        world['notes'][1]['items'].append(copy.deepcopy(RCS['notes'][0]['items'][0]))
        with self.assertRaises(ValueError):
            merger.merge_card(world, RCS)
        world = fixture()
        world['notes'].append({'note_type': 'rules', 'items': []})
        with self.assertRaises(ValueError):
            merger.merge_card(world, RCS)
        with self.assertRaises(ValueError):
            merger.merge_card({'entries': {}}, RCS)

    def test_cli_writes_new_file_only(self):
        with tempfile.TemporaryDirectory() as tmp:
            src = Path(tmp) / 'world.json'
            out = Path(tmp) / 'combined.json'
            original = json.dumps(fixture())
            src.write_text(original, encoding='utf-8')
            args = [sys.executable, str(TOOL), str(src), str(RCS_PATH), str(out)]
            first = subprocess.run(args, capture_output=True, text=True)
            self.assertEqual(first.returncode, 0, first.stderr)
            expected = merger.merge_card(fixture(), RCS)
            self.assertEqual(json.loads(out.read_text(encoding='utf-8')), expected)
            before = out.read_bytes()
            second = subprocess.run(args, capture_output=True, text=True)
            self.assertNotEqual(second.returncode, 0)
            self.assertEqual(out.read_bytes(), before)
            self.assertEqual(src.read_text(encoding='utf-8'), original)


if __name__ == '__main__':
    unittest.main(verbosity=2)
