# KHAOS Testing Strategy

## Test levels
- **Unit/data checks:** mission data, vehicle tuning ranges, localization keys and save schema.
- **Functional tests:** movement, interaction, vehicle enter/exit, mission progression, dialogue choices and save/load.
- **Integration tests:** Blender export/import, world streaming, UI-to-mission events, audio zones and input mapping.
- **Performance tests:** frame time, memory, streaming hitches and traffic/NPC load.
- **Playtests:** observe first-time players without coaching.

## First prototype smoke test
1. Launch the development build from a clean start.
2. Start a new game and spawn in the graybox test district.
3. Move, rotate camera and interact with a marked object.
4. Enter the test sedan, drive a marked route and exit.
5. Trigger and complete a short mission objective.
6. Save, quit, relaunch and load.
7. Verify mission state, player location and settings persist.
8. Check logs for errors and capture a short evidence clip.

## Pass criteria
- No crash or blocker.
- All controls work as documented.
- Mission can be completed and cannot soft-lock.
- Save/load restores required state.
- No missing critical assets or broken references.
- Performance is measured on declared hardware; do not claim a target frame rate without measurement.

## Evidence
For each test record build/commit ID, machine specs, steps, expected result, actual result, pass/fail and a screenshot/video/log where appropriate.
