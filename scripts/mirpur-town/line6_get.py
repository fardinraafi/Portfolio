# Downloads what line6_prep.py needs from OpenStreetMap, into a folder of your choice: run both from inside that folder.
import subprocess,json,math,time
U='https://maps.mail.ru/osm/tools/overpass/api/interpreter'
def q(s,f):
    for i in range(3):
        r=subprocess.run(['curl','-s','-m','100','-o',f,'-w','%{http_code}','--data-urlencode','data='+s,U],capture_output=True,text=True)
        try: j=json.load(open(f));print(f,r.stdout,len(j['elements']),flush=True);return j
        except Exception: print(f,r.stdout,'retry',flush=True);time.sleep(5)
la=lambda z:23.80695-z/110750
lo=lambda x:90.36865+x/101800
bb=lambda x0,z0,x1,z1:f'{la(z1):.6f},{lo(x0):.6f},{la(z0):.6f},{lo(x1):.6f}'
q('[out:json][timeout:40];way["railway"="subway"](23.70,90.34,23.90,90.43);out tags geom;','t.json')
X=lambda p:((p['lon']-90.36865)*101800,-(p['lat']-23.80695)*110750)
W={e['id']:[X(p) for p in e['geometry']] for e in json.load(open('t.json'))['elements']}
A=W[1125634729][::-1]+W[1222449654][1:]+W[1125709174][1:]+W[612562211][1:]+W[1184216723][::-1][1:]
# southbound track, north to south
L=sum(math.dist(a,b) for a,b in zip(A,A[1:]));print(len(A),L,A[0],A[-1],max(math.dist(a,b) for a,b in zip(A,A[1:])))
json.dump(A,open('track.json','w'))
def rdp(P,e):
    if len(P)<3:return P
    a,b=P[0],P[-1];dx,dy=b[0]-a[0],b[1]-a[1];l=math.hypot(dx,dy) or 1
    d,i=max((abs((P[k][0]-a[0])*dy-(P[k][1]-a[1])*dx)/l,k) for k in range(1,len(P)-1))
    return [a,b] if d<e else rdp(P[:i+1],e)[:-1]+rdp(P[i:],e)
S=rdp(A,12);print(len(S))
pl=lambda Q:','.join(f'{round(la(z),5)},{round(lo(x),5)}' for x,z in Q)
import time
cut=[];c=[S[0]];acc=0
for a,b in zip(S,S[1:]):
    c.append(b);acc+=math.dist(a,b)
    if acc>3200:cut.append(c);c=[b];acc=0
if len(c)>1:cut.append(c)
for i,c in enumerate(cut):
    q(f'[out:json][timeout:90];way["building"](around:185,{pl(c)});out tags geom;',f'lb{i}.json')
    q(f'[out:json][timeout:90];(way["highway"~"^(primary|secondary|tertiary|trunk|residential|unclassified|motorway|primary_link|trunk_link|secondary_link|motorway_link)$"](around:200,{pl(c)});way["natural"="water"](around:240,{pl(c)});way["leisure"](around:240,{pl(c)});way["landuse"~"grass|forest|cemetery|recreation_ground|reservoir"](around:240,{pl(c)});way["natural"~"wood|scrub|grassland"](around:240,{pl(c)}););out tags geom;',f'lr{i}.json')
q(f'[out:json][timeout:90];(node["railway"="station"](around:300,{pl(S)});nwr["public_transport"="station"](around:200,{pl(S)});nwr["tourism"]["name"](around:350,{pl(S)});nwr["historic"]["name"](around:350,{pl(S)}););out tags center;','lp.json')
