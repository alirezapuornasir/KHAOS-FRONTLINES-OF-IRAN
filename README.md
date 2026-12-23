# KHAOS: Frontlines of Iran
## BLACKLINE IRAN: THE LAST ROUTE

KHAOS is an original single-player action-adventure game. The first release is a compact, polished, standalone chapter—not an open-world service game.

## Current production decision — 23 December 2026

- **Release target:** 17 December 2027 (aggressive one-year target; not a guarantee).
- **Runtime:** Three.js + WebGL renderer inside Electron, packaged for Windows x64.
- **Source of truth:** this GitHub repository, default branch `main`.
- **Command-line launch:** `Prototype/START-KHAOS.cmd` starts an installed or unpacked standalone build; if none is present, it offers the developer-mode fallback (Node.js + npm required).
- **No engine-editor dependency for players:** the packaged Windows application is intended to run without Unreal Engine, Blender, Replit, Node.js or a browser being separately installed. The .cmd file is a launcher, not the graphics/physics engine.
- **First-release scope:** one compact authored Iranian-inspired district; one complete main mission; protagonist Kian Farzan; a small essential NPC cast; third-person movement/camera; interaction; objective tracking; checkpoint/save; UI; and original or properly licensed audio.
- **Driving:** optional only if a minimal prototype does not threaten the chapter schedule; otherwise cut it.
- **Explicitly deferred:** four-city open world, ten missions, side missions, three endings, dense traffic, advanced police simulation, multiplayer, DLC and additional countries.

## Rendering and physics direction

The current prototype already uses Three.js with locally generated procedural materials and geometry. Continue this existing codebase; do not replace the project with another engine or scaffold.

The visual target is a strong cinematic result within the actual Windows hardware budget—not an unsupported promise of maximum/photorealistic graphics. Improve PBR-style materials, lighting, shadows, tone mapping, post-processing and scene detail incrementally, with Low/Medium/High presets and measured performance. Experimental Ultra settings must never be the default on the reported i5-7500 / RX 580 8 GB / 8 GB RAM machine until tested.

Physics improvements must be implemented and verified in the existing runtime: stable frame-rate-independent movement, gravity/jump, grounded checks, robust player-vs-world collision, camera obstruction and predictable interaction. Do not describe the current approximate collision resolver as a full rigid-body physics engine.

## Production status

`Prototype/` is the active Windows desktop prototype and the base for the standalone chapter. Existing code includes a procedural district, Kian blockout, third-person controls, mission progression, one NPC route/contact, local save/load, HUD/minimap, basic ambience and graphics presets. These are prototype systems; live gameplay, visual quality, save/load, stability and target-PC performance still require manual verification.

The new `Prototype/START-KHAOS.cmd` launcher searches common per-user/per-machine install paths and the unpacked Windows build. If no packaged executable exists, it attempts developer mode and therefore requires Node.js + npm. The final installed app itself must not require Node.js.

## Production gates

1. Run the existing Windows prototype on the target PC and record actual resolution, FPS, RAM use, GPU use, crashes and driver stability.
2. Verify movement, camera, collision, jump/grounding, mission progression, NPC interaction and save/load round trip.
3. Improve one visible rendering or physics system at a time; retain measured LOW/MED/HIGH presets and add any ULTRA profile only as an explicitly experimental option.
4. Complete and polish the single mission, district, essential NPC cast, UI and original/licensed audio.
5. Run a documented 10-minute stability test and fix blockers before adding optional content.
6. Build a Windows x64 installer, then verify install, launch, gameplay and uninstall/reinstall on a clean Windows environment. Record workflow run, artifact and SHA-256.

## Canon and asset rules

- Protagonist: Kian Farzan.
- Fictional mystery: the disappearance of his father, Reza Farzan.
- Fictional network: BLACKLINE.
- Use original, procedural or properly licensed assets only; record source, author, license, modifications and import settings.
- Do not use Google Maps tiles, Street View or Google-derived geometry.
- GitHub `main` is the canonical record for source, decisions, provenance and production logs.
