# Changelog

## 0.7.0-alpha

- Add an experimental TavernAI 2 PM Script configuration panel and read-only pre-generation Macro, with chat-scoped validated preferences using the shared 51-setting engine and eight profiles.
- Keep configuration outside the roleplay message input; do not generate responses, rewrite history or change inference settings. Automatic once is not supported until safe turn semantics are qualified.
- Add mock-host regression tests for command validation, preference storage, write verification, errors, stale callbacks and read-only prompt injection. Preserve all earlier exports and manual routes. Native platform tests remain pending.

## 0.6.0-alpha

- Add the documented CrushOn World Card v1.0 import format with a single Always-on Rules note and the complete semantic contract.
- Add a dependency-free local merger for an existing native World Card, preserving the original content and refusing duplicates, conflicts and output overwrites. Include structural, semantic-parity and merge regression tests in CI.
- Document TavernAI 2, CharSnap, AI Revival and anime.gf instruction routes, with explicit qualification limits. Moescape remains a candidate pending verification of editable instruction fields.
- Preserve all prior exports and all 51 settings and eight profiles. Native runtime validation remains pending.

## 0.5.0-alpha

- Add a ChatterUI v0.10.0 native constant lorebook, preserving the full semantic RCS contract.
- Add optional compact direct instruction mode to the offline composer for constrained fields, retaining explicit selection, validation and exact character-budget rejection.
- Document FictionLab, DreamGen, HammerAI and Talemate instruction surfaces, with source references and scope limitations.
- Preserve all previous native exports and the full manual prompt. Add ChatterUI format/parity and compact-mode tests; native platform testing remains pending.

## 0.4.0-alpha

- Add an experimental executable AI Dungeon adapter for Library, Input, Context and Output tabs, reusing the 51-setting engine and eight profiles.
- Keep preferences in a namespaced scenario state, handle standalone commands without intentional story advancement, and preserve other state and notices. Host stop banners and persistence remain native-test limitations.
- Inject only when the complete preference block fits the reported context budget; preserve story content and pending overrides otherwise. Add isolated-hook regression tests to CI.
- Document RedLine Guidelines and System Forge module installation using the existing full prompt. No invented module JSON or executable runtime.
- Preserve all seven earlier exports and the offline composer without changes.

## 0.3.0-alpha

- Add a native-format Tipsy conditional World Book; retain the full semantic contract and disclose temporary activation.
- Add reusable manual instructions and an offline HTML configurator for all 51 settings, all eight profiles, direct instructions, Director Mode and portable RCS restore commands. Character-budget overflow is rejected rather than truncated.
- Document Character Tavern, CharacterVault and WyvernChat as shared World Info routes; document manual installation for Agnai, AI Dungeon, SpicyChat, Caveduck and Character.AI.
- Extend CI with format, semantic parity, command validation, character budget and generated HTML syntax tests. No changes to the six existing exports. Native qualification remains pending.

## 0.2.0-alpha

- Add RisuAI native v1 and AICharacterCards constant lorebook carriers, retaining the complete semantic contract.
- Document shared World Info import routes for Rin Chat, CharTale, Character Agent, Chub and Mega Nova as compatibility candidates.
- Add format, semantic parity and settings/profile coverage tests. No changes to the original four exports or native inference settings.
- Native platform qualification remains pending.

## 0.1.0-alpha

- Initial optional RCS module with 51 settings and eight profiles.
- JanitorAI JavaScript, Saucepan Lua playbook, vFlip script-bearing lorebook, and SillyTavern semantic World Info.
- Persistent and one-turn preferences where supported, reset and portable restore commands.
- No inference parameter modifications. Native platform qualification pending.
