# KHAOS Technical Architecture
**Target engine:** Unreal Engine 5  
**Content authoring:** Blender  
**Target:** Windows PC, single-player

## 1. Architecture principles
- Prefer modular systems with explicit ownership and testable interfaces.
- Keep gameplay data separate from level-specific content.
- Stream world regions; never load the imagined entire country at once.
- Use data assets/tables for tuning missions, vehicles, NPC archetypes and localization.
- Keep source assets, exports and runtime assets traceable.
- Profile before optimizing and before enabling expensive rendering features globally.

## 2. Suggested Unreal modules
- **GameInstance / Save subsystem:** global session, profile and save orchestration.
- **World/Region subsystem:** region streaming, time, weather and world-state ownership.
- **Mission subsystem:** mission graph, objective state, branching flags and checkpoints.
- **Player character:** movement, camera, interaction and context actions.
- **Vehicle framework:** handling data, enter/exit, damage state, audio hooks and tuning.
- **NPC framework:** archetypes, schedules, perception and simulation tiers.
- **Traffic subsystem:** lane/path data, intersections, vehicle spawning and density controls.
- **Police response subsystem:** witness reports, alert state, search and pursuit state machine.
- **Dialogue subsystem:** localized lines, speaker metadata, conditions and consequences.
- **UI subsystem:** HUD, map, menus, subtitles and accessibility.
- **Audio subsystem:** ambience zones, dialogue, vehicle audio, music states and mix snapshots.
- **Telemetry/debug subsystem:** mission events, performance counters and reproducible bug reports.

## 3. Mission data model
Each mission should define:
- Stable mission ID and localized title/summary.
- Preconditions and unlock conditions.
- Ordered or branching objectives.
- Checkpoints and failure/retry behavior.
- Actors, locations and required assets.
- Dialogue references and subtitles.
- Choice flags and consequences.
- Completion rewards and next-mission links.
- Automated smoke-test steps.

Mission logic should not be hard-coded into a single level blueprint. Use data-driven definitions and small reusable objective components.

## 4. Vehicle data model
Each vehicle archetype should expose tunable data:
- Mass and center of mass.
- Engine torque/acceleration curve.
- Gear ratios and shift behavior.
- Steering response and speed sensitivity.
- Brake strength and handbrake response.
- Tire grip and suspension.
- Damage thresholds and resulting handling penalties.
- Audio event references.
- Visual mesh, collision mesh and LODs.

Start with one sedan and a controlled test course. Do not build a fleet before the handling model is accepted.

## 5. NPC simulation tiers
- **Tier 0 — Near:** full navigation, perception, interactions and animation.
- **Tier 1 — Mid:** simplified movement and schedule transitions.
- **Tier 2 — Far:** low-cost representation or aggregated traffic/crowd data.
- **Tier 3 — Unloaded:** persist only required story/world state.

Use deterministic seeds where practical so bugs can be reproduced.

## 6. World partition and geography
- Build authored regions as separate streaming cells or region packages.
- Use original layouts informed by lawful geographic research.
- Avoid Google Maps tiles, Street View imagery and Google-derived geometry.
- If OpenStreetMap data is used, comply with ODbL and attribution requirements; verify the exact dataset and derived-work obligations before shipping.
- Store coordinates, source provenance and attribution with imported datasets.
- Landmark-inspired structures must be modeled as original assets and checked for applicable rights.

## 7. Blender → Unreal pipeline
- Maintain clean object names, real-world scale, applied transforms and sensible origins.
- Separate render meshes and collision meshes.
- Use consistent material slots and texture naming.
- Export FBX or glTF/GLB according to asset type and tested import behavior.
- Preserve editable .blend source files outside the packaged game.
- Validate normals, tangents, UVs, collision, LODs and texture budgets in Unreal.
- Keep an asset manifest linking each runtime asset to its source file and license.

## 8. Source control and large files
- Git stores code, config, docs, small metadata and automation.
- Use Git LFS or a dedicated object store for large binary assets and source art.
- Do not commit credentials, private tokens, user data or generated build artifacts.
- Keep Unreal-generated folders (for example Intermediate, Saved, DerivedDataCache and local build output) out of source control unless a specific workflow requires otherwise.
- Every release candidate should be traceable to a commit and build environment.

## 9. Performance budgets
Budgets are provisional until hardware is chosen:
- Define minimum and recommended PC specs before the vertical slice.
- Track frame time, GPU time, CPU time, memory, streaming hitches and load times.
- Set separate budgets for city center, traffic-heavy scenes and interior spaces.
- Scale NPC count, shadow quality, view distance, texture resolution and effects by graphics preset.
- Avoid treating Nanite or Lumen as mandatory if the minimum hardware cannot sustain them.

## 10. Testability
Every subsystem should expose:
- A repeatable test map or scenario.
- A debug view or state inspection method.
- Clear pass/fail criteria.
- A short regression checklist.
- Logs that identify mission, region, build and relevant state.

## 11. Initial project folders
Suggested Unreal content layout:
- Content/KHAOS/Core
- Content/KHAOS/Characters
- Content/KHAOS/Vehicles
- Content/KHAOS/World/Regions
- Content/KHAOS/Missions
- Content/KHAOS/AI
- Content/KHAOS/UI
- Content/KHAOS/Audio
- Content/KHAOS/Materials
- Content/KHAOS/FX
- Content/KHAOS/Tests

The exact folder structure should be created in the Unreal project and committed only after the project opens and the team validates it.
