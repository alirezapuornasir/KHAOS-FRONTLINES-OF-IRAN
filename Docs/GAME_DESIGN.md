# KHAOS — Game Design Document
**Version:** 1.1 — first-release scope lock  
**Status:** Approved production target; details remain subject to playtesting.

> **Scope authority:** This one-year release lock supersedes any broader or conflicting multi-city, multi-mission, open-world, driving, traffic, police, side-mission and ending plans elsewhere in this legacy design document. Only the compact standalone chapter defined here is in scope through 17 December 2027.

## 1. First-release product vision
Create a polished, character-driven single-player action-adventure chapter rooted in an original Iranian-inspired place. The player follows one focused mystery through one compact district and one complete main mission.

**Player promise:** experience a memorable, locally grounded story as Kian Farzan, investigate a personal clue, meet a small essential cast and reach a meaningful chapter conclusion.

## 2. Locked release scope
- One compact, authored Iranian-inspired district with readable boundaries and a deliberately limited playable footprint.
- One complete main mission with beginning, middle and ending.
- Kian Farzan as the playable protagonist.
- A small essential NPC cast only.
- Basic third-person movement and camera, interaction, objective tracking, checkpoint/save, UI, dialogue and audio.
- Clear pause, win/fail and retry behavior.
- Windows PC, single-player; Persian first.
- Driving is optional. Cut it entirely if a reliable prototype cannot be completed without putting the core mission or release date at risk.

## 3. Explicitly deferred
The following are not part of the 17 December 2027 release: four-city open world; Khorramabad, Tehran, Isfahan and Kish as separate explorable regions; ten missions; side missions; three endings; dense traffic; advanced police simulation; multiplayer; DLC; additional countries; large crowds; broad vehicle roster and expansive economy. Reconsider only after the first chapter ships and capacity is measured.

## 4. Story foundation
Kian Farzan is a mechanic and former professional driver. His father Reza disappeared years ago. A message from an unknown sender points Kian toward a clue in a fictionalized Iranian district. The clue exposes a connection to BLACKLINE, a fictional clandestine information-brokerage network. The first chapter resolves its immediate mission objective while leaving the larger mystery open for a possible later release.

The story is fictional and does not depict real political or military operations or accuse real people or organizations.

## 5. Character policy
Kian is practical, observant, guarded and emotionally invested in the truth. Supporting characters are limited to those required to make the single mission understandable and emotionally effective. Legacy names in the wider season outline are not automatically approved for this release.

## 6. Core gameplay loop
Explore the compact district → notice a lead → speak to or inspect an essential story element → complete a readable objective → reach a checkpoint → resolve the mission.

Player verbs for the first release: walk, run, look, interact, talk, inspect and use mission-specific objects. Combat is not mandatory unless the mission prototype demonstrates it is essential and affordable.

## 7. Mission structure
The one mission must be specified as a short sequence of testable objectives, with:
- A clear start and player motivation.
- A small number of authored spaces and essential actors.
- At least one meaningful interaction or investigation beat.
- Checkpoint and retry behavior.
- A clear completion state and chapter ending.
- A repeatable playtest checklist.

Do not add a second mission to compensate for a weak first one.

## 8. World and art direction
Use an original, compact layout inspired by Iranian urban textures, architecture, signage, materials and daily life. Do not reproduce real map geometry or use Google Maps tiles, Street View imagery or Google-derived geometry. Favor modular environment pieces and a controlled art budget over sheer map size.

Visual direction: grounded cinematic craft, believable scale and materials, natural Iranian light, readable silhouettes and restrained charcoal/crimson/deep-violet identity accents. Expensive rendering features are optional and must be profiled on target hardware.

## 9. Driving, NPCs and simulation
Driving is a stretch feature, not a promise. No traffic simulation or police simulation is required for the first release. Use only a few mission-essential NPCs with simple, reliable behavior. Do not build generalized city simulation systems for this chapter.

## 10. UI and audio
Required: title/pause flow, objective display, interaction feedback, checkpoint/save feedback, subtitles/dialogue presentation and clear win/fail/retry states. Audio must include essential ambience, interaction feedback and mission-critical dialogue or equivalent text presentation. Use original or properly licensed material.

## 11. First vertical-slice acceptance
A new tester can launch the Windows build, control Kian in the compact district, understand the objective, interact with required story elements, reach checkpoints, complete the mission and see the ending without a blocking bug. Save/reload must preserve the documented checkpoint state. The same test must be repeatable on the declared minimum PC.

## 12. Definition of done
A feature is done only when implemented in the target Unreal project, included in a reproducible build, tested against written pass/fail criteria and recorded with evidence. A design statement, prototype in another engine, generated image or unverified asset is not proof of completion.
