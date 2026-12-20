# KHAOS: Frontlines of Iran
## BLACKLINE IRAN: THE LAST ROUTE

KHAOS is an original single-player action-adventure project. The first deliverable is a compact, cinematic Windows game prototype.

## Current production decision — 20 Dec 2026
**Seven-day target: 27 December 2026.** The user has explicitly reset the immediate target to a maximum of one week and selected:
- Windows desktop application with a standalone installer target.
- Realistic, cinematic visual direction.
- No Unreal Engine and no Godot.
- One small Iranian-inspired fictional district, one short mission, Kian Farzan and only essential interactions.
- Driving, open world, extra cities, multiplayer and side content are cut from this build.

### Technology
- Three.js for real-time 3D rendering.
- Electron for the Windows desktop shell and installer packaging.
- Vite for bundling local renderer assets.
- Blender is an optional content-authoring tool; its Bridge connection is not yet verified.
- GitHub main is the canonical source of truth.

### Prototype status
Prototype/ now contains the first desktop/Three.js scaffold, a procedural graybox district, a controllable third-person proxy character, a signal objective and a minimal cinematic HUD. This is an early blockout, not final realistic art. No Windows EXE or installer has been built or tested yet.

### Run locally
From Prototype/:
```powershell
npm install
npm start
```

Build the Windows installer on a Windows machine:
```powershell
npm install
npm run dist:win
```
The installer output is expected under Prototype/release/ after a successful build. Do not treat this expected path as an existing artifact.

### Canon and licensing
- Protagonist: Kian Farzan.
- Fictional mystery: the disappearance of his father, Reza Farzan.
- Fictional network: BLACKLINE.
- Use original, procedural or properly licensed assets only. Record provenance.
- Do not use Google Maps tiles, Street View or Google-derived geometry.
