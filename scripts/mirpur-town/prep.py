import math,json,random,collections
R=(-640,-570,500,500)
L=[l.rstrip('\n').split('|') for l in open('osm.txt')]
def pts(s):return [tuple(map(float,p.split(','))) for p in s.split()]
def cen(P):
    A=cx=cy=0
    for i in range(len(P)):
        x0,y0=P[i-1];x1,y1=P[i];c=x0*y1-x1*y0;A+=c;cx+=(x0+x1)*c;cy+=(y0+y1)*c
    if abs(A)<1e-6:return sum(p[0] for p in P)/len(P),sum(p[1] for p in P)/len(P),0
    return cx/(3*A),cy/(3*A),A/2
def inp(x,y,P):
    r=False
    for i in range(len(P)):
        (a,b),(c,d)=P[i-1],P[i]
        if (b>y)!=(d>y) and x<(c-a)*(y-b)/(d-b)+a:r=not r
    return r
def inr(x,y,m=0):return R[0]+m<=x<=R[2]-m and R[1]+m<=y<=R[3]-m
def segd(px,py,a,b):
    dx,dy=b[0]-a[0],b[1]-a[1];l=dx*dx+dy*dy
    t=0 if l==0 else max(0,min(1,((px-a[0])*dx+(py-a[1])*dy)/l))
    return math.hypot(px-a[0]-t*dx,py-a[1]-t*dy),t
# ---- roads
names=[];nidx={}
def nm(s):
    a=(s.split('~')+['','',''])[:3]
    bn=next((q for q in (a[2],a[1]) if any('\u0980'<=c<='\u09ff' for c in q)),'')
    en=a[0] or (a[1] if not any('\u0980'<=c<='\u09ff' for c in a[1]) else '')
    FIX={'Begum Rokeya Sharani':('বেগম রোকেয়া সরণি','Begum Rokeya Sarani'),'Main Road':('মিরপুর রোড','Mirpur Road (towards Mirpur 1)'),'Mirpur 10 Road':('মিরপুর রোড','Mirpur Road (towards Mirpur 1)'),
     'Mirpur Road -13':('মিরপুর ১৩ রোড','Mirpur 13 Road'),'Mirpur 14 Rd':('মিরপুর ১৪ রোড','Mirpur 14 Road'),'Mirpur-10 Circle':('মিরপুর ১০ গোলচত্বর','Mirpur 10 Circle'),
     'Avenue 1':('এভিনিউ ১','Avenue 1'),'Avenue 5':('এভিনিউ ৫','Avenue 5'),'Boundary Road':('বাউন্ডারি রোড','Boundary Road'),'Mirpur Main Road':('মিরপুর মেইন রোড','Mirpur Main Road'),
     'Benaroshi Polli Road':('বেনারসি পল্লী রোড','Benarasi Palli Road'),'Benaroshi Polli':('বেনারসি পল্লী','Benarasi Palli'),'Somaj Kollyan Road':('সমাজকল্যাণ রোড','Somaj Kollyan Road'),
     'Shat Tara Masjid Road':('সাত তারা মসজিদ রোড','Shat Tara Masjid Road'),'Folpotti Road':('ফলপট্টি রোড','Folpotti (Fruit Row) Road'),'Water Tank Road, Section-10':('ওয়াটার ট্যাংক রোড','Water Tank Road'),
     'Senpara Parbata':('সেনপাড়া পর্বতা','Senpara Parbata'),'Bazaar Road':('বাজার রোড','Bazaar Road'),'Milk Vita Road':('মিল্ক ভিটা রোড','Milk Vita Road'),'Love Road':('লাভ রোড','Love Road'),
     'Baten Street':('বাতেন সড়ক','Baten Street'),'CCDB Road':('সিসিডিবি গলি','CCDB Lane'),'Master Para Road':('মাস্টারপাড়া রোড','Master Para Road'),'Kathal Toli Road':('কাঁঠালতলী রোড','Kathaltoli Road'),
     'Mirpur 10-2 Service Road':('মিরপুর ২ সার্ভিস রোড','Mirpur 2 Service Road'),'Mirpur 2 Road':('মিরপুর ২ রোড','Mirpur 2 Road'),'Orginal 10':('অরিজিনাল ১০','Original 10'),'Seven Up Goli':('সেভেন আপ গলি','Seven Up Goli')}
    if not en and bn:
        en='Begum Rokeya Sharani' if 'রোকেয়া' in bn else ''
    if en in FIX: bn,en=FIX[en]
    elif en:
        import re
        dg=str.maketrans('0123456789','০১২৩৪৫৬৭৮৯')
        m=re.search(r'(\d+)',en)
        if m and re.match(r'(Road|Lane|Line|Lean|Ln)',en):
            k=en[:2]; bn=('রোড ' if k=='Ro' else 'লেন ')+m[1].lstrip('0').translate(dg); en=('Road ' if k=='Ro' else 'Lane ')+m[1].lstrip('0')
        elif m and 'no' in en.lower(): bn=m[1].translate(dg)+' নং গলি'; en='Lane no. '+m[1]
    if not en: return -1
    if (bn,en) not in nidx: nidx[(bn,en)]=len(names);names.append([bn,en])
    return nidx[(bn,en)]
def clip(P):
    out=[];cur=[]
    for i in range(len(P)-1):
        a,b=P[i],P[i+1];t0,t1=0,1;dx,dy=b[0]-a[0],b[1]-a[1];ok=True
        for p,q in((-dx,a[0]-R[0]),(dx,R[2]-a[0]),(-dy,a[1]-R[1]),(dy,R[3]-a[1])):
            if p==0:
                if q<0:ok=False
            else:
                r=q/p
                if p<0:t0=max(t0,r)
                else:t1=min(t1,r)
        if not ok or t0>t1:
            if cur:out.append(cur);cur=[]
            continue
        A=(a[0]+t0*dx,a[1]+t0*dy);B=(a[0]+t1*dx,a[1]+t1*dy)
        if not cur:cur=[A]
        elif math.hypot(cur[-1][0]-A[0],cur[-1][1]-A[1])>.01:
            out.append(cur);cur=[A]
        cur.append(B)
        if t1<1:out.append(cur);cur=[]
    if cur:out.append(cur)
    return [c for c in out if sum(math.dist(c[i],c[i+1]) for i in range(len(c)-1))>3]
def width(t,lanes,ow):
    if t=='primary':return {1:6,2:8.5,3:11}.get(lanes,11)
    if t=='primary_link':return 5
    if t=='tertiary':return (7 if ow else {0:9,2:8,4:13}.get(lanes,9)) if not(ow and lanes==4) else 10
    return {'residential':5.2,'unclassified':7,'living_street':4,'service':4.5}[t]
rd=[]
for l in L:
    if l[0]!='R' or l[1] not in('primary','primary_link','tertiary','residential','unclassified','living_street','service'):continue
    ln=int(l[2]) if l[2].isdigit() else 0; ow='yes' in l[3]
    for P in clip(pts(l[5])):
        rd.append(dict(t=l[1],w=width(l[1],ln,ow),ow=ow or l[1]=='primary_link',n=nm(l[4]),P=P,jn='jn' in l[3]))
print('roads',len(rd))
# split points
segs=[(i,j) for i,r in enumerate(rd) for j in range(len(r['P'])-1)]
cuts=collections.defaultdict(list)
def cross(a,b,c,d):
    r=(b[0]-a[0],b[1]-a[1]);s=(d[0]-c[0],d[1]-c[1]);k=r[0]*s[1]-r[1]*s[0]
    if abs(k)<1e-9:return
    q=(c[0]-a[0],c[1]-a[1]);t=(q[0]*s[1]-q[1]*s[0])/k;u=(q[0]*r[1]-q[1]*r[0])/k
    if -1e-6<=t<=1+1e-6 and -1e-6<=u<=1+1e-6:return t,u
for A in range(len(segs)):
    i,j=segs[A];a,b=rd[i]['P'][j],rd[i]['P'][j+1]
    for B in range(A+1,len(segs)):
        k,m=segs[B]
        if i==k:continue
        c,d=rd[k]['P'][m],rd[k]['P'][m+1]
        if max(a[0],b[0])<min(c[0],d[0]) or max(c[0],d[0])<min(a[0],b[0]) or max(a[1],b[1])<min(c[1],d[1]) or max(c[1],d[1])<min(a[1],b[1]):continue
        z=cross(a,b,c,d)
        if z:cuts[(i,j)].append(z[0]);cuts[(k,m)].append(z[1])
# snap loose ends to nearby road
for i,r in enumerate(rd):
    for e in (0,-1):
        p=r['P'][e]
        if min(abs(p[0]-R[0]),abs(p[0]-R[2]),abs(p[1]-R[1]),abs(p[1]-R[3]))<.6:continue
        best=None
        for k,m in segs:
            if k==i:continue
            d,t=segd(*p,rd[k]['P'][m],rd[k]['P'][m+1])
            if d<3 and (best is None or d<best[0]):best=(d,k,m,t)
        if best:
            d,k,m,t=best;cuts[(k,m)].append(t)
            a,b=rd[k]['P'][m],rd[k]['P'][m+1];q=(a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t)
            r['P'][e]=q
nodes=[];grid={}
def node(p):
    kx,ky=round(p[0]/1.6),round(p[1]/1.6)
    for dx in(-1,0,1):
        for dy in(-1,0,1):
            for n in grid.get((kx+dx,ky+dy),()):
                if math.dist(nodes[n],p)<1.6:return n
    nodes.append(p);grid.setdefault((kx,ky),[]).append(len(nodes)-1);return len(nodes)-1
raw=[]
use=collections.Counter()
for i,r in enumerate(rd):
    Q=[];P=r['P']
    for j in range(len(P)-1):
        a,b=P[j],P[j+1]
        ts=sorted(set([0]+[t for t in cuts[(i,j)] if .001<t<.999]))
        for t in ts:Q.append((node((a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t)),t>0 or any(u<=.001 for u in cuts[(i,j)]) or (j>0 and any(u>=.999 for u in cuts[(i,j-1)]))))
    Q.append((node(P[-1]),True))
    seq=[];
    for n,c in Q:
        if not seq or seq[-1][0]!=n:seq.append([n,c])
    seq[0][1]=True;seq[-1][1]=True
    raw.append(seq)
    for n in set(n for n,c in seq):use[n]+=1
edges=[]
for r,seq in zip(rd,raw):
    cur=[seq[0][0]]
    for n,c in seq[1:]:
        cur.append(n)
        if c or use[n]>1:
            if len(cur)>1 and not(len(cur)==2 and cur[0]==cur[1]):
                edges.append([cur[0],cur[-1],cur[1:-1],r['t'],r['w'],int(r['ow']),r['n'],int(r['jn'])])
            cur=[n]
# largest component (undirected)
adj=collections.defaultdict(set)
for e in edges:adj[e[0]].add(e[1]);adj[e[1]].add(e[0])
seen={};comp=0
for s in list(adj):
    if s in seen:continue
    st=[s];seen[s]=comp
    while st:
        u=st.pop()
        for v in adj[u]:
            if v not in seen:seen[v]=comp;st.append(v)
    comp+=1
cc=collections.Counter(seen.values());big=cc.most_common(1)[0][0];print('comps',cc.most_common(4),'nodes',len(nodes),'edges',len(edges))
TY=['primary','primary_link','tertiary','unclassified','residential','living_street','service']
ge=[[e[0],e[1],e[2],TY.index(e[3]),e[4],e[5],e[6],e[7],int(seen[e[0]]==big)] for e in edges]
# ---- areas
AR=dict(stadium=None,pitch=None)
areas=[];stad=swim=None
for l in L:
    if l[0]!='A':continue
    P=pts(l[5]);
    if P[0]==P[-1]:P=P[:-1]
    c=cen(P)
    if not inr(c[0],c[1],-10):continue
    if 'Sher-E' in l[4]:stad=P;continue
    if 'Sher-e' in l[4]:AR['pitch']=P;continue
    if 'Swimming Complex' in l[4]:swim=P;continue
    if l[1]=='swimming_pool':areas.append(['pool',P]);continue
    k={'park':'park','playground':'play','pitch':'pitch','grave_yard':'grave','wood':'park','meadow':'park','water':'water','water_tower':'tank','school':'yard'}.get(l[1])
    if k:areas.append([k,[(max(R[0],min(R[2],x)),max(R[1],min(R[3],y))) for x,y in P]])
AR['stadium']=stad;AR['swim']=swim
# ---- buildings
main=[(r['P'],r['w'],r['t']) for r in rd if r['t'] in('primary','tertiary')]
allr=[(r['P'],r['w']) for r in rd]
def dmain(x,y):
    return min(segd(x,y,P[i],P[i+1])[0]-w/2 for P,w,t in main for i in range(len(P)-1))
random.seed(1010)
SP={}
spec=['Mirpur 10 Metro','Shah Ali Market','Suhrawardi Indoor','Baptist Church Sangh~','Baptist Mission','Shaheed Abu Taleb','Shahid Abu Talib','Fire Service Barrack']
keys=['station','shahali','indoor','church','bmis','abutaleb','abutaleb2','fire']
B=[];drop=0
for l in L:
    if l[0]!='B':continue
    P=pts(l[5]);
    if P[0]==P[-1]:P=P[:-1]
    if len(P)<3:continue
    c=cen(P)
    if not all(inr(x,y,1.5) for x,y in P):continue
    hit=False
    for s,k in zip(spec,keys):
        if s in l[4]:SP[k]=P;hit=True
    if hit:continue
    if inp(c[0],c[1],stad) or inp(c[0],c[1],swim):continue
    if 99<c[0]<128 and -81<c[1]<-46: continue
    a=abs(c[2])
    if a<6:continue
    ow=False
    for Q,w in allr:
        for i in range(len(Q)-1):
            if segd(c[0],c[1],Q[i],Q[i+1])[0]<w*.42:ow=True;break
        if ow:break
    if ow:drop+=1;continue
    if c[2]<0:P=P[::-1]
    d=dmain(c[0],c[1]);lv=l[2]
    try:n=int(float(lv))
    except:
        r=random.random()
        if a<38:n=1 if r<.75 else 2
        elif d<26:n=random.choice([4,5,6,6,7,8,9,10,12]) if a>90 else random.choice([2,3,4,5])
        elif a>450:n=random.choice([3,4,5,6,8])
        elif c[1]<-190 and c[0]>-60:n=random.choice([2,3,4,5,5,6,6])
        else:n=random.choice([3,4,5,5,6,6,6,7,8,9]) if a>90 else random.choice([1,2,3,4,5])
        if l[1]=='mosque' or 'worship' in l[3]:n=3
    B.append([n,(1 if 'worship' in l[3] and 'hurch' not in l[4] else 0),P])
print('buildings',len(B),'dropped on road',drop,list(SP))
G=[]
for l in L:
    if l[0]=='B' and l[1]=='grandstand':
        P=pts(l[5]);
        if P[0]==P[-1]:P=P[:-1]
        c=cen(P)
        if inp(c[0],c[1],swim):G.append(P)
for i,P in enumerate(G):SP['stand%d'%(i+1)]=P
print('stands',len(G))
l5=next(pts(l[5]) for l in L if l[0]=='R' and l[1]=='rail_construction')
def atx(P,x):
    for i in range(len(P)-1):
        a,b=P[i],P[i+1]
        if min(a[0],b[0])<=x<=max(a[0],b[0]) and a[0]!=b[0]:return round(a[1]+(b[1]-a[1])*(x-a[0])/(b[0]-a[0]),1)
L5=[atx(l5,-640),atx(l5,500)];print('line5',L5,[atx(l5,x) for x in(-300,0,300)])
# ---- metro centreline
rl=[pts(l[5]) for l in L if l[0]=='R' and l[1]=='rail_subway']
def at(P,y):
    for i in range(len(P)-1):
        a,b=P[i],P[i+1]
        if min(a[1],b[1])<=y<=max(a[1],b[1]) and a[1]!=b[1]:return a[0]+(b[0]-a[0])*(y-a[1])/(b[1]-a[1])
ys=[-600,-400,-233,-200,-108,-62,-20,33,120,250,400,530]
metro=[]
for y in ys:
    x=[at(P,y) for P in rl];metro.append(((x[0]+x[1])/2,y));print(y,[round(q,1) for q in x])
# ---- POI
want={'school':'school','kindergarten':'school','hospital':'health','clinic':'health','place_of_worship':'faith','bank':'bank','marketplace':'shop','supermarket':'shop','restaurant':'food','fast_food':'food','cafe':'food','bus_stop':'bus','fuel':'fuel','community_centre':'hall','books':'shop','police':'gov','post_office':'gov','department_store':'shop','cinema':'hall','toilets':'misc'}
poi=[]
for l in L:
    if l[0]=='N':
        k=want.get(l[1]);P=pts(l[5])[0]
    elif l[0]=='B' and l[4]:
        k=want.get(l[3]) or want.get(l[1]);P=cen(pts(l[5]))[:2]
    else:continue
    if not k or k=='misc' or not inr(*P):continue
    a=(l[4].split('~')+['','',''])[:3]
    isb=lambda q:any('\u0980'<=c<='\u09ff' for c in q)
    bn=next((q for q in(a[2],a[1]) if isb(q) and not any('a'<=c.lower()<='z' for c in q)),'');en=next((q for q in(a[0],a[1]) if q and not isb(q)),'')
    if en:poi.append([round(P[0]),round(P[1]),k,en,bn])
print('poi',len(poi))
q=lambda v:int(round(v*2))
def enc(P):
    o=[];px=py=0
    for x,y in P:
        X,Y=q(x),q(y);o+= [X-px,Y-py];px,py=X,Y
    return o
D=dict(rect=R,names=names,nodes=enc(nodes),edges=[[e[0],e[1],e[3],e[4],e[5],e[6],e[7],e[8]]+e[2] for e in ge],
 areas=[[k,enc(P)] for k,P in areas],b=[[n,m]+enc(P) for n,m,P in B],sp={k:enc(P) for k,P in SP.items()},ar={k:enc(P) for k,P in AR.items() if P},metro=enc(metro),l5=L5,poi=poi)
s=json.dumps(D,ensure_ascii=False,separators=(',',':'));open('data.json','w').write(s)
import gzip;print(len(s),len(gzip.compress(s.encode())))
