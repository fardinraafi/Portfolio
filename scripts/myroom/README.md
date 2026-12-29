# My room in 3D: how it is built

- `src/kit.mjs`: small modelling kit. `src/room/*.mjs`: every piece of the room, in metres (`mv` makes a thing that can be picked up, `surf` a place where things can rest, `block` a solid obstacle). `src/atlas.js`: where the small pictures sit, room size, list of lights
- `photos.py`: cuts the poster, the frame and the stickers out of his photos (the photos themselves are private and not in this repo)
- `bake.c`: works out how much of each of the twelve lights reaches every surface. `light.py` cleans the result. `build.mjs` runs both and writes `projects/myroom-data.bin` `projects/myroom-light0..3.webp` and `projects/myroom-light-tint.webp` (the colour that bounces between surfaces). It also stores a grid of light probes, used to relight things after they are moved
- `src/things.js` dragging, throwing, stacking (squash, sway, slipping off, piles) and soft shadows. `src/solid.js` the room as plain solid boxes, for the small vehicles: change it when furniture moves. `src/car.js` the car game (walls, bridges, stars, tricks, two cars). `src/room/course.mjs` and `src/course.js` the stunt course on the wardrobe and the track under the bed: the fixed parts, and the parts that fall over. `src/jet.js` the mosquito game. `src/lanyards.js` ten rope lanyards, pictures from `misc_img/lanyards/`. `src/notes.js` sticky notes from visitors. `src/live.js` the room camera and the live news channel ids. `src/play.js` cube and paper planes. `src/post.js` mirror floor and glow (best quality only). `src/load.js` unpacks the model. `src/look.js` surfaces, `src/paint.js` drawn pictures, `src/tv.js` channels, `src/sound.js` music and noises, `src/outside.js` the view, `src/desk.js` the computer, `src/cards.js` story cards, `src/main.js` everything else
- `page.py`: writes `projects/myroom.html`. Bump `VER` whenever the script, styles, data or light change. `projects/myroom.css` is edited directly
- `projects/myroom-screen.webp`: picture of the homepage shown on the monitor

Rebuild:

1. `npm i three@0.160.0 esbuild fflate` and `gcc -O3 -march=native -ffast-math bake.c -o bake -lm -lpthread`
2. After changing the model: `node build.mjs 72 16` (takes a long time on two cores, use `DENS=.02 node build.mjs 6 4` for a quick look)
3. After changing the page code: `npx esbuild src/main.js --bundle --minify --format=iife --target=es2020 --outfile=../../projects/myroom.js`
4. `python3 page.py`

Try a quality level with `?hd=2`, `?hd=1` or `?hd=0` in the address.
