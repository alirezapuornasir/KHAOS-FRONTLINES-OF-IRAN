# KHAOS — One-Year UE5 Chapter Roadmap

**Authoritative update:** 27 December 2026  
**Target date:** 17 December 2027 (aggressive; not guaranteed)  
**Production stack:** Unreal Engine 5 + Blender  
**Canonical source:** GitHub repository `main`

The earlier Electron `Prototype/` is retained as reference material only; do not create a replacement game or silently expand the release scope.

## Release scope — locked

- One compact, authored Iranian-inspired district.
- Kian Farzan and a small essential NPC cast.
- One complete main mission with a clear start, progression, completion and replay path.
- Basic third-person movement and camera, interaction, objective tracking and checkpoint/save.
- Essential UI and original/properly licensed audio.
- One standalone Windows x64 installer built from UE5.

**Optional:** driving only if a minimal prototype does not threaten core chapter polish; otherwise cut it.

**Deferred beyond this release:** four-city open world, ten missions, side missions, three endings, dense traffic, advanced police simulation, multiplayer, DLC and additional countries.

## Production architecture

- Unreal Engine 5 is the runtime, gameplay, rendering and Windows packaging platform.
- Blender is the source-authoring tool for original props and environment assets.
- GitHub `main` stores source, documentation, scripts and asset provenance. Large binary art may use Git LFS only when configured and verified.
- Existing `Prototype/` Three.js/Electron files are reference-only. Its CMD launcher and Windows artifacts are not the UE5 release.
- Do not use Google Maps tiles, Street View or Google-derived geometry.
- Prefer a small number of original, well-tested assets over large unverified asset packs.

## Candidate tool versions and hardware risk

- Unreal Engine 5.9 (released 10 Dec 2026) is the first editor candidate to test, not a confirmed production lock.
- Blender **5.2.5 LTS** is the conservative asset-authoring candidate; the official release page lists it as the latest 5.2 LTS maintenance build and supports the 5.2 LTS line until July 2028. Blender 5.3.0 is the current feature release (10 Nov 2026), but the project retains the LTS baseline for stability. This is a version recommendation only, not evidence that it is installed or Bridge-compatible.
- Latest owner-reported PC: Intel i5-7500, Radeon RX 580 8 GB, system RAM 16 GB (updated 1 Jan 2027; not freshly measured). Epic's UE5.9 guidance recommends 32 GB RAM; 16 GB remains a material capacity risk.
- Epic's UE5.9 feature table lists RX 6000-series or newer for Lumen GI/reflections. The reported RX 580 is older; do not design the minimum target around Lumen unless a different GPU is confirmed.
- Provisional visual direction on the reported hardware: conventional rasterized rendering, baked/authored lighting, carefully limited dynamic shadows, strong material/texture work, fog/atmosphere and selective post effects. This is a provisional design choice pending actual editor and packaged-build profiling; it is not an implemented renderer.
- If the editor cannot pass the feasibility gate, identify a capable alternate workstation or revise the target honestly before content production.

## Visual budget

See `Docs/RENDERING_BUDGET.md` for the first-pass visual priorities and performance gates. The intended quality comes from a compact authored scene and controlled composition, not indiscriminate maxing of every engine feature.

## Milestones

1. **Development environment feasibility — BLOCKED:** record actual Windows hardware, install/launch candidate UE5, open the Third Person template twice and complete a 10-minute PIE test.
2. **Blender readiness and interchange — BLOCKED:** resolve Blender Bridge account/trial access; verify Desktop + Blender connectivity; create one original test prop and confirm export/import into UE5.
3. **UE5 project foundation:** create and commit the minimal project, input mapping, third-person controller, camera and project settings after the feasibility gate passes.
4. **District graybox:** author one compact district with mission-critical routes, collision and landmarks.
5. **Complete chapter loop:** Kian, essential NPCs, interaction, objective tracking, one complete mission, checkpoint/save/load and replay.
6. **Art, UI and audio polish:** original/licensed environment assets, cohesive lighting, readable UI, soundscape and accessibility essentials.
7. **Release hardening:** functional tests, 10-minute stability, performance profiling, asset/license audit, reproducible Windows build, clean install/launch and uninstall/reinstall.

## Current blockers and next action

- Blender Bridge readiness probe is blocked by an account trial/subscription requirement; no Blender scene was accessed or changed.
- No local UE5 editor launch, Third Person PIE run, RAM peak or FPS evidence is available.
- The reported 8 GB system RAM is below Epic's 32 GB recommendation for UE5.9. This is a risk assessment, not a measured failure.
- The repository does not yet contain a UE5 production project. No UE5 build or installer is claimed.
- Replit is not the canonical source of truth and cannot establish the UE5/Blender feasibility gates.

**Next owner action:** run `Tools/Collect-UE5-Feasibility.ps1` on the Windows development PC to inventory both UE and Blender installations, then complete the manual Third Person template test described in `Docs/UE5_FEASIBILITY_GATE.md`. Separately resolve Blender Bridge account access. Do not start district production until a viable UE5 workstation and Blender interchange path are confirmed.

## Acceptance criteria

- The UE5 project opens reproducibly and runs the full chapter.
- The mission can be started, completed and replayed.
- Kian's movement, camera, interaction, objective tracking and essential NPC behavior pass documented functional tests.
- Checkpoint/save and load round-trip correctly.
- Visual quality meets an agreed target at a measured, stable performance budget on the minimum supported PC.
- No blocking crash or softlock occurs during a documented 10-minute play session.
- Asset provenance/licensing is complete.
- The final standalone Windows installer and installed app are genuinely verified; until then, do not announce release completion.


## Inventory caveat added — 28 Dec 2026

Windows WMI's `Win32_VideoController.AdapterRAM` is a 32-bit field and may cap or misstate dedicated VRAM above 4 GiB. If the inventory script reports a 4 GiB ceiling, confirm VRAM in Task Manager or `dxdiag`; do not downgrade or approve the GPU based on that field alone. This does not clear the UE5 feasibility gate.


## Prototype versus production boundary — 31 Dec 2026

The current `Prototype/` folder is a Three.js + Electron application (package version 0.4.0). Its Windows workflow runs JavaScript/DOM smoke checks and produces an Electron/NSIS installer. This is a useful prototype only; it is **not** the Unreal Engine 5 production project and its installer is **not** the UE5 first-release deliverable. The latest successful workflow observed in the repository audit was run #33 for commit `b7aedaf595d4de695dabf7308f5bf1088d2a72ce` (23 Dec 2026); it does not validate later source or documentation commits.

The production gate remains unchanged: prove UE5 editor launch and Third Person PIE stability on the actual Windows workstation, then prove a Blender-to-UE5 test asset round trip. Until those gates pass, do not claim a UE5 project, UE5 gameplay feature, or UE5 Windows build. The one-district / one-main-mission scope and 17 Dec 2027 target remain locked.


## Hardware report correction — 1 Jan 2027

The owner has since reported that system RAM was upgraded to **16 GB DDR4**. This supersedes the older 8 GB figure in historical log entries, but it is not a fresh machine inventory. The CPU and GPU remain as last reported (i5-7500 and RX 580 8 GB). The UE5 feasibility gate remains blocked until the inventory script and actual Third Person / 10-minute PIE test are run; 16 GB is still below Epic's 32 GB recommendation.
