# KHAOS — Seven-day production sprint
**Sprint:** 20–27 December 2026  
**Delivery target:** standalone Windows build and installer, only if actually built and verified.  
**Selected stack:** Three.js + Electron + Vite; Blender optional. No Unreal Engine or Godot.

## Locked one-week scope
- One compact, fictional Iranian-inspired street district.
- Kian Farzan, one short objective-driven mission.
- Third-person movement and camera, one interactable objective.
- Minimal mission HUD, checkpoint/save only if time permits.
- One Windows x64 desktop package.
- Realistic/cinematic art direction is the target, but visual fidelity must be reported honestly. Procedural blockout geometry is not final photorealistic art.

## Sprint plan
1. **Day 1 — Desktop/runtime foundation:** Electron shell, Three.js renderer, offline asset bundling, controls and first blockout.
2. **Day 2 — District art pass:** replace primitive blockout with a small consistent modular environment; only use assets with documented rights.
3. **Day 3 — Kian:** final character asset or clearly documented placeholder, camera tuning and movement polish.
4. **Day 4 — Mission loop:** interactable, objective state, short narrative beats and end condition.
5. **Day 5 — Atmosphere/UI/audio:** lighting, post-processing only if performant, Persian/English UI decision, original/licensed audio.
6. **Day 6 — Stability:** save/checkpoint if feasible, controls, bug fixes and performance profile.
7. **Day 7 — Windows packaging:** build x64 installer, test launch and clean install, record exact artifact/hash and known issues.

## Day-two increment — district art pass
- Added deterministic procedural CanvasTextures for worn plaster, asphalt and stone; generated locally at runtime, no external texture downloads.
- Added modest curb stones, lane markers, projecting balconies, railings, rooftop utility details and street furniture to give the district stronger scale and lived-in cues.
- These are still procedural materials and geometry, not photogrammetry or final authored high-poly assets.
- Windows CI packaging was triggered for this revision; its result must be checked before calling this increment build-verified.

## Day-one increment
- Added Electron + Vite + Three.js project under Prototype/.
- Added a procedural fictional bazaar-street blockout, third-person proxy movement/camera, signal beacon objective and minimal HUD.
- Removed remote font loading so the renderer does not require Google Fonts at runtime.
- Added a Windows CI packaging workflow; it must run successfully before claiming an installer exists.

## Exit criteria
- App launches as a Windows desktop process.
- Player can move, rotate camera, reach and interact with the objective.
- Mission completion state is visible.
- No blocking console/runtime errors during a 10-minute play session.
- Windows x64 installer installs and launches on a clean Windows environment.
- Asset provenance and third-party notices are complete.

## Risks and hard truth
A polished, photorealistic game plus a verified installer in seven days is not guaranteed. The current source is only a graybox prototype scaffold. The existing user-reported PC (i5-7500, RX 580 8 GB, 8 GB RAM) may constrain high-quality real-time rendering and packaging. If the art or build gate fails, deliver a playable prototype and report the gap rather than mislabeling it as a finished game.

## Deferred
All four-city/open-world content, extra missions, side missions, branching endings, driving, traffic simulation, advanced police AI, multiplayer, DLC and additional countries.


## Seven-day sprint — Day 3 update (21 Dec 2026)
- [x] Add a first articulated procedural humanoid blockout for Kian Farzan.
- [x] Add blended walk/run limb motion and subtle body movement.
- [ ] Verify the new Windows build and inspect the character in a live game session.
- [ ] Replace the blockout with final character art only after the runtime and performance gate passes.


## Seven-day sprint — Day 4 update (21 Dec 2026)
- [x] Add primary-building collision volumes for the player.
- [x] Add third-person camera obstruction handling against building meshes.
- [ ] Verify wall sliding, corners, and camera clearance in a live Windows session.
- [ ] Extend collision coverage to selected street props only where playtesting shows it is needed.


## Combined sprint update — Days 6, 7 and 8 (21 Dec 2026)
- [x] Day 6: runtime graphics presets (LOW / MED / HIGH).
- [x] Day 7: schematic minimap, objective marker and street props.
- [x] Day 8: gravity/jump, crouch, stamina-limited sprint and prop collision.
- [ ] Verify all new systems in the packaged Windows build and inspect actual frame rate.


## Character & life-systems expansion — next production track
The user requested a broad life-simulation and character feature set. This is intentionally split into deliverable systems rather than falsely labeling a single pass as complete.

### Implemented foundation in this increment
- Procedural rifle and pistol props with 1/2 equipment switching.
- F-key melee/punch pose prototype.
- P-key phone overlay prototype.
- C-key two-tone outfit material toggle.
- X-key sit/stand pose toggle.
- These are prototype interactions using procedural meshes and poses; they are not final animation clips, detailed weapon assets, phone apps, or character customization UI.

### Planned follow-on milestones (not implemented yet)
1. Locomotion animation state machine: idle, walk, run, sprint, jump, land, crouch, punch, sit, sleep, eat, exercise, talk, pickup and phone-use clips.
2. Vehicle system: enter/exit, seat transition, steering, acceleration, braking, collision and camera.
3. Weapon system: inventory, reload, aiming, firing feedback, safe handling, animation, weapon models and audio.
4. Character customization: outfit slots, hair styles, saved presets and quality character assets.
5. Home interior: bedroom, living room, mirror, clock, phone charging, bed/sleep and furniture interactions.
6. Activities and world locations: food, exercise, park visits, NPC conversations and activity-specific animations.
7. Asset/art pass: original or properly licensed models, PBR materials, optimized textures, LODs and performance budgets for LOW/MED/HIGH.

### Scope and quality gate
- Cars, home interior, full inventory, food, exercise, park, sleep, detailed watch/mirror props, NPC dialogue and production animation clips are not delivered by this increment.
- Procedural placeholders must not be presented as final realistic art.
- Runtime, visual, animation and FPS tests remain required on Windows before calling any feature verified.


## Mission / persistence / NPC / ambience systems
- [x] Multi-step Chapter 01 mission: locate transmitter, speak to contact, recover radio component, return and restore signal.
- [x] Context-sensitive interaction for objective, NPC and pickup item.
- [x] Local save slot using versioned browser localStorage; F5 saves, F9 loads, and window close attempts autosave.
- [x] Lightweight NPC patrol route, proximity alert state and contextual dialogue.
- [x] Procedural low-level ambient drone generated with Web Audio after the first interaction key press; no external audio asset.
- [ ] Runtime test mission progression, save/load round trip, NPC pathing, dialogue, audio unlock and browser storage behavior on Windows.
- [ ] Replace procedural ambience with original/licensed environmental recordings and expand NPC behavior only after performance validation.


## Windows test handoff — 21 Dec 2026
- [x] Latest Windows x64 NSIS installer built successfully by GitHub Actions (run `50686021956`, commit `300fe6c1`).
- [x] `KHAOS-Windows-x64` artifact uploaded (about 83 MB; expires 3 Jan 2027).
- [x] Added `Docs/WINDOWS_TEST_GUIDE.md` with install steps, controls, mission walkthrough and manual test checklist.
- [ ] User-side install/launch and gameplay verification on the target PC.
- [ ] Verify mission completion, F5/F9 persistence round trip, 10-minute stability and LOW/MED/HIGH performance on the actual hardware.


## Reliability gate — 21 Dec 2026
- [x] Cache static collision bounds to reduce per-frame allocations.
- [x] Resume Web Audio only on user interaction instead of retrying every animation frame.
- [x] Ignore repeated keydown events for one-shot interactions and clear stuck keys on window blur.
- [x] Add source syntax, DOM-ID and core-system smoke checks to the Windows CI pipeline.
- [ ] Confirm the newest smoke-test and Windows packaging run succeeds.
- [ ] Complete actual Windows launch, mission, save/load, audio and 10-minute stability tests on the target PC.


---

## AUTHORITATIVE RESET — 21 December 2026 (supersedes the seven-day sprint above)

The former 20–27 December 2026 Three.js/Electron sprint is superseded as the production target. Preserve `Prototype/` as a reference prototype; do not mistake it for the Unreal release or silently expand its scope.

### One-year first-release target
- **Target date:** 17 December 2027.
- **Production stack:** Unreal Engine 5 + Blender.
- **Release shape:** one compact authored Iranian-inspired district and one complete standalone action-adventure chapter.
- **Required content:** Kian Farzan; a small essential NPC cast; third-person movement/camera; interaction; objective tracking; one complete main mission; checkpoint/save; UI; original/licensed audio.
- **Optional:** driving only if a minimal prototype can be completed without threatening the core chapter schedule; otherwise cut.
- **Deferred:** four-city open world, ten missions, side missions, three endings, dense traffic, advanced police simulation, multiplayer, DLC and additional countries.

### Milestone sequence and gates
1. **Production environment gate — BLOCKED:** confirm UE5 version, launch the Third Person template, complete a 10-minute Play-in-Editor test, record memory/FPS/crashes, and identify a viable development machine.
2. **Blender pipeline gate — BLOCKED:** establish an authenticated Blender Bridge/desktop connection; create one original test prop; save a native .blend; export/import to UE5; record provenance and scale/material checks.
3. **UE5 vertical-slice foundation:** create the canonical UE5 project, source-controlled project settings, input mapping, third-person controller and a compact district graybox.
4. **Complete chapter systems:** mission state machine, essential NPC interactions, objective tracking, checkpoint/save, UI and audio.
5. **Art and performance pass:** authored district kit, Kian character, lighting/materials, animation and optimization to a measured hardware budget.
6. **Release verification:** automated and manual functional tests, 10-minute stability, save/load round trip, asset-license audit, clean Windows install, standalone build and installer verification.

### Current blockers
- `Docs/UE5_FEASIBILITY_GATE.md` remains BLOCKED: no UE5 version, editor launch, Play-in-Editor result, RAM peak or FPS has been recorded.
- Blender Bridge setup/connectivity probes returned an account trial/subscription setup requirement. No Blender scene was accessed or changed.
- Last owner-reported PC configuration is i5-7500 / RX 580 8 GB / 8 GB RAM. Treat the 8 GB system RAM as a serious feasibility risk until measured; do not claim the machine is UE5-ready.
- The current Three.js/Electron prototype is not a substitute for the UE5 production project.

### Release acceptance criteria
- UE5 project opens and packages reproducibly from the canonical repository.
- The complete single mission can be started, completed and replayed.
- Kian's movement, camera, interaction, objective tracking and essential NPC behavior pass documented functional tests.
- Checkpoint/save and load round-trip correctly.
- UI and audio work in a standalone build.
- The district and character meet the agreed visual target within a measured performance budget.
- No blocking crash or softlock during a documented 10-minute play session.
- Asset provenance/licensing is complete.
- Standalone Windows build and installer install and launch on a clean Windows environment.

No release milestone is complete merely because documentation or a CI job succeeded. Report exact test evidence and remaining limitations.


## Production environment gate — official requirements review (23 Dec 2026)
- [x] Reviewed Epic's UE 5.9 official hardware specifications and release notice.
- [x] Reviewed Blender's official system requirements and release status.
- [x] Compared the vendor recommendations with the last owner-reported PC without presenting them as measured results.
- [ ] Run the inventory on the actual Windows development PC.
- [ ] Test UE 5.9 Third Person template for 10 minutes and record RAM peak, FPS, resolution and failures.
- [ ] Decide whether this PC is usable or a different development machine is required.
- [ ] Resolve Blender Bridge account/trial access and establish a verified Blender-to-UE asset round trip.

## Production environment gate — diagnostic improvement (22 Dec 2026)
- [x] Extend the read-only inventory script with explicit RAM risk bands and Epic Launcher editor-executable detection.
- [x] Make the script report NOT PASSED unless the manual editor/play/reopen test is completed.
- [ ] Run the inventory on the actual Windows development PC.
- [ ] Complete the 10-minute Third Person PIE and close/reopen test; record observed RAM, FPS, resolution and failures.
- [ ] Resolve Blender Bridge account/trial access before starting the Blender-to-Unreal test asset.
