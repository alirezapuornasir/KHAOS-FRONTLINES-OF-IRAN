# KHAOS — First-Pass Rendering Budget (UE5)

**Decision date:** 27 December 2026  
**Status:** design constraints only; not implemented or profiled in Unreal.

## Visual goal

Build a small, cinematic Iranian-inspired district that looks deliberately art-directed: layered architecture, believable plaster/brick/stone/asphalt materials, strong silhouettes, readable signage, controlled warm/cool lighting, atmospheric depth, and a few memorable hero locations. A compact, polished frame is the priority over a huge world or expensive engine checkboxes.

## Known target risk

The last owner-reported PC is Intel i5-7500, Radeon RX 580 8 GB and 8 GB system RAM; none of these values has been freshly inventoried. Epic's UE5.9 hardware guidance recommends 32 GB system RAM. Its rendering feature table specifies RX 6000-series or newer for Lumen GI/reflections. Therefore the reported RX 580 is not a valid Lumen target, and 8 GB system RAM is a serious editor-feasibility risk. Do not promise Lumen, ray tracing or a stable editor session on this configuration.

Official reference: https://dev.epicgames.com/documentation/unreal-engine/hardware-and-software-specifications-for-unreal-engine?application_version=5.9

## Provisional rendering strategy

1. **Lighting:** authored key/fill/rim lighting, baked or precomputed indirect lighting where suitable, carefully placed practical lights, restrained fog and exposure control. Avoid depending on Lumen for the minimum target.
2. **Shadows:** use conventional shadow maps with a small number of important shadow-casting lights; profile shadow resolution and distance before increasing them.
3. **Materials:** prioritize a small set of high-quality tileable materials with roughness/normal variation, decals for wear, dirt and edge breakup. Keep material complexity and texture memory measured.
4. **Environment detail:** use modular authored building kits, balconies, cables, shop fronts, shutters, rooftop water tanks, AC units, street furniture and vegetation. Use instancing and level-of-detail where appropriate.
5. **Composition:** create a few high-impact views with foreground framing, depth layers, signage and controlled color contrast. Avoid filling every street with expensive unique meshes.
6. **Post-processing:** restrained color grading, ambient occlusion and selective bloom only after profiling; avoid stacking effects without a measured visual benefit.
7. **Performance:** establish a 1080p baseline and record average/1% low FPS, GPU/CPU frame time, RAM and VRAM. Keep scalable Low/Medium/High presets; do not label Ultra as supported until tested.

## First measurable gates

- **Gate A — editor feasibility:** exact UE version opens twice; Third Person template runs for 10 minutes; record RAM peak, FPS, resolution, driver resets and crashes.
- **Gate B — visual test map:** after Gate A passes, create one compact lighting/material test corner using original assets. Compare a baseline and one change at a time.
- **Gate C — target profile:** test packaged Development build at 1920×1080 on the actual minimum PC. Provisional target: stable 30 FPS with no crash or driver reset; revise only with measured evidence.
- **Gate D — quality scale:** only promote settings when frame-time and memory captures prove the gain is affordable.

## Hard rules

- Do not use Google Maps tiles, Street View or Google-derived geometry.
- Record asset source, author, license, modifications and import settings.
- Do not treat a documentation change, editor screenshot, or prototype CI run as a packaged-game performance test.
- If the current PC cannot run the editor reliably, use a capable alternate workstation or formally revise the minimum specification and release plan.
