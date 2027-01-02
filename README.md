# KHAOS: Frontlines of Iran
## BLACKLINE IRAN: THE LAST ROUTE

KHAOS is an original single-player action-adventure game. The first release is a compact, polished, standalone chapter—not an open-world service game.

## Current production decision — 27 December 2026

- **Release target:** 17 December 2027 (aggressive one-year target; not a guarantee).
- **Production stack:** Unreal Engine 5 + Blender. GitHub `main` is the canonical source of truth.
- **Production project:** the UE5 project and Blender source assets are not yet present. The existing `Prototype/` Three.js/Electron app is retained as reference material only; its installer is not the final release.
- **First-release scope:** one compact authored Iranian-inspired district; one complete main mission; protagonist Kian Farzan; a small essential NPC cast; basic third-person movement/camera; interaction; objective tracking; checkpoint/save; UI; and original or properly licensed audio.
- **Driving:** optional only if a minimal prototype does not threaten the chapter schedule; otherwise cut it.
- **Explicitly deferred:** four-city open world, ten missions, side missions, three endings, dense traffic, advanced police simulation, multiplayer, DLC and additional countries.
- **Version candidates:** Unreal Engine 5.9 is the first editor candidate to test; Blender 5.2.6 LTS is the conservative asset-authoring candidate; the official build index lists a Stable Windows x64 build (reference `7ff2de0bb2c1`) on 2 Jan 2027. Blender 5.3.1 is also listed as Stable, but the project retains the 5.2 LTS line as the conservative baseline. Neither version is confirmed installed or Bridge-compatible on the development PC. Neither is confirmed installed or working on the development PC.

## Visual target and hardware-aware rendering

The visual target is a compact, cinematic Iranian-inspired district with strong art direction, dense authored detail, convincing materials, atmospheric lighting and polished composition—not an unmeasured promise of photorealism.

The reported target PC (i5-7500, RX 580 8 GB, 16 GB system RAM (latest owner-reported update; not freshly measured)) is unverified and is a severe risk. Epic's UE5.9 documentation recommends 32 GB RAM; the latest owner-reported system RAM is 16 GB (updated 1 Jan 2027, not independently measured), its Lumen GI/reflections requirements list RX 6000-series or newer, so the reported RX 580 must not be treated as a Lumen-capable target. Until hardware is remeasured, the provisional renderer direction is conventional rasterization, authored/baked lighting, carefully budgeted dynamic shadows, high-quality material work and selective post-processing. See `Docs/RENDERING_BUDGET.md`. This is a design constraint, not proof the editor runs acceptably.

## Production status

The canonical production stack is UE5 + Blender. No UE5 project, production .blend asset, Blender-to-Unreal import, Unreal build or final installer has been created or verified yet. `Prototype/` is a legacy Three.js/Electron reference prototype only; `Prototype/START-KHAOS.cmd` is not the production launcher.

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
