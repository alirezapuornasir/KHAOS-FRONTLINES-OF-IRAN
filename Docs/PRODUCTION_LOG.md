# KHAOS Production Log

## 2026-12-18 — Day 1: project foundation and scope reset
**Status:** Documentation foundation committed. No playable Unreal build verified.

### Completed in this increment
- Established the project README and authoritative document index.
- Recorded the season-one concept, cast, regions, mission outline and first vertical-slice target.
- Replaced the five-year full-scale roadmap with a strict 12-month release target ending 17 Dec 2027.
- Cut the first release down to one compact district and one complete mission. The four-city open world, ten missions, side missions and three endings are deferred.
- Defined the Unreal/Blender architecture, asset provenance rules and initial testing strategy.

### Checks and planning reality
- GitHub repository access and write permissions confirmed.
- Replit audit was attempted; the connected Replit Agent returned no response. Existing app implementation remains unverified.
- Blender Bridge setup check reported that account trial/subscription setup must be completed before its Desktop connection can be diagnosed. No Blender scene operation was performed.
- Game Development Forgelune produced a 12-month, one-person plan. Its estimate flags the supplied action-game scope as very tight: about 9.6 person-months available versus a typical 22.4 person-month effort. The cuts in the roadmap are mandatory.
- No Unreal Engine project, executable or automated game test was built or verified in this increment.

### Next actions
1. Resolve Blender Bridge account/setup and verify Desktop + Blender extension.
2. Confirm UE5 installation and create/open a minimal project on the development PC.
3. Add a Blender test mesh, export it and validate import in Unreal.
4. Graybox one compact district.
5. Implement and test movement/camera before adding mission content.

## 2026-12-18 — Day 1 follow-up: first-release scope consistency
**Status:** Documentation alignment committed; no engine or asset work claimed.

### Concrete change
- Rewrote README as a one-year standalone-chapter brief with the 17 Dec 2027 target.
- Replaced the legacy broad Game Design Document with a scope-locked single-mission design.
- Replaced the generalized open-world architecture with the minimum UE5 systems needed for the chapter.
- Explicitly made driving optional and removed traffic/police simulation from required release scope.
- Preserved licensing and no-Google-map-derived-geometry rules.

### Verification
- GitHub repository and write permission were confirmed.
- Repository root and Docs index were inspected; existing production log and planning documents were read before editing.
- Blender Bridge readiness could not be established: the service returned an account trial/subscription setup requirement. No Blender action or asset was produced.
- Replit inspection was attempted once; the Agent ended without a reply. Prototype state and tests remain unverified.
- No UE5 project, build, game test, installer or Windows executable was created or verified.
- No automated validation suite exists in the repository; this increment was documentation-only.

### Next blocking actions
1. Complete Blender Bridge account/trial setup and rerun its read-only readiness check.
2. Confirm UE5 is installed and opens on the development PC; record the exact UE version and hardware result.
3. Create and commit the minimal UE5 project skeleton only after that local editor check.
4. Establish one reproducible Blender-to-Unreal test asset import.


## 2026-12-19 — Day 2: UE5 feasibility gate documented
**Status:** One production-readiness artifact committed. Unreal feasibility remains untested.

### Concrete change
- Added `Docs/UE5_FEASIBILITY_GATE.md` with a repeatable local test for opening a UE5 Third Person template, running Play-in-Editor for 10 minutes, reopening the project and recording memory/performance/crash results.
- Recorded the currently reported PC configuration (i5-7500, RX 580 8 GB, 8 GB RAM) as owner-reported rather than independently verified. Flagged 8 GB RAM as a serious likely bottleneck without claiming a measured failure.
- Updated the roadmap's immediate next action to use this gate before creating production content.

### Checks and blockers
- GitHub repository metadata, default branch `main`, and write permission were confirmed.
- Read the current production log and roadmap before making this increment.
- Blender Bridge setup and connection checks both stopped with the service message: open the Blender Bridge account and check trial/subscription. No Desktop/Blender runtime readiness could be established; no scene was touched.
- No local UE5 runtime or development-PC telemetry is exposed in this run. UE5 install, editor launch, Play-in-Editor, asset import, automated tests and Windows packaging were not run.
- Replit was not inspected because this increment concerns the UE5 hardware feasibility gate, not the web prototype.

### Next required action
Run the steps in `Docs/UE5_FEASIBILITY_GATE.md` on the development PC and record the exact UE version and test outcome. Separately complete Blender Bridge account/trial setup before retrying its connection check.


## 2026-12-20 — Day 3: repeatable read-only UE5 inventory
**Status:** A local diagnostic helper was added; the actual UE5 runtime gate remains blocked pending execution on the Windows development PC.

### Concrete change
- Added `Tools/Collect-UE5-Feasibility.ps1`. It collects Windows version/build, CPU, installed RAM, graphics adapter/driver, detected Epic Launcher Unreal installations and free disk space.
- The script writes `KHAOS-UE5-inventory.md` in the current directory and does not install, launch or modify Unreal Engine.
- This reduces manual data gathering before the documented Third Person / 10-minute Play-in-Editor test.

### Verification and limitations
- Confirmed the repository is the canonical `main` branch and inspected the latest production log, roadmap and UE5 feasibility gate before this change.
- Reviewed the PowerShell source for read-only behavior and the intended output fields. It was not executed in this environment; PowerShell/Windows and the user's PC are not available here. Therefore no hardware inventory, UE installation, PIE test, Blender import, build or game test is claimed.
- Blender Bridge readiness check remains blocked by its account trial/subscription setup message. No Blender scene was accessed or changed.
- Replit was not inspected because this increment is specifically the UE5 feasibility diagnostic and does not depend on the web prototype.

### Next required action
1. On the Windows development PC, download `Tools/Collect-UE5-Feasibility.ps1` from this repository and run it in PowerShell with `powershell -ExecutionPolicy Bypass -File .\\Collect-UE5-Feasibility.ps1` from the downloaded Tools folder.
2. Share the generated `KHAOS-UE5-inventory.md` and complete the manual Third Person / 10-minute Play-in-Editor test in `UE5_FEASIBILITY_GATE.md`.
3. Complete Blender Bridge account/trial setup before retrying its connection check.


## 2026-12-20 — Seven-day sprint Day 1: non-Unreal desktop prototype foundation
**Status:** Source scaffold committed to the canonical repository. Not yet executed locally; no EXE/installer is claimed.

### User-approved production reset
- User explicitly selected Windows-only standalone EXE target and realistic/cinematic direction.
- User explicitly prohibited Unreal Engine and Godot for this sprint.
- Immediate deadline is seven days from 20 Dec 2026 (27 Dec 2026); this is a target, not a guarantee.
- One compact fictional Iranian-inspired district and one short mission only. All expansive/open-world features remain deferred.

### Concrete changes
- Added Prototype/package.json for Three.js + Electron + Vite and Windows NSIS packaging.
- Added Electron main process with context isolation, no Node integration in renderer, and packaged/local renderer loading.
- Added Vite config with relative asset paths for local desktop packaging.
- Added a first Three.js procedural district blockout, proxy third-person character, keyboard movement, mouse-look, signal beacon objective and completion interaction.
- Added a minimal cinematic HUD and local system-font styling; removed remote Google Fonts dependency.
- Added Windows packaging workflow at .github/workflows/windows-build.yml.

### Checks and blockers
- Inspected canonical repository metadata, current README, production log, roadmap, testing strategy and asset policy before changing scope.
- GitHub confirmed public repository, default branch main, and write permission.
- Source was reviewed for the intended local-only runtime path, but no Node/npm environment or Windows desktop is available in this run. npm install, Vite build, Electron launch, gameplay, Windows packaging, installer launch and performance tests have NOT been run.
- Blender Bridge setup remains blocked by account trial/subscription activation; no Blender scene or asset was created.
- Replit Agent returned no reply on the audit request; no Replit changes were made.
- Current scene uses procedural graybox geometry and a capsule proxy, not realistic final assets. The selected visual target is not yet achieved.
- No asset generation or third-party asset import was performed; no asset license claims are made.

### Next required action
On a Windows PC with Node.js LTS installed, run npm install and npm start from Prototype/; report startup errors and a screenshot/video of the first scene. Then improve one visible district block and character asset only after the runtime works. The GitHub Actions Windows workflow must complete successfully before any EXE/installer is claimed.


## 2026-12-21 — Day 2: procedural district art pass
**Status:** Source changes committed; Windows CI validation is running. Visual quality is improved from the initial graybox, but still not photorealistic and not yet reviewed in a live game session.

### Concrete changes
- Added `Prototype/src/materials.js` with deterministic, locally generated CanvasTextures for weathered plaster, asphalt and stone. Textures do not require external network assets.
- Updated the Three.js district to use textured surfaces rather than flat single-color materials.
- Added curb stones, restrained road markings, small balconies and rails, rooftop utility units, utility poles and street-side props.
- Kept the scope constrained to one fictional street and preserved the no-map-derived-geometry rule.
- Added no third-party art, fonts, sound or models; there are no new external asset-license claims.

### Verification
- Confirmed the source files and commits are present on the canonical `main` branch.
- The previous Windows x64 workflow run completed successfully and uploaded an 83,249,769-byte installer artifact. This proves the earlier source revision packages; it does not verify installation or runtime gameplay.
- A new Windows workflow for the day-two source revision was observed queued/in progress at the time of this log update. Its result is not yet known.
- No local browser/gameplay visual inspection, Windows clean-install test, 10-minute stability test or GPU performance test was run in this session.

### Next
1. Confirm the new CI run succeeds and inspect its uploaded installer artifact.
2. Review the build on a real Windows machine for material scale, texture repetition, lighting and frame rate.
3. Proceed to Kian's actual character model/animation only after the district build remains stable.


## 2026-12-21 — Day 3: procedural third-person character blockout
**Status:** Source implementation committed; Windows CI result pending. Not final character art and not yet visually verified in a live session.

### Concrete changes
- Replaced the single capsule player proxy with a lightweight articulated humanoid blockout named Kian Farzan.
- Added torso/vest silhouette, head/hair blockout, separate upper/lower arms and legs, hands and boots.
- Added blended procedural walk/run limb swings, subtle body bob and movement lean.
- Reduced top movement speeds slightly to keep the current prototype readable while the locomotion blockout is evaluated.
- Kept geometry procedural and local; no external model, animation, texture or license dependency was introduced.

### Verification and limitations
- Confirmed the previous district art-pass Windows CI runs were still in progress before this change.
- Reviewed the edited source transformation against the current main.js content before committing.
- No local Vite build, Electron launch, screenshot review, Windows gameplay test or performance measurement was available in this environment.
- This is a greybox humanoid rig made from primitive meshes, not a production-quality scanned or sculpted character, and the movement is procedural rather than motion-capture animation.

### Next
1. Confirm Windows CI for this character increment.
2. Run the packaged build on the target PC and inspect proportions, foot contact, camera framing and frame rate.
3. Only after runtime verification, replace primitive geometry with a properly authored/licensed character asset and improve locomotion.


## 2026-12-21 — Day 4: building collision and camera obstruction
**Status:** Source implementation committed; Windows CI pending. Collision and camera behavior have not been tested in a live session.

### Concrete changes
- Added static collision bounds for the primary district building masses.
- Added horizontal player-radius resolution so Kian is pushed out of building footprints instead of walking through their main walls.
- Added a camera raycast against building meshes; the third-person camera shortens its distance when a building blocks the view.
- Kept the existing compact district boundaries and did not add physics-engine dependencies.

### Verification and limitations
- Confirmed the Day 3 character build and both Day 2 art-pass Windows CI runs completed successfully before this increment.
- Reviewed the collision and camera changes against the current source and committed only after the expected code blocks were found.
- No local browser run, Windows launch, collision playtest, camera obstruction test, screenshot review or performance measurement was available here.
- Collision currently covers the main building volumes, not every balcony, railing, lamp, curb, bin or decorative prop. This is a lightweight prototype solution, not a full rigid-body physics system.

### Next
1. Confirm the Day 4 Windows CI build succeeds and inspect its artifact.
2. On Windows, test wall sliding, corners, narrow gaps and camera behavior beside building edges.
3. Add interaction polish and objective feedback after collision behavior is verified.


## 2026-12-21 — Combined milestones: Days 6–8 (graphics, map, gameplay)
**Status:** Source changes committed; Windows CI pending. No live gameplay or visual verification has been performed.

### Day 6 — Graphics controls
- Added runtime LOW / MED / HIGH graphics presets.
- Presets adjust render resolution scale, shadow enablement/map size and fog density.
- Medium is the default to avoid assuming the user's RX 580 / 8 GB RAM can sustain the highest setting.

### Day 7 — Map and world readability
- Added a live schematic minimap showing Kian, the objective marker and the bazaar street/building layout.
- Added crates and barrels as authored static obstacles.
- The map remains a handcrafted fictional prototype area, not a real geographic map or open-world map.

### Day 8 — Gameplay and physical behavior
- Added jump with gravity and grounded reset.
- Added crouch movement and stamina-limited sprint with recovery.
- Added crate/barrel obstacle bounds to the lightweight collision resolver.
- Added a movement-state label and stamina bar.

### Verification and limitations
- Confirmed the Day 3 character workflow and both Day 2 art-pass workflows succeeded.
- Day 4 collision workflow was still in progress at the time of this combined implementation.
- Reviewed the source edits for the expected graphics, map, jump, crouch and stamina code paths.
- No local dependency install, Vite build, Electron launch, screenshot review, Windows gameplay, collision regression, jump test or frame-rate benchmark was run.
- Collision remains an approximate horizontal footprint test; props are static obstacles, not movable rigid bodies. The minimap is a simplified schematic, not a navigable world map. Quality presets are runtime controls, not a guarantee of stable FPS on every machine.


## 2026-12-21 — Character interaction foundation
**Status:** Source committed; Windows CI and runtime verification pending.

### Implemented
- Added two procedural held-weapon prototypes and keyboard equipment switching (1/2).
- Added a timed right-arm punch pose (F).
- Added a compact in-game phone/status panel (P).
- Added a two-palette outfit material toggle (C).
- Added a sit/stand pose toggle (X).

### Controls
- 1: rifle prototype; 2: pistol prototype.
- F: punch pose.
- P: show/hide phone panel.
- C: switch urban-dark / field-olive outfit palette.
- X: sit/stand pose.

### Limitations
- Weapons are primitive procedural meshes, with no firing, reload, aiming, ammunition, recoil, sound or hit detection.
- Punch and sitting are simple procedural poses, not authored animation clips.
- Phone is a static status panel, not a fully functional smartphone.
- Outfit change is a material-color toggle, not a wardrobe/customization system.
- Vehicle entry/driving, house/interior, hair presets, food, exercise, park activities, sleep, NPC dialogue, watches and mirrors remain planned work.
- No local Vite build, Electron launch, screenshot review, Windows gameplay or FPS benchmark was run. CI result must be checked separately.


## 2026-12-21 — Mission, save/load, world interaction, NPC and ambience foundation
**Status:** Source implementation committed; Windows CI pending; no runtime verification.

### Implemented
- Replaced the one-step beacon interaction with a five-state mission progression: locate transmitter, contact local NPC, recover radio component, return to transmitter, chapter completion.
- Added contextual E interactions for the transmitter, NPC contact and pickup object.
- Added a lightweight NPC patrol across a small authored route, proximity alert color/state and short contextual dialogue.
- Added versioned localStorage save data for player position/rotation, mission state, pickup state, weapon, outfit palette, graphics preset and stamina. F5 saves; F9 loads; beforeunload attempts autosave.
- Added a procedural ambient low-frequency drone using Web Audio, started from a user interaction to comply with browser audio autoplay restrictions.
- Added mission progress panel, NPC dialogue panel and save-slot status indicator.

### Limitations and verification
- NPC is a single scripted patrol/contact with proximity state, not advanced navigation, combat AI, schedules or dialogue trees.
- Save is a single local browser/Electron profile slot, not cloud sync, multiple slots or encrypted data. Autosave on window close is best-effort.
- Ambient audio is a synthesized drone, not recorded street ambience, footsteps, traffic, voices or spatial sound.
- No local Vite build, Electron launch, Windows playtest, save/load round-trip, NPC behavior test or audio device test was run. CI is the next verification gate.


## 2026-12-21 — Windows build handoff and first-playtest preparation
**Status:** Windows x64 installer build and artifact upload verified by GitHub Actions; installation and gameplay on the target PC remain unverified.

### Verified in GitHub Actions
- Latest run: `50686021956` for commit `300fe6c1e5c4dd5b4ccdba00fe3445df42d72c75`.
- Dependency installation, Windows x64 NSIS packaging and artifact upload all completed successfully.
- Uploaded artifact: `KHAOS-Windows-x64`, approximately 83 MB, available until 3 Jan 2027.
- Previous mission/save/NPC increment run `50685986152` also completed successfully and uploaded its own Windows artifact.

### Concrete handoff
- Added `Docs/WINDOWS_TEST_GUIDE.md` with the exact Actions download route, installer steps, controls, mission walkthrough, save/load test and bug-report checklist.
- Updated roadmap to distinguish successful automated packaging from still-pending real-machine gameplay verification.

### Not claimed
- The installer has not been downloaded, installed or launched on the user's Windows PC from this environment.
- Mission progression, save/load round trip, NPC movement, audio output, GPU performance, 10-minute stability and clean-install behavior remain untested on the target PC.
- Procedural assets remain blockout quality; the build is a testable prototype, not a finished photorealistic game.


## 2026-12-21 — Reliability and testability pass
**Status:** Source-level hardening and automated smoke-test gate committed; final CI result pending at the time of this log entry.

### Changes
- Cached static building/prop collision bounds instead of allocating a merged array on every movement frame.
- Moved suspended Web Audio context resume to the user interaction path rather than retrying it every animation frame.
- Prevented repeated keydown events from repeatedly triggering one-shot interactions and toggles.
- Cleared held movement keys when the application loses focus.
- Added a Node-based smoke test for JavaScript syntax, required DOM IDs and presence of core game systems.
- Added the smoke test as a mandatory Windows workflow step before packaging.

### Verification limits
- GitHub Actions is the authoritative remote Windows build/test environment for this increment; its latest run is being checked.
- Static smoke tests and packaging do not replace a real Electron launch, GPU rendering, mission playthrough, save/load round trip, audio device test or performance test on the target PC.
- No local Windows session or target-PC FPS measurement is available from this environment.


## 2026-12-21 — One-year UE5 production reset
**Status:** Production scope and technical direction reconciled in the canonical documentation. No UE5 project or Blender asset is claimed.

### Decision recorded
- Replaced the superseded seven-day Electron sprint as the production target with the one-year first-release target of **17 Dec 2027**.
- Locked the production stack to **Unreal Engine 5 + Blender**.
- Kept the first release to one compact authored Iranian-inspired district, one complete main mission, Kian Farzan, a small essential NPC cast, third-person movement/camera, interaction, objective tracking, checkpoint/save, UI and audio.
- Driving remains optional and must be cut if it threatens the core schedule.
- Explicitly deferred the four-city open world, ten missions, side missions, three endings, dense traffic, advanced police simulation, multiplayer, DLC and additional countries.
- Reclassified the existing Three.js/Electron `Prototype/` as a reference prototype, not the production UE5 deliverable.

### Checks and blockers
- Re-read the canonical README, roadmap, production log, UE5 feasibility gate and Windows workflow before editing.
- Latest observed Windows prototype CI run `50687385605` (commit `11a27f3c`) completed successfully. It runs the Node source/DOM smoke test and packages the Electron Windows installer; this does not validate UE5 or the release criteria.
- UE5 feasibility remains BLOCKED: no local editor version, template launch, 10-minute Play-in-Editor run, RAM peak or FPS evidence is recorded.
- Blender Bridge setup and connectivity probes returned an account trial/subscription setup requirement. No Blender scene was opened or modified.
- Replit was not inspected because the next production gate is local UE5/Blender environment readiness; the existing Replit web prototype cannot establish either gate.
- No UE5 project, Blender asset, Blender-to-Unreal import, Unreal build, standalone UE5 package or release installer was produced in this increment.

### Next required action
Run the exact Third Person template feasibility procedure in `Docs/UE5_FEASIBILITY_GATE.md` on a machine with UE5 installed; record editor version, whether it opens twice, 10-minute Play-in-Editor stability, RAM peak and FPS. Separately resolve Blender Bridge account/trial access. Do not begin production district asset work until both gates are understood.


## 2026-12-22 — UE5 feasibility gate: diagnostic output made actionable
**Status:** One small production-readiness improvement committed. The actual UE5 hardware/runtime gate remains BLOCKED pending execution on the Windows development PC.

### Concrete change
- Updated `Tools/Collect-UE5-Feasibility.ps1` to retain installed RAM as a measured value and emit explicit capacity risk bands: below 16 GB = HIGH RISK; 16–31 GB = CAUTION; 32 GB or more = capacity signal only, not a pass.
- Added detection of a valid `UnrealEditor.exe` referenced by the Epic Launcher installation manifest.
- Added an explicit overall **NOT PASSED** status unless manual Third Person Play-in-Editor and close/reopen tests are performed.
- Expanded `Docs/UE5_FEASIBILITY_GATE.md` with run instructions and interpretation limits; updated the roadmap with the remaining owner-side test steps.

### Verification
- Read the canonical README, latest production log, roadmap, reset decision, feasibility gate and existing inventory script from `main` before editing.
- Confirmed the repository's prior `main` head was `03c504b26bdbd05f4a2885c75d489b2cf2ca630a`.
- Script change committed as `bd00a300e96096e84a23f52720be586494a05122`.
- Reviewed the patch text for the new RAM branches, editor detection and non-pass rule. PowerShell execution, Windows hardware inventory, UE5 launch, shader compilation, Play-in-Editor, FPS/RAM measurement and project reopen were NOT run in this environment.
- Blender Bridge readiness still reports that account trial/subscription access must be checked. No Blender scene or asset was touched.
- Replit was not inspected because the next production gate is local UE5 hardware/runtime feasibility; the existing Replit prototype cannot establish that gate.

### Blockers and next action
1. Run `Tools/Collect-UE5-Feasibility.ps1` on the Windows development PC and share `KHAOS-UE5-inventory.md`.
2. If UE5 is installed, complete the documented 10-minute Third Person PIE plus close/reopen test and record actual RAM peak/FPS/resolution/crashes.
3. Resolve Blender Bridge account access, then verify the receiving Desktop/Blender connection before creating the first original test prop.

No UE5 project, Blender asset, Blender-to-Unreal integration, game build or Windows installer is claimed by this increment.


## 2026-12-23 — Day 4: official UE5/Blender requirements review
**Status:** Feasibility evidence improved; local production environment remains blocked. No engine project or asset created.

### Concrete change
- Added a dated official-requirements comparison to `Docs/UE5_FEASIBILITY_GATE.md`.
- Recorded Unreal Engine 5.9 (released 10 Dec 2026) as the first candidate to test, not a production version lock.
- Recorded Blender 5.2 LTS as the conservative candidate pending actual machine compatibility.
- Compared official vendor recommendations with the last owner-reported PC: 8 GB RAM is substantially below UE5's 32 GB recommendation and Blender's 32 GB recommendation. RX 580's reported 8 GB VRAM matches the nominal recommended capacity, but DX12/driver behavior and performance are untested. i5-7500 has four cores, but editor responsiveness is unknown.
- Updated the authoritative roadmap with this review and the still-blocked next actions.

### Checks and blockers
- Inspected the canonical `main` branch, latest production log, roadmap, feasibility gate and inventory script before editing.
- Re-read the modified gate and roadmap after committing; official URLs and the comparison table are present.
- Current public Epic documentation lists UE 5.9 recommendations: 32 GB RAM, 8 GB+ graphics memory and a DX12-compatible GPU. Epic announced UE 5.9 on 10 Dec 2026.
- Blender's official requirements list 8 GB minimum / 32 GB recommended RAM and 2 GB minimum / 8 GB recommended GPU memory.
- Blender Bridge setup probe again returned: “Open your Blender Bridge account and check your trial or subscription, then return to the chat.” No receiving Desktop/Blender session was accessed; no scene was modified.
- Latest existing prototype CI run remains run `50687385605` (commit `11a27f3c`, success). This is only the old Three.js/Electron prototype workflow, not UE5.
- No PowerShell execution, local UE5 editor, PIE test, Blender operation, asset import, UE build or Windows installer verification was available in this run.

### Next required action
1. Run `Tools/Collect-UE5-Feasibility.ps1` on the actual Windows PC and commit/share `KHAOS-UE5-inventory.md`.
2. If UE 5.9 is installed, open a Third Person template, finish shader compilation, run PIE for 10 minutes, then close/reopen the project and record peak RAM/FPS/errors.
3. Complete Blender Bridge account/trial access and repeat the read-only setup check. Only then create one original test prop and verify .blend → FBX/GLB → UE import.


## 2026-12-23 — Production stack reset: standalone Three.js/Electron runtime
**Status:** CMD launcher and authoritative production decision committed. No new game build or Windows execution is claimed.

### User-directed decision
- User requested that the game no longer depend on Unreal Engine or separate creative applications, and asked for CMD to help launch the game.
- This entry supersedes the 21–23 Dec UE5 + Blender production-stack decisions. The existing `Prototype/` Three.js + Electron project is now the active production base, not merely a reference prototype.
- The one-year target remains 17 Dec 2027, with the same strict single-district / single-main-mission chapter scope and all previously deferred open-world features still deferred.
- Runtime direction is Three.js/WebGL inside Electron, packaged as a Windows x64 standalone application. The installed player build should not require Node.js, npm, Unreal, Blender, Replit or a separately installed browser.
- CMD is only a launcher. It is not the renderer or physics engine. The packaged Electron app owns the game window; Three.js/WebGL renders the scene.
- Graphics and physics targets must be reached through measured incremental improvements. No “maximum graphics”, photorealism or full rigid-body physics claim is made for the current prototype.

### Concrete change
- Added `Prototype/START-KHAOS.cmd`. It searches common per-user and per-machine install paths plus the unpacked Windows build, launches a found standalone executable, and otherwise falls back to developer mode if Node.js/npm are present.
- Rewrote `README.md` to make the standalone Three.js/Electron architecture authoritative and clearly distinguish CMD launcher from game runtime.
- Replaced `Docs/ROADMAP.md` with a roadmap for the existing standalone chapter, including measured rendering targets, physics priorities, Windows launch gates and the retained one-year scope.

### Verification and limitations
- Confirmed repository `alirezapuornasir/KHAOS-FRONTLINES-OF-IRAN`, default branch `main`, and write permission.
- Read the latest production log, roadmap, README, package manifest, main renderer source, Electron entry point, HTML HUD and Windows build workflow before making the change.
- Confirmed existing package scripts: `npm run start`, `npm run build`, `npm run test:smoke`, and `npm run dist:win`; the Windows workflow runs the smoke test before creating the NSIS installer.
- The launcher file and revised README/roadmap were committed to `main`; their commits are recorded in the handoff summary.
- Blender Bridge setup check still returns an account trial/subscription requirement. Blender is no longer a required production dependency for this release; no Blender scene was accessed or changed.
- No local Windows/CMD execution, npm install, smoke test, Vite build, Electron launch, GPU rendering, physics playtest, FPS/RAM measurement, CI result for this revision, installer installation or clean-machine test was performed in this run.
- Existing prototype systems remain limited: procedural district and character blockout, LOW/MED/HIGH render presets, approximate static collision, gravity/jump, crouch/sprint, camera obstruction, mission/NPC/save foundations. They are not yet a high-fidelity finished game or full rigid-body physics simulation.

### Next required action
On Windows, pull the latest `main` and run `Prototype/START-KHAOS.cmd`. Confirm whether it launches an installed/unpacked executable or reaches the Node/npm developer fallback. Then capture a 10-minute playtest with resolution, FPS, RAM use, GPU use, driver errors, movement/collision issues and a screenshot. Use that evidence to choose the next single graphics or physics improvement.


## 2026-12-24 — Production stack reconciliation and feasibility hold
**Status:** Canonical documentation reconciled to the current instruction (UE5 + Blender). Actual engine and asset work remains blocked; no engine build is claimed.

### Concrete change
- Reconciled README and roadmap to the one-year UE5 + Blender production stack and preserved the locked single-district / single-mission scope with 17 Dec 2027 target.
- Added `Docs/PRODUCTION_RESET_2026-12-24.md` to explicitly supersede the 23 Dec standalone Electron decision for production direction. The existing Electron prototype remains reference-only; no replacement project was created.
- Kept the four-city open world, ten missions, side missions, three endings, dense traffic, advanced police simulation, multiplayer, DLC and additional countries deferred.
- Identified UE5 5.9 as the first editor candidate to test and Blender 5.2 LTS as the conservative asset-tool candidate, not as installed/verified versions.

### Checks and blockers
- Inspected GitHub `main` at `b7aedaf595d4de695dabf7308f5bf1088d2a72ce`, the full repository tree, latest production log, README, roadmap, UE5 feasibility gate, reset decision and test strategy.
- Fresh official web lookup on 24 Dec 2026 confirmed Epic announced UE 5.9 on 10 Dec 2026; Epic's published UE5.9 guidance recommends 32 GB system RAM. Blender's official release page lists 5.3 as current stable and 5.2 LTS as maintained through July 2028.
- Blender Bridge connectivity probe failed before reaching the receiving Desktop/Blender runtime: account trial/subscription access must be checked. No Blender scene or asset was touched.
- The last reported PC has 8 GB RAM; this is owner-reported and not freshly measured. It is materially below the UE5.9 32 GB recommendation. No UE5 editor, shader compilation, PIE test, FPS/RAM measurement or project reopen test was run.
- Replit was not inspected: it is a legacy web prototype and cannot satisfy the current UE5/Blender feasibility gates. Its Agent also requires an interactive turn to query, unavailable in this scheduled run.
- No UE5 project, Blender asset, Blender-to-Unreal import, game build, Windows installer or release acceptance test was produced.
- Documentation review only; no automated UE5 test suite exists yet and no build was triggered by this documentation-only change.

### Next required action
1. Run `Tools/Collect-UE5-Feasibility.ps1` on the Windows development PC and share the generated inventory.
2. Complete the documented Third Person template test: editor version, two successful opens, 10-minute PIE, RAM peak, FPS/resolution and crashes.
3. Resolve Blender Bridge account/trial access and repeat its read-only readiness check.
4. If the current PC cannot pass, use a capable alternate workstation before creating UE5 production content. Do not mask the 8 GB RAM risk with documentation or prototype CI.


## 2026-12-25 — Day 5: combined UE5 + Blender local inventory

**Status:** A read-only diagnostic increment is committed. No local Windows inventory or engine test was executed in this environment.

### Concrete change
- Extended `Tools/Collect-UE5-Feasibility.ps1` to detect Blender executables in common Program Files / LocalAppData install locations and PATH.
- The report now records discovered Blender executable paths and file-version metadata, without launching Blender or modifying the machine.
- Updated `Docs/UE5_FEASIBILITY_GATE.md` with the exact interpretation: detection is not proof of Blender Bridge readiness, scene access, or interchange.
- Updated the roadmap's immediate owner action to collect UE5 and Blender installation inventory together, then perform the manual UE5 Third Person gate.
- Kept the one-district / one-mission / 17 Dec 2027 scope unchanged.

### Current public information checked
- Epic announced Unreal Engine 5.9 on 10 Dec 2026; the official UE5.9 hardware page recommends 32 GB system RAM and 8 GB+ graphics memory.
- Blender's official download page lists 5.3.0 stable (10 Nov 2026); Blender 5.2.5 LTS was updated 24 Nov 2026 and the 5.2 LTS line is supported through July 2028.
- 5.2 LTS remains the conservative candidate for this project; neither Blender version is confirmed installed.

### Checks and blockers
- Re-inspected the canonical `main` head, latest production log, README, roadmap, feasibility gate and inventory script before editing.
- Reviewed the PowerShell insertion for read-only behavior; the new detection only checks executable paths and file metadata. It was not run because this environment has no access to the user's Windows PC.
- Blender Bridge setup probe was attempted again but returned the account trial/subscription access requirement before any receiving Desktop/Blender runtime was reached. No scene was inspected or modified.
- No local UE5 editor launch, shader compilation, Third Person Play-in-Editor test, FPS/RAM measurement, Blender launch, FBX/GLB export/import, game build or Windows installer was run.
- Replit was not inspected: it is a legacy web prototype and cannot satisfy the active UE5/Blender feasibility gate.

### Next required action
Run `Tools/Collect-UE5-Feasibility.ps1` from the downloaded Tools directory on the Windows development PC and share `KHAOS-UE5-inventory.md`. Then complete the manual 10-minute Third Person PIE and close/reopen test. Resolve Blender Bridge account access separately; only after the receiving Desktop + Blender connection is genuinely ready should the first original test prop be created and imported into UE5.

No UE5 project, Blender asset, Blender-to-Unreal integration, game build or Windows installer is claimed by this increment.


## 2026-12-26 — Day 9: refresh Blender LTS candidate against current official builds
**Status:** Version-selection documentation updated; local Blender/UE5 feasibility remains blocked and unmeasured.

### Concrete change
- Refreshed the recommended Blender candidate from the older 5.2.5 reference to **Blender 5.2.6 Stable (5.2 LTS line)** after checking the official Blender build index on 26 Dec 2026.
- Updated README, one-year roadmap and UE5 feasibility gate so the version recommendation is consistent.
- Kept Unreal Engine 5.9 as a candidate only; no version is declared installed or production-locked.

### Checks and blockers
- Re-read the canonical `main` head, README, roadmap, feasibility gate, inventory script and production log before this update.
- Verified that Blender's official build index listed **5.2.6 Stable for Windows x64** on 26 Dec 2026. This is a public version listing, not a local installation or compatibility test.
- Rechecked Blender Bridge Desktop status; the account service still requires the user to open Blender Bridge account settings and check trial/subscription. No Blender connection, scene, model or export was performed.
- No Windows development PC, PowerShell runtime, Unreal Editor or local Blender process is exposed in this run. The inventory script, Third Person template, 10-minute PIE, close/reopen, Blender export/import, game tests and Windows build were not run.
- No Replit inspection was needed: the next gate remains the native UE5 workstation feasibility check, and Replit is not the production source of truth.

### Next owner action
1. On the Windows development PC, run `Tools/Collect-UE5-Feasibility.ps1` and share `KHAOS-UE5-inventory.md`.
2. Run the documented UE5 Third Person template twice and complete the 10-minute PIE test, recording exact UE version, peak RAM, FPS/resolution and failures.
3. Separately open Blender Bridge account settings and resolve trial/subscription access; only then rerun the read-only setup check.
4. Do not start district asset production until the UE5 feasibility and Blender interchange gates are demonstrated.


## 2026-12-27 — Rendering strategy locked to the reported GPU's real feature limits
**Status:** One production design decision documented and committed. No Unreal project, scene, asset or build was created in this increment.

### Concrete change
- Added `Docs/RENDERING_BUDGET.md` with a compact-scene visual strategy, hardware constraints, performance gates and asset rules.
- Updated README and roadmap to use an authored cinematic look rather than assuming Lumen or indiscriminate Ultra settings.
- Explicitly recorded that Epic's UE5.9 rendering table lists RX 6000-series or newer for Lumen GI/reflections. The last reported RX 580 is below that feature requirement.
- Set a provisional direction: conventional rasterization, authored/baked lighting, limited dynamic shadows, high-quality materials, decals, atmospheric depth, instancing/LOD and selective post-processing.
- Kept the one-district / one-mission / 17 Dec 2027 scope unchanged. Existing Three.js/Electron prototype remains reference-only.

### Checks and blockers
- Re-read the canonical README, roadmap, latest production log, rendering source prototype and main branch head before making this decision.
- Fresh official web lookup on 27 Dec 2026 confirmed UE5.9 hardware recommendations (32 GB RAM) and the Lumen GPU requirement (RX 6000-series or newer). Blender's official build index lists Blender 5.2.6 Stable Windows x64 on 27 Dec 2026.
- Confirmed current `main` before commit: `77e0e1877bdc904ab88886d98b254239483a0804`.
- Blender Bridge readiness check failed before reaching Desktop/Blender: the account service requests trial/subscription setup. No scene was accessed.
- Replit Agent inspection could not be completed in this non-interactive run because the connector requested user input; no Replit changes were made.
- No local UE5 editor, PIE session, Blender runtime, asset export/import, FPS/RAM/VRAM profiling, automated engine test, Windows build or installer was run.
- Documentation consistency and official-source URLs are the checks performed; this is not visual or runtime validation.

### Next required action
1. Run `Tools/Collect-UE5-Feasibility.ps1` on the Windows development PC and share the generated inventory.
2. Complete the documented 10-minute UE5 Third Person PIE test.
3. Resolve Blender Bridge account access and verify Desktop/Blender connectivity.
4. Only after the environment gate passes, create the first original district hero prop and one UE5 lighting/material test corner; capture performance before scaling the art pass.

No UE5 project, Blender asset, Blender-to-Unreal integration, gameplay build or Windows installer is claimed by this increment.


## 2026-12-28 — Day 6: prevent false VRAM readings in the workstation gate

**Status:** Read-only inventory reporting fix committed. The actual Windows inventory and UE5 runtime gate remain unexecuted.

### Concrete change
- Corrected `Tools/Collect-UE5-Feasibility.ps1` so it no longer presents the 32-bit `Win32_VideoController.AdapterRAM` ceiling as an exact VRAM amount.
- Values at the WMI ceiling are now reported as “4 GB or more” with an instruction to verify using Task Manager or `dxdiag`.
- Updated the feasibility gate and roadmap with the same interpretation. This prevents a false 4 GB conclusion for GPUs that have more dedicated memory.

### Current public information checked
- Epic's official Unreal Engine 5.9 announcement is dated 10 Dec 2026; it describes expanded editor Python APIs and Unreal MCP, with some workflows/features marked experimental. These are not a substitute for the local editor feasibility test.
- Blender's 5.2.6 LTS maintenance release is listed on 15 Dec 2026. Version listings do not prove local installation or Blender Bridge compatibility.

### Checks and blockers
- Re-inspected the current `main` head, latest production log, roadmap, feasibility gate and inventory script before editing.
- Confirmed the source transformation only changes how the WMI VRAM field is interpreted; no system settings are changed and no application is launched.
- Performed a static source check that the new branch handles the 32-bit maximum and directs the owner to independent verification. PowerShell was not available here, so the script was not executed on Windows.
- Blender Bridge readiness check again returned the account trial/subscription setup requirement before a Desktop/Blender connection could be tested. No scene or asset was accessed.
- Replit was not inspected: it is not the UE5 production environment and its connector requires an interactive user-input turn in this non-interactive run.
- No UE5 editor, PIE session, Blender runtime, asset import, gameplay build, Windows installer or performance test was run.

### Next required action
1. Run the updated inventory script on the Windows development PC.
2. If WMI reports a 4 GB ceiling, verify dedicated VRAM in Task Manager or `dxdiag` and include that evidence in the inventory.
3. Complete the documented UE5 Third Person two-open / 10-minute PIE test.
4. Resolve Blender Bridge trial/subscription access before attempting a real Blender-to-Unreal test asset.

No UE5 project, Blender asset, game build or installer is claimed by this increment.


## 2026-12-29 — Day 7: verify the Blender LTS Windows build listing

**Status:** Production-tool version record refreshed from the official Blender build index. No local installation or engine/asset work is claimed.

### Concrete change
- Rechecked the official Blender build index on 29 Dec 2026 and confirmed a Blender **5.2.6 Stable Windows x64** build is listed with build identifier `7ff2de0bb2c1`.
- Updated README, roadmap and UE5 feasibility gate to record the exact current Windows x64 build listing and date.
- Retained Blender 5.2.6 LTS as the conservative tool candidate; did not switch to the newer feature-focused 5.3 line.
- Kept the locked one-district / one-main-mission / 17 Dec 2027 release scope unchanged.

### Checks and blockers
- Re-inspected the current `main` branch, README, roadmap, feasibility gate and latest production log before this update.
- Official build-index lookup on 29 Dec 2026 returned Blender 5.2.6 Stable for Windows x64, build `7ff2de0bb2c1`. The LTS milestone states support through July 2028.
- Blender Bridge readiness check was attempted; the service returned the account trial/subscription requirement before a Desktop/Blender runtime could be reached. No scene was inspected or modified.
- No local Windows inventory, Blender installation/launch, UE5 editor launch, Third Person PIE test, Blender-to-Unreal export/import, game build or Windows installer was run.
- Replit was not inspected because it is not the canonical production environment and cannot establish the UE5/Blender gates.

### Next required action
1. Run `Tools/Collect-UE5-Feasibility.ps1` on the Windows development PC and share `KHAOS-UE5-inventory.md`.
2. Complete the documented UE5 Third Person two-open / 10-minute PIE test, recording exact editor version, RAM peak, FPS/resolution and failures.
3. Resolve Blender Bridge account/trial access; only then verify the receiving Desktop/Blender connection and perform the first original test-prop export/import.

No Blender asset, Blender-to-Unreal integration, UE5 project, gameplay build or Windows installer is claimed by this increment.


## 2026-12-30 — Correct Blender production baseline against official release pages

**Status:** Tool-version record corrected in the canonical documents. No local installation or asset work is claimed.

### Concrete change
- Corrected the previous 29 Dec entry that called Blender 5.2.6 a stable Windows x64 LTS build and assigned it build identifier `7ff2de0bb2c1`. The official stable-release pages do not support that claim; it is explicitly withdrawn.
- Set Blender 5.2.5 LTS as the conservative production baseline. Blender 5.3.0 is the current feature release, published 10 Nov 2026; the 5.2 LTS line is supported through July 2028.
- Updated README, roadmap and the UE5 feasibility gate so the version decision is consistent and distinguishes the LTS baseline from the current feature release.

### Current public information checked
- Blender official Download page and Release Notes page checked on 30 Dec 2026: Blender 5.3.0 is current stable; Blender 5.2.5 is the latest listed 5.2 LTS maintenance version.
- Epic's official Unreal Engine 5.9 announcement checked again: UE 5.9 was released 10 Dec 2026.

### Checks and blockers
- Re-read the canonical main branch production log, roadmap, README and feasibility gate before editing.
- Blender Bridge readiness check was attempted; account service again requires trial/subscription setup before Desktop/Blender can be reached. No scene was accessed or changed.
- Static text consistency check performed on the four edited documents. No local Blender/Unreal executable, PowerShell session, UE5 PIE, export/import, game build or installer was available or run.
- No new CI run or Windows artifact is claimed.

### Next required action
1. Run the existing Windows inventory script and the documented UE5 Third Person / 10-minute PIE feasibility test on the development PC.
2. Install Blender 5.2.5 LTS only if the local toolchain check confirms it is compatible with the user's Desktop/Bridge setup; otherwise record the exact compatible version.
3. Do not start production asset creation until UE5 runtime feasibility and a real Blender-to-Unreal interchange test pass.

No UE5 project, Blender asset, game build or installer is claimed by this increment.


## 2026-12-31 — Prototype/production-stack boundary audit

**Status:** Repository audit completed and the current prototype/production boundary is now explicitly recorded. No Unreal Engine project or new executable was created.

### Concrete change
- Audited the latest `main` tree, this production log, roadmap, feasibility gate, Electron package manifest, smoke-test script and Windows workflow.
- Confirmed the existing `Prototype/` application is still Three.js + Electron (package version 0.4.0), not an Unreal Engine project. It remains a prototype/build artifact and must not be described as the UE5 production game.
- Confirmed the Windows workflow runs the prototype smoke checks and packages an Electron/NSIS installer; it does not compile or package UE5.
- Confirmed the latest successful Windows workflow is run #33, commit `b7aedaf595d4de695dabf7308f5bf1088d2a72ce`, completed 23 Dec 2026. No newer run was present in the Actions listing during this audit. Its success is evidence for that prototype source revision only, not for the current documentation head or UE5 production readiness.
- Preserved the locked first-release scope: one compact district, one complete mission, Kian Farzan and essential NPCs, core third-person/interactions/objectives/save/UI/audio. Driving remains optional; the four-city/open-world and other deferred features remain out of release one.

### Checks and blockers
- Read the current `main` production log, roadmap and feasibility gate, then inspected `Prototype/package.json`, `Prototype/scripts/smoke-test.mjs`, and `.github/workflows/windows-build.yml`.
- Confirmed the repository's latest main commit before this update was `7ca88ee885e51840972dd370f808668c52f576af` (30 Dec 2026).
- Official current-source check: Epic announced UE 5.9 on 10 Dec 2026; Blender's official release page lists 5.2.5 LTS (24 Nov 2026) and Blender 5.3.0 (10 Nov 2026). The project retains 5.2.5 LTS as a conservative candidate, not an installed/verified dependency.
- Blender Bridge readiness probe remains blocked by the account trial/subscription setup requirement. No local Blender/UE editor or Windows runtime is available in this run.
- No new source-code test, UE5 test, Windows build, installer or gameplay session was executed. The last known Windows workflow result is the historical run above.

### Next required action
1. On the Windows development PC, run the UE5 inventory script and the documented Third Person / 10-minute PIE gate; attach the generated inventory and measured results to the project.
2. Complete Blender Bridge account setup and verify Desktop/Blender connectivity, then perform one original Blender-to-UE5 test-prop round trip.
3. Keep the Electron prototype clearly labeled as prototype-only until a real UE5 project is opened and committed. Do not treat its installer as the UE5 first-release build.

No new game feature, UE5 project, Blender asset, UE5 build or installer is claimed by this increment.

## 2027-01-01 — Correct latest owner-reported RAM in feasibility baseline

**Status:** Documentation correction committed. The actual UE5 runtime gate remains BLOCKED; no engine or asset work is claimed.

### Concrete change
- Corrected the current workstation baseline from 8 GB to **16 GB DDR4**, reflecting the owner's latest reported RAM upgrade. The older 8 GB figures remain in earlier dated log entries as historical records.
- Updated README, roadmap and the UE5 feasibility gate to distinguish the latest owner-reported 16 GB from a freshly measured inventory.
- Reaffirmed that 16 GB is still below Epic's 32 GB UE5.9 recommendation; this correction reduces the severity of the RAM gap but does not pass the feasibility gate.

### Current public information checked
- Epic's official Unreal Engine 5.9 announcement, dated 10 Dec 2026, remains the current candidate-version reference. UE 5.9 adds expanded Python editor APIs and experimental Unreal MCP/Canvas workflows; none of those features removes the need to run the editor locally. https://www.unrealengine.com/news/unreal-engine-5-9-is-now-available

### Checks and blockers
- Re-read the canonical main production log, README, roadmap and feasibility gate before editing.
- Blender Bridge check and computer listing both failed before reaching the local Desktop/Blender runtime because the account service requires trial/subscription setup. No Blender scene was accessed or changed.
- Replit inspection was not attempted: this increment corrects the native workstation feasibility record, and Replit cannot establish UE5 editor/PIE readiness. The Replit connector requires interactive input and is not suitable for this non-interactive run.
- No fresh Windows inventory, PowerShell execution, UE5 editor launch, shader compilation, Third Person PIE session, RAM/FPS measurement, Blender interchange, automated game test, build or installer was run.
- Static text checks: verified the updated current hardware baseline says 16 GB and explicitly labels it owner-reported/not freshly measured; verified historical 8 GB entries remain unchanged.

### Next required action
Run Tools/Collect-UE5-Feasibility.ps1 on the Windows development PC, attach the generated inventory, then perform the documented UE5 Third Person two-open / 10-minute PIE test and record exact UE version, peak RAM, FPS/resolution and failures. Resolve Blender Bridge account access before attempting the first Blender-to-UE5 test-prop round trip.

No UE5 project, Blender asset, game build or Windows installer is claimed by this increment.


## 2027-01-02 — Refresh Blender stable baseline and remove stale workstation figures

**Status:** Canonical documentation corrected from a fresh official build-index lookup. UE5 and Blender runtime gates remain blocked; no engine or asset work is claimed.

### Concrete change
- Refreshed README, roadmap and feasibility gate to record Blender 5.2.6 LTS as the conservative candidate. The official Blender build index currently lists 5.2.6 Stable for Windows x64 (reference `7ff2de0bb2c1`) and also lists Blender 5.3.1 Stable.
- Corrected the feasibility gate's current hardware table and immediate warning from the superseded 8 GB RAM figure to the latest owner-reported 16 GB DDR4 (not freshly measured). Retained older 8 GB statements as historical records.
- Kept Unreal Engine 5.9 as the first editor candidate to test. No production engine version is locked until the actual editor and Third Person template pass locally.
- Preserved the one-district / one-main-mission / 17 Dec 2027 scope and all explicit deferrals.

### Current public information checked
- Epic's official Unreal Engine 5.9 announcement confirms the release date as 10 Dec 2026: https://www.unrealengine.com/news/unreal-engine-5-9-is-now-available
- Blender's official build index checked 2 Jan 2027 lists Blender 5.2.6 Stable Windows x64 and Blender 5.3.1 Stable Windows x64: https://builder.blender.org/download/daily/
- The 5.2.6 stable listing now explicitly appears in the current index, correcting the earlier 30 Dec note that withdrew that listing. This is a public version listing only, not local installation or compatibility evidence.

### Checks and blockers
- Re-read the current production log, README, roadmap and UE5 feasibility gate before editing.
- GitHub updated the following files on `main`:
  - README: commit `26ed7d27c0630e567dc9004386c2a7f976fda555`
  - ROADMAP: commit `46dceac7ea5487c5c1883208d3f5ad19e5e8d650`
  - UE5 feasibility gate: commit `5c5cb9b318c00d92f1aa3ca63edfce1e017c37be`
- Blender Bridge connection and computer-list checks both failed before reaching the local Desktop/Blender runtime; the account service requires trial/subscription setup. No Blender scene was accessed or changed.
- No Windows inventory, PowerShell execution, UE5 editor launch, shader compilation, Third Person PIE session, RAM/FPS measurement, Blender interchange, automated game test, game build or installer was run.
- Static review verified the current feasibility table now says 16 GB owner-reported and retains the explicit 32 GB recommendation risk. Historical 8 GB log entries remain intact.
- Replit was not inspected because it cannot establish the native UE5/Blender feasibility gates and no prototype work was needed for this documentation correction.

### Next required action
Run `Tools/Collect-UE5-Feasibility.ps1` on the Windows development PC, attach the generated inventory, then perform the documented UE5 Third Person two-open / 10-minute PIE test and record exact UE version, peak RAM, FPS/resolution and failures. Resolve Blender Bridge account access before attempting the first Blender-to-UE5 test-prop round trip.

No UE5 project, Blender asset, Blender-to-Unreal integration, gameplay build or Windows installer is claimed by this increment.
