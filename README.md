# KHAOS: Frontlines of Iran
## BLACKLINE IRAN: THE LAST ROUTE

KHAOS is an original single-player action-adventure game. The first release is a compact, polished, standalone chapter—not an open-world service game.

## Current production decision — 24 December 2026

- **Release target:** 17 December 2027 (aggressive one-year target; not a guarantee).
- **Production stack:** Unreal Engine 5 + Blender. GitHub `main` is the canonical source of truth.
- **Production project:** the UE5 project and Blender source assets are not yet present. The existing `Prototype/` Three.js/Electron app is retained as reference material only; its installer is not the final release.
- **First-release scope:** one compact authored Iranian-inspired district; one complete main mission; protagonist Kian Farzan; a small essential NPC cast; basic third-person movement/camera; interaction; objective tracking; checkpoint/save; UI; and original or properly licensed audio.
- **Driving:** optional only if a minimal prototype does not threaten the chapter schedule; otherwise cut it.
- **Explicitly deferred:** four-city open world, ten missions, side missions, three endings, dense traffic, advanced police simulation, multiplayer, DLC and additional countries.
- **Version candidates:** Unreal Engine 5.9 is the first editor candidate to test; Blender 5.2.6 (5.2 LTS line) is the conservative asset-authoring candidate. Neither is confirmed installed or working on the development PC.

## Rendering and physics direction

The production game is intended to be authored and packaged in Unreal Engine 5, with original environment and prop assets created in Blender and imported through a documented FBX/glTF pipeline. Keep rendering and asset complexity inside the measured target-PC budget. Do not claim Nanite/Lumen or other expensive features are viable until the actual editor and packaged build are profiled.

## Production status

The canonical production stack is UE5 + Blender. No UE5 project, production .blend asset, Blender-to-Unreal import, Unreal build or final installer has been created or verified yet. `Prototype/` is a legacy Three.js/Electron reference prototype only; `Prototype/START-KHAOS.cmd` is not the production launcher.

The last owner-reported development PC is Intel i5-7500, Radeon RX 580 8 GB and 8 GB system RAM. This configuration has not been freshly measured and is a severe risk for running UE5 and Blender together; Epic's current UE5.9 guidance recommends 32 GB RAM. Do not start production content until the local feasibility gate passes or a more capable workstation is identified.

## Production gates

1. On the Windows development PC, record installed RAM, GPU/driver, storage and whether the exact UE5 editor launches.
2. Open a UE5 Third Person template twice and run Play-in-Editor for 10 minutes; record RAM peak, FPS, crashes and driver resets.
3. Resolve Blender Bridge account access and verify the Desktop + Blender connection; create one original test prop only after readiness passes.
4. Export the prop with documented scale, transforms, normals, materials and license/provenance; import it into UE5 and verify appearance.
5. Establish the minimal UE5 project structure, then graybox the single district and implement the core chapter loop.
6. Verify movement, camera, collision, mission progression, NPC interaction and checkpoint/save/load.
7. Complete UI, original/licensed audio and visual polish within a measured performance budget.
8. Build and verify a standalone Windows x64 installer; record workflow run, artifact, SHA-256, install/launch and gameplay evidence.

A successful documentation commit or legacy prototype CI run is not proof of any UE5, Blender, gameplay or release acceptance criterion.

## Canon and asset rules

- Protagonist: Kian Farzan.
- Fictional mystery: the disappearance of his father, Reza Farzan.
- Fictional network: BLACKLINE.
- Use original, procedural or properly licensed assets only; record source, author, license, modifications and import settings.
- Do not use Google Maps tiles, Street View or Google-derived geometry.
- GitHub `main` is the canonical record for source, decisions, provenance and production logs.
