# Usage: python3 scripts/lanyard_add.py id front.png back.png|- strap.png  -> writes misc_img/lanyards/<id>-*.webp
import sys,numpy as np
from PIL import Image
P='misc_img/lanyards/'
def card(a,dst,flat=None):
    W,H=1024,1440;a=a.convert('RGB');w=round(a.width*H/a.height);a=a.resize((w,H),Image.LANCZOS)
    S=Image.new('RGB',(W,H));x=(W-w)//2;S.paste(a,(x,0))
    if x>0:S.paste(a.crop((0,0,1,H)).resize((x,H)),(0,0));S.paste(a.crop((w-1,0,w,H)).resize((W-w-x,H)),(x+w,0))
    S.save(dst,quality=90,method=6)
    if flat:S.resize((480,675)).save(flat,quality=82)
i,f,b,s=sys.argv[1:5];F=Image.open(f)
card(F,P+i+'-front.webp',P+i+'-flat.webp')
card(Image.open(b) if b!='-' else Image.new('RGB',(1024,1536),F.convert('RGB').getpixel((F.width//2,F.height-4))),P+i+'-back.webp')
a=Image.open(s);g=np.asarray(a.convert('RGBA'));rows=np.where(g[...,3].mean(1)>200)[0] if a.mode=='RGBA' and g[...,3].min()<50 else np.where((np.abs(g[...,:3].astype(int)-255).sum(2)>30).mean(1)>.45)[0]
c=a.convert('RGB').crop((0,rows[0]+2,a.width,rows[-1]-1));c.resize((round(c.width*160/c.height),160),Image.LANCZOS).save(P+i+'-strap.webp',quality=92)
print(i,'strap rows',rows[0],rows[-1])
