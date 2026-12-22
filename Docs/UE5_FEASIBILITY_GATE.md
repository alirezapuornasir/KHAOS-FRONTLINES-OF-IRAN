# UE5 Feasibility Gate — Development PC

**Purpose:** Decide whether the existing development PC can support the first KHAOS chapter before any production content is commissioned.

**Status (19 Dec 2026): BLOCKED — not yet measured in Unreal.**

## Hardware currently reported by the project owner

| Component | Reported configuration | Assessment |
|---|---|---|
| CPU | Intel Core i5-7500 | Old 4-core/4-thread platform; likely to constrain editor and shader work. |
| GPU | XFX Radeon RX 580 8 GB | Older GPU; suitable only for a carefully reduced rendering target if driver stability permits. |
| RAM | 8 GB | Below a sensible working capacity for UE5 editor + OS + tools. Highest-priority bottleneck. |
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

Run the procedure above on the development PC and provide the UE version plus whether the Third Person template opens and plays. With the reported 8 GB RAM, do not assume the machine is production-ready. A RAM upgrade and a stable GPU/driver configuration may be needed, but confirm the actual bottleneck before buying parts.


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
