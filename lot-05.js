// Les Heaumes : 30 scripts du jeu réunis en un fichier, chacun après sa marque. depart.js les lance un par un, dans l'ordre.
//@@ magasins.js
'use strict'
const magasin11={demi:1.15,naissance:2.03,fleche:.50,mur:.36,haut:2.76,etage:2.97,fond:5.20,d:-1.86,g:3.30,tremie:{x:-.50,z0:1.50,z1:4.26},escalier:{x0:-1.76,x1:-.62,z:1.50,n:13,pas:.23},
 lampes:[[.92,2.30,2.05,1.3],[2.42,2.10,3.45,1.0]],vues:{}}
{const m=magasin11,E=m.escalier;m.R=(m.demi**2+m.fleche**2)/(2*m.fleche);m.angle=Math.asin(m.demi/m.R);m.centre=m.naissance+m.fleche-m.R
 E.h=(m.etage-.05)/E.n;E.k=E.h/E.pas;E.fin=E.z+E.pas*(E.n-1);m.montee=z=>clamp(.05+E.h+(z-E.z)*E.k,.05,m.etage)}
const vide11=(dx,za,zb,jeu=.02)=>{const {demi,R,angle,centre}=magasin11,L=[[1,0,0,demi+jeu-dx],[-1,0,0,demi+jeu+dx],[0,1,0,.02],[0,0,1,-za],[0,0,-1,zb]],n=10;for(let i=0;i<n;i++){const v=-angle+2*angle*(i+.5)/n,s=sin(v),c=cos(v);L.push([-s,-c,0,(R+jeu)*cos(angle/n)+c*centre+s*dx])}return L}
const salle11=dx=>{const m=magasin11;return [[1,0,0,-m.d+.02-dx],[-1,0,0,m.g+.02+dx],[0,1,0,.02],[0,-1,0,m.haut+.02],[0,0,1,-m.mur],[0,0,-1,m.fond+.02]]},passage11=(dx,y0,y1)=>{const m=magasin11;return [[1,0,0,-m.d+.02-dx],[-1,0,0,.42+dx],[0,1,0,-y0],[0,-1,0,y1],[0,0,1,-m.tremie.z0+.1],[0,0,-1,m.fond+.02]]}
function paroi11(M,P,nu,nv,n,c,layer,uv){M.color(c);const f=M.n;for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++){const p=P(i/nu,j/nv);M.vert(...p,...n,...uv(p),layer)}
 const q=k=>[M.P[k*3],M.P[k*3+1],M.P[k*3+2]],A=q(f),B=q(f+1),C=q(f+nu+1),N=[0,1,2].map(i=>M.N[f*3+i]),x=[0,1,2].map(i=>B[i]-A[i]),y=[0,1,2].map(i=>C[i]-A[i]),sens=(x[1]*y[2]-x[2]*y[1])*N[0]+(x[2]*y[0]-x[0]*y[2])*N[1]+(x[0]*y[1]-x[1]*y[0])*N[2]>0
 for(let j=0;j<nv;j++)for(let i=0;i<nu;i++){const a=f+j*(nu+1)+i,b=a+1,d=a+nu+1,e=d+1;sens?(M.tri(a,b,e),M.tri(a,e,d)):(M.tri(a,e,b),M.tri(a,d,e))}}
function nappe11(M,P,nu,nv,c,layer=9,{deux=false,uv=(u,v,p)=>[p[0],p[2]],k=()=>1,sway=0,bandes=0,c2=c}={}){
 const e=2e-3,N=(u,v)=>{const a=P(min(1,u+e),v),b=P(max(0,u-e),v),p=P(u,min(1,v+e)),q=P(u,max(0,v-e)),x=[0,1,2].map(i=>a[i]-b[i]),y=[0,1,2].map(i=>p[i]-q[i]),n=[x[1]*y[2]-x[2]*y[1],x[2]*y[0]-x[0]*y[2],x[0]*y[1]-x[1]*y[0]];return hypot(...n)<1e-10&&(v<=0||v>=1)?N(u,v<.5?.02:.98):n}
 for(let b=0;b<max(1,bandes);b++){const u0=bandes?b/bandes:0,u1=bandes?(b+1)/bandes:1;M.color(b%2?c2:c);for(const f of deux?[1,-1]:[1]){const q=M.n;for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++){const u=mix(u0,u1,i/nu),v=j/nv,p=P(u,v);M.vert(...p,...N(u,v).map(x=>x*f),...uv(u,v,p),layer,sway*v,0,k(u,v))}
  for(let j=0;j<nv;j++)for(let i=0;i<nu;i++){const a=q+j*(nu+1)+i,d=a+nu+1;f>0?(M.tri(a,a+1,d+1),M.tri(a,d+1,d)):(M.tri(a,d+1,a+1),M.tri(a,d,d+1))}}}}
function eclairer11(M,de,lampes,{fond=.30,force=1}={}){
 const L=lampes.map(([x,y,z,k=1])=>({...M.point(x,y,z),k}));for(let i=de;i<M.n;i++){const j=i*3;if(M.F[i*2+1])continue
  let e=0;for(const l of L){const dx=l.x-M.P[j],dy=l.y-M.P[j+1],dz=l.z-M.P[j+2],d=hypot(dx,dy,dz)||1e-3,c=(dx*M.N[j]+dy*M.N[j+1]+dz*M.N[j+2])/d;e+=l.k*clamp(.35+.65*c)/(1+(d/1.05)**2)}
  const k=(fond+1.25*e)*force,q=min(1,e*1.5);M.K[j]*=k*(1+.12*q);M.K[j+1]*=k*(1-.03*q);M.K[j+2]*=k*(1-.26*q);M.F[i*2+1]=-(.06+.95*min(1,e*1.1))}
}
function futaille11(M,x,y,z,r=.30,L=.78,c=0xa8703f){M.at(x,y,z,0,()=>{const n=12,P=[[r*.80,-L/2],[r*.96,-L*.22],[r,0],[r*.96,L*.22],[r*.80,L/2]];for(let i=0;i<n;i++)M.lathe(0,0,0,P,mixColor(c,i%3?0x6a4027:0xd9a05c,.10+.10*(i*5%4)),3,1,{from:tau*(i+.03)/n,arc:tau*.94/n});M.lathe(0,0,0,[[r*.77,-L/2+.03],[r*.97,0],[r*.77,L/2-.03]],0x2f1c10,0,n)
 for(const k of [-.40,-.20,.20,.40]){const b=r*(1-.20*(k*2)**2);M.lathe(0,k*L,0,[[b+.004,-.024],[b+.016,0],[b+.004,.024]],iron,0,n)}
 M.disc(0,-L/2+.045,0,r*.79,mixColor(c,0x5a3420,.25),11,n,-1);M.disc(0,L/2-.045,0,r*.79,mixColor(c,0x5a3420,.30),11,n,1);M.lathe(0,0,0,[[r*.79,-L/2+.046],[r*.798,-L/2]],mixColor(c,0x4a2a18,.35),3,n);M.box(0,-L/2+.028,0,r*1.30,.03,.075,mixColor(c,0x4a2a18,.4),3);M.cyl(0,-L/2+.0,r*.42,.024,.032,.10,0x5a3420,3,6)},{rx:PI/2})}
function cordage11(M,P,e,c,tors=9,cotes=5){const N=P.length;let l=0;const L=P.map((p,i)=>l+=i?hypot(p[0]-P[i-1][0],p[1]-P[i-1][1],p[2]-P[i-1][2]):0);for(const k of [0,PI])M.strand(P.map((p,i)=>{const a=P[max(0,i-1)],b=P[min(N-1,i+1)];let t=[b[0]-a[0],b[1]-a[1],b[2]-a[2]];const n=hypot(...t)||1;t=t.map(v=>v/n);const h=abs(t[1])>.8?[1,0,0]:[0,1,0];let u=[t[1]*h[2]-t[2]*h[1],t[2]*h[0]-t[0]*h[2],t[0]*h[1]-t[1]*h[0]];const m=hypot(...u)||1;u=u.map(v=>v/m);const w=[t[1]*u[2]-t[2]*u[1],t[2]*u[0]-t[0]*u[2],t[0]*u[1]-t[1]*u[0]],q=L[i]*tors*tau+k,s=e*.42*sin(q),o=e*.42*cos(q);return [p[0]+u[0]*s+w[0]*o,p[1]+u[1]*s+w[1]*o,p[2]+u[2]*s+w[2]*o]}),()=>e*.62,k?mixColor(c,0x6a4a28,.28):c,9,cotes)}
const souple11=(P,n)=>new T.CatmullRomCurve3(P.map(p=>new T.Vector3(...p))).getPoints(n).map(v=>[v.x,v.y,v.z])
function lovage11(M,x,y,z,r=.27,c=0xc9ab74,tours=4,ry=0){M.at(x,y,z,ry,()=>{const e=r*.128,n=12,P=[];for(let i=0;i<=n*tours;i++){const v=tau*i/n,q=r*(1-.05*sin(v*.31+x)-.035*i/n/tours);P.push([q*sin(v),e*.95+i/n*e*1.66,q*cos(v)])}const h=P.at(-1)[1];P.push(...souple11([P.at(-1),[r*.46,h-.004,r*1.12],[r*.84,h*.50,r*1.27],[r*1.10,e*1.0,r*1.30],[r*1.42,e*.95,r*1.16],[r*1.86,e*.95,r*1.20]],11).slice(1));cordage11(M,P,e,c,1.5/r,4)
 M.lathe(r*1.86,e*.95,r*1.20,[[0,-e*.5],[e*1.08,-e*.5],[e*1.16,0],[e*1.08,e*.9],[0,e*.9]],0x8a5a34,9,6,{rz:PI/2})})}
function glene11(M,x,y,z,r=.27,c=0xd2b277,tours=5,ry=0){M.at(x,y,z,ry,()=>{const e=.034,n=15;for(const k of [-1,0,1])M.box(k*r*.72,.050,0,r*.46,.030,r*2.35,0xb98350,3);for(const k of [-1,1])M.box(0,.018,k*r*.80,r*2.2,.036,.075,0x8a5a34,3)
 const P=[];for(let i=0;i<=n*tours;i++){const v=tau*i/n,q=r*(1-.05*sin(v*.31));P.push([q*sin(v),.066+e+i/n*e*1.86,q*cos(v)])}const h=P.at(-1)[1];P.push(...souple11([P.at(-1),[r*.10+.06,h+.03,r*1.02],[r*.42,h-.02,r*1.20],[r*.66,h*.55,r*1.30],[r*.80,.10,r*1.34],[r*1.10,.040,r*1.46],[r*1.52,.036,r*1.40]],14).slice(1));cordage11(M,P,e,c,6)
 M.lathe(P.at(-1)[0],P.at(-1)[1],P.at(-1)[2],[[.030,-.03],[.038,0],[.030,.03]],0x8a5a34,9,6,{rz:PI/2})})}
function pendue11(M,x,y,z,s=1,c=0xd2b277){M.at(x,y,z,0,()=>{M.cyl(0,.035,.045,.020,.026,.20,0x5a3420,3,6,{rx:PI/2});M.ball(0,.035,-.060,.030,.030,.022,0x5a3420,3,6);const e=.026,P=[];for(let k=0;k<3;k++)for(let i=0;i<16;i++){const v=tau*(k+i/16),a=.115+.020*k,q=cos(v);P.push([a*sin(v)*(1-.42*max(0,q)),-.30+.33*q-(q<0?.03*k:0),-.018-.030*k+.012*sin(v*.5)])}cordage11(M,P,e,c,7)
 const W9=[];for(let i=0;i<=26;i++){const v=tau*i/8;W9.push([.082*sin(v),-.115-i*.0105,-.050-.058*cos(v)])}W9.push([.095,-.42,-.115],[.130,-.56,-.10],[.118,-.72,-.09],[.135,-.80,-.10]);cordage11(M,W9,e*.86,mixColor(c,0xffffff,.12),7)},{s})}
const douelles11=(M,P,q,c=0xa8703f)=>{for(let i=0;i<q;i++)M.lathe(0,0,0,P,mixColor(c,i%3?0x6a4027:0xd9a05c,.10+.10*(i*5%4)),3,1,{from:tau*(i+.03)/q,arc:tau*.94/q})}
function fut11(M,x,y,z,s=1,ry=0){M.at(x,y,z,ry,()=>{const q=12;douelles11(M,[[.24,0],[.29,.20],[.30,.36],[.29,.52],[.24,.72]],q);M.disc(0,.70,0,.238,0x8f5a34,11,q);M.lathe(0,0,0,[[.234,.722],[.236,.698]],0x5a3420,3,q);M.lathe(0,0,0,[[.225,.01],[.288,.36],[.225,.70]],0x2f1c10,0,q);for(const [y,b] of [[.08,.262],[.24,.296],[.48,.296],[.64,.262]])M.lathe(0,y,0,[[b-.002,-.022],[b+.012,0],[b-.002,.022]],iron,0,q)},{s})}
function baquet11(M,x,z){M.at(x,.05,z,0,()=>{const q=12;douelles11(M,[[.26,0],[.33,.40]],q);M.lathe(0,0,0,[[.310,.40],[.245,.02]],0x5a3420,3,q);M.lathe(0,0,0,[[.250,.02],[.316,.395]],0x2f1c10,0,q);M.lathe(0,.400,0,[[.330,0],[.306,0]],0x8a5a34,3,q);for(const [y,b] of [[.09,.283],[.31,.322]])M.lathe(0,y,0,[[b-.004,-.022],[b+.010,0],[b+.004,.022]],iron,0,q);M.disc(0,.30,0,.305,0x3f5a34,6,q);for(let i=0;i<9;i++){const v=i*2.4,q9=.04+.020*i;couche9(M,['maquereau','bar','dorade'][i%3],q9*sin(v),.315+.018*(i%3),q9*cos(v),v+1.2,.34)}})}
function caisse11(M,x,y,z,s=.5,ry=0,c=0xb07a48){M.at(x,y,z,ry,()=>{M.box(0,s/2,0,s*.94,s*.94,s*.94,c,11,{skip:'u'});for(const a of [-1,1]){M.box(a*s*.45,s/2,-s*.475,s*.11,s,s*.05,0x7d5030,3,{skip:'b'});M.box(0,s*(.5+a*.445),-s*.48,s*.80,s*.11,s*.05,0x7d5030,3,{skip:'blr'});M.box(s*.475*a,s*.945,0,s*.05,s*.11,s*.9,0x7d5030,3,{skip:'u'})}M.box(0,s/2,-s*.482,s*.10,s*1.06,s*.04,0x7d5030,3,{rz:.80,skip:'b'})})}
function sac11(M,x,y,z,s=1,c=0xd9bf8e,ry=0,k=0){M.at(x,y,z,ry,()=>{M.lathe(0,0,0,[[.17,0],[.25,.07],[.265,.22],[.21,.40],[.085,.50],[.075,.54],[.13,.62],[.10,.63]],c,9,9,{sx:1.12});M.lathe(0,.515,0,[[.082,-.018],[.098,0],[.082,.018]],0x8a5a34,0,7)},{s,rz:k})}
function lampe11(M,x,y,z,haut){M.at(x,y,z,0,()=>{M.cyl(0,.26+(haut-y-.26)/2,0,.007,.007,haut-y-.26,iron,0,4);for(let i=0;i<3;i++){const a=i*tau/3+.4;M.strand([[0,.27,0],[.115*sin(a),.03,.115*cos(a)]],()=>.005,brass,0,3)}M.lathe(0,-.07,0,[[0,-.03],[.05,-.02],[.11,.03],[.135,.09],[.125,.10],[.10,.06]],brass,0,11);M.disc(0,.012,0,.105,0xc98a2c,0,9,1,{glow:-.8})
 M.lathe(0,.015,0,[[.018,0],[.036,.035],[.030,.08],[.012,.13],[0,.17]],0xffd27a,0,7,{glow:-2.4});M.lathe(0,.02,0,[[.010,0],[.018,.03],[0,.085]],0xffffff,0,5,{glow:-2.2})})}
function escalier11(M){
 const {etage,haut,fond:Z,d,g,tremie:T9,escalier:{x0,x1,z,n,pas,h,k,fin:zf}}=magasin11,sol=.05,a=atan2(h,pas),nez=u=>sol+h+(u-z)*k,xm=(x0+x1)/2,chene=0xbb8448,fonce=0x86552e,long=u=>u/cos(a)
 M.box(xm+.03,sol+.035,z+.02,x1-x0+.30,.07,.34,0xd2bd98,10,{skip:'u',soft:.12})
 for(let i=0;i<n-1;i++){const y=sol+h*(i+1),q=z+pas*i;M.box(xm,y-.030,q+pas/2-.018,x1-x0-.05,.060,pas+.050,mixColor(chene,i%3?0x9a6636:0xe0ac68,.16+.10*(i*5%3)),3);M.cyl(xm,y-.030,q-.042,.030,.030,x1-x0-.06,mixColor(chene,0xe8bc80,.35),3,8,{rz:PI/2,flat:true})
  M.box(xm,y-.060-(h-.060)/2,q+.030,x1-x0-.06,h-.056,.030,0xa06c3c,11,{skip:'btulr'})
  for(const v of [-.045,.055])M.box(x1+.052,y-.034,q+pas/2-.02+v,.020,.050,.062,mixColor(chene,0xe8bc80,.25),3,{skip:'l'})}
 {const i0=M.idx.length,L=long(zf-z)-.04,c=(z+zf)/2,o=.10,p=.22;for(const x of [x0,x1])M.box(x,nez(c)-o*cos(a)-.02-p*sin(a),c+o*sin(a)+.02-p*cos(a),.095,.30,L+2*p,fonce,3,{rx:-a});creuser8(M,i0,[[0,-1,0,sol+.071]]);creuser8(M,i0,[[0,0,-1,z-.06]])
  craft.face(M,[[x0-.047,sol+.07,z-.06],[x0+.047,sol+.07,z-.06],[x0+.047,nez(z-.06)+.030,z-.06],[x0-.047,nez(z-.06)+.030,z-.06]],[0,0,-1],fonce,3)}
 M.box((d+T9.x)/2,(haut+etage)/2,(zf+Z)/2,T9.x-d,etage-haut+.0,Z-zf,0x8a5a34,3,{skip:'b'});M.box((d+T9.x)/2,etage-.028,zf-.012,T9.x-d,.056,.07,mixColor(chene,0xe8bc80,.3),3)
 const pot=(q,y0,y1)=>{M.box(x1,(y0+y1)/2,q,.125,y1-y0,.125,fonce,3);for(const y of [y0+.10,y1-.16])M.box(x1,y,q,.150,.045,.150,mixColor(fonce,0xd9a05c,.35),3);M.box(x1,y1+.014,q,.165,.040,.165,mixColor(fonce,0xd9a05c,.35),3);M.lathe(x1,y1+.034,q,[[.034,0],[.030,.020],[.066,.062],[.074,.100],[.054,.146],[0,.168]],chene,3,10)}
 pot(z-.075,sol,nez(z)+.80);pot(zf+.03,etage-.30,etage+.96);{const u0=z-.075,u1=zf+.03,c=(u0+u1)/2,L=long(u1-u0)-.10;M.box(x1,nez(c)+.80,c,.082,.058,L,chene,3,{rx:-a});M.box(x1,nez(c)+.752,c,.048,.040,L,fonce,3,{rx:-a})}
 for(let i=0;i<n-1;i++){const q=z+pas*(i+.36),y=nez(q)+.045,l=.735;M.lathe(x1,y,q,[[.027,-.03],[.027,.10],[.015,.125],[.031,.235],[.022,.40],[.013,.55],[.024,.605],[.024,l]],i%2?0xd3a266:0xc99658,3,7)}
 const bas=u=>min(haut,nez(u)-long(.245)),N=16,u0=z+.17,w=(Z-u0)/N;for(let i=0;i<N;i++){const p=u0+w*i+.004,q=p+w-.008,c=mixColor(0xa8703c,i%3?0x7a4a26:0xd9a05c,.10+.10*(i*7%4));craft.face(M,[[x1+.018,sol,p],[x1+.018,sol,q],[x1+.018,max(sol,bas(q)),q],[x1+.018,max(sol,bas(p)),p]],[1,0,0],c,11,[.72,.72,1,1])}craft.face(M,[[x1+.008,sol,u0],[x1+.008,sol,Z],[x1+.008,haut,Z],[x1+.008,bas(u0)+.1,u0]],[1,0,0],0x2a1a10,0)
 M.at(x1+.022,0,4.10,-PI/2,()=>{M.box(0,.72,-.016,.60,1.30,.034,0x8f5c30,11,{skip:'b'});for(const y of [.30,1.14]){M.box(0,y,-.044,.56,.095,.026,0x6f4524,3,{skip:'b'});M.box(-.12,y,-.062,.32,.045,.012,iron,0,{skip:'b'})}M.lathe(.21,.74,-.052,[[.030,-.008],[.044,0],[.030,.008]],brass,0,9,{rx:PI/2})})
 for(let i=0;i<9;i++){const p=mix(u0,Z,i/9)+.004,q=mix(u0,Z,(i+1)/9)-.004,c=mixColor(0xa8703c,i%3?0x7a4a26:0xd9a05c,.10+.10*(i*7%4));craft.face(M,[[d+.012,sol,p],[d+.012,sol,q],[d+.012,max(sol,bas(q)),q],[d+.012,max(sol,bas(p)),p]],[-1,0,0],c,11,[.72,.72,1,1])}
 craft.face(M,[[d,sol,Z-.006],[x1+.02,sol,Z-.006],[x1+.02,haut,Z-.006],[d,haut,Z-.006]],[0,0,1],0x8a5c34,11,[.72,.72,1,1])
}
function chevetre11(M){const {haut,fond:Z,d,tremie:T9}=magasin11;M.box(T9.x+.05,haut+.045,(T9.z0+Z)/2-.06,.17,.27,Z-T9.z0+.12,0x7a4e2e,3,{skip:'b'});M.box((d+T9.x)/2,haut+.045,T9.z0-.06,T9.x-d+.02,.27,.17,0x7a4e2e,3)}
function cage11(M){
 const {etage,haut,fond:Z,d,tremie:T9}=magasin11,y1=5.10;paroi11(M,(u,v)=>[mix(d,.40,u),mix(haut,y1,v),Z],4,3,[0,0,-1],0xe6cfa2,1,p=>[-p[0],p[1]]);paroi11(M,(u,v)=>[d,mix(haut,y1,v),mix(T9.z0-.1,Z,u)],3,3,[1,0,0],0xe6cfa2,1,p=>[p[2],p[1]]);paroi11(M,(u,v)=>[.40,mix(etage,y1,v),mix(T9.z0-.1,Z,u)],3,2,[-1,0,0],0xdcc294,1,p=>[-p[2],p[1]]);paroi11(M,(u,v)=>[mix(d,.40,u),y1,mix(T9.z0-.1,Z,v)],2,2,[0,-1,0],0x7a5030,11,p=>[p[2],p[0]])
 for(const x of [d+.10,T9.x+.42])M.box(x,(etage+y1)/2,Z-.05,.13,y1-etage,.10,0x7a4e2e,3,{skip:'btu'});M.box((d+.4)/2,etage+.86,Z-.05,.4-d,.12,.10,0x7a4e2e,3,{skip:'blr'})
}
function rouleau11(M,x,y,z,q,L,c){M.at(x,y,z,.4*x,()=>{const d=-L/2;M.lathe(0,0,0,[[q*.98,d+.012],[q,d+.05],[q*1.03,0],[q,-d]],c,9,12);for(const [a,b,k] of [[1,.80,0],[.78,.56,.16],[.54,.32,.05],[.30,0,.30]])M.lathe(0,0,0,[[q*b,d+(k?.018:.008)],[q*a,d+.006]],mixColor(c,0x4a3424,k+.06),9,12);for(const k of [-.26,.10])M.lathe(0,k*L*1.6,0,[[q*1.03,-.016],[q*1.08,0],[q*1.03,.016]],0x7a5a3a,9,9)},{rx:PI/2})}
function saloir11(M,x,z,L=1.78){M.at(x,.05,z,0,()=>{const w=.64,t9=.045,c=0xa97445
 for(const q of [-1,1]){for(const s of [-1,1])M.box(s*(w/2-.09),.23,q*(L/2-.24),.085,.47,.085,0x7a4e2e,3,{skip:'u',rz:s*.09});M.box(0,.17,q*(L/2-.24),w-.14,.06,.05,0x7a4e2e,3,{skip:'lr'})}M.box(0,.17,0,.05,.05,L-.44,0x7a4e2e,3,{skip:'fb'})
 for(let j=0;j<2;j++){for(const s of [-1,1])M.box(s*(w/2-t9/2),.535+j*.162,0,t9,.156,L,mixColor(c,j?0xd9a05c:0x6a4027,.16+.05*s),3);for(const q of [-1,1])M.box(0,.535+j*.162,q*(L/2-.10),w-2*t9,.156,t9,mixColor(c,j?0x6a4027:0xd9a05c,.14),3)}M.box(0,.455,0,w-.02,.04,L-.04,0x7a4e2e,3,{skip:'t'})
 for(const q of [-.34,.34])for(const s of [-1,1])M.box(s*(w/2+.006),.615,q*L,.016,.335,.055,iron,0)
 nappe11(M,(u,v)=>{const X=mix(-w/2+t9,w/2-t9,v),Z=mix(-L/2+.12,L/2-.12,u),b=min(u*2.4,(1-u)*2.4,v,1-v);return [X,.665+.09*ease(clamp(b*3.2))+.016*sin(X*21+Z*6)*cos(Z*15-X*4)+.05*Math.exp(-((Z+.42)**2+X*X)*14),Z]},24,8,0xf4f0e6,0,{k:(u,v)=>.90+.10*sin(u*61)*sin(v*23)})
 for(const [id,X,Z,v,l,y] of [['bar',-.05,.02,.30,.44,.755],['dorade',.10,.30,2.5,.36,.75],['maquereau',-.10,.50,-.5,.40,.75],['bar',.06,-.30,2.7,.40,.765],['maquereau',-.02,-.62,.9,.38,.72]])couche9(M,id,X,y,Z,v,l,{rz:.10})
 M.at(.12,.78,-.46,.6,()=>{M.cyl(0,.36,0,.017,.019,.72,0xb98a58,3,6);M.cyl(0,.73,0,.018,.018,.13,0x8a5a34,3,6,{rz:PI/2});M.box(0,-.03,0,.17,.20,.022,0xc99a62,3)},{rx:-.42,rz:.16})})}
function etabliVoile11(M,x,z,L=2.05){M.at(x,.05,z,0,()=>{const w=.68,h=.80
 for(const q of [-1,1]){for(const s of [-1,1])M.box(s*(w/2-.07),h/2-.02,q*(L/2-.16),.085,h-.06,.085,0x7a4e2e,3,{skip:'u'});M.box(0,.20,q*(L/2-.16),w-.16,.07,.06,0x7a4e2e,3,{skip:'lr'})}M.box(.02,.20,0,.06,.06,L-.36,0x7a4e2e,3,{skip:'fb'});M.box(0,h-.03,0,w,.055,L,0xa9713f,3);M.box(.02,h-.09,0,w-.12,.07,L-.14,0x8a5a34,3,{skip:'t'})
 const P=(u,v)=>{const Z=mix(L*.36,-L*.40,u),q=clamp(v/.42),r=clamp((v-.42)/.58),pli=.050*r*sin(Z*15.5+.6)+.022*r*sin(Z*31),b=.018*ease(clamp(v/.42))*sin(Z*9)*cos(v*17);return v<.42?[mix(.17,-w/2-.012,q),h+.012+.012*sin(Z*7+q*3)*(1-q)+b,Z]:[-w/2-.016-.055*ease(clamp(r*1.4))-abs(pli)*.4+pli*.7,h+.006-(h-.13)*r*r**.12,Z+.05*r*(Z>0?1:-.6)]}
 nappe11(M,P,3,16,0xf4e8cc,9,{bandes:9,c2:0xc9553c,uv:(u,v)=>[u*L*.76,v*1.2],k:(u,v)=>v<.42?1:.94-.14*sin(mix(L*.36,-L*.40,u)*15.5+2.2)})
 M.strand(Array.from({length:17},(_,i)=>{const p=P(i/16,.999);return [p[0]-.004,p[1],p[2]]}),()=>.012,0xd9bf8e,9,5)
 for(const [X,Z,c] of [[.24,.66,0xf6ead0],[.25,.52,0xc9553c],[.15,.60,0x2f7391]]){M.lathe(X,h,Z,[[.036,0],[.040,.012],[.024,.024],[.030,.07],[.024,.115],[.040,.128],[.036,.14]],0xb98350,3,8);M.lathe(X,h,Z,[[.026,.022],[.036,.045],[.036,.095],[.026,.118]],c,9,8)}
 M.at(.16,h+.022,-.86,.5,()=>{for(const s of [-1,1]){M.box(s*.028,0,-.10,.026,.010,.24,0x9fb2cc,0,{ry:s*.16});M.lathe(s*.055,0,.09,[[.026,-.007],[.036,-.007],[.036,.007],[.026,.007]],0x55505a,0,8)}M.ball(0,.006,0,.014,.010,.014,brass,0,6)});M.at(-.12,h+.03,.16,.9,()=>{M.lathe(0,0,0,[[.040,-.020],[.052,-.024],[.054,.024],[.040,.020]],0x8a5a34,9,10,{sz:1.35});M.ball(0,.0,-.066,.026,.014,.022,0x9fb2cc,0,7)});M.ball(.25,h+.028,-.60,.045,.032,.040,0xe8c25a,0,8)
 M.strand([[-.10,h+.05,.12],[-.16,h+.17,.02],[-.22,h+.10,-.08],[-.20,h+.030,-.12]],()=>.0038,0xf6ead0,9,3);M.cyl(-.215,h+.045,-.155,.0045,.002,.11,0xb9c6d6,0,4,{rx:PI/2-.3,ry:.5})})}
const poulie11=(M,x,y,z,s=1,c=0x9a6a3c)=>M.at(x,y,z,0,()=>{M.ball(0,-.02,0,.072,.105,.050,c,3,9);M.lathe(0,-.02,0,[[.040,-.056],[.052,-.052],[.052,.052],[.040,.056]],mixColor(c,0x3a2216,.45),3,9,{rx:PI/2});M.ball(0,-.02,-.054,.018,.018,.012,0x55505a,0,6);M.strand(Array.from({length:11},(_,i)=>{const v=-2.5+5*i/10;return [.083*sin(v),-.02+.118*cos(v),0]}),()=>.011,0xd2b277,9,5);M.strand([[0,.10,0],[.012,.14,0],[0,.20,.012]],()=>.010,0xd2b277,9,5)},{s})
function noeuds11(M,x,y,z){M.at(x,y,z,0,()=>{M.box(0,0,.0,1.16,.60,.03,0x2f4a58,11);for(const s of [-1,1]){M.box(0,s*.305,-.008,1.24,.05,.05,0xb07a45,3);M.box(s*.60,0,-.008,.05,.60,.05,0xb07a45,3)}
 const f=[u=>[.085*sin(u*tau*1.5),.10*cos(u*tau*.75)],u=>[.10*sin(u*tau),.075*sin(u*tau*2)],u=>[(u-.5)*.24+.05*sin(u*tau*2),.075*sin(u*tau*2+.8)],u=>[.075*sin(u*tau*2)*(1-.3*u),.13-.26*u],u=>[.09*cos(u*tau*1.25),.085*sin(u*tau*1.25)-.06*(u>.85?(u-.85)*7:0)],u=>[(u-.5)*.26,.06*sin(u*tau*1.5)*(1-abs(u*2-1))+.02]]
 f.forEach((g,i)=>M.at(-.38+.38*(i%3),i<3?.14:-.14,-.022,0,()=>M.strand(Array.from({length:19},(_,k)=>{const u=k/18,[a,b]=g(u);return [a,b,-.010-.012*(k%4>1?1:0)]}),()=>.0125,[0xe0c48c,0xf2e6c8,0xd2b277][i%3],9,5)))})}
function reserve11(M,dx,genre){
 const {haut:H,fond:Z,d,g,mur:z0,tremie:T9,lampes}=magasin11,sec=M.sec,lots={};M.sec=false;M.at(dx,0,0,0,()=>{
  const de=M.n,sale=genre==='saline',pierre=sale?0xcbb18c:0xc6ad8c,mm=(a,b)=>(a+b)/2,lot=(nom,fn)=>{const i=M.idx.length;fn();lots[nom]=[i,M.idx.length]}
  lot('socle',()=>{
   if(sale)paroi11(M,(u,v)=>[mix(d,g,u),.05,mix(z0-.01,Z,v)],10,10,[0,1,0],0xa08a6c,2,p=>[p[0]*.72,p[2]*.72]);else{craft.face(M,[[d,.032,-.02],[g,.032,-.02],[g,.032,Z],[d,.032,Z]],[0,1,0],0x3a2414,0);for(let i=0;i<17;i++){const a=z0-.01+(Z-z0+.01)*i/17,b=z0-.01+(Z-z0+.01)*(i+1)/17-.012;paroi11(M,(u,v)=>[mix(d,g,u),.05-.006*(i%2),mix(a,b,v)],8,1,[0,1,0],mixColor(0xa8743f,i%3?0x6a4027:0xd9a05c,.10+.08*(i*5%3)),3,p=>[p[0]+i*.7,p[2]])}}
   if(sale){
    for(const v of [-.24,.24])M.box(1.86,.10,4.62+v,1.46,.10,.11,0x6d4428,3);futaille11(M,1.51,.47,4.62,.325,.90);futaille11(M,2.21,.47,4.60,.325,.90,0x99613a);futaille11(M,1.86,1.035,4.62,.315,.88,0xb67d4a);fut11(M,2.94,.05,4.74,1.04)
    const f=u=>[mix(1.10,2.62,u),2.30-.08*sin(PI*u),4.16];for(const u of [0,1]){M.cyl(f(u)[0],2.45,4.16,.008,.008,.32,0xd9bf8e,9,4);M.lathe(f(u)[0],2.585,4.16,[[.016,-.006],[.026,0],[.016,.006]],iron,0,8,{rx:PI/2})}M.strand(Array.from({length:7},(_,i)=>f(i/6)),()=>.010,0xd9bf8e,9,4);for(let i=0;i<6;i++){const [x,y,z]=f((i+.5)/6);M.at(x,y-.27,z,PI/2+.26*sin(i*2.3),()=>poisson9(M,['bar','maquereau','dorade','maquereau','bar'][i%5],{fin:0,long:.50}),{rx:-PI/2})}
    saloir11(M,2.90,2.62);baquet11(M,2.66,1.22);caisse11(M,2.98,.05,.70,.50,.06);sac11(M,3.02,.05,3.86,.92,0xe6dcc2,.4);sac11(M,.92,.05,4.86,1.0,0xd9bf8e,1.1)
   }else{
    for(const x of [1.24,2.66])M.box(x,1.06,4.88,.10,2.02,.52,0x6d4428,3,{skip:'u'});for(let j=0;j<3;j++){M.box(1.95,.40+j*.62,4.88,1.42,.07,.56,0x8a5a34,3,{skip:'b'});for(let i=0;i<4-(j===1?1:0);i++)rouleau11(M,1.44+i*.34+(j===1?.17:0),.435+j*.62+.135,4.86,.135,.56,[0xf2e4c6,0xc9683c,0xe8d2a8,0xf6ead0,0x7f9fb4][(i+j*2)%5])}
    etabliVoile11(M,2.90,2.66);M.at(2.12,.05,2.44,.3,()=>{M.cyl(0,.46,0,.17,.18,.05,0xb07a45,3,11);for(let i=0;i<3;i++){const v=i*tau/3+.5;M.strand([[.09*sin(v),.44,.09*cos(v)],[.17*sin(v),0,.17*cos(v)]],()=>.021,0x7a4e2e,3,6)}})
    glene11(M,2.56,.05,.98,.28,0xd2b277,6,2.2);fut11(M,2.98,.05,4.72,1.0)
   }
   for(const [x,y,z] of lampes)lampe11(M,x,y,z,H-.14)
   escalier11(M)
  })
  lot('nord',()=>{paroi11(M,(u,v)=>[mix(d,g,u),mix(0,H,v),Z],9,6,[0,0,-1],pierre,2,p=>[-p[0],p[1]])
   if(sale){for(const x of [.44,-.24])M.cyl(x,2.18,Z-.08,.020,.026,.18,0x5a3420,3,5,{rx:PI/2});craft.net(M,[-.28,2.16,Z-.10],[.48,2.16,Z-.10],1.36,{cols:8,rows:6,belly:-.09,c:0x5f8f88,sway:.004})}
   else{for(const [x,y,s,c] of [[.62,2.12,1.0,0xd2b277],[.16,2.10,.94,0xbd9a62]])pendue11(M,x,y,Z-.10,s,c);craft.anchor(M,.36,.10,Z-.30,.86,{rx:.17})}})
  lot('est',()=>{paroi11(M,(u,v)=>[g,mix(0,H,v),mix(z0,Z,u)],9,6,[-1,0,0],pierre,2,p=>[p[2],p[1]]);M.at(g,0,2.62,PI/2,()=>{
   if(sale){
    M.box(0,1.60,-.14,1.72,.045,.28,0x8a5a34,3,{skip:'b'});for(const u of [-.70,0,.70]){M.box(u,1.47,-.11,.05,.24,.05,0x6d4428,3,{skip:'b'});M.box(u,1.52,-.13,.045,.05,.20,0x6d4428,3,{rx:.6})}
    for(const [u,r,h,c] of [[-.68,.085,.24,0xb8906a],[-.45,.075,.19,0x8d9aa5],[-.24,.090,.27,0xa77f5c],[.02,.070,.17,0xc9ab84],[.24,.085,.22,0x7f8f9c],[.50,.078,.20,0xb8906a],[.71,.066,.25,0xa77f5c]]){M.lathe(u,1.622,-.15,[[r*.72,0],[r,h*.28],[r*.98,h*.62],[r*.70,h*.86],[r*.78,h]],c,0,11);M.lathe(u,1.622+h,-.15,[[r*.86,-.018],[r*.84,.004],[r*.5,.026],[0,.030]],0xf0e2c4,9,11);M.lathe(u,1.622+h*.9,-.15,[[r*.76,-.008],[r*.82,0],[r*.76,.008]],0xc9553c,9,9)}
    for(const [u,l,g9] of [[-.52,.40,0],[-.22,.34,1],[.16,.42,2],[.48,.36,0]])M.at(u,1.34,-.035,0,()=>{M.cyl(0,.02,0,.010,.012,.07,iron,0,5,{rx:PI/2});M.cyl(0,-l*.30,-.012,.012,.015,l*.55,0x9a6236,3,6);if(g9===0)M.sheet([[-.030,-l*.55,-.014],[.030,-l*.55,-.014],[.034,-l*.86,-.014],[0,-l*1.02,-.014],[-.012,-l*.86,-.014]],0xb9c6d6,0);else if(g9===1){M.lathe(0,-l*.72,-.02,[[.006,-.045],[.052,-.02],[.058,.012]],0x55505a,0,9)}else M.strand(Array.from({length:8},(_,i)=>{const v=PI*1.25*i/7;return [.045-.045*cos(v),-l*.60-.055*sin(v),-.014]}),()=>.0075,0x8a93a8,0,5)})
   }else{
    noeuds11(M,-.02,1.92,-.025);for(const [u,s,c] of [[-.92,1.15,0x9a6a3c],[-.72,.85,0xb58350],[.72,1.0,0x86552e],[.94,1.25,0xa3703f]]){M.cyl(u,2.10,-.06,.014,.017,.14,0x5a3420,3,5,{rx:PI/2});poulie11(M,u,2.09-.20*s,-.075,s,c)}
   }})})
  lot('ouest',()=>paroi11(M,(u,v)=>[d,mix(0,H,v),mix(z0,Z,u)],9,6,[1,0,0],pierre,2,p=>[-p[2],p[1]]))
  lot('haut',()=>{for(const [a,b,c,e,m,n] of [[d,g,z0,T9.z0-.02,9,4],[T9.x+.02,g,T9.z0-.02,Z,7,6]])paroi11(M,(u,v)=>[mix(a,b,u),H,mix(c,e,v)],m,n,[0,-1,0],0x8a5f3c,11,p=>[p[2],p[0]])
   for(const x of [.20,.92,1.67,2.42,3.14])M.box(x,H-.075,mm(z0,Z),.15,.17,Z-z0,0x7a4e2e,3,{skip:'tfb'});for(const x of [-.52,-1.24])M.box(x,H-.075,mm(z0,T9.z0),.15,.17,T9.z0-z0,0x7a4e2e,3,{skip:'tfb'});chevetre11(M);cage11(M)})
  eclairer11(M,de,[...lampes.map(([x,y,z,k])=>[x,y-.02,z-.02,k]),[-1.10,3.75,3.70,1.20],[.60,2.2,4.10,.32]])
 });M.sec=sec;return lots
}
function battant11(M,dx,s,ouvert,c){
 const {demi,R,centre,mur}=magasin11,W=demi-.012,n=5,H=u=>centre+sqrt(max(0,(R+.015)**2-(W-u)**2)),e=.036;M.at(dx+s*(demi-.005),0,mur+.02,s*ouvert,()=>{
  for(let i=0;i<n;i++){const a=i?W*i/n+.004:0,b=i<n-1?W*(i+1)/n-.004:W,k=[.96,1.03,.99,1.05,1][i],P=z=>[[-s*a,.075,z],[-s*b,.075,z],[-s*b,H(b),z],[-s*a,H(a),z]],o=[.72*k,.72*k,k,k];craft.face(M,P(-e),[0,0,-1],c,11,o);craft.face(M,P(e),[0,0,1],c,11,o)}
  for(const [z,f] of [[-e+.012,-1],[e-.012,1]]){const P=[[0,.075,z],[-s*W,.075,z]];for(let i=0;i<=5;i++){const u=W*(1-i/5);P.push([-s*u,H(u)-.006,z])}craft.face(M,P,[0,0,f],mixColor(c,0x0c0806,.62),0)}
  for(const [u,f] of [[0,s],[W,-s]])craft.face(M,[[-s*u,.075,-e],[-s*u,.075,e],[-s*u,H(u),e],[-s*u,H(u),-e]],[f,0,0],mixColor(c,0x1c1210,.22),3);for(let i=0;i<5;i++){const a=W*i/5,b=W*(i+1)/5;craft.face(M,[[-s*a,H(a),-e],[-s*b,H(b),-e],[-s*b,H(b),e],[-s*a,H(a),e]],[0,1,0],mixColor(c,0x1c1210,.22),3)}
  const l=mixColor(c,0x2a1a10,.34);for(const y of [.42,1.72])M.box(-s*W/2,y,e+.022,W-.10,.13,.044,l,3,{skip:'f'});M.box(-s*W/2,1.07,e+.020,.11,1.42,.036,l,3,{rz:s*.66,skip:'f'})
  for(const y of [.42,1.72]){M.box(-s*(W*.44),y,-e-.012,W*.86,.082,.022,iron,0,{skip:'b'});M.ball(-s*W*.90,y,-e-.014,.052,.052,.020,iron,0,7);for(const u of [.14,.44,.72])M.ball(-s*W*u,y,-e-.026,.017,.017,.010,0x55505a,0,4);M.cyl(0,y,-e+.01,.030,.030,.17,iron,0,7)}
  M.lathe(-s*(W-.16),1.06,-e-.024,[[.056,-.011],[.078,0],[.056,.011]],brass,0,12,{rx:PI/2});M.ball(-s*(W-.16),1.145,-e-.03,.034,.034,.030,brass,0,7)})
}
function portail11(M,dx){const {demi,naissance,R,angle,centre,mur}=magasin11;M.at(dx,0,0,0,()=>{M.at(0,centre,0,0,()=>arc8(M,R,.34,-.15,mur,-.002,{n:11,demi:angle,sommier:.36,clef:.075,avance:.035}));montants8(M,demi,0,naissance,-.14,mur,{n:5,l:.34,saut:.10,fade:.66});M.box(0,-.02,(mur-.34)/2+.02,2*demi+.10,.13,mur+.30,0xcdb28c,10,{skip:'bu',fade:.8})})}
const entree11={barre:{x:1.25,y:.86,z:-.205,long:2.40,queue:.50,haut:1.466},chaine:{x:1.088,y:.96,haut:1.92,z:.05,n:27,long:2.36}}
function ferrures11(M,dx,genre){const {demi}=magasin11,{barre:B,chaine:C}=entree11;M.at(dx,0,0,0,()=>{
 if(genre==='saline'){M.box(B.x+.02,B.y,-.158,.20,.36,.030,iron,0,{skip:'b'});for(const y of [-.13,.13])M.ball(B.x+.02,B.y+y,-.176,.018,.018,.012,0x55505a,0,5);for(const s of [-1,1])M.box(B.x+s*.062,B.y,-.215,.018,.17,.11,iron,0,{skip:'b'})
  M.box(-demi-.10,B.y,-.158,.13,.24,.030,iron,0,{skip:'b'});M.box(-demi-.045,B.y-.080,-.205,.17,.030,.10,iron,0);M.box(-demi-.045,B.y-.020,-.262,.17,.12,.018,iron,0);return}
 for(const [s,y] of [[1,C.y],[1,C.haut],[-1,C.y]]){M.box(s*(demi-.012),y+.01,C.z,.03,.17,.13,iron,0);for(const v of [-1,1])M.ball(s*(demi-.030),y+.01+v*.055,C.z,.012,.016,.016,0x55505a,0,5)}
 M.lathe(demi-.045,C.y,C.z,[[.030,-.009],[.043,0],[.030,.009]],0x55505a,0,9,{rz:PI/2});for(const [s,y] of [[1,C.haut],[-1,C.y]])M.strand([[s*(demi-.02),y+.035,C.z],[s*(demi-.055),y+.030,C.z],[s*(demi-.080),y,C.z],[s*(demi-.075),y-.030,C.z],[s*(demi-.050),y-.040,C.z],[s*(demi-.040),y-.020,C.z]],u=>.013-.005*u,0x55505a,0,6)})}
function ecriteau11(M){M.at(0,-.30,0,0,()=>{for(const s of [-1,1])M.strand([[0,.29,0],[s*.10,.20,0],[s*.19,.055,0]],()=>.008,iron,0,5);M.box(0,-.10,0,.54,.29,.035,0xf0dcae,3);for(const v of [-1,1])M.box(0,-.10+v*.145,-.004,.58,.040,.055,0x28506f,3);for(const v of [-1,1])M.box(v*.27,-.10,-.004,.040,.29,.055,0x28506f,3)
 for(const f of [-1,1])M.at(0,-.195,f*.024,f>0?PI:0,()=>{M.box(0,.095,0,.022,.17,.012,0x28406f,0);M.box(0,.142,0,.094,.020,.012,0x28406f,0);M.lathe(0,.198,0,[[.014,-.006],[.026,0],[.014,.006]],0x28406f,0,8,{rx:PI/2});M.lathe(0,.082,0,[[.066,-.006],[.084,-.006],[.084,.006],[.066,.006]],0x28406f,0,9,{rx:PI/2,arc:PI*1.02,from:PI*.49})})})}
function barreMobile11(M){const {long:L,queue:Q}=entree11.barre;M.cyl((Q-L)/2,0,0,.046,.040,L+Q,0xa8743f,3,9,{rz:PI/2});for(const [x,c] of [[-L+.05,0x28506f],[-L*.62,0xf4ead2],[-L*.40,0xf4ead2]])M.lathe(x,0,0,[[.046,-.075],[.048,-.07],[.048,.07],[.046,.075]],c,3,9,{rz:PI/2});M.lathe(-L-.005,0,0,[[0,-.03],[.040,-.022],[.050,.0],[.050,.05]],iron,0,9,{rz:-PI/2})
 M.cyl(0,0,.02,.028,.028,.13,0x55505a,0,8,{rx:PI/2});M.lathe(0,0,0,[[.048,-.05],[.056,-.04],[.056,.04],[.048,.05]],iron,0,9,{rz:PI/2});M.box(Q-.09,0,-.018,.24,.27,.15,0xb9ab93,2,{soft:.2});for(const v of [-.065,.065])M.box(Q-.09+v,0,-.018,.034,.284,.164,iron,0)}
const murs11=(x,w)=>{const p=x+w*.13,a=x-w/2-.1,b=x+w/2+.1,g=p-magasin11.demi,d=p+magasin11.demi,z0=39,z1=44.2,n=42.3;return [[(a+g)/2,(z0+z1)/2,g-a,z1-z0],[(d+b)/2,(z0+z1)/2,b-d,z1-z0],[(g+d)/2,(z0+n)/2,d-g,n-z0]]}
const trappe11=(M,b,z)=>[[1,0,0,.68],[-1,0,0,.68],[0,1,0,.90-b],[0,-1,0,.90+b],[0,0,1,-z+.16],[0,0,-1,z+.12]]
function grenier11(M,b,z,genre){const sec=M.sec;M.sec=false;const de=M.n,w=.70,h=.90,p=1.25,F=(...o)=>craft.face(M,...o),c=0xb98a58;M.at(0,b,z,0,()=>{F([[-w,-h,-.02],[w,-h,-.02],[w,-h,p],[-w,-h,p]],[0,1,0],0xa9713f,11);F([[-w,h,-.02],[w,h,-.02],[w,h,p],[-w,h,p]],[0,-1,0],0x7a5030,11);for(const s of [-1,1])F([[s*w,-h,-.02],[s*w,-h,p],[s*w,h,p],[s*w,h,-.02]],[-s,0,0],c,11);F([[-w,-h,p],[w,-h,p],[w,h,p],[-w,h,p]],[0,0,-1],c,11)
 M.at(-(grenier12.trappe[genre][0]+grenier12.trappe[genre][1])/2,-b,-z,0,()=>garniTrappe12(M,genre))
 eclairer11(M,de,[[.1,.62,.55,.95]],{fond:.34})});M.sec=sec}
function enseigne11(M){
 const W=2.62,H=.64,or=0xe0ac42,sec=M.sec;M.sec=false;for(let j=0;j<3;j++)M.box(0,(j-1)*H/3,.05,W-.04-.05*(j===1?0:1),H/3-.008,.07,[0x23486b,0x28527a,0x2c5a84][j],3);M.box(0,0,.105,W-.12,H-.05,.05,0x4a3020,3)
 for(const s of [-1,1]){M.box(s*W*.30,0,.0,.075,H+.10,.026,iron,0);M.box(s*W*.30,H/2+.045,.13,.075,.026,.28,iron,0);for(const y of [-.23,.23])M.ball(s*W*.30,y,-.018,.018,.018,.012,0x55505a,0,5)}
 const n=112,x=W/2-.03,y=H/2-.02,T9=2*(2*x+2*y),P=u=>{let q=((u%1)+1)%1*T9;if(q<2*x)return [-x+q,y];q-=2*x;if(q<2*y)return [x,y-q];q-=2*y;if(q<2*x)return [x-q,-y];q-=2*x;return [-x,-y+q]};for(const k of [0,PI])M.strand(Array.from({length:n+1},(_,i)=>{const [a,b]=P(i/n),t=i*1.12+k,ox=abs(b)>=y-1e-6;return [a+(ox?0:.013*sin(t)),b+(ox?.013*sin(t):0),.004-.013*cos(t)]}),()=>.0165,k?or:mixColor(or,0x8a5a1c,.35),9,4)
 for(const [j,c,z,y] of [[0,0x2f86ae,.008,-.272],[1,0x5fb4d4,-.008,-.318]])for(let i=0;i<11+j;i++){const x0=(i-5-j*.5)*.222,q=.112,lim=W/2-.07,X=v=>clamp(x0+q*sin(v),-lim,lim),V8=k=>-PI/2+PI*k/8;M.sheet([[X(PI/2),max(y,-H/2+.03),z],[X(-PI/2),max(y,-H/2+.03),z],...Array.from({length:7},(_,k)=>[X(V8(k+1)),y+q*cos(V8(k+1)),z])],c,0,{single:true})
  M.strand(Array.from({length:9},(_,k)=>[X(V8(k)),y+(q-.006)*cos(V8(k)),z-.006]),()=>.0095,0xf2fafd,0,4)}
 M.at(0,-.13,-.012,0,()=>{M.cyl(0,.15,0,.017,.021,.34,or,0,7);M.lathe(0,.352,0,[[.024,-.010],[.038,0],[.024,.010]],or,0,10,{rx:PI/2});M.cyl(0,.255,0,.014,.014,.22,or,0,6,{rz:PI/2});for(const s of [-1,1])M.ball(s*.115,.255,0,.021,.021,.021,or,0,6);M.strand(Array.from({length:9},(_,i)=>{const v=-1.22+2.44*i/8;return [.165*sin(v),.125-.150*cos(v),0]}),u=>.020-.007*abs(u*2-1),or,0,6);for(const s of [-1,1])M.sheet([[s*.118,.042,-.012],[s*.196,.128,0],[s*.166,.036,-.012]],or,0)
  M.strand(Array.from({length:15},(_,i)=>{const u=i/14;return [.036*sin(u*15),.02+.30*u,-.024-.014*cos(u*15)]}),()=>.0078,0xe9dcc0,9,4)})
 M.sec=sec
}
const poissonsEnseigne11=M=>{for(const s of [-1,1])M.at(s*.72,.075,-.050,s*PI/2,()=>poisson9(M,s>0?'rouget':'bar',{fin:1,long:.80}),{rx:-.06})}
function litDeGlace11(M,X,z0,z1,y,graine){
 const r=dice(graine),nu=32,nv=15,G=[];for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++){const b=min(i,nu-i,j,nv-j);G.push([mix(-X,X,(i+(b?r(-.34,.34):0))/nu),y+(b?r(.002,.022)+.005*min(b,2):0),mix(z0,z1,(j+(b?r(-.34,.34):0))/nv)])}
 const eclat=(a,b,c)=>{const u=[0,1,2].map(i=>b[i]-a[i]),v=[0,1,2].map(i=>c[i]-a[i]),N=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]],l=hypot(...N)||1;if(N[1]<0)return eclat(a,c,b);M.color(mixColor(0xffffff,[0xa8d4ea,0xc9e6f4,0x8fc4e0][floor(r(3))],r(.05,.55)));const f=M.n,g=r()<.11?-.42:-.10;for(const p of [a,b,c])M.vert(...p,N[0]/l,N[1]/l,N[2]/l,0,0,0,0,g);M.tri(f,f+1,f+2)}
 for(let j=0;j<nv;j++)for(let i=0;i<nu;i++){const a=j*(nu+1)+i,b=a+nu+1;if((i+j)%2){eclat(G[a],G[b],G[a+1]);eclat(G[a+1],G[b],G[b+1])}else{eclat(G[a],G[b],G[b+1]);eclat(G[a],G[b+1],G[a+1])}}
 for(let i=0;i<58;i++){const devant=i<24,s=r(.030,.056),x=r(-X+.06,X-.06),z=devant?r(z0+.03,z0+.16):r(z0+.1,z1-.05);M.box(x,y+.024+(devant?.010:0),z,s*r(.9,1.4),s*r(.7,1.1),s*r(.9,1.3),mixColor(0xf6fcff,[0x9fd0ea,0xbfe2f4,0xffffff][i%3],r(.2,.7)),0,{ry:r(6),rx:r(-.6,.6),rz:r(-.6,.6),soft:0,taper:r(.05,.25),glow:-.16,skip:'u'})}
}
//@@ greniers.js
'use strict'
const grenier12={av:.20,sol:2.976,genou:4.95,faite:7.02,mi:.72,bas:3.796,haut:5.596,trappe:{saline:[.10,1.46],voiles:[.126,1.486]},lampes:[[1.78,5.40,3.90,1.35],[-.62,5.40,1.35,1.0]],fermes:[1.35,3.90],entrait:5.70,hamac:{x0:1.14,x1:3.22,y:4.40,z:3.90,l:.82},lunette:[.78,4.34,.12],coffre:[1.95,4.52],chat:[1.13,.02]}
{const G=grenier12,m=magasin11;G.dx=(m.g-m.d)/2;G.pente=atan2(G.faite-G.genou,G.dx);G.toit=x=>G.faite-(G.faite-G.genou)*min(1,abs(x-G.mi)/G.dx)}
function murPerce12(M,z,x0,x1,bas,haut,trous,f,c,layer,{pas=.55,coupes=[],k=()=>1}={}){
 const X=new Set([x0,x1,...coupes]),n=Math.ceil((x1-x0)/pas),e=1e-4;for(let i=1;i<n;i++)X.add(mix(x0,x1,i/n));for(const t of trous)for(let i=0;i<=(t.n||1);i++)X.add(mix(t.x0,t.x1,i/(t.n||1)))
 const L=[...X].filter(x=>x>=x0-e&&x<=x1+e).sort((a,b)=>a-b);M.color(c)
 for(let i=0;i<L.length-1;i++){const a=L[i],b=L[i+1],m=(a+b)/2;if(b-a<.004)continue;let y=()=>bas;const T9=trous.filter(t=>m>t.x0&&m<t.x1).sort((p,q)=>p.y0(m)-q.y0(m))
  for(const [lo,hi] of [...T9.map(t=>{const p=[y,t.y0];y=t.y1;return p}),[y,haut]]){const la=lo(a),lb=lo(b),ha=hi(a),hb=hi(b),h=max(ha-la,hb-lb);if(h<.006)continue;const q=max(1,Math.ceil(h/pas))
   for(let j=0;j<q;j++){const o=M.n;for(const [x,y9] of [[a,mix(la,ha,j/q)],[b,mix(lb,hb,j/q)],[b,mix(lb,hb,(j+1)/q)],[a,mix(la,ha,(j+1)/q)]])M.vert(x,y9,z,0,0,f,x*f,y9,layer,0,0,k(x,y9));f>0?M.quad(o,o+1,o+2,o+3):M.quad(o,o+3,o+2,o+1)}}}
}
function devant12(M,{genre,porte,pierre}){const m=magasin11,{demi,R,centre,mur:z0,haut:H,d,g}=m,de=M.n
 portail11(M,0);battant11(M,0,1,2.95,porte);battant11(M,0,-1,2.18,porte)
 murPerce12(M,z0,d,g,0,()=>H,[{x0:-demi,x1:demi,y0:()=>0,y1:x=>centre+sqrt(max(0,R*R-x*x)),n:14},{x0:2.30,x1:3.10,y0:()=>1.42,y1:()=>2.28}],1,pierre,2)
 for(const [a,b,N] of [[[2.30,1.42],[2.30,2.28],[1,0,0]],[[3.10,1.42],[3.10,2.28],[-1,0,0]],[[2.30,1.42],[3.10,1.42],[0,1,0]],[[2.30,2.28],[3.10,2.28],[0,-1,0]]])craft.face(M,[[...a,.12],[...b,.12],[...b,z0],[...a,z0]],N,0xd2bd98,10,[.8,.8,1,1])
 M.box(2.70,1.40,z0+.03,.96,.05,.14,0xcdb28c,10,{soft:.2});for(const x of [2.566,2.833])M.box(x,1.85,.20,.035,.86,.045,0x5a3626,3,{skip:'tu'});M.box(2.70,1.90,.20,.80,.035,.045,0x5a3626,3,{skip:'lr'})
 eclairer11(M,de,m.lampes.map(([x,y,z,k])=>[x,y-.02,z-.02,k]))}
const chaperon12=(M,cote,z0,z1,y)=>{const {d,g}=magasin11,mi=(d+g)/2,c=0x6b4630;cote==='nord'?M.box(mi,y+.03,z1+.11,g-d+.46,.10,.28,c,3):cote==='sud'?M.box(mi,y+.03,z0-.11,g-d+.46,.10,.28,c,3):M.box(cote==='est'?g+.11:d-.11,y+.03,(z0+z1)/2,.28,.10,z1-z0,c,3,{skip:'fb'})}
const dalle12=M=>{const {d,g,mur,fond}=magasin11;M.box((d+g)/2,-.17,(mur+fond)/2,g-d+.5,.34,fond-mur+.5,0x3a2620,11)}
function lunette12(M,x,y,z,{pied=.50,ry=0,rx=0}={}){M.at(x,y,z,0,()=>{M.cyl(0,-pied/2-.06,0,.019,.026,pied-.12,iron,0,8);M.lathe(0,-pied,0,[[.075,0],[.070,.018],[.030,.034],[.026,.06]],iron,0,11);M.strand(Array.from({length:9},(_,i)=>{const v=-PI/2+PI*i/8;return [.082*sin(v),-.015-.082*cos(v),0]}),()=>.013,iron,0,6)
 M.at(0,.0,0,ry,()=>{const T9=(z0,z1,a,b,c,l=0,n=14)=>M.lathe(0,0,0,[[a,z0],[b,z1]],c,l,n,{rx:PI/2}),V9=(z9,r,e=.018)=>M.lathe(0,0,0,[[r-.003,z9-e],[r+.007,z9-e*.6],[r+.007,z9+e*.6],[r-.003,z9+e]],brass,0,14,{rx:PI/2})
  T9(-.60,.02,.064,.057,0x5a2f20,9);T9(.02,.30,.046,.046,brass);T9(.30,.54,.037,.037,brass);T9(.54,.60,.040,.052,0x2a2430);M.lathe(0,0,0,[[.052,.60],[.022,.606],[.018,.585]],0x2a2430,0,14,{rx:PI/2});for(const [q,r,e] of [[-.585,.064,.026],[-.30,.061,.012],[.01,.057,.022],[.29,.046,.016]])V9(q,r,e)
  M.at(0,0,-.588,0,()=>M.disc(0,0,0,.054,0x9fd0ea,0,14,1,{glow:-.18}),{rx:-PI/2});for(const s of [-1,1])M.cyl(s*.074,0,0,.016,.016,.030,brass,0,8,{rz:PI/2})},{rx})})}
function* coque12(genre){
 const G=grenier12,{d,g,fond:Z,haut:H,tremie:T9,escalier:{fin}}=magasin11,{av,sol:F,genou:K,faite:Y,mi,pente:A,dx,toit}=G,sale=genre==='saline',S={},de=k=>S[k]??=new Mason(),mur=sale?0xe6cfa2:0xd8bda6,peau=sale?1:7,bois=0x7a4e2e,vieux=0x6b4630,[h0,h1]=G.trappe[genre],mm=(a,b)=>(a+b)/2,L9=dx/cos(A)
 {const M=de('socle'),n=18,w=(g-d)/n,z9=T9.z0-.15;craft.face(M,[[d,F-.010,av],[g,F-.010,av],[g,F-.010,z9],[d,F-.010,z9]],[0,1,0],0x2a1a10,0);craft.face(M,[[T9.x+.11,F-.010,z9],[g,F-.010,z9],[g,F-.010,Z],[T9.x+.11,F-.010,Z]],[0,1,0],0x2a1a10,0)
  const bord=T9.x+.11,X=[];for(let i=0;i<=n;i++){const x=d+w*i;X.push(x);if(x<bord&&x+w>bord)X.push(bord)}
  for(let i=0;i<X.length-1;i++){const a=X[i],b=X[i+1]-.010,c=mixColor(0xa8743f,i%3?0x6a4027:0xd9a05c,.10+.08*(i*5%3));for(const [p,q] of a<bord-.001?[[av-.02,z9],[fin-.02,Z]]:[[av-.02,Z]])paroi11(M,(u,v)=>[mix(a,b,u),F-.004*(i%2),mix(p,q,v)],1,max(2,Math.round((q-p)/.5)),[0,1,0],c,3,p=>[p[2]+i*.7,p[0]])}
  for(const [x,z,w9,l] of [[mm(d,g),av-.06,g-d+.24,.12],[mm(d,g),Z+.06,g-d+.24,.12],[g+.06,mm(av,Z),.12,Z-av+.24],[d-.06,mm(av,Z),.12,Z-av+.24]])M.box(x,mm(H,F),z,w9,F-H+.01,l,vieux,3)
  const zg=T9.z0-.09,rail=(x0,z0,x1,z1)=>{const l=hypot(x1-x0,z1-z0),lx=abs(x1-x0)>.01,n9=Math.round(l/.19);M.box(mm(x0,x1),F+.90,mm(z0,z1),lx?l+.05:.075,.055,lx?.075:l+.05,0xbb8448,3);M.box(mm(x0,x1),F+.10,mm(z0,z1),lx?l:.05,.045,lx?.05:l,0x86552e,3);for(let i=1;i<n9;i++)M.lathe(mix(x0,x1,i/n9),F+.10,mix(z0,z1,i/n9),[[.022,0],[.013,.05],[.026,.20],[.018,.42],[.012,.60],[.022,.70],[.022,.79]],i%2?0xd3a266:0xc99658,3,6)}
  const pot=(x,z)=>{M.box(x,F+.47,z,.115,.98,.115,0x86552e,3,{skip:'u'});M.box(x,F+.97,z,.150,.035,.150,0xa06c3c,3);M.lathe(x,F+.985,z,[[.030,0],[.062,.045],[.066,.080],[.046,.120],[0,.140]],0xbb8448,3,9)};rail(-.44,zg+.03,-.44,fin-.10);rail(d+.03,zg,-.50,zg);pot(-.44,zg);pot(-.44,fin-.06)
  chevetre11(M);for(const [x,y,z] of G.lampes)lampe11(M,x,y,z,G.entrait-.10)}
 yield
 const pans=(M,z,f)=>{for(const s of [-1,1]){M.box(mi+s*dx/2,mm(K,Y)-.07,z+f*.05,L9,.17,.13,bois,3,{rz:-s*A});M.box(mi+s*dx/2,mm(K,Y)+.05,z-f*.11,L9+.14,.10,.30,vieux,3,{rz:-s*A})}M.box(mi,mm(G.entrait,Y)-.06,z+f*.045,.15,Y-G.entrait-.10,.10,bois,3,{skip:'tu'});M.box(mi,G.entrait,z+f*.05,2*dx*(Y-G.entrait)/(Y-K)+.02,.17,.13,bois,3,{skip:'lr'})}
 {const M=de('nord');murPerce12(M,Z,d,g,H-.05,toit,[],-1,mur,peau,{coupes:[mi]});pans(M,Z,-1);for(const x of [d+.08,-.62,2.02,g-.08])M.box(x,mm(F,G.entrait),Z-.05,.15,min(G.entrait,toit(x)-.06)-F,.12,bois,3,{skip:'btu'});M.box(mi,F+.09,Z-.05,g-d,.18,.12,vieux,3,{skip:'blr'});for(const [x,s] of [[-1.20,1],[2.66,-1]])M.box(x,4.0,Z-.045,.11,2.0,.09,bois,3,{rz:s*.42,skip:'btu'})}
 {const M=de('sud'),w=h1-h0,x=mm(h0,h1),e=sale?-.20:-.02;murPerce12(M,av,d,g,H-.05,toit,[{x0:h0,x1:h1,y0:()=>G.bas,y1:()=>G.haut}],1,mur,peau,{coupes:[mi]});pans(M,av,1);for(const q of [d+.08,h0-.075,h1+.075,g-.08])M.box(q,mm(F,G.entrait),av+.05,.15,min(G.entrait,toit(q)-.06)-F,.12,bois,3,{skip:'ftu'});M.box(mi,F+.09,av+.05,g-d,.18,.12,vieux,3,{skip:'flr'});
  for(const s of [-1,1])craft.face(M,[[s>0?h1:h0,G.bas,e],[s>0?h1:h0,G.bas,av],[s>0?h1:h0,G.haut,av],[s>0?h1:h0,G.haut,e]],[-s,0,0],0xb98a58,11,[.8,1,1,.8]);craft.face(M,[[h0,G.haut,e],[h1,G.haut,e],[h1,G.haut,av],[h0,G.haut,av]],[0,-1,0],0x8a5f3c,11);M.box(x,G.bas-.035,mm(e,av)+.07,w+.10,.07,av-e+.14,0xa9713f,3);for(const s of [-1,1])M.box(x+s*(w/2-.12),G.bas-.17,av+.10,.08,.22,.12,bois,3,{rx:-.35,skip:'f'})
  for(const s of [-1,1]){const u=x+s*(w/2+.15+.33);if(s<0?u-.33<d+.2:u+.33>g-.2)continue;M.box(u,mm(G.bas,G.haut),av+.045,.64,G.haut-G.bas-.02,.040,0x8f5c30,11,{skip:'f'});for(const y of [G.bas+.30,G.haut-.30]){M.box(u,y,av+.080,.58,.09,.030,0x6f4524,3,{skip:'f'});M.box(u-s*.10,y,av+.100,.44,.045,.012,iron,0,{skip:'f'})}}
  garniTrappe12(M,genre,false)}
 yield
 for(const [k,x,s] of [['est',g,-1],['ouest',d,1]]){const M=de(k);paroi11(M,(u,v)=>[x,mix(H-.05,K,v),mix(av,Z,u)],9,4,[s,0,0],mur,sale?1:11,p=>sale?[-s*p[2],p[1]]:[p[1],p[2]]);for(let i=0;i<=4;i++)M.box(x+s*.05,mm(F,K),mix(av+.07,Z-.07,i/4),.12,K-F,.15,bois,3,{skip:s>0?'ltu':'rtu'});M.box(x+s*.05,K-.08,mm(av,Z),.15,.17,Z-av,bois,3);M.box(x+s*.05,F+.08,mm(av,Z),.12,.16,Z-av,vieux,3,{skip:'fb'});M.box(x-s*.12,K+.02,mm(av,Z),.28,.10,Z-av+.4,vieux,3)}
 yield
 for(const s of [-1,1]){const M=de('toit'+s),z0=av-.30,z1=Z+.30,P=(u,z)=>[mi+s*dx*(1-u),mix(K,Y,u),z];paroi11(M,(u,v)=>P(u,mix(z0,z1,v)),6,6,[-s*sin(A),-cos(A),0],0x7a5030,11,p=>[p[2],hypot(p[0],p[1])]);for(let i=0;i<=8;i++)M.box(mi+s*dx/2,mm(K,Y)-.075,mix(av+.1,Z-.1,i/8),L9,.12,.10,bois,3,{rz:-s*A,skip:'t'});M.box(mi+s*dx/2,mm(K,Y)-.19,mm(av,Z),.17,.17,Z-av,vieux,3,{rz:-s*A});if(s>0)M.box(mi,Y-.12,mm(av,Z),.17,.20,Z-av,vieux,3)}
 G.fermes.forEach((z,i)=>{const M=de('ferme'+i),l=2*dx*(Y-G.entrait)/(Y-K)+.16;M.box(mi,G.entrait,z,l,.20,.17,bois,3);M.box(mi,mm(G.entrait,Y)+.02,z,.15,Y-G.entrait-.16,.14,bois,3,{skip:'tu'});for(const s of [-1,1]){M.box(mi+s*dx/2,mm(K,Y)-.13,z,L9-.10,.16,.14,bois,3,{rz:-s*A});M.box(mi+s*.44,G.entrait+.52,z,.10,1.05,.10,bois,3,{rz:-s*.78})}for(const s of [-1,1])M.ball(mi+s*l*.30,G.entrait,z-.09,.020,.020,.012,iron,0,5)})
 yield;yield* (sale?filets12:voiles12)(de,G);yield
 const lampes=[...G.lampes.map(([x,y,z,k])=>[x,y-.03,z,k]),[mm(h0,h1),4.75,.85,.55],[-1.2,2.0,3.2,.35]];for(const k in S){const [x,y,z]=S[k].place12||[0,0,0];eclairer11(S[k],0,lampes.map(([a,b,c,f])=>[a-x,b-y,c-z,f]),{fond:.36});yield}
 return S
}
function garniTrappe12(M,genre,chat=true){const G=grenier12;if(genre==='saline'){const [x,y,z]=G.lunette;lunette12(M,x,y,z,{ry:.16,rx:.05});sac11(M,1.28,G.bas,.02,.66,0xd9bf8e,.3);sac11(M,.27,G.bas,.05,.60,0xc9a878,1.1);return}
 const [x,z]=G.chat;sac11(M,.29,G.bas,.04,.66,0xd9bf8e,.3);M.box(x,G.bas+.030,z+.02,.54,.06,.34,0x7f9fb4,9,{soft:.3});M.box(x+.01,G.bas+.075,z+.02,.48,.04,.30,0xf2e4c6,9,{soft:.3});if(chat)chatDort11(M,x,G.bas+.095,z,2.5,1.0,0xd98a45)}
function* filets12(de,G){
 const M=de('socle'),{sol:F}=G,{d,g,fond:Z}=magasin11
 {const E=de('est');for(const z of [.75,1.75,2.75])E.cyl(g-.08,4.66,z,.018,.024,.20,0x5a3420,3,5,{rz:PI/2});E.at(g-.17,0,1.75,PI/2,()=>craft.net(E,[-1.05,4.62,0],[1.05,4.62,0],1.45,{cols:11,rows:7,belly:-.12,c:0x5f8f88,sway:.004}))}
 {const N=de('nord');N.at(1.30,0,Z-.15,0,()=>craft.net(N,[-.72,5.02,0],[.72,5.02,0],1.30,{cols:9,rows:6,belly:-.10,c:0xa8795a,sway:.004}));for(const x of [.56,2.04])N.cyl(x,5.06,Z-.09,.018,.024,.18,0x5a3420,3,5,{rx:PI/2});for(const [x,k,c] of [[-.18,.10,0x2f7391],[.10,.05,0xc5452f]])N.at(x,F,Z-.36,0,()=>craft.oar(N,0,0,0,{c}),{rx:.13,rz:-k,s:.86})}
 yield
 M.at(2.68,F,.98,0,()=>{M.ball(0,.02,0,.50,.27,.46,0x5f8f88,9,13,{cap:PI/2,bump:.15});M.ball(.10,.14,.08,.32,.24,.30,0x6f9f96,9,11,{cap:PI/2,bump:.20});for(let k=0;k<3;k++)M.strand(Array.from({length:11},(_,i)=>{const v=tau*i/10+k*.8,q=.30+.09*k;return [q*sin(v)*1.05,.26-.085*k+.025*sin(v*3+k),q*cos(v)]}),()=>.014,0xd2b277,9,5);for(let i=0;i<9;i++){const v=i*2.4,q=.20+.030*i;M.ball(q*sin(v),.30-.024*i,q*cos(v),.052,.045,.052,i%3?0xb98a58:i%2?0xf4ead2:0xc5452f,0,8)}})
 for(const [x,y,z,r] of [[2.86,0,4.84,.1],[2.24,0,4.86,-.12],[2.55,.36,4.86,.06]])craft.trap(M,x,F+.02+y,z,r,1.0);caisse11(M,-.18,F,.62,.42,.2);M.at(.24,F,.50,.4,()=>{M.lathe(0,0,0,[[.15,0],[.19,.24]],0xa8703f,3,10);M.disc(0,.19,0,.175,0x5a3420,3,10);for(const y of [.05,.18])M.lathe(0,y,0,[[.158+y*.14,-.014],[.172+y*.14,0],[.158+y*.14,.014]],iron,0,10);for(let i=0;i<7;i++){const v=i*2.4;M.ball(.022*i*sin(v),.225,.022*i*cos(v),.045,.040,.045,i%3?0xb98a58:0xc5452f,0,7)}})
 yield
 M.at(-1.20,F,.90,0,()=>{for(const s of [-1,1]){for(const q of [-1,1])M.box(s*.42,.36,q*.17,.09,.80,.09,0x6b4630,3,{rx:q*.36,skip:'u'});M.box(s*.42,.05,0,.12,.10,.74,0x7a4e2e,3,{skip:'u'});M.cyl(s*.52,.70,0,.024,.024,.16,iron,0,7,{rz:PI/2});M.box(s*.60,.70+s*.12,0,.030,.28,.045,iron,0);M.cyl(s*.68,.70+s*.24,0,.026,.026,.18,0xb98350,3,7,{rz:PI/2})}
  M.cyl(0,.70,0,.105,.105,.80,0x8a5a34,3,12,{rz:PI/2});cordage11(M,Array.from({length:73},(_,i)=>{const v=tau*i/12;return [-.26+.52*i/72,.70+.128*cos(v),-.128*sin(v)]}),.036,0xd2b277,4,4)})
 {const f=de('ferme0');poulie11(f,-.98,G.entrait-.20,1.35,1.3);M.strand([[-.96,F+.83,.90],[-.98,F+1.6,1.12],[-.98,G.entrait-.32,1.35]],()=>.015,0xd2b277,9,5)}
 {const P=u=>[2.52+.10*sin(PI*u),5.30-.36*4*u*(1-u),mix(1.35,3.90,u)];M.strand(Array.from({length:15},(_,i)=>P(i/14)),()=>.008,0xd2b277,9,4);for(let i=1;i<14;i++){const p=P(i/14);M.ball(p[0],p[1]-.01,p[2],.050,.046,.056,i%4===2?0xc5452f:i%4===0?0xf4ead2:0xb98a58,0,7)}}
 yield
 {const B=G.hamac,H=de('hamac'),X=(B.x1-B.x0)/2,l=B.l,y9=-.86,P=(u,v)=>{const s=2*v-1,e=2*u-1;return [l*s,y9*(1-s*s)-.02-.13*(1-e*e)*(1-s**4),e*.45*(1-.80*s**6)]};H.place12=[(B.x0+B.x1)/2,B.y,B.z]
  nappe11(H,P,1,16,0xf4e8cc,9,{deux:true,bandes:9,c2:0x2f7391,uv:(u,v)=>[u*.9,v*2.2]});for(const e of [0,1])H.strand(Array.from({length:17},(_,i)=>P(e,i/16)),()=>.014,0xd2b277,9,5);for(const s of [-1,1]){for(let i=0;i<6;i++)H.strand([[s*X,0,0],P(i/5,s>0?.995:.005)],()=>.007,0xd2b277,9,4);H.lathe(s*X,0,0,[[.026,-.008],[.038,0],[.026,.008]],iron,0,9,{rx:PI/2})}
  H.at(.56,-.44,0,0,()=>H.box(0,0,0,.30,.11,.36,0xc9402c,9,{soft:.34}),{rz:.78});const E=de('est');E.strand([[g+.02,B.y,B.z],[g-.05,B.y+.03,B.z],[g-.09,B.y,B.z],[g-.06,B.y-.03,B.z]],()=>.012,iron,0,6);
  cordage11(M,souple11([[B.x0-.22,G.entrait+.13,B.z],[B.x0-.20,G.entrait-.12,B.z],[B.x0-.09,B.y+.46,B.z],[B.x0+.005,B.y+.02,B.z]],14),.030,0xd2b277,7,4);for(const s of [-1,1])M.lathe(B.x0-.21,G.entrait+s*.035,B.z,[[.118,-.022],[.135,0],[.118,.022]],0xd2b277,9,9,{sx:1.0,sz:.86})}
}
function* voiles12(de,G){
 const M=de('socle'),{sol:F}=G,{d,g,fond:Z}=magasin11
 {const x=2.74,z0=.62,z1=3.42;M.cyl(x,5.05,(z0+z1)/2,.045,.045,z1-z0+.36,0x9a6a3c,3,9,{rx:PI/2});for(let i=0;i<=8;i++){const z=mix(z0+.05,z1-.05,i/8);M.lathe(x,5.03,z,[[.050,-.007],[.062,0],[.050,.007]],0xd2b277,9,8,{rx:PI/2})}for(const z of [z0+.2,z1-.2])M.strand([[x,5.09,z],[x+.02,5.38,z]],()=>.012,0xd2b277,9,5)
  nappe11(M,(u,v)=>{const z=mix(z0,z1,u),y=mix(4.98,F+.10,v),p=.075*sin(u*31)*(.25+.75*v)+.03*sin(u*13+v*3);return [x-.05*v-p-.10*v*v,y+.05*v*sin(u*31+1),z]},5,11,0xf2e4c6,9,{deux:true,bandes:7,c2:0xb23a2c,uv:(u,v)=>[u*2.8,v*2],sway:.012,k:(u,v)=>.88+.12*cos(u*31)})}
 yield
 {const N=de('nord'),A=[-.36,3.52,Z-.13],B=[2.92,3.36,Z-.13],C=[1.02,6.10,Z-.13],P=(u,v)=>[mix(mix(B[0],A[0],u),C[0],v),mix(mix(B[1],A[1],u),C[1],v)-.05*sin(PI*u)*(1-v),A[2]-.09*sin(PI*u)*sin(PI*min(.98,v*.9+.05))];nappe11(N,P,2,10,0xc98a3c,9,{bandes:6,c2:0xd9a050,uv:(u,v,p)=>[p[0],p[1]]})
  for(const [p,q] of [[A,C],[B,C],[A,B]])N.strand(Array.from({length:9},(_,i)=>[mix(p[0],q[0],i/8),mix(p[1],q[1],i/8)-(p===A&&q===B?.05*sin(PI*i/8):0),Z-.15]),()=>.014,0xe9dcc0,9,5);for(const p of [A,B,C])N.lathe(p[0],p[1],Z-.16,[[.024,-.006],[.036,0],[.024,.006]],brass,0,9,{rx:PI/2})}
 {const P=u=>[mix(-.70,-1.06,u),5.52-.20*4*u*(1-u),mix(3.82,.32,u)];M.strand(Array.from({length:13},(_,i)=>P(i/12)),()=>.007,0xe9dcc0,9,4);const T9=[[0xc52323,0xf6ead0],[0x2f7391,0xf6c244],[0xf6ead0,0x2f7391],[0xf6c244,0xc52323],[0x3f7d5a,0xf6ead0],[0xf6ead0,0xc52323],[0x2f7391,0xf6ead0]];T9.forEach(([a,b],i)=>{const u=(i+.62)/7.3,p=P(u),q=P(u+.082),h=.34,y=(k,v)=>[mix(p[0],q[0],k)+.02*sin(v*4+i),mix(p[1],q[1],k)-.01-h*v,mix(p[2],q[2],k)+.03*v*sin(i*2.1),.016*v];
   if(i%3===0)M.sheet([y(0,0),y(1,0),y(.5,1)],a,9);else if(i%3===1){M.sheet([y(0,0),y(1,0),y(1,.5),y(0,.5)],a,9);M.sheet([y(0,.5),y(1,.5),y(1,1),y(0,1)],b,9)}else{M.sheet([y(0,0),y(.34,0),y(.34,1),y(0,1)],a,9);M.sheet([y(.34,0),y(.67,0),y(.67,1),y(.34,1)],b,9);M.sheet([y(.67,0),y(1,0),y(1,1),y(.67,1)],a,9)}})}
 yield
 {const P=(u,v)=>[mix(-.12,2.10,v)+.03*sin(u*17),F+.012+.006*sin(u*23)*sin(v*19)+.010*(1-ease(clamp(min(u,1-u,v,1-v)*14))),mix(.98,3.16,u)+.04*sin(v*11)];nappe11(M,P,3,9,0xf4e8cc,9,{bandes:7,c2:0xe6d2a4,uv:(u,v,p)=>[p[0],p[2]]});M.strand(Array.from({length:9},(_,i)=>{const u=i/8;return [mix(.10,1.86,u),F+.026,mix(1.22,2.90,u)+.10*sin(u*3)]}),()=>.0055,0xc5452f,0,3);M.box(1.10,F+.034,2.62,1.30,.016,.075,0xd9a86a,3,{ry:.22});M.at(.34,F+.032,1.46,.9,()=>{for(const s of [-1,1]){M.box(s*.036,0,-.13,.034,.012,.30,0x9fb2cc,0,{ry:s*.15});M.lathe(s*.066,0,.11,[[.032,-.008],[.044,-.008],[.044,.008],[.032,.008]],0x55505a,0,9)}M.ball(0,.008,0,.017,.012,.017,brass,0,6)})}
 M.at(2.70,F,4.52,0,()=>{for(const [i,c,r] of [[0,0xf2e4c6,.03],[1,0xc9683c,-.05],[2,0xe8d2a8,.06],[3,0x7f9fb4,-.02],[4,0xf6ead0,.08]])M.box(.01*i,.075+i*.135,0,.80-.03*i,.135,.62-.02*i,c,9,{ry:r,soft:.30})});for(const [x,r,c] of [[-.02,.05,0xf2e4c6],[.10,.052,0xb23a2c],[.03,.045,0x7f9fb4]])M.at(-.14+x*1.4,F,.58+r,x*9,()=>M.cyl(0,.60,0,r,r,1.10,c,9,9),{rx:.05,rz:-x*.8});fut11(M,-.12,F,.60,.74)
 for(const [x,r,c] of [[-.46,.055,0x9a6a3c],[-.62,.045,0xb58350]])de('toit-1').cyl(x,G.entrait+.10+r,2.62,r*.8,r,3.9,c,3,8,{rx:PI/2})
 yield
 {const [x,z]=G.coffre;M.at(x,F,z,0,()=>coffre12(M));const C=de('couvercle');C.place12=[x,F+.46,z+.25];couvercle12(C)}
 {const C=de('chat'),[x,z]=G.chat;C.place12=[x,G.bas+.095,z];chatDort11(C,0,0,0,2.5,1.0,0xd98a45)}
}
function coffre12(M){const w=.94,p=.52,h=.46,c=0x2f5f7a;for(const [x,z,W9,D9,s] of [[0,-p/2+.02,w,.04,''],[0,p/2-.02,w,.04,''],[-w/2+.02,0,.04,p-.08,'fb'],[w/2-.02,0,.04,p-.08,'fb']])M.box(x,h/2+.02,z,W9,h-.04,D9,c,11,{skip:s});M.box(0,.05,0,w-.04,.04,p-.04,0x4a2e20,3);for(const s of [-1,1]){M.box(s*.33,h/2+.02,-p/2-.006,.055,h-.04,.014,iron,0,{skip:'b'});M.box(s*w/2+s*.006,h*.60,0,.014,.05,.20,iron,0);M.strand(Array.from({length:7},(_,i)=>{const v=PI*i/6;return [s*(w/2+.02+.03*sin(v)),h*.60-.03*sin(v),.09*cos(v)]}),()=>.011,0xd2b277,9,5);for(const q of [-1,1])M.box(s*(w/2-.03),.025,q*(p/2-.05),.09,.05,.09,0x4a2e20,3)}
 M.box(0,h-.075,-p/2-.012,.12,.13,.020,brass,0);M.box(0,h-.090,-p/2-.024,.020,.045,.010,0x2a2430,0);for(let i=0;i<8;i++){const v=i*PI/4,r=i%2?.060:.105,q=[sin(v)*r,.20+cos(v)*r],n=[sin(v+PI/2)*.017,cos(v+PI/2)*.017];M.sheet([[n[0],.20+n[1],-p/2-.004],[q[0],q[1],-p/2-.004],[-n[0],.20-n[1],-p/2-.004]],i%2?0xf0dcae:0xe0ac42,0)}
 M.box(0,.30,0,w-.10,.05,p-.10,0x5a3626,3);M.box(-.24,.355,.04,.36,.085,.34,0x28406f,9,{soft:.3});M.box(-.24,.405,.04,.30,.03,.26,0x34507f,9,{soft:.3});for(let i=0;i<3;i++)M.ball(-.24,.424,-.04+i*.07,.013,.008,.013,brass,0,6)
 M.at(.03,.35,-.09,0,()=>{M.lathe(0,0,0,[[.070,-.025],[.076,-.015],[.076,.020],[.068,.026]],brass,0,14);M.disc(0,.021,0,.066,0xf6f0de,0,14);M.box(0,.026,0,.012,.004,.098,0xc52323,0,{ry:.6});M.ball(0,.030,0,.008,.005,.008,brass,0,6)});M.at(.27,.385,.05,.24,()=>{M.lathe(0,0,0,[[.0,-.20],[.050,-.19],[.066,-.15],[.066,.06],[.026,.13],[.024,.19]],0xa9cfd2,0,12,{rz:PI/2});M.cyl(-.20,0,0,.026,.028,.05,0xb98a58,3,8,{rz:PI/2});M.box(.03,-.022,0,.13,.026,.038,0x7a4a30,3);M.cyl(.03,.012,0,.004,.004,.066,0x7a4a30,3,4);M.sheet([[.035,.046,0],[.035,-.004,0],[.088,-.004,.004]],0xf6ead0,9);M.sheet([[.022,.040,0],[-.018,-.004,.004],[.022,-.004,0]],0xc52323,9)})
 M.at(.30,.335,-.16,.5,()=>{for(let i=0;i<5;i++)M.ball(.022*i-.04,.022,.0,.026-.004*i,.024-.004*i,.026-.004*i,i%2?0xf0c8a8:0xf6e0cc,0,8)});M.box(.02,.332,.12,.20,.006,.14,0xf6ead0,0,{ry:-.25});M.ball(.02,.338,.12,.018,.006,.018,0xb23a2c,0,7)}
function couvercle12(M){const w=.96,p=.52;M.at(0,0,-.25,0,()=>{M.lathe(0,-.005,0,[[p/2+.012,-w/2],[p/2+.012,w/2]],0x3a6f8c,11,10,{rz:PI/2,arc:PI,from:0,sx:.62});M.lathe(0,-.004,0,[[p/2-.012,w/2-.02],[p/2-.012,-w/2+.02]],0x4a2e20,3,10,{rz:PI/2,arc:PI,from:0,sx:.62});for(const s of [-1,1])for(const f of [-1,1]){const P=[[s*w/2*(f>0?1:.96),0,p/2]];for(let i=0;i<=8;i++){const v=PI*i/8;P.push([s*w/2*(f>0?1:.96),.62*(p/2+.010)*sin(v),(p/2+.010)*cos(v)])}P.push([s*w/2*(f>0?1:.96),0,-p/2]);craft.face(M,P,[s*f,0,0],f>0?0x2f5f7a:0x4a2e20,11)}
 for(const s of [-1,1])M.lathe(s*.33,-.003,0,[[p/2+.018,-.028],[p/2+.018,.028]],iron,0,10,{rz:PI/2,arc:PI,from:0,sx:.62});M.box(0,.0,-p/2-.018,.075,.11,.018,brass,0)})}
//@@ venelle.js
'use strict'
const venelle11={x:-2.12,R:.50,naissance:1.56,mur:.34,fond:2.25,g:-3.24,d:-1.02,pas:.27,haut:.165,tour:[-3.2,3.1,1.9]}
const vides11=()=>{const {x,R,naissance:t,mur,fond,g,d}=venelle11,q=R+.02,L=[[1,0,0,q-x],[-1,0,0,q+x],[0,1,0,.05],[0,0,1,.3],[0,0,-1,mur+.02]];for(let i=0;i<10;i++){const v=-PI/2+PI*(i+.5)/10,s=sin(v),c=cos(v);L.push([-s,-c,0,q*cos(PI/20)+c*t+s*x])}
 return [L,[[1,0,0,-g],[-1,0,0,d],[0,1,0,.05],[0,-1,0,9],[0,0,1,-mur],[0,0,-1,fond]]]}
function chatDort11(M,x,y,z,ry,s=1,c=0xd98a45){M.at(x,y,z,ry,()=>{const d=mixColor(c,0x6a3a1c,.45),p=mixColor(c,0xffffff,.62);M.ball(0,.085,0,.175,.095,.135,c,0,9);M.ball(-.10,.105,-.055,.085,.075,.075,c,0,8);M.ball(.115,.075,.03,.090,.075,.095,mixColor(c,d,.25),0,8)
 for(const f of [-1,1])M.sheet([[-.135+f*.045-.026,.155,-.055],[-.135+f*.045+.026,.155,-.055],[-.138+f*.050,.222,-.045]],d,0);M.ball(-.158,.088,-.085,.034,.026,.028,p,0,6);M.ball(-.183,.096,-.094,.010,.007,.008,0xd06a5a,0,4)
 M.strand([[.17,.05,.06],[.15,.045,-.08],[.03,.045,-.150],[-.10,.045,-.145],[-.155,.050,-.115]],u=>.036*(1-u*.45),d,0,6);for(let i=0;i<3;i++)M.lathe(-.02+i*.058,.085,0,[[.098-.006*i,-.007],[.1005-.006*i,0],[.098-.006*i,.007]],d,0,9,{rz:PI/2,sx:.96,sz:1.36,arc:PI*.9,from:PI*1.05})},{s})}
const pot11=(M,x,y,z,s,graine,fleurs,terre=0xb9603c)=>M.at(x,y,z,0,()=>{M.lathe(0,0,0,[[.12,0],[.165,.17],[.19,.24],[.205,.285],[.17,.29]],terre,0,10);futaie.touffe(M,0,.40,0,.215,{graine,fleurs,n:7,nf:6})},{s})
function planches11(M,x0,x1,z,n,haut,c,pointe=0){const w=(x1-x0)/n,e=.028;for(let i=0;i<n;i++){const a=x0+.006+w*i,b=a+w-.012,m=(a+b)/2,k=[.94,1.04,.98,1.02,.95][i%5],A=haut(a),B=haut(b),P=q=>[[a,.07,q],[b,.07,q],[b,B,q],...(pointe?[[m,(A+B)/2+pointe,q]]:[]),[a,A,q]],o=[.74*k,.74*k,k,...(pointe?[k]:[]),k];for(const [q,f] of [[z-e,-1],[z+e,1]])craft.face(M,P(q),[0,0,f],c,11,o)
  for(const [u,f,H] of [[a,-1,A],[b,1,B]])craft.face(M,[[u,.07,z-e],[u,.07,z+e],[u,H,z+e],[u,H,z-e]],[f,0,0],mixColor(c,0x1c1210,.3),3);const D=mixColor(c,0xffffff,.10);if(pointe)for(const [u,f,H] of [[a,-1,A],[b,1,B]])craft.face(M,[[u,H,z-e],[u,H,z+e],[m,(A+B)/2+pointe,z+e],[m,(A+B)/2+pointe,z-e]],[f*.7,.7,0],D,3);else craft.face(M,[[a,A,z-e],[b,B,z-e],[b,B,z+e],[a,A,z+e]],[0,1,0],D,3)}}
const loquet11=(M,x,y,z,s=1)=>{M.lathe(x,y,z-.052,[[.036,-.009],[.052,0],[.036,.009]],brass,0,10,{rx:PI/2});M.box(x+s*.05,y+.11,z-.045,.20,.034,.022,iron,0,{skip:'b'})},penture11=(M,x,y,z,l,s=1)=>{M.box(x-s*l/2,y,z-.040,l,.062,.020,iron,0,{skip:'b'});M.ball(x-s*l,y,z-.042,.040,.040,.018,iron,0,6);M.cyl(x,y,z-.02,.026,.026,.12,iron,0,6)}
function tiedeur11(M,de,x,y,z,force=.5,portee=.9){const l=M.point(x,y,z);for(let i=de;i<M.n;i++){const j=i*3;if(M.F[i*2+1])continue;const dx=l.x-M.P[j],dy=l.y-M.P[j+1],dz=l.z-M.P[j+2],d=hypot(dx,dy,dz)||1e-3,c=(dx*M.N[j]+dy*M.N[j+1]+dz*M.N[j+2])/d;M.F[i*2+1]=force*clamp(.25+.75*c)/(1+(d/portee)**2)*min(1,(M.K[j]+M.K[j+1]+M.K[j+2])*.55)}}
function venelle(M,r){
 const {x,R,naissance:t,mur,fond:Z,g,d,pas,haut:h,tour:[tx,tz,tr]}=venelle11,sec=M.sec,cx=(g+d)/2,L=d-g,de=M.n;M.sec=false
 M.at(x,t,0,0,()=>arc8(M,R,.25,-.12,mur,-.002,{n:9,clef:.06,tons:[limestone,0xcbb08a]}));M.at(x,0,0,0,()=>montants8(M,R,0,t,-.11,mur+.01,{n:4,l:.22,saut:.07}));M.box(x,-.01,mur/2-.06,2*R+.06,.12,mur+.26,0xcdb28c,10,{skip:'bu',fade:.8})
 {const q=R-.012,z=.12,c=0x9a4a38;planches11(M,x-q,x+q,z,5,()=>.98,c,.075);for(const y of [.26,.80]){M.box(x,y,z+.050,2*q-.04,.095,.045,mixColor(c,0x2a1a10,.30),3);penture11(M,x-q,y,z,q*1.12,-1)}loquet11(M,x+q*.70,.60,z)}
 const n=4,z0=mur+.09,y=i=>h*(i+1);for(let i=0;i<n;i++){const a=z0+pas*i,b=i===n-1?Z:a+pas+.03;M.box(cx,y(i)/2-.05,(a+b)/2,L,y(i)+.10,b-a,[0xc2a882,0xb9a07c,0xcbb18a,0xbfa680][i],10,{skip:'bu',fade:.86,soft:.05});M.box(cx,y(i)-.022,a-.012,L-.02,.045,.05,0xdcc6a0,10,{skip:'bu',soft:.3})}
 craft.pierced(M,g,d,0,3.92,mur,x,R+.03,t,0,1,0xcbb393,2,{shade:(u,v)=>mix(.62,1,clamp(v/1.3))})
 for(const [u,f,c,z1] of [[g-.14,1,0xe9c9a0,1.50],[d+.14,-1,0xdfe0cf,Z+.2]]){const o={skip:'fbu'+(f>0?'l':'r')},l=z1-mur,m=(mur+z1)/2;M.box(u,1.15,m,.28,2.4,l,0xcbb393,2,{...o,fade:.7});M.box(u,3.08,m,.24,1.48,l,c,1,o);M.box(u+f*.02,2.36,m,.30,.09,l,limestone,10,{skip:'fb'});M.box(u,3.86,m+.02,.42,.10,l+.06,limestone,10)}
 M.box(-1.30,1.9,Z+.10,.86,3.9,.24,0xdfe0cf,1,{skip:'bu',fade:.7});M.box(-1.30,3.88,Z+.10,.96,.10,.36,limestone,10)
 M.lathe(tx,0,tz,[[tr+.26,-.2],[tr+.24,h*n-.30],[tr+.10,h*n-.10],[tr+.01,h*n-.02],[tr,1.62]],0xdcc39c,2,22,{fade:.7});M.lathe(tx,1.66,tz,[[tr-.02,-.08],[tr+.09,-.03],[tr+.09,.05],[tr-.02,.10]],0xe9d6b2,10,22)
 {const v=.36,q=tr-.02;M.at(tx+q*sin(v),y(n-1),tz-q*cos(v),-v,()=>{M.at(0,0,-.02,0,()=>craft.door(M,0,.74,1.52,0x2f7f6a,r,{arch:true,steps:0}));M.box(0,-.03,-.20,1.10,.10,.34,0xdcc6a0,10,{skip:'bu'});M.sheet([[-.15,1.98,-.02],[.15,1.98,-.02],[.15,2.20,-.02],[0,2.30,-.02],[-.15,2.20,-.02]].reverse(),0x28406f,0,{single:true});M.at(0,2.13,-.024,0,()=>craft.sun(M,.21,0xf0c85a))})}
 {const z=mur+.10,k=.60;M.cyl(x,t+R-.055,z,.007,.007,.13,iron,0,4);M.box(x,t+R-.0,z-.05,.030,.030,.14,iron,0);craft.lampBody(M,x,t+R-.34,z,k)}
 for(const [i,u,v,s,c,b] of [[0,g+.24,.5,1.05,[0xe8483f,0xff8a3d,0xffffff],0xb9603c],[1,g+.20,.55,.80,[0xf59ab8,0xffffff],0x3f7f8f],[2,d-.22,.5,.86,[0xffffff,0xf6c244],0xb9603c],[3,d-.24,.7,1.12,[0xe8483f,0xf59ab8],0x3f7f8f],[3,-1.50,2.6,.92,[0xb565c9,0xffffff],0xc98a4c]])pot11(M,u,y(i),z0+pas*(i+v),s,i*7+3+(u<-2?0:4),c,b)
 chatDort11(M,d-.44,y(1),z0+pas*1.5,.5,1.0)
 M.at(d,0,1.30,-PI/2,()=>{for(const [a,l] of [[-.26,.34],[.10,.44]]){M.cyl(a,2.12,-.04,.012,.016,.10,0x5a3420,3,4,{rx:PI/2});M.strand([[a,2.12,-.06],[a,2.12-l,-.07]],()=>.012,0xc9ab74,9,3);M.ball(a,2.10-l,-.08,.075,.095,.075,a<0?0xc5452f:0x2f7391,0,7)}})
 tiedeur11(M,de,x,t+R-.36,mur+.22,.85,.75)
 M.box(-2.89,2.0,-.095,.22,4.0,.99,0xcdb794,2,{fade:.72,skip:'u'});M.box(-3.24,2.0,-.18,.50,4.0,1.16,0xcdb794,2,{fade:.72,skip:'u'});M.box(-2.99,.22,-.10,.46,.46,1.03,0xa99078,2,{skip:'u',fade:.6});M.box(-3.12,4.03,-.05,.76,.13,1.16,limestone,10)
 M.sec=true;for(const [u,v,a,b,c] of [[-2.66,-.24,.045,.0,0x2f7391],[-2.60,-.42,.075,-.05,0xc5452f]])craft.oar(M,u,0,v,{rx:b,rz:a,c});M.sec=false
 {const A=[-2.70,3.42,-1.12],B=[-1.18,3.55,-.03],P=u=>[mix(A[0],B[0],u),mix(A[1],B[1],u)-.05*4*u*(1-u),mix(A[2],B[2],u)],l=hypot(B[0]-A[0],B[2]-A[2]),ux=(B[0]-A[0])/l,uz=(B[2]-A[2])/l;craft.rope(M,A,B,.05,.009,0xd9bf8e,5);for(const p of [A,B])M.lathe(p[0],p[1],p[2],[[.02,-.012],[.034,0],[.02,.012]],iron,0,6,{rx:PI/2})
  for(const [u,w,H,c] of [[.20,.34,.40,0xf4e6c8],[.46,.28,.52,0x9fc4dd],[.72,.36,.34,0xe8a08a]]){const [X,Y,q]=P(u);M.sheet([[X-ux*w/2,Y,q-uz*w/2,0],[X+ux*w/2,Y,q+uz*w/2,0],[X+ux*w/2,Y-H,q+uz*w/2,.035,.86],[X-ux*w/2,Y-H,q-uz*w/2,.035,.86]],c,9);for(const s of [-1,1])M.box(X+s*ux*w*.36,Y+.005,q+s*uz*w*.36,.014,.055,.018,0xb98350,3)}}
 M.sec=sec
}
function porteDeJardin11(M,l,r){
 const sec=M.sec,c=0x4f8f7a,de=M.n,q=l/2-.09;M.sec=false;for(const s of [-1,1])M.box(s*(l/2-.05),1.16,0,.13,2.36,.15,0x6a4630,3,{fade:.7,skip:'u'});M.box(0,2.26,0,l+.02,.13,.15,0x6a4630,3)
 planches11(M,-q,q,.01,6,u=>1.80+.24*cos(PI/2*u/q),c);for(const y of [.34,1.52]){M.box(0,y,.062,2*q-.03,.10,.045,mixColor(c,0x1c2a24,.35),3);penture11(M,-q,y,.01,q*1.25,-1)}loquet11(M,q*.72,1.02,.01)
 M.sheet([[0,1.46],[.075,1.555],[.070,1.605],[.036,1.625],[0,1.595],[-.036,1.625],[-.070,1.605],[-.075,1.555]].map(([x,y])=>[x,y,-.0215]),0x1c1612,0,{single:true})
 for(const s of [-1,1])M.at(0,2.50,.0,s>0?0:PI,()=>craft.pan9(M,l+.20,.50,.34,0xb5482f));M.box(0,2.86,0,l+.22,.09,.12,0x9a3f2a,4);for(const s of [-1,1])M.box(s*(l/2-.05),2.40,-.22,.07,.07,.44,0x6a4630,3,{rx:-.5})
 const R9=[];for(let i=0;i<9;i++)R9.push([-l/2+.0+.05*sin(i*2.1),.30+i*.24,-.12-.03*(i%2)]);for(let i=1;i<6;i++)R9.push([-l/2+.02+i*l/6,2.32+.05*sin(i*1.7),-.16]);for(let i=0;i<4;i++)R9.push([l/2-.0,2.24-i*.26,-.13]);M.strand(R9.filter((_,i)=>i<14).map(([x,y,z])=>[x,y,z+.05]),()=>.014,0x5a4a30,3,4)
 R9.forEach(([x,y,z],i)=>{futaie.touffe(M,x,y,z,.13+.02*(i%3),{graine:i*5+1,n:3,nf:0,c:i%2?0x5f8f3f:0x78a84a});if(i%2===0||i>8)M.ball(x+.05*sin(i*3),y+.03*cos(i*2),z-.10,.052,.046,.036,[0xe8483f,0xf59ab8,0xf6d0dc][i%3],0,6)})
 M.glaze(de,(X,Y)=>mix(.74,1,ease((Y-quayLevel)/.9)));M.sec=sec
}
//@@ quais.js
'use strict'
const port={west:35.95,south:48.6,north:87.2,east:57.4}
const tar=0x2b2a30,weed=0x3f5a34,hemp=0xc9ab74,oldwood=0x8a6a4a,plank=0xa97f52

Object.assign(craft,{
 rope(M,a,b,sag=.2,r=.022,c=hemp,n=8,o={}){const p=[];for(let i=0;i<=n;i++){const u=i/n;p.push([mix(a[0],b[0],u),mix(a[1],b[1],u)-sag*4*u*(1-u),mix(a[2],b[2],u)])}M.strand(p,()=>r,c,9,4,o)},
 coil(M,x,y,z,r=.26,c=hemp,rows=4,ry=0){lovage11(M,x,y,z,r,c,rows,ry)},
 bollard(M,x,z,y=ground(x,z),rope=true){M.at(x,y,z,x+z,()=>{M.lathe(0,0,0,[[.23,0],[.2,.06],[.16,.2],[.145,.42],[.17,.5],[.215,.56],[.21,.64],[.13,.7],[0,.71]],0x3b3844,0,11);if(rope)for(const k of [.2,.265,.33])M.lathe(0,k,0,[[.155,-.034],[.2,0],[.155,.034]],k===.265?0xb99a63:hemp,9,11)})},
 mooring(M,x,y,z){M.box(x,y+.12,z-.03,.13,.13,.08,iron);const p=[];for(let i=0;i<=9;i++){const a=i*tau/9;p.push([x+.14*sin(a),y-.02+.14*cos(a),z-.07-.02*cos(a)])}M.strand(p,()=>.021,0x4a4652,0,5)},
 trap(M,x,y,z,turn=0,s=1){M.at(x,y,z,turn,()=>{M.box(0,.03,0,.84,.05,.5,oldwood,3);for(const X of [-.38,0,.38]){const p=[];for(let i=0;i<=6;i++){const a=PI*i/6;p.push([X,.05+.32*sin(a),-.23*cos(a)])}M.strand(p,()=>.024,oldwood,3,5)}
  for(let i=1;i<6;i++){const a=PI*i/6;M.box(0,.05+.33*sin(a),-.24*cos(a),.82,.022,.05,plank,3,{rx:a-PI/2})}for(const X of [-.375,.375]){const q=[[X,.05,-.22],[X,.05,.22],[X,.28,.13],[X,.35,0],[X,.28,-.13]];M.sheet(X>0?q:q.reverse(),0x7d8f78,9)}},{s})},
 net(M,a,b,drop,{cols=12,rows=6,belly=.25,c=0x6f8f86,sway=.03,corks=true}={}){
  const at=(u,v)=>{const s=sin(PI*u);return [mix(a[0],b[0],u)+.05*sin(v*7+u*9),mix(a[1],b[1],u)-drop*v*(.86+.14*sin(u*11))-.16*s*(1-v*.4),mix(a[2],b[2],u)+belly*sin(PI*v*.9)*(.5+.5*s)]},w=.0085
  const thread=(p,q,s0,s1)=>{const dx=q[0]-p[0],dy=q[1]-p[1],dz=q[2]-p[2],L=hypot(dx,dy,dz)||1,flat=abs(dy)>L*.6,ox=flat?w*(b[0]-a[0])/hypot(b[0]-a[0],b[2]-a[2]):0,oz=flat?w*(b[2]-a[2])/hypot(b[0]-a[0],b[2]-a[2]):0,oy=flat?0:w;M.sheet([[p[0]-ox,p[1]-oy,p[2]-oz,s0],[q[0]-ox,q[1]-oy,q[2]-oz,s1],[q[0]+ox,q[1]+oy,q[2]+oz,s1],[p[0]+ox,p[1]+oy,p[2]+oz,s0]],c,9)}
  for(let j=0;j<rows;j++)for(let i=0;i<cols;i++){const u=(i+(j%2)*.5)/cols,v=j/rows,V1=(j+1)/rows;if(u<=1)for(const s of [-.5,.5]){const U=u+s/cols;if(U>=0&&U<=1)thread(at(u,v),at(U,V1),sway*v,sway*V1)}}
  M.strand(Array.from({length:9},(_,i)=>at(i/8,0)),()=>.022,hemp,9,4);M.strand(Array.from({length:9},(_,i)=>at(i/8,1)),()=>.016,hemp,9,4,{sway})
  if(corks)for(let i=0;i<cols;i++){const p=at((i+.5)/cols,0);M.ball(p[0],p[1],p[2],.05,.045,.045,i%3?0xb98a58:0xc5452f,0,6)}
 },
 oar(M,x,y,z,o={}){M.at(x,y,z,o.ry||0,()=>{M.cyl(0,1.05,0,.022,.026,2.1,0xb98d5c,3,5);M.box(0,2.3,0,.15,.55,.025,o.c||0xc9a06a,3)},{rx:o.rx||0,rz:o.rz||0})},
 anchor(M,x,y,z,s=1,o={}){M.at(x,y,z,o.ry||0,()=>{M.cyl(0,.6,0,.035,.045,1.2,iron,0,7);M.box(0,1.08,0,.06,.06,.8,oldwood,3);const p=[];for(let i=0;i<=8;i++){const a=-1.15+2.3*i/8;p.push([.55*sin(a),.55-.55*cos(a),0])}M.strand(p,q=>.05-.03*abs(q*2-1),iron,0,6);for(const f of [-1,1])M.sheet([[f*.42,.2,.1],[f*.6,.46,0],[f*.42,.2,-.1]],iron,0);const g=[];for(let i=0;i<=8;i++){const a=i*tau/8;g.push([.09*sin(a),1.28+.09*cos(a),0])}M.strand(g,()=>.018,iron,0,5)},{rx:o.rx||0,rz:o.rz||0,s})},
 seawall(M,ax,az,bx,bz,r,{top=quayLevel+.13,deep=1.6,porte=null}={}){
  const L=hypot(bx-ax,bz-az),turn=atan2(-(bz-az),bx-ax),n=Math.round(L/1.3)
  M.at(ax,0,az,turn,()=>{
   M.box(L/2,seaLevel-deep/2+.12,.28,L-.05,deep,.5,weed,2,{soft:.02});M.box(L/2,(top+seaLevel)/2-.1,.3,L,top-seaLevel-.1,.5,0x9b876c,2,{soft:.02,skip:'t'})
   for(let i=0;i<n;i++){const w=L/n,x=(i+.5)*w,k=r(.92,1.06);M.tone=k;const dy=r(-.012,.012),dz=r(-.015,.015),c=pick([0xcfb793,0xc2a884,0xb7a48b,0xd6c19d],floor(r(4))),[p,q]=porte??[1e9,1e9],a=i*w+.015,b=a+w-.03
    for(const [u,v,h] of [[a,min(b,p),0],[max(a,p),min(b,q),.17],[max(a,q),b,0]])if(v-u>.04)M.box((u+v)/2,top-.17-h+dy,.31+dz,v-u,.36,.8,c,10,{soft:.42})
    for(let j=0;j<2;j++){const q=x+(j%2?.5:0)*w;if(q>L)continue;M.box(q,top-.52-j*.35,.09+r(.03),w-.05,.31,.22,j?mixColor(0x9a8a6a,weed,.62):pick([0xb39c7c,0xa8927a,0xbda788],floor(r(3))),2,{soft:.4,skip:'b'})}}
   M.tone=1;M.box(L/2,seaLevel+.05,.05,L,.24,.1,mixColor(weed,0x1f2a1c,.35),6,{skip:'b',soft:.1})
  })
 },
 pile(M,x,z,top,r=.15,o={}){M.lathe(x,0,z,[[r*1.02,seaLevel-1],[r*1.04,seaLevel+.05],[r*.98,seaLevel+.32],[r*.94,top-.06],[r*.8,top],[0,top+.03]],0x7a5a40,3,8,o);M.lathe(x,seaLevel,z,[[r*1.12,-.3],[r*1.17,.02],[r*1.06,.2]],weed,6,8)}
})
function buildStore(M,{seed=1,w=6.2,d=5.6,low=3.3,up=2.6,wall=0xd9b48a,tile=0xa8452d,brick=false,door=0x7a4a34,crest=null}={}){
 const r=dice(seed),from=M.n,i0=M.idx.length,wood=pick(palette.bois,seed),dx=-w*.13,{mur}=magasin11
 M.box(0,.28,d/2,w+.24,.56,d+.2,0x9c8a72,2,{fade:.55});M.box(0,low/2,d/2,w,low,d,0xcdb796,2,{fade:.84,skip:'u'})
 creuser8(M,i0,vide11(dx,-.3,mur+.02));creuser8(M,i0,salle11(dx))
 for(const s of [-1,1])for(let j=0;j<8;j++)M.box(s*(w/2-.12+(j%2)*.04),.55+(low-.6)*(j+.5)/8,-.02,.36+(j%2)*.16,(low-.6)/8-.02,.16,limestone,2)
 portail11(M,dx);battant11(M,dx,1,2.95,door);battant11(M,dx,-1,2.18,door);ferrures11(M,dx,crest?'saline':'voiles')
 M.at(0,0,0,0,()=>craft.window(M,w*.32,1.85,.8,.86,r,{stone:true,cols:3,rows:2,sill:true}));for(let i=0;i<4;i++)M.box(w*.32-.3+i*.2,1.85,-.1,.03,.86,.03,iron)
 const jut=brick?0:.22;let y=low
 if(!brick)for(let i=0;i<=6;i++)M.box(-w/2+.14+i*(w-.28)/6,y-.12,-jut*.5,.16,.24,jut+.3,wood,3)
 M.box(0,y+.1,d/2-jut/2,w+(brick?.16:.1),.2,d+jut+.06,brick?limestone:wood,brick?2:3);M.box(0,y+.2+up/2,d/2-jut/2,w,up,d+jut,brick?0xb5684a:wall,brick?7:1,{fade:.94,dim:.78,skip:'ut'})
 creuser8(M,i0,passage11(dx,y-.05,y+.25))
 M.at(0,y+.2,-jut,0,()=>{
  if(!brick){for(let i=0;i<=8;i++)if(i!==4)M.box(-w/2+.08+i*(w-.16)/8,up/2,-.035,.13,up,.09,wood,3,{skip:'btu'});for(const v of [.07,up*.5,up-.07])M.box(0,v,-.04,w,.13,.095,wood,3,{skip:'b'});for(const s of [-1,1])for(const k of [0,1])M.box(s*(w*.31),up*(.27+.46*k),-.03,.1,1.5,.08,wood,3,{rz:s*(k?-.62:.62),skip:'btu'})}
  else for(const s of [-1,1])for(const v of [.4,1.3,2.2])M.box(s*(w/2-.1),v,-.02,.4,.36,.1,limestone,2,{skip:'b'})
  creuser8(M,i0,trappe11(M,up*.46,0))
  for(const s of [-1,1]){M.at(s*.68,up*.46,-.08,s*1.9,()=>{for(let i=0;i<3;i++)M.box(-s*(.11+i*.215),0,0,.205,1.74,.05,mixColor(door,0xc9a070,.2),3)});M.box(s*.76,up*.46,-.08,.14,2,.12,brick?limestone:wood,brick?2:3,{skip:'b'})}M.box(0,up*.46+1,-.08,1.8,.16,.14,brick?limestone:wood,brick?2:3,{skip:'b'});M.box(0,up*.46-.95,-.24,1.7,.1,.42,wood,3)
 })
 y+=up+.2;const h=2.2+w*.26,D=d+jut;let top=0
 M.at(0,y,D/2-jut,0,()=>{
  const q=craft.roof(M,w,D,h,tile,r,{trim:brick?0xc9b394:wood,front:brick?.16:.5});top=y+q.top;craft.gableWall(M,w,h,q,-D/2+.02,brick?0xb5684a:wall,brick?7:1);craft.gableWall(M,w,h,q,D/2-.02,brick?0xb5684a:wall,brick?7:1,1)
  if(brick)for(const s of [-1,1])for(let i=0;i<5;i++){const x=w*.5*(1-i/5.4)-.12;M.box(s*x,q.at(x/q.W)+.16,-D/2-.04,w*.105,.62,.34,limestone,2)}
  M.at(0,0,-D/2+.02,0,()=>{M.cyl(0,q.at(0)*.52,-.05,.42,.42,.07,brick?limestone:wood,brick?2:3,16,{rx:PI/2});M.cyl(0,q.at(0)*.52,-.07,.31,.31,.05,0x6f7d92,0,14,{rx:PI/2,glow:1});M.box(0,q.at(0)*.52,-.11,.04,.62,.03,wood,3);M.box(0,q.at(0)*.52,-.11,.62,.04,.03,wood,3)
   const Y=q.at(0)-.5;M.box(0,Y,-.85,.2,.24,1.7,wood,3);M.box(0,Y-.36,-.4,.12,.12,.86,wood,3,{rx:-.72});M.cyl(0,Y-.24,-1.5,.15,.15,.1,iron,0,10,{rz:PI/2});M.cyl(0,Y-1.35,-1.5,.014,.014,2.1,hemp,9,4);M.lathe(0,Y-3.1,-1.5,[[.16,0],[.25,.1],[.26,.34],[.18,.56],[.04,.72]],0xd9bf8e,9,9)})
 })
 if(crest)M.at(0,low+.12,-jut-.19,0,()=>crest(M))
 M.glaze(from,(X,Y)=>mix(.62,1,ease((Y-quayLevel)/1.2)));return {top}
}
craft.pine=(M,x,y,z,s,r,wide=1)=>layered?futaie.pin(M,x,y,z,s,r,wide):M.at(x,y,z,x*7,()=>{M.lathe(0,-.3,0,[[.16,0],[.1,.9],[.07,2]],0x6d4c36,3,6);for(let i=0;i<4;i++){const k=1-i*.21;M.lathe(r(-.05,.05),.75+i*.72,r(-.05,.05),[[.98*k*wide,0],[.86*k*wide,.12],[.42*k*wide,.72],[.05,1.24]],mixColor(0x3f6a3c,0x86a850,i*.14+r(.1)),6,8,{sway:.012*i})}},{s})
craft.rock=(M,x,y,z,s,r,c=0x9f9184,n=9)=>{const from=M.n;M.ball(x,y,z,s*r(.8,1.25),s*r(.6,.95),s*r(.8,1.25),mixColor(c,r()<.5?0x7f7a76:0xbcab92,r(.55)),12,n,{bump:.24,ry:r(tau)});const w=seaLevel+.02
 for(let i=from;i<M.n;i++){const j=i*3,Y=M.P[j+1],k=mix(.55,1.08,clamp(M.N[j+1]*.5+.5)),wet=y<seaLevel+1.4?1-ease((Y-w-.05)/.4):0;M.K[j]*=k*mix(1,.34,wet);M.K[j+1]*=k*mix(1,.44,wet);M.K[j+2]*=k*mix(1,.30,wet)}}

function buildHull(M,{L=3,W=.9,H=.62,draft=.35,c=0x8a5434,band=0xd9a441,rail=0x6b452b,n=18,k=6,stern=.45,sheer=.5,rake=.16,deck=.45,wood=0xb58a5c,under=tar}={}){
 const wide=u=>W*(u>0?sqrt(max(0,1-u**2.7)):mix(1,stern,(-u)**2.6)),rim=u=>H*(1+sheer*(u>0?1.15*u**2.3:.8*(-u)**2.2)),low=u=>-draft+(u>0?(rim(1)*.55+draft)*u**7:(rim(-1)*.25+draft)*(-u)**12)
 const P=(u,v,f,off=0)=>{const w=wide(u),y=mix(rim(u),low(u),v),x=w*max(0,1-v**2.5)**.6;return [f*(x+off*(x>.02?1:0)),y,u*L+(u>0?u**3*rake*L*(1-v*.9):-((-u)**5)*rake*.35*L*(1-v))]}
 for(const f of [-1,1])for(let j=0;j<k;j++){
  const top=j===0,wet=j>=k-2;M.color(top?band:wet?under:j%2?c:mixColor(c,0x2a1a14,.12));const first=M.n
  for(let i=0;i<=n;i++)for(const e of [0,1]){const u=i/n*2-1,v=(j+e)/k-(e||!j?0:.045),p=P(u,v,f,e?.02+W*.012:0),a=P(min(1,u+.03),v,f),b=P(max(-1,u-.03),v,f),q=P(u,min(1,v+.05),f),o=P(u,max(0,v-.05),f),A=[a[0]-b[0],a[1]-b[1],a[2]-b[2]],B=[q[0]-o[0],q[1]-o[1],q[2]-o[2]];let N=[A[1]*B[2]-A[2]*B[1],A[2]*B[0]-A[0]*B[2],A[0]*B[1]-A[1]*B[0]];if(N[0]*f<0)N=N.map(v=>-v);if(hypot(...N)<1e-6)N=[f,0,0];M.vert(p[0],p[1],p[2],N[0],N[1]+(e?-.25:.2)*hypot(...N),N[2],u*L,v*2.2+j*.37,3,0,0,e?.78:1.04)}
  for(let i=0;i<n;i++){const a=first+i*2;f>0?(M.tri(a,a+2,a+1),M.tri(a+1,a+2,a+3)):(M.tri(a,a+1,a+2),M.tri(a+1,a+3,a+2))}
 }
 M.color(mixColor(c,band,.15));{const first=M.n;for(let j=0;j<=k;j++)for(const f of [-1,1]){const p=P(-1,j/k,f);M.vert(p[0],p[1],p[2],0,0,-1,p[0],p[1],11,0,0,1-.3*j/k)}for(let j=0;j<k;j++){const a=first+j*2;M.tri(a,a+1,a+2);M.tri(a+1,a+3,a+2)}}
 for(const f of [-1,1]){M.color(wood);const first=M.n;for(let i=0;i<=n;i++){const u=i/n*2-1,p=P(u,0,f),y=H*deck+(rim(u)-H)*.55,q=wide(u)*.96;M.vert(p[0]*.95,p[1],p[2],-f,.2,0,u*L,0,3,0,0,.9);M.vert(f*q*.95,y,p[2]*.985,-f,.2,0,u*L,.5,3,0,0,.6)}for(let i=0;i<n;i++){const a=first+i*2;f>0?(M.tri(a,a+1,a+2),M.tri(a+1,a+3,a+2)):(M.tri(a,a+2,a+1),M.tri(a+1,a+2,a+3))}
  M.strand(Array.from({length:n+1},(_,i)=>{const p=P(i/n*2-1,0,f);return [p[0],p[1]+.02,p[2]]}),()=>.035+W*.018,rail,3,5)
  if(k>5)M.strand(Array.from({length:n+1},(_,i)=>{const p=P(i/n*2-1,1.05/k,f,.02);return p}),()=>.02+W*.013,rail,3,5)}
 M.color(wood);{const d=M.n;for(let i=0;i<=n;i++)for(const f of [1,-1]){const u=i/n*2-1,p=P(u,0,1);M.vert(f*wide(u)*.95,H*deck+(rim(u)-H)*.55,p[2]*.985,0,1,0,u*L,f*W,11,0,0,.82)}for(let i=0;i<n;i++){const a=d+i*2;M.tri(a,a+1,a+2);M.tri(a+1,a+3,a+2)}}
 M.strand(Array.from({length:8},(_,j)=>{const p=P(1,j/7,1);return [0,p[1]+(j?0:.22+H*.12),p[2]+.02]}),()=>.05+W*.022,rail,3,6);M.box(0,(rim(-1)+low(-1))/2+.08,-L*(1+rake*.35)-.03,.1+W*.03,rim(-1)-low(-1)+.3,.1,rail,3)
 return {rim,wide,P,deckAt:u=>H*deck+(rim(u)-H)*.55}
}
craft.furl=(M,a,b,r,c,ties=6,seed=3)=>{const g=dice(seed),p=[],q=g.length;for(let i=0;i<=14;i++){const u=i/14;p.push([mix(a[0],b[0],u),mix(a[1],b[1],u)-r*.75-.02*sin(u*17),mix(a[2],b[2],u)+.02*sin(u*23)])}M.strand(p,u=>r*(.42+.58*sin(PI*clamp(u*.94+.03))**.5)*(1-.2*abs(sin(u*PI*ties))),c,9,7,{shade:.35});for(let i=0;i<ties;i++){const u=(i+.5)/ties,P=[mix(a[0],b[0],u),mix(a[1],b[1],u)-r*.5,mix(a[2],b[2],u)],R0=r*1.05*sin(PI*clamp(u*.94+.03))**.5;const o=[];for(let k=0;k<=6;k++){const h=k*tau/6;o.push([P[0],P[1]-r*.25+R0*cos(h),P[2]+R0*sin(h)])}M.strand(o,()=>.014,hemp,9,3)}}
craft.shrouds=(M,top,foot,n=3,steps=7,c=0x4a3f38)=>{for(let i=0;i<n;i++)craft.rope(M,[top[0],top[1],top[2]+(i-(n-1)/2)*.06],foot(i/(n-1)),0,.016,c,1);for(let j=1;j<=steps;j++){const u=j/(steps+1.5),p=i=>{const f=foot(i);return [mix(f[0],top[0],u),mix(f[1],top[1],u),mix(f[2],top[2],u)]},a=p(0),b=p(1);M.box((a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2,.014,.014,hypot(a[0]-b[0],a[2]-b[2]),c,9,{ry:atan2(b[0]-a[0],b[2]-a[2])})}}
craft.pennon=(M,x,y,z,l,h,c,dir=[1,0],sway=.12)=>{for(let k=0;k<5;k++){const a=k/5,b=(k+1)/5,p=(u,e)=>[x+dir[0]*l*u,y-.06*u-(e?h*(1-u*.9):0),z+dir[1]*l*u,sway*u];M.sheet([p(a,0),p(b,0),p(b,1),p(a,1)],c,9)}}
function buildNave(M,{L=6.6,W=2,H=1.75,c=0x8a5434,band=0xd9a441,sail=0xf2e4c6,stripe=0xb52a2a,flag=0x1f4d9c,shields=[0xc52323,0xf6ead0],half=false,lateen=false,seed=5}={}){
 const r=dice(seed),h=buildHull(M,{L,W,H,draft:.9,c,band,n:22,k:8,stern:.62,sheer:.42,deck:.5,rake:.2}),dk=h.deckAt(0)
 const zc=-L*.74,cw=W*1.5,cl=L*.46,cy=h.rim(-.8)+.28;M.box(0,cy,zc,cw+.18,.16,cl,0x7a4f30,3);M.box(0,(dk+cy)/2,zc+cl/2-.12,cw-.1,cy-dk,.12,0x9a6a40,11);M.box(-.3,dk+.62,zc+cl/2-.03,.6,1.15,.06,0x4a3026,11)
 for(const [x,z,w,d] of [[0,zc-cl/2,cw,.1],[-cw/2,zc,.1,cl],[cw/2,zc,.1,cl],[0,zc+cl/2,cw,.1]]){const long=w>d,len=long?w:d,n=Math.round(len/.42);M.box(x,cy+.52,z,w+.06,.09,d+.06,band,3);for(let i=0;i<=n;i++){const q=(i/n-.5)*len;M.box(x+(long?q:0),cy+.28,z+(long?0:q),.08,.46,.08,0x8a5a38,3)}M.box(x,cy+.2,z,long?w:.05,.2,long?.05:d,c,11);if(!(long&&z>zc))for(let i=0;i<n;i+=1){const q=((i+.5)/n-.5)*len;if(i%2===0)M.box(x+(long?q:0),cy+.72,z+(long?0:q),long?len/n:.1,.32,long?.1:len/n,mixColor(c,0xc99a60,.35),11)}}
 M.at(0,cy+.55,zc-cl/2-.06,PI,()=>craft.lampBody(M,0,.62,0,1.35));M.cyl(0,cy+.65,zc-cl/2-.06,.03,.04,.5,iron,0,6)
 const fz=L*.86,fy=h.rim(.75)+.18;M.box(0,fy,fz,W*.98,.13,L*.24,0x7a4f30,3);for(const s of [-1,1])for(let i=0;i<4;i++)M.box(s*W*.47,fy+.26,fz-L*.1+i*L*.066,.08,.42,.08,0x8a5a38,3);for(const s of [-1,1])M.box(s*W*.47,fy+.48,fz,.1,.08,L*.24,band,3);M.box(0,fy+.48,fz+L*.12,W*.98,.08,.1,band,3);M.box(0,fy+.28,fz+L*.12,W*.94,.3,.06,c,11)
 M.cyl(0,fy+.75,L*1.32,.05,.09,L*.42,0x8a5a34,3,7,{rx:PI/2-.42});for(const s of [-1,1])for(let i=0;i<7;i++){const u=-.42+i*.14;M.cyl(s*(h.wide(u)+.05),h.rim(u)-.05,u*L,.33,.33,.06,shields[i%2],0,12,{rz:PI/2});M.cyl(s*(h.wide(u)+.09),h.rim(u)-.05,u*L,.09,.07,.06,brass,0,8,{rz:PI/2})}
 M.box(0,dk+.12,L*.42,1.2,.26,1.2,0x6b452b,3);for(let i=0;i<4;i++)M.box(-.42+i*.28,dk+.27,L*.42,.07,.05,1.1,0x9a6a40,3);M.box(0,.2,-L*1.1,.14,1.9,.5,0x5a3a28,3);for(const y of [.1,.8])M.box(0,y,-L*1.07,.18,.09,.6,iron)
 for(const [x,z,k] of [[-W*.5,L*.16,0],[-W*.44,L*.26,1],[W*.5,-L*.1,0],[W*.46,L*.05,2]])k===2?craft.coil(M,x,dk,z,.24,hemp,4,-2.48):M.at(0,0,0,0,()=>k?craft.sack(M,x,z,0xd9bf8e,.9,dk):craft.barrel(M,x,z,.8,dk))
 const mast=(z,top,yard,o={})=>{
  M.lathe(0,0,z,[[.2,dk-.1],[.19,dk+1],[.15,top*.7],[.09,top+.7]],0x9a6c42,3,9);for(const y of [dk+.3,dk+.45,top*.55,top*.57])M.lathe(0,y,z,[[.2,-.03],[.215,0],[.2,.03]],hemp,9,9)
  M.lathe(0,top-.62,z,[[.2,0],[.46,.3],[.52,.36],[.52,.62],[.47,.62],[.46,.36]],0x8a5a38,11,10);for(let i=0;i<5;i++){const a=i*tau/5;M.box(.5*sin(a),top-.02,z+.5*cos(a),.1,.22,.1,band,3,{ry:a})}
  const y0=top-1.15,tilt=o.tilt||0,A=[-yard,y0-yard*tilt,z+.2],B=[yard,y0+yard*tilt,z+.2],turn=o.turn||0;M.at(0,0,z,turn,()=>{const a=[A[0],A[1],.24],b=[B[0],B[1],.24];M.strand([a,[0,y0,.24],b],u=>.045+.05*sin(PI*u),0x8a5a34,3,7)
   if(!o.half)craft.furl(M,[a[0]*.93,a[1]+.02,.26],[b[0]*.93,b[1]+.02,.26],.25,sail,7,seed)
   else{const X=u=>mix(a[0],b[0],u)*.93,fall=o.half,Z=(u,v)=>.3+.75*sin(PI*u)*sin(PI*v*.85),Y=(u,v)=>mix(a[1],b[1],u)-fall*v-.4*sin(PI*u)*v;for(let i=0;i<8;i++)for(let k=0;k<5;k++){const u0=i/8,u1=(i+1)/8,v0=k/5,v1=(k+1)/5;M.sheet([[X(u1),Y(u1,v0),Z(u1,v0),.03*v0],[X(u0),Y(u0,v0),Z(u0,v0),.03*v0],[X(u0),Y(u0,v1),Z(u0,v1),.05*v1],[X(u1),Y(u1,v1),Z(u1,v1),.05*v1]],i%2?sail:stripe,9)}}
   for(const s of [-1,1])craft.rope(M,[s*yard*.9,y0+s*yard*tilt,.24],[s*.1,top+.1,0],.05,.014,hemp,4)})
  for(const s of [-1,1]){const u0=z/L;craft.shrouds(M,[s*.12,top-.55,z],k=>{const u=u0-.17+k*.26;return [s*(h.wide(u)+.02),h.rim(u),u*L]},4,9);craft.rope(M,[s*yard*.92,y0+s*yard*tilt-.1,z+.2],[s*h.wide(-.5)*.9,h.rim(-.5)+.1,-L*.5],.3,.013,hemp,6)}
 }
 const mz=L*.06;mast(mz,L*1.42,W*1.42,{half:half?2.9:0,turn:half?0:.28});craft.rope(M,[0,L*1.38,mz],[0,fy+1.15,L*1.42],.25,.018,0x4a3f38,6);craft.rope(M,[0,L*1.38,mz],[0,cy+.9,-L*.98],.3,.018,0x4a3f38,6)
 craft.pennon(M,0,L*1.42+.72,mz,1.9,.5,flag,[.45,-.9]);if(lateen){M.cyl(0,cy+1.9,-L*.72,.07,.1,3.6,0x9a6c42,3,8);const a=[0,cy+1.4,-L*.72+2.1],b=[0,cy+4.1,-L*.72-1.7];M.strand([a,b],()=>.05,0x8a5a34,3,6);craft.furl(M,[.08,a[1]+.1,a[2]-.1],[.08,b[1]-.1,b[2]+.1],.17,sail,6,seed+2);craft.pennon(M,0,cy+3.75,-L*.72,1,.3,stripe,[.45,-.9])}
 craft.anchor(M,W*.5,fy-1.05,L*.98,.95,{ry:1.1});return {h,dk,cy,fy,mz}
}
function buildSmack(M,{L=2.4,W=.82,H=.58,c=0x2f7391,band=0xf6ead0,sail=0xc9683c,mast=true,load=1,seed=3}={}){
 const h=buildHull(M,{L,W,H,draft:.3,c,band,n:12,k:5,stern:.5,sheer:.62,deck:.34}),r=dice(seed),y=h.deckAt(0);for(const u of [-.62,-.05,.45])M.box(0,H*.74+(h.rim(u)-H)*.6,u*L,h.wide(u)*1.86,.05,.24,plank,3)
 for(const s of [-1,1]){M.cyl(s*W*.36,H*.86,.1,.02,.024,L*1.05,0xc9a06a,3,5,{rx:PI/2,ry:s*.08});M.box(s*(W*.36+L*.04),H*.86,L*.6,.14,.025,.46,0xc9a06a,3)}
 if(mast){M.cyl(0,y+L*.62,L*.3,.035,.055,L*1.24,0x9a6c42,3,7);const a=[.1,y+.5,L*.36],b=[-.08,y+L*1.02,-L*.12];M.strand([[0,y+L*1.12,L*.34],[0,y+.62,-L*.55]],()=>.03,0x8a5a34,3,6);craft.furl(M,[.03,y+L*1.06,L*.3],[.03,y+.72,-L*.5],.105,sail,5,seed);craft.rope(M,[0,y+L*1.2,L*.3],[0,h.rim(1)+.1,L*1.12],.06,.011,0x4a3f38,3);craft.rope(M,[0,y+L*1.2,L*.3],[0,h.rim(-1),-L],.1,.011,0x4a3f38,4);craft.pennon(M,0,y+L*1.24,L*.3,.5,.16,band,[.45,-.9],.06)}
 if(load){craft.trap(M,.12,y,-L*.34,.4,.72);craft.coil(M,-.2,y,L*.18,.17,hemp,3,.66);for(let i=0;i<7;i++)M.ball(r(-.3,.3)*W,y+.06,L*.62*r(.75,1),.16,.09,.13,i%2?0x6f8f86:0x5f7f78,9,6)}
 return h
}

const shores={boxes:[[0,port.west,20,port.north+3],[0,port.east,20,port.south],[0,36.5,80,130],[43.6,53,port.north,130],[36.4,43.7,89.4,130],[35.9,37.1,68.9,72.5]],rounds:[[57.9,45.9,2.75]],hulls:[]}
const slipY=z=>quayLevel-clamp((94.2-z)*.19,0,1.72)
port.land=typeof lande==='object'?lande:null
const bank=(x,z)=>{
 const n=.5*sin(x*.31+z*.17)+.35*sin(x*.13-z*.29+2),sea=ease((x-57)/9)
 return z<68?port.land?mix(-1.72,-5.2,ease((38.8-z)/6)):mix(-1.72+7.4*ease((40.5-z)/19)*(1+.12*n),-4,sea):mix(-1.72+7*ease((z-97)/20)*(1+.14*n)*mix(.5,1,ease((x-14)/20)),-4,ease((x-53.5-.16*(z-88))/8))}
const hilltop=(x,z)=>max(bank(x,z),port.land?port.land.sol(x,z):-9)
if(port.land&&!R.software){const {H,rive,coin,nr,nt}=port.land;for(let j=0,i=0;j<nr;j++)for(let k=0;k<=nt;k++,i++){const [x,,z]=coin(k,j).map(Math.fround);if(x>25&&z>20&&z<160&&(x>rive(z)+2||z>(x>34.2?39.5:41)&&z<97))H[i]=min(H[i],-4.6);else if(x>33&&x<41&&z>38.6&&z<41.1)H[i]=min(H[i],x<34.2?-1.58:-1.63)}}
if(port.land){shores.boxes[1][2]=38;for(let z=18;z<40;z++){let a=20,b=60;for(let k=0;k<9;k++){const m=(a+b)/2;port.land.sol(m,z+.5)>seaLevel?a=m:b=m}shores.boxes.push([0,a,z,z+1])}}
soilWorks.push(N=>{
 const {dalle,herbe,terre,planche,galet,brique,pave}=soil,flat=(x,z)=>quayLevel-ground(x,z),pools=[[33.6,54.3,1.5],[30.6,64.6,1.4],[33.2,70.4,1.7],[31.2,78.6,1.5],[33.9,82.4,1.1],[39.5,46.8,1.3],[50.4,46.4,1.2],[46.4,88.7,1.3]]
 const soak=(x,z)=>{let k=.02;for(const [X,Z,r] of pools)k=max(k,.36*Math.exp(-((x-X)**2+(z-Z)**2)/(r*r)));return k}
 N.patch(strip(31.05,35.4,43.8,89.2),6,50,{a:dalle,uv:(u,v,x,z)=>[z,x-31.05],wet:(u,v,x,z)=>soak(x,z)+.13*ease((x-33)/2.4)})
 N.patch(strip(27.4,30.85,43.8,89.2),5,50,{a:pave,rang:9,uv:(u,v,x,z)=>[z,x],wet:(u,v,x,z)=>soak(x,z),blend:(u,v,x,z,e)=>.45*e*(1-u)})
 N.patch(strip(30.85,31.05,43.8,89.2),1,50,{a:brique,uv:(u,v,x,z)=>[z,.3+u*.2],c:0xf0dfd6})
 N.patch(strip(35.4,59.4,43.4,48.2),30,7,{a:dalle,uv:(u,v,x,z)=>[x,z-43.4],wet:(u,v,x,z)=>soak(x,z)+.12*ease((z-46)/2),blend:(u,v,x,z,e)=>.3*e*(1-v)})
 N.patch(strip(43.6,53.4,87.6,93),12,7,{a:dalle,uv:(u,v,x,z)=>[x,z],wet:(u,v,x,z)=>soak(x,z)+.03,blend:(u,v,x,z,e)=>.9*ease((v-.5)/.4)+.8*ease((u-.72)/.28)})
 N.patch(strip(35.2,36.4,87.4,96),2,9,{a:dalle,bord:null,uv:(u,v,x,z)=>[z,x],wet:.05,blend:(u,v)=>.7*ease((v-.6)/.4)})
 N.patch(strip(36.4,43.6,84.6,96),12,18,{a:galet,b:terre,uv:(u,v,x,z)=>[x,z],c:(u,v,x,z)=>z<90.2?0xb4bd98:0xfff2de,wet:(u,v,x,z)=>.02+.34*ease((91.6-z)/2),blend:(u,v)=>.7*ease((v-.86)/.14),lift:(x,z)=>slipY(z)-ground(x,z)+.01})
 for(const [x0,x1,z0,z1,n] of [[35.2,46.95,74.72,77.28,18],[46.95,51.65,73.7,78.3,8]])N.patch(strip(x0,x1,z0,z1),n,5,{a:planche,bord:null,uv:(u,v,x,z)=>[z,x],c:new T.Color(.92,1.06,1.40),wet:(u,v,x,z)=>.0+.2*(1-ease(min(v,1-v)/.24))+.16*Math.exp(-((x-42.5)**2+(z-75.7)**2)/1.6)+.18*Math.exp(-((x-49.6)**2+(z-77)**2)/1.2)})
 const land=(x,z)=>{const b=bank(x,z),s=port.land?port.land.sol(x,z):-99;return b-1.4*ease((s-b+.3)/.4)-ground(x,z)};N.patch(port.land?(u,v)=>[mix(25,64,u),mix(43.8,32.8,v)]:(u,v)=>[mix(12,68,u),mix(43.8,14,v**1.15)],26,port.land?6:16,{a:herbe,b:terre,blend:(u,v,x,z,e)=>.22+.3*e+.75*ease((x-56)/4),wet:-.4,lift:land,rang:5,contour:null})
 const north={a:herbe,b:terre,blend:(u,v,x,z,e)=>.2+.3*e+.75*ease((x-50-.12*(z-88))/5),wet:-.4,lift:land,rang:5,contour:null}
 N.patch(strip(12,35.3,88.6,96),9,4,north);N.patch(strip(43.7,70,88.6,96),12,4,north);N.patch((u,v)=>[mix(12,70,u),mix(96,134,v**1.2)],24,13,north)
})

quarter='quai'
chantier(M=>{const r=dice(191),q=quayLevel
 craft.seawall(M,port.west,port.south,port.west,port.north,r,{porte:[74.7-port.south,77.3-port.south]});craft.seawall(M,port.east-.2,port.south,port.west,port.south,r);craft.seawall(M,port.west,port.north,36.4,port.north,r);craft.seawall(M,43.6,port.north,52.6,port.north,r)
 craft.seawall(M,36.4,port.north+.07,36.4,95.4,r);craft.seawall(M,43.6,95.4,43.6,port.north+.07,r)
 for(const z of [50.6,55.2,61.6,66.4,80.6,84.6])M.at(port.west,0,z,-PI/2,()=>craft.mooring(M,0,q-.42,-.02));for(const x of [38.6,42.8,47,51.6,55.4])M.at(x,0,port.south,PI,()=>craft.mooring(M,0,q-.42,-.02))
 for(const [x,z,y] of [[port.west,64.4,-PI/2],[port.west,82.6,-PI/2],[45,port.south,PI]])M.at(x,q,z,y,()=>{for(const s of [-1,1])M.box(s*.24,-.55,-.09,.05,1.5,.05,iron);for(let i=0;i<5;i++)M.box(0,.02-i*.27,-.09,.46,.035,.035,iron)})
 for(let i=0;i<7;i++){const top=q+.06-i*.155,z=69.3+i*.46;M.box(36.52,(top-3.3)/2,z,1.14,top+3.3,.5,i>4?0x6f7a58:pick([0xc9b290,0xbba383],i),i>4?2:10,{soft:.2})}M.box(37.12,q-.75,70.7,.16,1.5,3.5,0xa08a6c,2)
 for(const z of [50.2,53.6,61.9,66,73.6,80,84.2])craft.bollard(M,35.56,z,q+.12);for(const x of [39.4,43.6,49.8,54.6])craft.bollard(M,x,48.22,q+.12);for(const x of [46,50.4])craft.bollard(M,x,87.62,q+.12)
 for(const [x,z,ry] of [[34.7,53.2,-2.5],[34.8,62.4,-2.2],[34.75,79.5,-2.8],[44.2,47.7,2.2],[50.4,47.6,2.5],[47,88.5,-.9]]){craft.coil(M,x,q,z,.27,hemp,4,ry);post(x,z,.26)}
 for(const z of [51.8,58.6,60,78.6,82])craft.pile(M,36.16,z,q-.08,.13);for(const x of [40.8,45.6,48.6,53])craft.pile(M,x,48.8,q-.08,.13)
 for(const [x,z] of [[29,64.2],[29,69.8],[34.3,86.2],[33.4,48.05],[41.4,48],[52.6,48],[46.2,88.2]])craft.lampPost(M,x,z,2.7)
 for(const s of [-1,1]){M.box(41.2,q-.13,76+s*1.24,11.9,.2,.16,0x7d5c40,3);M.box(49.3,q-.13,76+s*2.25,4.75,.2,.16,0x7d5c40,3)}M.box(51.6,q-.13,76,.16,.2,4.5,0x7d5c40,3);M.box(46.95,q-.13,76,.16,.2,4.5,0x7d5c40,3);M.box(43.4,q-.06,76,16.2,.1,2.3,0x3a2f2a,3,{skip:'t'})
 for(let i=0;i<8;i++)for(const s of [-1,1]){const x=36.7+i*2.05,wide=i>4,z=76+s*(wide?2.32:1.38),tall=i%2===0||wide;craft.pile(M,x,z,q+(tall?.78:.1),.13)}
 for(const s of [-1,1])for(let i=0;i<2;i++){const x=36.7+i*4.1;craft.rope(M,[x,q+.68,76+s*1.38],[x+4.1,q+.68,76+s*1.38],.16,.022,hemp,7)}for(const s of [-1,1])craft.rope(M,[46.95,q+.7,76+s*2.32],[51.05,q+.7,76+s*2.32],.17,.022,hemp,7)
 craft.lampPost(M,50.9,78,2.4);craft.barrel(M,50.9,74.2,.85);craft.trap(M,47.7,q,74.1,.3,.8);craft.trap(M,48.6,q,74,-.2,.8);craft.coil(M,47.6,q,77.8,.24,hemp,4,2.2);craft.basket(M,50.2,q,74.1,r,(x,y,z)=>{M.disc(x,y-.005,z,.205,0x454a34,0,14);let h=y+.012;for(const [id,L,u,w,c,suite] of [['bar',.47,-.010,-.076,.42],['maquereau',.45,.018,.062,.30+PI,1],['dorade',.40,.030,.005,1.92,1],['rouget',.35,-.040,.004,-.62]]){couche9(M,id,x+u,h,z+w,c,L,id==='rouget'?{rz:.13}:{});if(suite)h+=flanc9(id,L)*(id==='dorade'?.95:1.35)}});for(const [x,z,r] of [[47.7,74.1,.34],[48.6,74,.34],[47.6,77.8,.24],[50.2,74.1,.26],[50.9,74.2,.3]])post(x,z,r)
 for(const [x,z,k] of [[51.3,77.4,.12],[51.35,77.0,.07]])craft.oar(M,x,q,z,{rz:-k,c:0x2f7391})
})
chantier(M=>{const r=dice(193),q=quayLevel
 for(const [x,z,s] of [[28.8,55.7,.72],[28.74,56.5,.6],[29.42,56.2,.5],[29.7,79.4,.7],[34,85.4,.8]])craft.crate(M,x,z,s);for(const [x,z] of [[29.6,55],[30.3,54.7],[34.1,66.4],[28.95,84.5]])craft.barrel(M,x,z);craft.barrel(M,29.9,54.8,.85,q+.86)
 M.at(33.75,q,59.7,0,()=>{
  M.box(0,.09,0,2.9,.18,3.5,0x7a5838,3,{fade:.6});for(const x of [-1.25,1.25])for(const z of [-1.5,1.5]){M.box(x,2.3,z,.24,4.4,.24,0x7d5637,3,{fade:.7});M.box(x*.86,3.95,z,.13,1.15,.13,0x7d5637,3,{rz:x>0?.72:-.72})}
  for(const z of [-1.5,1.5]){M.box(0,4.4,z,2.9,.24,.24,0x7d5637,3);M.box(0,2.02,z,2.5,.2,.18,0x7d5637,3)}for(const x of [-1.25,1.25]){M.box(x,4.4,0,.24,.24,3.2,0x7d5637,3);M.box(x,1.05,0,.13,3,.13,0x7d5637,3,{rx:x>0?.95:-.95})}
  M.at(0,4.5,0,PI/2,()=>{const o=craft.roof(M,3.6,2.9,1.7,0x9a4a3a,r,{front:.35,back:.35,over:.35});for(const f of [-1,1])craft.gableWall(M,3.6,1.7,o,f*1.44,0xa9794c,11,f)})
  M.box(2.75,5.05,-1.5,5.7,.26,.28,0x8a6240,3,{rz:.3});M.box(1.95,3.35,-1.5,3.7,.2,.22,0x8a6240,3,{rz:.86});M.box(.2,2.6,-1.5,.3,5,.3,0x7d5637,3);M.cyl(5.32,5.72,-1.5,.24,.24,.14,iron,0,12,{rx:PI/2});M.cyl(5.32,5.72,-1.5,.1,.1,.34,brass,0,8,{rx:PI/2});craft.rope(M,[5.32,5.95,-1.5],[.2,4.95,-1.3],.05,.02,hemp,5);craft.rope(M,[.2,4.95,-1.3],[.1,2.4,-.4],.02,.02,hemp,3)
 });wall(33.75,59.7,2.7,3.3)
 for(const [x,z,k,t] of [[34.03,82.95,0,.1],[33.98,83.65,0,-.08],[34.03,84.35,0,.05],[33.98,83.3,1,0],[34.03,84.0,1,.12],[34,83.65,2,-.05]])craft.trap(M,x,q+.02+k*.36,z,PI/2+t,1.05);post(34.03,83.15,.5);post(34.03,84.15,.5)
 for(const [z,c,k] of [[73.95,0x6f8f86,1],[74.9,0xa8795a,-1]]){for(const s of [-1,1]){M.cyl(30.3+s*1.02,q+1.15,z,.045,.06,2.3,oldwood,3,7);M.box(30.3+s*1.02,q+.5,z+.28*k,.06,1.15,.06,oldwood,3,{rx:-.5*k})}M.cyl(30.3,q+2.18,z,.035,.035,2.3,oldwood,3,6,{rz:PI/2});craft.net(M,[29.32,q+2.12,z],[31.28,q+2.12,z],1.75,{belly:.22*k,c})}wall(30.3,74.05,2.16,.44,false);wall(30.3,74.8,2.16,.44,false)
 M.at(29.15,q,77.5,PI/2,()=>{for(const s of [-1,1]){M.cyl(s*.95,1.05,0,.045,.055,2.1,oldwood,3,6);M.box(s*.95,.06,0,.1,.12,.8,oldwood,3)}for(const y of [1.25,1.98])M.cyl(0,y,0,.028,.028,2,oldwood,3,5,{rz:PI/2});for(let i=0;i<13;i++){const y=i%2?1.25:1.98,x=-.84+i*.14;M.at(x,y-.24,.03,PI/2+.25*sin(i*3),()=>poisson9(M,['bar','maquereau','dorade'][i%3],{fin:0,long:.44}),{rx:-PI/2})}});wall(29.15,77.5,.44,2.04,false)
 craft.anchor(M,28.9,q+.1,70.9,1.15,{ry:-PI/2,rx:-.2});post(28.9,70.9,.4)
 M.at(33.8,q,64,.5,()=>{
  for(const s of [-1,1]){const w=[];for(let i=0;i<=14;i++){const a=i*tau/14;w.push([s*.52,.42+.4*sin(a),.4*cos(a)])}M.strand(w,()=>.035,0x7d5637,3,5);for(let i=0;i<4;i++)M.box(s*.52,.42,0,.03,.78,.05,0x8a6240,3,{rx:i*PI/4});M.cyl(s*.52,.42,0,.08,.08,.14,iron,0,8,{rz:PI/2});M.box(s*.4,.58,-.5,.06,.07,2.3,0x8a6240,3,{rx:.06})}
  M.box(0,.56,.1,.9,.06,1.3,plank,11);for(const s of [-1,1])M.box(s*.44,.76,.1,.05,.34,1.3,0x9a6a40,11);M.box(0,.76,.74,.9,.34,.05,0x9a6a40,11);for(let i=0;i<9;i++)couche9(M,['bar','rouget','dorade'][i%3],r(-.32,.32)*.7,.62+r(.12),r(-.35,.6)*.85,r(6),.42)});post(33.8,64,.7)
 for(const [x,z,s] of [[39.28,44.86,.7],[39.92,44.88,.52],[35.40,44.82,.5],[51.17,45.02,.56],[46.2,45.1,.6]])craft.crate(M,x,z,s);for(const [x,z] of [[34.1,45.2],[34.8,45],[50.52,45.08],[45.3,45]])craft.barrel(M,x,z);craft.barrel(M,34.45,45.1,.85,q+.86);for(const [x,z,c] of [[39.62,45.42,0xd9bf8e],[40.12,45.36,0xc9a878],[51.2,45.48,0xd9bf8e]])craft.sack(M,x,z,c);craft.crate(M,39.36,44.84,.55,q+.7,.4)
 for(let k=0;k<3;k++)for(let i=0;i<4-k;i++)M.cyl(45.1+i*.5+k*.25,q+.24+k*.42,91.2,.23,.25,3.4,i%2?0xb08c68:0x9a7558,grain.ecaille,9,{rx:PI/2,ry:r(-.03,.03)});for(let i=0;i<7;i++)M.box(48.7,q+.08+i*.11,91.6+r(-.05,.05),.9,.09,3,i%2?0xc99c68:0xb98a58,3,{ry:r(-.04,.04)});for(const [x,z,s] of [[50.4,88.6,.62],[51.1,89.1,.5]])craft.crate(M,x,z,s);craft.trap(M,49.2,q+.02,88.7,.4);craft.trap(M,49.3,q+.38,88.7,.2)
})
wall(39.6,44.86,1.3,.72,false);for(const [x,z,r] of [[34.4,45.1,.62],[50.9,45.15,.64],[45.7,45.1,.75]])post(x,z,r)

const quayRow=(list,o)=>chantier(M=>{for(const [x,z,turn,fn] of list)M.at(x,quayLevel,z,turn,()=>fn(M))},o)
const houseHere=o=>M=>buildHouse(M,{d:4.8,ivy:false,...o})
quayRow([[31.2,44.2,PI,houseHere({seed:44,w:4.8,floors:3,wall:0xf3c8a4,shutter:0x2f7391})],[36.7,44.2,PI,M=>buildStore(M,{seed:7,w:6,wall:0xe2c092,tile:0xa8452d,crest:enseigne11})]])
quayRow([[42.3,44.2,PI,houseHere({seed:29,w:4.6,floors:2,wall:0xcfe0dc,plan:'long',barrel:false})],[48,44.2,PI,M=>buildStore(M,{seed:12,w:6.2,brick:true,tile:0x4a6d94,door:0x35566a})],[53.5,44.2,PI,houseHere({seed:51,w:4.5,floors:2,wall:0xf6e2b4,barrel:false})]])
quayRow([[31.5,88.9,0,houseHere({seed:47,w:5,floors:3,wall:0xd6dfe6,shutter:0xc9553c,barrel:false})],[49.4,94.4,0,houseHere({seed:62,w:4.4,floors:1,wall:0xf4e4c8,tile:0x62717f,plan:'long',barrel:false})]],{cast:false})
for(const [x,w,brique,g] of [[36.7,6,false,'saline'],[48,6.2,true,'voiles']]){chantier(M=>M.at(x,quayLevel,44.2,PI,()=>{magasin11.vues[g]={lots:reserve11(M,-w*.13,g)};grenier11(M,3.3+.2+2.6*.46,brique?0:-.22,g);if(brique)M.at(48-36.7,3.42,-.41,0,()=>poissonsEnseigne11(M))}),{cast:false})
 works.push(()=>{const m=magasin11.vues[g].m=town.children.at(-1);montres9.push({m,x,z:44.2,phi:PI})})}
for(const [x,z,w,d] of [[31.2,41.8,5,4.8],...murs11(36.7,6),[42.3,41.8,4.8,4.8],...murs11(48,6.2),[53.5,41.8,4.7,4.8],[31.5,91.3,5.2,4.8],[49.4,96.8,4.6,4.8],[27.5,47.2,1.2,5.4],[27.5,86.6,1.2,4.6],[28.4,44.18,.74,.48],[28.5,89.08,.94,.24]])wall(x,z,w,d);post(28.52,44.6,.15)
chantier(M=>{const r=dice(197),q=quayLevel
 for(const [z,w,c,poterne] of [[47.2,5.6,0x35566a,true],[86.6,4.8,0x7a4a34,false]])M.at(28.1,q,z,-PI/2,()=>{const f=M.n,i0=M.idx.length;M.box(0,2,.55,w,4,1.1,0xd2bb98,2,{fade:.8})
  let a=-w/2-.05;if(poterne){for(const v of vides11())creuser8(M,i0,v);a=venelle11.d;M.box((a-w/2-.05)/2,3.98,.13,a+w/2+.05,.16,.50,limestone,10)}M.box((a+w/2+.05)/2,3.98,.5,w/2+.05-a,.16,1.24,limestone,10)
  for(let i=0;i<5;i++){const x=-w/2+(i+.5)*w/5,e=poterne&&!i?.36:.5;M.box(x,4.25,e/2+.05-(e<.5?.03:0),w/9,.62,e,0xe0caa6,2)}
  craft.door(M,0,1.7,2.7,c,r,{arch:true});if(poterne){craft.ivy(M,-2.05,2.45,1.5,1.35,r,0xffffff);craft.ivy(M,2.25,.2,.9,3.5,r,0xffffff)}else craft.ivy(M,-w*.3,.2,1.4,3.4,r,0xffffff);craft.bracketLamp(M,1.35,2.4);M.glaze(f,(X,Y)=>mix(.66,1,ease((Y-q)/1.1)));if(poterne)venelle(M,r)})
 M.at(28.52,q,88.98,0,()=>porteDeJardin11(M,.94,r))
 for(const [x,l] of [[33.65,.5],[39.86,.4],[44.75,.7],[51.18,.6],[56,1.4]])M.box(x,q+2.4,41.6,l,5,.4,0xc4ae90,2)
  const ty=q;if(typeof tour11!=='function'){tower(M,57.9,45.9,8.6,2.05,0xa8452d,q);M.at(57.9,ty,45.9,0,()=>{
  M.lathe(0,0,0,[[2.62,-2.4],[2.5,.1],[2.3,.5]],0xbda788,2,16);for(const y of [3,5.9])M.lathe(0,y,0,[[2.1,-.1],[2.2,0],[2.1,.1]],limestone,2,16)
  M.at(-2.05,0,.55,PI/2+.26,()=>craft.door(M,0,1,2.1,0x35566a,r,{arch:true,steps:1}));for(const [a,y] of [[-.3,4.4],[-1.7,4.4],[.9,4.4],[-1,2.2]])M.at(2.04*sin(a),y,-2.04*cos(a),-a,()=>craft.window(M,0,0,.42,.86,r,{stone:true,cols:1,rows:3,sill:false,rond:true}))
  M.box(0,4.3,2.12,.5,.95,.12,0x6f7d92,0,{glow:.8});for(const s of [-1,1])M.box(s*.32,4.3,2.16,.13,1.1,.14,limestone,2)
  craft.banner(M,0,3.7,.9,1.6,0x1f4d9c,m=>craft.sun(m,.6))})
 M.at(57.9,ty+3.3,48.0,PI,()=>craft.bracketLamp(M,0,0,.5))}
 for(const [x,z,k] of [[60.4,47.2,1.5],[61.7,45.6,1.7],[60.9,43.4,1.8],[62.9,47.6,1.3],[64.2,46.6,1.5],[65.6,48.1,1.2],[63.4,44.1,1.9],[66.9,47.4,1.2],[68,48.9,1.1],[59.7,49,.9],[62.2,49.2,.8],[65,42.6,1.6]])craft.rock(M,x,seaLevel+.12,z,k,r);for(const [x,z] of [[68.3,49],[66.2,47.8],[64,46.9]])M.at(x,seaLevel+.8,z,x,()=>{M.cyl(0,1,0,.06,.09,2.6,oldwood,3,6);M.box(0,2.2,0,.5,.1,.1,x>68?0xc5452f:0xf6ead0,3)})
},{});wall(57.9,45.9,4.4,4.4)
for(const [x,z,k] of [[60.4,47.2,1.5],[61.7,45.6,1.6],[62.9,47.6,1.3],[64.2,46.6,1.4],[65.6,48.1,1.1],[66.9,47.4,1.1],[68,48.9,1],[59.7,49,.85],[62.2,49.2,.8]])shores.rounds.push([x,z,k*.92])

chantier(M=>{const r=dice(199),q=quayLevel
 M.at(40,slipY(91.6)+.34,91.9,PI,()=>{
  const h=buildHull(M,{L:3.5,W:1.28,H:1.06,draft:.62,c:0xc99c68,band:0xd9b07a,rail:0xb98a58,under:0xb98a58,n:16,k:7,stern:.5,sheer:.5,deck:.12,wood:0xb98a58})
  for(let i=0;i<9;i++){const u=-.72+i*.175,w=h.wide(u)*.93,y0=h.deckAt(u),y1=h.rim(u)+.62;for(const s of [-1,1])M.strand([[0,y0-.02,u*3.5],[s*w*.72,y0+.05,u*3.5],[s*w*.98,mix(y0,y1,.4),u*3.5],[s*w*1.03,y1,u*3.5]],()=>.05,0xb0824f,3,5)}
  for(const s of [-1,1]){M.strand(Array.from({length:9},(_,i)=>{const u=-.72+i*.175;return [s*(h.wide(u)*.97+.04),h.rim(u)+.42,u*3.5]}),()=>.045,0xd1a770,3,4);for(let i=0;i<5;i++){const u=-.6+i*.3,x=h.wide(u);M.box(s*(x+.62),.12,u*3.5,.13,2.05,.13,0x8a6240,3,{rz:s*.62});M.box(s*(x+1.2),-.72,u*3.5,.42,.12,.42,0x7a5838,3)}}
  for(let i=0;i<6;i++)M.box(0,-.86,-2.9+i*1.15,.95,.42,.34,0x7a5838,3)
 },{rx:-.12});post(40,91.6,1.9,true,1.9);post(40,89.4,1.3,true,1.3);post(40,94,1.4,true,1.4)
 for(const x of [38.2,41.8])M.box(x,slipY(90)-.02,90,.24,.2,10.4,0x7a5a40,3,{rx:-.188})
 M.at(42.5,slipY(89.9)+.36,89.9,2.72,()=>buildSmack(M,{L:1.65,W:.62,H:.46,c:0xc5452f,band:0xf6ead0,mast:false,load:0,seed:8}),{rx:.17,rz:.26})
 M.at(40,q,97.4,0,()=>{for(const x of [-3.9,-1.3,1.3,3.9])for(const z of [-2.2,2.2]){M.box(x,1.75,z,.26,3.5,.26,0x7d5637,3,{fade:.6});M.box(x,.12,z,.5,.24,.5,0xb7a48b,2)}for(const z of [-2.2,2.2]){M.box(0,3.5,z,8.6,.26,.26,0x7d5637,3);for(const x of [-3.9,-1.3,1.3,3.9])for(const s of [-1,1])if(abs(x+s*.6)<4.2)M.box(x+s*.42,3.05,z,.12,1.15,.12,0x7d5637,3,{rz:s*.72})}
  M.at(0,3.6,0,PI/2,()=>{const o=craft.roof(M,4.9,8.3,2.1,0x8a4a38,r,{front:.4,back:.4,over:.6});for(const f of [-1,1])craft.gableWall(M,4.9,2.1,o,f*4.05,0xa9794c,11,f)});M.box(0,1.7,2.32,7.9,3.4,.1,0x9a6f45,11);for(let i=0;i<5;i++)M.box(-3+i*1.5,1.7,2.24,.1,3.4,.1,0x7d5637,3)
  M.box(-2.5,.86,.9,2.1,.1,.8,plank,3);for(const x of [-3.3,-1.7])M.box(x,.42,.9,.12,.84,.7,0x7d5637,3);for(let i=0;i<4;i++)M.cyl(-3.1+i*.4,1,.9,.025,.03,.5,i%2?iron:0xb98d5c,3,5,{rz:PI/2,ry:i});for(let i=0;i<6;i++)M.box(2.6,.7+i*.24,1.95,2.3,.07,.36,i%2?0xc99c68:0xb98a58,3);for(const s of [-1,1])M.box(2.6+s*.9,1.2,1.95,.1,2.4,.4,0x7d5637,3)
  for(let i=0;i<5;i++)craft.oar(M,-3.7+i*.24,0,2.1,{rx:.05,c:[0x2f7391,0xc5452f,0xf6ead0][i%3]});craft.lampBody(M,0,3.05,-1.9,1.1);M.cyl(0,3.4,-1.9,.012,.012,.4,iron,0,4)})
 for(const s of [-1,1])wall(40+s*3.9,97.4,.5,5);wall(40,99.7,8.4,.6)
 M.at(45.6,q,89.2,0,()=>{for(let i=0;i<8;i++){const a=i*tau/8;M.ball(.42*sin(a),.08,.42*cos(a),.15,.12,.14,0x8a7f74,2,6,{bump:.2})}M.lathe(0,.34,0,[[.0,0],[.26,.05],[.36,.24],[.35,.42],[.39,.46]],0x2a2830,0,12);M.disc(0,.74,0,.33,0x141216,0,12);for(let i=0;i<3;i++){const a=i*tau/3;M.cyl(.3*sin(a),.75,.3*cos(a),.022,.028,1.7,iron,0,5,{rx:-.2*cos(a),rz:.2*sin(a)})}for(let i=0;i<5;i++)M.ball(.16*sin(i*2),.16,.16*cos(i*2),.09,.13,.09,i%2?0xff8a2a:0xffc24a,0,6,{glow:-1.5})});post(45.6,89.2,.5)
},{cast:false})
fires.push([{x:45.6,y:quayLevel+.35,z:89.2}])

quarter='large'
chantier(M=>{const r=dice(23)
 for(let i=0;i<24;i++){const a=r(tau),q=3+r(3.6);craft.rock(M,58+q*sin(a),seaLevel+.05,92+q*cos(a),r(.9,1.9),r)}M.ball(58,seaLevel+.15,92.4,4.6,2.3,4.4,0x86985a,8,14,{bump:.1,shade:.3})
 for(const [x,z,k] of [[53.4,88.2,1.1],[54.6,87.6,1.2],[55.6,88.6,1.4],[52.9,87.7,.7],[56,86.7,.9],[54,86.6,.7],[62.6,96,1.5],[61,98.4,1.7],[60,101,1.8],[58.4,104,2]])craft.rock(M,x,seaLevel+.2,z,k,r)
 M.at(58,-.6,92,0,()=>{
  M.lathe(0,-.9,0,[[2.5,-.9],[2.35,.5],[2.2,.62],[2,.66],[1.9,1]],0xc9b494,2,18)
  for(let i=0;i<6;i++)M.lathe(0,i*1.9,0,[[1.78-i*.14,0],[1.64-i*.14,1.9]],i%2?0xc9402f:0xf8f0e0,1,20);for(let i=0;i<4;i++){const a=-2.4+i*1.2,y=2.2+i*2.35,R0=1.805-y*.0737;M.at(R0*sin(a),y,-R0*cos(a),-a,()=>craft.window(M,0,0,.36,.66,r,{stone:true,cols:1,rows:2,sill:false}))}
  M.lathe(0,10.8,0,[[.95,-.1],[1.2,.3],[1.6,.62],[1.66,.72],[1.66,.86],[1.1,.88]],0xe0c8a0,2,20);for(let i=0;i<10;i++){const a=i*tau/10;M.box(1.28*sin(a),11.2,-1.28*cos(a),.14,.42,.3,0xcdb48c,2,{ry:-a})}
  for(let i=0;i<14;i++)M.cyl(1.52*sin(i*tau/14),12,1.52*cos(i*tau/14),.025,.025,.7,iron,0,4);for(const y of [12,12.34])M.lathe(0,y,0,[[1.5,-.025],[1.54,0],[1.5,.025]],iron,0,20)
  M.lathe(0,11.7,0,[[.74,0],[.74,1.6]],0xfff0b8,0,14,{glow:1.6});for(let i=0;i<8;i++)M.cyl(.77*sin(i*PI/4),12.5,.77*cos(i*PI/4),.035,.035,1.6,iron,0,4);for(const y of [11.72,12.5,13.3])M.lathe(0,y,0,[[.77,-.04],[.8,0],[.77,.04]],iron,0,14)
  M.lathe(0,13.3,0,[[1.12,-.06],[1.02,.06],[.82,.5],[.34,1.05],[.1,1.3],[.14,1.46],[.03,2]],0x9e3428,0,16);craft.pennon(M,0,15.1,0,.9,.26,0xffc84a,[.45,-.9])
  M.at(0,0,0,.5,()=>craft.door(M,0,.95,2,0x28506f,r,{arch:true,steps:2}),{});for(let i=0;i<9;i++)M.box(-1.6-i*.42,-.55-i*.13,-1.2-i*.34,.9,.2,1.5,0xc9b08a,10,{ry:.7})
 })
 for(const [x,z,s] of [[60.4,95.4,.9],[55.6,95.8,1]])craft.pine(M,x,seaLevel+1.7,z,s,r)
 for(const [X,Z,k,n] of [[74,57,1,9],[88,80,1.35,8],[80,36,1.2,8],[92,58,.8,5]]){for(let i=0;i<n;i++){const a=i*tau/n+r(.5),q=2.6*k*r(.6,1.1);craft.rock(M,X+q*sin(a),seaLevel,Z+q*cos(a),k*r(1.1,2),r,0x93887e,7)}M.ball(X,seaLevel+.5*k,Z,2.9*k,1.75*k,2.7*k,0x7f9a55,8,11,{bump:.12,shade:.35});for(let i=0;i<3;i++)craft.pine(M,X+r(-1.5,1.5)*k,seaLevel+1.9*k,Z+r(-1.5,1.5)*k,k*r(.75,1.05),r)}
 M.at(74,seaLevel+1.8,57,.5,()=>{M.lathe(0,0,0,[[1.35,-.6],[1.2,.3],[1.12,3.4]],0xc7b08c,2,12);for(let i=0;i<8;i++){const a=i*tau/8,h=[.9,.3,1.4,.6,0,.2,1.1,.5][i];if(h)M.box(1.02*sin(a),3.4+h/2,1.02*cos(a),.7,h,.3,0xbda582,2,{ry:a})}M.box(0,1,-1.16,.6,1.4,.2,0x3a3036)})
},{cast:false});for(const [X,Z,q] of [[58,92.4,5.6],[54.6,88,2],[61,98,2.4],[74,57,3.4],[88,80,4.4],[80,36,4],[92,58,2.7]])shores.rounds.push([X,Z,q])
wall(58,92,4.4,4.4)
quarter='quai'
chantier(M=>{const r=dice(71)
 for(const [x,z,s] of [[33.4,37.4,1.5],[29.5,34,1.9],[39.6,36.6,1.7],[45,37,1.4],[51,36,1.8],[56,38.6,1.3],[36.4,31,2.1],[47.5,30.6,2.2],[24,37.5,1.6],[59.6,40.8,1.1],[54,31,1.9],[25.4,97,1.5],[29.5,100.5,1.8],[34.4,103.5,1.5],[43,105,2],[50,103,1.6],[53.6,99.4,1.2],[38,110,2.2],[47,111,2.1],[31,112,2.2],[56,101.5,1.1],[23,104,1.9]])if(hilltop(x,z)>seaLevel+.1)craft.pine(M,x,hilltop(x,z)-.1,z,s,r,r(.9,1.35))
 for(const [x,z,k] of [[58.6,42.6,1.2],[60,40.6,1.5],[60.6,37,1.8],[61.4,33,2],[53,98.6,1.2],[55.4,97.4,1.3],[56.8,100,1.5],[46.2,94,.6],[53.4,93.2,.8]])craft.rock(M,x,bank(x,z)+.1,z,k,r)
 for(const [x,z] of [[45.6,95.6],[52.8,95],[53.6,91],[34.7,95],[34.4,97.6]])for(let i=0;i<3;i++)futaie.boule(M,x+r(-.7,.7),quayLevel+.45,z+r(-.7,.7),r(.5,.8),r(.5,.8),r(.5,.8),i%2?0x5f8a3e:0x78a34a,13)
},{cast:false});works.push(()=>{town.children.at(-1).userData.dry=true})

quarter='large'
const swell={value:1}
function floatMaterial(){
 const m=cityMaterial();if(!layered)return m
 const base=m.onBeforeCompile;m.customProgramCacheKey=()=>'heaumebourg-flot'
 m.onBeforeCompile=s=>{base(s);s.uniforms.uSwell=swell;s.vertexShader=s.vertexShader.replace('attribute vec3 uvw;','attribute vec3 uvw;attribute vec4 joint;uniform float uSwell;').replace('#include <project_vertex>',`if(joint.z>0.){float s=joint.x*1.7+joint.y;vec3 q=transformed-vec3(joint.x,${seaLevel.toFixed(1)},joint.y);vec2 f=vec2(sin(joint.w),cos(joint.w));
   float roll=.030*sin(uTime*.85+s*2.)+.012*sin(uTime*1.63+s),pitch=.013*sin(uTime*.7+s),up=.055*sin(uTime*.9+s);transformed+=joint.z*uSwell*(cross(vec3(f.x*roll+f.y*pitch,0.,f.y*roll-f.x*pitch),q)+vec3(0.,up,0.));}
   #include <project_vertex>`)};return m
}
const fleet=[
 [38.75,55.9,0,5.7,1.75,M=>buildNave(M,{L:5.7,W:1.78,H:1.65,half:true})],
 [46.7,51.25,PI/2,4.9,1.5,M=>buildNave(M,{L:4.9,W:1.5,H:1.45,c:0x55694f,band:0xe3c27a,sail:0xe9d3a6,flag:0xc52323,shields:[0xe3c27a,0x2f7391],lateen:true,seed:9})],
 [38.35,71,.06,2.2,.75,M=>buildSmack(M,{L:2.2,W:.76,c:0xe9b23a,band:0x2f7391,sail:0xb5482f,seed:4})],
 [41.4,78.55,PI/2+.04,2.4,.8,M=>buildSmack(M,{L:2.4,W:.82,c:0x2f7391,band:0xf6ead0,sail:0xd9a066,seed:5})],
 [44.9,73.3,-PI/2+.05,2.1,.74,M=>buildSmack(M,{L:2.1,W:.74,c:0xd0563c,band:0xf6ead0,sail:0x5d7f8f,seed:6})],
 [37.2,82.2,-.05,1.9,.66,M=>buildSmack(M,{L:1.9,W:.66,H:.5,c:0x4f7f63,band:0xe9c25a,mast:false,seed:7})],
 [50.6,63.4,.95,2.7,.9,M=>buildSmack(M,{L:2.7,W:.92,H:.66,c:0x7a3f52,band:0xf0c77a,sail:0xf0e2c0,seed:11})],
 [54,82.2,-.7,2.5,.85,M=>buildSmack(M,{L:2.5,W:.86,H:.62,c:0x3c5f86,band:0xe9e2cc,sail:0xc05a3a,seed:12})]]
const ties=[[0,35.56,61.9,1.0,1.1,4.9],[0,35.56,50.2,1.15,1.35,-5.2],[0,35.56,53.6,1.55,1.1,-1.4],[1,43.6,48.22,1.1,1.1,-4.3],[1,49.8,48.22,1.3,1,1.2],[1,54.6,48.22,.8,1.15,4.2],[2,35.56,73.6,-.3,.66,-1.9],[3,43.05,77.3,-.5,.5,1.7],[4,42.85,74.6,.4,.5,1.6],[5,35.56,84.2,-.3,.45,1.6]]
const buoys=[[48.4,60.4,0xc5452f],[56.4,79.6,0xe9b23a],[43,66.4,0xc5452f],[59.4,60,0xe9b23a]];let floatSkin=null,smacks=null
for(const part of [[0,1],[2,3,4,5,6,7]])works.push(()=>{
 const M=new Mason(true);works.unshift(...part.map(i=>()=>{const [x,z,turn,,,make]=fleet[i];M.limb=[x,z,1,turn];M.at(x,seaLevel,z,turn,()=>make(M))}),()=>{
  for(const [i,x,z,X,Y,Z] of ties.filter(q=>part.includes(q[0]))){const [bx,bz,turn]=fleet[i],a=[x,quayLevel+.42,z],b=[bx+X*cos(turn)+Z*sin(turn),seaLevel+Y,bz-X*sin(turn)+Z*cos(turn)],from=M.n;M.limb=[bx,bz,0,turn];craft.rope(M,a,b,.16*hypot(b[0]-a[0],b[2]-a[2])*.35,.024,hemp,9);if(M.J)for(let k=from;k<M.n;k++)M.J[k*4+2]=floor((k-from)/5)/9}
  if(part[0])for(const [x,z,c] of buoys){M.limb=[x,z,1,0];M.at(x,seaLevel,z,0,()=>{M.lathe(0,0,0,[[.05,-.3],[.24,-.1],[.27,.08],[.18,.26],[.06,.36],[.05,.62]],c,0,10);M.lathe(0,.02,0,[[.268,-.045],[.285,0],[.268,.045]],0xf6ead0,0,10);M.lathe(0,.66,0,[[.05,-.03],[.075,0],[.05,.03]],iron,0,7)})}
  const m=M.build(town,{material:floatSkin??=floatMaterial(),cast:false});m.userData.q='large';if(part[0])smacks=m
 })
})
for(const [x,z] of buoys)shores.rounds.push([x,z,.2])
for(const [x,z,turn,l,w] of fleet)shores.hulls.push([x,z,l,w,turn]);for(let i=0;i<8;i++)for(const s of [-1,1])shores.rounds.push([36.7+i*2.05,76+s*(i>4?2.32:1.38),.13])
for(const k of [-1,0,1])post(38.75,55.9+k*3.6,2,true,1.9);for(const k of [-1,0,1])post(46.7+k*3,51.25,1.75,true,1.6)

const brine={mesh:null,mat:null,rt:null,cam:null,shore:null,on:0,frame:0,plane:new T.Plane(),clip:new T.Vector4(),q:new T.Vector4()}
const shoreBox=port.land?[28,20,64,88]:[28,36,64,72],shoreGrid=[160,180]
function shoreMap(px,from,to){
 const [X,Z,W,D]=shoreBox,[w,h]=shoreGrid
 for(let j=from;j<to;j++)for(let i=0;i<w;i++){const x=X+(i+.5)*W/w,z=Z+(j+.5)*D/h;let d=8
  for(const [a,b,c,e] of shores.boxes)d=min(d,hypot(max(a-x,0,x-b),max(c-z,0,z-e)));for(const [a,b,r] of shores.rounds)d=min(d,hypot(x-a,z-b)-r)
  for(const [a,b,l,n,t] of shores.hulls){const dx=x-a,dz=z-b,u=(dx*sin(t)+dz*cos(t))/l,v=(dx*cos(t)-dz*sin(t))/n,k=hypot(u,v);d=min(d,(k-1)*hypot(u*l,v*n)/max(k,.01))}
  px[j*w+i]=255*clamp(d/8)}
}
const shoreTexture=px=>{const [w,h]=shoreGrid,t=new T.DataTexture(px,w,h,T.RedFormat);t.minFilter=t.magFilter=T.LinearFilter;t.unpackAlignment=1;t.needsUpdate=true;return t
}
const stillWater=()=>{const t=new T.DataArrayTexture(new Uint8Array(40).fill(128).map((v,i)=>i%4===2?0:v),1,1,10);t.format=T.RGBAFormat;t.needsUpdate=true;return t}
function seaMaterial(){
 const m=new T.ShaderMaterial({fog:true,uniforms:{...T.UniformsUtils.clone(T.UniformsLib.fog),uTime:airs.uTime,uNight:airs.uNight,uDusk:airs.uDusk,uSol:{value:stillWater()},uShore:{value:brine.shore},uPlane:{value:null},uOn:{value:0},uSize:{value:new T.Vector2(1,1)},uMiroir:{value:new T.Matrix4()},uSun:{value:new T.Vector3(0,1,0)},uTurn:{value:new T.Vector2(gC,gS)},uBox:{value:new T.Vector4(...shoreBox)}},
  vertexShader:`varying vec3 w;varying vec2 q;varying vec4 vMir;uniform float uTime;uniform mat4 uMiroir;
   #include <fog_pars_vertex>
   void main(){vec3 p=position;q=p.xz;float k=smoothstep(60.,14.,distance(q,vec2(44.,68.)));p.y+=k*(.030*sin(q.x*.52+uTime*.9)+.028*sin(q.y*.63-uTime*.72+q.x*.21)+.016*sin(q.x*1.1+q.y*.9+uTime*1.3));vMir=uMiroir*modelMatrix*vec4(position,1.);vec4 g=modelMatrix*vec4(p,1.);w=g.xyz;vec4 mvPosition=viewMatrix*g;gl_Position=projectionMatrix*mvPosition;
   #include <fog_vertex>
   }`,
  fragmentShader:`precision highp sampler2DArray;varying vec3 w;varying vec2 q;varying vec4 vMir;uniform sampler2DArray uSol;uniform sampler2D uShore,uPlane;uniform float uTime,uNight,uDusk,uOn;uniform vec2 uSize,uTurn;uniform vec3 uSun;uniform vec4 uBox;
   #include <fog_pars_fragment>
   vec4 swell(vec2 p,float s,vec2 v){vec4 t=texture(uSol,vec3((p+v*uTime)/s,9.));return vec4(t.rg-.5,t.b,t.a);}
   vec3 skyTone(float y){y=clamp(y,0.,1.);vec3 d=mix(vec3(.78,.87,.92),vec3(.22,.52,.88),pow(y,.5)),e=mix(vec3(1.,.60,.38),vec3(.42,.42,.66),pow(y,.55)),n=mix(vec3(.10,.15,.30),vec3(.02,.035,.10),y);return mix(mix(d,e,uDusk),n,uNight);}
   void main(){
    vec3 v=cameraPosition-w;float far=length(v);v/=far;
    float d=texture(uShore,(q-uBox.xy)/uBox.zw).r*8.,open=smoothstep(50.,66.,q.x);
    vec4 a=swell(q,7.,vec2(.36,.20)),b=swell(q.yx,3.1,vec2(-.20,.31)),c=swell(q,19.,vec2(.55,-.30)),e=swell(q*mat2(.8,-.6,.6,.8),1.45,vec2(.18,-.22));
    vec2 g=a.xy*1.05+b.yx*.62+c.xy*1.2+e.xy*.34*smoothstep(26.,6.,far);float amp=mix(.30,.52,open)*mix(1.,.30,smoothstep(12.,80.,far));
    vec2 n2=vec2(g.x*uTurn.x+g.y*uTurn.y,-g.x*uTurn.y+g.y*uTurn.x)*amp;vec3 n=normalize(vec3(-n2.x,1.,-n2.y));
    float graze=1.-clamp(dot(n,v),0.,1.),F=.035+.965*pow(graze,mix(4.2,3.4,open));vec3 r=reflect(-v,n);r.y=abs(r.y);
    vec3 sky=skyTone(r.y),mirror=sky;
    if(uOn>.01){vec2 uv=vMir.xy/vMir.w*.5+.5;vec3 side=normalize(cross(vec3(0.,1.,0.),v));float across=dot(vec3(n.x,0.,n.z),side),along=dot(vec3(n.x,0.,n.z),normalize(vec3(v.x,0.,v.z)));vec2 k=vec2(across,along)*vec2(.10,.17);
     // Trois lectures étirées vers le bas : un reflet d'eau s'allonge.
     vec3 m=texture(uPlane,uv+k).rgb*.46+texture(uPlane,uv+k*1.5+vec2(0.,.010)).rgb*.31+texture(uPlane,uv+k*2.1+vec2(0.,.026)).rgb*.23;mirror=mix(sky,m,uOn);}
    vec3 deep=mix(mix(vec3(.018,.150,.235),vec3(.070,.110,.215),uDusk*.7),vec3(.006,.018,.052),uNight),shallow=mix(mix(vec3(.075,.375,.390),vec3(.200,.270,.330),uDusk*.7),vec3(.018,.055,.095),uNight);
    float h=a.w*.5+c.w*.5;vec3 body=mix(shallow,deep,smoothstep(0.,mix(5.5,3.,open),d+open*3.))*(.72+.56*h);body+=mix(vec3(.02,.13,.11),vec3(.0,.02,.03),uNight)*pow(clamp(h*1.25-.2,0.,1.),2.5);
    vec3 col=mix(body,mirror,clamp(F,0.,.94));
    // Chemin de lumière : le soleil au-dessus du large, la lune la nuit.
    vec2 fine=n2*1.7+vec2(e.x*uTurn.x+e.y*uTurn.y,-e.x*uTurn.y+e.y*uTurn.x)*.5*smoothstep(60.,10.,far);vec3 half1=normalize(uSun+v);float gl=pow(max(dot(normalize(vec3(-fine.x,1.,-fine.y)),half1),0.),mix(150.,420.,uNight)),broad=pow(max(dot(n,half1),0.),26.);
    vec3 fire=mix(mix(vec3(1.,.93,.76),vec3(1.,.56,.26),uDusk),vec3(.62,.74,1.),uNight);col+=fire*(gl*mix(2.4,1.3,uNight)+broad*mix(.10,.06,uNight));
    // Écume : un liseré qui respire contre les murs, de la dentelle au large sur les crêtes.
    float lace=texture(uSol,vec3((q+g*.35)/2.3+vec2(uTime*.012,-uTime*.008),9.)).b,breath=.5+.5*sin(uTime*.85+q.x*.55+q.y*.42+a.w*5.),edge=smoothstep(.16+.40*breath,.0,d-.03),ring=smoothstep(.12,.0,abs(d-.35-.6*fract(uTime*.13+b.w*.6)))*(1.-fract(uTime*.13+b.w*.6))*.55;
    float crest=open*smoothstep(.60,.78,c.w*.6+a.w*.4)*lace*smoothstep(60.,20.,far);float foam=clamp(edge*(.34+lace*.95)+ring*lace*step(d,1.6)+crest*.55,0.,1.);
    col=mix(col,mix(mix(vec3(.90,.95,.96),vec3(1.,.82,.70),uDusk*.7),vec3(.20,.26,.40),uNight),foam*.88);
    gl_FragColor=vec4(col,1.);
    #include <colorspace_fragment>
    #include <fog_fragment>
   }`});return m
}
quarter='large'
works.push(()=>{
 if(!layered){const sea=new T.Mesh(new T.PlaneGeometry(150,260,1,1).rotateX(-PI/2).translate(103,0,80),waterMaterial());sea.position.y=seaLevel;town.add(sea);return}
 const spread=(n,c,a,k)=>Array.from({length:n+1},(_,i)=>{const u=i/n*2-1;return c+a*u+k*Math.sign(u)*abs(u)**5}),X=spread(46,50,24,74),Zs=spread(50,68,30,92),P=[],I=[];for(const z of Zs)for(const x of X)P.push(x,0,z)
 for(let j=0;j<50;j++)for(let i=0;i<46;i++){const o=j*47+i;I.push(o,o+47,o+1,o+1,o+47,o+48)}
 const px=new Uint8Array(shoreGrid[0]*shoreGrid[1]);works.unshift(...[0,1,2,3].map(k=>()=>shoreMap(px,k*45,k*45+45)),()=>{
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setIndex(I);g.computeBoundingSphere();brine.shore=shoreTexture(px);brine.mat=seaMaterial();const m=new T.Mesh(g,brine.mat);m.position.y=seaLevel;Object.assign(m.userData,{sea:true,q:'large'});town.add(m);brine.mesh=m
 })
})
const mirrored=3
function drawMirror(){
 const M=brine.mat;if(!M)return
 if(!soils.left)M.uniforms.uSol.value=soils.layers;
 const seule=!!brine.fin,peine=pace.level>=3&&!(pace.beat>25),sees=brine.mesh.visible&&!roomNow&&outside&&(seule||!soils.left&&here.x>25&&here.z>40&&(!peine||pace.level<4))
 const e=toWorld(mix(.86,.62,lens.night||0),mix(-.12,.62,lens.night||0));M.uniforms.uSun.value.set(e.x,mix(mix(.46,.17,lens.dusk),.50,lens.night||0),e.z).normalize()
 brine.on=mix(brine.on,sees?1:0,sees&&!brine.rt?0:.2);M.uniforms.uOn.value=brine.on;R.getDrawingBufferSize(M.uniforms.uSize.value);if(!sees)return
 const W=M.uniforms.uSize.value.x,H=M.uniforms.uSize.value.y,w=Math.round(min(brine.fin||(peine?420:720),W*(seule?peine?.62:.8:peine?.4:.5))),h=Math.round(w*H/W)
 if(!brine.rt){brine.rt=new T.WebGLRenderTarget(w,h,{colorSpace:T.SRGBColorSpace,generateMipmaps:false});brine.cam=new T.PerspectiveCamera();brine.cam.layers.set(mirrored);M.uniforms.uPlane.value=brine.rt.texture}
 if(brine.rt.width!==w||brine.rt.height!==h)brine.rt.setSize(w,h)
 if(brine.count!==town.children.length||brine.frame%240===0){brine.count=town.children.length;brine.kin=town.children.filter(o=>['quai','front','large','mer'].includes(o.userData.q)&&o!==brine.mesh&&!o.userData.dry);for(const o of brine.kin)o.traverse(q=>q.layers.enable(mirrored));world.traverse(o=>{if(o.isLight)o.layers.enable(mirrored)});backdrop.traverse(o=>o.layers.enable(mirrored))}
 for(const o of brine.kin)o.layers.enable(mirrored)
 brine.frame++;if(brine.on>.05&&brine.frame%(seule?peine?2:1:peine?3:2))return
 const c=brine.cam;camera.updateMatrixWorld();c.position.set(camera.position.x,2*seaLevel-camera.position.y,camera.position.z);const f=camera.getWorldDirection(new T.Vector3());c.up.set(0,1,0);c.lookAt(c.position.x+f.x,c.position.y-f.y,c.position.z+f.z);c.near=camera.near;c.far=camera.far;c.updateMatrixWorld();c.projectionMatrix.copy(camera.projectionMatrix)
 const p=brine.plane.set(up,-seaLevel-.02).applyMatrix4(c.matrixWorldInverse),k=brine.clip.set(p.normal.x,p.normal.y,p.normal.z,p.constant),m=c.projectionMatrix.elements,q=brine.q.set((Math.sign(k.x)+m[8])/m[0],(Math.sign(k.y)+m[9])/m[5],-1,(1+m[10])/m[14]);k.multiplyScalar(2/k.dot(q));m[2]=k.x;m[6]=k.y;m[10]=k.z+1;m[14]=k.w;c.projectionMatrixInverse.copy(c.projectionMatrix).invert()
 M.uniforms.uMiroir.value.multiplyMatrices(c.projectionMatrix,c.matrixWorldInverse);const auto=R.shadowMap.autoUpdate;R.shadowMap.autoUpdate=false;R.setRenderTarget(brine.rt);R.render(world,c);R.setRenderTarget(null);R.shadowMap.autoUpdate=auto;brine.cost=[R.info.render.calls,R.info.render.triangles]
}

const sailors=[{x:78,z:20,v:.55,s:1.15},{x:90,z:104,v:-.42,s:1.4},{x:69,z:122,v:-.7,s:.72},{x:84,z:62,v:.35,s:1},{x:73.2,z:78.7,v:0,s:1.05}];let sailing=null
works.push(()=>{
 if(R.software)return
 const M=new Mason();buildHull(M,{L:3.4,W:1,H:.9,draft:.4,c:0x7a4a30,band:0xe3c27a,n:10,k:4});M.cyl(0,3.4,.3,.05,.08,5.6,0x8a5a34,3,5);M.cyl(0,2.6,-1.9,.04,.06,3.6,0x8a5a34,3,5)
 const sheetAt=(w,y0,y1,z,c1,c2,out)=>{for(let i=0;i<4;i++)for(let k=0;k<3;k++){const p=(u,v)=>[(u-.5)*w*(1-.12*v),mix(y0,y1,v),z+out*sin(PI*u)*sin(PI*(v*.8+.1))];M.sheet([p((i+1)/4,k/3),p(i/4,k/3),p(i/4,(k+1)/3),p((i+1)/4,(k+1)/3)],i%2?c1:c2,9)}};sheetAt(3.2,1.7,5.4,.34,0xf6ead0,0xe7d5ae,.8);sheetAt(2,1.6,3.9,-1.86,0xf2dfba,0xd9b98a,.5);craft.pennon(M,0,6.3,.3,1.1,.34,0xc52323,[0,1],0)
 sailing=new T.InstancedMesh(M.geometry(),stoneWork??=cityMaterial(),sailors.length);sailing.frustumCulled=false;town.add(sailing)
})
function liveSails(d){if(!sailing?.visible)return;sailors.forEach((o,i)=>{o.z+=o.v*d;if(o.z>150)o.z=-20;if(o.z<-20)o.z=150;gullPose.position.set(o.x,seaLevel+.05*sin(t*.8+i),o.z);gullPose.rotation.set(.015*sin(t*.6+i),o.v>0?0:PI,.035*sin(t*.7+i*2));gullPose.scale.setScalar(o.s);gullPose.updateMatrix();sailing.setMatrixAt(i,gullPose.matrix)});sailing.instanceMatrix.needsUpdate=true}

const hoist={wheel:null,load:null,line:null};quarter='quai'
works.push(()=>{
 const M=new Mason();for(const s of [-1,1]){const w=[];for(let i=0;i<=20;i++){const a=i*tau/20;w.push([s*.42,1.62*sin(a),1.62*cos(a)])}M.strand(w,()=>.075,0x8a6240,3,5);for(let i=0;i<4;i++)M.box(s*.42,0,0,.08,3.2,.12,0x7d5637,3,{rx:i*PI/4})}for(let i=0;i<20;i++){const a=i*tau/20;M.box(0,1.56*sin(a),1.56*cos(a),.86,.05,.3,i%2?0xa97f52:0x96703f,3,{rx:-a})}M.cyl(0,0,0,.13,.13,1.9,0x6b452b,3,9,{rz:PI/2})
 const g=group(town,33.75,quayLevel+2.02,59.7);M.build(g);hoist.wheel=g
 const L=new Mason();L.lathe(0,-.95,0,[[.3,0],[.37,.22],[.39,.46],[.37,.7],[.31,.92]],0xa8703f,3,12);L.disc(0,-.04,0,.3,0x8f5a34,11,12);for(const k of [-.82,-.62,-.34,-.15])L.lathe(0,k,0,[[.36,-.03],[.385,0],[.36,.03]],iron,0,12);for(const s of [-1,1]){craft.rope(L,[0,.52,0],[s*.38,-.2,0],0,.02,hemp,3);craft.rope(L,[0,.52,0],[0,-.2,s*.38],0,.02,hemp,3)}L.lathe(0,.5,0,[[.05,0],[.075,.08],[.04,.18]],iron,0,7)
 const h=group(town,39.07,1,58.2);L.build(h);hoist.load=h;const K=new Mason();K.cyl(0,.5,0,.018,.018,1,hemp,9,5);const k=group(town,39.07,0,58.2);K.build(k);hoist.line=k
})
function liveHoist(){if(!hoist.wheel)return;const u=.5-.5*Math.cos(t*.21),y=mix(.9,3.05,ease(u)),top=quayLevel+5.6;hoist.wheel.rotation.x=(y-.9)*2.1;hoist.load.position.y=y;hoist.load.rotation.set(.04*sin(t*1.1),t*.13,.05*sin(t*1.3+1));hoist.line.position.y=y+.6;hoist.line.scale.y=max(.1,top-y-.6)}

{const q=zones.find(z=>z.k==='quai');q.z0=45.5;q.z1=87.3;zones.push({k:'mole',x0:34.4,x1:55.2,z0:45.4,z1:47.75,m:.4,sea:true,name:'Môle des Voiliers'})
 sight.mole=sight.quai+' hauts';if(typeof enVue!=='function')sight.ponton=sight.bout=sight.quai
 nodes.mole=[46,46.8];nodes.molefin=[54.4,46.8];links.push(['quaisud','mole'],['mole','molefin'])}
listeners.push(name=>{
 if(!roam.active){peep.on=false;return}
 if(name==='draw'){if(gulls){gulls.removeFromParent();gulls=null}drawGulls()}
 else if(name==='view'){if(peep.n!==town.children.length){peep.n=town.children.length;boxUp()}trimPort();peep.on=false;drawMirror();const c=toTown(camera.position.x,camera.position.z);peep.x=c.x;peep.y=camera.position.y;peep.z=c.z;peep.on=outside&&!roomNow}
})
const throughGate=(cam,x,z)=>{const q=cam.z+(z-cam.z)*(cam.x-17.4)/max(.1,cam.x-x);return q>64.1&&q<69.9}
function trimPort(){
 for(const o of stabled)o.g.visible=here.x<-14.4
 if(roomNow||!outside)return
 const c=toTown(camera.position.x,camera.position.z);if(smacks)smacks.visible=c.x>11||here.x>11;if(here.x<21||c.x<24){if(peep.cut){peep.cut=false;seen=''}return}
 peep.cut=true
 for(const n of folk)if(n.g.position.x<20&&n.g.visible)n.g.visible=throughGate(c,n.g.position.x,n.g.position.z)
 const axis=throughGate(c,0,67)||throughGate(c,-12,62)||throughGate(c,-12,72);for(const o of town.children){const q=o.userData.q;if(q==='coeur')o.visible=axis;else if(q==='ouest')o.visible=axis&&c.x<45}
}
const lifeBefore=liveFolk;liveFolk=d=>{lifeBefore(d);if(here.x>-14&&!roomNow){liveSails(d);liveHoist()}if(here.x>9&&!roomNow)liveGulls(d)}

const gates=[{x:17.4,z0:63.9,z1:70.3,side:1,fentes:[[55.2,57.9]]},{x:-17.2,z0:62.4,z1:71.4,side:-1,fentes:[[54.7,57.4]]}],peep={on:false,x:0,y:2,z:0,ball:new T.Sphere()}
function derriere(g,cx,cy,cz,x0,x1,y1,z0,z1){
 if((cx-g.x)*g.side>-.6||(g.side>0?x0<g.x+1.4:x1>g.x-1.4))return false
 const dx=g.x-cx;if(cy+(y1-cy)*dx/((g.side>0?x0:x1)-cx)>6.2)return false
 for(let i=-1;i<g.fentes.length;i++){const a=i<0?g.z0:g.fentes[i][0],b=i<0?g.z1:g.fentes[i][1];let A=-1e9,B=1e9;for(let k=0;k<4;k++){const x=(k&1?x1:x0)-cx,z=dx*((k&2?z1:z0)-cz);A=max(A,(z-(a-cz)*x)*g.side);B=min(B,(z-(b-cz)*x)*g.side)}if(A>=0&&B<=0)return false}
 return true}
function boxUp(){
 town.updateMatrixWorld(true);const c=new T.Vector3(),h=new T.Vector3()
 for(const o of town.children)if(o.isMesh&&!o.isInstancedMesh&&!o.userData.box&&o.userData.q&&o.geometry.attributes.position.count>60){const g=o.geometry;g.boundingBox??g.computeBoundingBox();g.boundingBox.getCenter(c);g.boundingBox.getSize(h).multiplyScalar(.5).addScalar(.3);const x=c.x+o.position.x,z=c.z+o.position.z,w=toWorld(x,z);if(o.rotation.y)continue;o.userData.box={x:w.x,y:c.y+o.position.y,z:w.z,X:h.x,Y:h.y,Z:h.z,x0:x-h.x,x1:x+h.x,z0:z-h.z,z1:z+h.z}}
}
const wideSight=T.Frustum.prototype.intersectsObject
T.Frustum.prototype.intersectsObject=function(o){
 if(o.isInstancedMesh&&o.userData.partout)return o.count>0
 const q=o.userData.box
 if(!q){
  if(!wideSight.call(this,o))return false;if(!peep.on||peep.z<51||o===a.root||!o.geometry?.boundingSphere||o.matrixWorld.elements[13]>90)return true
  peep.ball.copy(o.geometry.boundingSphere).applyMatrix4(o.matrixWorld);return hypot(peep.ball.center.x,peep.ball.center.z)+peep.ball.radius>27
 }
  for(let i=0;i<6;i++){const {normal:n,constant}=this.planes[i];if(n.x*q.x+n.y*q.y+n.z*q.z+constant<-(abs(n.x*gC-n.z*gS)*q.X+abs(n.y)*q.Y+abs(n.x*gS+n.z*gC)*q.Z))return false}
 if(peep.on)for(const g of gates)if(derriere(g,peep.x,peep.y,peep.z,q.x0,q.x1,q.y+q.Y,q.z0,q.z1))return false
 return true
}
//@@ mouettes.js
'use strict'
const flight={mesh:null,loin:null,birds:[],perches:[],cry:4,essai:false,toits:null,vie:null,pose:null}
const plumes9={blanc:0xf8f8f6,dos:0x8494aa,dos2:0x6f8098,noir:0x15161c,bec:0xf5b52e,tache:0xe0361f,patte:0xeea08c,oeil:0xf6e27c}
const corps9=[[-.330,.098,.012,.013,.012],[-.322,.099,.027,.028,.022],[-.302,.102,.043,.045,.034],[-.275,.105,.052,.055,.043],[-.243,.104,.055,.058,.050],[-.208,.093,.053,.055,.056],[-.168,.073,.060,.056,.066],[-.118,.050,.078,.067,.080],[-.055,.031,.097,.080,.094],[.018,.021,.104,.084,.095],[.090,.019,.097,.077,.083],[.158,.023,.077,.060,.062],[.218,.031,.052,.040,.042],[.262,.037,.031,.024,.025],[.296,.040,.012,.010,.010]]
const axe9=[1,2,3,4].map(k=>courbe9(corps9.map(r=>[r[0],r[k]])))
function goeland9(fin=1){
 const A=new Amas9(),{blanc,dos,dos2,noir,bec,tache,patte,oeil}=plumes9,cou=z=>1-ease((z+.235)/.115),tete=z=>1-ease((z+.268)/.050)
 A.R=[];const s9=A.s.bind(A);A.s=(p,k,t,q,g,r)=>{A.R.push(...(r||p));return s9(p,k,t,q,g)}
 const corpsG=z=>[0,cou(z),tete(z),0]
 {const L=fin?corps9:[1,3,4,6,8,10,12,14].map(i=>corps9[i]),n=fin?16:7,v0=A.n,i0=A.I.length;for(const [z,y,w,h,b] of L)for(let j=0;j<=n;j++){const a=j/n*tau,C=cos(a),S=sin(a),m=ease((z+.155)/.05)*ease((.215-z)/.06)*ease((C+.05)/.30),k=z<-.2&&fin?mel9(blanc,0xe4e8ee,.0):blanc
   A.s([w*S,y+(C>0?h:b)*C,z],mel9(k,dos,m),[0,0],[z*22,a*2.4,m>.5?1:0,0],corpsG(z))}A.grille(v0,L.length,n+1);A.lisse(v0,i0);for(let i=v0;i<v0+n+1;i++)A.N.splice(i*3,3,0,0,-1)}
 const corne=(pts,g,k)=>{const n=fin?8:4,v0=A.n,i0=A.I.length;for(const [z,y,w,h,b,c] of pts)for(let j=0;j<=n;j++){const a=j/n*tau,C=cos(a);A.s([w*sin(a),y+(C>0?h:b)*C,z],c,[0,0],[z*30,a,3,0],g)}A.grille(v0,pts.length,n+1,true);A.lisse(v0,i0)}
 corne(fin?[[-.312,.103,.020,.017,.004,bec],[-.345,.101,.0135,.0135,.003,bec],[-.378,.098,.0105,.0125,.003,bec],[-.402,.094,.0085,.0110,.004,0xf2a020],[-.418,.086,.0050,.0080,.006,0xe89a28],[-.423,.078,.0010,.0010,.001,0xd98a24]]:[[-.312,.100,.018,.018,.014,bec],[-.380,.096,.011,.012,.012,bec],[-.422,.080,.001,.001,.001,tache]],[0,1,1,0],1)
 if(fin){corne([[-.310,.097,.017,.004,.012,bec],[-.345,.095,.0115,.002,.0105,bec],[-.372,.093,.0095,.002,.0115,tache],[-.392,.091,.0075,.002,.0095,tache],[-.404,.088,.0010,.001,.001,bec]],[4,1,1,0],1)
  for(const s of [-1,1]){A.boule(s*.0105,.105,-.352,.0022,.0024,.0075,0x6a4a18,{n:5,l:3,peau:()=>[0,0,3,0],geste:[0,1,1,0]})
   const at=(a,b,h)=>[s*(.0462+h+.10*a*(-1)*.6),.121+b,-.284+a],T9=[[1.28,-.0015,0xc9682a],[1.06,.0012,0xe88a3a],[.96,.0022,oeil],[.52,.0040,0xfff2b0],[.48,.0042,0x08080c],[0,.0052,0x08080c]],r=.0122,m=12,v0=A.n,i0=A.I.length;for(const [R,h,c] of T9)for(let j=0;j<=m;j++){const a=j/m*tau;A.s(at(R*r*cos(a),R*r*sin(a),h),c,[0,0],[0,0,4,0],[0,1,1,0])}A.grille(v0,T9.length,m+1,s<0);A.lisse(v0,i0);A.boule(...at(-.0042,.0046,.0048),.0021,.0021,.0021,0xffffff,{n:5,l:3,peau:()=>[0,0,4,1],geste:[0,1,1,0]})
   A.boyau([at(-.019,.0095,.0005),at(-.004,.0150,.0030),at(.013,.0130,-.001)],[.0014,.0030,.0012],0xe9ebee,{n:5,bout:false,peau:()=>[0,0,0,0],geste:()=>[0,1,1,0]})}}
 else for(const s of [-1,1]){const v0=A.n;for(const [a,b] of [[-.012,0],[0,.012],[.012,0],[0,-.012]])A.s([s*.050,.120+b,-.284+a],0x15151a,[0,0],[0,0,4,0],[0,1,1,0]);s>0?(A.tri(v0,v0+1,v0+2),A.tri(v0,v0+2,v0+3)):(A.tri(v0,v0+2,v0+1),A.tri(v0,v0+3,v0+2));for(let i=v0;i<A.n;i++)A.N.splice(i*3,3,s,0,0)}
 {const N=fin?7:3;for(let i=0;i<N;i++){const f=N>1?i/(N-1)*2-1:0,a=f*.34,w=.027*(fin?1:2.1),L=.178-.018*abs(f),v0=A.n,i0=A.I.length,K=fin?3:1;for(let k=0;k<=K;k++)for(const e of [-1,0,1]){const u=k/K,W=w*(.55+.45*sin(PI*min(1,u*.75+.2)))*(u>.99&&e?.55:1),q=.255+L*u;A.s([sin(a)*L*u+e*W,.043-.0035*abs(f*3)-.006*u+(e?0:.004),q-.012*abs(e)*(u>.9?1:0)],mel9(blanc,0xdfe4ea,.3*u),[0,0],[u,e,2,0],[2,0,0,f])}A.grille(v0,K+1,3);A.lisse(v0,i0,false)}}
 const attaque=u=>u<.48?mix(-.105,-.185,sin(PI/2*u/.48)):mix(-.185,.060,((u-.48)/.52)**1.55),racine=u=>u<.48?mix(.085,.018,u/.48):mix(.018,.085,((u-.48)/.52)**2.2),large=u=>.058+.815*u
 const plie=(u,v,h=0)=>{const q=clamp(u/.48),r=clamp((u-.48)/.52),za=mix(-.128+.012*q,.205-.045*q,v),ya=mix(.094,-.024,q**.92)+.012*v*(1-q),zm=mix(za,.452-.050*v-.060*(1-r)*v,r**.85),ym=mix(ya,.060-.018*v,r**.62),z=r>0?zm:za,zz=clamp(z,-.32,.29),w=axe9[1](zz),yc=axe9[0](zz),y=min(r>0?ym:ya,yc+axe9[2](zz)+.002),t9=clamp((y-yc)/max(.012,y>yc?axe9[2](zz):axe9[3](zz)),-1,1);return [max(.014+.006*(1-v),w*sqrt(max(.0,1-t9*t9*.96))+.0015+.0065*ease(v*2.6)+h*.6*ease(v*3)+.004*q*(1-r)*ease(v*2)),y+h*.30+(q<.2?.004*ease(v*2):0),z]}
 for(const s of [-1,1]){
  const g=[1,0,0,s],put=(u,v,y,k,q)=>{const x=large(u),z=mix(attaque(u),racine(u),v),r=plie(u,v*.62,(1-v)*.006);return A.s([s*x,.052+y,z],k,[0,0],q,g,[s*r[0],r[1],r[2]])}
  {const N=fin?12:4,M=fin?[[.55,-.010],[.12,-.013],[0,0],[.05,.011],[.28,.017],[.62,.012],[1,.002]]:[[.0,0],[.40,.014],[1,.002]],v0=A.n,i0=A.I.length;for(let i=0;i<=N;i++){const u=i/N*.985;for(const [v,y] of M){const e=y*(1-.62*u),k=y<0?0xeef1f4:u>.86?mel9(dos2,noir,ease((u-.80)/.12)):mel9(v<.06?0xe9edf1:dos,dos2,.55*clamp(v-.2)+.2*u);put(u,v,e,k,[u*26,v*5.2,1,0])}}A.grille(v0,N+1,M.length,s>0);A.lisse(v0,i0)}
  const plume=(u,L,w,a,k0,k1,bout,ordre,mir)=>{const Q9=fin?[[0,.72],[.42,1],[.76,.94],[.93,.66],[1,.20]]:[[0,.8],[1,.6]],K=Q9.length-1,x=large(u),z0=racine(u)-.022,v0=A.n,i0=A.I.length,hy=.052+.0012*ordre-.004*u;for(let k=0;k<=K;k++)for(const e of [-1,0,1]){const [t9,l9]=Q9[k],W=w*l9,X=x+sin(a)*L*t9+e*W*cos(a),Z=z0+cos(a)*L*t9-e*W*sin(a),c=t9>.90?bout:t9>.5?k1:k0,m=u>.48?1:0,r=plie(u,m?.62:1,m?.004+.0012*ordre:0),z2=m?r[2]+L*.86*t9:r[2]-.050+L*.42*t9,y2=r[1]+(m?.004*t9:-.004*t9)+e*W*(m?.55:.70),x2=m?max(.012+.0008*ordre,r[0]*(1-.62*t9)+.002):max(.012,r[0]-.0035);A.s([s*X,hy+(e?-.0022:.0022)-.006*t9,Z],mir&&k===K-2?mel9(noir,mir,.75):c,[0,0],[t9,e,2,0],g,[s*x2,y2,z2])}A.grille(v0,K+1,3,s<0);A.lisse(v0,i0,false)}
  const nS=fin?10:3,nP=fin?8:3;for(let i=0;i<nS;i++){const u=.045+.435*(i+.5)/nS;plume(u,.142-.020*(i/nS),fin?.0300:.085,.03+.12*i/nS,dos2,dos,0xffffff,i)}
  for(let i=0;i<nP;i++){const q=(i+.5)/nP,u=.49+.485*q;plume(u,mix(.165,.270,sin(PI*min(1,.18+.62*q)))*(q>.9?.92:1),fin?.0262:.070,.20+1.02*q**1.1,q>.30?noir:mel9(dos2,noir,q*1.8),q>.16?noir:mel9(dos,noir,.35),!fin?noir:q>.45?0xffffff:mel9(noir,0xffffff,.45),i+4,fin&&(i===nP-1||i===nP-2)?0xffffff:null)}
 }
 for(const s of [-1,1]){const x=s*.040,g=(w)=>[3,0,w,s];if(fin){A.boyau([[x,-.030,.030],[x,-.080,.034],[x,-.098,.032]],[.030,.022,.010],blanc,{n:7,peau:()=>[0,0,0,0],geste:()=>g(0)});A.boyau([[x,-.092,.032],[x,-.140,.030],[x,-.192,.030],[x,-.203,.028]],[.0068,.0056,.0066,.0072],patte,{n:6,peau:u=>[u*9,0,5,0],geste:()=>g(0)})
   const o=[x,-.2025,.026],D=[-.52,0,.52].map(a=>[x+s*0+sin(a)*.066,-.2085,.026-cos(a)*.070]);for(const d of D)A.boyau([o,[mix(o[0],d[0],.5),-.2030,mix(o[2],d[2],.5)],d],[.0062,.0050,.0022],patte,{n:4,bout:false,peau:u=>[u*6,0,5,0],geste:()=>g(1)});A.boyau([o,[x,-.2065,.048]],[.0045,.0015],patte,{n:4,bout:false,peau:()=>[0,0,5,0],geste:()=>g(1)})
   for(const [p,q] of [[D[0],D[1]],[D[1],D[2]]]){const v0=A.n,i0=A.I.length;for(const [a,b] of [[o,o],[p.map((v,i)=>mix(o[i],v,.55)),q.map((v,i)=>mix(o[i],v,.55))],[p,q]]){A.s(a,0xf2b09c,[0,0],[0,0,5,0],g(1));A.s([mix(a[0],b[0],.5),-.2062,mix(a[2],b[2],.5)+(a===o?0:.008)],0xf6c0ac,[0,0],[.5,0,5,0],g(1));A.s(b,0xf2b09c,[0,0],[0,0,5,0],g(1))}A.grille(v0,3,3);A.lisse(v0,i0)}}
  else{const v0=A.n;for(const [a,b,c] of [[-.008,-.06,.030],[.008,-.06,.030],[0,-.20,.028],[-.04,-.206,-.030],[.04,-.206,-.030]])A.s([x+a,b,c],patte,[0,0],[0,0,5,0],g(b<-.19?1:0));A.tri(v0,v0+2,v0+1);A.tri(v0,v0+1,v0+2);A.tri(v0+2,v0+4,v0+3);A.tri(v0+2,v0+3,v0+4);for(let i=v0;i<A.n;i++)A.N.splice(i*3,3,0,.5,-.8)}}
 return A
}
const oiseauGLSL=`
 attribute vec4 plume,membre,vol,port,pas9;attribute vec3 replie;varying vec4 vPlume;varying float vAile;
 vec3 tx9(vec3 p,float a){float c=cos(a),s=sin(a);return vec3(p.x,p.y*c-p.z*s,p.y*s+p.z*c);}
 vec3 ty9(vec3 p,float a){float c=cos(a),s=sin(a);return vec3(p.x*c+p.z*s,p.y,p.z*c-p.x*s);}
 void oiseau9(inout vec3 p,inout vec3 n){
  float g=membre.x;vAile=0.;
  if(g>.5&&g<1.5){
   float s=membre.w,x=abs(p.x)-.058,ph=vol.x,A=vol.y,f=vol.z,a=vol.w+A*sin(ph),b=-.16*vol.w-.05+A*.92*sin(ph-1.0),i=min(x,.391),o=max(0.,x-.391),sw=A*.62*max(0.,cos(ph-.25))+.10*(1.-min(1.,A*2.)),dz=p.z+.185,k=smoothstep(.0,.06,o);
   float o1=mix(o,o*cos(sw)-dz*sin(sw)*.35,k),z1=mix(p.z,dz*cos(sw)+o*sin(sw)-.185,k),th=a+b*smoothstep(.36,.44,x);
   float souple=A*cos(ph)*(o*o*1.1+.10*x*max(0.,p.z)*3.),y0=p.y-.052;
   vec3 v=vec3(.058+i*cos(a)+o1*cos(a+b)-y0*sin(th),.052+i*sin(a)+o1*sin(a+b)+y0*cos(th)-souple,z1+.10*A*sin(ph)*x*.5);
   vec3 m=vec3(n.x*s,n.y,n.z);m=vec3(m.x*cos(th)-m.y*sin(th),m.x*sin(th)+m.y*cos(th),m.z);
   vec3 r=vec3(abs(replie.x),replie.yz),q=normalize(vec3(.92,clamp((r.y-.025)*11.,-.6,1.6),(r.z-.02)*1.2));
   float e=f*f*(3.-2.*f);p=mix(v,r,e);p.x+=.10*sin(e*3.14159)*x;p.x*=s;n=normalize(mix(m,q,e));n.x*=s;vAile=1.-e;
  }
  else if(g>1.5&&g<2.5){float d=p.z-.255;p.x*=1.+port.w*d*7.;p.y-=port.w*abs(membre.w)*d*.10;vec3 c=vec3(0.,.040,.255);p=c+tx9(p-c,pas9.z);n=tx9(n,pas9.z);vAile=.5;}
  else if(g>2.5&&g<3.5){float t9=membre.w<0.?pas9.x:pas9.y;vec3 h=vec3(0.,-.045,.030),k=vec3(p.x,-.203,.028),a=h+tx9(k-h,t9);if(membre.z>.5){float q=mix(-.13+max(0.,t9)*.5,t9-.7,smoothstep(.7,1.2,-t9));p=a+tx9(p-k,q);n=tx9(n,q);}else{p=h+tx9(p-h,t9);n=tx9(n,t9);}}
  if(g<.5||g>3.5){
   if(g>3.5){vec3 c=vec3(0.,.096,-.312);p=c+tx9(p-c,-port.z);n=tx9(n,-port.z);}
   float w=membre.y,v=membre.z;
   if(w>0.){vec3 c=vec3(0.,.104,-.258);p=c+tx9(p-c,-v*(pas9.w*.96));n=tx9(n,-v*pas9.w*.96);
    vec3 b=vec3(0.,.045,-.150);p=b+tx9(p-b,w*pas9.w);n=tx9(n,w*pas9.w);
    p=b+ty9(tx9(p-b,-w*port.y),w*port.x);n=ty9(tx9(n,-w*port.y),w*port.x);}
  }
 }`
function plumage9(){
 const m=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide});m.customProgramCacheKey=()=>'mouette9'
 m.onBeforeCompile=s=>{Object.assign(s.uniforms,{uNight:airs.uNight});s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>'+oiseauGLSL).replace('#include <beginnormal_vertex>','vec3 lieu9=position,objectNormal=normal;oiseau9(lieu9,objectNormal);vPlume=plume;').replace('#include <begin_vertex>','vec3 transformed=lieu9;')
  s.fragmentShader=s.fragmentShader.replace('#include <common>',`#include <common>
   varying vec4 vPlume;varying float vAile;uniform float uNight;float lustre9=0.;`).replace('#include <color_fragment>',`#include <color_fragment>
   {float r=floor(vPlume.z+.5),net=1.-smoothstep(.25,.7,length(fwidth(vPlume.xy)));vec2 q=vPlume.xy;
   if(r>.5&&r<1.5){ // couvertures : des festons clairs
    vec2 k9=q*vec2(1.5,1.35),c=vec2(k9.x*.5+.5*mod(floor(k9.y),2.),k9.y);vec2 d=vec2(fract(c.x)-.5,fract(c.y));float e=length(vec2(d.x*1.7,d.y));diffuseColor.rgb*=1.+net*(.09*smoothstep(.50,.92,e)*(1.-smoothstep(.93,.97,e))-.12*smoothstep(.94,1.02,e)-.04*smoothstep(.5,.0,e));}
   else if(r>1.5&&r<2.5){float b=abs(q.y),l=1.-smoothstep(.03,.10,b);diffuseColor.rgb*=1.-.20*smoothstep(.72,1.,b)+.10*l*(1.-net*.4)-.05*sin((q.x*46.-b*9.)*3.)*(1.-smoothstep(.2,.9,fwidth(q.x)*60.));}
   else if(r>2.5&&r<3.5)lustre9=.55;else if(r>3.5&&r<4.5)lustre9=1.;else if(r>4.5){diffuseColor.rgb*=.90+.12*step(.5,fract(q.x));lustre9=.25;}
   else diffuseColor.rgb*=.97+.03*sin(q.x*3.+sin(q.y*4.));}`)
   .replace('#include <opaque_fragment>',`
   #if NUM_DIR_LIGHTS>0
    vec3 l9=directionalLights[0].direction,v9=normalize(vViewPosition);
    // Le soleil traverse les plumes : une aile vue à contre-jour s'éclaire.
    outgoingLight+=diffuseColor.rgb*directionalLights[0].color*vAile*max(0.,dot(-normal,l9))*.22;
    outgoingLight+=lustre9*directionalLights[0].color*pow(max(0.,dot(normal,normalize(l9+v9))),lustre9>.9?120.:36.)*.5;
   #endif
   outgoingLight+=diffuseColor.rgb*.06*(1.-uNight);
   #include <opaque_fragment>`)}
 return m
}
function geoOiseau9(fin){
 const A=goeland9(fin),g=new T.BufferGeometry(),set=(k,a,s)=>g.setAttribute(k,new T.BufferAttribute(new Float32Array(a),s));set('position',A.P,3);set('normal',A.N,3);set('color',A.K,3);set('plume',A.Q,4);set('membre',A.G,4);set('replie',A.R,3);g.setIndex(new T.BufferAttribute(new Uint16Array(A.I),1));g.boundingSphere=new T.Sphere(V(0,0,0),1.1);return g
}
const nuees9={pres:6,loin:17}
function serie9(fin,n,m){
 const g=geoOiseau9(fin);for(const k of ['vol','port','pas9']){const b=new T.InstancedBufferAttribute(new Float32Array(n*4),4);b.setUsage(T.DynamicDrawUsage);g.setAttribute(k,b)}
 const o=new T.InstancedMesh(g,m,n);o.frustumCulled=false;o.castShadow=false;o.count=0;return o
}
const toits9={x0:24,z0:36,pas:.5,nx:100,nz:140,h:null,file:null,pret:false}
function leveToits(ms=3){
 const T9=toits9,juste=flight.perches,{x0,z0,pas,nx,nz}=T9;if(!T9.h){T9.h=new Float32Array(nx*nz).fill(-9);for(let j=0;j<nz;j++)for(let i=0;i<nx;i++){const x=x0+(i+.5)*pas,z=z0+(j+.5)*pas;if(zones.some(q=>['quai','mole','ponton','bout'].includes(q.k)&&inside(q,x,z,.3)))T9.h[j*nx+i]=quayLevel}
  T9.sous=new Map();for(const o of juste){o.vrai=-9;const q=floor((o.z-z0)/pas)*nx+floor((o.x-x0)/pas);T9.sous.set(q,[...T9.sous.get(q)||[],o])}
  T9.file=town.children.filter(o=>o.isMesh&&!o.isInstancedMesh&&!o.userData.sea&&o.geometry?.index&&['quai','front','large','mer','est','quaie','port'].includes(o.userData.q)&&!o.geometry.attributes.membre);T9.k=0}
 const now=()=>typeof performance==='object'?performance.now():0,de=now(),H=T9.h
 while(T9.file.length){const o=T9.file[T9.file.length-1],g=o.geometry,P=g.attributes.position.array,I=g.index.array
  if(!T9.k){if(!g.boundingBox)g.computeBoundingBox();const B=g.boundingBox;if(B.max.x<x0||B.min.x>x0+nx*pas||B.max.z<z0||B.min.z>z0+nz*pas||B.max.x-B.min.x>220){T9.file.pop();continue}o.updateMatrix()}
  const e=o.matrix.elements,X=i=>e[0]*P[i]+e[4]*P[i+1]+e[8]*P[i+2]+e[12],Y=i=>e[1]*P[i]+e[5]*P[i+1]+e[9]*P[i+2]+e[13],Z=i=>e[2]*P[i]+e[6]*P[i+1]+e[10]*P[i+2]+e[14]
  let k=T9.k;for(const fin1=min(I.length,k+9000);k<fin1;k+=3){const i1=I[k]*3,i2=I[k+1]*3,i3=I[k+2]*3,ax=X(i1),bx=X(i2),cx=X(i3),az=Z(i1),bz=Z(i2),cz=Z(i3),l=max(0,floor((min(ax,bx,cx)-x0)/pas)),r=min(nx-1,floor((max(ax,bx,cx)-x0)/pas)),h=max(0,floor((min(az,bz,cz)-z0)/pas)),v=min(nz-1,floor((max(az,bz,cz)-z0)/pas));if(l>r||h>v)continue
   const ay=Y(i1),by=Y(i2),cy=Y(i3),top=max(ay,by,cy),un=r-l<2&&v-h<2,det=(bx-ax)*(cz-az)-(bz-az)*(cx-ax),large=.36*pas*8/max(1,sqrt(abs(det)));for(let j=h;j<=v;j++)for(let i=l;i<=r;i++){const q=j*nx+i;let y=top
    if(!un&&abs(det)>1e-6){const px=x0+(i+.5)*pas-ax,pz=z0+(j+.5)*pas-az,s=(px*(cz-az)-pz*(cx-ax))/det,w=((bx-ax)*pz-(bz-az)*px)/det;if(s>=-large&&w>=-large&&s+w<=1+large)y=min(top,ay+s*(by-ay)+w*(cy-ay)+.25);else y=-9}if(y>H[q])H[q]=y
    const S=T9.sous.get(q);if(S&&abs(det)>1e-9)for(const o of S){const px=o.x-ax,pz=o.z-az,s=(px*(cz-az)-pz*(cx-ax))/det,w=((bx-ax)*pz-(bz-az)*px)/det;if(s>=-.001&&w>=-.001&&s+w<=1.001)o.vrai=max(o.vrai,ay+s*(by-ay)+w*(cy-ay))}}}
  if(k>=I.length){T9.file.pop();T9.k=0}else T9.k=k;if(now()-de>ms)return false}
 T9.pret=true;for(let i=juste.length-1;i>=0;i--){const o=juste[i];if(o.k==='haut'&&o.vrai>-8&&abs(o.vrai-o.y)<2.6&&toit9(o.x,o.z)<o.vrai+1.1)o.y=o.vrai;else if(o.k==='haut'||o.k==='sol'&&!quaiLibre(o.x,o.z)){if(o.by){Object.assign(o.by,{seat:null,goal:null,rise:2,y:max(o.y,autour9(o.x,o.z))+1.4});o.by=null}juste.splice(i,1)}}
 return true
}
if(!R.software){const suite=()=>{if(!(toits9.pret=leveToits(7)))finitions.unshift(suite)};finitions.push(suite)}
const toit9=(x,z)=>{const i=floor((x-toits9.x0)/toits9.pas),j=floor((z-toits9.z0)/toits9.pas),bas=x<35.4&&z>45?quayLevel:seaLevel;return !toits9.h||i<0||j<0||i>=toits9.nx||j>=toits9.nz?bas:max(bas,toits9.h[j*toits9.nx+i])}
const autour9=(x,z,r=.45)=>max(toit9(x,z),toit9(x+r,z),toit9(x-r,z),toit9(x,z+r),toit9(x,z-r))
quarter='large'
works.push(()=>{
 const F=flight,q=quayLevel,put=(x,y,z,k='haut')=>F.perches.push({x,y,z,k,by:null})
 for(const z of [50.2,53.6,61.9,66,73.6,80,84.2])put(35.56,q+.12+.9,z);for(const x of [39.4,43.6,49.8,54.6])put(x,q+1.02,48.22);for(const [x,s] of [[36.7,1],[40.8,-1],[44.9,1],[46.95,-1],[51.05,1]])put(x,q+.98,76+s*(x>46?2.32:1.38))
 for(const [x,y,z] of [[31.2,8.6,43.4],[33.75,4.62,59.2],[57.9,15.1,45.9],[40,4.4,96.2],[60.4,-1.3,47.2],[62.9,-1.6,47.6],[53.4,-1.6,88.2],[55.6,-1.2,88.6]])put(x,y,z);for(const [x,z] of [[31.9,56.4],[32.6,69.8],[33.4,76.6],[31.8,82.6],[40.6,46.8],[47.6,46.6],[49.4,75.2],[33.1,63.2]])put(x,q+.02,z,'sol');for(const [x,z] of [[42.6,62.8],[47,69.4],[53.4,71.4],[44.6,83.8],[55.6,58.4]])put(x,seaLevel+.10,z,'eau')
 const n=17;for(let i=0;i<n;i++){const o=i<7?F.perches[(i*7+3)%F.perches.length]:null,b={i,s:.96+.05*(i%4),x:o?o.x:44+i%6,y:o?o.y:6+i*.4,z:o?o.z:60+i*1.4,h:i*2.1,v:o?0:5,vy:0,roll:0,tang:0,fold:o?1:0,beat:i,amp:0,died:.1,wait:o?5+i*3:0,ring:i*1.7,far:5.5+i%5*1.25,tall:4.6+i%6*1.35,cx:46+(i%3)*3,cz:60+(i%4)*5.4,turn:i%2?1:-1,seat:o,goal:null,rest:6+i*2.3,etat:'',et:0,yaw:0,pit:0,bec:0,queue:0,jg:o?0:-1.5,jd:o?0:-1.5,frein:0,cou:o?.55:0,pas:0,but:null,rise:0};if(o)o.by=b;F.birds.push(b)}
 if(R.software)return
 const m=plumage9();F.mesh=serie9(1,nuees9.pres,m);F.loin=serie9(0,nuees9.loin,m);F.mesh.userData.dry=F.loin.userData.dry=false;town.add(F.mesh,F.loin)
})
const nearPlayer=(x,z)=>hypot(x-here.x,z-here.z),sort9m=(a=1,b)=>b===undefined?Math.random()*a:a+(b-a)*Math.random()
const quaiSec9=(x,z)=>(!toits9.pret||autour9(x,z,.3)<quayLevel+.4)&&zones.some(q=>['quai','mole','bout'].includes(q.k)&&inside(q,x,z,-.35))&&!pres(x,z).some(s=>{const R=(s.r||hypot(s.w,s.d))+.2;return abs(x-s.x)<R&&abs(z-s.z)<R&&horsDe(s,{x,z},.16)}),quaiLibre=(x,z)=>quaiSec9(x,z)&&!folk.some(n=>!n.absent&&hypot(n.x-x,n.z-z)<n.r+.25)
function envole9(b,dx,dz){const o=b.seat;b.seat=null;if(o&&o.by===b)o.by=null;b.but=null;b.etat='';b.v=1.4;b.h=atan2(dx,dz)+PI;b.rise=1.7;b.rest=sort9m(9,24);b.ring=atan2(b.x-b.cx,b.z-b.cz);if(o&&nearPlayer(b.x,b.z)<9&&!roomNow){foley(1300,2300,.26,.03);if(sort9m()<.5)flight.cry=min(flight.cry,.15)}}
const gestes9={
 regarde:{d:[1.4,3.4],f(b,u){b.vy9=b.cible;b.vp9=-.05}},
 picore:{d:[.8,1.5],f(b,u){const k=sin(PI*u*3);b.vy9=.2*sin(b.i+u*9);b.vp9=.95+.35*abs(k);b.vc9=-.35;b.becGo=k>.6?.25:0}},
 lisse:{d:[2.4,4.4],f(b,u){const k=b.cible>0?1:-1;b.vy9=k*2.05;b.vp9=.55+.16*sin(u*52);b.vc9=.35;b.becGo=.12}},
 crie:{d:[1.7,2.2],f(b,u){b.vy9=0;b.vp9=u<.25?.55:-.62;b.vc9=u<.25?.1:.75;b.becGo=u>.28&&u<.93?.30+.28*abs(sin(u*19)):0}},
 secoue:{d:[.7,1],f(b,u){b.vy9=.30*sin(u*60);b.vp9=0;b.secoue=sin(PI*u)}},
 dort:{d:[9,20],f(b,u){b.vy9=(b.cible>0?1:-1)*2.45;b.vp9=.18;b.vc9=-.10}}}
function posee9(b,d){
 const F=flight,o=b.seat,L=nearPlayer(b.x,b.z),V9=hypot(...joueurV),sol=o.k==='sol';b.wait-=d;b.et+=d
 b.v=0;b.fold=mix(b.fold,1,min(1,d*5.5));b.amp=mix(b.amp,0,min(1,d*9));b.died=mix(b.died,.1,min(1,d*6));b.roll=mix(b.roll,0,min(1,d*8));b.queue=mix(b.queue,0,min(1,d*5));b.frein=mix(b.frein,0,min(1,d*6))
 if(!roomNow&&outside){const peur=sol?V9>4?3.6:2.3:o.y<1.2?1.7:0;if(L<peur){envole9(b,b.x-here.x,b.z-here.z);return}
  if(sol&&L<peur+1.6&&!b.but){const a=atan2(b.x-here.x,b.z-here.z)+sort9m(-.7,.7),x=b.x+1.1*sin(a),z=b.z+1.1*cos(a);if(quaiLibre(x,z)){b.but=[x,z,1.5];b.etat=''}}}
 if(b.wait<0){if(lens.night>.5&&sort9m()<.75)b.wait=sort9m(10,30);else{const a=sort9m(tau);envole9(b,sin(a),cos(a));return}}
 b.vy9=0;b.vp9=.10;b.vc9=.55;b.becGo=0;b.secoue=0
 if(b.but){
  const X=b.but[0]-b.x,Z=b.but[1]-b.z,D=hypot(X,Z),q=angleDiff(atan2(-X,-Z),b.h);b.h+=clamp(q,-d*5,d*5);if(D<.06||(b.but[3]=(b.but[3]||0)+d)>6)b.but=null;else if(abs(q)<.9){const v=.36*b.but[2]*d,nx=b.x+X/D*v,nz=b.z+Z/D*v;b.pas+=d*9.5*b.but[2];if(quaiLibre(nx,nz)){b.x=nx;b.z=nz}else b.but=null}
  b.jg=.42*sin(b.pas);b.jd=-.42*sin(b.pas);b.vp9=.10*sin(b.pas*2);b.vc9=.45}
 else{b.jg=mix(b.jg,0,min(1,d*9));b.jd=mix(b.jd,0,min(1,d*9))
  if(b.etat){const u=b.et/b.duree;if(u>=1){b.etat='';b.et=0;b.pause=sort9m(.3,2.2)}else gestes9[b.etat].f(b,u)}
  else if((b.pause=(b.pause||0)-d)<0){const k=sort9m();b.etat=lens.night>.5&&k<.7?'dort':k<.30?'regarde':k<.56&&sol?'picore':k<.74?'lisse':k<.84?'secoue':'regarde';b.et=0;b.duree=sort9m(...gestes9[b.etat].d);b.cible=sort9m(-1.2,1.2)
   if(sol&&sort9m()<.55){const loin=hypot(b.x-o.x,b.z-o.z)>2.2,a=loin?atan2(o.x-b.x,o.z-b.z):sort9m(tau),q=sort9m(.4,1.5),x=b.x+q*sin(a),z=b.z+q*cos(a);if(quaiLibre(x,z)){b.but=[x,z,1];b.etat=''}}else if(o.k!=='eau'&&sort9m()<.35)b.hGo=b.h+sort9m(-1.1,1.1)}
  if(b.hGo!==undefined){const q=angleDiff(b.hGo,b.h);b.h+=clamp(q,-d*2.4,d*2.4);if(abs(q)<.02)b.hGo=undefined}}
 if(!sol){b.x=o.x;b.z=o.z}b.y=o.k==='eau'?o.y+.045*sin(t*.9+o.x):o.y;b.tang=mix(b.tang,o.k==='eau'?0:.13,min(1,d*7))
}
function vole9(b,d){
 b.rest-=d;b.rise=max(0,b.rise-d);b.etat='';let gx,gy,gz,L9=99
 if(b.goal){const o=b.goal;gx=o.x;gz=o.z;L9=hypot(gx-b.x,gz-b.z);gy=o.y+min(4.2,max(0,L9-.35)*.36)
  if(L9<.34&&abs(b.y-o.y)<.30){b.seat=o;b.goal=null;b.wait=sort9m(9,30);b.x=o.x;b.z=o.z;b.y=o.y;b.etat='';b.et=0;b.pause=.8;b.jg=b.jd=.25;return}
  if(!roomNow&&o.k!=='haut'&&nearPlayer(o.x,o.z)<3.6){o.by=null;b.goal=null;b.rest=6;b.rise=1}
  if((b.voie=(b.voie||0)+d)>26){o.by=null;b.goal=null;b.rest=9;b.rise=1.5}}
 else{b.ring+=b.turn*d*4.4/b.far;gx=b.cx+b.far*sin(b.ring);gz=b.cz+b.far*1.2*cos(b.ring);gy=b.tall+1.1*sin(t*.23+b.i+b.cx);if(b.rest<0){const free=flight.perches.filter(o=>!o.by&&(o.k==='haut'||nearPlayer(o.x,o.z)>5));const o=free[floor(sort9m(free.length))];if(o){b.goal=o;o.by=b;b.voie=0}else b.rest=5}}
 const sx=-sin(b.h),sz=-cos(b.h),loin=b.goal&&L9<3;let haut=-9;if(!loin)for(const k of [.8,1.8,3.2,4.8])haut=max(haut,autour9(b.x+sx*k,b.z+sz*k,.5));const gene=haut+.55-b.y
 const dx=gx-b.x,dz=gz-b.z,L=hypot(dx,dz)||1,off=angleDiff(atan2(-dx,-dz),b.h),near=b.goal?clamp(L/5,.24,1):1;let vire=clamp(off,-1,1)*(b.goal&&L<3?5:2)
 if(gene>.6){const g=autour9(b.x-sin(b.h+.8)*2.6,b.z-cos(b.h+.8)*2.6),r=autour9(b.x-sin(b.h-.8)*2.6,b.z-cos(b.h-.8)*2.6);vire=(g<r?1:g>r?-1:b.turn)*2.6}
 b.h+=vire*d;b.roll=mix(b.roll,clamp(vire*.42,-.95,.95)*(b.goal&&L<2.4?.35:1),min(1,d*2.8));b.v=mix(b.v,b.goal?5.6*near:5.4,min(1,d*2.2))
 let climb=clamp(gy-b.y,-2.4,b.rise?3.6:1.9);if(gene>0)climb=max(climb,min(4.2,1.2+gene*1.4));b.vy=mix(b.vy,climb,min(1,d*5));const y=b.y+b.vy*d*(b.goal&&L<2?1.7:1),x=b.x-sin(b.h)*b.v*d,z=b.z-cos(b.h)*b.v*d
 const chez=b.goal&&hypot(x-b.goal.x,z-b.goal.z)<1.05,seuil=chez?b.goal.y-.04:autour9(x,z,.38)+.30
 if(y>=seuil){b.x=x;b.z=z;b.y=y}else if(autour9(b.x,b.z,.38)+.30<=b.y+4*d||b.y<seuil){b.y=max(b.y+3.4*d,y);b.h+=b.turn*2.2*d;b.v*=1-min(1,d*3);if(b.y>=seuil){b.x=x;b.z=z}}
 const pose=b.goal?ease(1-clamp((L9-.4)/2.6)):0,plane=!b.goal&&b.vy<.8&&!b.rise?ease((sin(t*.42+b.i*1.9)+.55)/.5):0,force=clamp(.30+b.vy*.22+(b.rise?.5:0)+pose*.55,.12,1)*(1-.94*plane)
 b.amp=mix(b.amp,force*.86,min(1,d*3.6));b.beat+=d*(7+9*force);b.died=mix(b.died,plane?.20:.07+.16*pose,min(1,d*3));b.fold=mix(b.fold,0,min(1,d*8))
 b.tang=mix(b.tang,clamp(b.vy*.07,-.24,.30)+pose*.62,min(1,d*4.5));b.queue=mix(b.queue,clamp(pose+abs(b.roll)*.35),min(1,d*5));b.frein=mix(b.frein,pose*.55,min(1,d*5))
 const pa=pose>.05?mix(-1.5,.75,pose):-1.5;b.jg=mix(b.jg,pa,min(1,d*6));b.jd=mix(b.jd,pa,min(1,d*6));b.vy9=clamp(vire*.12,-.4,.4)+.25*sin(t*.6+b.i*3)*plane;b.vp9=.04+b.tang*.9;b.vc9=.05;b.becGo=0
}
function liveGulls(d){
 const F=flight;if(R.software?!F.essai:!F.mesh?.visible&&!F.loin?.visible)return
 if(!toits9.pret)toits9.pret=leveToits(2)
 for(const b of F.birds){b.seat?posee9(b,d):vole9(b,d);const k=min(1,d*7);b.yaw=mix(b.yaw,b.vy9||0,k);b.pit=mix(b.pit,b.vp9||0,min(1,d*11));b.cou=mix(b.cou,b.vc9??.5,min(1,d*6));b.bec=mix(b.bec,b.becGo||0,min(1,d*18))}
 F.cry-=d;if(F.cry<0&&ambience<30&&!roomNow){F.cry=sort9m(7,19)*(lens.night>.5?2.5:1);const L=F.birds.map(b=>[nearPlayer(b.x,b.z),b]).sort((x,y)=>x[0]-y[0]);if(L[0]?.[0]<17&&here.x>18){const [q,b]=L.slice(0,3)[floor(sort9m(3))]||L[0];cri9(b,q)}}
}
function cri9(b,L){
 if(b.seat&&!b.but){b.etat='crie';b.et=0;b.duree=1.9}const f=sort9m(1080,1340),v=.017*clamp(1.35-L/16,.15,1),n=2+floor(sort9m(3));for(let i=0;i<n;i++)later(()=>{if(roomNow)return;const g=f*(1+.05*sin(i*2.2)-.03*i);tone(g*.78,g,.05,'triangle',v*.7);later(()=>tone(g,g*.60,.20,'triangle',v),46);later(()=>tone(g*2.02,g*1.22,.14,'sine',v*.35),52);if(!b.seat)b.bec=.45},(b.seat?480:0)+i*265)
}
function curieuse9(x,z){const o=flight.perches.filter(o=>!o.by&&o.k==='haut'&&nearPlayer(o.x,o.z)>1.9).sort((p,q)=>hypot(p.x-x,p.z-z)-hypot(q.x-x,q.z-z))[0],b=flight.birds.filter(b=>!b.seat&&!b.goal).sort((p,q)=>hypot(p.x-x,p.z-z)-hypot(q.x-x,q.z-z))[0];if(o&&b){b.goal=o;o.by=b;b.voie=0;b.rest=0}}
const gullPose=new T.Object3D(),oeil9m=V()
const parLoin9=(p,q)=>p.loin9-q.loin9
function drawGulls(){
 const F=flight;if(!F.mesh)return;const c=toTown(camera.position.x,camera.position.z);let p=0,l=0
 const L=F.rang9??=[];if(L.length!==F.birds.length||L[0]&&!F.birds.includes(L[0])){L.length=0;L.push(...F.birds)}for(const b of L)b.loin9=hypot(b.x-c.x,b.z-c.z,b.y-camera.position.y);L.sort(parLoin9)
 for(const b of L){const D=b.loin9,pres9=p<nuees9.pres&&D<13,o=pres9?F.mesh:F.loin,i=pres9?p++:l++,s=b.s,sol=b.seat&&b.seat.k!=='eau',a=b.tang,h=.1635*s
  gullPose.position.set(b.x,b.y,b.z);gullPose.rotation.set(a,b.h,b.roll,'YXZ');gullPose.scale.setScalar(s);if(sol){const y=-.045*s,z=.030*s,Y=y*cos(a)-z*sin(a),Z=y*sin(a)+z*cos(a);gullPose.position.set(b.x-Z*sin(b.h),b.y+h+.045*s-(Y+.045*s)+.0,b.z-Z*cos(b.h))}
  gullPose.updateMatrix();o.setMatrixAt(i,gullPose.matrix);const g=o.geometry.attributes;g.vol.setXYZW(i,b.beat%tau,b.amp+(b.secoue||0)*.10,b.fold-(b.secoue||0)*.16*abs(sin(b.et*40)),b.died);g.port.setXYZW(i,b.yaw,b.pit-(sol?a*.8:0)*0,b.bec,b.queue+(b.secoue||0)*.5);g.pas9.setXYZW(i,b.jg-(sol?a:0),b.jd-(sol?a:0),b.frein,b.cou)}
 for(const [o,n] of [[F.mesh,p],[F.loin,l]]){o.count=n;o.instanceMatrix.needsUpdate=true;for(const k of ['vol','port','pas9'])o.geometry.attributes[k].needsUpdate=true}
}
//@@ etals.js
'use strict'
Object.assign(craft,{
 cloth(M,f,{lanes=8,across=1,down=5,colors=[0xf6ead0],sway=()=>0,scale=1.6,dim=()=>1}={}){
  const e=.02,sub=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]]
  for(const side of [1,-1])for(let k=0;k<lanes;k++){M.color(colors[k%colors.length]);const first=M.n
   for(let j=0;j<=down;j++)for(let i=0;i<=across;i++){const u=(k+i/across)/lanes,v=j/down,p=f(u,v),pente=v=>{const A=sub(f(min(1,u+e),v),f(max(0,u-e),v)),B=sub(f(u,min(1,v+e)),f(u,max(0,v-e)));return [A[1]*B[2]-A[2]*B[1],A[2]*B[0]-A[0]*B[2],A[0]*B[1]-A[1]*B[0]]};let n=pente(v);if(hypot(...n)<1e-9)n=pente(v<.5?v+e:v-e); M.vert(p[0],p[1],p[2],n[0]*side,n[1]*side,n[2]*side,u*scale,v*scale,9,sway(u,v),0,dim(u,v)*(side>0?1:.86))}
   for(let j=0;j<down;j++)for(let i=0;i<across;i++){const a=first+j*(across+1)+i,b=a+across+1;side>0?(M.tri(a,a+1,b),M.tri(a+1,b+1,b)):(M.tri(a,b,a+1),M.tri(a+1,b,b+1))}}
 },
 valance(M,f,{lanes=8,drop=.24,colors,kind='rond',sway=.03}={}){
  for(let k=0;k<lanes;k++){const a=f(k/lanes),b=f((k+1)/lanes),m=f((k+.5)/lanes),c=colors[k%colors.length],lo=kind==='pointe'?[[m,drop]]:kind==='droit'?[[b,drop],[a,drop]]:[[b,drop*.55],[f((k+.8)/lanes),drop*.86],[m,drop],[f((k+.2)/lanes),drop*.86],[a,drop*.55]];M.sheet([[a[0],a[1],a[2],0],[b[0],b[1],b[2],0],...lo.map(([p,d])=>[p[0],p[1]-d,p[2],sway,.86])],c,9)}
 },
 stud(M,x,z,h,s=.1,c=0x7d5637,o={}){M.box(x,h/2,z,s,h,s,c,3,{fade:.62,soft:.3,...o});M.box(x,.05,z,s*1.7,.1,s*1.7,mixColor(c,0x3a2a20,.35),3)},
 peg(M,x,y,z,o={}){M.cyl(x,y,z,.016,.02,.05,0xd9b98a,3,6,{rx:PI/2,...o})},
 trestle(M,x,z,h,w,c=0x8a6240){for(const f of [-1,1])M.box(x,h/2,z+f*w*.3,.07,h*1.04,.07,c,3,{rx:f*.2,fade:.6});M.box(x,h-.05,z,.08,.08,w*.8,c,3);M.box(x,h*.42,z,.05,.05,w*.52,c,3)},
 decking(M,x,y,z,w,d,n,c,r){for(let i=0;i<n;i++)M.box(x,y+r(-.004,.004),z+(i-(n-1)/2)*d/n,w+r(-.03,.03),.055,d/n-.012,mixColor(c,0x7a5230,r(.35)),3)},
 tray(M,x,y,z,w,d,h=.16,c=0xc09058,tilt=.24){M.at(x,y,z,0,()=>{M.box(0,.012,0,w,.02,d,mixColor(c,0x5a4030,.4),3);for(const s of [-1,1]){for(const k of [.05,.12])M.box(0,k*h/.16,s*d/2,w+.02,.052,.018,c,3);for(const k of [.05,.12])M.box(s*w/2,k*h/.16,0,.018,.052,d,mixColor(c,0x9a6a40,.4),3);for(const f of [-1,1])M.box(s*(w/2-.015),h/2,f*(d/2-.015),.035,h+.03,.035,0x8a6240,3)}},{rx:tilt})},
 fruit(M,x,y,z,r,c,o={}){M.ball(x,y,z,r,r*(o.tall||.94),r,c,0,o.n||7,{shade:.32,bump:o.bump||0});if(o.stem!==0)M.cyl(x,y+r*.98,z,.006,.008,r*.55,0x5a4326,0,3,{rz:.3})},
 carrot(M,x,y,z,ry,c=0xe8762c,L=.24){M.at(x,y,z,ry,()=>{M.lathe(0,0,0,[[.004,-L],[.02,-L*.6],[.034,-L*.1],[.03,0],[0,.012]],c,0,6,{rx:PI/2});for(let i=0;i<3;i++)M.sheet([[.0,.01,-.01],[.03*(i-1)+.018,.05,-.13],[.03*(i-1)-.02,.03,-.17]],i%2?0x5f9a3a:0x7db348,6)})},
 cabbage(M,x,y,z,r,c=0x8fb85a){M.ball(x,y+r*.8,z,r*.82,r*.78,r*.82,mixColor(c,0xd8e6a0,.4),6,8,{bump:.08,shade:.3});for(let i=0;i<6;i++){const a=i*tau/6+x,s=sin(a),k=cos(a);M.sheet([[x+s*r*.4,y+.02,z+k*r*.4],[x+s*r*.95-k*r*.5,y+r*.55,z+k*r*.95+s*r*.5],[x+s*r*1.02,y+r*1.02,z+k*r*1.02,0,1.1],[x+s*r*.95+k*r*.5,y+r*.55,z+k*r*.95-s*r*.5]],mixColor(c,0x4f7f35,i%2*.4),6)}},
 pumpkin(M,x,y,z,r,c=0xe0792c){for(let i=0;i<7;i++){const a=i*tau/7;M.ball(x+sin(a)*r*.46,y+r*.62,z+cos(a)*r*.46,r*.56,r*.62,r*.56,mixColor(c,0xc85a20,i%2*.35),0,6,{shade:.35})}M.lathe(x,y+r*1.12,z,[[.03,0],[.02,.06],[.028,.1]],0x6f7a3a,3,5,{rz:.2})},
 grapes(M,x,y,z,c=0x6a3a78){for(let i=0;i<13;i++){const k=i<5?0:i<9?1:i<12?2:3,a=i*2.4;M.ball(x+sin(a)*.05*(1-k*.24),y-.042*k,z+cos(a)*.05*(1-k*.24),.03,.03,.03,mixColor(c,0xa06ab0,i%3*.22),0,5)}M.sheet([[x,y+.05,z],[x+.08,y+.05,z-.05],[x+.02,y+.09,z-.09],[x-.07,y+.05,z-.04]],0x5f8f3f,6)},
 fish(M,x,y,z,ry,L=.3,c=0x7f9db0,o={}){M.at(x,y,z,ry,()=>{const h=o.h||.2,w=.13;const n=L>.35?8:6;M.ball(0,.0,0,L*.5,L*w,L*h*.5,0xdfe8ec,0,n);M.ball(0,L*.03,0,L*.485,L*w*.92,L*h*.46,c,0,n);M.sheet([[L*.44,.01,0],[L*.66,.012,L*.15],[L*.6,.012,0],[L*.66,.012,-L*.15]],c,0);M.sheet([[-L*.05,L*w,0],[L*.12,L*w*1.55,.004],[L*.2,L*w*.8,0]],c,0);for(const s of [-1,1])M.ball(-L*.36,L*w*.45,s*L*h*.3,.012,.012,.01,0x15151c,0,4);if(o.spots)for(let i=0;i<5;i++)M.ball(-L*.2+i*L*.12,L*w*.93,(i%2?1:-1)*L*.02,.012,.006,.012,o.spots,0,4)},{rz:o.rz||0,rx:o.rx||0})},
 loaf(M,x,y,z,ry,s=1,c=0xdb9c52){M.at(x,y,z,ry,()=>{M.ball(0,.075,0,.17,.1,.115,c,12,9,{shade:.4});for(const k of [-.07,0,.07])M.box(k,.166-abs(k)*.18,0,.018,.014,.13,0xf0d9a8,0,{ry:.5})},{s})},
 baguette(M,a,b,c=0xd09a54){const p=[];for(let i=0;i<=6;i++){const u=i/6;p.push([mix(a[0],b[0],u),mix(a[1],b[1],u)+.012*sin(PI*u),mix(a[2],b[2],u)])}M.strand(p,u=>.036*sin(PI*clamp(u*.92+.04))**.4,c,12,7,{shade:.3})},
 brioche(M,x,y,z,s=1){M.lathe(x,y,z,[[.05*s,0],[.085*s,.05*s],[.08*s,.07*s]],0xb8743a,0,9);M.ball(x,y+.085*s,z,.09*s,.055*s,.09*s,0xd9974a,12,8);M.ball(x,y+.15*s,z,.042*s,.04*s,.042*s,0xc88038,12,7)},
 pretzel(M,x,y,z,s=1,o={}){M.at(x,y,z,o.ry||0,()=>{const p=[];for(let i=0;i<=22;i++){const a=i/22*tau*.86+tau*.07+PI/2,k=i/22;p.push([Math.cos(a)*.13*s*(1+.12*sin(k*tau)),sin(a)*.1*s,.012*sin(k*PI*4)])}M.strand([[.03*s,-.075*s,.015],...p.slice(1,-1),[-.03*s,-.075*s,-.015]],()=>.02*s,0xa9642c,12,6);M.strand([[.03*s,-.075*s,.02],[0,-.01*s,.02],[-.07*s,.06*s,.02]],()=>.018*s,0xa9642c,12,5);M.strand([[-.03*s,-.075*s,-.02],[0,-.01*s,-.02],[.07*s,.06*s,-.02]],()=>.018*s,0xa9642c,12,5)},{rx:o.rx||0})},
 wheel(M,x,y,z,r,h,rind,paste,{cut=0,holes=false,turn=0,cloth=null}={}){const arc=tau-cut;M.at(x,y,z,turn,()=>{M.lathe(0,0,0,[[r*.94,0],[r,h*.16],[r,h*.84],[r*.94,h]],rind,0,cut?14:16,{arc,from:cut/2});
   if(!cut)M.disc(0,h,0,r*.95,mixColor(rind,paste,.35),0,14);else{M.color(mixColor(rind,paste,.35));const c=M.vert(0,h,0,0,1,0,0,0,0),f=M.n;for(let i=0;i<=12;i++){const a=cut/2+arc*i/12;M.vert(sin(a)*r*.95,h,-cos(a)*r*.95,0,1,0,0,0,0)}for(let i=0;i<12;i++)M.tri(c,f+i+1,f+i);for(const s of [-1,1]){const a=s*cut/2,q=[[0,0,0],[sin(a)*r,0,-cos(a)*r],[sin(a)*r,h,-cos(a)*r],[0,h,0]];M.sheet(s>0?q:q.reverse(),paste,0,{});if(holes)for(const [u,v] of [[.3,.35],[.55,.65],[.75,.3]])M.ball(sin(a)*r*u,h*v,-cos(a)*r*u,.02,.02,.02,mixColor(paste,0xa87a20,.45),0,5)}}
   if(cloth)M.lathe(0,h*.3,0,[[r*1.01,0],[r*1.015,h*.4]],cloth,9,16)})},
 spice(M,x,y,z,r,c,{sack=true,h=1}={}){if(sack){M.lathe(x,y,z,[[r*.82,0],[r*1.06,r*.5],[r*1.02,r*1.1]],0xcdb083,9,10);M.lathe(x,y+r*1.1,z,[[r*1.02,-r*.12],[r*1.2,0],[r*1.04,r*.14],[r*.9,r*.06]],0xdcc296,9,10)}else M.lathe(x,y,z,[[r*.5,0],[r*.98,r*.42],[r*1.04,r*.5],[r*.92,r*.46]],0xa9603c,0,10);const b=y+r*(sack?1.08:.42);M.lathe(x,b,z,[[r*.95,0],[r*.5,r*.5*h],[r*.12,r*.92*h],[0,r*h]],c,12,11);M.at(x+r*.35,b+r*.42*h,z-r*.3,.6,()=>{M.box(0,.03,-.02,.05,.02,.07,0xb98a50,3,{rx:-.5});M.cyl(0,.09,.05,.008,.009,.14,0xb98a50,3,4,{rx:.9})})},
 scales(M,x,y,z,s=1,ry=0,tip=.12){M.at(x,y,z,ry,()=>{M.lathe(0,0,0,[[.12,0],[.11,.03],[.03,.05],[.018,.12],[.016,.5],[.03,.53],[0,.56]],brass,0,10);M.box(0,.5,0,.56,.022,.02,brass,0,{rz:tip});for(const f of [-1,1]){const X=f*.27*cos(tip),Y=.5+f*.27*sin(tip);for(const [dx,dz] of [[-.08,.05],[.08,.05],[0,-.09]])M.box(X+dx/2,Y-.12,dz/2,.005,.25,.005,0x8a7a4a,0,{rz:dx*1.4,rx:-dz*1.4});M.lathe(X,Y-.26,0,[[.02,0],[.085,.012],[.105,.04]],brass,0,12);M.disc(X,Y-.25,0,.08,0xd9a441,0,10)}},{s})},
 jug(M,x,y,z,s,c,band=null,o={}){M.at(x,y,z,o.ry||0,()=>{M.lathe(0,0,0,[[.07,0],[.13,.09],[.14,.18],[.085,.29],[.06,.34],[.085,.4],[.075,.4]],c,0,11);if(band)for(const [k,q] of [[.12,.137],[.2,.138]])M.lathe(0,k,0,[[q,-.012],[q+.004,0],[q,.012]],band,0,11);if(o.handle!==false){const p=[];for(let i=0;i<=6;i++){const a=PI*i/6;p.push([.07+.08*sin(a),.36-.1*(1-cos(a)),0])}M.strand(p,()=>.014,c,0,5)}},{s})},
 plate(M,x,y,z,r,c,band,o={}){M.at(x,y,z,o.ry||0,()=>{M.lathe(0,0,0,[[r*.5,0],[r*.62,.012],[r,.045],[r*.98,.055],[r*.6,.024],[0,.02]],c,0,14);M.lathe(0,.004,0,[[r*.8,.034],[r*.87,.045]],band,0,14);M.disc(0,.026,0,r*.3,band,0,9)},{rx:o.rx||0})},
 bouquet(M,x,y,z,s,c1,c2,r,kind=0){const n=13;for(let i=0;i<n;i++){const a=i*2.4,q=.035+.034*sqrt(i),X=x+sin(a)*q*s*1.7,Z=z+cos(a)*q*s*1.7,Y=y+(.36-q*.9+r(.05))*s;M.cyl((x+X)/2,(y+Y)/2+.03*s,(z+Z)/2,.006,.006,.3*s,0x5f8f3f,6,3,{rz:-(X-x)*2.2,rx:(Z-z)*2.2,sway:.004});const c=i%3?c1:c2
   if(kind===1){M.lathe(X,Y-.02*s,Z,[[.012*s,0],[.042*s,.03*s],[.046*s,.075*s],[.02*s,.1*s]],c,0,6,{sway:.012})}
   else if(kind===2)M.lathe(X,Y-.03*s,Z,[[.01*s,0],[.036*s,.02*s],[.024*s,.045*s],[.031*s,.065*s],[.018*s,.095*s],[.022*s,.115*s],[0,.16*s]],c,0,5,{sway:.012})
   else{
    M.sheet(Array.from({length:10},(_,k)=>{const b=k*tau/10+i,q=(k%2?.026:.062)*s;return [X+sin(b)*q,Y+(k%2?.0:.012)*s,Z+cos(b)*q,.012,k%2?.8:1.08]}),c,0);M.lathe(X,Y,Z,[[.02*s,-.004*s],[.016*s,.012*s],[0,.016*s]],c===0xf6c244?0x8a4a20:0xf6c244,0,5,{sway:.012})}}
  for(let i=0;i<5;i++){const a=i*1.26+x;M.sheet([[x,y+.12*s,z,0],[x+sin(a+.3)*.13*s,y+.2*s,z+cos(a+.3)*.13*s,.008],[x+sin(a)*.2*s,y+.18*s,z+cos(a)*.2*s,.012],[x+sin(a-.3)*.13*s,y+.2*s,z+cos(a-.3)*.13*s,.008]],i%2?0x5f8f3f:0x7dab49,6)}},
 bolt(M,x,y,z,r,L,c,o={}){M.at(x,y,z,o.ry||0,()=>{M.cyl(0,0,0,r,r,L,c,9,11,{rz:PI/2});for(const f of [-1,1]){M.cyl(f*(L/2+.012),0,0,r*.72,r*.72,.012,mixColor(c,0xffffff,.28),9,11,{rz:PI/2});M.cyl(f*(L/2+.02),0,0,.022,.022,.06,0xa97f52,3,6,{rz:PI/2})}},{rx:o.rx||0,rz:o.rz||0})},
 placard(M,x,y,z,w,h,c,draw,ry=0){M.at(x,y,z,ry,()=>{for(const s of [-1,1])M.cyl(s*w*.36,h*.5+.1,0,.007,.007,.22,iron,0,4);M.box(0,0,0,w,h,.05,c,3);for(const s of [-1,1])M.box(0,s*h/2,-.004,w+.05,.045,.065,0x8a6240,3);M.at(0,0,-.03,0,()=>draw(M));M.at(0,0,.03,PI,()=>draw(M))})}
})
const fenceStall=(x,z,turn,w=2.3,r=.66,flancs=[])=>{for(const [u,v,q] of flancs)post(x+u*cos(turn)+v*sin(turn),z-u*sin(turn)+v*cos(turn),q);auvents.push({x,z,c:cos(turn),s:sin(turn),y0:ground(x,z)+1.8,y1:ground(x,z)+3});for(let i=0;i<6;i++){const u=(i/5-.5)*w;post(x+u*cos(turn),z-u*sin(turn),r)}}
const stand=(M,x,z,turn,fn)=>M.at(x,ground(x,z),z,turn,()=>{const from=M.n;fn(M);const g=ground(x,z);M.glaze(from,(X,Y)=>mix(.66,1,ease((Y-g)/.7)))})

const frameUp=(M,W,zb,zf,hb,hf,c,s=.1)=>{
 for(const f of [-1,1]){craft.stud(M,f*W,zb,hb,s,c);craft.stud(M,f*W,zf,hf,s,c);M.box(f*W,(hb+hf)/2-.04,(zb+zf)/2,.08,.09,hypot(zb-zf,hb-hf)+.3,c,3,{rx:-atan2(hb-hf,zb-zf)});M.box(f*W,hf-.3,zf+.2,.06,.55,.06,c,3,{rx:.72});for(const [z,h] of [[zb,hb],[zf,hf]]){M.box(f*(W-.24),h-.3,z,.06,.62,.06,c,3,{rz:-f*.78});craft.peg(M,f*(W-.07),h-.1,z-s*.55)}}
 M.box(0,hb-.05,zb,W*2+.36,.1,.09,c,3);M.box(0,hf-.05,zf,W*2+.36,.1,.09,c,3)
}
const tentAt=(W,zb,zf,yb,yf,sag=.13)=>(u,v)=>[mix(-W,W,u),mix(yb,yf,v)-sag*sin(PI*v)*(.55+.45*sin(PI*u))-.03*sin(PI*u*2)**2*sin(PI*v),mix(zb,zf,v)]
const breath=(a=.026)=>(u,v)=>a*sin(PI*v)*(.4+.6*sin(PI*u))
const poseur=M=>({P:(n,x,y,z,ry,fn,o)=>craft.pose(M,n,x,y,z,ry,fn,o),O:(n,fn)=>craft.pose(M,n,0,0,0,0,fn)})
const abri=(M,top,o,bord)=>{const from=M.n;craft.cloth(M,top,o);craft.valance(M,u=>top(u,1),bord);craft.translucide(M,from,.1)},ficelle=(M,x,y0,y1,z)=>M.cyl(x,(y0+y1)/2,z,.006,.006,y1-y0,hemp,9,3)
const stallTrades={
 fruits(M,r){
  const {P,O}=poseur(M),wood=0x8a6240;O('bâti charpente',()=>frameUp(M,1.36,.66,-.62,2.62,2.2,wood));const top=tentAt(1.56,.86,-1.2,2.84,2.31);O('bâti toile',()=>abri(M,top,{lanes:9,colors:[0x2f8f6a,0xf6ead0],sway:breath()},{lanes:9,colors:[0x2f8f6a,0xf6ead0],drop:.27}))
  O('bâti gradins',()=>{for(const [z,y] of [[-.5,.5],[-.08,.72],[.34,.94]]){M.box(0,y-.05,z,2.5,.06,.46,0xb98350,11);for(const s of [-1,0,1])M.box(s*1.15,(y-.08)/2,z,.09,y-.08,.4,wood,3,{fade:.6})}for(const s of [-1,1])M.box(s*1.275,.62,-.08,.05,.95,1.34,0x9a6a40,11,{fade:.7});M.box(0,.26,-.75,2.5,.42,.04,0x9a6a40,11,{fade:.7})})
  const set=(X,z,y,n,fn)=>P('cageot de '+n,X,y+.069,z-.078,0,()=>{craft.tray(M,0,0,0,.58,.42,.16,0xc09058,.36);M.box(0,.035,.15,.5,.1,.05,wood,3);M.at(0,.05,0,0,()=>fn(),{rx:.36})}),heap=(c,q,rows,o={})=>()=>{for(let j=0;j<rows;j++)for(let i=0;i<4;i++)craft.fruit(M,(i-1.5)*.132+(j%2)*.03-.01,q*.95+(j===1?.03:0),-.13+j*.13,q,pick(c,i+j*3),{n:6,...o});for(let j=0;j<2;j++)for(let i=0;i<3;i++)craft.fruit(M,(i-1)*.135+j*.04-.02,q*2.35,-.075+j*.125,q,pick(c,i+j+1),{n:6,...o})}
  set(-.93,-.5,.5,'pommes',heap([0xd8342c,0xe04a3c,0xc22a2a],.07,3));set(-.31,-.5,.5,'poires',heap([0xa9cc4a,0xc4d860],.066,3,{tall:1.12}));set(.31,-.5,.5,'oranges',heap([0xf6922c,0xf08020],.07,3,{stem:0}));set(.93,-.5,.5,'carottes',()=>{for(let i=0;i<9;i++)craft.carrot(M,-.22+i*.055,.05+.035*(i%2),-.0+r(-.02,.02),PI+r(-.12,.12))})
  set(-.93,-.08,.72,'choux',()=>{for(const [x,z] of [[-.15,-.04],[.13,-.06],[-.01,.09]])craft.cabbage(M,x,.02,z,.12,x>0?0x9a6a9a:0x9fc46a)});set(-.31,-.08,.72,'prunes',heap([0x8a2f5a,0x6a2a62],.055,3,{stem:0}));set(.31,-.08,.72,'citrons',heap([0xf8d83c,0xf4c82c],.06,3,{tall:1.2}));set(.93,-.08,.72,'poireaux',()=>{for(let i=0;i<6;i++){M.cyl(-.2+i*.08,.085,-.03,.023,.027,.28,0xf2f0dc,0,6,{rx:PI/2-.2});M.box(-.2+i*.08,.14,.13,.06,.02,.12,0x5f8f3f,6,{ry:r(-.2,.2),rx:-.3})}})
  set(-.62,.34,.94,'potirons',()=>{craft.pumpkin(M,-.13,.01,0,.125);craft.pumpkin(M,.14,.01,.02,.11,0xcfa040)});set(.1,.34,.94,'raisins',()=>{for(const [x,z,c] of [[-.16,-.05,0x5a2f6a],[0,.03,0x8fae4a],[.15,-.04,0x5a2f6a]])craft.grapes(M,x,.15,z,c)})
  P('balance',.92,.92,.36,-.2,()=>craft.scales(M,0,0,0,1.05));for(const [x,c] of [[-1.05,0xf0e8d6],[-.82,0xd9a066],[-.55,0xf0e8d6]])O('tresse',()=>{ficelle(M,x,1.62,2.53,.62);for(let i=0;i<6;i++)M.ball(x+.03*(i%2?1:-1),2.02-i*.08,.62,.046,.045,.046,c,0,6)});for(const s of [-1,1])O('piment pendu',()=>{ficelle(M,.3+s*.3,2.02,2.53,.62);M.ball(.3+s*.3,1.93,.62,.05,.13,.05,s>0?0xc52323:0xd8662c,0,6)})
  O('citrouille',()=>craft.pumpkin(M,1.66,0,-.52,.23));O('citrouille',()=>craft.pumpkin(M,1.72,0,.02,.18,0xcfa040));O('citrouille',()=>craft.pumpkin(M,1.58,.0,.42,.15));P('corbeille d\u2019oignons',-1.7,0,-.46,0,()=>{craft.corbeille(M,0,0,0,.24,.17);for(let i=0;i<9;i++)M.ball(.12*sin(i*2.4)*(i<7?1:.3),.13+(i<7?0:.07),.12*cos(i*2.4)*(i<7?1:.3),.058,.054,.058,i%3?0xd9a066:0x9a3a5a,0,6)});P('corbeille de pommes de terre',-1.66,0,.14,0,()=>{craft.corbeille(M,0,0,0,.22,.16,0xa8854a);for(let i=0;i<9;i++)M.ball(.11*sin(i*2.4)*(i<7?1:.3),.12+(i<7?0:.06),.11*cos(i*2.4)*(i<7?1:.3),.055,.046,.064,0xb98a5a,12,6)})
  P('panonceau',.82,1.86,-1.1,0,()=>{craft.placard(M,0,0,0,.56,.36,0x2f6a4a,M=>{craft.fruit(M,-.1,.0,-.03,.1,0xd8483c);craft.carrot(M,.15,.05,-.03,PI/2+.2,0xf08a2c,.22)});for(const s of [-1,1])ficelle(M,s*.2,.36,.452,0)});O('lanterne',()=>{craft.lampBody(M,-1.2,1.84,-.78,.8);ficelle(M,-1.2,2.11,2.34,-.78)})
 },
 pots(M,r){
  const {P,O}=poseur(M),wood=0x9a7a52,clay=[0xc2683f,0xd07f50,0xb05a38,0xdcae80],glazeC=[0x3f8f9f,0x55a074,0xe0b84a,0x2f669a];O('bâti charpente',()=>{for(const s of [-1,1])for(const [z,h] of [[.7,2.55],[-.66,2.3]]){M.cyl(s*1.34,h/2,z,.045,.062,h,wood,3,7,{rz:s*.02});for(const k of [0,.03,.06])M.lathe(s*1.32,h-.16+k,z,[[.055,-.014],[.07,0],[.055,.014]],hemp,9,7)}
   M.cyl(0,2.42,.7,.04,.04,3,wood,3,6,{rz:PI/2});M.cyl(0,2.17,-.66,.04,.04,3,wood,3,6,{rz:PI/2});for(const s of [-1,1])M.cyl(s*1.33,2.3,.02,.034,.034,1.7,wood,3,6,{rx:PI/2+.18})})
  const top=(u,v)=>[mix(-1.52,1.52,u),mix(2.72,2.3,v)-.05*sin(PI*v)*(.5+.5*sin(PI*u))-.02*sin(PI*u*3)**2*sin(PI*v),mix(.92,-1.16,v)];O('bâti toile',()=>{abri(M,top,{lanes:5,across:2,colors:[0xe0a050,0xdc984a,0xe4a858],sway:breath(.03)},{lanes:15,colors:[0xb5562c,0xf4e2bc,0xe0a050],drop:.2,kind:'pointe'});const from=M.n;craft.cloth(M,(u,v)=>[1.5+.04*sin(v*5),mix(2.6,1.02,v),mix(.62,-.4,u)+.05*sin(v*4+u*3)],{lanes:3,colors:[0xd88f42,0xe0a050],sway:(u,v)=>.045*v,down:4});craft.translucide(M,from,.08)})
  O('bâti gradins',()=>{for(let k=0;k<3;k++){const y=.46+k*.27,z=-.52+k*.4;craft.decking(M,0,y,z,2.4,.4,2,0xc79a60,r);for(const s of [-1,0,1])M.box(s*1.1,y/2-.02,z,.07,y-.03,.34,0x8a6240,3,{fade:.6})}})
  for(let i=0;i<7;i++)P('cruche',-1.03+i*.343,.488,-.52,i*1.3,()=>craft.jug(M,0,0,0,.64+.1*(i%2),i%2?pick(glazeC,i):pick(clay,i),i%2?0xf6ead0:0x4a3a2a));for(let i=0;i<6;i++)P(i%3===1?'pile d\u2019assiettes':'bol',-1.0+i*.4,.758,-.12,0,()=>{if(i%3===1)for(let j=0;j<4;j++)craft.plate(M,0,j*.03,0,.14,pick(clay,j+i),0xf6e6c4);else{const c=i%2?pick(glazeC,i+1):0xdcb894;M.lathe(0,0,0,[[.05,0],[.1,.03],[.138,.1],[.126,.104],[.09,.04],[0,.03]],c,0,12)}})
  for(const [x,k] of [[-.72,0],[-.24,1],[.24,2],[.72,0]])k===1?P('plat debout',x,1.028,.3,0,()=>{M.box(0,.02,.04,.2,.04,.1,wood,3);craft.plate(M,0,.17,-.0,.165,glazeC[3],0xf6ead0,{rx:-1.25})}):P('grand pichet',x,1.028,.28,2.4,()=>craft.jug(M,0,0,0,.86+.1*(k%2),k?0xe0b84a:glazeC[0],0xf6ead0))
  for(const [x,z,s,c] of [[1.76,-.62,1,0xc2683f],[1.84,-.02,.82,0xd07f50],[1.7,.48,.66,0xb05a38]])P('jarre',x,0,z,0,()=>{M.lathe(0,0,0,[[.12,0],[.22,.16],[.27,.4],[.22,.62],[.12,.74],[.11,.8],[.17,.86],[.15,.87],[.09,.8],[0,.78]],c,0,14);for(const k of [.34,.46])M.lathe(0,k,0,[[.262,-.012],[.272,0],[.262,.012]],0x5a3020,0,14);M.strand([[.2,.44,0],[.29,.52,0],[.25,.64,0],[.15,.72,0]],()=>.022,c,0,6);M.strand([[-.2,.44,0],[-.29,.52,0],[-.25,.64,0],[-.15,.72,0]],()=>.022,c,0,6)},{s})
  P('tour de potier',-1.82,0,-.25,0,()=>{M.lathe(0,.12,0,[[.34,-.04],[.37,0],[.34,.04]],0x9a7a52,3,14);M.disc(0,.16,0,.34,0xa98a5a,3,14);M.cyl(0,.34,0,.045,.05,.6,0x8a6240,3,7);M.cyl(0,.62,0,.2,.2,.05,0xb98a58,3,14);M.lathe(0,.645,0,[[.09,0],[.12,.08],[.1,.18],[.075,.22],[.095,.26],[.08,.26],[.06,.2],[0,.18]],0xb39a86,0,12);for(const f of [-1,1])for(const z of [.12,.42])M.box(f*.42,.29,z,.065,.58,.065,0x8a6240,3,{fade:.6});M.box(0,.6,.42,1,.05,.3,0xb98350,3);M.box(0,.6,.12,1,.05,.07,0xb98350,3)})
  P('panonceau',.85,1.7,-1.0,0,()=>{craft.placard(M,0,0,0,.5,.4,0x7a3f2a,M=>{M.lathe(0,-.13,-.02,[[.05,0],[.1,.07],[.1,.13],[.05,.2],[.07,.25]],0xf0d2a0,0,10,{sz:.4})});for(const s of [-1,1])ficelle(M,s*.18,.38,.6,0)})
 },
 cheese(M,r){
  const {P,O}=poseur(M),wood=0x7d5637,cream=0xf6e6b4;O('bâti charpente',()=>{for(const s of [-1,1]){craft.stud(M,s*1.36,.7,2.2,.12,wood);craft.stud(M,s*1.36,-.66,2.2,.12,wood);M.box(s*1.36,2.18,.02,.12,.12,1.7,wood,3);for(const z of [.7,-.66])M.box(s*1.1,1.92,z,.07,.66,.07,wood,3,{rz:-s*.78});M.box(s*1.38,.62,.02,.05,1.1,1.3,0xa9794c,11,{fade:.7})}
   for(const z of [.7,-.66])M.box(0,2.18,z,2.9,.12,.12,wood,3);M.at(0,2.2,.02,PI/2,()=>{const q=craft.roof(M,1.7,2.9,.82,0x8a7f74,r,{front:.18,back:.18,over:.34,n:4,trim:wood,sag:.03});for(const f of [-1,1])craft.gableWall(M,1.7,.82,q,f*1.39,0xb98a58,11,f)})})
  O('bâti lambrequin',()=>{const from=M.n;craft.valance(M,u=>[mix(-1.5,1.5,u),2.1,-.92],{lanes:10,colors:[0x1f4d9c,0xf6ead0],drop:.3,sway:.035});craft.translucide(M,from,.1)})
  O('bâti comptoir',()=>{M.box(0,.42,-.12,2.5,.84,.92,0xb98350,11,{fade:.65});for(let i=0;i<4;i++)M.box(-.93+i*.62,.44,-.6,.5,.62,.04,0xcf9a62,11);for(let i=0;i<5;i++)M.box(-1.24+i*.62,.44,-.6,.07,.84,.07,wood,3);M.box(0,.88,-.12,2.72,.08,1.1,0xe9dfcc,10,{soft:.4})})
  P('meule entamée',-.95,.92,-.12,0,()=>craft.wheel(M,0,0,0,.27,.2,0xe0a03a,0xfade80,{cut:.95,holes:true,turn:.3}));P('meules empilées',-.3,.92,.12,0,()=>{craft.wheel(M,0,0,0,.24,.16,0xc24a2c,0xf4dc92,{turn:1});craft.wheel(M,0,.16,0,.22,.14,0xd0ae70,cream,{cut:.8,turn:.2})});P('fromages blancs',.32,.92,.1,0,()=>{craft.wheel(M,0,0,0,.23,.13,0xf6eeda,0xfdf6de,{});craft.wheel(M,0,.13,0,.17,.1,0x8a9a6a,0xf4ecc8,{cut:1.1,turn:-.3})})
  P('crottins',-.18,.92,-.36,0,()=>{M.box(0,.012,.06,.66,.024,.34,0x9a6a40,3);for(let i=0;i<7;i++)M.lathe(-.24+(i%4)*.16,.024,-.02+floor(i/4)*.14,[[.05,0],[.062,.02],[.058,.055],[0,.06]],i%3?0xfaf4e2:0xe4dcc0,0,9)});P('planche et couteau',.86,.92,-.24,0,()=>{M.box(0,.022,0,.5,.045,.36,0x9a6a40,3);M.at(-.06,.045,0,.4,()=>{M.sheet([[-.14,0,0],[.12,0,-.09],[.12,.09,-.09],[-.14,.09,0]],0xf6d778,0);M.sheet([[-.14,0,0],[.12,0,.09],[.12,.09,.09],[-.14,.09,0]].reverse(),0xf6d778,0);M.sheet([[-.14,.09,0],[.12,.09,-.09],[.12,.09,.09]],0xe0ac48,0);M.sheet([[.12,0,-.09],[.12,0,.09],[.12,.09,.09],[.12,.09,-.09]],0xd99a3a,0)});M.at(.1,.052,-.13,.35,()=>{M.box(.06,0,0,.24,.012,.035,0xd6e0ea);M.box(-.1,.002,0,.12,.024,.03,0x5a3626,3)})})
  P('balance',.96,.92,.24,.3,()=>craft.scales(M,0,0,0,.9,0,-.1));for(let i=0;i<5;i++){const x=[.68,.46,-.27,-.49,-.71][i];P('fromage pendu',x,1.58,-.66,0,()=>{M.lathe(0,0,0,[[0,0],[.07,.05],[.085,.14],[.05,.23],[.03,.26],[.045,.3],[0,.33]],i%2?0xe8ba60:0xd8a04c,0,9);ficelle(M,0,.31,.55,0)})}
  O('bâti étagère',()=>{M.box(0,1.805,.62,1.84,.05,.26,0xb98350,3);for(const s of [-1,1])M.box(s*.82,1.97,.69,.03,.3,.02,iron)});for(let i=0;i<4;i++)P('petite meule',-.66+i*.44,1.83,.61,0,()=>craft.wheel(M,0,0,0,.125,.09,[0xe0a03a,0xf6eeda,0xc24a2c,0xe6c878][i],cream,{}))
  P('baratte',1.76,0,-.32,0,()=>{M.lathe(0,0,0,[[.2,0],[.17,.4],[.13,.72]],0xc09058,3,12);for(const k of [.1,.36,.64])M.lathe(0,k,0,[[.2-k*.09,-.02],[.21-k*.09,0],[.2-k*.09,.02]],iron,0,12);M.cyl(0,.72,0,.14,.14,.03,0xa97f52,3,11);M.cyl(0,1,0,.018,.018,.6,0xb98d5c,3,5)});P('bidon de lait',1.78,0,.28,0,()=>{M.lathe(0,0,0,[[.17,0],[.19,.3],[.12,.42],[.12,.5],[.15,.52],[.14,.52],[.1,.48],[0,.48]],0xb9c4d0,0,12);for(const s of [-1,1])M.lathe(s*.15,.4,0,[[.03,-.008],[.042,0],[.03,.008]],0x8a94a4,0,8,{rx:PI/2})});P('caisse et sa meule',-1.8,0,-.2,.1,()=>{craft.crate(M,0,0,.5,0,0);craft.wheel(M,0,.505,0,.2,.13,0xe0a03a,cream,{})})
  P('panonceau',-.92,1.7,-.948,0,()=>{craft.placard(M,0,0,0,.56,.34,0x1f4d9c,M=>{craft.wheel(M,-.02,-.11,-.02,.15,.12,0xf0b43c,0xfbe39a,{cut:1,turn:.4,holes:true})});for(const s of [-1,1])ficelle(M,s*.2,.36,.42,0)})
 },
 flowers(M,r){
  const {P,O}=poseur(M),wood=0x7f9a8a,trim=0xf4ead6;O('bâti charrette',()=>{M.box(0,.56,.05,2.4,.1,1.2,wood,3);for(const s of [-1,1]){M.box(0,.7,.05+s*.6,2.4,.22,.05,wood,11);M.box(s*1.2,.7,.05,.05,.22,1.15,wood,11);const w=[];for(let i=0;i<=16;i++){const a=i*tau/16;w.push([s*1.34,.42+.4*sin(a),.1+.4*cos(a)])}M.strand(w,()=>.04,trim,3,5);for(let i=0;i<4;i++)M.box(s*1.34,.42,.1,.035,.78,.05,trim,3,{rx:i*PI/4});M.cyl(s*1.32,.42,.1,.09,.09,.16,0xd8587a,0,9,{rz:PI/2});craft.stud(M,s*1.0,-.45,.5,.08,wood)}M.cyl(0,.42,.1,.03,.03,2.6,wood,3,6,{rz:PI/2})
   for(const [y,z] of [[.82,-.3],[1.02,.12]]){M.box(0,y-.04,z,2.26,.05,.36,0xd9c7a4,3);for(const s of [-1,0,1])M.box(s*1.06,(y-.06+.61)/2,z,.06,y-.67,.3,wood,3)}})
  const pairs=[[0xf04a40,0xf8a0bc,1],[0xf8cc48,0xff9a3d,0],[0xffffff,0xf59ab8,0],[0x8a5fc9,0xb58ae0,2],[0xe0407a,0xffffff,0],[0xf8cc48,0xffffff,1],[0x4f6fd0,0x9fb4f0,2],[0xf04a40,0xf8cc48,0]],pail=(x,y,z,s,k)=>P('seau de fleurs',x,y,z,0,()=>{M.lathe(0,0,0,[[.085*s,0],[.12*s,.17*s],[.127*s,.2*s],[.114*s,.2*s],[.1*s,.16*s],[0,.16*s]],[0x9fb0b8,0xb9603c,0x7f97a8,0xd9b795][k%4],0,11);const p=pairs[k%8];craft.bouquet(M,0,.1*s,0,s,p[0],p[1],r,p[2])})
  for(let i=0;i<6;i++)pail(-.95+i*.38,.805,-.3,.9,i);for(const i of [0,1,3,4])pail(-.84+i*.42,1.005,.12,1.0,i+3);for(const [x,z,s,k] of [[1.74,-.52,1.25,4],[1.74,.1,1.05,6],[-.62,-.86,.95,7],[.72,-.86,1,1],[-1.5,-.74,1.12,2]])pail(x,0,z,s,k)
  O('bâti parasol',()=>{const from=M.n;M.lathe(.42,.6,.36,[[.05,0],[.045,.9],[.06,1],[.04,1.1],[.035,1.97]],trim,3,8);const n=12,R0=1.62,cx=0,cz=-.3,rim=u=>{const a=u*tau;return [cx+R0*sin(a),2.32+.03*Math.cos(a*6)**2,cz+.93*cos(a)]},c=[0xe8648c,0xfff2e6];craft.cloth(M,(u,v)=>{const e=rim(u);return [mix(.42,e[0],v),mix(2.86,e[1],v)+.07*sin(PI*v),mix(.36,e[2],v)]},{lanes:n,down:4,colors:c,sway:(u,v)=>.02*v*v});craft.valance(M,u=>rim(u),{lanes:n,colors:c,drop:.22,sway:.03});craft.translucide(M,from,.09);for(let i=0;i<n;i++){const e=rim(i/n);craft.rope(M,[.42,2.62,.36],[e[0]*.96+.02,e[1]-.045,e[2]*.96],-.04,.014,trim,2)}M.ball(.42,2.93,.36,.07,.07,.07,0xd8587a,0,8)})
  O('guirlande de roses',()=>{for(let i=0;i<=16;i++){const u=i/16,x=-1.16+2.32*u,y=.72-.09*sin(PI*((u*4)%1));futaie.boule(M,x,y,-.6,.07,.06,.05,i%2?0x5f8f3f:0x7dab49,3);if(i%2)M.ball(x,y+.015,-.645,.04,.036,.034,pick(palette.fleur,i),0,6,{sway:.004})}})
  P('panonceau',0,.3,-.662,0,()=>craft.placard(M,0,0,0,.8,.26,0xd8587a,M=>{for(const s of [-1,0,1]){for(let k=0;k<5;k++){const b=k*tau/5;M.ball(s*.22+sin(b)*.045,cos(b)*.045,-.01,.032,.032,.012,s?0xfff2e6:0xf6c244,0,6)}M.ball(s*.22,0,-.025,.025,.025,.015,s?0xf6c244:0xfff2e6,0,6)}}))
 },
 fish(M,r){
  const wood=0x6f7f86;const {P,O}=poseur(M);O('bâti charpente',()=>frameUp(M,1.38,.7,-.66,2.6,2.24,wood));const top=tentAt(1.58,.92,-1.22,2.82,2.34,.12);O('bâti toile',()=>abri(M,top,{lanes:11,colors:[0x2f7391,0xf6ead0],sway:breath(.03)},{lanes:11,colors:[0xf6ead0,0x2f7391],drop:.28,kind:'pointe',sway:.036}))
  O('bâti tréteaux',()=>{for(const x of [-1.1,0,1.1])craft.trestle(M,x,.0,.66,1.05,wood);M.box(0,.43,-.72,2.62,.5,.04,0x7f969c,11,{fade:.7});for(const s of [-1,1])M.box(s*1.3,.4,0,.04,.46,1.4,0x7f969c,11,{fade:.7})})
  P('dalle et sa pêche',0,.86,-.04,0,()=>{M.box(0,0,0,2.66,.09,1.36,0x5f6f7c,10,{soft:.3});M.box(0,.05,-.66,2.66,.1,.05,0x4f5f6c,10);litDeGlace11(M,1.27,-.60,.60,.045,31);for(let i=0;i<16;i++){const x=r(-1.25,1.25),z=r(-.55,.55),a=r(6);M.sheet([[x,.055,z],[x+.1*sin(a),.075,z+.1*cos(a)],[x+.2*sin(a+.3),.058,z+.2*cos(a+.3)],[x+.09*sin(a+.5),.06,z+.09*cos(a+.5)]],i%2?0x4f6f3a:0x3f5a34,6)}
   const y=.085;for(let i=0;i<6;i++)craft.fish(M,-1.12+i*.125,y,-.3+.02*(i%2),PI/2+.06,.4,0x2f6f8a,{h:.17,spots:0x173a4a});for(let i=0;i<3;i++)craft.fish(M,-.18+i*.22,y+.01,-.28,PI/2-.1,.52,0xd9705a,{h:.26});for(let i=0;i<3;i++)craft.fish(M,.62+i*.24,y+.015,-.27+.03*i,PI/2+.05,.56,0x8a93a0,{h:.3,spots:0x3a4450})
   for(let i=0;i<6;i++)craft.fish(M,-1.14+i*.125,y,.3,PI/2-.04,.27,0x8fa9bd,{h:.17});for(const [x,k] of [[-.18,1],[.14,.9]])M.at(x,y-.010,.3,x*3,()=>poisson9(M,'sole',{fin:0,long:.44*k}))
   M.at(.56,y-.035,.27,.5,()=>poisson9(M,'poulpe',{fin:0,long:.37,sol:1}));M.at(1.02,y-.035,.29,.3,()=>poisson9(M,'homard',{fin:0,long:.52,sol:1}))
  },{rx:-.2})
  for(const [x,z,k] of [[-1.74,-.5,0],[1.74,-.46,1],[1.72,.14,2]])P(['corbeille de moules','corbeille de coquilles','corbeille de crabes'][k],x,0,z,0,()=>{craft.corbeille(M,0,0,0,.25,.17);const [X,Y,Z]=[0,.1,0];for(let i=0;i<[8,5,3][k];i++){const a=i*2.4,q=.03+(k?.026:.017)*i;k<2?M.at(X+sin(a)*q,Y+.030+.004*(i%3),Z+cos(a)*q,a,()=>poisson9(M,k?'coquille':'moule',{fin:0,long:k?.13:.105}),{rx:.35*sin(i*3),rz:k?.25*cos(i*2):.9*sin(i*5)}):M.at(X+sin(a)*.10,Y+.022+.012*(i%2),Z+cos(a)*.10,a+1,()=>poisson9(M,i>1?'etoile':'crabe',{fin:0,long:i>1?.17:.21}),{rx:.12*sin(i*2)})}})
  P('cuve aux sardines',-1.78,0,.2,0,()=>{M.lathe(0,0,0,[[.25,0],[.31,.2],[.32,.4],[.29,.62],[.265,.62],[.265,.5]],0x9a7448,3,13);for(const [k,q] of [[.12,.295],[.5,.31]])M.lathe(0,k,0,[[q-.004,-.03],[q+.014,0],[q-.004,.03]],iron,0,13);M.disc(0,.56,0,.27,0xb9cfd8,0,12);for(let i=0;i<6;i++){const a=i*2.4;craft.fish(M,.1*sin(a),.6+.012*(i%3),.1*cos(a),a,.24,i%2?0x93acbe:0x9fb8cc,{h:.2})}})
  for(let i=0;i<4;i++)P('poisson pendu',[-.66,-.32,.5,.84][i],1.98,.655,0,()=>{ficelle(M,0,-.045,.57,0);M.at(0,-.26,0,PI/2+.3*sin(i*4),()=>poisson9(M,['maquereau','rouget','bar','dorade'][i%4],{fin:0,long:.46}),{rx:-PI/2})})
  P('billot et balance',1.82,0,.68,.3,()=>{M.lathe(0,0,0,[[.21,0],[.19,.05],[.18,.6]],0x9a7a58,grain.ecorce,12);M.disc(0,.6,0,.18,0xcfa878,3,12);craft.scales(M,0,.6,0,.86,0,.14)});O('lanterne',()=>{craft.lampBody(M,-.92,1.84,-.82,.8);ficelle(M,-.92,2.11,2.35,-.82)});P('panonceau',.86,1.84,-1.08,0,()=>{craft.placard(M,0,0,0,.62,.3,0x28506f,M=>craft.fish(M,.0,0,-.02,PI,.46,0xf6ead0,{h:.34,rx:-PI/2}));for(const s of [-1,1])ficelle(M,s*.22,.33,.5,0)})
 },
 cloths(M,r){
  const wood=0x6a4a3a,dyes=[0x7a2a8c,0xc52323,0x1f4d9c,0xf0b43c,0x2f8f6a,0xf6ead0,0xd8587a,0x28506f];const {P,O}=poseur(M);O('bâti charpente',()=>frameUp(M,1.4,.72,-.6,2.86,2.36,wood,.11));const top=tentAt(1.6,.92,-1.18,3.06,2.47,.15);O('bâti toile',()=>{abri(M,top,{lanes:3,across:3,colors:[0x5a3a86,0x6a4698,0x5a3a86],sway:breath(.03)},{lanes:9,colors:[0xf0c04a,0x5a3a86],drop:.22,kind:'droit',sway:.03});for(let i=0;i<=9;i++){const p=top(i/9,1);M.ball(p[0],p[1]-.25,p[2],.03,.05,.03,0xf0c04a,9,5,{sway:.03})}})
  O('étoffes à la tringle',()=>{M.cyl(0,2.2,.62,.022,.022,2.76,0xa97f52,3,6,{rz:PI/2});for(const f of [-1,1])M.box(f*1.318,2.2,.64,.05,.06,.1,wood,3);for(let k=0;k<4;k++){const x0=[-1.34,-.82,.3,.84][k],w=.5,c=dyes[(k*3+1)%8];craft.cloth(M,(u,v)=>[x0+w*u,2.2-1.05*v-.03*sin(u*PI)*v,.62+.05*sin(u*PI*4)*(.35+.65*v)],{lanes:1,across:8,down:4,colors:[c],sway:(u,v)=>.05*v});for(const y of [.86,.94])M.sheet([[x0+w*.0,2.2-1.05*y-.03,.585,.045],[x0+w,2.2-1.05*y-.03,.585,.045],[x0+w,2.2-1.05*y-.075,.585,.045],[x0,2.2-1.05*y-.075,.585,.045]],0xf0c04a,9)}})
  O('rideau rayé',()=>craft.cloth(M,(u,v)=>[-1.5-.06*sin(v*3),mix(2.592,.72,v),mix(.7,-.5,u)+.05*sin(v*5+u*8)],{lanes:4,colors:[0xc52323,0xf0b43c],down:5,sway:(u,v)=>.05*v}))
  O('bâti comptoir',()=>{for(const x of [-1.05,0,1.05])craft.trestle(M,x,-.08,.82,.9,wood);craft.decking(M,0,.86,-.08,2.6,.96,5,0xb98350,r)});O('tapis',()=>craft.cloth(M,(u,v)=>v<.5?[mix(-1.05,.2,u),.912,mix(.3,-.57,v*2)]:[mix(-1.05,.2,u),mix(.912,.34,v*2-1),-.575-.02*sin(u*9)],{lanes:5,colors:[0x1f4d9c,0xf6ead0,0x1f4d9c,0xc52323],down:6,sway:(u,v)=>v>.6?.02*(v-.6):0}))
  for(let i=0;i<5;i++){const x=.42+(i%3)*.36,k=floor(i/3),h=.05;P('pile d\u2019étoffes',x,.8875,-.24+k*.4,0,()=>{for(let j=0;j<4-k;j++)M.box(0,.025+j*h,0,.3,h-.004,.3-.012*(j%2),dyes[(i*3+j*2)%8],9,{ry:r(-.04,.04),soft:.45})})}
  P('rouleaux du comptoir',-.42,.912,-.05,0,()=>{for(let i=0;i<5;i++)craft.bolt(M,-.36+i*.166,.079,0,.079,.66,dyes[(i*5+2)%8],{ry:PI/2});for(let i=0;i<4;i++)craft.bolt(M,-.277+i*.166,.216,0,.079,.62,dyes[(i*3+4)%8],{ry:PI/2})})
  P('râtelier de rouleaux',1.86,0,-.1,0,()=>{for(const s of [-1,1])for(const z of [-.4,.4]){M.box(s*.235,.52,z,.045,1.04,.045,wood,3,{fade:.6});}for(let k=0;k<3;k++){for(const z of [-.4,.4])M.box(0,.15+k*.3,z,.5,.045,.045,wood,3);for(let i=0;i<2;i++)craft.bolt(M,(i-.5)*.2,.265+k*.3,0,.092,1.05,dyes[(k*2+i*5+1)%8],{ry:PI/2})}})
  P('aune',.66,.8875,-.475,.03,()=>{M.box(0,.011,0,.95,.022,.045,0xe2c08a,3);for(let i=0;i<9;i++)M.box(-.42+i*.105,.024,0,.008,.004,.04,ink)});P('ciseaux',-1.17,.8875,-.36,0,()=>{for(const s of [-1,1]){M.box(s*.03,.008,-.05,.026,.01,.2,0xc9d4e4,0,{ry:s*.3});M.lathe(s*.065,.008,.07,[[.028,-.007],[.042,0],[.028,.007]],0x3b3f55,0,9)}})
  P('panonceau',-.86,1.98,-1.06,0,()=>{craft.placard(M,0,0,0,.56,.38,0x7a2a8c,M=>{for(const s of [-1,1])M.at(s*.09,0,-.02,0,()=>{M.cyl(0,0,0,.055,.055,.24,s>0?0xf0c04a:0xf6ead0,9,9);M.sheet([[0,.12,-.05],[s*.13,.1,-.05],[s*.12,-.14,-.05],[0,-.12,-.05]],s>0?0xf0c04a:0xf6ead0,9)})});for(const s of [-1,1])ficelle(M,s*.2,.37,.496,0)});O('lanterne',()=>{craft.lampBody(M,1.2,1.9,-.78,.8);ficelle(M,1.2,2.17,2.51,-.78)})
 },
 spices(M,r){
  const wood=0x8a5a3a,dust=[0xf0aa1c,0xd0401c,0xe4cc4a,0x8a4420,0x6a8f38,0xf4dfb0,0x9a2f42,0xe87a2c,0x4a3428],{P,O}=poseur(M);O('bâti charpente',()=>{for(const s of [-1,1])for(const [z,h] of [[.7,2.7],[-.62,2.5]]){M.lathe(s*1.36,0,z,[[.1,0],[.1,.08],[.05,.12],[.05,.9],[.075,.96],[.045,1.02],[.045,h-.2],[.07,h-.12],[.05,h]],wood,3,8);M.ball(s*1.36,h+.05,z,.055,.06,.055,brass,0,8)}for(const [z,h] of [[.7,2.62],[-.62,2.42]])M.cyl(0,h,z,.032,.032,2.8,wood,3,6,{rz:PI/2});for(const s of [-1,1])M.cyl(s*1.36,2.52,.04,.03,.03,1.5,wood,3,6,{rx:PI/2+.15})})
  const top=(u,v)=>{const q=tentAt(1.5,.9,-.98,2.84,2.54,.08)(u,v);q[1]+=.42*sin(PI*u)**1.4*sin(PI*clamp(v*.9+.05))**1.2;return q};O('bâti toile',()=>{abri(M,top,{lanes:8,across:1,down:6,colors:[0x9a2f52,0xe8a83c],sway:breath(.028)},{lanes:8,colors:[0xe8a83c,0x9a2f52],drop:.24,sway:.03});for(let i=0;i<8;i++){const p=top((i+.5)/8,1);M.lathe(p[0],p[1]-.36,p[2],[[.002,0],[.03,.02],[.022,.08],[.012,.12]],brass,9,6,{sway:.03})}})
  O('bâti table',()=>{craft.decking(M,0,.58,-.36,2.5,.6,3,0xa9713f,r);craft.decking(M,0,.84,.2,2.5,.56,3,0xa9713f,r);for(const x of [-1.13,0,1.13]){M.box(x,.27,-.36,.08,.54,.5,wood,3,{fade:.6});M.box(x,.4,.2,.08,.8,.46,wood,3,{fade:.6})}});O('bâti jupe',()=>craft.cloth(M,(u,v)=>[mix(-1.25,1.25,u),mix(.6,.12,v),-.668-.02*sin(u*22)*v],{lanes:14,colors:[0x9a2f52,0xe8a83c,0x28607f,0xe8a83c],down:2,sway:(u,v)=>.018*v}))
  for(let i=0;i<5;i++)P('sac d\u2019épice',-1.0+i*.5,.6095,-.36,0,()=>craft.spice(M,0,0,0,.175,dust[i],{h:1.1+.1*(i%2)}));for(let i=0;i<4;i++)P('écuelle d\u2019épice',-.6+i*.32,.8695,.12,0,()=>craft.spice(M,0,0,0,.135,dust[i+5],{sack:false,h:1.15}))
  for(let i=0;i<4;i++)P('bocal',.66+(i%2)*.2,.8695,.08+floor(i/2)*.24,0,()=>craft.bocal(M,0,0,0,1.15,[0x5f8f3f,0xd97a2c,0x9a2f42,0xf0d9a8][i]));P('mortier',1.1,.8695,.06,0,()=>{M.lathe(0,0,0,[[.06,0],[.045,.03],[.09,.1],[.1,.16],[.085,.16],[.05,.08],[0,.06]],0xb9b2a6,2,12);M.cyl(.03,.17,-.01,.016,.026,.24,0xcfc8bc,2,7,{rz:-.42})});P('balance',-1.0,.8695,.24,.25,()=>craft.scales(M,0,0,0,.8,0,.08))
  for(let k=0;k<6;k++)O(k%2?'piments pendus':'tresse d\u2019ail',()=>{const x=-1.05+k*.42,c=k%2?0xd22c1c:0xf6eedc;ficelle(M,x,1.79,2.62,.67);for(let i=0;i<8;i++){const y=2.32-i*.07,a=i*2.4;k%2?M.strand([[x,y,.66],[x+sin(a)*.05,y-.03,.66+cos(a)*.04],[x+sin(a)*.075,y-.1,.66+cos(a)*.06]],u=>.016*(1-u*.75),c,0,4):M.ball(x+sin(a)*.035,y,.66+cos(a)*.03,.036,.034,.036,c,0,6)}})
  for(let k=0;k<3;k++)P('botte de cannelle',-.36+k*.17,.928,.38,.3*(k-1),()=>{for(let i=0;i<5;i++)M.cyl((i-2)*.022,.0+.018*(i%2),0,.012,.012,.24,0x9a5a30,3,5,{rx:PI/2});M.lathe(0,.005,0,[[.05,-.012],[.058,0],[.05,.012]],0xc52323,9,8,{rx:PI/2})})
  for(const [x,z,k] of [[1.74,-.46,1],[1.76,.12,2],[-1.7,-.62,0]])P('grand sac d\u2019épice',x,0,z,0,()=>craft.spice(M,0,0,0,.24,dust[k],{h:.95}));for(const f of [-1,1])O('lanterne',()=>{craft.lampBody(M,f*.72,2.0,-.76,.75);ficelle(M,f*.72,2.25,2.645,-.76)})
  P('panonceau',0,2.0,-.9,0,()=>{craft.placard(M,0,0,0,.5,.32,0xb8862c,M=>{M.lathe(0,-.1,-.02,[[.1,0],[.13,.05],[.12,.1]],0x8a2a4a,0,10,{sz:.4});M.lathe(0,0,-.02,[[.11,0],[.05,.08],[0,.13]],0xe8481c,0,10,{sz:.4})});for(const s of [-1,1])ficelle(M,s*.18,.34,.62,0)})
 }
}
const flancs={fruits:[[1.68,-.34,.32],[1.7,.12,.26],[-1.69,-.2,.36]],pots:[[1.78,-.4,.36],[1.76,.3,.32],[-1.82,-.1,.42]],cloths:[[1.86,-.34,.34],[1.86,.14,.34]],cheese:[[1.77,-.3,.24],[1.78,.26,.22],[-1.8,-.2,.36]],flowers:[[1.74,-.4,.24],[1.74,.1,.2],[-.62,-.86,.16],[.72,-.86,.16],[-1.5,-.74,.2]],fish:[[1.74,-.2,.42],[1.82,.6,.24],[-1.76,-.2,.42]],spices:[[1.75,-.2,.42],[-1.7,-.62,.3]]}
const pitches={coeur:[['fruits',8.6,55.4,2.55,81],['pots',12,60.2,1.95,82],['cloths',4.4,55.2,2.78,83]],rue:[['cheese',-6.4,33.5,-PI/2,85],['flowers',4.99,34.69,.324,86]],quai:[['fish',30.2,50.65,-PI/2,87],['spices',30.3,62.4,-PI/2,84]]}
for(const [q,list] of Object.entries(pitches)){quarter=q;for(const [k,x,z,turn,seed] of list){chantier(M=>stand(M,x,z,turn,M=>stallTrades[k](M,dice(seed))));fenceStall(x,z,turn,2.3,.66,flancs[k])}}
post(10.45,55.2,.66)
quarter='coeur';chantier(M=>{craft.crate(M,3.70,50.40,.74);craft.crate(M,3.74,50.38,.52,.74,.35);craft.barrel(M,4.56,50.36);craft.barrel(M,5.29,50.44,.92);craft.sack(M,3.42,53.28,0xc9a878,.85)})
quarter='peuple'
lodge({id:'aldric',name:'Aldric',job:'drapier',at:[4.76,54.24],turn:2.78,do:'attend',spec:{skin:skins[4],hair:hairs[4],style:'court',beard:'moustache',top:0x4a2f6a,low:0x3a3040,trim:0xf0c04a,hat:'beret',hatColor:0xc52323,scarf:0xf0b43c},lines:['Touche ce velours. Voilà. Maintenant, touche ton armure.','Une aune de lin, deux compliments : c\u2019est mon prix de gros.','Le vent choisit ses couleurs. Moi, je les mets en rang.']})
lodge({id:'safiya',name:'Safiya',job:'épicière',at:[29.27,62.4],turn:-PI/2,do:'attend',spec:{skin:skins[3],hair:hairs[4],style:'long',top:0x8a2a4a,robe:0x8a2a4a,trim:0xe0a03c,apron:0xe0a03c,hat:'fichu',hatColor:0xe0a03c,laugh:true},lines:['Safran, poivre long, cannelle : trois mers dans un sac.','Une pincée de piment avant un duel ? À tes risques.','Le gros sel, c\u2019est pour la soupe. Et pour les rivaux trop sûrs d\u2019eux.']})
//@@ mets.js
'use strict'
const mets=(()=>{
 const {pow,exp}=Math,bosse9=(x,l)=>exp(-(x*x)/(l*l)),bruit9=(x,y,z=0)=>{const s=sin(x*127.1+y*311.7+z*74.7)*43758.5453;return s-floor(s)},mel=mixColor
 const peau=(M,nu,nv,f,ton,sens=1)=>{
  const o=M.n,e=2e-3;for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++){
   const u=i/nu,v=j/nv,p=f(u,v),a=f(u-e,v),b=f(u+e,v),c=f(u,max(0,v-e)),d=f(u,min(1,v+e)),ux=b[0]-a[0],uy=b[1]-a[1],uz=b[2]-a[2],vx=d[0]-c[0],vy=d[1]-c[1],vz=d[2]-c[2];let x=uy*vz-uz*vy,y=uz*vx-ux*vz,z=ux*vy-uy*vx;const L=hypot(x,y,z)
   if(L<1e-9){const q=f(u,v<.5?.03:.97);x=p[0]-q[0];y=p[1]-q[1];z=p[2]-q[2];const s=hypot(x,y,z)||1;M.color(ton(u,v,p));M.vert(...p,x/s,y/s,z/s,0,0,0);continue}
   M.color(ton(u,v,p));M.vert(...p,x*sens/L,y*sens/L,z*sens/L,0,0,0)}
  for(let j=0;j<nv;j++)for(let i=0;i<nu;i++){const a=o+j*(nu+1)+i,b=a+1,c=a+nu+1,d=c+1;sens>0?M.idx.push(a,b,c,b,d,c):M.idx.push(a,c,b,b,c,d)}
 }
 const pain=(M,L,r,ton,{nu=58,nv=36,plat=.8,creux=()=>0}={})=>peau(M,nv,nu,(u,v)=>{const x=-L*cos(v*PI),h=u*tau,q=r(x/L),k=q+creux(x,h)*min(1,q/.03);return [x,k*cos(h)*(cos(h)<0?plat:1),k*sin(h)]},(u,v,p)=>ton(p[0],u*tau,p),1)
 const tour=(M,P,ton,{n=36,m=4,onde=null}={})=>{const K=P.length-1;peau(M,n,K*m,(u,v)=>{const q=min(K-1e-6,v*K),i=floor(q),k=q-i,A=P[max(0,i-1)],B=P[i],C=P[i+1],D=P[min(K,i+2)],s=d=>.5*(2*B[d]+(C[d]-A[d])*k+(2*A[d]-5*B[d]+4*C[d]-D[d])*k*k+(3*B[d]-A[d]-3*C[d]+D[d])*k*k*k),h=u*tau,r=max(0,s(0))*(onde?1+onde(h,v):1);return [r*sin(h),s(1),-r*cos(h)]},(u,v,p)=>ton(v,u*tau,p),-1)}
 const part=(M,L,A,haut,bas,ton,flanc)=>{const n=18,m=20,pt=(r,a,y)=>[r*L*sin(a),y,L*.5-r*L*cos(a)]
  peau(M,m,n,(u,v)=>pt(u,mix(-A,A,v),haut(u,mix(-A,A,v))),(u,v,p)=>ton(u,mix(-A,A,v),1,p),-1);peau(M,m,n,(u,v)=>pt(u,mix(-A,A,v),bas(u)),(u,v,p)=>ton(u,mix(-A,A,v),-1,p),1)
  for(const s of [-1,1])peau(M,m,6,(u,v)=>pt(u,s*A,mix(bas(u),haut(u,s*A),v)),(u,v,p)=>flanc(u,v,p),s);peau(M,n,6,(u,v)=>pt(1,mix(-A,A,u),mix(bas(1),haut(1,mix(-A,A,u)),v)),(u,v,p)=>ton(1,mix(-A,A,u),2,p),-1)}
 const croute=(k,q=0)=>mel(mel(0xf0b45e,0xc27a30,clamp(k)),0x7a4218,clamp(q)),goutte=(M,x,y,z,a,b,c,t,n=9,o={})=>M.ball(x,y,z,a,b,c,t,0,n,o)
 const F={
  miche:M=>{const coupe=(x,h)=>{let g=0,l=0;const s=angleDiff(h,0);for(const k of [-.15,-.05,.05,.15]){const d=x-k-s*.045,w=bosse9(s,.75);g=max(g,bosse9(d,.013)*w);l=max(l,bosse9(d-.021,.011)*w)}return [g,l]}
   pain(M,.255,q=>.122*pow(max(0,1-pow(abs(q),2.7)),.5),(x,h)=>{const [g,l]=coupe(x,h),c=cos(h),n=bruit9(Math.round(x*90),Math.round(h*9));let t=croute(.55-.35*c+.35*n*.5,.22*max(0,-c)+l*.75);if(c>.1&&n>.62&&l<.4)t=mel(t,0xf6ead0,.55*c);return mel(t,0xf8e6bc,g)},{creux:(x,h)=>{const [g,l]=coupe(x,h);return -.016*g+.010*l}})},
  bretzel:M=>{
   F.fil(M,F.noeud(),u=>.0205+.016*bosse9(u-.5,.16),(u,h)=>{const v=bosse9(u-.5,.07)*bosse9(angleDiff(h,1.6),.5);return mel(croute(.95,.55+.25*cos(h)),0xf4dcae,v)},84,11);const Q=F.noeud();for(let i=0;i<26;i++){const q=Q[4+Math.round(i*2.05)]||Q[30],r=dice(900+i);M.box(q[0]+r(-.014,.014),q[1]+r(-.004,.02),q[2]+.021+r(0,.006),.0095,.0095,.0085,0xfffdf4,0,{rx:r(3),ry:r(3)})}},
  noeud:()=>{const K=[[-.105,-.052,.034],[-.050,.012,.034],[.004,.058,.030],[.050,.098,.012],[.110,.112,0],[.156,.060,0],[.150,-.020,0],[.096,-.090,0],[0,-.122,0],[-.096,-.090,0],[-.150,-.020,0],[-.156,.060,0],[-.110,.112,0],[-.050,.098,-.004],[-.004,.058,.004],[.050,.012,.022],[.105,-.052,.034]],P=[];for(let i=0;i<K.length-1;i++)for(let k=0;k<4;k++){const q=k/4,A=K[max(0,i-1)],B=K[i],C=K[i+1],D=K[min(K.length-1,i+2)];P.push([0,1,2].map(d=>.5*(2*B[d]+(C[d]-A[d])*q+(2*A[d]-5*B[d]+4*C[d]-D[d])*q*q+(3*B[d]-A[d]-3*C[d]+D[d])*q*q*q)))}P.push(K.at(-1));return P},
  fil:(M,P,r,ton,m=60,n=10)=>{const K=P.length-1,at=u=>{const q=clamp(u)*K,i=min(K-1,floor(q)),k=q-i;return P[i].map((x,d)=>mix(x,P[i+1][d],k))};let N=[0,0,1];const rep=u=>{const a=at(u-.012),b=at(u+.012),t9=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],L=hypot(...t9)||1,T9=t9.map(x=>x/L),d=N[0]*T9[0]+N[1]*T9[1]+N[2]*T9[2],n9=N.map((x,i)=>x-d*T9[i]),l=hypot(...n9)||1,A=n9.map(x=>x/l);return [at(u),A,[T9[1]*A[2]-T9[2]*A[1],T9[2]*A[0]-T9[0]*A[2],T9[0]*A[1]-T9[1]*A[0]]]}
   const o=M.n;for(let i=0;i<=m;i++){const u=i/m,[c,A,B]=rep(u),bout=sqrt(max(0,1-pow(max(0,1-min(i,m-i)/1.6),2))),R9=r(u)*bout;for(let j=0;j<=n;j++){const h=j/n*tau,x=cos(h),y=sin(h);M.color(ton(u,h));M.vert(c[0]+(A[0]*x+B[0]*y)*R9,c[1]+(A[1]*x+B[1]*y)*R9,c[2]+(A[2]*x+B[2]*y)*R9,A[0]*x+B[0]*y,A[1]*x+B[1]*y,A[2]*x+B[2]*y,0,0,0)}}for(let i=0;i<m;i++)for(let j=0;j<n;j++){const a=o+i*(n+1)+j,b=a+n+1;M.idx.push(a,a+1,b,a+1,b+1,b)}},
  brioche:M=>{const cote=(h,v)=>v>.12&&v<.62?.055*cos(h*9)*sin((v-.12)/.5*PI):0;tour(M,[[0,-.105],[.078,-.105],[.098,-.07],[.128,.0],[.138,.035],[.118,.072],[.066,.092],[0,.094]],(v,h)=>mel(croute(v<.55?.1+.35*(.5-.5*cos(h*9)):.55,v>.55?.12:0),0xffd890,bosse9(v-.5,.07)*.6),{onde:cote,n:54,m:3});goutte(M,.006,.112,.004,.066,.058,.064,0xc9782c,20,{shade:.25});for(let i=0;i<9;i++){const r=dice(41+i),h=r(tau),q=r(.02,.05);M.box(.006+q*sin(h),.112+.058*sqrt(1-(q/.066)**2)+.001,.004+q*cos(h),.011,.006,.011,0xfffaf0,0,{ry:r(3),rx:q*6*cos(h),rz:-q*6*sin(h)})}},
  tourte:M=>{const fente=(h,v)=>v>.60&&v<.93?max(...[0,1,2,3,4].map(k=>bosse9(angleDiff(h,k*tau/5+.3)*(1.08-v)*3.2,.075)*bosse9(v-.77,.11))):0;tour(M,[[0,-.05],[.118,-.05],[.146,.0],[.156,.022],[.162,.036],[.146,.046],[.128,.040],[.075,.064],[0,.074]],(v,h)=>{const f=fente(h,v),n=bruit9(Math.round(h*12),Math.round(v*30));return f>.45?mel(0x7fa85a,0xf4ecc0,n):croute(.25+.4*n*.6+(v<.4?.3:0),(v>.42&&v<.56?.12+.12*cos(h*16):0)+f*1.2)},{onde:(h,v)=>v>.36&&v<.66?.032*cos(h*16)*sin((v-.36)/.3*PI):0,n:80,m:3})},
  tarte:M=>{part(M,.27,.42,(r,a)=>r>.82?.018+(.036+.004*cos(a*26))*pow(sin(clamp((r-.82)/.18)*PI*.93),.6):.018*min(1,r*8),r=>-.022*min(1,r*8)+(r>.86?.004:0),(r,a,f)=>f===1&&r<.82?mel(0xf0b23a,0xd9862a,.3+.4*bruit9(Math.round(r*20),Math.round(a*20))):croute(.35+.3*bruit9(Math.round(r*18),Math.round(a*16)),r>.95?.25:.05),(u,v,p)=>u>.83||v<.36?croute(.2,.0):mel(0xffe08a,0xf0b23a,v))
   for(let k=0;k<4;k++)for(let i=0;i<=k;i++){const r=.17+k*.185,a=k?mix(-.27,.27,i/k)*(.9+.02*k):0,x=r*.27*sin(a),z=.135-r*.27*cos(a);goutte(M,x,.024+.002*(i%2),z,.026+.005*min(2,k),.0085,.016,i%2?0xf8dc84:0xf2c65a,12,{ry:-a+.35*(i%2?1:-1),rx:.22});goutte(M,x,.0265+.002*(i%2),z-.009,.022,.006,.006,0xd06a2a,8,{ry:-a+.35*(i%2?1:-1)})}},
  epices:M=>{const c=0x9a5426,d=.021,b=(x,y,a,q,rz=0)=>goutte(M,x,y,0,a,q,d,c,20,{rz,shade:.18}),gl=(P,r=.0052)=>M.strand(P.map(([x,y])=>[x,y,.0185]),()=>r,0xfff8ea,0,6),oeil=(x,y,r,t)=>goutte(M,x,y,.0195,r,r,.006,t,9)
   b(0,.128,.069,.064);b(0,.015,.066,.082);for(const f of [-1,1]){b(f*.088,.045,.056,.030,f*.42);b(f*.044,-.085,.036,.075,f*.16);gl([[f*.112,.080],[f*.120,.060],[f*.124,.040]]);gl([[f*.022,-.128],[f*.045,-.122],[f*.070,-.128]]);oeil(f*.024,.140,.0088,0xfff8ea);oeil(f*.024,.140,.0042,0x3a1c10)}
   gl([[-.030,.114],[-.016,.102],[0,.098],[.016,.102],[.030,.114]]);for(const [y,t] of [[.055,0xd8303c],[.022,0x3f9a52],[-.011,0xd8303c]])oeil(0,y,.0105,t)},
  coing:M=>{peau(M,20,14,(u,v)=>{const h=u*tau,w=(v-.5)*PI,k=(x,p)=>Math.sign(x)*pow(abs(x),p);return [.047*k(cos(w),.42)*k(sin(h),.42),.045*k(sin(w),.42),.047*k(cos(w),.42)*k(cos(h),.42)]},(u,v)=>mel(0xf08a28,0xffd9a0,bruit9(Math.round(u*40),Math.round(v*28))>.66?.75:.0),1)},
  dragees:M=>goutte(M,0,0,0,.046,.031,.034,0xf6c8d8,16,{shade:.12}),
  datte:M=>{peau(M,14,16,(u,v)=>{const x=-.052*cos(v*PI),h=u*tau,r=.026*pow(sin(v*PI),.6)*(1+.07*cos(h*5+x*40));return [x,r*cos(h),r*sin(h)]},(u,v)=>mel(0x7a3a1a,0x3e1a0c,.5+.5*cos(u*tau*5+v*6)),1)},
  reglisse:M=>{F.fil(M,[[-.17,0,0],[-.06,.004,0],[.06,-.003,0],[.17,0,0]],()=>.0175,(u,h)=>mel(0x3a2018,0x6a4028,.5+.5*sin(u*90+h*2)),44,10);M.lathe(.128,0,0,[[.0185,-.014],[.0215,0],[.0185,.014]],0xc52323,9,12,{rz:PI/2})},
  nougat:M=>{const k=(x,p)=>Math.sign(x)*pow(abs(x),p);peau(M,26,44,(u,v)=>{const x=-.165*cos(v*PI),h=u*tau,q=pow(max(0,1-pow(abs(x/.165),12)),.5);return [x,.036*q*k(cos(h),.5),.050*q*k(sin(h),.5)]},(u,v)=>mel(0xfff8e8,0xf0e0c0,bruit9(Math.round(u*26),Math.round(v*44))*.7),1)
   for(let i=0;i<34;i++){const r=dice(77+i*3),h=r(tau),x=r(-.145,.145),c=k(cos(h),.5)*.0355,z=k(sin(h),.5)*.0495,am=i%3;goutte(M,x,c,z,am?.013:.009,.0075,.0085,am===1?0xb4743a:am?0xe8c48a:0x8fb04e,8,{ry:r(3),rx:-h})}},
  pomme:M=>{tour(M,[[0,-.078],[.030,-.093],[.072,-.080],[.106,-.026],[.113,.026],[.092,.074],[.050,.092],[.018,.078],[0,.058]],(v,h)=>{const n=bruit9(Math.round(h*14),3),k=v>.80?bosse9(v-1,.16):v<.12?bosse9(v,.08):0;return mel(mel(0xd42a26,0xb01420,.5+.5*sin(h*2+1)),0xe8c84a,clamp(k*(.7+.5*n)+(n>.8&&v>.35?.22:0)))},{onde:(h,v)=>.03*cos(h*5)*(v<.3?1:.25),n:40,m:4});M.strand([[0,.066,0],[.004,.10,.002],[.014,.128,.004]],u=>.0062+.002*u,0x5a3a1e,0,7);M.sheet([[.010,.112,.003],[.036,.136,.018],[.072,.134,.022],[.048,.112,.008]],0x5f9a3a,0)},
  trognon:M=>{tour(M,[[0,-.078],[.030,-.093],[.066,-.080],[.060,-.058],[.032,-.030],[.026,.0],[.032,.034],[.058,.060],[.060,.080],[.040,.092],[.018,.078],[0,.058]],v=>v<.24||v>.70?0xc8242a:mel(0xfdf4d8,0xe8d0a0,bosse9(v-.45,.12)),{n:26,m:3,onde:(h,v)=>v>.25&&v<.7?.16*cos(h*3+v*9):0});M.strand([[0,.066,0],[.004,.10,.002],[.014,.128,.004]],u=>.0062+.002*u,0x5a3a1e,0,7);for(const s of [-1,1])goutte(M,s*.018,-.004,.024,.0065,.012,.005,0x4a2412,7,{rz:s*.4})},
  tomme:M=>{part(M,.23,.40,r=>.052*min(1,r*9),r=>-.052*min(1,r*9),(r,a,f)=>f===2?mel(0xc88a3a,0x8a5a2a,bruit9(Math.round(a*30),5)):mel(0xfbe08a,0xf2c860,r*.6+.3*bruit9(Math.round(r*14),Math.round(a*14))),(u,v)=>u>.955?0xb87a34:mel(0xfbe490,0xf4cf68,.5*bruit9(Math.round(u*16),Math.round(v*8))));for(const [r,a,y,q] of [[.45,-.40,.012,.017],[.7,-.40,-.018,.013],[.72,.40,.02,.018],[.42,.40,-.012,.012],[.58,-.1,.052,.015],[.8,.2,.052,.011]])goutte(M,r*.23*sin(a),y,.115-r*.23*cos(a),q,q*.8,q,0xe0a93e,10)},
  sardine:M=>{const r=x=>.043*pow(max(0,1-pow(abs((x-.02)/.165),2.2)),.62);peau(M,16,40,(u,v)=>{const x=mix(-.145,.185,v),h=u*tau,q=r(x)*(x>.15?.95:1)+.0012;return [x,q*1.12*cos(h),q*.66*sin(h)]},(u,v,p)=>{const c=cos(u*tau),b=[-.075,-.03,.015,.06].some(k=>abs(p[0]-k-.012*c)<.0065)&&c>-.55;return b?0x2a2220:p[0]>.122?mel(0x8a97a2,0x5a6672,.5+.5*c):mel(mel(0xe6ecee,0x5f7486,clamp(.5+.75*c)),0xd9a25a,.22+.2*bruit9(Math.round(p[0]*90),Math.round(u*16)))},1)
   for(const s of [-1,1]){goutte(M,.142,.012,s*.0165,.0085,.0085,.005,0xfff4d8,9);goutte(M,.143,.012,s*.0208,.0046,.0046,.0028,0x17121a,7)}M.sheet([[-.140,.0,0],[-.195,.052,.002],[-.178,.0,0],[-.195,-.052,-.002]],0x6a7a88,0);M.sheet([[.03,.044,0],[-.045,.066,0],[-.055,.038,0]],0x5f7080,0);M.sheet([[.03,-.044,0],[-.02,-.064,0],[-.025,-.042,0]],0x8a98a4,0)},
  arete:M=>{const o=0xf6f0e0;M.strand([[-.150,0,0],[0,.004,0],[.115,0,0]],()=>.0058,o,0,7);for(let i=0;i<8;i++){const x=-.095+i*.027,l=.034*sin((i+1.6)/10*PI)+.006;for(const s of [-1,1])M.strand([[x,0,0],[x-.008,s*l*.6,.004],[x-.020,s*l,.006]],u=>.0042-.0022*u,o,0,5)}goutte(M,.142,.0,0,.036,.030,.019,0xd8d2c0,12);for(const s of [-1,1])M.strand([[.134,.018,s*.019],[.150,.0,s*.019]],()=>.0032,0x2a2220,0,4),M.strand([[.150,.018,s*.019],[.134,.0,s*.019]],()=>.0032,0x2a2220,0,4);M.sheet([[-.146,0,0],[-.195,.050,.002],[-.176,0,0],[-.195,-.050,-.002]],0xc9ccc4,0)},
  baton:M=>{M.cyl(.02,0,0,.0068,.0068,.50,0xcfa468,0,8,{rz:PI/2});M.lathe(-.228,0,0,[[.0068,0],[0,-.03]],0xcfa468,0,8,{rz:-PI/2})},
  viande:M=>{peau(M,18,12,(u,v)=>{const h=u*tau,w=(v-.5)*PI,k=(x,p)=>Math.sign(x)*pow(abs(x),p),q=1+.05*sin(h*3+v*7);return [.036*k(sin(w),.6),.046*q*k(cos(w),.55)*k(cos(h),.7),.044*q*k(cos(w),.55)*k(sin(h),.7)]},(u,v)=>mel(mel(0x8a4a26,0x5a2a16,bruit9(Math.round(u*14),Math.round(v*9))),0x24140e,bosse9(sin(u*tau*2+v*5),.25)*.7),1)},
  poivron:M=>{peau(M,18,8,(u,v)=>{const h=u*tau,q=.045*(1+.07*cos(h*4)),w=(v-.5)*PI;return [.017*sin(w),q*pow(max(0,cos(w)),.3)*cos(h),q*pow(max(0,cos(w)),.3)*sin(h)]},(u,v)=>mel(0xd8262a,0x9a1418,bruit9(Math.round(u*18),1)*.6),1)},
  oignon:M=>{peau(M,18,8,(u,v)=>{const h=u*tau,w=(v-.5)*PI,q=.042*pow(max(0,cos(w)),.35);return [.016*sin(w),q*cos(h),q*sin(h)]},(u,v)=>mel(0xfbf2dc,0xc890a8,bosse9(v-.5,.16)*.7+(bruit9(Math.round(u*12),2)>.7?.3:0)),1)},
  tasse:M=>{tour(M,[[0,-.080],[.056,-.080],[.062,-.072],[.050,-.064],[.078,-.030],[.092,.030],[.096,.066],[.088,.068],[.084,.030],[.066,-.030],[0,-.046]],(v,h)=>v>.3&&v<.52&&cos(h*8)>.3?0x3f7f5a:0xfaf2de,{n:40,m:3});M.strand(Array.from({length:9},(_,i)=>{const h=PI*i/8;return [.086+.046*sin(h),.034-.040*(1-cos(h)),0]}),()=>.0105,0xfaf2de,0,8)},
  fiole:M=>{tour(M,[[0,-.090],[.046,-.090],[.062,-.074],[.064,-.030],[.052,.012],[.024,.040],[.020,.072],[.029,.080],[.029,.090],[.018,.092],[.014,.07]],(v,h)=>v<.52?mel(0x7a2a6a,0xb05a9a,bosse9(angleDiff(h,2.2),.35)*.9):mel(0xb8dcd4,0xffffff,bosse9(angleDiff(h,2.2),.4)),{n:28,m:3});M.sheet([[.030,-.066,-.0585],[-.030,-.066,-.0585],[-.030,-.016,-.0585],[.030,-.016,-.0585]].reverse(),0xf6ead0,0)},
  bouchon:M=>M.lathe(0,0,0,[[0,-.018],[.013,-.018],[.017,.014],[.012,.020],[0,.020]],0xc08a54,0,12),
  bol:M=>{tour(M,[[0,-.066],[.060,-.066],[.058,-.054],[.108,-.020],[.140,.040],[.144,.062],[.134,.064],[.126,.036],[.088,-.022],[0,-.036]],(v,h)=>v>.36&&v<.60?(cos(h*12)>0?0xc8552a:0xf4e6c8):mel(0xb98050,0x9a6238,bruit9(Math.round(h*10),Math.round(v*12))),{n:44,m:3})},
  cuillere:M=>{M.strand([[.015,.004,0],[.07,.012,0],[.15,.010,0],[.205,.004,0]],u=>.0085-.002*sin(u*PI),0xb98a58,3,8);M.ball(-.016,-.002,0,.034,.011,.024,0xc89a66,0,14,{shade:.2})},
  chope:M=>{tour(M,[[0,-.105],[.080,-.105],[.090,-.098],[.082,-.070],[.078,.040],[.084,.082],[.088,.092],[.078,.094],[.072,.060],[.072,-.060],[0,-.080]],(v,h)=>{const y=v*10;return y>1.2&&y<2.6||y>5.2&&y<7.2?0x8a94a4:mel(0xb07a44,0x7a4c26,.25+.55*(cos(h*14)>.86?1:.3*bruit9(Math.round(h*2.2),1)))},{n:56,m:3});M.strand(Array.from({length:11},(_,i)=>{const h=PI*i/10;return [.076+.066*pow(sin(h),.7),.056-.056*(1-cos(h)),0]}),()=>.0135,0x8a94a4,0,8)},
  mousse:M=>{for(let i=0;i<15;i++){const h=i*2.399,q=.072*sqrt(i/15);goutte(M,q*sin(h),.004+.010*bruit9(i,2)+.012*(1-q/.072),q*cos(h),.027,.020+.006*bruit9(i,1),.027,i%3?0xfffaf0:0xf6ecd8,9)}}
 }
 Object.assign(F,{
  bonhomme12:M=>{const c=0xa9652f,b=(x,y,a,q,rz=0)=>goutte(M,x,y,0,a,q,.022,c,20,{rz,shade:.18}),gl=(P,t=0xfff8ea,r=.0050)=>M.strand(P.map(([x,y,z=.0190])=>[x,y,z]),()=>r,t,0,6),point=(x,y,r,t,z=.0200)=>goutte(M,x,y,z,r,r,.0062,t,9)
   b(0,.128,.069,.064);b(0,.015,.066,.082);for(const f of [-1,1]){b(f*.088,.045,.056,.030,f*.42);b(f*.044,-.085,.036,.075,f*.16)
    gl([[f*.110,.082],[f*.117,.070],[f*.112,.058],[f*.121,.046],[f*.117,.034]]);gl([[f*.020,-.126],[f*.032,-.117],[f*.045,-.126],[f*.057,-.117],[f*.069,-.126]])
    point(f*.024,.136,.0080,0x2a1610);point(f*.0225,.1385,.0026,0xffffff,.0255);point(f*.040,.116,.0098,0xe0705c)}
   gl([[-.024,.110],[-.012,.101],[0,.0985],[.012,.101],[.024,.110]]);gl([[-.050,.160,.0150],[-.034,.170,.0165],[-.017,.163,.0185],[0,.172,.0165],[.017,.163,.0185],[.034,.170,.0165],[.050,.160,.0150]],0xfff8ea,.0066)
   for(const [t,d] of [[0xc8262c,0],[0xe2473f,.0085]])gl([[-.050,.078-d,.0150],[-.022,.069-d,.0215],[.006,.067-d,.0225],[.034,.071-d,.0205],[.052,.079-d,.0145]],t,.0078);gl([[.018,.062,.0235],[.023,.040,.0245],[.021,.018,.0240]],0xc8262c,.0088);gl([[.010,.022,.0245],[.021,.019,.0265],[.032,.021,.0245]],0xfff8ea,.0042)
   for(const [y,t] of [[.040,0x2f6fb4],[.010,0xfff8ea],[-.020,0x2f6fb4]])point(-.012,y,.0098,t)},
  coeur12:M=>{const e=.0074,X=q=>16*sin(q)**3*e,Y=q=>(13*cos(q)-5*cos(2*q)-2*cos(3*q)-cos(4*q))*e,miel=(x,y)=>mel(0xb56f30,0x8f4f20,.55*bruit9(Math.round(x*90),Math.round(y*90)))
   peau(M,60,22,(u,v)=>{const q=u*tau,k=pow(max(0,sin(v*PI)),.62);return [X(q)*k,Y(q)*k,.0265*Math.sign(cos(v*PI))*pow(abs(cos(v*PI)),.55)]},(u,v,p)=>{const k=pow(sin(v*PI),.62);return v<.5&&k<.70?mel(0xc4322e,0xe2584a,bosse9(k-.45,.30)*.6):miel(p[0],p[1])},1)
   const bord=k=>Array.from({length:41},(_,i)=>{const q=i/40*tau;return [X(q)*k,Y(q)*k,.0205]});M.strand(bord(.735),()=>.0048,0xfff8ea,0,6);for(let i=0;i<30;i++){const q=(i+.5)/30*tau;goutte(M,X(q)*.865,Y(q)*.865,.0170,.0066,.0066,.0062,0xfff8ea,7)}
   for(let i=0;i<3;i++){const h=i*PI/3+PI/2,c=cos(h)*.040,s9=sin(h)*.040;M.strand([[-c,.006-s9,.0265],[0,.006,.0282],[c,.006+s9,.0265]],()=>.0040,0xfff8ea,0,6);for(const f of [-1,1])for(const d of [-1,1]){const a9=h+d*.72;M.strand([[f*c*.58,.006+f*s9*.58,.0272],[f*(c*.58+cos(a9)*.0145),.006+f*(s9*.58+sin(a9)*.0145),.0268]],()=>.0032,0xfff8ea,0,5)}}},
  orge12:M=>{F.fil(M,[[-.170,0,0],[-.100,.001,0],[-.030,0,0],[.040,0,0],[.095,0,0],[.136,.007,0],[.163,.029,0],[.169,.060,0],[.153,.088,0],[.124,.098,0],[.100,.090,0]],()=>.0185,(u,h)=>{const q=sin(u*88+h);return q>.18?mel(0xd42f35,0xf0605a,clamp(cos(h-.8))*.55):q>-.02?0x2f8f6a:mel(0xfff8f0,0xf3dfd8,.5+.5*cos(h+2.4))},88,10)},
  marrons12:M=>{tour(M,[[0,-.0285],[.018,-.0275],[.031,-.0150],[.0355,.0020],[.0300,.0175],[.0160,.0280],[.0045,.0340],[0,.0385]],(v,h)=>v<.20?mel(0xcaa06a,0xb58450,bruit9(Math.round(h*6),Math.round(v*30))):mel(mel(0x6a341c,0x3c190c,.5+.5*cos(h*3+v*5)),0xa8643a,bosse9(angleDiff(h,2.4),.30)*bosse9(v-.52,.20)*.8),{n:26,m:3,onde:h=>.05*cos(h*2)})
   for(const [w,l] of [[0,.019],[PI/2,.013]])goutte(M,0,.0215,-.0160,l,.0062,.0062,0xf6dfa4,9,{ry:w?.5:0,rx:-.62,rz:w});M.strand([[-.017,.0262,-.0140],[0,.0300,-.0150],[.017,.0262,-.0140]],()=>.0021,0x24100a,0,5)},
  cornet12:M=>{tour(M,[[0,-.135],[.010,-.133],[.040,-.050],[.071,.036],[.0745,.044],[.068,.044],[.050,.012],[0,.006]],(v,h)=>v>.60?0xe6d2aa:sin(h*4+v*9)>.72?0xc8322e:mel(0xf4e6c8,0xdcc496,bruit9(Math.round(h*5),Math.round(v*16))*.7),{n:32,m:3});M.sheet([[.022,-.085,-.030],[.052,.020,-.054],[.068,.041,-.030],[.036,-.050,-.016]].reverse(),0xeedcb4,0)
   for(let i=0;i<8;i++){const h=i*2.4,q=i<6?.043:.014,x=q*sin(h),z=q*cos(h),y=.038+(i>5?.018:0)+.006*(i%3);goutte(M,x,y,z,.026,.022,.024,i%3?0x5e2c16:0x7a4022,12,{ry:h,rz:.5*sin(i*1.7),shade:.2});goutte(M,x*1.06,y+.0170,z*1.06,.0105,.0052,.0048,0xf2d898,7,{ry:h*1.3})}},
  tasse12:(M,ton=0x4f7d9c)=>{const sombre=mel(ton,0x1a1410,.34);tour(M,[[0,-.080],[.058,-.080],[.066,-.072],[.062,-.062],[.086,-.028],[.094,.026],[.092,.060],[.095,.067],[.087,.069],[.083,.030],[.066,-.030],[0,-.046]],(v,h)=>{const n=bruit9(Math.round(h*11),Math.round(v*40));return v>.80?0x5a4438:v>.60?0xf3ead6:v>.47?mel(0xf3ead6,ton,n*.35):mel(ton,sombre,.35*n+.4*bosse9(angleDiff(h,2.2),.7))},{n:44,m:3})
   for(let i=0;i<6;i++){const h=i*tau/6+.26,r=.0935,pt=(a9,b9)=>[r*sin(h+a9),.002+b9,-r*cos(h+a9)];for(let k=0;k<3;k++){const w=k*PI/3;M.strand([pt(-cos(w)*.17,-sin(w)*.0155),pt(0,0),pt(cos(w)*.17,sin(w)*.0155)],()=>.0022,0xf6fbff,0,4)}}
   M.strand(Array.from({length:9},(_,i)=>{const h=PI*i/8;return [.086+.046*sin(h),.034-.040*(1-cos(h)),0]}),()=>.0110,ton,0,8)},
  canelle12:M=>{for(const [x,z,l,rz] of [[-.022,-.034,.150,.36],[-.006,-.046,.122,.24]])M.lathe(x,-.034,z,[[0,0],[.0085,0],[.0105,l*.5],[.0092,l],[.0050,l],[.0050,l*.88],[0,l*.88]],z>-.04?0x7a4222:0x9a5a30,0,10,{rz,rx:-.16});M.lathe(.034,-.003,.004,[[0,0],[.0265,0],[.0288,.0035],[.0265,.0070],[0,.0072]],0xf08a2a,0,18);M.lathe(.034,.0035,.004,[[0,0],[.0222,0],[.0222,.0045],[0,.0048]],0xffbf58,0,14);for(let i=0;i<6;i++)M.at(.034,.0084,.004,i*PI/3,()=>M.box(0,0,.011,.0016,.0012,.019,0xfff0c8,0));for(let i=0;i<3;i++){const h=i*2.1+.4;goutte(M,-.030+.020*sin(h),.0015,.034+.014*cos(h),.0050,.0042,.0050,0x3a1a12,7)}}})
 F.liquide=(M,r,c)=>{M.disc(0,0,0,r,c,0,26,1);if(c===0xd8742a)for(let i=0;i<9;i++){const h=i*2.4,q=r*.72*sqrt((i+.5)/9);i%3?M.sheet([[q*sin(h),.003,q*cos(h)],[q*sin(h)+.012,.003,q*cos(h)+.006],[q*sin(h)+.004,.003,q*cos(h)+.014]].reverse(),0x4f8a3a,0,{single:true}):M.box(q*sin(h),.004,q*cos(h),.020,.014,.020,0xf0cc84,0,{ry:h})}}
 const forme=(k,...x)=>{const M=new Mason();F[k](M,...x);return M}
 const mordre=(m,boules,n,mie,plein=null)=>{
  const g=m.geometry,P=g.attributes.position.array,N=g.attributes.normal.array,K=g.attributes.color.array,c=new T.Color(),k=P.length/3,vide=plein?new Uint8Array(k):null;let pris=0
  for(let i=0;i<k;i++){let x=P[i*3],y=P[i*3+1],z=P[i*3+2],b=null;for(let tour9=0;tour9<2;tour9++)for(const q of boules){const X=x-q[0],Y=y-q[1],Z=z-q[2],d=X*X+Y*Y+Z*Z;if(d>=q[3]*q[3])continue;const s=X*n[0]+Y*n[1]+Z*n[2],a=-s+sqrt(max(0,s*s-d+q[3]*q[3]));x+=n[0]*a;y+=n[1]*a;z+=n[2]*a;b=q}
   if(!b)continue;pris++;P[i*3]=x;P[i*3+1]=y;P[i*3+2]=z;let X=b[0]-x,Y=b[1]-y,Z=b[2]-z;const L=hypot(X,Y,Z)||1;N[i*3]=X/L;N[i*3+1]=Y/L;N[i*3+2]=Z/L;c.setHex(typeof mie==='function'?mie(x,y,z):mie);const e=.86+.22*bruit9(Math.round(x*160),Math.round(y*160),Math.round(z*160));K[i*3]=c.r*e;K[i*3+1]=c.g*e;K[i*3+2]=c.b*e;if(vide&&!plein(x,y,z))vide[i]=1}
  if(vide){const I=g.index.array;for(let i=0;i<I.length;i+=3)if(vide[I[i]]&&vide[I[i+1]]&&vide[I[i+2]])I[i]=I[i+1]=I[i+2];g.index.needsUpdate=true}
  for(const q of ['position','normal','color'])g.attributes[q].needsUpdate=true;return pris
 }
 const ronger=(m,q,mie,n)=>{const g=m.geometry,P=g.attributes.position.array,K=g.attributes.color.array,L=g.userData.anneaux;if(!L)return 0;const c=new T.Color(mie),w=n+1,C=[];let pris=0
  for(let i=0;i<L;i++){let x=0,y=0,z=0;for(let j=0;j<n;j++){const k=(i*w+j)*3;x+=P[k]/n;y+=P[k+1]/n;z+=P[k+2]/n}C.push([x,y,z,hypot(x-q[0],y-q[1],z-q[2])<q[3]])}
  for(let i=0;i<L;i++)if(C[i][3]){pris++;let v=-1;for(let d=1;d<L&&v<0;d++){if(i-d>=0&&!C[i-d][3])v=i-d;else if(i+d<L&&!C[i+d][3])v=i+d}const o=C[v]||C[i];for(let j=0;j<w;j++){const k=(i*w+j)*3;for(let s=0;s<3;s++)P[k+s]=o[s];K[k]=c.r;K[k+1]=c.g;K[k+2]=c.b}}
  for(let k=L*w*3;k<P.length;k+=3)if(hypot(P[k]-q[0],P[k+1]-q[1],P[k+2]-q[2])<q[3]*1.12){P[k]=q[0];P[k+1]=q[1];P[k+2]=q[2]}
  for(const s of ['position','color'])g.attributes[s].needsUpdate=true;return pris}
 const ecailler=(m,x)=>{const A=m.geometry.attributes.position,P=A.array,O=m.userData.chair9??=P.slice();for(let i=0;i<P.length;i+=3){const k=O[i]<x+.016*(bruit9(Math.round(O[i+1]*120),Math.round(O[i+2]*90))-.5)?.05:1;P[i+1]=O[i+1]*k;P[i+2]=O[i+2]*k}A.needsUpdate=true}
 return {F,forme,mordre,ronger,ecailler,bosse:bosse9,bruit:bruit9,outils:{peau,pain,tour,part,croute,goutte}}
})()
//@@ herboristerie.js
'use strict'
const herbo11={martele:60,ecaille:61,fiole:62,image:63,eau:64,seche:65,losange:66,marbre:67,matiere:null}
{
 const H=herbo11
 interieur.objets=interieur.objets.replace('void objet9(float g){','void objetH0(float g){')+`
  void objetH(float g){
   float G=floor(g+.01),code=floor(fract(g+.01)*512.-9.12),o=floor(code/32.),s=mod(code,8.)+vPiece.z*7.+vPiece.w*13.;vec2 p=vPlan.xy,px=dFdx(p),py=dFdy(p);float P=max(length(px),length(py));vec3 c=vColor,h=al3(vec2(s,7.3)),N=normalize(vNo),O=normalize(uOeilV-vLieu);float nv=clamp(abs(dot(N,O)),0.,1.);
   if(G<60.5){ // cuivre martelé : chaque coup de marteau laisse une petite cuvette, la patine brune dort aux coutures
    const float T=.050;vec2 q=p/T;q.y*=1.1547;float i=floor(q.y);q.x+=.5*mod(i,2.);vec2 k=vec2(floor(q.x),i);vec3 a=al3(k+3.);vec2 z=fract(q)-.5-(a.xy-.5)*.26;z.y*=.866;float r=length(z),net=1.-smoothstep(.0045,.019,P);vec4 n=br(p*.8+h.xy),m=br(p*3.7+h.yz);
    Pe=z*(.42+.30*a.z)*smoothstep(.60,.34,r)*net+(n.rg-.5)*.09;float cr=smoothstep(.38,.60,r)*net,sale=smoothstep(.56,.86,n.b+.25*(m.g-.5));Kc=c*(.88+.24*n.g)*(1.-.20*cr);Kc=mix(Kc,Kc*vec3(.56,.40,.32),sale*.55);Mt=.98-.42*sale;Gl=.84-.26*n.r-.20*sale;}
   else if(G<61.5){ // peau de crocodile : petites écailles bombées sur les flancs, plaques larges sous le ventre (ornement 1)
    bool v=o>.5;vec2 T=v?vec2(.074,.10):vec2(.052,.042),q=p/T;float i=floor(q.y);q.x+=.5*mod(i,2.);vec2 k=vec2(floor(q.x),i),z=fract(q)-.5;vec3 a=al3(k+9.);float R9=v?.12:.24;vec2 w=abs(z)-(.5-R9);float d=length(max(w,0.))+min(max(w.x,w.y),0.)-R9,net=1.-smoothstep(.0055,.022,P);vec4 n=br(p*.9+h.xy);
    float fond=smoothstep(.030,-.075,d);Kc=c*mix(1.,mix(.40,1.10,fond)*(.80+.40*a.x),net)*(.84+.32*n.r);Pe=-z*(v?.40:.95)*smoothstep(.02,-.10,d)*net;Gl=.40*mix(1.,fond,net);}
   else if(G<62.5){ // fiole : verre épais, liqueur au fond, jour qui s'y rassemble. p.y : hauteur, de 0 à 1 ; ornement : jusqu'où elle est pleine, 7 se remplit goutte à goutte
    float niv=o<.5?-.1:o>6.5?mix(.13,.60,fract(uTemps/84.)):o*.115,e=smoothstep(niv+.010,niv-.006,p.y),f=pow(1.-nv,2.4);vec4 n=br(p*vec2(1.3,.7)+h.xy);
    vec3 L=c*c*1.15+c*.10,clair=c*(1.25+.55*n.r);float coeur=smoothstep(.95,.15,abs(p.y-niv*.45)/max(.12,niv*.75))*nv;Em=mix(L*.20,clair*(.26+.62*coeur),nv)*uAmb*1.7*e+c*step(6.5,o)*.55*coeur*e*(.8+.2*sin(uTemps*1.7));
    vec3 vide=mix(uMurA*.34,vec3(.52,.66,.60)*.30,.45);Kc=mix(vide*(1.-.35*nv),c*.10,e);Kc=mix(Kc,vec3(.80,.92,.88),f*.42+.55*smoothstep(.014,.0,abs(p.y-niv))*step(.02,niv)*.5);Gl=1.;Pe=(n.rg-.5)*.05;}
   else if(G<63.5){ // image peinte. 0 papier, 1 faïence, 2 bois peint, 3 tapis, 4 aile, 5 vitrail, 6 parchemin
    bool la=uPretes.x>.5;vec4 t=la?texture2D(uTableaux,p):vec4(.42,.36,.26,1.);vec2 m2=p*2048.;vec4 n=br(p*7.),m=br(p*31.);
    if(o<.5){Kc=t.rgb*c*(.93+.14*n.r);Gl=.05;He=(m.g-.5)*.00001;}
    else if(o<1.5){Kc=t.rgb*c;Gl=.95;Pe=(n.rg-.5)*.07;}
    else if(o<2.5){Kc=t.rgb*c*(.84+.32*n.r);Gl=.34;Pe=(m.rg-.5)*.10;}
    else if(o<3.5){float net=1.-smoothstep(.25,.9,P*2048.*.55);vec2 z=fract(m2*.55)-.5;Kc=t.rgb*c*(.88+.24*n.r)*mix(1.,.74+.40*al(floor(m2*.55)),net)*mix(1.,1.-1.5*z.y*z.y,net);Vl=.55;Pe=(n.rg-.5)*.10;}
    else if(o<4.5){float f=pow(1.-nv,1.5);Kc=t.rgb*c;Kc=mix(Kc,Kc.gbr*1.35+vec3(.02,.04,.10),f*.38*smoothstep(.02,.30,max(t.b,t.g)-t.r*.35));Gl=.30;Vl=.35;}
    else if(o<5.5){float l=max(t.r,max(t.g,t.b)),v=smoothstep(.055,.14,l);Em=pow(t.rgb,vec3(1.28))*c*v*uCielC*(.96+.34*n.g)*(1.+.16*uJourC);Kc=mix(vec3(.055,.055,.065),t.rgb*.06,v);Gl=mix(.30,1.,v);Pe=(n.rb-.5)*.16*v+(m.rg-.5)*.10;}
    else{Kc=t.rgb*c*(.90+.20*n.r);Gl=.10;Pe=(n.rg-.5)*.06;}}
   else if(G>66.5){vec4 n=br(p*.42+h.xy*3.),n2=br(p*1.7+h.yz*2.),m=br(p*5.1);float v=abs(n.r-.5+.30*(n2.r-.5)),veine=(1.-smoothstep(.0,.030,v))*.60+(1.-smoothstep(.0,.010,abs(n2.b-.5)))*.28;Kc=c*(.93+.12*n.b)*(.97+.06*m.g);Kc=mix(Kc,Kc*vec3(.58,.60,.62),veine);Gl=.92;Pe=(n2.rg-.5)*.014;} // marbre poli
  else if(G>65.5)vitrail(p,P); // losanges au plomb, comme aux fenêtres de la maison
  else if(G<64.5){vec4 n=br(p*1.7+vec2(uTemps*.021,-uTemps*.013)),m=br(p*3.9-vec2(uTemps*.031,uTemps*.017));Kc=c*.34;Em=c*c*uAmb*.30;Pe=(n.rg-.5)*.28+(m.gb-.5)*.16;Gl=1.;} // eau
   else{float k=br(p*1.9+h.xy).r,v=smoothstep(.11,.0,abs(p.y));Kc=c*mix(.66,1.30,k)*(1.-.26*v);Em=c*c*uAmb*.10;Pe=(br(p*2.3+h.yz).rg-.5)*.5;Gl=.08;Vl=.30;} // feuille sèche
  }
  void objet9(float g){if(g>59.5)objetH(g);else objetH0(g);}`
 const vide=layered?new T.DataTexture(new Uint8Array([120,100,70,255]),1,1):null;if(vide)vide.needsUpdate=true
 H.reglages={uTableaux:{value:vide},uPretes:{value:new T.Vector3(0,0,0)}}
 H.moi={value:new T.Vector4(0,1.25,0,0)}
 H.lire=()=>{if(H.lue||!layered||typeof Image!=='function'||typeof document.createElement!=='function')return;H.lue=true;const i=new Image();i.onerror=()=>{H.lue=false};i.onload=()=>{const t=H.image11=new T.Texture(i);t.colorSpace=T.SRGBColorSpace;t.generateMipmaps=true;t.minFilter=T.LinearMipmapLinearFilter;t.anisotropy=min(4,R.capabilities.getMaxAnisotropy());t.needsUpdate=true;H.reglages.uTableaux.value=t;H.reglages.uPretes.value.x=1};i.src='herbier.webp?v=79'}
 const voit='uniform vec4 uMoiH;float voit9(vec3 p){vec3 D=p-cameraPosition,K=uMoiH.xyz-cameraPosition;float k=dot(D,K)/dot(K,K),v=smoothstep(.50,1.15,length(D));if(uMoiH.w>.5&&k<.93&&k>0.)v=min(v,smoothstep(.62,1.05,length(D-K*k)/(1.32*k))+smoothstep(.86,.93,k));return v;}'
 H.peau=()=>{if(H.matiere)return H.matiere;const m=H.matiere=matiereInterieure({...interieur.u,...H.reglages});if(!layered)return m
  const avant=m.onBeforeCompile;m.customProgramCacheKey=()=>'herbo11';m.onBeforeCompile=S=>{avant(S);S.uniforms.uMoiH=H.moi;S.fragmentShader=S.fragmentShader.replace('#include <common>','#include <common>\n'+voit).replace('#include <clipping_planes_fragment>',`#include <clipping_planes_fragment>
   {float v9=voit9(vSol);if(v9<.995&&v9<fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))*.98+.01)discard;}`)};return m}
 listeners.push((name,e)=>{
  if(name==='draw'){if(!roomNow?.herbo)return;{const {k,n}=soleil9();H.heure.value.set(k,n)}H.moi.value.set(a.x,a.floor+1.25,a.z,pastime||sheet?0:1);if(H.croco)H.croco.rotation.set(.030*sin(t*.83)+.008*sin(t*2.1),0,.014*sin(t*.61+1))}
  else if(name==='town'){if(e.open)later(H.lire,2500);else if(H.image11){H.image11.dispose();H.image11=null;H.lue=false;H.reglages.uTableaux.value=vide;H.reglages.uPretes.value.x=0}}
  else if(name==='room'&&roomNow?.herbo)H.lire()})
 const metier=()=>metier9(),pose=(M,g,o={})=>M.genreDe?M.build(g,{...o,material:H.peau()}):M.build(g,o)
 const cases11={vitrail:[4,4,580,840],carte:[596,4,720,520],lune:[1324,4,360,360],enseigne:[1692,4,352,150],faience0:[1692,162,352,168],faience1:[1692,334,352,168],faience2:[1692,506,352,168],faience3:[1692,678,352,168],etiquettes:[596,532,720,212],avis:[596,752,720,92],grimoire:[1324,372,360,250],mandragore:[1324,630,360,214],
  sauge:[4,852,262,372],lavande:[272,852,262,372],pavot:[540,852,262,372],camomille:[808,852,262,372],digitale:[1076,852,262,372],tapis:[1352,852,692,460],rinceau:[1352,1320,692,100],dos:[1352,1428,692,104],papillons:[4,1232,1336,300]}
 const ailes11={machaon:[[[0,0],[.06,.30],[.40,.66],[.84,.86],[.94,.80],[.86,.52],[.74,.24],[.62,.02],[.30,-.04]],[[0,.02],[.34,.02],[.60,-.10],[.66,-.32],[.60,-.52],[.64,-.86],[.54,-.90],[.48,-.60],[.30,-.58],[.10,-.38]]],
  morpho:[[[0,0],[.08,.34],[.46,.74],[.90,.84],[.98,.72],[.90,.42],[.84,.14],[.60,-.04],[.28,-.06]],[[0,.02],[.40,.0],[.74,-.12],[.80,-.36],[.66,-.60],[.42,-.72],[.20,-.58],[.06,-.30]]],
  paon:[[[0,0],[.08,.30],[.42,.62],[.80,.74],[.92,.66],[.82,.50],[.86,.30],[.72,.10],[.54,-.02],[.26,-.05]],[[0,.02],[.34,.01],[.64,-.06],[.76,-.26],[.68,-.46],[.56,-.52],[.48,-.62],[.24,-.52],[.08,-.30]]],
  monarque:[[[0,0],[.08,.32],[.46,.70],[.92,.84],[.98,.74],[.84,.46],[.76,.18],[.58,-.01],[.26,-.05]],[[0,.02],[.36,.0],[.66,-.08],[.74,-.30],[.62,-.52],[.40,-.62],[.18,-.50],[.05,-.26]]],
  vulcain:[[[0,0],[.08,.30],[.40,.60],[.76,.74],[.88,.68],[.80,.50],[.80,.28],[.66,.08],[.50,-.03],[.24,-.05]],[[0,.02],[.34,.01],[.60,-.07],[.70,-.26],[.62,-.46],[.42,-.56],[.20,-.46],[.06,-.26]]],
  citron:[[[0,0],[.10,.32],[.44,.62],[.72,.70],[.90,.76],[.84,.56],[.78,.24],[.62,-.02],[.28,-.05]],[[0,.02],[.36,.0],[.64,-.08],[.72,-.26],[.74,-.44],[.56,-.52],[.36,-.60],[.16,-.46],[.05,-.24]]],
  sphinx:[[[0,0],[.10,.24],[.50,.52],[.94,.70],[1.0,.62],[.82,.34],[.60,.08],[.40,-.06],[.18,-.06]],[[0,.0],[.28,-.03],[.50,-.10],[.60,-.26],[.50,-.42],[.32,-.46],[.14,-.36],[.04,-.18]]],
  lune:[[[0,0],[.10,.30],[.44,.60],[.84,.72],[.92,.64],[.78,.40],[.70,.16],[.52,-.01],[.24,-.05]],[[0,.02],[.32,.01],[.54,-.08],[.60,-.26],[.50,-.44],[.46,-.66],[.54,-.92],[.44,-.98],[.32,-.78],[.24,-.50],[.08,-.28]]]}
 const uv11=(nom,a,b)=>{const [x,y,w,h]=cases11[nom];return [(x+.5+(w-1)*a)/2048,1-(y+.5+(h-1)*(1-b))/1536]}
 const cuivre=0xdf8a54,laiton=0xf0b445,fer=teintes19.fer,brique=0xa85a42,brique2=0xc07a58,pierre=0xc9b594,vert=0x44695a,chene=0x6f4529,clair=0x9a6f45
 const lin=c=>{tmpColor.setHex(c);return [tmpColor.r,tmpColor.g,tmpColor.b]},encre=(M,a,b,t)=>{M.r=mix(a[0],b[0],t);M.g=mix(a[1],b[1],t);M.b=mix(a[2],b[2],t)}
 function peau(M,nu,nv,f,l,{uv=(u,v)=>[u,v],k=null,teinte=null,tour=true,centre=null}={}){
  if(teinte)M.color(0xffffff);const G=[],W=nu+1,first=M.n;for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++)G.push(f(i/nu,j/nv))
  for(let j=0;j<=nv;j++){const o=centre?centre(j/nv):null;for(let i=0;i<=nu;i++){
   const p=G[j*W+i],a=G[j*W+(i<nu?i+1:tour?1:nu)],b=G[j*W+(i?i-1:tour?nu-1:0)],c=G[min(nv,j+1)*W+i],d=G[max(0,j-1)*W+i],x=a[0]-b[0],y=a[1]-b[1],z=a[2]-b[2],X=c[0]-d[0],Y=c[1]-d[1],Z=c[2]-d[2]
   let n=[y*Z-z*Y,z*X-x*Z,x*Y-y*X],L=hypot(...n);if(L<1e-9){n=o?[p[0]-o[0],p[1]-o[1],p[2]-o[2]]:[0,1,0];if(hypot(...n)<1e-6)n=[X,Y,Z]}else if(o&&n[0]*(p[0]-o[0])+n[1]*(p[1]-o[1])+n[2]*(p[2]-o[2])<0)n=n.map(q=>-q)
   teinte?.(i/nu,j/nv);M.vert(...p,...n,...uv(i/nu,j/nv),l,0,0,k?k(i/nu,j/nv):1)}}
  for(let j=0;j<nv;j++)for(let i=0;i<nu;i++){const a=first+j*W+i,b=a+W;M.tri(a,a+1,b+1);M.tri(a,b+1,b)}return M}
 const tube=(M,P,r,c,l=g9.metal,n=8,k=3,o={})=>M.strand(courbe29(P,k),r,c,l,n,o)
 const anneau=(M,x,y,z,r,e,c=laiton,n=22,o={})=>M.lathe(x,y,z,[[r-e*.2,-e],[r+e*1.05,-e*.42],[r+e*1.05,e*.42],[r-e*.2,e]],c,g9.metal,n,o)
 const rivet=(M,x,y,z,r,c=laiton)=>M.ball(x,y,z,r,r,r,c,g9.metal,4)
 const bloc=(M,x,y,z,w,h,d,c,l=g9.brique,o={})=>M.box(x,y,z,w,h,d,c,l,{soft:.10,...o})
 H.fourneau=M=>{
  const W=.68,D=.54,R9=.29,y0=.17,yc=.40,h=.86,n=10,A=i=>{const a=-PI/2+PI*i/n;return [R9*sin(a),yc+R9*cos(a)*.94]}
  bloc(M,0,.045,.02,1.50,.09,1.20,0xa99a86,g9.pierre);for(const s of [-1,1])bloc(M,s*(R9+W)/2,(h+.09)/2,0,W-R9,h-.09,2*D,brique)
  M.color(brique);for(let i=0;i<n;i++){const [x,y]=A(i),[u,v]=A(i+1);facette9(M,[[x,y,-D],[u,v,-D],[u,h,-D],[x,h,-D]],[0,0,-1],[[x,y],[u,v],[u,h],[x,h]],g9.brique);facette9(M,[[x,y,-D],[u,v,-D],[u,v,D*.72],[x,y,D*.72]],[-x,yc-y,0],[[i*.09,0],[i*.09+.09,0],[i*.09+.09,.93],[i*.09,.93]],g9.brique,[.62,.62,.16,.16])}
  for(const s of [-1,1])facette9(M,[[s*R9,.09,-D],[s*R9,yc,-D],[s*R9,yc,D*.72],[s*R9,.09,D*.72]],[-s,0,0],[[0,0],[0,.31],[.93,.31],[.93,0]],g9.brique,[.55,.62,.16,.14]);facette9(M,[[-R9,.09,D*.72],[R9,.09,D*.72],[R9,yc+R9,D*.72],[-R9,yc+R9,D*.72]],[0,0,-1],[[0,0],[.6,0],[.6,.6],[0,.6]],g9.brique,.20)
  bloc(M,0,.12,-.02,2*R9,.10,1.02,0x5a4a44,g9.pierre);for(const s of [-1,1])for(const [y,t] of [[.16,0],[.29,1]])bloc(M,s*(R9+.068-.0*t),y-.005,-D-.020,.158-.012*t,.122,.062,t?0xd8c4a0:0xc9b490,g9.pierre)
  const N9=9,E9=(a,q,z)=>[sin(a)*q,yc+cos(a)*q*.97,z];for(let i=0;i<N9;i++){const a=-PI/2+PI*(i+.03)/N9,b=-PI/2+PI*(i+.97)/N9,k=i===4,R1=R9-.012,R2=R9+(k?.195:.150),z=-D-(k?.066:i%2?.050:.044),h=(a+b)/2;M.color(i%2?0xd8c4a0:0xc9b490);const F=(P,n,q=1)=>facette9(M,P,n,P.map(([x,y,w])=>[x+w,y+i*.3]),g9.pierre,q)
   F([E9(a,R1,z),E9(b,R1,z),E9(b,R2,z),E9(a,R2,z)],[0,0,-1]);F([E9(a,R1,z),E9(b,R1,z),E9(b,R1,.05-D),E9(a,R1,.05-D)],[-sin(h),-cos(h),0],.7);F([E9(a,R2,z),E9(b,R2,z),E9(b,R2,-D),E9(a,R2,-D)],[sin(h),cos(h),0]);for(const [v,s] of [[a,-1],[b,1]])F([E9(v,R1,z),E9(v,R2,z),E9(v,R2,-D),E9(v,R1,-D)],[s*cos(v),-s*sin(v),0],.8)}
  bloc(M,0,h+.035,-.01,1.46,.07,1.16,pierre,g9.pierre,{soft:.2});bloc(M,0,.68,.84,1.36,1.36,.60,brique);bloc(M,0,1.39,.83,1.46,.07,.66,pierre,g9.pierre,{soft:.2})
  M.lathe(0,h+.07,-.03,[[.45,0],[.455,.035],[.42,.055],[.36,.05],[.34,0]],0x6a5a50,g9.pierre,30)
  M.at(R9+.05,0,-D-.055,-2.80,()=>{const f=0x37353d,q=[];for(let i=0;i<=8;i++){const a=-PI/2+PI*i/8;q.push([-R9+R9*sin(a),.40+R9*cos(a)*.94])}const P=[[0,.18],...q.reverse(),[-2*R9,.18]];for(const [z,N] of [[-.018,-1],[.018,1]]){M.color(f);facette9(M,P.map(([x,y])=>[x,y,z]),[0,0,N],P,g9.metal)}
   for(let i=0;i<P.length;i++){const [a,b]=P[i],[c,d]=P[(i+1)%P.length];M.color(0x4c4a54);facette9(M,[[a,b,-.018],[c,d,-.018],[c,d,.018],[a,b,.018]],[b-d>0?1:-1,(c-a)*-1||.01,0],[[0,0],[.1,0],[.1,.03],[0,.03]],g9.metal)}
   for(const y of [.28,.50])for(const z of [-.026,.026])M.box(-R9*.92,y,z,2*R9*.86,.036,.012,0x55525e,g9.metal);for(const y of [.28,.50])for(let i=0;i<4;i++)rivet(M,-.08-i*.14,y,-.034,.011,0x7a7682);for(let i=0;i<5;i++)M.box(-R9+(i-2)*.055,.39,-.021,.020,.10,.006,0xff7a24,g9.lueur,{glow:-.35+.03*(i%2)});M.ball(-2*R9+.06,.40,-.045,.024,.024,.020,laiton,g9.metal,9)
   for(const y of [.25,.55])M.cyl(.012,y,0,.016,.016,.07,0x55525e,g9.metal,8)})
  M.at(-.93,0,-.20,PI/2,()=>{const r=dice(5);for(const x of [-.24,.24]){tube(M,[[x,.02,-.19],[x,.04,.0],[x,.02,.19]],()=>.013,fer);for(const s of [-1,1])tube(M,[[x,.03,s*.18],[x,.24,s*.21],[x,.44,s*.19],[x,.48,s*.23]],()=>.011,fer,g9.metal,6)}for(const [z,y] of [[-.13,.095],[0,.095],[.13,.095],[-.065,.205],[.065,.205],[-.12,.315],[.01,.318],[.125,.31]]){const R=.056+r(.008),L=.60+r(.08);M.at(r(-.02,.02),y,z,0,()=>{M.lathe(0,0,0,[[R,-L/2],[R*.96,0],[R*1.02,L/2]],i9(r),g9.bois,10);for(const s of [-1,1])M.disc(0,s*(L/2+.001),0,R*.99,0xd2a468,g9.bois,10,s)},{rz:PI/2})}})
 }
 const i9=r=>[0x5a4030,0x6a4c36,0x4e382a][Math.floor(r(3))]
 H.alambic=M=>{
  const y=.93,B=[[.33,0],[.42,.030],[.478,.105],[.500,.215],[.478,.325],[.405,.430],[.290,.512],[.222,.552],[.204,.590],[.204,.632]],C=[[.204,0],[.238,.018],[.300,.075],[.334,.155],[.326,.240],[.272,.325],[.188,.392],[.128,.436],[.104,.475]]
  const lisse=(P,k)=>courbe29(P.map(p=>[...p,0]),k).map(p=>[p[0],p[1]]),tourne=(P,y0,l,c,n)=>{const Q=lisse(P,2);let L=0;const run=Q.map((p,i)=>i?L+=hypot(p[0]-Q[i-1][0],p[1]-Q[i-1][1]):0),R=max(...P.map(p=>p[0]));M.color(c);peau(M,n,Q.length-1,(u,v)=>{const p=Q[Math.round(v*(Q.length-1))],a=u*tau;return [p[0]*sin(a),y0+p[1],p[0]*cos(a)]},l,{uv:(u,v)=>[u*tau*R,run[Math.round(v*(Q.length-1))]],centre:v=>[0,y0+Q[Math.round(v*(Q.length-1))][1],0],k:(u,v)=>mix(.80,1.04,v)})}
  M.at(0,0,-.03,0,()=>{
   tourne(B,y,H.martele,cuivre,28);tourne(C,y+.660,H.martele,mixColor(cuivre,0xffa060,.18),24)
   anneau(M,0,y+.215,0,.500,.016,mixColor(cuivre,0x8a3a18,.35),28);for(let i=0;i<18;i++){const a=(i+.5)*tau/18;for(const d of [-.040,.040])rivet(M,sin(a)*.500,y+.215+d,cos(a)*.500,.0125,0xe89a52)}
   anneau(M,0,y+.632,0,.212,.020);anneau(M,0,y+.668,0,.216,.016);for(let i=0;i<4;i++){const a=i*PI/2+PI/4;M.at(sin(a)*.236,y+.65,cos(a)*.236,a,()=>{M.box(0,0,0,.030,.085,.030,laiton,g9.metal);M.ball(0,.052,.0,.020,.014,.020,laiton,g9.metal,7)})}anneau(M,0,y+.995,0,.236,.010,laiton,28)
   for(const s of [-1,1]){tube(M,[[s*.470,y+.36,-.07],[s*.560,y+.40,-.07],[s*.590,y+.40,0],[s*.560,y+.40,.07],[s*.470,y+.36,.07]],()=>.017,laiton,g9.metal,8);for(const z of [-.07,.07])M.ball(s*.458,y+.355,z,.030,.030,.024,laiton,g9.metal,8)}
   M.at(0,y+.12,-.475,0,()=>{M.cyl(0,0,-.03,.026,.026,.09,laiton,g9.metal,10,{rx:PI/2});M.ball(0,0,-.085,.034,.034,.034,laiton,g9.metal,10);M.box(0,.050,-.085,.090,.014,.018,laiton,g9.metal);M.cyl(0,.030,-.085,.010,.010,.05,laiton,g9.metal,7);tube(M,[[0,0,-.10],[0,-.02,-.135],[0,-.065,-.140]],()=>.017,laiton)})
   M.at(0,y+.335,-.470,0,()=>{M.lathe(0,0,0,[[.112,0],[.104,.012],[.088,.010],[0,.012]],laiton,g9.metal,16,{rx:-PI/2,sx:1,sz:.70});for(let i=0;i<5;i++)for(const s of [-1,1])feuillette(M,[s*.002,-.044+i*.017,-.014],[s*.80,.60,-.05],[0,.05,-1],.040-.004*i,.0085,0xdfe8e4);M.cyl(0,-.005,-.014,.0035,.0035,.09,0xdfe8e4,g9.metal,5)},{rx:.62})
   const col=[[0,y+1.10,0],[.010,y+1.21,0],[.070,y+1.325,-.005],[.190,y+1.385,-.012],[.335,y+1.350,-.022],[.490,y+1.205,-.034],[.625,y+.965,-.046],[.732,y+.670,-.054],[.795,y+.400,-.058],[.815,y+.215,-.060]];M.strand(courbe29(col,4),u=>mix(.112,.033,ease(min(1,u*1.12))),mixColor(cuivre,0xffa060,.10),g9.metal,10)
   for(const [p,r] of [[[0,y+1.112,0],.120]])anneau(M,...p,r,.013);M.at(.490,y+1.205,-.034,0,()=>anneau(M,0,0,0,.067,.012,laiton,18),{rz:-2.20});M.at(.732,y+.670,-.054,0,()=>anneau(M,0,0,0,.044,.011,laiton,16),{rz:-2.80})
  })
  M.at(1.02,0,-.09,0,()=>{
   const P=[[.300,0],[.345,.20],[.362,.44],[.350,.70],[.318,.95]];for(let i=0;i<16;i++)M.lathe(0,0,0,P,[0x9a6a40,0x8a5c36,0xa87648,0x92643c][(i*7)%4],g9.bois,1,{from:tau*(i+.02)/16,arc:tau*.96/16});M.lathe(0,0,0,[[.290,.03],[.350,.44],[.306,.94]],0x3a2416,g9.bois,16);M.lathe(0,0,0,[[.318,.95],[.292,.952],[.290,.80]],0x7a5232,g9.bois,24)
   for(const k of [.10,.30,.66,.85]){const b=.362-.30*(k-.44)**2*1.15,q=k<.44?.006:-.006;M.lathe(0,k,0,[[b-q-.004,-.026],[b-q+.012,-.024],[b+q+.012,.024],[b+q-.004,.026]],fer,g9.metal,16);rivet(M,-.03,k,-b-.013,.010,0x7a7682);rivet(M,.03,k,-b-.013,.010,0x7a7682)}
   M.disc(0,.868,0,.294,0x4fa3a8,H.eau,24);const S=[[-.205,1.150,.0],[-.206,1.105,.012]];for(let i=2;i<=46;i++){const v=i/46,a=-PI/2+v*3.25*tau;S.push([.205*sin(a),1.075-.27*v-.012*Math.exp(-i*.6),.205*cos(a)])}M.strand(S,()=>.0215,cuivre,g9.metal,5)
   for(const s of [-1,1]){M.at(s*.235,.96,.0,0,()=>{M.box(0,.035,0,.030,.13,.050,chene,g9.bois);M.ball(0,.10,0,.024,.024,.030,laiton,g9.metal,7)})}M.box(0,1.035,0,.52,.030,.050,chene,g9.bois)
   M.at(.12,.60,-.345,-.33,()=>{M.lathe(0,0,0,[[.046,0],[.050,.010],[.034,.018],[.026,.022]],laiton,g9.metal,14,{rx:-PI/2});M.cyl(0,0,-.075,.019,.019,.12,laiton,g9.metal,10,{rx:PI/2});M.ball(0,0,-.115,.031,.033,.031,laiton,g9.metal,10);M.cyl(0,.045,-.115,.012,.012,.06,laiton,g9.metal,8);M.box(0,.082,-.115,.105,.018,.022,laiton,g9.metal,{soft:.3});for(const s of [-1,1])M.ball(s*.052,.082,-.115,.015,.015,.015,laiton,g9.metal,7);tube(M,[[0,0,-.13],[0,-.006,-.185],[0,-.035,-.208],[0,-.070,-.210]],u=>.018-.004*u,laiton,g9.metal,9)})
  })
  M.at(1.213,0,-.630,0,()=>{M.cyl(0,.150,0,.150,.150,.030,clair,g9.bois,18);for(let i=0;i<3;i++){const a=i*tau/3+.4;tube(M,[[sin(a)*.09,.14,cos(a)*.09],[sin(a)*.125,.07,cos(a)*.125],[sin(a)*.150,.0,cos(a)*.150]],()=>.017,chene,g9.bois,7,2)}M.ornement=7;H.ballon(M,0,.165,0,1,0x4fdc92);M.ornement=0
   M.lathe(0,.462,0,[[.012,-.045],[.014,0],[.052,.045],[.056,.047],[.050,.043]],0xcfe6da,H.fiole,10)})
 }
 H.profil=(M,x,y,z,P,c,l,n=16)=>{const h=P.at(-1)[1]||1,R=max(...P.map(p=>p[0])),Q=courbe29(P.map(p=>[...p,0]),2);M.color(c);peau(M,n,Q.length-1,(u,v)=>{const p=Q[Math.round(v*(Q.length-1))],a=u*tau;return [x+p[0]*sin(a),y+p[1],z+p[0]*cos(a)]},l,{uv:(u,v)=>[u*tau*R,Q[Math.round(v*(Q.length-1))][1]/h],centre:v=>[x,y+Q[Math.round(v*(Q.length-1))][1],z]})}
 {const avant=interieur.regler;interieur.regler=r=>{avant(r);if(r.herbo){teindre9(interieur.u.uSolA,0x7d4230);teindre9(interieur.u.uSolB,0xb07a55)}}}
 const suit=(L,v)=>{let i=1;while(i<L.length-1&&v>L[i][0])i++;const [a,p]=L[i-1],[b,q]=L[i],t=clamp((v-a)/(b-a));return mix(p,q,t*t*(3-2*t)*.5+t*.5)}
 H.crocodile=M=>{
  const dos=lin(0x55703a),flanc=lin(0x7f9450),ventre=lin(0xe6d8a4),sombre=lin(0x3c5230),A=courbe29([[-.95,.050,-.105],[-.72,.038,-.034],[-.50,.012,0],[-.10,-.010,0],[.30,.004,0],[.54,.020,-.004],[.84,.045,-.040],[1.12,.095,-.150],[1.34,.170,-.320],[1.46,.275,-.510]],4),n=A.length-1
  const bout=j=>A[clamp(j,0,n)],cadre9=v=>{const j=Math.round(v*n),p=bout(j),a=bout(j-1),b=bout(j+1),t=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],L=hypot(...t);t.forEach((q,i)=>t[i]=q/L);let S=[-t[2],0,t[0]];const k=hypot(...S);S=S.map(q=>q/k);return {p,t,S,U:[S[1]*t[2]-S[2]*t[1],S[2]*t[0]-S[0]*t[2],S[0]*t[1]-S[1]*t[0]].map((q,i,V9)=>V9[1]<0?-q:q)}}
  const large=v=>suit([[0,.118],[.07,.160],[.12,.170],[.20,.215],[.36,.262],[.50,.205],[.58,.140],[.70,.088],[.84,.050],[1,.006]],v),haut=v=>suit([[0,.090],[.07,.124],[.12,.126],[.20,.150],[.36,.168],[.50,.145],[.58,.128],[.70,.112],[.84,.075],[1,.008]],v),bas=v=>suit([[0,.080],[.07,.118],[.12,.128],[.20,.170],[.36,.205],[.50,.160],[.58,.115],[.70,.090],[.84,.055],[1,.006]],v)
  const sur=(v,a,q=1)=>{const {p,S,U}=cadre9(v),x=Math.sign(sin(a))*abs(sin(a))**.86*large(v)*q,c=cos(a),y=(c>0?haut(v)*c**.78:-bas(v)*(-c)**.92)*q;return [0,1,2].map(i=>p[i]+S[i]*x+U[i]*y)}
  peau(M,16,n,(u,v)=>sur(v,u*tau),H.ecaille,{uv:(u,v)=>[v*3.0,(u-.5)*.95*(1-.45*v)],centre:v=>cadre9(v).p,teinte:(u,v)=>{const c=cos(u*tau),t=.5+.5*sin(v*41+3*sin(u*12.6))*sin(u*18.8+v*9);M.ornement=c<-.52?1:0;if(c<-.40)encre(M,flanc,ventre,ease((-.40-c)/.24));else if(c>.25)encre(M,flanc,t>.62?sombre:dos,ease((c-.25)/.4));else encre(M,flanc,dos,.35*t)}})
  M.ornement=0
  const pointe=(v,a,h,l,e,c)=>{const p=sur(v,a,.97),q=sur(v,a,1+h/haut(v)),{t}=cadre9(v),{S}=cadre9(v),k=(o,m,w)=>[0,1,2].map(i=>p[i]+t[i]*o*l+S[i]*m*e+(w?q[i]-p[i]:0)),P=[k(-.55,0),k(0,-.5),k(.62,0),k(0,.5)],T9=k(.30,0,1);M.color(c);for(let i=0;i<4;i++){const x=P[i],y=P[(i+1)%4],m=[0,1,2].map(j=>(x[j]+y[j])/2-p[j]);facette9(M,[x,y,T9],m.map((q9,j)=>q9*1.6+(q[j]-p[j])*.6),[[0,0],[.03,0],[.015,.03]],g9.corne)}}
  for(let i=0;i<13;i++){const v=.13+i*.032;for(const s of [-1,1]){pointe(v,s*.34,.046-.0008*i,.074,.052,0x6f8248);pointe(v+.016,s*.80,.026,.056,.040,0x5f7640)}}for(let i=0;i<16;i++){const v=.555+i*.0265;if(i<6)for(const s of [-1,1])pointe(v,s*.26*(1-i/7),.058,.066,.026,0x6f8248);else pointe(v,0,.066-.0034*(i-6),.060,.018,0x6f8248)}
  for(const s of [-1,1])for(const [P,r0,r1,d] of [[[[-.50,-.03,s*.155],[-.45,-.13,s*.275],[-.40,-.215,s*.315],[-.455,-.315,s*.325],[-.500,-.375,s*.335]],.074,.036,-1],[[[.27,-.02,s*.145],[.205,-.105,s*.275],[.14,-.180,s*.325],[.215,-.285,s*.345],[.255,-.365,s*.350]],.088,.040,-1]]){
   const Q=courbe29(P,2);M.strand(Q,u=>mix(r0,r1,u)*(1+.16*sin(u*9)),0x6c8246,H.ecaille,8);const [x,y,z]=P[4];M.ball(x-.020,y-.026,z,.058,.026,.060,0x6c8246,H.ecaille,8,{rz:.95});for(let i=0;i<5;i++){const f=(i-2)*.36,l=.100-.011*abs(i-2),q=[x-.030-.42*l,y-.045-l*.42,z+f*.150],w=[q[0]-l*.40,q[1]-l*.62,q[2]+f*.075];M.strand([[x-.012,y-.016,z+f*.060],q,w],u=>.0185-.0050*u,0x7f9450,H.ecaille,5);M.lathe(w[0],w[1],w[2],[[.0095,.004],[0,-.040]],0xefe2c0,g9.corne,5,{rz:-.42})}}
  M.at(-.845,.052,-.070,1.10,()=>{
   const L=z=>suit([[-.735,.030],[-.720,.070],[-.690,.095],[-.62,.108],[-.50,.100],[-.36,.112],[-.24,.142],[-.13,.176],[-.02,.188],[.05,.168],[.10,.105],[.12,.02]],z),T9=z=>suit([[-.735,.030],[-.715,.062],[-.68,.082],[-.62,.080],[-.50,.066],[-.36,.078],[-.24,.112],[-.15,.150],[-.07,.164],[.02,.150],[.09,.090],[.12,.03]],z),ri=z=>suit([[-.735,.020],[-.60,.004],[-.42,-.012],[-.24,-.004],[-.10,.030],[.02,.052],[.12,.05]],z),zz=v=>mix(.12,-.735,v<.86?v*.97:mix(.8342,1,(v-.86)/.14))
   peau(M,16,20,(u,v)=>{const z=zz(v),a=(u-.5)*2*PI,c=cos(a),y=ri(z);return c>-.18?[L(z)*Math.sign(sin(a))*abs(sin(a))**.72,y+T9(z)*max(0,(c+.18)/1.18)**.72,z]:[L(z)*Math.sign(sin(a))*abs(sin(a))**.9*.86,y+.004,z]},H.ecaille,{uv:(u,v)=>[zz(v)*1.05,(u-.5)*.62],centre:v=>[0,ri(zz(v))+.03,zz(v)],teinte:(u,v)=>{const c=cos((u-.5)*tau),z=zz(v);if(c<-.12)encre(M,lin(0xb0525a),lin(0x7a3038),.5);else encre(M,flanc,dos,ease(c*1.2)*(.6+.4*sin(z*40+c*6)))}})
   M.at(0,.030,.02,0,()=>{const yb=z=>suit([[-.735,.018],[-.70,.034],[-.55,.044],[-.30,.060],[-.12,.092],[.02,.096],[.08,.05],[.10,.012]],z);peau(M,14,16,(u,v)=>{const z=zz(v)*.975-.02,a=(u-.5)*2*PI,c=cos(a),y=ri(z)-.046,l=L(z)*.90;return c>.12?[l*Math.sign(sin(a))*abs(sin(a))**.8*.92,y,z]:[l*Math.sign(sin(a))*abs(sin(a))**.72,y-yb(z)*max(0,(.12-c)/1.12)**.75,z]},H.ecaille,{uv:(u,v)=>[zz(v)*1.05,(u-.5)*.62],centre:v=>[0,ri(zz(v)*.975-.02)-.075,zz(v)*.975-.02],teinte:u=>{const c=cos((u-.5)*tau);M.ornement=c<-.3?1:0;if(c>.05)encre(M,lin(0xc4646c),lin(0x8a3840),.35);else encre(M,flanc,ventre,ease((.05-c)*1.9))}});M.ornement=0
    M.ball(0,-.026,-.30,.060,.020,.27,0xd4737c,g9.email,12);for(const s of [-1,1])for(let i=0;i<9;i++){const z=-.655+i*.058,l=L(z)*.84,h=.034+.012*(i%3===1);M.lathe(s*l,ri(z)-.050,z,[[.0110,0],[0,h]],0xfaf3de,g9.corne,5,{rz:-s*.10})}
   },{rx:-.235})
   for(const s of [-1,1])for(let i=0;i<11;i++){const z=-.690+i*.054,l=L(z)*.93,h=.036+.016*(i%4===1)+.006*(i%2);M.lathe(s*l,ri(z)+.008,z-.006,[[0,-h],[.0120,0]],0xfdf6e4,g9.corne,5,{rz:s*.12})}
   for(const s of [-1,1])M.lathe(s*.030,ri(-.70)+.004,-.716,[[0,-.046],[.0095,-.02],[.0125,0]],0xfdf6e4,g9.corne,5)
   for(const s of [-1,1]){M.ball(s*.094,.172,-.128,.060,.056,.068,0x5d7440,H.ecaille,9);M.ball(s*.108,.186,-.142,.049,.047,.051,0xf4b52e,g9.email,11);M.ball(s*.128,.189,-.172,.010,.031,.018,0x140f12,g9.email,6,{ry:-s*.75});M.ball(s*.121,.206,-.182,.0085,.0085,.006,0xffffff,g9.lueur,4,{glow:-.9});M.ball(s*.098,.222,-.120,.058,.022,.062,0x4c6236,H.ecaille,8,{rz:-s*.22,rx:.12});M.ball(s*.036,ri(-.67)+.082,-.672,.024,.018,.026,0x66803f,H.ecaille,7);M.ball(s*.040,ri(-.67)+.092,-.690,.0085,.0065,.010,0x1e2416,g9.mat,4)}
   for(let i=0;i<3;i++)for(const s of [-1,1])M.ball(s*(.032+.018*i),.192-.006*i,-.005+i*.034,.022,.013,.026,0x4c6236,H.ecaille,5)
  },{rx:-.02})
  for(const v of [.215,.505]){const P=[];for(let i=0;i<=22;i++)P.push(sur(v,i/22*tau,1.035));M.strand(P,()=>.013,0x6a3c22,g9.cuir,4,{flat:2.1});const t=sur(v,0,1.04);M.ball(t[0],t[1]+.012,t[2],.022,.014,.030,laiton,g9.metal,8);anneau(M,t[0],t[1]+.044,t[2],.026,.007,laiton,12,{rx:PI/2})}
  return [.215,.505].map(v=>{const t=sur(v,0,1.04);return [t[0],t[1]+.068,t[2]]})
 }
 const chaine=(M,a,b,r=.019,c=0x6f6c78)=>{const D=[0,1,2].map(i=>b[i]-a[i]),L=hypot(...D),n=max(2,Math.round(L/(r*2.6))),y=atan2(D[0],D[2]),p=Math.asin(D[1]/L);for(let i=0;i<n;i++){const t=(i+.5)/n;M.at(a[0]+D[0]*t,a[1]+D[1]*t,a[2]+D[2]*t,y,()=>M.at(0,0,0,0,()=>{const P=[];for(let k=0;k<=6;k++){const h=k*tau/6;P.push([r*.62*sin(h),0,r*1.55*cos(h)])}M.strand(P,()=>r*.27,c,g9.metal,3)},{rz:i%2?PI/2:0}),{rx:-p})}}
 const image=(M,nom,P,N,o=0,[a,b,c,d]=[0,0,1,1],t=0xffffff)=>{const k=1/M.s,q=(u,v)=>uv11(nom,u,v).map(w=>w*k);M.color(t);M.ornement=o;facette9(M,P,N,[q(a,b),q(c,b),q(c,d),q(a,d)],H.image);M.ornement=0}
 const plaque=(M,nom,x,y,z,w,h,o=0,r=undefined,t=undefined)=>image(M,nom,[[x+w/2,y-h/2,z],[x-w/2,y-h/2,z],[x-w/2,y+h/2,z],[x+w/2,y+h/2,z]],[0,0,-1],o,r,t)
 const etiquette=(M,i,x,y,z,w,h)=>plaque(M,'etiquettes',x,y,z,w,h,0,[(i%4)/4+.004,1-((i>>2)%4+1)/4+.02,(i%4+1)/4-.004,1-((i>>2)%4)/4-.02]),avis=(M,i,x,y,z,w,h)=>plaque(M,'avis',x,y,z,w,h,0,[i/4+.004,.01,(i+1)/4-.004,.99])
 const vitre=(M,f)=>{const G=M.vitre;if(!G)return;const m=G.m,s=G.s;G.m=M.m;G.s=M.s;craft.pose(G,'verre',0,0,0,0,()=>f(G));G.m=m;G.s=s}
 const galon=(M,x0,x1,y,z,h,c,o,l=g9.metal)=>{if(!M.genreDe)return;const L=(x1-x0)/2,m=(x0+x1)/2;M.color(c);M.ornement=o;M.mesure(L,h/2);facette9(M,[[x1,y-h/2,z],[x0,y-h/2,z],[x0,y+h/2,z],[x1,y+h/2,z]],[0,0,-1],[[-L,-h/2],[L,-h/2],[L,h/2],[-L,h/2]],l);M.demi=0;M.ornement=0}
 const jus=[0x39b878,0xe0622c,0x4a8fd8,0xc23f84,0xecb93a,0x8464d8,0x2fa8a0,0xd83a3a],liege=(M,x,y,z,r,h=.030)=>M.lathe(x,y,z,[[r,0],[r*.86,h],[0,h]],0xb98a58,g9.mat,6)
 const formes=[[[.045,0],[.082,.012],[.098,.058],[.084,.112],[.036,.150],[.026,.180],[.026,.220],[.034,.226]],[[.060,0],[.090,.014],[.096,.090],[.086,.150],[.040,.190],[.024,.212],[.024,.240],[.033,.246]],[[.056,0],[.062,.010],[.062,.130],[.054,.148],[.024,.166],[.022,.204],[.030,.210]],[[.036,0],[.058,.014],[.050,.080],[.026,.140],[.018,.200],[.018,.262],[.027,.268]],[[.066,0],[.076,.010],[.076,.150],[.062,.172],[.056,.180],[.062,.190]]]
 H.flacon=(M,x,y,z,k,s,c,n=4)=>{const P=formes[k%5].map(p=>p.map(q=>q*s)),h=P.at(-1)[1],r=P.at(-1)[0];M.ornement=n;const Q=courbe29(P.map(p=>[...p,0]),1);M.color(c);const m=k%5===2?4:8;peau(M,m,Q.length-1,(u,v)=>{const p=Q[Math.round(v*(Q.length-1))],a=(u+(m===4?.125:0))*tau,e=m===4?1.25:1;return [x+p[0]*e*sin(a),y+p[1],z+p[0]*e*cos(a)]},H.fiole,{uv:(u,v)=>[u*.4,Q[Math.round(v*(Q.length-1))][1]/h],centre:v=>[x,y+Q[Math.round(v*(Q.length-1))][1],z]});M.ornement=0;liege(M,x,y+h-.008,z,r*.82,.034*s)}
 H.pot=(M,x,y,z,k,s,tour=0)=>{const P=[[.060,0],[.074,.018],[.064,.090],[.067,.175],[.075,.226],[.061,.262]];M.at(x,y,z,tour,()=>{const q=1/M.s;M.color(0xffffff);M.ornement=1;peau(M,9,P.length-1,(u,v)=>{const p=P[Math.round(v*(P.length-1))],a=(u-.5)*tau;return [p[0]*sin(a),p[1],-p[0]*cos(a)]},H.image,{uv:(u,v)=>{const p=P[Math.round(v*(P.length-1))];return uv11('faience'+k%4,1-u,clamp(p[1]/.262)).map(w9=>w9*q)},centre:v=>[0,P[Math.round(v*(P.length-1))][1],0]});M.ornement=0
   M.lathe(0,.262,0,[[.067,0],[.066,.012],[.014,.036],[.019,.056],[0,.070]],0xf8f2e4,g9.email,7)},{s})}
 const feuillette=(M,p,d,n,l,w,c)=>{M.color(c);const t=[d[1]*n[2]-d[2]*n[1],d[2]*n[0]-d[0]*n[2],d[0]*n[1]-d[1]*n[0]],q=(a,b,e)=>[0,1,2].map(i=>p[i]+d[i]*l*a+t[i]*w*b+n[i]*w*e),A=p,B=q(.42,1,-.35),C9=q(1,0,-.15),D=q(.42,-1,-.35);for(const f of [1,-1]){const N=n.map(v=>v*f),m=M.n;[[A,0,0],[B,.42,1],[C9,1,0],[D,.42,-1]].forEach(([P,u,v],i)=>M.vert(P[0],P[1],P[2],N[0]+t[0]*v*.45*f,N[1]+t[1]*v*.45*f,N[2]+t[2]*v*.45*f,u*l,v,H.seche,0,0,i?1:.72));M.tri(m,m+1,m+2);M.tri(m,m+2,m+3)}}
 const epi=(M,x,y,z,l,i=0)=>M.lathe(x,y,z,[[.004,.004],[.0160,-l*.12],[.0085,-l*.36],[.0165,-l*.55],[.0090,-l*.78],[0,-l]],[0x7f5fd0,0x9678dc,0x6f50c0][i%3],H.seche,4,{ry:i*.7})
 const especes11={
  lavande:{n:12,L:.36,R:.095,tige:0x8a9a68,tete:(M,p,d,r,i)=>M.at(...p,0,()=>epi(M,0,.012,0,.135,i),{rx:-d[2]*.9,rz:d[0]*.9}),pied:[7,.10,.008,0xa3b78e]},
  sauge:{n:8,L:.44,R:.12,tige:0x7f8f66,feuille:[5,.115,.028,[0xb9cbb4,0xa2b99e,0xccdac8]]},
  camomille:{n:10,L:.42,R:.125,tige:0x93a468,feuille:[1,.060,.008,[0x93a468]],tete(M,p,d,r){const n=6,e=.034;M.color(0xfaf5e6);const m=M.n;M.vert(...p,0,-1,0,0,0,g9.velours);for(let i=0;i<=n*2;i++){const a=i*PI/n,q=i%2?e:e*.50;M.vert(p[0]+q*sin(a),p[1]+(i%2?.010:0),p[2]+q*cos(a),sin(a)*.5,-1,cos(a)*.5,0,0,g9.velours)}for(let i=0;i<n*2;i++)M.tri(m,m+1+i,m+2+i);M.ball(p[0],p[1]-.006,p[2],.0125,.010,.0125,0xf0b02a,g9.velours,4)}},
  pavot:{n:7,L:.45,R:.105,tige:0xa89a68,tete(M,p){M.lathe(p[0],p[1],p[2],[[.010,.018],[.030,.0],[.026,-.030],[.027,-.040],[0,-.042]],0xb5a878,g9.corne,7)}},
  eucalyptus:{n:8,L:.48,R:.12,tige:0x8a7a60,feuille:[5,.062,.030,[0x9fbcb4,0x86a8a4,0xb4ccc0]]},
  millepertuis:{n:10,L:.42,R:.125,tige:0x7f8a4a,feuille:[2,.044,.013,[0x7f9a50]],tete(M,p,d,r){M.ball(...p,.024,.017,.024,r()<.6?0xf2c22e:0xe8a22a,g9.velours,5)}},
  roses:{n:7,L:.42,R:.105,tige:0x7f7a4a,feuille:[2,.060,.021,[0x7f9058,0x6a7a48]],tete(M,p,d,r){const c=[0xb84a5e,0xd07a86,0x9a3448][r(3)|0];M.ball(p[0],p[1]-.006,p[2],.031,.032,.031,c,g9.velours,6)}},
  menthe:{n:9,L:.40,R:.115,tige:0x5f7a44,feuille:[5,.066,.025,[0x5f9a52,0x4f8646,0x78ae62]]}}
 H.bouquet=(M,x,y,z,nom,s=1,ry=0,g=1)=>M.at(x,y,z,ry,()=>{const r=dice(g*37+nom.length),corde=0xc9a56b;
  if(nom==='ail'){for(const q of [-1,1])M.strand([...Array(5)].map((_,i)=>[.014*q*sin(i*1.9),-.02-i*.112,.012*cos(i*1.9)*q]),()=>.012,0xcdb887,g9.etoffe,4);for(let i=0;i<10;i++){const a=i*2.4,h=-.085-i*.042,q=.048;M.at(q*sin(a),h,q*cos(a),0,()=>M.lathe(0,0,0,[[.007,.044],[.013,.018],[.041,-.010],[.036,-.038],[0,-.050]],i%4?0xfffaf0:0xe2b8cc,g9.corne,6),{rx:-cos(a)*.75,rz:sin(a)*.75})}}
  else if(nom==='piments'){M.strand([[0,0,0],[0,-.48,0]],()=>.005,corde,g9.etoffe,3);for(let i=0;i<16;i++){const a=i*2.4,h=-.075-i*.026,q=.030;M.strand([[q*.3*sin(a),h,q*.3*cos(a)],[q*1.7*sin(a+.1),h-.034,q*1.7*cos(a+.1)],[q*1.8*sin(a+.4),h-.098,q*1.8*cos(a+.4)]],u=>.0130*(1-.80*u),i%4?0xd0281e:0xe85a22,g9.email,4)}}
  else{const E=especes11[nom],T9=-.085;for(let i=0;i<E.n;i++){const a=i*2.4+r(.3),q=E.R*sqrt((i+.6)/E.n),L=E.L*(.80+r(.20)),e=[q*sin(a),-L,q*cos(a)],o=[-.028*sin(a),T9+.055+r(.014),-.028*cos(a)],D=[e[0]-o[0],e[1]-o[1],e[2]-o[2]],l=hypot(...D),d=D.map(v=>v/l);M.strand([o,e],()=>.0036,E.tige,H.seche,3)
    if(E.feuille){const [k,L9,w,C]=E.feuille;for(let j=0;j<k;j++){const u=E.tete?.35+.4*j/k:.26+.74*(j+.4)/k,p=[0,1,2].map(m=>mix(o[m],e[m],u)),b=a+(j%2?1.15:-1.15)+r(-.35,.35),v=[sin(b)*.62+d[0]*.6,-.72,cos(b)*.62+d[2]*.6],m=hypot(...v);feuillette(M,p,v.map(q9=>q9/m),[sin(b)*.72,.62,cos(b)*.72],L9*(.8+r(.35)),w,C[j%C.length])}}
    E.tete?.(M,e,d,r,i)}
   if(E.pied){const [k,l,w,c]=E.pied;for(let i=0;i<k;i++){const a=i*2.4;feuillette(M,[.016*sin(a),T9-.03-.012*i,.016*cos(a)],[sin(a)*.42,-.9,cos(a)*.42],[sin(a),.3,cos(a)],l,w,c)}}
   M.lathe(0,T9,0,[[.020,-.018],[.028,0],[.020,.018]],corde,g9.etoffe,6);M.strand([[0,T9,0],[0,.0,0]],()=>.0034,corde,g9.etoffe,3)}
 },{s})
 H.perche=(M,x0,x1,y,z,L,g=1)=>{M.cyl((x0+x1)/2,y,z,.021,.021,x1-x0,0x7a5434,g9.bois,8,{rz:PI/2});for(const x of [x0+.12,x1-.12])tube(M,[[x,y+.02,-.02],[x,y+.03,z*.6],[x,y-.012,z-.032],[x,y+.030,z-.030]],()=>.010,fer,g9.metal,6,2);L.forEach((k,i)=>{if(k)H.bouquet(M,mix(x0+.24,x1-.24,L.length<2?.5:i/(L.length-1)),y-.012,z,k,1,i*1.7,g+i)})}
 H.cadre=(M,x,y,nom,w,h,style='fin',o=0,penche=.03)=>M.at(x,y,-.012,0,()=>{plaque(M,nom,0,0,-.014,w,h,o);moulure9(M,w/2,h/2,style);M.box(0,0,-.006,w+.03,h+.03,.008,0x5a4030,g9.bois,{skip:'f'})},{rx:-penche})
 const noms11=['machaon','morpho','paon','monarque','vulcain','citron','sphinx','lune']
 H.papillon=(M,x,y,z,nom,s)=>{const i=noms11.indexOf(nom),[X,Y]=cases11.papillons,k=1/M.s;M.color(0xffffff);M.ornement=4;for(const q of [-1,1])ailes11[nom].forEach((A,j)=>{const L=courbe29([...A,A[0]].map(p=>[...p,0]),2).slice(0,-1),leve=j?.26:.36,P=L.map(([a,b])=>[x-q*a*s*cos(leve),y+b*s,z-.010-a*s*sin(leve)-(j?0:.004)]),U=L.map(([a,b])=>[(X+i*166+8+150*a)/2048*k,(1-(Y+142-150*b)/1536)*k]);const c=P.reduce((o,p)=>o.map((v,m)=>v+p[m]/P.length),[0,0,0]),u=U.reduce((o,p)=>o.map((v,m)=>v+p[m]/U.length),[0,0]),n=P.length;{const N=[q*sin(leve),0,-cos(leve)],m=M.n;M.vert(...c,...N,...u,H.image);for(let w=0;w<n;w++)M.vert(...P[w],...N,...U[w],H.image);for(let w=0;w<n;w++)M.tri(m,m+1+w,m+1+(w+1)%n)}});M.ornement=0
  const c=nom==='lune'?0xf2ead6:nom==='citron'?0xc9c08a:0x2a1e1a;M.ball(x,y+.02*s,z-.026,.050*s,.150*s,.045*s,c,g9.velours,5);M.ball(x,y-.26*s,z-.024,.044*s,.230*s,.040*s,mixColor(c,0xffffff,.08),g9.velours,5);M.ball(x,y+.20*s,z-.030,.042*s,.045*s,.040*s,c,g9.velours,5);for(const q of [-1,1])M.strand([[x+q*.02*s,y+.23*s,z-.034],[x+q*.13*s,y+.46*s,z-.046],[x+q*.20*s,y+.66*s,z-.050]],()=>.0055*s,0x2a1e1a,g9.corne,3);M.cyl(x,y+.03*s,z-.052,.0022,.0022,.045,0xc8ccd4,g9.metal,4,{rx:PI/2});M.ball(x,y+.03*s,z-.076,.0055,.0055,.0055,0xe8483f,g9.email,6)}
 H.scarabee=(M,x,y,z,k,s)=>{const c=[0x1f9a6a,0x2a5fc0,0xb8452a,0x3a2a4a,0xc99a2a,0x1a8a92][k%6],n=0x1c1820;for(const q of [-1,1])for(const [v,l] of [[.34,.62],[-.02,.66],[-.40,.74]])M.strand([[x+q*.20*s,y+v*s,z-.012],[x+q*.46*s,y+(v+.10*Math.sign(v+.1))*s,z-.030],[x+q*l*s,y+(v*1.55-.04)*s,z-.006]],()=>.026*s,n,g9.email,3);for(const q of [-1,1])M.ball(x+q*.135*s,y-.20*s,z-.030,.205*s,.50*s,.17*s,c,g9.metal,8,{rz:q*.05});M.ball(x,y+.34*s,z-.032,.27*s,.20*s,.15*s,mixColor(c,0,.22),g9.metal,7);M.ball(x,y+.56*s,z-.028,.16*s,.13*s,.11*s,n,g9.email,5);M.box(x,y-.20*s,z-.030-.165*s,.012*s,.80*s,.012*s,mixColor(c,0,.6),g9.metal)
  if(k%3===0)M.strand([[x,y+.62*s,z-.030],[x,y+.86*s,z-.050],[x,y+1.02*s,z-.080]],u=>.055*s*(1-.7*u),n,g9.email,4);else for(const q of [-1,1])M.strand([[x+q*.06*s,y+.64*s,z-.03],[x+q*(k%3===1?.22:.16)*s,y+.84*s,z-.045],[x+q*(k%3===1?.10:.30)*s,y+1.02*s,z-.05]],u=>(k%3===1?.045:.018)*s*(1-.5*u),n,g9.email,3);M.cyl(x,y+.05*s,z-.060,.002,.002,.05,0xc8ccd4,g9.metal,4,{rx:PI/2});M.ball(x,y+.05*s,z-.086,.005,.005,.005,0xf4c95e,g9.metal,6)}
 H.boite=(M,x,y,w,h,f)=>M.at(x,y,-.012,0,()=>{M.box(0,0,-.010,w,h,.012,0xf2e8d0,g9.mat,{skip:'b'});M.at(0,0,-.052,0,()=>moulure9(M,w/2,h/2,'fin'));for(const s of [-1,1]){M.box(s*(w/2+.006),0,-.034,.014,h+.02,.05,0x5a3a26,g9.bois);M.box(0,s*(h/2+.006),-.034,w+.02,.014,.05,0x5a3a26,g9.bois)}M.at(0,0,-.016,0,()=>f(M));vitre(M,G=>{G.color(0xffffff);facette9(G,[[w/2,-h/2,-.066],[-w/2,-h/2,-.066],[-w/2,h/2,-.066],[w/2,h/2,-.066]],[0,0,-1],[[0,0],[1,0],[1,1],[0,1]],g9.email)})})
 H.meuble=(M,r9)=>{const x0=-2.42,x1=4.30,W=x1-x0,m=(x0+x1)/2,v1=0x5f8a72,v2=0x54795f,dos=0x2e4a3e,r=dice(77);bloc(M,m,.06,-.32,W+.04,.12,.60,0x2f4a40,g9.bois);M.box(m,.79,-.30,W,1.34,.56,vert,g9.planche);bloc(M,m,1.49,-.335,W+.14,.065,.70,0x9a6a40,g9.bois,{soft:.2});galon(M,x0-.05,x1+.05,1.488,-.688,.040,0x8a5a34,orn9.oves,g9.bois)
  const n=11,p=W/n;for(let j=0;j<4;j++)for(let i=0;i<n;i++){const x=x0+(i+.5)*p,y=.275+j*.325;M.box(x,y,-.585,p-.055,.275,.034,(i+j)%2?v1:v2,g9.bois,{soft:.16,skip:'b'});M.box(x,y,-.606,p-.15,.175,.012,mixColor((i+j)%2?v1:v2,0xffffff,.07),g9.bois,{soft:.12,skip:'b'});etiquette(M,(i*5+j*7)%16,x,y+.045,-.6135,.30,.082);M.ball(x,y-.045,-.622,.019,.019,.015,laiton,g9.metal,5)}
  for(let i=0;i<=4;i++){const x=x0+.035+(W-.07)*i/4;M.box(x,2.46,-.215,.07,1.90,.36,vert,g9.bois);M.lathe(x,1.525,-.40,[[.034,0],[.020,.05],[.026,.42],[.020,1.78],[.034,1.84]],0x7fa088,g9.bois,6)}
  M.box(m,2.46,-.168,W,1.90,.03,dos,g9.planche,{skip:'b'});const Y=[1.522,2.02,2.47,2.92];for(const y of Y.slice(1)){M.box(m,y-.018,-.215,W-.06,.036,.36,0x9a6a40,g9.bois);galon(M,x0+.07,x1-.07,y-.018,-.399,.030,0xd9a441,orn9.perles)}
  bloc(M,m,3.38,-.245,W+.06,.08,.44,vert,g9.bois);bloc(M,m,3.46,-.275,W+.22,.085,.54,0x4f7a66,g9.bois,{soft:.3});galon(M,x0-.03,x1+.03,3.375,-.470,.055,0xe0b048,orn9.feuilles)
  Y.forEach((y,k)=>{for(let c=0;c<4;c++){const a=x0+.07+(W-.07)*c/4+.02,b=x0+.07+(W-.07)*(c+1)/4-.11,h=k?.40:.44;let x=a+.085,i=0;const cle=c+k*4,curio={2:'sablier',5:'crane',7:'corail',8:'livres',11:'cristal',13:'hibou',15:'coquille',0:'gros'}[cle];while(x<b){if(curio&&i===2){H.trouvaille(M,curio,x+.09,y,-.285);x+=.36;i++;continue}const s=1.16+r(.22);if((i*7+k*3+c)%5<3)H.pot(M,x,y,-.276+r(-.014,.014),(i+c+k*2)%4,s*1.10,r(-.35,.35));else H.flacon(M,x,y,-.276+r(-.014,.014),floor(r(5)),s*1.24,jus[floor(r(8))],2+floor(r(4)));x+=.190*s+r(.012,.034);i++}}})
  M.at(m-.05,3.80,-.36,0,()=>{plaque(M,'enseigne',0,0,-.026,1.22,.52,2);moulure9(M,.61,.26,'chene');M.box(0,0,.0,1.25,.55,.04,0x3a2a1e,g9.bois,{skip:'f'})},{rx:-.10})
  M.cyl(m,3.22,-.475,.016,.016,W-.1,laiton,g9.metal,8,{rz:PI/2});for(let i=0;i<=4;i++){const x=x0+.1+(W-.2)*i/4;M.box(x,3.22,-.43,.035,.05,.09,laiton,g9.metal);M.ball(x,3.22,-.475,.026,.026,.026,laiton,g9.metal,8)}
  M.at(-1.36,0,0,0,()=>{const A=[0,.05,-1.16],B=[0,3.36,-.54],l=hypot(B[1]-A[1],B[2]-A[2]),t=Math.atan2(B[2]-A[2],B[1]-A[1]);for(const s of [-1,1]){M.at(s*.235,(A[1]+B[1])/2,(A[2]+B[2])/2,0,()=>M.box(0,0,0,.040,l,.070,0x8a5a34,g9.bois),{rx:t});M.at(s*.235,.055,-1.165,0,()=>{M.cyl(0,0,0,.055,.055,.026,laiton,g9.metal,14,{rz:PI/2});M.box(0,.05,.01,.052,.10,.050,fer,g9.metal)});tube(M,[[s*.235,3.30,-.555],[s*.235,3.36,-.50],[s*.235,3.30,-.462],[s*.235,3.22,-.470]],()=>.013,laiton)}for(let i=0;i<10;i++){const u=.075+i*.095;M.box(0,mix(A[1],B[1],u),mix(A[2],B[2],u)-.004,.46,.026,.085,0xa9764a,g9.bois)}})}
 H.trouvaille=(M,k,x,y,z)=>M.at(x,y,z,0,()=>{
  if(k==='sablier'){for(const h of [0,.235])M.cyl(0,h+.010,0,.066,.066,.020,0x6a3a22,g9.bois,12);for(let i=0;i<3;i++){const a=i*tau/3+.5;M.cyl(.052*sin(a),.125,.052*cos(a),.0065,.0065,.215,laiton,g9.metal,6)}M.lathe(0,.020,0,[[.014,0],[.046,.010],[.044,.052],[.010,.082]],0xe8c98a,g9.mat,10);M.lathe(0,.122,0,[[.007,0],[.028,.026],[.036,.050],[0,.046]],0xe8c98a,g9.mat,10);vitre(M,G=>G.lathe(0,.020,0,[[.050,0],[.054,.05],[.012,.105],[.054,.165],[.050,.215]],0xffffff,g9.email,12))}
  else if(k==='crane'){const o=0xeadfc4;M.ball(0,.098,.012,.070,.072,.082,o,g9.corne,9);M.ball(0,.050,-.040,.046,.040,.044,o,g9.corne,7);for(const s of [-1,1]){M.ball(s*.027,.088,-.056,.0185,.020,.018,0x1c120e,g9.mat,6);M.ball(s*.048,.062,-.034,.020,.013,.024,o,g9.corne,5)}M.ball(0,.064,-.082,.008,.013,.008,0x1c120e,g9.mat,6);for(let i=0;i<7;i++)M.box((i-3)*.0105,.024,-.070+abs(i-3)*.004,.0088,.016,.008,0xf6f0e0,g9.corne);}
  else if(k==='corail'){for(let i=0;i<7;i++){const a=i*2.4;M.strand(courbe29([[0,0,0],[.030*sin(a),.07+.012*(i%3),.030*cos(a)],[.065*sin(a+.4),.13+.02*(i%3),.055*cos(a+.4)],[.085*sin(a+.2),.20+.018*(i%4),.070*cos(a+.2)]],1),u=>.0135*(1-.45*u),0xe0563f,g9.corne,4)}M.cyl(0,.010,0,.060,.070,.022,0x2a2024,g9.bois,12)}
  else if(k==='cristal'){for(const [a,q,h,t] of [[0,0,.21,0],[1.1,.040,.14,.35],[2.6,.042,.16,.30],[3.9,.040,.12,.42],[5.2,.044,.15,.36]])M.at(q*sin(a),0,q*cos(a),0,()=>M.lathe(0,0,0,[[.024,0],[.028,h*.72],[0,h]],0x9a6ae0,H.fiole,6),{rx:cos(a)*t,rz:-sin(a)*t});M.ball(0,.0,0,.085,.030,.075,0x6a6270,g9.pierre,10)}
  else if(k==='hibou'){const b=0x7a5434;M.cyl(0,.012,0,.050,.056,.024,0x3a2618,g9.bois,12);M.ball(0,.100,0,.054,.080,.050,b,g9.bois,8);M.ball(0,.185,-.006,.050,.046,.046,b,g9.bois,8);for(const s of [-1,1]){M.ball(s*.021,.190,-.040,.020,.021,.012,0xe8d6ae,g9.bois,7);M.ball(s*.021,.190,-.050,.0105,.0105,.006,0x1c120e,g9.email,5);M.lathe(s*.032,.214,-.006,[[.014,0],[0,.032]],b,g9.bois,5);M.ball(s*.048,.095,.0,.016,.058,.034,0x5a3a22,g9.bois,5)}M.lathe(0,.176,-.052,[[.007,.008],[0,-.012]],0xe0a03c,g9.corne,5)}
  else if(k==='coquille'){const L=[];for(let i=0;i<=18;i++){const v=i/18,a=v*2.3*tau,q=.066*Math.pow(1-v,1.3)+.004;L.push([q*sin(a),.062+.075*v,q*cos(a)])}M.strand(L,u=>.036*(1-u)+.003,0xf0c8a4,g9.email,6);M.cyl(0,.008,0,.060,.066,.018,0x3a2618,g9.bois,12)}
  else if(k==='livres'){for(let i=0;i<4;i++)M.at(.008*(i%2?1:-1),.022+i*.043,0,.22*i-.3,()=>{M.box(0,0,0,.215-.014*i,.040,.165,[0x7a2420,0x1f3f6c,0x2f5a40,0x8a5a24][i],g9.cuir,{soft:.2});M.box(.004,0,-.004,.205-.014*i,.030,.163,0xf0e4c4,g9.mat,{skip:'b'})});M.ball(0,.205,0,.030,.030,.030,0x2f6f94,g9.email,10);M.lathe(0,.176,0,[[.022,0],[.010,.006]],laiton,g9.metal,8)}
  else{H.pot(M,.02,0,0,1,1.62,.1)}})
 H.comptoir=M=>{const W=3.96,D=.70,v1=0x5f8a72;bloc(M,0,.055,.02,W-.06,.11,D-.06,0x2f4a40,g9.bois);M.box(0,.56,.02,W-.10,.92,D-.08,vert,g9.planche);for(let i=0;i<5;i++){const x=-W/2+.08+i*(W-.16)/4;bloc(M,x,.54,-D/2+.035,.13,.90,.075,0x4f7a66,g9.bois);M.ball(x,.985,-D/2+.005,.040,.030,.026,laiton,g9.metal,8);bloc(M,x,.125,-D/2+.030,.16,.09,.095,0x3a5a4c,g9.bois)}
  for(let i=0;i<4;i++){const x=-W/2+.08+(i+.5)*(W-.16)/4,w=(W-.16)/4-.19;M.box(x,.49,-D/2+.055,w,.62,.03,v1,g9.bois,{soft:.12,skip:'b'});M.box(x,.49,-D/2+.036,w-.12,.50,.018,0x4a705c,g9.bois,{soft:.10,skip:'b'});M.at(x,.49,-D/2+.030,0,()=>moulure9(M,(w-.17)/2,.215,'fin'));plaque(M,'rinceau',x,.905,-D/2+.030,w,.125,2,[i%2*.333,.02,i%2*.333+.333,.98]);
   for(const s of [-1,1])for(let j=0;j<4;j++)feuillette(M,[x+s*.004,.36+j*.055,-D/2+.020],[s*.72,.69,-.05],[0,.05,-1],.105-.012*j,.024-.002*j,j%2?0xc3d8cc:0xdcebe2);M.strand([[x,.30,-D/2+.022],[x,.46,-D/2+.018],[x,.64,-D/2+.020]],()=>.006,0x9fb8a8,H.seche,5);for(let j=0;j<4;j++)M.ball(x+(j%2?.010:-.010),.590+j*.020,-D/2+.014,.013,.013,.010,0x8464cc,g9.velours,6)}
  bloc(M,0,1.045,-.035,W+.10,.07,D+.16,0xeee8dc,H.marbre,{soft:.24});bloc(M,0,1.002,-.02,W+.02,.025,D+.06,0x8a5a34,g9.bois)}
 H.mortier=(M,x,y,z,s=1,c=0xb98a4a,t=.5)=>M.at(x,y,z,.3,()=>{M.lathe(0,0,0,[[.086,0],[.092,.012],[.072,.036],[.104,.110],[.126,.180],[.140,.200],[.112,.200],[.090,.110],[0,.070]],c,g9.metal,16);anneau(M,0,.118,0,.106,.007,c,16);for(const q of [-1,1])M.ball(q*.118,.140,0,.024,.020,.020,c,g9.metal,8);M.at(.020,.110,0,0,()=>{M.lathe(0,0,0,[[0,-.030],[.034,.0],[.018,.040],[.015,.190],[.026,.228],[0,.252]],mixColor(c,0xffffff,.14),g9.metal,8)},{rz:-t});for(let i=0;i<7;i++)feuillette(M,[.050*sin(i*2.4),.135,.050*cos(i*2.4)],[sin(i*2.4+1)*.7,.35,cos(i*2.4+1)*.7],[0,1,0],.050,.013,[0x7fa35c,0x9fbf7a,0x6a8f4c][i%3])},{s})
 H.balance=(M,x,y,z,s=1,ry=0,t=.10)=>M.at(x,y,z,ry,()=>{M.box(0,.018,0,.44,.036,.19,0x6a3a22,g9.bois,{soft:.25});M.box(0,.045,-.075,.12,.020,.012,laiton,g9.metal);M.lathe(0,.036,0,[[.056,0],[.050,.012],[.015,.045],[.024,.070],[.012,.095],[.012,.340],[.022,.365],[.012,.385],[0,.430]],laiton,g9.metal,9);
   M.at(0,.390,0,0,()=>{M.strand(courbe29([[-.225,-.004,0],[-.13,.014,0],[0,.004,0],[.13,.014,0],[.225,-.004,0]],2),()=>.0085,laiton,g9.metal,5);M.lathe(0,0,-.010,[[.020,-.006],[.026,0],[.020,.006]],laiton,g9.metal,12,{rx:PI/2});M.box(0,-.055,-.012,.0045,.10,.004,0x4a4652,g9.metal)},{rz:t});for(const q of [-1,1]){const X=q*.222*cos(t),Y=.390+q*.222*sin(t);for(let i=0;i<3;i++){const a=i*tau/3+.5;M.strand([[X,Y,0],[X+.078*sin(a),Y-.205,.078*cos(a)]],()=>.0022,laiton,g9.metal,3)}M.lathe(X,Y-.232,0,[[0,0],[.060,.007],[.086,.030],[.070,.022],[0,.008]],laiton,g9.metal,14);if(q<0)for(let i=0;i<7;i++)M.ball(X+.030*sin(i*2.4),Y-.208,.030*cos(i*2.4),.016,.012,.016,[0x8fae6c,0xa8c284,0x7a9a58][i%3],g9.velours,4);else for(const [a,r,h] of [[-.018,.022,.036],[.030,.015,.026]])M.lathe(X+a,Y-.222,0,[[r,0],[r,h],[r*.45,h+.004],[r*.5,h+.014],[0,h+.016]],laiton,g9.metal,9)}
   for(let i=0;i<4;i++){const r=.019-.003*i;M.lathe(-.15+i*.052,.036,-.060,[[r,0],[r,r*1.5],[r*.5,r*1.8],[0,r*2.2]],laiton,g9.metal,7)}},{s})
 H.grimoire=(M,x,y,z,ry=0)=>M.at(x,y,z,ry,()=>{for(const s of [-1,1])M.box(s*.17,.045,.06,.030,.09,.24,0x6a3a22,g9.bois,{rx:.0});M.at(0,.105,.0,0,()=>{M.box(0,-.022,0,.60,.022,.40,0x7a4a2c,g9.bois,{soft:.2});M.box(0,.004,-.196,.56,.034,.020,0x7a4a2c,g9.bois);M.box(0,-.002,0,.56,.020,.375,0x6a1f24,g9.cuir,{soft:.2});for(const s of [-1,1]){M.box(s*.136,.018,0,.262,.024,.352,0xefe2c4,g9.mat,{soft:.1})}const q=[[.268,.034,-.172],[-.268,.034,-.172],[-.268,.034,.172],[.268,.034,.172]];image(M,'grimoire',q,[0,1,0],0);M.strand([[.0,.040,.17],[.006,.042,0],[.010,.036,-.19],[.012,.041,-.239],[.018,.033,-.314]],()=>.006,0xb8302a,g9.etoffe,4,{flat:2.2})},{rx:-.42})})
 H.bocal=(M,x,y,z,s,k)=>M.at(x,y,z,0,()=>{const C=[[0xf6c8d8,0xfaf4ea,0xc4dcee,0xf6e2a0],[0xf0902c,0xf4a63c,0xe87a1c],[0x2e1c1a,0x3a2622,0x241614],[0xfaf0da,0xf2e2c0,0xe8c890]][k],r=dice(k*7+3),n=k===2?13:20;
   for(let i=0;i<n;i++){const a=i*2.4,h=k===2?.075:.018+.0072*i,q=k===2?.050*sqrt((i+.5)/n):.062*sqrt(((i*7)%n+.5)/n);if(k===2)M.cyl(q*sin(a),h+.018,q*cos(a),.0085,.0085,.150,C[i%3],g9.mat,4,{rx:.10*cos(a),rz:-.10*sin(a)});else if(k===0)M.ball(q*sin(a),h,q*cos(a),.0185,.0150,.0150,C[i%4],g9.email,4,{ry:a});else M.box(q*sin(a),h,q*cos(a),.030,.024,.030,C[i%3],g9.mat,{ry:a,rx:r(-.3,.3),soft:.35})}
   vitre(M,G=>{G.lathe(0,0,0,[[.072,0],[.084,.010],[.086,.150],[.074,.180],[.066,.188]],0xffffff,g9.email,16)});M.lathe(0,.186,0,[[.074,0],[.074,.024],[.014,.032],[.018,.048],[0,.056]],0x9a6a40,g9.bois,12);M.color(0xffffff);{const q=1/M.s,i=[12,14,15,10][k];M.ornement=0;peau(M,5,1,(u,v)=>{const a=(u-.5)*1.15;return [.0880*sin(a),mix(.050,.112,v),-.0880*cos(a)]},H.image,{tour:false,uv:(u,v)=>uv11('etiquettes',(i%4)/4+.004+(1-u)*.242,1-((i>>2)%4+1)/4+.02+v*.21).map(w=>w*q),centre:()=>[0,.08,0]})}},{s})
 H.chandelier=(M,x,y,z,h=.10)=>M.at(x,y,z,0,()=>{M.lathe(0,0,0,[[.070,0],[.072,.006],[.016,.020],[.012,.060],[.034,.078],[.034,.086],[.017,.090]],laiton,g9.metal,11);ring3(M,.070,.030,0,.020,.0045,laiton,g9.metal,7,{rx:PI/2});bougie9(M,0,.086,0,h,.0165)})
 H.sonnette=(M,x,y,z)=>{M.lathe(x,y,z,[[.052,0],[.050,.006],[.030,.012],[.026,.020]],0x6a3a22,g9.bois,12);M.lathe(x,y+.020,z,[[.044,0],[.040,.012],[.030,.034],[.014,.046],[.006,.050],[.010,.058],[0,.064]],laiton,g9.metal,14)}
 H.rainette=(M,x,y,z,s=1)=>M.at(x,y,z,-.35,()=>{const v=0x58b43e,b=0xe8f0b4;M.disc(0,.050,0,.104,0x4fa3a8,H.eau,18);for(let i=0;i<6;i++)M.ball(.070*sin(i*2.4)*sqrt((i+1)/6),.012,.070*cos(i*2.4)*sqrt((i+1)/6),.030,.018,.027,[0x8a8478,0xa89c88,0x6f6a62][i%3],g9.pierre,5);for(const q of [-1,1])M.box(q*.030+.030,.120,.030,.007,.24,.009,0xb98350,g9.bois,{rx:.16});for(let i=0;i<5;i++)M.box(.030,.050+i*.044,.040-i*.0071,.062,.006,.008,0xc99c68,g9.bois);
   M.at(.030,.176,-.004,0,()=>{M.ball(0,0,0,.034,.030,.042,v,g9.email,9,{rx:-.35});M.ball(0,-.010,-.012,.029,.022,.030,b,g9.email,7);M.ball(0,.026,-.030,.030,.021,.026,v,g9.email,9);for(const q of [-1,1]){M.ball(q*.020,.045,-.030,.0130,.0135,.0130,v,g9.email,7);M.ball(q*.0225,.046,-.0385,.0092,.0092,.0068,0xf2c22e,g9.email,6);M.ball(q*.0235,.046,-.0442,.0050,.0030,.0025,0x100c0e,g9.email,4);M.strand(courbe29([[q*.026,-.006,-.016],[q*.050,-.020,-.026],[q*.044,-.040,-.036]],1),u=>.0085-.004*u,v,g9.email,4);M.strand(courbe29([[q*.026,-.010,.022],[q*.060,.006,.012],[q*.052,-.026,.004],[q*.060,-.042,-.012]],1),u=>.0115-.006*u,v,g9.email,4);for(const [u,w] of [[.044,-.044],[.060,-.020]])M.ball(q*u,-.045,w,.0125,.0034,.0060,mixColor(v,0xffffff,.2),g9.email,5)}M.strand(courbe29([[-.021,.018,-.050],[0,.013,-.0575],[.021,.018,-.050]],2),()=>.0016,0x2f6a24,g9.mat,3)});
   vitre(M,G=>G.lathe(0,0,0,[[.106,0],[.114,.012],[.116,.200],[.100,.240],[.086,.252],[.092,.262]],0xffffff,g9.email,20));M.lathe(0,.258,0,[[.094,0],[.096,.006],[.080,.012],[0,.014]],0xe8dcc0,g9.etoffe,14);ring3(M,0,.250,0,.0925,.004,0xb8302a,g9.etoffe,12);M.at(.0,.052,-.150,0,()=>{avis(M,1,0,0,-.006,.150,.088);M.box(0,0,0,.156,.094,.008,0xe8d6ae,g9.mat,{skip:'f'})},{rx:.34})},{s})
 H.mandragore=(M,x,y,z,s=1)=>M.at(x,y,z,.1,()=>{const c=0xcfa670;M.lathe(0,0,0,[[.135,0],[.140,.010],[.140,.022],[.128,.030],[0,.030]],0x5a3a26,g9.bois,22);M.lathe(0,.030,0,[[.060,0],[.078,.070],[.084,.076],[.084,.090],[.072,.090],[.070,.080],[0,.080]],0xb9603c,g9.mat,14);M.ball(0,.112,0,.056,.026,.056,0x3a2820,g9.velours,10);M.ball(0,.150,-.006,.040,.046,.036,c,g9.bois,12);M.ball(0,.196,-.008,.036,.032,.033,c,g9.bois,12);for(const q of [-1,1]){M.strand(courbe29([[q*.034,.150,-.016],[q*.050,.128,-.036],[q*.016,.128,-.046]],2),u=>.0105-.004*u,c,g9.bois,6);M.strand(courbe29([[q*.024,.199,-.037],[q*.015,.195,-.0405],[q*.006,.199,-.041]],2),()=>.0017,0x4a2a16,g9.mat,3);M.ball(q*.022,.187,-.037,.0065,.0045,.003,0xe08a6a,g9.velours,5)}M.strand(courbe29([[-.007,.184,-.0405],[0,.180,-.0415],[.007,.184,-.0405]],2),()=>.0015,0x4a2a16,g9.mat,3);for(let i=0;i<9;i++){const a=i*2.4;feuillette(M,[.010*sin(a),.222,.010*cos(a)-.006],[sin(a)*.72,.62,cos(a)*.72],[-sin(a)*.5,.8,-cos(a)*.5],.105-.006*(i%3),.024,[0x6fa34c,0x5a8f3e,0x86b862][i%3])}M.ball(.012,.232,.004,.012,.012,.012,0x9a7ae0,g9.velours,6)
   vitre(M,G=>G.lathe(0,.030,0,[[.122,0],[.122,.170],[.108,.232],[.070,.276],[.020,.292],[.012,.300],[.020,.312],[0,.324]],0xffffff,g9.email,22))},{s})
 H.etabli=M=>{const L=1.96,D=.70,b=0x8a5a34;for(const x of [-L/2+.09,L/2-.09])for(const z of [-D/2+.08,D/2-.08]){bloc(M,x,.42,z,.10,.84,.10,b,g9.bois);bloc(M,x,.04,z,.13,.08,.13,0x6a4326,g9.bois)}M.box(0,.22,0,L-.12,.035,D-.10,0x7a4f2e,g9.planche);M.box(0,.76,-D/2+.075,L-.22,.12,.035,0x7a4f2e,g9.bois);for(const x of [-.55,.05,.62]){M.box(x,.76,-D/2+.050,.44,.095,.022,0x9a6a40,g9.bois,{soft:.12});M.ball(x,.76,-D/2+.030,.015,.015,.013,laiton,g9.metal,7)}bloc(M,0,.875,0,L,.075,D,0xa9764a,g9.bois,{soft:.18})
  const y=.913;H.mortier(M,.60,y,-.02,1.30,0xb9b0a2,.42);
  M.at(-.02,y,-.10,.10,()=>{M.box(0,.014,0,.52,.028,.34,0xc99c68,g9.bois,{soft:.2});const r=dice(4);for(let i=0;i<22;i++){const x=r(-.16,.10),z=r(-.10,.10);feuillette(M,[x,.034+r(.012),z],[sin(i),.05,cos(i)],[0,1,0],.034,.010,[0x5f9a4a,0x7fb862,0x4f8640][i%3])}M.strand(courbe29([[-.135,.150,.02],[-.120,.050,.02],[.02,.032,.02],[.160,.050,.02],[.175,.150,.02]],2),()=>.0055,0xd8dfe8,g9.metal,4,{flat:3.2});for(const q of [-.135,.175])M.lathe(q,.140,.02,[[.012,0],[.018,.020],[.015,.050],[.019,.066],[0,.074]],0x6a3a22,g9.bois,9)});
  M.at(-.60,y,-.12,-.5,()=>{for(let i=0;i<8;i++){const q=(i-3.5)*.018;M.strand([[-.20,.018+.006*(i%2),q*.6],[.12,.024,q*1.9]],()=>.0032,0x8a9a68,H.seche,3);M.at(.10,.026+.004*(i%3),q*1.75,0,()=>epi(M,0,0,0,.125,i),{rz:-PI/2})}ring3(M,-.05,.021,0,.032,.006,0xc9a56b,g9.etoffe,9,{rz:PI/2})});
  [[-.86,.18,0,1.0],[-.70,.22,3,.95],[-.54,.20,1,1.05],[.18,.24,4,1.0],[.34,.22,2,1.0]].forEach(([x,z,k,s],i)=>H.flacon(M,x,y,z,k,s*1.15,jus[(i*3+1)%8],2+i%4));H.pot(M,-.34,y,.22,3,1.15,.2);H.pot(M,.88,y,.20,1,1.20,-.2);H.chandelier(M,.36,y,-.20,.085)
  M.lathe(.02,y,.22,[[.012,0],[.013,.05],[.056,.110],[.060,.112],[.054,.106]],0xd07a42,g9.metal,14);
  M.at(-.62,.238,0,0,()=>{M.lathe(0,0,0,[[.16,0],[.21,.07],[.23,.17],[.215,.18],[.19,.12]],0xb98a4c,g9.etoffe,16);for(const h of [.05,.11,.17])ring3(M,0,h,0,.175+h*.34,.010,0x8a6236,g9.etoffe,12);for(let i=0;i<7;i++){const a=i*2.4;M.strand(courbe29([[.10*sin(a),.14,.10*cos(a)],[.05*sin(a+1),.20,.06*cos(a+1)],[.13*sin(a+2),.22+.01*(i%3),.12*cos(a+2)]],1),u=>.020-.012*u,[0xc9a070,0xb98a58,0xd8b88a][i%3],g9.bois,5)}});
  M.at(.04,.238,.02,0,()=>{M.lathe(0,0,0,[[.13,0],[.18,.06],[.185,.17],[.14,.26],[.16,.29],[.10,.24]],0xdac8a0,g9.etoffe,11);M.ball(0,.235,0,.125,.050,.125,0xb9b26a,g9.velours,10)});for(const [x,z,n] of [[.52,.06,3],[.80,-.04,2]])for(let i=0;i<n;i++)M.lathe(x,.238+i*.045,z,[[.070,0],[.098,.115],[.106,.118],[.106,.140],[.094,.140]],i%2?0xb9603c:0xc8704a,g9.mat,11)}
 H.serre=M=>{const W=1.10,D=.56,y=.74,h=.52,k=laiton;for(const x of [-W/2+.05,W/2-.05])for(const z of [-D/2+.05,D/2-.05])pied29(M,x,z,.66,0x6a4326,.034);bloc(M,0,.695,0,W+.06,.07,D+.06,0x7a4a2c,g9.bois,{soft:.2});galon(M,-W/2,W/2,.695,-D/2-.032,.045,0xd9a441,orn9.feuilles);M.box(0,.16,0,W-.12,.028,D-.10,0x6a4326,g9.bois);M.box(0,y+.045,0,W-.04,.10,D-.04,0x5a7a68,g9.metal,{skip:'t'});M.ball(0,y+.085,0,W/2-.035,.050,D/2-.035,0x5f8a3a,g9.velours,12)
  const L=(a,b,r=.0095)=>M.strand([a,b],()=>r,k,g9.metal,4),X=W/2-.02,Z=D/2-.02,t=y+h,f=t+.20;for(const s of [-1,1])for(const q of [-1,1]){L([s*X,y,q*Z],[s*X,t,q*Z],.012);L([s*X,t,q*Z],[s*X*.80,f,0])}for(const s of [-1,1]){L([-X,t,s*Z],[X,t,s*Z],.012);L([-X,y+.10,s*Z],[X,y+.10,s*Z]);L([s*X,t,-Z],[s*X,t,Z],.012);L([s*X,y+.10,-Z],[s*X,y+.10,Z]);for(const x of [-X/3,X/3]){L([x,y+.10,s*Z],[x,t,s*Z],.007);L([x,t,s*Z],[x*.80,f,0],.007)}}L([-X*.80,f,0],[X*.80,f,0],.012);for(const s of [-1,1])M.lathe(s*X*.80,f,0,[[.014,0],[.020,.012],[.010,.024],[.013,.036],[0,.052]],k,g9.metal,8)
  vitre(M,G=>{const N=(P,n)=>{G.color(0xffffff);facette9(G,P,n,P.map(()=>[0,0]),g9.email)};for(const s of [-1,1]){N([[-X,y+.10,s*Z],[X,y+.10,s*Z],[X,t,s*Z],[-X,t,s*Z]],[0,0,s]);N([[s*X,y+.10,-Z],[s*X,y+.10,Z],[s*X,t,Z],[s*X,t,-Z]],[s,0,0]);N([[-X,t,s*Z],[X,t,s*Z],[X*.8,f,0],[-X*.8,f,0]],[0,.8,s*.6]);N([[s*X,t,-Z],[s*X,t,Z],[s*X*.8,f,0]],[s*.9,.3,0])}})
  const r=dice(23),fougere=(x,z,n,l,c)=>{for(let i=0;i<n;i++){const a=i*tau/n+r(.5),P=courbe29([[x,y+.10,z],[x+sin(a)*l*.35,y+.10+l*.62,z+cos(a)*l*.30],[x+sin(a)*l*.72,y+.10+l*.74,z+cos(a)*l*.58],[x+sin(a)*l*.95,y+.10+l*.52,z+cos(a)*l*.76]],2);M.strand(P,()=>.0032,0x4f7a34,H.seche,3);for(let j=1;j<P.length;j++){const e=.070*sin(PI*(j+.8)/(P.length+.8));for(const s of [-1,1])feuillette(M,P[j],[cos(a)*s*.9+sin(a)*.3,-.06,-sin(a)*s*.9+cos(a)*.3],[0,1,0],e,.0150,c)}}};fougere(-.30,.03,7,.32,0x6fb84e);fougere(.34,.08,6,.28,0x86c45a);fougere(.05,-.13,5,.19,0x9ad06a)
  M.at(.10,y+.12,.05,0,()=>{for(let i=0;i<4;i++)feuillette(M,[0,0,0],[sin(i*1.7)*.8,.55,cos(i*1.7)*.8],[-sin(i*1.7)*.5,.8,-cos(i*1.7)*.5],.17,.030,0x3f8a48);M.strand(courbe29([[0,0,0],[.02,.17,0],[.07,.30,-.02],[.16,.34,-.05]],3),()=>.0042,0x5f8a3a,H.seche,4);for(let i=0;i<5;i++){const x=.040+i*.031,Y=.225+.028*i-.006*i*i;M.at(x,Y,-.030,.2*i,()=>fleur9(M,0,0,0,.032,i%2?0xf6c4e0:0xe88ac4,0xf4d24a,5))}});for(const [x,z,s] of [[-.06,-.10,1],[-.115,-.075,.7],[-.02,-.165,.6]]){M.cyl(x,y+.115+.022*s,z,.010*s,.012*s,.055*s,0xf4ead2,g9.mat,7);M.lathe(x,y+.135+.022*s,z,[[.036*s,0],[.032*s,.014*s],[.016*s,.027*s],[0,.030*s]],0xd83a2c,g9.email,10);for(let i=0;i<4;i++)M.ball(x+.021*s*sin(i*1.6),y+.151+.022*s,z+.021*s*cos(i*1.6),.0050*s,.0030*s,.0050*s,0xfff4e4,g9.mat,4)}
  for(let i=0;i<7;i++)M.ball(r(-.46,.46),y+.120,r(-.18,.18),.030,.018,.026,[0x8a8478,0xa89c88][i%2],g9.pierre,5)}
 H.bibliotheque=M=>{const W=2.30,H9=3.02,D=.36,v1=vert,r=dice(313);bloc(M,0,.06,-D/2+.02,W+.06,.12,D+.02,0x2f4a40,g9.bois);M.box(0,H9/2,-.172,W,H9,.026,0x2e4a3e,g9.planche,{skip:'b'});for(const s of [-1,0,1]){M.box(s*(W/2-.03),H9/2,-D/2,.06,H9,D,v1,g9.bois);bloc(M,s*(W/2-.03),1.55,-D-.004,.085,2.86,.030,0x4f7a66,g9.bois)}bloc(M,0,H9+.03,-D/2-.03,W+.18,.09,D+.12,0x4f7a66,g9.bois,{soft:.3});galon(M,-W/2,W/2,H9-.045,-D-.022,.055,0xe0b048,orn9.feuilles)
  const Y=[.13,.70,1.21,1.72,2.20,2.63];for(const y of Y){M.box(0,y,-D/2,W-.06,.036,D-.02,0x9a6a40,g9.bois);galon(M,-W/2+.05,W/2-.05,y,-D+.004,.028,0xd9a441,orn9.perles)}
  Y.forEach((y,k)=>{for(const s of [-1,1]){const a=s<0?-W/2+.08:.05,b=s<0?-.05:W/2-.08,h=(Y[k+1]||2.98)-y-.10,objet=(k*2+(s>0?1:0))%5===2;let x=a,i=0;const fin9=objet?b-.34:b;while(x<fin9-.05){const e=r(.045,.078),l=h*r(.72,.98),i9=floor(r(16)),p=i>3&&x>fin9-.18?.14:0;if(x+e+p*l>fin9)break;M.box(x+e/2+p*l*.5,y+.018+l/2,-D/2-.01+r(.015),e*.97,l,.22,[0x5a1c1a,0x1a3050,0x26452f,0x6a4420,0x3a2246,0x4a3020][i9%6],g9.cuir,{rz:p?-p:0,soft:.10,skip:'fb'});const z=-D/2-.122+r(.012);if(p)M.at(x+e/2+p*l*.5,y+.018+l/2,0,0,()=>plaque(M,'dos',0,0,z,e*.95,l,2,[i9/16+.004,.02,(i9+1)/16-.004,.98]),{rz:-p});else plaque(M,'dos',x+e/2,y+.018+l/2,z,e*.95,l,2,[i9/16+.004,.02,(i9+1)/16-.004,.98]);x+=e+(p?p*l:0);i++}
    if(objet)H.trouvaille(M,['crane','sablier','cristal','coquille','hibou','livres'][(k+(s>0?1:0))%6],b-.15,y+.018,-D/2-.085)}})
  H.trouvaille(M,'livres',-.62,H9+.075,-.20);H.trouvaille(M,'gros',.55,H9+.075,-.20);H.flacon(M,.90,H9+.075,-.20,1,1.7,0x39b878,4);H.flacon(M,.26,H9+.075,-.20,0,1.5,0x8464d8,3)}
 H.commode=M=>{const W=1.30,D=.44,v1=0x5f8a72,v2=0x54795f;bloc(M,0,.06,-D/2+.01,W-.04,.12,D-.04,0x2f4a40,g9.bois);M.box(0,.50,-D/2+.01,W-.04,.78,D-.03,vert,g9.planche,{skip:'b'});for(const s of [-1,1])bloc(M,s*(W/2-.035),.50,-D+.03,.075,.80,.060,0x4f7a66,g9.bois);bloc(M,0,.915,-D/2,W+.08,.055,D+.05,0xeee8dc,H.marbre,{soft:.24});galon(M,-W/2+.07,W/2-.07,.868,-D+.004,.034,0xe0b048,orn9.feuilles)
  for(let j=0;j<3;j++)for(let i=0;i<2;i++){const w=(W-.15)/2,x=(i-.5)*(w+.012),y=.245+j*.225;M.box(x,y,-D+.012,w-.03,.195,.034,(i+j)%2?v1:v2,g9.bois,{soft:.16,skip:'b'});etiquette(M,(i*7+j*3+4)%16,x,y+.022,-D-.0065,.30,.082);for(const s of [-1,1])M.ball(x+s*.215,y,-D-.014,.019,.019,.015,laiton,g9.metal,5)}
  H.mandragore(M,.02,.943,-.23,1.10);avis(M,3,.02,.990,-D+.045,.17,.085);H.flacon(M,-.47,.943,-.21,1,2.1,0x39b878,4);H.flacon(M,.46,.943,-.20,0,1.9,0x8464d8,3);H.trouvaille(M,'sablier',-.27,.943,-.27)
  H.rayon(M,0,1.76,1.26,39)}
 H.banc=M=>{const W=1.66,b=0x7a4f2e;for(const x of [-W/2+.10,W/2-.10]){M.box(x,.21,0,.075,.42,.42,b,g9.bois);M.strand(courbe29([[x,.42,.19],[x,.66,.215],[x,.96,.235]],2),u=>.034-.008*u,b,g9.bois,7);M.strand(courbe29([[x,.62,.20],[x,.65,-.02],[x,.60,-.19],[x,.42,-.20]],2),()=>.026,b,g9.bois,7)}M.box(0,.435,0,W,.050,.46,0x8a5c36,g9.planche,{soft:.2});M.box(0,.16,.0,W-.22,.05,.05,b,g9.bois);M.box(0,.90,.235,W-.06,.10,.035,b,g9.bois,{soft:.2});M.box(0,.60,.215,W-.10,.045,.028,b,g9.bois);for(let i=0;i<11;i++)M.lathe(-W/2+.18+i*(W-.36)/10,.62,.224,[[.012,0],[.017,.06],[.010,.12],[.017,.18],[.012,.24]],0x9a6a40,g9.bois,5)
  coussin9(M,-.40,.505,-.01,.74,.42,.105,0x9a2f38);coussin9(M,.40,.505,-.01,.74,.42,.105,0x9a2f38);coussin9(M,-.58,.70,.10,.36,.36,.14,0x2f6f5c,{rx:-1.15,ry:.18});coussin9(M,.60,.69,.11,.34,.34,.13,0xd9a83a,{rx:-1.15,ry:-.22})}
 H.gueridon=M=>{M.lathe(0,0,0,[[.030,.10],[.045,.14],[.030,.20],[.036,.34],[.026,.42],[.050,.47],[.090,.50]],0x7a4a2c,g9.bois,10);for(let i=0;i<3;i++){const a=i*tau/3+.3;M.strand(courbe29([[0,.16,0],[.11*sin(a),.13,.11*cos(a)],[.21*sin(a),.03,.21*cos(a)],[.24*sin(a),.012,.24*cos(a)]],2),u=>.026-.010*u,0x7a4a2c,g9.bois,6)}M.lathe(0,.50,0,[[.05,0],[.300,.004],[.312,.018],[.300,.034],[0,.034]],0x9a6a40,g9.bois,24);
  const y=.534,p=0xe9f0e6,b=0x2f6f94;M.lathe(-.06,y,.05,[[.050,0],[.086,.020],[.098,.062],[.080,.106],[.044,.126]],p,g9.email,14);M.lathe(-.06,y+.128,.05,[[.046,0],[.036,.014],[.010,.020],[.014,.032],[0,.040]],p,g9.email,14);for(const h of [.040,.060])M.lathe(-.06,y+h,.05,[[.0955,-.003],[.0985,0],[.0955,.003]],b,g9.email,12);M.strand(courbe29([[-.150,y+.040,.05],[-.195,y+.064,.05],[-.212,y+.112,.05]],2),u=>.020-.009*u,p,g9.email,8);M.strand(courbe29([[.026,y+.092,.05],[.072,y+.100,.05],[.076,y+.050,.05],[.034,y+.034,.05]],2),()=>.0085,p,g9.email,6);for(const [x,z] of [[.14,-.08],[-.04,-.17]]){M.lathe(x,y,z,[[.030,0],[.062,.006],[.066,.012],[.058,.010]],p,g9.email,14);M.lathe(x,y+.010,z,[[.020,0],[.036,.018],[.042,.050],[.038,.050],[.034,.040]],p,g9.email,12);M.disc(x,y+.050,z,.036,0xc98a2c,H.eau,12);ring3(M,x+.050,y+.036,z,.014,.0035,b,g9.email,8,{rx:PI/2})}M.lathe(.12,y,.13,[[.050,0],[.070,.010],[.074,.016]],b,g9.email,12);for(let i=0;i<5;i++)M.box(.12+.026*sin(i*2.4),y+.018+.008*(i>2),.13+.026*cos(i*2.4),.030,.014,.024,0xf6e2b8,g9.mat,{ry:i,soft:.3})}
 H.chaudron=M=>{const f=0x3f3d47;M.lathe(0,.12,0,[[.10,0],[.22,.030],[.305,.120],[.315,.215],[.270,.300],[.248,.325],[.282,.358],[.245,.350],[.245,.290]],f,g9.metal,20);M.disc(0,.430,0,.248,0x4fc47a,H.eau,22);for(let i=0;i<7;i++){const a=i*2.4,q=.19*sqrt((i+.4)/7);M.ball(q*sin(a),.430,q*cos(a),.026-.002*i,.018,.026-.002*i,0x8fe6a6,H.fiole,6)}for(let i=0;i<3;i++){const a=i*tau/3;tube(M,[[.20*sin(a),.17,.20*cos(a)],[.255*sin(a),.08,.255*cos(a)],[.27*sin(a),.0,.27*cos(a)]],u=>.030-.010*u,f,g9.metal,7,2)}for(const s of [-1,1])ring3(M,s*.300,.40,0,.042,.009,f,g9.metal,10,{ry:PI/2,rx:PI/2});tube(M,[[.05,.40,.02],[.13,.60,.05],[.22,.86,.09],[.24,.92,.10]],()=>.013,0x9a6a40,g9.bois,7);M.ball(.245,.925,.10,.022,.022,.022,0x9a6a40,g9.bois,7)}
 H.laurier=(M,x,z)=>M.at(x,0,z,0,()=>{for(let i=0;i<10;i++)M.lathe(0,0,0,[[.165,0],[.205,.32]],[0x8a5c36,0x7a4f2e][i%2],g9.bois,1,{from:tau*(i+.03)/10,arc:tau*.94/10});for(const h of [.07,.25])ring3(M,0,h,0,.180+h*.10,.010,fer,g9.metal,16);M.disc(0,.29,0,.192,0x3a2a20,g9.velours,14);M.cyl(0,.60,0,.024,.030,.66,0x6a4a30,g9.bois,7);const r=dice(9);M.ball(0,1.10,0,.215,.215,.215,0x35602c,g9.velours,10);for(let i=0;i<110;i++){const a=i*2.4,v=1-2*(i+.5)/110,q=sqrt(1-v*v),n=[q*sin(a),v,q*cos(a)],t=r(tau),d=[cos(t)*cos(a)-sin(t)*v*sin(a)*.6+n[0]*.5,sin(t)*.7+n[1]*.5,-cos(t)*sin(a)+n[2]*.5],l=hypot(...d);feuillette(M,n.map((c,j)=>c*.205+(j===1?1.10:0)),d.map(c=>c/l),n,.095,.022,[0x4f8a3a,0x6aa84c,0x3f7430][i%3])}})
 const haut11=6.5
 const paroisHautes=(M,o,len)=>{const h=o.h+.10,H9=haut11-h;M.box(0,h+H9/2,.14,len+.5,H9,.26,o.wall,1,{dim:.62});const n=Math.round(len/2.6);for(let i=0;i<=n;i++)M.box(mix(-len/2+.1,len/2-.1,i/n),h+H9/2,-.05,.17,H9,.16,oak,3);M.box(0,5.35,-.045,len,.14,.13,oak,3);M.box(0,haut11-.08,-.09,len+.3,.24,.26,oak,3)}
 H.baie=(M,x,y,w,h,vitrail)=>M.at(x,y,0,0,()=>{const R9=w/2,yc=h/2-R9,t=[limestone,0xcdb892],n=14,P=[];for(let i=0;i<=n;i++){const a=-PI/2+PI*i/n;P.push([-sin(a)*R9,yc+cos(a)*R9])}const L=[[R9,-h/2],...P,[-R9,-h/2]];if(vitrail){const k=1/M.s;M.color(0xffffff);M.ornement=5;facette9(M,[[0,0,-.014],...L.map(([u,v])=>[u,v,-.014]),[R9,-h/2,-.014]],[0,0,-1],[[0,0],...L,[R9,-h/2]].map(([u,v])=>uv11('vitrail',.5-u/w*.985,.5+v/h*.985).map(q=>q*k)),H.image);M.ornement=0}
  else{M.color(0xffffff);facette9(M,[[0,0,-.012],...L.map(([u,v])=>[u,v,-.012]),[R9,-h/2,-.012]],[0,0,-1],[[0,0],...L,[R9,-h/2]],H.losange)}
  const N9=11,e=.17,z=-.13;for(let i=0;i<N9;i++){const a=-PI/2+PI*(i+.02)/N9,b=-PI/2+PI*(i+.98)/N9,k=i===5?.05:0,R0=R9-.02,R1=R9+e+k,zz=z-(k?.03:i%2?.012:0),q=(v,r9,w9)=>[-sin(v)*r9,yc+cos(v)*r9,w9],m=(a+b)/2;M.color(t[i%2]);const F=(P9,N,s9=1)=>facette9(M,P9,N,P9.map(([u,v,w9])=>[u+w9,v+i*.37]),g9.pierre,s9);F([q(a,R0,zz),q(b,R0,zz),q(b,R1,zz),q(a,R1,zz)],[0,0,-1]);F([q(a,R0,zz),q(b,R0,zz),q(b,R0-.02,-.012),q(a,R0-.02,-.012)],[sin(m),-cos(m),-.2],.82);F([q(a,R1,zz),q(b,R1,zz),q(b,R1,0),q(a,R1,0)],[-sin(m),cos(m),0],.9)}
  for(const s of [-1,1]){const n9=Math.max(2,Math.round((h-R9)/.27)),l=(h-R9)/n9;for(let i=0;i<n9;i++)bloc(M,s*(R9+(e+(i%2?.05:0))/2-.01),-h/2+(i+.5)*l,z/2-(i%2?.008:0),e+(i%2?.05:0)+.02,l-.010,-z,t[(i+(s>0?1:0))%2],g9.pierre)}
  bloc(M,0,-h/2-.055,-.135,w+2*e+.16,.11,.27,limestone,g9.pierre,{soft:.2});for(const s of [-1,1])bloc(M,s*(R9+.02),-h/2-.18,-.09,.15,.16,.17,0xcdb892,g9.pierre,{taper:-.25})})
 H.murs={
  nord:(M,L,r)=>{H.meuble(M,r);H.perche(M,-2.3,4.2,4.18,-.34,['lavande','sauge','camomille','ail','millepertuis',null,'roses','menthe','pavot','lavande','piments'],3);H.rayon(M,-.35,4.72,2.3,5);H.rayon(M,2.75,4.72,2.3,9)
   const [x]=H.feu;M.at(x,0,0,0,()=>{bloc(M,0,2.75,-.20,.62,2.66,.44,brique);bloc(M,0,4.10,-.215,.74,.10,.50,pierre,g9.pierre);bloc(M,0,5.30,-.17,.54,2.40,.38,brique);H.cadre(M,0,2.62,'mandragore',.50,.297,'fin')});H.bouquet(M,-4.57,3.30,-.235,'ail',1.35,0,4)},
  est:(M,L,r)=>{H.baie(M,0,2.34,1.44,2.08,true)
   H.boite(M,2.50,2.06,1.18,.80,M=>['morpho','machaon','monarque','lune','paon','citron','vulcain','sphinx'].forEach((n,i)=>{const x=.44-(i%4)*.293,y=.185-floor(i/4)*.385;H.papillon(M,x,y,0,n,.150);etiquette(M,(i*3+2)%16,x,y-.158,-.002,.13,.036)}));H.boite(M,2.50,2.80,1.18,.40,M=>{for(let i=0;i<8;i++){const x=.50-i*.143;H.scarabee(M,x,.030,0,i,.098);etiquette(M,(i*5+1)%16,x,-.135,-.002,.105,.030)}})
   H.cadre(M,3.46,2.18,'sauge',.44,.625,'fin');H.cadre(M,1.60,2.18,'lavande',.44,.625,'fin');
   H.cadre(M,-1.95,2.18,'digitale',.44,.625,'fin');H.cadre(M,-2.62,2.18,'pavot',.44,.625,'fin');M.at(-3.28,2.26,-.012,0,()=>{const n=30,k=1/M.s;M.color(0xffffff);M.ornement=0;const P=[],U=[];for(let i=0;i<=n;i++){const a=i*tau/n;P.push([-.255*sin(a),.255*cos(a),-.012]);U.push(uv11('lune',.5+.485*sin(a),.5+.485*cos(a)).map(q=>q*k))}facette9(M,[[0,0,-.012],...P],[0,0,-1],[uv11('lune',.5,.5).map(q=>q*k),...U],H.image);rondeur9(M,.255,'fin',30)});
   H.perche(M,1.45,3.62,3.52,-.24,['roses','sauge','lavande','menthe'],21);H.perche(M,-3.62,-1.48,3.52,-.24,['camomille','piments','lavande'],31);for(const x of [-2.55,2.55])H.fenetre(M,x,4.62,.80,.92);H.rayon(M,0,4.60,2.0,13)},
  ouest:(M,L,r)=>{M.at(1.62,0,0,0,()=>H.bibliotheque(M));M.at(-.55,0,0,0,()=>H.commode(M));H.cadre(M,-2.30,2.16,'carte',1.50,1.083,'chene',6);H.perche(M,-3.40,-1.48,3.52,-.24,['menthe','lavande','ail','sauge'],41);H.perche(M,-1.10,.05,3.52,-.22,['roses','eucalyptus'],51);for(const x of [-2.55,2.55])H.fenetre(M,x,4.62,.80,.92);H.rayon(M,0,4.60,2.0,17)},
  sud:(M,L,r)=>{for(const s of [-1,1]){H.baie(M,s*2.95,2.12,1.12,1.60,false);H.cadre(M,s*1.70,2.05,s>0?'camomille':'lavande',.44,.625,'fin')}H.perche(M,-4.3,-1.1,3.52,-.24,['sauge','lavande','roses'],61);H.perche(M,1.1,4.3,3.52,-.24,['pavot','ail','menthe'],71);for(const x of [-2.95,2.95])H.fenetre(M,x,4.62,.80,.92)}}
 H.fenetre=(M,x,y,w,h)=>{M.at(x,y,0,0,()=>{M.color(0xffffff);facette9(M,[[w/2,-h/2,-.012],[-w/2,-h/2,-.012],[-w/2,h/2,-.012],[w/2,h/2,-.012]],[0,0,-1],[[w/2,-h/2],[-w/2,-h/2],[-w/2,h/2],[w/2,h/2]],H.losange);for(const s of [-1,1]){M.box(s*(w/2+.04),0,-.05,.09,h+.18,.10,0x5a3626,g9.bois);M.box(0,s*(h/2+.04),-.052,w+.18,.09,.104,0x5a3626,g9.bois)}M.box(0,0,-.034,.035,h,.045,0x5a3626,g9.bois)})}
 H.rayon=(M,x,y,w,g)=>M.at(x,y,0,0,()=>{const r=dice(g);M.box(0,0,-.20,w,.045,.38,0x8a5c36,g9.bois);for(const s of [-1,1])M.strand(courbe29([[s*w*.38,-.02,-.34],[s*w*.38,-.10,-.20],[s*w*.38,-.26,-.03]],2),()=>.022,0x6a4326,g9.bois,6);let v=-w/2+.20,i=0;while(v<w/2-.16){const k=floor(r(3));if(k===0){H.flacon(M,v,.022,-.255,1,1.9+r(.5),jus[floor(r(8))],2+floor(r(4)));v+=.36}else if(k===1){H.pot(M,v,.022,-.265,floor(r(4)),1.55+r(.3),r(-.3,.3));v+=.30}else{for(let j=0;j<3;j++){const h=r(.30,.44),e=r(.055,.080);M.box(v,.022+h/2,-.225,e*.96,h,.24,[0x7a2420,0x1f3f6c,0x2f5a40,0x8a5a24,0x4a2c58][(i+j)%5],g9.cuir,{soft:.12});plaque(M,'dos',v,.022+h/2,-.347,e*.94,h,2,[((i*3+j)%16)/16+.004,.02,((i*3+j)%16+1)/16-.004,.98]);v+=e}v+=.12}i++}})
 H.glace=()=>H.glaceM??=layered?new T.ShaderMaterial({transparent:true,depthWrite:false,side:T.DoubleSide,blending:T.AdditiveBlending,fog:false,uniforms:{uAmb:interieur.u.uAmb,uJourC:interieur.u.uJourC,uCielC:interieur.u.uCielC,uMoiH:H.moi},vertexShader:'varying vec3 n9,v9,w9;void main(){vec4 q=modelMatrix*vec4(position,1.);n9=normalize(mat3(modelMatrix)*normal);v9=cameraPosition-q.xyz;w9=q.xyz;gl_Position=projectionMatrix*viewMatrix*q;}',
  fragmentShader:voit+`varying vec3 n9,v9,w9;uniform vec3 uAmb,uJourC,uCielC;void main(){float L=length(v9);vec3 V9=v9/L,N=normalize(n9);if(dot(N,V9)<0.)N=-N;float nv=dot(N,V9),f=pow(1.-nv,2.6);vec3 r=reflect(-V9,N);float a=smoothstep(.16,.10,abs(r.y-.42))*smoothstep(.34,.26,abs(atan(r.x,r.z)-1.9)),b=pow(max(0.,dot(r,normalize(vec3(-.35,.72,.60)))),70.);
   vec3 c=vec3(.62,.80,.76)*uAmb*(f*.62+.020)+uCielC*a*.20+vec3(1.,.80,.52)*b*.50;c*=smoothstep(.8,1.8,L)*voit9(w9);if(max(c.r,max(c.g,c.b))<.004)discard;gl_FragColor=vec4(linearToOutputTexel(vec4(c,1.)).rgb*.72,1.);}`}):null
 H.souffle=(r,L,poudre)=>{if(!layered)return;const P=[],S=[],Q=dice(91);for(const [x,y,z,n,h,t] of L)for(let i=0;i<n;i++){P.push(r.x+x,y,r.z+z);S.push(Q(),h,t,Q())}for(let i=0;i<poudre.n;i++){const [x,y,z,w,q,d]=poudre.boite;P.push(r.x+x+Q(-w,w),y+Q(-q,q),r.z+z+Q(-d,d));S.push(Q(),2,Q(.5,1),Q())}
  const G=new T.BufferGeometry();G.setAttribute('position',new T.Float32BufferAttribute(P,3));G.setAttribute('sort',new T.Float32BufferAttribute(S,4));const m=new T.ShaderMaterial({transparent:true,depthWrite:false,fog:false,blending:T.CustomBlending,blendEquation:T.AddEquation,blendSrc:T.OneFactor,blendDst:T.OneMinusSrcAlphaFactor,uniforms:{uTemps:airs.uTime,uVoile:ciel.commun.uVoile,uAmb:interieur.u.uAmb,uJourC:interieur.u.uJourC},
   vertexShader:`attribute vec4 sort;uniform float uTemps;varying float a9,k9,g9;void main(){vec3 p=position;float t=sort.z,v,s;k9=sort.y;g9=sort.x;
    if(k9<.5){v=fract(uTemps/(3.6+2.*sort.w)+sort.x);p+=vec3(.05*sin(v*5.+sort.x*20.)*v+.05*(sort.w-.5),v*(.55+.35*t),.05*cos(v*4.+sort.w*17.)*v+.05*(sort.x-.5));s=(.10+.30*v)*t;a9=smoothstep(0.,.22,v)*pow(1.-v,1.3)*.15;} // vapeur
    else if(k9<1.5){v=fract(uTemps/1.7+sort.x);float c=max(0.,v-.42)/.58;p.y-=c*c*t;s=mix(.012,.017,min(1.,v/.42))*(1.-.2*step(.42,v));a9=step(v,.985);} // la goutte enfle, se détache, tombe
    else{v=uTemps*.05*t;p+=vec3(.35*sin(v*2.1+sort.x*40.),.25*sin(v*1.7+sort.w*31.),.35*cos(v*1.3+sort.x*23.));s=.0085*(.6+.8*sort.w);a9=(.45+.55*sin(uTemps*(.6+t)+sort.x*50.))*.85;}
    vec4 q=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*q;a9*=smoothstep(.7,1.9,-q.z);gl_PointSize=min(180.,s*projectionMatrix[1][1]*__H__/max(.4,-q.z));}`.replace('__H__','uHaut'),
   fragmentShader:`uniform sampler2D uVoile;uniform vec3 uAmb,uJourC;uniform float uTemps;varying float a9,k9,g9;void main(){vec2 q=gl_PointCoord*2.-1.;float d=dot(q,q);if(d>1.)discard;vec4 c;
    if(k9<.5){vec2 e=gl_PointCoord*.62+vec2(g9*7.,g9*3.-uTemps*.05);float n=texture2D(uVoile,e+.10*(texture2D(uVoile,e*1.7).rg-.5)).r,a=a9*pow(1.-d,2.4)*smoothstep(.40,.78,n+.06*(1.-d))*1.6;c=vec4(vec3(.92,.94,.90)*uAmb*1.9*a,a);}
    else if(k9<1.5){float h=sqrt(1.-d);c=vec4(mix(vec3(.10,.50,.30),vec3(.78,1.,.88),pow(max(0.,dot(vec3(q.x,-q.y,h),vec3(-.4,.6,.69))),6.))*a9,a9);}
    else{float a=(1.-d)*(1.-d)*a9;c=vec4(uJourC*a*.55,a*.25);}if(c.a+c.r<.004)discard;gl_FragColor=vec4(linearToOutputTexel(vec4(c.rgb,1.)).rgb,c.a);}`})
  m.vertexShader='uniform float uHaut;'+m.vertexShader;m.uniforms.uHaut={value:820};G.boundingSphere=new T.Sphere(V(r.x,1.5,r.z),7);const p=new T.Points(G,m);p.renderOrder=6;p.userData.scenery=true;p.onBeforeRender=(R9,s9,c9)=>{const v=R9.getRenderTarget();m.uniforms.uHaut.value=(v?v.height:R9.domElement.height)*.5;m.uniformsNeedUpdate=true};town.add(p);return p}
 H.lueur=(r,x,y,w,h)=>{if(!layered)return;const d=V(...r.rai).normalize(),P=[],U=[],I=[],n=6,X0=r.w/2-.02;for(let j=0;j<=n;j++)for(let i=0;i<=n;i++){const u=i/n,v=j/n,z=(u-.5)*w,Y=y+(v-.5)*h,t=Y/-d.y;P.push(r.x+X0+d.x*t,.013,r.z+x+z+d.z*t);U.push(...uv11('vitrail',.012+.976*u,.012+.976*v))}for(let j=0;j<n;j++)for(let i=0;i<n;i++){const a=j*(n+1)+i,b=a+n+1;I.push(a,a+1,b+1,a,b+1,b,a,b+1,a+1,a,b,b+1)}
  const G=new T.BufferGeometry();G.setAttribute('position',new T.Float32BufferAttribute(P,3));G.setAttribute('uv',new T.Float32BufferAttribute(U,2));G.setIndex(I);const m=new T.Mesh(G,new T.ShaderMaterial({transparent:true,depthWrite:false,fog:false,blending:T.AdditiveBlending,uniforms:{carte:H.reglages.uTableaux,pret:H.reglages.uPretes,uJourC:interieur.u.uJourC},vertexShader:'varying vec2 q;void main(){q=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
   fragmentShader:'varying vec2 q;uniform sampler2D carte;uniform vec3 pret,uJourC;void main(){if(pret.x<.5)discard;vec3 c=vec3(0.);for(int i=0;i<6;i++){float a=float(i)*1.0472;c+=texture2D(carte,q+vec2(cos(a)*.0036,sin(a)*.0048),2.6).rgb;}c/=6.;float l=dot(c,vec3(.3,.6,.1));c=max(vec3(0.),mix(vec3(l),c,1.9))*uJourC;gl_FragColor=vec4(linearToOutputTexel(vec4(c*.34,1.)).rgb*.70,1.);}'}));m.renderOrder=3;m.userData.scenery=true;m.userData.sand=true;town.add(m)}
 H.dehors=(M,r)=>{const W=r.w/2+.28,D=r.d/2+.28,y=-.335,q=dice(57);M.color(0xb39c78);for(const [x0,z0,x1,z1] of [[-W-1.95,-D-1.95,W+1.95,-D-.75],[-W-1.95,D+.75,W+1.95,D+1.95],[-W-1.95,-D-.75,-W-.75,D+.75],[W+.75,-D-.75,W+1.95,D+.75],[-1.1,-D-.75,1.1,-D]])facette9(M,[[x0,y,z0],[x1,y,z0],[x1,y,z1],[x0,y,z1]],[0,1,0],[[x0,z0],[x1,z0],[x1,z1],[x0,z1]],g9.pierre,.66)
  const lit=(x,z,w,d,k)=>{M.box(x,y+.05,z,w,.12,d,0x4a3324,g9.velours);for(const [X,Z,a,b] of [[x,z-d/2,w+.06,.05],[x,z+d/2,w+.06,.05],[x-w/2,z,.05,d+.06],[x+w/2,z,.05,d+.06]])M.box(X,y+.08,Z,a,.20,b,0x7a5a3a,g9.bois);const e=z<-D?.42:.62,nx=max(1,Math.round(w/e)),nz=max(1,Math.round(d/e));for(let i=0;i<nx;i++)for(let j=0;j<nz;j++){const X=x-w/2+w*(i+.5)/nx+q(-.05,.05),Z=z-d/2+d*(j+.5)/nz+q(-.05,.05),n=4;for(let t=0;t<n;t++){const a=t*tau/n+q(1),v=[sin(a)*.55,.83,cos(a)*.55];feuillette(M,[X,y+.10,Z],v,[-v[0],.5,-v[2]],k===0?.30:.27,k===1?.060:.040,[0x7f9a68,0x86ac8c,0x5f8f48,0x8fa85a][k])}if(k===0)for(let t=0;t<2;t++)M.lathe(X+q(-.09,.09),y+.24,Z+q(-.09,.09),[[.006,0],[.030,.08],[0,.20]],0x7a5cc4,g9.velours,4);if(k>1)M.ball(X+q(-.05,.05),y+.31+q(.04),Z+q(-.05,.05),.040,.020,.040,k===2?0xf6f0e0:0xf0c23a,g9.velours,5)}}
  for(const s of [-1,1]){lit(s*(W/2+.55),-D-.42,W-1.15,.62,s>0?0:1);lit(s*(W/2+.1),D+.42,W-.3,.62,s>0?2:0);lit(s*(W+.42),-D/2,.62,D-.2,s>0?3:0);lit(s*(W+.42),D/2,.62,D-.2,s>0?1:2)}
  M.box(0,y+.10,-D-.30,1.7,.18,.56,0xb9a88c,g9.pierre)}
 H.heure={value:new T.Vector2(.3,0)}
 H.lointain=r=>{if(!layered)return;const m=new T.Mesh(new T.SphereGeometry(26,28,18),new T.ShaderMaterial({side:T.BackSide,depthWrite:false,fog:false,uniforms:{uVoile:ciel.commun.uVoile,uTemps:airs.uTime,uHeure:H.heure},vertexShader:'varying vec3 q;void main(){q=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
   fragmentShader:`varying vec3 q;uniform sampler2D uVoile;uniform float uTemps;uniform vec2 uHeure;float h1(float x){return fract(sin(x*127.1)*43758.5453);}
    void main(){vec3 d=normalize(q);float a=atan(d.x,d.z)/6.2832+.5,e=d.y,soir=uHeure.x,nuit=uHeure.y,n=texture2D(uVoile,vec2(a*3.,e*1.6)+vec2(uTemps*.002,0.)).r;
     vec3 haut=mix(mix(vec3(.115,.255,.40),vec3(.085,.10,.20),soir),vec3(.012,.020,.055),nuit),bas=mix(mix(vec3(.46,.52,.47),vec3(.56,.27,.12),soir),vec3(.050,.066,.13),nuit),c=mix(bas,haut,smoothstep(-.10,.62,e+.10*(n-.5)));c+=bas*.35*smoothstep(.50,.75,n)*smoothstep(.5,.05,abs(e-.16));
     vec2 G=vec2(a*300.,e*52.),j=floor(G);float g=fract(sin(dot(j,vec2(12.99,78.2)))*43758.5);c+=vec3(.9,.92,1.)*step(.955,g)*smoothstep(.10,.02,length((fract(G)-.3-.4*fract(g*vec2(91.,57.)))*vec2(1.,1.)))*nuit*(.25+.6*fract(g*37.))*smoothstep(.08,.30,e);
     // Trois rangées de maisons : murs crépis et colombages, pignons de tuile ou d'ardoise, cheminées, quelques clochers. Les fenêtres s'allument avec le soir.
     vec3 jour=mix(mix(vec3(.62),vec3(.60,.36,.22),soir),vec3(.050,.060,.105),nuit);
     for(int k=0;k<3;k++){float K=float(k),N=k==0?58.:k==1?43.:31.,x=a*N+K*17.3,i=floor(x),f=fract(x)-.5,s=i+K*31.,A=h1(s),B=h1(s*3.1),D=h1(s*5.7),T=step(.90,h1(s*9.1));
      float l=mix(.38+.11*A,.17,T),h=mix(.62+.62*B,1.75,T),p=mix(.52+.42*D,1.25,T),U=k==0?.040:k==1?.054:.074,E=(e+.012+.026*K)/U,m=.0016/U,w=abs(f)/l;
      float mur=smoothstep(.88+.02,.88-.02,w)*step(E,h),toit=smoothstep(m,-m,E-h-p*(1.-w))*step(h-.06,E)*step(w,1.),che=step(abs(f-l*(D>.5?.45:-.45)),.028)*step(E,h+p*.95)*step(h,E)*(1.-T);
      vec3 M=mix(vec3(.80,.70,.52),B<.5?vec3(.74,.56,.40):vec3(.70,.72,.66),step(.55,A)),V=vec3(f/l,E/h,0.);float bois=max(step(abs(abs(V.x)-.84),.045),max(step(abs(V.x),.035),step(abs(V.y-.52),.050)));bois=max(bois,step(abs(abs(V.x)-.42-.42*(V.y-.52)/.48),.040)*step(.52,V.y));M=mix(M,vec3(.20,.13,.09),bois*.85*(1.-T));
      vec2 F=vec2(abs(abs(V.x)-.42)/.13,abs(fract(V.y*2.+.02)-.52)/.20);float fen=step(max(F.x,F.y),1.)*step(.12,V.y),al=step(.52,h1(s*7.3+floor(V.y*2.)*3.+sign(V.x)));M=mix(M,vec3(.10,.12,.15),fen);
      vec3 C=mix(M,(D<.6?vec3(.52,.24,.15):vec3(.27,.31,.38))*(.82+.36*step(.5,fract(E*9.)))*(.8+.4*h1(s*2.3)),toit*(1.-mur*step(E,h-.06)));C=mix(C,vec3(.42,.26,.20),che*(1.-toit));
      C=mix(C*jour,mix(bas,haut,.35),.50-.17*K)+vec3(1.,.47,.10)*fen*mur*al*max(soir*.42,nuit*.80)*(.45+.2*K);c=mix(c,C,max(max(mur,toit),che)*step(-.30,E));}
     // Une haie ferme le pré, devant les maisons.
     float y9=a*170.,b9=abs(sin(y9))*.55+abs(sin(y9*2.37+1.))*.45,H9=-.046+.016*b9+.010*texture2D(uVoile,vec2(a*21.,.4)).r;c=mix(c,mix(mix(vec3(.050,.085,.032),vec3(.062,.058,.028),soir),vec3(.008,.014,.018),nuit)*(.65+1.1*smoothstep(H9-.030,H9,e))*(.7+.6*texture2D(uVoile,vec2(a*60.,e*9.)).g),smoothstep(H9+.0016,H9-.0016,e));gl_FragColor=vec4(linearToOutputTexel(vec4(c*.86,1.)).rgb,1.);}`}));m.position.set(r.x,1.2,r.z);m.renderOrder=3;m.frustumCulled=false;m.userData.scenery=true;m.userData.sand=true;town.add(m)
  const g=new T.Mesh(new T.PlaneGeometry(52,52).rotateX(-PI/2),new T.ShaderMaterial({fog:false,uniforms:{uVoile:ciel.commun.uVoile,uHeure:H.heure,uCote:{value:new T.Vector2(r.w/2+2.23,r.d/2+2.23)}},vertexShader:'varying vec2 p;void main(){p=position.xz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
   fragmentShader:`varying vec2 p;uniform sampler2D uVoile;uniform vec2 uHeure,uCote;void main(){float n=texture2D(uVoile,p*.045).r,m=texture2D(uVoile,p*.42+.3).g,b=texture2D(uVoile,p*vec2(2.1,1.3)).r;vec3 c=mix(vec3(.060,.118,.030),vec3(.150,.205,.058),n)*(.70+.40*m+.34*b);
    vec2 g=p/.58,i=floor(g),f=fract(g)-.5;float h=fract(sin(dot(i,vec2(127.1,311.7)))*43758.5),k=length(f-(vec2(h,fract(h*57.))-.5)*.62),t=step(.70,fract(h*13.+n));c=mix(c,h<.55?vec3(.74,.73,.66):h<.80?vec3(.78,.56,.10):vec3(.44,.30,.66),t*smoothstep(.075,.055,k));c=mix(c,vec3(.62,.44,.08),t*step(h,.55)*smoothstep(.030,.020,k));
    vec2 q=vec2(p.x+.10*sin(p.y*1.7),fract(p.y/.92)-.5);float e=length(q*vec2(1.5,1.85)+.05*(b-.5));c=mix(c,vec3(.34,.31,.25)*(.75+.5*m),smoothstep(.70,.63,e)*step(p.y,-uCote.y+.30));
    vec2 d=max(abs(p)-uCote,0.);c*=.62+.38*smoothstep(0.,1.6,length(d));c*=mix(mix(vec3(1.),vec3(1.02,.70,.46),uHeure.x),vec3(.085,.115,.20),uHeure.y);c=mix(c,vec3(.10,.125,.060)*mix(1.,.12,uHeure.y),smoothstep(15.,25.,length(p))*.55);gl_FragColor=vec4(linearToOutputTexel(vec4(c,1.)).rgb,1.);}`}));g.position.set(r.x,-.36,r.z);g.renderOrder=2;g.userData.scenery=true;g.userData.sand=true;town.add(g)}
 H.plafond=r=>{const W=r.w/2,D=r.d/2,y=haut11,g=group(town,r.x,0,r.z),M=metier();dessous9(M,[[-W-.2,y,-D-.2],[W+.2,y,-D-.2],[W+.2,y,D+.2],[-W-.2,y,D+.2]],g9.ciel,0x24386e);for(let i=0;i<=9;i++)M.box(mix(-W+.1,W-.1,i/9),y-.10,0,.13,.17,2*D,0x5a3a26,g9.bois,{skip:'t'});M.box(0,y-.28,0,2*W,.24,.26,0x4a2e1e,g9.bois);pose(M,g,{cast:false});g.children[0].userData.sand=true;g.userData={plan:[0,-1,0,-(y-.05)],q:r.k};(r.hauts??=[]).push(g)
  const P=metier(),z=.10,yp=4.36;craft.pose(P,'poutre',r.x,0,r.z,0,()=>{bloc(P,0,yp,z,2*W,.21,.19,0x5a3626,g9.bois);for(const s of [-1,1]){P.strand(courbe29([[s*(W-.30),yp-.62,z],[s*(W-.34),yp-.48,z],[s*(W-.48),yp-.26,z],[s*(W-.74),yp-.10,z]],3),u=>.075-.020*u,0x5a3626,g9.bois,8);P.ball(s*(W-.300),yp-.64,z,.085,.085,.085,0x5a3626,g9.bois,10)}for(const x of [.61,1.49]){P.lathe(x,yp-.10,z,[[.030,-.020],[.052,-.008],[.052,.0]],fer,g9.metal,10);ring3(P,x,yp-.150,z,.030,.008,fer,g9.metal,10,{rx:PI/2})}});pose(P,town,{cast:false})}
 H.feu=[-3.2,2.48]
 H.batir=r=>{
  r.herbo=true;const W=r.w/2,D=r.d/2,verres=[],avecVerre=(M,parent)=>{const G=M.vitre;if(G?.n&&layered){const m=G.build(parent,{cast:false,receive:false,material:H.glace()});m.renderOrder=5}}
  const atelier=()=>{const M=metier();M.vitre=metier();return M}
  works.push(()=>{const F=new Parement();F.at(r.x,0,r.z,0,()=>F.face([[-W-.02,0,-D-.02],[W+.02,0,-D-.02],[W+.02,0,D+.02],[-W-.02,0,D+.02]],[0,1,0],0));F.build(town);const M=metier();M.at(r.x,0,r.z,0,()=>{bloc(M,0,-.172,0,2*W+.56,.33,2*D+.56,0xa99a86,g9.pierre,{skip:'u'});H.dehors(M,r)});const m=pose(M,town,{cast:false});m.userData.sand=true})
  for(const [name,nx,nz,ry,len] of [['nord',0,1,0,r.w],['sud',0,-1,PI,r.w],['ouest',-1,0,-PI/2,r.d],['est',1,0,PI/2,r.d]])works.push(()=>{
   const M=new Mason(),O=atelier(),la=[r.x+nx*W,0,r.z+nz*D,ry];M.at(...la,()=>{parois(M,r,len,name==='sud');paroisHautes(M,r,len)});O.at(...la,()=>H.murs[name](O,len,r));const m=M.build(town,{cast:false});m.userData.face=[nx,nz];r.walls.push(m);pose(O,m,{cast:false});avecVerre(O,m);if(name==='sud')battantDeSalle(r,m,r)})
  works.push(()=>{const M=atelier();M.at(r.x,0,r.z,0,()=>H.meubler(M,r));pose(M,town);avecVerre(M,town)})
  H.pendre(r)
  works.push(()=>{if(R.software)return;const [x,z]=H.feu,F=new Parement(),M=new Mason();F.at(r.x+x,.175,r.z+z,0,()=>M.at(r.x+x,.175,r.z+z,0,()=>lit9(F,M,.46)));F.build(town);M.build(town,{cast:false});flammes9(town,r.x+x,.20,r.z+z,.42,2.3);H.plafond(r);H.lointain(r);rayons9(r);H.lueur(r,0,2.34,1.40,2.04);H.souffle(r,[[x+1.02,1.05,z+.12,7,0,.8],[x,2.05,z+.19,4,0,.7],[-3.96,.50,1.48,9,0,1],[x+1.213,.49,z-.41,3,0,.35],[x+1.208,.525,z-.408,1,1,.085]],{n:110,boite:[2.2,1.5,-.6,2.1,1.2,1.3]})})
 }
 H.pendre=r=>works.push(()=>{const g=group(town,r.x+1.05,4.21,r.z+.10),M=metier();M.at(0,-1.02,0,0,()=>{for(const p of H.crocodile(M))chaine(M,p,[p[0]*.97,1.0,0]);M.at(-.455,-.50,-.36,.35,()=>{avis(M,0,0,0,-.006,.17,.10);M.box(0,0,0,.176,.106,.006,0xe8d6ae,g9.mat,{skip:'f'});M.strand([[0,.05,0],[-.01,.12,.02]],()=>.003,0xc9a56b,g9.etoffe,3)},{rz:.10})});pose(M,g);H.croco=g})
 const frange=(M,X,Z,w,d,c)=>{M.color(c);const n=Math.round(d/.052);for(const s of [-1,1])for(let i=0;i<n;i++){const z=Z-d/2+d*(i+.5)/n,e=.006*sin(i*7);facette9(M,[[X+s*w/2,.010,z-.017],[X+s*w/2,.010,z+.017],[X+s*(w/2+.075),.004,z+.014+e],[X+s*(w/2+.075),.004,z-.014+e]],[0,1,0],[[0,0],[0,.03],[.07,.03],[.07,0]],g9.etoffe)}}
 H.meubler=(M,r)=>{const [x,z]=H.feu,P=(n,x,z,ry,f)=>craft.pose(M,n,x,0,z,ry,()=>f(M)),O=(n,f)=>craft.pose(M,n,0,0,0,0,f)
  P('four et alambic',x,z+.22,0,M=>{H.fourneau(M);H.alambic(M)});P('comptoir',1.2,1.30,0,H.comptoir);{const y=1.080;O('balance',()=>H.balance(M,.05,y,1.28,1.22,.12,.09));O('mortier',()=>H.mortier(M,.62,y,1.18,1.05));O('grimoire',()=>H.grimoire(M,1.35,y,1.24));for(let i=0;i<4;i++)O('bocal '+i,()=>H.bocal(M,1.98+i*.245,y,1.30,1,i));O('rainette',()=>H.rainette(M,-.52,y,1.24,.92));O('chandelier',()=>H.chandelier(M,3.00,y,1.42));O('sonnette',()=>H.sonnette(M,.98,y,1.06))}
  P('établi',4.23,-2.42,PI/2,H.etabli);P('serre',4.27,0,PI/2,H.serre);P('banc',-4.36,-2.32,-PI/2,H.banc);P('guéridon',-3.45,-2.22,.4,H.gueridon);P('chaudron',-3.96,1.48,PI/2,H.chaudron);for(const q of [-1,1])O('laurier '+q,()=>H.laurier(M,q*1.35,-3.52))
  O('tapis à la sauge',()=>{const w=2.90,d=1.93,X=.75,Z=-1.52;M.box(X,.007,Z,w,.014,d,0x5a1a22,g9.etoffe,{skip:'u'});image(M,'tapis',[[X-w/2,.0150,Z-d/2],[X+w/2,.0150,Z-d/2],[X+w/2,.0150,Z+d/2],[X-w/2,.0150,Z+d/2]],[0,1,0],3);frange(M,X,Z,w,d,0xe8d8b0)})
  P('tapis de laine',-3.52,-2.27,PI/2,M=>{const w=1.90,d=1.30,T9=[[0,0x7a2a30,0],[.05,0xe0b45a,0],[.065,0x7a2a30,0],[.20,0xe0b45a,0],[.215,0x2f5a4c,0]];M.box(0,.007,0,w,.014,d,0x7a2a30,g9.etoffe,{skip:'u'});T9.forEach(([e,c],i)=>bande19(M,-w/2+e,w/2-e,-d/2+e,d/2-e,.0148+i*.0012,c,0));for(const s of [-1,1])bande19(M,-w/2+.08,w/2-.08,s*(d/2-.132)-.050,s*(d/2-.132)+.050,.0215,0xe0b45a,orn9.feuilles);for(let i=0;i<5;i++)for(let j=0;j<3;j++)losange29(M,(i-2)*.30,(j-1)*.26,.055,.075,.0222,(i+j)%2?0xe0b45a:0xc9707c);frange(M,0,0,w,d,0xe8d8b0)})
 }
 H.ballon=(M,x,y,z,s,c)=>H.profil(M,x,y,z,[[.045,0],[.095,.012],[.124,.070],[.118,.130],[.080,.182],[.036,.212],[.027,.245],[.027,.290],[.036,.300]].map(p=>p.map(q=>q*s)),c,H.fiole,14)
}
//@@ gourmandise.js
'use strict'
const foods={
 miche:{name:'Miche de campagne',price:3,at:'pain',pep:1.08,last:50,word:'La croûte chante.',make:M=>craft.loaf(M,0,-.08,0,.3,1.05)},
 bretzel:{name:'Bretzel au sel',price:3,at:'pain',pep:1.08,last:45,word:'Noué trois fois, avalé en trois.',make:M=>craft.pretzel(M,0,0,0,1.25,{ry:.2})},
 brioche:{name:'Brioche à tête',price:4,at:'pain',pep:1.1,last:50,word:'Encore tiède au milieu.',make:M=>craft.brioche(M,0,-.09,0,1.35)},
 tourte:{name:'Tourte aux poireaux',price:6,at:'pain',pep:1.12,last:70,word:'De quoi faire le tour des remparts.',make:M=>craft.pie(M,0,-.04,0,.15,0xd9a45a,0xe9c27a,true)},
 tarte:{name:'Tarte aux pommes',price:5,at:'pain',pep:1.1,last:60,word:'Les pommes viennent de chez Colas.',make:M=>craft.pie(M,0,-.03,0,.15,0xc98a48,0xe9b04a,false)},
 epices:{name:'Pain d\u2019épices',price:4,at:'pain',pep:1.1,last:55,word:'Le miel d\u2019abord, le poivre après.',make:M=>{M.box(0,0,0,.24,.09,.15,0x8a4a26,12,{soft:.5});for(let i=0;i<3;i++)M.sheet([[-.07+i*.07,.05,-.03],[-.045+i*.07,.05,0],[-.07+i*.07,.05,.03],[-.095+i*.07,.05,0]],0xfff0d2,0)}},
 tisane:{name:'Tisane de tilleul',price:3,at:'simples',pep:1.08,last:60,drink:0xd9b84a,word:'Le calme, avec un peu de fumée dessus.',make:M=>craft.cup(M,0xf6ead0,0xd9b84a)},
 sureau:{name:'Sirop de sureau',price:4,at:'simples',pep:1.1,last:60,drink:0x7a2a6a,word:'Violet jusqu\u2019aux gantelets.',make:M=>craft.cup(M,0x9fd0c0,0x7a2a6a)},
 coing:{name:'Pâte de coing',price:4,at:'simples',pep:1.1,last:55,word:'Un cube de soleil.',make:M=>{for(const [x,y,z,t] of [[-.05,-.02,0,.2],[.06,-.02,.03,.9],[.0,.07,0,.5]])M.box(x,y,z,.09,.09,.09,0xe8862c,12,{ry:t,soft:.6})}},
 dragees:{name:'Dragées à l\u2019anis',price:3,at:'simples',pep:1.08,last:45,word:'Croque lentement : elles se vengent.',make:M=>{for(let i=0;i<9;i++)M.ball(.055*sin(i*2.4)*(1-i*.05),-.02+.018*(i>>2),.055*cos(i*2.4)*(1-i*.05),.032,.024,.024,[0xf6d0dc,0xf8f4ea,0xc4dcee][i%3],0,7,{ry:i})}},
 reglisse:{name:'Bâton de réglisse',price:2,at:'simples',pep:1.08,last:40,word:'Parfait pour réfléchir.',make:M=>{for(let i=0;i<3;i++)M.cyl(-.03+i*.03,.02,0,.014,.014,.3,0x3a2420,3,6,{rz:.12*(i-1)});M.lathe(0,0,0,[[.05,-.02],[.056,0],[.05,.02]],0xc52323,9,8)}},
 nougat:{name:'Nougat aux amandes',price:5,at:'simples',pep:1.12,last:65,word:'Il tient au corps, et aux dents.',make:M=>{M.box(0,0,0,.2,.08,.12,0xf6ecd4,12,{soft:.5});for(let i=0;i<8;i++)M.ball(-.08+i*.023,.03*(i%2?1:-.4),i%2?-.061:.061,.016,.012,.01,0xa9682c,0,5)}},
 pomme:{name:'Pomme rouge',price:1,at:'colas',pep:1.06,last:35,word:'Bien plus douce que le rival.',make:M=>craft.fruit(M,0,0,0,.1,0xc9342c,{n:10})},
 tomme:{name:'Part de tomme',price:3,at:'thibaud',pep:1.08,last:50,word:'Trois ans de cave, trois bouchées.',make:M=>craft.wheel(M,0,-.05,0,.17,.1,0xd99a3a,0xf6d778,{cut:tau*.8,turn:.4,holes:true})},
 sardine:{name:'Sardine grillée',price:2,at:'rozenn',pep:1.08,last:45,word:'La mer, avec un peu de braise.',make:M=>{craft.fish(M,0,0,0,.2,.32,0x6a7884,{h:.2});for(let i=0;i<3;i++)M.box(-.06+i*.06,.035,0,.012,.02,.05,0x2a2220,0)}},
 datte:{name:'Dattes au miel',price:3,at:'safiya',pep:1.1,last:50,word:'Tout le soleil d\u2019une autre mer.',make:M=>{for(let i=0;i<5;i++)M.ball(.06*sin(i*1.3),.0+.03*(i%2),.06*cos(i*1.3),.05,.03,.03,0x6a3420,0,8,{ry:i*1.3,shade:.2});M.lathe(0,-.05,0,[[.06,0],[.12,.03],[.125,.05]],0xd9b795,0,12)}}}
Object.assign(craft,{
 pie(M,x,y,z,r,crust,fill,lid){M.lathe(x,y,z,[[r*.72,0],[r,r*.34],[r*1.06,r*.42],[r*.95,r*.44],[r*.9,r*.34]],crust,12,14);if(lid){M.lathe(x,y+r*.34,z,[[r*.96,0],[r*.6,r*.2],[0,r*.26]],fill,12,14);for(let i=0;i<4;i++)M.box(x+sin(i*PI/2+.4)*r*.42,y+r*.53,z+cos(i*PI/2+.4)*r*.42,r*.06,r*.05,r*.34,0x7a4a26,0,{ry:i*PI/2+.4})}else{M.disc(x,y+r*.36,z,r*.92,fill,12,14);for(let k=0;k<2;k++)for(let i=0;i<9-k*4;i++){const a=i*tau/(9-k*4)+k,q=r*(.66-k*.38);M.ball(x+sin(a)*q,y+r*.38,z+cos(a)*q,r*.2,r*.05,r*.11,i%2?0xf2cf7a:0xe0a040,0,6,{ry:a})}}},
 cup(M,c,liquid){M.lathe(0,-.09,0,[[.05,0],[.065,.01],[.085,.09],[.09,.15],[.078,.15],[.072,.12]],c,0,14);M.disc(0,.035,0,.074,liquid,0,12);const p=[];for(let i=0;i<=6;i++){const a=PI*i/6;p.push([.085+.045*sin(a),.03-.05*(1-cos(a)),0])}M.strand(p,()=>.011,c,0,5)},
 herbs(M,x,y,z,s,c,c2){M.cyl(x,y+.16*s,z,.006,.006,.3*s,hemp,9,3);M.lathe(x,y,z,[[.0,-.42*s],[.09*s,-.34*s],[.11*s,-.2*s],[.05*s,-.04*s],[.022*s,.02*s],[.035*s,.08*s]],c,6,8,{sway:.006});for(let i=0;i<7;i++){const a=i*2.4;M.ball(x+sin(a)*.075*s,y-.3*s-.03*(i%3)*s,z+cos(a)*.075*s,.026*s,.03*s,.026*s,c2,0,5,{sway:.006})}},
 albarello(M,x,y,z,s,band,body=0xf6efe0){M.lathe(x,y,z,[[.06*s,0],[.075*s,.02*s],[.062*s,.1*s],[.075*s,.19*s],[.055*s,.215*s],[.066*s,.24*s],[.04*s,.262*s],[.012*s,.27*s],[.018*s,.295*s],[0,.305*s]],body,0,9);M.lathe(x,y,z,[[.0655*s,.075*s],[.0635*s,.1*s],[.0655*s,.128*s]],band,0,9)},
 flask(M,x,y,z,s,c,glow=-.18){M.lathe(x,y,z,[[.05*s,0],[.085*s,.03*s],[.08*s,.1*s],[.03*s,.15*s],[.026*s,.21*s],[.036*s,.22*s]],c,0,9,{glow});M.cyl(x,y+.235*s,z,.026*s,.022*s,.04*s,0xb98a58,3,6)}
})
const openings=typeof portes!=='undefined'
const bakery=salle('boulangerie',{name:'Le Pain Doré',x:-150,z:160,w:9.8,d:7.8,h:3.5,floor:0xb5895c,wall:0xf8e8c8,wood:0x9a6a44,porte:{w:1.24,h:2.4,arc:true,c:0x6d4b8a},zoom:7.6,lights:[[-2.9,1.35,1.9,14,true],[1.6,2.6,-.3,15]]},(M,r)=>{
 const g=dice(301)
 craft.pose(M,'four',-2.9,0,3.15,0,()=>{M.box(0,.48,0,3,.96,1.5,0xc4ae90,2,{fade:.7});M.box(0,.98,-.06,3.15,.12,1.7,0xa99078,10);M.ball(0,1.02,.1,1.42,1.28,.95,0xb5684a,7,18,{cap:PI*.52,shade:.15});M.box(0,1.5,-.5,1.75,1.1,.5,0xb5684a,7);M.box(0,2.1,-.5,1.95,.14,.62,0xd9c3a2,2)
  for(let i=0;i<9;i++){const a=-PI/2+PI*(i+.5)/9;M.box(sin(a)*.56,1.22+cos(a)*.52,-.77,.24,.2,.14,i%2?0xd9b48a:0xc98a64,2,{rz:-a})}for(const s of [-1,1])M.box(s*.56,1.13,-.77,.2,.26,.14,0xd9b48a,2)
  const arch=[[.46,1.04,-.765],[-.46,1.04,-.765]];for(let i=0;i<=8;i++){const a=-PI/2+PI*i/8;arch.push([sin(a)*.46,1.22+cos(a)*.42,-.765])}M.sheet(arch,0x1c1214,0,{single:true});M.ball(0,1.08,-.72,.36,.09,.06,0xff7a24,0,10,{glow:-1.5});for(let i=0;i<7;i++)M.ball(-.3+i*.1,1.09+.03*(i%2),-.78,.05,.045,.04,i%2?0xffb43a:0xff6a1c,0,6,{glow:-1.6})
  M.box(0,.42,-.76,1.5,.6,.04,0x3a2a28,0);for(let k=0;k<3;k++)for(let i=0;i<6-k;i++)M.cyl(-.56+i*.22+k*.11,.22+k*.19,-.72,.095,.095,.22,i%2?0xb08c68:0x94725a,grain.ecorce,7,{rx:PI/2});M.lathe(.2,2.1,.15,[[.5,0],[.42,.5],[.36,1.5]],0xc4ae90,2,10)
  M.at(1.72,0,-.55,0,()=>{M.cyl(0,1.05,0,.022,.026,2.1,0xb98d5c,3,5);M.box(0,2.2,0,.34,.44,.03,0xcfa06a,3)},{rx:.12,rz:-.06});M.at(1.95,0,-.45,0,()=>{M.cyl(0,.95,0,.022,.026,1.9,0xb98d5c,3,5);M.box(0,2.02,0,.28,.4,.03,0xb98a58,3)},{rx:.14,rz:-.12});M.cyl(-1.7,.7,-.7,.014,.014,1.3,iron,0,5,{rx:.14})})
 M.box(2.3,.5,1.35,4.2,1,.66,0xa9713f,11,{fade:.7});M.box(2.3,1.04,1.32,4.4,.09,.92,0xe0b27a,3);for(let i=0;i<6;i++)M.box(.36+i*.77,.52,1.0,.08,.86,.06,oak,3);for(let i=0;i<5;i++)M.box(.74+i*.77,.55,1.01,.56,.6,.03,0xc98f56,11)
 M.at(.75,1.09,1.35,0,()=>{craft.basket(M,0,0,0,g,(x,y,z)=>{for(let i=0;i<6;i++){const a=i*1.05;craft.baguette(M,[x+.07*sin(a),y-.06,z+.07*cos(a)],[x+.17*sin(a),y+.5+.05*(i%2),z+.17*cos(a)])}})},{s:1.15})
 M.at(1.6,1.09,1.3,0,()=>{M.lathe(0,0,0,[[.13,0],[.04,.03],[.035,.16],[.27,.2],[.28,.22]],0xf6ead0,0,16);M.disc(0,.215,0,.26,0xfdf6e6,0,16);for(let i=0;i<6;i++)craft.brioche(M,.165*sin(i*1.05),.218,.165*cos(i*1.05),.92);craft.brioche(M,0,.345,0,.95)})
 craft.pie(M,2.35,1.09,1.2,.2,0xc98a48,0xe9b04a,false);craft.pie(M,2.8,1.09,1.42,.19,0xd9a45a,0xe9c27a,true);M.at(3.35,1.09,1.3,0,()=>{M.box(0,.02,0,.5,.03,.3,0x9a6a40,3);for(let i=0;i<5;i++)M.box(-.18+i*.09,.075,0,.075,.08,.24,0x8a4a26,12,{soft:.5})});craft.scales(M,4.1,1.09,1.4,.95,.2,.1)
 M.at(1.28,1.09,1.66,0,()=>{for(const s of [-1,1])M.cyl(s*.36,.34,0,.016,.02,.68,oak,3,5);M.cyl(0,.62,0,.014,.014,.8,oak,3,5,{rz:PI/2});for(let i=0;i<5;i++)craft.pretzel(M,-.28+i*.14,.5,0,.72,{ry:1.2})})
 for(const [y,n] of [[1.62,11],[2.12,12],[2.62,9]]){M.box(2.7,y,3.52,3.9,.06,.46,0xa9713f,3);for(const x of [.86,2.7,4.54])M.box(x,y-.14,3.62,.06,.26,.3,oak,3);const dore=[0xe2a55a,0xcf8a44,0xedb96c];for(let i=0;i<n;i++){const x=1+i*(3.4/(n-1));y>2.5?craft.pie(M,x,y+.03,3.46,.155,0xe0a85c,i%2?0xf0cc84:0xf0b04c,i%2):y>2?i%4===3?M.at(x,y+.03,3.46,PI/2,()=>{for(let k=0;k<3;k++)craft.baguette(M,[-.21,.04+.055*(k>1),-.045+.09*(k%2)+.045*(k>1)],[.21,.045+.055*(k>1),-.045+.09*(k%2)+.045*(k>1)],dore[k])}):craft.loaf(M,x,y+.055,3.46,PI/2+.08*sin(i*5),1.05,dore[i%3]):i%3===1?M.at(x,y+.03,3.46,0,()=>{craft.corbeille(M,0,0,0,.15,.1);for(let k=0;k<6;k++)M.ball(k<5?.075*sin(k*1.26):0,k<5?.1:.15,k<5?.075*cos(k*1.26):0,.055,.045,.055,dore[k%3],12,7,{shade:.25})}):craft.loaf(M,x,y+.055,3.46,PI/2+.1*sin(i*3),1.12,dore[(i*2)%3])}}
 M.at(.02,0,2.85,0,()=>{M.box(0,.62,0,1.3,.34,.68,0xb98a58,11,{taper:-.08});for(const s of [-1,1])M.box(s*.5,.26,0,.09,.52,.6,oak,3);M.box(0,.8,0,1.24,.03,.6,0xf2e8d2,12);for(const [x,q] of [[-.36,.17],[.02,.2],[.4,.16]])M.ball(x,.84,-.02,q,q*.7,q*.95,0xf4e6c4,0,10,{shade:.2});M.cyl(.1,.95,.24,.035,.035,.62,0xc99c68,3,8,{rz:PI/2-.1})})
 for(const [x,z,s] of [[-4.35,1.3,1],[-4.3,.62,.95],[-3.75,1.05,.9]])craft.sack(M,x,z,0xf0e6d2,s,0);craft.sack(M,-4.1,.95,0xe6dcc6,.85,.5);M.lathe(-3.2,.03,.8,[[.28,0],[.3,.1],[.28,.11]],0xc09058,3,16)
 M.at(-4.35,0,-1.0,PI/2,()=>{for(const s of [-1,1])for(const z of [-.26,.26])M.box(s*.62,1.0,z,.06,2,.06,oak,3);for(let k=0;k<4;k++){M.box(0,.36+k*.46,0,1.24,.035,.52,0xc09058,3);for(let i=0;i<4;i++)k%2?craft.loaf(M,-.45+i*.3,.38+k*.46,0,1.57,.78,i%2?0xd9a45a:0xc98a48):craft.brioche(M,-.45+i*.3,.38+k*.46,.0,.85)}})
 M.at(-1.55,0,-1.55,0,()=>{M.lathe(0,0,0,[[.3,0],[.12,.08],[.09,.64],[.24,.74]],oak,3,9);M.cyl(0,.77,0,.68,.68,.06,0xb98350,11,20);craft.cloth(M,(u,v)=>{const a=u*tau,k=v<.7?v/.7*.7:.7,d=v<.7?0:(v-.7)/.3*.2;return [sin(a)*(k+.012),.808-d,cos(a)*(k+.012+.02*sin(a*9)*d*5)]},{lanes:20,down:4,colors:[0xc9483a,0xfaf0dc],sway:()=>0});M.lathe(-.2,.81,.1,[[.1,0],[.17,.02],[.18,.035]],0xf6ead0,0,14);craft.loaf(M,-.2,.82,.1,.8,.62);M.lathe(.28,.81,-.14,[[.06,0],[.1,.08],[.07,.2],[.08,.25]],0x3f7f8f,0,11);M.at(.1,.9,.3,0,()=>craft.cup(M,0xf6ead0,0xd9b84a),{s:.8});candle(M,.02,.81,-.32)});stool(M,-2.45,-1.75);stool(M,-.72,-1.2)
 craft.basket(M,4.15,0,-2.5,g,(x,y,z)=>{for(let i=0;i<9;i++)craft.fruit(M,x+.13*sin(i*2.4),y+.04*(i%3),z+.13*cos(i*2.4),.07,i%3?0xc9342c:0x9fc04a)});craft.crate(M,4.3,-1.5,.6,0,.1);for(let i=0;i<6;i++){const x=4.12+(i%3)*.18,z=-1.6+floor(i/3)*.2;M.lathe(x,.6,z,[[.065,0],[.075,.03],[.075,.13],[.06,.15]],[0xb82a3a,0xe8862c,0x7a2a5a][i%3],0,9,{glow:-.06});M.lathe(x,.74,z,[[.078,0],[.07,.03],[0,.035]],0xf6ead0,9,9)}
 M.box(.3,3.38,0,9.6,.24,.28,oak,3);M.box(.3,3.38,-2.4,9.6,.24,.28,oak,3);for(let i=0;i<9;i++)craft.herbs(M,-3.9+i*.98,2.965,i%2?0:-2.4,.95,0xbd9648,0xd6b46a);M.cyl(1.6,3.05,-.3,.016,.016,.5,iron,0,5);M.lathe(1.6,2.62,-.3,[[.5,-.04],[.56,0],[.5,.04]],0x7a4a2c,3,18);for(let i=0;i<3;i++)M.box(1.6,2.62,-.3,1.04,.04,.04,oak,3,{ry:i*PI/3});for(let i=0;i<6;i++)candle(M,1.6+.53*sin(i*PI/3),2.65,-.3+.53*cos(i*PI/3))
},{est:(M,L)=>{const r=dice(303);craft.window(M,-.9,2.0,1.3,1.35,r,{lit:true,box:0xf6c244});craft.window(M,1.9,2.0,1.1,1.35,r,{lit:true})},
 ouest:(M,L)=>{const r=dice(304);craft.window(M,2.4,2.1,1.1,1.2,r,{lit:true});M.at(-2.2,2.3,-.08,0,()=>{M.box(0,0,0,1.1,.8,.05,0x2f3a34,0);M.box(0,0,.01,1.22,.92,.04,oak,3);for(let i=0;i<4;i++){M.box(-.12,.24-i*.16,-.035,.56,.03,.01,0xf0ead8);M.box(.38,.24-i*.16,-.035,.12,.05,.01,0xf0c04a)}})},
 sud:(M,L)=>{if(!openings)craft.door(M,0,1.5,2.35,0x6d4b8a,dice(305),{steps:0,arch:true});const r=dice(306);for(const s of [-1,1])craft.window(M,s*3.1,1.95,1.4,1.4,r,{lit:true,cols:3})}})
flame(bakery,-2.9,1.06,2.5,.5)
for(const [x,z,w,d] of [[-2.9,3.15,3.3,1.9],[2.3,1.35,4.5,1],[2.7,3.6,4,.6],[.02,2.85,1.4,.8],[-4.35,-1,.7,1.4]])wall(bakery.x+x,bakery.z+z,w,d,false);for(const [x,z,q] of [[-4.1,1,.62],[-1.55,-1.55,.72],[-2.45,-1.75,.22],[-.72,-1.2,.22],[4.15,-2.5,.35],[4.3,-1.5,.45]])post(bakery.x+x,bakery.z+z,q)

const herbalist=salle('apothicaire',{name:'À la Sauge d\u2019Argent',x:-150,z:210,w:9.4,d:7.8,h:3.7,chez:true,wall:0xefe6cc,wood:0x44695a,porte:{w:1.24,h:2.4,arc:true,c:0x2f7f6a},zoom:7.6,lights:[[-3.0,1.15,1.75,6.5,true],[.2,2.5,-1.9,14]],decor:{sol:'tomettes',mur:'creme'},foyer:{x:-3.2,y:.30,z:2.10,nz:-1,force:.62},fen:[[4.66,2.34,0,-1,0,.64,.94,.34],[2.95,2.12,-3.86,0,1,.50,.72,.6],[-2.95,2.12,-3.86,0,1,.50,.72,.6]],rai:[-.66,-.60,-.24]},()=>{})
if(typeof herbo11!=='undefined')herbo11.batir(herbalist)
for(const [x,z,w,d] of [[.94,3.5,6.9,.9],[1.2,1.28,4.06,.90],[-3.2,3.0,1.46,1.8],[4.23,-2.42,.74,1.98],[4.27,0,.62,1.14],[-4.50,1.62,.40,2.34],[-4.46,-.55,.48,1.34],[-4.36,-2.32,.52,1.68]])wall(herbalist.x+x,herbalist.z+z,w,d,false);for(const [x,z,q] of [[-2.18,2.62,.38],[-1.99,2.07,.17],[-3.96,1.48,.32],[-3.45,-2.22,.31],[-1.35,-3.52,.21],[1.35,-3.52,.21],[-1.36,2.80,.30]])post(herbalist.x+x,herbalist.z+z,q)

const stepIn=(id,name,phi,X)=>{
 const sx=(square.r+.9)*sin(phi),sz=square.z+(square.r+.9)*cos(phi),r=rooms[id];doors.push({id,name,x:sx+X*cos(phi)-1.25*sin(phi),z:sz-X*sin(phi)-1.25*cos(phi),facing:phi,open:()=>entre(portes.find(p=>p.id===id))})
 if(openings)zones.push({k:id,room:true,seuil:true,x0:r.x-.2,x1:r.x+.2,z0:r.z0-.75,z1:r.z0+.75,m:9,name})
}
stepIn('boulangerie','Le Pain Doré',1.97,-4.9*.22);stepIn('apothicaire','À la Sauge d\u2019Argent',-2.62,-4.7*.22)
Object.assign(nodes,{pain:[14.6,66.4],banc:[8.3,76.2]});links.push(['pain','est'],['pain','portemer'],['banc','ne'])
quarter='est'
chantier(M=>{const r=dice(321);around(M,1.97,()=>{
 const P=(n,x,y,z,ry,fn,o)=>craft.pose(M,n,x,y,z,ry,fn,o),O=(n,fn)=>P(n,0,0,0,0,fn),croute=[0xd0924c,0xe0aa60,0xc07c40]
 O('bâti table',()=>{craft.trestle(M,.3,-.78,.78,.8);craft.trestle(M,1.85,-.78,.78,.8);craft.decking(M,1.08,.82,-.78,2.1,.8,4,0xc98f56,r);M.box(1.08,.93,-.5,1.98,.16,.3,0xc98f56,3)});O('nappe',()=>craft.cloth(M,(u,v)=>[mix(.03,2.13,u),v<.334?.858:mix(.858,.38,(v-.3333)/.6667),v<.334?mix(-.67,-1.2,v*3):-1.2-.018*sin(u*24)*(v-.3)],{lanes:10,down:6,colors:[0xfff6e2,0xe8943c],sway:(u,v)=>v>.6?.018*(v-.6):0}))
 for(let i=0;i<4;i++)P('miche',.3+i*.33,1.036,-.5,PI/2+.12*(i-1.5),()=>craft.loaf(M,0,-.0,0,0,.98,croute[i%3]));P('baguettes',1.76,1.01,-.5,0,()=>{craft.corbeille(M,0,0,0,.15,.2);for(let i=0;i<6;i++){const a=i*1.05;craft.baguette(M,[.05*sin(a),.03,.05*cos(a)],[.12*sin(a),.55+.04*(i%2),.12*cos(a)],croute[i%3])}})
 for(let i=0;i<5;i++)P('brioche',.2+i*.2,.86,-1.0,0,()=>craft.brioche(M,0,0,0,.92));P('tarte aux pommes',1.36,.86,-.98,0,()=>craft.pie(M,0,0,0,.15,0xd0924c,0xf0bc54,false));P('panier de petits pains',1.82,.86,-.96,0,()=>{craft.corbeille(M,0,0,0,.17,.08,0xb98a4c);for(let i=0;i<7;i++){const a=i*2.4,q=i<6?.09:0;M.ball(q*sin(a),.085+(i<6?0:.05),q*cos(a),.056,.045,.056,croute[i%3],12,8,{shade:.25})}})
 const top=(u,v)=>[mix(-.12,2.3,u),mix(2.84,2.36,v)-.08*sin(PI*v),mix(-.04,-1.42,v)];O('bâti toile',()=>{const from=M.n;craft.cloth(M,top,{lanes:8,colors:[0xe8943c,0xfff6e2],sway:(u,v)=>.02*sin(PI*v)});craft.valance(M,u=>top(u,1),{lanes:8,colors:[0xe8943c,0xfff6e2],drop:.22});craft.translucide(M,from,.1);for(const x of [-.08,2.26]){M.box(x,2.47,-.72,.045,.045,1.42,oak,3,{rx:-.32});M.box(x,2.06,-.5,.045,1.1,.045,oak,3,{rx:-.95})}M.cyl(1.09,2.27,-1.36,.02,.02,2.36,oak,3,6,{rz:PI/2})})
 for(let i=0;i<4;i++)P('bretzel pendu',.42+i*.45,2.02,-1.36,PI,()=>{ficelle(M,0,-.01,.23,0);craft.pretzel(M,0,0,0,.85)})
 P('enseigne potence',0,0,0,0,()=>craft.sign(M,-1.95,3.25,1.55,m=>craft.pretzel(m,0,0,-.03,1.5)));P('enseigne',.2,3.62,-.47,0,()=>craft.enseigne(M,0,0,0,0x8a4a26,0xe0b04a,m=>{m.at(0,0,-.03,0,()=>craft.pretzel(m,0,0,0,1.75));for(const f of [-1,1]){m.at(f*.48,-.02,-.02,0,()=>{for(let i=0;i<7;i++){const y=-.17+i*.055;for(const q of [-1,1])m.ball(q*.032*(i<6?1:0),y,0,.022,.036,.014,0xf6d278,0,6,{rz:-q*.5})}m.box(0,-.08,.004,.012,.3,.008,0xd9a441)},{rz:-f*.25})}}));O('sac de farine',()=>craft.sack(M,2.6,-.42,0xf6ecd8,.95,0));})})
quarter='ouest'
chantier(M=>{const r=dice(322);around(M,-2.62,()=>{
 const P=(n,x,y,z,ry,fn,o)=>craft.pose(M,n,x,y,z,ry,fn,o),O=(n,fn)=>P(n,0,0,0,0,fn),X=1.15,Z=-.64
 O('bâti gradin',()=>{craft.decking(M,X,.5,Z-.24,1.8,.3,2,0x5a8a74,r);craft.decking(M,X,.78,Z+.06,1.8,.3,2,0x5a8a74,r);for(const s of [-1,1]){M.box(X+s*.8,.24,Z-.24,.07,.47,.26,0x44695a,3,{fade:.6});M.box(X+s*.8,.38,Z+.06,.07,.75,.26,0x44695a,3,{fade:.6})}})
 for(let i=0;i<5;i++)P('simple en pot',X-.68+i*.34,.8075,Z+.06,0,()=>{M.lathe(0,0,0,[[.07,0],[.11,.14],[.118,.17],[.1,.17],[.09,.13],[0,.13]],i%2?0xc2683f:0x9fb8b0,0,11);i%2?craft.bouquet(M,0,.07,0,.78,0x8a5fc9,0xb58ae0,r,2):futaie.boule(M,0,.25,0,.13,.14,.13,[0x7dab49,0x8fb0a0,0x5f8f3f][i>>1],6)})
 ;[[0,0x3fae7a],[1,0xe0b43a],[2,0xb03a7a],[3,0x4f8fd0]].forEach(([i,c])=>P('flacon',X-.7+i*.28,.5275,Z-.25,0,()=>craft.flask(M,0,0,0,1.25,c,-.25)));P('corbeille de tilleul',X+.55,.5275,Z-.25,0,()=>{craft.corbeille(M,0,0,0,.16,.12);for(let i=0;i<9;i++)M.ball(.09*sin(i*2.4),.1+.02*(i%3),.09*cos(i*2.4),.045,.03,.045,i%2?0xc9cc7a:0xa8b05a,6,6)})
 O('herbes pendues',()=>{M.cyl(X,2.52,-.32,.022,.022,1.8,oak,3,6,{rz:PI/2});for(const s of [-1,1])M.box(X+s*.82,2.52,-.16,.04,.04,.32,iron);for(let i=0;i<6;i++)craft.herbs(M,X-.72+i*.29,2.27,-.32,.95,[0x6a8f4c,0x94a562,0x7a9f68][i%3],[0x8a5fc9,0xe0b43a,0xd8587a][i%3])})
 P('enseigne potence',0,0,0,0,()=>craft.sign(M,.28,3.25,1.55,m=>{m.lathe(0,-.17,0,[[.1,0],[.05,.04],[.13,.14],[.15,.22]],0x9fb0b8,0,12,{sz:.4});m.cyl(.06,.1,0,.018,.03,.3,0x9fb0b8,0,6,{rz:-.5});for(const s of [-1,1])m.sheet([[s*.02,.0,-.05],[s*.12,.08,-.05],[s*.17,.2,-.05],[s*.05,.12,-.05]].slice(0,4)[s>0?'slice':'reverse'](),0x3fae7a,0)}))
 P('enseigne',1.2,3.62,-.47,0,()=>craft.enseigne(M,0,0,0,0x2f6f5c,0xe0b04a,m=>{m.lathe(0,-.2,0,[[.12,0],[.06,.05],[.05,.08],[.17,.2],[.19,.3]],0xe6ecee,0,14,{sz:.32});m.lathe(0,.09,0,[[.19,-.012],[.205,0],[.19,.014]],0xe0b04a,0,14,{sz:.32});m.cyl(.09,.16,-.01,.02,.034,.34,0xcfd8dc,0,7,{rz:-.55});for(const f of [-1,1]){m.strand([[f*.3,-.2,0],[f*.42,-.05,-.005],[f*.5,.14,-.005]],()=>.01,0x3f7f4a,0,4);for(let i=0;i<5;i++){const x=.31+.045*i,y=-.17+.075*i;for(const q of [-1,1])m.sheet([[f*x,y,-.012],[f*(x+q*.055),y+.055-.02*q,-.016],[f*(x+q*.075),y+.1-.03*q,-.012],[f*(x+q*.018),y+.055,-.012]],q>0?0x6fc46a:0x4fa45a,0)}}}));O('pot de fleurs',()=>craft.pot(M,-2.16,-.5,r,.86,0));P('lanterne',0,0,0,0,()=>craft.bracketLamp(M,-1.85,2.7,.4))})})
for(const [phi,X,Z,w] of [[1.97,1.08,-.78,.7],[-2.62,1.15,-.68,.52]])for(const s of [-1,0,1]){const sx=(square.r+.9)*sin(phi),sz=square.z+(square.r+.9)*cos(phi),x=X+s*.7;post(sx+x*cos(phi)+Z*sin(phi),sz-x*sin(phi)+Z*cos(phi),w)}
quarter='peuple'
lodge({id:'aubry',name:'Maître Aubry',job:'boulanger',at:[bakery.x+2.7,bakery.z+2.35],turn:0,do:'attend',keeps:true,spec:{skin:skins[1],hair:hairs[1],style:'court',beard:'moustache',top:0xf6ead0,low:0x8a6a4a,apron:0xffffff,hat:'toque',belly:.09,laugh:true},lines:['La pâte se lève à trois heures. Moi aussi, hélas.','Perrine tient l\u2019éventaire, je tiens le four. On se retrouve autour du beurre.']})
lodge({id:'sibylle',name:'Dame Sibylle',job:'apothicaire',at:[herbalist.x+.75,herbalist.z+2.3],turn:0,do:'attend',keeps:true,spec:{skin:skins[4],hair:0xd9d4cc,style:'chignon',top:0x2f7f6a,robe:0x2f7f6a,trim:0xd9e4f2,apron:0xe6ead8,scarf:0xf6ead0,held:'livre'},lines:['Le crocodile ? Il est là depuis avant moi. Il ne mord que les impatients.','Rien ici ne rend plus fort. Tout y rend de meilleure humeur.']})

const bag=keep.get('besace',{})||{},tasted=new Set((keep.get('gouts',[])||[]).filter(k=>foods[k])),bagRoom=8
for(const k of Object.keys(bag))if(!foods[k]||!(bag[k]>0))delete bag[k];else bag[k]=min(bagRoom,floor(bag[k]))
const bagSize=()=>Object.values(bag).reduce((s,n)=>s+n,0),saveBag=()=>{keep.set('besace',bag);showBag()},pep={left:0,k:1}
function payFood(k){const f=foods[k];if(!f||purse.coins<f.price)return false;purse.coins-=f.price;savePurse();coinSound();hudKey='';return true}
function stow(k){if(bagSize()>=bagRoom){say('Ta besace est pleine : mange d\u2019abord !',2.6);return false}bag[k]=(bag[k]||0)+1;saveBag();say(foods[k].name+' dans ta besace · '+bagSize()+' sur '+bagRoom,2.4);return true}
function tableView(z){
 const A=camera.aspect||1.4,k=max(1,2.56/(.87*max(.25,A)*7.06))*(1+.3*clamp((.85-A)/.4,0,1)),r=roomNow
 const open=(y,s)=>{const p=toTown(a.x+s*sin(y),a.z+s*cos(y));return r?p.x>r.x0+.7&&p.x<r.x1-.7&&p.z>r.z0+.5&&p.z<r.z1-1.15:!solids.some(q=>q.r?hypot(p.x-q.x,p.z-q.z)<q.r+.3:abs(p.x-q.x)<q.w+.3&&abs(p.z-q.z)<q.d+.3)}
 let best=null,score=-9;for(const u of [0,.5,-.5,1,-1,1.5,-1.5,2,-2,2.5,-2.5,PI])for(const o of [-.55,.55]){const y=a.h+u+PI+o;let s=.6;while(s<z*k&&open(y,s+.15))s+=.15;const v=min(s,z*k)-.3*abs(u);if(v>score){score=v;best={h:a.h+u,yaw:y,zoom:clamp(s/k,2.5,z)}}}
 return best
}
function eat(k){
 const f=repas9.carte(k);if(!f||meal.k||pastime||!roam.active)return false
 hush();if(a.ride)dismount(a);if(sheet)closeSheet();if(typeof clearInput==='function')clearInput();const view=tableView(2.75);Object.assign(meal,{k,time:0,bites:0,turn:view.h,oeil:angleDiff(view.yaw,view.h+PI)});repas9.servir(k)
 pastime={kind:'repas',label:'Passer',time:0,shot:{yaw:view.yaw,zoom:view.zoom,pitch:.12,x:0,z:0,y:.16,k:4.6},pres:view.zoom,step:dineStep,key(q){if(q==='leave')endMeal(false);else if(q==='act')repas9.passer()},end(){endMeal(false)},pose:dinePose};a.pose=dinePose;hudKey='';return true
}
const dinePose=(A,B)=>repas9.mains(A,B)
function dineStep(d){if(!repas9.carte(meal.k)){endMeal(false);return}meal.time+=d;a.h+=angleDiff(meal.turn,a.h)*min(1,d*6);a.cheerful=max(a.cheerful||0,.2);const s=pastime.shot,h=repas9.enlair()?1:0;s.zoom=pastime.pres*(1+.42*h);s.y=.16+.26*h;if(repas9.suivre(d))endMeal(true)}
function endMeal(done){
 const k=meal.k,f=repas9.carte(k);repas9.desservir();meal.k=null;if(pastime?.kind==='repas')pastime=null;if(a.pose===dinePose)a.pose=null;hudKey=''
 if(!f)return;if(!done){if(meal.bites<1&&foods[k]){bag[k]=min(bagRoom,(bag[k]||0)+1);saveBag()}return}
 pep.left=max(pep.left,f.last);pep.k=max(pep.k,f.pep);roam.pep=pep.k;a.cheerful=3;tone(523,784,.16,'triangle',.05);const fresh=!!foods[k]&&!tasted.has(k);if(foods[k]){tasted.add(k);keep.set('gouts',[...tasted])}say(f.word+' Quel entrain !',2.8);signal('repas',{k})
 if(fresh&&tasted.size===Object.keys(foods).length)later(()=>{gain(40,'toutes les gourmandises goûtées');cheer?.(.8)},900)
}
function digest(d){if(pep.left<=0)return;pep.left-=d;if(pep.left<=0){pep.left=0;pep.k=1;roam.pep=1;if(roam.active)say('Tu reprends ton pas de tous les jours',2)}}
const calmDown=()=>{if(meal.k)endMeal(false);pep.left=0;pep.k=1;roam.pep=1}
const plural=n=>n>1?n+' pièces':n+' pièce'
function serve(k,who,n){
 if(!payFood(k)){speak(who,'Il te manque '+plural(foods[k].price-purse.coins)+'. Un duel, et tu reviens.',[['Entendu',hush]],n);return false}
 speak(who,'Et voilà : '+foods[k].name.toLowerCase()+'. '+(foods[k].drink?'Tu bois ici ?':'Tu manges ici ?'),[[foods[k].drink?'Boire ici':'Manger ici',()=>eat(k)],['Emporter',()=>{if(!stow(k))eat(k)}]],n);return true
}
const shelf=at=>Object.keys(foods).filter(k=>foods[k].at===at)
function tiles(body,list,mark,choose){body.className='grid';body.replaceChildren(...list.map(k=>{const b=make('button','ware'+(k===trying?' on':'')+(tasted.has(k)?' mine':''));b.type='button';b.setAttribute('aria-pressed',String(k===trying));b.append(R.software||typeof HTMLCanvasElement!=='function'?make('i','swatch',foods[k].name[0]):still('mets',k),make('span','',foods[k].name),make('small','',mark(k)));b.onclick=()=>{trying=k;foley(1300,700,.1,.08);const top=body.scrollTop;choose();body.scrollTop=top};return b}))}
panes.gourmandises=(body,cta)=>{
 const list=shelf(sheet.shop.at);if(!list.includes(trying))trying=list[0];tiles(body,list,k=>plural(foods[k].price),renderSheet);const f=foods[trying],short=f.price-purse.coins
 $('#sheetNote').textContent='« '+f.word+' » Un peu d\u2019entrain en ville. Aucun effet en duel. Goûtées : '+tasted.size+' sur '+Object.keys(foods).length+'.'
 cta.hidden=false;cta.disabled=short>0;cta.textContent=short>0?'Il te manque '+plural(short):'Acheter · '+f.price;cta.onclick=()=>{const k=trying,s=sheet?.shop;if(!s)return;closeSheet();serve(k,s.who,folk.find(n=>n.id===s.seller))}
}
panes.besace=(body,cta)=>{
 const list=Object.keys(bag);cta.hidden=!list.length;if(!list.length){body.className='pane';body.replaceChildren(make('span','','Ta besace est vide. La boulangerie et l\u2019apothicaire ouvrent sur la place.'));$('#sheetNote').textContent='';return}
 if(!list.includes(trying))trying=list[0];tiles(body,list,k=>'× '+bag[k],renderSheet);$('#sheetNote').textContent='« '+foods[trying].word+' » '+bagSize()+' sur '+bagRoom+' dans la besace.'
 cta.disabled=false;cta.textContent=foods[trying].drink?'Boire':'Manger';cta.onclick=()=>{const k=trying;closeSheet();if(!eat(k))return;bag[k]--;if(!bag[k])delete bag[k];saveBag()}
}
const openBag=()=>openSheet({id:'besace',name:'Ta besace',who:'Provisions',tabs:['besace'],say:'Un chevalier bien nourri marche plus gaiement.',facing:angleDiff(a.h,gateAngle)})
doors.push({id:'etal-pain',name:'Choisir une gourmandise',...inRoom('boulangerie',2.7,.35),facing:0,inside:true,open(){openSheet({id:'boulangerie',name:'Le Pain Doré',who:'Maître Aubry, boulanger',seller:'aubry',at:'pain',tabs:['gourmandises'],say:'Tout est sorti du four ce matin. Sauf moi.',facing:0})}})
doors.push({id:'etal-simples',name:'Choisir une douceur',...inRoom('apothicaire',1,.3),facing:0,inside:true,open(){openSheet({id:'apothicaire',name:'À la Sauge d\u2019Argent',who:'Dame Sibylle, apothicaire',seller:'sibylle',at:'simples',tabs:['gourmandises'],say:'Rien ici ne rend plus fort. Tout y rend de meilleure humeur.',facing:0})}})
const stageBefore=stagePhoto;stagePhoto=(k,id)=>{
 if(k!=='mets')return stageBefore(k,id);stageBefore('monture','pied');const g=group(booth,0,1,0),M=new Mason();foods[id].make(M);const m=M.build(g,{cast:false});g.rotation.y=.35;const b=m.geometry.boundingSphere,q=max(.12,b.radius);return [[-.35*q*3.3,1+b.center.y+q*2,-q*3.3],[0,1+b.center.y,0]]
}
const overCounter=new Set(['colas','jehanne','thibaud','mahaut','rozenn','aldric','safiya','perrine'])
const findBefore=findAction;findAction=()=>{findBefore();if(talkTo||nearShop||nearDoor||guestNear||pastime||roomNow||typeof passe!=='undefined'&&passe)return;talkTo=folk.filter(n=>overCounter.has(n.id)&&n.close<3.3).sort((p,q)=>p.close-q.close)[0]||null}
const peddle={colas:['pomme','Une pomme pour la route ? Lustrée sur la manche.'],thibaud:['tomme','Goûte-moi cette tomme avant de parler politique.'],rozenn:['sardine','Grillée du jour, avec le sel de ce matin.'],safiya:['datte','Une datte au miel ? Elles ont traversé trois mers pour toi.'],perrine:['brioche','Ma brioche du matin. La vraie victoire.']}
const talkBefore=talk;talk=n=>{
 const p=peddle[n.id],busy=p&&(Object.keys(duty.open).some(k=>stepOf(k)?.talk===n.id)||Object.keys(errands).some(k=>errands[k].from===n.id&&!duty.done.includes(k)&&!duty.open[k]))
 if(!p||busy||n.sold){n.sold=false;talkBefore(n);return}
 n.sold=true;n.hop=.5;n.wave=.7;const who=n.name+', '+n.job;speak(who,p[1],[[foods[p[0]].name+' · '+foods[p[0]].price,()=>serve(p[0],who,n)],['Pas faim',hush]],n)
}
let bagButton=null
function showBag(){if(!bagButton)return;const n=bagSize();bagButton.hidden=!n;bagButton.setAttribute('aria-label','Ouvrir ta besace, '+n+(n>1?' provisions':' provision'))}
el('#cityTools',o=>{if(typeof o.append!=='function'||typeof document.createElement!=='function')return;const b=document.createElement('button');if(!b.setAttribute)return;b.id='bagButton';b.type='button';b.innerHTML='<svg viewBox="0 0 32 32"><path d="M8 12h16l2 15H6zM11 12c0-9 10-9 10 0M8 18h16M16 18v4"/></svg>';b.onclick=()=>{if(sheet||pastime||speech||!roam.active)return;openBag()};o.append(b);bagButton=b;showBag()})
listeners.unshift(name=>{if(name!=='round'||!roomNow)return;const {x,z,h,floor}=a,view=[yaw,pitch,zoom];leaveRoom(true);Object.assign(a,{x,z,h,floor});[yaw,pitch,zoom]=view})
listeners.push((name,e)=>{
 if(name==='town'){if(e.open)showBag();else calmDown()}
 else if(name==='room'&&['boulangerie','apothicaire'].includes(e.k))foley(420,300,.4,.03)
})
const lifeBefore2=townLife;townLife=d=>{lifeBefore2(d);digest(d)}
//@@ maree.js
'use strict'
const eau9={goutte:[.80,.93,.99],or:[1,.82,.36],tic:0,prochain:4,sauteur:null,ombres:null,banc:[]}
const houle9=(x,z)=>{const T9=airs.uTime.value,k=1-ease((hypot(x-44,z-68)-14)/46);return seaLevel+k*(.030*sin(x*.52+T9*.9)+.028*sin(z*.63-T9*.72+x*.21)+.016*sin(x*1.1+z*.9+T9*1.3))}
const goutte9=(x,y,z,n,v,haut,{taille=.022,teinte=eau9.goutte,vie=.55,genre=5}={})=>{const G=fumees.grain;if(!G)return;for(let i=0;i<n;i++){const a=Math.random()*tau,s=v*(.3+.7*Math.random()),w=toWorld(x+.06*sin(a),z+.06*cos(a)),q=toWorld(x+sin(a),z+cos(a)),o=toWorld(x,z);G(genre,w.x,y,w.z,taille*(.6+.9*Math.random()),.9,vie*(.7+.6*Math.random()),(q.x-o.x)*s,haut*(.45+.75*Math.random()),(q.z-o.z)*s,teinte)}}
const cercle9m=(x,z,taille=.9,force=.55,vie=1.1)=>{const w=toWorld(x,z);fumees.grain?.(6,w.x,houle9(x,z)+.03,w.z,taille,force,vie,0,0,0,[.86,.96,1])}
const gerbe9=(x,z,k=1)=>{goutte9(x,houle9(x,z)+.03,z,floor(9*k)+4,.75*sqrt(k),1.9*sqrt(k),{taille:.026});cercle9m(x,z,.75*k+.35);later(()=>cercle9m(x,z,1.25*k+.4,.35,1.4),140)}
const taille9={sardine:.80,maquereau:.94,rouget:.94,dorade:.92,bar:1.10,homard:.90,poulpe:.76,botte:.52,calmar:1.04,raie:1.06,lune:1.02,espadon:1.82},longueur9=id=>especes9[id]?.L||sculpteurs9[id]?.L||.7
const lutte9=id=>mix(1.42,.95,clamp((taille9[id]-.8)/1))
const grandeur9=(id,cm)=>{const f=fishes[id];return taille9[id]*mix(.92,1.16,clamp((cm-f.size[0])/max(1,f.size[1]-f.size[0])))}
const peche9={
 ferre(p){this.lache(p);const g=group(town),b=bete9(p.id);b.scale.setScalar(taille9[p.id]*lutte9(p.id)/longueur9(p.id));g.add(b);p.bete=g;p.chair=b;p.bond=null;p.repit=.5;p.ph9=0;p.cote=1;p.eau9=0;gerbe9(p.x,p.z,1);foley(760,260,.3,.16)},
 lache(p,fuite=false){if(!p.bete)return;if(fuite){const q=p.bete.position;gerbe9(q.x,q.z,.8);foley(620,220,.28,.12);const o=eau9.banc[0];if(o)Object.assign(o,{x:q.x,z:q.z,h:p.bete.rotation.y,v:4.6,peur:2.2,but:null})}town.remove(p.bete);p.bete=p.chair=null},
 suit(p,d,x,y,z,tip){
  if(!p.bete)return [x,y,z];const b=p.bete,u=p.chair.userData,D=taille9[p.id]*lutte9(p.id),F9=p.force,vers=atan2(-(tip.x-x),-(tip.z-z)),T9=p.time;p.repit-=d
  if(!p.bond&&p.repit<0){p.bond={u:0,T:.62+.16*F9,h:.42+.62*F9*(.6+.6*Math.random()),r:(Math.random()<.5?-1:1)*(.5+.7*Math.random())};p.repit=1.0+1.5*Math.random();gerbe9(x,z,.7+.5*F9);foley(980,340,.22,.12)}
  let h=0,tang=0,roul=.42*sin(T9*6.1);if(p.bond){const q=p.bond;q.u+=d/q.T;h=q.h*sin(PI*min(1,q.u));tang=.95*Math.cos(PI*min(1,q.u));roul=q.r*sin(PI*min(1,q.u));if(q.u>=1){p.bond=null;gerbe9(x,z,1+.5*F9);foley(560,180,.3,.17)}}
  const vif=p.bond?1:.72,cap=vers+(.85*sin(T9*(2.2+1.5*F9))+.35*sin(T9*5.3))*(p.bond?.5:1);p.ph9+=d*(15+13*F9)*vif;u.vie.set(p.ph9,.30*vif+.12*p.tension,.55*sin(T9*(5+4*F9))*vif,.55+.45*sin(T9*9))
  b.rotation.order='YXZ';b.rotation.set(tang,cap,roul);b.position.set(x+sin(cap)*D*.42,houle9(x,z)-.035-.05*D+h,z+cos(cap)*D*.42);u.eclat.value=.45+(p.bond?.55:0)
  p.eau9-=d;if(p.eau9<0){p.eau9=p.bond?.035:.10;const e=(Math.random()-.3)*D*.6;goutte9(b.position.x+sin(cap)*e,b.position.y+.04,b.position.z+cos(cap)*e,p.bond?2:3,.55,p.bond?.5:1.35,{taille:.019});if(!p.bond&&Math.random()<.35)cercle9m(x,z,.6+.4*F9,.4)}
  return [x,b.position.y+.05,z]
 },
 prise(p,cm){
  const D=grandeur9(p.id,cm),depart=p.bete?p.bete.position.clone():V(p.x,seaLevel,p.z);this.lache(p);const g=group(town),b=bete9(p.id);b.scale.setScalar(D/longueur9(p.id));g.add(b);g.userData={b,D,depart,rare:!!fishes[p.id].when||p.id==='espadon',goutte:0,ph:0};
  gerbe9(depart.x,depart.z,1.5);later(()=>typeof curieuse9==='function'&&curieuse9(here.x,here.z),900)
  if(g.userData.rare)for(const [i,f] of [659,880,1046,1318].entries())later(()=>tone(f,f*1.004,.34,'triangle',.05),260+i*110);return g
 },
 montre(p,d,g){
  const o=g.userData,u=o.b.userData,T9=p.time,D=o.D,w=toTown(a.x-sin(a.h)*.74,a.z-cos(a.h)*.74),sol=ground(here.x,here.z),k=ease(T9/.52),face=a.h-gateAngle+PI/2,bas={poulpe:.06,botte:-.06,raie:.06}[p.id]||0,penche={raie:-1.05,homard:-.65,calmar:-.12}[p.id]||0
  const tour=ease((T9-1.9)/1.1),q=tour*(.56+.20*sin(max(0,T9-3)*.55)),e=T9<.5?1:Math.exp(-((T9-.5)%2.7)*3)*(T9<9?1:.55);o.ph+=d*(5+25*e);u.vie.set(o.ph,(.055+.27*e)*(['poulpe','calmar'].includes(p.id)?.8:1),.42*e*sin(T9*19),.30+.30*sin(T9*4.6)+.35*e)
  g.rotation.order='YXZ';g.position.set(mix(o.depart.x,w.x,k),mix(o.depart.y,sol+1.00+bas+.03*D+.010*sin(t*3.1),k)+1.15*sin(PI*k)*(1-k*.35)*(k<1?1:0),mix(o.depart.z,w.z,k)-1.25*sin(PI*k)*(k<1?1:0));g.rotation.set(.05*e*sin(T9*23),face-q+(1-k)*4.2,.10*sin(T9*21)*e+penche*k+(1-k)*1.2)
  u.eclat.value=ease(T9/.6)*(lens.night>.4?1.25:.95)
  o.goutte-=d;if(o.goutte<0&&T9<5){o.goutte=T9<.55?.018:.05+.05*T9;const s=(Math.random()-.5)*D*.8,h=g.rotation.y;goutte9(g.position.x+sin(h)*s,g.position.y-.04*D,g.position.z+cos(h)*s,T9<.55?3:1+floor(3*e),.35+.9*e,.25+1.3*e,{taille:.019});if(o.rare&&T9<3.4&&Math.random()<.6)goutte9(g.position.x+sin(h)*s,g.position.y+.05,g.position.z+cos(h)*s,2,.8,.9,{genre:4,taille:.012,teinte:eau9.or,vie:.7})}
 }}
function silhouette9(){
 const P=[],E=[],I=[],put=(x,z,q,r)=>{P.push(x,0,z);E.push(q,r);return P.length/3-1},prof=[[0,.004],[.05,.040],[.14,.074],[.28,.092],[.42,.086],[.58,.062],[.74,.034],[.86,.016],[.90,.020],[.96,.060],[1,.082]];let a=null
 for(const [q,w] of prof){const z=q-.42,r=[put(-w,z+(q>.95?.02:0),q,1),put(0,z-(q>.95?.05:0),q,0),put(w,z+(q>.95?.02:0),q,1)];if(a)for(const [i,j] of [[0,1],[1,2]])I.push(a[i],r[i],a[j],a[j],r[i],r[j]);a=r}
 for(const s of [-1,1]){const o=put(s*.070,-.17,.25,.2),b=put(s*.19,-.02,.33,1),c=put(s*.082,-.06,.36,.5);I.push(o,b,c)}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('trait',new T.Float32BufferAttribute(E,2));g.setIndex(I);return g
}
quarter='large'
works.push(()=>{
 for(let i=0;i<13;i++)eau9.banc.push({x:53+i%5*2.1,z:69+i*1.3%15,h:i*1.7,v:.5,s:.42+.09*(i*2.7%5),ph:i,am:.1,co:0,but:null,peur:0,luit:0,vu:1,t:i*.4,leurre:0});if(R.software)return
 const n=eau9.banc.length,g=silhouette9(),m=new T.ShaderMaterial({transparent:true,depthWrite:false,side:T.DoubleSide,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2,uniforms:{uTime:airs.uTime,uNight:airs.uNight,uDusk:airs.uDusk},
  vertexShader:`attribute vec2 trait;attribute vec4 vie;varying vec2 q9;varying float e9,v9;uniform float uTime;
  void main(){vec3 p=position;float q=trait.x,u=q-.32;p.x+=vie.y*(.10-.34*q+.98*q*q)*sin(5.6*q-vie.x)+vie.z*u*abs(u)*.95;vec4 w=instanceMatrix*vec4(p,1.);float k=smoothstep(60.,14.,distance(w.xz,vec2(44.,68.)));
   w.y+=.014+k*(.030*sin(w.x*.52+uTime*.9)+.028*sin(w.z*.63-uTime*.72+w.x*.21)+.016*sin(w.x*1.1+w.z*.9+uTime*1.3));w.xz+=vec2(sin(uTime*2.1+w.z*4.),cos(uTime*1.7+w.x*4.))*.016;q9=trait;e9=max(0.,vie.w);v9=vie.w<0.?1.+vie.w:1.;gl_Position=projectionMatrix*viewMatrix*modelMatrix*w;}`,
  fragmentShader:`varying vec2 q9;varying float e9,v9;uniform float uNight,uDusk;
  void main(){float r=q9.y,a=smoothstep(1.,.25,r);vec3 c=mix(mix(vec3(.004,.050,.085),vec3(.03,.04,.10),uDusk*.6),vec3(.05,.34,.46),uNight*.85);a*=mix(.80,.48,uNight);
   float l=e9*smoothstep(.95,.15,r)*smoothstep(.0,.2,q9.x)*smoothstep(.95,.6,q9.x);c=mix(c,mix(vec3(.72,.90,.96),vec3(.35,1.,.95),uNight),l);a=max(a,l*.85)*v9;if(a<.01)discard;gl_FragColor=vec4(c,a);
   #include <colorspace_fragment>
  }`})
 g.setAttribute('vie',new T.InstancedBufferAttribute(new Float32Array(n*4),4));g.attributes.vie.setUsage(T.DynamicDrawUsage);const o=new T.InstancedMesh(g,m,n);o.frustumCulled=false;o.renderOrder=1;o.userData.dry=true;town.add(o);eau9.ombres=o;rangerBanc19()
})
const eauLibre=(x,z)=>x>49.5&&x<67&&z>63&&z<87.5&&!(x<52.2&&z>73.3&&z<78.7)
function nageOmbres(d){
 const p=pastime?.kind==='peche'?pastime:null,leurre=p&&['attente','touche'].includes(p.state)?p:null
 for(const [i,b] of eau9.banc.entries()){
  b.t-=d;b.peur=max(0,b.peur-d);b.luit=max(0,b.luit-d*2.6)
  if(leurre&&b.leurre){const L=hypot(leurre.x-b.x,leurre.z-b.z);b.but=[leurre.x+.42*sin(t*.9+i*2),leurre.z+.42*cos(t*.9+i*2)];if(L<.7&&b.t<0){b.t=.6+Math.random()*1.3;b.v=-.5;b.luit=.5}}
  else if(!b.but||b.t<0||hypot(b.but[0]-b.x,b.but[1]-b.z)<.5){let n=0,x,z;do{const a9=Math.random()*tau,q=1.5+Math.random()*4.5;x=b.x+q*sin(a9);z=b.z+q*cos(a9)}while(!eauLibre(x,z)&&n++<14);b.but=eauLibre(x,z)?[x,z]:[57,71+i%8];b.t=2.5+Math.random()*4;if(Math.random()<.35)b.luit=.9}
  const off=angleDiff(atan2(-(b.but[0]-b.x),-(b.but[1]-b.z)),b.h),va9=b.peur?3.8*min(1,b.peur):leurre&&b.leurre?.75:.42+.25*sin(t*.6+i);b.v=mix(b.v,va9,min(1,d*(b.peur?7:2)));const r=clamp(off,-1,1)*(b.peur?1.2:1.9);b.h+=r*d;b.co=mix(b.co,clamp(r*.42,-.7,.7),min(1,d*4));b.am=mix(b.am,.09+.10*min(2.4,abs(b.v)),min(1,d*5));b.ph+=d*(3.2+6.4*abs(b.v))
  const nx=b.x-sin(b.h)*b.v*d,nz=b.z-cos(b.h)*b.v*d;if(eauLibre(nx,nz)||!eauLibre(b.x,b.z)){b.x=nx;b.z=nz}else{b.h+=2.4*d;b.but=null}
 }
}
function plouf9(x,z){const L=[...eau9.banc].sort((p,q)=>hypot(p.x-x,p.z-z)-hypot(q.x-x,q.z-z));L.forEach((b,i)=>{b.leurre=i<3?1:0;if(hypot(b.x-x,b.z-z)<2.2){b.peur=.7;b.but=[b.x*2-x,b.z*2-z]}});gerbe9(x,z,.45)}
function viePort(d){
 if(!eau9.ombres?.visible||here.x<34||roomNow)return;nageOmbres(d)
 const E=eau9;E.prochain-=d;if(E.prochain<0&&!E.saut){E.prochain=9+Math.random()*15;let n=0,x,z;do{x=53+Math.random()*9;z=66+Math.random()*19}while((hypot(x-(pastime?.x||0),z-(pastime?.z||0))<2.4||abs(z-76)<3&&x<54)&&n++<20);const id=lens.night>.5?'lune':Math.random()<.6?'sardine':'maquereau';if(!E.sauteurs)E.sauteurs={};let g=E.sauteurs[id];if(!g){g=E.sauteurs[id]=vivant9(id==='lune'?'sardine':id,{fin:1});g.scale.setScalar(.62);town.add(g)}g.visible=true;E.saut={g,x,z,h:Math.random()*tau,u:0};gerbe9(x,z,.7);if(nearPlayer(x,z)<14)foley(880,320,.18,.06)}
 if(E.saut){const s=E.saut,k=s.u+=d/.86,L=1.25;s.g.rotation.order='YXZ';s.g.position.set(s.x-sin(s.h)*L*k,seaLevel-.08+.82*sin(PI*min(1,k)),s.z-cos(s.h)*L*k);s.g.rotation.set(1.05*Math.cos(PI*min(1,k)),s.h,.8*sin(PI*k));s.g.userData.vie.set(k*22,.26,.25*sin(k*9),0);s.g.userData.eclat.value=.6;if(Math.random()<d*40)goutte9(s.g.position.x,s.g.position.y,s.g.position.z,1,.3,.2,{taille:.015});if(k>=1){s.g.visible=false;gerbe9(s.x-sin(s.h)*L,s.z-cos(s.h)*L,.8);if(nearPlayer(s.x,s.z)<14)foley(560,190,.22,.07);E.saut=null}}
}
const marque9=new T.Object3D()
function dessineOmbres(){if(eau9.ombres?.visible&&here.x>=34)rangerBanc19()}
function rangerBanc19(){const o=eau9.ombres,A=o.geometry.attributes.vie;eau9.banc.forEach((b,i)=>{marque9.position.set(b.x,seaLevel,b.z);marque9.rotation.set(0,b.h,0);marque9.scale.setScalar(b.s*1.9);marque9.updateMatrix();o.setMatrixAt(i,marque9.matrix);A.setXYZW(i,b.ph%tau,b.am,b.co,b.luit>.02?min(1,b.luit*1.4):0)});o.instanceMatrix.needsUpdate=true;A.needsUpdate=true}
{const avant=liveFolk;liveFolk=d=>{avant(d);if(here.x>-14&&!roomNow)viePort(d)}}
listeners.push(name=>{if(name==='draw'&&roam.active&&!roomNow)dessineOmbres()})
function vivier9(v,list){
 const eau=new T.Mesh(new T.BoxGeometry(1.36,.7,.5),new T.MeshBasicMaterial({color:0x7fd0e6,transparent:true,opacity:.26,depthWrite:false}));eau.renderOrder=2;v.add(eau)
 list.forEach((k,i)=>{const f=vivant9(k,{fin:1}),L={dorade:.34,rouget:.36,bar:.40,lune:.34,raie:.36,poulpe:.30,calmar:.38,sardine:.26,maquereau:.33}[k]||.32;f.scale.setScalar(L/longueur9(k));f.userData.eclat.value=.35;v.add(f);tank.push({f,i,k,L,ph:i*2,x:0,z:0,h:0})})
}
function nage9(){
 for(const o of tank){const {f,i,k,L}=o;if(!f.userData.vie){const h=t*(.5+.12*i)+i*1.7;f.position.set(.46*sin(h),-.16+.13*i,.1*cos(h*1.3));continue}
  if(k==='poulpe'){f.position.set(i%2?.44:-.44,-.335+.10*L,.02);f.rotation.y=(i%2?1:-1)*(1.1+.3*sin(t*.3));f.userData.vie.set(t*2.1,.16+.08*sin(t*.7),0,0);continue}
  const w=({raie:.34,lune:.26,calmar:.42}[k]||.46+.07*i)*(i%2?1:-1),A=.66-L*.62,B=.22-L*.32,h=t*w+i*1.7,y=k==='raie'?-.24:[-.02,.14,-.16,.05][i%4]+.03*sin(t*.8+i*2),x=A*sin(h),z=B*sin(h*2+.6)*.9,vx=A*Math.cos(h)*w,vz=B*Math.cos(h*2+.6)*2*w*.9;
  const cap=atan2(-vx,-vz),q=angleDiff(cap,o.h),lent=min(1,(t-(o.t??t-.016))*3.4);o.t=t;o.h+=q*lent;f.position.set(x,y,z);f.rotation.set(0,o.h,clamp(-q*.25,-.25,.25));f.userData.vie.set(t*(k==='raie'?2.6:5.2)+i,k==='raie'?.16:.12+.10*min(1,abs(q)),clamp(q*.5,-.6,.6),.10+.10*sin(t*2.4+i))}
}
{const especeDe=c=>({0x2f6f8a:'maquereau',0xd9705a:'rouget',0x8a93a0:'bar',0x8fa9bd:'sardine',0x7f9db0:'dorade',0x6a7884:'sardine'})[c],bois=craft.fish
 craft.fish=(M,x,y,z,ry,L=.3,c=0x7f9db0,o={})=>{const id=o.espece||especeDe(c);return id?couche9(M,id,x,y-L*.1,z,ry,L*1.12,{...o,grille:c===0x6a7884}):bois(M,x,y,z,ry,L,c,o)}}
if(!R.software)coulisses.file.push(()=>{if(typeof aisance==='object')aisance.figurants.push(()=>vivant9('sardine',{fin:0}),()=>new T.Mesh(geo9('sardine',0),nacre9()))})
//@@ faubourg.js
'use strict'
{
 const avant=quarter;quarter='faubourg'
 const arriere=(M,w,h,r,{low=2.85,bois=oak,volet=null,fleur=null,style=0,porte=null,X=0,fenetre=null,pierre=0xcbb496,layer=grain.pierre,rez=true}={})=>{
  const n=max(1,Math.round((h-low)/2.6)),up=(h-low)/n
  if(rez){
   M.box(0,low/2,-.03,w+.08,low,.1,pierre,layer,{skip:'bu',fade:.66,dim:.84});M.box(0,.27,-.07,w+.18,.54,.2,0xa99078,grain.pierre,{skip:'bu',fade:.6})
   for(const s of [-1,1])for(let j=0;j<6;j++)M.box(s*(w/2-.1),.55+(low-.6)*(j+.5)/6,-.05,.32+(j%2)*.07,(low-.6)/6-.02,.13,limestone,grain.pierre,{skip:'b'})
   M.box(0,low+.03,-.11,w+.14,.22,.26,bois,grain.bois,{skip:'b'})
   if(porte!==null)M.at(0,0,-.05,0,()=>craft.door(M,X,.98,2.05,porte,r,{arch:style%2===0,lamp:true}))
   if(fenetre!==null)M.at(0,0,-.075,0,()=>craft.window(M,fenetre,1.62,.86,.92,r,{stone:true,shutter:volet,box:fleur}))
  }
  for(let f=1;f<n;f++)M.box(0,low+.07+f*up,-.1,w+.12,.17,.22,bois,grain.bois,{skip:'b'})
  for(let f=0;f<n;f++)M.at(0,0,-.02,0,()=>craft.frames(M,w,low+.14+f*up,up-.14,r,{wood:bois,shutter:volet,flower:f===0?fleur:null,style:style+f}))
 }
 const bucher=(M,x,k=6)=>{for(let i=0;i<4;i++)for(let j=0;j<k-i;j++)M.cyl(x+(j-(k-1-i)/2)*.27,.15+i*.235,-.42,.13,.13,.62,[0xa88462,0x94725a,0xb58c64][(i+j)%3],grain.ecorce,7,{rx:PI/2});for(const s of [-1,1])M.box(x+s*(k*.135+.08),.55,-.42,.08,1.1,.08,oak,grain.bois)}
 const derriere=(phi,R,w,h,mur,tuile,o)=>chantier(M=>{const r=dice(o.seed),D=5
  M.at(R*sin(phi),0,square.z+R*cos(phi),phi,()=>{
   M.at(0,0,D/2+.01,PI,()=>{
    arriere(M,w,h,r,{...o,X:-w*.2,fenetre:o.rez===false?null:w*.24})
    const q=craft.roof(new Mason(),w,D,2.6,tuile,()=>.5,{n:3,caps:false})
    M.at(0,h,0,0,()=>{craft.gableWall(M,w,2.6,q,-.01,mur,1);const Y=q.at(0)-.3,x1=w*.24;M.box(0,.07,-.05,w,.15,.1,o.bois,3,{skip:'b'});M.box(0,Y/2,-.045,.13,Y,.08,o.bois,3,{skip:'b'})
     for(const s of [-1,1]){const y=q.at(x1/q.W)-.1;M.box(s*x1,y/2,-.045,.11,y,.08,o.bois,3,{skip:'b'})}M.box(0,Y*.55,-.05,w*.44,.12,.09,o.bois,3,{skip:'b'});M.cyl(0,Y*.27+.06,-.06,.34,.34,.06,o.bois,3,16,{rx:PI/2});M.cyl(0,Y*.27+.06,-.075,.25,.25,.05,0x6f7d92,0,16,{rx:PI/2,glow:1})})
    if(o.lierre)craft.ivy(M,o.lierre*w*.4,.2,1.3,h*.62,r,0xf3a6c0);if(o.buches)bucher(M,o.buches*w*.27)
   })
   if(o.devant!==false)M.at(0,0,-D/2-.05,0,()=>arriere(M,w,h,r,{...o,porte:null,fenetre:0,fleur:null,style:o.style+2}))
   for(const s of o.cotes||[])M.at(s*(w/2+.01),0,0,-s*PI/2,()=>arriere(M,D,h,r,{...o,porte:null,fenetre:o.rez===false?null:0,fleur:null,style:o.style+1}))
  })
 })
 const mur=palette.mur,toit=palette.toit
 derriere(-2.236,29.9,6.65,8.59,mur[3],toit[3],{seed:302,bois:0x4d3a33,volet:0x2f7391,fleur:0xe8483f,style:2,porte:0x28506f,cotes:[-1,1],lierre:1,buches:-1})
 derriere(-2,27.9,4.88,7.06,mur[4],toit[4],{seed:303,bois:0x6b3a2a,volet:0xa03c33,fleur:0xf6c244,style:0,porte:0xa03c33,cotes:[-1,1],lierre:-1,low:2.7,pierre:0xb56a4c,layer:grain.brique})
 derriere(-1.059,30.92,5.93,8.24,mur[1],toit[5],{seed:304,bois:0x5a3626,volet:0x2f7391,fleur:0xffffff,style:3,porte:0x3f7d5a,cotes:[-1,1],lierre:1,buches:1})
 derriere(-.824,30.66,6.04,10.46,mur[2],toit[1],{seed:305,bois:0x46505f,volet:0xd59a38,fleur:null,style:1,cotes:[-1,1]})
 derriere(-.353,27.06,4.61,10.12,mur[4],toit[0],{seed:307,bois:0x4d3a33,volet:0xa03c33,fleur:null,style:0,cotes:[-1]})
 derriere(-.588,31.07,5.39,8.64,mur[3],toit[4],{seed:306,bois:0x5a3626,volet:0x6d4b8a,fleur:null,style:2,cotes:[-1]})
 quarter='bourg'
 derriere(-2.471,28,6.76,9.66,mur[2],toit[0],{seed:301,bois:0x5a3626,volet:0x3f7d5a,fleur:null,style:1,cotes:[1]})
 derriere(-2.706,29.68,4.62,8.31,mur[1],toit[2],{seed:308,bois:0x5a3626,volet:0x2f7391,fleur:null,style:3,cotes:[-1,1]})
 quarter='sente'
 derriere(2.706,28.13,5.3,9.26,mur[3],toit[4],{seed:324,bois:0x55603f,volet:0x3f7d5a,fleur:0xf6c244,style:2,porte:0x3f7d5a,cotes:[-1,1],lierre:-1,buches:1,devant:false})
 derriere(2.471,31.84,6.5,10.69,mur[2],toit[2],{seed:325,bois:0x5a3626,volet:0xa03c33,fleur:0xffffff,style:3,porte:0x28506f,cotes:[-1,1],lierre:1,buches:-1,devant:false})
 quarter='hauts'
 const haut=(phi,R,w,h,m,t,seed,bois,volet,cotes)=>derriere(phi,R,w,h,mur[m],toit[t],{seed,bois,volet,fleur:null,style:seed%4,rez:false,devant:false,cotes})
 haut(.588,28.51,5.8,9.43,1,0,315,0x5a3626,0x2f7391,[1]);haut(.824,30.47,6.71,10.07,2,3,316,0x6b3a2a,0x3f7d5a,[-1,1]);haut(1.059,26.73,6.32,7,3,2,317,0x46505f,0xa03c33,[-1,1])
 haut(2,25.81,5.66,9.13,0,5,321,0x5a3626,0x6d4b8a,[-1,1]);haut(2.236,29.32,6.26,9.24,1,3,322,0x4d3a33,0x2f7391,[-1,1]);haut(2.471,31.84,6.5,10.69,2,2,323,0x46505f,0xd59a38,[-1,1])
 quarter='faubourg'
 const cour=(phi,w,d,rez,bois,volet,fleur,seed,flanc)=>chantier(M=>{const r=dice(seed),W=w+.17,h=rez+2.7;around(M,phi,()=>{
  M.at(0,0,d+.02,PI,()=>{if(stores.find(s=>s.phi===phi)?.murs?.haut==='gradins')for(const x of [-1,1])craft.window(M,x*w*.22,rez+1.5,.9,1.3,r,{stone:true,shutter:volet,box:x<0?0xf6c244:null});else arriere(M,W,h,r,{low:rez+.1,bois,volet,fleur,style:seed%4,rez:false});craft.window(M,-w*.24,1.7,.8,.9,r,{stone:true,shutter:volet});craft.door(M,w*.2,.98,2.05,volet,r,{arch:false,lamp:true})})
  if(flanc)M.at(flanc*(W/2+.03),0,d/2-.12,-flanc*PI/2,()=>{arriere(M,d+.24,h,r,{low:rez+.1,bois,volet,fleur,style:(seed+1)%4,rez:false});for(const s of [-1,1])craft.window(M,s*d*.24,1.75,.82,1,r,{stone:true,shutter:volet,box:s>0?fleur:null})})
 })})
 cour(-1.16,5.6,4.8,3.25,pick(palette.bois,21),0x6d4b8a,0xf59ab8,21,-1)
 cour(-1.97,4.9,4.8,3.25,pick(palette.bois,30),0x3f7d5a,0xf6c244,30,1)
 cour(-.84,5.2,5,2.95,0x46505f,0x28506f,0xf59ab8,7,0);cour(-2.3,5.6,4.8,3.25,pick(palette.bois,26),0xa03c33,null,26,0)
 chantier(M=>{const r=dice(88)
  for(const [a,b] of [[[-23.4,2.35,60.2],[-23.6,2.35,63]],[[-24.8,2.3,72.9],[-22.2,2.3,76]]]){for(const p of [a,b]){M.box(p[0],p[1]/2,p[2],.1,p[1]+.1,.1,0x7a4d2c,3,{fade:.6});M.box(p[0],p[1]-.02,p[2],.09,.09,.7,0x7a4d2c,3)}craft.laundry(M,a,b,r)}
  for(const [x,z] of [[-25.2,74.4],[-25.2,75.6],[-26.2,59.4],[-26.2,60.6]]){M.box(x,.09,z,1.5,.2,.8,0x7a5a40,grain.terre??0,{fade:.7});for(let i=0;i<5;i++)futaie.boule(M,x-.6+i*.3,.28+.04*(i%2),z+r(-.18,.18),.14,.15,.14,[0x7fae4a,0x5f8f3f,0x93b355][i%3],5)}
  for(const [x,z] of [[-26.9,72.3],[-27,73.3]]){M.box(x,.3,z,.5,.08,.5,0x7a4d2c,3);M.lathe(x,.34,z,[[.24,0],[.27,.16],[.24,.36],[.14,.5],[0,.55]],0xe0bd6a,9,11);M.cyl(x-.24,.46,z,.05,.05,.04,0x2a2430,0,8,{rz:PI/2})}
  craft.tree(M,-22.2,60.3,.74,r,0x86ad4e,0xf7c6d8,false);craft.tree(M,-26.6,76.4,.7,r,0x74a046,0xf6e7a0,false)
 })
 quarter=avant
}
//@@ gestes.js
'use strict'
const gestes={
 plongeant:{name:'Plongeant',d:1.42,at:[.47,.6],dmg:1.4,reach:0,arc:.74,push:1.1,sway:1,guard:1.6,step:[.4,.56,3.3],trail:[.4,.62]},
 fauche:{name:'Fauche',d:1.2,at:[.42,.58],dmg:1.1,reach:.08,arc:.5,push:.8,sway:0,guard:1.1,step:[.3,.54,2.8],trail:[.38,.62]},
 revers:{name:'Revers',d:1.16,at:[.4,.57],dmg:1.1,reach:.1,arc:.36,push:1.25,sway:0,guard:1,step:[.28,.52,3.4],trail:[.36,.6]},
 appuye:{name:'Appuyé',d:1.5,at:[.38,.54],dmg:1.3,reach:0,arc:.7,push:1.2,sway:1,guard:1.7,step:[.3,.46,5.4],trail:[.32,.56],hold:.3},
 tete:{name:'Tête',d:1.35,at:[.42,.58],dmg:1,reach:.05,arc:.6,push:1.7,sway:1,guard:1,step:[.3,.52,3.6],trail:[2,2]}}
const styles=['','plongeant','fauche','revers','appuye','tete']
const masters={
 hands:{name:'Uppercut',pose:'uppercut',reach:.05,step:4.2},
 sword:{name:'Estoc',pose:'estoc',reach:.5,step:5.6},
 sun:{name:'Rai d\u2019or',pose:'estoc',reach:.6,step:6},
 spear:{name:'Percée',pose:'estoc',reach:.45,step:6.2},
 axe:{name:'Tourbillon',pose:'tourbillon',reach:.16,step:2.7,arc:-1.1},
 hammer:{name:'Tonnerre',pose:'tonnerre',reach:-9,step:2.6,dmg:.84}}
const armless=p=>!!p.corps&&p.corps.perdu.has('brasG')&&p.corps.perdu.has('brasD')
fight.reach=p=>{const x=typeof allonge==='object'&&allonge.on&&porteeMax(p.weapon,clef9(p));if(x)return x;const g=gestes[p.geste],m=p.geste==='appuye'?masters[p.weapon]:null;return weaponStats[p.weapon].reach+(m?m.reach*(.55+.45*(p.charge||0)):g?g.reach:0)}
fight.power=q=>q.k!=='hit'||!q.geste?1:q.geste==='appuye'?(gestes.appuye.dmg+.9*(q.charge||0))*(masters[q.weapon].dmg||1):gestes[q.geste].dmg
fight.sway=q=>q.k==='hit'&&q.geste?gestes[q.geste].sway:0
fight.steady=(p,q,kind)=>p.k==='hit'&&p.geste==='appuye'&&kind==='hit'&&!(q.k==='hit'&&q.geste)&&(!p.held||p.weapon==='hammer'||p.weapon==='axe')&&p.balance<4
fight.step=(p,u,d)=>{
 if(p.held){if(p===a){const c=controls();move(p,c.dir,1.55*c.strength*d*(fight.pace?.(p)??1))}else if(bot&&!wire&&dist(p,a)>1.9)return 1.1;return 0}
 const g=gestes[p.geste],s=g.step;return u>s[0]&&u<s[1]&&!p.done?p.geste==='appuye'?masters[p.weapon].step*(.75+.4*(p.charge||0)):s[2]:0
}
function setStyle(p,k,side){
 const g=gestes[k],spent=p.u*p.d;keepPose(p)
 Object.assign(p,{geste:k,cote:side||(k==='fauche'?-(p.swept||1):0),whoosh:false,charge:0,span:0,d:weaponStats[p.weapon].duration*g.d,held:k==='appuye'?g.hold:0})
 if(k==='fauche')p.swept=p.cote
 p.u=min(g.at[0]-.2,.8*spent/p.d);signal('style',{p,k,side:p.cote})
}
fight.strike=p=>{
 const g=armless(p)?{k:'tete'}:p.next||(p===b&&bot&&!wire?rivalStyle(p,other(p)):null);p.next=null;p.cote=0;p.span=0
 if(g){p.u=0;setStyle(p,g.k,g.side)}
 else if(p===a&&touch&&!touch.done)p.held=.25
}
fight.call=(k,side=0)=>{
 if(roam?.active||paused||closing>0||ended||a.carry||a.air||['hold','held','fall'].includes(a.k)||wire&&t<wire.hold||pointerGuard())return
 if(a.k==='hit'&&!a.done&&!armless(a)&&(a.held||(!a.geste||a.art)&&a.u<.27)){setStyle(a,k,side);return}
 a.next={k,side}
 if(!a.k)act(a,'hit');else buffered={key:'hit',until:t+.74}
}
let touch=null
fight.press={
 down(id,x,y){if(!touch)touch={id,x,y,done:false}},
 move(id,x,y){
  if(!touch||touch.id!==id)return false
  const dx=x-touch.x,dy=y-touch.y;if(touch.done||!(hypot(dx,dy)>22))return true
  touch.done=true;if(abs(dy)>abs(dx))fight.call(dy<0?'plongeant':'fauche');else fight.call('revers',dx<0?-1:1)
  return true
 },
 up(id){if(touch?.id===id)touch=null},
 clear(){touch=null;if(a.held)Object.assign(a,{held:0,charge:0})},
 cancel(){if(a.k!=='hit'||!a.held||a.geste!=='appuye')return false;Object.assign(a,{k:'',u:0,held:0,charge:0});act(a,'evade');return true}
}
fight.label=()=>armless(a)?'Tête':a.k==='hit'&&a.geste?a.geste==='appuye'?masters[a.weapon].name:gestes[a.geste].name:''
function holdStrike(p,d){
 p.span=(p.span||0)+(p.u>=p.held-.001?d:0)
 const far=wire&&p===b,down=p===a?!!touch&&!touch.done:far?!!wire.held:t<p.letGo
 if(!p.geste){if(!down)p.held=0;else if(p.span>.12)setStyle(p,'appuye',0);return}
 p.dir=angle(p,other(p));if(p.u<p.held-.001)return
 const plein=fight.fonce?.(p)??1;p.charge=min(clamp(p.span/.85),plein);if(down&&p.span<(plein<1?.85*plein+.35:1.5))return
 if(far&&wire.charge>=0)p.charge=wire.charge
 p.held=0;fight.remue?.('lache',p,p.charge)||foley(1700,240,.2,.2+.16*p.charge);signal('release',{p})
}
const rest9={p:[0,0,0],r:[0,0,0],a:[-.544,.165,-.37],b:[.558,.055,-.292],d:[.299,.427,-.853],q:[0],s:[0,0,0,0],o:[0],g:[.156],w:[0]}
const film=(...keys)=>{let was={...rest9};const out=[{u:0,...rest9}];for(const [u,k,fast] of keys){was={...was};for(const n in k)was[n]=Array.isArray(k[n])?k[n]:[k[n]];out.push({u,fast,...was})}out.push({u:1,...rest9,o:was.o});return out}
const films={
 plongeant:film([.18,{p:[0,-.06,.04],r:[.1,-.12,0],a:[-.5,.3,-.45],b:[.62,.7,.02],d:[.15,.93,.33],q:1,s:[0,0,0,.05]}],[.42,{p:[0,.07,.06],r:[.32,-.2,-.04],a:[-.54,.52,-.5],b:[.57,1.07,.12],d:[-.12,.5,.86],s:[0,.1,0,.14]}],
  [.5,{p:[0,-.05,-.16],r:[-.26,.02,0],a:[-.6,.2,-.2],b:[.36,.86,-.55],d:[-.1,.5,-.86],s:[-.02,.2,.04,-.3]},1],[.56,{p:[0,-.17,-.26],r:[-.52,.1,.02],a:[-.62,.05,-.05],b:[.2,.36,-.76],d:[-.05,-.14,-.99],g:.06},1],[.64,{p:[0,-.25,-.28],r:[-.7,.12,.02],b:[.17,.08,-.68],d:[-.03,-.5,-.86],g:.015}],[.8,{p:[0,-.22,-.24],r:[-.6,.1,.02],b:[.19,.1,-.66],d:[-.02,-.46,-.88]}]),
 fauche1:film([.22,{p:[.02,-.14,.02],r:[-.12,-.55,0],a:[-.45,.3,-.5],b:[.72,.02,.02],d:[.8,-.12,.2]}],[.38,{p:[.04,-.25,0],r:[-.2,-.8,-.05],a:[-.4,.35,-.55],b:[.74,-.02,.14],d:[.86,-.2,.46],s:[0,-.05,.05,.1],g:.09}],
  [.49,{p:[0,-.3,-.12],r:[-.28,.1,0],b:[.32,-.1,-.7],d:[.05,-.2,-.98],s:[-.06,.14,.05,-.28]},1],[.58,{p:[-.03,-.28,-.1],r:[-.2,.85,.05],a:[-.6,.12,-.1],b:[-.2,-.02,-.6],d:[-.93,-.16,-.3]},1],[.72,{p:[-.03,-.2,-.05],r:[-.12,.95,.05],b:[-.28,.06,-.5],d:[-.96,-.05,.05]}]),
 fauche2:film([.22,{p:[-.02,-.14,.02],r:[-.12,.5,0],a:[-.6,.25,-.2],b:[-.2,.1,-.5],d:[-.8,-.05,-.3]}],[.38,{p:[-.04,-.25,0],r:[-.2,.85,.05],a:[-.66,.2,0],b:[-.34,.06,-.42],d:[-.92,-.12,.35],s:[-.05,.1,0,-.05],g:.09}],
  [.49,{p:[0,-.3,-.12],r:[-.28,-.05,0],b:[.3,-.1,-.72],d:[0,-.2,-.98],s:[-.05,.2,.06,-.24]},1],[.58,{p:[.03,-.28,-.1],r:[-.2,-.8,-.05],a:[-.46,.3,-.46],b:[.74,-.02,-.3],d:[.93,-.16,-.3]},1],[.72,{p:[.03,-.2,-.05],r:[-.1,-.9,-.05],b:[.78,.04,-.1],d:[.97,-.05,.1]}]),
 revers1:film([.2,{p:[.05,-.03,.04],r:[.1,-.6,-.05],a:[-.42,.35,-.5],b:[.78,.4,0],d:[.75,.45,.3]}],[.36,{p:[.08,-.04,.08],r:[.12,-1,-.08],a:[-.36,.4,-.56],b:[.8,.5,.16],d:[.62,.42,.66],s:[0,0,.08,.16]}],
  [.47,{p:[-.02,-.1,-.16],r:[-.14,.05,.04],b:[.34,.42,-.78],d:[.05,.06,-1],s:[-.04,.12,.02,-.34]},1],[.57,{p:[-.08,-.12,-.16],r:[-.2,1,.1],a:[-.66,.15,.05],b:[-.3,.34,-.56],d:[-.97,-.02,-.22]},1],[.72,{p:[-.08,-.09,-.1],r:[-.12,1.12,.1],b:[-.36,.3,-.42],d:[-.98,-.05,.2]}]),
 revers2:film([.2,{p:[-.05,-.03,.04],r:[.06,.6,.05],a:[-.62,.2,-.1],b:[-.22,.5,-.55],d:[-.75,.4,-.3]}],[.36,{p:[-.08,-.05,.06],r:[.1,.95,.08],a:[-.68,.14,.1],b:[-.36,.56,-.42],d:[-.8,.42,.42],s:[-.06,.14,0,0]}],
  [.47,{p:[.02,-.1,-.16],r:[-.14,-.05,-.04],b:[.3,.46,-.8],d:[0,.06,-1],s:[-.04,.2,.04,-.3]},1],[.57,{p:[.08,-.12,-.14],r:[-.2,-.95,-.1],a:[-.4,.3,-.5],b:[.84,.4,-.2],d:[.97,-.02,-.2]},1],[.72,{p:[.08,-.09,-.08],r:[-.1,-1.08,-.1],b:[.88,.34,0],d:[.96,-.04,.28]}]),
 estoc:film([.14,{p:[0,-.06,.06],r:[.02,-.5,0],a:[-.42,.36,-.62],b:[.66,.28,.06],d:[.06,.1,-.99],q:.6}],[.3,{p:[.02,-.15,.16],r:[.05,-.85,-.04],a:[-.34,.42,-.66],b:[.62,.3,.3],d:[0,.05,-1],q:1,s:[-.02,-.22,.06,.3]}],
  [.4,{p:[0,-.16,-.2],r:[-.22,.1,0],a:[-.6,.25,-.15],b:[.3,.42,-.86],d:[0,.02,-1],s:[0,.32,0,-.42]},1],[.5,{p:[0,-.19,-.34],r:[-.34,.36,.02],a:[-.7,.15,.15],b:[.08,.44,-1.03],d:[0,0,-1]}],[.62,{p:[0,-.18,-.3],r:[-.3,.3,.02],b:[.12,.42,-.98]}],[.82,{p:[0,-.09,-.1],r:[-.1,0,0],a:[-.56,.2,-.3],b:[.42,.18,-.56],d:[.16,.24,-.95],q:.4,s:[0,.1,0,-.12]}]),
 tourbillon:film([.14,{p:[.03,-.06,.05],r:[0,-.7,-.05],a:[-.4,.4,-.58],b:[.76,.3,.05],d:[.8,.2,.4]}],[.3,{p:[.06,-.14,.1],r:[.02,-1.15,-.1],a:[-.34,.42,-.62],b:[.8,.34,.2],d:[.5,.1,.86],s:[0,-.1,.08,.16]}],
  [.42,{p:[0,-.12,-.05],r:[-.12,-.25,.06],a:[-.74,.3,.02],b:[.58,.4,-.62],d:[.24,.02,-.97],s:[-.04,0,.04,0],o:2.4},1],[.53,{p:[0,-.12,-.05],r:[-.12,-.1,.06],b:[.5,.4,-.7],d:[.18,.02,-.98],o:4.9}],[.63,{p:[-.03,-.14,-.08],r:[-.14,.55,.08],a:[-.66,.2,0],b:[-.02,.34,-.72],d:[-.7,-.03,-.7],o:tau}],[.78,{p:[-.03,-.1,-.05],r:[-.08,.7,.06],b:[-.14,.26,-.6],d:[-.86,-.06,-.4]}]),
 tonnerre:film([.16,{p:[0,-.1,.04],r:[.06,-.25,0],a:[-.5,.34,-.5],b:[.64,.55,.04],d:[.2,.86,.4],q:1}],[.3,{p:[0,.05,.1],r:[.42,-.16,0],a:[-.5,.64,-.44],b:[.52,1.13,.16],d:[-.15,.42,.9],s:[-.03,.12,.03,.18]}],
  [.38,{p:[0,.27,-.04],r:[.2,0,0],a:[-.5,.62,-.42],b:[.5,1.14,-.1],d:[-.1,.86,.5]},1],[.46,{p:[0,-.3,-.3],r:[-.76,.08,0],a:[-.28,.1,-.62],b:[.13,.1,-.74],d:[-.02,-.6,-.8],s:[-.05,.24,.05,-.36],g:-.06},1],[.66,{p:[0,-.31,-.3],r:[-.8,.08,0]}],[.84,{p:[0,-.16,-.12],r:[-.3,0,0],a:[-.5,.16,-.4],b:[.3,.1,-.52],d:[.1,-.1,-.99],g:.1,s:[0,.08,0,-.1]}]),
 pique:film([.18,{p:[0,-.04,.05],r:[.08,-.4,0],a:[-.48,.42,-.56],b:[.66,.66,.06],d:[.02,.12,-.99],q:.5}],[.42,{p:[0,.05,.07],r:[.22,-.4,0],a:[-.5,.55,-.6],b:[.62,1,.12],d:[-.06,-.12,-.99],s:[0,.1,0,.18]}],[.53,{p:[0,-.1,-.26],r:[-.4,.2,0],a:[-.62,.2,-.1],b:[.24,.74,-.84],d:[-.03,-.24,-.97],s:[0,.22,.03,-.34]},1],[.64,{p:[0,-.16,-.28],r:[-.5,.24,0],b:[.2,.52,-.86],d:[-.02,-.38,-.92],g:.05}],[.8,{p:[0,-.12,-.18],r:[-.34,.1,0],b:[.3,.4,-.72],d:[.05,-.2,-.98]}]),
 poings:film([.2,{p:[0,-.05,.04],r:[.1,0,0],a:[-.52,.62,-.3],b:[.52,.62,-.3]}],[.42,{p:[0,.08,.05],r:[.32,0,0],a:[-.52,1.02,-.04],b:[.52,1.02,-.04],s:[0,.1,0,.1]}],[.53,{p:[0,-.16,-.26],r:[-.6,0,0],a:[-.15,.36,-.95],b:[.15,.36,-.95],s:[0,.22,0,-.26]},1],[.68,{p:[0,-.22,-.26],r:[-.7,0,0],a:[-.15,.1,-.8],b:[.15,.1,-.8]}]),
 balayage:film([.3,{p:[-.06,-.16,.04],r:[.06,-.6,.08],a:[-.5,.42,-.42],b:[.5,.36,-.36]}],[.44,{p:[-.08,-.3,.12],r:[.28,.05,.2],a:[-.62,.3,-.1],b:[.56,.2,.12],w:1},1],[.58,{p:[-.08,-.3,.1],r:[.26,.7,.2],w:.9}],[.76,{p:[-.04,-.16,.04],r:[.1,.4,.06],w:0}]),
 crochet1:film([.36,{p:[.04,-.06,.06],r:[.05,-.9,0],a:[-.3,.55,-.5],b:[.74,.42,.06],s:[0,0,.05,.12]}],[.47,{p:[-.02,-.08,-.16],r:[-.1,.4,.05],b:[.12,.5,-1],s:[0,.1,0,-.26]},1],[.58,{p:[-.04,-.08,-.14],r:[-.1,.95,.08],b:[-.3,.46,-.74]}]),
 crochet2:film([.36,{p:[-.04,-.06,.06],r:[.05,.9,0],a:[-.74,.42,.06],b:[.3,.55,-.5],s:[-.05,.12,0,0]}],[.47,{p:[.02,-.08,-.16],r:[-.1,-.4,-.05],a:[-.12,.5,-1],s:[0,-.26,0,.1]},1],[.58,{p:[.04,-.08,-.14],r:[-.1,-.95,-.08],a:[.3,.46,-.74]}]),
 uppercut:film([.3,{p:[.04,-.28,.08],r:[-.22,-.75,-.1],a:[-.3,.52,-.5],b:[.56,-.06,.06],s:[0,-.1,.05,.18]}],[.42,{p:[0,.02,-.2],r:[.08,.25,0],b:[.12,.5,-1],s:[0,.1,0,-.24]},1],[.52,{p:[0,.13,-.2],r:[.3,.6,.05],b:[.02,1.02,-.86]}],[.68,{p:[0,.06,-.12],r:[.18,.4,.03],b:[.12,.86,-.7]}]),
 tete:film([.34,{p:[0,.03,.14],r:[.46,0,0],s:[0,.14,0,.14]}],[.48,{p:[0,-.08,-.36],r:[-.66,0,0],s:[0,.14,0,-.2]},1],[.62,{p:[0,-.08,-.3],r:[-.5,0,0]}])}
function filmOf(p){
 const k=p.geste,bare=p.weapon==='hands',one=p.cote>=0?1:2
 return k==='tete'?films.tete:k==='appuye'?films[masters[p.weapon].pose]:k==='plongeant'?bare?films.poings:p.weapon==='spear'?films.pique:films.plongeant:k==='fauche'?bare?films.balayage:films['fauche'+one]:bare?films['crochet'+one]:films['revers'+one]
}
const reel9={pos:V(),rot:V(),A:V(),B:V(),D:V(),E:V(),feet:[0,0,0,0],tour:0,gap:.156,sweep:0,w:1}
const spin9=(v,h)=>{const s=sin(h),c=cos(h),x=v.x;v.x=x*c+v.z*s;v.z=v.z*c-x*s;return v}
function keepPose(p){if(!p.seen9)return;p.from9??={A:V(),B:V(),D:V()};for(const k of 'ABD')p.from9[k].copy(p.seen9[k]);p.melt=1}
function keyPose(p){
 const keys=filmOf(p),o=reel9,u=p.u;let i=1;while(i<keys.length-1&&u>keys[i].u)i++
 const k=keys[i-1],q=keys[i],s=clamp((u-k.u)/(q.u-k.u)),e=q.fast?s*s*(1.6-.6*s):ease(s),m=n=>mix(k[n][0],q[n][0],e),v=(n,out)=>out.set(mix(k[n][0],q[n][0],e),mix(k[n][1],q[n][1],e),mix(k[n][2],q[n][2],e))
 v('p',o.pos);v('r',o.rot);v('a',o.A);v('b',o.B);v('d',o.D).normalize();for(let j=0;j<4;j++)o.feet[j]=mix(k.s[j],q.s[j],e)
 o.tour=m('o');o.gap=m('g');o.sweep=m('w');o.w=min(1,u/.1)*min(1,(1-u)/.12)
 if(p.held&&p.geste==='appuye'){const z=.012*(.4+p.charge);o.B.x+=z*sin(t*61);o.B.y+=z*sin(t*73);o.pos.y-=.03*p.charge;o.rot.y*=1+.12*p.charge}
 p.seen9??={A:V(),B:V(),D:V()}
 if(p.melt>0&&p.from9){const f=ease(p.melt);o.A.lerp(p.from9.A,f);o.B.lerp(p.from9.B,f);o.D.lerp(p.from9.D,f).normalize()}
 for(const n of 'ABD')p.seen9[n].copy(o[n])
 const lie=m('q');o.E.set(-o.D.z*(1-lie),-o.D.z*lie,o.D.x*(1-lie)+o.D.y*lie)
 if(p.gaucher){o.D.x*=-1;o.E.x*=-1;const [x,z,X,Z]=o.feet;o.feet[0]=-X;o.feet[1]=Z;o.feet[2]=-x;o.feet[3]=z;o.tour*=-1}
 spin9(o.D,p.h+o.tour);spin9(o.E,p.h+o.tour);return o
}
let rivalHeat=1.1,rivalWise=.24
const tastes={axe:{appuye:1.6,plongeant:1.3},spear:{appuye:2,revers:.6},hammer:{appuye:3.4,plongeant:1.2},sun:{appuye:1.4},sword:{},hands:{revers:1.3}}
function rivalStyle(p,q){
 const taste={...tastes[p.weapon],...manner?.gout},m=(manner?.wit??(skill<.5?.25:.7)),c=q.corps,w={'':3.6,plongeant:.85*m,fauche:.7*m,revers1:.55*m,revers2:.55*m,appuye:.62*m}
 for(const k in taste)if(k==='revers'){w.revers1*=taste[k];w.revers2*=taste[k]}else w[k]*=taste[k]
 if(q.guarding){w.appuye*=2;w.plongeant*=1.7}
 const hot=q.k==='hit'||t-(q.lastStrike??-9)<rivalHeat;if(hot){w.plongeant*=.22;w.appuye*=.22;w.fauche*=.5;w.revers1*=.5;w.revers2*=.5}else if(q.k==='hurt'){w.plongeant*=1.8;w.appuye*=1.4}
 if(q.k==='rush')w.fauche*=2.4;if(q.k==='evade'){w.revers1*=2;w.revers2*=2}
 if(energie.on)for(const k in w)if(prixDe(p,'hit',k.startsWith('revers')?'revers':k,.4)>p.tenue)w[k]*=1-min(.94,.95*skill)
 if(c){w.revers2*=1+.9*c.coups.brasD;w.revers1*=1+.9*c.coups.brasG;w.fauche*=1+.7*max(c.coups.jambeG,c.coups.jambeD);if(c.fer.tete<=0)w.plongeant*=1.5}
 let r=Math.random()*Object.values(w).reduce((s,x)=>s+x,0);for(const k in w)if((r-=w[k])<0){
  if(!k)return null
  if(k==='appuye')p.letGo=t+weaponStats[p.weapon].duration*gestes.appuye.d*.3+(.18+.55*Math.random())*(manner?.calm||1)
  return k==='revers1'?{k:'revers',side:1}:k==='revers2'?{k:'revers',side:-1}:{k}
 }
 return null
}
fight.wary=(p,q,L)=>{
 const care=fight.tend?.(p,q,L);if(care)return true
 if(q.k!=='hit'||!q.geste)return undefined
 const slam=q.geste==='appuye'&&q.weapon==='hammer'
 if(L>(slam?4.6:fight.reach(q)+1))return false
 if(q.held){
  if(q.geste==='appuye'&&q.span>.2&&p.saw!==q.act){p.saw=q.act;const r=Math.random();if(r<.34*skill)p.wait=0;else if(r<.6*skill){p.orbit=Math.random()<.5?-1:1;act(p,'evade');p.wait=.1}}
  return false
 }
 const left=(gestes[q.geste].at[0]-q.u)*q.d;if(q.done||left>.2||left<0||p.read===q.act)return false
 p.read=q.act;if(t-p.hitAt>2.4)p.pressure=0
 if(!slam&&rivalPlan?.(p,q,'defend')==='parry'){p.sharp=true;p.guardUntil=t+.3;p.wait=.16;return true}
 const sure=([.14,.32,.55,.72][min(3,p.pressure)]+(chain>2&&q.geste==='revers'&&q.cote<0?rivalWise:0))*skill*(manner?.guard??1);if(Math.random()>=sure)return false
 if(slam||armless(p)){p.orbit=Math.random()<.5?-1:1;act(p,'evade');p.wait=.06;return false}
 p.guardUntil=t+.42;p.wait=.16;return true
}
let glint=null
if(!R.software){glint=new T.Sprite(new T.SpriteMaterial({map:softDot(),color:0xfff3c4,transparent:true,depthTest:false,depthWrite:false,blending:T.AdditiveBlending}));glint.visible=false;glint.renderOrder=5;world.add(glint)}
function softDot(){const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d'),r=g.createRadialGradient(32,32,1,32,32,31);r.addColorStop(0,'#fff');r.addColorStop(.3,'#fffd');r.addColorStop(.55,'#fff5');r.addColorStop(1,'#fff0');g.fillStyle=r;g.fillRect(0,0,64,64);return softDot.map??=new T.CanvasTexture(c)}
let lastStyle='',serial=0
listeners.push((name,e)=>{
 if(name==='act'&&e.p===a&&e.k==='hit'){serial=chain;const k=a.geste||'';if(k!==lastStyle)chain=1;if(k)lastStyle=k;else a.plain=true}
 if(name==='style'&&e.p===a&&a.plain){a.plain=false;chain=e.k===lastStyle?serial:1;lastStyle=e.k}
 if(name==='tick'&&a.plain&&a.k!=='hit'){a.plain=false;lastStyle=''}
 if(name==='round'||name==='town'){lastStyle='';touch=null;for(const p of fighters)Object.assign(p,{next:null,held:0,charge:0,geste:null,melt:0,letGo:0,read:0,saw:0,swept:0})}
 if(name==='tick'){
  for(const p of fighters){if(p.melt>0)p.melt=max(0,p.melt-e.d/.1);if(p.k==='hit'&&p.held)holdStrike(p,e.d);else if(p.k!=='hit'){p.held=0;p.charge=0}}
  if(glint){const p=[b,a].find(p=>p.k==='hit'&&(p.geste==='plongeant'&&p.u>.3&&p.u<.46||p.geste==='appuye'&&p.u>.24&&(p.held||p.u<.36))&&p.sword.visible);glint.visible=!!p
   if(p){const s=p.held?.3+.5*p.charge+.05*sin(t*40):.55*sin(PI*clamp((p.u-.3)/.16));p.sword.localToWorld(glint.position.set(0,0,-({spear:2,hammer:1,axe:1.1}[p.weapon]||1.3)));glint.scale.setScalar(max(.01,s));glint.material.color.setHex(p.held&&p.charge>=1?0xffb23c:0xfff3c4)}}
 }
})
tells.push(o=>{o.m=a.k==='hit'?styles.indexOf(a.geste||'')*(a.cote<0?-1:1):0;o.i=a.held&&a.geste?-1:Math.round((a.charge||0)*10)})
hears.push((d,w)=>{
 const k=styles[abs(d.m)|0];w.held=d.i===-1;w.charge=finite(d.i,10)&&d.i>=0?d.i/10:-1
 if(d.k!=='hit'||!k||k==='tete')return
 const side=d.m<0?-1:1;if(d.c!==w.c)b.next={k,side};else if(b.k==='hit'&&!b.done&&b.geste!==k)setStyle(b,k,side)
})
const hints=[['geste','Glisse depuis Frappe : d\u2019autres coups']],met9=keep.get('appris',{});let hintIn=0
const learn9=(k,n=2)=>{if((met9[k]||0)<n){met9[k]=n;keep.set('appris',met9)}}
listeners.push((name,e)=>{
 if(name==='style'&&e.p===a)learn9('geste')
 if(name==='round')hintIn=2
 if(name!=='tick'||hintIn<=0||(hintIn-=e.d)>0||roam.active||wire||school||closing>0||ended)return
 if(msg>0||a.k){hintIn=.4;return}
 const seen=h=>met9[h[0]]||0,h=hints.filter(h=>seen(h)<2&&h[2]?.()!==false).sort((x,y)=>seen(x)-seen(y))[0]
 if(h){learn9(h[0],seen(h)+1);say(h[1],2.8);hintIn=12}
})
//@@ blessures.js
'use strict'
const places={tete:{name:'Tête',fer:5,y:1.66},torse:{name:'Torse',fer:6,y:1.2},brasG:{name:'Bras gauche',fer:4.5,y:1.14},brasD:{name:'Bras droit',fer:4.5,y:1.14},jambeG:{name:'Jambe gauche',fer:3,y:.44},jambeD:{name:'Jambe droite',fer:3,y:.44}}
const spots9=Object.keys(places),members=spots9.slice(2)
const toll={hands:.25,sword:1,sun:1.3,spear:.8,axe:1.5,hammer:2.5},blades=new Set(['sword','sun','axe']),blunt={kick:.4,rush:.5,slam:.7,barrel:1.4,onde:1.1,lutte:2.3}
const bleedEvery=7,bandage=3,referme=12
let gore=keep.get('sang',true)!==false
const hasShield=p=>p.ecu??p.armed
const newBody=p=>({fer:Object.fromEntries(spots9.map(z=>[z,p.outfit==='armure'?places[z].fer:0])),coups:Object.fromEntries(spots9.map(z=>[z,0])),perdu:new Set(),jambe:0,sang:0,plaie:'torse',calme:0,gouttes:0,boite:0})
const armsLeft=p=>p.corps?2-p.corps.perdu.has('brasG')-p.corps.perdu.has('brasD'):2,manchot=p=>armsLeft(p)===1,sansbras=p=>armsLeft(p)===0
function mend(p){p.corps=newBody(p);p.ecu=null;p.gaucher=false;p.sonne=0;p.daze=0;p.sure=0;p.hands[1].hand.add(p.sword);signal('mend',{p});showBody(p)}
function zoneHit(p,q,kind,h){
 const side=(c,l)=>l+(c*cos(p.h-h)>0?'D':'G'),turn=q.cote||(q.second?-1:1)
 if(kind==='barrel')return p.act%2?'tete':'torse'
 if(kind==='onde')return side(p.act%2?1:-1,'jambe')
 if(kind!=='hit')return 'torse'
 if(q.k==='hit'&&q.geste)switch(q.geste){
  case 'plongeant':return 'tete'
  case 'fauche':return side(turn,'jambe')
  case 'revers':return side(turn,'bras')
  case 'appuye':return q.weapon==='hammer'?'tete':'torse'
  case 'tete':return 'tete'}
 if(p.k==='hit'&&p.u<.56&&!p.corps?.perdu.has('brasD'))return 'brasD'
 const n=(q.act||0)%6;return n===1?side(turn,'bras'):n===2?'tete':n===4?side(-turn,'bras'):n===5?side(turn,'jambe'):'torse'
}
fight.spot=(p,q,kind,h)=>{
 const c=p.corps;if(!c||kind==='shove')return null
 let z=zoneHit(p,q,kind,h);if(c.perdu.has(z))z=z.startsWith('jambe')?z==='jambeG'?'jambeD':'jambeG':'torse'
 const nu=c.fer[z]<=0,sharp=kind==='hit'&&(blades.has(q.weapon)||q.weapon==='spear')
 return {z,nu,y:places[z].y,fx:kind==='rush'?'dust':!nu?'block':sharp&&gore?'blood':'mild'}
}
fight.guard=(p,q,kind)=>(kind==='hit'&&q.k==='hit'&&q.geste?gestes[q.geste].guard*(q.geste==='appuye'?.75+.55*(q.charge||0):1):1)*(!p.corps||hasShield(p)||p.armed&&manchot(p)?1:p.armed?1.35:1.15)
const mine9=p=>!(wire&&p===b)
function erode(p,z,load,info){
 const c=p.corps,was=c.fer[z];c.fer[z]=max(0,+(was-load).toFixed(2));if(c.fer[z]<.12)c.fer[z]=0
 signal('dent',{p,z,load,was,...info});if(!c.fer[z])signal('bare',{p,z,...info})
}
function gash(p,z,info={}){
 const c=p.corps;if(c.perdu.has(z))return
 const limb=members.includes(z),leg=z.startsWith('jambe'),bras=limb&&!leg,jamais=!limb||leg&&!!c.jambe,spared=jamais||bras&&!info.geste
 c.coups[z]=min(spared?2:3,c.coups[z]+1);if(bras)(c.quand??={})[z]=t;signal('cut',{p,z,n:c.coups[z],...info})
 if(z==='tete')p.daze=max(p.daze||0,.6)
 if(!spared&&c.coups[z]>=3)sever(p,z,info)
 else if(!jamais&&c.coups[z]===2)say(p===a?places[z].name+' : protège-'+(leg?'la':'le'):leg?'Encore un coup sur cette jambe !':'Un coup dirigé sur ce bras !',1.2)
}
function sever(p,z,info={}){
 const c=p.corps;c.perdu.add(z)
 if(z==='jambeG')c.jambe=-1;if(z==='jambeD')c.jambe=1
 if(z==='brasG'){if(p.gaucher){fight.unhand?.(p,info.h??p.h,2.4);p.gaucher=false}else if(hasShield(p)){p.ecu=false;signal('shield',{p,...info})}}
 if(z==='brasD'&&!p.gaucher&&p.armed)fight.unhand?.(p,info.h??p.h,2.4)
 drop(p);signal('lost',{p,z,...info})
 say(places[z].name+(gore?z.startsWith('jambe')?' perdue !':' perdu !':' hors de combat !'),1.6)
}
function bleed(p,z){const c=p.corps;c.plaie=z;c.calme=0;if(!c.sang){c.sang=t+bleedEvery;signal('bleed',{p,on:true});say(p===a?'Tu saignes · tiens ta garde':'Il saigne',1.3)}}
function takeHit(p,q,kind,z,h){
 const c=p.corps,info={q,kind,h,weapon:kind==='hit'?q.weapon:kind,geste:q.k==='hit'?q.geste:null,cote:q.cote||(q.second?-1:1)}
 const load=kind==='hit'?toll[q.weapon]*(q.geste==='appuye'?1.2+.6*(q.charge||0):q.geste==='plongeant'?1.25:1):blunt[kind]||0
 if(c.fer[z]>0)erode(p,z,load,info);else if(kind==='hit'&&blades.has(q.weapon))gash(p,z,info)
 if(kind==='hit'&&q.weapon==='spear')bleed(p,z)
 if(info.geste==='fauche')c.boite=t+1.5
 if(info.geste==='plongeant')p.daze=max(p.daze||0,c.fer.tete>0?.42:.6)
 if(info.geste==='revers'&&z==='brasD'&&p.k==='hit'&&!p.done&&p.u<.42&&!p.gaucher)disarm(p,h)
}
function disarm(p,h){if(!p.armed||t<(p.sure||0)||!mine9(p)||!fight.unhand)return;p.sure=t+18;fight.unhand(p,h,4.2);say(p===a?'Désarmé ! Ramasse ton arme':'Désarmé !',1.5);signal('disarm',{p})}
fight.able=(p,k,ask)=>{
 const c=p.corps;if(!c||!c.perdu.size)return true
 const n=armsLeft(p),ok=k==='kick'?!c.jambe:['pickup','grip','throw'].includes(k)?n===2:['loot','guard'].includes(k)?n>0:true
 if(!ok&&ask&&p===a)say(k==='kick'?'Pas sur une seule jambe':'Il faut deux bras',.9)
 return ok
}
fight.pace=p=>{const c=p.corps;return !c?1:c.jambe?.64:c.boite>t?.74:c.perdu.size&&sansbras(p)?1.15:1}
fight.tend=(p,q,L)=>!!p.corps?.sang&&L>2.9&&q.k!=='rush'&&!p.quest9&&p.tenue>.45&&armsLeft(p)>0
function bleedStep(p,d){
 const c=p.corps;if(!c?.sang)return
 if(p.guarding){c.calme+=d;if(c.calme>=bandage){c.sang=0;c.calme=0;signal('bleed',{p,on:false});say(p===a?'Le sang s\u2019arrête':'Il a pansé sa plaie',1.2);return}}else c.calme=max(0,c.calme-d*.6)
 if(t<c.sang||closing)return
 c.sang=t+bleedEvery;c.gouttes++;if(p.hp>1)p.hp--;signal('drip',{p,z:c.plaie})
}
const vues14={a:new Float64Array(6).fill(-9),b:new Float64Array(6).fill(-9)}
function showBody(p){
 const c=p.corps,k=p===a?'a':p===b?'b':'';if(!c||!k)return
 const V9=vues14[k];for(let i=0;i<6;i++){const z=spots9[i],e14=c.perdu.size&&c.perdu.has(z)?-1:c.fer[z]>0?100+c.fer[z]:c.coups[z];if(V9[i]===e14)continue;V9[i]=e14
  const f=c.fer[z]/places[z].fer,s=c.perdu.has(z)?'gone':f>.67?'full':f>.34?'worn':f>0?'loose':'bare n'+c.coups[z];const key=k+z;if(showBody[key]===s)continue;showBody[key]=s;$('#'+k+z)?.setAttribute('class',s)}
 const s=c.sang?'on':'';if(showBody[k]!==s){showBody[k]=s;$('#'+k+'drop')?.setAttribute('class',s)}
}
listeners.push((name,e)=>{
 if(name==='round'||name==='town'&&e.open)for(const p of fighters)mend(p)
 else if(name==='revive'){mend(e.p);if(e.p.gear&&!e.p.armed)equip(e.p,e.p===a?purse.worn.arme:'sword')}
 else if(name==='tick'){for(const p of fighters)if(p.corps){if(mine9(p)){bleedStep(p,e.d);const c=p.corps;if(c.quand)for(const z in c.quand)if(c.coups[z]&&!c.perdu.has(z)&&t-c.quand[z]>referme){c.coups[z]--;c.quand[z]=t}}showBody(p)}}
 else if(name==='hit'&&e.spot&&mine9(e.p)&&e.p.corps&&e.p.hp>0)takeHit(e.p,e.q,e.kind,e.spot.z,e.h)
 else if(name==='guard'&&mine9(e.p)&&e.p.corps&&(e.kind==='hit'||e.kind==='onde')){
  const {p,q,h}=e,info={q,kind:e.kind,h,weapon:q.weapon,geste:q.geste,cote:q.cote||(q.second?-1:1)}
  if(hasShield(p))signal('dent',{p,z:'ecu',load:toll[q.weapon],...info})
  else if(!p.armed&&e.kind==='hit'){
   const c=p.corps,lead=c.perdu.has('brasG')?'brasD':'brasG',aimed=q.geste==='revers'?zoneHit(p,q,'hit',h):lead,z=c.perdu.has(aimed)?lead:aimed
   if(c.fer[z]>0)erode(p,z,toll[q.weapon]*.8,info);else if(blades.has(q.weapon))gash(p,z,{...info,parade:true})
  }
 }
 else if(name==='tapis'&&mine9(e.p)&&e.p.corps&&e.p.outfit==='armure'){const z=e.n===1?'tete':'torse';if(e.p.corps.fer[z]>0)erode(e.p,z,99,{q:other(e.p),kind:'sol',h:e.p.dir,weapon:'barrel',geste:null,cote:e.p.spin||1})}
 else if(name==='style'){if(e.k==='plongeant'||e.k==='appuye')e.p.heavy=t}
 else if(name==='parry'&&t-(e.q.heavy??-9)<1.9){e.q.heavy=-9;if(mine9(e.q))disarm(e.q,e.p.h)}
 else if(name==='take'){
  const {p}=e,c=p.corps;if(!c)return
  if(c.perdu.has('brasD')){if(hasShield(p)&&p.ecu)signal('shield',{p,h:p.h});p.gaucher=true;p.ecu=false;p.hands[0].hand.add(p.sword)}
  else if(p.ecu)p.ecu=c.perdu.has('brasG')?false:null
 }
})
const bodyCode=(c,p)=>spots9.map(z=>Math.ceil(9*c.fer[z]/places[z].fer)).join('')+spots9.map(z=>c.coups[z]).join('')+members.reduce((n,z,i)=>n|(c.perdu.has(z)?1<<i:0),0).toString(16)+(c.sang?1:0)+(hasShield(p)?1:0)
tells.push(o=>{if(a.corps){o.u=bodyCode(a.corps,a);o.v=a.corps.gouttes}})
hears.push((d,w)=>{
 const c=b.corps;if(!c||typeof d.u!=='string'||!/^[0-9]{6}[0-3]{6}[0-9a-f][01]{2}$/.test(d.u))return
 if(finite(d.v,999)&&d.v>c.gouttes){w.bled=d.v-c.gouttes;c.gouttes=d.v;signal('drip',{p:b,z:c.plaie})}
 if(d.u===w.body)return;w.body=d.u
 const info={q:a,kind:'hit',h:finite(d.r,99)?d.r:b.h,weapon:a.weapon,geste:a.geste,cote:a.cote||1},lost=parseInt(d.u[12],16)
 spots9.forEach((z,i)=>{const f=+d.u[i]/9*places[z].fer,was=c.fer[z],n=+d.u[6+i];if(f<was-.01){c.fer[z]=f;c.plaie=z;signal('dent',{p:b,z,load:was-f,was,...info});if(!f)signal('bare',{p:b,z,...info})}else c.fer[z]=f;if(n>c.coups[z]){c.coups[z]=n;signal('cut',{p:b,z,n,...info})}else c.coups[z]=n})
 members.forEach((z,i)=>{if(lost&1<<i&&!c.perdu.has(z)){c.perdu.add(z);if(z==='jambeG')c.jambe=-1;if(z==='jambeD')c.jambe=1;signal('lost',{p:b,z,...info});say(places[z].name+(gore?z.startsWith('jambe')?' perdue !':' perdu !':' hors de combat !'),1.6)}})
 const left=c.perdu.has('brasD')&&d.w!=='hands';if(left!==!!b.gaucher){b.gaucher=left;b.hands[left?0:1].hand.add(b.sword)}b.ecu=d.u[14]==='1'
 const bleeding=d.u[13]==='1';if(bleeding!==!!c.sang){c.sang=bleeding?1e9:0;signal('bleed',{p:b,on:bleeding})}
})
function setGore(on){gore=!!on;keep.set('sang',gore);signal('gore',{on:gore})}
{const o=$('#gore');if(o){o.checked=gore;o.onchange=()=>setGore(o.checked)}}
//@@ ferraille.js
'use strict'
const heap=[],heapMax=15,tq=new T.Quaternion(),tm=new T.Matrix4(),tv=V(),identity=new T.Matrix4()
const sideOf=z=>z.endsWith('G')?'L':'R',signOf=z=>z.endsWith('G')?-1:1
const platesOf=z=>{const S=sideOf(z);return z==='torse'?{hang:'plastron',fall:[['plastron']],gone:[]}:z.startsWith('bras')?{hang:'shoulder'+S,fall:[['shoulder'+S],['fore'+S,'fist'+S]],gone:['upper'+S,'elbow'+S]}:z.startsWith('jambe')?{hang:'knee'+S,fall:[['thigh'+S],['shin'+S,'foot'+S]],gone:['knee'+S]}:{hang:'',fall:[],gone:[]}}
const zoneJoints=z=>{const o=platesOf(z);return z==='tete'?['heaume','cimier']:[...o.fall.flat(),...o.gone]}
function setJoint(p,name,M){
 const i=joints.indexOf(name);if(i>=boned)return
 if(p.suitParts)p.suitParts[i].visible=p.suit.visible&&!!M
 else{const B=p.suit.skeleton.boneInverses[i];if(M)B.copy(M);else B.makeScale(0,0,0)}
}
const metalSpots=new Map()
function scar(p,joint,load,info){
 if(R.software)return
 const S=p.cloak.userData.scars,id=joints.indexOf(joint),m=joint==='heaume'?p.worn.heaume.m:joint==='ecu'?p.worn.ecu.m:p.suit,frame=id<boned?p.bones[id]:m,g=m.geometry,key=g.uuid+joint
 let list=metalSpots.get(key);const D=g.attributes.dye,N=g.attributes.normal,J=g.attributes.skinIndex
 if(!list){list=[];for(let i=0;i<D.count;i++)if(J.getX(i)===id&&(joint==='ecu'||D.getX(i)<1.5||D.getX(i)>18.5&&D.getX(i)<20.5||D.getX(i)>21.5))list.push(i);if(metalSpots.size>60)metalSpots.clear();metalSpots.set(key,list)}
 if(!list.length)return
 frame.updateWorldMatrix(true,false);frame.getWorldQuaternion(tq).invert()
 const f=info.q,from=V(f.x-p.x,.25,f.z-p.z).normalize().applyQuaternion(tq);let best=0,score=-9
 for(let k=0;k<30;k++){const i=list[Math.floor(Math.random()*list.length)],s=N.getX(i)*from.x+N.getY(i)*from.y+N.getZ(i)*from.z+Math.random()*.4;if(s>score){score=s;best=i}}
 if(info.kind!=='sol'&&p.touche9&&t-p.toucheA<.12){const P=frame.worldToLocal(tv.copy(p.touche9)),X=g.attributes.position;let d0=.2;for(const i of list){const d=hypot(X.getX(i)-P.x,X.getY(i)-P.y,X.getZ(i)-P.z);if(d<d0){d0=d;best=i}}}
 const at=V().fromBufferAttribute(g.attributes.position,best),n=V().fromBufferAttribute(N,best),w=info.weapon,put9=R0=>{S.i=(S.i??-1)+1;const k=S.i%scarMax;S.at.value[k].set(at.x,at.y,at.z,id);S.way.value[k].set(tv.x,tv.y,tv.z,R0);S.count.value=min(scarMax,S.i+1)}
 const h=info.h||0;info.geste==='plongeant'?tv.set(-.5*sin(h),-1,-.5*cos(h)):tv.set(-info.cote*cos(h),.16*(Math.random()-.4),info.cote*sin(h));tv.applyQuaternion(tq).addScaledVector(n,-tv.dot(n)).normalize()
 if(blades.has(w)){if(w==='axe'||info.geste==='plongeant')put9(-.1-.02*load);put9(info.geste==='appuye'?.035:.075+.035*load+.05*Math.random())}
 else if(w==='spear'){put9(-.055);put9(.028)}
 else put9(-(w==='hammer'?.15+.018*load:w==='barrel'?.17:w==='onde'?.1:w==='hands'?.06:.085))
}
function grime(p){
 const W=p.cloak.userData.scars.wear.value,c=p.corps;for(const z of spots9){const k=places[z].fer?1-c.fer[z]/places[z].fer:0;for(const j of zoneJoints(z))W[joints.indexOf(j)]=p.outfit==='armure'?k*(z==='tete'?.5:.85):0}
 W[0]=W[joints.indexOf('plastron')]*.7
}
const cutPieces=new Map()
function pieceOf(mesh,list){
 const g=mesh.geometry,key=g.uuid+(list?.join()||'');let o=cutPieces.get(key);if(o)return o
 let G=g
 if(list){
  const I=g.index,J=g.attributes.skinIndex,ids=list.map(n=>joints.indexOf(n)),map=new Map(),idx=[],names=['position','normal','dye','skinIndex'],out=names.map(()=>[])
  for(let i=0;i<I.count;i+=3){if(!ids.includes(J.getX(I.getX(i))))continue;for(let k=0;k<3;k++){const v=I.getX(i+k);if(!map.has(v)){map.set(v,map.size);names.forEach((n,a)=>{const A=g.attributes[n];for(let c=0;c<A.itemSize;c++)out[a].push(A.array[v*A.itemSize+c]);if(a===0&&J.getX(v)===ids[1])out[0][out[0].length-2]-=.17})}idx.push(map.get(v))}}
  G=new T.BufferGeometry();names.forEach((n,a)=>G.setAttribute(n,n==='skinIndex'?new T.BufferAttribute(new Uint16Array(out[a]),4):new T.Float32BufferAttribute(out[a],g.attributes[n].itemSize)));G.setIndex(idx);G.computeBoundingSphere()
 }
 G.computeBoundingBox();const c=G.boundingBox.getCenter(V()),s=G.boundingBox.getSize(V()).multiplyScalar(.5);o={g:G,c,half:[s.x,s.y,s.z]};cutPieces.set(key,o);return o
}
function toss(g,half,pos,quat,vel,{owner=null,kind='plaque',spin=9,life=1e9,small=false}={}){
 const o={g,half,owner,kind,life,small,v:V(...vel),q:quat.clone(),w:V(Math.random()-.5,Math.random()-.5,Math.random()-.5).normalize().multiplyScalar(spin),rest:false,bounce:0,flat:half.indexOf(min(...half))}
 g.position.copy(pos);g.quaternion.copy(o.q);heap.push(o)
 const loose=heap.filter(x=>x.kind!=='arme'&&x.life>.4);while(loose.length>heapMax)loose.shift().life=.4;return o
}
const quoi10={plastron:'plastron',shoulder:'epaule',fore:'bras',thigh:'cuisse',shin:'tibia'}
function shed(p,mesh,list,frame,info,power=3){
 if(R.software)return
 const {g,c,half}=pieceOf(mesh,list),body=new T.Group(),m=new T.Mesh(g,p.hard);m.position.copy(c).negate();m.castShadow=true;body.add(m);world.add(body)
 frame.updateWorldMatrix(true,false);frame.getWorldQuaternion(tq);const h=info?.h??p.h,a0=(Math.random()-.5)*1.5
 toss(body,half,frame.localToWorld(c.clone()),tq,[-sin(h+a0)*power*.7,2.1+Math.random()*1.5,-cos(h+a0)*power*.7],{owner:p,quoi:list?quoi10[list[0].replace(/[LR]$/,'')]:Object.keys(p.worn).find(k=>p.worn[k].m===mesh)})
}
const low9=o=>{tm.makeRotationFromQuaternion(o.q);const E=tm.elements;return o.half[0]*abs(E[1])+o.half[1]*abs(E[5])+o.half[2]*abs(E[9])}
function heapStep(d){
 for(let i=heap.length-1;i>=0;i--){
  const o=heap[i],P=o.g.position;o.life-=d
  if(o.life<0){world.remove(o.g);heap.splice(i,1);continue}
  if(o.life<.4)o.g.scale.setScalar(max(.01,o.life/.4))
  if(o.rest){
   if(o.kind!=='arme')for(const p of fighters)if(!p.air&&p.v>.25&&hypot(P.x-p.x,P.z-p.z)<.4&&abs(P.y-p.floor)<.5){const h=angle({x:p.x,z:p.z},{x:P.x,z:P.z})+(Math.random()-.5);o.v.set(-sin(h)*2.1,1.5,-cos(h)*2.1);o.w.set(cos(h)*5,2,-sin(h)*5);o.rest=o.down=false;o.bounce=1;fight.clink?.(.5,o.kind);break}
   continue
  }
  o.v.y-=15*d;const X=P.x,Z=P.z;P.addScaledVector(o.v,d);const wall=hypot(P.x,P.z)/(radius-.1);if(wall>1){P.x/=wall;P.z/=wall;o.v.x*=-.3;o.v.z*=-.3}
  if(level(P.x,P.z)>P.y+.45){P.x=X;P.z=Z;o.v.x*=-.3;o.v.z*=-.3}
  const turn=o.w.length();if(turn>.01){tq.setFromAxisAngle(tv.copy(o.w).divideScalar(turn),turn*d);o.q.premultiply(tq)}
  const ground=level(P.x,P.z)+.012;let low=low9(o)
  if(P.y-low<ground||o.down&&P.y-low<ground+.4){
   P.y=ground+low;if(o.down)o.v.y=0
   if(o.v.y<-1.3){fight.clink?.(min(1,-o.v.y/7),o.kind);o.v.y*=-.32;o.bounce++;o.w.multiplyScalar(.6)}else o.v.y=0
   const k=Math.exp(-d*(o.kind==='arme'?7:9));o.v.x*=k;o.v.z*=k;o.w.multiplyScalar(k)
   if(o.bounce>1||abs(o.v.y)<.5){o.down=true
    tv.set(+(o.flat===0),+(o.flat===1),+(o.flat===2)).applyQuaternion(o.q);const s=tv.y<0?-1:1;tq.setFromUnitVectors(tv.multiplyScalar(s),up).multiply(o.q);o.q.slerp(tq,min(1,d*9)).normalize()
    if(o.q.angleTo(tq)<.02&&hypot(o.v.x,o.v.z)<.12){o.q.copy(tq);P.y=ground+low9(o);o.rest=true;if(o.kind!=='arme'&&heap.filter(x=>x.rest).length>8)o.g.traverse(m=>{m.castShadow=false});o.landed?.(o)}
   }
  }
  o.g.quaternion.copy(o.q)
 }
}
function sweepHeap(p){for(let i=heap.length-1;i>=0;i--)if(!p||heap[i].owner===p){world.remove(heap[i].g);heap.splice(i,1)}}
const hinge=(z)=>{const f=signOf(z);return z==='torse'?{at:[-.27,.6,-.08],rest:-.36}:z.startsWith('bras')?{at:[-f*.13,.15,0],rest:-f*1.02}:{at:[f*.13,.06,-.03],rest:f*.95}}
function hangPlate(p,z){const o=platesOf(z);if(!o.hang||p.hangs[z])return;const k=hinge(z);p.hangs[z]={joint:o.hang,at:k.at,rest:k.rest,a:0,v:k.rest*9};if(audioOn())fight.clink?.(.7,'plaque')}
function hangStep(p,d){
 for(const z in p.hangs){
  const o=p.hangs[z],push=p.k==='hit'||p.k==='evade'||p.k==='rush'?2.6*sin(t*17):p.v*1.7*sin(p.walk*1.1)
  o.v+=(-(o.a-o.rest)*70-o.v*3.4+push*9)*d;o.a+=o.v*d;const [x,y,q]=o.at;tm.makeRotationZ(o.a);tm.setPosition(x-(x*cos(o.a)-y*sin(o.a)),y-(x*sin(o.a)+y*cos(o.a)),0);setJoint(p,o.joint,tm)
 }
}
function stripFer(p,z,info){
 const o=platesOf(z);delete p.hangs[z];if(p.outfit!=='armure')return
 for(const list of o.fall){shed(p,p.suit,list,p.bones[joints.indexOf(list[0])],info);for(const n of list)setJoint(p,n,null)}
 for(const n of o.gone)setJoint(p,n,null)
 if(z==='torse'){p.shorts.visible=true;p.shorts.children.forEach((m,i)=>m.visible=!i)}
 else if(z==='tete'){dropCrest(p,info);shed(p,p.worn.heaume.m,null,p.worn.heaume.m,info,3.6);p.head.visible=false;p.face.visible=true}
 else{const l=z.startsWith('bras')?p.hands[signOf(z)<0?0:1]:p.legs[signOf(z)<0?0:1];l.nu=true;l.decouvert=null;l.skin.forEach(m=>m.visible=true)}
 say(p===a?places[z].name+' à découvert':places[z].name+' : son armure cède',1.2)
}
function dropCrest(p,info){if(!p.plume.visible)return;shed(p,p.worn.cimier.m,null,p.worn.cimier.m,info,2.6);p.plume.visible=false}
function hurtHead(p,info){
 const k=p.corps.fer.tete/places.tete.fer,f=info?.cote||1
 if(k<.95&&!p.lean9){p.lean9=.36*f}
 if(k<=.62)dropCrest(p,info)
 if(k<=.42&&k>0){p.worn.heaume.m.rotation.z=.1*f;p.eyes.rotation.z=.1*f}
}
const redCut=0xb3202e,softCut=0xd64a55,linen=0xf4efe2
function capOf(p,o,r){if(o.cap)return o.cap;const g=o.cap=group(o.leg||p.body);cyl(g,0,.004,0,r,.03,p.skinMat.color.getHex(),20,r*1.02);cyl(g,0,.014,0,r*.86,.03,redCut,20);cyl(g,0,.02,0,r*.6,.03,softCut,18);if(!R.software)batch(g);return g}
const limbShapes=new Map()
function limbMesh(p,z){
 const arm=z.startsWith('bras'),skin=p.skinMat.color.getHex(),key=(arm?'b':'j')+skin;let q=limbShapes.get(key)
 if(!q){
  const g=new T.Group();if(arm){cyl(g,0,.19,0,.126,.2,skin,16,.13);egg(g,0,.08,.01,.133,.137,.138,skin,14);cyl(g,0,-.07,-.03,.13,.28,skin,16,.116).rotation.x=.2;egg(g,0,-.24,-.07,.147,.147,.157,skin,14);cyl(g,0,.295,0,.108,.03,redCut,18);cyl(g,0,.301,0,.075,.03,softCut,16)}
  else{egg(g,0,.17,0,.148,.12,.148,skin,14);cyl(g,0,0,0,.128,.34,skin,16,.146);egg(g,0,-.18,-.056,.168,.126,.216,skin,14);cyl(g,0,.262,0,.11,.05,redCut,18);cyl(g,0,.273,0,.077,.05,softCut,16)}
  batch(g);q=g.children[0];limbShapes.set(key,q)
 }
 const m=new T.Mesh(q.geometry,q.material);m.castShadow=true;return m
}
function dressLimb(p,z){
 const arm=z.startsWith('bras'),o=(arm?p.hands:p.legs)[signOf(z)<0?0:1],lost=p.corps.perdu.has(z);o.perdu=lost&&gore;o.bande=lost&&!gore
 if(!lost){if(o.cap)o.cap.visible=false;return}
 capOf(p,o,arm?.127:.135).visible=o.perdu;o.nu=true;const keep9=arm?[0,1]:[0];o.skin.forEach((m,i)=>m.visible=!o.perdu||keep9.includes(i))
 o.skin[arm?2:1].material=material(o.bande?linen:p.skinMat.color.getHex())
}
function loseLimb(p,z,info){
 dressLimb(p,z);for(const m of p.notches?.[z]||[])m.visible=false
 hitStop=max(hitStop,.09);cheer(1.5);if(typeof suspend==='function')suspend(.45,.4)
 const arm=z.startsWith('bras'),o=(arm?p.hands:p.legs)[signOf(z)<0?0:1],h=info?.h??p.h,y=places[z].y
 starBurst(p.x+.4*cos(p.h)*signOf(z),p.floor+y,p.z-.4*sin(p.h)*signOf(z),gore?4:9);if(!gore||R.software)return
 burst(p,h+.5,'blood',y)
 const body=new T.Group(),m=limbMesh(p,z);body.add(m);world.add(body);const at=(arm?o.hand:o.foot).getWorldPosition(V());at.y+=arm?.1:.25
 toss(body,arm?[.15,.38,.16]:[.17,.3,.24],at,tq.setFromEuler(new T.Euler(.4,p.h,signOf(z)*.7)),[-sin(h)*2.2+cos(p.h)*signOf(z)*1.7,4.4,-cos(h)*2.2-sin(p.h)*signOf(z)*1.7],{owner:p,kind:'membre',spin:11,quoi:arm?'membre':'jambe'})
}
function notch(p,z,n){
 if(!members.includes(z))return
 p.notches??={};const list=p.notches[z]??=[],arm=z.startsWith('bras'),o=(arm?p.hands:p.legs)[signOf(z)<0?0:1],on=arm?o.fore:o.shin
 while(list.length<min(2,n)){const k=list.length,m=cyl(on,0,arm?.22-.34*k:.2-.36*k,0,arm?.1335-.004*k:.137+.004*k,.045,redCut,18,arm?.132-.004*k:.139+.004*k);list.push(m)}
 list.forEach((m,i)=>{m.visible=i<n;m.material=material(gore?redCut:linen)})
}
const stars9=[];let starMesh=null
if(!R.software){
 const s=new T.Shape();for(let i=0;i<10;i++){const r=i%2?.42:1,a1=i*PI/5;i?s.lineTo(r*sin(a1),r*cos(a1)):s.moveTo(0,1)}s.closePath()
 starMesh=new T.InstancedMesh(new T.ExtrudeGeometry(s,{depth:.3,bevelEnabled:true,bevelSize:.12,bevelThickness:.12,bevelSegments:1}),new T.MeshPhongMaterial({color:0xffcf3a,emissive:0x8a5200,shininess:60}),28);starMesh.count=0;starMesh.frustumCulled=false;world.add(starMesh)
}
function starBurst(x,y,z,n=7,speed=3){if(starMesh)for(let i=0;i<n;i++){const h=i/n*tau+Math.random()*.6,v=speed*(.6+Math.random()*.6);if(stars9.length>=28)stars9.shift();stars9.push({x,y,z,vx:v*sin(h),vz:v*cos(h),vy:2.4+Math.random()*2.4,r:Math.random()*6,life:.75+Math.random()*.3,s:.055+Math.random()*.035})}}
function starStep(d){
 if(!starMesh||!stars9.length&&!starMesh.count)return
 let n=0;for(let i=stars9.length-1;i>=0;i--){const s=stars9[i];s.life-=d;if(s.life<0){stars9.splice(i,1);continue}s.vy-=9*d;s.x+=s.vx*d;s.y+=s.vy*d;s.z+=s.vz*d;s.r+=d*7;const g=level(s.x,s.z)+.06;if(s.y<g){s.y=g;s.vy=abs(s.vy)*.5}
  place9.position.set(s.x,s.y,s.z);place9.rotation.set(0,s.r,s.r*.6);place9.scale.setScalar(s.s*min(1,s.life*5));place9.updateMatrix();starMesh.setMatrixAt(n++,place9.matrix)}
 starMesh.count=n;starMesh.instanceMatrix.needsUpdate=true
}
const place9=new T.Object3D()
function drip(p,z){
 const y=places[z]?.y??1.2,s=z.endsWith('G')?-1:z.endsWith('D')?1:.3
 for(let i=0;i<6;i++){const m=flecks[particleIndex++%flecks.length],h=p.h+(Math.random()-.5)*2;m.visible=true;m.position.set(p.x-.32*sin(p.h)+.3*s*cos(p.h),p.floor+y,p.z-.32*cos(p.h)-.3*s*sin(p.h));m.material=material(gore?i%2?0xa6091b:0xda1524:i%2?0xffffff:0xbfe6ff);m.userData={vx:-(.3+.7*Math.random())*sin(h),vz:-(.3+.7*Math.random())*cos(h),vy:.8+Math.random()*1.2,life:.95,size:.034+Math.random()*.02,blood:gore,stretch:1.7}}
 fight.remue?.('eclat',p)||foley(520,180,.12,.12);p.flash=max(p.flash,.1)
}
const strayMax=4
function strayPad(){
 let pad=strays.find(s=>!s.model&&!s.flying);if(pad)return pad
 if(strays.length>=strayMax){pad=strays.reduce((x,y)=>x.born<y.born?x:y);if(pad.flying){const i=heap.indexOf(pad.flying);if(i>=0)heap.splice(i,1);pad.flying=null}rackDisplay(pad,'hands');return pad}
 const root=group(world),blade=group(root);groundMark(root);root.children[1].visible=root.children[2].visible=false;pad={x:0,z:0,floor:0,root,blade,initial:'hands',ready:0,turn:0,stray:true,wear:0,born:0};rackDisplay(pad,'hands');strays.push(pad);return pad
}
function settlePad(pad,x,z,turn){
 pad.x=x;pad.z=z;pad.floor=level(x,z);pad.turn=turn;pad.root.position.set(x,pad.floor,z);const [rx,rz]=groundTilt(x,z);pad.root.quaternion.setFromEuler(new T.Euler(rx,0,rz)).multiply(tq.setFromAxisAngle(up,turn))
 pad.blade.position.set(0,0,0);pad.blade.quaternion.identity();for(const c of pad.root.children)c.visible=true;pad.flying=null
}
fight.unhand=(p,h,power=4)=>{
 if(!p.armed||p.weapon==='hands')return null
 const type=p.weapon,W=p.cloak.userData.scars.wear.value,id=joints.indexOf('arme'),shield=hasShield(p)&&!p.corps?.perdu.has('brasG');p.root.updateMatrixWorld(true);const at=p.sword.getWorldPosition(V()),q=p.sword.getWorldQuaternion(new T.Quaternion())
 equip(p,'hands');p.ecu=p.corps?.perdu.has('brasG')||p.gaucher?false:shield
 const pad=strayPad();rackDisplay(pad,type,p);Object.assign(pad,{born:t,ready:t+.75,owner:p,kept:false,wear:W[id]});W[id]=0
 const mid=lying[type][2],a0=h+(Math.random()-.5)*1.1,near=clamp(power/6,.35,1),v=[-sin(a0)*power*.62,3.4+1.4*near,-cos(a0)*power*.62]
 const fly=2*v[1]/15;let x=clamp(at.x+v[0]*fly*1.15,-radius+.8,radius-.8),z=clamp(at.z+v[2]*fly*1.15,-radius+.8,radius-.8);const far=hypot(x,z)/(radius-.8);if(far>1){x/=far;z/=far}
 if(abs(level(x,z)-p.floor)>.5&&p.floor<.3){x=p.x;z=p.z}
 settlePad(pad,x,z,a0+1.1);clangDrop();if(R.software)return pad
 pad.root.children[1].visible=pad.root.children[2].visible=false;pad.model.position.set(0,0,mid);pad.model.rotation.set(0,0,0);const L=pad.model.children[0].geometry;L.computeBoundingBox();const s=L.boundingBox.getSize(V()).multiplyScalar(.5)
 const body=new T.Group();world.add(body);body.add(pad.model);at.addScaledVector(tv.set(0,0,-1).applyQuaternion(q),mid)
 pad.flying=toss(body,[s.x,s.y,s.z],at,q,[(x-at.x)/fly,v[1],(z-at.z)/fly],{owner:p,kind:'arme',spin:8,quoi:type});pad.flying.pad=pad;pad.flying.model=pad.model
 pad.flying.landed=o=>{if(o.f&&!(wire&&p!==a)){debris.reposer(pad,o);return}const dir=tv.set(0,0,-1).applyQuaternion(o.q),turn=atan2(-dir.x,-dir.z),P=o.g.position;heap.splice(heap.indexOf(o),1);world.remove(o.g);if(pad.flying!==o)return;pad.blade.add(pad.model);layDown(pad.model,type);if(wire&&p!==a)settlePad(pad,pad.x,pad.z,turn);else settlePad(pad,P.x,P.z,turn)}
 return pad
}
const clangDrop=()=>{fight.clink?.(1,'arme')}
listeners.push((name,e)=>{
 if(name!=='take')return
 const {p,pad}=e,W=p.cloak.userData.scars.wear.value,id=joints.indexOf('arme');if(pad.flying){const i=heap.indexOf(pad.flying);if(i>=0){world.remove(heap[i].g);heap.splice(i,1)}pad.flying=null;pad.blade.add(pad.model)}
 const w=W[id];W[id]=pad.wear||0;pad.wear=w;if(pad.stray){pad.root.children[1].visible=pad.root.children[2].visible=true;pad.owner=null}
})
fight.quest=(p,q)=>{
 p.quest9=null;if(wire||p.weapon!=='hands'||!p.gear||p.carry||p.k||fight.able(p,'loot')===false)return null
 let best=null,cost=16;for(const list of [strays,plinths])for(const o of list)if(o.model&&t>=o.ready-1){const c=dist(o,p)+7*abs(o.floor-p.floor)+(dist(o,q)<1.2?3:0);if(c<cost){cost=c;best=o}}
 return p.quest9=best
}
let halo=null,sheen=null
if(!R.software){halo=new T.Mesh(new T.RingGeometry(.9,1,48).rotateX(-PI/2),new T.MeshBasicMaterial({color:0xffe28a,transparent:true,opacity:.9,depthWrite:false}));halo.visible=false;world.add(halo);sheen=new T.Sprite(new T.SpriteMaterial({map:softDot(),color:0xfff6d8,transparent:true,depthWrite:false,blending:T.AdditiveBlending}));sheen.visible=false;world.add(sheen)}
function lureStep(){
 if(!halo)return
 const s=selection;halo.visible=!!s&&!a.k&&!roam.active&&!(typeof fatal==='object'&&fatal.S);if(s){halo.position.set(s.x,s.floor+.04,s.z);halo.scale.setScalar(.98+.07*sin(t*6))}
 const list=[...plinths,...strays].filter(p=>p.root.visible&&!p.flying&&p.model),u=t%1.5,o=list[Math.floor(t/1.5)%(list.length||1)];sheen.visible=!!o&&u<.6&&!roam.active
 if(sheen.visible){const k=sin(PI*u/.6);sheen.position.set(o.x-sin(o.turn||0)*mix(.4,-.7,u/.6),o.floor+.13,o.z-cos(o.turn||0)*mix(.4,-.7,u/.6));sheen.scale.setScalar(.07+.5*k)}
}
listeners.push((name,e)=>{
 if(name==='round'||name==='town'){sweepHeap();stars9.length=0;for(const s of strays){s.flying=null;s.ready=0;if(s.model&&s.model.parent!==s.blade)s.blade.add(s.model);rackDisplay(s,'hands')}for(const p of plinths)p.wear=0}
 if(name==='mend'){
  const p=e.p,S=p.cloak.userData.scars,armed=p.armed;p.hangs={};p.lean9=0;sweepHeap(p);for(const s of strays)if(s.owner===p&&!wire){if(s.model&&s.model.parent!==s.blade)s.blade.add(s.model);rackDisplay(s,'hands');s.owner=null}
  for(let i=0;i<boned;i++)setJoint(p,joints[i],identity);wear(p,p.outfit,p.gear);p.armed=armed
  S.count.value=0;S.i=-1;S.wear.value.fill(0);p.cape.tear?.(0);p.plume.visible=true;p.plume.rotation.z=0;p.worn.heaume.m.rotation.z=0;p.eyes.rotation.z=0
  for(const o of [...p.hands,...p.legs]){o.nu=o.perdu=o.bande=false;o.decouvert=null;if(o.cap)o.cap.visible=false;for(const m of o.skin){m.material=p.skinMat;if(m.entier10){m.geometry=m.entier10;m.entier10=null}}}
  for(const z in p.notches||{})for(const m of p.notches[z])m.visible=false
 }
 if(name==='dent'&&e.p.hangs){
  const {p,z}=e,W=p.cloak.userData.scars.wear.value
  if(e.q&&e.weapon in weaponStats){const w=e.q.cloak.userData.scars.wear.value,i=joints.indexOf('arme');w[i]=min(1,w[i]+(z==='ecu'?.07:.045))}
  if(z==='ecu'){const i=joints.indexOf('ecu');W[i]=min(.9,W[i]+.06*e.load);scar(p,'ecu',e.load,e);return}
  if(p.outfit!=='armure')return
  const c=p.corps,k=c.fer[z]/places[z].fer;grime(p)
  if(k>0){const o=platesOf(z),list=z==='tete'?['heaume']:z==='torse'?['plastron']:z.startsWith('bras')?[o.fall[0][0],o.fall[1][0]]:[o.hang,o.fall[1][0],o.fall[0][0]];scar(p,list[Math.floor(e.was*3)%list.length],e.load,e);if(k<.55&&z!=='tete')hangPlate(p,z)}
  if(z==='tete')hurtHead(p,e)
 }
 if(name==='bare')stripFer(e.p,e.z,e)
 if(name==='shield'&&e.p.worn?.ecu)shed(e.p,e.p.worn.ecu.m,null,e.p.worn.ecu.m,e,2.4)
 if(name==='cut'){notch(e.p,e.z,e.n);if(!R.software)starBurst(e.p.x,e.p.floor+places[e.z].y,e.p.z,3,2)}
 if(name==='lost')loseLimb(e.p,e.z,e)
 if(name==='drip')drip(e.p,e.z)
 if(name==='gore')for(const p of fighters)if(p.corps){for(const z of members){dressLimb(p,z);if(p.notches?.[z])notch(p,z,p.corps.perdu.has(z)?0:p.corps.coups[z])}if(!e.on)for(const o of heap)if(o.kind==='membre')o.life=min(o.life,.3)}
 if(name==='hit'&&e.p.cape?.visible&&e.kind==='hit'&&(e.q.weapon==='spear'||blades.has(e.q.weapon))&&e.p.cape.tear){const k=Math.round((typeof misere==='function'?misere(e.p):clamp((1-e.p.hp/maxHP)*1.15))*6)/6;if(k>e.p.cape.torn)e.p.cape.tear(k)}
 if(name==='tick'){
  for(const p of fighters)if(p.hangs){hangStep(p,e.d);if(p.lean9)p.plume.rotation.z=mix(p.plume.rotation.z,p.lean9,min(1,e.d*9))}
  heapStep(e.d);starStep(e.d)
 }
 if(name==='draw')lureStep()
})
tells.push(o=>{const s=strays.find(s=>s.owner===a&&s.model);o.l=s?[+s.x.toFixed(1),+s.z.toFixed(1),Object.keys(weaponStats).indexOf(s.type)]:0})
hears.push(d=>{
 const mine=strays.find(s=>s.owner===b&&s.model),L=Array.isArray(d.l)&&finite(d.l[0],30)&&finite(d.l[1],30)?d.l:null,type=L&&Object.keys(weaponStats)[L[2]]
 if(L&&type&&type!=='hands'){if(!mine){if(b.weapon===type){fight.unhand(b,b.h+PI,4);const s=strays.find(s=>s.owner===b&&s.model);if(s&&!s.flying)settlePad(s,L[0],L[1],s.turn)}else{const s=strayPad();rackDisplay(s,type,b);Object.assign(s,{born:t,owner:b});settlePad(s,L[0],L[1],b.h)}}
  else if(!mine.flying&&hypot(mine.x-L[0],mine.z-L[1])>.12)settlePad(mine,L[0],L[1],mine.turn);else if(mine.flying){mine.x=L[0];mine.z=L[1]}
  const s=strays.find(s=>s.owner===b&&s.model);if(s)s.kept=true}
 else if(mine){if(mine.flying){const i=heap.indexOf(mine.flying);if(i>=0){world.remove(heap[i].g);heap.splice(i,1)}mine.flying=null;mine.blade.add(mine.model)}rackDisplay(mine,'hands');mine.owner=null}
})
for(const p of fighters)mend(p)
//@@ masse.js
'use strict'
const waves=[],dustMax=90,waveSpeed=10.5,waveReach=c=>2.7+1.7*c
let warnRing=null,shockRing=null,puffs=null,cracks=[],crackNo=0
if(!R.software){
 const paint=(c,o)=>new T.MeshBasicMaterial({color:c,transparent:true,opacity:o,depthWrite:false,side:T.DoubleSide})
 warnRing=new T.Group();warnRing.add(new T.Mesh(new T.RingGeometry(.95,1,64).rotateX(-PI/2),paint(0xff9a2e,.95)),new T.Mesh(new T.CircleGeometry(1,64).rotateX(-PI/2),paint(0xffb347,.42)));{const o=warnRing.children[1],n=o.geometry.attributes.position.count,C=new Float32Array(n*4).fill(1);C[3]=.06;o.geometry.setAttribute('color',new T.BufferAttribute(C,4));o.material.vertexColors=true}
 warnRing.visible=false;world.add(warnRing)
 shockRing=new T.Mesh(new T.RingGeometry(.8,1,72,3).rotateX(-PI/2),paint(0xfff0cf,.8));shockRing.visible=false;world.add(shockRing)
 const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(new Float32Array(dustMax*3),3));g.setAttribute('puffy',new T.BufferAttribute(new Float32Array(dustMax*2),2));g.setDrawRange(0,0)
 puffs=new T.Points(g,new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{map:{value:softDot()},tall:{value:800}},
  vertexShader:'attribute vec2 puffy;uniform float tall;varying float vA;void main(){vA=puffy.y;vec4 p=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*p;gl_PointSize=min(tall*.5,puffy.x*tall*projectionMatrix[1][1]/max(.3,-p.z));}',
  fragmentShader:'uniform sampler2D map;varying float vA;void main(){float k=texture2D(map,gl_PointCoord).a;vec2 q=gl_PointCoord-.5;vec3 c=mix(vec3(.93,.74,.5),vec3(.74,.5,.29),smoothstep(-.15,.4,q.y));gl_FragColor=vec4(c,k*vA);\n#include <colorspace_fragment>\n}'}));puffs.frustumCulled=false;puffs.renderOrder=2;world.add(puffs)
 const star=()=>{const v=[],r=dice(cracks.length*31+7);for(let i=0;i<11;i++){let h=i/11*tau+r(-.2,.2),x=.12*sin(h),z=.12*cos(h),w=.07;const L=r(.6,1.35),n=4;for(let k=0;k<n;k++){const u=h+r(-.5,.5),X=x+sin(u)*L/n,Z=z+cos(u)*L/n,W=w*.6,px=cos(u),pz=-sin(u);v.push(x-px*w/2,0,z-pz*w/2,X-px*W/2,0,Z-pz*W/2,x+px*w/2,0,z+pz*w/2,x+px*w/2,0,z+pz*w/2,X-px*W/2,0,Z-pz*W/2,X+px*W/2,0,Z+pz*W/2);x=X;z=Z;w=W}}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(v,3));const m=new T.Mesh(g,paint(0x4a2616,.8));m.visible=false;m.renderOrder=1;world.add(m);return m}
 for(let i=0;i<3;i++)cracks.push(star())
}
const dustBits=[]
function dustUp(x,y,z,vx,vy,vz,s,life=.7){if(!puffs)return;if(dustBits.length>=dustMax)dustBits.shift();dustBits.push({x,y,z,vx,vy,vz,s,life,full:life,r:Math.random()*6})}
const underHammer=p=>({x:p.x-1.18*sin(p.h),z:p.z-1.18*cos(p.h)})
function slam(p){
 const o=underHammer(p),c=p.charge||0,q=other(p),floor=level(o.x,o.z);p.done=true
 waves.push({p,x:o.x,z:o.z,floor,r:.3,far:waveReach(c)*(1-.42*(fight.mou?.(p)||0)),charge:c,hit:false});signal('slam',{p,charge:c})
 fight.boom?.(c)||(tone(92,30,.6,'triangle',.4),foley(420,70,.5,.5));hitStop=.05+.03*c;cheer(.8+c*.6);if(typeof jolt==='function')jolt(p.h,1.3+1.5*c)
 for(let i=0;i<20;i++){const h=i/20*tau,v=1.6+Math.random()*1.6;dustUp(o.x+.3*sin(h),floor+.12,o.z+.3*cos(h),v*sin(h),1.1+Math.random()*1.7,v*cos(h),.13+.13*Math.random(),.6+.3*Math.random())}
 burst({x:o.x,z:o.z,floor,h:p.h},p.h,'dust')
 if(cracks.length){const m=cracks[crackNo++%cracks.length],[rx,rz]=groundTilt(o.x,o.z);m.visible=true;m.position.set(o.x,floor+.034,o.z);m.rotation.set(rx,Math.random()*6,rz);m.scale.setScalar(.75+.55*c);m.userData.life=6}
 if(!q.air&&abs(q.floor-floor)<.6&&hypot(q.x-o.x,q.z-o.z)<1.2&&!evading(q)){waves.at(-1).hit=true;impact(q,angle(p,q),8.6,false,'hit')}
}
function waveStep(d){
 for(let i=waves.length-1;i>=0;i--){
  const w=waves[i],q=other(w.p);w.r+=waveSpeed*d*(1.15-.5*w.r/w.far)
  const L=hypot(q.x-w.x,q.z-w.z)
  if(!w.hit&&w.r>=L-.35&&L<=w.far){w.hit=true
   if(!evading(q)&&!q.air&&q.k!=='fall'&&abs(q.floor-w.floor)<.45&&!closing){const h=atan2(w.x-q.x,w.z-q.z);w.p.wave=Math.round(3+4*w.charge);q.daze=.5+.35*w.charge;if(impact(q,h,4.6,false,'onde')){q.sonne=t+.9+.5*w.charge;q.balance=min(q.balance,3)}else q.daze=0}}
  if(puffs)for(let k=0;k<3;k++){const h=Math.random()*tau;dustUp(w.x+w.r*sin(h),w.floor+.08,w.z+w.r*cos(h),1.1*sin(h),.9+Math.random()*.7,1.1*cos(h),.09+.08*Math.random(),.45)}
  if(w.r>w.far)waves.splice(i,1)
 }
}
listeners.push((name,e)=>{
 if(name==='round'||name==='town'){waves.length=dustBits.length=0;if(puffs)puffs.geometry.setDrawRange(0,0);for(const m of cracks)m.visible=false;if(warnRing)warnRing.visible=shockRing.visible=false}
 if(name!=='tick')return
 let warn=null
 for(const p of fighters)if(p.k==='hit'&&p.geste==='appuye'&&p.weapon==='hammer'&&!p.done){if(p.u>=.46)slam(p);else if(p.held||p.u>.12)warn=p}
 waveStep(e.d);if(!warnRing)return
 warnRing.visible=!!warn;if(warn){const o=underHammer(warn),R0=waveReach(warn.charge||0)*(1-.42*(1-(fight.fonce?.(warn)??1))),[rx,rz]=groundTilt(o.x,o.z);warnRing.position.set(o.x,level(o.x,o.z)+.05,o.z);warnRing.rotation.set(rx,0,rz);warnRing.scale.setScalar(R0);warnRing.children[0].material.opacity=.65+.3*sin(t*(14+14*(warn.charge||0)));warnRing.children[1].scale.setScalar(max(.01,warn.held?warn.charge:1));warnRing.children[1].material.color.setHex(warn.charge>=1?0xff6a2a:0xffb347)}
 const w=waves.at(-1);shockRing.visible=!!w;if(w){shockRing.position.set(w.x,w.floor+.06,w.z);shockRing.scale.setScalar(w.r);shockRing.material.opacity=.85*(1-w.r/w.far)}
 for(const m of cracks)if(m.visible){m.userData.life-=e.d;m.material.opacity=.8*clamp(m.userData.life);if(m.userData.life<=0)m.visible=false}
 if(!dustBits.length&&!puffs.geometry.drawRange.count)return
 let n=0;for(let i=dustBits.length-1;i>=0;i--){const s=dustBits[i];s.life-=e.d;if(s.life<=0){dustBits.splice(i,1);continue}const k=Math.exp(-3*e.d);s.vx*=k;s.vz*=k;s.vy-=2.2*e.d;s.x+=s.vx*e.d;s.y=max(level(s.x,s.z)+.03,s.y+s.vy*e.d);s.z+=s.vz*e.d
  const u=1-s.life/s.full,{position:P,puffy:Q}=puffs.geometry.attributes;P.setXYZ(n,s.x,s.y+s.s*.6,s.z);Q.setXY(n++,s.s*(2.2+4.2*u),.62*min(1,u*9)*(1-u)**1.2)}
 const G=puffs.geometry;G.setDrawRange(0,n);G.attributes.position.needsUpdate=G.attributes.puffy.needsUpdate=true;puffs.material.uniforms.tall.value=R.domElement.height
})
//@@ bruits.js
'use strict'
const voices={hands:{hz:300,ring:.1,weight:.45,edge:0},sword:{hz:1180,ring:.3,weight:.5,edge:1},sun:{hz:1420,ring:.46,weight:.55,edge:1.1},spear:{hz:1690,ring:.2,weight:.4,edge:.7},axe:{hz:760,ring:.26,weight:.8,edge:.9},hammer:{hz:270,ring:.55,weight:1.25,edge:0}}
const shells={tete:{k:.82,ring:1.7,amp:1.1},torse:{k:.6,ring:1.05,amp:1.1},bras:{k:1.12,ring:.7,amp:.9},jambe:{k:.95,ring:.62,amp:.9},ecu:{k:.48,ring:.5,amp:1}}
const chords=[[1,2.76,5.4],[1,2.32,4.25],[1,2.94,4.8],[1,1.98,3.62]]
let lastChord=-1,lastSound=null
const near9=(x,k=.06)=>x*(1+(Math.random()*2-1)*k)
function timbre(weapon,zone,nu,worn=0,kind='hit'){
 const v=voices[kind==='hit'?weapon:'hands']||voices.hands,s=shells[zone==='tete'||zone==='torse'||zone==='ecu'?zone:zone?.startsWith('bras')?'bras':'jambe']
 const n=chords.length,c=lastChord=(lastChord+1+Math.floor(Math.random()*(n-1)))%n
 return nu?{matter:'mat',hz:near9(kind==='kick'?150:205-62*v.weight),ring:.09+.05*v.weight,weight:v.weight,edge:kind==='hit'?v.edge:0,chord:c}:{matter:zone==='ecu'?'bois':'metal',hz:near9(v.hz*s.k*(1-.22*worn)),ring:v.ring*s.ring*(1-.45*worn),weight:v.weight,edge:kind==='hit'?v.edge:0,amp:s.amp,rattle:worn>.4?worn:0,chord:c}
}
function play9(o,vol=1){
 lastSound=o;if(!audioOn())return
 const w=o.weight
 if(o.matter==='mat'){
  const [k,slap,dry]=[[1,1,1],[.86,1.3,.7],[1.17,.78,1.3],[.94,1.55,1.05]][o.chord]
  tone(o.hz*k,62,.13+.09*w,'triangle',.3*vol*(.7+.5*w));foley(near9(520*slap,.1),170,(.09+.05*w)/dry,.5*vol*dry);foley(near9(1500*slap,.15),500,.045,.2*vol*dry);if(o.edge)foley(near9(4300,.14),1500,.1*k,.14*o.edge*vol);return
 }
 const wood=o.matter==='bois';chords[o.chord].forEach((k,i)=>{const f=near9(o.hz*k,.012);if(f<9000)tone(f,f*.985,max(.05,o.ring*(1-.24*i)),i?'sine':'triangle',(wood?.05:.1)*vol*o.amp*(w>1?1.25:1)/(1+i*(w>1?.25:.8)))})
 foley(near9(wood?620:3100,.12),wood?170:700,wood?.13:.07,(wood?.4:.27)*vol);tone(near9(wood?165:125),52,.1+.12*w,'sine',min(.2,.24*w)*vol+.05)
 if(o.edge&&!wood)foley(near9(6200,.1),3600,.09,.07*o.edge*vol)
 if(o.rattle)for(const d of [70,135])later(()=>{const f=near9(1900,.2);tone(f,f*.97,.05,'triangle',.035*o.rattle);foley(4200,2400,.03,.05*o.rattle)},d)
}
fight.knock=(p,q,kind,spot)=>{
 const c=p.corps;if(!c)return false
 if(!spot){
  const bare=!hasShield(p)&&!p.armed;play9(bare?timbre(q.weapon,'brasG',c.fer.brasG<=0||typeof poings26==='object'&&!poings26.couvert(p,'brasG'),0,kind):timbre(q.weapon,'ecu',false,0,kind),bare?.8:1);if(!bare&&kind==='hit'&&voices[q.weapon].edge)clangRing(q.weapon);return true
 }
 const f=c.fer[spot.z]/places[spot.z].fer;play9(timbre(q.weapon,spot.z,spot.nu,1-f,kind));return true
}
const clangRing=w=>{const f=near9(voices[w].hz*1.35);tone(f,f*.97,.24,'triangle',.06);tone(f*1.71,f*1.69,.3,'sine',.045)}
fight.swish=p=>{const v=voices[p.weapon],g=p.geste?gestes[p.geste].d:1;foley(near9(3300-1650*v.weight),near9(260),.15+.1*v.weight*g,.2+.16*v.weight);return true}
fight.clink=(force=1,kind='plaque')=>{if(!audioOn())return;if(kind==='membre'){foley(300,110,.09,.2*force);return}const f=near9(kind==='arme'?1350:940,.16);chords[Math.floor(Math.random()*4)].forEach((k,i)=>tone(f*k,f*k*.98,(kind==='arme'?.26:.15)/(1+i*.5),i?'sine':'triangle',.075*force/(1+i)));foley(2600,700,.05,.1*force)}
fight.boom=c=>{if(!audioOn())return true;tone(near9(96),30,.62+.3*c,'sine',.36);tone(near9(190),52,.3,'triangle',.24);foley(near9(420),80,.5+.2*c,.5);foley(1500,240,.3,.26);later(()=>foley(700,200,.6,.12+.08*c),90);for(const k of [1,2.4,3.9])tone(near9(210*k,.02),200*k,.5/k+.15,'triangle',.05);return true}
//@@ pas.js
'use strict'

const grenier=(()=>{
 const F=32000,{sin,cos,max,min,abs,floor,random,round,ceil,sqrt,exp,PI}=Math,tau=2*PI,moules={},sacs={},al=(a,b)=>a+(b-a)*random(),chance=k=>random()<k,toile=d=>new Float32Array(ceil(d*F))
 const mode=(x,q,f,a,k)=>{const w=tau*f/F,r=exp(-1/(a*F)),c=2*r*cos(w),d=r*r,i0=max(0,round(q*F)),n=min(x.length,i0+ceil(a*F*7));let p=0,s=k*r*sin(w);for(let i=i0;i<n;i++){x[i]+=p;const y=c*s-d*p;p=s;s=y}}
 const souffle=(x,q,{a=.002,d=.03,lo=300,hi=4000,k=1,n=0,rude=0})=>{
  const A=1-exp(-tau*hi/F),B=1-exp(-tau*lo/F),r=exp(-1/(d*F)),m=max(1,round(a*F)),i0=max(0,round(q*F)),fin=min(x.length,i0+m+ceil(d*F*7)),seuil=n/F,fort=n?sqrt(1/max(seuil,.002))*.8:1;let l=0,h=0,b=0,e=1,ph=6*random(),gris=1
  for(let i=i0;i<fin;i++){const u=i-i0,v=u<m?u/m:(e*=r);if(rude){ph+=tau*rude/F*(.7+.6*random());gris=.35+.65*max(0,sin(ph))}const o=n?(random()<seuil?(random()*2-1)*fort:0):random()*2-1;l+=A*(o*v*gris-l);h+=A*(l-h);b+=B*(h-b);x[i]+=k*(h-b)}}
 const glisse=(x,q,f0,f1,a,k,g=.25)=>{const r=exp(-1/(a*F)),v=exp(-1/(a*g*F)),i0=max(0,round(q*F)),n=min(x.length,i0+ceil(a*F*6));let p=0,e=k,d=1;for(let i=i0;i<n;i++){d*=v;e*=r;p+=tau*(f1+(f0-f1)*d)/F;x[i]+=e*sin(p)*min(1,(i-i0)/24)}}
 const masse=(x,q,f0,f1,a,k)=>glisse(x,q,f0,f1,a,k),bulle=(x,q,f,a,k)=>glisse(x,q,f,f*al(1.25,1.7),a,k,1.6)
 const doser=(x,v)=>{const A=1-exp(-tau*420/F);let l=0,e=0,haut=0;for(const s of x){l+=A*(s-l);const y=s-l*.8;e+=y*y}const k=v/sqrt(e/(F*.1)+1e-9),n=x.length,f=min(n>>2,190);for(let i=0;i<n;i++){x[i]*=k*(n-i<f?(n-i)/f:1);haut=max(haut,abs(x[i]))}if(haut>.95)for(let i=0;i<n;i++)x[i]*=.95/haut;return x}
 const forger=k=>{const m=moules[k],x=toile(m.d);m.f(x);return doser(x,m.v)}
 const sac=k=>sacs[k]??={g:[],der:-1,tour:0,vieux:0}
 const choisir=k=>{const s=sac(k),n=moules[k].n;let i=floor(random()*(s.der<0?n:n-1));if(s.der>=0&&i>=s.der)i++;s.der=i;return i}
 const crus={}
 const prendre=(k,i,calme=true)=>{const s=sac(k),m=moules[k];if(calme&&++s.tour>11&&(R.software||crus[k]?.length)){s.tour=0;s.vieux=(s.vieux+1)%m.n;s.g[s.vieux]=null}return s.g[i]??=(()=>{const x=crus[k]?.pop()||forger(k),b=sound.createBuffer(1,x.length,F);b.copyToChannel?b.copyToChannel(x,0):b.getChannelData(0).set(x);return b})()}
 const G={F,moules,al,chance,mode,souffle,masse,bulle,glisse,forger,choisir,vives:0,nees:0,
  mouler(k,d,v,n,f){moules[k]={d,v,n,f}},
  garnir(k){const m=moules[k];if(!m||(crus[k]?.length||0)>=m.n-(sacs[k]?.g.filter(Boolean).length||0)+1)return false;(crus[k]??=[]).push(forger(k));return true},
  voix(k,{i=choisir(k),g=1,v=1,q=0,vers=master,echo=null,calme}={}){
   if(!audioOn()||G.vives>22)return null
   const s=sound.createBufferSource(),n=sound.createGain();s.buffer=prendre(k,i,calme);s.playbackRate.value=v;n.gain.value=g;s.connect(n);n.connect(vers);if(echo)n.connect(echo)
   G.vives++;G.nees+=2;s.onended=()=>{G.vives--;s.disconnect();n.disconnect()};s.start(sound.currentTime+max(0,q));return s}}
 return G
})()

{
 const {mouler,mode,souffle,masse,bulle,al,chance}=grenier,va=(k,e=.5)=>k*al(1-e,1+e)
 const pave=(x,q=0,k=1)=>{const b=al(160,246);mode(x,q,b,al(.015,.024),va(.62*k));mode(x,q,b*al(2,2.8),al(.009,.015),va(.8*k));mode(x,q,al(800,1420),al(.005,.009),va(.7*k,.6));mode(x,q,al(1700,2900),al(.0024,.0044),va(.46*k,.7));souffle(x,q,{a:.0004,d:al(.0018,.0036),lo:1300,hi:al(4200,7000),k:va(1.9*k,.6)});masse(x,q,al(118,140),70,.017,va(.42*k))}
 const arete=(x,q,k)=>{mode(x,q,al(700,1900),al(.004,.008),k);souffle(x,q,{a:.0003,d:.0018,lo:1600,hi:6000,k:k*1.1})}
 mouler('paveT',.15,.07,8,x=>{pave(x);souffle(x,.002,{a:.006,d:al(.01,.032),lo:1700,hi:5600,k:va(1.2,.85),n:900});if(chance(.62))arete(x,al(.008,.03),al(.2,.65))})
 mouler('paveP',.13,.045,8,x=>{const b=al(230,372);mode(x,0,b,al(.008,.013),va(.6));mode(x,0,al(960,1900),al(.004,.007),va(.55,.7));souffle(x,0,{a:.0008,d:al(.002,.004),lo:1200,hi:5200,k:va(.9,.7)});souffle(x,.003,{a:al(.005,.018),d:al(.014,.038),lo:1300,hi:al(3600,5600),k:va(1.5,.7),n:al(1000,2200)});if(chance(.42))arete(x,al(.01,.042),al(.15,.45))})
 mouler('galetT',.16,.07,7,x=>{pave(x,0,al(.7,1));let q=0;for(let i=0,n=2+floor(al(0,2.9));i<n;i++)arete(x,q+=al(.007,.026),al(.25,.9))})
 mouler('galetP',.15,.05,7,x=>{let q=0;mode(x,0,al(220,350),.011,va(.6));for(let i=0,n=2+floor(al(0,2.9));i<n;i++){arete(x,q,al(.25,.8));q+=al(.008,.03)}souffle(x,.004,{a:.01,d:.026,lo:1200,hi:4600,k:va(1,.7),n:1100})})
 mouler('dalleT',.17,.068,8,x=>{const b=al(134,200);mode(x,0,b,al(.018,.032),va(.7));mode(x,0,b*al(2.6,3.3),al(.011,.017),va(.9));mode(x,0,al(560,920),al(.009,.014),va(.8,.6));mode(x,0,al(1250,2150),al(.0035,.006),va(.5,.7));souffle(x,0,{a:.0004,d:al(.0022,.004),lo:1000,hi:al(3600,5600),k:va(1.5,.6)});masse(x,0,al(108,128),62,.02,va(.5))})
 mouler('dalleP',.12,.042,8,x=>{mode(x,0,al(200,320),al(.01,.015),va(.7));mode(x,0,al(700,1250),al(.005,.009),va(.6,.6));souffle(x,0,{a:.0007,d:al(.002,.0036),lo:1100,hi:4600,k:va(.8,.7)});souffle(x,.003,{a:al(.004,.014),d:al(.009,.026),lo:1100,hi:3900,k:va(.6,.8)})})
 const planche=(x,b,k,q=0)=>{mode(x,q,b,al(.03,.06)*k,va(.85,.65));mode(x,q,b*al(1.8,2.55),al(.02,.044)*k,va(.9,.65));mode(x,q,b*al(2.9,4.3),al(.012,.026)*k,va(1,.7));mode(x,q,b*al(4.8,7.6),al(.006,.015)*k,va(.8,.8));mode(x,q,al(1200,2600),al(.002,.005),va(.36,.85))}
 Object.assign(grenier,{planche,arete});mouler('boisT',.24,.07,8,x=>{planche(x,al(98,176),1);souffle(x,0,{a:.0008,d:al(.0022,.006),lo:450,hi:al(1900,4200),k:va(1.3,.75)});masse(x,0,95,58,.028,va(.42))})
 mouler('boisP',.17,.043,8,x=>{planche(x,al(160,255),.62);souffle(x,.002,{a:al(.004,.013),d:al(.01,.03),lo:650,hi:3000,k:va(.6,.8)})})
 mouler('creuxT',.34,.074,8,x=>{const b=al(72,110);planche(x,b,1.6);mode(x,.001,al(200,285),al(.04,.06),va(.6));souffle(x,0,{a:.001,d:.004,lo:400,hi:al(1900,3200),k:va(.95,.6)});if(chance(.42)){const q=al(.012,.04);mode(x,q,al(360,680),.012,al(.2,.5));souffle(x,q,{a:.0006,d:.003,lo:600,hi:3000,k:.4})}})
 mouler('creuxP',.24,.046,8,x=>{planche(x,al(114,186),1.05);souffle(x,.002,{a:al(.004,.011),d:al(.012,.026),lo:600,hi:2800,k:va(.55,.8)})})
 mouler('grince',.24,.02,6,x=>{let q=.01,p=al(.011,.017);const f=al(430,720);while(q<.2){mode(x,q,f*al(.97,1.03),.005,.5);mode(x,q,f*2.7,.0028,.3);q+=p*=al(.93,1.02)}})
 mouler('tapisT',.13,.026,7,x=>{masse(x,0,al(100,118),60,.021,va(.8,.3));souffle(x,0,{a:.003,d:al(.012,.02),lo:100,hi:al(420,640),k:va(3)});souffle(x,.004,{a:.01,d:al(.018,.034),lo:1100,hi:2800,k:va(.2,.7)});mode(x,.001,al(112,150),.026,va(.24))})
 mouler('tapisP',.12,.018,7,x=>{masse(x,0,122,76,.013,va(.4));souffle(x,0,{a:al(.004,.009),d:al(.014,.026),lo:110,hi:al(520,800),k:va(2.4)});souffle(x,.004,{a:.012,d:al(.016,.032),lo:1200,hi:3000,k:va(.24,.7)})})
 mouler('terreT',.17,.044,8,x=>{masse(x,0,al(114,136),62,.024,va(.8,.35));souffle(x,0,{a:.0014,d:al(.01,.022),lo:140,hi:al(760,1200),k:va(2.9)});souffle(x,.004,{a:.005,d:al(.02,.05),lo:700,hi:3000,k:va(1.6,.8),n:al(180,360)})})
 mouler('terreP',.17,.033,8,x=>{masse(x,0,140,86,.013,va(.3));souffle(x,0,{a:al(.005,.014),d:al(.018,.04),lo:240,hi:al(1150,1900),k:va(1.5)});souffle(x,.005,{a:al(.006,.016),d:al(.026,.05),lo:800,hi:3200,k:va(1.6,.75),n:al(240,480)})})
 mouler('herbeT',.24,.034,8,x=>{masse(x,0,al(94,110),60,.02,va(.4));souffle(x,0,{a:.006,d:al(.015,.026),lo:110,hi:al(520,800),k:va(1.3)});souffle(x,.002,{a:al(.01,.026),d:al(.028,.062),lo:al(900,1500),hi:al(3000,4700),k:va(1.7),n:al(900,2100)})})
 mouler('herbeP',.26,.03,8,x=>{souffle(x,0,{a:al(.016,.046),d:al(.03,.066),lo:al(1000,1700),hi:al(3300,5000),k:va(1.8,.35),n:al(700,1700)});for(let i=0,n=floor(al(0,4.9));i<n;i++)souffle(x,al(.01,.1),{a:.0003,d:al(.0009,.0024),lo:1400,hi:5200,k:al(.3,1.1)})})
 mouler('sableT',.19,.042,8,x=>{masse(x,0,al(88,102),56,.02,va(.34));souffle(x,0,{a:.002,d:al(.01,.018),lo:130,hi:al(620,980),k:va(1.2)});souffle(x,.001,{a:al(.004,.013),d:al(.02,.046),lo:al(420,620),hi:al(2900,4300),k:va(1.7,.35),n:al(3600,6400)})})
 mouler('sableP',.24,.034,8,x=>{souffle(x,0,{a:al(.01,.03),d:al(.026,.064),lo:al(560,900),hi:al(2700,4200),k:va(1.7,.35),n:al(2000,5200)})})
 mouler('eauT',.28,.052,7,x=>{masse(x,0,142,74,.018,va(.36));souffle(x,0,{a:al(.002,.005),d:al(.028,.064),lo:480,hi:al(3700,5600),k:va(1.5,.3)});for(let i=0,n=3+floor(al(0,2.9));i<n;i++)bulle(x,al(.02,.13),al(420,1150),al(.008,.018),al(.1,.3))})
 mouler('eauP',.3,.038,7,x=>{souffle(x,0,{a:.012,d:al(.034,.074),lo:1100,hi:6000,k:va(.8),n:2600});for(let i=0,n=4+floor(al(0,3.9));i<n;i++)bulle(x,al(.01,.19),al(520,1700),al(.006,.014),al(.12,.36))})
 mouler('boueT',.2,.042,7,x=>{masse(x,0,118,60,.026,va(.6));souffle(x,0,{a:al(.004,.009),d:al(.02,.044),lo:190,hi:al(1000,1600),k:va(2.4,.3),rude:al(38,64)})})
 mouler('boueP',.22,.03,7,x=>{souffle(x,0,{a:al(.014,.026),d:.036,lo:300,hi:1800,k:va(1.4,.3),rude:al(44,80)});for(let i=0;i<3;i++)bulle(x,al(.02,.12),al(220,520),al(.01,.02),al(.15,.5))})
 mouler('nuT',.12,.034,7,x=>{masse(x,0,142,84,.018,va(.5));souffle(x,0,{a:.001,d:al(.006,.013),lo:260,hi:al(1300,2200),k:va(1.7,.3)})})
 mouler('maille',.17,.02,8,x=>{for(let i=0,n=12+floor(al(0,18));i<n;i++){const q=al(0,1)*al(.02,.11);mode(x,q,al(3000,7600),al(.003,.009),al(.1,.5)*(1-q*6))}souffle(x,0,{a:.014,d:.034,lo:3200,hi:8000,k:.14})})
 mouler('plaque',.26,.02,8,x=>{const un=(q,k)=>{const f=al(1250,2600);[1,al(1.38,1.6),al(2,2.3),al(2.7,3.2)].forEach((r,i)=>mode(x,q,f*r,.046/(1+i*.6)*al(.6,1.4),va(k/(1+i*.7))));mode(x,q,al(400,700),.012,va(.55*k));souffle(x,q,{a:.0004,d:.002,lo:2200,hi:7000,k:.3*k})};un(0,1);if(chance(.55))un(al(.03,.095),al(.25,.7))})
 mouler('cuir',.2,.017,7,x=>{let q=.004,p=al(.006,.011);const f=al(480,900),n=7+floor(al(0,7));for(let i=0;i<n;i++){const k=sin(PI*(i+.6)/n);mode(x,q,f*al(.96,1.05),.0044,k);mode(x,q,f*al(2.2,2.7),.0022,.45*k);q+=p*=al(.9,1.04)}})
 mouler('etoffe',.32,.018,7,x=>{souffle(x,0,{a:al(.03,.055),d:al(.045,.075),lo:260,hi:1700,k:1,rude:al(11,19)})})
 mouler('racle',.3,.03,7,x=>{souffle(x,0,{a:al(.03,.07),d:al(.03,.05),lo:650,hi:3300,k:1.2,rude:al(70,140)});souffle(x,.01,{a:.04,d:.04,lo:1500,hi:5200,k:va(.8),n:700})})
 mouler('sabotT',.13,.07,8,x=>{const b=al(520,800);mode(x,0,b,al(.01,.016),va(1,.35));mode(x,0,b*al(1.8,2.35),al(.007,.011),va(.8));mode(x,0,al(2600,4300),.006,va(.34,.7));masse(x,0,182,92,.016,va(.5));souffle(x,0,{a:.0004,d:.0026,lo:1300,hi:6000,k:va(1,.6)});const q=al(.006,.017);mode(x,q,b*al(1.03,1.34),.009,al(.25,.7));souffle(x,q,{a:.0004,d:.002,lo:1500,hi:6000,k:al(.2,.6)})})
 mouler('sabotM',.2,.052,8,x=>{masse(x,0,al(102,120),58,.034,va(.9,.35));souffle(x,0,{a:.003,d:al(.014,.032),lo:120,hi:al(760,1200),k:va(2.4)});souffle(x,.004,{a:.01,d:al(.024,.046),lo:900,hi:3600,k:va(1.2,.7),n:900})})
}

const sols9={pave:{f:1,h:'pierre'},galet:{f:1,h:'pierre'},dalle:{f:.95,h:'pierre'},brique:{m:'dalle',f:.92,v:1.12,h:'pierre'},bois:{f:.95,h:'bois'},creux:{f:1,h:'bois'},tapis:{f:.75,h:'tapis'},terre:{f:.85,h:'terre'},herbe:{f:1,h:'herbe'},sable:{f:.95,h:'sable'},eau:{f:1,h:'eau'},boue:{f:.9,h:'eau'}}
const semelle={on:true,dernier:null,combat:false,vus:new WeakMap(),habitude:{},marche:0,force:.22,
 salles:{taverne:{tapis:[[-3.4,1.9,1.35]]},logis:{tapis:[[-.2,.6,3.3,2.3]]}}}
{
 const S=semelle,{al,chance,choisir,voix}=grenier,matieres=['pave','dalle','terre','sable','herbe','bois','galet','brique']
 let nappes=null
 S.relever=()=>{
  nappes=[];const garde=soils.rang;soils.rang=100
  const rien=()=>0,N={I:[],P:[],N:[],K:[],T:[],M:[],R:[],S:[],lots:[],n:0,vert:rien,face:rien,milieu:rien,entre:rien,tache:rien,lot:rien,
   patch(plan,nu,nv,{rang=soils.rang++,a=soil.pave,b=soil.herbe,blend=null,wet=0}={}){nappes.push({plan,nu,nv,rang,a,b,blend,wet})},
   pointe(T3){nappes.push({plan:(u,v)=>v?T3[2]:[mix(T3[0][0],T3[1][0],u),mix(T3[0][1],T3[1][1],u)],nu:1,nv:1,rang:soils.rang++,a:soil.dalle,b:soil.dalle,blend:null,wet:0})}}
  for(const f of [...soilWorks,...soils.dehors])try{f(N)}catch{}
  soils.rang=garde;nappes.sort((p,q)=>q.rang-p.rang)
  return nappes.length
 }
 const tramer=q=>{const {nu,nv,plan}=q,X=q.X=new Float64Array((nu+1)*(nv+1)),Z=q.Z=new Float64Array(X.length),c=q.c=[1e9,-1e9,1e9,-1e9];let n=0;for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++){const [x,z]=plan(i/nu,j/nv);X[n]=x;Z[n++]=z;if(x<c[0])c[0]=x;if(x>c[1])c[1]=x;if(z<c[2])c[2]=z;if(z>c[3])c[3]=z}return c}
 const preparer=()=>{if(!nappes)S.relever();const l=nappes.filter(q=>!q.c).slice(0,9);for(const q of l)tramer(q);if(l.length)later(preparer,45)}
 const dans=(q,x,z)=>{
  const c=q.c||tramer(q);if(x<c[0]||x>c[1]||z<c[2]||z>c[3])return null;const {nu,nv,X,Z}=q
  for(let j=0;j<nv;j++)for(let i=0;i<nu;i++){const a=j*(nu+1)+i,d=a+nu+1;for(const [p,q,r,h] of [[a,a+1,d,0],[d+1,d,a+1,1]]){
   const D=(Z[q]-Z[r])*(X[p]-X[r])+(X[r]-X[q])*(Z[p]-Z[r]);if(abs(D)<1e-9)continue
   const l=((Z[q]-Z[r])*(x-X[r])+(X[r]-X[q])*(z-Z[r]))/D,m=((Z[r]-Z[p])*(x-X[r])+(X[p]-X[r])*(z-Z[r]))/D;if(l<-1e-6||m<-1e-6||l+m>1.000001)continue
   const U=m,V=1-l-m;return h?[(i+1-U)/nu,(j+1-V)/nv]:[(i+U)/nu,(j+V)/nv]}}
  return null
 }
 const nappeEn=(x,z)=>{
  if(!nappes)S.relever()
  for(const q of nappes){const p=dans(q,x,z);if(!p)continue;const k=q.blend?clamp(q.blend(...p,x,z,0)):0,e=typeof q.wet==='function'?q.wet(...p,x,z):q.wet,A=matieres[q.a],B=matieres[q.b]
   return {k:k>.55?B:A,k2:k>.78||k<.25?undefined:k>.55?A:B,eau:clamp((e-.13)/.15)}}
  return null
 }
 const surTapis=(L,x,z)=>L?.some(([X,Z,w,d])=>d===undefined?hypot(x-X,z-Z)<w:abs(x-X)<w/2&&abs(z-Z)<d/2)
 S.sol=(X,Z,salle=null)=>{
  if(salle){const o=S.salles[salle.k]||{},x=toTown(X,Z).x-salle.x,z=toTown(X,Z).z-salle.z,chez=salle.k==='logis'&&typeof nid==='object'&&nid.pose.some(q=>nidGoods[q.k]?.kind==='tapis'&&nidOver(q,x,z));return {k:chez||surTapis(o.tapis,x,z)?'tapis':o.sol||'bois',eau:0,echo:'salle'}}
  const p=toTown(X,Z);let r
  if(roam?.active&&horsLice9(p)){
   const q=lieuxPres(p.x,p.z).find(q=>!q.room&&inside(q,p.x,p.z)),mer=q?.k==='ponton'||q?.k==='bout'
   r=q?.seuil?{k:'bois',eau:0}:nappeEn(p.x,p.z)||{k:{passage:'dalle',cour:'dalle',portail:'dalle',descente:'galet',quai:'dalle',mole:'dalle',allee:'sable',lices:'herbe',pre:'terre',sentier:'terre',ponton:'bois',bout:'bois'}[q?.k]||'pave',eau:0};if(mer||r.k==='bois'&&p.x>34)r.k='creux'
   r.echo=q?.roof?'voute':p.z>46.4&&p.z<50.2&&abs(p.x)<3.4||abs(p.x-17.4)<1.3&&abs(p.z-67)<3?'porche':'';return r
  }
  const pad=platformAt(X,Z),L=hypot(X,Z);if(pad)return {k:layout==='pont'?'creux':layout==='marche'||pad.axis==='z'?'dalle':'bois',eau:0,echo:''}
  const h=typeof piste==='object'&&piste?piste.humide(X,Z):0;if(h>.45)return {k:h>.8?'eau':'boue',eau:0,echo:''}
  return L<2.8||L>16.6&&L<17.9?{k:'dalle',k2:'sable',eau:0,echo:''}:{k:'sable',eau:0,echo:''}
 }

 const portes9={gladiateur:[0,.1,.42],viking:[.3,.06,.34],croise:[.62,.06,.12],jade:[.5,.1,.1],dragon:[.5,.12,.1]},tenueDe=p=>{if(p.outfit&&p.outfit!=='armure')return null;const T=portes9[souche12(p.look?.armure)]||[.26,.24,.14],n=p.nippes;return n?[n.plastron?T[0]:0,n.jambes?T[1]:0,T[2]]:T}
 const hachage=(x,z)=>{const n=Math.sin(floor(x*1.7)*12.9898+floor(z*1.7)*78.233)*43758.5453;return n-floor(n)}
 const usure=(h)=>clamp(.68*(S.habitude[h]||0)+.32*S.marche)
 S.vieillir=(h,dt,arret)=>{
  for(const k in S.habitude)S.habitude[k]*=Math.exp(-dt/(arret?3.4:26));if(arret){S.marche*=Math.exp(-dt/3.4);return}
  const q=S.habitude[h]||0;S.habitude[h]=q+(1-q)*(1-Math.exp(-dt/11));S.marche+=(1-S.marche)*(1-Math.exp(-dt/26))
 }
 S.tirer=(p,l,vel,ou=S.sol(l?.px??p.x,l?.pz??p.z,p===a?roomNow:null))=>{
  let v=S.vus.get(p);if(!v)S.vus.set(p,v={t:-9,fort:false,suite:0,phrase:1,vel:0,relance:6,peau:al(.98,1.02)})
  const moi=p===a,dt=t-v.t,connu=k=>sols9[k]?k:'dalle',K=connu(ou.k),o=sols9[K],m=o.m||K,K2=ou.k2&&connu(ou.k2),m2=K2?sols9[K2].m||K2:m
  if(moi){if(dt>.9||dt<0)S.vieillir('',clamp(abs(dt)-.5,0,30),true);else S.vieillir(o.h,dt,false);if(vel>4.4&&v.vel<3&&dt<1.5){for(const k in S.habitude)S.habitude[k]*=.5;S.marche*=.45}}
  const presse=dt>=0&&dt<.17;let fort=!presse||!v.fort;if(presse&&fort&&++v.suite>v.relance){fort=false;v.suite=0;v.relance=floor(al(4,10))}
  v.phrase=clamp(v.phrase+al(-.09,.09)+(1-v.phrase)*.12,.78,1.2)
  const u=moi?usure(o.h)*(S.combat?.5:1):S.combat?.15:.3,allure=clamp((vel-.8)/4.4),cote=l?.f<0?-1:1,note=1+(o.h==='bois'?.24:.13)*(hachage(l?.px??p.x,l?.pz??p.z)-.5),nu=p.outfit&&p.outfit!=='armure'
  let hauteur;do hauteur=v.peau*note*(1+.022*cote)*al(.93,1.075)*(1+.03*allure);while(abs(hauteur-(v.hauteur||0))<.006);v.hauteur=hauteur
  const g=o.f*(.55+.45*allure)*v.phrase*(1-.62*ease(u))*al(.78,1.2)*(moi?1:.8),T0={k:(nu&&o.h==='pierre'?'nu':m)+'T',g:g*(fort?1:0),v:hauteur*(o.v||1),q:al(0,.009)},P0={k:m2+'P',g:g*(fort?al(.72,1.02):al(.42,.66)),v:hauteur*(o.v||1)*al(.95,1.07),q:T0.q+(fort?clamp(.155/max(vel,.9),.024,.12)*al(.86,1.18):0)}
  const couches=[];if(fort){couches.push(T0);T0.i=choisir(T0.k)}P0.i=choisir(P0.k);couches.push(P0)
  if(ou.eau>.05&&ou.k!=='eau'){const k=fort?'eauT':'eauP';couches.push({k,i:choisir(k),g:g*.9*ou.eau*(fort?1:.6),v:al(.9,1.12),q:T0.q+.004});if(ou.eau>.6)for(const c of [T0,P0])c.g*=.55}
  const tenue=tenueDe(p);if(fort&&tenue){
   const reste=1-.84*ease(u),[maille,plaque,cuir]=tenue,x=Math.random(),k=x<maille*reste?'maille':x<(maille+cuir)*reste?'cuir':x<(maille+cuir+.16*allure)*reste&&p.cape?'etoffe':''
   if(k)couches.push({k,i:choisir(k),g:g*al(.5,1),v:al(.88,1.14),q:al(.004,.05)})
   if(chance(plaque*reste*(presse?.7:1)))couches.push({k:'plaque',i:choisir('plaque'),g:g*al(.35,.95),v:al(.86,1.18),q:al(.01,.07)})
  }
  if(fort&&m==='creux'&&chance(.07*(1-.7*u)))couches.push({k:'grince',i:choisir('grince'),g:g*al(.5,1),v:al(.8,1.2),q:al(.03,.09)})
  Object.assign(v,{t,fort,vel});return {p,sol:ou.k,sol2:ou.k2||ou.k,eau:ou.eau,echo:ou.echo,cote,fort,vel,usure:u,hauteur,g,couches}
 }

 let R9=null
 const reseau=()=>{if(R9?.sound===sound)return R9;const bus=sound.createGain();bus.gain.value=1;bus.connect(master);const place=()=>{if(!sound.createStereoPanner)return {n:bus,p:0};const n=sound.createStereoPanner();n.connect(bus);return {n,p:0}};return R9={sound,bus,moi:[place(),place()],eux:[place(),place(),place()],tour:0}}
 const poser=(c,v)=>{if(c.n.pan&&abs(c.p-v)>.01){c.n.pan.value=v;c.p=v}return c.n}
 const repond=k=>{const N=reseau();if(!sound.createConvolver)return null;return N[k]??=(()=>{const [d,hi,g]=k==='voute'?[.95,3400,.4]:k==='porche'?[.5,3000,.24]:[.34,2100,.24],F=sound.sampleRate||44100,n=floor(d*F),b=sound.createBuffer(1,n,F),x=b.getChannelData(0),A=1-Math.exp(-tau*hi/F);let l=0,e=0;for(let i=floor(.009*F);i<n;i++){const u=i/n;l+=A*(1-.6*u)*((Math.random()*2-1)*Math.exp(-6.2*u)-l);x[i]=l;e+=l*l}const c=sound.createConvolver(),s=sound.createGain();c.normalize=false;for(let i=0;i<n;i++)x[i]/=Math.sqrt(e);c.buffer=b;s.gain.value=g;s.connect(c);c.connect(N.bus);return s})()}
 const lieu=(x,z)=>{const dx=x-a.x,dz=z-a.z,L=hypot(dx,dz);return [clamp((dx*cos(yaw)-dz*sin(yaw))/6,-.8,.8),L]}
 S.poids=()=>R9?{fixes:1+R9.moi.length+R9.eux.length}:null
 S.jouer=(o,k=1)=>{
  S.dernier=o;if(!audioOn())return 0;const N=reseau(),moi=o.p===a;let sortie,g=k*S.force
  if(moi){sortie=poser(N.moi[o.cote<0?0:1],o.cote*.09);if(S.combat)g*=.55}
  else{
   const [pan,L]=lieu(o.p.x,o.p.z);if(L>13)return 0;const v=S.vus.get(o.p),vient=clamp(((v.loin??L)-L)*5,-.3,1);v.loin=L;const dos=S.combat&&(o.p.x-a.x)*-sin(yaw)+(o.p.z-a.z)*-cos(yaw)<0;g*=(S.combat?1.05+.35*vient:.5)*(dos?1.3:1)/(1+(L/(S.combat?6.5:4.2))**2);sortie=poser(N.eux[N.tour=(N.tour+1)%N.eux.length],pan)
  }
  if(g*o.g<.012)return 0
  const echo=o.echo?repond(o.echo):null;let n=0
  for(const c of o.couches)if(voix(c.k,{i:c.i,g:c.g*g,v:c.v,q:c.q,vers:sortie,echo:c.k==='etoffe'||c.k==='cuir'?null:echo,calme:!S.combat}))n+=2
  return n
 }
 const baisser=(k=.3,d=.3)=>{if(!audioOn()||!R9||R9.sound!==sound)return;const g=R9.bus.gain,q=sound.currentTime;g.cancelScheduledValues?.(q);g.setTargetAtTime(k,q,.008);g.setTargetAtTime(1,q+d,.12)}

 let pose9=null,bouge=0,repos=8,racla=true,vu={x:0,z:0,t:0}
 stepSound=p=>{pose9=p}
 const reception=(p,k=1)=>{if(!S.on)return;const o=S.tirer(p,null,4.8);S.jouer(o,k);if(audioOn()){const q=S.tirer(p,{f:-o.cote,px:p.x,pz:p.z},4.8);q.couches=q.couches.slice(0,1);q.couches[0].q+=al(.012,.03);S.jouer(q,k*.7)}}
 const racler=k=>{if(!audioOn())return;const N=reseau();voix('racle',{g:S.force*k*al(.6,1.05),v:al(.85,1.2),vers:poser(N.moi[chance(.5)?0:1],0)})}
 listeners.push((nom,e)=>{
  if(!S.on)return
  if(nom==='step'){
   const p=e.p;if(pose9===p)pose9=null;S.combat=!!bot&&!roam.active;if(p===a&&e.vel>1.6)racla=false
   if(e.vel<.7||p.ride)return;if(p!==a&&hypot(p.x-a.x,p.z-a.z)>13)return
   S.jouer(S.tirer(p,e.l,e.vel))
  }else if(nom==='draw'){
   if(pose9){const p=pose9;pose9=null;reception(p)}
   if(t>vu.t){if(hypot(a.x-vu.x,a.z-vu.z)>.7*(t-vu.t))bouge=t;vu.x=a.x;vu.z=a.z;vu.t=t}
   if(!racla&&t-bouge>.12){racla=true;repos=al(7,17);if(!a.air&&!a.ride&&!a.k&&chance(.7))racler(.75)}
   if(racla&&t-bouge>repos&&!S.combat&&!a.ride&&!paused){repos+=al(9,24);if(chance(.6)){const k=chance(.5)?'cuir':'maille';if(audioOn())voix(k,{g:.3*al(.6,1),v:al(.85,1.15),vers:poser(reseau().moi[0],0)})}}
  }
  else if(nom==='hit')baisser(.22,.34);else if(nom==='block'||nom==='parry'||nom==='break')baisser(.3,.26)
  else if(nom==='town'&&e.open&&!nappes)later(preparer,900)
 })
 const corne=[1,.93,1.08,.965],cheval={t:-9,use:0}
 S.sabot=(i,s)=>{
  const h=a.ride?.horse,f=h?.feet?.[i]||a,ou=S.sol(f.x,f.z,null),mou=['terre','herbe','sable','boue','tapis'].includes(ou.k),dt=t-cheval.t;cheval.t=t;cheval.use=dt>1.2||dt<0?cheval.use*Math.exp(-clamp(abs(dt),0,30)/4):cheval.use+(1-cheval.use)*(1-Math.exp(-dt/14))
  const g=(.5+.5*clamp(s/7))*(1-.55*ease(cheval.use))*al(.8,1.15)*(i===2?1.12:1),k=mou?'sabotM':'sabotT',L=[{k,i:choisir(k),g,v:corne[i&3]*al(.95,1.055),q:al(0,.008)}]
  if(ou.k==='creux'||ou.k==='bois')L.push({k:'creuxT',i:choisir('creuxT'),g:g*.7,v:corne[i&3]*al(.8,.95),q:0});if(ou.eau>.2||ou.k==='eau')L.push({k:'eauT',i:choisir('eauT'),g:g*.7,v:al(.8,1),q:.004})
  return {p:a,sol:ou.k,eau:ou.eau,echo:ou.echo,cote:i&1?1:-1,g,mou,couches:L}
 }
 hoofBeat=(i,s)=>{const o=S.sabot(i,s);S.jouer(o,.55);if(s>6.5&&o.mou&&i>1&&a.ride?.horse)burst({x:a.ride.horse.feet[i].x,z:a.ride.horse.feet[i].z,floor:a.floor},a.h+PI,'dust')}
}
//@@ bruitage.js
'use strict'
const bruitage={attente:null,compte:{}}
let sonMenu=()=>false
{
 const {mouler,mode,souffle,masse,glisse,planche,arete,al,chance,voix,choisir}=grenier,B=bruitage,va=(k,e=.5)=>k*al(1-e,1+e)
 const maillon=(x,q,k)=>{const f=al(2100,4600);mode(x,q,f,al(.008,.02),k);mode(x,q,f*al(1.4,1.7),al(.005,.012),.6*k);souffle(x,q,{a:.0003,d:.0012,lo:2500,hi:7000,k:.3*k})}
 mouler('mSurvol',.1,.05,6,x=>{planche(x,al(330,430),.3);souffle(x,0,{a:.0006,d:.002,lo:700,hi:3200,k:.4})})
 mouler('mChoix',.14,.07,6,x=>{planche(x,al(250,340),.46);souffle(x,0,{a:.0004,d:.003,lo:600,hi:3600,k:va(1)});masse(x,0,150,96,.014,.4)})
 mouler('mOuvre',.39,.09,4,x=>{planche(x,al(136,178),.95);souffle(x,0,{a:.0004,d:.004,lo:450,hi:3800,k:1.3});const q=al(.05,.075);planche(x,al(190,240),.6,q);souffle(x,q,{a:.0004,d:.003,lo:700,hi:3600,k:.6});let c=al(.08,.11);for(let i=0,n=5+floor(al(0,3.9));i<n&&c<.33;i++){maillon(x,c,va(.34)*(1-c*1.6));c+=al(.022,.052)}})
 mouler('mCombat',.8,.1,3,x=>{
  const T0=al(.3,.36),n=14;for(let i=0;i<n;i++){const u=i/(n-1);souffle(x,u*T0*.93,{a:.012,d:.017,lo:1300+2100*u,hi:3600+4400*u,k:.09+.24*u*u})}
  const f=al(1750,2150);for(let i=0;i<5;i++)mode(x,T0*(.35+.15*i),f*[1,1.52,2.24,2.83,3.61][i]*al(.99,1.01),al(.09,.16)/(1+i*.3),.05+.03*i)
  const c=T0+al(.1,.13);for(const [b,k,q] of [[al(112,146),1.15,c],[al(235,300),.6,c+.002],[al(150,190),.9,c+.001]])planche(x,b,k,q);masse(x,c,185,70,.034,1.6);souffle(x,c,{a:.0004,d:.007,lo:350,hi:4200,k:3.4});for(let i=0;i<4;i++)arete(x,c+al(.012,.11),al(.15,.5));for(const r of [1,1.52,2.24])mode(x,c,f*r*.94,.07,.16/r)})
 mouler('mRetour',.24,.06,5,x=>{planche(x,al(225,285),.42);souffle(x,0,{a:.0006,d:.003,lo:500,hi:2800,k:.7});const q=al(.062,.085);planche(x,al(160,200),.5,q);souffle(x,q,{a:.0006,d:.003,lo:400,hi:2300,k:.5})})
 mouler('mReglage',.16,.055,6,x=>{mode(x,0,al(1800,2400),.006,.6);mode(x,0,al(3200,4300),.004,.4);souffle(x,0,{a:.0003,d:.0014,lo:1800,hi:6500,k:.7});const q=al(.04,.062);mode(x,q,al(880,1200),.01,.9);mode(x,q,al(2000,2700),.006,.5);souffle(x,q,{a:.0003,d:.002,lo:1200,hi:5200,k:.8});planche(x,al(290,370),.35,q)})
 const piece=(x,q,k)=>{const f=al(2250,3500);mode(x,q,f,al(.03,.06),k);mode(x,q,f*al(1.78,1.9),al(.02,.045),.7*k);mode(x,q,f*al(2.6,2.85),al(.012,.03),.4*k);souffle(x,q,{a:.0003,d:.001,lo:3000,hi:8000,k:.4*k})}
 mouler('mAchat',.4,.055,6,x=>{let q=0,e=al(.05,.085);for(let i=0,n=4+floor(al(0,2.9));i<n&&q<.3;i++){piece(x,q,va(.9,.4)*(1-q*1.7));q+=e;e*=al(.6,1.02)}souffle(x,al(.2,.27),{a:.006,d:.022,lo:160,hi:1000,k:.8})})
 mouler('mRefus',.3,.055,5,x=>{for(const [q,b,k] of [[0,al(158,186),1],[al(.095,.125),al(128,150),.8]]){mode(x,q,b,.03,k);mode(x,q,b*al(1.9,2.2),.02,.8*k);mode(x,q,b*al(3,3.5),.011,.4*k);masse(x,q,140,86,.018,.35*k);souffle(x,q,{a:.001,d:.006,lo:200,hi:1300,k:2*k})}})
 const menus9={survol:['mSurvol',.056],choix:['mChoix',.07],ouvre:['mOuvre',.11],destination:['mOuvre',.11],combat:['mCombat',.19],combattre:['mCombat',.19],retour:['mRetour',.09],reglage:['mReglage',.071],achat:['mAchat',.26],refus:['mRefus',.172]};let dernier9={k:'',q:-9}
 sonMenu=(k='choix')=>{
  const m=menus9[k];if(!m||muted)return false
  if(!audioOn()){B.attente={k,q:Date.now()};return false}
  const q=sound.currentTime;if(dernier9.k===k&&q-dernier9.q<.04&&q>=dernier9.q)return false;dernier9={k,q}
  B.compte[k]=(B.compte[k]||0)+1;return !!voix(m[0],{g:m[1]*al(.88,1.1),v:al(.955,1.05)})
 }
 const prete=audioReady;audioReady=()=>{const q=B.attente;if(q&&audioOn()){B.attente=null;if(Date.now()-q.q<900){confirmSound=false;sonMenu(q.k)}}prete()}

 const ouie={},lasse=(k,plus=.06,repos=30)=>{const q=ouie[k]??={v:0,t};q.v*=Math.exp(-max(0,t-q.t)/repos);q.t=t;q.v+=plus*(1-q.v);return 1-.68*ease(q.v)}
 B.lasse=k=>ouie[k]?.v||0
 const cote=(x,z)=>{const w=toWorld(x,z),dx=w.x-a.x,dz=w.z-a.z;return clamp((dx*cos(yaw)-dz*sin(yaw))/8,-.7,.7)}
 let place9=null;const vers=pan=>{if(!sound.createStereoPanner)return master;if(place9?.s!==sound)place9={s:sound,n:0,l:[0,1,2].map(()=>{const p=sound.createStereoPanner();p.connect(master);return p})};const p=place9.l[place9.n=(place9.n+1)%3];p.pan.value=pan;return p}
 const sansBruit=f=>{const a0=tone,b0=foley;tone=foley=()=>{};try{return f()}finally{tone=a0;foley=b0}}
 mouler('enclume',.75,.07,6,x=>{const f=al(960,1340);[1,al(1.8,1.95),al(2.6,2.9),al(3.7,4.1),5.3].forEach((r,i)=>mode(x,0,f*r,[.19,.15,.1,.065,.04][i]*al(.55,1.25),va([1,.8,.6,.4,.25][i])));souffle(x,0,{a:.0003,d:.0024,lo:1800,hi:7000,k:1});masse(x,0,210,110,.016,.8)})
 mouler('ferChaud',.22,.06,6,x=>{const f=al(560,820);mode(x,0,f,.024,1);mode(x,0,f*al(1.7,2.1),.016,.7);mode(x,0,al(2100,3000),.01,.25);souffle(x,0,{a:.0004,d:.005,lo:700,hi:4200,k:1.4});masse(x,0,190,90,.02,1)})
 {const f0=frappeEnclume;frappeEnclume=n=>{sansBruit(()=>f0(n));const L=n.close;if(!(L<17)||roomNow||!audioOn())return
  const g=.55*clamp(1.12-L/17)**1.6*lasse('forge',.05,34),pan=cote(n.x,n.z),mat=chance(.42);voix(mat?'ferChaud':'enclume',{g:g*al(.7,1.15),v:al(.93,1.07),vers:vers(pan)});if(!mat&&chance(.38)){let q=al(.12,.17);for(let i=0,k=1+floor(al(0,1.9));i<k;i++){voix('enclume',{g:g*al(.12,.3)/(1+i),v:al(1,1.12),q,vers:vers(pan)});q+=al(.08,.12)}}}}
 const cri9=(x,q,d,f0,f1,f2)=>{const F=grenier.F,n=min(x.length-floor(q*F),floor(d*F)),i0=floor(q*F),r=al(58,96);let p=0;for(let i=0;i<n;i++){const u=i/n,f=u<.28?mix(f0,f1,ease(u/.28)):mix(f1,f2,ease((u-.28)/.72));p+=tau*f/F;const e=min(1,u*14)*Math.pow(1-u,.7)*(.72+.28*sin(tau*r*i/F));x[i0+i]+=e*(.55*sin(p)+.8*sin(2*p+.4)+.5*sin(3*p)+.26*sin(4*p+.7)+.12*sin(5*p))}}
 mouler('mouetteA',.36,.05,6,x=>{const f=al(560,680);cri9(x,0,al(.24,.35),f,f*al(1.55,1.8),f*al(1.05,1.25))})
 mouler('mouetteB',.18,.045,6,x=>{const f=al(600,740);cri9(x,0,al(.11,.17),f*1.1,f*al(1.4,1.6),f*al(.95,1.1))})
 const mouettes=()=>{const F=flight,b=F.birds?.reduce((p,q)=>nearPlayer(q.x,q.z)<nearPlayer(p.x,p.z)?q:p,F.birds[0]);if(!b||!audioOn())return;const L=nearPlayer(b.x,b.z);if(L>22||here.x<16)return
  const g=.26*clamp(1.2-L/22)*lasse('mouettes',.16,48),p=vers(cote(b.x,b.z)),v=al(.86,1.16),s=Math.random();let q=0
  if(s<.4){voix('mouetteA',{g,v,vers:p});q=al(.36,.46);for(let i=0,n=2+floor(al(0,3.9));i<n;i++){voix('mouetteB',{g:g*(1-.12*i),v:v*(1-.025*i)*al(.97,1.03),q,vers:p});q+=al(.17,.25)}}
  else if(s<.72)for(let i=0,n=1+floor(al(0,1.8));i<n;i++){voix('mouetteA',{g:g*al(.7,1),v:v*al(.95,1.05),q,vers:p});q+=al(.5,.9)}
  else for(let i=0,n=3+floor(al(0,3.5));i<n;i++){voix('mouetteB',{g:g*.7*al(.7,1),v:v*.74*al(.95,1.05),q,vers:p});q+=al(.11,.16)}}
 if(typeof liveGulls==='function'){const vol=liveGulls;liveGulls=d=>{const q=ambience;ambience=99;vol(d);ambience=q;if(flight.cry<0){flight.cry=al(7,24)*(1+B.lasse('mouettes'));mouettes()}}}
 mouler('ailes',.56,.03,6,x=>{let q=0,e=al(.04,.056);for(let i=0;q<.5;i++){souffle(x,q,{a:.005,d:al(.008,.014),lo:al(380,620),hi:al(1900,3000),k:va(1,.3)*(1-q*1.5)});q+=e;e*=al(1.01,1.09)}})
 if(typeof decolle==='function'){const part=decolle;decolle=(b,...o)=>{sansBruit(()=>part(b,...o));const L=hypot(b.x-here.x,b.z-here.z);if(L<12&&!roomNow&&audioOn()&&grenier.vives<14)voix('ailes',{g:.34*(1-L/13)*lasse('ailes',.03,20)*al(.6,1.1),v:al(.85,1.2),q:al(0,.05),vers:vers(cote(b.x,b.z))})}}
 mouler('goutte',.12,.03,8,x=>{const f=al(620,1700);glisse(x,0,f,f*al(1.3,1.9),al(.008,.018),1,1.6);if(chance(.4))glisse(x,al(.02,.06),f*al(1.1,1.5),f*1.9,.009,.5,1.6)})
 const cloche=(k=1)=>{const f=al(389,395);for(const [r,d,a1] of [[.5,2.4,.4],[1,1.9,1],[1.19,1.2,.4],[1.5,.9,.24],[2,.8,.42]])tone(f*r,f*r*.999,d*al(.85,1.1),'sine',.03*k*a1*al(.7,1.2))}
 mouler('braise',.09,.04,8,x=>{souffle(x,0,{a:.0002,d:al(.0008,.003),lo:al(500,1100),hi:al(2600,6000),k:1});if(chance(.35))mode(x,al(0,.02),al(280,620),.012,.5);if(chance(.3))souffle(x,al(.01,.05),{a:.0002,d:.001,lo:900,hi:4200,k:.6})})
 let cloche9=al(18,50),goutte9=0,braise9=.5,coups9=0
 const vie=townLife;townLife=d=>{
  if(ambience<20)ambience=20;if(typeof clapot==='number')clapot=t+1.9
  vie(d);if(!audioOn()||paused)return
  if(!roomNow&&outside&&typeof puits==='object'){const L=hypot(here.x-puits.x,here.z-puits.z);if((goutte9-=d)<0){goutte9=chance(.3)?al(.05,.18):al(.25,1.7);if(L<9)voix('goutte',{g:.13*al(.3,1)*(1-L/9)*lasse('gouttes',.012,24),v:al(.8,1.25),vers:vers(cote(puits.x,puits.z)*.6)})}}
  if((cloche9-=d)<0){if(!coups9)coups9=2+floor(al(0,3.9));if(outside&&!roomNow&&(lens.night||0)<.6)cloche(al(.75,1.1));cloche9=--coups9?al(1.75,2.05):al(75,170)}
 }
 const cordes=new Map(),pincer=f=>{const k=Math.round(f*10);if(!cordes.has(k)){if(cordes.size>26)cordes.clear();const F=grenier.F,n=floor(F*.95),x=new Float32Array(n),P=Math.round(F/f-.5),r=new Float32Array(P);let l=0;for(let i=0;i<P;i++){l+=.42*((Math.random()*2-1)-l);r[i]=l}let e=0;for(let i=0;i<n;i++){const j=i%P,y=r[j];x[i]=y*(n-i<800?(n-i)/800:1);r[j]=.996*(.5*y+.5*r[(j+1)%P]);e+=y*y}const k9=.05/Math.sqrt(e/(F*.3)),b=sound.createBuffer(1,n,F);for(let i=0;i<n;i++)x[i]*=k9;b.copyToChannel?b.copyToChannel(x,0):b.getChannelData(0).set(x);cordes.set(k,{b,v:f*(P+.5)/F})}return cordes.get(k)}
 const note9=(f,g)=>{if(!audioOn()||grenier.vives>18)return;const s=sound.createBufferSource(),n=sound.createGain();const o=pincer(f);s.buffer=o.b;s.playbackRate.value=o.v*al(.998,1.002);n.gain.value=g;s.connect(n);n.connect(master);grenier.vives++;s.onended=()=>{grenier.vives--;s.disconnect();n.disconnect()};s.start(sound.currentTime+al(0,.014))}
 let couplet=0,pas9=0,air9=0
 minstrel=d=>{
  if(!audioOn())return
  if(roomNow!==rooms.taverne){
   if(roomNow?.flames?.length&&(braise9-=d)<0){const q=lasse('feu',.03,40);voix('braise',{g:.08*al(.15,1)*q,v:al(.7,1.35),vers:vers(al(-.25,.35))});braise9=chance(.45)?al(.04,.2):al(.6,3.4)}return}
  beatAt-=d;if(beatAt>0)return;const i=pas9++;beatAt=.29*al(.97,1.03);if(i===0)air9=Math.random()
  if(i>=32){pas9=0;couplet++;beatAt=couplet%2?al(2.5,5):al(8,17);return}
  const b=couplet%2,q=lasse('luth',.006,60),f=tune[(b&&air9>.5?15-(i>>1):i>>1)%tune.length]*(b&&air9<.3?2:1)
  if(i%2===0?chance(.94):chance(b?.42:.2))note9(i%2?f*(chance(.5)?1.5:1.125):f,.13*al(.7,1.1)*q);if(drone[i%8]&&chance(.8))note9(drone[i%8],.11*al(.7,1)*q)
 }
}
//@@ mire.js
'use strict'
let mireDot=null,mirePing=0,mireRest=0
const mireSide=()=>mix(.8,.2,ease((dist(a,b)-1.9)/4.6))
function setMire(on,quiet){
 fight.locked=!!on;keep.set('vise',!!on);mirePing=on?1:0;mireRest=0
 const o=$('#lock');o?.classList.toggle('on',!!on);o?.setAttribute('aria-pressed',String(!!on))
 if(quiet)return
 if(on)tone(880,1320,.09,'sine',.07);else tone(760,520,.09,'sine',.05)
}
fight.lock=()=>{if(roam.active||ended)return;setMire(!fight.locked);learn9('mire')}
hints.push(['mire','La petite cible libère la vue, et la remet sur ton rival'])
if(R.software){mireDot=egg(world,0,0,0,.05,.05,.05,0xffffff,10);mireDot.material=new T.MeshBasicMaterial({color:0xffffff})}
const mireSpot=()=>{const c=document.createElement('canvas');c.width=c.height=96;const g=c.getContext('2d'),r=g.createRadialGradient(48,48,20,48,48,47);r.addColorStop(0,'#ffffff66');r.addColorStop(1,'#ffffff00');g.fillStyle=r;g.fillRect(0,0,96,96);g.beginPath();g.arc(48,48,23,0,7);g.fillStyle='#1a1c34a0';g.fill();g.beginPath();g.arc(48,48,18,0,7);g.fillStyle='#fff';g.fill();return new T.CanvasTexture(c)}
if(!R.software){mireDot=new T.Sprite(new T.SpriteMaterial({map:mireSpot(),color:0xffffff,transparent:true,opacity:.92,depthTest:false,depthWrite:false,sizeAttenuation:false,fog:false}));mireDot.renderOrder=9;world.add(mireDot)}
mireDot.visible=false
listeners.push((name,e)=>{
 if(name==='round'&&fight.locked){mirePing=1;yaw=angle(a,b)+mireSide();pitch=max(pitch,.25)}
 if(name==='tick'&&!fight.locked&&fight.pres!==1)fight.pres=roam.active?1:mix(fight.pres||1,1,min(1,e.d*4))
 if(name==='tick'&&fight.locked&&!roam.active){
  mirePing=max(0,mirePing-e.d*3.4)
  fight.pres=mix(fight.pres||1,dist(a,b)<3.4?.8:.92,min(1,e.d*2.2))
  if(fingers.size)mireRest=.7
  else{mireRest=max(0,mireRest-e.d);if(a.k!=='fall'&&a.k!=='croise'&&dist(a,b)>.5)yaw+=angleDiff(angle(a,b)+mireSide(),yaw)*(1-Math.exp(-e.d*(mireRest>0?1.2:6)));if(pitch<.25)pitch=mix(pitch,.25,min(1,e.d*4))}
 }
 if(name==='draw'){
  const scene=typeof stage==='object'&&stage||typeof fatal==='object'&&fatal.S,on=fight.locked&&!roam.active&&!ended&&!(closing>0)&&!scene&&b.hp>0;mireDot.visible=!!on;if(!on)return
  b.body.updateWorldMatrix(true,false);b.body.localToWorld(mireDot.position.set(0,.4,0))
  if(R.software){const d=V().copy(camera.position).sub(mireDot.position).normalize();mireDot.position.addScaledVector(d,.55);mireDot.scale.setScalar(.05*(1+1.4*mirePing))}
  else{const k=ease(mirePing);mireDot.scale.setScalar(.03*(1+.05*sin(t*3))+.08*k);mireDot.material.opacity=.95-.5*k}
 }
})
{const o=$('#lock');if(o)o.onclick=()=>fight.lock()}
setMire(keep.get('vise',true)!==false,true)
//@@ souffle.js
'use strict'
const souffle={on:true,max:2,vie:[50,36],part:.8,terre:[3.3,3.9],mini:1.25,bonus:14,grace:.8}
const absorbe={hit:[.5,.85],marteau:[.68,.9],kick:[.5,.75],barrel:[.6,.8],slam:[.7,.9]}
fight.soak=(p,q,kind,spot,full)=>{
 const k=absorbe[kind==='hit'&&q.weapon==='hammer'?'marteau':kind];if(!souffle.on||!spot||!k)return full
 return max(1,Math.round(full*k[+spot.nu]))
}
const souffleDe=p=>!souffle.on||!bot?0:p===a||wire?souffle.max:manner?.souffle??(skill<.5?1:souffle.max)
fight.rise=p=>{
 if(!souffle.on||!p.souffles||wire&&wire.j==null)return false
 const n=(p.tapis||0)+1;p.souffles--;p.tapis=n
 const fort=p===a?0:.35+.65*skill;p.sol={n,stay:.6,t:0,effort:p===a?0:Math.random()*4*fort,T:souffle.terre[min(n,2)-1]*(p===a?1:1.06-.2*fort),but:Math.round(souffle.vie[min(n,souffle.vie.length)-1]*(p===a||wire?1:souffle.part))}
 signal('tapis',{p,n});return true
}
fight.tally=p=>(p.souffles||0)*1000+p.hp
fight.score=()=>a.tapis||b.tapis?'Au tapis : toi '+(a.tapis||0)+' fois, ton rival '+(b.tapis||0)+' fois':''
const parTerre=p=>!!p.sol&&p.k==='fall'
function debattre(){
 if(!parTerre(a)||paused||a.sol.stay===1||a.u<.3)return false
 a.sol.effort++;a.sol.sursaut=1;foley(420,170,.09,.16);return true
}
document.addEventListener('pointerdown',e=>{if(a.sol&&!e.target?.closest?.('header,dialog,.sheet'))debattre()},{capture:true,passive:true})
document.addEventListener('keydown',e=>{if(a.sol&&!e.repeat&&['Space','Enter','KeyF'].includes(e.code))debattre()})
function relever(p){
 const s=p.sol;s.stay=1;p.hp=min(maxHP,s.but+Math.round(min(souffle.bonus,s.effort*1.6)));p.tenue=max(p.tenue,.6*(p.fond??1));p.balance=0;p.comboTime=0;p.lastMeter=-1
 signal('releve',{p,n:s.n});fight.remue?.('releve',p)||tone(196,392,.34,'triangle',.13);cheer(.9);say(p===a?(s.n>1?'Encore debout !':'Tu te relèves !'):s.n>1?'Il tient encore !':'Il se relève !',1.3)
}
function solStep(p,d){
 const s=p.sol;if(!s)return
 if(p.k!=='fall'){if(s.stay===1||p.hp>0){p.sol=null;p.grace=t+souffle.grace;p.wait=max(p.wait,.7)}return}
 s.sursaut=max(0,(s.sursaut||0)-d*5);if(p.air||p.u<.6||s.stay===1||wire&&p===b)return
 s.t+=d;s.part=clamp(s.t/s.T+s.effort*.055);if(s.t>=souffle.mini&&s.part>=1)relever(p)
}
function flammes(){
 for(const [k,p] of [['a',a],['b',b]]){
  const n=bot?p.souffles||0:0,tot=bot?p.reserve||0:0,cle=n+'/'+tot;if(flammes[k]===cle)continue;flammes[k]=cle
  const o=$('#'+k+'Souffle');if(!o||typeof document.createElement!=='function')continue
  o.replaceChildren(...Array.from({length:tot},(_,i)=>{const e=document.createElement('i');e.className=i<n?'on':'';return e}));o.setAttribute('aria-label',n?'Peut se relever '+n+' fois':'Dernier souffle')
 }
 const o=$('#releve'),on=parTerre(a)&&a.sol.stay!==1&&a.u>=.3&&!paused;if(!o)return
 if(o.hidden===on)o.hidden=!on;if(on){o.style.setProperty('--part',(100*(a.sol.part||0)).toFixed(1)+'%');o.classList.toggle('tape',a.sol.sursaut>.5)}
}
{const affiche=updateHud;updateHud=()=>{affiche();flammes()}}
listeners.push((name,e)=>{
 if(name==='round'||name==='town'&&e.open)for(const p of fighters){p.sol=null;p.tapis=0;p.grace=0;p.souffles=p.reserve=souffleDe(p)}
 else if(name==='tick')for(const p of fighters)solStep(p,e.d)
})
tells.push(o=>{o.j=(a.souffles||0)*2+(a.sol&&a.sol.stay!==1?1:0)})
hears.push((d,w)=>{
 if(!finite(d.j,20)){w.j=null;return}
 const n=d.j>>1,sol=!!(d.j&1),avant=w.j??n;w.j=n
 if(n<avant){b.souffles=n;b.tapis=(b.tapis||0)+1;b.sol={n:b.tapis,stay:.6,t:0,effort:0}}
 if(w.sol&&!sol&&d.p>w.hp){w.hp=b.hp=Math.round(d.p);if(b.sol){b.sol.stay=1;b.lastMeter=-1;signal('releve',{p:b,n:b.sol.n});say('Il se relève !',1.2)}}
 w.sol=sol
})
for(const p of fighters)p.souffles=p.reserve=souffleDe(p)
//@@ recul.js
'use strict'
const recul={on:true,seuil:2,loin:[3.3,4.5],pas:2.55,reserve:4,rendu:.36}
const maniereDe=p=>p.maniere9===undefined?manner:p.maniere9,forceQui=p=>p.force9??skill
const coeur=p=>maniereDe(p)?.coeur??(forceQui(p)<.5?.35:.6)
const hasard=(m,n)=>m+(n-m)*Math.random()
function issue(p,q,h){
 let best=null,score=-1e9
 for(const e of [0,.5,-.5,1,-1,1.5,-1.5]){
  const w=h+PI+e,x=p.x-1.5*sin(w),z=p.z-1.5*cos(w),R=hypot(x,z);if(R>radius-.55||!clearWay(p.x,p.z,x,z))continue
  const s=hypot(x-q.x,z-q.z)-.35*abs(e)-1.6*max(0,R-radius+2.6)+(Math.sign(e)===p.orbit?.12:0);if(s>score){score=s;best=w}
 }
 return best
}
function rompre(p,k,duree,o={}){p.repli={k,fin:t+duree,cible:hasard(...recul.loin),...o};signal('repli',{p,k})}
function envie(p,poids){
 if(!recul.on||p===a||!bot||wire||closing||p.k==='fall'||p.repli||(p.jambes??recul.reserve)<.9)return
 const las=(p.hp<45?.18:0)+(p.tenue<.45*(p.fond??1)?.18:0)+(p.corps?.sang?.12:0)-(p.souffles||p.hp>30?0:.1)
 if(Math.random()<(poids+las)*(1.25-coeur(p)))p.rompt=t+.9
}
listeners.push((name,e)=>{
 if(name==='round'||name==='town')for(const p of fighters)Object.assign(p,{repli:null,rompt:0,encaisse:0,jambes:recul.reserve,haleine:0})
 if(name==='tick'){for(const p of fighters)if(p!==a&&p.corps)p.jambes=min(recul.reserve,(p.jambes??recul.reserve)+e.d*recul.rendu);return}
 const r=e?.p;if(!r?.root)return
 if(name==='tapis'){r.repli=null;if(bot&&!wire)for(const p of fighters)if(p!==a&&p!==r&&other(p)===r)p.attend=true}
 if(r===a)return
 if(name==='hit'){r.encaisse=t-(r.dernier||-9)<2.6?r.encaisse+1:1;r.dernier=t;if(r.encaisse>=recul.seuil)envie(r,.34+.16*(r.encaisse-recul.seuil));else if(e.points>=9)envie(r,.22)}
 else if(name==='bare')envie(r,.4)
 else if(name==='cut'||name==='bleed')envie(r,.35)
 else if(name==='lost')envie(r,1)
 else if(name==='break')envie(r,.55)
 else if(name==='releve'){r.jambes=recul.reserve;r.rompt=t+2}
 else if(name==='act'&&e.k==='hit'&&r.attacks%4===3&&Math.random()<.5*(1.3-coeur(r)))r.tourne=true
})
fight.pas=(p,q,L,h,d)=>{
 p.pas??={v:0,h:0};if(!recul.on||p.carry)return false
 if(q.k==='fall'){
  if(!q.sol&&!p.attend)return false
  p.repli=null;p.wait=max(p.wait,.25);p.haleine=min(1,p.haleine+d*1.4);if(!energie.on)p.tenue=min(1,p.tenue+d*.2)
  const w=L<3.1?issue(p,q,h):null;p.pas.v=w===null?0:1.9*ease((3.1-L)/.7);p.pas.h=w??h;return true
 }
 p.attend=false
 if(!p.repli&&fight.las?.(p)&&L<3.4&&p.jambes>.9){p.orbit=Math.random()<.5?-1:1;rompre(p,'recule',hasard(.8,1.4),{cible:hasard(3.2,4)})}
 if(p.guarding){p.haleine=max(0,p.haleine-d);return false}
 if(!p.repli){
  if(p.rompt>t&&L<3.2){
   p.rompt=0;p.orbit=Math.random()<.5?-1:1;rompre(p,'recule',hasard(.8,1.5))
   if(Math.random()<.36&&fight.able?.(p,'evade')!==false){const w=issue(p,q,h);if(w!==null){act(p,'evade');if(p.k==='evade'){p.dir=w;p.dodgeSide=sin(w-p.h)>0?1:-1;p.pas.v=0;p.pas.h=w;p.jambes-=.8;return true}}}
  }else if(p.tourne){p.tourne=false;if(L<3.6){p.orbit=Math.random()<.5?-1:1;rompre(p,'tourne',hasard(.9,1.9),{cible:hasard(2.7,3.2)})}}
  if(!p.repli){p.haleine=max(0,p.haleine-d*1.2);return false}
 }
 const r=p.repli;p.jambes-=d
 const revenir=(attente=0)=>{p.repli=null;p.wait=attente;return false}
 if(t>r.fin&&r.k!=='recule'||p.jambes<=0)return revenir(r.k==='souffle'?.1:0)
 if(r.k==='recule'){
  const w=issue(p,q,h)
  if(w===null||L>=r.cible||t>r.fin){
   if(L>2.5&&(p.tenue<.6*(p.fond??1)||p.hp<55||p.corps?.sang||Math.random()<.35))rompre(p,'souffle',hasard(.9,skill<.5?2.2:1.6));else rompre(p,'tourne',hasard(.6,1.3),{cible:hasard(2.7,3.3)})
   p.pas.v=0;return true
  }
  if(L<1.95&&r.serre===undefined)r.serre=Math.random()<.4
  if(r.serre)return revenir()
  p.pas.v=recul.pas*(L<2.4?1.12:1);p.pas.h=w;return true
 }
 if(r.k==='souffle'){
  p.haleine=min(1,p.haleine+d*2.6);if(!energie.on)p.tenue=min(1,p.tenue+d*.34);p.pas.v=0;p.pas.h=h
  if(L<2.35)return revenir()
  return true
 }
 const biais=clamp((L-r.cible)*1.1,-1,1);r.faux??=Math.random()<.4?t+hasard(.25,.6):0
 if(r.faux&&t>r.faux&&t<r.faux+.42){const u=(t-r.faux)/.42;p.pas.v=2.9*sin(PI*min(1,u*1.2));p.pas.h=u<.5?h:h+PI;return true}
 const w=h+(PI/2+.75*-biais)*p.orbit,x=p.x-1.1*sin(w),z=p.z-1.1*cos(w);if(hypot(x,z)>radius-.5||!clearWay(p.x,p.z,x,z)){p.orbit*=-1;r.bute=(r.bute||0)+1;if(r.bute>2)return revenir()}
 if(L<1.9)return revenir()
 p.pas.v=1.75;p.pas.h=w;return true
}
{
 const pas0=fight.pas,auBord=(p,pad)=>pad&&abs(p[pad.cross])>pad.width-.45,dehors9=(p,q,pad)=>{const s=Math.sign(p[pad.cross]||q[pad.cross]||1);return pad.cross==='x'?atan2(-s,0):atan2(0,-s)}
 const sauter=(p,q,pad)=>{if(fight.able?.(p,'evade')===false)return false;act(p,'evade');if(p.k!=='evade')return false;p.dir=p.pas.h=dehors9(p,q,pad);p.dodgeSide=1;p.pas.v=0;return true}
 fight.pas=(p,q,L,h,d)=>{
  const f=p.fige9??={x:p.x,z:p.z,t:0,n:0,part:0,h:0};p.pas??={v:0,h:0}
  const ici=()=>{f.x=p.x;f.z=p.z;f.t=0}
  if(f.part>0){f.part-=d;p.pas.v=2.6;p.pas.h=f.h;if(f.bord){const pad=platformAt(p.x,p.z);if(auBord(p,pad)&&sauter(p,q,pad)){f.part=0;f.bord=false;ici();return true}}
   if(f.part<=0||hypot(p.x-f.x,p.z-f.z)>1.5+.5*f.n){f.part=0;p.road=null;ici()}return true}
  const r=pas0?.(p,q,L,h,d),bouge=hypot(p.x-f.x,p.z-f.z)>.3
  if(r||bouge||p.guarding||q.k==='fall'||L<2.3&&abs(p.floor-q.floor)<.9){if(bouge&&f.t>=0&&hypot(p.x-f.x,p.z-f.z)>.3)f.n=max(0,f.n-d*.4);ici();return r}
  f.t+=d;if(f.t<1)return r
  ici();f.n=min(4,Math.floor(f.n)+1);f.bord=false
  if(p.carry){p.botAim=h;p.power=clamp((L-2)/7,.1,.8);act(p,'throw');p.wait=.6;p.pas.v=0;p.pas.h=h;return true}
  const pad=platformAt(p.x,p.z)
  if(pad&&p.floor-q.floor>.6){
   if(auBord(p,pad)){if(sauter(p,q,pad))return true}
   else{f.h=dehors9(p,q,pad);f.part=1.1;f.bord=true;return true}
  }
  let best=h+PI,score=-9;for(let i=0;i<12;i++){const w=h+i*tau/12;let L9=0;for(let k=1;k<=6;k++){const x=p.x-sin(w)*k*.5,z=p.z-cos(w)*k*.5;if(hypot(x,z)>radius-.6||!clearWay(p.x,p.z,x,z))break;L9=k*.5}
   const v=L9+.5*cos(w-h)*(2.5-f.n)+.6*Math.random();if(v>score){score=v;best=w}}
  f.h=best;f.part=.5+.3*f.n;return true
 }
 listeners.push(name=>{if(name==='round')for(const p of fighters)p.fige9=null})
}
//@@ chocs.js
'use strict'
const chocs={tete:[150,10.5],buste:[135,10],bassin:[210,14],main:[120,9.5]}
const ressort9=()=>({x:0,y:0,z:0,vx:0,vy:0,vz:0})
const corpsNeuf=()=>({tete:ressort9(),buste:ressort9(),bassin:ressort9(),brasG:ressort9(),brasD:ressort9(),las:0,boite:0,cote:0,serre:0,vacille:0})
const pousser=(r,x,y,z)=>{r.vx+=x;r.vy+=y;r.vz+=z}
function osciller(r,C,d,fin=coupe14()){
 const k=C[0],c=C[1];let x=r.x,y=r.y,z=r.z,vx=r.vx,vy=r.vy,vz=r.vz
 while(d>.00001){const h=min(fin,d);d-=h;vx+=(-x*k-vx*c)*h;x=clamp(x+vx*h,-1.2,1.2);vy+=(-y*k-vy*c)*h;y=clamp(y+vy*h,-1.2,1.2);vz+=(-z*k-vz*c)*h;z=clamp(z+vz*h,-1.2,1.2)}
 r.x=x;r.y=y;r.z=z;r.vx=vx;r.vy=vy;r.vz=vz
}
function encaisser(p,z,h,force,cote=1,plie=false){
 const c=p.choc??=corpsNeuf(),bk=-cos(p.h-h),r=sin(p.h-h),F=force,s=z.endsWith('G')?-1:1
 if(z==='tete'){pousser(c.tete,8.5*F*bk,-6.5*F*cote,6*F*(r+.55*cote));pousser(c.buste,2.4*F*bk,-1.6*F*cote,1.6*F*cote)}
 else if(z==='torse'){if(plie){pousser(c.buste,-4.6*F,0,1.2*F*r);pousser(c.tete,-5*F,0,0);pousser(c.bassin,0,-.5*F,.55*F*bk)}else{pousser(c.buste,2.6*F*bk,-5.4*F*cote,2.6*F*cote);pousser(c.tete,-2.6*F*bk,3.6*F*cote,-2*F*cote)}}
 else if(z.startsWith('bras')){pousser(c[z],3.1*F*s,2.4*F,3.4*F*max(.4,bk));pousser(c.buste,1*F*bk,-3.6*F*s,-1.9*F*s);pousser(c.tete,0,2*F*s,1.2*F*s)}
 else{pousser(c.bassin,.55*F*s,-1.5*F,.3*F*bk);pousser(c.buste,-1.7*F,0,-3.4*F*s);pousser(c.tete,1.6*F,0,2.6*F*s);c.boite=1}
}
const fatigue=p=>!p.corps||!bot&&p.hp>=maxHP?0:clamp((68-p.hp)/68)*.75+(p.tapis?.12*p.tapis:0)
const plaieJambe=(p,z)=>p.corps&&!p.corps.perdu.has(z)?min(1,.42*p.corps.coups[z]+.16*(p.bleus?.[z]||0)):0
const pose9={px:0,py:0,pz:0,rx:0,ry:0,rz:0,tx:0,ty:0,tz:0}
fight.corps=(p,d)=>{
 const c=p.choc??=corpsNeuf(),o=pose9;o.px=o.py=o.pz=o.rx=o.ry=o.rz=o.tx=o.ty=o.tz=0
 if(roam?.active&&p===a||p.light)return null
 osciller(c.tete,chocs.tete,d);osciller(c.buste,chocs.buste,d);osciller(c.bassin,chocs.bassin,d);osciller(c.brasG,chocs.main,d);osciller(c.brasD,chocs.main,d)
 const libre=!p.k&&!p.guarding,F=fatigue(p),haleine=p.haleine||0,k=min(1,d*4.5)
 c.las=mix(c.las,libre?clamp(F*.9+haleine*.8):p.k==='hit'?0:F*.25,k);c.vacille=max(0,c.vacille-d*1.1)
 const pas=3.2+2.1*F+1.4*haleine;c.phase=(c.phase||0)+d*pas;const res=sin(c.phase)*(.006+.03*F+.05*haleine)
 o.py=c.bassin.y*.5-.05*c.las-.045*haleine+res*.35;o.px=c.bassin.x*.35;o.pz=c.bassin.z*.35
 o.rx=c.buste.x-.17*c.las-.26*haleine+res*1.5;o.ry=c.buste.y;o.rz=c.buste.z
 o.tx=c.tete.x+.12*c.las+.12*haleine-res*1.1;o.ty=c.tete.y;o.tz=c.tete.z
 const G=plaieJambe(p,'jambeG'),D=plaieJambe(p,'jambeD'),pire=max(G,D),s=G>D?-1:1
 if(pire>0&&!p.corps.jambe){const M=p.legs?.find(l=>l.f===s),N9=p.legs?.find(l=>l.f===-s);c.porte=mix(c.porte||0,N9?.swing&&!M?.swing?1:0,min(1,d*14));const porte=c.porte*p.v;
 o.rz-=s*pire*(.05+.15*porte);o.py-=pire*(.012+.055*porte);o.rx-=.04*pire}
 if(c.vacille>0){const v=ease(c.vacille);o.rz+=.17*v*sin(t*7.3);o.rx+=.1*v*sin(t*5.1+1);o.tz+=.2*v*sin(t*6.2+2);o.tx+=.14*v*sin(t*4.4)}
 return o
}
fight.bras=(p,A,B)=>{
 const c=p.choc;if(!c||p.light||roam?.active&&p===a)return
 const calme=1-min(1,p.block*1.4),las=c.las*calme,C=p.corps
 if(!p.k&&C){
  const cotes=C.fer.torse<=0&&(C.coups.torse>0||(p.bleus?.torse||0)>1)?1:0;c.serre=mix(c.serre,cotes,part14(.08))
  if(c.serre>.02&&!hasShield(p))A.lerp(V(-.17,.07,-.35),c.serre*calme*.92)
  A.y-=.13*las;B.y-=.12*las;B.z+=.05*las;A.x+=.05*las
 }
 const g=c.brasG,r=c.brasD;A.x+=g.x*.5;A.y+=g.y*.5;A.z+=g.z*.5;B.x+=r.x*.5;B.y+=r.y*.5;B.z+=r.z*.5
}
fight.pointe=p=>p.choc&&!p.k?.95*p.choc.las*(1-min(1,p.block*1.4)):0
listeners.push((name,e)=>{
 if(name==='round'||name==='town'||name==='mend'){for(const p of e?.p?[e.p]:fighters)p.choc=corpsNeuf()}
 else if(name==='hit'&&e.p.corps){
  const {p,q,kind,h}=e,z=kind==='kick'||kind==='rush'||kind==='shove'||kind==='onde'?kind==='onde'?p.act%2?'jambeG':'jambeD':'torse':e.spot?.z||'torse',lourd=clamp(.34+(e.full||e.points)*.052,.4,1.5)
  encaisser(p,z,h,p.k==='fall'?lourd*.5:lourd,q.cote||(q.second?-1:1),kind==='kick'||kind==='onde'||q.geste==='appuye'&&q.weapon!=='axe'&&q.weapon!=='hammer')
  if(p.balance>=3&&p.k!=='fall')p.choc.vacille=1
 }
 else if(name==='guard'&&e.p.corps){const c=e.p.choc??=corpsNeuf();pousser(c.buste,1.5,0,.8*(e.q.second?-1:1));pousser(c.brasG,0,.7,2.1)}
 else if(name==='parry'&&e.q.corps)encaisser(e.q,'brasD',e.p.h,1.2,1)
 else if(name==='land'&&e.p.corps)pousser((e.p.choc??=corpsNeuf()).bassin,0,-1.1,0)
})
//@@ lutte.js
'use strict'
const lutte={on:true,temps:2.9,coups:3,rythme:.36,degats:[3,4],portee:3.3,effort:6.5}
const auSol=p=>p.k==='fall'&&!p.sol&&p.hp>0&&!p.air&&!p.sous&&p.u>.12&&p.u<.6
const peutLutter=(p,q)=>lutte.on&&!wire&&!roam?.active&&!(closing>0)&&p.hp>0&&!p.air&&!p.carry&&armsLeft(p)>0&&abs(p.floor-q.floor)<.35
function monter(p,q){
 if(!peutLutter(p,q)||!auSol(q))return false
 drop(p);p.guarding=false;Object.assign(p,{k:'lutte',u:0,d:lutte.temps,done:true,geste:null,held:0,charge:0,force:0,ceinture:false,act:(p.act||0)+1})
 p.monte={t:0,n:0,prochain:.42,effort:0,coup:0,bras:p.gaucher?-1:1,veut:false,porte:false,cote:sin(yaw-p.h)<0?-1:1};q.sous=p;q.u=max(q.u,.3);q.habitude=(q.habitude||0)+1;p.monte.besoin=max(2.6,lutte.effort*.78**(q.habitude-1))
 if(p===a)buffered=null
 if(!fight.remue?.('pese',p)){foley(520,110,.22,.34);tone(150,62,.2,'triangle',.16)}if(p===a)say('Cogne !',1.1);signal('lutte',{p,q});return true
}
function lacher(p,fuite){
 const q=other(p),m=p.monte;p.monte=null;q.sous=null;signal('delie',{p,q,fuite:!!fuite,cote:m.cote});if(p.k!=='lutte')return
 const w=angle(q,p);p.k='';p.u=0;lutte.repos=t+(fuite?5:7)
 if(fuite){act(p,'hurt');Object.assign(p,{dir:w,force:7.4,spin:m.cote,d:.5,landed:false});q.u=max(q.u,.62);q.grace=t+.9;fight.remue?.('libere',q)||foley(900,180,.24,.34);cheer(.8);say(q===a?'Dégagé !':'Il se dégage !',1);signal('escape',{p:q})}
 else{act(p,'evade');if(p.k==='evade'){p.dir=w;p.dodgeSide=m.cote}q.grace=t+.55}
 p.wait=max(p.wait,.6)
}
function cogner(p,q){
 const m=p.monte,h=p.h,nu=q.corps.fer.tete<=0||q.outfit!=='armure',points=lutte.degats[+nu],peau=nu||typeof poings26==='object'&&!poings26.couvert(q,'tete'),spot={z:'tete',nu,peau,y:.62,fx:peau?gore&&nu?'blood':'mild':'block'}
 m.n++;q.cote=0;p.cote=m.bras;depenser(p,.035);damage(q,points);{const o=empoigne.on&&empoigne.touche(p);burst(o?{x:o.x-.36*sin(h),z:o.z-.36*cos(h),floor:o.y-1.26}:q,h,spot.fx,.7)}hitStop=.05
 if(!fight.remue?.('martele',q,peau)){tone(150,48,.16,'triangle',.24);foley(peau?620:1900,peau?120:420,.12,peau?.22:.36);if(!peau)tone(740,420,.12,'triangle',.07)}
 signal('hit',{p:q,q:p,h,kind:'lutte',points,full:points+7,power:3.4,spot});p.cote=0
 const c=q.choc;if(c)pousser(c.tete,0,-9*m.bras,5*m.bras)
}
fight.lutte=(p,q,d)=>{
 const m=p.monte;if(!m||q.k!=='fall'){lacher(p);return}
 m.t+=d;const bx=sin(q.h),bz=cos(q.h),k=min(1,d*(m.t<.3?11:16)),X=q.x-bx*.3,Z=q.z-bz*.3
 p.x=mix(p.x,X,k);p.z=mix(p.z,Z,k);p.h+=angleDiff(q.h+PI,p.h)*min(1,d*14);p.floor=mix(p.floor,q.floor,k)
 if(q===b)m.effort+=d*(bot?(1.5+2.5*skill)*(manner?.grapple?1.25:1):.4);m.effort=max(0,m.effort-d*.55)
 if(q.sol||!q.hp||closing>0){lacher(p);return}
 if(m.effort>=m.besoin){lacher(p,true);return}
 if(m.coup>0){m.coup-=d/lutte.rythme;if(!m.porte&&m.coup<.52){m.porte=true;cogner(p,q);if(!p.monte)return}if(m.coup<=0){m.coup=0;m.bras*=-1;m.prochain=m.t+(p===a?.04:.16+.3*(1-skill))}}
 else if(m.t>=m.prochain&&q.u>.3&&(p===a?m.veut:true)){m.veut=false;m.coup=1;m.porte=false;fight.remue?.('arme',p)||foley(1500,300,.1,.16)}
 if(m.n>=lutte.coups&&m.coup<=0||m.t>=lutte.temps)lacher(p)
}
{const faire=queueAction;queueAction=key=>{
 if(a.k==='lutte'&&!paused){if(key==='hit'&&a.monte)a.monte.veut=true;else if(['evade','grip','kick','rush'].includes(key))lacher(a);return}
 if(key==='grip'&&a.k==='rush'&&!a.done&&!paused&&peutLutter(a,b)){a.ceinture=true;say('Ceinture !',.7);return}
 faire(key)
}}
{const appel=fight.call;fight.call=(k,side)=>{if(a.k==='lutte'){if(a.monte)a.monte.veut=true;return}appel(k,side)}}
const seDebattre=()=>{const m=a.sous?.monte;if(!m||paused)return false;m.effort++;m.sursaut=1;foley(460,180,.08,.15);return true}
document.addEventListener('pointerdown',e=>{if(a.sous&&!e.target?.closest?.('header,dialog,.sheet'))seDebattre()},{capture:true,passive:true})
document.addEventListener('keydown',e=>{if(a.sous&&!e.repeat&&['Space','Enter','KeyF','KeyC'].includes(e.code))seDebattre()})
listeners.push((name,e)=>{
 if(name==='round'||name==='town'){lutte.repos=0;lutte.zoom=lutte.pente=null;for(const p of fighters)Object.assign(p,{monte:null,sous:null,ceinture:false,suit9:0,habitude:0})}
 else if(name==='act'){if(e.k==='rush')e.p.ceinture=e.p===b&&!wire&&bot&&Math.random()<(manner?.grapple>=.3?manner.grapple*.6:0);if(e.k==='slam')e.p.suit9=t+1.3}
 else if(name==='hit'&&e.kind==='rush'&&e.q.ceinture)e.q.suit9=t+.9
 else if(name==='tick'&&!wire){
  for(const p of fighters){
   const q=other(p);if(p.suit9>t&&auSol(q)&&q.u>.16&&(!p.k||['slam','rush'].includes(p.k)&&p.u>.3)&&dist(p,q)<3.4){p.suit9=0;p.k='';monter(p,q)}
   if(p.sous&&p.sous.monte?.sursaut>0)p.sous.monte.sursaut-=e.d*5
  }
  const p=fighters.find(p=>p.monte&&(p===a||a.sous===p)),cap=p?p.h+p.monte.cote*(1.72+.16*sin(p.monte.t*1.3)):fer9.actif?fer9.h+fer9.cote*1.42:null;if(cap!==null&&!gentle){lutte.zoom??=zoom;if(!fingers.size){const k=1-Math.exp(-e.d*(p?5:7));yaw+=angleDiff(cap,yaw)*k;zoom=mix(zoom,p?5.1-.22*p.monte.t:4.7,k);if(!p){lutte.pente??=pitch;pitch=mix(pitch,.09,k)}}}
  if(lutte.pente!=null&&!fer9.actif){pitch=mix(pitch,lutte.pente,1-Math.exp(-e.d*5));if(abs(pitch-lutte.pente)<.01)lutte.pente=null}
  if(cap===null&&lutte.zoom!=null){zoom=mix(zoom,lutte.zoom,1-Math.exp(-e.d*4));if(abs(zoom-lutte.zoom)<.02){zoom=lutte.zoom;lutte.zoom=null}}
  if(bot&&!b.k&&auSol(a)&&a.u>.2&&b.chute9!==a.act+'/'+a.dir){b.chute9=a.act+'/'+a.dir;if(t>(lutte.repos||0)&&dist(a,b)<3.1&&peutLutter(b,a)&&Math.random()<(manner?.grapple??.2*skill)){b.repli=null;act(b,'grip');b.wait=.4}}
 }
})
const bondLutte=(p,q)=>p.k==='grip'&&auSol(q)&&peutLutter(p,q)&&dist(p,q)<lutte.portee
{const corps0=fight.corps;fight.corps=(p,d)=>{
 const o=corps0?.(p,d);if(!o||p.k!=='lutte'||!p.monte)return o
 const m=p.monte,e=ease(m.t/.22),c=m.coup,leve=c>.52?ease((1-c)/.48):c>0?ease(c/.52)*.35:.35*ease(min(1,m.t*2)),frappe=c>0&&c<=.52?sin(PI*clamp(c/.52)):0
 o.py-=.1*e;o.pz-=.44*e;o.rx-=(.3-.34*leve+.3*frappe)*e;
  o.ry+=m.bras*(-.5*leve+.55*frappe)*e;o.tx-=.16*e;return o
}}
{const bras0=fight.bras;fight.bras=(p,A,B)=>{
 bras0?.(p,A,B)
 if(p.k==='lutte'&&p.monte){
  const m=p.monte,c=m.coup,e=ease(m.t/.2),haut=c>.52?ease((1-c)/.48):c>0?ease(c/.52)*.25:.3,bas=c>0&&c<=.52?sin(PI*clamp(c/.52)):0,f=m.bras,[X,Y]=f>0?[B,A]:[A,B]
  X.lerp(V(f*mix(.46,.03,bas),mix(.4+.62*haut,.58,bas),mix(-.36+.3*haut,-.7,bas)),e);Y.lerp(V(-f*.17,.16,-.5),e)
 }else if(p.sous?.monte){const s=.05*sin(t*21);A.lerp(V(-.2+s,.86,-.55),.9);B.lerp(V(.22+s,.9+s,-.56),.9)}
}}
fight.pieds=p=>p.k==='lutte'&&p.monte?[-.17,-.1,.17,-.1]:null
{const affiche=updateHud;updateHud=()=>{
 affiche();const o=$('#releve'),m=a.sous?.monte;if(!o)return
 const texte=m?'Dégage-toi !':'Relève-toi !';if((m||a.sol)&&lutte.texte!==texte){lutte.texte=texte;const b9=o.querySelector?.('b');if(b9)b9.textContent=texte}
 if(m&&!paused){o.hidden=false;o.style.setProperty('--part',(100*clamp(m.effort/m.besoin)).toFixed(1)+'%');o.classList.toggle('tape',m.sursaut>.5)}
 if(a.k==='lutte'){setText('#hitLabel','Cogner');setText('#gripLabel','Lâcher')}else if(!a.k&&auSol(b)&&peutLutter(a,b)&&dist(a,b)<lutte.portee)setText('#gripLabel','Sauter')
 $('#grip').classList.toggle('appel',!a.k&&auSol(b)&&peutLutter(a,b)&&dist(a,b)<lutte.portee);$('#hit').classList.toggle('appel',a.k==='lutte')
}}
//@@ croise.js
'use strict'
const croise={on:true,duree:1.7,repos:5,apres:0,force:.115}
const fer9={actif:false,m:0,t:0,x:0,z:0,h:0,y:0,cri:0}
const peutCroiser=(p,q)=>croise.on&&!wire&&bot&&!(closing>0)&&t>croise.apres&&p.k==='hit'&&!p.done&&p.u>.2&&p.u<.6&&q.k==='hit'&&p.armed&&q.armed&&p.weapon!=='hands'&&q.weapon!=='hands'&&!['fauche','tete'].includes(p.geste)&&!['fauche','tete'].includes(q.geste)&&cos(p.h-q.h)<-.7&&abs(p.floor-q.floor)<.2&&!p.corps?.jambe&&!q.corps?.jambe
fight.croise=(p,q)=>{
 if(!peutCroiser(p,q))return false
 const h=angle(a,b);Object.assign(fer9,{actif:true,m:0,t:0,x:(a.x+b.x)/2,z:(a.z+b.z)/2,h,y:a.floor,cri:0,cote:sin(yaw-h)<0?-1:1,touche:false});croise.apres=t+croise.duree+croise.repos
 for(const f of fighters){Object.assign(f,{k:'croise',u:0,d:croise.duree,done:true,geste:null,held:0,charge:0,force:0});f.h=f===a?h:h+PI}
 buffered=null;hitStop=.09;burst(a,h,'block',1.35);if(!fight.remue?.('verrou',a)){clang();tone(1320,660,.3,'triangle',.1);foley(3200,900,.3,.4)}cheer(1.1);signal('croise',{p:a,q:b});return true
}
function decroiser(gagne){
 fer9.actif=false;for(const p of fighters){p.pose=p.point=null;if(p.k==='croise'){p.k='';p.u=0}}
 if(closing>0||gagne===undefined)return
 if(gagne===null){for(const p of fighters){act(p,'hurt');Object.assign(p,{dir:angle(other(p),p),force:4.2,landed:false})}say('Les lames se séparent',1);return}
 const p=gagne,q=other(p);act(q,'hurt');Object.assign(q,{dir:angle(p,q),force:7.6,landed:false,spin:1});q.d=.62;q.tenue=max(.12,q.tenue-.34);q.balance=min(4,(q.balance||0)+2);q.comboTime=t;q.wait=max(q.wait,.8);p.wait=0
 if(!fight.remue?.(p===a?'gagne':'perdu',p===a?p:a)){clang();foley(900,160,.24,.4);tone(p===a?520:300,p===a?1040:150,.22,'triangle',.12)}hitStop=.05;say(p===a?'Tu l\u2019emportes ! Frappe !':'Il te repousse !',1.2);signal('perce',{p,q})
}
listeners.push((name,e)=>{
 if(name==='round'||name==='town'){fer9.actif=false;croise.apres=t+3;for(const p of fighters)if(p.pose===poseCroise){p.pose=p.point=null}}
 if(name!=='tick'||!fer9.actif)return
 const F=fer9,d=e.d;if(a.k!=='croise'||b.k!=='croise'||closing>0){decroiser(undefined);return}
 F.t+=d;F.m-=d*(.3+.62*skill)*(1+.25*sin(t*5));if(energie.on)F.m+=d*.3*(a.tenue-b.tenue);
 F.m-=F.m*d*.25
 const cx=F.x-sin(F.h)*F.m*.55,cz=F.z-cos(F.h)*F.m*.55,k=min(1,d*22);for(const [p,s] of [[a,1],[b,-1]]){p.x=mix(p.x,cx+sin(F.h)*tenueFer.ecart*s,k);p.z=mix(p.z,cz+cos(F.h)*tenueFer.ecart*s,k);p.h+=angleDiff(F.h+(s>0?0:PI),p.h)*k;p.pose=poseCroise;p.point=[tenueFer.vers,tenueFer.haut+.04*sin(t*31+s)]}
 if((F.cri-=d)<0){F.cri=.13+.1*Math.random();burst({x:cx,z:cz,floor:F.y},F.h+PI*Math.random(),'block',1.42);fight.remue?.('pousse',a)||foley(2600+900*Math.random(),1500,.07,.1)}
 if(F.m>=1)decroiser(a);else if(F.m<=-1)decroiser(b);else if(F.t>=croise.duree)decroiser(abs(F.m)<.12?null:F.m>0?a:b)
})
const tenueFer={x:.16,y:.92,z:-.6,vers:.12,haut:.9,ecart:1.16,bx:-.56,by:.3,bz:-.12}
const poseCroise=(A,B)=>{const s=.018*sin(t*37),f=tenueFer;B.lerp(V(f.x+s,f.y,f.z),.95);A.lerp(V(f.bx,f.by,f.bz),.9)}
{const corps1=fight.corps;fight.corps=(p,d)=>{const o=corps1?.(p,d);if(o&&p.k==='croise'){const s=p===a?1:-1,m=clamp(fer9.m*s,-1,1);o.rx-=.24+.12*m;o.py-=.07;o.pz-=.05;o.tx+=.12;o.rz+=.03*sin(t*29+s)}return o}}
const pousserFer=()=>{if(!fer9.actif||paused)return false;fer9.m+=croise.force;foley(1900,700,.05,.12);return true}
document.addEventListener('pointerdown',e=>{if(fer9.actif&&!e.target?.closest?.('header,dialog,.sheet')&&pousserFer())fer9.touche=true},{capture:true,passive:true})
{const faire=queueAction;queueAction=key=>{if(a.k==='croise'){if(key==='hit'){if(fer9.touche)fer9.touche=false;else pousserFer()}return}faire(key)}}
{const appel=fight.call;fight.call=(k,side)=>{if(a.k==='croise')return;appel(k,side)}}
{const affiche=updateHud;updateHud=()=>{affiche();const o=$('#releve');if(!o)return;if(fer9.actif&&!paused){const b9=o.querySelector?.('b');if(lutte.texte!=='Fer croisé !'){lutte.texte='Fer croisé !';if(b9)b9.textContent='Fer croisé !';o.classList.add('fer')}o.hidden=false;o.style.setProperty('--part',(50+50*clamp(fer9.m,-1,1)).toFixed(1)+'%');setText('#hitLabel','Pousser')}else if(o.classList.contains?.('fer'))o.classList.remove('fer');$('#hit').classList.toggle('appel',fer9.actif||a.k==='lutte')}}
//@@ elan.js
'use strict'
const elan={on:true,vif:{hit:36,hurt:58,fall:30,kick:34,evade:34,rush:26,croise:26}}
const elanDe=p=>p.elan9??={cle:null,t:1,v:30,off:new Float32Array(15),fin:new Float32Array(15),q:new T.Quaternion(),dq:new T.Quaternion(),neuf:true,lx:p.x,lz:p.z,vx:0,vz:0,repos:0,jeu:'',jt:0,n:0}
const elanLibre=p=>elan.on&&!p.light&&!(roam?.active&&p===a)&&!p.ride
{
 const cloche=(u,a,b,c,d)=>ease((u-a)/(b-a))-ease((u-c)/(d-c))
 const marcher=(p,d,o,f)=>{
  const e=elanDe(p),k=p.k;if(k&&k!=='rush'||p.v<=.03||p.carry||!p.legs){e.pas=(e.pas||0)*max(0,1-d*10);return}
  const v=p.v*(p.guarding?.6:1)*f,[L,D9]=p.legs[0].f<0?p.legs:[p.legs[1],p.legs[0]],av=-(p.rz||0),la=p.rx||0,w=sin(p.walk)*p.v
  const s=clamp(-(sin(p.h)*(D9.px-L.px)+cos(p.h)*(D9.pz-L.pz))/.46,-1,1)||0;e.pas=mix(e.pas||0,s,min(1,d*22));e.appui=mix(e.appui||0,L.swing&&!D9.swing?1:D9.swing&&!L.swing?-1:0,min(1,d*13));const q=e.pas,z=abs(q)
  o.px+=-.042*w+.034*v*e.appui;o.py+=-.042*w*sin(p.walk)+v*(.05*(1-z)-.04);o.ry+=-.069*w-.15*v*q;o.rz+=-.049*w-.045*v*e.appui-.05*v*la;o.rx-=v*f*(av>0?.2:.06)*av;o.tx+=v*f*(av>0?.15:.03)*av;o.ty+=.1*v*q;o.tz+=.05*v*la+.03*v*e.appui
 }
 const enVille=p=>elan.on&&!p.light&&roam?.active&&p===a&&!p.ride&&!(p.siege>.01)
 const corps2=fight.corps;fight.corps=(p,d)=>{
  let o=corps2?.(p,d);if(!o&&enVille(p)){o=pose9;for(const n in o)o[n]=0;marcher(p,d,o,.72);return o}
  if(!o||!elanLibre(p))return o
  const e=elanDe(p),k=p.k,u=p.u,c=p.choc
  let dx=p.x-e.lx,dz=p.z-e.lz;e.lx=p.x;e.lz=p.z;if(d>1e-4&&hypot(dx,dz)<.4){
   const vx=dx/d,vz=dz/d,ax=vx-e.vx,az=vz-e.vz;e.vx=mix(e.vx,vx,min(1,d*30));e.vz=mix(e.vz,vz,min(1,d*30))
   if(k!=='fall'&&k!=='lutte'){const g=min(1,d*30),af=-(ax*sin(p.h)+az*cos(p.h))*g,al=(ax*cos(p.h)-az*sin(p.h))*g;pousser(c.buste,.42*af,0,-.4*al);pousser(c.tete,.62*af,0,-.55*al)}
  }else e.vx=e.vz=0
  marcher(p,d,o,1)
  if(k==='hit'&&!p.geste){
   const arme=cloche(u,0,.24,.26,.4),fente=cloche(u,.26,.46,.6,.96),s=p.second?-1:1;o.pz+=.07*arme-.1*fente;o.py-=.03*arme+.055*fente;o.rx+=.09*arme-.05*fente;o.ry+=s*(-.12*arme+.16*fente);o.rz+=s*.05*fente;o.tx-=.05*arme-.09*fente
  }else if(k==='kick'){
   const pre=cloche(u,0,.18,.2,.36),ext=cloche(u,.2,.38,.5,.78);o.rx+=.42*ext-.16*pre;o.ry+=.34*ext-.12*pre;o.rz+=.1*ext;o.pz-=.14*ext;o.py+=.035*ext-.06*pre;o.tx-=.3*ext;o.ty-=.22*ext
  }else if(k==='hurt'){
   const n=sin(PI*sqrt(u)),bk=-cos(p.h-p.dir),r=sin(p.h-p.dir),F=clamp((p.force||4)/6,.5,1.4);o.rx+=.2*n*bk*F;o.rz+=.2*n*r*F;o.py-=.05*n;o.pz+=.05*n*bk;o.tx-=.16*n*bk*F
  }else if(k==='rush'){
   const f=cloche(u,.12,.3,.68,.95),b9=sin(t*21);o.rx-=.14*f;o.py+=.06*f*abs(b9)-.03*f;o.ry+=.13*f*b9;o.rz+=.06*f*b9;o.tx+=.16*f
  }else if(k==='evade'){const f=sin(PI*u);o.py-=.06*f;o.rz+=.1*f*p.dodgeSide;o.tz-=.12*f*p.dodgeSide}
  else if(k==='fall'&&p.chute9){const c=p.chute9,w=c.w;o.rx+=c.B[3]*w;o.tx+=c.B[4]*w;o.tz+=c.roule*w;o.ty+=.4*c.roule*w}
  else if(k==='held'){o.ry+=.17*sin(t*6.1);o.rx+=.08+.1*sin(t*4.7);o.rz+=.07*sin(t*5.3+1);o.tz+=.16*sin(t*5.3);o.tx-=.12*sin(t*4.7)}
  else if(k==='hold'){o.ry+=.08*sin(t*6.1+2.6);o.rx-=.06+.05*sin(t*4.7+.5);o.py-=.03;o.rz+=.03*sin(t*5.3)}
  else if(k==='croise'){
   const m=clamp(fer9.m*(p===a?1:-1),-1,1),tremble=sin(t*43+p.h)*.02+sin(t*29)*.012;o.rx-=.16+.12*m;o.py-=.09+.03*m;o.pz-=.09*m;o.rz+=tremble;o.ry+=.06*sin(t*3.1)+tremble;o.tx+=.2+.08*m;o.tz+=.05*sin(t*5.3)
  }else if(!k&&!p.guarding&&p.v<.2){
   const s=sin(t*1.15+(p===a?0:2)),q=sin(t*.63+1);o.px+=.022*s;o.rz+=.022*s;o.ry+=.05*q;o.tz-=.018*s;o.ty-=.07*q
   if(e.jeu){const w=e.jt/e.jd,f=sin(PI*w);if(e.jeu==='epaules'){o.ry+=.22*sin(tau*w);o.py+=.03*f;o.tz+=.16*sin(tau*w);o.tx-=.08*f}else if(e.jeu==='ecu'){o.rx-=.08*f;o.ry-=.2*f;o.tx+=.12*f}else{o.rx+=.05*f;o.ry+=.12*sin(tau*w)}}
  }
  return o
 }
 const bras2=fight.bras;fight.bras=(p,A,B)=>{
  bras2?.(p,A,B)
  if(enVille(p)&&!p.armed&&p.v>.03){const q=(elanDe(p).pas||0)*p.v*(p.calm||0),w=p.v*sin(p.walk)*.36*(p.calm||0);A.z+=-w-.33*q;B.z+=w+.33*q;A.y+=.06*abs(q);B.y+=.06*abs(q)}
  if(!elanLibre(p))return
  const k=p.k,u=p.u,e=elanDe(p)
  if(!k&&p.v>.03&&!p.carry&&p.calm<.5){const w=p.v*sin(p.walk)*.134,v=p.v*(1-.75*(p.block||0)),q=e.pas||0;A.z+=-w*(1-(p.block||0))-.17*v*q;A.y+=.05*v*abs(q)-.02*v;B.z+=w+.15*v*q;B.y+=.06*v*max(0,-q)-.02*v}
  if(k==='kick'){const pre=cloche(u,0,.18,.2,.36),ext=cloche(u,.2,.38,.5,.78);A.x+=.1*ext;A.y+=.2*ext+.05*pre;A.z-=.14*ext;B.x+=.2*ext;B.y+=.1*ext-.03*pre;B.z+=.42*ext-.05*pre}
  else if(k==='fall'&&p.chute9&&!p.sous){
   const c=p.chute9,M=c.M,w=c.w*ease(u/.07)*(1-ease((u-.88)/.12)),g=p.gaucher?-1:1,[X,Y]=g>0?[A,B]:[B,A],m=c.mort,s=.05*sin(t*(p===a?2.3:2.1))*(1-m)
   X.lerp(V(g*mix(M[0],-.8,m),mix(M[1],.16,m)+s,mix(M[2],.2,m)-s),w);Y.lerp(V(g*M[3],M[4],M[5]),w)
  }
  else if(k==='hurt'){const n=sin(PI*sqrt(u));A.x-=.17*n;A.y+=.17*n;A.z+=.12*n;B.x+=.19*n;B.y+=.24*n;B.z+=.16*n}
  else if(k==='hit'&&!p.geste&&p.armed){const f=cloche(u,.26,.46,.6,.96);A.x-=.12*f;A.y+=.05*f;A.z+=.2*f;B.y+=.105*f}
  else if(k==='rush'){const f=cloche(u,.12,.3,.68,.95);A.lerp(V(-.17,.42,-.66),f*.75)}
  else if(!k&&e.jeu&&p.armed){const w=e.jt/e.jd,f=sin(PI*w)
   if(e.jeu==='ecu'){const tape=max(0,sin(tau*2*w));A.lerp(V(-.2,.36,-.6),f*.85);B.lerp(V(.06-.05*tape,.44,-.66-.06*tape),f*.9)}
   else if(e.jeu==='moulinet')B.lerp(V(.52+.1*sin(tau*w),.36+.1*cos(tau*w),-.42),f)}
 }
 const pieds2=fight.pieds;fight.pieds=p=>{
  const o=pieds2?.(p);if(o||!elanLibre(p))return o
  const k=p.k,u=p.u
  if(k==='hit'){const w=u>.2&&u<.72?1:0,s=p.second;return w?s?[.03,-.26,-.05,.12]:[-.05,.12,.03,-.26]:null}
  if(k==='hurt'&&u<.7)return p.act%2?[-.05,.24,.03,-.02]:[-.03,-.02,.05,.24]
  if(k==='croise')return [-.07,-.2,.08,.33]
  if(k==='rush'&&u<rushStart)return [-.04,-.16,.05,.24]
  return null
 }
 const pointe2=fight.pointe;fight.pointe=p=>(pointe2?.(p)||0)+(elanLibre(p)&&!p.k?.035*sin(t*1.9+p.h)+(p.elan9?.jeu==='moulinet'?-.5*sin(PI*p.elan9.jt/p.elan9.jd):0):0)
 const X=new Float32Array(15),q1=new T.Quaternion(),q2=new T.Quaternion(),repos9=new T.Quaternion()
 fight.fondu=(p,A,B,d)=>{
  if(!elanLibre(p)){if(p.elan9)p.elan9.neuf=true;return}
  const e=elanDe(p),P=p.body.position,R=p.body.rotation,H=p.head.rotation
  X[0]=P.x;X[1]=P.y;X[2]=P.z;X[3]=R.x;X[4]=R.y;X[5]=R.z;X[6]=H.x;X[7]=H.y;X[8]=H.z;X[9]=A.x;X[10]=A.y;X[11]=A.z;X[12]=B.x;X[13]=B.y;X[14]=B.z
  const M14=e.mot14??={k:null,act:0,geste:'',n:0},geste=p.geste||'',n=(p.carry?1:0)+(p.armed?0:2)+(p.gaucher?4:0)+(p.pose?8:0)
  let cle=e.cle;if(cle===null||M14.k!==p.k||M14.act!==p.act||M14.geste!==geste||M14.n!==n){M14.k=p.k;M14.act=p.act;M14.geste=geste;M14.n=n;cle=p.k+'/'+p.act+'/'+geste+(p.carry?'c':'')+(p.armed?'':'n')+(p.gaucher?'g':'')+(p.pose?'p':'')}
  if(e.cle!==cle){if(!e.neuf){for(let i=0;i<15;i++)e.off[i]=e.fin[i]-X[i];e.t=0;e.v=elan.vif[p.k]||28}else e.t=9;e.cle=cle;e.lame=!e.neuf;e.neuf=false}
  e.t+=d;const w=e.t<1?(1+e.v*e.t)*Math.exp(-e.v*e.t):0
  if(w>.002)for(let i=0;i<15;i++)X[i]+=e.off[i]*w
  P.set(X[0],X[1],X[2]);R.set(X[3],X[4],X[5]);H.set(X[6],X[7],X[8]);A.set(X[9],X[10],X[11]);B.set(X[12],X[13],X[14]);p.face.rotation.copy(H);e.fin.set(X);e.w=w
  if(p.choc){const c=p.choc.tete,Q=p.plume.rotation;Q.set(Q.x+clamp(c.vx*.05,-.4,.4),Q.y,clamp(-c.vz*.05-c.z*.3,-.45,.45))}
 }
 fight.lame=(p,d)=>{
  if(!elanLibre(p))return
  const e=elanDe(p),q=p.sword.quaternion;if(e.lame){e.lame=false;e.dq.copy(e.q).multiply(q1.copy(q).invert())}
  if(e.w>.002&&e.t<1)q.premultiply(q2.copy(repos9).slerp(e.dq,min(1,e.w)));e.q.copy(q)
 }
 const chute9={
  bassin:[[0,0,.68,0,0,0],[.07,.2,.57,.1,-.24,.26],[.15,.78,.5,.26,-.1,-.2],[.235,1.34,.33,.34,.1,-.42],[.3,1.2,.32,.35,-.12,.22],[.37,1.31,.31,.34,.02,-.04],[.44,1.29,.31,.34,0,0],[.6,1.29,.31,.34,0,0],[.7,.86,.36,.3,-.42,.3],[.8,.3,.42,.13,-.62,.34],[.9,.04,.56,.02,-.34,.16],[1,0,.68,0,0,0]],
  jambes:[[0,.151,0,0,.151,0,0],[.07,.151,-.06,0,.16,-.05,.2],[.15,.42,-.26,.9,.3,-.34,.7],[.235,.84,-.2,1.6,.64,-.32,1.4],[.3,.68,-.12,1.3,.42,-.36,1.3],[.37,.24,-.08,.5,.16,-.33,1.1],[.44,.151,-.08,0,.12,-.31,1.05],[.6,.151,-.08,0,.12,-.31,1.05],[.68,.151,-.05,0,.2,-.16,.4],[.76,.151,-.02,0,.151,0,0],[1,.151,0,0,.151,0,0]],
  bras:[[0,-.5,.2,-.45,.55,.2,-.45],[.07,-.58,.42,-.6,.6,.46,-.56],[.15,-.8,.7,-.3,.82,.72,-.26],[.235,-.86,.72,.02,.88,.66,.05],[.3,-.84,.36,-.3,.86,.3,-.22],[.38,-.8,.14,.18,.84,.12,.2],[.46,-.3,.06,-.36,.82,.1,.2],[.6,-.3,.06,-.36,.82,.1,.2],[.7,-.34,-.1,-.44,.66,-.14,.26],[.8,-.3,-.16,-.5,.6,-.34,-.02],[.9,-.4,0,-.42,.58,-.1,-.2],[1,-.5,.2,-.4,.55,.1,-.35]]}
 const courbe9=(K,u,o)=>{
  let i=0;while(i<K.length-2&&u>K[i+1][0])i++;const p0=K[max(0,i-1)],p1=K[i],p2=K[i+1],p3=K[min(K.length-1,i+2)],h=p2[0]-p1[0],s=clamp((u-p1[0])/h),s2=s*s,s3=s2*s
  for(let k=1;k<p1.length;k++){const m1=(p1[k]-p0[k])*(p2[k]-p1[k])>0?(p2[k]-p0[k])/(p2[0]-p0[0])*h:0,m2=(p2[k]-p1[k])*(p3[k]-p2[k])>0?(p3[k]-p1[k])/(p3[0]-p1[0])*h:0;o[k-1]=(2*s3-3*s2+1)*p1[k]+(s3-2*s2+s)*m1+(3*s2-2*s3)*p2[k]+(s3-s2)*m2}
  return o
 }
 const angle9=new T.Euler(),pied9=V()
 fight.chute=(p,d)=>{
  if(!elanLibre(p))return null
  const e=elanDe(p),c=e.chute??={B:[],J:[],M:[],qi:new T.Quaternion(),w:0,pris:0,mort:0},u=p.u,s=p.sol
  if(u<.05&&!p.air){c.w=1;c.pris=c.mort=0}c.w=mix(c.w,p.air?0:1,min(1,d*12));c.pris=mix(c.pris,p.sous?1:0,min(1,d*9));c.mort=mix(c.mort,!p.hp&&!s?ease((u-.4)/.16):0,min(1,d*9))
  courbe9(chute9.bassin,u,c.B);courbe9(chute9.jambes,u,c.J);courbe9(chute9.bras,u,c.M)
  const la=ease((u-.38)/.08)*(1-ease((u-.6)/.07))*(1-c.mort),vif=la*(p.sous?.9:s?.35+.65*(s.part||0)+.5*(s.sursaut||0):.5),B=c.B,J=c.J,k=t+(p===a?0:1.7)
  B[0]+=.05*vif*sin(k*2.1);B[1]+=.012*la*sin(k*3.4)+.03*vif*max(0,sin(k*2.6));B[3]-=.16*vif*max(0,sin(k*2.6));B[4]+=.2*vif*sin(k*2.6)-.1*c.mort
  J[1]-=.07*vif*sin(k*3.1);J[4]+=.12*vif*(.5+.5*sin(k*3.1+2));J[5]+=.25*vif*sin(k*3.1+2)
  if(c.mort>.01){J[0]=mix(J[0],.12,c.mort);J[1]=mix(J[1],-.27,c.mort);J[2]=mix(J[2],1.15,c.mort)}
  c.alt=p.alt||0;c.H=B[1];c.Z=B[2]*(1-c.pris);c.f1=p.spin>0?-1:1;c.X=.252+.07*la+.1*c.mort
  const roule=sin(PI*clamp((u-.6)/.4))
  c.rx=B[0];c.ry=(p.spin||1)*(.16*ease(u/.2)*(1-ease((u-.6)/.3))+.05*c.mort);c.rz=(p.wobble||0)*.3+.09*vif*sin(k*1.9)-.2*roule*(p.gaucher?-1:1)*(1-c.pris)
  c.qi.setFromEuler(angle9.set(c.rx,c.ry,c.rz)).invert();c.roule=.3*vif*sin(k*1.3)+c.mort*.34*(p.spin||1);return c
 }
 fight.bassin=(p,c)=>{const r=p.rig,w=c.w;r.position.y=mix(r.position.y,c.H+c.alt,w);r.position.z=c.Z*w;r.rotation.x=mix(r.rotation.x,c.rx,w);r.rotation.y=mix(r.rotation.y,c.ry,w);r.rotation.z=mix(r.rotation.z,c.rz,w)}
 fight.jambe=(p,c,ank,f,tilt)=>{
  const i=f===c.f1?0:3,bout=1-ease(min(p.u,1-p.u)/.1),v=pied9.set(f*mix(c.X,.252,bout),c.J[i]-c.H,c.J[i+1]+f*.044*bout-c.Z).applyQuaternion(c.qi)
  v.y-=.05;const L=v.length();if(L>.655)v.multiplyScalar(.655/L);v.y+=.73;v.x-=f*.222;ank.lerp(v,c.w);return mix(tilt,c.J[i+2]-c.rx,c.w)
 }
 const jeux9=['epaules','ecu','moulinet']
 listeners.push((name,e)=>{
  if(name==='round'||name==='town'){for(const p of fighters)if(p.elan9)Object.assign(p.elan9,{neuf:true,cle:null,vx:0,vz:0,lx:p.x,lz:p.z,jeu:'',repos:0,pointe:false})}
  else if(name==='tick')for(const p of fighters){
   const o=elanDe(p),calme=!p.k&&!p.guarding&&p.v<.15&&dist(a,b)>2.9&&!(closing>0)&&!p.sol&&!stage&&!p.pose&&(o.pointe||!p.point)
   if(o.jeu){o.jt+=e.d;if(o.jeu==='ecu'&&p.armed){const c=Math.floor(o.jt/o.jd*2);if(c>o.n&&c<=2){o.n=c;foley(1500,700,.05,.09)}}if(o.jeu==='moulinet'&&p.armed&&calme){const w=o.jt/o.jd;p.point=[-.34+1.15*sin(tau*w)*sin(PI*w),.44+.62*(1-cos(tau*w))*.5];o.pointe=true}if(!calme||o.jt>=o.jd){if(o.pointe){p.point=null;o.pointe=false}o.jeu='';o.repos=0}}
   else if(calme){o.repos+=e.d;if(o.repos>(p===b?2.4:4.2)){o.jeu=jeux9[(o.tour=(o.tour??(p===b?1:0))+1)%3];o.jt=0;o.n=0;o.jd=o.jeu==='ecu'?1.05:o.jeu==='moulinet'?.8:.95;if(o.jeu!=='epaules'&&!hasShield(p)&&o.jeu==='ecu')o.jeu='epaules'}}
   else o.repos=0
  }
 })
}
//@@ empoignade.js
'use strict'
const empoigne={on:true,saut:.34,sortie:.26}
const carrures={acier:{v:.42,d:.4,c:.44,l:.47,n:.43,e:.45},noir:{v:.4,d:.4,c:.5,l:.47,n:.43,e:.44},viking:{v:.42,d:.4,c:.6,l:.49,n:.56,e:.62},croise:{v:.42,d:.38,c:.49,l:.5,n:.46,e:.5},gladiateur:{v:.4,d:.38,c:.34,l:.47,n:.36,e:.4},nu:{v:.33,d:.32,c:.33,l:.39,n:.33,e:.39}}
const casques9={noir:.6,gladiateur:.6,viking:.585,croise:.56,samourai:.59,oni:.58,general:.575,dragon:.62,lion:.62,lune:.585,tonnelier:.58}
const carrure=p=>p.outfit!=='armure'?carrures.nu:carrures[p.coupe]||carrures.acier
const crane9=p=>p.head.visible?casques9[p.look?.heaume]||.565:.44
const bec9=p=>p.head.visible&&['noir','bec','dragon','lune'].includes(p.look?.heaume)?1:0,menton9=p=>p.head.visible?{noir:.36,bec:.36,croise:.28,gladiateur:.1,samourai:.1,oni:.12,dragon:.36,lion:.14,lune:.3}[p.look?.heaume]||0:0
const enLutte=p=>empoigne.on&&!p.ride&&(!roam?.active||!!p.peint12)&&(p===a||p===b||typeof melee==='object'&&melee.actif&&!p.absent&&fighters.includes(p))
const autre9=p=>p.sous||p.monte&&fighters.find(q=>q.sous===p)||other(p)
{
 const Q=()=>new T.Quaternion(),paire=f=>[f(),f()],pose0=()=>({b:V(),q:Q(),h:Q(),k:Q(),M:paire(V),C:paire(V),P:paire(V),G:paire(V),F:paire(Q),E:paire(V),N:paire(V)})
 const e1=new T.Euler(),q1=Q(),q2=Q(),q3=Q(),v1=V(),v2=V(),v3=V(),v4=V(),v5=V(),ax=V(),ha=V(),mi=V(),pl=V()
 const etatDe=p=>p.emp9??={vu:pose0(),but:pose0(),off:pose0(),base:pose0(),cle:'',t:9,w:0,actif:false,armes:null,sort:'',touche:V()}
 const cote9=i=>i?1:-1,copier=(x,y)=>{for(const k of ['b','q','h','k'])x[k].copy(y[k]);for(const k of ['M','C','P','G','F'])for(let i=0;i<2;i++)x[k][i].copy(y[k][i])}
 function lire(p,o){
  const B=p.body;B.updateWorldMatrix(true,false);B.matrixWorld.decompose(o.b,o.q,v1);o.h.copy(p.head.quaternion);o.k.copy(o.q)
  for(let i=0;i<2;i++){
   const m=p.hands[i],l=p.legs[i];o.M[i].copy(m.hand.position).applyMatrix4(B.matrixWorld)
   o.C[i].copy(m.elbow.position).sub(v1.copy(m.shoulder.position).lerp(m.hand.position,.5)).applyQuaternion(o.q).normalize()
   l.leg.updateWorldMatrix(true,false);const L=l.leg.matrixWorld;L.decompose(v2,q1,v3);o.P[i].copy(l.foot.position).applyMatrix4(L);o.F[i].copy(q1).multiply(l.foot.quaternion)
   v1.set(cote9(i)*.222,.036,0).applyMatrix4(B.matrixWorld).lerp(o.P[i],.5);o.G[i].copy(l.knee.position).applyMatrix4(L).sub(v1).normalize()
  }
  return o
 }
 const retenir=(v,avant,pas)=>{v4.subVectors(v,avant);const n=v4.length();if(n>pas)v.copy(avant).addScaledVector(v4,pas/n)}
 function bras9(p,arm,but,pole,sol){
  if(arm.perdu){poseArm(arm,but,.2,true);return}
  const {shoulder,hand,elbow,upper,fore,f,b}=arm,A=shoulder.position;ax.copy(but).sub(A);let n=ax.length()||.001;ax.divideScalar(n);if(n>.672){n=.672;but.copy(A).addScaledVector(ax,n)}else if(n<.2){n=.2;but.copy(A).addScaledVector(ax,n)}
  pl.copy(pole).addScaledVector(ax,-pole.dot(ax));if(pl.lengthSq()<1e-4)pl.set(f*.54,-.84,.77).addScaledVector(ax,-(f*.54*ax.x-.84*ax.y+.77*ax.z));pl.normalize()
  mi.copy(A).lerp(but,.5).addScaledVector(pl,sqrt(max(.002,.34*.34-n*n*.25)));sol?.(mi,.15,f);elbow.position.copy(mi);hand.position.copy(but);shoulder.rotation.z=f*.12*clamp((but.y-A.y)*2)
  if(p.outfit!=='armure'||arm.nu){bone(upper,A,mi);bone(fore,mi,but)}
  ferrer13(b,A,mi,but,pl)
 }
 function rendre9(p,o){
  const r=p.root,g=p.rig,B=p.body,bas9=p.tronc10?.bassin?.b;g.position.set(0,.68,0);g.rotation.set(0,0,0);q2.copy(r.quaternion).invert()
  const versRacine=v=>v.sub(r.position).applyQuaternion(q2);B.position.copy(versRacine(v1.copy(o.b)));B.quaternion.copy(q2).multiply(o.q);p.head.quaternion.copy(o.h);p.face.quaternion.copy(o.h)
  q3.copy(o.q).invert()
  const E9=p.emp9,pas=E9.suivi?12*(E9.d9||.0167):9,sol=(v,r9,f)=>{v5.copy(v).applyQuaternion(o.q).add(o.b);const i=f>0?1:0;v5.sub(r.position);retenir(v5,E9.vu.E[i],pas);E9.vu.E[i].copy(v5);v5.add(r.position);v5.y=max(v5.y,level(v5.x,v5.z)+r9);v.copy(v5.sub(o.b).applyQuaternion(q3))}
  for(let i=0;i<2;i++){const m=p.hands[i];bras9(p,m,v1.copy(o.M[i]).sub(o.b).applyQuaternion(q3),v2.copy(o.C[i]).applyQuaternion(q3),sol);o.M[i].copy(m.hand.position).applyQuaternion(o.q).add(o.b)}
  for(let i=0;i<2;i++){
   const l=p.legs[i],f=cote9(i),{leg,thigh,shin,knee,foot}=l;leg.position.set(f*.222,0,0);leg.rotation.set(0,0,0)
   ha.set(f*.222,.036,0).applyQuaternion(q3.copy(q2).multiply(o.k)).add(bas9?versRacine(v1.copy(bas9)):B.position).sub(leg.position);const C=v3.copy(versRacine(v1.copy(o.P[i]))).sub(leg.position)
   if(l.perdu||l.bande)C.copy(ha).add(v4.set(f*.03,-.33,.1).applyQuaternion(B.quaternion))
   ax.copy(C).sub(ha);let n=ax.length()||.001;ax.divideScalar(n);if(n>.72){n=.72;C.copy(ha).addScaledVector(ax,n)}
   pl.copy(o.G[i]).applyQuaternion(q2);pl.addScaledVector(ax,-pl.dot(ax));if(pl.lengthSq()<1e-4)pl.set(0,0,-1).addScaledVector(ax,ax.z);pl.normalize()
   mi.copy(ha).lerp(C,.5).addScaledVector(pl,sqrt(max(.0015,.34*.34-n*n*.25)));v1.copy(mi).add(leg.position).applyQuaternion(r.quaternion);retenir(v1,E9.vu.N[i],pas);E9.vu.N[i].copy(v1);mi.copy(v1.applyQuaternion(q2)).sub(leg.position);mi.y=max(mi.y,p.coupe==='noir'?.225:.17);knee.position.copy(mi);l.b.knee.position.copy(mi);foot.position.copy(C);foot.quaternion.copy(q2).multiply(o.F[i])
   jamber13(p,l,ha,mi,C,pl)
   if(l.perdu){l.cap.position.copy(mi);l.cap.quaternion.copy(thigh.quaternion)}
  }
 }
 const semelle=[[-.14,-.27],[.0,-.31],[-.14,.12],[-.02,.26],[-.06,-.4]]
 const extremes9=new Map(),pointes=g=>{let L=extremes9.get(g.uuid);if(L)return L;const P=g.attributes.position,S=new Set();for(let k=0;k<60;k++){const y=1-(k+.5)/30,r=sqrt(1-y*y),x=r*cos(k*2.4),z=r*sin(k*2.4);let m=-9,j=0;for(let i=0;i<P.count;i++){const d=P.getX(i)*x+P.getY(i)*y+P.getZ(i)*z;if(d>m){m=d;j=i}}S.add(j)}L=[...S].map(i=>[P.getX(i),P.getY(i),P.getZ(i)]);extremes9.set(g.uuid,L);return L}
 const raide=p=>p.plume.visible&&/cornes|couronne|dragon/.test(p.worn?.cimier?.key||'')
 function surSol(p,o,encore){
  const G=carrure(p),R1=crane9(p);let h=0;const essai=(x,y,z,r)=>{v1.set(x,y,z).applyQuaternion(o.q).add(o.b);h=max(h,level(v1.x,v1.z)+r-v1.y)}
  if(p.tronc10)for(const q of p.tronc10.pts)essai(q[0],q[1],q[2],.012);else for(const s of [-1,1]){essai(s*.24,-.12,G.d-.1,.1);essai(s*(G.l-.1),-.06,0,.1);essai(s*.24,-.12,-G.v+.1,.1);essai(s*.3,.55,G.n-.12,.1);essai(s*.34,.45,-G.c+.16,.12)}
  if(p.head.visible){for(const q of pointes(p.worn.heaume.m.geometry)){v2.fromArray(q).applyQuaternion(o.h);essai(v2.x,.943+v2.y,v2.z,.012)}
   if(raide(p)){const y=p.plume.position.y;for(const q of pointes(p.worn.cimier.m.geometry)){v2.set(q[0],q[1]+y,q[2]).applyQuaternion(o.h);essai(v2.x,.943+v2.y,v2.z,.012)}}}else essai(0,.98,0,R1)
  h=max(0,h-.012);if(!encore)h=o.leve=max(h,(o.leve||0)-2.4*(p.emp9?.d9||.0167));o.b.y+=h
  for(let i=0;i<2;i++){const m=o.M[i],P=o.P[i];m.y=max(m.y,level(m.x,m.z)+.115);const sol=level(P.x,P.z);let b9=.151;for(const [y,z] of semelle){if(z<-.35&&p.coupe!=='noir')continue;v1.set(0,y,z).applyQuaternion(o.F[i]);b9=max(b9,level(P.x+v1.x,P.z+v1.z)-sol-v1.y)}P.y=max(P.y,sol+b9)}
  return o
 }
 const horsDe=(v,o,x,y,z,a9,b9,c9,k)=>{v5.copy(v).sub(o.b).applyQuaternion(q3.copy(o.q).invert());v5.x-=x;v5.y-=y;v5.z-=z;const n=sqrt((v5.x/(a9+k))**2+(v5.y/(b9+k))**2+(v5.z/(c9+k))**2);if(n<1&&n>.05){v5.divideScalar(n);v5.x+=x;v5.y+=y;v5.z+=z;v.copy(v5.applyQuaternion(o.q)).add(o.b)}}
 const horsCorps=(v,p,o,k,tete=true)=>{const G=carrure(p);horsDe(v,o,0,.4,(G.n-G.c)/2,G.e+.02,.42,(G.c+G.n)/2,k);horsDe(v,o,0,-.02,0,G.l,.24,G.v,k);if(tete){const r=crane9(p);horsDe(v,o,0,.943,0,r,r,r,k)}}
 const horsOs=(v,A,B,r)=>{ax.subVectors(B,A);const L2=ax.lengthSq()||1e-6,h=clamp(v5.subVectors(v,A).dot(ax)/L2);v5.copy(A).addScaledVector(ax,h);ax.subVectors(v,v5);const n=ax.length();if(n<r&&n>1e-4)v.addScaledVector(ax,r/n-1)}
 const horsBras=(v,p,o,r)=>{for(let j=0;j<2;j++){duCorps(ha,o,cote9(j)*.435,.47,0);mi.copy(o.E[j]).add(p.root.position);horsOs(v,ha,mi,r+.02);horsOs(v,mi,o.M[j],r)}}
 const relief9=(q,S,x,z)=>{
  const bosse=(X,Y,Z,r,h)=>{const d=((x-X)**2+(z-Z)**2)/(r*r);return d<1?(Y+h-q.floor)*(1-d):0},R1=crane9(q);duCorps(v1,S,0,.943,0);let y=bosse(v1.x,v1.y,v1.z,R1*1.2+.2,R1+.17)
  for(const u of [0,.28,.56]){duCorps(v1,S,0,u,0);y=max(y,bosse(v1.x,v1.y,v1.z,.8,.86))}for(let i=0;i<2;i++){v1.copy(S.P[i]).lerp(S.b,.4);y=max(y,bosse(v1.x,v1.y,v1.z,.46,.36),bosse(S.P[i].x,S.P[i].y,S.P[i].z,.4,.3))}return y}
 const enjamber=(p,o,q,k,bassin=true)=>{const S=etatDe(q);if(!S.actif||k<=0)return;let y=9;for(let i=0;i<2;i++){const P=o.P[i];v2.set(0,-.1,-.29).applyQuaternion(o.F[i]);const X=P.x+v2.x,Z=P.z+v2.z,bas=v2.y;P.y=max(P.y,q.floor+relief9(q,S.vu,P.x,P.z)*k,q.floor+relief9(q,S.vu,X,Z)*k*.86-bas);y=min(y,P.y)}if(bassin)o.b.y=max(o.b.y,mix(o.b.y,max(y+.46,q.floor+relief9(q,S.vu,o.b.x,o.b.z)+.28),k))}
 const R0={x:0,y:0,z:0,c:1,s:0,q:Q()},repere=(q,h)=>{Object.assign(R0,{x:q.x,y:q.floor,z:q.z,c:cos(h),s:sin(h)});R0.q.setFromEuler(e1.set(0,h,0));return R0}
 const ici=(v,x,y,z)=>v.set(R0.x+R0.c*x+R0.s*z,R0.y+y,R0.z-R0.s*x+R0.c*z),vers=(v,x,y,z)=>v.set(R0.c*x+R0.s*z,y,-R0.s*x+R0.c*z).normalize()
 const tourne=(q,x,y,z,ordre='YXZ')=>q.setFromEuler(e1.set(x,y,z,ordre)).premultiply(R0.q),duCorps=(v,o,x,y,z)=>v.set(x,y,z).applyQuaternion(o.q).add(o.b)
 const part=(u,a,b)=>clamp((u-a)/(b-a)),doux=(u,a,b)=>ease((u-a)/(b-a)),cloche=(u,a,b,c,d)=>doux(u,a,b)-doux(u,c,d)
 const suites9=[['poing','revers','tete'],['revers','coude','poing'],['poing','coude','tete'],['revers','poing','coude']]
 const coupDe=(p,m)=>{
  const n=max(0,m.porte&&m.coup>0?m.n-1:m.n),k=suites9[(m.no||0)%4][n%3];if(m.tn===n)return m.tq;m.tn=n;const q=autre9(p);return m.tq=bec9(q)&&k!=='revers'?'poing':k==='tete'&&(!p.head.visible||bec9(p)||carrure(p).c+carrure(q).c>.96)?'coude':k}
 const temps9=m=>{const u=m.coup>0?1-m.coup:0;return m.coup>0?{u,arme:doux(u,0,.22)*(1-doux(u,.62,.98)),lance:part(u,.1,.48)**1.35,tient:1-doux(u,.55,1)}:{u:0,arme:0,lance:0,tient:0}}
 const pesee=m=>{const s=m.t-.27,c=m.coup>0?.52-m.coup:-1;return (s>0?Math.exp(-s*8)*cos(s*17):0)+(c>0?.7*Math.exp(-c*7)*cos(c*13):0)}
 const lutteDe=m=>clamp(max(m.sursaut||0,.3*(m.effort/(m.besoin||1))))
 const bascule=p=>{const G=carrure(p);return Math.acos(clamp(max((G.n-G.d)/.55,(crane9(p)+.005-G.d)/.943),0,.6))}
 function dessous(q,m,o,p){
  const G=carrure(q),L9=lutteDe(m),k=t+1.7,saut=m.sursaut||0,pont=.35*L9*(.5+.5*sin(k*8.6))+.65*saut,poids=pesee(m),u=temps9(m),c=q.choc,f=m.bras,coup=u.lance*u.tient,bec=bec9(q),role=m.role??f,col=m.tq==='tete'&&m.coup>0?cloche(u.u,0,.2,.8,1):0
  repere(q,q.h+PI);const H=G.d+.005+.13*pont-.012*poids
  ici(o.b,.035*L9*sin(k*5.1),H,0);tourne(o.q,bascule(q)+.12*pont,PI+.05*L9*sin(k*4.3),.12*L9*sin(k*5.1));o.k.copy(o.q)
  o.h.setFromEuler(e1.set(-.06+.1*poids+.05*sin(k*2.4)-.1*L9+menton9(q)+.16*coup+clamp(c?.tete.x||0,-.35,.35)*.7,clamp((c?.tete.y||0)*.9,-.8,.8)+f*.22*u.arme*(1-coup)+.16*L9*sin(k*6.7),clamp((c?.tete.z||0)*.6,-.4,.4)))
  const V9=p&&etatDe(p).actif?etatDe(p).vu:null
  for(let i=0;i<2;i++){
   const s=cote9(i),garde=ease((1-s*role)/2)*(1-col),ouvre=max(coup,.55*u.arme)*(s===-f?1:0),b9=sin(k*6.3+i*2)
   duCorps(o.M[i],o,s*mix(.4,.64,ouvre),mix(.7,.64,ouvre)+.02*b9*L9,-mix(.55,.4,ouvre)-.04*L9*b9);o.C[i].set(s*.95,-.35,-.25).applyQuaternion(o.q)
   duCorps(v1,o,s*.34,.42,-G.c-.12);if(V9){const j=1-i;v2.copy(V9.M[j]).lerp(v3.copy(V9.E[j]).add(p.root.position),.42).add(vers(v4,-s,.12,-.25).multiplyScalar(.26));v1.lerp(v2,.85)}
   o.M[i].lerp(v1,1-garde)
   const pousse=L9*(.5+.5*sin(k*8.6+i*2.6)),bat=max(0,poids);ici(o.P[i],-s*(.24+.02*pousse),.151+.13*bat*(i?1:.6),.52-.05*pousse-.04*i+.05*bat);vers(o.G[i],-s*.1,1,-.2);tourne(o.F[i],.5*bat,PI-s*.2,0)
  }
  return o
 }
 const rayons9=new Map(),surface=(p,n)=>{
  if(!p.head.visible)return .43;const g=p.worn.heaume.m.geometry,cle=g.uuid+[n.x,n.y,n.z].map(x=>Math.round(x*6)).join();if(rayons9.has(cle))return rayons9.get(cle)
  const P=g.attributes.position;let r=.5;for(let i=0;i<P.count;i++){const x=P.getX(i),y=P.getY(i),z=P.getZ(i),L=hypot(x,y,z);if((x*n.x+y*n.y+z*n.z)>.965*L)r=max(r,L)}if(rayons9.size>200)rayons9.clear();rayons9.set(cle,r);return r}
 const visee=(v,p,o,x,y,z,k=.115,m=null)=>{v.set(R0.c*x+R0.s*z,y,-R0.s*x+R0.c*z).normalize();v5.copy(v).applyQuaternion(q3.copy(o.q).multiply(o.h).invert());let r=surface(p,v5);if(m){r=m.rv=m.rv===undefined||m.coup>.85?r:mix(m.rv,r,part14(.16))}v.multiplyScalar(r+k);return v.add(v4.set(0,.943,0).applyQuaternion(o.q).add(o.b))}
 function dessus(p,q,m,o,d){
  const Gq=carrure(q),Gp=carrure(p),sous=surSol(q,dessous(q,m,etatDe(q).assise??=pose0(),p)),haut=sous.b.y-R0.y+Gq.v+.13,u=temps9(m),f=m.bras,quoi=coupDe(p,m),k=t,res=.012*sin(k*5.2),poids=pesee(m),L9=lutteDe(m),et=etatDe(p),role=m.role=(m.role??=f)+clamp(f-m.role,-d*11,d*11);m.r9=mix(m.r9??crane9(p)+crane9(q),crane9(p)+crane9(q),min(1,d*12))
  const ar=u.arme*(1-u.lance),fr=u.lance*u.tient,tete=quoi==='tete',coude=quoi==='coude',revers=quoi==='revers'
  let L=.12+.04*sin(k*2.1)+.1*L9,tw=.06*sin(k*1.7)*(1-u.arme),av=.16+(Gp.c-.44)*.4
  if(tete){
   duCorps(v2,sous,0,.943,0);const z0=(v2.x-R0.x)*R0.s+(v2.z-R0.z)*R0.c,y0=v2.y-R0.y,D9=m.r9-.004;let A9=.2,B9=1.15;for(let i=0;i<9;i++){const M9=(A9+B9)/2;hypot(av-.943*sin(M9)-z0,haut+.06*fr+.943*cos(M9)-y0)>D9?A9=M9:B9=M9}L=mix(L-.34*ar,A9,fr)}else if(coude){L+=-.12*ar+.47*fr;tw+=f*(-.34*ar+.6*fr);av-=.07*fr}else if(revers){L+=-.05*ar+.3*fr;tw+=f*(-.45*ar+.42*fr)}else{L+=-.16*ar+.34*fr;tw+=f*(-.32*ar+.42*fr)}
  ici(o.b,tete?0:-.05*f*fr+.03*f*ar,haut+res-.03*poids+.03*ar+(tete?.06:.025)*fr,av);tourne(o.q,-L,tw,tete?0:-f*(.07*ar-.1*fr)+.05*L9*sin(k*5.1),'XYZ');tourne(o.k,-L*.4,tw*.12,0)
  o.h.setFromEuler(e1.set((tete?.12*ar+.06*fr:-.1+.14*ar+.02*fr)+bec9(p)*(.14+.3*fr),-tw*.75,tete?0:f*.06*fr))
  const R2=crane9(q),ecartes=()=>{duCorps(v1,o,0,.943,0);duCorps(v2,sous,0,.943,0);v3.subVectors(v1,v2);const n=v3.length(),D9=m.r9+(tete?-.004:.03)-n;if(D9>0)o.b.addScaledVector(v3.divideScalar(n),D9)};ecartes()
  for(let i=0;i<2;i++){
   const s=cote9(i),A=o.M[i],C=o.C[i],actif=ease((1+s*role)/2),x=s===f&&!tete?fr:0
   const col=tete?cloche(u.u,0,.2,.8,1):0;duCorps(A,sous,-s*mix(.17,.3,col),mix(.4,.5,col),-Gq.c-.1);C.set(s,0,.33).applyQuaternion(o.q)
   if(actif>0&&col<1){
    const pret=mix(.55,1,s===f?u.arme:0),arc=sin(PI*clamp(u.lance))*u.tient
    if(revers&&s===f)duCorps(v3,o,s*mix(.52,.86,pret),mix(.42,.62,pret),mix(-.42,.2,pret));else if(coude&&s===f)duCorps(v3,o,s*.5,mix(.42,.74,pret),mix(-.42,-.5,pret));else duCorps(v3,o,s*mix(.5,.7,pret),mix(.42,1.05,pret),mix(-.42,.06,pret))
    v4.set(s*.9,mix(-.5,.1,x),mix(.6,.3,x)).applyQuaternion(o.q);A.lerp(v3,actif);C.lerp(v4,actif)
    if(x>0){
     if(coude){
      visee(v3,q,sous,s*.34,.9,.26,.14,m);et.touche.copy(v3);duCorps(v1,o,s*.435,.47,0);v2.subVectors(v3,v1);const n=min(.34,v2.length()||1);v2.normalize().multiplyScalar(n).add(v1)
      duCorps(v4,o,s*.02,.64,-.42).sub(v2).normalize().multiplyScalar(.34).add(v2);A.lerp(v4,x);C.lerp(v4.copy(v2).sub(v1.lerp(A,.5)).normalize(),x)
     }else{if(revers)visee(v3,q,sous,s*.66,.72,.22,.115,m);else visee(v3,q,sous,s*.4,.88,.24,.115,m)
      et.touche.copy(v3);A.lerp(v3,x);if(revers)A.addScaledVector(vers(v4,s,.1,0),.14*arc);else{A.y+=.2*arc;A.addScaledVector(vers(v4,s,0,0),.08*arc)}}
    }
    if(col>0){A.lerp(duCorps(v3,sous,-s*.3,.5,-Gq.c-.1),col);C.lerp(v4.set(s,0,.33).applyQuaternion(o.q),col)}
   }
   const serre=.02*L9*sin(k*9+i*2);ici(o.P[i],s*(Gq.l+.19+serre),haut-.51,.1);vers(o.G[i],s*.6,.1,-.9);tourne(o.F[i],-.5,-s*.24,0)
  }
  if(tete){duCorps(v1,sous,0,.943,0);duCorps(v2,o,0,.943,0);et.touche.copy(v1).lerp(v2,R2/m.r9)}
  return o
 }
 const K9=[
  [0,   0,.66,.02,  .06,0,0,    -.1,0,0,    -.5,.95,-.42,  .52,.9,-.4,    -.25,.151,-.03, .25,.151,.04,  -.1,0,-1, .1,0,-1,   0,.1,0,-.1],
  [.055,0,.57,.1,   -.02,0,0,   .34,0,0,    -.45,1.02,-.5, .5,1.05,-.46,  -.25,.151,-.13, .25,.16,-.09,  -.15,.1,-1, .15,.1,-1, .1,.1,.1,-.1],
  [.13, 0,.55,.2,   .6,0,0,     -.32,0,0,   -.82,1.4,.02,  .86,1.38,-.02, -.24,.42,-.36,  .26,.3,-.3,    -.15,.4,-1, .15,.4,-1, .8,.1,.6,-.1],
  [.21, 0,.44,.3,   1.1,0,0,    -.46,0,0,   -.98,.72,.42,  .98,.68,.38,   -.26,.88,-.38,  .28,.74,-.42,  -.15,.6,-1, .15,.6,-1, 1.5,.1,1.3,-.1],
  [.28, 0,.41,.33,  1.44,0,0,   .16,0,0,    -.99,.13,.6,   .99,.13,.54,   -.27,.74,-.26,  .28,.54,-.32,  -.2,.9,-.7, .2,.9,-.7, 1.35,.2,1.2,-.2],
  [.35, 0,.43,.33,  1.35,0,0,   -.08,0,0,   -.97,.17,.6,   .97,.15,.52,   -.28,.24,-.2,   .29,.2,-.32,   -.25,1,-.4, .25,1,-.4, .4,.2,.6,-.25],
  [.43, 0,.41,.33,  1.41,0,0,   .03,.14,0,  -.96,.13,.6,   .95,.13,.5,    -.26,.151,-.12, .31,.151,-.33, -.25,1,-.3, .4,1,-.3,  0,.25,.35,-.35],
  [.6,  0,.41,.33,  1.41,0,0,   .03,.1,0,   -.96,.13,.6,   .95,.13,.48,   -.26,.151,-.12, .31,.151,-.31, -.25,1,-.3, .4,1,-.3,  0,.25,.3,-.35],
  [.69, -.07,.4,.24,.52,.3,.42, -.3,-.12,-.2, -.86,.12,.42,.36,.74,-.14,  -.3,.17,.04,    .27,.151,-.1,  -1,.3,-.6, .25,1,-.5,  -.3,.5,0,-.2],
  [.79, -.03,.47,.08,-.3,.12,.1,.06,-.06,-.06,-.5,.66,-.4,.62,.5,-.2,     -.22,.29,.31,   .26,.151,-.19, -.2,-.6,-1,.2,.35,-1, -1.2,.1,0,-.12],
  [.9,  0,.6,.03,   -.24,.03,.02,.08,0,0,   -.52,.82,-.42,.58,.7,-.28,    -.25,.18,.12,   .26,.151,-.06, -.1,0,-1,  .1,0,-1,   -.45,.1,0,-.1],
  [1,   0,.69,0,    -.03,0,0,   0,0,0,      -.54,.86,-.37,.56,.76,-.29,   -.25,.151,-.04, .25,.151,.04,  -.1,0,-1,  .1,0,-1,   0,.08,0,-.08]]
 const L0=new Float32Array(37)
 function ligne9(u){
  let i=0;while(i<K9.length-2&&u>K9[i+1][0])i++;const p0=K9[max(0,i-1)],p1=K9[i],p2=K9[i+1],p3=K9[min(K9.length-1,i+2)],h=p2[0]-p1[0],s=clamp((u-p1[0])/h),s2=s*s,s3=s2*s
  for(let k=1;k<38;k++){const a9=p0[k],b9=p1[k],c9=p2[k],d9=p3[k],m1=(b9-a9)*(c9-b9)>0?(c9-a9)/(p2[0]-p0[0])*h:0,m2=(c9-b9)*(d9-c9)>0?(d9-b9)/(p3[0]-p1[0])*h:0;L0[k-1]=(2*s3-3*s2+1)*b9+(s3-2*s2+s)*m1+(3*s2-2*s3)*c9+(s3-s2)*m2}
  return L0
 }
 function chuter(p,o,e){
  const u=p.u,G=carrure(p),N=ligne9(u),s=p.sol,k=t+(p===a?0:1.7),alt=p.alt||0,sp=p.spin||1,f9=p.gaucher?-1:1;repere(p,p.h)
  const mort=e.mort=mix(e.mort||0,!p.hp&&!s?doux(u,.4,.56):0,part14(.12,e.d9||.0167)),la=cloche(u,.38,.46,.6,.67)*(1-mort),lent=min(1,(e.d9||.0167)*11),tape=e.tape=mix(e.tape||0,la*(s?.sursaut||0),lent),L9=e.force9=mix(e.force9||0,la*(s?.3+.6*(s.part||0):.3)+.5*tape,lent)
  const jet=e.jet>0?sin(PI*clamp(1-e.jet)):0;if(e.jet>0)e.jet-=(e.d9||.016)*5
  const dz=-.43*(p.air?0:e.apres?1-doux(u,.62,.92):cloche(u,.05,.26,.62,.92)),tour9=sp*.15*cloche(u,.05,.2,.6,.72),E=max(0,sin(k*2.6)),se9=e.se9=mix(e.se9||0,la*(s?.stay===1?0:(s?.part||0))*max(0,sin(k*2.05))**1.4,lent)
  ici(o.b,N[0]*f9+.03*L9*sin(k*2.1),max(N[1],.28)+(G.d-.4)*la+.03*L9*E+.07*tape+.2*jet+alt,N[2]+dz);tourne(o.q,min(N[3],bascule(p)+.04)-.3*L9*E-.5*se9-.16*tape+.04*L9*sin(k*2.1),N[4]*f9+tour9+.3*jet*(e.cote||1),N[5]*f9+.35*jet*(e.cote||1)+.12*L9*sin(k*1.9)+(p.wobble||0)*.22*(1-la));o.k.copy(o.q)
  o.h.setFromEuler(e1.set(N[6]+.02*sin(k*2.5)*la-.2*L9*E-.3*se9+.05*mort+clamp(p.choc?.tete.x||0,-.4,.4)*.6,N[7]*f9+.34*L9*sin(k*1.3)+.5*mort*sp+clamp(p.choc?.tete.y||0,-.6,.6)*.6,N[8]*f9+.1*mort*sp))
  const vrai=porte9(p,1)&&p.shield.parent!==world
  for(let i=0;i<2;i++){
   const g=p.gaucher?1-i:i,S=cote9(i),A=o.M[i],q=9+g*3;ici(A,N[q]*f9,N[q+1]+alt*.8+(i?.03:.05)*L9*sin(k*3.1+i*2)**2,N[q+2]+dz)
   if(la>0&&(i===0&&!vrai||i===1&&!p.armed)){duCorps(v1,o,S*.13,.14+.03*sin(k*2.6),-G.v-.09);A.lerp(v1,la*(1-.5*L9)*(i?.8:1))}
   if(mort>.01){ici(v1,S*.95,.12,.42);A.lerp(v1,mort)}
   if(p.air){duCorps(v1,o,S*(.8+.1*sin(k*11+i)),.62+.3*sin(k*13+i*2),-.15-.2*cos(k*12+i));A.lerp(v1,.8)}
   o.C[i].set(S*.75,-.5,.6).applyQuaternion(o.q)
   const P=o.P[i],r=15+g*3,z=21+g*3,b9=L9*(.5+.5*sin(k*3.1+i*2));ici(P,N[r]*f9,N[r+1]+alt+.05*b9*i,N[r+2]+dz-.07*b9);vers(o.G[i],N[z]*f9,N[z+1],N[z+2]);tourne(o.F[i],N[27+g*2]+.2*b9,N[28+g*2]*f9,0)
   if(mort>.01){ici(v1,S*.3,.151,-.34+dz);P.lerp(v1,mort);tourne(q3,.35,-S*.5,0);o.F[i].slerp(q3,mort)}
   if(p.air){P.y+=.16*sin(k*12+i*3);P.z}
  }
  e.couche=clamp((N[3]-.2)/1.1)
  return o
 }
 function bondir(p,o,e){
  const u=p.k==='evade'?p.u:clamp(e.tr/.42),x=clamp(u/.74),haut=sin(PI*x),pose=cloche(u,.62,.78,.8,1),m=1-doux(u,0,.2);e.cap=e.tr<.03||e.cap===undefined?p.h:e.cap+clamp(angleDiff(p.h,e.cap),-.1,.1);repere(p,e.cap)
  ici(o.b,0,mix(1.06,.72,doux(u,.1,.5))+.3*haut-.13*pose,.1*m);tourne(o.q,-.32+.4*haut-.16*pose,0,  .1*haut*p.dodgeSide,'YXZ');o.k.copy(o.q);o.h.setFromEuler(e1.set(-.05+.1*pose,0,0))
  for(let i=0;i<2;i++){const s=cote9(i);duCorps(o.M[i],o,s*mix(.7,.2,m),mix(.5,.3,m),mix(-.2,-.62,m));o.C[i].set(s*.8,-.4,.5).applyQuaternion(o.q);ici(o.P[i],s*(.27+.12*haut),.151+.5*haut,.05*haut+(i?.06:-.06));vers(o.G[i],s*.3,.2,-1);tourne(o.F[i],-.4*haut,-s*.12,0)}
  return o
 }
 function rouler(p,o,e){
  const x=clamp(e.tr/.62),phi=tau*mix(x,ease(x),.6),beta=.45*(e.cote||1),fin=doux(x,.78,1),haut=mix(mix(1.5,.5,doux(x,0,.24)),1.02,fin);repere(p,p.h)
  o.q.setFromAxisAngle(v1.set(cos(beta),0,-sin(beta)),phi).premultiply(R0.q);o.k.copy(o.q);v1.set(0,.5,0).applyQuaternion(o.q);ici(o.b,0,haut,.05).sub(v1);o.h.setFromEuler(e1.set(-.35*sin(PI*x),0,0))
  for(let i=0;i<2;i++){
   const s=cote9(i);duCorps(o.M[i],o,s*mix(.5,.6,fin),mix(.3,.36,fin),mix(-.5,-.3,fin));o.C[i].set(s*.9,-.3,.3).applyQuaternion(o.q);duCorps(o.P[i],o,s*.25,-.3,-.42);ici(v1,s*.28,.151,i?.14:-.12);o.P[i].lerp(v1,fin)
   o.G[i].set(s*.25,.55,-1).applyQuaternion(o.q).lerp(vers(v2,s*.15,.1,-1),fin).normalize();o.F[i].copy(o.q).multiply(q1.setFromEuler(e1.set(-.2,0,0)));tourne(q3,0,-s*.12,0);o.F[i].slerp(q3,fin)
  }
  return o
 }
 function elancer(p,o){
  const x=ease(p.u/.5);repere(p,p.h);ici(o.b,0,.69+.12*x,-.06*x);tourne(o.q,-.12-.34*x,0,0);o.k.copy(o.q);o.h.setFromEuler(e1.set(.16*x,0,0))
  for(let i=0;i<2;i++){const s=cote9(i);duCorps(o.M[i],o,s*.36,.44,-.38-.24*x);o.C[i].set(s*.8,-.4,.5).applyQuaternion(o.q);i?ici(o.P[i],s*.24,.151+.2*x,.06+.4*x):ici(o.P[i],s*.25,.151+.26*sin(PI*x*.8),-.06-.32*x);vers(o.G[i],s*.15,.1,-1);tourne(o.F[i],i?-.95*x:.25*x,-s*.1,0)}
  return o
 }
 function ecart(e,o){
  const D=e.off,U=e.vu;D.b.subVectors(U.b,o.b);for(const k of ['q','h','k'])D[k].copy(U[k]).multiply(q1.copy(o[k]).invert());for(const k of ['q','h','k'])if(D[k].w<0)D[k].set(-D[k].x,-D[k].y,-D[k].z,-D[k].w)
  for(let i=0;i<2;i++){for(const k of ['M','C','P','G'])D[k][i].subVectors(U[k][i],o[k][i]);D.F[i].copy(U.F[i]).multiply(q1.copy(o.F[i]).invert());if(D.F[i].w<0)D.F[i].set(-D.F[i].x,-D.F[i].y,-D.F[i].z,-D.F[i].w)}
 }
 const zero=Q(),melerQ=(q,d,w)=>q.premultiply(q1.copy(zero).slerp(d,w))
 function fondre(e,o,w){
  const D=e.off;if(w>.001){o.b.addScaledVector(D.b,w);melerQ(o.q,D.q,w);melerQ(o.h,D.h,w);melerQ(o.k,D.k,w);for(let i=0;i<2;i++){for(const k of ['M','C','P','G'])o[k][i].addScaledVector(D[k][i],w);melerQ(o.F[i],D.F[i],w)}}
 }
 const couche9=p=>{const g=p.weapons[p.weapon]?.children[0]?.geometry;return g?.attributes.dye&&g.attributes.position.count>20?g.userData.couche??=couchage9(g):lying[p.weapon]||[.08,.05,.5]}
 const revers9=p=>{const g=p.worn?.ecu?.m.geometry;if(!g)return .11;if(!g.boundingBox)g.computeBoundingBox();return max(.02,g.boundingBox.max.z)+.006}
 const plat9=(x,z,y,h,n)=>{for(const u of [.35,.7,1])if(abs(level(x-sin(h)*n*u,z-cos(h)*n*u)-y)>.05)return false;return true}
 const mainDe=(p,ecu)=>p.hands[ecu?0:p.gaucher?0:1].hand,siens=(p,ecu)=>ecu?p.shield:p.sword,porte9=(p,ecu)=>ecu?p.armed&&(p.ecu??p.armed):p.armed
 function lacherArmes(p,q,cotes){
  const e=etatDe(p);if(e.armes||!p.armed)return;p.pivot9=null;const L=[],h9=q.h+PI,c=cos(h9),s=sin(h9)
  for(const ecu of [0,1]){
   if(!porte9(p,ecu))continue;const o=siens(p,ecu);o.updateWorldMatrix(true,false);const de=V(),qd=Q();o.matrixWorld.decompose(de,qd,v1)
   let x=(ecu?-1:1)*cotes*(p.gaucher&&!ecu?-1:1)*(ecu?1.3:1.08),z=cotes>0?ecu?.6:.72:ecu?-.5:-.2;const v9=autre9(q),cx=(v9.x-q.x)*c-(v9.z-q.z)*s;if(cx*x*cotes<0&&abs(cx)>.7){x=-x;z+=cotes}
   const X=q.x+c*x+s*z,Z=q.z-s*x+c*z,y=level(X,Z),dehors=x>0?-.4:.4
   const [haut,penche]=ecu?[revers9(p),PI/2]:couche9(p);let w9=h9+(ecu?.4:cotes>0?PI-dehors:dehors);if(!ecu)for(let n=0;n<13;n++){const w=w9+(n%2?1:-1)*Math.ceil(n/2)*.5;if(plat9(X,Z,y,w,allonge9[p.weapon]||1.3)){w9=w;break}}
   const a9=V(X,(ecu?max(y,...[0,1,2,3].map(i=>{const Y=level(X+.4*sin(i*PI/2),Z+.4*cos(i*PI/2));return Y-y<.3?Y:y})):y)+haut,Z),qa=Q().setFromEuler(new T.Euler(penche,w9,0,'YXZ'))
   world.add(o);o.position.copy(de);o.quaternion.copy(qd);L.push({o,ecu,de,qd,a:a9,qa,t:0,d:.3+.05*ecu,etat:0})
  }
  e.armes=L.length?L:null;if(e.armes)jetees9.add(p)
 }
 function rendreArme(p,x){const m=mainDe(p,x.ecu);m.add(x.o);x.o.position.set(0,0,x.ecu?-.129:0);x.etat=3}
 const jetees9=new Set()
 function rendreArmes(p){const e=p.emp9;jetees9.delete(p);if(!e?.armes)return;for(const x of e.armes)if(x.etat<3)rendreArme(p,x);e.armes=null}
 function porterArmes(p,d,reprise){
  const e=p.emp9,L=e?.armes;if(!L)return;let reste=0
  for(const x of L){
   if(x.etat===3)continue;reste++;x.t+=d;const o=x.o;o.visible=porte9(p,x.ecu)
   if(x.etat===0){const u=min(1,x.t/x.d),k=1-(1-u)**2;o.position.copy(x.de).lerp(x.a,k);o.position.y=max(level(o.position.x,o.position.z)+.1,mix(x.de.y,x.a.y,u*u)+.3*sin(PI*u));o.quaternion.copy(x.qd).slerp(x.qa,ease(u));if(x.ecu)coucher(p,o.quaternion,o.position);if(u===1){x.etat=1;fight.clink?.(x.ecu?.8:.6,'arme');fumees.poussiere?.(x.a.x,x.a.y-.06,x.a.z,{n:3,taille:.2,force:.3,v:.6})}}
   else if(x.etat===1){o.position.copy(x.a);o.quaternion.copy(x.qa);if(reprise){x.etat=2;x.t=0;x.de.copy(x.a);x.qd.copy(x.qa)}}
   if(x.etat===2){
    const u=min(1,x.t/.2),m=mainDe(p,x.ecu);m.updateWorldMatrix(true,false);m.getWorldPosition(v1);m.getWorldQuaternion(q1);if(x.ecu)v1.add(v2.set(0,0,-.129).applyQuaternion(q1))
    q1.multiply(x.ecu?e.ecu9??=Q():e.lame9??=Q());o.position.copy(x.de).lerp(v1,ease(u));o.position.y+=.22*sin(PI*u);o.quaternion.copy(x.qd).slerp(q1,ease(u));if(x.ecu)coucher(p,o.quaternion,o.position);if(u===1){rendreArme(p,x);o.quaternion.copy(x.ecu?e.ecu9:e.lame9);fight.remue?.('reprise',p)||foley(x.ecu?900:2400,x.ecu?300:900,.09,.13)}
   }
  }
  if(!reste)e.armes=null
 }
 function coucher(p,S,c9){
  const g=p.worn?.ecu?.m.geometry;if(g&&!g.boundingBox)g.computeBoundingBox();const B=g?.boundingBox,r9=B?max(B.max.x,B.max.y,-B.min.y):.52,n=v1.set(0,0,-1).applyQuaternion(S),bord=.03+(n.y<0?-(B?.min.z??-.14)*-n.y:.1*n.y),h=clamp((c9.y-level(c9.x,c9.z)-bord)/r9,0,1),k9=sqrt(1-h*h)
  if(abs(n.y)<k9){v2.set(n.x,0,n.z).normalize().multiplyScalar(h);v2.y=k9*(n.y<-.25?-1:1);S.premultiply(q1.setFromUnitVectors(n,v2.normalize()))}
 }
 function tenirArmes(p,o,e,etat){
  if(etat==='A'){empoigne.tenirA?.(p,o);e.lame9=(e.lame9??Q()).copy(p.sword.quaternion);e.ecu9=(e.ecu9??Q()).copy(p.shield.quaternion);return}
  const c=etat==='F'?e.couche:0,m=p.gaucher?-1:1
  if(etat){const q=q3.copy(o.q).invert();if(c>0){tourne(q2,1.32,.35,-.3*c);p.shield.quaternion.slerp(q.multiply(q2),ease(c))}}
  else{q3.copy(o.q).invert();p.sword.quaternion.premultiply(e.qb).premultiply(q3);p.shield.quaternion.premultiply(e.qb).premultiply(q3)}
  if(etat&&p.armed){const r=etat==='F'?1-c:.6;aimSword(p,p.h+m*mix(-1.3,-.34,r),mix(.02,.4,r),0,undefined,undefined,.06)}
  if(etat){const S=q2.copy(p.shield.parent===world?e.ecu9??p.shield.quaternion:p.shield.quaternion).premultiply(o.q);coucher(p,S,duCorps(v3,o,0,0,-.129).sub(o.b).add(o.M[0]));p.shield.quaternion.copy(q3.copy(o.q).invert().multiply(S))}
  e.lame9=(e.lame9??Q()).copy(p.sword.quaternion);e.ecu9=(e.ecu9??Q()).copy(p.shield.quaternion)
 }
 listeners.push((name,e)=>{
  if(name==='round'||name==='town'){for(const p of new Set([...jetees9,...fighters])){rendreArmes(p);p.plume.scale.set(1,1,1);if(p.emp9)Object.assign(p.emp9,{actif:false,cle:'',w:0,sort:'',apres:false,mort:0})}}
  else if(name==='mend'||name==='cut'||name==='disarm'||name==='shield')rendreArmes(e.p)
  else if(name==='lutte'){e.p.monte.no=empoigne.no=(empoigne.no??-1)+1;lacherArmes(e.p,e.q,1);lacherArmes(e.q,e.q,-1);etatDe(e.q).apres=true}
  else if(name==='act'&&e.k==='grip'&&!wire){const q=other(e.p);if(enLutte(e.p)&&auSol(q)&&peutLutter(e.p,q)&&dist(e.p,q)<lutte.portee){lacherArmes(e.p,q,1);lacherArmes(q,q,-1)}}
  else if(name==='delie'){const s=etatDe(e.p),r=etatDe(e.q);s.sort=e.fuite?'roule':'bond';s.cote=r.cote=e.cote;s.tr=0;r.jet=e.fuite?1:0}
 })
 function plumet(p){
  p.plume.scale.set(1,1,1);const g=p.worn?.cimier?.m;if(!g||!p.plume.visible||!p.head.visible||raide(p))return;const G=g.geometry;if(!G.boundingBox)G.computeBoundingBox();const {min:A,max:B}=G.boundingBox;p.plume.updateWorldMatrix(true,false)
  const E=p.plume.matrixWorld.elements,sol=level(E[12],E[14])+.03,bas=min(E[1]*A.x,E[1]*B.x)*.6+min(E[5]*A.y,E[5]*B.y)*.8+min(E[9]*A.z,E[9]*B.z);if(bas<-.01){const k=clamp((E[13]-sol)/-bas,.12,1);p.plume.scale.set(1,k,k)}
 }
 const base=animate;animate=function(p,d){
  if((p.k==='fall'||p.k==='lutte'||p.k==='grip'||p.k==='agonie')&&!p.emp9?.actif&&enLutte(p)){const s=etatDe(p);lire(p,s.vu);s.lu=abs(s.vu.b.x-p.x)+abs(s.vu.b.z-p.z)<1.2}
  base(p,d);if(!enLutte(p)){if(p.emp9)p.emp9.actif=false;return}
  const L=p.emp9?.armes,lache=L&&(p.k==='lutte'||p.sous||['grip','slam','rush'].includes(p.k)&&auSol(other(p)))
  poser(p,d);const e=p.emp9;if(e&&(p.k==='fall'||p.k==='lutte'||p.k==='agonie'||e.plie)){plumet(p);e.plie=p.k==='fall'||e.actif}
  if(p.monte){const q=autre9(p);if(q.sous===p&&fighters.indexOf(q)<fighters.indexOf(p))poser(q,0,true)}
  if(L){p.shield.visible=p.sword.visible=false;for(const x of L)if(x.etat===3)(x.ecu?p.shield:p.sword).visible=porte9(p,x.ecu);porterArmes(p,d,!lache&&(p.k==='fall'?p.u>.7:e?.sort!=='roule'||e.tr>.3))}
 }
 function poser(p,d,encore){
  const m=p.k==='lutte'&&p.monte||p.k==='fall'&&p.sous?.monte||null,e=p.emp9,q=autre9(p);let etat=''
  if(e?.actif&&abs(e.vu.b.x-p.x)+abs(e.vu.b.z-p.z)>2.6)Object.assign(e,{actif:false,cle:'',sort:'',apres:false,lu:false})
  if(m)etat=p.monte?'L':'S';else if(p.k==='fall')etat='F';else if(p.k==='agonie'&&empoigne.agonie)etat='A';else if(p.k==='grip'&&!wire&&e?.armes&&auSol(q))etat='G';else if(e?.sort==='bond'&&(p.k==='evade'?p.u<.86:!p.k&&e.tr<.36)){etat='B';e.tr+=d}else if(e?.sort==='roule'&&(p.k==='hurt'||!p.k&&e.tr<.62)){etat='R';e.tr+=d}else if(e?.sort)e.sort=''
  if(!etat&&(!e?.actif||e.cle===''&&e.t>=e.dure)){if(e){e.actif=false;e.cle='';e.apres=false}return}
  const s=etatDe(p),o=s.but;s.d9=d;if(etat==='F'&&p.u<(s.u0??1)-.2)s.chute=(s.chute||0)+1;s.u0=p.k==='fall'?p.u:1;if(etat==='F'&&p.u<.1)s.apres=false
  const cle=etat&&etat+(m?m.no:etat==='F'?s.chute||0:etat==='A'?p.agonie?.pose+(p.agonie?.i||0):'')
  if(!s.actif){if(!s.lu)lire(p,s.vu);s.lu=false;s.actif=true;s.cle=null;s.suivi=false}
  if(etat==='L')dessus(p,q,m,o,d);else if(etat==='S')dessous(p,m,o,q);else if(etat==='F')chuter(p,o,s);else if(etat==='G')elancer(p,o);else if(etat==='A')empoigne.agonie(p,o,s,d);else if(etat==='B')bondir(p,o,s);else if(etat==='R')rouler(p,o,s);else{lire(p,o);(s.qb??=Q()).copy(o.q)}
  const enfoui=etat==='A'&&!!p.agonie?.enfoui&&/^(clou36|navet38)$/.test(p.agonie.pose);if(etat&&etat!=='L'&&!enfoui)surSol(p,o)
  if(s.cle!==cle){ecart(s,o);s.t=0;s.cle=cle;s.dure=etat==='L'?empoigne.saut:etat==='S'?.2:etat==='F'?p.u<.1?.11:.24:etat==='B'?.3:etat==='R'?.12:etat==='A'?p.agonie?.passe||.5:empoigne.sortie}
  s.t+=d;const x=clamp(s.t/s.dure),w=s.w=1-ease(x),arc=sin(PI*x);fondre(s,o,w)
  if(etat==='L'&&x<1){
   o.b.y+=.2*arc;for(let i=0;i<2;i++){const tot=(i?1:-1)===m.cote,y=tot?clamp(x*1.28):clamp((x-.2)/.8),k=1-ease(y)-w;o.P[i].addScaledVector(s.off.P[i],k);o.M[i].addScaledVector(s.off.M[i],k*.8);o.P[i].y+=.36*sin(PI*y);o.P[i].addScaledVector(vers(v4,cote9(i),0,0),.1*sin(PI*y))}}
  if(etat==='L'&&w>0)enjamber(p,o,q,clamp(w*8));else if(etat==='G')enjamber(p,o,q,clamp(s.t*9));else if(etat==='B')enjamber(p,o,q,clamp(s.t*7),false)
  if(w>(etat?0:.02)&&!enfoui)surSol(p,o,true)
  if(etat==='L')for(let i=0;i<2;i++){const S=etatDe(q).vu;if(cote9(i)!==m.bras||!m.coup)horsCorps(o.M[i],q,S,.1)}
  if(etat==='S'){const S=etatDe(q);if(S.actif)for(let i=0;i<2;i++){horsBras(o.M[i],q,S.vu,.28);horsCorps(o.M[i],q,S.vu,.12)}}
  rendre9(p,o);s.suivi=true;copier(s.vu,o);if(!encore)tenirArmes(p,o,s,etat);if(m)p.accents.stars.visible=false
 }
 empoigne.touche=p=>etatDe(p).touche
 empoigne.outils={repere,ici,vers,tourne,duCorps,bascule,etatDe,cote9,doux,cloche,pointes}
 const nuage=(x,z,o)=>fumees.poussiere?.(x,level(x,z),z,o),autour=(q,r,n,o)=>{for(let i=0;i<n;i++){const w=i/n*tau+q.h;nuage(q.x+sin(w)*r,q.z+cos(w)*r,{n:1,h:w+PI,ouvert:.7,v:1.3,taille:.34,force:.5,haut:.5,...o})}}
 listeners.push((name,e)=>{
  if(name==='tick')for(const p of fighters){
   const m=p.monte,s=p.emp9;if(m&&!m.assis&&m.t>.25){m.assis=true;const q=autre9(p),moi=p===a||q===a;autour(q,.62,9);if(moi&&typeof jolt==='function')jolt(p.h,.9);if(!fight.remue?.('monte',p)){foley(240,70,.16,moi?.34:.12);if(moi)tone(92,40,.2,'triangle',.2)}if(typeof poings26!=='object'||poings26.couvert(p,'torse')||poings26.couvert(q,'torse')||!poings26.jouer('avant',{x:p.x,z:p.z,gain:.5,vitesse:.86}))fight.clink?.(.7,'plaque')}
   if(s?.actif&&s.sort==='roule'&&p.k==='hurt'&&(s.trace=(s.trace||0)+e.d)>.035){s.trace=0;nuage(p.x,p.z,{n:2,h:p.dir+PI,ouvert:1.8,v:1.4,taille:.4,force:.5,haut:.6})}
   if(s?.sort==='bond'&&p.k==='evade'&&p.u>.72&&!s.pose9){s.pose9=true;autour(p,.3,5,{taille:.26});fight.remue?.('appui',p)||foley(420,90,.12,.2)}else if(!s?.sort&&s)s.pose9=false
  }
  else if(name==='hit'&&e.kind==='lutte'){
   const m=e.q.monte,T9=etatDe(e.q).touche,quoi=m?.tq;v1.set(0,.943,0).applyQuaternion(etatDe(e.p).vu.q).add(etatDe(e.p).vu.b);nuage(v1.x,v1.z,{n:4,v:1.5,taille:.3,force:.45,rayon:.5})
   if(!e.spot?.nu&&!e.spot?.peau){fumees.etincelles?.(T9.x,T9.y,T9.z,e.h,{n:quoi==='tete'?22:12,v:quoi==='tete'?5.4:4.2});fumees.eclair?.(T9.x,T9.y,T9.z,quoi==='tete'?.8:.5,.15)}
   if(fight.remue?.('muet',e.p||a));else if(e.spot?.peau)tone(70,38,.22,'triangle',.2);else if(quoi==='tete'){tone(612,584,.5,'sine',.1);tone(1417,1386,.36,'sine',.05);tone(70,38,.22,'triangle',.2)}else if(quoi==='coude')fight.clink?.(.9,'plaque');else foley(3000,900,.07,.12)
   if((e.p===a||e.q===a)&&typeof jolt==='function')jolt(e.h,quoi==='tete'?.9:.35)
  }
  else if(name==='bare'&&e.z==='tete'&&e.p.sous){const o=[...heap].reverse().find(x=>x.owner===e.p&&x.kind==='plaque');if(o){const h=e.p.h;o.g.position.add(v1.set(sin(h)*.4,.34,cos(h)*.4));o.v.set(sin(h)*3.4+cos(h)*1.1*(e.p.sous.monte?.bras||1),3.3,cos(h)*3.4-sin(h)*1.1*(e.p.sous.monte?.bras||1))}}
 })
}
//@@ ouvrage.js
'use strict'
const darkwood=0x6a4027,midwood=0x8a5a34,palewood=0xb07a45,parchment=0xf3e2bd
const livery=()=>{if(typeof etoffe19!=='undefined'&&etoffe19)return {...etoffe19,art:blasons[book.worn]||blasons.croix};const c=wares.cape.items[purse.worn.cape];return {main:c.main,two:c.second??c.hem,hem:c.hem,art:blasons[book.worn]||blasons.croix}}
const emblem=(M,x,y,z,s,o)=>{if(!R.software&&armorial12.tailler(M,o.art.art,(u,v,h)=>[x-u*s*.5,y-v*s*.5,z-h],{finesse:s>.3?64:44}))return;const A=o.art.art,n=A.length,q=s/n;for(let j=0;j<n;j++)for(let i=0;i<n;){if(A[j][i]!=='#'){i++;continue}let k=i;while(A[j][k]==='#')k++;M.box(x-((i+k-1)/2-(n-1)/2)*q,y-(j-(n-1)/2)*q,z,(k-i)*q,q,.02,o.art.color,9);i=k}}
const taper5=(M,x,y,z,h=.16)=>{M.cyl(x,y+h/2,z,.028,.026,h,0xfff4dc,0,7);M.ball(x,y+h+.035,z,.017,.042,.017,0xffa94a,0,6,{glow:-1.5})}
const legs4=(M,x,z,h,w=.08,c=darkwood)=>{for(const s of [-1,1])for(const q of [-1,1])M.box(s*x,h/2,q*z,w,h,w,c,3)}
const ring3=(M,x,y,z,r,t2,c,layer=0,n=18,o={})=>M.lathe(x,y,z,[[r-t2,0],[r,-t2],[r+t2,0],[r,t2],[r-t2,0]],c,layer,n,o)
const ouvrages={
 cathedre:['Cathèdre sculptée',130,[.86,.8],'assise','',M=>{const o=livery();for(const s of [-1,1]){M.box(s*.36,.36,-.3,.09,.72,.09,darkwood,3);M.box(s*.36,.98,.3,.1,1.96,.1,darkwood,3);M.box(s*.36,.75,-.02,.1,.07,.7,palewood,3);M.ball(s*.36,.79,-.36,.065,.055,.065,palewood,3,9);M.box(s*.36,.56,0,.05,.3,.52,midwood,11);M.ball(s*.36,2.02,.3,.07,.09,.07,brass,0,9)}
  M.box(0,.24,0,.66,.34,.56,midwood,11);M.box(0,.43,-.02,.74,.07,.66,palewood,11);M.box(0,.52,-.03,.6,.11,.54,o.main,9,{soft:.32});M.box(0,1.16,.32,.64,1.26,.06,midwood,11);M.box(0,1.2,.27,.52,.94,.05,o.main,9);emblem(M,0,1.32,.235,.36,o);M.lathe(0,1.78,.31,[[0,-.05],[.33,-.05],[.33,.05],[0,.05]],darkwood,3,14,{rx:PI/2,arc:PI,from:-PI/2});ring3(M,0,1.78,.27,.2,.028,brass,0,14,{rx:PI/2})}],
 curule:['Fauteuil curule',65,[.84,.66],'assise','',M=>{const o=livery();for(const q of [-.25,.25])for(const s of [-1,1])M.strand([[-s*.36,.03,q],[-s*.24,.16,q],[0,.32,q],[s*.26,.47,q],[s*.36,.74,q]],()=>.037,darkwood,3,7);for(const s of [-1,1]){M.box(s*.36,.77,0,.09,.055,.66,palewood,3);M.ball(s*.36,.79,-.33,.055,.05,.05,brass,0,8);M.box(s*.36,.97,.27,.06,.42,.06,darkwood,3);M.ball(s*.36,1.2,.27,.05,.05,.05,brass,0,8)}M.ball(0,.32,-.27,.06,.06,.04,brass,0,9);M.box(0,.5,0,.62,.07,.56,o.main,9,{soft:.3});M.box(0,.44,-.27,.62,.12,.02,o.two,9);M.box(0,.98,.27,.68,.3,.04,o.main,9);for(let i=0;i<7;i++)M.box(-.27+i*.09,.8,.27,.03,.08,.02,o.two,9)}],
 banc:['Banc à dossier',95,[1.72,.66],'assise','',M=>{const o=livery();M.box(0,.22,0,1.56,.4,.54,midwood,11);M.box(0,.44,-.02,1.68,.07,.64,palewood,11);for(const s of [-1,1]){M.box(s*.8,.58,0,.09,1.16,.6,darkwood,3);M.ball(s*.8,1.2,-.22,.06,.05,.09,palewood,3,9)}M.box(0,.92,.29,1.6,.96,.07,darkwood,11);for(let i=0;i<4;i++){M.box(-.57+i*.38,.98,.245,.3,.62,.03,midwood,11);M.box(-.57+i*.38,.98,.225,.07,.07,.02,brass,0,{rz:PI/4})}M.box(0,1.42,.28,1.72,.08,.14,palewood,3);for(const [x,c,r] of [[-.42,o.main,.12],[.0,o.two,-.1],[.44,o.main,.06]])M.box(x,.66,.13,.36,.34,.13,c,9,{rx:.22,rz:r,soft:.33})}],
 trone:['Trône du champion',420,[1.24,1.16],'assise','',M=>{const o=livery(),r=0xa8262a;M.box(0,.08,0,1.2,.16,1.12,0xd9c3a2,10);M.box(0,.2,.06,1.06,.1,.92,0xcdb594,10);for(const s of [-1,1]){M.box(s*.42,.62,-.26,.13,.8,.13,gold,4);M.box(s*.42,1.28,.36,.14,2.1,.14,gold,4);M.box(s*.42,.98,.04,.15,.09,.76,gold,4);M.ball(s*.42,1.06,-.34,.1,.1,.1,gold,4,10);M.lathe(s*.42,2.33,.36,[[.09,0],[.05,.08],[.11,.2],[0,.36]],gold,4,9);M.box(s*.42,.68,.04,.07,.5,.6,0x7a1c22,9)}
  M.box(0,.5,.02,.78,.5,.72,0x7a1c22,9);M.box(0,.8,-.02,.74,.15,.68,r,9,{soft:.33});M.box(0,1.46,.4,.76,1.5,.1,gold,4);M.box(0,1.46,.33,.62,1.34,.07,r,9);for(let i=0;i<3;i++)for(let j=0;j<4;j++)M.ball(-.18+i*.18+(j%2?.09:0)*(i<2?1:0),1.1+j*.26,.285,.024,.024,.02,gold,4,6);for(let i=-2;i<=2;i++)M.lathe(i*.16,2.2,.38,[[.07,0],[.04,.1+.05*(2-abs(i))],[0,.26+.09*(2-abs(i))]],gold,4,7);M.ball(0,2.32,.3,.07,.07,.05,0x2f7ad0,4,10)}],
 repas:['Table ronde et son repas',85,[1.46,1.46],'table','',M=>{M.cyl(0,.74,0,.72,.72,.08,palewood,11,22);ring3(M,0,.74,0,.72,.028,darkwood,3,22);M.lathe(0,0,0,[[.34,0],[.3,.07],[.11,.16],[.09,.6],[.24,.7]],darkwood,3,10);M.cyl(0,.79,0,.4,.4,.012,0xf6ead0,9,18);M.lathe(0,.79,0,[[.02,.01],[.24,.02],[.27,.05]],0xc8ccd4,4,16);M.ball(0,.9,0,.17,.12,.13,0xb8662a,0,12);for(const s of [-1,1]){M.ball(s*.13,.89,-.07,.05,.045,.09,0xc87632,0,9);M.strand([[s*.13,.9,-.12],[s*.15,.93,-.2]],()=>.016,0xf6ead0,0,5)}for(let i=0;i<4;i++){const h=i*PI/2+.4,x=.52*sin(h),z=.52*cos(h);M.lathe(x,.785,z,[[.02,0],[.1,.008],[.12,.02]],0xb98350,3,12);if(i%2)M.lathe(x+.12,.785,z-.08,[[.05,0],[.03,.05],[.055,.13],[.05,.13]],brass,4,9);else{M.ball(x,.82,z,.075,.045,.05,0xd99a4e,0,9);M.box(x,.86,z,.05,.01,.012,0xf0c886)}}M.lathe(.33,.785,.2,[[.07,0],[.1,.1],[.05,.22],[.065,.27]],0x4f7f9a,0,11);for(let i=0;i<6;i++)M.ball(-.34+.06*sin(i*1.4),.81+(i>3?.05:0),.22+.06*cos(i*1.4),.042,.042,.042,i%2?0xc83a34:0xe0a83a,0,7);taper5(M,-.1,.79,-.34)}],
 echecs:['Table d\u2019échecs',90,[.86,.86],'table','',M=>{legs4(M,.32,.32,.66,.09);M.box(0,.62,0,.7,.1,.7,midwood,11);M.box(0,.7,0,.84,.06,.84,darkwood,11);M.box(0,.735,0,.68,.02,.68,0xf0dcae,3);for(let i=0;i<64;i++)if((i+(i>>3))%2)M.box(-.28+(i%8)*.08,.747,-.28+(i>>3)*.08,.08,.008,.08,0x4a2c1c,3);const pion=(x,z,c)=>M.lathe(x,.75,z,[[.025,0],[.012,.03],[.019,.05],[0,.07]],c,0,6),haut=(x,z,c,k)=>{M.lathe(x,.75,z,[[.029,0],[.016,.03],[.014,.07],[.026,.085+.008*k],[0,.1+.012*k]],c,0,7);if(k===4)M.box(x,.86,z,.03,.01,.008,brass)};
  const rank=[1,1.6,2.2,3.4,4,2.2,1.6,1];for(let i=0;i<8;i++){const x=-.28+i*.08;haut(x,.28,0x2a2430,rank[i]);haut(x,-.28,0xf6ead0,rank[i]);if(i!==4)pion(x,.2,0x2a2430);if(i!==3)pion(x,-.2,0xf6ead0)}pion(.04,.04,0x2a2430);pion(-.04,-.04,0xf6ead0)}],
 buffet:['Buffet garni',140,[1.5,.52],'range','',M=>{M.box(0,.44,0,1.46,.88,.48,midwood,11);M.box(0,.91,-.01,1.54,.06,.54,palewood,3);for(const s of [-1,1]){M.box(s*.36,.46,-.25,.62,.66,.04,darkwood,11);M.box(s*.36,.46,-.28,.4,.42,.02,midwood,3);M.ball(s*.1,.5,-.29,.03,.03,.03,brass,0,7);M.box(s*.71,1.42,.12,.07,1.0,.24,darkwood,3)}M.box(0,1.42,.23,1.44,1.0,.04,darkwood,11);for(const y of [1.28,1.68])M.box(0,y,.11,1.44,.05,.26,palewood,3);M.box(0,1.95,.1,1.6,.08,.34,palewood,3);for(let i=0;i<5;i++)M.cyl(-.54+i*.27,1.42,.17,.11,.11,.02,[0xd8dde6,0x7fb0c8,0xe8d9b4][i%3],4,14,{rx:PI/2-.12});for(let i=0;i<4;i++)M.lathe(-.46+i*.3,1.705,.1,[[.05,0],[.075,.08],[.05,.16],[.03,.2]],[0x4f8f6a,0x8a3a4a,0x3f6f9a,0xc89a4a][i],0,9);M.lathe(.44,.94,-.02,[[.09,0],[.13,.12],[.07,.28],[.085,.33]],0xb9603c,0,12);M.ball(-.4,1.0,-.04,.2,.09,.11,0xc98a44,0,11);for(let i=0;i<3;i++)M.box(-.48+i*.08,1.085,-.04,.02,.012,.12,0xf0c886);M.lathe(.02,.94,-.05,[[.03,0],[.18,.03],[.2,.07]],0xb98350,3,13);for(let i=0;i<5;i++)M.ball(.02+.09*sin(i*1.26),1.02,-.05+.09*cos(i*1.26),.05,.05,.05,[0xc83a34,0x7fae3a,0xe0a83a][i%3],0,7)}],
 ratelier:['Râtelier d\u2019armes',150,[1.5,.5],'range','',M=>ratelier29(M)],
 cuvier:['Bain de bois',160,[1.5,1.2],'decor','',M=>{M.lathe(0,0,0,[[.46,0],[.56,.62],[.5,.63],[.44,.12]],palewood,11,22,{sx:1.28});for(const y of [.14,.48])M.lathe(0,y,0,[[.478+y*.16,-.03],[.5+y*.16,0],[.478+y*.16,.03]],iron,4,22,{sx:1.28});M.disc(0,.52,0,.53,0x5fb6cf,0,22,1,{sx:1.26});const r=dice(5);for(let i=0;i<16;i++){const h=r(tau),q=.2+r(.26);M.ball(q*sin(h)*1.26,.53,q*cos(h),r(.05,.1),r(.04,.07),r(.05,.1),0xf4fbff,0,7)}M.box(-.52,.5,-.3,.34,.34,.03,0xf6ead0,9,{ry:-.75});M.box(-.52,.36,-.3,.34,.04,.035,livery().main,9,{ry:-.75});M.at(.56,0,.44,0,()=>{M.cyl(0,.18,0,.13,.15,.3,palewood,11,12);ring3(M,0,.26,0,.145,.012,iron,4,12);M.lathe(0,.33,0,[[.12,-.02],[.16,.0]],iron,0,12)});M.ball(.24,.56,-.1,.06,.045,.09,0xffc83c,0,9);M.ball(.24,.62,-.15,.036,.036,.036,0xffc83c,0,8);M.box(.24,.615,-.195,.02,.012,.03,0xff8a3d)}],
 rouet:['Rouet',70,[.62,1.1],'decor','',M=>{M.box(0,.42,.05,.16,.06,1.0,palewood,3,{rx:-.12});for(const [x,z,rx,rz] of [[.12,-.34,-.2,.16],[-.12,-.34,-.2,-.16],[0,.46,.2,0]])M.cyl(x*1.3,.2,z,.025,.03,.42,darkwood,3,7,{rx,rz});for(const s of [-1,1])M.box(s*.07,.66,.22,.04,.5,.05,darkwood,3);ring3(M,0,.86,.22,.38,.03,midwood,3,24,{rz:PI/2});for(let i=0;i<8;i++)M.cyl(0,.86,.22,.012,.012,.74,palewood,3,5,{rx:i*PI/8});M.cyl(0,.86,.22,.045,.045,.2,darkwood,3,9,{rz:PI/2});M.cyl(0,.92,-.34,.022,.022,.86,darkwood,3,7);M.ball(0,1.32,-.34,.12,.18,.12,0xf6ead0,9,11,{bump:.1});M.box(0,1.28,-.34,.26,.03,.26,livery().main,9,{ry:.6});M.box(0,.62,-.3,.2,.03,.04,palewood,3)}],
 metier:['Métier à tisser',145,[1.4,.8],'decor','',M=>{const o=livery();for(const s of [-1,1]){M.box(s*.62,.85,.3,.09,1.7,.09,darkwood,3);M.box(s*.62,.45,-.3,.09,.9,.09,darkwood,3);M.box(s*.62,.86,0,.07,.07,.7,palewood,3);M.box(s*.62,.12,0,.07,.07,.7,palewood,3)}M.box(0,1.66,.3,1.36,.1,.1,palewood,3);M.cyl(0,.86,-.3,.06,.06,1.2,palewood,3,9,{rz:PI/2});for(let i=0;i<26;i++)M.strand([[-.5+i*.04,1.6,.3],[-.5+i*.04,.9,-.28]],()=>.004,0xf6ead0,0,3);for(let i=0;i<7;i++)M.box(0,.93+i*.055,-.255+i*.044,1.04,.062,.012,[o.main,o.main,o.two,o.main,o.hem,o.two,o.main][i],9,{rx:.68});M.box(0,1.34,.075,1.14,.07,.05,darkwood,3);M.box(.2,1.02,-.2,.24,.04,.06,palewood,3);for(const [x,c] of [[-.3,o.main],[0,o.two],[.3,0xf6ead0]])M.ball(x,.24,-.05,.1,.1,.1,c,9,9);M.box(0,.13,-.05,.9,.04,.3,midwood,11);M.box(0,.7,-.31,1.04,.3,.012,o.main,9)}],
 candelabre:['Candélabre',60,[.62,.62],'decor','',M=>{for(let i=0;i<3;i++){const h=i*tau/3;M.strand([[0,.22,0],[.14*sin(h),.14,.14*cos(h)],[.25*sin(h),.02,.25*cos(h)]],()=>.022,iron,0,6);M.ball(.26*sin(h),.03,.26*cos(h),.03,.03,.03,iron,0,6)}M.cyl(0,.82,0,.022,.022,1.3,iron,0,8);for(const y of [.55,1.05])M.ball(0,y,0,.05,.045,.05,brass,4,9);for(let i=0;i<4;i++){const h=i*PI/2;M.strand([[0,1.2,0],[.14*sin(h),1.14,.14*cos(h)],[.26*sin(h),1.24,.26*cos(h)],[.26*sin(h),1.34,.26*cos(h)]],()=>.017,iron,0,6);M.lathe(.26*sin(h),1.34,.26*cos(h),[[.02,0],[.06,.02],[.065,.035]],brass,4,9);taper5(M,.26*sin(h),1.36,.26*cos(h),.14)}M.lathe(0,1.46,0,[[.02,0],[.07,.02],[.075,.04]],brass,4,9);taper5(M,0,1.49,0,.2)}],
 brasero:['Brasero',55,[.72,.72],'decor','',M=>{for(let i=0;i<3;i++){const h=i*tau/3+.5;M.strand([[.3*sin(h),0,.3*cos(h)],[.2*sin(h),.3,.2*cos(h)],[.28*sin(h),.56,.28*cos(h)]],()=>.028,iron,0,6)}M.lathe(0,.42,0,[[.1,0],[.27,.1],[.31,.26],[.28,.26],[.22,.12]],iron,4,16);ring3(M,0,.68,0,.31,.024,brass,4,16);const r=dice(8);for(let i=0;i<14;i++){const h=r(tau),q=r(.2);M.ball(q*sin(h),.62+r(.05),q*cos(h),r(.05,.08),.05,r(.05,.08),i%3?0xff7a2a:0x3a2420,2,6,{glow:i%3?-.9:0})}for(const [R0,h,c,x] of [[.13,.4,0xff7a1f,0],[.09,.3,0xffb43a,.05],[.05,.2,0xfff0b0,-.04]])M.lathe(x,.66,x,[[R0*.6,0],[R0,h*.22],[R0*.6,h*.6],[0,h]],c,0,7,{glow:-1.4})}],
 paravent:['Paravent brodé',85,[1.62,.4],'decor','',M=>{const o=livery();[-1,0,1].forEach((k,i)=>M.at(k*.52,0,k?0:.06,k*.42+(k?0:0),()=>{for(const s of [-1,1])M.box(s*.25,.86,0,.05,1.72,.05,darkwood,3);for(const y of [.12,1.66])M.box(0,y,0,.5,.06,.05,palewood,3);M.box(0,.89,0,.46,1.46,.02,parchment,9);for(const q of [-1,1]){const z=q*.02;M.strand([[-.12,.2,z],[-.02,.6,z],[-.1,1.0,z],[.04,1.4,z]],u=>.016-.008*u,0x7a5236,0,5);for(let j=0;j<7;j++){const y=.45+j*.15,s=j%2?1:-1;M.ball(-.05+s*.11,y,z*1.1,.055,.035,.008,0x5f8f3f,0,7,{rz:s*.5});M.ball(-.05+s*.15,y+.06,z*1.3,.03,.03,.01,j%3?o.main:o.two,0,6)}}}))}],
 cage:['Cage à oiseaux',75,[.6,.6],'decor','',M=>{M.lathe(0,0,0,[[.24,0],[.2,.04],[.04,.12],[.03,.9],[.1,.96]],darkwood,3,11);M.cyl(0,.99,0,.27,.27,.05,palewood,3,16);for(let i=0;i<14;i++){const h=i*tau/14;M.strand([[.25*sin(h),1.0,.25*cos(h)],[.25*sin(h),1.36,.25*cos(h)],[.17*sin(h),1.52,.17*cos(h)],[0,1.6,0]],()=>.007,brass,0,4)}ring3(M,0,1.3,0,.25,.01,brass,0,18);ring3(M,0,1.67,0,.05,.012,brass,0,10,{rx:PI/2});M.cyl(0,1.16,0,.01,.01,.46,darkwood,3,5,{rz:PI/2});M.ball(.03,1.25,0,.06,.07,.09,0x3f9ad0,0,9);M.ball(.03,1.32,-.06,.045,.045,.045,0x3f9ad0,0,9);M.lathe(.03,1.315,-.1,[[.018,0],[0,.04]],0xffb03a,0,5,{rx:-PI/2});M.box(.03,1.22,.12,.04,.012,.12,0x2a6fa0,0,{rx:.5});M.ball(.03,1.24,-.055,.045,.045,.03,0xffe08a,0,7);for(const s of [-1,1])M.ball(.03+s*.03,1.335,-.09,.008,.008,.006,ink,0,5)}],
 vase:['Grand vase fleuri',45,[.6,.6],'decor','',M=>{M.lathe(0,0,0,[[.15,0],[.25,.2],[.24,.42],[.12,.58],[.17,.66],[.14,.66]],0x3f6f9a,4,16);ring3(M,0,.3,0,.25,.014,gold,4,16);ring3(M,0,.58,0,.125,.014,gold,4,14);const r=dice(17);for(let i=0;i<15;i++){const h=i*2.4,q=.08+.018*i,y=.95+r(.34),x=q*1.25*sin(h),z=q*1.25*cos(h);M.strand([[.03*sin(h),.6,.03*cos(h)],[x*.6,.8,z*.6],[x,y,z]],()=>.009,0x4f7f38,0,4);M.ball(x*.7,.82,z*.7,.07,.025,.035,0x5f9a45,0,6,{ry:h});const c=[0xe8404a,0xffc83c,0xf6f0ff,0x9a6fd0,0xff9ab0][i%5];for(let k=0;k<5;k++){const e=k*tau/5;M.ball(x+.045*sin(e),y,z+.045*cos(e),.034,.02,.034,c,0,6)}M.ball(x,y+.012,z,.024,.02,.024,0xffe08a,0,6)}}],
 lutrin:['Lutrin et grimoire',80,[.66,.6],'decor','',M=>{M.box(0,.04,0,.5,.08,.46,darkwood,3);M.lathe(0,.06,0,[[.16,0],[.06,.08],[.045,.5],[.08,.62],[.05,.7],[.06,.98]],midwood,3,10);M.at(0,1.12,0,0,()=>{M.box(0,0,0,.62,.04,.46,darkwood,11);M.box(0,-.0,-.24,.62,.09,.03,palewood,3);for(const s of [-1,1]){M.box(s*.14,.05,0,.27,.06,.38,0xf6ead0,0,{rz:s*-.09});M.box(s*.145,.02,0,.29,.02,.41,0x7a1c22,9,{rz:s*-.06});for(let i=0;i<6;i++)M.box(s*.145,.088-.0,-.13+i*.05,.18-(i%3)*.03,.006,.012,0x5a4a44,0,{rz:s*-.09})}M.box(-.06,.1,-.13,.07,.008,.06,0xc52323,0);M.box(.0,.07,-.2,.025,.01,.3,0xc52323,9)},{rx:-.5});taper5(M,.27,1.28,.2,.12);M.box(.27,1.25,.2,.1,.03,.1,brass,4)}],
 luth:['Luth sur son pied',70,[.6,.5],'decor','',M=>{for(const s of [-1,1])M.strand([[s*.24,0,-.14],[s*.1,.3,.02],[s*.12,.42,-.08]],()=>.02,darkwood,3,6);M.strand([[0,0,.22],[0,.4,.1],[0,.7,.08]],()=>.02,darkwood,3,6);M.at(0,.62,-.04,0,()=>{M.ball(0,0,.05,.24,.31,.16,0xb9762f,11,16);M.ball(0,0,-.005,.235,.305,.05,0xe9c98a,3,16);M.cyl(0,.03,-.055,.065,.065,.012,0x4a2c1c,0,14,{rx:PI/2});M.box(0,.45,0,.075,.44,.05,darkwood,3);M.box(0,.7,.06,.08,.16,.04,darkwood,3,{rx:.9});for(let i=0;i<5;i++)M.box(-.024+i*.012,.26,-.062,.003,.82,.003,0xfff4dc);M.box(0,-.16,-.06,.16,.025,.02,darkwood,3);for(let i=0;i<4;i++)M.box((i%2?1:-1)*.055,.7+.02*i,.06+.02*i,.05,.012,.012,brass)},{rx:.2})}],
 horloge:['Horloge à poids',190,[.72,.5],'decor','',M=>{M.box(0,.12,0,.66,.24,.46,darkwood,11);M.box(0,.86,0,.5,1.3,.36,midwood,11);M.box(0,.84,-.185,.32,.94,.02,0x2a1c18,0);M.box(0,1.74,0,.64,.56,.44,darkwood,11);M.box(0,2.05,0,.72,.07,.5,palewood,3);for(const s of [-1,1])M.lathe(s*.3,2.08,-.16,[[.05,0],[.03,.05],[.05,.1],[0,.2]],brass,4,8);M.lathe(0,2.08,0,[[.16,0],[.1,.1],[.04,.2],[0,.36]],brass,4,10);M.cyl(0,1.74,-.23,.23,.23,.03,parchment,0,22,{rx:PI/2});ring3(M,0,1.74,-.24,.23,.022,brass,4,22,{rx:PI/2});for(let i=0;i<12;i++){const h=i*PI/6;M.box(-.185*sin(h),1.74+.185*cos(h),-.25,.018,.045,.01,ink,0,{rz:h})}M.box(-.04,1.79,-.255,.022,.13,.01,ink,0,{rz:.7});M.box(.06,1.76,-.26,.016,.17,.01,ink,0,{rz:-1.2});M.ball(0,1.74,-.26,.02,.02,.012,brass,4,7);M.box(0,.98,-.2,.012,.5,.01,brass);M.cyl(0,.7,-.205,.09,.09,.02,brass,4,16,{rx:PI/2});for(const s of [-1,1]){M.box(s*.1,1.12,-.198,.006,.4,.006,iron);M.cyl(s*.1,.88-.1*s,-.2,.035,.035,.16,steel,4,9)}}],
 jardiniere:['Jardinière d\u2019herbes',40,[1.16,.44],'decor','',M=>{M.box(0,.2,0,1.1,.32,.38,midwood,11);for(const s of [-1,1]){M.box(s*.52,.2,0,.07,.4,.42,darkwood,3);M.box(s*.52,.02,0,.08,.05,.44,darkwood,3)}M.box(0,.36,0,1.0,.03,.3,0x4a3020,12);const r=dice(23);for(let i=0;i<22;i++){const x=-.45+i*.043,z=r(-.1,.1),h=r(.14,.34),c=[0x5f9a45,0x7dab49,0x4f7f38,0x8fae5a][i%4];M.strand([[x,.36,z],[x+r(-.04,.04),.36+h*.6,z+r(-.05,.05)],[x+r(-.07,.07),.36+h,z+r(-.07,.07)]],u=>.022*(1-.8*u),c,0,5,{flat:2.2});if(i%3===0)M.ball(x+.01,.38+h,z,.03,.045,.03,[0x9a6fd0,0xffe08a,0xf6f0ff][i%9/3|0],0,6)}}],
 niche:['Niche du compagnon',65,[.94,.98],'decor','',M=>{const o=livery();M.box(0,.3,.02,.8,.6,.84,midwood,11);for(const s of [-1,1])M.box(s*.25,.72,.0,.68,.06,1.0,o.main,11,{rz:s*-.72});M.box(0,.95,0,.1,.07,1.02,darkwood,3);for(const q of [-1,1])M.sheet([[-.4,.58,q*.43+.02],[.4,.58,q*.43+.02],[0,.94,q*.43+.02]].map(p=>p),midwood,11);M.cyl(0,.32,-.405,.2,.2,.02,0x1c1418,0,16,{rx:PI/2});M.box(0,.16,-.405,.4,.32,.02,0x1c1418,0);ring3(M,0,.32,-.415,.21,.022,palewood,3,16,{rx:PI/2,arc:PI,from:-PI/2});for(const s of [-1,1])M.box(s*.21,.16,-.415,.045,.32,.03,palewood,3);M.ball(0,.03,-.3,.22,.04,.14,o.two,9,10);M.box(0,.68,-.43,.26,.1,.02,palewood,3);M.strand([[-.06,.68,-.445],[.06,.68,-.445]],()=>.012,0xf6ead0,0,5);for(const s of [-1,1])for(const q of [-1,1])M.ball(s*.065,.68+q*.014,-.445,.014,.014,.012,0xf6ead0,0,6);M.lathe(.3,0,-.42,[[.1,0],[.12,.05],[.1,.05],[.08,.02]],steel,4,12)}],
 tresor:['Coffre au trésor',220,[1.1,.8],'range','',M=>{M.box(0,.25,0,1.0,.46,.62,midwood,11);for(const s of [-.36,.36]){M.box(s,.26,-.315,.08,.5,.02,brass,4);M.box(s,.26,.315,.08,.5,.02,brass,4)}M.box(0,.5,0,1.06,.05,.68,brass,4);M.box(0,.42,-.33,.14,.16,.03,brass,4); M.at(0,.530,.335,0,()=>{const B={rz:PI/2,arc:PI,from:0,sx:.42};M.lathe(0,0,-.31,[[.31,-.51],[.31,.51]],darkwood,11,14,B);M.lathe(0,0,-.31,[[0,-.51],[.31,-.51]],darkwood,11,14,B);M.lathe(0,0,-.31,[[.31,.51],[0,.51]],darkwood,11,14,B);M.box(0,-.008,-.31,1.02,.022,.62,midwood,11);M.box(0,-.021,-.31,.86,.012,.46,0x8e2430,9);for(const s of [-.36,.36]){M.lathe(s,0,-.31,[[.318,-.04],[.318,.04]],brass,4,14,{...B,sx:.44});M.box(s,-.004,-.624,.08,.036,.018,brass,4)}M.box(0,-.026,-.626,.13,.080,.018,brass,4)},{rx:1.31});for(const s of [-1,1]){M.cyl(s*.36,.532,.338,.018,.018,.10,brass,4,8,{rz:PI/2});M.strand([[s*.485,.525,-.06],[s*.480,.63,.035],[s*.478,.76,.125],[s*.476,.915,.205]],()=>.008,brass,4,5)}M.ball(0,.46,0,.47,.17,.28,0xe0a020,4,16,{bump:.08});const r=dice(31);for(let i=0;i<46;i++){const x=r(-.42,.42),z=r(-.24,.24),y=.5+.15*sqrt(max(0,1-(x/.47)**2-(z/.28)**2));M.cyl(x,y,z,.036,.036,.012,i%5?gold:0xffb52e,4,8,{rx:r(-.7,.7),rz:r(-.7,.7)})}for(const [x,z,c] of [[-.2,-.1,0xe8404a],[.12,.02,0x3f9ad0],[.28,-.12,0x4fc07a]])M.ball(x,.64-.2*abs(x),z,.045,.04,.045,c,4,6);M.lathe(-.05,.6,.05,[[.03,0],[.015,.05],[.06,.1],[.065,.17],[.05,.17]],gold,4,10);for(const [x,z] of [[.62,-.2],[.56,-.4],[-.58,-.3]])M.cyl(x,.01,z,.04,.04,.014,gold,4,8)}],
 arene:['Maquette de l\u2019arène',110,[1.0,1.0],'decor','',M=>{legs4(M,.38,.38,.7,.08);M.box(0,.7,0,.96,.06,.96,palewood,11);M.cyl(0,.75,0,.44,.44,.04,0xcdb594,2,22);M.cyl(0,.775,0,.37,.37,.012,0xe0b45a,12,22);for(let i=0;i<16;i++){const h=i*tau/16;M.box(.42*sin(h),.83,.42*cos(h),.13,.12,.05,i%4?0xd9c3a2:0xc52323,2,{ry:h})}for(let i=0;i<4;i++){const h=i*PI/2+PI/4;M.box(.22*sin(h),.8,.22*cos(h),.12,.05,.12,0xb98350,11,{ry:h});M.cyl(.47*sin(h),.92,.47*cos(h),.01,.01,.36,darkwood,3,5);M.sheet([[.47*sin(h),1.09,.47*cos(h)],[.47*sin(h)+.11,1.05,.47*cos(h)],[.47*sin(h),1.01,.47*cos(h)]],i%2?0x1f4d9c:0xc52323,9)}for(const [s,c,p] of [[-1,0x8ca3c4,0x285ce1],[1,0x9a8f98,0xff5a38]]){M.ball(s*.055,.82,0,.03,.035,.028,c,4,8);M.ball(s*.055,.87,0,.033,.033,.033,c,4,8);M.ball(s*.055+s*.012,.91,0,.012,.026,.02,p,0,6);M.box(s*.02,.835,-.03,.05,.008,.008,steel,4,{rz:s*.5})}}],
 grande_table:['Grande table de chêne',55,[1.8,.9],'table','',M=>{M.box(0,.74,0,1.8,.09,.9,palewood,11);for(const s of [-1,1]){M.box(s*.68,.37,0,.13,.66,.12,darkwood,3);M.box(s*.68,.05,0,.16,.1,.76,darkwood,3);M.box(s*.68,.66,0,.15,.09,.74,darkwood,3);M.box(s*.8,.32,0,.16,.06,.05,palewood,3)}M.box(0,.32,0,1.5,.1,.06,midwood,3)}],
 petite_table:['Sellette',25,[.62,.62],'table','',M=>{M.cyl(0,.68,0,.3,.3,.05,palewood,11,18);ring3(M,0,.68,0,.3,.016,darkwood,3,18);for(let i=0;i<3;i++){const h=i*tau/3;M.strand([[.06*sin(h),.65,.06*cos(h)],[.13*sin(h),.34,.13*cos(h)],[.24*sin(h),0,.24*cos(h)]],()=>.026,darkwood,3,6)}M.lathe(0,.3,0,[[.13,-.015],[.15,0],[.13,.015]],brass,4,12)}],
 pichet:['Pichet et gobelets',12,[.42,.3],'decor','petit',M=>{M.lathe(-.08,0,0,[[.07,0],[.105,.09],[.055,.2],[.07,.25],[.055,.25]],0xb9603c,0,12);ring3(M,-.185,.14,0,.055,.012,0xb9603c,0,9,{rx:PI/2});for(const [x,z] of [[.1,-.07],[.13,.07]]){M.lathe(x,0,z,[[.035,0],[.042,.1],[.034,.1]],0xb98350,3,9);M.disc(x,.085,z,.034,0x7a2430,0,9)}}],
 fruits:['Corbeille de fruits',14,[.42,.42],'decor','petit',M=>{M.lathe(0,0,0,[[.1,0],[.19,.09],[.2,.11],[.16,.1]],0xb98a4c,9,14);[[0xc83a34,0,.0],[0xe0a83a,.09,.05],[0x7fae3a,-.09,.04],[0xc83a34,.02,-.1],[0xe8902e,-.04,.1]].forEach(([c,x,z],i)=>M.ball(x,.12+(i?0:.05),z,.055,.052,.055,c,0,8));M.strand([[0,.21,0],[.02,.25,0]],()=>.006,0x5a3626,0,4)}],
 sablier:['Sablier',22,[.24,.24],'decor','petit',M=>{for(const y of [.02,.36])M.cyl(0,y,0,.1,.1,.03,darkwood,3,12);for(let i=0;i<3;i++){const h=i*tau/3;M.cyl(.08*sin(h),.19,.08*cos(h),.01,.01,.32,brass,0,5)}M.lathe(0,.035,0,[[.06,0],[.066,.05],[.012,.155],[.066,.26],[.06,.31]],0xd8ecf4,4,12);M.lathe(0,.04,0,[[.056,0],[.05,.04],[0,.07]],0xe0b45a,12,10)}],
 grimoire:['Grimoire ouvert',28,[.44,.32],'decor','petit',M=>{for(const s of [-1,1]){M.box(s*.105,.035,0,.2,.045,.27,0xf6ead0,0,{rz:s*-.08});M.box(s*.108,.012,0,.215,.016,.3,0x3a2a5a,9,{rz:s*-.05});for(let i=0;i<5;i++)M.box(s*.108,.064,-.09+i*.042,.13-(i%3)*.02,.005,.01,0x5a4a44,0,{rz:s*-.08})}M.box(.05,.068,.08,.06,.006,.06,0x2f7ad0,0);M.box(0,.06,-.13,.02,.008,.12,0xc52323,9)}],
 couronne:['Couronne du Tournoi',400,[.44,.44],'decor','petit',M=>{M.box(0,.05,0,.4,.1,.4,0x8a262e,9,{soft:.34});for(const s of [-1,1])for(const q of [-1,1])M.ball(s*.19,.05,q*.19,.03,.03,.03,gold,4,6);M.lathe(0,.11,0,[[.13,0],[.14,.09],[.128,.09],[.12,.0]],gold,4,18);for(let i=0;i<8;i++){const h=i*PI/4;M.lathe(.135*sin(h),.19,.135*cos(h),[[.03,0],[.012,.05],[0,.07]],gold,4,5);M.ball(.137*sin(h),.15,.137*cos(h),.018,.018,.018,i%2?0xe8404a:0x3f7fd0,4,6)}}],
 ours:['Peau d\u2019ours',95,[1.7,2.3],'mur','tapis',M=>{const c=0x6b4a34,d2=0x54382a;if(M.genreDe){peau29(M,.84,1.02,0x7a5438,0x50341f,0x3c2718);M.at(0,.0,.06,0,()=>{M.ball(0,.13,-.86,.21,.15,.2,c,g9.velours,15);M.ball(0,.1,-1.04,.1,.08,.1,0x9a7452,g9.velours,12);M.ball(0,.13,-1.13,.035,.028,.025,0x1c1418,g9.email,8);for(const s of [-1,1]){M.ball(s*.16,.26,-.8,.07,.07,.04,d2,g9.velours,10);M.ball(s*.16,.255,-.825,.040,.042,.026,0xa8846a,g9.velours,8);M.ball(s*.08,.19,-1.015,.022,.022,.018,0x1c1418,g9.email,8);M.ball(s*.074,.197,-1.032,.006,.006,.004,0xffffff,g9.email,4);for(const [X,Z] of [[.80,-.62],[.82,.70]])for(let i=-1;i<=1;i++)M.strand([[s*(X-.02),.016,Z+i*.045-.06],[s*(X+.035),.014,Z+i*.055-.06]],u=>.012*(1-.8*u),0xf0e2c8,g9.corne,5)}});M.ball(0,.035,.88,.09,.035,.1,d2,g9.velours,9);return}M.ball(0,.02,.1,.52,.03,.76,c,9,18,{bump:.06});for(const [x,z,r] of [[-.62,-.52,.55],[.62,-.52,-.55],[-.6,.72,-.6],[.6,.72,.6]]){M.ball(x*.92,.018,z,.3,.024,.17,c,9,10,{ry:r});M.ball(x*1.2,.02,z*1.06,.12,.026,.12,d2,9,8);for(let i=-1;i<=1;i++)M.ball(x*1.2+Math.sign(x)*.1,.03,z*1.06+i*.05,.035,.012,.012,0xf0e2c8,0,5)}M.ball(0,.13,-.86,.21,.15,.2,c,9,13);M.ball(0,.1,-1.04,.1,.08,.1,0x8a6448,9,10);M.ball(0,.13,-1.13,.035,.028,.025,0x1c1418,0,7);for(const s of [-1,1]){M.ball(s*.16,.26,-.8,.07,.07,.04,d2,9,8);M.ball(s*.08,.19,-1.03,.02,.02,.016,0x1c1418,0,6)}M.ball(0,.03,.93,.09,.03,.1,d2,9,8)}],
 tapis_lis:['Tapis à tes couleurs',70,[2.4,1.6],'mur','tapis',M=>{const o=livery();M.box(0,.012,0,2.24,.024,1.5,o.hem,9);M.box(0,.022,0,2.1,.024,1.36,o.main,9);M.box(0,.03,0,1.8,.022,1.06,o.two,9);M.box(0,.036,0,1.7,.024,.96,o.main,9);for(let i=0;i<5;i++)for(let j=0;j<3;j++)M.box(-.68+i*.34,.05,-.3+j*.3,(i+j)%2?.1:.15,.012,(i+j)%2?.1:.15,(i+j)%2?o.two:o.art.color,9,{ry:PI/4});for(const s of [-1,1])for(let i=0;i<15;i++)M.box(s*1.17,.012,-.7+i*.1,.1,.014,.035,0xf6ead0,9)}],
 tapis_rond:['Tapis rond à franges',55,[1.8,1.8],'mur','tapis',M=>{const o=livery();[[.82,o.hem],[.76,0xf0dcae],[.62,0x8a2f2f],[.46,0xe0b45a],[.38,0x2f5f6f],[.2,0xf0dcae]].forEach(([r,c],i)=>M.cyl(0,.012+i*.006,0,r,r,.02,c,9,28));for(let i=0;i<12;i++){const h=i*tau/12;M.box(.54*sin(h),.045,.54*cos(h),.09,.012,.09,0xf0dcae,9,{ry:h+PI/4})}for(let i=0;i<36;i++){const h=i*tau/36;M.box(.865*sin(h),.012,.865*cos(h),.03,.014,.09,0xf0dcae,9,{ry:h})}}],
 banniere:['Ta bannière',60,[1.0,.14],'mur','mur',M=>{const o=livery();M.cyl(0,.72,-.06,.03,.03,1.02,darkwood,3,8,{rz:PI/2});for(const s of [-1,1])M.ball(s*.53,.72,-.06,.05,.05,.05,brass,4,8);for(let i=0;i<4;i++)M.box(-.33+i*.22,.7,-.06,.07,.12,.08,o.hem,9);const cut=(k,z,c)=>{M.sheet([[.42*k,.66*k,z,0],[-.42*k,.66*k,z,0],[-.42*k,-.5*k,z,.012],[.42*k,-.5*k,z,.012]],c,9);M.sheet([[.42*k,-.5*k,z,.012],[0,-.5*k,z,.012],[.21*k,-.8*k,z,.02]],c,9);M.sheet([[0,-.5*k,z,.012],[-.42*k,-.5*k,z,.012],[-.21*k,-.8*k,z,.02]],c,9)};cut(1,-.045,o.hem);cut(.9,-.055,o.main);emblem(M,0,.08,-.07,.5,o);for(const s of [-1,1])M.ball(s*.21,-.83,-.05,.04,.05,.04,gold,4,7)}],
 marine:['Tableau : le port',50,[1.3,.1],'mur','mur',M=>{const f=(w,h)=>{for(const s of [-1,1]){M.box(s*w,0,-.04,.09,h*2+.09,.08,gold,4);M.box(0,s*h,-.04,w*2+.09,.09,.08,gold,4)}};f(.58,.4);[[0x7fb8d8,.28,.24],[0xa8d2e0,.1,.14],[0xffd9a0,0,.08],[0x3f8fb0,-.12,.18],[0x2f6f94,-.3,.2]].forEach(([c,y,h])=>M.box(0,y,-.02,1.1,h,.02,c,9));M.ball(-.3,.03,-.035,.08,.08,.006,0xfff0b0,0,14);M.box(.12,-.13,-.04,.34,.08,.012,0x6a4027,0);M.sheet([[.1,-.08,-.045],[-.1,-.08,-.045],[.1,.24,-.045]],0xf6ead0,9);M.sheet([[.3,-.08,-.045],[.13,-.08,-.045],[.13,.2,-.045]],0xe8404a,9);M.box(.115,.08,-.044,.014,.38,.01,0x4a2c1c);for(let i=0;i<7;i++)M.box(-.42+i*.14,-.25-(i%3)*.05,-.035,.1,.012,.006,0xd8eef4)}],
 rival:['Portrait du rival',50,[.86,.1],'mur','mur',M=>{for(const s of [-1,1]){M.box(s*.36,0,-.04,.09,1.05,.08,darkwood,3);M.box(0,s*.48,-.04,.8,.09,.08,darkwood,3)}M.box(0,0,-.02,.66,.9,.02,0x4a2030,9);M.ball(0,-.34,-.035,.27,.2,.03,0x8a8494,4,14);M.ball(0,.02,-.05,.2,.24,.05,0x9a949f,4,16);M.box(0,.04,-.1,.3,.09,.02,0x1c1418);for(const s of [-1,1])M.ball(s*.07,.04,-.115,.03,.02,.008,0xff7a3a,0,8,{glow:-.9});for(let i=0;i<5;i++)M.ball(.02+i*.035,.27+.03*sin(i*1.4),-.05,.05,.09,.025,0xff5a38,0,8,{rz:-.3*i});for(let i=0;i<4;i++)M.box(-.06+i*.04,-.08,-.1,.014,.05,.01,0x1c1418)}],
 bois:['Bois de cerf',70,[1.1,.5],'mur','mur',M=>{M.ball(0,-.2,-.03,.2,.26,.05,darkwood,3,14);M.ball(0,-.08,-.12,.09,.13,.09,0xf0e2c8,0,10);for(const s of [-1,1]){M.strand([[s*.05,.0,-.12],[s*.2,.16,-.2],[s*.4,.34,-.22],[s*.44,.62,-.16]],u=>.034-.02*u,0xb98f62,3,7);for(const [u,x,y] of [[.16,.1,.3],[.3,.24,.46],[.42,.5,.5]])M.strand([[s*u,.12+u*.55,-.2],[s*x,y,-.28]],v=>.022-.017*v,0xb98f62,3,6)}}]}
for(const [k,[name,price,size,shelf,kind,make]] of Object.entries(ouvrages))furnishings[k]={name,price,make,size,shelf,kind}
//@@ jardin.js
'use strict'
const ouvrages9={
 puits:['Puits de pierre',140,[1.56,1.56],'decor','',M=>{const n=14;for(let j=0;j<3;j++)for(let i=0;i<n;i++){const h=(i+(j%2)*.5)*tau/n;M.box(.60*sin(h),.15+j*.27,.60*cos(h),.27,.255,.22,[0xcdb594,0xb9a386,0xd9c3a2][(i*5+j)%3],2,{ry:h,fade:j?1:.7})}for(let i=0;i<n;i++){const h=i*tau/n;M.box(.60*sin(h),.86,.60*cos(h),.30,.09,.30,0xe0cba8,10,{ry:h})}M.disc(0,.30,0,.50,0x1f4a58,0,20);M.disc(.10,.31,.06,.16,0x4f8a9a,0,14)
  for(const s of [-1,1]){M.box(s*.62,1.45,0,.12,1.35,.12,darkwood,3);M.box(s*.62,1.98,.0,.10,.34,.10,darkwood,3,{rz:s*.7})}M.cyl(0,1.52,0,.075,.075,1.12,midwood,3,12,{rz:PI/2});for(let i=0;i<9;i++)M.lathe(-.24+i*.058,1.52,0,[[.080,-.020],[.092,0],[.080,.020]],0xc9a56b,9,12,{rz:PI/2});M.strand([[.70,1.52,0],[.80,1.52,0],[.80,1.34,.10],[.90,1.34,.10]],()=>.016,iron,0,6)
  M.cyl(0,1.24,0,.010,.010,.50,0xc9a56b,9,5);M.lathe(0,.90,0,[[.085,0],[.115,.17],[.105,.17],[.075,.02]],palewood,3,12);for(const y of [.93,1.03])M.lathe(0,y,0,[[.096,-.010],[.108,0],[.100,.010]],iron,0,12);M.strand([[-.10,1.06,0],[-.05,1.16,0],[.05,1.16,0],[.10,1.06,0]],()=>.007,iron,0,5)
  M.at(0,2.06,0,0,()=>{for(const s of [-1,1])M.at(0,.20,s*.33,0,()=>M.box(0,0,0,1.66,.05,.84,0xa8503a,4,{rx:s*.62}));M.cyl(0,.45,0,.07,.07,1.72,0xb5603f,0,8,{rz:PI/2});for(const s of [-1,1])M.sheet([[s*.66,-.05,-.56],[s*.66,-.05,.56],[s*.66,.42,0]],midwood,11)});const b=futaie.touffe;b(M,.72,.12,.42,.17,{graine:5,fleurs:[0xffffff,0xf59ab8],n:6,nf:5});b(M,-.66,.10,-.50,.15,{graine:9,n:6,nf:0})},true],
 potager:['Carré potager',75,[1.86,1.26],'decor','',M=>{for(const z of [-.58,.58])for(let j=0;j<2;j++)M.box(0,.10+j*.15,z,1.82,.14,.055,[midwood,palewood][j],3);for(const x of [-.90,.90])for(let j=0;j<2;j++)M.box(x,.10+j*.15,0,.055,.14,1.14,[palewood,midwood][j],3);for(const x of [-.90,.90])for(const z of [-.58,.58])M.box(x,.20,z,.09,.42,.09,darkwood,3);M.box(0,.25,0,1.74,.06,1.10,0x4a2f1e,12);const r=dice(61);for(let i=0;i<7;i++)M.box(-.75+i*.25,.285,0,.10,.05,1.04,0x5a3a26,12)
  for(const [x,z] of [[-.68,-.36],[-.70,.02],[-.67,.38]]){for(let i=0;i<9;i++){const h=i*2.4,q=.05+.013*i;M.ball(x+q*sin(h),.36+.012*(9-i),z+q*cos(h),.075,.055,.075,i%2?0x7fb08a:0x9cc79a,0,7,{rx:.5*cos(h),rz:-.5*sin(h)})}M.ball(x,.40,z,.085,.075,.085,0xb5d6a8,0,10)}
  for(let i=0;i<6;i++){const z=-.44+i*.17;M.cyl(-.32,.36,z,.020,.022,.17,0xf0ecd8,0,7);for(let k=0;k<5;k++){const h=k*1.26+i;M.strand([[-.32,.44,z],[-.32+.05*sin(h),.58,z+.05*cos(h)],[-.32+.13*sin(h),.60,z+.13*cos(h)]],u=>.016*(1-.7*u),k%2?0x4f8a4a:0x6aa25a,0,5)}}
  for(let i=0;i<5;i++){const z=-.42+i*.21;M.lathe(-.02,.28,z,[[.0,-.03],[.034,.03],[.026,.045],[0,.05]],0xf08a2e,0,9);for(let k=0;k<7;k++){const h=k*.9;M.strand([[-.02,.32,z],[-.02+.05*sin(h),.44,z+.05*cos(h)],[-.02+.10*sin(h),.50+.02*(k%2),z+.10*cos(h)]],u=>.009*(1-.5*u),0x5f9a45,0,4)}}
  for(let i=0;i<4;i++){const z=-.38+i*.25;futaie.touffe(M,.30,.34,z,.11,{graine:30+i,n:6,nf:0,c:0x5f9a45});for(let k=0;k<4;k++)M.lathe(.30+.10*sin(k*1.7+i),.32,z+.09*cos(k*1.7+i),[[0,-.035],[.024,.0],[.02,.02],[0,.026]],0xd8322a,0,8)}
  for(const z of [-.34,.02,.38]){M.cyl(.66,.85,z,.013,.013,1.2,palewood,3,5);M.strand([...Array(12)].map((_,i)=>[.66+.035*sin(i*1.5),.30+i*.095,z+.035*cos(i*1.5)]),()=>.010,0x5f8f3f,0,5);for(let k=0;k<4;k++)futaie.touffe(M,.66+.05*sin(k*2.2),.46+k*.25,z+.05*cos(k*2.2),.10,{graine:40+k,n:5,nf:k%2?3:0,fleurs:[0xe8483f],c:0x6fa548})}},true],
 banc_jardin:['Banc de jardin',45,[1.72,.66],'assise','',M=>{for(const s of [-1,1]){M.box(s*.68,.21,.02,.16,.42,.46,0xd9c3a2,10,{fade:.75});M.lathe(s*.68,.05,-.18,[[.10,0],[.07,.05],[.075,.30],[.10,.36]],0xe0cba8,10,10);M.box(s*.76,.64,.05,.07,.05,.46,palewood,3);M.box(s*.76,.55,-.14,.06,.20,.06,darkwood,3)}for(const z of [-.16,-.01,.14])M.box(0,.455,z,1.66,.055,.135,palewood,3);for(const y of [.66,.80,.94])M.box(0,y,.255,1.62,.10,.045,palewood,3,{rx:.10});for(const x of [-.70,0,.70])M.box(x,.72,.285,.07,.62,.05,darkwood,3,{rx:.10});M.ball(-.52,.56,.02,.17,.10,.14,0x2f5f8f,9,12)}],
 buis:['Buis taillé en pot',40,[.72,.72],'decor','',M=>{M.lathe(0,0,0,[[.20,0],[.27,.30],[.32,.40],[.32,.45],[.26,.45]],0xb9603c,0,18);M.lathe(0,.34,0,[[.29,-.02],[.315,0],[.30,.02]],0xcf7a50,0,18);for(let i=0;i<8;i++){const h=i*tau/8;M.ball(.285*sin(h),.24,.285*cos(h),.030,.045,.014,0xd98a5a,0,7,{ry:h})}M.disc(0,.43,0,.26,0x4a3020,12,14);M.cyl(0,.72,0,.030,.036,.60,0x7a5236,3,7);for(const [y,q] of [[.76,.29],[1.22,.225],[1.57,.155]]){M.ball(0,y,0,q,q*.93,q,0x4f7f38,6,16,{bump:.05,shade:.35});for(let i=0;i<14;i++){const h=i*2.4,v=(i+.5)/14*2-1,c=sqrt(1-v*v);M.ball(q*.93*c*sin(h),y+q*.88*v,q*.93*c*cos(h),.045,.040,.045,i%3?0x6fa548:0x5f8f3f,6,5)}}}],
 ruche:['Ruches de paille',60,[1.30,.66],'decor','',M=>{M.box(0,.42,0,1.26,.06,.58,palewood,11);legs4(M,.52,.20,.40,.08);for(const [x,s] of [[-.31,1],[.32,.92]])M.at(x,.45,0,0,()=>{M.lathe(0,0,0,[...Array(10)].map((_,i)=>[i>8?0:.26*sqrt(max(.02,1-(i/8*.97)**2.4))-.006,min(.47,.01+i*.053)]),0xc9984a,9,20);for(let i=0;i<9;i++){const u=i/8,q=.26*sqrt(max(.02,1-(u*.97)**2.4));M.lathe(0,.035+i*.052,0,[[q-.026,-.024],[q+.012,-.012],[q+.012,.012],[q-.026,.026]],i%2?0xd9ac5a:0xe6bd6c,9,20)}M.lathe(0,.475,0,[[.07,0],[.055,.03],[0,.045]],0xd9ac5a,9,12);M.box(0,.055,-.262,.11,.055,.03,0x2a1a12,0);M.box(0,.015,-.31,.17,.02,.10,midwood,3)},{s});for(let i=0;i<11;i++){const h=i*2.4,x=-.31+(i%2)*.62+.24*sin(h),y=.62+.045*i%0.5,z=-.30-.15*abs(cos(h));M.ball(x,y,z,.013,.011,.018,i%3?0xf2b83c:0x3a2618,0,6);M.ball(x,y+.012,z,.018,.003,.010,0xeef4f8,0,5)}},true],
 cadran:['Cadran solaire',55,[.66,.66],'decor','',M=>{M.box(0,.06,0,.62,.12,.62,0xcdb594,10,{fade:.75});M.lathe(0,.12,0,[[.22,0],[.24,.05],[.15,.12],[.115,.30],[.125,.52],[.20,.62],[.24,.66]],0xe0cba8,10,14);M.cyl(0,.815,0,.29,.29,.07,0xd9c3a2,10,20);M.cyl(0,.858,0,.255,.255,.016,brass,4,26);for(let i=0;i<13;i++){const h=-PI*.62+i*PI*1.24/12;M.box(.205*sin(h),.870,-.205*cos(h),.012,.006,i%3?.035:.060,ink,0,{ry:-h})}M.sheet([[0,.868,-.18],[0,.868,.14],[0,1.06,.14]],0xb07c2a,4);M.ball(0,1.06,.14,.018,.018,.018,brass,0,7);futaie.touffe(M,.26,.08,.24,.13,{graine:7,fleurs:[0xf6c244],n:6,nf:4})},true],
 tonnelle:['Tonnelle aux roses',120,[2.1,.96],'decor','',M=>{for(const x of [-.92,.92])for(const z of [-.36,.36]){M.box(x,1.0,z,.09,2.0,.09,0x7f9a86,3);M.box(x,.04,z,.16,.08,.16,0xcdb594,2)}for(const x of [-.92,.92]){for(let i=0;i<4;i++)M.box(x,.42+i*.42,0,.035,.05,.72,0x8fae98,3);for(const s of [-1,1])M.box(x,1.0,0,.030,1.9,.05,0x8fae98,3,{rx:s*.36})}for(const z of [-.36,.36]){const p=[...Array(9)].map((_,i)=>{const v=-PI/2+PI*i/8;return [.92*sin(v),1.98+.52*cos(v),z]});M.strand(p,()=>.045,0x7f9a86,3,6)}for(let i=0;i<7;i++){const v=-PI/2+PI*(i+.5)/7;M.box(.92*sin(v),1.99+.53*cos(v),0,.05,.035,.80,0x8fae98,3,{rz:-v})}
  M.box(0,.44,.10,1.70,.06,.42,palewood,3);for(const s of [-1,1])M.box(s*.70,.22,.10,.08,.42,.36,darkwood,3);const r=dice(91);for(let i=0;i<26;i++){const u=i/25,v=-PI/2+PI*u,bas=u<.18||u>.82,x=bas?(u<.5?-.95:.95):1.0*sin(v),y=bas?.25+1.7*(u<.5?u/.18:(1-u)/.18):2.02+.56*cos(v);futaie.touffe(M,x+r(-.05,.05),y,r(-.34,.34),.17,{graine:100+i,fleurs:i%3?[0xe8485f,0xf59ab8,0xffffff]:null,n:6,nf:i%3?4:0,c:i%2?0x4f8a3c:0x6fa548})}},true],
 mannequin:['Mannequin d\u2019entraînement',70,[.92,.80],'mur','',M=>{for(let i=0;i<4;i++){const h=i*PI/2+PI/4;M.box(.17*sin(h),.05,.17*cos(h),.09,.09,.46,darkwood,3,{ry:h})}M.cyl(0,.50,0,.05,.06,.90,midwood,3,9);M.lathe(0,.78,0,[[.13,0],[.225,.10],[.205,.30],[.265,.52],[.23,.62],[.10,.68]],0xe0c48a,9,16);for(const y of [.90,1.12,1.32])M.lathe(0,y,0,[[.225,-.014],[.255,0],[.225,.014]],0x8a5a34,0,16);for(let i=0;i<20;i++){const h=i*2.4;M.box(.21*sin(h),.80+.03*(i%4),.21*cos(h),.012,.15,.012,0xf0d698,0,{rz:-.35*sin(h),rx:.35*cos(h)})}M.cyl(0,1.32,0,.036,.036,1.20,midwood,3,8,{rz:PI/2});for(const s of [-1,1])for(let i=0;i<7;i++){const h=i*.9;M.box(s*.62,1.32+.03*sin(h),.03*cos(h),.16,.012,.012,0xf0d698,0,{rz:s*.3*sin(h)})}
  M.ball(0,1.60,0,.155,.18,.155,0xd9b77e,9,14);M.lathe(0,1.62,0,[[.175,-.02],[.182,.04],[.150,.13],[.075,.19],[0,.205]],0x9fb2cc,4,16);M.box(0,1.62,-.172,.028,.13,.022,0x7f92ac,4);M.box(0,1.655,-.165,.30,.035,.03,0x7f92ac,4);const o=livery();M.at(-.54,1.22,-.10,0,()=>{M.cyl(0,0,0,.25,.25,.04,0x8a2f2f,3,20,{rx:PI/2});ring3(M,0,0,0,.25,.024,iron,0,20,{rx:PI/2});M.ball(0,0,-.03,.065,.065,.045,iron,0,10);for(let i=0;i<3;i++)M.box(-.05+i*.07,.06-i*.05,-.026,.014,.15,.01,0x4a1a1a,0,{rz:.5+i*.3})});M.at(.60,1.32,-.12,0,()=>{M.box(0,.0,-.34,.052,.03,.72,0xb07a45,3);M.box(0,0,.02,.19,.045,.05,darkwood,3);M.cyl(0,0,.11,.022,.022,.15,darkwood,3,7,{rx:PI/2})});emblem(M,0,1.14,-.255,.17,o)}],
 cible:['Cible d\u2019archer',45,[1.06,.74],'mur','',M=>{for(const s of [-1,1])M.box(s*.36,.70,.10,.07,1.46,.07,darkwood,3,{rx:-.16,rz:s*-.10});M.box(0,.62,.36,.07,1.36,.07,darkwood,3,{rx:.30});M.box(0,.42,.03,.86,.06,.06,midwood,3);M.at(0,.98,-.06,0,()=>{for(let i=0;i<7;i++)M.lathe(0,0,0,[[.065*i,-.09],[.065*i+.062,-.085],[.065*i+.062,.05]],i%2?0xdcb46a:0xe8c680,9,26,{rx:PI/2});M.cyl(0,0,.05,.455,.455,.02,0xcf9f56,9,26,{rx:PI/2});[[.40,0xf6efe0],[.31,0x2f5f8f],[.215,0xc23a30],[.115,0xf6c244]].forEach(([q,c],i)=>M.cyl(0,0,-.096-.006*i,q,q,.012,c,9,26,{rx:PI/2}));for(const [x,y,a9,b9,c] of [[.03,.02,.10,.06,0xf6ead0],[-.16,.12,-.08,.12,0xe8483f],[.21,-.14,.14,-.10,0x2f8f6a]])M.at(x,y,-.12,b9,()=>{M.cyl(0,0,-.22,.0085,.0085,.50,palewood,3,5,{rx:PI/2});for(let k=0;k<3;k++)M.sheet([[0,0,-.46],[.045*sin(k*2.1),.045*cos(k*2.1),-.44],[.045*sin(k*2.1),.045*cos(k*2.1),-.36],[0,0,-.33]],c,9)},{rx:a9})},{rx:-.10})}],
 etabli:['Établi de charpentier',110,[1.72,.82],'table','',M=>{M.box(0,.80,0,1.66,.10,.70,palewood,11);for(const x of [-.70,.70])for(const z of [-.26,.26])M.box(x,.38,z,.11,.76,.11,darkwood,3);M.box(0,.20,0,1.40,.05,.54,midwood,11);M.box(0,.64,-.28,1.36,.12,.05,darkwood,3);M.box(-.60,.74,-.42,.34,.17,.09,midwood,3);M.cyl(-.60,.72,-.52,.026,.026,.20,palewood,3,9,{rx:PI/2});M.cyl(-.60,.72,-.60,.013,.013,.26,darkwood,3,6,{rz:PI/2})
  M.box(.10,.885,.02,.38,.07,.10,midwood,3,{ry:.35});M.box(.05,.95,.04,.05,.08,.06,darkwood,3,{ry:.35});M.box(.13,.94,.01,.07,.09,.014,steel,4,{ry:.35,rx:.4});M.box(.52,.862,-.12,.50,.018,.13,steel,4,{ry:-.25});M.box(.80,.875,-.05,.12,.04,.14,darkwood,3,{ry:-.25});M.cyl(-.22,.875,.18,.020,.020,.30,palewood,3,7,{rz:PI/2,ry:.7});M.box(-.34,.88,.27,.13,.06,.06,iron,0,{ry:.7});const r=dice(33);for(let i=0;i<15;i++){const x=r(-.4,.7),z=r(-.3,.3);M.lathe(x,.862,z,[[.020,0],[.026,.012],[.020,.024]],0xf0d2a0,0,7,{arc:PI*1.5,rx:r(.8),rz:r(.8)})}for(let i=0;i<9;i++)M.lathe(r(-.7,.7),.012,r(-.62,-.30),[[.022,0],[.030,.014],[.022,.028]],0xe8c890,0,7,{arc:PI*1.5,rx:r(.6)});M.box(.05,.27,.05,.70,.09,.30,0xc49a62,3);M.box(-.02,.34,.02,.62,.06,.22,0xb98350,3,{ry:.08})}],
 casier:['Casier à bouteilles',80,[1.52,.44],'range','',M=>{M.box(0,.74,.17,1.44,1.42,.04,darkwood,11);for(const s of [-1,1])M.box(s*.72,.74,0,.07,1.48,.40,darkwood,3);for(const y of [.06,1.48])M.box(0,y,0,1.52,.08,.42,midwood,3);const n=6,m=6;for(let i=1;i<n;i++)M.box(-.69+i*1.38/n,.77,0,.028,1.36,.34,midwood,3);for(let j=1;j<m;j++)M.box(0,.10+j*1.36/m,0,1.38,.026,.34,midwood,3);const r=dice(77);for(let j=0;j<m;j++)for(let i=0;i<n;i++){if(r()<.24)continue;const x=-.69+(i+.5)*1.38/n,y=.10+(j+.5)*1.36/m-.035,c=[0x2f5a3a,0x4a2430,0x3a4a2a,0x6a4a1e][floor(r(4))];M.lathe(x,y,-.0,[[.0,.13],[.062,.13],[.064,-.05],[.026,-.12],[.026,-.19],[.031,-.19],[.031,-.205],[0,-.205]].reverse(),c,4,10,{rx:-PI/2});M.cyl(x,y,-.212,.019,.019,.02,j%3?0xd9b77e:0xa8302a,0,7,{rx:PI/2})}M.lathe(-.40,1.52,0,[[.10,0],[.14,.12],[.10,.22],[.06,.25]],0xb9603c,0,14);M.ball(.35,1.60,.0,.09,.08,.09,0xc83a34,0,10);M.ball(.50,1.59,.05,.075,.07,.075,0xe0a83a,0,10)}],
 alambic:['Alambic de cuivre',130,[1.36,.82],'decor','',M=>{const c=0xc9703c,d2=0x9a4f28;for(let i=0;i<8;i++){const h=i*tau/8;M.box(-.30+.27*sin(h),.16,.27*cos(h),.20,.32,.13,[0xb56a4c,0xa55f45,0xc07a58][i%3],7,{ry:h})}M.box(-.30,.13,-.31,.20,.18,.06,0x1c1214,0);M.box(-.30,.09,-.31,.16,.07,.05,0xff7a2a,0,{glow:-1.1});M.lathe(-.30,.32,0,[[.22,0],[.30,.10],[.32,.24],[.27,.36],[.14,.44],[.12,.50]],c,4,22);M.lathe(-.30,.60,0,[[.312,-.012],[.332,0],[.312,.012]],d2,4,22);M.lathe(-.30,.82,0,[[.12,0],[.19,.07],[.20,.15],[.13,.24],[.055,.28]],c,4,20);M.strand([[-.30,1.10,0],[-.24,1.20,0],[-.05,1.22,0],[.20,1.08,0],[.40,.90,0],[.44,.80,0]],u=>.050-.022*u,c,4,10);M.lathe(.44,0,0,[[.26,0],[.29,.40],[.26,.72],[.24,.72],[.27,.40],[.24,.05]],palewood,3,18);for(const y of [.12,.36,.60])M.lathe(.44,y,0,[[.268+.01*(y===.36),-.018],[.292+.01*(y===.36),0],[.268+.01*(y===.36),.018]],iron,0,18);M.disc(.44,.66,0,.24,0x5fa6bf,0,18);M.strand([[.44,.12,-.27],[.44,.13,-.36],[.44,.09,-.38]],()=>.018,c,4,7);M.lathe(.44,0,-.36,[[.03,0],[.055,.03],[.02,.07],[.022,.09]],0xbfe0d0,4,10);M.lathe(-.02,.0,.26,[[.07,0],[.10,.07],[.06,.15],[.07,.17]],0xb9603c,0,12)}],
 lunette:['Longue-vue de guet',150,[.86,.86],'decor','',M=>{for(let i=0;i<3;i++){const h=i*tau/3+.5;M.strand([[.05*sin(h),1.06,.05*cos(h)],[.34*sin(h),.02,.34*cos(h)]],()=>.026,darkwood,3,7);M.ball(.34*sin(h),.03,.34*cos(h),.032,.03,.032,brass,0,8);M.lathe(.205*sin(h),.52,.205*cos(h),[[.030,-.02],[.036,0],[.030,.02]],brass,4,9)}M.lathe(0,.60,0,[[.12,-.012],[.135,0],[.12,.012]],brass,4,16);M.cyl(0,1.10,0,.055,.07,.09,brass,4,12);M.at(0,1.24,0,0,()=>{M.box(0,-.05,0,.13,.10,.08,0xb07c2a,4);M.cyl(0,0,-.16,.062,.056,.52,0x5a2f20,3,16,{rx:PI/2});M.cyl(0,0,.22,.047,.050,.28,brass,4,16,{rx:PI/2});M.cyl(0,0,.40,.036,.040,.14,0xd9a441,4,14,{rx:PI/2});for(const [z,q] of [[-.42,.070],[-.16,.066],[.09,.064],[.35,.054],[.47,.044]])M.lathe(0,0,z,[[q-.006,-.014],[q+.006,0],[q-.006,.014]],brass,4,16,{rx:PI/2});M.cyl(0,0,-.432,.054,.054,.012,0x9fd4ea,4,16,{rx:PI/2})},{rx:.16});M.at(.22,.605,.10,.4,()=>{})}]}
for(const [k,[name,price,size,shelf,kind,make,dehors]] of Object.entries(ouvrages9))furnishings[k]={name,price,make,size,shelf,kind,dehors}
//@@ tableaux.js
'use strict'
const peints9={loup:[4,4,404,540],acier:[412,4,404,540],corbeau:[820,4,404,540],alizee:[1228,4,404,540],rouge:[1636,4,404,540],port:[4,548,676,508],phare:[684,548,676,508],place:[1364,548,676,508],tournoi:[4,1060,676,508],nuit:[684,1060,676,508],duel:[1364,1060,676,508],carte:[4,1572,676,472],mers:[684,1572,676,472],braisou:[1364,1572,352,472],taureau:[1720,1572,320,472]}
const uvToile9=(nom,a=0,b=1)=>{if(nom==='toi')return [mix(.002,.373,a),mix(.002,.498,b)];const [x,y,w,h]=peints9[nom];return [(x+1+(w-2)*a)/2048,1-(y+1+(h-2)*(1-b))/2048]}
function facette9(M,P,N,UV,layer,k=1){
 const n=M.n;P.forEach((p,i)=>M.vert(...p,...(N[0].length?N[i]:N),...UV[i],layer,0,0,k[i]??k));const [A,B,D]=P,u=[B[0]-A[0],B[1]-A[1],B[2]-A[2]],v=[D[0]-A[0],D[1]-A[1],D[2]-A[2]],q=N[0].length?N[0]:N,s=(u[1]*v[2]-u[2]*v[1])*q[0]+(u[2]*v[0]-u[0]*v[2])*q[1]+(u[0]*v[1]-u[1]*v[0])*q[2]
 for(let i=1;i<P.length-1;i++)s>0?M.tri(n,n+i,n+i+1):M.tri(n,n+i+1,n+i);return M}
const profils9={
 or:[[0,.014],{c:0xffc650},[.012,.026],{c:0xe09a34,o:1},[.034,.031],{c:0xc98632},[.046,.034],{c:0xf0b444},[.066,.060],{c:0xffc850,o:4},[.112,.074],{c:0xffd268},[.122,.070],{c:0xb87424},[.130,.050],{c:0xa5661e},[.134,.0]],
 chene:[[0,.016],{c:0xffc650},[.012,.024],{c:0x6a4027,l:'bois'},[.022,.030],{c:0x85562f,l:'bois',o:2},[.054,.046],{c:0x6a4027,l:'bois'},[.066,.052],{c:0x7a4a2c,l:'bois'},[.098,.050],{c:0x5a3626,l:'bois',o:3},[.120,.040],{c:0x4a2c1c,l:'bois'},[.124,.0]],
 noir:[[0,.014],{c:0xffc650,o:1},[.018,.026],{c:0x2a2024,l:'bois'},[.036,.030],{c:0x33272a,l:'bois',o:5},[.070,.050],{c:0x2a2024,l:'bois'},[.090,.054],{c:0xe0a03c},[.100,.050],{c:0x241b1e,l:'bois'},[.114,.036],{c:0x1c1517,l:'bois'},[.116,.0]],
 argent:[[0,.014],{c:0xdfe6f0},[.012,.024],{c:0xb4c0d0,o:7},[.040,.034],{c:0xcfd8e4},[.056,.052],{c:0xe6ecf4,o:6},[.094,.060],{c:0xc3cddb},[.106,.050],{c:0x7f8a9c},[.110,.0]],
 rustique:[[0,.020],{c:0x9a6a3c,l:'bois'},[.086,.030],{c:0x7a4f2c,l:'bois'},[.092,.0]],
 fin:[[0,.012],{c:0xffc650,o:1},[.014,.020],{c:0x5a3626,l:'bois'},[.040,.028],{c:0xe0a03c,o:3},[.054,.026],{c:0x8a5a24},[.057,.0]]}
const bandes9=P=>{const L=[];for(let i=1;i<P.length-1;i+=2){const [e0,z0]=P[i-1],[e1,z1]=P[i+1];L.push({e0,z0:-z0,e1,z1:-z1,...P[i],l:g9[P[i].l||'metal']})}return L},large9=p=>profils9[p].at(-1)[0]
function moulure9(M,X,Y,style){
 if(!M.genreDe){const w=large9(style),B=bandes9(profils9[style]),c=(B[3]||B.at(-1)).c;for(const s of [-1,1]){M.box(s*(X+w/2),0,-.025,w,2*(Y+w),.05,c);M.box(0,s*(Y+w/2),-.025,2*X,w,.05,c)}return}
 for(const {e0,z0,e1,z1,c,l,o=0} of bandes9(profils9[style])){const H=hypot(e1-e0,z1-z0)/2,N=[(z1-z0)/(2*H),-(e1-e0)/(2*H)];M.color(c);M.ornement=o
  for(let s=0;s<4;s++){const a=s*PI/2,ox=sin(a),oy=cos(a),dx=cos(a),dy=-sin(a),L=s%2?Y:X,O=s%2?X:Y,q=(t,e,z)=>[ox*(O+e)+dx*t,oy*(O+e)+dy*t,z];M.num+=3;M.mesure(L+(e0+e1)/2,H);facette9(M,[q(-L-e0,e0,z0),q(L+e0,e0,z0),q(L+e1,e1,z1),q(-L-e1,e1,z1)],[ox*N[0],oy*N[0],N[1]],[[-L-e0,-H],[L+e0,-H],[L+e1,H],[-L-e1,H]],l);M.demi=0}}
 M.ornement=0}
function rondeur9(M,R9,style,n=30,sy=1){
 for(const {e0,z0,e1,z1,c,l,o=0} of bandes9(profils9[style])){const H=hypot(e1-e0,z1-z0)/2,Nr=(z1-z0)/(2*H),Nz=-(e1-e0)/(2*H),Rm=R9+(e0+e1)/2,f=M.n;M.color(c);M.ornement=o;M.mesure(PI*Rm,H)
  for(let i=0;i<=n;i++){const h=tau*i/n,s=sin(h),k=cos(h);for(const [e,z,v] of [[e0,z0,-H],[e1,z1,H]])M.vert(s*(R9+e),k*(R9+e)*sy,z,s*Nr,k*Nr,Nz,(h-PI)*Rm,v,l)}M.demi=0
  for(let i=0;i<n;i++){const a=f+i*2;M.tri(a,a+1,a+3);M.tri(a,a+3,a+2)}}
 M.ornement=0}
function acanthe9(M,x,y,z,a,s=1,c=0xffc850){M.at(x,y,z,0,()=>{M.ball(0,.004,-.012,.017,.015,.012,c,g9.metal,8);for(const q of [-1,1]){M.strand(courbe29([[q*.006,.006,-.006],[q*.030,.020,-.014],[q*.058,.012,-.012],[q*.062,-.010,-.010],[q*.046,-.014,-.010],[q*.044,-.002,-.011]],2),u=>.0095*(1-.55*u),c,g9.metal,5);M.ball(q*.026,.032,-.006,.012,.026,.008,c,g9.metal,6,{rz:-q*.75})}M.ball(0,.040,-.007,.014,.030,.010,c,g9.metal,7)},{rz:a,s})}
function cordon19(M,X,Y,dy=.24,c=0xa83a34,z=-.030){M.ball(0,Y+dy,-.020,.018,.018,.016,0xffc650,g9.metal,9);M.cyl(0,Y+dy,-.006,.030,.026,.010,0xe0a03c,g9.metal,12,{rx:PI/2});for(const s of [-1,1]){M.strand(courbe29([[s*X*.62,Y,z],[s*X*.30,Y+dy*.52,z*.8],[s*.012,Y+dy-.006,-.020]],2),()=>.0068,c,g9.etoffe,5);M.ball(s*X*.62,Y+.004,z,.012,.010,.010,0xe0a03c,g9.metal,6)}}
const clarte9={nuit:1.75,loup:1.3,corbeau:1.3,taureau:1.25,rouge:1.25,acier:1.1,alizee:1.1,port:1.12}
const toile29=(M,nom,w,h,z=-.012)=>{const X=w/2,Y=h/2;if(!M.genreDe){M.box(0,0,z,w,h,.01,0x5a4632);return}M.color(0xffffff);M.r=M.g=M.b=clarte9[nom]||1;M.ornement=nom==='toi'?1:0;facette9(M,[[X,-Y,z],[-X,-Y,z],[-X,Y,z],[X,Y,z]],[0,0,-1],[uvToile9(nom,0,0),uvToile9(nom,1,0),uvToile9(nom,1,1),uvToile9(nom,0,1)],g9.peinture);M.ornement=0}
function tableau9(M,nom,w,h,style='or',{coins=true,cordon=.24,penche=.045,c=0xa83a34,plaque=null}={}){
 const e=large9(style),X=w/2,Y=h/2;M.at(0,0,-(Y+e)*sin(penche)-.002,0,()=>{toile29(M,nom,w,h);moulure9(M,X,Y,style);M.box(0,0,-.006,w+.04,h+.04,.008,0x5a4030,g9.bois,{skip:'f'})
  if(coins){const k=min(1.35,max(.8,w)),o=style==='argent'?0xe2e9f2:0xffc850;for(const sx of [-1,1])for(const sy of [-1,1])acanthe9(M,sx*(X+e*.62),sy*(Y+e*.62),-.070,-sx*(sy>0?PI/4:3*PI/4),k,o);if(w>.8)for(const s of [-1,1])acanthe9(M,0,s*(Y+e*.70),-.074,s>0?0:PI,k*.85,o)}
  if(plaque)M.box(0,-Y-e*.52,-.074,.20,.036,.010,0xf0b444,g9.metal)},{rx:-penche})
 if(cordon)cordon19(M,X+e,Y+e*.8,cordon,c,-(Y+e)*2*sin(penche)-.02)}
function drape9(M,w,h,{uv,layer=g9.etoffe,c=0xffffff,nu=20,nv=8,z=-.05,plis=5,ampli=.020,bas=()=>0,k=()=>1,dos=true,phase=.7}={}){
 M.color(c);const f=M.n,X=w/2,Z=(a,b)=>z-ampli*(.30+.70*(1-b))*(sin(a*plis*tau+phase)+.45*sin(a*plis*.53*tau+2.1+(1-b)*1.3)),Y=(a,b)=>(b-.5)*h-(1-b)*bas(a),e=.004
 for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++){const a=i/nu,b=j/nv,dx=(Z(a+e,b)-Z(a-e,b))/(2*e*w),dy=(Z(a,min(1,b+e))-Z(a,max(0,b-e)))/((min(1,b+e)-max(0,b-e))*h);const [u,v]=uv?uv(a,b):[(a-.5)*w,(b-.5)*h];M.vert(X-a*w,Y(a,b),Z(a,b),-dx,-dy,-1,u,v,layer,0,0,k(a,b)*(1-.16*clamp((Z(a,b)-z)/ampli)))}
 for(let j=0;j<nv;j++)for(let i=0;i<nu;i++){const a=f+j*(nu+1)+i,b=a+nu+1;M.tri(a,a+1,b+1);M.tri(a,b+1,b)}
 return {Z,Y}}
const frange9=(M,w,y,z,c,h=.07,n=0)=>{n=n||Math.round(w/.030);for(let i=0;i<n;i++){const x=-w/2+w*(i+.5)/n;M.box(x,y-h/2-.004*(i%2),typeof z==='function'?z(.5-x/w):z,w/n*.66,h,.010,i%2?c:mixColor(c,0x3a2010,.18),g9.etoffe,{skip:'bt',soft:.3})}M.box(0,y+.004,(typeof z==='function'?z(.5):z)-.004,w+.01,.022,.022,mixColor(c,0xffffff,.12),g9.etoffe)}
const gland9=(M,x,y,z,c,s=1)=>{M.ball(x,y,z,.016*s,.018*s,.016*s,c,g9.etoffe,7);M.lathe(x,y,z,[[.021*s,-.075*s],[.017*s,-.03*s],[.010*s,-.010*s],[.013*s,0]],c,g9.etoffe,8);M.lathe(x,y-.022*s,z,[[.0145*s,-.005*s],[.019*s,0],[.0145*s,.005*s]],0xffc650,g9.metal,8)}
function tringle9(M,y,L,{c=0x5a3626,l='bois',p=0xf5b440,z=-.055,r=.017,pattes=true}={}){M.cyl(0,y,z,r,r,L,c,g9[l],9,{rz:PI/2});for(const s of [-1,1]){M.at(s*L/2,y,z,0,()=>M.lathe(0,0,0,[[.012,0],[.026,.008],[.018,.016],[.034,.040],[.030,.060],[.010,.076],[0,.092]],p,g9.metal,10),{rz:-s*PI/2});if(pattes){const x=s*(L/2-.06);M.box(x,y-.012,-.006,.034,.095,.012,teintes19.fer,g9.metal);M.strand(courbe29([[x,y-.040,-.010],[x,y-.044,z*.7],[x,y-.022,z-.012],[x,y+.006,z-.018]],2),()=>.0068,teintes19.fer,g9.metal,6);for(const q of [-1,1])M.ball(x,y-.012+q*.032,-.013,.006,.006,.004,0x7a7682,g9.metal,6)}}}
function tapisserie9(M,nom,w,h,{bord=0x1f3f7c,fil=0xe6b65a,frange=0xd9a441,b=.13}={}){
 const W=w+2*b,H=h+2*b,y=H/2+.055;tringle9(M,y,W+.12);const nu=22,uv=(a,q)=>[(a-.5)*W,(q-.5)*H]
 const S=drape9(M,W,H,{uv,c:bord,nu,nv:9,plis:4,ampli:.017,z:-.050})
 const pose=(a0,a1,b0,b1,layer,c,o,nx,ny,uv2,dz)=>{M.color(c);M.ornement=o;const f=M.n,lon=(a1-a0)*W>(b1-b0)*H,Hb=(lon?(b1-b0)*H:(a1-a0)*W)/2;if(o)M.mesure(((lon?(a1-a0)*W:(b1-b0)*H))/2,Hb);for(let j=0;j<=ny;j++)for(let i=0;i<=nx;i++){const u=i/nx,v=j/ny,a=mix(a0,a1,u),q=mix(b0,b1,v),e=.004,dx=(S.Z(a+e,q)-S.Z(a-e,q))/(2*e*W);const [U,V9]=uv2?uv2(u,v):lon?[(u-.5)*(a1-a0)*W,(v-.5)*2*Hb]:[(v-.5)*(b1-b0)*H,(u-.5)*2*Hb];M.vert(W/2-a*W,(q-.5)*H,S.Z(a,q)-dz,-dx,0,-1,U,V9,layer,0,0,1-.14*clamp((S.Z(a,q)+.050)/.017))}M.demi=0;M.ornement=0;for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){const a=f+j*(nx+1)+i,c9=a+nx+1;M.tri(a,a+1,c9+1);M.tri(a,c9+1,c9)}}
 const u0=b/W,v0=b/H,m=.022;pose(u0,1-u0,v0,1-v0,g9.tissage,0xffffff,0,20,8,(u,v)=>uvToile9(nom,u,v),.003)
 const q=m/W,r=m/H;pose(q,1-q,r,v0-r*.6,g9.etoffe,fil,6,20,1,null,.003);pose(q,1-q,1-v0+r*.6,1-r,g9.etoffe,fil,6,20,1,null,.003);pose(q,u0-q*.6,v0,1-v0,g9.etoffe,fil,6,2,8,null,.003);pose(1-u0+q*.6,1-q,v0,1-v0,g9.etoffe,fil,6,2,8,null,.003)
 for(let i=0;i<8;i++){const x=(i-3.5)*W/8.4;M.box(x,y-.010,-.055,.058,.085,.044,i%2?bord:fil,g9.etoffe,{soft:.3})}frange9(M,W-.02,-H/2,a=>S.Z(a,0)-.002,frange,.075)}
const broderie9={cle:'',texture:null,portrait:'',besoin:new Set()}
const uvBrod9=(k,a,b)=>[(k+.004+.992*a)/2,.5+.5*mix(.062,.998,b)]
function banniere9(M,w,h,k=0){const o=livery(),y=h/2+.045;tringle9(M,y,w+.22,{c:teintes19.fer,l:'metal',r:.013});if(!M.genreDe||R.software){M.box(0,0,-.05,w,h,.01,o.main,9);emblem(M,0,.05,-.06,w*.55,o);return}
 broderie9.besoin.add(k);const S=drape9(M,w,h,{uv:(a,b)=>uvBrod9(k,a,b),layer:g9.broderie,plis:k?4:2.5,ampli:k?.018:.022,nu:k?24:18,nv:10,z:-.052});const n=k?9:5;for(let i=0;i<n;i++){const x=(i-(n-1)/2)*(w-.06)/(n-1);M.box(x,y-.012,-.052,.05,.075,.036,i%2?o.hem:o.main,g9.etoffe,{soft:.3})}frange9(M,w-.01,-h/2,a=>S.Z(a,0)-.002,o.hem,.06)
 for(const s of [-1,1]){M.strand(courbe29([[s*(w/2+.085),y-.004,-.055],[s*(w/2+.10),y-.12,-.060],[s*(w/2+.088),y-.24,-.055]],2),()=>.006,o.hem,g9.etoffe,5);gland9(M,s*(w/2+.088),y-.26,-.055,o.hem,1.15)}}
let tableaux29=null
function peintures9(){
 if(tableaux29||!layered||typeof Image!=='function'||typeof document.createElement!=='function')return;tableaux29={}
 const i=new Image();i.onload=()=>{const t=new T.Texture(i);t.colorSpace=T.SRGBColorSpace;t.generateMipmaps=true;t.minFilter=T.LinearMipmapLinearFilter;t.anisotropy=min(4,R.capabilities.getMaxAnisotropy());t.needsUpdate=true;tableaux29.t=t;for(const u of [interieur.u,vitrine9.u])if(u){u.uTableaux.value=t;u.uPretes.value.x=1}photos.forEach((c,k)=>{if(k.startsWith('meuble:'))photos.delete(k)});if(typeof sheet==='object'&&sheet?.tab==='amenager')renderSheet()};i.onerror=()=>{tableaux29=null};i.src='tableaux.webp?v=79'}
listeners.push(name=>{if(name!=='draw')return;const ici=!!roomNow&&(roomNow===rooms.logis||roomNow.annexe),L=[tableaux29?.t,broderie9.texture];for(const t of L)if(t){if(ici)t.userData={posee:true};else if(t.userData?.posee){t.userData.posee=false;t.dispose()}}})
const atelier19=()=>{if(broderie9.texture)return broderie9.texture;const t=new T.DataTexture(new Uint8Array(1024*1024*4).fill(90),1024,1024);t.format=T.RGBAFormat;t.colorSpace=T.SRGBColorSpace;t.generateMipmaps=true;t.minFilter=T.LinearMipmapLinearFilter;t.magFilter=T.LinearFilter;t.anisotropy=min(4,R.capabilities.getMaxAnisotropy());broderie9.texture=t;for(const u of [interieur.u,vitrine9.u])if(u)u.uAtelier.value=t;return t}
function* tisser19(k,q){
 const S=512,o=new Uint8Array(S*S*4),avant=metier.larg,L=k?.5:.32;metier.larg=()=>L;const f=tisser(S,q,o);try{f.next()}finally{metier.larg=avant}yield;while(!f.next().done)yield
 const D=atelier19().image.data;for(let y=0;y<S;y++){const d=((1023-y)*1024+k*S)*4;D.set(o.subarray(y*S*4,y*S*4+S*4),d)}}
function* tisserTout9(){const c=wares.cape.items[purse.worn.cape],b=blasons[book.worn]||blasons.croix,q={main:c.main,second:c.second??c.main,hem:c.hem,motif:c.motif||'uni',bord:c.bord||bordures[purse.worn.cape],art:b.art,or:b.color};for(const k of [0,1])yield* tisser19(k,{...q,large:k?1:1.38})
 for(const u of [interieur.u,vitrine9.u])if(u)u.uPretes.value.y=1;atelier19().needsUpdate=true;revoir29('banniere','tenture_blason')}
const revoir29=(...ids)=>photos.forEach((c,cle)=>{const id=cle.startsWith('meuble:')?cle.slice(7):'';if(ids.includes(id.split('|')[0])&&!wishes.some(w=>w[2]===c))wishes.push(['meuble',id,c])})
function tissus9(){
 if(!layered||typeof document.createElement!=='function'||!broderie9.besoin.size)return;const cle=purse.worn.cape+book.worn
 if([0,1].some(k=>broderie9.besoin.has(k))&&broderie9.cle!==cle){broderie9.cle=cle;atelier19();if(typeof aisance==='object'&&aisance.etaler)aisance.etaler(tisserTout9(),'broderie');else for(const _ of tisserTout9());}
 if(broderie9.besoin.has('toi'))tonPortrait9()}
function tonPortrait9(){
 const cle=JSON.stringify(purse.worn)+book.worn;if(broderie9.portrait===cle||R.software)return;broderie9.portrait=cle;atelier19();broderie9.pose=3}
listeners.push(name=>{if(name!=='draw'||!broderie9.pose||--broderie9.pose)return
 const Z=min(innerWidth,innerHeight,512),pr=R.getPixelRatio(),px=Math.round(Z*pr),H=R.domElement.height,bg=world.background,near=world.fog.near,far=world.fog.far,ombres=R.shadowMap.autoUpdate,tv=town.visible,lv=land.visible,c=document.createElement('canvas');c.width=384;c.height=512
 stagePhoto('cape',purse.worn.cape);const p=mannequin;dress(p,myLook());p.root.traverse(m=>{m.castShadow=false});p.armed=false;p.calm=1;for(let i=0;i<14;i++)animate(p,1/30);p.cape.flush(true);p.accents.stars.visible=p.accents.swipe.visible=false;world.background=new T.Color(0x3a2a20);world.fog.near=60;world.fog.far=90;R.shadowMap.autoUpdate=false;town.visible=land.visible=false
 const L=new T.PerspectiveCamera(33,1,.05,20);L.position.set(-1.22,heaven+1.90,-3.12);L.lookAt(0,heaven+1.46,0);R.setViewport(0,0,Z,Z);R.setScissor(0,0,Z,Z);R.setScissorTest(true);R.render(world,L);const g=c.getContext('2d',{willReadFrequently:true});{const [p9,x9,y9]=nettete.tirage(px);g.drawImage(p9,x9+px*.125,y9,px*.75,px,0,0,384,512)}
 p.root.visible=false;booth?.clear();R.setScissorTest(false);R.setViewport(0,0,innerWidth,innerHeight);world.background=bg;world.fog.near=near;world.fog.far=far;R.shadowMap.autoUpdate=ombres;town.visible=tv;land.visible=lv
 const suite=brosser9(c);if(typeof aisance==='object'&&aisance.etaler)aisance.etaler(suite,'portrait');else for(const _ of suite);})
function* brosser9(c){
 const W=384,H=512,g=c.getContext('2d',{willReadFrequently:true}),r=dice(41),S=g.getImageData(0,0,W,H).data,f0=[S[0],S[1],S[2]],o=document.createElement('canvas');o.width=W;o.height=H;const q=o.getContext('2d',{willReadFrequently:true})
 for(let y=0,i=0;y<H;y++)for(let x=0;x<W;x++,i+=4)if(abs(S[i]-f0[0])+abs(S[i+1]-f0[1])+abs(S[i+2]-f0[2])<20){const d=hypot((x/W-.62)*1.5,(y/H-.34)*1.2),k=clamp(1.35-1.35*d+.10*sin(x*.031+sin(y*.023)*2),.14,1.5);S[i]=148*k;S[i+1]=104*k;S[i+2]=66*k}
 g.putImageData(new ImageData(S,W,H),0,0);yield;q.drawImage(c,0,0,24,32);q.drawImage(o,0,0,24,32,0,0,W,H)
 const lum=(x,y)=>{const i=(clamp(y|0,0,H-1)*W+clamp(x|0,0,W-1))*4;return S[i]*.3+S[i+1]*.59+S[i+2]*.11};q.lineCap='round'
 for(const [R9,n] of [[17,700],[9,2100],[5,5200],[2.7,9000]]){for(let k=0;k<n;k++){const x=r(W),y=r(H),e=R9*.8,gx=lum(x+e,y)-lum(x-e,y),gy=lum(x,y+e)-lum(x,y-e),m=hypot(gx,gy);if(R9<6&&m<(R9<3?20:9))continue;const a=m<5?r(6.3):atan2(gx,-gy)+r(-.2,.2),l=R9*r(1.1,2.4),i=((y|0)*W+(x|0))*4,v=r(.90,1.10);for(const [d,b] of [[-.5,1.05],[0,1],[.5,.93]]){q.strokeStyle=`rgb(${S[i]*v*b|0},${S[i+1]*v*b|0},${S[i+2]*v*b|0})`;q.lineWidth=R9*.72;const ox=-sin(a)*R9*d,oy=cos(a)*R9*d;q.beginPath();q.moveTo(x-cos(a)*l+ox,y-sin(a)*l+oy);q.quadraticCurveTo(x+ox+r(-2,2),y+oy+r(-2,2),x+cos(a)*l+ox,y+sin(a)*l+oy);q.stroke()}if(k%160===159)yield}}
 const v=q.createRadialGradient(W*.5,H*.44,W*.42,W*.5,H*.5,H*.66);v.addColorStop(0,'#2a160800');v.addColorStop(1,'#1a0d06b0');q.fillStyle=v;q.fillRect(0,0,W,H);yield
 const P=q.getImageData(0,0,W,H).data,D=atelier19().image.data;for(let y=0;y<H;y++)D.set(P.subarray(y*W*4,y*W*4+W*4),(H-1-y)*1024*4);yield
 for(const u of [interieur.u,vitrine9.u])if(u)u.uPretes.value.y=1;atelier19().needsUpdate=true;revoir29('portrait_toi')}
const vitrine9={u:null,m:null}
function matiereVitrine9(eye){
 if(!layered)return null;if(!vitrine9.m){const u={};for(const k in interieur.u){const v=interieur.u[k].value;u[k]={value:v?.isTexture?v:v?.clone?v.clone():Array.isArray(v)?v.map(q=>q.clone()):v}}u.uTemps=airs.uTime;vitrine9.u=u;vitrine9.m=matiereInterieure(u)}
 const u=vitrine9.u;for(const k of ['uTableaux','uAtelier'])u[k].value=interieur.u[k].value;u.uPretes.value.copy(interieur.u.uPretes.value);u.uPretes.value.z=0;u.uVoile.value=ciel.commun.uVoile.value;u.uVille.value.identity();u.uCoins.value.set(-99,-99,99,99);u.uOeilV.value.set(eye[0],heaven+eye[1],eye[2]);u.uFeu.value.set(1.6,heaven+.2,-2.2,.40);u.uFeuN.value.set(0,1);u.uAmb.value.set(.74,.70,.64);u.uMurA.value.setHex(0xf4e2c0);u.uSolA.value.setHex(0xb28555)
 u.uFenA.value[0].set(-1.7,heaven+1.6,-2.0,.6);u.uFenB.value[0].set(.7,.7,.8,1);u.uCielC.value.setRGB(.62,.84,1);u.uRai.value.set(.3,-.6,.7).normalize();for(const i of [1,2])u.uFenB.value[i].set(0,0,1,0);return vitrine9.m}
//@@ curiosites.js
'use strict'
const chene9=0x7a4a2c,chenefonce9=0x5a3626,cheneclair9=0xa9713f,noyer9=0x6d4630,or29=0xffc650,fer29=teintes19.fer
const vis9=(M,x,y,z=-.004,r=.012)=>M.ball(x,y,z,r,r,r*.7,0x7a7682,g9.metal,6)
const console19=(M,x,y,d,c=chenefonce9,h=.17)=>{M.box(x,y-h/2,-.014,.046,h,.028,c,3);M.strand(courbe29([[x,y-.012,-d+.02],[x,y-.045,-d+.03],[x,y-.075,-d*.62],[x,y-h*.72,-.045],[x,y-h+.012,-.020]]),u=>.017-.004*u,c,g9.bois,7,{flat:.9});M.ball(x,y-.030,-d+.030,.022,.022,.022,c,g9.bois,8);M.ball(x,y-h+.010,-.028,.018,.018,.018,c,g9.bois,7)}
const ais9=(M,w,y,d,c=chene9)=>{M.box(0,y,-d/2,w,.030,d,c,3);M.box(0,y-.020,-d+.012,w-.02,.016,.020,mixColor(c,0,.22),3);if(M.genreDe){M.color(mixColor(c,0xffffff,.08));M.ornement=orn9.oves;M.mesure(w/2,.011);facette9(M,[[w/2,y-.011,-d-.004],[-w/2,y-.011,-d-.004],[-w/2,y+.011,-d-.004],[w/2,y+.011,-d-.004]],[0,0,-1],[[-w/2,-.011],[w/2,-.011],[w/2,.011],[-w/2,.011]],g9.bois);M.demi=0;M.ornement=0}}
const livre19=(M,x,y,z,e,h,d,c,rz=0)=>M.at(x,y,z,0,()=>{M.box(0,h/2,0,e,h,d,c,g9.cuir,{soft:.22});M.box(0,h/2,.006,e*.72,h*.94,d,0xf0e4c4,g9.mat,{skip:'f'});for(const q of [.20,.80])M.box(0,h*q,-d/2-.002,e*1.04,.007,.006,or29,g9.metal,{skip:'b'});M.box(0,h*.50,-d/2-.0015,e*.66,h*.13,.003,mixColor(c,0,.45),g9.cuir,{skip:'b'})},{rz})
const reliures9=[0x7a2420,0x1f3f6c,0x2f5a40,0x8a5a24,0x4a2c58,0x5a3a26,0x9a3a2c,0x28506f]
const rangLivres9=(M,x0,x1,y,z,r)=>{let x=x0,i=0;while(x<x1-.03){const e=r(.028,.052),h=r(.18,.27),p=r()<.10;if(x+e>x1)break;livre19(M,x+e/2,y,z,e*.96,h,.15,reliures9[floor(r(8))],p?.10:0);x+=e+(p?.022:.001);i++}return x}
const flamme29=(M,x,y,z,s=1)=>{if(!M.genreDe){M.ball(x,y+.030*s,z,.0125*s,.034*s,.0125*s,0xffa94a,0,7,{glow:-1.9});return}const A=[[0,0,.10,.14,.50],[.0085,.007,.60,.26,.22],[.0128,.019,1,.46,.10],[.0108,.034,1,.70,.26],[.0055,.052,1,.58,.17],[0,.068,1,.32,.07]],n=7,f=M.n;for(const [r,h,R9,G,B] of A){M.r=R9;M.g=G;M.b=B;for(let i=0;i<=n;i++){const a=i*tau/n;M.vert(x+sin(a)*r*s,y+h*s,z+cos(a)*r*s,sin(a),.2,cos(a),0,0,0,0,-1)}}for(let j=0;j<5;j++)for(let i=0;i<n;i++){const a=f+j*(n+1)+i,b=a+n+1;if(j)M.tri(a,a+1,b);if(j<4)M.tri(a+1,b+1,b)}}
const bougie9=(M,x,y,z,h=.13,r=.017,feu=true)=>{if(!M.genreDe||!feu)M.cyl(x,y+h/2,z,r,r*.96,h,0xf8ecd0,g9.corne,9);else{const n=9,f=M.n,A=[[r,0,.40,.31,.21],[r*.98,h*.45,.55,.42,.27],[r*.97,h*.80,.86,.61,.34],[r*.96,h,1,.72,.36],[r*.45,h-.004,1,.60,.22]];for(const [q,k,R9,G,B] of A)for(let i=0;i<=n;i++){const a=i*tau/n,e=.80+.20*max(0,-cos(a-.5));M.r=R9*e;M.g=G*e;M.b=B*e;M.vert(x+sin(a)*q,y+k,z+cos(a)*q,sin(a),q<r*.5?2:.05,cos(a),0,0,0,0,-1)}for(let j=0;j<4;j++)for(let i=0;i<n;i++){const a=f+j*(n+1)+i,b=a+n+1;M.tri(a,a+1,b);M.tri(a+1,b+1,b)}}
 M.ball(x+r*.6,y+h*.80,z-r*.7,r*.30,h*.13,r*.30,0xf8ecd0,g9.corne,5);M.cyl(x,y+h+.004,z,.0016,.0016,.012,0x2a1a14,g9.mat,4);if(feu)flamme29(M,x,y+h+.004,z)}
const bobeche9=(M,x,y,z,c=0xf0b445,r=.036)=>{M.lathe(x,y,z,[[.008,-.014],[r*.6,-.006],[r,.006],[r*.94,.010],[r*.4,.003],[.018,.022],[.015,.022]],c,g9.metal,11)}
const chaine9b=(M,x,y0,y1,z,c=fer29,r=.013)=>{const n=max(1,Math.round((y1-y0)/(r*2.7)));if(n>26){M.cyl(x,(y0+y1)/2,z,r*.34,r*.34,y1-y0,c,g9.metal,5);return}for(let i=0;i<n;i++){const y=y0+(y1-y0)*(i+.5)/n,f=i%2;M.at(x,y,z,f?PI/2:0,()=>M.lathe(0,0,0,[[r*.62,0],[r*.86,-r*.22],[r*1.08,0],[r*.86,r*.22],[r*.62,0]],c,g9.metal,7,{rx:PI/2,sz:1}),{s:1})}}
const foliole9=(M,x,y,z,a,l,w,c,pli=.3)=>{const s=sin(a),k=cos(a);M.color(c);for(const q of [-1,1]){const P=[[x,y,z],[x+s*l*.45+k*q*w,y+k*l*.45-s*q*w,z-pli*w],[x+s*l,y+k*l,z-pli*w*.6]],n=M.n;P.forEach((p,i)=>M.vert(p[0],p[1],p[2],q*k*.35,-q*s*.35,-1,i*.05,i===1?q*w:0,g9.feuille,0,0,i?1:.8));q>0?M.tri(n,n+2,n+1):M.tri(n,n+1,n+2);const m=M.n;P.forEach((p,i)=>M.vert(p[0],p[1],p[2]+.0006,-q*k*.35,q*s*.35,1,i*.05,i===1?q*w:0,g9.feuille,0,0,.7));q>0?M.tri(m,m+1,m+2):M.tri(m,m+2,m+1)}}
const fleur9=(M,x,y,z,r,c,coeur=0xffd35a,n=5)=>{M.color(c);for(let i=0;i<n;i++){const a=i*tau/n+x*9,P=[[0,0,0],[sin(a-.62)*r*.80,cos(a-.62)*r*.80,-r*.16],[sin(a)*r*1.12,cos(a)*r*1.12,-r*.34],[sin(a+.62)*r*.80,cos(a+.62)*r*.80,-r*.16]];for(const f of [1,-1]){const m=M.n;P.forEach(([u,v,w],j)=>M.vert(x+u,y+v,z+w+(f<0?.0012:0),f*sin(a)*.4,f*cos(a)*.4,-f,u,v,g9.velours,0,0,j?j===2?1.12:.96:.62));if(f>0){M.tri(m,m+2,m+1);M.tri(m,m+3,m+2)}else{M.tri(m,m+1,m+2);M.tri(m,m+2,m+3)}}}M.ball(x,y,z-r*.12,r*.27,r*.27,r*.20,coeur,g9.mat,5)}
const ecart9=(a,b)=>[16,8,0].reduce((n,k)=>n+abs((a>>k&255)-(b>>k&255)),0)
function ecuMural9(M,s,o,{mi=true,clous=true,croix=false}={}){const D12=!R.software&&!croix&&o.art.art.dessin,champ12=D12&&D12.champ.p!=='sans';mi&&=!champ12&&ecart9(o.art.color,o.main)>170&&ecart9(o.art.color,o.two)>170
 const L=v=>.5*(v<.42?1:sqrt(max(0,1-((v-.42)/.58)**2))**.86),nu=10,nv=13,H9=1.18,serre=u=>1-(1-u)**1.7,Z=(x,v)=>-.030-.085*(1-(x*2)**2*.92)*(1-.35*v);M.at(0,0,0,0,()=>{
  M.ornement=8;for(const [cote,c] of mi?[[-1,o.main],[1,o.two]]:[[0,champ12?D12.fils[D12.champ.bord??D12.champ.c[0]]:o.main]]){M.color(c);const f=M.n,a0=cote<0?-1:cote>0?0:-1,a1=cote<0?0:1;for(let j=0;j<=nv;j++)for(let i=0;i<=nu/2*(cote?1:2);i++){const v=serre(j/nv),u=mix(a0,a1,i/(nu/2*(cote?1:2))),x=u*L(v)*.975,e=.01;M.vert(-x,H9/2-v*H9*.985,Z(x,v),-(Z(x+e,v)-Z(x-e,v))/(2*e)*-1,-(Z(x,v-e)-Z(x,v+e))/(2*e*H9),-1,x,v*H9,g9.email)}const w=nu/2*(cote?1:2);for(let j=0;j<nv;j++)for(let i=0;i<w;i++){const a=f+j*(w+1)+i,b=a+w+1;M.tri(a,b+1,a+1);M.tri(a,b,b+1)}}
  M.ornement=0;const B=[];for(let i=0;i<=26;i++){const v=serre(i/26);B.push([L(v),H9/2-v*H9,Z(L(v),v)-.006])}const tour=[...B.map(([x,y,z])=>[x,y,z]),...B.slice(0,-1).reverse().map(([x,y,z])=>[-x,y,z])];for(let i=1;i<10;i++){const x=-.5+i/10;tour.push([x,H9/2,Z(x,0)-.006])}tour.push(tour[0]);M.strand(tour,()=>.026,0xf0b445,g9.metal,7,{flat:.9})
  if(clous)for(let i=2;i<26;i+=4)for(const q of [-1,1]){const [x,y,z]=B[i];M.ball(q*(x-.052),y,z-.012,.014,.014,.010,0xffd77a,g9.metal,6)}
  if(croix){const bande=(P,r)=>{M.strand(P,()=>r,0xf0b445,g9.metal,8,{flat:.42})};bande([...Array(13)].map((_,i)=>{const v=.015+.97*i/12;return [0,H9/2-v*H9,Z(0,v)-.004]}),.044);bande([...Array(13)].map((_,i)=>{const x=(-.97+1.94*i/12)*L(.36);return [x,H9/2-.36*H9,Z(x,.36)-.004]}),.044);M.lathe(0,H9/2-.36*H9,Z(0,.36)-.016,[[.092,0],[.080,.018],[.050,.034],[0,.040]],0xffd77a,g9.metal,14,{rx:-PI/2})}
  else if(D12){const e=.31,y0=.09,bord=[];for(let i=1;i<=26;i++){const v=serre(i/26);bord.push([L(v)*.96,H9/2-v*H9*.975])}const tour=[...bord,...bord.slice(0,-1).reverse().map(([x,y])=>[-x,y])];armorial12.tailler(M,o.art.art,(u,v,h)=>{const x=-u*e,y=y0-v*e;return [x,y,Z(x,clamp((H9/2-y)/H9))-.004-h]},{finesse:84,hauts:[.006,.014,.012,.026],champ:champ12?tour.flatMap(([x,y])=>[-x/e,(y0-y)/e]):null,ample:2.24,pas:.42,couche:c=>c===null?g9.mat:brodeur12.metaux.has(c)?g9.metal:g9.email})}
  else{M.ornement=8;embleme9(M,0,.10,-.124,.52,o,g9.email,true);M.ornement=0}},{s})}
const embleme9=(M,x,y,z,s,o,l=g9.metal,cerne=false)=>{if(!R.software&&armorial12.tailler(M,o.art.art,(u,v,h)=>[x-u*s*.5,y-v*s*.5,z-h*(s<.2?.5:1)],{finesse:s>.3?72:44,couche:c=>c===null?g9.mat:brodeur12.metaux.has(c)?g9.metal:l===g9.etoffe?g9.etoffe:g9.email}))return;const A=o.art.art,n=A.length,q=s/n,c=mixColor(o.art.color,0xffc650,.35);for(let j=0;j<n;j++)for(let i=0;i<n;){if(A[j][i]!=='#'){i++;continue}let k=i;while(A[j][k]==='#')k++;const X=x-((i+k-1)/2-(n-1)/2)*q,Y=y-(j-(n-1)/2)*q;if(cerne)M.box(X,Y,z+.004,(k-i)*q+.026,q+.026,.016,0x2a1812,g9.mat,{skip:'b'});M.box(X,Y,z,(k-i)*q+.002,q+.002,.020,c,l,{skip:'b',soft:.12});i=k}}
const arme9=(M,type,x,y,z,a,s,o={})=>M.at(x,y,z,0,()=>M.at(0,0,0,0,()=>exposer9(M,type,{fin:.34,...o}),{rx:-PI/2}),{rz:a,s})
const corde29=(M,pts,r=.008,c=0xc9a56b)=>{M.ornement=0;M.strand(pts,()=>r,c,g9.etoffe,6)}
const plaqueEcu9=(M,w,h,c=chene9,fond=0x6a1c22)=>{const P=[[-.5,.40],[-.34,.5],[0,.44],[.34,.5],[.5,.40],[.47,.05],[.36,-.26],[0,-.5],[-.36,-.26],[-.47,.05]].map(([x,y])=>[x*w,y*h]),n=P.length;const f=(k,z,c2,l)=>{M.color(c2);M.mesure(h/2,w/2);facette9(M,P.map(([x,y])=>[x*k,y*k,z]),[0,0,-1],P.map(([x,y])=>[y*k,x*k]),l);M.demi=0};for(let i=0;i<n;i++){const [a,b]=P[i],[c1,d]=P[(i+1)%n];M.color(mixColor(c,0,.18));facette9(M,[[a,b,0],[c1,d,0],[c1*.95,d*.95,-.036],[a*.95,b*.95,-.036]],[(a+c1)/w,(b+d)/h,-.6],[[0,0],[.1,0],[.1,.04],[0,.04]],g9.bois)}f(.95,-.036,c,g9.bois);f(.80,-.040,fond,g9.velours);M.strand([...P,P[0]].map(([x,y])=>[x*.82,y*.82,-.040]),()=>.0075,or29,g9.metal,5)}
const accroches9={
 rayons:['Étagères de cuisine',35,'mur',M=>{for(const [y,g] of [[.24,1],[-.26,0]]){ais9(M,1.30,y,.25);for(const s of [-1,1])console19(M,s*.50,y-.028,.21)
   if(g){[[-.50,0x3f6f9a,1],[-.31,0xe8dcc0,.82],[-.14,0x3f6f9a,.70]].forEach(([x,c,s])=>{M.lathe(x,y+.015,-.13,[[.045*s,0],[.075*s,.06*s],[.066*s,.13*s],[.040*s,.155*s],[.046*s,.165*s]],c,g9.email,14);M.lathe(x,y+.015+.165*s,-.13,[[.048*s,0],[.040*s,.016],[.012,.024],[.014,.034],[0,.040]],0xc98a4a,g9.bois,12)});M.lathe(.14,y+.015,-.13,[[.05,0],[.034,.012],[.058,.05],[.066,.11],[.056,.105],[.03,.02]],0xf0b445,g9.metal,14);M.cyl(.17,y+.125,-.13,.010,.013,.16,0xd9a441,g9.metal,7,{rz:-.42});for(let i=0;i<4;i++)M.lathe(.42,y+.015+i*.024,-.13,[[.03,0],[.085-.004*i,.030],[.080-.004*i,.030]],i%2?0xe8dcc0:0xb9603c,g9.email,14)}
   else{M.ball(-.42,y+.065,-.13,.095,.062,.066,0xc98a44,g9.mat,11);for(let i=0;i<3;i++)M.box(-.48+i*.06,y+.122,-.13,.014,.010,.07,0xf0c886,g9.mat);M.lathe(-.10,y+.015,-.13,[[.028,0],[.115,.028],[.125,.055],[.115,.052]],0xb98350,g9.bois,14);[[0xc83a34,-.13],[0xe0a83a,-.06],[0x7fae3a,-.10],[0xd8563a,-.09]].forEach(([c,x],i)=>M.ball(x,y+(i===3?.115:.075),-.13+(i===2?.045:i===3?0:-.02),.036,.034,.036,c,g9.email,9));M.lathe(.30,y+.015,-.13,[[.06,0],[.075,.09],[.045,.17],[.050,.20],[.040,.20]],0x8a4a2c,g9.email,13);ring3(M,.375,y+.115,-.13,.040,.009,0x8a4a2c,g9.email,9,{rx:PI/2});M.lathe(.50,y+.015,-.13,[[.04,0],[.046,.11],[.038,.11]],0xb98350,g9.bois,10)}}
  M.cyl(0,-.300,-.055,.008,.008,1.02,fer29,g9.metal,6,{rz:PI/2});for(const [x,k] of [[-.28,0],[-.10,1],[.10,0],[.28,2]]){M.strand(courbe29([[x,-.296,-.055],[x,-.325,-.060],[x,-.335,-.052]]),()=>.004,fer29,g9.metal,4);if(k===0){M.box(x,-.42,-.052,.014,.17,.005,0xd07a42,g9.metal);M.ball(x,-.525,-.056,.038,.030,.020,0xd07a42,g9.metal,9)}else if(k===1){M.box(x,-.41,-.052,.012,.15,.005,0xa9b8cc,g9.metal);for(const q of [-1,0,1])M.box(x+q*.011,-.505,-.052,.005,.060,.004,0xa9b8cc,g9.metal)}else{M.box(x,-.40,-.052,.016,.13,.005,0xd07a42,g9.metal);M.lathe(x,-.52,-.056,[[.045,-.012],[.060,.030],[.054,.030]],0xd07a42,g9.metal,12)}}},{y:1.78}],
 livres:['Bibliothèque murale',58,'mur',M=>{const r=dice(19),W=1.24;M.box(0,.02,-.008,W,.74,.016,chenefonce9,11);for(const s of [-1,1]){M.box(s*W/2,.02,-.10,.034,.80,.20,chene9,3);M.ball(s*W/2,.445,-.10,.026,.026,.026,or29,g9.metal,8)}for(const y of [-.36,.02])ais9(M,W-.03,y,.21);ais9(M,W+.10,.415,.23);for(const s of [-1,1])console19(M,s*.44,-.385,.18)
   let x=rangLivres9(M,-.58,.20,-.345,-.115,r);M.lathe(.38,-.345,-.115,[[.06,0],[.06,.012],[.012,.020],[.012,.030],[.044,.055],[.040,.10],[.008,.122],[.040,.145],[.044,.19],[.012,.215],[.06,.225],[.06,.238]],0xd9a441,g9.metal,12);M.lathe(.38,-.315,-.115,[[.036,.02],[.034,.05],[.005,.094]],0xe8c98a,g9.mat,10);x=rangLivres9(M,-.26,.58,.036,-.115,r);for(let i=0;i<3;i++)M.at(-.44,.050+i*.044,-.115,.2*i-.15,()=>{M.box(0,0,0,.24-.02*i,.040,.17,reliures9[(i*3+1)%8],g9.cuir);M.box(0,0,-.004,.225-.02*i,.030,.17,0xf0e4c4,g9.mat,{skip:'b'})});M.ball(-.44,.215,-.115,.050,.050,.050,0x2f6f94,g9.email,12);M.lathe(-.44,.162,-.115,[[.034,0],[.012,.010],[.018,.018]],or29,g9.metal,9)},{y:1.80}],
 panoplie:['Panoplie d\u2019armes',90,'mur',M=>{const o=livery();plaqueEcu9(M,.80,.94,chenefonce9,0x22304e);for(const [q,z] of [[-1,-.066],[1,-.128]]){arme9(M,'sword',q*.355,.385,z,-q*.715,.76,{fin:.24});}
   M.cyl(0,.0,-.095,.115,.125,.12,chenefonce9,g9.bois,14,{rx:PI/2});for(const q of [-1,1])M.ball(q*.305,.385,-.042,.020,.020,.014,0xffd77a,g9.metal,9);M.at(0,-.045,-.142,0,()=>ecuMural9(M,.55,{...o,main:0xa8262a},{mi:false,croix:true}))},{y:1.86}],
 tapisserie:['Tapisserie du Premier-Duel',80,'mur',M=>tapisserie9(M,'duel',1.28,.948),{}],
 banniere:['Ta bannière',60,'mur',M=>banniere9(M,.76,1.19,0),{}],
 marine:['Tableau : le port, le soir',50,'mur',M=>tableau9(M,'port',1.02,.766,'or',{plaque:1}),{}],
 rival:['Portrait du Heaume Rouge',50,'mur',M=>tableau9(M,'rouge',.60,.80,'chene',{coins:false,plaque:1}),{}],
 bois:['Bois de cerf',70,'mur',M=>{plaqueEcu9(M,.42,.56);M.at(0,.02,-.06,0,()=>{const os=0xeadfc4;M.ball(0,.02,-.03,.072,.068,.066,os,g9.corne,13);M.ball(0,-.075,-.070,.040,.105,.044,os,g9.corne,11,{rx:-.28});M.ball(0,-.165,-.095,.026,.040,.028,os,g9.corne,9);for(const s of [-1,1]){M.ball(s*.043,-.018,-.076,.022,.025,.016,0x2a1c14,g9.mat,9);M.ball(s*.015,-.172,-.116,.009,.016,.008,0x2a1c14,g9.mat,6);M.lathe(s*.045,.075,-.028,[[.030,-.012],[.036,0],[.026,.014]],0x8a6a46,g9.corne,9,{rz:-s*.5})
    const P=[[s*.050,.085,-.03],[s*.13,.19,-.055],[s*.25,.29,-.085],[s*.34,.43,-.10],[s*.345,.60,-.075],[s*.29,.72,-.05]];M.strand(P,u=>.028-.020*u,0x8f6a45,g9.corne,8);for(const [i,x,y,z,l] of [[1,.09,.36,-.15,.017],[2,.17,.50,-.15,.016],[3,.44,.60,-.14,.015],[4,.44,.76,-.10,.012]]){const [a,b,c]=P[i];M.strand(courbe29([[a,b,c],[mix(a,s*x,.55),mix(b,y,.45),mix(c,z,.75)],[s*x,y,z]]),u=>l*(1-.86*u),0xa98358,g9.corne,6);M.ball(s*x,y,z,.004,.012,.004,0xf4ead2,g9.corne,5)}}})},{y:1.72}],
 portrait_toi:['Ton portrait en armure',140,'mur',M=>{broderie9.besoin.add('toi');tableau9(M,'toi',.69,.92,'or',{plaque:1})},{}],
 portrait_loup:['Portrait : le Loup',90,'mur',M=>tableau9(M,'loup',.62,.83,'noir',{plaque:1}),{}],
 portrait_acier:['Portrait : S\u0153ur Acier',90,'mur',M=>tableau9(M,'acier',.62,.83,'argent',{plaque:1}),{}],
 portrait_corbeau:['Portrait : le Corbeau bleu',90,'mur',M=>tableau9(M,'corbeau',.62,.83,'chene',{coins:false,plaque:1}),{}],
 portrait_alizee:['Portrait : Dame Alizée',90,'mur',M=>tableau9(M,'alizee',.62,.83,'or',{plaque:1}),{}],
 portrait_taureau:['Portrait : le Taureau d\u2019Ambre',85,'mur',M=>tableau9(M,'taureau',.52,.767,'rustique',{coins:false}),{}],
 portrait_braisou:['Petit portrait de Braisou',65,'mur',M=>tableau9(M,'braisou',.40,.536,'fin',{coins:false,cordon:.17}),{}],
 toile_phare:['Tableau : le phare au matin',60,'mur',M=>tableau9(M,'phare',.90,.676,'chene',{coins:false,plaque:1}),{}],
 toile_place:['Tableau : la grand-place',60,'mur',M=>tableau9(M,'place',.90,.676,'or',{plaque:1}),{}],
 toile_nuit:['Tableau : la rue, la nuit',60,'mur',M=>tableau9(M,'nuit',.90,.676,'argent',{plaque:1}),{}],
 toile_tournoi:['Grand tableau du Tournoi',120,'mur',M=>tableau9(M,'tournoi',1.42,1.067,'or',{cordon:.20,plaque:1}),{}],
 carte_pays:['Carte du pays',70,'mur',M=>rouleau9(M,'carte',1.20,.838),{}],
 carte_mers:['Carte des mers',80,'mur',M=>rouleau9(M,'mers',1.20,.838),{}],
 tenture_blason:['Grande tenture à ton blason',130,'mur',M=>banniere9(M,1.44,1.44,1),{}],
 miroir:['Grand miroir doré',160,'mur',M=>{const X=.36,Y=.60;M.box(0,0,-.006,2*X+.06,2*Y+.06,.010,0x5a4030,g9.bois,{skip:'f'});if(M.genreDe){M.color(0xffffff);M.mesure(X,Y);facette9(M,[[X,-Y,-.012],[-X,-Y,-.012],[-X,Y,-.012],[X,Y,-.012]],[0,0,-1],[[-X,-Y],[X,-Y],[X,Y],[-X,Y]],g9.glace);M.demi=0}else M.box(0,0,-.012,2*X,2*Y,.01,0xbfd4e4,0);moulure9(M,X,Y,'or');const e=large9('or');for(const sx of [-1,1])for(const sy of [-1,1])acanthe9(M,sx*(X+e*.6),sy*(Y+e*.6),-.072,-sx*(sy>0?PI/4:3*PI/4),1.15);for(const s of [-1,1])for(const q of [-1,1])acanthe9(M,s*(X+e*.62),q*.26,-.072,-s*PI/2,.62)
   M.at(0,Y+e+.02,-.03,0,()=>{for(let i=-3;i<=3;i++)M.ball(.030*i,.058+.034*cos(i*.42),-.014,.017,.055-.004*abs(i),.014,0xffc850,g9.metal,7,{rz:-i*.30});for(const s of [-1,1])M.strand(courbe29([[s*.06,.0,-.01],[s*.15,.034,-.02],[s*.235,.012,-.018],[s*.24,-.022,-.014],[s*.205,-.024,-.014],[s*.205,.0,-.016]]),u=>.019*(1-.5*u),0xf0b444,g9.metal,6);M.ball(0,.012,-.022,.030,.022,.018,0xffd77a,g9.metal,9)})},{y:1.74,miroir:[.36,.60,-.012]}],
 miroir_rond:['Miroir de sorcière',95,'mur',M=>{rondeur9(M,.20,'noir',30);if(M.genreDe){M.color(0xffffff);const f=M.n,n=24,m=5,R9=.205;M.mesure(.2,.2);for(let j=0;j<=m;j++)for(let i=0;i<=n;i++){const q=R9*j/m,h=tau*i/n,b=.055*(1-(j/m)**2);M.vert(sin(h)*q,cos(h)*q,-.012-b,sin(h)*q*2.7,cos(h)*q*2.7,-1,0,0,g9.metal)}M.demi=0;M.K.fill(1,f*3,M.n*3);for(let j=0;j<m;j++)for(let i=0;i<n;i++){const a=f+j*(n+1)+i,b=a+n+1;M.tri(a,b,b+1);M.tri(a,b+1,a+1)}}for(let i=0;i<20;i++){const h=i*tau/20,q=i%2?.415:.375;M.lathe(sin(h)*.300,cos(h)*.300,-.020,[[.014,0],[.010,(q-.300)*.55],[.0035,q-.300]],i%2?0xffc850:0xe0a03c,g9.metal,6,{rz:-h,sz:.6});if(i%2)M.ball(sin(h)*q,cos(h)*q,-.020,.013,.013,.011,0xffd77a,g9.metal,7)}cordon19(M,.12,.34,.20,0x3a5a8a,-.02)},{}],
 vitrail:['Vitrail du soleil',150,'mur',M=>{const R9=.40,pb=(P,r=.0075)=>M.strand(P,()=>r,0x2b2a30,g9.metal,5),verre=(P,c)=>{M.color(c);facette9(M,P.map(([x,y])=>[x,y,-.030]),[0,0,-1],P.map(([x,y])=>[x,y]),g9.verre)},pt=(r,h)=>[sin(h)*r,cos(h)*r],arc=(r,a,b,n)=>[...Array(n+1)].map((_,i)=>pt(r,mix(a,b,i/n)))
   for(let i=0;i<12;i++){const a=i*tau/12,b=a+tau/12,m=(a+b)/2;verre([pt(.115,a),pt(.115,b),pt(.285,m)],i%2?0xffb52a:0xff7a24);verre([pt(.115,b),pt(.285,m),pt(.285,m+tau/12)],[0x3f8fd8,0x2a6cc0][i%2]);verre([...arc(.285,m,m+tau/12,3),...arc(.385,m,m+tau/12,3).reverse()],[0xc8302c,0x2f9d68,0x8a4ab8][i%3]);pb([[...pt(.115,a),-.034],[...pt(.285,m),-.034]]);pb([[...pt(.115,b),-.034],[...pt(.285,m),-.034]]);pb([[...pt(.285,m),-.034],[...pt(.385,m),-.034]])}
   verre(arc(.115,0,tau,24).slice(0,-1),0xffd84a);for(const r of [.115,.285])pb([...arc(r,0,tau,26)].map(p=>[...p,-.034]),.0085);for(const s of [-1,1]){M.ball(s*.036,.022,-.036,.011,.015,.006,0x5a2c10,g9.mat,7)}pb([[-.045,-.026,-.036],[-.02,-.048,-.037],[.02,-.048,-.037],[.045,-.026,-.036]],.006);rondeur9(M,R9-.016,'fin',30);for(const s of [-1,1]){M.ball(s*.16,.62,-.012,.017,.017,.012,or29,g9.metal,8);chaine9b(M,s*.16,.385,.61,-.03,0x4a4652,.012)}},{}],
 lanterne_potence:['Lanterne à potence',35,'mur',M=>{M.box(0,.16,-.008,.075,.34,.016,fer29,g9.metal);for(const y of [.29,.03])vis9(M,0,y,-.018);M.strand(courbe29([[0,.27,-.012],[0,.30,-.10],[0,.29,-.22],[0,.25,-.30]]),()=>.011,fer29,g9.metal,6);M.strand(courbe29([[0,.06,-.012],[0,.13,-.05],[0,.21,-.13],[0,.275,-.17]]),()=>.008,fer29,g9.metal,6);M.strand(courbe29([[0,.25,-.30],[0,.285,-.335],[0,.31,-.315],[0,.295,-.295]]),()=>.008,fer29,g9.metal,5);M.at(0,-.02,-.30,0,()=>{M.cyl(0,.225,0,.005,.005,.10,fer29,g9.metal,5);M.lathe(0,0,0,[[.05,-.15],[.095,-.135],[.100,-.115]],fer29,g9.metal,6);M.lathe(0,0,0,[[.082,-.115],[.108,.075]],0xffcf86,g9.lueur,6,{glow:-.85});for(let i=0;i<6;i++){const h=tau*(i+.5)/6;M.strand([[sin(h)*.092,-.12,cos(h)*.092],[sin(h)*.119,.080,cos(h)*.119]],()=>.0065,fer29,g9.metal,4)}M.lathe(0,0,0,[[.135,.075],[.120,.095],[.045,.160],[.030,.180],[.036,.190],[0,.215]],fer29,g9.metal,6);M.ball(0,-.02,0,.020,.045,.020,0xfff0c0,0,7,{glow:-2.6})})},{y:2.05,lueur:[0,-.02,.95,0xffb060]}],
 torchere:['Torchère de fer',40,'mur',M=>{M.box(0,-.06,-.010,.11,.34,.020,fer29,g9.metal);M.box(0,-.06,-.020,.07,.28,.010,0x5a5662,g9.metal);for(const y of [.07,-.19])vis9(M,0,y,-.026,.014);for(const y of [.0,-.16])M.lathe(0,y,-.15,[[.034,-.012],[.044,0],[.034,.012]],fer29,g9.metal,11);for(const y of [.0,-.16])M.strand([[0,y,-.02],[0,y,-.12]],()=>.010,fer29,g9.metal,5);M.cyl(0,-.10,-.15,.018,.028,.42,0x6a4027,g9.bois,9);M.lathe(0,.10,-.15,[[.030,0],[.058,.05],[.078,.13],[.070,.13],[.034,.05]],fer29,g9.metal,10);for(let i=0;i<5;i++){const h=i*tau/5;M.strand(courbe29([[sin(h)*.060,.15,-.15+cos(h)*.060],[sin(h)*.082,.22,-.15+cos(h)*.082],[sin(h)*.072,.27,-.15+cos(h)*.072]]),()=>.0065,fer29,g9.metal,4)}M.ball(0,.20,-.15,.052,.045,.052,0x2a1a14,g9.mat,8)},{y:1.95,lueur:[0,.32,1.25,0xff8a3a],feu:[0,.215,-.15,.30]}],
 applique:['Applique aux trois chandelles',55,'mur',M=>{M.at(0,0,0,0,()=>{rondeur9(M,.085,'fin',22,1.25);M.ball(0,0,-.010,.088,.108,.020,0xf0b445,g9.metal,14);acanthe9(M,0,.175,-.03,0,1.1);acanthe9(M,0,-.175,-.03,PI,1.1)});for(const s of [-1,0,1]){const x=s*.20,z=s?-.17:-.24,y=s?.02:.08;M.strand(courbe29([[s*.02,-.03,-.03],[x*.5,-.12,z*.6],[x*.96,-.10,z],[x,y-.02,z]]),u=>.012-.004*u,0xe0a03c,g9.metal,7);if(s)M.ball(x*.62,-.125,z*.68,.018,.014,.018,0xffc850,g9.metal,7);bobeche9(M,x,y,z,0xf0b445,.042);bougie9(M,x,y+.018,z,.13)}},{y:1.95,lueur:[0,.17,1.0,0xffb060]}],
 etagere_coupes:['Étagère aux coupes',130,'mur',M=>{ais9(M,1.10,-.16,.22,noyer9);for(const s of [-1,1])console19(M,s*.42,-.188,.19,noyer9);M.box(0,.13,-.010,1.02,.56,.020,noyer9,11);M.box(0,.43,-.022,1.12,.050,.044,noyer9,3);acanthe9(M,0,.46,-.045,0,1.25);const coupe=(x,s,c,anses=true)=>M.at(x,-.145,-.115,0,()=>{M.box(0,.018,0,.10,.036,.10,0x2a2024,g9.bois);M.lathe(0,.036,0,[[.044,0],[.040,.010],[.012,.030],[.010,.062],[.018,.070],[.012,.080],[.050,.110],[.062,.165],[.060,.200],[.064,.205],[.056,.205],[.050,.15]],c,g9.metal,16);if(anses)for(const q of [-1,1])M.strand(courbe29([[q*.054,.225,0],[q*.095,.235,0],[q*.098,.185,0],[q*.052,.155,0]]),()=>.006,c,g9.metal,5);M.lathe(0,.150,0,[[.054,-.004],[.058,0],[.054,.004]],0xa8302a,g9.email,14)},{s});coupe(0,1.45,0xffcf5a);coupe(-.27,1.12,0xdde4ee);coupe(.27,1.12,0xd07a42);coupe(-.45,.80,0xffcf5a,false);coupe(.45,.80,0xdde4ee,false);for(const [x,c] of [[-.36,0x1f4d9c],[.36,0xa8262a]]){M.lathe(x,.24,-.030,[[.050,-.008],[.056,0],[.050,.008]],or29,g9.metal,14,{rx:PI/2});M.cyl(x,.24,-.028,.048,.048,.008,c,g9.email,14,{rx:PI/2});for(const s of [-1,1])M.sheet([[x+s*.006,.20,-.024],[x+s*.036,.20,-.024],[x+s*.050,.075,-.028],[x+s*.028,.090,-.028],[x+s*.010,.075,-.028]],c,g9.etoffe)}},{y:1.72}],
 etagere_fioles:['Étagère d\u2019apothicaire',75,'mur',M=>{const r=dice(47),W=.92;M.box(0,0,-.008,W,.70,.016,0x4f6a55,11);for(const s of [-1,1])M.box(s*W/2,0,-.085,.030,.74,.17,0x5f7f66,3);for(const y of [-.35,-.11,.13])M.box(0,y,-.085,W-.03,.022,.165,0x5f7f66,3);ais9(M,W+.08,.36,.20,0x5f7f66);const fiole=(x,y,s,c,k)=>{M.at(x,y,-.095,0,()=>{if(k===0)M.lathe(0,0,0,[[.026,0],[.034,.012],[.034,.075],[.012,.100],[.012,.120],[.016,.124]],c,g9.email,11);else if(k===1)M.lathe(0,0,0,[[.018,0],[.042,.032],[.040,.055],[.011,.085],[.011,.118],[.015,.122]],c,g9.email,12);else M.lathe(0,0,0,[[.034,0],[.036,.070],[.028,.082],[.030,.090]],c,g9.email,12);if(k<2)M.cyl(0,.128,0,.011,.012,.020,0xb98350,g9.bois,7);else M.lathe(0,.090,0,[[.034,0],[.030,.010],[.010,.014],[.008,.024],[0,.028]],0xe8dcc0,g9.email,10);M.box(0,.045,-.0345,.030,.024,.003,0xf3e2bd,g9.mat,{skip:'b'})},{s})};const C=[0x2f6a4a,0x7a2a3a,0x28508a,0xb06a24,0x5a3a7a,0xe8dcc0,0x3f6f9a];for(const y of [-.339,-.099,.141])for(let i=0;i<6;i++){const x=-.36+i*.144+r(-.022,.022);fiole(x,y,r(.98,1.35),C[floor(r(7))],floor(r(3)))}M.ball(.30,.415,-.095,.045,.040,.045,0xeadfc4,g9.corne,10);for(const s of [-1,1])M.ball(.30+s*.016,.418,-.134,.010,.012,.006,0x241810,g9.mat,6);for(let i=0;i<5;i++)M.at(-.24,.382+i*.0,-.095,0,()=>M.strand(courbe29([[0,0,0],[.02*sin(i*1.3),.07,.02*cos(i*1.3)],[.06*sin(i*1.3),.12+.01*i,.05*cos(i*1.3)]]),()=>.003,0x5f8f3f,g9.feuille,4));for(let i=0;i<11;i++)foliole9(M,-.24+.05*sin(i*2.4),.43+.008*i,-.095+.03*cos(i*2.4),i*2.4,.060,.016,i%2?0x5f9a45:0x7fae5a);M.lathe(-.24,.375,-.095,[[.030,0],[.042,.040],[.046,.044],[.036,.044]],0xb9603c,g9.mat,12);vis9(M,-.42,-.30);vis9(M,.42,-.30)},{y:1.80}],
 ecu_mural:['Ton écu au mur',70,'mur',M=>{ecuMural9(M,.86,livery());M.strand(courbe29([[-.20,.50,-.05],[-.10,.60,-.03],[0,.66,-.02],[.10,.60,-.03],[.20,.50,-.05]]),()=>.010,0x5a2f20,g9.cuir,6);M.ball(0,.665,-.022,.018,.018,.016,or29,g9.metal,8)},{}],
 haches:['Haches croisées',75,'mur',M=>{const o=livery();M.cyl(0,.02,-.014,.24,.24,.028,noyer9,g9.bois,26,{rx:PI/2});arme9(M,'axe',.20,-.38,-.070,PI-.46,.56);arme9(M,'axe',-.20,-.38,-.052,PI+.46,.56);M.at(0,.0,-.075,0,()=>{M.lathe(0,0,0,[[.165,0],[.150,.016],[.10,.034],[.045,.050],[.030,.066],[0,.074]],o.main,g9.email,20,{rx:-PI/2});ring3(M,0,0,-.004,.165,.013,0xf0b445,g9.metal,22,{rx:PI/2});for(let i=0;i<8;i++){const h=i*PI/4;M.ball(sin(h)*.128,cos(h)*.128,-.028,.011,.011,.009,0xffd77a,g9.metal,6)}M.ball(0,0,-.062,.036,.036,.022,0xf0b445,g9.metal,10)})},{y:1.85}],
 lances:['Lances de tournoi',65,'mur',M=>{const o=livery();for(const [s,c,z] of [[-1,o.main,-.150],[1,o.two,-.100]])M.at(0,0,z,0,()=>{const n=14;for(let i=0;i<n;i++)M.cyl(0,-.78+i*1.56/n+.056,0,.018+.012*(1-i/n),.017+.012*(1-(i+1)/n),1.57/n,i%2?c:0xf6ead0,g9.bois,9,{open:true});M.lathe(0,.78,0,[[.017,0],[.030,.012],[.012,.030],[.018,.045],[0,.075]],0xd6e2f0,g9.metal,9);M.lathe(0,-.52,0,[[.030,0],[.095,.030],[.070,.055],[.028,.120]],0xf0b445,g9.metal,14);M.cyl(0,-.68,0,.024,.022,.16,0x5a2f20,g9.cuir,9)},{rz:s*.60});M.sheet([[-.44,.60,-.150],[-.40,.42,-.150],[-.70,.40,-.158],[-.60,.47,-.155],[-.72,.53,-.158]].reverse(),o.main,g9.etoffe);M.sheet([[.44,.60,-.100],[.72,.53,-.108],[.60,.47,-.105],[.70,.40,-.108],[.40,.42,-.100]].reverse(),o.two,g9.etoffe);for(const y of [0])M.lathe(0,y,-.125,[[.050,-.030],[.062,0],[.050,.030]],0x5a2f20,g9.cuir,12,{rx:PI/2});M.box(0,.0,-.012,.17,.17,.024,noyer9,g9.bois,{rz:PI/4});M.cyl(0,0,-.055,.022,.018,.08,fer29,g9.metal,9,{rx:PI/2})},{y:1.80}],
 tete_dragon:['Tête de dragon des marais',260,'mur',M=>dragonMural9(M),{y:1.86}],
 hure:['Hure de sanglier',95,'mur',M=>{plaqueEcu9(M,.50,.62);const p=0x5a4030,f=0x3a2820;M.at(0,.0,-.072,0,()=>{M.ball(0,.02,-.06,.150,.165,.13,p,g9.velours,16,{bump:.05});M.ball(0,-.035,-.20,.100,.098,.13,p,g9.velours,14,{bump:.03});M.ball(0,-.055,-.315,.066,.058,.055,0x7a5a48,g9.cuir,12);M.cyl(0,-.052,-.362,.052,.050,.022,0xa87864,g9.cuir,14,{rx:PI/2});for(const s of [-1,1]){M.ball(s*.019,-.050,-.375,.011,.014,.006,0x2a1814,g9.mat,7);M.ball(s*.075,.050,-.150,.021,.021,.016,0x1a100c,g9.email,9);M.ball(s*.068,.055,-.166,.006,.006,.004,0xffffff,0,5,{glow:-.6});M.ball(s*.080,.080,-.138,.034,.014,.024,f,g9.velours,7,{rz:-s*.35});M.ball(s*.115,.150,-.05,.040,.075,.018,f,g9.velours,9,{rz:-s*.55,rx:-.3});M.strand(courbe29([[s*.060,-.095,-.27],[s*.098,-.085,-.300],[s*.108,-.030,-.305],[s*.092,.012,-.300]]),u=>.015*(1-.82*u),0xf4ead2,g9.corne,7)}M.ball(0,-.115,-.235,.062,.030,.080,0x6a4a3a,g9.velours,10);for(let i=0;i<15;i++){const u=i/14,y=.165+.02*sin(u*3)-.10*u*u,z=.03-.20*u;M.strand([[0,y-.02,z],[.010*sin(i*2),y+.055*(1-.5*u),z+.030]],q=>.011*(1-.8*q),f,g9.velours,4)}})},{y:1.80}],
 espadon:['Espadon naturalisé',110,'mur',M=>{M.lathe(0,0,.0,[[0,-.036],[.46,-.036],[.50,-.018],[.50,0]],noyer9,g9.bois,28,{rx:PI/2,sz:.42});M.lathe(0,0,0,[[0,-.068],[.058,-.068],[.076,-.034]],noyer9,g9.bois,20,{rx:PI/2});M.at(0,.0,-.100,PI/2,()=>{for(const i of [0,4,8])M.m[i]*=.52;sculptFish(M,'espadon')},{s:.92});  M.box(0,-.165,-.045,.24,.040,.010,0xf0b444,g9.metal)},{y:1.95}],
 gouvernail:['Roue de gouvernail',60,'mur',M=>{const c=0x8a5530;rondeur9(M,.245,'rustique',26);for(const [r,z] of [[.285,-.034]])for(let i=0;i<8;i++){const h=i*PI/4+PI/8;M.ball(sin(h)*r,cos(h)*r,z,.012,.012,.008,or29,g9.metal,6)}for(let i=0;i<8;i++){const h=i*PI/4;M.at(0,0,-.036,0,()=>{M.lathe(0,.05,0,[[.017,0],[.013,.05],[.019,.08],[.012,.11],[.014,.20]],c,g9.bois,8);M.lathe(0,.335,0,[[.013,0],[.012,.02],[.020,.055],[.017,.095],[0,.112]],c,g9.bois,8)},{rz:h})}M.lathe(0,0,-.012,[[.078,0],[.078,.040],[.060,.052],[.030,.052],[.030,.064],[0,.066]],c,g9.bois,18,{rx:-PI/2});M.cyl(0,0,-.080,.026,.022,.014,0xf0b445,g9.metal,12,{rx:PI/2});ring3(M,0,0,-.058,.062,.006,0xf0b445,g9.metal,18,{rx:PI/2})},{}],
 cor:['Cor de chasse',45,'mur',M=>{const L=[];for(let i=0;i<=20;i++){const u=i/20,a=-2.35+u*3.7,r=.245-.03*u;L.push([sin(a)*r*1.12,-cos(a)*r-.02,-.055-.02*sin(u*3)])}M.strand(L,u=>.012+.052*u*u,0xe8d8b4,g9.corne,10);for(const u of [2,10,18]){const p=L[u],q=L[u+1],a=atan2(q[0]-p[0],q[1]-p[1]);M.at(...p,0,()=>M.lathe(0,0,0,[[.016+.052*(u/20)**2,-.012],[.022+.054*(u/20)**2,0],[.016+.052*(u/20)**2,.012]],0xf0b445,g9.metal,11),{rz:-a})}{const p=L.at(-1),o=L.at(-2),a=atan2(p[0]-o[0],p[1]-o[1]);M.at(...p,0,()=>{M.lathe(0,0,0,[[.064,-.01],[.078,.008],[.066,.014]],0xf0b445,g9.metal,14);M.disc(0,.004,0,.060,0x2a1a12,g9.mat,14)},{rz:-a})}M.strand([L[3],[-.10,.20,-.03],[0,.345,-.022],[.12,.18,-.03],L[17]],()=>.008,0x7a2420,g9.cuir,6,{flat:1.8});M.ball(0,.352,-.022,.017,.017,.015,or29,g9.metal,8);gland9(M,-.03,.10,-.075,0xa8302a,1.1);gland9(M,.02,.075,-.080,0xa8302a,1.1);M.strand(courbe29([[0,.345,-.03],[-.02,.22,-.07],[-.03,.11,-.075]]),()=>.005,0xa8302a,g9.etoffe,5);M.strand(courbe29([[0,.345,-.03],[.015,.2,-.075],[.02,.085,-.080]]),()=>.005,0xa8302a,g9.etoffe,5)},{}],
 luth_mur:['Luth au clou',65,'mur',M=>{M.at(0,-.10,-.165,0,()=>{{const L=9,m=10,r=(v,a)=>[sin(a)*.170*sin(v)**.72*(1+.10*cos(v)),-.02-.223*cos(v),.004+cos(a)*.145*sin(v)**.72];for(let i=0;i<L;i++){const a0=-PI/2+PI*i/L,a1=a0+PI/L,am=(a0+a1)/2;M.color(i%2?0xa8642c:0x7a4420);const f=M.n;for(let j=0;j<=m;j++){const v=PI*j/m;for(const a of [a0,a1]){const p=r(v,a);M.vert(...p,sin(mix(a,am,.55))*sin(v),-cos(v)*.75,cos(mix(a,am,.55))*sin(v),v*.2,(a-am)*.15,g9.bois)}}for(let j=0;j<m;j++){const q=f+j*2;M.tri(q,q+1,q+3);M.tri(q,q+3,q+2)}}}M.ball(0,-.02,-.004,.172,.225,.022,0xe9c98a,g9.bois,18);M.cyl(0,.02,-.028,.048,.048,.004,0x3a2216,g9.mat,18,{rx:PI/2});for(let i=0;i<6;i++){const h=i*PI/6;M.box(0,.02,-.031,.092,.006,.003,0x9a6a3c,g9.bois,{rz:h})}ring3(M,0,.02,-.030,.050,.004,or29,g9.metal,18,{rx:PI/2});M.box(0,.345,-.012,.050,.32,.022,0x3a2216,g9.bois);M.box(0,.53,.022,.056,.12,.020,0x3a2216,g9.bois,{rx:.95});for(let i=0;i<6;i++)M.box(-.0175+i*.007,.17,-.036,.0016,.64,.0016,0xfff4dc,g9.metal);M.box(0,-.135,-.030,.105,.014,.012,0x3a2216,g9.bois);for(let i=0;i<8;i++)M.box(0,.24+i*.032,-.025,.052,.003,.003,0xf0e2c0,g9.corne);for(let i=0;i<6;i++)M.ball((i%2?1:-1)*.042,.510+.012*i,.014+.015*i,.014,.006,.006,0xeadfc4,g9.corne,6)});M.strand(courbe29([[0,.40,-.15],[.02,.50,-.07],[0,.53,-.03],[-.02,.50,-.07],[0,.40,-.15]]),()=>.005,0xa83a34,g9.etoffe,5);M.ball(0,.53,-.018,.015,.015,.013,or29,g9.metal,7)},{}],
 couronne_fleurs:['Couronne de fleurs',28,'mur',M=>{const r=dice(12);for(let k=0;k<3;k++){const L=[];for(let i=0;i<=26;i++){const a=i*tau/26;L.push([sin(a)*(.20+.012*sin(a*5+k*2.1)),cos(a)*(.20+.012*sin(a*5+k*2.1)),-.040+.012*cos(a*5+k*2.1)])}M.strand(L,()=>.008,0x6a4a30,g9.corne,5)}for(let i=0;i<58;i++){const a=i*tau/58*3.02,q=.20+r(-.035,.035);foliole9(M,sin(a)*q,cos(a)*q,-.045-r(.02),a+PI/2+r(-.8,.8),r(.055,.085),.017,[0x5f8f3f,0x7dab49,0x4f7f38,0x8fae5a][i%4])}const C=[0xe8485f,0xf6c244,0xffffff,0xf59ab8,0x8a5fc9];for(let i=0;i<13;i++){const a=i*tau/13+.2,q=.20+r(-.02,.02);fleur9(M,sin(a)*q,cos(a)*q,-.070,i%3?.022:.034,C[i%5])}for(const s of [-1,1]){M.ball(s*.045,-.205,-.075,.042,.026,.014,0xa8302a,g9.velours,8,{rz:s*.35});M.sheet([[s*.006,-.21,-.070],[s*.042,-.21,-.070],[s*.080,-.37,-.055],[s*.050,-.355,-.055],[s*.030,-.375,-.055]],0xa8302a,g9.etoffe)}M.ball(0,-.205,-.080,.018,.018,.014,0xc23a34,g9.velours,7);cordon19(M,.06,.205,.10,0xa8302a,-.03)},{}],
 herbes_seches:['Bouquets à sécher',18,'mur',M=>{const r=dice(29);M.cyl(0,.24,-.055,.016,.016,1.02,chenefonce9,g9.bois,8,{rz:PI/2});for(const s of [-1,1]){M.box(s*.42,.24,-.022,.036,.10,.044,chenefonce9,g9.bois);M.ball(s*.52,.24,-.055,.022,.022,.022,chene9,g9.bois,8)}[[-.32,0x8f9a5a,0x8a6fc0],[-.11,0xa8a060,0xe0b45a],[.11,0x7f9a55,0xc86a5a],[.32,0x9aa06a,0xf0e6d0]].forEach(([x,c,f],k)=>{corde29(M,[[x,.23,-.055],[x,.16,-.058]],.005);M.lathe(x,.145,-.058,[[.014,-.016],[.019,0],[.014,.016]],0xc9a56b,g9.etoffe,8);for(let i=0;i<11;i++){const a=i*2.4,q=.018+.0075*i,X=x+sin(a)*q*1.1,Z=-.060+cos(a)*q*.55-.012,Y=-.14-r(.09);M.strand(courbe29([[x+sin(a)*.006,.19,-.058],[mix(x,X,.5),.03,mix(-.058,Z,.6)],[X,Y,Z]]),()=>.0032,c,g9.feuille,4);if(k%2)M.ball(X,Y-.012,Z,.013,.022,.013,f,g9.velours,5);else for(let j=0;j<3;j++)M.ball(X+.004*sin(j*2),Y+.012-j*.020,Z,.0085,.013,.0085,f,g9.velours,4)}for(let i=0;i<7;i++){const a=i*.9+k;foliole9(M,x+sin(a)*.03,.06-.03*(i%3),-.075,PI+sin(a)*.6,.075,.013,c)}})},{y:2.0}],
 geranium:['Géranium au mur',24,'mur',M=>{const r=dice(37);M.lathe(0,-.02,-.15,[[.128,-.010],[.140,0],[.128,.010]],fer29,g9.metal,16);M.strand(courbe29([[0,-.02,-.02],[0,-.06,-.02],[0,-.16,-.012]]),()=>.010,fer29,g9.metal,5);M.strand(courbe29([[0,-.16,-.014],[0,-.10,-.06],[0,-.035,-.045]]),()=>.007,fer29,g9.metal,5);vis9(M,0,-.03,-.010);vis9(M,0,-.15,-.018);M.lathe(0,-.20,-.15,[[.080,0],[.112,.17],[.132,.185],[.136,.225],[.120,.225],[.105,.20]],0xb9603c,g9.mat,18);M.disc(0,.015,-.15,.112,0x3a2618,g9.mat,14);for(let i=0;i<17;i++){const a=i*2.4,q=.03+.0065*i,X=sin(a)*q*1.25,Z=-.15+cos(a)*q*.95,Y=.10+r(.10)-.006*i;M.strand(courbe29([[sin(a)*.02,.01,-.15+cos(a)*.02],[X*.6,Y*.7,mix(-.15,Z,.6)],[X,Y,Z]]),()=>.004,0x5f8f3f,g9.feuille,4);M.ball(X,Y,Z-.004,.034,.010,.032,i%2?0x5f9a45:0x79ad52,g9.feuille,8,{rx:.5*cos(a),rz:-.5*sin(a)})}for(let i=0;i<7;i++){const a=i*2.4+.8,q=.045+.012*i,X=sin(a)*q,Z=-.16+cos(a)*q*.7,Y=.21+r(.06);M.strand([[X*.4,.06,-.15],[X,Y,Z]],()=>.003,0x6f9a45,g9.feuille,4);for(let j=0;j<6;j++){const b=j*1.05;M.ball(X+.017*sin(b),Y+.010+.008*(j%2),Z+.017*cos(b),.013,.012,.013,i%3?0xe8402e:0xf07a8a,g9.velours,5)}}},{y:1.75}],
 fer_cheval:['Fer porte-bonheur',8,'mur',M=>{const L=[];for(let i=0;i<=16;i++){const a=-2.45+4.9*i/16;L.push([sin(a)*.088*(1-.10*abs(a)/2.45),-cos(a)*.105,-.014])}M.strand(L,u=>.017-.006*abs(u-.5)*2,0x7f8a9c,g9.metal,6,{flat:.55});for(const i of [3,5,7,9,11,13]){const [x,y]=L[i];M.box(x,y,-.024,.009,.009,.006,0x3a3640,g9.metal,{rz:.4*i})}M.strand(courbe29([[-.020,.155,-.012],[0,.185,-.014],[.020,.155,-.012]]),()=>.003,0xa83a34,g9.etoffe,4);M.ball(0,.188,-.014,.011,.011,.010,or29,g9.metal,7);for(const s of [-1,1]){M.ball(s*.018,.150,-.020,.018,.011,.006,0xa8302a,g9.velours,6,{rz:s*.4});M.strand([[s*.004,.150,-.018],[s*.020,.095,-.016]],()=>.005,0xa8302a,g9.etoffe,4,{flat:1.8})}},{}],
 masques:['Masques de fête',50,'mur',M=>{const visage=(x,y,s,c,c2,rire,plumes)=>M.at(x,y,0,0,()=>{const f=M.n,n=16,m=9;M.color(c);for(let j=0;j<=m;j++)for(let i=0;i<=n;i++){const v=j/m,h=tau*i/n,q=.115*v,X=sin(h)*q,Y=cos(h)*q*1.22,z=-.060*sqrt(max(0,1-v*v))-.012;M.vert(X,Y,z,sin(h)*v,cos(h)*v*.82,-sqrt(max(.04,1-v*v)),X,Y,g9.email)}for(let j=0;j<m;j++)for(let i=0;i<n;i++){const a=f+j*(n+1)+i,b=a+n+1;if(j)M.tri(a,b+1,a+1);M.tri(a,b,b+1)}for(const q of [-1,1]){M.ball(q*.042,.026,-.060,.024,.014,.008,0x1c1210,g9.mat,9,{rz:q*(rire?-.28:.32)});M.strand(courbe29([[q*.018,.052,-.069],[q*.042,.066,-.064],[q*.070,.056,-.052]]),()=>.0055,c2,g9.metal,5);M.ball(q*.060,-.020,-.058,.016,.012,.006,c2,g9.email,7)}M.ball(0,-.002,-.082,.013,.030,.018,c,g9.email,8);M.strand((rire?[[-.045,-.050],[-.024,-.074],[0,-.080],[.024,-.074],[.045,-.050]]:[[-.042,-.082],[-.022,-.066],[0,-.062],[.022,-.066],[.042,-.082]]).map(([a,b])=>[a,b,-.064+abs(a)*.25]),u=>.010-.007*abs(u-.5)*2,0x5a1418,g9.mat,6);M.strand([...Array(21)].map((_,i)=>{const h=tau*i/20;return [sin(h)*.117,cos(h)*.117*1.22,-.014]}),()=>.0075,c2,g9.metal,5);plumes.forEach((p,i)=>{const a=(i-(plumes.length-1)/2)*.36;for(const [k,l,w] of [[0,.24,.036],[.5,.17,.026]])foliole9(M,sin(a+k*.2)*.115,cos(a+k*.2)*.135,-.016-.010*k,a+k*.35,l,w,k?mixColor(p,0xffffff,.25):p,.25)})},{s});visage(.155,.05,1.05,0xf6ead0,0xf0b445,true,[0xa8302a,0xe8703a,0xf6c244,0xe8703a,0xa8302a]);visage(-.155,-.05,1.05,0x2a4a8a,0xdde4ee,false,[0x2f7391,0x7fd0e0,0xffffff,0x7fd0e0,0x2f7391]);for(const [x,y,c] of [[.27,-.06,0xa8302a],[.05,-.10,0xf6c244],[-.05,-.20,0x7fd0e0],[-.27,-.16,0x2f7391]])M.strand(courbe29([[x,y,-.012],[x+.02,y-.10,-.022],[x-.01,y-.20,-.014],[x+.015,y-.28,-.018]]),()=>.0085,c,g9.etoffe,5,{flat:.3})},{}],
 porte_clefs:['Tableau de clefs',14,'mur',M=>{M.box(0,.05,-.012,.62,.17,.024,chene9,g9.bois);if(M.genreDe)M.at(0,.05,-.006,0,()=>moulure9(M,.30,.075,'fin'));for(let i=0;i<5;i++){const x=-.23+i*.115;M.strand(courbe29([[x,.045,-.026],[x,.035,-.050],[x,.050,-.060]]),()=>.005,0xf0b445,g9.metal,5);if(i===3)continue;M.at(x,.020,-.050,0,()=>{const c=[0xf0b445,0x8f9aac,0xd07a42,0,0x8f9aac][i],h=.13+.02*(i%3);ring3(M,0,-.016,0,.022,.005,c,g9.metal,11,{rx:PI/2});M.cyl(0,-.040-h/2,0,.006,.006,h,c,g9.metal,6);for(const q of [0,1])M.box(-.014,-.040-h+.012+q*.022,0,.026,.010,.007,c,g9.metal);M.lathe(0,-.042,0,[[.006,-.006],[.011,0],[.006,.006]],c,g9.metal,7)},{rz:.12*(i%2?1:-1)})}},{}],
 guirlande_mur:['Guirlande de fanions',30,'mur',M=>{const o=livery(),C=[o.main,o.two,o.hem,0xf6ead0],L=[];for(let i=0;i<=30;i++){const u=i/30,x=1.0-2*u,s=abs(((u*2)%1)-.5)*2;L.push([x,.15-.19*(1-s*s),-.030])}M.strand(L,()=>.006,0xc9a56b,g9.etoffe,5);for(let i=0;i<14;i++){const u=(i+.5)/14*30,k=floor(u),[x,y]=[0,1].map(q=>mix(L[k][q],L[k+1][q],u%1)),a=atan2(L[k+1][1]-L[k][1],L[k][0]-L[k+1][0]);M.at(x,y,-.032,0,()=>{M.color(C[i%4]);for(const [z,n] of [[0,-1],[.003,1]])facette9(M,[[.060,0,z],[-.060,0,z],[-.052,-.06,z-.008],[0,-.165,z-.014],[.052,-.06,z-.008]],[0,0,n],[[.06,0],[-.06,0],[-.05,-.06],[0,-.165],[.05,-.06]],g9.etoffe);M.box(0,-.006,-.002,.120,.014,.006,i%4===2?o.main:o.hem,g9.etoffe)},{rz:a})}for(const x of [-1,0,1]){M.ball(x,.155,-.020,.017,.017,.015,or29,g9.metal,8);for(const s of [-1,1])M.ball(x+s*.028,.155,-.034,.026,.017,.008,0xa8302a,g9.velours,7,{rz:s*.35})}},{y:2.45}],
 cadran_mural:['Cadran solaire de façade',60,'mur',M=>{M.box(0,0,-.018,.66,.70,.036,0xd9c3a2,g9.pierre);if(M.genreDe){M.ornement=0;moulure9(M,.31,.33,'rustique')}M.lathe(0,-.02,-.037,[[.225,-.004],[.235,0],[.225,.004]],0xb07c2a,g9.metal,28,{rx:PI/2});for(let i=0;i<13;i++){const a=-PI/2+PI*i/12;M.box(sin(a)*.20,-.02-cos(a)*.20,-.038,.010,i%3?.034:.058,.005,i%3?0x5a3a26:0xa83a34,g9.mat,{rz:-a+PI})}M.ball(0,.19,-.040,.055,.055,.014,0xf0b445,g9.metal,14);for(let i=0;i<12;i++){const a=i*tau/12;M.box(sin(a)*.088,.19+cos(a)*.088,-.038,.012,.040,.008,i%2?0xf0b445:0xe0803a,g9.metal,{rz:-a})}M.sheet([[0,-.02,-.036],[0,.10,-.036],[0,-.02,-.20]],0xb07c2a,g9.metal);M.strand([[0,.10,-.038],[0,-.02,-.20]],()=>.007,0xf0b445,g9.metal,5)},{dehors:true}],
 nichoir:['Nichoir aux mésanges',22,'mur',M=>{M.box(0,-.02,-.10,.20,.26,.17,0xa9713f,g9.planche);for(const s of [-1,1])M.at(s*.075,.155,-.10,0,()=>M.box(0,0,0,.20,.018,.24,0x7a3a2c,g9.planche,{rz:0}),{rz:-s*.72});M.cyl(0,.03,-.186,.030,.030,.006,0x1c120c,g9.mat,14,{rx:PI/2});ring3(M,0,.03,-.187,.032,.006,0xcfa568,g9.bois,14,{rx:PI/2});M.cyl(0,-.045,-.215,.006,.006,.07,0x6a4a30,g9.bois,6,{rx:PI/2});M.at(.0,-.012,-.232,0,()=>{M.ball(0,0,0,.024,.022,.032,0xf2d24a,g9.velours,9);M.ball(0,.026,-.016,.018,.017,.018,0x2a3a5a,g9.velours,9);for(const s of [-1,1]){M.ball(s*.011,.025,-.026,.008,.008,.006,0xf6f2e8,g9.velours,6);M.ball(s*.011,.028,-.031,.003,.003,.002,0x111111,g9.email,5);M.ball(s*.022,.002,.006,.008,.014,.026,0x4a6fa0,g9.velours,7)}M.lathe(0,.024,-.034,[[.005,0],[0,.012]],0x2a2420,g9.corne,5,{rx:-PI/2});M.box(0,.004,.040,.014,.005,.040,0x3a5a8a,g9.velours,{rx:.35})});M.box(0,-.02,-.007,.075,.44,.014,0x7a5a3a,g9.bois);vis9(M,0,.18,-.016);vis9(M,0,-.22,-.016)},{y:1.72,dehors:true}],
 horloge_dragon:['Horloge au dragon',170,'mur',M=>{const c=noyer9;M.box(0,.06,-.075,.40,.44,.15,c,g9.planche);for(const s of [-1,1]){M.at(s*.115,.355,-.085,0,()=>M.box(0,0,0,.36,.028,.23,0x4a2c1c,g9.planche),{rz:-s*.62});M.lathe(s*.185,.06,-.160,[[.016,-.20],[.012,-.17],[.020,-.13],[.011,-.06],[.013,.12],[.021,.16],[.014,.19]],chene9,g9.bois,8)}M.color(c);facette9(M,[[.20,.28,-.150],[-.20,.28,-.150],[0,.425,-.150]],[0,0,-1],[[-.2,0],[.2,0],[0,.14]],g9.bois);M.box(0,-.175,-.085,.46,.034,.18,0x4a2c1c,g9.bois);acanthe9(M,0,.36,-.158,0,1.15);M.at(0,.06,-.152,0,()=>{M.cyl(0,0,-.003,.145,.145,.008,0xf6ead0,g9.email,28,{rx:PI/2});rondeur9(M,.142,'fin',28);for(let i=0;i<12;i++){const a=i*PI/6;M.box(sin(a)*.117,cos(a)*.117,-.010,i%3?.008:.013,i%3?.022:.032,.003,0x2a1c18,g9.mat,{rz:-a})}});M.ball(0,.44,-.10,.020,.026,.020,or29,g9.metal,8);for(const s of [-1,1]){const y=s>0?-.42:-.52;M.cyl(s*.085,(y-.19)/2+.02,-.095,.003,.003,-.19-y+.04,0xf0b445,g9.metal,4);M.lathe(s*.085,y-.10,-.095,[[.010,0],[.022,.012],[.018,.045],[.024,.085],[.012,.100],[.004,.110]],0x7a5236,g9.bois,9)}},{y:1.90,vivant:'horloge'}],
 lustre:['Lustre de cristal',140,'plafond',M=>{const y=-.66,o=0xf0b445;M.cyl(0,-.10,0,.008,.008,.20,o,g9.metal,6);M.lathe(0,y,0,[[0,-.13],[.020,-.115],[.032,-.09],[.016,-.06],[.052,-.015],[.066,.03],[.034,.085],[.020,.13],[.030,.17],[.052,.21],[.026,.25],[.014,.33],[.026,.36],[.012,.40],[.010,.46]],o,g9.metal,14);M.ball(0,y-.165,0,.030,.036,.030,0xeaf6ff,g9.metal,9)
   const pend=(x,Y,z,s)=>{M.lathe(x,Y,z,[[0,-.050*s],[.012*s,-.026*s],[.007*s,-.004*s],[0,.004*s]],0xf4fbff,g9.metal,5);},file=(a,b,n,f)=>{for(let i=0;i<=n;i++){const u=i/n;M.ball(mix(a[0],b[0],u),mix(a[1],b[1],u)-f*sin(PI*u),mix(a[2],b[2],u),.0085,.0085,.0085,i%2?0xf4fbff:0xc6e2ff,i%2?g9.metal:0,4,i%2?{}:{glow:-.55})}},E=[]
   for(let i=0;i<8;i++){const h=i*PI/4,r=i%2?.30:.44,Y=y+(i%2?.18:.05),x=sin(h)*r,z=cos(h)*r;M.strand(courbe29([[sin(h)*.04,y+(i%2?.16:.02),cos(h)*.04],[x*.42,y+(i%2?.06:-.09),z*.42],[x*.80,Y-.085,z*.80],[x,Y-.045,z],[x,Y,z]]),u=>.011-.004*u,o,g9.metal,6);M.ball(x*.42,y+(i%2?.06:-.09),z*.42,.013,.013,.013,0xffd77a,g9.metal,6);bobeche9(M,x,Y+.008,z,o,.040);bougie9(M,x,Y+.026,z,.10,.014);for(let k=0;k<3;k++){const a=k*tau/3+h;pend(x+.036*sin(a),Y-.004,z+.036*cos(a),.85)}E.push([x,Y,z])}
   for(let i=0;i<8;i+=2){const a=E[i],b=E[(i+2)%8];file([a[0],a[1]-.02,a[2]],[b[0],b[1]-.02,b[2]],9,.10)}for(let i=1;i<8;i+=2)file([E[i][0],E[i][1]-.01,E[i][2]],[0,y+.38,0],7,.045);for(let i=0;i<8;i++){const h=i*PI/4+.2;pend(.056*sin(h),y-.01,.056*cos(h),1.15)}},{lueur:1,balance:.012}],
 jambons:['Jambons et tresses d\u2019ail',35,'plafond',M=>{M.cyl(0,-.16,0,.020,.020,1.10,chenefonce9,g9.bois,9,{rz:PI/2});for(const s of [-1,1]){corde29(M,[[s*.03,-.02,0],[s*.46,-.15,0]],.007);M.ball(s*.555,-.16,0,.026,.026,.026,chene9,g9.bois,8)}const jam=(x,s,c)=>{corde29(M,[[x,-.15,0],[x,-.24,0]],.005);M.at(x,-.24,0,.5*s,()=>{M.lathe(0,-.44,0,[[0,0],[.060,.012],[.098,.055],[.122,.150],[.098,.255],[.050,.335],[.030,.385],[.034,.425],[.022,.44]],c,g9.email,16,{sz:.70});M.ball(0,-.335,-.058,.070,.100,.034,0xeec09e,g9.cuir,11);M.ball(0,-.345,-.088,.020,.026,.010,0xf6ead2,g9.corne,8);M.lathe(0,-.045,0,[[.034,-.010],[.040,0],[.034,.010]],0xc9a56b,g9.etoffe,9)})};jam(-.40,1,0x9a4230);jam(.40,-1,0x8a3a2a)
   for(const [x,n,q] of [[-.13,9,1],[.13,8,-1]]){corde29(M,[[x,-.15,0],[x,-.22,0],[x+.01,-.22-n*.056,0]],.006,0xd9c08a);for(let i=0;i<n;i++){const X=x+.030*(i%2?1:-1),Y=-.245-i*.056,Z=-.016+.018*(i%3);M.ball(X,Y,Z,.036,.034,.034,i%3?0xf6eedc:0xe6d2cc,g9.email,8);M.lathe(X,Y+.026,Z,[[.014,0],[.004,.022]],0xd9c08a,g9.etoffe,5)}}for(let i=0;i<4;i++){M.lathe(-.01+.012*(i%2),-.22-i*.105,.02,[[.022,-.050],[.030,-.02],[.030,.02],[.022,.050]],0xa8402e,g9.cuir,9,{rz:.18*(i%2?1:-1)})}},{balance:.02}],
 couronne_lumiere:['Couronne de lumière',110,'plafond',M=>{const R9=.46,y=-.62,L=9;for(let i=0;i<3;i++){const h=i*tau/3;M.strand(courbe29([[0,-.10,0],[sin(h)*R9*.55,-.36,cos(h)*R9*.55],[sin(h)*R9,y+.03,cos(h)*R9]]),()=>.006,fer29,g9.metal,5)}M.ball(0,-.09,0,.034,.030,.034,0xf0b445,g9.metal,9);if(M.genreDe){const n=36;for(const [r,s] of [[R9,1],[R9-.012,-1]]){M.color(0xe0a03c);M.ornement=s>0?orn9.entrelacs:0;M.mesure(PI*r,.030);const f=M.n;for(let i=0;i<=n;i++){const h=tau*i/n;for(const v of [-1,1])M.vert(sin(h)*r,y+v*.030,cos(h)*r,s*sin(h),0,s*cos(h),(h-PI)*r,v*.030,g9.metal)}M.demi=0;M.ornement=0;for(let i=0;i<n;i++){const a=f+i*2;s>0?(M.tri(a,a+2,a+3),M.tri(a,a+3,a+1)):(M.tri(a,a+3,a+2),M.tri(a,a+1,a+3))}}}for(const v of [-1,1])M.lathe(0,y+v*.032,0,[[R9-.014,-.004],[R9+.008,-.006],[R9+.010,.006],[R9-.014,.005]],0xffc850,g9.metal,36);for(let i=0;i<L;i++){const h=i*tau/L,x=sin(h)*R9,z=cos(h)*R9;bobeche9(M,x,y+.052,z,0xf0b445,.040);bougie9(M,x,y+.070,z,.11);M.lathe(x,y-.040,z,[[0,-.030],[.012,-.012],[.006,0]],0xa8302a,g9.email,7)}},{lueur:1}],
 roue_chariot:['Roue aux chandelles',70,'plafond',M=>{const R9=.50,y=-.60;for(const h of [.6,.6+PI/2,.6+PI,.6+3*PI/2])corde29(M,[[0,-.03,0],[sin(h)*R9*.5,-.34,cos(h)*R9*.5],[sin(h)*R9*.94,y+.02,cos(h)*R9*.94]],.009);M.lathe(0,-.04,0,[[.018,-.03],[.026,0],[.018,.03]],0xc9a56b,g9.etoffe,8);for(let i=0;i<7;i++)M.lathe(0,y,0,[[R9-.055,-.035],[R9,-.035],[R9,.035],[R9-.055,.035],[R9-.055,-.035]],i%2?0x7a4f2c:0x8a5a34,g9.bois,4,{from:i*tau/7+.01,arc:tau/7-.02});for(const v of [-.018,.018])M.lathe(0,y+v,0,[[R9-.002,-.007],[R9+.006,-.006],[R9+.006,.006],[R9-.002,.007]],fer29,g9.metal,28);for(let i=0;i<6;i++){const h=i*PI/3;M.box(sin(h)*R9*.5,y,cos(h)*R9*.5,.030,.030,R9*.92,0x8a5a34,g9.bois,{ry:h})}M.cyl(0,y,0,.075,.065,.11,0x7a4a2c,g9.bois,14);M.lathe(0,y,0,[[.070,-.010],[.078,0],[.070,.010]],fer29,g9.metal,14);for(let i=0;i<7;i++){const h=(i+.5)*tau/7,x=sin(h)*(R9-.028),z=cos(h)*(R9-.028);bobeche9(M,x,y+.050,z,fer29,.036);bougie9(M,x,y+.066,z,.09+.012*(i%3),.019)}},{lueur:1}],
 caraque:['La caraque suspendue',140,'plafond',M=>caraque9(M),{balance:.02}],
 cage_pendue:['Cage aux oiseaux',60,'plafond',M=>{const y=-.78,R9=.20;chaine9b(M,0,-.34,-.02,0,0xf0b445,.012);M.cyl(0,y,0,R9+.012,R9+.012,.030,0xf0b445,g9.metal,20);M.cyl(0,y+.018,0,R9-.01,R9-.01,.006,0xe0c48a,g9.mat,18);for(let i=0;i<16;i++){const h=i*tau/16;M.strand(courbe29([[sin(h)*R9,y+.01,cos(h)*R9],[sin(h)*R9,y+.25,cos(h)*R9],[sin(h)*R9*.72,y+.37,cos(h)*R9*.72],[0,y+.43,0]]),()=>.0042,0xf0b445,g9.metal,4)}for(const q of [.10,.24])ring3(M,0,y+q,0,R9,.005,0xf0b445,g9.metal,20);M.lathe(0,y+.42,0,[[.020,0],[.028,.012],[.012,.028],[.016,.040],[0,.052]],0xffc850,g9.metal,10);M.cyl(0,y+.12,0,.006,.006,R9*1.7,chene9,g9.bois,6,{rz:PI/2});const oiseau=(x,c,v,a)=>M.at(x,y+.150,0,a,()=>{M.ball(0,0,0,.027,.030,.040,c,g9.velours,10);M.ball(0,.034,-.020,.021,.020,.021,c,g9.velours,9);M.ball(0,-.006,-.018,.021,.022,.020,v,g9.velours,8);M.lathe(0,.032,-.038,[[.007,0],[0,.016]],0xffb03a,g9.corne,6,{rx:-PI/2});for(const s of [-1,1]){M.ball(s*.014,.039,-.033,.004,.004,.003,0x111111,g9.email,5);M.ball(s*.026,.0,.010,.008,.017,.030,mixColor(c,0,.3),g9.velours,7)}M.box(0,-.006,.052,.018,.006,.050,mixColor(c,0,.3),g9.velours,{rx:.5})});oiseau(-.055,0x3f9ad0,0xffe08a,.3);oiseau(.060,0xf2c23a,0xfff0c0,-.5);M.lathe(.12,y+.02,.09,[[.018,0],[.026,.018],[.020,.018]],0x3f6f9a,g9.email,9)},{balance:.03}],
 fougere:['Fougère suspendue',26,'plafond',M=>{const y=-.62,r=dice(53);for(let i=0;i<3;i++){const h=i*tau/3;corde29(M,[[0,-.02,0],[sin(h)*.09,-.30,cos(h)*.09],[sin(h)*.145,y+.10,cos(h)*.145]],.006)}M.lathe(0,y-.08,0,[[.05,0],[.115,.045],[.145,.13],[.152,.175],[.132,.175],[.10,.10]],0x3f6f8a,g9.email,18);M.lathe(0,y+.03,0,[[.146,-.010],[.152,0],[.146,.010]],0xf0e2c0,g9.email,18);M.disc(0,y+.08,0,.128,0x3a2618,g9.mat,14);for(let k=0;k<13;k++){const a=k*2.4,l=r(.26,.42),x=sin(a),z=cos(a),P=[];for(let i=0;i<=6;i++){const u=i/6;P.push([x*(.03+l*u),y+.09+.17*sin(u*2.1)-.20*u*u*(k%3?1.25:.6),z*(.03+l*u)])}M.strand(P,u=>.0045*(1-.7*u),0x5f8f3f,g9.feuille,4);for(let i=1;i<=6;i++){const [px,py,pz]=P[i];for(const s of [-1,1]){const w=.055*(1-.62*(i/6)**2);M.color([0x5f9a45,0x79ad52,0x4f8a3c][k%3]);const q=[[px,py,pz],[px+s*z*w-x*.0,py-.012,pz-s*x*w],[px+s*z*w*.7+x*.034,py-.014,pz-s*x*w*.7+z*.034]],n=M.n;for(const p of q)M.vert(...p,0,1,0,p[0],p[2],g9.feuille);const m=M.n;for(const p of q)M.vert(p[0],p[1]-.0007,p[2],0,-1,0,p[0],p[2],g9.feuille,0,0,.72);s>0?(M.tri(n,n+2,n+1),M.tri(m,m+1,m+2)):(M.tri(n,n+1,n+2),M.tri(m,m+2,m+1))}}}},{balance:.03}],
 panier_fleuri:['Panier fleuri',32,'plafond',M=>{const y=-.60,r=dice(71);for(let i=0;i<4;i++){const h=i*PI/2+.4;corde29(M,[[0,-.02,0],[sin(h)*.10,-.30,cos(h)*.10],[sin(h)*.17,y+.05,cos(h)*.17]],.005,0xb98a4c)}for(let j=0;j<6;j++){const q=.075+.098*sqrt((j+.6)/6);M.lathe(0,y-.10+j*.028,0,[[q-.008,-.014],[q+.010,0],[q-.008,.014]],j%2?0xb98a4c:0x9a6e38,g9.etoffe,18)}M.disc(0,y+.05,0,.165,0x4f7f38,g9.feuille,16);const C=[0xe8485f,0xf59ab8,0xffffff,0x8a5fc9,0xf6c244];for(let i=0;i<34;i++){const a=i*2.4,q=.030*sqrt(i)*1.05,x=sin(a)*q,z=cos(a)*q;foliole9(M,x*1.1,y+.06+r(.03),z*1.1,a,.09,.020,i%2?0x5f9a45:0x79ad52)}for(let i=0;i<22;i++){const a=i*2.4+.5,q=.038*sqrt(i),x=sin(a)*q,z=cos(a)*q,Y=y+.10+.055*(1-(q/.18)**2)+r(.02);M.at(x,Y,z,0,()=>fleur9(M,0,0,0,.028,C[i%5]),{rx:-PI/2+.9*z/.18,rz:-.0})}for(let k=0;k<7;k++){const a=k*tau/7+.3,P=[];for(let i=0;i<=5;i++){const u=i/5;P.push([sin(a)*(.16+.035*sin(u*3)),y+.05-u*r(.20,.34),cos(a)*(.16+.035*sin(u*3))])}M.strand(P,()=>.004,0x5f8f3f,g9.feuille,4);for(let i=1;i<=5;i++){M.ball(P[i][0]+.012*sin(i*2),P[i][1],P[i][2]+.012*cos(i*2),.018,.024,.018,0x6fa548,g9.feuille,5);if(i%2)M.ball(P[i][0]*1.06,P[i][1]+.01,P[i][2]*1.06,.014,.014,.014,C[(k+i)%5],g9.velours,5)}}},{balance:.03}],
 etoiles:['Trois lanternes étoiles',65,'plafond',M=>{[[-.34,-.58,1,0xffd070],[0,-.80,1.25,0xffb050],[.32,-.50,.85,0xffe0a0]].forEach(([x,y,s,c])=>{M.cyl(x,y/2+.05,0,.0035,.0035,-y-.12,0xf0b445,g9.metal,4);M.at(x,y,0,x*2,()=>{const n=10,P=[...Array(n)].map((_,i)=>{const a=i*PI/5,q=i%2?.055:.135;return [sin(a)*q,cos(a)*q]});for(const f of [-1,1])for(let i=0;i<n;i++){const [a,b]=P[i],[c1,d]=P[(i+1)%n];M.color(c);const g0=M.n;for(const p of [[0,0,f*.052],[a,b,0],[c1,d,0]])M.vert(...p,(a+c1),(b+d),f*.5,0,0,g9.lueur,0,i%2?-.80:-.62);f<0===((a*d-b*c1)<0)?M.tri(g0,g0+2,g0+1):M.tri(g0,g0+1,g0+2)}for(let i=0;i<n;i++){const [a,b]=P[i],[c1,d]=P[(i+1)%n];M.strand([[a,b,0],[c1,d,0]],()=>.0055,0xc98a2c,g9.metal,4);for(const f of [-1,1])M.strand([[a,b,0],[0,0,f*.054]],()=>.0038,0xc98a2c,g9.metal,4)}M.ball(0,.145,0,.012,.012,.012,0xf0b445,g9.metal,7)},{s})});M.cyl(0,-.03,0,.012,.012,.80,chenefonce9,g9.bois,7,{rz:PI/2});for(const s of [-1,1])M.ball(s*.40,-.03,0,.018,.018,.018,or29,g9.metal,7)},{lueur:1,balance:.02}],
 dragon_bois:['Dragon de bois volant',160,'plafond',M=>dragonBois9(M),{vivant:'dragon'}],
 fanions_plafond:['Fanions de tournoi',35,'plafond',M=>{const o=livery(),C=[o.main,0xf6ead0,o.two,o.hem];for(const q of [0,1])M.at(0,0,0,q*PI/2,()=>{const L=[];for(let i=0;i<=22;i++){const u=i/22,x=-1.5+3*u,s=abs(((u*2)%1)-.5)*2;L.push([x,-.02-.32*(1-s*s),0])}M.strand(L,()=>.006,0xc9a56b,g9.etoffe,5);for(let i=0;i<14;i++){const u=(i+.5)/14*22,k=floor(u),[x,y]=[0,1].map(e=>mix(L[k][e],L[k+1][e],u%1)),a=atan2(L[k+1][1]-L[k][1],L[k+1][0]-L[k][0]);M.at(x,y,0,0,()=>{M.color(C[i%4]);for(const n of [-1,1])facette9(M,[[-.075,0,n*.002],[.075,0,n*.002],[.012*sin(i),-.20,n*.002]],[0,0,n],[[-.07,0],[.07,0],[0,-.2]],g9.etoffe);M.box(0,-.006,0,.150,.014,.010,o.hem,g9.etoffe)},{rz:a})}});M.ball(0,-.03,0,.050,.040,.050,0xf0b445,g9.metal,11);gland9(M,0,-.08,0,o.hem,1.6)},{}],
 mobile_astres:['Mobile des astres',120,'plafond',M=>{M.cyl(0,-.22,0,.004,.004,.42,0xf0b445,g9.metal,4);M.ball(0,-.02,0,.020,.016,.020,0xf0b445,g9.metal,8)},{vivant:'astres'}]}
function rouleau9(M,nom,w,h){const y=h/2+.012;for(const s of [-1,1]){M.cyl(0,s*y,-.034,.023,.023,w+.10,noyer9,g9.bois,12,{rz:PI/2});for(const q of [-1,1])M.at(q*(w/2+.05),s*y,-.034,0,()=>M.lathe(0,0,0,[[.023,0],[.032,.008],[.020,.020],[.030,.042],[.018,.062],[0,.070]],0xf0b445,g9.metal,11),{rz:-q*PI/2})}
 if(M.genreDe){const n=9;M.color(0xffffff);const f=M.n,Z=b=>-.040+.030*sin(b*PI)*.8-.004*sin(b*9);for(let j=0;j<=n;j++)for(let i=0;i<=1;i++){const b=j/n,d=(Z(b+.01)-Z(b-.01))/(.02*h);M.vert(w/2-w*i,(b-.5)*h,Z(b),0,d,-1,...uvToile9(nom,i,b),g9.peinture)}for(let j=0;j<n;j++){const a=f+j*2;M.tri(a,a+1,a+3);M.tri(a,a+3,a+2)}}else M.box(0,0,-.035,w,h,.01,0xe9cf9c,0)
 cordon19(M,w*.52,y+.01,.21,0x7a5a34,-.034)}
function dragonMural9(M){
 const v=0x2f8a6a,v2=0x1f5f4c,b=0xe8c98a,o=0xe8862e;plaqueEcu9(M,.66,.74,chenefonce9);M.at(0,.02,-.06,0,()=>{
  M.strand(courbe29([[0,-.06,.03],[0,-.02,-.10],[0,.05,-.20]]),u=>.150-.030*u,v,g9.email,16,{flat:.95});for(let i=0;i<4;i++)M.ball(0,-.13+.030*i,-.075-.045*i,.085,.030,.045,b,g9.corne,10,{rx:-.5})
  M.at(0,.09,-.26,0,()=>{M.ball(0,.020,0,.145,.110,.135,v,g9.email,18);M.ball(0,-.010,-.165,.095,.062,.130,v,g9.email,15);M.ball(0,.022,-.255,.060,.038,.050,v,g9.email,12);for(let i=0;i<5;i++)M.ball(0,.070-.012*i,-.060-.048*i,.020-.002*i,.020,.026,o,g9.email,7,{rx:.4})
   M.at(0,-.060,.02,0,()=>{M.ball(0,-.020,-.160,.078,.030,.130,v2,g9.email,13);M.ball(0,-.002,-.165,.062,.018,.115,0xb03a34,g9.email,10);M.strand(courbe29([[0,.004,-.12],[0,.018,-.22],[0,.004,-.30]]),u=>.024*(1-.6*u),0xd84a44,g9.email,7,{flat:1.6})},{rx:.30})
   for(const s of [-1,1]){M.ball(s*.030,.050,-.288,.013,.010,.010,0x16241e,g9.mat,7);M.ball(s*.088,.055,-.080,.036,.034,.026,0xffd24a,g9.email,12);M.ball(s*.101,.055,-.102,.007,.026,.010,0x140c08,g9.mat,7);M.ball(s*.092,.066,-.108,.007,.007,.004,0xffffff,0,5,{glow:-.8});M.ball(s*.086,.092,-.076,.048,.016,.034,v2,g9.email,9,{rz:-s*.42})
    M.strand(courbe29([[s*.080,.090,.010],[s*.130,.175,.045],[s*.165,.275,.030],[s*.150,.370,-.020]]),u=>.030*(1-.88*u),0xf0e2c0,g9.corne,9);M.strand(courbe29([[s*.125,.030,.030],[s*.190,.060,.060],[s*.245,.110,.055]]),u=>.018*(1-.85*u),0xf0e2c0,g9.corne,7)
    for(let i=0;i<4;i++)foliole9(M,s*.120,.010-.022*i,.02,s*(1.25+.28*i),.150-.018*i,.030,o,.2);for(let i=0;i<6;i++){const z=-.080-.036*i,x=.086-.007*i;M.lathe(s*x,-.046+.004*i,z,[[.0095,0],[0,-.030-.010*(i===4)]].reverse(),0xfffaf0,g9.corne,6)}for(let i=0;i<4;i++)M.lathe(s*(.062-.006*i),-.072-.012*i,-.110-.042*i,[[.0085,0],[0,.026]],0xfffaf0,g9.corne,6)}},{rx:.06})})}
function caraque9(M){const y=-.74,o=livery(),c=0x8a5530;for(const s of [-1,1])M.cyl(s*.24,-.20,0,.0035,.0035,.40,0xf0b445,g9.metal,4)
 M.at(0,y,0,0,()=>{const n=14,m=6,S=u=>sin(PI*clamp(.10+u*.86))**.62,Q=(u,v)=>{const x=-.46+.92*u,k=S(u),L=.115*k*sqrt(max(0,1-(1-v)**2.4)),h=.135+.075*(2*u-1)**2+(u<.2?.05*(1-u/.2):0);return [x*(1-.10*(1-v)),-.10+v*h,L]}
  for(const s of [-1,1]){M.color(c);const f=M.n;for(let j=0;j<=m;j++)for(let i=0;i<=n;i++){const u=i/n,v=j/m,p=Q(u,v),a=Q(min(1,u+.02),v),b=Q(u,min(1,v+.03)),d=Q(u,max(0,v-.03)),e=Q(max(0,u-.02),v),X=[a[0]-e[0],a[1]-e[1],a[2]-e[2]],Y=[b[0]-d[0],b[1]-d[1],b[2]-d[2]],N=[X[1]*Y[2]-X[2]*Y[1],X[2]*Y[0]-X[0]*Y[2],X[0]*Y[1]-X[1]*Y[0]];M.vert(p[0],p[1],s*p[2],N[0]*.6,N[1],s*abs(N[2])+s*1e-4,p[0],v*.16,g9.planche,0,0,j>m-2?1.15:.9)}for(let j=0;j<m;j++)for(let i=0;i<n;i++){const a=f+j*(n+1)+i,b=a+n+1;s>0?(M.tri(a,a+1,b+1),M.tri(a,b+1,b)):(M.tri(a,b+1,a+1),M.tri(a,b,b+1))}
   M.strand([...Array(13)].map((_,i)=>{const p=Q(i/12,1);return [p[0],p[1]+.004,s*p[2]]}),()=>.0085,0xf0b445,g9.metal,5);M.strand([...Array(13)].map((_,i)=>{const p=Q(i/12,.62);return [p[0],p[1],s*(p[2]+.003)]}),()=>.0065,0xa8302a,g9.bois,5);for(let i=0;i<5;i++){const p=Q(.24+i*.13,.80);M.box(p[0],p[1],s*(p[2]+.002),.020,.018,.006,0x2a1a12,g9.mat)}}
  M.color(0xb98a5a);{const P=[...Array(13)].map((_,i)=>Q(i/12,.90)),f=M.n;for(const p of P)for(const s of [-1,1])M.vert(p[0],p[1],s*p[2],0,1,0,p[0],s*p[2],g9.planche);for(let i=0;i<12;i++){const a=f+i*2;M.tri(a,a+1,a+3);M.tri(a,a+3,a+2)}}
  M.box(.33,.135,0,.20,.085,.135,c,g9.planche);M.box(.335,.182,0,.22,.012,.150,0xf0b445,g9.metal);for(const s of [-1,1])for(let i=0;i<3;i++)M.box(.27+i*.06,.140,s*.069,.026,.036,.004,0xffd98a,0,{glow:-.55});M.box(-.35,.165,0,.13,.06,.115,c,g9.planche);M.box(-.35,.198,0,.15,.010,.128,0xf0b445,g9.metal);M.strand([[-.42,.16,0],[-.62,.27,0]],u=>.010-.005*u,0x6a4027,g9.bois,6);M.box(.43,-.02,0,.010,.17,.030,0x5a3626,g9.bois)
  for(const [x,h,V9] of [[-.22,.50,[[.12,.24,.165],[.30,.40,.12]]],[.04,.62,[[.12,.30,.205],[.36,.52,.15]]],[.27,.46,[[.18,.34,.13]]]]){M.cyl(x,.06+h/2,0,.0085,.0055,h,0x6a4027,g9.bois,7);M.sheet([[x,.06+h+.02,0],[x,.06+h-.03,0],[x+.10,.06+h-.012,.008]],o.main,g9.etoffe);for(const [a,b,l] of V9){M.cyl(x-.012,.06+b,0,.0055,.0055,l*2.1,0x6a4027,g9.bois,6,{rx:PI/2});const nu=8,nv=5;for(const f9 of [1,-1]){M.color(0xf6ead0);const f=M.n;for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++){const u=i/nu*2-1,v=j/nv,g=(1-u*u)*sin(PI*(.12+.76*v)),X=x-.016-.075*g;M.vert(X,.06+mix(a,b,v),u*l*mix(1.08,.92,v),-f9*1,f9*(.5-v)*.9*(1-u*u),-f9*u*.9,u*l,v*(b-a),g9.etoffe,0,0,.90+.1*g)}for(let j=0;j<nv;j++)for(let i=0;i<nu;i++){const p=f+j*(nu+1)+i,q=p+nu+1;f9>0?(M.tri(p,p+1,q+1),M.tri(p,q+1,q)):(M.tri(p,q+1,p+1),M.tri(p,q,q+1))}}}for(const s of [-1,1])for(const q of [-1,1])M.strand([[x,.06+h*.92,0],[x+q*.055,.055,s*.085*S((x+.46)/.92)]],()=>.0022,0x4a3a2c,g9.etoffe,3)}
  M.at(.04-.098,.06+.21,0,PI/2,()=>embleme9(M,0,0,-.001,.13,o,g9.etoffe))})}
function dragonBois9(M){const y=-.66,v=0xb0422c,b=0xf0c45a;for(const x of [-.20,.20])M.cyl(x,y/2+.02,0,.003,.003,-y-.06,0xc9a56b,g9.etoffe,4);M.at(0,y,0,0,()=>{for(let i=0;i<13;i++){const u=i/12,x=-.36+u*.76,q=.030+.040*sin(PI*clamp(u*1.12))*(1-.35*u);M.ball(x,.045*sin(u*5.2),.028*sin(u*4),.040,q,q,i%2?v:mixColor(v,0,.18),g9.email,10);if(i>0&&i<11)M.lathe(x,.045*sin(u*5.2)+q*.86,.028*sin(u*4),[[.010,0],[0,.034]],b,g9.email,5)}for(let i=0;i<5;i++)M.ball(.42+i*.040,.045*sin(5.2+i*.4)-.004*i,.028*sin(4+i*.4),.026,.018-.003*i,.018-.003*i,i%2?mixColor(v,0,.18):v,g9.email,7);M.sheet([[.60,.0,.0],[.70,.055,.0],[.66,0,0],[.70,-.055,0]],b,g9.email)
  M.at(-.43,.030,0,PI/2,()=>{M.ball(0,.012,0,.052,.048,.058,v,g9.email,13);M.ball(0,-.004,-.066,.034,.026,.048,v,g9.email,11);M.ball(0,-.030,-.050,.028,.011,.046,b,g9.email,9);for(const s of [-1,1]){M.ball(s*.034,.030,-.030,.014,.014,.010,0xffe08a,g9.email,8);M.ball(s*.038,.030,-.040,.005,.009,.004,0x141008,g9.mat,5);M.strand(courbe29([[s*.026,.045,.014],[s*.046,.085,.034],[s*.050,.120,.030]]),u=>.010*(1-.8*u),b,g9.corne,6);M.ball(s*.013,.012,-.108,.005,.004,.004,0x2a1410,g9.mat,5);M.strand(courbe29([[s*.020,-.005,-.100],[s*.055,-.02,-.12],[s*.075,.005,-.115]]),()=>.0025,b,g9.metal,4)}})})}
for(const [k,[name,price,kind,make,o={}]] of Object.entries(accroches9))furnishings[k]={name,price,make,size:[1,.12],shelf:kind==='mur'?'mur':'plafond',kind,...o}
//@@
