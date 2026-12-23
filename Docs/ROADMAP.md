# KHAOS — Standalone Windows Chapter Roadmap

**Authoritative reset:** 23 December 2026  
**Target date:** 17 December 2027 (aggressive; not guaranteed)  
**Active runtime:** Three.js + WebGL + Electron, packaged for Windows x64  
**Canonical source:** GitHub repository `main`

This decision supersedes the earlier Unreal Engine 5 + Blender production-stack plan and the obsolete seven-day sprint text. Preserve the existing `Prototype/` project as the actual production base. Do not create a replacement project or reintroduce an engine-editor dependency.

## Release scope — locked

- One compact, authored Iranian-inspired district.
- Kian Farzan and a small essential NPC cast.
- One complete main mission with a clear start, progression, completion and replay path.
- Third-person movement and camera, interaction, objective tracking and checkpoint/save.
- Essential UI and original/properly licensed audio.
- One standalone Windows x64 installer.

**Optional:** driving only if a minimal prototype does not threaten core chapter polish; otherwise cut.

**Deferred beyond this release:** four-city open world, ten missions, side missions, three endings, dense traffic, advanced police simulation, multiplayer, DLC and additional countries.

## Runtime and player experience

- The final packaged Windows app should run without the player installing Unreal Engine, Blender, Node.js, npm, Replit or a separate browser.
- Electron packages the local renderer and application code. Three.js/WebGL performs real-time 3D rendering.
- `Prototype/START-KHAOS.cmd` is a convenience launcher for installed/unpacked builds and a developer-mode fallback. CMD is not the rendering or physics engine.
- GitHub Actions is the reproducible Windows build path. A successful CI package is not proof of clean installation or gameplay.

## Visual target

Aim for a cohesive cinematic style that the actual target PC can sustain. Do not claim maximum, photorealistic or Ultra quality without measured evidence.

1. Improve material response, texture detail, lighting, shadow quality, tone mapping and restrained post-processing.
2. Keep LOW / MEDIUM / HIGH presets; treat any ULTRA mode as experimental until measured.
3. Profile resolution, frame time, draw calls, GPU/VRAM and system RAM on the target PC.
4. Prefer authored visual coherence and stable frame pacing over expensive effects that cause stutter.

Last reported target hardware (owner-reported, not freshly measured): Intel i5-7500, Radeon RX 580 8 GB, system RAM 8 GB. This is a constrained target; do not assume high/ultra settings will be sustainable.

## Physics and gameplay quality target

The current prototype has gravity/jump, crouch/sprint, approximate static collision, building collision and camera obstruction. These are lightweight custom systems, not a complete rigid-body simulation.

Priority order:
1. Frame-rate-independent movement and camera response.
2. Stable gravity, jump impulse, grounded detection and slope/step behavior.
3. Reliable player collision against buildings and required mission props, including wall sliding and corners.
4. Camera obstruction and recovery without clipping or sudden jumps.
5. Predictable interaction range, NPC movement and mission-state transitions.
6. Save/load round-trip and checkpoint recovery.

Only add a third-party physics dependency if a concrete test demonstrates the current implementation cannot meet the required behavior, and document its license and package impact first.

## Milestones

1. **Standalone launch and target-PC baseline — IN PROGRESS:** provide CMD launcher; run the packaged app on Windows; record actual FPS, resolution, RAM, GPU, errors and driver behavior.
2. **Core movement/physics verification:** test wall sliding, corners, jumping, grounding, sprint/crouch and camera obstruction.
3. **Rendering quality pass:** improve one measurable visual subsystem at a time; compare Low/Medium/High on the target PC.
4. **Complete chapter loop:** verify all mission states, essential NPC interaction, checkpoint/save/load and replay.
5. **Atmosphere and polish:** UI, original/licensed audio, environment storytelling, lighting and performance.
6. **Release hardening:** source smoke checks, 10-minute stability, save/load round trip, asset/license audit, Windows clean install, launch, uninstall/reinstall and artifact hash.

## Current blockers and next action

- The Windows development PC has not been measured in this run; no live game, FPS, RAM or GPU telemetry is available.
- The CMD launcher has been committed but has not yet been executed on Windows.
- No new Windows CI run has been verified for this launcher revision yet.
- Existing procedural meshes and the Kian blockout are not final-quality art.
- Current collision is approximate and needs Windows playtesting.
- Blender Bridge is not part of this production pipeline and is not required for this release.

**Next user action:** on Windows, pull the latest `main`, run `Prototype/START-KHAOS.cmd`, and report whether it launches the installed/unpacked game or reaches the developer fallback. Then record resolution, FPS, RAM use and any errors during a 10-minute play session.

## Acceptance criteria

- The Windows installer installs and launches on a clean Windows environment without requiring a separately installed engine/editor, Node.js or browser.
- The full single mission can be started, completed and replayed.
- Kian's movement, camera, interaction, objective tracking and essential NPC behavior pass documented functional tests.
- Checkpoint/save and load round-trip correctly.
- Visual quality meets the agreed target at a measured, stable performance budget on the minimum supported PC.
- No blocking crash or softlock occurs during a documented 10-minute play session.
- Asset provenance/licensing is complete.
- The final Windows installer and installed app are genuinely verified; until then, do not announce release completion.
