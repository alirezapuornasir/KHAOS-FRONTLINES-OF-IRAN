# UE5 Feasibility Gate — Development PC

**Purpose:** Decide whether the existing development PC can support the first KHAOS chapter before any production content is commissioned.

**Status (19 Dec 2026): BLOCKED — not yet measured in Unreal.**

## Hardware currently reported by the project owner

| Component | Reported configuration | Assessment |
|---|---|---|
| CPU | Intel Core i5-7500 | Old 4-core/4-thread platform; likely to constrain editor and shader work. |
| GPU | XFX Radeon RX 580 8 GB | Older GPU; suitable only for a carefully reduced rendering target if driver stability permits. |
| RAM | 16 GB DDR4 (owner-reported 1 Jan 2027; not freshly measured) | Below Epic's 32 GB recommendation; still a material capacity risk. |
| Motherboard | ASUS B250 Mining Expert | Reported; not independently inspected in this run. |

These are user-reported specifications, not a live hardware inventory. No claim is made that Unreal Engine 5 is installed or currently launches on this PC.

## Gate procedure

1. Install a supported UE5 version through Epic Games Launcher and record the exact version.
2. Create a new **Third Person** template project with the default starter content only.
3. Open the project, allow shader compilation to finish, then launch Play-in-Editor.
4. Walk and jump in the template for 10 minutes. Record crashes, freezes, editor responsiveness, RAM use and frame rate.
5. Close and reopen the project once to check that the project remains loadable.
6. Record the result below. Do not start district production until this gate passes or a realistic alternate build machine is identified.

## Pass criteria

- Project opens twice without a crash.
- Play-in-Editor runs for 10 minutes without a blocking failure.
- No persistent out-of-memory condition or repeated driver reset.
- The owner records the exact editor version and observed performance.
- If the editor is unusably slow, reduce the target settings or move production to a more capable machine before adding content.

## Result record

| Field | Result |
|---|---|
| UE version | Not tested |
| Project opens | Not tested |
| 10-minute PIE run | Not tested |
| RAM peak | Not measured |
| FPS / resolution | Not measured |
| Crash or driver reset | Not tested |
| Gate | **BLOCKED — awaiting local test** |

## Immediate owner action

Run the procedure above on the development PC and provide the UE version plus whether the Third Person template opens and plays. With the latest owner-reported 16 GB RAM, do not assume the machine is production-ready; it remains below Epic's 32 GB recommendation. A RAM upgrade and a stable GPU/driver configuration may be needed, but confirm the actual bottleneck before buying parts.


## Automated inventory interpretation — 22 Dec 2026

The read-only inventory now adds risk flags after collecting system data:
- Less than 16 GB installed RAM is reported as **HIGH RISK**; 16–31 GB is **CAUTION**; 32 GB or more is only a capacity signal, not a pass.
- It checks whether an Unreal Editor executable is listed in the Epic Launcher installation manifest.
- The script always labels the overall gate **NOT PASSED** until the manual Third Person Play-in-Editor and close/reopen tests are completed.

Run from the downloaded `Tools` directory:

```powershell
powershell -ExecutionPolicy Bypass -File .\Collect-UE5-Feasibility.ps1
```

The generated `KHAOS-UE5-inventory.md` is a diagnostic aid, not a benchmark. A detected executable does not prove that the editor launches, shaders compile, or the project remains stable. Record observed RAM peak, FPS, resolution and failures from the manual test separately.


## Current official requirements check — 23 Dec 2026

### Version candidates
- Unreal Engine **5.9** was officially released on 10 Dec 2026. Treat it as the first candidate to test, not an automatic production lock; verify plugin/tool compatibility and the actual editor launch on the target machine before selecting it.
- Blender **5.2.6 LTS** is the conservative production candidate; the official build index lists a Stable Windows x64 build (reference `7ff2de0bb2c1`) on 2 Jan 2027. Blender 5.3.1 is also listed as Stable, but retain the 5.2 LTS line for stability unless a required feature justifies the newer line.

### Official hardware guidance versus the last owner-reported PC
| Area | Official guidance | Last reported PC | Gate implication |
|---|---|---|---|
| UE5 system RAM | 32 GB recommended | 8 GB | Severe gap; editor + OS + Blender contention likely |
| UE5 graphics memory | 8 GB or more recommended | RX 580 8 GB | Capacity matches the stated VRAM figure; DX12 feature/driver and real performance still need testing |
| UE5 CPU | Quad-core Intel/AMD 2.5 GHz or faster recommended | i5-7500, 4 cores | Core count matches; real editor/shader responsiveness remains unknown |
| Blender RAM | 8 GB minimum, 32 GB recommended | 8 GB | At minimum, not a comfortable simultaneous UE5/Blender workflow |
| Blender GPU | 2 GB VRAM minimum, 8 GB recommended | RX 580 8 GB | Nominal VRAM capacity matches; driver/API support and viewport performance remain unverified |

**Decision:** Do not begin production asset creation on the assumption that this PC can run UE5 and Blender together. The next production gate is still a measured local editor test. If the editor cannot stay usable, use a better development machine or reduce tool concurrency; do not pretend a documentation change solved the hardware blocker.

### Official references
- Epic, *Hardware and Software Specifications for Unreal Engine 5.9*: https://dev.epicgames.com/documentation/unreal-engine/hardware-and-software-specifications-for-unreal-engine?application_version=5.9
- Epic, *Unreal Engine 5.9 is now available* (10 Dec 2026): https://www.unrealengine.com/news/unreal-engine-5-9-is-now-available
- Blender, *System Requirements*: https://www.blender.org/download/requirements/
- Blender, *Releases*: https://www.blender.org/releases/

These are vendor recommendations, not benchmark results for this project PC. No hardware purchase is prescribed until the local inventory and PIE test identify the actual bottleneck.


## Blender local inventory — 25 Dec 2026

The read-only inventory script now also searches common Windows Blender install locations and PATH, and records the executable path plus file-version metadata when available. Run the same command:

```powershell
powershell -ExecutionPolicy Bypass -File .\Collect-UE5-Feasibility.ps1
```

This detects a local executable only. It does **not** launch Blender, prove the version is compatible with the receiving Desktop extension, or establish Blender Bridge readiness. The official Blender build index lists Blender 5.2.6 Stable Windows x64 (reference `7ff2de0bb2c1`) and Blender 5.3.1 Stable. Keep the 5.2 LTS line as the conservative candidate; do not use alpha or experimental builds for production. This current index check supersedes the earlier withdrawal of the 5.2.6 stable listing. The release listing does not prove local installation, compatibility with Blender Bridge, or a successful Blender-to-Unreal export.

Official references:
- https://www.blender.org/download/
- https://www.blender.org/releases/5-2/
- Blender official build index (5.2.6 Stable Windows x64 listed 29 Dec 2026): https://builder.blender.org/download/daily/


## VRAM inventory interpretation — 28 Dec 2026

The inventory script now flags the Windows `Win32_VideoController.AdapterRAM` field's 32-bit ceiling. A value at or near 4 GiB must be read as **4 GB or more / unknown above the WMI ceiling**, not proof that an 8 GB GPU has only 4 GB. Confirm dedicated GPU memory in Task Manager → Performance → GPU or in `dxdiag` before making a graphics-budget decision. Driver-reported memory and actual usable VRAM are still not a performance benchmark.

This is a reporting safeguard only; it does not change the UE5 feasibility gate. The Third Person editor launch, 10-minute PIE session, close/reopen test and measured performance remain mandatory.


## Updated owner-reported RAM — 1 Jan 2027

The latest owner-reported system RAM is **16 GB DDR4**, superseding the earlier 8 GB figure above. The older 8 GB references are retained as historical records of what was reported at the time. This update is not a live inventory and does not prove that the machine can run UE5. The 16 GB capacity is still below Epic's 32 GB recommendation. Run the inventory script and the complete Third Person two-open / 10-minute PIE test before passing the gate.


## Official Blender build-index refresh — 2 Jan 2027

The official Blender build index was checked on 2 Jan 2027. It lists Blender **5.2.6 Stable** for Windows x64 (reference `7ff2de0bb2c1`) and Blender **5.3.1 Stable** for Windows x64. Keep 5.2.6 LTS as the conservative project baseline; do not use the 5.4.0 Alpha daily build for production. This corrects the 30 Dec 2026 note that had withdrawn the 5.2.6 stable listing: the current official index now explicitly labels 5.2.6 Stable. A public build listing does not prove local installation, Bridge compatibility or a successful interchange test.

Official source: https://builder.blender.org/download/daily/
