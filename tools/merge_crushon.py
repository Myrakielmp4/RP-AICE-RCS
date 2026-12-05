#!/usr/bin/env python3
"""Merge the native RCS rule into an existing CrushOn v1.0 import file.

No network, no account access, no changes to input files. Refuses conflicts
and existing output paths. Does not convert backend or third-party formats.
"""
import argparse
import copy
import json
from pathlib import Path

NOTE_NAME = 'RP-AICE RCS — Response Control System'
TYPES = {'characters', 'locations', 'organizations', 'events', 'rules', 'items'}


def validate_card(card):
    if not isinstance(card, dict) or card.get('spec') != 'crushon_world_card' or card.get('spec_version') != '1.0':
        raise ValueError('Expected the documented CrushOn native import format v1.0.')
    if not all(isinstance(card.get(k), str) and card[k].strip() for k in ('name', 'introduction')):
        raise ValueError('World Card name and introduction must be nonempty strings.')
    if not isinstance(card.get('notes'), list):
        raise ValueError('World Card notes must be an array.')
    for group in card['notes']:
        if not isinstance(group, dict) or group.get('note_type') not in TYPES or not isinstance(group.get('items'), list):
            raise ValueError('Unsupported note group or item list.')
        for item in group['items']:
            if not isinstance(item, dict) or not isinstance(item.get('name'), str) or not isinstance(item.get('description'), str):
                raise ValueError('Each note must have a name and description.')
    return card


def is_rcs(item):
    return item['name'].strip().casefold() == NOTE_NAME.casefold()


def merge_card(world, rcs):
    validate_card(world)
    validate_card(rcs)
    groups = rcs['notes']
    if len(groups) != 1 or groups[0]['note_type'] != 'rules' or len(groups[0]['items']) != 1:
        raise ValueError('Expected a standalone RCS World Card with exactly one Rules note.')
    note = groups[0]['items'][0]
    if not is_rcs(note) or note.get('trigger_mode') != 'always_on' or note.get('key_words') != [] or not note['description'].strip():
        raise ValueError('Expected the complete always-on RCS rule.')
    if type(note.get('priority_level')) is not int or not 1 <= note['priority_level'] <= 5:
        raise ValueError('RCS priority must be an integer from 1 to 5.')
    result = copy.deepcopy(world)
    matches = [(group['note_type'], item) for group in result['notes'] for item in group['items'] if is_rcs(item)]
    if matches:
        if len(matches) == 1 and matches[0] == ('rules', note):
            return result
        raise ValueError('Conflicting or duplicate RCS note; review and remove it manually before merging.')
    rules = [group for group in result['notes'] if group['note_type'] == 'rules']
    if len(rules) > 1:
        raise ValueError('Multiple Rules groups; resolve the ambiguity before merging.')
    if rules:
        rules[0]['items'].append(copy.deepcopy(note))
    else:
        result['notes'].append({'note_type': 'rules', 'items': [copy.deepcopy(note)]})
    return result


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('world', type=Path, help='Existing native CrushOn v1.0 import JSON')
    parser.add_argument('rcs', type=Path, help='Standalone RCS CrushOn World Card JSON')
    parser.add_argument('output', type=Path, help='New output JSON; must not exist')
    args = parser.parse_args()
    try:
        world = json.loads(args.world.read_text(encoding='utf-8-sig'))
        rcs = json.loads(args.rcs.read_text(encoding='utf-8-sig'))
        merged = merge_card(world, rcs)
        payload = json.dumps(merged, ensure_ascii=False, indent=2) + '\n'
        with args.output.open('x', encoding='utf-8', newline='\n') as stream:
            stream.write(payload)
    except (OSError, ValueError) as error:
        parser.exit(1, f'Merge refused: {error}\n')
    print(f'Created {args.output}. Check the imported notes and runtime budget before attaching.')


if __name__ == '__main__':
    main()
