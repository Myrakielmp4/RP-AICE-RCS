# RP-AICE — Response Control System (RCS)

**v0.7.0-alpha · 51 settings · 8 profiles**

RCS is an optional cross-platform module for AI roleplay. Customize response length, descriptive precision, immersion, OOC (out-of-character communication), pacing, languages, writing styles, mature themes and the presentation of existing game mechanics directly from chat.

RCS is part of the RP-AICE Suite and is independent of characters, worlds and scenarios.

> **RCS is a soft instruction layer, not an inference controller.** It supplies model-facing preferences only. It never reads, changes or overrides temperature, top-p, top-k, min-p, repetition penalties, seed, stop sequences, context window, maximum output tokens, model selection or safety settings. Native generation limits and higher-priority instructions prevail; adherence is not guaranteed.

## Installation

Use only the native export intended for your platform, or the documented manual instruction route if native imports are not supported.

| Platform | File type | Installation |
|---|---|---|
| JanitorAI | JavaScript script | Add the script using the character's script editor/import workflow. |
| Saucepan | Playbook JSON | Import the playbook and associate it with the companion/chat where supported. |
| vFlip | Lorebook JSON with embedded JavaScript | Import the lorebook, enable its script and attach it to the relevant character/world/chat as supported. |
| SillyTavern | World Info JSON | Import World Info and activate it for the intended chat or character. |
| RisuAI | Native v1 lorebook JSON | Import in the character or global lorebook editor; verify Always Active is enabled. |
| AICharacterCards | Numbered lorebook JSON | Candidate for the RP-AICE AICharacterCards import format; verify the constant entry is retained. |
| Tipsy | World Book JSON (conditional) | Import into World Book; activate with an RCS command. Not always active. |
| AI Dungeon | Four scenario scripting tabs (experimental) | Paste the matching Library, Input, Context and Output scripts; see the native integration below. |
| ChatterUI 0.10.0+ | Native lorebook JSON | Import the ChatterUI book from Data Sources → Lorebooks; activate it for the intended chat. |
| CrushOn | Native World Card v1.0 JSON | Import a standalone Rules card, or merge its rule into an existing world before importing. See the dedicated instructions below. |
| TavernAI 2 | PM Script and pre-generation Macro (experimental) | Paste the matching two native editor assets into the active Prompt Manager; commands use a separate panel. |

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
| Character Tavern | Studio → Lorebook → Import lorebook | The documented importer preserves Constant; verify the full entry and enable it for the chat. |
| CharacterVault | Lorebook Vault → Import JSON | Import SillyTavern World Info; verify the constant entry and link to a character/chat. |
| WyvernChat | Lorebooks → Import Lorebook | Check import compatibility, constant activation and available context. |

These routes are compatibility candidates, not verified native runtime integrations. Documentation: [Rin Chat](https://rin.chat/guide/lorebooks/), [CharTale](https://chartale.app/import/lorebook), [Character Agent](https://characteragent.ai/guides/world-builder/), [Chub](https://docs.chub.ai/docs/advanced-setups/lorebooks), [Mega Nova](https://docs.meganova.ai/character-studio/character-features/lorebooks). Additional documentation: [Character Tavern imports](https://character-tavern.com/changelog?page=3), [CharacterVault editor](https://vault.charactervault.app/docs/features/lorebook-editor), [CharacterVault import](https://vault.charactervault.app/docs/features/lorebook-vault), [WyvernChat lorebooks](https://wiki.wyvern.chat/Features/Lorebooks). RisuAI's native format is based on [its import/export implementation](https://github.com/kwaroran/Risuai/blob/main/src/ts/process/lorebook.svelte.ts).

For every model-mediated carrier, the single always-active entry must fit within the available lorebook budget (the original semantic export suggests 3000 tokens; actual tokenizer and host limits vary). If the platform strips always-active entries, truncates the text, or requires keywords on every turn, do not claim continuous RCS support. A model-mediated entry cannot enforce command parsing or store settings outside the visible history.

### Platform-specific installation

The full [model-mediated instruction block](prompts/Response%20Control%20System%20V0.3.0-alpha%20-%20Model-mediated%20instructions.txt) retains all 51 settings, eight profiles and chat commands. It is a copy/paste asset, not a native import file. Add it to the relevant instruction field without replacing the existing character or scenario instructions. Check the actual remaining capacity and the model's active context.

For smaller fields or platforms that accept only per-reply instructions, use the [offline configurator](tools/rcs-configurator.html). Download the HTML file and open it locally in a browser; no server, network access, account credentials or dependencies are required. The file is not a bot platform import.

1. Choose one of the eight profiles.
2. Enter optional overrides such as `verbosity=2 narration_language=fr ooc=0`.
3. Choose full direct instructions, compact direct instructions for small fields, SpicyChat Director Mode, or a full RCS restore command.
4. Choose all 51 settings or only the selected preset and explicitly overridden keys. In selected mode, unlisted preferences remain governed by existing instructions and model defaults.
5. Set the actual remaining character budget, or use 0 if no limit is imposed. The composer refuses oversized output rather than silently truncating it.
6. Copy the result into the corresponding platform field or chat control.

Compact mode is a separate, deliberately abbreviated presentation snapshot, not an installed command parser or a replacement for the complete semantic contract. It includes every selected key, translates numeric levels into plain-language guidance and retains the native-settings, canon and player-agency boundaries. For example, choose Balanced, selected scope, compact, and `verbosity=2 ooc=0 narration_language=fr` with a 300-character budget. If a selected profile does not fit, choose Balanced and explicitly select fewer overrides; nothing is silently removed.

The restore command is for an installed RCS module. The other modes generate direct model-facing preferences; they do not install command parsing, persist settings independently or automatically implement `/rcs once`. Replace the previous manual RCS block rather than stacking conflicting configurations.

| Platform | Installation and limitations |
|---|---|
| Tipsy | Import the [Tipsy World Book](exports/Tipsy/Response%20Control%20System%20V0.3.0-alpha%20-%20Tipsy%20World%20Book.json) using World Book → Upload JSON. This is a **conditional** keyword-triggered carrier, not an always-active book. Use a standalone RCS command to activate it; restore from a saved command if the book/history is no longer visible. For a persistent model-mediated installation, append the complete instruction block to the character's Instructions/Personality or story Background, where capacity permits. Use one method, not both. |
| Agnaistic (Agnai) | Append the full block to the Insert/Depth Prompt or suitable existing character post-history instruction. Verify the prompt template actually includes it and that it does not replace other instructions. Memory books are keyword-triggered; do not treat them as always active. |
| AI Dungeon | In the Adventure or Scenario Plot settings, append the full block to AI Instructions. Use Story mode for a standalone OOC command if testing model-mediated commands; the host may still store an action or generate text. Prefer updating a direct configuration snapshot in AI Instructions when no story advancement is required. An experimental native scenario adapter is now available as an alternative to this manual route; see the native integration below. |
| SpicyChat | Choose Director Mode in the configurator, preferably a selected scope with a small number of important preferences. Append the resulting `/cmd` line to a normal RP message on a separate line. It is a direct instruction for generation, not a persistent RCS command or hard token setting. Repeat when needed; do not assume future replies retain it. Keyword lorebooks are not a permanent replacement. |
| Caveduck | Choose a direct instruction and selected scope, then paste it into + → Player → User Note, preserving existing notes. The standard shared limit for Persona, User Note and active Widget is 2,500 characters (expandable to 4,000); enter the actual remaining budget. Do not copy all settings if they do not fit. |
| Character.AI | For your own character, append the full block or a direct instruction to Definition (documented field maximum 32,000 characters, not a guarantee of effective context). Character.AI lorebooks use keywords only, even when the imported book was constant, so the shared World Info is not an always-active alternative. Platform rules and filtering remain in force. |
| RedLine | In a story, append the full model-mediated block to Prompt Guideline (Pro) or the Guidelines section of the Basic Story prompt. Alternatively, create a reusable System Forge custom module targeting Guidelines and paste the block as its template. No JSON import schema has been qualified; see below. |
| FictionLab | For a creator-owned scenario, add the complete instruction block to Custom Scenario Instructions if it fits. For an existing chat, use compact selected instructions in Custom LLM Instructions: the documented limits are 300 characters on Free and 1,000 on FictionLab+. The documentation recommends removing temporary instructions when their desired effect is reached. The chat field is a direct snapshot, not a command interpreter. |
| DreamGen | Add the full block or direct snapshot to the scenario Style field, preserving the existing writing style. In the native editor, use Instruction for a temporary preference instead. DreamGen's `/sys` syntax is documented for SillyTavern presets, not a universal native website command. |
| HammerAI | For a character you own, append the full block or a direct snapshot to System Prompt, retaining the existing base prompt. The documented lorebook import is keyword-based; constant activation has not been verified, so prefer the explicit instruction field. |
| Talemate | Create or edit a scene-specific Writing Style template and choose it in World Editor → Scene → Settings (or the scene header). Use direct presentation preferences, not RCS command parsing. Director Instructions may guide the director separately if needed; they are not a guarantee of application to each actor or narrator. Do not edit sampler settings or replace task-specific system prompts. |
| TavernAI 2 | Prefer the experimental executable adapter below. Alternatively, create an unconditional System prompt item with the full instruction block. Preserve CHAT and CARD PROMPTS nodes and preview the result. Use only one RCS installation. |
| CharSnap | Append the full block (or a compact direct snapshot when space is limited) to the Always Active System Prompt. Use one RCS installation, preserve character instructions and verify activation in chat. Attachments/lorebooks require triggers; they are not a permanent replacement. |
| AI Revival | Add a direct snapshot to the appropriate custom or project instructions, preserving other instructions. For an owned roleplay persona, its post-history/additional instructions are an alternative. Do not use global custom instructions unless RCS is intended for all chats. Changing instructions can invalidate part of the chat cache; no lorebook import or executable command handling is assumed. |
| anime.gf | Use Custom Instructions in the chat settings where available. Paste a direct snapshot with the offline composer and preserve other instructions. Confirm field capacity and scope in the actual editor. No independent native script or constant lorebook importer is claimed. |

Tipsy's JSON upload control is documented in its [creator editor](https://tipsychat.ai/create); its three-field entry layout is based on the [community format reference](https://spicychatrae.github.io/tipsy/beginners-guide/tipsy-json-guide.html), not an independently tested native import. Other source references: [Agnai vocabulary](https://agnai.guide/docs/vocabulary/), [AI Dungeon Plot settings](https://help.voyage.io/understanding-settings), [AI Dungeon scripting](https://help.voyage.io/scripting), [SpicyChat Director Mode](https://docs.spicychat.ai/product-guides/director-mode), [SpicyChat lorebooks](https://support.spicychat.ai/support/solutions/articles/153000260673-lorebooks), [Caveduck chat settings](https://docs.caveduck.io/en/articles/-Chat-Room-Settings-69acecf4), [Character.AI definition](https://support.character.ai/hc/en-us/articles/50609183646875-5-Character-Definition), [Character.AI lorebook import](https://support.character.ai/hc/en-us/articles/54347105439515-Importing-Lorebooks). Field limits and behavior can change; native testing remains required.

Additional platform references: [FictionLab chat instructions](https://fictionlab.gitbook.io/fictionlab/getting-started/chatting-page), [scenario instructions](https://fictionlab.gitbook.io/fictionlab/detailed-guides/custom-scenario-instructions), [DreamGen scenario style](https://dreamgen.com/blog/articles/standout-dreamgen-scenarios-may-2026), [DreamGen native Instruction](https://dreamgen.com/tools/ai-story-generator), [HammerAI creator editor](https://www.hammerai.com/create), [Talemate scene writing style](https://vegu-ai.github.io/talemate/user-guide/scene-header/), [Talemate director instructions](https://vegu-ai.github.io/talemate/user-guide/world-editor/scene/direction/). These are documented instruction surfaces, not native runtime tests. Harpy's official model-control guide was not accessible for full verification; its custom-prompt route remains a candidate rather than a qualified installation.

Further sources: [TavernAI 2 Prompt Manager](https://github.com/TavernAI/TavernAI/blob/main/docs-site/docs/docs/prompt-manager.md), [PM Scripts](https://github.com/TavernAI/TavernAI/blob/main/docs-site/docs/docs/pm-scripts.md), [Macros](https://github.com/TavernAI/TavernAI/blob/main/docs-site/docs/docs/macros.md), [CharSnap chat](https://charsnap.gitbook.io/charsnap/basics-for-everyone/chatting), [AI Revival custom instructions and cache](https://ai-revival.com/guides/plans-limits-and-credits), [AI Revival card import](https://ai-revival.com/guides/import-character-cards), [anime.gf chat settings](https://docs.anime.gf/chat-settings). These document instruction surfaces rather than tested RCS runtime integrations. TavernAI 2 supports browser PM Scripts and server-side Macros. The experimental RCS adapter uses an explicit configuration panel rather than interpreting chat messages or attempting unsupported generation interception. The indexed CharSnap and anime.gf docs identify the named fields; their full pages were not accessible during qualification, so the exact limits and configuration scopes remain unverified.

Moescape is a candidate for direct instructions only if the active System Prompt can accept appended custom text without replacing the existing prompt; its [System Prompt guide](https://docs.moescape.ai/tavern-chatbot-guide/system-prompt) confirms prompt presets and its [Lorebook guide](https://docs.moescape.ai/tavern-chatbot-guide/lorebook) confirms keyword activation. Neither is sufficient evidence of a reusable constant RCS book, and no new native export is claimed for Moescape.

Other RP-AICE platforms without a qualified instruction surface or import/runtime contract remain unverified. Backyard AI's [official site](https://backyard.ai/docs/creating-characters/lorebooks) reports that it has shut down; no active service adapter is claimed.

### TavernAI 2 — experimental executable integration

The two files in [exports/TavernAI 2](exports/TavernAI%202) are complete native editor-tab assets, not an importable Prompt Manager pack. They use the documented [PM Scripts](https://github.com/TavernAI/TavernAI/blob/main/docs-site/docs/docs/pm-scripts.md) and [Macros](https://github.com/TavernAI/TavernAI/blob/main/docs-site/docs/docs/macros.md) APIs. Both are required.

1. Open the Prompt Manager active for the desired chat. Preserve the existing tree, including CHAT and CARD PROMPTS. Add a Script item, paste `Response Control System V0.7.0-alpha - PM Script.js`, review and enable it.
2. Add an ordinary unconditional System prompt item named RCS. Paste the **entire** `Response Control System V0.7.0-alpha - Prompt Macro.txt`, including its macro delimiters. Keep the item enabled and use the existing role preset. Remove any older RCS manual block.
3. Reopen the chat if necessary so the Script receives chat.load. Enter `/rcs profile immersive` or `/rcs set verbosity=2 narration_language=fr` **in the RCS panel, not in the roleplay input**. The panel validates commands locally and verifies writes by reading back the stored record. No generation or fictional state change is initiated by the panel.
4. Open Prompt Manager Preview. The Macro reads the current preferences and outputs only the resolved presentation directives. It never writes state, including in Preview. When disabled, it prints nothing. Verify the complete block and available context.
5. Check show, export, disable/enable and close/reopen the chat. The native store is documented as persistent per chat; actual retention and the availability of both script surfaces in your build require live verification.

The adapter uses the single string record `rp_aice_rcs_v1` in the native chat store. It supports all 51 settings and eight profiles, set/profile/reset/show/help/export/restore/on/off, including the OOC alias in the panel. **Automatic `/rcs once` is intentionally unsupported:** the documented APIs do not identify a safe interception and commit point for precisely the next ordinary player-authored turn, excluding Preview, retry, AI-only continuation and helper generations. Use a one-reply direct instruction if supported, or manually change and restore the preferences around a reply. The latter is not an automatic one-turn override.

Preferences are chat-wide, not branch-local. Edits apply to later prompt builds. Simultaneous edits from several windows have not been qualified; use one panel per chat. Invalid stored records cause the Macro to emit no RCS instructions; the panel accepts explicit full reset for recovery. Host storage failures are reported without claiming success. Disabling only the panel does not disable the Macro; use `/rcs off` or disable both items. Neither file uses network access, automatic generation, output rewriting or external libraries.

Mock-host tests verify command validation, storage failure handling, stale callbacks and read-only prompt injection. They do not prove compatibility with the actual browser sandbox, server macro interpreter or live model adherence.

### CrushOn — native World Card

Use [the CrushOn export](exports/CrushOn/Response%20Control%20System%20V0.6.0-alpha%20-%20CrushOn%20World%20Card.json). It follows the official [World Card Guides](https://aiwiki.crushon.ai/wiki/World_Card_Guides) documented import schema, not the backend-shaped fixture in the open World Card converter repository. It includes a single Rules note with Always-on activation and the full semantic RCS contract. Priority 3 is the documented ordinary priority; preserve higher-priority canon. No account IDs, visibility, rating or publication action is embedded.

1. Choose World Card → Import From File and select the JSON. Review the imported Rules note, its complete body and Always-on setting.
2. Save privately for initial testing, choose any required cover/tags in the editor, and attach it to the intended character or chat. The official guide documents an Ultra-model requirement for using World Cards in chat; check current availability.
3. **Only one World Card can be attached per chat.** Do not replace an existing world with a standalone RCS card. Instead append the RCS note to the existing Rules category manually, or merge the two native import files locally as described below.
4. Check the active-note indicator under ordinary replies and after standalone RCS commands. The platform may skip whole notes when the runtime budget is insufficient. A constant note is not a guarantee of injection. The long note is deliberately atomic to avoid silently loading a partial command contract; if it does not fit, use direct manual instructions in an independently supported field instead, or choose fewer direct preferences. Do not remove canon to make room.

For existing worlds stored in the same documented native v1.0 import format, the dependency-free local [merge tool](tools/merge_crushon.py) preserves world metadata, all categories and existing entries:

```bash
python tools/merge_crushon.py existing-world.json "exports/CrushOn/Response Control System V0.6.0-alpha - CrushOn World Card.json" combined-world.json
```

The output path must not already exist. Re-merging the identical RCS rule is idempotent; conflicting or duplicate RCS notes are rejected. The helper does not import, publish, convert backend fixtures, contact the service or modify the original files. For worlds available only in the online editor, add the rule manually instead. No native export availability is assumed. Live imports, note-size capacity, persistence and actual model adherence remain untested.

### ChatterUI — native constant lorebook

The [ChatterUI export](exports/ChatterUI/Response%20Control%20System%20V0.5.0-alpha%20-%20ChatterUI%20Lorebook.json) follows the actual v0.10.0 [import schema](https://github.com/Vali-98/ChatterUI/blob/v0.10.0/lib/state/lorebooks/schema.ts). The [runtime source](https://github.com/Vali-98/ChatterUI/blob/v0.10.0/lib/engine/DataSources/lorebookSource.ts) explicitly matches constant entries even when they have no keywords and skips entries if they exceed the available budget. Import via Data Sources → Lorebooks and enable the book for the desired chat. Ensure the single constant entry and its full text fit the lorebook budget and remaining model context; otherwise it will be omitted. The configured 3,000-token lorebook budget is an initial allocation, not an inference parameter. Author Notes at chat or character scope provide a manual direct-instruction alternative (see [v0.10.0 release notes](https://github.com/Vali-98/ChatterUI/releases/tag/v0.10.0)). Use only one RCS carrier. Import structure and activation logic are source-verified; live import, storage and model behavior are not tested.

### AI Dungeon — experimental executable integration

For scenarios you own, enable scenario scripting in the editor and paste the four corresponding files from [exports/AI Dungeon](exports/AI%20Dungeon) into the Library, Input, Context and Output tabs. They are the contents of native editor tabs, not a single import file. If you already have scripts, merge the library and hook calls rather than replacing unrelated code; test the resulting integration before playing. Do not also install the manual prompt.

- Use Story mode for a raw standalone command, such as `/rcs profile novel` or `/rcs set narration_language=fr verbosity=2`. Do/Say-wrapped text remains story input and is never interpreted as an RCS command.
- The adapter uses `state.rp_aice_rcs` for validated preferences and the host's `state.message` for command acknowledgments. It preserves unrelated state and does not write memory, story cards, fictional state or generation settings.
- **Important:** the official API documents a host error banner when a script stops the input hook. RCS uses that documented stop mechanism for standalone commands to avoid advancing the fiction. The banner may appear even for a successful setting change. Save and check `/rcs show` and `/rcs export`; verify that the host actually retains the settings after stopping. If not, use the manual AI Instructions route instead. Cancellation, storage across stops, undo/retry and branching require native testing.
- The Context hook adds a tagged response-preference block only if it can fit within `info.maxChars`. It never removes story history or changes native limits to make room. If the limit is missing or there is not enough space, the adapter leaves the original context untouched and reports the skipped injection. Use the manual configuration route when the active context is routinely full.
- Pending one-turn settings are consumed only after an eligible ordinary player input, successful context injection and a nonempty output. Commands, other OOC inputs, insufficient context and AI-only Continue do not consume them. Retry or undo behavior is host-dependent; use a saved restore command if state and accepted history diverge.

Source: [AI Dungeon official Scripting API](https://help.aidungeon.com/scripting). The isolated hook simulations exercise the documented interface, not the live native runtime. This is an experimental alpha adapter.

### RedLine — System Forge / Guidelines

Based on the creator-provided RedLine editor guide (December 2026), a story's Pro Prompt Guideline accepts up to 20,000 tokens, and Basic Story prompt accepts approximately 30,000 tokens shared with the other sections. The AI Reminder is re-read every reply; the Output Reminder is limited to 100 tokens. The full RCS model-mediated block belongs in a Guidelines instruction field, not the short Output Reminder.

1. In Pro, append the existing [complete instruction block](prompts/Response%20Control%20System%20V0.3.0-alpha%20-%20Model-mediated%20instructions.txt) to Prompt Guideline. In Basic, place it in the Guidelines section. Retain the story's existing canon and instructions.
2. For reuse, create a custom System Forge module titled `Response Control System`, choose a relevant category and set its injection target to Guidelines; paste the same complete block as its template. Preview the resulting instructions, check the token meter, and use only one active RCS block. RedLine's native module editor can export its own JSON; the schema of that export has not been supplied, so this repository does not fabricate a native JSON file.
3. Save and test play, then try the documented RCS commands in a fresh chat. Check that the instructions are included in the editor's per-message token breakdown. Do not assume the co-pilot's own editor settings govern story chat generation.

This is model-mediated behavior, not an executable script or verified persistence mechanism. The full block retains all settings, profiles and commands; the offline configurator provides smaller, explicitly selected direct instructions when needed. Never duplicate the block in Guidelines and AI Reminder. Platform rating rules and native LLM settings remain authoritative. If the editor does not retain or activate the instructions, use a direct configuration snapshot instead.

## Quick start

After installing an executable or model-mediated command-capable RCS module, send a standalone message (for TavernAI 2, enter it in the dedicated RCS panel):

```text
/rcs profile immersive
```

Continue roleplaying normally. No commands are required on ordinary turns when the module remains active. Tipsy's conditional carrier and direct manual instructions have the separate behavior documented above.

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

For installed chat-command-capable modules, commands are standalone player-authored messages, case-insensitive. TavernAI 2 uses its RCS panel instead, and automatic once is not supported there. Do not embed them in quoted dialogue or mixed roleplay. Commands must not advance the story, fictional time or game state.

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
| ChatterUI | Native constant lorebook | Model-mediated history only; entry requires sufficient context. |
| CrushOn | Native Always-on World Card | Model-mediated history only; one card per chat and runtime budget limits. |
| AICharacterCards | Numbered constant entry | Model-mediated history only; native import pending. |
| Tipsy | Conditional World Book | Model-mediated only when triggered; no guaranteed continuous activation. |
| AI Dungeon | Experimental JavaScript scenario hooks, or manual AI Instructions | Namespaced scenario state where retained; manual fallback is model-mediated. |
| TavernAI 2 | Experimental PM Script + read-only Macro | Native chat store, subject to runtime qualification; no automatic once. |
| Agnai, Character.AI, RedLine, FictionLab, DreamGen, HammerAI, CharSnap, AI Revival, anime.gf | Manual instruction fields | Model-mediated history or manually maintained direct preferences; field support varies. |
| Talemate | Scene writing-style template | Manually maintained scene preferences; no command parser. |
| SpicyChat, Caveduck | Direct instruction snapshots | Per-generation Director Mode or manually maintained User Note. |

Local JS and Lua simulations, JSON and archive integrity checks passed for the initial exports. Additional carriers preserve the exact semantic contract, all 51 settings and all eight profiles; the original four exports remain unchanged at v0.1.0-alpha. Version 0.3 adds a conditional Tipsy carrier and offline composer. Version 0.4 adds experimental AI Dungeon scenario hooks and documents the RedLine Guidelines/System Forge route. Version 0.5 adds ChatterUI's constant-entry format, an optional compact direct-instruction mode and four additional documented manual routes. Version 0.6 adds the CrushOn native import format and a conflict-safe offline merger, and documents additional manual instruction routes. Version 0.7 adds an experimental TavernAI 2 configuration panel and read-only Macro, with explicit limitations on one-turn settings. The original full instruction contract remains available, and manual selected mode is explicitly partial. Native imports, actual platform runtime behavior, coexistence with other modules and model adherence remain unverified.

When history is truncated or author metadata is unavailable, preference reconstruction may be incomplete. Restore from a known export rather than assuming permanent memory. The model may misunderstand a setting or deviate from requested length and formatting.

Normal roleplay is always free-form. Canon, player agency, creator constraints and platform limits take precedence over presentation preferences.

## Development and reporting issues

RCS is maintained as part of the RP-AICE Suite. Report problems through GitHub Issues with the platform, RCS version, model if relevant, exact command, expected result and observed result. Remove personal data and private chat content.

Native import files and complete native editor-tab scripts belong in exports; reusable manual text is in prompts, the standalone configurator is in tools, and development sources and tests remain separate. Build with `python src/build.py`; test with `node tests/test.js`, `python tests/test_lua.py`, `python tests/test_additional.py`, `python tests/test_platforms.py`, `node tests/test_manual.js`, `node tests/test_aidungeon.js`, `python tests/test_chatterui.py`, `python tests/test_crushon.py`, and `node tests/test_tavernai.js`. CI checks all generated exports and manual assets for reproducibility. Versioning uses semantic versioning with alpha/beta suffixes. No license has been selected; no additional redistribution or relicensing rights are implied.
