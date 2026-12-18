# KHAOS Technical Architecture
**Target engine:** Unreal Engine 5  
**Content authoring:** Blender  
**Target:** Windows PC, single-player  
**First-release deadline:** 17 Dec 2027

## 0. First-release architecture constraint
This compact architecture is authoritative for the one-year standalone chapter and overrides legacy plans below that describe a national open world or generalized simulation systems.

Build only what the single-district, single-mission release needs:
- One playable third-person character and camera.
- A small authored level/district.
- Interaction and objective state.
- One mission flow with checkpoints, save/load and completion/failure.
- A small essential NPC/dialogue set.
- Minimal UI and audio.
- Optional driving only after the complete on-foot loop works; remove it if it threatens schedule.

Do not implement world partition for multiple cities, generalized traffic, advanced police response, multiplayer, DLC systems, broad vehicle frameworks or large-scale NPC simulation for this release.

## 1. Architecture principles
- Prefer modular systems with explicit ownership and testable interfaces.
- Keep mission data separate from level-specific presentation.
- Favor a single compact authored level and simple reliable persistence.
- Keep source assets, exports and runtime assets traceable.
- Profile before enabling expensive rendering features globally.

## 2. Minimum Unreal gameplay systems
- **GameMode / PlayerController:** single-player chapter flow and input.
- **Player Character:** third-person movement, camera and interaction trace.
- **Mission component or subsystem:** objective state, activation, completion and failure.
- **Checkpoint/Save:** explicit checkpoint identifier and required player/mission state.
- **NPC interaction:** small set of authored dialogue/interactable actors.
- **UI:** objective, interaction prompt, subtitles, pause and result states.
- **Audio:** essential ambience, dialogue and feedback.

Keep mission logic out of a monolithic level Blueprint. Use small components and data assets where they simplify testing, not as architecture for hypothetical future content.

## 3. Mission data and testability
The mission should define a stable ID, localized title, preconditions, ordered objectives, checkpoint transitions, failure/retry behavior, required actors/assets, dialogue references and completion state. Each objective must have an observable pass/fail condition and a reproducible test path.

## 4. Blender → Unreal pipeline
- Maintain clean object names, real-world scale, applied transforms and sensible origins.
- Separate render meshes and collision meshes.
- Use consistent material slots and texture naming.
- Export FBX or GLB according to the asset type and a verified import test.
- Preserve editable .blend source files.
- Validate normals, UVs, collision, scale and texture budgets in Unreal.
- Keep an asset manifest linking each runtime asset to its source and license.

## 5. Source control and large files
- Git stores code, config, docs, small metadata and automation.
- Use Git LFS or a dedicated object store for large binary assets and source art.
- Do not commit credentials, private tokens, user data or generated build artifacts.
- Keep Unreal-generated folders (Intermediate, Saved, DerivedDataCache and local build output) out of source control unless a specific workflow requires otherwise.
- Every release candidate must be traceable to a commit and build environment.

## 6. Performance and hardware
The minimum and recommended PC specifications remain unverified. First prove that the development PC can open and run a minimal UE5 project. Measure CPU, GPU, memory, frame time and load behavior before choosing rendering features or setting the game's minimum requirements. Do not promise high-end rendering on unvalidated hardware.

## 7. Geography and asset provenance
Use original authored layouts informed by lawful cultural and geographic research. Do not use Google Maps tiles, Street View or Google-derived geometry. If OpenStreetMap data is used, comply with ODbL and attribution obligations and record the exact source and processing. Record author, source, license, modifications and intended use for every shipped asset.

## 8. Suggested project content layout
- Content/KHAOS/Core
- Content/KHAOS/Characters
- Content/KHAOS/World/FirstDistrict
- Content/KHAOS/Missions/Chapter01
- Content/KHAOS/Dialogue
- Content/KHAOS/UI
- Content/KHAOS/Audio
- Content/KHAOS/Materials
- Content/KHAOS/Tests

Create these folders in the actual Unreal project only after it exists, opens and the workflow is verified.
