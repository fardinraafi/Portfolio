// Path traces how much of each light reaches every sample. gcc -O3 -march=native -ffast-math bake.c -o bake -lm -lpthread
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <math.h>
#include <pthread.h>
#define G 12
typedef struct{float x,y,z;}V; static inline V v(float a,float b,float c){V r={a,b,c};return r;}
static inline V add(V a,V b){return v(a.x+b.x,a.y+b.y,a.z+b.z);} static inline V sub(V a,V b){return v(a.x-b.x,a.y-b.y,a.z-b.z);} static inline V mul(V a,float s){return v(a.x*s,a.y*s,a.z*s);}
static inline float dot(V a,V b){return a.x*b.x+a.y*b.y+a.z*b.z;} static inline V cross(V a,V b){return v(a.y*b.z-a.z*b.y,a.z*b.x-a.x*b.z,a.x*b.y-a.y*b.x);} static inline V nrm(V a){return mul(a,1/sqrtf(dot(a,a)+1e-20f));}
typedef struct{V a,e1,e2,n;float alb,rgb[3];int fl;}Tri; typedef struct{float lo[3],hi[3];int l,n;}Node; // n>0 leaf from l, else children l,l+1
typedef struct{int g,type;V o,u,v,n;float r,area;}Light;
static Tri*T;static int nt;static Node*N;static int nn;static Light*L;static int nl;static float*S,*O;static int ns,NI,ND;static int gl[G][16],gn[G];
static float cen(int i,int k){V c=add(T[i].a,mul(add(T[i].e1,T[i].e2),1/3.f));return k==0?c.x:k==1?c.y:c.z;}
static void grow(Node*n,int i){V p[3]={T[i].a,add(T[i].a,T[i].e1),add(T[i].a,T[i].e2)};for(int j=0;j<3;j++){float q[3]={p[j].x,p[j].y,p[j].z};for(int k=0;k<3;k++){if(q[k]<n->lo[k])n->lo[k]=q[k];if(q[k]>n->hi[k])n->hi[k]=q[k];}}}
static void clr(Node*n){for(int k=0;k<3;k++){n->lo[k]=1e9;n->hi[k]=-1e9;}} static float sa(Node*n){float a=n->hi[0]-n->lo[0],b=n->hi[1]-n->lo[1],c=n->hi[2]-n->lo[2];return a<0?0:a*b+b*c+c*a;}
static void build(int id,int s,int e){Node*n=&N[id];clr(n);for(int i=s;i<e;i++)grow(n,i);if(e-s<=4){n->l=s;n->n=e-s;return;}
 float best=1e30;int bk=-1,bb=0;float bl=0,bw=0;for(int k=0;k<3;k++){float lo=1e9,hi=-1e9;for(int i=s;i<e;i++){float c=cen(i,k);if(c<lo)lo=c;if(c>hi)hi=c;}if(hi-lo<1e-4f)continue;Node B[16];int c[16]={0};for(int i=0;i<16;i++)clr(&B[i]);float w=16/(hi-lo)*.9999f;for(int i=s;i<e;i++){int b=(cen(i,k)-lo)*w;b=b<0?0:b>15?15:b;c[b]++;grow(&B[b],i);}
  for(int b=1;b<16;b++){Node l,r;clr(&l);clr(&r);int cl=0,cr=0;for(int i=0;i<16;i++){Node*d=i<b?&l:&r;if(!c[i])continue;if(i<b)cl+=c[i];else cr+=c[i];for(int q=0;q<3;q++){if(B[i].lo[q]<d->lo[q])d->lo[q]=B[i].lo[q];if(B[i].hi[q]>d->hi[q])d->hi[q]=B[i].hi[q];}}if(!cl||!cr)continue;float f=sa(&l)*cl+sa(&r)*cr;if(f<best){best=f;bk=k;bb=b;bl=lo;bw=w;}}}
 int m;if(bk<0)m=(s+e)/2;else{int i=s,j=e-1;while(i<=j){if((int)((cen(i,bk)-bl)*bw)<bb)i++;else{Tri t=T[i];T[i]=T[j];T[j]=t;j--;}}m=i;}
 if(m<=s||m>=e)m=(s+e)/2;int c=nn;nn+=2;n->l=c;n->n=0;build(c,s,m);build(c+1,m,e);}
static int hit(V o,V d,float tm,int sc,int any,float*ot){int st[64],sp=0,h=-1;st[sp++]=0;float id[3]={1/d.x,1/d.y,1/d.z},oo[3]={o.x,o.y,o.z};
 while(sp){Node*n=&N[st[--sp]];float t0=0,t1=tm;for(int k=0;k<3;k++){float a=(n->lo[k]-oo[k])*id[k],b=(n->hi[k]-oo[k])*id[k];if(a>b){float q=a;a=b;b=q;}if(a>t0)t0=a;if(b<t1)t1=b;}if(t0>t1*1.00001f)continue;
  if(n->n){for(int i=n->l;i<n->l+n->n;i++){Tri*t=&T[i];{int lo=sc&15,tm_=t->fl>>4;if((lo==1&&(t->fl&2))||(lo==2&&(t->fl&4))||(tm_&&tm_!=(sc>>4)))continue;}V p=cross(d,t->e2);float det=dot(t->e1,p);if(fabsf(det)<1e-12f)continue;float iv=1/det;V s=sub(o,t->a);float u=dot(s,p)*iv;if(u<0||u>1)continue;V q=cross(s,t->e1);float w=dot(d,q)*iv;if(w<0||u+w>1)continue;float r=dot(t->e2,q)*iv;if(r>1e-4f&&r<tm){tm=r;h=i;if(any)return i;}}}
  else{if(sp<62){st[sp++]=n->l;st[sp++]=n->l+1;}}}
 *ot=tm;return h;}
typedef unsigned long long u64; static inline float rf(u64*s){*s^=*s<<13;*s^=*s>>7;*s^=*s<<17;return (*s>>40)*(1.f/16777216.f);}
// no single bounce may be brighter than this, otherwise small lamps leave sparkles
static const float CL[G]={.25,.05,.14,.014,.05,.16,.6,.35,1.6,.014,.1,1.4};
static const float WT[G]={1,.5,1,.3,.2,.25,.1,.1,1,.1,.1,.4};
static float direct(V p,V n,int g,int sc,float dm,float ju,float jv){float E=0;for(int i=0;i<gn[g];i++){Light*l=&L[gl[g][i]];float t;
  if(l->type==2){float c=dot(n,l->n);if(c<=0)continue;if(hit(p,add(l->n,v((ju-.5f)*.0105f,(jv-.5f)*.0105f,0)),50,sc,1,&t)<0)E+=c;continue;}
  V q;float c2,w;if(l->type==0){q=add(l->o,add(mul(l->u,ju),mul(l->v,jv)));w=l->area;}else{V to=nrm(sub(p,l->o));V a=nrm(fabsf(to.x)>.5f?cross(to,v(0,1,0)):cross(to,v(1,0,0))),b=cross(to,a);float ra=sqrtf(ju)*l->r,ph=6.2831853f*jv;q=add(l->o,add(mul(a,ra*cosf(ph)),mul(b,ra*sinf(ph))));w=3.14159265f*l->r*l->r;}
  V d=sub(q,p);float d2=dot(d,d),di=sqrtf(d2);d=mul(d,1/di);float c1=dot(n,d);if(c1<=0)continue;c2=l->type?1:-dot(l->n,d);if(c2<=0)continue;if(g==8)c2*=d.y>0?.75f+.9f*d.y:.75f+d.y*.9f<.3f?.3f:.75f+d.y*.9f;/* the sky is brighter than the ground outside */if(hit(p,d,di-.002f,sc,1,&t)<0)E+=c1*c2*w/fmaxf(d2,dm);}
 return E;}
static V hemi(V n,float a,float b){V t=nrm(fabsf(n.x)>.5f?cross(n,v(0,1,0)):cross(n,v(1,0,0))),s=cross(n,t);float r=sqrtf(a),p=6.2831853f*b;return add(add(mul(t,r*cosf(p)),mul(s,r*sinf(p))),mul(n,sqrtf(fmaxf(0,1-a))));}
static volatile int next=0;
static void*work(void*_){for(;;){int s0=__sync_fetch_and_add(&next,256);if(s0>=ns)return 0;for(int i=s0;i<ns&&i<s0+256;i++){float*q=S+i*7,*o=O+(size_t)i*(2*G+5);V p=v(q[0],q[1],q[2]),n=v(q[3],q[4],q[5]);int sc=(int)(q[6]+.5f);u64 r=88172645463325252ULL^((u64)(i+1)*2654435761ULL*40503ULL);for(int k=0;k<4;k++)rf(&r);
  float E[G]={0},J[G]={0},Jc[3]={0},Jl=0,Dl=0;int sd=ND;float a0=rf(&r),b0=rf(&r);for(int g=0;g<G;g++){int nd=g==11?16:sd;float e=0;for(int k=0;k<nd;k++){float ju=fmodf((k+.5f)/nd+a0,1),jv=fmodf(k*.61803f+b0,1);e+=direct(p,n,g,sc,.0009f,ju,jv);}E[g]=e/nd;Dl+=E[g]*WT[g]/CL[g];}
  int back=0,near=0;float hd=0;float c0=rf(&r),d0=rf(&r);for(int k=0;k<NI;k++){V P=p,D=hemi(n,fmodf((k+.5f)/NI+c0,1),fmodf(k*.61803f+d0,1));float th=1,tc[3]={1,1,1};for(int b=0;b<6;b++){float t;int h=hit(P,D,50,sc,0,&t);if(h<0)break;if(b==0)hd+=1/fmaxf(t,.012f);V m=T[h].n;if(dot(m,D)>0){if(T[h].fl&8)m=mul(m,-1);else{if(b==0){back++;}if(t<.05f&&b==0)near++;break;}}th*=T[h].alb;for(int k_=0;k_<3;k_++)tc[k_]*=T[h].rgb[k_];V H=add(add(P,mul(D,t)),mul(m,.001f));for(int g=0;g<G;g++){float q_=direct(H,m,g,sc,.01f,rf(&r),rf(&r));q_=fminf(q_,CL[g])/NI;J[g]+=th*q_;q_*=WT[g]/CL[g];Jl+=th*q_;for(int k_=0;k_<3;k_++)Jc[k_]+=tc[k_]*q_;}if(b){if(rf(&r)>.6f)break;th/=.6f;for(int k_=0;k_<3;k_++)tc[k_]/=.6f;}P=H;D=hemi(m,rf(&r),rf(&r));}}
  for(int g=0;g<G;g++){o[g]=E[g];o[G+1+g]=J[g];}o[G]=back>NI*.45f?1:0;o[2*G+4]=hd>0?NI/hd:3;for(int k=0;k<3;k++)o[2*G+1+k]=(Dl+Jc[k]+1e-5f)/(Dl+Jl+1e-5f);}
  if((s0/256)%400==0){fprintf(stderr,"%d%% ",(int)(100.0*s0/ns));}}}
int main(int c,char**a){NI=atoi(a[4]);ND=atoi(a[5]);FILE*f=fopen(a[1],"rb");int h[3];fread(h,4,3,f);nt=h[0];ns=h[1];nl=h[2];float*b=malloc((size_t)nt*13*4);fread(b,52,nt,f);T=malloc(nt*sizeof(Tri));for(int i=0;i<nt;i++){float*q=b+i*13;T[i].a=v(q[0],q[1],q[2]);T[i].e1=v(q[3]-q[0],q[4]-q[1],q[5]-q[2]);T[i].e2=v(q[6]-q[0],q[7]-q[1],q[8]-q[2]);T[i].n=nrm(cross(T[i].e1,T[i].e2));for(int k=0;k<3;k++)T[i].rgb[k]=q[9+k];T[i].alb=.3f*q[9]+.55f*q[10]+.15f*q[11];T[i].fl=(int)q[12];}
 S=malloc((size_t)ns*28);fread(S,28,ns,f);L=malloc(nl*sizeof(Light));for(int i=0;i<nl;i++){float q[12];fread(q,4,12,f);Light*l=&L[i];l->g=q[0];l->type=q[1];l->o=v(q[2],q[3],q[4]);l->u=v(q[5],q[6],q[7]);l->v=v(q[8],q[9],q[10]);l->r=q[11];l->n=l->type==2?nrm(l->o):nrm(cross(l->u,l->v));V x=cross(l->u,l->v);l->area=sqrtf(dot(x,x));gl[l->g][gn[l->g]++]=i;}
 fclose(f);N=malloc(nt*2*sizeof(Node));nn=1;build(0,0,nt);O=malloc((size_t)ns*(2*G+5)*4);int th=atoi(a[3]);pthread_t p[64];for(int i=0;i<th;i++)pthread_create(p+i,0,work,0);for(int i=0;i<th;i++)pthread_join(p[i],0);f=fopen(a[2],"wb");fwrite(O,(2*G+5)*4,ns,f);fclose(f);fprintf(stderr,"done\n");return 0;}
