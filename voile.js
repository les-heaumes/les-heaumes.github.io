'use strict'
const drap12={}
{
 const K=drap12,{sqrt,floor,ceil,min,max,abs,sin,cos,atan2,exp,round}=Math,norme=Math.hypot,TAU=Math.PI*2,borne=(x,a=0,b=1)=>x<a?a:x>b?b:x,doux=(a,b,x)=>{x=borne((x-a)/(b-a));return x*x*(3-2*x)},entre=(a,b,k)=>a+(b-a)*k
 const de=g=>{let s=(g*7919+13)%2147483647||7;return ()=>(s=s*16807%2147483647)/2147483647}
 const f1=new Float64Array(512),v1=new Int32Array(512),z1=new Float64Array(513)
 const ligne=(A,o,s,n)=>{for(let i=0;i<n;i++)f1[i]=A[o+i*s];let k=0;v1[0]=0;z1[0]=-1e30;z1[1]=1e30
  for(let q=1;q<n;q++){let r=v1[k],x=(f1[q]+q*q-f1[r]-r*r)/(2*(q-r));while(x<=z1[k]){r=v1[--k];x=(f1[q]+q*q-f1[r]-r*r)/(2*(q-r))}v1[++k]=q;z1[k]=x;z1[k+1]=1e30}
  k=0;for(let q=0;q<n;q++){while(z1[k+1]<q)k++;const r=v1[k];A[o+q*s]=(q-r)*(q-r)+f1[r]}}
 K.volume=function*(P,I,{ech=1,dy=0,bas=0,pas=.07}={}){
  let x0=1e9,x1=-1e9,z0=1e9,z9=-1e9,y1=-1e9,ox=0,oz=0;for(let i=0;i<P.length;i+=3){const x=P[i]*ech,y=P[i+1]*ech+dy,z=P[i+2]*ech;if(x<x0)x0=x;if(x>x1)x1=x;if(z<z0)z0=z;if(z>z9)z9=z;if(y>y1){y1=y;ox=x;oz=z}}
  const m=6*pas;x0-=m;z0-=m;const y0=bas-m,nx=ceil((x1+m-x0)/pas)+1,nz=ceil((z9+m-z0)/pas)+1,ny=ceil((y1+m-y0)/pas)+1,sl=nx*nz,N=sl*ny,B=new Float32Array(N),C=new Uint8Array(N);yield
  for(let t=0;t<I.length;t+=3){const a=I[t]*3,b=I[t+1]*3,c=I[t+2]*3,l=max(abs(P[b]-P[a])+abs(P[b+1]-P[a+1])+abs(P[b+2]-P[a+2]),abs(P[c]-P[a])+abs(P[c+1]-P[a+1])+abs(P[c+2]-P[a+2]),abs(P[c]-P[b])+abs(P[c+1]-P[b+1])+abs(P[c+2]-P[b+2]))*ech,k=min(40,max(1,ceil(l/pas*1.5)))
   for(let i=0;i<=k;i++)for(let j=0;j<=k-i;j++){const u=i/k,w=j/k,s=1-u-w,x=(P[a]*s+P[b]*u+P[c]*w)*ech,y=(P[a+1]*s+P[b+1]*u+P[c+1]*w)*ech+dy,z=(P[a+2]*s+P[b+2]*u+P[c+2]*w)*ech,q=floor((y-y0)/pas+.5);if(q>=0)C[q*sl+floor((z-z0)/pas+.5)*nx+floor((x-x0)/pas+.5)]=1}
   if(t%6000===0)yield}
  for(let j=0;j<ny;j++){const o=j*sl;for(let k=0;k<nz;k++){let a=-1,b=-1;for(let i=0;i<nx;i++)if(C[o+k*nx+i]&1){if(a<0)a=i;b=i}for(let i=a+1;i<b;i++)C[o+k*nx+i]|=2}for(let i=0;i<nx;i++){let a=-1,b=-1;for(let k=0;k<nz;k++)if(C[o+k*nx+i]&1){if(a<0)a=k;b=k}for(let k=a+1;k<b;k++)C[o+k*nx+i]|=4}}
  const distances=function*(plein){const A=new Float32Array(N);for(let i=0;i<N;i++){const p=plein[i];A[i]=p?0:1e6;B[i]=p?1e6:0}yield
   for(const G of [A,B]){for(let j=0;j<ny;j++)for(let k=0;k<nz;k++)ligne(G,j*sl+k*nx,1,nx);yield;for(let j=0;j<ny;j++)for(let i=0;i<nx;i++)ligne(G,j*sl+i,nx,nz);yield;for(let q=0;q<sl;q++)ligne(G,q,sl,ny);yield}
   for(let i=0;i<N;i++)A[i]=(A[i]>0?sqrt(A[i])-.5:.5-sqrt(B[i]))*pas
   for(const s of [1,nx,sl]){B.set(A);for(let i=s;i<N-s;i++)B[i]=.25*A[i-s]+.5*A[i]+.25*A[i+s];A.set(B);yield}return A}
  const fond=round(m/pas);for(let i=0;i<N;i++)C[i]=C[i]&1||C[i]===6?1:0;for(let j=0;j<=fond;j++)for(let q=0;q<sl;q++)C[j*sl+q]=C[(fond+1)*sl+q]
  const tours=[];for(let j=fond;j<ny;j++){const L=[];for(let k=0;k<nz;k++){let a=-1,b=-1;for(let i=0;i<nx;i++)if(C[j*sl+k*nx+i]){if(a<0)a=i;b=i}if(a>=0){L.push([x0+a*pas,z0+k*pas]);if(b>a)L.push([x0+b*pas,z0+k*pas])}}if(j>fond&&L.length)tours.push([y0+j*pas,enveloppe(L)])}yield
  const A=yield* distances(C);for(let i=N-sl-1;i>=0;i--)if(C[i+sl])C[i]=1;const D=yield* distances(C)
  return {A,D,nx,ny,nz,sl,x0,y0,z0,pas,haut:y1,sommet:[ox,oz],tours,tour(y){let T=tours[0];for(const q of tours)if(abs(q[0]-y)<abs(T[0]-y))T=q;return rayons(T[1],pas*.5)}}}
 const enveloppe=L=>{if(L.length<3)return L;L.sort((p,q)=>p[0]-q[0]||p[1]-q[1]);const E=[],t=(o,p,q)=>(p[0]-o[0])*(q[1]-o[1])-(p[1]-o[1])*(q[0]-o[0]);for(const S of [L,[...L].reverse()]){const d=E.length;for(const p of S){while(E.length>d+1&&t(E[E.length-2],E[E.length-1],p)<=0)E.pop();E.push(p)}E.pop()}return E}
 const rayons=(E,e=0,n=64)=>{const R=new Float32Array(n);for(let k=0;k<n;k++){const h=TAU*k/n,x=sin(h),z=-cos(h);for(let i=0;i<E.length;i++){const A=E[i],B=E[(i+1)%E.length],bx=B[0]-A[0],bz=B[1]-A[1],d=x*bz-z*bx;if(abs(d)<1e-9)continue;const u=(A[0]*bz-A[1]*bx)/d,v=(A[0]*z-A[1]*x)/d;if(u>0&&v>=-1e-4&&v<=1.0001&&u>R[k])R[k]=u}R[k]=max(.12,R[k]+e)}return R}
 const rayon=(R,x,z)=>{const n=R.length,u=(atan2(x,-z)/TAU+1)*n,i=floor(u),f=u-i;return R[i%n]*(1-f)+R[(i+1)%n]*f};Object.assign(K,{rayon,rayons,enveloppe})
 K.socle=(W,D,c,{pas,bas,de,H})=>({W,D,c,haut:H,large:.5,etages:[[.50,-1,pas/2],[.28,-1,pas],[.15,-1,bas],[0,-1,bas+de],[.20,bas+de,H]]})
 const chemin=(Vo,S,a,e=.12)=>{
  const [cx,cz]=Vo.sommet,h=Vo.haut+.07,sx=sin(a),sz=-cos(a),bord=E=>{const k=S.c+E*.586,w=S.W+E,d=S.D+E;return [[w-k,d],[w,d-k]].flatMap(([a,b])=>[[a,b],[-a,b],[a,-b],[-a,-b]])}
  const T=Vo.niveaux??=[...Vo.tours.filter(q=>q[0]<h-.2&&q[0]>S.haut+.02).sort((a,b)=>b[0]-a[0]),[S.haut,bord(.2)],...S.etages.slice(0,3).reverse().map(([E,,H])=>[H,bord(E)])]
  const L=T.map(([y,E])=>{let m=0;for(const p of E)m=max(m,(p[0]-cx)*sx+(p[1]-cz)*sz);return [m+e,y]}),C=[[0,h]];let i=0
  while(i<L.length){const [l0,y0]=C[C.length-1];let m=-1,b=i;for(let q=i;q<L.length;q++){const k=(L[q][0]-l0)/max(.02,y0-L[q][1]);if(k>=m){m=k;b=q}}C.push(m>0?L[b]:[l0,L[b][1]]);i=b+1}
  C.push([C[C.length-1][0]+4,.05]);return C}
 const directions=(Vo,S,n)=>{const [cx,cz]=Vo.sommet,k=S.c+.2*.586,w=S.W+.2,d=S.D+.2,L=[[w-k,d],[w,d-k]].flatMap(([a,b])=>[[a,b],[-a,b],[a,-b],[-a,-b]]);for(let i=0;i<8;i++)L.push([cx+.42*sin(i*Math.PI/4),cz+.42*cos(i*Math.PI/4)])
  const E=enveloppe(L),R=new Float32Array(n+1),coupe=f=>{for(let i=0;i<E.length;i++){const A=E[i],B=E[(i+1)%E.length];if((A[0]<0)!==(B[0]<0)){const u=A[0]/(A[0]-B[0]),z=entre(A[1],B[1],u);if(z*f>0)return [0,z]}}return [0,d*f]},dos=coupe(1),face=coupe(-1)
  for(const [f,s0] of [[-1,0],[1,n/2]]){const P=E.filter(q=>q[0]*f>1e-6).sort((p,q)=>atan2(q[1],f*q[0])-atan2(p[1],f*p[0]));if(f>0)P.reverse();const C=f<0?[dos,...P,face]:[face,...P,dos],l=[0];for(let i=1;i<C.length;i++)l.push(l[i-1]+norme(C[i][0]-C[i-1][0],C[i][1]-C[i-1][1]));let q=1
   for(let i=0;i<=n/2;i++){const u=i/(n/2)*l[l.length-1];while(q<C.length-1&&l[q]<u)q++;const k=(u-l[q-1])/((l[q]-l[q-1])||1);R[s0+i]=atan2(entre(C[q-1][0],C[q][0],k)-cx,cz-entre(C[q-1][1],C[q][1],k))}}return R}
 const suivre=(C,but)=>{let q=0,fait=0,seg=norme(C[1][0]-C[0][0],C[1][1]-C[0][1]);while(fait+seg<but&&q<C.length-2){fait+=seg;q++;seg=norme(C[q+1][0]-C[q][0],C[q+1][1]-C[q][1])}const u=borne((but-fait)/(seg||1));return [entre(C[q][0],C[q+1][0],u),entre(C[q][1],C[q+1][1],u)]}
 K.nouer=(Vo,S,y,dirs)=>{const R=Vo.tour(y),L=[],[cx,cz]=Vo.sommet;for(const h of dirs){const C=chemin(Vo,S,h);let i=1;while(i<C.length-1&&C[i][1]>y)i++;const [a,b]=C[i-1],[d,e]=C[i],l=a+(d-a)*borne((b-y)/((b-e)||1));L.push([cx+l*sin(h),cz-l*cos(h)])}const E=rayons(enveloppe(L)),Q=R.map((r,i)=>min(E[i]-.10,r+.10+.40*max(0,E[i]-r-.10)));return {R:Q,E}}
 K.tisser=(Vo,S,{ns=96,nr=30,coin=.22,ourlet=.52,corde=3.1,aise=.05,pointe=1.2,ample=1.55,fente=.22}={})=>{
  const nc=ns+1,n=nc*nr+1,o=n-1,F=k=>new Float32Array(k),t={ns,nc,nr,n,o,jf:round(fente*nr),X:F(n),Y:F(n),Z:F(n),U:F(n),V:F(n),W:F(n),p:F(n),q:F(n),r:F(n),NX:F(n),NY:F(n),NZ:F(n),long:F(nc),angle:F(nc),dir:directions(Vo,S,ns),la:F(n),lr:F(n),d1:F(n),d2:F(n),lb:F(n),lc:F(n),sol:F(n).fill(-1),but:F(n),tas:F(80*80),g:9.81},{la,lr,d1,d2,lb,lc}=t
  const cycle=(B,k)=>{for(let q=0;q<k;q++){const A=B.slice();for(let s=0;s<ns;s++)B[s]=.25*A[(s+ns-1)%ns]+.5*A[s]+.25*A[(s+1)%ns]}return B},B=F(ns),C=[];for(let s=0;s<nc;s++)C.push(chemin(Vo,S,t.dir[s]))
  for(let s=0;s<ns;s++){let l=0;for(let i=1;i<C[s].length;i++){const [a,b]=C[s][i-1],[d,e]=C[s][i];if(e<S.haut){if(b>S.haut+.01)l+=norme(d-a,e-b)*(b-S.haut)/(b-e);break}l+=norme(d-a,e-b)}B[s]=l+S.haut-ourlet+aise}
  {const {R,E}=t.noeud=K.nouer(Vo,S,corde,t.dir),[cx,cz]=Vo.sommet;for(let s=0;s<ns;s++){const C9=C[s];let i=1;while(i<C9.length-1&&C9[i][1]>corde)i++;const [a,b]=C9[i-1],[d,e]=C9[i],l=a+(d-a)*borne((b-corde)/((b-e)||1)),x=cx+l*sin(t.dir[s]),z=cz-l*cos(t.dir[s]),k=max(0,rayon(E,x,z)-rayon(R,x,z)-.12);B[s]+=2*(norme(.8,k)-.8)}t.corde={R,y:corde}}cycle(B,6)
  for(let s=0;s<nc;s++){const h=t.angle[s]=Math.PI+TAU*s/ns;t.long[s]=B[s%ns]+coin*((cos(h)**4+sin(h)**4)**-.25-1)/.1892}
  const tour=F(ns);for(let j=0;j<nr;j++){const P=[];for(let s=0;s<nc;s++){const [l,y]=suivre(C[s],(j+1)/nr*t.long[s]);P.push([l*sin(t.dir[s]),y,-l*cos(t.dir[s])])}const k=entre(pointe,ample,doux(.05,.75,(j+1)/nr));for(let s=0;s<ns;s++)tour[s]=max(.012,norme(P[s+1][0]-P[s][0],P[s+1][1]-P[s][1],P[s+1][2]-P[s][2]))*k;cycle(tour,4)
   for(let s=0;s<nc;s++){const i=j*nc+s;lr[i]=t.long[s]/nr;lc[i]=lr[i]*2;if(s<ns)la[i]=tour[s]}for(let s=0;s<ns;s++){const i=j*nc+s;if(j)d1[i]=d2[i]=sqrt(lr[i]*lr[i+1]+la[i]*la[i-nc]);if(s<ns-1)lb[i]=la[i]+la[i+1]}}
  return t}
 K.ouvrir=(t,Vo,S,{graine=3,plis=16}={})=>{
  const {nc,nr,ns,X,Y,Z,o,la}=t,[cx,cz]=Vo.sommet,D=de(graine),F=[0,1,2,3].map(()=>D()*TAU),V=Array.from({length:plis},()=>.62+.76*D());X[o]=cx;Y[o]=Vo.haut+.07;Z[o]=cz
  const C=[];for(let s=0;s<nc;s++)C.push(chemin(Vo,S,t.dir[s]));for(let j=0;j<nr;j++){const u=(j+1)/nr,P=[];let nu=0,plein=0;for(let s=0;s<nc;s++){const [l,y]=suivre(C[s],u*t.long[s]);P.push([l,y])}
   for(let s=0;s<ns;s++){const a=P[s],b=P[s+1],h=t.dir[s],k=t.dir[s+1];nu+=norme(b[0]*sin(k)-a[0]*sin(h),b[1]-a[1],b[0]*cos(k)-a[0]*cos(h));plein+=la[j*nc+s]}
   const A=nu/plis/Math.PI*sqrt(max(0,plein/nu-1))*1.05;for(let s=0;s<nc;s++){const e=s/ns,f=e*plis+.32*sin(TAU*3*e+F[0])*sin(Math.PI*e)+.18*sin(TAU*5*e+F[1]+2*u)*sin(Math.PI*e),q=floor(f)%plis,k=f-floor(f),v=entre(V[(q+plis)%plis],V[(q+1)%plis],doux(0,1,k)),l=P[s][0]+A*v*(1-cos(TAU*k))+.02*u,h=t.dir[s],i=j*nc+s;X[i]=cx+l*sin(h);Z[i]=cz-l*cos(h);Y[i]=P[s][1]}}
  t.U.fill(0);t.V.fill(0);t.W.fill(0);t.sol.fill(-1);t.tas.fill(0)}
 const RAIDE=8e-4
 K.pas=(t,Vo,S,h0,n,c)=>{
  const {ns,nc,nr,o,X,Y,Z,U,V,W,p,q,r,NX,NY,NZ,la,lr,d1,d2,lb,lc,sol,but,tas}=t,N=t.n,h=h0/n,hh=h*h,kd=1/(2+(c.biais??1.5e-4)/hh),kb=1/(2+(c.raide??RAIDE)/hh),kc=1/(2+(c.raide??RAIDE)*.6/hh),gh=-t.g*h,fr=exp(-(c.frein??.25)*h),m=.06,ms=c.epais??.075,soude=c.ouvert?t.jf:nr
  const kn=1-exp(-(c.air??2.6)*h0)
  for(let j=0;j<nr;j++){const B=j*nc,f=j<nr-1?nc:0,g=j?nc:0,cousu=j<soude;if(j<3){let a=0,b=0,d=0;for(let s=0;s<ns;s++){a+=U[B+s];b+=V[B+s];d+=W[B+s]}a/=ns;b/=ns;d/=ns;const k=.5-.14*j;for(let s=0;s<nc;s++){U[B+s]+=(a-U[B+s])*k;V[B+s]+=(b-V[B+s])*k;W[B+s]+=(d-W[B+s])*k}}
   for(let s=0;s<nc;s++){const i=B+s,a=s<ns?i+1:cousu?B+1:i,b=s?i-1:cousu?B+ns-1:i,E=i+f,G=j?i-g:o,ax=X[a]-X[b],ay=Y[a]-Y[b],az=Z[a]-Z[b],bx=X[E]-X[G],by=Y[E]-Y[G],bz=Z[E]-Z[G];let nx=ay*bz-az*by,ny=az*bx-ax*bz,nz=ax*by-ay*bx;const l=1/(sqrt(nx*nx+ny*ny+nz*nz)+1e-12);nx*=l;ny*=l;nz*=l;NX[i]=nx;NY[i]=ny;NZ[i]=nz
    const d=(U[i]*nx+V[i]*ny+W[i]*nz)*kn;U[i]-=d*nx;V[i]-=d*ny;W[i]-=d*nz}}
  const lie=(a,b,L,k)=>{const x=X[b]-X[a],y=Y[b]-Y[a],z=Z[b]-Z[a],l=x*x+y*y+z*z,m=L*L,d=(l-m)/(l+m)*k;X[a]+=x*d;Y[a]+=y*d;Z[a]+=z*d;X[b]-=x*d;Y[b]-=y*d;Z[b]-=z*d}
  const {nx,ny,nz,sl,x0,y0,z0,pas}=Vo||{},pl=c.plein||0,A=pl<1?Vo?.A:Vo?.D,A2=pl>0&&pl<1?Vo.D:null,ip=1/pas,mu=c.mu??.3,mp=c.mp??.3,kv=.5*(1-exp(-(c.mou??24)*h)),G=c.prise,C=c.serre,pq=c.pique,O=c.ampleur,vm=1.2*h
  const CA=S.caisses||[]
  for(let e=0;e<n;e++){
   if(c.plomb)for(let i=N-1-2*nc;i<o;i++)V[i]+=gh*c.plomb
   if(c.pousse){const a=c.pousse[0]*h,b=c.pousse[1]*h,d=c.pousse[2]*h;for(let i=0;i<N;i++){U[i]+=a;V[i]+=b;W[i]+=d}}
   for(let i=0;i<N;i++){U[i]*=fr;V[i]=V[i]*fr+gh;W[i]*=fr;p[i]=X[i];q[i]=Y[i];r[i]=Z[i];X[i]+=U[i]*h;Y[i]+=V[i]*h;Z[i]+=W[i]*h}
   if(pq){X[o]=pq[0];Y[o]=pq[1];Z[o]=pq[2]}
   if(G)for(const i of G.I){X[i]+=(G.x-X[i])*G.k;Y[i]+=(G.y-Y[i])*G.k;Z[i]+=(G.z-Z[i])*G.k}
   for(let j=0;j<nr;j++){const b=j*nc;for(let s=0;s<nc;s++){const i=b+s;if(j&&s<ns&&!O){lie(i,i-nc+1,d1[i],kd);lie(i+1,i-nc,d2[i],kd)}if(s<ns-1)lie(i,i+2,O?lb[i]*(O[i]+O[i+1])*.5:lb[i],kb);if(j>1)lie(i,i-nc*2,lc[i],kc)}}
   for(let j=0;j<nr;j++){const b=j*nc;for(let s=0;s<ns;s++)lie(b+s,b+s+1,O?la[b+s]*O[b+s]:la[b+s],.5);if(j)for(let s=0;s<nc;s++)lie(b+s-nc,b+s,lr[b+s],.5);else for(let s=0;s<nc;s++)lie(o,s,lr[s],.12)
    if(j<soude){const a=b+ns,x=(X[a]+X[b])*.5,y=(Y[a]+Y[b])*.5,z=(Z[a]+Z[b])*.5;X[a]=X[b]=x;Y[a]=Y[b]=y;Z[a]=Z[b]=z}}
   if(pq){X[o]=pq[0];Y[o]=pq[1];Z[o]=pq[2]}
   for(let i=0;i<N;i++){
    let x=X[i],y=Y[i],z=Z[i]
    if(C){const u=y-C.y;if(u<.6&&u>-.6){const l=sqrt(x*x+z*z),L=rayon(C.R,x,z)+C.jeu+1.8*u*u;if(l>L){const k=1-min(.02,(1-L/l)*.5);x*=k;z*=k}}}
    if(A){const a=(x-x0)*ip,b=(y-y0)*ip,d=(z-z0)*ip;if(a>=0&&b>=0&&d>=0&&a<nx-1&&b<ny-1&&d<nz-1){const I=floor(a),J=floor(b),L=floor(d),u=a-I,v=b-J,w=d-L,Q=J*sl+L*nx+I;let q0=A[Q],q1=A[Q+1],q2=A[Q+nx],q3=A[Q+nx+1],q4=A[Q+sl],q5=A[Q+sl+1],q6=A[Q+sl+nx],q7=A[Q+sl+nx+1]
     if(A2){q0+=(A2[Q]-q0)*pl;q1+=(A2[Q+1]-q1)*pl;q2+=(A2[Q+nx]-q2)*pl;q3+=(A2[Q+nx+1]-q3)*pl;q4+=(A2[Q+sl]-q4)*pl;q5+=(A2[Q+sl+1]-q5)*pl;q6+=(A2[Q+sl+nx]-q6)*pl;q7+=(A2[Q+sl+nx+1]-q7)*pl}
     const e0=q0+(q1-q0)*u,e1=q2+(q3-q2)*u,e2=q4+(q5-q4)*u,e3=q6+(q7-q6)*u,f0=e0+(e1-e0)*w,f1=e2+(e3-e2)*w,D=f0+(f1-f0)*v
     if(D<ms){let gx=((q1-q0)*(1-w)+(q3-q2)*w)*(1-v)+((q5-q4)*(1-w)+(q7-q6)*w)*v,gy=f1-f0,gz=(e1-e0)*(1-v)+(e3-e2)*v;const l=1/(sqrt(gx*gx+gy*gy+gz*gz)+1e-9);gx*=l;gy*=l;gz*=l;const P=min(.012,ms-D);x+=gx*P;y+=gy*P;z+=gz*P;const tx=x-p[i],ty=y-q[i],tz=z-r[i],g=tx*gx+ty*gy+tz*gz,E=g-vm;if(E>0){p[i]+=gx*E;q[i]+=gy*E;r[i]+=gz*E}const sx=tx-g*gx,sy=ty-g*gy,sz=tz-g*gz,k=min(1,mu*P/(sqrt(sx*sx+sy*sy+sz*sz)+1e-9));x-=sx*k;y-=sy*k;z-=sz*k}}}
    if(y<S.haut+m){const a=x<0?-x:x,b=z<0?-z:z;let d=a-S.W,f=b-S.D,g=(a+b-S.W-S.D+S.c)*.70711,k=0;if(f>d){d=f;k=1}if(g>d){d=g;k=2}
     if(d<S.large+m)for(const [E,B,H] of S.etages){const u=d-E,v=y-H;if(u<m&&v<m&&y>B-m){let P=0,ax=0,ay=0,az=0;const sx=x<0?-1:1,sz=z<0?-1:1;if(u>0&&v>0){const l=sqrt(u*u+v*v);if(l<m){P=m-l;const f=u/(l+1e-9);ay=v/(l+1e-9);ax=k===0?sx*f:k===2?sx*f*.70711:0;az=k===1?sz*f:k===2?sz*f*.70711:0}}else if(v>u||(v>-m&&u<-.02)){P=m-v;ay=1}else{P=m-u;ax=k===0?sx:k===2?sx*.70711:0;az=k===1?sz:k===2?sz*.70711:0}
       if(P>0){P=min(P,.012);x+=ax*P;y+=ay*P;z+=az*P;const tx=x-p[i],ty=y-q[i],tz=z-r[i],g=tx*ax+ty*ay+tz*az,e=g-vm;if(e>0){p[i]+=ax*e;q[i]+=ay*e;r[i]+=az*e}const ex=tx-g*ax,ey=ty-g*ay,ez=tz-g*az,k=min(1,mp*P/(sqrt(ex*ex+ey*ey+ez*ez)+1e-9));x-=ex*k;y-=ey*k;z-=ez*k}}}}
    let E0=0;for(let b9=0;b9<CA.length;b9++){const B=CA[b9];if(y>B.h+.9)continue;const dx=x-B.x,dz=z-B.z,u=dx*B.c-dz*B.s,v=dx*B.s+dz*B.c,a=(u<0?-u:u)-B.w,b=(v<0?-v:v)-B.d;if(a>m||b>m)continue
     if(y>B.h-.16||sol[i]>=B.h){if(a<.01&&b<.01&&B.h>E0)E0=B.h;continue}
     const P=min(.012,a>b?m-a:m-b);let gx,gz;if(a>b){const k=u<0?-1:1;gx=B.c*k;gz=-B.s*k}else{const k=v<0?-1:1;gx=B.s*k;gz=B.c*k}
     x+=gx*P;z+=gz*P;const tx=x-p[i],tz=z-r[i],g=tx*gx+tz*gz,E=g-vm;if(E>0){p[i]+=gx*E;r[i]+=gz*E}}
    if(y<E0+.9){let s=sol[i];if(s>=0&&CA.length&&(s<E0||s>E0+.46))s=sol[i]=-1;const a=floor((x+4)*10),b=floor((z+6)*10),T=a>0&&b>0&&a<79&&b<79?b*80+a:-1,F=E0+.022+(T<0?0:tas[T])
     if(s<0){if(y<F){sol[i]=s=max(E0+.022,min(F,y+.004));but[i]=F;if(T>=0){const E=t.epaisseur??.0045;tas[T]+=E*2;tas[T-1]+=E;tas[T+1]+=E;tas[T-80]+=E;tas[T+80]+=E}}}
     else if(s<but[i])sol[i]=s=min(but[i],s+.35*h)
     if(s>=0&&y<s){const P=min(.01,s-y);y=s;q[i]=s;const tx=x-p[i],tz=z-r[i],k=min(1,.5*P/(sqrt(tx*tx+tz*tz)+1e-9)+.004);x-=tx*k;z-=tz*k}}
    X[i]=x;Y[i]=y;Z[i]=z}
   const ih=1/h;for(let i=0;i<N;i++){let a=(X[i]-p[i])*ih,b=(Y[i]-q[i])*ih,d=(Z[i]-r[i])*ih;const l=a*a+b*b+d*d;if(l>625){const k=25/sqrt(l);a*=k;b*=k;d*=k}U[i]=a;V[i]=b;W[i]=d}
   for(let j=0;j<nr;j++){const B=j*nc;for(let s=0;s<ns;s++){const a=B+s,b=a+1,x=(U[b]-U[a])*kv,y=(V[b]-V[a])*kv,z=(W[b]-W[a])*kv;U[a]+=x;V[a]+=y;W[a]+=z;U[b]-=x;V[b]-=y;W[b]-=z}if(j)for(let b=B;b<B+nc;b++){const a=b-nc,x=(U[b]-U[a])*kv,y=(V[b]-V[a])*kv,z=(W[b]-W[a])*kv;U[a]+=x;V[a]+=y;W[a]+=z;U[b]-=x;V[b]-=y;W[b]-=z}}}
 }
 K.vif=t=>{let m=0;for(let i=0;i<t.n;i++)m=max(m,t.U[i]**2+t.V[i]**2+t.W[i]**2);return sqrt(m)}
 K.poser=function*(t,Vo,S,{graine=3,n=8,jeu=.12,duree=2.3}={}){
  K.ouvrir(t,Vo,S,{graine});const {nr,nc,ns,X,Y,Z,la}=t,{R,y}=t.corde,A0=new Float32Array(t.n).fill(1),O=new Float32Array(t.n).fill(1),c={mu:.12,mp:.08,plomb:2,frein:2,air:4,epais:.10,pique:[Vo.sommet[0],Vo.haut+.07,Vo.sommet[1]],serre:{R,y,jeu:2}};t.corde.jeu=jeu;t.pique=c.pique;const d=1/60
  for(let j=0;j<nr;j++)for(let i=j*nc;i<j*nc+ns;i++)A0[i]=norme(X[i+1]-X[i],Y[i+1]-Y[i],Z[i+1]-Z[i])/la[i]
  for(let T=0;T<duree;T+=d){const f=doux(0,.8,T);if(f<1)for(let i=0;i<t.n;i++)O[i]=entre(A0[i],1,f);c.ampleur=f<1?O:null;c.frein=T<1.6?1.2:6;c.serre.jeu=T<.25?2:jeu+.95*(1-doux(.25,1.45,T));K.pas(t,Vo,S,d,n,c);yield}
  t.U.fill(0);t.V.fill(0);t.W.fill(0);return t}
 K.tomber=function*(t,Vo,S,{main=[.2,.6,-3.6],accroche=.45,duree=4.4,n=9,elan=5.5}={}){
  const {ns,nc,nr,X,Y,Z}=t,ips=30,F=[],noter=()=>{const f=new Float32Array(t.n*3);for(let i=0;i<t.n;i++){f[i*3]=X[i];f[i*3+1]=Y[i];f[i*3+2]=Z[i]}F.push(f)}
  const f=ns/2;let j0=0,m0=9;for(let j=2;j<nr-2;j++){const d=abs(Y[j*nc+f]-(t.corde.y-.12));if(d<m0){m0=d;j0=j}}const I=[];for(let j=j0-1;j<=j0+1;j++)for(let s=-2;s<=2;s++)I.push(j*nc+f+s)
  const A=[0,0,0];for(const i of I){A[0]+=X[i]/I.length;A[1]+=Y[i]/I.length;A[2]+=Z[i]/I.length}
  const dessus=()=>{let k=0;for(let i=0;i<t.n;i++)if(Y[i]>S.haut+.25&&Z[i]>-S.D-.25&&abs(X[i])<S.W+.5)k++;return k}
  const c={prise:null,epais:.10,pousse:[0,0,0]},d=1/60;noter();let k=0,loin=0,libre=0,p=0
  for(let T=0;T<duree-1e-6;T+=d){const q=doux(.08,.34,T);if(!libre&&T>accroche&&dessus()<4)libre=T
   loin=min(1,loin+d*(T<accroche?.18*doux(.02,.2,T):.95*doux(accroche,accroche+.35,T)));const u=loin,g=[0,1,2].map(i=>A[i]*(1-u)*(1-u)+2*u*(1-u)*[main[0]*.5,A[1]*.92,entre(A[2],main[2],.62)][i]+u*u*main[i])
   c.prise=libre&&T>libre+.12?null:{I,x:g[0],y:g[1],z:g[2],k:.001+.05*doux(.05,accroche+.25,T)};p=libre?max(0,p-d*5):doux(accroche+.05,accroche+.5,T);c.pousse[2]=-elan*p;c.pousse[1]=.3*elan*p
   c.mu=entre(1.1,.05,doux(accroche,accroche+.12,T));c.serre=q<1?{R:t.corde.R,y:t.corde.y,jeu:t.corde.jeu+1.1*q*q}:null;c.plein=doux(.10,.50,T);c.pique=T<accroche?t.pique:null;c.ouvert=T>=accroche*.8
   const r=libre?T-libre:0;c.frein=libre?entre(.9,.15,doux(0,.5,r))+1.2*doux(1.2,2,r):.12;c.air=libre?1.4+2*doux(1,2,r):1;t.g=9.81*(1+.6*doux(.6,1.4,r));c.raide=RAIDE*(1+2*doux(.4,1.4,r))
   K.pas(t,Vo,S,d,n,c);if(++k%2===0)noter();yield}
  t.g=9.81;return {ips,n:t.n,images:F,duree,prise:I,libre}}
}
{
 const K=drap12
 K.tout=function*({P,I,ech,dy,socle,corde,caisses,chute=true,o={}},rendre){
  const S=K.socle(...socle);S.caisses=caisses;const V=yield* K.volume(P,I,{ech,dy,bas:S.haut}),t=K.tisser(V,S,{corde,...(o.toile||{})});yield* K.poser(t,V,S,o.poser||{})
  const n=t.n,pos=new Float32Array(n*3),largeurs=new Float32Array(t.nr*t.nc);for(let i=0;i<n;i++){pos[i*3]=t.X[i];pos[i*3+1]=t.Y[i];pos[i*3+2]=t.Z[i]}for(let j=0;j<t.nr;j++)for(let s=0;s<t.nc;s++)largeurs[j*t.nc+s]=t.la[j*t.nc+s%t.ns]
  rendre('pose',{ns:t.ns,nr:t.nr,jf:t.jf,pos,largeurs,long:t.long.slice(),corde:{y:t.corde.y,R:Array.from(t.corde.R)}},[pos.buffer,largeurs.buffer])
  if(!chute)return;const F=yield* K.tomber(t,V,S,o.tomber||{}),N=F.images.length,M=new Int16Array(N*n*3);for(let k=0;k<N;k++){const f=F.images[k];for(let i=0;i<n*3;i++)M[k*n*3+i]=Math.max(-32768,Math.min(32767,Math.round(f[i]*2048)));if(k%12===0)yield}
  rendre('film',{ips:F.ips,nb:N,n,images:M,libre:F.libre,duree:F.duree,prise:F.prise},[M.buffer])}
 if(typeof importScripts==='function'&&typeof document==='undefined')onmessage=e=>{const {id,spec}=e.data;try{const g=K.tout(spec,(k,r,L)=>postMessage({id,k,r},L));while(!g.next().done);postMessage({id,k:'fini'})}catch(x){postMessage({id,k:'rate',r:String(x)})}}
}
