# Mirpur 10 in miniature: how it is built

- `osm.txt.gz`: raw extract from OpenStreetMap (© OpenStreetMap contributors, ODbL), metres from 23.80695, 90.36865
- `prep.py`: turns `osm.txt` into `projects/map/mirpur-10-data.json`
- `shops.py`: adds the real shop names from `osm.txt` to the data, spelled in Bangla. Run it after `prep.py`
- `src/`: the 3D town (`town` ground, buildings and signs, `stalls` footpath, `landmarks`, `sim` traffic, trains and aircraft, `inside` coach, cab, station and walking, `pilot` driving and flying, `pack` the dogs, `fx` what helicopters throw, `street` paving and drains, `folk` people, `rides` vehicles, `sound`, `ink` the look (materials, window rooms, glass, contact shade, glow, tilt shift), `details` procedural balconies, AC units and roof clutter, `main` controls). Bundle with `npm i three@0.160.0 esbuild earcut` then
  `npx esbuild src/main.js --bundle --minify --format=iife --target=es2020 --outfile=../../projects/map/mirpur-10.js`
- `page.py`: stories, sources and SEO, writes `projects/map/mirpur-10.html`. Bump `ver.txt` whenever the JS, CSS or data changes
- `projects/map/mirpur-10.css` is edited directly

Another area gets its own extract, its own list in `src/landmarks.js` and its own page under `/projects/map/`.
