# KHAOS Production Reset — 21 December 2026

## Decision
The production target is a one-year standalone indie action-adventure chapter with a target date of 17 December 2027. The production stack is Unreal Engine 5 + Blender. GitHub `main` remains the canonical source of truth.

## Locked first-release scope
One compact authored Iranian-inspired district; one complete main mission; Kian Farzan; a small essential NPC cast; basic third-person movement/camera; interaction; objective tracking; checkpoint/save; UI; and audio. Driving is optional and is cut if it threatens the schedule.

## Explicitly deferred
Four-city open world; ten missions; side missions; three endings; dense traffic; advanced police simulation; multiplayer; DLC; and additional countries.

## Repository disposition
- `Prototype/` is the existing Three.js/Electron reference prototype. Preserve it as reference material; it is not the UE5 production project.
- Do not label its Windows artifact as the final KHAOS release.
- The UE5 feasibility gate is currently blocked until a local Third Person template test is recorded.
- Blender Bridge is currently blocked by account trial/subscription setup. No Blender operation or asset is claimed.
- Replit is not the canonical source of truth and cannot replace the UE5/Blender gates.

## Immediate next gate
On a machine with UE5 installed, record the exact UE5 version; open the Third Person template twice; run Play-in-Editor for 10 minutes; record RAM peak, FPS, crashes and driver resets. Resolve Blender Bridge account access, then create one original test prop in Blender and verify its export/import in UE5. Do not start district production before the feasibility gate passes or a viable alternate workstation is identified.

## Acceptance criteria
The release must open and package reproducibly; complete and replay the mission; pass movement/camera/interaction/NPC/objective/save-load/UI/audio checks; meet a measured performance budget; survive a documented 10-minute play session; pass asset provenance review; and install/launch from a standalone Windows installer on a clean machine.

A successful documentation commit or prototype CI run is not proof of any UE5, Blender, gameplay or release acceptance criterion.
