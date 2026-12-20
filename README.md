# Sky Rescue — Archipelago Run

An original island-rescue flight game in one static HTML file. No libraries,
no network requests, no build step: open `game/index.html` in a desktop
browser and fly.

## The game

You are the archipelago's rescue pilot. Every mission is a full rescue sortie:

1. **Thread the glowing rescue rings** over the islands.
2. **Drop medicine by parachute** onto the village marker (lead the target —
   the crate drifts with the wind).
3. **Land back on the short Home Atoll strip** and get scored on softness,
   centreline, remaining fuel and time.

Three aircraft (forgiving Piper Cub "Moth", balanced Otter "Kestrel", fast and
thirsty Viper "Albatross") and three missions (First Light, Crosswind Run,
Stormwatch — a living storm cell with rain, gusts, lightning and a dark strip).

The world is a projected archipelago rendered in Canvas 2D: ocean with wave
lines and sailboats, thirteen named islands with beaches, palm trees, villages,
a smoking volcano and a rotating lighthouse beam, plus a lit short runway with
threshold bars, chase edge-lights, windsock and hangar.

## Controls

- **W / S** pitch · **A / D** bank and turn (arrows work too)
- **Shift / Ctrl** throttle up / down
- **Hold mouse** to steer toward the pointer
- **Space** drop cargo · **C** chase/cockpit camera · **P** pause · **R** retry
- Title screen: **1–3** pick aircraft, **Q / E** pick mission, **Enter** take off
  (or click the cards)

## Instruments

Compass tape, speed and altitude tapes with stall band, throttle/fuel/hull
bars, heading and vertical-speed readouts, archipelago minimap with objective
markers, target diamond with distance, and a cockpit view with lit gauges,
attitude indicator, compass ball and a working yoke. Engine sound, ring chimes
and impact thuds are synthesised with WebAudio — no audio files.

Fuel burns with throttle, hull takes damage from hard impacts, stalls drop the
nose, and storm gusts shove the aircraft sideways. Land early and you can
throttle up and take off again; ditch in the lagoon and the rescue is over.

## Files

- `game/index.html` — the whole game (HTML/CSS/JS, ~50 KB)
- `screenshots/` — real renders of the game (title, ring chase, cockpit,
  storm landing)
- `main.ts` + `vendor/makefun-game.ts` — make.fun entry packaging
  (`MAKEFUN_OUTPUT_DIR=out node main.ts` writes the dossier)

## License

MIT — see `LICENSE`.
