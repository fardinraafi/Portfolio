# MRT Line 6: track, stations, and the buildings, roads, water and trees within about 170 m of it, cut into pieces of 500 m.
# Writes line6.json (track, stations, roads) and one file per piece is not needed: everything fits in one small file, the page builds the pieces as the train moves.
import json,math,random,gzip,sys
X=lambda p:((p['lon']-90.36865)*101800,-(p['lat']-23.80695)*110750)
W={e['id']:[X(p) for p in e['geometry']] for e in json.load(open('t.json'))['elements']}
A=W[1125634733]+W[1125634729][::-1][1:]+W[1222449654][1:]+W[1125709174][1:]+W[612562211][1:]+W[1184216723][::-1][1:]
if A[0][1]>A[40][1]: print('check')
tail=W[1125634730][::-1] if math.dist(W[1125634730][-1],A[-1])<20 else W[1125634730]
A+=tail[1:6]
B=[A[0]]
for p in A[1:]:
    if math.dist(p,B[-1])>.5:B.append(p)
A=B
# even steps of 10 m, then smoothed so that the train does not jerk
def even(P,st):
    o=[P[0]];acc=0;need=st
    for a,b in zip(P,P[1:]):
        l=math.dist(a,b)
        while acc+l>=need:
            t=(need-acc)/l;o.append((a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t));need+=st
        acc+=l
    return o
T=even(A,10)
for _ in range(12): T=[T[0]]+[((a[0]+2*b[0]+c[0])/4,(a[1]+2*b[1]+c[1])/4) for a,b,c in zip(T,T[1:],T[2:])]+[T[-1]]
T=even(T,10)
# past Motijheel the line carries on a little, so that Shapla Square fits on the model
e0,e1=T[-6],T[-1];l=math.dist(e0,e1);T+=[(e1[0]+(e1[0]-e0[0])/l*10*k,e1[1]+(e1[1]-e0[1])/l*10*k) for k in range(1,17)]
# the middle between the tracks: 2.1 m to the right of the southbound one
M=[]
for i,p in enumerate(T):
    a,b=T[max(0,i-1)],T[min(len(T)-1,i+1)];l=math.dist(a,b);dx,dz=(b[0]-a[0])/l,(b[1]-a[1])/l;M.append((p[0]-dz*2.1,p[1]+dx*2.1))
T=even(M,10);N=len(T)
# the middle between the two tracks lies 2.1 m to the left of the southbound one
def nrm(i):
    a,b=T[max(0,i-1)],T[min(N-1,i+1)];l=math.dist(a,b);return (b[0]-a[0])/l,(b[1]-a[1])/l
ang=[abs(math.degrees(math.atan2(*nrm(i))-math.atan2(*nrm(i-3)))) for i in range(3,N)];print('points',N,'length',(N-1)*10,'sharpest turn per 30 m',max(a if a<180 else 360-a for a in ang))
G={}
for i,p in enumerate(T): G.setdefault((int(p[0]//200),int(p[1]//200)),[]).append(i)
def near(x,z):
    b=(1e9,0)
    gx,gz=int(x//200),int(z//200)
    for dx in(-2,-1,0,1,2):
        for dz in(-2,-1,0,1,2):
            for i in G.get((gx+dx,gz+dz),()):
                d=math.hypot(T[i][0]-x,T[i][1]-z)
                if d<b[0]: b=(d,i)
    return b
ST=[('উত্তরা উত্তর','Uttara North',(-114,-6884)),('উত্তরা সেন্টার','Uttara Center',(-353,-5844)),('উত্তরা দক্ষিণ','Uttara South',(-560,-4314)),('পল্লবী','Pallabi',(-454,-2127)),('মিরপুর ১১','Mirpur 11',(-343,-1345)),('মিরপুর ১০','Mirpur 10',(-40,-157)),('কাজীপাড়া','Kazipara',(340,854)),('শেওড়াপাড়া','Shewrapara',(698,1771)),('আগারগাঁও','Agargaon',(1161,3159)),('বিজয় সরণি','Bijoy Sarani',(1472,4480)),('ফার্মগেট','Farmgate',(1878,5306)),('কারওয়ান বাজার','Karwan Bazar',(2456,6167)),('শাহবাগ','Shahbagh',(2783,7474)),('ঢাকা বিশ্ববিদ্যালয়','Dhaka University',(2868,8340)),('বাংলাদেশ সচিবালয়','Bangladesh Secretariat',(3953,8521)),('মতিঝিল','Motijheel',(5131,8737))]
stops=[]
for b,e,p in ST: d,i=near(*p);stops.append(i*10);print(e,i*10,round(d))
# platforms are straight
for z in stops:
    i=z//10;a,b=T[i-10],T[i+10]
    for k in range(-9,10): t=(k+10)/20;T[i+k]=(a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t)
for _ in range(3): T=[T[0]]+[((a[0]+2*b[0]+c[0])/4,(a[1]+2*b[1]+c[1])/4) for a,b,c in zip(T,T[1:],T[2:])]+[T[-1]]
HALF=172
def inside(x,z): return near(x,z)[0]<HALF
def rdp(P,e):
    if len(P)<3:return P
    a,b=P[0],P[-1];dx,dy=b[0]-a[0],b[1]-a[1];l=math.hypot(dx,dy)
    d,i=max(((abs((P[k][0]-a[0])*dy-(P[k][1]-a[1])*dx)/l if l>.01 else math.dist(P[k],a)),k) for k in range(1,len(P)-1))
    return [a,b] if d<e else rdp(P[:i+1],e)[:-1]+rdp(P[i:],e)
q=lambda v:int(round(v*2))
def enc(P,o):
    r=[];px,py=o
    for x,z in P: a,b=q(x),q(z);r+=[a-px,b-py];px,py=a,b
    return r
C=50;K=(N+C-1)//C;chunks=[dict(b=[],r=[],a=[]) for _ in range(K)];org=[(q(T[min(N-1,k*C+C//2)][0]),q(T[min(N-1,k*C+C//2)][1])) for k in range(K)]
def cen(P):
    a=cx=cy=0
    for i in range(len(P)):
        x0,y0=P[i-1];x1,y1=P[i];c=x0*y1-x1*y0;a+=c;cx+=(x0+x1)*c;cy+=(y0+y1)*c
    return (cx/(3*a),cy/(3*a),a/2) if abs(a)>1e-6 else (P[0][0],P[0][1],0)
random.seed(6);seen=set();nb=0;roads=[];RW=dict(motorway=14,trunk=12,primary=11,secondary=9,tertiary=8,residential=5,unclassified=6)
rs=set();areas=[]
for f in range(6):
    for e in json.load(open(f'lr{f}.json'))['elements']:
        if e['id'] in rs or 'geometry' not in e: continue
        rs.add(e['id']);t=e['tags'];P=[X(p) for p in e['geometry']]
        if 'highway' in t:
            h=t['highway'].replace('_link','');lk='_link' in t['highway'];ow=t.get('oneway')=='yes'
            if t.get('tunnel')=='yes': continue
            up=t.get('bridge')=='yes' and h in('motorway','trunk','primary') and int(t.get('layer','1') or 1)>=1
            w=6 if lk else RW[h]
            if t.get('lanes','').isdigit() and h in('trunk','primary','secondary','motorway'): w=max(6,min(16,3.3*int(t['lanes'])))
            elif ow and h in('trunk','primary','secondary'): w=9
            # keep the part on the strip
            cur=[]
            for a,b in zip(P,P[1:]):
                n=max(1,int(math.dist(a,b)//8))
                for j in range(n+1 if (a,b)==(P[-2],P[-1]) else n):
                    p=(a[0]+(b[0]-a[0])*j/n,a[1]+(b[1]-a[1])*j/n)
                    if inside(*p): cur.append(p)
                    else:
                        if len(cur)>2: roads.append((rdp(cur,.8),w,h,int(ow),int(up)))
                        cur=[]
            if len(cur)>1: roads.append((rdp(cur,.8),w,h,int(ow),int(up)))
        else:
            k='water' if t.get('natural')=='water' or t.get('landuse')=='reservoir' else 'pitch' if t.get('leisure') in('pitch','stadium','track') else 'wood' if t.get('natural')=='wood' or t.get('landuse')=='forest' else 'green' if t.get('leisure') in('park','garden','playground','golf_course') or t.get('landuse') in('grass','cemetery','recreation_ground') or t.get('natural') in('scrub','grassland') else None
            if k and len(P)>3: areas.append((k,P[:-1] if P[0]==P[-1] else P))
RG={}
for r in roads:
    for a,b in zip(r[0],r[0][1:]):
        n=max(1,int(math.dist(a,b)//15))
        for j in range(n+1): x,z=a[0]+(b[0]-a[0])*j/n,a[1]+(b[1]-a[1])*j/n;RG.setdefault((int(x//20),int(z//20)),set()).add((a,b,r[1]))
def segd(px,py,a,b):
    dx,dy=b[0]-a[0],b[1]-a[1];l=dx*dx+dy*dy;t=0 if l==0 else max(0,min(1,((px-a[0])*dx+(py-a[1])*dy)/l));return math.hypot(px-a[0]-t*dx,py-a[1]-t*dy)
def onroad(x,z,m=0):
    gx,gz=int(x//20),int(z//20);return any(segd(x,z,a,b)<w/2+m for dx in(-1,0,1) for dz in(-1,0,1) for a,b,w in RG.get((gx+dx,gz+dz),()))
lost=0;SK={}
for f in range(6):
    for e in json.load(open(f'lb{f}.json'))['elements']:
        if e['id'] in seen or 'geometry' not in e: continue
        seen.add(e['id']);t=e['tags'];n=(t.get('name','')+' '+t.get('name:en','')).lower()
        if 'metro' in n or 'station' in n and 'police' not in n or t.get('building') in('train_station','roof','transportation'): SK[n]=1;continue
        P=[X(p) for p in e['geometry']];P=P[:-1] if P[0]==P[-1] else P
        if len(P)<3: continue
        cx,cz,a=cen(P);ar=abs(a);d,i=near(cx,cz)
        if ar<48 or d>HALF-math.sqrt(ar)*.55 or max(near(*p)[0] for p in P)>HALF: continue
        if min(near(*p)[0] for p in P)<7.5 or onroad(cx,cz): lost+=1;continue
        s=i*10
        if d<20 and any(abs(s-z)<95 for z in stops): lost+=1;continue
        P=rdp(P+[P[0]],1.5)[:-1] if len(P)>4 else P
        if len(P)<3: continue
        try: lv=max(1,min(40,int(float(t.get('building:levels','')))))
        except: 
            far=s/ ((N-1)*10);big=ar>450
            lv=random.choice([4,5,6,8,10,12]) if big else random.choice([3,4,5,6,6,6,7,8,9]) if ar>110 else random.choice([1,2,3,4,5])
            if s>13000 and s<14800 and ar>300: lv=random.choice([8,10,12,14,18])   # Farmgate to Karwan Bazar
            if s>19000 and ar>250: lv=random.choice([8,10,12,15,18,20])            # Motijheel
        if a<0: P=P[::-1]
        k=min(K-1,i//C);chunks[k]['b'].append([lv,1 if t.get('amenity')=='place_of_worship' else 0]+enc(P,org[k]));nb+=1
print('buildings',nb,'dropped',lost,'roads',len(roads),'areas',len(areas))
for P,w,h,ow,up in roads:
    c=P[len(P)//2];k=min(K-1,near(*c)[1]//C);chunks[k]['r'].append([w,{'motorway':0,'trunk':0,'primary':0,'secondary':1,'tertiary':1}.get(h,2),ow,up]+enc(P,org[k]))
# areas: clipped by keeping them only where the strip is, drawn as the crossing of the polygon with the strip on a 12 m raster would be heavy, so use a polygon clip against each piece of the strip
def clip(P,a,b): # keep the left side of a->b
    o=[]
    f=lambda p:(b[0]-a[0])*(p[1]-a[1])-(b[1]-a[1])*(p[0]-a[0])
    for i in range(len(P)):
        p,r=P[i-1],P[i];u,v=f(p),f(r)
        if u*v<0: t=u/(u-v);o.append((p[0]+(r[0]-p[0])*t,p[1]+(r[1]-p[1])*t))
        if v>=0:o.append(r)
    return o
na=0
for k in range(K):
    for i0 in range(k*C,min(N-1,(k+1)*C),25):
        i1=min(N-1,i0+25);u0,u1=nrm(i0),nrm(i1);h=HALF-2
        Q=[(T[i0][0]-u0[1]*h,T[i0][1]+u0[0]*h),(T[i0][0]+u0[1]*h,T[i0][1]-u0[0]*h),(T[i1][0]+u1[1]*h,T[i1][1]-u1[0]*h),(T[i1][0]-u1[1]*h,T[i1][1]+u1[0]*h)]
        if cen(Q)[2]<0:Q=Q[::-1]
        for kd,P in areas:
            if min(p[0] for p in P)>max(p[0] for p in Q) or max(p[0] for p in P)<min(p[0] for p in Q) or min(p[1] for p in P)>max(p[1] for p in Q) or max(p[1] for p in P)<min(p[1] for p in Q): continue
            R=P
            for j in range(4):
                R=clip(R,Q[j-1],Q[j])
                if len(R)<3: break
            if len(R)<3: continue
            R=rdp(R+[R[0]],1.2)[:-1]
            if len(R)<3 or abs(cen(R)[2])<60: continue
            chunks[k]['a'].append([['green','wood','pitch','water'].index(kd)]+enc(R,org[k]));na+=1
print('area pieces',na)
yd=[]
for i,P in W.items():
    if i>=1415902353 or i in(1125879515,1125879516,1184226791,1184226792): 
        yd.append(enc(rdp(P,1),(0,0)))
J=dict(half=HALF,step=10,chunk=C,track=[round(v*20) for p in T for v in p],stops=stops,org=[v for o in org for v in o],yard=yd,c=chunks)
s=json.dumps(J,separators=(',',':'));open(sys.argv[1] if len(sys.argv)>1 else 'line-6-data.json','w').write(s);print(len(s),len(gzip.compress(s.encode())),[len(c['b']) for c in chunks]);print(list(SK)[:30])
