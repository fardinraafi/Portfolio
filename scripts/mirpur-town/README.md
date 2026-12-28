# Mirpur 10 in miniature: how it is built

- `osm.txt.gz`: raw extract from OpenStreetMap (© OpenStreetMap contributors, ODbL), metres from 23.80695, 90.36865
- `prep.py`: turns `osm.txt` into `projects/map/mirpur-10-data.json`
- `shops.py`: adds the real shop names from `osm.txt` to the data, spelled in Bangla. Run it after `prep.py`
- `osm-wide.txt.gz` and `wide.py`: the wider map (Mirpur 11 to Kazipara, and west to Rupnagar). `wide.py` joins its roads to the old ones and writes `projects/map/mirpur-10-wide.json`. Run it after `shops.py`. The outline of the model is in both `wide.py` (`OUT`) and `src/world.js`, keep them the same
- `src/road7.js`: Road 7 in Rupnagar, dressed by hand from street photos, with real shop names. `wide.py` moves its centre line to the middle of the gap between the houses
- `src/touch.js`: finger gestures on phones
- `src/campus.js`: BUBT, modelled by hand from photos: buildings, gates, banners, parked vehicles, the students' paths and where feet may go (`T.camp`)
- `src/`: the 3D town (`world` outline and stations, `town` ground, buildings and signs, `stalls` footpath, `landmarks`, `sim` traffic, trains and aircraft, `inside` coach, cab, station and walking, `pilot` driving and flying, `pack` the dogs, `fx` what helicopters throw, `street` paving and drains, `folk` people, `rides` vehicles, `sound`, `ink` the look (materials, window rooms, glass, contact shade, glow, tilt shift), `details` procedural balconies, AC units and roof clutter, `main` controls). Bundle with `npm i three@0.160.0 esbuild earcut` then
  `npx esbuild src/main.js --bundle --minify --format=iife --target=es2020 --outfile=../../projects/map/mirpur-10.js`
- `src/gol.js`: Mirpur 10 itself, checked against Google Maps and Street View in December 2026. `src/art.js`: wall paintings. `src/faces.js`: ten talking locals. `src/fare.js`: the passenger game. `src/mini.js`: Mini the cat
- `src/light.js`: night light. `src/trees.js`: trees. `src/lanes.js`: streets around BUBT. `src/match.js`: match day. `src/secret.js`: the window
- `src/sky.js`: noise picture, sky, clouds, sunset, rain, umbrellas. `src/shade.js`: hard shadows of everything that moves. `src/ink.js`: all surface shaders, wall stains, wet ground, puddle mirrors
- `page.py`: stories, sources and SEO, writes `projects/map/mirpur-10.html`. Bump `ver.txt` whenever the JS, CSS or data changes
- `projects/map/mirpur-10.css` is edited directly

Another area gets its own extract, its own list in `src/landmarks.js` and its own page under `/projects/map/`.

- `src/play.js`, `src/wear.js`, `src/m1.js`: the passenger game's menu and garage, the road surface near the player, and Sony Square with Mirpur 1

## Metro Line 6

`python3 line6_get.py` then `python3 line6_prep.py <repo>/projects/map/line-6-data.json`, both run from one empty folder, download and squeeze the map data. `python3 line6.py` writes the page (bump `ver6.txt` first). Bundle with
`npx esbuild src/line6.js --bundle --minify --format=iife --target=es2020 --outfile=../../projects/map/line-6.js`
