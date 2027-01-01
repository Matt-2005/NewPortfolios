# Direction, January 2027: a career you can play

He plays the piano and works with data, so the site is an instrument fed by his
real dates. Everything else follows from that sentence: navigation, filters and
buttons are keys, experiences are held notes, colours come from his own dusk photo.

Three moments to remember:

1. **Keyboard.** One octave, rendered from a 3D model, fills the first screen.
   White keys open his career, black keys what he does for fun.
2. **"Écouter mon parcours".** A piano roll built from `TIMELINE`. Each experience
   holds one note from its real start to its real end; overlaps become chords.
3. **Horizon 2028.** His photo split in two layers, the year rising behind the ridge.

Added for his story (page "Moi"), same rule, content first:

- **Road.** Brussels, Lake Geneva, Haute-Savoie, then Vaud or Valais, drawn on real
  elevations (NASA SRTM). A motorcycle rides it with the scroll; the dream is dashed.
- **Chopin.** The whole Fantaisie-Impromptu drawn from a CC BY-SA recording. The
  existing keyboard plays along.
- **Die.** He is a little reserved at first and likes board games: roll for a question.

## Research

**Seen as a screenshot** (the image submitted to Awwwards, not the live site; no
claim is made about their motion).

| Site | Principle borrowed |
|---|---|
| [Designer's Timeline](https://www.awwwards.com/sites/designers-580-year-timeline) | Each era is a place; time is the navigation |
| [Playable Classics](https://www.awwwards.com/sites/playable-classics) | One superb object, very few words |
| [Berner Crawl](https://www.awwwards.com/sites/berner-crawl) | A world you can play, with a clear entry |
| [CPU Hall](https://www.awwwards.com/sites/cpu-hall) | Object as hero (its black and gold, pills and glow are left out) |
| [Dylan Blaty](https://www.awwwards.com/sites/dylan-blaty) | The page opens from its own object |
| [Levon Gavalian](https://www.awwwards.com/sites/levon-gavalian) | One image carries the first screen |
| [Guggenheim Abu Dhabi](https://www.awwwards.com/sites/guggenheim-abu-dhabi-1) | One colour per page, shapes taken from the subject |
| [Elmarie](https://www.awwwards.com/sites/elmarie-portfolio) | Role and employers readable at once |

**Read only** (description and credits, appearance unknown):
[Orchestrated](https://www.awwwards.com/sites/orchestrated),
[Andreas](https://www.awwwards.com/sites/andreas-portfolio),
[Adam Perlis](https://www.awwwards.com/sites/adam-perlis),
[VONDER](https://www.awwwards.com/sites/vonder),
[One Thread](https://www.awwwards.com/sites/yogi-suria-one-thread),
[Surya Aditya](https://www.awwwards.com/sites/surya-aditya-2),
[Route 66](https://www.awwwards.com/sites/route-66-centennial),
[Quynh](https://www.awwwards.com/sites/quynh-folio),
[booleanSequence](https://www.awwwards.com/sites/booleansequence),
[Content Architecture](https://www.awwwards.com/sites/the-content-architecture).

**Guides read:**
[Anthropic frontend-design](https://github.com/anthropics/skills/tree/main/skills/frontend-design),
[anti-ai-slop](https://github.com/Vinayak-Shukla-03/anti-ai-slop).

## Choices

- **Colour.** Night `#16244d`, cobalt `#27519a`, periwinkle `#6f7dbb`, dawn
  `#f6e3b5`, orange `#f08a3c`, sampled from `portrait.jpg`. One dominant colour per
  experience: SNCF cobalt, VICAT periwinkle, WebDesign&Co dawn. Contact is orange.
- **Type.** Geologica (sharpened with its `SHRP` axis) for headings and interface,
  Literata for reading. Both OFL, both with Cyrillic for the Russian sentence.
- **Objects.** A section of track, a concrete block split in three (the API gateway
  he split into three images), panes of glass. Same light as the keyboard, and a
  background that is exactly the page colour, so they have no visible frame.
- **Technique.** Pre-rendered images, CSS, Web Animations, View Transitions, Web
  Audio. WebGL and animation libraries were rejected: an earlier home page lagged
  because of heavy effects, and nothing here needs real-time 3D.

Not used: uppercase eyebrow labels, "01 /" numbering, arrows after links, monospace
labels, grain, glow, custom cursor, one highlighted word in a heading, fade-up on
every section, rows of identical cards, intro or loader.

## Weight

| | Before | After | Limit |
|---|---|---|---|
| Main JS (gzip) | 95.58 kB | 102.52 kB, 110.3 kB with his story | 105 kB, exceeded |
| CSS (gzip) | 6.70 kB | 9.75 kB, 11.5 kB with his story | 14 kB |
| Keyboard image, desktop / phone | – | 64 kB / 32 kB | 220 / 110 kB |
| Preloaded fonts | – | 89 kB | 100 kB |

The recording (3.8 MB) is requested only after a click.
The pressed keys (319 kB desktop, 171 kB phone) load after the first display.

## Critical review

Compared with the eight screenshots and both guides, on the code, the copy and the
rendered images, then on the tester's 71 browser screenshots.

| What looked generic or unfinished | What was done |
|---|---|
| The VICAT image was a 640 px test render, with a broken line across the concrete | Model fixed, rendered at 1600 px; `npm test` now refuses test renders |
| The glass panes had grain, a stray dark line and a shadow cut by a halo | Higher sun, smoothed floor, rendered again |
| Black keys did nothing: a promise without content | They now open motorcycling, hiking, cooking, board games and his own tools |
| Nothing personal beyond the piano and languages | A section where these four words are the whole composition |
| "On en parle ?", the closing line of every portfolio | "Écrivez-moi" |
| "À l'école, pas seulement en cours", a "not only X" slogan | "Mes années à SUPINFO" |
| Images zooming on hover in the experience list | Removed: the superfluous effect of this version |
| Text could slide under the rail and the panes on very wide screens | Its width now depends on where the image starts |
| Chapter text could push the keyboard down on small laptops and phones | Height reserved for the longest text |
| On low windows (1366 × 650, 390 × 660) the key labels were below the fold | Sizes follow the window height, labels sit on the ivory, the chapter text goes under the keyboard on phones |
| With reduced motion the section "Écouter mon parcours" had no way to listen | The controls stay; the playhead moves month by month |
| On phones "2028" was off-white on the pale horizon, behind the hiker | It now rises into the blue, above him |
| The image background cut the "g" of WebDesign&Co; lines could start with ":" or "?" | Title drawn above the image; French punctuation never starts a line |

Still weaker than the sites studied: the detail pages (`/projets/:id`) are mostly
text, for lack of publishable screenshots. Real photos, a piano recording and site
captures would improve the site more than any further effect.
