// Les Heaumes : 8 scripts du jeu réunis en un fichier, chacun après sa marque. depart.js les lance un par un, dans l'ordre.
//@@ alentours.js
'use strict'
const coqueRive=(M,L,W,H,c,rim,deck)=>{
 M.color(c);const n=16,m=6,first=M.n;for(let i=0;i<=n;i++)for(let j=0;j<=m;j++){const u=i/n*2-1,v=j/m,w=W*sqrt(max(0,1-abs(u)**2.6)),a=v*PI,y=H*(1+.42*u*u)-H*1.32*sin(a)*(1-.25*u*u);M.vert(-cos(a)*w*(.62+.38*abs(cos(a))),y,u*L,-cos(a),-sin(a)*.6,u*.7,u*L,v*3,11,0,0,mix(.66,1,abs(cos(a))))}
 for(let i=0;i<n;i++)for(let j=0;j<m;j++){const a=first+i*(m+1)+j,b=a+m+1;M.tri(a,b,a+1);M.tri(a+1,b,b+1);M.tri(a,a+1,b);M.tri(a+1,b+1,b)}
 for(const s of [-1,1])for(let i=0;i<n;i++){const p=k=>{const u=k/n*2-1;return [s*W*sqrt(max(0,1-abs(u)**2.6)),H*(1+.42*u*u),u*L]},a=p(i),b=p(i+1);M.box((a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2,.09+i%2*.03,.12+i%2*.03,hypot(a[0]-b[0],a[1]-b[1],a[2]-b[2])+.05,rim,3,{ry:atan2(b[0]-a[0],b[2]-a[2]),rx:-atan2(b[1]-a[1],hypot(b[0]-a[0],b[2]-a[2]))})}
 M.color(deck);const d=M.n;for(let i=0;i<=n;i++)for(const s of [1,-1]){const u=i/n*2-1;M.vert(s*W*.94*sqrt(max(0,1-abs(u)**2.6)),H*.52,u*L*.97,0,1,0,u*L,s*W,11,0,0,.9)}for(let i=0;i<n;i++){const a=d+i*2;M.tri(a,a+1,a+2);M.tri(a+1,a+3,a+2)}
}
const lande=(()=>{
 const hasard=(i,j,s)=>{let n=Math.imul(i,374761393)+Math.imul(j,668265263)+Math.imul(s,69069);n=Math.imul(n^n>>>13,1274126177);return ((n^n>>>16)>>>0)/4294967295}
 const nappe=(x,z,k,s)=>{x/=k;z/=k;const i=Math.floor(x),j=Math.floor(z),p=x-i,q=z-j,P=p*p*(3-2*p),Q=q*q*(3-2*q);return 2*mix(mix(hasard(i,j,s),hasard(i+1,j,s),P),mix(hasard(i,j+1,s),hasard(i+1,j+1,s),P),Q)-1}
 const plis=(x,z,k,s,n=3)=>{let t=0,w=0,a=1;for(let i=0;i<n;i++){t+=a*nappe(x+37*i,z-19*i,k/2**i,s+i);w+=a;a*=.5}return t/w}
 const pente=(a,b,x)=>ease((x-a)/(b-a)),ligne=(T,x)=>{if(x<=T[0][0])return T[0][1];for(let i=1;i<T.length;i++)if(x<=T[i][0])return mix(T[i-1][1],T[i][1],pente(T[i-1][0],T[i][0],x));return T.at(-1)[1]}
 const boite=(x,z,X,Z,w,d)=>max(abs(x-X)-w,abs(z-Z)-d)
 const cote=[[-210,262],[-140,188],[-78,118],[-34,74],[-10,53],[14,45],[34,39.4],[44,37],[92,37],[108,47],[128,76],[162,136],[230,222]],rive=z=>ligne(cote,z)+1.3*nappe(z,3,9,41)
 const trace=[[6.2,33.6],[12.6,33.9],[18.4,32.7],[24,29.3],[28.8,24],[33,16],[36,7],[37.6,-3],[41.4,-14],[47,-26],[47.6,-40],[41,-54],[33.6,-68],[32.6,-86],[27.4,-103],[30,-122],[22,-146]]
 const pas=(()=>{const Q=[trace[0],...trace,trace.at(-1)],out=[];for(let k=1;k<Q.length-2;k++)for(let i=0;i<8;i++){const u=i/8,[a,b,c,d]=[0,1,2,3].map(n=>Q[k-1+n]),f=n=>.5*(2*b[n]+(c[n]-a[n])*u+(2*a[n]-5*b[n]+4*c[n]-d[n])*u*u+(3*b[n]-a[n]-3*c[n]+d[n])*u**3);out.push([f(0),f(1)])}out.push(trace.at(-1));return out})()
 const auSentier=(x,z)=>{if(x<-6||x>60||z>46)return [99,0];let best=1e9,at=0;for(let i=1;i<pas.length;i++){const [ax,az]=pas[i-1],[bx,bz]=pas[i],dx=bx-ax,dz=bz-az,u=clamp(((x-ax)*dx+(z-az)*dz)/(dx*dx+dz*dz)),d=hypot(x-ax-u*dx,z-az-u*dz);if(d<best){best=d;at=i-1+u}}return [best,at]}
 const bati=(x,z,R=29.6)=>min(hypot(x,z)-R,max((hypot(x/.86,z-60)-36)*.9,min(x-9.4,45.4-z,7)),boite(x,z,-40,70,13.6,19.5),boite(x,z,47,69,18.6,21.2))
 const buttes=[[-16,-76,22,21],[-62,-70,26,29],[49,-66,21,21],[60,-37,11,14],[25,-122,13,27],[-6,-128,19,24],[-86,-28,20,26],[-84,24,14,21],[-96,62,14,18],[-36,140,15,26],[20,150,14,26],[66,152,9,20]]
 function nature(x,z){
  const r=hypot(x,z);let h=.7+1.0*plis(x,z,24,3)+.3*nappe(x,z,7,5)
  for(const [X,Z,H,W] of buttes)h+=H*Math.exp(-((x-X)**2+(z-Z)**2)/(W*W))*(1+.2*plis(x,z,17,7,2))
  h+=17*pente(112,172,r)*(1+.4*plis(x,z,38,13))
  const large=x-rive(z),falaise=pente(-6,-34,z)*pente(-96,-60,z);h=mix(h,max(h,5.5+2.2*plis(x,z,14,23)),falaise*pente(-17,-5,large)*(1-pente(-4,0,large)))
  return mix(h,-4.2,mix(pente(-8,7,large),pente(-2.6,1.4,large),falaise))
 }
 function brut(x,z){
  const m=bati(x,z),fond=x>26&&z>44?-4.6:x>12?-3:-.4,quai=ground(x,z);let h=nature(x,z);h*=pente(1,15,m)
  const [d,at]=auSentier(x,z),marche=pente(8,-6,z)
  if(d<9){const doux=mix(quai,h,pente(14,-14,z));h=mix(doux,h,pente(4.6,mix(8.4,8.95,marche),d))}
  h=mix(h,0,(1-pente(.6,3.6,hypot(x,z)-29.6))*(z<31?1:0));if(x>9&&z>30&&z<47&&x<30)h=mix(h,0,pente(36.2,38.4,z))
  if(x>27&&z>40)h=mix(h,-1.68,pente(40,46,z)*(1-pente(35.6,38,x)))
  return mix(fond,h,pente(-.7,.8,bati(x,z,28.4)))
 }
 const anneaux=[28.4,29.4,30.2,31.2,32.4,33.8,35.4,37.2,39.4,42,45,48.6,53,58,64,71,79,88,98,109,122,137,154,174],tours=[]
 for(let a=0;a<tau-1e-6;){tours.push(a);const d=a*180/PI;a+=(d>24&&d<104?1.6:d>104&&d<236?3:3.6)*PI/180}
 tours[tours.length-1]>tau-.02&&tours.pop();const nt=tours.length,nr=anneaux.length,H=new Float32Array(nr*(nt+1))
 for(let j=0;j<nr;j++)for(let i=0;i<=nt;i++){const a=i===nt?0:tours[i];H[j*(nt+1)+i]=brut(anneaux[j]*sin(a),anneaux[j]*cos(a))}
 const angle2=i=>i>=nt?tau:tours[i],coin=(i,j)=>{const a=angle2(i),r=anneaux[j];return [r*sin(a),H[j*(nt+1)+i],r*cos(a)]}
 function sol(x,z){
  const r=hypot(x,z);let a=atan2(x,z);if(a<0)a+=tau;if(r<anneaux[0]||r>anneaux[nr-1]-.01)return brut(x,z)
  let lo=0,hi=nt;while(hi-lo>1){const m=lo+hi>>1;angle2(m)<=a?lo=m:hi=m}
  const a0=angle2(lo),a1=angle2(lo+1),corde=cos((a1-a0)/2)/cos(a-(a0+a1)/2);let j=0;while(j<nr-2&&r>=anneaux[j+1]*corde)j++
  const A=coin(lo,j),B=coin(lo,j+1),C=coin(lo+1,j),D=coin(lo+1,j+1)
  for(const [P,Q,S] of [[A,B,C],[C,B,D]]){const d=(Q[2]-S[2])*(P[0]-S[0])+(S[0]-Q[0])*(P[2]-S[2]),u=((Q[2]-S[2])*(x-S[0])+(S[0]-Q[0])*(z-S[2]))/d,v=((S[2]-P[2])*(x-S[0])+(P[0]-S[0])*(z-S[2]))/d;if(u>=-1e-4&&v>=-1e-4&&u+v<=1.0002)return u*P[1]+v*Q[1]+(1-u-v)*S[1]}
  return brut(x,z)
 }
 const tons=Object.fromEntries(Object.entries({herbe:0xb9e35f,ombre:0x84ba45,sable:0xe6cd98,mouille:0xa88f68,roc:0xa89d8e,terre:0xc9ab74,sousbois:0x6f9f40,pelouse:0x86ac45}).map(([k,c])=>[k,new T.Color(c)]));let futaie=null
 const plage=(x,z)=>x>14?pente(-6.5,-3.2,x-rive(z))*(z>-8?1:pente(-26,-8,z)):0,rocher=raide=>pente(.85,1.25,raide)*.9
 function teinte(x,y,z,raide,tout=true){
  const c=tons.ombre.clone();let abri=0;futaie??=plants.filter(p=>p.haut>3);for(const p of futaie){const d=(p.x-x)**2+(p.z-z)**2;if(d<30)abri+=1-d/30}
  c.lerp(tons.herbe,clamp(.55+.75*plis(x,z,19,101)+.25*nappe(x,z,5,107)));c.lerp(tons.sousbois,min(.75,abri*.3));c.lerp(tons.pelouse,.92*pente(26,3,bati(x,z))*pente(-5,-15,x)*pente(18,32,z))
  if(tout){c.lerp(tons.terre,.55*pente(3.4,1.6,auSentier(x,z)[0]));c.lerp(tons.sable,plage(x,z))}if(y<-2.1&&x>20)c.lerp(tons.mouille,pente(-2.1,-2.5,y));return c.lerp(tons.roc,rocher(raide))
 }
 const pieces={touffe:{nom:'touffe',n:0,f:0,P:[],K:[],S:[],I:[],haut:.5,pied:.24}},lire=nom=>{
  if(pieces[nom])return pieces[nom]
  const [,n,f,u,o]=bocage.index.find(q=>q[0]===nom),b=lire.data??=(typeof atob==='function'?Uint8Array.from(atob(bocage.data),c=>c.charCodeAt(0)):new Uint8Array(require('node:buffer').Buffer.from(bocage.data,'base64')))
  const v=new DataView(b.buffer,b.byteOffset),P=new Float32Array(n*3),K=new Float32Array(n*3),S=new Float32Array(n);for(let i=0;i<n*3;i++)P[i]=v.getInt16(o+i*2,true)*u
  const c=new T.Color();for(let i=0;i<n;i++){const k=o+n*6+i*4;c.setRGB(b[k]/255,b[k+1]/255,b[k+2]/255,T.SRGBColorSpace);K[i*3]=c.r;K[i*3+1]=c.g;K[i*3+2]=c.b;S[i]=b[k+3]/255}
  const I=new Uint16Array(f*3),t=o+n*10;for(let i=0;i<f*3;i++)I[i]=n<256?b[t+i]:v.getUint16(t+i*2,true)
  let haut=0,pied=0;for(let i=0;i<n;i++){haut=max(haut,P[i*3+1]);if(P[i*3+1]<.12)pied=max(pied,hypot(P[i*3],P[i*3+2]))}
  return pieces[nom]={nom,n,f,P,K,S,I,haut,pied}
 }
 const plants=[]
 function planter(nom,x,z,s=1,rot=0,{enfouir=.12,teinte=1,ombre=true,proche=false}={}){
  const q=lire(nom),R=max(.12,q.pied*s);let y=sol(x,z);for(let i=0;i<6;i++){const a=i*PI/3;y=min(y,sol(x+R*sin(a),z+R*cos(a)))}
  const p={nom,x,z,s,rot,y:y-enfouir*s,teinte,ombre,proche,suit:nom.startsWith('buisson'),haut:q.haut*s};plants.push(p);return p
 }
 const libre=(x,z,m)=>{for(const p of plants)if(!p.bas&&(p.x-x)**2+(p.z-z)**2<m*m)return false;return true}
 function semer(){
  const r=dice(1222),raide=(x,z)=>hypot(sol(x+1.2,z)-sol(x-1.2,z),sol(x,z+1.2)-sol(x,z-1.2))/2.4
  for(const [nom,x,z,s] of [['chene0',27,35,1],['chene1',15.6,29.8,.92],['bouleau0',21.2,35.9,.86],['chene2',38.6,30.6,.98],['bouleau1',40.6,18,.94],['sapin0',29.6,10.6,.9],['sapin1',31.4,3,.88],['chene0',42.4,1.6,1.04],['bouleau0',31.8,-6.4,.92],['chene1',46,-7,1],['sapin1',35.4,-15,1],['chene2',29.4,-19,1.05],['bouleau1',-33,16,.95],['chene1',-34,5,1.08],['sapin0',-37,-6,1],['chene0',-29,-19,1.05],['sapin1',-38,20,.96]])planter(nom,x,z,s,r(tau),{proche:true})
  for(let i=0,k=0;i<900&&k<58;i++){const a=r(tau),R=r(32.2,50),x=R*sin(a),z=R*cos(a);if(bati(x,z)<1.4||auSentier(x,z)[0]<3.4||x>rive(z)-5||!libre(x,z,2.6)||raide(x,z)>.7)continue;const u=r();planter(u<.34?'buisson0':u<.62?'buisson1':u<.8?'rocher'+floor(r(3)):'touffe',x,z,u<.62?r(1,1.6):u<.8?r(.3,.75):r(.8,1.3),r(tau),{proche:true,enfouir:u<.62?.2:.12});k++}
  for(let i=0,k=0;i<500&&k<46;i++){const x=r(9,37),z=r(8,38);if(bati(x,z)<1.6||x>rive(z)-6.5||!libre(x,z,1.3)||auSentier(x,z)[0]<2.3||auSentier(x,z)[0]>6.5)continue;planter('touffe',x,z,r(.7,1.25),r(tau),{proche:true,ombre:false});k++}
  for(let i=0;i<13;i++){const z=-8-i*7.2+r(-1.5,1.5),x=rive(z)-1.6;planter('falaise'+i%3,x,z,r(.8,1.18),r(-.4,.4)+PI/2,{enfouir:1.1,ombre:false})}
  for(let i=0;i<16;i++){const z=r(-40,33),x=rive(z)+r(-2.4,2.2);planter('rocher'+i%3,x,z,r(.45,1.2),r(tau),{ombre:false,proche:z>-6})}
  for(let i=0;i<7;i++)planter('roseaux',rive(12+i*3.6)-1.5+r(-.4,.4),12+i*3.6,r(.7,1),r(tau),{ombre:false,proche:true})
  for(const [x,z,s] of [[-30,-60,1],[-26,-57,.8],[48.4,-59,1],[52.4,-55,.8],[-70,-48,1.1],[-66,-46,.85],[-1,-62,.7],[58,-58,1.05]])planter('falaise'+floor(r(3)),x,z,s,atan2(-x,-z)+r(-.4,.4),{enfouir:1})
  const boise=(x,z)=>clamp(.5+1.5*plis(x,z,30,71,3)+.45*pente(6,17,sol(x,z)))
  for(let i=0,k=0;i<9000&&k<330;i++){
   const a=r(tau),R=sqrt(r(47*47,104*104)),x=R*sin(a),z=R*cos(a);if(bati(x,z)<7||x>rive(z)-6||!libre(x,z,3.1)||r()>boise(x,z)||auSentier(x,z)[0]<4.6||raide(x,z)>1.05)continue
   const y=sol(x,z),or=Math.exp(-((x-49)**2+(z+66)**2)/900)+.35*plis(x,z,26,83),froid=.5*plis(x,z,34,91)+(y-9)*.05+(x<-20?.12:0);planter((or>.42?'bouleau'+k%2:froid>.16?'sapin'+k%2:'chene'+k%3)+'m',x,z,r(.86,1.28),r(tau),{teinte:r(.88,1.08)});k++
  }
  for(let i=0,k=0;i<9000&&k<340;i++){const a=r(tau),R=sqrt(r(104*104,171*171)),x=R*sin(a),z=R*cos(a);if(bati(x,z)<9||x>rive(z)-6||!libre(x,z,3.6)||r()>boise(x,z)||auSentier(x,z)[0]<5||raide(x,z)>1.2)continue;const u=plis(x,z,40,91);planter(u>.02?'sapin_l':u<-.42?'bouleau_l':'chene_l',x,z,r(1,1.5),r(tau),{teinte:r(.86,1.06),ombre:false});k++}
 }
 return {hasard,nappe,plis,pente,rive,pas,auSentier,bati,brut,teinte,plage,rocher,sol,anneaux,tours,H,coin,angle2,nt,nr,plants,lire,planter,semer,raide:(x,z,e=1)=>[(sol(x+e,z)-sol(x-e,z))/(2*e),(sol(x,z+e)-sol(x,z-e))/(2*e)]}
})()
lande.semer()
{const L=lande.plants;for(let i=L.length-1;i>=0;i--)if(L[i].haut<2&&[[18.32,35.20],[20.12,34.72],[21.62,34.14],[23.36,33.18],[16.92,35.98],[25.20,32.15]].some(([x,z])=>hypot(L[i].x-x,L[i].z-z)<1.25))L.splice(i,1)}
futaie.colline?.(lande)

const pays=group(land);pays.rotation.y=gateAngle
function matierePays(force=.0026){
 const m=cityMaterial(),base=m.onBeforeCompile;m.fog=false;m.userData.air=force;m.customProgramCacheKey=()=>'pays'+force
 m.onBeforeCompile=s=>{
  base?.(s);Object.assign(s.uniforms,ciel.commun)
  s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vLieu;varying float vFacette;').replace('#include <project_vertex>','#include <project_vertex>\nvLieu=(modelMatrix*vec4(transformed,1.)).xyz;vFacette=step(length(normal),.75);')
  s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vLieu;varying float vFacette;'+ciel.glsl)
   .replace('#include <normal_fragment_begin>','#include <normal_fragment_begin>\nif(vFacette>.5)normal=normalize(cross(dFdx(vViewPosition),dFdy(vViewPosition)));')
   .replace('#include <opaque_fragment>',`outgoingLight=lointain(outgoingLight*nuage(vLieu.xz),vLieu,${force.toFixed(5)});\n#include <opaque_fragment>`)
 }
 return m
}
if(!R.software){
 const L=lande,matiere=matierePays(),{sol,pente,plis,nappe}=L,C=c=>new T.Color(c),pose=(M,p)=>{
  if(futaie.pousse(M,p,sol))return
  const q=L.lire(p.nom),c=cos(p.rot)*p.s,s=sin(p.rot)*p.s,first=M.n,k=p.teinte
  for(let i=0;i<q.n;i++){const u=q.P[i*3],v=q.P[i*3+1],w=q.P[i*3+2];M.r=q.K[i*3]*k*1.22;M.g=q.K[i*3+1]*k*1.22;M.b=q.K[i*3+2]*k*1.16;const X=p.x+u*c+w*s,Z=p.z-u*s+w*c,n=M.vert(X,p.suit?sol(X,Z)+(v-.12)*p.s:p.y+v*p.s,Z,0,1,0,0,0,0,q.S[i]*.17);M.N[n*3+1]=.5}
  for(const i of q.I)M.idx.push(first+i)
 }
 const fleurs=[0xe5473a,0xf7e9d2,0xf2b632,0x8f6fd0,0xf08fb0],touffe=(M,p)=>{const g=dice(floor(p.x*91+p.z*57)),f=pick(fleurs,floor(g(5)));M.at(p.x,p.y+.1*p.s,p.z,p.rot,()=>{for(let i=0;i<8;i++){const a=i*tau/8+g(-.3,.3),h=g(.22,.42),d=g(.1,.22),w=.045;M.sheet([[.05*sin(a)-w*cos(a),0,.05*cos(a)+w*sin(a)],[.05*sin(a)+w*cos(a),0,.05*cos(a)-w*sin(a)],[(.05+d)*sin(a),h,(.05+d)*cos(a)]],i%3?0x79ad3f:0x95c64c,0,{sway:.05,upright:true})}for(let i=0;i<4;i++){const a=i*1.7+g(.6),d=g(.06,.26),h=g(.3,.55),x=d*sin(a),z=d*cos(a);M.box(x,h/2,z,.018,h,.018,0x6f9f3c,0);M.ball(x,h,z,.075,.035,.075,f,0,5);M.ball(x,h+.03,z,.03,.025,.03,0xf6cf4a,0,4)}},{s:p.s})}
 const maille=(M,parent=pays,{cast=false,material=matiere}={})=>{const m=M.build(parent,{cast,receive:false,material});return m}
 const H0=L.H.slice(),dAvant=f=>()=>{const H1=L.H.slice();L.H.set(H0);try{f(H1)}finally{L.H.set(H1)}},morceau=f=>coulisses.file.push(dAvant(f));L.caches=[];L.proches=[]
 morceau(H1=>{const M=new Mason()
  for(let j=0;j<L.nr;j++)for(let i=0;i<=L.nt;i++){
   const [x,y,z]=L.coin(i,j),[sx,sz]=L.raide(x,z,1.4),raide=hypot(sx,sz),large=x-L.rive(z),c=L.teinte(x,y,z,raide)
   M.r=c.r;M.g=c.g;M.b=c.b;M.vert(x,y,z,-sx,1,-sz,x,z,raide>1?grain.uni:large>-3.4&&x>14?grain.sable:grain.herbe)
  }
  for(let i=0;i<H1.length;i++)M.P[i*3+1]=H1[i]
  const w=L.nt+1;for(let j=0;j<L.nr-1;j++)for(let i=0;i<L.nt;i++){const a=j*w+i,b=a+w;M.tri(a,b,a+1);M.tri(a+1,b,b+1)}
  const m=maille(M);m.receiveShadow=true;L.maillage=m})
 morceau(()=>{const M=new Mason(),P=L.pas,E=[[-1,.72,.05],[-.6,1,.07],[0,1.06,.075],[.6,1,.07],[1,.72,.05]],Q=[];for(let i=1;i<P.length;i++){const [ax,az]=P[i-1],[bx,bz]=P[i],n=max(1,Math.round(hypot(bx-ax,bz-az)/1.3));for(let k=0;k<n;k++)Q.push([mix(ax,bx,k/n),mix(az,bz,k/n),bx-ax,bz-az])}
  Q.forEach(([x,z,dx,dz],i)=>{const n=hypot(dx,dz)||1,nx=dz/n,nz=-dx/n,W=1.62-.0022*i;E.forEach(([e,k,h])=>{const f=e*W*(1+.2*nappe(x,z+e*9,1.7,53)),X=x+nx*f,Z=z+nz*f;M.color(abs(e)===1?0xb5a468:0xd8bb88);M.vert(X,max(sol(X,Z),sol(X+.3,Z),sol(X,Z+.3))+h,Z,0,1,0,X,Z,grain.sable,0,0,k)});if(i)for(let k=0;k<4;k++){const a=(i-1)*5+k,b=a+5;M.tri(a,b,a+1);M.tri(a+1,b,b+1)}})
  L.ruban=maille(M);L.ruban.receiveShadow=true})
 const N=9,loin=Array.from({length:N},()=>new Mason()),caches=Array.from({length:N},()=>new Mason()),pres=[new Mason(),new Mason()],secteur=p=>floor((atan2(p.x,p.z)+PI)/tau*N)%N
 const cache=p=>p.y+p.haut<2.6+.142*(hypot(p.x,p.z)+7)
 morceau(()=>{
  const par=new Map();for(const M of [...loin,...caches,...pres])par.set(M,[]);for(const p of L.plants)if(p.nom!=='touffe'||!craft.pris13(p.x,p.z))par.get(p.proche?pres[p.x>12?0:1]:(cache(p)?caches:loin)[secteur(p)]).push(p)
  const planter9=(M,fin)=>dAvant(()=>{for(const p of par.get(M))(p.nom==='touffe'?touffe:pose)(M,p);fin(M)})
  coulisses.file.unshift(...loin.map(M=>planter9(M,()=>{if(M.n)maille(M)})),...caches.map(M=>planter9(M,()=>{if(!M.n)return;const m=maille(M);m.visible=false;L.caches.push(m)})),...pres.map(M=>planter9(M,()=>{const m=maille(M,pays,{cast:true});m.visible=false;L.proches.push(m)})))
 })
 morceau(()=>{const h=course.h+PI-gateAngle,ux=sin(h),uz=cos(h),P=[],U=[],I=[];for(const p of L.plants){if(!p.ombre||p.proche&&p.haut<2)continue;const long=p.haut*1.25,large=p.haut*.3+.3,n=P.length/3;for(const [u,v] of [[-.12,-1],[-.12,1],[.45,-1],[.45,1],[1,-1],[1,1]]){const x=p.x+ux*u*long+uz*v*large,z=p.z+uz*u*long-ux*v*large;P.push(x,sol(x,z)+.09+.03*p.haut*max(0,u),z);U.push((u+.12)/1.12,v*.5+.5)}I.push(n,n+1,n+2,n+1,n+3,n+2,n+2,n+3,n+4,n+3,n+5,n+4)}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('uv',new T.Float32BufferAttribute(U,2));g.setIndex(I)
  const m=new T.Mesh(g,new T.ShaderMaterial({transparent:true,depthWrite:false,side:T.DoubleSide,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-4,uniforms:{...ciel.commun,uNight:airs.uNight},vertexShader:'varying vec2 q;varying float loin;void main(){q=uv;vec4 p=modelViewMatrix*vec4(position,1.);loin=length(p.xyz);gl_Position=projectionMatrix*p;}',fragmentShader:'varying vec2 q;varying float loin;uniform float uNight;void main(){float tronc=smoothstep(.13,.05,abs(q.y-.5))*smoothstep(.62,.5,q.x),tete=smoothstep(1.,.45,length(vec2((q.x-.66)/.34,(q.y-.5)/.5)));gl_FragColor=vec4(.10,.15,.12,max(tronc*.7,tete)*.42*exp(-loin*.006)*(1.-.7*uNight));}'}));m.renderOrder=-2;pays.add(m)})
 {const M=new Mason(),vive=(x,z,k,s)=>1-abs(nappe(x,z,k,s))
  for(const [R0,h0,h1,fin,seed,c1,c2,creux,RG] of [[186,17,34,.0320,5,0x7f9a55,0x6d8a4c,34,7],[222,40,74,.0220,15,0x9b9184,0xb8ab99,48,12],[276,60,104,.0240,25,0x9f97a0,0xb7adb0,60,12]])morceau(()=>{
   const from=1.02,to=5.5,n=Math.round((to-from)/fin),P=new Float32Array((n+1)*RG*3),first=M.n
   for(let i=0;i<=n;i++){const a=from+(to-from)*i/n,x=a*R0,bord=pente(from,from+.62,a)*pente(to,to-.5,a),cime=mix(h0,h1,clamp(.5+.62*plis(a*46,seed,9,seed,3)))*mix(.01,1,bord)*(.90+.17*vive(x,seed*5,9.5,seed+2)+.07*vive(x,seed*9,3.6,seed+4))
    for(let j=0;j<RG;j++){const u=j/(RG-1),bas=1-u,tord=11*nappe(x*.6,bas*30,16,seed+6)*bas,eperon=vive(x+tord,bas*9,17,seed+1),fil=vive(x+tord*1.4,bas*16+40,6.2,seed+3),r=R0-bas*creux+3.6*nappe(x,bas*40,11,seed+5)*sin(PI*u)
     const y=j===0?-8:cime*u**mix(2.05,.92,eperon)*(1+.30*(fil-.62)*sin(PI*min(1,u*1.12))*(j<RG-1?1:.25))-9*(1-bord)**4*bas,k=(i*RG+j)*3;P[k]=r*sin(a);P[k+1]=y;P[k+2]=r*cos(a)}}
   for(let i=0;i<=n;i++)for(let j=0;j<RG;j++){const k=(i*RG+j)*3,g=(max(0,i-1)*RG+j)*3,d=(min(n,i+1)*RG+j)*3,b=(i*RG+max(0,j-1))*3,h=(i*RG+min(RG-1,j+1))*3,ax=P[d]-P[g],ay=P[d+1]-P[g+1],az=P[d+2]-P[g+2],bx=P[h]-P[b],by=P[h+1]-P[b+1],bz=P[h+2]-P[b+2]
    let X=ay*bz-az*by,Y=az*bx-ax*bz,Z=ax*by-ay*bx;const l=(Y<0?-1:1)/(hypot(X,Y,Z)||1);X*=l;Y*=l;Z*=l;const y=P[k+1],a=P[k],c9=P[k+2],q=clamp(.5+.5*sin(y*.62+1.6*nappe(a+c9,y,14,seed))),doux=pente(.30,.62,Y+.10*nappe(a,c9,9,seed+8)),neige=pente(54,68,y+7*nappe(a,c9,16,seed+9))*mix(.35,1,doux)
    const c=C(c1).lerp(C(c2),q);c.multiplyScalar(mix(.80,1.05,doux));if(seed>5)c.lerp(C(0x86a054),.62*pente(36,12,y)*doux);else c.lerp(C(0x9a8f78),.45*(1-doux));c.lerp(C(0xffffff),neige*.94);M.r=c.r;M.g=c.g;M.b=c.b
    const N=hypot(X*1.7,Y+.05,Z*1.7);M.vert(P[k],y,P[k+2],X*1.7/N,(Y+.05)/N,Z*1.7/N,0,0,0,0)}
   for(let i=0;i<n;i++)for(let j=0;j<RG-1;j++){const a=first+i*RG+j,b=a+RG;P[(i*RG+j)*3+1]+P[((i+1)*RG+j+1)*3+1]>P[(i*RG+j+1)*3+1]+P[((i+1)*RG+j)*3+1]?(M.tri(a,a+1,b+1),M.tri(a,b+1,b)):(M.tri(a,a+1,b),M.tri(a+1,b+1,b))}})
  morceau(()=>{L.monts=maille(M,pays,{material:matierePays(.0018)})})}
 morceau(()=>{const M=new Mason(),x0=-7,z0=-126;let bas=1e9;for(const [x,z] of [[-7,0],[7,0],[0,0],[-6,4],[6,4],[0,-4]])bas=min(bas,sol(x0+x,z0+z));M.at(x0,bas-.6,z0,.12+PI,()=>{const w=0xe9d3b0,t=0x4f74a4;for(const [x,z,h,r,c] of [[0,0,15,2.4,t],[-5.4,1,10,1.8,t],[5.4,1,11,1.8,0xb5532f],[-9,3.4,7,1.5,0xb5532f],[9.4,3.2,7.4,1.5,t],[3,3.4,17.5,1.3,t]]){M.lathe(x,0,z,[[r+.25,-3],[r,.6],[r,h],[r+.4,h+.3],[r+.4,h+1]],w,grain.pierre,9);M.lathe(x,h+1,z,[[r+.6,-.1],[r*.55,r*1.6],[.05,r*3.3]],c,grain.tuile,9);M.sheet([[x,h+1+r*3.2,z],[x+1.6,h+.7+r*3.2,z],[x,h+.4+r*3.2,z]],0xc52323,9);for(const a of [-.7,.5])M.box(x+r*sin(a),h*.7,z-r*cos(a),.5,1.3,.2,0x4a3a44,0,{ry:-a})}M.box(0,2.4,2,18,8,1.6,w,grain.pierre);M.box(0,4.4,4,10,11,5,w,grain.pierre);for(let i=-8;i<=8;i++)M.box(i*1.06,6.7,1.8,.6,.8,.7,w,grain.pierre);M.sheet([[1.2,-1,1.1],[-1.2,-1,1.1],[-1.2,1.4,1.1],[0,2.6,1.1],[1.2,1.4,1.1]],0x4a3a44,0)});L.chateau=maille(M)})
 morceau(()=>{const P=[],U=[],I=[];for(const [x,z,w,h] of [[26,-92,30,6],[6,-98,34,7],[-38,-66,26,5],[-34,-104,40,8],[-70,-6,24,5],[-62,-40,22,5],[62,-88,30,7],[30,-136,46,10],[-96,-74,44,9],[-58,112,40,7],[34,128,40,7],[-104,6,40,8]]){const y=sol(x,z)-.6,L0=hypot(x,z),tx=z/L0,tz=-x/L0,n=P.length/3;for(const [u,v] of [[-1,0],[1,0],[1,1],[-1,1]]){P.push(x+tx*w*u,y+h*v,z+tz*w*u);U.push(u,v)}I.push(n,n+1,n+2,n,n+2,n+3)}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('uv',new T.Float32BufferAttribute(U,2));g.setIndex(I)
  const m=new T.Mesh(g,new T.ShaderMaterial({transparent:true,depthWrite:false,side:T.DoubleSide,uniforms:{...ciel.commun,uTime:airs.uTime},vertexShader:'varying vec2 q;varying vec3 p;void main(){q=uv;p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:`varying vec2 q;varying vec3 p;uniform sampler2D uVoile;uniform vec3 uBrume;uniform float uTime;void main(){float n=texture2D(uVoile,vec2((p.x+p.z)*.006+uTime*.004,p.y*.02)).r*.6+texture2D(uVoile,vec2((p.x-p.z)*.013-uTime*.006,p.y*.05)).r*.4,a=smoothstep(1.,.25,abs(q.x))*smoothstep(.0,.2,q.y)*smoothstep(1.,.3,q.y)*smoothstep(.28,.72,n);if(a<.01)discard;gl_FragColor=vec4(uBrume*1.04,a*.5);
   #include <colorspace_fragment>
  }`}));m.renderOrder=-1;pays.add(m)})
 let haut=false
 listeners.push(name=>{if(name!=='draw')return
  const dehors=outside&&!roomNow;haut=camera.position.y>(haut?4.4:5);for(const m of L.proches)m.visible=dehors;for(const m of L.caches)m.visible=dehors||haut||!!stage;pays.visible=!roomNow})
}

{
 const sente={sea:true,name:'Sentier des Terres Sauvages'}
 zones.push({...sente,k:'pre',x0:7.2,x1:15,z0:31.3,z1:34.2,m:5})
 for(const [x,z,r] of [[16.6,32.9,2.9],[20.8,31.2,3],[24.8,28.4,3],[28.7,24.7,2.8]])zones.push({...sente,k:'sentier',x,z,r,m:3.4})
 sight.parvis+=' fond large';sight.pre=sight.sentier='arene rue pont hotel est fond large mer quai sente'
 for(let a=.24;a<1.45;a+=.07)post(28.9*sin(a),28.9*cos(a),1.7,true)
 for(const p of lande.plants)if(p.proche&&p.haut>1.2&&hypot(p.x-24,p.z-24)<20)post(p.x,p.z,(p.haut>3?.4:.55)*p.s,p.haut>3,p.haut>3?.9:undefined)
 if(typeof nodes==='object')Object.assign(nodes,{muret13:[5.5,32.2],pre:[11,32.8],greve:[21,31.1],barriere:[28.6,24]}),links.push(['parvis','muret13'],['muret13','pre'],['pre','greve'],['greve','barriere'])
 doors.push({id:'terres',name:'Barrière des Terres Sauvages',x:29.5,z:22.6,facing:0,open(){speak('La barrière est close','Au-delà commencent les Terres Sauvages. Les éclaireurs en dessinent encore la carte.',[['Je reviendrai',hush]])}})
}
if(!R.software){
 const L=lande,{sol,rive,pente,nappe}=L,maille=(M,o={})=>M.build(pays,{cast:false,...o})
 const dehors=[],bois=(M,x,y,z,w,h,d,o)=>M.box(x,y,z,w,h,d,0x8a5a34,grain.bois,o)
 coulisses.file.push(()=>{
  const M=new Mason(),matiere=matierePays(.0026);M.sec=true
  const X=15.4,Z=30.62,y=sol(X,Z);M.at(X,y-.3,Z,-.42,()=>{craft.pieu13(M,0,.18,-.13,2.76,.098,31,0x7d5638);M.lathe(0,2.92,-.13,[[.13,0],[.15,.05],[.10,.10],[0,.22]],0xd9a441,0,9);[[2.45,1,0xa8713f],[1.95,1,0x9a653c],[1.45,-1,0xb27b46]].forEach(([h,s,c],i)=>M.at(0,h,0,0,()=>craft.fleche13(M,(i?1.35:1.85)+.26,s,c,i+1)))})
  for(let k=0;k<6;k++)craft.roc13(M,X+(.27+.05*(k%3))*sin(k*1.13),y,Z+(.27+.05*(k%2))*cos(k*1.13)-.06,.12+.02*(k%3),.10+.025*(k%2),k+40,{mousse:k%2*.5,n:9,m:6})
  {const c=document.createElement('canvas');c.width=512;c.height=192;const q=c.getContext('2d');q.fillStyle='#2f1a12';q.textBaseline='middle';q.textAlign='center';q.font='46px Rocker,Georgia,serif';['Terres Sauvages','La Grève','L\u2019Arène'].forEach((m,i)=>q.fillText(m,256,32+i*64,490))
   const P=[],U=[],I=[];[[2.45,1,1.85],[1.95,1,1.35],[1.45,-1,1.35]].forEach(([h,s,w],i)=>{for(const f of [-1,1]){const cx=s*(w/2-.42),l=w*.8/2*(i?.86:1),n=P.length/3;for(const [u,v] of [[0,0],[1,0],[1,1],[0,1]]){P.push(cx+(u-.5)*2*l*f,h+(v-.5)*.34,f*.0345);U.push(i?.2+u*.6:u,1-(i+1-v)/3)}I.push(n,n+1,n+2,n,n+2,n+3)}})
   const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('uv',new T.Float32BufferAttribute(U,2));g.setIndex(I);g.computeVertexNormals();const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;const m=new T.Mesh(g,new T.MeshLambertMaterial({map:t,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2}));m.position.set(X,y-.3,Z);m.rotation.y=-.42;pays.add(m);dehors.push(m)}
  craft.cloture13(M,craft.clotures13[0],sol,5);craft.cloture13(M,craft.clotures13[1],sol,9,{defauts:[4]})
  craft.muretSec13(M,9.5,25.8,x=>37+.1*nappe((x-9.8)/.62,3,2,5),sol,3)
  {const [x,z,a]=craft.lieux13.barriere,h=sol(x,z);M.at(x,h-.2,z,a,()=>{craft.barriere13(M,4);for(const f of [-1,1])craft.lampBody(M,f*1.9,2.66,0,1.05)})}
  {const x=rive(27)-3.6,z=27,h=sol(x,z),px=33.5,pz=24.75,py=sol(px,pz)+.56;craft.auSol13(M,sol,x,z,.7,()=>buildSmack(M,{L:1.9,W:.72,H:.55,c:0x2f7391,band:0xf6ead0,mast:false,seed:9}),{l:.55,p:1.5,dy:.26,roule:.13})
   craft.rope(M,[px+.06,py,pz+.06],[x-1.16,h+.92,z-1.38],.12,.014,0xb59a66,9);for(const k of [0,.034,.070])M.strand(Array.from({length:11},(_,i)=>[px+.092*sin(i*tau/10),py-.02+k+.004*sin(i),pz+.092*cos(i*tau/10)]),()=>.014,0xb59a66,9,5)}
  for(const [x,z,a,s,o] of craft.lieux13.moutons)M.at(x,sol(x,z)-.012,z,a,()=>craft.mouton13(M,floor(x*7+z*3),o),{s})
  const m=maille(M,{material:matiere,cast:true,receive:true});dehors.push(m)
 })
 coulisses.file.push(()=>{const M=new Mason(),n=30,p0=1.2162,dh=(tau-2*p0)/n,stone=0xe9cda2,pale=0xf6e2bf,deep=0x6b4a47;for(let i=0;i<n;i++){const h=p0+(i+.5)*dh,Q=29.7,w=3.88;M.at(Q*sin(h),0,Q*cos(h),h+PI,()=>{
   M.box(0,4.6,.55,w,9.6,1.1,stone,2,{skip:'bu',fade:.86});M.box(0,.36,-.1,w,.9,.34,0xbd9d7c,2,{skip:'bu',fade:.6});const arc=(y,q,H,z)=>{const r=q/2,t=y+H-r,P=[[r,y,z,0,.7],[-r,y,z,0,.7]];for(let k=0;k<=6;k++){const v=-PI/2+PI*k/6;P.push([r*sin(v),t+r*cos(v),z,0,.55])}M.sheet(P,deep,2,{single:true})};arc(.8,1.9,3,-.02);arc(6,1.3,2.15,-.02);M.at(0,2.85,0,0,()=>arc8(M,.93,.38,-.24,-.01,0,{n:7,tons:[0xdcb98c,pale],couche:10,clef:.09,avance:.06,jeu:0,joues:false}));
   M.box(-w/2,4.6,-.16,.46,9.2,.36,0xf1d9b0,2,{skip:'btu',fade:.7});M.box(0,4.66,-.14,w+.05,.5,.7,pale,10,{skip:'b'});M.box(0,9.3,-.12,w+.05,.44,.72,pale,10,{skip:'b'});for(let k=0;k<3;k++)M.box(-w/2+w*(k+.5)/3,10.0,.25,.82,.9,.55,stone,2,{skip:'u'})
   if(i%3===1)M.at(0,3.95,-.34,0,()=>craft.banner(M,0,.2,.95,1.9,i%2?0x1f4d9c:0xb52a2a,null))})}
  {const n=132,a0=.318,E=[[28.9,.06],[29.9,.07],[30.62,.075],[30.74,-.28]],first=M.n;for(let i=0;i<=n;i++){const a=a0+(tau-2*a0)*i/n;E.forEach(([R,h],j)=>{const x=R*sin(a),z=R*cos(a);M.color(j>1?0xb9a688:0xd9c5a0);M.vert(x,max(sol(x,z)-(j>2?.1:0),j>2?-9:0)+h,z,j>2?sin(a):0,j>2?.3:1,j>2?cos(a):0,a*30,R,grain.dalle,0,0,j===0?.6:1)})}
   for(let i=0;i<n;i++)for(let j=0;j<3;j++){const q=first+i*4+j,w=q+4;M.tri(q,q+1,w);M.tri(w,q+1,w+1)}}
  dehors.push(maille(M,{material:matierePays(.0026)}))})
 coulisses.file.push(()=>{
  const P=[],U=[],I=[];let n=0;for(let z=47.5;z>-44;z-=1.1){let a=rive(z)-9,b=rive(z)+9;for(let k=0;k<14;k++){const m=(a+b)/2;L.sol(m,z)>seaLevel?a=m:b=m}for(const [o,u] of [[-1.5,0],[.5,.5],[3.4,1]]){const x=a+o;P.push(x,max(seaLevel+.035,L.sol(x,z)+.05),z);U.push(u,z)}if(n)for(let k=0;k<2;k++){const q=(n-1)*3+k;I.push(q,q+1,q+3,q+1,q+4,q+3)}n++}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('uv',new T.Float32BufferAttribute(U,2));g.setIndex(I)
  const m=new T.Mesh(g,new T.ShaderMaterial({transparent:true,depthWrite:false,side:T.DoubleSide,uniforms:{uVoile:ciel.commun.uVoile,uTime:airs.uTime,uNight:airs.uNight},vertexShader:'varying vec2 q;void main(){q=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:`varying vec2 q;uniform sampler2D uVoile;uniform float uTime,uNight;void main(){float a=0.;for(int i=0;i<2;i++){float k=float(i),f=fract(uTime*.09+k*.5),front=mix(.95,.14,1.-pow(1.-f,1.7)),n=texture2D(uVoile,vec2(q.y*.05+k*.37,q.x*.35+uTime*.01)).a,d=q.x-front-(n-.5)*.22;a+=smoothstep(.1,.0,abs(d))*(1.-f*f)*smoothstep(0.,.12,f)*(.5+.9*n)+smoothstep(.34,.0,d)*step(0.,d)*.22*(1.-f);}
    float grain=texture2D(uVoile,vec2(q.y*.31,q.x*1.7)).g;a*=smoothstep(.3,.62,grain+.18)*smoothstep(1.,.8,q.x);gl_FragColor=vec4(mix(vec3(1.),vec3(.55,.63,.82),uNight),clamp(a,0.,.9));
    #include <colorspace_fragment>
   }`}));m.renderOrder=1;pays.add(m);dehors.push(m)
  L.voiles=[[96,12,1],[128,-30,1.25]].map(([x,z,s],i)=>{const M=new Mason();coqueRive(M,3.4,1.1,.9,i?0x7a4d2c:0x2f5f8a,0xf6ead0,0xb98a58);M.cyl(0,3,0,.07,.09,5.4,0x7a5236,3,6);for(let k=0;k<4;k++){const u=k/4,v=(k+1)/4,p=(q,e)=>[(e?-1.7:1.7)*(1-.25*q)+0,5.4-3.7*q,.5*sin(PI*q)+.35];M.sheet([p(u,0),p(u,1),p(v,1),p(v,0)],k%2?(i?0xc52323:0xf0b445):0xf6ead0,9)}const o=group(pays,x,seaLevel,z);o.scale.setScalar(s);M.build(o,{cast:false});o.userData={x,z,i};dehors.push(o);return o})
 })
 coulisses.file.push(()=>{
  const M=new Mason(),r=dice(63),maison=(a,R,w,d,h,mur,toit)=>M.at(R*sin(a),0,R*cos(a),a+r(-.3,.3),()=>{
   const q=3+r(1.6);M.box(0,h/2-.3,0,w,h+.6,d,mur,grain.enduit,{skip:'u'});for(const f of [-1,1]){M.sheet([[w/2+.35,h-.2,f*(d/2+.35)],[-w/2-.35,h-.2,f*(d/2+.35)],[-w/2-.35,h+q,0],[w/2+.35,h+q,0]],toit,grain.tuile,{upright:true});M.sheet([[f*w/2,h,d/2],[f*w/2,h,-d/2],[f*w/2,h+q-.15,0]],mur,grain.enduit)}
   for(const f of [-1,1])for(const y of [h-1.1,h-3])M.box(f*w*.24,y,-d/2-.03,.7,1.1,.08,0x4d5a72,0,{glow:.5});M.box(0,h-2.05,-d/2-.04,w,.16,.1,oak,3);M.box(w*.3,h+q*.72,.6,.55,1.7,.55,0xa55f45,grain.brique)})
  for(let i=0;i<19;i++){const a=-1.02+i*.114+r(-.03,.03);maison(a,r(33.5,41),r(4.4,6),4.6,r(7.6,10.6),pick(palette.mur,floor(r(7))),pick(palette.toit,floor(r(6))))}
  for(const [a,R,h,c] of [[-.78,37,14.5,0x4a6d94],[-.3,39,16.5,0xb9502f],[.42,38,15,0x4a6d94],[.86,36,13.5,0xb9502f]])M.at(R*sin(a),0,R*cos(a),0,()=>{M.lathe(0,0,0,[[2.1,-.6],[1.9,h],[2.3,h+.4],[2.3,h+1]],0xe6cda6,grain.pierre,11);M.lathe(0,h+.9,0,[[2.5,-.1],[1.8,.9],[.8,3.4],[.05,6]],c,grain.tuile,11);M.sheet([[0,h+8,0,0],[1.7,h+7.7,0,.09],[0,h+7.3,0,0]],0xf0b445,9)})
  M.at(0,0,88,0,()=>{M.box(0,9,0,3.2,19.6,3.2,0xeed6ae,grain.dalle);M.box(0,18.6,0,3.8,.4,3.8,0xfaebcc,grain.dalle);M.lathe(0,18.8,0,[[2.3,-.1],[1.4,1.4],[.7,3.6],[.05,7.4]],0x4a6d94,grain.tuile,8);M.cyl(0,13,-1.65,1.1,1.1,.1,0xfff3d6,0,18,{rx:PI/2,glow:.4})})
  L.faubourg=maille(M,{material:matierePays(.0026)})})
 coulisses.file.push(()=>{const mer=new T.Mesh(new T.PlaneGeometry(430,680).rotateX(-PI/2).translate(252,0,10),waterMaterial());mer.position.y=seaLevel;pays.add(mer);L.mer=mer})
 L.dehors=dehors
 listeners.push(name=>{if(name!=='draw')return
  const v=outside&&!roomNow;for(const m of dehors)m.visible=v;for(const o of [L.faubourg,L.mer])if(o)o.visible=!roam.active
  if(v&&L.voiles)for(const o of L.voiles){const u=o.userData;o.position.set(u.x+3*sin(t*.03+u.i),seaLevel+.12*sin(t*.8+u.i*2),u.z+((t*(u.i?.5:-.4)+60)%120-60));o.rotation.set(.03*sin(t*.7),u.i?PI:0,.05*sin(t*.9+u.i))}})
}
if(!R.software)listeners.push(name=>{if(name==='draw'&&outside&&!roomNow&&here.z>47&&abs(here.x)<22)for(const l of [lande.dehors,lande.proches,lande.caches])for(const m of l||[])m.visible=false})
//@@ tribunes.js
'use strict'
const tribunes={
 pas:tau/40,vue:new Float32Array(48).fill(1),secteurs:[],torches:[],fontaines:[],clameurs:{},
 joie:[0,0],chut:0,chutBut:0,ola:{force:0,angle:0,sens:1,reste:0,prete:0},assis:1,but:V(0,0,0),serie:0,serieAt:-9
}
{
 const PAS=tribunes.pas,pale=0xf3dcb4,miel=0xdcb585,miel2=0xc99c6b,sombre=0x4a342c,chene=0x7d5232,chene2=0x9c6b41,azurT=0x2257ad,gueules=0xb3282b,or=0xf0b445
 const g=grain,portail=i=>i%10===2,loge=i=>i>=16&&i<=18,escalier=i=>(i%10===9||i%10===5)&&!loge(i),velum=i=>[4,5,9,0].includes(i%10),camp=i=>floor(((i+38)%40)/10)%2?1:-1
 const garde=(M,n0)=>(M.fixe??=[]).push([n0,M.n])
 const estPassage=i=>i===gateIndex,rang=k=>21.3+.93*k,haut=k=>2.52+.62*k
 const ruban=(M,h0,h1,n,P,c,layer)=>{M.color(c);let run=0;const L0=P.reduce((q,p,k)=>k?q+hypot(p[0]-P[k-1][0],p[1]-P[k-1][1]):0,0),fini=(layer===g.pierre||layer===g.dalle)&&(P.length===2||L0<1.4);if(fini){M.mesure(0,L0/2);run=-L0/2}
  for(let q=0;q<P.length-1;q++){const [r0,y0,k0=1]=P[q],[r1,y1,k1=1]=P[q+1],dr=r1-r0,dy=y1-y0,L=hypot(dr,dy)||1,first=M.n
   for(let i=0;i<=n;i++){const h=h0+(h1-h0)*i/n,s=sin(h),k=cos(h);for(const [r,y,e,v] of [[r0,y0,k0,run],[r1,y1,k1,run+L]])M.vert(r*s,y,r*k,-dy/L*s,dr/L,-dy/L*k,h*21,v,layer,0,0,e)}
   for(let i=0;i<n;i++){const a=first+i*2;M.tri(a,a+1,a+2);M.tri(a+1,a+3,a+2)}run+=L}M.demi=0}
 const arcade=(M,h0,h1,r,y0,fleche,y1,c,e=.32)=>{M.color(c);const n=6,Y=u=>y0+fleche*sqrt(max(0,1-(2*u-1)**2));
  {const f=M.n;for(let i=0;i<=n;i++){const u=i/n,h=mix(h0,h1,u),s=sin(h),k=cos(h);M.vert(r*s,Y(u),r*k,-s,0,-k,h*21,Y(u),g.dalle,0,0,.92);M.vert(r*s,y1,r*k,-s,0,-k,h*21,y1,g.dalle)}for(let i=0;i<n;i++){const a=f+i*2;M.tri(a,a+1,a+2);M.tri(a+1,a+3,a+2)}}
  {const f=M.n;for(let i=0;i<=n;i++){const u=i/n,h=mix(h0,h1,u),s=sin(h),k=cos(h);for(const R of [r+e,r])M.vert(R*s,Y(u),R*k,(u-.5)*cos(h),-1,-(u-.5)*sin(h),h*21,R,g.dalle,0,0,.62)}for(let i=0;i<n;i++){const a=f+i*2;M.tri(a,a+1,a+2);M.tri(a+1,a+3,a+2)}}}
 const astre=(M,s,c=or,o=.02)=>{const q=s*.3,b=-s*.16;M.sheet([...Array(8)].map((_,i)=>{const a=-PI/2+PI*i/7;return [q*sin(a),b+q*cos(a),-.02,o]}),c,0);for(let i=-2;i<=2;i++){const a=i*.62,p=(r,x)=>[r*sin(a)+x*cos(a),b+r*cos(a)-x*sin(a),-.02,o];M.sheet([p(s*.38,-s*.05),p(s*.38,s*.05),p(s*.6,s*.09),p(s*.6,-s*.09)],c,0)}}
 const soleil=(M,x,y,z,s,c=or)=>M.at(x,y,z,0,()=>astre(M,s,c,0))
 const torche=(M,h,r,y)=>{M.at(0,0,0,h,()=>{M.box(0,y-.28,r+.1,.12,.5,.1,iron);M.box(0,y-.16,r-.05,.06,.07,.34,iron);M.lathe(0,y,r-.2,[[.05,-.2],[.09,-.06],[.17,.08],[.19,.13]],iron,0,8);M.disc(0,y+.1,r-.2,.17,0xff9a3c,0,8,1,{glow:-1.1})});tribunes.torches.push([(r-.2)*sin(h),y+.16,(r-.2)*cos(h)])}
 const vasque=(M,h,r,y)=>{const x=r*sin(h),z=r*cos(h);M.lathe(x,y,z,[[.26,0],[.26,.1],[.13,.2],[.1,.5],[.16,.6],[.4,.74],[.46,.92],[.42,.93],[.34,.82]],0xb9803a,0,14);M.lathe(x,y+.86,z,[[.47,-.03],[.5,.03],[.47,.09]],or,0,14);M.disc(x,y+.88,z,.38,0xff8a2c,0,12,1,{glow:-1.1});tribunes.torches.push([x,y+.92,z,1.9])}
 const drap=(M,x,y,z,w,l,c)=>M.at(x,y,z,0,()=>{craft.banner(M,0,0,w,l,c,m=>astre(m,w*.78,or),.012);for(const f of [-1,1])M.sheet([[f*w*.5-f*.05+.025,-l,-.012,.012],[f*w*.5-f*.05-.025,-l,-.012,.012],[f*w*.5-f*.05-.025,0,-.012,0],[f*w*.5-f*.05+.025,0,-.012,0]],or,0,{single:true})})
 function travee(M,i){
  const h=i*PAS,a0=h-PAS/2,a1=h+PAS/2,q=i%10,porte=portail(i),couleur=camp(i)<0?azurT:gueules,r=dice(i*13+5)
  if(!porte){
   ruban(M,a0,a1,2,[[20.5,0,.5],[20.5,.36,.86],[20.7,.46]],miel2,g.dalle)
   ruban(M,a0,a1,2,[[20.72,.44,.66],[20.72,2.16,.96]],loge(i)?0xe6c79a:miel,g.pierre)
   ruban(M,a0,a1,2,[[20.72,2.14,.7],[20.56,2.24,.86],[20.52,2.44],[20.62,2.52],[21.3,2.52,.9]],pale,g.dalle)
   if(!portail(i-1))M.at(0,0,0,a0,()=>{M.box(0,1.3,20.63,.4,1.8,.24,pale,g.dalle,{skip:'btu',fade:.72});M.box(0,.5,20.55,.56,.24,.36,miel2,g.dalle,{skip:'bu',fade:.6});M.box(0,2.1,20.56,.54,.16,.36,pale,g.dalle,{skip:'bu'})})
  }
  M.at(0,0,0,h,()=>{
   if(porte)portique(M,i,couleur)
   else if(i===14||i===26)fontaine(M,h)
   else if(q===1||q===3)drap(M,0,2.12,20.66,1.15,1.3,couleur)
   else if(!loge(i)&&i%2===0){
    const w=.62,t=1.28;M.sheet([[w,.46,20.7],[-w,.46,20.7],...[...Array(7)].map((_,k)=>{const v=-PI/2+PI*k/6;return [w*sin(v),t+w*.86*cos(v),20.7]})],0x33231f,0,{single:true})
    M.at(0,t,0,0,()=>arc8(M,w-.01,.23,20.58,20.7,20.73,{n:7,haut:.86,tons:[miel2,pale],couche:g.dalle,clef:.03,avance:.03,jeu:0,joues:false,lisse:false}));for(const f of [-1,1])M.box(f*(w+.11),.88,20.66,.24,.84,.14,pale,g.dalle,{skip:'bu',fade:.7})
    for(let k=-2;k<=2;k++){const x=k*.22;M.box(x,(.46+t+w*.86*sqrt(1-(x/w)**2))/2,20.64,.045,t+w*.86*sqrt(1-(x/w)**2)-.46,.045,iron,0,{skip:'btu'})}for(const y of [.82,1.3])M.box(0,y,20.63,w*2,.05,.04,iron,0,{skip:'b'})
   }else if(!loge(i)){
    for(const f of [-1,1]){M.box(0,1.3,20.64,.05,1.9,.05,chene2,g.bois,{rz:f*.62,skip:'b'});M.lathe(f*-.6,2.0,20.62,[[.05,0],[.045,.06],[0,.22]],0xb9c6d6,0,5,{rz:f*.62})}
    M.lathe(0,1.28,20.62,[[.54,-.04],[.5,.02],[.26,.09],[0,.12]],couleur,0,14,{rx:-PI/2});M.lathe(0,1.28,20.6,[[.55,0],[.52,.06],[.47,.05]],or,0,14,{rx:-PI/2});soleil(M,0,1.27,20.47,.62)
   }
  })
  if(q===1||q===3)torche(M,h+(q===1?.268:-.268)*PAS,20.72,1.86);if(i===15||i===19)vasque(M,h+(i===15?.44:-.44)*PAS,20.94,2.52)
  if(porte)return
  if(loge(i)){if(i===17)estrade(M,h);return}
  const pr=[];for(let k=0;k<4;k++)pr.push([rang(k),haut(k),k?.6:.8],[rang(k)+.93,haut(k),.36],[rang(k)+.93,haut(k)+.62,.74]);const deg=[pr[0]];for(let k=0;k<4;k++)deg.push(pr[k*3+1],pr[k*3+2]);ruban(M,a0,a1,2,deg,miel2,g.pierre)
  const allee=escalier(i)?.5/23:0;for(let k=0;k<4;k++)for(const [x0,x1] of allee?[[a0,h-allee],[h+allee,a1]]:[[a0,a1]])ruban(M,x0,x1,allee?1:2,[[rang(k)+.56,haut(k)+.2,.42],[rang(k)+.56,haut(k)+.34,.86],[rang(k)+.95,haut(k)+.35,.6]],k%2?chene2:0xb07a48,g.bois)
  if(allee)M.at(0,0,0,h,()=>{for(let k=0;k<4;k++){M.box(0,haut(k)+.155,rang(k)+.7,1.0,.31,.47,pale,g.dalle,{skip:'bu',fade:.8});for(const f of [-1,1])M.box(f*.56,haut(k)+.3,rang(k)+.5,.1,.62,.9,miel,g.dalle,{skip:'bu'})}
   M.sheet([[.55,5,25.3],[-.55,5,25.3],[-.55,6.5,25.3],[0,6.95,25.3],[.55,6.5,25.3]],0x3a2822,0,{single:true})})
  if(velum(i))toile(M,i,h,couleur)
  const n0=M.n
  ruban(M,a0,a1,2,[[25.02,5,.9],[25.22,5.02],[25.22,5.3],[25.7,5.32]],pale,g.dalle)
  for(const [x0,x1] of [[a0,h],[h,a1]]){
   M.lathe(25.42*sin(x0),5.3,25.42*cos(x0),[[.2,0],[.13,.12],[.125,1.3],[.22,1.5]],0xf0d6ab,g.pierre,5,{fade:.8})
   arcade(M,x0,x1,25.24,6.8,.46,7.42,pale,.36)
   M.at(0,0,0,mix(x0,x1,.5),()=>M.box(0,7.86,25.4,.86,.42,.34,miel,g.pierre,{skip:'u'}))
  }
  ruban(M,a0,a1,2,[[25.24,7.4,.74],[25.1,7.48],[25.08,7.62],[25.62,7.66]],pale,g.dalle)
  if(q===7)tour(M,h,couleur)
  if(i%2||q===6)M.at(0,0,0,0,()=>{const x=25.44*sin(a0),z=25.44*cos(a0),y=10.9+.5*r(),v=hypot(ciel.vent.x,ciel.vent.z),dx=ciel.vent.x/v,dz=ciel.vent.z/v,c=i%4===1?or:couleur;M.lathe(x,7.6,z,[[.07,0],[.045,y-7.6]],chene,g.bois,6);M.ball(x,y+.07,z,.1,.12,.1,or,0,5);for(let k=0;k<5;k++){const p=(u,e)=>[x+dx*2.5*u,y-.08-.2*u*u-(e?.62*(1-u*.72):0),z+dz*2.5*u,.02+.2*u*u];M.sheet([p(k/5,0),p((k+1)/5,0),p((k+1)/5,1),p(k/5,1)],c,g.toile)}})
  garde(M,n0)
 }
 function toile(M,i,h,c){
  M.at(0,0,0,h,()=>{const n=6;for(let k=0;k<n;k++){const e=k%2?0xf7ead0:c,X=(u,r)=>r*Math.tan((u/n-.5)*PAS*.985),pt=(u,v)=>{const r=mix(25.05,21.35,v);return [X(u,r),7.5-1.16*v-.2*sin(PI*v),r,.03*sin(PI*v)]}
    for(let j=0;j<2;j++)M.sheet([pt(k+1,j/2),pt(k,j/2),pt(k,(j+1)/2),pt(k+1,(j+1)/2)],e,g.toile);const a=pt(k,1),b=pt(k+1,1),m=(a[0]+b[0])/2;M.sheet([[b[0],b[1],b[2],0],[a[0],a[1],a[2],0],[a[0],a[1]-.26,a[2],.03],[m,a[1]-.44,a[2],.045],[b[0],b[1]-.26,b[2],.03]],e,g.toile)}
   M.box(0,6.36,21.36,3.36,.07,.07,or,0);for(const f of [-1,1]){M.lathe(f*1.5,2.52,21.36,[[.09,0],[.06,.1],[.05,3.9]],chene,g.bois,5);M.ball(f*1.5,6.5,21.36,.09,.11,.09,or,0,4);M.box(f*1.5,6.9,23.2,.03,.03,3.9,0xcaa56a,0,{rx:.3})}})
 }
 function tour(M,h,c){M.at(27.4*sin(h),0,27.4*cos(h),h,()=>{
  M.lathe(0,0,0,[[2.0,0],[1.9,5],[1.85,9.3],[2.2,9.75],[2.22,10.5]],0xe3c596,g.pierre,14);for(let k=0;k<9;k++){const a=k*tau/9;M.box(2.1*sin(a),10.75,2.1*cos(a),.7,.55,.32,pale,g.pierre,{ry:a})}
  M.lathe(0,10.3,0,[[2.02,-.1],[1.62,.6],[.86,2.3],[.05,4.5]],c===azurT?0x3f6fa6:0xb24a30,g.tuile,14);M.lathe(0,14.7,0,[[.05,0],[.13,.16],[.04,.5]],or,0,6)
  for(const a of [-.6,0,.6])M.at(1.86*sin(a),8.1,-1.86*cos(a),-a,()=>craft.window(M,0,0,.42,1.1,()=>.5,{arch:true,stone:true,cols:1,rows:3,sill:false,frame:chene}))
  M.at(0,7,-1.97,0,()=>craft.banner(M,0,0,1.05,1.2,c,m=>astre(m,.8,or)))})}
 function portique(M,i,c){
  const passage=estPassage(i),R=1.36,t=2.72
  for(const f of [-1,1]){
   M.box(f*1.78,2.35,20.62,.72,4.7,.9,miel,g.pierre,{skip:'u',fade:.72});M.box(f*1.78,.3,20.56,.9,.6,1.06,miel2,g.dalle,{skip:'u',fade:.6});M.box(f*1.78,4.32,20.56,.88,.22,1.04,pale,g.dalle)
   M.lathe(f*1.78,.6,20.12,[[.24,0],[.24,.1],[.17,.18],[.15,2.9],[.23,3.06],[.25,3.2],[0,3.22]],pale,g.pierre,9,{fade:.8})
   M.sheet([[f*1.62,2.4,20.8],[f*1.98,2.4,25.2],[f*1.98,5.3,25.2],[f*1.62,5.3,20.8]],miel,g.pierre)
   M.box(f*R+f*.03,t/2,21.0,.1,t,1.5,miel2,g.pierre,{skip:'bu',fade:.7})
  }
  M.at(0,t,0,0,()=>arc8(M,R-.02,.48,19.99,21.75,20.34,{n:11,tons:[miel2,pale],couche:g.dalle,clef:.12,avance:.10,jeu:.012,lisse:false}))
  for(const f of [-1,1]){const P=[];for(let k=0;k<=6;k++){const v=PI/2*k/6;P.push([f*(R+.3)*cos(v),t+(R+.3)*sin(v),20.34])}const Q=[[f*2.1,4.9,20.34],[0,4.9,20.34],...P.reverse(),[f*2.1,t,20.34]];M.sheet(f>0?[Q[0],...Q.slice(1).reverse()]:Q,miel,g.pierre)}
  M.box(0,4.98,20.5,4.3,.24,1.2,pale,g.dalle);M.box(0,5.13,22.95,3.9,.1,4.5,miel2,g.dalle,{skip:'u'});for(let k=-3;k<=3;k++)M.lathe(k*.58,5.1,20.12,[[.07,0],[.1,.16],[.05,.36],[.08,.5]],pale,0,5);M.box(0,5.66,20.12,4.2,.12,.24,pale,g.dalle)
  M.sheet([[.98,5.72,20.04],[-.98,5.72,20.04],[-.72,6.42,20.04],[0,6.82,20.04],[.72,6.42,20.04]],c,0);M.lathe(0,6.18,20.0,[[.46,-.03],[.42,.03],[0,.05]],or,0,16,{rx:-PI/2});soleil(M,0,6.14,19.93,.62,0xfff0c4)
  {const n0=M.n;M.sheet([[1.98,5.2,25.2],[-1.98,5.2,25.2],[-1.98,7.5,25.2],[1.98,7.5,25.2]],miel,g.pierre);M.box(0,7.6,25.2,4.1,.2,.5,pale,g.dalle);garde(M,n0)}
  if(!passage){M.sheet([[R,0,20.86],[-R,0,20.86],...[...Array(9)].map((_,k)=>{const v=-PI/2+PI*k/8;return [R*sin(v),t+R*cos(v),20.86]})],0x2a1c18,0,{single:true});for(const f of [-1,1])vantail(M,f)}
 }
 function vantail(M,f,dos=false){
  const R=1.3,t=2.7;if(dos)M.sheet([[f*.01,0,20.787],[f*1.352,0,20.787],...[...Array(7)].map((_,k)=>{const v=PI/2*(1-k/6);return [f*max(.01,(R+.052)*sin(v)),t+(R+.052)*cos(v),20.787]})],0x4f3220,g.planche)
  const Q=R+.045,H=x=>t+sqrt(max(0,Q*Q-x*x)),n=6,e=Q/n;for(let k=0;k<n;k++){const a=max(.006,k*e+.006),b=(k+1)*e-.006,c=k%2?0x7a4a2c:0x8a5734,F=(P,w,o)=>craft.face(M,P,w,c,g.bois,o);F([[f*a,0,20.69],[f*b,0,20.69],[f*b,H(b),20.69],[f*a,H(a),20.69]],[0,0,-1],[.72,.72,1,1]);for(const [x,s] of [[a,-f],[b,f]])F([[f*x,0,20.69],[f*x,0,20.785],[f*x,H(x),20.785],[f*x,H(x),20.69]],[s,0,0],[.5,.4,.55,.7]);if(dos)F([[f*a,H(a),20.69],[f*b,H(b),20.69],[f*b,H(b),20.785],[f*a,H(a),20.785]],[0,1,0])}
  for(const y of [.55,1.75,2.75]){M.box(f*.64,y,20.66,1.2,.13,.05,iron,0);M.lathe(f*.12,y,20.65,[[.11,-.03],[.13,0],[.11,.03]],iron,0,8,{rx:PI/2});for(const x of [.3,.62,.94,1.16])M.lathe(f*x,y,20.635,[[.046,0],[0,.045]],or,0,5,{rx:-PI/2})}
  M.lathe(f*.24,1.36,20.6,[[.1,-.02],[.13,0],[.1,.02]],or,0,12,{rx:PI/2});M.ball(f*.24,1.48,20.6,.06,.07,.05,or,0,7)
 }
 function fontaine(M,h){
  M.sheet([[.8,.4,20.6],[-.8,.4,20.6],...[...Array(9)].map((_,k)=>{const v=-PI/2+PI*k/8;return [.8*sin(v),1.36+.8*cos(v),20.6]})],0xd9bb8c,g.dalle,{single:true});M.at(0,1.36,0,0,()=>arc8(M,.79,.28,20.43,20.61,20.72,{n:11,tons:[miel2,pale],couche:g.dalle,clef:.06,avance:.08,lisse:false}));for(const f of [-1,1])M.box(f*.92,.7,20.54,.26,1.3,.2,pale,g.dalle,{skip:'b',fade:.7})
  M.ball(0,1.52,20.55,.36,.36,.2,0xd9b07a,g.pierre,12,{bump:.1});M.ball(0,1.44,20.4,.2,.17,.2,0xe6c594,g.pierre,10);M.ball(0,1.55,20.36,.09,.07,.07,0xb98a5a,0,7);for(const f of [-1,1]){M.ball(f*.13,1.62,20.38,.045,.05,.03,0x3a2822,0,6);M.ball(f*.27,1.78,20.52,.1,.12,.07,0xd9b07a,g.pierre,7)}M.ball(0,1.34,20.34,.09,.05,.06,0x3a2822,0,7)
  M.lathe(0,0,20.5,[[.98,0],[1.02,.1],[.92,.18],[.96,.5],[1.06,.6],[1.0,.66],[.88,.6],[.86,.4]],pale,g.dalle,16,{arc:PI,from:-PI/2,sz:.72,fade:.6});{M.color(0x5fa9bd);const f=M.n;M.vert(0,.55,20.5,0,1,0,0,0,0);for(let i=0;i<=12;i++){const v=-PI/2+PI*i/12;M.vert(.9*sin(v),.55,20.5-.65*cos(v),0,1,0,0,0,0,0,0,.8)}for(let i=0;i<12;i++)M.tri(f,f+i+2,f+i+1)}
  tribunes.fontaines.push(h)
 }
 function estrade(M,h){
  const a0=h-PAS*1.5,a1=h+PAS*1.5,V1=0xa3202a,V2=0x7c1520
  ruban(M,a0,a1,6,[[21.3,2.52,.8],[21.3,2.86],[25.02,2.88,.8]],0xb7895c,g.planche);{const n0=M.n;ruban(M,a0,a1,6,[[25.02,2.88,.8],[25.2,2.9],[25.2,7.0,.62]],0xb7895c,g.planche);garde(M,n0)}
  for(const s of [a0,a1]){M.at(0,0,0,s,()=>M.sheet([[0,2.5,21.0],[0,2.5,25.2],[0,7.2,25.2],[0,4.6,21.6],[0,3.6,21.0]],miel,g.pierre))}
  ruban(M,a0,a1,6,[[20.9,3.36,.7],[20.8,3.42],[20.8,3.56],[21.08,3.58]],or,0)
  for(let k=0;k<=24;k++){const a=mix(a0,a1,k/24);M.lathe(20.94*sin(a),2.52,20.94*cos(a),[[.08,0],[.11,.2],[.05,.55],[.09,.86]],pale,0,5)}
  for(const [k,w,c] of [[-1,2.1,azurT],[0,2.5,gueules],[1,2.1,azurT]])M.at(0,0,0,h+k*PAS,()=>{M.at(0,3.5,20.36,0,()=>{craft.banner(M,0,0,w,1.6,c,m=>astre(m,1.35,or),.02);for(const f of [-1,1])M.sheet([[f*w*.5+.04,-1.6,-.02,.02],[f*w*.5-.04,-1.6,-.02,.02],[f*w*.5-.04,0,-.02],[f*w*.5+.04,0,-.02]],or,0)})})
  const pied=[a0+.02,h-PAS*.5,h+PAS*.5,a1-.02];for(const a of pied){const x=21.25*sin(a),z=21.25*cos(a);M.lathe(x,2.86,z,[[.24,0],[.24,.14],[.13,.24]],or,0,10);for(let k=0;k<9;k++)M.lathe(x+.03*sin(k*1.4),3.24+k*.4,z+.03*cos(k*1.4),[[.06,-.21],[.13,0],[.06,.21]],k%2?0xf6e2b8:or,0,8);M.lathe(x,6.74,z,[[.13,0],[.24,.16],[.26,.3]],or,0,10);M.ball(x,7.5,z,.13,.17,.13,or,0,8)}
  const n=15;for(let k=0;k<n;k++){const u=k/n,v=(k+1)/n,c=k%2?V1:V2,p=(u,r,y,s=0)=>{const a=mix(a0,a1,u);return [r*sin(a),y,r*cos(a),s]},faite=u=>8.7-.9*abs(2*u-1)
   M.sheet([p(v,21.1,7.0),p(u,21.1,7.0),p(u,23.2,faite(u)),p(v,23.2,faite(v))],c,g.toile);M.sheet([p(v,23.2,faite(v)),p(u,23.2,faite(u)),p(u,25.3,7.2),p(v,25.3,7.2)],c,g.toile)
   M.sheet([p(v,21.08,7.05),p(u,21.08,7.05),p(u,21.08,6.62,.02),p((u+v)/2,21.08,6.38,.04),p(v,21.08,6.62,.02)],k%2?or:V1,g.toile)}
  ruban(M,a0,a1,9,[[21.06,6.98],[21.0,7.06],[21.06,7.14]],or,0)
  for(const [a,f] of [[a0+.03,1],[a1-.03,-1]])for(let k=0;k<4;k++){const w=.62-.12*k,p=(e,y,s)=>{const b=a+f*e/21;return [21.35*sin(b),y,21.35*cos(b),s]};M.sheet([p(.1+k*.02,6.9,0),p(w+.3,6.9,0),p(.34,4.6,.02),p(.1,4.6,.02)],k%2?V1:V2,g.toile)}
  M.at(0,0,0,h,()=>{M.lathe(0,7.24,20.94,[[.62,-.04],[.58,.05],[0,.07]],or,0,18,{rx:-PI/2});M.lathe(0,7.24,20.9,[[.5,0],[0,.03]],0x8d2430,0,18,{rx:-PI/2});soleil(M,0,7.24,20.84,.78);M.box(0,3.0,24.1,5.2,.26,1.6,0x8d2430,g.toile,{skip:'u'})
   for(const f of [-1,1])M.at(f*.92,3.12,24.25,0,()=>{M.box(0,.3,0,1.0,.14,.8,0x8d2430,0);M.box(0,.95,.36,1.0,1.9,.12,or,0);M.box(0,.95,.29,.8,1.5,.06,0x8d2430,0);M.lathe(0,1.9,.36,[[.42,0],[.3,.2],[0,.34]],or,0,8,{sz:.2});for(const e of [-1,1]){M.box(e*.46,.58,0,.1,.12,.8,or,0);M.box(e*.44,.26,-.34,.1,.52,.1,or,0)}})})
 }
 tribunes.outils={ruban,arcade,torche,vasque,vantail,drap,portail,loge,escalier,velum,camp,rang,haut,estPassage,couleurs:{pale,miel,miel2,chene,chene2,azurT,gueules,or}}
 tribunes.travee=travee
}

{
 const S=tribunes,{outils:{portail,loge,velum}}=S,PAS=S.pas
 const effacer=`if(vVue<.999&&fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))>vVue)discard;`
 const vue={uVue:{value:S.vue},uBreche:S.breche={value:-1}}
 S.matiere=(voile=false)=>{
  const m=cityMaterial(),base=m.onBeforeCompile;m.customProgramCacheKey=()=>'tribunes'+(voile?1:0)
  m.onBeforeCompile=s=>{base?.(s);Object.assign(s.uniforms,ciel.commun,vue)
   s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nattribute float sect;uniform float uVue[48],uBreche;varying float vVue;varying vec3 vLieu;').replace('#include <project_vertex>','if(abs(sect-uBreche)<.5&&position.y<2.6){float r9=length(position.xz);if(r9<21.32)transformed.xz*=21.32/r9;}\n#include <project_vertex>\nvLieu=(modelMatrix*vec4(transformed,1.)).xyz;vVue=uVue[int(sect+.5)];if(vVue<.004)gl_Position=vec4(2.,2.,2.,1.);')
   s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying float vVue;varying vec3 vLieu;'+ciel.glsl).replace('#include <clipping_planes_fragment>',voile?effacer:'').replace('#include <opaque_fragment>','outgoingLight*=nuage(vLieu.xz);\n#include <opaque_fragment>')}
  return m
 }
 if(!R.software){
  const N=20,mur=[S.matiere(false),S.matiere(true)]
  for(let k=0;k<N;k++)coulisses.file.push(()=>{
   const M=new Mason(),A=[],s={k,ids:[k*2,k*2+1],fin:2};for(const i of s.ids){const n=M.n;S.travee(M,i);A.push([n,M.n,i])}
   const g=M.geometry(),E=new Float32Array(M.n);for(const [n0,n1,i] of A)E.fill(i,n0,n1);for(const [n0,n1] of M.fixe||[])E.fill(40,n0,n1);g.setAttribute('sect',new T.BufferAttribute(E,1));s.mur=new T.Mesh(g,mur[0]);s.mur.receiveShadow=true;land.add(s.mur);s.murs=mur;S.secteurs.push(s)
  })
  coulisses.file.push(()=>{const h=gateIndex*PAS,hung=group(land,21.04*sin(h),0,21.04*cos(h));hung.rotation.y=h;for(const f of [-1,1]){const pivot=group(hung,1.34*f,0,-.3),skin=group(pivot,-1.34*f,0,.3),M=new Mason();M.at(0,0,-21.04,0,()=>S.outils.vantail(M,f,true));const m=M.build(skin,{cast:false});m.material=stoneWork;gateLeaves.push({f,pivot,skin})}})
  coulisses.file.push(()=>{const M=new Mason();for(let i=0;i<40;i++){const h=i*PAS;M.at(0,0,0,h,()=>{const p=portail(i);M.box(0,3.7,25.4,4.1,7.5,.5,0,0,{skip:'btulr'});if(i%2)M.box(0,8,25.4,1,.6,.5,0,0,{skip:'btulr'});if(velum(i))M.box(0,6.9,23.2,3.5,.08,3.9,0,0,{rx:-.3,skip:'fbulr'});if(p)M.box(0,2.6,21,4.2,5.4,1,0,0);if(i%10===7)M.lathe(0,0,27.4,[[2,0],[2,10.6],[.05,14.8]],0,0,8);if(loge(i))M.box(0,7.6,23.2,3.8,1.6,4.2,0,0)})}
   const m=new T.Mesh(M.geometry(),new T.MeshBasicMaterial({colorWrite:false,depthWrite:false,side:T.DoubleSide}));m.castShadow=true;m.renderOrder=-30;land.add(m);S.ombre=m})
 }
 S.lancerOla=()=>{if(t<S.ola.prete)return false;Object.assign(S.ola,{force:1,angle:roar.from,sens:Math.random()<.5?-1:1,reste:3.6,prete:t+14});signal('ola');return true}
 S.beau=(p,force=1)=>{const k=p===a?0:1;S.joie[k]=min(1.5,S.joie[k]+force);S.joie[1-k]*=.4}
 listeners.push((name,e)=>{
  if(name==='round'){S.joie[0]=S.joie[1]=0;S.chut=S.chutBut=0;S.ola.force=0;S.ola.prete=t+5;S.serie=0;return}
  if(name==='hit'){const p=e.q;S.beau(p,.28+.03*e.points);S.chutBut=0;if(t-S.serieAt<2.6&&S.serieDe===p)S.serie++;else S.serie=1;S.serieAt=t;S.serieDe=p;if(S.serie===4||e.kind==='barrel'||e.kind==='slam')S.lancerOla()}
  else if(name==='parry'){S.beau(e.p,.9);S.lancerOla()}
  else if(name==='drop'&&e.loss>0){S.beau(other(e.p),1.1);S.lancerOla()}
  else if(name==='break')S.beau(other(e.p),.6)
  else if(name==='stall')S.beau(a,.4)
  else if(name==='end'){S.joie[0]=e.win?1.5:.2;S.joie[1]=e.win?.1:1.4;roar.value=max(roar.value,1.6);roar.at=t}
  else if(name==='tick'){
   const d=e.d,charge=fighters.some(p=>p.k==='rush'&&p.u<rushStart),vol=fighters.some(p=>p.air&&p.k==='plonge'),mortel=bot&&min(a.hp,b.hp)<=16&&fighters.some(p=>p.k==='hit'&&p.u<.39)
   S.chutBut=charge||vol||mortel?1:0;S.chut=mix(S.chut,S.chutBut,min(1,d*(S.chutBut?9:5)));for(const k of [0,1])S.joie[k]=max(0,S.joie[k]-d*.62)
   if(S.ola.reste>0){S.ola.reste-=d;S.ola.angle+=S.ola.sens*d*3.5;S.ola.force=clamp(S.ola.reste*1.4)}else S.ola.force=0
  }
 })
 S.effacer=(d=.12)=>{if(typeof cohue==='object')camera.getWorldDirection(cohue.axe);for(const s of S.secteurs){
  let total=0,flou=false;for(const i of s.ids){const q=(i>15&&i<19&&!outside?walls[16].visible&&walls[17].visible&&walls[18].visible:walls[i].visible)||outside&&!roomNow&&here.z<48&&abs(here.x)<9&&abs(angleDiff(walls[i].rotation.y,gateAngle+PI))<.5?1:0,v=S.vue[i]=abs(q-S.vue[i])<.03?q:mix(S.vue[i],q,d);total+=v;if(v>.004&&v<.996)flou=true}
  s.mur.visible=total>.01||!roam.active;S.ombre&&(S.ombre.visible=!outside);s.mur.material=s.murs[flou?1:0]
  if(s.gens){s.fin=cohue.finesse(s.centre,s.fin);s.gens.forEach((m,k)=>{m.visible=total>.01&&cohue.actif&&k===min(s.fin,s.gens.length-1);m.material=s.peuple[flou?1:0]})}}}
}
//@@ public.js
'use strict'
const cohue={N:1024,seuils:[7.2,10.6],types:[],moules:[],gens:[],plans:[],saut:{t:-9,f:0,h:0,k:0},peine:[0,0],deuil:[0,0],fanfare:0,sonne:0,fini:false,vainqueur:-1,actif:true}
{
 const C=cohue,S=tribunes,{outils:{portail,loge,escalier,velum,camp,rang,haut,couleurs:{azurT,gueules,or}}}=S,PAS=S.pas
 const cases={yeux:[0,0,2,1],bouche:[0,4,2,1],torse:[0,8,2,2],manche:[0,12,2,1],giron:[0,13,2,1],cheveux:[0,14,2,2],paille:[2,14,2,2],feutre:[4,14,2,2],maille:[6,14,2,2],fanion:[8,14,2,2],osier:[10,14,2,2],uni:[12.5,14.5,1,1],plume:[14,14,2,2]}
 const place=([x,y,w,h],u,v)=>[(x+w*clamp(u,.03,.97))/16,(y+h*(1-clamp(v,.03,.97)))/16]
 function* habits(){
  const N=C.N,H=N/2,toile=()=>{const c=document.createElement('canvas');c.width=N;c.height=H;return c.getContext('2d',{willReadFrequently:true})},F=toile(),O=toile(),D=toile(),E=toile()
  const dans=(g,[x,y,w,h],i,j,fn)=>{g.save();g.beginPath();g.rect((x+i*w)*64,(y+j*h)*64,w*64,h*64);g.clip();g.translate((x+i*w)*64,(y+j*h)*64);fn(g);g.restore()}
  const rond=(g,x,y,r,c,a)=>{const q=g.createRadialGradient(x,y,0,x,y,r);q.addColorStop(0,`rgba(${c},${a})`);q.addColorStop(1,`rgba(${c},0)`);g.fillStyle=q;g.fillRect(x-r,y-r,2*r,2*r)}
  const oeuf=(g,x,y,a,b,c)=>{g.fillStyle=c;g.beginPath();g.ellipse(x,y,a,b,0,0,tau);g.fill()},trait=(g,w,c,...P)=>{g.strokeStyle=c;g.lineWidth=w;g.lineCap=g.lineJoin='round';g.beginPath();g.moveTo(P[0],P[1]);if(P.length===6)g.quadraticCurveTo(P[2],P[3],P[4],P[5]);else for(let i=2;i<P.length;i+=2)g.lineTo(P[i],P[i+1]);g.stroke()}
  const encre='#21130f'
  for(let v=0;v<8;v++)for(let e=0;e<4;e++)dans(F,cases.yeux,v,e,g=>{
   for(const f of [-1,1])rond(g,64+f*40,64,19,'222,82,66',[.34,.36,.24,.48,.46,.56,.42,.18][v]);rond(g,64,62,13,'150,58,38',.34);rond(g,61,54,6,'255,236,214',.5)
   for(const f of [-1,1]){const x=64+f*25.6,y=36,k=e===2?1.2:1,a=(v===5?9.6:v>2&&v<5?9:8.6)*k,b=(v===5?13.4:12)*k*(e===3?.8:1)*(v===7?.84:1)
    if(e===1){g.strokeStyle=encre;g.lineWidth=5;g.lineCap='round';g.beginPath();g.arc(x,y+8,10,PI*1.14,PI*1.86);g.stroke()}
    else{if(e===2)oeuf(g,x,y,a+3.6,b+3.4,'#fff6ea');oeuf(g,x,y,a,b,encre);oeuf(g,x-3,y-4.4,3.5,4.2,'#ffffff');oeuf(g,x+2.6,y+5,1.9,2.2,'rgba(255,255,255,.45)')}
    if((v===3||v===4)&&e!==1){trait(g,3.4,encre,x-f*a*.7,y-b*.82,x+f*a*.4,y-b*1.18,x+f*a*1.5,y-b*.62)}if(v===4)rond(g,x,y-b,12,'150,70,110',.3)
    if(v===7&&e!==1)trait(g,3.4,encre,x-a,y-b*.7,x,y-b*.95,x+a,y-b*.7)
    const s=y-b-[7,7,7,8,8,7,8,5][v]-(e===2?4:0)+(e===1?6:0),q=e===3?-5:v===7?4:[1,2,-1,-1,-1,-1,-2,3][v];trait(g,[5,7.5,5.5,3.2,3,3.6,5,6][v],v===2?'rgba(232,226,216,.96)':'rgba(48,26,16,.86)',x-f*10,s+q,x,s-3,x+f*11,s-q*.4+1)}
   if(v===5)for(let i=0;i<9;i++)oeuf(g,64+(i-4)*7+(i%2)*3,55+(i*5%9),1.3,1.3,'rgba(150,78,44,.5)');if(v===2)for(const f of [-1,1])for(const k of [0,1])trait(g,1.8,'rgba(120,66,44,.5)',64+f*41,34+k*7,64+f*51,30+k*13);if(v===6)for(const f of [-1,1])trait(g,2,'rgba(120,60,40,.45)',64+f*15,52,64+f*26,56,64+f*37,51)})
  yield
  for(let v=0;v<8;v++)for(let e=0;e<4;e++)dans(F,cases.bouche,v,e,g=>{
   const w=[11,14,9.5,10,9,11,12,16][v],l=['#83342c','#83342c','#b3252c','#ad4a44','#8a3a34','#74332c','#74332c','#83282a'][v],y=16;for(const f of [-1,1])rond(g,64+f*40,0,19,'222,82,66',[.34,.36,.24,.48,.46,.56,.42,.18][v]);rond(g,64,-2,13,'150,58,38',.34)
   if(v===6){for(let i=0;i<150;i++){const a=i*2.4,r=sqrt(i/150);oeuf(g,64+46*r*cos(a),24+26*r*sin(a),1.5,1.5,'rgba(46,34,30,.34)')}rond(g,64,26,40,'60,44,38',.22)}if(v===5)for(const f of [-1,1])trait(g,2,'rgba(120,64,44,.5)',64+f*13,2,64+f*20,10,64+f*18,22);rond(g,64,y+15,12,'150,64,44',.2)
   if(e===0){trait(g,v===2||v===3?5.4:4,l,64-w,y-2,64,y+5,64+w,y-2)}
   else if(e===1||e===2&&v===5){g.fillStyle='#5e1518';g.beginPath();g.moveTo(64-w*1.2,y-4);g.quadraticCurveTo(64,y+1,64+w*1.2,y-4);g.quadraticCurveTo(64,y+w*1.75,64-w*1.2,y-4);g.fill();g.save();g.clip();g.fillStyle='#fffaf0';g.fillRect(40,y-6,48,8);oeuf(g,64,y+w*1.05,w*.62,w*.5,'#d2635a');if(v>3&&v<6)g.fillStyle='#5e1518',g.fillRect(63,y-6,5,10);g.restore();if(v===2||v===3)trait(g,2.4,l,64-w*1.2,y-4,64,y+w*1.7,64+w*1.2,y-4)}
   else if(e===2){oeuf(g,64,y+5,w*1.02+2,w*1.12+2,l);oeuf(g,64,y+5,w*.98,w*1.08,'#4a0f13');g.save();g.beginPath();g.ellipse(64,y+5,w*.98,w*1.08,0,0,tau);g.clip();oeuf(g,64,y+w*.98+5,w*.74,w*.6,'#d2635a');g.fillStyle='#fffaf0';g.fillRect(40,y+5-w*1.1,48,w*.46);g.restore()}
   else trait(g,4.2,l,64-w*.9,y+5,64,y-4,64+w*.9,y+5)})
  yield
  O.fillStyle='#808080';O.fillRect(0,0,N,H);for(const g of [D,E]){g.fillStyle='#000';g.fillRect(0,0,N,H)}
  const bas=k=>{const [x,y,w,h]=cases[k];return [x,y-8,w,h]},noir=a=>`rgba(0,0,0,${a})`,clair=a=>`rgba(255,255,255,${a})`,plein='#fff'
  const pli=(g,w,a,...P)=>{for(let k=3;k>0;k--){trait(g,w*k,noir(a/3),...P)}g.save();g.translate(-w*1.5,0);trait(g,w,clair(a*.45),...P);g.restore()}
  const vert=(g,a)=>{const q=g.createLinearGradient(0,0,0,128);q.addColorStop(0,noir(a));q.addColorStop(.2,noir(0));q.addColorStop(1,noir(a*.7));g.fillStyle=q;g.fillRect(0,0,128,128);const p=g.createLinearGradient(0,0,128,0);p.addColorStop(0,noir(.3));p.addColorStop(.22,noir(0));p.addColorStop(.78,noir(0));p.addColorStop(1,noir(.3));g.fillStyle=p;g.fillRect(0,0,128,128)}
  const ceinture=(o,e,c=.55)=>{o.fillStyle=noir(c);o.fillRect(0,88,128,10);o.fillStyle=clair(.16);o.fillRect(0,88,128,2);if(e){e.fillStyle=plein;e.fillRect(57,86,14,14);o.fillStyle=noir(.6);o.fillRect(61,90,6,6)}}
  const soleil=(g,x,y,s)=>{g.beginPath();g.arc(x,y,s*.42,PI,0);g.fill();for(let i=-2;i<=2;i++){g.save();g.translate(x,y);g.rotate(i*.6);g.fillRect(-s*.075,-s*.95,s*.15,s*.4);g.restore()}}
  const col=(e,o,p=22)=>{e.fillStyle=plein;e.beginPath();e.moveTo(28,0);e.lineTo(64,p+6);e.lineTo(100,0);e.fill();o.fillStyle=noir(.2);o.beginPath();o.moveTo(28,6);o.lineTo(64,p+12);o.lineTo(100,6);o.lineTo(100,2);o.lineTo(64,p+6);o.lineTo(28,2);o.fill()}
  const torses=[
   (o,d,e)=>{ceinture(o,e);d.fillStyle=plein;d.beginPath();d.moveTo(52,0);d.lineTo(64,40);d.lineTo(76,0);d.fill();for(let k=0;k<3;k++){trait(e,2.4,plein,56+k*2,10+k*9,72-k*2,16+k*8);trait(e,2.4,plein,72-k*2,10+k*9,56+k*2,16+k*8)}},
   (o,d,e)=>{d.fillStyle=plein;d.fillRect(64,0,64,128);ceinture(o,e);for(let k=0;k<5;k++)oeuf(e,64,12+k*16,3.6,3.6,plein);trait(o,2,noir(.4),64,0,64,128)},
   (o,d,e)=>{d.fillStyle=plein;for(let k=0;k<6;k++)d.fillRect(6+k*21,0,10,128);ceinture(o,e);col(e,o,10)},
   (o,d,e)=>{d.fillStyle=plein;for(let k=0;k<5;k++)d.fillRect(0,14+k*24,128,12);ceinture(o,e)},
   (o,d,e)=>{d.fillStyle=plein;for(let y=0;y<5;y++)for(let x=-1;x<5;x++){const X=x*32+16+(y%2)*16,Y=y*30+4;d.beginPath();d.moveTo(X,Y-15);d.lineTo(X+16,Y);d.lineTo(X,Y+15);d.lineTo(X-16,Y);d.fill()}ceinture(o,e);for(let k=0;k<4;k++)oeuf(e,64,10+k*20,3.4,3.4,plein)},
   (o,d,e)=>{d.fillStyle=plein;d.fillRect(26,0,76,128);trait(e,3,plein,26,0,26,128);trait(e,3,plein,102,0,102,128);e.fillStyle=plein;soleil(e,64,58,38);ceinture(o)},
   (o,d,e)=>{d.fillStyle=plein;d.beginPath();d.moveTo(40,22);d.lineTo(88,22);d.lineTo(98,128);d.lineTo(30,128);d.fill();d.fillRect(40,0,7,24);d.fillRect(81,0,7,24);trait(o,2,noir(.35),40,22,88,22);trait(o,2,noir(.25),40,22,30,128);trait(o,2,noir(.25),88,22,98,128);ceinture(o,null,.3);e.fillStyle=plein;e.fillRect(54,48,20,3)},
   (o,d,e)=>{for(const f of [-1,1])for(const x of [14,30])pli(o,2,.4,64+f*x,8,64+f*(x*.8),50,64+f*x*.72,88);for(let k=0;k<6;k++)oeuf(e,64,10+k*14,3.4,3.4,plein);ceinture(o,e);d.fillStyle=plein;d.fillRect(0,98,128,30);col(d,o,8)},
   (o,d,e)=>{e.fillStyle=plein;e.beginPath();e.ellipse(64,-10,46,42,0,0,tau);e.fill();d.fillStyle=plein;d.beginPath();d.ellipse(64,-12,36,34,0,0,tau);d.fill();for(let k=0;k<7;k++){const a=.35+k*.41;oeuf(d,64+41*cos(a),-10+37*sin(a),2.6,2.6,plein)}ceinture(o,e,.4)},
   (o,d,e)=>{e.fillStyle=plein;e.beginPath();e.moveTo(16,0);e.lineTo(64,58);e.lineTo(112,0);e.lineTo(88,0);e.lineTo(64,28);e.lineTo(40,0);e.fill();e.fillRect(58,40,12,88);for(const [x,y] of [[30,10],[44,24],[58,38],[98,10],[84,24],[70,38],[64,62],[64,82],[64,104]])oeuf(o,x,y,2.6,4,noir(.75));ceinture(o,null,.35)},
   (o,d,e)=>{for(const x of [22,44,82,106])pli(o,2.6,.5,x,10,x+2,60,x-3,128);e.fillStyle=plein;e.fillRect(0,90,128,6);e.fillRect(74,92,5,36);trait(o,1.4,noir(.4),0,93,128,93);trait(d,4,plein,64,20,64,48);trait(d,4,plein,55,30,73,30);trait(o,1.6,noir(.4),44,0,64,22,84,0)},
   (o,d,e)=>{for(let k=-6;k<12;k++){trait(o,2.4,noir(.34),k*16,0,k*16+128,128);trait(o,2.4,noir(.34),k*16+128,0,k*16,128)}ceinture(o,e);col(d,o,6)},
   (o,d,e)=>{d.fillStyle=plein;for(let y=0;y<6;y++)for(let x=0;x<6;x++)if((x+y)%2)d.fillRect(x*22-2,y*22,22,22);ceinture(o,e)},
   (o,d,e)=>{e.fillStyle=plein;e.beginPath();e.moveTo(30,0);e.lineTo(40,26);e.lineTo(88,26);e.lineTo(98,0);e.fill();d.fillStyle=plein;d.beginPath();d.moveTo(44,26);d.lineTo(84,26);d.lineTo(74,92);d.lineTo(54,92);d.fill();for(let k=0;k<5;k++){trait(e,2.2,plein,56,32+k*12,72,38+k*12);trait(e,2.2,plein,72,32+k*12,56,38+k*12)}trait(o,2,noir(.3),40,27,88,27);ceinture(o,null,.28)},
   (o,d,e)=>{d.fillStyle=plein;d.beginPath();d.moveTo(50,10);d.lineTo(78,10);d.lineTo(94,128);d.lineTo(34,128);d.fill();pli(o,4,.6,48,10,36,128);pli(o,4,.6,82,10,96,128);oeuf(e,64,9,8,7,plein);for(const x of [14,112])pli(o,3,.5,x,14,x,128)},
   (o,d,e)=>{for(const [g,w] of [[o,34],[d,26]]){g.strokeStyle=g===o?noir(.3):plein;g.lineWidth=w;g.lineCap='butt';g.beginPath();g.moveTo(22,-6);g.lineTo(104,104);g.stroke()}for(const f of [-1,1])trait(e,2.4,plein,22+f*11,-6-f*8,104+f*11,104-f*8);ceinture(o,e)}
  ]
  torses.forEach((fn,i)=>{const p=[bas('torse'),i%8,i>>3];let o,d,e;for(const [g,q] of [[O,0],[D,1],[E,2]]){g.save();g.beginPath();const [x,y,w,h]=p[0];g.rect((x+p[1]*w)*64,(y+p[2]*h)*64,128,128);g.clip();g.translate((x+p[1]*w)*64,(y+p[2]*h)*64)}
   vert(O,.42);if(![7,10,14].includes(i))for(const f of [-1,1]){pli(O,2.4,.34,64+f*30,14,64+f*22,50,64+f*24,86);pli(O,2,.3,64+f*12,100,64+f*15,128);pli(O,2,.3,64+f*36,100,64+f*40,128)}fn(O,D,E);for(const g of [O,D,E])g.restore()})
  yield
  const manches=[(o,d,e)=>{},(o,d,e)=>{d.fillStyle=plein;for(let k=0;k<4;k++)d.fillRect(0,6+k*14,128,7)},(o,d,e)=>{d.fillStyle=plein;d.fillRect(0,0,128,64)},(o,d,e)=>{d.fillStyle=plein;for(let k=0;k<6;k++)oeuf(d,11+k*21,12,4,11,plein);o.fillStyle=noir(.35);o.fillRect(0,26,128,3)},(o,d,e)=>{for(let y=0;y<11;y++)for(let x=0;x<22;x++){o.strokeStyle=noir(.42);o.lineWidth=1.5;o.beginPath();o.arc(x*6+(y%2)*3,y*6,2.6,0,PI);o.stroke()}},(o,d,e)=>{d.fillStyle=plein;d.fillRect(0,34,128,30);trait(o,2,noir(.4),0,34,128,34)},(o,d,e)=>{d.fillStyle=plein;for(let k=0;k<6;k++)d.fillRect(k*22,0,11,64)},(o,d,e)=>{e.fillStyle=plein;e.fillRect(0,14,128,8);for(let k=0;k<9;k++)oeuf(d,8+k*14,18,2.6,2.6,plein)}]
  manches.forEach((fn,i)=>dans(O,bas('manche'),i,0,o=>dans(D,bas('manche'),i,0,d=>dans(E,bas('manche'),i,0,e=>{const q=o.createLinearGradient(0,0,0,64);q.addColorStop(0,clair(.12));q.addColorStop(.5,noir(.06));q.addColorStop(1,noir(.22));o.fillStyle=q;o.fillRect(0,0,128,64);for(const x of [20,58,96])pli(o,1.8,.3,x,28,x+12,33,x+22,30);fn(o,d,e);if(i!==4){e.fillStyle=plein;e.fillRect(0,55,128,9);trait(o,1.6,noir(.4),0,55,128,55)}}))))
  const girons=[(o,d,e)=>{for(const x of [22,44,64,86,106])pli(o,2.4,.42,x,8,x+(x-64)*.1,64)},(o,d,e)=>{d.fillStyle=plein;d.fillRect(64,0,64,64);for(const x of [30,64,98])pli(o,2.2,.4,x,6,x,64)},(o,d,e)=>{d.fillStyle=plein;for(let k=0;k<6;k++)d.fillRect(6+k*21,0,10,64);for(const x of [36,90])pli(o,2,.3,x,6,x,64)},(o,d,e)=>{d.fillStyle=plein;d.fillRect(34,0,60,64);trait(o,2,noir(.3),34,0,34,64);trait(o,2,noir(.3),94,0,94,64);for(const x of [20,64,108])pli(o,2.2,.36,x,6,x,64)},
   (o,d,e)=>{d.fillStyle=plein;d.fillRect(0,24,128,40);e.fillStyle=plein;e.fillRect(0,20,128,5);o.fillStyle=noir(.6);o.beginPath();o.moveTo(62,24);o.lineTo(66,24);o.lineTo(70,64);o.lineTo(58,64);o.fill();for(const f of [-1,1])pli(o,2,.4,64+f*30,26,64+f*34,64)},(o,d,e)=>{o.fillStyle=noir(.6);o.beginPath();o.moveTo(62,14);o.lineTo(66,14);o.lineTo(70,64);o.lineTo(58,64);o.fill();for(const f of [-1,1])pli(o,2,.4,64+f*28,8,64+f*34,64)},(o,d,e)=>{for(let k=0;k<4;k++){d.fillStyle=plein;d.fillRect(0,k*18+4,128,8)}for(const x of [32,64,96])pli(o,2.2,.36,x,6,x,64)},(o,d,e)=>{e.fillStyle=plein;e.fillRect(0,44,128,5);for(const x of [18,40,64,88,110])pli(o,2.6,.44,x,4,x+(x-64)*.12,64);for(let k=0;k<9;k++)oeuf(d,8+k*14,36,3,3,plein)}]
  girons.forEach((fn,i)=>dans(O,bas('giron'),i,0,o=>dans(D,bas('giron'),i,0,d=>dans(E,bas('giron'),i,0,e=>{const q=o.createLinearGradient(0,0,0,64);q.addColorStop(0,noir(.3));q.addColorStop(.3,clair(.06));q.addColorStop(1,noir(.3));o.fillStyle=q;o.fillRect(0,0,128,64);fn(o,d,e);if(i!==4&&i!==5){e.fillStyle=plein;e.fillRect(0,57,128,7);trait(o,1.4,noir(.35),0,57,128,57)}}))))
  const r=dice(41),divers=(k,fn)=>dans(O,bas(k),0,0,o=>dans(D,bas(k),0,0,d=>dans(E,bas(k),0,0,e=>fn(o,d,e))))
  divers('cheveux',(o,d)=>{for(let i=0;i<80;i++){const x=r(-6,134),a=r(-9,9);trait(o,r(1.6,4.4),r()<.58?noir(r(.14,.34)):clair(r(.08,.2)),x,-4,x+a,60,x-a*.5,134)}const q=o.createLinearGradient(0,0,0,128);q.addColorStop(0,noir(.1));q.addColorStop(.32,clair(.22));q.addColorStop(.5,noir(0));q.addColorStop(1,noir(.34));o.fillStyle=q;o.fillRect(0,0,128,128)})
  divers('paille',(o,d)=>{for(let y=0;y<16;y++)for(let x=0;x<16;x++){o.fillStyle=(x+y)%2?noir(.2):clair(.12);o.fillRect(x*8,y*8,7,7)}d.fillStyle=plein;d.fillRect(0,84,128,16);o.fillStyle=noir(.2);o.fillRect(0,100,128,3)})
  divers('feutre',(o,d,e)=>{for(let i=0;i<9;i++)pli(o,3,.3,r(128),r(10,30),r(128),r(50,80),r(128),128);e.fillStyle=plein;e.fillRect(0,112,128,16);o.fillStyle=noir(.3);o.fillRect(0,109,128,4)})
  divers('maille',o=>{for(let y=0;y<22;y++)for(let x=-1;x<22;x++){o.strokeStyle=noir(.5);o.lineWidth=1.7;o.beginPath();o.arc(x*6+(y%2)*3,y*6,2.7,0,PI);o.stroke()}})
  divers('fanion',(o,d,e)=>{e.fillStyle=plein;soleil(e,58,80,52);for(const y of [0,120])d.fillStyle=plein,d.fillRect(0,y,128,8);for(const x of [22,60,98])pli(o,5,.34,x,0,x+8,64,x-4,128)})
  divers('osier',o=>{for(let y=0;y<10;y++)for(let x=0;x<8;x++){o.fillStyle=(x+y)%2?noir(.34):clair(.14);o.beginPath();o.ellipse(x*16+8,y*13+6,7.4,5.4,0,0,tau);o.fill()}})
  divers('plume',o=>{trait(o,3,clair(.5),64,0,64,128);for(let y=-20;y<140;y+=7)for(const f of [-1,1])trait(o,2,noir(.3),64,y+16,64+f*60,y-12)})
  yield
  const sortie=new Uint8Array(N*N*4),lin=new Float32Array(256);for(let i=0;i<256;i++)lin[i]=(i/255)**2.2
  {const a=F.getImageData(0,0,N,H).data;for(let i=0;i<a.length;i+=4){const k=a[i+3];if(!k)continue;sortie[i]=lin[a[i]]*k+.5;sortie[i+1]=lin[a[i+1]]*k+.5;sortie[i+2]=lin[a[i+2]]*k+.5;sortie[i+3]=k}}
  yield
  {const q=N*H*4,a=O.getImageData(0,0,N,H).data,b=D.getImageData(0,0,N,H).data,c=E.getImageData(0,0,N,H).data;for(let i=0;i<a.length;i+=4){sortie[q+i]=a[i];sortie[q+i+1]=b[i];sortie[q+i+2]=c[i];sortie[q+i+3]=255}}
  return sortie
 }
 const G={fixe:0,yeux:1,bouche:2,torse:3,manche:4,giron:5},K={c1:0,c2:1,c3:2,peau:3,cheveux:4,coiffe:5,camp:6,autre:7,or:8,fer:9,bois:10,cuir:11,paille:12,lin:13,noir:14,acier:15,pain:16,rouge:17,hermine:18,feu:19}
 const fixes=[0xe9ab3c,0x54525e,0x7a5233,0x5b3826,0xdcb964,0xf3e8d2,0x2a2228,0xa3b0c2,0xc98a45,0xa62f2c,0xf6efe2,0xd9713a]
 const uni=place(cases.uni,.5,.5)
 class Tailleur extends Mason{
  vide(fin){this.n=0;this.idx=[];this.A??=new Float32Array(16*3000);this.m=[1,0,0,0,0,1,0,0,0,0,1,0];this.s=1;this.fin=fin;this.os=0;this.c=0;this.g=0;this.uv=null;this.ao=null;this.pend=0;return this}
  q(...a){return a[this.fin]}
  coupe(os,c,uv=null,g=0,pend=0){this.os=os;this.c=c;this.uv=uv;this.g=g;this.pend=pend;return this}
  color(){return this}
  lathe(x,y,z,P,c,l,n,o={}){return this.os===1&&this.fin>1&&n>4&&!o.arc?super.lathe(x,y,z,P,c,l,n-1,{...o,arc:PI*1.5,from:-PI*.75}):super.lathe(x,y,z,P,c,l,n,o)}
  vert(x,y,z,nx,ny,nz){
   const m=this.m,X=m[0]*x+m[1]*y+m[2]*z+m[3],Y=m[4]*x+m[5]*y+m[6]*z+m[7],Z=m[8]*x+m[9]*y+m[10]*z+m[11],A=m[0]*nx+m[1]*ny+m[2]*nz,B=m[4]*nx+m[5]*ny+m[6]*nz,D=m[8]*nx+m[9]*ny+m[10]*nz,L=hypot(A,B,D)||1,[U,V]=this.uv?this.uv(x,y,z):uni
   const t=this.A,o=this.n*16;t[o]=X;t[o+1]=Y;t[o+2]=Z;t[o+3]=A/L;t[o+4]=B/L;t[o+5]=D/L;t[o+6]=U;t[o+7]=V;t[o+8]=this.os;t[o+9]=this.g;t[o+10]=this.c;t[o+11]=this.ao?this.ao(X,Y,Z):1;t[o+12]=typeof this.pend==='function'?this.pend(x,y,z):this.pend;return this.n++
  }
  p(i){return this.A.subarray(i*16,i*16+16)}
 }
 const deg=PI/180,autour=(k,y0,y1,x=0,z=0,sz=1,tours=1)=>(X,Y,Z)=>place(cases[k],.5+atan2(X-x,-(Z-z)/sz)/tau*tours,(Y-y0)/(y1-y0)),Y0=.85
 function tete(M,{haut=46,ferme=false,k=1,y=Y0}={}){
  const L=ferme?M.q([-180,-128,-88,-58,-34,-12,12,34,58,88,128,180],[-180,-110,-64,-24,24,64,110,180],[-180,-82,-28,28,82,180]):M.q([-140,-96,-60,-34,-12,12,34,60,96,140],[-128,-66,-24,24,66,128],[-112,-34,34,112]),O=haut<20?M.q([0,24,46,66,85,104.4],[0,36,72,104.4],[0,52,104.4]):M.q([haut,66,85,104.4],[haut,104.4],[haut,104.4]),B=M.q([104.4,124,150,180],[104.4,140,180],[104.4,148])
  for(const [A,g,c,b] of [[O,G.yeux,cases.yeux,-.07],[B,G.bouche,cases.bouche,-.32]]){const n=L.length-1,f=M.n
   for(const o of A)for(const h of L){const a=o*deg,s=sin(a),X=s*sin(h*deg),Y=cos(a),Z=-s*cos(h*deg),[U,V]=place(c,.5+.268*X/.5+(Z>0?X:0),(.282*Y-b)/.25);M.coupe(1,K.peau,()=>[U,V],g);M.vert(.268*k*X,y+.282*k*Y,.262*k*Z,X,Y,Z)}
   for(let j=0;j<A.length-1;j++)for(let i=0;i<n;i++){const a=f+j*(n+1)+i,q=a+n+1;if(A[j]>0)M.tri(a,a+1,q);if(A[j+1]<180)M.tri(a+1,q+1,q)}}
  if(M.fin===0){M.coupe(1,K.peau);M.ball(0,y-.047*k,-.258*k,.038*k,.033*k,.036*k,0,0,6);for(const f of [-1,1])M.ball(f*.266*k,y-.02,.0,.034*k,.056*k,.046*k,0,0,4)}
 }
 function coque(M,c,uv,bas,{k=1.07,haut=0,n,R,bosse=0,y=Y0,z=.006,os=1,large=1,de=-180,a:fin9=180}={}){
  n??=M.q(11,7,4);R??=M.q(3,2,2);if(M.fin&&de===-180){de=M.q(0,-156,-135);fin9=-de}
  if(M.couvert&&c===K.cheveux&&!haut){haut=47;R=max(1,R-1)}M.coupe(os,c);const f=M.n
  for(let j=0;j<=R;j++)for(let i=0;i<=n;i++){const h=de+(fin9-de)*i/n,H=typeof haut==='function'?haut(abs(h)):haut,a=(H+(bas(abs(h))-H)*j/R)*deg,s=sin(a),X=s*sin(h*deg),Y=cos(a),Z=-s*cos(h*deg),b=k*(1+bosse*sin(h*deg*5+j*2.1)*(j?1:0));M.uv=()=>place(cases[uv],i/n*2%1.0001,1-j/R);M.vert(.268*b*X*large,y+.282*b*Y,z+.262*b*Z,X,Y,Z)}
  for(let j=0;j<R;j++)for(let i=0;i<n;i++){const a=f+j*(n+1)+i,q=a+n+1;if(j||haut)M.tri(a,a+1,q);M.tri(a+1,q+1,q)}
 }
 const coupeH=(devant,cote,nuque)=>h=>h<90?mix(devant,cote,ease((h-18)/62)):mix(cote,nuque,ease((h-90)/60))
 const tresse=(M,c,P,r)=>{M.coupe(1,c,(x,y)=>place(cases.cheveux,.5+x*3,y*2.2%1));M.strand(P,u=>r*(1-.45*u)*(M.fin?1:1+.16*sin(u*19)),0,0,M.q(5,3,3))}
 const coiffures={
  chauve(M){coque(M,K.cheveux,'cheveux',h=>h<62?78:118,{haut:78,k:1.05})},
  tonsure(M){coque(M,K.cheveux,'cheveux',coupeH(66,98,116),{haut:44,k:1.075})},
  court(M){coque(M,K.cheveux,'cheveux',coupeH(48,84,122),{k:1.075,bosse:.018})},
  bol(M){coque(M,K.cheveux,'cheveux',coupeH(63,99,112),{k:1.095})},
  boucle(M){coque(M,K.cheveux,'cheveux',coupeH(50,102,126),{k:1.17,bosse:.05,n:M.q(14,9,6)})},
  long(M){coque(M,K.cheveux,'cheveux',coupeH(49,108,150),{k:1.085});M.coupe(1,K.cheveux,(x,y)=>place(cases.cheveux,.5+x*1.6,y))
   if(M.fin>1){M.sheet([[-.27,.9,.05],[-.25,.34,.06],[.25,.34,.06],[.27,.9,.05]],0,0,{single:true});for(const f of [-1,1])M.sheet(f>0?[[.2,.36,-.2],[.27,.36,-.12],[.29,.86,-.02],[.21,.8,-.16]]:[[-.21,.8,-.16],[-.29,.86,-.02],[-.27,.36,-.12],[-.2,.36,-.2]],0,0,{single:true});return}
   M.ball(0,.62,.13,.285,.32,.13,0,0,M.q(9,5));for(const f of [-1,1])tresse(M,K.cheveux,M.q([[f*.262,.84,.0],[f*.272,.68,-.07],[f*.24,.5,-.18],[f*.19,.36,-.225]],[[f*.262,.84,.0],[f*.265,.6,-.12],[f*.19,.36,-.225]]),.074)},
  tresses(M){coque(M,K.cheveux,'cheveux',coupeH(49,104,138),{k:1.08});for(const f of [-1,1])tresse(M,K.cheveux,M.q([[f*.255,.8,-.02],[f*.28,.66,-.1],[f*.255,.5,-.19],[f*.215,.36,-.235]],[[f*.255,.8,-.02],[f*.275,.58,-.15],[f*.215,.36,-.235]],[[f*.262,.78,-.05],[f*.22,.38,-.23]]),.056)},
  chignon(M){coque(M,K.cheveux,'cheveux',coupeH(49,100,132),{k:1.075});M.coupe(1,K.cheveux,autour('cheveux',1.0,1.3,0,.14));M.ball(0,1.14,.12,.125,.115,.125,0,0,M.q(8,5,4))},
  nattes(M){coque(M,K.cheveux,'cheveux',coupeH(49,102,132),{k:1.075});for(const f of [-1,1])tresse(M,K.cheveux,M.q([[f*.25,.98,.03],[f*.36,.99,.05],[f*.43,.86,.05],[f*.41,.72,.02]],[[f*.25,.98,.03],[f*.4,.94,.05],[f*.41,.72,.02]],[[f*.26,.97,.04],[f*.42,.76,.03]]),.062)},
  ronde(M){coque(M,K.cheveux,'cheveux',coupeH(50,100,130),{k:1.07});M.coupe(1,K.cheveux,autour('cheveux',.95,1.13,0,0,1,3));M.lathe(0,1.0,.02,M.q([[.245,-.03],[.3,-.01],[.3,.05],[.235,.075]],[[.25,-.03],[.305,.02],[.235,.075]],[[.27,-.03],[.24,.075]]),0,0,M.q(12,8,6),{rx:.1})},
  rien(){}
 }
 const chute=(M,c,uv,r0,r1,y0,y1,o={})=>{M.coupe(o.os??0,c,autour(uv,y0,y1));M.lathe(0,0,.01,M.q([[r0,y0],[mix(r0,r1,.35)*1.02,mix(y0,y1,.45)],[r1,y1]],[[r0,y0],[r1,y1]],[[r0,y0],[r1,y1]]),0,0,M.q(11,7,5),{sz:.9})}
 const plume=(M,c,P,w)=>{const n=M.q(4,2,1),T=P.length-1,p=u=>{const s=u*T,i=min(T-1,floor(s)),f=s-i;return [0,1,2].map(k=>mix(P[i][k],P[i+1][k],f))};M.coupe(1,c,null);for(let i=0;i<n;i++){const a=p(i/n),b=p((i+1)/n),wa=w*sin(PI*(.16+.8*i/n)),wb=i===n-1?.006:w*sin(PI*(.16+.8*(i+1)/n));const q=[[a[0],a[1]-wa,a[2],0],[a[0],a[1]+wa,a[2],0],[b[0],b[1]+wb,b[2],0],[b[0],b[1]-wb,b[2],0]],V=[[.1,i/n],[.9,i/n],[.9,(i+1)/n],[.1,(i+1)/n]];for(const f of [1,-1]){const o=M.n;q.forEach((e,j)=>{M.uv=()=>place(cases.plume,...V[j]);M.vert(e[0],e[1],e[2],0,.35,-f)});f>0?M.quad(o,o+1,o+2,o+3):M.quad(o,o+3,o+2,o+1)}}}
 const chapeaux={
  paille(M){M.coupe(1,K.paille,autour('paille',.9,1.3,0,0,1,2));M.lathe(0,Y0+.145,.01,M.q([[.47,-.05],[.46,-.02],[.3,.03],[.275,.13],[.18,.21],[0,.23]],[[.47,-.045],[.28,.03],[.23,.19],[0,.22]],[[.46,-.03],[.265,.03],[.2,.2]]),0,0,M.q(14,8,6),{rx:.07});M.coupe(1,K.c2);if(M.fin<2)M.lathe(0,Y0+.145,.01,[[.297,.035],[.284,.09]],0,0,M.q(14,8,6),{rx:.07})},
  beret(M){M.coupe(1,K.coiffe,autour('feutre',.98,1.24));M.lathe(0,Y0+.12,.02,M.q([[.282,-.02],[.292,.04],[.37,.07],[.35,.14],[.2,.19],[0,.2]],[[.285,-.02],[.365,.07],[.26,.18],[0,.2]],[[.29,-.02],[.36,.09],[0,.2]]),0,0,M.q(12,7,5),{rx:.12,rz:.13})},
  plume(M){chapeaux.beret(M);plume(M,K.c2,[[.24,1.12,-.1],[.34,1.32,.02],[.36,1.42,.22],[.3,1.4,.4]],.075)},
  archer(M){M.coupe(1,K.coiffe,autour('feutre',.96,1.3));M.lathe(0,Y0+.12,-.02,M.q([[.3,.0],[.33,.05],[.3,.03],[.25,.13],[.14,.24],[0,.28]],[[.32,.02],[.27,.08],[.16,.24],[0,.28]],[[.33,.02],[.2,.18],[0,.29]]),0,0,M.q(11,6,5),{rx:-.14,sz:1.36});plume(M,K.c3,[[.2,1.06,.04],[.26,1.24,.2],[.27,1.34,.42]],.055)},
  chaperon(M){M.coupe(1,K.coiffe,autour('feutre',.94,1.16,0,0,1,2));M.lathe(0,Y0+.13,.01,M.q([[.262,-.05],[.33,-.045],[.355,.01],[.33,.065],[.24,.085],[.12,.13],[0,.12]],[[.27,-.05],[.35,.0],[.27,.085],[0,.13]],[[.28,-.05],[.345,.03],[0,.13]]),0,0,M.q(12,7,5),{rx:.08});M.coupe(1,K.coiffe,(x,y)=>place(cases.feutre,x*2+.5,y),0);const w=M.q(4,2,1),P=[[.2,1.04,-.06],[.36,1.02,-.04],[.37,.8,-.1],[.33,.52,-.17]];M.strand(M.fin>1?[P[1],P[3]]:P,M.fin>1?[.07,.075]:[.05,.085,.09,.075],0,0,M.q(5,4,3),{flat:.5})},
  bonnet(M){M.coupe(1,K.coiffe,autour('feutre',.92,1.3));M.lathe(0,Y0+.1,.01,M.q([[.295,-.03],[.3,.03],[.26,.14],[.16,.25],[.08,.33],[0,.37]],[[.298,-.03],[.25,.15],[.1,.32],[0,.37]],[[.3,-.03],[.21,.2],[0,.38]]),0,0,M.q(11,6,5),{rx:.2})},
  long(M){M.coupe(1,K.coiffe,autour('feutre',.92,1.24));M.lathe(0,Y0+.1,.01,M.q([[.298,-.03],[.304,.04],[.25,.14],[.17,.21],[0,.23]],[[.3,-.03],[.25,.14],[0,.23]],[[.3,-.03],[0,.23]]),0,0,M.q(11,6,5),{rx:.12});M.coupe(1,K.coiffe,(x,y,z)=>place(cases.feutre,.5+x,z*1.6));M.strand(M.q([[.02,1.14,.06],[.14,1.2,.16],[.27,1.06,.24],[.32,.84,.22]],[[.02,1.14,.06],[.2,1.17,.2],[.32,.84,.22]],[[.02,1.12,.06],[.32,.84,.2]]),M.q([.17,.12,.075,.03],[.17,.1,.03],[.15,.03]),0,0,M.q(7,5,4));M.coupe(1,K.c3);M.ball(.325,.8,.22,.05,.05,.05,0,0,M.q(5,4,3))},
  capuche(M){coque(M,K.coiffe,'feutre',h=>h<34?47:mix(118,160,ease((h-34)/60)),{k:1.17,z:.02,n:M.q(12,7,5)});M.coupe(1,K.coiffe,(x,y,z)=>place(cases.feutre,.5+x,.5+z));M.lathe(0,Y0+.2,.16,M.q([[.2,0],[.1,.13],[0,.24]],[[.19,0],[0,.24]],[[.18,0],[0,.24]]),0,0,M.q(7,5,3),{rx:.95});chute(M,K.coiffe,'feutre',.335,.15,.36,.62)},
  coiffe(M){coque(M,K.lin,'uni',coupeH(55,112,126),{k:1.1});M.coupe(1,K.hermine);if(M.fin<2)M.lathe(0,Y0-.02,-.045,[[.292,.0],[.318,.02],[.29,.045]],0,0,M.q(12,8),{rx:1.02,arc:PI*1.3,from:-PI*.65});if(!M.fin){M.coupe(1,K.lin);for(const f of [-1,1])M.strand([[f*.27,.72,-.03],[f*.19,.6,-.14],[f*.05,.55,-.2]],[.022,.016,.012],0,0,3)}},
  fichu(M){coque(M,K.coiffe,'feutre',coupeH(53,122,140),{k:1.105});M.coupe(1,K.coiffe,(x,y)=>place(cases.feutre,x*3+.5,y*2));for(const f of [-1,1])if(M.fin<2)M.strand([[f*.02,.585,-.2],[f*.09,.5,-.24],[f*.12,.42,-.23]],[.035,.045,.01],0,0,M.q(4,3,3));else if(f>0)M.ball(0,.55,-.2,.1,.06,.05,0,0,4)},
  voile(M){coque(M,K.lin,'feutre',h=>h<40?52:mix(118,158,ease((h-40)/50)),{k:1.12,n:M.q(12,7,5)});chute(M,K.lin,'feutre',.31,.17,.4,.66);M.coupe(1,K.or);if(!M.fin)M.lathe(0,Y0+.17,0,[[.256,-.012],[.262,0],[.256,.012]],0,0,12,{rx:.1})},
  hennin(M){M.coupe(1,K.coiffe,autour('fanion',.98,1.6));M.lathe(0,Y0+.06,.07,M.q([[.268,0],[.2,.2],[.12,.44],[.035,.68]],[[.268,0],[.14,.36],[.03,.68]],[[.268,0],[.03,.68]]),0,0,M.q(11,6,5),{rx:.52});M.coupe(1,K.or);if(M.fin<2)M.lathe(0,Y0+.06,.07,[[.278,-.02],[.284,.02],[.262,.05]],0,0,M.q(11,6,5),{rx:.52});M.coupe(1,K.lin,(x,y)=>place(cases.uni,.5,.5),0,(x,y)=>clamp((1.44-y)*.12));const n=M.q(4,2,1),p=(u,f)=>[f*mix(.02,.17,u),mix(1.5,.66,u**.8),mix(.42,.6,sin(u*2.4))];for(let i=0;i<n;i++)M.sheet([p(i/n,-1),p(i/n,1),p((i+1)/n,1),p((i+1)/n,-1)],0)},
  bourrelet(M){M.coupe(1,K.coiffe,autour('fanion',.98,1.2,0,0,1,4));M.lathe(0,Y0+.13,0,M.q([[.24,-.03],[.33,-.03],[.4,.05],[.36,.15],[.24,.17],[.14,.1],[0,.09]],[[.26,-.03],[.385,.05],[.27,.17],[0,.1]],[[.28,-.03],[.38,.07],[0,.14]]),0,0,M.q(12,7,5),{sz:.92,rx:.06});coque(M,K.cheveux,'cheveux',coupeH(50,112,132),{haut:40,k:1.07,R:M.q(2,1,1)})},
  toque(M){M.coupe(1,K.coiffe,autour('feutre',.98,1.3));M.lathe(0,Y0+.12,.01,M.q([[.3,.05],[.3,.24],[.24,.29],[0,.3]],[[.3,.05],[.29,.26],[0,.3]],[[.3,.03],[.28,.27],[0,.3]]),0,0,M.q(11,6,5),{rx:.08});M.coupe(1,K.hermine,autour('osier',.9,1.05,0,0,1,3));if(M.fin<2)M.lathe(0,Y0+.12,.01,M.q([[.28,-.05],[.335,-.03],[.34,.05],[.29,.08]],[[.285,-.05],[.34,.01],[.29,.08]]),0,0,M.q(11,8),{rx:.08})},
  turban(M){M.coupe(1,K.coiffe,autour('fanion',.9,1.3,0,0,1,3));M.lathe(0,Y0+.13,.01,M.q([[.27,-.06],[.35,-.02],[.34,.05],[.37,.1],[.31,.19],[.18,.26],[0,.28]],[[.275,-.06],[.36,.03],[.33,.15],[0,.28]],[[.28,-.05],[.35,.09],[0,.28]]),0,0,M.q(12,7,5),{rx:.1});M.coupe(1,K.or);if(!M.fin)M.ball(0,Y0+.2,-.33,.035,.045,.02,0,0,5)},
  fer(M){M.coupe(1,K.acier);M.lathe(0,Y0+.15,.02,M.q([[.42,-.045],[.41,-.015],[.29,.03],[.275,.1],[.19,.17],[.06,.21],[0,.225]],[[.42,-.045],[.29,.03],[.22,.15],[0,.225]],[[.42,-.04],[.27,.035],[0,.215]]),0,0,M.q(14,8,6),{rx:.1});M.coupe(1,K.or);if(M.fin<2)M.lathe(0,Y0+.15,.02,[[.296,.02],[.302,.04],[.29,.06]],0,0,M.q(14,9),{rx:.1})},
  camail(M){coque(M,K.acier,'maille',h=>h<42?56:mix(112,160,ease((h-42)/50)),{k:1.085,n:M.q(12,7,5)});chute(M,K.acier,'maille',.29,.16,.42,.64);chapeaux.fer(M)},
  fou(M){for(const [x,z,c] of [[-1,0,K.c1],[1,0,K.c2],[0,1,K.c3]]){M.coupe(1,c,(X,Y)=>place(cases.feutre,.5+X,Y));const P=[[x*.1,1.0,z*.06],[x*.32,1.2,z*.3-.02],[x*.5,1.06,z*.46-.04],[x*.54,.92,z*.48-.05]];M.strand(M.fin>1?[P[0],P[1],P[3]]:P,M.fin>1?[.2,.12,.03]:[.2,.15,.08,.035],0,0,M.q(6,5,4));M.coupe(1,K.or);if(M.fin>1)M.lathe(x*.55,.84,z*.49-.05,[[0,0],[.05,.05],[0,.09]],0,0,3);else M.ball(x*.55,.88,z*.49-.05,.045,.045,.045,0,0,M.q(6,4))}coque(M,K.c1,'feutre',coupeH(52,112,130),{k:1.09})},
  fleurs(M){M.coupe(1,K.coiffe,autour('osier',.98,1.12,0,0,1,2));M.lathe(0,Y0+.13,0,M.q([[.27,-.03],[.32,.0],[.3,.05],[.255,.05]],[[.275,-.03],[.32,.02],[.26,.05]],[[.29,-.03],[.28,.05]]),0,0,M.q(12,7,5),{rx:.1});if(M.fin<2)for(let i=0;i<M.q(9,6);i++){const a=i*tau/M.q(9,6);M.coupe(1,[K.lin,K.rouge,K.or][i%3]);if(M.fin)M.lathe(.3*sin(a),Y0+.13-.03*cos(a),-.3*cos(a),[[.055,0],[0,.07]],0,0,3);else M.ball(.31*sin(a),Y0+.15-.03*cos(a),-.31*cos(a),.05,.05,.05,0,0,4)}},
  serreTete(M){M.coupe(1,K.coiffe);M.lathe(0,Y0+.1,0,[[.3,-.02],[.296,.022]],0,0,M.q(12,7,5),{rx:.12})},
  couronne(M){M.coupe(1,K.or);const n=M.q(16,10,6);M.lathe(0,Y0+.12,0,M.q([[.272,-.02],[.288,.0],[.282,.09],[.29,.11]],[[.28,-.02],[.29,.11]],[[.285,-.02],[.295,.11]]),0,0,n,{rx:.06});for(let i=0;i<8;i+=M.q(1,1,2)){const a=i*tau/8;M.coupe(1,K.or);M.lathe(.285*sin(a),Y0+.21,-.285*cos(a)+.012,M.q([[.055,0],[.03,.07],[0,.15]],[[.055,0],[0,.15]],[[.06,0],[0,.15]]),0,0,M.q(4,3,3));if(!M.fin){M.coupe(1,i%2?K.rouge:K.camp);M.ball(.292*sin(a),Y0+.17,-.292*cos(a),.026,.026,.026,0,0,4)}}},
  mitre(M){for(const f of [-1,1]){M.coupe(1,K.lin);const z=f*.17,P=[[-.25,.98,z*.5],[.25,.98,z*.5],[.25,1.16,z*.9],[0,1.52,z*.2],[-.25,1.16,z*.9]];M.sheet(f>0?P.reverse():P,0);M.coupe(1,K.or);const w=z*1.09+f*.012;M.sheet(f>0?[[-.04,1.5,w*.2],[.04,1.5,w*.2],[.04,1.0,w*.72],[-.04,1.0,w*.72]].reverse():[[-.04,1.0,w*.72],[.04,1.0,w*.72],[.04,1.48,w*.24],[-.04,1.48,w*.24]],0)}M.coupe(1,K.or);M.lathe(0,Y0+.12,0,[[.276,-.03],[.282,.05]],0,0,M.q(12,7,5),{sz:.8})},
  rien(){}
 }
 const barbes={
  courte(M){coque(M,K.cheveux,'cheveux',h=>h<100?mix(164,136,ease((h-20)/70)):mix(136,101,ease((h-100)/16)),{haut:h=>mix(131,100,ease((h-16)/44)),k:1.06,R:M.q(2,1,1),n:M.q(9,6,4),de:-106,a:106})},
  pleine(M){if(M.fin>1){coque(M,K.cheveux,'cheveux',h=>mix(176,136,ease((h-20)/70)),{haut:h=>mix(127,100,ease((h-16)/44)),k:1.13,R:1,n:4,de:-106,a:106});return}barbes.courte(M);M.coupe(1,K.cheveux,(x,y)=>place(cases.cheveux,.5+x*2,.5+y));M.ball(0,.565,-.19,.15,.105,.09,0,0,M.q(7,4));barbes.moustache(M)},
  longue(M){barbes.courte(M);M.coupe(1,K.cheveux,(x,y)=>place(cases.cheveux,.5+x*2,(y-.2)*2));M.strand(M.q([[0,.66,-.2],[0,.52,-.26],[0,.38,-.27],[0,.24,-.25]],[[0,.66,-.2],[0,.46,-.27],[0,.24,-.25]],[[0,.64,-.21],[0,.26,-.25]]),M.q([.15,.13,.085,.01],[.15,.11,.01],[.14,.02]),0,0,M.q(7,5,4));barbes.moustache(M)},
  bouc(M){M.coupe(1,K.cheveux,(x,y)=>place(cases.cheveux,.5+x*3,y));M.lathe(0,.47,-.23,M.q([[0,0],[.045,.06],[.06,.13]],[[0,0],[.06,.12]],[[0,0],[.06,.12]]),0,0,M.q(6,4,3));barbes.moustache(M)},
  moustache(M){M.coupe(1,K.cheveux,(x,y)=>place(cases.cheveux,.5+x*3,y*2));if(!M.fin)for(const f of [-1,1])M.strand([[f*.005,Y0-.088,-.268],[f*.07,Y0-.1,-.262],[f*.14,Y0-.085,-.232]],[.026,.027,.006],0,0,5)
   else M.sheet([[-.12,Y0-.07,-.262],[-.1,Y0-.115,-.262],[.1,Y0-.115,-.262],[.12,Y0-.07,-.262]].reverse(),0,0,{single:true})}
 }
 function corps(M,{l=1,v=0,epaule=1,col=true}={}){
  const arc=PI*1.4,e=l*epaule;M.ao=(x,y,z)=>clamp(.62+y*.95,.5,1);M.coupe(0,K.c1,(x,y,z)=>place(cases.torse,.5+atan2(x,-z/.84)/arc,(y+.04)/.6),G.torse)
  M.lathe(0,0,0,M.q([[.2*l+v*.4,-.04],[.216*l+v,.14],[.226*e+v*.3,.34],[.2*e,.47],[.09,.57]],[[.21*l+v*.6,-.04],[.215*l+v*.9,.18],[.224*e+v*.2,.38],[0,.6]],[[.225*l+v*.7,-.2],[.226*e+v*.4,.36],[0,.6]]),0,0,M.q(8,6,4),{arc,from:-arc/2,sz:.84+v*1.4})
  M.ao=null;if(!M.fin&&col){M.coupe(0,K.c3);M.lathe(0,0,0,[[.13,.515],[.15,.555],[.085,.6]],0,0,8,{sz:.9})}
  for(const f of [-1,1]){const x=f*.235*e,r=1+(l-1)*.5,haut=f<0?2:3,bas=f<0?4:5;M.coupe(haut,K.c1,autour('manche',.02,.52,x),G.manche)
   if(M.fin>1){const o=M.n;M.lathe(x,0,0,[[.06*r,.045],[.098*r,.46]],0,0,3);for(let i=o;i<o+4;i++)M.p(i)[8]=bas;M.coupe(bas,K.peau);M.lathe(x,0,-.008,[[0,-.09],[.06,.03]],0,0,3);continue}
   M.lathe(x,0,0,M.q([[.066*r,.235],[.089*r,.4],[.068*r,.48],[0,.51]],[[.068*r,.225],[.096*r,.455]]),0,0,M.q(6,4));M.coupe(bas,K.c1,autour('manche',.02,.52,x),G.manche)
   M.lathe(x,0,0,M.q([[.06*r,.05],[.072*r,.24],[0,.3]],[[.058*r,.05],[.078*r,.265]]),0,0,M.q(6,4));M.coupe(bas,K.peau)
   M.lathe(x,0,-.008,M.q([[0,-.086],[.044,-.058],[.054,-.005],[.036,.06]],[[0,-.085],[.055,-.005],[0,.075]]),0,0,M.q(6,4),{sx:.72});if(!M.fin)M.lathe(x-f*.02,.0,-.045,[[0,-.05],[.022,-.02],[0,.035]],0,0,3,{rx:.35})}
 }
 function giron(M,{l=1,v=0,jambes=1}={}){
  M.bas=M.idx.length;M.basN=M.n;if(M.fin>1&&M.sans)return
  const X=M.q([-1.22,-1,-.74,-.38,0,.38,.74,1,1.22],[-1.2,-.72,0,.72,1.2],[-1.12,0,1.12]),A=[[.1,-.05-v,.19],[.125,-.24,.215],[.09,-.39,.228],[-.03,-.425,.225],[-.31,-.4,.235]],B=[[.05,-.185-v,.195],[-.08,-.2-v*.6,.225],[-.22,-.205,.245],[-.36,-.21,.258],[-.54,-.215,.268]],J=M.q([0,1,2,3,4],[0,2,4],[0,2,4]),f=M.n
  J.forEach((j,k)=>{for(const c of X){const b=min(1,abs(c)),bord=abs(c)>1,w=Math.sign(c)*min(1,abs(c))*l,[y,z,r]=A[j],[y2,z2,r2]=B[j],s=j<3,n=j<2?[c*.35,1,-.2]:j===2?[c*.35,.75,-.7]:[c*.4,.08,-1],loin=M.fin>1;if(bord)n[0]=Math.sign(c)*(loin?.22:1.5)
    const m=loin||bord?0:jambes*(M.fin?.8:1),g=sin(PI*b),e=1-g,ye=m*([0,.014,.024,.010,0][j]*g-[0,.012,.032,.026,0][j]*e*(b<.9)),ze=m*([0,0,.018,.044,.050][j]*e*(b<.9)-[0,0,.006,.034,.030][j]*g);if(m)n[0]-=m*[0,.28,.5,.62,.5][j]*cos(PI*b)*Math.sign(c)
    M.coupe(6,K.c1,()=>place(cases.giron,.5+c*.4,1-k/(J.length-1)),G.giron);const i=M.vert(r*w*(bord?1.05:1),y+ye-(s?b*b*.05:0)-(bord&&s?loin?.0:.12:0),z+ze+(s?0:b*b*.05)+(bord&&!s?loin?.02:.16:0),...n),p=M.p(i);p[11]=M.fin>1?.74:[.84,.88,.9,.72,.52][j]*(j?1-.30*m*e*(b<.9):1);p[13]=r2*w*(bord?1.04:1);p[14]=y2;p[15]=z2+b*b*.1+(bord?.14:0)+m*(.024*e*(b<.9)-.022*g)}})
  const n=X.length;for(let j=0;j<J.length-1;j++)for(let i=0;i<n-1;i++){const a=f+j*n+i;M.tri(a,a+1,a+n);M.tri(a+1,a+n+1,a+n)}
  if(!M.fin)for(const s of [-1,1]){M.coupe(6,K.cuir);const o=M.n;M.ball(s*.118*l,-.305,-.47,.066,.052,.105,0,0,5);for(let i=o;i<M.n;i++){const p=M.p(i);p[11]=.7;p.set([p[0],p[1]-.23,p[2]+.2],13)}}
 }
 const objets={
  rien(){},
  chope(M,x){M.coupe(8,K.bois,autour('osier',-.1,.1));M.at(x,-.02,-.06,0,()=>{M.lathe(0,0,0,M.q([[.06,-.09],[.058,.07]],[[.06,-.09],[.058,.07]],[[.065,-.09],[.06,.08]]),0,0,M.q(8,5,4));M.coupe(8,K.lin);if(M.fin)M.disc(0,.085,0,.062,0,0,M.q(6,5,4));else M.ball(0,.08,0,.066,.04,.066,0,0,6);M.coupe(8,K.fer);if(!M.fin)M.lathe(0,-.02,0,[[.064,-.012],[.064,.012]],0,0,8)},{rx:-PI/2})},
  fanion(M,x){const d=[.16,-.6,-.78],P=s=>[x+d[0]*s,-.02+d[1]*s,-.03+d[2]*s];M.coupe(8,K.bois);M.strand([P(-.2),P(1.24)],[.014,.012],0,0,3);const n=M.q(4,2,1),e=[.0,.78,-.62];M.coupe(8,K.camp);for(let i=0;i<n;i++){const p=(u,k)=>{const b=P(1.22-(k?.32:0));return [b[0]+.5*u,b[1]+e[1]*.0,b[2],u*.09]},q=[p(i/n,0),p((i+1)/n,0),p((i+1)/n,1),p(i/n,1)],V=[[i/n,1],[(i+1)/n,1],[(i+1)/n,0],[i/n,0]];for(const f of [1,-1]){const o=M.n;q.forEach((a,j)=>{M.uv=()=>place(cases.fanion,...V[j]);M.pend=a[3];M.vert(a[0],a[1],a[2],0,f*.6,-f)});f>0?M.quad(o,o+1,o+2,o+3):M.quad(o,o+3,o+2,o+1)}}M.pend=0;if(!M.fin){M.coupe(8,K.or);M.ball(...P(1.26),.024,.024,.024,0,0,5)}},
  echarpe(M,x){const n=M.q(5,3,2);for(let i=0;i<n;i++){const p=(u,k)=>[x+(k-.5)*.15,-.04-.72*u,-.03-.1*u,u*.13],q=[p(i/n,0),p(i/n,1),p((i+1)/n,1),p((i+1)/n,0)];M.coupe(8,i%2?K.lin:K.camp);for(const f of [1,-1]){const o=M.n;q.forEach(a=>{M.pend=a[3];M.vert(a[0],a[1],a[2],0,0,-f)});f>0?M.quad(o,o+3,o+2,o+1):M.quad(o,o+1,o+2,o+3)}}M.pend=0},
  tambour(M,x){M.at(0,.2,-.36,0,()=>{M.coupe(0,K.camp,autour('fanion',-.12,.12,0,0,1,2));M.lathe(0,0,0,[[.19,-.12],[.19,.1]],0,0,M.q(12,8,6));M.coupe(0,K.hermine);M.disc(0,.1,0,.185,0,0,M.q(12,8,6));M.coupe(0,K.or);if(M.fin<2)for(const y of [-.12,.09])M.lathe(0,y,0,[[.197,-.012],[.2,.012]],0,0,M.q(12,8))},{rx:-.42});for(const f of [-1,1]){M.coupe(f<0?12:8,K.bois);M.strand([[f*abs(x),-.02,.02],[f*abs(x)*.92,-.1,-.24]],[.012,.014],0,0,3);if(!M.fin)M.ball(f*abs(x)*.92,-.1,-.25,.026,.026,.026,0,0,4)}},
  luth(M,x){M.at(-.02,.22,-.29,0,()=>{M.coupe(0,K.bois);M.ball(.06,0,.02,.19,.145,.075,0,0,M.q(9,6,5));M.coupe(0,K.pain);if(M.fin<2)M.ball(.06,0,-.028,.165,.125,.03,0,0,M.q(9,6));M.coupe(0,K.noir);if(!M.fin)M.ball(.03,0,-.055,.045,.045,.012,0,0,7);M.coupe(0,K.cuir);M.box(-.26,.0,-.01,.36,.05,.035,0);M.box(-.45,.03,.0,.09,.07,.03,0,0,{rz:.6})},{rz:.42})},
  plateau(M,x){M.coupe(0,K.bois,(X,Y,Z)=>place(cases.osier,.5+X,.5+Z));M.box(0,.1,-.44,.56,.05,.34,0,0,{});const n=M.q(8,5,3);for(let i=0;i<n;i++){const c=i%4;M.coupe(0,c===3?K.rouge:K.pain);M.ball(-.2+.4*(i+.5)/n,.16,-.44+.08*(i%2?1:-1),.075,.05,.065,0,0,M.q(6,4,4))}M.coupe(0,K.cuir);if(M.fin<2)for(const f of [-1,1])M.sheet([[f*.25,.12,-.3],[f*.21,.12,-.3],[f*.13,.52,-.12],[f*.17,.52,-.12]],0)},
  panier(M){M.coupe(6,K.paille,autour('osier',.1,.3,0,-.28));const o=M.n;M.lathe(.02,.13,-.28,M.q([[.12,0],[.17,.08],[.18,.14]],[[.12,0],[.18,.14]],[[.12,0],[.18,.14]]),0,0,M.q(9,6,5));for(let i=0;i<M.q(6,4,2);i++){const a=i*2.4;M.coupe(6,[K.rouge,K.or,K.feu][i%3]);M.ball(.02+.08*sin(a),.27,-.28+.08*cos(a),.06,.055,.06,0,0,M.q(5,4,4))}for(let i=o;i<M.n;i++){const p=M.p(i);p.set([p[0],p[1]-.1,p[2]-.1],13)}},
  hallebarde(M,x){const X=x*1.25;M.coupe(0,K.bois);M.strand([[X,-.55,-.2],[X,1.55,-.2]],[.02,.018],0,0,M.q(5,4,3));M.coupe(0,K.acier);M.lathe(X,1.52,-.2,[[.035,0],[.05,.08],[0,.4]],0,0,4,{sz:.4});M.sheet([[X+.03,1.44,-.2],[X+.26,1.36,-.2],[X+.3,1.54,-.2],[X+.24,1.68,-.2],[X+.03,1.58,-.2]],0);M.coupe(0,K.camp,null,0,(a,b)=>clamp((1.44-b)*.2));if(M.fin<2)M.sheet([[X,1.42,-.215],[X-.2,1.32,-.215],[X-.03,1.1,-.215]],0)},
  trompette(M){M.coupe(11,K.or);M.lathe(0,.72,-.24,M.q([[.03,0],[.018,.04],[.02,.62],[.032,.86],[.07,1.0],[.12,1.08]],[[.022,0],[.022,.7],[.12,1.08]],[[.026,0],[.026,.7],[.12,1.08]]),0,0,M.q(9,6,5),{rx:-1.42});const n=M.q(3,2,1);for(let i=0;i<n;i++){const p=(u,k)=>[mix(-.17,.17,u),.72+.03-(k?.46:.02),-.24-.46-.0,k?.03+.03*u:0];const q=[p(i/n,0),p((i+1)/n,0),p((i+1)/n,1),p(i/n,1)],V=[[i/n,1],[(i+1)/n,1],[(i+1)/n,0],[i/n,0]];M.coupe(11,K.camp);for(const f of [1,-1]){const o=M.n;q.forEach((a,j)=>{M.uv=()=>place(cases.fanion,...V[j]);M.pend=a[3];M.vert(a[0],a[1],a[2]+(a[0]*.9),-.6*f,0,-f)});f>0?M.quad(o,o+1,o+2,o+3):M.quad(o,o+3,o+2,o+1)}M.pend=0}},
  sceptre(M,x){M.coupe(8,K.or);const P=s=>[x,-.02-.5*s,-.03-.86*s];M.strand([P(-.2),P(.5)],[.016,.014],0,0,M.q(5,4,3));M.ball(...P(.54),.05,.05,.05,0,0,M.q(6,4,4))},
  livre(M){M.coupe(6,K.rouge);const o=M.n;M.box(0,.16,-.3,.3,.045,.22,0);M.coupe(6,K.lin);if(M.fin<2)M.box(0,.175,-.3,.27,.04,.2,0);for(let i=o;i<M.n;i++){const p=M.p(i);p.set([p[0],p[1],p[2]],13)}},
  crosse(M,x){const X=x*1.3;M.coupe(0,K.or);M.strand(M.q([[X,-.5,-.2],[X,1.0,-.2],[X,1.24,-.2],[X-.08,1.38,-.2],[X-.17,1.3,-.2],[X-.12,1.2,-.2]],[[X,-.5,-.2],[X,1.2,-.2],[X-.1,1.37,-.2],[X-.14,1.22,-.2]],[[X,-.5,-.2],[X,1.24,-.2],[X-.15,1.3,-.2]]),()=>.024,0,0,M.q(5,4,3))}
 }
 function califourchon(M){
  M.at(0,.8,.17,0,()=>{const o0=M.n;tete(M,{haut:46,k:.86,y:.6});for(let i=o0;i<M.n;i++)M.p(i)[8]=9
   const o=M.n;coque(M,K.autre,'feutre',coupeH(52,96,118),{k:.94,y:.6});M.coupe(9,K.c2,(x,y,z)=>place(cases.torse,.5+x,(y+.05)/.5),G.torse);M.lathe(0,0,0,M.q([[.17,.0],[.17,.2],[.07,.36]],[[.17,0],[.07,.36]],[[.17,0],[.07,.36]]),0,0,M.q(8,6,4),{sz:.8});for(const f of [-1,1]){M.coupe(10,K.c2,null);M.lathe(f*.16,.12,0,M.q([[.045,.04],[.06,.18]],[[.045,.04],[.06,.18]],[[.05,.04],[.06,.18]]),0,0,M.q(5,4,3));M.coupe(10,K.peau);M.lathe(f*.16,.07,0,[[0,0],[.045,.05],[.03,.1]],0,0,M.q(5,4,3));M.coupe(0,K.c3);M.strand([[f*.11,.06,-.1],[f*.14,-.02,-.33],[f*.13,-.24,-.37]],[.07,.06,.045],0,0,M.q(5,4,3))}
   for(let i=o;i<M.n;i++){const p=M.p(i);if(p[8]===1)p[8]=9}})
 }
 function chien(M){
  M.coupe(0,K.c1,(x,y,z)=>place(cases.cheveux,.5+x,y));M.lathe(0,-.34,.1,M.q([[.17,0],[.19,.1],[.15,.28],[.1,.44]],[[.18,0],[.17,.2],[.1,.44]],[[.19,0],[.1,.44]]),0,0,M.q(9,6,5),{sz:1.1,rx:-.16});for(const f of [-1,1]){M.strand([[f*.08,.02,-.08],[f*.085,-.34,-.13]],[.05,.036],0,0,M.q(5,4,3));if(M.fin<2)M.ball(f*.15,-.27,.1,.07,.09,.13,0,0,M.q(6,4))}M.coupe(0,K.c3);if(M.fin<2)M.ball(0,-.04,-.06,.085,.13,.05,0,0,M.q(6,4))
  M.coupe(1,K.c1,(x,y,z)=>place(cases.cheveux,.5+x,y));const y=.2;M.ball(0,y,-.04,.145,.13,.145,0,0,M.q(9,6,5));M.coupe(1,K.c3);M.ball(0,y-.045,-.19,.066,.056,.1,0,0,M.q(6,4,4));M.coupe(1,K.noir);M.ball(0,y-.02,-.29,.03,.024,.02,0,0,4);if(M.fin<2)for(const f of [-1,1])M.ball(f*.06,y+.04,-.165,.02,.026,.014,0,0,5);M.coupe(1,K.c2);for(const f of [-1,1])M.sheet([[f*.1,y+.11,-.04],[f*.2,y+.05,-.05],[f*.19,y-.11,-.07],[f*.12,y-.03,-.06]],0);M.coupe(7,K.c1,null,0,.0);M.strand([[0,-.3,.26],[0,-.16,.4],[0,.0,.44]],[.034,.03,.012],0,0,M.q(5,4,3));M.bas=M.idx.length;M.basN=M.n
 }
 const T0=(nom,poids,genre,o={})=>C.types.push({nom,poids,genre,l:1,v:0,cheveux:'rien',chapeau:'rien',barbe:null,objet:'rien',metier:0,torses:[0,1,2,3,7,12,15],girons:[0,4,5],manches:[0,1,3,5,7],yeux:[0,1,6],bouches:[0,1,6,7],ferme:false,haut:46,...o})
 const femme={torses:[13,8,6,14,0,3],girons:[0,2,3,6,7],manches:[0,3,5,7],yeux:[3,4],bouches:[2,3]}
 T0('paysan',9,'h',{chapeau:'paille',cheveux:'bol',barbe:null,torses:[0,3,12,6],bouches:[0,6,1]})
 T0('barbu',7,'h',{l:1.12,v:.03,cheveux:'court',barbe:'pleine',torses:[0,2,3,12,15]})
 T0('jeune',8,'h',{l:.92,cheveux:'bol',torses:[1,2,4,7,15],bouches:[0,1]})
 T0('boucles',7,'h',{cheveux:'boucle',torses:[1,2,7,15,0],barbe:null})
 T0('bourgeois',6,'h',{l:1.2,v:.07,chapeau:'chaperon',cheveux:'bol',barbe:'moustache',torses:[7,9,8],girons:[0,4,7]})
 T0('berret',7,'h',{chapeau:'plume',cheveux:'court',barbe:'bouc',torses:[7,4,1,9]})
 T0('bonnet',7,'h',{chapeau:'bonnet',cheveux:'court',torses:[0,3,12,6,15],bouches:[6,0,1]})
 T0('encapuchonne',6,'h',{chapeau:'capuche',torses:[14,0,10],girons:[0,5],haut:40,barbe:null})
 T0('capuchebarbe',3,'h',{chapeau:'capuche',torses:[14,0],haut:40,barbe:'courte'})
 T0('vieux',5,'h',{l:.94,cheveux:'chauve',ferme:true,haut:0,barbe:'longue',torses:[14,0,8],yeux:[2],bouches:[5]})
 T0('chauve',4,'h',{l:1.16,v:.05,cheveux:'chauve',ferme:true,haut:0,barbe:'moustache',torses:[6,3,7,2]})
 T0('moine',4,'h',{l:1.1,v:.06,cheveux:'tonsure',ferme:true,haut:0,torses:[10],girons:[0],manches:[0],bure:true,yeux:[0,6,1],bouches:[0,1,7]})
 T0('soldat',4,'h',{l:1.08,chapeau:'camail',torses:[5],girons:[1,5],manches:[4],haut:40,barbe:null,tabard:true})
 T0('archer',5,'h',{chapeau:'archer',cheveux:'court',torses:[0,11,15],barbe:'courte'})
 T0('chope',5,'h',{l:1.14,v:.05,cheveux:'court',barbe:'courte',objet:'chope',metier:3,torses:[6,3,0,12]})
 T0('chope2',4,'h',{l:1.02,chapeau:'long',cheveux:'court',barbe:'moustache',objet:'chope',metier:3,torses:[2,1,15]})
 T0('fanionh',5,'h',{cheveux:'boucle',objet:'fanion',metier:4,torses:[15,1,2]})
 T0('echarpeh',5,'h',{chapeau:'beret',cheveux:'court',objet:'echarpe',metier:10,torses:[15,3,0]})
 T0('tambour',2,'h',{chapeau:'long',cheveux:'bol',objet:'tambour',metier:1,torses:[1,4]})
 T0('troubadour',2,'h',{l:.94,chapeau:'archer',cheveux:'long',objet:'luth',metier:5,torses:[4,1]})
 T0('pere',4,'h',{l:1.1,cheveux:'court',barbe:'courte',metier:9,enfant:true,torses:[0,3,2]})
 T0('turban',3,'h',{l:1.12,v:.05,chapeau:'turban',barbe:'pleine',haut:40,torses:[9,8,14],girons:[0,7]})
 T0('marchand',0,'h',{l:1.1,v:.05,chapeau:'toque',cheveux:'court',barbe:'moustache',objet:'plateau',metier:6,torses:[6],girons:[3]})
 T0('fou',1,'h',{l:.92,chapeau:'fou',haut:42,torses:[4],girons:[1],manches:[2,6],yeux:[6],bouches:[7]})
 T0('tresses',8,'f',{...femme,l:.92,cheveux:'tresses',chapeau:'serreTete'})
 T0('fleurs',6,'f',{...femme,l:.9,cheveux:'long',chapeau:'fleurs'})
 T0('longs',7,'f',{...femme,l:.92,cheveux:'long'})
 T0('chignon',6,'f',{...femme,l:.96,cheveux:'chignon'})
 T0('ronde',5,'f',{...femme,l:.96,cheveux:'ronde'})
 T0('coiffe',5,'f',{...femme,l:1.04,v:.03,chapeau:'coiffe',haut:44,torses:[6,13,0]})
 T0('fichu',7,'f',{...femme,l:1.06,v:.04,chapeau:'fichu',haut:44,torses:[6,13,3]})
 T0('voile',4,'f',{...femme,l:1.0,chapeau:'voile',haut:42,torses:[14,8],yeux:[3,2],bouches:[3,5]})
 T0('hennin',4,'f',{...femme,l:.9,chapeau:'hennin',cheveux:'court',torses:[8,13,9],girons:[7],metier:7})
 T0('bourrelet',4,'f',{...femme,l:.96,chapeau:'bourrelet',torses:[8,9,13],girons:[7,0]})
 T0('panier',3,'f',{...femme,l:1.02,chapeau:'coiffe',haut:44,objet:'panier',torses:[6]})
 T0('fanionf',5,'f',{...femme,l:.92,cheveux:'nattes',objet:'fanion',metier:4,torses:[13,3,15]})
 T0('echarpef',4,'f',{...femme,l:.94,cheveux:'chignon',objet:'echarpe',metier:10,torses:[15,13]})
 T0('garcon',7,'e',{l:.96,cheveux:'bol',torses:[0,2,3,1],yeux:[5],bouches:[4]})
 T0('garcon2',4,'e',{l:.96,chapeau:'bonnet',cheveux:'court',objet:'fanion',metier:4,torses:[0,2,3],yeux:[5],bouches:[4]})
 T0('fille',7,'e',{...femme,l:.92,cheveux:'nattes',torses:[13,6,3],yeux:[5],bouches:[4]})
 T0('fille2',4,'e',{...femme,l:.92,cheveux:'tresses',chapeau:'fleurs',torses:[13,0],yeux:[5],bouches:[4]})
 T0('roi',0,'h',{l:1.14,v:.05,cheveux:'long',barbe:'longue',chapeau:'couronne',objet:'sceptre',metier:12,torses:[9],girons:[7],manches:[7],yeux:[2],bouches:[0]})
 T0('reine',0,'f',{...femme,l:.96,cheveux:'long',chapeau:'couronne',metier:7,torses:[9],girons:[7],manches:[3],yeux:[4],bouches:[2]})
 T0('eveque',0,'h',{l:1.06,v:.04,cheveux:'court',barbe:'courte',chapeau:'mitre',objet:'crosse',metier:7,torses:[14],girons:[7],manches:[7],yeux:[2],bouches:[5]})
 T0('chancelier',0,'h',{l:1.02,chapeau:'beret',cheveux:'bol',barbe:'bouc',objet:'livre',metier:7,torses:[9],girons:[7],manches:[5],yeux:[7],bouches:[0]})
 T0('princesse',0,'f',{...femme,l:.88,chapeau:'hennin',cheveux:'court',metier:7,torses:[13],girons:[7],manches:[7],yeux:[4],bouches:[2]})
 T0('duchesse',0,'f',{...femme,l:1.08,v:.03,chapeau:'bourrelet',metier:7,torses:[8],girons:[7],manches:[3],yeux:[4],bouches:[3]})
 T0('garde',0,'h',{l:1.12,chapeau:'camail',objet:'hallebarde',metier:8,torses:[5],girons:[1],manches:[4],haut:40,yeux:[7],bouches:[0],tabard:true})
 T0('heraut',0,'h',{l:1.02,chapeau:'plume',cheveux:'bol',objet:'trompette',metier:2,torses:[5],girons:[1],manches:[1],tabard:true})
 T0('chien',0,'b',{metier:11,yeux:[0],bouches:[0]})
 const rangDe=nom=>C.types.findIndex(o=>o.nom===nom)
 function tailler(M,o,fin){
  M.vide(fin);if(o.genre==='b'){chien(M);return M}
  const e=o.genre==='f'?.92:o.genre==='e'?.88:1.04;corps(M,{l:o.l,v:o.v,epaule:e});tete(M,{haut:o.haut,ferme:o.ferme});M.couvert=fin>0&&['paille','beret','plume','archer','chaperon','bonnet','long','toque','turban','hennin'].includes(o.chapeau);coiffures[o.cheveux](M);M.couvert=false;if(o.barbe)barbes[o.barbe](M);chapeaux[o.chapeau](M);if(o.enfant)califourchon(M);objets[o.objet](M,.235*o.l*e);giron(M,{l:o.l,v:o.v,jambes:o.genre==='f'||o.bure?.55:1});return M
 }
 C.tailler=function*(){
  const M=new Tailleur(),V=[];let v0=0;C.moules=[]
  for(const o of C.types){const L=[];for(let fin=0;fin<3;fin++){tailler(M,o,fin);L.push({v0,n:M.n,idx:Uint16Array.from(M.idx),nb:M.basN,ib:M.bas});v0+=M.n;V.push(M.A.slice(0,M.n*16))}C.moules.push(L);yield}
  C.sommets=v0;C.points=new Float32Array(v0*16);let o=0;for(const q of V){C.points.set(q,o);o+=q.length}
 }
 const emballe=C.emballe=V=>{
  const n=V.length/16,H=Math.ceil(n*3/256),d=new Float32Array(256*H*4)
  for(let i=0,o=0,p=0;i<n;i++,o+=12,p+=16){const b=V[p+8]===6
   d[o]=V[p];d[o+1]=V[p+1];d[o+2]=V[p+2];d[o+3]=V[p+8]+32*V[p+9];d[o+4]=V[p+3];d[o+5]=V[p+4];d[o+6]=V[p+5];d[o+7]=floor(V[p+6]*4095+.5)*4096+floor(V[p+7]*4095+.5)
   d[o+8]=b?V[p+13]:V[p+12];d[o+9]=b?V[p+14]:0;d[o+10]=b?V[p+15]:0;d[o+11]=V[p+10]+min(.96,V[p+11]*.96)}
  return [d,H]
 }
 const tenues=[[0xa5483a,0xe3cfa4,0xe0a848],[0x47668f,0xd9c79e,0xc9883f],[0xcf9a3c,0x7a3f33,0x4a3a35],[0x5f7d4a,0xd8c48f,0x8a5a34],[0x8b5a3c,0xc9a06a,0xe5d4ae],[0xe2d2b0,0x9c4a3c,0x5a7396],[0x6a4d7c,0xd5b46a,0xe8d9b8],[0x3f7470,0xe0c98e,0xb2623c],[0xb8693a,0x46627e,0xeddcb6],[0x8a3a48,0xd9b98a,0xe6b04c],[0x7288a6,0xf0e4c8,0x8c3b34],[0x94884e,0x5c3f33,0xe4d3a6],[0x5b6070,0xb24a3c,0xd9b25a],[0xc98a78,0x6f4a58,0xf0dfc0],[0x4f6a42,0xb58a3a,0xe9dcbb],[0x9a6b4a,0x3d5a72,0xe4c98c],[0xd8b987,0x5e7c52,0x8a4a36],[0x7c4238,0x2f5f66,0xe2c27a],[0x3d5276,0xb9863c,0xe9dec4],[0xe8dcc2,0x47705f,0xb04a3a]]
 const auCamp=e=>e<0?[[azurT,0xf1e3c2,or],[0x2f5a9c,0xd9e2ea,0xe0a848],[0xe9dfc8,azurT,or],[0x3a4f7c,azurT,0xe9dec4]]:[[gueules,0xf1e3c2,or],[0xa8433a,0xf0dcb8,0xe0a848],[0xe9dfc8,gueules,or],[0x7a3434,gueules,0xe9dec4]]
 const peaux=[0xf6c9a2,0xf2bd90,0xe8ae7e,0xd2945f,0xb27848,0x8a5836,0x6a4029],poils=[0x3a2418,0x5d3a22,0x86532c,0xb98238,0x9c4a26,0x241c1c,0xd9b878],gris=[0xd8d2c8,0xb9b2a8,0xf0ebe0]
 const total=C.types.reduce((s,o)=>s+o.poids,0),tire=(r,ok)=>{for(let n=0;n<30;n++){let q=r(total);for(let i=0;i<C.types.length;i++)if((q-=C.types[i].poids)<0){if(ok(C.types[i],i))return i;break}}return 0}
 const un=(r,L)=>L[floor(r(L.length))]
 function habiller(r,k,e,o={}){
  const p=C.types[k],c=o.tenue||(p.tabard?[e<0?0x2c3c5c:0x5c2c2c,e<0?azurT:gueules,or]:p.bure?un(r,[[0x6e4a32,0x3a2822,0xd8c39a],[0x5a4438,0x2f2420,0xd8c39a],[0x4a3a34,0x2a201e,0xcdb78e]]):r()<.4?un(r,auCamp(e)):un(r,tenues)),vieux=p.nom==='vieux'||p.nom==='voile'&&r()<.6,cheveux=o.cheveux??(vieux?un(r,gris):r()<.05?gris[1]:un(r,poils))
  return {type:k,peau:o.peau??un(r,peaux),cheveux,c,coiffe:o.coiffe??(r()<.26?(e<0?azurT:gueules):un(r,tenues)[floor(r(2))]),camp:e<0?azurT:gueules,autre:un(r,tenues)[0],yeux:un(r,p.yeux),bouche:un(r,p.bouches),torse:un(r,p.torses),manche:un(r,p.manches),giron:un(r,p.girons),metier:p.metier}
 }
 function placer(i){
  const h=i*PAS,r=dice(i*31+7),e=camp(i),L=[],pose=(k,x,R,y,o={})=>{const q=habiller(r,k,o.e??e,o);L.push({...q,x:R*sin(h+x/R),y,z:R*cos(h+x/R),h:h+x/R+(o.lacet||0),travee:i,phase:r(tau),entrain:o.entrain??r(.25,1),equipe:o.neutre?0:o.e??e,taille:(o.taille||1)*(C.types[k].genre==='e'?.74:1),large:o.large??r(.95,1.06),assis:o.assis??1,rang:o.rang??0,voisin:0,ombre:velum(i)?.76:1});return L.at(-1)}
  if(portail(i)){for(const f of [-1,1])pose(rangDe('heraut'),f*1.42,20.72,5.36+.35,{assis:0,entrain:.35,peau:peaux[(i+f+2)%5]});return L}
  if(loge(i)){if(i===17)cour(pose);return L}
  const allee=escalier(i);let avant=-1,dessous=[]
  for(let k=0;k<4;k++){
   const R=rang(k)+.64,y=haut(k)+.35,w=R*Math.tan(PAS/2)-.24,ici=[];let x=-w+r(-.05,.12),duo=null
   while(x<w+.04){
    if(allee&&abs(x)<.8){x=.82;duo=null;continue}
    if(r()<.03){x+=r(.3,.5);duo=null;continue}
    const ok=(o,q)=>q!==avant&&!dessous.some(d=>d[1]===q&&abs(d[0]-x)<1.2)&&(o.metier!==9||k>0),t=tire(r,ok),o=C.types[t],m=o.genre==='e',hisse=m&&r()<.62,s=pose(t,x,R+r(-.05,.05),y+(hisse?.3:m?.05:0),{e:r()<.84?e:-e,rang:k,taille:r(.94,1.05),assis:hisse?0:r()<.05?0:1,lacet:r(-.1,.1)})
    if(duo&&r()<.6){const f=r(1,7);duo.voisin=f;s.voisin=-f;duo=null}else duo=s
    ici.push([x,t]);avant=t;x+=(m?r(.5,.58):o.l>1.1?r(.7,.8):r(.62,.73))*(k%3?1.14:1)
   }
   dessous=ici
  }
  if(allee&&i%4!==1)pose(rangDe('marchand'),r(-.1,.1),rang(1+i%2)+.45,haut(1+i%2)+.35+.31,{assis:0,entrain:.3,neutre:true,rang:1})
  if(i%7===3||i===24)pose(rangDe('chien'),r(-.6,.6),20.98,2.52+.35,{assis:0,neutre:true,taille:r(.8,1),tenue:un(r,[[0x8a5a34,0x5c3a24,0xe8d8b8],[0xd8b67c,0x9a6b3c,0xf4ead2],[0x3a322f,0x241f1e,0xc98a4a],[0xe9e0cf,0x7a5236,0xffffff]])})
  for(let j=0;j<2;j++)if(r()<.62)pose(tire(r,o=>o.genre!=='e'&&o.metier!==1&&!o.enfant),(j-.5)*1.72+r(-.4,.4),25.9,5.3+.35,{assis:0,entrain:r(.1,.6),rang:4})
  return L
 }
 function cour(pose){
  const P=(nom,x,R,y,o)=>pose(rangDe(nom),x,R,y,{neutre:true,entrain:.55,...o}),trone=3.12+.37+.12,plancher=2.88+.35
  P('reine',-.92,24.05,trone,{peau:0xb27848,cheveux:0x241c1c,tenue:[0x2257ad,0xf1e3c2,or],large:1});P('roi',.92,24.05,trone,{peau:0xf2bd90,cheveux:0xd8d2c8,tenue:[0x9c2430,0x5c1a26,0xf6efe2],large:1.06})
  P('princesse',-2.35,22.7,plancher,{assis:0,peau:0xf6c9a2,cheveux:0x9c4a26,coiffe:0xc98a9a,tenue:[0xc77f8c,0xf4e6cf,or]});P('eveque',2.42,22.8,plancher,{assis:0,peau:0xe8ae7e,cheveux:0xb9b2a8,tenue:[0x6a3f7c,0xf1e3c2,or]});P('duchesse',-3.35,22.45,plancher,{assis:0,peau:0x6a4029,cheveux:0x241c1c,coiffe:0x2f7a62,tenue:[0x2f7a62,0xf0dcb8,or]})
  P('chancelier',3.4,22.5,plancher,{assis:0,peau:0xd2945f,cheveux:0x3a2418,coiffe:0x34304a,tenue:[0x34304a,0x5a5478,0xf6efe2]});P('fou',-.1,21.75,plancher,{assis:0,peau:0xf6c9a2,taille:.86,entrain:1,tenue:[0xb3282b,0xe2ae3c,0x2f7a62]})
  for(const f of [-1,1])P('garde',f*4.42,22.0,plancher,{assis:0,entrain:.05,e:f,peau:f<0?0x8a5836:0xf2bd90,tenue:[0x3b4258,f<0?azurT:gueules,or]})
 }
 const LICES=C.LICES=44,rangees=C.rangees=[0,1,2].map(k=>({x:-50.72-1.1*k,y:.70+.5*k}))
 C.lices=()=>{
  const L=[];if(typeof toWorld!=='function'||typeof gateAngle!=='number')return L;const r=dice(915)
  rangees.forEach(({x,y},k)=>{let z=60.4+r(.7),avant=-1,duo=null,suite=1+floor(r(3))
   while(z<75.7){
    const t=tire(r,(o,q)=>q!==avant&&o.metier!==1&&(o.metier!==9||k>0)),o=C.types[t],m=o.genre==='e',hisse=m&&r()<.5,w=toWorld(x+r(-.03,.03),z)
    L.push({...habiller(r,t,r()<.5?1:-1),x:w.x,y:y+.35+(hisse?.3:m?.05:0),z:w.z,h:gateAngle-PI/2+r(-.12,.12),travee:LICES,phase:r(tau),entrain:r(.45,1),equipe:0,taille:r(.94,1.05)*(m?.74:1),large:r(.95,1.06),assis:hisse||r()<.05?0:1,rang:0,voisin:0,ombre:.86,lot:min(2,floor((z-60)/5.4))})
    const s=L.at(-1);if(duo&&r()<.7){const f=r(1,7);duo.voisin=f;s.voisin=-f;duo=null}else duo=s
    avant=t;z+=m?r(.56,.66):o.l>1.1?r(.76,.86):r(.68,.80);if(--suite<=0){z+=r(.7,2.1);suite=1+floor(r(4.2));duo=null}
   }})
  return L
 }
 const qui=j=>C.gens[j]||C.ailleurs[j-C.gens.length]
 C.ailleurs=[];C.placer=placer;C.dresser=()=>{C.gens=[];C.plans=[];for(let i=0;i<40;i++){const L=placer(i);C.plans.push(L.map((_,j)=>C.gens.length+j));C.gens.push(...L)}C.ailleurs=C.lices();return C.gens}
 const hexa=c=>floor(c>>16&255)+(c>>8&255)*256+(c&255)*65536
 const registre=C.registre=()=>{const L=[...C.gens,...C.ailleurs],H=Math.ceil(L.length*6/256),d=new Float32Array(256*H*4);L.forEach((s,i)=>d.set([s.x,s.y,s.z,s.h,s.phase,s.entrain,s.equipe,s.taille,s.assis,s.large,s.travee,s.ombre,s.yeux+8*s.bouche,s.torse+16*s.manche+128*s.giron,s.metier,s.voisin,...s.c.map(hexa),hexa(s.peau),hexa(s.cheveux),hexa(s.coiffe),hexa(s.camp),hexa(s.autre)],i*24));return [d,H]}
 C.compter=(ids,fin)=>{let n=0,k=0;for(const j of ids){const s=qui(j),m=C.moules[s.type][fin],c=fin===2&&s.rang>0&&s.rang<4;n+=c?m.nb:m.n;k+=c?m.ib:m.idx.length}return [n,k/3]}
 C.maille=(ids,fin)=>{
  const [n,k]=C.compter(ids,fin),P=new Uint16Array(n*2),I=new (n>65535?Uint32Array:Uint16Array)(k*3);let a=0,b=0
  for(const j of ids){const s=qui(j),m=C.moules[s.type][fin],c=fin===2&&s.rang>0&&s.rang<4,q=c?m.nb:m.n,l=c?m.ib:m.idx.length;for(let v=0;v<q;v++){P[(a+v)*2]=m.v0+v;P[(a+v)*2+1]=j}for(let i=0;i<l;i++)I[b++]=m.idx[i]+a;a+=q}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(P,2));g.setIndex(new T.BufferAttribute(I,1));return g
 }
 C.figer=ids=>{
  const P=[],N=[],K=[],I=[],teinte=new T.Color()
  for(const j of ids){const s=qui(j),m=C.moules[s.type][2],o=P.length/3,c=cos(s.h),n=sin(s.h),L=[...s.c,s.peau,s.cheveux,s.coiffe,s.camp,s.autre],debout=1-s.assis,pose=(x,y,z,a,b,d,q,k)=>{P.push(s.x+(c*x+n*z)*s.taille,s.y+(y+.2*debout)*s.taille,s.z+(c*z-n*x)*s.taille);N.push(c*a+n*d,b,c*d-n*a);teinte.setHex(q);K.push(teinte.r*k,teinte.g*k,teinte.b*k)}
   for(let v=0;v<m.n;v++){const p=C.points.subarray((m.v0+v)*16,(m.v0+v)*16+16),os=p[8],b=debout&&os===6?13:0;let y=p[b+1],z=p[b+2];if(os>1&&os<6||os===8||os===12)for(const [a,h] of os>3?[[s.metier===4?1.2:.74,.255],[s.metier===4?.62:.36,.455]]:[[.36,.455]]){const c=cos(a),n=sin(a),u=y-h;y=c*u-n*z+h;z=n*u+c*z}pose(p[b],y,z,p[3],p[4],p[5],p[10]<8?L[p[10]]:fixes[p[10]-8],p[11]*s.ombre)}
   for(const q of m.idx)I.push(q+o);if(C.types[s.type].genre!=='b')for(const f of [-1,1]){const e=P.length/3;for(const [x,y] of [[-.03,-.04],[-.03,.05],[.03,.05],[.03,-.04]])pose(f*.1+x,Y0+.035+y,-.268,0,0,-1,0x21130f,1);I.push(e,e+1,e+2,e,e+2,e+3)}}
  const g=new T.BufferGeometry();for(const [k,v] of [['position',P],['normal',N],['color',K]])g.setAttribute(k,new T.Float32BufferAttribute(v,3));g.setIndex(I);return g
 }
 const U=C.champs={uTime:airs.uTime,uModeles:{value:null},uGens:{value:null},uHabits:{value:null},uFixe:{value:fixes.map(c=>new T.Color(c))},uCaches11:{value:0},uClameur:{value:new T.Vector4()},uJoie:{value:new T.Vector2()},uPeine:{value:new T.Vector2()},uOla:{value:new T.Vector4()},uSaut:{value:new T.Vector4(9,0,0,0)},uChut:{value:0},uFanfare:{value:0},uLices:{value:0},uBleu:{value:V(0,1,0)},uRouge:{value:V(0,1,0)}}
 const sommet=`
  uniform highp sampler2D uModeles,uGens;uniform float uTime,uChut,uFanfare,uCaches11;uniform vec4 uClameur,uOla,uSaut;uniform vec2 uJoie,uPeine;uniform vec3 uBleu,uRouge,uFixe[${fixes.length}];uniform float uVue[48],uLices;
  varying float vVue;varying vec3 vLieu;varying vec3 vA,vB,vC;varying vec3 vFil;
  mat3 rx3(float a){float c=cos(a),s=sin(a);return mat3(1.,0.,0.,0.,c,s,0.,-s,c);}
  mat3 ry3(float a){float c=cos(a),s=sin(a);return mat3(c,0.,-s,0.,1.,0.,s,0.,c);}
  mat3 rz3(float a){float c=cos(a),s=sin(a);return mat3(c,s,0.,-s,c,0.,0.,0.,1.);}
  float ecart(float a,float b){return abs(atan(sin(a-b),cos(a-b)));}
  float alea(float n){return fract(sin(n*12.9898)*43758.5453);}
  vec3 teinte(float c){return pow(vec3(mod(c,256.),mod(floor(c/256.),256.),floor(c/65536.))/255.,vec3(2.2));}
  vec4 lire(highp sampler2D t,int i){return texelFetch(t,ivec2(i&255,i>>8),0);}`
 const vie=`
   int iv=int(position.x+.5)*3,ig=int(position.y+.5)*6;
   vec4 p0=lire(uModeles,iv),p1=lire(uModeles,iv+1),p2=lire(uModeles,iv+2),siege=lire(uGens,ig),ame=lire(uGens,ig+1),etat=lire(uGens,ig+2),mine=lire(uGens,ig+3),t1=lire(uGens,ig+4),t2=lire(uGens,ig+5);
   float os=mod(p0.w,32.),genre=floor(p0.w/32.),quoi=floor(p2.w),clarte=fract(p2.w)/.96,h=atan(siege.x,siege.z),phase=ame.x,entrain=ame.y,equipe=ame.z,metier=mine.z,gout=fract(phase*7.31),lieu1=fract(phase*3.77);
   // La clameur part du côté de l'action et court le long des gradins ; chacun y répond à sa mesure et avec son retard.
   float retard=ecart(h,uClameur.z)*.27,elan=uClameur.x*clamp((uClameur.y-retard-.3*gout)*4.,0.,1.),noble=step(6.5,metier)*step(metier,7.5)+step(11.5,metier);
   float parti=equipe<-.5?uJoie.x:equipe>.5?uJoie.y:.5*(uJoie.x+uJoie.y),peine=clamp(equipe<-.5?uPeine.x:equipe>.5?uPeine.y:0.,0.,1.),vague=uOla.y*smoothstep(.62,.0,ecart(h,uOla.x));
   if(etat.z>43.5){elan=1.15*uLices*clamp(1.35-.6*gout,0.,1.);parti=0.;vague=0.;} // ceux des Lices ne suivent pas l'arène : seule la quintaine les lève
   float tranche=uTime*(.09+.04*gout)+phase,nt=floor(tranche),ut=fract(tranche),pose=smoothstep(0.,.07,ut)*smoothstep(1.,.93,ut),sort=alea(nt+phase*3.1);
   float humeur=step(.86,sort)*pose*.5*entrain;
   float e=((elan*(.45+.75*entrain)+parti*(.5+.6*entrain))*(1.-.85*peine)+humeur)*(1.-uChut)*(1.-.34*noble)+vague*1.5;
   float debout=max(1.-etat.x,smoothstep(.36,.74,e+.1*(gout-.5))),battre=smoothstep(.13,.32,e),lever=smoothstep(.5,.88,e)*(1.-noble*.7);
   float petit=step(ame.w,.8),bond=(smoothstep(.45,1.1,e)*(1.-.6*step(.01,vague))+petit*smoothstep(.12,.4,e)*.6)*(1.-noble)*abs(sin(uTime*(5.2+entrain*1.8)+phase))*.17;
   // Un coup porte : on sursaute, les plus proches d'abord.
   float ts=uSaut.x-ecart(h,uSaut.z)*.10-.12*gout,sursaut=uSaut.y*step(0.,ts)*exp(-ts*3.4)*smoothstep(0.,.06,ts);
   // Le mur vient de céder sous eux : ceux d'au-dessus décollent de leur banc.
   float souleve=uSaut.w*smoothstep(.42,.04,ecart(h,uSaut.z))*max(0.,sin(min(max(uSaut.x-.05*gout,0.)*6.4,3.1416)))*(.7+.6*gout);
   // Les bavards : deux voisins partagent la même horloge et se répondent.
   float duo=abs(mine.w),causer=step(.5,duo)*step(.45,alea(floor(uTime*.075+duo)+duo))*(1.-battre)*(1.-uChut)*(1.-sursaut),ouvre=step(.5,fract(uTime*.31+duo+step(0.,mine.w)*.5));
   vec3 but=mix(uBleu,uRouge,step(.5,equipe>.5?.25+.6*lieu1:equipe<-.5?.75-.6*lieu1:lieu1)),v=but-siege.xyz;float lacet=atan(-v.x,-v.z)-siege.w;lacet=clamp(atan(sin(lacet),cos(lacet)),-1.25,1.25);
   float fixer=1.-causer*(.55+.45*ouvre),cou=mix(-sign(mine.w)*(1.05-.2*gout),lacet,fixer)+.10*sin(uTime*.6+phase*3.)*(1.-battre);
   float bete=step(10.5,metier)*step(metier,11.5),coude=step(.62,sort)*step(sort,.80)*pose*(1.-debout)*(1.-battre)*(1.-bete)*step(metier,.5),croise=step(.44,sort)*step(sort,.62)*pose*(1.-battre)*step(metier,.5)*step(.4,gout);
   vec3 q=p0.xyz,n=p1.xyz;float respire=sin(uTime*(1.1+.5*gout)+phase*2.),monte=0.;
   // ---- Les bras : une pose de repos, puis ce que commande l'humeur. x lever, y écarter, z tourner vers l'intérieur, w plier le coude.
   if(os>1.5&&os<5.5||os==8.||os==12.){
    float f=os==2.||os==4.||os==12.?-1.:1.,w=uTime*(12.5+3.*gout)+phase*4.,g=uTime*(6.4+1.6*gout)+phase*2.;
    vec4 b=mix(vec4(.36,.08,.12,.74),vec4(.14,.13,.02,.42),debout);b.x+=.03*respire;
    b=mix(b,vec4(1.0,.0,.36,2.06),coude);b=mix(b,vec4(.62,.05,1.02,1.62),croise);
    if(causer>.5)b=mix(b,vec4(.62+.14*sin(uTime*3.1+phase),.12,.1,1.35+.35*sin(uTime*4.3+phase)),ouvre*step(0.,f*sign(mine.w))*.9);
    b=mix(b,vec4(.86,.0,.50+.25*sin(w),1.24),battre*(1.-lever*step(gout,.72)));
    if(gout<.46)b=mix(b,vec4(2.74+.2*sin(g+f*.5),-.3+.17*sin(g*1.2+f),.0,.42+.26*sin(g+1.+f*.4)),lever);
    else if(gout<.72)b=mix(b,f>0.?vec4(2.35+.42*sin(g*1.25),-.06,.06,.95-.55*sin(g*1.25)):vec4(.7,.1,.5,1.5),lever);
    b=mix(b,f>0.?vec4(1.5,.0,.12-lacet*.7,.08):vec4(.4,.1,.2,.8),step(.80,sort)*step(sort,.86)*pose*(1.-lever)*step(metier,.5));
    b=mix(b,vec4(1.22,.0,.5,2.16),max(clamp(sursaut*1.5,0.,1.)*step(.52,lieu1),uCaches11*step(.42,fract(gout*7.3+phase*1.7))));
    b=mix(b,gout<.5?vec4(2.6,-.36,.04,1.3):vec4(.30,.02,.24,.5),peine*(1.-vague));
    b=mix(b,vec4(2.8,-.26,.0,.3),clamp(vague,0.,1.)*step(metier,7.5));
    if(metier==1.){float d=max(battre,step(.55,sort)*pose*.8);b=vec4(.52,.12,.34,1.02+.34*d*max(0.,sin(uTime*11.+f*1.57)));}
    else if(metier==2.)b=mix(vec4(.5,.05,.3,.9),f>0.?vec4(1.42,.0,.42,1.05):vec4(1.3,.0,.5,.7),uFanfare);
    else if(metier==3.&&f>0.){b=mix(vec4(.5,.1,.06,1.2),vec4(1.12,.0,.36,2.0),step(.4,sort)*step(sort,.6)*pose*(1.-battre));b=mix(b,vec4(2.05+.16*sin(g),-.1,.0,.62),max(lever,battre*.8));}
    else if(metier==4.&&f>0.)b=mix(vec4(.62,.16,.0,1.2+.08*respire),vec4(2.05+.12*sin(g),-.1+.42*sin(g*.62),.0,.62),max(battre,clamp(vague,0.,1.)));
    else if(metier==10.&&f>0.)b=mix(b,vec4(2.72+.3*sin(g*1.3),-.12+.34*cos(g*1.3),.0,.4),max(battre,clamp(vague,0.,1.)));
    else if(metier==5.)b=f>0.?vec4(.42,.04,.62+.10*sin(uTime*13.),1.5):vec4(.62,.34,.1,1.35);
    else if(metier==6.)b=vec4(.34,.2,.22,1.18);
    else if(metier==8.)b=f>0.?vec4(.3,.24,.0,1.1):vec4(.05,.1,.0,.12);
    else if(metier==9.)b=vec4(1.12,-.06,-.12,2.3);
    else if(metier==12.)b=f>0.?mix(vec4(.55,.14,.0,1.15),vec4(2.25+.08*sin(g*.5),-.12,.0,.55),smoothstep(.45,.8,e)):b;
    vec3 E=vec3(f*.235,.255,0.),S=vec3(f*.235,.455,0.);
    if(os>3.5){if(p2.x>0.&&os==8.)q+=vec3(.25,.5,.35)*sin(uTime*(6.+2.*gout)+phase-p2.x*42.)*p2.x*(.5+.9*battre);mat3 r=rx3(b.w);q=r*(q-E)+E;n=r*n;}
    mat3 r=rz3(f*b.y)*ry3(f*b.z)*rx3(b.x);q=r*(q-S)+S;n=r*n;monte=.05*lever+.03*sursaut;q.y+=monte;
   }
   else if(os==1.){ // la tête : elle suit les combattants, acquiesce, se rejette en arrière, tombe quand le camp perd
    mat3 r=ry3(cou*.68)*rx3(.06*sin(uTime*1.3+phase)*(1.-battre)+.24*lever-.10*uChut-.46*peine*step(.3,gout)+.22*sursaut+causer*ouvre*.07*sin(uTime*7.+phase)+coude*.12)*rz3(.07*sin(uTime*.5+phase*2.)+.10*causer);vec3 N=bete>.5?vec3(0.,.12,-.02):vec3(0.,.56,0.);
    if(p2.x>0.)q.xz+=vec2(.6,1.)*sin(uTime*2.6+phase-p2.x*20.)*p2.x;q=r*(q-N)+N;n=r*n;q.y-=.045*peine;
   }
   else if(os==6.){q=mix(q,p2.xyz,debout);n=normalize(mix(n,vec3(n.x,.12,-1.),debout*.85));}
   else if(os==7.){mat3 r=rz3(.6*sin(uTime*(7.+4.*e)+phase));q=r*(q-vec3(0.,-.3,.26))+vec3(0.,-.3,.26);n=r*n;}
   else if(os==9.)q.y+=.03*abs(sin(uTime*4.+phase));
   else if(os==10.){float f=sign(q.x),l=max(battre,step(.5,sort)*.7);mat3 r=rz3(-f*(.35+.2*sin(uTime*8.+phase))*l)*rx3(2.7*l+.4);vec3 S=vec3(f*.16,1.1,.17);q=r*(q-S)+S;n=r*n;q.y+=.03*abs(sin(uTime*4.+phase));}
   else if(os==11.){if(p2.x>0.)q.z+=p2.x*sin(uTime*5.+phase+q.x*9.);mat3 r=rx3(-1.25*(1.-uFanfare)+.03*sin(uTime*9.)*uFanfare);vec3 S=vec3(0.,.72,-.2);q=r*(q-S)+S;n=r*n;q.yz-=vec2(.36,.0)*(1.-uFanfare);}
   else if(p2.x>0.)q.xz+=vec2(.8,1.)*sin(uTime*4.+phase-q.y*8.)*p2.x;
   // Le buste se penche, se tourne un peu, respire ; il recule quand le coup porte.
   if(os!=6.&&bete<.5){mat3 r=ry3((os==1.?.32:.36)*cou)*rx3(-(.05+.38*coude+.13*uChut+.12*peine)*(1.-.5*debout)+.17*sursaut+.05*lever*sin(uTime*5.+phase)+.012*respire)*rz3(.035*sin(uTime*(.8+.4*gout)+phase*3.)+.05*battre*sin(uTime*3.+phase));q=r*q;n=r*n;}
   q.xz*=etat.y;q.y+=debout*.2+bond+.06*sursaut;q.y+=.34*souleve;q.z-=.17*debout*etat.x;q.x+=.03*sin(uTime*(1.1+entrain)+phase)*(1.+1.6*battre)*(1.-noble);
   mat3 poste=ry3(siege.w);vec3 objectNormal=poste*n,transformedLieu=siege.xyz+poste*(q*ame.w);
   // ---- Ce que montre le visage, quelle étoffe, quelles couleurs.
   float cligne=step(.965,sin(uTime*(.8+.4*gout)+phase*9.)),crie=smoothstep(.34,.52,e),parle=causer*ouvre*step(-.1,sin(uTime*10.+phase*5.)+.6*sin(uTime*3.7+phase)),yeux=sursaut>.22?2.:peine>.45?3.:max(cligne,step(.7,crie)*step(.62,gout))>.5?1.:0.;
   float bouche=sursaut>.22?2.:peine>.45?3.:crie>.5?(sin(uTime*(5.+3.*gout)+phase*3.)>-.35?2.:1.):parle>.5?2.:e>.13||gout>.66?1.:0.;
   vec2 fil=vec2(floor(p1.w/4096.),mod(p1.w,4096.))/4095.,pas=vec2(0.);
   if(genre==1.)pas=vec2(mod(mine.x,8.)*2.,yeux);else if(genre==2.)pas=vec2(floor(mine.x/8.)*2.,bouche);
   else if(genre==3.){float m=mod(mine.y,16.);pas=vec2(mod(m,8.)*2.,floor(m/8.)*2.);}else if(genre==4.)pas.x=mod(floor(mine.y/16.),8.)*2.;else if(genre==5.)pas.x=floor(mine.y/128.)*2.;
   vFil=vec3(fil+pas/16.,genre>.5&&genre<2.5?1.:0.);
   vec3 c1=teinte(t1.x),c2=teinte(t1.y),c3=teinte(t1.z),c=quoi<.5?c1:quoi<1.5?c2:quoi<2.5?c3:quoi<3.5?teinte(t1.w):quoi<4.5?teinte(t2.x):quoi<5.5?teinte(t2.y):quoi<6.5?teinte(t2.z):quoi<7.5?teinte(t2.w):uFixe[int(quoi-7.5)];
   float o=clarte*etat.w;vA=c*o;vB=(quoi<.5?c2:quoi==5.?c3:quoi==6.?uFixe[5]:quoi==12.?c2:c*.72)*o;vC=(quoi==6.?uFixe[0]:c3)*o;vVue=uVue[int(etat.z+.5)];`
 C.matiere=(voile=false)=>{
  const m=new T.MeshLambertMaterial();m.customProgramCacheKey=()=>'cohue'+(voile?1:0)
  m.onBeforeCompile=s=>{Object.assign(s.uniforms,ciel.commun,U,{uVue:{value:S.vue}})
   s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>'+sommet).replace('#include <beginnormal_vertex>',vie).replace('#include <begin_vertex>','vec3 transformed=transformedLieu;').replace('#include <project_vertex>','#include <project_vertex>\nvLieu=transformed;if(vVue<.004)gl_Position=vec4(2.,2.,2.,1.);')
   s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying float vVue;varying vec3 vLieu;varying vec3 vA,vB,vC;varying vec3 vFil;uniform sampler2D uHabits;'+ciel.glsl)
    .replace('#include <clipping_planes_fragment>',voile?'if(vVue<.999&&fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))>vVue)discard;':'')
    .replace('#include <color_fragment>','{vec4 f=texture2D(uHabits,vFil.xy);diffuseColor.rgb=vFil.z>.5?vA*(1.-f.a)+f.rgb*min(1.,.35+vA.r*1.4):mix(mix(vA,vB,f.g),vC,f.b)*(f.r*2.);}')
    .replace('#include <opaque_fragment>','outgoingLight*=nuage(vLieu.xz);\n#include <opaque_fragment>')}
  return m
 }
 C.axe=V(0,0,-1);const vers=V()
 C.finesse=(centre,avant=2,seuils=C.seuils)=>{const L=vers.copy(centre).sub(camera.position).length(),[A,B]=seuils;return L<A-(avant>0?.5:0)&&vers.dot(C.axe)>.72*L?0:L<B-(avant>1?.7:0)?1:2}
 const nombres=(d,H)=>{const t=new T.DataTexture(d,256,H,T.RGBAFormat,T.FloatType);t.minFilter=t.magFilter=T.NearestFilter;t.generateMipmaps=false;t.needsUpdate=true;return t}
 C.monter=()=>{
  const F=coulisses.file;let suite=null
  let toile=null;const peindre=()=>{toile??=habits();const q=toile.next();if(!q.done){F.unshift(peindre);return}
   const t=new T.DataTexture(q.value,C.N,C.N,T.RGBAFormat);t.minFilter=T.LinearMipmapLinearFilter;t.magFilter=T.LinearFilter;t.generateMipmaps=true;t.anisotropy=min(4,R.capabilities.getMaxAnisotropy());t.needsUpdate=true;U.uHabits.value=t}
  if(layered)F.push(peindre)
  const taille=()=>{suite??=C.tailler();for(let i=0;i<5;i++)if(suite.next().done){C.dresser();if(layered){U.uModeles.value=nombres(...emballe(C.points));U.uGens.value=nombres(...registre());C.points=null}return}F.unshift(taille)};F.push(taille)
  const fige=layered?null:new T.MeshLambertMaterial({vertexColors:true}),matieres=layered?[C.matiere(false),C.matiere(true)]:[fige,fige]
  for(let k=0;k<20;k++)F.push(()=>{const s=S.secteurs[k],ids=s.ids.flatMap(i=>C.plans[i]),a=(s.ids[0]+.5)*PAS,c=V(23.2*sin(a),4.5,23.2*cos(a));s.centre=c;s.peuple=matieres;s.spectateurs=ids.length;s.gens=(layered?[0,1,2]:[2]).map(fin=>{const g=layered?C.maille(ids,fin):C.figer(ids),m=new T.Mesh(g,matieres[0]);g.boundingSphere=new T.Sphere(c,5.4);m.visible=false;land.add(m);return m})})
  F.push(()=>{if(!C.ailleurs.length||typeof town!=='object')return;const G=new T.Group(),n0=C.gens.length;G.matrixAutoUpdate=false;G.userData.q='gradins';G.visible=false
   G.lots=[0,1,2].map(k=>{const ids=C.ailleurs.flatMap((s,i)=>s.lot===k?[n0+i]:[]),w=toWorld(-51.8,62.7+5.4*k),c=V(w.x,1.9,w.z);return {centre:c,fin:2,gens:(layered?[0,1,2]:[2]).map(fin=>{const g=layered?C.maille(ids,fin):C.figer(ids),m=new T.Mesh(g,matieres[0]);g.boundingSphere=new T.Sphere(c,4.6);g.boundingBox=new T.Box3(V(c.x-4,c.y-2,c.z-4),V(c.x+4,c.y+2.6,c.z+4));m.visible=false;G.add(m);return m})}});G.matieres=matieres
   town.add(G);gradins=G})
 }
 C.suivre=()=>{const G=typeof gradins==='object'?gradins:null;if(!G?.lots||!G.visible)return;if(!G.droit){G.droit=true;G.matrix.copy(town.matrixWorld).invert();G.updateMatrixWorld(true)}
  const q=S.vue[LICES]=tribune.value>.996?1:tribune.value,flou=q<1?1:0;camera.getWorldDirection(C.axe);for(const s of G.lots){s.fin=C.finesse(s.centre,s.fin,[12.5,26]);s.gens.forEach((m,k)=>{m.visible=k===min(s.fin,s.gens.length-1);m.material=G.matieres[flou]})}}
 if(!R.software)C.monter()
 listeners.push((name,e)=>{
  if(name==='round'){C.peine[0]=C.peine[1]=C.deuil[0]=C.deuil[1]=0;C.saut.f=0;C.sonne=t+1.6;C.fini=false}
  else if(name==='hit'){const p=e.q,k=p===a?0:1,f=clamp(.35+.05*(e.points||6),0,1);Object.assign(C.saut,{t,f,h:atan2(a.x+b.x,a.z+b.z),k})}
  else if(name==='parry'||name==='smashed'||name==='smash')Object.assign(C.saut,{t,f:.6,h:atan2(a.x+b.x,a.z+b.z)})
  else if(name==='drop'&&e.loss>0)Object.assign(C.saut,{t,f:.9,h:atan2(e.p.x,e.p.z)})
  else if(name==='entree'&&e?.acte==='fanfare')C.sonne=t+3.4
  else if(name==='tick'){
   if(closing>0&&bot&&!C.fini&&!roam.active){C.fini=true;const A=fight.tally?.(a)??a.hp,B=fight.tally?.(b)??b.hp;if(A!==B){const k=A>B?0:1,v=k?b:a;C.vainqueur=k;C.deuil[1-k]=1;C.sonne=t+3;S.joie[1-k]=.1;roar.value=max(roar.value,1.6);roar.at=t;fumees.fleurs?.(v.x,v.z)}else C.vainqueur=-1}
   if(C.fini&&closing>0&&C.vainqueur>=0)S.joie[C.vainqueur]=max(S.joie[C.vainqueur],1.25)
   for(const k of [0,1])C.peine[k]=mix(C.peine[k],C.deuil[k],min(1,e.d*3.2))
  }
  if(name==='tick'||name==='draw'&&typeof stage==='object'&&stage)C.fanfare=mix(C.fanfare,t<(C.sonne||0)?1:0,min(1,(e?.d||1/60)*7))
  if(name!=='draw'||R.software)return
  U.uLices.value=typeof gallery==='object'?gallery.value.z:0;C.suivre()
  U.uClameur.value.set(roar.value,t-roar.at,roar.from,0);U.uJoie.value.set(...S.joie);U.uPeine.value.set(...C.peine);U.uOla.value.set(S.ola.angle,S.ola.force,0,0);U.uChut.value=S.chut;U.uFanfare.value=C.fanfare;U.uCaches11.value=mix(U.uCaches11.value,typeof acharne==='object'&&acharne.actif?acharne.voile:0,.06)
  U.uSaut.value.set(max(0,t-C.saut.t),t-C.saut.t<2?C.saut.f:0,C.saut.h,t-C.saut.t<2&&C.saut.pres||0);U.uBleu.value.set(a.x,1.2,a.z);if(roam.active)U.uRouge.value.copy(U.uBleu.value);else U.uRouge.value.set(b.x,1.2,b.z)
 })
}
//@@ coursive.js
'use strict'
const coursive={oeil:24.15,monte:.3,fond:25,blocs:[]}
fight.oeil=(tx,ty,tz,cx,cy,cz)=>{
 const R9=coursive.oeil;if(hypot(cx,cz)<=R9)return null
 const dx=cx-tx,dz=cz-tz,A=dx*dx+dz*dz,B=tx*dx+tz*dz,L=sqrt(A),k=clamp((-B+sqrt(max(0,B*B-A*(tx*tx+tz*tz-R9*R9))))/A),perdu=L*(1-k),h=L*k,x=tx+dx*k,y=cy+perdu*coursive.monte,z=tz+dz*k
 let bas=0;for(const p of [a,b])bas=max(bas,atan2(y-p.floor,max(.5,((x-p.x)*dx+(z-p.z)*dz)/L)))
 const vise=atan2(y-ty,h),milieu=max(min(vise,bas+.06-camera.fov*PI/360),vise-.05*perdu);return [x,y,z,y-ty-h*Math.tan(milieu)]
}
fight.degage=(tx,tz)=>{
 const v=typeof final9==='object'&&final9.p;if(v){tx=v.x;tz=v.z}
 const ex=camera.position.x,ez=camera.position.z,L=hypot(ex-tx,ez-tz)||1,sx=(ex-tx)/L,sz=(ez-tz)/L,re=hypot(ex,ez),he=atan2(ex,ez)
 for(let i=0;i<walls.length;i++){const w=walls[i],x=w.position.x-tx,z=w.position.z-tz,le=x*sx+z*sz,gros=i%10===2?.55:0;w.visible=!(le>0&&le<L+2.8&&abs(x*sz-z*sx)<2.52+gros+max(0,L-le)*camera.aspect*.5||re>20.05&&abs(angleDiff(w.rotation.y,he))*re<2.75+gros)}
}
if(!R.software){
 const S=tribunes,{ruban,portail,loge,rang,haut,vantail,drap,couleurs:{pale,miel,miel2,chene,chene2,azurT,gueules,or}}=S.outils,PAS=S.pas,g=grain,Rf=coursive.fond,V0=22.25,V1=24.25,Vm=23.25,pied=1.3,cintre=9
 const avec=(M,i,f)=>{const n=M.n;f();M.lots.push([n,M.n,i])}
 const ras=(M,x0,x1,n)=>ruban(M,x0,x1,n,[[20.515,0,.5],[20.515,.34,.84],[20.55,.385],[21.26,.385,.94],[21.3,.34,.8],[21.3,0,.46]],0xcfb387,g.dalle)
 function reste(M,i){
  const h=i*PAS,a0=h-PAS/2,a1=h+PAS/2,p=portail(i),r=dice(i*17+3)
  if(p)M.at(0,0,0,h,()=>{M.box(0,-.05,21.3,2.84,.2,.9,0xc3a87e,g.dalle,{skip:'u',fade:.7});for(const f of [-1,1])M.box(f*1.76,.19,20.62,.8,.38,1.24,0xcfb387,g.dalle,{skip:'u',fade:.55})})
  else ras(M,a0,a1,2)
  ruban(M,a0,a1,2,[[21.28,.0,.62],[22.2,.0,.8]],0xb2966c,g.dalle);ruban(M,a0,a1,2,[[22.2,.0,.84],[24.3,.0,.84]],0xc6aa7e,g.dalle);ruban(M,a0,a1,2,[[24.3,.0,.7],[Rf,.0,.5]],0xa98d66,g.dalle)
  ruban(M,a0,a1,2,[[Rf,-.06,.7],[29.5,-.06]],0x9a8a5c,g.herbe)
  ruban(M,a0,a1,2,[[24.86,0,.5],[24.86,.46,.82],[Rf,.55,.9]],miel2,g.dalle)
  M.at(0,0,0,a0,()=>{M.box(0,2.5,24.9,.44,5,.3,pale,g.dalle,{skip:'btu',fade:.66});M.box(0,4.72,24.84,.62,.28,.44,pale,g.dalle,{skip:'b'});M.box(0,.4,24.82,.6,.8,.44,miel2,g.dalle,{skip:'bu',fade:.6})})
  ruban(M,a0,a1,2,[[Rf,4.84,.7],[24.8,4.92,.9],[24.8,5.0],[Rf+.03,5.01]],pale,g.dalle)
  if(p){
   ruban(M,a0,a1,2,[[Rf,4.1,.8],[Rf,4.86]],miel,g.pierre);M.at(0,0,0,h,()=>{
    for(const f of [-1,1])M.box(f*1.72,2.1,24.98,.78,4.2,.3,miel,g.pierre,{skip:'bu',fade:.7});M.sheet([[1.4,0,24.99],[-1.4,0,24.99],[-1.4,4.2,24.99],[1.4,4.2,24.99]],0x2a1c18,0,{single:true})
    M.at(0,0,4.12,0,()=>{vantail(M,-1);vantail(M,1)});M.at(0,2.7,0,0,()=>arc8(M,1.31,.42,24.62,24.95,24.86,{n:11,tons:[miel2,pale],couche:g.dalle,clef:.09,avance:.09,lisse:false}))
    M.box(0,3.72,24.94,2.9,.96,.1,miel,g.pierre,{skip:'b'})});return}
  ruban(M,a0,a1,2,[[Rf,.5,.7],[Rf,2.62,.94]],miel,g.pierre);ruban(M,a0,a1,2,[[Rf,2.84,.8],[Rf,4.88,.96]],miel,g.pierre);ruban(M,a0,a1,2,[[Rf,2.6,.66],[24.86,2.68,.9],[24.86,2.8],[Rf,2.88]],pale,g.dalle)
  M.at(0,0,0,h,()=>{const camp=S.outils.camp(i)<0?azurT:gueules,k=(i*7+3)%5
   if(k<2){const n=lamps.length;M.at(0,2.02,Rf-.02,0,()=>craft.bracketLamp(M,0,0,.4));lamps.length=n;drap(M,0,4.62,Rf-.05,1.1,1.3,camp)}
   else if(k===2){
    for(const y of [.95,1.85])M.box(0,y,24.86,1.9,.1,.1,chene,g.bois);for(let q=-2;q<=2;q++){const x=q*.36;M.box(x,1.32,24.76,.05,2.5,.05,q%2?chene2:0xb07a48,g.bois,{rx:.05});M.lathe(x,2.56,24.82,[[.055,0],[.05,.07],[0,.28]],0xb9c6d6,0,5)}drap(M,0,4.6,Rf-.05,1.0,1.2,camp)}
   else if(k===3){
    M.box(0,3.86,Rf-.01,.3,1.1,.04,0x33231f,0,{skip:'b'});for(const f of [-1,1])M.box(f*.24,3.86,Rf-.06,.18,1.3,.14,pale,g.dalle,{skip:'b'});M.box(0,4.56,Rf-.06,.7,.18,.18,pale,g.dalle,{skip:'b'})
    M.box(0,.5,24.62,1.9,.1,.4,0xb07a48,g.bois);for(const f of [-1,1])M.box(f*.72,.23,24.62,.14,.46,.34,chene,g.bois,{skip:'tu'})}
   else{M.lathe(0,3.7,Rf-.06,[[.5,-.04],[.47,.02],[.25,.09],[0,.12]],camp,0,14,{rx:-PI/2});M.lathe(0,3.7,Rf-.08,[[.52,0],[.49,.06],[.44,.05]],or,0,14,{rx:-PI/2});for(const [x,s] of [[-.5,1],[.32,.86]])M.lathe(x,0,24.5,[[.27*s,0],[.35*s,.4*s],[.28*s,.8*s],[.24*s,.8*s],[0,.76*s]],0xa8703e,g.bois,11)}
   for(let q=0;q<4;q++){const x=r(-1.5,1.5),z=r(21.7,24.2),a=r(tau),l=r(.12,.3);M.sheet([[x,.02,z],[x+l*cos(a),.03,z+l*sin(a)],[x+l*cos(a)+.03,.03,z+l*sin(a)+.03],[x+.03,.02,z+.03]],0xd9b75e,0)}})
 }
 function berceau(M,i){
  const h=i*PAS,P=[[V1,0,.34],[V1,pied,.56]];for(let k=1;k<cintre;k++){const v=PI*k/cintre;P.push([Vm+cos(v),pied+sin(v),.56-.14*sin(v)])}P.push([V0,pied,.56],[V0,0,.34]);ruban(M,h-PAS/2,h+PAS/2,2,P,miel2,g.pierre)
  if(i%2)M.at(0,0,0,h,()=>{const n=lamps.length;M.at(0,1.86,V1-.03,0,()=>craft.bracketLamp(M,0,0,.3));lamps.length=n;M.disc(0,1.86,V1-.42,.09,0xffc56a,0,6,1,{glow:-1.3})})
 }
 function tranche(M,i,s,ouverte){
  const lo=loge(i),po=portail(i),dessus=r=>r<21.3?2.52:po?2.5:lo?2.86:haut(min(3,floor((r-21.3)/.93+1e-6))),arche=r=>pied+sqrt(max(0,1-(r-Vm)**2)),L=[20.72,21.3,V0,V1,Rf+.02];if(!po&&!lo)L.push(rang(1),rang(2),rang(3));if(ouverte)for(let k=1;k<cintre;k++)L.push(Vm-cos(PI*k/cintre))
  L.sort((x,y)=>x-y)
  M.at(0,0,0,i*PAS+s*PAS/2,()=>{
   const face=(P,x=0,layer=g.pierre)=>{const f=M.n;for(const [r,y,k=1] of s>0?P:[...P].reverse())M.vert(s*x,y,r,s,0,0,r,y,layer,0,0,k);for(let k=1;k<P.length-1;k++)M.tri(f,f+k,f+k+1)},quad=(ra,rb,ba,bb,ta,tb,x,l,o=y=>mix(.62,1,clamp(y/1.4)))=>face([[rb,bb,o(bb)],[ra,ba,o(ba)],[ra,ta,o(ta)],[rb,tb,o(tb)]],x,l)
   M.color(miel2);for(let k=1;k<L.length;k++){const ra=L[k-1],rb=L[k];if(rb-ra<1e-4)continue;const m=(ra+rb)/2,t=dessus(m),v=ouverte&&m>V0&&m<V1;quad(ra,rb,v?arche(ra):0,v?arche(rb):0,t,t)}
   M.color(pale);quad(20.5,20.72,0,0,.42,.46,0,g.dalle);quad(20.54,20.72,2.16,2.14,2.5,2.52,0,g.dalle)
   if(ouverte){
    for(let k=0;k<cintre;k++){const a0=PI*k/cintre,a1=PI*(k+1)/cintre,q=(v,R0)=>[Vm-cos(v)*R0,pied+sin(v)*R0,.94];M.color(k%2?pale:0xd8b88a);face([q(a1,1),q(a0,1),q(a0,1.25),q(a1,1.25)],.014,g.dalle)}
    M.color(pale);for(const [ra,rb] of [[V0-.25,V0],[V1,V1+.25]])quad(ra,rb,0,0,pied,pied,.014,g.dalle)}
   if(!po&&!lo)for(let k=0;k<4;k++){M.color(k%2?chene2:0xb07a48);quad(rang(k)+.56,rang(k)+.95,haut(k)+.2,haut(k)+.2,haut(k)+.34,haut(k)+.35,0,g.bois,()=>.86)}
  })
 }
 const bouchon=(M,i,s)=>M.at(0,0,0,i*PAS+s*PAS/2,()=>{M.color(miel2);const f=M.n,P=[[V1,0]];for(let k=0;k<=cintre;k++)P.push([Vm+cos(PI*k/cintre),pied+sin(PI*k/cintre)]);P.push([V0,0]);for(const [r,y] of s>0?P.reverse():P)M.vert(-s*.02,y,r,-s,0,0,r,y,g.pierre,0,0,.5);for(let k=1;k<P.length-1;k++)M.tri(f,f+k,f+k+1)})
 for(let k=0;k<8;k++)coulisses.file.push(()=>{
  const M=new Mason();M.lots=[];for(let i=k*5;i<k*5+5;i++){
   reste(M,i);avec(M,i,()=>{if(i!==gateIndex)berceau(M,i);for(const s of [-1,1]){const j=(i+s+40)%40,ouverte=i!==gateIndex&&j!==gateIndex;tranche(M,i,s,ouverte);if(!ouverte&&i!==gateIndex)bouchon(M,i,s)}})}
  const G=M.geometry(),E=new Float32Array(M.n).fill(40);for(const [n0,n1,i] of M.lots)E.fill(i,n0,n1);G.setAttribute('sect',new T.BufferAttribute(E,1));const m=new T.Mesh(G,S.secteurs[0].murs[1]);m.receiveShadow=true;m.visible=false;m.userData.nom='coursive';land.add(m);coursive.blocs.push(m)})
 const eteindre=S.effacer;S.effacer=d=>{
  eteindre(d);let on=false;if(!outside&&!roam.active)for(let i=0;i<40&&!on;i++)on=S.vue[i]<.999
  for(const m of coursive.blocs)m.visible=on
  for(const l of gateLeaves)l.pivot.visible=S.vue[gateIndex]>.5
 }
}
//@@ lice.js
'use strict'
let piste=null
if(!R.software){
 const N=1024,ETENDUE=44,toile=()=>{const c=document.createElement('canvas');c.width=c.height=N;return c.getContext('2d',{willReadFrequently:true})},px=v=>(v/ETENDUE+.5)*N,U=N/ETENDUE
 piste={hauteur:toile(),eau:toile(),terre:toile(),pour:'',texture:null,humide(x,z){const d=this.texture?.image.data;return d&&hypot(x,z)<21?d[(floor(px(z))*N+floor(px(x)))*4+1]/255:0}}
 const gris=(v,a=1)=>`rgba(${v},${v},${v},${a})`,tache=(g,x,z,r,v,a)=>{const q=g.createRadialGradient(px(x),px(z),0,px(x),px(z),r*U);q.addColorStop(0,gris(v,a));q.addColorStop(1,gris(v,0));g.fillStyle=q;g.fillRect(px(x-r),px(z-r),2*r*U,2*r*U)}
 const orniere=(P,force)=>{const g=piste.hauteur;g.lineCap='round';g.lineJoin='round';for(const s of [-1,1])for(const [l,v,a] of [[.34,176,.4*force],[.17,74,.85*force]]){g.strokeStyle=gris(v,a);g.lineWidth=l*U;g.beginPath();P.forEach(([x,z],i)=>{const [x0,z0]=P[max(0,i-1)],[x1,z1]=P[min(P.length-1,i+1)],L=hypot(x1-x0,z1-z0)||1;g.lineTo(px(x+s*.52*(z1-z0)/L),px(z-s*.52*(x1-x0)/L))});g.stroke()}}
 const autre=piste.autre={pour:'',texture:null,faite:false,jeton:0},solsDe=quoi=>{const l0=layout;layout=quoi;try{return grounds()}finally{layout=l0}}
 piste.dessiner=()=>{if(piste.pour===layout)return;const pour=piste.pour;autre.jeton++;piste.pour=layout
  if(autre.faite&&autre.pour===layout){[piste.texture,autre.texture]=[autre.texture,piste.texture];autre.pour=pour;champs.uPiste.value=piste.texture;return}
  autre.pour='';autre.faite=false;etaler(tracerPiste(),'piste')}
 piste.preparer=function*(quoi){
  while(aisance.travaux.some(o=>o.nom==='piste'))yield 'attend';if(quoi===piste.pour||autre.faite&&autre.pour===quoi)return;const n=++autre.jeton;autre.pour=quoi;autre.faite=false
  for(const _ of tracerPiste(quoi,autre)){yield;if(autre.jeton!==n)return}yield;if(autre.jeton===n){R.initTexture(autre.texture);autre.faite=true}}
 function* large14(d){const {data:v,width:n}=(ciel.commun.uVoile.value.remplir?.()||ciel.commun.uVoile.value).image,X=new Float32Array(N);for(let i=0;i<N;i++)X[i]=(((i+.5)/N-.5)*ETENDUE*.043+8)*n-.5
  for(let y=0;y<N;y++){const b=X[y],j=Math.floor(b),q=b-j,A=(j%n)*n,B=((j+1)%n)*n;for(let x=0,o=y*N*4+3;x<N;x++,o+=4){const a=X[x],i=Math.floor(a),p=a-i,i0=i%n,i1=(i+1)%n,h=v[(A+i0)*4]*(1-p)+v[(A+i1)*4]*p;d[o]=h+(v[(B+i0)*4]*(1-p)+v[(B+i1)*4]*p-h)*q+.5}if(y%128===127)yield}}
 function* tracerPiste(quoi=layout,cible=piste){
  const {hauteur:H,eau:E,terre:S}=piste,moi={};piste.tient=moi;for(const g of [H,E,S])if(g.canvas.width!==N)g.canvas.width=g.canvas.height=N
  try{const r=dice(91),sols=solsDe(quoi),pondre=()=>{for(const g of [H,E,S])g.getImageData(0,0,1,1)};for(const [g,v] of [[H,128],[E,0],[S,128]]){g.globalCompositeOperation='source-over';g.fillStyle=gris(v);g.fillRect(0,0,N,N)}
  for(let i=0;i<420;i++){const a=r(tau),R=20*sqrt(r());tache(H,R*sin(a),R*cos(a),r(.2,1.1),r()<.5?100:158,.22);if(i%3===0)tache(S,R*sin(a),R*cos(a),r(.8,3),r()<.5?92:158,.2);if(i%35===34){pondre();yield}}
  let n=0;H.lineWidth=.035*U;for(let R=6.6;R<19.6;R+=.17){const a=r(tau),l=r(1.2,4.2);H.strokeStyle=gris(r()<.5?104:150,.3);H.beginPath();H.arc(N/2,N/2,R*U,a,a+l);H.stroke();if(++n%26===0){pondre();yield}}
  pondre();yield
  orniere([...Array(65)].map((_,i)=>{const a=i*tau/64,R=15.15+.28*sin(a*3);return [R*sin(a),R*cos(a)]}),.75);pondre();yield;orniere([...Array(34)].map((_,i)=>{const a=2.2+i*.1,R=14.2+.5*sin(a*2);return [R*sin(a),R*cos(a)]}),.5);pondre();yield
  for(let k=0;k<4;k++){const g0=gateAngle+k*PI/2,P=[];for(let i=0;i<=14;i++){const u=i/14,a=g0+(k%2?-1:1)*.95*u*u,R=mix(20.6,15.2,ease(u*1.05));P.push([R*sin(a),R*cos(a)])}orniere(P,1);pondre();yield}
  H.fillStyle=gris(80,.6);for(let i=0;i<230;i++){const a=i*.0545,R=17.1+.35*(i%2)+r(-.1,.1);H.beginPath();H.ellipse(px(R*sin(a)),px(R*cos(a)),.1*U,.13*U,-a,0,tau);H.fill()}
  for(const h of tribunes.fontaines){const p=(R,s)=>[R*sin(h)+s*cos(h),R*cos(h)-s*sin(h)];for(const [R,s,q,v,a] of [[19.5,0,3.1,150,.8],[19.4,.3,2.1,215,.9],[19.2,-.3,1.15,255,1],[18.5,.7,.8,250,.9],[18.7,-1.1,.55,240,.8],[17.4,.2,1.3,140,.6]])tache(E,...p(R,s),q,v,a);tache(H,...p(19.1,0),1.5,84,.7);pondre();yield}
  {const q=S.createRadialGradient(N/2,N/2,18.2*U,N/2,N/2,20.9*U);q.addColorStop(0,gris(60,0));q.addColorStop(1,gris(40,.72));S.fillStyle=q;S.fillRect(0,0,N,N)}
  pondre();yield;tache(S,0,0,6.5,172,.5);pondre();yield
  S.save();S.translate(N/2,N/2);S.filter='blur(7px)';for(const pad of sols){const s=pad.side,u0=pad.deck?0:pad.start+.5,u1=pad.deck?pad.start:pad.end,w=pad.width+.18;S.fillStyle=gris(36,.62);S.beginPath();pad.axis==='x'?S.rect(s*u0*U,-w*U,s*(u1-u0)*U,2*w*U):S.rect(-w*U,s*u0*U,2*w*U,s*(u1-u0)*U);S.fill()}S.filter='none';S.restore()
  for(const pad of sols){const u=(pad.deck?pad.start+.7:pad.start-.7)*pad.side;tache(S,...(pad.axis==='x'?[u,0]:[0,u]),2.1,176,.5)}
  pondre();yield
  const t=cible.texture??=new T.DataTexture(new Uint8Array(N*N*4).fill(255),N,N,T.RGBAFormat),d=t.image.data
  for(const [g,c] of [[H,0],[E,1],[S,2]])for(let y=0;y<N;y+=64){const v=g.getImageData(0,y,N,64).data,o=y*N*4+c;for(let i=0;i<v.length;i+=4)d[o+i]=v[i];yield}
  if(!cible.large){cible.large=true;yield* large14(d)}
  t.minFilter=T.LinearMipmapLinearFilter;t.magFilter=T.LinearFilter;t.generateMipmaps=true;t.anisotropy=min(8,R.capabilities.getMaxAnisotropy());t.needsUpdate=true
  }finally{if(piste.tient===moi)for(const g of [H,E,S])g.canvas.width=g.canvas.height=1}
 }
 const grainSable=new T.TextureLoader().load('sable.webp');grainSable.wrapS=grainSable.wrapT=T.MirroredRepeatWrapping;grainSable.colorSpace=T.SRGBColorSpace;grainSable.anisotropy=min(8,R.capabilities.getMaxAnisotropy())
 const matiere=new T.MeshLambertMaterial({color:0xffffff}),champs={uParois:airs.uParois,uPare:airs.uPare,uMoyP:airs.uMoyP,uPiste:{value:null},uSable:{value:grainSable},uMiroir:{value:mirrorSky},uTime:airs.uTime,uPres:{value:0},uChoc29:airs.uChoc29={value:new T.Vector4(0,0,0,0)},uChocB29:airs.uChocB29={value:new T.Vector4(0,0,0,0)}};piste.pres=champs.uPres
 matiere.onBeforeCompile=s=>{
  Object.assign(s.uniforms,ciel.commun,champs)
  s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nattribute vec2 plat29;varying vec3 vLieu,vNo29;varying float vNue;uniform sampler2D uVoile;uniform vec2 uVent;uniform float uOmbre;').replace('#include <project_vertex>','#include <project_vertex>\nvLieu=(modelMatrix*vec4(transformed,1.)).xyz;if(plat29.x!=0.)vLieu.xz=plat29;vNo29=mat3(modelMatrix)*normal;vNue=uOmbre<.01?1.:1.-uOmbre*smoothstep(.47,.64,textureLod(uVoile,(vLieu.xz-uVent)*.0088,0.).r);')
  s.fragmentShader=s.fragmentShader.replace('#include <common>',`#include <common>
   varying vec3 vLieu,vNo29;varying float vNue;${layered?'precision highp sampler2DArray;uniform sampler2DArray uParois;uniform float uPare,uMoyP[10];':''}uniform sampler2D uPiste,uSable;uniform samplerCube uMiroir;uniform float uTime,uPres;uniform vec4 uChoc29,uChocB29;${ciel.glsl}
   // Incrustations de pierre : couleur, présence et joint, calculés au trait près.
   float dans(float x,float a,float b,float e){return smoothstep(a-e,a+e,x)*smoothstep(b+e,b-e,x);}
   void incruste(vec2 p,float r,float e,out vec3 c,out float m,out float j){
    c=vec3(0.);m=0.;j=0.;const vec3 ivoire=vec3(.86,.70,.45),brique=vec3(.47,.17,.075),ocre=vec3(.62,.30,.11),ardoise=vec3(.13,.17,.25);
    if(r<3.7){float k=atan(p.x,p.y)*24./6.2831853; // le disque, le soleil, l'anneau : chacun dans sa couronne, un seul se calcule
     if(r<1.15){float u=k*.5+.25*step(.62,r),z=floor(u),q=u-z,disque=smoothstep(1.06+e,1.06-e,r);c=(mod(z,2.)<.5?ocre*1.18:ivoire*.92)*disque;m=disque;j=disque*max(smoothstep(e+.012,.004,min(q,1.-q)*6.2831853*r/12.)*step(.2,r),smoothstep(e+.012,.004,abs(r-.62)));}
     else if(r<2.84){float i=floor(k+.5),d=(k-i)*6.2831853*r/24.,bout=mod(i,2.)<.5?2.7:2.18,w=.168*(1.-(r-1.3)/(bout-1.3)),creux=.168*(1.55-r)/.25;
      float rayon=dans(r,1.3,bout,e)*smoothstep(e,-e,abs(d)-w)*smoothstep(-e,e,abs(d)-creux),fond=dans(r,1.24,2.76,e)*(1.-rayon);c=(d>0.?ocre:ivoire)*rayon+ardoise*fond;m=max(rayon,fond);}
     else{float k2=k*2.,z=floor(k2),f=k2-z,b=dans(r,2.92,3.34,e),los=abs((fract(k+.5)-.5)*6.2831853*r/24.)+abs(r-3.13);c=mix((mod(z,2.)<.5?brique:ocre)*b,ivoire*1.08,b*smoothstep(e,-e,los-.13));m=b;j=b*smoothstep(e+.013,.004,min(f,1.-f)*6.2831853*r/48.);}
     float l=smoothstep(.045+e,.045-e,min(abs(r-1.15),min(abs(r-2.84),abs(r-3.42))));c=mix(c,ivoire,l);m=max(m,l);
    }else if(r>5.8&&r<6.2){float l=dans(r,5.9,6.06,e);c=ocre;m=l;}
    else if(r>16.3&&r<18.4){float a=atan(p.x,p.y),k=a*96./6.2831853,f=fract(k),b=dans(r,16.62,17.9,e);c=mod(floor(k),2.)<.5?ocre*.9:ivoire*.78;m=b;j=b*smoothstep(e+.02,.006,min(f,1.-f)*6.2831853*r/96.);float l=max(dans(r,16.46,16.6,e),dans(r,17.92,18.06,e));c=mix(c,ivoire,l);m=max(m,l);j=max(j,smoothstep(e+.016,.004,abs(r-16.61))+smoothstep(e+.016,.004,abs(r-17.91)));}
   }
   // Ce qu'un dernier coup a laissé dans le sol (onde-choc.js). x : la neige et le sable soufflés ; y : le creux d'une longue fente ; z : la neige repoussée au bord. px : la largeur d'un point de l'écran, au sol.
   vec3 choc29(vec2 P,float px){vec2 q=P-uChoc29.xy;float d=length(q);if(d>max(uChocB29.x,uChocB29.y*1.7)||d>uChoc29.z)return vec3(0.);
    float a=atan(q.x,q.y)/6.2831853+uChocB29.z,front=smoothstep(uChoc29.z,uChoc29.z-.7,d),L=max(.001,uChocB29.y)*(.42+1.05*textureLod(uVoile,vec2(a*2.,.37),0.).r),x=d+(textureLod(uVoile,vec2(a*9.,d*.05+.1),0.).g-.5)*L*.8,f=0.;
    if(d<uChocB29.x)for(int k=0;k<2;k++){float g=float(k),N=k==0?9.:14.,s=a*N+g*.5,i=floor(s),j=mod(i,N),h=fract(sin(j*12.9898+g*4.1+uChocB29.z*7.)*43758.5453),l=uChocB29.x*(k==0?.55+.45*fract(h*57.31):.26+.26*fract(h*57.31));if(d<l){
      float w=textureLod(uVoile,vec2(j*.137+h,d*.16),0.).r-.5,c=abs((s-i-.5-(h-.5)*.5)*6.2831853/N*d-w*1.1*smoothstep(.4,2.8,d)),e=(k==0?.036:.019)*(1.-d/l)*(.55+.9*textureLod(uVoile,vec2(d*.9,h),0.).g)+.002,E=max(e,px*.7);f=max(f,smoothstep(E,E*.2,c)*smoothstep(l,l*.9,d)*min(1.,e/E*1.3));}}
    return vec3(smoothstep(L,L*.42,x)*front,f*front,smoothstep(.28,.0,abs(x/L-1.12))*front)*uChoc29.w;}
   // Le relief du sol en un lieu, pour lui-même : les mêmes formes que plus bas, et deux grains plus fins que l'on ne voit que de près.
   // Là où la neige s'arrête, deux points voisins ne suivent pas le même chemin : la finesse de chaque image se donne alors à la main. Sans neige, l'appareil la trouve tout seul, et plus vite.
   #define SOUS9 false
   vec4 lu9(sampler2D t,vec2 u,vec2 X,vec2 Y){if(SOUS9)return textureGrad(t,u,X,Y);return texture2D(t,u);}
   ${layered?'vec4 lus9(highp sampler2DArray t,vec3 u,vec2 X,vec2 Y){if(SOUS9)return textureGrad(t,u,X,Y);return texture(t,u);}':''}
   float relief29(vec2 P){float r=length(P),f=0.;vec2 X=dFdx(P),Y=dFdy(P);vec4 s=texture2D(uPiste,P/44.+.5),b=texture2D(uVoile,P*.31);const vec3 g3=vec3(.32,.54,.14);vec3 choc=uChoc29.w>0.?choc29(P,.002):vec3(0.);/*neige28*/
    ${layered?`if(uPare>.5){f=(lus9(uParois,vec3(P/2.8,8.),X/2.8,Y/2.8).a-.45)*.8+(lus9(uParois,vec3(vec2(P.y*.62-P.x*.78,P.x*.62+P.y*.78)/6.7+.41,8.),X/6.7,Y/6.7).a-.45)*.55+(lus9(uParois,vec3(P/.97+.2,8.),X/.97,Y/.97).a-.45)*.24;}`:''}
    float g=dot(lu9(uSable,P*.159,X*.159,Y*.159).rgb,g3)+dot(lu9(uSable,P*.61+.37,X*.61,Y*.61).rgb,g3)*.6+dot(lu9(uSable,P*2.1+.11,X*2.1,Y*2.1).rgb,g3)*.22,inc,jo;vec3 c;incruste(P,r,.007,c,inc,jo);inc*=1.-.9*(1.-.75*choc.x)*smoothstep(.50,.74,b.r*.55+.1+s.r*.28+(r>16.?.07:-.03));
    float h=(s.r-.5)*.15+f*.034*(1.-inc)+g*.016*(1.-inc)-jo*inc*.012+inc*.008;/*neige29*/return h-.060*choc.y;}`)
  .replace('#include <color_fragment>',`#include <color_fragment>
   vec2 P=vLieu.xz,dPx=dFdx(P),dPy=dFdy(P);float rayon=length(P),pas=.75*length(abs(dPx)+abs(dPy)),loin=length(vViewPosition);vec4 sol=texture2D(uPiste,P/44.+.5),bru=texture2D(uVoile,P*.31);vec2 bru2=vec2(sol.a,.5); // sol.a : le même bruit, très large, déjà dans la piste
   float mouille=clamp(sol.g*1.12+(bru.r-.5)*.5*step(.02,sol.g),0.,1.),flaque=smoothstep(.80,.88,mouille);
   vec3 choc=uChoc29.w>0.?choc29(P,pas):vec3(0.);float foulee=0.,inc=0.,relief=0.;vec2 pente31=vec2(0.); // pente31 : une pente lue dans sa carte, et non d'un point de l'écran à son voisin
  bool nu9=true; // nu9 : du sable ou de la pierre se voit ici. Sous une neige pleine, rien de tout cela ne se lit ni ne se calcule (neige.js)
   /*neige0*/
   if(nu9){float grainS=dot(lu9(uSable,P*.159,dPx*.159,dPy*.159).rgb,vec3(.32,.54,.14)),fin=.452,net=0.;vec3 foule=vec3(1.);vec4 cail=vec4(0.);
   // Le sable foulé (parements.js) : grains, graviers de trois couleurs, pas et griffures, lus à deux échelles pour qu'aucune trace ne revienne.
   ${layered?`if(uPare>.5){net=1.-smoothstep(.006,.030,pas);vec4 f1=lus9(uParois,vec3(P/2.8,8.),dPx/2.8,dPy/2.8),f2=lus9(uParois,vec3(vec2(P.y*.62-P.x*.78,P.x*.62+P.y*.78)/6.7+.41,8.),vec2(dPx.y*.62-dPx.x*.78,dPx.x*.62+dPx.y*.78)/6.7,vec2(dPy.y*.62-dPy.x*.78,dPy.x*.62+dPy.y*.78)/6.7);
    float grains=f1.r/uMoyP[8],loinS=f2.r/uMoyP[8];fin=.452+(grains-1.)*.55;
    foule=(grains*(.70+.30*loinS)*(.86+.26*clamp(bru.a*1.25-.135,0.,1.)))*(vec3(1.05,.98,.90)+vec3(-.10,.02,.18)*(clamp(bru.b*.6-.14,0.,.6)+f2.b*.4));
    cail=vec4((f1.b<.4?vec3(.52,.44,.34):f1.b<.72?vec3(.66,.50,.32):vec3(.40,.21,.12))*(.5+.8*f1.r),smoothstep(.30,.62,f1.g)*net*.8);
    foulee=(f1.a-.45)*net*.8+(f2.a-.45)*.55;}else `:''}fin=dot(lu9(uSable,P*.61+.37,dPx*.61,dPy*.61).rgb,vec3(.32,.54,.14));
   float clarS=clamp(1.65*grainS+.8*fin-.1174,.55,1.42)*(.80+.36*bru2.r)*(.42+.92*sol.b)*(1.-.30*smoothstep(.49,.27,sol.r))*(1.+.13*smoothstep(.53,.68,sol.r)),pasS=1.+.26*foulee;
   vec3 sableC=vec3(.715,.425,.185)*foule*(clarS*pasS);if(cail.a>0.)sableC=mix(sableC,cail.rgb*pasS,cail.a);
   vec3 pierreI,dallage=vec3(0.),c9;float joint,pierreR=0.,inc9,jo9;incruste(P,rayon,pas,pierreI,inc,joint);incruste(P,rayon,max(.012,pas*2.8),c9,inc9,jo9); // inc9, jo9 : les mêmes pierres aux bords plus larges, pour leur relief. Un bord d'un seul point se lisait en petits carrés, comme une corde
   // Le sable a mangé les bords et comble les joints : la pierre affleure par endroits. Ailleurs, elle ne se calcule pas.
   if(inc>.002||inc9>.002){
    float recouvert=1.-.9*(1.-.75*choc.x)*smoothstep(.50,.74,bru.r*.55+bru2.g*.2+sol.r*.28+(rayon>16.?.07:-.03));inc*=recouvert;inc9*=recouvert;
    dallage=pierreI*(.80+.42*lu9(uVoile,P*.9,dPx*.9,dPy*.9).g)*mix(.93,1.1,bru.a);${layered?`if(uPare>.5){vec4 t=lus9(uParois,vec3(P/1.45,0.),dPx/1.45,dPy/1.45);dallage*=pow(t.r/uMoyP[0],1.4);dallage=mix(dallage,sableC*.8,smoothstep(.45,.30,t.a)*.6);pierreR=(t.a-.5)*.010*net;}`:''}} // poli par les bottes, le sable resté dans les creux
   diffuseColor.rgb=mix(sableC,dallage,inc*.93);diffuseColor.rgb*=mix(1.,.46,smoothstep(.0,.62,mouille));diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.13,.14,.12),flaque*.55);diffuseColor.rgb*=1.-.86*choc.y;
   relief=(sol.r-.5)*.15+foulee*.034*(1.-inc9)+(grainS+fin*.6)*.016*(1.-inc9)-jo9*inc9*.012+inc9*.008+pierreR*inc;}
   relief=mix(relief,(sol.r-.5)*.01,flaque);relief-=.060*choc.y;`)
  .replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
   // Le sable est plat : son relief penche la normale du monde (NmS), sans passer par la vue ; le miroir des flaques s'en ressert.
   vec3 NmS=vec3(0.,1.,0.);{float force=clamp(1.3-loin/24.,.0,1.);if(uPres>.5){const float e=.0055;float h0=relief29(P);vec2 dh=vec2(relief29(P+vec2(e,0.))-h0,relief29(P+vec2(0.,e))-h0)/e*(1.-.9*flaque);NmS=normalize(vec3(-dh.x,0.,-dh.y)+vNo29);normal=mat3(viewMatrix)*NmS;}else if(force>0.){vec2 dh=(vec2(dFdx(relief),dFdy(relief))+vec2(dot(pente31,dPx),dot(pente31,dPy)))*force;float det=dPx.y*dPy.x-dPx.x*dPy.y;NmS=normalize(vec3(dh.x*dPy.y-dh.y*dPx.y,det,dh.y*dPx.x-dh.x*dPy.x)*sign(det));NmS=normalize(NmS+vNo29-vec3(0.,1.,0.));normal=mat3(viewMatrix)*NmS;}}`)
  .replace('#include <opaque_fragment>',`
   // Vu de haut, un sable à peine humide ne renvoie rien : ni normale, ni miroir à calculer.
   if(mouille>.12||inc>.1){vec3 regard=normalize(vLieu-cameraPosition);float ras0=1.-abs(regard.y);ras0*=ras0;ras0=min(1.,ras0*ras0*1.6);
   if(flaque>.01||mouille*(.10+.9*ras0)>.12||inc*ras0>.1){vec3 Nm=normalize(mix(NmS,vec3(0.,1.,0.),flaque*.9));if(flaque>.01)Nm=normalize(Nm+vec3(sin(P.x*9.+uTime*2.1)+sin(P.y*13.-uTime*1.7),0.,cos(P.y*10.-uTime*1.9)+sin(P.x*12.+uTime*2.3))*.011*flaque);
    float rasant=pow(1.-clamp(dot(-regard,Nm),0.,1.),4.);vec3 rebond=reflect(regard,Nm);float brille=mouille*mix(.10,.92,flaque);
    if(brille*(.10+.9*rasant)>.012||brille>.12){vec3 image=textureCube(uMiroir,vec3(-rebond.x,rebond.yz),mix(3.6,.6,flaque)).rgb;outgoingLight=mix(outgoingLight,image,clamp(brille*(.10+.9*rasant),0.,.92));outgoingLight+=vec3(1.,.86,.62)*pow(max(0.,dot(rebond,uSoleil)),mix(40.,420.,flaque))*brille*mix(.35,1.6,flaque);}
    outgoingLight+=vec3(1.,.9,.7)*pow(max(0.,dot(rebond,uSoleil)),18.)*rasant*inc*.10;}}
   outgoingLight*=vNue;
   #include <opaque_fragment>`)
 }
 const sable=new T.Mesh(new T.CircleGeometry(21.2,72).rotateX(-PI/2),matiere);sable.receiveShadow=true;sable.userData.sand=true;land.add(sable);piste.sol=sable
 coulisses.file.push(()=>{if(piste.pour===layout){champs.uPiste.value=piste.texture;return}piste.pour=layout;const g=tracerPiste(),pas=()=>{if(g.next().done)champs.uPiste.value=piste.texture;else coulisses.file.unshift(pas)};pas()})
 listeners.push((name,e)=>{if(name==='round'&&coulisses.pret)piste.dessiner();if(name==='mirror')champs.uMiroir.value=e.on?null:mirrorSky})
}

const terrasses={}
if(!R.software){
 const {miel,miel2,pale,chene,chene2,azurT,gueules,or}=tribunes.outils.couleurs,g=grain,noir=0x2c1e1a
 const poteau=(M,x,z,h,w=.24,c=chene)=>{M.box(x,h/2,z,w,h,w,c,g.bois,{skip:'u',fade:.62});M.box(x,h+.03,z,w+.1,.08,w+.1,or,0);M.lathe(x,h+.07,z,[[w*.42,0],[w*.5,.07],[w*.2,.17],[0,.21]],or,0,7)}
 const embleme=(M,x,y,z,ry,w,h,c)=>M.at(x,y,z,ry,()=>{craft.banner(M,0,0,w,h,c,m=>{const s=w*.8,q=s*.3,b=-s*.1;m.sheet([...Array(8)].map((_,i)=>{const a=-PI/2+PI*i/7;return [q*sin(a),b+q*cos(a),-.02,.015]}),or,0);for(let i=-2;i<=2;i++){const a=i*.62,p=(r,x)=>[r*sin(a)+x*cos(a),b+r*cos(a)-x*sin(a),-.02,.015];m.sheet([p(s*.38,-s*.05),p(s*.38,s*.05),p(s*.6,s*.09),p(s*.6,-s*.09)],or,0)}},.015)})
 const joue=(M,a,b,w,h,c,l,k=.62)=>{for(const f of [-1,1])M.sheet([[a,0,f*w,0,k],[b,0,f*w,0,k],[b,h-.06,f*w,0,1],[a+.12,.02,f*w,0,.9]],c,l)}
 terrasses.charpente=(M,pad)=>{
  const {start:a,top:b,end:e,width:w,height:h,side:s}=pad,c=s>0?azurT:gueules,pente=Math.atan(h/(b-a)),L=hypot(b-a,h),m=(b+e)/2,l=e-b
  M.box(m,.14,0,l+.18,.28,2*w+.18,miel2,g.dalle,{skip:'u',fade:.6});M.box(m,h/2-.03,0,l-.02,h-.16,2*w-.2,noir,0,{skip:'u'})
  for(const f of [-1,1]){
   for(const x of [b+.1,m,e-.1])M.box(x,h/2+.1,f*(w-.06),.2,h-.2,.2,chene,g.bois,{skip:'tu',fade:.7})
   for(const x of [(b+m)/2+.05,(m+e)/2-.05])for(const q of [-1,1])M.box(x,h/2+.06,f*(w-.03),.12,hypot(l/2-.2,h-.5),.08,chene2,g.bois,{rz:q*atan2(l/2-.25,h-.5),skip:'tu'})
   M.box(m,h-.2,f*(w-.01),l+.12,.2,.16,chene2,g.bois);M.box(m,.36,f*(w-.02),l+.04,.12,.14,chene2,g.bois)
  }
  for(const z of [-w+.1,-w/2,0,w/2,w-.1])M.box(e-.06,h/2+.1,z,.2,h-.2,.18,chene,g.bois,{skip:'tu',fade:.7});for(let i=0;i<4;i++)for(const q of [-1,1])M.box(e-.02,h/2+.06,-w+.1+(i+.5)*(w-.1)/2,.08,hypot((w-.1)/2-.2,h-.5),.11,chene2,g.bois,{rx:q*atan2((w-.1)/2-.2,h-.5),skip:'tu'})
  M.box(e+.01,h-.2,0,.16,.2,2*w+.1,chene2,g.bois)
  const n=9;for(let i=0;i<n;i++)M.box(b+l*(i+.5)/n,h-.055,0,l/n-.018,.11,2*w-.02,[0xc08a55,0xb27c49,0xcb9660][i*7%3],g.bois,{skip:'u'});for(const f of [-1,1])M.box(m,h+.012,f*(w-.07),l,.03,.09,or,0,{skip:'u'});M.box(e-.06,h+.012,0,.09,.03,2*w,or,0,{skip:'u'})
  const r=13;for(let i=0;i<r;i++){const u=(i+.5)/r,x=mix(a,b,u);M.box(x,h*u-.055*cos(pente),0,L/r-.016,.11,2*w-.16,[0xb98350,0xc28c58,0xad7746][i*5%3],g.bois,{rz:pente,skip:'u'});if(i%2)M.box(x,h*u+.012,0,.07,.045,2*w-.5,chene,g.bois,{rz:pente,skip:'u'})}
  joue(M,a+.05,b,w-.16,h,0x6a452c,g.planche);for(const f of [-1,1]){M.box((a+b)/2,h/2-.02,f*(w-.07),L+.04,.2,.14,chene,g.bois,{rz:pente});M.box((a+b)/2,h/2+.095,f*(w-.07),L,.03,.1,or,0,{rz:pente,skip:'u'});for(const u of [.42,.72])M.box(mix(a,b,u),h*u/2,f*(w-.1),.16,h*u,.16,chene,g.bois,{skip:'tu',fade:.7})}
  for(const f of [-1,1])for(const x of [b+.08,e-.08])poteau(M,x,f*(w+.02),h+.02);for(const f of [-1,1]){embleme(M,m,h-.32,f*(w+.1),f>0?PI:0,1.05,.86,c)}embleme(M,e+.12,h-.32,0,-PI/2,1.25,.92,c)
 }
 terrasses.pierre=(M,pad)=>{
  const {start:a,top:b,end:e,width:w,height:h,side:s}=pad,c=s>0?azurT:gueules,m=(b+e)/2,l=e-b,L=hypot(b-a,h),pente=Math.atan(h/(b-a)),n=15
  M.box(m,.2,0,l+.24,.4,2*w+.24,miel2,g.dalle,{skip:'u',fade:.58});M.box(m,h/2,0,l,h-.12,2*w,miel,g.pierre,{skip:'tu',fade:.72});M.box(m,h-.16,0,l+.2,.2,2*w+.2,pale,g.dalle,{skip:'u'})
  const niche=(x,z,ry,R)=>M.at(x,0,z,ry,()=>{const t=.98;M.sheet([[R,.4,-.02],[-R,.4,-.02],...[...Array(9)].map((_,k)=>{const v=-PI/2+PI*k/8;return [R*sin(v),t+R*cos(v),-.02]})],noir,0,{single:true});M.at(0,t,0,0,()=>arc8(M,R-.01,.28,-.13,-.02,0,{tons:[miel2,pale],couche:g.dalle,clef:.05,avance:.05}));for(const f of [-1,1])M.box(f*(R+.12),.69,-.05,.24,.58,.14,pale,g.dalle,{skip:'bu'});for(let k=-1;k<=1;k++)M.box(k*R*.5,.4+(t-.4+R*sqrt(1-k*k*.25))/2,-.06,.045,t-.4+R*sqrt(1-k*k*.25),.045,iron,0,{skip:'btu'});M.box(0,.95,-.07,2*R,.05,.04,iron,0,{skip:'b'})})
  for(const f of [-1,1])niche(m,f*w,f>0?PI:0,.62);for(const z of [-w*.55,w*.55])niche(e,z,-PI/2,.58);embleme(M,e+.05,h-.34,0,-PI/2,.92,1.12,c)
  for(const f of [-1,1])for(let j=0;j<5;j++)for(const x of [b,e])M.box(x,.5+j*.36,f*w,.3+.14*(j%2),.33,.3+.14*(1-j%2),pale,g.dalle)
  for(let i=0;i<4;i++)for(let j=0;j<8;j++)M.box(b+l*(i+.5)/4,h-.05,-w+2*w*(j+.5)/8,l/4-.014,.1,w/4-.014,[0xe4c79b,0xd6b586,0xeed5ad][(i*3+j*5)%3],g.dalle,{skip:'u',soft:0})
  for(let i=0;i<n;i++){const u=(i+1)/n,x0=mix(a,b,i/n),x1=mix(a,b,u),y=h*(i+.5)/n;M.box((x0+x1)/2,y/2,0,(b-a)/n+.02,y,2*w-.44,i%2?0xe2c496:0xd3b182,g.dalle,{skip:'bu',fade:.9});M.box(x0+.02,y-.017,0,.07,.07,2*w-.4,pale,g.dalle,{skip:'bu'})}
  joue(M,a-.1,b,w-.02,h,miel,g.pierre);for(const f of [-1,1]){M.box((a+b)/2,h/2+.0,f*(w-.11),L+.06,.17,.24,pale,g.dalle,{rz:pente});M.sheet([[a-.1,0,f*(w-.22)],[b,0,f*(w-.22)],[b,h,f*(w-.22)]],miel,g.pierre);M.lathe(a-.12,0,f*(w-.11),[[.22,0],[.22,.1],[.15,.16],[.13,.42],[.2,.5],[.2,.56],[0,.62]],pale,g.dalle,8)}
  for(const f of [-1,1]){M.lathe(e-.12,h,f*(w-.12),[[.17,0],[.17,.06],[.1,.12],[.14,.26],[.05,.36],[0,.4]],pale,g.dalle,8);M.lathe(b+.02,h,f*(w-.12),[[.17,0],[.17,.06],[.1,.12],[.14,.26],[.05,.36],[0,.4]],pale,g.dalle,8)}
 }
 terrasses.matiere=cityMaterial();{const m=terrasses.matiere,base=m.onBeforeCompile;m.customProgramCacheKey=()=>'terrasses';m.onBeforeCompile=s=>{base?.(s);Object.assign(s.uniforms,ciel.commun);s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vLieu;').replace('#include <project_vertex>','#include <project_vertex>\nvLieu=(modelMatrix*vec4(transformed,1.)).xyz;');s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vLieu;'+ciel.glsl).replace('#include <opaque_fragment>','outgoingLight*=nuage(vLieu.xz);\n#include <opaque_fragment>')}}
 for(const pad of platforms)coulisses.file.push(()=>{const M=new Mason(),q=group(land);M.at(0,0,0,pad.axis==='x'?(pad.side>0?0:PI):(pad.side>0?-PI/2:PI/2),()=>terrasses[pad.axis==='x'?'charpente':'pierre'](M,pad));M.build(q,{material:terrasses.matiere});pad.structure=q;q.visible=inPlace(pad)&&!(layout in dressing)})
 habiller=m=>{
  const q=m.geometry;if(!layered||q.attributes.uvw)return;const P=q.attributes.position,Q=q.attributes.normal,K=q.attributes.color,n=P.count,U=new Float32Array(n*3),F=new Float32Array(n*2),c=new T.Color(),o={},lit=(A,i)=>[A.getX(i),A.getY(i),A.getZ(i)],fois=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2];let num=0
  for(let i=0;i<n;i++){
   if(i+24<=n&&[0,8,16].every(k=>fois(lit(Q,i+k),lit(Q,i+k+4))<-.99)&&abs(fois(lit(Q,i),lit(Q,i+8)))<.01){
    c.setRGB(K.getX(i),K.getY(i),K.getZ(i)).getHSL(o,T.SRGBColorSpace)
    if(o.h>.03&&o.h<.135&&o.l>.16&&!((o.l>.59||o.l>.57&&o.s<.52)&&o.s<.82)&&!(o.s>.8&&o.l>.5)){
     const A=[0,8,16].map(k=>lit(Q,i+k)),m=[0,0,0];for(let k=0;k<24;k++)lit(P,i+k).forEach((v,j)=>m[j]+=v/24)
     const h=A.map((a,k)=>abs(fois(lit(P,i+k*8).map((v,j)=>v-m[j]),a))),L=h.indexOf(max(...h)),scie=h[L]>1.2*min(...h);num=(num+47)%128
     for(let f=0;f<6;f++){const a=f>>1,b=scie&&a===L,x=b||a===L?(a+1)%3:L,y=3-a-x,l=b?g.bout:g.bois;for(let k=0;k<4;k++){const j=i+f*4+k,p=lit(P,j).map((v,e)=>v-m[e]);U[j*3]=(fois(p,A[x])+num*.618034%1*3)/1.5;U[j*3+1]=(fois(p,A[y])+num*.414214%1*3)/1.5;U[j*3+2]=l+(num+128*(o.l>.42?0:2)+.5)/512*.9-.45;F[j*2]=-(min(2047,Math.round(h[x]*64))*4096+min(4095,Math.round(h[y]*512))+1)}}
     i+=23;continue}
    if(o.h>.03&&o.h<.135&&(o.l>.59||o.l>.57&&o.s<.52)&&o.s<.82){
     const A=[0,8,16].map(k=>lit(Q,i+k)),m=[0,0,0];for(let k=0;k<24;k++)lit(P,i+k).forEach((v,j)=>m[j]+=v/24);const h=A.map((a,k)=>abs(fois(lit(P,i+k*8).map((v,j)=>v-m[j]),a)));num=(num+47)%128
     for(let f=0;f<6;f++){const a=f>>1;let x=(a+1)%3,y=(a+2)%3;const X=abs(A[x][1]),Y=abs(A[y][1]);if(X>Y+.01||abs(X-Y)<=.01&&h[y]>h[x])[x,y]=[y,x];const w=A[y][1]<0?-1:1
      for(let k=0;k<4;k++){const j=i+f*4+k,p=lit(P,j).map((v,e)=>v-m[e]);U[j*3]=fois(p,A[x])/3.6;U[j*3+1]=w*fois(p,A[y])/3.6;U[j*3+2]=g.dalle+((num||1)+.5)/512*.9-.45;F[j*2]=-(min(2047,Math.round(h[x]*64))*4096+min(4095,Math.round(h[y]*512))+1)}}
     i+=23;continue}}
   const x=P.getX(i),y=P.getY(i),z=P.getZ(i),a=abs(Q.getX(i)),b=abs(Q.getY(i)),d=abs(Q.getZ(i));c.setRGB(K.getX(i),K.getY(i),K.getZ(i)).getHSL(o,T.SRGBColorSpace)
   const jaune=o.h>.03&&o.h<.135,clair=o.l>.59||o.l>.57&&o.s<.52,l=!jaune?(o.l<.16?0:g.toile):clair&&o.s<.82?g.dalle:o.s>.8&&o.l>.5?0:g.bois,k=1/grainSize[l],[u,v]=b>a&&b>d?[z,x]:a>d?[z,y]:[x,y];U[i*3]=u*k;U[i*3+1]=v*k;U[i*3+2]=l}
  q.setAttribute('uvw',new T.BufferAttribute(U,3));q.setAttribute('fx',new T.BufferAttribute(F,2));m.material=terrasses.matiere
 }
 for(const k in dressing)dressing[k].g?.traverse(o=>{if(o.isMesh&&!o.isInstancedMesh)habiller(o)})
 const M=new Mason(),panse=[[.31,0],[.361,.14],[.391,.3],[.4,.48],[.391,.66],[.361,.82],[.315,.96]],galbe=h=>{const i=max(0,panse.findIndex(q=>q[1]>=h)-1),[r,u]=panse[i],[s,v]=panse[i+1];return mix(r,s,(h-u)/(v-u))}
 for(let i=0;i<15;i++)M.lathe(0,-.48,0,panse,[0xb0733f,0xa1663a,0xbc7e49,0xa86c3c][(i*7+(i>8?1:0))%4],g.bois,2,{from:tau*(i+.03)/15,arc:tau*.94/15,fade:.7})
 M.lathe(0,-.48,0,[[.302,.01],[.381,.3],[.391,.48],[.381,.66],[.306,.95]],0x3d2616,0,15);M.lathe(0,-.48,0,[[.315,.96],[.281,.96],[.281,.9]],0x8a5a34,0,30);M.lathe(0,-.48,0,[[.28,.05],[.28,0],[.31,0]],0x6d4526,0,30)
 M.disc(0,.432,0,.285,0xa06a3b,g.planche,30);M.disc(0,-.44,0,.285,0x7d5030,g.planche,15,-1)
 for(const y of [-.37,-.17,.17,.37]){const b=galbe(y+.446),h=galbe(y+.514);M.lathe(0,y,0,[[b-.008,-.037],[b+.014,-.027],[h+.014,.027],[h-.008,.037]],0x55505a,0,30)}
 const futs=new T.InstancedMesh(M.geometry(),stoneWork??=cityMaterial(),barrels.length);futs.castShadow=futs.receiveShadow=true;futs.frustumCulled=false;world.add(futs)
 const D=new Mason();D.color(0);{const n0=D.n;D.vert(0,0,0,0,1,0,0,0,0);for(let i=0;i<=20;i++){const a=tau*i/20;D.vert(.62*sin(a),0,.62*cos(a),0,1,0,0,0,0)}for(let i=0;i<20;i++)D.tri(n0,n0+i+1,n0+i+2)}
 {const n0=D.n;D.color(0xffeb84);for(let i=0;i<=56;i++){const a=tau*i/56;for(const r of [.572,.612])D.vert(r*sin(a),.012,r*cos(a),0,1,0,0,0,0)}for(let i=0;i<56;i++){const k=n0+i*2;D.tri(k,k+1,k+2);D.tri(k+1,k+3,k+2)}}
 const G=D.geometry(),A=new Float32Array(D.n*4);for(let i=0;i<D.n;i++){A.set([D.K[i*3],D.K[i*3+1],D.K[i*3+2],i===0?.42:i<22?0:1],i*4)}G.setAttribute('color',new T.BufferAttribute(A,4))
 const cercles=new T.InstancedMesh(G,new T.MeshBasicMaterial({vertexColors:true,transparent:true,depthWrite:false}),barrels.length);cercles.frustumCulled=false;cercles.renderOrder=-1;world.add(cercles)
 for(const o of barrels){for(const m of [...o.bar.children,...o.base.children])m.visible=false}
 const pose=new T.Object3D(),absent=new T.Matrix4().makeScale(0,0,0);terrasses.futs=futs;terrasses.cercles=cercles
 listeners.push(name=>{if(name!=='draw')return
  const vue=!outside||here.z<37;piste.sol.visible=futs.visible=cercles.visible=vue;for(const pad of platforms)if(pad.structure)pad.structure.visible=vue&&inPlace(pad)&&!(layout in dressing);if(outside)for(const q of plinths)q.root.visible=vue&&!!q.model;if(!vue)return
  let n=0,k=0;for(const o of barrels){const w=camera.position,contre=hypot(o.root.position.x-w.x,o.root.position.z-w.z)<.86&&abs(w.y-o.y)<.9;if(o.state==='away'||o.state==='broken'||contre){futs.setMatrixAt(n++,absent);continue}
   pose.position.set(o.root.position.x,o.y,o.root.position.z);pose.rotation.set(o.rot||0,0,o.penche||0);pose.updateMatrix();futs.setMatrixAt(n++,pose.matrix);if(o.state==='ground'){pose.position.y=o.root.position.y+.034;pose.rotation.copy(o.base.rotation);pose.updateMatrix();cercles.setMatrixAt(k++,pose.matrix)}}
  futs.count=n;cercles.count=k;futs.instanceMatrix.needsUpdate=cercles.instanceMatrix.needsUpdate=true})
}
//@@ fumees.js
'use strict'
const fumees={max:620,libre:0,n0:0,fin:-1,mots:null,sale:false}
if(!R.software){
 const F=fumees,souffle=new T.Vector2(ciel.vent.x*.1,ciel.vent.z*.1),vues=new Float32Array(16).fill(1),fixes=[]
 const champs={...ciel.commun,uTime:airs.uTime,uNight:airs.uNight,uDusk:airs.uDusk,uSouffle:{value:souffle},vues:{value:vues},uArene:{value:1},uBlanc:{value:0},uLeve:{value:0}};F.leve=champs.uLeve;F.blanc=champs.uBlanc
 const matiere=new T.ShaderMaterial({transparent:true,depthWrite:false,blending:T.CustomBlending,blendEquation:T.AddEquation,blendSrc:T.OneFactor,blendDst:T.OneMinusSrcAlphaFactor,fog:false,side:T.DoubleSide,uniforms:champs,
  vertexShader:`attribute vec4 lieu,elan,genre,teinte;uniform float uTime,uNight,uDusk,uArene,uBlanc,uLeve,vues[16];uniform vec2 uSouffle;varying vec2 q;varying vec4 c;varying vec4 m;varying float bas;
  void main(){
   float k=genre.x,t=genre.y,g=fract(genre.z),force=floor(genre.z)*.01,vie=elan.w,age=genre.w>.5?mod(uTime+lieu.w,vie):uTime-lieu.w;q=position.xy;
   if(age<0.||age>=vie||k>8.5&&k<9.5&&uArene<.5){gl_Position=vec4(2.,2.,2.,1.);return;}
   float u=age/vie,A=force,use=.2,tour=g*6.2832,jour=1.-.72*uNight;vec3 p=lieu.xyz,D=vec3(viewMatrix[0][0],viewMatrix[1][0],viewMatrix[2][0]),H=vec3(viewMatrix[0][1],viewMatrix[1][1],viewMatrix[2][1]);vec2 e=vec2(t);vec3 decal=vec3(0.);bas=9.;c=vec4(teinte.rgb,1.);
   if(k<.5){p+=elan.xyz*(1.-exp(-age*3.6))/3.6;p.xz+=uSouffle*age*age*.35;p.y+=.16*age;e*=.36+1.2*sqrt(u);tour+=(g-.5)*1.4*age;A*=smoothstep(0.,.05,u)*pow(1.-u,1.35);use=mix(.10,.62,u);c.rgb=mix(c.rgb,vec3(.84,.89,.97),uBlanc*.92)*jour;}
   else if(k<1.5){A*=vues[int(teinte.x)];e=vec2(t*.6,t);p.y+=t*.86;p.xz+=uSouffle*.05*sin(uTime*3.+g*9.);tour=0.;}
   else if(k<2.5){A*=vues[int(teinte.x)];p+=elan.xyz*age;p.xz+=uSouffle*age*age*.42+vec2(sin(age*2.1+g*20.),cos(age*1.7+g*33.))*.05*age;e*=.3+1.5*u;tour+=(g-.5)*2.*age;A*=smoothstep(0.,.16,u)*pow(1.-u,1.3);use=mix(.16,.5,u);c.rgb=mix(vec3(.30,.24,.21),vec3(.62,.55,.50),smoothstep(0.,.6,u))*jour;}
   else if(k<3.5){A*=vues[int(teinte.x)]*(.34+.5*uDusk+.5*uNight)*(.86+.14*sin(uTime*11.+g*40.)*sin(uTime*7.3+g*17.));tour=0.;c.rgb=vec3(1.,.50,.17);}
   else if(k<4.5){vec3 v=elan.xyz;v.y-=9.8*age;p+=elan.xyz*age;p.y-=4.9*age*age;vec3 w=(viewMatrix*vec4(v,0.)).xyz;float L=length(w.xy);vec2 d=L>.01?w.xy/L:vec2(0.,1.);vec2 z=position.y*d*t*(1.+L*.75)+position.x*vec2(-d.y,d.x)*t*.42;decal=D*z.x+H*z.y;e=vec2(0.);A*=1.-u*u;c.rgb=mix(teinte.rgb,vec3(1.,.36,.08),u*u);}
   else if(k<5.5){p+=elan.xyz*age;p.y-=4.9*age*age;e*=1.-.35*u;A*=smoothstep(1.,.86,u);c.rgb*=mix(1.,.5,uNight);if(teinte.w>13.5)A*=vues[int(teinte.w)];}
   else if(k<6.5){float r=t*(.18+.82*(1.-pow(1.-u,2.4)));decal=vec3(position.x,0.,position.y)*r;e=vec2(0.);A*=pow(1.-u,1.5);use=u;c.rgb=mix(c.rgb,vec3(.84,.89,.97),uBlanc*.92)*jour;}
   else if(k<7.5){p+=elan.xyz*age;p.y=max(lieu.y-teinte.w+.03,p.y-5.2*age*age);tour+=age*(6.+14.*g)*(g>.5?1.:-1.)*step(lieu.y-teinte.w+.031,p.y);e*=vec2(.26,1.)*(.35+.65*abs(cos(age*9.+g*30.)));A*=smoothstep(1.,.8,u);c.rgb*=jour;}
   else if(k<8.5){e*=.5+.7*sqrt(u);tour=g*.8;A*=(1.-u)*(1.-u);}
   else if(k<9.5){vec3 o=vec3(lieu.x+uSouffle.x*.55*uTime+.35*sin(uTime*.31+g*40.),lieu.y+.3*sin(uTime*.23+g*50.),lieu.z+uSouffle.y*.55*uTime+.35*cos(uTime*.27+g*30.));p=mod(o-cameraPosition+7.,14.)-7.;float L=length(p);p+=cameraPosition;A*=smoothstep(7.,4.5,L)*smoothstep(.6,1.6,L)*(.45+.55*sin(uTime*(.7+g)+g*60.))*(1.-uNight);}
   else if(k>11.5){vec3 v=elan.xyz;v.y-=13.*age;p+=elan.xyz*age;p.y-=6.5*age*age;vec3 w=(viewMatrix*vec4(v,0.)).xyz;float L=length(w.xy);vec2 d=L>.01?w.xy/L:vec2(0.,1.),z=position.y*d*t*(1.+min(2.,L*.30))+position.x*vec2(-d.y,d.x)*t;decal=D*z.x+H*z.y;e=vec2(0.);c.rgb*=jour;} // une goutte s'étire dans le sens de sa chute
   else if(k>10.5){float vy=elan.y,vol=(vy+sqrt(vy*vy+19.6*max(.01,lieu.y-teinte.w)))/9.8,s=min(age,vol);p+=elan.xyz*s;p.y-=4.9*s*s;A*=smoothstep(1.,.88,u);if(age<vol){tour+=age*(3.+5.*g);e*=vec2(1.,.45+.55*abs(sin(age*(5.+4.*g)+g*9.)));}else{decal=vec3(position.x*cos(tour)-position.y*sin(tour),0.,position.x*sin(tour)+position.y*cos(tour))*t;e=vec2(0.);}c.rgb*=jour;}
   else{A*=vues[int(teinte.x)]*(1.-u);p.y+=age*(.9+.9*g);p.xz+=vec2(sin(age*7.+g*60.),cos(age*6.+g*47.))*.05+uSouffle*age*.5;c.rgb=mix(vec3(1.,.82,.36),vec3(1.,.28,.05),u);}
   if(e.x>0.){float s=sin(tour),n=cos(tour);vec2 z=vec2(n*position.x*e.x-s*position.y*e.y,s*position.x*e.x+n*position.y*e.y);decal=D*z.x+H*z.y;}
   p+=decal;if(k<.5)bas=(p.y-max(0.,viewMatrix[1][2])*(.05+.5*e.y)-lieu.y+teinte.w+.02-uLeve)/max(.10,.36*e.y);
   vec4 v=viewMatrix*vec4(p,1.);c.a=A*(k>10.5&&k<11.5?smoothstep(1.5,2.6,-v.z):smoothstep(.35,1.3,-v.z));m=vec4(k,use,g,u);gl_Position=projectionMatrix*v;
   if(k<.5){vec4 w=projectionMatrix*(v-vec4(0.,0.,.05+.5*e.y,0.));gl_Position.z=w.z/w.w*gl_Position.w;}}` ,
  fragmentShader:`varying vec2 q;varying vec4 c;varying vec4 m;varying float bas;uniform sampler2D uVoile;uniform vec3 uSoleil,uBrume;uniform float uTime,uNight,uDusk;
  void main(){
   float k=m.x,r=length(q),a=0.,plein=1.;vec3 o=c.rgb;if(c.a<.004||r>1.42)discard;
   if(k<.5||k>1.5&&k<2.5){ // une ouate éclairée par le vrai soleil, rongée par le bruit en vieillissant
    float w=texture2D(uVoile,q*.13+m.z*vec2(7.3,3.1)).r,x=texture2D(uVoile,q*.37+m.z*vec2(2.7,9.1)+uTime*.012).r,corps=(1.-r*r)*(.55+1.0*w)-.34*(1.-x);a=smoothstep(m.y*.5,m.y*.5+.42,corps);if(a<.01)discard;
    vec3 N=normalize(vec3(q+(vec2(w,x)-.5)*1.1,sqrt(max(.12,1.-r*r)))),L=(viewMatrix*vec4(uSoleil,0.)).xyz;float jour=.5+.5*dot(N,L);
    o=o*mix(vec3(.60,.56,.62),vec3(1.16,1.10,1.0),jour)+uBrume*.10*pow(max(0.,-L.z),2.)*(1.-a);a*=c.a*clamp(bas,0.,1.);}
   else if(k<1.5){float y=q.y*.5+.5,n=texture2D(uVoile,vec2(q.x*.10+m.z*3.,y*.12-uTime*.34)).r-.5,n2=texture2D(uVoile,vec2(q.x*.22-m.z,y*.27-uTime*.75)).g-.5,x=q.x+(n*1.7+n2*.8)*y*.8,l=mix(.72,.05,pow(y,.75))*(1.+n2*.8)*smoothstep(-.03,.16,y),d=1.-abs(x)/max(l,.001);
    a=smoothstep(0.,.42,d)*smoothstep(1.,.6,y-n*.5);if(a<.01)discard;o=mix(vec3(1.,.17,.02),vec3(1.,.55,.09),smoothstep(.05,.5,d));o=mix(o,vec3(1.,.90,.55),smoothstep(.42,.95,d)*smoothstep(.9,.1,y))*1.25;a*=c.a;plein=.5;}
   else if(k<3.5){a=pow(max(0.,1.-r),2.2)*c.a;plein=0.;}
   else if(k<4.5){a=smoothstep(1.,.1,abs(q.x))*smoothstep(1.,.0,abs(q.y))*c.a;o=mix(o,vec3(1.,.98,.86),smoothstep(.5,0.,r))*1.5;plein=0.;}
   else if(k<5.5){a=smoothstep(1.,.62,r);float h=smoothstep(.5,.1,length(q-vec2(-.3,.35)));o=mix(o,vec3(1.),h*.85);a*=c.a*(.45+.55*max(h,smoothstep(.45,1.,r)));}
   else if(k<6.5){float n=texture2D(uVoile,normalize(q+1e-4)*.21+m.z).r,l=mix(.10,.34,m.y);a=smoothstep(l,0.,abs(r-.82+(n-.5)*.16))*smoothstep(m.y*.7,m.y*.7+.3,n+.24)*c.a;}
   else if(k<7.5){if(max(abs(q.x),abs(q.y))>.96)discard;a=c.a;o*=.72+.4*fract(m.z*17.)+.1*q.x;}
   else if(k<8.5){float x=abs(q.x),y=abs(q.y);a=max(0.,1.-x*y*46.-r)*1.3+smoothstep(.34,.0,r);a*=c.a;o=mix(vec3(1.,.80,.42),vec3(1.,.99,.92),smoothstep(.5,0.,r))*1.5;plein=0.;}
   else if(k>11.5){float y=q.y,h=y>.35?.58*sqrt(max(0.,1.-(y-.35)*(y-.35)/.4225)):.58*pow(max(0.,(y+1.)/1.35),1.35),x=abs(q.x)/max(h,.001),w=fwidth(q.x)/max(h,.02);a=smoothstep(1.+w,1.-w,x)*step(-1.,y);if(a<.01)discard;o=o*mix(1.25,.42,x*x);o=mix(o,vec3(1.,.86,.84),smoothstep(.30,.10,length((q-vec2(-.20,.46))*vec2(1.,.8))));a*=c.a;}
   else if(k>10.5){float n=atan(q.y,q.x),petale=.62+.34*abs(cos(n*2.5));a=step(r,petale)*c.a;o=mix(o*.62,o,smoothstep(.2,.7,r));o=mix(o,o*1.25,smoothstep(petale-.25,petale,r));o=mix(vec3(1.,.72,.16),o,smoothstep(.2,.27,r));}
   else{a=smoothstep(1.,.0,r);a*=a*c.a;o=k<9.5?mix(vec3(1.,.90,.66),vec3(1.,.72,.42),uDusk):o*1.6;plein=0.;}
   if(a<.004)discard;gl_FragColor=vec4(linearToOutputTexel(vec4(o,1.)).rgb*a,a*plein);}`})
 let A=null,maillage=null
 const fixe=(genre,x,y,z,taille,force,vie,[u,v,w]=[0,0,0],teinte=[1,1,1],sol=0,phase=fixes.length*.618%1)=>fixes.push([x,y,z,phase*vie,u,v,w,vie,genre,taille,floor(force*100)+fixes.length*.377%1*.99,1,...teinte,sol])
 coulisses.file.push(()=>{
  tribunes.torches.slice(0,14).forEach(([x,y,z,s=1],i)=>{const id=[i,0,0];fixe(1,x,y,z,.40*s,1,900,undefined,id);fixe(1,x,y-.03*s,z,.28*s,1,900,undefined,id);for(let k=0;k<3;k++)fixe(10,x,y+.3*s,z,.022*s,.9,1.1+.2*k,undefined,id);for(let k=0;k<5;k++)fixe(2,x,y+.62*s,z,.42*s,.30,2.9,[0,.95,0],id);fixe(3,x,y+.3*s,z,1.5*s,.42,900,undefined,id)})
  tribunes.fontaines.forEach((h,n9)=>{const s=sin(h),c=cos(h),R0=20.24,id=14+n9%2;
   for(let k=0;k<22;k++){const v=.92+.1*(k%3);fixe(5,R0*s+(k%3-1)*.012*c,1.33,R0*c-(k%3-1)*.012*s,.046+.012*(k%2),.85,.40,[-s*v,.12,-c*v],[.72,.88,.94],id)}for(let k=0;k<16;k++){const a=k*2.4,r=.35+.5*(k*.37%1);fixe(5,(R0-.38)*s,.6,(R0-.38)*c,.03,.8,.36,[r*sin(a)*.9,1.3+.5*(k%3)*.5,r*cos(a)*.9],[.86,.95,1],id)}})
  for(let i=0;i<54;i++)fixe(9,i*4.717%14,.2+i*1.913%5.6,i*8.313%14,.016+.012*(i%3),.5+.3*(i%2),900)
  const n=F.n0=fixes.length,N=n+F.max,g=new T.InstancedBufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3));g.setIndex([0,1,2,0,2,3]);g.instanceCount=N
  A=['lieu','elan','genre','teinte'].map((nom,j)=>{const d=new Float32Array(N*4);fixes.forEach((f,i)=>d.set(f.slice(j*4,j*4+4),i*4));if(!j)for(let i=n;i<N;i++)d[i*4+3]=1e6;const b=new T.InstancedBufferAttribute(d,4);b.setUsage(T.DynamicDrawUsage);g.setAttribute(nom,b);return b})
  maillage=new T.Mesh(g,matiere);maillage.frustumCulled=false;maillage.renderOrder=3;world.add(maillage);F.maillage=maillage
 })
 const alea=(a=1,b)=>b===undefined?Math.random()*a:a+(b-a)*Math.random()
 function grain1(genre,x,y,z,taille,force,vie,u,v,w,c,sol=0){
  if(!A)return;const i=(F.n0+F.libre)*4;F.libre=(F.libre+1)%F.max;F.sale=true;F.fin=max(F.fin,t+vie)
  A[0].array.set([x,y,z,t%3600],i);A[1].array.set([u,v,w,vie],i);A[2].array.set([genre,taille,floor(force*100)+alea(.99),0],i);A[3].array.set([c[0],c[1],c[2],sol],i)
 }
 const lin=h=>{const c=new T.Color(h);return [c.r,c.g,c.b]},teintes={sable:lin(0xe8c894),bois:lin(0xcdb394),pierre:lin(0xe2d6c0),terre:lin(0xcbb088),pave:lin(0xd6cbb8),herbe:lin(0xb9c78c),paille:lin(0xf0cf6c),planche:lin(0xa9713f),eau:lin(0xcfe9f2),acier:lin(0xfff1c8)}
 const sousPieds=(x,z)=>{const h=level(x,z);if(roam.active&&horsLice9(here))return here.x>9.5&&here.z<37?teintes.terre:teintes.pave;return h<.06?teintes.sable:abs(x)>abs(z)?teintes.bois:teintes.pierre}
 F.teintes=teintes;F.grain=grain1
 F.poussiere=(x,y,z,{n=8,h=null,v=1.7,ouvert=tau,taille=.42,force=.5,vie=.95,haut=.7,rayon=.18,teinte=sousPieds(x,z),sol=taille*.2}={})=>{
  if(piste?.humide(x,z)>.62&&y<.1){for(let i=0;i<n;i++){const a=(h??0)+alea(-.5,.5)*ouvert;grain1(5,x,y+.05,z,alea(.02,.045),.85,alea(.3,.5),-sin(a)*alea(.5,v),alea(1.1,2.4),-cos(a)*alea(.5,v),teintes.eau)}return}
  for(let i=0;i<n;i++){const a=(h??0)+alea(-.5,.5)*ouvert,s=alea(.35,1)*v,l=.82+alea(.3);grain1(0,x-sin(a)*rayon,y+taille*.2,z-cos(a)*rayon,taille*alea(.6,1.25),force*alea(.7,1),vie*alea(.7,1.25),-sin(a)*s,haut*alea(.2,1),-cos(a)*s,teinte.map(q=>q*l),sol)}}
 F.etincelles=(x,y,z,h,{n=12,v=4.2,taille=.02,ouvert=3.4}={})=>{for(let i=0;i<n;i++){const a=h+alea(-.5,.5)*ouvert,s=alea(.35,1)*v;grain1(4,x,y,z,taille*alea(.7,1.5),1,alea(.22,.55),-sin(a)*s,alea(-.6,1)*v*.7,-cos(a)*s,i%3?[1,.78,.32]:[1,.95,.8])}}
 F.eclats=(x,y,z,h,{n=12,v=3,taille=.10,teinte=teintes.planche,ouvert=4,sol=y-level(x,z)}={})=>{for(let i=0;i<n;i++){const a=h+alea(-.5,.5)*ouvert,s=alea(.3,1)*v,l=alea(.6,1.15);grain1(7,x,y,z,taille*alea(.5,1.3),1,alea(.7,1.3),-sin(a)*s,alea(1,3.4),-cos(a)*s,teinte.map(q=>q*l),sol)}}
 F.onde=(x,y,z,taille=1.4,force=.6,vie=.5,teinte=sousPieds(x,z))=>grain1(6,x,y+.035,z,taille,force,vie,0,0,0,teinte.map(q=>q*1.12))
 F.eclair=(x,y,z,taille=.5,vie=.16)=>grain1(8,x,y,z,taille,1,vie,0,0,0,[1,1,1])
 F.chair=(x,y,z,h,{f=.5,tete=false}={})=>{const n=Math.round((tete?7:4)+5*f),k=tete?2:4;for(let i=0;i<n;i++){const a=h+alea(-.5,.5)*2.7,s=alea(.7,2.3)*(.8+.9*f);grain1(5,x+alea(-.05,.05),y+alea(-.05,.07),z+alea(-.05,.05),alea(.010,.021),.9,alea(.32,.58),-sin(a)*s,alea(.5,2.3),-cos(a)*s,[.84,.92,1])}
  for(let i=0;i<k;i++){const a=h+alea(-.5,.5)*4,s=alea(.3,1)*(.7+.8*f);grain1(0,x,y,z,alea(.13,.22)*(1+.4*f),.34,alea(.32,.55),-sin(a)*s,alea(.1,.5),-cos(a)*s,[.90,.86,.78],1)}}
 const peau26=e=>typeof poings26==='object'&&poings26.on&&!poings26.couvert(e.p,e.spot?.z||'torse')
 F.fleurs=(x,z,{n=80,duree=1.1,rayon=2.6}={})=>{if(!A)return;for(let i=0;i<n;i++){const h=alea(tau),R0=21.4+alea(2.4),X=R0*sin(h),Z=R0*cos(h),Y=4+(R0-21.3)*.66,a=alea(tau),d=.5+rayon*Math.sqrt(alea()),cx=x+d*sin(a),cz=z+d*cos(a),sol=level(cx,cz)+.03,vol=alea(.85,1.3),j=F.libre;grain1(11,X,Y,Z,alea(.075,.12),1,vol+alea(5,8),(cx-X)/vol,(sol-Y)/vol+4.9*vol,(cz-Z)/vol,roses[i%roses.length],sol);A[0].array[(F.n0+j)*4+3]=t%3600+alea(duree)}F.fin+=duree}
 const roses=[lin(0xd8323c),lin(0xf6efe4),lin(0xf0b63a),lin(0xe58aa6),lin(0x6d86d8)]
 const eclat0=burst
 burst=(p,h,kind)=>{
  if(!A||kind!=='dust'&&kind!=='block')return eclat0(p,h,kind)
  const x=p.x+.36*sin(h),z=p.z+.36*cos(h),y=p.floor||0
  if(kind==='dust')F.poussiere(x,y,z,{n:9});else{F.eclair(x,y+1.26,z,.46);F.etincelles(x,y+1.26,z,h)}
 }
 let traine=0
 listeners.push((name,e)=>{
  if(name==='draw'){
   if(!A)return;champs.uArene.value=roam.active&&here.z>30||roomNow?0:1;maillage.visible=!roomNow;maillage.geometry.instanceCount=F.n0+(t<F.fin?F.max:0)
   tribunes.torches.forEach((q,i)=>{if(i<14)vues[i]=roam.active&&here.z>30?0:tribunes.vue[((Math.round(atan2(q[0],q[2])/tribunes.pas)%40)+40)%40]});tribunes.fontaines.forEach((h,i)=>{if(i<2)vues[14+i]=tribunes.vue[((Math.round(h/tribunes.pas)%40)+40)%40]})
   if(F.sale){for(const b of A)b.needsUpdate=true;F.sale=false}
   return
  }
  if(!A)return
  if(name==='step'&&e.vel>2.1){const {p,l,vel}=e,y=p.floor;F.poussiere(l.px,y,l.pz,{n:vel>4.4?3:2,v:.7,taille:.17+.03*vel,force:.30,vie:.62,haut:.35,rayon:.04,h:p.h+PI,ouvert:2.4})}
  else if(name==='leap')F.poussiere(e.p.x,e.p.floor,e.p.z,{n:7,taille:.34,force:.45})
  else if(name==='land'||name==='drop'){const {p,loss=0}=e,s=1+min(1,loss/14);F.onde(p.x,p.floor,p.z,1.5*s,.6);F.poussiere(p.x,p.floor,p.z,{n:10+floor(6*s),v:2.6*s,taille:.46*s,force:.55,haut:.5,rayon:.3})}
  else if(name==='parry'){const p=e.p,h=p.h,x=p.x-.6*sin(h),z=p.z-.6*cos(h);if(typeof poings26==='object'&&poings26.on&&!poings26.fer(p)&&!poings26.fer(e.q)){F.chair(x,p.floor+1.3,z,h+PI/2,{f:.6});return}F.eclair(x,p.floor+1.35,z,.95,.24);F.etincelles(x,p.floor+1.3,z,h,{n:20,v:6,taille:.026,ouvert:5})}
  else if(name==='hit'){const {p,q,h,kind}=e;if(kind==='rush'||kind==='slam'||kind==='kick'||kind==='shove'){F.poussiere(p.x,p.floor,p.z,{n:8,h,ouvert:2.2,v:2.8,taille:.42});if(!peau26(e))F.eclair(p.x+.3*sin(h),p.floor+1.1,p.z+.3*cos(h),kind==='slam'?.9:.5,.18)}}
  else if(name==='smashed'){const o=e.o,y=o.floor??0;F.eclats(o.x,y+.5,o.z,o.dir??0,{n:18,v:3.6});F.eclats(o.x,y+.4,o.z,0,{n:5,taille:.13,teinte:[.12,.12,.14],ouvert:tau});F.poussiere(o.x,y,o.z,{n:10,taille:.5,force:.5})}
  else if(name==='stall'){const s=e.s;F.eclats(s.x,.9,s.z,e.p?angle(s,e.p):0,{n:12,v:2.6,ouvert:tau});F.eclats(s.x,1.0,s.z,0,{n:10,v:1.8,taille:.09,teinte:teintes.paille,ouvert:tau});F.poussiere(s.x,0,s.z,{n:9,taille:.5})}
  else if(name==='tick'){
   traine+=e.d;if(traine<.032)return;traine=0
   for(const p of [a,b]){if(p.air)continue;const y=p.floor
    if(p.k==='rush'&&p.u>rushStart&&p.u<rushEnd+.05)F.poussiere(p.x+.2*sin(p.dir),y,p.z+.2*cos(p.dir),{n:3,h:p.dir+PI,ouvert:1.7,v:1.7,taille:.52,force:.72,haut:1.1,vie:1.3})
    else if(p.k==='evade'&&p.u<.6||p.k==='fall'&&p.u>.22&&p.u<.45||p.glisse>0)F.poussiere(p.x,y,p.z,{n:1,h:p.dir+PI,ouvert:1.8,v:1,taille:.34,force:.42,haut:.5})}}
 })
}
//@@ ressorts.js
'use strict'
const ressorts={
 planches:{all:[[11.6,6.3,12,1.55,.8],[-6.3,13.6,-1.95,13.8,.84]],x:[[11.6,6.3,12,1.55,.8],[-11.6,6.3,-11.1,1.5,.8]],z:[[-6.6,11.2,-1.1,13.65,.88],[6.3,14.4,1.9,15.2,.86]],
  marche:[[12.1,7.6,12.1,1,.86],[12.4,-7.6,12.4,-1.7,.8],[-13.6,3.6,-5.4,2.2,.95],[-10.6,-10.2,-6.4,-2.6,.95],[3.4,13.4,1.6,4.6,.95],[-3.2,-13.6,-1.5,-4.8,.95]],pont:[[3.4,7,3.2,.7,.8],[-10.8,8.4,-4.2,4.2,.9]]},
 cables:{all:[[[1.9,5.25,15.4],[13.1,4.72,.95],.22,.045,.898]],x:[[[12.9,5.6,-1.9],[-13.1,4.75,-1.3],.35,.061,.937]],z:[[[-2.2,5.9,15.4],[-.1,5.15,-15.4],.38,.042,.94]],marche:[[[13.05,5.2,2.3],[-12.6,4.4,-6.4],.3,.0625,.8]],pont:[]},
 reglages:{planche:.74,vitesse:10.6,suspendu:2.6,portee:4.8,haut:1,rayon:1.62,enjambe:.95,prise:.88},
 lots:{},pret:0,vus:keep.get('agres',{vol:0,cable:0})
}
{
 const A=ressorts,K=A.reglages,cap=(x,z,X,Z)=>atan2(x-X,z-Z),dir=h=>[-sin(h),-cos(h)],alea=()=>Math.random()
 moves.push('cable','plonge','choc');moveTimes.cable=2.6;moveTimes.plonge=1.4;moveTimes.choc=.42
 A.ici=()=>A.lots[layout]??=(()=>{
  const deux=layout!=='marche',P=[],C=[]
  for(const [x,z,X,Z,T] of A.planches[layout])for(const f of deux?[1,-1]:[1])P.push({x:f*x,z:f*z,X:f*X,Z:f*Z,T,h:cap(f*x,f*z,f*X,f*Z),pret:0,coup:0,i:P.length})
  for(const [a0,b0,creux,u0,u1] of A.cables[layout])for(const f of deux?[1,-1]:[1]){const D=[f*a0[0],a0[1],f*a0[2]],F=[f*b0[0],b0[1],f*b0[2]],L=hypot(F[0]-D[0],F[1]-D[1],F[2]-D[2]),en=u=>({x:mix(D[0],F[0],u),y:mix(D[1],F[1],u)-4*creux*u*(1-u),z:mix(D[2],F[2],u)}),S=en(u0),E=en(u1);C.push({D,F,L,en,u0,u1,x:S.x,z:S.z,X:E.x,Z:E.z,h:cap(D[0],D[2],F[0],F[2]),pret:0,chariot:u0,i:C.length})}
  const pieux=[],borne=(x,z,r,corps,y=level(x,z))=>pieux.push({x,z,r,corps,y});for(const c of C){for(const [x,,z] of [c.D,c.F])borne(x,z,.24,.5);const s=sin(c.h),k=cos(c.h),[x,,z]=c.F;pieux.push({x:x+.32*s,z:z+.32*k,r:.12,corps:.52,y:level(x,z),l:.38,ax:k,az:-s})}
  for(const q of P)for(const f of [-1,1])borne(q.x+f*.8*cos(q.h)+.92*sin(q.h),q.z-f*.8*sin(q.h)+.92*cos(q.h),.13,.36,0)
  const flancs=[];for(const g of grounds()){const en=(u,v,...o)=>g.axis==='x'?borne(u*g.side,v,...o):borne(v,u*g.side,...o),pierre=g.axis==='z',w=g.width-.12
   for(const f of [-1,1]){if(pierre)en(g.start-.12,f*(w+.01),.2,.36,0);for(const u of g.deck?[g.top]:pierre?[g.top+.02,g.end-.12]:[g.top+.08,g.end-.08])en(u,f*(pierre?w:g.width+.02),g.deck?.2:.15,.3,g.height)}
   const u=g.start+(g.top-g.start)/g.height,[u0,u1]=g.deck?[0,u]:[u,g.end].map(v=>v);flancs.push({x:g.axis==='x',u0:min(u0*g.side,u1*g.side),u1:max(u0*g.side,u1*g.side),w:g.width})}
  return {planches:P,cables:C,pieux,flancs}
 })()
 const note=(quoi,texte)=>{if(!bot||wire||A.vus[quoi]>2)return;A.vus[quoi]++;keep.set('agres',A.vus);say(texte,1.6)}
 const ressort=()=>{tone(150,420,.2,'triangle',.16);tone(96,210,.26,'sine',.14);foley(900,240,.3,.2)},sifflet=()=>{tone(1250,420,.36,'sine',.05);foley(2600,700,.34,.16)}
 function bondir(p,q){
  const D=hypot(q.X-p.x,q.Z-p.z),y1=level(q.X,q.Z),[ux,uz]=[(q.X-p.x)/D,(q.Z-p.z)/D];q.pret=t+.8;q.coup=t
  p.k='leap';p.u=0;p.d=moveTimes.leap;p.act=(p.act||0)+1;p.alt=0;p.force=0;p.guarding=false;p.dir=q.h;if(p===a)buffered=null
  p.air={start:0,y:p.floor+.1,vy:(y1-.1-p.floor)/q.T+8.75*q.T,vx:ux*D/q.T,vz:uz*D/q.T,time:0,leap:true,bond:q};drop(p)
  ressort();signal('bond',{p,q});if(p===a)note('vol','Frappe en plein vol : tu plonges')
 }
 function saisir(p,c){
  c.pret=t+1.2;p.k='cable';p.u=.1;p.d=moveTimes.cable;p.act=(p.act||0)+1;p.alt=0;p.force=0;p.guarding=false;p.dir=c.h;if(p===a)buffered=null
  p.air={start:0,y:p.floor,vx:0,vy:0,vz:0,time:0,leap:true,cable:c,u:c.u0,v:2.4,de:{x:p.x,z:p.z,y:p.floor}};drop(p)
  tone(520,760,.18,'triangle',.08);foley(1900,900,.3,.14);signal('cable',{p,c});if(p===a)note('cable','Esquive : tu lâches. Frappe : tu plonges')
 }
 function lacher(p,elan=.55){
  const r=p.air,c=r.cable,[x,z]=dir(c.h);p.k='leap';p.u=.2;p.d=moveTimes.leap;p.act++;p.air={start:0,y:r.y,vx:x*r.v*elan,vz:z*r.v*elan,vy:.6,time:0,leap:true,bond:c}
 }
 function filer(p,d){
  const r=p.air,c=r.cable,v0=r.v;r.time+=d;r.v=min(K.vitesse,r.v+11*d,sqrt(16+38*max(0,(c.u1-r.u)*c.L)));r.u+=r.v*d/c.L;c.chariot=r.u
  {const but=(c.u1-r.u)*c.L/r.v<.36?.5:r.v>v0+.01?-.44:-.08;r.va=(r.va||0)+((but-(r.ang||0))*44-(r.va||0)*6)*d;r.ang=(r.ang||0)+r.va*d}
  const o=c.en(min(r.u,c.u1)),k=ease(r.time/.22),was=r.y;r.y=mix(r.de.y,max(o.y-K.suspendu,level(o.x,o.z)+.02),k);p.x=mix(r.de.x,o.x,k);p.z=mix(r.de.z,o.z,k)
  p.floor=max(level(p.x,p.z),r.y);p.h+=angleDiff(c.h,p.h)*min(1,d*12);p.u=.2
  if(r.u>=c.u1)lacher(p,.9)
 }
 function degage(x0,z0,y0,X,Z,Y){for(let i=1;i<12;i++){const u=i/12;if(level(mix(x0,X,u),mix(z0,Z,u))>mix(y0,Y,u)+.05)return false}return true}
 function plonger(p){
  const q=other(p),r=p.air,y=r?r.y:p.floor;if(p.k==='fall'||r?.but||closing>0||!p.hp||p.carry)return false
  if(y-level(p.x,p.z)<.7&&y-q.floor<K.haut)return false
  const elan=r&&r.vy>0?r.vy*r.vy/35:0,monte=r?max(.22,elan):.95
  const v=q.allure||[0,0],lead=r?.2:.3;let X=q.x+clamp(v[0]*lead,-.9,.9),Z=q.z+clamp(v[1]*lead,-.9,.9),L=hypot(X-p.x,Z-p.z)
  {const DX=X-p.x,DZ=Z-p.z;for(let r9=1.15;L>1.5&&r9>.5;r9-=.15){const k=(L-r9)/L;X=p.x+DX*k;Z=p.z+DZ*k;if(level(X,Z)>q.floor-.4)break}}
  if(q.air||L>K.portee||y+monte-level(X,Z)<.45){if(!r)return false;const [x,z]=dir(p.air.cable?p.air.cable.h:p.dir);X=p.x+x*2.1;Z=p.z+z*2.1;L=2.1}
  {const k=max(1,hypot(X,Z)/(radius-.4));X/=k;Z/=k}
  const h=cap(p.x,p.z,X,Z),part=r?.16+.3*min(1,elan):.24,Y=level(X,Z);if(!degage(mix(p.x,X,part),mix(p.z,Z,part),y+monte,X,Z,Y)){if(!r)return false}
  Object.assign(p,{k:'plonge',u:0,d:moveTimes.plonge,act:(p.act||0)+1,alt:0,done:false,landed:false,dir:h,h,guarding:false,force:+hypot(X-p.x,Z-p.z).toFixed(1)})
  p.air={start:0,y,time:0,but:{x:X,z:Z,y:Y},x0:p.x,z0:p.z,y0:y,monte,part,t0:r?max(.2,sqrt(elan/8.75)):.34,t1:0,vx:0,vz:0,vy:0};p.air.t1=clamp(hypot(X-p.x,Z-p.z,y-Y)/14.5,.17,.36);drop(p);if(p===a)buffered=null
  sifflet();signal('plonge',{p,q,but:p.air.but,dans:p.air.t0+p.air.t1});return true
 }
 function piquer(p,d){
  const r=p.air,o=r.but;r.time+=d;p.u=min(.99,r.time/moveTimes.plonge)
  if(r.time<r.t0){const u=r.time/r.t0,e=sin(u*PI/2);p.x=mix(r.x0,o.x,r.part*e);p.z=mix(r.z0,o.z,r.part*e);r.y=r.y0+r.monte*e}
  else{const u=min(1,(r.time-r.t0)/r.t1),e=u**1.35;p.x=mix(mix(r.x0,o.x,r.part),o.x,e);p.z=mix(mix(r.z0,o.z,r.part),o.z,e);r.y=mix(r.y0+r.monte,o.y,e)}
  const sol=level(p.x,p.z);p.floor=max(sol,r.y);if(r.time>=r.t0&&(r.y<=sol+.001||r.time>=r.t0+r.t1))percuter(p)
 }
 function percuter(p){
  const q=other(p);p.air=null;p.floor=level(p.x,p.z);Object.assign(p,{k:'choc',u:0,d:moveTimes.choc,act:p.act+1,done:true})
  const L=dist(p,q),touche=L<K.rayon&&abs(q.floor-p.floor)<.9&&!q.air&&q.k!=='fall'&&!evading(q);let pris=false
  tone(92,34,.34,'triangle',.3);foley(520,80,.36,.42);hitStop=.05
  if(touche){const h=L>.2?angle(p,q):p.dir;p.dir=p.h=h;pris=impact(q,h,6.6,false,'slam');if(!pris&&q.guarding)q.tenue=max(q.tenue-.22,.02)}
  if(!pris)p.d=.62
  signal('choc',{p,q,touche:pris})
 }
 A.plonger=plonger;A.lacher=lacher;A.bondir=bondir;A.saisir=saisir
 function enjambe(p){
  const o=controls(),court=!p.k&&o.strength>.45&&!aiming&&!p.guarding;if(p.air||p.carry||!(court||p.k==='evade'))return false
  const [ux,uz]=dir(court?o.dir:p.dir),pad=platformAt(p.x,p.z,.46);if(!pad||climb(pad,p.x,p.z)<=0)return false
  const s=Math.sign(p[pad.cross])||1,v=abs(p[pad.cross]),sort=(pad.cross==='x'?ux:uz)*s,dedans=v<=pad.width,but={x:p.x,z:p.z}
  if(dedans?v<pad.width-.42||sort<.5:sort>-.5)return false
  but[pad.cross]=s*(pad.width+(dedans?.62:-.5));const long=pad.axis==='x'?ux:uz;but[pad.axis]+=long*.35
  const y0=p.floor,y1=level(but.x,but.z),h=max(y0,y1);if(h<.2||h>K.enjambe||abs(y1-y0)<.16)return false
  const T0=.27+.1*h,D=hypot(but.x-p.x,but.z-p.z);p.k='leap';p.u=.2;p.d=moveTimes.leap;p.alt=0;p.force=0;p.dir=cap(p.x,p.z,but.x,but.z)
  p.air={start:0,y:y0+.02,vx:(but.x-p.x)/T0,vz:(but.z-p.z)/T0,vy:(y1-y0)/T0+8.75*T0,time:0,leap:true,saut:true};foley(900,300,.14,.12);return true
 }
 const pente=(x,z)=>{const e=.25;return [(level(x+e,z)-level(x-e,z))/(2*e),(level(x,z+e)-level(x,z-e))/(2*e)]}
 const vole=airStep;airStep=(p,d)=>{
  const r=p.air;if(r.cable)return filer(p,d);if(r.but)return piquer(p,d)
  if(!r.saut&&!r.bond)return vole(p,d)
  if(r.saut){
   r.time+=d;r.vy-=17.5*d;r.y+=r.vy*d;p.x+=r.vx*d;p.z+=r.vz*d;bound(p,radius);p.u=min(.5,p.u+d);const sol=level(p.x,p.z);p.floor=max(sol,r.y)
   if(r.y<=sol&&r.vy<0){p.air=null;p.k='';p.u=0;p.floor=sol;if(p===a)stepSound(p)}
   return
  }
  if(r.veut>t&&r.vy<4.4&&plonger(p))return
  vole(p,d);if(p.air)p.h+=angleDiff(r.vy>0?atan2(-r.vx,-r.vz):angle(p,other(p)),p.h)*min(1,d*9);else if(p.k==='leap')p.u=.8
 }
 function ecarter(p,X,Z,R0){
  const dx=p.x-X,dz=p.z-Z;if(dx>R0||dx<-R0||dz>R0||dz<-R0)return;const L=hypot(dx,dz),e=R0-L;if(e<.001)return
  const h=L>.01?atan2(dx,dz):p.h||0,ou=v=>{const x=X+R0*sin(v),z=Z+R0*cos(v);return hypot(x,z)<=radius&&abs(level(x,z)-level(p.x,p.z))<=.2?[x,z]:null};let o
  if(p.bar||p===a)o=ou(h)
  else{let g=p.tour9;if(!g||g.X!==X||g.Z!==Z||t-g.t>.8||t<g.t)g=p.tour9={X,Z,s:(p.x-(p.prevX??p.x))*cos(h)-(p.z-(p.prevZ??p.z))*sin(h)<0?-1:1,x:p.x,z:p.z,a:t};g.t=t
   if(hypot(p.x-g.x,p.z-g.z)>.12){g.x=p.x;g.z=p.z;g.a=t}else if(t-g.a>.3){g.s=-g.s;g.a=t}
   const k=.22*min(1,e/.02);o=ou(h+g.s*k);if(!o){g.s=-g.s;o=ou(h+g.s*k)||ou(h)}}
  if(o){p.x=o[0];p.z=o[1]}else if(p.prevX!=null&&hypot(p.prevX-X,p.prevZ-Z)>L){p.x=p.prevX;p.z=p.prevZ}
  p.floor=level(p.x,p.z)
 }
 function contourner(p){
  const {pieux,flancs}=A.ici();for(const o of pieux){if(abs((p.floor||0)-o.y)>.8)continue;const u=o.l?clamp((p.x-o.x)*o.ax+(p.z-o.z)*o.az,-o.l,o.l):0;ecarter(p,o.x+u*(o.ax||0),o.z+u*(o.az||0),o.r+(p.bar?min(.4,o.corps+.04):o.corps))}
  if(!p.bar&&!platformAt(p.x,p.z))for(const f of flancs){const u=clamp(f.x?p.x:p.z,f.u0,f.u1),v=clamp(f.x?p.z:p.x,-f.w,f.w);ecarter(p,f.x?u:v,f.x?v:u,.5)}
 }
 const bute=terrain;terrain=p=>{if(p===a&&!roam.active&&enjambe(p))return;bute(p);if(!p.air&&!roam.active&&!autre33(p))contourner(p)}
 const agit=act;act=(p,k)=>{
  agit(p,k);if(k!=='evade'||p.k!=='evade'||p.u||roam.active)return
  const [gx,gz]=pente(p.x,p.z),g=hypot(gx,gz);p.glisse=0;if(g<.2||autre33(p))return
  const [x,z]=dir(p.dir);if(-(x*gx+z*gz)/g>.55){p.glisse=1;p.d=.74;foley(700,260,.5,.2);signal('glisse',{p})}
 }
 const pas=tick;tick=(p,q,d)=>{pas(p,q,d);if(p.glisse){if(p.k==='evade'&&!p.air)move(p,p.dir,5.2*sin(PI*p.u)*d);else p.glisse=0}}
 const demande=queueAction;queueAction=key=>{
  if(!roam.active&&!paused&&!closing&&!ended&&!(wire&&t<wire.hold)&&a.hp>0){
   if(a.air&&a.k!=='fall'){if(key==='hit'){if(!plonger(a))a.air.veut=t+.6;return}if(key==='evade'&&a.air?.cable){lacher(a);return}}
   else if(key==='hit'&&!a.k&&!a.carry&&!pointerGuard()&&a.floor-b.floor>=K.haut&&dist(a,b)>1.5&&plonger(a))return
  }
  demande(key)
 }
 const affiche=updateHud;updateHud=()=>{affiche();if(!roam.active&&a.hp>0&&!a.air?.but&&a.k!=='fall'&&(a.air&&!a.air.saut&&a.air.y-level(a.x,a.z)>.7||!a.k&&!a.carry&&a.floor-b.floor>=K.haut&&dist(a,b)>1.5&&dist(a,b)<K.portee))setText('#hitLabel','Plonger')}
 const carte=crossings;crossings=()=>{
  const C=carte();if(C.agres)return C;C.agres=true;const {N,D}=C,n0=N.length,ajoute=o=>{N.push(o);for(const l of D)l.push(1e9);D.push(N.map(()=>1e9));return N.length-1},sens=[]
  const {planches,cables}=A.ici();for(const q of [...planches,...cables]){const i=ajoute({x:q.x,z:q.z,agres:q}),j=ajoute({x:q.X,z:q.Z});sens.push([i,j,q.L?3.4:2.4])}
  for(let i=0;i<N.length;i++)for(let j=0;j<N.length;j++)if(i!==j&&(i>=n0||j>=n0)&&clearWay(N[i].x,N[i].z,N[j].x,N[j].z))D[i][j]=dist(N[i],N[j])
  for(const [i,j,c] of sens)D[i][j]=min(D[i][j],c);return C
 }
 const garde0=rivalGuards;rivalGuards=(p,q,L)=>{
  const r=q.air;if(q.k==='plonge'&&r?.but){
   if(p.guardUntil>t)return true
   if(q.act===p.seen||r.time<.15||hypot(r.but.x-p.x,r.but.z-p.z)>2.2)return false
   p.seen=q.act;const s=skill*(manner?.guard??1),n=alea();if(n<.34*s){p.orbit=alea()<.5?-1:1;agit(p,'evade');p.wait=.3}else if(n<.6*s){p.guardUntil=t+.55;p.wait=.2;return true}
   return false
  }
  return garde0(p,q,L)
 }
 function rivalEnHaut(p,q,d){
  if(p.carry||closing>0||wire||!bot)return
  if(p.air){
   const r=p.air;if(r.but||r.saut||r.choix||r.time<(r.cable?.35:.24))return
   const L=hypot(q.x+0-p.x,q.z-p.z);if(L<K.portee-.4&&!q.air&&q.k!=='fall'&&r.y-q.floor>.9){r.choix=true;if(alea()<.3+.35*skill)plonger(p)}
   return
  }
  if(p.k||p.guarding||t<(p.guet||0)||q.air||q.k==='fall')return
  const L=dist(p,q);if(p.floor-q.floor>=1.2&&L>1.8&&L<K.portee-.3&&alea()<d*(.5+1.3*skill)){p.guet=t+4.5;if(plonger(p))p.wait=.7}
 }
 listeners.push((name,e)=>{
  if(name==='round'){for(const p of fighters)Object.assign(p,{glisse:0,guet:0,allure:[0,0]});for(const l of Object.values(A.lots)){for(const q of l.planches)q.pret=q.coup=0;for(const c of l.cables){c.pret=0;c.chariot=c.u0}}return}
  if(name!=='tick'||roam.active)return
  const d=e.d,{planches,cables}=A.ici();for(const p of fighters){const v=p.allure||=[0,0],k=min(1,d*9);v[0]=mix(v[0],clamp((p.x-p.prevX)/d,-9,9),k);v[1]=mix(v[1],clamp((p.z-p.prevZ)/d,-9,9),k)}
  for(const c of cables)if(!fighters.some(p=>p.air?.cable===c)&&c.chariot>c.u0)c.chariot=max(c.u0,c.chariot-d*.55)
  if(closing>0)return
  for(const p of fighters){
   if(autre33(p)||p.air||p.carry||p.k&&p.k!=='evade'&&p.k!=='rush'||p.k==='rush'&&p.u<rushStart)continue
   const vx=(p.x-p.prevX)/d,vz=(p.z-p.prevZ)/d,V=hypot(vx,vz),route2=p!==a&&p.road?.to?.agres
   for(const q of planches)if(t>q.pret&&p.floor<.12&&hypot(p.x-q.x,p.z-q.z)<K.planche){const [x,z]=dir(q.h);if(V>1.2&&(vx*x+vz*z)/V>.5||route2===q&&hypot(p.x-q.x,p.z-q.z)<.42&&!clearWay(q.x,q.z,a.x,a.z)){bondir(p,q);break}}
   if(p.air||p.k)continue
   for(const c of cables)if(t>c.pret&&c.chariot<=c.u0+.001&&abs(p.floor-level(c.x,c.z))<.1&&hypot(p.x-c.x,p.z-c.z)<K.prise){const [x,z]=dir(c.h),o=p===a?controls():null,veut=p===a?o.strength>.5&&cos(angleDiff(o.dir,c.h))>.62:route2===c;if(veut){saisir(p,c);break}}
  }
  rivalEnHaut(b,a,d)
 })
 const rejoue=mimic;mimic=e=>{
  if(e.k==='cable'){Object.assign(b,{k:'cable',u:0,d:moveTimes.cable,force:0,done:true});return}
  if(e.k!=='plonge'&&e.k!=='choc'){rejoue(e);if(e.k==='leap')for(const q of A.ici().planches)if(hypot(q.x-e.x,q.z-e.z)<1.6)q.coup=t;return}
  const h=finite(e.r,99)?e.r:b.h,L=finite(e.o,9)?abs(e.o):2;if(closing)return
  Object.assign(b,{k:e.k,u:0,d:moveTimes[e.k],done:true,air:null,alt:0,dir:h,act:(b.act||0)+1})
  if(e.k==='plonge'){const x=e.x-sin(h)*L,z=e.z-cos(h)*L;b.vise={x,z,y:level(x,z)};sifflet();signal('plonge',{p:b,q:a,but:b.vise,dans:.55});return}
  tone(92,34,.34,'triangle',.3);foley(520,80,.36,.42);const D=hypot(a.x-e.x,a.z-e.z);let pris=false
  if(D<K.rayon&&abs(a.floor-e.f)<.9&&!a.air&&a.k!=='fall'&&!evading(a)){pris=impact(a,D>.2?atan2(e.x-a.x,e.z-a.z):h,6.6,false,'slam');if(!pris&&a.guarding)a.tenue=max(a.tenue-.22,.02)}
  signal('choc',{p:b,q:a,touche:pris})
 }
 const tenu=p=>{if(p.air)return p.air.cable;let best=null,m=3;for(const c of A.ici().cables){const X=c.F[0]-c.D[0],Z=c.F[2]-c.D[2],u=clamp(((p.x-c.D[0])*X+(p.z-c.D[2])*Z)/(X*X+Z*Z)),L=hypot(p.x-c.D[0]-X*u,p.z-c.D[2]-Z*u);if(L<m){m=L;best=c;c.vu=u}}if(best)best.chariot=best.vu;return best}
 A.etriers=c=>{const o=c.en(min(c.chariot,c.u1)),v=c.penche||0,s=sin(c.h),k=cos(c.h),y=-.62*cos(v),z=-.62*sin(v);return [-1,1].map(f=>V(o.x+f*.6*k+z*s,o.y+y,o.z-f*.6*s+z*k))}
 const milieu9=V()
 function pendre(p){
  const c=tenu(p);if(!c)return;const r=p.air,w=r?ease(r.time/.24):1,ang=r?r.ang||0:-.1;c.penche=ang*.45;const E=A.etriers(c)
  p.body.rotation.x+=.3*p.tuck*w;p.rig.rotation.x=ang*w;p.root.updateMatrixWorld(true)
  milieu9.set(0,0,0);for(const [i,f] of [[0,-1],[1,1]])milieu9.add(p.body.localToWorld(V(f*.6,1.23,-.04)).sub(E[i]).multiplyScalar(.5))
  milieu9.applyQuaternion(p.root.getWorldQuaternion(new T.Quaternion()).invert()).multiplyScalar(w);p.rig.position.sub(milieu9);p.root.updateMatrixWorld(true);const s9=p.pend9={ang:ang*w,x:milieu9.x,y:milieu9.y,z:milieu9.z,t,m:[]}
  p.hands.forEach((m,i)=>{const but=p.body.worldToLocal(E[i].clone());poseArm(m,s9.m[i]=m.hand.position.clone().lerp(but,w),0,p.outfit!=='armure')})
 }
 function detendre(p){
  const q=p.pend9,w=Math.exp((q.t-t)*10);if(w<.02&&p.tuck<.03||p.k==='fall'){p.pend9=null;return}
  p.body.rotation.x+=.3*p.tuck;p.rig.rotation.x+=q.ang*w;p.rig.position.x-=q.x*w;p.rig.position.y-=q.y*w;p.rig.position.z-=q.z*w
  if(w>.02)p.hands.forEach((m,i)=>poseArm(m,m.hand.position.clone().lerp(q.m[i],w),0,p.outfit!=='armure'))
 }
 const anime=animate;animate=(p,d)=>{const k=p.k;if((k==='cable'||k==='plonge'||k==='choc')&&!p.ride){envol14(p,d);return}anime(p,d);if(p.pend9)detendre(p)}
 function envol14(p,d){
  const k=p.k,r=p.air,cable=k==='cable',fond=k==='plonge',choc=k==='choc'
  const pose=p.pose,point=p.point,arme=fond?ease((r?.time??p.u*moveTimes.plonge)/.2):0,pique=fond?ease(((r?.time??p.u*moveTimes.plonge)-(r?.t0??.24))/.14):0,bas=choc?1-ease((p.u-.45)/.55):0
  p.pose=(A2,B2)=>{pose?.(A2,B2)
   if(cable){const w=r?ease(r.time/.22):1;A2.lerp(V(-.6,1.23,-.04),w);B2.lerp(V(.6,1.23,-.04),w)}
   else if(fond){A2.lerp(V(-.5,.95,-.1),arme);B2.lerp(V(.3,1.16,.1),arme);A2.lerp(V(-.42,.22,-.62),pique);B2.lerp(V(.12,.3,-.98),pique)}
   else{A2.lerp(V(-.56,.12,-.5),bas);B2.lerp(V(.12,-.16,-.86),bas)}}
  if(fond)p.point=[.1*(1-pique),mix(mix(.4,2.1,arme),-.62,pique)];else if(choc)p.point=[0,mix(.4,-.55,bas)]
  anime(p,d);p.pose=pose;p.point=point
  if(cable){p.sword.visible=false;pendre(p)}else if(fond){p.rig.rotation.x=mix(.16*arme,-.62,pique);if(p.pend9)detendre(p)}else{p.pend9=null;p.body.rotation.x-=.42*bas;p.body.position.y-=.2*bas}
 }
}
{
 const A=ressorts,decors={},MAX=8,pose=new T.Object3D(),mires=[a,b].map((p,i)=>{
  const P=[],I=[],arc=(r0,r1,h0,h1,n)=>{const f=P.length/3;for(let k=0;k<=n;k++){const h=mix(h0,h1,k/n);P.push(r0*sin(h),0,r0*cos(h),r1*sin(h),0,r1*cos(h))}for(let k=0;k<n;k++){const q=f+k*2;I.push(q,q+1,q+2,q+1,q+3,q+2)}}
  arc(.9,1,0,tau,40);arc(.13,.2,0,tau,16);for(let k=0;k<4;k++)arc(.5,.82,k*PI/2-.09,k*PI/2+.09,3)
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setIndex(I);const m=new T.Mesh(g,new T.MeshBasicMaterial({color:i?0xff4a30:0x4c93ff,transparent:true,depthWrite:false,side:T.DoubleSide,fog:false}));m.visible=false;m.renderOrder=2;world.add(m);return m})
 let dresser,lames=null,boudins=null,chariots=null,roues=null,pour=''
 if(R.software)dresser=()=>{
  const g=group(land),{planches,cables}=A.ici();for(const q of planches){const s=group(g,q.x,0,q.z);s.rotation.y=q.h;box(s,0,.05,0,1.5,.1,1.6,0x7d5232);box(s,0,.12,-.1,1.2,.05,1.3,0xc08a55);box(s,0,.15,-.45,.9,.03,.18,gold);ring(g,q.X,q.Z,.78,.12,0x305da4,level(q.X,q.Z)+.03)}
  for(const c of cables){for(const [o,w] of [[c.D,1.5],[c.F,0]]){const y=level(o[0],o[2]),s=group(g,o[0],0,o[2]);s.rotation.y=c.h;for(const f of w?[-1,1]:[0])box(s,f*w/2,(y+o[1])/2,0,.2,o[1]-y+.2,.2,0x7d5232);if(w)box(s,0,o[1]+.1,0,1.9,.2,.24,0x9c6b41)}
   const m=box(g,(c.D[0]+c.F[0])/2,(c.D[1]+c.F[1])/2-c.L*.012,(c.D[2]+c.F[2])/2,.05,.05,hypot(c.D[0]-c.F[0],c.D[2]-c.F[2]),0xcaa56a);m.rotation.order='YXZ';m.rotation.y=c.h;m.rotation.x=atan2(c.D[1]-c.F[1],hypot(c.D[0]-c.F[0],c.D[2]-c.F[2]))*-1}
  batch(g);return g}
 else{
  const {pale,miel,miel2,chene,chene2,azurT,gueules,or}=tribunes.outils.couleurs,g=grain,noir=0x2c1e1a,acier=0x8d93a3,paille=0xe3bf62,teinte=i=>i%2?gueules:azurT
  const chevron=(M,z,c,w=.44,e=.13,y=0)=>{for(const f of [-1,1])M.sheet([[f*w,y,z+.2],[0,y,z-.1],[0,y,z-.1+e*1.35],[f*w,y,z+.2+e*1.35]],c,0)}
  const anneau=(M,r0,r1,c,n=28)=>{M.color(c);const f=M.n;for(let i=0;i<=n;i++){const v=tau*i/n;for(const r of [r0,r1])M.vert(r*sin(v),0,r*cos(v),0,1,0,r*sin(v),r*cos(v),g.dalle)}for(let i=0;i<n;i++){const k=f+i*2;M.tri(k,k+1,k+2);M.tri(k+1,k+3,k+2)}}
  const socle=(M,q)=>{const c=teinte(q.i);M.at(q.x,0,q.z,q.h,()=>{
    M.box(0,.012,-.02,1.4,.03,1.5,noir,0,{skip:'u'});for(const f of [-1,1]){M.box(f*.78,.06,-.03,.2,.15,1.78,chene,g.bois,{skip:'u',fade:.7});M.box(f*.78,.145,-.03,.1,.025,1.7,or,0,{skip:'u'})
     M.box(f*.8,.16,.92,.34,.34,.3,miel,g.dalle,{skip:'u',fade:.65});M.lathe(f*.8,.32,.92,[[.085,0],[.06,.08],[.045,.86],[.1,.92],[.06,1.04],[0,1.1]],chene2,g.bois,7);M.sheet([[f*.8,1.2,.94,0],[f*1.42,1.02,.98,.07],[f*.8,.82,.94,0]],c,g.toile);for(const z of [-.7,0,.6])M.ball(f*.78,.16,z,.035,.025,.035,acier,0,5)}
    M.box(0,.07,.82,1.42,.16,.2,chene2,g.bois,{skip:'u'});M.box(0,.045,-.9,1.42,.1,.14,chene2,g.bois,{skip:'u'});for(const f of [-1,0,1])M.lathe(f*.42,.13,.7,[[0,-.12],[.05,-.12],[.05,.12],[0,.12]],acier,0,7,{rz:PI/2})
    M.at(0,.022,-1.4,0,()=>{chevron(M,0,c,.36,.1);chevron(M,-.32,c,.3,.09)})})
   M.at(q.X,level(q.X,q.Z)+.022,q.Z,q.h,()=>{anneau(M,.46,.6,c);anneau(M,.38,.42,or);chevron(M,.04,or,.2,.08,.003)})}
  const fut=(M,[x,y,z],h0,avant,c,orne)=>{const s=level(x,z),h=y-s;M.at(x,s,z,h0,()=>{
    if(s>0&&abs(x)>abs(z)&&layout!=='marche'){M.box(0,.06,0,.74,.12,.74,chene2,g.bois,{fade:.8});M.box(0,.15,0,.5,.1,.5,chene,g.bois);for(const f of [-1,1])for(const k of [-1,1])M.ball(f*.29,.125,k*.29,.04,.025,.04,acier,0,6)}
    else M.lathe(0,0,0,[[.4,0],[.4,.13],[.36,.17],[.27,.24],[0,.25]],miel,g.dalle,12,{fade:.7})
    M.lathe(0,.12,0,[[.172,0],[.15,h*.5],[.125,h+.2],[.125,h+.34]],chene,g.bois,10);M.lathe(0,h+.34,0,[[.125,0],[.17,.06],[.15,.12],[.055,.22],[0,.32]],or,0,10)
    for(const u of [.16,.42,.7])M.lathe(0,h*u,0,[[.172-.04*u,0],[.182-.04*u,.015],[.182-.04*u,.075],[.172-.04*u,.09]],u>.6?or:iron,0,10)
    for(let k=0;k<4;k++)M.at(0,0,0,PI/4+k*PI/2,()=>{M.box(0,.8,.235,.1,1.34,.1,chene2,g.bois,{rx:-.2});M.box(0,.16,.365,.15,.08,.15,iron,0);M.box(0,1.42,.11,.13,.1,.09,iron,0)})
    const zp=avant*.3;for(const f of [-1,1])M.box(f*.075,h-.09,avant*.2,.026,.13,.42,iron,0);M.lathe(0,h-.09,zp,[[0,-.05],[.13,-.05],[.13,-.03],[.09,0],[.13,.03],[.13,.05],[0,.05]],acier,0,14,{rz:PI/2})
    M.strand([[0,h+.026,avant*.36],[0,h+.026,zp],[0,h-.012,avant*.222],[0,h-.09,avant*.186],[0,h*.6,avant*.2],[0,1.62,avant*.215]],()=>.026,0xd0ab70,0,6)
    M.box(0,1.5,avant*.2,.07,.3,.08,chene2,g.bois);for(const f of [-1,1])M.box(0,1.5+f*.13,avant*.27,.06,.05,.12,chene2,g.bois);for(let k=0;k<4;k++)M.lathe(0,1.42+k*.045,avant*.245,[[.085-.004*(k%2),-.022],[.105,0],[.085-.004*(k%2),.022]],k%2?0xc19a5f:0xd0ab70,0,10,{sz:.8});orne(h)})}
  const depart=(M,q)=>{const c=teinte(q.i),h0=q.h;fut(M,q.D,h0,-1,c,h=>{
    M.box(0,h+.12,0,1.9,.17,.19,chene2,g.bois);for(const f of [-1,1]){M.box(f*.95,h+.12,0,.07,.23,.25,or,0);M.box(f*.34,h-.2,0,.1,.78,.1,chene,g.bois,{rz:-f*.78});M.at(f*.6,h+.03,.0,0,()=>craft.banner(M,0,0,.5,clamp(h-2.3,.5,.92),c,null))}
    M.at(0,.022,-1.0,0,()=>{chevron(M,.26,c,.3,.1);chevron(M,-.06,or,.3,.1)})})}
  const arrivee=(M,q)=>{const c=teinte(q.i);fut(M,q.F,q.h,1,c,h=>{M.at(0,h-1.42,.32,0,()=>{
     M.lathe(0,0,0,[[0,-.1],[.44,-.1],[.56,-.07],[.59,.015],[.51,.1],[0,.125]],paille,g.herbe,18,{rx:PI/2});for(const [r,k] of [[.42,c],[.26,0xf6e3b8],[.11,c]])M.lathe(0,0,.01,[[r,.09],[r*.98,.122+.012*(.5-r)],[0,.135+.02*(.5-r)]],k,g.toile,18,{rx:PI/2})
     for(let k=0;k<8;k++){const v=(k+.5)*PI/4;M.box(.568*sin(v),.568*cos(v),.01,.05,.09,.23,0x8a3b2a,0,{rz:-v})}
     for(const f of [-1,1])M.box(f*.21,0,-.125,.14,1.02,.05,chene2,g.bois);for(const y of [-.28,.28])M.box(0,y,-.165,.72,.12,.05,chene,g.bois)})
    for(const y of [h-1.7,h-1.14]){M.box(0,y,.145,.2,.1,.08,iron,0);M.lathe(0,y,0,[[.15,-.05],[.165,-.04],[.165,.04],[.15,.05]],iron,0,10)}
    M.sheet([[0,h+.3,-.06,0],[-.0,h+.18,-.98,.09],[0,h-.06,-.06,0]],c,g.toile)})
   }
  const corde=(M,q)=>{const pts=[],e=.3/q.L;for(let i=0;i<=18;i++){const o=q.en(mix(e,1-e,i/18));pts.push([o.x,o.y+.026,o.z])}M.strand(pts,()=>.026,0xd0ab70,0,6);for(const [u,f] of [[q.u0,-1],[q.u1,1]]){const o=q.en(u+f*.2/q.L);M.lathe(o.x,o.y+.026,o.z,[[0,-.075],[.05,-.075],[.078,-.03],[.078,.03],[.05,.075],[0,.075]],teinte(q.i),0,10,{ry:q.h,rx:PI/2})}}
  dresser=()=>{const M=new Mason(),G=group(land),{planches,cables}=A.ici();for(const q of planches)socle(M,q);const S=tribunes,mats=cables.flatMap((q,i)=>[[depart,q.D],[arrivee,q.F]].map(([f,o],j)=>{const N=new Mason(),n=41+i*2+j;f(N,q);const g=N.geometry();g.setAttribute('sect',new T.BufferAttribute(new Float32Array(N.n).fill(n),1));const m=new T.Mesh(g,S.secteurs[0].murs[0]);m.castShadow=m.receiveShadow=true;G.add(m);S.vue[n]=1;return {m,n,x:o[0],z:o[2],bas:level(o[0],o[2]),haut:o[1]+.6}}));for(const q of cables)corde(M,q);M.build(G,{material:terrasses.matiere});G.userData.mats=mats;return G}
  A.preparer=quoi=>{if(R.software||!lames||decors[quoi])return false;const l0=layout;layout=quoi;try{(decors[quoi]=dresser()).visible=false}finally{layout=l0}return true}
  A.degager=()=>{const L=decors[layout]?.userData.mats;if(!L)return;const S=tribunes,ex=camera.position.x,ey=camera.position.y,ez=camera.position.z,tx=(a.x+b.x)/2,tz=(a.z+b.z)/2
   for(const o of L){let gene=hypot(ex-o.x,ez-o.z)<1.5&&ey<o.haut+.6;for(const [X,Z] of [[a.x,a.z],[b.x,b.z],[tx,tz]]){const dx=X-ex,dz=Z-ez,D=hypot(dx,dz)||1,u=((o.x-ex)*dx+(o.z-ez)*dz)/D,e=abs((o.x-ex)*dz-(o.z-ez)*dx)/D;if(u>-.3&&u<D-.55&&u<7&&e<.62)gene=true}
    const v=S.vue[o.n],q=gene?0:1,w=S.vue[o.n]=abs(q-v)<.03?q:mix(v,q,.16);o.m.visible=w>.01;o.m.castShadow=w>.5;o.m.material=S.secteurs[0].murs[w>.99?0:1]}}
  coulisses.file.push(()=>{
   const L=new Mason();for(let i=0;i<5;i++)L.box((i-2)*.262,.03,-.7,.252,.055,1.42,[0xc58f58,0xb67c48,0xd09a62,0xb98350,0xc58f58][i],g.planche);for(const z of [-.13,-1.3])L.box(0,.062,z,1.34,.024,.13,or,0,{skip:'u'});for(let k=0;k<3;k++)chevron(L,-.42-.29*k,[0xf8ecd0,or,0xf8ecd0][k],.44,.12,.062);L.lathe(0,.03,-1.42,[[0,-.68],[.06,-.68],[.06,.68],[0,.68]],acier,0,8,{rz:PI/2});for(const f of [-1,1])for(const z of [-.13,-1.3])L.ball(f*.52,.075,z,.035,.02,.035,acier,0,5)
   const B=new Mason();for(const f of [-1,1]){const P=[];for(let i=0;i<=30;i++){const v=i/30*tau*3.5;P.push([f*.4+.13*sin(v),i/30,.13*cos(v)])}B.strand(P,()=>.022,acier,0,4)}
   const C=new Mason();for(const f of [-1,1])C.box(f*.062,.03,0,.02,.36,.07,iron,0);C.ball(0,.134,0,.085,.028,.028,or,0,7);C.lathe(0,-.13,0,[[0,-.72],[.045,-.72],[.045,.72],[0,.72]],chene2,g.bois,8,{rz:PI/2});for(const f of [-1,1]){C.ball(f*.73,-.13,0,.065,.065,.065,or,0,7);C.box(f*.6,-.38,0,.03,.44,.1,0x8a3b2a,0);C.lathe(f*.6,-.62,0,[[.02,-.13],[.045,-.1],[.045,.1],[.02,.13]],0xb98d52,0,8,{rx:PI/2})}
   const Z=new Mason();Z.lathe(0,0,0,[[0,-.042],[.03,-.042],[.03,-.024],[.112,-.024],[.118,-.03],[.118,-.018],[.082,0],[.118,.018],[.118,.03],[.112,.024],[.03,.024],[.03,.042],[0,.042]],acier,0,14,{rz:PI/2});for(let k=0;k<5;k++){const v=k*tau/5;for(const f of [-1,1])Z.ball(f*.026,.07*sin(v),.07*cos(v),.008,.018,.018,noir,0,5)}
   const fait=(M,n)=>{const m=new T.InstancedMesh(M.geometry(),terrasses.matiere,n);m.castShadow=m.receiveShadow=true;m.frustumCulled=false;m.count=0;land.add(m);return m};lames=fait(L,MAX);boudins=fait(B,MAX);chariots=fait(C,2);roues=fait(Z,2)})}
 let arene14='';const vu14=[],angle2=q=>{const s=t-q.coup;return !q.coup||s>1.3||s<0?.05:s<.05?mix(.05,1.02,s/.05):.05+.97*Math.exp(-(s-.05)*4.6)*cos((s-.05)*17)}
 listeners.push((name,e)=>{
  if(name==='bond'&&!R.software){fumees.onde?.(e.q.x,0,e.q.z,1.5,.7,.45);fumees.poussiere?.(e.q.x,0,e.q.z,{n:7,v:2.4,taille:.3,force:.45})}
  if(name==='choc'){const p=e.p,y=p.floor;if(!R.software){fumees.onde?.(p.x,y,p.z,2.5,.9,.6);fumees.poussiere?.(p.x,y,p.z,{n:20,v:3.6,taille:.62,force:.7,haut:.9,rayon:.4,vie:1.2});if(e.touche)fumees.eclair?.(e.q.x,y+1.1,e.q.z,1.2,.22)}if(!e.touche)cheer(.5)}
  if(name==='bond'||name==='cable')cheer(.42)
  if(name!=='draw')return
  if(!roam.active)A.degager?.()
  const vue=!roam.active||here.z<37&&!roomNow;if(pour!==layout&&(R.software||lames)){pour=layout;decors[layout]??=dresser()}
  for(const k in decors)decors[k].visible=vue&&k===layout
  mires.forEach((m,i)=>{const p=i?fighters.find(q=>q!==a&&q.k==='plonge')||b:a,o=p.k==='plonge'&&!closing?p.air?.but||p.vise:null;m.visible=!!o&&!roam.active;if(!o)return;const u=clamp((p.air?p.air.time/(p.air.t0+p.air.t1):p.u*2.5)),[rx,rz]=groundTilt(o.x,o.z);m.position.set(o.x,o.y+.06,o.z);m.rotation.set(rx,t*2.4,rz);m.scale.setScalar(mix(2.5,ressorts.reglages.rayon*.8,ease(u)));m.material.opacity=.35+.6*u})
  if(!lames)return;const {planches,cables}=A.ici();lames.visible=boudins.visible=chariots.visible=roues.visible=vue;if(!vue)return
  let n14=0,bouge=arene14!==layout;arene14=layout;for(const q of planches){const o=angle2(q);if(vu14[n14]!==o){vu14[n14]=o;bouge=true}n14++}
  for(const q of cables){let r=null;for(const p of fighters)if(p.air?.cable===q||p.k==='cable'&&!p.air)r??=p;q.tenu14=r;if(!r&&q.penche){q.penche*=.94;if(abs(q.penche)<1e-4)q.penche=0}const v=q.penche||0;if(r||vu14[n14]!==v||vu14[n14+1]!==q.chariot){vu14[n14]=v;vu14[n14+1]=q.chariot;bouge=true}n14+=2}
  if(!bouge)return
  planches.forEach((q,i)=>{const o=angle2(q),s=sin(q.h),c=cos(q.h);pose.rotation.order='YXZ';pose.position.set(q.x+.7*s,.03,q.z+.7*c);pose.rotation.set(o,q.h,0);pose.scale.set(1,1,1);pose.updateMatrix();lames.setMatrixAt(i,pose.matrix);pose.position.set(q.x-.16*s,.0,q.z-.16*c);pose.rotation.set(0,q.h,0);pose.scale.set(1,max(.03,.03+.86*sin(max(0,o))),1);pose.updateMatrix();boudins.setMatrixAt(i,pose.matrix)})
  cables.forEach((q,i)=>{const o=q.en(q.chariot),r=q.tenu14,v=q.penche||0;pose.position.set(o.x,o.y,o.z);pose.rotation.set(v,q.h,0);pose.scale.set(1,1,1);pose.updateMatrix();chariots.setMatrixAt(i,pose.matrix);pose.position.y=o.y+.134;pose.rotation.set(-q.chariot*q.L/.082,q.h,0);pose.updateMatrix();roues.setMatrixAt(i,pose.matrix);if(r&&!paused)fumees.etincelles?.(o.x,o.y+.08,o.z,q.h+PI,{n:1,v:1.8,taille:.014,ouvert:1.2})})
  lames.count=boudins.count=planches.length;chariots.count=roues.count=cables.length;for(const m of [lames,boudins,chariots,roues])m.instanceMatrix.needsUpdate=true
 })
}
//@@ entree.js
'use strict'
if(typeof document==='object')for(const f of ['46px Rocker','40px Germania','700 20px Almendra'])document.fonts?.load?.(f)
const entree={faite:false,ouverte:R.software||typeof document.createElement!=='function',acte:''}
{
 const E=entree,G=gateAngle,dom=typeof document.createElement==='function'&&!!document.body
 const P=(r,s,y)=>[r*sin(G)+s*cos(G),y,r*cos(G)-s*sin(G)],lerp3=(p,q,u)=>p.map((v,i)=>mix(v,q[i],u)),etape=(a0,a1,x)=>ease((x-a0)/(a1-a0))
 const chemin=(K,x)=>{let i=0;while(i<K.length-2&&x>K[i+1][0])i++;const [t0,...k0]=K[i],[t1,...k1]=K[i+1],u=ease((x-t0)/(t1-t0));return {p:lerp3(k0[0],k1[0],u),c:lerp3(k0[1],k1[1],u),f:mix(k0[2],k1[2],u)}}
 let porche=null,herse=null,halo=null,sol0=null
 function batir(){
  if(porche||R.software||!layered)return
  const g=grain,M=new Mason(),nuit=.34,brun=0x8a6d52,pave=0x9a8468;porche=group(land);porche.visible=false
  M.tone=nuit;M.at(0,0,0,G,()=>{
   M.box(0,-.082,25.6,3.2,.12,9,pave,g.dalle,{skip:'u'});for(let i=0;i<9;i++)for(const f of [-1,0,1])M.box(f*1.02,.008,21.7+i*.98,.98,.02,.94,[0x9a8468,0x8c775d,0xa68f72][(i+f+3)%3],g.dalle,{skip:'u'})
   for(const f of [-1,1]){M.sheet([[f*1.5,0,21.3],[f*1.5,0,30],[f*1.5,2.75,30],[f*1.5,2.75,21.3]],brun,g.pierre,{upright:true});for(let i=0;i<5;i++){M.box(f*1.4,1.35,22.1+i*1.75,.24,2.7,.36,0xa88a68,g.dalle,{fade:.7});M.box(f*1.36,2.72,22.1+i*1.75,.34,.16,.46,0xb89a76,g.dalle)}}
   const n=10,arc=(r,k)=>{const v=-PI/2+PI*k/n;return [r*sin(v),2.75+r*cos(v)]};for(let k=0;k<n;k++){const [x0,y0]=arc(1.5,k),[x1,y1]=arc(1.5,k+1);M.sheet([[x0,y0,21.3],[x1,y1,21.3],[x1,y1,30],[x0,y0,30]],k%2?0x8a6d52:0x7d634a,g.pierre);for(let i=0;i<5;i++){const v=-PI/2+PI*(k+.5)/n;M.box(1.42*sin(v),2.75+1.42*cos(v),22.1+i*1.75,.47,.2,.36,k%2?0xa88a68:0x927657,g.dalle,{rz:-v})}}
  });M.tone=1
  M.glaze(0,(x,y,z)=>mix(2.6,.62,ease((hypot(x,z)-21.2)/4.6)));for(const f of [-1,1])M.at(0,0,0,G,()=>craft.lampBody(M,f*1.16,2.35,25.6,.9))
  M.build(porche,{cast:false,receive:false})
  const H=new Mason();H.tone=.5;for(let i=-2;i<=2;i++){H.box(i*.54,2.1,0,.13,3.9,.13,0x7a5236,g.bois);H.lathe(i*.54,.02,0,[[.0,-.16],[.085,.06],[.07,.16]],0x5a5866,0,6);H.box(i*.54,.24,0,.16,.12,.16,0x5a5866,0)}for(let k=0;k<6;k++){H.box(0,.5+k*.62,0,2.6,.13,.1,0x8a5f3d,g.bois);for(let i=-2;i<=2;i++)H.ball(i*.54,.5+k*.62,.08,.04,.04,.03,0x8d93a3,0,5)}
  herse=group(porche);herse.position.set(21.62*sin(G),0,21.62*cos(G));herse.rotation.y=G;H.build(herse,{cast:false,receive:false})
  const Q=[],U=[],I=[],pose=(a0,b0,c0,d0)=>{const n=Q.length/3;for(const [q,u] of [[a0,[0,0]],[b0,[1,0]],[c0,[1,1]],[d0,[0,1]]]){Q.push(...q);U.push(...u)}I.push(n,n+1,n+2,n,n+2,n+3)}
  for(const [y,r1,w] of [[4.0,24.4,1.35],[3.7,26.2,1.4],[2.9,27.6,1.42]])pose(P(21.4,-1.28,y),P(21.4,1.28,y),P(r1,w,0),P(r1,-w,0))
  const gg=new T.BufferGeometry();gg.setAttribute('position',new T.Float32BufferAttribute(Q,3));gg.setAttribute('uv',new T.Float32BufferAttribute(U,2));gg.setIndex(I)
  halo=new T.Mesh(gg,new T.ShaderMaterial({transparent:true,depthWrite:false,side:T.DoubleSide,depthTest:false,blending:T.AdditiveBlending,uniforms:{uVoile:ciel.commun.uVoile,uTime:airs.uTime,force:{value:1}},vertexShader:'varying vec2 q;varying vec3 l;void main(){q=uv;l=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec2 q;varying vec3 l;uniform sampler2D uVoile;uniform float uTime,force;void main(){float n=texture2D(uVoile,vec2(l.x*.05+l.z*.04+uTime*.02,l.y*.09-uTime*.014)).r,raie=texture2D(uVoile,vec2(q.x*.42+uTime*.004,.37)).r;float a=pow(1.-q.y,1.25)*smoothstep(0.,.3,q.x)*smoothstep(1.,.7,q.x)*smoothstep(0.,.08,q.y)*(.3+.9*n)*smoothstep(.3,.62,raie);gl_FragColor=vec4(vec3(1.,.80,.50)*a*force*.42,1.);}'}));halo.renderOrder=5;porche.add(halo)
 }
 const cran=()=>{foley(1500,420,.09,.24);tone(186,96,.1,'square',.03);foley(3600,1700,.05,.08)}
 E.prevoir=()=>!bot||foeLook?.lesson?null:gentle?'calme':wire?'abregee':!E.faite&&fighters.filter(p=>!p.absent).length===2?'complete':presente.cle()!==presente.vus?'presente':'abregee'
 const HERSE=2.25,LICE=4.15
 const jouer=kind=>{
  const P9=presente,s={kind,t:0,saut:0,marques:{},plan:null,depart:fighters.map(p=>[p,p.x,p.z,p.h])},complet=kind==='complete',calme=kind==='calme',court=kind==='abregee'||calme
  const une=(k,x,f)=>{if(s.t>=x&&!s.marques[k]){s.marques[k]=1;f()}},salut=(p,x0,x1)=>{const u=etape(x0,x0+.34,s.t)*(1-etape(x1-.3,x1,s.t));p.pose=u>.01?(A,B)=>{B.lerp(V(.30,.94,-.56),u)}:null;p.point=u>.01?[mix(-.3,0,u),mix(.44,1.45,u)]:null}
  const foule=(x,y,c=0)=>{tribunes.joie[0]=max(tribunes.joie[0],x);tribunes.joie[1]=max(tribunes.joie[1],y);tribunes.chut=mix(tribunes.chut,c,part14(.08))},auPortail=r=>{const [x,,z]=P(r,0,0);P9.poser(a,x,z,G)}
  s.large=P9.large();s.plans=court?[]:P9.plans(kind,complet?LICE:0);s.fin=calme?2.4:court?2.15:s.plans.at(-1).a;P9.vus=P9.cle()
  if(court&&!calme&&!wire){s.face=parade.face(s.depart,s.fin,s,{titre:false});s.face?.debut()}
  if(complet){batir();gate=1;swingGate();if(porche)porche.visible=true;auPortail(23.7);b.h=angle(b,a);tribunes.joie[0]=tribunes.joie[1]=0}
  P9.scene(true,court);for(const p of fighters)p.salute=0
  s.step=d=>{
   s.t+=d;const x=s.t;E.acte=kind+x.toFixed(1)
   if(court){une('noms',.05,()=>{P9.bref();signal('entree',{acte:'bref'})});une('tait',calme?2.1:1.6,P9.brefFin);if(s.face)s.face.pas(x,d);else fighters.forEach((p,i)=>salut(p,.15+.1*i,s.fin-.45+.05*i));foule(.9,.9)}
   else if(complet&&x<LICE){
    if(typeof bande18==='object')bande18.herse(x)
    for(let i=0;i<7;i++)une('cran'+i,.42+i*.23,()=>{cran();if(i%2===0&&!R.software)fumees.poussiere?.(...P(21.5,-1+i*.33,3.7),{n:4,v:.35,taille:.24,force:.5,haut:-2.4,vie:1.5,sol:3.7,teinte:fumees.teintes?.pierre})})
    une('herse',.4,()=>signal('entree',{acte:'herse'}));une('lice',HERSE,()=>{auPortail(18.7);if(porche)porche.visible=false;roar.value=1.6;roar.at=t;roar.from=G;foley(620,420,1.6,.2);foley(1200,800,1.2,.12);signal('entree',{acte:'lice'})})
    une('ola',2.9,()=>{tribunes.ola.prete=0;tribunes.lancerOla?.()});une('fanfare',2.5,()=>signal('entree',{acte:'fanfare'}))
    if(x>1.35)move(a,G,(x<HERSE?1.75:3.3)*d*etape(1.35,1.7,x));foule(x>2.2?1.35:.2,x>2.2?1.2:.2)
   }else if(!s.saut){
    const n=s.plans.find(q=>x<q.a)||s.plans.at(-1);if(n!==s.plan){if(!s.plan&&typeof bande18==='object')bande18.herseFinie();s.plan?.fin?.();if(!s.plan&&!complet){const appel=()=>{tribunes.ola.prete=0;tribunes.lancerOla?.();signal('entree',{acte:'appel'})};typeof bande18==='object'?bande18.muet(appel):appel()}s.plan=n;s.plan9=s.plans.indexOf(n);if(porche)porche.visible=false;if(n.quoi==='salut'){n.face=parade.face(s.depart,n.d,s);if(n.face)n.face.debut();else{P9.placer(s.depart);P9.face()}signal('entree',{acte:'salut'})}if(!s.ouvert&&!complet)parade.eclat(1,460,'#120a06');s.ouvert=1;n.debut?.()}
    if(!n.face)parade.pouls(x-s.plans.debut,s.plans.temps,s);n.pas?.(x-n.de,d);if(n.face)n.face.pas(x-n.de,d);else if(n.quoi==='salut'){for(const p of fighters)salut(p,n.de-.1,n.a-.05);foule(.3,.3,1)}else foule(1.15,1.15)
   }
   {const o=tribunes.ola;if(o.reste>0){o.reste-=d;o.angle+=o.sens*d*3.5;o.force=clamp(o.reste*1.4)}else o.force=0;for(const k of [0,1])tribunes.joie[k]=max(0,tribunes.joie[k]-d*.62);roar.value=max(0,roar.value-d*.7)}
   if(s.saut)s.saut+=d;if(s.t>=s.fin||s.saut>.3)s.finir()
   if(!wire){for(const p of fighters){p.prevX=p.x;p.prevZ=p.z;if(p.root.visible&&!p.fige9)animate(p,d*(s.lent??1))}parade.etendard.pas(d);fx(d*(s.lent??1))}
  }
  const ranger=()=>{s.plan?.fin?.();s.plan=null;s.face?.fin();P9.placer(s.depart);if(porche)porche.visible=false;for(const p of fighters){p.pose=null;p.point=null;p.salute=0}}
  s.passer=()=>{if(s.t<.25||s.saut)return;s.saut=.001;s.fige=s.vue;if(!court||s.face)ranger();P9.tait();signal('entree',{acte:'passe'})}
  s.finir=()=>{
   if(stage!==s)return;stage=null;E.acte='';parade.sujet=null;parade.plier();if(!court||s.face)ranger();else for(const p of fighters){p.pose=null;p.point=null;p.salute=0}if(complet){gate=0;swingGate()}P9.scene(false)
   b.nextThrow=t+3.1;tribunes.ola.prete=t+5;tribunes.chut=0;say('En garde !',1.2);parade.geste('garde',1,()=>{tone(147,73,.5,'triangle',.2);foley(300,90,.3,.24)});signal('entree',{acte:'fin'})
  }
  s.draw=()=>{
   const rend=R.render,foule0=animateCrowd;R.render=(w,c)=>{if(c!==camera)rend.call(R,w,c)};animateCrowd=()=>{};image();R.render=rend;animateCrowd=foule0
   const jeu={p:camera.position.toArray(),q:camera.quaternion.clone(),f:camera.fov},x=s.t,haut=clamp((1.2-camera.aspect)/.75),k=1+.42*haut,n=s.plan,A2=[a.x,a.floor,a.z],B2=[b.x,b.floor,b.z],recul=7+.8*max(0,fighters.length-2);let o,fondu=0
   const ensemble=(h,y)=>{const m=[(A2[0]+B2[0])/2,1.15+max(A2[1],B2[1]),(A2[2]+B2[2])/2];return {p:[m[0]+sin(h)*recul*k,m[1]+y,m[2]+cos(h)*recul*k],c:m,f:45+8*haut}}
   if(s.fige)o=s.fige
   else if(calme)o=ensemble(yaw-.12,.1)
   else if(s.face){const r=s.face.vue(x);o=r.o;fondu=r.fondu;parade.flou=r.flou}
   else if(court){o=ensemble(yaw+mix(-.62,-.1,etape(0,1.6,x)),-.3+.4*x);fondu=etape(.85,2.1,x)}
   else if(complet&&x<HERSE)o=chemin([[0,P(29.5,.5,.85),P(20,0,2.05),44+12*haut],[HERSE,P(28.1,.3,1.15),P(18,0,1.9),42+12*haut]],x)
   else if(complet&&x<LICE)o=chemin([[HERSE,P(23.6,.1,1.9),P(13,0,2.0),50+10*haut],[2.9,P(19.4,.5,2.5),P(8,0,2.0),56+8*haut],[3.6,P(18.7,2.3,6.0),P(1,.6,1.5),58+8*haut],[LICE,P(18.6,3.2,7.3),P(-1,.9,1.6),56+8*haut]],x)
   else if(n?.vue)o=n.vue(x-n.de)
   else if(n?.face){const r=n.face.vue(x-n.de);o=r.o;fondu=r.fondu;parade.flou=r.flou}
   else{o=s.large;if(n)fondu=etape(n.de+.55,n.a-.05,x)}
   s.vue=o;if(s.saut)fondu=max(fondu,ease(s.saut/.28))
   camera.position.set(...o.p);camera.lookAt(...o.c);if(o.r)camera.rotateZ(o.r);camera.position.lerp(V(...jeu.p),fondu);camera.quaternion.slerp(jeu.q,fondu);camera.fov=mix(o.f,jeu.f,fondu);camera.updateProjectionMatrix()
   {const g=level(camera.position.x,camera.position.z);if(camera.position.y<g+(g>.1?.5:.16))camera.position.y=g+(g>.1?.5:.16)}
   for(const w of walls)w.visible=fondu<.6||w.visible
   if(n?.p&&typeof cohue==='object'&&cohue.champs){const p=n.p;cohue.champs.uBleu.value.set(p.x,1.2,p.z);cohue.champs.uRouge.value.set(p.x,1.2,p.z)}
   const sombre=complet&&x<2.9&&!s.saut?x<HERSE?.40:mix(1.32,1,etape(HERSE,2.9,x)):1;if(halo){halo.visible=x<HERSE;halo.material.uniforms.force.value=.5+.9*etape(.4,2,x)}if(herse)herse.position.y=3.86*etape(.42,2.05,x)+.05*sin(x*40)*(x>.42&&x<2?1:0)
   const F9=s.face||n?.face;if(!F9)parade.flou=1;parade.sujet=s.saut||s.fige?null:F9?F9.sujet():court||!n?null:n.o?{x:n.o.x,z:n.o.z,r:6.4}:n.p?{x:n.p.x,z:n.p.z,r:4.4}:null
   peindre27(()=>apparat.peindre(sombre,s.saut?0:1));return true
  }
  stage=s;if(complet)E.faite=true;return s
 }
 E.lever=()=>{const kind=!R.software&&E.ouverte?E.prevoir():null;if(kind)jouer(kind)}
 E.jouer=jouer;E.batir=batir
 const pas=step,image=draw,touche=queueAction
 step=d=>{if(!stage||roam.active){pas(d);return}if(wire){stage.step(d);pas(d)}else{t+=d*(stage.lent??1);stage.step(d)}}
 draw=()=>{if(stage&&!roam.active&&!ended)stage.draw();else image()}
 queueAction=k=>{if(stage&&!roam.active&&!wire){stage.passer();return}touche(k)}
 listeners.push((name,e)=>{
  if(name==='round'){stage?.finir();E.manche=t}
  if(name==='town'&&e.open)stage?.finir()
  if(name==='ready'&&!E.ouverte){E.ouverte=true;if(typeof aisance==='object'&&aisance.loge)miroir.face=0;else reflect(true);const r=$('#rideau');if(r&&!depart.encours){r.classList?.add('leve');setTimeout(()=>r.remove?.(),900)}if(bot&&!depart.encours&&!roam.active&&!ended&&!(t-(E.manche??t)>1.2)){const kind=E.prevoir();if(kind)jouer(kind)}}
 })
 if(dom){
  document.addEventListener('pointerdown',()=>{if(stage&&!paused&&!wire)stage.passer()},{capture:true,passive:true})
  document.addEventListener('keydown',e=>{if(stage&&!paused&&!wire&&['Space','Enter','ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(e.code))stage.passer()},{capture:true})
  if(E.ouverte&&!depart.encours)$('#rideau')?.remove?.()
 }
}
//@@
