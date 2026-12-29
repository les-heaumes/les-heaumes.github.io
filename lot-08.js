// Les Heaumes : 19 scripts du jeu réunis en un fichier, chacun après sa marque. depart.js les lance un par un, dans l’ordre.
//@@ coiffures.js
'use strict'
const deg9=PI/180,NOEUDS9=5
const dir9=p=>{const l=hypot(p[0],p[1],p[2])||1;return [p[0]/l,p[1]/l,p[2]/l]}
const cr9=(a,b,c,d,t)=>.5*(2*b+(c-a)*t+(2*a-5*b+4*c-d)*t*t+(3*b-a-3*c+d)*t*t*t)
function* sonder9(C){
 if(C.relief9)return
 const O=typeof tetes==='object'?tetes.O:[0,0,0],nh=60,ne=30,R9=new Float32Array((nh+1)*(ne+1));for(let j=0;j<=ne;j++){for(let i=0;i<nh;i++){const q=C.peau(-PI+tau*i/nh,-PI/2*.99+PI*.99*j/ne);R9[j*(nh+1)+i]=hypot(q[0]-O[0],q[1]-C.y-O[1],q[2]-O[2])}if(j%3===2)yield}
 for(let j=0;j<=ne;j++)R9[j*(nh+1)+nh]=R9[j*(nh+1)]
 C.relief9={O,rayon(h,e){const x=((h/tau+.5)%1+1)%1*nh,y=clamp((e/(PI*.99)+.5)*ne,0,ne),i=min(nh-1,Math.floor(x)),j=min(ne-1,Math.floor(y)),f=x-i,g=y-j,o=j*(nh+1)+i;return (R9[o]*(1-f)+R9[o+1]*f)*(1-g)+(R9[o+nh+1]*(1-f)+R9[o+nh+2]*f)*g}}
}
const dun9=g=>{let r;while(!(r=g.next()).done);return r.value},relief9=C=>{if(!C.relief9)dun9(sonder9(C));return C.relief9}
const langue9=(r,dir,L,{couche=.5,cote=0,grain=0}={})=>{const g=grain*6.28;return u=>{const m=u-.10*u*u*u,b=couche*(u**1.6-.42*ease((u-.60)/.40)*u)+.055*u*sin(u*6.2+g*1.7),s=.075*sin(u*5.6+g)*u;return [r[0]+L*(dir[0]*m+cote*u**1.4+s),r[1]+L*(dir[1]*m+.08*u**5),r[2]+L*(dir[2]*m+b)]}}
const ventre9=(u,v=.3)=>(1-u)**.74*(.50+.80*sin(PI*min(1,u/v)*.5)**1.3-.30*ease((u-v)/.34)+.34*sin(PI*clamp((u-.46)/.54)))
class Perruque{
 constructor(C,fin=true,graine=7,nord=false){
  this.C=C;this.relief=relief9(C);this.fin=fin;this.nord=nord;this.r=dice(graine);this.n=0;this.cap=3000;this.idx=[];this.code=0;this.num=0;this.chaines={};this.teinte=[0,1];this.B=.5;this.bords=new Map()
  for(const [k,w] of Perruque.champs)this[k]=new Float32Array(this.cap*w)
 }
 static champs=[['P',3],['N',3],['F',4],['Q',4],['V',4],['H',4]]
 grandir(){this.cap*=2;for(const [k,w] of Perruque.champs){const a=new Float32Array(this.cap*w);a.set(this[k]);this[k]=a}}
 sommet(p,n,t,u,x,ombre,v,h){
  if(this.n>=this.cap)this.grandir();const i=this.n++,a=i*3,b=i*4,l=1/(hypot(n[0],n[1],n[2])||1)
  this.P[a]=p[0];this.P[a+1]=p[1];this.P[a+2]=p[2];this.N[a]=n[0]*l;this.N[a+1]=n[1]*l;this.N[a+2]=n[2]*l
  this.F[b]=t[0];this.F[b+1]=t[1];this.F[b+2]=t[2];this.F[b+3]=mix(this.teinte[0],this.teinte[1],u)
  this.Q[b]=x;this.Q[b+1]=this.num;this.Q[b+2]=ombre;this.Q[b+3]=this.code;if(v)for(let k=0;k<4;k++)this.V[b+k]=v[k];if(h)for(let k=0;k<4;k++)this.H[b+k]=h[k];return i
 }
 tri(a,b,c){this.idx.push(a,b,c)}
 peau(h,e,k=0){const a=h*deg9,b=clamp(e,-88,88)*deg9,{O,rayon}=this.relief,q=rayon(a,b)+k,c=cos(b);return [O[0]+c*sin(a)*q,O[1]+sin(b)*q,O[2]-c*cos(a)*q,k]}
 vers(p){const O=this.relief.O,x=p[0]-O[0],y=p[1]-O[1],z=p[2]-O[2],d=hypot(x,y,z)||1e-6;return [atan2(x,-z),Math.asin(clamp(y/d,-1,1)),d]}
 epi(g,f,k=0){
  const a=f*this.bord(g),h=g*deg9,B=this.B,S=sin(a),X=S*sin(h),Y=cos(a)*cos(B)+S*cos(h)*sin(B),Z=cos(a)*sin(B)-S*cos(h)*cos(B);return this.peau(atan2(X,-Z)/deg9,Math.asin(clamp(Y,-1,1))/deg9,k)
 }
 lat(t,v,k=0){const C=this.C,a=t*deg9,b=v*deg9,X=sin(a),Y=cos(a)*sin(b),Z=-cos(a)*cos(b);return this.peau(atan2(X,-Z)/deg9,Math.asin(clamp(Y,-1,1))/deg9,k)}
 bord(g){
  const q=((Math.round(g/5)*5)%360+360)%360,b=(q,L=this.bords)=>{const cle=q+'/'+this.B;let a=L.get(cle);if(a===undefined){const h=q*deg9,B=this.B;let lo=.4,hi=2.9;for(let i=0;i<18;i++){a=(lo+hi)/2;const S=sin(a),X=S*sin(h),Y=cos(a)*cos(B)+S*cos(h)*sin(B),Z=cos(a)*sin(B)-S*cos(h)*cos(B);Math.asin(clamp(Y,-1,1))>this.C.lisiere(atan2(X,-Z))?lo=a:hi=a}L.set(cle,a)}return a}
  const lo=Math.floor(g/5)*5,f=(g-lo)/5;return mix(b((lo%360+360)%360),b(((lo+5)%360+360)%360),f)
 }
 dehors(p){const C=this.C,plat=clamp(1+(p[1]+.12)*4,0,1);return [p[0]/C.rx**2,p[1]*plat/C.ry**2,(p[2]-C.z)/C.rz**2]}
 chemin(L,n,ecart=.004,marge=.024){
  const m=L.length-1,C=this.C,pts=[],at=(u,i=min(m-1,Math.floor(u*m)),t=u*m-i)=>{const a=L[max(0,i-1)],b=L[i],c=L[i+1],d=L[min(m,i+2)],p=[0,1,2].map(q=>cr9(a[q],b[q],c[q],d[q],t)),colle=b[3]!==undefined&&c[3]!==undefined,k=colle?cr9(a[3]??b[3],b[3],c[3],d[3]??c[3],t):ecart,O=this.relief.O,[h,b9,e]=this.vers(p),r=this.relief.rayon(h,b9),but=colle?r+k:max(e,r+k),s=but/e,q=[O[0]+(p[0]-O[0])*s,O[1]+(p[1]-O[1])*s,O[2]+(p[2]-O[2])*s];if(ecart>-1&&q[1]<-.155){const d=hypot(q[0],q[2]),n=habit9(atan2(q[0],-q[2])/deg9,q[1],this.nord)+marge;if(d<n){q[0]*=n/d;q[2]*=n/d}}return q}
  const N9=max(10,n*2),S=[at(0)],D=[0];for(let i=1;i<=N9;i++){const p=at(i/N9),o=S[i-1];S.push(p);D.push(D[i-1]+hypot(p[0]-o[0],p[1]-o[1],p[2]-o[2]))}
  const tot=D[N9];for(let i=0,j=0;i<=n;i++){const d=tot*i/n;while(j<N9-1&&D[j+1]<d)j++;const f=clamp((d-D[j])/(D[j+1]-D[j]||1));pts.push([0,1,2].map(q=>mix(S[j][q],S[j+1][q],f)))}
  pts.long=tot;return pts
 }
 meche(L,l,o={}){
  const {e=.55,ferme=false,bout='pointe',vrille=0,noue=null,racine=.62,vol=.34,pointe=1.35,fil=.72,ombre=1,chaine=null,souple=1,defait=null,cache=false,chair=null}=o
  const fin=this.fin,film=this.film&&!(o.brut||o.travers||o.avance||o.nuit),n=max(2,Math.round((o.n||7)*(fin?film?2.5:1:.5))),K=ferme?(fin?this.film?10:o.K||6:4):(fin?this.film?8:o.K||5:3),P=o.brut?L:this.chemin(L,n,o.ecart,o.marge),m=P.length-1;this.num=(o.groupe??this.r()*.99)+(o.motif||0);const id=this.num,first=this.n,code0=this.code;if(o.code!==undefined)this.code=o.code
  const large=o.large||(u=>(racine+(1-racine)*ease(u/vol))*(bout==='coupe'?1:bout==='rond'?sqrt(max(0,1-max(0,(u-.72)/.28)**2)):(1-u**pointe)**fil))
  let Bx=0,By=0,Bz=0;const D=defait===null?(this.r()<.5?1:-1)*(.5+this.r()):0,seuil=Math.floor(this.r(0,3)),leve=this.r(-.2,.6)
  for(let i=0;i<=m;i++){
   const u=i/m,p=P[i],w9=o.ample||1,q=P[min(m,i+w9)],z=P[max(0,i-w9)];let tx=q[0]-z[0],ty=q[1]-z[1],tz=q[2]-z[2],s=1/(hypot(tx,ty,tz)||1);tx*=s;ty*=s;tz*=s
   let [nx,ny,nz]=o.face?o.face(u,p,i):this.dehors(p);let d=nx*tx+ny*ty+nz*tz;nx-=d*tx;ny-=d*ty;nz-=d*tz;s=hypot(nx,ny,nz);if(s<1e-4){nx=-ty;ny=tx;nz=0;s=hypot(nx,ny)||1}nx/=s;ny/=s;nz/=s
   let bx=ty*nz-tz*ny,by=tz*nx-tx*nz,bz=tx*ny-ty*nx;if(o.travers){const [q,k]=o.travers(i);[bx,by,bz]=dir9([mix(bx,q[0],k),mix(by,q[1],k),mix(bz,q[2],k)])}if(i&&bx*Bx+by*By+bz*Bz<0&&!vrille&&!o.face){bx=-bx;by=-by;bz=-bz;nx=-nx;ny=-ny;nz=-nz}Bx=bx;By=by;Bz=bz
   if(vrille){const a=vrille*u+(o.phase||0),c=cos(a),w=sin(a);[bx,by,bz,nx,ny,nz]=[bx*c+nx*w,by*c+ny*w,bz*c+nz*w,nx*c-bx*w,ny*c-by*w,nz*c-bz*w]}
   let cx=p[0],cy=p[1],cz=p[2];if(noue){const a=noue[1]*tau*u+(noue[2]||0),R9=noue[0]*(noue[3]?noue[3](u):ease(u/.2)),c=cos(a)*R9,w=sin(a)*R9;cx+=bx*c+nx*w;cy+=by*c+ny*w;cz+=bz*c+nz*w}
   const U9=o.avance?o.avance(i):u,w=max(1e-5,l*large(u)),h=min(w*e,o.epais||9),dw=(large(min(1,u+.03))-large(max(0,u-.03)))*l/(.06*P.long||1),pl=(o.creux||0)*w
   const vif=this.vif(chaine,cx,cy,cz,u,souple,P.long),des=defait===null?[bx*D*.085*u*u+nx*leve*.1*u,by*D*.085*u*u+ny*leve*.1*u-.03*u*u,bz*D*.085*u*u+nz*leve*.1*u,seuil]:defait?defait(u,[cx,cy,cz],[bx,by,bz],[nx,ny,nz]):null,sombre=o.nuit?o.nuit(u,i):ombre*mix(cache?.42:.66,1,ease(u/.38))
   if(i===m&&bout==='pointe'){const k=this.sommet([cx,cy,cz],[nx+tx*.6,ny+ty*.6,nz+tz*.6],[tx,ty,tz],1,0,sombre,vif,des);const r0=first+(m-1)*K;for(let j=0;j<K-(ferme?0:1);j++)this.tri(r0+j,r0+(j+1)%K,k);break}
   for(let j=0;j<K;j++){
    const a=ferme?j/K*tau:j/(K-1)*PI,co=-cos(a),si=sin(a),bas=si<-.01&&!o.spire,z9=o.spire?1+o.spire[0]*cos(a-tau*o.spire[1]*u):1,b=co*w*z9,g=(bas?si*.5:si)*h*z9-(ferme?0:.3*h)-pl*(1-co*co),N=[bx*co/w+nx*si/h,by*co/w+ny*si/h,bz*co/w+nz*si/h],L9=1/(hypot(...N)||1),sl=clamp(dw,-1.2,1.2)
    this.sommet([cx+bx*b+nx*g,cy+by*b+ny*g,cz+bz*b+nz*g],[N[0]*L9-tx*sl,N[1]*L9-ty*sl,N[2]*L9-tz*sl],[tx,ty,tz],U9,co,sombre*(bas?.55:1-.34*co**4),vif,des)
   }
   if(i)for(let j=0;j<K-(ferme?0:1);j++){const A=first+(i-1)*K+j,A1=first+(i-1)*K+(j+1)%K,C9=A+K,C1=A1+K;this.tri(A,A1,C9);this.tri(A1,C1,C9)}
  }
  if(bout!=='pointe'){
   const r0=first+m*K,p=P[m],o9=P[m-1],T9=[p[0]-o9[0],p[1]-o9[1],p[2]-o9[2]],s=1/(hypot(...T9)||1),t=T9.map(x=>x*s);let c=[0,0,0];for(let j=0;j<K;j++)for(let q=0;q<3;q++)c[q]+=this.P[(r0+j)*3+q]/K
   const g=l*.18*large(1),k=this.sommet([c[0]+t[0]*g,c[1]+t[1]*g,c[2]+t[2]*g],t,t,1,0,.8*ombre,[...this.V.slice(r0*4,r0*4+4)],[...this.H.slice(r0*4,r0*4+4)]);for(let j=0;j<K-(ferme?0:1);j++)this.tri(r0+j,r0+(j+1)%K,k)
  }
  if(o.folle!==undefined){const q=P[0];for(let i=first;i<this.n;i++){const a=i*3,b=i*4;for(let k=0;k<3;k++){this.H[b+k]=this.P[a+k]-q[k];this.P[a+k]=q[k]}this.H[b+3]=o.folle}}
  this.num=id;this.code=code0;return P
 }
 vif(c,x,y,z,u,souple,long){
  if(c===null||!this.chaines[Math.floor(c)])return [0,u*(NOEUDS9-1),souple*min(1,long*2.2)*u,.4*souple*u*u]
  const R9=this.chaines[Math.floor(c)];let best=9,t=0;for(let i=0;i<NOEUDS9-1;i++){const a=R9[i],b=R9[i+1],dx=b[0]-a[0],dy=b[1]-a[1],dz=b[2]-a[2],f=clamp(((x-a[0])*dx+(y-a[1])*dy+(z-a[2])*dz)/(dx*dx+dy*dy+dz*dz||1)),d=hypot(x-a[0]-dx*f,y-a[1]-dy*f,z-a[2]-dz*f);if(d<best-1e-5){best=d;t=i+f}}
  return [c,t,1,.35*souple*(t/(NOEUDS9-1))]
 }
 chaine(i,L){const n=this.chemin(L.map(p=>p.slice(0,3)),NOEUDS9-1,-9);this.chaines[i]=n.map(p=>[...p]);return n}
 cuir({k=.006,f1=1.03,d=null,code=2,nu=30,nv=9,ombre=.62,motif=0,chaud=null}={}){
  const F=this.fin;nu=F?nu:Math.round(nu*.55);nv=F?nv:Math.round(nv*.5);const first=this.n,a=this.code;this.code=code;this.num=.5
  for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++){
   const g=-180+360*i/nu,f=f1*(j/nv)**.9,ici=this.vers(this.epi(g,f,0)),dru=code===2&&d?ease(d(g,f,ici[0]/deg9,ici[1]/deg9)*1.25):1,kk=(typeof k==='function'?k(g,f):k)*mix(.4,1,dru),p=this.epi(g,f,kk),n=this.dehors(p),q=this.epi(g,f+.03,kk),t=[q[0]-p[0],q[1]-p[1],q[2]-p[2]],s=1/(hypot(...t)||1),[h9,e9]=this.vers(p),h=h9/deg9,e=e9/deg9
   const bord=1-ease((f-.93)/.09),D=d?d(g,f,h,e)*(d.nu?1:bord):bord;this.sommet(p,n,t.map(x=>x*s),clamp(f*.4),D,ombre,[0,0,0,0],code===2||code===3?[h/180,e/90,motif,chaud?chaud(h,e)*bord:0]:[0,0,0,3])
  }
  for(let j=0;j<nv;j++)for(let i=0;i<nu;i++){const A=first+j*(nu+1)+i,B=A+nu+1;if(j)this.tri(A,A+1,B);this.tri(A+1,B+1,B)}
  this.code=a
 }
 tube(P,r,{K=6,code=7,boucle=false,ombre=1,chaine=null,plat=1,face=null}={}){
  const F=this.fin,a=this.code;this.code=code;this.num=this.r();K=F?K:max(3,Math.round(K*.7));const m=P.length-1,first=this.n,R9=typeof r==='function'?r:()=>r;let sx=0,sy=1,sz=0,run=0
  for(let i=0;i<=m;i++){const p=P[i],q=P[i<m?i+1:boucle?1:m],o=P[i?i-1:boucle?m-1:0];let tx=q[0]-o[0],ty=q[1]-o[1],tz=q[2]-o[2],s=1/(hypot(tx,ty,tz)||1);tx*=s;ty*=s;tz*=s;if(face)[sx,sy,sz]=face(p,i/m);else if(!i&&abs(ty)>.9){sx=1;sy=0}
   let d=sx*tx+sy*ty+sz*tz;sx-=d*tx;sy-=d*ty;sz-=d*tz;s=1/(hypot(sx,sy,sz)||1);sx*=s;sy*=s;sz*=s;const nx=ty*sz-tz*sy,ny=tz*sx-tx*sz,nz=tx*sy-ty*sx,w=R9(i/m);if(i)run+=hypot(p[0]-P[i-1][0],p[1]-P[i-1][1],p[2]-P[i-1][2])
   const vif=chaine===null?[0,0,0,0]:this.vif(chaine,...p,i/m,0,0);for(let j=0;j<K;j++){const v=j/K*tau,A=cos(v)*w,B=sin(v)*w*plat;this.sommet([p[0]+sx*A+nx*B,p[1]+sy*A+ny*B,p[2]+sz*A+nz*B],[sx*cos(v)*plat+nx*sin(v),sy*cos(v)*plat+ny*sin(v),sz*cos(v)*plat+nz*sin(v)],[tx,ty,tz],run*12,cos(v),ombre,vif,null)}
   if(i)for(let j=0;j<K;j++){const A=first+(i-1)*K+j,A1=first+(i-1)*K+(j+1)%K;this.tri(A,A1,A+K);this.tri(A1,A1+K,A+K)}}
  if(!boucle)for(const [i,s] of [[0,-1],[m,1]]){const p=P[i],q=P[i?m-1:1],t=[(p[0]-q[0]),(p[1]-q[1]),(p[2]-q[2])],l=1/(hypot(...t)||1),w=R9(i/m),k=this.sommet([p[0]+t[0]*l*w*.4,p[1]+t[1]*l*w*.4,p[2]+t[2]*l*w*.4],t,t,run*12*i/m,0,ombre,this.V.slice((first+i*K)*4,(first+i*K)*4+4),null);for(let j=0;j<K;j++){const A=first+i*K+j,B=first+i*K+(j+1)%K;s>0?this.tri(A,B,k):this.tri(A,k,B)}}
  this.code=a
 }
 anneau(c,axe,r,ep,{code=6,chaine=null,K=5,n=12,haut=1}={}){
  let [ax,ay,az]=axe,s=1/(hypot(ax,ay,az)||1);ax*=s;ay*=s;az*=s;let ux=abs(ay)>.8?1:0,uy=ux?0:1,uz=0;const d=ux*ax+uy*ay;ux-=d*ax;uy-=d*ay;uz-=d*az;s=1/hypot(ux,uy,uz);ux*=s;uy*=s;uz*=s;const vx=ay*uz-az*uy,vy=az*ux-ax*uz,vz=ax*uy-ay*ux,P=[];n=this.fin?n:Math.round(n*.6)
  for(let i=0;i<=n;i++){const a=i/n*tau;P.push([c[0]+(ux*cos(a)+vx*sin(a))*r,c[1]+(uy*cos(a)+vy*sin(a))*r,c[2]+(uz*cos(a)+vz*sin(a))*r])}
  this.tube(P,ep*haut,{K,code,boucle:true,chaine,plat:1/haut,face:()=>[ax,ay,az]})
 }
 boule(c,r,{code=9,n=8,chaine=null,ry=r,rz=r,ombre=1,fn=null}={}){
  const F=this.fin,a=this.code;this.code=code;this.num=this.r();n=F?n:max(5,Math.round(n*.6));const m=max(3,Math.round(n*.6)),first=this.n,vif=chaine===null?[0,0,0,0]:this.vif(chaine,...c,1,0,0)
  for(let j=0;j<=m;j++)for(let i=0;i<=n;i++){const v=PI*j/m,h=tau*i/n,S=sin(v),x=S*sin(h),y=cos(v),z=-S*cos(h),k=fn?fn(h,v):1;this.sommet([c[0]+x*r*k,c[1]+y*ry*k,c[2]+z*rz*k],[x/r,y/ry,z/rz],[cos(h),0,sin(h)],j/m,x,ombre*(.8+.2*y),vif,null)}
  for(let j=0;j<m;j++)for(let i=0;i<n;i++){const A=first+j*(n+1)+i,B=A+n+1;if(j)this.tri(A,A+1,B);if(j<m-1)this.tri(A+1,B+1,B)}
  this.code=a
 }
 natte(L,r,{tours=7,chaine=null,serre=.55,bout=true,pas=4,K=6}={}){
  const F=this.fin,n=F?tours*pas:tours*2,P=this.chemin(L,n,-9);const cadre=i=>{const p=P[i],q=P[min(n,i+1)],o=P[max(0,i-1)],t=[q[0]-o[0],q[1]-o[1],q[2]-o[2]],s=1/(hypot(...t)||1);for(let k=0;k<3;k++)t[k]*=s;const N=this.dehors(p),d=N[0]*t[0]+N[1]*t[1]+N[2]*t[2];for(let k=0;k<3;k++)N[k]-=d*t[k];const l=1/(hypot(...N)||1);for(let k=0;k<3;k++)N[k]*=l;return [p,t,N,[t[1]*N[2]-t[2]*N[1],t[2]*N[0]-t[0]*N[2],t[0]*N[1]-t[1]*N[0]]]}
  const T9=this.teinte;for(let k=0;k<3;k++){const Q=[];for(let i=0;i<=n;i++){const u=i/n,[p,,N,B]=cadre(i),a=u*tours*PI/1.5*1+k*tau/3,e=r*(1-serre*u*.75);Q.push([0,1,2].map(j=>p[j]+B[j]*e*.66*sin(a)+N[j]*e*.42*sin(2*a)))}
   this.brin(Q,u=>r*(1-serre*u*.75)*.62,{chaine,K:F?K:3})}
  if(bout){const [p,t]=cadre(n),e=r*(1-serre*.75);for(let i=0;i<(F?5:3);i++){const a=i/(F?5:3)*tau,d=[cos(a)*e*.4,0,sin(a)*e*.4];this.teinte=[T9[1]*.9,T9[1]];this.meche([[p[0]+d[0]*.4,p[1]+e*.3,p[2]+d[2]*.4],[p[0]+t[0]*e*.9+d[0],p[1]+t[1]*e*.9,p[2]+t[2]*e*.9+d[2]],[p[0]+t[0]*e*2.6+d[0]*.5,p[1]+t[1]*e*2.6,p[2]+t[2]*e*2.6+d[2]*.5]],e*.55,{ferme:true,e:.8,n:4,chaine,ecart:-9,vol:.3,racine:.8})}this.teinte=T9}
  if(F&&r>.03)for(let i=0;i<6;i++){const [p,t,N,B]=cadre(Math.round(n*(.16+i*.14))),s=i%2?1:-1;this.meche([p,[0,1,2].map(j=>p[j]+B[j]*r*1.1*s+N[j]*r*.7),[0,1,2].map(j=>p[j]+B[j]*r*1.9*s+N[j]*r*.9+t[j]*r*1.4)],r*.24,{n:4,K:4,ferme:true,ecart:-9,chaine,folle:i%3,racine:.8})}
  return P
 }
 brin(P,r,{K=6,chaine=null,ombre=1,souple=1}={}){
  const m=P.length-1,first=this.n;this.num=this.r();let sx=0,sy=0,sz=1,L=0;for(let i=1;i<=m;i++)L+=hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1],P[i][2]-P[i-1][2])
  for(let i=0;i<=m;i++){const p=P[i],q=P[min(m,i+1)],o=P[max(0,i-1)];let tx=q[0]-o[0],ty=q[1]-o[1],tz=q[2]-o[2],s=1/(hypot(tx,ty,tz)||1);tx*=s;ty*=s;tz*=s;const D=this.dehors(p);if(!i){sx=D[0];sy=D[1];sz=D[2]}let d=sx*tx+sy*ty+sz*tz;sx-=d*tx;sy-=d*ty;sz-=d*tz;s=1/(hypot(sx,sy,sz)||1);sx*=s;sy*=s;sz*=s;const nx=ty*sz-tz*sy,ny=tz*sx-tx*sz,nz=tx*sy-ty*sx,u=i/m,w=r(u),vif=this.vif(chaine,...p,u,souple,L)
   for(let j=0;j<K;j++){const v=j/K*tau,A=cos(v)*w,B=sin(v)*w,N=[sx*cos(v)+nx*sin(v),sy*cos(v)+ny*sin(v),sz*cos(v)+nz*sin(v)],l=1/hypot(...D),f=(N[0]*D[0]+N[1]*D[1]+N[2]*D[2])*l;this.sommet([p[0]+sx*A+nx*B,p[1]+sy*A+ny*B,p[2]+sz*A+nz*B],N,[tx,ty,tz],u,sin(v),ombre*(.7+.3*f),vif,null)}
   if(i)for(let j=0;j<K;j++){const A=first+(i-1)*K+j,A1=first+(i-1)*K+(j+1)%K;this.tri(A,A1,A+K);this.tri(A1,A1+K,A+K)}}
 }
 livrer(){
  const n=this.n,s=tailleTete,dy=this.C.y*s+poseTete,o={n};for(const [k,w] of Perruque.champs)o[k]=this[k].slice(0,n*w);for(let i=0;i<n;i++){o.P[i*3]*=s;o.P[i*3+1]=o.P[i*3+1]*s+dy;o.P[i*3+2]*=s;if(o.Q[i*4+3]!==2&&o.Q[i*4+3]!==3)for(let k=0;k<3;k++)o.H[i*4+k]*=s}
  o.I=n>65535?new Uint32Array(this.idx):new Uint16Array(this.idx);o.chaines={};for(const k in this.chaines)o.chaines[k]=this.chaines[k].map(p=>[p[0]*s,p[1]*s+dy,p[2]*s]);return o
 }
}
const habit9=(h,y,nord=false)=>{
 if(y>-.155)return 0;h=abs(((h+540)%360)-180);const Y9=habit9.Y,T9=Array.isArray(nord)?nord:nord?habit9.nord:habit9.T;
 let i=0;while(i<Y9.length-2&&y<Y9[i+1])i++;const f=clamp((Y9[i]-y)/(Y9[i]-Y9[i+1])),X=clamp(h/20,0,9),j=min(8,Math.floor(X)),g=X-j;return mix(mix(T9[i][j],T9[i][j+1],g),mix(T9[i+1][j],T9[i+1][j+1],g),f)
}
habit9.Y=[-.155,-.17,-.2,-.24,-.3,-.36,-.48,-.6,-.72,-.84]
habit9.T=[[0,0,0,0,0,0,0,0,0,0],[.2,.2,.2,.21,.21,.21,.21,.21,.21,.2],[.23,.23,.24,.25,.25,.25,.25,.25,.24,.23],[.27,.27,.29,.3,.39,.39,.3,.3,.29,.28],[.3,.31,.37,.38,.43,.43,.38,.33,.32,.31],[.33,.33,.35,.41,.46,.46,.41,.34,.32,.32],[.31,.31,.31,.42,.48,.5,.5,.39,.36,.35],[.28,.28,.28,.3,.47,.53,.53,.43,.39,.37],[.29,.31,.3,.4,.46,.49,.5,.49,.44,.41],[.3,.33,.35,.38,.42,.43,.51,.51,.47,.44]]
habit9.nord=habit9.T.map((L,i)=>[0,[.24,.24,.25,.26,.27,.28,.28,.29,.3,.3],[.27,.27,.28,.29,.31,.34,.34,.35,.36,.36],[.34,.34,.37,.37,.38,.4,.4,.37,.36,.36],[.42,.42,.42,.41,.48,.47,.43,.41,.4,.39],[.4,.4,.41,.44,.49,.49,.45,.45,.43,.41],[.4,.4,.4,.44,.48,.49,.49,.41,.4,.38]][i]||L)
const coupes9={},barbes9={},postiches10={}
{
 const exp9=x=>Math.exp(-x*x),P=(h,y,r)=>[r*sin(h*deg9),y,-r*cos(h*deg9)]
 const plus=(p,q,k=1)=>[p[0]+q[0]*k,p[1]+q[1]*k,p[2]+q[2]*k]
 let nord=false;const pend=(h,y,e=.03,mini=.3)=>P(h,y,max(mini,habit9(h,y,nord)+e))
 const surPeau=(M,D,k)=>M.peau(atan2(D[0],-D[2])/deg9,atan2(D[1],hypot(D[0],D[2]))/deg9,k)
 const arc=(M,a,b,k,n=4,devers=0)=>{const O=M.relief.O,A=dir9(plus(a,O,-1)),B=dir9(plus(b,O,-1)),w=Math.acos(clamp(A[0]*B[0]+A[1]*B[1]+A[2]*B[2],-1,1)),s=sin(w)||1e-6,N=dir9([A[1]*B[2]-A[2]*B[1],A[2]*B[0]-A[0]*B[2],A[0]*B[1]-A[1]*B[0]]),L=[];for(let i=0;i<=n;i++){const u=i/n,p=sin((1-u)*w)/s,q=sin(u*w)/s,v=devers*sin(PI*u);L.push(surPeau(M,[0,1,2].map(j=>A[j]*p+B[j]*q+N[j]*v),typeof k==='function'?k(u):k))}return L}
 const rang=(M,t,k,n=9)=>{const L=[],C=M.C;let a=-999,b=0;for(let v=80;v>-140;v-=2){const D=[sin(t*deg9),cos(t*deg9)*cos(v*deg9),-cos(t*deg9)*sin(v*deg9)],h=atan2(D[0],-D[2]),e=Math.asin(D[1]);if(e>C.lisiere(h)){if(a<-900)a=v;b=v}}for(let i=0;i<=n;i++){const v=mix(a,b,i/n)*deg9;L.push(surPeau(M,[sin(t*deg9),cos(t*deg9)*cos(v),-cos(t*deg9)*sin(v)],typeof k==='function'?k(i/n):k))}return L}
 const seme=function*(M,n,f1,fn){let i=0;for(let j=0;j<n*1.9;j++){const a=Math.acos(1-(j+.5)/(n*1.9)*1.62),g=((j*137.508)%360+540)%360-180,f=a/M.bord(g);if(f<f1){fn(g,f,i++);if(i%5===0)yield}}}
 const tirer=(M,R0,T,{k=.022,bombe=.4,seg=5,devers=0,...r}={})=>tendre(M,R0.map((H,i)=>arc(M,H,T,u=>(k+(i%2)*.006*(1-u))*min(1,u*7)*(1+bombe*sin(PI*u)),seg,typeof devers==='function'?devers(i):devers)),r)
 const tendre=function*(M,L,{tour=false,n=8,racine=.42,o={}}={}){
  const seg=L[0].length-1,N9=L.length,ecart=(a,b,j)=>hypot(a[j][0]-b[j][0],a[j][1]-b[j][1],a[j][2]-b[j][2])
  for(let i=0;i<N9;i++){const Q=L[i],A=L[i?i-1:tour?N9-1:0],B=L[i<N9-1?i+1:tour?0:i],W=Q.map((_,j)=>clamp((A===Q?ecart(Q,B,j)*2:B===Q?ecart(A,Q,j)*2:ecart(A,Q,j)+ecart(Q,B,j))*.375,.013,.15)),at=u=>{const x=u*seg,j=min(seg-1,Math.floor(x));return mix(W[j],W[j+1],x-j)}
   M.meche(Q,1,{n,e:.46,epais:.024,bout:'coupe',large:u=>at(u)*(racine+(1-racine)*ease(u/.16)),ombre:.95,defait:(u,p,b,N)=>{const w=sin(PI*u),c=w*.045*sin(i*2.1),e=w*(.02+.03*((i*7)%5)/4);return [b[0]*c+N[0]*e,b[1]*c+N[1]*e,b[2]*c+N[2]*e,i%3]},...o});if(i%4===3)yield}}
 const sousTire=(k=.022)=>(g,f)=>.007+k*(1-ease((f-.74)/.26))
 const tires=(M,T,{n=22,g0=-180,g1=180,f=1.01,serre=0,...r}={})=>tirer(M,Array.from({length:n},(_,i)=>{const g=mix(g0,g1,(i+.5)/n);return M.epi(g-serre*sin(g*deg9)*(abs(g)<180?1:0),f,0)}),T,{tour:g1-g0>359,...r})
 const depuisRaie=(M,f,T,{n=11,de=46,a=214,t=1.5,...r}={})=>tirer(M,Array.from({length:n},(_,i)=>M.lat(f*t,mix(de,a,i/(n-1)),0)),T,{racine:.6,...r})
 const gerbe=(M,L,r,{n=8,l=.78,chaine=null,e=.6,bout='pointe',eclate=.5,seg=8,coeur=1,ombre=1,defait=null,tourne=.5}={})=>{
  const A=M.chemin(L,12,-9),fr=[];let S=[1,0,0];for(let i=0;i<=12;i++){const p=A[i],q=A[min(12,i+1)],o=A[max(0,i-1)],t=dir9([q[0]-o[0],q[1]-o[1],q[2]-o[2]]),d=S[0]*t[0]+S[1]*t[1]+S[2]*t[2];S=dir9(plus(S,t,-d));fr.push([p,t,S,[t[1]*S[2]-t[2]*S[1],t[2]*S[0]-t[0]*S[2],t[0]*S[1]-t[1]*S[0]]])}
  const axe=u=>{const x=clamp(u)*12,i=min(11,Math.floor(x)),f=x-i;return [0,2,3].map(k=>[0,1,2].map(j=>mix(fr[i][k][j],fr[i+1][k][j],f)))}
  for(let c=0;c<n+coeur;c++){const mil=c>=n,a=c/n*tau+M.r(-.2,.2),fin=mil?1:1-eclate*M.r(0,.34),Q=[];for(let i=0;i<=5;i++){const u=i/5*fin,[p,B,N]=axe(u),q=mil?0:r(u)*(.6+.12*(c%2)),v=a+tourne*u*(c%2?1:-1);Q.push([0,1,2].map(j=>p[j]+(B[j]*cos(v)+N[j]*sin(v))*q))}
   M.meche(Q,1,{n:seg,e,ferme:true,bout,chaine,ecart:-9,ombre:ombre*(mil?.72:1),large:u=>max(1e-4,r(u*fin)*l*(1-max(0,(u-.5)/.5)**1.8)**.75),face:(u,p)=>{const [q]=axe(u*fin);return mil?[p[0]+1e-3,0,p[2]]:[p[0]-q[0],p[1]-q[1],p[2]-q[2]]},defait})}
  return axe
 }
 const colimacon=(M,c,N,R9,{tours=1.5,sens=1,phase=0,haut=.35,l=.36,n=11,e=.95,ferme=false,ombre=1,chaine=null,seuil=1,fuite=0}={})=>{N=dir9(N);const S=dir9(abs(N[1])>.9?[0,-N[2],N[1]]:[-N[2],0,N[0]]),U=[N[1]*S[2]-N[2]*S[1],N[2]*S[0]-N[0]*S[2],N[0]*S[1]-N[1]*S[0]],L=[],m=10;for(let i=0;i<=m;i++){const u=i/m,a=phase+sens*tours*tau*u,r=R9*(1-.9*u)*(1-.3*l)+fuite*(1-u)**4,h=R9*haut*(ease(u*1.05)-.35*(1-u)**2);L.push([0,1,2].map(j=>c[j]+(S[j]*cos(a)+U[j]*sin(a))*r+N[j]*h))}
  M.meche(L,R9*l,{n,ferme,e,ecart:-9,bout:'rond',racine:.45,vol:.22,large:u=>(.4+.6*ease(u/.2))*(1-.25*u)*sqrt(max(0,1-max(0,(u-.85)/.15)**2)),face:()=>N,ombre,chaine,defait:(u,p)=>[N[0]*.045*(1-u)-U[0]*.03*sin(phase),N[1]*.045*(1-u)-.045,N[2]*.045*(1-u)+.03*cos(phase*1.7),seuil]})}
 const onde=(L,a,ph=0)=>L.map((p,i)=>{if(!i)return p;const s=a*sin(ph+i*1.9)*min(1,i/2),l=hypot(p[0],p[2])||1,q=[p[0]-p[2]/l*s,p[1],p[2]+p[0]/l*s];if(p[3]!==undefined)q[3]=p[3];return q})
 const folles=(M,L=[[-14,.72,-30,2,0],[18,.75,12,8,1],[34,.8,46,-4,0],[-48,.8,-58,-14,1],[-4,.7,-10,-2,2],[52,.85,64,-22,2]],l=.024)=>{if(M.fin)for(const [g,f,h,y,s] of L)M.meche([M.epi(g,f,.01),M.epi(mix(g,h,.35),mix(f,1,.55),.05),[...M.peau(mix(g,h,.8),mix(38,y,.5),.045)],[...M.peau(h,y,.014)]],l,{n:7,ferme:true,e:.6,racine:.5,folle:s,souple:1.4});
  if(M.fin)for(const [g,f,k,s] of [[-58,.4,.1,0],[74,.46,.09,1],[156,.3,.12,1],[-132,.52,.1,2],[34,.26,.11,2],[212,.6,.09,2],[-20,.3,.12,1],[110,.62,.08,0]])M.meche([M.epi(g,f,.01),M.epi(g+9,f+.07,k*.75),M.epi(g+26,f+.2,k),M.epi(g+44,f+.36,k*.95)],l*.62,{n:6,K:4,ferme:true,e:.55,racine:.8,folle:s,souple:1.8})}
 const anglaise=(M,L,A,R9,{l=.06,tours=3,sens=1,chaine=null,fond=.3,pas9=8,bombe=.024,ecart=.02,evase=0,K=4,plein=false}={})=>{
  const F=M.fin,N9=36,C=M.chemin([...L,...A],N9,ecart,R9+.006),cadre=[];let i0=0,d0=9;for(let i=0;i<=N9;i++){const p=C[i],q=C[min(N9,i+1)],o=C[max(0,i-1)],t=dir9(plus(q,o,-1)),n=M.dehors(p),d=n[0]*t[0]+n[1]*t[1]+n[2]*t[2],N=dir9(plus(n,t,-d)),g=hypot(...plus(p,A[0],-1));cadre.push([p,N,[t[1]*N[2]-t[2]*N[1],t[2]*N[0]-t[0]*N[2],t[0]*N[1]-t[1]*N[0]],t]);if(g<d0){d0=g;i0=i/N9}}
  const at=s=>{const x=clamp(s)*N9,i=min(N9-1,Math.floor(x)),f=x-i;return [0,1,2,3].map(k=>[0,1,2].map(j=>mix(cadre[i][k][j],cadre[i+1][k][j],f)))},ray=x=>R9*(1+evase*(1-x)**3)*(1-.86*ease((x-.56)/.44)**1.3),long=C.long*(1-i0)
  const q0=Math.round(tours*(F?pas9:5)),haut=z=>1+(evase?.42:.8)*Math.exp(-((z*tours/(evase?1.1:.7))**2)),X=[0];for(let i=1;i<=q0;i++)X.push(X[i-1]+haut((i-.5)/q0));const S9=X[q0]
  const Q=[],N=[],B9=[],W=[],U=[],O9=[],k0=F?evase?7:6:2;for(let i=0;i<k0;i++){const s=i0*i/k0,[p,n,b]=at(s);Q.push(plus(p,n,ray(0)*ease(i/k0)));N.push(n);B9.push([b,0]);W.push(l*(.62+.38*ease(i/k0/.4))*(evase?1-.22*ease((i/k0-.6)/.4):1));U.push(.36*i/k0);O9.push(mix(.62,1,ease(i/k0/.5)))}
  for(let i=0;i<=q0;i++){const z=i/q0,x=X[i]/S9,[p,n,b,t]=at(i0+(1-i0)*x),T9=z*tours,a=(evase?T9-.34*(1-Math.exp(-T9/.34)):T9)*tau,c=cos(a),w=sin(a)*sens,k=evase?ease((T9-.30)/.6):ease(T9/.8),R0=[0,1,2].map(j=>n[j]*c+b[j]*w);Q.push(plus(p,R0,ray(x)));N.push(dir9(R0));B9.push([t.map(v=>v*-sens),k]);W.push(min(l*1.3,(evase?.60:.51)*long*haut(z)*q0/S9/tours)*min(1,(1-z)*tours/.85)**.7*(evase?mix(.76,1.02,ease((T9-.1)/.7)):1));U.push(.36+.64*x);O9.push(.62+.38*c)}
  const m=Q.length-1,large=u=>{const x=u*m,i=min(m-1,Math.floor(x));return mix(W[i],W[i+1],x-i)};Q.long=C.long;M.meche(Q,1,{brut:true,K:F?K:3,e:.42,epais:bombe,chaine,large,face:(u,p,i)=>N[i],travers:i=>B9[i],avance:i=>U[i],nuit:(u,i)=>O9[i]})
  if(plein){const n9=k0+Math.round(q0/tours*.4),D=Q.slice(0,n9+1).map((p,i)=>plus(p,N[i],-.006));D.long=Q.long;M.meche(D,1,{brut:true,K:3,e:.2,epais:.008,chaine,large:u=>large(u*n9/m)*.97,face:(u,p,i)=>N[i].map(v=>-v),travers:i=>[B9[i][0].map(v=>-v),B9[i][1]],avance:i=>U[i],nuit:()=>.6})}
  if(!F)return;const V9=[],m9=evase?plein?7:5:4,s0=evase?plein?-.24:-.06:.06;for(let i=0;i<=m9;i++){const s=i0+(1-i0)*mix(s0,.95,i/m9),[p,n]=at(s);V9.push(plus(p,n,-.030*ease((i0-s)/.12)))}M.brin(V9,u=>max(.002,ray(max(0,mix(s0,.95,u)))*(evase?.95:.8)*(1-u**6)*(evase?mix(.2,1,ease(u/(plein?.22:.08))):ease(.2+u*6))),{K:evase?5:4,chaine,ombre:fond})}
 const ourlet9=h=>mix(-.09,-.21,ease((122-abs(180-h))/40))
 const doublure=(M,h0,h1,y0,y1,r,{nu=18,nv=3,ombre=.36,chaine=()=>null}={})=>{const F=M.fin;nu=F?nu:Math.round(nu*.5);nv=F?nv:2;M.num=.5;for(const f of [1,-1]){const o=M.n;for(let i=0;i<=nu;i++)for(let j=0;j<=nv;j++){const h=mix(h0,h1,i/nu),y=mix(typeof y0==='function'?y0(h):y0,typeof y1==='function'?y1(h):y1,j/nv),p=P(h,y,r(h,y)-(f<0?.004:0));M.sommet(p,[p[0]*f,.12,p[2]*f],[0,-1,0],.2+.5*j/nv,(i%2?1:-1)*.6,ombre,M.vif(chaine(h),...p,j/nv,.6,.2),null)}
  for(let i=0;i<nu;i++)for(let j=0;j<nv;j++){const A=o+i*(nv+1)+j,B=A+nv+1;if(f>0){M.tri(A,B,A+1);M.tri(A+1,B,B+1)}else{M.tri(A,A+1,B);M.tri(A+1,B+1,B)}}}}
 const sousRaie=(k,f0=.6,raie=0,pente=.26)=>(g,f)=>.01+k*(1-ease((f-f0)/(pente>.3?.5:.36)))*(abs(g)<100?ease((abs(sin(g*deg9)*f*1.5-sin(raie*deg9)*1.3)-.03)/pente):1)
 const gonfler=(k,h=1)=>u=>k*(min(1,u*7)*.42+.58*ease(u*1.9))*h
 const cap=M=>(g,f,k=0)=>M.epi(g,f,k)
 const pans=(M,y,{l=.034,g=58,h=66,n=1}={})=>{for(const f of [-1,1])for(let i=0;i<n;i++){const c=cap(M),q=i*9;M.meche([c(f*(g-14-q),.62,0),c(f*(g+4-q),.86,.034),[...M.peau(f*(h-q),4,.036)],[...M.peau(f*(h+2-q),-14,.032)],P(f*(h-4-q),max(y,-.2),.27)],l,{n:9,ferme:true,e:.6,vol:.3,pointe:1.7})}}
 const macaron=(M,c,N,R9,{chaine=null}={})=>{M.boule(plus(c,N,-R9*.05),R9*.62,{code:0,n:10,ry:R9*.52,chaine,ombre:.7});colimacon(M,plus(c,N,-R9*.12),N,R9,{tours:2.05,l:.36,n:22,haut:.62,ferme:true,seuil:2,chaine,e:1})}
 const lache=function*(M,{bas,raie=0,k=.066,l=.06,onde=0,pas9=.15,r=.362,n=12,n1=17,n2=21,pointe=2.4,devant=.8}={}){
  const F=M.fin,brin9=h=>h<122?5:h<163?4:h<197?3:h<238?2:1,tour=g=>(g+360)%360;M.cuir({k:sousRaie(.044,.5,raie,.5),ombre:.46,nu:22,nv:7,f1:1});
  for(const [c,h] of [[2,214],[3,180],[4,146]]){const y=bas(abs(180-abs(180-h)));M.chaine(c,[P(h,.02,.33),P(h,-.12,.36),pend(180+(h-180)*.92,mix(-.12,y,.4),.05,.37),pend(180+(h-180)*.86,mix(-.12,y,.7),.05,.37),pend(180+(h-180)*.8,y,.05,.36)])}for(const f of [-1,1])M.chaine(f<0?1:5,[P(f*66,.05,.33),P(f*66,-.07,.35),P(f*63,-.17,.35),pend(f*56,mix(-.17,bas(56),.5),.045,.34),pend(f*48,bas(56),.045,.34)]);
  doublure(M,70,290,h=>.08-.16*ease((108-abs(180-h))/-22+1),ourlet9,(h,y)=>max(M.relief.rayon(h*deg9,Math.atan2(y,.3))*cos(Math.atan2(y,.3))+.022,habit9(h,y,nord)+.012,.285),{chaine:brin9});
  const une=(L,a,i,haut)=>{const s=a<0?-1:1,b=abs(a),dos=b>122,plein=b<104,q=r-(haut?0:.024)+.006*(i%2),y=bas(b)-.035*(((i*5)%7)/6-.5)*2-(haut?0:.025),v=dos?s*(180-(180-b)*.8):b<80?a*devant:a*.96,fin9=M.film?2.3:1,m=F?Math.round(n*fin9):Math.round(n*.55),Z=M.chemin([...L,P(a,.02,q),P(a,-.1,q+.004),pend(mix(a,v,.45),mix(-.1,y,.45),.044,q*.98),pend(mix(a,v,.85),mix(-.1,y,.8),.046,q*.96),pend(v,y,.03,.32)],m*3,.004,.03),Q=[],O9=[],D9=[0];for(let j=1;j<Z.length;j++)D9.push(D9[j-1]+(Z[j][1]>.21?.5:1));for(let j=0,k=0;j<=m;j++){while(k<Z.length-1&&D9[k]<D9.at(-1)*j/m-1e-6)k++;Q.push([...Z[k]])}Q.long=Z.long;
   for(let j=0;j<=m;j++){const p=Q[j],w=ease((.26-p[1])/.2)*ease(j/2/fin9),f=tau*(p[1]+.012*sin(i*2.4))/pas9,g=hypot(p[0],p[2])||1,x=onde*w*sin(f),z=onde*.62*w*cos(f);O9.push(1-(onde>.01?.36*w*(.5-.5*cos(f)):0));p[0]+=-p[2]/g*x+p[0]/g*z;p[2]+=p[0]/g*x+p[2]/g*z}
   M.meche(Q,l*(F?haut?1:.94:1.16),{brut:true,ample:M.film?4:1,K:M.film?plein?10:8:F?plein?5:4:plein?4:3,ferme:F||plein,e:plein?.56:.50,chaine:brin9(tour(a)),racine:.62,vol:.22,pointe,fil:.76,nuit:(u,j)=>(haut?1:.8)*O9[j]*mix(.7,1,ease(u/.3))})};
  if(F)for(let i=0;i<n1;i++){const h=mix(61,299,i/(n1-1)),a=h>180?h-360:h;une([M.epi(h,.42+.1*(i%2),0),M.epi(h,.66,.045),M.epi(h,.86,.05)],a,i,false);if(M.film||i%3===2)yield}yield
  const N9=n2;for(let i=0;i<N9;i++){const h=mix(53,307,i/(N9-1)),a=h>180?h-360:h,s=a<0?-1:1,b=abs(a),q=k+.006*(i%2);une(b<58?[M.lat(raie+s*1.5,48,0),M.epi(mix(raie,s*22,.8),.9,.032),M.epi(s*42,.94,.036)]:arc(M,b<118?M.lat(raie+s*(1.5+3*(i%2)),mix(52,112,(b-58)/60),0):M.epi(h,.03+.05*(i%2),0),M.peau(a,24),b<118?gonfler(q):u=>q*(.74+.26*ease(u*1.9)),4),a,i,true);if(M.film||i%3===2)yield}}
 const coussin=(M,t9,v0,v1,k,{ombre=.42,nu=8,nv=9}={})=>{const F=M.fin;nu=F?nu:4;nv=F?nv:5;const o=M.n;M.num=.5;for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++){const u=i/nu,v=j/nv,p=M.lat(mix(-t9,t9,u),mix(v0,v1,v),k(u,v)*min(1,sin(PI*u)*3)),n=M.dehors(p);M.sommet(p,n,[0,0,1],.2+.5*v,(i%2?1:-1)*.5,ombre,[0,0,0,0],null)}
  for(let j=0;j<nv;j++)for(let i=0;i<nu;i++){const A=o+j*(nu+1)+i,B=A+nu+1;M.tri(A,B,A+1);M.tri(A+1,B,B+1)}}
 const ecart=(h,e)=>Math.asin(clamp(cos(e*deg9)*sin(h*deg9),-1,1))/deg9
 const nuque=(M,{l=.056,n=8,de=112,a=248,k=.034,f=1.08}={})=>{const e=cap(M);for(let i=0;i<n;i++){const g=mix(de,a,i/(n-1));M.meche([e(g,.44,0),e(g+4,.7,k+.004),e(g+2,.93,k),e(g-3,f,.008)],l,{n:6,e:.5,pointe:1.7})}}
 Object.assign(coupes9,{
 court:{nom:'Court en bataille',*faire(M){const e=cap(M),r=M.r;M.cuir({k:.014,ombre:.5});yield;
  for(let i=0;i<8;i++){const g=112+i*19.4;M.meche([e(g,.46,0),e(g+4,.7,.036),e(g+2,.93,.032),e(g-3,1.09,.008)],.058,{n:6,e:.5});yield}
  for(const f of [-1,1])for(let i=0;i<3;i++){const g=f*(62+i*24);M.meche([e(g*.9,.32,0),e(g,.6,.046),e(g+f*4,.86,.042),e(g+f*8,1.05,.01)],.066,{n:6,e:.5,pointe:2});yield}
  for(let i=0;i<9;i++){const g=i*40+r(-9,9),v=20;M.meche([e(g,.02,0),e(g+v*.5,.24,.05),e(g+v,.48,.078),e(g+v*1.6,.74+.07*(i%2),.082)],.078,{n:7,ferme:true,e:.55,pointe:1.8,fil:.7});yield}
  for(let i=0;i<6;i++){const u=-1+2*i/5,g=u*46-14;M.meche([e(g*.6,.2,0),e(g,.48,.075),e(g+15,.82,.074),e(g+34,1.17-.08*(i%2),.03)],.092,{n:8,ferme:true,e:.42,pointe:2.4,fil:.66});yield}
  for(const [g,x,y] of [[-30,-.07,.10],[80,.06,.13],[190,.0,.09]]){const a=e(g,.1,.04);M.meche([a,[a[0]+x*.3,a[1]+y*.6,a[2]+.01],[a[0]+x,a[1]+y,a[2]+.04]],.04,{n:5,ferme:true,e:.7,ecart:-9});yield}
  for(let i=0;i<(M.fin?9:6);i++){const g=104+i*(M.fin?19:30.4);M.meche([e(g,.26,.006),e(g+5,.48,.044),e(g+6,.70,.046),e(g+4,.90+.05*(i%2),.026)],M.fin?.066:.088,{n:6,K:5,ferme:true,e:.46,racine:.5,pointe:1.9,fil:.74});yield}
  for(const f of [-1,1])for(let i=0;i<4;i++){const g=f*(60+i*17);M.meche([e(g-f*4,.52,.008),e(g,.72,.036),e(g+f*3,.92,.030),e(g+f*5,1.05+.03*(i%2),.008)],.050,{n:6,K:5,ferme:true,e:.48,racine:.45,vol:.35,pointe:1.9});yield}folles(M);yield}},
 ras:{nom:'Ras',*faire(M){M.cuir({k:.009,ombre:.92,nu:40,nv:12,d:(g,f)=>.93*(1-ease((f-.95)/.06))});yield}},
 pics:{nom:'Hérissé',*faire(M){const e=cap(M);M.cuir({k:.03,ombre:.42});yield;
  const file=(n,g0,f0,L,h,l,c,o={})=>{for(let i=0;i<n;i++){const g=g0+i*360/n,q=1+.14*(i%2?1:-1),s=i%2?1:-1;if(o.sauf&&abs(((g+540)%360)-180)<o.sauf)continue;M.meche([e(g,f0,0),e(g+c*.3*s,f0+L*.34,h*.24),e(g+c*.8*s,f0+L*.72*q,h*.6*q),e(g+c*1.2*s,f0+L*q,h*q)],l,{n:7,ferme:true,e:.6,racine:.8,vol:.25,pointe:1.45,fil:.82})}}
  file(10,18,.46,.62,.13,.082,10,{sauf:52});yield;file(9,0,.2,.56,.2,.09,-12,{sauf:36});yield;file(6,30,.0,.42,.26,.095,14);yield;
  for(let i=0;i<5;i++){const u=-1+2*i/4,a=e(u*50,.9,0),q=1-.24*abs(u)+.1*(i%2);M.meche([a,plus(e(u*50,.8,.07*q),[0,.02,-.01]),plus(e(u*46,.66,.17*q),[0,.03,-.01]),plus(e(u*42-6,.5,.27*q),[0,.02,.02])],.088,{n:7,ferme:true,e:.55,racine:.85,vol:.25,pointe:1.5,fil:.8});yield}
  const F=M.fin,bas9=(n,g0,f0,L,h,l,sauf)=>{for(let i=0;i<n;i++){const g=g0+i*360/n,s=i%2?1:-1,q=1+.12*s;if(abs(((g+540)%360)-180)<sauf)continue;M.meche([e(g,f0,.004),e(g+4*s,f0+L*.30,h*.62),e(g+7*s,f0+L*.68*q,h*q),e(g+9*s,f0+L*q,h*.72*q)],l,{n:6,K:5,ferme:true,e:.5,racine:.45,vol:.35,pointe:1.6,fil:.8,ombre:.92})}}
  bas9(F?15:9,0,.60,.44,.052,F?.064:.090,56);bas9(F?11:7,16,.30,.46,.070,F?.076:.105,0);for(const f of [-1,1])for(let i=0;i<(F?5:3);i++){const g=f*(56+i*(F?16:32));M.meche([e(g,.70,.004),e(g+f*3,.82,.040),e(g+f*5,.94,.040),e(g+f*6,1.05+.03*(i%2),.012)],.052,{n:5,K:5,ferme:true,e:.5,racine:.45,vol:.35,pointe:1.7});yield}folles(M);yield}},
 crete:{nom:'Crête',*faire(M){M.cuir({k:.007,ombre:.9,nu:40,nv:11,d:(g,f,h,q)=>mix(.88,.58,ease((abs(ecart(h,q))-8)/18))});yield;
  const F=M.fin,h9=u=>.15+.17*sin(PI*min(1,.1+u*.94))**.8-.03*ease((u-.75)/.25),lame=(t,u,L,l,o={})=>{const v=mix(39,221,u)*deg9,a=surPeau(M,[sin(t*deg9),cos(t*deg9)*sin(v),-cos(t*deg9)*cos(v)],0),N=[0,sin(v),-cos(v)],R0=[0,cos(v),sin(v)],pli=mix(.0,.4,ease(u*1.3))*L,z=a[0]*(o.serre??.4);M.meche([plus(a,N,-.03),plus(plus(plus(a,N,L*.34),R0,pli*.08),[-z*.2,0,0]),plus(plus(plus(a,N,L*.7),R0,pli*.4),[-z*.6,0,0]),plus(plus(plus(a,N,L),R0,pli),[-z,0,0])],l,{n:7,K:o.K||5,ferme:true,e:.4,epais:.03,ecart:-9,large:q=>(.8+.28*ease(q/.3))*(1-q**1.55)**.86,face:()=>[t<0?-1:1,0,0],nuit:q=>mix(.5,1,ease(q/.45))*(o.nuit||1),defait:(q,p,b)=>[(M.r()-.5)*.004+.05*q*q*sin(u*40+t),-.03*q*q,.03*q*q,Math.floor(u*17)%3]})}
  const n=F?16:14;for(let i=0;i<n;i++){const u=i/(n-1);lame(0,u,h9(u)*(1+.05*(i%2)),F?.062:.072);yield}
  for(const s of [-1,1])for(let i=0;i<n-1;i++){const u=(i+.5)/(n-1);lame(s*5,u,h9(u)*.9*(1+.05*(i%2)),F?.06:.07,{nuit:.95,serre:.55});yield}
  if(F)for(const s of [-1,1])for(let i=0;i<n;i++){const u=i/(n-1);lame(s*10,u,h9(u)*.66*(1+.06*(i%2)),.052,{K:4,nuit:.88,serre:.6})}}},
 boucle:{nom:'Bouclé',*faire(M){M.cuir({k:.004,ombre:.5,nu:24,nv:6});yield;
  const n0=M.n;M.cuir({k:(g,f)=>.046*(1-ease((f-.74)/.26))-.004,f1:.995,code:4,ombre:.56,nu:24,nv:7});yield;M.masse13=[n0,M.n];yield* seme(M,M.fin?46:24,1.0,(g,f,i)=>{const c=M.epi(g,f*.95,(.046+.014*(i%3))*(1-.5*ease((f-.66)/.34))),R9=(.066+.008*((i*7)%3)-.012*max(0,f-.75)*2)*(M.fin?1:1.42);colimacon(M,c,M.dehors(c),R9,{sens:i%2?1:-1,phase:i*2.4,tours:M.fin?1.45:1.1,seuil:i%3,n:M.fin?11:14,l:M.fin?.36:.5})});yield;for(const [g,s] of [[-26,1],[8,-1],[44,1],[-62,-1],[66,-1]]){const c=M.epi(g,1.03,.04);colimacon(M,c,M.dehors(c),.05,{sens:s,phase:g,tours:1.3,ferme:true,n:10,fuite:.02});yield}}},
 afro:{nom:'Afro',*faire(M){const F=M.fin,nu=F?66:22,nv=F?27:10,first=M.n,a0=M.code,L=[];for(let i=0;i<118;i++){const Y=1-(i+.5)/118*1.8,q=sqrt(max(0,1-Y*Y)),e=i*2.39996;L.push([q*sin(e),Y,q*cos(e)])}M.code=4;M.num=.5
  const G=[];for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++){const g=-180+360*i/nu,t=j/nv,f=1.07*min(1,t*1.1),p=M.epi(g,f,0),n=dir9(M.dehors(p));let b=0;for(const q of L){const d=1-((n[0]-q[0])**2+(n[1]-q[1])**2+(n[2]-q[2])**2)/.044;if(d>b)b=d}const k=(.15+.062*b**.7)*sqrt(max(0,1-max(0,(t-.28)/.72)**2.1))*(1-.22*ease((70-abs(g))/60)*ease((t-.3)/.4))+.004;G.push([plus(p,n,k),n,sqrt(b),t])}
  for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++){const o=j*(nu+1)+i,at=(a,b)=>G[clamp(b,0,nv)*(nu+1)+(a<0?nu-1:a>nu?1:a)][0],u=at(i+1,j).map((x,k)=>x-at(i-1,j)[k]),v=at(i,j+1).map((x,k)=>x-at(i,j-1)[k]),N=j?[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]]:G[o][1],q=dir9(N),n=hypot(...N)<1e-9||q[0]*G[o][1][0]+q[1]*G[o][1][1]+q[2]*G[o][1][2]<-.3?G[o][1]:plus(q,G[o][1],.4);M.sommet(G[o][0],n,dir9(v),.35+.6*G[o][2],0,(.55+.5*G[o][2])*(1-.5*ease((G[o][3]-.8)/.2)),[0,4,.35,0],[G[o][1][0]*-.03,-.02*abs(G[o][1][1]),G[o][1][2]*-.03,1])}
  for(let j=0;j<nv;j++)for(let i=0;i<nu;i++){const A=first+j*(nu+1)+i,B=A+nu+1;if(j)M.tri(A,A+1,B);M.tri(A+1,B+1,B)}M.code=a0
 }},
 carre:{nom:'Carré à frange',*faire(M){const e=cap(M);M.cuir({k:.014,ombre:.5});yield;M.chaine(1,[P(-70,.1,.31),P(-74,-.05,.32),P(-78,-.19,.3)]);M.chaine(5,[P(70,.1,.31),P(74,-.05,.32),P(78,-.19,.3)]);M.chaine(3,[P(180,.1,.33),P(180,-.06,.33),P(180,-.19,.3)]);const n=22;for(let i=0;i<n;i++){const g=mix(52,308,i/(n-1)),q=(i%2)*.009,y=-.185-.012*(i%3);M.meche([e(g,.05,0),e(g,.42,.036+q),e(g,mix(.82,.62,ease((180-abs(180-g)-90)/50)),.05+q),P(g,-.03,.326+q),P(g,-.125,.322+q),P(g,y,.286+q)],.054,{n:9,ferme:true,e:.42,bout:'coupe',chaine:g<128?5:g>232?1:3,large:u=>.42+.58*ease(u/.4)});yield}
  for(let i=0;i<7;i++){const u=-1+2*i/6,g=u*49;M.meche([e(g*.35,.1,0),e(g*.7,.5,.05),e(g*.94,.86,.056),e(g,1.12+.02*(i%2),.036)],.058,{n:7,ferme:true,e:.42,bout:'coupe',large:v=>.4+.6*ease(v/.5)});yield}folles(M,[[-14,.72,-30,2,0],[18,.75,12,6,1],[-4,.7,-10,-4,2]]);yield}},
 long:{nom:'Long lâché',*faire(M){yield* lache(M,{bas:b=>b<74?-.52:b<122?-.27-.02*abs(b-98)/24:mix(-.34,-.62,ease((b-122)/34)),onde:.008,pas9:.34,n:12,pointe:3.2});yield;folles(M,[[-14,.72,-30,2,0],[18,.75,12,8,1]]);yield}},
 queue:{nom:'Queue de cheval',*faire(M){const T9=M.peau(180,24,.03);M.cuir({k:sousTire(),ombre:.5});yield;yield* tires(M,T9,{n:25});yield;const L=[T9,[0,T9[1]+.06,T9[2]+.085],[.01,.05,.48],[.03,-.14,.485],[0,-.34,.44],[-.03,-.5,.45]];M.chaine(3,L);gerbe(M,L,u=>.036+.078*sin(PI*min(1,u*1.02+.05))**.75*(1-.45*u),{n:9,chaine:3,seg:10,eclate:.8,tourne:.8});yield;M.anneau(plus(T9,[0,.022,.035]),[0,.5,.86],.045,.014,{code:7,haut:1.8,chaine:3});yield;pans(M,-.17,{l:.026});yield;folles(M,[[-20,.78,-34,4,0],[16,.8,20,10,1],[-48,.85,-58,-14,1],[52,.85,64,-22,2]],.02);yield}},
 tresses:{nom:'Deux nattes',*faire(M){M.cuir({k:.014,ombre:.45});yield;for(const f of [-1,1]){const T9=M.peau(f*104,-20,.035);yield* depuisRaie(M,f,T9,{devers:i=>i<3?f*-.13*(3-i)/3:0})
   const L=[T9,plus(T9,[f*.035,-.06,-.02]),pend(f*72,-.25,.05,.34),pend(f*47,-.36,.055,.34),pend(f*37,-.5,.055,.34),pend(f*33,-.64,.055,.33)],c=f<0?1:5;M.chaine(c,L);M.natte(L,.052,{tours:9,chaine:c,serre:.4,pas:3});M.anneau(L[5],[L[5][0]-L[4][0],L[5][1]-L[4][1],L[5][2]-L[4][2]],.03,.009,{code:7,haut:1.8,chaine:c});yield}folles(M,[[-14,.8,-34,4,0],[18,.8,26,8,1],[-48,.85,-60,-14,1],[52,.85,66,-22,2]],.02);yield}},
 chignon:{nom:'Chignon haut',*faire(M){const T9=M.peau(180,64,.03);M.cuir({k:sousTire(),ombre:.5});yield;yield* tires(M,T9,{n:24,k:.018});yield;const N=dir9([0,1,.42]),c=plus(T9,N,.05);M.anneau(plus(T9,N,.012),N,.062,.016,{code:7,haut:1.4});yield;macaron(M,c,N,.122);yield;pans(M,-.2,{l:.026,h:64});yield;folles(M,[[-16,.8,-34,4,0],[14,.8,18,10,1],[52,.85,64,-22,2]],.018);yield}},
 chauve:{nom:'Dégarni',*faire(M){const e=cap(M);M.cuir({k:.01,ombre:.6,nu:44,nv:12,d:(g,f)=>ease((abs(g)-58)/18)*ease((f-.5)/.16)*.95});yield;for(let i=0;i<17;i++){const g=mix(72,288,i/16),q=.008*(i%2);M.meche([e(g-6,.66,0),e(g-2,.8,.04+q),e(g+3,.94,.044+q),e(g+5,1.08+.03*(i%2),.016)],.05,{n:6,ferme:true,e:.55,pointe:1.7});yield}for(const [g,h,f] of [[-26,-2,.46],[-14,10,.36]]){M.meche([e(-70,.62,-.001),e(-52,.5,.005),e(g,f+.02,.006),e(h,f+.06,.002)],.016,{n:12,e:.36,pointe:2.4,souple:.3});yield}}},
 nu:{nom:'Crâne nu',faire(){}},
 degrade:{nom:'Dégradé',*faire(M){M.cuir({k:.01,ombre:.78,nu:44,nv:14,d:(g,f,h,e)=>mix(1,.1+.8*ease((1.02-f)/.62),ease((abs(ecart(h,e))-24)/22+max(0,abs(h)-130)/40))});yield;coussin(M,36,48,140,(u,v)=>.010+.092*sin(PI*min(1,.24+v*.78))**.8,{ombre:.2});yield;for(let r=0;r<4;r++)for(let i=0;i<5+(r&1);i++){const n=4+(r&1),t=mix(-36,36,i/n)*(1-.06*r),v=50+r*25,q=1-.16*r+.1*(i%2);M.meche([M.lat(t,v,0),M.lat(t*.98,v-1,.075*q),M.lat(t*.94,v+13,.15*q),M.lat(t*.9-3,v+36,.125*q),M.lat(t*.84-5,v+54,.06*q)],.07,{n:8,ferme:true,e:.55,racine:.8,vol:.2,pointe:1.9,fil:.72});yield}
  const F=M.fin;for(const s of [-1,1])for(let i=0;i<(F?7:5);i++){const v=46+i*(F?11:16.5),q=1-.045*i+.08*(i%2);M.meche([M.lat(s*42,v,-.003),M.lat(s*39,v+4,.030*q),M.lat(s*35,v+13,.066*q),M.lat(s*28,v+27,.096*q),M.lat(s*21,v+38,.092*q)],F?.058:.086,{n:6,K:5,ferme:true,e:.50,racine:.45,vol:.34,pointe:2,fil:.74});yield}folles(M,[[-14,.72,-30,6,0],[14,.75,10,12,1],[-4,.7,-8,-2,2]]);yield}},
 arriere:{nom:'Plaqué, côtés rasés',*faire(M){M.chaine(3,[P(180,.0,.32),P(180,-.09,.33),P(180,-.17,.34),P(180,-.25,.36),P(180,-.31,.39)]);M.cuir({k:.009,ombre:.85,nu:44,nv:12,d:(g,f,h,e)=>mix(1,.55,ease((abs(ecart(h,e))-36)/7))});yield;for(let i=0;i<8;i++){const t=mix(-37,37,i/7),q=.007*(i%2),y=-.24-.06*sin(i*2.1);M.meche([M.lat(t*.98,37.5,-.004),M.lat(t,46,.024+q),M.lat(t,59,.048+q),M.lat(t,92,.056+q),M.lat(t*.96,132,.05+q),[t*.0052,-.02,.335+q],[t*.0046,-.13,.345+q],[t*.0036,y,.4]],.062,{n:12,ferme:true,e:.45,racine:.36,vol:.2,pointe:2.8,fil:.7,chaine:3});yield}
  const F=M.fin;for(let i=0;i<(F?7:4);i++){const t=mix(-34,34,i/(F?6:3)),y=-.20-.04*sin(i*1.7);M.meche([M.lat(t,104,.006),M.lat(t,122,.034),M.lat(t*.97,150,.038),[t*.0050,-.05,.292],[t*.0044,-.14,.306],[t*.0038,y,.345]],F?.060:.100,{n:8,K:5,ferme:true,e:.42,racine:.5,vol:.2,pointe:2.6,fil:.7,chaine:3,ombre:.85});yield}folles(M,[[-14,.72,-30,2,0],[18,.75,16,8,1],[30,.72,44,-6,2]]);yield}},
 cote:{nom:'Mèche de côté',*faire(M){const e=cap(M);M.cuir({k:.014,ombre:.48});yield;nuque(M,{de:96,a:264,n:9});yield;for(let i=0;i<7;i++){const g=100+i*27;M.meche([e(g,.02,0),e(g+5,.24,.05),e(g+9,.46,.066),e(g+12,.7+.06*(i%2),.06)],.078,{n:7,ferme:true,e:.5,pointe:1.9,fil:.7});yield}for(let i=0;i<4;i++){const v=56+i*20;M.meche([M.lat(27,v,0),M.lat(44,v,.045),e(62+i*18,.8,.04),e(64+i*19,1.04,.012)],.064,{n:6,e:.5,pointe:2});yield}
  for(let i=0;i<5;i++){const v=112-i*15;M.meche([M.lat(25,v,-.004),M.lat(16,v+.6,.036),M.lat(2,v+2,.066),M.lat(-28,v,.074),M.lat(-52,mix(v,84,.5),.062),e(-91+i*6.2,1.02,.034),M.peau(-91+i*6.2,[-17,-10,-19,-12,-16][i],.016)],.074,{n:10,ferme:true,e:.46,pointe:2.3,fil:.68,racine:.36,vol:.26,groupe:i<2?.17:.31});yield}
  for(let i=0;i<3;i++){M.meche([M.lat(25-i*3,47+i*5,-.004),M.lat(16-i*2,48+i*5,.036+.005*i),M.lat(6,49+i*6,.066+.01*i),[...M.peau(-14-i*4,34,.064+.01*i)],[...M.peau(-34-i*3,17+i*2,.05+.011*i)],[...M.peau(-49-i*4,-6-i*5,.018+.004*i)]],.078,{n:10,ferme:true,e:.42,pointe:2.2,fil:.66,racine:.36,vol:.26,groupe:.31});yield}
  for(const [g,f] of [[84,1.04],[104,1.06],[-104,1.06]]){M.meche([M.epi(g*.94,.52,.008),M.epi(g*.98,.72,.038),M.epi(g,.92,.030),M.epi(g*1.02,f,.008)],.052,{n:6,K:5,ferme:true,e:.48,racine:.45,vol:.35,pointe:1.9});yield}folles(M);yield}},
 bol:{nom:'Au bol',*faire(M){const e=cap(M);M.cuir({k:.01,ombre:.7,nu:40,nv:12,d:(g,f)=>mix(1,.5,ease((f-.6)/.1))});yield;const n=26;for(let i=0;i<n;i++){const g=(i+.5)*360/n,h=g>180?g-360:g,q=.009*(i%2),c=abs(h)/180,y=mix(25,-1,ease(c*1.3))-1.2*(i%3);M.meche([...arc(M,e(g,.04,0),M.peau(h,min(52,y+20)),u=>(.056+q)*min(1,u*4)+.012*u,3),M.peau(h,y+9,.068+q),M.peau(h,y,.054+q)],.055,{n:9,ferme:true,e:.42,bout:'coupe',large:u=>.36+.64*ease(u/.45)});yield}folles(M,[[-14,.72,-26,4,1],[18,.75,20,8,2]]);yield}},
 ondule:{nom:'Ondulé',*faire(M){yield* lache(M,{bas:b=>b<74?-.36:b<122?-.25-.02*abs(b-98)/24:mix(-.3,-.42,ease((b-122)/34)),raie:-11,k:.074,l:.064,onde:.027,pas9:.215,r:.374,n:17,n1:12,n2:19,pointe:3.2});yield;folles(M,[[10,.75,24,8,1],[-20,.7,-26,-4,2]]);yield}},
 anglaises:{nom:'Anglaises',*faire(M){const e=cap(M),F=M.fin,brin9=h=>h<128?5:h<163?4:h<197?3:h<232?2:1,tour=g=>(g+360)%360;M.cuir({k:sousRaie(.056,.46,0,.56),ombre:.46,nu:24,nv:7,f1:1});yield;
  for(const f of [-1,1])M.chaine(f<0?1:5,[P(f*74,.05,.32),P(f*74,-.06,.345),P(f*72,-.16,.36),pend(f*66,-.26,.06,.36),pend(f*60,-.36,.06,.36)]);for(const [c,h] of [[2,216],[3,180],[4,144]])M.chaine(c,[P(h,.02,.33),P(h,-.09,.35),P(h,-.2,.36),pend(h,-.3,.06,.36),pend(h,-.41,.06,.36)])
  doublure(M,51,309,h=>.25,ourlet9,(h,y)=>max(M.relief.rayon(h*deg9,Math.atan2(y,.3))*cos(Math.atan2(y,.3))+.018+(F?.086:.040)*ease((y+.03)/.16)*ease((129-abs(180-h))/24)*(1-ease((y-.13)/.12)),habit9(h,y,nord)+.012,.285-.09*ease((y-.1)/.15)),{nu:16,nv:4,ombre:.34,chaine:brin9});yield;
  for(const f of [-1,1])for(let i=0;i<9;i++){if(i===8&&f<0)continue;const h=52+i*16,g=tour(f*h),v=[48,62,79,97,114][i],q=.005*(i%2),R9=.041+.005*((i*5)%3)/2,y1=[-.45,-.38,-.29,-.26,-.28,-.36,-.44,-.42,-.47][i]-.012*(f>0?(i*3)%4:(i*7)%4),r=[.318,.322,.330][i]??.338+q*.6,y0=i?.10-.03*(i%2):.06
   const L=i?arc(M,i>4?e(g,.04,.004):M.lat(f*1.5,v,.002),M.peau(f*h,27),i>4?u=>(.074+q)*(.6+.4*ease(u*2)):gonfler([0,.060,.071][i]||.078+q),4):[M.lat(f*1.5,48,0),e(f*17,.9,.036),e(f*37,.93,.052)]
   anglaise(M,L,[P(f*h,y0,r),P(f*h,-.03,r),pend(f*h*(i>2?1:.98),mix(-.03,y1,.55),R9+.012,r),pend(f*h*(i>2?1:.93),y1,R9+.012,r-.012)],R9,{l:.080,tours:(-y1+y0)/.122+.3,sens:f,chaine:brin9(g),bombe:.024,evase:.42,pas9:11,K:3,fond:.42,plein:i<3});yield}
  folles(M,[[-14,.72,-30,2,0],[18,.75,12,8,1]]);yield}},
 vanilles:{nom:'Vanilles',*faire(M){M.cuir({k:(g,f)=>.012+.026*(1-ease((f-.7)/.3)),ombre:.42,nu:24,nv:7});yield;yield* seme(M,M.fin?98:40,.99,(g,f,i)=>{const c=M.epi(g,f,0),N=dir9(M.dehors(c)),a=i*2.4,q=(.112+.02*(i%3))*(1+.22*ease((f-.55)/.4)*ease((abs(((g+540)%360)-180)-70)/40)-.38*ease((f-.55)/.3)*ease((78-abs(((g+540)%360)-180))/24)),d=[cos(a)*.020,0,sin(a)*.020],r=M.epi(g,f+.25,.0),t=dir9(plus(r,c,-1));M.meche([c,plus(c,N,q*.45),plus(plus(plus(c,N,q*.72),t,q*.4),d),plus(plus(plus(c,N,q*.62),t,q*.92),d,1.4)],M.fin?.0225:.028,{n:M.fin?4:8,K:5,ferme:true,e:1,bout:'rond',code:10,motif:7,ecart:.02,racine:.8,nuit:u=>mix(.5,1,ease(u/.6)),large:u=>(.8+.3*sin(PI*u))*sqrt(max(0,1-max(0,(u-.85)/.15)**2)),souple:1.3})});yield}},
 locks:{nom:'Locks',*faire(M){const F=M.fin,brin9=h=>h<122?5:h<163?4:h<197?3:h<238?2:1,tour=g=>(g+360)%360;M.cuir({k:sousRaie(.042,.55),ombre:.42,nu:26,nv:8});yield;for(const [c,h] of [[2,214],[3,180],[4,146]])M.chaine(c,[P(h,.02,.34),P(h,-.12,.36),pend(180+(h-180)*.95,-.26,.05,.37),pend(180+(h-180)*.9,-.39,.05,.37),pend(180+(h-180)*.86,-.5,.05,.37)]);for(const f of [-1,1])M.chaine(f<0?1:5,[P(f*78,.05,.33),P(f*77,-.07,.35),P(f*74,-.17,.36),pend(f*66,-.27,.045,.35),pend(f*60,-.36,.045,.35)]);let k=0;
  doublure(M,76,284,h=>.06-.12*ease((108-abs(180-h))/-22+1),-.22,(h,y)=>max(M.relief.rayon(h*deg9,Math.atan2(y,.3))*cos(Math.atan2(y,.3))+.020,habit9(h,y,nord)+.012,.285),{nu:14,ombre:.3,chaine:brin9});yield;
  const bout=h=>{const a=min(h,360-h);return a<70?-.37:a<122?-.235-.02*abs(a-96)/26:mix(-.3,-.5,ease((a-122)/36))},lock=(L,h,i,l,haut)=>{const y=bout(h)+.05*(((i*5)%7)/6-.5)-(haut?0:.03),q=haut?.374:.345,dos=min(h,360-h)>122,w=.012*sin(i*2.3),s=h>180?-1:1,a=s*min(h,360-h),v=dos?180*s+(a-180*s)*.86:a*.86,c=brin9(h),Q=[...L,P(a,.0,q),P(a+3*sin(i*1.7),mix(.0,y,.36),q+w),pend(mix(a,v,.6)+3*sin(i*2.9),mix(.0,y,.7),.036,.34),pend(v,y,.036,.34)]
   M.meche(Q,l,{n:10,K:5,ferme:true,e:1,bout:'rond',code:10,motif:15,chaine:c,racine:.7,large:u=>(.72+.28*ease(u/.14)+.1*sin(u*27+i))*sqrt(max(0,1-max(0,(u-.92)/.08)**2)),nuit:u=>(haut?1:.82)*mix(.7,1,ease(u/.2))});if(F&&i%6===2&&k++<5){const p=Q.at(-2),o=Q.at(-1);M.anneau([0,1,2].map(j=>mix(p[j],o[j],.3)),plus(o,p,-1),l*1.12,.0085,{haut:2,chaine:c,K:4,n:10})}}
  const n1=F?20:13,n2=F?23:17;for(let i=0;i<n1;i++){const h=mix(62,298,i/(n1-1));lock([M.epi(h,.42+.1*(i%2),0),M.epi(h,.62,.052),M.epi(h,.82,.056)],h,i,F?.0335:.041,false);yield}
  for(let i=0;i<n2;i++){const h=mix(55,305,i/(n2-1)),a=h>180?h-360:h,s=a<0?-1:1,b=abs(a),q=.074+.01*(i%2);lock(arc(M,b<118?M.lat(s*(2+4*(i%2)),mix(50,112,(b-55)/63),0):M.epi(h,.05+.09*(i%2),0),M.peau(a,22),gonfler(q+.006),4),h,i+3,F?.0335:.042,true);yield}
  for(const [g,h,y,r] of [[-12,-33,.03,.05],[-2,-10,.085,.05],[8,16,.07,.056],[18,44,.0,.05]]){M.meche([M.epi(g,.5,0),M.epi(mix(g,h,.3),.76,r+.018),[...M.peau(mix(g,h,.7),30,r)],[...M.peau(h,Math.asin(y/.3)/deg9,r-.014)]],.028,{n:7,K:5,ferme:true,e:1,bout:'rond',code:10,motif:8,large:u=>(.8+.2*ease(u/.2))*sqrt(max(0,1-max(0,(u-.88)/.12)**2)),souple:1.3});yield}}},
 plaquees:{nom:'Tresses plaquées',*faire(M){M.cuir({k:.006,ombre:.8,d:()=>.5});yield;M.chaine(3,[P(180,-.12,.3),P(180,-.18,.33),P(180,-.24,.35),P(180,-.3,.37),P(180,-.36,.39)]);const n=9;for(let i=0;i<n;i++){const t=mix(-72,72,i/(n-1)),L=rang(M,t,u=>.004+.018*min(1,u*9),10),z=L[10],c=abs(t)>50?null:3;M.meche(L,.03,{n:16,e:.95,bout:'coupe',code:5,motif:13,large:u=>.55+.45*ease(u/.08),ombre:1});const h=atan2(z[0],-z[2])/deg9,s=abs(h)>150?1:.6,y=z[1]-.2*s;M.meche([z,P(h,z[1]-.05,.3),P(h,mix(z[1],y,.6),.33),pend(h,y,.05,.33)],.026,{n:8,ferme:true,e:.9,bout:'rond',code:5,motif:6,chaine:c,ecart:.01,large:u=>(1-.35*u)*sqrt(max(0,1-max(0,(u-.93)/.07)**2)),souple:1.2});if(M.fin){const p=pend(h,y,.05,.33);M.boule([p[0],p[1]+.012,p[2]],.021,{chaine:c,code:i%2?6:9,n:7})}yield}}},
 natte:{nom:'Natte dans le dos',*faire(M){const T9=M.peau(180,-16,.03);M.cuir({k:sousTire(),ombre:.5});yield;yield* tires(M,T9,{n:29,k:.026,serre:30});yield;const L=[T9,[0,-.17,.35],pend(180,-.3,.07),pend(178,-.45,.075),pend(182,-.62,.07),pend(180,-.78,.06)];M.chaine(3,L);M.natte(L,.066,{tours:11,chaine:3,serre:.42,pas:3});yield;M.anneau(L[5],[0,-1,.2],.034,.011,{code:7,haut:1.8,chaine:3});yield;M.anneau(plus(T9,[0,-.03,.02]),[0,1,-.5],.056,.012,{code:7,haut:1.5,chaine:3});yield;pans(M,-.18,{l:.026});yield;folles(M,[[-20,.78,-34,4,0],[16,.8,20,10,1],[-48,.85,-58,-14,1],[52,.85,64,-22,2]],.02);yield}},
 couronne:{nom:'Natte en couronne',*faire(M){const e=cap(M);M.cuir({k:.012,ombre:.5});yield;for(let i=0;i<24;i++){const g=i*15;M.meche([e(g,1.01,0),e(g+3,.9,.02),e(g+8,.72,.03)],.043,{n:4,e:.45,bout:'coupe',racine:.5});yield}for(let i=0;i<14;i++){const g=i*360/14;M.meche([e(g,.03,0),e(g+4,.3,.026),e(g+8,.58,.03)],.054,{n:4,e:.45,bout:'coupe',racine:.5});yield}const L=[];for(let i=0;i<=16;i++)L.push(e(i*22.5+180,.66+.05*cos(i*22.5*deg9),.05));M.natte(L,.046,{tours:22,serre:0,bout:false,pas:3});yield;pans(M,-.16,{l:.024});yield;folles(M,[[-16,.8,-34,4,0],[14,.8,18,10,1],[52,.85,64,-22,2]],.018);yield}},
 queueHaute:{nom:'Queue haute',*faire(M){const T9=M.peau(180,62,.03),N=dir9([0,1,.5]);M.cuir({k:sousTire(.018),ombre:.5});yield;yield* tires(M,T9,{n:24,k:.018});yield;const L=[T9,plus(T9,N,.12),[0,T9[1]+.13,T9[2]+.17],[.01,.16,.42],[-.01,-.06,.46],[.02,-.27,.43]];M.chaine(3,L);gerbe(M,L,u=>.036+.062*sin(PI*min(1,u*1.02+.05))**.8*(1-.3*u),{n:8,chaine:3,seg:10,eclate:.7});yield;for(let i=0;i<3;i++){M.anneau(plus(T9,N,.012+i*.021),N,.044,.0125,{code:7,haut:1,chaine:3});yield}pans(M,-.22,{l:.03});yield;folles(M,[[-16,.8,-34,4,0],[14,.8,18,10,1],[52,.85,64,-22,2]],.02);yield}},
 vent:{nom:'Au vent',*faire(M){const e=cap(M);M.cuir({k:(g,f)=>.012+.062*(1-ease((f-.74)/.24)),ombre:.42});yield;for(const [c,x] of [[2,-.16],[3,0],[4,.16]])M.chaine(c,[[x*1.2,.12,.26],[x*1.3,.1,.36],[x*1.25,.05,.46],[x*1.1,.03,.55],[x,.05,.64]]);
  for(let i=0;i<10;i++){const u=-1+i/4.5,g=u*59+3*sin(i*2.6),q=[0,.024,.010][i%3],x=sin(u*1.05)*.27,y=.235-.12*u*u+q,L=.24+.05*sin(i*2.2);M.meche([e(g,.985,.004),e(g*1.02,.93,.044+q*.5),e(g*1.0,.78,.088+q),e(g*.92,.46,.112+q),[x*1.02,y+.05,.24],[x*1.10,y+.02,.36+L*.4],[x*1.06+.02,y+.03*sin(i*1.7),.36+L]],.078,{n:9,K:5,ferme:true,e:.42,racine:.36,vol:.30,pointe:2,fil:.72,chaine:x<-.09?2:x>.09?4:3});yield}
  for(const f of [-1,1])for(let i=0;i<4;i++){const g=f*(68+i*13),y=.06-.045*i,L=.40-.03*(i%2);M.meche([e(g,1.0,0),e(g+f*9,.90,.034),P(f*(104+i*8),y+.03,.325),[f*(.235-.01*i),y+.01,.26],[f*(.20-.012*i),y+.02*sin(i*2),L]],.056,{n:8,ferme:true,e:.46,racine:.6,vol:.2,pointe:2,fil:.72,chaine:f<0?2:4});yield}
for(let r=1;r<4;r++){const n=6-(r>2?1:0);for(let i=0;i<n;i++){const t=mix(-68,68,i/(n-1)),v=50+r*29,q=.02*(i%2)-.01*r,x=sin(t*deg9)*.3,y=.2*cos(t*deg9)-.03-.045*r,L=.22+.05*sin(i*2.2+r)-.02*r;M.meche([M.lat(t,v,0),M.lat(t,v+8,.074+q),M.lat(t*.98,min(150,v+36),.089+q),[x*1.12,y+.05,.36+q+.02*r],[x*1.13+.01,y+.02,.36+L*.6],[x*1.08+.02,y+.03+.025*sin(i*1.7+r),.36+L]],.078,{n:9,ferme:true,e:.46,racine:.65,vol:.18,pointe:2,fil:.72,chaine:x<-.09?2:x>.09?4:3})}yield}nuque(M,{n:7,l:.06,f:1.12});yield;
  for(const f of [-1,1])for(let i=0;i<(M.fin?3:2);i++){const g=f*(66+i*19),y=.14-.035*i,L=.42-.03*(i%2);M.meche([e(g,.86,-.003),e(g+f*8,.74,.038),e(g+f*20,.62,.070),[f*(.244-.012*i),y+.01,.27],[f*(.20-.02*i),y+.02*sin(i*2.3),L]],.070,{n:7,K:5,ferme:true,e:.46,racine:.40,vol:.26,pointe:2,fil:.72,chaine:f<0?2:4});yield}
  for(let i=0;i<(M.fin?5:3);i++){const t=mix(-44,44,i/(M.fin?4:2)),x=sin(t*deg9)*.29,y=.115-.05*abs(sin(t*deg9))-.03*(i%2);M.meche([M.lat(t,108,.010),M.lat(t,122,.052),M.lat(t*.98,140,.062),[x*1.06,y-.02,.345],[x*1.04,y-.11,.385+.02*(i%2)]],.078,{n:7,K:5,ferme:true,e:.40,racine:.45,vol:.26,pointe:2,fil:.72,ombre:.74,chaine:x<-.09?2:x>.09?4:3});yield}folles(M,[[-14,.72,-34,8,0],[24,.75,30,8,1],[40,.8,56,-10,2]]);yield}},
 criniere:{nom:'Crinière',*faire(M){const e=cap(M);M.cuir({k:.03,ombre:.38});yield;for(const [c,h] of [[2,214],[3,180],[4,146]])M.chaine(c,[P(h,.02,.36),P(h,-.1,.41),P(h,-.22,.44),pend(h,-.33,.08,.44),pend(h,-.43,.07,.44)]);for(const f of [-1,1])M.chaine(f<0?1:5,[P(f*80,.08,.35),P(f*80,-.04,.4),P(f*78,-.15,.42),pend(f*70,-.25,.05,.4),pend(f*64,-.34,.05,.4)])
  for(let i=0;i<17;i++){const g=62+i*14.75,s=i%2?1:-1,b=g>112&&g<248,y=b?-.42+.07*(i%3):-.3+.05*(i%3),h=b?180+(g-180)*.84:g>180?-(360-g)*.86:g*.86;M.meche([e(g,.12,0),e(g,.46,.07),e(g+3*s,.76,.1),P(g>180?g-360:g,-.09,.395),pend(h,mix(-.12,y,.6),.09,.42),pend(h+5*s,y,.1,.43)],.092,{n:10,ferme:true,e:.42,pointe:2.1,fil:.72,chaine:b?g<163?4:g>197?2:3:g<180?5:1});yield}
  for(let i=0;i<11;i++){const g=i*32.7+16,s=i%2?1:-1;if(abs(((g+540)%360)-180)<34)continue;M.meche([e(g,.03,0),e(g+4*s,.3,.09),e(g+8*s,.58,.13),e(g+11*s,.86,.18),e(g+13*s,1.06,.235)],.1,{n:8,ferme:true,e:.46,pointe:1.8,fil:.74});yield}
  for(let i=0;i<10;i++){const u=-1+(2*i+1)/10,s=u<0?-1:1,g=u*58,q=[0,.024,.010][i%3];M.meche([e(g,.99,.004),e(g*1.03,.91,.040+q*.5),e(g*1.12,.76,.094+q),e(g*1.34+4*s,.66-.05*(i%2),.150+q),e(g*1.60+9*s,.76-.08*(i%3),.205)],.062,{n:7,K:5,ferme:true,e:.5,pointe:1.8,fil:.76,racine:.34,vol:.34});yield}
  for(let i=0;i<5;i++){const u=-1+i/2,s=u<0?-1:1;M.meche([M.lat(u*15,58+8*(i%2),0),M.lat(u*22,64,.10),M.lat(u*44+3*s,74,.170),M.lat(u*66+7*s,82,.215)],.090,{n:7,ferme:true,e:.46,pointe:1.9,fil:.74,racine:.75,vol:.2});yield}folles(M);yield}},
 tonsure:{nom:'Tonsure',*faire(M){const e=cap(M);M.cuir({k:.01,ombre:.6,nu:44,nv:14,d:(g,f)=>ease((f-.4)/.07)});yield;
  const n=M.fin?22:14;for(let i=0;i<n;i++){const g=(i+.5)*360/n;M.meche([e(g,.455,-.004),e(g+2,.53,.008),e(g+3,.65,.019),e(g+3,.79,.014)],M.fin?.052:.076,{n:5,K:5,e:.34,racine:.45,vol:.35,pointe:2.6,fil:.6});yield}
  for(let i=0;i<22;i++){const g=i*360/22,q=.007*(i%2),c=abs(((g+540)%360)-180),a=c<60?1.03:1.05;M.meche([e(g,.49,-.002),e(g+2,.61,.033+q),e(g+3,.84,.043+q),e(g+2,a+.03*(i%2),.018)],.055,{n:6,ferme:true,e:.52,pointe:2.6,fil:.6,racine:.45,vol:.36});yield}}},
 mirase:{nom:'Mi-rasé',*faire(M){const F=M.fin;M.cuir({k:.009,ombre:.85,nu:48,nv:12,d:(g,f,h,q)=>mix(1,.5,ease((ecart(h,q)-14)/5))});yield;M.chaine(1,[P(-84,.06,.31),P(-86,-.08,.32),pend(-74,-.22,.04,.31),pend(-60,-.33,.04,.31),pend(-54,-.44,.04,.31)]);M.chaine(2,[P(226,-.02,.33),P(226,-.14,.34),pend(222,-.26,.05,.34),pend(216,-.36,.05,.35),pend(214,-.46,.05,.35)]);
  doublure(M,178,278,h=>.10-.04*ease((h-252)/24),h=>mix(-.19,-.09,ease((h-246)/26)),(h,y)=>max(M.relief.rayon(h*deg9,Math.atan2(y,.3))*cos(Math.atan2(y,.3))+.016,habit9(h,y,nord)+.012,.27),{nu:11,ombre:.32,chaine:h=>h>244?1:2});yield;
  for(let i=0;i<5;i++){const v=48+i*14.5,h=-79-i*7,q=.007*(i%2),y=-.4+.03*i,c=M.lat(-32,mix(v,90,.2),.074+q),y1=min(.07,c[1]-.06),y2=min(-.1,y1-.12);M.meche(onde([M.lat(15,v,-.002),M.lat(-4,v+1,.066+q),c,P(h,y1,.325+q),P(h,y2,.33+q),pend(h*.9,-.25,.045+q,.32),pend(h*.76,y,.05+q,.32)],.016,i),.07,{n:12,ferme:true,e:.44,chaine:1,racine:.7,vol:.16,pointe:2.4,fil:.7});yield}
  const m=F?6:4;for(let i=0;i<m;i++){const u=i/(m-1),h=-mix(119,184,u),q=.007*(i%2),y=mix(-.315,-.225,u)-.016*(i%2),a=M.lat(15,mix(106,150,u),-.003),b=M.peau(h,mix(20,10,u),.066+q);M.meche([...arc(M,a,b,w=>(mix(.068,.052,u)+q)*min(1,w*mix(2.6,1.5,u))-.003,3),P(h,.0,.322+q),P(h,-.11,.33+q),pend(mix(h,-180,.08),mix(-.20,-.17,u),.05+q,.32),pend(mix(h,-180,.16),y,.05+q,.32)],F?.070:.098,{n:12,ferme:true,e:.44,chaine:2,racine:.40,vol:.2,pointe:2.4,fil:.7});yield}folles(M,[[-14,.72,-34,2,0],[-20,.75,-22,6,1],[-4,.7,-10,-2,2]]);yield}},
 eclair:{nom:'Éclair rasé',*faire(M){M.cuir({k:.011,ombre:.92,nu:44,nv:13,motif:1,d:(g,f)=>.96*(1-ease((f-.95)/.06))});yield}},
 vagues:{nom:'Vagues rasées',*faire(M){M.cuir({k:.011,ombre:.92,nu:44,nv:13,motif:2,d:(g,f)=>.96*(1-ease((f-.95)/.06))});yield}},
 mouille:{nom:'Trempé',mouille:.85,*faire(M){const e=cap(M);M.cuir({k:.012,ombre:.4});yield;nuque(M,{n:9,l:.05,k:.016,f:1.14});yield;for(let i=0;i<6;i++){const g=104+i*30;M.meche([e(g,.02,0),e(g+4,.26,.022),e(g+7,.5,.026),e(g+8,.76,.022)],.07,{n:6,e:.4,pointe:1.8});yield}for(let i=0;i<7;i++){const g=(i<4?-1:1)*(62+(i%4)*19);M.meche([e(g*.9,.2,0),e(g,.55,.018),e(g,.88,.017),e(g*1.02,1.1+.06*(i%2),.006)],.058,{n:7,e:.4,pointe:1.7});yield}for(const [g,h,y,l] of [[-44,-58,-16,.045],[-30,-40,6,.05],[-15,-22,20,.05],[-2,-9,9,.044],[10,7,24,.05],[24,27,12,.05],[38,50,-4,.048],[50,62,-20,.04]]){M.meche([e(g*.3,.05,0),e(g*.8,.45,.026),e(g,.8,.026),[...M.peau(mix(g,h,.6),mix(38,y,.45),.02)],[...M.peau(h,y,.01)]],l,{n:9,ferme:true,e:.45,pointe:1.5,fil:.8});yield}}},
 chignonBas:{nom:'Chignon bas',*faire(M){const T9=M.peau(180,-6,.03);M.cuir({k:(g,f)=>.008+.030*(1-ease((f-.80)/.36))*ease((abs(sin(g*deg9))*f*1.5-.05)/.26),ombre:.48});yield;for(const f of [-1,1]){yield* tendre(M,Array.from({length:10},(_,i)=>i<5?[M.lat(f*1.5,47+i*17,0),M.lat(f*24,49+i*17,.05),M.lat(f*48,mix(49+i*17,96,.22),.056),M.peau(f*(82+i*7.5),27-i*2.6,.05),M.peau(f*(118+i*5.6),6+i*.5,.045),T9]:arc(M,M.lat(f*1.5,[128,140,152,163,173][i-5],0),T9,u=>.056*min(1,u*5)-.010*u,5,f*[1.34,.90,.58,.32,.12][i-5])),{racine:.6,n:10});yield}for(const f of [-1,1]){yield* tirer(M,[60,74,88,103,119,136,154].map(g=>M.epi(f*g,1.01,0)),T9,{k:.03,racine:.6});yield}const N=dir9([0,-.1,1]);macaron(M,plus(T9,N,.035),N,.12);yield;pans(M,-.2,{l:.028});yield;folles(M,[[-14,.8,-34,4,0],[18,.8,26,8,1],[52,.85,66,-22,2]],.02);yield}},
 couettes:{nom:'Couettes',*faire(M){M.cuir({k:.014,ombre:.46});yield;for(const f of [-1,1]){const T9=M.peau(f*112,34,.03),N=dir9(M.dehors(T9)),c=f<0?1:5;yield* tirer(M,[...Array.from({length:10},(_,i)=>M.lat(f*1.5,46+i*17,0)),...[172,148,124,100,76,56].map(g=>M.epi(f*g,1.01,0))],T9,{tour:true,k:.022})
   const L=[T9,plus(T9,N,.09),plus(plus(T9,N,.17),[0,-.03,.02]),plus(plus(T9,N,.2),[0,-.15,.03]),plus(plus(T9,N,.15),[f*-.02,-.27,.02])];M.chaine(c,L);gerbe(M,L,u=>.034+.075*sin(PI*min(1,u*1.02+.06))**.8,{n:7,chaine:c,eclate:.7});M.anneau(plus(T9,N,.025),N,.042,.014,{code:7,haut:1.6,chaine:c});yield}for(let i=0;i<5;i++){const u=-1+2*i/4,s=i<2?-1:1;M.meche([M.lat(s*2,60,0),M.lat(u*16+s*3,54,.05),M.epi(u*34+s*4,.9,.05),M.epi(u*42+s*6,1.14-.04*(i%2),.028)],.066,{n:7,ferme:true,e:.45,pointe:2.2,fil:.68});yield}folles(M,[[-14,.8,-34,4,1],[18,.8,26,8,2]],.02);yield}},
 catogan:{nom:'Catogan',*faire(M){const T9=M.peau(180,-20,.03);M.cuir({k:sousTire(),ombre:.5});yield;yield* tires(M,T9,{n:29,k:.026,serre:30});yield;const L=[T9,[0,-.16,.37],pend(180,-.26,.08,.38),pend(180,-.36,.075,.38)];M.chaine(3,L);gerbe(M,L,u=>.036+.034*sin(PI*min(1,u*1.05+.05)),{n:6,chaine:3,seg:7,eclate:.3});yield;const c=plus(T9,[0,-.012,.03]);M.anneau(c,[0,-.6,.8],.045,.014,{code:7,haut:1.8});yield;for(const f of [-1,1]){M.code=7;M.meche([c,plus(c,[f*.07,.035,.02]),plus(c,[f*.1,-.005,.02]),plus(c,[f*.045,-.014,.022])],.022,{n:7,ferme:true,e:.35,ecart:-9,bout:'rond',face:()=>[0,.2,1],large:()=>1,defait:()=>[0,-.02,0,2]});M.meche([c,plus(c,[f*.03,-.06,.03]),plus(c,[f*.045,-.13,.028])],.02,{n:5,ferme:true,e:.3,ecart:-9,bout:'coupe',face:()=>[0,.2,1],large:u=>.6+.5*u,chaine:3});M.code=0;yield}pans(M,-.13,{l:.024,h:70});yield;folles(M,[[-20,.78,-34,4,0],[16,.8,20,10,1],[52,.85,64,-22,2]],.02);yield}},
 mulet:{nom:'Nuque longue',*faire(M){const e=cap(M),pli=g=>g>180?g-360:g;M.cuir({k:(g,f)=>.012+.026*(1-ease((f-.66)/.3)),ombre:.42,nu:26,nv:8});yield;M.chaine(3,[P(180,-.06,.34),P(180,-.15,.36),P(180,-.24,.38),pend(180,-.33,.05,.39),pend(180,-.42,.05,.4)]);
  doublure(M,112,248,()=>.05,h=>mix(-.06,-.23,ease((66-abs(180-h))/30)),(h,y)=>max(M.relief.rayon(h*deg9,Math.atan2(y,.3))*cos(Math.atan2(y,.3))+.018,habit9(h,y,nord)+.012,.285),{nu:12,chaine:()=>3});yield;
  for(let i=0;i<11;i++){const g=100+i*16,h=180+(g-180)*.74,q=.006*(i%2);M.meche([e(g,.34,.032),e(g,.52,.060+q),e(g,.72,.062+q),P(pli(g),-.09,.346+q),P(h,-.2,.368),pend(h,-.35-.05*sin(i*2),.05,.385)],.068,{n:8,K:5,ferme:true,e:.42,pointe:2.2,fil:.74,racine:.75,vol:.2,chaine:3});yield}
  for(let i=0;i<10;i++){const g=102+i*17.4,s=i%2?1:-1;M.meche([e(g,.05,.056),e(g,.32,.096),e(g+2*s,.58,.114),P(pli(g)+4*s,-.05,.384),P(pli(g)+6*s,-.18-.035*(i%3),.400)],.078,{n:7,K:5,ferme:true,e:.42,pointe:1.9,fil:.76,racine:.7,vol:.25,chaine:3});yield}
  for(const f of [-1,1])for(let i=0;i<3;i++){const g=f*(56+i*17);M.meche([M.lat(f*30,74+i*16,.03),e(g*.94,.62,.088),e(g,.84,.070),e(g+f*5,1.06+.05*(i%2),.022)],.072,{n:6,K:5,ferme:true,e:.42,pointe:2.1,fil:.74,racine:.75,vol:.2});yield}
  for(let r=0;r<5;r++){const n=5-(r&1);for(let i=0;i<n;i++){const t=mix(-40,40,(i+(r&1?.5:0))/(5-1)),v=47+r*18.5,q=(r>3?.40:1-.115*r)*(1+.10*(i%2)),w=[7,15,24,33,42][r];M.meche([M.lat(t,v,.006),M.lat(t,v+w*.12,.085*q),M.lat(t*1.04,v+w*.48,.155*q),M.lat(t*1.09,v+w,.195*q)],.082,{n:6,K:5,ferme:true,e:.58,racine:.85,vol:.2,pointe:1.5,fil:.8})}yield}folles(M,[[-14,.72,-30,2,0],[18,.75,12,8,1],[34,.8,46,-4,2]]);yield}},
 cosaque:{nom:'Mèche de guerre',*faire(M){M.cuir({k:.006,ombre:.85,nu:40,nv:12,d:(g,f)=>.34*(1-ease((f-.93)/.08))});yield;const T9=M.peau(0,84,.012),L=[T9,[.03,.37,-.02],[-.11,.37,-.01],[-.25,.25,.01],[-.315,.07,.03],[-.33,-.1,.05],[-.345,-.23,.03]];M.chaine(1,[[-.21,.3,.0],[-.29,.17,.015],[-.32,.04,.035],[-.33,-.09,.05],[-.345,-.23,.03]]);gerbe(M,L,u=>.03+.036*sin(PI*min(1,u+.08))**.7*(1-.3*u),{n:6,chaine:1,seg:11,eclate:.4});yield;M.anneau(plus(T9,[.008,.03,-.01]),[.3,1,-.4],.036,.011,{haut:1.6});yield}},
 feu:{nom:'Crête de feu',teinte:{cheveux:0xffc93a,pointes:0xd8240e},*faire(M){const F=M.fin,r=M.r;
  const loin=(h,q,k)=>{const v=atan2(sin(q*deg9),cos(q*deg9)*cos(h*deg9))/deg9,w=v<-60?v+360:v;return hypot(ecart(h,q),k*max(0,44-w,w-210))}
  M.cuir({k:.007,ombre:.9,nu:38,nv:11,d:(g,f,h,q)=>.95*(1-ease((loin(h,q,1.15)-15)/51)),chaud:(h,q)=>1-ease((loin(h,q,3.2)-10)/32)});yield;
  const flamme=(a,dir,L,l,e,o)=>{const n=F?o.n||8:4,c=langue9(a,dir,L,o),Q=[];for(let i=0;i<=n;i++)Q.push(c(i/n));Q.long=L;M.meche(Q,L*.5,{brut:true,ferme:true,K:F?6:4,code:12,spire:[0,0],e:e/l,groupe:o.grain,large:u=>l*ventre9(u),face:()=>[cos(o.tors||0),0,sin(o.tors||0)],nuit:()=>1,souple:.8*L,defait:(u,p,b)=>[b[0]*.03*u*u,-.02*u*u,b[2]*.03*u*u,Math.floor(o.grain*3)]})}
  const pose=(t,u,k=-.012)=>{const v=mix(40,214,u)*deg9,D=[sin(t*deg9),cos(t*deg9)*sin(v),-cos(t*deg9)*cos(v)];return [surPeau(M,D,k),D]},haut=u=>.20+.21*sin(PI*min(1,.14+u*.88))**.9,monte=(D,x,u,k=.95)=>dir9([x,D[1]+k*ease((u-.22)/.55),D[2]*.9])
  const n=F?10:7;for(let i=0;i<n;i++){const u=(i+.2)/(n-.4),[a,D]=pose((i%2?1:-1)*1.2,u);flamme(a,monte(D,D[0]*.4,u),haut(u)*(1+.12*(i%2)-.06*((i*2)%3)),.62,.34,{couche:mix(.22,.46,u),cote:(i%2?1:-1)*.06,tors:(i%2?1:-1)*.35,grain:r()});yield}
  for(const s of [-1,1])for(let i=0;i<n-1;i++){const u=(i+.8)/(n-.3),[a,D]=pose(s*7.5,u);flamme(a,monte(D,s*.20,u),haut(u)*(.60+.10*((i+(s>0))%2)),.66,.36,{couche:mix(.22,.44,u),cote:s*.10,tors:s*.7,grain:r()});yield}
  if(F)for(const s of [-1,1])for(let i=0;i<8;i++){const u=(i+.5)/8,[a,D]=pose(s*14,u);flamme(a,monte(D,s*.6,u,.7),haut(u)*.36,.72,.40,{couche:mix(.2,.5,u),cote:s*.06,tors:s*1.1,grain:r(),n:6})}
}},
 })
 const lignes9=[[0,-30,-66],[13,-30.5,-65],[24,-31,-62],[36,-25,-58],[52,-19,-52],[70,-11,-46],[86,-1,-38],[100,12,-26]],joue=(M,h,t,k=0)=>{const a=min(100,abs(h));let i=0;while(i<lignes9.length-2&&a>lignes9[i+1][0])i++;const A=lignes9[i],B=lignes9[i+1],f=(a-A[0])/(B[0]-A[0]);return M.peau(h,mix(mix(A[1],B[1],f),mix(A[2],B[2],f),t),k)},levre=(M,x,Y,k=.014)=>{const q=M.C.devant(x,Y,k);return [q[0],q[1]-M.C.y,q[2],k]}
 const naissant=(M,{d=.55,haut=0,bas=1.16,tempe=true,levreHaut=true,mentonSeul=0,mentonNu=0}={})=>{const H9=typeof haut==='function'?haut:()=>haut;const F=M.fin,nu=F?36:18,nv=F?8:4,a0=M.code,first=M.n;M.code=3;M.num=.5
  for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++){const h=mix(-102,102,i/nu),u=H9(h),t=mix(u-.1,bas,j/nv),p=joue(M,h,t,.0045),b=ease((t-u+.1)/.16)*(1-ease((t-bas+.22)/.2))*(1-ease((abs(h)-(tempe?94:78))/8))*(mentonSeul?1-ease((abs(h)-mentonSeul)/9):1)*(mentonNu?ease((abs(h)-mentonNu)/14):1);M.sommet(p,M.dehors(p),[0,-1,0],.5,d*b,.7,[0,0,0,0],[h/180,t*.5-.6,0,0])}
  for(let j=0;j<nv;j++)for(let i=0;i<nu;i++){const A=first+j*(nu+1)+i,B=A+nu+1;M.tri(A,A+1,B);M.tri(A+1,B+1,B)}
  if(levreHaut){const o=M.n,n=F?16:6,m=F?4:2,Y0=min(-.084,M.C.nez.Y-.004);for(let j=0;j<=m;j++)for(let i=0;i<=n;i++){const x=mix(-.118,.118,i/n),w=j/m,Y=mix(Y0,M.C.levre.Y+.004,w)-(1.1+1.5*(1-w))*x*x,p=levre(M,x,Y,.0045);M.sommet(p,M.dehors(p),[0,-1,0],.5,d*(.35+.65*ease(w/.3))*(1-.5*ease((w-.75)/.25))*(1-ease((abs(x)-.07)/.045)),.7,[0,0,0,0],[x*2,Y*3,0,0])}for(let j=0;j<m;j++)for(let i=0;i<n;i++){const A=o+j*(n+1)+i,B=A+n+1;M.tri(A,A+1,B);M.tri(A+1,B+1,B)}}
  M.code=a0}
 const enBarbe=function*(M,f){const a=M.code;M.code=1;yield* f();M.code=a}
 const bacchante=(M,L,l,o={})=>{const C=M.C,bas=max(min(0,(C.nez.Y+.081)*.9),C.levre.Y+.112);for(const f of [-1,1])M.meche(L.map(([x,Y,k],i)=>{const y=Y+bas*(1-ease((x-.07)/.08)),q=x<.013?x-.008:x;return k===undefined?[f*q,y,-.3]:k<0?[f*q,y,k]:levre(M,f*q,y,k)}),l,{n:8,ferme:true,e:.72,racine:.72,vol:.3,pointe:1.5,fil:.8,defait:(u,p,b,N)=>[f*.012*u,-.016*u*u,-.004,1],...o})}
 const niveau9=(M,h,y)=>{const O=M.relief.O;let e=-20;for(let i=0;i<7;i++){const p=M.peau(h,e);if(abs(p[1]-y)<.001)break;e=clamp(e+(y-p[1])/.25/deg9*.9,-84,60)}const p=M.peau(h,e);return p[1]>y+.02?0:hypot(p[0],p[2])},descente=(M,h0,y0,h1,y1,{k=.034,e=.045,n=6,ondes=0,ph=0,jet=0}={})=>{
  const L=[],R9=[];for(let i=0;i<=n;i++){const u=i/n,y=mix(y0,y1,u),h=mix(h0,h1,ease(u*1.15)),rs=niveau9(M,h,y);L.push([h,y]);R9.push(i?max(rs+k*min(1,u*n*.7),y<-.155?habit9(h,y,nord)+e:0)+jet*u*u:rs)}
  for(let t=0;t<3;t++)for(let i=1;i<n;i++)R9[i]=max(R9[i],(R9[i-1]+R9[i+1])/2);return L.map(([h,y],i)=>{const p=P(h,y,R9[i]),o=ondes*sin(ph+i*1.5)*(i/n),g=h*deg9;p[0]+=o*cos(g);p[2]+=o*sin(g);return i?p:[...p,0]})}
 const fond9=(M,bas,{haut=.06,de=94,k=.02,e=.024,vers=h=>h*.94,suit=null}={})=>{const F=M.fin,H9=typeof haut==='function'?haut:()=>haut,nu=F?26:12,nv=F?6:3,o=M.n;M.num=.5;for(let i=0;i<=nu;i++){const h=mix(-de,de,i/nu),L=descente(M,h,joue(M,h,H9(h))[1],vers(h),bas(h),{k,e,n:nv});for(let j=0;j<=nv;j++){const p=L[j],b=1-ease((abs(h)-de+16)/16);M.sommet(p,[p[0],p[1]*.2+.02,p[2]],[0,-1,0],j/nv*.5,(i%2?1:-1)*.8,(.34+.2*j/nv)*(.6+.4*b),suit?[6,M.vif(6,p[0],p[1],p[2],0,0,0)[1],suit(h)*ease(j/nv*1.6),0]:[0,j/nv*2,.12*j/nv,0],[0,0,0,3])}}for(let i=0;i<nu;i++)for(let j=0;j<nv;j++){const A=o+i*(nv+1)+j,B=A+nv+1;M.tri(A,B,A+1);M.tri(A+1,B,B+1)}}
 const fournie=function*(M,{long=.05,l=.06,n=19,serre=0,ondes=0,pointe=1.9,vol=.034,bout='pointe',rangs=2,de=88,forme=h=>cos(h*deg9*.92)**2,desordre=0,milieu=0,e=.04,creux=.8}={}){
  if(long>.12)M.chaine(6,[[0,-.23,-.31],[0,-.25-long*.25,-.345],[0,-.25-long*.5,-.36],[0,-.25-long*.75,-.36],[0,-.25-long,-.355]])
  fond9(M,h=>{const q=forme(h);return max(-.44,mix(-.19,-.235-long*creux,q))},{...milieu?{}:{vers:h=>h*(1-serre*forme(h))*.94},suit:long>.12?h=>ease((forme(h)-.12)/.26):null})
  yield;for(let c=0;c<rangs;c++){const m=n-(c&1);for(let i=0;i<m;i++){const h=mix(-de,de,i/(m-1)),q=forme(h),y0=joue(M,h,c?.0:.3)[1],y1=mix(-.2+.028*c,-.262-long*(c?.84:1),q)-.014*(i%3)*(.4+q)+.05*c*(1-q)*0,w=desordre*sin(i*2.7+c),h1=(milieu?mix(h,(h<0?-1:1)*milieu,.75*q):h*(1-serre*q))+w*16
    M.meche(descente(M,h,y0,h1,y1,{k:vol*(c?1.15:.8)+.007*(i%2),e:e+(c?.022:0)+.006*(i%2),n:y1<-.4?8:6,ondes,ph:i*1.4,jet:abs(w)*.07}),l*.68*(1-.34*abs(h)/90),{n:y1<-.4?10:7,ferme:true,e:.5,K:5,bout:q>.6?bout:'pointe',racine:.3,vol:.42,pointe,fil:.8,chaine:long>.12&&q>.25?6:null,ombre:c?1:.88,souple:1.2,marge:0});if(i%3===2)yield}}}
 const moustachue=(M,k=1)=>bacchante(M,[[.004,-.088,.012],[.045,-.1,.024*k],[.09,-.122,.024*k],[.118,-.156,.018]],.03*k)
 Object.assign(barbes9,{
 non:{nom:'Sans barbe',faire(){}},
 moustache:{nom:'Moustache',*faire(M){yield* enBarbe(M,function*(){bacchante(M,[[.003,-.086,.012],[.044,-.098,.026],[.088,-.116,.026],[.128,-.126,.018]],.034);yield;bacchante(M,[[.012,-.094,.018],[.05,-.112,.03],[.092,-.134,.026]],.024);yield})}},
 bouc:{nom:'Bouc',*faire(M){naissant(M,{d:.4,mentonSeul:30});yield;yield* enBarbe(M,function*(){for(const [h,L] of [[-14,.03],[14,.03],[-8,.07],[8,.07],[0,.105]]){M.meche(descente(M,h,-.168-.009*(h/14)**2,h*.45,-.262-L,{k:.034,e:.05}),.035,{n:9,ferme:true,e:.62,pointe:1.7,marge:0});yield}bacchante(M,[[.003,-.088,.012],[.045,-.1,.02],[.082,-.118,.014]],.021);yield})}},
 pleine:{nom:'Barbe courte',*faire(M){naissant(M,{d:.85});yield;yield* enBarbe(M,function*(){yield* fournie(M,{long:.02,l:.064});yield;moustachue(M);yield})}},
 longue:{nom:'Barbe longue',*faire(M){naissant(M,{d:.85});yield;yield* enBarbe(M,function*(){yield* fournie(M,{long:.25,l:.066,ondes:.012,serre:.3});yield;moustachue(M,1.15);yield})}},
 naissante:{nom:'Trois jours',*faire(M){naissant(M,{d:.62});yield}},
 collier:{nom:'Collier',*faire(M){const haut=h=>.42*ease((abs(h)-7)/36);naissant(M,{d:.7,haut,levreHaut:false});yield;yield* enBarbe(M,function*(){fond9(M,h=>mix(-.19,-.235,cos(h*deg9)**2),{haut:h=>haut(h)+.03});yield;for(let i=0;i<29;i++){const h=mix(-94,94,i/28),q=cos(h*deg9*.9)**2;M.meche(descente(M,h,joue(M,h,haut(h)*.86+.01*(i%3))[1],h*.97,mix(-.2,-.272,q)-.012*(i%3),{k:.03+.007*(i%2),e:.034,n:5}),.031,{n:7,ferme:true,e:.55,K:5,racine:.3,vol:.42,pointe:1.7,marge:0});yield}})}},
 favoris:{nom:'Favoris',*faire(M){naissant(M,{d:.5,levreHaut:false,mentonNu:44});yield;M.code=1;for(const f of [-1,1])for(let r=0;r<2;r++)for(let i=0;i<9;i++){const h=99-i*4.6+r*2,e=15-i*4.4-r*4;M.meche([M.peau(f*h,e,0),M.peau(f*(h-1.5),max(e-8,-28),.022+.008*r),M.peau(f*(h-6),max(e-18,-31),.034+.008*r),M.peau(f*(h-13-2*(i%2)),max(e-28-(i%3)*2,-34-1.5*(i%3)),.02)],.027,{n:7,K:5,ferme:true,e:.6,racine:.35,vol:.4,pointe:1.7});yield}M.code=0}},
 guidon:{nom:'En guidon',*faire(M){yield* enBarbe(M,function*(){bacchante(M,[[.003,-.086,.012],[.05,-.1,.028],[.1,-.118,.03],[.146,-.108,.032],[.174,-.078,.036],[.168,-.046,.036],[.15,-.048,.034]],.033,{n:12,pointe:1.25});yield})}},
 chevron:{nom:'En chevron',*faire(M){const C=M.C,bas=max(min(0,(C.nez.Y+.081)*.9),C.levre.Y+.112),Y=C.levre.Y;
  const rang9=(n,l,k,h)=>{for(let i=0;i<n;i++){const u=-1+2*i/(n-1),a=abs(u),y0=-.078+bas-h-.02*a**1.4,y2=Y-.011-.03*a**1.7-.004*(i%2)+h*.5;M.meche([levre(M,u*.066,y0,.004),levre(M,u*.088,mix(y0,y2,.45)+.004,k*(1-.3*a*a)),levre(M,u*.112,y2,k*(.62-.22*a))],l*(1-.12*a),{n:5,K:5,ferme:true,e:.72,racine:.72,vol:.35,pointe:2.6,fil:.62,souple:.5,defait:(q,p,b,N)=>[u*.014*q,-.012*q*q,-.004,1]})}}
  yield* enBarbe(M,function*(){rang9(15,.0165,.022,.006);rang9(14,.018,.034,-.002)})}},
 tombante:{nom:'Tombante',*faire(M){yield* enBarbe(M,function*(){M.chaine(6,[[0,-.13,-.27],[0,-.19,-.29],[0,-.25,-.32],[0,-.31,-.34],[0,-.37,-.345]]);bacchante(M,[[.003,-.086,.012],[.046,-.098,.026],[.082,-.122,.028],[.1,-.17,-.298],[.103,-.235,-.318],[.097,-.305,-.338],[.088,-.38,-.346]],.028,{n:12,chaine:6,pointe:2.4});yield})}},
 mouche:{nom:'Mouche',*faire(M){yield* enBarbe(M,function*(){for(const [h,L] of [[-5,.0],[5,.0],[0,.028]]){M.meche(descente(M,h,-.168,h*.4,-.212-L,{k:.026,e:.02,n:4}),.024,{n:6,ferme:true,e:.7,souple:.4,marge:0});yield}})}},
 royale:{nom:'À la royale',*faire(M){yield* enBarbe(M,function*(){bacchante(M,[[.003,-.088,.012],[.046,-.1,.022],[.092,-.108,.026],[.132,-.088,.028],[.146,-.062,.026]],.024,{n:10});yield;for(const [h,L] of [[-8,.03],[8,.03],[0,.1]]){M.meche(descente(M,h,-.172,h*.3,-.262-L,{k:.03,e:.045}),.03,{n:9,ferme:true,e:.7,pointe:1.6,marge:0});yield}})}},
 carree:{nom:'Barbe carrée',*faire(M){naissant(M,{d:.85});yield;yield* enBarbe(M,function*(){yield* fournie(M,{long:.13,l:.064,bout:'coupe',forme:h=>1-ease((abs(h)-30)/38),vol:.042});yield;moustachue(M,1.2);yield})}},
 pointue:{nom:'Barbe en pointe',*faire(M){naissant(M,{d:.85});yield;yield* enBarbe(M,function*(){yield* fournie(M,{long:.29,l:.06,serre:.9,forme:h=>cos(h*deg9)**3,pointe:2.1});yield;moustachue(M);yield})}},
 fourchue:{nom:'Barbe fourchue',*faire(M){naissant(M,{d:.85});yield;yield* enBarbe(M,function*(){yield* fournie(M,{long:.26,l:.058,milieu:18,forme:h=>exp9((abs(h)-22)/26),pointe:2});yield;moustachue(M,1.15);yield})}},
 tressee:{nom:'Barbe tressée',*faire(M){naissant(M,{d:.85});yield;yield* enBarbe(M,function*(){yield* fournie(M,{long:.03,l:.06});yield;const L=[[0,-.2,-.262],P(0,-.31,.38),P(0,-.42,.375),P(0,-.53,.37),P(0,-.62,.36)];M.chaine(6,L);M.natte(L,.058,{tours:7,chaine:6,serre:.5,pas:3});yield;M.anneau(L[4],[0,-1,0],.032,.01,{haut:1.8,chaine:6});yield;M.anneau(P(0,-.315,.366),[0,-1,-.1],.052,.011,{haut:1.5,chaine:6});yield;moustachue(M,1.1);yield})}},
 perlee:{nom:'Barbe à perles',*faire(M){naissant(M,{d:.85});yield;yield* enBarbe(M,function*(){yield* fournie(M,{long:.09,l:.06,serre:.15});yield;for(const [h,y,n] of [[-21,-.43,3],[0,-.5,4],[21,-.43,3]]){const L=[joue(M,h,.7,.05),P(h,-.29,.375),P(h*.95,mix(-.29,y,.5),.385),P(h*.9,y,.375)];M.meche(L,.024,{n:9,ferme:true,e:1,bout:'rond',code:10,motif:12,chaine:6,ecart:-9,large:u=>1-.25*u});for(let k=0;k<n;k++){const u=.98-k*.13,x=u*3,i=min(2,Math.floor(x)),f=x-i,p=[0,1,2].map(j=>mix(L[i][j],L[i+1][j],f));M.boule(p,.031-.002*k,{code:k%2?6:9,chaine:6,n:8})}yield}moustachue(M,1.1);yield})}},
 jumelles:{nom:'Deux tresses',*faire(M){naissant(M,{d:.85});yield;yield* enBarbe(M,function*(){yield* fournie(M,{long:.03,l:.064,n:15});yield;for(const f of [-1,1]){const L=[P(f*13,-.2,.262),P(f*16,-.32,.38),P(f*18,-.43,.375),P(f*18,-.54,.365)];if(f<0)M.chaine(6,[[0,-.235,-.33],[0,-.31,-.36],[0,-.39,-.365],[0,-.47,-.36],[0,-.54,-.355]]);M.natte(L,.044,{tours:7,chaine:6,serre:.45,pas:3,K:5});M.anneau(L[3],[0,-1,0],.027,.009,{haut:1.8,chaine:6});yield}moustachue(M,1.1);yield})}},
 fleuve:{nom:'Barbe fleuve',*faire(M){naissant(M,{d:.85});yield;yield* enBarbe(M,function*(){yield* fournie(M,{long:.44,l:.078,ondes:.02,serre:.16,vol:.042,n:16,forme:h=>1-ease((abs(h)-22)/52)});yield;moustachue(M,1.1);yield;bacchante(M,[[.028,-.1,.014],[.07,-.114,.034],[.106,-.158,-.288],[.121,-.228,-.33],[.112,-.32,-.362],[.094,-.42,-.372]],.03,{n:14,chaine:6,pointe:2.2,K:6});yield})}},
 broussaille:{nom:'En broussaille',*faire(M){naissant(M,{d:.9});yield;yield* enBarbe(M,function*(){yield* fournie(M,{long:.12,l:.064,desordre:.9,vol:.046,pointe:1.5,n:13,de:92,rangs:3,creux:.35});yield;bacchante(M,[[.003,-.086,.012],[.046,-.104,.032],[.1,-.13,.036],[.15,-.15,.03]],.036);yield;bacchante(M,[[.012,-.096,.02],[.05,-.12,.034],[.086,-.156,.026]],.026);yield})}}
 })
 const tour9=(h,av=36,ar=4)=>mix(av,ar,(1-cos(h*deg9))/2),rases9=new Set(['nu','chauve','tonsure','ras','eclair','vagues']),libre=(M,L=[4,2,5,1,3])=>L.find(c=>!M.chaines[c])??null
 const serrer=(M,l,k,av,ar)=>{const [m0,m1]=M.masse13||[0,0];for(let i=0;i<M.cheveux;i++){const b=i*4,code=i>=m0&&i<m1?0:M.Q[b+3];
  if(code===2||code>5&&code<10)continue;const a=i*3,[h,e,d]=M.vers([M.P[a],M.P[a+1],M.P[a+2]]),s=abs(e/deg9-tour9(h/deg9,av,ar))*.0052-l,bas=code===4&&e/deg9<tour9(h/deg9,av,ar);if(s>.14&&code!==4)continue;const f=bas?0:ease(s/.12),r=M.relief.rayon(h,e),m=min(r+k-.007+max(0,s)*(bas?.12:1.5),r+(d-r)*mix(min(1,(k-.008)/.085),1,f)),O=M.relief.O,gonfle=code===4&&!bas&&s>0?.085*ease(s/.075)*(1-ease((s-.1)/.32)):0,n=min(d,m)+gonfle;
  if(abs(n-d)>1e-5)for(let q=0;q<3;q++)M.P[a+q]=O[q]+(M.P[a+q]-O[q])*n/d;M.V[b+2]*=f;M.V[b+3]*=f;if(hypot(M.H[b],M.H[b+1],M.H[b+2])<.07)for(let q=0;q<3;q++)M.H[b+q]*=f}}
 const ceindre=(M,l,k,{av,ar,n=46,code=7,plis=.0025}={})=>{const F=M.fin,T9=F?[[-1,-.013],[-.86,.001],[-.3,.007],[.3,.008],[.86,.002],[1,-.013]]:[[-1,-.01],[0,.007],[1,-.01]],K=T9.length,first=M.n,a0=M.code;n=F?n:20;M.code=code;M.num=.5
  for(let i=0;i<=n;i++){const h=360*i/n-180,e=tour9(h,av,ar),at=(g,j)=>M.peau(g,tour9(g,av,ar)+T9[j][0]*l/.0052,k+T9[j][1]+plis*sin(g*.19+j*1.7)*(abs(T9[j][0])<.95?1:0));for(let j=0;j<K;j++){const p=at(h,j),q=at(h+4,j),N=dir9(M.dehors(p)),w=T9[j][0];M.sommet(p,[N[0],N[1]+w*abs(w)*.9,N[2]],dir9(plus(q,p,-1)),i/n*22,w,1-.35*w**6,[0,0,0,0],null)}}
  for(let i=0;i<n;i++)for(let j=0;j<K-1;j++){const A=first+i*K+j;M.tri(A,A+1,A+K);M.tri(A+1,A+K+1,A+K)}M.code=a0}
 const pendants=(M,h,e,k,L,o={})=>{const c=M.peau(h,e,k),N=dir9(M.dehors(c)),ch=o.chaine===undefined?libre(M,h>0?[4,5,2,3,1]:[2,1,4,3,5]):o.chaine,bas=(dh,y)=>pend(h+dh,y,.05,hypot(c[0],c[2])+.02),y0=c[1],lg=max(...L.map(q=>q[1])),axe=u=>u<.2?plus(c,N,.03*u/.2):bas(0,y0-lg*(u-.2)/.8);if(ch!==null)M.chaine(ch,[0,.25,.5,.75,1].map(axe));for(const [dh,g,l] of L)M.meche([plus(c,N,.006),plus(plus(c,N,.034),[0,-.02,0]),bas(dh*.6,y0-g*.5),bas(dh,y0-g)],l,{n:7,ferme:true,e:o.e||.22,ecart:-9,bout:'coupe',code:7,chaine:ch,large:o.large||(u=>.62+.5*u),souple:1.5,defait:()=>[0,0,0,3]});return [c,N,ch,bas,y0]}
 const tempes=(M,f,g,y,fn)=>{const L=[M.epi(f*g,.74,.02),M.epi(f*(g+6),.97,.056),P(f*(g+4),-.03,.336),P(f*(g+2),mix(-.05,y,.5),.342),pend(f*(g-6),y,.05,.33)],c=M.chaines[f<0?1:5]?f<0?1:5:(M.chaine(f<0?1:5,L),f<0?1:5);M.code=0;M.natte(L,.021,{tours:6,chaine:c,serre:.25,pas:3,K:4,bout:false});M.meche([L[4],plus(L[4],[0,-.03,-.004]),plus(L[4],[f*.004,-.065,0])],.017,{n:4,ferme:true,e:.9,K:5,ecart:-9,chaine:c,racine:.8});fn(u=>{const x=u*4,i=min(3,Math.floor(x));return [0,1,2].map(j=>mix(L[i][j],L[i+1][j],x-i))},c)}
 const cercler=(M,c,t,serre=.8,ep=.01)=>{const R9=M.chaines[c],i=min(3,Math.floor(t)),A=R9[i],B=R9[i+1],o=[0,1,2].map(j=>mix(A[j],B[j],t-i)),ax=dir9(plus(B,A,-1));let r=0;const pr=[];for(let q=0;q<M.cheveux;q++){if(M.V[q*4]!==c)continue;const d=plus([M.P[q*3],M.P[q*3+1],M.P[q*3+2]],o,-1),s=d[0]*ax[0]+d[1]*ax[1]+d[2]*ax[2];if(abs(s)>.06)continue;const n=hypot(d[0]-ax[0]*s,d[1]-ax[1]*s,d[2]-ax[2]*s);if(n>.15)continue;pr.push([q,s,n]);if(abs(s)<.022)r=max(r,n)}if(r<.008)return;const R0=max(.02,r*serre);for(const [q,s,n] of pr){const m=R0-.004+max(0,abs(s)-.014)*1.5;if(n>m)for(let j=0;j<3;j++){const x=M.P[q*3+j]-o[j]-ax[j]*s;M.P[q*3+j]=o[j]+ax[j]*s+x*m/n}}M.anneau(o,ax,R0+.002,ep,{haut:1.9,chaine:c,n:12})}
 const queues9={natte:[3],tresses:[1,5],queue:[3],queueHaute:[3],catogan:[3],couettes:[1,5],cosaque:[1]}
 const feuille=(M,c,N,d,L,l,code)=>{const a0=M.code,b=dir9([d[1]*N[2]-d[2]*N[1],d[2]*N[0]-d[0]*N[2],d[0]*N[1]-d[1]*N[0]]),o=M.n;M.code=code;M.num=M.r();const S=(p,n,u,x)=>M.sommet(p,n,d,u,x,.75+.25*u,[0,0,0,0],null);S(c,N,0,0);S(plus(plus(plus(c,d,L*.45),b,l),N,L*.16),plus(N,b,.5),.5,1);S(plus(plus(c,d,L*.5),N,L*.07),N,.5,0);S(plus(plus(plus(c,d,L*.45),b,-l),N,L*.16),plus(N,b,-.5),.5,-1);S(plus(plus(c,d,L),N,L*.2),plus(N,d,.4),1,0);M.tri(o,o+1,o+2);M.tri(o,o+2,o+3);M.tri(o+1,o+4,o+2);M.tri(o+2,o+4,o+3);M.code=a0}
 Object.assign(postiches10,{
 non:{nom:'Aucune',faire(){}},
 bandeau:{nom:'Bandeau',teinte:0xa82a2a,faire(M){const k=M.cheveux&&!M.ras9?.034:.016;serrer(M,.034,k);ceindre(M,.034,k);const h=154,e=tour9(h);pendants(M,h,e,k+.008,[[-7,.2,.026],[9,.26,.028]]);M.boule(M.peau(h,e,k+.016),.026,{code:7,n:8,ry:.03,rz:.026})}},
 cordon:{nom:'Cordon',teinte:0x6a4026,faire(M){const k=M.ras9?.012:.03,n=M.fin?66:30;serrer(M,.008,k);for(const s of [0,PI]){const L=[];for(let i=0;i<=n;i++){const h=360*i/n-180,a=i/n*tau*11+s;L.push(M.peau(h,tour9(h)+1.35*sin(a),k+.006*cos(a)))}M.tube(L,.0082,{K:5,code:7,boucle:true,face:p=>M.dehors(p)})}
  const f=M.peau(0,tour9(0),k+.006),N=dir9(M.dehors(f));M.boule(f,.021,{code:6,n:10,rz:.012,ry:.021});M.boule(plus(f,N,.008),.009,{code:9,n:7});const [c,,ch,bas,y0]=pendants(M,-84,tour9(-84),k+.006,[[-4,.2,.0062],[4,.25,.0062]],{e:.9,large:()=>1,chaine:M.chaines[1]?1:undefined});M.boule(plus(c,dir9(M.dehors(c)),.006),.016,{code:7,n:7});for(const [dh,g] of [[-4,.2],[4,.25]])for(let i=0;i<3;i++)M.boule(bas(dh,y0-g+.012+i*.029),.0145-.001*i,{code:i%2?6:9,n:7,chaine:ch})}},
 perles:{nom:'Perles',teinte:0x7a5a3a,faire(M){if(M.ras9){const k=.014,n=30;for(let i=0;i<n;i++){const h=i*360/n;M.boule(M.peau(h,tour9(h),k),i%5?.0145:.02,{code:i%5?9:6,n:7})}return}for(const [f,g,y] of [[-1,54,-.2],[-1,72,-.25],[1,60,-.22]])tempes(M,f,g,y,(at,c)=>{for(let i=0;i<4;i++)M.boule(at(.98-i*.115),.0205-.0012*i,{code:i%2?6:9,n:7,chaine:c})})}},
 plume:{nom:'Plume',teinte:0x3a6fb0,faire(M){const k=M.ras9?.014:.045,c=M.peau(106,12,k),une=(L,l)=>{const Q=L.map(q=>plus(c,q));M.meche(Q,l,{n:14,ferme:true,e:.13,ecart:-9,code:8,face:()=>[1,.12,.25],large:u=>(.16+.84*ease((u-.1)/.22))*(1-max(0,(u-.55)/.45)**2.2)**.6*(1-.2*(sin(u*47)>.55?1:0)),bout:'pointe',racine:1,souple:1.6,defait:(u)=>[.02*u,-.05*u*u,.02*u,1]});M.tube(M.chemin(Q,M.fin?9:4,-9).map(p=>[p[0]+.004,p[1],p[2]]),u=>.0052*(1-.75*u),{K:4,code:9})}
  une([[0,-.05,-.02],[.04,.1,.015],[.07,.26,.075],[.05,.42,.2]],.052);une([[.006,-.05,-.01],[.045,.05,.06],[.075,.15,.16],[.07,.22,.29]],.041);const N=dir9(M.dehors(c));for(let i=0;i<3;i++)M.anneau(plus(c,[.004,-.018+i*.013,-.006+i*.006]),[0,1,.4],.017,.0062,{code:i===1?6:7,n:9,K:4})}},
 anneaux:{nom:'Anneaux',teinte:0x7a5a3a,faire(M,v){const Q=queues9[v.coupe];if(M.ras9){ceindre(M,.013,.012,{code:6,plis:0});return}if(Q){for(const c of Q)for(const t of v.coupe==='catogan'?[1.7]:[1,2,3])cercler(M,c,t,v.coupe==='natte'||v.coupe==='tresses'?.86:.62,.0105);return}for(const [f,g,y] of [[-1,56,-.22],[1,56,-.22],[-1,74,-.26]])tempes(M,f,g,y,(at,c)=>{for(const u of [.36,.62,.88]){const p=at(u),q=at(u+.05);M.anneau(p,plus(q,p,-1),.0225-.003*u,.0072,{haut:2,chaine:c,n:9,K:4})}})}},
 fleurs:{nom:'Fleurs',teinte:0xe8a0b8,faire(M){const k=M.ras9?.014:.036,F=M.fin,n=11;serrer(M,.02,k);for(let i=0;i<n;i++){const h=mix(-128,128,i/(n-1)),e=tour9(h)+3*(i%2),c=M.peau(h,e,k+.008),N=dir9(M.dehors(c)),S=dir9([-N[2],0,N[0]]),U=[N[1]*S[2]-N[2]*S[1],N[2]*S[0]-N[0]*S[2],N[0]*S[1]-N[1]*S[0]],r=i%2?.034:.044;for(let q=0;q<5;q++){const a=q/5*tau+i,d=[0,1,2].map(j=>S[j]*cos(a)+U[j]*sin(a));feuille(M,plus(c,N,.004),N,d,r,r*.56,7)}M.boule(plus(c,N,.012),r*.27,{code:6,n:6});if(F)for(const s of [-1,1]){const d=dir9(plus(S,U,s*.5));feuille(M,plus(c,d,r*.5),N,[d[0]*s,d[1]*s,d[2]*s],.05,.013,11)}}}},
 laurier:{nom:'Laurier',teinte:0x5a8a3a,faire(M){const k=M.ras9?.014:.036,n=M.fin?15:9;serrer(M,.02,k);for(const f of [-1,1])for(let i=0;i<n;i++){const h=f*mix(172,12,i/(n-1)),e=tour9(h)+1,c=M.peau(h,e,k+.004),N=dir9(M.dehors(c)),t=dir9(plus(M.peau(h-f*4,tour9(h-f*4)+1,k+.004),c,-1));for(const s of [-1,1])feuille(M,c,plus(N,[0,s*.25,0]),dir9(plus(t,[0,1,0],s*.62)),.082,.0185,6)}M.boule(M.peau(180,tour9(180),k+.01),.022,{code:6,n:8})}}
 })
 let creux9=[0,0];const plusBas=(h,y)=>y-(abs(((h+540)%360)-180)>90?creux9[0]:creux9[1])*clamp(1-(-.36-y)/.4),bord9=(h,y,r)=>P(h,plusBas(h,y),r),sous=(h,y,e,m)=>pend(h,plusBas(h,y),e,m),dessous=h=>[P(h,-.2,.24),bord9(h,-.35,.325)]
 const nappe=(M,y,{l=.062,n=9,ondes=.012,de=136,a=224,serre=.8}={})=>{const vers=(h,k)=>180+(h-180)*mix(1,serre,k);for(const [c,h] of [[2,214],[3,180],[4,146]])M.chaine(c,[P(h,-.3,.31),...[.25,.5,.75,1].map(k=>sous(vers(h,k),mix(-.33,y,k),.06,.36))]);for(let i=0;i<n;i++){const h=mix(de,a,i/(n-1)),q=.012*(i%2),b=y+.05*sin(i*2.3);M.meche(onde([...dessous(h),sous(vers(h,.35),mix(-.36,b,.33),.055+q,.36),sous(vers(h,.7),mix(-.36,b,.66),.06+q,.36),sous(vers(h,1),b,.055+q,.36)],ondes,i),l,{n:11,ferme:true,e:.42,chaine:h<163?4:h>197?2:3,vol:.12,racine:.7,pointe:2.4,fil:.7,ecart:-9})}}
 const pendue=(M,c,h,y,r9,o)=>{const L=[...dessous(h),sous(h,-.47,r9+.02,.36),sous(h-2,mix(-.47,y,.4),r9+.025,.36),sous(h+2,mix(-.47,y,.75),r9+.02,.36),sous(h,y,r9+.012,.36)];M.chaine(c,[P(h,-.32,.32),...L.slice(2)]);return L}
 const lien=(M,L,c,r9,ep=.011)=>{const n=L.length-1;M.anneau(L[n],plus(L[n],L[n-1],-1),r9,ep,{code:7,haut:1.8,chaine:c})}
 const queue9=(M,c,h,y,r9)=>{const L=pendue(M,c,h,y,r9);gerbe(M,L,u=>.018+r9*ease((u-.14)/.24)*sin(PI*min(1,u*.9+.16))**.8*(1-.3*u),{n:8,chaine:c,seg:10,eclate:.7,tourne:.7})}
 const sorties9={
 natte(M){const L=pendue(M,3,180,-.9,.062);M.natte(L,.062,{tours:11,chaine:3,serre:.42,pas:3});lien(M,L,3,.033)},
 tresses(M){for(const [c,h] of [[2,212],[4,148]]){const L=pendue(M,c,h,-.78,.05);M.natte(L,.05,{tours:9,chaine:c,serre:.4,pas:3});lien(M,L,c,.029,.009)}},
 queue(M){queue9(M,3,180,-.86,.09)},queueHaute(M){queue9(M,3,180,-.86,.08)},catogan(M){queue9(M,3,180,-.6,.055)},couettes(M){for(const [c,h] of [[2,216],[4,144]])queue9(M,c,h,-.66,.06)},
 long(M){nappe(M,-.76)},ondule(M){nappe(M,-.6,{ondes:.036,l:.07})},criniere(M){nappe(M,-.68,{l:.084,ondes:.02,serre:.86})},vent(M){nappe(M,-.64,{ondes:.02})},mulet(M){nappe(M,-.54,{n:7,de:140,a:220})},arriere(M){nappe(M,-.5,{n:5,de:152,a:208,l:.055})},mirase(M){nappe(M,-.66,{n:6,de:172,a:226})},
 locks(M){for(const [c,h] of [[2,214],[3,180],[4,146]])M.chaine(c,[P(h,-.3,.31),...[.25,.5,.75,1].map(k=>sous(180+(h-180)*(1-.2*k),mix(-.33,-.68,k),.06,.36))]);for(let i=0;i<11;i++){const h=mix(134,226,i/10),y=-.62-.09*((i*5)%7)/7,q=.018*(i%2);M.meche([...dessous(h),sous(180+(h-180)*.9,-.48,.045+q,.36),sous(180+(h-180)*.8,y,.05+q,.36)],.028,{n:10,ferme:true,e:1,bout:'rond',code:10,motif:15,chaine:h<163?4:h>197?2:3,ecart:-9,racine:.9,large:u=>(1+.12*sin(u*31+i))*sqrt(max(0,1-max(0,(u-.93)/.07)**2))})}},
 plaquees(M){M.chaine(3,[P(180,-.3,.31),...[.25,.5,.75,1].map(k=>sous(180,mix(-.33,-.6,k),.06,.36))]);for(let i=0;i<5;i++){const h=150+i*15,y=-.52-.05*(i%2);M.meche([...dessous(h),sous(h,-.45,.05,.36),sous(h,y,.05,.36)],.026,{n:9,ferme:true,e:.9,bout:'rond',code:5,motif:9,chaine:3,ecart:-9,large:u=>(1-.35*u)*sqrt(max(0,1-max(0,(u-.93)/.07)**2))});const p=sous(h,y,.05,.36);M.boule([p[0],p[1]+.012,p[2]],.022,{chaine:3,code:i%2?6:9,n:7})}},
 anglaises(M){for(const [c,h] of [[2,214],[3,180],[4,146]])M.chaine(c,[P(h,-.3,.31),...[.25,.5,.75,1].map(k=>sous(h,mix(-.33,-.62,k),.06,.36))]);for(let i=0;i<7;i++){const h=mix(133,227,i/6),y=-.59-.045*(i%2);anglaise(M,[P(h,-.16,.17),P(h,-.2,.2)],[P(h,-.24,.232),bord9(h,-.345,.318),sous(h,-.45,.05,.36),sous(h,y,.046,.36)],.031,{l:.046,tours:(-y-.24)/.1,sens:h>180?1:-1,chaine:h<163?4:h>197?2:3,ecart:-9})}}
 }
 const devant=(M,y,n,l,o={})=>{M.chaine(6,[P(0,-.3,.3),...[.25,.5,.75,1].map(k=>sous(0,mix(-.35,y,k),.05,.36))]);for(let i=0;i<n;i++){const u=n>1?-1+2*i/(n-1):0,h=u*(o.large||34),b=mix(y,-.42,abs(u)**1.6*(o.rond??.7)),v=o.fourche?(u<0?-1:1)*o.fourche:h*(1-(o.serre||.3)),q=.012*(i%2);M.meche(onde([P(h*.8,-.22,.22),bord9(h,-.36,.33),sous(mix(h,v,.4),mix(-.38,b,.4),.045+q,.36),sous(mix(h,v,.8),mix(-.38,b,.75),.05+q,.36),sous(v,b,.045+q,.35)],o.ondes||0,i),l,{n:9,ferme:true,e:.5,chaine:6,vol:.12,racine:.75,pointe:1.9,fil:.72,ecart:-9})}}
 const sortiesB9={
 longue(M){devant(M,-.56,7,.052,{ondes:.01})},fleuve(M){devant(M,-.76,8,.062,{ondes:.018,rond:.55})},pointue(M){devant(M,-.6,6,.048,{serre:.95,rond:.9})},fourchue(M){devant(M,-.58,6,.046,{fourche:15,rond:0})},
 tressee(M){const L=[P(0,-.22,.22),bord9(0,-.36,.335),sous(0,-.47,.06,.36),sous(0,-.6,.06,.36),sous(0,-.7,.05,.35)];M.chaine(6,[P(0,-.32,.31),...L.slice(2,4),sous(0,-.65,.055,.355),L[4]]);M.natte(L,.056,{tours:8,chaine:6,serre:.45,pas:3});M.anneau(L[4],[0,-1,0],.032,.01,{haut:1.8,chaine:6})},
 jumelles(M){M.chaine(6,[P(0,-.32,.31),...[.25,.5,.75,1].map(k=>sous(0,mix(-.36,-.62,k),.05,.36))]);for(const f of [-1,1]){const L=[P(f*16,-.22,.22),bord9(f*17,-.36,.335),sous(f*18,-.48,.055,.36),sous(f*18,-.62,.045,.35)];M.natte(L,.043,{tours:7,chaine:6,serre:.4,pas:3});M.anneau(L[3],[0,-1,0],.027,.009,{haut:1.8,chaine:6})}},
 perlee(M){M.chaine(6,[P(0,-.32,.31),...[.25,.5,.75,1].map(k=>sous(0,mix(-.36,-.58,k),.05,.36))]);for(const [h,y] of [[-20,-.52],[0,-.58],[20,-.52]]){const L=[P(h,-.22,.22),bord9(h,-.36,.335),sous(h,mix(-.38,y,.5),.05,.36),sous(h*.92,y,.045,.35)];M.meche(L,.024,{n:9,ferme:true,e:1,bout:'rond',code:10,motif:12,chaine:6,ecart:-9,large:u=>1-.25*u});for(let k=0;k<3;k++){const x=(.97-k*.1)*3,i=min(2,Math.floor(x));M.boule([0,1,2].map(j=>mix(L[i][j],L[i+1][j],x-i)),.03-.002*k,{code:k%2?6:9,chaine:6,n:8})}}}
 }
 Perruque.sort=v=>!!(sorties9[v.coupe]||sortiesB9[v.barbe])
 Perruque.sortir=(C,v,fin=true)=>{if(!Perruque.sort(v))return null;const M=new Perruque(C,fin,5,v.habit==='viking');nord=M.nord;creux9=[max(0,-.33-(v.bord?.dos??0)),max(0,-.33-(v.bord?.face??0))].map(k=>min(k,.2));sorties9[v.coupe]?.(M);M.cheveux=M.n;if(sortiesB9[v.barbe]){M.code=1;sortiesB9[v.barbe](M)}M.poils=M.n;return M}
 Perruque.pas=function*(C,v,fin=true,film=false){yield* sonder9(C);const M=new Perruque(C,fin,v.graine||[...(v.coupe||'')].reduce((n,c)=>n*5+c.charCodeAt(0)&255,3),v.nord19||v.habit==='viking'),ici=()=>{nord=M.nord};M.film=film;ici();{const g=coupes9[v.coupe]?.faire(M,v);if(g?.next)for(const _ of g){yield;ici()}}M.cheveux=M.n;yield;ici();M.ras9=rases9.has(v.coupe);{const g=barbes9[v.barbe]?.faire(M,v);if(g?.next)for(const _ of g){yield;ici()}};M.poils=M.n;yield;ici();postiches10[v.parure]?.faire(M,v);return M}
 Perruque.batir=(C,v,fin=true)=>dun9(Perruque.pas(C,v,fin))
}
//@@ minois.js
'use strict'
const minois19=(()=>{
 const {round,floor}=Math,F={on:true,k:1.24,bas:.05,traits:{},patrons:{},parures:{},faits:0},moules=new Map(),masques=new Map(),crins=new Map()
 const garde=(m,k,v,n)=>{m.delete(k);m.set(k,v);while(m.size>n)m.delete(m.keys().next().value);return v}
 const neuf={tete:'ronde',joues:0,menton:0,machoire:0,oreilles:'rondes',nez:'bouton',nezT:0,oeil:'ronds',oeilT:0,oeilX:0,oeilY:0,oeilR:0,cils:'courts',sourcil:'naturels',sourcilT:0,sourcilY:0,bouche:'simple',boucles:'non',coupe:'court',barbe:'non',parure:'non',humeur:'calme',fard:1}
 const parle={m:.034,lh:.0085,lb:.006,la:-.06}
 const FIN=.62,LOIN=.3
 F.est=o=>F.on&&!!F.traits[o.id]
 F.visage=o=>{const q={...F.patrons[F.traits[o.id]?.patron]||{},...F.traits[o.id]},c=q.cheveux??o.hair??hairs[0];return {...neuf,...q,peau:q.peau??o.skin??skins[0],cheveux:c,yeux:q.yeux??o.iris??0x7a4a2a,sourcilC:q.sourcilC??o.brow??mixColor(c,0x140c0a,.3),poilC:q.poilC??o.beardColor??null}}
 function* mouler(v,fin){
  const cle=tetes.gabarit(v).cle+'|'+fin;let b=moules.get(cle);if(b)return garde(moules,cle,b,26)
  const r=yield* tetes.mouler(v,{fin}),M=r.M,n=M.n,my=min(-.14,r.g.np[0]-.076);b={cle,r,n,P:Float32Array.from(M.P),N:Float32Array.from(M.N),Q:Float32Array.from(M.Q),K:Float32Array.from(M.K),I:Uint16Array.from(M.I),J:new Float32Array(n),my};r.M=null
  for(let i=0;i<n;i++)b.J[i]=mines.suitMachoire(b.P[i*3],b.P[i*3+1],b.P[i*3+2],my);F.faits++;return garde(moules,cle,b,26)
 }
 function* grimer(v,b,fin0){
  const fin=fin0>LOIN?1:fin0
  const cle=[b.cle,v.oeil,v.oeilT,v.oeilR,v.humeur,v.sourcil,v.sourcilT,v.sourcilY,v.bouche,v.cils].join('|');let q=masques.get(cle);if(q)return garde(masques,cle,q,26)
  const m=new mines.Masque(b.r,v,{fin}),A=m.A,e={...mines.humeur('calme'),...mines.humeurs[v.humeur]};m.bordPeau(1);yield;m.bordPeau(-1);yield;m.poser(e);const n=A.n,prend=()=>A.P.slice(0,n*3),I=[];for(let i=0;i<A.I.length;i+=3){const g=round(A.Q[A.I[i]*4]);if(fin>.7||g!==2&&g!==3)I.push(A.I[i],A.I[i+1],A.I[i+2])}
  q={n,P:prend(),N:A.N.slice(0,n*3),Q:A.Q.slice(0,n*4),K:A.K.slice(0,n*3),I:Uint16Array.from(I),trou:m.trou.slice(),ouvert:m.ouvert.map(x=>x.slice()),ir:m.o.iris/mines.re,my:m.my};yield
  m.poser({...e,pg:1,pd:1});q.clos=prend();m.poser({...e,...parle});q.dit=prend();q.trou2=m.trou.slice();return garde(masques,cle,q,26)
 }
 const buste=(ample=0)=>[[0,0,0,0,0,0,0,0,0,0],[.10,.10,.10,.10,.10,.10,.10,.10,.10,.10],[.11,.11,.11,.12,.12,.12,.12,.12,.12,.12],[.13,.13,.14,.15,.16,.16,.15,.14,.13,.13],[.15,.16,.18,.21,.23,.23,.21,.18,.16,.15],[.17,.18,.21,.25,.28,.28,.25,.20,.17,.16],[.18,.19,.22,.29,.32,.32,.29,.22,.18,.17],[.18,.19,.22,.30,.34,.34,.30,.21,.18,.17],[.19,.20,.24,.31,.35,.35,.31,.24,.20,.19],[.22,.23,.26,.31,.34,.34,.31,.27,.24,.23]].map((L,i)=>L.map(x=>i?x+ample*(i<3?.5:1):0))
 function* coiffer(v,C,fin){
  const cle=[C.cle,v.coupe,v.barbe,v.parure,v.ample||0,v.graine||0,fin].join('|');let q=crins.get(cle);if(q)return garde(crins,cle,q,30)
  const g=Perruque.pas(C,{coupe:v.coupe,barbe:v.barbe,parure:v.parure,graine:v.graine,nord19:buste(v.ample||0)},fin);let r;while(!(r=g.next()).done)yield;const M=r.value,n=M.n
  q={n,I:M.idx,poils:M.poils,cheveux:M.cheveux};for(const k of ['P','N'])q[k]=M[k].slice(0,n*3);for(const k of ['F','Q'])q[k]=M[k].slice(0,n*4);F.faits++;return garde(crins,cle,q,30)
 }
 const marque=(M,k,g,creux,x,y)=>{const e=k*4;M.G[k]=g;M.E[e]=x;M.E[e+1]=y;M.E[e+2]=0;M.E[e+3]=clamp(creux*.5)}
 const triangles=(M,a,I)=>{const L=M.idx;for(let i=0;i<I.length;i++)L.push(a+I[i])}
 const EC=.32,EX=.08
 function teintes(v){const pe=lin7(v.peau),sa=lin7(teint.sangDe(v.peau)),le=lin7(v.levres??teint.levreDe(v.peau));return {pe,sa,le,leA:v.levres!=null?.92:.9,po:lin7(v.sourcilC),ir:lin7(v.yeux).map(sqrt),fard:v.fard}}
 const chair=(M,T9,rouge,creux,k0,k1,k2)=>{const r=min(1,rouge*.5*T9.fard),w=max(0,creux)**.9;M.r=mix(T9.pe[0],T9.sa[0],r)*k0*mix(.72,1,w);M.g=mix(T9.pe[1],T9.sa[1],r)*k1*mix(.54,1,w);M.b=mix(T9.pe[2],T9.sa[2],r)*k2*mix(.49,1,w)}
 function verserPeau(M,T9,b){
  const a=M.n,{n,P,N,Q,K,J}=b,s=M.s;for(let i=0;i<n;i++){const j=i*3,c=i*4,x=P[j],y=P[j+1],z=P[j+2],bijou=Q[c]>5.5
   if(bijou){M.r=K[j];M.g=K[j+1];M.b=K[j+2]}else chair(M,T9,Q[c+2],Q[c+1],K[j],K[j+1],K[j+2])
   const k=M.vert(x,y+Y7,z,N[j],N[j+1],N[j+2],0,0,0);if(bijou){M.G[k]=0;M.E[k*4+2]=.6;continue}
   const d=J[i]*parle.m*s;marque(M,k,1,Q[c+1],.5-d/EC,.5+.3*d/EC);const av=z<-.08,e=k*3;M.D3[e]=clamp((x+.32)/.64);M.D3[e+1]=clamp((y+.34)/.64);M.D3[e+2]=av?1:0;M.D2[e]=M.D2[e+1]=M.D2[e+2]=0}
  triangles(M,a,b.I)
 }

 function verserMine(M,T9,q,os){
  const {n,P,N,Q,K,clos,dit}=q,s=M.s,lie=M.lie,a=M.n;os('sourcils');const leve=M.lie;M.lie=lie
  for(let i=0;i<n;i++){
   const j=i*3,c=i*4,g=round(Q[c]),x=P[j],y=P[j+1],z=P[j+2],cr=Q[c+1];let k0=K[j],k1=K[j+1],k2=K[j+2],G=0,D=null
   if(g===0){chair(M,T9,Q[c+2],cr,k0,k1,k2);G=4;D=clos}
   else if(g===1){M.r=M.g=M.b=1;if(!layered){const d=hypot(k0,k1),w=d<q.ir*.45?.02:-1;if(w>0)M.r=M.g=M.b=w;else if(d<q.ir){M.r=T9.ir[0]**2;M.g=T9.ir[1]**2;M.b=T9.ir[2]**2}}G=2}
   else if(g===2||g===3){const w=g===3?.45+.55*cr:1;M.r=k0*w;M.g=k1*w;M.b=k2*w;G=5;D=dit}
   else if(g===4){M.r=T9.po[0]*k0;M.g=T9.po[1]*k0;M.b=T9.po[2]*k0}
   else if(g===5){chair(M,T9,Q[c+2],cr,1,1,1);const w=k0*T9.leA;M.r=mix(M.r,T9.le[0],w)*(1-(1-k2)*.86);M.g=mix(M.g,T9.le[1],w)*(1-(1-k2)*.97);M.b=mix(M.b,T9.le[2],w)*(1-(1-k2)*.97);G=5;D=dit}
   else{M.r=k0;M.g=k1;M.b=k2;G=6;D=clos}
   M.lie=g===4?leve:lie;const k=M.vert(x,y+Y7,z,N[j],N[j+1],N[j+2],0,0,0),d=k*3
   if(G===2){marque(M,k,2,1,k0*.5+.5,k1*.5+.5);M.D2[d]=k2>0?1:0;M.D2[d+1]=q.ir;M.D2[d+2]=.5+.5*q.ouvert[k2>0?0:1][0]/mines.re;M.D3[d]=T9.ir[0];M.D3[d+1]=T9.ir[1];M.D3[d+2]=T9.ir[2]}
   else if(D){marque(M,k,G,cr,.5+(D[j+1]-y)*s/EC,.5+(D[j+2]-z)*s/EC);M.D3[d]=.5+(D[j]-x)*s/EX;M.D3[d+1]=M.D3[d+2]=0;M.D2[d]=M.D2[d+1]=M.D2[d+2]=0}
  }
  triangles(M,a,q.I);M.lie=lie
 }
 function verserCrin(M,v,T9,q,b){
  const {n,P,N,F:F9,Q}=q,L=teintesCrin9(v),part=v.meches!=null?.34+.3*(v.partMeches||0):0,a=M.n,s=M.s,tete=M.lie,g=b.r.g,f=b.r.f,ras=new Uint8Array(n);longs5(M);const pend=M.lie;M.lie=tete
  for(let i=0;i<n;i++){
   const j=i*3,c=i*4,code=round(Q[c+3]),u=F9[c+3],om=Q[c+2],num=Q[c+1],id=num-floor(num);let x=P[j],y=P[j+1],z=P[j+2],G=3,cr=om,o=null,w9=null
   if(code===2||code===3){
    const D=clamp(Q[c]),al=.985*D*D*(3-2*D);w9=tetes.pente(f,x,y,z);const pose=f(x,y,z),cache9=pose+.004*(1-ease(D/.16)),e=tetes.etat(g,f,[x-w9[0]*pose,y-w9[1]*pose,z-w9[2]*pose,...w9]);x-=w9[0]*cache9*(D<.16?1:0);y-=w9[1]*cache9*(D<.16?1:0);z-=w9[2]*cache9*(D<.16?1:0);chair(M,T9,e[1],e[0],1,1,1);const A=L[code===2?0:4],B=L[code===2?1:4];M.r=mix(M.r,mix(A.r,B.r,.25)*om,al);M.g=mix(M.g,mix(A.g,B.g,.25)*om,al);M.b=mix(M.b,mix(A.b,B.b,.25)*om,al);if(D<.05)ras[i]=1;G=1;cr=e[0]
   }else if(code>5&&code<10||code===11){o=code===6?L[6]:code===9?L[9]:code===8?null:code===11?L[3]:L[7];if(!o){const w=ease((u-.55)/.4);M.r=mix(L[7].r,L[1].r,w);M.g=mix(L[7].g,L[1].g,w);M.b=mix(L[7].b,L[1].b,w)}else{const w=code===11?.55+.45*u:.5+.5*om;M.r=o.r*w;M.g=o.g*w;M.b=o.b*w}G=0}
   else{
    const poil=code===1,w=ease((u-.05)/.9),A=L[poil?4:0],B=L[poil?5:1];let r=mix(A.r,B.r,w),e=mix(A.g,B.g,w),d=mix(A.b,B.b,w);if(!poil&&id*97%1<part){const m=mix(.72,1,w);r=L[2].r*m;e=L[2].g*m;d=L[2].b*m}
    const t9=1-.34*ease((.2126*r+.7152*e+.0722*d-.4)/.5);M.r=r*t9;M.g=e*t9;M.b=d*t9;G=code===4?7:code===5||code===10?8:3
    if(poil&&v.trempe){const w=abs(x)<.12?0:max(ease((abs(x)-.150)/.016),ease((y+.078)/.02)),[p,q9,z9]=T9.trempe??=[v.trempe>>16&255,v.trempe>>8&255,v.trempe&255].map(k=>(k/255)**2.2);M.r=mix(M.r,p,w);M.g=mix(M.g,q9,w);M.b=mix(M.b,z9,w)}
   }
   M.lie=y<-.10&&code!==1&&code!==3&&!(i>=q.cheveux&&i<q.poils)?pend:tete;const k=M.vert(x,y+Y7,z,w9?w9[0]:N[j],w9?w9[1]:N[j+1],w9?w9[2]:N[j+2],0,0,0),d=k*3;M.D2[d]=M.D2[d+1]=M.D2[d+2]=M.D3[d]=M.D3[d+1]=M.D3[d+2]=0
   if(!G){M.G[k]=0;M.E[k*4+2]=code===6?.6:code===9?.5:0;continue}
   const J=y<-.1?mines.suitMachoire(x,y,z,b.my):0
   if(G===1){const m=J*parle.m*s;marque(M,k,1,cr,.5-m/EC,.5+.3*m/EC);continue}
   marque(M,k,G,cr,Q[c]*.5+.5,u);if(G===7){M.D2[d]=(x+.5);M.D2[d+1]=(y+.5);M.D2[d+2]=(z+.5)}else{M.D2[d]=F9[c]*.5+.5;M.D2[d+1]=F9[c+1]*.5+.5;M.D2[d+2]=F9[c+2]*.5+.5}
   M.D3[d]=code===1||i>=q.cheveux&&i<q.poils?J:0;M.D3[d+1]=id;M.D3[d+2]=floor(num)/32
  }
  const I=q.I,T8=M.idx;for(let i=0;i<I.length;i+=3){if(ras[I[i]]&&ras[I[i+1]]&&ras[I[i+2]])continue;T8.push(a+I[i],a+I[i+1],a+I[i+2])}M.lie=tete
 }
 function presser(q,C,{av=30,co=20,ar=4,k=.028,doux=9,cache=true,bande=0}){
  const O=C.relief9.O,n=q.n,P=q.P=q.P.slice(),dessous=new Uint8Array(n);for(let i=0;i<n;i++){const j=i*3,x=P[j]-O[0],y=P[j+1]-O[1],z=P[j+2]-O[2],d=hypot(x,y,z)||1e-6,h=atan2(x,-z),e=Math.asin(clamp(y/d,-1,1)),c=cos(h),e0=c*c*(c>0?av:ar)+(1-c*c)*co,w=bande?1-(abs(e*180/PI-e0)-bande)/doux:(e*180/PI-e0)/doux;if(w<=0)continue;const r=C.relief9.rayon(h,e),t9=d-r;if(t9>0){const m=mix(d,r+k*(1-Math.exp(-t9/k)),ease(w))/d;P[j]=O[0]+x*m;P[j+1]=O[1]+y*m;P[j+2]=O[2]+z*m}if(w>1.7&&!bande)dessous[i]=1}
  if(cache&&!bande){const I=[];for(let i=0;i<q.I.length;i+=3)if(!(dessous[q.I[i]]&&dessous[q.I[i+1]]&&dessous[q.I[i+2]]))I.push(q.I[i],q.I[i+1],q.I[i+2]);q.I=I}return q
 }
 function details(M,o,v,b){
  if(!M.fin)return;const S=b.r.S,s=v.peau,pose=(x,y,k)=>{const p=S(x,y,k);return [p[0],p[1]+Y7,p[2]]},trait=(L,r,c)=>M.strand(L.map(([x,y])=>pose(x,y,-.0006)),()=>r,c,0,4)
  const n=v.rousseur??o.rousseur;if(n){const r=dice(n),c=mixColor(s,0x8a4420,.48);for(let i=0;i<20;i++){const f=i%2?1:-1,x=f*r(.034,.168),y=-.088+r(-.022,.018)-.10*max(0,abs(x)-.13),p=pose(x,y,.0004),e=r(.0034,.0058);M.ball(p[0],p[1],p[2],e,e,.0016,c,0,4)}}
  if(v.vieux??o.vieux){const c=mixColor(s,0x7a3020,.38);for(const f of [-1,1]){for(const k of [0,1])trait([[f*.176,.012-.022*k],[f*.196,.018-.036*k],[f*.212,.016-.048*k]],.0024,c);trait([[f*.058,-.074],[f*.084,-.108],[f*.088,-.142]],.0026,c)}for(const k of [0,1])trait([[-.07,.176+.026*k],[-.024,.184+.026*k],[.024,.184+.026*k],[.07,.176+.026*k]],.0024,c)}
  for(const [x,y,r,c] of v.taches||[]){const p=pose(x,y,.0016);M.ball(p[0],p[1],p[2],r*1.15,r,.0036,c,0,7);M.ball(p[0]+r*1.2,p[1]-r*.9,p[2]+.001,r*.36,r*.36,.003,c,0,5)}
  if(v.grain){const [x,y]=v.grain,p=pose(x,y,.001);M.ball(p[0],p[1],p[2],.0082,.0082,.004,0x4a221c,0,6)}
 }
 F.tete=function*(M,o,os){
  const v=F.visage(o),fin=M.fin?FIN:LOIN,T9=teintes(v),b=yield* mouler(v,fin);yield;const q=yield* grimer(v,b,fin);yield;const C=craneDe(v);let h=null
  if(v.sous){const cle=[C.cle,v.coupe,v.barbe,v.parure,v.ample||0,v.graine||0,!!M.fin,JSON.stringify(v.sous)].join('|');h=crins.get(cle)||garde(crins,cle,presser({...(yield* coiffer(v,C,!!M.fin))},C,v.sous),30)}else h=yield* coiffer(v,C,!!M.fin)
  yield;os('tete');verserPeau(M,T9,b);verserMine(M,T9,q,os);yield;os('tete');verserCrin(M,v,T9,h,b);yield;os('tete');details(M,o,v,b);M.minois={trou:q.trou,trou2:q.trou2};F.peau=(x,y,e=0)=>b.r.S.z(x,y)-e;F.ici={b,q,C,v}
 }
 const D7=PI/180,sur=(h,e,k=0)=>{const {C}=F.ici,O=C.relief9.O,a=h*D7,b=e*D7,r=C.relief9.rayon(a,b)+k,c=cos(b);return [O[0]+c*sin(a)*r,O[1]+sin(b)*r+Y7,O[2]-c*cos(a)*r]},bordure=(h,av,co,ar)=>{const c=cos(h*D7);return c*c*(c>0?av:ar)+(1-c*c)*co}
 F.sur=sur
 F.tour=(M,c,{av=38,co=24,ar=6,k=.022,r=.016,plat=1.9,l=9,n=40}={})=>{const N=M.fin?n:16,P=[];for(let i=0;i<=N;i++){const h=360*i/N-180;P.push(sur(h,bordure(h,av,co,ar),k))}M.strand(P,()=>r,c,l,M.fin?7:4,{flat:plat,radial:true,brut:true})}
 F.couronne=(M,{n=15,av=36,co=26,ar=16,k=.062,F9=[0xe8483f,0xf6c244,0xffffff,0xb565c9,0xff8a3d,0xf59ab8],g=1}={})=>{const N=M.fin?n:11;for(let i=0;i<N;i++){const h=i*360/N,q=(.050+.013*(i%3))*g,p=sur(h,bordure(h,av,co,ar)+3*(i%2),k);M.at(p[0],p[1],p[2],-h*D7,()=>{for(const s of [-1,1])M.nappe((u,w)=>[s*(.026+.086*w)+(2*u-1)*.026*sin(PI*clamp(w*.9+.08)),.016*w+.018*s,.004-.02*w],M.fin?2:1,M.fin?3:2,i%2?0x5f8f3f:0x7dab49,0,{double:true});const m=M.fin?5:4;for(let j=0;j<m;j++){const e=j*tau/m+i;M.ball(q*.68*sin(e),q*.68*cos(e),-.018,q*.50,q*.50,q*.22,F9[i%F9.length],0,6)}M.ball(0,0,-.034,q*.36,q*.36,q*.30,i%6===1?0x8a4a20:0xf6c244,0,6)},{rx:-.42})}}
 F.charlotte=(M,c,{av=40,co=10,ar=-14,k=.040,bouffe=.075,ruban=null,volant=.040,n=22}={})=>{const pli=u=>.5+.5*sin(u*n*tau),nu=M.fin?n*4:26
  M.nappe((u,v)=>{const h=(u-.5)*360,e=mix(bordure(h,av,co,ar),90,v),t=sin(PI*min(1,v*1.25+.05)),p=sur(h,e,k+bouffe*t*(1-.45*v)+.010*(pli(u)-.5)*(1-v)*(v>.02?1:0));return [...p,.80+.20*pli(u)*(1-v)+.12*v]},nu,M.fin?9:4,c,9,{tour:true,sens:-1,pole2:[0,1,0]})
  M.nappe((u,v)=>{const h=(u-.5)*360,e=bordure(h,av,co,ar)-9*v,p=sur(h,e,k+.006+volant*v*(.55+.45*pli(u)));return [...p,.78+.22*pli(u)]},nu,M.fin?3:1,c,9,{tour:true,double:true})
  if(ruban!==null){F.tour(M,ruban,{av:av+1,co:co+1,ar:ar+1,k:k+.006,r:.0125,plat:1.8});const p=sur(16,av+4,k+.03);noeud5(M,p[0],p[1],p[2],.9,ruban)}}
 F.beret=(M,c,{av=30,co=28,ar=24,k=.020,cote=70,R=.335,bande=null,tire=.055,mou=0}={})=>{const n=M.fin?44:18,a9=cote*D7,X=tire*sin(a9),Z=-tire*cos(a9),haut=sur(0,90)[1]+.012;M.coupe(case7('matiere','feutre'),0,0,(x,y,z,u,v)=>[zig7(u*4),zig7(v*3)])
  const an=[[.13,.99,.0],[.30,1.03,.045],[.52,.86,.092],[.78,.45,.112],[1,0,.118]],rond=(h,q)=>[X*(1.1-q[0]*.3)+R*q[1]*sin(h),haut-.075+q[2]-.055*q[1]*cos(h-a9)*(1-q[0]*.6),Z*(1.1-q[0]*.3)-R*q[1]*cos(h)*.96]
  if(mou){
   const cr=courbe7([[0,.70],[.10,.88],[.20,1.0],[.29,1.035],[.38,1.0],[.55,.82],[.78,.44],[1,0]]),ch=courbe7([[0,-.018],[.10,-.040],[.20,-.032],[.29,.002],[.38,.040],[.55,.082],[.78,.104],[1,.106]]);
   M.nappe((u,v)=>{const h=(u-.5)*tau,H=h/D7,b=sur(H,bordure(H,av,co,ar)+6,k+.014),t=ease(v/.10),w=cr(v),q=rond(h,[v,w,ch(v)+mou*w*w*(.55*sin(h*3+.7)+.45*sin(h*5+2.1))]);return [0,1,2].map(i=>mix(b[i],q[i],t)).concat(v<.29?.66+.28*ease(v/.29):.94+.05*cos(h*7+v*5))},n,M.fin?24:10,c,0,{tour:true,sens:-1,pole2:[0,1,0]});M.coupe()}
  else M.nappe((u,v)=>{const h=(u-.5)*tau,H=h/D7,b=sur(H,bordure(H,av,co,ar)+6,k+.014);if(v<=.13){const t=v/.13,q=rond(h,an[0]);return [0,1,2].map(i=>mix(b[i],q[i],t)).concat(.72+.2*t)}let i=0;while(i<3&&v>an[i+1][0])i++;const t=ease((v-an[i][0])/(an[i+1][0]-an[i][0])),p=rond(h,an[i]),q=rond(h,an[i+1]);return [0,1,2].map(j=>mix(p[j],q[j],t)).concat(.94+.06*cos(h*7+v*5))},n,M.fin?15:7,c,0,{tour:true,sens:-1,pole2:[0,1,0]});M.coupe()
  M.nappe((u,v)=>{const H=(u-.5)*360,e=bordure(H,av,co,ar),p=sur(H,e+mix(-2,7,v),k+.016*sin(PI*clamp(v*.8+.15)));return [...p,.8+.2*v]},n,M.fin?4:2,bande??mixColor(c,0x100806,.28),9,{tour:true,sens:-1,double:true});M.strand([[X*.8,haut+.040,Z*.8],[X*.8+.012,haut+.075,Z*.8]],()=>.012,c,9,5)}
 F.bonnet=(M,c,{av=30,co=27,ar=20,k=.030,bord=0xf6ead0,pompon=null,bouffe=.046,cotes=16}={})=>{const cote=u=>.5+.5*cos(u*cotes*tau),laine=()=>M.coupe(case7('matiere','tricot'),0,0,(x,y,z,u,v)=>[zig7(u*6),zig7(v*2)]),forme=(u,v)=>{const h=(u-.5)*360,p=sur(h,mix(bordure(h,av,co,ar),90,v),k+bouffe*sin(PI*min(1,v*.92+.05))+.006*(cote(u)-.5)*(1-v*v));p[2]+=.058*v*v;p[1]+=.034*v**3;return p};laine()
  M.nappe((u,v)=>[...forme(u,v),.80+.20*cote(u)*(1-v)+.1*v],M.fin?cotes*4:18,M.fin?10:4,c,0,{tour:true,sens:-1,pole2:[0,1,0]});laine()
  M.nappe((u,v)=>{const h=(u-.5)*360,r9=.5+.5*cos(u*26*tau),p=sur(h,bordure(h,av,co,ar)+mix(-5,12,v),k+.002+.030*sin(PI*clamp(v*.94+.03))**.6+.005*(r9-.5));return [...p,.80+.20*r9]},M.fin?104:22,M.fin?6:3,bord,0,{tour:true,sens:-1});M.coupe()
  const q=forme(.5,1);M.nappe((u,v)=>{const a=u*tau,e=(v-.5)*PI,o=sin(a*7+v*11)*sin(v*PI*7+a*2),r=.056*(1+(M.fin?.15:.06)*o);return [q[0]+r*cos(e)*sin(a),q[1]+.040+r*sin(e),q[2]-r*cos(e)*cos(a),.86+.14*o]},M.fin?28:9,M.fin?14:6,pompon??bord,0,{tour:true,sens:-1,pole:[0,-1,0],pole2:[0,1,0]})}
 F.camail=(M,c=0x8f9bb0,{ouvre=64,k=.018,or=0xc99a3c}={})=>{M.lie=(x,y)=>{const w=ease((1.14-y)/.16);return [[OS.tete,1-w],[OS.buste,w]]};M.coupe(case7('matiere','maille'),0,0,(x,y,z)=>[zig7(atan2(x,-z)/tau*6),zig7(y*3.2)],.3);const bas=-60,A=e=>ouvre*(1-ease((-e-20)/34)),P=(u,v)=>{if(v<.66){const e=mix(20,bas,v/.66),a=A(e),h=mix(a,360-a,u);return sur(h,e,k+.010*ease((-e-10)/40))}const t=(v-.66)/.34,h=u*360,p=sur(h,bas,k+.010),r=mix(.17,.292,ease(t*1.05)),q=[r*sin(h*D7),mix(p[1],.925,t),-r*cos(h*D7)*.94+.012],w=ease(t*2.4);return [0,1,2].map(i=>mix(p[i],q[i],w))}
  M.nappe((u,v)=>[...P(u,v),mix(1,.8,ease((v-.55)/.2))],M.fin?40:18,M.fin?20:9,c,0,{});M.coupe();for(const f of [0,1])M.strand(Array.from({length:M.fin?14:7},(_,i)=>P(f,i/(M.fin?13:6)*.60)),()=>.0095,or,0,M.fin?6:4)}
 F.houx=(M,{av=33,co=25,ar=17,k=.040,vert=[0x2f6b35,0x3f8a42],baies=[0xd0262a],pique=.32,L=.105,taille=.0165}={})=>{const N=M.fin?24:14;for(let i=0;i<N;i++){const h=i*360/N,p=sur(h,bordure(h,av,co,ar)+(i%2?3:-2),k);M.at(p[0],p[1],p[2],-h*D7,()=>{const f=i%2?1:-1;M.nappe((u,w)=>{const a=w*PI,W=.034*sin(a)**.8*(1+(M.fin?pique*sin(w*17):0));return [f*(-.02+L*w)+0*u,.010*f+(2*u-1)*W+.02*w,-.012-.016*sin(a)+.010*(2*u-1)**2]},2,M.fin?10:4,vert[i%3?0:1],0,{double:true});if(i%3===0)for(const [x,y] of [[-.016,.012],[.014,.018],[.0,-.012]])M.ball(x,y,-.032,taille,taille,taille,baies[(i/3+(x<0?1:0))%baies.length|0],0,7)},{rx:-.38})}}
 F.face=(M,x,y,defaut=null,dos=false)=>{const P=M.P,I=M.idx;let best=null;for(let k=0;k<I.length;k+=3){const a=I[k]*3,b=I[k+1]*3,c=I[k+2]*3,ax=P[a]-x,bx=P[b]-x,cx=P[c]-x;if(ax>0&&bx>0&&cx>0||ax<0&&bx<0&&cx<0)continue;const ay=P[a+1]-y,by=P[b+1]-y,cy=P[c+1]-y;if(ay>0&&by>0&&cy>0||ay<0&&by<0&&cy<0)continue;const d=(bx-ax)*(cy-ay)-(cx-ax)*(by-ay);if(abs(d)<1e-10)continue;const v=(-ax*(cy-ay)+ay*(cx-ax))/d,w=(ax*(by-ay)-ay*(bx-ax))/d;if(v<-1e-4||w<-1e-4||v+w>1.0001)continue;const z=P[a+2]+(P[b+2]-P[a+2])*v+(P[c+2]-P[a+2])*w;if(best===null||(dos?z>best:z<best))best=z}return best??defaut}
 F.lunettes=(M,c=brass,{r=.074,ep=.0072,bas=0,dz=0,carre=0}={})=>{const {g}=F.ici.b.r,[ox,oY]=g.oeil,y=oY+Y7-bas,z=g.zo-.040-dz;M.brille(.5);for(const f of [-1,1]){const P=[],N=M.fin?26:12;for(let i=0;i<=N;i++){const v=i/N*tau,x=sin(v),Y=cos(v),q=carre?1/Math.pow(abs(x)**(2+carre)+abs(Y)**(2+carre),1/(2+carre)):1;P.push([f*(ox+.004)+r*x*q,y+r*Y*q,z+.055*max(0,f*x*q)**2+.004*x*x])}M.strand(P,()=>ep,c,0,M.fin?6:3,{brut:true});const o=sur(f*92,2,.012);M.strand([[f*(ox+.004+r),y+.012,z+.055],[f*.252,y+.026,-.13],[o[0],o[1]+.012,o[2]]],()=>ep*.82,c,0,4)}M.strand([[-ox-.004+r*.94,y+.018,z+.002],[0,y+.034,z-.012],[ox+.004-r*.94,y+.018,z+.002]],()=>ep*.9,c,0,5);M.brille()}
 F.uniformes=(u,M)=>{const q=M.minois;if(!q)return u;const [,my,w,h,c,co,bi]=q.trou2,z=q.trou;u.uVif19={value:new T.Vector4(0,0,0,0)};u.uTrou19={value:new T.Vector4(my,w,h,c)};u.uBord19={value:new T.Vector4(co,bi,z[3],z[4])};return u}
 F.vivre=(u,P)=>{u.uVif19?.value.set(clamp(P.clin),clamp(P.bouche*1.1),P.gx*.28,P.gy*.2)}
 F.glsl={
  points:`uniform vec4 uVif19;varying vec4 vGe19;
  vec3 mine19(vec3 p){float g=floor(d2.w*255.+.5);vec3 e=vec3((d3.x-.5)*${EX},(et.xy-.5)*${EC});if(g==4.||g==6.)return p+e*uVif19.x;if(g==5.)return p+e*uVif19.y;if(g==1.)return p+vec3(0.,e.yz)*uVif19.y;if(g==3.||g==7.||g==8.)return p+vec3(0.,-1.,.3)*d3.x*uVif19.y*.042;return p;}`,
  suite:`{float g=floor(d2.w*255.+.5);vGe19=vec4(et.xy,g,et.w*2.);if(g>.5){vEt=vec4(0.,0.,0.,1.);vD2=d2.rgb;vD3=d3.rgb;if(g==1.)vD3.y+=(et.x-.5)*uVif19.y*${(EC/(F.k*.64)).toFixed(4)};if(g==3.||g==8.){vec3 f=d2.rgb*2.-1.;vD2=normalize(normalMatrix*vec3(dot(osA.xyz,f),dot(osB.xyz,f),dot(osC.xyz,f))+1e-5);}}}`,
  tete:`uniform vec4 uVif19,uTrou19,uBord19;varying vec4 vGe19;float genre19=0.,creux19=1.,serre19=0.,eclat19=1.,ombre19=1.,frange19=.3,plein19=.12;vec3 rebond19=vec3(.42,.2,.12)*1.24,fil19=vec3(0.),clair19=vec3(0.),lueur19=vec3(0.),relief19=vec3(0.);vec4 brille19=vec4(.026,14.,.014,60.);
  float al19(vec2 p){vec3 q=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
  float bruit19(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(al19(i),al19(i+vec2(1.,0.)),f.x),mix(al19(i+vec2(0.,1.)),al19(i+vec2(1.,1.)),f.x),f.y);}
  float grain19(vec3 p){return mix(bruit19(p.xy+p.z*7.3),bruit19(p.yz+p.x*5.1),.5);}`,
  lumiere:`
  void crin19(const in IncidentLight L9,const in vec3 N9,const in vec3 V9,const in vec3 C9,inout ReflectedLight o9){
   float d=dot(N9,L9.direction),l=clamp((d+.25)/1.25,0.,1.),vu=smoothstep(-.15,.4,d)*eclat19;vec3 c=L9.color*RECIPROCAL_PI,H=normalize(L9.direction+V9);o9.directDiffuse+=c*l*C9*ombre19;
   vec3 A=normalize(fil19+N9*(-.12+serre19*.16)),B=normalize(fil19+N9*(.1+serre19*.2));float a=dot(A,H),b=dot(B,H);o9.directSpecular+=c*vu*ombre19*(clair19*pow(max(1.-a*a,0.),70.)*.5+(C9*2.+.02)*pow(max(1.-b*b,0.),16.)*.38);}
  void RE_Direct_Gens19(const in IncidentLight L9,const in vec3 P9,const in vec3 N9,const in vec3 V9,const in vec3 K9,const in LambertMaterial m9,inout ReflectedLight o9){
   if(genre19<.5||genre19==6.){float d=saturate(dot(N9,L9.direction));o9.directDiffuse+=d*L9.color*BRDF_Lambert(m9.diffuseColor);}
   else if(genre19==3.||genre19>6.5)crin19(L9,N9,V9,m9.diffuseColor,o9);
   else{float l=dot(N9,L9.direction),h=saturate(dot(N9,normalize(L9.direction+V9)));vec3 d=clamp((l+rebond19)/(1.+rebond19),0.,1.);o9.directDiffuse+=L9.color*d*d*BRDF_Lambert(m9.diffuseColor);o9.directSpecular+=L9.color*(pow(h,brille19.y)*brille19.x+pow(h,brille19.w)*brille19.z)*smoothstep(-.05,.25,l);}}
  #undef RE_Direct
  #define RE_Direct RE_Direct_Gens19
  #undef FACE14
  #undef LAMPE14`,
  teinte:`genre19=floor(vGe19.z+.5);
  if(genre19>.5){creux19=vGe19.w;float loin=clamp(length(vViewPosition)*.11-.35,0.,1.);
   if(genre19==1.){ // la peau : elle s'arrête où la bouche est ouverte
    if(uVif19.y>.03&&vD3.z>.98){vec2 q=vD3.xy*.64-vec2(.32,.34);float s=q.x/uTrou19.y;if(abs(s)<1.){float f=pow(1.-s*s,.56),y=q.y-uTrou19.x-uBord19.x*.021*(s*s-.3)-uBord19.y*.0105*s;if(y<mix(uBord19.z,uTrou19.z,uVif19.y)*f&&y>-mix(uBord19.w,uTrou19.w,uVif19.y)*f)discard;}}
   }else if(genre19==2.){ // l'œil
    float cote=vD2.x>.5?1.:-1.,ir=vD2.y;vec2 a=vGe19.xy*2.-1.,p=a-vec2(uVif19.z*cote-.05,uVif19.w);float d=length(p),h=atan(p.y,p.x),t9=.5+.5*sin(h*23.+3.*sin(h*7.));vec3 I=vD3*vD3,o=mix(vec3(.93,.9,.86),vec3(.62,.55,.56),smoothstep(.35,.8,length(a))),c=mix(I*.42,min(I*1.55+.05,1.),clamp(.5-.62*p.y/ir,0.,1.)*(.8+.2*t9));
    c=mix(c,I*.22,smoothstep(.76,.98,d/ir));c=mix(c,mix(I*1.3+.06,I,.4),smoothstep(.62,.5,d/ir)*smoothstep(.4,.52,d/ir)*.5);float q=d/ir-.42,aa=max(fwidth(q),.02),bord=max(fwidth(d),.012);c=mix(c,vec3(.012,.008,.012),1.-smoothstep(-aa,aa,q));o=mix(o,c,1.-smoothstep(ir-bord,ir+bord*.5,d));
    float w=vD2.z*2.-1.;o*=1.-.6*smoothstep(w-.3,w+.03,a.y);rebond19=vec3(.5,.42,.4);brille19=vec4(0.,1.,.35,220.);frange19=.12;plein19=.2;creux19=1.;
    float e1=1.-smoothstep(.25,.31,length(vec2(p.x-.3*cote*ir,(p.y-.38*ir)/1.15)/ir)),e2=1.-smoothstep(.1,.15,length(p-vec2(-.36*cote,-.42)*ir)/ir);diffuseColor.rgb=o*(1.-.92*e1);lueur19=vec3(1.,.98,.95)*(.95*e1+.42*e2);
   }else if(genre19==5.){brille19=vec4(.03,16.,.06,60.);frange19=.08;}
   else if(genre19==3.||genre19>6.5){ // le cheveu
    float x=vGe19.x*2.-1.,u=vGe19.y,id=vD3.y,fr;vec3 c=diffuseColor.rgb;ombre19=creux19;eclat19=1.;clair19=vec3(1.,.97,.9);fil19=genre19==7.?vec3(0.,1.,0.):normalize(vD2);
    if(genre19==8.){float z=abs(fract(u*vD3.z*32.+x*.5+9.)-.5)*2.;z=mix(z,.5,loin*.7);fr=(z-.5)*1.4;ombre19*=.5+.5*smoothstep(0.,.5,1.-z);eclat19=.5;}
    else if(genre19==7.){vec3 q=vD2;float a=grain19(q*52.),b=mix(grain19(q*118.+3.),.5,loin),g=mix(1.,.5,smoothstep(.03,.3,dot(c,vec3(.3,.5,.2))));fr=((a-.5)*1.1+(b-.5)*.8)*g;ombre19*=mix(1.,.62+.6*a,g);eclat19=.32*g*smoothstep(.45,.8,a*.55+b*.45)*2.2;clair19*=.5*g*g;relief19=vec3(a-.5,b-.5,grain19(q*52.+vec3(9.,4.,2.))-.5)*mix(1.5,.5,loin)*g;}
    else{float a=bruit19(vec2(x*2.6+id*40.,u*.9+id*9.)),b=mix(bruit19(vec2(x*8.+id*70.,u*1.6+id*5.)),.5,loin);fr=(a-.5)*.9+(b-.5)*.45;}
    c*=1.+.42*fr;eclat19*=mix(.25,1.,smoothstep(.02,.32,u));clair19*=.5+.5*smoothstep(0.,.16,max(c.r,max(c.g,c.b)));serre19=fr;diffuseColor.rgb=c;if(genre19!=7.)relief19=cross(fil19,normalize(vNormal))*fr*.55;
   }}`,
  relief:`if(genre19>.5){if(genre19==3.||genre19>6.5)normal=normalize(normal+relief19);totalEmissiveRadiance+=lueur19;}`,
  fin:`if(genre19>.5&&genre19!=6.){vec3 v9=normalize(vViewPosition),H9=(viewMatrix*vec4(0.,1.,0.,0.)).xyz;
   if(genre19==3.||genre19>6.5){IncidentLight ciel;ciel.color=irradiance*.55;ciel.direction=normalize(v9*.6+H9);ciel.visible=true;crin19(ciel,normal,v9,material.diffuseColor,reflectedLight);reflectedLight.indirectDiffuse*=ombre19*.92;}
   else{reflectedLight.indirectDiffuse=reflectedLight.indirectDiffuse*(.5+.5*creux19)+plein19*creux19*diffuseColor.rgb*clamp(dot(reflectedLight.indirectDiffuse,vec3(2.2)),.45,1.);float f9=1.-saturate(dot(normal,v9));reflectedLight.indirectSpecular+=pow(f9,3.2)*frange19*mix(vec3(.55,.44,.40),vec3(.60,.66,.86),.5+.5*dot(normal,H9))*diffuseColor.rgb*1.2;
    if(genre19==2.){float y=dot(reflect(-v9,normal),H9);reflectedLight.indirectSpecular+=mix(vec3(.10,.07,.05),vec3(.42,.52,.70),smoothstep(-.15,.55,y))*(.05+.5*pow(f9,3.));}}}`}
 F.teindre=s=>{const G=F.glsl,O='#include '
  s.vertexShader=s.vertexShader.replace('varying vec4 vEt;','varying vec4 vEt;'+G.points).replace('vivant(position)','vivant(mine19(position))').replace('vD3=d3.rgb*d3.rgb;','vD3=d3.rgb*d3.rgb;'+G.suite)
  s.fragmentShader=s.fragmentShader.replace('uniform float uFondu;','uniform float uFondu;'+G.tete).replace(O+'<lights_lambert_pars_fragment>',O+'<lights_lambert_pars_fragment>'+G.lumiere).replace(O+'<color_fragment>',O+'<color_fragment>\n'+G.teinte).replace(O+'<emissivemap_fragment>',O+'<emissivemap_fragment>\n'+G.relief).replace(O+'<lights_fragment_end>',O+'<lights_fragment_end>\n'+G.fin)
   .replace('reflectedLight.directDiffuse + reflectedLight.indirectDiffuse','reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular')}
 return F
})()
Object.assign(minois19.traits,{
 odile:{tete:'coeur',joues:.1,nez:'petit',oeil:'grands',cils:'longs',sourcil:'arques',bouche:'coeur',levres:0xb03a38,coupe:'chignon',fard:1.4,grain:[-.082,-.118]},
 garin:{tete:'carree',machoire:.5,joues:.2,nez:'patate',oeil:'ronds',oeilT:-.25,sourcil:'broussailleux',sourcilT:.4,bouche:'large',coupe:'nu',barbe:'pleine',humeur:'ferme'},
 isaure:{tete:'ovale',joues:.25,nez:'petit',oeil:'grands',cils:'longs',sourcil:'naturels',bouche:'rieuse',levres:0x7a2f30,coupe:'nu',ancienne:true,humeur:'sourire',fard:.9},
 valet1:{tete:'ronde',joues:.4,nez:'bouton',oeil:'ronds',cils:'courts',sourcil:'courts',bouche:'rieuse',coupe:'court',humeur:'sourire',fard:1.6,sous:{av:26,co:24,ar:18,k:.018}},
 valet2:{tete:'coeur',joues:.25,nez:'epate',oeil:'doux',cils:'courts',sourcil:'naturels',bouche:'large',coupe:'ras',humeur:'sourire',fard:1.2,sous:{av:26,co:20,ar:12,k:.016}},
 aubin:{tete:'ovale',joues:.1,nez:'retrousse',oeil:'ronds',cils:'courts',sourcil:'releves',bouche:'simple',coupe:'bol',humeur:'sourire',fard:1.3,sous:{av:31,co:31,ar:31,k:.018}},
 basile:{tete:'ronde',joues:.5,nez:'patate',oeil:'doux',sourcil:'broussailleux',bouche:'simple',coupe:'boucle',barbe:'moustache',humeur:'sourire',vieux:true,fard:1.4},
 clarisse:{tete:'ovale',joues:-.2,nez:'pointu',oeil:'amande',cils:'longs',sourcil:'fins',bouche:'fine',levres:0xb0504a,coupe:'chignonBas',sous:{av:42,co:4,ar:-22,k:.021}},
 perrine:{tete:'ronde',joues:.55,nez:'bouton',oeil:'ronds',cils:'courts',sourcil:'arques',bouche:'rieuse',levres:0xc8503c,coupe:'natte',humeur:'sourire',fard:1.6,sous:{av:40,co:8,ar:-14,k:.020}},
 colas:{tete:'large',joues:.25,nez:'patate',oeil:'ronds',sourcil:'epais',bouche:'large',coupe:'court',humeur:'sourire',fard:1.3,sous:{av:25,co:21,ar:13,k:.006}},
 jehanne:{tete:'ronde',joues:.2,nez:'epate',oeil:'doux',cils:'courts',sourcil:'naturels',bouche:'charnue',coupe:'chignonBas',sous:{bande:6,av:32,co:22,ar:12,k:.022,doux:6}},
 thibaud:{tete:'poire',joues:.6,nez:'patate',nezT:.3,oeil:'malicieux',sourcil:'epais',bouche:'simple',coupe:'tonsure',barbe:'guidon',humeur:'sourire',fard:1.9},
 mahaut:{tete:'ronde',joues:.4,nez:'bouton',oeil:'doux',cils:'longs',sourcil:'naturels',bouche:'rieuse',levres:0xc0504a,coupe:'ondule',sous:{bande:6,av:36,co:26,ar:16,k:.034,doux:7},humeur:'sourire',fard:1.5},
 florimond:{tete:'coeur',nez:'aquilin',oeil:'amande',cils:'longs',sourcil:'fins',bouche:'travers',coupe:'boucle',barbe:'bouc',humeur:'sourire',sous:{av:40,co:36,ar:30,k:.024}},
 garde1:{tete:'ovale',joues:-.1,nez:'petit',oeil:'percants',cils:'longs',sourcil:'droits',bouche:'fine',levres:0xa84440,coupe:'tresses',humeur:'ferme',sous:{av:23,co:21,ar:16,k:.016}},
 garde2:{tete:'large',joues:.45,nez:'patate',oeil:'endormis',sourcil:'epais',bouche:'simple',coupe:'court',barbe:'pleine',sous:{av:24,co:22,ar:14,k:.016}},
 anselme:{tete:'carree',joues:.05,nez:'casse',oeil:'fatigues',sourcil:'broussailleux',bouche:'simple',coupe:'tonsure',barbe:'tressee',vieux:true,humeur:'sourire'},
 nine:{tete:'coeur',joues:.25,nez:'retrousse',oeil:'grands',cils:'courts',sourcil:'releves',bouche:'charnue',coupe:'carre',humeur:'sourire',fard:1.3,sous:{bande:7,av:34,co:22,ar:10,k:.022,doux:6}},
 guilhem:{tete:'ovale',joues:-.05,nez:'long',oeil:'malicieux',sourcil:'epais',bouche:'travers',coupe:'court',barbe:'favoris',humeur:'sourire',sous:{av:28,co:20,ar:10,k:.018}},
 ysee:{tete:'ovale',joues:-.1,nez:'droit',oeil:'grands',cils:'longs',sourcil:'fins',bouche:'fine',coupe:'long'},
 bertrande:{tete:'large',joues:.35,nez:'droit',oeil:'ronds',cils:'courts',sourcil:'naturels',bouche:'large',levres:0xc0605a,coupe:'couronne',humeur:'sourire',fard:1.5},
 milo:{tete:'ronde',joues:.4,nez:'bouton',oeil:'ecarquilles',cils:'courts',sourcil:'courts',bouche:'rieuse',coupe:'boucle',humeur:'sourire',fard:1.3,sous:{av:24,co:22,ar:20,k:.020}},
 lison:{tete:'ronde',joues:.55,nez:'bouton',oeil:'grands',cils:'courts',sourcil:'courts',bouche:'rieuse',coupe:'couettes',humeur:'sourire',fard:1.7},
 pernelle:{tete:'carree',machoire:.15,joues:.1,nez:'epate',oeil:'amande',cils:'longs',sourcil:'epais',bouche:'charnue',levres:0x9a4038,coupe:'natte',sous:{bande:7,av:34,co:22,ar:10,k:.022,doux:6}},
 tibere:{tete:'ovale',joues:-.2,nez:'aquilin',oeil:'fatigues',sourcil:'broussailleux',bouche:'fine',coupe:'tonsure',barbe:'fleuve',vieux:true,sous:{av:30,co:18,ar:6,k:.016}},
 aldric:{tete:'anguleuse',machoire:.1,nez:'droit',oeil:'amande',cils:'courts',sourcil:'epais',bouche:'simple',coupe:'ras',barbe:'guidon',humeur:'sourire',sous:{av:26,co:12,ar:4,k:.014}},
 safiya:{tete:'ovale',joues:.1,nez:'aquilin',nezT:-.2,oeil:'amande',cils:'ailes',sourcil:'arques',bouche:'charnue',levres:0x9a2f3a,coupe:'ondule',humeur:'sourire',sous:{av:34,co:20,ar:4,k:.018,doux:20}},
 aubry:{tete:'poire',joues:.5,nez:'epate',oeil:'doux',sourcil:'broussailleux',sourcilT:.05,sourcilY:.35,bouche:'simple',coupe:'court',cheveux:0xefe6d6,sourcilC:0xe6dccb,barbe:'tombante',vieux:true,humeur:'sourire',fard:1.5,sous:{av:25,co:25,ar:25,k:.016}},
 sibylle:{tete:'longue',joues:-.2,nez:'aquilin',nezT:-.15,oeil:'doux',cils:'courts',sourcil:'fins',bouche:'fine',levres:0x9a4a4c,coupe:'chignon',vieux:true},
 lucas:{tete:'ovale',joues:.15,nez:'long',nezT:.05,oeil:'malicieux',cils:'courts',sourcil:'releves',bouche:'travers',coupe:'boucle',barbe:'guidon',trempe:0x2c5fc4,taches:[[-.112,-.094,.0115,0x2c5fc4],[.016,-.066,.0080,0xf0b43c],[.142,-.098,.0070,0x3f8f4a]],humeur:'sourire',fard:1.3,sous:{av:36,co:30,ar:24,k:.024}},
 ondine:{tete:'coeur',joues:.35,nez:'bouton',oeil:'malicieux',cils:'longs',sourcil:'arques',bouche:'rieuse',levres:0xb8403c,coupe:'chignon',humeur:'sourire',fard:1.6,sous:{bande:6,av:33,co:22,ar:11,k:.022,doux:6}},
 goulven:{tete:'carree',joues:.2,nez:'patate',oeil:'plisses',sourcil:'broussailleux',bouche:'simple',coupe:'court',barbe:'longue',vieux:true,humeur:'sourire',fard:1.5,sous:{av:26,co:20,ar:6,k:.016}},
 rozenn:{tete:'ronde',joues:.6,nez:'retrousse',oeil:'malicieux',cils:'courts',sourcil:'releves',bouche:'rieuse',levres:0xc0503a,coupe:'boucle',humeur:'sourire',fard:1.9,sous:{av:52,co:24,ar:-6,k:.022}},
 maelle:{tete:'ovale',joues:-.05,nez:'droit',oeil:'percants',cils:'longs',sourcil:'flammes',bouche:'charnue',levres:0xa83a34,coupe:'natte',humeur:'sourire',sous:{av:28,co:27,ar:26,k:.018}},
 yann:{tete:'anguleuse',machoire:.5,nez:'epate',oeil:'amande',sourcil:'epais',bouche:'large',coupe:'ras',barbe:'naissante',humeur:'sourire'},
 groslouis:{tete:'large',machoire:.6,joues:.35,nez:'epate',nezT:.3,oeil:'petits',sourcil:'mono',bouche:'large',coupe:'ras',barbe:'pleine',sous:{av:34,co:32,ar:28,k:.014}},
 brune:{tete:'anguleuse',machoire:.2,joues:-.2,nez:'droit',oeil:'farouches',cils:'longs',sourcil:'fendus',bouche:'boudeuse',levres:0x9a3a38,coupe:'crete',humeur:'ferme'},
 martin:{tete:'longue',joues:.05,nez:'retrousse',oeil:'ecarquilles',sourcil:'courts',bouche:'simple',coupe:'vent',humeur:'sourire'},
 nanon:{tete:'ronde',joues:.6,nez:'bouton',oeil:'doux',cils:'courts',sourcil:'arques',bouche:'rieuse',levres:0xc0503c,coupe:'chignonBas',humeur:'sourire',fard:1.8,sous:{av:42,co:12,ar:-12,k:.020}},
 gaspard:{tete:'poire',joues:.5,nez:'patate',oeil:'malicieux',sourcil:'epais',sourcilT:.05,sourcilY:.35,bouche:'simple',coupe:'court',barbe:'pleine',humeur:'sourire',fard:1.8,sous:{av:22,co:20,ar:18,k:.014}},
 oriane:{tete:'ovale',joues:.15,nez:'petit',oeil:'grands',cils:'longs',sourcil:'fins',bouche:'coeur',levres:0xb04040,coupe:'tresses',humeur:'sourire',fard:1.4},
 josselin12:{tete:'anguleuse',joues:-.1,nez:'pointu',oeil:'malicieux',sourcil:'releves',bouche:'travers',coupe:'boucle',barbe:'bouc',humeur:'sourire',sous:{av:32,co:28,ar:22,k:.018}},
 eglantine12:{tete:'coeur',joues:0,nez:'droit',nezT:-.2,oeil:'felins',cils:'longs',sourcil:'droits',bouche:'charnue',levres:0x8a3a34,coupe:'natte',sous:{bande:6,av:34,co:25,ar:16,k:.024,doux:6}},
 griotte12:{tete:'poire',joues:.55,nez:'patate',nezT:-.2,oeil:'plisses',cils:'courts',sourcil:'naturels',bouche:'rieuse',coupe:'chignon',vieux:true,humeur:'sourire',fard:1.7},
 cornebut12:{tete:'carree',joues:.3,nez:'epate',nezT:.2,oeil:'tombants',sourcil:'broussailleux',bouche:'simple',coupe:'court',barbe:'fourchue',vieux:true,sous:{av:30,co:27,ar:22,k:.014}},
 tancrede12:{tete:'longue',joues:0,nez:'long',nezT:-.2,oeil:'ronds',sourcil:'releves',bouche:'simple',coupe:'catogan',barbe:'moustache',humeur:'sourire',sous:{av:31,co:27,ar:22,k:.014}},
 toussaint12:{tete:'ronde',joues:.4,nez:'retrousse',oeil:'ecarquilles',cils:'courts',sourcil:'courts',bouche:'rieuse',coupe:'pics',humeur:'sourire',fard:1.5},
 pivoine12:{tete:'ronde',joues:.3,nez:'epate',oeil:'doux',cils:'longs',sourcil:'fins',bouche:'charnue',levres:0xa03a48,coupe:'cote',humeur:'sourire',fard:1.2},
 ferreol12:{tete:'carree',joues:.25,nez:'patate',nezT:.2,oeil:'plisses',sourcil:'broussailleux',bouche:'simple',coupe:'court',barbe:'fleuve',vieux:true,humeur:'sourire',fard:1.4,sous:{av:21,co:19,ar:16,k:.016}}
})
minois19.traits.ondine12=minois19.traits.ondine
//@@ chevelure.js
'use strict'
const chevelure={on:true,pres:5.4,formes:0,vent:.28,portee:15}
const foncer9=(c,k)=>mixColor(c,0x000000,k)
const crin9={
 feu:`
  vec3 feu9(float c,vec3 A,vec3 B,vec3 C){vec3 o=mix(C*.62,C,smoothstep(0.,.14,c));o=mix(o,B,smoothstep(.16,.42,c));o=mix(o,A,smoothstep(.44,.74,c));return mix(o,mix(A,vec3(1.,.95,.80),.72)*1.25,smoothstep(.76,1.02,c));}
  float onde9(vec3 p,float T,float g){return .5+.25*(sin(p.y*17.-T*6.3+g*6.28+2.*sin(p.x*11.+g*9.))+sin(p.y*29.-T*9.1+p.z*13.+g*17.));}`,
 sommet:`
  attribute vec4 fil,brin,vif,fou;varying vec4 vBrin,vCuir;varying vec3 vFil,vTete9;varying float vAvance;uniform vec3 uChaine[35];uniform float uDefait,uSouffle9,uFeu,uHabit[100],uSerre;uniform vec4 uVie;uniform mat4 uCorps,uTete9;
  vec3 maille9(int i){return uChaine[i];}
  // L'habit autour du cou, le même relevé que habit9 (coiffures.js) : rayon par hauteur et par azimut.
  float habitG(float h,float y){float n=clamp(y>-.2?(y>-.17?(-.155-y)/.015:1.+(-.17-y)/.03):y>-.24?2.+(-.2-y)/.04:y>-.36?3.+(-.24-y)/.06:5.+(-.36-y)/.12,0.,8.999),x=clamp(abs(h)*2.86479,0.,8.999);int i=int(n)*10+int(x);float f=fract(n),g=fract(x);return mix(mix(uHabit[i],uHabit[i+1],g),mix(uHabit[i+10],uHabit[i+11],g),f);}
  // La chaîne porte la mèche : une courbe douce entre ses cinq nœuds.
  vec3 porte9(float c,float s){int o=int(c)*5;s=clamp(s,0.,3.999);float k=floor(s),f=s-k;int i=o+int(k);vec3 b=maille9(i),e=maille9(i+1),a=k>.5?maille9(i-1):2.*b-e,d=k<2.5?maille9(i+2):2.*e-b;return .5*(2.*b+(e-a)*f+(2.*a-5.*b+4.*e-d)*f*f+(3.*b-a-3.*e+d)*f*f*f);}`,
 place:`
  vBrin=brin;vFil=fil.xyz;vAvance=fil.w;vCuir=fou;vec3 transformed=position;float code9=floor(brin.w+.5);bool ras9=code9>1.5&&code9<3.5;
  if(!ras9){float d=clamp(uDefait-fou.w,0.,1.);transformed+=fou.xyz*(d*d*(3.-2.*d));
   vec3 o=porte9(vif.x,vif.y)*vif.z,n9=normalize(position-vec3(0.,.07,.015));o-=n9*min(dot(o,n9),0.)*smoothstep(-.42,-.16,position.y); // contre le crâne, une mèche glisse ou s'écarte : elle n'y entre pas
   if(code9>11.5){float u=fil.w,g=fract(brin.y)*6.2832,T=uSouffle9,m=vif.w*.70*uFeu;o*=1.+2.6*uFeu;transformed+=vec3(sin(T*5.3-u*4.4+g)*.62+sin(T*8.9-u*7.3+g*2.3)*.38,0.,cos(T*4.6-u*3.9+g*1.7)*.8)*m+normalize(fil.xyz+1e-5)*vif.w*uFeu*(.16*sin(T*6.1+g)+.10*sin(T*10.7+g*3.1));} // une langue de feu ondule vers sa pointe et se couche plus qu'une mèche
   transformed+=o;float w=uSouffle9*3.1+brin.y*37.+position.y*4.;transformed+=vec3(sin(w)+.4*sin(w*2.3),.3*sin(w*1.7),cos(w*.83))*.011*vif.w;}
  // La mâchoire emporte la barbe quand la bouche s'ouvre (teint.mouvement).
  {vec3 p=(position-vec3(0.,.1,0.))/1.5;float k=(1.-smoothstep(uVie.z-.034,uVie.z+.004,p.y))*(1.-smoothstep(-.06,.07,p.z))*uVie.x*(code9<.5?0.:1.);transformed.y-=k*1.5;transformed.z+=.45*k;}
  // La tête tourne, les épaules non : ce qui entrerait dans l'habit glisse à sa surface, chaque couche restant au-dessus de celle qu'elle couvrait. Le poil ras, lui, tient à la peau.
  if(uSerre>.01&&!ras9){vec3 q=(uCorps*vec4(transformed,1.)).xyz;float y=(q.y-.1)/1.5;if(y<-.155){float r=length(q.xz)/1.5,m=habitG(atan(q.x,-q.z),y)*uSerre,d=r-m;if(d<.03){q.xz*=(m+.03*exp((d-.03)/.03))/max(r,1e-4);transformed=(uTete9*vec4(q,1.)).xyz;}}}
  vTete9=transformed;`,
 normale:`
  vec3 objectNormal=vec3(normal);
  if(vif.x>.5){vec3 a=porte9(vif.x,vif.y-.35),b=porte9(vif.x,vif.y+.35),f=normalize(fil.xyz+1e-5),g=normalize(f+(b-a)*3.2*vif.z);vec3 c=cross(f,g);float k=1./(1.+max(dot(f,g),-.6));objectNormal=objectNormal*dot(f,g)+cross(c,objectNormal)+c*dot(c,objectNormal)*k;}`,
 tete:`
  varying vec4 vBrin,vCuir;varying vec3 vFil,vTete9;varying float vAvance;uniform vec3 uTeint[10];uniform vec4 uEtat;uniform float uSouffle9,uFeu; // part des mèches, eau, sang, sueur
  vec3 fil9,clair9;float eclat9,ombre9,serre9,mat9;
  float al9(vec2 p){vec3 q=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
  float al39(vec3 p){p=fract(p*.1031);p+=dot(p,p.zyx+31.32);return fract((p.x+p.y)*p.z);}
  float bruit9(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(al9(i),al9(i+vec2(1.,0.)),f.x),mix(al9(i+vec2(0.,1.)),al9(i+vec2(1.,1.)),f.x),f.y);}
  float bruit39(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(al39(i),al39(i+vec3(1.,0.,0.)),f.x),mix(al39(i+vec3(0.,1.,0.)),al39(i+vec3(1.,1.,0.)),f.x),f.y),mix(mix(al39(i+vec3(0.,0.,1.)),al39(i+vec3(1.,0.,1.)),f.x),mix(al39(i+vec3(0.,1.,1.)),al39(i+vec3(1.,1.,1.)),f.x),f.y),f.z);}
  `,suite:`
  float trait9(vec2 p,vec2 a,vec2 b){vec2 d=b-a;return length(p-a-d*clamp(dot(p-a,d)/dot(d,d),0.,1.));}
  // Ce que le rasoir a dessiné, en degrés : 1 un éclair de chaque côté, 2 trois vagues.
  float rasoir9(vec2 q,float m){q.x=abs(q.x);if(m<1.5){float d=min(min(trait9(q,vec2(54.,33.),vec2(86.,19.)),trait9(q,vec2(86.,19.),vec2(80.,29.))),trait9(q,vec2(80.,29.),vec2(116.,10.)));return min(d,min(min(trait9(q,vec2(64.,14.),vec2(88.,5.)),trait9(q,vec2(88.,5.),vec2(84.,12.))),trait9(q,vec2(84.,12.),vec2(104.,1.))));}
   float d=99.;for(int j=0;j<3;j++)d=min(d,abs(q.y-6.-13.*float(j)-4.5*sin(q.x*.105+float(j)*.6)));return q.x<56.?d+(56.-q.x)*.6:d;}`,
 lumiere:`
  void RE_Direct_Crin(const in IncidentLight L9,const in vec3 P9,const in vec3 N9,const in vec3 V9,const in vec3 C9,const in LambertMaterial m9,inout ReflectedLight o9){
   float d=dot(N9,L9.direction),l=clamp((d+mat9)/(1.+mat9),0.,1.),vu=smoothstep(-.15,.4,d)*eclat9;vec3 c=L9.color*RECIPROCAL_PI,H=normalize(L9.direction+V9);
   o9.directDiffuse+=c*l*m9.diffuseColor*ombre9;
   vec3 A=normalize(fil9+N9*(-.12+serre9*.16)),B=normalize(fil9+N9*(.1+serre9*.2));float a=dot(A,H),b=dot(B,H),e=1.-a*a;
   o9.directSpecular+=c*vu*ombre9*(clair9*pow(max(e,0.),70.)*.5*(1.+.25*uEtat.y)+(m9.diffuseColor*2.+.02)*pow(max(1.-b*b,0.),16.)*.38);}
  void RE_Direct_Bijou(const in IncidentLight L9,const in vec3 P9,const in vec3 N9,const in vec3 V9,const in vec3 C9,const in LambertMaterial m9,inout ReflectedLight o9){
   float d=saturate(dot(N9,L9.direction));vec3 c=L9.color*RECIPROCAL_PI;o9.directDiffuse+=c*d*m9.diffuseColor;o9.directSpecular+=c*clair9*pow(saturate(dot(N9,normalize(L9.direction+V9))),60.)*2.4*eclat9;}
  void RE_Direct_Mixte(const in IncidentLight L9,const in vec3 P9,const in vec3 N9,const in vec3 V9,const in vec3 C9,const in LambertMaterial m9,inout ReflectedLight o9){if(vBrin.w<5.5||vBrin.w>9.5)RE_Direct_Crin(L9,P9,N9,V9,C9,m9,o9);else RE_Direct_Bijou(L9,P9,N9,V9,C9,m9,o9);}
  #undef RE_Direct
  #define RE_Direct RE_Direct_Mixte
  #undef FACE14
  #undef LAMPE14`,
 teinte:`
  {float code=floor(vBrin.w+.5),id=fract(vBrin.y),motif=floor(vBrin.y),x=vBrin.x,u=vAvance,loin=clamp(length(vViewPosition)*.11-.35,0.,1.),fr=0.;ombre9=vBrin.z;eclat9=1.;mat9=.25;vec3 grain9=vec3(0.);clair9=vec3(1.,.97,.9);fil9=normalize(vFilV);vec3 c;float pas9=fwidth(vBrin.x);
  if(code>1.5&&code<3.5){ // le poil ras : un voile qui se fond dans la peau, et un fin duvet couché dans le sens du poil
   if(vCuir.z>.5)x*=smoothstep(1.,2.4,rasoir9(vCuir.xy*vec2(180.,90.),floor(vCuir.z+.5)));
   vec3 F9=normalize(vFil),q=vTete9*74.;q-=F9*dot(q,F9)*.82;float g=mix(mix(bruit39(q),bruit39(q*2.1+7.),.45),.5,loin*.8);
   diffuseColor.a=clamp(smoothstep(.0,1.,x)*(.86+.3*g),0.,.985)*mix(smoothstep(.06,.34,abs(dot(normalize(vNormal),normalize(vViewPosition)))),1.,smoothstep(.62,.9,x));c=(code<2.5?mix(mix(uTeint[0],uTeint[1],.25),uTeint[0]*.16+.006,uFeu):uTeint[4])*ombre9*(.8+.4*g);ombre9=1.;eclat9=.14*x;mat9=.2;
   float couve=vCuir.w*uFeu;if(code<2.5&&couve>.004){ // sous une crête qui brûle, le duvet est de suie et la braise y couve : rouge, orange, puis or au pied des flammes ; sa lueur respire
    float h9=couve*(.72+.17*sin(uSouffle9*1.5+vTete9.z*2.)+.30*(onde9(vTete9*.55,uSouffle9*.30,.3)-.5))*(.55+.9*mix(bruit39(vTete9*30.),g,.5)),k9=smoothstep(.03,.42,h9);
    totalEmissiveRadiance+=mix(mix(uTeint[1]*.75,uTeint[8],smoothstep(.22,.58,h9)),uTeint[2],smoothstep(.55,.95,h9))*k9*.85;diffuseColor.a=max(diffuseColor.a,k9*.92);}
  }else if(code>5.5&&code<9.5){
   if(code<6.5){c=uTeint[6]*(.4+.6*ombre9);clair9=uTeint[6]*1.5+.12;}
   else if(code<7.5){float w=.80+.20*sin(u*26.)*sin(x*9.);c=uTeint[7]*(.5+.5*ombre9)*mix(w,.9,loin);eclat9=.05;}
   else if(code<8.5){float w=.5+.5*sin((u*26.+abs(x)*5.)*3.);c=mix(uTeint[7],uTeint[1],smoothstep(.55,.95,u))*(.72+.28*mix(w,.5,loin))*ombre9;eclat9=.1;}
   else{c=uTeint[9]*(.5+.5*ombre9);clair9=vec3(1.);}
   ombre9=1.;
  }else if(code>11.5){ // la flamme : elle brûle si sa teinte est vive (uFeu), sinon ce sont des cheveux en forme de flammes
   float w=max(0.,dot(normalize(vNormal),normalize(vViewPosition))),a=bruit9(vec2(x*2.6+id*40.,u*.9+id*9.));fr=(a-.5)*.9*(1.-uFeu);
   vec3 f9=feu9(1.-.84*u+(w*w-.62)*.62+(onde9(vTete9,uSouffle9,id)-.5)*.30,uTeint[2],uTeint[8],uTeint[1]);c=mix(uTeint[2],uTeint[1],smoothstep(.05,.95,u))*(1.+.42*fr)*(.62+.38*smoothstep(0.,.4,u));
   totalEmissiveRadiance+=f9*uFeu;c*=1.-.92*uFeu;eclat9=1.-.9*uFeu;
  }else if(code>10.5){c=uTeint[3]*(.55+.45*u)*(1.-.25*abs(x));eclat9=.12;ombre9=1.;
  }else{
   bool poil=code>.5&&code<1.5;if(poil)eclat9=.42;float k=smoothstep(.05,.95,u);c=mix(poil?uTeint[4]:uTeint[0],poil?uTeint[5]:uTeint[1],k);
   if(!poil&&fract(id*97.)<uEtat.x)c=uTeint[2]*mix(.72,1.,k);
   if(code>9.5){float z=abs(fract(u*motif+x*.5+9.)-.5)*2.;z=mix(z,.5,loin*.7);fr=(z-.5)*1.4;ombre9*=.5+.5*smoothstep(0.,.5,1.-z);eclat9=.5;}
   else if(code>4.5){float z=abs(fract(u*motif+abs(x)*.9+9.)-.5)*2.;z=mix(z,.5,loin*.7);fr=(z-.5)*1.2;ombre9*=.5+.5*smoothstep(0.,.45,1.-z);}
   else if(code>3.5){vec3 q=vTete9;float g,a=bruit39(q*52.),b=mix(bruit39(q*118.+3.),.5,loin);g=mix(1.,.5,smoothstep(.03,.3,dot(c,vec3(.3,.5,.2))));fr=((a-.5)*1.1+(b-.5)*.8)*g;ombre9*=mix(1.,.62+.6*a,g);eclat9=.32*g*smoothstep(.45,.8,a*.55+b*.45)*2.2;clair9*=.5*g*g;grain9=vec3(a-.5,b-.5,bruit39(q*52.+vec3(9.,4.,2.))-.5)*mix(1.5,.5,loin)*g;}
   else{float a=bruit9(vec2(x*2.6+id*40.,u*.9+id*9.)),b=mix(bruit9(vec2(x*8.+id*70.,u*1.6+id*5.)),.5,loin);fr=(a-.5)*.9+(b-.5)*.45;
    // De tout près, les cheveux se comptent un par un : deux rangs de fils plus fins, qui s'effacent dès qu'un point de l'écran en couvrirait plusieurs.
    float n1=smoothstep(.55,.16,pas9*23.),n2=smoothstep(.55,.16,pas9*61.);if(n1>0.)fr+=(bruit9(vec2(x*23.+id*130.,u*2.2+id*7.))-.5)*.62*n1;if(n2>0.)fr+=(bruit9(vec2(x*61.+id*210.,u*3.1+id*3.))-.5)*.55*n2;}
   c*=(1.+.42*fr)*(1.-.34*smoothstep(.4,.9,dot(c,vec3(.2126,.7152,.0722))));eclat9*=mix(.25,1.,smoothstep(.02,.32,u)); // clair, il garde son modelé en plein soleil ; à la racine, il ne luit pas
   // Trempés, sueur ou pluie : plus sombres, plus luisants. Le sang colle quelques mèches, d'abord vers les bouts.
   float eau=max(uEtat.y,uEtat.w*(.55+.45*k)*step(fract(id*53.),.35+.65*uEtat.w));c*=1.-.42*eau;eclat9*=1.+.28*eau;
   if(uEtat.z>.01){float s=smoothstep(1.02-uEtat.z,1.18-uEtat.z,fract(id*31.7)*.6+.4*k+.25*(bruit39(vTete9*17.)-.5));c=mix(c,vec3(.17,.006,.012)*(1.+.5*fr),s*.92);clair9=mix(clair9,vec3(.75,.2,.16),s*.85);eclat9*=1.+.25*s;}
  }
  if(code<5.5||code>9.5&&code<11.5)clair9*=.5+.5*smoothstep(.0,.16,max(c.r,max(c.g,c.b))); // un cheveu noir luit sans blanchir
  serre9=fr;diffuseColor.rgb=c;vec3 t9=cross(fil9,normalize(vNormal));relief9_=t9*fr*(code>5.5&&code<9.5?0.:code>3.5&&code<4.5?.2:.55)+grain9;}`,
 fin:`
  {vec3 v=normalize(vViewPosition);IncidentLight ciel;ciel.color=irradiance*.55;ciel.direction=normalize(v*.6+(viewMatrix*vec4(0.,1.,0.,0.)).xyz);ciel.visible=true;RE_Direct(ciel,geometryPosition,geometryNormal,geometryViewDir,geometryClearcoatNormal,material,reflectedLight);
  reflectedLight.indirectDiffuse*=ombre9*.92;if(vBrin.w>5.5&&vBrin.w<6.5||vBrin.w>8.5&&vBrin.w<9.5){vec3 r=reflect(-v,normal);float y=dot(r,(viewMatrix*vec4(0.,1.,0.,0.)).xyz);reflectedLight.indirectSpecular+=mix(vec3(.12,.08,.06),vec3(.5,.58,.72),smoothstep(-.2,.5,y))*clair9*(vBrin.w>8.?.18:.55);}}`
}
function matiereCrin9(u,voile=false){
 const m=new T.MeshLambertMaterial({color:0xffffff,transparent:voile,depthWrite:!voile});m.customProgramCacheKey=()=>'chevelure'
 m.onBeforeCompile=s=>{Object.assign(s.uniforms,u);const O='#include '
  s.vertexShader=s.vertexShader.replace(O+'<common>',O+'<common>\nvarying vec3 vFilV;'+crin9.sommet).replace(O+'<beginnormal_vertex>',crin9.normale).replace(O+'<begin_vertex>',crin9.place).replace(O+'<fog_vertex>',O+'<fog_vertex>\nvFilV=normalMatrix*(fil.xyz+1e-5);')
  s.fragmentShader=s.fragmentShader.replace(O+'<common>',O+'<common>\nvarying vec3 vFilV;vec3 relief9_=vec3(0.);'+crin9.tete+crin9.feu+crin9.suite).replace(O+'<lights_lambert_pars_fragment>',O+'<lights_lambert_pars_fragment>'+crin9.lumiere).replace(O+'<color_fragment>',crin9.teinte)
   .replace(O+'<normal_fragment_maps>',O+'<normal_fragment_maps>\nnormal=normalize(normal+relief9_);').replace(O+'<lights_fragment_end>',O+'<lights_fragment_end>'+crin9.fin)
   .replace('reflectedLight.directDiffuse + reflectedLight.indirectDiffuse','reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular')
   .replace(O+'<opaque_fragment>','if(diffuseColor.a<.012)discard;gl_FragColor=vec4(outgoingLight,diffuseColor.a);')}
 return m
}
function maillage9(o,v){
 const g=new T.BufferGeometry(),A=(k,a,w)=>g.setAttribute(k,new T.BufferAttribute(a,w))
 A('position',o.P,3);A('normal',o.N,3);if(!R.software){A('fil',o.F,4);A('brin',o.Q,4);A('vif',o.V,4);A('fou',o.H,4)}
 else{
  const T9=teintesCrin9(v),K=new Float32Array(o.n*3),c=new T.Color();for(let i=0;i<o.n;i++){const code=Math.round(o.Q[i*4+3]),u=o.F[i*4+3],b=code===1||code===3,q=code>5&&code<10?T9[code===6?6:code===9?9:7]:null;q?c.copy(q):c.copy(T9[b?4:code===12?2:0]).lerp(T9[b?5:1],u);const k=code===2||code===3?1:.5+.5*o.Q[i*4+2];K[i*3]=c.r*k;K[i*3+1]=c.g*k;K[i*3+2]=c.b*k}A('color',K,3)}
 g.boundingSphere=new T.Sphere(V(0,-.1,.1),1.4);if(R.software){g.setIndex(new T.BufferAttribute(o.I,1));return g}
 const plein=[],ras=[];for(let i=0;i<o.I.length;i+=3){const c=o.Q[o.I[i]*4+3];(c===2||c===3?ras:plein).push(o.I[i],o.I[i+1],o.I[i+2])}const pose=(q,L)=>q.setIndex(new T.BufferAttribute(o.n>65535?new Uint32Array(L):new Uint16Array(L),1))
 pose(g,plein);if(ras.length){const q=new T.BufferGeometry();for(const k in g.attributes)q.setAttribute(k,g.attributes[k]);q.boundingSphere=g.boundingSphere;pose(q,ras);g.voile=q;g.addEventListener('dispose',()=>q.dispose())}return g
}
const hsv9=h=>{const r=(h>>16&255)/255,g=(h>>8&255)/255,b=(h&255)/255,M=max(r,g,b),m=min(r,g,b);return [M?(M-m)/M:0,M]},ardeur9=v=>{if(v?.coupe!=='feu')return 0;const c=v.cheveux??0x3a2418,k=h=>{const [s,l]=hsv9(h);return ease((s-.62)/.14)*ease((l-.60)/.16)};return min(k(c),k(v.pointes??pointeFeu9(c)))}
const pointeFeu9=c=>{const o={},q=new T.Color(c);q.getHSL(o,T.SRGBColorSpace);const chaud=o.h<.2||o.h>.9;return q.setHSL((o.h+(chaud?-.095:.07)+1)%1,min(1,o.s*1.05),o.l*.72,T.SRGBColorSpace).getHex(T.SRGBColorSpace)}
function teintesCrin9(v){
 const c=v.cheveux??0x3a2418,feu=v.coupe==='feu',p=v.pointes??(feu?pointeFeu9(c):c),b=v.poilC??(feu?p:c),A=postiches10[v.parure],L=[foncer9(feu?p:c,feu?.45:.34),p,feu?c:v.meches??c,0x4f8a3a,foncer9(b,.32),v.poilC!=null?b:mixColor(b,p,.5),v.metalC??0xd9a441,v.parureC??A?.teinte??0x9a2a2a,v.meches??mixColor(c,p,.52),0xe8e0d0]
 return L.map(h=>new T.Color(h))
}
const pretes9=new Map()
function* prevoirCrin9(v,armure,heaume=null,sous=true){
 const faux={crane:craneDe(v),look:{armure},worn:{heaume:{m:{geometry:heaume}}},crin:{v,a:{},cle:'',pres:null,loin:null,fil:null}},cle=cleCrin9(faux,v);if(fighters.some(p=>p.crin?.cle===cle))return
 const o=faux.crin=pretes9.get(cle)||faux.crin;o.cle=cle
 if(heaume&&Perruque.sort(v)&&!o.a.sortPres){o.heaume=heaume;o.bord=bordDe(faux);for(const fin of [false,true]){sortie9(faux,fin);yield}}
 if(sous)for(const fin of [false,true])if(!o.a[fin?'pres':'loin']){yield* pasCrin9(faux,fin);yield}
 if(fighters.some(p=>p.crin?.cle===cle))return
 pretes9.delete(cle);pretes9.set(cle,o);while(pretes9.size>2){const [k,q]=pretes9.entries().next().value;for(const m of ['pres','loin','sortPres','sortLoin'])q[m]?.dispose();pretes9.delete(k)}}
const cleCrin9=(p,v)=>[p.crane?.cle,v.coupe,v.barbe,v.parure||'',souche12(p.look?.armure)==='viking'?'viking':''].join('|')
const rangeeCrin9=()=>Array.from({length:35},()=>V()),plat9=A=>Float32Array.from(A.flat())
function porterCrin9(p,v=p.traits){
 if(!v||!p.crane)return;let o=p.crin
 if(!o){const u={uChaine:{value:rangeeCrin9()},uDefait:{value:0},uSouffle9:{value:0},uFeu:{value:0},uVie:{value:new T.Vector4(0,0,-.14,0)},uTeint:{value:teintesCrin9(v)},uEtat:{value:new T.Vector4()},uHabit:{value:plat9(habit9.T)},uSerre:{value:0},uCorps:{value:new T.Matrix4()},uTete9:{value:new T.Matrix4()}}
  if(p.fig)u.uVie=p.fig.u.uVie
  o=p.crin={u,m:R.software?new T.MeshLambertMaterial({vertexColors:true}):matiereCrin9(u),voile:null,cle:'',a:{},pres:null,loin:null,mesh:null,sort:null,elan:null};o.mesh=mailleCrin9(p,o,p.face);if(!R.software){const q=o.voile=new T.Mesh(new T.BufferGeometry(),matiereCrin9(u,true));q.frustumCulled=false;q.receiveShadow=true;q.userData.bare=true;q.visible=false;q.renderOrder=1;o.mesh.add(q)}}
 if(p.tete&&!R.software)p.tete.visible=false
 o.v=v;o.habit=p.look?.armure;const cle=cleCrin9(p,v),T9=teintesCrin9(v);o.u.uTeint.value.forEach((c,i)=>c.copy(T9[i]));o.u.uEtat.value.x=v.meches!=null?.34+.3*(v.partMeches||0):0;o.u.uEtat.value.y=coupes9[v.coupe]?.mouille||0;o.u.uFeu.value=ardeur9(v)
 o.u.uHabit.value=plat9(souche12(p.look?.armure)==='viking'?habit9.nord:habit9.T)
 if(o.cle===cle&&!R.software){o.mesh.visible=!!o[o.vu];return}
 o.cle=cle;o.a={};for(const k of ['pres','loin','film','sortPres','sortLoin'])if(o[k]){o[k].dispose();o[k]=null}o.elan=null;o.sortFil=null;o.mesh.visible=false
 {const q=!p.light&&!p.vignette&&pretes9.get(cle);if(q){pretes9.delete(cle);for(const m of ['pres','loin','fil','sortPres','sortLoin','sortFil'])o[m]=q[m]||null;o.a={...q.a};if(q.heaume){o.heaume=q.heaume;o.bord=q.bord}if((o.sortPres||o.sortLoin)&&!o.sort)o.sort=mailleCrin9(p,o,p.head.parent)}}
 if(p.vignette||p.face.visible&&!p.light&&!R.software){if(!o.a.pres)batirCrin9(p,true);montrerCrin9(p,'pres')}else if(R.software||!coulisses.pret||p.face.visible){batirCrin9(p,false);montrerCrin9(p,'loin')}
 if(!p.vignette&&coulisses.pret)preparerCrin9(p)
}
const mailleCrin9=(p,o,parent)=>{const q=new T.Mesh(new T.BufferGeometry(),o.m);q.frustumCulled=false;q.castShadow=!R.software&&!p.light&&!p.vignette;q.receiveShadow=!R.software;q.userData.bare=true;q.visible=false;parent.add(q);return q}
const quoiCrin9=(p,v)=>({coupe:v.coupe,barbe:v.barbe,parure:v.parure,habit:p.look?.armure})
function* pasCrin9(p,fin){const o=p.crin,k=fin?'pres':'loin',cle=o.cle,g=Perruque.pas(p.crane,quoiCrin9(p,o.v),fin);let r;while(!(r=g.next()).done)yield;yield;const q=r.value.livrer();yield;if(o.cle!==cle||o.a[k])return;o[k]=q.n?maillage9(q,o.v):null;o.a[k]=true;o.fil=elan9.repos(p,q.chaines);chevelure.formes++}
const batirCrin9=(p,fin)=>dun9(pasCrin9(p,fin))
function* filmCrin9(p){const o=p.crin;if(!o?.v||R.software||p.light||o.a.film)return;const cle=o.cle,g=Perruque.pas(p.crane,quoiCrin9(p,o.v),true,true);let r;while(!(r=g.next()).done)yield;yield;const q=r.value.livrer();yield;if(o.cle!==cle||o.a.film)return;o.a.film=true;o.film=q.n?maillage9(q,o.v):null;chevelure.formes++}
function sortie9(p,fin){const o=p.crin;o.a[fin?'sortPres':'sortLoin']=true;const M=Perruque.sortir(p.crane,{...quoiCrin9(p,o.v),bord:bordDe(p)},fin);if(!M)return;const q=M.livrer();o[fin?'sortPres':'sortLoin']=maillage9(q,o.v);o.sortFil=elan9.repos(p,q.chaines);chevelure.formes++}
function batirSort9(p,fin){const o=p.crin;sortie9(p,fin);if(o[fin?'sortPres':'sortLoin']&&!o.sort)o.sort=mailleCrin9(p,o,p.head.parent)}
const bords9=new WeakMap(),bordDe=p=>{const g=p.worn?.heaume?.m?.geometry,P=g?.attributes?.position;if(!P)return null;let o=bords9.get(g);if(!o){o={dos:-.32,face:-.32};for(let i=0;i<P.count;i++){const x=P.getX(i)/tailleTete,y=(P.getY(i)-.1)/tailleTete,z=P.getZ(i)/tailleTete;if(abs(x)>.22||hypot(x,z)>.44)continue;if(z>.08)o.dos=min(o.dos,y);else if(z<-.08)o.face=min(o.face,y)}bords9.set(g,o)}return o}
function preparerCrin9(p){const o=p.crin,cle=o?.cle,n=fighters.indexOf(p);if(!o||R.software)return;etaler((function*(){
 if(n<0)yield* sonder9(p.crane);else
 for(const fin of [false,true])if(!o.a[fin?'pres':'loin']&&!(fin&&p.light)){const g=pasCrin9(p,fin);while(!g.next().done){yield;if(o.cle!==cle)return}yield}
 for(const fin of [false,true])if(o.cle===cle&&!o.a[fin?'sortPres':'sortLoin']&&!(fin&&p.light)&&Perruque.sort(o.v)){batirSort9(p,fin);yield}})(),'crin'+(n<0?'V'+crew.indexOf(p):n))}
function montrerCrin9(p,k){const o=p.crin,g=o[k]||null;o.mesh.visible=!!g;if(g&&o.mesh.geometry!==g)o.mesh.geometry=g;if(o.voile){o.voile.visible=!!g?.voile;if(g?.voile)o.voile.geometry=g.voile}o.vu=k}
const elan9=(()=>{
 const {ceil,round}=Math,I9=new T.Matrix4(),C9=new T.Matrix4(),RAIDE=[190,110,70,48],FREIN=[7,6,5,4.2],H=tailleTete,q9=[0,0,0]
 const rayon=(C,x,y,z)=>{const O=relief9(C).O,X=x/H-O[0],Y=(y-.1)/H-O[1],Z=z/H-O[2],d=hypot(X,Y,Z)||1e-6;q9[0]=d*H;q9[1]=C.relief9.rayon(atan2(X,-Z),Math.asin(clamp(Y/d,-1,1)))*H;return q9}
 const repos=(p,ch)=>{const L=[],nord=souche12(p.look?.armure)==='viking';for(let c=1;c<7;c++){const N=ch[c];if(!N)continue;const o={c,nord,R:N,l:[0],loin:[0],tete:[0],corps:[0],dos:[0]};for(let i=1;i<NOEUDS9;i++){const a=N[i-1],b=N[i];o.l.push(hypot(b[0]-a[0],b[1]-a[1],b[2]-a[2]));o.loin.push(o.loin[i-1]+o.l[i]*.72);const [d,r]=rayon(p.crane,...b);o.tete.push(clamp(d-r,.012,.06));const e=hypot(b[0],b[2])-habit9(atan2(b[0],-b[2])/deg9,(b[1]-.1)/H,nord)*H;o.corps.push(clamp(e,.012,.06));o.dos.push(clamp(e,.035,.085))}L.push(o)}return L}
 const nappe=p=>{const c=p.cape;if(!c||!c.visible||p.outfit!=='armure')return null;return (c.nappe9??=c.children.find(o=>o.isMesh&&o.geometry.index&&o.geometry.attributes.position.count>=529)||0)&&c.nappe9.visible?c.nappe9.geometry.attributes.position.array:null}
 function vivre(p,L,g,d){
  const o=p.crin,U=o.u.uChaine.value,G=g.matrixWorld.elements;let e=o.elan;if(!e)e=o.elan={X:new Float32Array(105),V:new Float32Array(105),A:new Float32Array(105),B:new Float32Array(105),L:null,x:0,y:0,z:0}
  g.updateWorldMatrix(true,false);const {X,V:W,A,B}=e,x9=G[12],y9=G[13],z9=G[14],neuf=e.L!==L||d>.4||X[12]!==X[12]||hypot(x9-e.x,y9-e.y,z9-e.z)>1.2;e.x=x9;e.y=y9;e.z=z9
  A.set(B);const pose=(k,x,y,z)=>{B[k]=G[0]*x+G[4]*y+G[8]*z+x9;B[k+1]=G[1]*x+G[5]*y+G[9]*z+y9;B[k+2]=G[2]*x+G[6]*y+G[10]*z+z9};pose(12,0,.42,0);for(const f of L)for(let i=0;i<NOEUDS9;i++)pose((f.c*5+i)*3,...f.R[i])
  if(neuf){e.L=L;A.set(B);X.set(B);W.fill(0);for(const v of U)v.set(0,0,0);return}
  I9.copy(g.matrixWorld).invert();C9.copy(p.body.matrixWorld).invert();const I=I9.elements,K=C9.elements,n=max(1,ceil(d*59)),h=d/n,s=1/hypot(G[4],G[5],G[6]),gx=9.8*G[4]*s,gy=9.8*(G[5]*s-1),gz=9.8*G[6]*s,w=lens.indoor>.5?0:chevelure.vent*(.62+.38*sin(t*.7+x9*.2))*(1+.45*sin(t*2.3+z9*.7+x9*.4)),vx=ciel.vent.x*w,vz=ciel.vent.z*w
  const P=nappe(p),cp=p.cape?.position,fy=p.face.position.y,sol=(p.floor||0)+.03,C=p.crane
  for(let q=1;q<=n;q++){
   const f9=q/n
   {let k=12;for(let j=0;j<3;j++,k++){const but=A[k]+(B[k]-A[k])*f9,a=(but-X[k]-W[k]*h)*240+((B[k]-A[k])/d-W[k])*13+(j===0?gx:j===1?gy:gz)*.5+((j===0?vx:j===2?vz:0)-W[k])*1.2;W[k]+=a*h;X[k]+=W[k]*h}}
   for(const f of L){
    let k=f.c*15,dx=0,dy=0,dz=0;for(let j=0;j<3;j++)X[k+j]=A[k+j]+(B[k+j]-A[k+j])*f9
    for(let i=1;i<NOEUDS9;i++){
     k+=3;const r9=RAIDE[i-1],c9=FREIN[i-1],bx=A[k]+(B[k]-A[k])*f9,by=A[k+1]+(B[k+1]-A[k+1])*f9,bz=A[k+2]+(B[k+2]-A[k+2])*f9
     let ax=(bx+dx-X[k]-W[k]*h)*r9+((B[k]-A[k])/d-W[k])*c9+(vx-W[k])*1.8+gx,ay=(by+dy-X[k+1]-W[k+1]*h)*r9+((B[k+1]-A[k+1])/d-W[k+1])*c9-W[k+1]*1.8+gy,az=(bz+dz-X[k+2]-W[k+2]*h)*r9+((B[k+2]-A[k+2])/d-W[k+2])*c9+(vz-W[k+2])*1.8+gz
     let x=X[k]+(W[k]+ax*h)*h,y=X[k+1]+(W[k+1]+ay*h)*h,z=X[k+2]+(W[k+2]+az*h)*h
     let lx=I[0]*x+I[4]*y+I[8]*z+I[12],ly=I[1]*x+I[5]*y+I[9]*z+I[13],lz=I[2]*x+I[6]*y+I[10]*z+I[14];rayon(C,lx,ly,lz);let m=q9[1]+f.tete[i];if(q9[0]<m){const O=C.relief9.O,u=m/q9[0],ox=O[0]*H,oy=O[1]*H+.1,oz=O[2]*H;lx=ox+(lx-ox)*u;ly=oy+(ly-oy)*u;lz=oz+(lz-oz)*u;x=G[0]*lx+G[4]*ly+G[8]*lz+x9;y=G[1]*lx+G[5]*ly+G[9]*lz+y9;z=G[2]*lx+G[6]*ly+G[10]*lz+z9}
     lx=K[0]*x+K[4]*y+K[8]*z+K[12];ly=K[1]*x+K[5]*y+K[9]*z+K[13]-fy;lz=K[2]*x+K[6]*y+K[10]*z+K[14];let bouge=false
     if(ly<-.14){m=habit9(atan2(lx,-lz)/deg9,(ly-.1)/H,f.nord)*H+f.corps[i];const u=hypot(lx,lz);if(u<m){lx*=m/(u||1);lz*=m/(u||1);bouge=true}
      if(P&&lz>-.05){const col=clamp(round((clamp(lx/.4,-1,1)+1)*11),0,22),yc=ly+fy-cp.y,zc=lz-cp.z;let mur=-9;for(let j=0;j<22;j++){const u1=(j*23+col)*3,u2=u1+69,ya=P[u1+1],yb=P[u2+1];if(yc<=ya&&yc>=yb||yc>=ya&&yc<=yb){const v=(yc-ya)/((yb-ya)||1);mur=max(mur,P[u1+2]+(P[u2+2]-P[u1+2])*v)}}if(zc<mur+f.dos[i]){lz=mur+f.dos[i]+cp.z;bouge=true}}}
     if(bouge){const M=p.body.matrixWorld.elements,yy=ly+fy;x=M[0]*lx+M[4]*yy+M[8]*lz+M[12];y=M[1]*lx+M[5]*yy+M[9]*lz+M[13];z=M[2]*lx+M[6]*yy+M[10]*lz+M[14]}
     if(y<sol)y=sol
     {const ex=x-bx,ey=y-by,ez=z-bz,u=hypot(ex,ey,ez);if(u>f.loin[i]){const v=f.loin[i]/u;x=bx+ex*v;y=by+ey*v;z=bz+ez*v}}
     const ex=x-X[k-3],ey=y-X[k-2],ez=z-X[k-1],u=f.l[i]/(hypot(ex,ey,ez)||1e-6);x=X[k-3]+ex*u;y=X[k-2]+ey*u;z=X[k-1]+ez*u
     W[k]=(x-X[k])/h;W[k+1]=(y-X[k+1])/h;W[k+2]=(z-X[k+2])/h;X[k]=x;X[k+1]=y;X[k+2]=z;dx=(x-bx)*.72;dy=(y-by)*.72;dz=(z-bz)*.72
    }
   }
  }
  {const x=X[12],y=X[13],z=X[14];let lx=I[0]*x+I[4]*y+I[8]*z+I[12],ly=I[1]*x+I[5]*y+I[9]*z+I[13]-.42,lz=I[2]*x+I[6]*y+I[10]*z+I[14];const u=hypot(lx,ly,lz),v=u>.07?.07/u:1;for(let i=1;i<NOEUDS9;i++)U[i].set(lx,ly,lz).multiplyScalar(v*(i/4)**2)}
  for(const f of L)for(let i=1;i<NOEUDS9;i++){const k=(f.c*5+i)*3,x=X[k],y=X[k+1],z=X[k+2],N=f.R[i];U[f.c*5+i].set(I[0]*x+I[4]*y+I[8]*z+I[12]-N[0],I[1]*x+I[5]*y+I[9]*z+I[13]-N[1],I[2]*x+I[6]*y+I[10]*z+I[14]-N[2])}
 }
 const calmer=o=>{if(o.elan?.L){o.elan.L=null;for(const v of o.u.uChaine.value)v.set(0,0,0)}}
 return {repos,vivre,calmer}
})()
coiffeurs.cheveux=coiffeurs.barbe=null
coiffeurs.poser=porterCrin9
coiffeurs.retirer=p=>{if(p.crin){p.crin.mesh.visible=false}}
const situer9=(p,g)=>{const u=p.crin.u,E=u.uCorps.value;g.updateWorldMatrix(true,false);E.copy(p.body.matrixWorld).invert().multiply(g.matrixWorld);E.elements[13]-=p.face.position.y;u.uTete9.value.copy(E).invert();u.uSerre.value=p.outfit==='armure'?1:.8}
const vCrin9=V();let tCrin9=0
const visiteurs9=()=>{if(!roam?.active||typeof crew!=='object')return [];const L=crew.filter(p=>p.id&&p.knight&&p.root.visible),p=L.find(p=>p.visite10!==p.code);if(p){p.visite10=p.code;const v=visageDe(p.knight.name,p.knight.visage);if(p.crin||Perruque.sort(v)){p.traits=v;p.crane=craneDe(v);porterCrin9(p)}}return L}
function suivreCrin9(){
 const d=t-tCrin9;tCrin9=t;let bati=false;if(R.software){for(const p of fighters)if(p.crin?.sort)p.crin.sort.visible=false;return}
 for(const p of [...fighters,...visiteurs9()]){
  const o=p.crin;if(!o)continue;if(o.habit!==p.look?.armure)porterCrin9(p,o.v)
  const nue=p.face.visible,sort=!nue&&chevelure.on&&p.head.visible&&p.outfit==='armure'&&o.v.dehors!==-1&&Perruque.sort(o.v);if(o.sort)o.sort.visible=false;if(!nue&&!sort||!p.root.visible)continue
  const loin=camera.position.distanceTo(vCrin9.setFromMatrixPosition(p.body.matrixWorld)),fin=!p.light&&(p===a||!roam?.active&&fighters.includes(p)||loin<chevelure.pres*(o.fin?1.12:1));let L=null,g=null;if(p.visite10&&(loin>24||!p.crane.relief9))continue
  if(nue){if(!o.a.loin&&!o.a.pres){batirCrin9(p,false);bati=true}else if(fin&&!o.a.pres&&!bati){batirCrin9(p,true);bati=true}const k=o.film&&fin&&(typeof fatal==='object'&&fatal.S||(p===a||!roam?.active&&fighters.includes(p))&&!(typeof pace==='object'&&pace.leger>0&&!avance27.on))?'film':o.pres&&(fin||!o.loin)?'pres':'loin';if(o.vu!==k||!o.mesh.visible)montrerCrin9(p,k);if(!o.nue9){o.nue9=true;if(!roam?.active)p.defait9=max(p.defait9||0,.62)}L=o.fil;g=o.mesh}
  else{o.nue9=false;const h9=p.worn?.heaume?.m?.geometry;if(o.heaume!==h9){const A=o.bord,B=bordDe(p);o.heaume=h9;o.bord=B;if(A&&B&&(abs(A.dos-B.dos)>.01||abs(A.face-B.face)>.01))for(const k of ['sortPres','sortLoin']){o[k]?.dispose();o[k]=null;o.a[k]=false}}if(!o.a.sortLoin&&!bati){batirSort9(p,false);bati=true}if(fin&&!o.a.sortPres&&o.a.sortLoin&&!bati&&roam?.active){batirSort9(p,true);bati=true}const q=fin&&o.sortPres||o.sortLoin;if(q){if(o.sort.geometry!==q)o.sort.geometry=q;o.sort.visible=true;o.sort.position.copy(p.head.position);o.sort.quaternion.copy(p.head.quaternion);L=o.sortFil;g=o.sort}}
  o.fin=fin;const E=o.u.uEtat.value,s=p.sali9?.sang||0,D=o.u.uDefait,vise=roam?.active?0:clamp(p.defait9||0,0,3);o.u.uSouffle9.value=t%1000
  D.value+=(vise-D.value)*min(1,max(d,0)*7);E.w+=((roam?.active?0:clamp((fatigue(p)-.2)*1.25))-E.w)*min(1,max(d,0)*2);E.z=gore&&nue&&!roam?.active?clamp(max(s*.55,(p.dur9||0)*.75)-.08,0,.72):0
  if(!L||!g)continue;situer9(p,g);if(loin>chevelure.portee)elan9.calmer(o);else if(d>0)elan9.vivre(p,L,g,d)
 }
}
const decoiffer9=(p,k)=>{if(p)p.defait9=clamp((p.defait9||0)+k,0,3)}
listeners.push((name,e)=>{
 if(name==='draw')suivreCrin9()
 else if(name==='hit'){const s=e.spot,tete=s?.z==='tete';decoiffer9(e.p,e.kind==='slam'||e.kind==='rush'?.3:e.kind==='lutte'?.35:tete?s.nu?.45+min(.5,(e.points||0)*.035):.16:.07)}
 else if(name==='tapis')decoiffer9(e.p,.6)
 else if(name==='mend'){if(e.p)e.p.defait9=0}
 else if(name==='town')for(const p of fighters)p.defait9=0
 else if(name==='round')for(const p of fighters)if(p.crin)preparerCrin9(p)
})
//@@ barbier.js
'use strict'
{
 const noms=o=>Object.fromEntries(Object.entries(o).map(([k,v])=>[k,v.nom]))
 traits.coupe=noms(coupes9);traits.barbe=noms(barbes9);traits.parure=noms(postiches10)
 Object.assign(visageNeuf,{cheveuxC:null,pointes:null,meches:null,partMeches:0,poilC:null,parure:'non',parureC:null,metalC:null,dehors:1})
 champs9.push(...[['cheveuxC','teinte'],['pointes','teinte'],['meches','teinte'],['partMeches','part',3],['poilC','teinte'],['parure','liste',4],['parureC','teinte'],['metalC','teinte'],['dehors','cote']].map(([k,t,b])=>({k,t,b})))
 const naturelles=[0x16120f,0x2c1c14,0x3a2418,0x5a3522,0x7a4a2a,0x9a6434,0xb98746,0xd9a648,0xecd08a,0xf4ead0,0x7a2a18,0xb5401f,0xd8692a,0x6e6a68,0xb9b4ae,0xf4f1ea],vives=[0xc81e2e,0xf0568a,0xc24ad0,0x6a3fc8,0x2f62d8,0x2aa8d8,0x20a090,0x2f9a4a,0x9ac832,0xf0c020,0xf07820],toutes=[...naturelles,...vives]
 const etoffes=[0xa82a2a,0x1a4aa8,0x2f7a4a,0xe0a020,0x7a3a9a,0xf2efe6,0x1c1a1e,0x6a4026,0xd85a90,0x3a9ab0],metaux=[0xd9a441,0xc8ccd4,0xb06a3a,0x3a3a44,0xe8b8a0]
 const A=psyche.etabli,dos=new Set(['natte','queue','catogan','chignonBas','mulet','arriere','plaquees','eclair','vagues','tonsure']),vues={dos:[2.3,.2,3.0,-.02,0],front:[.62,.14,2.9,.03,0],barbe:[.45,-.04,2.7,-.2,0],parure:[-.75,.12,2.8,.03,0],droite:[.95,.1,3.0,.06,0],feu:[.95,.12,3.3,.13,0]}
 const reculs={coupe:{court:[2.95,.1,.03],boucle:[2.95,.11,.04],cote:[2.95,.09,-.01],pics:[3.3,.25,.13],crete:[3.35,.27,.08],afro:[3.1,.19,.08],long:[3.75,-.2,0],queue:[3.75,-.19,-.24],tresses:[3.9,-.24,-.09],chignon:[2.9,.11,.02],degrade:[3,.15,-.02],arriere:[3.2,-.02,-.12],bol:[2.9,.1,.02],ondule:[3.35,-.08,0],anglaises:[3.6,-.15,-.02],vanilles:[2.95,.11,.07],locks:[3.5,-.12,0],plaquees:[3.15,-.08,-.09],natte:[3.9,-.21,-.13],queueHaute:[3,.16,.02],vent:[3.1,.15,.19],criniere:[3.7,.07,.01],mirase:[3.1,.04,-.14],couettes:[3.2,.07,.25],catogan:[3.15,-.06,-.09],mulet:[3.45,.06,-.03],cosaque:[2.95,.12,-.01],feu:[3.8,.36,.08]},
  barbe:{pleine:[2.85,-.18,-.04],longue:[3.4,-.2,-.04],carree:[3.1,-.13,-.08],pointue:[3.55,-.23,-.04],fourchue:[3.5,-.22,-.07],tressee:[3.65,-.24,-.05],perlee:[3.4,-.2,-.05],jumelles:[3.75,-.27,-.03],fleuve:[3.75,-.26,-.1],broussaille:[3.5,-.1,-.03]}}
 psyche.cadrePoil=(k,id)=>{const v=k==='barbe'?vues.barbe:id==='feu'||id==='crete'?vues.feu:dos.has(id)?vues.dos:vues.front,r=reculs[k][id];return r?[v[0],v[1],...r]:v}
 const base=()=>({...visage,peinture:'non',cicatrices:[],fard:'non',nue:false,fait:false,corps:[]})
 let avantFeu=null;const teindre=o=>{const T9=o.teinte;if(T9&&T9.cheveux){if(ardeur9({...teintesDe(visage),coupe:'feu'})>.5)return;avantFeu={cheveuxC:visage.cheveuxC,pointes:visage.pointes,meches:visage.meches};A.mettre('cheveuxC',T9.cheveux,{glisse:true});A.mettre('pointes',T9.pointes,{glisse:true});A.mettre('meches',null,{glisse:true})}
  else if(avantFeu){const F=coupes9.feu.teinte;if(visage.cheveuxC===F.cheveux&&visage.pointes===F.pointes)for(const q in avantFeu)A.mettre(q,avantFeu[q],{glisse:true});avantFeu=null}}
 const auFeu=o=>o.teinte?.cheveux&&ardeur9({...teintesDe(visage),coupe:'feu'})<=.5?{cheveuxC:o.teinte.cheveux,pointes:o.teinte.pointes,meches:null}:{}
 const tuiles=(k,liste,vue,plus={})=>{const g=A.el('div','tuiles'),B=[];for(const [id,o] of Object.entries(liste)){const b=A.bouton('tuile','',()=>{const n9=psyche.pile.length;A.mettre(k,id);if(k==='coupe'){teindre(o);psyche.pile.length=min(psyche.pile.length,n9+1)}foley(900,600,.04,.06);for(const [q,i] of B)A.choisi(q,i===id)});if(!R.software)b.append(psyche.vignette({...base(),...plus,[k]:id,...auFeu(o)},vue(id),{poil:true}));b.append(A.el('span','',o.nom));A.choisi(b,visage[k]===id);B.push([b,id]);g.append(b)}return g}
 const tourner=()=>A.section('',A.rang(...[['De face',.1],['De profil',1.65],['De dos',PI]].map(([n,a])=>A.bouton('',n,()=>{if(sheet)sheet.turn=gateAngle+sheet.shop.facing+a}))))
 const refaire=(id,nom,contenu,avant)=>{const r=psyche.rayons.find(o=>o.id===id);r?Object.assign(r,{nom,contenu}):psyche.rayon({id,nom,avant,contenu})}
 refaire('cheveux','Cheveux',()=>[tourner(),A.section('Coiffure',tuiles('coupe',coupes9,id=>psyche.cadrePoil('coupe',id),{parure:'non'})),A.section('Sous le heaume',A.mots('dehors',{liste:[[1,'Ils dépassent'],[-1,'Bien rentrés']]}))])
 refaire('teintes','Teintes',()=>[A.section('Cheveux',A.teinte('cheveuxC','Couleur des cheveux',toutes,{vide:teintesDe(visage).cheveux})),A.section('Pointes',A.teinte('pointes','Couleur des pointes',toutes,{rien:'Comme les racines',vide:teintesDe(visage).cheveux})),
  A.section('Mèches',A.teinte('meches','Couleur des mèches',toutes,{rien:'Sans mèches',vide:0xecd08a}),A.glisse('partMeches','Combien','Quelques-unes','Beaucoup',{leger:true})),A.section('Barbe',A.teinte('poilC','Couleur de la barbe',toutes,{rien:'Comme les cheveux',vide:teintesDe(visage).cheveux}))],'barbe')
 refaire('barbe','Barbe',()=>[A.section('Barbe',tuiles('barbe',barbes9,id=>psyche.cadrePoil('barbe',id))),A.section('Couleur',A.teinte('poilC','Couleur de la barbe',toutes,{rien:'Comme les cheveux',vide:teintesDe(visage).cheveux}))])
 refaire('parure','Parure',()=>[A.section('Parure',tuiles('parure',postiches10,id=>id==='plume'?vues.droite:vues.parure)),A.section('Étoffe et plume',A.teinte('parureC','Couleur de l’étoffe',etoffes,{rien:'D’origine',vide:postiches10[visage.parure]?.teinte??0xa82a2a})),A.section('Métal',A.teinte('metalC','Couleur du métal',metaux,{rien:'Or',vide:0xd9a441}))],'marques')
 psyche.hasardPoil=r=>{const un=L=>L[Math.floor(r()*L.length)],c=r()<.78?un(naturelles):un(toutes);const k9=un(Object.keys(coupes9)),F9=k9==='feu'&&coupes9.feu.teinte;if(F9&&r()<.6)return {coupe:k9,barbe:r()<.5?'non':un(Object.keys(barbes9)),cheveuxC:F9.cheveux,pointes:F9.pointes,meches:null,partMeches:0,poilC:null,parure:'non',parureC:null,metalC:null};return {coupe:k9,barbe:r()<.5?'non':un(Object.keys(barbes9)),cheveuxC:c,pointes:r()<.22?un(toutes):null,meches:r()<.18?un(toutes):null,partMeches:r()*2-1,poilC:r()<.12?un(naturelles):null,parure:r()<.62?'non':un(Object.keys(postiches10)),parureC:r()<.5?null:un(etoffes),metalC:r()<.7?null:un(metaux)}}
 const O=(coupe,barbe,cheveuxC,o={})=>({coupe,barbe,cheveuxC,...o})
 for(const [o,q] of [[traits.peinture,'Cendre et braise'],[toile.peintures,{nom:'Cendre et braise',d(t,col){toile.peintures.loup.d(t,0x8f8b86);for(const c of [-1,1]){const P=t.courbe([[0,-.016],[.004,-.046],[.002,-.076],[.005,-.1]].map(([x,y])=>[(t.ex+x)*c,t.ey-t.eb+y]),8),[x,y]=P.at(-1);t.ruban(P,u=>.0032+.0026*u*u,col,.97);t.point(x,y,.0062,col,.97);t.ruban(P.slice(5),u=>.0006+.0019*u,0xffc65a,.95);t.point(x,y,.0027,0xffc65a,.95)}}}]])Object.defineProperty(o,'cendre',{value:q})
 const tetes9={
 'Le Heaume Rouge':O('degrade','guidon',0xa8321a,{pointes:0xd8562a}),'Brune la Faucheuse':O('long','non',0x1c1416,{pointes:0x7a1a2a,parure:'anneaux',metalC:0xc8ccd4}),'Odon Tête-de-Fer':O('nu','tressee',0xb5401f,{metalC:0xaab2bc}),'Isabeau des Marais':O('tresses','non',0x4a3420,{pointes:0x5a7a3a,parure:'fleurs',parureC:0xf0e2b0}),
 'Le Taureau d’Ambre':O('crete','collier',0x16120f,{pointes:0xe8962a}),'Sœur Acier':O('chignon','non',0x9aa0a8,{parure:'bandeau',parureC:0xe8e6e0}),'Perceval Sans-Selle':O('bol','naissante',0xd9b060),'Mahaut Poing-Dur':O('queueHaute','non',0xb8441f,{parure:'bandeau',parureC:0x2a4a7a}),
 'Renart le Bref':O('pics','royale',0xc8641e,{pointes:0xf6ead8}),'La Dame de Braise':O('ondule','non',0x7a160e,{pointes:0xf09a2a,meches:0xe8481a}),'Baudouin Double-Fond':O('boucle','pleine',0x6b3f22,{meches:0x9a6434}),'Le Chevalier d’Ivoire':O('carre','non',0xf2ece0,{parure:'cordon',parureC:0xc8b890}),
 'Gisèle Casse-Noix':O('afro','non',0x3a2016,{parure:'bandeau',parureC:0xe07a2a}),'Thierry des Brumes':O('mouille','longue',0x8a9098,{pointes:0xb8c0c8}),'Le Corbeau bleu':O('locks','non',0x141418,{meches:0x2f5ad8,partMeches:.3,parure:'plume',parureC:0x1a2a6a}),'Aude Tout-Droit':O('natte','non',0xe0b85a,{parure:'anneaux'}),
 'Ysoir le Bûcheron':O('court','broussaille',0x6b3f22,{poilC:0x8a4a22}),'Dame Alizée':O('vent','non',0xf0ece4,{pointes:0x9ad0f0,parure:'plume',parureC:0xf2f4f8}),'Barnabé Tonnelet':O('chauve','favoris',0xc8762e),'Fulmine l’Éclair':O('eclair','non',0xe8c030),
 'Gontran la Muraille':O('ras','carree',0x1a1414),'Hersende Main-de-Fer':O('plaquees','non',0x1c1618,{parure:'anneaux',metalC:0xaab2bc}),'Le Loup de Heaumebourg':O('criniere','pleine',0x5a5c62,{pointes:0xd0d2d6}),
 'Aldemar des Trois Ponts':O('catogan','pointue',0xa8a6a4,{parureC:0x1a4aa8}),'Ermeline la Pointe':O('couronne','non',0xf0dca0,{parure:'perles'}),'Hurlin Brise-Garde':O('cosaque','jumelles',0xb8401c),'Les Yeux de Braise':O('feu','mouche',0xffc030,{pointes:0xc81a08,meches:0xf4661a,poilC:0x1c1210,peinture:'cendre',peintureC:0xf0641a}),
 'Sire Corbin':O('arriere','bouc',0x14141a),'La Mère des Marteaux':O('chignonBas','non',0xe8e4dc,{meches:0x8a8684,parure:'bandeau',parureC:0x6a4026}),'Frère Silence':O('tonsure','collier',0x4a2e1c),'Le Heaume sans Nom':O('mirase','naissante',0xf4f1ea,{meches:0x16120f,partMeches:-.2})}
 Object.assign(tetes9,{
 'Kaede Sang-Froid':O('court','non',0x15131c,{parure:'cordon',parureC:0xb8282a}),'Le Démon du Gué':O('feu','collier',0x3cc8ff,{pointes:0x1430e0,poilC:0x161a2c}),'Dame Wen':O('catogan','non',0x1a1418,{parure:'laurier',metalC:0xe0b040,parureC:0xb02030}),
 'Gueule-Ouverte':O('mulet','favoris',0xb07a34,{pointes:0x2f9a6a}),'Le Gardien du Seuil':O('plaquees','perlee',0x1a1412,{metalC:0xe0b040}),'Le Roi d’Autrefois':O('long','fleuve',0xdcd8d0,{parure:'laurier',metalC:0xa88a4a}),
 'Renarde de Minuit':O('couettes','non',0x2a2e5a,{meches:0xe07a3a,partMeches:-.4,parureC:0xb02a3a})})
 for(const [n,o] of Object.entries(tetes9))figures9[n]={...figures9[n],...o}
 mines.humeurs.hilare={sh:.45,sf:-.1,pb:.7,pg:.1,pd:.1,m:.012,lh:.0165,lb:.0125,la:.36,co:1,jo:1}
 {const abime=figure.abimer,porte=figure.porter,mine=coups.mineDe,dents=(v,n)=>max(n,v?.ebreche||0)
 figure.abimer=(p,B,e,perdues,n=0,r=0)=>abime(p,B,e,perdues,dents(p.traits,n),r)
 figure.porter=(p,v)=>{if(p.fig)p.fig.ebrechees=dents(v,p.marques?.n?p.fig.ebrechees:0);porte(p,v);const o=p.fig;if(o&&o.ebrechees<dents(v,0))figure.abimer(p,o.bosses,o.enfle,o.perdues,o.ebrechees,o.rougies)}
 coups.mineDe=p=>{const k=mine(p),m=p.traits?.mine;return !m||k!=='calme'&&k!=='ferme'?k:m==='rire'&&(t*.21+fighters.indexOf(p)*.37)%1>.38?'hilare':m}}
 Object.assign(figures9,{
 'Aubin Pied-Léger':{peau:1.4,tete:'longue',nez:'droit',oeil:'malicieux',iris:0x3f9a52,sourcil:'releves',bouche:'rieuse',taches:'legeres',...O('cote','non',0x9a5a2a)},'Flore Belle-Garde':{peau:.8,tete:'coeur',nez:'retrousse',oeil:'grands',iris:0x2f86d4,sourcil:'arques',bouche:'coeur',cils:'longs',...O('anglaises','non',0xe0b050,{parure:'fleurs',parureC:0xf0a0b8})},
 'Garin Tient-Bon':{peau:3,tete:'carree',machoire:.4,nez:'epate',oeil:'doux',iris:0x8a5420,sourcil:'epais',bouche:'large',...O('mulet','moustache',0x3a2418)},'Isaure Clair-Matin':{peau:.5,tete:'ovale',nez:'petit',oeil:'amande',iris:0x7ac0e8,sourcil:'fins',bouche:'simple',grain:'joue',...O('queue','non',0xf0dca0,{pointes:0xf4c890})},
 'Perrin du Grand-Pré':{peau:2.2,tete:'ronde',joues:.6,nez:'patate',oeil:'ronds',iris:0x8f8a2c,sourcil:'naturels',bouche:'rieuse',taches:'rousseur',...O('pics','non',0xd8792a)},'Oriane Cœur-Franc':{peau:4.6,tete:'ovale',nez:'droit',oeil:'percants',iris:0xc8882a,sourcil:'droits',bouche:'charnue',...O('vanilles','non',0x1c1412,{pointes:0x8a4a2a})}})
 const villes={chignonHaut:'chignon',boucles:'boucle',meches:'court',nid:'boucle',couronne:'chauve',epis:'pics',crin:'criniere',lisse:'long',bob:'carre',natteCouronne:'couronne',rase:'mirase',nattesBasses:'tresses',bandeaux:'chignonBas',sousLin:'natte',sousberet12:'boucle',rien:'nu'},poils={crocs:'guidon',roussie:'broussaille',tresse:'tressee'}
 const coiffeDe=s=>{const k=villes[s]||s;return coupes9[k]?k:'court'},barbeDe=s=>{const k=poils[s]||s;return barbes9[k]?k:'non'}
 const suites=/ et (son acolyte|les siens|deux autres)$/
 {const de=visageDe;visageDe=function(nom,porte=null){if(porte)return de(nom,porte);if(Array.isArray(nom))nom=knightName(nom);if(typeof nom==='string')nom=nom.replace(suites,'');const v=de(nom),n=!figures9[nom]&&folk.find(n=>nom&&(nom===n.name||nom==='Dame '+n.name||nom==='Maître '+n.name));if(n){v.coupe=coiffeDe(n.spec.style);v.barbe=barbeDe(n.spec.beard);if(n.spec.beardColor!=null&&n.spec.beardColor!==v.cheveux)v.poilC=n.spec.beardColor}else if(!figures9[nom]&&v.barbe!=='non'){let h=11;for(const c of String(nom))h=Math.imul(h^c.charCodeAt(0),16777619)>>>0;const L=Object.keys(barbes9).slice(1);v.barbe=L[(h>>>7)%L.length]}return v}}
 {const L=psyche.rayons,mes=['cheveux','teintes','barbe','parure'].map(id=>L.find(r=>r.id===id));for(const r of mes)L.splice(L.indexOf(r),1);L.splice(1,0,...mes)}
 {const anciens={brosse:'chevron'},lire=visagePropre;visagePropre=function(q){const v=lire(q);v.barbe=anciens[v.barbe]||v.barbe;return v}}
 Object.assign(visage,visagePropre(visage))
 for(const p of fighters){if(p.tete&&!R.software){p.tete.geometry.dispose();p.tete.geometry=new T.BufferGeometry();p.tete.visible=false}p.traitsVus='';donnerVisage(p,p===a?teintesDe(visage):p===b?visageDe('Le Heaume Rouge'):p.traits)}
}
//@@ gala.js
'use strict'
const galaThemes=[
 {name:'La Fête des Lances',note:'Chacun combat à la lance.',weapon:'spear',court:'all',tint:0x2f6fc4,trim:0xf6ead0},
 {name:'La Nuit des Braises',note:'Les torches s’allument, les lames rougeoient.',lame:'braise',mood:'nuit',court:'all',tint:0xc8451f,trim:0xffc84a},
 {name:'La Joute du Pont',note:'Les duels se jouent sur la Passerelle. Gare au vide.',court:'pont',tint:0x2f8f6a,trim:0xf6ead0},
 {name:'La Foire aux Étals',note:'Les duels se jouent dans la Cour du marché.',court:'marche',tint:0xd08a22,trim:0xfff3d6},
 {name:'Le Bal des Haches',note:'Chacun combat à la hache. Lent, mais décisif.',weapon:'axe',court:'all',tint:0x7a2a8c,trim:0xf0d27a}]
const galaRing={x:0,z:0,r:5.2},galaStage={x:0.2,z:76.4},galaRounds=['Quart de finale','Demi-finale','Finale']
const gala={phase:'repos',left:80,theme:galaThemes[0],enrolled:false,field:[],bouts:[],round:0,show:null,mine:null,wait:0,log:[],watched:0,champion:null,away:[],book:keep.get('grandtournoi',{titres:0,editions:0})}
const galaMe=()=>({me:true,name:'Toi',look:myLook(),skill:1})
const galaShuffle=L=>{const o=[...L];for(let i=o.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[o[i],o[j]]=[o[j],o[i]]}return o}
const galaClockText=s=>s>=60?Math.floor(s/60)+' min'+(s%60>=1&&s<600?' '+String(Math.floor(s%60)).padStart(2,'0'):''):Math.ceil(s)+' s'
function galaCall(left=600){
 const n=(gala.book.editions+Math.floor((globalThis.Date?.now?.()??0)/8.64e7))%galaThemes.length;gala.theme=galaThemes[n];Object.assign(gala,{phase:'annonce',left,enrolled:false,field:galaShuffle(Object.keys(champions)).map(k=>({k,name:champions[k].name,look:{...starter,...champions[k].look},skill:champions[k].skill})),bouts:[],round:0,show:null,mine:null,log:[],champion:null,hinted:0})
 galaBanner('Le Grand Tournoi','Inscris-toi sur l’estrade de la place');galaHorn(true);signal('gala',{phase:'annonce'})
}
function galaEnroll(on=true){gala.enrolled=on;if(on){tone(523,784,.16,'triangle',.08);tone(784,1046,.24,'triangle',.07);a.cheerful=1.6}say(on?'Ton nom est sur la liste':'Ton nom est rayé de la liste',1.6);signal('gala',{phase:'inscription',on})}
function galaOpen(){
 const list=gala.field.slice(0,7);const last=gala.enrolled?galaMe():{name:knightName(garrison[1].name),look:{...starter,...garrison[1].look},skill:.7};const seat=[...list];seat.splice(5,0,last)
 gala.field=seat;gala.round=0;gala.bouts=[0,1,2,3].map(i=>({p:seat[i*2],q:seat[i*2+1],won:null}));gala.phase='lice';gala.show=null;gala.wait=26;gala.watched=0;gala.book.editions++;keep.set('grandtournoi',gala.book)
 if(gala.enrolled){galaBanner('Le tournoi commence','Suis les pas dorés jusqu’à l’arène');galaHorn()}if(gala.theme.mood&&roam.active)gala.oldMood??=mood,mood=gala.theme.mood
 if(roam.active&&!roomNow&&gala.enrolled)guideTo?.(doors.find(o=>o.id==='galalice'));signal('gala',{phase:'lice'})
}
const galaMine=()=>gala.bouts.find(b=>!b.won&&(b.p.me||b.q.me))
function galaSettle(bout,winner){bout.won=winner;gala.log.push([bout.p.name,bout.q.name,winner.name]);const out=winner===bout.p?bout.q:bout.p;out.out=true;signal('gala',{phase:'resultat',bout})}
const galaChance=(p,q)=>Math.random()<p.skill*p.skill/(p.skill*p.skill+q.skill*q.skill)?p:q
function galaNext(){
 const open=gala.bouts.filter(b=>!b.won);
 if(!open.length){
  const kept=gala.bouts.map(b=>b.won);if(kept.length===1)return galaCrown(kept[0])
  gala.round++;gala.watched=0;gala.bouts=[];for(let i=0;i<kept.length;i+=2)gala.bouts.push({p:kept[i],q:kept[i+1],won:null});gala.wait=5;return
 }
 const mine=galaMine(),other=open.find(b=>b!==mine)
 if(other&&gala.watched<1){gala.watched++;gala.show=galaBout(other);return}
 if(mine){if(gala.mine!==mine){gala.mine=mine;gala.phase='appel';const foe=mine.p.me?mine.q:mine.p;galaBanner('À toi !',(galaRounds[gala.round+(3-Math.log2(gala.field.length))]||galaRounds[gala.round])+', contre '+foe.name);galaHorn(true)}return}
 for(const b of open)galaSettle(b,galaChance(b.p,b.q));gala.wait=3
}
function galaCrown(w){
 gala.champion=w;gala.phase='sacre';gala.left=26;const me=!!w.me;if(me){gala.book.titres++;keep.set('grandtournoi',gala.book);purse.coins+=150;savePurse();coinSound?.();a.cheerful=6}
 if(me||gala.enrolled||a.siege)galaBanner(me?'Le tournoi est à toi !':w.name+' l’emporte',me?'+150 pièces, ton nom rejoint le tableau':gala.theme.name);if(me||gala.enrolled||a.siege)galaHorn();cheer(1);signal('gala',{phase:'sacre',me})
}
function galaClock(d){
 if(gala.phase==='repos'){if(roam.active&&!roomNow&&!sheet&&!speech&&!pastime&&(gala.left-=d)<=0)galaCall()}
 else if(gala.phase==='annonce'){gala.left-=d;if(gala.left<60&&gala.hinted<1){gala.hinted=1;if(gala.enrolled)galaBanner('Dernier appel','Le tournoi commence dans une minute')}if(gala.left<=0){if(roam.active&&!roomNow)galaOpen();else gala.left=.5}}
 else if(gala.phase==='lice'){if(gala.show)galaSpar(d);else if((gala.wait-=d)<=0&&(roam.active||!gala.enrolled))galaNext();else if(gala.wait>1&&gala.round===0&&!gala.watched&&roam.active&&!roomNow&&here.z<19)gala.wait=min(gala.wait,3.5)}
 else if(gala.phase==='sacre'&&(gala.left-=d)<=0){gala.phase='repos';gala.left=1500;gala.show=null;galaHide();if(gala.oldMood){mood=gala.oldMood;gala.oldMood=null}}
}
const galaPair=[]
function galaKnight(i){
 if(galaPair[i])return galaPair[i]
 const p=fighter(i?red:blue,true);Object.assign(p,{x:0,z:0,h:0,k:'',u:0,d:.5,floor:0,walk:0,v:0,block:0,recoil:0,alt:0,spin:0,flash:0,rx:0,rz:0,pelvis:0,lastLeg:0,lastStep:-9,wobble:0,dodgeSide:1,tuck:0,calm:0,salute:0,force:0,loot:null,carry:null,second:false,air:null,look:null,armed:true})
 p.root.traverse(m=>{m.castShadow=false});p.accents.lamp.visible=false;const tag=document.createElement?.('div');if(tag){tag.className='tag gala';tag.innerHTML='<b></b><i><u></u></i>';$('#tags').append?.(tag)}p.tag=tag;galaPair[i]=p;return p
}
function galaBout(bout){
 const w=toWorld(galaRing.x,galaRing.z);[bout.p,bout.q].forEach((c,i)=>{const p=galaKnight(i),s=i?-1:1,e=toWorld(galaRing.x+s*3.3,galaRing.z);dress(p,{...c.look,...(gala.theme.lame?{lame:gala.theme.lame}:{})});equip(p,gala.theme.weapon||champions[c.k]?.weapon||'sword');p.root.traverse(m=>{m.castShadow=false});Object.assign(p,{x:e.x,z:e.z,h:atan2(e.x-w.x,e.z-w.z),k:'',u:0,hp:100,c,armed:true,salute:1.1,floor:0,rest:0,down:false,cheerful:0});p.root.position.set(p.x,0,p.z);for(const l of p.legs){l.px=null;l.swing=null}p.cape.reset?.();if(p.tag?.firstChild)p.tag.firstChild.textContent=c.name})
 const win=galaChance(bout.p,bout.q);cheer(.7);return {bout,win:win===bout.p?0:1,time:0,beat:2.2,orbit:Math.random()<.5?1:-1,end:0,turn:0}
}
function galaSpar(d){
 const s=gala.show,near=roam.active&&!roomNow&&here.z<26,ear=near?clamp(1.3-hypot(here.x,here.z)/24):0;s.time+=d;galaClear(near)
 const w=toWorld(galaRing.x,galaRing.z),P=galaPair
 for(let i=0;i<2;i++){
  const p=P[i],q=P[1-i],L=dist(p,q),h=angle(p,q);p.salute=max(0,p.salute-d);p.recoil=max(0,p.recoil-d*4);p.flash=max(0,p.flash-d);p.cheerful=max(0,(p.cheerful||0)-d)
  p.block=mix(p.block,p.guardFor>0?1:0,min(1,d*14));p.guardFor=max(0,(p.guardFor||0)-d)
  if(p.k){
   p.u+=d/p.d;const u=p.u
   if(p.k==='hit'){p.h+=angleDiff(h,p.h)*min(1,d*12);if(u<.42&&L>1.25)move(p,p.h,3.1*d);if(u>.36&&!p.done){p.done=true;galaTouch(p,q,p.plan,ear)}}
   else if(p.k==='evade')move(p,p.dir,8.6*sin(PI*min(1,u))*d)
   else if(p.k==='rush'){p.h+=angleDiff(h,p.h)*min(1,d*9);if(u>rushStart&&u<rushEnd&&L>1.1)move(p,p.h,10.5*d);if(u>rushStart&&!p.done&&L<1.5){p.done=true;galaTouch(p,q,p.plan,ear)}}
   else if(p.k==='hurt'||p.k==='fall')move(p,p.dir,p.force*max(0,1-u*2.2)*d)
   if(p.k==='fall'&&p.down)p.u=min(p.u,.5)
   if(p.u>=1){p.k='';p.u=0}
  }else if(!s.end&&s.time>1.8){
   p.h+=angleDiff(h,p.h)*min(1,d*7);const want=s.attack===i?1.4:s.attack===undefined?2.5:L,go=clamp((L-want)*1.5,-1,1)*2.7;move(p,p.h,go*d);move(p,p.h+PI/2,s.orbit*(i?1:1)*.85*d)
  }
  const o=toTown(p.x,p.z),R=hypot(o.x-galaRing.x,o.z-galaRing.z),m=galaRing.r-.75;if(R>m){const e=toWorld(galaRing.x+(o.x-galaRing.x)/R*m,galaRing.z+(o.z-galaRing.z)/R*m);p.x=e.x;p.z=e.z}
 }
 if(dist(P[0],P[1])<.82){const h=angle(P[0],P[1]),k=.82-dist(P[0],P[1]);move(P[0],h+PI,k/2);move(P[1],h,k/2)}
 if(s.end){if((s.end-=d)<=0){galaSettle(s.bout,s.win?s.bout.q:s.bout.p);const name=(s.win?s.bout.q:s.bout.p).name;gala.show=null;gala.wait=4.5;galaHide();if(near)say(name+' passe au tour suivant',2.4)}else if(s.end<4.6&&!P[s.win].k&&!P[s.win].salute)P[s.win].salute=1.1;return}
 if(s.time<2||(s.beat-=d)>0||P[0].k||P[1].k)return
 const i=s.attack??(Math.random()<.52?s.win:1-s.win),p=P[i],q=P[1-i];s.attack=i;const L=dist(p,q)
 const lunge=L>2.6&&Math.random()<.18;if(!lunge&&L>1.85)return
 s.attack=undefined;s.turn++;const lead=i===s.win,chance=Math.random(),pain=lead?.56:q.hp>34?.5:.2
 p.plan=chance<pain?'touche':chance<pain+.3?'garde':'esquive';p.k=lunge?'rush':'hit';p.u=0;p.d=lunge?moveTimes.rush:weaponStats[p.weapon].duration;p.done=false;p.second=!p.second;p.act=(p.act||0)+1
 if(p.plan==='garde')q.guardFor=p.d*.75;if(p.plan==='esquive')q.dodgeAt=p.d*(lunge?.5:.2);s.beat=.42+Math.random()*.75;if(Math.random()<.25)s.orbit*=-1
 if(p.plan==='esquive'){const h=angle(q,p)+PI/2*(Math.random()<.5?1:-1);q.k='evade';q.u=lunge?-.6:-.12;q.d=moveTimes.evade;q.dir=h;q.dodgeSide=sin(h-q.h)>0?1:-1;q.u=max(0,q.u)}
 if(ear>.05){tone(320,190,.12,'triangle',.03*ear);foley(1500,420,.17,.13*ear)}
}
function galaTouch(p,q,plan,ear){
 const s=gala.show,h=angle(p,q);if(!s||q.down)return
 if(plan==='garde'){q.recoil=1;burst(q,h+PI,'block');if(ear>.05){tone(976,860,.24,'triangle',.07*ear);foley(3300,480,.14,.2*ear)}return}
 if(plan==='esquive')return
 const lose=P2(q)!==s.win,n=lose?13+Math.random()*10:9+Math.random()*7;q.hp=max(lose?0:16,q.hp-n);q.flash=.2;q.dir=h;q.force=5;q.spin=Math.random()<.5?-1:1;burst(q,h,'hit');if(ear>.05){tone(155,43,.2,'triangle',.18*ear);foley(970,190,.18,.34*ear)}
 if(lose&&q.hp<=0){q.k='fall';q.u=0;q.d=moveTimes.fall;q.down=true;q.force=7;s.end=5.4;cheer(1);p.cheerful=5}else{q.k='hurt';q.u=0;q.d=moveTimes.hurt;if(Math.random()<.5)cheer(.35+.3*ear)}
}
const P2=q=>galaPair.indexOf(q)
function galaClear(near){
 for(const o of barrels)if(o.state==='ground'&&hypot(o.x,o.z)<galaRing.r+.9){o.state='away';gala.away.push(o)}
 const R=hypot(a.x,a.z),m=galaRing.r+.55;if(near&&R<m&&!a.air){const k=m/max(R,.01);a.x*=k;a.z*=k;if(R<.01)a.z=m}
}
function galaHide(){for(const o of gala.away.splice(0))if(o.state==='away')o.state='ground';for(const p of galaPair){p.root.visible=p.shadow.visible=false;p.accents.stars.visible=p.accents.swipe.visible=false;nommer14(p,false)}}
const galaSeen=V()
function galaDraw(d){
 const on=roam.active&&!roomNow&&gala.show&&here.z<30;if(!on){if(galaPair[0]?.root.visible)galaHide();return}
 for(const p of galaPair){p.root.visible=p.shadow.visible=true;p.floor=level(p.x,p.z);animate(p,d);p.cape.flush();p.accents.lamp.visible=false}
}
function galaEnter(){
 const m=gala.mine;if(!m)return;const foe=m.p.me?m.q:m.p,c=champions[foe.k];closeSheet();hush?.();gala.playing=true;gala.over=false;foeLook={name:foe.name,champion:c,look:{...foe.look,...(gala.theme.lame?{lame:gala.theme.lame}:{})}};bot=true;galaHide();if(typeof entree==='object')entree.faite=false;reset()
}
const galaStaging=staging;staging=()=>gala.playing?gala.theme.court:galaStaging()
function galaBack(){
 gala.playing=false;const go=()=>{roam.enter();const w=toWorld(1.2,7.6);a.x=w.x;a.z=w.z;here=toTown(a.x,a.z);a.floor=level(a.x,a.z);a.h=atan2(a.x,a.z);yaw=a.h;for(const l of a.legs){l.px=null;l.swing=null}a.root.position.set(a.x,a.floor,a.z);a.cape.reset?.();setOutside(false)};typeof veil==='function'?veil(go):go()
}
listeners.push((name,e)=>{
 if(name==='round'&&gala.playing){const m=gala.mine,foe=m.p.me?m.q:m.p,c=champions[foe.k];gala.over=false;if(c){skill=forceDe(c);manner=c.manner}equip(b,gala.theme.weapon||c?.weapon||'sword');if(gala.theme.weapon)equip(a,gala.theme.weapon);say(galaRounds[gala.round]+' · '+foe.name,2.6);el('#toTown',o=>o.textContent='Quitter');el('#again',o=>o.textContent='Rejouer')}
 if(name==='end'&&gala.playing&&!gala.over){
  if(e.draw){el('#again',o=>o.textContent='Rejouer la manche');return}
  gala.over=true;const m=gala.mine,me=m.p.me?m.p:m.q,foe=m.p.me?m.q:m.p;galaSettle(m,e.win?me:foe);gala.mine=null;gala.phase='lice';gala.wait=e.win?4:2.5;manner=null;skill=niveaux[niveau]
  setText('#verdict',e.win?galaRounds[gala.round]+(gala.round===2?' gagnée !':' gagnée !').replace(gala.round?'gagnée':'gagnée',gala.round?'gagnée':'gagné'):'Éliminé par '+foe.name);el('#again',o=>o.textContent='Suite du tournoi')
 }
 if(name==='town'){if(e.open){if(gala.playing&&!gala.over){gala.phase='appel'}gala.playing=false;if(gala.phase==='lice'&&gala.theme.mood)gala.oldMood??=mood,mood=gala.theme.mood}else{galaHide();if(gala.oldMood){mood=gala.oldMood;gala.oldMood=null}}}
 if(name==='draw')galaScreen()
})
el('#galaPill',o=>o.onclick=()=>{if(sheet||speech||pastime||roomNow)return;const to=doors.find(o=>o.id===(gala.phase==='annonce'?'galascene':'galalice'));if(hypot(here.x-to.x,here.z-to.z)<2.2)to.open();else guideTo?.(to)})
el('#again',o=>{const was=o.onclick;o.onclick=()=>{if(gala.playing&&gala.over)galaBack();else if(gala.playing)reset();else was?.()}})
let galaLast=0,galaText=''
function galaScreen(){
 const now=globalThis.performance?.now?.()??0,d=clamp((now-galaLast)/1000,0,.25);galaLast=now;if(!paused)galaClock(d);if(!paused)galaDraw(max(d,.004))
 const pill=$('#galaPill');if(!pill)return
 const live=roam.active&&!roomNow&&!sheet&&gala.phase!=='repos',s=!live?'':gala.phase==='annonce'?galaPresse()?(gala.enrolled?'Ta place est prise · ':'Tournoi dans ')+(gala.left>60?Math.ceil(gala.left/60)+' min':Math.ceil(gala.left)+' s'):'':gala.phase==='appel'?'À toi ! Entre en lice':gala.phase==='sacre'?(gala.champion.me?'Tu as gagné le tournoi':'Champion : '+gala.champion.name):'Tournoi · '+galaRounds[gala.round]
 if(s!==galaText){galaText=s;pill.hidden=!s;pill.textContent=s;pill.classList?.toggle('call',gala.phase==='appel')}
 for(const p of galaPair)if(p.tag&&p.root.visible){galaSeen.set(p.x,p.floor+2.55,p.z).project(camera);const seen=galaSeen.z<1&&abs(galaSeen.x)<1.1&&dist(p,a)<22;nommer14(p,seen,(galaSeen.x+1)*innerWidth/2,(1-galaSeen.y)*innerHeight/2);if(seen&&p.pv14!==p.hp){p.pv14=p.hp;p.tag.lastChild.firstChild.style.width=p.hp.toFixed(0)+'%'}}
}
const galaPresse=()=>gala.enrolled||gala.left>560||gala.left<60
function galaBanner(title,line){
 const o=$('#galaBanner');if(!o?.classList||!document.createElement||typeof setTimeout!=='function'){say(title+' · '+line,3);return}
 o.replaceChildren(make('strong','',title),make('span','',line));o.hidden=false;o.classList.remove('on');void o.offsetWidth;o.classList.add('on');clearTimeout(galaBanner.off);galaBanner.off=setTimeout(()=>{o.classList.remove('on');galaBanner.off=setTimeout(()=>o.hidden=true,620)},4200)
}
function galaHorn(short){const L=short?[392,523]:[392,392,523,659,523,659,784];if(typeof setTimeout!=='function')return;L.forEach((f,i)=>setTimeout(()=>{tone(f,f*1.004,i===L.length-1?.75:.2,'sawtooth',short?.022:.045);tone(f/2,f/2,i===L.length-1?.7:.18,'triangle',.05)},i*165))}
panes.gala=(body,cta)=>{
 body.className='pane gala';const g=gala,T=g.theme,list=make('div','field'),open=g.phase==='repos'||g.phase==='annonce',names=open?[...(g.field.length?g.field:Object.keys(champions).map(k=>({k,name:champions[k].name}))).slice(0,7),g.enrolled?galaMe():{name:'Ta place',free:true}]:g.field
 for(const c of names){const e=make('div','entrant'+(c.me?' me':'')+(c.out?' out':'')+(c.free?' free':''));if(c.k&&!R.software&&typeof HTMLCanvasElement==='function')e.append(portrait(c.k));e.append(make('span','',c.name));list.append(e)}
 body.replaceChildren(make('p','theme',g.phase==='repos'?'Aucun tournoi n’est annoncé pour l’instant.':T.name+'. '+T.note),list)
 $('#sheetNote').textContent=(g.book.titres?g.book.titres+(g.book.titres>1?' titres':' titre')+' à ton nom. ':'')+'Le vainqueur reçoit 150 pièces. Perdre n’enlève rien.'
 cta.hidden=false;cta.disabled=false
 if(g.phase==='repos'){cta.textContent='Faire sonner l’annonce';cta.onclick=()=>{galaCall();renderSheet()}}
 else if(g.phase==='annonce'){if(!g.enrolled){cta.textContent='M’inscrire';cta.onclick=()=>{galaEnroll();renderSheet()}}else{cta.textContent='Commencer sans attendre';cta.onclick=()=>{closeSheet();gala.left=0;galaOpen()}}}
 else if(g.phase==='appel'){cta.textContent='Entrer en lice';cta.onclick=galaEnter}
 else{cta.textContent='Voir les duels';cta.onclick=()=>{closeSheet();auxGradins.asseoir()}}
}
const galaSheet=say=>openSheet({id:'gala',name:'Le Grand Tournoi',who:'Aubin, héraut',tabs:['gala'],say,facing:0})
doors.push({id:'galascene',name:'Le Grand Tournoi',x:galaStage.x,z:galaStage.z-2.85,facing:0,open:()=>galaSheet(gala.phase==='annonce'?'Il reste '+galaClockText(gala.left)+'. Qui veut entrer en lice ?':gala.phase==='repos'?'Pas de tournoi pour l’heure. Dis un mot et je sonne.':'Les duels se jouent dans l’arène, au bout de la rue.')},
 {id:'galalice',name:'Le Grand Tournoi',x:0,z:8,facing:0,open(){if(gala.phase==='appel')galaEnter();else if(gala.phase==='lice')auxGradins.asseoir();else galaSheet(gala.show?gala.show.bout.p.name+' contre '+gala.show.bout.q.name+'.':'Le sable attend ses chevaliers.')}})
nodes.estrade=[galaStage.x,galaStage.z-2.9];links.push(['no','estrade'],['ne','estrade'])
for(const [n,x] of [['ne',4.3],['no',-4.3]]){const i=links.findIndex(l=>l[0]===n&&l[1]==='nord');if(i>=0)links.splice(i,1);nodes['cote'+n]=[x,77.8];links.push([n,'cote'+n],['cote'+n,'nord'])}
nodes.sable=[0,9.6];links.push(['passage','sable'])
wall(galaStage.x,galaStage.z,4.4,2.5,false);wall(galaStage.x,galaStage.z-1.55,1.7,.6,false)
quarter='coeur'
chantier(M=>{
 const s=galaStage;M.box(s.x,.24,s.z,4.4,.48,2.5,0x8a5a34,3);M.box(s.x,.5,s.z,4.5,.06,2.6,0xb07a44,11);M.box(s.x,.12,s.z-1.55,1.7,.24,.6,0x8a5a34,3);for(const f of [-1,1]){M.cyl(s.x+f*2.05,1.75,s.z+1.05,.06,.07,3.3,0x7a4d2c,3,8);M.ball(s.x+f*2.05,3.46,s.z+1.05,.1,.1,.1,brass,0,8);M.cyl(s.x+f*2.05,.85,s.z-1.1,.05,.06,.9,0x7a4d2c,3,7)}
 M.box(s.x,3.2,s.z+1.05,4.2,.09,.09,0x7a4d2c,3);for(let i=0;i<8;i++){const X=s.x-1.96+i*.49;M.sheet([[X,3.16,s.z+1.02],[X+.49,3.16,s.z+1.02],[X+.49,.62,s.z+1.0+.05*(i%2)],[X,.62,s.z+1.0+.05*((i+1)%2)]],i%2?0xf6ead0:0xc52323,9)}
 M.box(s.x+1.2,.98,s.z-.55,.6,.9,.4,0x9a6236,11);M.at(s.x+1.2,1.46,s.z-.6,0,()=>M.box(0,0,0,.66,.05,.46,0xf6ead0,0),{rx:-.35})
})
const galaGear=new Map()
function galaDress(){
 const on=roam.active&&!roomNow&&['lice','appel','sacre'].includes(gala.phase)&&here.z<34;for(const [T2,g] of galaGear)g.visible=on&&T2===gala.theme;if(!on||galaGear.has(gala.theme))return
 const {tint,trim}=gala.theme,g=group(town),M=new Mason(),r=galaRing.r+.15;g.userData.q='arene';M.lathe(0,.03,0,[[r-.06,-.002],[r+.05,.002]],0xfff6e0,0,48)
 for(const q of [.12,.82,1.69,2.39])M.at((r+.75)*sin(q),0,(r+.75)*cos(q),q+PI,()=>{M.cyl(0,1.95,.05,.045,.06,3.9,0x7a4d2c,3,7);M.ball(0,3.96,.05,.09,.09,.09,brass,4,8);M.box(0,3.6,0,1.02,.06,.06,0x7a4d2c,3);for(const f of [1,-1]){M.sheet([[-.44*f,3.56,-.02*f,0],[.44*f,3.56,-.02*f,0],[.44*f,2.0,-.02*f,.05],[0,1.62,-.02*f,.07],[-.44*f,2.0,-.02*f,.05]],tint,9,{single:true});M.sheet([[-.35*f,3.47,-.03*f,0],[.35*f,3.47,-.03*f,0],[.35*f,2.06,-.03*f,.05],[0,1.76,-.03*f,.07],[-.35*f,2.06,-.03*f,.05]],trim,9,{single:true});M.sheet([[-.27*f,3.38,-.04*f,0],[.27*f,3.38,-.04*f,0],[.27*f,2.12,-.04*f,.05],[0,1.89,-.04*f,.07],[-.27*f,2.12,-.04*f,.05]],tint,9,{single:true})}M.at(0,2.86,-.07,0,()=>craft.sun(M,.42,trim))})
 M.build(g);galaGear.set(gala.theme,g)
}
listeners.push(name=>{if(name==='draw')galaDress()})
//@@ panoplies.js
'use strict'
const panoplies={on:true,garde:false,vus:keep.get('rivaux',[]).filter?.(n=>typeof n==='string')||[],dernier:''}
const tenue9=(armure,heaume,cimier,cape,ecu,lame,blason)=>({armure,heaume,cimier,cape,ecu,lame,blason})
const passants=[
 {nom:'Le Heaume Rouge',mot:'Il rend coup pour coup'},
 {nom:'Brune la Faucheuse',mot:'Elle vise les jambes',arme:'axe',look:tenue9('ebene','barbute','flamme','nuit','targe','braise','renard'),manner:{ruse:'tournoie',speed:1.08,coeur:.6,gout:{fauche:3.2}}},
 {nom:'Odon Tête-de-Fer',mot:'Un marteau, une idée fixe',arme:'hammer',look:tenue9('viking','viking','cornes','foret','viking','claire','forge'),manner:{ruse:'tonnerre',speed:.9,calm:1.2,rush:.5,coeur:.95}},
 {nom:'Isabeau des Marais',mot:'Elle rompt, elle tourne, elle revient',arme:'sword',look:tenue9('jade','bec','eventail','foret','rose','mer','renard'),manner:{gout:{revers:1.9},ruse:'patience',speed:1.2,calm:.85,rush:.5,coeur:.12}},
 {nom:'Le Taureau d’Ambre',mot:'Il charge d’abord',arme:'axe',look:tenue9('gladiateur','gladiateur','eventail','levant','gladiateur','claire','soleil'),manner:{gout:{appuye:1.6},ruse:'charges',speed:1.12,rush:1,coeur:.9}},
 {nom:'Sœur Acier',mot:'Derrière son écu, elle attend',arme:'spear',look:tenue9('croise','croise','blanc','hermine','croise','rosee','rempart'),manner:{gout:{appuye:1.5},ruse:'riposte',guard:1.5,calm:1.12,far:2.7,rush:.3,coeur:.5}},
 {nom:'Perceval Sans-Selle',mot:'Toujours une lance d’avance',arme:'spear',look:tenue9('email','bec','panache','givre','targe','mer','croix'),manner:{gout:{appuye:1.6,fauche:.5},ruse:'estoc',speed:1.14,far:2.86,rush:.4,coeur:.35}},
 {nom:'Mahaut Poing-Dur',mot:'Elle te veut au sol',arme:'sword',look:tenue9('rose','barbute','ailes','pourpre','rond','rosee','forge'),manner:{gout:{fauche:1.7},ruse:'etreinte',speed:1.1,grapple:.55,coeur:.85}},
 {nom:'Renart le Bref',mot:'Trois pas, un coup, trois pas',arme:'sword',look:tenue9('bronze','loup','eventail','aurore','targe','claire','renard'),manner:{ruse:'glisse',speed:1.22,calm:.8,rush:.35,coeur:.1,gout:{revers:1.8}}},
 {nom:'La Dame de Braise',mot:'Sa lame ne refroidit jamais',arme:'sword',look:tenue9('dragon','loup','flamme','levant','rayon','braise','soleil'),manner:{gout:{plongeant:1.8},ruse:'feinte',speed:1.1,calm:.76,rush:.7,coeur:.75}},
 {nom:'Baudouin Double-Fond',mot:'Il lance tout ce qui roule',arme:'axe',look:tenue9('tonnelier','tonnelier','tonnelier','tonnelier','tonnelier','claire','forge'),manner:{gout:{revers:1.5},ruse:'tonneau',speed:1.1,hunt:true,barrel:.4,rush:.5,coeur:.4}},
 {nom:'Le Chevalier d’Ivoire',mot:'Pas une tache sur sa cape. Pour l’instant',arme:'sword',look:tenue9('neige','bec','ailes','hermine','ecu','rosee','croix'),manner:{gout:{plongeant:1.5},ruse:'riposte',guard:1.3,calm:1,rush:.6,coeur:.55}},
 {nom:'Gisèle Casse-Noix',mot:'Elle vise toujours la tête',arme:'hammer',look:tenue9('email','droit','couronne','echiquier','ecu','obsidienne','rempart'),manner:{ruse:'enfonce',speed:.94,calm:1.15,coeur:.8,gout:{plongeant:3.4}}},
 {nom:'Thierry des Brumes',mot:'Il regarde beaucoup, il frappe juste',arme:'sword',look:tenue9('argent','barbute','blanc','givre','rayon','mer','croix'),manner:{gout:{revers:1.7,plongeant:1.3},ruse:'patience',guard:1.25,calm:1.1,rush:.4,wit:.95,coeur:.45}},
 {nom:'Le Corbeau bleu',mot:'Il tourne avant de fondre sur toi',arme:'axe',look:tenue9('noir','noir','flamme','nuit','noir','obsidienne','renard'),manner:{gout:{appuye:1.6,fauche:1.4},ruse:'perchoir',speed:1.18,rush:.9,coeur:.3}},
 {nom:'Aude Tout-Droit',mot:'Elle n’a jamais reculé',arme:'spear',look:tenue9('or','droit','flamme','tournoi','ecu','braise','rempart'),manner:{gout:{appuye:1.8},ruse:'charges',speed:1.06,calm:.9,rush:.8,coeur:1}}]
const passantLibre=()=>panoplies.on&&bot&&!wire&&!tour&&!school&&!(typeof gala==='object'&&gala.playing)&&(!foeLook||!!foeLook.passant)
const signeTirage13=()=>[panoplies.dernier,panoplies.vus.length,!!purse.duels].join('|')
panoplies.prevoir=()=>{if(!passantLibre()||foeLook&&panoplies.garde)return foeLook?.passant||null;const p=panoplies.suivant;return p&&p.signe===signeTirage13()?p.r:(panoplies.suivant={signe:signeTirage13(),r:tirerPassant13()}).r}
function choisirPassant(){
 if(!passantLibre()){if(foeLook?.passant){foeLook=null;manner=null}return}
 if(foeLook&&panoplies.garde)return
 const q=panoplies.suivant,r=q&&q.signe===signeTirage13()?q.r:tirerPassant13();panoplies.suivant=null
 panoplies.dernier=r.nom;panoplies.garde=true;foeLook=r.look?{name:r.nom,look:{...starter,...r.look},passant:r}:{name:r.nom,look:null,passant:r}
}
function tirerPassant13(){
 const vieux=passants.find(r=>r.nom===panoplies.dernier),pareil=r=>r===vieux||!!vieux&&((r.arme||'sword')===(vieux.arme||'sword')||!!r.manner?.ruse&&r.manner.ruse===vieux.manner?.ruse)
 const reste=passants.filter(r=>!pareil(r)),neufs=reste.filter(r=>!panoplies.vus.includes(r.nom))
 const de=neufs.length&&Math.random()<.75?neufs:reste;return purse.duels?de[Math.floor(Math.random()*de.length)]:passants[0]
}
const maniere=()=>{const m=foeLook?.passant?.manner;return m?{...m,learns:skill>=.6}:null}
{const refaire=reset;reset=()=>{choisirPassant();if(foeLook?.passant)manner=maniere();refaire()}
 el('#reset',o=>o.onclick=()=>reset())}
listeners.push((name,e)=>{
 if(name==='round'&&foeLook?.passant){const r=foeLook.passant;manner=maniere();if(r.arme&&b.gear&&b.outfit==='armure')equip(b,r.arme);if(!r.look)undress(b)}
 if(name==='end'&&foeLook?.passant&&!wire){panoplies.garde=!e.win;el('#again',o=>o.textContent=e.win?'Rival suivant':'Revanche')}
 if(name==='round'&&!wire&&!tour)el('#again',o=>{if(['Rival suivant','Revanche'].includes(o.textContent))o.textContent='Rejouer'})
})
{const avant=bonus;bonus=e=>{const l=avant(e),r=foeLook?.passant;if(e.win&&r&&!wire&&!panoplies.vus.includes(r.nom)){panoplies.vus.push(r.nom);keep.set('rivaux',panoplies.vus);l.push(['Nouveau rival vaincu',15])}return l}}
//@@ halte.js
'use strict'
const halte={bancs,haut:.05}
{
 const marcher=gait,anime=animate
 gait=function(p,d,X,Z,height,flop){
  if(!p.siege||p.corps?.jambe){marcher(p,d,X,Z,height,flop);return}
  const k=p.siege;p.pelvis=mix(p.pelvis,0,.2)
  for(const l of p.legs){const {leg,thigh,shin,knee,foot,f}=l,b=.055*sin(t*1.7+f*.9)*k;leg.rotation.y=0;leg.position.set(f*mix(.222,.19,k),0,0)
   const hip=V(p.body.position.x*.66,height+.025,p.body.position.z*.72),ank=V(f*.03,.151+(.19+.05*abs(b)*8)*k,-(.33+b)*k),axis=ank.clone().sub(hip),bend=V(0,.4*k,-1).projectOnPlane(axis.clone().normalize()).normalize(),mid=hip.clone().lerp(ank,.5).addScaledVector(bend,Math.sqrt(max(.002,.34**2-axis.lengthSq()/4)))
   knee.position.copy(mid);l.b.knee.position.copy(mid);foot.position.copy(ank);foot.rotation.set((-.12+b*2.4)*k,-.1*f,0)
   jamber13(p,l,hip,mid,ank,bend)
   l.px=null;l.swing=null}
 }
 const rond=oui=>{const o=a.rond11??=a.shadow?.children?.find(o=>o.geometry?.type==='RingGeometry')||{};o.visible=oui}
 animate=function(p,d){anime(p,d);if(p===a){const c=p.siege>.4&&pastime?.kind==='banc';if(c!==!!p.sansRond){p.sansRond=c;rond(!c)}
   const m=p.cape,k=pastime?.dedans?p.siege||0:0;if(m&&k!==(m.rentre||0)){if(!m.rentre)m.fond=m.position.z;m.rentre=k;m.scale.set(1,1-.38*k,1-.55*k);m.position.z=m.fond-.05*k}}if(p.siege){p.rig.position.y+=((p.assise29??sieges.haut)-sieges.haut-halte.haut)*p.siege;p.body.rotation.x+=.07*p.siege}}
}
const auBanc=([x,z,c],u,w)=>[x+u*cos(c)-w*sin(c),z-u*sin(c)-w*cos(c)]
const occupe=(q,u)=>{const [x,z]=auBanc(q,u,.06);return folk.find(n=>!n.absent&&(n.assis||n.glisse)&&hypot(n.x-x,n.z-z)<sieges.ecart)}
const boutLibre=q=>{const u=(here.x-q[0])*cos(q[2])-(here.z-q[1])*sin(q[2])<0?-.46:.46;return (q.seul?[0]:[u,-u]).find(u=>!occupe(q,u))}
function asseoir(q){
 hush();goal=null;if(a.ride)dismount(a,true)
 const u=boutLibre(q)??0,voisin=q.seul?null:occupe(q,-u)
 pastime={kind:'banc',label:'Se lever',time:0,leve:0,de:[here.x,here.z],assis:auBanc(q,u,.06),debout:auBanc(q,u,.98),h:gateAngle+q[2],
  step(d){
   if(!this.leve){this.time+=d;if(this.time>.7&&controls().strength>.3)this.leve=.001}else this.leve+=d
   const k=this.leve?1-ease(this.leve/.5):ease((this.time-.12)/.5),p=this.leve?this.debout:this.de,x=mix(p[0],this.assis[0],k),z=mix(p[1],this.assis[1],k),w=toWorld(x,z)
   a.x=w.x;a.z=w.z;here={x,z};a.floor=ground(x,z);a.v=0;a.siege=k;a.h+=angleDiff(this.h,a.h)*min(1,d*9)
   if(!this.leve&&this.time-d<.6&&this.time>=.6){foley(260,150,.12,.16);say(voisin?'Tu t’assieds près de '+voisin.name:q.arbre?tilleul.mot():'Tu souffles un moment',q.arbre?3.4:1.8)}
   if(this.leve>=.5)this.end()
  },
  key(){if(!this.leve)this.leve=.001},end(){a.siege=0;pastime=null;hudKey='';for(const l of a.legs){l.px=null;l.swing=null}}}
 hudKey=''
}
{
 const chercher=findAction
 findAction=()=>{chercher();if(talkTo&&!talkTo.assis||nearShop||nearDoor||guestNear||pastime||roomNow||a.ride||typeof passe!=='undefined'&&passe)return
  const q=halte.bancs.map(b=>{const u=boutLibre(b);return [u===undefined?9:hypot(...auBanc(b,u,.75).map((v,i)=>v-[here.x,here.z][i])),b]}).filter(o=>o[0]<(talkTo?.55:1.05)).sort((x,y)=>x[0]-y[0])[0];if(q)talkTo=null;if(q)nearDoor={id:'banc',name:'S’asseoir',x:q[1][0],z:q[1][1],open(){asseoir(q[1])}}}
 listeners.push(name=>{if(name==='round'||name==='town'){a.siege=0;a.assise29=undefined}if(name==='draw'&&pastime?.kind==='banc')el('#leavePlay',o=>o.hidden=true)})
}
//@@ appuis.js
'use strict'
const appuis={on:true,vif:19,pas:5,tour:9}
{
 const axe9=V(),pli9=V(),mi9=V(),han9=V(),che9=V()
 function plier(p,l,tangage,lacet){
  axe9.copy(che9).sub(han9);const L=axe9.length();if(L>.655){che9.copy(han9).addScaledVector(axe9,.655/L);axe9.copy(che9).sub(han9)}
  const q=axe9.lengthSq();pli9.set(0,0,-1).addScaledVector(axe9,axe9.z/q);if(pli9.lengthSq()<1e-5)pli9.set(0,1,0);pli9.normalize();mi9.copy(han9).lerp(che9,.5).addScaledVector(pli9,sqrt(max(.002,.34**2-q/4)))
  l.knee.position.copy(mi9);l.b.knee.position.copy(mi9);l.foot.position.copy(che9);l.foot.rotation.set(tangage,lacet,0)
  jamber13(p,l,han9,mi9,che9,pli9)
  if(l.perdu){l.cap.position.copy(mi9);l.cap.quaternion.copy(l.thigh.quaternion)}
 }
 const reste=(p,r)=>{if(r.bond?.T&&r.time<r.bond.T)return r.bond.T-r.time;let T=.4;for(let i=0;i<3;i++){const D=r.vy*r.vy+35*(r.y-level(p.x+r.vx*T,p.z+r.vz*T));T=D>0?(r.vy+sqrt(D))/17.5:.02}return clamp(T,.01,3)}
 const poses={elan:[[.36,-.24,0,-.1],[.17,.32,0,-.62]],groupe:[[.41,-.2,.01,-.12],[.36,.03,.01,-.42]],recu:[[.2,-.19,.02,.16],[.165,.05,.02,.02]],pend:[[.2,.02,-.07,-.5],[.13,.07,-.07,-.62]],traine:[[.24,.17,-.06,-.72],[.17,.27,-.06,-.9]],brace:[[.32,-.2,-.03,.12],[.27,-.12,-.03,.1]],pique:[[.33,.34,0,-1.05],[.26,.4,0,-1.2]]}
 const melange=(k,...W)=>{const o=[0,0,0,0];for(const [n,w] of W)for(let i=0;i<4;i++)o[i]+=poses[n][k][i]*w;return o}
 const corps6=fight.corps;fight.corps=(p,d)=>{
  const o=corps6?.(p,d)||null,vol=!!p.air;if(p.vol8&&!vol)p.atterri9=t;p.vol8=vol
  const reste9=appuis.on&&p.k==='leap'&&!vol?sin(PI*p.u)*(1-ease((t-(p.atterri9??-9))/.085)):0;p.amorti9=.2*reste9;if(!reste9)return o
  const q=o||{px:0,py:0,pz:0,rx:0,ry:0,rz:0,tx:0,ty:0,tz:0};q.py+=.2*reste9;q.rx+=.3*reste9;return q
 }
 const marche=gait
 gait=function(p,d,X,Z,height,flop){
  const r=p.air,k=p.k,vol=appuis.on&&!p.ride&&!p.siege&&k!=='fall'&&(r&&(r.leap||r.but)||k==='cable'||k==='plonge')
  if(!vol){
   p.vol9=null;const q=p.tuck;if(appuis.on){p.tuck=0;const v=hypot(X,Z)/d*(1-flop);if(v>1.2)for(const l of p.legs){const s=l.swing,D=clamp(.5/v,.087,.237);if(s&&s.duration>D){s.time*=D/s.duration;s.duration=D}}}
   marche(p,d,X,Z,height+(p.amorti9||0),flop);p.tuck=q;return}
  let e=p.vol9;if(!e){const [A,B]=p.legs;e=p.vol9={mene:(p.corps?.jambe||0)===A.f?B.f:(p.corps?.jambe||0)===B.f?A.f:A.foot.position.z<=B.foot.position.z?A.f:B.f,L:p.legs.map(l=>[l.foot.position.x,l.foot.position.y,l.foot.position.z,l.foot.rotation.x,l.foot.rotation.y])}}
  p.pelvis*=Math.exp(-d*14);p.bond=0;const h9=p.h+p.pelvis,cs=cos(h9),sn=sin(h9),fin=1-Math.exp(-d*appuis.vif)
  let W
  if(k==='cable'){const c=r?.cable,part=c?(c.u1-r.u)*c.L/max(1,r.v):1,recu=ease((.34-part)/.2),tire=clamp(-(r?.ang||0)/.4);W=[['pend',(1-recu)*(1-tire)],['traine',(1-recu)*tire],['brace',recu]]}
  else if(k==='plonge'){const w=r?ease((r.time-r.t0)/.12):ease((p.u-.3)/.2);W=[['groupe',1-w],['pique',w]]}
  else{const T=reste(p,r),u=r.time/(r.time+T),a9=1-ease((u-.08)/.3),c9=ease((.24-T)/.17);W=[['elan',a9*(1-c9)],['groupe',(1-a9)*(1-c9)],['recu',c9]]}
  p.legs.forEach((l,i)=>{
   const f=l.f,S=e.L[i],o=melange(f===e.mene?0:1,...W),b=k==='cable'?.035*sin(t*3.7+f*1.1):0
   const but=[f*(.03+o[2]),o[0],o[1]+b,o[3]+b*2,-.08*f],D9=but.map((v,j)=>(v-S[j])*fin),L9=hypot(D9[0],D9[1],D9[2]),k9=min(1,appuis.pas*d/(L9||1)),m9=appuis.tour*d;for(let j=0;j<5;j++)S[j]+=j<3?D9[j]*k9:clamp(D9[j],-m9,m9)
   l.leg.rotation.y=p.pelvis;l.leg.position.set(cos(p.pelvis)*f*.222,0,-sin(p.pelvis)*f*.222)
   han9.set(p.body.position.x*.66,height+.025,p.body.position.z*.72);che9.set(S[0],S[1],S[2])
   if(l.f===(p.corps?.jambe||0))che9.set(f*.02,.4,l.bande?.2:-.17)
   plier(p,l,S[3],S[4])
   const x=l.foot.position.x+f*.222,z=l.foot.position.z;l.px=p.x+cs*x+sn*z;l.pz=p.z-sn*x+cs*z;l.heading=h9;l.swing=null})
  p.lastLeg=0;p.lastStep=t
 }
}
//@@ logements.js
'use strict'
class Menuisier extends Mason{vert(x,y,z,nx,ny,nz,u,v,l,sw,g,k){return super.vert(x,y,z,nx,ny,nz,u,v,l===4?0:l,sw,g,k)}}
const foyers={
 fil:{nom:'Chez Odile et Aldric',gens:['odile','aldric'],q:'ouest',ou:['place',-.52],u:1.078,arc:true,c:0x7a2a8c,f:[-1.127,1.62,1.25,1.06,1]},
 feu:{nom:'Chez Garin, Jehanne et Milo',gens:['garin','jehanne','milo'],q:'est',ou:['place',.5],u:-1.078,arc:false,c:0x3f4452,f:[1.127,1.62,1.25,1.06,1]},
 veille:{nom:'La cellule de Sœur Isaure',gens:['isaure'],q:'mer',ou:['tour',63.3,120],u:0,arc:true,c:0x2a6fb0,tour:true},
 trompe:{nom:'La tour d’Aubin',gens:['aubin'],q:'mer',ou:['tour',70.7,60],u:0,arc:true,c:0xb52a2a,tour:true},
 serre:{nom:'Chez Mahaut et Florimond',gens:['mahaut','florimond'],q:'rue',ou:['rue',3.05,38.9,1],u:1.166,arc:true,c:0xe0608a,f:[-1.219,1.62,1.25,1.06]},
 etoiles:{nom:'Chez Ysée et Tibère',gens:['ysee','tibere'],q:'rue',ou:['rue',3.05,44.1,1],u:-1.078,arc:true,c:0x1d2a5c,f:[1.127,1.62,1.25,1.06]},
 lavoir:{nom:'Chez Nine et Bertrande',gens:['nine','bertrande'],q:'rue',ou:['rue',-3.05,38.7,-1],u:-1.078,arc:true,c:0x5fa8c4,f:[1.127,1.62,1.25,1.06]},
 gradins:{nom:'Chez Anselme, Clarisse et Lison',gens:['anselme','clarisse','lison'],q:'rue',ou:['rue',-3.05,43.9,-1],u:1.144,arc:false,c:0xc9982c,f:[-1.196,1.62,1.25,1.06]},
 plumes:{nom:'Chez Basile',gens:['basile'],q:'mer',ou:['descente',-1],u:-1.1,arc:false,c:0x2f8f6a,f:[1.15,1.62,1.25,1.06]},
 soupe:{nom:'Chez Colas, Thibaud et Martin',gens:['colas','thibaud','martin'],q:'mer',ou:['descente',1],u:-1.1,arc:true,c:0x6d9a48,f:[1.15,1.62,1.25,1.06]},
 epices:{nom:'Chez Safiya',gens:['safiya'],q:'quai',ou:['quai',62,0],u:-.99,arc:true,c:0xe0a03c,f:[1.035,1.62,1.215,1.06]},
 cabane:{nom:'Chez Goulven',gens:['goulven'],q:'quai',ou:['quai',57.3,1],u:1.056,arc:false,c:0x2f7391,f:[-1.104,1.62,1.25,1.06,1]},
 tablee:{nom:'Chez Rozenn et Yann',gens:['rozenn','yann'],q:'quai',ou:['quai',52.4,0],u:1.078,arc:true,c:0xf0c040,f:[-1.127,1.62,1.25,1.06]},
 cabine:{nom:'Chez Maëlle et Dame Brune',gens:['maelle','brune'],q:'quai',ou:['quai',72,0],u:.99,arc:true,c:0x1f2f55,f:[-1.035,1.62,1.215,1.06]},
 copeaux:{nom:'Chez Pernelle et Guilhem',gens:['pernelle','guilhem'],q:'quai',ou:['quai',76.8,1],u:-1.078,arc:true,c:0xe0702f,f:[1.127,1.62,1.25,1.06]},
 craie:{nom:'Chez Hermine et Eudes',gens:['garde1','garde2'],q:'quai',ou:['quai',81.8,0],u:1.1,arc:true,c:0x28506f,f:[-1.15,1.62,1.25,1.06,1]}}
const auComptoir={ondine:'taverne',groslouis:'taverne',aubry:'boulangerie',perrine:'boulangerie',sibylle:'apothicaire'}
const logis14=new Map(),foyerDe=id=>{let k=logis14.get(id);if(k===undefined)logis14.set(id,k=Object.keys(foyers).find(k=>foyers[k].gens.includes(id))||auComptoir[id]||null);return k}
listeners.push(nom=>{if(nom==='ready'||nom==='town')logis14.clear()})
for(const F of Object.values(foyers)){
 const [l,x,z,s]=F.ou;let X,Z,ry,y=0
 if(l==='place'){X=(square.r+.9)*sin(x);Z=square.z+(square.r+.9)*cos(x);ry=x}
 else if(l==='rue'){const m=slant(z);X=x+mid(z);Z=z;ry=s>0?atan2(1,-m):atan2(-1,m)}
 else if(l==='descente'){X=pente8.x;Z=67+x*3.215;ry=x>0?0:PI;y=pente8.y(x)}
 else if(l==='quai'){X=28-z*.03;Z=x;ry=-PI/2;y=quayLevel+z*.012}
 else{ry=z*PI/180;X=17.4-1.47*sin(ry);Z=x-1.47*cos(ry)}
 F.w=1.04;F.h=2.2;F.X=X;F.Z=Z;F.ry=ry;F.y=y;F.at=(u,z)=>({x:X+u*cos(ry)+z*sin(ry),z:Z-u*sin(ry)+z*cos(ry)});F.ang=F.but=F.lueur=0
}
const pasDePorte7={
 fil(M,r,sol){craft.sign(M,-.86,2.77,.8,m=>{for(const f of [-1,1]){m.box(f*.06,.07,0,.04,.32,.03,0xd8e2f0,4,{rz:f*.3});rond5(m,f*.1,-.15,0,.055,.018,0xf0c04a,10)}});for(const [x,c,h] of [[.94,0x7a2a8c,.95],[1.10,0xf6c244,.8],[1.23,0xc52323,.66]])M.cyl(x,sol(x,-.2)+h/2,-.2,.075,.075,h,c,9,9,{rx:-.08});for(let i=0;i<7;i++)M.sheet([[-.62+i*.2,2.36,-.215],[-.42+i*.2,2.36,-.215],[-.52+i*.2,2.16,-.235,.01]],[0x7a2a8c,0xf6c244,0xe2572f][i%3],9);M.strand([[-.80,2.41,-.15],[-.62,2.362,-.217],[.10,2.36,-.217],[.78,2.362,-.217],[.96,2.41,-.03]],()=>.007,0xf6ead0,9,3)},
 feu(M,r,sol){M.at(0,2.42,-.29,0,()=>{const p=[];for(let i=0;i<=10;i++){const v=-2.3+4.6*i/10;p.push([.17*sin(v),.17*cos(v),0])}tube5(M,p,.032,0x6b7389,4,7);for(let i=0;i<5;i++)M.ball(.17*sin(-1.8+i*.9),.17*cos(-1.8+i*.9),-.034,.012,.012,.008,0x2a2430,0,4)});M.at(1.08,sol(1.08,-.28),-.28,0,()=>{M.box(0,.12,0,.3,.24,.2,0x565e72,4,{soft:.2});M.box(0,.28,0,.42,.1,.18,0x6b7389,4,{soft:.12})});for(const [x,s,c] of [[-1.0,1,0xb9603c],[-1.24,.7,0x3f7f8f]])M.at(x,sol(x,-.26),-.26,0,()=>craft.jug(M,0,0,0,s*1.15,c,0xf0dcb4));M.at(-1.06,sol(-1.06,-.62),-.62,.5,()=>{M.box(0,.06,0,.24,.12,.13,0xd9b27a,11);for(const s of [-1,1])for(const q of [-1,1])M.cyl(s*.13,.05,q*.045,.045,.045,.03,0x8a5a34,3,8,{rz:PI/2})})},
 veille(M,r,sol){for(const s of [-1,1])M.at(s*1.06,sol(s*1.06,-.2),-.2,0,()=>{M.lathe(0,0,0,[[.15,0],[.17,.2],[.2,.24]],0xc3ccdb,4,12);M.box(0,.14,-.17,.22,.035,.02,ink);futaie.touffe?M.ball(0,.3,0,.17,.12,.17,0x6f9a55,6,8,{bump:.1}):0;for(let i=0;i<7;i++)M.ball(.12*sin(i*2.4),.36+.03*(i%2),.12*cos(i*2.4),.035,.035,.035,i%2?0xffffff:0x8ab0e8,0,5)});M.strand([[0,2.78,.26],[0,2.88,.02],[0,2.90,-.26],[0,2.84,-.39],[0,2.72,-.41]],()=>.013,iron,4,5);M.at(0,2.5,-.41,0,()=>{M.lathe(0,-.1,0,[[.02,.34],[.06,.3],[.09,.16],[.15,.02],[.16,0]],brass,4,12);M.ball(0,-.12,0,.035,.035,.035,iron,4,6);M.strand([[0,-.14,0],[.02,-.28,-.01],[0,-.42,0]],()=>.008,0xc9a870,9,4)})},
 trompe(M,r,sol){autour7(M,-.94,()=>craft.banner(M,0,2.5,.42,1.0,0xb52a2a,m=>craft.sun(m,.3)));autour7(M,.94,()=>craft.banner(M,0,2.5,.42,1.0,0xf0c04a,null));for(const x of [-.2,.08])M.box(x,2.515,.02,.022,.022,.45,iron,4);M.at(0,2.52,-.25,0,()=>{tube5(M,[[-.3,0,0],[.1,.02,0],[.24,.03,0]],.018,brass,4,7);M.lathe(.24,.03,0,[[.018,0],[.03,.06],[.1,.14]],brass,4,11,{rz:-PI/2});M.sheet([[-.18,0,-.0],[.06,0,-.0],[.06,-.24,.0,.012],[-.06,-.3,.0,.014],[-.18,-.24,.0,.012]],0x1f4d9c,9)});M.at(.98,sol(.98,-.26),-.26,.2,()=>{for(let i=0;i<3;i++)M.cyl(-.07+i*.07,.3,.02*(i%2),.032,.032,.6,[0xf6ead0,0xe0c890,0xf6ead0][i],0,8,{rz:.06*(i-1)});M.lathe(0,0,0,[[.12,0],[.15,.22],[.13,.22]],0x9a6a3c,3,11)})},
 serre(M,r,sol){for(let i=0;i<17;i++){const v=-1.7+i*3.4/16,x=.74*sin(v),y=1.62+.86*cos(v);M.ball(x,y,-.2,.1,.085,.07,i%2?0x5f8f3f:0x7dab49,6,6,{sway:.004});if(i%2===0)M.ball(x+.03*sin(i),y+.03,-.27,.052,.05,.03,pick([0xe8483f,0xf59ab8,0xffffff,0xf6c244],i>>1),0,6)}for(const [x,s] of [[-1.08,1.1],[1.05,.95],[1.32,.7]])craft.pot(M,x,-.3,r,s,sol(x,-.3),x>0?0x7dab49:0xe0608a);M.at(-1.0,1.5,-.13,0,()=>{M.ball(0,-.02,-.02,.09,.11,.04,0xb9762f,11,9);M.box(0,.2,-.03,.03,.3,.02,oak,3)},{rz:.3})},
 etoiles(M,r,sol){for(let i=0;i<9;i++){const v=-1.25+i*2.5/8,q=i===4?.085:.05,x=.76*sin(v),y=1.66+.82*cos(v);M.sheet(Array.from({length:10},(_,k)=>{const b=k*tau/10,e=k%2?q*.42:q;return [x+e*sin(b),y+e*cos(b),-.23]}),i%2?0xcfe0ff:0xffd35a,4)}M.at(-1.06,sol(-1.06,-.26),-.26,.2,()=>{[[0x7a2a2a,.36],[0x2f6f5a,.32],[0xc98a3c,.34],[0x3f4f8a,.28]].forEach(([c,w],i)=>M.box(.01*(i%2),.045+i*.085,0,w,.08,.24,c,9,{ry:.12*(i-1.5)}));M.at(.02,.36,0,0,()=>M.lathe(0,0,0,[[.05,0],[.03,.02],[.07,.09],[.08,.13]],0xf6ead0,4,10))});M.at(1.1,sol(1.1,-.3),-.3,0,()=>{for(let i=0;i<3;i++){const v=i*2.1;M.strand([[0,.72,0],[.24*sin(v),0,.2*cos(v)]],()=>.016,0x8a5a34,3,5)}M.cyl(0,.84,-.06,.05,.065,.5,brass,4,9,{rx:-1.0})})},
 lavoir(M,r,sol){M.at(-1.12,sol(-1.12,-.3),-.3,0,()=>{M.lathe(0,0,0,[[.24,0],[.28,.26],[.26,.27]],0x9a6a3c,3,13);M.lathe(0,.16,0,[[.262,-.016],[.275,0],[.262,.016]],iron,4,13);M.disc(0,.22,0,.255,0x9fd8ea,0,13);for(let i=0;i<9;i++)M.ball(.16*sin(i*2.4),.25+.02*(i%2),.16*cos(i*2.4),.05,.04,.05,0xffffff,0,6)});M.at(1.07,sol(1.07,-.26),-.26,0,()=>craft.basket(M,0,0,0,r,(x,y,z)=>{for(let i=0;i<5;i++)M.ball(x+.09*sin(i*1.3),y+.05,z+.09*cos(i*1.3),.11,.05,.1,[0xffffff,0x9fc4dd,0xf6e6c4,0xe8a08a,0xffffff][i],9,7)}));tube5(M,[[-1.3,2.42,-.3],[0,2.32,-.34],[1.3,2.42,-.3]],.008,0xd9bf8e,9,3);[[-1.0,.3,0xffffff],[-.6,.22,0xe8a08a],[.55,.26,0x9fc4dd],[.95,.34,0xf0d27a]].forEach(([x,h,c])=>{M.sheet([[x-.13,2.38,-.31,0],[x+.13,2.38,-.31,0],[x+.13,2.38-h,-.31,.03],[x-.13,2.38-h,-.31,.03]],c,9);for(const s of [-1,1])M.box(x+s*.1,2.39,-.32,.012,.05,.016,0xd9a86a,3)})},
 gradins(M,r,sol){M.at(0,2.46,-.28,0,()=>{for(const s of [-1,1]){const z=s*.013;M.box(0,0,z-.02,.03,.62,.02,0xdfe8f4,4,{rz:s*.9});M.box(s*.17,-.135,z-.03,.12,.03,.03,brass,4,{rz:s*.9+PI/2})}M.ball(0,0,-.04,.075,.075,.02,0xffc84a,4,10)});M.at(-1.11,sol(-1.11,-.24),-.24,0,()=>{M.box(0,.28,0,.46,.56,.34,0xe0b45a,11);M.box(0,.6,0,.52,.06,.4,0xf6ead0,10);craft.baguette?0:0;M.lathe(-.08,.63,0,[[.06,0],[.02,.04],[.02,.09],[.08,.17],[.085,.22]],0xffc84a,4,11)});M.at(1.07,sol(1.07,-.3),-.3,.4,()=>{M.box(0,.36,0,.06,.72,.04,0xf6ead0,3);M.box(0,.6,-.03,.4,.26,.02,0x2f3a34,0);for(let i=0;i<3;i++)M.box(-.1+i*.1,.62,-.045,.018,.14,.004,0xffffff);M.box(.0,.62,-.046,.3,.014,.004,0xffffff,0,{rz:.4})});for(let i=0;i<3;i++)M.ball(1.02+.12*i,sol(1.02+.12*i,-.64-.05*i)+.05,-.64-.05*i,.05,.05,.05,[0xc52323,0x1f4d9c,0xf6c244][i],0,8)},
 plumes(M,r,sol){M.at(-.9,2.35,-.24,0,()=>{M.box(0,0,0,.34,.36,.28,0xb98a5a,11);for(const s of [-1,1])M.box(s*.12,.24,0,.32,.04,.36,0x2f8f6a,3,{rz:-s*.7});M.cyl(0,-.02,-.145,.07,.07,.01,0x1c1418,0,10,{rx:PI/2});M.cyl(0,-.14,-.2,.012,.012,.12,oak,3,5,{rx:PI/2});M.ball(0,-.06,-.22,.05,.05,.07,0x4f9fd8,0,8);M.ball(0,.0,-.26,.035,.035,.035,0x4f9fd8,0,7)});M.at(1.07,sol(1.07,-.28),-.28,0,()=>{M.cyl(0,.5,0,.022,.03,1,oak,3,6);M.lathe(0,1.0,0,[[.02,0],[.2,.03],[.21,.07],[.19,.07]],0xb98a4c,3,12);for(let i=0;i<9;i++)M.ball(.12*sin(i*2.4),1.06,.12*cos(i*2.4),.02,.015,.02,0xf0d27a,0,4);M.ball(-.13,1.14,0,.05,.055,.08,0xe2572f,0,8,{ry:1.2});M.ball(-.18,1.2,0,.035,.035,.035,0xe2572f,0,7)});for(let i=0;i<5;i++)plume5(M,[-.24+i*.12,2.34,-.28],.24,-.1,(i-2)*-.35,[0x2f8f6a,0xf0a03c,0x4f9fd8,0xf0a03c,0x2f8f6a][i],0xf6ead0,.035)},
 soupe(M,r,sol){craft.sign(M,-.86,2.72,.8,m=>{m.lathe(0,-.18,0,[[.09,0],[.17,.1],[.18,.22],[.16,.22]],0x3b3f55,4,13,{sz:.45});for(let i=0;i<3;i++)m.strand([[-.08+i*.08,.08,0],[-.05+i*.08,.16,0],[-.09+i*.08,.25,0]],u=>.014*(1-u*.7),0xffffff,0,4)});M.at(1.08,sol(1.08,-.3),-.3,0,()=>{craft.crate(M,0,0,.42,0,.1);craft.cabbage(M,-.08,.42,.02,.12);craft.pumpkin(M,.11,.42,-.04,.1)});M.at(-1.06,sol(-1.06,-.26),-.26,0,()=>{craft.wheel(M,0,0,0,.2,.13,0xd99a3a,0xf6d778,{});craft.wheel(M,.02,.13,0,.17,.12,0xb8482c,0xf4dc92,{cut:.9,turn:.4})});tube5(M,Array.from({length:11},(_,i)=>{const v=-2.3+.46*i;return [.125*sin(v),2.46-.125*cos(v),-.222]}),.024,iron,4,7)},
 epices(M,r,sol){for(const [x,c] of [[-1.03,0xc9482f],[1.42,0xe8c23c],[1.03,0x5f8f3f]])craft.spice(M,x,sol(x,-.3),-.3,.17,c);for(let i=0;i<5;i++){const x=-.6+i*.3,y=2.42-.05*abs(i-2);M.cyl(x,y+.05,-.24,.005,.005,.14,0xd9bf8e,9,3);M.lathe(x,y-.16,-.24,[[0,0],[.05,.03],[.065,.09],[.03,.15]],[0xe2572f,0xf0b43c,0x9a2a4a,0xf0b43c,0xe2572f][i],9,8);M.lathe(x,y-.0,-.24,[[.03,0],[.045,.03]],0xf6ead0,9,7)}M.strand([[-.82,2.34,-.15],[-.6,2.435,-.24],[-.3,2.485,-.24],[0,2.535,-.24],[.3,2.485,-.24],[.6,2.435,-.24],[.82,2.34,-.15]],()=>.006,0xd9bf8e,9,3);M.ball(0,2.54,-.22,.016,.016,.03,iron,4,5);M.at(1.76,sol(1.76,-.26),-.26,0,()=>craft.jug(M,0,0,0,1.2,0x2f7f8f,0xf0c04a))},
 cabane(M,r,sol){M.at(0,2.44,-.32,0,()=>craft.fish(M,.05,0,0,0,.6,0x6f9fb8,{h:.34,rz:0}),{rx:-PI/2});for(const [x,c] of [[-.9,0xe2572f],[-1.08,0xf6ead0],[-1.22,0x2f7391]]){M.ball(x,1.62-.12*abs(x+1.05),-.17,.075,.09,.075,c,0,8);M.cyl(x,1.86,-.15,.006,.006,.34,0xd9bf8e,9,3)}M.at(1.07,sol(1.07,-.28),-.28,0,()=>{M.lathe(0,0,0,[[.18,0],[.22,.3],[.2,.31]],0x9a7a48,9,11);for(let i=0;i<4;i++)M.lathe(0,.06+i*.07,0,[[.19+.012*i,-.01],[.2+.012*i,0],[.19+.012*i,.01]],0x7a5a34,9,11);M.box(-.05,.56,.0,.02,.9,.02,0x9a6a3c,3,{rz:.14});tube5(M,[[-.11,1.0,0],[-.2,.8,-.06],[-.14,.62,-.04]],.004,0xffffff,0,3)});M.at(-1.06,sol(-1.06,-.28)+.028,-.28,0,()=>{for(let i=0;i<4;i++)rond5(M,0,0,-.045*i,.17-.012*i,.026,i%2?0xc9a870:0xd9bf8e,12,{l:9})},{rx:PI/2})},
 tablee(M,r,sol){M.at(0,2.42,-.235,0,()=>{M.lathe(0,0,0,[[.0,-.02],[.17,-.02],[.19,.015],[.17,.015]],0xc9713c,4,14,{rx:PI/2});M.box(.3,0,0,.26,.04,.02,iron,4)});for(const [x,c] of [[-1.07,0x2f7391],[1.07,0xf0c040]])M.at(x,sol(x,-.28),-.28,0,()=>{M.lathe(0,0,0,[[.15,0],[.2,.26],[.21,.3],[.19,.3]],c,4,12);for(let i=0;i<8;i++){const v=i*tau/8;M.box(.193*sin(v),.18,-.193*cos(v),.05,.05,.01,0xf6ead0,4,{ry:-v,rz:PI/4})}for(let i=0;i<9;i++)M.ball(.13*sin(i*2.4),.36+.03*(i%3),.13*cos(i*2.4),.07,.06,.07,i%3?0x7dab49:0xe2572f,i%3?6:0,6)});M.at(-1.56,sol(-1.56,-.34),-.34,.3,()=>{M.box(0,.32,0,.34,.05,.3,0x2f7391,3);for(const s of [-1,1])for(const q of [-1,1])M.box(s*.13,.15,q*.11,.04,.3,.04,0x2f7391,3)})},
 cabine(M,r,sol){M.at(0,2.46,-.24,0,()=>{for(let i=0;i<8;i++){const v=i*PI/4;M.cyl(.13*sin(v),.13*cos(v),0,.012,.012,.26,0x8a5a34,3,5,{rz:-v});M.ball(.27*sin(v),.27*cos(v),0,.022,.022,.022,brass,4,5)}rond5(M,0,0,0,.17,.022,0x8a5a34,16,{l:3});M.ball(0,0,-.02,.05,.05,.03,brass,4,8)});M.at(-1.06,sol(-1.06,-.26),-.26,0,()=>{craft.barrel;M.lathe(0,0,0,[[.16,0],[.2,.26],[.17,.52]],0xa8703f,3,12);for(const k of [.09,.42])M.lathe(0,k,0,[[.178,-.018],[.19,0],[.178,.018]],iron,4,12);M.disc(0,.51,0,.165,0x8f5a34,11,12);for(const s of [-.5,.4])M.at(.03*s,.52,.02,0,()=>{M.box(0,.34,0,.03,.62,.012,0xdfe8f4,4);M.box(0,.68,0,.16,.03,.03,brass,4);M.cyl(0,.76,0,.016,.016,.12,0x5a2f2a,9,5)},{rz:s*.35})});M.at(1.05,sol(1.05,-.3),-.3,0,()=>{M.strand([[0,.72,0],[0,.14,0]],()=>.026,iron,4,6);for(const a of [-.16,.16])M.strand([[0,.16,0],[a*.6,.05,0],[a*1.3,.16,0]],()=>.026,iron,4,6);M.box(0,.62,0,.3,.035,.035,0x8a5a34,3);rond5(M,0,.78,0,.05,.012,iron,9)})},
 copeaux(M,r,sol){M.box(-.62,1.2,-.24,.07,2.4,.07,0xd9a86a,3,{rz:.035});M.box(.62,1.2,-.24,.07,2.4,.07,0xd9a86a,3,{rz:-.02});M.box(0,2.46,-.265,1.5,.09,.09,0xc98f56,3,{rz:.03});M.at(1.3,sol(1.3,-.3),-.3,0,()=>{for(const s of [-1,1])M.box(0,.3,s*.14,.62,.04,.05,0xb98350,3,{rz:s*.0});for(const f of [-1,1])for(const s of [-1,1])M.box(f*.22,.2,s*.13,.05,.44,.05,0xb98350,3,{rx:s*.3});M.box(0,.34,0,.7,.045,.13,0xe0b87a,3);M.box(.12,.42,0,.2,.1,.07,0x8a5a34,3);for(let i=0;i<7;i++)rond5(M,-.3+i*.1,.03,.12*sin(i*2),.035,.006,0xf0cf96,7)});M.at(-1.07,sol(-1.07,-.3),-.3,.2,()=>{for(let i=0;i<4;i++)M.lathe(-.12+i*.08,.0+.0*i,.05*(i%2),[[.05,0],[.07,.1],[.06,.11]],[0xc9713c,0x6b7590,0xb9603c,0x3f7f8f][i],4,9);for(let i=0;i<3;i++)M.at(-.08+i*.09,.12,-.02,0,()=>{tube5(M,[[0,0,0],[.02,.34,0]],.009,0xd8e2f0,4,4);M.ball(.022,.38,0,.028,.042,.01,0xd8e2f0,4,7)},{rz:.12*(1-i)})})},
 craie(M,r,sol){for(const s of [-1,1]){const c=s<0?0x1f4d9c:0xb52a2a;M.at(0,0,-.13,0,()=>craft.banner(M,s*1.2,2.42,.34,.9,c,m=>craft.sun(m,.25)))}for(let i=0;i<5;i++){const z=-.72-.2*i;M.box(0,sol(0,z)+.006,z,.05,.02,.17,0xffffff,0)}M.box(0,2.355,-.205,.05,.26,.02,0xffffff);M.box(0,2.74,-.008,.05,.4,.02,0xffffff);M.at(-1.0,sol(-1.0,-.24),-.24,0,()=>{for(let i=0;i<3;i++)M.box(0,.07+i*.13,0,.3,.12,.22,0x8a5a34,11);for(const q of [-1,1])M.lathe(q*.08,.4,-.02,[[.055,0],[.05,.1],[.06,.24]],0x2f2622,9,8)});M.at(1.05,sol(1.05,-.3),-.3,.5,()=>{M.lathe(-.08,0,0,[[.055,0],[.05,.1],[.06,.24]],0x2f2622,9,8);M.lathe(.12,.06,.06,[[.055,0],[.05,.1],[.06,.24]],0x2f2622,9,8,{rz:1.4});M.lathe(.0,.0,-.16,[[.02,0],[.1,.01],[.11,.03]],0xf6ead0,4,10);craft.brioche(M,.0,.02,-.16,.6)})}}
const autour7=(M,v,fn)=>M.at(1.285*sin(v),0,1.47-1.285*cos(v),-v,fn)
function facade7(M,k,r){
 const F=foyers[k];if(F.tour){const i0=M.idx.length;cadre8(M,F);creuser8(M,i0,boite8(seuils8.W+.01,F.haut-.05,2.4,F.z0,F.z1));marche8(M,F);paillasson8(M,F);vestibule8(M,F);M.at(0,0,.222,0,()=>craft.window(M,0,3.55,.5,.95,r,{arch:true,stone:true,cols:1,rows:3}))}
 F.idx=[M.idx.length];vantail7(M,F,-seuils8.vantail/2,F.haut,F.zv);F.idx.push(M.idx.length)
 pasDePorte7[k](M,r,F.pave8)
}
const vantail7=(M,F,x,y,z)=>M.at(x,y,z,0,()=>{battant(M,F.w,F.h,F.arc,F.c);poignee7[Object.keys(foyers).find(k=>foyers[k]===F)]?.(M,F)})
const heurtoir=(M,F,c,fn)=>M.at(F.w/2,F.h*.63,-.06,0,()=>fn(M,c)),poignee7={
 fil:(M,F)=>heurtoir(M,F,0xffc84a,M=>{for(const f of [-1,1]){rond5(M,f*.04,-.08,-.01,.038,.01,0xffc84a,9);M.box(f*.03,.05,-.01,.022,.2,.012,0xd8e2f0,4,{rz:f*.3})}}),
 feu:(M,F)=>heurtoir(M,F,iron,M=>{M.box(0,.02,-.02,.2,.09,.05,0x8a94ab,4);M.cyl(0,-.1,-.02,.014,.014,.2,0x7a4d2c,3,6)}),
 veille:(M,F)=>heurtoir(M,F,brass,M=>{M.ball(0,.02,-.02,.09,.1,.03,0xd9e4f2,4,10);M.box(0,.03,-.05,.13,.022,.01,ink);M.box(0,-.02,-.05,.018,.09,.01,ink)}),
 trompe:(M,F)=>heurtoir(M,F,brass,M=>craft.sun(M,.34,0xffd35a)),
 serre:(M,F)=>heurtoir(M,F,0,M=>{for(let i=0;i<14;i++){const v=i*tau/14;M.ball(.15*sin(v),.15*cos(v),-.03,.052,.052,.035,i%3?i%2?0x5f8f3f:0x7dab49:pick([0xffffff,0xf6c244,0xe8483f],i/3|0),i%3?6:0,6)}}),
 etoiles:(M,F)=>heurtoir(M,F,0,M=>{M.lathe(0,0,-.02,[[.09,-.01],[.115,0],[.09,.01]],0xffd35a,4,14,{rx:PI/2,arc:PI*1.25,from:PI*.1});for(const [x,y] of [[.05,.03],[-.02,-.07],[.08,-.09]])M.ball(x,y,-.025,.016,.016,.01,0xfff2c0,4,5)}),
 lavoir:(M,F)=>heurtoir(M,F,0,M=>{for(const [x,y,q] of [[0,0,.075],[.09,.08,.05],[-.07,.1,.04],[.05,-.1,.035]])rond5(M,x,y,-.02,q,.009,0xffffff,11)}),
 gradins:(M,F)=>heurtoir(M,F,0,M=>{M.ball(0,0,-.02,.1,.1,.016,0xffc84a,4,12);M.box(0,0,-.04,.03,.12,.01,0x8a5a1c);M.box(-.02,.045,-.04,.03,.02,.01,0x8a5a1c)}),
 plumes:(M,F)=>{M.cyl(F.w*.5,.21,-.045,.1,.1,.012,0x1c1418,0,12,{rx:PI/2});heurtoir(M,F,0,M=>{M.ball(0,0,-.03,.06,.075,.05,0xf0b43c,0,9);M.ball(0,.08,-.04,.045,.045,.045,0xf0b43c,0,8);M.lathe(0,.075,-.08,[[.016,0],[0,.04]],0xe2572f,0,5,{rx:-PI/2})})},
 soupe:(M,F)=>heurtoir(M,F,0,M=>{M.box(0,-.06,-.02,.022,.26,.014,0xb98350,3);M.ball(0,.1,-.02,.05,.07,.02,0xb98350,3,8)}),
 epices:(M,F)=>heurtoir(M,F,0,M=>{for(let k=0;k<2;k++)for(let i=0;i<8;i++){const v=i*PI/4+k*.39;M.ball((.12-.05*k)*sin(v),(.12-.05*k)*cos(v),-.02-.01*k,.026,.026,.014,k?0xf6ead0:0x9a2a4a,4,5)}}),
 cabane:(M,F)=>heurtoir(M,F,0,M=>{tube5(M,[[0,.12,-.02],[0,-.02,-.02],[.03,-.1,-.02],[.09,-.09,-.02],[.1,-.03,-.02]],.014,0xc9d3e6,4,6)}),
 tablee:(M,F)=>heurtoir(M,F,0,M=>{for(let i=0;i<9;i++){const v=i*tau/9;M.ball(.085*sin(v),.085*cos(v),-.02,.04,.04,.014,0xfff2dc,0,6)}M.ball(0,0,-.03,.045,.045,.02,0xf0a02c,0,8)}),
 cabine:(M,F)=>{M.cyl(F.w*.5,F.h*.66,-.05,.17,.17,.036,brass,4,18,{rx:PI/2});M.cyl(F.w*.5,F.h*.66,-.066,.125,.125,.024,0x9fc4dd,0,16,{rx:PI/2,glow:.8})},
 copeaux:(M,F)=>heurtoir(M,F,0,M=>{for(let i=0;i<3;i++)M.box((i-1)*.09,.02*(i%2),-.02,.07,.2-.03*i,.012,[0xe0b87a,0xc98f56,0x9a6236][i],3)}),
 craie:(M,F)=>{M.box(F.w*.5,F.h*.45,-.046,.028,F.h*.84,.004,0xffffff);for(const s of [-1,1])M.box(F.w*.5+s*.2,F.h*.63,-.058,.13,.16,.018,s<0?0x1f4d9c:0xb52a2a,4)}}
const seuils7={},lueurs7={m:null,rang:{}};{
 const lots={};for(const k in foyers){const F=foyers[k],q=F.q+(F.ou[0]==='tour'?'t':'');(lots[q]??=[]).push(k)}
 for(const L of Object.values(lots)){quarter=foyers[L[0]].q;works.push(()=>{const M=new Menuisier();for(const k of L){const F=foyers[k];M.at(F.X,F.y,F.Z,F.ry,()=>M.at(F.u,0,0,0,()=>facade7(M,k,dice(k.length*37+7))))}const m=M.build(town,{cast:false});for(const k of L){const F=foyers[k];F.m=m;F.tris=m.geometry.index.array.slice(F.idx[0],F.idx[1])}})}
 quarter='peuple';works.push(()=>{
  if(R.software)return;const P=[],C=[],I=[];let n=0;const quad=(F,x,y,w,h,z,arch)=>{const pts=arch?[[w/2,-h/2],[-w/2,-h/2],[-w/2,h/2-w*.3],[-w*.3,h/2-.02],[w*.3,h/2-.02],[w/2,h/2-w*.3]]:[[w/2,-h/2],[-w/2,-h/2],[-w/2,h/2],[w/2,h/2]];for(const [a,b] of pts){const p=F.at(x+a,z);P.push(p.x,F.y+y+b,p.z);C.push(1,.76+.12*(b/h),.38+.14*(b/h),0)}for(let i=1;i<pts.length-1;i++)I.push(n,n+i,n+i+1);n+=pts.length}
  for(const k in foyers){const F=foyers[k],de=n;if(F.f)quad(F,...F.f.slice(0,4),-.034,F.f[4]&&false);else quad(F,0,3.55,.5,.95,-.034,true);lueurs7.rang[k]=[de,n]}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('color',new T.Float32BufferAttribute(C,4));g.setIndex(I);const m=lueurs7.m=new T.Mesh(g,new T.MeshBasicMaterial({vertexColors:true,transparent:true,depthWrite:false}));m.visible=false;m.frustumCulled=false;town.add(m)})
}
for(const k in foyers){const F=foyers[k],p=F.at(F.u,F.ou[0]==='descente'?-1.75:-.95);doors.push({id:'chez-'+k,foyer:k,name:'Frapper · '+F.nom.replace(/^Chez /,''),x:p.x,z:p.z,facing:F.ry,inside:true,reach:F.ou[0]==='descente'?1.3:1.05,get sol(){},set sol(v){},open:()=>frappe7(k)})}
const battants7=[];let mobiles7=0
function ouvrePorte(k,duree=1.4){const F=foyers[k];if(!F)return;F.but=1;F.tient=max(F.tient||0,duree)}
function montreVantail(F,on){
 if(!F.m)return;const A=F.m.geometry.index;if(on){A.array.set(F.tris,F.idx[0]);if(F.pivot){F.pivot.visible=false}}else{A.array.fill(F.tris[0],F.idx[0],F.idx[1]);if(!F.pivot){const o=F.at(F.u-F.w/2,F.zv),g=group(town,o.x,F.y+F.haut,o.z);g.rotation.y=F.ry;g.userData.q=F.q;g.userData.part=F.m.userData.part;F.pivot=g;const M=new Menuisier();vantail7(M,F,0,0,0);M.build(g,{cast:false});battants7.push(F)}F.pivot.visible=true}
 A.needsUpdate=true
}
function animePortes(d){
 for(const k in foyers){const F=foyers[k];F.tient=max(0,(F.tient||0)-d);if(!F.tient)F.but=0;if(!F.but&&F.ang<.002)continue
  if(!F.ouverte){F.ouverte=true;montreVantail(F,false);if(hypot(here.x-F.X,here.z-F.Z)<13)foley(330,150,.26,.045)}
  F.ang+=(F.but*seuils8.ouvert-F.ang)*(1-Math.exp(-d*(F.but?6.5:4)));if(F.pivot)F.pivot.rotation.y=F.ry-F.ang
  if(!F.but&&F.ang<.03){F.ang=0;F.ouverte=false;montreVantail(F,true);if(hypot(here.x-F.X,here.z-F.Z)<13)foley(210,110,.12,.07)}}
 const m=lueurs7.m;if(!m)return;const soir=clamp(lens.dusk*1.7-.75)*.9+lens.night*.35;let vu=false,neuf=false
 for(const k in foyers){const F=foyers[k],on=soir>.02&&eveilles7(k)?min(1,soir*(1+.05*sin(t*7+F.X))):0,v=F.lueur+(on-F.lueur)*min(1,d*1.6);if(abs(v-F.lueur)>.0015||v<.01&&F.lueur){F.lueur=v<.01?0:v;const C=m.geometry.attributes.color,[a,b]=lueurs7.rang[k];for(let i=a;i<b;i++)C.array[i*4+3]=F.lueur*.92;neuf=true}if(F.lueur)vu=true}
 if(neuf)m.geometry.attributes.color.needsUpdate=true;if(m.visible!==vu)m.visible=vu
}
const chez7={k:null,salle:null,ou:{x:-230,z:60},bati:0,entrees:0,ms:0,solides:[],zones:[],portes:[],objets:[]}
Object.defineProperty(rooms,'chez',{configurable:true,enumerable:false,get:()=>chez7.salle&&roomNow===chez7.salle?chez7.salle:batir7(chez7.k)})
function pan7(M,o,len,q,trous=[]){
 const h=o.h,S=o.mur,bande=(y,z,H,D,c,l,opt)=>{const T=len+.225+.06*D;if(q&&y-H/2<q.h-.05){for(const s of [-1,1])M.box(s*(T+q.w)/4,y,z,(T-q.w)/2,H,D,c,l,opt);if(y+H/2>q.h)M.box(0,(q.h+y+H/2)/2,z,q.w,y+H/2-q.h,D,c,l,opt)}else M.box(0,y,z,T,H,D,c,l,opt)},hors=(x,m=.2)=>!q||abs(x)>q.w/2+m
 const [c1,l1]=S.fond,bas=S.bas?S.bas[2]||1:0;bande(h/2,.14,h,.26,c1,l1,{fade:.9})
 if(S.bas){const [c,l,H=1]=S.bas;bande(H/2,-.02,H,.07,c,l,{fade:.8});bande(H+.03,-.045,.08,.12,S.bois,3)}
 if(S.plinthe!==false)bande(.07,-.06,.14,.1,mixColor(S.bois,0,.25),3)
 if(S.genre==='colombes'){const n=Math.round(len/(S.pas||2.2));for(let i=0;i<=n;i++){const x=mix(-len/2+.09,len/2-.09,i/n);if(hors(x))M.box(x,h/2,-.05,.18,h,.17,S.bois,3);if(i<n&&S.croix!==false){const X=mix(-len/2+.09,len/2-.09,(i+.5)/n),W=(len-.18)/n,y0=S.bas?(S.bas[2]||1)+.1:.2;if(hors(X,W/2))M.box(X,(y0+h)/2-.1,-.02,.09,hypot(W,h-y0)*.94,.07,S.bois,3,{rz:(i%2?1:-1)*atan2(W,h-y0)})}}}
 if(S.genre==='planches'){const n=Math.round(len/(S.pas||.28)),w=len/n;for(let i=0;i<n;i++){const x=-len/2+(i+.5)*w,c=mixColor(S.bois,S.bois2??0xffffff,((i*7)%5)*.06);if(hors(x,w*.4))M.box(x,(h+bas)/2,-.03,w-.018,h-bas,.05,c,3);else if(q)M.box(x,(q.h+h)/2+.06,-.03,w-.018,h-q.h-.1,.05,c,3)}}
 if(S.genre==='bordages'){const H=.3,n=Math.ceil(h/H);for(let i=0;i<n;i++)if((i+1)*H>bas+.02)bande(min(h-.02,(i+.5)*H),(i*H<bas-.02?-.012:-.03),H-.018,.05,mixColor(S.bois,S.bois2??0xffffff,((i*5)%4)*.05),3);const m=Math.round(len/1.7);for(let i=0;i<=m;i++){const x=mix(-len/2+.1,len/2-.1,i/m);if(hors(x))M.strand([[x,0,-.12],[x,h*.5,-.07],[x,h*.8,-.13],[x,h,-.34]],()=>.085,S.cotes??0x6a4027,3,6)}}
 if(S.genre==='pierres'){const r=dice(o.graine+Math.round(len*7));for(let i=0;i<len*h*.8;i++){const x=r(-len/2+.3,len/2-.3),y=r(.2,h-.3),w=r(.26,.6);if(hors(x,w)||y>(q?.h||0)+.3)M.box(x,y,.014-.004*(i%8),w,r(.16,.28),.05,mixColor(c1,r()<.5?0xffffff:0x5a4a44,r(.06,.2)),2)}}
 if(S.genre==='carreaux'){const e=.3,n=Math.round(len/e),H=S.haut||1.5;for(let j=0;j<H/e;j++)for(let i=0;i<n;i++){const x=-len/2+(i+.5)*len/n;if(hors(x,e*.3)&&(i+j)%2)M.box(x,.16+(j+.5)*e,-.026,len/n-.02,e-.02,.02,S.carreau,4)}bande(H+.2,-.055,.07,.11,S.filet,4)}
 if(S.genre==='tentures'){const n=Math.round(len/.34);for(let i=0;i<n;i++){const a=-len/2+len*i/n,b=a+len/n,c=S.lés[floor(i/3)%S.lés.length],x=(a+b)/2;if(!hors(x,.05)){continue}const p=(X,y,z,k)=>[X,y,z,0,k],f=trous.find(f=>abs(x-f[0])<f[2]/2+.3);for(const [y0,y1] of f?[[.12,f[1]-f[3]/2-.24],[f[1]+f[3]/2+.2,h-.3]]:[[.12,h-.3]])if(y1-y0>.12)M.sheet([p(b,y0,-.05,.6),p(a,y0,-.1,.72),p(a,y1,-.09,1.02),p(b,y1,-.05,.86)],c,9,{single:true})}bande(h-.3,-.1,.07,.09,brass,4)}
 M.box(0,h-.103,-.07,len+.26,.2,.24,S.bois,3);M.box(0,h+.05,.1,len+.5,.1,.5,mixColor(S.bois,0,.35),3)
 if(q)baieDeSalle(M,q,c1,l1,S.porche??oak)
}
const sols7={
 lames:(M,o)=>{const n=Math.round(o.d/(o.sol[2]||.5));for(let i=0;i<n;i++)M.box(0,-.02,-o.d/2+(i+.5)*o.d/n,o.w,.06,o.d/n-.02,mixColor(o.sol[1],0x3a2018,.06+.1*((i*7)%3)),11,{fade:.9})},
 dalles:(M,o)=>{const e=o.sol[2]||.9,n=Math.round(o.w/e),m=Math.round(o.d/e);for(let j=0;j<m;j++)for(let i=0;i<n;i++)M.box(-o.w/2+(i+.5)*o.w/n,-.02,-o.d/2+(j+.5)*o.d/m,o.w/n-.02,.06,o.d/m-.02,(i+j)%2?o.sol[1]:o.sol[3]??mixColor(o.sol[1],0,.14),10,{skip:'ulrfb'})},
 terre:(M,o)=>{M.box(0,-.02,0,o.w,.06,o.d,o.sol[1],12);const r=dice(o.graine);for(let i=0;i<16;i++)M.ball(r(-o.w/2+.4,o.w/2-.4),.012,r(-o.d/2+.4,o.d/2-.4),r(.1,.24),.012,r(.08,.2),mixColor(o.sol[1],0xffffff,r(.1,.25)),2,7)},
 tomettes:(M,o)=>{const e=.42,n=Math.round(o.w/e),m=Math.round(o.d/e);for(let j=0;j<m;j++)for(let i=0;i<n;i++)M.box(-o.w/2+(i+.5)*o.w/n,-.02,-o.d/2+(j+.5)*o.d/m,o.w/n-.016,.06,o.d/m-.016,mixColor(o.sol[1],[0x5a2a1c,0xf0b080,0xffffff][(i*3+j*5)%3],.1+.08*((i+j*2)%3)),12,{skip:'ulrfb'})}}
function batir7(k){
 if(chez7.salle)defait7();const de=typeof performance==='object'?performance.now():0,o={porte:{w:1.24,h:2.3,arc:true,c:foyers[k].c},graine:k.length*13+5,...interieurs7[k],...chez7.ou},avant=[solids.length,zones.length,doors.length]
 const r=chez7.salle={k:'chez',foyer:k,walls:[],hung:[],flames:[],lights:o.lampes,...o,name:foyers[k].nom,x0:o.x-o.w/2,x1:o.x+o.w/2,z0:o.z-o.d/2,z1:o.z+o.d/2,enter:()=>installe7(k),objets:[]},tas=(m,q)=>{m.userData.q='chez';chez7.objets.push(m);return m}
 const M=new Menuisier();M.box(o.x,-.16,o.z,o.w+.5,.32,o.d+.5,0x3a2620,11);M.at(o.x,0,o.z,0,()=>{sols7[o.sol[0]](M,o);o.meuble(M,r,dice(o.graine))});tas(M.build(town,{cast:true}))
 const N=o.octo?8:4,L=o.octo?o.w*Math.tan(PI/8):0
 for(let i=0;i<N;i++){const v=i*tau/N,nx=Math.round(sin(v)*1e3)/1e3,nz=Math.round(cos(v)*1e3)/1e3,name=o.octo?i:['nord','est','sud','ouest'][i],len=o.octo?L:i%2?o.d:o.w,porte=v>3.1&&v<3.2,W=new Menuisier();W.at(o.x+nx*o.w/2,o.octo&&i%2?.006:0,o.z+nz*o.d/2,v,()=>{const trous=[],fen=craft.window;craft.window=(M,x,y,w,h,...a)=>{trous.push([x,y,w,h]);return fen(M,x,y,w,h,...a)};try{o.murs?.[name]?.(W,len,dice(o.graine+i*3))}finally{craft.window=fen}pan7(W,o,len,porte&&o.porte,trous)});const m=tas(W.build(town,{cast:false}));m.userData.face=[nx,nz];r.walls.push(m);if(porte)battantDeSalle(r,m,o)}
 for(const [x,y,z,s] of o.feux||[]){if(!R.software){tas(flammes9(town,o.x+x,y-.04,o.z+z,(s||1)*.66,x*.31+z));r.flames.push({children:[]});continue}
  const g=tas(group(town,o.x+x,y,o.z+z));g.scale.setScalar(s||1);for(const [R0,h,c,X] of [[.2,.62,0xff7a1f,0],[.13,.46,0xffb43a,.05],[.08,.3,0xfff0b0,-.03]]){const m=group(g,X,0,0),F=new Menuisier();F.lathe(0,0,0,[[R0*.6,0],[R0,h*.22],[R0*.62,h*.6],[0,h]],c,0,7,{glow:-1.5});F.build(m,{cast:false})}r.flames.push(g)}
 for(const [x,z,w,d] of o.blocs||[])wall(o.x+x,o.z+z,w,d,false);for(const [x,z,q] of o.ronds||[])post(o.x+x,o.z+z,q)
 if(o.octo)for(const s of [-1,1])for(const q of [-1,1])solids.push({x:o.x+s*o.w*.5,z:o.z+q*o.d*.5,w:o.w*.29,d:.6,c:cos(s*q*PI/4),s:sin(s*q*PI/4),tall:false})
 zones.push({k:'chez',x0:r.x0+.5,x1:r.x1-.5,z0:r.z0+.5,z1:r.z1-.5,m:9,room:true,name:r.name},{k:'chez',room:true,seuil:true,x0:r.x-.2,x1:r.x+.2,z0:r.z0-.75,z1:r.z0+.75,m:9,name:r.name})
 doors.push({id:'sortir',name:'Sortir',x:o.x,z:r.z0+.6,reach:.95,facing:0,inside:true,open:()=>sort()});for(const [name,x,z,texte] of o.regards||[])doors.push({id:'regard',name,x:o.x+x,z:o.z+z,reach:1.0,facing:0,inside:true,open:()=>regarde7(name,texte)})
 chez7.solides=solids.slice(avant[0]);chez7.zones=zones.slice(avant[1]);chez7.portes=doors.slice(avant[2]);chez7.entrees++;r.dormeurs=[];chez7.ms=(typeof performance==='object'?performance.now():0)-de;return r
}
const regarde7=(nom,texte)=>speak(nom,typeof texte==='function'?texte():texte,[['D’accord',hush]])
function defait7(){
 const r=chez7.salle;if(!r)return;range7();for(const o of chez7.objets){town.remove(o);o.traverse(m=>{m.geometry?.dispose?.()})}
 for(const [L,X] of [[solids,chez7.solides],[zones,chez7.zones],[doors,chez7.portes]])for(const o of X){const i=L.indexOf(o);if(i>=0)L.splice(i,1)}
 rangs.n=-1;dehorsN=-1;if(nearDoor&&chez7.portes.includes(nearDoor))nearDoor=null;Object.assign(chez7,{salle:null,solides:[],zones:[],portes:[],objets:[]})
}
{const rendre7=ressort;ressort=r=>{if(r.k!=='chez')return rendre7(r);const F=foyers[r.foyer],at=(v,u=0)=>F.at(F.u+u,v),bas=F.bord8-.44,b=pied8(at,F.ou[0]==='descente'?-2.75:-2.4,bas),p=vraiJeu?at(bas):b,s=at(0);passe=null;muette=t+1.1;laisser8('chez-'+r.foyer,s.x,s.z);garderElan8(gateAngle+F.ry);ouvrePorte(r.foyer,1.1);if(vraiJeu)mene([[b.x,b.z]],F.ry,null);return {x:p.x,z:p.z,h:F.ry,vue:F.ry+vueLibre(b.x,b.z,F.ry)}}}
function veilleSalle(d){
 const r=chez7.salle;if(!r)return;if(roomNow!==r&&!veiled){defait7();return}
 const p=r.porte;if(p?.pivot){p.ang+=((p.but||0)-p.ang)*(1-Math.exp(-d*(p.but?7:3.2)));p.pivot.rotation.y=-p.ang}
}
listeners.push((name)=>{if(name==='round'||name==='town'){if(chez7.salle&&roomNow!==chez7.salle)defait7();for(const F of Object.values(foyers))if(F.ouverte){F.ang=F.but=F.tient=0;F.ouverte=false;montreVantail(F,true)}}})
function entreChez(k){hush();if(a.ride)dismount(a);chez7.k=k;ouvrePorte(k,1.6);enterRoom('chez')}
//@@ interieurs.js
'use strict'
const interieurs7={}
const meubler={
 lit(M,x,z,ry,{w=1.05,l=1.95,c=0x7a2a8c,drap=0xfdf8ee,bois=0x7a4a2c,tete=1.15,pied=.62,defait=false}={}){M.at(x,0,z,ry,()=>{M.box(0,.26,0,w,.26,l,bois,11);M.box(0,.45,0,w-.08,.16,l-.1,drap,9,{soft:.3});for(const s of [-1,1]){M.box(s*w/2,tete/2,l/2,.09,tete,.09,mixColor(bois,0,.2),3);M.ball(s*w/2,tete+.04,l/2,.06,.06,.06,mixColor(bois,0xffffff,.15),3,7);M.box(s*w/2,pied/2,-l/2,.09,pied,.09,mixColor(bois,0,.2),3)}M.box(0,tete*.62,l/2,w,tete*.5,.06,bois,11);M.box(0,pied*.6,-l/2,w,pied*.4,.06,bois,11);M.ball(0,.58,l/2-.3,w*.36,.11,.2,0xffffff,9,12);if(defait){M.ball(-.1,.56,-.3,w*.42,.16,.5,c,9,11,{bump:.16});M.sheet([[w/2-.02,.52,-.2],[w/2+.12,.2,-.35],[w/2+.1,.05,.3],[w/2-.02,.52,.35]],c,9)}else{M.box(0,.545,-.22,w+.02,.07,l*.68,c,9,{soft:.3});M.box(0,.575,.4,w+.03,.05,.2,drap,9)}})},
 couche:(x,z,ry,y=.74)=>[x-.72*sin(ry),z-.72*cos(ry),ry,y],
 table(M,x,z,ry,w,d,h=.76,c=0xb07a45,c2=0x6a4027){M.at(x,0,z,ry,()=>{M.box(0,h-.035,0,w,.07,d,c,11);M.box(0,h-.12,0,w-.18,.1,d-.18,c2,3);for(const s of [-1,1])for(const q of [-1,1])M.box(s*(w/2-.11),(h-.07)/2,q*(d/2-.11),.09,h-.07,.09,c2,3,{taper:-.15})})},
 chaise(M,x,z,ry,c=0x8a5a34,coussin=null,h=.47){M.at(x,0,z,ry,()=>{M.box(0,h-.03,0,.44,.055,.42,c,11);for(const s of [-1,1]){M.box(s*.18,h/2,-.17,.05,h,.05,mixColor(c,0,.25),3);M.box(s*.18,.52,.18,.05,1.04,.05,mixColor(c,0,.25),3)}for(const y of [.68,.86])M.box(0,y,.18,.38,.09,.035,c,3);if(coussin!==null)M.box(0,h+.03,-.01,.4,.07,.38,coussin,9,{soft:.4})})},
 tabouret(M,x,z,c=0xa9713f,h=.46){stool(M,x,z,c)},
 fauteuil(M,x,z,ry,c,bois=0x5a3626){M.at(x,0,z,ry,()=>{M.box(0,.27,0,.86,.26,.8,c,9,{soft:.4});M.box(0,.46,-.04,.66,.13,.62,mixColor(c,0xffffff,.12),9,{soft:.5});M.box(0,.84,.34,.84,.86,.17,c,9,{rx:.12,soft:.4});for(const s of [-1,1]){M.box(s*.43,.5,.0,.15,.4,.78,mixColor(c,0,.12),9,{soft:.4});M.ball(s*.43,.71,-.36,.085,.085,.08,mixColor(c,0,.12),9,8);M.cyl(s*.34,.07,-.3,.04,.03,.14,bois,3,6)}})},
 etagere(M,x,y,z,ry,w,n,pas,fn,c=0x8a5a34,p=.3){M.at(x,y,z,ry,()=>{for(let k=0;k<n;k++){M.box(0,k*pas,0,w,.045,p,c,3);fn(k,k*pas+.024)}for(const s of [-1,1])M.box(s*(w/2+.02),(n-1)*pas/2,0,.045,(n-1)*pas+.12,p,mixColor(c,0,.22),3)})},
 tapis(M,x,z,w,d,L,ry=0){tapis8(M,x,z,w,d,L,{ry,ep:.034})},
 rond(M,x,z,r,L){rond8(M,x,z,r,L,{ep:.034})},
 rideau(M,x,y,z,ry,w,h,L,vent=.0){const n=Math.round(w/.11);M.at(x,y,z,ry,()=>{for(let i=0;i<n;i++){const a=-w/2+w*i/n,b=a+w/n,e=i%2?.05:-.02,f=i%2?-.02:.05,c=L[i%L.length];M.sheet([[b,0,f,0],[a,0,e,0],[a*1.03,-h,e*1.5,vent],[b*1.03,-h,f*1.5,vent]],c,9)}M.cyl(0,.03,0,.024,.024,w+.16,brass,4,7,{rz:PI/2});for(const s of [-1,1])M.ball(s*(w/2+.1),.03,0,.045,.045,.045,brass,4,7)})},
 atre(M,x,z,ry,{c=0xcdb594,h=3.5,linteau=oak,manteau=2.2}={}){M.at(x,0,z,ry,()=>{M.box(0,h/2,.25,1.6,h,.5,c,2,{fade:.8,taper:.1});for(const s of [-1,1])M.box(s*.86,.6,-.1,.32,1.2,.6,mixColor(c,0,.1),2,{fade:.8});M.box(0,1.3,-.14,manteau,.22,.74,linteau,3);M.box(0,.05,-.35,2.2,.1,1.0,0x9b8a7a,10);M.box(0,.58,.02,1.4,1.06,.12,0x2a2024,2);for(const [a1,b1] of [[-.22,.4],[.2,-.35],[0,.05]])M.cyl(a1,.17,-.16,.07,.07,.82,0x6a4027,3,8,{rz:PI/2,ry:b1});M.box(0,.09,-.16,.9,.06,.46,0xff8a3a,0,{glow:-.9})})},
 poele(M,x,z,ry,c=0x3f7f8f,h=3.4){M.at(x,0,z,ry,()=>{M.box(0,.1,0,.9,.2,.8,limestone,10);M.box(0,.72,0,.78,1.04,.7,c,4,{soft:.14});for(let j=0;j<4;j++)for(let i=0;i<3;i++)M.box(-.25+i*.25,.32+j*.26,-.355,.21,.22,.02,(i+j)%2?mixColor(c,0xffffff,.5):mixColor(c,0xffffff,.12),4);M.box(0,1.27,0,.86,.08,.78,mixColor(c,0,.2),4);M.lathe(0,1.3,0,[[.32,0],[.28,.28],[.12,.38]],c,4,14);M.cyl(0,(1.6+h)/2,0,.075,.075,h-1.6,iron,4,9);M.box(0,.42,-.37,.3,.24,.03,iron,4);M.box(0,.42,-.388,.22,.14,.01,0xff8a2a,0,{glow:-1.2})})},
 armoire(M,x,z,ry,{w=1.4,h=2.1,c=0x6a4027,p=0x8a5a34,panneau=0x4a6d94}={}){M.at(x,0,z,ry,()=>{M.box(0,h/2,.05,w,h,.55,c,11);for(const s of [-1,1]){M.box(s*w*.245,h*.51,-.245,w*.45,h*.88,.045,p,11);M.box(s*w*.245,h*.68,-.272,w*.31,h*.36,.02,panneau,0);M.box(s*w*.245,h*.27,-.272,w*.31,h*.28,.02,panneau,0);M.ball(s*.055,h*.49,-.29,.028,.028,.028,brass,4,7)}M.box(0,h+.04,.02,w+.18,.09,.7,mixColor(c,0,.2),3)})},
 coffre(M,x,z,ry,w=.9,c=0x8a5a34,fer=iron){M.at(x,0,z,ry,()=>{M.box(0,.22,0,w,.42,.48,c,11);M.lathe(0,.43,0,[[.24,-w/2],[.24,w/2]],mixColor(c,0,.12),11,11,{rz:PI/2,arc:PI,from:0});for(const s of [-.34,.34]){M.box(s*w,.22,-.245,.06,.44,.02,fer,4);M.lathe(s*w,.43,0,[[.25,-.03],[.25,.03]],fer,4,11,{rz:PI/2,arc:PI,from:0})}M.box(0,.4,-.255,.11,.13,.03,brass,4)})},
 cadre(M,x,y,z,w,h,c,fond,fn){M.box(x,y,z,w+.12,h+.12,.05,c,3);M.box(x,y,z-.022,w,h,.03,fond,9);fn?.(z-.045)},
 lustre(M,x,y,z,r=.55,n=6,c=0x7a4a2c){M.cyl(x,y+.35,z,.014,.014,.7,iron,4,5);M.lathe(x,y,z,[[r-.06,-.04],[r,0],[r-.06,.04]],c,3,18);for(let i=0;i<3;i++)M.box(x,y,z,r*1.9,.035,.035,c,3,{ry:i*PI/3});for(let i=0;i<n;i++)candle(M,x+(r-.03)*sin(i*tau/n),y+.03,z+(r-.03)*cos(i*tau/n))},
 falot(M,x,y,z,s=1){M.cyl(x,y+.42*s,z,.006,.006,.3*s,iron,4,4);M.lathe(x,y,z,[[.08*s,0],[.1*s,.22*s]],0xffdf9a,0,7,{glow:-.75});M.lathe(x,y+.22*s,z,[[.125*s,0],[.03*s,.09*s],[0,.13*s]],iron,4,7);M.lathe(x,y-.03*s,z,[[.06*s,0],[.1*s,.03*s]],iron,4,7)},
 poutres(M,L,h,w,c=oak){for(const z of L)M.box(0,h-.12,z,w,.22,.26,c,3)},
 livres(M,x,y,z,w,r,{L=[0xa03c33,0x28506f,0x3f7d5a,0xd59a38,0x6d4b8a,0x8a5a34],h=[.24,.36],p=.2}={}){let X=x-w/2;while(X<x+w/2-.05){const e=r(.04,.085),H=r(...h);M.box(X+e/2,y+H/2,z,e*.92,H,p,pick(L,floor(r(L.length))),3,{rz:r()<.09?.13:0});X+=e+.004}},
 oiseau(M,x,y,z,ry,c,s=1,c2=0xf6ead0){M.at(x,y,z,ry,()=>{M.ball(0,.07,0,.055,.065,.085,c,0,8);M.ball(0,.045,-.03,.042,.045,.055,c2,0,7);M.ball(0,.15,-.05,.044,.044,.044,c,0,8);M.lathe(0,.145,-.085,[[.013,0],[0,.035]],0xf0a03c,0,5,{rx:-PI/2});M.box(0,.075,.1,.042,.013,.1,mixColor(c,0,.25),0,{rx:.35});for(const q of [-1,1]){M.ball(q*.03,.16,-.075,.008,.009,.006,ink,0,4);M.ball(q*.05,.075,.012,.018,.045,.06,mixColor(c,0,.15),0,6)}},{s})},
 affaires(M,x,y,z,r,L){L.forEach(([dx,dz,c,h,R0])=>M.lathe(x+dx,y,z+dz,[[R0*.7,0],[R0,h*.4],[R0*.5,h*.85],[R0*.62,h]],c,0,10))}}
interieurs7.fil={w:9.6,d:7.2,h:3.6,zoom:7.4,sol:['lames',0xb98a5a,.46],lampes:[[2.9,1.2,1.9,12,true],[-.6,2.6,-.2,14]],feux:[[3.2,.2,2.72,.95]],
 mur:{fond:[0xe9d8c4,1],genre:'tentures',lés:[0x7a2a8c,0x8c3f9e,0xe9c46a,0x5f1f70,0xf0e2cc],bois:0x4a2a3a,porche:0x4a2a3a},
 blocs:[[-.7,-.1,3.0,1.3],[3.2,3.05,2.3,1.1],[-3.7,2.35,1.5,2.0],[-.4,3.2,3.2,.7],[-4.2,-1.4,.9,1.7]],ronds:[[1.75,-1.9,.34],[2.7,-1.35,.34],[-2.5,-2.4,.32],[4.05,-.9,.4],[1.35,1.45,.25]],
 places:{odile:[[-.55,.92,0,'coud'],[1.0,.3,PI/2+.5,'polit']],aldric:[[-3.2,-1.35,PI/2,'cherche'],[-1.9,-.95,PI-.4,'range']]},lits:{odile:meubler.couche(-3.45,2.35,0,.76),aldric:meubler.couche(-4.0,2.35,0,.76)},drap:{odile:0x8a35a0,aldric:0xe2572f},
 regards:[['Le mur de bobines',-.4,2.35,'Deux cent quarante fils, rangés par couleur. Quelqu’un a glissé un vert parmi les rouges. Une étiquette dit : « Rouge. Fais-moi confiance. A. »'],['La cape sur le mannequin',1.9,-1.15,()=>'Une cape presque finie. Au dos, à la craie : « '+knightName(purse.name)+', si l’on gagne encore. »'],['La courtepointe',-2.6,1.5,'Un carré par année de mariage. Vingt et un carrés. Le septième est à l’envers : « On ne se parlait plus. On l’a gardé. »']],
 murs:{est:(M,L)=>{craft.window(M,1.5,2.0,1.1,1.5,dice(41),{lit:true,frame:0x4a2a3a});M.at(-1.5,1.9,-.12,0,()=>{M.box(0,0,0,1.5,1.7,.05,0xf6ead0,9);const C=[0xc52323,0x2f8f6a,0x1f4d9c,0xf0b43c,0x7a2a8c,0xe0702f];C.forEach((c,i)=>{const x=-.46+(i%3)*.46,y=.42-floor(i/3)*.78;M.box(x,y,-.03,.36,.42,.02,c,9);M.box(x,y-.3,-.03,.32,.09,.012,0xffffff,9);for(let k=0;k<3;k++)M.box(x-.08+k*.08,y-.3,-.04,.05,.03,.004,0x3a2a30)})})},
  ouest:(M,L)=>{craft.window(M,-.1,2.1,.9,1.2,dice(42),{lit:true,frame:0x4a2a3a})},sud:(M,L)=>{for(const s of [-1,1])craft.window(M,s*3.0,1.95,1.2,1.4,dice(43+s),{lit:true,cols:3,frame:0x4a2a3a})}},
 meuble(M,r,g){
  meubler.table(M,-.7,-.1,0,2.9,1.2,.82,0xc99a5f,0x5a3626);craft.cloth(M,(u,v)=>{const x=mix(-1.7,.35,u),d=v<.62?mix(.42,-.62,v/.62):-.64-.02*sin(u*14),y=v<.62?.832+.012*sin(u*9+v*7):mix(.83,.05,(v-.62)/.38);return [x,y,d-.1+(v>.95?-.12*(v-.95)*20:0)]},{lanes:8,down:9,colors:[0x1f4d9c,0x24559f],sway:()=>0});craft.cloth(M,(u,v)=>[mix(-1.45,.1,u),v<.62?.838:mix(.836,.12,(v-.62)/.38),(v<.62?mix(.4,-.62,v/.62):-.655)-.1],{lanes:1,down:5,colors:[0xf0c04a],sway:()=>0})
  M.at(.5,.83,-.05,.5,()=>{for(const s of [-1,1]){M.box(s*.03,.012,-.12,.035,.014,.34,0xdfe8f4,4,{ry:s*.13});rond5(M,s*.06,.012,.13,.05,.012,0x3a2a30,9)}});for(let i=0;i<5;i++)M.cyl(.35+i*.1,.86,.32-.03*(i%2),.018,.018,.09,[0xffffff,0xf0b43c,0xe0608a,0x8fc7e8,0xffffff][i],0,6,{rx:PI/2,ry:i});M.lathe(.62,.83,.3,[[.09,0],[.11,.05],[.08,.06]],0xc52323,9,10);for(let i=0;i<8;i++)M.cyl(.62+.05*sin(i),.92,.3+.05*cos(i),.003,.003,.09,0xd8e2f0,4,3);M.box(-.35,.845,.34,.5,.01,.36,0xf3e2bd,0,{ry:.2})
  M.box(-.4,1.55,3.42,3.3,2.5,.1,0x5a3040,11);for(let j=0;j<8;j++){M.box(-.4,.5+j*.29,3.34,3.2,.02,.12,0x7a4a5a,3);for(let i=0;i<20;i++){const u=i/19,c=new T.Color().setHSL((.76+u*.92+j*.012)%1,.62,.3+.045*j).getHex();M.cyl(-1.87+i*.155,.58+j*.29,3.31,.046,.046,.15,i===14&&j===3?0x2f8f6a:c,9,6)}}M.box(-.4,.3,3.2,3.3,.5,.55,0x6a3a4a,11);for(let i=0;i<4;i++){M.box(-1.6+i*.8,.3,2.91,.7,.36,.03,0x8a5464,11);M.ball(-1.6+i*.8,.32,2.88,.03,.03,.03,brass,4,6)}
  M.at(-4.15,0,-1.4,-PI/2,()=>{for(const s of [-1,1]){M.box(s*.72,.95,.28,.1,1.9,.1,0x6a4027,3);M.box(s*.72,.48,-.3,.1,.96,.1,0x6a4027,3);M.box(s*.72,.92,0,.08,.08,.72,0xb07a45,3)}M.box(0,1.85,.28,1.6,.11,.11,0xb07a45,3);M.cyl(0,.92,-.3,.065,.065,1.4,0xb07a45,3,9,{rz:PI/2});for(let i=0;i<22;i++)M.strand([[-.58+i*.055,1.8,.28],[-.58+i*.055,.95,-.28]],()=>.005,0xf6ead0,0,3);for(let i=0;i<8;i++)M.box(0,.98+i*.058,-.255+i*.046,1.22,.066,.012,[0xc52323,0xe2572f,0x9a2a4a][i%3],9,{rx:.68});M.box(0,1.45,.1,1.34,.07,.05,0x6a4027,3);M.box(0,.7,-.32,1.22,.36,.014,0xe2572f,9)})
  meubler.lit(M,-3.72,2.35,0,{w:1.55,l:2.0,c:0xf0e2cc,bois:0x5a3040,tete:1.3,pied:.7});for(let j=0;j<4;j++)for(let i=0;i<5;i++)M.box(-4.32+i*.3,.592,1.62+j*.3,.28,.02,.28,i===1&&j===1?0xd9cfc0:pick([0x7a2a8c,0xf0b43c,0xe2572f,0x2f7391,0xf6ead0,0x2f8f6a],i*3+j*2),9);for(const s of [-1,1])for(const q of [-1,1])M.box(-3.72+s*.8,1.35,2.35+q*1.0,.07,2.7,.07,0x5a3040,3);M.box(-3.72,2.7,2.35,1.75,.08,2.15,0x5a3040,3);meubler.rideau(M,-2.92,2.64,2.85,-PI/2,.9,2.3,[0x8c3f9e,0x7a2a8c]);for(let i=0;i<8;i++)M.sheet([[-4.55+i*.21,2.66,1.27],[-4.34+i*.21,2.66,1.27],[-4.445+i*.21,2.45,1.26]],i%2?0xf0c04a:0x7a2a8c,9)
  meubler.atre(M,3.2,3.2,0,{c:0xd9c0b0,linteau:0x4a2a3a});for(let i=0;i<3;i++)M.at(2.6+i*.42,1.41,2.98,0,()=>{M.box(0,.045,0,.14,.09,.24,iron,4,{taper:.2});tube5(M,[[0,.09,.08],[0,.17,.05],[0,.17,-.06],[0,.09,-.08]],.014,0x8a5a34,3,5)});const buste=(x,z,ry,c,c2,h=1)=>M.at(x,0,z,ry,()=>{for(let i=0;i<3;i++)M.strand([[0,.3,0],[.2*sin(i*2.1),.02,.2*cos(i*2.1)]],()=>.02,0x5a3626,3,5);M.cyl(0,.5,0,.025,.025,.6,0x5a3626,3,6);M.lathe(0,.78*h,0,[[.12,0],[.2,.06],[.16,.24],[.21,.46],[.12,.6],[.055,.66]],0xe9d7b0,9,13);M.ball(0,1.5*h,0,.045,.045,.045,0x5a3626,3,7);M.lathe(0,.42*h,0,[[.4,0],[.33,.42],[.25,.8],[.12,.98]],c,9,14,{arc:PI*1.35,from:PI*.33});M.lathe(0,.41*h,0,[[.408,0],[.398,.07]],c2,9,14,{arc:PI*1.35,from:PI*.33})})
  buste(1.75,-1.9,PI-.5,wares.cape.items[purse.worn.cape].main,0xf0c04a);buste(2.7,-1.35,PI-.9,0x2f8f6a,0xf6ead0,.96);buste(-2.5,-2.4,PI+.6,0xe0608a,0xffffff,.9);M.at(4.05,0,-.9,0,()=>{M.cyl(0,.95,0,.03,.04,1.9,0x5a3626,3,7);for(let i=0;i<5;i++){const v=i*1.3,y=1.05+i*.2;tube5(M,[[0,y,0],[.28*sin(v),y+.12,.28*cos(v)]],.018,0x5a3626,3,5);M.ball(.3*sin(v),y+.2,.3*cos(v),.15,.08,.15,[0xc52323,0x7a2a8c,0xf0b43c,0x2f7391,0x2f8f6a][i],9,9)}})
  meubler.poutres(M,[-1.4,1.3],3.6,9.5,0x4a2a3a);[[-1.2,0xf0c04a,0xe9d8a0],[.6,0x8c3f9e,0xb06fc0],[2.3,0xe2572f,0xf08a5a]].forEach(([x,c,c2])=>craft.cloth(M,(u,v)=>[x+mix(-.32,.32,u),3.42-.55*sin(PI*v),mix(-1.4,1.3,v)],{lanes:2,down:9,colors:[c,c2],sway:()=>.006}));craft.basket(M,1.35,0,1.45,g,(x,y,z)=>{for(let i=0;i<8;i++)M.ball(x+.1*sin(i*2.4),y+.04*(i%3),z+.1*cos(i*2.4),.09,.07,.09,pick([0x7a2a8c,0xf0b43c,0xe2572f,0x2f7391,0xf6ead0],i),9,7)});meubler.tapis(M,1.6,.2,2.5,1.7,[0xf0c04a,0x7a2a8c,0xf0e2cc],.12);meubler.chaise(M,.55,1.15,.3,0x5a3040,0xf0c04a);meubler.falot(M,-.7,2.55,-.1,1.1)}}
interieurs7.craie={w:9.0,d:6.6,h:3.2,zoom:7.1,sol:['dalles',0xb9ada0,.9,0xa99c90],lampes:[[0,2.4,.2,15],[-3.1,1.2,2.3,9,true]],
 mur:{fond:[0xc9bcaa,2],genre:'pierres',bois:0x5a4a44,porche:0x5a4a44},
 blocs:[[0,1.0,2.6,1.1],[3.6,1.75,1.2,2.2],[-3.55,1.65,1.4,2.3],[3.2,-2.6,1.8,.6],[-.05,2.95,1.1,.7]],ronds:[[-2.6,-2.3,.4],[-1.5,2.7,.35]],
 places:{garde1:[[1.35,.02,PI*.12,'garde'],[2.5,-1.75,PI,'consigneDebout']],garde2:[[-1.05,.12,.25,'accoude'],[-2.4,.6,-PI/2,'somnoleDebout']]},lits:{garde1:meubler.couche(3.6,1.75,0,.74),garde2:meubler.couche(-3.55,1.65,0,.76)},drap:{garde1:0x2f66c4,garde2:0xb52a2a},
 regards:[['La ligne de craie',.0,-1.6,'Une ligne blanche, tracée au cordeau. Elle monte sur la table, sur le mur et sur le pain. À droite, quelqu’un a dessiné une petite porte, et écrit : « Toc toc. »'],['Le mur des pavés',2.5,-1.7,'Mille deux cent six bâtons, par paquets de cinq. En dessous, d’une autre main : « Mille deux cent sept. Je t’aime bien quand tu recomptes. E. »'],['L’étagère d’Eudes',-2.6,-1.55,'Un casque, une fougère dans le casque, une chaussette, une demi-brioche datée d’avant-hier. Et une médaille de bravoure, qui sert à caler le tout.']],
 murs:{nord:(M,L)=>{M.box(0,1.6,-.03,.07,3.0,.02,0xffffff);M.at(2.3,1.95,-.06,0,()=>{for(let i=0;i<5;i++){M.box(-.9+i*.45,0,0,.4,.05,.26,0x6a5a50,3);M.ball(-.9+i*.45,.17,-.04,.13,.15,.13,0xc3ccdb,4,11);M.lathe(-.9+i*.45,.06,-.04,[[.2,-.02],[.19,0],[.13,.03]],0xc3ccdb,4,13)}});craft.banner(M,-1.2,2.7,.7,1.0,0xb52a2a,m=>craft.sun(m,.42));M.at(-2.4,1.75,-.05,0,()=>meubler.cadre(M,0,0,0,.8,.62,0x8a5a34,0xe9d8a8,z=>{craft.brioche(M,0,-.22,z-.02,2.0)}),{rz:.16})},
  est:(M,L)=>{craft.window(M,-1.7,2.0,.9,1.2,dice(52),{lit:true,stone:true});for(let j=0;j<4;j++)for(let i=0;i<9;i++){const x=.2+i*.27,y=2.35-j*.3;for(let k=0;k<4;k++)M.box(x+k*.04,y,-.05,.012,.17,.01,0xffffff);M.box(x+.06,y,-.055,.19,.012,.01,0xffffff,0,{rz:.6})}},
  ouest:(M,L)=>{craft.window(M,1.6,2.0,.9,1.2,dice(53),{lit:true,stone:true});M.at(-1.2,1.7,-.12,0,()=>{for(let i=0;i<3;i++)M.at(-.5+i*.5,.3-.05*i,0,0,()=>{M.cyl(0,0,-.05,.02,.02,.14,oak,3,5,{rx:PI/2});M.sheet([[-.14,.02,-.1],[.14,.02,-.1],[.17,-.5,-.12],[-.12,-.62,-.12]],[0xb52a2a,0xf6ead0,0x7a8a5a][i],9)})})},
  sud:(M,L)=>{for(const s of [-1,1])craft.window(M,s*2.8,1.95,1.0,1.2,dice(54+s),{lit:true,stone:true})}},
 meuble(M,r,g){
  const bleu=0x2f66c4,rouge=0xb52a2a
  M.box(0,.018,-.95,.075,.02,4.6,0xffffff);M.box(0,.018,2.75,.075,.02,1.0,0xffffff)
  meubler.table(M,0,1.0,0,2.5,1.0,.78,0xb98a58,0x5a4a44);M.box(0,.787,1.0,.07,.012,1.0,0xffffff);M.lathe(.75,.785,.85,[[.04,0],[.13,.01],[.15,.03]],0xf6ead0,4,14);M.box(1.0,.795,.85,.025,.012,.26,0xd8e2f0,4);M.box(.52,.795,.85,.025,.012,.26,0xd8e2f0,4);M.box(.75,.8,.6,.24,.02,.12,bleu,9);M.lathe(.4,.785,1.25,[[.05,0],[.055,.12],[.05,.12]],0x8a94ab,4,10);craft.loaf(M,.0,.785,1.2,0,1.2);M.box(0,.97,1.2,.022,.03,.24,0xffffff)
  M.lathe(-.6,.785,.8,[[.04,0],[.16,.02],[.19,.05]],0xd9b795,4,14,{rz:.05});craft.brioche(M,-.62,.8,.8,1.0);craft.brioche(M,-.95,.785,1.15,.85);const m=dice(9);for(let i=0;i<26;i++)M.box(-.2-m(.95),.79,.62+m(.72),.018,.012,.016,i%2?0xf2dcae:0xc98a48,0,{ry:i});M.lathe(-1.05,.785,.75,[[.06,0],[.065,.15],[.06,.15]],0xb98350,3,9,{rz:1.35});M.sheet([[-1.1,.79,1.42],[-.7,.79,1.45],[-.75,.5,1.53],[-1.15,.42,1.53]],0xf6ead0,9)
  meubler.lit(M,3.6,1.75,0,{w:1.0,l:2.0,c:bleu,bois:0x5a5a68,tete:1.05,pied:.6});M.box(3.6,.59,.95,.34,.05,.34,0xf6ead0,9);for(let i=0;i<4;i++)for(const s of [-1,1])M.lathe(2.55+i*.0+s*.09,0,2.95-i*.28,[[.055,0],[.05,.12],[.062,.27]],0x2f2622,4,9);meubler.coffre(M,3.6,.35,0,.86,0x3a5a8a,0xc3ccdb);M.at(3.2,0,-2.75,PI,()=>{M.box(0,.25,.06,1.7,.1,.16,oak,3);M.box(0,1.5,.06,1.7,.1,.12,oak,3);for(let i=0;i<4;i++){const x=-.6+i*.4;M.cyl(x,1.15,-.02,.022,.022,2.2,0x7a4d2c,3,7);M.lathe(x,2.24,-.02,[[.05,0],[.04,.1],[0,.36]],0xd6e2f0,4,4);M.sheet([[x+.01,2.26,-.05],[x+.01,2.12,-.33],[x+.01,1.9,-.31],[x+.01,2.02,-.05]],0xd6e2f0,4)}});meubler.tapis(M,2.3,.3,.9,1.4,[bleu,0xf6ead0,bleu]);M.at(2.55,0,-.55,0,()=>{M.box(0,.02,0,.5,.03,.5,0xf6ead0,9)})
  meubler.lit(M,-3.55,1.65,.05,{w:1.15,l:2.0,c:rouge,bois:0x8a5a34,tete:1.05,pied:.6,defait:true});M.at(-2.6,0,-2.3,0,()=>{M.box(0,.4,0,.62,.05,.5,0xa9713f,3,{rz:.06});for(const s of [-1,1])for(const q of [-1,1])M.box(s*.25,.2,q*.18,.05,.4,.05,0x8a5a34,3);M.lathe(-.08,.44,0,[[.05,.0],[.14,.07],[.16,.17],[.25,.2]],0x9aa4b2,4,13);for(let i=0;i<9;i++){const v=i*.7;tube5(M,[[-.08,.58,0],[-.08+.2*sin(v),.82+.05*(i%2),.2*cos(v)],[-.08+.34*sin(v),.72,.34*cos(v)]],u=>.03*(1-.9*u),i%2?0x5f8f3f:0x7dab49,6,4)}M.ball(.2,.46,.08,.05,.06,.012,0xffc84a,4,8)});M.at(-1.5,0,2.7,0,()=>{for(let i=0;i<9;i++)M.ball(.2*sin(i*2.4),.1+.09*(i%4),.18*cos(i*2.4),.2,.11,.18,[0xb52a2a,0xf6ead0,0x7a8a5a,0x5a4a3a][i%4],9,8,{bump:.12})});meubler.chaise(M,1.0,1.85,0,0x8a5a34,bleu);M.at(-1.2,.24,2.0,.5,()=>meubler.chaise(M,0,-.24,0,0x8a5a34,rouge),{rz:1.5});for(const [x,z,q] of [[-2.2,-.4,.3],[-1.7,.2,1.6],[-2.9,-.9,2.4]])M.at(x,.03,z,q,()=>{M.ball(0,.02,0,.055,.03,.13,0x7a8a5a,9,7);M.ball(.05,.02,-.11,.05,.03,.07,0x7a8a5a,9,6)});M.at(-2.1,.0,-1.2,.7,()=>{M.lathe(0,.05,0,[[.05,-.02],[.048,.12],[.06,.22]],0x3a2a22,4,9,{rz:1.45})});for(let i=0;i<14;i++)M.box(-2.8+m(1.9),.02,-.2-m(1.7),.03,.012,.024,0xe9cf9c,0,{ry:i})
  for(const s of [-1,1])M.box(-.16+s*.12,.02,-1.35,.02,.012,.42,0xffffff);M.box(-.16,.02,-1.56,.26,.012,.02,0xffffff);M.ball(-.09,.022,-1.3,.02,.006,.02,0xffffff,0,6)
  M.at(-.05,0,2.95,0,()=>{M.box(0,.1,0,.9,.2,.62,limestone,10);for(const s of [-1,1])M.box(s*.2+.05,.72,0,.4,1.04,.52,s>0?bleu:rouge,4,{soft:.1});M.cyl(.05,2.2,0,.08,.08,1.9,iron,4,9);M.box(.05,.5,-.27,.34,.28,.03,iron,4);M.box(.05,.5,-.29,.26,.18,.01,0xff8a2a,0,{glow:-1.3});M.box(.05,1.27,0,.92,.07,.62,iron,4)})
  meubler.poutres(M,[-1.6,1.5],3.2,8.9,0x5a4a44);meubler.lustre(M,0,2.42,.2,.5,6,0x5a4a44)}}
interieurs7.plumes={w:7.8,d:7.6,h:4.6,zoom:8.0,sol:['tomettes',0xc98a5a],lampes:[[-2.6,1.2,2.2,11,true],[.6,3.2,-.6,16]],
 mur:{fond:[0xdfe6c4,1],genre:'planches',bas:[0x6d9a78,11,1.1],bois:0x6a7f4a,bois2:0xe8e2b0,pas:.46,porche:0x5a6a3a},
 blocs:[[-2.75,2.95,1.1,1.0],[2.85,2.35,1.5,2.1],[-3.3,-1.0,.8,1.8]],ronds:[[.55,1.5,.62],[-1.35,-1.75,.42],[2.55,-2.1,.4],[.6,-.55,.3],[-1.9,1.5,.4]],
 places:{basile:[[-.5,.55,-.5,'oiseau'],[-2.35,-1.0,PI/2,'range'],[1.45,-1.2,PI-.4,'regardeHaut']]},lits:{basile:meubler.couche(-1.2,2.5,-PI/2-.0,1.92)},drap:{basile:0x2f8f6a},
 regards:[['La Générale',2.2,.95,'Une poule rousse, énorme, au milieu du lit. Elle te regarde comme on regarde un locataire. Basile dort dans le hamac depuis trois ans.'],['Les cages ouvertes',-1.2,-1.1,'Douze cages, douze portes décrochées. Sur chacune, une étiquette : « Sorti. Rentre pour la soupe. »'],['La couveuse',-2.1,2.2,'Un œuf bleu sur un coussin, près du poêle. Une pancarte : « Ne pas parler fort. Ne pas parler politique. »']],
 murs:{nord:(M,L)=>{craft.window(M,-2.2,2.5,1.1,1.6,dice(61),{lit:true,frame:0x5a6a3a,arch:true});for(let i=0;i<5;i++){const x=.1+(i%3)*.95,y=2.1+floor(i/3)*1.0+.15*(i%2);M.at(x,y,-.2,0,()=>{M.box(0,0,0,.34,.36,.3,[0xb98a5a,0x2f8f6a,0xf0a03c,0xe2572f,0x4f9fd8][i],11);for(const s of [-1,1])M.box(s*.12,.24,0,.32,.04,.38,0x7a4a2c,3,{rz:-s*.7});M.cyl(0,-.02,-.155,.07,.07,.01,0x1c1418,0,10,{rx:PI/2});M.cyl(0,-.14,-.2,.012,.012,.12,oak,3,5,{rx:PI/2});if(i%2===0)meubler.oiseau(M,0,-.13,-.22,0,[0x4f9fd8,0,0xd8587a,0,0xf0b43c][i],.8)})}},
  est:(M,L)=>{craft.window(M,1.7,2.4,1.0,1.4,dice(62),{lit:true,frame:0x5a6a3a});M.at(-1.4,2.6,-.1,0,()=>meubler.cadre(M,0,0,0,1.0,.76,0xc98a3c,0xcfe3ee,z=>{meubler.oiseau(M,-.18,-.28,z-.06,.8,0xe2572f,1.5);meubler.oiseau(M,.24,-.3,z-.06,-.7,0x4f9fd8,1.3)}))},
  ouest:(M,L)=>{craft.window(M,-1.9,2.4,1.0,1.4,dice(63),{lit:true,frame:0x5a6a3a});meubler.etagere(M,1.1,1.55,-.18,0,1.7,3,.46,(k,y)=>{for(let i=0;i<6;i++)M.lathe(-.68+i*.27,y,0,[[.085,0],[.095,.05],[.09,.22],[.06,.26]],[0xf0d27a,0xc98a4a,0xe8e2b0,0x8a5a34,0xd9b05a,0x6a4a3a][(i+k*2)%6],4,10)},0x8a6a3a,.26)},
  sud:(M,L)=>{for(const s of [-1,1])craft.window(M,s*2.6,2.1,.95,1.4,dice(64+s),{lit:true,frame:0x5a6a3a})}},
 meuble(M,r,g){
  const B=(x,y,z,ry,c,s)=>meubler.oiseau(M,x,y,z,ry,c,s)
  const x0=.55,z0=1.5,br=(P,r0,c=0x7a5a3a)=>M.strand(P,u=>r0*(1-.72*u),c,grain.ecorce,8);M.strand([[x0,-.05,z0],[x0-.05,1.1,z0+.05],[x0+.12,2.2,z0],[x0,3.3,z0-.1],[x0+.1,4.5,z0-.15]],u=>.34-.18*u,0x7a5a3a,grain.ecorce,10);for(let i=0;i<5;i++){const v=i*1.26;M.strand([[x0+.2*sin(v),.32,z0+.2*cos(v)],[x0+.42*sin(v),.08,z0+.42*cos(v)],[x0+.7*sin(v),-.02,z0+.7*cos(v)]],u=>.12*(1-.8*u),0x7a5a3a,grain.ecorce,6)}
  br([[x0,1.9,z0],[-.7,2.5,1.9],[-1.9,2.75,2.3],[-2.9,3.1,2.4]],.15);br([[x0+.05,2.3,z0],[1.4,2.9,.9],[2.5,3.1,.2],[3.1,3.5,-.5]],.14);br([[x0,2.7,z0-.05],[.1,3.2,.2],[-.5,3.45,-1.2],[-1.2,3.7,-2.2]],.12);br([[x0+.05,3.1,z0],[1.5,3.7,1.9],[2.5,4.1,2.4]],.1);for(const [x,y,z,q] of [[-2.7,3.35,2.3,.62],[-1.4,3.1,2.4,.5],[2.9,3.65,-.3,.66],[1.8,3.35,.5,.52],[-1.0,3.85,-1.9,.6],[-.1,3.65,-.5,.5],[2.3,4.15,2.2,.62],[.6,4.35,1.2,.7],[-.5,4.2,1.5,.5]])futaie.boule(M,x,y,z,q,q*.62,q,x>0?0x7dab49:0x6d9a48,12)
  B(-1.7,2.86,2.22,.6,0x4f9fd8);B(-2.2,2.95,2.3,-.4,0xf0b43c);B(1.5,3.0,.82,-.9,0xd8587a);B(2.2,3.13,.36,-.4,0x2f8f6a);B(-.4,3.5,-1.0,.2,0xe2572f);B(-.75,3.58,-1.5,.9,0xf6ead0,.9);for(const [x,y,z] of [[1.0,2.72,1.1],[-1.1,2.75,2.05]]){M.lathe(x,y,z,[[.08,-.02],[.17,.03],[.18,.08],[.14,.08],[.08,.03]],0x9a7a48,9,11);for(let i=0;i<3;i++)M.ball(x+.05*sin(i*2.1),y+.08,z+.05*cos(i*2.1),.032,.042,.032,i%2?0xf6ead0:0x9fd0d8,0,6)}
  M.at(-2.0,3.98,-1.35,.4,()=>{const n=M.n;M.ball(0,.2,0,.15,.21,.14,0xa9835a,6,10);M.grain(n,3);M.ball(0,.46,-.02,.15,.14,.13,0xc9a274,0,10);for(const f of [-1,1]){M.ball(f*.06,.47,-.13,.045,.045,.02,0xffc83c,0,8);M.ball(f*.06,.47,-.145,.018,.022,.01,ink,0,6);M.lathe(f*.1,.55,-.02,[[.035,0],[0,.09]],0xa9835a,0,5)}M.lathe(0,.43,-.14,[[.02,0],[0,.04]],0xe0a03c,0,5,{rx:-PI/2-.5})});for(const z of [-1.35,.9])M.box(0,4.2,z,7.7,.22,.24,0x5a6a3a,3)
  craft.cloth(M,(u,v)=>[mix(-2.35,-.1,v),2.32-.62*sin(PI*v)+.16*abs(u*2-1)*sin(PI*v),2.5+mix(-.46,.46,u)*(.3+.7*sin(PI*v))],{lanes:7,down:12,colors:[0x2f8f6a,0xf6ead0],sway:()=>0});for(const [a,b] of [[[-2.35,2.32,2.5],[-2.75,3.0,2.42]],[[-.1,2.32,2.5],[.4,2.7,1.7]]])tube5(M,[a,b],.018,0xd9bf8e,9,5);M.at(-1.3,0,1.85,0,()=>{for(const s of [-1,1])M.box(s*.2,1.0,0,.05,2.05,.05,0xa9713f,3,{rx:.0});for(let i=0;i<6;i++)M.cyl(0,.25+i*.32,0,.018,.018,.42,0xb98350,3,5,{rz:PI/2})},{rx:.22})
  meubler.lit(M,2.85,2.35,0,{w:1.35,l:2.05,c:0xf0a03c,bois:0x7a5a34,tete:1.35});M.at(2.75,.6,2.0,.35,()=>{const c=0xb5542a;M.ball(0,.24,.05,.3,.26,.36,c,0,14,{bump:.05});M.ball(0,.5,-.24,.13,.17,.13,c,0,11);M.ball(0,.62,-.27,.1,.1,.1,0xc9683a,0,10);for(let i=0;i<4;i++)M.ball(0,.72+.02*(i%2),-.33+.05*i,.022,.045,.03,0xd8322a,0,6);M.lathe(0,.6,-.36,[[.03,0],[0,.08]],0xf0b43c,0,6,{rx:-PI/2-.15});M.ball(0,.53,-.37,.025,.045,.02,0xd8322a,0,6);for(const s of [-1,1]){M.ball(s*.07,.64,-.34,.018,.02,.012,ink,0,6);M.ball(s*.27,.26,.06,.07,.16,.24,0x9a4422,0,9);M.box(s*.065,.675,-.345,.06,.012,.02,0x5a2410,0,{rz:-s*.35})}for(let i=0;i<5;i++)M.ball((i-2)*.05,.42+.03*(i%2),.4,.05,.16,.05,i%2?0x7a3418:0x4a2a22,0,6,{rx:.5});M.ball(0,.05,.03,.38,.09,.42,0xf6ead0,9,11)})
  meubler.poele(M,-2.75,3.05,0,0x6d9a78,4.6);M.at(-1.95,0,2.75,0,()=>{});M.at(-1.9,0,1.5,0,()=>{M.cyl(0,.3,0,.26,.3,.6,0xa9713f,3,12);M.ball(0,.64,0,.28,.09,.28,0xc52323,9,12);M.ball(0,.76,0,.085,.115,.085,0x7fc4e8,4,11);for(let i=0;i<6;i++)M.ball(.05*sin(i*2.2),.74+.03*(i%3),-.06+.01*i,.012,.012,.006,0x5f8fb0,0,4)});for(let k=0;k<2;k++)M.at(-1.35,k*.82,-1.75,.3+k*.5,()=>{const c=k?0xf0c04a:0xc98a3c;M.lathe(0,.42,0,[[.36,0],[.37,.05]],oak,3,14);for(let i=0;i<13;i++){const v=i*tau/13;if(i===3||i===4)continue;M.cyl(.34*sin(v),.75,.34*cos(v),.009,.009,.62,c,4,4)}M.lathe(0,1.05,0,[[.35,0],[.26,.16],[.03,.28]],c,4,13);M.sheet([[.2,.5,-.42],[.46,.5,-.62],[.46,1.0,-.62],[.2,1.0,-.42]],c,4);if(!k){M.cyl(0,.2,0,.05,.07,.42,oak,3,7);M.lathe(0,0,0,[[.3,0],[.1,.08]],oak,3,10)}})
  M.at(2.55,0,-2.1,0,()=>{M.lathe(0,0,0,[[.26,0],[.1,.08],[.07,.55],[.12,.66]],0xd9c3a2,2,12);M.lathe(0,.66,0,[[.1,0],[.4,.1],[.42,.16],[.36,.13]],0xe6d2b0,2,16);M.disc(0,.79,0,.37,0x7fc4dc,0,16);B(.3,.8,.12,-1.2,0xf0b43c,.9);B(-.16,.77,-.1,.6,0x4f9fd8,.9)});tube5(M,[[.6,4.2,-.65],[.45,1.75,-.55]],.01,0xd9bf8e,9,3);tube5(M,[[.6,4.2,-.65],[.78,1.75,-.55]],.01,0xd9bf8e,9,3);M.cyl(.61,1.74,-.55,.022,.022,.46,oak,3,6,{rz:PI/2});B(.52,1.76,-.55,.2,0xe2572f);B(.72,1.76,-.55,-.3,0xd8587a);M.lathe(.6,0,-.55,[[.24,0],[.27,.04],[.25,.05]],0xb9603c,0,13);for(let i=0;i<16;i++)M.ball(.6+.17*sin(i*2.4),.055,-.55+.17*cos(i*2.4),.018,.012,.018,i%3?0xf0d27a:0x6a4a3a,0,4)
  M.at(-3.3,0,-1.0,-PI/2,()=>{meubler.table(M,0,0,0,1.7,.7,.8,0xb98a4c,0x5a6a3a);craft.basket(M,-.5,.8,0,g,(x,y,z)=>{for(let i=0;i<10;i++)M.ball(x+.1*sin(i*2.4),y,z+.1*cos(i*2.4),.035,.03,.035,0xe8762c,0,5)});for(let i=0;i<4;i++)plume5(M,[.1+i*.05,.86,.0],.3,-.2+.1*i,.3-.2*i,[0x2f8f6a,0xe2572f,0x4f9fd8,0xf0b43c][i],0xffffff,.035);M.lathe(.18,.8,0,[[.05,0],[.07,.05],[.05,.13]],0x3f7f8f,4,10);M.box(.52,.82,-.05,.34,.03,.26,0x7d2b25,9,{ry:.2});M.box(.52,.84,-.05,.3,.02,.23,0xfff3d6,0,{ry:.2})});meubler.rond(M,-.2,-.6,1.5,[0xc9a05a,0xe8e2b0,0x6d9a78]);const w=dice(15);for(let i=0;i<22;i++)plume5(M,[w(-3,3),.03,w(-3,1)],.14,-PI/2+.1,w(tau),[0x4f9fd8,0xf0b43c,0xe2572f,0xf6ead0,0x2f8f6a][i%5],0xffffff,.02)}}
metiers.consigneDebout=(Q,n,T)=>{mainG(Q,-.12,1.15,-.36);mainD(Q,mix(.02,.2,cadence(T,1.4)),1.2,-.42);coudes(Q,.8,-.5,.3);Q.trx=.02;Q.try=.12;Q.sourcil=-.2}
//@@ foyers.js
'use strict'
const L8=meubler.couche
interieurs7.feu={w:9.8,d:7.6,h:3.5,zoom:7.6,sol:['tomettes',0xb5684a],lampes:[[.2,1.3,2.0,15,true],[-.4,2.6,-.6,12]],feux:[[.2,.3,2.75,1.35],[-.25,.3,2.85,.8]],
 mur:{fond:[0xc98a68,7],genre:'pierres',bas:[0x8a7a72,2,.9],bois:0x4a3630,porche:0x4a3630},
 blocs:[[.2,3.1,2.9,1.3],[1.6,-.35,2.0,1.0],[4.35,1.6,.9,2.1],[-4.4,.9,.8,2.6],[-3.6,2.9,1.7,1.4],[3.4,2.95,1.6,1.2]],ronds:[[-2.6,-1.1,.55],[-3.7,-2.6,.55],[3.6,-2.4,.7]],
 places:{garin:[[2.95,-.35,PI/2,'consigne',.495],[1.45,1.75,PI-.1,'souffle']],jehanne:[[-2.6,-.2,.0,'cruche'],[-3.55,.9,-PI/2,'range']],milo:[[-.6,-1.3,PI-.5,'danse'],[.1,.3,.2,'cloche']]},lits:{garin:L8(3.3,2.95,-PI/2,.74),jehanne:L8(-3.5,2.95,PI/2,.74),milo:L8(3.7,-2.35,PI/2,.62)},drap:{garin:0x4a4f60,jehanne:0xb9603c,milo:0xd8322a},
 regards:[['La table-enclume',1.5,-1.35,'On dîne sur une enclume. Le pain rebondit un peu. Dessous, gravé tout petit : « Le fer refroidit, la soupe aussi. Reste. » C’est l’écriture de Garin.'],['Le tour de Jehanne',-1.6,-1.2,'Un bol en cours. Deux empreintes de pouce au fond : un grand, un petit. L’étiquette dit : « Milo, trois ans. »'],['Le château de Milo',2.7,-1.7,()=>'Un lit fortifié. Sur le pont-levis : « Entrée interdite, sauf '+prenom7()+' et les gâteaux. »']],
 murs:{ouest:(M,L)=>{for(let j=0;j<3;j++)for(let i=0;i<7;i++)M.at(-1.9+i*.5+(j%2)*.2,1.5+j*.5,-.1,0,()=>craft.plate(M,0,0,0,.17+.02*((i+j)%2),pick([0x3f7f8f,0xd9b04a,0xb9603c,0x4f8f6a,0xf0dcb4],i+j*2),pick([0xf6ead0,0x5a3020,0x2f5f8a],i+j),{rx:-PI/2+.1}))},
  est:(M,L)=>{M.box(-.2,2.2,-.12,3.4,.1,.12,0x4a3630,3);for(let i=0;i<9;i++){const x=-1.7+i*.4;M.cyl(x,1.85,-.16,.018,.018,.62,i%3?0x7a4d2c:iron,3,5);if(i%3===0)for(const s of [-1,1])M.box(x+s*.035,1.5,-.16,.022,.2,.02,iron,4,{rz:s*.3});else M.box(x,1.54,-.16,.16,.1,.1,i%2?0x6b7590:0x8a94ab,4)}for(let i=0;i<5;i++)M.at(-1.4+i*.75,2.75,-.12,0,()=>{const p=[];for(let k=0;k<=9;k++){const v=-2.3+4.6*k/9;p.push([.13*sin(v),.13*cos(v),0])}tube5(M,p,.024,0x6b7389,4,5)})},
  nord:(M,L)=>{craft.window(M,-3.4,2.15,1.0,1.2,dice(71),{lit:true,stone:true});craft.window(M,3.6,2.15,1.0,1.2,dice(72),{lit:true,stone:true})},
  sud:(M,L)=>{craft.window(M,-3.0,1.95,1.0,1.2,dice(73),{lit:true,stone:true});for(let i=0;i<6;i++)M.at(2.0+(i%3)*.7,2.35-floor(i/3)*.6,-.06,0,()=>{M.box(0,0,0,.5,.4,.012,0xfff6e0,0,{rz:.06*(i%3-1)});M.ball(-.06,-.02,-.012,.09,.11,.006,i%2?0x285ce1:0xc52323,0,8);M.box(.1,.0,-.012,.02,.26,.006,0x6b7590,0,{rz:-.5});M.ball(-.06,.12,-.014,.03,.05,.006,0xf0b43c,0,6)})}},
 meuble(M,r,g){
  M.at(.2,0,3.1,0,()=>{M.box(0,.42,0,2.8,.84,1.2,0x9a6a52,7,{fade:.6});M.box(0,.86,-.02,2.95,.09,1.3,0x7a6a62,10);for(const s of [-1,1])M.box(s*1.3,1.4,.05,.26,1.1,1.1,0x9a6a52,7);M.lathe(0,1.9,.06,[[2.05,0],[1.8,.14],[.85,.95],[.62,1.6]],0x9a6a52,7,4,{from:PI/4,sz:.42});M.box(0,1.86,-.55,2.9,.2,.2,0x4a3630,3);M.ball(-.35,.9,-.1,.5,.12,.34,0xff7a2a,0,12,{glow:-1.4});for(let i=0;i<12;i++)M.ball(-.35+.4*sin(i*2.4),.95,-.1+.26*cos(i*2.4),.075,.055,.07,i%3?0x3a2a2a:0xffb04a,0,6,{glow:i%3?0:-1.6});M.ball(.75,.86,.05,.5,.62,.5,0xb5684a,7,13,{cap:PI*.52});M.ball(.75,1.02,-.44,.17,.16,.05,0x1c1012,0,9);M.ball(.75,.98,-.47,.12,.07,.03,0xff8a2a,0,8,{glow:-1.5});for(let i=0;i<3;i++)craft.jug(M,-1.05+i*.3,1.97,-.5,.5,[0x3f7f8f,0xd9b04a,0xb9603c][i],0xf6ead0)})
  M.at(1.6,0,-.35,0,()=>{M.lathe(0,0,0,[[.42,0],[.38,.07],[.34,.42],[.33,.46]],0x7a5236,3,13);M.box(0,.52,0,.5,.12,.34,0x565e72,4,{soft:.2});M.box(0,.64,0,1.95,.13,.62,0x6b7389,4,{soft:.12});M.lathe(-.98,.64,0,[[.2,0],[.17,.12],[.05,.4],[0,.44]],0x6b7389,4,10,{rz:PI/2,sx:.33});M.box(0,.712,0,1.9,.012,.9,0xb07a45,11);for(const [x,z,c] of [[-.55,.14,0x3f7f8f],[.1,-.2,0xd9b04a],[.62,.12,0xb9603c]]){M.lathe(x,.72,z,[[.05,0],[.12,.03],[.14,.08],[.12,.08]],c,4,12);M.disc(x,.775,z,.12,0xc98a3c,0,11)}craft.loaf(M,.35,.72,.25,.4,.95);M.lathe(-.2,.72,.24,[[.06,0],[.07,.13],[.06,.13]],0x8a94ab,4,9)});meubler.tabouret(M,2.95,-.35,0x7a5236);meubler.tabouret(M,.35,-.9,0x9a6a3c);M.at(1.5,0,-1.2,.2,()=>stool(M,0,0,0xb98350))
  M.at(-2.6,0,-1.1,0,()=>{M.lathe(0,.14,0,[[.46,-.05],[.5,0],[.46,.05]],0x9a7a52,3,16);M.disc(0,.19,0,.46,0xa98a5a,3,16);M.cyl(0,.42,0,.05,.06,.5,0x8a6240,3,7);M.cyl(0,.7,0,.27,.27,.06,0xb98a58,3,15);M.lathe(0,.73,0,[[.1,0],[.18,.07],[.2,.16],[.17,.17],[.14,.07]],0xa58a78,0,14);for(const f of [-1,1])M.box(f*.5,.34,0,.07,.68,.07,0x8a6240,3);M.box(-.5,.7,0,.3,.05,.6,0xb98350,3);M.lathe(-.5,.73,-.1,[[.07,0],[.1,.05],[.09,.08]],0xb9603c,0,10);M.ball(-.5,.79,.16,.09,.08,.09,0xa58a78,0,8)});meubler.etagere(M,-4.55,.55,.9,-PI/2,2.5,3,.46,(k,y)=>{for(let i=0;i<7;i++)M.lathe(-1.05+i*.35,y,0,[[.05,0],[.1+.02*(i%2),.05],[.11,.12+.05*(k%2)],[.07,.2],[.09,.24]],pick([0xb9603c,0x3f7f8f,0xd9b04a,0x4f8f6a,0xa85436,0xf0dcb4],i*2+k),i%2?4:0,10)});for(const [x,z,s,c] of [[-3.75,-2.75,1,0xb9603c],[-3.2,-3.05,.75,0x3f7f8f],[-4.2,-2.2,.7,0xc97a4c]])M.at(x,0,z,0,()=>{M.lathe(0,0,0,[[.16,0],[.3,.2],[.36,.55],[.28,.85],[.15,1.0],[.2,1.1],[.17,1.1]],c,0,14);for(const k of [.4,.55])M.lathe(0,k,0,[[.345,-.014],[.36,0],[.345,.014]],0x5a3020,0,14)},{s})
  meubler.lit(M,-3.6,2.95,PI/2,{w:1.15,l:1.9,c:0xb9603c,bois:0x7a4a34});meubler.lit(M,3.4,2.95,-PI/2,{w:1.15,l:1.9,c:0x4a4f60,bois:0x3f3a40});M.box(2.85,.66,2.7,.26,.05,.2,0x7d2b25,9,{ry:.4});M.box(2.85,.69,2.7,.22,.012,.17,0xfff3d6,0,{ry:.4});tube5(M,[[2.7,.7,2.62],[2.92,.74,2.75]],.007,0xf6ead0,0,3)
  M.at(3.75,0,-2.35,PI/2,()=>{M.box(0,.22,0,1.0,.4,1.6,0xa9713f,11);M.box(0,.44,0,.9,.1,1.5,0xf6ead0,9);M.box(0,.5,-.2,.92,.08,1.0,0xd8322a,9);M.ball(0,.55,.6,.3,.09,.16,0xffffff,9,10);for(const s of [-1,1])for(const q of [-1,1]){M.cyl(s*.52,.55,q*.82,.15,.15,1.1,0xd9b27a,11,11);for(let i=0;i<5;i++){const v=i*tau/5;M.box(s*.52+.13*sin(v),1.15,q*.82+.13*cos(v),.08,.11,.06,0xd9b27a,11,{ry:v})}M.cyl(s*.52,1.45,q*.82,.008,.008,.6,oak,3,4);M.sheet([[s*.52,1.72,q*.82],[s*.52+.26,1.66,q*.82,.01],[s*.52,1.58,q*.82]],s*q>0?0x285ce1:0xc52323,9)}for(const s of [-1,1]){M.box(s*.52,.5,0,.05,.5,1.4,0xc99a5f,11);for(let i=0;i<5;i++)M.box(s*.52,.8,-.56+i*.28,.055,.12,.14,0xc99a5f,11)}M.box(0,.05,-1.2,.6,.05,.7,0x8a5a34,11,{rx:.05});for(const s of [-1,1])tube5(M,[[s*.28,.07,-1.5],[s*.3,.72,-.85]],.01,iron,4,3)});M.at(1.0,0,-2.6,.7,()=>{M.box(0,.5,0,.18,.2,.6,0xd9b27a,11);for(const s of [-1,1])for(const q of [-1,1])M.cyl(s*.07,.24,q*.22,.022,.026,.42,0xb98350,3,5);M.ball(0,.72,-.36,.075,.1,.16,0xd9b27a,11,8);M.box(0,.6,-.28,.1,.26,.12,0xd9b27a,11,{rx:.4});for(const s of [-1,1])M.strand([[s*.12,.03,-.45],[s*.12,.0,0],[s*.12,.03,.45]],()=>.024,0x8a5a34,3,5);for(let i=0;i<4;i++)M.ball(0,.74-.07*i,-.24+.05*i,.03,.05,.03,0xc52323,9,5)})
  meubler.tapis(M,.2,.9,3.0,1.5,[0x5a2f22,0xe0a050,0x8a3a2a]);meubler.poutres(M,[-1.9,.6],3.5,9.7,0x4a3630);M.at(-.4,2.62,-.6,0,()=>{M.cyl(0,.5,0,.015,.015,.7,iron,4,5);M.lathe(0,0,0,[[.52,-.04],[.58,0],[.52,.04]],iron,4,18);for(let i=0;i<6;i++){const v=i*tau/6,p=[];for(let k=0;k<=7;k++){const q=-2.2+4.4*k/7;p.push([.55*sin(v)+.1*sin(q)*cos(v),-.02+.1*cos(q),.55*cos(v)-.1*sin(q)*sin(v)])}tube5(M,p,.016,0x8a94ab,4,4);candle(M,.55*sin(v),.04,.55*cos(v))}})}}
interieurs7.veille={w:7.4,d:7.4,h:5.2,octo:true,zoom:7.9,sol:['dalles',0xdfe3ea,.8,0x8fa8cc],lampes:[[0,3.0,.3,15],[-1.9,1.2,1.7,8,true]],feux:[],
 mur:{fond:[0xdfe6f2,1],genre:'lisse',bas:[0x2a5a98,11,1.05],bois:0x33507a,porche:0x33507a},
 blocs:[[0,2.75,1.7,.9],[2.75,.3,1.0,2.0],[-2.8,.2,.8,1.8]],ronds:[[1.75,-2.05,.35],[-1.6,-2.2,.35]],
 places:{isaure:[[.0,1.95,0,'polit'],[-1.95,.2,PI/2,'accoude'],[1.3,-.9,-2.2,'contemple']]},lits:{isaure:L8(2.75,.3,PI,.74)},drap:{isaure:0x2a6fb0},
 regards:[['Le dortoir des heaumes',1.55,1.45,'Vingt niches, vingt heaumes, vingt petites couvertures. Sur chacune, un prénom brodé. Le bassinet du fond s’appelle Bernard.'],['La lettre sur l’établi',-.7,1.75,'« Au chevalier qui viendra : regarde par la fente avant de regarder par l’épée. » Elle est datée d’il y a dix ans. Elle n’a pas trouvé à qui la donner.'],['Le heaume fêlé',-1.7,1.05,'Un vieux heaume, seul sur un coussin. Il a sauvé quelqu’un. Elle ne le vend pas, ne le répare pas, et ne dit pas qui.']],
 murs:(()=>{const niches=(n,y0)=>(M,L)=>{for(let j=0;j<n;j++)for(let i=0;i<2;i++){const x=-.62+i*1.24,y=y0+j*.92,c=[0xd9e4f2,0xf2b83c,0x3f9c82,0xb0302c,0x9fb2cc,0x4a5270,0xdc8c80][(i+j*2+n*3)%7],pts=[[x+.42,y-.3,-.012],[x-.42,y-.3,-.012]];for(let k=0;k<=8;k++){const v=-PI/2+PI*k/8;pts.push([x+sin(v)*.42,y+.1+cos(v)*.36,-.012])}M.sheet(pts,0x22365a,0,{single:true});M.at(x,y+.1,0,0,()=>arc8(M,.41,.13,-.11,-.01,0,{n:7,haut:.857,tons:[0xb7c3da,0xc9d3e6],clef:.025,avance:.012,jeu:0,joues:false}));M.box(x,y-.33,-.12,1.0,.07,.34,0xc9d3e6,10);M.ball(x,y-.04,-.15,.17,.19,.16,c,4,13);M.lathe(x,y-.24,-.15,[[.14,0],[.17,.08]],c,4,13);M.box(x,y-.02,-.305,.22,.032,.03,ink);M.ball(x,y-.15,-.2,.25,.13,.16,pick([0x8a35a0,0xf0b43c,0xe2572f,0x2f7391,0x2f8f6a,0xe0608a],i*2+j+n),9,10);M.box(x,y-.07,-.33,.26,.05,.03,0xffffff,9)}};
  return {1:niches(3,1.75),7:niches(3,1.75),2:niches(2,2.4),6:(M,L)=>{niches(1,3.6)(M,L);craft.window(M,0,2.15,.8,1.5,dice(75),{lit:true,arch:true,stone:true})},
  0:(M,L)=>{const c=[0x4f8fd0,0xe0b43a,0xd9582c,0xf6ead0,0x2a5a98,0x8fc7e8];M.box(0,3.1,-.03,1.4,2.0,.03,0x22365a);for(let j=0;j<7;j++)for(let i=0;i<5;i++){const x=-.54+i*.27,y=2.28+j*.27,q=hypot(x,y-3.1);M.box(x,y,-.05,.245,.245,.02,q<.32?0xe0b43a:q<.6?0xd9582c:c[(i*2+j*3)%6],0,{glow:-.6})}for(const s of [-1,1])M.box(s*.77,3.1,-.07,.14,2.3,.16,0xc9d3e6,10);for(const y of [2.02,4.18])M.box(0,y,-.07,1.7,.14,.2,0xc9d3e6,10)},
  3:(M,L)=>craft.window(M,0,2.4,.7,1.5,dice(76),{lit:true,arch:true,stone:true}),5:(M,L)=>craft.window(M,0,2.4,.7,1.5,dice(77),{lit:true,arch:true,stone:true})}})(),
 meuble(M,r,g){
  meubler.table(M,0,2.75,0,1.7,.85,.84,0xb9c4d8,0x33507a);M.ball(.35,1.02,2.7,.17,.19,.16,0xd9e4f2,4,14);M.lathe(.35,.84,2.7,[[.14,0],[.17,.08]],0xd9e4f2,4,14);M.box(.35,1.03,2.55,.22,.03,.03,ink);M.box(-.4,.855,2.65,.4,.01,.3,0xf3e2bd,0,{ry:.2});tube5(M,[[-.3,.87,2.6],[-.16,1.05,2.7]],.007,0xffffff,0,3);for(let i=0;i<4;i++)M.lathe(-.7+i*.16,.84,2.98,[[.035,0],[.045,.05],[.03,.1]],[0x4f8fd0,0xf6ead0,0xe0b43a,0xffffff][i],4,8);candle(M,.72,.84,2.9)
  meubler.lit(M,2.75,.3,PI,{w:.95,l:1.95,c:0x2a6fb0,bois:0x33507a});meubler.rond(M,-.1,-.35,1.75,[0x2a5a98,0xf6ead0,0x4f8fd0,0xf6ead0]);meubler.chaise(M,-.1,.35,.0,0x33507a,0xf6ead0);M.box(-.1,.56,.33,.26,.04,.2,0x7d2b25,9);M.box(-.1,.58,.33,.22,.02,.17,0xfff3d6)
  M.at(-2.8,0,.2,-PI/2,()=>{M.box(0,.42,0,1.8,.84,.55,0x33507a,11);M.box(0,.87,-.02,1.9,.06,.65,0xb9c4d8,3);for(let i=0;i<3;i++){M.box(-.6+i*.6,.45,-.285,.5,.56,.03,0x4a6d9a,11);M.ball(-.6+i*.6,.5,-.31,.028,.028,.028,brass,4,6)}M.ball(.45,.95,0,.27,.07,.22,0x8a262e,9,12);M.ball(.45,1.12,0,.17,.19,.16,0x8a94a8,4,13);M.box(.45,1.13,-.155,.22,.03,.03,ink);tube5(M,[[.52,1.3,-.06],[.47,1.2,-.15],[.54,1.12,-.155],[.5,1.02,-.15]],.008,0x1c1418,0,3);for(let i=0;i<5;i++)M.box(-.6+.12*i,.91,.05,.14,.02,.12,[0xf6ead0,0x9fc4dd,0xffffff,0xe9d8a8,0xf6ead0][i],9,{ry:i*.5});M.lathe(-.15,.9,-.1,[[.07,0],[.08,.06],[.06,.09]],0xe0b43a,4,10)})
  for(const [x,z] of [[1.75,-2.05],[-1.6,-2.2]])M.at(x,0,z,0,()=>{for(let i=0;i<3;i++){const v=i*tau/3;M.strand([[0,.3,0],[.16*sin(v),.2,.16*cos(v)],[.27*sin(v),0,.27*cos(v)]],()=>.022,iron,4,5)}M.cyl(0,.85,0,.022,.022,1.15,iron,4,7);M.lathe(0,1.42,0,[[.03,0],[.2,.03],[.21,.06]],brass,4,12);for(let i=0;i<5;i++)candle(M,.14*sin(i*1.26),1.46,.14*cos(i*1.26));candle(M,0,1.46,0)});M.cyl(0,4.1,.3,.014,.014,1.7,iron,4,5);for(const [q,y] of [[.95,3.25],[.55,3.55]]){M.lathe(0,y,.3,[[q-.05,-.035],[q,0],[q-.05,.035]],brass,4,22);for(let i=0;i<10;i++)candle(M,(q-.02)*sin(i*tau/10),y+.03,.3+(q-.02)*cos(i*tau/10))}tube5(M,[[1.1,5.1,-1.4],[1.1,1.35,-1.4]],.014,0xc9a870,9,4);M.ball(1.1,1.3,-1.4,.04,.07,.04,0x2a6fb0,9,7)}}
interieurs7.trompe={w:7.4,d:7.4,h:5.6,octo:true,zoom:8.1,sol:['lames',0xa9713f,.42],lampes:[[.3,3.1,.2,16],[-1.8,1.1,1.6,8,true]],
 mur:{fond:[0xf0dcb4,2],genre:'lisse',bas:[0x9a2a2a,11,1.0],bois:0x6a3026,porche:0x6a3026},
 blocs:[[.1,2.6,1.2,.9],[-2.75,.2,1.0,2.0]],ronds:[[2.55,-1.2,.45],[2.4,1.0,.5],[-1.55,-2.2,.4],[1.3,-2.45,.3]],
 places:{aubin:[[.1,1.75,0,'appelle'],[1.0,-.2,PI*.8,'ecritDebout'],[-1.35,1.1,PI/2,'contemple']]},lits:{aubin:L8(-2.75,.2,PI,.74)},drap:{aubin:0xc02a2a},
 regards:[['Le miroir du héraut',1.5,1.3,'Un grand miroir, et à la craie, sur le bord : « Plus fort. Moins fort. Souris. Pas comme ça. »'],['Le mur des trompes',-1.3,1.6,'Onze trompes, de la plus grave à la plus aiguë. La douzième place est vide. « Prêtée à mon père », dit l’étiquette. La date a trente ans.'],['Le cornet acoustique',1.75,-1.05,'Un tuyau descend du toit jusqu’à l’oreiller. On y entend toute la place. Quelqu’un, en bas, commande une brioche.']],
 murs:{0:(M,L)=>{craft.banner(M,0,4.6,1.7,2.4,0xb52a2a,m=>craft.sun(m,1.1));},1:(M,L)=>{for(let i=0;i<4;i++)M.at(.0,1.6+i*.62,-.16,0,()=>{const k=1.15-.17*i;tube5(M,[[-.6*k,0,0],[.2*k,.03,0],[.5*k,.05,0]],.02,brass,4,6);M.lathe(.5*k,.05,0,[[.02,0],[.045,.1*k],[.17*k,.3*k]],brass,4,12,{rz:-PI/2});if(i%2===0)M.sheet([[-.4*k,0,0],[.1*k,.01,0],[.1*k,-.3,0,.01],[-.15*k,-.36,0,.012],[-.4*k,-.3,0,.01]],i?0x1f4d9c:0xb52a2a,9)})},
  7:(M,L)=>{craft.window(M,0,3.3,.9,1.8,dice(81),{lit:true,arch:true,stone:true});for(let i=0;i<5;i++)M.cyl(-.7+i*.35,1.4,-.14,.05,.05,.62,[0xf6ead0,0xe0c890][i%2],0,8,{rz:.05*(i-2)});M.box(0,1.12,-.16,2.0,.06,.26,0x6a3026,3)},
  2:(M,L)=>{M.box(0,2.0,-.06,1.0,2.1,.08,0xc9982c,4);M.box(0,2.0,-.11,.84,1.92,.02,0xbfd6e6,4,{glow:-.12});M.sheet([[.3,2.8,-.125],[.1,2.8,-.125],[-.3,1.4,-.125],[-.1,1.4,-.125]],0xffffff,0);M.lathe(0,3.12,-.06,[[0,-.03],[.24,-.03],[.24,.03],[0,.03]],0xc9982c,4,12,{rx:PI/2,arc:PI,from:-PI/2})},
  6:(M,L)=>{for(let j=0;j<4;j++)for(let i=0;i<5;i++){M.box(-.8+i*.4,1.5+j*.36,-.14,.36,.32,.3,0x6a3026,11);M.cyl(-.8+i*.4,1.5+j*.36,-.31,.08,.08,.14,(i+j)%3?0xf6ead0:0xe0c890,0,7,{rx:PI/2});if((i*3+j)%4===0)M.ball(-.8+i*.4,1.44+j*.36,-.37,.03,.03,.012,0xc52323,0,6)}},3:(M,L)=>craft.window(M,0,2.6,.7,1.5,dice(82),{lit:true,arch:true,stone:true}),5:(M,L)=>craft.banner(M,0,4.2,1.0,1.9,0xf0b43c,null)},
 meuble(M,r,g){
  for(let i=0;i<17;i++){const v=2.35-i*.29,q=2.85,y=.22+i*.235;if(y>4.6)break;M.at(q*sin(v),y,q*cos(v),v,()=>{M.box(0,0,.1,.92,.09,.95,i%2?0xb98350:0xa9713f,3);M.box(0,-.12,.3,.1,.2,.4,0x6a3026,3)});if(i%2===0)M.cyl((q-.4)*sin(v),y+.4,(q-.4)*cos(v),.016,.016,.8,brass,4,4)}{const p=[];for(let i=0;i<17;i++){const v=2.35-i*.29;p.push([2.45*sin(v),1.05+i*.235,2.45*cos(v)])}tube5(M,p,.03,0x6a3026,3,6)}
  M.at(.1,0,2.6,0,()=>{M.box(0,.09,-.55,1.5,.18,1.3,0x9a2a2a,11);M.box(0,.7,0,1.0,1.05,.55,0x6a3026,11);for(const s of [-1,0,1])M.box(s*.33,.72,-.29,.28,.8,.03,0x8a4434,11);M.box(0,1.28,-.06,1.15,.07,.66,0xc9982c,4,{rx:-.28});M.box(0,1.34,-.08,.66,.02,.42,0xf6ead0,0,{rx:-.28});M.at(0,.75,-.315,0,()=>craft.sun(M,.4,0xf0b43c));M.lathe(.42,1.36,.16,[[.05,0],[.08,.05],[.07,.13],[.05,.15]],0xe0a02c,4,10);M.cyl(.46,1.56,.16,.008,.008,.2,0xb98350,3,4,{rz:-.3})})
  meubler.lit(M,-2.75,.2,PI,{w:1.0,l:1.95,c:0xc02a2a,bois:0x6a3026});tube5(M,[[-3.1,5.4,-.5],[-3.1,1.6,-.5],[-2.95,1.2,-.62]],.05,brass,4,8);M.lathe(-2.95,1.2,-.62,[[.05,0],[.09,.05],[.2,.2]],brass,4,13,{rx:-2.4});meubler.rond(M,-.1,-.4,1.6,[0x9a2a2a,0xf0c04a,0xf6ead0,0x9a2a2a]);M.at(2.55,0,-1.2,0,()=>{M.cyl(0,.33,0,.42,.42,.6,0xc02a2a,9,16);for(const y of [.05,.62])M.lathe(0,y,0,[[.42,-.03],[.45,0],[.42,.03]],0xf0c04a,4,16);for(let i=0;i<8;i++){const v=i*PI/4;tube5(M,[[.44*sin(v),.06,.44*cos(v)],[.44*sin(v+.39),.6,.44*cos(v+.39)],[.44*sin(v+.78),.06,.44*cos(v+.78)]],.009,0xfff2dc,9,3)}M.disc(0,.645,0,.41,0xf6ead0,9,16);for(const s of [-1,1])tube5(M,[[s*.1,.67,.15],[s*.2,.67,-.25]],.014,0xd9b27a,3,4)})
  M.at(-1.55,0,-2.2,0,()=>{for(let i=0;i<7;i++)M.cyl(.13*sin(i*.9),.45,.13*cos(i*.9),.03,.03,.9+.1*(i%3),[0xf6ead0,0xe0c890,0xf6ead0][i%3],0,7,{rx:.08*cos(i),rz:.08*sin(i)});M.lathe(0,0,0,[[.24,0],[.27,.35],[.25,.36]],0x8a5a34,3,13)});M.at(1.3,0,-2.45,0,()=>{for(let i=0;i<5;i++)M.lathe(.12*sin(i*1.26),0,.12*cos(i*1.26),[[.06,0],[.085,.06],[.08,.15],[.055,.18]],i%2?0xe0a02c:0xc98a1c,4,9)});M.cyl(.3,4.6,.2,.014,.014,1.6,iron,4,5);meubler.lustre(M,.3,3.4,.2,.75,8,0xc9982c);for(let i=0;i<12;i++){const x=-1.2+.7*sin(i*2.1)*1.6,z=-.3+.8*cos(i*2.7)*1.3;M.box(x,hypot(x+.1,z+.4)<1.72?.046:.02,z,.17,.008,.12,0xfdf6e4,0,{ry:i*1.1})}}}
metiers.ecritDebout=(Q,n,T)=>{mainG(Q,-.14,.92,-.28);mainD(Q,mix(-.02,.12,cadence(T,1.8)),.98+.012*sin(T*22),-.32);coudes(Q,.9,-.6,.3);Q.trx=-.2;Q.urx=-.03}
interieurs7.serre={w:9.4,d:7.8,h:4.5,zoom:8.1,sol:['dalles',0xd9cdb4,1.0,0xc4b594],lampes:[[.4,3.0,-.2,17],[-2.9,1.2,1.9,9,true]],
 mur:{fond:[0xe6efdc,1],genre:'colombes',croix:false,pas:1.6,bas:[0xb5684a,7,.95],bois:0x6f8f7a,porche:0x6f8f7a},
 blocs:[[2.0,1.05,2.4,1.0],[-3.3,2.9,2.4,1.6],[4.2,-.9,.9,3.4],[-4.35,-1.2,.8,2.6]],ronds:[[-.6,-.9,.95],[1.0,3.25,.4],[2.6,3.2,.4],[-1.4,1.6,.22],[-2.0,2.6,.22],[3.0,-2.9,.4]],
 places:{mahaut:[[2.0,.2,PI,'bouquet'],[3.35,-.9,-PI/2,'range']],florimond:[[-2.4,.3,-.4,'joue'],[-3.4,-1.2,PI/2,'cherche']]},lits:{mahaut:L8(-3.3,2.85,PI/2,.76),florimond:L8(-3.2,2.85,PI/2,2.75)},drap:{mahaut:0xe0608a,florimond:0x6a2f9a},
 regards:[['Les boulettes de papier',-2.2,-.6,'Vingt-six essais. « Heaume, pomme, chrome, baume… » Le dernier dit : « Heaume, homme. Non. Heaume, fantôme ! » C’est souligné trois fois, puis barré.'],['Le rosier noir',1.9,2.1,'Une rose presque noire, sous cloche. « Pour le jour où je n’éternuerai plus », a écrit Mahaut. Il y a une date de naissance.'],['Le bassin',-.6,-2.1,'Trois carpes. L’une suit les pas de Florimond et bat la mesure avec la queue. Elle est toujours en avance.']],
 murs:(()=>{const verre=(x,y,w,h)=>(M)=>{M.box(x,y,-.015,w,h,.02,0x8fc3d0,0,{glow:.55});M.sheet([[x+w*.4,y+h*.45,-.03],[x+w*.1,y+h*.45,-.03],[x-w*.4,y-h*.3,-.03],[x-w*.4,y-h*.05,-.03]].reverse(),0xdff2f6,0,{single:true,glow:.5});for(let i=0;i<=3;i++)M.box(x-w/2+i*w/3,y,-.05,.05,h,.07,0x6f8f7a,3);for(let j=0;j<=3;j++)M.box(x,y-h/2+j*h/3,-.05,w,.05,.07,0x6f8f7a,3)};
  return {nord:(M,L)=>{for(const x of [-.4,1.75,3.6])verre(x,2.65,1.5,2.9)(M)},est:(M,L)=>{for(const x of [-2.3,-.4,1.6])verre(x,2.65,1.5,2.9)(M)},ouest:(M,L)=>{verre(-2.4,2.2,1.4,2.0)(M);M.at(.6,1.7,-.12,0,()=>{M.ball(0,0,0,.24,.31,.12,0xb9762f,11,14);M.cyl(0,.02,-.12,.065,.065,.012,0x4a2c1c,0,12,{rx:PI/2});M.box(0,.5,0,.07,.55,.05,0x5a3626,3)});M.at(1.3,1.75,-.1,0,()=>{M.box(0,0,0,.26,.5,.07,0x8a4a26,11,{taper:.2});M.box(0,.45,0,.05,.5,.04,0x3a2218,3);for(const s of [-1,1])M.ball(s*.07,0,-.05,.02,.06,.01,ink,0,6)});M.at(2.0,1.7,-.1,0,()=>{for(let i=0;i<6;i++)M.cyl(-.15+i*.06,-.03*i,0,.022,.022,.5-.06*i,0xd9a86a,3,6);M.box(0,.08,-.03,.38,.05,.02,0x6a2f9a,9)})},sud:(M,L)=>{for(const s of [-1,1])verre(s*2.9,2.4,1.9,2.3)(M)}}})(),
 meuble(M,r,g){
  const vert=(x,y,z,q,c=0x6d9a48)=>futaie.boule(M,x,y,z,q,q*.85,q,c,7),fleur=(x,y,z,q,c)=>{for(let k=0;k<5;k++){const e=k*tau/5+x;M.ball(x+q*.62*sin(e),y,z+q*.62*cos(e),q*.46,q*.3,q*.46,c,0,5)}M.ball(x,y+q*.12,z,q*.32,q*.3,q*.32,c===0xf6c244?0x8a4a20:0xf6c244,0,5)},pot=(x,y,z,s,c,fl,h=.5)=>{M.lathe(x,y,z,[[.12*s,0],[.17*s,.2*s],[.19*s,.26*s],[.16*s,.27*s]],c,0,11);vert(x,y+(.26+h*.4)*s,z,.24*s,0x7dab49);if(fl!==null)for(let i=0;i<5;i++)fleur(x+.2*s*sin(i*2.4),y+(.3+h*.5)*s+.08*s*(i%3),z+.2*s*cos(i*2.4),.085*s,fl)}
  M.lathe(-.6,0,-.9,[[.98,0],[1.0,.34],[.86,.36],[.84,.1]],0xc9b594,2,22);M.lathe(-.6,.34,-.9,[[1.03,0],[1.03,.07],[.82,.07],[.82,0]],0xe6d9bc,10,22);M.disc(-.6,.27,-.9,.85,0x5fb0b8,0,22);for(const [x,z,c] of [[-.85,-.75,0xe2572f],[-.35,-1.1,0xf6ead0],[-.5,-.5,0xf0a03c]])craft.fish(M,x,.27,z,x*7,.32,c);for(const [x,z] of [[-.25,-.65],[-1.05,-1.15],[-.75,-1.4]])M.cyl(x,.285,z,.14,.14,.012,0x5f9a45,0,12);fleur(-.25,.33,-.65,.13,0xf6d0dc)
  meubler.table(M,2.0,1.05,0,2.4,.95,.86,0xa9b394,0x6f8f7a);for(let i=0;i<4;i++)craft.bouquet(M,1.05+i*.42,.98,1.15,.95,[0xe8483f,0xf6c244,0xffffff,0xb565c9][i],[0xf59ab8,0xff9a3d,0xf59ab8,0x8a5fc9][i],g,i%3);for(let i=0;i<4;i++)M.lathe(1.05+i*.42,.86,1.15,[[.07,0],[.09,.15],[.085,.18]],[0x9fb0b8,0xb9603c,0x7f97a8,0xd9b795][i],4,10);M.at(2.85,.86,.95,0,()=>{M.cyl(0,.02,0,.17,.17,.04,0x5a3626,3,14);tube5(M,[[0,.04,0],[.02,.2,0],[0,.32,0]],.008,0x3f5f2f,0,4);M.ball(0,.36,0,.06,.055,.06,0x3a0f1c,0,9);M.lathe(0,.04,0,[[.15,0],[.155,.28],[.1,.44],[0,.5]],0xdff2f6,4,14,{glow:-.06})});for(const [x,q] of [[1.3,.3],[2.2,.7]])M.at(x,.875,.8,q,()=>{M.box(0,0,0,.03,.012,.2,0xd8e2f0,4);M.box(0,.01,.14,.035,.025,.12,0xb98350,3)})
  for(let k=0;k<3;k++){M.box(4.35-k*.32,.34+k*-.0+(2-k)*.34,-.9,.36,.05,3.3,0x8aa392,3);for(const z of [-2.3,.5])M.box(4.35-k*.32,(.34+(2-k)*.34)/2,z,.3,.34+(2-k)*.34,.06,0x6f8f7a,3)}for(let k=0;k<3;k++)for(let i=0;i<5;i++)pot(4.35-k*.32,.37+(2-k)*.34,-2.2+i*.65,.72,pick([0xb9603c,0x3f7f8f,0xd9b795],i+k),pick([0xe8483f,0xffffff,0xf6c244,0xb565c9,0xf59ab8,null],i*2+k),.5)
  for(const [x,z,c] of [[1.0,3.25,0xff9a2e],[2.6,3.2,0xf4d03c],[3.0,-2.9,0xff9a2e]]){M.lathe(x,0,z,[[.22,0],[.32,.32],[.36,.44],[.3,.45]],0xb9603c,0,14);M.cyl(x,.85,z,.05,.04,.85,0x7a5236,3,7);for(const [a1,b1,c1,q] of [[0,1.55,0,.5],[.28,1.3,.14,.34],[-.26,1.34,-.1,.36]])futaie.boule(M,x+a1,b1,z+c1,q,q*.85,q,0x4f8a3a,9);for(let i=0;i<9;i++)M.ball(x+.44*sin(i*2.4),1.2+.08*i,z+.44*cos(i*2.4),.07,.07,.07,c,0,7)}
  meubler.poutres(M,[-2.4,0,2.3],4.5,9.3,0x6f8f7a);for(const z of [-2.4,0])for(let i=0;i<9;i++){const x=-3.9+i*.98+.2*(z<0);vert(x,4.18,z,.3,0x7dab49);for(let k=0;k<5;k++)M.ball(x+.05*sin(k*2),3.92-.13*k,z+.05*cos(k*2),.115-.018*k,.08,.115-.018*k,k%2?0xb58ae0:0x9a6fd0,0,6)}
  meubler.lit(M,-3.35,2.85,PI/2,{w:1.3,l:2.0,c:0xe0608a,bois:0x6f8f7a});for(const [x,z] of [[-2.0,2.05],[-2.0,3.6],[-4.5,2.05]])M.box(x,1.2,z,.12,2.4,.12,0x6f8f7a,3);M.box(-3.25,2.42,2.85,2.7,.1,1.75,0xb98350,11);for(let i=0;i<9;i++)M.cyl(-4.5+i*.31,2.72,2.0,.018,.018,.5,0x6f8f7a,3,5);M.box(-3.25,2.98,2.0,2.7,.05,.06,0x6f8f7a,3);M.box(-3.2,2.53,2.85,1.95,.14,.95,0xf6ead0,9);M.box(-3.0,2.62,2.85,1.5,.07,1.0,0x6a2f9a,9);M.ball(-4.05,2.68,2.85,.16,.09,.36,0xffffff,9,10);M.at(-1.72,0,2.5,PI/2,()=>{for(const s of [-1,1])M.box(s*.2,1.25,0,.05,2.6,.05,0xa9713f,3);for(let i=0;i<8;i++)M.cyl(0,.25+i*.3,0,.018,.018,.42,0xb98350,3,5,{rz:PI/2})},{rx:-.2})
  M.at(-4.35,0,-1.2,-PI/2,()=>{meubler.table(M,0,0,0,2.5,.75,.8,0xb98350,0x5a2488);const w=dice(26);for(let i=0;i<14;i++)M.box(w(-1.1,1.1),.808+.004*i,w(-.25,.25),.24,.004,.32,0xfdf6e4,0,{ry:w(-1,1)});M.lathe(.8,.8,.1,[[.03,0],[.05,.03],[.03,.07]],0x26304f,4,8);tube5(M,[[.8,.86,.1],[.9,1.1,.05]],.008,0xffffff,0,3);candle(M,-.9,.81,.15);meubler.chaise(M,-.1,-.75,PI,0x5a2488,0xf6c244)});{const w=dice(27);for(let i=0;i<26;i++)M.ball(w(-3.8,-1.2),.06,w(-2.6,1.2),w(.05,.085),w(.045,.07),w(.05,.085),0xfdf6e4,0,6,{bump:.2})}meubler.fauteuil(M,-1.4,1.35,.5,0x7a3fae)}}
interieurs7.etoiles={w:8.4,d:8.2,h:5.8,zoom:8.4,sol:['lames',0x5a4a5a,.5],lampes:[[-.2,3.4,.1,17],[2.9,1.3,1.6,8]],
 mur:{fond:[0x2a3158,1],genre:'lisse',bois:0x4a3040,porche:0x4a3040},
 blocs:[[0,.3,2.6,1.9],[3.3,2.9,1.7,1.7],[-3.4,2.9,1.6,1.6]],ronds:[[2.5,-2.2,.6],[-3.1,-1.7,.6],[-1.6,3.2,.4]],
 places:{ysee:[[1.75,.7,PI/2,'consigneDebout'],[1.6,-2.3,-PI/2-.3,'contemple'],[2.2,1.3,-2.4,'lit']],tibere:[[-1.75,.0,-PI/2,'ecritDebout'],[-2.4,1.3,.9,'lit']]},lits:{ysee:L8(3.3,2.8,-PI/2,.72),tibere:L8(-3.35,2.8,PI/2,.72)},drap:{ysee:0x1d2a5c,tibere:0x5a3f5f},
 regards:[['Le ciel suspendu',.0,-1.6,'Sept astres de laiton tournent autour d’une lampe. L’un d’eux porte des moustaches. « Hypothèse », dit une note d’Ysée. « Portrait », dit une note de Tibère.'],['Le parchemin sans fin',-2.6,-.9,()=>'Il fait trois fois le tour de la pièce. Vers la fin, on lit : « Et ce soir-là, '+prenom7()+' poussa la porte. » L’encre est encore fraîche.'],['La marmite oubliée',2.9,-1.2,'Une soupe, froide depuis longtemps. Dedans, une plume, un compas et un marque-page. Ysée a noté le niveau du liquide chaque jour.']],
 murs:(()=>{const R=(s,trou)=>(M,L)=>{const r=dice(s),n=9;for(let k=0;k<=n;k++)M.box(0,.12+k*.58,-.17,L-.1,.05,.36,0x6a4a4a,3);const m=Math.round(L/1.35);for(let i=0;i<=m;i++)M.box(-L/2+.06+i*(L-.12)/m,2.75,-.17,.07,5.3,.36,0x5a3a40,3);for(let k=0;k<n;k++)for(let i=0;i<m;i++){const x=-L/2+.06+(i+.5)*(L-.12)/m,w=(L-.12)/m-.12;if(trou?.(x,.4+k*.58))continue;if((i*3+k*2)%7===3){M.ball(x-.25,.27+k*.58,-.2,.12,.12,.12,[0xf0c860,0x7fb0c8,0xd9d4cc][(i+k)%3],4,9);for(let q=0;q<3;q++)M.box(x+.2,.18+k*.58+q*.07,-.2,.36,.06,.24,pick([0x7a2a2a,0x3f7d5a,0xd59a38],q+k),3)}else meubler.livres(M,x,.146+k*.58,-.19,w,r,{h:[.3,.48],p:.24,L:[0x7a2a2a,0x28406f,0x2f6f5a,0xc98a3c,0x5a3f7a,0x8a5a34,0x3f4f8a,0xb9a184]})}};
  return {nord:R(91,(x,y)=>abs(x)<1.0&&y>2.2&&y<4.7),ouest:R(92),est:R(93,(x,y)=>abs(x+1.9)<.9&&y>1.2&&y<3.6),sud:(M,L)=>{for(const s of [-1,1])R(94+s,(x,y)=>false)&&craft.window(M,s*2.7,2.4,1.0,2.0,dice(95+s),{lit:true,arch:true,frame:0x4a3040});craft.banner(M,0,5.2,1.5,1.4,0x1d2a5c,m=>{for(let i=0;i<7;i++)m.ball(-.5+i*.17,.25*sin(i*2),-.02,.035,.035,.01,0xffe08a,4,5)})}}})(),
 meuble(M,r,g){
  M.at(0,0,4.1,0,()=>{craft.window(M,0,3.45,1.7,2.3,dice(97),{lit:true,arch:true,frame:0x6a4a4a,cols:3,rows:4});for(let i=0;i<9;i++)M.ball(-.7+i*.18,2.6+.9*abs(sin(i*2.3)),-.05,.018,.018,.008,0xfff2c0,0,4,{glow:-.6})});M.at(4.2,2.4,-1.9,PI/2,()=>{M.cyl(0,0,-.04,.72,.72,.04,0x8fb0d8,0,22,{rx:PI/2,glow:.6});ring3(M,0,0,-.08,.74,.06,brass,4,24,{rx:PI/2});for(let i=0;i<3;i++)M.box(0,0,-.07,.03,1.4,.03,0x6a4a4a,3,{rz:i*PI/3})})
  M.at(2.5,0,-2.2,-.7,()=>{for(let i=0;i<3;i++){const v=i*tau/3;M.strand([[0,1.2,0],[.5*sin(v),0,.5*cos(v)]],()=>.03,0x8a5a34,3,6)}M.ball(0,1.24,0,.09,.09,.09,brass,4,9);M.at(0,1.34,0,0,()=>{M.cyl(0,0,-.3,.12,.09,1.2,0x7a2a2a,9,14,{rx:-PI/2});for(const [z,q] of [[-.9,.135],[-.3,.115],[.3,.1]])M.lathe(0,0,z,[[q-.01,-.03],[q+.012,0],[q-.01,.03]],brass,4,14,{rx:-PI/2});M.cyl(0,0,.42,.055,.05,.24,brass,4,10,{rx:-PI/2})},{rx:.62})})
  for(const [s,c] of [[1,0x4a5a8a],[-1,0x7a5a4a]])meubler.table(M,s*.65,.3,PI/2,1.9,1.25,.8,c===0x4a5a8a?0x8a7a9a:0xa9805a,0x4a3040);M.box(.7,.812,.35,.85,.01,1.2,0x1d2a5c,0);for(let i=0;i<24;i++){const w=i*2.4,q=.12+.022*i;M.ball(.7+q*sin(w)*.8,.82,.35+q*cos(w),.014,.006,.014,0xffe08a,0,4,{glow:-.4})}rond5(M,.7,.822,.35,.001,.001,brass,4);M.at(1.05,.81,-.35,.4,()=>{meubler.livres(M,0,0,0,.4,dice(98),{h:[.2,.3]})});M.at(.35,.81,.95,0,()=>{for(let i=0;i<3;i++)M.box(0,.03+i*.06,0,.34,.055,.24,[0x7a2a2a,0x3f7d5a,0xc98a3c][i],3,{ry:.2*i})});for(let i=0;i<9;i++)M.box(-.7+.12*sin(i*2),.812+.004*i,.3+.4*cos(i*1.7),.3,.004,.22,0xf3e2bd,0,{ry:i*.7});M.lathe(-1.0,.8,-.3,[[.04,0],[.065,.04],[.04,.09]],0x26304f,4,9);tube5(M,[[-1.0,.88,-.3],[-.88,1.2,-.36]],.009,0xffffff,0,3);candle(M,-.4,.8,.95);candle(M,.4,.8,-.45)
  meubler.chaise(M,1.55,.0,-PI/2,0x4a3040,0x1d2a5c);
  for(let i=0;i<54;i++){const v=i*.24,q=2.15+.55*sin(i*.21)+.012*i,x=-.1+q*sin(v)*1.12,z=-.15+q*cos(v),b=v+.24,q2=2.15+.55*sin((i+1)*.21)+.012*(i+1),x2=-.1+q2*sin(b)*1.12,z2=-.15+q2*cos(b),w=.17,e=.02+.0009*i;M.sheet([[x*(1-w/q),e,z*(1-w/q)],[x*(1+w/q),e,z*(1+w/q)],[x2*(1+w/q2),e+.001,z2*(1+w/q2)],[x2*(1-w/q2),e+.001,z2*(1-w/q2)]].reverse(),i%2?0xf3e2bd:0xeed9ae,0,{single:true});if(i%2)M.box((x+x2)/2,e+.006,(z+z2)/2,.18,.002,.012,0x5a4a58,0,{ry:v})}
  M.at(-3.75,0,-.6,-PI/2,()=>{for(const s of [-1,1])M.box(s*.22,2.2,0,.055,4.5,.055,0x8a5a34,3);for(let i=0;i<13;i++)M.cyl(0,.3+i*.33,0,.019,.019,.46,0xb98350,3,5,{rz:PI/2})},{rx:-.13});M.cyl(-3.95,4.35,0,.025,.025,7.6,brass,4,6,{rx:PI/2})
  for(const [x,c,c2] of [[3.3,0x1d2a5c,0xffe08a],[-3.4,0x5a3f5f,0xc9a040]]){for(let i=0;i<3;i++)M.box(x,.09+i*.12,2.9,1.65-.05*i,.12,1.6-.05*i,pick([0x7a2a2a,0x3f7d5a,0x28406f],i),3);M.box(x,.47,2.9,1.55,.16,1.3,0xf0e6d2,9,{soft:.3});M.box(x-Math.sign(x)*.2,.55,2.85,1.15,.07,1.25,c,9,{soft:.3});for(let i=0;i<7;i++)M.ball(x-Math.sign(x)*.2+.45*sin(i*2.4),.59,2.85+.45*cos(i*2.4),.03,.01,.03,c2,4,5);M.ball(x+Math.sign(x)*.6,.6,2.85,.16,.09,.34,0xffffff,9,10)}
  M.cyl(-.1,4.7,.1,.012,.012,2.1,brass,4,5);M.ball(-.1,3.6,.1,.26,.26,.26,0xffdf8a,4,15,{glow:-1.1});[[.55,0xc9713c,.075],[.85,0x7fb0c8,.1],[1.15,0x5f8f6a,.095],[1.45,0xd9582c,.085],[1.8,0xe0b45a,.18]].forEach(([q,c,e],i)=>{const v=i*1.9+.4;ring3(M,-.1,3.6,.1,q,.01,brass,4,30,{rx:.12*(i-2),rz:.1*(2-i)});M.ball(-.1+q*sin(v),3.6+.1*(i-2)*sin(v)*.0,.1+q*cos(v),e,e,e,c,4,12);if(i===4){ring3(M,-.1+q*sin(v),3.6,.1+q*cos(v),e*1.6,.018,0xf6ead0,4,18,{rx:.3})}if(i===1)for(const s of [-1,1])tube5(M,[[-.1+q*sin(v),3.57,.1+q*cos(v)-.1],[-.1+q*sin(v)+s*.09,3.6,.1+q*cos(v)-.09]],.012,0x3a2418,0,4)})
  M.at(-3.1,0,-1.7,0,()=>{M.lathe(0,0,0,[[.24,0],[.06,.06],[.05,.4]],0x5a3a40,3,9);M.ball(0,.86,0,.4,.4,.4,0x3f6f9a,4,18);for(const [a1,b1,q] of [[.4,.3,.19],[2.2,-.1,.22],[3.9,.4,.16],[5.2,-.3,.15]])M.ball(.35*sin(a1)*cos(b1),.86+.35*sin(b1),.35*cos(a1)*cos(b1),q,q*.8,q,0xc9a85a,0,9);ring3(M,0,.86,0,.46,.02,brass,4,24,{rx:.4})});M.at(-1.6,0,3.2,0,()=>{for(let i=0;i<9;i++)M.box(.05*sin(i*2),.05+i*.1,.04*cos(i*2),.44,.095,.32,pick([0x7a2a2a,0x3f7d5a,0x28406f,0xc98a3c,0x5a3f7a],i),3,{ry:i*.6});M.lathe(0,.95,0,[[.09,0],[.11,.08],[.09,.1]],0x3b3f55,4,10)})}}
interieurs7.lavoir={w:9.4,d:7.2,h:3.5,zoom:7.6,sol:['dalles',0xe6edf0,.75,0x9fc4dd],lampes:[[-3.2,1.2,1.9,11,true],[.8,2.6,-.4,15]],feux:[[-3.25,.2,2.75,.95]],
 mur:{fond:[0xf4f8f6,1],genre:'carreaux',carreau:0x5fa8c4,filet:0x2f7391,haut:1.4,bois:0x8fb0b8,porche:0x6f97a3},
 blocs:[[.7,.5,2.7,1.9],[-3.25,3.05,2.3,1.0],[3.7,2.75,1.8,1.3],[.6,3.15,1.9,.8],[-4.3,-.9,.7,2.6]],ronds:[[3.9,-.4,.4],[3.6,-2.4,.55],[-2.0,-2.6,.4]],
 places:{nine:[[.7,-.75,PI,'lave'],[-1.9,.4,PI/2+.4,'regardeHaut']],bertrande:[[2.6,.3,PI/2,'puise'],[-2.9,1.6,PI,'essuieChope']]},lits:{nine:L8(3.7,3.0,-PI/2,.74),bertrande:L8(3.7,3.0,-PI/2,1.62)},drap:{nine:0xe0702f,bertrande:0x3f7257},
 regards:[['Les bocaux à secrets',-3.4,-.9,'Quarante bocaux, quarante papiers pliés. « Le héraut », « La brioche », « Qui a volé le tabouret ». Celui qui porte ton nom est vide. Une étiquette dit : « Bientôt. »'],['Les vingt seaux',2.7,-1.7,'Numérotés de un à vingt. Le treize a un nœud. « C’est lui qui a éteint le four de Jehanne », dit une plaque de cuivre.'],['Le linge du dessus',-1.2,-1.2,'Une tunique minuscule, propre comme un sou neuf, repassée chaque semaine. Personne ne la porte. Nine change de sujet.']],
 murs:{nord:(M,L)=>{craft.window(M,.7,2.4,1.5,1.2,dice(101),{lit:true,cols:3,frame:0x6f97a3})},est:(M,L)=>{craft.window(M,-1.4,2.3,1.0,1.2,dice(102),{lit:true,frame:0x6f97a3})},sud:(M,L)=>{for(const s of [-1,1])craft.window(M,s*2.9,2.1,1.2,1.3,dice(103+s),{lit:true,frame:0x6f97a3,cols:3})},ouest:(M,L)=>{M.box(-.9,2.6,-.05,2.6,.05,.04,0x6f97a3,3)}},
 meuble(M,r,g){
  M.at(.7,0,.5,0,()=>{for(const [x,z,w,d] of [[0,.86,2.7,.22],[0,-.86,2.7,.22],[1.24,0,.22,1.5],[-1.24,0,.22,1.5]]){M.box(x,.3,z,w,.6,d,0xc9d6da,10,{fade:.8});M.box(x,.62,z,w+.06,.07,d+.06,0xf2f6f6,10)}M.box(0,.48,0,2.3,.02,1.55,0x7fc4dc,0);for(let i=0;i<30;i++){const x=-.95+(i*.37%1)*1.9,z=-.6+(i*.61%1)*1.2;M.ball(x,.5,z,.07+.05*(i%3),.05+.03*(i%3),.07+.05*(i%3),0xffffff,0,7)}M.at(-.5,.62,-.72,0,()=>{M.box(0,.1,.1,.5,.05,.6,0xc99a5f,3,{rx:-.5});for(let i=0;i<6;i++)M.box(0,.17+i*.028,-.06+i*.05,.42,.02,.03,0x8a5a34,3)});for(const [x,z,c] of [[.4,.1,0xe8a08a],[.8,-.3,0x9fc4dd],[-.7,.35,0xf0d27a]])M.ball(x,.5,z,.2,.07,.15,c,9,9,{bump:.2});tube5(M,[[0,1.35,1.0],[0,1.42,.75],[0,1.28,.62]],.045,0xc9713c,4,8);M.cyl(0,.95,1.02,.055,.055,.9,0xc9713c,4,9);M.box(.14,1.2,1.02,.3,.03,.03,brass,4)})
  const etend=(x0,z0,x1,z1,y,s)=>{const w=dice(s),L=hypot(x1-x0,z1-z0),ux=(x1-x0)/L,uz=(z1-z0)/L;tube5(M,[[x0,y,z0],[(x0+x1)/2,y-.12,(z0+z1)/2],[x1,y,z1]],.009,0xc9b594,9,3);for(let u=.35;u<L-.4;){const l=w(.3,.75),h=w(.4,.95),c=pick([0xffffff,0xf4e6c8,0x9fc4dd,0xe8a08a,0xf0d27a,0xffffff,0xb9d8c4],floor(w(7))),k=q=>[x0+ux*q,z0+uz*q],e=y-.12*sin(PI*(u+l/2)/L);const A=k(u),B=k(u+l);M.sheet([[A[0],e,A[1]],[B[0],e,B[1]],[B[0]+.02,e-h,B[1]+.03,.02,.9],[A[0]-.02,e-h,A[1]+.03,.02,.9]],c,9);for(const q of [u+.04,u+l-.04]){const P=k(q);M.box(P[0],e+.01,P[1],.014,.07,.022,0xd9a86a,3)}u+=l+w(.06,.2)}};etend(-4.5,-1.7,4.5,-1.3,3.05,7);etend(-4.5,1.2,-.4,2.9,2.95,9);etend(1.0,2.0,4.5,1.2,2.95,11);M.at(-1.2,2.72,-1.6,0,()=>{M.sheet([[-.13,.12,0],[.13,.12,0],[.16,-.2,.01,.01],[-.16,-.2,.01,.01]],0xf6c244,9);for(const s of [-1,1])M.sheet([[s*.12,.12,0],[s*.24,.0,0],[s*.19,-.05,0],[s*.12,.03,0]],0xf6c244,9)})
  meubler.atre(M,-3.25,3.2,0,{c:0xd3dde0,linteau:0x6f97a3});M.at(-3.25,.62,2.75,0,()=>{M.lathe(0,-.18,0,[[.14,0],[.32,.12],[.34,.3],[.3,.34],[.31,.38]],0x3b3f55,4,15);M.disc(0,.17,0,.3,0xdff2f6,0,14);for(let i=0;i<5;i++)M.ball(.14*sin(i*1.3),.19,.14*cos(i*1.3),.07,.05,.07,0xffffff,0,6)});meubler.etagere(M,-4.45,.7,-.9,-PI/2,2.5,4,.42,(k,y)=>{for(let i=0;i<10;i++){const c=pick([0xe0702f,0x9fc4dd,0xf0d27a,0xffffff,0xb9d8c4],i*3+k);M.lathe(-1.1+i*.245,y,0,[[.075,0],[.085,.03],[.085,.17],[.055,.21]],0xdff2f6,4,9);M.box(-1.1+i*.245,y+.09,0,.07,.1,.05,c,0,{rz:.3*(i%3-1)});M.cyl(-1.1+i*.245,y+.225,0,.058,.058,.03,c,9,8)}},0x8fb0b8,.26)
  for(let i=0;i<20;i++){const k=i<10?0:i<16?1:2,j=i<10?i:i<16?i-10:i-16,n=[4,3,2][k],x=3.05+(j%n)*.36+.18*k,z=-2.85+floor(j/n)*.36+.18*k;M.at(x,k*.3,z,i,()=>{M.lathe(0,0,0,[[.12,0],[.16,.27],[.145,.27],[.11,.03]],0x9a6a3c,3,11);M.lathe(0,.2,0,[[.146,-.012],[.158,0],[.146,.012]],iron,4,11)})}
  for(const y of [0,.9])M.at(3.7,y,3.0,-PI/2,()=>{M.box(0,.42,0,1.0,.16,1.95,0xffffff,9,{soft:.25});M.box(0,.3,0,1.06,.1,2.0,0x8fb0b8,11);M.box(0,.525,-.2,1.02,.05,1.35,y?0x3f7257:0xe0702f,9);M.ball(0,.55,.7,.34,.09,.17,0xffffff,9,10)});for(const x of [2.72,4.62])for(const z of [2.45,3.52])M.box(x,1.0,z,.09,2.0,.09,0x6f97a3,3);M.at(3.9,0,-.4,0,()=>{M.lathe(0,0,0,[[.34,0],[.4,.55],[.38,.56]],0x9a6a3c,3,15);for(const k of [.12,.42])M.lathe(0,k,0,[[.355+.09*k,-.02],[.372+.09*k,0],[.355+.09*k,.02]],iron,4,15);M.disc(0,.5,0,.37,0x7fc4dc,0,14)})
  M.at(.6,0,3.15,0,()=>{M.box(0,.84,0,1.9,.06,.62,0xf6ead0,9);for(const s of [-1,1])for(const q of [-1,1])M.strand([[s*.8,0,q*.24],[-s*.0+s*.35,.45,-q*.0],[s*.75,.82,-q*.2]],()=>.026,0x8a5a34,3,5);for(let i=0;i<4;i++)M.box(-.6+i*.32,.91+.05*(i%2),0,.28,.08+.05*(i%2),.3,[0xffffff,0x9fc4dd,0xf4e6c8,0xe8a08a][i],9);M.at(.65,.87,0,.4,()=>{M.box(0,.05,0,.15,.1,.26,iron,4,{taper:.2});tube5(M,[[0,.1,.08],[0,.18,.05],[0,.18,-.06],[0,.1,-.08]],.015,0x8a5a34,3,5)})});M.at(-2.0,0,-2.6,0,()=>craft.basket(M,0,0,0,g,(x,y,z)=>{for(let i=0;i<7;i++)M.ball(x+.1*sin(i*2.4),y+.06*(i%3),z+.1*cos(i*2.4),.13,.06,.12,pick([0xffffff,0x9fc4dd,0xe8a08a,0xf0d27a],i),9,7)}),{s:1.4});meubler.lustre(M,.8,2.75,-.4,.5,6,0x8fb0b8)}}
interieurs7.gradins={w:9.6,d:7.8,h:3.9,zoom:7.9,sol:['lames',0xc79a5e,.5],lampes:[[-3.6,1.3,-1.2,11,true],[.6,3.0,.2,16]],feux:[[-4.1,.25,-1.2,1.0]],
 mur:{fond:[0xf4e6c4,1],genre:'planches',bas:[0x9a2a2a,11,1.0],bois:0x7a4a30,porche:0x9a2a2a},
 blocs:[[.8,3.1,4.6,1.5],[-4.35,-1.2,.9,2.1],[4.15,-.6,1.1,2.2],[-3.4,2.9,1.9,1.3]],ronds:[[2.9,-2.7,.45],[-2.4,-2.7,.4]],
 places:{anselme:[[-3.1,-1.0,PI/2,'raconte',.525,.1],[.8,2.57,0,'assisMains',.6,.1]],clarisse:[[3.0,.9,-PI/2,'lit'],[1.4,-1.5,2.6,'regarde2']],lison:[[.5,-.4,PI,'danse'],[1.9,1.9,.2,'cloche']]},lits:{anselme:L8(-3.4,2.85,PI/2,.74),clarisse:L8(4.1,-.6,PI,.74),lison:L8(1.9,3.35,PI/2,1.5)},drap:{anselme:0x8a2a2a,clarisse:0x23202c,lison:0xd8587a},
 regards:[['La coupe cabossée',-3.5,-2.5,'Trois ans qu’Anselme y buvait son café. Clarisse a fini par y planter une marguerite. « Elle est mieux arrosée que moi », dit Anselme.'],['Le tableau',3.4,1.7,'« Vaisselle : Grand-père 41, Lison 43. » En dessous, d’une autre écriture : « Contestation déposée. » Et encore dessous : « Rejetée. C. »'],['L’arène de craie',.4,-1.1,'Un cercle à la craie, avec la ligne de touche. Ici, on règle les disputes en trois manches. Moustique, le chat, a gagné l’hiver dernier.']],
 murs:{nord:(M,L)=>{craft.banner(M,-.9,3.6,1.1,1.5,0xb52a2a,m=>craft.sun(m,.7));craft.banner(M,.8,3.6,1.1,1.5,0x1f4d9c,m=>craft.sun(m,.7));craft.window(M,-3.6,2.3,1.0,1.3,dice(111),{lit:true,frame:0x7a4a30});for(let i=0;i<9;i++){const x=1.9+i*.33;M.sheet([[x,3.25,-.05],[x+.26,3.25,-.05],[x+.13,2.95,-.06]],[0xf6c244,0xd8587a,0x4f8fd0][i%3],9)}tube5(M,[[1.8,3.27,-.05],[3.2,3.2,-.05],[4.9,3.27,-.05]],.008,0xc9a870,9,3)},
  est:(M,L)=>{M.box(1.9,2.15,-.06,1.7,1.1,.05,0x23302c,0);for(const s of [-1,1])M.box(1.9+s*.88,2.15,-.07,.07,1.2,.08,0x7a4a30,3);for(const y of [1.56,2.74])M.box(1.9,y,-.07,1.83,.07,.08,0x7a4a30,3);for(let j=0;j<2;j++)for(let i=0;i<9;i++)M.box(1.25+i*.15+(floor(i/5)*.05),2.35-j*.42,-.095,.022,.24,.004,0xf6f0e2,0,{rz:i%5===4?1.1:.04});craft.window(M,-1.9,2.3,1.0,1.3,dice(112),{lit:true,frame:0x7a4a30})},
  ouest:(M,L)=>{M.box(-2.35,1.5,-.16,1.9,.05,.3,0x7a4a30,3);for(let i=0;i<5;i++)M.at(-3.1+i*.38,1.53,-.16,0,()=>{const s=[.9,1.2,.7,1.05,.8][i],c=[brass,0xc9d3e6,brass,0xc98a4a,0xc9d3e6][i];M.lathe(0,0,0,[[.09*s,0],[.09*s,.03],[.025*s,.06],[.025*s,.13],[.09*s,.2],[.12*s,.32],[.1*s,.32]],c,0,12);for(const f of [-1,1])tube5(M,[[f*.1*s,.3*s,0],[f*.18*s,.26*s,0],[f*.07*s,.17*s,0]],.011,c,0,4)});for(let i=0;i<4;i++)M.at(1.0+i*.55,2.3,-.08,0,()=>{for(const s of [-1,1]){M.box(0,0,-.01*s,.04,1.0,.02,0xc9d3e6,0,{rz:s*.7});M.box(-s*.3,-.36,-.01*s,.17,.03,.03,brass,0,{rz:s*.7})}M.ball(0,0,-.04,.13,.15,.05,[0xb52a2a,0x1f4d9c,0xf6c244,0x2f8f6a][i],0,11)})},
  sud:(M,L)=>{for(const s of [-1,1])craft.window(M,s*3.1,2.2,1.1,1.4,dice(113+s),{lit:true,frame:0x7a4a30,cols:3})}},
 meuble(M,r,g){
  const C=[0xb52a2a,0x1f4d9c,0xf6c244,0xf6ead0,0x2f8f6a,0xd8587a];for(let k=0;k<3;k++){M.box(.8,.23+k*.46,2.68+k*.5,4.6,.46,.56,0xb98350,11);M.box(.8,.465+k*.46,2.62+k*.5,4.7,.05,.62,0x9a6a3c,3);if(k<2)for(let i=0;i<5;i++)M.ball(-1.0+i*.9+(k%2)*.3,.54+k*.46,2.66+k*.5,.27,.075,.2,C[(i*2+k)%6],9,11)}for(let i=0;i<4;i++)M.box(-1.75,.1+i*.23+.0,2.35+i*.35,.5,.2+i*.0,.36,0x9a6a3c,11);M.box(1.9,1.46,3.38,1.95,.12,.75,0xf6ead0,9,{soft:.3});M.box(2.1,1.54,3.38,1.5,.06,.78,0xd8587a,9,{soft:.3});M.ball(1.1,1.58,3.38,.16,.08,.3,0xffffff,9,10);for(let i=0;i<9;i++)M.cyl(.95+i*.24,1.62,2.98,.016,.016,.42,0x7a4a30,3,5);M.box(1.9,1.84,2.98,2.05,.045,.06,0x7a4a30,3);M.at(-.2,1.45,3.6,.4,()=>{M.ball(0,.1,0,.13,.11,.2,0xd99a4a,9,11);M.ball(.0,.2,-.17,.09,.085,.085,0xd99a4a,9,10);for(const s of [-1,1])M.sheet([[s*.03,.26,-.17],[s*.085,.27,-.16],[s*.075,.35,-.165]],0xb9762f,9);tube5(M,[[0,.06,.18],[.14,.04,.26],[.2,.06,.14]],.028,0xd99a4a,9,6);for(const s of [-1,1])M.box(s*.035,.21,-.25,.03,.006,.006,ink)})
  rond5(M,0,0,0,.001,.001,brass,3);{const p=[];for(let i=0;i<=40;i++){const v=i/40*tau;p.push([.5+1.45*sin(v),.012,-.5+1.45*cos(v)])}M.strand(p,()=>.018,0xfdfaf2,0,4,{flat:1})}M.box(.5,.01,-.5,2.86,.006,.03,0xfdfaf2,0,{ry:.3});for(const [x,z,q] of [[-.8,.6,.7],[1.6,-1.7,-.9]])M.at(x,.03,z,q,()=>{M.box(0,0,.1,.05,.02,.62,0xd9b27a,3);M.box(0,0,-.24,.2,.026,.035,0xa9713f,3);M.box(0,0,-.34,.03,.026,.16,0x8a5a34,3)})
  meubler.atre(M,-4.25,-1.2,-PI/2,{c:0xc98a68,linteau:0x7a4a30});meubler.fauteuil(M,-2.95,-1.0,PI/2,0x8a2a2a);meubler.rond(M,-2.7,-1.0,.95,[0x5a1f22,0xf6c244,0x8a2a2a]);M.at(-3.5,0,-2.75,0,()=>{meubler.tabouret(M,0,0,0x9a6a3c);M.lathe(0,.47,0,[[.09,0],[.09,.03],[.03,.06],[.03,.14],[.1,.2],[.14,.36],[.12,.37]],0xc9ab5a,0,13);tube5(M,[[0,.8,0],[.02,1.02,0],[.05,1.1,0]],.008,0x5f8f3f,0,4);for(let k=0;k<8;k++){const e=k*tau/8;M.ball(.06+.05*sin(e),1.12+.05*cos(e),-.02,.02,.034,.012,0xffffff,0,5,{rz:-e})}M.ball(.06,1.12,-.035,.026,.026,.014,0xf6c244,0,7)})
  meubler.lit(M,-3.4,2.85,PI/2,{w:1.15,l:1.95,c:0x8a2a2a,bois:0x7a4a30});M.at(-2.4,0,-2.7,0,()=>{M.lathe(0,0,0,[[.24,0],[.06,.05],[.05,1.15]],0x7a4a30,3,10);M.lathe(0,1.15,0,[[.0,0],[.17,.02],[.2,.06],[.18,.07]],0x9a6a3c,3,12);for(let i=0;i<16;i++)tube5(M,[[.15*sin(i*2.4),1.2,.15*cos(i*2.4)],[.17*sin(i*2.4+.8),1.23+.02*(i%2),.17*cos(i*2.4+.8)]],.007,0xd9b05a,9,3);M.at(0,1.2,0,.6,()=>{M.ball(0,.09,0,.06,.066,.1,0x9aa4b4,0,9);M.ball(0,.17,-.065,.04,.04,.042,0x7a8a9a,0,8);M.lathe(0,.166,-.1,[[.011,0],[0,.03]],0xf0a03c,0,5,{rx:-PI/2})})})
  meubler.lit(M,4.1,-.6,PI,{w:1.05,l:1.95,c:0x23202c,bois:0xf0e6d2});for(let i=0;i<4;i++)M.box(4.1,.77,-1.15+i*.36,1.08,.012,.16,0xf8f4ea,9);M.at(3.95,0,1.0,-PI/2,()=>{M.lathe(0,0,0,[[.24,0],[.05,.05],[.04,.95]],0x3a3040,3,10);M.box(0,1.05,-.02,.56,.04,.42,0x3a3040,3,{rx:-.45});M.box(0,1.1,-.03,.5,.05,.36,0xfff8e6,0,{rx:-.45});M.box(0,1.128,-.035,.01,.01,.36,0xc52323,0,{rx:-.45})});M.at(2.9,0,-2.7,0,()=>craft.basket(M,0,0,0,g,(x,y,z)=>{for(let i=0;i<8;i++)M.ball(x+.1*sin(i*2.4),y+.05*(i%3),z+.1*cos(i*2.4),.09,.08,.09,C[i%6],9,8)}),{s:1.3});meubler.poutres(M,[-1.6,1.0],3.9,9.5,0x7a4a30);meubler.lustre(M,.6,3.05,.2,.6,7)}}
interieurs7.soupe={w:9.8,d:7.4,h:3.4,zoom:7.6,sol:['tomettes',0xc47850],lampes:[[-.2,1.2,1.9,14,true],[.2,2.5,-.7,14]],feux:[[-1.25,.3,2.95,.8],[.0,.3,2.95,.9],[1.25,.3,2.95,.8]],
 mur:{fond:[0xf0e0b0,1],genre:'colombes',croix:true,pas:1.7,bas:[0x6d9a48,11,.95],bois:0x6a5a34,porche:0x6a5a34},
 blocs:[[0,3.15,4.4,1.0],[0,-.2,1.7,1.7],[4.35,1.0,.95,4.4],[-4.4,-1.6,.8,2.2]],ronds:[[-3.6,2.8,.6],[-3.9,.9,.45],[3.2,-2.7,.5]],
 places:{colas:[[-1.25,2.1,0,'sert'],[-3.2,1.2,PI/2,'range']],thibaud:[[.0,2.1,0,'coupe'],[1.3,-.2,PI/2,'assisTable',.54]],martin:[[1.25,2.1,0,'sert'],[-1.3,-.4,-PI/2,'assisTable',.54]]},lits:{colas:L8(4.3,2.35,PI,.62),thibaud:L8(4.3,.95,PI,.62),martin:L8(4.3,-.45,PI,.62)},drap:{colas:0x6d9a48,thibaud:0x28406f,martin:0x9a6a44},
 regards:[['Les trois soupes',.0,1.75,'Trois marmites, trois cuillères, trois silences. Goûter la soupe d’un autre est interdit depuis « l’affaire du poireau ». Personne n’ose la raconter.'],['La règle au mur',-2.6,1.3,'« 1. Chacun sa casserole. 2. Pas de fromage dans les bottes. 3. Colas range ses légumes DEHORS. » Le trois est souligné. Un radis pousse sous la ligne.'],['La lettre pliée',3.0,-1.6,'« Cher Orage, tu as des yeux très… » C’est l’écriture de Martin. Orage est un cheval. La lettre a huit pages.']],
 murs:{nord:(M,L)=>{for(let i=0;i<3;i++)M.at(-1.25+i*1.25,2.4,-.1,0,()=>{for(let k=0;k<4;k++){const c=[0xc9713c,0x6b7590,0xc98a4a][i];M.cyl(-.3+k*.2,.0-.03*k,-.03,.1-.012*k,.1-.012*k,.05,c,0,12,{rx:PI/2});M.box(-.3+k*.2,.2-.03*k,-.03,.02,.24,.015,iron,0)}});M.box(0,2.66,-.1,4.3,.05,.1,0x6a5a34,3);craft.window(M,-3.6,2.0,1.0,1.1,dice(121),{lit:true,frame:0x6a5a34,box:true});craft.window(M,3.3,2.0,.9,1.1,dice(122),{lit:true,frame:0x6a5a34})},
  ouest:(M,L)=>{for(const y of [1.35,1.85,2.35])M.box(1.6,y,-.2,2.1,.05,.38,0x8a6a3e,3);for(let k=0;k<3;k++)for(let i=0;i<4;i++)M.at(.85+i*.5,1.38+k*.5,-.2,0,()=>{const c=[[0xd99a3a,0xf6d778],[0xe8d9a8,0xfdf6e0],[0xb5502a,0xf6c868]][(i+k)%3];M.lathe(0,0,0,[[.16,0],[.19,.03],[.19,.13],[.16,.16],[0,.165]],c[0],0,14);if((i+k)%2)M.box(.08,.085,-.14,.16,.12,.1,c[1],0)});for(let i=0;i<5;i++)M.at(-1.4+i*.34,2.6,-.12,0,()=>craft.herbs(M,0,0,0,.8,[0x5f7f45,0x8a9a5a][i%2],[0xe0b43a,0xd8587a,0x8a5fc9][i%3]))},
  sud:(M,L)=>{craft.window(M,-3.1,1.95,1.1,1.2,dice(123),{lit:true,frame:0x6a5a34,cols:3});M.at(3.0,1.9,-.1,0,()=>{for(let i=0;i<3;i++)rond5(M,-.5+i*.5,0,-.04,.17,.022,[0x8a5a34,0x5a3a22,0xb98a4c][i],14,{l:9});M.box(0,.3,-.03,1.6,.08,.05,0x6a5a34,3)});M.at(3.0,1.15,-.08,0,()=>{M.box(0,0,0,.62,.46,.03,0x6a5a34,3);M.box(0,0,-.018,.52,.36,.01,0xbfe0e8,0);M.ball(.02,-.02,-.024,.16,.09,.006,0x7a4a2c,0,12);M.ball(-.13,.07,-.026,.06,.08,.006,0x7a4a2c,0,9);for(let i=0;i<4;i++)M.box(-.09+i*.07,-.13,-.024,.018,.12,.006,0x7a4a2c,0)})},est:(M,L)=>{}},
 meuble(M,r,g){
  M.at(0,0,3.2,0,()=>{M.box(0,.42,0,4.4,.84,.95,0xd8b48a,7,{fade:.7});M.box(0,.87,-.02,4.55,.07,1.05,0x8a7a6a,10);for(let i=0;i<3;i++){const x=-1.25+i*1.25;M.box(x,.36,-.47,.62,.44,.04,0x1c1012);M.lathe(x,.58,-.49,[[.31,0],[.35,.0],[.35,.06],[.31,.06]],0x8a7a6a,2,10,{rx:PI/2,arc:PI,from:-PI/2,sz:1});M.at(x,.9,-.12,0,()=>{const c=[0x5f8f3f,0x3b3f55,0xc9713c][i];M.lathe(0,0,0,[[.18,0],[.29,.06],[.3,.24],[.27,.3],[.29,.33]],c,0,16);M.disc(0,.27,0,.265,[0x9fc46a,0xf6e2a0,0xe0803a][i],0,15);for(let k=0;k<4;k++)M.ball(.12*sin(k*1.7),.28,.12*cos(k*1.7),.045,.03,.045,[[0xe8762c,0x5f8f3f],[0xffffff,0xf0c04a],[0xd8483c,0xf0dcb4]][i][k%2],0,7);tube5(M,[[.1,.24,-.05],[.26,.52,-.12]],.014,0xb98350,3,5);for(const f of [-1,1])M.lathe(f*.31,.2,0,[[.02,-.03],[.035,0],[.02,.03]],c,0,7,{rz:PI/2})})}M.lathe(0,1.95,.2,[[2.1,0],[1.8,.16],[.7,.8],[.5,1.5]],0xf0e0b0,1,4,{from:PI/4,sz:.36})})
  M.lathe(0,0,-.2,[[.5,0],[.42,.05],[.12,.12],[.1,.7]],0x7a5a30,3,14);M.cyl(0,.75,-.2,.84,.84,.07,0xb98350,3,20);meubler.chaise(M,1.35,-.2,PI/2,0x28406f,0xf0b43c,.475);meubler.chaise(M,-1.35,-.4,-PI/2,0x7a5230,0x6d9a48,.475);M.at(-.1,0,-1.45,.1,()=>{craft.crate(M,0,0,.55,0,0)});for(let i=0;i<3;i++){const v=i*tau/3+.4,x=.5*sin(v),z=-.2+.5*cos(v);M.lathe(x,.785,z,[[.05,0],[.13,.04],[.15,.09],[.13,.09]],[0x6d9a48,0x28406f,0x9a6a44][i],0,13);M.disc(x,.86,z,.13,[0x9fc46a,0xf6e2a0,0xe0803a][i],0,12);M.box(x*.55,.79,z*.55-.1,.03,.01,.2,0xc9d3e6,0,{ry:v})}craft.loaf(M,.05,.79,-.2,.5,1.0)
  M.box(4.35,1.05,.95,1.0,.05,4.35,0x8a6a3e,3);M.box(4.35,2.2,.95,1.05,.09,4.45,0x6a5a34,3);for(let i=0;i<4;i++)M.box(4.35,1.1,-1.18+i*1.42,1.0,2.2,.09,0x7a5f38,11);for(let i=0;i<3;i++){const z=-.47+i*1.42,c=[0x9a6a44,0x28406f,0x6d9a48][i];M.box(4.38,.42,z,.92,.4,1.32,0x7a5f38,11);M.box(4.36,.66,z,.88,.12,1.3,0xf6ead0,9,{soft:.3});M.box(4.34,.735,z-.12,.9,.06,1.02,c,9,{soft:.3});M.ball(4.36,.76,z+.5,.32,.08,.14,0xffffff,9,9);for(const s of [-1,1])meubler.rideau(M,3.84,2.12,z+s*.52,PI/2,.32,1.9,[c,mixColor(c,0xffffff,.3)]);M.ball(4.7,1.3,z,.05,.05,.05,brass,0,7)}
  for(let i=0;i<3;i++)craft.pumpkin(M,-3.85+i*.42,0,2.95-.2*(i%2),.24-.03*i,i===1?0xcfa040:0xe8762c);for(let i=0;i<4;i++)craft.cabbage(M,-4.3+.3*(i%2),.02,2.1-.3*i,.17,i%2?0x8a5a8a:0x9fc46a);M.at(-3.9,0,.9,0,()=>craft.basket(M,0,0,0,g,(x,y,z)=>{for(let i=0;i<9;i++)craft.carrot(M,x+.09*sin(i*2.4),y+.08,z+.09*cos(i*2.4),i,0xe8762c,.16)}),{s:1.3});M.at(-4.4,0,-1.6,PI/2,()=>{M.box(0,.75,0,2.1,.09,.12,0x7a5230,3);for(const s of [-1,1])for(const q of [-1,1])M.box(s*.85,.37,q*.2,.08,.76,.08,0x7a5230,3,{rx:-q*.26});for(let i=0;i<2;i++)M.at(-.5+i,.8,0,0,()=>{M.ball(0,.05,0,.3,.1,.26,i?0x8a4a26:0x5a2f1c,9,13);M.ball(0,.16,.2,.18,.08,.06,i?0x8a4a26:0x5a2f1c,9,9);for(const s of [-1,1])M.sheet([[-.16,.02,s*.24],[.16,.02,s*.24],[.1,-.32,s*.32],[-.1,-.32,s*.32]],0x6a3a22,9)})});M.at(3.2,0,-2.7,.5,()=>{for(const s of [-1,1]){M.lathe(s*.13,.05,0,[[.075,0],[.08,.2],[.1,.34],[.09,.35]],0x4a2f22,0,11);M.ball(s*.13,.05,-.07,.075,.055,.14,0x4a2f22,0,10)}M.lathe(.13,.36,0,[[.07,0],[.075,.07],[0,.09]],0xf0b43c,0,10)});meubler.poutres(M,[-1.8,.7],3.4,9.7,0x6a5a34);for(let i=0;i<8;i++){const x=-3.2+i*.9;tube5(M,[[x,3.2,-1.8],[x,2.95,-1.8]],.007,0xc9a870,9,3);for(let k=0;k<4;k++)M.ball(x+.04*sin(k*2),2.92-.07*k,-1.8+.04*cos(k*2),.05,.045,.05,i%3===0?0xf6f0e2:i%3===1?0xd8483c:0xd9a04a,0,6)}meubler.lustre(M,.2,2.65,-.7,.5,6)}}
interieurs7.epices={w:9.0,d:8.0,h:4.3,zoom:8.0,sol:['dalles',0xe8d2a8,.9,0xb5684a],lampes:[[1.4,2.7,.3,16],[-2.4,1.1,1.6,9,true]],
 mur:{fond:[0xf6dca4,1],genre:'lisse',bas:[0x8a2444,1,1.2],bois:0x7a4a2c,porche:0x8a2444},
 blocs:[[.2,3.4,5.4,.8],[-3.5,.6,1.3,1.4],[3.6,2.7,1.5,2.1],[4.05,-1.5,.8,2.0]],ronds:[[-.4,-.4,.62],[-3.6,-2.6,.5],[2.6,-3.0,.4]],
 places:{safiya:[[.8,2.6,0,'pese'],[-2.55,.6,PI/2,'consigneDebout'],[-.4,.75,PI,'offre']]},lits:{safiya:L8(3.6,2.6,PI,.62)},drap:{safiya:0x8a2444},
 regards:[['Le grand livre',-3.1,1.7,()=>'Colonne de gauche : « poivre, une livre ». Colonne de droite : « l’histoire du puits ». Sous ton nom : « '+prenom7()+' : une victoire racontée, avec les gestes. » Payé.'],['L’arc-en-ciel',.2,2.3,'Du blanc au noir, soixante bocaux. Un seul est vide, entre le safran et le curcuma. L’étiquette dit : « Celui que je cherche encore. »'],['La carte aux punaises',3.3,-.6,'Chaque punaise est une histoire achetée. Il y en a plus que de villes.']],
 murs:{nord:(M,L)=>{const N=[0xfdf6e4,0xf6e2a0,0xf6c868,0xf0b43c,0xf09a2c,0xe8762c,0xd8582c,0xc9402c,0xa82a2a,0x8a2444,0x7a3a5a,0x5f8f3f,0x4a7a4a,0x7a5a34,0x5a3a24,0x3a2a24];for(let k=0;k<4;k++){M.box(-.1,1.42+k*.6,-.2,5.6,.05,.36,0x8a5a34,3);for(let i=0;i<15;i++){const c=N[(i+k)%16];if(i===4&&k===1){M.lathe(-2.7+i*.372,1.45+k*.6,-.2,[[.1,0],[.115,.04],[.115,.24],[.08,.3],[.09,.33]],0xdff2f6,0,10);continue}M.lathe(-2.7+i*.372,1.45+k*.6,-.2,[[.1,0],[.115,.04],[.115,.24],[.08,.3]],c,0,10);M.lathe(-2.7+i*.372,1.75+k*.6,-.2,[[.09,0],[.095,.03],[.05,.05],[.02,.08],[0,.085]],0xb98a58,3,9)}}for(const s of [-1,1])M.box(-.1+s*2.82,2.45,-.2,.08,2.6,.4,0x7a4a2c,3);craft.window(M,-3.7,2.4,.9,1.5,dice(131),{lit:true,arch:true,stone:true})},
  est:(M,L)=>{M.box(1.5,2.5,-.04,2.3,1.6,.03,0xf0dcae,0);for(const s of [-1,1])M.cyl(1.5,2.5+s*.83,-.06,.035,.035,2.5,0x7a4a2c,3,8,{rz:PI/2});for(const [x,y,w,h] of [[.95,2.7,.42,.3],[1.8,2.75,.5,.34],[1.45,2.2,.34,.24],[2.2,2.15,.28,.2]])M.ball(x,y,-.055,w,h,.006,0xc9b06a,0,12,{bump:.12});for(let i=0;i<22;i++)M.ball(.6+(i*.37%1)*1.8,2.0+(i*.61%1)*1.0,-.07,.022,.022,.014,[0xc52323,0x2f7391,0xf0b43c][i%3],0,5);tube5(M,[[.8,2.6,-.065],[1.3,2.4,-.065],[1.9,2.8,-.065],[2.3,2.2,-.065]],.006,0xc52323,0,3);craft.window(M,-2.3,2.4,1.0,1.6,dice(132),{lit:true,arch:true,stone:true})},
  ouest:(M,L)=>{craft.window(M,-.5,2.5,1.2,1.7,dice(133),{lit:true,arch:true,stone:true});for(const s of [-1,1])meubler.rideau(M,-.5+s*.85,3.5,-.12,0,.4,2.2,[0x8a2444,0xe8a83c]);for(let i=0;i<7;i++)M.at(-3.1+i*.28,2.6-.12*(i%2),-.1,0,()=>{for(let k=0;k<5;k++)M.ball(.02*sin(k),-.09*k,-.02,.04,.055,.035,i%2?0xc52323:0xd8582c,0,6);tube5(M,[[0,.5,0],[0,0,0]],.005,0xc9a870,9,3)})},
  sud:(M,L)=>{craft.window(M,-3.0,2.3,1.0,1.5,dice(134),{lit:true,arch:true,stone:true});for(let j=0;j<3;j++)for(let i=0;i<4;i++)craft.plate(M,2.3+i*.5,1.6+j*.5,-.05,.19,pick([0x2f7391,0x8a2444,0xe8a83c,0x2f8f6a],i+j),pick([0xf6ead0,0xf6c868],i+j),{rx:-PI/2+.08})}},
 meuble(M,r,g){
  M.at(.2,0,3.3,0,()=>{M.box(0,.45,0,5.4,.9,.62,0x8a5a34,11);M.box(0,.93,-.03,5.6,.06,.78,0xe8d2a8,10);for(let i=0;i<7;i++)M.at(-2.3+i*.55,.96,-.1,0,()=>craft.spice(M,0,0,0,.2,[0xf0b43c,0xc9402c,0x6d9a48,0xe8762c,0x7a3a24,0xf6e2a0,0x8a2444][i],{h:.85}));craft.scales(M,1.95,.96,-.02,1,.2,.1)})
  meubler.tapis(M,-.4,-.4,3.6,3.0,[0x8a2444,0xe8a83c,0x2f5f6f,0xf6dca4]);M.lathe(-.4,0,-.4,[[.42,0],[.34,.04],[.12,.1],[.12,.3]],0x7a4a2c,3,12);M.cyl(-.4,.33,-.4,.6,.6,.05,0xc98a4a,0,20);M.lathe(-.4,.355,-.4,[[.6,0],[.62,.02],[.58,.03]],0xe8a83c,0,20);M.lathe(-.55,.36,-.45,[[.07,0],[.13,.06],[.12,.16],[.06,.22],[.07,.24],[0,.27]],0xc9d3e6,0,13);tube5(M,[[-.44,.48,-.45],[-.34,.52,-.45],[-.31,.6,-.45]],.014,0xc9d3e6,0,5);for(const [x,z] of [[-.2,-.2],[-.15,-.55]])M.lathe(x,.36,z,[[.03,0],[.045,.04],[.045,.08]],0x2f7391,0,9);for(let i=0;i<6;i++){const v=i*tau/6+.3;M.ball(-.4+1.25*sin(v),.13,-.4+1.1*cos(v),.34,.13,.3,[0x8a2444,0xe8a83c,0x2f5f6f,0xd8582c,0x5f8f3f,0x7a3a5a][i],9,13);M.ball(-.4+1.25*sin(v),.25,-.4+1.1*cos(v),.03,.02,.03,0xf6c868,9,5)}
  M.at(-3.5,0,.6,-PI/2,()=>{M.box(0,.42,0,1.3,.84,.9,0x7a4a2c,11);M.box(0,.95,-.04,1.4,.06,1.0,0x8a5a34,3,{rx:-.2});M.box(-.1,1.02,-.06,.8,.05,.55,0xfff3d6,0,{rx:-.2});M.box(-.1,1.05,-.06,.012,.012,.55,0x8a2444,0,{rx:-.2});for(let i=0;i<6;i++)M.box(-.3+.4*(i%2),1.052+.012*floor(i/2),.08-.14*floor(i/2)-.06,.28,.003,.012,0x5a4a58,0,{rx:-.2});candle(M,.5,1.05,.2);M.lathe(.45,.98,-.3,[[.04,0],[.055,.03],[.03,.08]],0x26304f,0,8)})
  for(const [x,z,c,s] of [[-3.9,-2.5,0xc9402c,1],[-3.35,-2.85,0xf0b43c,.85],[-3.95,-3.2,0x5a3a24,.9]])M.at(x,0,z,0,()=>{M.lathe(0,0,0,[[.22,0],[.29,.1],[.28,.36],[.22,.46],[.27,.5],[.24,.51]],0xd9bf8e,9,13);M.ball(0,.44,0,.22,.12,.22,c,12,12)},{s});M.at(3.6,0,2.65,PI,()=>{M.box(0,.28,0,1.35,.5,2.0,0x8a5a34,11);M.box(0,.58,0,1.3,.14,1.95,0xf6ead0,9,{soft:.3});M.box(0,.665,-.2,1.32,.06,1.45,0x8a2444,9,{soft:.3});for(let i=0;i<3;i++)M.ball(-.4+i*.4,.75,.72,.24,.12,.17,[0xe8a83c,0x2f5f6f,0xd8582c][i],9,10)});for(const [x,z] of [[2.9,1.65],[4.35,1.65],[2.9,3.75]])M.box(x,1.6,z,.08,3.2,.08,0x7a4a2c,3);for(const [x0,z0,x1,z1] of [[2.9,1.65,4.35,1.65],[2.9,1.65,2.9,3.75]])M.box((x0+x1)/2,3.2,(z0+z1)/2,abs(x1-x0)+.1,.08,abs(z1-z0)+.1,0x7a4a2c,3);meubler.rideau(M,3.1,3.15,1.68,0,.5,2.9,[0xe8a83c,0xf6dca4]);meubler.rideau(M,2.92,3.15,3.4,PI/2,.6,2.9,[0xe8a83c,0xf6dca4]);meubler.coffre(M,4.0,-1.5,-PI/2,1.5,0x8a2444);meubler.livres(M,4.0,.62,-1.5,.7,dice(136),{L:[0x8a2444,0xe8a83c,0x2f5f6f,0x5f8f3f]})
  for(const [x,y,z,c] of [[1.4,2.9,.3,0xe8a83c],[-1.4,3.2,-1.0,0xc9402c],[.2,3.3,1.5,0x2f8f8a],[-2.6,3.1,1.0,0x8a5fc9]]){tube5(M,[[x,4.3,z],[x,y+.22,z]],.009,iron,0,4);M.lathe(x,y-.2,z,[[.03,0],[.12,.06],[.17,.18],[.12,.32],[.05,.4]],c,0,10,{glow:-.8});for(const k of [.05,.18,.33])M.lathe(x,y-.2+k,z,[[.125+.05*(k===.18),-.01],[.14+.05*(k===.18),0],[.125+.05*(k===.18),.01]],brass,0,10)}}}
interieurs7.cabane={w:7.2,d:6.4,h:2.9,zoom:6.9,sol:['lames',0x9a8468,.34],lampes:[[-2.0,1.1,1.7,11,true],[.4,2.1,-.6,11]],feux:[[-2.55,.25,2.35,.8]],
 mur:{fond:[0x5a7f8a,11],genre:'bordages',bois:0x4a5a5f,porche:0x3a4f58},
 blocs:[[.3,1.6,1.3,.8],[2.9,.3,1.0,2.4],[-2.55,2.7,1.0,.9]],ronds:[[-2.7,-.6,.45],[2.3,-2.4,.45],[-2.5,-2.3,.4]],
 places:{goulven:[[.3,.85,PI,'assisTable',.54],[-1.7,2.0,PI/2+.4,'chauffe'],[1.6,-1.2,.6,'contemple']]},lits:{goulven:L8(2.85,.3,PI,.66)},drap:{goulven:0x28506f},
 regards:[['Le dessin du Grand Bleu',1.4,2.0,'Un poisson immense, dessiné cent fois. Sur le dernier, il nage vers le large. En bas, tout petit : « Je ne pouvais pas. Pardon, R. »'],['Le mur mitoyen',2.2,-.9,'Trois coups secs, de l’autre côté. Goulven en rend deux. « C’est comme ça qu’on se dit bonsoir », grogne-t-il. « Depuis trente ans, on est presque bavards. »'],['La seconde tasse',.3,.3,'Une assiette, deux tasses. La seconde n’a pas une trace de café. Elle est lavée tous les matins.']],
 murs:{nord:(M,L)=>{M.at(.9,1.85,-.06,0,()=>{M.box(0,0,0,1.9,.95,.02,0xf0e6cc,0);M.ball(0,0,-.018,.66,.25,.008,0x2f6fa8,0,18);M.sheet([[.55,0,-.02],[.88,.22,-.02],[.8,0,-.02],[.88,-.22,-.02]],0x2f6fa8,0);M.sheet([[-.1,.2,-.02],[.2,.36,-.02],[.24,.18,-.02]],0x24588a,0);M.ball(-.4,.06,-.028,.035,.035,.006,0xffffff,0,8);M.ball(-.41,.06,-.034,.016,.016,.004,ink,0,6);for(let i=0;i<4;i++)M.box(-.5+i*.34,-.36,-.014,.2,.008,.004,0x5a4a58,0,{rz:.04*(i%2)})});for(let i=0;i<5;i++)M.box(.0+i*.42,1.28,-.05,.3,.22,.01,0xf0e6cc,0,{rz:.08*(i%3-1)});for(let i=0;i<5;i++)M.ball(.0+i*.42,1.28,-.058,.1,.04,.005,0x4f8fd0,0,8)},
  est:(M,L)=>{craft.window(M,1.8,1.7,.8,.8,dice(141),{lit:true,frame:0x3a4f58});for(let i=0;i<4;i++)tube5(M,[[-2.6+i*.16,.05,-.12],[-2.5+i*.17,2.5,-.1]],u=>.018*(1-.7*u),[0xb98350,0xd9a86a,0x8a5a34,0xb98350][i],3,5)},
  ouest:(M,L)=>{for(let i=0;i<8;i++)for(let k=0;k<2;k++)tube5(M,k?[[-2.3+i*.34,2.4,-.06],[-2.0+i*.34,1.0,-.1]]:[[-2.0+i*.34,2.4,-.07],[-2.3+i*.34,1.0,-.1]],.007,0x7fa8a0,9,3);for(let i=0;i<7;i++)M.ball(-2.2+i*.38,2.42-.05*(i%2),-.09,.07,.055,.055,i%2?0xf6ead0:0xe2572f,0,8)},
  sud:(M,L)=>{craft.window(M,-2.2,1.6,.9,.9,dice(142),{lit:true,frame:0x3a4f58});M.at(2.2,1.75,-.07,0,()=>{M.ball(0,0,-.05,.42,.17,.05,0x7f98a8,0,14);M.sheet([[.36,0,-.05],[.6,.17,-.05],[.54,0,-.05],[.6,-.17,-.05]],0x6a8494,0);M.box(0,0,.0,1.2,.5,.03,0x4a3a30,3);M.ball(-.26,.04,-.1,.022,.022,.01,0xffffff,0,6)})}},
 meuble(M,r,g){
  for(let k=0;k<7;k++){const z=-2.8+k*.93,p=[];for(let i=0;i<=10;i++){const v=(i/10*2-1);p.push([v*3.55,2.95+.85*(1-v*v)-.0,z])}M.strand(p,()=>.055,0x6a5a48,3,5)}M.box(0,3.78,0,.16,.2,6.2,0x4a3a30,3);for(const s of [-1,1])for(let i=0;i<4;i++){const v=(i+.5)/4,x=s*v*3.4;M.box(x,3.06+.85*(1-(v*.96)**2),0,.8,.03,6.1,i%2?0x5a7f8a:0x54767f,11,{rz:-s*v*.48})}
  meubler.poele(M,-2.55,2.65,0,0x3b3f55,1.0);M.at(-2.55,1.05,2.6,0,()=>{M.lathe(0,0,0,[[.08,0],[.13,.05],[.12,.15],[.05,.2],[0,.21]],0x8a94ab,0,12);tube5(M,[[-.1,.14,0],[0,.3,0],[.1,.14,0]],.01,iron,0,4)})
  meubler.table(M,.3,1.6,0,1.3,.8,.76,0x9a8468,0x6a5a48);meubler.chaise(M,.3,.85,PI,0x6a5a48,0x28506f,.475);craft.plate(M,.15,.785,1.45,.14,0xf6ead0,0x28506f);for(const x of [.5,.72])M.lathe(x,.78,1.5,[[.045,0],[.055,.03],[.055,.11],[.048,.11]],x<.6?0x6a8fa8:0xf6c868,0,10);M.at(-.1,.78,1.75,.3,()=>{M.lathe(0,0,0,[[.09,0],[.1,.02],[.03,.05],[.02,.2],[.07,.24]],brass,0,10);M.lathe(0,.24,0,[[.05,0],[.06,.1],[.045,.2]],0xffe2a0,0,9,{glow:-.9})})
  M.at(2.85,0,.3,PI,()=>{M.box(0,.28,0,.98,.5,2.1,0x4a5a5f,11);M.box(0,.58,0,.94,.12,2.0,0xf0e6d0,9,{soft:.3});for(let i=0;i<8;i++)M.box(0,.655,-.85+i*.19,.98,.05,.18,i%2?0xf0e6d0:0x28506f,9,{soft:.2});M.ball(0,.7,.82,.32,.09,.16,0xffffff,9,9)});M.at(-2.7,0,-.6,0,()=>craft.barrel(M,0,0,1,0),{s:.9});M.at(-2.7,.95,-.6,0,()=>{M.lathe(0,0,0,[[0,0],[.1,.01],[.16,.08],[.15,.09]],0x7a5a34,3,4,{sz:2.0});M.cyl(0,.2,0,.01,.01,.36,0xd9b27a,3,4);M.sheet([[0,.36,0],[0,.1,0],[0,.12,.22]],0xf6ead0,9)});for(const [x,z] of [[-2.55,-2.35],[-2.2,-2.6]]){tube5(M,Array.from({length:22},(_,i)=>[x+.17*sin(i*.9),.04+.013*i,z+.17*cos(i*.9)]),.024,0xc9a870,9,5)}M.at(2.3,0,-2.4,.4,()=>craft.basket(M,0,0,0,g,(x,y,z)=>{for(let i=0;i<5;i++)craft.fish(M,x+.08*sin(i*2),y+.05*i,z+.08*cos(i*2),i,.26,i%2?0x8fb0c4:0x6a8fa8)}),{s:1.3});meubler.tapis(M,.2,-.9,2.2,1.4,[0x3a4f58,0x7fa8a0,0xf0e6d0]);tube5(M,[[.4,3.75,-.6],[.4,2.3,-.6]],.01,iron,0,4);meubler.falot(M,.4,2.05,-.6,1)}}
interieurs7.tablee={w:9.6,d:7.0,h:3.3,zoom:7.6,sol:['dalles',0xdfe8ea,.8,0x4f93b4],lampes:[[-3.4,1.2,1.8,12,true],[.2,2.4,-.1,15]],feux:[[-3.4,.25,2.7,1.0]],
 mur:{fond:[0xeef6f6,1],genre:'planches',bas:[0x2f8fb0,11,1.1],bois:0xf6f2e6,porche:0x2f7391},
 blocs:[[.2,.0,4.4,1.15],[-3.4,2.95,2.0,1.0],[1.0,3.05,3.2,.8],[4.1,2.6,1.2,1.5],[4.2,-1.4,1.0,1.9]],ronds:[[-4.2,-1.0,.4],[-3.8,-2.5,.5]],
 places:{rozenn:[[.8,2.35,0,'coupe'],[-1.2,1.0,0,'accoude']],yann:[[2.0,-.85,PI,'coud',.475],[-3.2,.9,PI/2,'contemple']]},lits:{rozenn:L8(4.1,2.55,PI,.74),yann:L8(4.15,-1.4,PI,.74)},drap:{rozenn:0x2f8fb0,yann:0xc52323},
 regards:[['Le huitième couvert',-1.75,-.95,'Sept chaises pour les amis. À la huitième place, une assiette bleue et une serviette pliée en bateau. Rozenn dit que c’est « pour l’équilibre de la table ».'],['Le tambour à broder',2.9,-1.0,'Un phare, au point de croix, et une vague pas finie. « C’est à un collègue », dit Yann. Son dé à coudre est encore sur son doigt.'],['Le mur mitoyen',-3.9,.3,'Une louche est pendue juste à la bonne hauteur. L’enduit porte une marque ronde : trois coups par soir, trente ans.']],
 murs:{nord:(M,L)=>{craft.window(M,1.0,2.2,1.3,1.1,dice(151),{lit:true,cols:3,frame:0xf6f2e6,box:true});for(let i=0;i<8;i++)craft.plate(M,-1.0+(i%4)*.42-.4,1.75+floor(i/4)*.45,-.05,.17,i%2?0x2f8fb0:0xf6ead0,i%2?0xf6ead0:0xf6c244,{rx:-PI/2+.1});for(let i=0;i<5;i++)M.at(2.3+i*.3,2.45,-.1,0,()=>{M.ball(0,-.18,-.02,.05,.17,.03,i%2?0xb0906a:0x9a7a58,0,9);M.sheet([[-.05,-.36,-.02],[.05,-.36,-.02],[0,-.28,-.02]],0x9a7a58,0);tube5(M,[[0,.1,0],[0,0,0]],.005,0xc9a870,9,3)})},
  ouest:(M,L)=>{craft.window(M,-1.8,2.0,1.0,1.1,dice(152),{lit:true,frame:0xf6f2e6});M.at(1.1,1.7,-.08,0,()=>{M.cyl(0,0,-.03,.012,.012,.7,0xc9d3e6,0,5);M.ball(0,-.36,-.05,.09,.09,.06,0xc9d3e6,0,10);M.lathe(.0,.05,-.005,[[.0,0],[.1,.0],[.1,.006]],0xc9d8da,0,12,{rx:-PI/2})})},
  est:(M,L)=>{for(let j=0;j<2;j++)for(let i=0;i<4;i++)M.at(-2.5+i*.62,2.55-j*.58,-.05,0,()=>{rond5(M,0,0,-.02,.23,.02,0xd9a86a,18,{l:3});M.ball(0,0,-.01,.22,.22,.008,0xfdf8ee,9,14);[()=>{M.box(0,.02,-.02,.06,.2,.004,0xf6f0e2,0);M.box(0,.0,-.024,.06,.04,.004,0xc52323,0);M.box(0,-.09,-.02,.3,.03,.004,0x2f8fb0,0)},()=>{for(let k=0;k<5;k++)M.ball(.05*sin(k*1.257),.05*cos(k*1.257),-.02,.03,.03,.004,0xe0608a,0,6);M.ball(0,0,-.026,.022,.022,.004,0xf6c244,0,6)},()=>{M.ball(0,0,-.02,.12,.05,.004,0x4f8fd0,0,9);M.sheet([[.1,0,-.022],[.17,.05,-.022],[.17,-.05,-.022]],0x4f8fd0,0)},()=>{M.box(0,-.01,-.02,.02,.16,.004,0x28506f,0);M.box(0,.05,-.02,.09,.018,.004,0x28506f,0);tube5(M,[[-.07,-.05,-.02],[0,-.1,-.02],[.07,-.05,-.02]],.009,0x28506f,0,4)}][(i+j*2)%4]()})},
  sud:(M,L)=>{for(const s of [-1,1])craft.window(M,s*3.1,2.0,1.1,1.2,dice(153+s),{lit:true,frame:0xf6f2e6,cols:3})}},
 meuble(M,r,g){
  meubler.atre(M,-3.4,3.1,0,{c:0xd3dde0,linteau:0x2f7391});M.at(-3.4,.66,2.62,0,()=>{M.lathe(0,-.2,0,[[.15,0],[.36,.14],[.38,.34],[.33,.38],[.35,.42]],0x3b3f55,0,16);M.disc(0,.18,0,.33,0xe8a05a,0,15);for(let i=0;i<5;i++)M.ball(.18*sin(i*1.4),.19,.18*cos(i*1.4),.055,.035,.055,i%2?0xe2572f:0x3a3f55,0,7)})
  meubler.table(M,.2,0,0,4.4,1.1,.78,0xb98350,0x2f7391);M.box(.2,.785,0,4.0,.012,.42,0xf6ead0,9);for(const s of [-1,1]){M.box(.45,.44,s*.86,3.4,.06,.32,0x9a6a3c,3);for(const x of [-1.0,.45,1.9])M.box(x,.21,s*.86,.08,.42,.26,0x2f7391,3)}meubler.chaise(M,-2.35,0,-PI/2,0x2f7391,0x2f8fb0,.475);for(let i=0;i<7;i++){const x=-1.3+floor(i/2)*1.0+(i%2)*.0,z=i%2?.36:-.36;craft.plate(M,x,.79,z,.14,0xf6ead0,0xf6c244);M.lathe(x+.24,.785,z*.7,[[.035,0],[.045,.09],[.04,.09]],0x9fd0e0,0,9)}craft.plate(M,-1.75,.79,0,.15,0x2f6fa8,0xf6ead0);M.at(-1.75,.81,0,.4,()=>{M.sheet([[-.09,0,0],[.09,0,0],[.12,.05,0],[-.12,.05,0]],0xffffff,9);M.sheet([[0,.05,0],[.0,.17,0],[.08,.05,0]],0xffffff,9)});M.at(.4,.79,0,0,()=>{M.lathe(0,0,0,[[.2,0],[.27,.06],[.25,.07]],0x2f8fb0,0,15);for(let i=0;i<5;i++)craft.fish(M,.08*sin(i*2),.05+.02*i,.07*cos(i*2),i*.8,.3,i%2?0x8fb0c4:0xd98a7a)});craft.loaf(M,1.5,.79,.02,.4,1.0)
  M.at(1.0,0,3.1,0,()=>{M.box(0,.42,0,3.2,.84,.75,0x2f7391,11);M.box(0,.87,-.02,3.3,.07,.85,0xc9d6da,10);M.box(-.8,.905,-.02,.9,.02,.5,0x7fc4dc,0);for(let i=0;i<3;i++)craft.fish(M,.3+i*.3,.92,-.1,.3,.34,0x8fb0c4);M.box(1.2,.93,-.1,.5,.04,.34,0xb98350,3);M.box(1.2,.965,-.1,.3,.012,.05,0xc9d3e6,0)});meubler.lit(M,4.1,2.55,PI,{w:1.15,l:1.95,c:0x2f8fb0,bois:0xf0ead8});meubler.lit(M,4.15,-1.4,PI,{w:1.05,l:2.0,c:0xc52323,bois:0x3a4a6a});M.at(-4.2,0,-1.0,0,()=>craft.barrel(M,0,0,1,0),{s:.9});M.at(-3.8,0,-2.5,0,()=>{for(let i=0;i<30;i++){const v=i*.7,q=.34-.0*i;M.ball(q*sin(v),.03+.012*i,q*cos(v),.05,.03,.05,0xd9bf8e,9,5)}});meubler.poutres(M,[-1.7,.8],3.3,9.5,0xf0ead8);for(const x of [-1.2,.2,1.6]){tube5(M,[[x,3.2,-.1],[x,2.45,-.1]],.009,iron,0,4);meubler.falot(M,x,2.2,-.1,.8)}}}
interieurs7.cabine={w:9.6,d:7.2,h:3.5,zoom:7.7,sol:['lames',0x8a5a38,.36],lampes:[[-2.6,2.3,.6,13],[2.6,2.3,-.2,13]],
 mur:{fond:[0x7a4a30,11],genre:'planches',bas:[0x16223f,11,.8],bois:0x5a3422,porche:0x5a3422},
 blocs:[[-3.0,2.9,2.4,1.0],[2.7,3.1,2.6,.7],[4.1,-.9,1.1,2.1]],ronds:[[-4.1,.6,.5],[-3.7,-2.5,.55],[1.6,-2.5,.4],[4.2,1.7,.35]],
 places:{maelle:[[-3.0,2.0,0,'consigneDebout'],[-1.9,-.6,-1.2,'contemple']],brune:[[2.5,1.7,0,'polit'],[1.6,-.3,2.4,'croises']]},lits:{maelle:L8(-2.2,-1.0,PI/2,1.02),brune:L8(4.05,-.9,PI,.66)},drap:{maelle:0xf6ead0,brune:0x5a1f2a},
 regards:[['Le hublot peint',-3.0,2.2,'Un hublot sur un mur sans dehors. Maëlle y a peint l’horizon, un peu penché, pour que la terre bouge moins.'],['Le registre des compliments',2.6,2.2,()=>'« Reçu de Maëlle : belle garde. À rendre. Reçu de Perrine : beaux yeux. À rendre avec intérêts. Reçu de '+prenom7()+' : à vérifier. »'],['Le ruban rouge',.1,-1.6,'Il coupe la pièce en deux depuis l’enfance. Côté mer, tout se balance. Côté terre, tout est droit. Une paire de pantoufles dort à cheval dessus.']],
 murs:{nord:(M,L)=>{for(const x of [-3.9,-2.9,-1.9]){M.cyl(x,2.05,-.03,.34,.34,.04,0x4f93b4,0,20,{rx:PI/2,glow:-.35});M.sheet([[x+.33,2.0,-.06],[x-.33,2.08,-.06],[x-.3,1.86,-.06],[x+.0,1.72,-.06],[x+.3,1.84,-.06]],0x2f6f9a,0,{single:true});for(let i=0;i<8;i++)M.ball(x+.385*sin(i*PI/4),2.05+.385*cos(i*PI/4),-.075,.02,.02,.014,brass,0,5);rond5(M,x,2.05,-.06,.37,.035,brass,20)}for(let i=0;i<6;i++)M.at(1.3+i*.52,2.2,-.12,0,()=>{M.box(0,0,0,.05,1.15,.018,0xc9d3e6,0);M.box(0,-.62,0,.24,.04,.04,i%2?brass:0x8a94ab,0);M.box(0,-.74,0,.036,.2,.036,0x3a2418,3);M.ball(0,-.86,0,.035,.035,.035,i%2?brass:0x8a94ab,0,7)});for(const y of [1.75,2.6])M.box(2.6,y,-.08,3.1,.07,.08,0x5a3422,3)},
  ouest:(M,L)=>{M.at(-.4,1.9,-.1,0,()=>{rond5(M,0,0,-.03,.62,.045,0x8a5a34,24,{l:3});for(let i=0;i<8;i++){const v=i*PI/4;tube5(M,[[.08*sin(v),.08*cos(v),-.03],[.8*sin(v),.8*cos(v),-.03]],.026,0xa9713f,3,6)}M.ball(0,0,-.05,.12,.12,.06,brass,0,12)});M.at(-2.5,1.9,-.05,0,()=>{M.box(0,0,0,1.3,.95,.02,0xf0dcae,0);for(const [x,y,w,h] of [[-.3,.15,.22,.14],[.25,.1,.26,.18],[.0,-.24,.18,.1]])M.ball(x,y,-.016,w,h,.005,0x9ab06a,0,11,{bump:.1});tube5(M,[[-.5,-.3,-.018],[-.1,0,-.018],[.45,-.2,-.018]],.007,0xc52323,0,3)})},
  est:(M,L)=>{craft.window(M,1.6,2.1,.9,1.2,dice(161),{lit:true,frame:0x5a3422});for(let i=0;i<4;i++)M.at(-2.6+i*.6,2.0,-.1,0,()=>{M.ball(0,.12,-.04,.15,.17,.14,[0xaeb8ca,0x5a1f2a,0xaeb8ca,0x8a94ab][i],0,12);M.box(0,.12,-.185,.2,.03,.02,ink);M.lathe(0,-.09,-.04,[[.13,0],[.16,.06]],[0xaeb8ca,0x5a1f2a,0xaeb8ca,0x8a94ab][i],0,12)});M.box(-1.7,1.85,-.12,2.6,.05,.26,0x5a3422,3)},
  sud:(M,L)=>{for(const s of [-1,1])craft.window(M,s*3.1,2.1,1.0,1.2,dice(162+s),{lit:true,frame:0x5a3422})}},
 meuble(M,r,g){
  M.box(0,.014,-.1,.09,.008,6.9,0xc52323,9);for(let i=0;i<2;i++)M.ball(-.06+.16*i,.05,-1.9+.08*i,.06,.045,.13,0x2f7391,9,9);
  M.at(-3.0,0,2.95,0,()=>{M.box(0,.4,0,2.4,.8,.85,0x5a3422,11);M.box(0,.84,-.03,2.5,.07,.98,0x8a5a34,3);M.box(-.3,.885,-.05,1.2,.012,.7,0xf0dcae,0,{ry:.08});M.lathe(.7,.88,-.1,[[.1,0],[.12,.03],[.12,.07]],brass,0,14);M.ball(.7,.95,-.1,.1,.03,.1,0xdff2f6,0,12);M.at(-.95,.88,.05,.5,()=>{M.cyl(0,.05,0,.045,.035,.42,0x7a4a2c,9,10,{rx:PI/2});M.lathe(0,.05,-.21,[[.05,-.012],[.056,0],[.05,.012]],brass,0,10,{rx:PI/2})});for(let i=0;i<3;i++)M.cyl(.2+.1*i,.93,.3,.03,.03,.5,0xf0dcae,0,8,{rz:PI/2+.1*i});candle(M,1.05,.88,.25)})
  for(const x of [-3.6,-.75])M.cyl(x,1.4,-1.0,.06,.075,2.8,0x5a3422,3,9);{const fn=(u,v)=>{const s=2*u-1;return [mix(-3.5,-.85,u),1.55-.62*(1-s**2)-.16*(1-(2*v-1)**2)*(1-s**4),-1.0+(v-.5)*.95*(1-s**6)]};M.nappe(fn,18,8,0xf6ead0,9,{double:true,sens:1});M.nappe((u,v)=>{const p=fn(mix(.3,.8,u),mix(.08,.92,v));return [p[0],p[1]+.05,p[2]]},10,6,0x16223f,9,{double:true,sens:-1});for(const s of [0,1])for(let i=0;i<5;i++){const p=fn(s?.96:.04,.1+i*.2);tube5(M,[[s?-.78:-3.57,1.75,-1.0],p],.007,0xc9a870,9,3)}M.ball(-3.0,1.2,-1.0,.16,.09,.26,0xffffff,9,9)}
  M.at(-3.7,0,-2.5,.6,()=>{M.box(0,.3,0,.95,.56,.6,0x3a5a6a,11);M.lathe(0,.58,0,[[.48,0],[.4,.16],[.2,.25],[0,.27]],0x3a5a6a,11,4,{from:PI/4,sz:.63});for(const x of [-.34,.34])M.box(x,.4,0,.07,.78,.64,brass,0);M.box(0,.52,-.32,.13,.16,.04,brass,0)});M.at(-4.1,0,.6,0,()=>{M.lathe(0,0,0,[[.25,0],[.05,.05],[.035,1.2]],0x5a3422,3,9);M.cyl(0,1.2,0,.022,.022,.5,0xa9713f,3,6,{rz:PI/2});meubler.oiseau(M,.05,1.32,0,-.8,0xc52323,1.5,0xf6c244)})
  meubler.lit(M,4.05,-.9,PI,{w:1.0,l:2.0,c:0x5a1f2a,bois:0x3a3040});M.box(4.05,.79,-1.5,1.02,.05,.3,0xc9d3e6,9);M.at(2.7,0,3.1,0,()=>{M.box(0,.42,0,2.6,.84,.6,0x3a3040,11);M.box(0,.87,-.02,2.7,.06,.7,0x8a94ab,3);M.box(-.6,.915,-.05,.5,.04,.36,0x5a1f2a,9);M.box(-.6,.94,-.05,.45,.03,.32,0xfff3d6);for(let i=0;i<4;i++)M.lathe(.2+i*.22,.9,.02,[[.04,0],[.05,.06],[.03,.12]],[0x8a94ab,0xf0b43c,0x5a1f2a,0xf6ead0][i],0,9);M.box(1.05,.92,-.1,.34,.02,.24,0xf6ead0,9)});M.at(1.6,0,-2.5,0,()=>{M.lathe(0,0,0,[[.3,0],[.28,.06],[.06,.09],[.05,.9]],0x5a3422,3,11);M.lathe(0,.85,0,[[.16,0],[.24,.16],[.26,.42],[.14,.58],[.06,.62]],0xc9a870,9,13);M.ball(0,1.62,0,.17,.19,.17,0xc9a870,9,12);M.cyl(0,1.25,0,.035,.035,1.1,0x8a5a34,3,7,{rz:PI/2});for(let i=0;i<5;i++)M.box(-.1+.06*i,1.15+.05*(i%3),-.25,.012,.16,.006,0x5a3422,0,{rz:.6*(i%2?1:-1)});for(const s of [-1,1])M.box(s*.06,1.64,-.165,.045,.012,.01,ink,0,{rz:.7})});M.at(4.2,0,1.7,0,()=>{meubler.tabouret(M,0,0,0x3a3040);M.lathe(0,.47,0,[[.05,0],[.07,.1],[.045,.2],[.055,.22]],0xc9d3e6,0,10);tube5(M,[[0,.65,0],[.03,.86,0],[.0,.98,.02]],.007,0x5f8f3f,0,4);M.ball(0,1.0,.02,.055,.05,.055,0xc52f4a,0,9)});meubler.tapis(M,2.4,.5,2.4,1.5,[0x3a3040,0xc9d3e6,0x5a1f2a]);meubler.poutres(M,[-1.6,.9],3.5,9.5,0x5a3422);for(const [x,z] of [[-2.6,.6],[2.6,-.2]]){tube5(M,[[x,3.4,z],[x,2.6,z]],.01,iron,0,4);meubler.falot(M,x+(x<0?.04:0),2.32,z,1)}}}
interieurs7.copeaux={w:9.8,d:7.6,h:3.7,zoom:7.8,sol:['lames',0xd9a86a,.46],lampes:[[-1.6,2.5,.9,15],[3.0,1.4,1.2,10,true]],feux:[[3.55,.25,2.7,.8]],
 mur:{fond:[0xe9c894,11],genre:'planches',bois:0x9a6a3c,porche:0x9a6a3c},
 blocs:[[-1.7,1.0,2.9,1.05],[-4.4,1.6,.8,3.0],[3.55,3.1,1.2,.9],[4.1,-.7,1.2,2.1],[-3.4,-2.7,1.9,1.1]],ronds:[[1.6,-2.4,.7],[2.7,.9,.45]],
 places:{pernelle:[[-1.7,.2,PI,'rabote'],[-3.7,1.6,PI/2,'range']],guilhem:[[1.7,-1.3,-.3,'cherche'],[2.75,1.63,PI*.95,'assisMains',.535]]},lits:{pernelle:L8(-3.4,-2.7,PI/2,.72),guilhem:L8(4.1,-.7,PI,.7)},drap:{pernelle:0xe0702f,guilhem:0x3f7f8f},
 regards:[['Les cuillères presque droites',-2.4,2.6,'Quarante-deux cuillères de bois. Aucune n’est droite. Le loyer de Guilhem est de trois par semaine. Pernelle s’en sert pour caler les tables.'],['La table du premier jour',-.1,.9,'Un pied est plus court. Dessous, au crayon : « Mesuré deux fois. Coupé une fois de trop. » Elle n’a jamais voulu la refaire.'],['Le sac « pas à vendre »',1.3,-1.5,'Une toupie, un gant, une boîte à musique sans musique. Guilhem dit que ça ne vaut rien. Il a mis un cadenas.']],
 murs:{nord:(M,L)=>{craft.window(M,-3.4,2.2,1.2,1.3,dice(171),{lit:true,cols:3,frame:0x9a6a3c});M.box(-.6,2.35,-.05,3.4,1.5,.04,0xc99a5f,11);for(let j=0;j<3;j++)for(let i=0;i<9;i++)M.at(-2.1+i*.37,2.85-j*.5,-.1,0,()=>{tube5(M,[[0,.14,0],[.03*sin(i*2+j),0,0],[.02,-.12,0]],.012,0xd9b27a,3,5);M.ball(0,.18,-.01,.05,.07,.022,0xd9b27a,3,8)},{rz:.3*sin(i*1.7+j*2.3)});for(let i=0;i<5;i++)M.box(1.5+.0*i,1.4+i*.35,-.1,1.0-.12*i,.02,.02,0x8a6a3e,3)},
  ouest:(M,L)=>{for(let k=0;k<4;k++)M.box(0,1.0+k*.55,-.26,3.6,.06,.5,0x9a6a3c,3,{rz:.012*(k%2?1:-1)});for(let k=0;k<4;k++)for(let i=0;i<8;i++)M.box(-1.5+i*.42,1.07+k*.55+.02*(i%3),-.28,.3,.09+.05*(i%3),.44,[0xc99a5f,0xa9713f,0xd9b27a,0x8a5a34][(i+k)%4],3)},
  est:(M,L)=>{for(let i=0;i<7;i++)M.at(-2.7+i*.36,2.35,-.1,0,()=>[()=>{M.box(0,0,0,.16,.42,.012,0xc9d3e6,0);M.box(0,.27,0,.12,.16,.03,0x8a5a34,3)},()=>{M.box(0,-.1,0,.03,.5,.03,0xa9713f,3);M.box(0,.18,0,.2,.1,.08,0x6b7590,0)},()=>{M.box(0,0,0,.035,.46,.018,0xc9d3e6,0);M.box(0,.3,0,.05,.18,.05,0xc52323,3)}][i%3]());M.box(-1.6,2.72,-.06,2.8,.06,.06,0x7a4d2c,3);craft.window(M,1.8,2.2,1.0,1.2,dice(172),{lit:true,frame:0x9a6a3c})},
  sud:(M,L)=>{for(const s of [-1,1])craft.window(M,s*3.2,2.1,1.1,1.3,dice(173+s),{lit:true,frame:0x9a6a3c,cols:3})}},
 meuble(M,r,g){
  M.at(-1.7,0,1.0,.02,()=>{M.box(0,.86,0,2.9,.12,.95,0xc99a5f,3);for(const x of [-1.25,1.25])for(const z of [-.34,.34])M.box(x,.4,z,.13,.8,.13,0x9a6a3c,3);M.box(0,.22,0,2.6,.05,.7,0x9a6a3c,3);M.box(-.5,.95,-.1,1.5,.07,.3,0xe9c894,3);M.at(.1,1.02,-.1,0,()=>{M.box(0,.03,0,.42,.08,.12,0x8a5a34,3);M.box(-.05,.1,0,.03,.12,.07,0xc9d3e6,0,{rz:.5});M.ball(.14,.11,0,.03,.045,.03,0x8a5a34,3,7)});M.box(1.1,1.0,-.42,.3,.2,.14,0x6b7590,0);M.cyl(1.1,.98,-.58,.02,.02,.34,iron,0,6,{rz:PI/2})});{const w=dice(77);for(let i=0;i<34;i++){const x=w(-3.2,.3),z=w(-.9,.5),p=[],q=w(.035,.07),a=w(tau);for(let k=0;k<=8;k++){const v=k*.95;p.push([x+q*cos(v)*cos(a)+.012*k*sin(a),q+q*sin(v),z+q*cos(v)*sin(a)-.012*k*cos(a)])}M.strand(p,()=>.014,i%3?0xf0cf96:0xe0b070,0,4,{flat:.3})}}
  M.at(2.7,0,.9,.3,()=>{M.cyl(0,.72,0,.55,.55,.06,0xd9a86a,3,16,{rz:.05});for(let i=0;i<3;i++){const v=i*tau/3;M.strand([[.34*sin(v),0,.34*cos(v)],[.24*sin(v),.7,.24*cos(v)]],()=>.035,0x9a6a3c,3,6)}M.lathe(.1,.77,.05,[[.06,0],[.08,.09],[.07,.09]],0x3f7f8f,0,10);M.box(.3,.02,.18,.22,.02,.05,0xd9b27a,3,{ry:.7})});meubler.chaise(M,2.75,1.65,PI*.95,0x9a6a3c,0x3f7f8f)
  meubler.poele(M,3.55,3.05,0,0x3b3f55,1.1);meubler.lit(M,-3.4,-2.7,PI/2,{w:1.05,l:1.9,c:0xe0702f,bois:0xd9a86a});M.at(4.1,0,-.7,PI,()=>{for(const x of [-.5,.5])for(const z of [-.95,.95])M.box(x,.35,z,.09,.7,.09,0x9a6a3c,3);M.box(0,.5,0,1.1,.1,2.0,0x8a5a34,3);M.box(0,.62,0,1.04,.14,1.95,0xf0dcb4,9,{soft:.3});for(let j=0;j<4;j++)for(let i=0;i<3;i++)M.box(-.35+i*.35,.705,-.72+j*.36,.345,.045,.35,[0x3f7f8f,0xc9482f,0xe8c23c,0x5f8f3f,0x8a5fc9][(i*2+j)%5],9);M.ball(0,.75,.82,.34,.09,.16,0xffffff,9,9)})
  M.at(1.6,0,-2.4,.4,()=>{M.box(0,.42,0,.9,.82,.7,0xa9713f,9,{soft:.4});M.box(0,.86,0,.95,.12,.75,0x8a5a34,9,{soft:.3});for(const s of [-1,1])M.box(s*.26,.46,0,.07,.9,.74,0x5a3a22,9);M.box(0,.62,-.38,.14,.16,.05,brass,0);M.cyl(0,1.02,0,.11,.11,.9,0x3f7f8f,9,12,{rz:PI/2});M.lathe(.55,.3,-.1,[[0,-.02],[.15,-.015],[.16,.03],[.14,.03]],0xc9713c,0,12,{rz:-PI/2});tube5(M,[[-.5,.7,.1],[-.62,1.25,.1]],.02,0xb98350,3,5);M.lathe(-.6,.9,.1,[[.03,0],[.08,.14],[.03,.34]],0xc9482f,9,8)});for(let i=0;i<4;i++)M.at(.45+.32*i,0,-3.3,0,()=>{const q=i;q%2?M.lathe(0,0,0,[[.02,0],[.1,.12],[.03,.2],[.015,.28]],0xc52323,0,10):M.box(0,.11,0,.22,.2,.18,[0x2f7391,0,0xe8c23c][q]||0x8a5a34,3)});meubler.poutres(M,[-1.9,.8],3.7,9.7,0x9a6a3c);meubler.lustre(M,-1.6,2.7,.9,.55,6);meubler.tapis(M,2.4,-.6,1.9,1.4,[0x3f7f8f,0xc9482f,0xf0dcb4])}}
//@@ journees.js
'use strict'
const journees={pluie:false,on:true,derive:0,humeur:null,sorties:0}
const plages7={matin:[6.9,10.4],jour:[14.17,17.83],soir:[18.4,21.8],nuit:[22.2,25.4]}
const heureVille=()=>{if(mood==='auto')return realHour();const [x,y]=plages7[mood]||[12,12];return mix(x,y,clamp(journees.derive/780))%24}
const emplois={
 odile:'6.2 poste|~|17.3 visite|17.8 poste|21.6 chez|23.1 dort',aldric:'7.2 poste|~|21.2 chez|22.8 dort',
 garin:'4.8 poste|~|21.1 chez|21.9 dort',jehanne:'4.3 poste|~|20.9 chez|21.7 dort',milo:'7.6 poste|~|20.8 chez|21.5 dort',
 isaure:'3.8 poste|~|21.0 chez|21.8 dort',aubin:'7.7 poste|~|18.1 visite|18.7 poste|21.3 veille|3.1 dort',basile:'4.0 poste|~|20.9 chez|21.6 dort',
 perrine:'1.5 poste|~|14.8 chez|16.2 poste|20.8 chez|21.1 dort',colas:'2.7 poste|~|17.0 visite|17.5 poste|20.8 chez|21.3 dort',thibaud:'7.7 poste|~|21.4 veille|3.0 dort',martin:'2.2 poste|~|20.8 chez|21.1 dort',
 mahaut:'4.6 poste|~|21.0 chez|22.0 dort',florimond:'9.8 poste|4.0 dort',ysee:'9.4 poste|21.2 veille|4.0 dort',tibere:'9.5 poste|22.3 chez|23.7 dort',
 nine:'3.3 poste|~|20.9 chez|21.6 dort',bertrande:'2.5 poste|~|20.8 chez|21.2 dort',anselme:'7.7 poste|~|21.0 chez|22.4 dort',clarisse:'7.4 poste|~|21.3 chez|23.0 dort',lison:'7.7 poste|~|20.8 chez|21.4 dort',
 garde1:'2.9 poste|~|20.9 chez|21.3 dort',garde2:'11.2 poste|20.2 veille|5.2 dort',safiya:'6.8 poste|~|21.4 chez|23.2 dort',goulven:'8.6 poste|~|4.4 dort',
 rozenn:'3.0 poste|~|20.8 chez|21.5 dort',yann:'7.7 poste|~|2.9 dort',maelle:'8.6 poste|~|3.3 dort',brune:'7.6 poste|~|1.4 dort',
 pernelle:'8.0 chez|11.0 poste|22.2 chez|23.3 dort',guilhem:'8.9 poste|~|3.2 dort'}
const tablees7='goulven garin jehanne milo rozenn yann colas martin thibaud safiya nine bertrande garde1 odile aldric maelle brune anselme clarisse lison guilhem isaure basile mahaut aubin perrine'.split(' ')
for(const k in emplois)emplois[k]=emplois[k].split('|').flatMap(s=>{const [h,f]=s.split(' '),r=11.5+2.22*tablees7.indexOf(k)/(tablees7.length-1);return s==='~'?[[r,'chez',1],[r+.5,'poste',1]]:[[+h,f]]})
const allures7={odile:[1.2,.28,.9],aldric:[1.15,.36,.6],garin:[1.05,.38,1.9],jehanne:[1.25,.3,1.3],isaure:[.95,.24,.3],aubin:[1.35,.46,.5],basile:[1.3,.22,1.5],perrine:[1.2,.27,1.6],colas:[1.15,.36,1.3],thibaud:[1.0,.3,2.0],martin:[1.3,.44,1.1],mahaut:[1.15,.32,1.4],florimond:[1.2,.4,1.6],ysee:[1.0,.38,.4],tibere:[.8,.24,.8],nine:[1.35,.28,1.4],bertrande:[1.05,.34,.7],anselme:[.72,.22,1.4],clarisse:[1.3,.38,.3],guilhem:[1.0,.3,2.2],garde1:[1.25,.4,.2],garde2:[.85,.3,2.1],goulven:[.95,.32,2.0],rozenn:[1.25,.34,1.8],maelle:[1.2,.4,2.4],yann:[1.15,.38,1.6],brune:[1.35,.42,.5],pernelle:[1.2,.36,1.0],safiya:[1.1,.3,1.0]}
const amis7={odile:['basile','aubin'],aldric:['colas','mahaut'],jehanne:['garin','perrine'],isaure:['perrine','garin'],aubin:['basile','isaure'],basile:['odile','aubin'],perrine:['garin','jehanne','isaure'],colas:['jehanne','aldric'],thibaud:['mahaut'],mahaut:['thibaud','aldric'],rozenn:['safiya','maelle'],safiya:['rozenn','maelle'],maelle:['rozenn','safiya'],clarisse:['brune','martin'],martin:['brune'],brune:['clarisse','martin']}
const pretextes={odile:['Plus de fil violet. Une minute.','J’ai laissé le fer au feu !'],aldric:['Je rentre vérifier une couleur.','Rouge ou vert ? Je rentre demander.'],garin:['Hm. Soupe.','Oublié mon gant.'],jehanne:['Mon four ! Mon four !','Je reviens. Ne touchez à rien.'],isaure:['Je vais border les petits.','Ils ont besoin de moi, là-haut.'],aubin:['Avis à tous : je rentre boire un miel !','Le héraut se retire !'],basile:['C’est l’heure du ver.','L’œuf ! J’ai oublié l’œuf !'],colas:['J’ai une soupe sur le feu.','Gardez mes choux !'],thibaud:['Je rentre retourner le vieux.','Une petite faim. Une moyenne.'],martin:['Je reviens, Farine !','Oublié la brosse.'],mahaut:['A… atchoum ! Un mouchoir !','Je rentre arroser.'],rozenn:['Ma marmite !','Je reviens, surveillez-les !'],safiya:['Je rentre goûter un mélange.','Une minute. Le safran attend.'],maelle:['Je rentre à bord.','Trop de terre, d’un coup.'],brune:['Pause. Une seule.','Gardez votre garde.'],clarisse:['Mi-temps !','Pause réglementaire.'],nine:['J’ai un secret sur le feu.'],bertrande:['Deux seaux pour la maison.'],anselme:['Je rentre faire une sieste. Deux.'],milo:['Maman appelle !'],lison:['Je vais voir si Moustique est rentré !'],guilhem:['Je rentre réparer l’échelle. Et la cuillère.'],ysee:['Ma marmite ! Depuis hier !'],florimond:['Une rime ! Vite, du papier !'],garde1:['Relève. Trois cent dix pas.'],garde2:['Je vais voir si la soupe va bien.'],goulven:['J’ai faim. Le poisson attendra.'],yann:['Je rentre. Maman a crié.']}
const personne=id=>folk.find(n=>n.id===id)
function segment7(n,h){const L=emplois[n.id];if(!L)return null;const x=(n.graine%1-.5)*.24;let best=null,gap=99;for(const s of L){const e=(h+(s[2]?0:x)-s[0]+48)%24;if(e<gap){gap=e;best=s}}return {quoi:best[1],depuis:gap}}
const auLogis7=s=>s==='chez'||s==='dort',enVille7=n=>!n.absent&&n.x>-60
const dehors7=h=>folk.filter(n=>h===undefined?enVille7(n):(n.poste7||n).x>-60&&!auLogis7(segment7(n,h)?.quoi)).length
function issue7(n){
 if(n.issue)return n.issue;const p=n.poste7,o={saut:null,rail:[]}
 if(n.id==='goulven'){o.rail=[[47.4,76],[36,76],[33.4,75.6]];return n.issue=o}
 if(!n.fixe0){return n.issue=o}
 const C=champ(0,60);let best=null;const shop=['odile','isaure','aubin','basile'].includes(n.id)
 for(let r=shop?2.6:.5;r<5&&!best;r+=.15)for(let i=0;i<40;i++){const v=i*tau/40,x=p.x+r*sin(v),z=p.z+r*cos(v),q=caseDe(x,z);if(q>=0&&plan.libre[q]&&C&&C[q]<65535&&plan.large[q]>1){const e=shop?-hypot(x,z-square.z)*.3+r:r;if(!best||e<best[0])best=[e,...centre(q)]}}
 if(best&&hypot(best[1]-p.x,best[2]-p.z)>.75)o.saut=[best[1],best[2]];return n.issue=o
}
function seuil7(F){
 if(F.pas!==undefined)return F.pas;const C=champ(0,60);let best=null;for(const [u,z] of [[.3,F.ou[0]==='descente'?-1.75:-1.25],[0,-1.1]]){const o=F.at(F.u+u,z);for(let r=0;r<2.6;r+=.12)for(let i=0;i<(r?24:1);i++){const x=o.x+r*sin(i*tau/24),y=o.z+r*cos(i*tau/24),q=caseDe(x,y);if(q>=0&&plan.libre[q]&&C&&C[q]<65535&&(!best||r<best[0]))best=[r,...centre(q)]}if(best&&best[0]<.3)break}
 return F.pas=best?[best[1],best[2]]:null
}
const fondu7=(n,d,X,Z)=>{
 const e=n.jour;e.f=(e.f||0)+d;if(e.f<.42){n.voile=max(0,1-e.f/.32);n.reel=0;return false}
 if(!e.pose){if(!placeLibre(X,Z,n.r,n)){e.f=.42;n.voile=0;e.att=(e.att||0)+d;if(e.att<6)return false}n.x=X;n.z=Z;n.haut=0;e.pose=true;e.att=0}
 n.voile=min(1,(e.f-.42)/.32);if(e.f<.8)return false;e.f=0;e.pose=false;n.voile=1;return true
}
const file7=(n,pts,v,d)=>{
 const e=n.jour,p=pts[e.i||0];if(!p)return true;const L=hypot(p[0]-n.x,p[1]-n.z);if(L<.08){e.i=(e.i||0)+1;return e.i>=pts.length}
 const s=min(L,v*d),x=n.x+(p[0]-n.x)/L*s,z=n.z+(p[1]-n.z)/L*s;tourneVers(n,atan2(n.x-p[0],n.z-p[1]),d,7);if(chevauche(x+(p[0]-n.x)/L*.3,z+(p[1]-n.z)/L*.3,n.r,disques)){n.reel=0;return false}n.x=x;n.z=z;n.reel=v;n.action='marche';return false
}
const quitte7=(n,motif)=>{
 const e=n.jour;if(n.lieu?.pris===n)n.lieu.pris=null;Object.assign(n,{but:null,cible:null,phaseBut:null,lieu:null,glisse:null,assis:false,siege:0,fixe:false,vx:0,vz:0,bute:0,coup:undefined});Object.assign(e,{etat:'part',i:0,f:0,pose:false,motif,bloque:0})
 if(n.close<13&&silence<=0){const L=pretextes[n.id];if(motif!=='heure'||rand()<.5)if(L&&dire(n,motif==='heure'?auHasard(['Bonne soirée !','À demain !','Je rentre.',...L]):auHasard(L),2.4))silence=3}
}
const arrive7=(n,k)=>{const F=foyers[k],o=F?F.at(F.u,-.1):null;if(o){n.x=o.x;n.z=o.z}n.haut=0;n.absent=true;n.voile=0;n.reel=0;n.fixe=false;Object.assign(n.jour,{etat:'chez',reste:n.jour.motif==='heure'?20:entre2(40,85),motif:null,t:0,i:0,f:0,pose:false});if(F&&rand()<.4)F.accueil=t}
const auPoste7=n=>{const p=n.poste7;Object.assign(n,{x:p.x,z:p.z,h:p.h,haut:p.haut,fixe:n.fixe0,siege:p.siege,assis:p.assis,absent:false,voile:1,reel:0,but:null,cible:null,phaseBut:null,action:'repos',fin:0,coup:undefined});Object.assign(n.jour,{etat:'poste',pause:entre2(380,900),i:0,f:0,pose:false,dort:false})}
function cale7(tous){
 if(!journees.on||!plan.libre)return;const h=heureVille();let partants=0
 for(const n of folk){if(n.jour?.dedans)continue;const s=segment7(n,h);if(!n.jour){n.jour={etat:'poste',pause:entre2(60,700)};n.poste7={x:n.x,z:n.z,h:n.turn??n.h,haut:n.haut||0,siege:n.siege,assis:n.assis};n.fixe0=n.fixe;if(allures7[n.id]&&!n.vie.pas)n.vie={...n.vie,pas:allures7[n.id]};else if(allures7[n.id])n.vie={...n.vie,pas:allures7[n.id]};n.vie0=n.vie}
  if(!s||!foyerDe(n.id))continue;const e=n.jour;if(e.etat!=='poste'&&!tous)continue
  const juste=s.depuis<.45&&partants<5&&n.x>-60;if(auLogis7(s.quoi)&&!juste){e.motif='heure';if(n.x>-60)arrive7(n,foyerDe(n.id));else{n.absent=true;e.etat='chez'}e.dort=s.quoi==='dort'}
  else{if(auLogis7(s.quoi)){partants++;e.retard=2+rand()*22}if(e.etat!=='poste'||n.absent&&!n.dedans){if(n.guet)veille7(n,false);auPoste7(n)}if(s.quoi==='veille'){if(!n.guet)flaneur7(n)}else veille7(n,false)}}
}
const rondes7={garde2:{pas:[.85,.3,2.1],lampe:true,tour:[['fontaine','contemple',7],['horloge','contemple',9],['banc','sasseoir',12],['tilleul','etire',5],['tableau','lit',6],['rue','cherche',6]]},
 ysee:{tour:[['horloge','regardeHaut',14],['tilleul','regardeHaut',12],['banc','sasseoir',14],['fontaine','regardeHaut',12],['tableau','lit',7]]},thibaud:{tour:[['banc','sasseoir',24],['terrasse','etire',6],['fontaine','contemple',10],['banc','sasseoir',18]]},
 aubin:{tour:[['fontaine','contemple',9],['terrasse','etire',5],['banc','sasseoir',18],['tilleul','contemple',8],['marche','regardeHaut',7]]}}
function veille7(n,oui){if(!!n.guet===oui)return;const o=rondes7[n.id]||rondes7.garde2;n.guet=oui;if(oui){n.vie={...n.vie0,...o,forge:null};n.fixe=false;n.haut=0;n.assis=false;n.siege=0;n.etape=0}else{n.vie=n.vie0;n.fixe=n.fixe0}n.but=null;n.phaseBut=null;if(o.lampe)lanterne7(n,oui)}
function flaneur7(n){veille7(n,true);if(!lieux)return;const L=n.vie.tour.flatMap(q=>q[1]==='sasseoir'?lieux[q[0]].map(p=>p[4]):lieux[q[0]]).filter(p=>placeLibre(p[0],p[1],n.r+.1,n)&&!folk.some(m=>m!==n&&!m.absent&&hypot(m.x-p[0],m.z-p[1])<1.2));if(L.length){const p=auHasard(L);n.x=p[0];n.z=p[1];n.h=p[2]??n.h}}
function lanterne7(n,oui){
 if(oui&&!n.lampe7&&layered){const M=new Mason();M.lathe(0,.09,0,[[.05,0],[.042,.02],[.012,.05],[.02,.065]],iron,0,8);M.lathe(0,-.07,0,[[.05,-.012],[.052,0],[.04,.004]],iron,0,8);M.lathe(0,-.065,0,[[.036,0],[.042,.08],[.036,.155]],0xffcf7a,0,8,{glow:-1.9});for(let i=0;i<4;i++){const v=i*PI/2;M.box(.043*sin(v),.012,.043*cos(v),.007,.16,.007,iron)}n.lampe7=M.build(n.g,{cast:false,receive:false});n.lampe7.position.set(-.33,.5,-.12)}
 if(n.lampe7)n.lampe7.visible=oui
}
const comptoir7=k=>doors.find(q=>q.id===k&&!q.inside),couvert7=n=>n.guet||n.haut>0||n.poste7.haut>0||n.x<-60||['garde1','garde2','goulven'].includes(n.id)||etalages.some(q=>q[3]===n.id)
function vieDuJour(n,d){
 const e=n.jour;if(!e||!emplois[n.id])return false;if(e.dedans){vieDedans(n,d);return true}
 const k=foyerDe(n.id),s=segment7(n,journees.h),v=n.vie.pas?.[0]||1.1,F=foyers[k]
 if(e.etat==='poste'){
  if(n.dedans||n.glisse||n.cause||n.phaseBut==='assis')return false
  if((s.quoi==='veille')!==!!n.guet){if(n.guet){veille7(n,false);quitte7(n,'heure');e.saute=true;return true}if(n.fixe0){quitte7(n,'veille');return true}veille7(n,true)}
  e.retard=max(0,(e.retard||0)-d);if(e.retard>0)return false
  if(auLogis7(s.quoi)){quitte7(n,'heure');return true}
  if(journees.pluie&&!couvert7(n)){quitte7(n,'pluie');return true}
  if(s.quoi==='visite'&&!e.vu){e.vu=true;quitte7(n,'visite');return true}if(s.quoi!=='visite')e.vu=false
  if(n.guet||n.vie.jeu)return false;e.pause-=d;if(e.pause<=0){e.pause=entre2(380,900);if(journees.sorties<3&&!(n.close<2.6)){const v=amis7[n.id]&&rand()<.45;if(v||dehors7()>(journees.h>8&&journees.h<20.5?23:10)){quitte7(n,v?'visite':'envie');return true}}}
  return false
 }
 if(['part','va','seuil','revient','visite','rentre','sort'].includes(e.etat))journees.compte++
 if(e.etat==='part'){
  const o=issue7(n);if(o.saut&&!e.saute){n.action='repos';if(!fondu7(n,d,...o.saut))return true;e.saute=true}
  if(o.rail.length&&!file7(n,o.rail,v,d))return true
  e.saute=false;e.i=0;n.haut=0;n.cible=null;if(e.motif==='veille'){auPosteLibre7(n);veille7(n,true);return true}e.etat=e.motif==='visite'?'visite':'va';return true
 }
 if(e.etat==='visite'){
  const m=e.ami||(e.ami=personne(auHasard((amis7[n.id]||[]).filter(q=>{const m=personne(q);return m&&!m.absent&&m.jour?.etat==='poste'&&!m.cause}))||''));if(!m||m.absent){e.ami=null;e.etat='revient';return true}
  if(!e.pres){let best=null;for(let r=.95;r<2.7;r+=.2)for(let i=0;i<24;i++){const x=m.x+r*sin(i*tau/24),z=m.z+r*cos(i*tau/24),q=caseDe(x,z);if(q>=0&&plan.libre[q]&&(!best||r+hypot(x-n.x,z-n.z)*.02<best[0]))best=[r+hypot(x-n.x,z-n.z)*.02,...centre(q)]}if(!best){e.ami=null;e.etat='revient';return true}e.pres=[best[1],best[2]]}
  n.action='marche';avance7(n,d);if(marche(n,...e.pres,v,d,.3)||hypot(n.x-m.x,n.z-m.z)<2.2&&n.bute>.8){n.reel=0;if(!m.cause&&!n.cause&&!speech&&hypot(m.x-n.x,m.z-n.z)<3.3)bavardage(n,m);Object.assign(e,{ami:null,pres:null,etat:'revient'})}return true
 }
 if(e.etat==='va'){
  if(!F){
   const p=comptoir7(k);if(!p){e.etat='chez';n.absent=true;return true}n.action='marche';avance7(n,d);if(marche(n,p.x,p.z,v,d,.4)||hypot(n.x-p.x,n.z-p.z)<.95&&n.bute>.7){n.reel=0;e.etat='fond';e.t=0}return true}
  const p=seuil7(F);if(!p){arrive7(n,k);return true}n.action='marche';avance7(n,d);if(marche(n,...p,v,d,.22)||hypot(n.x-p[0],n.z-p[1])<.75&&n.bute>.7){n.reel=0;e.etat='seuil';e.t=0}return true
 }
 if(e.etat==='fond'){e.t+=d;n.reel=0;n.action='repos';n.voile=1-clamp(e.t/.6);if(e.t>.65){n.absent=true;e.etat='chez';e.reste=e.motif==='heure'?0:entre2(25,70)}return true}
 if(e.etat==='seuil'){
  e.t+=d;ouvrePorte(k,.5);const o=F.at(F.u,-.12);tourneVers(n,F.ry+PI,d,7);if(e.t<.55){n.reel=0;e.x=n.x;e.z=n.z;n.action='repos';return true}
  const u=clamp((e.t-.55)/1.0),x=mix(e.x,o.x,u),z=mix(e.z,o.z,u);if(u<.35&&chevauche(x,z,n.r*.7,disques)){e.t-=d;n.reel=0;return true}n.x=x;n.z=z;n.reel=1.0;n.action='marche';n.voile=1-clamp((u-.5)/.45);if(u>=1)arrive7(n,k);return true
 }
 if(e.etat==='chez'){
  n.absent=true;e.reste-=d;e.dort=s.quoi==='dort';if(auLogis7(s.quoi)||e.reste>0||journees.pluie&&e.motif==='pluie')return true
  if(n.x<-60){auPoste7(n);return true}
  if(!F){const p=comptoir7(k);if(!p||!placeLibre(p.x,p.z,n.r,n)){auPoste7(n);return true}Object.assign(n,{x:p.x,z:p.z,absent:false,voile:0,fixe:false,cible:null});e.etat='revient';return true}
  const p=seuil7(F);if(!p){auPoste7(n);return true}
  if(F.sort&&F.sort!==n&&F.sort.jour.etat==='sort'||!placeLibre(p[0],p[1],n.r,n)||hypot(here.x-p[0],here.z-p[1])<1.3)return true
  F.sort=n;const o=F.at(F.u,-.12);n.x=o.x;n.z=o.z;n.h=F.ry;n.absent=false;n.voile=0;n.fixe=false;e.etat='sort';e.t=0;return true
 }
 if(e.etat==='sort'){
  e.t+=d;ouvrePorte(k,.5);const p=seuil7(F),o=F.at(F.u,-.12),u=clamp((e.t-.5)/1.1);if(u>.25&&u<1&&(chevauche(mix(o.x,p[0],u),mix(o.z,p[1],u),n.r,disques)||folk.some(q=>q!==n&&!q.absent&&hypot(q.x-p[0],q.z-p[1])<q.r+n.r))){e.t-=d;n.reel=0;n.action='repos';e.b=(e.b||0)+d;if(e.b>7){e.b=0;n.absent=true;e.etat='chez';e.reste=4}return true}
  n.voile=clamp((e.t-.35)/.4);tourneVers(n,F.ry,d,7);n.x=mix(o.x,p[0],u);n.z=mix(o.z,p[1],u);n.reel=u>0&&u<1?1:0;n.action='marche';if(u>=1){n.voile=1;e.etat='revient';e.b=0;n.cible=null;n.wave=n.close<7?1.4:0;if(n.close<9&&rand()<.6)dire(n,mot(n,lens.night>.6?'nuit':lens.dusk>.6?'soir':'salut'))}return true
 }
 if(e.etat==='revient'){
  if(auLogis7(s.quoi)&&e.motif!=='heure'){e.motif='heure';e.etat='va';return true}
  if(!n.fixe0&&!n.poste7.assis){auPosteLibre7(n);return false}
  const o=issue7(n),q=o.rail.length?o.rail.at(-1):o.saut||[n.poste7.x,n.poste7.z];n.action='marche';avance7(n,d);if(marche(n,...q,v,d,.2)||hypot(n.x-q[0],n.z-q[1])<.8&&n.bute>.8){e.etat='rentre';e.i=0;e.f=0;e.pose=false}return true
 }
 if(e.etat==='rentre'){
  const o=issue7(n),p=n.poste7;if(o.rail.length){if(!file7(n,[...o.rail].reverse().concat([[p.x,p.z]]),v,d))return true;auPoste7(n);return true}
  if(o.saut){e.f+=d;n.reel=0;if(e.f<.42)n.voile=max(0,1-e.f/.32);else{if(!e.pose){e.pose=true;Object.assign(n,{x:p.x,z:p.z,h:p.h,haut:p.haut})}n.voile=min(1,(e.f-.42)/.32)}if(e.f>.8)auPoste7(n);return true}
  if(file7(n,[[p.x,p.z]],v,d))auPoste7(n);return true
 }
 return false
}
const auPosteLibre7=n=>{Object.assign(n,{fixe:false,but:null,cible:null,phaseBut:null,voile:1,absent:false});Object.assign(n.jour,{etat:'poste',pause:entre2(380,900),i:0,f:0,dort:false})}
function avance7(n,d){const e=n.jour;if(n.bute>1.4)e.bloque=(e.bloque||0)+d;else e.bloque=max(0,(e.bloque||0)-d*.5);n.r=e.bloque>.8?.22:rayonDe(n);if(e.bloque>5){e.bloque=0;n.bute=0;const F=e.etat==='va'&&foyers[foyerDe(n.id)],q=F?seuil7(F):null,c=cap(n,...(q||[n.x,n.z]));for(const [x,z] of [c,q||c])if(placeLibre(x,z,.3,n)){n.x=x;n.z=z;n.voile=0;break}}else if(n.voile<1)n.voile=min(1,n.voile+d*2.5)}
let attable7=0
function minute7(d){
 if(journees.humeur!==mood){journees.humeur=mood;journees.derive=0}journees.derive+=d;journees.h=heureVille();journees.sorties=journees.compte||0;journees.compte=0
 if(!folk[0]?.jour)cale7(true);animePortes(d);veilleSalle(d)
 if((attable7-=d)<0){attable7=2;for(const n of folk){const e=n.jour;if(!e||n.x>-60||e.dedans||roomNow||!foyers[foyerDe(n.id)])continue;const s=segment7(n,journees.h);if(auLogis7(s.quoi)){if(e.etat==='poste'){e.etat='chez';n.absent=true}e.dort=s.quoi==='dort'}else if(e.etat==='chez')auPoste7(n)}}
}
listeners.push((name,e)=>{if(name==='town'&&e?.open&&journees.on)cale7(true)})
const presents7=k=>(foyers[k]?.gens||[]).map(personne).filter(n=>n?.jour?.etat==='chez'),eveilles7=k=>presents7(k).some(n=>!n.jour.dort)
const couche7=(n,L)=>{const r=chez7.salle;n.couche={y:L[3]};n.assis=false;n.siege=0;n.x=r.x+L[0];n.z=r.z+L[1];n.h=L[2];n.action='dort'}
function grille7(r){
 if(r.grille)return r.grille;const pas=.2,nx=Math.ceil(r.w/pas),nz=Math.ceil(r.d/pas),L=new Uint8Array(nx*nz),S=chez7.solides.filter(s=>!folk.some(m=>m.jour?.solide===s)),xz=k=>[r.x0+(k%nx+.5)*pas,r.z0+(floor(k/nx)+.5)*pas]
 for(let k=0;k<L.length;k++){const [x,z]=xz(k);if(x>r.x0+.3&&x<r.x1-.3&&z>r.z0+.3&&z<r.z1-.3&&!S.some(s=>horsDe(s,{x,z},.24)))L[k]=1}
 return r.grille={L,nx,xz,en:(x,z)=>clamp(floor((x-r.x0)/pas),0,nx-1)+nx*clamp(floor((z-r.z0)/pas),0,nz-1)}
}
function detour7(x0,z0,x1,z1){
 const {L,nx,xz,en}=grille7(chez7.salle),pres=(x,z)=>{let k=en(x,z),b=k,D=9;if(L[k])return k;for(let i=0;i<L.length;i++)if(L[i]){const p=xz(i),q=hypot(p[0]-x,p[1]-z);if(q<D){D=q;b=i}}return b},s=pres(x0,z0),g=pres(x1,z1),C=new Float32Array(L.length).fill(1e9),de=new Int32Array(L.length).fill(-1),file=[g];C[g]=0
 while(file.length){let m=0;for(let i=1;i<file.length;i++)if(C[file[i]]<C[file[m]])m=i;const k=file.splice(m,1)[0];if(k===s)break;for(const [d,c] of [[1,1],[-1,1],[nx,1],[-nx,1],[nx+1,1.42],[nx-1,1.42],[1-nx,1.42],[-nx-1,1.42]]){const q=k+d;if(!L[q]||c>1&&!(L[k+(d>0?nx:-nx)]&&L[q-(d>0?nx:-nx)])||C[k]+c>=C[q])continue;C[q]=C[k]+c;de[q]=k;if(!file.includes(q))file.push(q)}}
 const P=[];for(let k=s;k>=0&&k!==g&&P.length<200;k=de[k])P.push(xz(k));if(s!==g&&de[s]<0)return [[x1,z1]];P.push(xz(g),[x1,z1]);
 const vu=(p,q)=>{const n=Math.ceil(hypot(q[0]-p[0],q[1]-p[1])/.1);for(let i=0;i<=n;i++)if(!L[en(mix(p[0],q[0],i/n),mix(p[1],q[1],i/n))])return false;return true},R=[];let i=0;while(i<P.length-1){let j=P.length-2;while(j>i+1&&!vu(P[i],P[j]))j--;R.push(P[j=max(j,i+1)]);i=j}return R.length?R:[[x1,z1]]
}
function abord7(p){const r=chez7.salle,{L,en}=grille7(r),s=sin(p[2]),c=cos(p[2]),x=r.x+p[0],z=r.z+p[1];for(const [u,w] of [[0,.58],[.56,0],[-.56,0],[.5,.4],[-.5,.4],[0,-.6]]){const X=x+u*c-w*s,Z=z-u*s-w*c;if(L[en(X,Z)])return [X,Z]}return [x,z]}
function place7(n,i,vite){const r=chez7.salle,L=interieurs7[r.foyer].places[n.id],p=L[i%L.length],e=n.jour,x=r.x+p[0],z=r.z+p[1];e.rang=i%L.length;e.p=p;e.pose9=null;if(vite){n.x=x;n.z=z;n.h=p[2];pose7(n);return}e.va=p[4]?abord7(p):[x,z];e.route=detour7(n.x,n.z,...e.va)}
const pose7=n=>{const p=n.jour.p;n.jour.va=null;n.action=p[3];n.T0=n.T;n.fin=entre2(9,19);n.siege=p[4]||0;n.pieds=p[5]||0;n.assis=!!p[4];if(n.assis)n.P.assis=1}
const glisse7=(n,debout)=>{const r=chez7.salle,e=n.jour,p=e.p,s=[r.x+p[0],r.z+p[1]],b=debout?abord7(p):[n.x,n.z];e.pose9={de:debout?s:b,a:debout?b:s,t:0,debout};n.siege=p[4];n.pieds=p[5]||0}
function dedans7(n){const e=n.jour;e.hors={x:n.x,z:n.z,h:n.h,haut:n.haut,absent:n.absent};Object.assign(n,{absent:false,voile:1,haut:0,fixe:true,assis:false,siege:0,pieds:0,couche:null,vx:0,vz:0,reel:0,cause:null,but:null,wave:0});e.dedans=true;e.solide={x:0,z:0,r:.34,tall:false};solids.push(e.solide);chez7.solides.push(e.solide)}
function installe7(k){
 const r=chez7.salle,la=presents7(k);r.arrive=null;for(const n of la){dedans7(n);if(n.jour.dort&&!chez7.reveil){const L=interieurs7[k].lits?.[n.id];if(L){couche7(n,L);r.dormeurs.push(n);bonnet7(n,L);continue}}place7(n,0,true)}chez7.reveil=false
 if(!la.length){const n=foyers[k].gens.map(personne).filter(n=>n?.jour&&!n.dedans).sort((p,q)=>p.close-q.close)[0];if(n)r.arrive={n,t:3.2}}
 for(const n of la)n.jour.solide&&Object.assign(n.jour.solide,{x:n.x,z:n.z})
}
function range7(){for(const n of folk){const e=n.jour;if(!e?.dedans)continue;const o=e.hors;e.dedans=false;e.solide=null;Object.assign(n,{couche:null,assis:false,siege:0,h:o.h,reel:0,cause:null});if(o.x<-60){n.x=o.x;n.z=o.z;n.haut=o.haut;n.fixe=true;n.siege=n.poste7.siege;n.assis=n.poste7.assis;n.h=n.poste7.h;n.absent=!!o.absent;if(!o.absent){e.etat='poste'}}else{e.motif='envie';const p=e.etat;arrive7(n,foyerDe(n.id));e.reste=6+rand()*10}}}
function vieDedans(n,d){
 const r=chez7.salle,e=n.jour;if(!r)return;n.r=.34
 if(n.couche){if(n.close<1.6&&!e.reveil&&(n.cd.reveil||0)<t){n.cd.reveil=t+9;dire(n,auHasard(['Zzz…','Hm… cinq minutes…','…pas les moutons…','Rrrr…']),1.8)}return}
 const suit=()=>{if(e.solide){e.solide.x=n.x;e.solide.z=n.z;rangs.n=-1}}
 if(e.pose9){const g=e.pose9;if(!g.t&&!g.debout&&abs(angleDiff(e.p[2],n.h))>.5&&(g.tour=(g.tour||0)+d)<.7){n.reel=0;n.action='repos';tourneVers(n,e.p[2],d,6);return}g.t=min(1,g.t+d/.75);const k=ease(g.t);n.x=mix(g.de[0],g.a[0],k);n.z=mix(g.de[1],g.a[1],k);n.assis=g.debout?g.t<.45:g.t>.35;n.reel=0;n.action=g.debout||!n.assis?'repos':e.p[3];tourneVers(n,e.p[2],d,7);suit();if(g.t>=1){e.pose9=null;if(g.debout){n.assis=false;place7(n,e.rang+1)}else pose7(n)}return}
 if(e.va){if(e.route?.length>1&&hypot(e.route[0][0]-n.x,e.route[0][1]-n.z)<.12)e.route.shift();const fin=!(e.route?.length>1),[x,z]=fin?e.va:e.route[0],L=hypot(x-n.x,z-n.z);if(fin&&L<.05){if(e.p[4]){e.va=null;glisse7(n,false)}else pose7(n);suit();return}n.assis=false;const s=min(L,.95*d),X=n.x+(x-n.x)/L*s,Z=n.z+(z-n.z)/L*s;tourneVers(n,atan2(n.x-x,n.z-z),d,7);if(hypot(here.x-X,here.z-Z)<.8){n.reel=0;n.action='repos';return}n.x=X;n.z=Z;n.reel=.95;n.action='marche';if(e.solide){e.solide.x=n.x;e.solide.z=n.z}return}
 if(!e.p){place7(n,0,true);return}
 n.reel=0;if(!n.assis)tourneVers(n,e.p[2],d,4);n.fin-=d;if(n.fin<=0){const L=interieurs7[r.foyer].places[n.id];n.fin=entre2(9,19);if(L.length>1&&!speech){if(n.assis)glisse7(n,true);else place7(n,e.rang+1)}}
}
function attente7(d){const r=chez7.salle,q=r?.arrive;if(!q||roomNow!==r||veiled)return;q.t-=d;if(q.t>0)return;const n=q.n;r.arrive=null;dedans7(n);n.x=r.x;n.z=r.z0+.25;n.h=PI;n.voile=1;n.jour.etat='chez';if(r.porte){r.porte.ang=1.6}n.wave=1.5;place7(n,0);dire(n,auHasard(['Oh ! De la visite !','Tiens ! Tu es là !','Fais comme chez toi !','On m’a dit que tu étais là.']),2.4,true)}
function bonnet7(n,L){const r=chez7.salle,M=new Mason(),c=n.mise?.spec?.trim??0xc52323;M.at(r.x+L[0],L[3]+.02,r.z+L[1],L[2],()=>M.at(0,.0,1.5,0,()=>{M.ball(0,.02,.06,.27,.26,.24,c,9,12,{cap:1.5,rx:1.35});tube5(M,[[0,.05,.22],[.12,.0,.38],[.26,-.1,.4]],u=>.12*(1-.85*u),c,9,7);M.ball(.28,-.12,.4,.05,.05,.05,0xffffff,9,7)}));
 const q=interieurs7[r.foyer].drap?.[n.id]??mixColor(c,0xffffff,.3);M.at(r.x+L[0],L[3],r.z+L[1],L[2],()=>{const H=.34,w=.44,P=(u,v)=>{const X=mix(-w,w,u),z=mix(-.18,1.02*(n.size||1),v),e=Math.pow(sin(PI*u),.55);return [X,-.1+H*e*(.72+.28*sin(PI*clamp(v*1.05))),z]};craft.cloth(M,P,{lanes:6,down:6,colors:[q,mixColor(q,0,.12)],sway:()=>0});M.box(0,H-.1,1.0*(n.size||1),w*1.7,.05,.16,0xfdf8ee,9)})
 const m=M.build(town,{cast:false});m.userData.q='chez';chez7.objets.push(m)}
metiers.dort=(Q,n,T)=>{Q.clin=1;mainG(Q,-.12,.72,-.2);mainD(Q,.12,.7,-.2);Q.bouche=.12+.12*sin(T*1.6);Q.urx=.02*sin(T*1.6);Q.trz=.1}
const reponses7={
 odile:['Entre, mais essuie ta cape.','On ne coud plus. On rêve de coudre.'],aldric:['Entre ! C’est vert, chez nous. Enfin, je crois.','Il est tard, même pour du velours.'],garin:['Hm. Entre.','Hm. Demain.'],jehanne:['Entre, et garde les mains dans les poches.','Le four dort. Moi aussi.'],milo:['Mot de passe ? … Allez, entre !','Je dors ! C’est vrai !'],
 isaure:['Entre sur la pointe des fers.','Chut. Ils viennent de s’endormir.'],aubin:['OYEZ ! Entre donc.','oyez… (il chuchote) …demain.'],basile:['Entre vite, le jaune s’échappe !','La chouette reçoit. Moi, je dors.'],mahaut:['Entre ! Attention à la glycine.','Les fleurs sont fermées. Moi aussi.'],florimond:['♪ Entre, entre, ô mon… ♪ zut, la rime.','Je compose. Enfin, je ronfle en mesure.'],
 ysee:['Entre, et marche où il n’y a pas de livre.','Il est tard ? Depuis quand ?'],tibere:['Entre. J’écrivais justement ton arrivée.','« … et l’on frappa de nouveau, le lendemain. » C’est déjà écrit.'],nine:['Entre vite, que je te raconte !','Demain ! Le secret sera encore meilleur.'],bertrande:['Entre, c’est mouillé.','Je dors. Vingt seaux, ça pèse.'],
 anselme:['Entre ! J’en étais au troisième assaut.','Rrr… troisième assaut… rrr…'],clarisse:['Entrée autorisée.','Hors-jeu. Reviens au matin.'],lison:['C’est qui ? C’est toi ! Entre !','Maman dit que je dors.'],colas:['Entre, il y a de la soupe. Trois, même.','La soupe dort.'],thibaud:['Entre ! Ça sent ? Dis-moi si ça sent.','Trop tard pour le fromage. Presque.'],martin:['Euh. Entre. Si tu veux.','Tu… demain ? Pardon.'],
 safiya:['Entre. Le thé n’attend que toi.','La nuit, je ne vends que du silence.'],goulven:['C’est ouvert. C’est toujours ouvert.','Le poisson dort. Fais pareil.'],rozenn:['Entre et assieds-toi, tu es maigre !','À cette heure ? Mange quelque chose et file.'],yann:['Entre. Baisse la tête. Ah non, ça c’est moi.','Je dors debout. Ou couché.'],maelle:['Permission de monter à bord.','Quart de nuit. Personne sur le pont.'],brune:['Entre. Dos droit.','La nuit aussi, c’est de l’entraînement.'],
 pernelle:['Pousse fort, la porte est neuve.','J’ai scié tard. Reviens.'],guilhem:['Entre, regarde, touche, achète !','Fermé. Sauf si tu achètes.'],garde1:['Identité ? … Bon. Entre.','Extinction des feux depuis six minutes.'],garde2:['Entre. À droite, c’est chez moi. Désolé.','Qui va là ? … Zzz.']}
const vueDePorte=F=>{const p=F.at(F.u,-.4),w=toWorld(p.x,p.z);return {yaw:gateAngle+F.ry+PI+(F.u>0?-.5:.5),zoom:4.9,pitch:.13,x:(w.x-a.x)*.5,z:(w.z-a.z)*.5,y:-.05}}
function frappe7(k){
 const F=foyers[k];if(!F||veiled||roomNow||speech)return;if(a.ride)dismount(a);const tard=journees.h>=22.75||journees.h<6.3
 for(let i=0;i<3;i++)later(()=>foley(250-15*i,120,.08,.17),i*165);a.salute=.55;tone(180,120,.05,'triangle',.05)
 const dit=(who,text,opts)=>{speak(who,text,opts);if(speech){speech.shot=vueDePorte(F);speech.face=gateAngle+F.ry+PI}},ouvre=()=>{const la=presents7(k),v=la.filter(n=>!n.jour.dort),ami=F.gens.some(id=>typeof amitie7==='function'&&amitie7(id)>=2),n=v[0]||la[0],R7=n&&reponses7[n.id]
  if(v.length){ouvrePorte(k,3);dit(n.name+', à la porte',tard&&!ami?'Tu as vu l’heure ? Bon. '+R7[0]:R7[0],[['Entrer',()=>entreChez(k)],['Plus tard',hush]]);return}
  if(la.length){dit(n.name+', de l’autre côté',R7[1],[['Juste un instant',()=>{chez7.reveil=true;for(const q of la)q.jour.dort=false;entreChez(k)}],['Entrer sans bruit',()=>entreChez(k)],['Dors bien',hush]]);return}
  const q=F.gens.map(personne).filter(n=>n&&!n.absent&&n.x>-60)[0];dit('Personne ne répond','La porte n’est jamais fermée, ici. On entre, et l’on attend.',[['Entrer',()=>entreChez(k)],...q?[['Aller voir '+q.name,()=>guideTo({name:q.name,reach:2.6,get x(){return q.x},get z(){return q.z}})]]:[],['Plus tard',hush]])}
 dit('Toc, toc, toc','…',[['Attendre',hush]]);if(vraiJeu)later(()=>{if(speech?.text==='…')ouvre()},720);else ouvre()
}
{const avant=findAction;findAction=()=>{avant();if(!nearDoor?.foyer)return;const n=folk.filter(n=>!n.absent&&n.close<1.7&&n.jour?.etat!=='seuil'&&n.jour?.etat!=='sort').sort((p,q)=>p.close-q.close)[0];if(n&&n.close<hypot(here.x-nearDoor.x,here.z-nearDoor.z)+.5){nearDoor=null;talkTo=n}}}
//@@ causeries.js
'use strict'
const causeries={on:true,patience:3},textes7={},paliers7=[0,3,8,15,24],liens7=['Une tête nouvelle','On se salue','On s’apprécie','De l’amitié','Presque de la famille']
const lire7=src=>{
 const o={accueil:[],echos:[],sujets:[]};let S=null,E=null
 for(let l of src.split('\n')){l=l.trim();if(!l)continue;const c=l[0],r=l.slice(1).trim(),cond=s=>{const m=s.match(/^\[([^\]]*)\]\s*/);return m?[m[1].split(' ').filter(Boolean),s.slice(m[0].length)]:[[],s]}
  if(c==='*'&&l[1]===' '){const [k,t]=cond(r);o.accueil.push({k,t})}
  else if(c==='~'){const m=r.match(/^(\w+)(?:\.(\w+))?\s+(.*)$/);if(m)o.echos.push({de:m[1],trait:m[2],t:m[3]})}
  else if(c==='='){const m=r.match(/^([^[]*)(?:\[([^\]]*)\])?/);S={nom:m[1].trim(),k:(m[2]||'').split(' ').filter(Boolean),e:[]};o.sujets.push(S);E=null}
  else if(c==='?'&&S){const [k,t]=cond(r);E={k,q:t,dit:[],r:[],su:null};S.e.push(E)}
  else if(c==='>'&&E){const i=r.indexOf('|'),g=(i<0?r:r.slice(0,i)).trim(),m=g.match(/^(.*?)((?:\s+(?:#\w+|\+))*)$/);E.r.push({q:m[1],trait:(m[2].match(/#(\w+)/)||[])[1],plus:/\+/.test(m[2]),t:i<0?'':r.slice(i+1).trim()})}
  else if(c==='!'&&E)E.su=r
  else if(c==='@'&&E){const i=r.indexOf(' ');E.dit.push({k:r.slice(0,i).split('&'),t:r.slice(i+1)})}
  else if(E)E.dit.push({k:[],t:l})}
 return o
}
const livres7={},livre7=id=>livres7[id]??=textes7[id]?lire7(textes7[id]):null
const HMAX=10,relit7=s=>{
 const o={g:{},duels:[]};if(!s||typeof s!=='object')return o
 if(Array.isArray(s.duels))o.duels=s.duels.slice(-6).map(v=>v?1:0)
 for(const [id,m] of Object.entries(s.g||{}).slice(0,60)){if(!/^\w{2,14}$/.test(id)||!m||typeof m!=='object')continue
  const n=v=>Number.isFinite(+v)?clamp(floor(+v),0,99999):0;o.g[id]={a:min(60,n(m.a)),n:n(m.n),j:n(m.j),c:n(m.c)&15,r:Array.isArray(m.r)?m.r.slice(0,14).map(v=>typeof v==='string'&&/^[0-3]{0,16}$/.test(v)?v:''):[],h:Array.isArray(m.h)?m.h.filter(e=>Array.isArray(e)&&e.length===4&&e.every(v=>Number.isInteger(v)&&v>=0&&v<1e5)).slice(-HMAX):[],o:n(m.o)}}
 return o},souvenirs7=relit7(keep.get('causeries',null))
const jour7=()=>floor((Date.now()-new Date().getTimezoneOffset()*6e4)/864e5),garde7=()=>keep.set('causeries',souvenirs7),memoire7=id=>souvenirs7.g[id]??={a:0,n:0,j:0,c:0,r:[],h:[],o:0}
const palier7=p=>{let k=0;for(let i=1;i<paliers7.length;i++)if(p>=paliers7[i])k=i;return k},amitie7=id=>palier7(souvenirs7.g[id]?.a||0)
function traits7(id){const B=livre7(id),m=souvenirs7.g[id],o=new Set();if(!B||!m)return o;B.sujets.forEach((S,i)=>[...m.r[i]||''].forEach((c,j)=>{const t=S.e[j]?.r[+c]?.trait;if(t)o.add(t)}));return o}
const moment7=()=>{const h=journees.h??heureVille();return h<5.5||h>=21.8?'nuit':h<10.5?'matin':h<18?'jour':'soir'}
function vrai7(k,n,m){
 if(k[0]==='!')return !vrai7(k.slice(1),n,m);const [a7,b7]=k.split(':'),D=souvenirs7.duels
 if(['matin','jour','soir','nuit'].includes(k))return moment7()===k;if(k==='chez')return !!n.jour?.dedans;if(k==='poste')return !n.jour?.dedans
 if(k==='gagne')return D.at(-1)===1&&m.o!==purse.duels;if(k==='perdu')return D.at(-1)===0&&m.o!==purse.duels;if(k==='serie')return D.length>=3&&D.slice(-3).every(v=>v)
 if(/^n\d$/.test(k))return palier7(m.a)>=+k[1];if(/^v\d+$/.test(k))return purse.wins>=+k.slice(1);if(k==='cheval')return !!a.ride;if(k==='compagnon')return purse.worn.compagnon!=='seul'
 if(a7==='porte')return Object.values(purse.worn).some(id=>souche12(id)===b7)||book.worn===b7;if(a7==='lu')return (souvenirs7.g[b7]?.h.length||0)>0;if(k==='rendu')return duty.done.some(q=>errands[q]?.from===n.id);if(k==='revoir')return m.n>1;if(k==='neuf')return m.n<=1
 if(k==='longtemps')return m.j>0&&jour7()-m.j>=3;if(k==='seul')return purse.worn.compagnon==='seul';return traits7(n.id).has(k)
}
const compagnon7=()=>{const w=wares.compagnon.items[purse.worn.compagnon];return purse.worn.compagnon==='seul'?'personne':w.name.split(',')[0]},prenom7=()=>firstNames[purse.name[0]]
const dore7=s=>s.replace(/\{(\w+)\}/g,(_,k)=>k==='nom'?prenom7():k==='titre'?knightName(purse.name):k==='victoires'?String(purse.wins):k==='compagnon'?compagnon7():k==='cape'?wares.cape.items[purse.worn.cape].name.toLowerCase():k==='heure'?floor(journees.h??12)+' h':'')
function accueil7(n,B,m){
 n.dits7??=new Set();const ok=o=>!n.dits7.has(o.t)&&o.k.every(k=>vrai7(k,n,m)),E=B.echos.filter(e=>!n.dits7.has(e.t)&&souvenirs7.g[e.de]?.h.length&&(!e.trait||traits7(e.de).has(e.trait)))
 let L=B.accueil.filter(ok);const fort=L.filter(o=>o.k.some(k=>['gagne','perdu','serie','longtemps','neuf','rendu'].includes(k)));let o=fort.length?auHasard(fort):E.length&&rand()<.6?auHasard(E):null
 if(!o&&!L.length){n.dits7=new Set([n.der7]);L=B.accueil.filter(ok)}if(!o)o=L.length&&rand()<.8?auHasard(L):{t:replique(n),k:[]};n.der7=o.t
 n.dits7.add(o.t);if(o.k?.some(k=>['gagne','perdu'].includes(k)))m.o=purse.duels;return dore7(o.t)
}
const etape7=(m,i)=>(m.r[i]||'').length
function sujets7(n,B,m){
 const L=[];B.sujets.forEach((S,i)=>{const e=S.e[etape7(m,i)];if(!e||n.vus7?.has(i)||!S.k.every(k=>vrai7(k,n,m))||!e.k.every(k=>vrai7(k,n,m)))return;L.push([etape7(m,i)/S.e.length+(m.h.at(-1)?.[0]===i?.4:0)+(S.k.includes('chez')?-.5:0),i,e])})
 return L.sort((p,q)=>p[0]-q[0]).slice(0,2)
}
const service7=n=>Object.keys(duty.open).some(k=>stepOf(k)?.talk===n.id)||Object.keys(errands).some(k=>errands[k].from===n.id&&!duty.done.includes(k)&&!duty.open[k])
const qui7=n=>n.name+', '+n.job
const gestes7=(e,s)=>{if(!e||typeof e.replaceChildren!=='function'||!/\*/.test(s))return e;e.replaceChildren(...s.split('*').map((m,i)=>i%2?make('i','geste7',m):m).filter(m=>m!==''));return e}
function dit7(n,texte,options){n.auJoueur=.01;speak(qui7(n),texte,options,n);cadre7(n);if(typeof document.createElement==='function'){gestes7($('#talkText'),texte);for(const b of $('#talkRow')?.children||[])gestes7(b,b.textContent||'')}babil7(n,texte)}
function menu7(n,texte){
 const B=livre7(n.id),m=memoire7(n.id),O=n.patience7>0?sujets7(n,B,m).map(([,i,e])=>[dore7(e.q),()=>ouvre7(n,i)]):[],k=Object.keys(duty.open).find(k=>errands[k].from===n.id)
 if(k)O.push(['Et ton service ?',()=>dit7(n,'Alors ? '+stepOf(k).hint+'.',[['J’y vais',hush],['Me guider',()=>guideTo(k)]])]);const p=peddle?.[n.id];if(p&&O.length<3)O.push([foods[p[0]].name+' · '+foods[p[0]].price,()=>serve(p[0],qui7(n),n)])
 dit7(n,texte,[...O,[n.patience7>0||!O.length?auHasard(['Bonne journée','À bientôt','Je file'])+(moment7()==='nuit'?' et bonne nuit':''):'À bientôt',()=>hush()]])
}
function ouvre7(n,i){
 const B=livre7(n.id),m=memoire7(n.id),S=B.sujets[i],j=etape7(m,i),e=S.e[j];(n.vus7??=new Set()).add(i);const v=e.dit.find(o=>o.k.length&&o.k.every(k=>vrai7(k,n,m)))||e.dit.find(o=>!o.k.length)||e.dit[0]
 dit7(n,dore7(v.t),e.r.map((r,q)=>[dore7(r.q),()=>repond7(n,i,j,q)]))
}
function repond7(n,i,j,q){
 const B=livre7(n.id),m=memoire7(n.id),e=B.sujets[i].e[j],r=e.r[q],avant=palier7(m.a);while(m.r.length<=i)m.r.push('');if(m.r[i].length===j){m.r[i]+=q;m.a=min(60,m.a+(r.plus?2:1));m.h.push([i,j,q,jour7()]);while(m.h.length>HMAX)m.h.shift()}
 n.patience7--;n.wave=0;const apres=palier7(m.a);if(r.plus)n.sourire=1.6;garde7();signal('causerie',{n,i,j,q})
 const suite=dore7(r.t||'Hm.'),fin=n.patience7<=0?'\n'+auHasard(conges7[n.id]||['Allez, j’ai de l’ouvrage.']):'';if(apres>avant){later(()=>{say(n.name+' · '+liens7[apres].toLowerCase(),2.6);tone(523,784,.18,'triangle',.05)},500);const c=promesse7(n,m,apres);if(c){dit7(n,suite,[['…',()=>dit7(n,c[0],c[1])]]);return}}
 menu7(n,suite+fin)
}
function promesse7(n,m,k){
 const F=foyers[foyerDe(n.id)],cadeau=cadeaux7[n.id];if(k===2&&!(m.c&1)){m.c|=1;garde7();if(F)return ['Passe donc à la maison, un de ces soirs. '+F.nom.replace('Chez ','C’est chez ')+(F.gens.length>1?'. Les autres ne mordent pas.':'. Frappe fort.'),[['Avec joie',hush],['Tu me montres où ?',()=>{const p=F.at(F.u,-1.2);guideTo({name:F.nom,x:p.x,z:p.z})}]]]}
 if(k===4&&!(m.c&2)&&cadeau){m.c|=2;garde7();return [cadeau[1],[['Merci, '+n.name.replace(/^(Dame|Maître|Sœur) /,''),()=>{coinSound?.();say(cadeau[0]+' · dans ton carnet',3)}]]]}return null
}
const conges7={},cadeaux7={}
{const avant=talk;talk=n=>{
 if(!causeries.on||!livre7(n.id)||service7(n)){avant(n);return}
 if(n.cause)finit(n.cause);const m=memoire7(n.id);if(!(t-(n.vu7??-99)<50)){m.n=min(9999,m.n+1);n.patience7=causeries.patience;n.vus7=new Set()}n.vu7=t;n.hop=.5;n.wave=.7
 const txt=accueil7(n,livre7(n.id),m);m.j=jour7();garde7();menu7(n,txt)}}
listeners.push((name,e)=>{if(name==='end'){souvenirs7.duels.push(e.win?1:0);while(souvenirs7.duels.length>6)souvenirs7.duels.shift();garde7()}})
const voix7={odile:[330,1.0,'triangle'],aldric:[190,.9],garin:[110,.7,'sine'],jehanne:[270,1.1],milo:[480,1.5],isaure:[290,.8,'sine'],aubin:[240,1.2,'sawtooth'],basile:[260,1.3],perrine:[340,1.35],aubry:[150,.6,'sine'],colas:[210,1.0],thibaud:[160,.9],martin:[230,.8,'sine'],mahaut:[360,1.1],florimond:[280,1.2],ysee:[300,1.1],tibere:[170,.7],nine:[380,1.5],bertrande:[220,.8],anselme:[150,.8],clarisse:[310,1.0],lison:[520,1.5],guilhem:[200,1.3],pernelle:[260,1.0],safiya:[290,1.0],goulven:[130,.7,'sine'],rozenn:[320,1.3],yann:[140,.8],maelle:[230,.9],brune:[210,.8],garde1:[260,1.0],garde2:[150,.65,'sine'],ondine:[300,1.1],groslouis:[95,.7,'sine'],sibylle:[250,.8,'sine']}
function babil7(n,texte){if(!vraiJeu)return;const [f,v,o='triangle']=voix7[n.id]||[240,1],N=min(11,3+floor(texte.length/11)),tour=n.tour7=(n.tour7||0)+1;for(let i=0;i<N;i++){const c=texte.charCodeAt((i*7)%texte.length);later(()=>{if(speech&&n.tour7===tour)tone(f*(.86+(c%9)*.035),f*(.8+(c%5)*.05),.055/v,o,o==='sawtooth'?.012:.028)},70+i*92/v)}}
const barre7=(x,z)=>{for(const s of pres(x,z))if(s.tall&&(s.c!==undefined?horsDe(s,{x,z},.1):s.r?hypot(x-s.x,z-s.z)<(s.view||s.r)+.1:abs(x-s.x)<s.w+.1&&abs(z-s.z)<s.d+.1))return true;return false}
{const avant=twoShot;twoShot=n=>{
 const r=avant(n),q=toWorld(n.g.position.x,n.g.position.z),dx=q.x-a.x,dz=q.z-a.z,L=hypot(dx,dz)||1,ux=dx/L,uz=dz/L,debout=camera.aspect<.8,D=clamp((n.fixe?2.6:3)+L*.6,3.3,4.6),part=debout?n.fixe?.96:.5:n.fixe?.66:.7,tete=(n.assis?1.3:1.78)*(n.size||1)*(n.hauteur||1);let best=r.shot.yaw,note=-9
 if(!roomNow&&!clearView(n.x,n.z,a.floor+1.5)){
  const D9=2.3,bas=!debout&&innerHeight<=520,c=debout?0:bas?.24:.36,y9=(n.haut||0)+1.01*(n.size||1)*(n.hauteur||1)-(n.assis?.35:0);
  for(const A of [.42,.26,.6,.1])for(const s of [1,-1]){const X=-ux*cos(A)+uz*s*sin(A),Z=-uz*cos(A)-ux*s*sin(A),E=D9*(debout?1.29:1),p=toTown(q.x+X*E,q.z+Z*E);let v=-abs(A-.4)*.3-(clearView(p.x,p.z,a.floor+1.7)?0:.6);for(let i=2;i<10;i++){const m=toTown(q.x+X*E*i/10,q.z+Z*E*i/10);if(barre7(m.x,m.z))v-=.15}if(v>note+.02){note=v;best=atan2(X,Z)}}
  return {face:r.face,shot:{yaw:best,zoom:D9,pitch:.06,libre:true,x:dx+cos(best)*c,z:dz-sin(best)*c,y:y9-(debout?.54:bas?.13:.18)-1.217}}
 }
 for(const A of n.fixe?[.52,.36,.68]:[.66,.84,.5,1.05])for(const s of [1,-1]){const h=atan2(-ux*cos(A)+uz*s*sin(A),-uz*cos(A)-ux*s*sin(A)),v=portee(h,.08,D,a.x+dx*part,a.floor+1.15,a.z+dz*part,12)/D-abs(A-.6)*.22;if(v>note+.02){note=v;best=h}}
 return {face:r.face,shot:{yaw:best,zoom:D,pitch:.08,x:dx*part,z:dz*part,y:clamp((tete-1.78)*.55,-.4,.1)-.06}}}}
let ligne7=null
function cadre7(n){
 const box=$('#talk');if(!box||typeof box.append!=='function'||typeof document.createElement!=='function')return;box.classList.add('causerie')
 if(!ligne7){ligne7=make('div','lien7');const p=make('span','coeurs7'),b=button('Carnet',()=>{const id=ligne7.dataset.id;hush();ouvreCarnet(id)},'carnet7');b.setAttribute('aria-label','Ouvrir le carnet des discussions');ligne7.append(p,b);$('#talkWho').after(ligne7)}
 const k=amitie7(n.id);ligne7.dataset.id=n.id;ligne7.hidden=!textes7[n.id];ligne7.firstChild.replaceChildren(sceaux7(k),liens7[k])
}
{const avant=speak;speak=(who,text,options=[],n=null)=>{const box=$('#talk');box?.classList?.remove?.('causerie');if(ligne7)ligne7.hidden=true;avant(who,text,options,n)}}
const sceaux7=k=>make('span','sceaux7','●'.repeat(k)+'○'.repeat(4-k)),lien9=(k,court)=>{const e=make('em','');e.append(sceaux7(k),...(court?[]:[liens7[k]]));return e}
let page7=null;const connus7=()=>Object.keys(souvenirs7.g).filter(id=>souvenirs7.g[id].n>0&&personne(id)&&textes7[id])
const ouvreCarnet=(id=null)=>{page7=id&&souvenirs7.g[id]?id:null;openSheet({id:'carnet',name:'Carnet des discussions',who:'Tes notes',tabs:['carnet'],say:'Ce qu’on t’a dit, ce que tu as répondu.',facing:angleDiff(a.h,gateAngle)})}
const lieu7=n=>{const e=n.jour?.etat;return e==='chez'?n.jour.dort?'Dort, chez '+(n.id==='lison'||n.id==='milo'?'ses parents':'soi'):'À la maison':e==='poste'?n.absent?'À la taverne':n.guet?'De garde, quelque part':'À son ouvrage':'En chemin'}
const photo7=id=>R.software||typeof HTMLCanvasElement!=='function'?make('i','meuble',personne(id).name[0]):still('habitant',id)
function su7(id){const B=livre7(id),m=souvenirs7.g[id],L=[];B.sujets.forEach((S,i)=>S.e.slice(0,etape7(m,i)).forEach(e=>{if(e.su)L.push(dore7(e.su))}));return L}
panes.carnet=(body,cta)=>{
 cta.hidden=true;body.className='pane carnet';const L=connus7()
 if(!page7){$('#sheetNote').textContent=L.length?L.length+' personne'+(L.length>1?'s':'')+' sur '+Object.keys(textes7).length+' dans ton carnet.':'Parle à quelqu’un : ses mots s’écriront ici.'
  body.replaceChildren(...L.sort((p,q)=>souvenirs7.g[q].a-souvenirs7.g[p].a).map(id=>{const n=personne(id),m=souvenirs7.g[id],k=amitie7(id),b=button('',()=>{page7=id;renderSheet();body.scrollTop=0},'fiche7');b.append(photo7(id),make('strong','',n.name),make('small','',n.job+' · '+lieu7(n).toLowerCase()),lien9(k,true));return b}));return}
 const id=page7,n=personne(id),m=souvenirs7.g[id],k=amitie7(id),B=livre7(id),S=su7(id),F=foyers[foyerDe(id)],t0=make('div','tete7'),box=make('div','');box.append(make('strong','',n.name),make('small','',n.job+' · '+lieu7(n).toLowerCase()),lien9(k));t0.append(photo7(id),box)
 const fil=make('div','fil7');let der=-1;for(const [i,j,q,d] of m.h){const e=B.sujets[i]?.e[j],r=e?.r[q];if(!r)continue;if(d!==der){der=d;const ago=jour7()-d;fil.append(make('i','',ago<1?'Aujourd’hui':ago<2?'Hier':'Il y a '+ago+' jours'))}const v=e.dit.find(o=>!o.k.length)||e.dit[0];fil.append(make('b','',B.sujets[i].nom),...[['moi',e.q],['lui',v.t],['moi',r.q],['lui',r.t]].map(([c,x])=>gestes7(make('p',c,dore7(x)),dore7(x))))}
 $('#sheetNote').textContent=(k<4?'Prochain palier : '+liens7[k+1].toLowerCase()+'.':'Tu fais presque partie de la maison.')+(m.c&2&&cadeaux7[id]?' Souvenir : '+cadeaux7[id][0].toLowerCase()+'.':'')
 const row=make('div','places');row.append(button('Tout le carnet',()=>{page7=null;renderSheet()}));if(F)row.append(button('Aller à sa porte',()=>{const p=F.at(F.u,-1.2);guideTo({name:F.nom,x:p.x,z:p.z})}))
 body.replaceChildren(t0,row,...(S.length?[make('h3','','Ce que tu sais'),...S.map(s=>make('p','su7',s))]:[]),make('h3','','Derniers échanges'),m.h.length?fil:make('p','','Vous n’avez encore échangé que des bonjours.'))
}
{const avant=panes.carte;panes.carte=(body,cta)=>{avant(body,cta);if(typeof body.append!=='function'||!body.lastChild)return;const L=connus7(),l=make('div','places');for(const k in foyers){const F=foyers[k];if(!F.gens.some(id=>L.includes(id)))continue;const p=F.at(F.u,-1.2);l.append(button(F.nom,()=>guideTo({name:F.nom,x:p.x,z:p.z})))}
 const b=button('Carnet des discussions',()=>{sheet.tab='carnet';page7=null;setText('#sheetTitle','Carnet des discussions');renderSheet()},'task');b.append(make('small','',L.length?L.length+' personne'+(L.length>1?'s':'')+' rencontrée'+(L.length>1?'s':''):'Encore vide'));body.append(make('h3','','Les habitants'),b,...(L.length?[l]:[]))}}
{const avant=stagePhoto;stagePhoto=(k,id)=>{
 if(k!=='habitant')return avant(k,id);avant('monture','pied');const n=personne(id);if(!n)return [[0,1.2,-3],[0,1.1,0]];if(layered&&n.leger)affine7(n);const g=group(booth),[L,H]=n.mise?.taille||[1,1],dormait=n.couche;g.scale.set(L,H,L);n.couche=null
 const P={...n.P},Q=n.Q;for(let i=0;i<cles.length;i++)n.P[cles[i]]=poseNeutre()[cles[i]];const A=n.action,W=n.wave,s=n.assis;n.action='repos';n.assis=false;const f=new Float32Array(cles.length).fill(.6);for(let i=0;i<9;i++)poser(n,1/60,f);n.action=A;n.assis=s;n.wave=W;Object.assign(n.P,P);n.couche=dormait;g.add(n.m);n.u.uFondu.value=1;n.m.castShadow=false
 return [[-.62*L,1.5*H,-1.9*H],[0,1.3*H,0]]}}
//@@ repliques.js
'use strict'
Object.assign(conges7,{
 odile:['L’aiguille m’appelle.','Allez, file. Et tiens-toi droit dans ta cape.','Je te laisse : l’ourlet refroidit.'],
 basile:['Chut. Il est l’heure du bain. Le leur.','Je te laisse, le bleu boude.','File doucement. Sans courir. Merci.'],
 garde1:['Entretien terminé. Quatre minutes douze.','Je reprends mon poste. Un, deux.','Rompez. Gentiment.'],
 garde2:['Bon. Je retourne ne rien voir.','Parler, ça creuse. Pause.','Si on te demande : j’étais debout.']})
Object.assign(cadeaux7,{
 odile:['Un bouton cousu de ta main','Tiens. Ton premier bouton. Celui de travers. Je l’avais gardé.'],
 basile:['Une plume bleue','Il l’a laissée tomber exprès. Lui ou moi, peu importe. Elle est pour toi.'],
 garde1:['Le pavé numéro mille deux cent sept','Il était descellé. Je l’ai déclaré. Puis je l’ai volé. C’est ma seule infraction. Prends-le.'],
 garde2:['Une demi-brioche d’honneur','La moitié de ma dernière. Je n’ai jamais fait ça. Pour personne. Ne pleure pas, c’est moi qui pleure.']})
textes7.odile=`
* [neuf] Ne bouge plus. … Voilà. Un fil. Je ne pouvais pas te parler avec ce fil.
* [gagne] Tu as gagné. Ça se voit : la cape tombe comme une phrase bien finie.
* [perdu] Tu as perdu ? La couture a tenu, elle. Appuie-toi dessus.
* [serie] Trois victoires de suite ! Je vais devoir élargir les épaules.
* [longtemps] Te revoilà ! J’ai fait et défait trois manteaux en t’attendant.
* [soir] À cette heure-ci, je couds au toucher. Parle, je t’écoute avec les doigts.
* [porte:nuit] La Nuit semée… J’ai compté chaque étoile. Il en manque une, je sais laquelle.
* [porte:hermine] L’Hermine te va. Ne mange rien de rouge avec.
* [porte:azur] L’azur des débuts. On y revient toujours, tu verras.
* [compagnon] {compagnon} laisse des poils sur mon ourlet. Je pardonne. Une fois.
* [cheval] Descends de là, {nom}. Je couds pour des gens, pas pour des statues.
* [n2] {nom} ! J’ai mis de côté une chute de velours en pensant à toi.
* [n3] Assieds-toi. Avec toi, je n’ai pas besoin de sourire en parlant.
~ aubin Le héraut a crié ton nom si fort que j’en ai piqué mon pouce.
~ garde1.compte Hermine dit que tu sais compter les étoiles. Compte donc mes épingles.
~ basile.siffle Il paraît que tu apprends à siffler à Basile ? Ne le dis pas à ses oiseaux.
= La cape dans le tiroir
? Tu caches quoi, là ?
Une cape. Pour quelqu’un qui ne sait pas encore qu’il la mérite.
> C’est pour moi ? #vaniteux | Tout le monde demande ça. Tout le monde. Même le chat.
> Il ou elle le saura quand ? #patient + | Bonne question. Quand je saurai finir le col.
> Montre-moi un coin. | Un coin. Là. Referme les yeux, maintenant.
! Elle coud en secret une cape sans dire pour qui.
? Et la cape, elle avance ?
@vaniteux Elle n’est toujours pas pour toi. Mais elle demande de tes nouvelles.
J’ai décousu le col onze fois. Il est trop fier. Je voudrais un col qui s’excuse un peu.
> Mets de la fourrure. | Pour cacher une faute ? Ça, c’est ce que ferait Aldric.
> Laisse-le fier. + | … Fier, alors. Tu viens de me faire gagner une nuit de sommeil.
? Tu l’as finie ?
Finie. Pliée. Elle est lourde de tout ce que je n’ai pas dit.
> Dis-le, alors. #direct + | « Vingt et un ans, et tu confonds toujours le rouge et le vert. » Voilà. C’est pour lui.
> Offre-la sans un mot. #muet + | Avec toi, au moins, on ne gaspille pas le fil.
! La cape secrète est pour Aldric, son mari.
? Aldric a eu sa cape ?
@direct Je lui ai tout dit. Il a pleuré, puis il a demandé : « Elle est bien bleue ? » Elle est verte.
Il l’a mise à l’envers. Il a dit que la doublure était plus gaie. Il a raison, l’animal.
> Et toi, tu as pleuré ? + | J’ai toussé. À notre âge, on tousse.
> Tu lui diras la couleur ? | Jamais. Il croit que je suis la seule à porter du bleu.
= Un mari dans les couleurs
? Aldric choisit les tissus ?
Il choisit au toucher. Et il a l’œil… Enfin. Il a deux yeux.
> Il voit mal ? #ruse | Il voit très bien. Il nomme mal. Tu ne sais rien, d’accord ?
> Ses rouges sont superbes. + | N’est-ce pas ? L’un des trois est un vert. Chut.
! Aldric confond le rouge et le vert. Elle fait semblant de ne pas le savoir.
? Il ne l’a jamais avoué ?
Un soir, il a dit : « Tes yeux ont la couleur du feu. » J’ai les yeux verts. J’ai compris, et je l’ai épousé.
> C’est beau. + | C’est surtout commode : je peux rater une teinture par an.
> Tu devrais lui dire. | Pour quoi faire ? Il est heureux dans un monde où tout est assorti.
? Des nouvelles du drapier ?
Il a vendu à Colas un tablier « rouge pomme ». Colas a dit merci. Il est poli, Colas. Il ressemble à un concombre.
> Pauvre Colas ! | Pauvre concombre, surtout.
> Tu l’as repris ? + | La nuit. J’ai teint en douce. Le mariage, c’est ça : corriger sans réveiller.
? [n3] Tu regrettes, parfois ?
Une fois l’an, en triant les boutons. Puis il éternue dans la pièce d’à côté, et je me rappelle que je suis chez moi.
> Vingt et un ans… + | Vingt-deux au printemps. Il faudra un carré de plus à la courtepointe.
> Il éternue fort ? | À décoiffer un mannequin.
= Les yeux fermés
? Tu regardes mes duels ?
Bien sûr. Toujours. Enfin… jusqu’au premier accroc.
> Et après ? #curieux + | Après, je ferme les yeux. J’écoute. Une cape qui se déchire, ça crie, tu sais.
> C’est qu’un bout de tissu. #dur | Et toi, tu n’es qu’un bout de viande. On tient à ses ouvrages.
! Elle n’a jamais vu la fin d’un duel : elle ferme les yeux au premier accroc.
? Tu as ouvert les yeux ?
@gagne J’ai ouvert un œil. Tu levais ton arme. J’ai refermé vite, pour garder ça.
Pas encore. Nine me raconte. D’après elle, tu voles et tu craches du feu.
> C’est presque ça. | Alors je couds en cuir, la prochaine fois.
> Viens, je me battrai proprement. + | Proprement ! Voilà un mot de tailleuse.
? [v3] Cette fois, tu viendras ?
Je viendrai. Je m’assiérai à côté d’Aldric. Il me décrira les couleurs. Ce sera n’importe quoi. Ce sera parfait.
> Je garderai ma cape entière. #promesse + | Ne promets pas ça. Promets de te relever.
> Prends un mouchoir. | J’en ai cent douze. Brodés.
? Alors, ce duel, les yeux ouverts ?
@promesse Tu avais promis de te relever. Tu l’as fait. J’ai tout vu. Tout.
J’ai tenu jusqu’au bout. J’ai planté mes ongles dans Aldric. Il a cru que c’était de la tendresse.
> C’en était. + | … Oui. Ne le répète pas à Nine.
> Et la cape ? | Trois accrocs, une brûlure. Je ne l’ai jamais trouvée aussi belle.
! Elle a regardé un duel jusqu’au bout, pour la première fois.
= Le bouton
? Tu m’apprends à coudre ?
Prends ça. Un bouton. Le fil passe quatre fois. Si tu comptes tout haut, je te mets dehors.
> Un, deux… aïe. + | Le métier rentre. Par le pouce, comme chez tout le monde.
> Avec des gantelets ? | Avec des excuses, tu iras moins loin encore.
? On reprend le bouton ?
Montre. Il tient. Il est de travers, mais il tient. C’est toute ta façon de te battre, ça.
> Je peux le redresser. | Surtout pas. Une faute honnête, ça tient chaud.
> De travers, c’est mon style. #style + | Enfin quelqu’un qui a compris la mode.
? [n2] Et après le bouton ?
@style Puisque de travers est ton style : l’ourlet. Il faut beaucoup de travers pour faire un droit.
L’ourlet. C’est comme une garde : personne ne la remarque, sauf quand elle lâche.
> Montre-moi. + | Petits points. Plus petits. Encore. Voilà : là, on ne te voit plus. C’est réussi.
> C’est long… | Trois heures. Une seconde pour le déchirer. Penses-y en sautant du pont.
! Elle t’a appris le bouton et l’ourlet.
= Sœur Isaure
? Tu connais bien Isaure ?
Elle fait des casques. Très beaux. Ça écrase les cols, ça décoiffe, ça cache les visages. Très beaux.
> Vous êtes fâchées ? | Nous sommes voisines. C’est plus long.
> Tu es jalouse ? #piquant + | D’une femme qui berce des casseroles ? … Un peu.
! Elle trouve que les heaumes gâchent ses cols.
? Toujours brouillée avec Isaure ?
@piquant Tu m’as dit jalouse. J’y ai pensé. J’ai cousu douze petites couvertures. Pour ses casques. Ne dis rien.
Elle m’a envoyé un heaume « pour protéger mes épingles ». C’est méchant ou c’est gentil ?
> Gentil. + | Alors il faut que je réponde. Quelle barbe, la paix.
> Méchant. | C’est ce que j’espérais. Merci.
? [lu:isaure] J’ai vu Isaure, tu sais.
Elle t’a montré les couvertures ? Elle a dit quoi ? Non. Oui. Dis.
> Qu’ils dorment mieux. + | … Bon. Bon ! Je vais en faire des plus épaisses, pour l’hiver.
> Rien. Elle souriait. + | Elle ne sourit jamais. Tu mens très bien, ou je couds mieux que je ne crois.
= Dans la maison [chez]
? C’est ici que tu couds, la nuit ?
Ici, je répare. À la boutique, je vends. Il ne faut jamais mélanger les deux tables.
> Tu répares quoi ? + | Des doudous, des voiles, une dispute. Ce soir, le tapis de la dispute.
> On se croirait dans une robe. | C’est l’idée. J’ai toujours eu froid aux murs.
? C’est quoi, ce carré à l’envers ?
Le septième. L’année où l’on ne se parlait plus. J’allais le découdre. Aldric a dit : « Laisse. On l’a traversé. »
> Vous l’avez gardé. + | Le plus solide des vingt et un. Tire dessus, tu verras.
> Il gâche un peu l’ensemble. | Il le tient, l’ensemble. Tout le reste est cousu autour.
? Le mannequin porte mes couleurs ?
Il s’appelle Toi. Je lui parle quand tu n’es pas là. Il écoute mieux, mais il ne gagne jamais.
> Il a l’air en forme. + | Il se tient droit, lui. Prends exemple.
> C’est un peu inquiétant. | Tu trouves ? Attends de voir où je plante les épingles.
`
textes7.basile=`
* [neuf] Doucement… Là. Tu ne bouges pas comme un prédateur. C’est bon signe.
* [gagne] Le bleu a chanté juste avant ta victoire. Il parie, je crois.
* [perdu] Un oiseau tombe quarante fois avant de voler. Tu en es à combien ?
* [longtemps] Tu avais migré ? On se demandait. Enfin, surtout la mésange.
* [matin] Tu tombes bien : c’est l’heure du concert. Première partie, les râleurs.
* [soir] On rentre les ailes. Parle bas, le jaune compte ses moutons.
* [nuit] La nuit, c’est la chouette qui tient la boutique. Moi, j’obéis.
* [porte:hibou] Minerve ! Elle a pris du plumage. Tu la laisses gagner aux échecs, j’espère.
* [porte:dragonnet] Braisou va bien ? Il a roussi quoi, cette semaine ?
* [porte:chien] Un chien ! Bonjour, le chien. Les oiseaux, on reste polis.
* [porte:chat] Tu… viens avec un chat. Chez moi. Très bien. Respirons.
* [n2] {nom} ! Tends la main. Il veut se poser. C’est un honneur, ne tousse pas.
* [n3] Je t’ai gardé la chaise sans fiente. C’est de l’amitié, ça.
~ odile Odile demande si l’on peut broder avec du duvet. J’ai dit : demande au canard.
~ goulven Goulven prétend que ses mouettes sont mieux élevées. Des mouettes !
~ garde2.courage Eudes dit que tu lui as parlé du courage. Il est venu caresser un moineau. Il tremblait. Le moineau aussi.
= L’œuf bleu
? C’est quoi, cet œuf ?
Je l’ai trouvé dans la barbe de la statue. Bleu, tiède, et personne pour le réclamer.
> C’est un œuf de quoi ? #science | J’ai huit livres. Ils disent huit choses. J’attends l’avis de l’œuf.
> Il a besoin de chaleur. #tendre + | Je le porte sous mon bonnet le matin. Ne le dis pas, on me croit déjà bizarre.
! Il couve un œuf bleu trouvé dans la barbe de la statue.
? L’œuf a bougé ?
@tendre Il a bougé quand j’ai dit ton nom. Ou quand j’ai éternué. Je préfère ton nom.
Il roule vers la lumière. Et il déteste la flûte de Florimond. Donc il a du goût.
> Parle-lui. + | Je lui raconte tes duels. J’enlève les morceaux tristes.
> Et si c’était une pierre ? | Alors c’est la pierre la mieux aimée de la côte.
? Du neuf, sous le coussin ?
Une fêlure. Fine comme un cheveu. Je n’ai pas dormi. La Générale non plus, elle fait semblant de s’en moquer.
> Je viendrai le voir naître. #parrain + | Alors tu seras de la famille. Il faudra apprendre à cracher des graines.
> Ne le touche surtout pas. + | Je me suis attaché les mains avec une écharpe. C’est pour ça que je mange si mal.
? [n2] Il est né ?
@parrain Il est né ! Il est laid ! Il est gris, fripé, furieux ! Il s’appelle {nom}, comme toi. Pardon. Bravo.
Il est né ce matin. Minuscule. Il a regardé le monde, et il a crié : non.
> Il deviendra bleu ? + | Ils deviennent tous la couleur qu’on leur promet. J’ai promis le ciel.
> Et ses parents ? | La Générale l’a mis sous son aile. Sans un mot. J’ai dû sortir un moment.
! L’œuf a éclos. La Générale a adopté le petit.
? Comment va le petit ?
Il a sauté du lit. Tout droit. Il a volé… vers le bas. On est très fiers.
> Quarante fois, tu disais ? + | Tu te souviens ! Trente-neuf, alors. Il a le temps.
> Mets des coussins. | J’ai mis Eudes. Il passait, il dormait, c’était parfait.
= La Générale
? Pourquoi « la Générale » ?
C’est une poule. Elle est entrée un jeudi. Depuis, je dors dans un hamac.
> Tu as peur d’une poule ? #moqueur + | Je n’ai pas peur. Je la respecte. De loin. Du plafond.
> Mets-la dehors. | On voit que tu n’as jamais croisé son regard.
! Il a peur des poules. La sienne a pris son lit.
? La Générale est toujours là ?
@moqueur Tu as ri. Elle l’a su. Elle m’a pondu dans la chaussure. La gauche. En signe.
Elle a pris l’oreiller. Je crois qu’elle négocie la couverture.
> Négocie aussi. + | J’ai offert du maïs. Elle a offert le silence. C’est un début.
> Donne-lui un titre. | Elle en a un. Elle attend une statue.
? Un traité de paix ?
Hier, elle m’a laissé m’asseoir au bord du lit. Un quart d’heure. Je sentais mon cœur comme un colibri.
> Elle t’aime bien. + | Tu crois ? Elle a caqueté doucement. Comme une porte bien huilée.
> Attention à tes chaussures. | Je vis en chaussettes. J’ai compris la leçon.
? [n3] Tu as eu peur des poules petit ?
Mon père en avait cent. J’étais le plus petit. Elles couraient, je tombais. J’ai voulu des oiseaux qui s’en vont vers le haut.
> Et celle-là est restée. + | … Oui. Elle est restée. C’est peut-être la même, d’ailleurs, qui vient s’excuser.
> Cent poules ! | Et un coq. On ne parle pas du coq.
= Siffler
? Tu siffles avec eux ?
Moi ? Bien sûr. Tout le temps. Seulement… pas là. Il y a du vent.
> Vas-y, siffle. | Fff… fffff… Tu vois ? Le vent.
> Tu ne sais pas siffler ? #siffle + | Un oiseleur ! Qui ne siffle pas ! Parle moins fort, ils pourraient t’entendre.
! Il ne sait pas siffler, et ses oiseaux l’ignorent.
? On s’entraîne à siffler ?
Mouille tes lèvres. Fais un petit rond. Pense à quelque chose de pointu. Fff…
> Un peu plus rond. + | Fffuuu… Ça a fait « u » ! Tu as entendu le « u » ?
> Avec les doigts ? | J’ai essayé. J’ai mordu.
? Et ce sifflet ?
Hier, dans le hamac, un son est sorti. Tout petit. Le bleu a tourné la tête. Puis il a eu pitié.
> C’est gagné ! + | Trente-quatre ans que j’attends que l’un d’eux me réponde.
> Recommence devant moi. | Fff… Le public m’intimide.
? [n2] Siffle, pour voir.
… ♪ … Oh. Oh ! C’était moi ? C’était MOI ?
> C’était toi. #temoin + | Il a répondu ! Le bleu a répondu ! Il a dit… je crois qu’il a dit : « enfin ».
> Tu as fait peur au pigeon. + | Tant mieux ! C’est Gustave, il a besoin d’humilité.
! Il a enfin sifflé. Une note. Le bleu a répondu.
= Les cages
? Pourquoi les cages sont ouvertes ?
Une cage, c’est une chambre. On ne ferme pas une chambre. On frappe.
> Ils reviennent toujours ? + | Presque. Le « presque » a des ailes. Je lui souhaite du beau temps.
> Tu perds de l’argent. #compteur | Je vends des amis. Les amis, ça ne se livre pas, ça suit.
! Il ne ferme jamais une cage.
? Quelqu’un n’est pas rentré ?
Le grand bleu. Celui d’avant. Il est parti un matin de mars, il y a neuf ans. Je laisse la fenêtre.
> Il reviendra. #espoir + | On me dit de fermer. À cause des courants d’air. Je mets un gilet.
> Neuf ans, Basile… | Je sais compter. Je sais aussi ne pas compter.
? [n3] La fenêtre est encore ouverte ?
@espoir Tu avais dit qu’il reviendrait. Regarde le petit gris. Regarde sous l’aile. Une plume. Bleue.
J’ai bien réfléchi. L’œuf était bleu. Les œufs ne tombent pas du ciel… sauf quand on les y pose.
> Il est revenu, alors. + | Il est passé. Il m’a laissé quelqu’un. Les oiseaux n’écrivent pas de lettres.
> Ferme la fenêtre, maintenant. | Oui. … À moitié.
= Ton compagnon
? [compagnon] Tu trouves {compagnon} comment ?
En forme. Un peu trop de confidences, peut-être. Tu lui dis tout ?
> Tout. #confident + | Bien. Eux, ils ne répètent qu’en rêvant.
> C’est juste un animal. | Il t’a entendu. Regarde ses oreilles. Présente des excuses.
? [seul] Je devrais prendre un compagnon ?
On ne prend pas. On se fait choisir. Viens t’asseoir. Ne regarde personne. C’est comme un bal.
> Je m’assieds. + | Voilà. Le renard t’a vu. Il fait semblant que non. C’est très bien parti.
> Et si personne ne vient ? | Alors c’est moi. J’ai l’habitude d’être choisi en dernier.
? Ils savent, quand je me bats ?
Ils se taisent. Tous. D’un coup. C’est comme ça que je sais que ton duel commence.
> Et quand ça finit ? + | Le premier qui chante a gagné. En général, il a raison sur toi.
> Tu paries avec eux ? | Des graines. Je suis ruiné en tournesol.
= Chez lui [chez]
? Un arbre dans le salon ?
L’arbre était là. J’ai construit autour. On ne demande pas à quelqu’un de se pousser quand on arrive.
> Il perd ses feuilles ? + | En octobre. On balaie jusqu’à Noël. Les mésanges adorent.
> Et la pluie, là-haut ? | Il y a un trou. Tout petit. C’est la porte des martinets.
? Je peux m’asseoir où ?
Pas là, c’est à la mésange. Là, c’est au jaune. Là… c’est la Générale. Reste debout, c’est plus sûr.
> Je reste debout. + | Regarde : la chouette t’a cligné de l’œil. Un seul. C’est énorme.
> Et toi, tu t’assieds où ? | Sur l’échelle. Troisième barreau. Bail à vie.
? Tu dors bien, dans ce hamac ?
Comme dans une aile. Ça balance, ça respire, on m’a déjà recouvert de paille, une nuit. Quelqu’un s’inquiétait.
> Tu as une belle famille. + | … Deux cent onze. Deux cent douze, avec toi, si tu veux bien.
> Deux cent onze ?! | Je compte les araignées. Par politesse.
`
textes7.garde1=`
* [neuf] Halte. Nom ? Motif ? … C’est bon. Je dois demander. J’aime demander.
* [gagne] Victoire homologuée. Tu as frappé juste une fois sur deux. C’est au-dessus de la moyenne.
* [perdu] Défaite. J’ai compté : tu t’es relevé une fois de plus que tu n’es tombé. Ça compte double.
* [longtemps] Absence non justifiée. J’ai rayé des bâtons. Ne recommence pas.
* [matin] Relève à six heures. Rosée : modérée. Pigeons : quatorze.
* [soir] Lanternes : vingt-deux allumées sur vingt-trois. Je sais laquelle. Elle le sait aussi.
* [nuit] Qui va là ? Ah. Tu brilles de loin, tu sais.
* [porte:or] L’or se voit à trois cents pas. Trois cent douze, par temps clair.
* [cheval] Au pas, dans l’enceinte. Il est beau. Au pas quand même.
* [v10] {victoires} victoires. Je tiens le compte à part, dans la couverture.
* [n2] Repos, {nom}. Avec toi, je pose le talon.
* [n3] Tu arrives toujours trois minutes après que j’y pense.
~ garde2 Eudes m’a dit du bien de toi. En dormant. C’est là qu’il est le plus fiable.
~ basile Basile a compté deux cent douze pensionnaires. Il compte les araignées. C’est irrégulier.
~ odile Odile a recousu mon tabard. Vingt-deux points au pouce. J’ai failli lui serrer la main.
= Le compte
? Tu comptes quoi ?
Les pavés. Mille deux cent six, de la marche au beffroi. Il y en a un qui bouge. Je le surveille.
> Tu comptes tout ? #compte + | Tout ce qui tient tranquille. Eudes, par exemple. Un.
> Ça sert à quoi ? #doute | À savoir s’il en manque. On ne remarque jamais ce qui manque. Moi, si.
! Elle compte tout, à commencer par les pavés : 1 206.
? Toujours 1 206 ?
@doute Tu demandais à quoi ça sert. Ce matin : mille deux cent sept. Quelqu’un a ajouté un pavé.
Mille deux cent sept. Un pavé de plus. Impossible. J’ai recompté à genoux.
> C’est une farce d’Eudes. + | … Il a peint une brique. Il a fait les ombres. C’est très bien fait. Je suis furieuse.
> Tu t’es trompée. | Pardon ? Répète ça lentement, que je compte les mots.
? Et combien de pas jusqu’ici ?
De chez moi : trois cent dix. Trois cent quatorze quand il pleut. Trois cents, si j’ai rêvé.
> Et avec moi ? + | On n’a pas mesuré. On peut. Un jour. Si tu marches droit.
> Trois cents, c’était quand ? #reve | Mardi. J’ai rêvé que tout tombait juste.
? Tu as compté les étoiles ?
Quatre mille cent douze. Ysée en trouve quatre mille cent quinze. On ne se parle plus, sauf pour en parler.
> Il y a peut-être des nuages. | Elle a dit ça aussi. Vous vous êtes concertés.
> Comptez-les ensemble. #ensemble + | Ensemble. À deux colonnes. … C’est une bonne méthode. Je déteste ne pas y avoir pensé.
! Elle et Ysée ne sont pas d’accord sur trois étoiles.
? Et ces trois étoiles ?
@ensemble On a compté à deux, sur le toit. Elle clignait des yeux, je tenais le registre. Les trois étoiles… c’étaient des lucioles.
Ysée maintient. Je maintiens. On maintient très bien toutes les deux.
> Tu as une amie, on dirait. + | Une. J’ai vérifié.
> Match nul ? | Je ne connais pas ce résultat.
= Eudes
? Ton collègue dort debout ?
Il « ferme les yeux pour mieux entendre ». Il ronfle pour brouiller l’ennemi.
> Dénonce-le. | On ne dénonce pas un Eudes. On le redresse, toutes les heures, de deux centimètres.
> C’est un bon garde ? #juste + | Le meilleur. Ne lui dis jamais. Il s’arrêterait pour savourer.
! Elle trouve qu’Eudes est le meilleur garde. Elle ne le lui dira pas.
? Vous partagez la maison ?
Une ligne de craie au milieu. Son côté, mon côté. La craie est réglementaire. Je la retrace le dimanche.
> Et s’il dépasse ? + | Il dépasse. D’une chaussette par semaine. Je la lui rends pliée.
> C’est triste, une ligne. | C’est rassurant. On sait exactement où l’autre commence.
? La craie tient toujours ?
Il a dessiné une porte dessus. Une petite porte, avec une poignée. Il a écrit « toc toc ».
> Tu as répondu ? #reponse + | J’ai écrit : « Entrez. » En majuscules. Je ne sais pas ce qui m’a pris.
> Efface-la. | J’ai pris le chiffon. J’ai compté jusqu’à dix. J’ai reposé le chiffon.
? [n2] Et derrière la petite porte ?
@reponse Il a frappé. Pour de vrai, sur la craie. J’ai dit « entrez ». On a dîné au milieu, un pied chacun de l’autre côté.
Maintenant il s’essuie les pieds avant de passer. Sur son côté. Le mien reste propre.
> Vous êtes une famille. + | De deux. Trois, le dimanche, s’il invite une brioche.
> Et la ligne ? | Je la retrace. En pointillé.
= Le règlement
? Il y a un règlement ?
Quarante articles. Je les ai écrits. Article premier : on ne touche pas aux coupes. Article deux : on ne souffle pas dessus.
> Et l’article quarante ? #quarante + | « En cas de doute, être gentil. » Je l’ai ajouté tard. Il pleuvait.
> C’est beaucoup. | Eudes en connaît un. Il croit que c’est l’article brioche.
? J’ai enfreint un article ?
Trois. Courir sur la place, sauter la barrière, et sourire à un garde en service.
> C’est interdit de sourire ? + | Non. Ce n’est pas interdit. C’est… noté.
> Je plaide coupable. | Peine : revenir demain. Même heure.
? Tu ajouterais quel article ?
@quarante J’en ai rayé un. Le onze : « ne pas s’attacher ». Il faisait double emploi avec rien.
Le quarante et un : « Raccompagner ceux qui se perdent. » Il a l’air simple. Il ne l’est pas.
> Je signe. + | Ici. Là. Et ici. En trois exemplaires. L’un est pour moi.
> Tu te perds, toi ? #perdue | … Question irrecevable. Repose-la quand la nuit sera tombée.
? Le règlement a bougé ?
Eudes a proposé l’article quarante-deux : « La sieste est un poste avancé. » Adopté à l’unanimité moins moi.
> Tu as voté contre ? | J’ai voté en dormant. C’est une faille.
> C’est un bon article. + | Il est mal écrit. Il est bon. Les deux arrivent.
= Les coupes du Tournoi
? Je peux voir les coupes ?
De loin. Sept mètres. Elles sont vingt-huit. Je les astique le lundi, dans l’ordre des défaites.
> Des défaites ? + | Sous chaque coupe, il y a le nom de l’autre. Personne ne lit dessous. Moi, je lis.
> La plus belle ? | La plus cabossée. Celle d’Anselme. Il a bu dedans pendant trois ans.
! Sous chaque coupe, il y a le nom de celui qui a perdu. Elle les connaît tous.
? Tu lis encore les noms du dessous ?
Tous les lundis. À voix haute. Ça prend quatre minutes. Il faut bien que quelqu’un les prononce.
> Lis-les avec moi. #noms + | … Lundi. Huit heures. Apporte un chiffon doux.
> Et si le mien y est ? | Alors je le dirai bien. Je m’exercerai.
? [v5] Une coupe avec mon nom ?
@noms Il y a une place, sur l’étagère du haut. Je l’ai mesurée. Elle fait exactement ta taille de coupe.
Tu la gagneras dessus ou dessous. Dans les deux cas, elle brillera.
> Dessus, promis. + | Noté. Je ne vérifie pas les promesses. Je les compte.
> Dessous, ça me va. + | C’est la réponse la plus courageuse qu’on m’ait faite. J’en ai reçu neuf.
= Une petite fille qui comptait [n3 soir]
? Pourquoi compter, au fond ?
J’avais six ans. La foire. J’ai lâché une main. Il y avait mille personnes et pas la bonne.
> Tu as eu peur. + | J’ai compté mes pas pour ne pas pleurer. Quatre cent huit. Au quatre cent huitième, il y avait ma mère.
> Et alors ? | Alors j’ai continué. On ne sait jamais au combien le prochain sera.
! Petite, elle s’est perdue à la foire. Compter ses pas l’a ramenée.
? Tu comptes encore pour rentrer ?
Moins. Ces temps-ci, j’arrive devant la porte, et je me rends compte que je n’ai rien compté.
> C’est grave ? | C’est vertigineux. C’est agréable. Je l’ai déclaré nulle part.
> C’est que tu es rentrée. + | … Trois cent dix pas. Et une phrase. Merci, {nom}.
= De l’autre côté de la craie [chez]
? C’est ton côté ?
Celui de gauche. Tout est à sa place. Même la poussière a un horaire.
> Impressionnant. + | Les bottes sont à deux doigts du mur. Pas trois. Trois, c’est le désordre.
> Et si je décale une botte ? | Tu ne ferais pas ça. … Remets-la. Merci. Je respire.
? Ces bâtons au mur, c’est quoi ?
Un par jour sans incident. Je ne compte pas les pavés, là. Je compte les jours où tout le monde est rentré.
> Il y en a beaucoup. + | Oui. C’est pour ça que je ne dors pas beaucoup. J’aime en ajouter un.
> Et les jours avec incident ? | Il n’y a pas de bâton. Il y a un petit trou. Ils sont derrière le banc.
? Tu veux bien que je m’assoie ?
Côté bleu : la chaise. Côté rouge : quelque part sous le linge, il y en a une aussi.
> Sur la ligne, alors. + | Ça ne s’est jamais fait. … C’est confortable ?
> Côté rouge. | Bonne chance. Emporte une corde.
`
textes7.garde2=`
* [neuf] Mmh ? Je dormais p… je veillais. Bonjour. On se connaît ? On va se connaître.
* [gagne] Tu as gagné ? J’ai tout entendu. Les yeux fermés, on entend mieux qui se relève.
* [perdu] Perdu, hein. Assieds-toi. Perdre, c’est comme dormir : on a le droit de recommencer.
* [longtemps] Tiens ! J’ai gardé ta part. Puis je l’ai mangée. Puis j’en ai gardé une autre.
* [matin] Chut. Le matin n’est pas encore sûr de lui.
* [jour] Rien à signaler. Une brioche est passée. Vite. J’ai pas pu la suivre.
* [soir] C’est l’heure où ça sent la soupe dans toute la rue. Mon heure préférée.
* [nuit] Ah, c’est toi. J’ai reconnu ton pas : talon, talon, clic.
* [porte:noir] Tout en noir… J’ai failli te saluer comme on salue le lit.
* [cheval] Il dort debout, lui aussi. On se comprend.
* [n2] {nom} ! Pose-toi. J’ai chauffé la marche.
* [n3] Si je m’endors, continue de parler. J’aime bien le bruit que ça fait, toi.
~ garde1 Hermine t’a compté dans les bons. Il n’y a pas beaucoup de bâtons, dans cette colonne.
~ garde1.reponse Elle a écrit « ENTREZ ». Sur ma porte en craie. J’ai relu le mot six fois. J’ai bien dormi.
~ perrine Perrine m’a dit que tu portais vite les brioches. Trop vite, si tu veux mon avis.
~ basile Basile m’a mis un oiseau sur le casque. Il est resté deux heures. Moi aussi.
= La brioche
? Tu as faim ?
Je n’ai pas faim. J’ai un vide, en forme de brioche. C’est différent. C’est plus précis.
> Va chez Perrine. | J’y suis allé. Elle m’a dit : « Encore ? » C’était de l’amitié.
> On partage ? #partage + | On… partage. Tu es quelqu’un de grave, toi. Je veux dire : d’important.
! Il pense à la brioche environ une fois par minute.
? Et cette brioche ?
@partage La moitié que tu m’as laissée, je l’ai gardée. Pour l’odeur. Elle est dans mon casque.
J’ai mangé celle du héraut. Il l’avait posée. Il criait. Les deux mains prises. La nature décide.
> Rembourse-le. + | J’ai mis une brioche à la place. J’ai mangé celle-là aussi. Je tourne en rond, mais c’est moelleux.
> Bien joué. | Ne m’encourage pas. J’ai peu de garde-fous. J’en suis un, d’ailleurs.
? Tu ferais une bonne brioche, toi ?
J’ai une recette. Quarante œufs, du beurre, du silence. Il faut trois siestes entre les levées.
> Montre-moi un jour. #atelier + | Le dimanche, quand Hermine compte la vaisselle. On fera du bruit pour couvrir.
> C’est surtout la sieste, ta recette. | La pâte se repose. Le boulanger aussi. C’est écrit nulle part, mais c’est vrai.
? [n2] Alors, la recette ?
@atelier Je l’ai faite. Sans toi, pour m’entraîner. Elle a débordé du four. Hermine l’a mesurée : un mètre deux.
Perrine a goûté. Elle n’a rien dit. Elle a mis son tablier autour de mes épaules. J’ai mal dormi de joie.
> Ouvre une échoppe ! + | Et qui garderait la porte ? … Une échoppe avec une porte. Il faut que j’y pense. Couché.
> Un mètre deux ! | On en mange encore. On dort dessus, aussi.
! Il rêve d’ouvrir une échoppe de brioches. Avec une porte à garder.
= Hermine
? Hermine est sévère avec toi ?
Hermine ? C’est la seule qui me redresse sans me réveiller. Tu sais comme c’est rare ?
> Tu le fais exprès ? #expres + | De pencher ? … Un peu. Vers la gauche. Elle est à gauche.
> Elle compte tes siestes. | Je sais. Je fais des chiffres ronds, pour lui faire plaisir.
! Il penche exprès, pour qu’Hermine le redresse.
? Tu lui joues encore des tours ?
J’ai peint un pavé de plus. Elle a compté mille deux cent sept. Elle a eu un petit sourire de fureur. J’ai cru voir le printemps.
> Tu devrais l’inviter à danser. | À compter, plutôt. Trois temps. Elle ne pourra pas refuser.
> Tu l’aimes bien. + | Comme on aime un mur quand il y a du vent. Exactement comme ça.
? La porte à la craie, c’est toi ?
C’est moi. Une ligne, c’est long. J’ai pensé qu’une porte, ça l’aérerait.
> Elle va la garder. #garde + | Tu crois ? J’ai pas mis de serrure. Exprès.
> Et si elle l’efface ? | J’en ai dessiné une autre. Plus petite. Au plafond.
? [n3] Tu lui diras, un jour ?
Lui dire quoi ? Que je ne dors jamais avant d’avoir entendu sa botte gauche toucher le sol ? Elle sait. Elle fait exprès de la poser fort.
> C’est beau, chez vous. + | C’est coupé en deux, et c’est entier. Je ne sais pas expliquer mieux. J’ai sommeil.
> La gauche seulement ? | La droite, elle la pose doucement. Au cas où je dormirais.
= La ronde [soir]
? Tu veilles, cette nuit ?
Toute la nuit. Les gens croient que je dors le jour par paresse. Chut. Laisse-leur ça.
> Tu dors le jour parce que… #secret + | Parce que la nuit, je marche. Quelqu’un doit bien vérifier que tout le monde dort.
> Tu as peur du noir ? | Le noir a peur de moi. Il me trouve trop calme.
! Il dort le jour parce qu’il veille la nuit, et ne s’en vante pas.
? Tu passes par où ?
Le fournil : Aubry ronfle en sol. La potière : trois chouettes, un tour qui grince. Le port. Et la fenêtre de Clarisse, au cas où la petite tousse.
> Tu connais chaque bruit ? + | Chaque. S’il en manque un, je m’arrête. S’il y en a un de trop, je cours. Oui. Je cours.
> Tu cours, toi ? | Une fois. Il y avait de la fumée chez Jehanne. J’ai couru. C’était affreux. Ils vont bien.
? Rien d’anormal, cette nuit ?
@secret Une lanterne éteinte. Je l’ai rallumée. Hermine dira « vingt-trois sur vingt-trois » demain, et elle sera contente sans savoir pourquoi.
Un hérisson. Je l’ai raccompagné. Il marchait mal. On a mis une heure.
> Tu es un héros, Eudes. + | Non. Je suis réveillé. C’est moins joli, mais ça sert plus souvent.
> Je viens avec toi. #ronde + | Alors on marche sans parler. C’est la règle. … La lune est bien, hein ?
? On fait la ronde ensemble ?
@ronde Tu marches bien. Tu ne remplis pas le silence. Tiens, prends la lanterne, elle réchauffe la main.
Écoute. Là. Tu n’entends rien ? C’est ça que je garde. Ce rien-là.
> Il est précieux. + | Mille deux cent six pavés, et rien qui dépasse. Bonne nuit, la ville.
> J’entends un ronflement. | C’est Thibaud. Il est à deux rues. Il a du coffre.
= Le courage
? Cette médaille, c’est pour quoi ?
Pour rien. J’étais assis. Un taureau a voulu passer. J’étais trop fatigué pour me lever. Il a renoncé.
> C’est du courage. #courage + | C’est de la flemme. De près, ça se ressemble beaucoup.
> Tu as eu de la chance. | Le taureau aussi. J’allais m’appuyer dessus.
! Il a arrêté un taureau en restant assis.
? Tu as déjà eu peur ?
Tous les soirs, un peu. Quand j’ouvre le volet pour partir. Je me dis : et si c’est cette nuit-là ?
> Et tu y vas. #yva + | Ben oui. Si j’attends de ne plus avoir peur, il fera jour.
> Reste au lit. | C’est ce que dit le lit. Il a de bons arguments. On en parle tous les soirs.
? Le courage, ça s’apprend ?
@yva Tu m’as dit « et tu y vas ». J’y repense, en y allant. C’est plus court, le trajet, avec une phrase.
Milo m’a demandé ça. J’ai dit : c’est comme se lever le matin, mais en pire. Il a compris.
> Bien répondu. + | Il m’a offert une bille. Je la garde dans le gantelet. C’est elle, ma vraie médaille.
> Il va t’imiter. | Il s’est assis devant une chèvre. Elle a renoncé.
? [v3] Toi, tu te battrais ?
En arène ? Avec des gens qui regardent ? J’ai ma fierté. Je me battrais mal, très lentement, et on me lancerait des coussins. … Des coussins ?
> Je t’inscris. | Non. Attends. Des coussins de quelle taille ?
> Tu te bats déjà, la nuit. + | … Personne ne me l’avait dit comme ça. Je vais m’asseoir. Debout.
= Les rêves
? Tu rêves de quoi ?
D’un lit. Je suis couché dedans, et je rêve que je dors. C’est très reposant, deux étages.
> Et au réveil ? + | Je suis debout, avec une hallebarde. Il y a toujours une petite déception.
> C’est un peu vide. | Il y a une couverture. Tu ne l’as pas vue ? Regarde mieux.
? Un rêve, cette nuit ?
J’ai rêvé que tout le monde gardait la ville, et que moi, on me gardait. Il y avait toi. Tu tenais mal la hallebarde.
> Je m’entraînerai. #hallebarde + | Le poids à gauche, la tête à droite. Le reste, c’est de l’attente.
> C’est toi qui rêves mal. | C’est possible. Je suis autodidacte.
? Tu crois aux présages ?
@hallebarde J’ai rêvé que tu la tenais bien, cette fois. Je l’ai dit à Hermine. Elle l’a noté.
Quand la brioche tombe côté beurre, il y aura une surprise. Quand elle tombe côté croûte, je la mange pareil.
> Et si elle ne tombe pas ? + | Alors c’est une bonne journée. On en a eu trois, ce mois-ci.
> Ça ne prédit rien. | Ça prédit que je vais manger. C’est arrivé à chaque fois.
= Côté rouge [chez]
? C’est… ton côté ?
Celui où il y a de la vie. Attention à la chaussette. Pas celle-là. Celle-là, oui. Elle a un nom.
> Comment elle s’appelle ? + | Gauche. L’autre s’appelle Gauche aussi. Il n’y a jamais eu de droite.
> Tu ranges, parfois ? | Le jour des inspections. J’empile. Hermine appelle ça « le rempart ».
? Une fougère dans ton casque ?
Elle a poussé pendant un congé. J’ai pris l’autre casque. On ne réveille pas quelqu’un qui pousse.
> Tu lui parles ? + | Je lui raconte la ronde. Elle fait des feuilles aux bons moments.
> Et ton casque ? | Il protège toujours une tête. Regarde : elle est très bien, là-dessous.
? [nuit] Tu ne sors pas, ce soir ?
Dans une minute. J’attends que sa respiration soit régulière. Hermine fait semblant de dormir pour que je parte tranquille.
> Bonne ronde, Eudes. + | Bonne nuit, {nom}. S’il y a un bruit, c’est moi. S’il n’y en a pas, c’est moi aussi.
> Mets un foulard. | J’ai une couverture entière en bandoulière. Tu me prends pour un débutant ?
`
//@@ bavards.js
'use strict'
Object.assign(conges7,{
 garin:['Hm.','Le fer refroidit.','Assez. J’ai parlé pour la semaine.'],
 isaure:['Va. Et rentre la tête sur les épaules.','Chut. Le petit bassinet s’endort.','Que ton heaume te garde. Et toi, garde-le.'],
 perrine:['Oh, la fournée ! Je file, je file !','Je t’ai rien dit, hein. Enfin, si. Mais non.','Ça brûle ! Pas toi. Le four.'],
 colas:['Mes poireaux s’ennuient.','Allez, file, et mange du vert.','Je te laisse, la courge me fait la tête.'],
 goulven:['Ça mord. Peut-être.','Hmpf. La mer attend.','Silence, maintenant. Les poissons écoutent.'],
 rozenn:['Le poisson, lui, n’attend pas !','File, tu me fais de l’ombre sur les maquereaux.','Allez ! Et marche droit, ça glisse.']})
Object.assign(cadeaux7,{
 garin:['Un clou forgé','Hm. C’est le premier de la journée. Le premier est toujours le meilleur. Tiens.'],
 isaure:['Une petite couverture de heaume','Elle est brodée à ton nom. Pour les nuits où tu poses la tête sans la poser vraiment.'],
 perrine:['Un tampon à brioche','C’était celui de mon tout premier étal. Il fait un soleil un peu tordu. Comme nous !'],
 colas:['Une graine sans étiquette','Je ne sais plus ce que c’est. C’est la plus belle. Plante-la où tu veux qu’il se passe quelque chose.'],
 goulven:['Un bouchon rouge','Il a flotté trente ans. Il n’a jamais coulé. Ça se transmet, ces choses-là.'],
 rozenn:['Une écaille porte-bonheur','Celle du plus gros. Garde-la dans ta botte. Ça ne sent presque pas.']})
textes7.garin=`
* [neuf] Hm. … Tu tiens ton épée comme une cuillère. C’est réparable.
* [gagne] Hm. Gagné. J’ai entendu le bruit d’ici. Bon bruit.
* [perdu] Perdu. Montre la lame. … La lame n’a rien. Donc c’est toi. Ça se redresse aussi.
* [serie] Trois de suite. Je vais finir par sourire. Recule, c’est impressionnant.
* [longtemps] Tiens. J’ai refait la poignée deux fois. Pas pour toi. Pour la poignée.
* [soir] Le feu baisse. C’est l’heure où je parle. Trois mots. Choisis bien.
* [cheval] Quatre fers. Celui de derrière chante faux. Je l’entends d’ici.
* [compagnon] {compagnon} a soufflé sur ma forge. Utile.
* [rendu] Service rendu. Hm. C’est noté. Là. *Il se tapote le front.*
* [n2] {nom}. Assieds-toi. Pas là. C’est rouge.
* [n3] Hm. *Il pousse vers toi un tabouret qu’il a manifestement fabriqué exprès.*
~ jehanne Ma sœur dit que je t’ai adressé la parole. J’ai nié.
~ milo Milo s’est nommé chevalier. J’ai signé. Il avait un document.
~ odile Odile m’a commandé des aiguilles. Des aiguilles ! J’ai cassé trois marteaux de honte.
= Sous la garde
? Il y a quelque chose de gravé, là ?
Non. … Une rayure.
> Une rayure qui rime ? #malin + | Hm. Tu n’as rien vu. Tu as très bien vu. Mais tu n’as rien vu.
> Tu devrais polir. #lisse | Hm. *Il a l’air sincèrement blessé par le mot « polir ».*
! Il grave des poèmes minuscules sous les gardes des épées.
? Et ta rayure ?
@malin « Fer du matin, main de demain. » C’est tout. C’est court. Le fer est petit.
J’en fais une par lame. Personne ne démonte la garde. C’est bien, comme ça.
> Pourquoi les cacher ? + | Parce que celui qui se bat a autre chose à lire.
> Tu les montres à Florimond ? | Hm. Non. Il mettrait une plume dessus.
? Tu en as une nouvelle ?
« J’ai chauffé la nuit pour la plier au jour. Elle a gardé la forme de tes mains. » … C’était pour une pelle.
> Une belle pelle. #pelle + | La plus belle pelle. Colas ne le sait pas. Il plante des poireaux avec un poème.
> Tu vaux mieux qu’une pelle. | Personne ne vaut mieux qu’une pelle. Essaie de creuser avec un sonnet.
! La pelle de Colas porte un poème. Colas l’ignore.
? Et la mienne, d’épée ?
Hm. Démonte la garde. Pas ici. Pas devant moi.
> Je regarderai ce soir. #regarde + | … Il fera sombre. Prends une bougie. Une bonne.
> Tu me la récites ? | Non. Le fer parle mieux. Moi, je tape.
? [n3] J’ai lu ma garde.
Ah.
> C’était très beau. + | Hm. *Il tape sur une enclume où il n’y a rien.*
> Il manque un accent. | … Tu as raison. Je refais l’épée.
= Deux feux
? Tu vis avec ta sœur ?
Elle a son four. J’ai ma forge. Au milieu, il y a la soupe. Et un petit avec une casserole sur la tête.
> Vous vous disputez ? #dispute | Elle dit que mon feu est trop fort. Je dis que le sien est trop lent. On a raison tous les deux.
> Ça doit être doux. #doux + | C’est chaud. Doux, je ne sais pas. Chaud, c’est sûr.
! Garin et Jehanne sont frère et sœur : le fer et l’argile.
? Et Milo ?
Il veut devenir chevalier. Je lui ai fait une épée en bois. C’est ma plus belle lame.
> Pourquoi en bois ? + | Parce que j’ai le temps. Le fer viendra. Rien ne presse. Rien.
> Il me défiera un jour ? #defi | Il te défie déjà. Tous les matins. Il gagne beaucoup, paraît-il.
? Jehanne casse encore ses pots ?
@doux Hier, trois. J’avais dit « pas mal ». Je ne dirai plus jamais « pas mal ».
Une fois, j’ai dit « pas mal ». Le bol est mort sur le coup.
> Dis « beau ». + | J’ai essayé dans la réserve. Le mot est sorti. Il a fait de la fumée.
> Ne dis rien. | C’est ma spécialité. Elle l’a mal pris aussi.
? Tu as dit « beau » à Jehanne ?
Hm. Oui.
> Et alors ? + | Elle a posé le vase. Elle ne l’a pas cassé. On l’a mis au milieu de la table. On mange autour. C’est très gênant. On ne le bougera pas.
> Il était vraiment beau ? | Il penchait. Elle aussi, quand elle rit. Alors oui.
= Le bruit juste
? Comment tu sais qu’une lame est bonne ?
Elle sonne. Une mauvaise lame dit « clac ». Une bonne pose une question.
> Quelle question ? #question + | « Tu es sûr ? » C’est la bonne question, avant de frapper.
> Et la mienne ? | La tienne demande : « On y va ? » Elle est jeune.
? Refais-moi le bruit.
*Il tape une fois. Toute la place se tait. Un pigeon s’excuse.*
> Encore. + | Non. Une fois. Sinon c’est de la musique.
> J’ai entendu « on y va ». #oreille + | Hm. Tu as l’oreille. C’est rare. Les autres entendent « aïe ».
! Il reconnaît chaque lame de la ville au bruit.
? Tu entends mes duels, d’ici ?
Tous. Je sais quand tu pares. Je sais quand tu te vantes : tu tapes trop haut.
> Je tape trop haut ? + | Un doigt. Descends d’un doigt. Voilà. C’était gratuit.
> Tu pourrais venir voir. | Je vois mieux d’ici. Il y a moins de monde dans mes oreilles.
? [gagne] Tu as entendu la fin ?
Le dernier coup était propre. Je n’ai pas dit « pas mal ». J’ai dit « propre ».
> Merci, Garin. + | Hm. *Il se retourne très vite. Le feu était peut-être trop vif.*
> C’est un compliment ? | C’est le plus gros. Il n’y a rien au-dessus. Range-le.
= Le marteau du père
? Il est vieux, ce marteau.
Il était à mon père. Puis à mon silence. Maintenant il est à moi.
> Ton père parlait peu ? #pere + | Il a dit onze phrases. Je les ai toutes. La plus longue, c’était : « Attention, c’est chaud. »
> Tu devrais le changer. | Hm. *Tu viens de perdre deux points d’amitié. Il t’en rend un, par politesse.*
? C’était quoi, les onze phrases ?
La première : « Tape. » La dernière : « C’est bien. » Entre les deux, neuf fois : « Encore. »
> Il était fier de toi. + | Hm. La dernière, il l’a dite à l’enclume. Mais il me regardait.
> C’est un peu sec. | C’était du fer. Ça ne pleure pas, le fer. Ça rouille un peu, le soir.
! Son père n’a dit que onze phrases. La dernière était : « C’est bien. »
? À qui iras-tu le donner, toi ?
Milo le soulève à deux mains. L’an prochain, à une. Je mesure.
> Tu lui diras quoi ? #dire + | … « Tape. » Il faut bien commencer.
> Il préfère les casseroles. | Une casserole, c’est du métal. On est sur la bonne voie.
= L’eau et le fer
? Tu te brûles souvent ?
Tous les jours. Bertrande passe à dix heures. Elle verse. Je ne dis rien. Elle ne dit rien. C’est notre meilleure conversation.
> Tu l’aimes bien. #bertrande + | *Le marteau rate l’enclume. C’est la première fois depuis neuf ans.*
> Mets des gants. | J’en ai un. L’autre main, c’est pour savoir.
? Bertrande est passée ?
@bertrande À dix heures. Elle a dit : « Il fait chaud. » J’ai répondu : « Oui. » On progresse.
À dix heures. Seize seaux. Elle en porte deux à la fois. Le monde devrait être plus reconnaissant.
> Invite-la à dîner. + | Sur l’enclume ? … Il faudrait une nappe. Odile vend des nappes.
> Porte ses seaux. | J’ai proposé. Elle a porté les seaux, et moi avec.
? Et ce dîner ?
J’ai acheté la nappe. J’ai forgé deux fourchettes. Elles se ressemblent. Je ne sais pas quoi en penser.
> C’est très bon signe. + | Hm. Milo aussi l’a dit. Il a demandé s’il pouvait garder la casserole pour la cérémonie.
> Fais-en une troisième. | Pour Milo. C’est vrai. Il mange avec son épée.
! Il a forgé deux fourchettes qui se ressemblent.
= La table-enclume [chez]
? Vous mangez là-dessus ?
Elle ne boite pas. Jehanne a voulu une vraie table. La vraie table a brûlé. L’enclume, non.
> Et le bruit ? + | Quand on pose un verre, ça sonne l’heure. Milo se lève tout le temps.
> C’est froid. | En hiver, je la chauffe. Doucement. Une fois, la soupe a bouilli toute seule.
? C’est ton écriture, dessous ?
Hm. Tu regardes sous les tables, toi. Bien. Les gens importants regardent sous les tables.
> « Reste. » C’est pour qui ? #reste + | Pour celui qui veut se lever trop tôt. Les bonnes choses refroidissent moins vite qu’on croit.
> Jehanne le sait ? | Elle a mis un vernis dessus. Pour que ça tienne. Elle ne m’a rien dit. J’ai vu le pinceau.
`
textes7.isaure=`
* [neuf] Bonsoir, tête nue. N’aie pas peur, je regarde toujours les fronts d’abord.
* [gagne] Ton heaume rit, aujourd’hui. Écoute. Non ? Moi, si.
* [perdu] Il a pris le coup pour toi. Dis-lui merci. Tout haut. Il entend mal d’une oreille.
* [serie] Trois victoires ! Il va falloir agrandir : la tête enfle d’abord, le métal suit.
* [longtemps] Te voilà. J’avais laissé ta niche ouverte.
* [soir] Parle doucement. J’en ai déjà couché six.
* [nuit] Entre. Eux dorment. Moi, je fais semblant, comme toutes les sentinelles.
* [cheval] Il faudra aussi un chapeau pour lui. Je plaisante. … J’ai pris ses mesures.
* [compagnon] {compagnon} a dormi dans le bassinet. Je n’ai pas eu le cœur de le réveiller.
* [n2] {nom}, tu tombes bien : j’hésite entre un silence et une tisane.
* [n3] Assieds-toi sur la chaise du milieu. C’est celle des histoires. Personne n’y a droit.
~ odile Odile a brodé ton prénom sur une petite couverture. Il manque encore le heaume.
~ garin.regarde Garin dit que tu lis sous les gardes. Moi, j’écris dans les fentes.
~ aubin Aubin a répété sous ma fenêtre. Le grand heaume a tremblé d’admiration.
= Le coucher des heaumes
? Tu les bordes ?
Chaque soir. Un heaume reçoit tous les coups qu’on ne voit pas. Il a bien droit à une couverture.
> C’est tendre. #tendre + | C’est technique. L’humidité, tout ça. … Et c’est tendre.
> Ce sont des casques. #metal | Et toi, tu es de l’eau dans une peau. Personne ne te le reproche.
! Chaque soir, elle borde ses vingt heaumes.
? Ils ont tous un nom ?
@tendre Lui, c’est Bernard. Il a peur de l’orage. Elle, Clémence, elle ronfle quand le vent passe par la visière.
Bien sûr. Mais je ne te les dirai que si tu promets de ne pas te moquer de Bernard.
> Bonjour, Bernard. #bernard + | … Il est très touché. Regarde comme il brille.
> Et le mien ? | Le tien n’a pas de nom : il attend de voir ce que tu feras de lui.
? Comment va Bernard ?
@bernard Il t’a réclamé. Enfin, il a grincé dans la direction de la porte.
Il a eu un orage mardi. Je l’ai mis à côté de Clémence. On n’a plus rien entendu.
> Ils s’aiment ? + | Ils se couvrent mutuellement. Je ne sais pas ce qu’il te faut de plus.
> Ils rouillent ? | Pas chez moi. Chez moi, on vieillit poli.
? J’ai trouvé un nom pour le mien.
Dis-le tout bas. Un nom, ça se verse goutte à goutte.
> Courage. #courage + | C’est un nom lourd. Il le portera bien. Il a les épaules.
> Casserole. #casserole + | … Milo sera jaloux. Et Bernard, soulagé.
> Je garde le secret. | Alors c’est un très bon nom.
= Le heaume fêlé
? Et celui-là, tout seul ?
Celui-là ne se vend pas. Celui-là ne se répare pas. Celui-là a fini son travail.
> Il a sauvé quelqu’un ? #sauve + | Oui. Une seule fois. Une fois suffit.
> Il prend la poussière. | Je le lave le premier. Toujours.
! Un vieux heaume fêlé a sauvé quelqu’un. Elle ne dit pas qui.
? Qui le portait ?
@sauve Une enfant de dix-sept ans qui se croyait immortelle. Elle courait plus vite que les autres. Elle regardait moins bien.
Quelqu’un qui a eu beaucoup de chance, et une bonne heaumière.
> C’était toi. #elle + | … Je polis des fentes toute la journée, {nom}. J’aurais dû me douter que tu regarderais au travers.
> Et la heaumière ? | Elle m’a appris le métier le lendemain. Elle disait : « Puisque tu y tiens tant, à cette tête. »
? Tu ne te bats plus ?
@elle J’ai la cicatrice sous la cornette. Elle me prédit la pluie. Le reste du temps, elle me rappelle d’être là.
Je me bats contre la rouille. C’est un adversaire patient. J’aime bien les adversaires patients.
> Ça te manque ? + | Le bruit, non. Le moment juste avant le bruit, oui. Quand on n’entend plus que son souffle.
> Tu ferais peur, encore. | Demande au chaudronnier. Non, ne lui demande pas.
! C’est elle, l’enfant sauvée par le heaume fêlé.
? [n3] Tu me montres la fêlure ?
Mets ton doigt là. Doucement. Tu sens ? C’est la largeur d’une vie. La mienne passe tout juste.
> Merci de me l’avoir montrée. + | Je te l’ai montrée pour une seule raison : attache ta mentonnière.
> J’attacherai ma mentonnière. + | Voilà. Tu es la première personne à comprendre du premier coup.
= Regarder par la fente
? On voit mal, là-dedans.
On voit peu. Ce n’est pas pareil. Quand on voit peu, on choisit.
> Que faut-il regarder ? #regard + | Les épaules. Les yeux mentent. Les épaules n’ont pas appris.
> Moi, je vois tout. | C’est ce que disait l’enfant de dix-sept ans.
? J’ai regardé les épaules.
@regard Et alors ? Elles se baissent avant le coup, n’est-ce pas ? Comme quelqu’un qui va dire une vérité.
Tu ne l’as pas fait. Ce n’est pas grave. Tu as l’air de quelqu’un qui le fera.
> Ça marche ! + | Évidemment. J’ai passé vingt ans derrière une fente. On y apprend la politesse et l’anatomie.
> C’est difficile. | Oui. Sinon, tout le monde s’en sortirait, et je vendrais des chapeaux.
? Une autre leçon ?
Respire par le nez. Dans un heaume, la peur fait de la buée.
> Et si j’ai peur quand même ? #peur + | Alors laisse la buée. On est deux à se cacher derrière. Toi et elle.
> Je n’ai jamais peur. | Quel ennui. Et quel mensonge bien poli.
? La buée ne part pas.
@peur Bien. Ça veut dire que tu respires encore. C’était tout le sujet.
Fais un trou plus grand. Ou une peur plus petite. Le trou, c’est quatre pièces.
> Va pour le courage. + | C’est moins cher. Et ça s’use moins vite.
> Va pour le trou. | Homme ou femme de bon sens. Apporte-le demain.
= Les vœux
? Tu as fait des vœux ?
Trois. Le silence, je l’ai rompu en vendant. La pauvreté, elle s’en charge. La patience, je la tiens encore.
> Et la cornette ? #cornette + | Elle me donne de l’élan. Par grand vent, je prends le virage de la fontaine sans bouger les pieds.
> Tu t’ennuies ? | Avec vingt enfants de fer ? Jamais.
! Elle a rompu le vœu de silence le jour de sa première vente.
? La cornette, par grand vent ?
@cornette La semaine dernière, j’ai décollé d’un pouce. Eudes a vu. Il a cru qu’il rêvait. Je n’ai pas démenti.
Je la plie. Une sœur qui s’envole, ça fait des histoires.
> Je veux voir ça ! + | Reviens un jour de tempête. Apporte une corde. Et de la discrétion.
> C’est dangereux. | C’est surtout vexant : on arrive toujours avant ses pieds.
? Tu pries pour moi ?
Avant chaque duel. Une petite prière, très courte : « Qu’il tienne. » Je parle du rivet.
> Et pour moi ? + | Pour toi aussi. Mais pour toi, je dis : « Qu’elle rentre, cette tête. » Têtue ou pas.
> Prie pour l’autre. | Je le fais aussi. J’ai deux genoux.
= La lettre sans adresse [chez]
? À qui est cette lettre ?
À qui viendra la chercher. Elle a dix ans. Elle attend bien, pour son âge.
> Je peux la lire ? #lettre + | La première ligne. « Regarde par la fente avant de regarder par l’épée. » Le reste, c’est pour quand tu auras vieilli d’un duel.
> Tu devrais l’envoyer. | Où ? À l’adresse de quelqu’un de prudent ? Je n’en connais pas.
? [gagne] J’ai vieilli d’un duel.
@lettre Alors, deuxième ligne : « Si tu gagnes, ôte ton heaume tout de suite. L’autre doit voir que tu n’étais qu’une personne. »
Deuxième ligne, alors : « Une victoire pèse le poids d’un heaume. Pose-la avant de dormir. »
> C’est beau. + | C’est surtout ce qu’on aurait dû me dire. On écrit toujours à soi, avec une autre adresse.
> Et la fin ? | La fin dit : « Reviens boire une tisane. » Tu vois, tu fais déjà les choses dans le désordre.
? La tisane, c’est maintenant ?
C’est de la verveine et un peu de limaille. Je plaisante. … Je crois.
> À Bernard ! #bernard2 + | À Bernard. Et à toi. Et à l’enfant de dix-sept ans. Elle aurait bien ri.
> Je passe mon tour. | Sage décision. Tu vieillis vite.
`
textes7.perrine=`
* [neuf] Oh ! Une tête nouvelle ! Tu fais… attends… une demi-brioche de haut en plus que ma sœur. C’est grand !
* [gagne] TU AS GAGNÉ ! J’ai crié si fort que le levain est monté tout seul !
* [perdu] Oh, pauvre petit chou. Pas de honte. Même la pâte, on lui tape dessus, et regarde comme elle finit.
* [serie] Trois de suite ! Je fais une brioche à trois têtes ! Non ? Trop ? Je la fais quand même !
* [longtemps] Mais où étais-tu ? J’ai compté : deux cent douze brioches ! C’est long, deux cent douze brioches !
* [matin] Tu arrives pile pour les chaudes. Fais semblant d’hésiter, j’adore ça.
* [soir] Il me reste trois croûtons et un secret. Tu veux quoi en premier ?
* [cheval] Il a léché la vitrine. Il a bon goût. La vitrine aussi, maintenant.
* [compagnon] {compagnon} a mangé une miette. J’ai pleuré de joie. Je pleure pour rien, ne t’inquiète pas.
* [rendu] Avec le service que tu m’as rendu, je te dois au moins une demi-fournée de gratitude !
* [n2] {nom} ! Ma tête préférée ! Je dis ça à tout le monde, mais toi, je le pense à treize sur douze !
* [n3] Viens derrière le comptoir. Toi, tu as le droit de voir la vraie recette. Enfin, un tiers.
~ nine Nine m’a dit de ne pas te dire ce qu’elle m’a dit de toi. C’était gentil ! Zut.
~ garde2 Eudes a encore acheté une brioche « pour un ami ». L’ami, c’était l’autre main.
~ basile Basile nourrit ses oiseaux avec mes croûtons. Ils ne chantent plus. Ils font la sieste.
= Un secret par jour
? Tu sais garder un secret ?
Oui ! Jusqu’à midi. Après, j’ai faim, et ça sort.
> Raconte ! #bavard + | Colas parle à une courge. Elle s’appelle Marguerite. OH NON. C’était un secret de demain !
> Garde-le, alors. #discret | Tu… tu veux que je le GARDE ? Dedans ? Tout l’après-midi ? Quel courage tu me demandes.
! Perrine garde un secret jusqu’à midi. Pas au-delà.
? Et mon secret à moi ?
@discret J’ai tenu ! Jusqu’à onze heures cinquante-huit. C’est un record. Aubry m’a serré la main.
Quel secret ? Tu en as un ? Dis-le. Non, ne le dis pas. Si, dis-le. Oh, je transpire.
> J’ai peur des oies. #oies + | … Des OIES ? Je ne dirai rien. Rien. *Elle court vers la fontaine.*
> Je n’en ai pas. | Tout le monde en a un. Le tien est sous le col. Il gratte.
? Tu as parlé des oies ?
@oies À une seule personne ! À Nine. … Donc à toute la ville. Mais avec beaucoup de tendresse !
Non ! Quelles oies ? Il y a des oies ? On ne me dit rien, à moi !
> Je te pardonne. + | Oh, merci ! Tiens, une brioche. Et tiens, une oie. En sucre. J’essaie de t’habituer.
> On ne se parle plus. | D’accord. … Une minute, c’est long. On se reparle ?
! Elle a tout raconté pour les oies. Avec tendresse.
= Aubry, à trois heures du matin
? Ton mari dort, là ?
Debout. Dans la farine. Si tu passes derrière, ne crie pas : il croit que c’est l’aube.
> Il se lève à quelle heure ? #aube + | Trois heures. Il dit bonjour au four. Moi, il me dit bonjour vers midi, quand il me reconnaît.
> Réveille-le. | La dernière fois, il a pétri mon bras. Il était très bien, mon bras. Aéré.
? Comment vous vous êtes connus ?
Il livrait du pain. J’ai ouvert la porte. Il a dit : « Vous sentez la fleur d’oranger. » C’était moi, la brioche. Je veux dire : j’en avais une dans la poche.
> C’est adorable. + | Il m’a demandé ma main. J’avais encore la brioche dedans. Il a eu les deux.
> Tu avais une brioche en poche ? | J’en ai toujours une. En cas de coup de foudre.
? Vous vous voyez quand ?
Entre deux heures quarante et trois heures. Lui se lève, moi je me couche. On se croise dans l’escalier. C’est notre moment.
> Vingt minutes ? #vingt + | On danse. En chaussettes. Si tu le répètes, je… je le répéterai aussi, de toute façon.
> C’est triste. | Triste ? On n’a jamais eu le temps de se disputer !
! Perrine et Aubry dansent en chaussettes, à trois heures moins vingt.
? Vous avez dansé, cette nuit ?
@vingt Une valse. Il s’est endormi au deuxième tour. J’ai continué toute seule. Il suivait très bien.
Il a dormi, j’ai dansé, on a eu chacun ce qu’on voulait.
> Offre-lui une sieste. + | Un dimanche entier ! C’est une idée magnifique. Je lui dirai quand il sera réveillé. Dimanche, donc.
> Apprends-lui à dormir assis. | Il sait déjà. Il sait aussi à genoux, et en équilibre sur un sac.
= La mesure de toute chose
? Tu comptes tout en brioches ?
Évidemment ! Une brioche, c’est une main. Quatre, un bras. L’hôtel de ville fait deux mille cent brioches sans la girouette.
> Et moi ? #mesure + | Onze et demie. Tu te tiens mal : redressé, tu ferais douze.
> Et le mètre ? | Le mètre, c’est froid. Tu as déjà mangé un mètre, toi ?
? Et le temps, en brioches ?
Une heure, trois fournées. Une vie, on ne compte pas : on laisse lever.
> C’est de toi ? + | C’est de ma mère. Elle le disait en se trompant dans la farine.
> Et l’amour ? | Treize à la douzaine. Toujours. Sinon, c’est du commerce.
? Et la distance jusqu’à la mer ?
Quatre mille huit cents. J’ai essayé pour de vrai. Les mouettes ont faussé la fin.
> Il en restait combien ? + | Une. Je l’ai mangée en regardant l’eau. C’était la plus longue brioche de ma vie.
> Tu as perdu des brioches ! | J’ai gagné quarante mouettes. Elles viennent encore le jeudi.
= La recette
? C’est quoi, ton ingrédient secret ?
Il y en a trois. Le beurre, tout le monde le sait. Le deuxième, Aubry croit le savoir. Le troisième, je ne le sais plus.
> Tu l’as oublié ? #oubli + | Je l’avais écrit. Sur un sac. On a vendu le sac. Depuis, je mets un peu de tout ce que j’aime.
> Dis-moi le deuxième. | Du miel. OH ! C’est toi, tu fais des yeux, et hop, ça sort !
! La vraie recette était écrite sur un sac, et le sac a été vendu.
? Tu as retrouvé le sac ?
Guilhem l’avait ! Il s’en servait de chapeau. On ne lit plus qu’un mot : « rire ».
> « Rire » ? #rire + | C’est écrit ! Soit c’est « rire », soit c’est « farine » avec un trou. J’ai essayé les deux.
> C’est « farine ». | Peut-être. Mais la fournée où j’ai ri, on en a vendu le double.
? Alors, tu ris en pétrissant ?
@rire Tous les matins ! Aubry croit que je me moque. Je lui dis que c’est pour la mie.
Quand j’y pense. Quand je n’y pense pas, on obtient du pain. C’est bien aussi, le pain.
> Je peux goûter ? + | Oh oui ! … Alors ? Elle est comment ? Dis « drôle ». Dis « drôle », s’il te plaît.
> Et quand tu es triste ? | Je fais des bretzels. Ils se prennent dans leurs propres bras.
! Quand elle est triste, elle fait des bretzels.
= Les invendus
? Que deviennent les brioches du soir ?
Je les perds. Je suis très distraite. Je les perds devant la porte de gens qui n’ont pas dîné.
> Distraite, hein. #distraite + | Très. C’est terrible. Hier, j’ai perdu un panier entier. Avec un ruban.
> Tu pourrais les vendre. | Oui. Mais je mesure tout en brioches, et ça, ça n’avait plus de mesure.
? Quelqu’un t’a remerciée ?
Une fois. J’ai trouvé une fleur dans le panier vide. J’ai pleuré dedans. Du coup, le panier a fleuri. Non, ça, c’est faux. Mais ça aurait pu.
> Je peux porter le panier ? #panier + | Tu ferais ça ? Il faut marcher sans bruit et partir vite. Comme un voleur, mais à l’envers.
> Qui a mis la fleur ? | Je le sais. Je le garde. Même après midi. Celui-là, je le garde.
! Le soir, elle « perd » ses brioches devant les bonnes portes.
? [soir] On livre, ce soir ?
@panier Trois paniers ! Toi, la rue du haut. Moi, celle du bas. Rendez-vous dans une brioche et demie.
Il en reste deux. Une pour quelqu’un. Et une pour quelqu’un d’autre. Tu vois, j’ai été vague !
> En route. + | Voleuse à l’envers, voleur à l’envers. Voilà, c’est notre nom de bande.
> Je fais le guet. | Parfait. Si Eudes arrive, dis-lui qu’il n’en reste plus. Il fera demi-tour en pleurant.
`
textes7.colas=`
* [neuf] Toi, tu ne manges pas assez de vert. Ça se voit aux oreilles.
* [gagne] Gagné ! J’avais parié un navet. Je suis riche d’un navet !
* [perdu] Perdu ? La terre aussi, l’hiver, on croit qu’elle a perdu.
* [serie] Trois ! Comme mes soupes ! Je les ai prévenues.
* [longtemps] Te voilà ! Les radis ont eu le temps de monter en graine et de se marier.
* [matin] Rosée sur la laitue, chance dans la journée. Touche. Non, celle-là, elle est timide.
* [soir] Il me reste des poireaux et de la mauvaise humeur. Les poireaux sont en promotion.
* [cheval] Il a regardé mes carottes. On s’est compris. Une. Une seule.
* [compagnon] {compagnon} a creusé un trou exactement où j’allais creuser. On l’engage ?
* [n2] {nom} ! J’ai gardé la plus grosse. Ne dis rien aux autres courges.
* [n3] Viens, je te présente à Marguerite. Elle ne reçoit plus grand monde.
~ perrine.bavard Perrine t’a parlé de la courge ? … Je ne lui dis plus jamais rien. Elle est à midi pile, celle-là.
~ thibaud Thibaud dit que ma soupe manque de fromage. Il dirait ça d’un seau d’eau.
~ garin.pelle Garin me demande tous les jours si la pelle va bien. C’est une pelle ! Elle creuse !
= La balance
? Ta balance penche, non ?
C’est le vent.
> On est à l’abri. #oeil + | C’est… un vent de l’intérieur. Bon. Un pouce. J’appuie d’un pouce. Mon père appuyait des deux.
> Ah, le vent. #naif | Voilà quelqu’un de bien élevé. Tiens, un radis. Pesé sans vent.
! Colas appuie sur la balance. D’un seul pouce.
? Le vent est tombé ?
@oeil Depuis que tu m’as regardé comme ça, je n’arrive plus à appuyer. Mon pouce a honte. Je le garde dans la poche.
Tout à fait. Regarde : bien droit. … Pourquoi tu regardes mon pouce ?
> C’est honnête. + | C’est ruineux. J’ai rendu trois poireaux à Bertrande. Elle ne les avait jamais réclamés. C’est ça le pire.
> Il va revenir. | Le vent ? Sûrement. C’est la saison.
? Et le pouce ?
J’ai fait le calcul. En quinze ans, j’ai pris au monde une demi-charrette de légumes. Alors chaque lundi, j’en oublie une brouette devant l’hospice.
> C’est une belle dette. #dette + | Je l’aurai remboursée dans onze ans. J’espère qu’ils aiment la courge.
> Personne ne le savait. | Les carottes le savaient. On ne ment pas devant une carotte.
! Il rembourse ses pouces de balance en brouettes anonymes.
= Marguerite
? Tu parles à qui ?
À personne. À une courge. À Marguerite. C’est venu dans cet ordre-là.
> Bonjour, Marguerite. #marguerite + | Elle est flattée. Regarde, elle a pris des couleurs. Enfin, une. L’orange.
> C’est une courge. | Et toi, tu es quoi ? De l’eau, des os et un chapeau. On ne va pas se vexer pour ça.
? Pourquoi elle, et pas une autre ?
Elle a poussé seule, au milieu des oignons. Personne ne l’avait semée. J’ai trouvé ça poli.
> Elle te répond ? #repond + | Le silence d’une courge, c’est très varié. Il y a le silence « oui », le silence « non », et celui qui veut dire « arrose-moi ».
> Tu vas la manger ? | *Il couvre les flancs de la courge avec ses deux mains.* Pas DEVANT elle !
? Comment va Marguerite ?
@marguerite Elle a demandé si tu avais gagné. Je traduis, hein.
Elle devient grosse. Elle ne passe plus la porte. J’ai commencé à agrandir la porte.
> Inscris-la au concours ! #concours + | Elle ? Au concours de courges ? Devant tout le monde ? … Il lui faudrait un ruban.
> Il y a une limite. | À l’amour ? Ou aux portes ?
? Et ce concours ?
@concours DEUXIÈME ! Derrière une betterave ! Une betterave, au concours de courges ! On a déposé une réclamation. Clarisse examine.
On n’y est pas allés. Elle n’aimait pas l’idée d’être pesée. À cause du vent.
> Pour moi, elle est première. + | Je le lui ai dit. Elle a fait le silence « oui ». Le plus rond de tous.
> Une betterave ? | Une betterave ! Avec un faux papier !
! Marguerite a fini deuxième, derrière une betterave.
= Trois soupes
? Vous vivez à trois, dans la maison ?
Moi, Thibaud, Martin. Trois lits, trois soupes, une seule cuillère en argent. On se la vole.
> Pourquoi trois soupes ? #soupes + | Parce qu’un soir, quelqu’un a mis du fromage bleu dans mon potage de printemps. Je ne dirai pas qui. C’est Thibaud.
> C’est sympathique. | C’est bruyant. Martin parle à son cheval en dormant. Thibaud ronfle en gruyère.
? C’est quoi, « l’affaire du poireau » ?
Chut. Pas ici. … Un poireau a disparu. Un beau. Le lendemain, Martin sentait le poireau.
> Il l’a mangé ? #enquete + | Pire. Il l’avait donné au cheval. Le cheval ne l’a pas aimé. Il l’a RENDU.
> Tu as des preuves ? | J’ai une odeur. Devant un tribunal de légumes, c’est suffisant.
? Vous mangez toujours séparés ?
@enquete Depuis que tu as posé la question, Martin a avoué. Il a pleuré. J’ai pleuré. Thibaud a mis du fromage sur nos larmes.
Trois bols, une table. On ne se regarde pas. On se passe le sel, quand même. On n’est pas des sauvages.
> Faites une soupe ensemble. #ensemble + | … Une seule marmite ? Il faudrait un traité. Avec des annexes.
> Ça finira mal. | Ça finit toujours par la vaisselle.
? Et la soupe commune ?
@ensemble Mes poireaux, son comté, le pain de Martin. On a mangé sans rien dire. Puis Thibaud a dit : « Il en reste ? » C’est la plus belle phrase de ma vie.
Un jour. Peut-être. Quand les poireaux auront des dents.
> J’aimerais goûter. + | Reviens un soir. Frappe trois fois : une par cuisinier. Sinon, il y a des jaloux.
> Il en reste ? + | … Il en reste. Il en restera toujours pour toi. Ne me fais pas renifler dans les oignons.
! Les trois soupes n’en ont fait qu’une, un soir.
= La pelle
? Elle est belle, ta pelle.
Hein ? C’est Garin. Il l’a faite trop bien. J’ose à peine la salir. Du coup, je plante à la main.
> Regarde sous le manche. #manche + | Sous le… Il y a des lettres. Je lis lentement. « J’ai chauffé la nuit »… C’est un mode d’emploi ?
> Salis-la. | Tu as raison. Une pelle propre, c’est une promesse pas tenue.
? Tu as lu la fin ?
@manche Je l’ai lue à Marguerite. Elle n’a rien dit. Moi non plus. On a regardé la pelle pendant une heure.
Quelle fin ? Elle a une fin, une pelle ? C’est le bout, non ?
> Remercie-le. + | J’ai essayé. J’ai dit : « Bonne pelle. » Il a dit : « Hm. » On s’est serré la main très longtemps.
> C’est un poème. | Alors je plante des poèmes. Ça expliquerait les artichauts.
! Il a trouvé le poème, sous le manche de sa pelle.
= Le rêve de Colas
? Tu voudrais faire quoi, plus tard ?
On est plus tard. J’ai soixante et un hivers dans les genoux. … Un champ. À moi. Avec une clôture bleue.
> Pourquoi bleue ? #bleu + | Pour que le ciel sache où s’arrêter.
> C’est grand, un champ. | Je commencerais par un coin. Tous les champs ont commencé par un coin.
? Et ce champ ?
@bleu J’ai acheté la peinture. Je n’ai pas encore le champ. Mais la peinture est superbe.
J’économise. Dans une citrouille. C’est la seule banque qui sent bon.
> Je t’aiderai à planter la clôture. #cloture + | Toi ? Avec tes gants de duel ? … Il faudra des piquets bien droits. Pas ceux de Pernelle.
> La peinture va sécher. | Pas si je la remue tous les soirs. Je la remue tous les soirs.
? [n3] Tu as trouvé ton coin ?
@cloture Derrière les remparts. Trois pas sur quatre. J’ai planté le premier piquet. Il est de travers. Il t’attend.
Derrière les remparts. Trois pas sur quatre. On dirait un mouchoir. C’est mon mouchoir.
> Trois pas, c’est un début. + | Marguerite a déjà choisi sa place. Plein sud. Elle a des goûts de princesse.
> Et la première graine ? + | Je ne sais pas ce que c’est. L’étiquette est partie. C’est mieux. On verra bien qui arrive.
`
textes7.goulven=`
* [neuf] Hmpf. Ton ombre. Elle est sur mon bouchon.
* [gagne] Gagné, à ce qu’on dit. Les poissons s’en moquent. Moi, un peu moins.
* [perdu] Bah. Moi, je perds contre des sardines. Tous les jours. On s’y fait.
* [serie] Trois. Même la mer fait des séries. Après, elle se calme.
* [longtemps] T’étais où. … C’est pas une question. J’ai gardé la place, c’est tout.
* [matin] La mer est plate comme une excuse.
* [soir] C’est l’heure où ça mord. Ou pas. Assieds-toi. Ou pas.
* [nuit] La lune, elle appâte sans payer. Regarde-moi ça.
* [cheval] Il a bu dans mon seau. Y avait un poisson dedans. Ils se sont regardés.
* [compagnon] {compagnon} me fixe. Je le respecte. Il sait attendre.
* [n2] Hmpf. {nom}. *Il pousse son seau. Il y a une place, maintenant.*
* [n3] T’as froid ? Prends l’écharpe. Elle pique. C’est pour ça qu’on s’en souvient.
~ rozenn Elle t’a parlé de moi, la poissonnière ? … Je demande pour savoir. Pour rien.
~ yann Le petit a encore brodé quelque chose. Il l’a caché dans son dos. Il a un grand dos.
~ nine Nine dit que je pleure. C’est les embruns. Il y a des embruns partout.
= Le silence
? Ça mord ?
Ça réfléchit.
> Je peux m’asseoir ? #assis + | Hmpf. *Il ne dit pas non. Chez lui, c’est un tapis rouge.*
> Tu en as pris combien ? | Aujourd’hui ? Aucun. Hier ? Aucun. Mais des beaux.
? On ne parle pas ?
On parle. Écoute. … Là. Ça, c’était une bonne phrase.
> C’était une mouette. #mouette | C’est ce que je dis. Elle va droit au but.
> J’ai entendu. #ecoute + | Bien. La plupart des gens font du bruit pour ne pas entendre qu’ils sont là.
? *S’asseoir sans rien dire*
*Vous regardez le bouchon. Le bouchon vous regarde. Une demi-heure passe, assise, elle aussi.*
> … + | C’était une bonne conversation. On la finira demain.
> Bon, j’y vais. | T’as tenu un moment. Le précédent avait éternué.
! Avec lui, le silence compte comme une conversation.
? *S’asseoir encore*
@ecoute J’ai rien à te dire. C’est bien que tu sois là pour l’entendre.
Le vent a tourné. Toi aussi, un peu. T’as moins de hâte qu’avant.
> C’est grâce à toi. + | Hmpf. C’est grâce au tabouret. Il est inconfortable. Ça oblige à penser à autre chose.
> J’ai mal au dos. | C’est comme ça que ça commence, la sagesse.
= Le Grand Bleu
? C’est vrai, l’histoire du gros poisson ?
Qui en parle ?
> Toute la ville. #ville | Alors toute la ville se trompe. Il était plus gros.
> Personne. Je demande. #demande + | … Il s’appelait pas « gros ». Il s’appelait le Grand Bleu. Trente ans qu’on le cherchait. Elle et moi.
! Pendant trente ans, il a cherché le Grand Bleu avec Rozenn.
? Tu l’as vu, le Grand Bleu ?
@demande Je l’ai tenu. Là, contre la barque. Un œil grand comme une assiette. Il m’a regardé. Pas comme un poisson. Comme quelqu’un.
Je l’ai vu. Il m’a vu aussi. C’est tout.
> Et tu l’as pris ? #pris + | J’avais le couteau. J’avais la corde. J’avais trente ans de promesses. … J’ai coupé la corde.
> Impossible. | C’est ce qu’elle a dit. Avec d’autres mots. Plus salés.
? Pourquoi l’avoir relâché ?
@pris Parce qu’après lui, on aurait cherché quoi ? … Et puis il était vieux. Il avait des vieux hameçons plein la bouche. Personne ne les avait enlevés. Moi, je les ai enlevés.
Parce que. Y a des choses, si tu les attrapes, t’as plus rien.
> Rozenn sait tout ça ? #sait + | Elle sait que je l’ai lâché. Elle sait pas pourquoi. J’ai dit : « La corde a cassé. » Trente ans que je répare des cordes. Elle m’a cru cinq minutes.
> Tu as bien fait. | Hmpf. Va le lui dire. Prends un bouclier.
! Il a relâché le Grand Bleu et menti : « La corde a cassé. »
? Tu ne lui as jamais dit la vérité ?
@sait J’ai écrit. Sur un dessin. En bas. En tout petit. Elle a de mauvais yeux.
Elle dort de l’autre côté du mur. Ça fait loin, un mur.
> Donne-lui le dessin. #dessin + | … Et si elle le lit ? … C’est bien le problème. Elle le lira.
> Frappe au mur. #mur | On frappe. Tous les soirs. Elle trois, moi deux. Ça veut dire bonsoir. Ça ne veut dire que bonsoir.
? Et le dessin ?
@dessin Je l’ai glissé sous sa porte. Il est revenu. Elle avait corrigé la nageoire. … Et elle avait écrit : « Imbécile. » Au crayon. Au crayon, {nom}. Ça s’efface, le crayon.
Il est toujours là. Il jaunit. Moi aussi.
> C’est bon signe. #bonsigne + | Tu crois ? J’ai relu « imbécile » quarante fois. La boucle du « b » est gentille.
> Efface-le. | T’es fou. C’est la première lettre qu’elle m’écrit en neuf ans.
! Rozenn a renvoyé le dessin, corrigé, avec un mot : « Imbécile. »
? [n3] Tu vas aller la voir ?
@bonsigne Elle met un couvert de plus. Le petit me l’a dit. Une assiette bleue. Je me rase. Deux fois. Je me suis coupé. J’y vais pas. J’y vais. Demain.
Demain. Je dis « demain » depuis neuf ans. C’est mon mot le plus propre.
> Je t’accompagne jusqu’à la porte. #porte9 + | … Six pas. Y a six pas entre nos deux portes. J’ai traversé des tempêtes plus courtes.
> Apporte une corde. | … Une corde. Bien solide. Elle rira. Ou elle me pendra avec. Dans les deux cas, on se sera parlé.
? Tu as fait les six pas ?
@porte9 J’ai frappé. Elle a ouvert. Elle a dit : « T’es en retard. » J’ai dit : « Neuf ans. » Elle a dit : « La soupe est chaude. » … Voilà. C’est tout. J’ai mangé trois assiettes.
J’ai frappé. Elle a ouvert. On a regardé nos pieds. Puis la soupe. La soupe était bonne.
> Et le Grand Bleu ? + | Elle a dit : « Moi aussi, je l’aurais lâché. » Trente ans, neuf ans, et une phrase. La mer, à côté, c’est simple.
> Ça me réchauffe. + | Hmpf. C’est les embruns. T’en as aussi, toi. Là, au coin.
! Il a fait les six pas. Elle a dit : « La soupe est chaude. »
= Le petit
? Yann est ton fils ?
À ce qu’il paraît. Il est deux fois plus large. Je ne sais pas où il a pris tout ça.
> Il te ressemble. #fils + | Il parle peu, il tire fort, il fait semblant de rien. Hmpf. Le pauvre.
> Il travaille dur. | Il porte des caisses. Et des messages. Les messages sont plus lourds.
? Il porte des messages ?
« Ton père a froid ? » « Dis à ta mère que non. » « Dis à ton père qu’il ment. » Douze allers-retours par jour. C’est pour ça, les mollets.
> Pauvre Yann. #pauvre + | Je sais. Je lui ai tricoté un bonnet. Il l’a mis en plein été. Il a rien dit. Il est bien, le petit.
> Parlez-vous directement ! | T’as déjà essayé de traverser un mur avec la bouche ?
? Tu sais qu’il brode ?
Évidemment. C’est moi qui laisse les fils de couleur dans son seau. Il croit que c’est sa mère. Elle croit que c’est lui.
> Tu devrais lui dire. #fier + | Quoi donc ? Que ses phares sont plus beaux que les vrais ? Il le verra bien à ma tête. Je travaille ma tête.
> C’est curieux, un docker qui brode. | Pas plus qu’un pêcheur qui relâche.
! Goulven laisse en secret des fils à broder dans le seau de Yann.
? Tu lui as dit, pour ses broderies ?
@fier J’ai dit : « C’est droit. » Il a rougi. Il fait deux têtes de plus que moi et il a rougi. J’ai dû aller regarder la mer.
J’ai accroché son phare au-dessus du poêle. Il est passé. Il l’a vu. Il a posé une caisse. Deux fois la même.
> Bravo, Goulven. + | Hmpf. Chante pas victoire. J’ai encore quarante ans de compliments en retard.
> « C’est droit » ? | Chez nous, c’est une déclaration.
= Pas une tasse, deux [chez]
? Pourquoi deux tasses ?
Une casse, l’autre reste. C’est pratique.
> Elle n’est jamais sale. #tasse + | … Tu regardes les tasses, toi. *Il la remet à sa place, l’anse tournée vers le mur.*
> Bonne idée. | Hmpf. Voilà quelqu’un qui sait ne pas voir.
? Je peux m’en servir ?
@tasse Non. … Prends la mienne. Moi, je boirai dans le seau.
Non. Celle-là attend.
> Elle attend bien. + | Neuf ans. Pas une ébréchure. Elle est plus solide que moi.
> Je bois debout. | Bois assis. Au moins, on sera deux à être mal installés.
? *Boire le café en silence*
*Le poêle craque. Derrière le mur, quelqu’un pose une casserole. Il sourit dans sa barbe, croyant que la vapeur le cache.*
> … + | Hmpf. Reviens quand il pleut. C’est mieux, quand il pleut.
> Elle est tout près. + | Une planche et demie. J’ai mesuré. Pour l’étagère.
`
textes7.rozenn=`
* [neuf] APPROCHE ! Pas si près. Voilà. Regarde cet œil : vif ! Pas le tien, celui du bar !
* [gagne] ON A GAGNÉ ! Oui, « on » ! J’ai crié, ça compte !
* [perdu] Perdu ? Mange du maquereau. Le maquereau n’a jamais perdu, il a juste changé de camp.
* [serie] TROIS ! Je baisse mes prix ! Non. Je les monte ! Non. Je t’embrasse !
* [longtemps] Tu m’as manqué, espèce de courant d’air ! Tiens, porte ça, ça te réchauffera !
* [matin] Tout frais du matin ! Le poisson. Moi, je suis de la semaine.
* [soir] Je n’ai plus de voix et plus de soles. Reste à savoir laquelle je regrette.
* [cheval] Il renifle ma raie. Il a du nez. La raie aussi, d’ailleurs, mais dessous.
* [compagnon] {compagnon} a volé une sardine ! … Avec élégance. Je la mets sur ton compte. Je plaisante. À moitié.
* [n2] {nom} ! Viens là que je te crie dessus un peu, ça fait du bien !
* [n3] Avec toi, je peux parler bas. Attends, je cherche le bouton. … Voilà. Bas.
~ goulven.ecoute Il t’a laissé t’asseoir ? À côté de lui ? … Il parlait de moi ? Je m’en moque. Il parlait de moi ?
~ yann Mon Yann m’a dit que tu étais « bien ». C’est son mot le plus long.
~ colas Colas m’a échangé un turbot contre une courge. Il a pleuré. Moi, j’ai la courge.
= La voix
? Tu cries toujours comme ça ?
CRIER ? Je murmure, là ! Viens un jour de tempête, tu verras quand je m’adresse au large !
> Apprends-moi ! #crier + | Le secret, c’est le ventre. Tu penses à un poisson qu’on t’a volé, et tu laisses SORTIR.
> Un peu moins fort ? #bas | Moins fort. D’accord. MOINS FORT ! C’est mieux ?
? J’ai pensé au poisson volé.
@crier Et ? Ouvre. Vas-y. … Ah oui. Une mouette est tombée. C’est un excellent début.
À quel poisson ? On m’a volé un poisson ?
> Encore ! + | ENCORE ! Voilà ! On nous a entendus à la taverne ! Ondine a cru à une commande !
> J’ai perdu ma voix. | C’est qu’elle est sortie. Elle rentrera. La mienne rentre jamais.
? Tu parles bas, parfois ?
Avec les anguilles. Elles sont sensibles.
> Et avec les gens ? #douce + | Une fois par an. La nuit. Contre le mur. … Oublie ça. MAQUEREAUX FRAIS !
> Montre. | *Elle essaie. Trois passants s’arrêtent, inquiets. On lui demande si elle est malade.*
! Il lui arrive de parler tout bas, contre un mur.
= Le mur mitoyen
? Qui habite à côté ?
PERSONNE. Un pêcheur. C’est pareil.
> Goulven ? #nom + | Ne dis pas ce nom devant le poisson. Il se met à dériver.
> Un voisin calme ? | Calme ? Il tousse à deux heures, il bouge sa chaise à quatre. Je n’écoute pas ! C’est le mur qui raconte.
? Tu frappes au mur, le soir ?
Trois coups. Pour les mites.
> Et les deux coups en réponse ? #coups + | Des mites très bien élevées. … Et ponctuelles. Neuf heures vingt. Si c’est neuf heures vingt et une, je ne dors pas.
> Ça marche ? | Très bien. Je n’ai pas une mite. J’ai autre chose.
! Trois coups au mur chaque soir. Deux coups lui répondent.
? Il s’est passé quoi, avec Goulven ?
@coups Trente ans de mariage, une barque, un seul rêve. Et un soir il rentre, il pose sa casquette, et il me dit : « La corde a cassé. »
Une corde. C’est l’histoire d’une corde. On ne va pas en faire un filet.
> Elle n’avait pas cassé. #coupee + | Évidemment qu’elle n’avait pas cassé ! C’est MOI qui l’avais tressée ! Elle était COUPÉE. Net. Je sais lire une corde, moi.
> Les cordes cassent. | Pas les miennes. PAS. LES. MIENNES.
? Tu lui en veux du poisson ?
@coupee Du poisson ? Bah ! Il pouvait l’épouser, le poisson ! Je lui en veux du mensonge. Une petite phrase de rien. Elle a tenu neuf ans entre nous, celle-là. Plus solide que ma corde.
Je lui en veux de sa casquette. Il l’a posée si doucement. Comme on pose une excuse.
> S’il te disait la vérité ? #verite + | … Je l’engueulerais. Très fort. Très longtemps. Puis je mettrais le couvert.
> Neuf ans, c’est long. | C’est court, à côté de trente. Je fais des soustractions, la nuit.
! Elle ne lui reproche pas le poisson, mais le mensonge.
? Et s’il l’avait écrit quelque part ?
@verite … Un dessin. Sous ma porte. La nageoire était fausse, je l’ai refaite. Et en bas, écrit pour les fourmis : « Je ne pouvais pas. Pardon, R. » Tu le savais, toi. TU LE SAVAIS !
Il écrit mal. Il écrit petit. Il écrit peu. Mais il écrit, tu dis ?
> Tu as répondu quoi ? #repondu + | « Imbécile. » Au crayon. J’avais une plume. J’ai choisi le crayon. Tu comprends ce que ça veut dire, un crayon ?
> Mets une assiette de plus. #assiette + | Elle y est déjà. La bleue. Depuis neuf ans. J’ai toujours dit que c’était pour l’équilibre de la table.
? [n3] Il est venu ?
@assiette Il est venu. Rasé de travers. Avec une CORDE. Il a dit : « Je l’ai coupée. » J’ai dit : « Je sais. » On a mangé. Yann a regardé son assiette pendant tout le repas. Il pleurait dans la soupe. Elle était parfaite.
Il est resté devant la porte un quart d’heure. J’ai compté ses respirations. Puis j’ai ouvert. Il fallait bien que quelqu’un respire normalement.
> Et maintenant ? + | Maintenant, on refrappe au mur. Mais de la même main, du même côté. C’est moins pratique. C’est mieux.
> Vous retournez pêcher ? + | Dimanche. Le Grand Bleu. Juste pour lui dire bonjour. Avec une très, très mauvaise corde.
! Dimanche, ils retournent voir le Grand Bleu. Avec une très mauvaise corde.
= Yann
? Ton fils est costaud.
Il porte un tonneau sous chaque bras, et il rougit si tu lui dis bonjour. J’ai fait un taureau avec une âme de coquelicot !
> Il est gentil. #gentil + | Trop ! Il s’excuse auprès des caisses ! Il les pose, il leur dit pardon !
> Il te craint ? | Tout le monde me craint ! C’est ma façon de tenir chaud !
? Tu sais ce qu’il cache ?
@gentil Ses broderies ? Depuis dix ans ! Je lui achète du fil en douce. Enfin… je croyais. L’autre jour, son seau était déjà plein. Quelqu’un d’autre lui en met.
Lui ? Rien ! Il cache mal, en plus. Il y a des fils bleus dans la soupe.
> Qui, à ton avis ? #qui + | … Un seau. Au bord du quai. Il n’y a qu’un homme assez bête et assez tendre pour… MAQUEREAUX FRAIS ! MAQUEREAUX !
> Laisse-le tranquille. | Je le laisse ! Je mets juste un cadre à chacune. En douce. J’ai trente-deux cadres.
? Il a brodé quelque chose pour toi ?
Un mouchoir. Avec une sardine. Elle sourit. Je ne savais pas qu’elles pouvaient. Maintenant je les regarde autrement. C’est mauvais pour le commerce.
> Garde-le sur toi. + | Là. Côté cœur. Ça sent un peu. Le cœur aussi, chez nous.
> Vends-en ! | Vendre ?! Tu vends ta mère, toi ?!
! Elle garde sur le cœur un mouchoir brodé d’une sardine qui sourit.
= Le marché
? Comment on choisit un poisson ?
L’œil bombé, l’ouïe rouge, et il doit avoir l’air surpris. Un poisson qui n’a pas l’air surpris, méfie-toi : il était au courant.
> Celui-là a l’air surpris. #surpris + | N’est-ce pas ? Il rentrait chez lui !
> Et pour choisir un ami ? | Pareil. Sauf l’ouïe.
? Tu dis toujours vrai, sur la fraîcheur ?
TOUJOURS. Une fois, une seule, j’ai dit « de ce matin » et c’était d’hier. J’ai rattrapé la cliente à la porte de la ville. J’étais en sabots.
> Tu as couru ? + | Couru ! Avec une sole dans chaque main ! Les gens se sont écartés. On aurait dit une procession.
> C’était juste une fois. | Une corde, ça casse aussi « juste une fois ».
? Quel est ton poisson préféré ?
Celui qu’on n’a pas pris. … Il paraît que c’est de famille.
> C’est une belle réponse. + | C’est une réponse qui sent la marée. Les deux se défendent.
> Et à manger ? | La rascasse. Laide, méchante et délicieuse. Je me sens comprise.
= La huitième assiette [chez]
? Tu attends du monde ?
Sept places pour les amis, une pour l’équilibre. Une table à sept, ça tangue !
> L’assiette bleue est belle. #bleue + | Elle vient de mon mariage. Les autres, je les ai cassées. Pas toutes sur lui. Certaines, à côté.
> Je peux m’y mettre ? | PAS LÀ ! … Là. Près du feu. C’est mieux, près du feu.
? La louche au mur, c’est pour quoi ?
Pour servir ! … Trois fois. Le soir. À neuf heures vingt.
> Elle a creusé le mur. + | J’ai la main lourde. Il faudrait refaire l’enduit. Je n’ai pas le temps. Ça fait neuf ans que je n’ai pas le temps.
> C’est l’heure ? #heure9 + | … Tu veux le faire, ce soir ? Trois coups. Pas trop fort. Voilà. … Chut. … … DEUX. Tu as entendu ? Il est là. Bon. MANGE !
? Je peux aider à la cuisine ?
Tiens, un oignon ! Si tu pleures, on dira que c’est lui. C’est à ça qu’ils servent, les oignons, dans les familles.
> *Éplucher l’oignon* + | Voilà. Doucement. … Il est très fort, celui-là. Il est très, très fort. Donne m’en un autre.
> J’ai quelque chose dans l’œil. + | Moi aussi. C’est la saison.
`
//@@ ragots.js
'use strict'
Object.assign(conges7,{
 aubin:['OYEZ ! … Je m’en vais.','Ma gorge réclame le silence. Elle a perdu un procès, elle s’y connaît.','On m’attend. Enfin, j’espère qu’on m’attend.'],
 jehanne:['L’argile sèche. Moi aussi.','File, avant que je te mette au tour.','Il est temps de rater quelque chose.'],
 florimond:['Une rime passe. Je cours.','Adieu ! … Non, « à bientôt ». Ça rime avec « tantôt ».','Mon luth fait la tête. Il faut que je l’accorde.'],
 nine:['Je n’ai rien dit, tu n’as rien entendu, on est d’accord.','Oh ! Une fenêtre qui s’ouvre ! Pardon !','Le linge n’attend pas. Les nouvelles non plus.'],
 ysee:['Pardon, je viens de penser à quelque chose.','Aïe. … Ce mur n’était pas là hier.','Les étoiles sortent. Moi aussi.'],
 anselme:['Le temps d’une petite sieste. Tactique.','Gustave s’impatiente.','De mon temps, on partait plus lentement.'],
 bertrande:['Deux seaux, ça ne se vide pas tout seul.','J’y vais. Le puits n’a pas de jambes.','À la prochaine soif.'],
 guilhem:['La route me gratte sous les pieds.','Je n’ai rien vendu, mais on a bien parlé.','Allez, je remballe. Ça prend une heure.'],
 mahaut:['A… a… atchoum. Pardon. À bientôt.','Les roses m’appellent. Elles boudent, sinon.','File, avant que je t’offre un bouquet.']})
Object.assign(cadeaux7,{
 aubin:['Un silence de héraut','Je n’ai rien annoncé pendant une minute entière. Pour toi. C’est mon plus beau cri. Prends aussi le ruban.'],
 jehanne:['Un bol qui penche','Je ne l’ai pas cassé. Il penche. Toi aussi, un peu. Vous irez bien ensemble.'],
 florimond:['Une rime en « heaume »','« Baume ». Non. « Royaume ». Non plus. Tiens : « Guillaume ». Garde-la, je n’en ferai rien.'],
 nine:['Un secret propre','Je te le confie plié, repassé, parfumé. Je ne l’ai dit à personne. C’est le premier de ma vie.'],
 ysee:['Une luciole','C’était l’étoile numéro 4 113. Elle clignote quand tu doutes. Ouvre la main, elle reviendra.'],
 anselme:['Une médaille en bronze','La troisième place. C’est la seule que j’aie vraiment gagnée. Les autres, je les ai… racontées.'],
 bertrande:['Un gobelet d’étain','Pour que tu aies toujours soif au bon endroit.'],
 guilhem:['Quelque chose du sac « pas à vendre »','Une toupie. Elle ne tourne pas rond. C’est pour ça que je l’aime. Prends-la vite, avant que je change d’avis.'],
 mahaut:['Une rose sans pollen','Je l’ai choisie pour moi. Je te l’offre. A… non. Rien. Tu vois ? Rien !']})
textes7.aubin=`
* [neuf] OYEZ, OYEZ ! Une personne inconnue ! … Pardon. Bonjour. C’est comme un hoquet.
* [gagne] VICTOIRE DE {titre} ! … Je l’ai annoncée quatre fois. La quatrième, c’était pour moi.
* [perdu] J’ai annoncé ta défaite très bas. J’ai même toussé dessus. Personne n’a compris.
* [serie] Trois victoires ! J’ai dû composer une fanfare. Elle fait « ta-daaa ». Je travaille le « daaa ».
* [longtemps] TE REVOILÀ ! J’avais laissé ton nom en haut de la liste. Il avait froid, là-haut.
* [matin] Le matin, ma voix est un gravier. Écoute : grrr. Superbe, non ?
* [soir] J’ai annoncé le coucher du soleil. Il est parti dans la minute. L’influence, que veux-tu.
* [cheval] {titre}, À CHEVAL ! … Il a eu peur. Pardon, le cheval.
* [compagnon] Et {compagnon} ! Comment dois-je l’annoncer ? « Baron » ? « Baron », c’est bien.
* [rendu] SERVICE RENDU ! … Je l’ai mis au tableau. En lettres rondes.
* [n2] {nom} ! Pour toi, j’ai fait une version courte de ton nom. Et une avec trompette.
* [n3] Avec toi, j’essaie de parler sans annoncer. Je dis juste… « bonjour ». Oh. C’est court !
~ isaure La sœur d’en face dit que mon « daaa » empêche ses heaumes de dormir. C’est mon premier public !
~ garde1 Hermine m’a chronométré. J’annonce plus vite que la garde ne marche. Elle s’entraîne.
~ rozenn.crier Rozenn te donne des leçons de cri ? Sans MOI ? … Elle est bonne ?
= Tout annoncer
? Tu annonces vraiment tout ?
Le duel, le beau temps, la soupe, mes propres éternuements. Une chose qu’on n’annonce pas, est-ce qu’elle arrive vraiment ?
> Annonce-moi ! #annonce + | {titre}… ENTRE EN CONVERSATION ! … Voilà. Maintenant, ça existe.
> Essaie de te taire. #taire | D’accord. … … … SILENCE EN COURS ! Oh non.
! Il annonce tout. Même le silence.
? Tu as réussi à te taire ?
@taire Onze secondes. Puis une feuille est tombée. J’ai craqué. « CHUTE D’UNE FEUILLE. » Elle a rougi. C’est l’automne.
Pourquoi ? Quelqu’un s’est plaint ? C’est Isaure ? C’est la feuille ?
> Onze, c’est beaucoup. + | Tu trouves ? J’ai entendu des choses, dans les onze secondes. Un oiseau. Mon cœur. Il est en avance d’un temps.
> Recommence. | Je préfère m’entraîner la nuit. Il y a moins de feuilles.
? [n2] Tu as déjà annoncé quelque chose de triste ?
Une fois. Le vieux Grégoire, celui qui tenait les écuries. J’ai dit son nom, simplement. Personne n’a applaudi. C’était la première fois que ça me faisait du bien.
> Tu as bien fait. #gregoire + | Je le redis chaque année. Doucement. Tu es la seule personne à le savoir, avec les chevaux.
> Parlons d’autre chose. | Oui. AUTRE CHOSE ! Pardon. Oui.
! Chaque année, il redit doucement le nom du vieux Grégoire.
= La douzième trompe
? Il manque une trompe, à ton mur ?
C’est celle de mon père. Il l’a emportée. Il devait la ramener le lendemain.
> C’était quand ? #trente + | Il y a trente ans. Le lendemain dure un peu.
> Achètes-en une autre. | Ça ne ferait pas le même vide.
! Son père est parti il y a trente ans, avec la douzième trompe.
? Ton père était héraut aussi ?
@trente Le plus grand. Il annonçait le brouillard, et le brouillard se levait. Moi, je l’annonce, et il s’installe.
Oui. Tout ce que je fais fort, il le faisait mieux, et plus bas.
> Il te cherche peut-être. #cherche + | C’est pour ça que je crie. … Tu ne le répètes pas. Si je crie assez fort, il saura où me trouver.
> Tu fais autrement. | C’est gentil. « Autrement ». Je vais l’ajouter à ma signature.
? Tu cries pour qu’il t’entende ?
@cherche Tous les soirs, le dernier « oyez », ce n’est pas pour la ville. Il est plus long. Il va vers l’ouest.
Quoi ? Qui dit ça ? OYEZ ! Rien du tout !
> Je crierai avec toi. #deux + | … À deux, on porterait jusqu’au col. Ce soir ? Prends une écharpe. Et du miel.
> Et s’il n’entend pas ? | Alors quelqu’un d’autre l’aura entendu. Un cri, ce n’est jamais complètement perdu.
? [soir] On crie vers l’ouest ?
@deux À trois. Un… deux… OYEEEEEZ ! … Tu as entendu ? L’écho est revenu un peu en retard. Comme s’il avait dû passer un col.
Tu viens ? Alors respire. Le ventre. L’ouest, c’est par là. OYEEEEZ !
> C’était peut-être lui. + | Peut-être. Ou une vache. Une vache avec beaucoup de métier. … Demain, je recommence.
> Encore ! + | ENCORE ! … J’ai la gorge en feu et le cœur tout frais. Merci, {nom}. Je ne l’annoncerai pas.
! Le dernier cri du soir est pour son père. À l’ouest.
? [n3] Une réponse, de l’ouest ?
Une caisse. Sans lettre. Dedans, une embouchure en cuivre. Toute polie, à force. Je connais ce creux. Il y a mes dents de lait dedans : je l’avais mordue à quatre ans.
> Il t’a entendu. + | Il m’a entendu. Il M’A ENTENDU ! … Non. Celle-là, je la dis tout bas. Il m’a entendu.
> Tu vas y aller ? + | Au printemps. Je ne préviendrai personne. … Bon. Je préviendrai TOUT LE MONDE.
= Mon nom
? Tu dis bien mon nom ?
{titre} ! Je l’ai répété devant la glace, le poing sur la hanche. Il faut trois respirations. C’est un nom de sportif.
> Plus majestueux. #majeste + | {titre} ! … J’ai ajouté un silence au milieu. Le silence, c’est la dentelle du cri.
> Dis juste {nom}. #simple | {nom}. … C’est tout nu. Ça tient debout tout seul. J’en ai la chair de poule.
? Tu t’entraînes encore ?
@simple Oui. Juste {nom}. Je n’y arrive qu’à voix basse. C’est très reposant, un nom qui n’a pas besoin de moi.
Le silence du milieu fait maintenant deux secondes. Hier, quelqu’un a applaudi au mauvais endroit. J’étais fou de joie.
> Garde le silence. + | C’est la première fois qu’on me le demande gentiment.
> Et avec trompette ? | J’ai essayé. Trois pigeons ont changé de quartier.
? Quel est le nom le plus difficile ?
« Eudes ». Ça tombe comme une chaussette. On ne peut rien en faire. J’ai essayé « EUUUDES ». Il s’est réveillé, il a dit « présent ».
> Et le plus beau ? + | Celui qu’on attend. … Ne me demande pas lequel. Demande-moi autre chose, vite.
> Essaie « Hermine ». | Je n’ose pas. Elle me corrigerait la virgule.
= Le miel
? Ta gorge va mieux ?
J’ai pris du miel, du thym et une décision : ne plus parler le mardi. On est mardi ?
> Oui. #mardi + | … *Il pose les deux mains sur sa bouche. Ses yeux annoncent quelque chose.*
> Non. | Ouf. OUF ! OYEZ, ON N’EST PAS MARDI !
? Et ce mardi ?
@mardi J’ai tenu jusqu’à dix heures ! Puis Perrine m’a demandé si ça allait. J’ai répondu. Longtemps.
Je l’ai passé dans une cave. Il y a un écho magnifique, dans une cave. J’ai rechuté.
> Écris ce que tu veux crier. #ecrire + | … ÉCRIRE ? Avec des lettres ? Des grandes ?
> Prends plus de miel. | L’apiculteur m’a demandé si j’étais un ours. J’ai dû l’annoncer aussi.
? Tu écris, maintenant ?
@ecrire Des affiches ! Il n’y a que des majuscules ! Tibère a pleuré. Il a dit que mes points d’exclamation « traversaient le papier ». C’était au sens propre.
Non. Le papier ne résonne pas. J’ai mis l’oreille dessus. Rien.
> Je peux en avoir une ? + | « {nom} EST PASSÉ PAR ICI, ET C’ÉTAIT BIEN. » Voilà. C’est ma préférée.
> Use du fusain. | J’en use. J’en ai plein la fraise. On dirait que j’ai annoncé un incendie.
= Le miroir [chez]
? Tu répètes devant ce miroir ?
« Plus fort. Moins fort. Souris. Pas comme ça. » C’est moi qui me l’écris. Je suis très sévère avec moi. Et je ne m’écoute pas.
> Souris comme maintenant. #sourire + | Là ? Comme ça ? … Oh. C’est un sourire sans public. Je ne l’avais jamais vu.
> Le miroir est sale. | C’est l’enthousiasme.
? Et ce sourire ?
@sourire J’ai barré « pas comme ça ». J’ai écrit « voilà ».
Il est rangé. Je le sors pour les finales.
> Garde-le. + | Je l’ai montré à l’escalier. Il a craqué. C’est bon signe : d’habitude, il grince.
> Montre-moi le cri du matin. | À MON SIGNAL, COUVRE TES OREILLES. … Non ? Plus tard ? D’accord. Plus tard.
? On entend toute la place, dans ton oreiller ?
C’est le cornet du toit. Je m’endors avec les conversations des autres. C’est comme avoir une famille qui parle dans la pièce d’à côté.
> Qui parle le plus ? + | Perrine. Même en dormant. Hier : « Pas les oies. » Je n’ai pas compris.
> C’est indiscret. | C’est vrai. J’ai mis un bouchon. J’ai tenu une nuit. Il faisait un silence à réveiller les morts.
`
textes7.jehanne=`
* [neuf] Attention où tu poses les pieds. Et les yeux. Tout est frais.
* [gagne] Gagné ? Bien. … J’ai dit « bien ». Pas « pas mal ». Je connais le poids des mots.
* [perdu] Perdu ? Viens, je te montre le tas des ratés. C’est là que je prends mes meilleures idées.
* [serie] Trois ! Attention. À la quatrième, on se met à soigner sa posture.
* [longtemps] J’ai cassé quatorze vases en t’attendant. Aucun rapport. Ils étaient « pas mal ».
* [matin] Le four a bien dormi. Pas moi. On échangera nos places.
* [soir] Le soir, l’argile devient honnête. Moi aussi. Profites-en.
* [cheval] Ses sabots font de beaux creux. J’en ai moulé un. Il fait une très bonne tasse.
* [compagnon] {compagnon} a marché dans mon engobe. C’est la plus jolie frise de l’année.
* [n2] {nom}, tiens, tiens-moi ça. Voilà. Maintenant tu es de la maison : tu as de la terre partout.
* [n3] Je t’ai fait un bol. Il penche. Ne dis RIEN.
~ garin Mon frère t’a parlé ? Combien de mots ? … QUATRE ? Il a de la fièvre.
~ bertrande Bertrande a éteint mon four avec un seau. Le treizième. Depuis, il porte un nœud. Le seau.
~ thibaud Thibaud a mis un fromage dans mon plus beau plat. Le plat a l’air soulagé.
= Pas mal
? Il est pas mal, ce vase.
*Un bruit de vase cassé.*
> Oh. #oh + | Voilà. « Pas mal. » C’est ce qu’on dit d’un rhume qui passe. Je préfère un tesson à un « pas mal ».
> Tu es folle ! #folle | Je suis libre. Ça fait le même bruit.
! Ne jamais dire « pas mal » à Jehanne. Jamais.
? Que faut-il dire, alors ?
La vérité. « Il est affreux », très bien. « Il me fait peur », encore mieux. Un bol qui fait peur, c’est un bol qui a quelque chose à dire.
> Celui-là me fait peur. #peur + | N’est-ce pas ? Il me suit du regard. Je le garde. Je ne lui tourne pas le dos.
> Celui-là est beau. | … *Elle s’assied.* Tu ne peux pas dire ça comme ça, sans prévenir, à une femme qui tient de la terre.
? Le bol qui fait peur va bien ?
@peur Il a fait fuir un voleur. Enfin, Guilhem. Il voulait l’échanger contre une louche. Il a posé la louche et il est parti sans parler.
Il est sur l’étagère du fond. La nuit, les autres se poussent un peu.
> Il lui faut un ami. + | J’en ai fait un. Il fait rire. Ensemble, ils sont tout à fait convenables.
> Vends-le. | À qui ? À quelqu’un qui l’aura mérité. Je tiens une liste. Elle est vide. C’est une belle liste.
? [n2] Qui t’a dit « pas mal », la première fois ?
Mon maître. J’avais seize ans, et un vase qui m’avait pris une lune entière. Il l’a tourné dans ses mains. « Pas mal. » Et il est allé dîner.
> Et le vase ? #vase + | Je l’ai cassé. C’est la seule fois où j’ai regretté. J’ai gardé un morceau. Il est au fond de ma poche. Il a les bords doux, maintenant.
> Quel imbécile. | Non. C’était un homme fatigué. Il avait faim. J’ai mis quinze ans à le comprendre.
! Elle garde dans sa poche un morceau du vase « pas mal ».
? [n3] Tu me montres le morceau ?
Tiens. Il est petit. Il est bleu. … Tu sais, quand je le regarde aujourd’hui, je me dis : « Il était beau, ce vase. »
> Refais-le. #refais + | Le même ? Avec des mains de trente-huit ans ? … Il sera différent. Il sera mieux. Il sera… Donne-moi cette terre.
> C’est toi qui avais raison. + | J’avais raison et j’ai tout cassé. C’est l’histoire de ma vie. Il me reste une très jolie collection de raisons.
? Et le vase bleu ?
@refais Il est au milieu de la table. Garin a dit « beau ». BEAU. Il l’a dit à la salière, mais je sais viser.
Il est dans ma tête. Il tourne. Ça suffit pour l’instant.
> Il est beau. + | Dis-le encore une fois. … Non, une seule, ça suffit. Il ne faut pas gâcher. J’en garderai un peu pour l’hiver.
> Il penche. | Évidemment qu’il penche. Il écoute.
! Le vase bleu est refait. Garin a dit : « Beau. »
= La terre
? C’est difficile, le tour ?
Non. La terre sait ce qu’elle veut. Le difficile, c’est de ne pas la contrarier.
> Je peux essayer ? #tour + | Mouille tes mains. Ferme les yeux. Appuie… moins. … Encore moins. Voilà. Tu as fait… un chapeau.
> Ça salit. | C’est la terre qui nous trouve sales. Elle est là depuis plus longtemps.
? Mon chapeau est cuit ?
@tour Il est cuit ! Je l’ai émaillé. Milo l’a porté toute la journée. Il le préfère à la casserole. Tu as inventé quelque chose.
Quel chapeau ? Ah, tu veux essayer ? Mouille tes mains.
> Je recommence. #tour2 + | Bien. La deuxième fois, on sait ce qu’on rate. C’est un progrès immense.
> Je m’en tiens là. | Sage. Certains s’arrêtent sur un chapeau et vivent très heureux.
? Tu fais quoi des ratés ?
Je les écrase, je les mouille, ils redeviennent terre. Rien n’est raté longtemps, chez moi.
> Ça marche avec les gens ? #gens + | Il faut les mouiller beaucoup. Mais oui.
> C’est triste. | C’est le contraire. C’est la seule matière qui te laisse recommencer sans faire la tête.
? Quelle est ta plus belle pièce ?
*Elle montre un petit bol avec deux empreintes de pouce au fond, un grand et un petit.* Milo avait trois ans. Il a voulu aider. Il a aidé.
> Tu ne le vendrais pas ? + | On m’a proposé une vache. Une VACHE. J’ai dit : « Ajoutez un pré. » Il est allé chercher le pré. J’ai fermé la porte à clef.
> Il est petit. | Lui aussi, il l’était. C’est justement ça qu’il y a dedans.
! Un bol avec le pouce de Milo, trois ans. Pas à vendre.
= Milo
? Ton fils veut être chevalier.
Il l’est. Il a une casserole. Il a une nappe. Il a sauvé trois fourmis ce matin. Que veux-tu de plus ?
> Je pourrais l’entraîner. #entraine + | … Toi ? Doucement, alors. S’il tombe, tu ne cours pas. Tu dis : « Bel atterrissage. »
> C’est dangereux. | Je suis sa mère. Je sais exactement à quel point c’est dangereux. Je compte les casseroles tous les soirs.
? Alors, cet entraînement ?
@entraine « Bel atterrissage. » Il me l’a répété toute la soirée. Il est tombé exprès onze fois. Merci. Et je te déteste un peu.
Il s’entraîne contre la porte. La porte gagne. Il la respecte beaucoup.
> Il a du courage. + | Il en a trop. Je lui en retire un peu chaque soir, avec un bain.
> Il a une bonne garde. | C’est l’anse. L’anse de la casserole. Ça équilibre.
? Il te demande où est son père ?
Oui. Je lui dis la vérité. Son père est parti faire le tour du monde. Il a dû prendre le grand. … Garin lui a appris à siffler. C’est comme ça qu’on remplit un trou : on siffle dedans.
> Il a de la chance de vous avoir. #chance + | On a surtout une très grande table. Même si c’est une enclume.
> Je suis là aussi. #la + | *Elle te met de la terre sur le nez.* Voilà. C’est officiel. C’est comme ça qu’on signe, chez nous.
! Milo n’a pas son père, mais il a un oncle qui siffle.
= Feu et feu [chez]
? Vous partagez la même cheminée ?
Un côté pour lui, un côté pour moi. Un jour, mon four a cuit son épée. Un autre jour, sa forge a fondu ma théière. On est quittes, et on boit dans des casseroles.
> C’est joli, ces deux couleurs. #couleurs + | Quand les deux flammes se touchent, il y a un orange qui n’existe nulle part. J’essaie de le faire en émail depuis huit ans.
> Séparez-les. | On a essayé. Il faisait froid des deux côtés.
? Tu as trouvé ton orange ?
@couleurs Hier soir. Une seule goutte. Au fond d’un raté. C’est toujours au fond d’un raté.
Je cherche. J’ai trouvé un brun, un rose, et une odeur.
> Montre ! + | Là. Penche-toi. … Voilà. C’est la couleur de quand tout le monde est rentré.
> Donne-lui un nom. #orange + | « Orange de sept heures du soir. » … Ou « soupe ». Milo dit « soupe ». On va dire « soupe ».
! Elle cherche la couleur qu’ont deux feux quand ils se touchent.
? [soir] Je peux rester un peu ?
Prends le tabouret. Pas celui de Garin, il s’en fabrique un par sentiment. Regarde le feu. Ne dis rien d’intelligent.
> … + | Voilà. C’était très bien. Tu vois, quand tu veux.
> Il est pas m… + | *Elle lève un sourcil et un vase.* … Il est « pas mouillé », tu allais dire. Bien rattrapé.
`
textes7.florimond=`
* [neuf] Ah ! Un visage à chanter ! Tourne-toi. De profil, c’est un alexandrin.
* [gagne] Tu as gagné ! J’avais préparé la version où tu perds. Elle était plus belle. Tant pis pour moi !
* [perdu] Ne pleure pas : les vaincus ont de bien meilleures chansons.
* [serie] Trois victoires ! Ça ne rime plus avec rien, c’est trop haut !
* [longtemps] Tu m’as manqué comme une consonne !
* [soir] Le soir, les mots sortent sans chapeau. Écoute-les passer.
* [cheval] « À cheval »… « cristal »… « régal »… « bocal » ! Non. Ne bouge pas. « Bocal » !
* [compagnon] {compagnon} a bâillé pendant mon refrain. C’est mon critique le plus juste.
* [n2] {nom} ! J’ai une moitié de chanson sur toi. La meilleure moitié ! L’autre n’existe pas.
* [n3] Avec toi, j’ose chanter faux. C’est là que je dis vrai.
~ mahaut Ma logeuse a éternué sur mon troisième couplet. Je l’ai gardé. Il a du souffle.
~ garin.malin Garin écrit ?! Tu n’as rien dit. J’ai deviné. Il a les mains de quelqu’un qui compte ses syllabes.
~ odile.muet Odile dit que je mets trop de fil dans mes phrases. Elle a coupé un adverbe. Ça tombe mieux.
= Une rime en « heaume »
? Tu cherches quoi, en marmonnant ?
Une rime. À « heaume ». Six ans que je la cherche. J’ai tout essayé : « pomme », « gomme », « bonhomme »…
> « Royaume » ? #royaume + | Tout le monde dit « royaume » ! C’est la rime des paresseux ! … Elle est très bien. Je suis fou de rage.
> « Fantôme » ? #fantome + | « Heaume »… « fantôme »… Oh. Tu viens de m’ouvrir une fenêtre. Il fait froid. C’est magnifique.
> Change de mot. | « Casque » ? Avec « masque » ? « Bourrasque » ? … Non ! On n’abandonne pas un mot parce qu’il est difficile !
? Et cette rime ?
@fantome J’ai un couplet ! « Sous son heaume, un fantôme / qui n’avait peur de rien… » Il me manque la suite. Et le début. Mais le milieu est là !
@royaume J’ai écrit « royaume ». J’ai rougi. Je l’ai barré. Je l’ai récrit. Le papier est troué.
Rien. J’ai failli mettre « saumon ». J’étais très bas.
> Chante-le ! + | Là ? Devant toi ? … *Il joue trois accords. Il s’arrête. Il a les yeux brillants.* La suite, demain.
> Finis-la, pour une fois. #finir | Finir ? Mais une chanson finie, elle s’en va ! Celles qui sont ouvertes restent avec moi, le soir.
! Il n’a jamais fini une chanson. Exprès, peut-être.
? Tu as peur de finir ?
@finir Tu as mis le doigt sur la corde. La grosse. Celle qui vibre longtemps.
La première chanson que j’ai finie, c’était un adieu. Elle a très bien marché. La personne est partie.
> Finis-en une qui dit « reste ». #reste + | « Reste »… ça rime avec « geste ». Avec « céleste ». Avec « zeste ». … Ne me parle plus. J’entends quelque chose.
> Je comprends. + | Alors tu me laisses mes points de suspension ? Tu es une belle personne…
! La seule chanson qu’il a finie disait adieu.
? [n3] Et la chanson « reste » ?
@reste Elle est finie. {nom}, elle est FINIE. Il y a un point au bout. Un vrai. J’ai attendu toute la nuit que quelqu’un parte. Personne n’est parti.
Elle a une fin. Je l’entends derrière la porte. Je n’ouvre pas encore.
> Chante-la-moi. + | *Il la chante. Elle est courte. Elle ne rime pas. Mahaut n’éternue pas une seule fois.*
> Et « heaume » ? + | Ah, « heaume » ! Je le garde pour la prochaine. Il faut bien que quelqu’un reste ouvert.
= Le loyer
? Tu paies ton loyer en couplets ?
Un par semaine ! Mahaut les accroche au-dessus des fougères. Elle dit que ça les fait pousser. Les fougères préfèrent les vers courts.
> Et si tu n’as rien ? #rien + | Alors je chante l’eau qui goutte. « Plic. Plac. » Elle a pleuré. C’était le pollen, mais elle a pleuré.
> C’est un bon loyer. | C’est cher ! Tu sais combien pèse un couplet, un dimanche soir ?
? Quel couplet as-tu payé, cette semaine ?
« Une fleur éternua / et le printemps recula. » C’est vécu.
> Elle a aimé ? + | Elle a éternué. Deux fois. C’est une ovation.
> C’est court. | C’était une petite semaine.
? Tu es bien, dans ta tourelle ?
Il y a du soleil, une fuite et vingt-six boulettes de papier. C’est le bonheur, avec un seau dessous.
> Lis-moi une boulette. #boulette + | « Heaume, pomme, chrome… » Non, pas celle-là. Celle-ci : « {nom} est passé. Il faisait beau. » C’est tout. Je l’ai jetée parce qu’elle était trop juste.
> Jette-les. | Elles sont jetées ! C’est leur place ! Elles y sont très heureuses !
= Le masque
? Tu es toujours gai ?
C’est mon métier ! Une plume, un sourire, un accord majeur. Sous la plume, il y a parfois un accord mineur. On ne le joue pas en public.
> Joue-le-moi. #mineur + | *Il pince une corde. Une seule. Elle dure très longtemps.* Voilà. C’était la semaine dernière.
> Garde le sourire. | Il est vissé. Merci de ne pas avoir tourné.
? Et l’accord mineur ?
@mineur Il va mieux. Tu sais ce qu’on fait d’un accord mineur ? On lui en met un majeur juste après. Il n’est pas moins triste. Il est moins seul.
Quel accord mineur ? Regarde ma plume !
> Je reviendrai l’écouter. + | La fenêtre de la tourelle grince. C’est ma sonnette.
> Belle plume. | N’est-ce pas ? Elle me coûte deux couplets par mois !
? Un conseil d’artiste ?
Si ça ne vient pas, marche. Si ça vient, cours. Et si on te demande ce que tu fais, dis : « Je finis. » C’est faux, mais ça rassure.
> Et toi, tu finis ? + | … Je termine, ça oui. Finir, j’apprends.
> Je m’en souviendrai. | N’en change pas un mot ! … Si, change « rassure ». Mets « rapièce ». Non. Si !
`
textes7.nine=`
* [neuf] Je ne répète jamais rien. Alors écoute bien, je ne le dirai qu’une fois par personne.
* [gagne] Tu as gagné, je l’ai su avant toi !
* [perdu] Tu as perdu ? Personne ne le sait. … Enfin, plus maintenant.
* [serie] Trois victoires ! J’ai dit cinq, pour arrondir.
* [longtemps] On disait que tu élevais des chèvres, au loin ! C’est moi qui le disais. J’ai arrêté hier.
* [matin] À huit heures, j’ai déjà quatre nouvelles et deux démentis.
* [soir] Le soir, les draps parlent. Ceux du héraut ronflent.
* [cheval] Il s’appelle comment ? Il est marié ? Il aime l’avoine ? C’est pour un ami.
* [compagnon] {compagnon} m’a tout raconté. Rien qu’avec les yeux.
* [n2] {nom}, toi, je te dis tout. Comme aux autres. Mais avec toi, je m’assieds.
* [n3] Je vais te dire une chose que je n’ai jamais dite. … Attends. Il faut que je la retrouve. Elle est tout au fond.
~ perrine.oies Il paraît que tu as peur des oies. C’est Perrine. Ce n’est pas moi. C’est moi, après Perrine.
~ goulven Le pêcheur a souri. SOURI. J’étais à quarante mètres, j’ai lâché ma lessive.
~ garde1 Hermine a dormi neuf heures. NEUF. J’ai lavé l’oreiller, je sais de quoi je parle.
= Je ne répète rien
? Quoi de neuf ?
Oh, moi, tu sais, je ne répète rien. Le boulanger dort debout, la sœur parle à ses casques, et Clarisse siffle dans son bain.
> Vraiment ? #encore + | Je n’en dirai pas plus. Clarisse siffle les FAUTES. Dans son BAIN.
> Ça ne me regarde pas. #sage | … Ça ne te… Mais alors, tu le ranges où, ce que tu ne sais pas ?
! Nine ne répète jamais rien. À personne. Plusieurs fois.
? Et sur moi, qu’est-ce qu’on dit ?
Que du bien ! Et un peu de travers. On dit que tu dors en armure. On dit que ton heaume est vide.
> Dis que c’est vrai. #legende + | OH. Oh, tu me laisses faire ? Demain, tu auras vaincu un ours. Avec une cuillère.
> Démens. | Démentir ? Je ne l’ai jamais fait. Ça s’étend comment, un démenti ? À l’envers ?
? L’ours à la cuillère, ça prend ?
@legende C’est devenu DEUX ours. Et une fourchette. Je n’y suis pour rien, c’est la rue du haut, ils exagèrent toujours.
Ça ? Rien. J’ai semé une petite graine de rien. On verra.
> Trois ours. + | Trois. Va pour trois. Mais il faudra marcher un peu plus large des épaules.
> Il faut arrêter. | On n’arrête pas un ours. Ni une rumeur. Surtout une rumeur d’ours.
? [n2] Tu inventes parfois ?
Je repasse. Il y a des nouvelles qui arrivent toutes froissées. Je les rends présentables.
> Tu n’as jamais fait de mal ? #mal + | … Une fois. J’ai dit que quelqu’un partait. C’était faux. Alors il est parti pour de bon. Depuis, je ne dis que des bêtises qui rendent plus grand.
> C’est un art. | Avec du savon.
! Elle ne lance plus que des rumeurs qui rendent les gens plus grands.
= La petite tunique
? Elle est à qui, la petite tunique ?
Oh, regarde, un oiseau !
> Nine. #tunique + | … Elle est à moi. J’avais deux ans. Elle était dans le panier, avec moi, au bord du lavoir. C’est tout ce qu’il y avait. Elle, et moi.
> Quel oiseau ? | Un… bleu. Il est parti. Avec la question.
? Qui t’a trouvée ?
@tunique La vieille Mathurine. Elle lavait. Elle a dit : « Tiens, celle-là n’est pas sale. » Elle m’a gardée. Je lave au même endroit. On ne sait jamais. Si quelqu’un repassait.
Regarde, un autre oiseau !
> Tu poses des questions pour ça. #pourca + | … Je demande à tout le monde d’où il vient. Tu n’avais pas remarqué ? Un jour, quelqu’un dira la bonne rivière.
> Mathurine était quelqu’un de bien. + | Elle disait : « On n’est pas perdu quand on est propre. » Je n’ai jamais bien compris. Mais je suis très propre.
! Nine a été trouvée à deux ans, près du lavoir.
? [n3] Tu cherches encore la rivière ?
@pourca Moins. L’autre jour, j’ai raconté la ville à une voyageuse. Tout : qui aime qui, qui ronfle, qui fait semblant. Elle m’a dit : « Vous êtes d’ici, vous. » … J’ai répondu : « Oui. » C’est sorti tout seul.
Un peu. Par habitude. Comme on regarde si on a ses clefs.
> Tu es d’ici. + | Répète-le. Non, attends, j’appelle Bertrande. Bertrande ! Répète-le devant Bertrande !
> Et la tunique ? + | Je la laverai toujours. Mais je ne la mets plus à la fenêtre. Elle n’attend plus personne. Elle sèche.
= Bertrande
? Vous vivez ensemble ?
Elle porte l’eau, je la salis. C’est un mariage d’intérêt. Elle ne parle pas, je complète. À nous deux, on fait une personne qui parle normalement.
> Elle va bien ? #bertrande + | Elle a souri en remplissant un seau chez le forgeron. J’ai compté les seaux. Il en fallait DEUX. Elle en a rempli CINQ.
> Vous vous disputez ? | Une fois par an. Je crie, elle hoche la tête, j’ai tort. C’est rapide.
? Elle et le forgeron ?
@bertrande Je ne dirai RIEN. … Il a acheté une NAPPE. J’en mourrai. Une nappe à carreaux. Je l’ai lavée. Elle était déjà propre.
Quel forgeron ? Qui a parlé d’un forgeron ? Moi ? Il fait chaud, non ?
> Garde celui-là. #garde + | Le garder ? Pour toujours ? … D’accord. Pour elle. Mais il va falloir que tu viennes souvent, pour que je puisse ne pas te le dire.
> Dis-le à tout le monde ! | Non. … Tu as entendu ? J’ai dit « non ». Moi. Je dois m’asseoir.
! Pour Bertrande, Nine garde un secret. Un vrai.
= Le linge parle
? Qu’est-ce que le linge t’apprend ?
Tout ! La manche mordillée : inquiet. Le mouchoir plié en huit : amoureux. La chaussette seule : chevalier.
> Et mes affaires à moi ? #affaires + | Tes cols sont usés devant. Tu baisses la tête quand on te félicite. Il ne faut pas.
> C’est effrayant. | C’est propre.
? Et cette semaine ?
@affaires Ton col est moins usé. Tu commences à relever la tête. J’ai mis un peu d’amidon, pour t’aider.
Tu as mangé une tarte aux prunes. Mardi. Debout. Tu regardais ailleurs.
> Merci, Nine. + | De rien. Ça, tu vois, je ne l’ai dit à personne. On garde les bonnes choses au frais.
> Je vais laver moi-même. | Sacrilège ! … Tu ne sais même pas qu’on lave les secrets à l’eau froide.
? Le linge ment, parfois ?
Jamais. Les gens, oui. Une chemise, non. C’est pour ça que je préfère les chemises.
> Tu m’apprends à lire ? #lire + | Alors, première leçon : un bouton recousu à la va-vite, c’est quelqu’un qui vit seul. Deuxième leçon : invite-le à dîner.
> Moi, je préfère les gens. | Moi aussi. Ne le dis pas aux chemises.
`
//@@ potins.js
'use strict'
Object.assign(conges7,{
 aldric:['Odile m’appelle. Elle a l’air… rouge. Ou verte.','Je file, j’ai un velours qui respire.'],milo:['Je dois sauver un pont !','Mère m’appelle. Un chevalier obéit à sa mère.'],aubry:['Je… *Il dort.*','Le four. Bonne nuit. Bonjour.'],thibaud:['Un camembert n’attend personne.','File, tu vas prendre l’odeur.'],martin:['Je… oui. Bon. Voilà. Au revoir.','Les chevaux ont faim. C’est plus simple.'],
 tibere:['Ceci est la fin du chapitre.','La suite est déjà écrite. Ne la lis pas.'],clarisse:['Temps ! Fin de la conversation. Score nul.','*Coup de sifflet.*'],lison:['Le chat a pris la fuite ! Pour de vrai !','J’ai la revanche à préparer.'],pernelle:['Une planche m’attend. Elle a l’air sûre d’elle.','Je retourne couper. Une fois et demie.'],safiya:['Un bateau arrive. Il sent la cannelle.','Reviens avec une histoire. J’ai du poivre.'],
 yann:['J’ai une caisse. Deux. Enfin, des caisses.','Je dois y aller. Pardon. Merci. Pardon.'],maelle:['La marée tourne. Mon estomac aussi.','À la prochaine bordée !'],brune:['En garde. … Non, au revoir. L’habitude.','C’est tout. Tiens ton coude.'],ondine:['Table quatre ! J’arrive !','Je te sers la suite plus tard.'],groslouis:['Rang suivant.','Hum. Je perds une maille.'],sibylle:['Théophraste a faim. Ou moi.','Je dois remuer. Cent tours. Pas quatre-vingt-dix-neuf.']})
Object.assign(cadeaux7,{
 aldric:['Un ruban rouge','Il est rouge. Très rouge. Tu ne trouves pas ? *Il est vert.*'],milo:['Un brevet de chevalier en second','Je l’ai écrit avec un charbon. Il y a deux fautes, mais elles sont à moi.'],aubry:['Un petit pain en forme de lune','Je l’ai fait en dormant. C’est mon plus réussi.'],thibaud:['La clef de la cave','Elle n’ouvre rien. Mais elle sent bon. C’est l’essentiel, pour ceux qui sentent.'],martin:['Un crin d’Orage','Il te l’a… Enfin, il l’a perdu. Mais il regardait dans ta direction.'],
 tibere:['Une page arrachée','C’était la page où tu perdais. J’ai décidé qu’elle n’irait pas dans le livre.'],clarisse:['Un carton blanc','Il n’existe dans aucun règlement. Il veut dire : « Très beau geste. » J’en ai fabriqué un seul.'],lison:['Une moustache de Moustique','Il l’a perdue tout seul ! Ça porte bonheur. Sauf aux souris.'],pernelle:['Une cale','C’est ce que je réussis le mieux. Pour tout ce qui boite, chez toi.'],safiya:['Trois grains de l’épice sans nom','Ils n’ont pas encore de nom. Goûte, et dis-moi ce que tu vois. C’est comme ça qu’on baptise.'],
 yann:['Un marque-page brodé','C’est… une vague. Elle est pas droite. C’est une vague. Voilà. Tiens.'],maelle:['Un caillou parfaitement stable','La seule chose de la terre ferme qui ne bouge pas. Je te le confie. Je n’en ai plus besoin.'],brune:['Une page du registre','C’est la tienne. « Dette annulée. » Lis bien : annulée. Je n’ai jamais écrit ça.'],ondine:['Un verre à ton nom','Je sais enfin ce que tu bois. Ce n’est pas ce que tu commandes. Tu vois ?'],groslouis:['Une paire de moufles','Elles sont grandes. C’est ma taille de tendresse.'],sibylle:['Une fiole de « presque rien »','C’est de l’eau. Et du temps. Ça guérit plus de choses qu’on ne croit.']})
textes7.ysee=`
* [neuf] Oh, pardon ! J’ai cru que tu étais un poteau. Tu as une très belle voix, pour un poteau.
* [gagne] Tu as gagné à l’heure exacte où passait Véga. Je ne dis pas que c’est lié. Je le note.
* [perdu] Même les étoiles tombent. On fait des vœux dessus, figure-toi.
* [longtemps] Te revoilà ! Ta période est de plusieurs jours. Comme les comètes.
* [nuit] Chut. Regarde. Là-haut. Non, à gauche. Non, ça, c’est Eudes avec une lanterne.
* [soir] Encore vingt minutes avant la première étoile. J’ai mis ma soupe au feu ! … Il y a deux jours.
* [compagnon] {compagnon} regarde le ciel aussi. On se comprend.
* [n2] {nom} ! J’ai écrit ton nom dans la marge d’un nuage.
~ tibere Tibère a écrit que tu viendrais. Il l’écrit de tout le monde. Tôt ou tard, il a raison.
~ garde1.compte Hermine en trouve quatre mille cent douze. Moi, quatre mille cent quinze. La guerre est déclarée.
= Quatre mille cent quinze
? Tu comptes les étoiles ?
Quatre mille cent quinze. Hermine, du guet, en compte quatre mille cent douze. Il m’en manque trois. Ou elle en a trois de trop peu.
> Qui a raison ? #compte + | La rigueur voudrait que je dise « nous vérifierons ». La vérité, c’est que je veux que ce soit moi.
> Quelle importance ? | Trois étoiles ! Imagine qu’on dise à trois personnes : « Vous ? Oh, on arrondit. »
? Et les trois étoiles ?
Elles clignotent. Elles se déplacent. L’une s’est posée sur mon nez.
> Des lucioles ? #lucioles + | … Des. Lucioles. *Elle ôte ses besicles, les essuie, les remet.* Ne le dis pas à Hermine. … Si, dis-le-lui. Elle va être insupportable.
> Des étoiles filantes. | Qui reviennent ? Avec des pattes ?
? Tu l’as dit à Hermine ?
@lucioles Elle a ri. HERMINE. Elle a RI. Puis elle a dit : « On les compte quand même. » On compte ensemble, maintenant. On en trouve quatre mille cent douze, plus trois amies.
J’ai préparé un discours. Vingt pages. Sur l’humilité. J’en suis très fière.
> C’est beau. + | C’est exact. Et c’est beau. Ça arrive rarement en même temps.
! Les trois étoiles en trop étaient des lucioles.
= Les murs
? Tu t’es cognée ?
Le mur était en avance. Je lis en marchant. Le monde n’a pas été corrigé en conséquence.
> Lis assise. | J’ai essayé. Je m’assieds à côté des chaises.
> Je te guide. #guide + | Oh. … C’est agréable. Je peux lire tout haut ? « À l’est, la Lyre… » Marche ? Quelle m… ah. Cette marche.
? Je te guide encore ?
@guide Volontiers ! Hier, j’ai traversé la fontaine. Le chapitre était passionnant. Les pieds, moins.
Non, je tente seule. J’ai peint le mur en jaune. Je me cogne dans du jaune, maintenant.
> Baisse les yeux, parfois. + | J’ai essayé. J’ai vu des pavés magnifiques. J’ai trébuché sur la tristesse de ne pas les avoir vus avant.
> Un casque ? + | Isaure m’en prête un. Je lis par la fente. Une ligne à la fois. C’est une excellente discipline.
= La marmite
? Ça sent le brûlé, non ?
LA SOUPE ! … Ah non. La soupe, c’était mardi. Ça, c’est ma manche.
> *Éteindre la manche* #manche + | Merci. Tu as des réflexes de duel. Moi, j’ai des réflexes de calendrier.
> Mange dehors. | Bonne idée. Où est la porte, déjà ?
? Tu as mangé, aujourd’hui ?
J’ai lu un livre de cuisine. Ça compte pour moitié.
> Tiens, une brioche. #brioche + | Pour moi ? … Elle a la forme d’une nébuleuse. *Elle la dessine. Puis elle la mange. Puis elle dessine le trou.*
> Tu exagères. | Je mesure. C’est différent. Tibère, lui, exagère. Très bien, d’ailleurs.
= Là-haut
? Qu’est-ce que tu cherches, là-haut ?
Une étoile que mon grand-père a vue une fois. Il l’a dessinée sur mon berceau. Personne d’autre ne l’a jamais trouvée.
> Il l’a peut-être inventée. #inventee | C’est l’hypothèse la plus probable. … C’est aussi la plus belle, tu sais.
> On va la trouver. #trouver + | « On » ? Tu as dit « on ». Attends, je change le titre du cahier.
? Et l’étoile de ton grand-père ?
@trouver Cahier « Ysée et {nom} », page douze : rien. Page treize : rien, mais à deux. C’est un progrès considérable.
@inventee J’ai retrouvé le dessin. Au dos, il y a écrit : « Pour qu’elle lève la tête. » … Tu avais raison. Il a inventé l’étoile. Il a eu raison aussi.
Je cherche. C’est une occupation très stable, chercher.
> Continue. + | Bien sûr que je continue. Une étoile, ça ne se trouve pas. Ça se mérite, le nez en l’air et les pieds dans la fontaine.
! Elle cherche une étoile dessinée sur son berceau.
`
textes7.anselme=`
* [neuf] Approche, jeunesse. J’ai vaincu le Géant de Montrond. Il faisait trois mètres. Quatre, les jours de pluie.
* [gagne] Belle victoire ! La mienne, au même âge, a duré neuf heures. Neuf ! … Une.
* [perdu] J’ai perdu quarante-deux fois. Ça, tu vois, je ne l’ai jamais exagéré.
* [serie] Trois ! Je te cède mon banc. Une minute. Montre en main.
* [longtemps] Gustave a demandé de tes nouvelles. Il l’a fait avec la tête, comme ça.
* [soir] Le soir, mes genoux racontent mieux que moi.
* [compagnon] {compagnon} et Gustave se regardent. On dirait deux ministres.
* [n2] {nom}, viens. Avec toi, je raconte la vraie version. Elle est plus courte.
~ clarisse Ma fille m’a sifflé parce que j’ai repris du dessert. « Récidive », elle a dit.
~ lison Lison m’a battu aux billes. Loyalement. C’est très humiliant, la loyauté.
= Le Géant de Montrond
? Raconte le Géant.
Trois mètres ! Une massue en chêne ! Avec encore des feuilles ! Je l’ai regardé dans les yeux.
> À trois mètres ? #hauteur | J’étais… sur un cheval. Sur un tonneau. Sur un cheval, sur un tonneau.
> Et alors ? #alors + | Alors il a eu peur ! Il est tombé de tout son haut ! Ça a pris un moment.
? Encore le Géant ?
@hauteur Il faisait deux mètres. J’étais debout sur un banc. Voilà. Tu ne laisses rien passer.
Quatre mètres ! Et il crachait du feu ! Non ? Un peu ? De la fumée, alors.
> La vraie histoire. #vraie + | … Il s’appelait Bertin. Un mètre quatre-vingts. Il avait plus peur que moi. On s’est regardés, on a tremblé ensemble, et j’ai glissé. Je lui suis tombé dessus.
> Cinq mètres ! | CINQ ! Voilà quelqu’un qui sait écouter !
? [n2] Et Bertin ?
@vraie On s’écrit. Trente-huit ans qu’on s’écrit. Il raconte à ses petits-enfants qu’il a été vaincu par un colosse. Un COLOSSE. Moi ! On se fait grandir l’un l’autre. C’est ça, un bon adversaire.
Quel Bertin ? Ah… On t’a parlé de Bertin. C’est Gustave. Il parle trop.
> C’est plus beau que le géant. + | Tu trouves ? … Ne le dis pas à Lison. Elle a encore l’âge des quatre mètres.
! Le Géant s’appelait Bertin. Ils s’écrivent depuis trente-huit ans.
= Gustave
? C’est ton pigeon ?
C’est mon témoin. Il était là le jour de ma dernière victoire. Enfin, son grand-père.
> Bonjour, Gustave. #gustave + | Il incline la tête ! Il ne fait ça que pour les champions. Et pour les miettes.
> Il te fait dessus. | Il me décore.
? Que pense Gustave de moi ?
@gustave Il dit que tu tiens ta garde trop basse, et que tes miettes sont excellentes.
Il réserve son jugement. C’est un oiseau de procédure.
> Dis-lui merci. + | Rrrou. … Il dit : « Rrrou. » C’est intraduisible. C’est très beau.
? Il ne s’envole jamais ?
La fenêtre est toujours ouverte. Il fait le tour de la place et il revient. C’est ça, la fidélité : une fenêtre ouverte et quelqu’un qui rentre.
> Tu parles de Gustave ? #enfants + | Je parle de ma fille. Je parle de Lison. Je parle de Gustave. À mon âge, on fait des phrases qui servent trois fois.
> Il est gros. | Il est majestueux !
= La coupe
? Tu as gagné une coupe ?
La Grande Coupe ! J’ai bu mon café dedans pendant trois ans. Clarisse a dit : « Papa, c’est de l’étain. » J’ai dit : « C’est de la gloire. » Elle a mis une marguerite dedans.
> Elle est mieux ainsi. #marguerite + | … Oui. La gloire, ça fuit. L’eau, non.
> Reprends-la ! | Pour le café ? Il avait un goût de fer. C’était infect. C’était magnifique.
? [n3] De quelle victoire es-tu fier, pour de vrai ?
Aucune. D’une troisième place. Ma femme était dans les tribunes. J’ai perdu, j’ai ôté mon heaume, elle a ri. Elle a dit : « Enfin, on voit ta tête. » On s’est mariés au printemps.
> C’est ta plus belle histoire. + | Je ne la raconte jamais. Je n’ai rien à y ajouter. C’est à ça qu’on reconnaît les vraies.
> Et la coupe ? + | La coupe, c’était l’année d’après. Elle n’est pas venue, elle avait la grippe. J’ai gagné devant personne.
! Sa vraie victoire : une troisième place, et le rire de sa femme.
`
textes7.bertrande=`
* [neuf] Soif ? Non ? Tu auras soif. Tout le monde a soif.
* [gagne] Gagné. Bois quand même.
* [perdu] Perdu. Tiens. De l’eau. Ça ne console pas. Ça rince.
* [longtemps] J’ai porté neuf cents seaux depuis. Tu n’étais au bout d’aucun.
* [matin] Premier seau pour la boulangère, deuxième pour le forgeron. … Le troisième aussi.
* [cheval] Il boit un seau et demi. Le demi, c’est pour jouer.
* [n2] {nom}. *Elle pose ses seaux.* Tu vois. Je les ai posés.
~ garin.bertrande Il t’a parlé de dix heures ? … J’y passe parce qu’il fait chaud. Chez lui. C’est tout.
~ nine.garde Nine ne me dit pas quelque chose. NINE. Qu’est-ce qui se passe ?
= Deux seaux
? C’est lourd ?
Un seau, c’est lourd. Deux, ça s’équilibre. C’est ce que je dis aux gens seuls.
> C’est une belle phrase. #phrase + | C’est une palanche. Mais si tu veux.
> Je peux essayer ? #essai + | Tiens. Droit. Respire. … Tu as arrosé trois personnes. C’est bien, pour un début.
? Je réessaie, avec les seaux ?
@essai Tu as arrosé une seule personne. Et c’était Eudes. Il avait besoin de se réveiller.
Tiens. Le dos droit. Regarde loin. L’eau suit les yeux.
> J’ai compris ! + | Ne pas regarder les seaux. Voilà. Dix ans d’apprentissage. Tu as mis dix minutes. Je suis un peu vexée.
> Trop dur. | Oui.
? Tu portes combien de seaux par jour ?
Cent soixante. Le cent soixante et unième, je le verse sur mes pieds. C’est ma paie.
> Tu mérites mieux. #mieux + | Mieux que de l’eau fraîche sur les pieds ? Tu n’as jamais eu chaud aux pieds, toi.
> C’est énorme. | C’est la soif des autres qui est énorme. Moi, je marche.
= Nager
? Tu dois bien nager, toi.
*Elle regarde le puits. Elle regarde ses pieds.* L’eau, je la porte. Elle ne me porte pas.
> Tu ne sais pas nager ? #nager + | Personne ne le sait. Une porteuse d’eau. Avoue que c’est drôle. … Ris pas trop fort.
> Moi non plus. #pareil + | Ah bon ? … Ah bon. *Elle a l’air de quelqu’un qui vient de poser deux seaux.*
! Bertrande ne sait pas nager.
? Tu voudrais apprendre ?
@pareil À deux, alors. Toi d’un côté, moi de l’autre. Ça s’équilibre.
@nager Goulven dit qu’il suffit de ne rien dire et de flotter. Il dit ça de tout.
L’eau, c’est fait pour être dans quelque chose.
> On commence par les pieds. #pieds + | Demain. À la fontaine. Avant tout le monde. … Si je crie, tu dis que c’est le héraut.
> Tu flotteras très bien. | Tu dis ça parce que je suis large.
? Et cette leçon ?
@pieds J’ai mis la tête sous l’eau. J’ai ouvert les yeux. C’était bleu partout. Quarante ans que je la porte, et je n’avais jamais regardé dedans.
Les pieds, ça va. Le reste réfléchit.
> C’était comment ? + | Silencieux. Et léger. *Elle sourit.* La prochaine fois, j’emmène Garin. Il rouillera. Tant pis.
! Elle a ouvert les yeux sous l’eau, et tout était bleu.
= Dix heures
? Tu t’arrêtes longtemps, à la forge.
L’eau prend son temps. À verser.
> Cinq seaux ! #cinq + | … C’est une grande forge. … C’est un petit homme. Non. C’est un grand homme. Verse-toi un verre et tais-toi.
> Bien sûr. | *Elle change la palanche d’épaule. Elle est toute rouge. C’est le soleil.*
? Il t’a parlé, le forgeron ?
@cinq Il a dit : « Il y a une nappe. » J’ai dit : « Bon. » Tu crois que c’était une invitation ?
« Hm. » Il a dit « Hm ». Mais dans l’autre sens. Vers le haut.
> C’était une invitation ! + | … Il faut que je lave quelque chose. Moi. Il faut que je ME lave. J’ai de l’eau, au moins.
> Demande-lui. | Je lui demanderai demain. À dix heures. À neuf heures cinquante-huit.
`
textes7.guilhem=`
* [neuf] Approche, approche ! Une louche ? Un ruban ? Une louche avec un ruban ?
* [gagne] Victoire ! Pour toi, moitié prix ! Le double pour les autres !
* [perdu] J’ai justement un onguent contre la défaite ! C’est de la moutarde. Ça occupe.
* [longtemps] Un voyage ? Raconte ! J’ai déjà vendu ta place dans la file, mais raconte !
* [cheval] Je te l’échange contre quatre casseroles. Cinq ? Cinq ET la louche ?
* [compagnon] {compagnon} a mis le nez dans le sac « pas à vendre ». Il a du goût.
* [n2] {nom} ! À toi, je dis quand c’est de la camelote. C’est de la camelote.
~ pernelle Pernelle a calé son lit avec mes cuillères. Je dors au-dessous. Ça grince en rythme.
~ perrine.oubli Le sac de Perrine ? C’était un chapeau superbe. Il avait un peu le goût de beurre.
= Tout à vendre
? Qu’est-ce que tu vends ?
Tout ! Sauf ça. Et ça. Et ça non plus. Le reste, c’est moche, je te le laisse à moitié prix.
> Et dans ce sac-là ? #sac + | Celui-là ? Rien. Des vieilleries. Pas à vendre. *Il s’assied dessus.*
> Une louche, alors. | Ah ! … Non, attends. Pas celle-ci. On a fait trois frontières ensemble.
? Tu as vendu quelque chose, aujourd’hui ?
Une cuillère ! À moi-même. J’ai négocié ferme. Je me suis eu.
> Tu ne veux pas vendre. #garder + | … Chut ! C’est mauvais pour les affaires. Quand on aime les choses, on fait un très mauvais marchand. Mais un excellent dos.
> Baisse les prix. | Je les baisse ! Et quand quelqu’un s’approche, je les remonte. C’est un réflexe.
? Qu’est-ce qu’il y a dans le sac ?
@sac Une toupie qui boite, un gant d’enfant, une boîte à musique muette. Chaque fois que j’ai quitté un endroit où on m’avait dit « reste », j’ai pris une petite chose. Pour me souvenir que j’aurais pu.
Pas à vendre ! C’est écrit dessus !
> Et ici, on t’a dit « reste » ? #reste + | … Pernelle, oui. Enfin, elle a dit : « Ton lit est de travers, mais il est à toi. » C’est la plus belle phrase qu’on m’ait dite. Et il est VRAIMENT de travers.
> C’est triste. | Non, non ! C’est lourd. C’est différent. Ça se porte.
! Dans le sac « pas à vendre » : tous les endroits où on lui a dit « reste ».
? [n3] Tu repars bientôt ?
@reste J’ai refait mon sac. Je l’ai défait. Je l’ai refait. Puis j’ai planté un clou dans le mur, et je l’ai accroché. Un clou, {nom}. C’est la première fois que je plante un clou.
Dès demain. Je le dis tous les jours. C’est très long, demain.
> Il tient, ce clou ? + | De travers. Pernelle a dit qu’il était parfait. On va bien ensemble, tous les trois : elle, le clou et moi.
! Il a planté un clou. Il reste.
= Les cuillères presque droites
? Elles sont tordues, tes cuillères.
« Presque droites » ! C’est la marque. Je les taille le soir. La lune bouge. La cuillère suit.
> J’en prends une. #cuillere + | Tu… vraiment ? Pour manger ? Personne ne l’a jamais fait. Tu dois tourner la tête un peu. Voilà. C’est convivial.
> Prends un étau. | Alors elles seraient droites, et ce serait des cuillères. Tout le monde en fait, des cuillères.
? Ma cuillère fuit.
@cuillere C’est pour refroidir la soupe ! … Je viens de l’inventer. Attends, je le note. « Cuillère refroidissante. » Je double le prix.
Laquelle ? Je ne t’en ai pas vendu ! Tu en voulais une ?
> Elle me plaît quand même. + | *Il ouvre la bouche. Il la referme.* C’est la première fois que quelqu’un revient. D’habitude, c’est moi qui pars.
= La route
? C’est loin, là où tu es allé ?
Le plus loin, c’était une auberge sans porte. On entrait par la fenêtre. La patronne disait que ça triait les gens.
> Encore une ! #histoire + | Une ville où l’on paie en saluts. J’ai acheté un âne en m’inclinant. J’ai eu mal au dos trois mois. Le mien, pas celui de l’âne.
> C’est vrai, ça ? | Bien sûr. À trois mots près. Je ne dirai pas lesquels.
? Et le plus bel endroit ?
Une colline. Il n’y avait rien. Un banc. Quelqu’un avait gravé : « Assieds-toi, tu es arrivé. » J’ai obéi. J’ai pleuré. Puis il a plu et j’ai vendu un parapluie.
> À qui, s’il n’y avait personne ? + | À moi. Je t’ai dit : je suis mon meilleur client.
> Tu y retourneras ? + | Pas besoin. J’ai copié la phrase. Elle est sous mon lit. Pernelle a cru que c’était un défaut du bois.
`
textes7.mahaut=`
* [neuf] Bonj… a… atchoum ! Pardon. C’est toi ou c’est le mimosa.
* [gagne] Une victoire ! Il te faut du laurier ! … a… tchoum ! Prends-le vite.
* [perdu] Tiens, une pensée. C’est une fleur. C’est aussi une pensée.
* [longtemps] Les pivoines t’ont attendu. Elles ont tenu jusqu’à hier.
* [matin] Le matin, elles me disent bonjour. Et moi, j’éternue. C’est notre dialogue.
* [soir] Le soir, le pollen se couche. Je respire par le nez. C’est grisant.
* [compagnon] {compagnon} a mangé un œillet. Il a choisi le plus cher.
* [n2] {nom}, sens-moi ça ! Et dis-moi. Moi, je ne peux pas.
~ florimond.reste Il a fini une chanson. J’ai pleuré. Ce n’était PAS le pollen.
~ ysee Ysée a arrosé mon étal en regardant le ciel. Pendant une heure. Les tulipes nagent.
= Atchoum
? Tu es enrhumée ?
Allergique. Aux fleurs. … Vas-y, ris. Tout le monde rit. C’est de famille : mon père était pêcheur et il avait le mal de mer.
> Change de métier. #metier | Et quitter mes fleurs ? Pour un nez ?
> C’est de l’amour. #amour + | Voilà ! C’est exactement ça ! De l’amour qui coule un peu.
! La fleuriste est allergique au pollen.
? Sibylle n’a pas de remède ?
Trois ! Le premier me fait dormir. Le deuxième me fait chanter. Le troisième marche très bien, mais je ne vois plus les couleurs.
> Garde les couleurs. #couleurs + | C’est ce que j’ai répondu. Avec un mouchoir.
> Prends le deuxième ! | Florimond m’a suppliée d’arrêter. FLORIMOND.
? Tu n’as jamais senti une rose ?
@amour Une fois. À six ans, avant que ça commence. Je m’en souviens comme d’une chambre. Je suis fleuriste pour y retourner.
Avec les doigts. Une rose, au bout des doigts, ça sent très bien.
> Je peux te la décrire. #decrire + | Tu ferais ça ? … *Elle ferme les yeux pendant que tu cherches tes mots.* « Un peu comme une porte qui s’ouvre. » Oh. Oui. C’est elle.
> C’est dommage. | C’est mieux que ça. C’est un but.
! Elle a senti une rose à six ans. Une seule.
? [n3] Et la rose noire, sous cloche ?
@decrire Je la prépare depuis onze ans. Sans pollen. Rien que du parfum. Elle s’ouvre le mois prochain. J’ai peur, {nom}. Et si la chambre avait changé ?
C’est une expérience. Onze ans. N’éternue pas dessus. C’est mon travail.
> Je serai là. + | Alors viens tôt. Et si je pleure, ne me tends pas de mouchoir. Pour une fois, ce ne sera pas la peine.
> Elle sera belle. + | Elle est noire, elle penche, elle a une épine de travers. Elle est à moi. Bien sûr qu’elle sera belle.
! La rose noire n’a pas de pollen. Onze ans de travail.
= Le langage des fleurs
? Que veut dire une rose rouge ?
« Je t’aime. » La jaune : « Je suis jalouse. » L’ortie : « Tu as oublié mon anniversaire. »
> Fais-moi un bouquet. #bouquet + | Pour toi ? Du houx, du courage et un peu de travers. … Voilà. C’est toi. Ça pique et ça sent bon.
> Et le chardon ? | « Approche quand même. » C’est ma préférée.
? Quelqu’un t’a déjà offert des fleurs ?
… À une fleuriste ? Personne n’ose. On dit : « Elle en a déjà plein. »
> *Lui offrir une pâquerette* #paquerette + | *Elle ne dit rien pendant très longtemps. Elle n’éternue même pas.* … Elle vaut trois sous. Je ne l’échangerais pas contre la boutique.
> C’est logique. | C’est très logique. C’est ce qui est triste.
! Personne n’offrait de fleurs à la fleuriste. Jusqu’à toi.
= Le barde du dessus
? Florimond est un bon locataire ?
Il paie en couplets, il laisse couler l’eau et il ne finit rien. J’ai une fougère qui ne pousse qu’en l’écoutant. Je ne peux pas le mettre dehors. C’est pour la fougère.
> Pour la fougère, hein. #fougere + | Parfaitement. … Elle s’appelle Clémentine. Elle l’aime beaucoup.
> Augmente le loyer. | À deux couplets ? Il en mourrait. Moi aussi.
? Clémentine va bien ?
@fougere Elle a fait une feuille en forme de cœur. Je l’ai coupée. Je l’ai mise dans un livre. Je n’ai rien dit à personne. Et surtout pas au plafond.
Qui est Clém… Ah ! Tu as parlé à la fougère.
> Le plafond a des oreilles. + | Le plafond a un luth. C’est bien pire.
`
textes7.aldric=`
* [neuf] Bienvenue ! Admire ce rouge ! *Il montre un coupon vert.*
* [gagne] Ta victoire m’a inspiré une couleur. « Sang de champion. » *C’est du turquoise.*
* [perdu] Il faut du bleu, pour se consoler. Tiens. *C’est du orange. C’est très consolant.*
* [soir] Le soir, toutes les étoffes sont grises. C’est mon heure préférée. Je suis à égalité.
* [n2] {nom}, touche ça. Ferme les yeux. Les couleurs, c’est pour les gens pressés.
~ odile Ma femme m’a offert une cape. Bleue. Magnifique. Personne n’ose me contredire.
= Les couleurs
? C’est du vert, ça, non ?
Du vert ? Ça ? … *Il baisse la voix.* C’est du vert ?
> Un très beau rouge. #rouge + | Ah ! Tu m’as fait peur. … Merci. Merci d’avoir hésité avant de le dire.
> Oui, vert. #vert + | … Vingt ans. Je me disais bien que Colas faisait une tête.
? Tu sais, pour les couleurs ?
@vert Je le sais depuis toujours. Le monde est en deux teintes : ce qu’Odile porte, et le reste.
@rouge Je me doute. Les clients clignent des yeux. Mais elle, elle se donne tant de mal pour que je ne le sache pas…
> Elle fait semblant pour toi. #semblant + | Et moi, je fais semblant pour elle. Vingt et un ans qu’on se protège du même secret. C’est la plus belle étoffe que je connaisse.
> Dis-le-lui. | Et lui enlever ce plaisir ? Elle reteint la nuit ! En chaussettes ! Je l’entends chanter !
! Aldric sait qu’il confond les couleurs. Odile ne sait pas qu’il sait.
? Odile teint toujours la nuit ?
@semblant J’ai laissé un coupon exprès, hier. Très faux. Elle a chanté deux heures. Je me suis endormi le plus heureux des hommes.
Qui teint ? Personne ne teint. Dors.
> Vous êtes merveilleux. + | Nous sommes assortis. C’est mon métier.
= Le toucher
? Comment reconnais-tu un tissu ?
Le velours ronronne. La soie s’enfuit. Le lin te serre la main. La laine te demande si tu as mangé.
> Et ma cape ? #cape + | *Il la frotte entre deux doigts.* Elle a eu peur, récemment. Et elle est restée. Bonne cape.
> Et le cuir ? | Le cuir ne dit rien. Il a déjà tout dit quand il était vache.
? Tu rêves en couleurs ?
En textures. Cette nuit, j’ai rêvé d’un nuage. C’était de l’alpaga.
> J’aimerais voir ça. + | Ferme les yeux. Tends la main. … Voilà. C’est le chat. Mais tu as compris l’idée.
> C’est curieux. | C’est doux.
= Trois écharpes
? Pourquoi trois écharpes ?
Trois rouges exactement pareils ! Je ne sais pas choisir. *L’une est verte, l’autre est prune.*
> Exactement pareils. #pareils + | Tu vois ! Toi, au moins ! Les gens me sourient toute la journée. Ça doit être la coupe.
> Tu n’as pas chaud ? | Horriblement. L’élégance, c’est une fièvre.
? Tu m’en donnerais une ?
@pareils La rouge ? Tiens. … Attends, laquelle est la… Choisis, toi. Et ne me dis pas pourquoi tu as ri.
Ah non. À trois, elles se parlent.
> Je prends la rouge. + | Excellent choix. Garde-la bien. Et si quelqu’un te dit qu’elle est verte… offre-lui un verre.
`
textes7.milo=`
* [neuf] HALTE ! Mot de passe ? … Il n’y en a pas. Mais fallait demander.
* [gagne] JE LE SAVAIS ! J’aidais, de loin ! Je frappais en même temps !
* [perdu] C’est pas grave. Moi, hier, j’ai perdu contre une porte.
* [cheval] IL EST GRAND ! Je peux monter ? Dessous, alors ? À côté ?
* [compagnon] {compagnon} est mon écuyer, maintenant. Il a pas dit non.
* [n2] {nom} ! On fait un duel ? Je te laisse mille points d’avance ! Non, cent !
~ lison Lison triche. Elle gagne. C’est comme ça que je sais qu’elle triche.
= Chevalier Milo
? Tu es chevalier ?
Oui ! J’ai un heaume, une cape et une blessure. *Il montre une égratignure avec un pansement énorme.*
> C’est une casserole. #casserole | C’est un heaume avec un MANCHE. Pour l’attraper si on le perd. Le tien, il en a pas.
> À tes ordres, chevalier. #ordres + | … Pour de vrai ? *Il se met au garde-à-vous. La casserole tombe sur ses yeux.* Repos !
? Des nouvelles du royaume ?
@ordres J’ai sauvé un scarabée ! Il voulait pas. Je l’ai sauvé quand même. Tu notes, écuyer ?
@casserole J’ai essayé ton casque, chez la sœur. On voit rien ! Le mien est mieux. On entend la soupe, dedans.
Tout va bien. Une fourmi a attaqué, mais on a négocié.
> Bravo, Milo. + | C’est normal. C’est le métier.
> Et la peur ? #peur + | Un peu. Le soir. Mais je mets la casserole sur la table de nuit, et elle fait peur au noir.
= La technique secrète
? Tu as une botte secrète ?
OUI ! Je cours, je crie, je ferme les yeux ! Personne s’y attend ! Même pas moi !
> Ouvre les yeux. #yeux + | … Ouverts ? Mais alors, je vois quand ça arrive ! … Oh. OH ! C’est ÇA, le truc ?!
> Terrible ! | Je sais. J’ose à peine l’utiliser.
? Tu ouvres les yeux, maintenant ?
@yeux OUI ! J’ai touché la porte ! Au milieu ! Elle a grincé ! J’ai gagné, {nom} ! CONTRE LA PORTE !
Presque. Un. Le gauche.
> Tu m’apprends ? #apprends + | Moi ? T’apprendre ? … Bon. D’abord, il faut une casserole.
> Elle voudra sa revanche. | Elle est coincée depuis. Oncle Garin a dû la raboter. Elle a pas supporté.
! Milo a enfin battu la porte. Les yeux ouverts.
= Papa
? Tu fais quoi, plus tard ?
Le tour du monde. Le grand. Pour voir si je croise quelqu’un.
> Ton père ? #papa + | Ouais. Je lui dirai : « Je t’ai cherché, mais je suis pressé. » Comme lui. … Et après, je lui montrerai mon épée.
> Bonne route ! | Pas tout de suite ! Y a de la tarte.
? Tu pars toujours autour du monde ?
@papa Plus tard. Oncle Garin m’apprend à siffler. Et Maman fait un orange qu’on voit que chez nous. On peut pas partir au milieu d’un orange.
Demain. Enfin, après le goûter. Enfin, quand je serai grand.
> Tu as raison. + | Hm. *Il a exactement la voix de son oncle.*
`
textes7.aubry=`
* [neuf] Bonj… *Il ferme les yeux. Tu attends. Il les rouvre.* …our.
* [gagne] Tu as gagné ? J’ai rêvé que je t’applaudissais. C’était bien.
* [perdu] La pâte retombe. On la pétrit. Elle remonte. *Il bâille.* Pareil.
* [matin] Pour toi, c’est le matin. Pour moi, c’est la fin de quelque chose.
* [nuit] Ah ! Quelqu’un qui est réveillé quand je le suis ! On est combien ? Deux ? Trois avec le four ?
* [n2] {nom}… Tiens, tiens-moi debout une minute. Merci.
~ perrine Elle t’a parlé des chaussettes ? … On danse très bien. Surtout elle.
= Dormir
? Tu dors, parfois ?
Entre les fournées. Contre les murs. Une fois, contre un client. Il était moelleux.
> Va te coucher ! #coucher | Le pain ne se lève pas tout seul. … Si. Justement. Mais il aime qu’on soit là.
> Je surveille le four. #surveille + | Tu… *Il dort déjà. Il sourit.*
? Tu as pu dormir ?
@surveille Dix minutes ! DIX ! J’ai eu le temps de faire un rêve avec un début ! Tu as sorti les miches à la seconde près. Tu veux un travail ?
Un peu. Debout. En tas.
> Quand tu veux. + | Attention. Je suis un homme fatigué. Je pourrais dire oui.
? De quoi rêves-tu ?
D’un dimanche. Je ne sais pas ce que c’est. On m’a décrit. Il y a une couverture et rien au bout.
> Prends-en un ! #dimanche + | Et le pain ? … Perrine sait faire le pain. Elle fait des soleils. Les gens mangeraient des soleils, un dimanche… *Il s’assied.*
> Ça viendra. | Tout lève. Il suffit de fermer la porte et d’attendre.
! Maître Aubry rêve d’un dimanche.
? Et ce dimanche ?
@dimanche J’ai dormi jusqu’à midi. J’ai ouvert les yeux : il y avait une brioche sur l’oreiller. Et ma femme autour. J’ai cru que j’étais mort. J’étais juste reposé.
Je l’ai mis sur le calendrier. Avec de la farine. Le vent est passé.
> À dimanche prochain ! + | Il y en a UN AUTRE ?
! Il a eu son dimanche. Il a cru qu’il était mort.
= La nuit
? C’est comment, la ville à trois heures ?
Elle respire. On entend Eudes marcher. Et s’arrêter. Et ronfler. Puis marcher.
> Tu l’aimes, cette heure. #trois + | C’est la seule où personne ne me demande rien. Et où tout le monde a déjà faim, sans le savoir. C’est gentil, comme pensée.
> Ça fait peur. | Non. Le four est allumé. On ne peut pas avoir peur d’une ville qui a un four allumé.
? Un secret de boulanger ?
Chaque matin, je fais un pain de plus. Pour personne. Il y a toujours quelqu’un, pour le pain de personne.
> Pour qui, ce matin ? + | Pour toi. … Je ne le savais pas ce matin. C’est comme ça que ça marche.
! Un pain de plus, chaque matin, pour « personne ».
`
textes7.thibaud=`
* [neuf] Sens-moi ça ! … Alors ? Raconte. Avec des détails. C’est pour… mon carnet.
* [gagne] La victoire a une odeur ! Laquelle ? Dis-moi laquelle !
* [perdu] Tu as perdu ? Un fromage aussi, on croit qu’il est perdu. C’est là qu’il devient bon.
* [soir] Le soir, ils parlent plus fort. Les bleus surtout.
* [compagnon] {compagnon} a éternué devant mon munster. Voilà un connaisseur !
* [n2] {nom}, à toi je demande : franchement, celui-là, il sent quoi ?
~ colas.ensemble La soupe à trois, c’était mon idée. Non. C’était la tienne. Mais c’était mon comté.
~ martin Martin a mis un cataplasme de fromage à un cheval. Le cheval va mieux. Le fromage, non.
= Le nez
? Il sent fort, celui-là.
Fort comment ? Fort « cave » ou fort « chaussette d’évêque » ? Précise !
> Tu ne le sens pas ? #nez + | … Baisse la voix. Depuis l’hiver. Un rhume. Le rhume est parti. Il a emporté le reste.
> Chaussette. | Chaussette ! Parfait ! Il est à point ! Merci !
! Thibaud a perdu l’odorat. Il ne l’a dit à personne.
? Et ton nez ?
@nez Toujours rien. Je goûte avec les yeux. Je tape dessus, j’écoute. Et je regarde la tête des clients. Une bonne tête vaut un bon nez.
Mon nez ? Superbe ! Un nez de compétition !
> Je serai ton nez. #sera + | Toi ? Tu… *Il te tend un petit chèvre, très solennel.* Alors, commence. Et ne mens jamais. Pas sur un chèvre.
> Dis-le à Colas. | Il rirait. … Non. Il ne rirait pas. C’est pire.
? Qu’est-ce que je dois sentir ?
@sera Celui-ci. Doucement. … « La pluie sur une grange » ? *Il ferme les yeux.* Oui. Oui, c’est ça. Je le vois. Encore un.
Tout ! Le monde entier est un fromage qu’on n’a pas ouvert !
> « Le foin d’août. » + | … C’est celui de ma mère. *Il se mouche. Pour rien. Pour faire comme si.*
> « Un lundi. » + | Un LUNDI ? Alors on le remet en cave. Il ne sortira que vendredi.
? [n3] Tu l’as dit à tes colocataires ?
Colas a mis du poivre partout. Martin m’a prêté son cheval « parce que lui, il sent pour deux ». Ils le savaient depuis janvier. Depuis JANVIER. Ils finissaient ma soupe en disant qu’elle sentait bon.
> Ce sont de bons amis. + | Ce sont des menteurs magnifiques. Ce matin, j’ai cru sentir quelque chose. C’était peut-être le bonheur. Ça sent un peu la chèvre.
! Colas et Martin savaient. Depuis janvier.
= Les noms
? Ils ont des noms, tes fromages ?
Celui-là, c’est Philibert. Il a coulé pendant l’orage. Celle-là, Aurore : elle ne sort que le matin.
> Bonjour, Philibert. #phil + | Il est ému. Regarde. Il coule.
> Je peux en manger un ? | Philibert ?! … Prends Gontran. On ne s’est jamais entendus.
? Comment va Philibert ?
@phil Il est parti. Vendu. À une dame très bien. J’ai glissé un mot dans le papier : « Pas trop près du poêle. »
Il s’affaisse. C’est l’âge. C’est magnifique.
> Il te manque ? + | Un peu. Puis j’ai rencontré Philiberte.
`
textes7.martin=`
* [neuf] Oh. Bonjour. Je… Il fait… Voilà. *Il regarde ses bottes. Elles vont bien.*
* [cheval] OH ! Comme tu es beau ! Quelle encolure ! Quel regard ! … Je parle au cheval. Bonjour.
* [gagne] C’était… Tu as… Bien. Très. *Il fait un geste. Il renverse un seau.*
* [perdu] Orage aussi, il rate des haies. Après, il fait comme si c’était la haie.
* [compagnon] Je peux… lui parler ? À {compagnon} ? *Il lui parle vingt minutes. Il est très éloquent.*
* [n2] Bonjour, {nom}. … J’ai dit la phrase entière ! Tu as entendu ?
~ colas Colas dit que je parle en dormant. Aux chevaux, hein. Rien qu’aux chevaux.
= Parler aux gens
? Tu n’aimes pas parler ?
Si. Mais les gens ont… des sourcils. On ne sait jamais ce qu’ils vont faire avec.
> Et les chevaux ? #chevaux + | Les chevaux ont les oreilles ! Tout est dedans ! En avant : content. En arrière : attends un peu. Toi, tu as des oreilles qui ne bougent pas. C’est angoissant.
> Je ne bouge plus les sourcils. #sourcils + | *Il te regarde longuement.* … Merci. C’est très reposant.
? On s’entraîne à parler ?
@sourcils D’accord. « Bonjour. Il fait beau. » … Et là ? Il y a une suite ? Personne ne m’a jamais dit qu’il y avait une suite !
Avec toi ? Pour de vrai ? *Il s’accroche à un licol qu’il n’a pas.*
> « Et toi, ça va ? » #cava + | « Et… toi. Ça va ? » OH. Ça REVIENT ! C’est comme une balle ! On se la renvoie !
> Parle-moi comme à Orage. #orage + | … Tu as fait une longue route. Tu dois avoir soif. On va prendre notre temps, tous les deux. … Oh. C’était facile.
? [n2] Tu as parlé à quelqu’un ?
@cava À Mahaut. J’ai dit : « Et toi, ça va ? » Elle a dit : « Oui. » J’ai oublié de préparer la suite. On est restés là. C’était très bien.
@orage À une cliente. Je lui ai dit : « Doucement, ma belle. » Elle m’a acheté trois selles. Elle n’a pas de cheval.
À un poney. Un petit poney. Il faut bien commencer.
> Bravo, Martin. + | *Ses oreilles deviennent toutes rouges. Elles bougent. Un tout petit peu.*
! Martin apprend à parler aux gens. Comme à des chevaux.
= Orage
? C’est lequel, ton préféré ?
Orage. Le gris. Il a peur du vent, des sacs, des papillons et de lui-même. On se ressemble. Mais lui, il court vite.
> Tu lui écris des lettres ? #lettres + | … QUI t’a… C’est le tiroir du bas, hein. Huit pages. C’est pour les soirs où je ne peux pas aller à l’écurie.
> Il est magnifique. | N’est-ce pas ?! Tu as vu ses CILS ?
? Que disent les lettres ?
@lettres « Cher Orage. Aujourd’hui, quelqu’un m’a parlé, et je n’ai pas renversé de seau. » C’est de toi que je parle.
Des choses de cheval. De l’avoine. Du ciel.
> Il te répond ? + | Il mange la lettre. C’est une façon de garder.
! Il écrit à son cheval. Son cheval mange les lettres.
= Le rêve
? Tu voudrais quoi, dans la vie ?
Un pré. Avec une porte ouverte. Et que personne ne parte.
> C’est beau. #pre + | C’est surtout difficile à clôturer.
> Colas veut un champ, lui. #champ + | Un champ ? Colas ? … Un champ à côté d’un pré… *Il se met à compter sur ses doigts. Il sourit à ses bottes.*
? Et le pré ?
@champ On en a parlé. Colas et moi. Avec des MOTS. Il met les légumes, je mets les chevaux. On a dessiné la limite. Elle passe au milieu d’une carotte.
Il est toujours dans ma tête. Il y a de l’herbe. Il y a Orage. Il y a un banc, maintenant. Pour toi.
> Et Thibaud ? + | Il veut une chèvre. Il dit qu’il la sentira venir. On n’a rien dit.
`
textes7.tibere=`
* [neuf] « Et ce jour-là, une personne inconnue s’avança. » Tu es à l’heure. C’est rare, pour un personnage.
* [gagne] Je l’avais écrit. Page huit cent douze. Avec une faute, mais je l’avais écrit.
* [perdu] J’avais écrit que tu gagnerais. J’ai barré. Ça a fait un trou. Le trou te ressemble un peu.
* [longtemps] Tu as manqué onze pages ! J’ai dû parler du temps.
* [nuit] La nuit, l’encre écrit plus noir.
* [n2] {nom}. Je t’ai donné un paragraphe. Entier. Avec une virgule en velours.
~ ysee Ysée a mis sa soupe sur mon chapitre neuf. Il a du goût, maintenant.
~ anselme Anselme veut quatre mètres pour son géant. Je lui en ai laissé trois et demi. C’est de l’histoire.
= Écrire avant
? Tu écris ce qui va arriver ?
Je prends un peu d’avance. À mon âge, on n’est pas sûr d’être là pour la fin.
> Et ça se réalise ? #realise + | Quand les gens le lisent, oui. C’est tout le secret des prophéties : il faut bien les faire relier.
> C’est de la triche. | C’est du brouillon.
? Que vas-tu écrire sur moi ?
@realise Je ne dis rien. … « Elle ou lui revint. » C’est tout ce que j’ai mis. Et te voilà.
J’hésite. « Brave » est pris. « Téméraire » coûte cher en encre.
> Mets que j’ai eu peur. #peur + | … Tu es la première personne à me le demander. Les autres veulent « sans peur ». Personne ne lit les gens sans peur.
> Mets « grand ». | Combien de mètres ? J’ai une tolérance d’un demi-mètre.
? Et le paragraphe sur ma peur ?
@peur « {nom} trembla, puis entra. » J’ai enlevé tout le reste. Le chapitre fait une ligne. C’est mon meilleur.
Quelle peur ? Tu as eu peur ? Attends, je cherche une plume.
> Merci, Tibère. + | Ne me remercie pas. Relis-toi. Personne ne se relit.
! Son meilleur chapitre fait une ligne : « … trembla, puis entra. »
= La dernière page
? Comment finit ton livre ?
Je ne sais pas. J’ai soixante-dix-neuf ans et je suis en retard. Je n’ai écrit que jusqu’à demain matin.
> Alors écris demain soir. #demain + | Demain soir… « Il y avait de la soupe. » Oui. C’est un excellent rebondissement.
> « Fin. » | *Il pose la main sur la page, comme pour la protéger du froid.* Pas encore. Pas ce mot-là.
? Tu as peur de la fin ?
@demain Depuis que j’écris un soir d’avance, j’ai toujours rendez-vous. C’est très élégant, comme piège. Merci.
Comme tout le monde. Mais moi, je dois la mettre au propre.
> Laisse-la à quelqu’un d’autre. #laisse + | … Lison a une belle écriture. Penchée. Elle dessine des chats dans les marges. Un livre d’histoire avec des chats. Ce serait… Oh, ce serait bien mieux.
> Elle peut attendre. | Elle attend très bien. C’est même la seule chose qu’elle sache faire.
? [n3] Lison écrira la suite ?
@laisse Elle a commencé. « Chapitre mille. Moustique n’a pas fait exprès. » Je l’ai lu trois fois. Il y a tout. Le crime, la grâce, le doute.
Je ne lui ai pas demandé. Et si elle disait oui ?
> Tu seras dedans. + | Au chapitre mille deux. J’y suis « un monsieur gentil avec un gland sur la tête ». … Je n’aurais pas trouvé mieux.
! C’est Lison qui écrira la suite. Avec des chats dans les marges.
`
textes7.clarisse=`
* [neuf] *Coup de sifflet.* Distance réglementaire. … Voilà. Bonjour.
* [gagne] Victoire homologuée. Tenue correcte. Un léger excès de fierté à la sortie. Toléré.
* [perdu] Défaite homologuée. Beau salut à la fin. Je note toujours les saluts.
* [soir] Le règlement dit que je suis en repos. Je n’aime pas cet article.
* [compagnon] {compagnon} a franchi la ligne. Pas de sanction. C’est écrit nulle part. J’ai vérifié deux fois.
* [n2] {nom}. *Elle range son sifflet dans sa poche. C’est considérable.*
~ anselme Mon père dit que j’ai sifflé à ma naissance. C’est exagéré. Une fois. Court.
~ colas.concours La betterave avait un faux certificat de courge. C’est l’affaire la plus grave de ma carrière.
= Siffler
? Tu siffles aussi à la maison ?
Uniquement en cas de faute. Coudes sur la table. Récidive de dessert. Chat sur la ligne.
> Et toi, qui te siffle ? #qui + | … Personne. *Elle cherche l’article. Elle tourne trois pages.* Il n’y a personne.
> Pauvre Lison. | Elle fait appel. Elle gagne. Elle a de meilleurs avocats que moi : elle pleure et le chat ronronne.
? Je peux te siffler, une fois ?
@qui *Elle te tend le sifflet, à deux mains, comme un oisillon.* Une fois. Pour voir.
Certainement pas. C’est un instrument de précision.
> *Coup de sifflet* « Repos ! » #repos + | *Elle s’assied. D’un coup. Elle a l’air de découvrir les chaises.* … Combien de temps, le repos ? Il faut le préciser. Non. Ne le précise pas.
> Je n’ose pas. | Sage. Il est accordé en sol.
? Tu t’es reposée ?
@repos Onze minutes. J’ai regardé Lison jouer. Elle triche avec une grâce incroyable. Je n’ai rien dit. J’avais le sifflet dans l’autre pièce. Exprès.
J’ai inscrit « repos » mardi à quinze heures. J’ai été très ponctuelle.
> Recommence. + | Douze, demain. On augmente progressivement. Sinon, claquage.
! Clarisse apprend à laisser le sifflet dans l’autre pièce.
= Juste
? C’est dur, d’être arbitre ?
On déçoit la moitié des gens. Quand on est bonne, c’est jamais la même moitié.
> Tu t’es déjà trompée ? #erreur + | Une fois. Finale de l’an douze. J’ai vu un pied dehors. Il était dedans. Je suis allée le lui dire. Il avait déjà perdu. Il m’a remerciée. C’était pire.
> C’est ingrat. | C’est exact.
? Et le pied de la finale ?
@erreur Je passe devant l’endroit chaque matin. J’ai fait graver un petit pied sur la pierre. Dedans. À côté de la ligne. Comme ça, la pierre, elle, a raison.
Quel pied ? … Mon père t’a parlé du pied.
> C’est ça, la justice. + | C’est ce qu’il en reste quand on arrive en retard. Merci, {nom}.
> C’est du passé. | Le passé est très mal arbitré.
! Une seule erreur, un pied. Elle l’a fait graver du bon côté.
= Les règles
? Il y a une règle que tu n’aimes pas ?
L’article neuf. « L’arbitre n’applaudit pas. » … J’ai les mains derrière le dos pendant tout le duel. Tu croyais que c’était pour l’allure ?
> Applaudis des pieds. #pieds + | *Elle réfléchit.* Le règlement dit « les mains ». Il ne dit rien des orteils. … Tu es redoutable.
> Change l’article. | On ne change pas une règle parce qu’elle fait mal. On la change parce qu’elle est fausse. … Je vais relire l’article neuf.
? [gagne] Tu as applaudi ?
@pieds Des dix orteils. Dans mes bottes. Pendant tout le salut. Personne n’a rien vu. J’ai des ampoules. C’était superbe.
Je n’ai pas le droit de répondre. *Ses yeux répondent très bien.*
> Je l’ai entendu. + | C’est impossible. … Tu l’as entendu ?
`
textes7.lison=`
* [neuf] T’as vu Moustique ? Il est gris, il a l’air coupable. C’est normal, il l’est.
* [gagne] T’as gagné ! Maman dit que ton salut était « réglementaire ». Chez nous, c’est un bisou.
* [perdu] T’as perdu ? Fais appel ! Moi, je fais toujours appel !
* [n2] {nom} ! Viens voir la cachette ! T’as pas le droit de la dire !
~ milo Milo a pleuré quand le scarabée est parti. Il dit que c’était la casserole. Ça veut rien dire.
~ tibere Papi Tibère m’a donné une plume. Une vraie ! Il a dit : « Continue. » Continue quoi ?
= Moustique
? Il a fait quoi, ton chat ?
Il a mangé le poisson de Rozenn. Et le règlement de Maman. Surtout la page sur les chats.
> Il est malin. #malin + | Il est trop malin. Des fois, je crois que c’est lui qui m’a.
> Il faut le punir. | Je l’ai puni. Il a eu moins de caresses. Il a tenu deux minutes. Moi, une.
? Où est Moustique ?
@malin Dans le chapeau du héraut ! Aubin sait pas ! Il croit qu’il ronronne d’inspiration !
Là. Non, là. Il était là. C’est ça, un chat : c’est toujours « était ».
> On le cherche ? #cherche + | OUI ! Toi en haut, moi en bas ! … Il est derrière toi. Il était derrière toi depuis le début.
? Il t’aime bien ?
Il me ramène des souris mortes sur l’oreiller. Maman a sifflé. Papi a dit : « C’est un hommage. » Moi, je dis merci et je change d’oreiller.
> C’est de l’amour. + | Ouais. C’est de l’amour avec une queue.
= Tricher
? Tu triches aux billes ?
Non. J’ai des règles à moi. Elles sont écrites. En tout petit. À l’envers. Dans ma poche.
> Montre ! #regles + | « Règle un : Lison gagne. Règle deux : si Lison perd, voir règle un. » C’est clair, non ?
> Ta mère est arbitre ! | Justement. Je m’entraîne contre les meilleurs.
? Tes règles ont changé ?
@regles J’en ai ajouté une. « Règle trois : si Milo pleure, on recommence. » C’est embêtant, il pleure souvent. Du coup, on joue plus longtemps.
Non. Elles sont parfaites. Je les relis, des fois. Je suis émue.
> C’est une bonne règle. + | C’est Papi qui dit : « Gagner tout seul, c’est perdre un copain. » Je l’ai mis en petit, à l’envers.
! Règle trois : si Milo pleure, on recommence.
= Plus tard
? Tu veux faire quoi, plus tard ?
Arbitre, championne, chat, ou écrire des livres. Ça dépend du goûter.
> Commence par le livre. #livre + | J’ai commencé ! « Chapitre mille. Moustique n’a pas fait exprès. » C’est une histoire vraie. Enfin, il a fait exprès.
> Chat, c’est bien. | Je sais. Mais c’est bouché. Y en a déjà un à la maison.
? Il avance, ton livre ?
@livre Chapitre mille trois ! Tu es dedans ! Tu es « une personne avec une épée et un gros cœur, qui sait pas chercher un chat ».
Quel livre ? Oh, tu crois que je devrais écrire un livre ?
> C’est très juste. + | J’écris que des choses vraies. Sauf quand c’est mieux.
`
textes7.pernelle=`
* [neuf] Tu tombes bien. Tu trouves ça droit, toi ? … Ne réponds pas tout de suite.
* [gagne] Bravo ! Je t’ai fait une étagère ! Elle est… Elle a du caractère.
* [perdu] Une planche ratée, ça fait deux belles cales. Pense à ça.
* [soir] Le soir, je mesure les ombres. Elles, au moins, elles sont droites.
* [n2] {nom}, tiens-moi le bout. Non. L’autre bout. Voilà. On fait une bonne équipe de bouts.
~ guilhem.reste Il a planté un clou chez moi. Un clou ! De travers ! J’ai failli l’embrasser. Le clou.
~ garin Garin m’a fait une équerre. Elle est droite. Elle me juge.
= Mesurer deux fois
? Tu mesures deux fois, toi ?
Toujours ! Deux fois. Et je ne trouve jamais pareil. Alors je fais la moyenne. Alors je coupe à côté.
> Mesure trois fois ! #trois + | La troisième, elle contredit les deux autres. J’ai trois planches fâchées, maintenant.
> Coupe d’abord. #dabord + | … Et mesurer après ? Pour savoir ce que j’ai fait ? Mais c’est… reposant !
? Alors, ces mesures ?
@dabord Je coupe, je regarde, et je me demande ce que ça veut être. Hier, une porte est devenue un banc. Le banc est superbe. La maison est un peu ouverte.
@trois J’ai mesuré la règle. Elle est trop courte. Trois dents de moins. Moustique l’a mangée. Je suis droite, {nom} ! C’est la RÈGLE qui était fausse ! … Enfin, la moitié du temps.
C’est une planche. Elle penche. On penche ensemble.
> J’adore ce banc. + | Il a un pied de chèvre et un pied de biche. Il est très bien assis.
> Achète une règle. | Une neuve ? Tout le monde verrait que je me trompe quand même.
! La règle de Pernelle était trop courte. La moitié du temps, c’est quand même elle.
= La table du premier jour
? Tu as fait celle-là aussi ?
Ma toute première table. J’avais dix-sept ans. Mon père a posé son verre dessus. Le verre a glissé. Il l’a rattrapé, et il a dit : « Elle offre à boire. »
> Quel bon père. #pere + | Il s’asseyait toujours du côté bas. Il disait qu’il aimait recevoir les choses.
> Elle est bancale. | Elle est généreuse.
? Tu ne la répares pas ?
@pere La cale est prête depuis vingt ans. Je n’ai jamais voulu la mettre. Le jour où elle sera droite, plus rien ne glissera vers sa place.
Pourquoi faire ? Elle tient. Elle a des opinions.
> Laisse-la comme ça. + | *Elle fait rouler un crayon sur la table. Il descend tout doucement et s’arrête au bord, là où il n’y a personne.* Tu vois ? Il lui en envoie encore.
! La table penche vers la place de son père.
= Un vrai chef-d’œuvre
? Quel est ton rêve ?
Un escalier. En colimaçon. Sans un clou. Tout droit. … Enfin, tout rond, mais droit.
> Commence ! #escalier + | J’ai fait la première marche. On ne va pas loin, mais on y va bien.
> Sans un clou ? | Les clous, c’est pour les gens qui doutent. J’en ai trois caisses.
? Et l’escalier ?
@escalier Neuf marches ! Elles ne sont pas toutes de la même hauteur. On monte en dansant. Guilhem dit que c’est un escalier pour les gens gais.
Il est sur le plan. Le plan est de travers. C’est peut-être la table.
> Où mène-t-il ? + | Nulle part. Au plafond. On s’assied en haut, on regarde la pièce. On ne l’avait jamais vue d’ici. C’est peut-être ça, un chef-d’œuvre.
`
textes7.safiya=`
* [neuf] Bienvenue. Ici, on paie en pièces ou en histoires. Les pièces, j’en ai assez.
* [gagne] Une victoire ! Raconte, et le poivre est pour moi. Je veux dire : pour toi.
* [perdu] Les défaites valent le double. Elles ont plus de goût. Assieds-toi.
* [longtemps] Tu as un nouveau grain dans la voix. D’où viens-tu ?
* [soir] Le soir, le safran se tait et la muscade commence. Sens.
* [compagnon] {compagnon} a reniflé la cardamome, puis moi, puis la porte. Un voyageur.
* [n2] {nom}. J’ai mis ton bocal à la hauteur de mes yeux.
~ sibylle Sibylle prend mes épices pour ses remèdes. Je prends ses remèdes pour ma cuisine. On ne sait plus qui guérit.
~ guilhem.histoire L’auberge sans porte ? Il me l’a vendue trois fois. Elle est meilleure à chaque fois.
= Payer en histoires
? On peut payer en histoires ?
C’est même conseillé. J’en ai quatre cent sept, dans ce livre. Un sac de sel m’a coûté une histoire de fantôme. J’ai gagné au change : le sel, on le finit.
> Voici la mienne. #mienne + | *Tu racontes. Elle ne t’interrompt qu’une fois, pour demander la couleur du ciel.* … Payé. Et je te dois la monnaie.
> J’ai des pièces. | Bien sûr. *Elle les prend. Elle a l’air de quelqu’un à qui l’on a offert un chapeau vide.*
? Et la monnaie de mon histoire ?
@mienne La voici : un marchand avait vendu son ombre. Il vécut heureux, mais ses amis ne le trouvaient plus l’été. … C’est de ma grand-mère. Il y a une morale. Je la cherche encore.
Tu ne m’en as pas raconté ! Je n’avance jamais une histoire.
> Il était seul au soleil. + | … Voilà. C’était ça. Trente ans que je l’avais au bord de la langue. Prends du safran. Prends TOUT le safran.
> Drôle de marché. | C’est toujours l’ombre qu’on brade en premier.
! Quatre cent sept histoires dans le grand livre. La tienne en fait partie.
? Ta plus belle histoire, c’est laquelle ?
La quatre cent huitième. Je ne l’ai pas encore. C’est pour elle que je laisse la porte ouverte quand il fait froid.
> Je t’en trouverai une. #trouve + | Ne la cherche pas. Vis-la, et passe me voir. Je m’occupe de la virgule.
> Ferme la porte. | Tu as raison, il fait froid. *Elle la laisse entrouverte. D’un doigt.*
= Le bocal vide
? Pourquoi ce bocal est vide ?
C’est la place d’une épice que j’ai sentie une fois. Un port, la nuit. Quelqu’un cuisinait derrière un volet. J’ai frappé. On n’a pas ouvert.
> C’était quoi, l’odeur ? #odeur + | Le pain, l’orange, la pluie, et quelqu’un qui t’attend. J’ai trouvé les trois premiers.
> Mets du poivre. | On ne remplit pas une attente avec du poivre. Quoique. J’ai essayé.
? Et l’épice du volet ?
@odeur J’ai compris quelque chose. J’ai cuisiné, l’autre soir. Fenêtre ouverte. Quelqu’un s’est arrêté dans la rue et a reniflé. Longtemps. … Maintenant, c’est moi, le volet.
Toujours vide. Il est très lourd, pour un bocal vide.
> Tu as ouvert ? #ouvert + | J’ai ouvert. C’était Yann. Il a mangé trois assiettes, il a dit pardon, et il a réparé la charnière. L’épice, je crois que c’était ça : une charnière qui ne grince plus.
> Tu es arrivée. + | … Peut-être. Je vais écrire « ici » sur l’étiquette. Au crayon, pour commencer.
! L’épice qu’elle cherchait, c’était quelqu’un qui t’attend.
= Le nez
? Que sens-tu, chez moi ?
Le fer, le cuir, un peu de brioche. Et dessous… de la cannelle. Les gens à la cannelle cachent quelque chose de tendre.
> C’est faux ! #faux | *Elle respire.* Et maintenant, encore plus de cannelle.
> Et toi, tu sens quoi ? #toi + | Personne ne me l’a jamais demandé. … Dis-le, toi. … « La route quand il a plu » ? *Elle range un bocal qui était déjà rangé.*
? Une odeur que tu n’aimes pas ?
La poussière d’un coffre fermé. J’en ai ouvert un, un jour. Il y avait mes lettres. Celles que je n’avais jamais envoyées.
> Envoie-les. #envoie + | Elles ont vingt ans. Elles diraient bonjour à des gens qui ont changé de visage. … Une. J’en enverrai une. Demain. Avec un clou de girofle.
> Referme-le. | C’est fait. Mais maintenant, je sais où il est.
`
textes7.yann=`
* [neuf] Oh. Pardon. Bonjour. Pardon. *Il pose un tonneau. Il en portait deux.*
* [gagne] Bien joué. *Il te serre la main. Tu ne sens plus ta main. Il rougit.*
* [perdu] Ça arrive. Même aux grues.
* [soir] Le soir, je… range des fils. Des cordages ! Des cordages.
* [n2] {nom}. Tu veux… t’asseoir sur ma caisse ? C’est la bonne. Elle a un coussin.
~ rozenn Ma mère t’a crié dessus ? C’est bien. Elle ne crie que sur les gens qu’elle garde.
~ goulven.fier Il a dit que c’était droit. Mon phare. « C’est droit. » J’y pense tout le temps.
= Les fils
? Tu as du fil bleu sur la manche.
C’est… une algue. Une algue très… régulière.
> Tu brodes ? #brode + | *Il regarde à gauche. Il regarde à droite. Il hoche la tête, tout petit, tout en haut de lui-même.*
> Jolie algue. | Merci. Elle… pousse au point de croix.
! Yann, le docker, brode le soir.
? Tu brodes quoi, en ce moment ?
@brode Une vague. C’est dur, une vague. Si tu la fais trop bien, elle ne bouge plus. *Il te montre. Ses mains sont énormes. Le point est minuscule.*
Rien ! Des caisses ! Je brode des… je porte des caisses !
> C’est magnifique. #magn + | *Il devient de la couleur d’un homard. Il soulève un tonneau, pour se donner une contenance.*
> C’est tout petit. | Oui. Le reste de la journée est grand.
? Tu montres tes broderies à quelqu’un ?
@magn Depuis que tu as dit « magnifique », j’en ai laissé une sur le quai. Exprès. Le vent l’a prise. Une dame l’a ramassée. Elle l’a mise dans son livre. Elle souriait. Je n’ai rien dit. J’ai porté onze tonneaux.
Non. … Les hommes du port rigoleraient. Peut-être. Je n’ai pas essayé.
> Fais-le devant eux. #devant + | … À la pause ? Avec le tambour ? *Il avale sa salive. On l’entend.*
> Garde ton jardin. | C’est bien, ça. « Mon jardin. » Je pourrais le broder.
? [n2] Et les hommes du port ?
@devant J’ai sorti le tambour. Silence. Puis Gros-Louis a sorti son tricot. Puis le petit Paulin a demandé si je pouvais recoudre sa poche. On est sept, maintenant. Le jeudi. On ne parle pas. On coud. C’est la meilleure heure de la semaine.
Je n’ose pas. Mais Gros-Louis m’a regardé bizarrement. Il avait de la laine au coin de la poche.
> Bravo, Yann. + | *Il te serre dans ses bras. Tes pieds ne touchent plus terre. Il s’excuse. Il te repose. Il s’excuse encore.*
! Le jeudi, au port, sept dockers cousent en silence.
= Les messages
? Tu portes des messages, aussi ?
« Dis à ton père… » « Dis à ta mère… » C’est les plus lourds. On ne sait pas par où les prendre.
> Et si tu en changeais un ? #change + | Changer ? … « Dis à ton père qu’il est têtu. » Et moi, je dirais : « Maman demande si tu as mangé » ?
> Refuse. | J’ai essayé. Ils ont crié à travers le mur. J’ai repris le service.
? Tu as changé un message ?
@change Un seul. J’ai dit : « Elle trouve que ta soupe sent bon. » Il s’est levé. Il a remis du thym. Il a sifflé. Je suis un menteur. Je me sens très bien.
Non. Je suis honnête. C’est fatigant.
> C’était peut-être vrai. + | Je lui ai demandé. Elle a dit : « Évidemment qu’elle sent bon, c’est MA recette. » … C’était vrai, alors.
= La force
? Tu es très fort.
Il paraît. Le plus dur, ce n’est pas de soulever. C’est de reposer doucement.
> Qui t’a appris ça ? #appris + | Un nid. Il était sur une caisse. J’ai porté la caisse d’un bout à l’autre du quai sans que la mère s’envole. J’avais quatorze ans. Depuis, je porte tout comme ça.
> Bras de fer ? | Pardon. *Il a gagné. Il souffle sur ta main.* Pardon.
? Et ce nid ?
@appris Il y en a un chaque année. Au même endroit. Je laisse toujours une caisse vide. Le contremaître croit que j’ai oublié. Il ne dit rien. Il pose des miettes.
Quel nid ? … Ah. Basile t’a parlé.
> C’est beau, la force. + | Quand personne ne s’envole, oui.
= Les deux magasins
? On peut entrer, dans les magasins du môle ?
Bien sûr. La barre se lève quand on approche. C’est moi qui ai posé le contrepoids. *Il en est très fier. Il fait de son mieux pour que ça ne se voie pas.*
> Et tout là-haut ? #haut + | À la voilerie, il y a le coffre de Corentin. Il a dit : « Pour le premier qui monte. » On y est allés à sept. On est redescendus à sept. Sur la pointe des pieds. On n’a pas osé.
> Et le chat ? | Il garde la place. Je lui monte une peau de hareng. Il m’a rendu l’arête. On se respecte.
? Personne n’a ouvert le coffre ?
@haut Corentin dit qu’il a trouvé une île. Avec un pommier. Moi, je le crois. Un menteur aurait dit deux pommiers.
Quel coffre ? … Ah. Tu es monté voir le chat.
> Une île… | *Il regarde le large. Longtemps.* Il faudra bien que quelqu’un lui apporte de la farine. Pour la tarte.
! Le coffre du marin attend quelqu’un, au grenier de la voilerie.
`
textes7.maelle=`
* [neuf] Ohé ! Tu tiens debout, toi ? Sur ce truc qui ne bouge PAS ?
* [gagne] Belle manœuvre ! Je t’ai vu virer au dernier moment. Du grand largue !
* [perdu] Démâter, ça arrive. On coupe, on rame, on chante.
* [soir] À terre, le soir, le plancher est d’une immobilité répugnante.
* [compagnon] {compagnon} a le pied marin. Je l’engage comme second.
* [n2] {nom} ! Monte à bord ! Façon de parler. Il n’y a pas de bord. C’est ça, mon drame.
~ brune Ma sœur t’a fait un compliment ?! Assieds-toi. Tu es peut-être malade.
= Le mal de terre
? Tu as l’air pâle.
C’est la terre. Elle ne bouge pas. Mon estomac attend la vague. La vague ne vient pas. C’est abominable.
> Le mal de… terre ? #terre + | Le mal de terre. Douze ans de cap au large, et je vomis sur une place pavée. Si tu le répètes, je te passe sous la quille. Trouve-moi d’abord une quille.
> Assieds-toi. | Sur quoi ? Tout est FIXE !
! La capitaine a le mal de terre.
? Je peux te balancer, si tu veux.
@terre … Doucement. À gauche. À droite. … Oh. Oh, que c’est bon. Ne t’arrête pas. Si quelqu’un passe, on danse.
Me balan… Moi ? Je vais TRÈS BIEN. *Elle s’accroche à un lampadaire.*
> Un hamac ? #hamac + | J’en ai un ! Brune dit que ça grince. C’est le seul bruit intelligent de cette maison.
> Respire. | Ça sent le crottin. En mer, ça sent le loin.
? Pourquoi restes-tu à terre ?
@hamac Pour elle. Ma sœur. Elle ne dira jamais « reste ». Elle dit : « Il y a un crochet pour ton hamac. » Elle l’a posé elle-même. À la bonne hauteur. Tu comprends ? J’ai jeté l’ancre à un crochet.
Des réparations. Le bateau. La coque. … Le bateau est neuf.
> Dis-lui que tu l’as compris. #dis + | Lui dire ? À Brune ? Elle compterait ça comme une dette. … Tant mieux. Elle devra me garder jusqu’à ce qu’elle ait remboursé.
> Repars, alors. | Je repars toujours. Ce qui est nouveau, c’est que je calcule les retours.
! Elle a jeté l’ancre à un crochet posé par sa sœur.
= La mer
? C’est comment, le large ?
C’est rond. Tu es toujours au milieu. C’est très flatteur et très seul.
> Raconte une tempête. #tempete + | Trois jours. Le mât chantait. J’ai attaché le mousse, le chat et la soupière. On a perdu la soupière. On en parle encore à voix basse.
> Emmène-moi. #emmene + | Toi ? Tu supportes le hareng ? Le hareng, puis encore le hareng ? … On en reparlera un matin de brume. C’est là que je dis oui.
? Un matin de brume, tu disais ?
@emmene Demain, avant l’aube. Rien qu’un tour de la baie. Je te laisserai la barre. Si tu heurtes le phare, on dira que c’est lui.
@tempete On a retrouvé la soupière. Sur une plage. Un crabe y vivait. On la lui a laissée. Il avait mis un rideau.
Je dis beaucoup de choses. Les vagues effacent.
> Prends-moi au mot. + | *Elle te met son chapeau. Il te tombe sur les yeux.* Voilà. Maintenant, tu ne vois rien, comme tous les capitaines.
= Capitaine
? Comment devient-on capitaine ?
Le précédent est tombé à l’eau. Je l’ai repêché. Il m’a donné le chapeau. Il a ouvert une boulangerie, très loin des côtes.
> Tu as eu peur ? #peur + | La première nuit, j’ai donné tous les ordres d’une voix terrible. Puis je suis allée dans la cale et j’ai serré le chat. Le chat ne l’a jamais répété. C’est pour ça qu’il est quartier-maître.
> Quel chapeau ! | N’est-ce pas ! Il a deux pointes : une pour partir, une pour revenir.
? Tes hommes t’obéissent ?
@peur Depuis que je leur ai dit que j’avais peur, oui. Avant, ils obéissaient au chapeau.
Au doigt et à l’œil ! J’ai deux yeux et dix doigts, c’est une grosse équipe.
> C’est du courage, ça. + | C’est de la navigation. On dit où sont les rochers. Même quand le rocher, c’est toi.
`
textes7.brune=`
* [neuf] Garde trop haute. Coude trop loin. Bonjour.
* [gagne] Correct. *Elle sort un petit registre.* « Correct », c’est une avance. Tu me la rendras.
* [perdu] Tu as regardé l’épée. On regarde l’épaule. Ce conseil est gratuit. Le suivant ne l’est pas.
* [serie] Trois. … Bon. Je vais devoir ouvrir une page à ton nom.
* [soir] Le soir, on aiguise. Les lames, et le reste.
* [n2] {nom}. Pas « toi, là-bas ». {nom}. J’ai fait des progrès.
~ maelle Ma sœur dit qu’elle va « très bien ». Elle est accrochée au lampadaire.
~ isaure.regard Isaure t’a appris les épaules ? Tant mieux. Elle m’a appris la même chose. Je lui dois encore quatre compliments.
= Le registre
? C’est quoi, ce carnet ?
Mes dettes. On m’a dit « belle lame » en l’an dix. Je n’ai toujours pas remboursé.
> Un compliment n’est pas une dette. #dette + | Tout ce qu’on reçoit est une dette. C’est mon père qui… *Elle ferme le carnet.* C’est de la comptabilité.
> Ta garde est superbe. #superbe + | *Elle pâlit.* … Je… « Reçu de {nom} : superbe. » Tu te rends compte de ce que ça va me COÛTER ?
? Tu m’as remboursé ?
@superbe J’essaie depuis ce matin. « Ton… épaule gauche est… moins mauvaise que la droite. » Voilà. C’est un acompte.
@dette J’ai barré une ligne. Pour voir. Rien ne s’est effondré. J’ai barré la deuxième. J’ai dû m’asseoir.
Tu ne m’as rien prêté. Restons-en là. C’est confortable.
> On est quittes. #quittes + | Quittes ? On ne dit pas « quittes » comme ça ! Il faut un… un document ! … *Sa voix est bizarre.* Quittes. C’est un joli mot. Il ne pèse rien.
> Il reste les intérêts. | Je le savais. JE LE SAVAIS. Quel taux ?
? [n3] Le registre se remplit ?
@quittes Je l’ai relu d’un bout à l’autre. Trente ans de choses gentilles que je n’avais pas osé garder. Ce n’était pas un livre de dettes, {nom}. C’était un trésor, et je le tenais en rouge.
Il est plein. J’ai acheté le tome deux. Il est rose. C’était le seul.
> Lis-m’en une. + | « Reçu de Maëlle, six ans : “T’es ma sœur préférée.” Note : elle n’en a qu’une. » … J’avais écrit « à vérifier ». Je viens de vérifier.
! Le registre n’était pas un livre de dettes. C’était un trésor.
= Enseigner
? Tu peux m’apprendre quelque chose ?
Tiens-toi droit. … C’était la leçon.
> C’est tout ? #tout + | C’est tout. La plupart des gens passent leur vie à esquiver avec le dos. Redresse-toi : la moitié des coups n’arrivent plus.
> Merci, maîtresse. | Pas de dette ! Pas de merci ! C’est un ÉCHANGE !
? Regarde mon dos.
@tout Je regarde. Encore un doigt. … Voilà. Reste comme ça. Tu entends ? C’est le bruit de tous ceux qui changent d’avis.
Il se tient comme une question.
> Et ensuite ? #ensuite + | Ensuite, on tombe. On s’entraîne à tomber. C’est la leçon deux. C’est la plus longue. Je la suis encore.
> J’ai mal au dos. | C’est la fierté qui se met en place.
? La leçon deux ?
@ensuite Tombe. Mieux. Tombe comme si tu avais décidé. … Bien. Celui qui sait tomber n’a plus que des adversaires. Les autres ont des juges.
Tu n’as pas fini la une. Je vois ton épaule qui ment.
> *Tomber avec décision* + | Hm. « Belle chute. » … Je l’ai dit. Tout haut. Sans l’inscrire. *Elle regarde son registre fermé, comme on regarde un chien qu’on vient de détacher.*
= La fleur
? Il y a une fleur, chez toi.
Non.
> Si. Une rose. #rose + | C’est… une cible. Une cible… végétale. Elle m’a été remise par une fleuriste. Pour une histoire de voleur. J’ai refusé. Elle a éternué dedans. J’ai dû la prendre.
> Ah bon. | Voilà. Il n’y a pas de fleur.
? La cible végétale se porte bien ?
@rose Elle a fait un bouton. Je lui ai dit : « Correct. » Elle a fleuri. Tu crois qu’il y a un lien ?
Il n’y a pas de cible. Avance. Garde haute.
> Dis-lui « belle ». + | *Elle s’approche. Elle regarde la porte.* « … Belle. » *Un pétale tombe.* Elle s’est évanouie ! … Non. C’est normal ? C’est la nature ? Bon.
= Le grenier de la saline
? Tu connais les magasins, sur le môle ?
Treize marches, à la saline. Je les ai comptées. Plusieurs fois. Pour l’exercice.
> Qu’y a-t-il en haut ? #grenier + | Un hamac. Rayé. Il penche à gauche. Quelqu’un devrait s’y asseoir. Pour vérifier.
> Tu y montes souvent ? | On y voit rentrer les bateaux. Cela ne présente aucun intérêt. J’y suis tous les soirs.
? Tu guettes le bateau de ta sœur ?
@grenier La longue-vue est réglée à ma hauteur. *Elle toussote.* Si tu la trouves un doigt trop bas, c’est que Maëlle est passée aussi. Elle surveille si je surveille.
Je surveille le port. En général. Un peu plus à l’est.
> Elle rentrera. + | Évidemment qu’elle rentrera. J’ai compté ses vivres. *Elle compte encore, tout bas.*
! Dame Brune monte tous les soirs au grenier de la saline.
`
textes7.ondine=`
* [neuf] Attends, ne dis rien. Tu bois… du cidre ! Non ? De l’eau ? … Zut.
* [gagne] C’est ma tournée ! Enfin, c’est celle du perdant. Il est très beau joueur. Il ne le sait pas encore.
* [perdu] Assieds-toi. La chaise du coin. C’est celle où l’on dit « bah » le mieux.
* [soir] La salle est pleine, le feu est haut, et Tibère a déjà écrit la note.
* [nuit] On ferme. On ferme toujours. On n’a jamais fermé.
* [compagnon] {compagnon} boit dans un bol. Au moins lui, je devine juste.
* [n2] {nom} ! Ta table ! J’ai mis « réservé ». J’ai chassé un duc. Enfin, un monsieur avec un chapeau.
~ groslouis Gros-Louis m’a tricoté un torchon. Je n’ose pas m’en servir. Il me regarde ne pas m’en servir.
= Deviner
? Tu devines ce que boivent les gens ?
Toujours ! Et toujours faux ! Toi : jus de pomme ! Hydromel ! Tisane de thym !
> Presque ! #presque + | C’est vrai ? PRESQUE ? *Elle le crie à toute la salle. On l’applaudit. On l’aime beaucoup, ici.*
> Encore raté. | Une fois, j’ai trouvé juste. C’était pour moi.
? Tu devines, aujourd’hui ?
@presque « Lait chaud avec du miel. » … Ton visage ! C’ÉTAIT ÇA ?! … Tu mens pour me faire plaisir. Ne réponds pas. Je suis si heureuse.
Tu as une tête à… bouillon. Non. À grenadine ?
> C’est exactement ça. #juste + | *Elle pose le plateau. Elle s’essuie les yeux avec le torchon qu’elle n’utilise pas.* Dix-neuf ans. Dix-neuf ans que j’attends cette phrase.
> Pas du tout. | Un jour ! Un jour, je te dis !
? Pourquoi deviner, si tu te trompes ?
@juste Parce que pour se tromper, il faut regarder. Bien regarder. Les autres demandent : « Et pour vous ? » Moi, je regarde la personne une seconde de plus. C’est tout ce que je sers, au fond.
Les gens me corrigent. Du coup, ils me parlent. Astucieux, non ?
> C’est très malin. + | C’est une taverne, {nom}. La boisson, c’est le prétexte.
! Ondine se trompe exprès : ça oblige à bien regarder les gens.
= La taverne
? Il se passe quoi, ici, la nuit ?
Des marins qui mentent, un scribe qui les croit, un géant qui tricote. À minuit, tout le monde chante. Faux. Ensemble. C’est très juste.
> Je peux chanter ? #chante + | Voilà les paroles : « La, la, la. » Le deuxième couplet est plus difficile. C’est « lo ».
> Et les bagarres ? | Une seule. En six ans. À propos d’un point de tricot.
? On chante, ce soir ?
@chante Tout le monde t’attend ! Tu fais les « lo ». Personne ne tenait les « lo » comme toi, la dernière fois. Il y a un silence à ta place, maintenant.
Reviens vers minuit. Et ne prends pas ta voix de duel.
> Lo, lo, lo ! + | *Gros-Louis reprend. Le lustre tremble. Quelqu’un pleure dans sa soupe. C’est une excellente soirée.*
= Chez toi, c’est ici
? Tu habites la taverne ?
Au-dessus. J’entends le parquet. Je sais qui rentre, qui tarde, et qui n’a pas envie de rentrer. Pour ceux-là, je laisse une bûche.
> C’est toi qui veilles. #veille + | Eudes veille dehors. Moi, dedans. On se fait signe par la fenêtre, vers deux heures. Il lève sa brioche. Je lève mon torchon.
> Tu dors quand ? | Entre « dernière tournée » et « première soupe ». Il y a une bonne demi-heure.
? Et pour toi, qui laisse une bûche ?
@veille … Personne n’a… *Elle regarde l’âtre. Il y a une bûche. Elle n’est pas de chez elle : elle a un petit nœud de laine rouge.* Gros-Louis. Oh, l’animal. Oh, le gros imbécile.
Moi ? Je suis la bûche.
> Il fallait regarder. + | Une seconde de plus. … C’est moi qui le dis à tout le monde, en plus.
! Gros-Louis laisse une bûche pour Ondine.
`
textes7.groslouis=`
* [neuf] *Il est immense. Il te regarde. Il plisse les yeux.* … C’est quelle taille, tes mains ?
* [gagne] Bien. *Une tape dans le dos. Tu avances de trois pas.*
* [perdu] Assieds-toi. Pousse la pelote. Pas celle-là. Elle dort.
* [soir] Maille à l’endroit, maille à l’envers. La journée se démêle.
* [n2] {nom}. *Il te tend l’écheveau. Tu dois écarter les bras. C’est un honneur, ici.*
~ ondine Elle t’a dit quelque chose ? Sur moi ? Sur… une bûche ? *Il rate une maille.*
~ yann.devant Le petit brode. Je tricote. Le jeudi, on refait le monde. À l’endroit.
= Le tricot
? C’est toi qui tricotes tout ça ?
*Un silence. Toute la salle se tait. Il pose ses aiguilles.* Il y a un problème ?
> Tu m’apprends ? #apprend + | *Il expire. La salle recommence à parler.* Donne tes mains. Pas si serré. La laine, c’est comme les gens : si tu tires, elle feutre.
> Aucun. Aucun problème. | Bien. *Il reprend.* Point de riz.
? Je recommence mon écharpe ?
@apprend Elle a sept trous. C’est bien. C’est par là que passe la chaleur. *Il ne rit pas. Ses épaules, si.*
Tu tricotes ? Montre. … Ah. Tu tricotes pas.
> C’est pour toi. #pourtoi + | *Il la noue autour de son cou. Elle fait un tour. À peine. Il ne l’enlève plus.*
> Je la défais. | Non ! On défait jamais un premier. On le garde. J’ai encore le mien. C’est… je crois que c’est un canard.
? Pourquoi tricoter ?
On me demandait toujours de casser. Des portes, des caisses, des types. Un hiver, une vieille m’a demandé de lui tenir sa laine. C’est la première fois qu’on me demandait de tenir.
> C’est mieux, tenir. #tenir + | Ouais. *Il regarde ses mains, comme si on venait de les lui rendre.*
> Tu cassais bien ? | Très. J’ai un don. Je le laisse dormir. Avec une couverture.
! On lui demandait de casser. Une vieille dame lui a demandé de tenir sa laine.
= La réputation
? Les gens ont peur de toi ?
Avant. Un jour, un gars m’a cherché. Je lui ai dit : « Attends, je compte mes mailles. » Il a attendu. J’avais fini, il avait plus envie.
> C’est ta botte secrète. #botte + | Ouais. On se bat pas avec un type qui compte. Ça casse le rythme.
> Tu l’as frappé ? | Je lui ai fait un bonnet. Il avait froid aux oreilles. C’est ça qui le rendait méchant.
? Il est revenu, le gars au bonnet ?
@botte Tous les jeudis. C’est Paulin. Il tricote mieux que moi. J’suis pas jaloux. J’suis fier. Un peu jaloux.
Ouais. Il voulait un pompon.
> Tu l’as fait, le pompon ? + | Évidemment. On n’est pas des bêtes.
= Une bûche
? Tu restes tard, à la taverne.
Quelqu’un doit porter les chaises. Elle, elle porte déjà tout le reste.
> Tu l’aimes bien, Ondine. #ondine + | *L’aiguille plie. Il la redresse entre deux doigts.* … Elle regarde les gens. Moi aussi, elle me regarde. Elle m’a dit : « Grenadine. » J’ai horreur de ça. J’en bois depuis six ans.
> C’est gentil. | C’est du mobilier.
? Tu lui as parlé ?
@ondine J’ai laissé une bûche. Avec un nœud. C’est clair, non ? … C’est pas clair ?
Des chaises. Oui. On a parlé des chaises.
> C’est très clair. #clair + | Elle a posé une grenadine à ma table. Sans rien demander. Avec un nœud sur le verre. *Il fait un tout petit bruit. C’est un rire. Il est neuf.*
> Dis-le avec des mots. | Les mots, ça file. La laine, ça reste.
! Une bûche avec un nœud rouge. Une grenadine avec un nœud rouge.
`
textes7.sibylle=`
* [neuf] Ne touche à rien. Ne respire pas trop. Voilà. Entre donc. Théophraste n’y voit pas d’inconvénient.
* [gagne] Montre tes pupilles. … Victoire. Ça se soigne avec du sommeil.
* [perdu] J’ai une poudre pour les bleus et une tisane pour l’orgueil. La deuxième est plus amère.
* [soir] Le soir, les racines parlent. Surtout la mandragore. Elle est très impolie.
* [compagnon] {compagnon} et Théophraste se sont dévisagés. Personne n’a cligné.
* [n2] {nom}, tire la langue. C’est la routine. C’est de l’affection.
~ mahaut Mahaut éternue plus fort depuis qu’elle est heureuse. C’est un cas passionnant.
~ thibaud.nez Le fromager ? Je sais. Je lui donne du sucre avec un nom latin. Il va mieux quand on lui parle.
= Théophraste
? C’est un vrai crocodile, au plafond ?
Il s’appelle Théophraste. Il écoute mieux que mes confrères. Il n’a jamais proposé de sangsues.
> Bonjour, Théophraste. #theo + | *Il se balance un peu.* Oh ! Il ne fait ça que pour les gens sans fièvre.
> Il est empaillé ? | Chut ! Il ne le sait pas.
? Que dit Théophraste de moi ?
@theo Que tu manques de sommeil et d’épinards. Il est tranchant, mais il a de bonnes dents.
Il est réservé. C’est un reptile.
> Il a raison. + | Il a toujours raison. C’est fatigant, à la longue, un crocodile qui a raison.
? Tu l’as depuis longtemps ?
C’était celui de mon maître. Le vieux disait : « Si tu ne sais pas, demande au crocodile. » On lève la tête, on se tait, on réfléchit. Le temps qu’il réponde, on a trouvé.
> C’est un bon maître. #maitre + | Je lève encore la tête. Parfois, ce n’est plus le crocodile que j’interroge.
> Et s’il répondait ? | Il l’a fait. Une fois. J’avais respiré la mauvaise fiole.
! Quand elle ne sait pas, elle demande au crocodile.
= Remèdes
? Tu as un remède contre la peur ?
Oui. Dix gouttes. C’est de l’eau. Mais il faut les compter tout haut, lentement. À dix, la peur s’ennuie.
> Une… deux… #gouttes + | Trois. Quatre. … Tu vois ? Tes épaules sont redescendues. Ça fera deux pièces. Non. Garde-les.
> C’est du vol ! | C’est de la pharmacie.
? Les dix gouttes, ça marche en duel ?
@gouttes À trois, tu respires. À six, tu vois l’autre. À neuf, il se demande ce que tu marmonnes. À dix, frappe.
Je ne sais pas. Je n’ai jamais essayé avec une épée. Avec une balance, oui.
> J’ai essayé. + | Et tu es là. C’est ce qu’on appelle un résultat.
? Un remède contre le chagrin ?
On me le demande plus que tout le reste. J’ai cherché quarante ans. J’ai ceci : *elle pousse un tabouret.* On s’assied. On boit quelque chose de chaud. On n’est pas pressé.
> C’est tout ? #tabouret + | C’est tout. C’est même le plus cher, dans la boutique. Je suis la seule à savoir combien il me coûte.
> Ça ne soigne pas. | Non. Ça accompagne. Le corps fait le reste. Il est très courageux, le corps.
! Contre le chagrin : un tabouret et quelque chose de chaud.
= La patiente
? Et toi, qui te soigne ?
*Elle ouvre un tiroir. Elle le referme.* Je me prescris du repos. Je ne prends jamais mes médicaments.
> *Pousser le tabouret vers elle* #inverse + | … Oh. *Elle s’assied. Elle n’avait jamais remarqué qu’il était si bas. On voit la fenêtre, d’ici.*
> Tu devrais. | Je dis ça à tout le monde. Personne ne m’écoute. Moi la première.
? Tu t’es assise, depuis ?
@inverse Tous les soirs. Cinq minutes. J’ai fait une découverte : la ville passe devant ma vitrine, et la moitié des gens ne sont pas malades. Ils disent bonjour. C’est très perturbant.
Je me suis appuyée. Contre une étagère. C’est un début.
> Ordonnance : dix minutes. + | *Elle l’écrit elle-même. Elle signe à ta place. Elle a une écriture épouvantable. C’est donc valable.*
! C’est toi qui as poussé le tabouret vers elle.
`
//@@ redites.js
'use strict'
textes7.odile+=`
= La pelote au poignet
? Ça ne te pique pas, cette pelote ?
Si. C’est le but. Quand je me trompe, elle me le dit la première.
> Tu te trompes souvent ? #pique + | Tous les matins, entre huit heures et huit heures cinq. Après, je n’ai plus le temps.
> Enlève-la. | Et je planterais mes épingles où ? Dans Aldric ? … Ne me tente pas.
? La pelote a parlé, aujourd’hui ?
@pique Une fois. J’avais cousu une manche à l’envers. La cliente l’a gardée. Elle dit que ça fait « nouveau ». Je ne comprendrai jamais les gens.
Elle se tait. C’est inquiétant, une pelote qui se tait.
> À l’envers, c’est joli. + | Tu trouves ? … Alors je n’ai rien dit, et c’était voulu.
> Il faut recommencer. | On recommence toujours. La couture, c’est recommencer très droit.
? Tu couds pour toi, parfois ?
Une robe. Commencée il y a douze ans. Il manque l’ourlet. Je me dis toujours : « Quand j’aurai une occasion. »
> L’occasion, c’est jeudi. #jeudi + | Jeudi ? Qu’est-ce qu’il y a, jeudi ? … Rien ? *Elle réfléchit.* Rien, c’est très bien. Je n’ai jamais eu de robe pour rien.
> Elle est de quelle couleur ? | Verte. Aldric la trouve d’un rouge superbe.
? [n2] Et cette robe ?
@jeudi Je l’ai mise jeudi. Pour rien. J’ai marché jusqu’à la fontaine et retour. Aldric m’a suivie sans me reconnaître. Il m’a demandé si j’étais mariée.
L’ourlet attend. Moi, un peu moins.
> Qu’as-tu répondu ? + | « Depuis vingt et un ans, imbécile. » Il a dit : « Il a bien de la chance. » On est rentrés par le chemin le plus long.
! Elle a mis sa robe un jeudi, pour rien. Aldric est retombé amoureux.
`
textes7.basile+=`
= Le nid du dessus
? Il y a un oiseau dans tes cheveux.
Chut. Elle couve. Je ne peux plus éternuer depuis avril.
> Elle va rester longtemps ? #couve + | Jusqu’à ce qu’ils volent. Je dors assis. Je me coiffe à la prière.
> Enlève-la ! | On ne déloge pas une dame. Surtout quand on est l’immeuble.
? Et la dame du dessus ?
@couve Deux petits ! J’ai senti leurs pattes. C’est comme avoir des idées. Des idées qui ont faim.
Elle va bien. Elle a refait la décoration. J’ai une plume dans l’oreille.
> Ils ont des noms ? + | « Raie au milieu » et « Mèche ». C’est elle qui a choisi.
> Tu dois être fatigué. | On n’est pas fatigué quand on sert à quelque chose. On est décoiffé.
? [n2] Ils sont partis ?
Ce matin. L’un après l’autre. J’ai senti ma tête devenir très légère. C’est affreux, une tête légère. J’ai laissé le nid.
> Ils reviendront. + | Tu crois ? … *Il incline la tête, tout doucement, pour que le nid reste bien à plat.* On ne sait jamais.
! Il garde le nid dans ses cheveux, au cas où ils reviendraient.
`
textes7.garde1+=`
= Le règlement du sourire
? Tu ne souris jamais ?
Article quatre : « Le garde présente un visage égal. » Égal à quoi, ce n’est pas précisé.
> Égal à un sourire ? #egal + | … Ce serait une lecture. Audacieuse. Je dois consulter.
> C’est triste. | C’est symétrique.
? Tu as consulté l’article quatre ?
@egal Trois juristes et Eudes. Les juristes disent non. Eudes dit : « Mmh. » J’ai retenu l’avis d’Eudes.
Je n’ai pas de question sur l’article quatre. … Pourquoi ? Tu en as une ?
> Essaie. #essaie + | *Un côté de sa bouche monte d’un millimètre.* … J’ai senti un muscle. Je ne le connaissais pas. On va y aller progressivement.
> Prends ton temps. | Je l’ai déjà minuté.
? Et le millimètre ?
@essaie Deux millimètres et demi. Ce matin. Un enfant m’a dit bonjour. Eudes a cru que j’avais mal aux dents. Il m’a apporté de la glace. On l’a mangée.
Quel millimètre ? *Elle regarde ailleurs, d’un air parfaitement égal.*
> C’est un record. + | Je l’ai inscrit. « Record à battre. » Eudes en fait quarante sans s’entraîner. C’est décourageant et très joli.
! Son sourire mesure deux millimètres et demi.
? [n3] Tu souris, là.
Non. … C’est le soleil. … Il fait nuit. … Bon. Cinq millimètres. Ne le consigne pas.
> C’est consigné. + | *Six.*
`
textes7.garde2+=`
= La couverture
? Tu portes toujours ta couverture ?
C’est mon équipement. Hermine a une trousse. Moi, j’ai une couverture. Un jour, quelqu’un aura froid. Et là, qui sera le héros ?
> C’est arrivé ? #froid + | Une fois. Un gamin, sur les marches. Il attendait sa mère. Je l’ai enroulé. On a dormi tous les deux. On n’a jamais aussi bien gardé quelque chose.
> C’est pour dormir. | Aussi. Un bon outil sert deux fois.
? Quelqu’un a eu froid, cette nuit ?
@froid Le chat de Lison. J’ai prêté un coin. Il a pris le reste. J’ai fini ma ronde avec un chat et sans couverture. C’est ça, le service public.
Moi. Mais je suis juge et partie.
> Tu es un bon garde. #bon + | … Redis-le. Mais plus fort. Hermine est derrière la porte. Je vois ses bottes.
> Prends un manteau. | Un manteau, ça ne se partage pas. J’ai essayé. Il y a toujours une manche de trop.
? [n2] Hermine a entendu ?
@bon Elle est sortie. Elle a dit : « C’est exact. » C’EST EXACT ! Elle ne l’a dit que deux fois dans sa vie. La première, c’était pour un angle.
Quoi donc ? Je dormais. Elle a dit quelque chose ?
> Elle t’aime bien. + | Elle m’a donné un oreiller réglementaire. Il est carré. Je ne savais pas que l’affection avait des coins.
! Hermine a dit d’Eudes : « C’est exact. »
`
textes7.garin+=`
= Milo et le marteau
? Milo t’aide, à la forge ?
Il souffle sur le feu. Avec la bouche. Le feu s’en moque. Je lui dis que ça change tout.
> C’est vrai que ça change tout. #change + | Hm. *Il hoche la tête, lentement, comme si tu avais trouvé l’alliage.*
> Le soufflet va mieux. | Le soufflet ne rit pas.
? Il souffle toujours ?
@change Hier, il était malade. J’ai allumé tout seul. Ça a pris. Mais c’était un feu ordinaire.
Il souffle. Il a des sourcils plus courts, maintenant. Il en est très fier.
> Il lui faut un tablier. #tablier + | *Il sort un tablier minuscule. Il est déjà fait. Il y a une poche pour un marteau minuscule.* Hm. Pour son anniversaire. Ou pour demain.
> Attention à lui. | Je mets toujours mon ombre entre lui et les étincelles. C’est pour ça qu’elle est large.
? Et ce tablier ?
@tablier Il dort avec. Jehanne a retiré le marteau. Il l’a remis.
Hm. Bientôt.
> Bon forgeron ! + | Il a dit « Hm », ce matin. Tout seul. En regardant une cuillère. … J’ai dû sortir prendre l’air.
! Milo a dit son premier « Hm ».
? Tu lui apprends quoi, en premier ?
À attendre. On croit que forger, c’est taper. C’est surtout regarder le rouge devenir bon.
> Et il attend ? + | Onze secondes. À son âge, j’en tenais quatre.
> C’est long, attendre. | Pour les deux. Moi, j’attends qu’il soit grand. J’espère que c’est long.
`
textes7.isaure+=`
= L’enfance des heaumes
? Comment naît un heaume ?
On prend une plaque, on lui raconte une tête. Elle ne comprend pas. On recommence quatre mille fois. À la fin, elle se souvient.
> Quatre mille coups ? #coups + | Le dernier est tout léger. C’est celui-là qui fait mal au cœur : après, il est grand.
> C’est long. | C’est l’enfance. Il faut bien la faire à quelqu’un.
? Tu en fais un, en ce moment ?
@coups J’en suis au coup deux mille cent. Il commence à avoir un caractère. Il refuse les plumes.
Une ébauche. Elle boude. Elle voulait être une marmite.
> Laisse-le choisir. #choisir + | Alors il n’aura ni plume, ni dorure, ni visière. *Elle recule d’un pas.* … Tu sais que c’est exactement le heaume qu’il me fallait à dix-sept ans ?
> Mets-lui une plume. | Il l’a déjà fait tomber deux fois.
? Et le heaume qui choisit ?
@choisir Fini. Quatre mille coups, plus un. Je l’ai posé sur la fenêtre. Il regarde passer les gens. Il attend quelqu’un d’un peu pressé.
Il dort. Il grandit, la nuit, quand on ne tape pas.
> À qui le donneras-tu ? + | À une gamine qui court partout avec un sifflet et un chat. Pas tout de suite. Quand elle aura la tête assez dure pour écouter.
! Le dernier heaume sans plume attend Lison.
= Bernard et l’orage
? [soir] Il va y avoir de l’orage ?
Bernard le sent dans son rivet gauche. Je lui ai déjà mis sa couverture. Il fait semblant de ne pas avoir peur, à cause des autres.
> Je reste avec lui. #reste9 + | *Elle ne dit rien. Elle te tend le chiffon doux, celui qu’elle ne prête jamais.*
> C’est du métal. | Le métal attire la foudre. Il a donc de meilleures raisons que toi d’avoir peur.
? Il a eu peur, finalement ?
@reste9 Pas une fois. Il m’a dit… Il a grincé que tu lui avais tenu le bord. Depuis, il fait le brave devant Clémence.
Un peu. Clémence lui a raconté des histoires de marmites.
> Et toi, tu as eu peur ? + | Moi ? … Je m’appuyais sur Bernard.
! Pendant l’orage, c’est Isaure qui s’appuie sur Bernard.
= Dire bonsoir
? Pourquoi leur dire bonsoir ?
Parce qu’un jour, on ne me l’a pas dit. Je suis partie en courant vers la lice. On m’a crié « bonsoir » de la fenêtre, et je n’ai pas répondu. C’était ma mère.
> Tu es revenue. #revenue + | Oui. Avec une fêlure. Et la première chose que j’ai dite, c’était : « Bonsoir, maman. » Il était midi. Elle a ri en pleurant. C’est très salissant.
> On dit bonsoir trop souvent. | On ne le dit jamais qu’une fois de trop. Et on ne sait pas laquelle.
? Bonsoir, Isaure.
@revenue Bonsoir, {nom}. … Tu vois. Il n’est pas tard. Mais c’est fait.
Bonsoir. *Vingt petits reflets s’allument derrière elle.* Ils répondent. Ils sont bien élevés.
> Bonsoir, Bernard. + | *Un tout petit grincement.* Ne le regarde pas. Il est ému.
`
textes7.aubin+=`
= Les petites annonces
? Tu annonces quoi, aujourd’hui ?
« Perdu : une chaussette. Trouvé : l’amour. » C’est le même client. Il a l’air de trouver que c’est équilibré.
> Annonce quelque chose de gai ! #gai + | « IL FAIT BEAU, ET PERSONNE NE L’A FAIT EXPRÈS ! » … Oh, j’aime bien. Je la garde pour demain.
> C’était laquelle, la chaussette ? | La gauche. Eudes a dit : « C’est impossible. »
? Tu as d’autres annonces ?
@gai « LA BRIOCHE EST TIÈDE ! LE CIEL AUSSI ! » On m’a applaudi. Pour du BONHEUR. D’habitude, on m’applaudit pour des blessés.
« Cherche : quelqu’un pour garder le silence. » Personne n’a répondu. C’est encourageant.
> Fais-en une par jour. #jour + | Une bonne nouvelle par jour ? … Et s’il n’y en a pas ? *Il cherche. Un pigeon se pose.* « UN PIGEON S’EST POSÉ ! » Il y en a toujours. C’est effrayant.
> Et les mauvaises ? | Je les dis en deuxième. Elles arrivent sur des gens déjà un peu tièdes.
? Et la bonne nouvelle du jour ?
@jour « UNE DAME A TENU LA PORTE À UN MONSIEUR QUI TENAIT LA PORTE. » Ils y sont encore. Je suis bouleversé.
« J’AI MOINS MAL À LA GORGE. » Je l’ai criée. Je n’ai plus de voix.
> J’en ai une : tu vas mieux. + | *Il ouvre la bouche. Rien ne sort. Il met la main sur son cœur, et il fait « ta-daaa », tout bas.*
! Chaque jour, il annonce une bonne nouvelle. Même un pigeon.
= Le trac
? Tu as le trac, avant de crier ?
Terrible ! Les mains froides, les genoux mous. C’est pour ça que je lève le menton : si je regarde en bas, je vois mes genoux.
> Moi aussi, avant un duel. #trac + | TOI ?! … Pardon. Toi ? Mais tu avances tout droit ! Alors c’est ça, avancer tout droit ? On a peur, et les pieds ne sont pas au courant ?
> Respire. | C’est ce que je fais. Très fort. Ça finit par faire du bruit.
? Ça va mieux, ce trac ?
@trac Depuis que je sais que tu l’as aussi, je te regarde avant de crier. Tu as peur, j’ai peur, et hop : on commence. C’est notre signal. Tu ne le savais pas ?
Non. Mais on s’habitue l’un à l’autre. Il s’assied à gauche.
> On a peur ensemble. + | « OYEZ… » *Il sourit.* C’est la première fois que ma voix ne tremble pas. Zut. C’était mon vibrato.
> C’est bon signe. | Mon père disait : « Le jour où tu n’as plus le trac, vends la trompe. »
! Avant chaque duel, vous avez peur tous les deux. C’est votre signal.
= Un cadeau de héraut
? Tu peux annoncer quelque chose pour moi ?
Tout ! Une naissance, une revanche, une envie de tarte ?
> Une excuse. #excuse + | … Une excuse, ça ne se crie pas. *Il descend de son estrade.* Dis-moi à qui. Je t’accompagne. Je tiendrai ton chapeau.
> Mon retour ! | « {titre} EST DE RETOUR ! » … Tu étais là. Mais c’est toujours bon à entendre.
? L’excuse, tu te souviens ?
@excuse Je tenais ton chapeau. Tu as parlé tout bas. Je n’ai rien répété. Rien ! Ça fait des jours que je n’ai RIEN répété ! Regarde comme je suis pâle !
Quelle excuse ? Il faut s’excuser ? J’ai crié trop fort ?
> Tu peux être fier. + | Fier en silence. C’est une sensation très étrange. C’est comme un feu d’artifice dans une cave.
`
textes7.perrine+=`
= Les oiseaux du jeudi
? Il y a des mouettes sur ton toit.
Quarante ! C’est jeudi ! Elles viennent de la mer pour mes miettes ! J’ai donné un prénom à chacune, mais elles ne se mettent jamais dans le même ordre !
> Celle-là, c’est qui ? #mouette + | Celle-là ? C’est… Georgette. Ou Alphonse. *Elle crie : « GEORGETTE ! » Quarante têtes se tournent.* Voilà !
> Chasse-les. | Elles ont volé quatre mille huit cents brioches pour venir ! Tu as déjà fait ça pour quelqu’un, toi ?
? Georgette va bien ?
@mouette Elle a pondu dans la girouette ! Elle tourne ! Elle a le tournis, et elle a l’air de trouver ça merveilleux !
Je crois. Ou alors c’est Alphonse qui va bien.
> Combien d’œufs ? + | Trois ! Une demi-brioche d’œufs ! Les petits naîtront en sachant où est le nord. Par intermittence.
! Georgette la mouette a pondu dans la girouette.
= Un soleil tordu
? Pourquoi des soleils, sur tes brioches ?
Parce que le premier jour, il pleuvait. Personne ne venait. J’ai dessiné un soleil sur la dernière, et Bertrande a poussé la porte. Elle a dit : « Ah, il est là. »
> C’est joli. #soleil + | Elle parlait du seau qu’elle avait oublié. Mais ça, je ne l’ai su qu’après. J’avais déjà pleuré.
> Il est tordu. | C’est un soleil qui a lu dans son lit.
? Tu en dessines encore ?
@soleil Un par brioche. Aucun n’est rond. Un monsieur m’en a rendu une : « Il fait la tête. » Je l’ai regardé. C’était vrai. J’avais mal dormi. On a échangé.
Tous les jours ! Même quand il fait beau, on ne sait jamais, ça pourrait se perdre !
> Dessine-m’en un. #monsoleil + | *Elle tire la langue, elle s’applique.* Il a un œil fermé, un rayon de travers, et il a l’air d’avoir gagné quelque chose. C’est toi !
> Fais une lune, la nuit. | OH ! … OH ! Une brioche de NUIT ! Pour Aubry ! *Elle a déjà les mains dans la farine.*
? Il me ressemble encore, mon soleil ?
@monsoleil Plus que jamais ! Il a doré ! Je l’ai mis en vitrine, avec une étiquette : « Pas à vendre. Ami. »
Je t’en ferai un ! Souris ! Non ! Moins ! Voilà !
> J’en veux un autre. + | Un pour toi, un pour ta poche. En cas de coup de foudre.
! Il y a un soleil à ton image dans la vitrine.
= La peur du vide
? Tu parles toujours autant ?
Toujours ! Sauf une minute par jour. Le matin, quand j’ouvre le volet. J’ai peur qu’il n’y ait personne.
> Il y a toujours quelqu’un. #volet + | Je sais. … Mais je compte quand même. Un, deux… et hop, ton nez !
> C’est du repos. | C’est la minute la plus longue ! Elle fait au moins neuf brioches !
? Et la minute du volet ?
@volet Ce matin, il y avait Eudes. Il dormait contre la porte. J’ai ouvert, il est tombé dedans. J’ai dit : « Bonjour ! » Il a dit : « Deux. » C’était notre plus belle ouverture.
Je chante, pour la remplir. Le volet grince la basse.
> Je serai là, demain. + | À l’ouverture ? POUR DE VRAI ? … Alors je n’aurai qu’une demi-brioche de peur. Je la garderai. Il en faut un peu. Ça fait lever.
! Elle a peur, chaque matin, qu’il n’y ait personne derrière le volet.
`
textes7.colas+=`
= Le chapeau
? Qu’est-il arrivé à ton chapeau ?
Une chèvre. De ce côté-là, un âne. C’est un chapeau qui a beaucoup donné.
> Il est superbe. #chapeau + | Il m’a protégé du soleil, de la grêle et d’un mariage. Je lui dois tout.
> Achètes-en un neuf. | Un neuf ne saurait pas où sont mes oreilles.
? D’un mariage ?
@chapeau J’avais vingt-cinq ans. Elle m’a dit : « C’est le chapeau ou moi. » J’ai réfléchi un peu trop longtemps.
Je n’en parle pas. Le chapeau est sensible.
> Tu regrettes ? #regret + | Elle a épousé un homme tête nue. Il a eu une insolation. … Oui. Un peu. Les soirs où il pleut des grenouilles.
> Tu as bien fait. | Le chapeau aussi me le dit. Mais il est de parti pris.
? Tu l’as revue ?
@regret Au marché. Elle m’a acheté des fèves. Elle a dit : « Tu l’as toujours. » J’ai dit : « Oui. » Elle a remis le bord droit, là, d’un doigt. Il n’était pas tombé depuis. Et voilà : il retombe. Exprès, je crois.
Qui donc ? La chèvre ? Souvent. Elle me nargue.
> Offre-lui des fèves. + | Demain, j’en mettrai une poignée de trop. À cause du vent.
! On lui a dit : « C’est le chapeau ou moi. » Il a trop réfléchi.
= Le vert
? C’est quoi, ton légume préféré ?
Le poireau. Il a la tête dans les nuages, les pieds dans la terre et des barbes partout. C’est un philosophe.
> Et le pire ? #pire + | Le concombre. Il n’a rien à dire et il le dit longtemps.
> La carotte ? | Trop facile. Elle plaît aux chevaux.
? Tu te méfies toujours du concombre ?
@pire Il m’a surpris. Hier, un vieux m’en a acheté un. Il l’a mis sur ses yeux. Il a dit : « Enfin. » J’ai regardé le concombre autrement. On s’est réconciliés.
De tous les concombres. Un par un.
> Tout le monde a sa chance. + | Même la betterave ? … Non. Ne poussons pas.
= Le silence des légumes
? Tu es bien, tout seul au marché ?
On n’est jamais seul avec quarante choux. Ils ont tous la même tête, mais pas la même façon de la faire.
> Ils sont fiers de toi. #fiers + | … Mon père ne me l’a jamais dit. Les choux non plus. Mais les choux, eux, ils restent.
> Parle à tes clients. | J’essaie. Je dis : « Il est beau, hein ? » Ils croient que je parle du légume.
? Et ton père ?
@fiers Il tenait cet étal. Le même. Il disait : « Fais comme tu veux », et ça voulait dire : « Fais comme moi. » J’ai repeint l’étal. En vert. La nuit. J’ai attendu qu’il crie. Il a dit : « Tiens. C’est plus gai. »
Il était maraîcher. Il pesait à deux pouces.
> C’était un compliment. + | C’est ce que je me suis dit. Vingt ans après. J’ai de la mémoire, mais elle pousse lentement.
! Son père n’a dit qu’une chose gentille : « Tiens. C’est plus gai. »
? [n2] Tu lui parles encore ?
À l’automne. Quand je retourne la terre. Je lui dis les prix. Il doit être scandalisé.
> Il doit être content. + | … Le poireau est à deux sous, papa. *Il remet la terre bien à plat, du dos de la main, comme on borde quelqu’un.*
`
textes7.jehanne+=`
= Le four
? Il a l’air vieux, ton four.
Il a soixante ans, il fume et il n’en fait qu’à sa tête. On dirait un grand-père. D’ailleurs, je l’appelle Pépé.
> Bonjour, Pépé. #pepe + | *Le four fait « fouf ».* Il t’aime bien. Avec Garin, il fait « pfff ».
> Il est dangereux ? | Seulement quand on lui dit qu’il est vieux. Oups.
? Comment va Pépé ?
@pepe Il a cuit douze assiettes sans en fendre une. Je me méfie. Il prépare quelque chose.
Il tousse. J’ai ramoné. Il a craché une cuillère. Ce n’était pas la mienne.
> Il s’adoucit. #doux9 + | À son âge, on devient sentimental. Hier, il a gardé un bol au chaud toute la nuit. Pour rien. Pour moi.
> Remplace-le. | *Elle se met devant lui, les bras écartés.* Il t’a ENTENDU.
? Un jour, il faudra le changer.
@doux9 Je sais. J’ai déjà gardé une brique. La première, celle du fond. Je la mettrai dans le prochain. Comme ça, il saura où sont les choses.
Peut-être. Mais pas un jour où il fait froid.
> C’est une belle idée. + | C’est ce qu’on fait avec les gens aussi. On garde une brique.
! Une brique de Pépé ira dans le prochain four.
= Les mains
? Tu as les mains abîmées.
Elles ne sont pas abîmées. Elles sont écrites.
> Que disent-elles ? #mains + | Là : une anse trop chaude. Là : un hiver. Et là, cette petite ligne droite… Milo, le jour où il a appris à marcher. Il s’est rattrapé à moi. Il avait des ongles.
> Mets de la crème. | J’en mets. Le soir. La terre la boit.
? Et tes mains, aujourd’hui ?
@mains Une nouvelle ligne. Toute fine. J’ai retenu un vase qui tombait. Je l’ai retenu, {nom}. Moi qui les casse.
Elles tournent encore quand je dors. Garin dit que je fais des bols dans la couverture.
> Pourquoi celui-là ? #retenu + | Parce qu’il tombait tout seul. Quand c’est moi qui casse, c’est un avis. Quand ça tombe, c’est une injustice.
> Tu progresses. | Attention. C’est la petite sœur de « pas mal », cette phrase.
? Tu l’as gardé, le vase rattrapé ?
@retenu Il a une trace de doigts dans l’émail. Les miens. Ça ne partira plus. On dirait qu’il se tient à quelqu’un.
Je les garde rarement. Je les regarde partir.
> Il se tient à toi. + | … Ne dis pas des choses pareilles quand j’ai de la terre plein les mains. Je ne peux pas m’essuyer les yeux.
! Elle a rattrapé un vase. Il garde la trace de ses doigts.
= La vente
? Tu vends facilement ?
Je préfère les gens qui hésitent. Celui qui hésite a vu quelque chose. Celui qui achète tout de suite avait besoin d’un pot.
> J’hésite. #hesite + | *Ses yeux brillent.* Continue. Prends ton temps. Tourne-le. Voilà. Tu ne l’auras peut-être jamais, mais vous vous êtes rencontrés.
> J’ai besoin d’un pot. | Étagère du bas. Deux sous. Sans rancune.
? J’hésite encore.
@hesite Ça fait trois jours. Il a tourné son anse vers la porte. Je ne l’ai pas touché.
Tant mieux. C’est bon pour les deux.
> Je le prends. + | Alors attends. *Elle lui parle à l’oreille. Enfin, à l’anse.* Voilà. Il sait qu’il peut revenir. Les pots reviennent toujours, tôt ou tard. En général, avec de la confiture.
`
textes7.goulven+=`
= Le bateau
? Il est à toi, ce bateau ?
La barque. « Bateau », c’est pour les gens qui ont un chapeau.
> Elle a un nom ? #nom9 + | Gratté. Il y en avait un. … Il en reste le « R ».
> Elle prend l’eau. | Un peu. Ça l’empêche de se croire arrivée.
? Il est toujours là, le « R » ?
@nom9 J’ai voulu le gratter aussi. J’avais le couteau. J’ai repeint autour.
Y a pas de « R ». C’est une rayure.
> Remets les autres lettres. #lettres + | … Y en a cinq. J’ai la peinture. Bleue. Je l’ai depuis neuf ans, dans le coffre. Elle a pas séché. Je la remue.
> C’est mieux ainsi. | Une lettre, ça suffit pour quelqu’un qui sait lire.
? Et les cinq lettres ?
@lettres J’en ai mis deux. « R », « O ». Le petit est passé. Il a rien dit. Il a pris le pinceau. Il a fait le « Z ». Il tremblait. Il brode mieux qu’il peint.
Demain. Il fait trop humide. … Il fait toujours trop humide, au bord de la mer.
> Il reste « ENN ». + | Hmpf. Elle a fini hier. De nuit. Elle a cru que je dormais. Elle a mis un point sur le « N ». Y a pas de point sur le « N ». Je l’ai laissé.
! Sur la barque, il y a de nouveau un nom entier. Avec un point de trop.
= La tempête
? Tu as déjà eu peur, en mer ?
Une fois. Le vent était tombé. Tout. Plus un bruit. J’ai cru que j’étais mort. Puis elle a dit : « T’as les mains froides. » Alors non.
> Vous étiez deux. #deux9 + | On était toujours deux. C’est après, que j’ai eu peur. À terre. Avec du vent, pourtant.
> Le calme, c’est bien. | Le calme, c’est quand t’as quelqu’un à côté pour l’entendre aussi.
? Il y a du vent, aujourd’hui.
@deux9 Il vient du sud. C’est celui qui ramène. Le nord emporte. L’est fait mal aux dents. L’ouest dit n’importe quoi.
Ouais. Il cherche quelque chose. Il a pas dit quoi.
> Il ramène quoi ? + | Des bouts de corde. Des bouts de voix. Et des gens qui posent des questions. *Il te fait une place sur le banc.*
? Tu m’apprends un nœud ?
Celui-là. Une boucle. Le bout passe derrière. Il revient. On serre. C’est un nœud qui tient sous la charge et qui se défait d’un doigt.
> Je recommence. #noeud + | Encore. … Voilà. Celui-là, tu le garderas. Les mains oublient pas. C’est même leur défaut.
> Trop compliqué. | C’est ce que dit la corde aussi, au début.
? J’ai refait ton nœud.
@noeud Montre. … Hmpf. *Il tire. Ça tient. Il défait, d’un doigt.* C’est propre. C’est elle qui me l’a appris. Dis-le-lui, si tu la croises. Dis que c’est de moi. Non. Dis que c’est d’elle.
Fais voir. … C’est un chignon, ça.
> Je le lui dirai. + | Hmpf. … Attends. Dis aussi que j’ai pas froid.
! Le nœud de Goulven, c’est Rozenn qui le lui a appris.
`
textes7.rozenn+=`
= Rire
? Qu’est-ce qui te fait rire ?
Un homard qui a pincé un huissier. En mai. Je n’ai besoin de rien d’autre dans la vie !
> Raconte ! #homard + | Il voulait compter mes caisses ! Il s’est penché ! Le homard a dit NON ! Avec les deux pinces ! L’huissier a signé tout ce que je voulais ! D’une main !
> Le pauvre. | Le homard ? Il va très bien ! Il est à la retraite ! Je lui donne des moules !
? Et le homard ?
@homard Il a un nom, maintenant : Maître Pince. Quand un client marchande trop, je pose la main sur la caisse et je dis : « Voulez-vous parler à Maître Pince ? »
Quel homard ? AH ! Attends, assieds-toi, c’est la meilleure !
> Je veux le rencontrer. + | *Tu te penches. Maître Pince te regarde. Il lève une pince. Très lentement. On dirait un salut.* … Il ne fait ça à PERSONNE.
! Maître Pince, le homard, a pris sa retraite.
= Tresser
? Tu fais tes cordes toi-même ?
Trois brins. Un qui tire, un qui retient, un qui fait la paix. Mets-en deux, ça se bat. Mets-en quatre, ça papote.
> Qui fait la paix, chez toi ? #brins + | Yann. Depuis qu’il sait marcher. On l’a mis au milieu. On ne lui a pas demandé.
> Apprends-moi. | Donne tes doigts ! Pas ceux-là ! … Tu as combien de pouces ?!
? Et le troisième brin ?
@brins Je lui ai demandé pardon. À Yann. Dimanche. Je lui ai dit : « On t’a mis au milieu. » Il a dit : « C’est là qu’il fait le plus chaud. » J’ai pleuré dans un turbot.
Il porte des caisses. Il se porte bien. Il porte tout, celui-là.
> C’est un beau brin. + | C’est le plus beau ! Et maintenant, il a le droit de tirer un peu dans son sens ! *Elle crie vers le quai :* TIRE DANS TON SENS, MON GRAND ! … Il a lâché une caisse. Il a compris.
! Yann était le brin du milieu. Elle lui a demandé pardon.
= La marée
? Tu te lèves avec la marée ?
Avant elle ! Je lui dis : « Debout, feignante ! » Et elle monte ! Elle me craint !
> Elle redescend, aussi. #descend + | Toujours. C’est ce qu’elle fait de mieux. Elle s’en va, elle revient, et elle ne s’excuse jamais. Je devrais lui en vouloir. Je l’admire.
> Tu commandes la mer ! | Et les soles ! Et le facteur !
? La mer est revenue, ce matin ?
@descend À l’heure. Avec une chaussure, un bouchon rouge et une bouteille. Dans la bouteille, il y avait un mot : « Envoyez du vin. » J’ai répondu. J’ai envoyé du vin.
Elle revient toujours ! C’est ma cliente la plus fidèle !
> Un bouchon rouge ? + | *Elle le tourne entre ses doigts.* Il flotte comme les siens. … Je l’ai mis à sécher. Sur SA fenêtre. Pas la mienne. C’est la mer qui l’a rendu. Moi, je n’y suis pour rien.
! Elle a posé un bouchon rouge sur la fenêtre de Goulven. « C’est la mer. »
`
for(const [id,L] of Object.entries({
 odile:['Tiens-moi ça. … Merci. Tu peux respirer.','Trois épingles dans la bouche, je parle quand même. Admire.','Ton ourlet va bien ? Bien. On ne prend jamais de nouvelles des ourlets.','J’ai recousu un nuage, ce matin. Enfin, une chemise. Très blanche.','Approche. Le jour est bon, de ce côté-ci.','Je t’ai entendu venir : ta doublure chante.'],
 garin:['Hm. Toi.','Ça chauffe. Le fer. Et le reste.','Regarde. Rouge cerise. C’est le bon rouge.','Hm. J’allais justement ne rien dire.','Tu as un clou desserré. Là. … Voilà.','Le silence est bon, aujourd’hui.'],
 isaure:['Entre dans la lumière. Que je voie ce front.','Clémence a ronflé. On s’est tous bien amusés.','Je polis, je pense, je repolis.','Doucement. Celui-ci vient de comprendre qu’il est rond.','Tu as l’air d’avoir une tête qui pense. C’est mauvais pour les rivets.','Bonjour à toi, et bonjour à ton heaume.'],
 aubin:['OYEZ ! … Rien. C’était pour voir.','MÉTÉO : du ciel. Beaucoup de ciel.','J’ai trois annonces et une seule gorge. Choisis !','Tu arrives au milieu d’un « y ». Attends. … « EZ ! » Voilà.','J’ai rêvé en majuscules.','Une question ? Une clameur ? Un sirop ?'],
 basile:['Marche plume. Voilà. Bonjour.','Le bleu a dit un mot. Je crois que c’était « graine ».','Attention à la tête. Pas la tienne. La mienne.','On t’a sifflé. C’est le jaune. Il fait ça à tout le monde. Mais avec toi, il insiste.','J’ai trouvé un œuf dans ma poche. Je n’ose plus m’asseoir.','Ils se taisent. Donc ils t’aiment bien.'],
 perrine:['Oh, te voilà ! Je parlais justement à quelqu’un ! De toi ! Bonjour !','Ferme les yeux, ouvre la bouche ! … Non ? Tu as raison, c’est du sel !','Ça sent bon, hein ? C’est peut-être moi !','Quatorze brioches et un sourire ! C’est l’inventaire !','Je suis à deux doigts de te dire quelque chose !','Tu tombes bien, j’étais sur le point de me parler toute seule !'],
 colas:['Regarde-moi ce chou. On dirait un duc.','Fais-moi penser à ne pas penser à la betterave.','J’ai une carotte à trois jambes. Elle court mal.','Goûte. … Non, ça, c’est mon doigt.','La terre a bien dormi. Moi, par intervalles.','C’est frais, c’est vert, et c’est presque honnête.'],
 jehanne:['Ne touche pas. … Si, touche. Mais demande pardon.','Tu as de la chance : aujourd’hui, je ne casse que l’après-midi.','Celui-là s’appelle « Mardi ». Ne me demande pas pourquoi.','La terre est de bonne humeur. Ça ne durera pas.','Dis quelque chose de vrai. N’importe quoi.','J’ai de l’émail sur le nez ? Laisse. Il est à la mode.'],
 garde1:['Halte. … C’est toi. Repos.','Huit cent douze pas ce matin. Un de trop. J’enquête.','Tout est en ordre. C’est suspect.','Bonjour. Réglementaire, mais sincère.','Tu as deux minutes d’avance sur hier.','Rien à signaler. À part toi. Je te signale.'],
 garde2:['Oh. Tu m’as fait… *Il bâille.* …peur.','Mot de passe ? … Moi, c’est « brioche ». Si tu me le demandes.','Je surveille ce banc. De très près.','Tout est calme. J’y mets du mien.','Tu as vu passer quelqu’un ? Moi non plus.','Bonjour. Enfin, je crois. Il est quelle moitié du jour ?'],
 goulven:['Hmpf.','Te revoilà. Le poisson, lui, non.','Vent d’est. Dents.','Assis. Debout. Fais comme tu veux. Mais fais-le bas.','J’ai rien pris. C’est une bonne journée.','Regarde. … Voilà. C’était ça.'],
 rozenn:['FRAIS ! … Ah, c’est toi ! Frais quand même !','Regarde-moi cette dorade ! Elle a un port de reine !','Tu sens le propre ! C’est louche !','Passe derrière, je t’essuie une chaise ! Enfin, un tonneau !','J’ai vendu une raie à un poète ! Il va l’enterrer !','Parle fort, j’ai la mer dans une oreille !'],
 aldric:['Quelle belle journée beige ! *Le ciel est d’un bleu éclatant.*','Touche-moi cette serge. … Tu l’entends ?','J’ai assorti toute la vitrine. Les gens rient de bonheur.','Tu portes très bien cette couleur. Laquelle est-ce ?'],
 milo:['QUI VA LÀ ? … Oh, c’est toi. Continue.','J’ai une nouvelle cicatrice ! Elle est au feutre !','Un dragon est passé. Il avait des plumes. C’était une poule.','Tu veux voir ma garde ? Regarde ! … T’as vu ?'],
 aubry:['Hein ? … Oui. … Non. Bonjour.','Le levain a mieux dormi que moi.','Je ne dormais pas. Je levais.','C’est aujourd’hui, aujourd’hui ?'],
 thibaud:['Une seconde, j’écoute la croûte.','Le comté a pris l’accent.','Celui-ci est timide. Il faut le couper sans le regarder.','Entre, entre ! Qu’est-ce que ça sent ?'],
 martin:['Oh. Tu es… là. Bien.','Je parlais à… au mur. Il écoute bien.','Orage a éternué. C’était mignon. Voilà. C’est tout ce que j’ai.','Tu as… de bons lacets.'],
 mahaut:['Atch… non. … Fausse alerte.','Les tulipes ont décidé de pencher à gauche. Je respecte.','Tu sens le savon. C’est reposant.','Choisis une couleur. N’importe laquelle. … Oui, je le savais.'],
 florimond:['Dis un mot. N’importe lequel. … « Bonjour » ? Difficile, « bonjour ».','J’ai une mélodie sans jambes. Elle rampe. Elle est très attachante.','Ne bouge plus ! … Non, c’est parti.','Aujourd’hui, je rime en « ou ». C’est doux. C’est fou. C’est tout.'],
 ysee:['Attention, il y a un… Ah. C’était moi.','J’ai mal rangé le mardi.','Lève la tête. Voilà. Maintenant, bonjour.','Tu avances à une vitesse très régulière. Félicitations.'],
 tibere:['« Une silhouette approcha. » Continue, continue.','J’ai un trou entre jeudi et vendredi. Tu y étais ?','Ma plume accroche. Elle doit penser à quelqu’un.','Parle lentement. J’écris petit.'],
 nine:['Tu sais quoi ? … Moi non plus. C’est affreux.','J’ai lavé la nappe du héraut. Il y avait écrit « OYEZ » en sauce.','Approche ! Plus près ! … Non, rien, je regardais ton col.','On m’a dit que tu venais. C’est toi qui me l’as dit, avec tes bottes.'],
 bertrande:['Eau fraîche. Ciel sec. Bien.','Pousse-toi un peu. … Merci.','La fontaine chante faux, ce matin. Un caillou.','Les gens courent. L’eau, non. Elle arrive avant.'],
 anselme:['Assieds-toi, assieds-toi. Pas sur Gustave.','De mon temps, les pavés étaient plus ronds.','J’en étais où ? Ah oui. Le début.','Tu entends mes genoux ? Il va faire beau.'],
 clarisse:['Bonjour. Une fois.','Tes lacets sont conformes.','J’ai sifflé un nuage. Il a reculé.','Je note ta présence. Au crayon. C’est amical.'],
 lison:['Chut ! Je suis invisible. … Tu me vois ? Zut.','J’ai une dent qui bouge ! Écoute !','Moustique a dit « miaou ». Il le pensait vraiment.','On joue à celui qui parle en premier ? … J’ai perdu.'],
 guilhem:['Une affaire ! Non, pas toi, là, derrière ! … Il n’y a personne ? Alors toi !','Mon sac grince. Il a envie de parler.','J’ai un sifflet qui ne siffle pas. Très discret. Très cher.','Tu cherches quelque chose ? Moi aussi !'],
 pernelle:['C’est droit, là ? Penche la tête. Et là ?','J’ai coupé juste ! … C’était la mauvaise planche.','Sens-moi cette sciure. C’est du pin. Il rit toujours un peu.','Tu veux un tabouret ? Il a trois pieds. Il en voulait quatre.'],
 safiya:['Le vent sent le port. Quelqu’un arrive.','Poivre ou patience ? J’ai les deux.','Tu marches comme quelqu’un qui a une histoire.','Bonjour. Respire d’abord. Parle ensuite.'],
 yann:['Oh. Bonjour. C’est… oui.','Pardon, je suis dans ton soleil.','La caisse, là, elle a l’air triste. Non ?','Il y a une mouette qui me suit. Je crois qu’elle s’est trompée.'],
 maelle:['Quel calme. C’est répugnant.','Cap sur toi ! Bonjour !','Tu entends la mer ? Moi, tout le temps. C’est peut-être l’oreille.','J’ai regardé l’horizon. Il y avait une maison devant.'],
 brune:['Bonjour. Menton.','Bien. Pas trop.','Tu respires trop haut. Tout le monde respire trop haut.','J’ai compté tes pas. Il y en avait un joli.'],
 ondine:['Entre, entre ! Tu es… vin chaud ! Non ! Sirop d’orge !','Le banc du fond t’attendait. Il me l’a dit en craquant.','Tibère a renversé l’encre dans la soupe. Elle est très littéraire.','Pose tes soucis au portemanteau. Le troisième crochet.'],
 groslouis:['*Il lève un doigt. Il finit son rang.* … Bonjour.','Il fait un temps à mitaines.','Compte avec moi. Onze. Douze. … Merci.','*Il te regarde de haut en bas.* Quarante-deux mailles.'],
 sibylle:['Respire. … Encore. … Bien. Bonjour.','J’ai rangé les poisons par ordre de politesse.','Tu as bonne mine. C’est suspect, mais bonne.','Théophraste a bâillé. C’est de la poussière. Mais avec élégance.']}))if(textes7[id])textes7[id]+=L.map(s=>'\n* '+s).join('')+'\n'
//@@ glisse.js
'use strict'
const glisse={zones:'.rail9,.liste9,.texte9,.defile9,#sheetBody,#sheetTabs,.kinds,#nidStock',cran:()=>{},voir:()=>{},montrer:()=>{},rail:()=>({aller(){}})}
{
 const G=glisse,dom=typeof document.createElement==='function'&&!!document.body
 G.vise=(x,v,n)=>clamp(abs(v)>.6?Math.round(x+Math.sign(v)*max(.5,min(3,abs(v)*.22))):Math.round(x),0,max(0,n-1))
 G.reste=(o,j=5)=>{const X=o.scrollWidth-o.clientWidth,Y=o.scrollHeight-o.clientHeight;return (Y>j?(o.scrollTop>j?'h':'')+(o.scrollTop<Y-j?'b':''):'')+(X>j?(o.scrollLeft>j?'g':'')+(o.scrollLeft<X-j?'d':''):'')}
 if(dom){
  const calme=()=>typeof gentle!=='undefined'&&!!gentle,defile=(o,axe)=>axe==='x'?o.scrollWidth-o.clientWidth>3:o.scrollHeight-o.clientHeight>3
  const marquer=o=>{
   const s=G.reste(o);if(o.dataset.reste!==s)o.dataset.reste=s
   if(o.matches('.rail9,.texte9,#sheetTabs,.kinds,#nidStock,.rouleau13'))return
   const bas=s.includes('b');let c=o.chevron9;if(!bas&&!c)return;if(!c||c.parentNode!==o.parentNode){c?.remove();c=o.chevron9=make('i','chevron9');c.setAttribute('aria-hidden','true');o.after(c)}
   c.classList.toggle('la',bas);if(bas){const y=o.offsetTop+o.clientHeight,x=o.offsetLeft+o.clientWidth/2;if(c.y9!==y||c.x9!==x){c.y9=y;c.x9=x;c.style.top=y+'px';c.style.left=x+'px'}}
  }
  G.voir=()=>{for(const o of document.querySelectorAll(G.zones))if(o.offsetParent)marquer(o)}
  document.addEventListener('scroll',e=>{const o=e.target;if(o.matches?.(G.zones))marquer(o)},{capture:true,passive:true})
  setInterval(()=>{if($('#menu').open||!$('#boutique').hidden||!$('#nidBar').hidden)G.voir()},300);window.addEventListener?.('resize',()=>G.voir())
  G.montrer=(liste,o,doux=true)=>{if(!o||!liste.offsetParent)return;const r=liste.getBoundingClientRect(),q=o.getBoundingClientRect(),dy=q.top<r.top+8?q.top-r.top-60:q.bottom>r.bottom-8?q.bottom-r.bottom+60:0,dx=q.left<r.left+8?q.left-r.left-40:q.right>r.right-8?q.right-r.right+40:0;if(dx||dy)liste.scrollBy({left:defile(liste,'x')?dx:0,top:defile(liste,'y')?dy:0,behavior:doux&&!calme()?'smooth':'instant'})}
  G.rail=(o,dit)=>{
   let but=-1,fin=0;const cartes=()=>[...o.children],place=c=>c.offsetLeft+c.offsetWidth/2-o.clientWidth/2,lire=()=>{const L=cartes(),x=o.scrollLeft;let k=0,d=1e9;L.forEach((c,i)=>{const e=abs(place(c)-x);if(e<d){d=e;k=i}});return {k,d}}
   const juge=()=>{const {k,d}=lire();if(but>=0){if(k===but&&d<3||performance.now()>fin)but=-1;else return}dit(k)}
   o.addEventListener('scroll',juge,{passive:true})
   const aller=(i,doux=true)=>{const L=cartes();i=clamp(i,0,L.length-1);but=doux?i:-1;fin=performance.now()+900;o.scrollTo({left:place(L[i]),behavior:doux&&!calme()?'smooth':'instant'});dit(i)}
   o.addEventListener('click',e=>{const i=cartes().indexOf(e.target.closest?.('.rail9>*'));if(i>=0&&i!==lire().k)aller(i)})
   let repos=0;o.addEventListener('wheel',e=>{if(abs(e.deltaY)<=abs(e.deltaX)||e.target.closest('.texte9[data-reste*=b],.texte9[data-reste*=h]'))return;const n=performance.now();if(n<repos||abs(e.deltaY)<4)return;repos=n+260;aller(lire().k+Math.sign(e.deltaY))},{passive:true})
   return {aller,lire,place:()=>cartes().map(place)}
  }
  let cran9=null
  G.cran=(o,fn)=>{o.classList.add('pousse9');o.addEventListener('pointerdown',e=>{if(e.button>0)return;cran9={id:e.pointerId,x:e.clientX,fn}})}
  document.addEventListener('pointermove',e=>{const q=cran9;if(!q||q.id!==e.pointerId)return;const d=e.clientX-q.x;if(abs(d)>=44){q.x=e.clientX;q.fn(Math.sign(d))}},{passive:true})
  for(const n of ['pointerup','pointercancel'])document.addEventListener(n,e=>{if(cran9?.id===e.pointerId)cran9=null},{passive:true})
  let q=null,suite=0
  const zone=(o,axe)=>{for(;o&&o!==document;o=o.parentNode)if(o.matches?.(G.zones)&&defile(o,axe))return o;return null}
  document.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse'||e.button||!e.target.closest?.(G.zones)||e.target.closest('input,select,.pousse9'))return;cancelAnimationFrame(suite);q={id:e.pointerId,de:e.target,x:e.clientX,y:e.clientY,o:null,v:0,t:e.timeStamp}},{capture:true,passive:true})
  document.addEventListener('pointermove',e=>{
   if(!q||q.id!==e.pointerId)return;const dx=e.clientX-q.x,dy=e.clientY-q.y
   if(!q.o){if(hypot(dx,dy)<7)return;q.axe=abs(dx)>abs(dy)?'x':'y';q.o=zone(q.de,q.axe);if(!q.o){q=null;return}q.o.classList.add('tire9')}
   const d=q.axe==='x'?dx:dy,dt=max(1,e.timeStamp-q.t);q.o[q.axe==='x'?'scrollLeft':'scrollTop']-=d;q.v=mix(q.v,-d/dt,.45);q.x=e.clientX;q.y=e.clientY;q.t=e.timeStamp
  },{passive:true})
  const lacher=e=>{
   if(!q||q.id!==e.pointerId)return;const {o,axe,t}=q;let v=e.timeStamp-t>90?0:q.v;q=null;if(!o)return
   const avale=e=>{e.preventDefault();e.stopImmediatePropagation()};document.addEventListener('click',avale,{capture:true,once:true});setTimeout(()=>document.removeEventListener('click',avale,true),60)
   if(o.matches('.rail9')){const c=[...o.children],pas=c[1]?c[1].offsetLeft-c[0].offsetLeft:1,x=(o.scrollLeft-(c[0].offsetLeft+c[0].offsetWidth/2-o.clientWidth/2))/pas,i=G.vise(x,v*1000/pas,c.length);o.scrollTo({left:c[i].offsetLeft+c[i].offsetWidth/2-o.clientWidth/2,behavior:'smooth'});setTimeout(()=>o.classList.remove('tire9'),420);return}
   let avant=performance.now();const court=now=>{const d=min(40,now-avant);avant=now;v*=Math.exp(-d/260);o[axe==='x'?'scrollLeft':'scrollTop']+=v*d;if(abs(v)>.03)suite=requestAnimationFrame(court);else if(axe==='x'&&typeof onglets13==='object'&&onglets13.caler?.(o))setTimeout(()=>o.classList.remove('tire9'),420);else o.classList.remove('tire9')};suite=requestAnimationFrame(court)
  }
  document.addEventListener('pointerup',lacher,true);document.addEventListener('pointercancel',lacher,true)
  {const ouvre=openSheet,peint=renderSheet;openSheet=(...x)=>{const o=$('#sheetBody');ouvre(...x);if(o)o.scrollTop=0;G.voir()}
   renderSheet=(...x)=>{const T9=$('#sheetTabs'),g=T9?.scrollLeft||0;peint(...x);{const vus=new Set();for(const b of $('#sheetBody').querySelectorAll('.places button'))if(vus.has(b.textContent))b.remove();else vus.add(b.textContent)}if(T9?.children.length)T9.scrollLeft=g;G.voir()}}
  document.addEventListener('click',e=>{
   const c=e.target.closest?.('.chart');if(!c||sheet?.tab!=='carte')return;const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width*118-58,z=104-(e.clientY-r.top)/r.height*92,L=[...shops,...doors.filter(o=>!o.inside&&o.x>-900)].map(o=>({o,d:hypot(o.x-x,o.z-z)})).sort((p,q)=>p.d-q.d)[0]
   if(L&&L.d*r.width/118<30){sonMenu?.('choix');guideTo({name:L.o.name,x:L.o.x,z:L.o.z})}
  })
  document.addEventListener('keydown',e=>{if(!$('#menu').open||!accueil.touches||['SELECT','INPUT'].includes(e.target?.tagName))return;const d={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1}[e.key];if(d){e.preventDefault();accueil.touches(d)}})
 }
}
//@@
