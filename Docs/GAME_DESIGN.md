# KHAOS — Game Design Document
**Version:** 1.0  
**Status:** Approved foundation; details remain subject to playtesting.

## 1. Product vision
Create an atmospheric, character-driven, single-player open-world action/adventure game rooted in Iranian places, everyday life, architecture, road culture and landscapes. The game combines exploration, driving, investigation, dialogue, stealth and occasional action. The experience should feel grounded and locally recognizable rather than imitate another game's map, story or assets.

**Player promise:** follow a personal mystery across distinct Iranian regions, build trust or lose it, and discover that the truth about one missing father is connected to a much larger hidden network.

## 2. Identity
- Project umbrella: KHAOS: Frontlines of Iran
- Season-one title: BLACKLINE IRAN: THE LAST ROUTE
- Genre: third-person open-world action, crime, driving and adventure
- Platform: Windows PC
- Mode: single-player
- Languages: Persian first, English localization
- Engine: Unreal Engine 5
- Content creation: Blender plus original, licensed or procedurally generated assets
- Visual identity: charcoal/black foundations, restrained crimson and deep violet accents, worn metal, natural Iranian light and believable material response.

## 3. Design pillars
1. **Place authenticity:** each region has distinct topography, architecture, street rhythm, soundscape and daily routines.
2. **Character-first mystery:** story clues, relationships and consequences matter more than collectible volume.
3. **Believable driving:** vehicles differ in mass, steering, braking, suspension, sound and damage.
4. **Reactive but affordable world:** NPCs appear purposeful through schedules, local reactions and smart simulation budgets.
5. **Readable cinematic craft:** strong composition, lighting, sound and animation without sacrificing performance.
6. **Honest production:** no feature is marked complete without a reproducible build and a test result.

## 4. Story premise
Kian Farzan, 27, is a mechanic and former professional driver. His father Reza disappeared years ago. A message from an unknown sender tells Kian not to trust what he believes about his father and gives him a location in Khorramabad. Following the clue exposes a fictional clandestine network called BLACKLINE, whose activities involve illicit information brokerage, corruption and hidden commercial dealings.

The narrative is fictional. It is not a simulation of real political or military operations and does not accuse real people or organizations.

## 5. Main cast
- **Kian Farzan:** playable lead; practical, observant, guarded and emotionally invested in the truth. Player decisions shape his trust, restraint and willingness to take risks.
- **Reza Farzan:** Kian's missing father; revealed through recordings, photographs, documents and other characters' memories.
- **Soroush Kaveh:** calculating, controlled figure connected to BLACKLINE; motives are initially unclear.
- **Farhad Rostami:** operational threat and recurring antagonist.
- **Arman Darya:** ally who helps with driving, contacts and field support.
- **Nika Rahimi:** analyst who interprets documents, records and digital traces.
- **Saman Azadi:** intermediary with links to the city's informal networks.
- **Leila Farzan:** family connection and emotional anchor who reveals parts of the family's history.
- **Daryoush Kaveh:** ambiguous figure whose loyalties remain uncertain.

All character names and identities are fictional. Final character bibles must include age range, silhouette, face references, clothing sets, voice, accent direction, movement style, motivation, fear, secrets, relationships and mission availability.

## 6. Season-one world
The world is a set of authored, connected regional play spaces rather than a promise to reproduce all of Iran at 1:1 scale.

### Khorramabad — opening region
A compact urban and valley environment with steep streets, mountain backdrops, residential blocks, workshops and roads toward nearby villages. Landmark inspirations include Falak-ol-Aflak Castle and Lake Kio. Opening mission: **01 — The Last Message**.

### Tehran — primary urban region
A larger, denser district network with arterial roads, residential streets, commercial corridors, markets, industrial edges and skyline landmarks. The first vertical slice should use a compact original district inspired by the approach to Azadi Square; it must not reproduce Google map geometry. Mission 02: **City of Shadows**.

### Isfahan — heritage and urban contrast
A distinct district combining historic public spaces, bazaars, bridges, modern streets and workshops. Landmark inspirations include Naqsh-e Jahan Square, Si-o-se-pol and Khaju Bridge. The playable layout is an original interpretation.

### Kish — coastal finale region
Coastal roads, marina-inspired spaces, commercial districts, hotels, beaches and fictional logistics facilities. Emphasize sea, wind, salt haze and bright reflected light.

Additional Iranian provinces and foreign countries are expansion candidates only. They are not promised for season one. Any expansion must earn its scope through story, production capacity and technical validation.

## 7. Main mission outline
1. **The Last Message — Khorramabad:** receive the anonymous message, travel to its coordinates, discover a clue tied to Reza.
2. **City of Shadows — Tehran:** arrive in Tehran, learn the city-driving loop, meet an information contact and find the first BLACKLINE connection.
3. **The Trail — Tehran:** connect documents and locations through exploration, dialogue and a pursuit sequence.
4. **Silent File — Tehran:** access an abandoned records location and uncover a contradiction in the accepted story of Reza's disappearance.
5. **Blind Spot — Khorramabad:** revisit a family-linked place and recover a missing piece of context.
6. **City of Mirrors — Isfahan:** follow an old record and discover that the case is wider than one city.
7. **Red Line — Isfahan:** confront Farhad Rostami; player choices affect trust and access to information.
8. **Silent Island — Kish:** pursue a clue linking BLACKLINE to the coast and commercial networks.
9. **The Last Route — Kish:** assemble the evidence and decide whom to trust.
10. **End of the Line — multiple regions:** resolve the season's immediate conflict, separate the group and reveal a hook for season two.

## 8. Side activities
Initial authored side-mission targets:
- The Old Workshop: help a mechanic and uncover a family clue.
- The Missing Driver: locate a driver holding a useful lead.
- Family File: investigate a supporting character's past.
- Unknown Route: discover an optional road or location.
- The Last Call: help an NPC whose history intersects with BLACKLINE.

Further side content is gated until the core loop is fun and stable.

## 9. Endings
Three ending families are planned:
- **Truth:** Kian uncovers much of the truth but pays a serious personal cost.
- **Betrayal:** a misplaced act of trust fractures the group.
- **Unknown Route:** Kian refuses a simple resolution and follows a new lead.
The exact branching logic, flags and scene requirements must be specified before mission implementation.

## 10. Core gameplay loop
Explore → notice a lead → talk, inspect or drive → choose an approach → complete a mission objective → receive a consequence or new clue → improve access, relationships or resources.

### Player verbs
Walk, run, look, interact, talk, inspect, drive, exit/enter a vehicle, navigate, hide, evade, and use mission-specific tools. Combat is a supporting system, not the sole identity of the game.

## 11. Driving and vehicles
The first prototype uses one original sedan inspired by the general class and era of a Peugeot 405, without copying protected badges or branding. Future vehicle classes may include compact cars, family sedans, taxis, vans, pickups, buses, service vehicles and SUVs.

Each vehicle should have tuned parameters for mass, acceleration, top speed, braking, steering response, suspension, tire grip, engine sound and damage response. Customization is deferred until the base handling is validated.

## 12. NPC and world simulation
NPC categories: pedestrians, drivers, vendors, mechanics, guards, police, service workers and named story characters.

Simulation tiers:
- Near player: full interaction and reaction logic.
- Mid distance: simplified schedules, movement and traffic behavior.
- Far distance: statistical or visual representation only.

NPC routines can include commuting, shopping, waiting, working and returning home. Reactions can respond to collisions, loud noises, blocked paths and witnessed events. Persistent memory is reserved for named or mission-relevant NPCs; ordinary pedestrians use lightweight state.

## 13. Police and pursuit
A fictional game-system response model progresses from normal city activity to investigation, search and active pursuit. It must be readable, fair and escapable through line-of-sight breaks and time. Avoid real-world tactical instruction; focus on game readability and player feedback.

## 14. Progression and economy
Mission rewards and optional activities provide currency. Initial spending categories: repairs, basic vehicle improvements, clothing and selected services. Avoid grind-heavy economies and pay-to-win systems. Inventory initially focuses on documents, keys, mission tools and usable items.

## 15. UI/UX
- Main menu: New Game, Continue, Load, Settings, Credits, Exit.
- In-game HUD: mission objective, compact minimap/GPS, health/status where needed, vehicle condition and alert state.
- Map: discovered locations, active objectives and player markers.
- Accessibility: scalable subtitles, adjustable text size, remappable controls, independent music/dialogue/ambience levels, color-independent alert indicators and graphics presets.

## 16. Audio direction
Use original or properly licensed recordings and music. Region-specific ambience should distinguish city traffic, markets, workshops, mountain wind, birds, coast, marina and indoor reverberation. Vehicle audio should include start, idle, acceleration, gear changes, braking, tire noise, collision and shutdown. Music direction: restrained cinematic tension, dark electronic textures, emotional themes and regional acoustic color without unlicensed recordings.

## 17. Visual direction
Aim for grounded, cinematic realism. Use physically based materials, believable scale, strong composition, natural color response and selective crimson/violet accents in UI and story motifs. Build a performance budget before enabling expensive rendering features globally. Nanite, Lumen, Virtual Shadow Maps and other UE features are options, not unconditional requirements.

## 18. First vertical-slice target
A compact original Tehran district inspired by Azadi Square, one controllable Kian character, one sedan, one short complete mission, basic pedestrian/vehicle traffic, GPS/minimap, one dialogue interaction, one save/load cycle, a day/night lighting setup and representative sound. Placeholder assets are acceptable during the first mechanics pass; final art comes after the loop is validated.

## 19. Explicit non-goals for the first slice
- Full Iran or 1:1 national map.
- Multiplayer.
- Every building enterable.
- Hundreds of fully simulated NPCs.
- Foreign countries.
- Large vehicle roster.
- Unbounded destructibility.
- Photorealistic assets before the core loop works.

## 20. Acceptance rule
A feature is done only when it is implemented in the target project, builds, passes its defined test, has no blocking regression and is documented with evidence. A design statement or generated image is not proof of an implemented game feature.
