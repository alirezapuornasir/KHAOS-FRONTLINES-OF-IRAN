# KHAOS Production Roadmap
**Planning horizon:** 18 Dec 2026 – 17 Dec 2027 (12 months)  
**Target:** Windows PC, single-player, Unreal Engine 5  
**Release scope:** a small, polished standalone action-adventure chapter, not the originally imagined full open-world game. This is an aggressive target, not a guarantee; hardware and prototype results may force a revised date.

## One-year scope lock
The original four-city open world, ten main missions, side missions and three endings are not feasible for one solo creator in twelve months at high quality. They are deferred beyond this release.

The 2027 release target:
- One compact, authored district inspired by an Iranian city.
- One complete main mission with a beginning, middle and ending.
- Kian Farzan as protagonist, using a production-ready character solution.
- One drivable vehicle only if its prototype proves reliable; otherwise cut driving.
- A small essential NPC cast, limited interactions and one short dialogue sequence.
- Third-person movement/camera, interaction, objective tracking, checkpoint/save, pause/settings and win/fail states.
- Original or properly licensed assets/audio; no copied maps or branded vehicles.
- Persian first; English subtitles only if time permits.
- Stable Windows build and repeatable packaging checklist.

## Phase 0 — Feasibility and scope lock
**18 Dec 2026 – 15 Jan 2027**
- Verify that the development PC can open and run a minimal UE5 project.
- Lock the one-district/one-mission scope and defer all other regions/content.
- Verify source control, asset provenance and a minimal Blender-to-Unreal import path.
**Exit:** UE5 project opens and runs; hardware limits and scope are documented.

## Phase 1 — Core prototype
**16 Jan – 28 Feb 2027**
- Third-person movement/camera, basic interaction and one objective.
- Graybox the compact district.
- Prototype driving only after movement works.
**Exit:** a tester can play the rough core loop for several minutes without a blocking bug.

## Phase 2 — Vertical slice
**1 Mar – 24 Apr 2027**
- One short mission from start to finish.
- Basic dialogue, objective markers, checkpoint/save, sound and UI.
- Replace only the most visible graybox assets.
**Exit:** one representative mission is playable end-to-end and its production cost is measured.

## Phase 3 — Content completion
**25 Apr – 17 Sep 2027**
- Finish the single district and mission.
- Complete essential character, environment, animation and audio work.
- Add a small number of tested NPC behaviors.
- No second city, extra story chapter or open-world systems.
**Exit:** all promised content is present and playable.

## Phase 4 — Alpha, beta and optimization
**18 Sep – 11 Nov 2027**
- Full playthrough and save/checkpoint testing.
- Fix crashes, mission blockers and high-priority bugs.
- Profile frame time, memory and loading on declared minimum hardware.
- Test with players unfamiliar with the project.
**Exit:** content lock, no known critical bugs and acceptable performance on the stated target PC.

## Phase 5 — Polish and release
**12 Nov – 17 Dec 2027**
- Final UI, audio mix, subtitles and accessibility basics.
- Windows packaging and clean-machine install test.
- Credits, asset attributions, store materials and release notes.
**Exit:** verified Windows release build and installer, with legal notices complete.

## Deferred beyond the one-year release
- Khorramabad, Tehran, Isfahan and Kish as multiple explorable regions.
- Ten main missions, five side missions and three branching endings.
- Large open world, dense traffic, advanced police simulation and large NPC populations.
- Multiplayer, online services, DLC and additional countries.
These may be reconsidered only after the one-year game ships and actual capacity is measured.

## Weekly operating rhythm
- Every work session: one small, reviewable increment.
- Every increment: record objective, change, test and result.
- Weekly: playable build or documented blocker.
- Monthly: scope/risk review; new features require cutting something of equal effort.

## Risk register
| Risk | Mitigation |
|---|---|
| One-year target is aggressive for one creator | Keep one district and one mission; use placeholders/licensed assets where sensible. |
| Current PC may be underpowered for UE5 | Validate a minimal project before production. |
| 3D art takes longer than expected | Reuse modular assets and limit bespoke hero assets. |
| Driving expands scope | Treat it as optional and cut it if unstable by the vertical-slice gate. |
| Replit prototype diverges from UE5 | Treat Replit as separate prototype/tooling only. |
| Blender Bridge is not connected | Complete setup and verify a simple scene before relying on it. |
| Large binary assets overwhelm Git | Use Git LFS or object storage; keep source and metadata in Git. |
| Asset rights are unclear | Track source, license, author and attribution for every shipped asset. |

## Current next actions
1. Run [Collect-UE5-Feasibility.ps1](../Tools/Collect-UE5-Feasibility.ps1) on the development PC, then complete the documented [UE5 Feasibility Gate](UE5_FEASIBILITY_GATE.md) and record the exact UE version, launch result, 10-minute Play-in-Editor result and observed memory/performance.
2. Complete Blender Bridge account/trial setup; rerun the read-only readiness check and verify a simple scene operation only after Desktop + Blender are genuinely connected.
3. Create the UE5 project skeleton and asset/source-control strategy only after the local editor gate passes.
4. Graybox one compact district.
5. Prototype movement and the first mission before adding optional driving.
