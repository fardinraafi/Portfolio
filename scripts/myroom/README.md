# My room in 3D: how it is built

- `src/kit.mjs`: small modelling kit. `src/model.mjs`: every piece of the room, in metres. `src/atlas.js`: where the small pictures sit, room size, list of lights
- `photos.py`: cuts the poster, the frame and the stickers out of his photos (the photos themselves are private and not in this repo)
- `bake.c`: works out how much of each of the twelve lights reaches every surface. `light.py` cleans the result. `build.mjs` runs both and writes `projects/myroom-data.bin` and `projects/myroom-light0..3.webp`
- `src/look.js` surfaces, `src/paint.js` drawn pictures, `src/tv.js` channels, `src/sound.js` music and noises, `src/outside.js` the view, `src/desk.js` the computer, `src/cards.js` story cards, `src/main.js` everything else
- `page.py`: writes `projects/myroom.html`. Bump `VER` whenever the script, styles, data or light change. `projects/myroom.css` is edited directly
- `projects/myroom-screen.webp`: picture of the homepage shown on the monitor

Rebuild:

1. `npm i three@0.160.0 esbuild fflate` and `gcc -O3 -march=native -ffast-math bake.c -o bake -lm -lpthread`
2. After changing the model: `node build.mjs 56 14` (about 10 minutes, use `6 3` for a quick look)
3. After changing the page code: `npx esbuild src/main.js --bundle --minify --format=iife --target=es2020 --outfile=../../projects/myroom.js`
4. `python3 page.py`
