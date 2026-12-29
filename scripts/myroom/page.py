"""Writes projects/myroom.html. Bump VER whenever the script, styles, data or light change."""
import json, os
VER = '7'; U = 'https://fardinraafi.com/projects/myroom'; IMG = 'https://fardinraafi.com/misc_img/og/myroom-v5.jpg'
T = 'My Room in 3D: walk into where I work | Fardin Raafi'; D = 'My real room in Dhaka, rebuilt in 3D from phone photos. Drive a toy car up the walls, fly a jet at mosquitoes, pull my lanyards, leave a sticky note on my wall and use my computer.'
ld = {'@context': 'https://schema.org', '@graph': [
    {'@id': 'https://fardinraafi.com/#website', '@type': 'WebSite', 'url': 'https://fardinraafi.com/', 'name': 'Fardin Rahman Khan Raafi'},
    {'@id': 'https://fardinraafi.com/#person', '@type': 'Person', 'name': 'Fardin Rahman Khan Raafi', 'url': 'https://fardinraafi.com/'},
    {'@type': 'WebPage', '@id': U + '#page', 'url': U, 'name': T, 'description': D, 'inLanguage': 'en', 'isPartOf': {'@id': 'https://fardinraafi.com/#website'}, 'author': {'@id': 'https://fardinraafi.com/#person'}, 'primaryImageOfPage': IMG, 'datePublished': '2026-12-28', 'dateModified': '2026-12-28', 'breadcrumb': {'@id': U + '#breadcrumb'}, 'mainEntity': {'@id': U + '#room'}},
    {'@type': ['CreativeWork', 'WebApplication'], '@id': U + '#room', 'name': 'My Room in 3D', 'url': U, 'image': IMG, 'description': D, 'applicationCategory': 'EntertainmentApplication', 'operatingSystem': 'Any', 'browserRequirements': 'Needs WebGL 2', 'isAccessibleForFree': True, 'offers': {'@type': 'Offer', 'price': '0', 'priceCurrency': 'USD'}, 'creator': {'@id': 'https://fardinraafi.com/#person'}},
    {'@type': 'BreadcrumbList', '@id': U + '#breadcrumb', 'itemListElement': [{'@type': 'ListItem', 'position': 1, 'name': 'Home', 'item': 'https://fardinraafi.com/'}, {'@type': 'ListItem', 'position': 2, 'name': 'Projects', 'item': 'https://fardinraafi.com/projects'}, {'@type': 'ListItem', 'position': 3, 'name': 'My Room in 3D', 'item': U}]}]}
H = f'''<!DOCTYPE html>
<html lang="en" data-v="{VER}">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>{T}</title>
<meta name="description" content="{D}">
<meta name="author" content="Fardin Rahman Khan Raafi">
<meta name="robots" content="index, follow, max-image-preview:large">
<link rel="canonical" href="{U}">
<meta name="theme-color" content="#ece5d4">
<link rel="icon" type="image/png" href="/misc_img/site_favicon.png">
<link rel="apple-touch-icon" href="/misc_img/site_favicon.png">
<meta property="og:type" content="website"><meta property="og:locale" content="en_US"><meta property="og:site_name" content="Fardin Rahman Khan Raafi">
<meta property="og:url" content="{U}">
<meta property="og:title" content="Come into my room (it is in 3D)">
<meta property="og:description" content="Drive a toy car up the walls, fly a jet at mosquitoes, leave a sticky note on my wall. Everything can be touched.">
<meta property="og:image" content="{IMG}"><meta property="og:image:width" content="2400"><meta property="og:image:height" content="1260"><meta property="og:image:alt" content="A 3D model of Fardin Raafi's room: a desk with a glowing monitor, a TV, a car poster, a bookshelf, a toy jet and an aquarium">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:site" content="@fardin_raafi">
<meta name="twitter:title" content="Come into my room (it is in 3D)">
<meta name="twitter:description" content="Drive a toy car up the walls, fly a jet at mosquitoes, leave a sticky note on my wall.">
<meta name="twitter:image" content="{IMG}">
<script type="application/ld+json">{json.dumps(ld, ensure_ascii=False)}</script>
<link rel="preload" as="fetch" crossorigin href="/projects/myroom-data.bin?v={VER}">
<link rel="preload" as="image" type="image/webp" href="/projects/myroom-loading.webp" fetchpriority="high">
<link rel="preconnect" href="https://api.fontshare.com"><link rel="preconnect" href="https://cdn.fontshare.com" crossorigin>
<link rel="stylesheet" href="/fonts/fonts.css?v=2">
<link rel="stylesheet" href="/projects/myroom.css?v={VER}">
<script defer src="/_vercel/insights/script.js"></script>
</head>
<body>
<canvas id="c" aria-label="3D model of the room. Use the arrow keys to turn." role="img"></canvas>
<div id="dots" aria-hidden="true"></div>
<div class="top">
  <a class="chip" id="home" href="/projects"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>Projects</a>
  <button class="chip" id="back" hidden><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>Back to the room</button>
  <span class="gap"></span>
  <button class="chip" id="hint" aria-label="Show what can be touched"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6"/><path d="M16 16l4 4"/></svg><b id="count"></b></button>
  <button class="chip" id="leave" hidden><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg><b>Step back out</b></button>
  <button class="chip" id="mood" aria-label="Mood"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 17h6M10 20h4M8.500 14.500a6 6 0 1 1 7 0V17h-7z"/></svg><span>Mood</span></button>
  <button class="chip" id="time" aria-pressed="false" aria-label="Day or night"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 14A8 8 0 1 1 10 4a6.500 6.500 0 0 0 10 10z"/></svg><span>Day</span></button>
  <button class="chip" id="snd" aria-pressed="true" aria-label="Sound"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 10v4h3l4 4V6l-4 4zM16 9c1.500 2 1.500 4 0 6M18.500 6.500c3 4 3 7 0 11"/></svg><span>Sound on</span></button>
</div>
<div id="moods" hidden><p>Set the mood</p><div class="g"><button data-m="auto">Natural</button><button data-m="study">Study</button><button data-m="movie">Movie</button><button data-m="cosy">Cosy</button><button data-m="party">Party</button><button data-m="dark">Load shedding</button></div><p>Picture quality</p><div class="g q"><button data-q="2">Best</button><button data-q="1">Medium</button><button data-q="0">Light</button></div></div>
<div class="acts"><button class="chip" id="tidy" hidden><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 4l-4 9M7 13h7l2 7H5z"/></svg>Tidy up</button><button class="chip" id="photo" aria-label="Take a photo"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 8h4l1.500-2.500h5L16 8h4v11H4z"/><circle cx="12" cy="13" r="3.500"/></svg></button><button class="chip go" id="step"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 21V4h9v17M3 21h18M14 6l5 2v13M11 13v.01"/></svg>Step inside</button></div>
<div id="hud" hidden><b id="hudn"></b><span id="hudt"></span><em id="hudx"></em></div>
<div id="how" hidden></div>
<div id="shout" aria-live="polite"></div>
<div id="end" hidden><p>The mosquitoes win</p><b id="ends"></b><span id="endt"></span><div><button id="again">Fly again</button><button id="stop">Back to the room</button></div></div>
<div id="pad" hidden aria-label="Move"><i></i></div>
<div id="steer" hidden><button id="sl" aria-label="Steer left"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg></button><button id="sr" aria-label="Steer right"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg></button></div>
<div id="pose" hidden><button id="ps" hidden>Spin</button><button id="pa">Sit down</button></div>
<div id="hold" aria-hidden="true"><i></i></div>
<div id="gbtn" hidden><button id="gr" class="s" aria-label="Back to the start"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5v5h5M5.500 10a7 7 0 1 1-.5 4"/></svg></button><button id="gv" class="s">Speed</button><button id="gs" class="s">Swap car</button><button id="gb">Boost</button><button id="gf">Fire</button><button id="gj">Jump</button><button id="sb">Back</button><button id="sg">Go</button></div>
<div id="flash" aria-hidden="true"></div><div id="ouch" aria-hidden="true"></div><div id="veil" aria-hidden="true"></div>
<button class="chip" id="nwrite">Write a note</button>
<form id="note" class="note" hidden autocomplete="off" onsubmit="return false" aria-label="Write a sticky note"><button type="button" id="nx" aria-label="Close">\u00d7</button><textarea id="nmsg" maxlength="120" rows="4" placeholder="Write something for my wall" aria-label="Your note"></textarea><input id="nname" maxlength="18" placeholder="Your name (optional)" aria-label="Your name"><input id="nweb" name="website" tabindex="-1" aria-hidden="true"><p id="nerr" role="alert"></p><div class="nr"><span class="nc" role="group" aria-label="Paper colour"><button type="button" data-nc="0" aria-label="Yellow"></button><button type="button" data-nc="1" aria-label="Pink"></button><button type="button" data-nc="2" aria-label="Green"></button><button type="button" data-nc="3" aria-label="Blue"></button></span><b id="nleft">90</b></div><button type="button" id="nstick">Stick to the wall</button></form>
<div id="news" hidden></div><div id="newsbar" hidden></div>
<button id="bat" hidden>Bat</button>
<nav class="nav" aria-label="Turn around the room">
  <div id="plan">
    <svg viewBox="0 0 90 108" aria-hidden="true"><rect class="f" x="1" y="1" width="88" height="106"/><g class="g"><rect x="34" y="2" width="32" height="15"/><rect x="80" y="2" width="9" height="17"/><rect x="77" y="35" width="12" height="17"/><rect x="31" y="54" width="58" height="49"/><rect x="2" y="70" width="13" height="35"/><rect x="2" y="50" width="10" height="19"/><circle cx="53" cy="27" r="6"/></g><rect class="w" x="1" y="1" width="88" height="106"/></svg>
    <button class="p0" data-v="0" aria-label="Look at the desk"></button><button class="p1" data-v="1" aria-label="Look at the bed"></button><button class="p2" data-v="2" aria-label="Look at the wardrobe"></button><button class="p3" data-v="3" aria-label="Look at the door"></button>
  </div>
  <div class="turn"><button id="prev" aria-label="Turn left">\u2190</button><b id="vn">Desk</b><button id="next" aria-label="Turn right">\u2192</button></div>
</nav>
<div id="os" hidden></div>
<div id="remote" hidden><button data-r="p" aria-label="Power">\u23fb</button><button data-r="d" aria-label="Previous channel">\u2212</button><span id="ch"></span><button data-r="u" aria-label="Next channel">+</button></div>
<div id="tip" hidden></div>
<div id="say" role="status"></div>
<aside id="card" aria-live="polite" inert></aside>
<div id="load" data-p="0"><div class="pic"><img src="/projects/myroom-loading.webp" width="1800" height="945" alt="My room in 3D at night: a desk, a TV, a bookshelf, an aquarium and a bed"><i class="l1"></i><i class="l2"></i><i class="l3"></i><i class="l4"></i><i class="l5"></i><i class="tx"></i></div><div class="ld"><p id="loads">Looking for the keys</p><div class="line"><div id="bar"></div></div></div></div>
<main class="sr"><h2>My room in 3D</h2><p>{D}</p><p>Things to try: drag the chair and the pillows, step inside and walk around, lie down on the bed, sit on the chair and spin, drive two toy cars over the furniture and up the walls and build bridges, take them over a stunt course on top of the wardrobe and round a race track under the bed, fly the toy jet and shoot mosquitoes, write a sticky note that stays on the wall above the aquarium, pull and throw ten real event lanyards, turn the podcast mic, stack ten wooden blocks, watch live Bangladesh news on the TV, see the room through its own live camera, walk out of the door to Kazipara metro, bat in the cricket game on the TV, scramble the cube, throw the paper balls into the bin, change the mood of the room, the ceiling fan, the tube light, the wall lamps, the TV with nine channels, the aquarium, the speakers with a lo-fi loop, the curtain and the window with the metro line, the wardrobe, the pendulum clock on Dhaka time, the toy shelf and the computer, which opens this website inside the room.</p></main>
<noscript><p>This room needs JavaScript and WebGL. The rest of the site works without it: <a href="/projects">see my projects</a>.</p></noscript>
<script src="/projects/myroom.js?v={VER}" defer></script>
<script>
/* site tracker (counts only, no cookies), same as the rest of the site */
(function () {{ try {{ if (!/fardinraafi\\.com$/.test(location.hostname) || window.top !== window.self) return; var r = ''; try {{ r = document.referrer ? new URL(document.referrer).hostname : ''; }} catch (e) {{}}
var b = JSON.stringify({{ p: location.pathname, r: r, d: matchMedia('(max-width: 760px)').matches ? 'm' : 'd' }}); navigator.sendBeacon && navigator.sendBeacon('/api/track', new Blob([b], {{ type: 'application/json' }})); }} catch (e) {{}} }})();
</script>
</body>
</html>
'''
open(os.path.join(os.path.dirname(os.path.abspath(__file__)), '../../projects/myroom.html'), 'w').write(H)
