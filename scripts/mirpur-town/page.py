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
    ('৩০ সেপ্টেম্বর ২০২৬','30 September 2026','ঢাকা উত্তর সিটি করপোরেশন ফুটপাতের দোকান তুলে দেয়। কয়েক সপ্তাহ পরেও বেশির ভাগ ফুটপাত ফাঁকা। এই মডেলে দোকানগুলো আগের মতোই আছে।','Dhaka North City Corporation clears the footpath stalls. Weeks later most of the pavement is still open. This model keeps the stalls as they were.')],
 l=[('ফুটওভার ব্রিজের এক্স আকৃতি আসল মানচিত্র থেকে, টিনের ছাউনি আর ইটের পুলিশ বক্স সেপ্টেম্বর ২০২৩-এর স্ট্রিট ভিউ থেকে।','The X of the footbridge follows the real map. Its tin roof and the brick police box follow Street View from September 2023.'),('মোড়ের আশপাশে দশজন চেনা মুখ আছেন, সার্জেন্ট কাদের থেকে ঘুড়ি রাতুল। ট্যাপ করলেই কথা বলেন।','Ten familiar faces stand around the junction, from Sergeant Kader to kite boy Ratul. Tap them and they talk.'),('চার মুখের গাড়ি পালা করে ছাড়ে। একটু দাঁড়ালেই জ্যাম জমে।','The four arms take turns to move. Wait a little and a jam builds up.')],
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
 b=['গোলচত্বরের কোনায় ইংরেজি এল অক্ষরের মতো মার্কেট, নীল কাচের সামনেটা, তার ওপরে বালি রঙের উঁচু টাওয়ার। চোখ এড়ানোর উপায় নেই, তাই পথ চেনাতেও কাজে লাগে।','নামটা এসেছে সুফি সাধক হজরত শাহ আলী বাগদাদির নাম থেকে, যাঁর মাজার মিরপুর ১-এ। পাশের থানাটাও তাঁর নামে।'],
 e=['An L-shaped market on the corner of the circle, with a blue glass front and sand coloured towers standing on top. It is hard to miss, so it is as handy for giving directions as it is for shopping.','The name is that of the Sufi saint Shah Ali Baghdadi, whose shrine is over in Mirpur 1. A neighbouring police thana is named after him too.'],
 t=[('১৮০৬','1806','মিরপুর ১-এ শাহ আলীর মাজার সংস্কার করেন নায়েব নাজিম জেসারত খান। এই মাজার ঘিরেই পুরোনো মিরপুর জমে ওঠে।','Nayeb Nazim Jesarat Khan renovates the shrine in Mirpur 1. Old Mirpur had grown up around it.'),
    ('২০০৫','2005','তাঁর নামে শাহ আলী থানা গঠিত হয়।','Shah Ali Thana is formed and named after him.')],
 l=[('এল আকৃতি মানচিত্র থেকে, নীল কাচ আর টাওয়ার স্ট্রিট ভিউ দেখে। টাওয়ারের উচ্চতা চোখের আন্দাজ।','The L shape comes from the map, the blue glass and the towers from Street View. The height of the towers is judged by eye.'),('ছাদে একটা ছেলে ঘুড়ি ওড়ায়। নাম রাতুল।','A boy flies a kite from the roof. His name is Ratul.'),('রাস্তার ওপারের গলিটাই ফলপট্টি।','The lane across the road is Folpotti, the fruit row.')],
 s=[('Banglapedia: Shah Ali Thana','https://en.banglapedia.org/index.php/Shah_Ali_Thana'),('The Business Standard, Rise of Mirpur','https://www.tbsnews.net/node/794098'),('BDStall market list','https://www.bdstall.com/market/list/')]),
dict(id='fire-service',bn='ফায়ার সার্ভিস',en='Fire Service',pbn='ফায়ার সার্ভিস ও সিভিল ডিফেন্স কমপ্লেক্স',pen='Fire Service and Civil Defence Complex',
 b=['বাতেন স্ট্রিটের পাশে লাল শাটারের স্টেশন, আর সেখান থেকে একেবারে গোলচত্বর পর্যন্ত ফায়ার সার্ভিসের চত্বর। দেশের বহু অগ্নিনির্বাপক কর্মীর প্রশিক্ষণ হয়েছে এখানে।','এই চত্বরে আহত কর্মীদের জন্য পাঁচতলা একটা বার্ন হাসপাতালও তোলা হয়েছিল। পরে সেটা হাসপাতাল না হয়ে অফিস আর ক্লাসরুম হয়ে যায়।'],
 e=['The station with its red shutters stands by Baten Street, and the grounds run from there all the way to the circle. A great many of the country\'s firefighters have trained here.','A five-storey burn hospital for injured crew was put up on the same grounds. It ended up as offices and classrooms instead.'],
 t=[('৯ এপ্রিল ১৯৮১','9 April 1981','ফায়ার সার্ভিস, সিভিল ডিফেন্স আর সড়ক বিভাগের উদ্ধারকারী দল এক হয়ে নতুন অধিদপ্তর হয়।','The fire service, civil defence and the roads department\'s rescue unit merge into one directorate.'),
    ('২০১২','2012','চত্বরে বার্ন হাসপাতালের প্রকল্প নেওয়া হয়।','The burn hospital project begins on the grounds.'),
    ('জুলাই ২০২৬','July 2026','মিরপুরে ভূমিকম্প সহনীয় নতুন সদর দপ্তরের কাজ চলছে, প্রশিক্ষণ সরেছে পূর্বাচলে।','An earthquake-resistant headquarters is being built in Mirpur, and training has moved to Purbachal.')],
 l=[('স্টেশনের চেহারা, লাল টিনের বেড়া আর গেটের বটগাছ জানুয়ারি ২০২৬-এর স্ট্রিট ভিউ দেখে বানানো।','The station front, the red tin fence and the banyan by the gate follow Street View from January 2026.'),('ক্রেনের নিচে নতুন ভবনের কাজ চলছে। বেড়ার রিকশা আর্ট, ড্রিল টাওয়ার আর লিডার রুবেল আমার কল্পনা।','A new building is going up under the crane. The rickshaw art on the fence, the drill tower and Leader Rubel are my own additions.')],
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
dict(id='adarsha',bn='আদর্শ উচ্চ বিদ্যালয়',en='Adarsha High School',pbn='আদর্শ উচ্চ বিদ্যালয়, মিরপুর ১০',pen='Adarsha High School, Mirpur 10',
 b=['গোলচত্বর থেকে মিরপুর ১৪-র দিকে দুই মিনিট হাঁটলেই ডান পাশে স্কুলের গেট। দোকানের সারির আড়ালে লম্বা এল আকৃতির ভবন, আর তার পেছনে খোলা মাঠ। এত ঘন পাড়ায় এমন মাঠ এখন আর কটা আছে।','স্কুলটা মিরপুর ১০-এর পুরোনো স্কুলগুলোর একটা। এর নীতিবাক্য “পড় তোমার প্রভুর নামে”।'],
 e=['Two minutes on foot from the circle towards Mirpur 14, the school gate is on your right. Behind a row of shops stands a long L-shaped building, and behind that an open field, which is rare in a neighbourhood packed this tightly.','It is one of the older schools of Mirpur 10. Its motto is "Read in the name of your Lord".'],
 t=[('১৯৬৬','1966','স্কুলের যাত্রা শুরু।','The school is founded.'),
    ('১২ ফেব্রুয়ারি ২০২৬','12 February 2026','সংসদ নির্বাচন ও গণভোটের দিন এখানে ভোটকেন্দ্র বসে, বিদেশি পর্যবেক্ষকেরা ঘুরে দেখেন।','The school is a polling station for the general election and referendum, and foreign observers visit.'),
    ('২০২৬','2026','এসএসসিতে পাসের হার ৮৮ দশমিক ৬৪ শতাংশ, জিপিএ ৫ পায় ১৬ জন।','In the SSC exams 88.64 per cent of its candidates pass, 16 of them with GPA 5.')],
 l=[('ভবনের এল আকৃতি আর মাঠের মাপ আসল মানচিত্র থেকে নেওয়া।','The L shape of the building and the size of the field come from the real map.'),('মাঠে সকালের সমাবেশ চলছে, পতাকার সামনে পাঁচ সারি ছাত্রছাত্রী।','Morning assembly is under way: five rows of pupils in front of the flag.')],
 s=[('Adarsha High School','https://adarshahighschool.edu.bd/'),('দেশ রূপান্তর, সেপ্টেম্বর ২০২৬','https://www.deshrupantor.com/722717'),('Wikimedia Commons: Adarsha High School polling station','https://commons.wikimedia.org/wiki/File:2026-02-12_Foreign_observers_inspect_Adarsha_High_School_polling_station,_Mirpur,_Dhaka,_for_referendum_and_parliamentary_election.jpg')]),
dict(id='meena',bn='মীনা বাজার',en='Meena Bazar',pbn='মীনা বাজার, সেনপাড়া পর্বতা',pen='Meena Bazar, Senpara Parbata',
 b=['গোলচত্বর থেকে বেগম রোকেয়া সরণি ধরে দক্ষিণে হাঁটলে, ফার্নিচার পাড়া শুরু হওয়ার মুখে, সেনপাড়া পর্বতায় মীনা বাজারের সুপারশপ। ফুটপাতের ফলওয়ালা আর কাঁচাবাজারের ভিড়ের পাশে এখানে ঠান্ডা ঘরে সারি সারি তাক।','দোকানটা প্রায় সাত হাজার বর্গফুটের, তাই কোম্পানি একে ফ্ল্যাগশিপ দোকান বলে। চাল-ডাল থেকে টাটকা ফল, বেকারি, দুধ আর হিমায়িত খাবার, সংসারের সব একসাথে।'],
 e=['Walk south from the circle along Begum Rokeya Sarani and, just where Furniture Row begins, the Meena Bazar supermarket sits at Senpara Parbata. Beside the fruit sellers and the crush of the kitchen markets, this is the cool room with long rows of shelves.','At about 7,000 square feet, the company calls it a flagship store: rice and lentils, fresh fruit, a bakery, dairy and frozen food, a whole household under one roof.'],
 t=[('২৩ নভেম্বর ২০২৩','23 November 2023','মিরপুর ১০-এর দোকান খোলে। এটা মীনা বাজারের ৩১তম দোকান।','The Mirpur 10 store opens. It is Meena Bazar\'s 31st outlet.')],
 l=[('ভবনটার মাপ আর জায়গা আসল মানচিত্র থেকে নেওয়া।','The building\'s size and spot come from the real map.')],
 s=[('The Financial Express, November 2023','https://thefinancialexpress.com.bd/trade/meena-bazaar-opens-outlet-at-mirpur-10'),('The Financial Express: 31st outlet','https://today.thefinancialexpress.com.bd/trade-commodities/meena-bazaar-opens-31st-outlet-in-mirpur-10-1700755206')]),
dict(id='thana',bn='মিরপুর মডেল থানা',en='Mirpur Model Thana',pbn='মিরপুর মডেল থানা',pen='Mirpur Model Thana',
 b=['স্টেডিয়ামের উত্তর-পশ্চিম কোণে, মিরপুর শপিং সেন্টারের পাশে মিরপুর মডেল থানা।','ব্রিটিশ আমলে মিরপুর ছিল কেরানীগঞ্জ থানার অংশ, পাকিস্তান আমলে তেজগাঁও থানার। আলাদা থানা হয় ১৯৬২ সালে। পরে মিরপুর থানা ভেঙে শাহ আলী, পল্লবী আর কাফরুল থানা বানানো হয়।','২০২৪ সালের ৫ আগস্ট বিকেলে থানা ভবনে হামলা হয়, আগুনে ভবন পুড়ে যায়। কয়েকদিন পর ভবনের সামনের ছাউনিতে বসে পুলিশ আবার অভিযোগ নিতে শুরু করে, ধার করা গাড়ি দিয়ে কাজ চলে।'],
 e=['At the north-west corner of the stadium, beside Mirpur Shopping Center, stands Mirpur Model Thana, the police station for this part of Mirpur.','Under British rule Mirpur was part of Keraniganj thana, and under Pakistan part of Tejgaon. It became a thana of its own in 1962. Later, Shah Ali, Pallabi and Kafrul thanas were carved out of it.','On the afternoon of 5 August 2024 the station was attacked and the building burned. A few days later officers were taking complaints again from a shed in front of it, working with borrowed cars.'],
 t=[('১৯৬২','1962','মিরপুর আলাদা থানা হয়।','Mirpur becomes a thana of its own.'),('৩১ জানুয়ারি ১৯৭২','31 January 1972','মুক্তিযুদ্ধ শেষ হওয়ার দেড় মাস পরে মিরপুর মুক্ত হয়।','Six weeks after the war ends, Mirpur is finally freed.'),('৫ আগস্ট ২০২৪','5 August 2024','হামলায় থানা ভবন পুড়ে যায়।','The station building is burned in an attack.')],
 l=[('থানার পাশেই থানা জামে মসজিদ, মানচিত্রেও আছে।','The thana mosque stands right beside it, on the map too.')],
 s=[('Banglapedia: Mirpur Model Thana','https://en.banglapedia.org/index.php/Mirpur_Model_Thana'),('Wikipedia: Mirpur Thana','https://en.wikipedia.org/wiki/'+'Mirpur_Thana'),('Wikipedia: Liberation of Mirpur','https://en.wikipedia.org/wiki/'+'Liberation_of_Mirpur'),('বাংলা ট্রিবিউন, আগস্ট ২০২৪','https://www.banglatribune.com/others/864120/%E0%A6%A7%E0%A6%BE%E0%A6%B0-%E0%A6%95%E0%A6%B0%E0%A7%87')]),
dict(id='girls',bn='মিরপুর গার্লস আইডিয়াল',en='Mirpur Girls Ideal',pbn='মিরপুর গার্লস আইডিয়াল ল্যাবরেটরি ইনস্টিটিউট',pen='Mirpur Girls Ideal Laboratory Institute',
 b=['গোলচত্বর থেকে পূর্বে মিরপুর ১৪-র দিকে যাওয়ার রাস্তায় মেয়েদের স্কুল ও কলেজ মিরপুর গার্লস আইডিয়াল ল্যাবরেটরি ইনস্টিটিউট। স্কুল আর কলেজের ভবন রাস্তার দুই পাশে, একটু দূরে দূরে।','মিরপুর ১০-এর আশপাশের অনেক দোকান আর ক্লিনিক ঠিকানা দেয় এভাবে: "গার্লস আইডিয়ালের উল্টো দিকে।"'],
 e=['On the road east from the circle towards Mirpur 14 stands Mirpur Girls Ideal Laboratory Institute, a school and college for girls. Its school and college buildings sit a short walk apart.','Plenty of shops and clinics around Mirpur 10 give their address the same way: "opposite Girls Ideal".'],
 t=[],
 l=[('মানচিত্রে দুটো ভবনই আছে: একটা তিনতলা, একটা চারতলা।','Both buildings are on the map: one three storeys high, the other four.')],
 s=[('OpenStreetMap','https://www.openstreetmap.org/')]),
dict(id='health',bn='মেডিনোভা আর পপুলার',en='Medinova and Popular',pbn='মেডিনোভা মেডিক্যাল আর পপুলার ডায়াগনস্টিক',pen='Medinova Medical Services and Popular Diagnostic Centre',
 b=['মিরপুর ১০-এ কারও রক্ত পরীক্ষা বা ডাক্তার দেখানোর দরকার হলে প্রায়ই নাম আসে দুটোর: মেডিনোভা আর পপুলার। মেডিনোভা গোলচত্বরের একটু পশ্চিমে, মিরপুর ২-এর রাস্তায়।','পপুলারের মিরপুরে দুটো ইউনিট, দুটোই উত্তরে সেকশন ৬-এর দিকে। এক নম্বর ইউনিটের ঠিকানায় এখনো লেখা থাকে "অরিজিনাল ১০"।'],
 e=['When someone in Mirpur 10 needs a blood test or a doctor, two names come up again and again: Medinova and Popular. Medinova is just west of the circle, on the road to Mirpur 2.','Popular has two units in Mirpur, both to the north towards Section 6. Unit 1\'s address still says "Original 10".'],
 t=[],
 l=[('পপুলারের দুই ইউনিটের ভবনও মানচিত্রে আছে, স্টেশনের উত্তরে।','Both Popular buildings are on the map too, north of the station.')],
 s=[('Medinova Medical Services','https://medinova.com.bd/'),('Popular Diagnostic Centre','https://www.populardiagnostic.com/'),('Sasthyaseba: Popular Mirpur Unit 1','https://sasthyaseba.com/hospitals/popular-diagnostic-centre-ltd-mirpur-unit-1/doctors')]),
dict(id='stadium-market',bn='স্টেডিয়াম মার্কেট',en='Stadium Market',pbn='মিরপুর স্টেডিয়াম মার্কেট আর শপিং সেন্টার',pen='Mirpur Stadium Market and Shopping Center',
 b=['শের-ই-বাংলা স্টেডিয়ামের গ্যালারির নিচে আর চারপাশে স্টেডিয়াম মার্কেট। ক্রিকেটের ঘরে এখানে আসলে চলে ফার্নিচারের ব্যবসা: ড্রেসিং টেবিল, সোফা, খাট, টিভি কেবিনেট।','মার্কেট রোজ খোলে মোটামুটি সকাল দশটা থেকে রাত নয়টা, খেলার দিন বাদে।','স্টেডিয়ামের ৩ নম্বর গেট থেকে সোজা গেলে, থানার পাশে বিশাল মিরপুর শপিং সেন্টার কমপ্লেক্স। হাঁটতে হাঁটতে ক্লান্ত হলে সাততলার ফুড কোর্টে বসা যায়।'],
 e=['Under and around the stands of the Sher-e-Bangla stadium runs the Stadium Market. At the home of cricket, the real trade here is furniture: dressers, sofa sets, beds and TV cabinets.','It opens every day from about 10am to 9pm, except on match days.','Walk straight on from Gate 3 and you reach the big Mirpur Shopping Center Complex beside the thana. When your feet give up, there is a food court on the seventh floor.'],
 t=[],
 l=[('শপিং সেন্টারের সাততলা ভবন মানচিত্রে থানার ঠিক দক্ষিণে।','The seven-storey Shopping Center is on the map just south of the thana.')],
 s=[('The Daily Star: Mirpur Stadium Market','https://images.thedailystar.net/node/3757946'),('Bproperty: markets of Mirpur','https://www.bproperty.com/blog/?p=44408')]),
dict(id='convention',bn='মিরপুর কনভেনশন সেন্টার',en='Mirpur Convention Centre',pbn='মিরপুর কনভেনশন সেন্টার',pen='Mirpur Convention Centre',
 b=['স্টেডিয়ামের উত্তরে, শপিং সেন্টারের পাশের গলিতে মিরপুর কনভেনশন সেন্টার। বিয়ের রাতে এখানে ফুলের গেট, আলো আর ডেকোরেটরের ভ্যান।','ঢাকায় বিয়ের ব্যবসা এখন বিশাল। এক হিসাবে কোনো শুক্রবার শহরের ১০০টা কনভেনশন হলে বিয়ে হলে আর গড়ে চার লাখ টাকার খাবার লাগলে, এক দিনেই খরচ চার কোটি টাকা।'],
 e=['North of the stadium, in the lane beside the Shopping Center, is Mirpur Convention Centre. On wedding nights it means flower gates, fairy lights and the decorators\' vans.','Weddings are big business in Dhaka. By one estimate, if 100 convention halls host weddings on a Friday with an average food bill of Tk 4 lakh, that is Tk 4 crore in a single day.'],
 t=[],
 l=[('ভবনটার জায়গা আসল মানচিত্র থেকে নেওয়া।','The building\'s spot comes from the real map.')],
 s=[('OpenStreetMap','https://www.openstreetmap.org/'),('The Business Standard: wedding food business','https://www.tbsnews.net/features/food/bangladeshs-wedding-food-business-basic-meat-rice-menu-tk20000cr-industry-952091')]),
dict(id='fs-square',bn='এফএস স্কয়ার',en='FS Square',pbn='এফএস স্কয়ার শপিং মল',pen='FS Square Shopping Mall',
 b=['গোলচত্বর থেকে মেট্রো স্টেশনের দিকে তাকালে ডান পাশে যে ডিমের মতো লম্বাটে নীল কাচের টাওয়ার, সেটাই এফএস স্কয়ার। মিরপুর ১০-এর নতুন শপিং মল, ছাদের ওপরে লাল অক্ষরে নাম।','নিচতলায় গয়নার দোকান আর সারি সারি শোরুম, ওপরে ফুড কোর্ট। প্রতিটা তলায় কাচের গায়ে একটা করে সাদা দাগ, তাই দূর থেকে টাওয়ারটাকে ডোরাকাটা লাগে।','রাতে টাওয়ারের গা বেয়ে নামে রঙিন বাতির সারি, ঠিক বিয়েবাড়ির মতো। মেট্রো লাইনের পাশে পুরো মোড়টা তখন আলোয় ঝলমল করে।'],
 e=['Look from the circle towards the metro station and the oval blue glass tower on your right is FS Square, the newest shopping mall in Mirpur 10, with its name in red letters on the roof.','Jewellers and showrooms fill the ground floor, and there is a food court upstairs. A white band runs around the glass at every floor, so from a distance the tower looks striped.','At night strings of coloured lights run down the whole tower, just like a wedding house, and the junction under the metro line glows.'],
 t=[],
 l=[('রাতের মোডে টাওয়ারের রঙিন বাতি জ্বলে ওঠে।','Switch to night and the tower\'s coloured lights come on.')],
 s=[('OpenStreetMap','https://www.openstreetmap.org/')]),
dict(id='bubt',bn='বিইউবিটি',en='BUBT',pbn='বিইউবিটি স্থায়ী ক্যাম্পাস, রূপনগর',pen='BUBT Permanent Campus, Rupnagar',
 b=['বাংলাদেশ ইউনিভার্সিটি অব বিজনেস অ্যান্ড টেকনোলজি, সবার মুখে বিইউবিটি। রূপনগর রোডের ইটের খিলানওয়ালা সবুজ গেট দিয়ে ঢুকলেই ভবনে ঘেরা একটা উঠান।','পাঁচটা ভবন। লাল ইটের ভবন ২-এর নাম শহীদ সুজন মাহমুদ ভবন, আর নীল কাচ ও কংক্রিটের ভবন ৩-এর নাম শহীদ তাহমিদ আবদুল্লাহ ভবন। দুজনই বিইউবিটির, দুজনেরই গুলি লাগে ২০২৪ সালের ৫ আগস্ট, মিরপুরে।','এই ম্যাপে পুরো ক্যাম্পাস হাতে বানানো। ভেতরের যেকোনো ফাঁকা জায়গায় ট্যাপ করলেই হাঁটা শুরু করতে পারবেন।'],
 e=['The Bangladesh University of Business and Technology, BUBT to everyone. Walk in through the green gate with brick arches on Rupnagar Road and you are in a courtyard with buildings on every side.','There are five buildings. Building 2, in red brick, is the Shaheed Sujan Mahmud Building. Building 3, in blue glass and concrete, is the Shaheed Tahmid Abdullah Building. Both men were from BUBT, and both were shot in Mirpur on 5 August 2024.','The whole campus on this map was modelled by hand. Tap any open ground inside it and you can start walking.'],
 t=[('২০০৩','2003','বিশ্ববিদ্যালয়ের শুরু, ঢাকা কমার্স কলেজের হাত ধরে।','The university is founded, with Dhaka Commerce College behind it.'),
    ('৫ আগস্ট ২০২৪','5 August 2024','বিজয় মিছিলে গিয়ে গুলিবিদ্ধ হন সুজন মাহমুদ ও তাহমিদ আবদুল্লাহ। পরে তাঁদের নামে দুটি ভবনের নাম রাখা হয়।','Sujan Mahmud and Tahmid Abdullah are shot while out with the victory marches. Two buildings are later named after them.'),
    ('১ জুলাই ২০২৬','1 July 2026','সংস্কারের পর ভবন ৫ আবার খুলে দেওয়া হয়।','Building 5 opens again after a full renovation.')],
 l=[('ভবন ২-এর ছাদে বাঁকানো লাল চাল আর তার নিচে নীল কাচের তলা, রূপনগর রোড থেকেই চোখে পড়ে।','Look for the curved red roof and the blue glass storey on top of Building 2. You can see it from Rupnagar Road.'),('উঠানে সাইকেলের সারি, পার্ক করা গাড়ি আর ক্লাসের ফাঁকে আড্ডা দেওয়া দল।','In the courtyard: a row of bicycles, parked cars, and groups talking between classes.')],
 s=[('BUBT','https://www.bubt.edu.bd/contact'),('BUBT, July 2026','https://bubt.edu.bd/events/bubt-officially-inaugurated-its-renovated-academic-building-building-5'),('BSS, May 2025 (Bangla)','https://www.bssnews.net/bangla/stories-of-mass-upsurge/197108'),('Prothom Alo, 2024 (Bangla)','https://www.prothomalo.com/bangladesh/a3xuj0d9ci'),('Wikipedia',W+'Bangladesh_University_of_Business_and_Technology')]),
dict(id='sony',bn='সনি স্কয়ার',en='Sony Square',pbn='সনি স্কয়ার, আগের সনি সিনেমা হল',pen='Sony Square, once Sony Cinema Hall',
 b=['মিরপুরে কাউকে ঠিকানা বোঝাতে এখনো বলা হয় "সনি সিনেমা হলের সামনে"। হলটা এখন কালো কাচের শপিং মল, নাম সনি স্কয়ার, কিন্তু মোড়টার নাম মানুষের মুখে একই আছে।','ভবনটা শুরু হয়েছিল পোশাক কারখানা হিসেবে। পরে মালিকের মেয়ের নামে হয় সনি সিনেমা হল, ভেতরে তিনটা হল। বহু বছর পর সেই জায়গাতেই ফিরেছে সিনেমা, এবার স্টার সিনেপ্লেক্স হয়ে।','সংস্কারের সময় পুরোনো প্যাঁচানো র‍্যাম্পটা ভাঙা হয়নি, সেটাই এখন ভবনের সবচেয়ে চেনা অংশ।'],
 e=['Ask for directions in Mirpur and people still say "in front of Sony Cinema Hall". The hall is now a black glass mall called Sony Square, but the crossing has kept its name.','The building began as a garment factory. It became Sony Cinema Hall, named after the owner\'s daughter, with three halls inside. Years later films came back to the same address, this time as a Star Cineplex.','The old spiral ramp was kept when the place was rebuilt, and it is still the part everybody recognises.'],
 t=[('১৯৮১','1981','পোশাক কারখানা হিসেবে ভবনের কাজ শুরু।','Work starts on the building, planned as a garment factory.'),
    ('১৬ আগস্ট ১৯৮৬','16 August 1986','লড়াকু ছবি দিয়ে সনি সিনেমা হলের পর্দা ওঠে।','Sony Cinema Hall opens with the film Loraku.'),
    ('আগস্ট ২০২১','August 2021','সংস্কারের পর স্টার সিনেপ্লেক্স চালু হয়, পর্দা তিনটা।','After the rebuild a Star Cineplex with three screens opens here.')],
 l=[('গোলচত্বরের দিকে মুখ করা গোল মিনারের মতো অংশটা, গায়ে সাদা প্যাঁচ। ওটাই র‍্যাম্প।','The round tower facing the circle with a white band winding up it. That is the ramp.'),('সিনেমার পোস্টারগুলো বানানো, কোনো আসল ছবির নয়।','The film posters are made up. None of them is a real film.')],
 s=[('The Business Standard (Bangla)','https://www.tbsnews.net/bangla/node/306466'),('The Daily Star, 2021','https://www.thedailystar.net/node/2153596'),('OpenStreetMap','https://www.openstreetmap.org/')]),
dict(id='mirpur-1',bn='মিরপুর ১',en='Mirpur 1',pbn='মিরপুর ১ গোলচত্বর',pen='Mirpur 1 Circle',
 b=['মিরপুর রোড এখানে এসে বাঁক নেয়। এক দিকে দারুস সালাম রোড ধরে গাবতলী, আরেক দিকে শাহ আলীর মাজার। মাঝখানে বাস, লেগুনা আর রিকশার ভিড়।','মিরপুরের কেনাকাটার পুরোনো কেন্দ্র এটাই। মুক্তবাংলা শপিং কমপ্লেক্স, ক্যাপিটাল টাওয়ার, বাগদাদ শপিং কমপ্লেক্স আর মুক্তিযোদ্ধা মার্কেট, সবই হাঁটা দূরত্বে। কাঁচাবাজারের পাইকারি আড়তও এখানেই।','আর একটা জিনিস চোখে পড়বেই: সনি থেকে মিরপুর ১ পর্যন্ত রাস্তার ধারে সারি সারি চশমার দোকান।'],
 e=['Mirpur Road bends here. One way leads down Darus Salam Road to Gabtoli, the other to the shrine of Shah Ali, and in the middle there are buses, lagunas and rickshaws.','This is the old shopping heart of Mirpur. Mukto Bangla Shopping Complex, Capital Tower, Bagdad Shopping Complex and Mukti Joddha Market are all within a short walk, and so is the wholesale kitchen market.','One more thing is hard to miss: all the opticians along the road between Sony and Mirpur 1.'],
 t=[],
 l=[('সনি থেকে সোজা গাড়ি চালিয়ে এলে নীল সাইনবোর্ডে মোড়ের নাম দেখবেন।','Drive straight down from Sony and a blue sign gives the name of the crossing.')],
 s=[('The Business Standard: Rise of Mirpur','https://www.tbsnews.net/node/794098'),('OpenStreetMap','https://www.openstreetmap.org/')]),
]
# ---- real photos, shown straight from Wikimedia Commons with author and licence: file, w, h, author, licence, bn, en
CC={'BY-SA 4.0':'https://creativecommons.org/licenses/by-sa/4.0/','BY-SA 3.0':'https://creativecommons.org/licenses/by-sa/3.0/','BY-SA 2.5':'https://creativecommons.org/licenses/by-sa/2.5/','BY-SA 2.0':'https://creativecommons.org/licenses/by-sa/2.0/','BY 2.0':'https://creativecommons.org/licenses/by/2.0/','BY 4.0':'https://creativecommons.org/licenses/by/4.0/'}
PH={
'circle':[('Mirpur 10 Night view.jpg',960,623,'Jubair1985','BY-SA 4.0','রাতের গোলচত্বর, ২০১৫। মেট্রো তখনো আসেনি।','The circle at night in 2015, before the metro.'),
 ('Bangladesh quota reform movement 2024 in Mirpur 10 05.jpg',960,720,'Nafis24','BY-SA 4.0','মেট্রো লাইনের নিচে আন্দোলনের মিছিল, ১৮ জুলাই ২০২৪।','Protesters under the metro line, 18 July 2024.')],
'metro':[('Mirpur 10 metro station building.jpg',960,540,'Md Joni Hossain','BY-SA 4.0','বাইরে থেকে স্টেশন, ২০২৩।','The station from the street, 2023.'),
 ('মিরপুর ১০ এর ভেতরের অংশ.jpg',960,720,'S.M.M.Musabbir Uddin','BY-SA 4.0','প্ল্যাটফর্ম আর ঘড়ি, ২০২৪।','The platform and its clock, 2024.'),
 ('মিরপুর ১০ মেট্রো স্টেশন ছবি ৪.jpg',960,720,'Shariful Islam (Masum)','BY-SA 4.0','ট্রেন ঢুকছে, ২০২৪।','A train pulls in, 2024.'),
 ('মিরপুর ১০ মেট্রো স্টেশন টিকেট বুথ.jpg',960,651,'Shariful Islam (Masum)','BY-SA 4.0','টিকেট বিক্রয় মেশিন, ২০২৪।','Ticket vending machines, 2024.')],
'stadium':[('Sher-e-Bangla National Cricket Stadium ground (1).jpg',960,640,'Nurunnaby Chowdhury (Hasive)','BY-SA 4.0','গ্যালারি থেকে মাঠ, ২০১৮।','The ground from the stands, 2018.'),
 ('Sher-e-Bangla National Cricket Stadium at night.jpg',960,720,'Xkalponik','BY-SA 4.0','ফ্লাডলাইটে খেলা, ২০২৩।','Under the floodlights, 2023.')],
'benarasi':[('Mirpur Benarasi Palli.jpg',960,720,'Aashaa','BY-SA 3.0','বেনারসি পল্লীর গেট।','The gate of Benarasi Palli.'),
 ("Benarasi Palli's shop of Mirpur Dhaka,2014.jpg",960,720,'Aashaa','BY-SA 3.0','একটা শাড়ির দোকান, ২০১৪।','One of the sari shops, 2014.')],
'shah-ali':[('Rooftop capture ar Mirpur 10.jpg',960,720,'DeloarAkram','BY-SA 4.0','কাছের এক ছাদ থেকে মিরপুর ১০, ২০২৫। এটা প্লাজার নিজের ছবি নয়।','Mirpur 10 from a nearby rooftop, 2025. This is the neighbourhood, not the plaza itself.')],
'fire-service':[('Fire service and Civil defence Training Complex, Mirpur, Dhaka.jpg',960,1280,'Aashaa','BY-SA 3.0','মিরপুরের প্রশিক্ষণ কমপ্লেক্স।','The training complex in Mirpur.'),
 ('Fire Institute of Technology Dhaka.jpg',960,720,'Md Joni Hossain','BY-SA 4.0','গোলচত্বরের পাশে ফায়ার ইনস্টিটিউট অব টেকনোলজি, ২০২৪।','The Fire Institute of Technology beside the circle, 2024.'),
 ('Bangladesh Fire Service and Civil Defence Isuzu FTR fire tender (29340695912).jpg',960,640,'Shadman Samee','BY-SA 2.0','ফায়ার সার্ভিসের গাড়ি, ঢাকায় তোলা, ২০১৬।','One of the service\'s fire engines, photographed in Dhaka in 2016.')],
'furniture':[('Begum Rokeya Sarani from Rooftop (24498043961).jpg',960,720,'Hasan Iqbal','BY 2.0','একই রাস্তা, আরও দক্ষিণে, ২০১৬। তখনো মেট্রো হয়নি।','The same road further south in 2016, before the metro.')],
'abu-taleb':[('Shaheed Abu Taleb High School, Mirpur,Dhaka,2014.jpg',960,720,'Aashaa','BY-SA 3.0','স্কুলের ভবন, ২০১৪।','The school building, 2014.'),
 ('Jalladkhana Killing field November,2015 01.jpg',960,720,'FaysaLBinDaruL','BY-SA 4.0','কাছের জল্লাদখানা বধ্যভূমি স্মৃতিপীঠ, ২০১৫।','The Jalladkhana memorial nearby, 2015.')],
'radda':[('COVID-19 vaccination at Radda MCH-FP Center Mirpur Dhaka 2021-08-07 (PID-0028239).jpg',960,629,'Press Information Department','PD','রাড্ডায় করোনার গণটিকা, ৭ আগস্ট ২০২১।','Mass Covid vaccination at RADDA, 7 August 2021.')],
'swimming':[('Syed Nazrul Islam National Swimming Complex - 01012020.jpg',960,613,'FaysaLBinDaruL','BY 4.0','ওপর থেকে পুল, ২০২০।','The pools from above, 2020.'),
 ('Swiming complex.JPG',960,720,'Mamun2a','BY-SA 2.5','রাস্তা থেকে কমপ্লেক্স।','The complex from the road.')],
'adarsha':[('Rooftop capture ar Mirpur 10 b.jpg',960,720,'DeloarAkram','BY-SA 4.0','কাছের এক ছাদ থেকে পাড়া, ২০২৫। এটা স্কুলের নিজের ছবি নয়।','The neighbourhood from a nearby rooftop, 2025. This is not the school itself.')],
}
import hashlib,urllib.parse as UP
def purl(f,w=960):
    n=f.replace(' ','_');h=hashlib.md5(n.encode()).hexdigest();q=UP.quote(n,safe='()!*,-._~');return f'https://thumb.wikimedia.org/wikipedia/commons/thumb/{h[0]}/{h[:2]}/{q}/{w}px-{q}'
def photos(s):
    P=PH.get(s['id']);o=[]
    for f,w,h,a,l,b,n in P or []:
        lic='Public domain' if l=='PD' else f'<a href="{CC[l]}" target="_blank" rel="license noopener">CC {l}</a>'
        o.append(f'<figure><a href="https://commons.wikimedia.org/wiki/File:{UP.quote(f.replace(" ","_"))}" target="_blank" rel="noopener"><img src="{html.escape(purl(f))}" width="{w}" height="{h}" loading="lazy" decoding="async" alt="{html.escape(n)}"></a><figcaption>{two(b,n)}<small>{e(a)}, {lic}</small></figcaption></figure>')
    if o:return f'<div class="ph{" one" if len(o)==1 else ""}" tabindex="0" role="group" aria-label="Photos, ছবি">'+''.join(o)+'</div>'
    return f'<p class="noph">{two("এই জায়গার মুক্ত লাইসেন্সের কোনো ছবি পাইনি।","I could not find a freely licensed photo of this place.")} <a href="/contact">{two("আপনার তোলা ছবি থাকলে পাঠান।","Send me one if you have it.")}</a></p>'
XY={'circle':(-4,-16),'metro':(-37,-148),'stadium':(-513,3),'benarasi':(152,-372),'shah-ali':(42,28),'fire-service':(-184,-28),'furniture':(104,250),'abu-taleb':(62,-323),'bmis':(-2,272),'radda':(113,-64),'swimming':(-323,-3),'indoor':(-228,-519),'adarsha':(214,48),'meena':(62,277),'thana':(-564,284),'girls':(278,-52),'health':(-122,47),'stadium-market':(-572,105),'convention':(-490,216),'fs-square':(20,-74),'bubt':(-1163,-531),'sony':(-1352,712),'mirpur-1':(-1580,910)}
TY={'metro':'TrainStation','stadium':'StadiumOrArena','abu-taleb':'HighSchool','bmis':'School','radda':'MedicalClinic','fire-service':'FireStation','shah-ali':'ShoppingCenter','swimming':'SportsActivityLocation','indoor':'StadiumOrArena','adarsha':'HighSchool','meena':'GroceryStore','thana':'PoliceStation','girls':'School','health':'MedicalClinic','stadium-market':'ShoppingCenter','convention':'EventVenue','fs-square':'ShoppingCenter','bubt':'CollegeOrUniversity','sony':'ShoppingCenter','mirpur-1':'Place'}
BD='০১২৩৪৫৬৭৮৯';bn=lambda n:''.join(BD[int(c)] if c.isdigit() else c for c in str(n))
e=lambda s:html.escape(s,quote=False)
two=lambda b,n,tag='span',c='':f'<{tag} class="bn{c}" lang="bn">{e(b)}</{tag}><{tag} class="en{c}" lang="en">{e(n)}</{tag}>'
def story(i,s):
    o=[f'<article class="story" id="story-{s["id"]}">',f'<header><b class="no" aria-hidden="true">{two(bn(i),str(i))}</b><h2>{two(s["pbn"],s["pen"])}</h2><p class="other"><span class="bn" lang="en">{e(s["pen"])}</span><span class="en" lang="bn">{e(s["pbn"])}</span></p></header>',photos(s)]
    o+=[f'<p class="bn" lang="bn">{e(p)}</p>' for p in s['b']]+[f'<p class="en" lang="en">{e(p)}</p>' for p in s['e']]
    if s['t']: o.append(f'<h3>{two("সময়ের দাগ","Timeline")}</h3><ol class="tl">'+''.join(f'<li><b>{two(a,b)}</b>{two(c,d)}</li>' for a,b,c,d in s['t'])+'</ol>')
    o.append(f'<h3>{two("মডেলে খেয়াল করুন","Look for this in the model")}</h3><ul class="lk">'+''.join(f'<li>{two(a,b)}</li>' for a,b in s['l'])+'</ul>')
    o.append(f'<h3>{two("সূত্র","Sources")}</h3><ul class="src">'+''.join(f'<li><a href="{html.escape(u)}" target="_blank" rel="noopener">{e(n)}</a></li>' for n,u in s['s'])+'</ul>')
    o.append(f'<button type="button" class="tomap" data-l="{s["id"]}" hidden>{two("মডেলে দেখুন","See it in 3D")}</button></article>');return '\n'.join(o)
U='https://fardinraafi.com/projects/map/mirpur-10';IMG='https://fardinraafi.com/misc_img/og/mirpur-10-v6.jpg'
T='Mirpur 10 in 3D: an interactive miniature of Dhaka | মিরপুর ১০'
DS='Mirpur 10, Dhaka as a 3D miniature. Walk the circle, take passengers in a rickshaw or a bus, meet ten locals, ride the metro and read 23 stories in Bangla and English.'
ld={"@context":"https://schema.org","@graph":[{"@id":"https://fardinraafi.com/#website","@type":"WebSite","url":"https://fardinraafi.com/","name":"Fardin Rahman Khan Raafi"},{"@id":"https://fardinraafi.com/#person","@type":"Person","name":"Fardin Rahman Khan Raafi","url":"https://fardinraafi.com/"},
 {"@type":["WebPage","LearningResource"],"@id":U+"#page","url":U,"name":T,"description":DS,"inLanguage":["bn","en"],"isPartOf":{"@id":"https://fardinraafi.com/#website"},"author":{"@id":"https://fardinraafi.com/#person"},"primaryImageOfPage":IMG,"datePublished":"2026-12-25","dateModified":"2026-12-27","mainEntity":{"@id":U+"#map"}},
 {"@type":"Map","@id":U+"#map","name":"Mirpur 10 in miniature","alternateName":"মিরপুর ১০","mapType":"https://schema.org/VenueMap","url":U,"image":IMG,"inLanguage":["bn","en"],"creator":{"@id":"https://fardinraafi.com/#person"},"isAccessibleForFree":True,"isBasedOn":"https://www.openstreetmap.org/copyright","about":{"@type":"Place","name":"Mirpur 10, Dhaka","geo":{"@type":"GeoCoordinates","latitude":23.80709,"longitude":90.36861},"address":{"@type":"PostalAddress","addressLocality":"Dhaka","postalCode":"1216","addressCountry":"BD"}}},
 {"@type":"ItemList","name":"23 landmarks of Mirpur","numberOfItems":23,"itemListElement":[{"@type":"ListItem","position":i,"item":{"@type":TY.get(s['id'],'Place'),"name":s['pen'],"alternateName":s['pbn'],"url":U+'#'+s['id'],"description":s['e'][0],"geo":{"@type":"GeoCoordinates","latitude":round(23.80695-XY[s['id']][1]/110750,5),"longitude":round(90.36865+XY[s['id']][0]/101800,5)},"address":{"@type":"PostalAddress","addressLocality":"Mirpur, Dhaka","addressCountry":"BD"},**({"image":purl(PH[s['id']][0][0])} if s['id'] in PH and s['id'] not in('shah-ali','adarsha') else {})}} for i,s in enumerate(S,1)]},
 {"@type":"BreadcrumbList","itemListElement":[{"@type":"ListItem","position":1,"name":"Home","item":"https://fardinraafi.com/"},{"@type":"ListItem","position":2,"name":"Projects","item":"https://fardinraafi.com/projects"},{"@type":"ListItem","position":3,"name":"Mirpur 10 in miniature","item":U}]}]}
lab=lambda b,n:f'data-bn="{html.escape(b)}" data-en="{html.escape(n)}"'
al=lambda b,n:f'data-abn="{html.escape(b)}" data-aen="{html.escape(n)}" aria-label="{html.escape(n)}" title="{html.escape(n)}"'
I=dict(face='<svg viewBox="0 0 24 24"><circle cx="9" cy="8" r="3.400"/><path d="M2.800 20c.4-4 2.900-6 6.200-6s5.800 2 6.200 6M15.500 5a3.200 3.200 0 0 1 0 6.200M17.500 14.300c2.200.8 3.500 2.700 3.700 5.700"/></svg>',cat='<svg viewBox="0 0 24 24"><path d="M5 10 4.500 3.500 9 6.300a10 10 0 0 1 6 0l4.500-2.800L19 10a7.500 7.500 0 1 1-14 0zM9 12v.01M15 12v.01M11 15.500h2l-1 1.200zM2 14l3.500.6M22 14l-3.500.6"/></svg>',feet='<svg viewBox="0 0 24 24"><path d="M13.500 4.200a1.600 1.600 0 1 0 .01 0zM9 21l2.500-5.500L9.500 13l1-5 3.500 1.500 1.500 2.500 2.500 1M11.500 15.500 14 17l1 4M10.500 8 7.500 9.800 7 13"/></svg>',bell='<svg viewBox="0 0 24 24"><path d="M4 15a8 8 0 0 1 16 0zM3 18h18M12 7V4M9.500 4h5"/></svg>',drop='<svg viewBox="0 0 24 24"><path d="M12 3.500s6 6.600 6 11a6 6 0 0 1-12 0c0-4.400 6-11 6-11zM9.500 15a2.600 2.600 0 0 0 2.500 2.600"/></svg>',kite='<svg viewBox="0 0 24 24"><path d="M14 3 5.500 9.500 11 17l8.500-6.500zM14 3l-3 14M5.500 9.500l14 1M11 17c-1 3-3 1-4 4"/></svg>',petal='<svg viewBox="0 0 24 24"><path d="M12 12c-3-2-3-7 0-9 3 2 3 7 0 9zM12 12c1-3.500 6-5 8.500-2.500-1 3.500-5.500 5-8.500 2.500zM12 12c3.500.700 5.500 5 3.800 8-3.400-.200-5.600-4.700-3.800-8zM12 12c1.800 3.300-.400 7.800-3.800 8-1.700-3 .300-7.300 3.800-8zM12 12c-3 2.500-7.500 1-8.500-2.500C6 7 11 8.500 12 12z"/></svg>',cam='<svg viewBox="0 0 24 24"><path d="M4 8.500A1.500 1.500 0 0 1 5.500 7H8l1.500-2h5L16 7h2.500A1.500 1.500 0 0 1 20 8.500v9a1.500 1.500 0 0 1-1.500 1.500h-13A1.500 1.500 0 0 1 4 17.500z"/><circle cx="12" cy="13" r="3.300"/></svg>',bat='<svg viewBox="0 0 24 24"><path d="m14.500 9.500 5-5M5 16.500l7.800-7.800 2.500 2.500L7.500 19c-1.500 1.500-4-1-2.500-2.500z"/><circle cx="18.300" cy="17" r="1.800"/></svg>',rain='<svg viewBox="0 0 24 24"><path d="M7 14.500a4 4 0 0 1-.300-7.980 5.600 5.600 0 0 1 10.800 1.100A3.500 3.500 0 0 1 17 14.500M8.500 17.500l-1 3M12.500 15.500l-1.700 5M16.500 17.500l-1 3"/></svg>',dusk='<svg viewBox="0 0 24 24"><path d="M7 16a5 5 0 0 1 10 0M3 16h18M7 19.500h10M12 4.500v3.200M4.800 8.800l2.200 1.800M19.200 8.800 17 10.600"/></svg>',sun='<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/><path d="M12 3.500v2.200M12 18.300v2.200M3.500 12h2.200M18.300 12h2.200M6 6l1.500 1.500M16.500 16.500 18 18M18 6l-1.500 1.500M7.500 16.500 6 18"/></svg>',bus='<svg viewBox="0 0 24 24"><path d="M4 6.500A1.500 1.500 0 0 1 5.500 5h13A1.500 1.500 0 0 1 20 6.500V17H4zM4 12h16M12 5v7M6.500 17v2M17.500 17v2M7 14.500h.1M17 14.500h.1"/></svg>',day='<svg viewBox="0 0 24 24"><path d="M15.5 3.6a8.6 8.6 0 1 0 5 12.3A7.2 7.2 0 0 1 15.5 3.6z"/></svg>',home='<svg viewBox="0 0 24 24"><path d="M4 9.5 12 4l8 5.5M6 9v10h12V9M10 19v-5h4v5"/></svg>',plus='<svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg>',minus='<svg viewBox="0 0 24 24"><path d="M5 12h14"/></svg>',x='<svg viewBox="0 0 24 24"><path d="m6 6 12 12M18 6 6 18"/></svg>',turn='<svg viewBox="0 0 24 24"><path d="M19.500 12a7.500 7.500 0 1 1-2.400-5.500M19.800 3.200v4.300h-4.300"/></svg>',cup='<svg viewBox="0 0 24 24"><path d="M5 9.500h11.500V15a5 5 0 0 1-5 5h-1.500a5 5 0 0 1-5-5zM16.500 11h1.700a2.300 2.300 0 0 1 0 4.600h-1.900M8.500 3.500c-1 1.300 1 1.900 0 3.300M12.500 3.500c-1 1.300 1 1.900 0 3.300"/></svg>',uni='<svg viewBox="0 0 24 24"><path d="M2.500 9.500 12 5l9.500 4.500L12 14zM6.500 11.500V16c2.500 2.500 8.500 2.500 11 0v-4.500M21.500 9.500V15"/></svg>',dog='<svg viewBox="0 0 24 24"><path d="M3 9.5 5 7l3 1v3h7l4-1.5M8 11v8M6 11.5V19M15 12v7M17.500 11v8M19 9.500 20.500 6"/></svg>',train='<svg viewBox="0 0 24 24"><path d="M6 4h12v12H6zM6 10h12M9 16l-2.500 4M15 16l2.500 4M9 13h.1M15 13h.1"/></svg>',snd='<svg viewBox="0 0 24 24"><path d="M4 9.5v5h3.500L12 18.500v-13L7.500 9.500z"/><path class="wv" d="M15 9a4.200 4.200 0 0 1 0 6M17.500 6.500a8 8 0 0 1 0 11"/><path class="no-s" d="m15.500 9.500 5 5M20.500 9.500l-5 5"/></svg>',seat='<svg viewBox="0 0 24 24"><path d="M7 4v9h9M7 13v6M16 13v6M16 9v4"/></svg>',wheel='<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="2"/><path d="M4 12h6M14 12h6M12 14v6"/></svg>',stn='<svg viewBox="0 0 24 24"><path d="M4 10c3-5 13-5 16 0M4 10v9M20 10v9M4 15h16M9 15v4M15 15v4"/></svg>',shop='<svg viewBox="0 0 24 24"><path d="M4 9 6 5h12l2 4a2.700 2.700 0 0 1-5.300 0 2.700 2.700 0 0 1-5.400 0A2.700 2.700 0 0 1 4 9zM6 12v7h12v-7"/></svg>',heli='<svg viewBox="0 0 24 24"><path d="M5 5h12M11 5v3M7 12a4 4 0 0 1 4-4h2c3 0 5 2.500 5 5v2H9a2 2 0 0 1-2-2zM7 11 2.500 9.500M8 19h10M10.500 15v4M15 15v4"/></svg>',plane='<svg viewBox="0 0 24 24"><path d="m3 13 7-1.500L13 4l2 .5-1 6.500 5-1c2-.3 2.500 2 .8 2.600L14 14.500l1 5-1.700.5-3.300-4.500-5 .8z"/></svg>',down='<svg viewBox="0 0 24 24"><path d="m6 9 6 6 6-6"/></svg>',up='<svg viewBox="0 0 24 24"><path d="m6 15 6-6 6 6"/></svg>',l='<svg viewBox="0 0 24 24"><path d="m14 6-6 6 6 6"/></svg>',r='<svg viewBox="0 0 24 24"><path d="m10 6 6 6-6 6"/></svg>')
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
<meta name="geo.region" content="BD-13"><meta name="geo.placename" content="Mirpur 10, Dhaka"><meta name="geo.position" content="23.80709;90.36861">
<meta name="theme-color" content="#f3ecdc">
<link rel="preconnect" href="https://thumb.wikimedia.org">
<link rel="icon" type="image/png" href="/misc_img/site_favicon.png">
<link rel="apple-touch-icon" href="/misc_img/site_favicon.png">
<meta property="og:type" content="website"><meta property="og:locale" content="en_US"><meta property="og:locale:alternate" content="bn_BD">
<meta property="og:site_name" content="Fardin Rahman Khan Raafi">
<meta property="og:url" content="{U}">
<meta property="og:title" content="মিরপুর ১০ in miniature: a 3D town you can walk around">
<meta property="og:description" content="Drive a rickshaw, walk any street, ride the metro, fly a helicopter, find 30 street dogs and read 23 landmark stories. In Bangla and English.">
<meta property="og:image" content="{IMG}"><meta property="og:image:width" content="2400"><meta property="og:image:height" content="1260"><meta property="og:image:alt" content="A 3D miniature of Mirpur 10, Dhaka: the circle, the X shaped foot bridge, the metro line, FS Square and Shah Ali Plaza">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:site" content="@fardin_raafi">
<meta name="twitter:title" content="মিরপুর ১০ in miniature: a 3D town you can walk around">
<meta name="twitter:description" content="Drive a rickshaw, walk any street, ride the metro, fly a helicopter, find 30 street dogs and read 23 landmark stories.">
<meta name="twitter:image" content="{IMG}">
<script type="application/ld+json">{json.dumps(ld,ensure_ascii=False,separators=(',',':'))}</script>
<script>(function(d){{var l;try{{l=localStorage.getItem('town-lang')}}catch(e){{}}if(!l)l='bn';d.dataset.l=l;d.classList.add('js')}})(document.documentElement)</script>
<link rel="preload" as="font" type="font/woff2" crossorigin href="/fonts/hind-siliguri-bengali-600-normal.woff2">
<link rel="preload" as="fetch" crossorigin href="/projects/map/mirpur-10-data.json?v={V}">
<link rel="preload" as="fetch" crossorigin href="/projects/map/mirpur-10-wide.json?v={V}">
<link rel="stylesheet" href="/projects/map/mirpur-10.css?v={V}">
</head>
<body>
<main>
<section id="stage" aria-label="Interactive 3D miniature of Mirpur 10">
<canvas id="c" data-src="/projects/map/mirpur-10-data.json?v={V}" data-wide="/projects/map/mirpur-10-wide.json?v={V}" aria-hidden="true"></canvas>
<div id="marks"></div>
<header id="top">
<a class="back" href="/projects" {al('সব প্রজেক্ট','All projects')}>{I['l']}<span>fardinraafi.com</span></a>
<h1><span class="big" lang="bn">মিরপুর ১০</span> <span class="sub"><span class="en" lang="en">Our beloved Mirpur, in the palm of your hand</span><span class="bn" lang="bn">আমাদের প্রিয় মিরপুর, হাতের মুঠোয়</span></span></h1>
<p id="live" aria-live="off"></p>
<p id="sorry">{two("এই ব্রাউজারে থ্রিডি চলছে না, তবে সব গল্প নিচে আছে।","This browser cannot show the 3D town, but every story is below.")}</p>
</header>
<div id="tools">
<div id="b-lang" role="group" aria-label="Language, ভাষা"><button type="button" data-v="bn" lang="bn">বাংলা</button><button type="button" data-v="en" lang="en">English</button></div>
<div class="bar">
<button type="button" class="ic" id="b-snd" aria-pressed="false" {al('রাস্তার শব্দ','Street sound')}>{I['snd']}</button>
<button type="button" class="ic" id="b-day" data-t="0" {al('সূর্যাস্ত দেখুন','Watch the sunset')}><i class="t0">{I['dusk']}</i><i class="t1">{I['day']}</i><i class="t2">{I['sun']}</i></button><button type="button" class="ic" id="b-rain" aria-pressed="false" {al('বৃষ্টি','Rain')}>{I['rain']}</button><button type="button" class="ic" id="b-cam" {al('ছবি তুলুন','Take a photo')}>{I['cam']}</button><button type="button" class="ic q" id="b-hq" aria-pressed="true" data-q="HD" {al('ছবির মান: উঁচু বা হালকা','Picture quality: high or light')}></button>
<button type="button" class="ic" id="b-home" {al('পুরো মহল্লা দেখুন','See the whole town')}>{I['home']}</button>
<button type="button" class="ic z" id="b-in" {al('কাছে আনুন','Zoom in')}>{I['plus']}</button>
<button type="button" class="ic z" id="b-out" {al('দূরে নিন','Zoom out')}>{I['minus']}</button>
</div>
</div>
<div id="nav" role="group" {al('ম্যাপ নাড়ানোর বোতাম','Map buttons')}><button type="button" id="n-rain" aria-pressed="false" {al('বৃষ্টি','Rain')}>{I['rain']}</button><button type="button" id="n-cam" {al('ছবি তুলুন','Take a photo')}>{I['cam']}</button><button type="button" id="n-in" {al('কাছে আনুন','Zoom in')}>{I['plus']}</button><button type="button" id="n-out" {al('দূরে নিন','Zoom out')}>{I['minus']}</button><button type="button" id="n-turn" {al('ম্যাপ ঘোরান','Turn the map')}>{I['turn']}</button></div>
<section id="todo" hidden aria-labelledby="td-h"><h2 id="td-h">{two('এখানে কী কী করবেন?','Things to do here')}</h2><button type="button" class="ic" id="td-x" {al('বন্ধ করুন','Close')}>{I['x']}</button><div>
<button type="button" data-act="faces">{I['face']}<span {lab('দশ নম্বরের দশ মুখ চিনুন','Meet the ten faces of number ten')}></span></button>
<button type="button" data-act="rick">{I['wheel']}<span {lab('রিকশায় যাত্রী তুলুন','Take passengers in a rickshaw')}></span></button>
<button type="button" data-act="bus">{I['bus']}<span {lab('লোকাল বাস চালান','Drive a local bus')}></span></button>
<button type="button" data-act="mini">{I['cat']}<span {lab('মিনি বিড়ালকে আদর করুন','Pet Mini the cat')}></span></button>
<button type="button" data-act="bubt">{I['uni']}<span {lab('বিইউবিটি ক্যাম্পাসে হাঁটুন','Walk the BUBT campus')}></span></button>
<button type="button" data-act="road7">{I['cup']}<span {lab('রোড ৭-এর টং ঘুরে আসুন','Stroll past the tea stalls of Road 7')}></span></button>
<button type="button" data-act="match">{I['bat']}<span {lab('স্টেডিয়ামে ম্যাচ দেখুন','Watch a match at the stadium')}></span></button>
<button type="button" data-act="rain">{I['rain']}<span {lab('বৃষ্টি নামান','Make it rain')}></span></button>
<button type="button" data-act="dusk">{I['dusk']}<span {lab('সূর্যাস্ত দেখুন','Watch the sunset')}></span></button>
<button type="button" data-act="coach">{I['train']}<span {lab('মেট্রোতে চড়ুন','Ride the metro')}></span></button>
<button type="button" data-act="kk">{I['dog']}<span {lab('লুকানো ৩০টা কুকুর খুঁজুন','Find 30 hidden dogs')}></span></button>
<button type="button" data-act="flyheli">{I['heli']}<span {lab('হেলিকপ্টার ওড়ান','Fly a helicopter')}></span></button>
</div></section>
<p id="hint"><span class="pc" {lab('টেনে ঘোরান, স্ক্রল করে কাছে যান, গাড়িতে ক্লিক করে চালান, রাস্তায় ক্লিক করে হাঁটুন','Drag to turn, scroll to zoom, click a vehicle to drive it or a street to walk')}></span><span class="ph2" {lab('এক আঙুলে টানুন, দুই আঙুলে ছোট-বড় করুন বা ঘোরান, দুবার চাপলে কাছে যাবে','Drag with one finger, pinch or twist with two, double tap to go closer')}></span></p>
<button type="button" id="b-play"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4.500v15l12.500-7.500z"/></svg><span {lab('খেলুন','Play')}></span></button>
<button type="button" id="b-ex" aria-expanded="false" aria-controls="menu"><span {lab('ঘুরে দেখুন','Explore Mirpur 10')}>Explore Mirpur 10</span>{I['down']}</button>
<div id="menu" hidden>
<div class="acts" role="group" aria-label="Things to do">
<button type="button" data-act="bubt" class="hot">{I['uni']}<span {lab('বিইউবিটি ক্যাম্পাসে হাঁটুন','Walk around the BUBT campus')}></span></button>
<button type="button" data-act="coach">{I['seat']}<span {lab('মেট্রোর কামরায় বসুন','Ride in a metro coach')}></span></button>
<button type="button" data-act="cab">{I['wheel']}<span {lab('চালকের আসন থেকে দেখুন','See it from the driver’s seat')}></span></button>
<button type="button" data-act="station">{I['stn']}<span {lab('স্টেশনের ভেতরে যান','Go inside the station')}></span></button>
<button type="button" data-act="street">{I['shop']}<span {lab('ফুটপাতে হাঁটুন','Walk the footpath')}></span></button>
<button type="button" data-act="drive">{I['wheel']}<span {lab('রাস্তায় গাড়ি চালান','Drive on the streets')}></span></button>
<button type="button" data-act="flyheli">{I['heli']}<span {lab('হেলিকপ্টার ওড়ান','Fly a helicopter')}></span></button>
<button type="button" data-act="flyplane">{I['plane']}<span {lab('বিমান ওড়ান','Fly a plane')}></span></button>
<a class="ln6" href="/projects/map/metro-line-6">{I['train']}<span {lab('পুরো মেট্রো লাইন ঘুরুন, উত্তরা থেকে মতিঝিল','Ride the whole metro line, Uttara to Motijheel')}></span></a>
<button type="button" id="b-train">{I['train']}<span {lab('ট্রেনটা বাইরে থেকে দেখুন','Watch the train go by')}></span></button>
<button type="button" id="b-dog">{I['dog']}<span {lab('লুকানো কুকুর খুঁজুন','Find the hidden dogs')}></span> <b>{two('৩০টা','30')}</b></button>
</div>
<nav id="strip" aria-label="Landmarks, দেখার জায়গা">{''.join(f'<a href="#story-{s["id"]}" data-l="{s["id"]}"><i>{two(bn(i),str(i))}</i>{two(s["bn"],s["en"])}</a>' for i,s in enumerate(S,1))}</nav>
</div>
<p id="say" role="status"></p>
<p id="talk" hidden role="status"></p>
<a id="psst" href="/projects/myroom" hidden>Psst.. Come in!</a>
<div id="fare" hidden role="status"><svg id="fare-a" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3 5 20l7-4 7 4z"/></svg><span id="fare-t"></span><i id="fare-c" hidden></i><b id="fare-m">৳০</b><p id="fare-k" hidden></p></div>
<div id="play" class="sheet" hidden role="dialog" aria-modal="true" aria-labelledby="pl-h"><div>
<div class="pl-top"><h2 id="pl-h">{two('আজ কোনটা চালাবেন?','What will you drive?')}</h2><button type="button" class="ic" id="pl-x" {al('বন্ধ করুন','Close')}>{I['x']}</button></div>
<div id="pl-v" role="group" {al('গাড়ি বাছুন','Pick a vehicle')}><button type="button" data-k="rick" aria-pressed="true"><img data-src="/misc_img/map/play-rick-v1.webp" alt="" width="480" height="320"><span>{two('রিকশা','Rickshaw')}</span></button><button type="button" data-k="car" aria-pressed="false"><img data-src="/misc_img/map/play-car-v1.webp" alt="" width="480" height="320"><span>{two('গাড়ি','Car')}</span></button><button type="button" data-k="bus" aria-pressed="false"><img data-src="/misc_img/map/play-bus-v1.webp" alt="" width="480" height="320"><span>{two('লোকাল বাস','Local bus')}</span></button></div>
<ol id="pl-how"><li id="pl-1"></li><li id="pl-2"></li><li id="pl-3"></li></ol>
<div id="pl-m" role="group" {al('খেলার ধরন','Game mode')}><button type="button" data-m="0" aria-pressed="true"><b>{two('আরামে','Relaxed')}</b>{two('সময়ের তাড়া নেই','No clock')}</button><button type="button" data-m="1" aria-pressed="false"><b>{two('রাশ আওয়ার','Rush hour')}</b>{two('৩ মিনিট, সেরাদের তালিকা','3 minutes, with a leaderboard')}</button></div>
<button type="button" id="pl-go">{two('গাড়িতে উঠুন','Get in')}</button>
<details id="pl-gar"><summary><span>{two('গ্যারেজ','Garage')}</span><span id="pl-d"></span><b id="pl-c"></b></summary><ul id="pl-g"></ul></details>
</div></div>
<div id="play-end" class="sheet" hidden role="dialog" aria-modal="true" aria-labelledby="pe-s"><div><p class="pe-k">{two('রাশ আওয়ার শেষ। কামাই হলো','Rush hour is over. You earned')}</p><h2 id="pe-s"></h2><p id="pe-r"></p><p id="pe-b"></p><form id="pe-f"><input id="pe-nm" maxlength="14" minlength="2" autocomplete="nickname" required {al('আপনার নাম','Your name')}><button>{two('নাম তুলুন','Add my name')}</button></form><p id="pe-fm" role="status"></p><h3 id="pe-h" hidden>{two('সেরা চালকেরা','Top drivers')}</h3><ol id="pe-l"></ol><div class="pe-b"><button type="button" id="pe-again">{two('আবার','Again')}</button><button type="button" id="pe-on">{two('আরামে চালান','Drive on, relaxed')}</button><button type="button" id="pe-x">{two('ম্যাপে ফিরুন','Back to the map')}</button></div></div></div>
<button type="button" id="b-pet" hidden><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20s-7.500-4.600-7.500-10A4.200 4.200 0 0 1 12 7.400 4.200 4.200 0 0 1 19.500 10c0 5.400-7.500 10-7.500 10z"/></svg><span {lab('মিনিকে আদর করুন','Pet Mini')}></span></button>
<div id="score" hidden><b id="sc-n"></b><span id="sc-o"></span><strong id="sc-e" hidden role="status"></strong><button type="button" id="sc-x" {al('ম্যাচ শেষ করুন','End the match')}>{I['x']}</button></div>
<div id="photo" hidden><i id="ph-f" aria-hidden="true"></i><button type="button" id="ph-go" {al('ছবি সেভ করুন','Save the photo')}></button><button type="button" id="ph-x" {al('ফিরে যান','Go back')}>{I['x']}</button></div>
<button type="button" id="b-kk" class="kk-btn">{I['dog']}<span>{two('কুত্তা খোঁজ','Kutta Khoj')}</span></button>
<div id="kk-hud" hidden><p class="kk-c"><b id="kk-n">০/৩০</b><span id="kk-p"></span></p><p class="kk-m"><span id="kk-t"></span><i class="kk-bar"><u id="kk-u"></u><b></b><b></b><b></b><b></b><b></b></i></p><button type="button" id="kk-h" {al('ইঙ্গিত: ক্যামেরা একটা এলাকায় নিয়ে যাবে, ২০ পয়েন্ট খরচ','Clue: takes the camera to an area, costs 20 points')}>{two('ইঙ্গিত','Clue')}</button><button type="button" id="kk-x" {al('খেলা শেষ করুন','Finish the game')}>{I['x']}</button></div>
<p id="kk-msg" hidden role="status"></p>
<div id="kk-cel" hidden role="status"><p>{two('নতুন খেতাব','New title')}</p><b></b><span></span></div>
<div id="kk-win" hidden role="dialog" aria-labelledby="kk-wt"><div><p class="kk-k" id="kk-wk"></p><h2 id="kk-wt"></h2><p class="kk-en" id="kk-we" lang="en"></p><p id="kk-ws"></p><p id="kk-wb"></p><form id="kk-f"><input id="kk-nm" maxlength="14" minlength="2" autocomplete="nickname" required {al('আপনার নাম','Your name')}><button>{two('নাম তুলুন','Add my name')}</button></form><p id="kk-fm" role="status"></p><h3 id="kk-bh" hidden>{two('সেরা খোঁজারুরা','Top dog finders')}</h3><ol id="kk-b"></ol><div class="kk-b"><button type="button" id="kk-again">{two('আবার খেলুন','Play again')}</button><button type="button" id="kk-close">{two('বন্ধ করুন','Close')}</button></div></div></div>
<button type="button" id="go-walk" hidden>{I['feet']}<span>{two('এখানে হাঁটুন','Walk here')}</span></button>
<div id="pad" hidden><button type="button" id="p-reset" hidden {al('আটকে গেলে একটু পেছনে রাস্তায় ফিরুন','Stuck? Back onto the road')}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.500h10a5.500 5.500 0 1 1 0 11h-4M8 5 3.700 9.500 8 14"/></svg><span {lab('আটকে গেছেন? ফিরুন','Stuck? Go back')}></span></button><div class="pl"><div id="wheel" role="group" {al('স্টিয়ারিং, মাঝখানে চাপ দিলে হর্ন','Steering wheel, press the middle for the horn')}><svg viewBox="0 0 160 160" aria-hidden="true"><circle cx="80" cy="80" r="66" stroke="#26262e" stroke-width="19"/><circle cx="80" cy="80" r="66" stroke="#4b4a57" stroke-width="13"/><path d="M27 41a66 66 0 0 1 106 0" stroke="#c23a31" stroke-width="13"/><path d="M80 80 18 72M80 80l62-8M80 80v62" stroke="#26262e" stroke-width="17"/><path d="M80 80 20 73M80 80l60-7M80 80v60" stroke="#8b8a98" stroke-width="9"/><circle cx="80" cy="80" r="26" fill="#f6cb4f" stroke="#26262e" stroke-width="4"/><path d="M70 76h7l9-7v22l-9-7h-7zM91 74q5 6 0 12" stroke="#26262e" stroke-width="3" fill="none"/></svg></div><div id="bars"><button type="button" data-t="-1" {al('বাঁয়ে','Left')}>{I['l']}</button><button type="button" data-t="1" {al('ডানে','Right')}>{I['r']}</button></div></div><div class="pr"><button type="button" id="p-bell" {al('বেল বাজান','Ring the bell')}>{I['bell']}</button><button type="button" id="p-fast" hidden aria-pressed="false"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M13 2 5 13.500h5.500L10 22l8.500-12H13z"/></svg><span {lab('জোরে','Faster')}></span></button><button type="button" id="p-brk"><i></i><span {lab('ব্রেক','Brake')}></span></button><button type="button" id="p-gas"><i></i><span {lab('গতি','Go')}></span></button><div id="guns"><div role="group" {al('কী ছাড়বেন','What to throw')}><button type="button" data-m="water">{I['drop']}<span {lab('পানি-রং','Colour')}></span></button><button type="button" data-m="sky">{I['kite']}<span {lab('ঘুড়ি-বেলুন','Kites')}></span></button><button type="button" data-m="petal">{I['petal']}<span {lab('ফুল','Petals')}></span></button></div><button type="button" id="p-fire" {al('ছাড়ুন','Release')}></button></div></div></div>
<button type="button" id="p-catch" hidden>{I['dog']}<span>{two('ধরুন!','Catch!')}</span></button>
<div id="ride" hidden role="group" aria-label="Controls"></div>
<div id="stick" {al('হাঁটার জয়স্টিক','Walking joystick')}><i></i></div>
<div id="veil" aria-hidden="true"></div>
<div id="card" hidden role="dialog" aria-label="Following"><button type="button" class="ic" id="c-close" {al('বন্ধ করুন','Close')}>{I['x']}</button><div id="card-b"></div><div class="act"><button type="button" id="c-drive"></button><button type="button" id="c-follow">Follow</button><button type="button" id="c-next">Next</button></div></div>
<aside id="panel" hidden aria-label="Landmark"><div id="panel-b" tabindex="0"></div><div class="pn"><button type="button" class="ic" id="p-prev" {al('আগেরটি','Previous landmark')}>{I['l']}</button><button type="button" class="ic" id="p-next" {al('পরেরটি','Next landmark')}>{I['r']}</button><button type="button" id="p-close" {lab('মহল্লায় ফিরুন','Back to the town')}>Back to the town</button></div></aside>
<div id="tip" hidden></div>
<div id="load"><p lang="bn">মিরপুর ১০</p><p class="ld" lang="bn">আমাদের প্রিয় মিরপুর</p><div class="ll"><span>{two('অলিগলি আঁকা হচ্ছে','Drawing the lanes')}</span><span>{two('টং দোকানে চা বসছে','Putting the tea on')}</span><span>{two('মেট্রো স্টেশনে ঢুকছে','The metro is pulling in')}</span></div></div>
</section>
<section id="stories">
<div class="intro">
<h2>{two('একুশটা জায়গা, একটা মিরপুর','Twenty-one places, one Mirpur')}</h2>
<p class="bn" lang="bn">এই মডেলের রাস্তা, ভবনের মাপ আর মেট্রোর পথ আসল মানচিত্র থেকে নেওয়া। উত্তরে মিরপুর ১১, দক্ষিণে কাজীপাড়া, পশ্চিমে রূপনগর। নিচে প্রতিটি জায়গার ছোট গল্প, আসল ছবি, আর গল্প যেখান থেকে এসেছে তার লিংক।</p>
<p class="en" lang="en">The streets, the building footprints and the metro line in this model come from the real map: Mirpur 11 in the north, Kazipara in the south and Rupnagar in the west. Below is a short story for each place, with real photos and links to where the story came from.</p>
</div>
<div class="grid">
{chr(10).join(story(i,s) for i,s in enumerate(S,1))}
</div>
<div class="about" id="about">
<h2>{two('কতটা সত্যি, কতটা আঁকা','What is real and what is drawn')}</h2>
<div class="bn" lang="bn"><p><strong>আসল:</strong> রাস্তা ও রাস্তার নাম, ৮ হাজার ৭০০-র মতো ভবনের মাপ, মেট্রোর লাইন, ফুটওভার ব্রিজ, খেলার মাঠ, পুকুর, পুল আর সাত শর বেশি দোকানের নাম। এগুলো ওপেনস্ট্রিটম্যাপ থেকে। গোলচত্বর আর বিইউবিটির আশপাশের আরও শ খানেক দোকান, ফায়ার সার্ভিসের চত্বর আর সিএনজি পাম্পের জায়গা ডিসেম্বর ২০২৬-এ গুগল ম্যাপ দেখে মেলানো।</p><p><strong>অনুমান বা কল্পনা:</strong> বেশির ভাগ ভবনের উচ্চতা ও রং, গাছ, সাইনবোর্ডের রং আর বাংলা বানান, ফুটপাতের দোকান, নম্বরপ্লেট, মানুষ আর কুকুরের নাম, দেয়ালের রিকশা আর্ট, মোজাইক আর খিলানের নকশা, আর দশ চেনা মুখ। মেট্রোর কামরা আর স্টেশনের ভেতরটা ছবি দেখে আন্দাজে আঁকা, সময়সূচিও আসল নয়। হেলিকপ্টার, বিমান, পাইলট, ব্যাজ আর রেজিস্ট্রেশন নম্বর পুরোটাই কাল্পনিক। নম্বরপ্লেটগুলো বানানো, কারও গাড়ির সঙ্গে মিললে সেটা কাকতালীয়।</p><p>ভুল চোখে পড়লে বা কোনো গল্প যোগ করতে চাইলে <a href="/contact">আমাকে জানান</a>।</p></div>
<div class="en" lang="en"><p><strong>Real:</strong> the roads and their names, the footprints of about 8,700 buildings, the metro line, the footbridge, the playing fields, ponds and pools, and the names of more than 700 shops. These come from OpenStreetMap. About a hundred more shops around the circle and BUBT, the fire service grounds and the CNG stations were checked against Google Maps in December 2026.</p><p><strong>Estimated or made up:</strong> the height and colour of most buildings, the trees, the colours and Bangla spelling of the signs, the footpath stalls, the number plates, the people and the names of the dogs, the rickshaw art, mosaics and arches on the walls, and the ten faces who talk to you. The metro coach and the inside of the station are sketched from photos rather than measured, and the train times are not the real timetable. The helicopters, the plane, their crews, badges and registrations are entirely fictional. The plates are invented, so any match with a real vehicle is a coincidence.</p><p>Spotted a mistake, or have a Mirpur story that belongs here? <a href="/contact">Tell me</a>.</p></div>
<p class="credit"><span class="bn" lang="bn">মানচিত্রের তথ্য</span><span class="en" lang="en">Map data</span> © <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap contributors</a>. <span class="bn" lang="bn">ছবি</span><span class="en" lang="en">Photos</span>: <a href="https://commons.wikimedia.org/" target="_blank" rel="noopener">Wikimedia Commons</a>, <span class="bn" lang="bn">প্রতিটির নিচে আলোকচিত্রীর নাম আর লাইসেন্স আছে।</span><span class="en" lang="en">each credited to its photographer and licence.</span> <span class="en" lang="en">Drawn and built by</span><span class="bn" lang="bn">এঁকেছেন ও বানিয়েছেন</span> <a href="/">Fardin Raafi</a>.</p>
</div>
</section>
</main>
<p id="by" lang="en">Made by <a href="https://fardinraafi.com/" rel="author">Fardin Raafi</a></p>
<a id="osm" href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">© OpenStreetMap contributors</a>
<script src="/projects/map/mirpur-10.js?v={V}" defer></script>
</body>
</html>
'''
H=H.replace('</body>',TRACK+'\n</body>')
H=H.replace('\u2014','-').replace('\u2013','-')
open('/home/claude/portfolio/projects/map/mirpur-10.html','w').write(H)
print(len(H),len(DS),len(T))
