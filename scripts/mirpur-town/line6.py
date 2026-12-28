# Writes projects/map/metro-line-6.html. Bump ver6.txt whenever the JS, CSS or data changes.
import json,re,html
src=open('page.py').read();TRACK=re.search(r"^TRACK=.*$",src,re.M);exec(TRACK[0]) if TRACK else None
V=open('ver6.txt').read().strip();U='https://fardinraafi.com/projects/map/metro-line-6';IMG='https://fardinraafi.com/misc_img/og/metro-line-6-v1.jpg'
S=[('উত্তরা উত্তর','Uttara North','২৯ ডিসেম্বর ২০২২','29 December 2022'),('উত্তরা সেন্টার','Uttara Center','১৮ ফেব্রুয়ারি ২০২৩','18 February 2023'),('উত্তরা দক্ষিণ','Uttara South','৩১ মার্চ ২০২৩','31 March 2023'),('পল্লবী','Pallabi','২৫ জানুয়ারি ২০২৩','25 January 2023'),('মিরপুর ১১','Mirpur 11','১৫ মার্চ ২০২৩','15 March 2023'),('মিরপুর ১০','Mirpur 10','১ মার্চ ২০২৩','1 March 2023'),('কাজীপাড়া','Kazipara','১৫ মার্চ ২০২৩','15 March 2023'),('শেওড়াপাড়া','Shewrapara','৩১ মার্চ ২০২৩','31 March 2023'),('আগারগাঁও','Agargaon','২৯ ডিসেম্বর ২০২২','29 December 2022'),('বিজয় সরণি','Bijoy Sarani','১৩ ডিসেম্বর ২০২৩','13 December 2023'),('ফার্মগেট','Farmgate','৫ নভেম্বর ২০২৩','5 November 2023'),('কারওয়ান বাজার','Karwan Bazar','৩১ ডিসেম্বর ২০২৩','31 December 2023'),('শাহবাগ','Shahbagh','৩১ ডিসেম্বর ২০২৩','31 December 2023'),('ঢাকা বিশ্ববিদ্যালয়','Dhaka University','১৩ ডিসেম্বর ২০২৩','13 December 2023'),('বাংলাদেশ সচিবালয়','Bangladesh Secretariat','৫ নভেম্বর ২০২৩','5 November 2023'),('মতিঝিল','Motijheel','৫ নভেম্বর ২০২৩','5 November 2023')]
T='Dhaka Metro Line 6 in 3D: ride all 16 stations | মেট্রোরেল লাইন ৬'
DS='Ride the whole of Dhaka Metro Line 6 in 3D, from Uttara North to Motijheel. Sit by the window, take the driver’s seat or step off at any of the 16 stations.'
D=json.load(open('../../projects/map/line-6-data.json'));la=lambda z:round(23.80695-z/110750,5);lo=lambda x:round(90.36865+x/101800,5)
P=[(D['track'][s//10*2]/20,D['track'][s//10*2+1]/20) for s in D['stops']]
ld={"@context":"https://schema.org","@graph":[{"@id":"https://fardinraafi.com/#website","@type":"WebSite","url":"https://fardinraafi.com/","name":"Fardin Rahman Khan Raafi"},{"@id":"https://fardinraafi.com/#person","@type":"Person","name":"Fardin Rahman Khan Raafi","url":"https://fardinraafi.com/"},
 {"@type":["WebPage","LearningResource"],"@id":U+"#page","url":U,"name":T,"description":DS,"inLanguage":["bn","en"],"isPartOf":{"@id":"https://fardinraafi.com/#website"},"author":{"@id":"https://fardinraafi.com/#person"},"primaryImageOfPage":IMG,"datePublished":"2026-12-28","dateModified":"2026-12-28","mainEntity":{"@id":U+"#map"}},
 {"@type":"Map","@id":U+"#map","name":"Dhaka Metro Line 6 in miniature","alternateName":"মেট্রোরেল লাইন ৬","mapType":"https://schema.org/TransitMap","url":U,"image":IMG,"inLanguage":["bn","en"],"creator":{"@id":"https://fardinraafi.com/#person"},"isAccessibleForFree":True,"isBasedOn":"https://www.openstreetmap.org/copyright"},
 {"@type":"ItemList","name":"The 16 stations of MRT Line 6","numberOfItems":16,"itemListElement":[{"@type":"ListItem","position":i+1,"item":{"@type":"TrainStation","name":s[1]+" metro station","alternateName":s[0],"geo":{"@type":"GeoCoordinates","latitude":la(p[1]),"longitude":lo(p[0])},"address":{"@type":"PostalAddress","addressLocality":"Dhaka","addressCountry":"BD"}}} for i,(s,p) in enumerate(zip(S,P))]},
 {"@type":"BreadcrumbList","itemListElement":[{"@type":"ListItem","position":1,"name":"Home","item":"https://fardinraafi.com/"},{"@type":"ListItem","position":2,"name":"Projects","item":"https://fardinraafi.com/projects"},{"@type":"ListItem","position":3,"name":"Dhaka Metro Line 6 in 3D","item":U}]}]}
e=lambda s:html.escape(s,quote=False);two=lambda b,n:f'<span class="bn" lang="bn">{e(b)}</span><span class="en" lang="en">{e(n)}</span>'
lab=lambda b,n:f'data-bn="{html.escape(b)}" data-en="{html.escape(n)}"';al=lambda b,n:f'data-abn="{html.escape(b)}" data-aen="{html.escape(n)}" aria-label="{html.escape(n)}"'
BD='০১২৩৪৫৬৭৮৯';bn=lambda n:''.join(BD[int(c)] if c.isdigit() else c for c in str(n))
SV=lambda p:f'<svg viewBox="0 0 24 24" aria-hidden="true">{p}</svg>'
rows=''.join(f'<li><button type="button" data-go="{i}">{two(s[0],s[1])}</button>{two(s[2],s[3]) if s[2] else ""}</li>' for i,s in enumerate(S))
H=f'''<!DOCTYPE html>
<html lang="bn" data-l="bn">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no, viewport-fit=cover">
<title>{T}</title>
<meta name="description" content="{DS}">
<meta name="author" content="Fardin Rahman Khan Raafi">
<meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1">
<link rel="canonical" href="{U}">
<meta name="theme-color" content="#17614a">
<link rel="icon" type="image/png" href="/misc_img/site_favicon.png">
<link rel="apple-touch-icon" href="/misc_img/site_favicon.png">
<meta property="og:type" content="website"><meta property="og:locale" content="en_US"><meta property="og:locale:alternate" content="bn_BD">
<meta property="og:site_name" content="Fardin Rahman Khan Raafi">
<meta property="og:url" content="{U}">
<meta property="og:title" content="Ride Dhaka's metro from Uttara to Motijheel, in 3D">
<meta property="og:description" content="All 16 stations of Line 6. Take a window seat or the driver's seat, and watch the city go by. In Bangla and English.">
<meta property="og:image" content="{IMG}"><meta property="og:image:width" content="2400"><meta property="og:image:height" content="1260"><meta property="og:image:alt" content="A Dhaka metro train running past the SAARC Fountain at Karwan Bazar, in a 3D miniature of the city">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:site" content="@fardin_raafi">
<meta name="twitter:title" content="Ride Dhaka's metro from Uttara to Motijheel, in 3D">
<meta name="twitter:description" content="All 16 stations of Line 6. Take a window seat or the driver's seat, and watch the city go by.">
<meta name="twitter:image" content="{IMG}">
<script type="application/ld+json">{json.dumps(ld,ensure_ascii=False,separators=(',',':'))}</script>
<script>(function(d){{var l;try{{l=localStorage.getItem('town-lang')}}catch(e){{}}if(!l)l='bn';d.dataset.l=l;d.classList.add('js')}})(document.documentElement)</script>
<link rel="preload" as="font" type="font/woff2" crossorigin href="/fonts/hind-siliguri-bengali-600-normal.woff2">
<link rel="preload" as="fetch" crossorigin href="/projects/map/line-6-data.json?v={V}">
<link rel="stylesheet" href="/projects/map/line-6.css?v={V}">
</head>
<body>
<main id="stage" aria-label="Interactive 3D ride along Dhaka Metro Line 6">
<canvas id="c" data-src="/projects/map/line-6-data.json?v={V}" aria-hidden="true"></canvas>
<header id="top"><a id="back" href="/projects/map/mirpur-10">{SV('<path d="M15 5l-7 7 7 7"/>')}<span {lab('মিরপুর ম্যাপ','Mirpur map')}></span></a><h1><span class="bn" lang="bn">মেট্রোরেল লাইন ৬</span><span class="en" lang="en">Metro Line 6</span></h1></header>
<div id="led" role="status"><b id="l1"></b><span id="l2"></span></div>
<div id="tools"><button type="button" id="b-lang">English</button><button type="button" id="b-snd" aria-pressed="false" {al('শব্দ','Sound')}>{SV('<path d="M4 9.500h3.500L12 5.500v13l-4.500-4H4z"/><path class="wv" d="M15.500 9q2.500 3 0 6M18 6.500q5 5.500 0 11"/><path class="no" d="M16 9.500l5 5M21 9.500l-5 5"/>')}</button><button type="button" id="b-day" data-t="0" {al('দিন, সন্ধ্যা, রাত','Day, dusk, night')}>{SV('<path class="t0" d="M12 7.500a4.500 4.500 0 1 0 .01 0zM12 2v2.500M12 19.500V22M2 12h2.500M19.500 12H22M5 5l1.700 1.700M17.300 17.300 19 19M19 5l-1.700 1.700M6.700 17.300 5 19"/><path class="t1" d="M3 17h18M6 20.500h12M7 17a5 5 0 0 1 10 0M12 5v3.500M4.500 9.500l2 1.500M19.500 9.500l-2 1.500"/><path class="t2" d="M19.500 14.500A8 8 0 0 1 9.500 4.500a8 8 0 1 0 10 10z"/>')}</button><button type="button" id="b-info" {al('লাইন ৬ সম্পর্কে','About Line 6')}>{SV('<path d="M12 11v6M12 7.200v.1"/><circle cx="12" cy="12" r="9.200"/>')}</button></div>
<p id="hint">{two('টেনে চারদিকে দেখুন, নিচের স্টেশনে চাপলে সেখানে চলে যাবেন','Drag to look around. Tap a station below to go straight there')}</p>
<div id="veil"></div>
<div id="stick" {al('হাঁটার জয়স্টিক','Walking joystick')}><i></i></div>
<div id="dock">
<div id="bar"><div id="modes" role="group" {al('কোথা থেকে দেখবেন','Where to watch from')}><button type="button" data-m="out">{two('বাইরে','Outside')}</button><button type="button" data-m="coach">{two('কোচে','In a coach')}</button><button type="button" data-m="cab">{two('চালকের আসনে','Driver’s seat')}</button><button type="button" data-m="station">{two('স্টেশনে','At the station')}</button></div><div id="extra" hidden></div><div id="speed" role="group" {al('ট্রেনের গতি','Train speed')}><button type="button" data-x="1">1×</button><button type="button" data-x="2">2×</button><button type="button" data-x="4">4×</button></div></div>
<nav id="strip" {al('লাইন ৬-এর স্টেশন','Stations of Line 6')}><div id="track"><div id="dots"></div><div id="pos" aria-hidden="true"><svg viewBox="0 0 46 20"><path d="M2 5.500Q2 2 6 2h27q8 0 11 9 1 5-4 5H6q-4 0-4-4z" fill="#fffdf4" stroke="#26262e" stroke-width="2.4"/><path d="M8 6.500h5v4H8zM16 6.500h5v4h-5zM24 6.500h5v4h-5zM32.500 6.500h2q4 0 5.500 4h-7.500z" fill="#26262e"/><path d="M3 13.500h40" stroke="#c4362f" stroke-width="2"/></svg></div></div></nav>
</div>
<div id="load"><p><span class="bn" lang="bn">লাইন ৬</span><span class="en" lang="en">Line 6</span></p><small>{two('ট্রেন আসছে...','The train is coming...')}</small></div>
<section id="info" hidden role="dialog" aria-modal="true" aria-labelledby="i-h"><div>
<button type="button" id="i-x" {al('বন্ধ করুন','Close')}>{SV('<path d="M6 6l12 12M18 6 6 18"/>')}</button>
<h2 id="i-h">{two('উত্তরা থেকে মতিঝিল, পুরো লাইন','Uttara to Motijheel, the whole line')}</h2>
<p class="bn" lang="bn">ঢাকার প্রথম মেট্রো। ২০.১ কিলোমিটার লাইন, পুরোটাই মাটির ওপরে, ১৬টা স্টেশন। উদ্বোধন হয় ২৮ ডিসেম্বর ২০২২, পরদিন থেকে যাত্রী ওঠা শুরু। ২০২৩ সালের ৫ নভেম্বর ট্রেন পৌঁছায় মতিঝিলে। এরপর কমলাপুর পর্যন্ত বাড়ানোর কাজ চলছে, সেই অংশ এই মডেলে নেই।</p>
<p class="en" lang="en">Dhaka's first metro: 20.1 kilometres, all of it above the street, with 16 stations. It was inaugurated on 28 December 2022 and took its first passengers the next day. Trains reached Motijheel on 5 November 2023. The extension to Kamalapur is still being built, so it is not in this model.</p>
<h3>{two('স্টেশন, আর কবে চালু হয়','The stations, and when they opened')}</h3>
<ol>{rows}</ol>
<h3>{two('কতটা আসল?','How real is it?')}</h3>
<p class="bn" lang="bn">লাইনের পথ, স্টেশনের জায়গা, রাস্তা আর লাইনের দুপাশের ১৭০ মিটারের মধ্যে থাকা ভবনগুলোর জায়গা ও আকার ওপেনস্ট্রিটম্যাপ থেকে নেওয়া। বেশির ভাগ ভবনের উচ্চতা, রং আর গাছপালা আন্দাজে। সব স্টেশন একই নকশায় আঁকা, আর ট্রেনের সময় আসল সময়সূচি নয়। মিরপুর ১০-এর আশপাশ বিস্তারিত দেখতে <a href="/projects/map/mirpur-10">মিরপুর ম্যাপে</a> যান।</p>
<p class="en" lang="en">The route, the station positions, the roads, and the place and shape of the buildings within 170 metres of the track come from OpenStreetMap. Most building heights, the colours and the trees are guesses. Every station uses the same drawing, and the trains do not follow the real timetable. For Mirpur 10 in full detail, open the <a href="/projects/map/mirpur-10">Mirpur map</a>.</p>
<h3>{two('সূত্র','Sources')}</h3>
<ul><li><a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap contributors</a></li><li><a href="https://en.wikipedia.org/wiki/List_of_Dhaka_Metro_Rail_stations" target="_blank" rel="noopener">Wikipedia: Dhaka Metro Rail stations</a></li><li><a href="https://www.bssnews.net/news-flash/162996" target="_blank" rel="noopener">BSS, 13 December 2023</a></li><li><a href="https://www.dhakatribune.com/bangladesh/dhaka/335406/all-metro-rail-stations-operational-now" target="_blank" rel="noopener">Dhaka Tribune, 31 December 2023</a></li><li><a href="https://www.tbsnews.net/node/794098" target="_blank" rel="noopener">The Business Standard: Rise of Mirpur</a></li><li><a href="https://mapa-metro.com/en/bangladesh/dhaka/dhaka-metro-map.htm" target="_blank" rel="noopener">Mapa Metro: Dhaka</a></li></ul>
<p class="by">{two('বানিয়েছেন','Built by')} <a href="/">Fardin Raafi</a></p>
</div></section>
<p id="sorry">{two('এই ব্রাউজারে থ্রিডি চলছে না। অন্য ব্রাউজারে চেষ্টা করুন।','3D does not run in this browser. Please try another one.')}</p>
</main>
<script src="/projects/map/line-6.js?v={V}" defer></script>
</body>
</html>
'''
H=H.replace('</body>',TRACK+'\n</body>') if isinstance(TRACK,str) else H
H=H.replace('\u2014','-').replace('\u2013','-')
open('../../projects/map/metro-line-6.html','w').write(H);print(len(H),len(DS),len(T))
