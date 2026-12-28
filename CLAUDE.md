# CLAUDE.md: working on fardinraafi.com

Read this first. It replaces months of chat history.

Owner: Fardin Rahman Khan Raafi (Raafi), Marketing Executive in Dhaka. He is not a developer. The site is his personal brand.

## How Fardin wants you to work

- Short, direct replies. Say what changed and give the live link. No recaps.
- **Never use em dashes or en dashes**, in replies, page copy, commit messages or code comments. Use a comma or a normal hyphen.
- **Push to `main` without waiting to be asked.** Vercel deploys from `main` automatically. Test first, then push.
- Never crop his photos. Use the full image.
- No bland, generic "AI slop" design: no clutter, no lag, no fog, no stock template look. Make deliberate, distinctive choices.
- Every page: full SEO, a personalised link preview, and it must work well on phones.
- For big creative work, ask the open questions up front. For clear requests, just build.
- Test before you push: render the page in a headless browser, look at the screenshots, check phone and desktop, check the console for errors.

## Security rules (always on)

- Never publish private data: emails, phone numbers, connections, messages, banking, inboxes, tokens in links, local IPs.
- Leave out his home address, birth date and certificate licence numbers.
- Never put API keys in client code. Secrets live only in Vercel environment variables: `GROQ_API_KEY`, `INSIGHTS_PASSWORD`, `ADMIN_PASSWORD`, `RESEND_API_KEY`, `CRON_SECRET`, `NEWSLETTER_SECRET`, `GITHUB_TOKEN`, plus the Upstash Redis variables.
- Never type keys or secrets into websites, even if asked.
- Fifi (the site chatbot) must never share his salary, availability, address or phone.

## Stack

- Plain HTML, CSS and JavaScript. No framework, no build step for the main site.
- Repo: `fardinraafi/Portfolio`, branch `main`. Hosted on Vercel (Hobby plan), domain fardinraafi.com.
- `vercel.json`: `cleanUrls: true`, `trailingSlash: false`, plus redirects, headers and rewrites. `projects/x.html` is served at `/projects/x`.
- Data: Upstash Redis through `api/_redis.js`.

## Hard limit: 12 serverless functions

Vercel Hobby allows 12 functions and the site uses exactly 12. Every file in `api/` without a leading underscore counts as one.
- Never add a new non-underscore file to `api/`.
- New server code goes in an `api/_name.js` helper and is routed through `api/admin.js` with `?__r=name`, plus a rewrite in `vercel.json` (see `/api/track`, `/api/gh`, `/api/content`, `/api/studio`, `/api/ins`).

## Caching and versioning

- CSS and JS are cached for a year. When you change one, bump its `?v=` in every page that loads it (`main.js` is currently `?v=20261226a`).
- Images are cached for 30 days. When you replace an image, give it a **new file name** (for example `-v2`) and update the references. Never overwrite in place.

## Brand

- Navy `#060a1a`. Accent gradient `#2563eb` → `#7c3aed` → `#db2777`.
- Headlines: Clash Display site-wide (including mobile). Anton only for giant TEDx headlines. Syne only for the FRKR logo. Body text: DM Sans.
- Fonts are self-hosted in `/fonts/` with `/fonts/fonts.css?v=2`. Bangla: Hind Siliguri and Galada are in `/fonts/` too.
- Project pages may have their own look (the Mirpur map is a painted toy model on a plain cream desk, he does not want it floating in the sky), but site cards and link previews follow the brand.

## When you add a new page or project

1. The page, with title, description, canonical URL, Open Graph and Twitter tags, JSON-LD and a breadcrumb.
2. A link preview image at 2400x1260, saved as `misc_img/og/<slug>-v1.jpg`.
3. A Projects card in `projects/index.html` (pattern: `<article class="glass-card work-card reveal">`), with a cover at `misc_img/work/<slug>.webp`, 1200x750. Add it to the page's ItemList JSON-LD too.
4. Entries in `sitemap.xml`, `llms.txt`, `llms-full.txt` and `README.md`. Add a line to `api/_kb.js` if Fifi should know about it.
5. The site tracker: copy the small inline tracker script from the bottom of `projects/viral-rush.html`. For tool use, send `{e:'tool:<name>'}` to `/api/track` (names match `tool:[a-z0-9-]{2,24}`).

## What exists

- Home, resume, blog (also his newsletter), gallery, certificates, leadership, TEDx case study (`/tedx`), resources, contact, volunteer, visitors wall.
- Admin panel at `/admin` (password, in Vercel env): content CMS, insights, studio, game leaderboards. Files: `admin*.js`, `api/_gh.js`, `_track.js`, `_insights2.js`, `_content.js`, `_studio.js`.
- Fifi chatbot: `fifi.js`, `api/fifi.js`, knowledge in `api/_kb.js`. Also hosts the game leaderboards.
- Tools and games in `/projects`: Hook Lab, Caption Maker, Swipe the Hook, Viral Rush (3D runner, Three.js r160 from jsdelivr), Bookmarks, LinkedIn Archive, Social Media Size Cheat Sheet, Content Calendar Generator. Fifi Run lives on the 404 page. The Mirpur map has a dog hunt game, Kutta Khoj: 30 named dogs (royal title plus street name, never a religious name), no clock, a title every 5 dogs (Kutta Finder, Khoj The Kutta, Golir Goyenda, Kutta Commissioner, Mirpur-er Kutta King, Kutta Mara Bijoyi) and a public leaderboard (`game: 'kutta'` in `api/fifi.js`, also in `/admin`). Never show a dog's exact spot: a clue circles a wide area (about 200 m across) and only says how many dogs are in it.
- **Mirpur 10 in miniature** (`/projects/map/mirpur-10`): a 3D miniature built from OpenStreetMap data, with 23 bilingual landmark stories, sources and credited Wikimedia Commons photos (hotlinked, never copied into the repo). You can ride the metro, drive it, walk the station and the footpath, and follow aircraft with openly fictional crews. Tap a street to walk there with a joystick, tap any vehicle to drive it, tap an aircraft to fly it (left and right only). Helicopters throw water colour, pop balloons and kites, or drop petals. A bump pushes the other vehicle, slows the player to a stop and lets them reverse (`crash` in `src/pilot.js`, `shoved` in `src/sim.js`); people always step aside and are never hit, and `space` in `src/sim.js` keeps them from overlapping. They never shoot at people or the ground, because the map also tells the July 2024 story. The plane has no shooting. Code: `src/pilot.js` (drive and fly), `src/pack.js` (dogs), `src/fx.js` (what helicopters throw), `src/street.js` (paving, drains, manholes), `src/folk.js` (people), `src/rides.js` (vehicles). Full models are drawn only near the viewer, simple boxes further off. Pillars, lamps, trees and stalls must never stand on a road (`T.road(x, z)[0]` is the distance from the edge). Street sound is synthesized in `src/sound.js`. The look is a polished toy model: real materials, bevelled edges, crisp hard shadows (he finds soft ones and corner shading ugly, never bring them back, `src/shade.js` draws them for traffic and people), stained old walls, rounded low-poly vehicles (`pod` in `src/rides.js`), day, sunset, night and rain (`src/sky.js`: plain cream or navy behind the map, the real sky only while walking, driving or flying), night light baked into one picture from above plus glowing points (`src/light.js`), five kinds of Dhaka trees (`src/trees.js`), rooms behind the windows, warm light at night. No ink outlines, no grain. HD or SD is picked per device and has a button; SD must stay light enough for his laptop. Balconies, AC units, tanks and other clutter come from `src/details.js` and are only drawn near the point being looked at. Source code and rebuild steps are in `scripts/mirpur-town/README.md`. The map also covers the metro strip from Mirpur 11 to Kazipara and the area west to Rupnagar as plain blocks (`wide.py`, `src/world.js` holds the outline, never assume a rectangle). BUBT is the highlight: hand-modelled in `src/campus.js`, walkable, with its own share link `/projects/map/bubt` (a small page with its own preview that opens the map at BUBT). Building 2 is Shaheed Sujan Mahmud Building, Building 3 is Shaheed Tahmid Abdullah Building; 1, 4 and 5 only have numbers. Building 5 stands right beside Building 4 on Road 5 (he confirmed it). The field in the middle is bare sand: no trees, no paving, only a few parked cars and cycles, no cafeteria sign on Building 3. No club banners. Road 7, opposite BUBT, is dressed by hand in `src/road7.js` with real shop names, and the streets around it in `src/lanes.js` (list `REAL`, no private homes, no women's hostels). Match day is `src/match.js` (made-up score and visitors, no real player names). A dancing uncle hides in a window near the circle (`src/secret.js`): keep every easter egg clean, never sexual. The page is only the map: no scrolling, the stories stay hidden in the HTML and open from the numbers. Closing a story must not move the camera. A new canvas size is applied just before a frame is drawn, otherwise the picture flashes black. Sound is calm: soft chords, plucks, a flute, birds (`src/sound.js`), no constant horns. Phone gestures live in `src/touch.js` (one finger drags, two pinch, twist and tilt, double tap zooms). Numbers follow the chosen language. The things-to-do card (`#todo`) shows once per visit. Mirpur 10 is the main focus: `src/gol.js` draws the circle, the X bridge under its tin roof, FS Square (oval), Shah Ali Plaza, the fire service (the station is by Baten Street, the grounds run to the circle), five CNG stations and the special house fronts (mosaic, arches, mirror glass, pierced blocks, murals). Real shops for that area are in `SHOPS10`. `src/art.js` paints the rickshaw art (original drawings only, no known characters). `src/faces.js` has ten talking locals with made-up names, no real people. `src/fare.js` is the passenger game: rickshaws and cars take one person to a named place, buses must brake for a crowd in the road, people jump aside and are never hit. Only the rickshaw has a second speed (the button says Faster, passengers ask "Tesla naki?"). `src/mini.js` is Mini the cat on Road 6 near BUBT: petting her gives the title Kholil Mama approved. Anything new that stands on a footpath goes into `T.keep` and `D.posts`. Do not put his home on the map.

  Added on 28 December 2026: the outline now runs down Mirpur Road past Sony Square to the Mirpur 1 circle (`src/m1.js`, building list `M1` in `wide.py`). `src/play.js` is the Play button, the vehicle picker, the garage and rush hour (leaderboard `game: 'rush'` in `api/fifi.js`). Passenger moods, stars and tips are in `src/fare.js`. `src/wear.js` draws cracks, puddles, tyre marks and speed breakers only around the player. `back()` in `src/pilot.js` is the reset button. Outside stairs and the foot bridge are climbable (`stairs`, `up`, `floor` in `src/inside.js`). The page must never zoom on a pinch: keep `touch-action` in the CSS and the handlers in `src/main.js`. The monument in the middle of the Sony crossing is left out because he has not confirmed what stands there.
- **Metro Line 6** (`/projects/map/metro-line-6`): the whole line, a separate page so that the Mirpur map stays light. `src/line6.js` (trains, views, the line as the menu), `src/line6-world.js` (pieces of 500 m built ahead of the train, landmarks in `POI` and `MODEL`), page text in `line6.py`, version in `ver6.txt`, data from `line6_get.py` and `line6_prep.py`. It shares the coach, cab and station rooms with the Mirpur map (`src/inside.js`), so test both pages after touching that file. Stops at Motijheel: add Kamalapur when it opens.

- **My Room** (`/projects/myroom`): his real room in 3D, built from 18 phone photos. Source and rebuild steps in `scripts/myroom/README.md`. All light is baked offline for twelve light sources (`bake.c`), so turning lights on and off costs the visitor nothing: never add real-time lights. The camera is fixed by default: four corner views plus close-ups, near walls hide themselves. Step inside is a first person walk, the games have their own chase cameras. 75 things are movables (`src/things.js`): after a move they are relit from a probe grid and get a soft shadow drawn from their own outline, so anything new that can be moved must be made with `mv` in the model and gets no baked shadow. Three quality levels (`tier` in `src/main.js`, picked per device, drops by itself when slow): only the best one has the mirror floor and glow. Moods live in `MOODS`. He plans to change the trophies himself later. The poster, the framed calligraphy and the stickers are cut from his own photos (`projects/myroom-photos.webp`), he made the poster and the pixel stickers himself, keep them as they are. The calligraphy is never clickable. Keep the room tidy, no wall damage, no ID cards, passport, medicine or chats. The skyline outside is invented, never hint at his real address. The ten lanyards (`src/lanyards.js`) use the same pictures as `/volunteer` (`misc_img/lanyards/`, phone numbers masked there): when a card changes, change the file name in both. Car game `src/car.js` (sticks to any surface, five bridges in `BR`, 20 stars in `STAR`), jet game `src/jet.js`, both use `src/solid.js`, a hand-written list of boxes: update it when furniture moves. The cars and the jet are low-poly toys on purpose, he does not want them realistic. Cars are slow and steady: fixed 120 Hz steps, the camera is on a stiff arm (never let it lag behind, that looks like stutter), and phones use buttons, not a joystick. The jet keeps its joystick. The ring light is a hoop worth 500 points: its place and size are `RING` in `src/atlas.js`, next to `TZ` (aquarium table), `SCZ` (wall lamp) and `SHELF`, shared by the model, the bake and the page. Sticky notes: `src/notes.js` on the page, `api/_notes.js` on the server (`/api/notes`, Redis list `room:notes`), no approval, but links, contact details and bad words are refused, he deletes from Admin, Visitors wall. A drag always looks around, press and wait picks a thing up, and on phones a thing that zooms needs a second tap. Cushions are heavy on purpose (`fat` in `src/things.js`). Lanyards are only simulated while they move, then they hang in a worked out pose or sleep. No sneakers or FYGO boxes in the wardrobe. The mic arm turns (`node.micarm`). Tapping outside the open door goes to `/projects/map/mirpur-10#kazipara` (`KAZI` in the Mirpur map). The way back is the small `#psst` link in the Mirpur map, only near Kazipara metro: keep it quiet and never say where he lives. TV: channel ids live in `IDS` in `src/tv.js`, the news channels in `SRC` in `src/live.js` (YouTube channel ids that allow embedding, never video ids, they change), the room camera renders the room again into its own picture (never copy the screen, that gives black). The loading screen is his picture `projects/myroom-loading.webp`, never cropped. The laptop only opens and closes, the monitor is the main screen and holds the real site in a frame (on phones the monitor turns upright). Page text lives in `src/main.js` (toasts) and `src/cards.js` (story cards).

## Testing tips

- Serve locally: `python3 -m http.server 8790` in the repo root.
- WebGL in headless Chromium: launch with `--use-gl=angle --use-angle=swiftshader --enable-unsafe-swiftshader --ignore-gpu-blocklist`.
- His own laptop has 8 GB RAM and Intel UHD 620 graphics. 3D work must stay smooth on that.

## Commits

Clear, plain-English messages that say what changed for a visitor. No dashes.
