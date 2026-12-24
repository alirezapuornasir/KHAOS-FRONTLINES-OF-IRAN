# KHAOS Production Stack Reconciliation — 24 December 2026

## Decision
The current production instruction explicitly specifies Unreal Engine 5 + Blender for the one-year first-release chapter, with a target date of 17 December 2027. This record supersedes the 23 Dec 2026 standalone Three.js/Electron runtime decision. GitHub `main` remains the canonical source of truth.

## Locked first-release scope
One compact authored Iranian-inspired district; one complete main mission; Kian Farzan; a small essential NPC cast; basic third-person movement/camera; interaction; objective tracking; checkpoint/save; UI; and audio. Driving is optional and must be cut if it threatens the schedule.

## Explicitly deferred
Four-city open world; ten missions; side missions; three endings; dense traffic; advanced police simulation; multiplayer; DLC; and additional countries.

## Repository disposition
- The existing `Prototype/` Three.js/Electron application remains reference material only; it is not the production UE5 project or final release.
- The UE5 feasibility gate remains blocked pending a local Third Person template launch, a 10-minute Play-in-Editor run and a close/reopen test.
- Blender Bridge is blocked by an account trial/subscription setup requirement. No Blender scene or asset is claimed.
- Last owner-reported PC specs are i5-7500, RX 580 8 GB and 8 GB RAM; not freshly measured. UE5.9 vendor guidance recommends 32 GB RAM, so workstation feasibility is a serious blocker.
- Replit is not the canonical source of truth and is not a substitute for either gate.

## Immediate next gate
Run `Tools/Collect-UE5-Feasibility.ps1` on Windows and complete the manual UE5 Third Person test. Resolve Blender Bridge account access. Only after both are viable should the first original Blender prop be authored, exported and imported into UE5.

## Acceptance criteria
The release must open and package reproducibly; complete and replay the mission; pass movement/camera/interaction/NPC/objective/save-load/UI/audio checks; meet a measured performance budget; survive a documented 10-minute play session; pass asset provenance review; and install/launch from a standalone Windows installer on a clean machine.

A documentation commit or legacy Electron CI run is not proof of any UE5, Blender, gameplay or release acceptance criterion.
