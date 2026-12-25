# Builds projects/map/mirpur-10.html. Story text lives here; the page works without WebGL.
import json,html
V=open('ver.txt').read().strip()
W='https://en.wikipedia.org/wiki/'
TRACK="<script>\n/* site tracker (counts only, no cookies), same as the rest of the site */\n(function () { try { if (!/fardinraafi\\.com$/.test(location.hostname)) return; var r = ''; try { r = document.referrer ? new URL(document.referrer).hostname : ''; } catch (e) {}\nvar b = JSON.stringify({ p: location.pathname, r: r, d: matchMedia('(max-width: 760px)').matches ? 'm' : 'd' }); navigator.sendBeacon && navigator.sendBeacon('/api/track', new Blob([b], { type: 'application/json' })); } catch (e) {} })();\n</script>"
S=[
dict(id='circle',bn='গোলচত্বর',en='The Circle',pbn='মিরপুর ১০ গোলচত্বর',pen='Mirpur 10 Circle',
 b=['চার দিকের রাস্তা এসে এখানে গিঁট বেঁধেছে। ফার্মগেট থেকে এলে সোজা গেলে মিরপুর ১১, ডানে কচুক্ষেত, বাঁয়ে মিরপুর ১। ওপরে মেট্রোর লাইন, মাঝখানে ইংরেজি এক্স অক্ষরের মতো ফুটওভার ব্রিজ, নিচে বাস, রিকশা আর মানুষ।','মিরপুরে কেউ “দশ নম্বরে আছি” বললে বেশির ভাগ সময় এই জায়গাটাই বোঝায়।'],
 e=['Four roads tie themselves into a knot here. Coming up from Farmgate, straight on is Mirpur 11, right is Kachukhet and left is Mirpur 1. The metro crosses overhead, a footbridge shaped like an X sits in the middle, and buses, rickshaws and people fill whatever is left.','When someone in Mirpur says "I am at number ten", this is nearly always the spot they mean.'],
 t=[('জুলাই ২০২৪','July 2024','১৭ জুলাই থেকে মিরপুরে আন্দোলন পুরোদমে শুরু হয়, আর এই মোড় হয়ে ওঠে তার কেন্দ্র। ৫ আগস্ট পর্যন্ত মিরপুরে অন্তত ৪৭ জন নিহত ও প্রায় ৮০০ জন আহত হওয়ার হিসাব দিয়েছে দ্য বিজনেস স্ট্যান্ডার্ড।','The July movement takes hold in Mirpur from the 17th, with this junction at its centre. The Business Standard counted at least 47 people killed and nearly 800 injured across Mirpur by 5 August.'),
    ('আগস্ট ২০২৪','August 2024','পুড়ে যাওয়া ফুটওভার ব্রিজ আর পুলিশ বক্স তখনো কঙ্কালের মতো দাঁড়িয়ে।','The burned footbridge and police box still stand as bare frames.'),
    ('৩০ সেপ্টেম্বর ২০২৬','30 September 2026','ঢাকা উত্তর সিটি করপোরেশন ফুটপাতের দোকান তুলে দেয়। কয়েক সপ্তাহ পরেও বেশির ভাগ ফুটপাত ফাঁকা।','Dhaka North City Corporation clears the footpath stalls. Weeks later most of the pavement is still open.')],
 l=[('ফুটওভার ব্রিজের এক্স আকৃতি আর সিঁড়িগুলো আসল মানচিত্র থেকে নেওয়া।','The X of the footbridge and its stairs follow the real map.'),('চার মুখের গাড়ি পালা করে ছাড়ে। একটু দাঁড়ালেই জ্যাম জমে।','The four arms take turns to move. Wait a little and a jam builds up.')],
 s=[('The Business Standard, September 2024','https://www.tbsnews.net/features/panorama/blood-sweat-and-tears-win-mirpur-945646'),('Voice7 News, August 2024','https://voice7news.tv/bangladesh/news/8078'),('bdnews24, October 2026','https://bdnews24.com/bangladesh/xln8lv8e14'),('Dhaka Tribune, October 2026','https://www.dhakatribune.com/bangladesh/dhaka/421699/no-traffic-jams-unusual-silence-across-mirpur-10')]),
dict(id='metro',bn='মেট্রো স্টেশন',en='Metro Station',pbn='মিরপুর ১০ মেট্রো স্টেশন',pen='Mirpur 10 Metro Station',
 b=['এমআরটি লাইন ৬-এর উড়াল স্টেশন। নিচে বেগম রোকেয়া সরণি, মাঝের তলায় টিকিট, ওপরে ট্রেন। উত্তরে মিরপুর ১১, দক্ষিণে কাজীপাড়া।','এখানে মাটির নিচেও একদিন ট্রেন চলবে। লাইন ৫-এর উত্তর রুটে মিরপুর ১০ হবে পাতাল স্টেশন, আর দুই লাইন মিলবে এখানেই।'],
 e=['An elevated stop on MRT Line 6. Begum Rokeya Sarani runs underneath, tickets are on the middle floor and trains are on top. Mirpur 11 is the next stop north, Kazipara the next one south.','One day trains will run below ground here too. The northern route of Line 5 has an underground station planned at Mirpur 10, where the two lines will meet.'],
 t=[('১ মার্চ ২০২৩','1 March 2023','যাত্রীদের জন্য স্টেশন খুলে দেওয়া হয়।','The station opens to passengers.'),
    ('জুলাই ২০২৪','July 2024','সংঘর্ষের সময় টিকিট মেশিন ও সিগন্যাল নিয়ন্ত্রণ অংশ নষ্ট হয়, স্টেশন বন্ধ হয়ে যায়।','Ticket machines and the signalling control section are wrecked in the clashes and the station shuts.'),
    ('১৫ অক্টোবর ২০২৪','15 October 2024','২ মাস ২৭ দিন পর আবার চালু। মেরামতে খরচ হয় ১ কোটি ২৫ লাখ টাকা।','It reopens after 2 months and 27 days. The repair cost Tk 1.25 crore.'),
    ('সামনে','Ahead','লাইন ৫ উত্তর রুট: ২০ কিলোমিটার, তার মধ্যে সাড়ে ১৩ কিলোমিটার মাটির নিচে।','Line 5 Northern Route: 20 km in all, 13.5 km of it underground.')],
 l=[('মানচিত্রের পুব আর পশ্চিমের কাটা ধারে জোড়া গোল গর্ত দেখুন। লাইন ৫-এর সুড়ঙ্গ ওই পথেই যাওয়ার কথা।','Look at the cut east and west edges of the map for a pair of round holes. That is where the Line 5 tunnels are planned to pass.'),('ট্রেন এক ধার দিয়ে ঢোকে, স্টেশনে থামে, আরেক ধার দিয়ে বেরিয়ে যায়।','Trains come in at one edge, stop at the station and leave at the other.')],
 s=[('Wikipedia: Mirpur 10 metro station',W+'Mirpur_10_metro_station'),('Dhaka Tribune, October 2024','https://www.dhakatribune.com/bangladesh/dhaka/361921/mirpur-10-metro-station-reopens-at-a-cost-of'),('BSS, October 2024','https://www.bssnews.net/news-flash/216360'),('BSS on MRT Line 5 North','https://www.bssnews.net/news/300000')]),
dict(id='stadium',bn='শের-ই-বাংলা স্টেডিয়াম',en='Sher-e-Bangla Stadium',pbn='শের-ই-বাংলা জাতীয় ক্রিকেট স্টেডিয়াম',pen='Sher-e-Bangla National Cricket Stadium',
 b=['বাংলাদেশ ক্রিকেটের ঘর। শুরুটা কিন্তু ফুটবল দিয়ে, মাঠ ছিল চারকোনা। ২০০৪ সালে ক্রিকেট বোর্ড দায়িত্ব নিয়ে মাঠটাকে নতুন করে গড়ে।','বৃষ্টির পরেও এখানে খেলা দ্রুত শুরু হয়, তার কারণ মাটির নিচে। প্রায় তিন ফুট লাল মাটি তুলে পাইপ বসিয়ে তার ওপর পাথরকুচি, বালি আর ঘাস দেওয়া হয়েছে।'],
 e=['The home of Bangladesh cricket. It started out as a football ground, and a rectangular one. The cricket board took it over in 2004 and rebuilt it.','Play restarts quickly after rain here, and the reason is underground: about three feet of red clay was dug out and replaced with pipes, stone chips, sand and grass.'],
 t=[('১৯৮৮','1988','ফুটবলের জন্য তৈরি, প্রথম আসর এশিয়ান ক্লাব চ্যাম্পিয়নশিপ।','Built for football. Its first matches are in the Asian Club Championship.'),
    ('ডিসেম্বর ২০০৬','December 2006','প্রথম ওয়ানডে, প্রতিপক্ষ জিম্বাবুয়ে।','First one-day international, against Zimbabwe.'),
    ('মে ২০০৭','May 2007','প্রথম টেস্ট, প্রতিপক্ষ ভারত।','First Test, against India.'),
    ('২০১১','2011','বিশ্বকাপের ছয়টি ম্যাচ বসে এখানে।','Six World Cup matches are played here.'),
    ('১৭ জানুয়ারি ২০১৮','17 January 2018','শততম ওয়ানডে। এত দ্রুত শততে পৌঁছায়নি আর কোনো মাঠ।','The 100th ODI. No ground had reached a hundred faster.')],
 l=[('নাম এসেছে শেরেবাংলা এ কে ফজলুল হকের উপাধি থেকে।','The name honours A. K. Fazlul Huq, known as Sher-e-Bangla, the Tiger of Bengal.'),('স্টেডিয়ামের গেট থেকে গোলচত্বরের দিকে পুরোনো বইয়ের সারি। নীলক্ষেতের বাইরে ঢাকায় এমন বাজার কমই আছে।','A row of second-hand bookstalls runs from the stadium gate towards the circle, one of only a few such markets in Dhaka.')],
 s=[('Wikipedia: Sher-e-Bangla National Cricket Stadium',W+'Sher-e-Bangla_National_Cricket_Stadium'),('Prothom Alo, January 2018','https://en.prothomalo.com/sports/Mirpur-stadium-to-cross-100-ODIs-Wednesday'),('The Daily Star on the book market','https://images.thedailystar.net/node/3692261')]),
dict(id='benarasi',bn='বেনারসি পল্লী',en='Benarasi Palli',pbn='মিরপুর বেনারসি পল্লী',pen='Mirpur Benarasi Palli',
 b=['ঢাকার বহু বিয়ের শাড়ির গল্প শুরু হয় এই গলিতে। ১৯৪৭-এর দেশভাগের পর বেনারস থেকে আসা কারিগরেরা মিরপুরে বসতি গড়েন, সঙ্গে আনেন কাতান আর বেনারসি বোনার বিদ্যা। পরে স্থানীয়রাও সেই কাজ শেখেন।','দোকান বেড়েছে, তাঁত কমেছে। ২০১৪ সালের এক হিসাবে তাঁতি সাত হাজার থেকে নেমে দেড় হাজারের মতো, আর বেশির ভাগ শাড়িই আসে ভারত থেকে।'],
 e=['Plenty of Dhaka weddings begin in this lane. After Partition in 1947, weavers from Benaras settled in Mirpur and brought the craft of katan and benarasi saris with them. Local people learned it from them.','The shops have multiplied while the looms have thinned out. A 2014 count put the weavers at about 1,500, down from some 7,000, and most of the saris on sale came from India.'],
 t=[('১৯৪৭-এর পর','After 1947','বেনারসের কারিগরেরা মিরপুরে এসে তাঁত বসান।','Weavers from Benaras set up their looms in Mirpur.'),
    ('২০০২','2002','“দেবদাস” ছবির বেশ কিছু শাড়ি বোনা হয় এখানকার কারিগরের হাতে।','A number of the saris in the film Devdas are woven by artisans from here.'),
    ('২০১৪','2014','তাঁত বোর্ডের হিসাবে চালু হস্তচালিত তাঁত ১৯৩টি, বন্ধ ৩ হাজার ৮৭৩টি।','The Handloom Board counts 193 working handlooms and 3,873 idle ones.')],
 l=[('গেটের পাশে টিনের চালার নিচে একটা তাঁত বসানো আছে।','There is a handloom under a tin roof beside the gate.'),('গলির নাম, দোকানের সারি আর মসজিদ আসল মানচিত্রের জায়গাতেই।','The lane, the rows of shops and the mosque sit where the real map has them.')],
 s=[('Prothom Alo on Benarasi Palli','https://en.prothomalo.com/bangladesh/Mirpur-Benaras-Palli-saris-mostly-Indian'),('Prothom Alo, photo story','https://en.prothomalo.com/photo/3z26wq49wv')]),
dict(id='shah-ali',bn='শাহ আলী প্লাজা',en='Shah Ali Plaza',pbn='শাহ আলী প্লাজা',pen='Shah Ali Plaza',
 b=['গোলচত্বরের কোনায় ইংরেজি এল অক্ষরের মতো নয়তলা মার্কেট। চোখ এড়ানোর উপায় নেই, তাই পথ চেনাতেও কাজে লাগে।','নামটা এসেছে সুফি সাধক হজরত শাহ আলী বাগদাদির নাম থেকে, যাঁর মাজার মিরপুর ১-এ। পাশের থানাটাও তাঁর নামে।'],
 e=['A nine-storey, L-shaped market on the corner of the circle. It is hard to miss, so it is as handy for giving directions as it is for shopping.','The name is that of the Sufi saint Shah Ali Baghdadi, whose shrine is over in Mirpur 1. A neighbouring police thana is named after him too.'],
 t=[('১৮০৬','1806','মিরপুর ১-এ শাহ আলীর মাজার সংস্কার করেন নায়েব নাজিম জেসারত খান। এই মাজার ঘিরেই পুরোনো মিরপুর জমে ওঠে।','Nayeb Nazim Jesarat Khan renovates the shrine in Mirpur 1. Old Mirpur had grown up around it.'),
    ('২০০৫','2005','তাঁর নামে শাহ আলী থানা গঠিত হয়।','Shah Ali Thana is formed and named after him.')],
 l=[('ভবনের এল আকৃতি আর তলার সংখ্যা ওপেনস্ট্রিটম্যাপ থেকে নেওয়া।','The L shape and the number of floors come from OpenStreetMap.'),('রাস্তার ওপারের গলিটাই ফলপট্টি।','The lane across the road is Folpotti, the fruit row.')],
 s=[('Banglapedia: Shah Ali Thana','https://en.banglapedia.org/index.php/Shah_Ali_Thana'),('The Business Standard, Rise of Mirpur','https://www.tbsnews.net/node/794098'),('BDStall market list','https://www.bdstall.com/market/list/')]),
dict(id='fire-service',bn='ফায়ার সার্ভিস',en='Fire Service',pbn='ফায়ার সার্ভিস ও সিভিল ডিফেন্স কমপ্লেক্স',pen='Fire Service and Civil Defence Complex',
 b=['মেট্রো স্টেশনের ঠিক পাশেই লাল দরজার গ্যারেজ, ব্যারাক আর মাঠ। দেশের বহু অগ্নিনির্বাপক কর্মীর প্রশিক্ষণ হয়েছে এই মাঠে।','এই চত্বরে আহত কর্মীদের জন্য পাঁচতলা একটা বার্ন হাসপাতালও তোলা হয়েছিল। পরে সেটা হাসপাতাল না হয়ে অফিস আর ক্লাসরুম হয়ে যায়।'],
 e=['Red garage doors, barracks and a yard, right next to the metro station. A great many of the country\'s firefighters have trained here.','A five-storey burn hospital for injured crew was put up on the same grounds. It ended up as offices and classrooms instead.'],
 t=[('৯ এপ্রিল ১৯৮১','9 April 1981','ফায়ার সার্ভিস, সিভিল ডিফেন্স আর সড়ক বিভাগের উদ্ধারকারী দল এক হয়ে নতুন অধিদপ্তর হয়।','The fire service, civil defence and the roads department\'s rescue unit merge into one directorate.'),
    ('২০১২','2012','চত্বরে বার্ন হাসপাতালের প্রকল্প নেওয়া হয়।','The burn hospital project begins on the grounds.'),
    ('জুলাই ২০২৬','July 2026','মিরপুরে ভূমিকম্প সহনীয় নতুন সদর দপ্তরের কাজ চলছে, প্রশিক্ষণ সরেছে পূর্বাচলে।','An earthquake-resistant headquarters is being built in Mirpur, and training has moved to Purbachal.')],
 l=[('ব্যারাকের বাঁকা নকশাটা মানচিত্রে যেমন, এখানেও তেমন।','The long barracks block has the same footprint as on the map.'),('টাওয়ারটা আমার কল্পনা। মই বেয়ে ওঠার মহড়া বোঝাতে বসানো।','The drill tower is my own addition, to show what the yard was for.')],
 s=[('Daily Sun on the 1981 merger','https://www.daily-sun.com/printversion/details/799740'),('Prothom Alo on the burn hospital','https://en.prothomalo.com/amp/story/bangladesh/tk-240m-burn-hospital-turned-into-fire-brigade-office'),('BSS, July 2026','https://www.bssnews.net/special-stories/410245')]),
dict(id='furniture',bn='ফার্নিচার পাড়া',en='Furniture Row',pbn='বেগম রোকেয়া সরণির ফার্নিচার পাড়া',pen='Furniture Row on Begum Rokeya Sarani',
 b=['তালতলা থেকে মিরপুর ১০ পর্যন্ত এই রাস্তা বহু বছর ধরে ফার্নিচার দোকানের সবচেয়ে বড় ঠিকানা। খাট, সোফা, আলমারি, দরজা, সব ফুটপাত ছুঁয়ে সাজানো।','রাস্তার নাম নারীশিক্ষার পথিকৃৎ বেগম রোকেয়ার নামে। মেট্রো আসার পর মাথার ওপরের আকাশটা বদলেছে, নিচের দরদাম বদলায়নি।'],
 e=['From Taltola up to Mirpur 10, this road has long been the city\'s biggest strip of furniture shops. Beds, sofas, wardrobes and doors come right up to the pavement.','It is named after Begum Rokeya, who fought for the education of girls. The metro changed the sky above it. The bargaining below is the same as ever.'],
 t=[('১৯৭০-এর দশক','1970s','রাস্তার নাম রাখা হয় বেগম রোকেয়ার নামে।','The road is named after Begum Rokeya.'),
    ('২০২২ থেকে ২০২৩','2022 to 2023','সড়কের মাঝ বরাবর মেট্রোরেল চালু হয়।','The metro starts running down the middle of the road.')],
 l=[('ফুটপাতে সোফা, খাট, আলমারি, দরজা আর ডাইনিং টেবিল গুনে দেখুন।','Count the sofas, beds, wardrobes, doors and dining tables on the pavement.')],
 s=[('The Daily Star, February 2024 (PDF)','https://epfs.thedailystar.net/TDS/2024/02/24/Bangladesh/MAI/5_16/9eb0167e5b02e501_16.pdf'),('Wikipedia: List of streets in Dhaka',W+'List_of_streets_in_Dhaka')]),
dict(id='abu-taleb',bn='শহীদ আবু তালেব উচ্চ বিদ্যালয়',en='Shaheed Abu Taleb High School',pbn='শহীদ আবু তালেব উচ্চ বিদ্যালয়',pen='Shaheed Abu Taleb High School',
 b=['বেনারসি পল্লীর গায়ে লাগানো এই স্কুলের নাম সাংবাদিক খন্দকার আবু তালেবের নামে। তিনি ছিলেন দৈনিক ইত্তেফাকের প্রধান প্রতিবেদক, আর পূর্ব পাকিস্তান সাংবাদিক ইউনিয়নের সাধারণ সম্পাদক।','১৯৭১ সালের ২৯ মার্চ মিরপুরেই তাঁকে ধরে নিয়ে হত্যা করা হয়।'],
 e=['This school beside Benarasi Palli is named after the journalist Khondakar Abu Taleb. He was chief reporter of the Daily Ittefaq and general secretary of the East Pakistan journalists\' union.','On 29 March 1971 he was seized here in Mirpur and killed.'],
 t=[('২৩ মার্চ ১৯২১','23 March 1921','সাতক্ষীরার সাতানি গ্রামে আবু তালেবের জন্ম।','Abu Taleb is born in Satani, Satkhira.'),
    ('২৯ মার্চ ১৯৭১','29 March 1971','মিরপুরে তিনি শহীদ হন।','He is killed in Mirpur.'),
    ('১ জানুয়ারি ১৯৭৫','1 January 1975','তাঁর নামে স্কুলের যাত্রা শুরু।','The school named after him is founded.'),
    ('২১ জুন ২০০৭','21 June 2007','কাছের জল্লাদখানা বধ্যভূমি স্মৃতিপীঠ খুলে দেয় মুক্তিযুদ্ধ জাদুঘর। ১৯৯৯ সালে সেখানে ৭০টি মাথার খুলি ও ৫ হাজার ৩৯২টি হাড় পাওয়া যায়।','The Liberation War Museum opens the Jalladkhana killing field memorial nearby. In 1999, 70 skulls and 5,392 bones had been recovered there.')],
 l=[('জল্লাদখানা স্মৃতিপীঠ এই মানচিত্রের পুব ধারের একটু বাইরে, স্কুল থেকে প্রায় ৬০০ মিটার। সুযোগ হলে একবার যাবেন।','The Jalladkhana memorial is just past the eastern edge of this map, about 600 metres from the school. It is worth going.')],
 s=[('Shaheed Abu Taleb High School','https://sathsc.edu.bd/'),('Banglapedia: Khondakar Abu Taleb','https://en.banglapedia.org/index.php/Taleb,_Khondakar_Abu'),('School record, Sohopathi','https://www.sohopathi.com/shaheed-abu-taleb-high-school/'),('Wikipedia: Jalladkhana Killing Field',W+'Jalladkhana_Killing_field')]),
dict(id='bmis',bn='ব্যাপটিস্ট মিশন স্কুল',en='Baptist Mission School',pbn='ব্যাপটিস্ট মিশন ইন্টিগ্রেটেড স্কুল',pen='Baptist Mission Integrated School',
 b=['সেনপাড়া পর্বতার ভেতরে, সবুজ উঠান ঘিরে একটা স্কুল। এখানে দৃষ্টিপ্রতিবন্ধী মেয়েরা থাকে, পড়ে, গান শেখে, আর বড় হয়ে সবার সঙ্গে একই ক্লাসে বসে।','শুরুটা হয়েছিল ভাড়া বাড়িতে, মাত্র পাঁচজন মেয়েকে নিয়ে।'],
 e=['Inside Senpara Parbata there is a school built around a green courtyard. Girls who are blind live here, study here and learn music, and as they grow older they share classrooms with sighted pupils.','It began in a rented house with five girls.'],
 t=[('১৯৭৭','1977','ভেরোনিকা ক্যাম্পবেল পাঁচজন ছাত্রী নিয়ে ব্যাপটিস্ট সংঘ স্কুল ফর ব্লাইন্ড গার্লস শুরু করেন।','Veronica Campbell starts the Baptist Sangha School for Blind Girls with five pupils.'),
    ('২০০৭','2007','সবার জন্য সমন্বিত শিক্ষা চালু হয়, স্কুলের নামও বদলায়।','Blind and sighted children begin learning together, and the school takes its present name.')],
 l=[('একটু উত্তর-পশ্চিমে লাল চালের গির্জাটা বাংলাদেশ ব্যাপটিস্ট চার্চ সংঘের।','The red-roofed church a little to the north-west belongs to the Bangladesh Baptist Church Sangha.')],
 s=[('Bangladesh Baptist Church Sangha','https://bbcs.org.bd/institutions/school/baptist-mission-integrated-school,-dhaka.html'),('Dhaka Tribune, June 2023','https://www.dhakatribune.com/bangladesh/313706/eyes-of-dreams-visually-impaired-children'),('BMS World Mission','https://www.bmsworldmission.org/news_tag/women/')]),
dict(id='radda',bn='রাড্ডা',en='RADDA',pbn='রাড্ডা এমসিএইচ-এফপি সেন্টার',pen='RADDA MCH-FP Centre',
 b=['মিরপুরের কয়েক প্রজন্মের মায়েরা সন্তানকে টিকা দিতে এখানে এসেছেন। নামটা সুইডিশ, এসেছে “রেড্ডা বার্নেন” থেকে, মানে শিশুদের বাঁচাও।','বিদেশি সহায়তা ধীরে ধীরে বন্ধ হওয়ার পরও কেন্দ্রটা দেশি ট্রাস্ট হিসেবে চলছে।'],
 e=['Generations of Mirpur mothers have brought their babies here for vaccines. The name is Swedish, from Rädda Barnen, which means save the children.','The foreign funding wound down over the years, and the centre carried on as a Bangladeshi trust.'],
 t=[('১৯৭৪','1974','রেড্ডা বার্নেন মিরপুরে মা ও শিশুস্বাস্থ্যের কেন্দ্র চালু করে।','Rädda Barnen opens a mother and child health project in Mirpur.'),
    ('২০০৪','2004','সুইডিশ সহায়তা পুরোপুরি শেষ হয়।','Swedish support ends completely.'),
    ('সেপ্টেম্বর ২০২৬','September 2026','মিরপুর ১-এর শাখা রাতে হামলা চালিয়ে ভেঙে ফেলা হয়। কয়েক দিনের মধ্যে ভাঙা ঘরেই আবার টিকা দেওয়া শুরু হয়।','Its branch in Mirpur 1 is attacked at night and demolished. Within days staff are vaccinating children again in the damaged rooms.')],
 l=[('মিরপুর ১০-এর এই ভবনটাই রাড্ডার মূল কেন্দ্র।','This building in Mirpur 10 is the main centre.')],
 s=[('RADDA annual report 2013','https://de.slideshare.net/karlasandoval5876/radda-annual-report'),('Prothom Alo, September 2026','https://en.prothomalo.com/bangladesh/city/3csavph4zm'),('Dhaka Tribune, September 2026','https://www.dhakatribune.com/bangladesh/420914/%E2%80%98i-brought-my-children-here.-then-my-grandchild%E2%80%99')]),
dict(id='swimming',bn='জাতীয় সুইমিং কমপ্লেক্স',en='National Swimming Complex',pbn='সৈয়দ নজরুল ইসলাম জাতীয় সুইমিং কমপ্লেক্স',pen='Syed Nazrul Islam National Swimming Complex',
 b=['ক্রিকেট মাঠের পাশেই দেশের প্রধান সাঁতারের পুল। খোলা আকাশের নিচে আট লেনের পুল, দুই পাশে গ্যালারি, আর ডাইভিংয়ের জন্য আলাদা পুল।','নাম রাখা হয়েছে মুক্তিযুদ্ধকালীন সরকারের ভারপ্রাপ্ত রাষ্ট্রপতি সৈয়দ নজরুল ইসলামের নামে।'],
 e=['The country\'s main swimming venue, one door along from the cricket. It has an open-air pool with eight lanes, stands on both sides and a separate pool for diving.','It is named after Syed Nazrul Islam, acting president of the wartime government in 1971.'],
 t=[('১৯৯৩','1993','ষষ্ঠ সাফ গেমস উপলক্ষে তৈরি।','Built for the sixth South Asian Games.'),
    ('২০১৭','2017','সংস্কারের দ্বিতীয় ধাপ শুরু।','A second round of renovation begins.')],
 l=[('পুলের আকার আর গ্যালারির বাঁক আসল মাপে আঁকা।','The pools and the curve of the stands are drawn to scale.')],
 s=[('Wikipedia: Syed Nazrul Islam National Swimming Complex',W+'Syed_Nazrul_Islam_National_Swimming_Complex')]),
dict(id='indoor',bn='সোহরাওয়ার্দী ইনডোর',en='Suhrawardi Indoor Stadium',pbn='শহীদ সোহরাওয়ার্দী ইনডোর স্টেডিয়াম',pen='Shaheed Suhrawardi Indoor Stadium',
 b=['বাইরে থেকে বড় একটা গুদামের মতো, ভেতরে ভলিবল, জিমন্যাস্টিকস আর মার্শাল আর্ট। পাঁচ হাজার দর্শক বসতে পারে।','২০২৫ সালে চার ফেডারেশনের যৌথ ক্যাম্পে পাশাপাশি চারটি ম্যাটে রোজ একশর বেশি খেলোয়াড় অনুশীলন করতেন।'],
 e=['From outside it could be a big warehouse. Inside it is volleyball, gymnastics and martial arts, with room for five thousand people.','In a joint camp in 2025, four federations laid four mats side by side and more than a hundred athletes trained on them every day.'],
 t=[('২০১১','2011','এখানে নারী জিমন্যাস্টদের আসর বসে।','Women gymnasts compete here.'),
    ('২০১৬','2016','আন্তর্জাতিক ভলিবল টুর্নামেন্টের সময় স্টেডিয়ামের কিছু ক্ষতি হয়।','The building takes some damage during an international volleyball tournament.')],
 l=[('মেট্রো থেকে উত্তরে তাকালে বাঁ দিকে এই নীল ছাদটাই চোখে পড়ে।','Look north from the metro and this is the big roof on the left.')],
 s=[('Wikipedia: Shaheed Suhrawardi Indoor Stadium',W+'Shaheed_Suhrawardi_Indoor_Stadium'),('The Daily Star, 2025','https://www.thedailystar.net/sports/more-sports/news/half-venue-athletes-too-many-3978191')]),
]
XY={'circle':(-4,-16),'metro':(-37,-148),'stadium':(-513,3),'benarasi':(152,-372),'shah-ali':(42,28),'fire-service':(-184,-28),'furniture':(104,250),'abu-taleb':(62,-323),'bmis':(-2,272),'radda':(113,-64),'swimming':(-323,-3),'indoor':(-228,-519)}
TY={'metro':'TrainStation','stadium':'StadiumOrArena','abu-taleb':'HighSchool','bmis':'School','radda':'MedicalClinic','fire-service':'FireStation','shah-ali':'ShoppingCenter','swimming':'SportsActivityLocation','indoor':'StadiumOrArena'}
BD='০১২৩৪৫৬৭৮৯';bn=lambda n:''.join(BD[int(c)] if c.isdigit() else c for c in str(n))
e=lambda s:html.escape(s,quote=False)
two=lambda b,n,tag='span',c='':f'<{tag} class="bn{c}" lang="bn">{e(b)}</{tag}><{tag} class="en{c}" lang="en">{e(n)}</{tag}>'
def story(i,s):
    o=[f'<article class="story" id="story-{s["id"]}">',f'<header><b class="no" aria-hidden="true">{bn(i)}</b><h2>{two(s["pbn"],s["pen"])}</h2><p class="other"><span class="bn" lang="en">{e(s["pen"])}</span><span class="en" lang="bn">{e(s["pbn"])}</span></p></header>']
    o+=[f'<p class="bn" lang="bn">{e(p)}</p>' for p in s['b']]+[f'<p class="en" lang="en">{e(p)}</p>' for p in s['e']]
    o.append(f'<h3>{two("সময়ের দাগ","Timeline")}</h3><ol class="tl">'+''.join(f'<li><b>{two(a,b)}</b>{two(c,d)}</li>' for a,b,c,d in s['t'])+'</ol>')
    o.append(f'<h3>{two("মডেলে খেয়াল করুন","Look for this in the model")}</h3><ul class="lk">'+''.join(f'<li>{two(a,b)}</li>' for a,b in s['l'])+'</ul>')
    o.append(f'<h3>{two("সূত্র","Sources")}</h3><ul class="src">'+''.join(f'<li><a href="{html.escape(u)}" target="_blank" rel="noopener">{e(n)}</a></li>' for n,u in s['s'])+'</ul>')
    o.append(f'<button type="button" class="tomap" data-l="{s["id"]}" hidden>{two("মডেলে দেখুন","See it in 3D")}</button></article>');return '\n'.join(o)
U='https://fardinraafi.com/projects/map/mirpur-10';IMG='https://fardinraafi.com/misc_img/og/mirpur-10-v1.jpg'
T='Mirpur 10 in 3D: an interactive miniature of Dhaka | মিরপুর ১০'
DS='Explore Mirpur 10, Dhaka as a hand-drawn 3D miniature: real streets, 12 landmarks with sourced stories in Bangla and English, a running metro, and traffic you can follow.'
ld={"@context":"https://schema.org","@graph":[{"@id":"https://fardinraafi.com/#website","@type":"WebSite","url":"https://fardinraafi.com/","name":"Fardin Rahman Khan Raafi"},{"@id":"https://fardinraafi.com/#person","@type":"Person","name":"Fardin Rahman Khan Raafi","url":"https://fardinraafi.com/"},
 {"@type":["WebPage","LearningResource"],"@id":U+"#page","url":U,"name":T,"description":DS,"inLanguage":["bn","en"],"isPartOf":{"@id":"https://fardinraafi.com/#website"},"author":{"@id":"https://fardinraafi.com/#person"},"primaryImageOfPage":IMG,"datePublished":"2026-12-25","dateModified":"2026-12-25","mainEntity":{"@id":U+"#map"}},
 {"@type":"Map","@id":U+"#map","name":"Mirpur 10 in miniature","alternateName":"মিরপুর ১০","mapType":"https://schema.org/VenueMap","url":U,"image":IMG,"inLanguage":["bn","en"],"creator":{"@id":"https://fardinraafi.com/#person"},"isAccessibleForFree":True,"isBasedOn":"https://www.openstreetmap.org/copyright","about":{"@type":"Place","name":"Mirpur 10, Dhaka","geo":{"@type":"GeoCoordinates","latitude":23.80709,"longitude":90.36861},"address":{"@type":"PostalAddress","addressLocality":"Dhaka","postalCode":"1216","addressCountry":"BD"}}},
 {"@type":"ItemList","name":"12 landmarks of Mirpur 10","numberOfItems":12,"itemListElement":[{"@type":"ListItem","position":i,"item":{"@type":TY.get(s['id'],'Place'),"name":s['pen'],"alternateName":s['pbn'],"url":U+'#'+s['id'],"description":s['e'][0],"geo":{"@type":"GeoCoordinates","latitude":round(23.80695-XY[s['id']][1]/110750,5),"longitude":round(90.36865+XY[s['id']][0]/101800,5)},"address":{"@type":"PostalAddress","addressLocality":"Mirpur, Dhaka","addressCountry":"BD"}}} for i,s in enumerate(S,1)]},
 {"@type":"BreadcrumbList","itemListElement":[{"@type":"ListItem","position":1,"name":"Home","item":"https://fardinraafi.com/"},{"@type":"ListItem","position":2,"name":"Projects","item":"https://fardinraafi.com/projects"},{"@type":"ListItem","position":3,"name":"Mirpur 10 in miniature","item":U}]}]}
lab=lambda b,n:f'data-bn="{html.escape(b)}" data-en="{html.escape(n)}"'
al=lambda b,n:f'data-abn="{html.escape(b)}" data-aen="{html.escape(n)}" aria-label="{html.escape(n)}" title="{html.escape(n)}"'
I=dict(day='<svg viewBox="0 0 24 24"><path d="M15.5 3.6a8.6 8.6 0 1 0 5 12.3A7.2 7.2 0 0 1 15.5 3.6z"/></svg>',home='<svg viewBox="0 0 24 24"><path d="M4 9.5 12 4l8 5.5M6 9v10h12V9M10 19v-5h4v5"/></svg>',plus='<svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg>',minus='<svg viewBox="0 0 24 24"><path d="M5 12h14"/></svg>',x='<svg viewBox="0 0 24 24"><path d="m6 6 12 12M18 6 6 18"/></svg>',dog='<svg viewBox="0 0 24 24"><path d="M3 9.5 5 7l3 1v3h7l4-1.5M8 11v8M6 11.5V19M15 12v7M17.500 11v8M19 9.500 20.500 6"/></svg>',train='<svg viewBox="0 0 24 24"><path d="M6 4h12v12H6zM6 10h12M9 16l-2.500 4M15 16l2.500 4M9 13h.1M15 13h.1"/></svg>',down='<svg viewBox="0 0 24 24"><path d="m6 9 6 6 6-6"/></svg>',l='<svg viewBox="0 0 24 24"><path d="m14 6-6 6 6 6"/></svg>',r='<svg viewBox="0 0 24 24"><path d="m10 6 6 6-6 6"/></svg>')
H=f'''<!DOCTYPE html>
<html lang="en" data-l="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>{T}</title>
<meta name="description" content="{DS}">
<meta name="author" content="Fardin Rahman Khan Raafi">
<meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1">
<link rel="canonical" href="{U}">
<meta name="geo.region" content="BD-13"><meta name="geo.placename" content="Mirpur 10, Dhaka"><meta name="geo.position" content="23.80709;90.36861">
<meta name="theme-color" content="#ece4d0">
<link rel="icon" type="image/png" href="/misc_img/site_favicon.png">
<link rel="apple-touch-icon" href="/misc_img/site_favicon.png">
<meta property="og:type" content="website"><meta property="og:locale" content="en_US"><meta property="og:locale:alternate" content="bn_BD">
<meta property="og:site_name" content="Fardin Rahman Khan Raafi">
<meta property="og:url" content="{U}">
<meta property="og:title" content="মিরপুর ১০ in miniature: a 3D town you can walk around">
<meta property="og:description" content="Real streets, 12 landmarks, a running metro, rickshaws with number plates and nine street dogs to find. In Bangla and English.">
<meta property="og:image" content="{IMG}"><meta property="og:image:width" content="2400"><meta property="og:image:height" content="1260"><meta property="og:image:alt" content="A hand-drawn 3D miniature of Mirpur 10, Dhaka, with the metro line, the cricket stadium and the circle">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:site" content="@fardin_raafi">
<meta name="twitter:title" content="মিরপুর ১০ in miniature: a 3D town you can walk around">
<meta name="twitter:description" content="Real streets, 12 landmarks, a running metro, rickshaws with number plates and nine street dogs to find.">
<meta name="twitter:image" content="{IMG}">
<script type="application/ld+json">{json.dumps(ld,ensure_ascii=False,separators=(',',':'))}</script>
<script>(function(d){{var l;try{{l=localStorage.getItem('town-lang')}}catch(e){{}}if(!l)l=(navigator.languages||[]).some(function(x){{return /^bn/i.test(x)}})?'bn':'en';d.dataset.l=l;d.classList.add('js')}})(document.documentElement)</script>
<link rel="preload" as="font" type="font/woff2" crossorigin href="/fonts/hind-siliguri-bengali-600-normal.woff2">
<link rel="preload" as="fetch" crossorigin href="/projects/map/mirpur-10-data.json?v={V}">
<link rel="stylesheet" href="/projects/map/mirpur-10.css?v={V}">
</head>
<body>
<a class="skip" href="#stories">{two('সরাসরি গল্পে যান','Skip to the stories')}</a>
<main>
<section id="stage" aria-label="Interactive 3D miniature of Mirpur 10">
<canvas id="c" data-src="/projects/map/mirpur-10-data.json?v={V}" aria-hidden="true"></canvas>
<div id="marks"></div>
<header id="top">
<a class="back" href="/projects" {al('সব প্রজেক্ট','All projects')}>{I['l']}<span>fardinraafi.com</span></a>
<h1><span class="big" lang="bn">মিরপুর ১০</span> <span class="sub"><span class="en" lang="en">Mirpur 10, Dhaka, in miniature</span><span class="bn" lang="bn">ঢাকার একটুকরো, কাগজে আঁকা</span></span></h1>
<p id="live" aria-live="off"></p>
<p id="sorry">{two("এই ব্রাউজারে থ্রিডি চলছে না, তবে সব গল্প নিচে আছে।","This browser cannot show the 3D town, but every story is below.")}</p>
</header>
<div id="tools">
<div id="b-lang" role="group" aria-label="Language, ভাষা"><button type="button" data-v="bn" lang="bn">বাংলা</button><button type="button" data-v="en" lang="en">English</button></div>
<button type="button" class="ic" id="b-day" aria-pressed="false" {al('দিন বা রাত','Day or night')}>{I['day']}</button>
<button type="button" class="ic" id="b-home" {al('পুরো মহল্লা দেখুন','See the whole town')}>{I['home']}</button>
<button type="button" class="ic z" id="b-in" {al('কাছে আনুন','Zoom in')}>{I['plus']}</button>
<button type="button" class="ic z" id="b-out" {al('দূরে নিন','Zoom out')}>{I['minus']}</button>
</div>
<div id="find"><button type="button" id="b-dog">{I['dog']}<span {lab('পথের কুকুর','Street dogs')}>Street dogs</span> <b>0/9</b></button><button type="button" id="b-train">{I['train']}<span {lab('মেট্রো ধরুন','Ride the metro')}>Ride the metro</span></button></div>
<p id="hint"><span class="pc" {lab('টেনে ঘোরান, স্ক্রল করে কাছে যান, ডান বাটনে সরান। গাড়ি, মানুষ বা কুকুরে ক্লিক করলেই পিছু নেবে।','Drag to turn, scroll to zoom, right-drag to move. Click any vehicle, person or dog to follow it.')}></span><span class="ph" {lab('এক আঙুলে ঘোরান, দুই আঙুলে সরান ও জুম করুন। যেকোনো গাড়িতে চাপ দিন।','One finger turns, two fingers move and zoom. Tap any vehicle to follow it.')}></span></p>
<nav id="strip" aria-label="Landmarks, দেখার জায়গা">{''.join(f'<a href="#story-{s["id"]}" data-l="{s["id"]}"><i>{bn(i)}</i>{two(s["bn"],s["en"])}</a>' for i,s in enumerate(S,1))}<a class="more" href="#stories" id="b-more">{two('সব গল্প পড়ুন','Read all the stories')}{I['down']}</a></nav>
<div id="card" hidden role="dialog" aria-label="Following"><button type="button" class="ic" id="c-close" {al('বন্ধ করুন','Close')}>{I['x']}</button><div id="card-b"></div><div class="act"><button type="button" id="c-follow">Follow</button><button type="button" id="c-next">Next</button></div></div>
<aside id="panel" hidden aria-label="Landmark"><div id="panel-b" tabindex="0"></div><div class="pn"><button type="button" class="ic" id="p-prev" {al('আগেরটি','Previous landmark')}>{I['l']}</button><button type="button" class="ic" id="p-next" {al('পরেরটি','Next landmark')}>{I['r']}</button><button type="button" id="p-close" {lab('মহল্লায় ফিরুন','Back to the town')}>Back to the town</button></div></aside>
<div id="tip" hidden></div>
<div id="load"><p lang="bn">মিরপুর ১০</p><span>{two('রাস্তা আঁকা হচ্ছে','Drawing the streets')}</span></div>
</section>
<section id="stories">
<div class="intro">
<h2>{two('বারোটা জায়গা, একটা গোলচত্বর','Twelve places around one circle')}</h2>
<p class="bn" lang="bn">এই মডেলের রাস্তা, ভবনের মাপ আর মেট্রোর পথ আসল মানচিত্র থেকে নেওয়া, প্রতিটি দিকে মোটামুটি ৫০০ মিটার। নিচে প্রতিটি জায়গার ছোট গল্প, আর গল্প যেখান থেকে এসেছে তার লিংক।</p>
<p class="en" lang="en">The streets, the building footprints and the metro line in this model come from the real map, roughly 500 metres in every direction. Below is a short story for each place, with links to where the story came from.</p>
</div>
<div class="grid">
{chr(10).join(story(i,s) for i,s in enumerate(S,1))}
</div>
<div class="about" id="about">
<h2>{two('কতটা সত্যি, কতটা আঁকা','What is real and what is drawn')}</h2>
<div class="bn" lang="bn"><p><strong>আসল:</strong> রাস্তা ও রাস্তার নাম, ৩ হাজার ৬০০-র বেশি ভবনের মাপ, মেট্রোর লাইন, ফুটওভার ব্রিজ, খেলার মাঠ, পুকুর ও পুল। সব ওপেনস্ট্রিটম্যাপ থেকে।</p><p><strong>অনুমান বা কল্পনা:</strong> বেশির ভাগ ভবনের উচ্চতা ও রং, গাছ, দোকানের সাইনবোর্ড, নম্বরপ্লেট, মানুষ আর কুকুরের নাম। নম্বরপ্লেটগুলো বানানো, কারও গাড়ির সঙ্গে মিললে সেটা কাকতালীয়।</p><p>ভুল চোখে পড়লে বা কোনো গল্প যোগ করতে চাইলে <a href="/contact">আমাকে জানান</a>।</p></div>
<div class="en" lang="en"><p><strong>Real:</strong> the roads and their names, the footprints of more than 3,600 buildings, the metro line, the footbridge, the playing fields, ponds and pools. All of it comes from OpenStreetMap.</p><p><strong>Estimated or made up:</strong> the height and colour of most buildings, the trees, the shop signs, the number plates, the people and the names of the dogs. The plates are invented, so any match with a real vehicle is a coincidence.</p><p>Spotted a mistake, or have a Mirpur story that belongs here? <a href="/contact">Tell me</a>.</p></div>
<p class="credit"><span class="bn" lang="bn">মানচিত্রের তথ্য</span><span class="en" lang="en">Map data</span> © <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap contributors</a>. <span class="en" lang="en">Drawn and built by</span><span class="bn" lang="bn">এঁকেছেন ও বানিয়েছেন</span> <a href="/">Fardin Raafi</a>.</p>
</div>
</section>
</main>
<a id="osm" href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">© OpenStreetMap contributors</a>
<script src="/projects/map/mirpur-10.js?v={V}" defer></script>
</body>
</html>
'''
H=H.replace('</body>',TRACK+'\n</body>')
H=H.replace('\u2014','-').replace('\u2013','-')
open('/home/claude/portfolio/projects/map/mirpur-10.html','w').write(H)
print(len(H),len(DS),len(T))
