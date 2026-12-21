# KHAOS: Frontlines of Iran
## BLACKLINE IRAN: THE LAST ROUTE

KHAOS is an original single-player action-adventure game. The first release is a small, polished, standalone chapter—not an open-world service game.

## Authoritative production decision — 21 December 2026

- **Release target:** 17 December 2027 (one-year target; not a guarantee).
- **Production stack:** Unreal Engine 5 + Blender.
- **Source of truth:** this GitHub repository, default branch `main`.
- **First-release scope:** one compact authored Iranian-inspired district; one complete main mission; protagonist Kian Farzan; a small essential NPC cast; third-person movement and camera; interaction; objective tracking; checkpoint/save; UI; and original or properly licensed audio.
- **Driving:** optional only if a small prototype does not threaten the schedule. Cut it immediately if it consumes time needed by the core chapter.
- **Explicitly deferred:** four-city open world, ten missions, side missions, three endings, dense traffic, advanced police simulation, multiplayer, DLC and additional countries.

## Production status

The repository currently contains a Three.js/Electron Windows prototype under `Prototype/`. It is a useful interaction/mission reference and its CI packaging has succeeded, but it is **not the production Unreal project** and does not satisfy the first-release acceptance criteria. Do not silently treat its installer as the final KHAOS release.

The Unreal feasibility gate is blocked pending a local test on the development PC. The last reported hardware is i5-7500, RX 580 8 GB and 8 GB system RAM; 8 GB RAM is a serious risk for UE5 Editor. These are owner-reported specifications, not a fresh hardware measurement. Blender Bridge readiness is also blocked pending account/trial/subscription setup. No Unreal project, Blender asset pipeline or integrated UE5 build is claimed as completed.

## Production gates

1. Confirm a UE5 version and a development machine that can open and run the Third Person template for 10 minutes.
2. Establish the Blender-to-Unreal asset pipeline with one original test asset and documented provenance.
3. Create the minimal UE5 project and a single compact district graybox.
4. Implement and verify Kian's movement/camera, interaction, objective, mission completion, checkpoint/save, UI and audio.
5. Polish and optimize the complete chapter; run repeatable functional, performance and stability tests.
6. Produce and verify a standalone Windows build and installer on a clean Windows environment.

## Canon and asset rules

- Protagonist: Kian Farzan.
- Fictional mystery: the disappearance of his father, Reza Farzan.
- Fictional network: BLACKLINE.
- Use original, procedural or properly licensed assets only; record source, author, license, modifications and import settings.
- Do not use Google Maps tiles, Street View or Google-derived geometry.
- GitHub `main` is the canonical record for source, decisions, provenance and production logs.
