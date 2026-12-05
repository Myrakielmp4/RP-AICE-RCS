# RP-AICE — Response Control System (RCS)

**v0.2.0-alpha · 51 settings · 8 profiles**

RCS is an optional cross-platform module for AI roleplay. Customize response length, descriptive precision, immersion, OOC (out-of-character communication), pacing, languages, writing styles, mature themes and the presentation of existing game mechanics directly from chat.

RCS is part of the RP-AICE Suite and is independent of characters, worlds and scenarios.

> **RCS is a soft instruction layer, not an inference controller.** It supplies model-facing preferences only. It never reads, changes or overrides temperature, top-p, top-k, min-p, repetition penalties, seed, stop sequences, context window, maximum output tokens, model selection or safety settings. Native generation limits and higher-priority instructions prevail; adherence is not guaranteed.

## Installation

Use only the native export intended for your platform.

| Platform | File type | Installation |
|---|---|---|
| JanitorAI | JavaScript script | Add the script using the character's script editor/import workflow. |
| Saucepan | Playbook JSON | Import the playbook and associate it with the companion/chat where supported. |
| vFlip | Lorebook JSON with embedded JavaScript | Import the lorebook, enable its script and attach it to the relevant character/world/chat as supported. |
| SillyTavern | World Info JSON | Import World Info and activate it for the intended chat or character. |

| RisuAI | Native v1 lorebook JSON | Import in the character or global lorebook editor; verify Always Active is enabled. |
| AICharacterCards | Numbered lorebook JSON | Candidate for the RP-AICE AICharacterCards import format; verify the constant entry is retained. |

The intended distribution location is `exports/<platform>/`. The current files are alpha candidates, pending real platform import and runtime tests. Each is standalone, with no external runtime dependencies. Do not combine RCS variants within one conversation. Verify coexistence with other scripts that modify the same context field.

### Shared World Info import routes

The existing SillyTavern export is also a candidate for platforms that document World Info import. Use that single file rather than installing duplicate adapters.

| Platform | Import route | Required check |
|---|---|---|
| Rin Chat | Library → Lorebooks → Import | Attach to the selected chat; verify the constant entry. |
| CharTale | My worlds → Import lorebook | Verify the imported entry is pinned. |
| Character Agent | Settings → Manage Lorebooks → Import File | Verify the book is attached and always active. |
| Chub AI | Lorebook import using compatible World Info JSON where available | Verify Constant and the full content are retained; otherwise create a constant entry from the existing content. |
| Mega Nova | Character Studio → Lorebook import | Verify constant activation and full content; the format is documented, but retention is not yet tested. |

These routes are compatibility candidates, not verified native runtime integrations. Documentation: [Rin Chat](https://rin.chat/guide/lorebooks/), [CharTale](https://chartale.app/import/lorebook), [Character Agent](https://characteragent.ai/guides/world-builder/), [Chub](https://docs.chub.ai/docs/advanced-setups/lorebooks), [Mega Nova](https://docs.meganova.ai/character-studio/character-features/lorebooks). RisuAI's native format is based on [its import/export implementation](https://github.com/kwaroran/Risuai/blob/main/src/ts/process/lorebook.svelte.ts).

For every model-mediated carrier, the single always-active entry must fit within the available lorebook budget (the original semantic export suggests 3000 tokens; actual tokenizer and host limits vary). If the platform strips always-active entries, truncates the text, or requires keywords on every turn, do not claim continuous RCS support. A model-mediated entry cannot enforce command parsing or store settings outside the visible history.

### Platforms without a verified reusable carrier

Agnai, Tipsy, SpicyChat and Character.AI require separate qualification of always-active instructions and available field lengths; keyword-only lorebooks are not a substitute. AI Dungeon has scripting hooks, but its command interception and no-story-advance behavior need a separate adapter and real testing. RedLine and the other RP-AICE platforms remain unqualified. Where a platform provides a persistent instruction field with enough capacity, a creator may manually copy the semantic contract from the SillyTavern entry's `content` value, **without replacing existing character instructions**. This is a manual fallback, not an importable book or verified integration. If the full contract does not fit, do not truncate it silently.

## Quick start

After installing RCS, send a standalone message:

```text
/rcs profile immersive
```

Continue roleplaying normally. No commands are required on ordinary turns.

For shorter but precise responses, without unsolicited OOC:

```text
/rcs set verbosity=2 detail=5 ooc=0
```

For French narration, English dialogue and translations in parentheses:

```text
/rcs set narration_language=fr dialogue_language=en translation=parentheses
```

For a single longer reply:

```text
/rcs once verbosity=5
```

The override applies to the next ordinary roleplay turn, not the command acknowledgment.

## Commands

Commands are standalone player-authored messages, case-insensitive. Do not embed them in quoted dialogue or mixed roleplay. Commands must not advance the story, fictional time or game state.

| Command | Effect |
|---|---|
| `/rcs` or `/rcs show` | Display persistent preferences, enabled status and pending override. |
| `/rcs help` | Show supported commands and settings. |
| `/rcs set key=value [key=value ...]` | Change persistent preferences. |
| `/rcs once key=value [key=value ...]` | Replace pending override for the next ordinary RP turn (max 8 fields/180 characters). |
| `/rcs once cancel` | Cancel pending override. |
| `/rcs profile NAME` | Load preset; replace settings, clear pending override, preserve enabled status. |
| `/rcs reset KEY` | Reset one setting to default. |
| `/rcs reset` | Restore all defaults, clear pending and enable RCS. |
| `/rcs export` | Return a portable restore command. |
| `/rcs restore [key=value ...]` | Replace preferences with defaults plus supplied overrides; enable RCS. |
| `/rcs off` | Suspend directives while retaining preferences and pending override. |
| `/rcs on` | Resume directives. |

If the platform intercepts slash commands, use the alternative OOC form:

```text
(OOC: RCS SET verbosity=4 detail=5)
(OOC: RCS PROFILE novel)
(OOC: RCS SHOW)
```

Invalid commands should leave preferences unchanged. Deterministic validation is available in executable variants; the SillyTavern fallback relies on model interpretation. Explicit command acknowledgments remain valid with `ooc=0`.

## Profiles

Presets modify presentation, not the fictional situation. A profile starts from defaults and applies its own overrides. Customize further with `/rcs set`.

| Profile | Value | Purpose |
|---|---|---|
| Balanced | balanced | General-purpose RP; default. |
| Immersive | immersive | Rich descriptions, slower progression, minimal OOC. |
| Fast RP | fast (alias fast-rp) | Short replies, dialogue and faster progression. |
| Novel | novel | Longer literary prose and deeper characterization. |
| Dialogue | dialogue | Conversation-focused writing. |
| Horror | horror | Atmosphere, tension and suspense when relevant. |
| RPG | rpg | NPC initiative and useful presentation of established mechanics. |
| Adult (+18) | adult (alias +18) | Mature adult relationship themes and emotional intimacy where appropriate and permitted. |

Profiles never force events or change canon, character preferences or consent. Violence and gore are independent of adult relationship preferences.

## Settings reference

Most settings use 0–5 or auto: 0 omit optional element; 1 minimal; 2 light; 3 balanced; 4 developed; 5 high; auto adapt to scene. Verbosity and pacing use 1–5 or auto. Levels are qualitative preferences, not model parameters or event probabilities. Low levels never erase essential facts or consequences.

### Narrative

| Key | Default | Meaning |
|---|---|---|
| verbosity | 3 | Preferred response length. |
| detail | 3 | Precision of relevant descriptions. |
| sensory | 3 | Non-graphic sensory details. |
| emotion | 3 | Emotional depth grounded in behavior. |
| introspection | 2 | Authorized NPC inner thoughts. |
| dialogue | 3 | Dialogue relative to narration. |
| pacing | 3 | Narrative progression speed. |
| initiative | 3 | NPC initiative within established motives. |

| Verbosity | Approximate word target |
|---|---:|
| 1 | 25–75 |
| 2 | 75–150 |
| 3 | 150–300 |
| 4 | 300–500 |
| 5 | 500–800 |
| auto | Scene-dependent |

Word ranges are soft targets, not native token limits. Finish a coherent beat within the available budget. Detail and verbosity are independent.

Pacing: 1 moment-by-moment; 2 action-by-action; 3 natural; 4 transitions; 5 faster with justified ellipses; auto scene-dependent. Never skip a meaningful player decision without delegation.

### Style

| Key | Default | Meaning |
|---|---|---|
| literary | 2 | Literary complexity. |
| immersion | 4 | In-world presentation. |
| ooc | 1 | Out-of-character communication. |
| humor | auto | Humor when appropriate. |
| realism | auto | Grounded versus stylized presentation, not fictional physics. |
| repetition | 1 | Tolerance of recurring motifs; avoid padding. |
| continuity | 3 | Relevant references to established events. |

OOC scale: 0 no unsolicited OOC; 1 on request; 2 necessary clarification; 3 occasional comments; 4 collaboration; 5 coauthor discussion. Explicit questions and RCS commands are always valid.

### Description

| Key | Default | Meaning |
|---|---|---|
| environment | 3 | Surroundings and atmosphere. |
| appearance | 3 | Relevant visible appearance. |
| body_language | 3 | Observable posture and gestures. |
| anatomy | 2 | Relevant non-graphic anatomical precision. |
| physiology | 2 | Relevant non-graphic physical reactions. |
| onomatopoeia | 1 | Written sound effects. |
| sound_effects | 2 | Auditory description. |

### Content and relationships

| Key | Default | Meaning |
|---|---|---|
| violence | 3 | Treatment of permitted violence. |
| gore | 1 | Injury detail within applicable limits. |
| horror | 3 | Horror atmosphere. |
| profanity | auto | Character-appropriate coarse language. |
| mature | auto | Mature themes when appropriate. |
| romance | auto | Established romantic development. |
| intimacy | 2 | Physical and emotional closeness. |
| sexuality | auto | Prominence of permitted adult relationship themes. |
| explicitness | 1 | 0 fade-to-black; 1 implied; 2 restrained; 3–5 direct non-graphic reference where appropriate. |
| sensuality | 2 | Romantic atmosphere and affectionate detail. |
| sexual_language | auto | Register: auto, clinical, literary, casual, euphemistic. |

These settings affect presentation only. They are not a content-unlocking mechanism and never force a scene to occur.

### Game and interface

| Key | Default | Meaning |
|---|---|---|
| npcs | 3 | Prominence of supporting characters. |
| choices | 0 | Optional player choices. |
| cliffhanger | 1 | Natural suspenseful endings. |
| hud | auto | Visibility of an existing HUD. |
| dice | auto | Visibility of actual dice results. |
| calculations | auto | Visibility of existing calculations. |
| notifications | auto | Visibility of actual game notifications. |

RCS does not create game mechanics, a HUD, dice, inventory, clock or game-state owner.

### Languages

| Key | Default | Meaning |
|---|---|---|
| language | auto | General language. |
| narration_language | inherit | Narration language. |
| dialogue_language | native | Dialogue language. |
| ooc_language | inherit | OOC language. |
| translation | none | none, inline, parentheses. |

Language tags: en, fr, ja, pt-br, zh-hant-tw (2–3 letters with optional script and region). Auto follows context; inherit uses the general language; native uses the known character language (otherwise narration). Presentation does not grant fictional characters new linguistic abilities.

### Format

| Key | Default | Allowed values |
|---|---|---|
| dialect | natural | neutral, natural, faithful |
| pov | auto | auto, first, second, third |
| tense | auto | auto, present, past |
| format | markdown | markdown, novel, script, plain, texting |
| thoughts | integrated | hidden, italic, integrated |
| units | world | metric, imperial, world |

Point of view and thought formatting never authorize writing the player's unchosen actions, thoughts, feelings or dialogue. Display units do not change canonical quantities.

## Saving and restoring preferences

Send `/rcs export` and save the returned command externally. Paste it into a new conversation with RCS installed, or into the same conversation if older commands have fallen out of context.

Example:

```text
/rcs restore verbosity=4 detail=5 narration_language=fr dialogue_language=en ooc=0
```

Restore starts from defaults, applies supplied overrides and enables RCS. To restore disabled status, send `/rcs off` separately. Pending one-turn overrides are not exported. A preference export is not a roleplay save file.

## Compatibility and limitations

| Platform | Implementation | Retention |
|---|---|---|
| JanitorAI | JavaScript, per-generation scenario injection | Replays accessible player-authored history. |
| Saucepan | Lua playbook with declared variables | Playbook variables, subject to native storage/runtime behavior. |
| vFlip | JavaScript embedded in lorebook | Replays accessible player-authored history. |
| SillyTavern and compatible importers | Constant World Info entry | Model-mediated history only; no executable STscript. |
| RisuAI | Native always-active lorebook | Model-mediated history only. |
| AICharacterCards | Numbered constant entry | Model-mediated history only; native import pending. |

Local JS and Lua simulations, JSON and archive integrity checks passed for the initial exports. Additional carriers preserve the exact semantic contract, all 51 settings and all eight profiles; the original four exports remain unchanged at v0.1.0-alpha. Native imports, actual platform runtime behavior, coexistence with other modules and model adherence remain unverified.

When history is truncated or author metadata is unavailable, preference reconstruction may be incomplete. Restore from a known export rather than assuming permanent memory. The model may misunderstand a setting or deviate from requested length and formatting.

Normal roleplay is always free-form. Canon, player agency, creator constraints and platform limits take precedence over presentation preferences.

## Development and reporting issues

RCS is maintained as part of the RP-AICE Suite. Report problems through GitHub Issues with the platform, RCS version, model if relevant, exact command, expected result and observed result. Remove personal data and private chat content.

Native import files belong in exports; development sources, generators, tests and documentation remain separate. Versioning uses semantic versioning with alpha/beta suffixes. No license has been selected; no additional redistribution or relicensing rights are implied.
