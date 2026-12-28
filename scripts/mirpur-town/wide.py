# The wider map: Mirpur 11 to Kazipara along the metro, and west to BUBT in Rupnagar.
# Reads osm-wide.txt.gz and mirpur-10-data.json, writes mirpur-10-wide.json. Run after prep.py and shops.py.
import gzip,json,math,random,collections,re
D=json.load(open('../../projects/map/mirpur-10-data.json'))
CORE=(-640,-570,500,500)
OUT=[(-1480,-1090),(-650,-1090),(-600,-1500),(-110,-1500),(40,-570),(500,-570),(500,500),(410,500),(641,1080),(219,1080),(20,500),(-640,500),(-1250,860),(-1400,1090),(-1690,1110),(-1740,940),(-1600,480),(-1480,90)]
FINE=(-1362,-722,-1060,-332)  # the streets around BUBT, drawn with the same care as Mirpur 10
def dec(a):
    o=[];x=y=0
    for i in range(0,len(a),2): x+=a[i];y+=a[i+1];o.append((x/2,y/2))
    return o
def inp(x,y,P):
    r=False
    for i in range(len(P)):
        (a,b),(c,d)=P[i-1],P[i]
        if (b>y)!=(d>y) and x<(c-a)*(y-b)/(d-b)+a:r=not r
    return r
def core(x,y,m=0): return CORE[0]+m<x<CORE[2]-m and CORE[1]+m<y<CORE[3]-m
def segd(px,py,a,b):
    dx,dy=b[0]-a[0],b[1]-a[1];l=dx*dx+dy*dy;t=0 if l==0 else max(0,min(1,((px-a[0])*dx+(py-a[1])*dy)/l));return math.hypot(px-a[0]-t*dx,py-a[1]-t*dy),t
def edge(x,y): return min(segd(x,y,OUT[i-1],OUT[i])[0] for i in range(len(OUT)))
def cen(P):
    A=cx=cy=0
    for i in range(len(P)):
        x0,y0=P[i-1];x1,y1=P[i];c=x0*y1-x1*y0;A+=c;cx+=(x0+x1)*c;cy+=(y0+y1)*c
    return (sum(p[0] for p in P)/len(P),sum(p[1] for p in P)/len(P),0) if abs(A)<1e-6 else (cx/(3*A),cy/(3*A),A/2)
L=[l.rstrip('\n').split('|') for l in gzip.open('osm-wide.txt.gz','rt')]
pts=lambda s:[tuple(map(float,p.split(','))) for p in s.split()]
def X(a,b,c,d):
    r=(b[0]-a[0],b[1]-a[1]);s=(d[0]-c[0],d[1]-c[1]);k=r[0]*s[1]-r[1]*s[0]
    if abs(k)<1e-9:return None
    q=(c[0]-a[0],c[1]-a[1]);t=(q[0]*s[1]-q[1]*s[0])/k;u=(q[0]*r[1]-q[1]*r[0])/k
    return (t,u) if -1e-6<=t<=1+1e-6 and -1e-6<=u<=1+1e-6 else None
RC=[(CORE[0],CORE[1]),(CORE[2],CORE[1]),(CORE[2],CORE[3]),(CORE[0],CORE[3])]
lines=[(OUT[i-1],OUT[i]) for i in range(len(OUT))]+[(RC[i-1],RC[i]) for i in range(4)]
def clip(P):
    out=[];cur=[]
    for a,b in zip(P,P[1:]):
        ts=sorted({0,1}|{max(0,min(1,z[0])) for z in (X(a,b,*l) for l in lines) if z})
        for t0,t1 in zip(ts,ts[1:]):
            if t1-t0<1e-6: continue
            f=lambda t:(a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t);m=f((t0+t1)/2)
            if inp(*m,OUT) and not core(*m):
                if not cur: cur=[f(t0)]
                cur.append(f(t1))
            elif cur: out.append(cur);cur=[]
    if cur: out.append(cur)
    return [c for c in out if sum(math.dist(p,q) for p,q in zip(c,c[1:]))>3]
names=[list(n) for n in D['names']];nidx={tuple(n):i for i,n in enumerate(names)};dg=str.maketrans('0123456789','০১২৩৪৫৬৭৮৯');isb=lambda s:any('\u0980'<=c<='\u09ff' for c in s)
FIX={'Begum Rokeya Sharani':('বেগম রোকেয়া সরণি','Begum Rokeya Sarani'),'Begum Rokeya Avenue':('বেগম রোকেয়া সরণি','Begum Rokeya Sarani'),'Rupnagar Road':('রূপনগর রোড','Rupnagar Road'),'Milk Vita Road':('মিল্ক ভিটা রোড','Milk Vita Road'),'Hazi Road':('হাজী রোড','Hazi Road'),'Commerce College Road':('কমার্স কলেজ রোড','Commerce College Road'),'Main Road':('মিরপুর রোড','Mirpur Road (towards Mirpur 1)'),'Shialbari Housing Estate Road':('শিয়ালবাড়ি হাউজিং রোড','Shialbari Housing Road'),'Rupnagar Back Side Service Road':('রূপনগর সার্ভিস রোড','Rupnagar Service Road')}
miss=collections.Counter()
def nm(s):
    a=(s.split('~')+['','',''])[:3];bn=next((q for q in(a[1],a[2],a[0]) if isb(q)),'');en=a[0] if not isb(a[0]) else (a[2] if not isb(a[2]) else '')
    if en in FIX: bn,en=FIX[en]
    elif en:
        m=re.match(r'(?i)(road|rd|line|lane|avenue|block)[\s\-]*(?:no\.?|number)?[\s\-]*0*(\d+)\b',en)
        if m:
            k=m[1].lower();w={'road':('রোড','Road'),'rd':('রোড','Road'),'line':('লেন','Lane'),'lane':('লেন','Lane'),'avenue':('এভিনিউ','Avenue'),'block':('ব্লক','Block')}[k];bn=w[0]+' '+m[2].translate(dg);en=w[1]+' '+m[2]
        elif not bn: miss[en]+=1;return -1
    elif bn:
        if 'রোকেয়া' in bn: bn,en=FIX['Begum Rokeya Sharani']
        elif 'রূপনগর' in bn: bn,en=FIX['Rupnagar Road']
        else: en=bn
    if not en: return -1
    k=(bn,en)
    if k not in nidx: nidx[k]=len(names);names.append([bn,en])
    return nidx[k]
def width(t,lanes,ow):
    if t=='primary':return {1:6,2:8.5,3:11}.get(lanes,11)
    if t in('primary_link','tertiary_link'):return 5
    if t in('tertiary','secondary'):return (7 if ow else {0:9,2:8,4:13}.get(lanes,9)) if not(ow and lanes==4) else 10
    return {'residential':5.2,'unclassified':7,'living_street':4,'service':4.5}[t]
TY=['primary','primary_link','tertiary','unclassified','residential','living_street','service'];MAP={'secondary':'tertiary','tertiary_link':'primary_link'}
rd=[]
for l in L:
    if l[0]!='R': continue
    ln=int(l[2]) if l[2].isdigit() else 0;ow='ow' in l[3]
    for P in clip(pts(l[5])): rd.append(dict(t=MAP.get(l[1],l[1]),w=width(l[1],ln,ow),ow=ow or l[1].endswith('_link'),n=nm(l[4]),P=P,jn='jn' in l[3]))
print('roads',len(rd),'unnamed',miss.most_common(12))
for r in rd:  # Road 7 in Rupnagar: the map drew it hard against the houses on the north side, so move it to the middle of the gap
    P=r['P']
    if P[0][0]<P[-1][0]: P=P[::-1]
    if r['n']>=0 and names[r['n']][1]=='Road 7' and math.dist(P[0],(-1195,-485))<4:
        a,b=P[0],P[1];l=math.dist(a,b);u=((b[0]-a[0])/l,(b[1]-a[1])/l);r['P']=[a]+[(a[0]+u[0]*k+u[1]*o,a[1]+u[1]*k-u[0]*o) for k,o in((8,1.5),(30,1.6),(45,1.2),(75,1.1),(100,1.2),(125,1.0),(140,.4))]+P[1:];print('road 7',[(round(x),round(y)) for x,y in r['P']])
segs=[(i,j) for i,r in enumerate(rd) for j in range(len(r['P'])-1)];cuts=collections.defaultdict(list);G=collections.defaultdict(list)
for i,j in segs:
    a,b=rd[i]['P'][j],rd[i]['P'][j+1]
    for gx in range(int(min(a[0],b[0])//40),int(max(a[0],b[0])//40)+1):
        for gy in range(int(min(a[1],b[1])//40),int(max(a[1],b[1])//40)+1): G[gx,gy].append((i,j))
done=set()
for c in G.values():
    for A in range(len(c)):
        for B in range(A+1,len(c)):
            (i,j),(k,m)=c[A],c[B]
            if i==k or (c[A],c[B]) in done: continue
            done.add((c[A],c[B]));z=X(rd[i]['P'][j],rd[i]['P'][j+1],rd[k]['P'][m],rd[k]['P'][m+1])
            if z: cuts[i,j].append(z[0]);cuts[k,m].append(z[1])
for i,r in enumerate(rd):
    for e in(0,-1):
        p=r['P'][e]
        if edge(*p)<.6 or min(abs(p[0]-CORE[0]),abs(p[0]-CORE[2]),abs(p[1]-CORE[1]),abs(p[1]-CORE[3]))<.6: continue
        best=None
        for dx in(-1,0,1):
            for dy in(-1,0,1):
                for k,m in G.get((int(p[0]//40)+dx,int(p[1]//40)+dy),()):
                    if k==i: continue
                    d,t=segd(*p,rd[k]['P'][m],rd[k]['P'][m+1])
                    if d<3 and(best is None or d<best[0]): best=(d,k,m,t)
        if best:
            d,k,m,t=best;cuts[k,m].append(t);a,b=rd[k]['P'][m],rd[k]['P'][m+1];r['P'][e]=(a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t)
nodes=dec(D['nodes']);N0=len(nodes);grid=collections.defaultdict(list);border=[i for i,p in enumerate(nodes) if min(abs(p[0]-CORE[0]),abs(p[0]-CORE[2]),abs(p[1]-CORE[1]),abs(p[1]-CORE[3]))<1.5]
for i in border: grid[round(nodes[i][0]/1.6),round(nodes[i][1]/1.6)].append(i)
joined=set()
def node(p):
    kx,ky=round(p[0]/1.6),round(p[1]/1.6)
    for dx in(-1,0,1):
        for dy in(-1,0,1):
            for n in grid.get((kx+dx,ky+dy),()):
                if math.dist(nodes[n],p)<1.8:
                    if n<N0: joined.add(n)
                    return n
    nodes.append(p);grid[kx,ky].append(len(nodes)-1);return len(nodes)-1
raw=[];use=collections.Counter()
for i,r in enumerate(rd):
    Q=[];P=r['P']
    for j in range(len(P)-1):
        a,b=P[j],P[j+1]
        for t in sorted({0}|{t for t in cuts[i,j] if .001<t<.999}): Q.append((node((a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t)),t>0 or any(u<=.001 for u in cuts[i,j]) or(j>0 and any(u>=.999 for u in cuts[i,j-1]))))
    Q.append((node(P[-1]),True));seq=[]
    for n,c in Q:
        if not seq or seq[-1][0]!=n: seq.append([n,c])
    seq[0][1]=seq[-1][1]=True;raw.append(seq)
    for n in {n for n,c in seq}: use[n]+=1
edges=[]
for r,seq in zip(rd,raw):
    cur=[seq[0][0]]
    for n,c in seq[1:]:
        cur.append(n)
        if c or use[n]>1 or n<N0:
            if len(cur)>1 and not(len(cur)==2 and cur[0]==cur[1]): edges.append([cur[0],cur[-1],TY.index(r['t']),r['w'],int(r['ow']),r['n'],int(r['jn']),0]+cur[1:-1])
            cur=[n]
print('joined to the old map at',len(joined),'of',len(border),'border points, edges',len(edges))
adj=collections.defaultdict(set)
for e in D['edges']+edges: adj[e[0]].add(e[1]);adj[e[1]].add(e[0])
start=next(e[0] for e in D['edges'] if e[7]);seen={start};st=[start]
while st:
    u=st.pop()
    for v in adj[u]-seen: seen.add(v);st.append(v)
for e in edges: e[7]=int(e[0] in seen)
print('connected',sum(e[7] for e in edges))
# buildings
RS=[(r['P'],r['w'],r['t']) for r in rd];RG=collections.defaultdict(list)
for P,w,t in RS:
    for a,b in zip(P,P[1:]):
        for gx in range(int((min(a[0],b[0])-30)//40),int((max(a[0],b[0])+30)//40)+1):
            for gy in range(int((min(a[1],b[1])-30)//40),int((max(a[1],b[1])+30)//40)+1): RG[gx,gy].append((a,b,w,t))
def rdp(P,e):
    if len(P)<3: return P
    d,i=max((segd(*P[i],P[0],P[-1])[0],i) for i in range(1,len(P)-1));return [P[0],P[-1]] if d<e else rdp(P[:i+1],e)[:-1]+rdp(P[i:],e)
CAMP=[(-1184,-533),(-1181,-564),(-1148,-542),(-1175,-486),(-1157,-490),(-1196,-452)]  # drawn by hand in src/campus.js (the last one is a plain neighbour)
# along Mirpur Road to Sony and the Mirpur 1 circle the fronts are drawn with the same care, the blocks behind stay simple
M1=[(P,w) for P,w,t in RS if t=='primary']
M1+=[(P,w) for P,w,t in RS if t=='tertiary' and all(math.dist(p,(-1356,780))<420 for p in P)]
def m1(c,Q): return c[0]<-640 and c[1]>90 and (math.dist(c[:2],(-1356,780))<95 or any(segd(x,y,A,B)[0]<w/2+17 for x,y in Q for P,w in M1 for A,B in zip(P,P[1:]) if A[0]<-600))
random.seed(77);fine=[];far=[];q=lambda v:int(round(v*2))
def enc(P):
    o=[];px=py=0
    for x,y in P: X_,Y=q(x),q(y);o+=[X_-px,Y-py];px,py=X_,Y
    return o
for l in L:
    if l[0]!='B': continue
    P=pts(l[4])
    if P[0]==P[-1]: P=P[:-1]
    if len(P)<3: continue
    c=cen(P);a=abs(c[2])
    if a<42 or not inp(c[0],c[1],OUT) or core(c[0],c[1],-4): continue
    if math.dist(c[:2],(-1356,783))<8: print('garden');continue
    if math.dist(c[:2],(-1353,712))<14 and a>2500: print('sony square',[round(v) for v in c]);continue
    if any(math.dist(c[:2],k)<8 for k in CAMP[:-1]): print('campus',[round(v) for v in c],l[3]);continue
    if edge(c[0],c[1])<math.sqrt(a)*.72 or any(not inp(x,y,OUT) or core(x,y) for x,y in P): continue
    near=RG.get((int(c[0]//40),int(c[1]//40)),())
    if any(segd(c[0],c[1],A,B)[0]<w*.45 for A,B,w,t in near): continue
    big=min([segd(c[0],c[1],A,B)[0]-w/2 for A,B,w,t in near if t in('primary','tertiary')] or [99])
    try: n=max(1,min(20,int(float(l[1]))))
    except: n=(random.choice([4,5,6,6,7,8,9,10]) if a>90 else random.choice([2,3,4,5])) if big<26 else (random.choice([3,4,5,8]) if a>450 else random.choice([3,4,5,5,6,6,6,7,8]) if a>90 else random.choice([2,3,4,5]))
    if -1070<c[0]<-840 and -760<c[1]<-560 and a<130: n=1  # the tin roofs of the Shialbari settlement
    lx=(c[0]+1194)*.96-(c[1]+502)*.28; lz=(c[0]+1194)*.28+(c[1]+502)*.96
    if -48<lx<-5 and -85<lz<46: n=min(n,3 if a>90 else 2)  # low across the road, so the campus can be seen (heights there are guesses anyway)
    if c[2]<0: P=P[::-1]
    F=(FINE[0]<c[0]<FINE[2] and FINE[1]<c[1]<FINE[3]) or m1(c,P)
    if not F and len(P)>5: P=rdp(P+[P[0]],1.6)[:-1]
    if len(P)<3: continue
    (fine if F else far).append([n,1 if l[2]=='place_of_worship' else 0]+enc(P))
print('buildings near BUBT',len(fine),'further out',len(far))
# metro, both tracks averaged
rl=[pts(l[4]) for l in L if l[0]=='M']
def at(P,y):
    for a,b in zip(P,P[1:]):
        if min(a[1],b[1])<=y<=max(a[1],b[1]) and a[1]!=b[1]: return a[0]+(b[0]-a[0])*(y-a[1])/(b[1]-a[1])
metro=[]
for y in range(-1540,1141,40):
    x=[v for v in(at(P,y) for P in rl) if v is not None]
    if x: metro.append((sum(x)/len(x),y))
print('metro',metro[0],metro[-1],len(metro))
K={k[1]:i for i,k in enumerate(D['kinds'])};kk=lambda k:K.get(k) if k in K else (print('no kind',k) or K['Corner shop']);shop=[[x,z,kk(k),bn,en] for x,z,k,bn,en in [
 (-1213,-489,'Pharmacy','এম মেডিসিন কর্নার','M Medicine Corner'),(-1216,-500,'Bakery','ভাগ্যকুল সুইটস এন্ড বেকারি','Vaggokul Sweets & Bakery'),(-1212,-508,'Fast food','টেস্টি ট্রিট','Tasty Treat'),(-1217,-512,'Cafe','স্টার কমিক ক্যাফে','Star Comic Cafe'),(-1214,-496,'Hotel','সুপার হোস্টেল','Super Hostel'),
 (-1205,-473,'Corner shop','শারমিন জেনারেল স্টোর','Sharmin General Store'),(-1202,-455,'Gym','আলফা স্ট্রেংথ জিম','Alpha Strength Gym'),(-1208,-437,'Restaurant','মোল্লার হোটেল','Mollar Hotel'),
 (-1392,-436,'Restaurant','শিলাস কিচেন','Shila’s Kitchen'),(-1357,-510,'Restaurant','ফুড টাচ','Food Touch'),
 (-1306,-417,'Restaurant','শখের ঘর','Shokher Ghor'),(-1300,-413,'Fast food','কফি এক্সপ্রেস এন্ড ফাস্ট ফুড','Coffee Express & Fast Food'),(-1267,-426,'Jewellery','ইজালেবেল','IzaLabel'),(-1138,-475,'Restaurant','পাফড রাইস ফ্যাক্টরি','Puffed Rice Factory'),(-1177,-436,'Laundry','হাওলাদার ওয়াশিং প্ল্যান্ট','Howladar Washing Plant'),
 (-1317,-497,'Clothes','মেড এন্ড নুন ক্রিয়েশনস','Meed & Noon Creations'),(-1286,-524,'Books','আজমীর ফকির বুকস লাইব্রেরি','Azmir Fakir Books Library'),(-1236,-541,'Dry cleaning','ক্লিন কেয়ার লন্ড্রি','Clean Care Laundry'),(-1228,-539,'Corner shop','রূপনগর ভ্যারাইটিজ স্টোর','Rupnagor Varieties Store'),(-1225,-545,'Fast food','তূর্য ফাস্টফুড','Turzo Fastfood'),(-1228,-555,'Pharmacy','জিনিল ফার্মেসি','Jinil Pharmacy'),(-1290,-564,'Computers','ডাটা রিকোভারি স্টেশন','Data Recovery Station'),
 (-1270,-594,'Shop','মিরপুর জেনারেল হাসপাতাল','Mirpur General Hospital'),(-1270,-582,'Corner shop','তৌফিক্স বার্ডস','Toufiq’s Birds'),(-1220,-598,'Gifts','হলমার্ক গিফট শপ','Hallmark Gift Shop'),(-1206,-584,'Pharmacy','আপন ফার্মেসি','Apon Pharmacy'),(-1213,-600,'Tailor','সাজ ঘর','Saj Ghor'),(-1268,-601,'Fast food','বাইট বাজ','Bite Buzz'), (-1379, 819, 'Bank', 'ডাচ-বাংলা ব্যাংক', 'Dutch-Bangla Bank'),
 (-1329, 793, 'Clothes', 'রিটজি ফ্যাশন ওয়ার্ল্ড', 'Ritzy FashionWorld'),
 (-1349, 813, 'Restaurant', 'সিটি মহল দেশি খাবার', 'City Mahal Deshi Khabar'),
 (-1338, 806, 'Clothes', 'রংজয়ী', 'Rongjoyee'),
 (-1301, 778, 'Books', 'বুকশেলফ', 'Bookshelf'),
 (-1304, 772, 'Clothes', 'গ্রামীণ বিকাশ', 'Grameen Bikas'),
 (-1322, 731, 'Supermarket', 'ইনফিনিটি মেগা মল', 'Infinity Mega Mall'),
 (-1372, 838, 'Optician', 'রমজান অপটিকস', 'Romjan Optics'),
 (-1398, 842, 'Optician', 'জনতা অপটিকস', 'Janata Optics'),
 (-1403, 849, 'Shop', 'মেডিনেট হেলথ কেয়ার', 'Medinet Health Care'),
 (-1433, 807, 'Shoes', 'এপেক্স', 'Apex'),
 (-1438, 809, 'Clothes', 'টপ টেন', 'Top 10'),
 (-1450, 805, 'Bank', 'ব্যাংক এশিয়া', 'Bank Asia'),
 (-1420, 842, 'Clothes', 'রেমন্ড', 'Raymond'),
 (-1409, 853, 'Shop', 'সুপারকেয়ার হাসপাতাল', 'SuperCare Hospital'),
 (-1424, 843, 'Electronics', 'সিঙ্গার', 'Singer'),
 (-1423, 848, 'Restaurant', 'কাচ্চি ভাই', 'Kacchi Bhai'),
 (-1451, 819, 'Shoes', 'বাটা', 'Bata'),
 (-1376, 697, 'Coffee', 'ক্রিমসন কাপ', 'Crimson Cup'),
 (-1381, 700, 'Clothes', 'জেন্টল পার্ক', 'Gentle Park'),
 (-1392, 684, 'Fast food', 'কুপার্স', 'Coopers'),
 (-1396, 683, 'Bank', 'সিটি ব্যাংক', 'City Bank'),
 (-1432, 712, 'Restaurant', 'সুপ্রিম ডাইনার্স', 'Supreme Diners'),
 (-1431, 693, 'Boutique', 'আড়ং', 'Aarong'),
 (-1445, 708, 'Clothes', 'লা রিভ', 'La Reve'),
 (-1420, 641, 'Supermarket', 'আগোরা', 'Agora'),
 (-1426, 628, 'Clothes', 'ইয়েলো', 'Yellow'),
 (-1489, 684, 'Restaurant', 'ডমিনোস পিজা', 'Domino’s Pizza'),
 (-1485, 674, 'Bakery', 'টেস্টি ট্রিট', 'Tasty Treat'),
 (-1450, 604, 'Shop', 'বাংলাদেশ আই হসপিটাল', 'Bangladesh Eye Hospital'),
 (-1430, 623, 'Bank', 'স্ট্যান্ডার্ড ব্যাংক', 'Standard Bank'),
 (-1473, 827, 'Clothes', 'জারা', 'Zara'),
 (-1489, 831, 'Shoes', 'বে', 'Bay'),
 (-1508, 853, 'Bank', 'ব্যাংক এশিয়া', 'Bank Asia'),
 (-1552, 863, 'Shoes', 'জাহিন সু', 'Jahin Shoe'),
 (-1558, 868, 'Optician', 'অ্যাপোলো অপটিকস', 'Appolo Optics'),
 (-1568, 879, 'Optician', 'রাজীব অপটিকস', 'Rajib Optics'),
 (-1520, 922, 'Restaurant', 'ক্যাফে ধানসিঁড়ি', 'Caffe Dhansiri'),
 (-1524, 931, 'Corner shop', 'প্রিন্স প্লাজা', 'Prince Plaza'),
 (-1528, 925, 'Sweets', 'প্রিন্স সুইট', 'Prince Sweet'),
 (-1580, 902, 'Department store', 'মুক্তবাংলা শপিং কমপ্লেক্স', 'Mukto Bangla Shopping Complex'),
 (-1597, 889, 'Computers', 'কম্পিউটার ওয়ার্ল্ড', 'Computer World'),
 (-1531, 985, 'Bank', 'রূপালী ব্যাংক', 'Rupali Bank'),
 (-1538, 952, 'Mobile phones', 'স্যামসাং', 'Samsung'),
 (-1535, 959, 'Hotel', 'গ্র্যান্ড প্রিন্স হোটেল', 'Grand Prince Hotel'),
 (-1537, 1032, 'Bank', 'সোনালী ব্যাংক', 'Sonali Bank'),
 (-1594, 977, 'Department store', 'মুক্তি প্লাজা', 'Mukti Plaza'),
 (-1594, 1009, 'Department store', 'ক্যাপিটাল টাওয়ার শপিং কমপ্লেক্স', 'Capital Tower Shopping Complex'),
 (-1589, 1041, 'Bank', 'সিটি ব্যাংক', 'City Bank'),
 (-1588, 1051, 'Sweets', 'বনলতা সুইটস', 'Banalata Sweets'),
 (-1542, 1055, 'Bank', 'এনসিসি ব্যাংক', 'NCC Bank'),
 (-1589, 997, 'Restaurant', 'বিরিয়ানি হাউজ', 'Biriyani House'),
 (-1551, 1035, 'Restaurant', 'কলকাতা কাচ্চি', 'Kolkata Kacchi'),
 (-1682, 939, 'Department store', 'বাগদাদ শপিং কমপ্লেক্স', 'Bagdad Shopping Complex'),
 (-1674, 951, 'Bank', 'প্রাইম ব্যাংক', 'Prime Bank'),
 (-1634, 922, 'Books', 'পপি লাইব্রেরি', 'Popy Library'),
 (-1598, 925, 'Books', 'অঙ্কুর লাইব্রেরি', 'Ongkur Library'),
 (-1625, 976, 'Restaurant', 'কুতুব শাহ রেস্টুরেন্ট', 'Kutub Shah Restaurant'),
 (-1636, 987, 'Herbal', 'সাধনা ঔষধালয়', 'Shadhona Oushadhalaya'),
 (-1646, 1016, 'Department store', 'কো-অপারেটিভ শপিং মল', 'Co-operative Shopping Mall'),
 (-1211, 728, 'Coaching', 'ড্যাপস স্কুল', 'DAPS School'),
 (-1212, 706, 'Restaurant', 'ওয়েস্টার্ন গ্রিল', 'Western Grill Restaurant'),
 (-1285, 648, 'Coaching', 'আল নাহিয়ান হাই স্কুল', 'Al Nahian High School'),
 (-1129, 654, 'Sweets', 'ভাগ্যকুল মিষ্টান্ন ভান্ডার', 'Bhaggokul Mishtanno Bhandar'),
 (-1150, 661, 'Hotel', 'হোটেল শিকদার আবাসিক', 'Hotel Sikder Residential'),
 (-1046, 640, 'Coaching', 'ইউসেপ মিরপুর টেকনিক্যাল স্কুল', 'UCEP Mirpur Technical School'),
 (-916, 524, 'Shop', 'বাংলাদেশ মুদ্রা জাদুঘর', 'Bangladesh Currency Museum'),
 (-783, 486, 'Bank', 'গ্রামীণ ব্যাংক', 'Grameen Bank'),
 (-748, 407, 'Shop', 'মিরপুর পোস্ট অফিস', 'Mirpur Post Office'),
 (-1263,-622,'Restaurant','ডোরাস ডেলিক্যাসি','DORA’s Delicacy')]]
areas=[['water',enc([(-1478,-428),(-1445,-440),(-1364,-464),(-1373,-505),(-1380,-505),(-1377,-470),(-1445,-448),(-1478,-437)])],['wood',enc([(-1050,-640),(-1000,-618),(-940,-585),(-900,-556),(-872,-515),(-856,-440),(-866,-385),(-908,-366),(-962,-388),(-1012,-436),(-1030,-470),(-1050,-500),(-1052,-560)])],['pitch',enc([(-1150,-280),(-1069,-300),(-1060,-262),(-1140,-242)])],['play',enc([(-1329,-622),(-1303,-630),(-1296,-606),(-1322,-599)])],['pitch',enc([(-708,-175),(-660,-186),(-650,-130),(-697,-120)])],['pitch',enc([(-1690, 869), (-1623, 828), (-1600, 868), (-1664, 920)])],['pitch',enc([(-798, 250), (-725, 200), (-672, 280), (-742, 327)])],['play',enc([(-1585, 544), (-1541, 514), (-1504, 579), (-1548, 609)])],['park',enc([(-641, 102), (-645, 112), (-739, 182), (-746, 171)])],['play',enc([(-698, 188), (-666, 235), (-645, 221), (-645, 166)])],['play',enc([(-981, 603), (-960, 638), (-998, 652), (-1022, 628)])],['pitch',enc([(-1336, 227), (-1320, 215), (-1305, 234), (-1322, 247)])],['play',enc([(-1579, 840), (-1569, 868), (-1515, 838), (-1538, 802)])],['grave',enc([(-176,-745),(-90,-765),(-60,-660),(-120,-640),(-160,-660)])]]
J=dict(out=[v for p in OUT for v in p],fine=FINE,names=names[len(D['names']):],nodes=enc(nodes[N0:]),edges=edges,b=fine,far=far,metro=enc(metro),shop=shop,areas=areas)
s=json.dumps(J,ensure_ascii=False,separators=(',',':'));open('../../projects/map/mirpur-10-wide.json','w').write(s);print(len(s),len(gzip.compress(s.encode())))
