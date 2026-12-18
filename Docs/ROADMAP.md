# KHAOS Production Roadmap
**Planning horizon:** 18 Dec 2026 – 17 Dec 2031  
**Target:** Windows PC, single-player, Unreal Engine 5  
**Important:** this is a planning framework, not a delivery guarantee. Actual dates must be re-estimated after hardware, team capacity and the first playable prototype are measured.

## Phase 0 — Foundation and feasibility
**Target window:** Dec 2026 – May 2027  
**Goal:** turn the concept into a buildable, technically verified project.
- Lock the core loop, player camera and first mission scope.
- Create project conventions, asset naming, folder structure and source-control rules.
- Confirm a working UE5 editor environment and Blender Bridge workflow.
- Establish target hardware tiers and a frame-time budget.
- Create a small test map and validate import/export from Blender.
- Create an original asset/licensing register.
**Exit criteria:** UE project opens on the target development machine; a graybox map runs; a test mesh round-trips Blender → UE; Git LFS or an equivalent binary-asset strategy is documented; first automated or repeatable smoke test passes.

## Phase 1 — Core prototype
**Target window:** May – Dec 2027  
**Goal:** prove the core loop using graybox assets.
- Third-person movement and camera.
- Basic interaction and dialogue.
- One drivable vehicle and enter/exit flow.
- One compact district.
- Mission objective and completion flow.
- Minimal NPC pedestrian and traffic prototypes.
- Save/load and settings.
**Exit criteria:** a new player can complete a short mission without developer intervention; no blocking crash; repeatable build and test checklist.

## Phase 2 — Vertical slice
**Target window:** Dec 2027 – Sep 2028  
**Goal:** one short section at representative final quality.
- Kian's approved character model and animation set.
- One production-quality vehicle.
- One polished Tehran district.
- One complete mission with dialogue, sound, UI and a narrative choice.
- Representative traffic, NPC reactions, weather and lighting.
- Performance profiling on minimum and recommended hardware.
**Exit criteria:** the slice demonstrates the intended look, feel, audio and mission quality; content cost and production pipeline are measured.

## Phase 3 — Season-one production
**Target window:** Sep 2028 – Sep 2030  
**Goal:** produce the ten main missions and approved side content.
- Build Khorramabad, Tehran, Isfahan and Kish as authored regional spaces.
- Complete story characters, vehicles, NPC archetypes and mission systems.
- Integrate original audio, localization and accessibility.
- Maintain a playable internal build and regression suite.
**Exit criteria:** content complete; all critical story paths can be completed; no known blocker prevents a full playthrough.

## Phase 4 — Alpha to beta
**Target window:** Sep 2030 – Jun 2031  
**Goal:** stabilize, balance and optimize.
- Full playthrough testing.
- Mission-state and save migration tests.
- Performance and memory optimization.
- Input, UI, subtitle and localization checks.
- Accessibility and usability playtests.
- Crash and regression triage.
**Exit criteria:** content/feature lock; no known critical or blocker bugs; performance targets met on declared minimum hardware.

## Phase 5 — Polish and release
**Target window:** Jun – Dec 2031  
**Goal:** prepare a stable Windows release.
- Final QA and compatibility matrix.
- Installer/package validation.
- Credits and third-party notices.
- Store assets, trailer and release notes.
- Release candidate and rollback/patch plan.
**Exit criteria:** signed-off release candidate, tested installer, complete legal notices and a support/patch process.

## Weekly operating rhythm
- Every work session: one small, reviewable increment.
- Every increment: define objective, change, test and result.
- Weekly: playable build or documented reason it is blocked.
- Monthly: scope and risk review.
- At each phase gate: test with people who did not build the feature.

## Risk register
| Risk | Mitigation |
|---|---|
| Scope is too large for one creator | Prioritize a small vertical slice; cut features before expanding geography. |
| Current PC is underpowered for UE5 production | Validate with a minimal project first; plan hardware upgrade before heavy asset production. |
| Replit prototype diverges from UE5 target | Treat Replit as a separate prototype/tooling surface; do not assume its code ports to UE. |
| Blender Bridge is not connected | Complete its account/Desktop/extension setup and run a test scene before relying on it. |
| Huge binary assets overwhelm Git | Use Git LFS or object storage; keep source and metadata in Git. |
| Asset rights are unclear | Maintain an asset register with source, license, author and attribution. |
| Open-world simulation harms performance | Use streaming, simulation tiers, budgets and profiling. |
| Generated assets are inconsistent | Approve style guides and reference sheets; maintain reusable materials and character sheets. |

## Current next actions
1. Confirm the development PC can run a minimal UE5 project.
2. Complete Blender Bridge setup and verify a simple scene operation.
3. Create the UE5 project skeleton and source-control strategy.
4. Graybox the first compact Tehran district.
5. Prototype movement, camera and the first mission before adding content.
