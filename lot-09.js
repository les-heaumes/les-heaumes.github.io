// Les Heaumes : 8 scripts du jeu réunis en un fichier, chacun après sa marque. depart.js les lance un par un, dans l'ordre.
//@@ paves.js
'use strict'
const soil={pave:0,dalle:1,terre:2,sable:3,herbe:4,planche:5,galet:6,brique:7},soilFiles=[...Object.keys(soil),'bruit','eau']
const soilSize=[3.2,4.8,3.6,3,2.6,2.4,2,2],soilPx=768
const soilTints=[[0xecd0a8,0xb9a79a],[0xe4cda8,0xb7a899],[0xb98f63,0xa17a55],[0xe6ca9b,0xcfae7d],[0x6c9a38,0xa3bb55],[0xb58a5e,0x8f7763],[0xe0caa6,0xa3a4a8],[0xbd6b4a,0x95523f]]
const soilBump=[.021,.015,.034,.022,.04,.011,.021,.013]
const soilWorks=[]
const soils={skin:null,peau:null,sheets:[],layers:null,left:soilFiles.length,laid:false,rang:100,dehors:[]}

class Nappe{
 constructor(){this.file=null;this.n=0;this.P=[];this.N=[];this.K=[];this.T=[];this.M=[];this.R=[];this.S=[];this.I=[];this.lots=[]}
 vert(x,y,z,s,t,k,a,b,mixed,wet,rim,nx=0,nz=0,voie=9){this.P.push(x,y,z);this.N.push(nx,1,nz);this.K.push(k.r,k.g,k.b);this.T.push(s,t);this.M.push(a,b,mixed,wet);this.R.push(rim);this.S.push(voie);return this.n++}
 patch(plan,nu,nv,{rang=soils.rang++,...o}={}){this.tache(()=>this.tisse(plan,nu,nv,{rang,...o}))}
 tache(f){this.file?this.file.push(f):f()}
 tisse(plan,nu,nv,{a=soil.pave,b=soil.herbe,uv=(u,v,x,z)=>[x,z],c=0xffffff,blend=()=>0,wet=0,rim=0,lift=0,rang,bord=b,voie=9,contour,...suite}={}){
  const first=this.n,i0=this.I.length,k=new T.Color(c),q=soilSize[a],f=(g,...o)=>typeof g==='function'?g(...o):g,Y=(x,z)=>ground(x,z)+f(lift,x,z)
  for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++){
   const u=i/nu,v=j/nv,[x,z]=plan(u,v),[s,t]=uv(u,v,x,z),edge=max(rimAt(x,z),f(rim,u,v,x,z))
   this.vert(x,Y(x,z),z,s/q,t/q,typeof c==='function'?new T.Color(c(u,v,x,z)):k,a,b,clamp(blend(u,v,x,z,edge)),f(wet,u,v,x,z),edge,(Y(x-.1,z)-Y(x+.1,z))*5,(Y(x,z-.1)-Y(x,z+.1))*5,f(voie,u,v,x,z))
  }
  for(let j=0;j<nv;j++)for(let i=0;i<nu;i++){const o=first+j*(nu+1)+i,e=o+nu+1;this.face(o,e,o+1);this.face(o+1,e,e+1)}
  this.lot(i0,{...suite,rang,bord,a,b,Y,contour:contour===undefined?contourDe(plan,nu,nv):contour})
 }
 lot(i0,o){this.lots.push({N:this,i0,i1:this.I.length,...o});return this}
 milieu(V){const f=(L,k)=>{for(let i=0;i<k;i++){let s=0;for(const v of V)s+=L[v*k+i];L.push(s/V.length)}};f(this.P,3);f(this.N,3);f(this.K,3);f(this.T,2);f(this.M,4);f(this.R,1);f(this.S,1);return this.n++}
 pointe(T3,c,g=0,des=0){const i0=this.I.length,n=this.n,k=c;for(const [x,z] of T3)this.vert(x,ground(x,z),z,(z-T3[0][1])/4.8+g,(x-T3[0][0])/4.8+g,k,soil.dalle,soil.herbe,0,0,0);this.face(n,n+1,n+2);return this.lot(i0,{rang:soils.rang++,bord:soil.dalle,a:soil.dalle,b:soil.herbe,Y:ground,des,contour:[T3]})}
 entre(v,w,u,vus){
  const clef=v<w?v+','+w:w+','+v;if(vus.has(clef))return vus.get(clef)
  const f=(L,k)=>{v*=k;w*=k;for(let i=0;i<k;i++)L.push(L[v+i]+(L[w+i]-L[v+i])*u);v/=k;w/=k};f(this.P,3);f(this.N,3);f(this.K,3);f(this.T,2);f(this.M,4);f(this.R,1);f(this.S,1)
  vus.set(clef,this.n);return this.n++
 }
 perce(F,Q,touche=()=>{}){
  const P=this.P,e=1e-5,[x0,x1,z0,z1]=Q.boite??=boiteDe(Q),hors=i=>{const a=F[i]*3,b=F[i+1]*3,c=F[i+2]*3;return max(P[a],P[b],P[c])<=x0+e||min(P[a],P[b],P[c])>=x1-e||max(P[a+2],P[b+2],P[c+2])<=z0+e||min(P[a+2],P[b+2],P[c+2])>=z1-e}
  let i=0;while(i<F.length&&hors(i))i+=3;if(i>=F.length)return F
  const n=Q.length,out=F.slice(0,i),vus=new Map(),cotes=Q.cotes??=(()=>{let A=0;const L=[];Q.forEach(([x,z],k)=>{const [X,Z]=Q[(k+1)%n];A+=x*Z-X*z});if(abs(A)>1e-6)Q.forEach(([x,z],k)=>{const [X,Z]=Q[(k+1)%n],l=hypot(X-x,Z-z)*Math.sign(A);if(abs(l)>1e-6)L.push([(z-Z)/l,(X-x)/l,((Z-z)*x-(X-x)*z)/l])});return L})()
  if(!cotes.length)return F
  const loin=(v,[a,b,c])=>a*P[v*3]+b*P[v*3+2]+c
  for(;i<F.length;i+=3){
   if(hors(i)){out.push(F[i],F[i+1],F[i+2]);continue}
   let reste=[F[i],F[i+1],F[i+2]];const morceaux=[]
   for(const s of cotes){
    const d=reste.map(v=>loin(v,s));if(d.every(q=>q<e)){reste=[];break}if(d.every(q=>q>-e))continue
    const dedans=[],dehors=[];reste.forEach((v,j)=>{const w=(j+1)%d.length,p=d[j],q=d[w];if(p>-e)dedans.push(v);if(p<e)dehors.push(v);if(p>=e&&q<=-e||p<=-e&&q>=e){const m=this.entre(v,reste[w],p/(p-q),vus);dedans.push(m);dehors.push(m)}})
    morceaux.push(dehors);reste=dedans
   }
   if(!reste.length){out.push(F[i],F[i+1],F[i+2]);continue}
   for(const v of reste)if(cotes.some(s=>abs(loin(v,s))<1e-4))touche(v)
   const tous=[...new Set([...reste,...morceaux.flat()])],aire=(a,b,c)=>{a*=3;b*=3;c*=3;return abs((P[b]-P[a])*(P[c+2]-P[a+2])-(P[c]-P[a])*(P[b+2]-P[a+2]))}
   for(const m of morceaux){
    const M=[];let coude=false;m.forEach((v,j)=>{M.push(v);const w=m[(j+1)%m.length],x=P[v*3],z=P[v*3+2],X=P[w*3]-x,Z=P[w*3+2]-z,l=X*X+Z*Z;if(l<1e-10)return
     const L=[];for(const q of tous)if(q!==v&&q!==w){const a=P[q*3]-x,b=P[q*3+2]-z,u=(a*X+b*Z)/l;if(u>1e-5&&u<1-1e-5&&abs(a*Z-b*X)<1e-6*Math.sqrt(l)+1e-9)L.push([u,q])}if(L.length){coude=true;for(const [,q] of L.sort((a,b)=>a[0]-b[0]))M.push(q)}})
    if(!coude){for(let j=1;j<m.length-1;j++)if(aire(m[0],m[j],m[j+1])>1e-7)out.push(m[0],m[j],m[j+1]);continue}
    const c=this.milieu(M);M.forEach((v,j)=>{const w=M[(j+1)%M.length];if(aire(c,v,w)>1e-8)out.push(c,v,w)})
   }
  }
  return out
 }
 face(a,b,c){const P=this.P,up=(P[b*3+2]-P[a*3+2])*(P[c*3]-P[a*3])-(P[b*3]-P[a*3])*(P[c*3+2]-P[a*3+2])>0;up?this.I.push(a,b,c):this.I.push(a,c,b)}
 geometry(){
  const id=new Int32Array(this.n).fill(-1);let n=0;for(const v of this.I)if(id[v]<0)id[v]=n++
  const g=new T.BufferGeometry();for(const [k,L,w] of [['position',this.P,3],['normal',this.N,3],['color',this.K,3],['tile',this.T,2],['mat',this.M,4],['rim',this.R,1],['voie',this.S,1]]){const A=new Float32Array(n*w);for(let v=0;v<this.n;v++){const q=id[v];if(q>=0)for(let i=0;i<w;i++)A[q*w+i]=L[v*w+i]}g.setAttribute(k,new T.BufferAttribute(A,w))}
  g.setIndex(new T.BufferAttribute((n>65535?Uint32Array:Uint16Array).from(this.I,v=>id[v]),1));g.computeBoundingSphere();return g
 }

}
const contourDe=(plan,nu,nv)=>{
 const p=(i,j)=>plan(i/nu,j/nv),droits=(n,g)=>{for(let k=1;k<n;k++){const [a,b,q]=[g(0),g(n),g(k)],L=hypot(b[0]-a[0],b[1]-a[1]);if(L>1e-6&&abs((b[0]-a[0])*(q[1]-a[1])-(b[1]-a[1])*(q[0]-a[0]))/L>1e-4)return false}return true}
 let U=true,V=true;for(let j=0;j<=nv&&U;j++)U=droits(nu,i=>p(i,j));for(let i=0;i<=nu&&V;i++)V=droits(nv,j=>p(i,j))
 const pu=U?nu:1,pv=V?nv:1,out=[];for(let j=0;j<nv;j+=pv)for(let i=0;i<nu;i+=pu)out.push([p(i,j),p(i+pu,j),p(i+pu,j+pv),p(i,j+pv)]);return out
}
const mi=(Q,a,b,c)=>{const out=[],d=Q.map(q=>a*q[0]+b*q[1]+c);Q.forEach((p,i)=>{const j=(i+1)%Q.length,q=Q[j];if(d[i]>=0)out.push(p);if(d[i]>0&&d[j]<0||d[i]<0&&d[j]>0){const u=d[i]/(d[i]-d[j]);out.push([mix(p[0],q[0],u),mix(p[1],q[1],u)])}});return out}
const boiteDe=Q=>[min(...Q.map(q=>q[0])),max(...Q.map(q=>q[0])),min(...Q.map(q=>q[1])),max(...Q.map(q=>q[1]))]
function*tailler(N,nappes,p){
  let F=N.I.slice(p.i0,p.i1),B=[1e9,-1e9,1e9,-1e9];for(const v of F){const x=N.P[v*3],z=N.P[v*3+2];B=[min(B[0],x),max(B[1],x),min(B[2],z),max(B[3],z)]}
  for(const M of nappes)for(const q of M.lots)if(q.rang>p.rang&&q.contour&&p.rang>=(q.des??-9)&&(!p.seuls||q.jouxte))for(const Q of q.contour){
   const b=Q.boite??=boiteDe(Q);if(b[0]>=B[1]||b[1]<=B[0]||b[2]>=B[3]||b[3]<=B[2])continue
   const avant=F;F=N.perce(F,Q,v=>{const x=N.P[v*3],z=N.P[v*3+2];const m=typeof q.bord==='function'?q.bord(x,z):q.bord;if(p.b===m)N.M[v*4+2]=1;else if(p.a===m)N.M[v*4+2]=0;N.P[v*3+1]=p.Y(x,z);p.raccord?.(v,x,z,q)});if(F!==avant)yield
  }
  p.F=F
}
function*coudre(nappes,h=.05){
 const cases=new Map(),rangee=(x,z)=>(floor(x*2)+4096)*8192+floor(z*2)+4096;let nb=0
 const coin=(N,v)=>{
  const x=N.P[v*3],y=N.P[v*3+1],z=N.P[v*3+2];let vu=-1;for(const dx of [-.002,.002])for(const dz of [-.002,.002]){const k=rangee(x+dx,z+dz);if(k===vu)continue;vu=k;for(const q of cases.get(k)||[])if(abs(q[0]-x)<.002&&abs(q[2]-z)<.002&&abs(q[1]-y)<.025)return q}
  const q=[x,y,z,nb++],k=rangee(x,z);cases.has(k)?cases.get(k).push(q):cases.set(k,[q]);return q}
 const ouverts=F=>{const L=new Map();for(let i=0;i<F.length;i+=3)for(let k=0;k<3;k++){const a=F[i+k],b=F[i+(k+1)%3],c=a<b?a*1e6+b:b*1e6+a;L.has(c)?L.set(c,null):L.set(c,[a,b,F[i+(k+2)%3],i,k])}return [...L.values()].filter(Boolean)}
 const lots=nappes.flatMap(N=>N.lots.filter(p=>p.F.length).map(p=>[N,p]));for(const [N,p] of lots){p.bords=ouverts(p.F);for(const [a,b] of p.bords){coin(N,a);coin(N,b)}yield}
 for(const [N,p] of lots){
  const P=N.P,F=p.F,S=new Map()
  for(const [a,b,,i,k] of p.bords){
   const x=P[a*3],y=P[a*3+1],z=P[a*3+2],X=P[b*3]-x,Y=P[b*3+1]-y,Z=P[b*3+2]-z,l=X*X+Z*Z,A=coin(N,a),B=coin(N,b),L=[];if(l<1e-6)continue
   for(let i=floor((min(x,x+X)-.002)*2);i<=floor((max(x,x+X)+.002)*2);i++)for(let j=floor((min(z,z+Z)-.002)*2);j<=floor((max(z,z+Z)+.002)*2);j++)for(const q of cases.get((i+4096)*8192+j+4096)||[]){
    if(q===A||q===B)continue;const u=((q[0]-x)*X+(q[2]-z)*Z)/l;if(u>0&&u<1&&abs((q[0]-x)*Z-(q[2]-z)*X)<.0015*Math.sqrt(l)&&abs(q[1]-y-u*Y)<.025)L.push([u,q])}
   if(L.length){if(!S.has(i))S.set(i,[]);S.get(i)[k]=L.sort((p,q)=>p[0]-q[0])}
  }
  if(S.size){
   const G=[];for(let i=0;i<F.length;i+=3){
    const s=S.get(i);if(!s){G.push(F[i],F[i+1],F[i+2]);continue}
    const cotes=[0,1,2].map(k=>(s[k]||[]).map(([u,q])=>{const n=N.entre(F[i+k],F[i+(k+1)%3],u,new Map());P[n*3]=q[0];P[n*3+1]=q[1];P[n*3+2]=q[2];return n})),pris=[0,1,2].filter(k=>cotes[k].length)
    if(pris.length===1){const k=pris[0],c=F[i+(k+2)%3],L=[F[i+k],...cotes[k],F[i+(k+1)%3]];for(let j=0;j<L.length-1;j++)G.push(L[j],L[j+1],c)}
    else{const L=[0,1,2].flatMap(k=>[F[i+k],...cotes[k]]),c=N.milieu(L);L.forEach((v,j)=>G.push(v,L[(j+1)%L.length],c))}}
   p.F=G}
  yield
 }
 const seuls=new Map();for(const [N,p] of lots){for(const o of ouverts(p.F)){const a=coin(N,o[0])[3],b=coin(N,o[1])[3],c=a<b?a*1e6+b:b*1e6+a;seuls.has(c)?seuls.set(c,null):seuls.set(c,[N,p,...o])}yield}
 for(const o of seuls.values())if(o){
  const [N,p,a,b,c]=o,P=N.P,loin=hypot(P[a*3],P[a*3+2]);let nx=P[b*3+2]-P[a*3+2],nz=P[a*3]-P[b*3];const L=hypot(nx,nz);if(L<1e-4||N.pays&&(loin>170||loin<28.6))continue;if(nx*(P[c*3]-P[a*3])+nz*(P[c*3+2]-P[a*3+2])>0){nx=-nx;nz=-nz}
  const [d,e]=[a,b].map(v=>{const n=N.entre(v,v,0,new Map());P[n*3]+=nx/L*h;P[n*3+1]-=h;P[n*3+2]+=nz/L*h;return n}),I=N.I;N.I=p.F;N.face(a,b,d);N.face(b,e,d);N.I=I
 }
}
const rimAt=(x,z)=>{let d=9;for(const s of solids)if(s.tall)d=min(d,s.r?hypot(x-s.x,z-s.z)-s.r:hypot(max(0,abs(x-s.x)-s.w),max(0,abs(z-s.z)-s.d)));return 1-ease((d-.05)/1.25)}
const hollows=[[-5.4,58.9,1.5],[9.6,64.4,1.3],[-9.8,71.2,1.7],[3.4,77.6,1.5],[-1.6,53.2,1.1],[12.2,72.4,1.2],[-12.6,62.4,1.2],[4.9,33.8,1.2],[-6.2,32.3,1.1],[mid(40.2)-1.1,40.2,.95],[mid(47)+.95,47,.85],[mid(43.6)+.7,43.6,.6]]
const puddle=(u,v,x,z)=>{let k=0;for(const [X,Z,r] of hollows)k=max(k,.34*Math.exp(-((x-X)**2+(z-Z)**2)/(r*r)));return k-.015}
const strip=(x0,x1,z0,z1)=>(u,v)=>[mix(x0,x1,u),mix(z0,z1,v)],hoop=(r0,r1,x=square.x,z=square.z)=>(u,v)=>{const a=tau*u,r=mix(r0,r1,v);return [x+r*sin(a),z+r*cos(a)]}
const around1=(r0,r1,size)=>{const n=max(1,Math.round(PI*(r0+r1)/size));return (u,v)=>[u*n*size,mix(r0,r1,v)]}

const soilMoy=[[.476,.356,.244],[.576,.449,.311],[.458,.25,.113],[.8,.569,.302],[.107,.183,.025],[.321,.185,.097],[.371,.311,.243],[.354,.099,.05]]
const tonVille=new T.Color(1,1,1),tonLice=new T.Color(1.36,1.38,1.22),tonPre=new T.Color(2.05,2.12,2.1)
const tonHerbe=(x,z)=>{const c=tonVille.clone().lerp(tonLice,ease((-16.5-x)/4));return x<-16.5?c.lerp(tonPre,ease(max((-52.4-x)/2,(abs(z-68)-14.4)/3.6))):c}
soilWorks.push(N=>{
 const {pave,dalle,terre,sable,herbe,galet,brique}=soil,side=(u,w)=>1-ease(min(u,1-u)/w),blanc=new T.Color(1,1,1),long=(u,v,x,z)=>[z,x+.6]
 for(const p of portes){const e=embrasure(p.u/.22),q=[[e.x0-e.marge,-.02],[e.x1+e.marge,-.02],[e.x1+e.marge,e.p],[e.x0-e.marge,e.p]].map(([u,z])=>{const o=devant(p.phi,u,z);return [o.x,o.z]});N.lot(N.I.length,{rang:900,bord:null,a:dalle,b:herbe,Y:ground,contour:[q]})}
 for(const F of Object.values(foyers))if(F.ou[0]==='quai')N.lot(N.I.length,{rang:900,bord:null,a:dalle,b:herbe,Y:ground,contour:[[[-.66,F.z0+.02],[.66,F.z0+.02],[.66,F.z1+.03],[-.66,F.z1+.03]].map(([u,z])=>{const o=F.at(F.u+u,z);return [o.x,o.z]})]})
 const sous={a:terre,wet:-.34,c:(u,v,x,z)=>tonHerbe(x,z)}
 const ovale=Array.from({length:56},(_,i)=>[37*.86*sin(tau*i/56),60+37*cos(tau*i/56)])
 N.patch((u,v)=>{const a=tau*u,r=v*37;return [r*sin(a)*.86,60+r*cos(a)]},56,11,{...sous,rang:0,jouxte:true,contour:[mi(ovale,-1,0,12.4),mi(mi(ovale,1,0,-12.4),0,1,-44)],blend:(u,v,x,z,e)=>.42+.45*e+.3*ease((v-.55)/.3)});N.patch(strip(17,29.2,43.8,90),12,10,{...sous,rang:1,blend:(u,v,x,z,e)=>.5+.4*e})
 const ocre=new T.Color(.55,.48,.41)
 N.patch(strip(-1.8,1.8,19.7,25.3),6,12,{a:dalle,b:sable,bord:dalle,uv:long,c:(u,v)=>blanc.clone().lerp(ocre,1-ease(v/.5)),rim:u=>.8*side(u,.3),wet:-.03,blend:(u,v)=>.98*(1-ease((v-.02)/.44))+.3*side(u,.2)*(1-ease(v/.8))})
 N.patch(strip(-1.5,1.5,25.3,28.7),4,6,{a:dalle,uv:long,wet:.02});N.patch(strip(-2.2,2.2,28.7,30.3),6,3,{a:dalle,uv:long,rim:u=>.8*side(u,.2),wet:-.02})
 for(const s of [-1,1]){
  N.patch(strip(s*1.5,s*3.56,25.3,28.7),4,6,{a:pave,wet:.03,rim:u=>.75*ease((u-.45)/.5)});N.patch(strip(s*3.56,s*9.4,23.6,29),7,6,{a:herbe,b:terre,rang:2,wet:-.3,blend:(u,v,x,z)=>.62*side(u,.18)+.5*side(v,.16)})
  const pied=x=>x<5.4?30.3:mix(30.3,sqrt(max(0,29.55*29.55-x*x)),ease((x-5.4)/.5))
  N.patch((u,v)=>{const x=mix(1.72,12.4,u);return [s*x,mix(pied(x),36.6,v)]},14,9,{b:s>0?terre:herbe,jouxte:s>0,wet:puddle,blend:(u,v,x,z,e)=>s>0?ease((x-8.1)/3.5)+.3*e*ease((x-5)/3)+.35*(1-ease(v/.14))*ease((x-5)/3):.8*ease((u-.7)/.3)+.35*e,rim:(u,v)=>.7*(1-ease(v/.14))*(s>0?1-ease((u-.6)/.3):1)})
  N.patch(strip(s*1.5,s*1.72,30.3,36.6),1,9,{a:brique,c:0xf4e4dc})
 }
 N.patch(strip(-1.5,1.5,30.3,36.6),4,9,{a:dalle,uv:long})
 const soleil=soils.rang,cour=(r0,r1,o)=>N.patch(hoop(r0,r1,0,27),36,1,{contour:null,...o}),rond=(r,x,z,n)=>[Array.from({length:n},(_,i)=>[x+r*sin(tau*i/n),z+r*cos(tau*i/n)])]
 cour(1.2,1.42,{a:brique,bord:null,c:0xf4dcd0,uv:around1(1.2,1.42,soilSize[brique]),contour:rond(1.42,0,27,36)});cour(.5,1.2,{a:dalle,c:0xfff0d4});cour(0,.5,{a:dalle,c:new T.Color(1.15,.80,.36)})
 for(let i=0;i<12;i++){const a=i*PI/6,L=i%2?1.0:1.14;N.pointe([[.56,-.1],[.56,.1],[L,0]].map(([r,x])=>[r*sin(a)+x*cos(a),27+r*cos(a)-x*sin(a)]),i%2?new T.Color(1.12,.86,.5):new T.Color(.62,.25,.16),i*.17,soleil)}
 const lane=(p,q,z0=36.6,z1=48.7)=>(u,v)=>{const z=mix(z0,z1,v);return [mid(z)+mix(p,q,u),z]},m0=mid(36.6)
 N.lot(N.I.length,{rang:soils.rang++,bord:herbe,a:pave,b:herbe,Y:ground,contour:contourDe(lane(-3.45,3.45,36.6,46.95),1,22)})
 N.patch(strip(-3,3,46.95,48.7),6,2,{uv:(u,v,x,z)=>[x-mid(z)+m0,z],rim:u=>.6*side(u,.14)});const arche=soils.rang
 for(const s of [-1,1]){
  N.patch(lane(s*.3,s*2.6,36.6,46.95),6,22,{contour:null,uv:(u,v,x,z)=>[x-mid(z)+m0,z],rim:u=>.55*ease((u-.7)/.3),wet:(u,v,x,z)=>.05*(1-ease(u/.5))+puddle(u,v,x,z)})
  N.patch(lane(s*2.686,s*3.45,36.6,46.95),3,22,{contour:null,a:dalle,uv:(u,v,x,z)=>[z+s,s*u*.78+1.62],rim:u=>.35+.65*ease((u-.3)/.5),blend:(u,v,x,z,e)=>.62*ease((u-.45)/.4),lift:.062})
 }
 N.patch(lane(-.3,.3,36.6,46.95),2,22,{contour:null,a:dalle,uv:(u,v,x,z)=>[z*.8,u*.6+.18],c:0xd8cbb8,wet:.24});N.patch(lane(-.3,.3,46.95,48.7),2,3,{des:arche-1,a:dalle,uv:(u,v,x,z)=>[z*.8,u*.6+.18],c:0xd8cbb8,wet:.24})
 const n=96,R0=15.5,R1=18.7;N.lot(N.I.length,{rang:soils.rang++,bord:(x,z)=>x<-17&&abs(z-67)<2.7?sable:x<14?herbe:null,a:pave,b:herbe,Y:ground,contour:rond(R1,square.x,square.z,n)})
 const place=soils.rang,ringed=(r0,r1,o={},i0=0,i1=n,nv=max(1,Math.round((r1-r0)/.8)))=>{const f=around1(r0,r1,soilSize[o.a??pave]);N.patch((u,v)=>hoop(r0,r1)(mix(i0,i1,u)/n,v),i1-i0,nv,{uv:(u,v)=>f(mix(i0,i1,u)/n,v),wet:puddle,contour:null,...o})}
 for(const [r0,r1] of [[3.9,6.03],[6.23,8.55],[9.5,12.08],[12.32,14.9]])ringed(r0,r1)
 for(const [r0,r1] of [[8.55,8.95],[14.9,15.5]])ringed(r0,r1,{a:brique})
 for(const [r0,r1] of [[6.03,6.23],[8.95,9.5],[12.08,12.32]])ringed(r0,r1,{a:dalle,c:0xfff2dc,uv:(u,v)=>[u*PI*(r0+r1),v*.5+1.7]})
 N.patch(hoop(2.4,3.9),n,2,{a:herbe,b:terre,c:tonLice,contour:null,wet:-.3,blend:(u,v)=>.5*ease((v-.8)/.2)+.4*(1-ease((v-.2)/.25))})
 const bouche=(i,j,k=2.6)=>{const d=abs((i-j+n*1.5)%n-n/2);return 1-ease((d-k)/3)}
 const bord=(i0,i1)=>ringed(R0,R1,{blend:(u,v,x,z,e)=>{const i=mix(i0,i1,u);return (.95*ease((v-.6)/.36)+.4*e)*(1-max(bouche(i,48),bouche(i,72)))},rim:(u,v)=>ease((v-.35)/.4)*(1-ease((v-.8)/.2))},i0,i1)
 bord(51,69);bord(75,96);bord(0,45);ringed(R0,R1,{b:sable,blend:(u,v)=>.95*ease((v-.12)/.72)*ease(min(u,1-u)/.16),rim:(u,v)=>.5*side(u,.2)},69,75)
 ringed(R0,18.42,{},45,51);ringed(18.42,R1,{a:dalle,c:0xf4e6cc,uv:(u,v)=>[u*3.6,v*.42+1.7]},45,51)
 for(let i=0;i<16;i++){const a=i*PI/8,L=i%2?6.5:8.5;for(const s of [-1,1])N.pointe([[3.9,s*.5],[3.9,0],[L,0]].map(([r,x])=>[r*sin(a)+x*cos(a),square.z+r*cos(a)-x*sin(a)]),new T.Color(s>0?0xb9674a:0xffedcc),i*.17,place)}
 const calade=x=>x<17.2||x>27.2?null:herbe
 N.patch((u,v)=>{const z=mix(64.9,69.1,v);return [mix(16.14+.15*sin(z*2.3)+.08*sin(z*5.9+1),29.2,u),z]},26,14,{a:galet,bord:calade,uv:(u,v,x,z)=>[x*1.02,z],rim:(u,v)=>.5*side(v,.2),wet:-.24})
 for(const s of [-1,1])N.patch(strip(16.2,29.2,67+s*2.1,67+s*3.4),26,2,{a:dalle,bord:calade,uv:(u,v,x,z)=>[x,z*s],rim:(u,v)=>.3+.7*ease(v),blend:(u,v)=>.55*ease((v-.4)/.6),wet:-.2})
})
soilWorks.push(N=>{
 const {terre,sable,herbe}=soil,side=(u,w)=>1-ease(min(u,1-u)/w),pre=(x,z)=>tonHerbe(x,z).multiplyScalar(1+.09*sin(z*PI/2.4)*(1-ease(max(abs(x+40)-10.5,abs(z-68)-12.5)/2.5))),bords=(k,x,z)=>tonVille.clone().lerp(pre(x,z),k)
 N.patch(strip(-54.4,-17,49.7,90.3),18,33,{a:herbe,b:terre,rang:3,jouxte:true,c:(u,v,x,z)=>pre(x,z),blend:(u,v,x,z,e)=>(.13+.26*e)*ease(min(u,1-u,v*1.1,1.1-v*1.1)/.08),wet:-.4,bord:herbe})
 const large=x=>mix(3.05,2.35,ease((-28.4-x)/6)),berge=v=>.97*side(v,.27)
 N.patch((u,v)=>{const x=mix(-17.4,-34.3,u);return [x,67+(v-.5)*2*large(x)]},22,12,{a:sable,wet:-.3,blend:(u,v)=>berge(v),c:(u,v,x,z)=>bords(berge(v),x,z),voie:(u,v,x,z)=>z-67+.18*sin(x*.31)})
 const rive=(u,v,z)=>max(.97*side(u,.24)*(u<.5?1:ease((abs(z-67)-1.2)/1.7)),.97*side(v,.07))
 N.patch(strip(-42.2,-34.2,55.2,80.8),12,26,{a:sable,bord:(x,z)=>x>-34.6&&abs(z-67)<1.7?sable:herbe,wet:-.3,blend:(u,v,x,z)=>rive(u,v,z),c:(u,v,x,z)=>bords(rive(u,v,z),x,z),voie:(u,v,x,z)=>abs(z-68)<11.5?x+36.6+.1*sin(z*.4):9})
})
quarter='sol'
if(layered)chantier(M=>{const r=dice(77)
 for(const s of [-1,1])for(let i=0;i<12;i++){const z=36.62+i*.862,x=mid(z+.42)+s*2.6;M.box(x,.026,z+.43,.17,.11,.835,pick([0xd9c3a2,0xcbb596,0xc4ab8c],floor(r(3))),10,{ry:slant(z+.42),skip:'u',soft:.5})}
 for(const s of [-1,1])for(const k of [0,1])M.box(mid(36.6)+s*(2.88+k*.4),.026,36.58,.39,.11,.17,k?0xcbb596:0xd9c3a2,10,{skip:'u',soft:.5})
 for(let i=0;i<12;i++){const x=17.9+i*1.02,y=ground(x,67),rz=Math.atan(ground(x+.5,67)-ground(x-.5,67));for(let k=0;k<4;k++)M.box(x,y-.027,65.42+k*1.053,.2,.09,1.03,pick([0xd4bd9b,0xc2aa8a,0xb7a58f],floor(r(3))),10,{rz,skip:'u',soft:.5})}
 for(const [x,z] of [[-2.35,36.3],[2.35,36.3],[mid(49.9)-2.5,50.7],[mid(49.9)+2.5,50.7],[16.75,64.95],[16.75,69.05],[28.9,63.6],[28.9,70.4]])M.lathe(x,ground(x,z),z,[[.2,0],[.19,.22],[.15,.42],[.09,.52],[0,.55]],0xcdb795,10,9,{fade:.6})
},{cast:false})

const soilGLSL={
 head:`precision highp sampler2DArray;uniform sampler2DArray uSol;uniform samplerCube uEcho;uniform vec4 uSpot;uniform float uTime,uDusk,uNight,uClear,uReflet13;uniform vec3 uTintA[8],uTintB[8],uMoy[8];uniform float uBump[8];
  varying vec2 vTile,vPlan;varying vec4 vMat;varying float vRim,vVoie;varying vec3 vPlace;${ciel.glsl}
  struct Sol{vec3 c;float h;vec2 d;};
  Sol lay(vec2 uv,float k,vec4 n){
   int i=int(k+.5);vec4 q=textureGrad(uSol,vec3(uv,k),dFdx(uv),dFdy(uv));Sol s;s.h=q.a;s.d=vec2(dFdx(q.a),dFdy(q.a))*uBump[i]; // la pente se lit d'un point à son voisin : une lecture au lieu de trois
   // Chaque pierre porte un numéro : sa nuance dépend aussi de l'endroit, donc aucun carreau ne se répète à l'identique.
   s.c=mix(uTintA[i],uTintB[i],abs(fract(q.b*.93+n.r*1.9)*2.-1.))*q.r*q.r*4.;
   bool stone=i!=2&&i!=3&&i!=4;
   float ou=n.g*.62+n.w*.38+vRim*.42-.06;if(stone&&ou>.46){float moss=clamp(q.g*1.15+.55*(1.-smoothstep(.22,.5,q.a)),0.,1.)*smoothstep(.46,.72,ou);s.c=mix(s.c,vec3(.105,.155,.030)*(.45+q.r*1.7),moss*.88);} // la mousse, là où elle pousse
   if(i==4)s.c*=mix(vec3(1.),vec3(1.5,1.22,.55),q.g*.7);
   s.c*=mix(.5,1.04,smoothstep(-.05,stone?.6:.4,q.a));return s;}
  vec3 skyOf(vec3 r){float y=clamp(r.y,0.,1.);vec3 d=mix(vec3(.80,.88,.92),vec3(.20,.50,.88),pow(y,.5)),e=mix(vec3(1.,.60,.36),vec3(.40,.40,.66),pow(y,.55)),n=mix(vec3(.10,.15,.30),vec3(.02,.035,.10),y);return mix(mix(d,e,uDusk),n,uNight);}
  // Le reflet est lu dans une vue prise au milieu du quartier, redressée pour l'endroit où l'on regarde.
  vec3 echo(vec3 p,vec3 r,float blur){r.y=abs(r.y)+.02;vec3 far=skyOf(r);if(uSpot.w<.5)return far;vec2 o=p.xz-uSpot.xz;float a=max(dot(r.xz,r.xz),1e-4),b=dot(o,r.xz),c=min(0.,dot(o,o)-uSpot.w*uSpot.w),s=(-b+sqrt(max(0.,b*b-a*c)))/a;vec3 q=p+r*min(s,60.)-uSpot.xyz;return mix(far,textureLod(uEcho,q,blur).rgb,uClear);}`,
 color:`vec4 n1=texture(uSol,vec3(vPlan/31.,8.)),n2=texture(uSol,vec3(vPlan.yx/8.3+.37,8.));
  float loin=length(vViewPosition),sec=1.,calme=0.;bool couvert=false; // sec : la pierre nue a son peu d'éclat, la neige n'en a pas ; calme : la glace ne se ride pas
  //avant
  // Dans le pays, l'herbe prend la couleur du relief et la matière n'y ajoute que son grain ; tout grain s'efface au loin.
  #ifdef PAYS
  float nu=max(clamp(vVoie-10.,0.,1.),smoothstep(28.,78.,loin));
  #define GRAIN(S,uv,k) if(nu>.99)S=Sol(vec3(1.),.5,vec2(0.));else S=lay(uv,k,nn); // au loin, plus aucune image à lire
  #define TON(S,k) S.c=k==4?vColor*mix(mix(pow(S.c/uMoy[4],vec3(.82))*vec3(.60,.72,.70),S.c/uMoy[4],vRim),vec3(1.),nu):mix(S.c,uMoy[k],nu)*(k==2?mix(vec3(1.32,1.44,1.42),vec3(1.),vRim):vec3(1.));
  #else
  #define GRAIN(S,uv,k) S=lay(uv,k,nn);
  #define TON(S,k)
  #endif
  Sol ground0=Sol(vec3(.5),.55,vec2(0.));float turf=0.,pool=0.,damp=0.;
  if(!couvert){ // sous la neige épaisse, ni pierres, ni herbe, ni flaques à calculer
  vec4 nn=vec4(n1.r*.6+n2.g*.4,n1.g,n1.b*.62+n2.b*.38,n2.r);int ka=int(vMat.x+.5),kb=int(vMat.y+.5);
  GRAIN(ground0,vTile,floor(vMat.x+.5)) TON(ground0,ka) turf=vMat.z<=0.?0.:clamp(vMat.z*1.5-.25+((n2.r-.5)*.9+(texture(uSol,vec3(vPlan/1.9+.13,8.)).g-.5)*.9)*(1.-abs(vMat.z*2.-1.)),0.,1.);
  if(turf>.002){vec2 far=vPlan/(vMat.y>3.5?2.6:vMat.y>2.5?3.:3.6);Sol over;GRAIN(over,far,floor(vMat.y+.5)) TON(over,kb) float q=kb==4?.85:1.25,A=ground0.h+(1.-turf)*q,B=over.h*.8+turf*q,m=max(A,B)-.16,wa=max(A-m,0.),wb=max(B-m,0.),w=wb/(wa+wb);ground0.c=mix(ground0.c,over.c,w);ground0.d=mix(ground0.d,over.d,w);ground0.h=mix(ground0.h,over.h*.6+.3,w);}
  // Ornières : deux sillons de roue qui serpentent et s'effacent par endroits, un bourrelet de chaque côté.
  float creux=0.,orn=0.;
  if(abs(vVoie)<2.){float axe=vVoie+(n1.b-.5)*.5,sillon=abs(abs(axe)-.62),voie=(1.-smoothstep(1.4,2.,abs(vVoie)))*(.18+.82*smoothstep(.36,.56,n2.b*.5+n1.r*.5))*(1.-turf);creux=exp(-sillon*sillon*30.)*voie;orn=.55*exp(-(sillon-.29)*(sillon-.29)*80.)*voie-creux;ground0.h+=orn*.3;ground0.c*=1.-.44*creux+.26*max(0.,orn);}
  ground0.d+=vec2(dFdx(orn),dFdy(orn))*.06;
  // Usure et poussière à grande échelle : l'\u0153il ne retrouve pas le carreau.
  #ifdef PAYS
  ground0.c*=mix(mix(vec3(.88,.87,.88),vec3(1.12,1.10,1.06),nn.w*.55+n1.g*.45),vec3(1.),nu);ground0.d*=1.-nu;
  #else
  ground0.c*=mix(vec3(.80,.78,.80),vec3(1.16,1.13,1.08),nn.w*.55+n1.g*.45);ground0.c*=1.-.34*vRim*(1.-turf*.6);
  #endif
  // Une planche s'égoutte : l'eau n'y reste que dans les fentes.
  float level=(nn.z-.67+vMat.w+creux*.16-(kb==4?turf*.3:0.)-(ka==4?.3-turf*.3:0.))*7.;if(abs(vMat.x-5.)<.5)level=min(level,.42+.3*nn.w);pool=level>0.?smoothstep(-.015,.05,min(level,.97)-ground0.h):0.;damp=smoothstep(-1.5,.35,level);
  ground0.c*=(1.-vec3(.50,.51,.50)*damp*.86)*(1.-vec3(.38,.34,.34)*pool);
  #ifdef PAYS
  diffuseColor.rgb=ground0.c;
  #else
  diffuseColor.rgb=ground0.c*vColor;
  #endif
  }`,
 air:`#ifdef PAYS
  outgoingLight=mix(lointain(outgoingLight*nuage(vPlace.xz),vPlace,.0026),outgoingLight,vRim);
  #else
  if(vPlan.x<-24.)outgoingLight*=mix(1.,nuage(vPlace.xz),smoothstep(-24.,-34.,vPlan.x));
  #endif
  #include <opaque_fragment>`,
 normal:`{vec2 px=dFdx(vPlace.xz),py=dFdy(vPlace.xz),d=ground0.d*(1.-pool);float det=px.x*py.y-px.y*py.x;vec3 flatN=normal;
   d=vec2(d.x*py.y-d.y*px.y,d.y*px.x-d.x*py.x)/(abs(det)>1e-9?det:1e-9);normal=normalize(normal-d.x*viewMatrix[0].xyz-d.y*viewMatrix[2].xyz);
   gleam=max(damp*.42*smoothstep(.2,.8,ground0.h),pool);
   if(gleam>.01){vec3 see=normalize(vViewPosition),n0=normal;
    if(pool>.002){vec2 rip=vec2(0.);
     if(calme<.99){float k=log2(max(loin,1.));rip=(textureLod(uSol,vec3(vPlan*.7+uTime*vec2(.021,.013),8.),k).rg-.5)*.055+(textureLod(uSol,vec3(vPlan*2.1-uTime*vec2(.03,.045),8.),k+1.6).ba-.5)*.03;} // l'eau ne ride que les flaques
     vec3 wave=normalize(flatN+rip.x*viewMatrix[0].xyz+rip.y*viewMatrix[2].xyz);n0=normalize(mix(normal,wave,pool));}
    float graze=1.-clamp(dot(see,n0),0.,1.),F=mix(.045+.5*pow(graze,5.),.05+.95*pow(graze,3.6),pool);
    mirror=echo(vPlace,(vec4(reflect(-see,n0),0.)*viewMatrix).xyz,mix(4.6,.6,pool))*F*gleam;diffuseColor.rgb*=1.-F*pool;normal=n0;}}`,
 lampes:`#include <lights_phong_pars_fragment>
  #undef RE_Direct
  #define RE_Direct RE_Direct_Sol
  void RE_Direct_Sol(const in IncidentLight directLight,const in vec3 geometryPosition,const in vec3 geometryNormal,const in vec3 geometryViewDir,const in vec3 geometryClearcoatNormal,const in BlinnPhongMaterial material,inout ReflectedLight reflectedLight){
   vec3 irradiance=saturate(dot(geometryNormal,directLight.direction))*directLight.color;reflectedLight.directDiffuse+=irradiance;
   if(material.specularStrength>.004)reflectedLight.directSpecular+=irradiance*BRDF_BlinnPhong(directLight.direction,geometryViewDir,geometryNormal,material.specularColor,material.specularShininess)*material.specularStrength;}
  #undef RE_IndirectDiffuse
  #define RE_IndirectDiffuse(irradiance,a,b,c,d,material,reflectedLight) reflectedLight.indirectDiffuse+=irradiance
 `}
function soilMaterial(pays=false){
 const m=new T.MeshPhongMaterial({vertexColors:true,specular:0xfff2d8,shininess:30}),of=k=>soilTints.map(q=>new T.Color(q[k]));if(pays){m.defines={...m.defines,PAYS:1};m.fog=false}
 soils.uniforms??={...ciel.commun,uMoy:{value:soilMoy.map(q=>new T.Color(...q))},uSol:{value:soils.layers},uEcho:{value:null},uSpot:{value:new T.Vector4(0,0,0,0)},uClear:{value:0},uReflet13:{value:1},uTintA:{value:of(0)},uTintB:{value:of(1)},uBump:{value:soilBump},uTime:airs.uTime,uDusk:airs.uDusk,uNight:airs.uNight}
 m.onBeforeCompile=s=>{
  Object.assign(s.uniforms,soils.uniforms,{uContact:airs.uContact,uPlan:airs.uPlan,uCadre:airs.uCadre});s.vertexShader=assise.vertex(s.vertexShader);s.fragmentShader=assise.sol(s.fragmentShader)
  s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nattribute vec2 tile;attribute vec4 mat;attribute float rim,voie;varying vec2 vTile,vPlan;varying vec4 vMat;varying float vRim,vVoie;varying vec3 vPlace;').replace('#include <begin_vertex>','#include <begin_vertex>\nvTile=tile;vPlan=position.xz;vMat=mat;vRim=rim;vVoie=voie;vPlace=(modelMatrix*vec4(position,1.)).xyz;')
  s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\n'+soilGLSL.head).replace('#include <color_fragment>',soilGLSL.color).replace('#include <specularmap_fragment>',`float specularStrength=uReflet13*(.035*sec+${pays?'.12*damp+.16':'.34*damp+.9'}*pool),gleam=0.;vec3 mirror=vec3(0.);`).replace('#include <normal_fragment_maps>',soilGLSL.normal).replace('#include <emissivemap_fragment>','totalEmissiveRadiance+=mirror;').replace('#include <opaque_fragment>',soilGLSL.air).replace('#include <lights_phong_pars_fragment>',soilGLSL.lampes).replace('#include <lights_phong_fragment>','#include <lights_phong_fragment>\nmaterial.specularShininess=mix(16.,240.,max(pool,damp*.25));')
 }
 m.customProgramCacheKey=()=>pays?'sols-pays':'sols';return m
}
function loadSoils(){soils.layers=planches.image(soilPx,soilFiles.length,8);return planches.pile(soils.layers,soilFiles.map(nom=>'sol-'+nom+'.webp?v=20'),{vue:()=>{soils.left--},repos:24})}
quarter='sol'
if(layered)works.push(()=>{
 const L=[],suite=g=>()=>{if(!g.next().done)works.unshift(suite(g))}
 works.unshift(...[...soilWorks,...soils.dehors].map(f=>()=>{const N=new Nappe();N.pays=soils.dehors.includes(f);N.file=[];f(N);L.push(N);works.unshift(...N.file)}),()=>works.unshift(...L.flatMap(N=>N.lots.map(p=>suite(tailler(N,L,p)))),suite(coudre(L)),...L.map(N=>()=>{
  N.I=N.lots.flatMap(p=>p.F);const m=new T.Mesh(N.geometry(),N.pays?soils.peau??=soilMaterial(true):soils.skin??=soilMaterial());m.receiveShadow=true;Object.assign(m.userData,{scenery:true,q:'sol',pays:N.pays});soils.sheets.push(m)
 })))
})
if(layered&&typeof Image==='function'&&typeof document.createElement==='function')chantier29.a(loadSoils)

const echoes={rt:null,cube:null,face:-1,spot:null,dusk:-9,night:-9,places:{
 place:{x:0,z:67,y:1.5,r:18.5,see:'pont hotel coeur est ouest nord sud'},quai:{x:31.4,z:66,y:0,r:15,see:'quai front large mer fond'},rue:{x:mid(43.5),z:43.5,y:1.3,r:3.6,see:'arene rue pont coeur'},parvis:{x:0,z:33.4,y:1.4,r:8.5,see:'arene rue'}}}
const echoSpot=()=>{const {place,quai,rue,parvis}=echoes.places;return here.x<-20?null:here.x>21?quai:here.z<36.6?parvis:here.z<51.4&&abs(here.x)<5?rue:place}
const echoed=4
function seekEcho(){
 if(!soils.laid||!roam.active||!outside||roomNow||R.info===undefined||typeof aisance==='object'&&aisance.voile&&aisance.file.length)return
 const spot=echoSpot();if(!spot||echoes.face<0&&spot===echoes.spot&&abs(lens.dusk-echoes.dusk)<.09&&abs((lens.night||0)-echoes.night)<.12)return
 if(!echoes.rt){echoes.rt=new T.WebGLCubeRenderTarget(192,{generateMipmaps:true,minFilter:T.LinearMipmapLinearFilter,colorSpace:T.SRGBColorSpace});echoes.cube=new T.CubeCamera(.4,96,echoes.rt);for(const c of echoes.cube.children)c.layers.set(echoed)}
 const {rt,cube}=echoes;if(typeof peep==='object')peep.on=false
 if(echoes.face<0){Object.assign(echoes,{face:0,spot,dusk:lens.dusk,night:lens.night||0});const w=toWorld(spot.x,spot.z);cube.position.set(w.x,spot.y,w.z);if(cube.coordinateSystem!==R.coordinateSystem){cube.coordinateSystem=R.coordinateSystem;cube.updateCoordinateSystem()}cube.updateMatrixWorld()
  for(const o of town.children)if(o.userData.q)o.traverse(q=>q.layers.enable(echoed));backdrop.traverse(o=>o.layers.enable(echoed));world.traverse(o=>{if(o.isLight)o.layers.enable(echoed)})}
 const on=new Set(echoes.spot.see.split(' ')),kept=town.children.map(o=>o.visible),roots=[a.root,b.root,a.shadow,b.shadow].filter(Boolean),was=roots.map(o=>o.visible),auto=R.shadowMap.autoUpdate
 for(const o of town.children){o.visible=on.has(o.userData.q);if(o.visible)o.layers.enable(echoed)}for(const o of soils.sheets)o.visible=false;for(const o of roots)o.visible=false
 R.shadowMap.autoUpdate=false;const mips=rt.texture.generateMipmaps;rt.texture.generateMipmaps=mips&&echoes.face===5
 R.setRenderTarget(rt,echoes.face);R.render(world,cube.children[echoes.face]);R.setRenderTarget(null)
 rt.texture.generateMipmaps=mips;R.shadowMap.autoUpdate=auto;town.children.forEach((o,i)=>o.visible=kept[i]);roots.forEach((o,i)=>o.visible=was[i])
 if(++echoes.face>5){echoes.face=-1;const w=toWorld(echoes.spot.x,echoes.spot.z);soils.uniforms.uEcho.value=rt.texture;soils.uniforms.uSpot.value.set(w.x,echoes.spot.y,w.z,echoes.spot.r)}
}
function poserSols(){
 if(soils.laid||soils.left||soils.sheets.length<soilWorks.length+soils.dehors.length)return false
 soils.laid=true;town.add(...soils.sheets);for(const o of town.children.filter(o=>o.userData.ancien)){o.removeFromParent();o.geometry.dispose()}signal('sols',{});return true
}
function drawSoils(d){
 if(soils.sheets.length<soilWorks.length+soils.dehors.length)return
 poserSols()
 const q=echoSpot();soils.uniforms.uClear.value=mix(soils.uniforms.uClear.value,echoes.face<0&&echoes.spot&&(!q||q===echoes.spot)?1:0,.16);seekEcho()
}
if(!R.software)listeners.push(name=>{if(name==='draw'&&roam.active)drawSoils()})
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
function sacPendu11(M,x,y,z){M.at(x,y,z,.35,()=>{
 M.lathe(0,0,0,[[.002,.004],[.11,.006],[.20,.036],[.262,.115],[.282,.235],[.262,.36],[.205,.475],[.125,.555],[.070,.592],[.074,.618],[.122,.672],[.112,.688],[.030,.640]],0xd9bf8e,9,16)
 const tourne=(r,h,n,k=0)=>Array.from({length:n+1},(_,i)=>[r*sin(tau*i/n+k),h+.006*sin(tau*i/n*2),r*cos(tau*i/n+k)])
 for(const h of [.594,.610])M.strand(tourne(.078,h,12),()=>.014,0xa8763f,0,5)
 for(const k of [0,1])M.at(0,0,0,k*PI/2,()=>M.strand([[0,.86,0],[-.055,.79,0],[-.150,.655,0],[-.250,.43,0],[-.297,.24,0],[-.262,.085,0],[-.150,-.006,0],[0,-.018,0],[.150,-.006,0],[.262,.085,0],[.297,.24,0],[.250,.43,0],[.150,.655,0],[.055,.79,0],[0,.86,0]],()=>.019,0xb48a4e,0,5))
 M.strand(Array.from({length:11},(_,i)=>{const v=-.5+i/10*4.3;return [.050*sin(v),.868+.050*cos(v),0]}),u=>.016*(1-.45*max(0,u-.75)/.25),iron,0,6);M.ball(0,.945,0,.034,.040,.034,iron,0,8)})}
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
   const Y=q.at(0)-.5;M.box(0,Y,-.85,.2,.24,1.7,wood,3);M.box(0,Y-.36,-.4,.12,.12,.86,wood,3,{rx:-.72});M.cyl(0,Y-.24,-1.5,.15,.15,.1,iron,0,10,{rz:PI/2});M.cyl(0,Y-1.35,-1.5,.020,.020,2.1,hemp,9,6);sacPendu11(M,0,Y-3.28,-1.5)})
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
  const b9=o.isInstancedMesh?o.boundingSphere:o.geometry?.boundingSphere
  if(!wideSight.call(this,o))return false;if(!peep.on||peep.z<51||o===a.root||!b9||o.matrixWorld.elements[13]>90)return true
  peep.ball.copy(b9).applyMatrix4(o.matrixWorld);return hypot(peep.ball.center.x,peep.ball.center.z)+peep.ball.radius>27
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
 lez(M,F,S,D,av,c,{long=s=>s,w=.34,vent=()=>0,envers=.62,lueur=-.1,plat=-1}={}){
  const e=.008,n0=(t,q,k,R)=>{const f=q=>{const A=F(min(1,t+e),q,k),B=F(max(0,t-e),q,k),C=F(t,min(R[R.length-1],q+e),k),G=F(t,max(R[0],q-e),k),a=[A[0]-B[0],A[1]-B[1],A[2]-B[2]],b=[C[0]-G[0],C[1]-G[1],C[2]-G[2]];return [a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]]};let n=f(q);if(hypot(...n)<1e-9)n=f(q+(q<R[0]+.5?.04:-.04));return n}
  const bas=D.filter(y=>y<=plat);for(const [k,R,na] of [[1,S,av],...bas.length>1?[[0,bas,1],[0,D.slice(bas.length-1),av]]:[[0,D,av]]]){const d=k?1:-1;M.color(c);M.demi=0;const q=M.n
   for(const y of R)for(let i=0;i<=na;i++){const t=(1-cos(PI*i/na))/2,p=F(t,y,k),n=n0(t,y,k,R);M.vert(p[0],p[1],p[2],n[0]*d,n[1]*d,n[2]*d,t*w,long(y,t),9,vent(t,y),lueur,k?1:envers)}
   for(let j=0;j<R.length-1;j++)for(let i=0;i<na;i++){const a=q+j*(na+1)+i,b=a+na+1;if(k){M.tri(a,a+1,b);M.tri(a+1,b+1,b)}else{M.tri(a,b,a+1);M.tri(a+1,b,b+1)}}}
 },
 auvent(M,top,{lanes=9,colors=[0xf6ead0],drop=.24,bombe=.042,kind='rond',sway=()=>0,vent=.03,r=.085,av=5,bas=2,etroit=0}={}){
  if(!builtTown&&typeof congeres12==='object')congeres12.toiles.push({m:M.m,top})
  const e=.004,d=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]],un=a=>{const L=hypot(...a)||1;return a.map(v=>v/L)},plus=(p,n,k)=>[p[0]+n[0]*k,p[1]+n[1]*k,p[2]+n[2]*k]
  const pente=(u,v)=>{const f=v=>{const a=d(top(min(1,u+e),v),top(max(0,u-e),v)),b=d(top(u,min(1,v+e)),top(u,max(0,v-e)));return [a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]]};let n=f(v);if(hypot(...n)<1e-10)n=f(v+.04);n=un(n);return n[1]<0?n.map(v=>-v):n}
  const chute=x=>drop*(kind==='pointe'?.34+.66*(1-abs(x)):kind==='droit'?1:.58+.42*sqrt(max(0,1-x*x))),bords=new Map(),bord=u=>{const k=u.toFixed(5);let q=bords.get(k);if(!q){const p=top(u,1),T=un(d(p,top(u,1-e)));q={p,h:un([T[0],0,T[2]]),a:atan2(-T[1],hypot(T[0],T[2]))};bords.set(k,q)}return q}
  const F=l=>(t,q,k)=>{const u=(l+t)/lanes,x=2*t-1,g=k?bombe*max(0,1-x*x)**.75*(etroit?min(1,q+.02)**etroit:1):0;if(q<=1)return plus(top(u,q),pente(u,q),g)
   const {p,h,a}=bord(u),b=mix(a,PI/2,min(1,q-1)),o=r*(sin(b)-sin(a)),z=max(0,q-2),y=r*(cos(b)-cos(a))-z*chute(x),c=[p[0]+h[0]*o,p[1]+y,p[2]+h[2]*o];if(q<=2)return plus(c,[h[0]*sin(b),cos(b),h[2]*sin(b)],g)
   return plus(c,h,k?g*(1-.35*z)*(z>.94?max(0,1-z)/.06:1):0)}
  const A=top(.5-.5/lanes,.6),B=top(.5+.5/lanes,.6),w=hypot(...d(B,A)),Lr=hypot(...d(top(.5,1),top(.5,0))),S=[...Array(bas+1)].map((_,i)=>i/bas).concat([1.5,2,2.5,2.95,3]),D=(bas>2?[0,.5,1]:[0,1]).concat([1.6,2.3,3])
  const [g0,g1,g2]=[0,.5,1].map(q=>top(q/lanes,1)),tendu=hypot(...d(g1,g0.map((v,i)=>(v+g2[i])/2)))<.004
  for(let l=0;l<lanes;l++)craft.lez(M,F(l),S,D,av,colors[l%colors.length],{w,plat:tendu?1:-1,long:(q,t)=>q<=1?q*Lr:q<=2?Lr+r*1.2*(q-1):Lr+r*1.2+(q-2)*chute(2*t-1),vent:(t,q)=>q<=1?sway((l+t)/lanes,q):q<=2?0:vent*(q-2)**2})
  return u=>{const l=min(lanes-1,floor(u*lanes));return F(l)(u*lanes-l,3,0)}
 },
 valance(M,f,{lanes=8,drop=.24,colors,kind='rond',sway=.03,bombe=.030,av=5}={}){
  const e=.004,chute=x=>drop*(kind==='pointe'?.34+.66*(1-abs(x)):kind==='droit'?1:.58+.42*sqrt(max(0,1-x*x)))
  for(let l=0;l<lanes;l++){const F=(t,q,k)=>{const u=(l+t)/lanes,x=2*t-1,p=f(u),a=f(min(1,u+e)),b=f(max(0,u-e)),dx=a[0]-b[0],dz=a[2]-b[2],L=hypot(dx,dz)||1,g=k?bombe*max(0,1-x*x)**.75*(1-.3*q)*(q>.94?max(0,1-q)/.06:1)*min(1,.35+q*4):0;return [p[0]+dz/L*g,p[1]-q*chute(x),p[2]-dx/L*g]}
   const w=hypot(f((l+1)/lanes)[0]-f(l/lanes)[0],f((l+1)/lanes)[2]-f(l/lanes)[2]);craft.lez(M,F,[0,.4,.76,.95,1],[0,1],av,colors[l%colors.length],{w,long:(q,t)=>q*chute(2*t-1),vent:(t,q)=>sway*q*q})}
 },
 stud(M,x,z,h,s=.1,c=0x7d5637,{de=true}={}){if(de)M.lathe(x,0,z,[[s*1.27,-.05],[s*1.33,.050],[s*1.02,.088],[0,.088]],0xb7afa4,0,11);M.cyl(x,(h+(de?.07:0))/2,z,s*.72,s*.62,h-(de?.07:0),c,3,9)},
 peg(M,x,y,z,o={}){M.cyl(x,y,z,.018,.022,.05,0xd9b98a,3,8,{rx:PI/2,...o})},
 trestle(M,x,z,h,w,c=0x8a6240){for(const f of [-1,1])M.box(x,h/2,z+f*w*.3,.07,h*1.04,.07,c,3,{rx:f*.2,fade:.6});M.box(x,h-.05,z,.08,.08,w*.8,c,3);M.box(x,h*.42,z,.05,.05,w*.52,c,3)},
 decking(M,x,y,z,w,d,n,c,r){for(let i=0;i<n;i++)craft.planche(M,x,y+r(-.003,.003),z+(i-(n-1)/2)*d/n,w+r(-.025,.025),.055,d/n-.010,mixColor(c,0x7a5230,r(.30)),3,{r:.022,b:.014,k:1,dessous:y>.6})},
 tray(M,x,y,z,w,d,h=.15,c=0xd0a060,tilt=.24){M.at(x,y,z,0,()=>{craft.planche(M,0,.014,0,w-.03,.028,d-.03,mixColor(c,0x5a4030,.40),3,{r:.02,b:.006,k:1});for(const s of [-1,1]){const H=h*(s<0?.62:1.12);craft.planche(M,0,H/2+.006,s*(d/2-.012),w-.01,H,.036,c,3,{r:.014,b:.011,k:1});craft.planche(M,s*(w/2-.012),h*.80/2+.004,0,.036,h*.80,d-.05,mixColor(c,0x9a6a40,.32),3,{r:.014,b:.011,k:1});for(const f of [-1,1]){const Q=h*(f<0?.62:1.12)+.034;M.cyl(s*(w/2-.012),Q/2,f*(d/2-.012),.027,.026,Q,0x8a6240,3,6)}}},{rx:tilt})},
 fruit(M,x,y,z,r,c,o={}){M.ball(x,y,z,r,r*(o.tall||.94),r,c,0,o.n||8,{shade:.32,bump:o.bump||0});if(o.stem!==0)M.cyl(x,y+r*(o.tall||.94)*.98,z,.008,.010,r*.55,0x5a4326,0,5,{rz:.3})},
 carrot(M,x,y,z,ry,c=0xe8762c,L=.24){M.at(x,y,z,ry,()=>{M.lathe(0,0,0,[[.004,-L],[.02,-L*.6],[.034,-L*.1],[.03,0],[0,.012]],c,0,6,{rx:PI/2});for(let i=0;i<3;i++)M.sheet([[.0,.01,-.01],[.03*(i-1)+.018,.05,-.13],[.03*(i-1)-.02,.03,-.17]],i%2?0x5f9a3a:0x7db348,0)})},
 cabbage(M,x,y,z,r,c=0x8fb85a){M.ball(x,y+r*.8,z,r*.82,r*.78,r*.82,mixColor(c,0xe4f0b0,.35),0,10,{bump:.06,shade:.3});for(let i=0;i<6;i++){const a=i*tau/6+x,s=sin(a),k=cos(a);M.sheet([[x+s*r*.4,y+.02,z+k*r*.4],[x+s*r*.95-k*r*.5,y+r*.55,z+k*r*.95+s*r*.5],[x+s*r*1.02,y+r*1.02,z+k*r*1.02,0,1.1],[x+s*r*.95+k*r*.5,y+r*.55,z+k*r*.95-s*r*.5]],mixColor(c,0x5f8f3a,i%2*.35),0)}},
 pumpkin(M,x,y,z,r,c=0xe0792c){for(let i=0;i<7;i++){const a=i*tau/7;M.ball(x+sin(a)*r*.46,y+r*.62,z+cos(a)*r*.46,r*.56,r*.62,r*.56,mixColor(c,0xc85a20,i%2*.35),0,6,{shade:.35})}M.lathe(x,y+r*1.12,z,[[.03,0],[.02,.06],[.028,.1]],0x6f7a3a,3,5,{rz:.2})},
 grapes(M,x,y,z,c=0x6a3a78){for(let i=0;i<11;i++){const k=i<5?0:i<8?1:i<10?2:3,a=i*2.4;M.ball(x+sin(a)*.05*(1-k*.24),y-.044*k,z+cos(a)*.05*(1-k*.24),.037,.037,.037,mixColor(c,0xa06ab0,i%3*.22),0,7)}M.at(x,y+.030,z-.030,.4,()=>craft.galbe(M,[[0,-.105],[.034,-.060],[.092,-.070],[.070,-.012],[.095,.030],[.036,.034],[0,.075],[-.036,.034],[-.095,.030],[-.070,-.012],[-.092,-.070],[-.034,-.060]],[[0,0],[.006,.010]],0x5f9a3a,0,{dessous:true,bombe:.014}),{rx:-.35});M.cyl(x,y+.060,z,.008,.010,.05,0x6f5a34,0,5)},
 fish(M,x,y,z,ry,L=.3,c=0x7f9db0,o={}){M.at(x,y,z,ry,()=>{const h=o.h||.2,w=.13;if(M.gros9){M.ball(0,.0,0,L*.5,L*w,L*h*.5,mixColor(c,0xdfe8ec,.25),0,6);M.sheet([[L*.44,.01,0],[L*.66,.012,L*.15],[L*.66,.012,-L*.15]],c,0);return}const n=L>.35?8:6;M.ball(0,.0,0,L*.5,L*w,L*h*.5,0xdfe8ec,0,n);M.ball(0,L*.03,0,L*.485,L*w*.92,L*h*.46,c,0,n);M.sheet([[L*.44,.01,0],[L*.66,.012,L*.15],[L*.6,.012,0],[L*.66,.012,-L*.15]],c,0);M.sheet([[-L*.05,L*w,0],[L*.12,L*w*1.55,.004],[L*.2,L*w*.8,0]],c,0);for(const s of [-1,1])M.ball(-L*.36,L*w*.45,s*L*h*.3,.012,.012,.01,0x15151c,0,4);if(o.spots)for(let i=0;i<5;i++)M.ball(-L*.2+i*L*.12,L*w*.93,(i%2?1:-1)*L*.02,.012,.006,.012,o.spots,0,4)},{rz:o.rz||0,rx:o.rx||0})},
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
 bouquet(M,x,y,z,s,c1,c2,r,kind=0){const n=13,loin=!!M.gros9,S9=s*(loin?1.3:1);for(let i=0;i<n;i+=loin?2:1){const a=i*2.4,q=.035+.034*sqrt(i),X=x+sin(a)*q*s*1.7,Z=z+cos(a)*q*s*1.7,Y=y+(.36-q*.9+r(.05))*s;M.cyl((x+X)/2,(y+Y)/2+.03*s,(z+Z)/2,.006,.006,.3*s,0x5f8f3f,6,3,{rz:-(X-x)*2.2,rx:(Z-z)*2.2,sway:.004,open:true});const c=i%3?c1:c2
   {const s=S9
   if(kind===1){M.lathe(X,Y-.02*s,Z,[[.012*s,0],[.042*s,.03*s],[.046*s,.075*s],[.02*s,.1*s]],c,0,6,{sway:.012})}
   else if(kind===2)M.lathe(X,Y-.03*s,Z,[[.01*s,0],[.036*s,.02*s],[.024*s,.045*s],[.031*s,.065*s],[.018*s,.095*s],[.022*s,.115*s],[0,.16*s]],c,0,5,{sway:.012})
   else{
    M.sheet(Array.from({length:10},(_,k)=>{const b=k*tau/10+i,q=(k%2?.026:.062)*s;return [X+sin(b)*q,Y+(k%2?.0:.012)*s,Z+cos(b)*q,.012,k%2?.8:1.08]}),c,0);M.lathe(X,Y,Z,[[.02*s,-.004*s],[.016*s,.012*s],[0,.016*s]],c===0xf6c244?0x8a4a20:0xf6c244,0,5,{sway:.012})}}}
  for(let i=0;i<5;i++){const a=i*1.26+x;M.sheet([[x,y+.12*s,z,0],[x+sin(a+.3)*.13*s,y+.2*s,z+cos(a+.3)*.13*s,.008],[x+sin(a)*.2*s,y+.18*s,z+cos(a)*.2*s,.012],[x+sin(a-.3)*.13*s,y+.2*s,z+cos(a-.3)*.13*s,.008]],i%2?0x5f8f3f:0x7dab49,6)}},
 bolt(M,x,y,z,r,L,c,o={}){M.at(x,y,z,o.ry||0,()=>{M.cyl(0,0,0,r,r,L,c,9,11,{rz:PI/2});for(const f of [-1,1]){M.cyl(f*(L/2+.012),0,0,r*.72,r*.72,.012,mixColor(c,0xffffff,.28),9,11,{rz:PI/2});M.cyl(f*(L/2+.02),0,0,.022,.022,.06,0xa97f52,3,6,{rz:PI/2})}},{rx:o.rx||0,rz:o.rz||0})},
 placard(M,x,y,z,w,h,c,draw,ry=0,chaine=.16){M.at(x,y,z,ry,()=>{for(const s of [-1,1])M.cyl(s*w*.36,h*.5-.01+chaine/2,0,.008,.008,chaine,iron,0,5);craft.planche(M,0,0,0,w,h,.052,c,3,{r:.020,b:.016,k:2,dessous:true});for(const s of [-1,1]){M.cyl(0,s*h/2,-.002,.032,.032,w+.05,0x8a6240,3,8,{rz:PI/2});for(const f of [-1,1])M.ball(f*(w/2+.025),s*h/2,-.002,.020,.032,.032,0xb98a58,3,6)}M.at(0,0,-.030,0,()=>draw(M));M.at(0,0,.030,PI,()=>draw(M))})}
})
const fenceStall=(x,z,turn,w=2.3,r=.66,flancs=[])=>{for(const [u,v,q] of flancs)post(x+u*cos(turn)+v*sin(turn),z-u*sin(turn)+v*cos(turn),q);auvents.push({x,z,c:cos(turn),s:sin(turn),y0:ground(x,z)+1.8,y1:ground(x,z)+3.2});for(let i=0;i<6;i++){const u=(i/5-.5)*w;post(x+u*cos(turn),z-u*sin(turn),r)}}
const stand=(M,x,z,turn,fn)=>M.at(x,ground(x,z),z,turn,()=>{const from=M.n;fn(M);const g=ground(x,z);M.glaze(from,(X,Y)=>mix(.66,1,ease((Y-g)/.7)))})

const pente31=C=>z=>C.hf+(C.hb-C.hf)/(C.zb-C.zf)*(z-C.zf)
const frameUp=(M,C,c,s=.1)=>{
 const {W,zb,zf,hb,hf,z0,z1}=C,y=pente31(C),k=mixColor(c,0x2a1810,.18),clair=mixColor(c,0xf2c890,.42)
 for(const f of [-1,1]){craft.stud(M,f*W,zb,hb-.05,s,c);craft.stud(M,f*W,zf,hf-.05,s,c);M.strand([z0-.07,mix(z0,z1,.5),z1+.06].map(z=>[f*W,y(z)-.050,z]),()=>.038,c,3,7)
  for(const [z,h] of [[zb,hb],[zf,hf]])M.strand([[f*W,h-.50,z],[f*(W-.05),h-.28,z],[f*(W-.17),h-.13,z],[f*(W-.36),h-.07,z]],()=>.029,k,3,6)}
 for(const [z,h] of [[zb,hb],[zf,hf]]){M.cyl(0,h-.050,z,.048,.048,W*2+.26,c,3,9,{rz:PI/2});for(const f of [-1,1])M.ball(f*(W+.13),h-.050,z,.024,.048,.048,clair,3,7)}
 const e=C.cote||0,Y=y(z1+.10)-.040;M.cyl(e*.36,Y,z1+.10,.027,.027,W*2+.20+abs(e)*.72,k,3,8,{rz:PI/2});if(e)M.strand([[e*W,Y-.34,zf-.02],[e*(W+.16),Y-.12,mix(zf,z1,.6)],[e*(W+.40),Y-.012,z1+.10]],()=>.024,k,3,8)
}
const tendue31=C=>{const y=pente31(C);return (u,v)=>{const z=mix(C.z0,C.z1,v),q=clamp((C.zb-z)/(C.zb-C.zf));return [mix(-C.L,C.L,u),y(z)+.010-(C.creux??.055)*sin(PI*q)*sin(PI*u),z]}}
const breath=(a=.026)=>(u,v)=>a*sin(PI*v)*(.4+.6*sin(PI*u))
const gros31=/^(bâti|panonceau|lanterne|rideau|étoffes|tapis|cageot)/,passe31=(M,n)=>!M.passe31||(n.startsWith('cageot')||gros31.test(n)===(M.passe31==='gros'))
const bete31=(M,id,o)=>{if(!M.gros9)return poisson9(M,id,o);const L=o.long
 if(id==='sole')M.ball(0,.014,0,L*.5,.012,L*.26,0x7a6046,0,8);else if(id==='poulpe'){M.ball(0,.07,-.03,.075,.075,.070,0xb2505f,0,8);M.ball(0,.022,.06,.13,.022,.09,0xc76a72,0,8)}
 else if(id==='homard'){M.ball(0,.035,0,L*.34,.036,.055,0x2d428f,0,8);for(const s of [-1,1])M.ball(-L*.42,.030,s*.075,.060,.024,.034,0x35509f,0,6)}
 else if(id==='moule'||id==='coquille'||id==='crabe'||id==='etoile')M.ball(0,.02,0,L*.5,id==='etoile'?.012:.026,L*.36,{moule:0x26304a,coquille:0xf0d8c8,crabe:0xc8472f,etoile:0xe8904a}[id],0,6)
 else craft.fish(M,0,0,0,0,L,{maquereau:0x3a6f8f,rouget:0xd9604a,bar:0x9aa7b4}[id]||0xb9b2a0,{h:.22})}
const poseur=M=>({P:(n,x,y,z,ry,fn,o)=>passe31(M,n)&&craft.pose(M,n,x,y,z,ry,fn,o),O:(n,fn)=>passe31(M,n)&&craft.pose(M,n,0,0,0,0,fn)})
const ficelle=(M,x,y0,y1,z)=>M.cyl(x,(y0+y1)/2,z,.006,.006,y1-y0,hemp,9,3)
const stallTrades={
 fruits(M,r){
  const {P,O}=poseur(M),wood=0x96653e,clair=0xd6a566,C={W:1.36,L:1.58,zb:.66,zf:-.62,hb:2.82,hf:2.52,z0:.92,z1:-1.15,cote:1};O('bâti charpente',()=>frameUp(M,C,wood));O('bâti toile',()=>craft.auvent(M,tendue31(C),{lanes:9,colors:[0x2f8f6a,0xfaf0dc],drop:.22,sway:breath(.018)}))
  O('bâti gradins',()=>{for(const [z,y] of [[-.50,.44],[-.05,.71],[.40,.98]]){craft.planche(M,0,y-.03,z,2.54,.06,.52,clair,3,{r:.045,b:.018,dessous:true});for(const s of [-1,0,1])craft.planche(M,s*1.12,(y-.06)/2,z+.05,.10,y-.06,.34,wood,3,{r:.03,b:.012,fade:.6})}
   for(let i=0;i<8;i++)craft.planche(M,mix(-1.105,1.105,i/7),.205,-.735,.300,.39,.05,i%2?wood:mixColor(wood,0xf2c890,.22),3,{r:.022,b:.014,fade:.7})})
  const set=(X,z,y,n,fn,teinte)=>P('cageot de '+n,X,y+.092,z-.045,0,()=>{if(M.passe31!=='menu'){craft.tray(M,0,0,0,.80,.46,.15,0xd0a060,.40);craft.planche(M,0,.045,.150,.70,.13,.055,wood,3,{r:.02,b:.010,k:1});M.at(0,.026,0,0,()=>M.box(0,.062,.01,.70,.10,.36,mixColor(teinte,0x1c1410,.25),0,{soft:.6}),{rx:.40})}if(M.passe31!=='gros')M.at(0,.026,0,0,()=>fn(),{rx:.40})}),tas=(c,q,o={})=>()=>{const h=q*(o.tall||.94),n=floor(.715/(2*q*.985)),m=floor(.385/(2*q*.985)),u=(i,n)=>(i-(n-1)/2)*2*q*.985;for(let j=0;j<m;j++)for(let i=0;i<n;i++)craft.fruit(M,u(i,n),h,u(j,m),q,pick(c,i+j*3),o);for(let j=0;j<max(1,m-1);j++)for(let i=0;i<n-1;i++)craft.fruit(M,u(i,n-1),h*2.38,u(j,max(1,m-1)),q,pick(c,i+j+1),o)}
  set(-.84,-.50,.44,'pommes',tas([0xd8342c,0xe04a3c,0xc22a2a],.090),0xd8342c);set(0,-.50,.44,'oranges',tas([0xf6922c,0xf08020],.090,{stem:0}),0xf6922c);set(.84,-.50,.44,'poires',tas([0xa9cc4a,0xc4d860],.082,{tall:1.18}),0xa9cc4a)
  set(-.84,-.05,.71,'choux',()=>{for(const [x,z,c] of [[-.24,-.02,0x9fc46a],[.0,.02,0x9a6a9a],[.24,-.02,0x9fc46a]])craft.cabbage(M,x,.004,z,.135,c)},0x8fb85a);set(0,-.05,.71,'citrons',tas([0xf8d83c,0xf4c82c],.074,{tall:1.10,stem:0}),0xf8d83c);set(.84,-.05,.71,'carottes',()=>{for(let i=0;i<7;i++)M.at(-.27+i*.09,.050+.050*(i%2),-.04,PI+r(-.10,.10),()=>craft.carrot(M,0,0,0,0),{s:1.42})},0xe8762c)
  set(-.84,.40,.98,'potirons',()=>{craft.pumpkin(M,-.20,-.004,0,.150);craft.pumpkin(M,.17,-.004,.01,.135,0xcfa040)},0xd8842c);set(0,.40,.98,'raisins',()=>{for(const [x,z,c] of [[-.23,-.03,0x5a2f6a],[0,.02,0x8fae4a],[.23,-.03,0x5a2f6a]])M.at(x,0,z,0,()=>craft.grapes(M,0,.162,0,c),{s:1.22})},0x5a2f6a)
  P('balance',.84,.98,.40,-.2,()=>craft.scales(M,0,0,0,1.05));for(const [x,c] of [[-1.05,0xf3ead6],[-.82,0xd9a066]])O('tresse',()=>{ficelle(M,x,2.36,2.74,.64);M.strand([[x,2.40,.64],[x,2.10,.64],[x,1.80,.64]],u=>.017+.012*u,0xd8c08a,8,7);for(let i=0;i<7;i++){const a=i*2.5,y=2.26-i*.072;M.at(x+.046*sin(a),y,.64+.030*cos(a),a,()=>M.lathe(0,0,0,[[0,-.056],[.036,-.050],[.056,-.022],[.054,.006],[.030,.034],[.010,.062]],c,0,8),{rx:.30})}});for(const [x,c] of [[.52,0xc52323],[.68,0xd8662c]])O('piment pendu',()=>{ficelle(M,x,2.22,2.74,.64);for(let i=0;i<6;i++){const a=i*1.05,h=i%2*.035;M.strand([[x+.012*sin(a),2.25-h,.64+.012*cos(a)],[x+.042*sin(a),2.20-h,.64+.040*cos(a)],[x+.050*sin(a),2.11-h,.64+.048*cos(a)],[x+.036*sin(a),2.04-h,.64+.034*cos(a)]],u=>.026*(1-u*.78),c,0,8)}M.ball(x,2.255,.64,.030,.022,.030,0x6f9a3e,0,8)})
  O('citrouille',()=>craft.pumpkin(M,1.68,0,-.52,.23));O('citrouille',()=>craft.pumpkin(M,1.74,0,.04,.18,0xcfa040));O('citrouille',()=>craft.pumpkin(M,1.60,.0,.46,.15));P('corbeille d\u2019oignons',-1.72,0,-.46,0,()=>{craft.corbeille(M,0,0,0,.24,.17);for(let i=0;i<9;i++)M.ball(.12*sin(i*2.4)*(i<7?1:.3),.13+(i<7?0:.07),.12*cos(i*2.4)*(i<7?1:.3),.058,.054,.058,i%3?0xd9a066:0x9a3a5a,0,8)});P('corbeille de pommes de terre',-1.70,0,.14,0,()=>{craft.corbeille(M,0,0,0,.22,.16,0xa8854a);for(let i=0;i<9;i++)M.ball(.11*sin(i*2.4)*(i<7?1:.3),.12+(i<7?0:.06),.11*cos(i*2.4)*(i<7?1:.3),.055,.046,.064,0xb98a5a,12,8)})
  P('panonceau',1.86,1.94,-1.05,0,()=>{craft.placard(M,0,0,0,.60,.44,0x2f6a4a,M=>{M.at(0,-.030,.004,0,()=>{craft.galbe(M,[...Array(24)].map((_,i)=>{const a=i*tau/24,q=.140*(1+.06*cos(2*a)-.11*max(0,sin(a))**12-.05*max(0,-sin(a))**8);return [q*cos(a)*1.05,q*sin(a)]}),[[0,0],[.004,.020],[.024,.038],[.060,.046]],0xe04438,0,{bombe:.004});M.strand([[.004,.034,.115],[.010,.038,.155],[.030,.038,.182]],()=>.013,0x6b4a2a,0,8);M.at(.062,.034,.165,.35,()=>craft.galbe(M,[[-.058,0],[-.032,-.026],[.012,-.030],[.058,0],[.012,.030],[-.032,.026]],[[0,0],[.007,.014]],0x7dc04a,0))},{rx:-PI/2})});for(const s of [-1,1])ficelle(M,s*.2,.36,.405,0)});O('lanterne',()=>{craft.lampBody(M,-1.06,1.80,-1.05,.8);ficelle(M,-1.06,2.07,2.345,-1.05)})
 },
 pots(M,r){
  const {P,O}=poseur(M),wood=0x9a7a52,clay=[0xc2683f,0xd07f50,0xb05a38,0xdcae80],glazeC=[0x3f8f9f,0x55a074,0xe0b84a,0x2f669a];O('bâti charpente',()=>{for(const s of [-1,1])for(const [z,h] of [[.7,2.74],[-.66,2.46]]){M.cyl(s*1.34,h/2,z,.074,.060,h,wood,3,11,{rz:s*.02});for(const k of [0,.036,.072])M.lathe(s*1.32,h-.20+k,z,[[.060,-.018],[.082,0],[.060,.018]],hemp,9,11)}
   M.cyl(0,2.632,.7,.048,.048,3,wood,3,9,{rz:PI/2});M.cyl(0,2.352,-.66,.048,.048,3,wood,3,9,{rz:PI/2});M.cyl(.38,2.284,-1.02,.027,.027,3.66,wood,3,8,{rz:PI/2});M.strand([[1.34,1.98,-.68],[1.50,2.17,-.90],[1.74,2.272,-1.02]],()=>.024,wood,3,8);for(const s of [-1,1])M.cyl(s*1.33,2.478,-.06,.040,.040,2.02,wood,3,9,{rx:PI/2+.2034})})
  const top=(u,v)=>[mix(-1.54,1.54,u),mix(2.736,2.315,v)-.045*sin(PI*clamp((.7-mix(.92,-1.14,v))/1.36))*sin(PI*u),mix(.92,-1.14,v)];O('bâti toile',()=>{craft.auvent(M,top,{lanes:9,colors:[0xe39a45,0xfaf0dc],drop:.27,kind:'pointe',sway:breath(.02)});const from=M.n;craft.cloth(M,(u,v)=>[1.47+.03*sin(v*5),mix(2.60-.2034*(.66-mix(.62,-.4,u))*.9,1.02,v),mix(.62,-.4,u)+.05*sin(v*4+u*3)*v],{lanes:3,colors:[0xd88f42,0xe0a050],sway:(u,v)=>.045*v,down:4});craft.translucide(M,from,.08)})
  O('bâti gradins',()=>{for(let k=0;k<3;k++){const y=.46+k*.27,z=-.52+k*.4;craft.decking(M,0,y,z,2.4,.4,2,0xc79a60,r);for(const s of [-1,0,1])M.box(s*1.1,y/2-.02,z,.07,y-.03,.34,0x8a6240,3,{fade:.6})}})
  for(let i=0;i<7;i++)P('cruche',-1.03+i*.343,.488,-.52,i*1.3,()=>craft.jug(M,0,0,0,.64+.1*(i%2),i%2?pick(glazeC,i):pick(clay,i),i%2?0xf6ead0:0x4a3a2a));for(let i=0;i<6;i++)P(i%3===1?'pile d\u2019assiettes':'bol',-1.0+i*.4,.758,-.12,0,()=>{if(i%3===1)for(let j=0;j<4;j++)craft.plate(M,0,j*.03,0,.14,pick(clay,j+i),0xf6e6c4);else{const c=i%2?pick(glazeC,i+1):0xdcb894;M.lathe(0,0,0,[[.05,0],[.1,.03],[.138,.1],[.126,.104],[.09,.04],[0,.03]],c,0,12)}})
  for(const [x,k] of [[-.72,0],[-.24,1],[.24,2],[.72,0]])k===1?P('plat debout',x,1.028,.3,0,()=>{M.box(0,.02,.04,.2,.04,.1,wood,3);craft.plate(M,0,.17,-.0,.165,glazeC[3],0xf6ead0,{rx:-1.25})}):P('grand pichet',x,1.028,.28,2.4,()=>craft.jug(M,0,0,0,.86+.1*(k%2),k?0xe0b84a:glazeC[0],0xf6ead0))
  for(const [x,z,s,c] of [[1.76,-.62,1,0xc2683f],[1.84,-.02,.82,0xd07f50],[1.7,.48,.66,0xb05a38]])P('jarre',x,0,z,0,()=>{M.lathe(0,0,0,[[.12,0],[.22,.16],[.27,.4],[.22,.62],[.12,.74],[.11,.8],[.17,.86],[.15,.87],[.09,.8],[0,.78]],c,0,14);for(const k of [.34,.46])M.lathe(0,k,0,[[.262,-.012],[.272,0],[.262,.012]],0x5a3020,0,14);M.strand([[.2,.44,0],[.29,.52,0],[.25,.64,0],[.15,.72,0]],()=>.022,c,0,6);M.strand([[-.2,.44,0],[-.29,.52,0],[-.25,.64,0],[-.15,.72,0]],()=>.022,c,0,6)},{s})
  P('tour de potier',-1.82,0,-.25,0,()=>{M.lathe(0,.12,0,[[.34,-.04],[.37,0],[.34,.04]],0x9a7a52,3,14);M.disc(0,.16,0,.34,0xa98a5a,3,14);M.cyl(0,.34,0,.045,.05,.6,0x8a6240,3,7);M.cyl(0,.62,0,.2,.2,.05,0xb98a58,3,14);M.lathe(0,.645,0,[[.09,0],[.12,.08],[.1,.18],[.075,.22],[.095,.26],[.08,.26],[.06,.2],[0,.18]],0xb39a86,0,12);for(const f of [-1,1])for(const z of [.12,.42])M.box(f*.42,.29,z,.065,.58,.065,0x8a6240,3,{fade:.6});M.box(0,.6,.42,1,.05,.3,0xb98350,3);M.box(0,.6,.12,1,.05,.07,0xb98350,3)})
  P('panonceau',1.86,1.88,-1.02,0,()=>{craft.placard(M,0,0,0,.54,.44,0x7a3f2a,M=>{M.lathe(0,-.15,-.02,[[.055,0],[.115,.08],[.115,.15],[.055,.23],[.08,.29]],0xf0d2a0,0,14,{sz:.4})});for(const s of [-1,1])ficelle(M,s*.19,.35,.384,0)})
 },
 cheese(M,r){
  const {P,O}=poseur(M),wood=0x7d5637,cream=0xf6e6b4;O('bâti charpente',()=>{for(const s of [-1,1]){craft.stud(M,s*1.36,.7,2.36,.115,wood);craft.stud(M,s*1.36,-.66,2.36,.115,wood);craft.planche(M,s*1.36,2.34,.02,.12,.12,1.78,wood,3,{r:.03,b:.022,dessous:true});for(const z of [.7,-.66])M.strand([[s*1.36,1.82,z],[s*1.31,2.06,z],[s*1.18,2.21,z],[s*.98,2.28,z]],()=>.032,mixColor(wood,0x2a1810,.18),3,8);M.box(s*1.38,.62,.02,.05,1.1,1.3,0xa9794c,11,{fade:.7})}
   for(const z of [.7,-.66])craft.planche(M,0,2.34,z,2.96,.12,.12,wood,3,{r:.03,b:.022,dessous:true});M.at(0,2.36,.02,PI/2,()=>{const q=craft.roof(M,1.7,2.9,.62,0x8a7f74,r,{front:.18,back:.18,over:.24,n:4,trim:wood,sag:.03});for(const f of [-1,1])craft.gableWall(M,1.7,.62,q,f*1.39,0xb98a58,11,f)})})
  O('bâti lambrequin',()=>{M.cyl(-.38,2.205,-.900,.024,.024,3.66,wood,3,9,{rz:PI/2});M.strand([[-1.36,1.91,-.70],[-1.52,2.09,-.82],[-1.76,2.193,-.90]],()=>.024,wood,3,8);craft.valance(M,u=>[mix(-1.5,1.5,u),2.235,-.935],{lanes:9,colors:[0x1f4d9c,0xfaf0dc],drop:.26,sway:.030})})
  O('bâti comptoir',()=>{M.box(0,.42,-.12,2.5,.84,.92,0xb98350,11,{fade:.65});for(let i=0;i<4;i++)craft.planche(M,-.93+i*.62,.44,-.600,.50,.64,.045,0xcf9a62,3,{r:.020,b:.018,fade:.75});for(let i=0;i<5;i++)craft.planche(M,-1.24+i*.62,.43,-.605,.085,.86,.085,wood,3,{r:.026,b:.014,fade:.7});craft.planche(M,0,.875,-.12,2.76,.09,1.12,0xe9dfcc,10,{r:.10,b:.030,k:3,dessous:true})})
  P('meule entamée',-.95,.92,-.12,0,()=>craft.wheel(M,0,0,0,.27,.2,0xe0a03a,0xfade80,{cut:.95,holes:true,turn:.3}));P('meules empilées',-.3,.92,.12,0,()=>{craft.wheel(M,0,0,0,.24,.16,0xc24a2c,0xf4dc92,{turn:1});craft.wheel(M,0,.16,0,.22,.14,0xd0ae70,cream,{cut:.8,turn:.2})});P('fromages blancs',.32,.92,.1,0,()=>{craft.wheel(M,0,0,0,.23,.13,0xf6eeda,0xfdf6de,{});craft.wheel(M,0,.13,0,.17,.1,0x8a9a6a,0xf4ecc8,{cut:1.1,turn:-.3})})
  P('crottins',-.18,.92,-.36,0,()=>{M.box(0,.012,.06,.66,.024,.34,0x9a6a40,3);for(let i=0;i<7;i++)M.lathe(-.24+(i%4)*.16,.024,-.02+floor(i/4)*.14,[[.05,0],[.062,.02],[.058,.055],[0,.06]],i%3?0xfaf4e2:0xe4dcc0,0,9)});P('planche et couteau',.86,.92,-.24,0,()=>{M.box(0,.022,0,.5,.045,.36,0x9a6a40,3);M.at(-.06,.045,0,.4,()=>{M.sheet([[-.14,0,0],[.12,0,-.09],[.12,.09,-.09],[-.14,.09,0]],0xf6d778,0);M.sheet([[-.14,0,0],[.12,0,.09],[.12,.09,.09],[-.14,.09,0]].reverse(),0xf6d778,0);M.sheet([[-.14,.09,0],[.12,.09,-.09],[.12,.09,.09]],0xe0ac48,0);M.sheet([[.12,0,-.09],[.12,0,.09],[.12,.09,.09],[.12,.09,-.09]],0xd99a3a,0)});M.at(.1,.052,-.13,.35,()=>{M.box(.06,0,0,.24,.012,.035,0xd6e0ea);M.box(-.1,.002,0,.12,.024,.03,0x5a3626,3)})})
  P('balance',.96,.92,.24,.3,()=>craft.scales(M,0,0,0,.9,0,-.1));for(let i=0;i<5;i++){const x=[.68,.46,-.27,-.49,-.71][i];P('fromage pendu',x,1.74,-.66,0,()=>{M.lathe(0,0,0,[[0,0],[.07,.05],[.085,.14],[.05,.23],[.03,.26],[.045,.3],[0,.33]],i%2?0xe8ba60:0xd8a04c,0,9);ficelle(M,0,.31,.55,0)})}
  O('bâti étagère',()=>{M.box(0,1.805,.62,1.84,.05,.26,0xb98350,3);for(const s of [-1,1])M.box(s*.82,1.97,.69,.03,.3,.02,iron)});for(let i=0;i<4;i++)P('petite meule',-.66+i*.44,1.83,.61,0,()=>craft.wheel(M,0,0,0,.125,.09,[0xe0a03a,0xf6eeda,0xc24a2c,0xe6c878][i],cream,{}))
  P('baratte',1.76,0,-.32,0,()=>{M.lathe(0,0,0,[[.2,0],[.17,.4],[.13,.72]],0xc09058,3,12);for(const k of [.1,.36,.64])M.lathe(0,k,0,[[.2-k*.09,-.02],[.21-k*.09,0],[.2-k*.09,.02]],iron,0,12);M.cyl(0,.72,0,.14,.14,.03,0xa97f52,3,11);M.cyl(0,1,0,.018,.018,.6,0xb98d5c,3,5)});P('bidon de lait',1.78,0,.28,0,()=>{M.lathe(0,0,0,[[.17,0],[.19,.3],[.12,.42],[.12,.5],[.15,.52],[.14,.52],[.1,.48],[0,.48]],0xb9c4d0,0,12);for(const s of [-1,1])M.lathe(s*.15,.4,0,[[.03,-.008],[.042,0],[.03,.008]],0x8a94a4,0,8,{rx:PI/2})});P('caisse et sa meule',-1.8,0,-.2,.1,()=>{craft.crate(M,0,0,.5,0,0);craft.wheel(M,0,.505,0,.2,.13,0xe0a03a,cream,{})})
  P('panonceau',-1.88,1.945,-.900,0,()=>{craft.placard(M,0,0,0,.60,.36,0x1f4d9c,M=>{craft.wheel(M,-.02,-.11,-.02,.15,.12,0xf0b43c,0xfbe39a,{cut:1,turn:.4,holes:true})},0,.074)})
 },
 flowers(M,r){
  const {P,O}=poseur(M),wood=0x7f9a8a,trim=0xf4ead6;O('bâti charrette',()=>{craft.planche(M,0,.56,.05,2.4,.1,1.2,wood,3,{r:.05,b:.022,dessous:true});for(const s of [-1,1]){craft.planche(M,0,.70,.05+s*.6,2.46,.24,.060,wood,3,{r:.024,b:.020,k:1});craft.planche(M,s*1.2,.70,.05,.060,.23,1.16,wood,3,{r:.024,b:.020,k:1});const w=[];for(let i=0;i<=16;i++){const a=i*tau/16;w.push([s*1.34,.42+.4*sin(a),.1+.4*cos(a)])}M.strand(w,()=>.046,trim,3,9);for(let i=0;i<4;i++)M.cyl(s*1.34,.42,.1,.022,.022,.78,trim,3,7,{rx:i*PI/4});M.lathe(s*1.34,.42,.1,[[0,-.085],[.075,-.080],[.095,-.055],[.095,.055],[.075,.080],[0,.085]],0xd8587a,0,14,{rz:PI/2});craft.stud(M,s*1.0,-.45,.5,.085,wood,{de:false})}M.cyl(0,.42,.1,.03,.03,2.6,wood,3,6,{rz:PI/2})
   for(const [y,z] of [[.82,-.3],[1.02,.12]]){craft.planche(M,0,y-.040,z,2.26,.052,.37,0xe0cfae,3,{r:.03,b:.016,dessous:true});for(const s of [-1,0,1])craft.planche(M,s*1.02,(y-.066+.61)/2,z,.07,y-.676,.28,wood,3,{r:.024,b:.012,k:1})}})
  const pairs=[[0xf04a40,0xf8a0bc,1],[0xf8cc48,0xff9a3d,0],[0xffffff,0xf59ab8,0],[0x8a5fc9,0xb58ae0,2],[0xe0407a,0xffffff,0],[0xf8cc48,0xffffff,1],[0x4f6fd0,0x9fb4f0,2],[0xf04a40,0xf8cc48,0]],pail=(x,y,z,s,k)=>P('seau de fleurs',x,y,z,0,()=>{M.lathe(0,0,0,[[.085*s,0],[.12*s,.17*s],[.127*s,.2*s],[.114*s,.2*s],[.1*s,.16*s],[0,.16*s]],[0x9fb0b8,0xb9603c,0x7f97a8,0xd9b795][k%4],0,11);const p=pairs[k%8];craft.bouquet(M,0,.1*s,0,s,p[0],p[1],r,p[2])})
  for(let i=0;i<6;i++)pail(-.95+i*.38,.805,-.3,.9,i);for(const i of [0,1,3,4])pail(-.84+i*.42,1.005,.12,1.0,i+3);for(const [x,z,s,k] of [[1.74,-.52,1.25,4],[1.74,.1,1.05,6],[-.62,-.86,.95,7],[.72,-.86,1,1],[-1.5,-.74,1.12,2]])pail(x,0,z,s,k)
  O('bâti parasol',()=>{M.lathe(.42,.6,.36,[[.062,0],[.052,.9],[.070,1],[.050,1.1],[.042,1.97]],trim,3,12);const n=12,R0=1.62,cx=0,cz=-.3,rim=u=>{const a=u*tau;return [cx+R0*sin(a),2.35,cz+.93*cos(a)]};craft.auvent(M,(u,v)=>{const e=rim(u);return [mix(.42,e[0],v),mix(2.86,e[1],v)+.07*sin(PI*v),mix(.36,e[2],v)]},{lanes:n,colors:[0xe8648c,0xfff4ea],drop:.20,bas:4,bombe:.052,etroit:.8,r:.07,sway:(u,v)=>.02*v*v});for(let i=0;i<n;i++){const e=rim(i/n);M.strand([[.42,2.62,.36],[mix(.42,e[0],.55),mix(2.62,e[1],.55)-.012,mix(.36,e[2],.55)],[mix(.42,e[0],.97),e[1]-.020,mix(.36,e[2],.97)]],()=>.016,trim,3,6)}M.ball(.42,2.96,.36,.085,.095,.085,0xd8587a,0,12)})
  O('guirlande de roses',()=>{for(let i=0;i<=16;i++){const u=i/16,x=-1.16+2.32*u,y=.72-.09*sin(PI*((u*4)%1));futaie.boule(M,x,y,-.6,.07,.06,.05,i%2?0x5f8f3f:0x7dab49,3);if(i%2)M.ball(x,y+.015,-.645,.04,.036,.034,pick(palette.fleur,i),0,6,{sway:.004})}})
  P('panonceau',0,.3,-.662,0,()=>craft.placard(M,0,0,0,.8,.26,0xd8587a,M=>{for(const s of [-1,0,1]){for(let k=0;k<5;k++){const b=k*tau/5;M.ball(s*.22+sin(b)*.045,cos(b)*.045,-.01,.032,.032,.012,s?0xfff2e6:0xf6c244,0,6)}M.ball(s*.22,0,-.025,.025,.025,.015,s?0xf6c244:0xfff2e6,0,6)}},0,.22))
 },
 fish(M,r){
  const wood=0x6f7f86;const {P,O}=poseur(M),C={W:1.38,L:1.60,zb:.7,zf:-.66,hb:2.80,hf:2.50,z0:.94,z1:-1.17,cote:1};O('bâti charpente',()=>frameUp(M,C,wood));O('bâti toile',()=>craft.auvent(M,tendue31(C),{lanes:9,colors:[0x2f7391,0xfaf0dc],drop:.29,kind:'pointe',sway:breath(.02),vent:.034}))
  O('bâti tréteaux',()=>{for(const x of [-1.1,0,1.1])craft.trestle(M,x,.0,.66,1.05,wood);M.box(0,.43,-.72,2.62,.5,.04,0x7f969c,11,{fade:.7});for(const s of [-1,1])M.box(s*1.3,.4,0,.04,.46,1.4,0x7f969c,11,{fade:.7})})
  P('dalle et sa pêche',0,.86,-.04,0,()=>{M.box(0,0,0,2.66,.09,1.36,0x5f6f7c,10,{soft:.3});M.box(0,.05,-.66,2.66,.1,.05,0x4f5f6c,10);litDeGlace11(M,1.27,-.60,.60,.045,31);for(let i=0;i<16;i++){const x=r(-1.25,1.25),z=r(-.55,.55),a=r(6);M.sheet([[x,.055,z],[x+.1*sin(a),.075,z+.1*cos(a)],[x+.2*sin(a+.3),.058,z+.2*cos(a+.3)],[x+.09*sin(a+.5),.06,z+.09*cos(a+.5)]],i%2?0x4f6f3a:0x3f5a34,6)}
   const y=.085;for(let i=0;i<6;i++)craft.fish(M,-1.12+i*.125,y,-.3+.02*(i%2),PI/2+.06,.4,0x2f6f8a,{h:.17,spots:0x173a4a});for(let i=0;i<3;i++)craft.fish(M,-.18+i*.22,y+.01,-.28,PI/2-.1,.52,0xd9705a,{h:.26});for(let i=0;i<3;i++)craft.fish(M,.62+i*.24,y+.015,-.27+.03*i,PI/2+.05,.56,0x8a93a0,{h:.3,spots:0x3a4450})
   for(let i=0;i<6;i++)craft.fish(M,-1.14+i*.125,y,.3,PI/2-.04,.27,0x8fa9bd,{h:.17});for(const [x,k] of [[-.18,1],[.14,.9]])M.at(x,y-.010,.3,x*3,()=>bete31(M,'sole',{fin:0,long:.44*k}))
   M.at(.56,y-.035,.27,.5,()=>bete31(M,'poulpe',{fin:0,long:.37,sol:1}));M.at(1.02,y-.035,.29,.3,()=>bete31(M,'homard',{fin:0,long:.52,sol:1}))
  },{rx:-.2})
  for(const [x,z,k] of [[-1.74,-.5,0],[1.74,-.46,1],[1.72,.14,2]])P(['corbeille de moules','corbeille de coquilles','corbeille de crabes'][k],x,0,z,0,()=>{craft.corbeille(M,0,0,0,.25,.17);const [X,Y,Z]=[0,.1,0];for(let i=0;i<[8,5,3][k];i++){const a=i*2.4,q=.03+(k?.026:.017)*i;k<2?M.at(X+sin(a)*q,Y+.030+.004*(i%3),Z+cos(a)*q,a,()=>bete31(M,k?'coquille':'moule',{fin:0,long:k?.13:.105}),{rx:.35*sin(i*3),rz:k?.25*cos(i*2):.9*sin(i*5)}):M.at(X+sin(a)*.10,Y+.022+.012*(i%2),Z+cos(a)*.10,a+1,()=>bete31(M,i>1?'etoile':'crabe',{fin:0,long:i>1?.17:.21}),{rx:.12*sin(i*2)})}})
  P('cuve aux sardines',-1.78,0,.2,0,()=>{M.lathe(0,0,0,[[.25,0],[.31,.2],[.32,.4],[.29,.62],[.265,.62],[.265,.5]],0x9a7448,3,13);for(const [k,q] of [[.12,.295],[.5,.31]])M.lathe(0,k,0,[[q-.004,-.03],[q+.014,0],[q-.004,.03]],iron,0,13);M.disc(0,.56,0,.27,0xb9cfd8,0,12);for(let i=0;i<6;i++){const a=i*2.4;craft.fish(M,.1*sin(a),.6+.012*(i%3),.1*cos(a),a,.24,i%2?0x93acbe:0x9fb8cc,{h:.2})}})
  for(let i=0;i<4;i++)P('poisson pendu',[-.66,-.32,.5,.84][i],1.98,.655,0,()=>{ficelle(M,0,-.045,.735,0);M.at(0,-.26,0,PI/2+.3*sin(i*4),()=>bete31(M,['maquereau','rouget','bar','dorade'][i%4],{fin:0,long:.46}),{rx:-PI/2})})
  P('billot et balance',1.82,0,.68,.3,()=>{M.lathe(0,0,0,[[.21,0],[.19,.05],[.18,.6]],0x9a7a58,grain.ecorce,12);M.disc(0,.6,0,.18,0xcfa878,3,12);craft.scales(M,0,.6,0,.86,0,.14)});O('lanterne',()=>{craft.lampBody(M,-1.02,1.78,-1.07,.8);ficelle(M,-1.02,2.05,2.345,-1.07)});P('panonceau',1.90,1.93,-1.07,0,()=>{craft.placard(M,0,0,0,.66,.38,0x28506f,M=>craft.fish(M,.0,0,-.02,PI,.50,0xf6ead0,{h:.34,rx:-PI/2}));for(const s of [-1,1])ficelle(M,s*.22,.36,.415,0)})
 },
 cloths(M,r){
  const wood=0x6a4a3a,dyes=[0x7a2a8c,0xc52323,0x1f4d9c,0xf0b43c,0x2f8f6a,0xf6ead0,0xd8587a,0x28506f];const {P,O}=poseur(M),C={W:1.4,L:1.62,zb:.72,zf:-.6,hb:2.94,hf:2.60,z0:.94,z1:-1.12,cote:-1};O('bâti charpente',()=>frameUp(M,C,wood,.11));O('bâti toile',()=>{const pied=craft.auvent(M,tendue31(C),{lanes:9,colors:[0x5a3a86,0xf0c04a],drop:.21,kind:'droit',sway:breath(.02)});for(let i=0;i<=9;i++){const p=pied(i/9);M.ball(p[0],p[1]-.020,p[2],.026,.026,.026,0xf6d88c,9,8,{sway:.03});M.lathe(p[0],p[1]-.120,p[2],[[.034,0],[.030,.03],[.016,.078],[.012,.09]],0xf0c04a,9,8,{sway:.03})}})
  O('étoffes à la tringle',()=>{M.cyl(0,2.2,.62,.026,.026,2.76,0xb98a58,3,9,{rz:PI/2});for(const f of [-1,1])M.box(f*1.318,2.2,.65,.05,.07,.12,wood,3);for(let k=0;k<4;k++){const x0=[-1.34,-.82,.3,.84][k],w=.5,c=dyes[(k*3+1)%8];craft.cloth(M,(u,v)=>[x0+w*u,2.2-1.05*v-.03*sin(u*PI)*v,.62+.05*sin(u*PI*4)*(.35+.65*v)],{lanes:1,across:8,down:4,colors:[c],sway:(u,v)=>.05*v});for(const y of [.86,.94])M.sheet([[x0+w*.0,2.2-1.05*y-.03,.585,.045],[x0+w,2.2-1.05*y-.03,.585,.045],[x0+w,2.2-1.05*y-.075,.585,.045],[x0,2.2-1.05*y-.075,.585,.045]],0xf0c04a,9)}})
  O('rideau rayé',()=>craft.cloth(M,(u,v)=>[-1.590-.05*sin(v*3)*v,mix(2.60+.2576*(mix(.7,-.5,u)+.6)+.004,.72,v),mix(.7,-.5,u)+.05*sin(v*5+u*8)],{lanes:4,colors:[0xc52323,0xf0b43c],down:5,sway:(u,v)=>.05*v}))
  O('bâti comptoir',()=>{for(const x of [-1.05,0,1.05])craft.trestle(M,x,-.08,.82,.9,wood);craft.decking(M,0,.86,-.08,2.6,.96,5,0xb98350,r)});O('tapis',()=>craft.cloth(M,(u,v)=>v<.5?[mix(-1.05,.2,u),.912,mix(.3,-.57,v*2)]:[mix(-1.05,.2,u),mix(.912,.34,v*2-1),-.575-.02*sin(u*9)],{lanes:5,colors:[0x1f4d9c,0xf6ead0,0x1f4d9c,0xc52323],down:6,sway:(u,v)=>v>.6?.02*(v-.6):0}))
  for(let i=0;i<5;i++){const x=.42+(i%3)*.36,k=floor(i/3),h=.05;P('pile d\u2019étoffes',x,.8875,-.24+k*.4,0,()=>{for(let j=0;j<4-k;j++)M.box(0,.025+j*h,0,.3,h-.004,.3-.012*(j%2),dyes[(i*3+j*2)%8],9,{ry:r(-.04,.04),soft:.45})})}
  P('rouleaux du comptoir',-.42,.912,-.05,0,()=>{for(let i=0;i<5;i++)craft.bolt(M,-.36+i*.166,.079,0,.079,.66,dyes[(i*5+2)%8],{ry:PI/2});for(let i=0;i<4;i++)craft.bolt(M,-.277+i*.166,.216,0,.079,.62,dyes[(i*3+4)%8],{ry:PI/2})})
  P('râtelier de rouleaux',1.86,0,-.1,0,()=>{for(const s of [-1,1])for(const z of [-.4,.4]){M.box(s*.235,.52,z,.045,1.04,.045,wood,3,{fade:.6});}for(let k=0;k<3;k++){for(const z of [-.4,.4])M.box(0,.15+k*.3,z,.5,.045,.045,wood,3);for(let i=0;i<2;i++)craft.bolt(M,(i-.5)*.2,.265+k*.3,0,.092,1.05,dyes[(k*2+i*5+1)%8],{ry:PI/2})}})
  P('aune',.66,.8875,-.475,.03,()=>{M.box(0,.011,0,.95,.022,.045,0xe2c08a,3);for(let i=0;i<9;i++)M.box(-.42+i*.105,.024,0,.008,.004,.04,ink)});P('ciseaux',-1.17,.8875,-.36,0,()=>{for(const s of [-1,1]){M.box(s*.03,.008,-.05,.026,.01,.2,0xc9d4e4,0,{ry:s*.3});M.lathe(s*.065,.008,.07,[[.028,-.007],[.042,0],[.028,.007]],0x3b3f55,0,9)}})
  P('panonceau',-1.90,2.02,-1.02,0,()=>{craft.placard(M,0,0,0,.58,.44,0x7a2a8c,M=>{for(const s of [-1,1])M.at(s*.09,0,-.02,0,()=>{M.cyl(0,0,0,.055,.055,.24,s>0?0xf0c04a:0xf6ead0,9,9);M.sheet([[0,.12,-.05],[s*.13,.1,-.05],[s*.12,-.14,-.05],[0,-.12,-.05]],s>0?0xf0c04a:0xf6ead0,9)})});for(const s of [-1,1])ficelle(M,s*.2,.36,.401,0)});O('lanterne',()=>{craft.lampBody(M,1.08,1.86,-1.02,.8);ficelle(M,1.08,2.13,2.432,-1.02)})
 },
 spices(M,r){
  const wood=0x8a5a3a,dust=[0xf0aa1c,0xd0401c,0xe4cc4a,0x8a4420,0x6a8f38,0xf4dfb0,0x9a2f42,0xe87a2c,0x4a3428],{P,O}=poseur(M),C={W:1.36,L:1.50,zb:.7,zf:-.62,hb:2.66,hf:2.48,z0:.9,z1:-.98,creux:0},plan=tendue31(C),top=(u,v)=>{const q=plan(u,v);q[1]+=.40*sin(PI*u)**1.3*sin(PI*clamp(v*.86+.07))**1.1;return q},y=pente31(C)
  O('bâti charpente',()=>{for(const s of [-1,1])for(const [z,h] of [[.7,2.66],[-.62,2.48]]){M.lathe(s*1.36,0,z,[[.12,-.05],[.13,.015],[.12,.07],[.07,.12],[.062,.9],[.090,.97],[.058,1.04],[.056,h-.22],[.084,h-.13],[.056,h-.05]],wood,3,13)}
   for(const [z,h] of [[.7,2.66],[-.62,2.48]]){M.cyl(0,h-.045,z,.042,.042,2.86,wood,3,9,{rz:PI/2});for(const s of [-1,1])M.ball(s*1.45,h-.045,z,.060,.060,.060,brass,0,12)}for(const s of [-1,1])M.strand([.80,0,-.93].map(z=>[s*1.36,y(z)-.045,z]),()=>.034,wood,3,8);M.cyl(-.38,y(-.88)-.040,-.88,.027,.027,3.62,wood,3,8,{rz:PI/2});M.strand([[-1.36,2.05,-.66],[-1.52,2.25,-.78],[-1.76,y(-.88)-.052,-.88]],()=>.022,wood,3,8)
   for(const z of [.55,.02,-.52]){const v=(.9-z)/1.88;M.strand([...Array(15)].map((_,i)=>{const p=top(.047+.906*i/14,v);return [p[0],p[1]-.030,p[2]]}),()=>.022,mixColor(wood,0x2a1810,.2),3,7)}})
  O('bâti toile',()=>{const pied=craft.auvent(M,top,{lanes:8,colors:[0x9a2f52,0xf0b444],drop:.22,bas:5,sway:breath(.018)});for(let i=0;i<8;i++){const p=pied((i+.5)/8);M.ball(p[0],p[1]-.022,p[2],.024,.024,.024,0xf6d88c,9,8,{sway:.03});M.lathe(p[0],p[1]-.115,p[2],[[.030,0],[.027,.03],[.014,.072],[.010,.085]],brass,9,8,{sway:.03})}})
  O('bâti table',()=>{craft.decking(M,0,.58,-.36,2.5,.6,3,0xa9713f,r);craft.decking(M,0,.84,.2,2.5,.56,3,0xa9713f,r);for(const x of [-1.13,0,1.13]){M.box(x,.27,-.36,.08,.54,.5,wood,3,{fade:.6});M.box(x,.4,.2,.08,.8,.46,wood,3,{fade:.6})}});O('bâti jupe',()=>craft.cloth(M,(u,v)=>[mix(-1.25,1.25,u),mix(.6,.12,v),-.668-.02*sin(u*22)*v],{lanes:14,colors:[0x9a2f52,0xe8a83c,0x28607f,0xe8a83c],down:2,sway:(u,v)=>.018*v}))
  for(let i=0;i<5;i++)P('sac d\u2019épice',-1.0+i*.5,.6095,-.36,0,()=>craft.spice(M,0,0,0,.175,dust[i],{h:1.1+.1*(i%2)}));for(let i=0;i<4;i++)P('écuelle d\u2019épice',-.6+i*.32,.8695,.12,0,()=>craft.spice(M,0,0,0,.135,dust[i+5],{sack:false,h:1.15}))
  for(let i=0;i<4;i++)P('bocal',.66+(i%2)*.2,.8695,.08+floor(i/2)*.24,0,()=>craft.bocal(M,0,0,0,1.15,[0x5f8f3f,0xd97a2c,0x9a2f42,0xf0d9a8][i]));P('mortier',1.1,.8695,.06,0,()=>{M.lathe(0,0,0,[[.06,0],[.045,.03],[.09,.1],[.1,.16],[.085,.16],[.05,.08],[0,.06]],0xb9b2a6,2,12);M.cyl(.03,.17,-.01,.016,.026,.24,0xcfc8bc,2,7,{rz:-.42})});P('balance',-1.0,.8695,.24,.25,()=>craft.scales(M,0,0,0,.8,0,.08))
  for(let k=0;k<6;k++)O(k%2?'piments pendus':'tresse d\u2019ail',()=>{const x=-1.05+k*.42,c=k%2?0xd22c1c:0xf6eedc;ficelle(M,x,1.79,2.60,.67);for(let i=0;i<8;i++){const y=2.32-i*.07,a=i*2.4;k%2?M.strand([[x,y,.66],[x+sin(a)*.05,y-.03,.66+cos(a)*.04],[x+sin(a)*.075,y-.1,.66+cos(a)*.06]],u=>.016*(1-u*.75),c,0,4):M.ball(x+sin(a)*.035,y,.66+cos(a)*.03,.036,.034,.036,c,0,6)}})
  for(let k=0;k<3;k++)P('botte de cannelle',-.36+k*.17,.928,.38,.3*(k-1),()=>{for(let i=0;i<5;i++)M.cyl((i-2)*.022,.0+.018*(i%2),0,.012,.012,.24,0x9a5a30,3,5,{rx:PI/2});M.lathe(0,.005,0,[[.05,-.012],[.058,0],[.05,.012]],0xc52323,9,8,{rx:PI/2})})
  for(const [x,z,k] of [[1.74,-.46,1],[1.76,.12,2],[-1.7,-.62,0]])P('grand sac d\u2019épice',x,0,z,0,()=>craft.spice(M,0,0,0,.24,dust[k],{h:.95}));O('lanterne',()=>{craft.lampBody(M,1.02,1.80,-.88,.8);ficelle(M,1.02,2.07,2.395,-.88)})
  P('panonceau',-1.88,1.98,-.88,0,()=>{craft.placard(M,0,0,0,.58,.44,0xb8862c,M=>{M.lathe(0,-.13,-.02,[[.11,0],[.15,.06],[.135,.12]],0x8a2a4a,0,14,{sz:.4});M.lathe(0,-.01,-.02,[[.125,0],[.06,.09],[0,.15]],0xe8481c,0,14,{sz:.4})});for(const s of [-1,1])ficelle(M,s*.19,.36,.399,0)})
 }
}
const flancs={fruits:[[1.68,-.34,.32],[1.7,.12,.26],[-1.69,-.2,.36]],pots:[[1.78,-.4,.36],[1.76,.3,.32],[-1.82,-.1,.42]],cloths:[[1.86,-.34,.34],[1.86,.14,.34]],cheese:[[1.77,-.3,.24],[1.78,.26,.22],[-1.8,-.2,.36]],flowers:[[1.74,-.4,.24],[1.74,.1,.2],[-.62,-.86,.16],[.72,-.86,.16],[-1.5,-.74,.2]],fish:[[1.74,-.2,.42],[1.82,.6,.24],[-1.76,-.2,.42]],spices:[[1.75,-.2,.42],[-1.7,-.62,.3]]}
const pitches={coeur:[['fruits',8.6,55.4,2.55,81],['pots',12,60.2,1.95,82],['cloths',4.4,55.2,2.78,83]],rue:[['cheese',-6.4,33.5,-PI/2,85],['flowers',4.99,34.69,.324,86]],quai:[['fish',30.2,50.65,-PI/2,87],['spices',30.3,62.4,-PI/2,84]]}
for(const [q,list] of Object.entries(pitches)){quarter=q;for(const [k,x,z,turn,seed] of list){chantier(M=>{M.passe31='gros';stand(M,x,z,turn,M=>stallTrades[k](M,dice(seed)));deuxTailles31(gros=>{const N=new Mason();if(gros)N.gros9=gros;N.sec=M.sec;N.dehors=true;N.passe31='menu';stand(N,x,z,turn,M=>stallTrades[k](M,dice(seed)));return N},{x,z,loin:36},{cast:false})});fenceStall(x,z,turn,2.3,.66,flancs[k])}}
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
//@@
