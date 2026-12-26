// Les Heaumes : 23 scripts du jeu réunis en un fichier, chacun après sa marque. depart.js les lance un par un, dans l’ordre.
//@@ dragon.js
'use strict'
// Le petit dragon. L'aile porte le corps, les pattes se replient sous le ventre, la queue équilibre, la tête reste calme.
// Une bête de betes.js, avec sa propre ossature animée : chaque geste ne fait que pousser des ressorts, on l'interrompt quand on veut et rien ne saute.
// Les espèces (allure, souffle, cri) viennent de couvee.js, les feux de braises.js, la façon de suivre son chevalier d'envol.js.
const especes10={},repos10={}
// Les cordes : vivacité, puis amorti (1 : sans rebond).
const cordes10={
 haut:[13,.60],cote:[11,.8],avance:[11,.8],tangue:[12,.72],vire:[11,.8],roule:[10,.74],croupe:[12,.7],hanche:[11,.7],dehanche:[11,.6],
 cou:[13,.70],couY:[12,.74],couZ:[12,.74],tete:[15,.68],teteY:[14,.72],teteZ:[11,.66],
 gueule:[26,.8],langue:[18,.7],cilG:[42,1],cilD:[42,1],sous:[24,1],sourcil:[18,.7],fronce:[18,.8],rire:[13,.9],pupille:[8,.8],ouieG:[17,.40],ouieD:[17,.40],
 ouvreG:[13,.72],ouvreD:[13,.72],leveG:[13,.60],leveD:[13,.60],avantG:[12,.7],avantD:[12,.7],tordG:[12,.7],tordD:[12,.7],vouteG:[11,.78],vouteD:[11,.78],doigts:[15,.55],
 queueX:[10,.6],queueY:[9,.6],boucle:[7,.8],crosse:[7,.75],bat:[6,1],batF:[5,1],px:[9,.9],pz:[9,.9],cap:[7,.9],saut:[34,.95],train:[9,.62],fente:[7,.8]}
for(let i=0;i<4;i++)Object.assign(cordes10,{['p'+i]:[17,.9],['x'+i]:[16,.7],['y'+i]:[17,.66],['z'+i]:[16,.7],['r'+i]:[18,.7],['o'+i]:[16,.6]}) // une patte levée : poids, place, bascule, orteils
const noms10=Object.keys(cordes10);for(const k of noms10)repos10[k]=0;Object.assign(repos10,{ouieG:.12,ouieD:.12,batF:1.7})
// Quatre-vingt-cinq cordes à chaque image : leurs valeurs tiennent dans un tableau de nombres, on les appelle par leur nom.
const vives10=Float64Array.from(noms10,k=>cordes10[k][0]),amortis10=Float64Array.from(noms10,k=>cordes10[k][1]),depart10=Float64Array.from(noms10,k=>repos10[k])
class Cordes10{constructor(){this.v=depart10.slice()}}
noms10.forEach((k,i)=>Object.defineProperty(Cordes10.prototype,k,{get(){return this.v[i]},set(x){this.v[i]=x}}))
// Un battement : l'aile descend plus longtemps qu'elle ne remonte. 1 en haut, -1 en bas.
const descente10=.57,battue10=p=>{p-=floor(p);return p<descente10?cos(PI*p/descente10):-cos(PI*(p-descente10)/(1-descente10))},remontee10=p=>{p-=floor(p);return p<descente10?0:sin(PI*(p-descente10)/(1-descente10))**2},poussee10=p=>{p-=floor(p);return p<descente10?sin(PI*p/descente10):-.55*sin(PI*(p-descente10)/(1-descente10))}
const cloche10=(a,b,c,d,x)=>lisse9(a,b,x)*(1-lisse9(c,d,x)),vraiVol10={f:2.15,ample:.92,dièdre:.20,plane:.45,cabre:.60,bat:.050} // cadence ; amplitude ; tenue des ailes ; part de planés ; buste dressé sur place ; course du corps
const q0=new T.Quaternion(),q1=new T.Quaternion(),q2=new T.Quaternion(),q3=new T.Quaternion(),qM10=new T.Quaternion(),v0=V(),v1=V(),v2=V(),v3=V(),v4=V(),v5=V(),xx10=V(1,0,0)
// Les fichiers de dragons sont tassés (différences, puis deflate) : on les ouvre ici, sans rien demander au navigateur.
function gonfler10(S,i){
 let o=new Uint8Array(S.length*4),n=0,b=0,m=0;const place=k=>{if(n+k>o.length){const p=new Uint8Array(max(o.length*2,n+k));p.set(o);o=p}},fini=S.length+4,bits=k=>{while(m<k){if(i>fini)throw Error('fichier abîmé');b|=S[i++]<<m;m+=8}const v=b&(1<<k)-1;b>>>=k;m-=k;return v}
 const arbre=L=>{const N=new Uint16Array(16),D=new Uint16Array(16),T=new Uint16Array(L.length);for(const l of L)N[l]++;N[0]=0;for(let k=1;k<16;k++)D[k]=D[k-1]+N[k-1];const V9=new Uint16Array(1024),C9=new Uint16Array(16);for(let k=1,c=0;k<16;k++)C9[k]=c=c+(k>1?N[k-1]:0)<<1;for(let k=0;k<L.length;k++)if(L[k]){T[D[L[k]]++]=k;const l=L[k],c=C9[l]++;if(l<11){let q=0;for(let w=0;w<l;w++)q|=(c>>w&1)<<l-1-w;for(;q<1024;q+=1<<l)V9[q]=k<<4|l}}return {N,T,V9}},lit=({N,T,V9})=>{while(m<10&&i<S.length){b|=S[i++]<<m;m+=8}const v=V9[b&1023],r=v&15;if(v&&r<=m){b>>>=r;m-=r;return v>>4}let c=0,f=0,x=0;for(let l=1;;l++){if(l>15)throw Error('fichier abîmé');c|=bits(1);const k=N[l];if(c-k<f)return T[x+c-f];x+=k;f=f+k<<1;c<<=1}}
 const lb=[3,4,5,6,7,8,9,10,11,13,15,17,19,23,27,31,35,43,51,59,67,83,99,115,131,163,195,227,258],le=[0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0],db=[1,2,3,4,5,7,9,13,17,25,33,49,65,97,129,193,257,385,513,769,1025,1537,2049,3073,4097,6145,8193,12289,16385,24577],de=[0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13],ordre=[16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]
 for(let fin=0;!fin;){fin=bits(1);const k=bits(2);if(!k){i-=m>>3;b=m=0;const l=S[i]|S[i+1]<<8;i+=4;place(l);o.set(S.subarray(i,i+l),n);n+=l;i+=l;continue}
  let A,B;if(k===1){const L=new Uint8Array(288);for(let q=0;q<288;q++)L[q]=q<144?8:q<256?9:q<280?7:8;A=arbre(L);B=arbre(new Uint8Array(30).fill(5))}else{const a=bits(5)+257,c=bits(5)+1,e=bits(4)+4,L=new Uint8Array(19);for(let q=0;q<e;q++)L[ordre[q]]=bits(3);const H=arbre(L),Z=new Uint8Array(a+c);for(let q=0;q<a+c;){const s=lit(H);if(s<16)Z[q++]=s;else{const v=s===16?Z[q-1]:0,r=s===16?3+bits(2):s===17?3+bits(3):11+bits(7);for(let w=0;w<r;w++)Z[q++]=v}}A=arbre(Z.subarray(0,a));B=arbre(Z.subarray(a))}
  for(;;){const s=lit(A);if(s<256){place(1);o[n++]=s}else if(s===256)break;else{const l=lb[s-257]+bits(le[s-257]),q=lit(B),d=db[q]+bits(de[q]);place(l);for(let w=0;w<l;w++,n++)o[n]=o[n-d]}}}
 return o.subarray(0,n)
}
function ouvrir10(S){
 const o=gonfler10(S,3),V9=new DataView(o.buffer,o.byteOffset,o.length),j=V9.getUint32(0,true),total=V9.getUint32(4,true),n=V9.getUint32(8,true),B=new ArrayBuffer(4+j+total),b=new Uint8Array(B);new DataView(B).setUint32(0,j,true);b.set(o.subarray(12,12+j),4);let i=12+j
 for(let s=0;s<n;s++){const at=4+j+V9.getUint32(i,true),N=V9.getUint32(i+4,true),k=o[i+8],w=o[i+9],M=N*k;i+=12;if(w===2){const v=new Uint16Array(B,at,M);for(let c=0;c<k;c++){let a=0;for(let q=0;q<N;q++){a=a+o[i+c*N+q]+(o[i+M+c*N+q]<<8)&65535;v[q*k+c]=a}}}else for(let c=0;c<k;c++){let a=0;for(let q=0;q<N;q++){a=a+o[i+c*N+q]&255;b[at+q*k+c]=a}}i+=M*w}
 return B
}
// Ce que les fichiers de dragons ont en plus : la place de chaque écaille, des parures en fin de liste, et chaque morceau allégé pour le lointain.
function completer10(F,buf,at){
 const h=F.h,N=h.n,g=F.g,net=new Uint8Array(buf,at+h.r,N),l=g.attributes.lock.array;for(let i=0;i<N;i++)l[i*4+3]=net[i];g.setAttribute('ecu',new T.BufferAttribute(new Int16Array(buf,at+h.e,N*2),2))
 F.tout=g.index.array;F.parts=h.parts||{corps:[0,h.f]};F.tout1=new Uint16Array(buf,at+h.l,h.lf*3).slice();F.parts1=h.partsl||{corps:[0,h.lf]};F.tailles=new Map();F.oeil10=h.yeux.c[1];F.sommets10=g;F.loin=forme10(F,'dos',1);F.g=forme10(F,'')
 // La peau du grand pan, au repos : tenue par la hanche, le coude et le bout du dernier doigt (atelier/ailes.py).
 if(h.voile)F.voile10=[-1,1].map(f=>{const L=f<0?'G':'D',v=q=>V(q[0]*f,q[1],q[2]),H=v(h.voile.h),bout=v(h.voile.t),x=F.os[F.id['availe'+L]].rest.clone().sub(H),y=bout.clone().sub(H);return {L,H,q:h.voile.q,chaine:['phal'+h.voile.n+L,'doigt'+h.voile.n+L,'availe'+L,'aile'+L],bout:bout.sub(F.os[F.id['phal'+h.voile.n+L]].rest),inverse:new T.Matrix4().makeBasis(x,y,x.clone().cross(y).normalize()).invert()}})
 // Ce que la queue porte sous elle, maillon par maillon : elle garde cette distance au sol (un lampion ne traîne pas par terre).
 const P=g.attributes.position.array,S=g.attributes.skinIndex.array,o=F.os,n=[];for(let i=1;F.id['queue'+i]!==undefined;i++)n.push(o[F.id['queue'+i]].rest);const r=F.dessous10=n.map(()=>.02),l9=F.large10=n.map(()=>.02),d9=F.dessus10=n.map(()=>.02),fA=n.at(-1),fD=fA.clone().sub(n.at(-2)).normalize();F.bout10=.05;for(let i=0;i<N;i++){const k=n.indexOf(o[S[i*4]].rest);if(k<0)continue;const A=n[k],B=n[k+1]||A.clone().multiplyScalar(2).sub(n[k-1]),u=clamp((P[i*3+2]-A.z)/((B.z-A.z)||1),0,1.6);r[k]=max(r[k],min(.24,A.y+(B.y-A.y)*u-P[i*3+1]));l9[k]=max(l9[k],min(.20,abs(P[i*3])));d9[k]=max(d9[k],min(.24,P[i*3+1]-A.y-(B.y-A.y)*u));if(k===n.length-1)F.bout10=max(F.bout10,(P[i*3]-fA.x)*fD.x+(P[i*3+1]-fA.y)*fD.y+(P[i*3+2]-fA.z)*fD.z)}
}
// Le corps, plus les parures portées : une seule géométrie par assortiment, les sommets sont partagés. loin : les mêmes morceaux, allégés.
function forme10(F,parures,loin){
 const cle=loin?'~'+parures:parures,P=loin?F.parts1:F.parts,X=loin?F.tout1:F.tout,S=F.sommets10;let g=F.tailles.get(cle);if(g)return g;const L=['corps',...parures.split(' ')].map(k=>P[k]).filter(q=>q&&q[1]),n=L.reduce((s,q)=>s+q[1],0),I=new Uint16Array(n*3);let o=0;for(const [a,c] of L){I.set(X.subarray(a*3,(a+c)*3),o);o+=c*3}
 g=new T.BufferGeometry();for(const k in S.attributes)g.setAttribute(k,S.attributes[k]);g.setIndex(new T.BufferAttribute(I,1));g.boundingSphere=S.boundingSphere;F.tailles.set(cle,g);return g
}
// La matière des dragons, leurs souffles et l'œuf se préparent en coulisse, une fois pour toutes les espèces, avant que le premier n'entre en scène : la forme simple tient sa place en attendant.
const coulisse10=[];let chaud10=null
function chauffer10(F){
 if(chaud10)return chaud10;return chaud10=new Promise(ok=>{const fin=()=>{chaud10.pret=true;ok()};setTimeout(fin,2500);try{const L=coulisse10.loges=[new T.SkinnedMesh(F.g,robe10(F.nom)),...coulisse10.map(f=>f())];R.compileAsync({traverse:f=>L.forEach(f),traverseVisible(){}},camera,world).then(fin,fin)}catch(e){fin()}})
}
{const avant=recevoirBete;recevoirBete=F=>{if(F.h.v!==2||R.software||!R.compileAsync||chaud10?.pret)avant(F);else chauffer10(F).then(()=>avant(F))}}
class Dragon extends Bete{
 constructor(F,parent,look){
  super(F,parent,look);if(F.h.v===2){const u=this.m.material.userData.u;this.m.material.dispose();this.m.material=robe10(F.nom);this.u=this.m.material.userData.u;this.u.uVoile.value.x=F.h.voile?.p||6;this.habiller(look)}this.vole=true;this.oiseau=false;this.esp=especes10[F.nom]||{};this.air={...vraiVol10,...this.esp.air};this.c=new Cordes10;this.cv=new Cordes10;this.but=new Cordes10;this.cv.v.fill(0)
  this.car=naturels9[F.nom]||naturels9.dragonnet;const id=F.id;for(const z of F.voile10||[])this.b['voile'+z.L].matrixAutoUpdate=false;this.nq=0;while('queue'+(this.nq+1) in id)this.nq++;this.nd=0;while('doigt'+(this.nd+1)+'G' in id)this.nd++
  const L=[];for(let i=1;i<=this.nq;i++)L.push(F.os[id['queue'+i]].rest);L.push(L.at(-1).clone().addScaledVector(L.at(-1).clone().sub(L.at(-2)),.9));this.maillons=L.slice(1).map((p,i)=>p.clone().sub(L[i]));if(F.bout10)this.maillons.at(-1).setLength(F.bout10);this.noeuds=L.map(()=>V());this.passe=L.map(()=>V());this.vises=L.map(()=>V());this.chaineVide=true;this.dt=0
  Object.assign(this,{appui:null,vl:0,acc:0,vPrec:0,vyL:0,vyP:0,haute:0,train:0,ouvert:0,freine:0,pas10:0,sautille:0,posee:1,attente:0,croise:0,penchee:0,memoire:[],paires:new Set(),pose10:[0,0,0,0,0,0,0,0],fige10:0,brule:0})
 }
 // La hauteur au-dessus de ce qui le porte : le sol, ou l'appui qu'on lui a donné (tabouret, épaule, corbeille).
 support(){return this.appui??(this.socle?this.y:level(this.x,this.z))}
 place(d){
  const m=this.m;m.position.set(this.c.px,0,this.c.pz);m.rotation.y=this.c.cap;m.updateWorldMatrix(true,false);const e=m.matrixWorld.elements,x=e[12],y=e[13],z=e[14],h=atan2(e[8],e[10]),s=hypot(e[0],e[1],e[2]);this.s=s
  if(this.x===null||hypot(x-this.x,z-this.z)>1.6||abs(y-this.y)>1.2){this.v=this.vl=this.tour=this.vy=this.vyL=this.vyP=this.vPrec=this.acc=0;this.chaineVide=true;for(const f of this.pieds){f.x=null;f.u=null}}
  else if(d>0){const dx=(x-this.x)/d,dz=(z-this.z)/d,sn=sin(h),cs=cos(h);this.v=vers9(this.v,clamp(-sn*dx-cs*dz,-3,14),14,d);this.vl=vers9(this.vl,clamp(cs*dx-sn*dz,-6,6),10,d);this.tour=vers9(this.tour,clamp(angleDiff(h,this.h)/d,-7,7),10,d);this.vy=(y-this.y)/d;this.vyL=vers9(this.vyL,clamp(this.vy,-6,6),12,d);this.acc=vers9(this.acc,clamp((this.v-this.vPrec)/d,-14,14),8,d);this.vPrec=this.v}
  this.x=x;this.y=y;this.z=z;this.h=h
 }
 sol(x,z){if(this.appui!==null||this.socle)return this.appui??this.y;const g=level(x,z);return abs(g-this.y)>.42?this.y:g}
 reprendre(){super.reprendre();this.c.v.set(depart10);this.cv.v.fill(0);this.ouvert=this.veut.vol?1:0;this.chaineVide=true}
 dire(k,dir){if(this.geste===k)return;const g=gestes10[k];if(!g){super.dire(k,dir);return}this.geste=k;this.gt=0;this.gd=Array.isArray(g.d)?hasard9(...g.d):g.d;this.cote=dir??(hasard9()<.5?-1:1);this.fait=0;this.alea=hasard9();g.debut?.(this);this.debut?.(k)}
 tait(){const g=gestes10[this.geste];g?.fin?.(this);this.geste='';this.suite=(this.calme?6:2.0)+hasard9(this.calme?7:4.2)}
 vivre(d){
  this.place(d);this.horloge+=d;this.dt=min(.12,this.dt+d);const w=this.veut,C=this.but,vite=hypot(this.v,this.vl),c=this.horloge,bouge=vite>.12||abs(this.tour)>.9,E=this.esp;C.v.set(depart10);this.pose10.fill(0);this.fige10=0
  const haut=max(0,(this.y-this.support())/this.s),descend=clamp(-this.vyL/1.1);this.haute=haut
  // États de fond : en l'air, assis, couché, endormi, en fête.
  this.vol=vers9(this.vol,w.vol,w.vol?7:8,d);this.assis=vers9(this.assis,bouge||w.vol?0:w.assis,bouge?14:6,d);this.couche=vers9(this.couche,bouge||w.vol?0:w.couche,bouge?12:4,d);this.dodo=vers9(this.dodo,w.dodo&&this.couche>.6?1:0,1.3,d);if(this.couche<.02&&this.assis<.02)this.sens=hasard9()<.5?-1:1; // le côté où la queue s'enroule : choisi debout, gardé tant qu'il est assis ou couché
  this.joie=vers9(this.joie,w.joie?1:0,w.joie?9:2.6,d)
  // Le train : sorti près du sol et quand il freine, replié dès qu'il a pris l'air.
  const pres=1-lisse9(.16,.74,haut),pose=w.vol?pres*(descend>.12||this.freine>.4?1:.25):1;this.approche=vers9(this.approche||0,w.vol?pres*clamp(descend*1.6+this.freine):0,8,d);C.train=w.vol?1-pose:0
  this.croise=vers9(this.croise,clamp((this.v-1.0)/3.6),3.4,d);this.freine=vers9(this.freine,clamp(-this.acc/7+(this.approche>.3?.55:0)),7,d);C.fente=this.croise
  // Il touche terre : le corps se tasse puis remonte, les ailes restent ouvertes un instant et se secouent.
  if(w.vol&&haut>.16)this.envole=1;else if(this.envole&&(!w.vol||haut<.03)){this.envole=0;this.posee=0;this.cv.haut-=clamp(.9-this.vyL*.5,.9,1.4);this.cv.tangue-=1.2;this.cv.tete-=1.6;this.cv.ouieG-=5;this.cv.ouieD-=5;this.touche?.()}
  this.posee+=d;if(w.vol&&!this.avantVol){this.elan10=0;this.cv.haut-=.9}this.avantVol=w.vol;this.elan10=(this.elan10??9)+d
  if(this.ramasse){this.ramasse=0;C.haut-=.095;C.tangue+=.03;C.croupe-=.16;C.tete-=.05;C.cou-=.16;C.avance+=.02;C.ouvreG=C.ouvreD=.62;C.leveG=C.leveD=.62;C.avantG=C.avantD=-.2;C.ouieG=C.ouieD=-.3;C.fronce=.25} // il prend son élan
  if(this.posee<.55&&!w.vol){const k=1-this.posee/.55;C.ouvreG=C.ouvreD=.9*k;C.leveG=C.leveD=.55*k+.16*sin(this.posee*46)*k;C.ouieG=C.ouieD=.7*k}
  this.geler?.(d);this.gestuelle(d,bouge,C);this.regarder(d,C,vite)
  {const a=this.c.v,b=this.cv.v,g=C.v,vif=this.vif||1;for(let i=0;i<a.length;i++){const r=vives10[i]*vif,f=1+2*d*amortis10[i]*r,o=r*r*d,e=1/(f+o*d),x=a[i],y=g[i];a[i]=(f*x+d*b[i]+o*d*y)*e;b[i]=(b[i]+o*(y-x))*e}}
  this.respire(d,vite);this.ailes(d,vite);this.marcher(d,vite);this.gueule=this.c.gueule;this.apres?.(d)
 }
 // Un geste à la fois, tiré au sort sans jamais refaire deux fois la même suite.
 gestuelle(d,bouge,C){
  const w=this.veut,g=gestes10[this.geste];this.vif=1
  if(this.geste&&!g){this.gt+=d;if(this.gt>=this.gd)this.tait();this.gk=0;this.gu=0;return}
  if(g){this.gt+=d;if(this.gt>=this.gd||bouge&&!g.libre&&!g.bouge||w.vol&&!g.vol&&this.vol>.4)this.tait()}
  else if(!w.joie&&this.dodo<.3&&!bouge&&(this.suite-=d)<0){const k=this.choisir();if(k)this.dire(k);else this.suite=1}
  const h=gestes10[this.geste],u=h?clamp(this.gt/this.gd):0,k=h?lisse9(0,h.entre??.16,u)*(1-lisse9(1-(h.sort??.18),1,u)):0;this.gk=k;this.gu=u;if(h){this.vif=h.vif||1;h.fait(this,C,u,k,this.gt)}
 }
 choisir(){
  const vol=this.vol>.4,L=[];for(const k in gestes10){const g=gestes10[k];if(g.appel||!g.poids||vol!==!!(g.vol===true)&&g.vol!==2||this.couche>.5&&!g.couche||(this.sage||this.appui!==null&&!g.perche)&&!g.sage||this.face&&!g.face||g.si&&!g.si(this))continue;const n=this.memoire.lastIndexOf(k),age=n<0?9:this.memoire.length-n;if(age<4||this.paires.has((this.memoire.at(-1)||'')+'>'+k))continue;L.push([k,g.poids*min(1,age/7)*(this.esp.gouts?.[k]??1)])}
  if(!L.length){this.paires.clear();return null}let s=0;for(const q of L)s+=q[1];s*=hasard9();for(const q of L)if((s-=q[1])<=0){const k=q[0];this.paires.add((this.memoire.at(-1)||'')+'>'+k);this.memoire.push(k);if(this.memoire.length>12)this.memoire.shift();return k}return L[0][0]
 }
 // Les yeux partent d'abord, la tête suit, le cou accompagne.
 regarder(d,C,vite){
  let ly=0,lp=0;const cible=this.regard10||this.vise;if(cible){const dx=cible.x-this.x,dz=cible.z-this.z,L=hypot(dx,dz);ly=angleDiff(atan2(-dx,-dz),this.h);lp=atan2(cible.y-(this.y+(this.F.oeil10??.56)*this.s),max(.35,L));const m=1.25;if(abs(ly)>m+.5){ly=0;lp*=.3}ly=clamp(ly,-m,m);lp=clamp(lp,-.6,.7)}
  else{const q=this.horloge*.31;ly=.5*sin(q*2.1)*sin(q*.83+1.7);lp=.12*sin(q*1.3)}
  const f=this.fige10||0;ly*=1-f;lp*=1-f;if(this.vol>.5&&!cible)ly=clamp(this.tour*.22,-.6,.6)
  // de petits coups d'œil, jamais un glissement continu
  this.saccade=(this.saccade??0)-d;if(this.saccade<0||abs(ly-this.lyV)>.3){this.saccade=.35+hasard9(1.1);this.lyV=ly+hasard9(-.05,.05);this.lpV=lp+hasard9(-.03,.03)}
  this.lacet=vers9(this.lacet,this.lyV,6.5,d);this.tangage=vers9(this.tangage,this.lpV,6.5,d);C.teteZ+=this.incline||0
  this.regX=vers9(this.regX,clamp((ly-this.lacet)*.55+(this.oeilX||0),-.27,.27),22,d);this.regY=vers9(this.regY,clamp((lp-this.tangage)*.55+(this.oeilY||0),-.22,.22),22,d);this.oeilX=this.oeilY=0
 }
 respire(d,vite){
  const g=this.geste,k=this.gk,rythme=this.dodo>.4?1.05:1.9+2.8*min(1,vite/4)+this.joie*1.4;this.resp=(this.resp||0)+d*rythme;const r=.5+.5*sin(this.resp);this.souffle=r;this.chaud=vers9(this.chaud,.16+.34*r+.5*this.joie+(this.brule||0),9,d);this.brule=0
  this.clin-=d;if(this.clin<-.15)this.clin=hasard9()<.2?.09:1.4+hasard9(3.6)
  for(const i of [0,1]){if(hasard9()<d*.45)this.oreillesA[i]=hasard9(-.4,.5);if(hasard9()<d*.12)this.cv[i?'ouieD':'ouieG']+=hasard9(3,7)} // un frisson d'oreille de temps en temps
  this.balV+=((-this.v*.05-this.tour*.03-this.balance)*120-this.balV*5)*d;this.balance+=this.balV*d
 }
 // La cadence de l'aile suit l'effort : elle accélère pour monter et freiner, se repose en plané.
 ailes(d,vite){
  const A=this.air,libre=this.vol,monte=clamp(this.vyL*.9),freine=max(this.freine,this.approche||0),f=A.f*(1+.55*monte+.50*freine+(this.elan10<.7?.55:0)-.16*this.croise)+this.joie*.5;this.ail+=d*f*tau*(libre>.05?1:0);const n=floor(this.ail/tau);if(n!==this.coup9){this.coup9=n;if(libre>.3&&(this.elan10<1.1||freine>.35))this.battement?.()}
  const peut=this.croise>.45&&monte<.25&&freine<.35?1:0;this.plane=vers9(this.plane||0,peut*lisse9(1-A.plane*2,1.02-A.plane,.5+.5*sin(this.horloge*.92+this.phase0)),2.6,d)
  const voulu=this.veut.vol?1:this.posee<.42&&this.vol<.9?1-.35*lisse9(.2,.42,this.posee):0;this.ouvert=vers9(this.ouvert,voulu,voulu>this.ouvert?11:6.5,d);this.batt=vers9(this.batt,libre>.1?(1-.94*this.plane)*(1+.12*monte+.10*freine):0,libre>.1?7:10,d);this.plie=1-this.ouvert
 }
 get phase0(){return this.phi0??=hasard9(tau)}
 marcher(d,vite){
  // Il quitte le sol quand ses pattes ne le touchent plus : la détente se voit.
  if(this.vol>.3&&this.haute>.05||this.veut.vol&&this.haute>.09){for(const f of this.pieds){f.x=null;f.u=null}return}
  if(this.veut.vol){for(const f of this.pieds){if(f.x===null)continue;f.u=null;f.y=min(f.y,this.sol(f.x,f.z));f.leve*=Math.exp(-d*30)}if(this.pieds.every(f=>f.x!==null))return} // il pousse sur ses quatre pattes avant de les ramener
  const S=this.s,s=max(vite,abs(this.tour)*.16),run=clamp((s-2.7)/.9),trot=clamp((s-1.0)/.5)*(1-run),but=[1-run-trot,trot,run];for(let i=0;i<3;i++)this.allure[i]=vers9(this.allure[i],but[i],7,d)
  const [w,q,g]=this.allure,va=s>.10,long=(w*(.26+.30*s)+q*(.34+.27*s)+g*(.72+.19*s))*S,cad=va?clamp(s/long,.8,4.2):0,portee=min(w*.62+q*.48+g*.34,1.02*cad*.31*S/max(.25,s));this.phase=(this.phase+cad*d)%1;this.cad=cad;this.portee=portee
  const dec=[w*.25+q*.5+g*.50,w*.75+q*1+g*.60,g*.12,w*.5+q*.5],sens=this.v<-.05?-1:1,haut=(w*.045+q*.070+g*.10)*S,cs=cos(this.h),sn=sin(this.h),vx=-sn*this.v+cs*this.vl,vz=-cs*this.v-sn*this.vl;let leves=0;for(const f of this.pieds)if(f.u!==null)leves++
  this.pieds.forEach((f,i)=>{
   const [ox,oz]=this.logis(i),nx=this.x+cs*ox+sn*oz,nz=this.z-sn*ox+cs*oz,ph=((this.phase-dec[i])%1+1)%1,air=(ph-portee)/(1-portee);if(f.x===null){f.x=nx;f.z=nz;f.y=this.sol(nx,nz);f.u=null;f.leve=0}
   if(f.u===null){f.leve*=Math.exp(-d*30);if(va?ph>portee&&air<.8:hypot(f.x-nx,f.z-nz)>.035*S&&leves<2&&this.c['p'+i]<.2){f.u=0;f.de=va?air:0;f.ax=f.x;f.az=f.z;f.ay=f.y;leves++}}
   else{
    const fini=va&&ph<portee;f.u=fini?1:min(1,va?max(f.u,(air-f.de)/(1-f.de)):f.u+d*5.2);const reste=va?(1-ph)/cad:0,devant=fini||!va?0:reste+portee/(2*cad),k=ease(f.u),t1=clamp(this.tour*devant,-.6,.6),c1=cos(this.h+t1),n1=sin(this.h+t1)
    if(!fini){f.x=mix(f.ax,this.x+vx*devant+c1*ox+n1*oz,k);f.z=mix(f.az,this.z+vz*devant-n1*ox+c1*oz,k)}const sol=this.sol(f.x,f.z);f.y=mix(f.ay,sol,k);f.leve=vers9(f.leve,(va?haut:.030*S)*sin(PI*f.u)**.9,45,d);if(f.u>=1){f.u=null;f.y=sol;f.leve*=.2}
   }
  })
 }
 logis(i){const l=this.F.pattes[i],a=this.assis,k=this.couche,S=this.s;let x=l.D.x,z=l.D.z;if(l.av){x*=1-.10*a+.04*k;z+=.018*a-.075*k}else{x*=1+.26*a+.34*k;z+=-.052*a-.030*k}return [(x+this.pose10[i*2])*S,(z+this.pose10[i*2+1])*S]}
 // ---- L'ossature d'une image ---------------------------------------------------------------------
 pose(){
  const b=this.b,F=this.F,c=this.c,h=this.horloge,j=this.joie,dodo=this.dodo,cligne=this.clin<0?sin(PI*clamp(-this.clin/.15)):0,las=.07+.20*this.couche*(1-j);for(const [n,i] of [['G',0],['D',1]]){const ferme=clamp(max(cligne,dodo,c['cil'+n])),bas=max(c.sous,ferme*.95,.10,.5*j);b['cil'+n]?.quaternion.setFromAxisAngle(F.axe[i],-1.12*max(ferme,las));b['sous'+n]?.quaternion.setFromAxisAngle(F.axe[i],.62*bas);const s=b['sourcil'+n];if(s){const f=i?1:-1;s.rotation.set(-.30*c.sourcil+.34*max(ferme-.3,0)+.22*las,0,f*(-.42*c.fronce));s.position.copy(this.base[F.id['sourcil'+n]]);s.position.y+=.010*c.sourcil-.006*c.fronce-.010*max(0,ferme-.4);s.position.x+=-f*.004*c.fronce}const m=b['coin'+n];if(m){const f=i?1:-1;m.position.copy(this.base[F.id['coin'+n]]);const r=c.rire+.55*j;m.position.y+=.012*r;m.position.x+=f*.004*r;m.position.z+=.004*r}}
  const u=this.u;u.uRegard.value.set(this.regX,this.regY);u.uSouffle.value=(.0035+.0045*this.souffle)*(1+dodo*.6);u.uOeil.value.y=this.pupille10*(1+.22*j+c.pupille*.45+.05*sin(h*.7));u.uChaleur.value=this.chaud*(1+.9*airs.uGlow.value)
  this.corps10();this.voilure();this.queue10();this.dt=0
 }
 // La fête : compagnons.js et chenil.js demandent une hauteur ; ici, tout vient des ressorts.
 feter(q,d){if(q.joy<=0){q.fete=0;q.tour9=0;return 0}q.fete=(q.fete||0)+d;const g=gestes10[this.geste];if(gestes10.fete&&!g?.appel&&this.vol<.3)this.dire('fete');return 0}
 get serre10(){return this.F.h.levres?-.004:this.F.h.v===2?.095:0} // bouche close, il reste un trait d'ombre entre les lèvres
 get pupille10(){return this.pup??=this.u.uOeil.value.y}
 corps10(){
  const b=this.b,F=this.F,P=F.pattes,c=this.c,S=this.s,[w,q,ga]=this.allure,vite=abs(this.v),vol=this.vol,va=min(1,vite/.8)*(1-vol),T1=tau*this.phase,a=this.assis,cc=this.couche,j=this.joie,A=this.air,rT=F.os[F.id.tronc].rest,rB=F.os[F.id.bassin].rest,Lz=P[2].A.z-P[0].A.z,hanche=P[2].A.y,bas=this.car.assis*(hanche-.098),ph=this.ail/tau
  const assisA=Math.asin(clamp(bas/Lz,-.95,.95))*a,au_sol=vol<.35&&this.pieds[0].x!==null,vit=clamp(this.v/6,0,1),flot=this.batt*vol
  // En l'air : dressé sur place, couché en avant quand il file, cabré quand il freine. Le corps monte quand l'aile a poussé.
  const attitude=vol*(A.cabre*(1-this.croise*1.02)-.06*this.croise+.42*this.freine+clamp(this.vyL*.10,-.22,.20)+.05*sin(tau*(ph-.18))*flot),porte=A.bat*flot*(1-.45*this.croise),bob=-porte*cos(tau*(ph-descente10-.36))
  let penche=assisA*.96+c.tangue+attitude,py=-.012*a+c.haut+c.saut,pz=.030*a+c.avance;this.bob=bob
  py-=cc*(P[0].A.y-this.car.lit);penche+=ga*va*.12*cos(T1-.75)+.015*w*va*sin(2*T1);py+=va*(-.006*w*cos(2*T1)-.014*q*cos(2*T1-2.6)+.040*ga*cos(T1-5.6))+.004*sin(this.resp||0)*(1-va)*(1-vol)+bob
  const fy=this.avantY=vers9(this.avantY??0,au_sol?((this.pieds[0].y+this.pieds[1].y)/2-this.y)/S:0,au_sol?60:16,this.dt),ry=this.arrY=vers9(this.arrY??0,au_sol?((this.pieds[2].y+this.pieds[3].y)/2-this.y)/S:0,au_sol?60:16,this.dt),pente=clamp(atan2(fy-ry,Lz),-.4,.4)*(1-vol);penche+=pente;py+=(fy+ry)/2*(au_sol?1-vol:1-clamp(vol*1.4))
  // Il se penche dans ses virages, d'autant plus qu'il va vite.
  this.penchee=vers9(this.penchee,vol*clamp(Math.atan(max(.6,vite)*this.tour/9.8)*1.15-this.vl*.10*(1-this.croise*.5),-.85,.85)+(1-vol)*clamp(this.tour*.03*min(1.4,vite/2.5),-.16,.16),6.5,this.dt)
  py+=vol*.55*Lz*max(0,sin(penche)) // en l'air, il bascule autour de son milieu, pas de ses épaules
  const onde=(A.onde||0)*vol,T2=(this.T2||0)+this.dt*tau*(.55+.35*this.croise);this.onde10=onde;this.T2=T2;const roule=c.roule+this.penchee+.012*w*va*sin(T1),pivot=P[0].A,cp=cos(penche),sp=sin(penche),dy=rT.y-pivot.y,dz=rT.z-pivot.z;this.penche10=penche
  b.tronc.position.set(c.cote-roule*.05*(1-vol),pivot.y+py+dy*cp-dz*sp,pivot.z+pz+dy*sp+dz*cp);eul9.set(penche+.10*onde*sin(T2),c.vire+.16*onde*sin(T2*.5),roule,'YXZ');b.tronc.quaternion.setFromEuler(eul9);eul9.order='XYZ'
  const cambre=vol*(.18*(1-this.croise)-.05*this.croise-.10*c.train*(1-this.croise)+.06*sin(tau*(ph-.30))*flot);b.bassin.rotation.set(-ga*va*.26*cos(T1-.35)+assisA*.10-.12*cc+c.croupe-cambre,clamp(-this.tour*.05,-.2,.2)+c.hanche-.38*this.dodo*(this.sens||1),w*va*.05*sin(T1)+cc*.10*(this.sens||1)+c.dehanche);if(onde){b.bassin.rotation.x-=.22*onde*sin(T2-.9);b.bassin.rotation.y-=.26*onde*sin(T2*.5-.8)}
  // Cou et tête : ils rendent au regard ce que le corps lui a pris. Le cou absorbe le battement, la tête reste au même endroit.
  const rend=penche*(1-.12*vol),by=this.lacet,bp=this.tangage,hoche=va*(.05*w*sin(2*T1+.6)+.05*q*sin(2*T1)+.10*ga*sin(T1+.4)),dort=this.dodo,file=vol*this.croise,deux=!!b.cou2,n1=deux?.55:1,n2=deux?.45:0
  const sens=this.sens||1,nx=-rend*.52-hoche*.6+bp*.40-.12*a+.10*cc*(1-dort)-1.16*dort+.012*sin(this.resp||0)*dort+c.cou-.40*file+vol*.10*(1-this.croise),ny=by*.42*(1-dort)+c.couY+.62*dort*sens,nz=c.couZ-roule*.40*vol+.34*dort*sens // endormi : la joue sur les pattes, le nez vers la queue
  this.tourne('cou',nx*n1-(deux?.10*file:0),ny*n1,nz*n1);if(deux)this.tourne('cou2',nx*n2+.10*file,ny*n2,nz*n2);b.cou.position.copy(this.base[F.id.cou]);b.cou.position.y-=bob*.55*cp;b.cou.position.z-=-bob*.55*sp
  this.tourne('tete',-rend*.48+hoche*.5+bp*.60+.10*a+.60*dort+c.tete+.40*file-vol*.10*(1-this.croise)+.02*sin(this.horloge*1.1)*(1-va),by*.58*(1-dort)+c.teteY+.62*dort*sens,c.teteZ-roule*.52*vol+.20*dort*sens);const tn=b.tete.parent===b.cou?'cou':'cou2';b.tete.position.copy(this.base[F.id.tete]);b.tete.position.y-=bob*.42
  this.tourne('machoire',-.62*c.gueule+this.serre10*(1-clamp(c.gueule*5)));if(b.langue){const L=c.langue;b.langue.position.copy(this.base[F.id.langue]);b.langue.position.z-=.030*L;b.langue.position.y-=.004*L;b.langue.rotation.set(-.38*L+.10*L*sin(this.horloge*11),0,0);b.langue.scale.setScalar(.55+.45*L)}
  for(const [i,n,f] of [[0,'G',-1],[1,'D',1]]){const e=c['ouie'+n],vent=vol*(.18+.55*this.croise+.05*sin(this.horloge*23+i));this.tourne('oreille'+n,.10*vol*this.croise,f*(-.12+.62*e-vent),f*(.16*e-.05*vent));if(b['bout'+n])this.tourne('bout'+n,0,f*(.30*e-.5*vent),0)}
  if(b.medaille)b.medaille.rotation.set(clamp(this.balance*2.2-(rend+b.cou.rotation.x)*.55*(1-vol)+vol*.25*this.croise,-.9,.9),0,.05*sin(this.horloge*2.3)-roule*.4)
  for(let i=0;i<4;i++)this.membre(i,P[i],penche,bob)
 }
 // Quand la cheville passe devant la hanche (il se gratte, il se relève), l'axe du genou se retourne : l'os y met trois images, il ne claque pas.
 moelleux(f,k,q){const p=f[k]??=q.clone(),a=p.angleTo(q),m=50*this.dt;if(m>0&&a>m&&!this.chaineVide)q.copy(p.slerp(q,m/a));else p.copy(q)}
 // Une patte : posée, elle ne bouge plus ; en l'air, elle se replie contre le corps ; levée par un geste, elle va où on lui dit.
 membre(i,l,penche,bob){
  const b=this.b,F=this.F,f=this.pieds[i],S=this.s,c=this.c,[w,q,ga]=this.allure,av=l.av,rT=F.os[F.id.tronc].rest,rB=F.os[F.id.bassin].rest,L=(l.l1+l.l2),e=L/.21,x=l.f,vol=this.vol
  q0.copy(b.tronc.quaternion);v0.copy(l.A).sub(rT).applyQuaternion(q0).add(b.tronc.position);if(!av){v0.copy(rB).sub(rT).applyQuaternion(q0).add(b.tronc.position);q0.multiply(b.bassin.quaternion);v0.add(v1.copy(l.A).sub(rB).applyQuaternion(q0))}
  // en l'air, dans le repère du corps : trois tenues, pendante, repliée, filante
  const T1=clamp(c.train),fi=clamp(c.fente),so=clamp(this.approche||0),sw=.020*sin(this.ail-1.3-(av?0:.8))*this.batt*vol,g=clamp(-this.acc*.010,-.06,.06);let lx,ly,lz,lp
  if(av){lx=mix(-.004,mix(-.012,-.010,fi),T1);ly=mix(-.200,mix(-.098,-.112,fi),T1);lz=mix(-.030,mix(-.060,-.046,fi),T1);lp=mix(-.35,mix(-1.15,-1.75,fi),T1);lz=mix(lz,-.085,so);ly=mix(ly,-.205,so);lp=mix(lp,.42,so)}
  else{lx=mix(.012,mix(.014,.012,fi),T1);ly=mix(-.190,mix(-.112,-.118,fi),T1);lz=mix(.020,mix(-.034,.136,fi),T1);lp=mix(-.45,mix(-.80,-2.35,fi),T1);lz=mix(lz,-.105,so);ly=mix(ly,-.185,so);lp=mix(lp,.50,so)}
  v1.set(x*(lx*e)+(l.D.x-l.A.x)*.55,ly*e+sw*.7-bob*.35,lz*e+sw-g);v1.applyQuaternion(q0).add(v0);let plie=lp+penche*(av?1:.9)+sw*3
  // au sol, dans le repère du groupe
  let tx=v1.x,ty=v1.y,tz=v1.z;if(f.x!==null){const dx=f.x-this.x,dz=f.z-this.z,cs=cos(this.h),sn=sin(this.h);tx=(cs*dx-sn*dz)/S;tz=(sn*dx+cs*dz)/S;ty=(f.y-this.y)/S+l.D.y+f.leve/S+c.saut;let p=0
   if(f.u!==null)p=-(w*.7+q*.95+ga*1.15)*sin(PI*min(1,f.u*1.1))*(f.u<.9?1:0);else if(this.v>.2){const [,oz]=this.logis(i),arr=clamp((tz-oz/S-.02)/.10);p=-.55*arr*(1-this.assis);ty+=.012*arr}
   if(!av){p+=.66*max(this.assis,this.couche);ty+=.027*max(this.assis,this.couche)}else if(this.couche>.01){p+=.42*this.couche;ty+=.017*this.couche}
   if(c.saut>.01)p-=min(.9,c.saut*9);plie=p}
  // levée par un geste : place donnée depuis l'épaule ou la hanche, dans le repère du corps
  const k=clamp(c['p'+i]);if(k>.003){v2.set(x*c['x'+i],c['y'+i],c['z'+i]).multiplyScalar(e).applyQuaternion(q0).add(v0);tx=mix(tx,v2.x,k);ty=mix(ty,v2.y,k);tz=mix(tz,v2.z,k);plie=mix(plie,c['r'+i]+penche,k)}
  // En quittant le sol, elle s'étire puis se replie ; en le retrouvant, elle se pose : jamais d'une tenue à l'autre en une image.
  const enlair=f.x===null;if(f.air!==enlair){if(f.air!==undefined&&!this.chaineVide){f.tr=1;f.qx=f.px;f.qy=f.py;f.qz=f.pz;f.qp=f.pp}f.air=enlair}
  if(f.tr>0){f.tr=max(0,f.tr-this.dt/(enlair?.24:.15));const e1=ease(f.tr);tx=mix(tx,f.qx,e1);ty=mix(ty,f.qy,e1);tz=mix(tz,f.qz,e1);plie=mix(plie,f.qp,e1)}f.px=tx;f.py=ty;f.pz=tz;f.pp=plie
  const libre=f.libre=vers9(f.libre??(enlair?1:0),enlair?1:0,14,this.dt),lib=max(libre,k),cr=cos(plie),sr=sin(plie),ry=l.C.y-l.D.y,rz=l.C.z-l.D.z;v3.set(tx+l.C.x-l.D.x,ty+ry*cr-rz*sr,tz+ry*sr+rz*cr);v2.copy(v3).sub(v0);let D=v2.length()
  // Très accroupi, la cheville touche presque la hanche : sa direction ne veut plus rien dire, on la garde vers le bas pour que le genou ne se retourne pas.
  if(D<.34*L)v2.y-=.34*L-D;D=clamp(D,max(abs(l.l1-l.l2)+.012,.06*L),L*.997);v2.setLength(D);v3.copy(v0).add(v2);v2.divideScalar(D)
  // Le coude plie vers l'arrière, le genou vers l'avant, toujours autour du même axe : une patte qui traîne loin derrière ne se retourne pas.
  const g9=av?1:-1,coude=(o,v,large,haut)=>{const t9=max(.45,haut*g9*v.z-v.y);return o.set(x*large,g9*v.z*t9,-g9*v.y*t9)};coude(v4,v2,av?.22:.42,av?-.10:.15);if(lib>.01)v4.lerp(coude(v5,v1.copy(v2).applyQuaternion(q2.copy(q0).invert()),av?.42:.46,av?-.25:mix(.10,-.35,fi*vol)).applyQuaternion(q0),lib);v4.addScaledVector(v2,-v4.dot(v2)).normalize()
  const ca=clamp((l.l1*l.l1+D*D-l.l2*l.l2)/(2*l.l1*D),-1,1),sa=sqrt(1-ca*ca);v5.copy(v2).multiplyScalar(ca*l.l1).addScaledVector(v4,sa*l.l1);v1.copy(v0).add(v5);v3.sub(v1);v4.crossVectors(v5,v3)
  this.moelleux(f,'os1',q1.copy(cadre9(v5,v4)).multiply(l.i1));b[l.noms[0]].quaternion.copy(q2.copy(q0).invert()).multiply(q1);this.moelleux(f,'os2',q0.copy(cadre9(v3,v4)).multiply(l.i2));b[l.noms[1]].quaternion.copy(q1.invert()).multiply(q0);eul9.set(plie,0,lib*this.penchee*.6);q1.setFromEuler(eul9);b[l.noms[2]].quaternion.copy(q0.invert()).multiply(q1)
  const o=b['orteils'+(av?'A':'P')+(x<0?'G':'D')];if(o)o.rotation.x=c['o'+i]+(f.x===null?mix(.55,-.75,clamp(T1-so*1.4)):f.u!==null?.35*sin(PI*f.u):0)
 }
 // ---- Les ailes : épaule, coude, doigts. Chaque étage suit le précédent avec un petit retard ; en remontant, l'aile se referme à demi.
 voilure(){
  const b=this.b,p=this.F.pli,c=this.c,A=this.air,ph=this.ail/tau,B=this.batt,vol=this.vol,cr=this.croise,ouv=this.ouvert,plane=this.plane*vol,tr=this.horloge,s=battue10(ph),haut=A.ample*mix(1,.66,cr),pos=poussee10(ph)
  this.u.uGonfle.value=vol*(.034*pos*B+.016*plane*(1+.25*sin(tr*17)))+.0025*sin(tr*2.1)
  for(const [f,n] of [[-1,'G'],[1,'D']]){
   const couv=this.dodo*(f===-(this.sens||1)?.34:0),o=clamp(max(ouv,c['ouvre'+n],couv)),w1=ease(o),k=1-w1,asy=clamp(this.penchee*f,-.6,.6)*vol,rem=remontee10(ph-.02)*B*(.55+.25*cr)*vol
   const lever=(haut*s*B+A.dièdre*(1-.4*cr)+.16*plane+.05*sin(tr*1.9)*plane+.34*asy)*vol+c['leve'+n]+(1-vol)*.13*w1-couv*.9,avant=(-.30*(1-.72*cr)*s*B+.16*this.freine-.26*cr)*vol+c['avant'+n],tord=vol*(mix(-1.02,-1.30,cr)+.26*pos*B+.34*this.freine-.12*asy)+c['tord'+n],vt=c['voute'+n]
   const mets=(nom,q,rx,ry,rz)=>{const o1=b[nom+n];if(!o1)return;o1.quaternion.slerpQuaternions(id9,p[nom+n]||id9,clamp(q,0,1.06));if(rx||ry||rz){eul9.set(rx,f*ry,f*rz,'ZYX');o1.quaternion.premultiply(q1.setFromEuler(eul9));eul9.order='XYZ'}}
   this.u.uPlis?.value.setComponent(f<0?0:1,k);mets('aile',k,tord*w1,avant*w1+.30*vt,lever*w1+(.10*sin(PI*k)+k*max(0,-c.roule*f-.7)*.8)*(1-vol)+(k>.5?.03*this.souffle:0));const r2=battue10(ph-.075),r3=battue10(ph-.15),r4=battue10(ph-.22)
   mets('availe',k+w1*rem*.62,0,(.10*rem+max(0,c['avant'+n]-.6)*1.05)*w1+1.06*vt,(r2-s)*haut*.55*B*w1*vol+.05*plane);const ecart=c.doigts*.10-.06*plane
   for(let i=1;i<=this.nd;i++){const u=(i-1)/max(1,this.nd-1);mets('doigt'+i,k+w1*rem*(.40-.12*u),0,(ecart-.05*pos*B*vol)*(1-2*u)+(.46-.20*u)*vt,(r3-r2)*haut*(.80-.30*u)*B*w1*vol+c.doigts*.10*(1-u));mets('phal'+i,k+w1*rem*.12,0,0,(r4-r3)*haut*(1.0-.35*u)*B*w1*vol-.05*w1*plane)}
  }
  this.tendre()
 }
 // La peau ne flotte pas entre deux os : un os de plus la porte, qui s'étire et penche pour passer toujours par la hanche, le coude et le bout du dernier doigt.
 tendre(){
  const b=this.b,F=this.F,rT=F.os[F.id.tronc].rest,rB=F.os[F.id.bassin].rest
  for(const z of F.voile10||[]){v0.copy(z.H).sub(rB).applyQuaternion(b.bassin.quaternion).add(b.bassin.position).lerp(v1.copy(z.H).sub(rT),1-z.q);v3.copy(z.bout);for(const n of z.chaine)v3.applyQuaternion(b[n].quaternion).add(b[n].position);const A=b['aile'+z.L];v2.copy(b['availe'+z.L].position).applyQuaternion(A.quaternion).add(A.position).sub(v0);v3.sub(v0);b['voile'+z.L].matrix.makeBasis(v2,v3,v4.crossVectors(v2,v3).normalize()).multiply(z.inverse).setPosition(v0)}
 }
 // Ce que le maillon i garde sous lui.
 sous10(i){const G=this.garde10,N=this.nq;return this.F.dessous10?max(G[i],G[min(N-1,i+1)]*.9):.052-.036*(i+1)/N}
 // ---- La queue : une corde qui a son poids. On lui dit une pose, elle y va à sa façon ; elle traîne dans les virages et touche terre sans s'y enfoncer.
 queue10(){
  const N=this.nq,F=this.F,b=this.b,c=this.c,S=this.s,Q=this.car.queue,a=this.assis,cc=this.couche,vol=this.vol,cr=this.croise,j=this.joie,h=this.horloge,X=this.noeuds,Y=this.vises,O=this.passe,G=this.garde10??=[...(F.dessous10||[])],ph=this.ail/tau,run=clamp((abs(this.v)-1.6)/2)*(1-vol)
  const en=(this.car.enroule*max(a*.85,cc)+.66*this.dodo)*(this.sens||1)*(1-vol),pas=this.batP=(this.batP??this.phase0)+this.dt*mix(c.batF,8,j)*1.05,batte=(.15+.05*cr*vol+.30*j+c.bat)*(1-.55*abs(en)),debout=1-max(a,cc,run*.999,vol)
  this.m.updateWorldMatrix(true,false);this.m.getWorldQuaternion(qM10);q1.copy(b.tronc.quaternion).multiply(b.bassin.quaternion);const rT=F.os[F.id.tronc].rest,rB=F.os[F.id.bassin].rest,r1=F.os[F.id.queue1].rest
  v0.copy(rB).sub(rT).applyQuaternion(b.tronc.quaternion).add(b.tronc.position).add(v1.copy(r1).sub(rB).applyQuaternion(q1)).applyMatrix4(this.m.matrixWorld);q0.copy(qM10).multiply(q1);const rend=this.penche10+b.bassin.rotation.x
  Y[0].copy(v0);q2.copy(q0);const fin=5/N,ras=abs(this.y-this.support())<.6*S||this.appui!==null?this.support():-1e9;let ax=v4.set(0,0,1).applyQuaternion(qM10).x,az=v4.z // le cap de la queue, vu de dessus
  for(let i=0;i<N;i++){const s=i/(N-1),z=s*4,lit=m=>{const u=min(3,z),e=floor(u),k=u-e;return (Q[m][e]||0)*(1-k)+(Q[m][min(3,e+1)]||0)*k},lag=pas-s*3.1
   let rx=(lit(0)*debout+lit(1)*a+lit(2)*cc*(1-a)+lit(3)*run*(1-max(a,cc)))*fin,ry=batte*sin(lag)*(i?.55+.55*s:.8)*fin+en*(i?.66:.4)*fin+c.boucle*(.5+.9*s)*fin+(i?0:c.queueY)
   if(!i)rx-=rend*(1-vol)*(.96-.30*run*(1-a))+vol*(rend*.62+.16*(1-cr)-.10*cr);else rx+=vol*((.15*(1-cr)-.02*cr)*(1-1.7*s)+.07*sin(tau*(ph-.25-s*.34))*this.batt)*fin
   rx+=(i?c.crosse*(.4+1.1*s)*fin:c.queueX)+.04*sin(h*2.2-i*.75)*(1-vol);if(vol>.01){ry+=vol*(-clamp(this.tour*.11,-.45,.45)*(.6+.5*s)*fin);if(this.onde10){rx+=.24*this.onde10*sin(this.T2-1.6-s*3.6)*fin;ry+=.30*this.onde10*sin(this.T2*.5-1.4-s*3.2)*fin}}
   eul9.set(rx,ry,0);q2.multiply(q3.setFromEuler(eul9));v1.copy(this.maillons[i]).applyQuaternion(q2)
   // Une pose qui passerait sous terre se couche sur le sol, sans changer de cap : la corde n'est jamais tassée.
   if(ras>-1e8){const l=v1.length(),bas=(ras-Y[i].y)/S+this.sous10(i);if(v1.y<bas){const y=clamp(bas,-l*.95,l*.95);let hx=v1.x,hz=v1.z;const dos=hx*ax+hz*az<0;if(dos||hypot(hx,hz)<l*.4){hx=(dos?0:hx)+ax*l;hz=(dos?0:hz)+az*l}const e=sqrt(l*l-y*y)/(hypot(hx,hz)||1);v2.set(hx*e,y,hz*e);q2.premultiply(q3.setFromUnitVectors(v3.copy(v1).normalize(),v4.copy(v2).normalize()));v1.copy(v2)}}
   const plat=hypot(v1.x,v1.z);if(plat>1e-3){ax=v1.x/plat;az=v1.z/plat}Y[i+1].copy(v1).multiplyScalar(S).add(Y[i])}
  let d=this.dt;this.pasQ=d;if(this.chaineVide||d<=0){for(let i=0;i<=N;i++){X[i].copy(Y[i]);O[i].copy(Y[i])}this.chaineVide=false}
  else{const n=max(1,Math.ceil(d/.017)),e=d/n;for(let k=0;k<n;k++){const u=(k+1)/n;for(let i=N;i>0;i--){const s=i/N,amorti=Math.exp(-e*(5.5-2.2*s)),rappel=1-Math.exp(-e*mix(26,8.5,s)*(1-.25*vol));v1.copy(X[i]).sub(O[i]).multiplyScalar(amorti);O[i].copy(X[i]);X[i].add(v1);X[i].y-=1.6*e*e*S;X[i].addScaledVector(v2.copy(Y[i]).sub(X[i]),rappel)}
    O[0].copy(X[0]);X[0].lerp(Y[0],1/(n-k));for(let i=0;i<N;i++){
     const l0=this.maillons[i].length()*S;v1.copy(X[i+1]).sub(X[i]).normalize();if(!i)v3.copy(Y[1]).sub(Y[0]).normalize();const a=v1.dot(v3),lim=i?.62:.45 // chaque articulation plie d'une soixantaine de degrés au plus : une queue, pas un mètre pliant
     if(a<lim){v1.addScaledVector(v3,-a);if(v1.lengthSq()<1e-6)v1.copy(Y[i+1]).sub(Y[i]).addScaledVector(v3,-v4.copy(Y[i+1]).sub(Y[i]).dot(v3));v1.normalize().multiplyScalar(sqrt(1-lim*lim)).addScaledVector(v3,lim);O[i+1].lerp(v4.copy(X[i]).addScaledVector(v1,l0),.6)}
     X[i+1].copy(X[i]).addScaledVector(v1,l0);if(ras>-1e8){const r=ras+this.sous10(i)*S;if(X[i+1].y<r){const y=clamp(r-X[i].y,-l0*.98,l0*.98);let hx=v1.x,hz=v1.z;if(hypot(hx,hz)<.35||hx*v3.x+hz*v3.z<0){hx=Y[i+1].x-Y[i].x;hz=Y[i+1].z-Y[i].z}const e=sqrt(l0*l0-y*y)/(hypot(hx,hz)||1e-6);X[i+1].set(X[i].x+hx*e,X[i].y+y,X[i].z+hz*e);O[i+1].lerp(X[i+1],.5)}}
     v3.copy(X[i+1]).sub(X[i]).normalize()}}}
  q2.copy(q0);for(let i=0;i<N;i++){v1.copy(X[i+1]).sub(X[i]).normalize().applyQuaternion(q3.copy(q2).invert());v2.copy(this.maillons[i]).normalize();const o=b['queue'+(i+1)];o.quaternion.setFromUnitVectors(v2,v1);q2.multiply(o.quaternion);if(F.dessous10){const u=1-2*(q2.x*q2.x+q2.z*q2.z);G[i]=vers9(G[i],(u>0?F.dessous10[i]*u:-F.dessus10[i]*u)+F.large10[i]*abs(2*(q2.x*q2.y+q2.w*q2.z)),16,this.pasQ||.016)}} // une queue vrillée pose sur le côté de sa pointe
 }
}
// ---- Les gestes ----------------------------------------------------------------------------------
// d : durée (ou fourchette) ; poids : chance d'être choisi ; face, sage, couche, perche : où il est permis ; vol : true en l'air seulement, 2 partout.
// fait(B, C, u, k, s) : u avance de 0 à 1, k monte puis redescend, s en secondes. C reçoit ce que l'on demande aux ressorts.
const gestes10={}
//@@ caprices.js
'use strict'
// Les gestes du petit dragon : une trentaine d'habitudes. Chacune ne donne que des envies aux ressorts de dragon.js, d'où des passages toujours fondus.
// d : durée ou fourchette ; poids : chance d'être choisi ; face, sage, couche, perche : où c'est permis (en vitrine, en duel, couché, sur un appui) ;
// vol : true, seulement en l'air ; appel : jamais au hasard, il faut un motif (tout en bas, ce que fait le chevalier). fait(B, C, u, k, s) : u de 0 à 1, k monte puis redescend, s en secondes.
{
const G=gestes10,L=lisse9,W=cloche10,pas2=x=>x-floor(x)
// Patte i levée jusqu'à un point donné depuis l'épaule ou la hanche (dehors, haut, arrière), bascule r.
const leve=(C,i,k,x,y,z,r=-1)=>{C['p'+i]=max(C['p'+i],k);C['x'+i]=x;C['y'+i]=y;C['z'+i]=z;C['r'+i]=r}
const ailes=(C,o,l,a=0,t=0)=>{C.ouvreG=C.ouvreD=o;C.leveG=C.leveD=l;C.avantG=C.avantD=a;C.tordG=C.tordD=t}
const ferme=(C,k)=>{C.cilG=max(C.cilG,k);C.cilD=max(C.cilD,k)},oreilles=(C,v)=>{C.ouieG=C.ouieD=v},cotes=B=>B.cote<0?['G','D']:['D','G']
// Il s'étire : l'avant à terre, la croupe en l'air, les ailes qui tremblent ; puis l'arrière, à son tour.
G.etire={d:[2.9,3.5],poids:1.1,fait(B,C,u,k,s){
 const a=W(.02,.24,.46,.58,u),b=W(.54,.70,.84,.97,u),t1=sin(s*31)*.02*a;C.haut-=.085*a-.012*b;C.tangue+=-.36*a+.13*b;C.croupe+=.30*a+.20*b;C.cou+=.34*a+.12*b;C.tete+=.34*a-.05*b;C.gueule=.72*W(.12,.26,.40,.52,u);C.langue=.6*W(.16,.28,.38,.48,u);ferme(C,.95*a+.4*b)
 B.pose10[1]=B.pose10[3]=-.095*a;B.pose10[5]=.05*b;B.pose10[7]=-.02*b;ailes(C,.95*a,(.34+t1*3)*a,-.58*a);C.doigts=.9*a+t1*8;C.crosse=.22*a-.05*b;C.queueX+=.25*a;oreilles(C,-.5*a+.2);C.rire=.8*b}}
// Il éternue une étincelle : ça monte, ça monte… puis il se demande qui a fait ça.
G.eternue={d:[2.3,2.8],poids:.9,face:1,sage:1,couche:1,perche:1,entre:.05,sort:.1,vif:1.25,fait(B,C,u,k,s){
 const a=L(.03,.46,u)*(1-L(.50,.53,u)),h=.5+.5*sin(s*13),p=W(.50,.535,.60,.70,u),apres=W(.66,.74,.90,.99,u);C.tangue+=.10*a*h-.10*p;C.cou+=(.18+.08*h)*a-.52*p;C.tete+=(.20+.10*h)*a-.50*p;C.gueule=(.10+.24*h)*a+.95*p;C.sourcil=.7*a-.5*p+1*apres;C.fronce=.6*p;ferme(C,.62*a+1.1*p);oreilles(C,-.4*a-.8*p+.9*apres);ailes(C,.12*a+.62*p,.2*p)
 C.avance+=.045*p;C.haut-=.02*p;C.queueX+=.5*p;C.pupille=1*apres;B.brule=.8*max(a*h,p);if(apres>.1){B.fige10=apres;B.oeilX=.0;B.oeilY=-.20;C.tete-=.10*apres;C.teteZ+=.18*B.cote*apres}if(u>.525&&!B.fait){B.fait=1;B.cv.saut+=.55;B.cv.haut-=.4;B.souffle10?.('eternue')}}}
// Il se gratte derrière la corne, l'œil fermé, tout penché.
G.gratte={d:[2.0,2.7],poids:1,face:0,si:B=>B.assis>.6,fait(B,C,u,k,s){const i=B.cote<0?2:3,t1=sin(s*34);leve(C,i,k,.075,.150+.020*t1,-.155+.022*t1,-.3);C.roule+=-B.cote*.16*k;C.couZ+=B.cote*.36*k;C.teteZ+=B.cote*.34*k;C.couY-=B.cote*.22*k;C.cou-=.12*k;C['cil'+cotes(B)[0]]=1*k;C['cil'+cotes(B)[1]]=.45*k;C.rire=.9*k;C.gueule=.10*k;C['ouie'+cotes(B)[0]]=-.5*k+.3*t1*k;C.teteY+=.03*t1*k;C.bat=.2*k;C.dehanche+=.05*t1*k}}
// Il se débarbouille : la patte léchée, puis passée sur le museau.
G.toilette={d:[3.2,4.2],poids:.9,face:0,couche:1,si:B=>B.assis>.5||B.couche>.5,fait(B,C,u,k,s){const i=B.cote<0?0:1,q=L(.42,.52,u),r=sin(s*8.4);leve(C,i,k,mix(-.040,.010+.010*r,q),mix(.045+.012*r,.120+.030*r,q),mix(-.140,-.150,q),mix(-1.5,-1.9,q));C.cou-=.30*k*(1-q*.4);C.tete-=.22*k-.10*r*k*q;C.teteZ+=B.cote*(.10+.24*q)*k;C.teteY-=B.cote*.10*k;C.langue=k*(1-q)*(.6+.4*r);C.gueule=.26*k*(1-q);ferme(C,k*(.55+.45*q));C.rire=.5*k;C['ouie'+cotes(B)[0]]=-.6*k*q*(.5+.5*r)}}
// Un papillon ! Il le suit du regard, se tapit, remue la croupe, bondit… et le retrouve posé sur son nez.
G.papillon={d:[7.2,8.4],poids:.75,sort:.05,bouge:1,si:B=>!B.sage&&B.appui===null&&!B.dodo&&!(typeof roomNow==='object'&&roomNow),debut(B){B.pap10={x:0,y:0,z:0,k:0,a:hasard9(tau)}},fin(B){B.regard10=null;if(B.pap10)B.pap10.k=0;B.pap10=null},fait(B,C,u,k,s){
 const P=B.pap10;if(!P)return;const S=B.s,sn=sin(B.h),cs=cos(B.h),nez=B.nez10?.(v0)||v0.set(B.x-sn*.5*S,B.y+.55*S,B.z-cs*.5*S),pose=W(.70,.755,.90,.925,u),part=L(.915,1,u),w=s*1.9+P.a,r=.62-.20*L(.3,.5,u),lx=sin(w)*.34+.14*sin(w*2.3),ly=.60+.16*sin(w*1.7)+.05*sin(s*9)-.10*L(.35,.5,u)+.35*W(.55,.60,.66,.74,u)+1.1*part,lz=-r-.10*cos(w*1.4)-.9*part
 let X=B.x+(cs*lx+sn*lz)*S,Y=B.y+ly*S,Z=B.z+(-sn*lx+cs*lz)*S;P.x=mix(X,nez.x,pose);P.y=mix(Y,nez.y+.012*S,pose);P.z=mix(Z,nez.z,pose);P.k=L(0,.06,u)*(1-L(.965,1,u));P.pose=pose;B.regard10=P;B.papillon10?.(P)
 const guet=W(.30,.40,.52,.555,u),bond=W(.545,.57,.62,.66,u),perdu=W(.63,.67,.71,.76,u);C.pupille=.9*(1-pose)*L(.02,.1,u);C.sourcil=.5*L(0,.1,u);oreilles(C,.75);C.haut-=.070*guet-.02*pose;C.tangue-=.14*guet-.30*bond;C.croupe+=.24*guet;C.dehanche+=.20*sin(s*17)*guet;C.bat+=.55*guet;C.cou-=.12*guet;C.pz=-.34*L(.545,.60,u)*(1-L(.93,1,u));if(u>.548&&!B.fait){B.fait=1;B.cv.saut+=2.5}
 leve(C,0,bond,.0,.02,-.17,-.3);leve(C,1,bond,.0,.05,-.16,-.3);C.gueule=.55*bond;ailes(C,.75*bond,.6*bond,.2*bond);C.teteY+=.75*B.cote*sin(PI*2*L(.64,.76,u))*perdu*.8;if(pose>.02){B.fige10=pose;B.oeilX=0;B.oeilY=-.24*pose;C.tete+=.06*pose;C.sourcil=1.1*pose;C.pupille=-.35*pose;C.teteZ+=.05*sin(s*3)*pose;C.rire=.6*pose}C.ouieG+=.5*pose*(u>.86?sin(s*40):0)}}
// Sa queue bouge toute seule ! Il la surprend, tourne, tourne… et s'arrête tout étourdi.
G.queue={d:[4.6,5.6],poids:.8,bouge:1,sort:.12,si:B=>!B.sage&&B.appui===null&&!B.dodo&&B.couche<.3,debut(B){B.tours10=hasard9()<.35?3:2;B.tourne10=true},fin(B){B.tourne10=false;const n=Math.round(B.c.cap/tau)*tau;B.c.cap-=n;B.m.rotation.y-=n},fait(B,C,u,k,s){
 const c=B.cote,voit=W(.02,.10,.22,.28,u),court=W(.20,.28,.62,.70,u),ivre=W(.64,.70,.92,1,u);C.couY+=c*(.75*voit+.50*court);C.teteY+=c*(.85*voit+.62*court);C.pupille=.9*(voit+court);oreilles(C,.8*voit-.3*court);C.boucle=c*(.40*voit+.62*court);C.bat=.5*voit;C.vire+=c*.16*court;C.roule+=c*.12*court;C.gueule=.45*court;C.rire=.8*court;C.cap=c*tau*B.tours10*L(.22,.70,u)
 C.teteZ+=.34*sin(s*4.2)*ivre;C.cou-=.10*ivre;C.roule+=.09*sin(s*4.2-.8)*ivre;C.cilG=C.cilD=.42*ivre;B.oeilX=.22*sin(s*9)*ivre;B.oeilY=.18*cos(s*9)*ivre;C.pupille-=.4*ivre;C.langue=.5*ivre;C.gueule=max(C.gueule,.16*ivre);C.haut-=.03*ivre}}
// Il observe, la tête penchée d'un côté, puis de l'autre.
G.penche={d:[2.2,3.0],poids:1.2,face:1,sage:1,couche:1,perche:1,fait(B,C,u,k,s){const q=1-2*L(.46,.56,u),e=B.cote*q*k;C.teteZ+=.46*e;C.couZ+=.16*e;C.ouieG=.35+.45*e;C.ouieD=.35-.45*e;C.sourcil=.7*k;C.pupille=.5*k;C.cou+=.05*k;C.avance-=.02*k;if(abs(u-.47)<.03)ferme(C,1)}}
// Il souffle : un anneau pour la braise, autre chose pour les autres (couvee.js). Il le regarde partir, ravi.
G.anneau={d:[3.0,3.6],poids:1.15,face:1,sage:1,couche:1,perche:1,fait(B,C,u,k,s){const a=W(.02,.24,.30,.36,u),p=W(.32,.38,.52,.62,u),v=W(.56,.66,.88,1,u);C.tangue+=.08*a-.03*p;C.cou+=.16*a-.12*p+.10*v;C.tete+=.14*a+.04*p+.18*v;C.gueule=.10*a+.46*p;C.rire=.9*v;C.sourcil=.4*a+.8*v;C.pupille=.7*v;oreilles(C,-.2*a+.7*v);B.brule=.75*(a*.6+p);if(u>.37&&!B.fait){B.fait=1;B.souffle10?.('souffle')}if(u>.50&&B.fait===1){B.fait=2;B.souffle10?.('suite')}C.bat=.35*v}}
// Il se cache derrière ses ailes refermées en rideau, en entrouvre une, un œil… coucou.
G.cache={d:[4.6,5.8],poids:.8,face:1,couche:1,entre:.10,fait(B,C,u,k,s){
 const a=W(.03,.15,.76,.83,u),oeil=W(.34,.42,.56,.62,u),ha=W(.80,.86,.94,1,u),[p,q]=cotes(B);C.haut-=.045*a;C.tangue-=.10*a;C.avance+=.045*a;C.cou-=.46*a-.14*oeil;C.tete-=.26*a-.16*oeil;C.ouvreG=C.ouvreD=1*a+.8*ha;C.vouteG=C.vouteD=a;C['voute'+p]-=.50*oeil;C.leveG=C.leveD=-.12*a+.55*ha;C['leve'+p]+=.16*oeil;C.tordG=C.tordD=.10*a;C.doigts=.5*a;C.teteY+=B.cote*.26*oeil;C.teteZ+=B.cote*.18*oeil;ferme(C,.9*a*(1-oeil));C.pupille=.8*oeil+.4*ha;C.sourcil=.9*oeil+.6*ha;oreilles(C,-.6*a+.5*oeil+.9*ha);C.boucle=B.cote*.4*a;C.gueule=.5*ha;C.rire=.5*oeil+1*ha;C.tangue+=.16*ha;C.dehanche+=.03*sin(s*21)*a*(1-oeil);if(u>.81&&!B.fait){B.fait=1;B.cv.saut+=1.0}}}
// Il bâille à s'en décrocher la mâchoire, langue roulée, puis claque du bec.
G.baille={d:[2.4,3.0],poids:1,face:1,sage:1,couche:1,perche:1,fait(B,C,u,k,s){const a=W(.06,.34,.56,.74,u),z=W(.78,.82,.92,.98,u);C.cou+=.20*a;C.tete+=.22*a;C.gueule=1.05*a+.16*z*(.5+.5*sin(s*22));C.langue=.95*W(.18,.40,.54,.68,u);ferme(C,1.05*a+.35*z);oreilles(C,-.65*a+.2);C.sourcil=.5*a;C.tangue+=.05*a;C.roule+=.03*B.cote*a;ailes(C,.10*a,.05*a);C.rire=.5*z}}
// Il aère ses ailes, les secoue, les range l'une après l'autre.
G.ailes={d:[2.6,3.3],poids:.9,face:1,fait(B,C,u,k,s){const a=W(.04,.20,.52,.70,u),b=W(.04,.20,.64,.84,u),[p,q]=cotes(B),t1=sin(s*24)*W(.22,.28,.40,.48,u);C['ouvre'+p]=a;C['ouvre'+q]=b;C['leve'+p]=(.62+.16*t1)*a;C['leve'+q]=(.62-.16*t1)*b;C.avantG=C.avantD=-.25*max(a,b);C.doigts=.9*max(a,b);C.tangue+=.10*max(a,b);C.cou+=.10*b;C.teteY+=(B.cote>0?-1:1)*.30*W(.50,.60,.70,.80,u);C.haut+=.012*a;C.roule+=.02*t1;oreilles(C,.3*b);ferme(C,.5*W(.22,.28,.40,.48,u))}}
// Il joue au grand dragon : dressé, les ailes hautes, un rugissement… de souris.
G.grand={d:[3.0,3.7],poids:.7,face:1,si:B=>!B.sage&&B.couche<.3,fait(B,C,u,k,s){const a=W(.05,.22,.60,.76,u),r=W(.26,.33,.50,.60,u),f=W(.66,.74,.90,1,u);C.tangue+=.62*a;C.haut+=.012*a;C.croupe-=.10*a;C.cou+=-.20*a+.22*r;C.tete+=-.24*a+.26*r;C.gueule=.95*r;C.fronce=.9*a;C.sourcil=-.3*a+.6*f;leve(C,0,a,.030,-.085,-.115,-.4);leve(C,1,a,.030,-.085,-.115,-.4);C.o0=C.o1=.5*a;ailes(C,1.0*a,.78*a+.05*sin(s*30)*r,-.10*a);C.doigts=1*a;C.queueX+=.55*a;C.crosse=.25*a;oreilles(C,1.1*a);B.brule=.9*r;if(u>.31&&!B.fait){B.fait=1;B.souffle10?.('rugit');B.cri10?.('petit')}C.rire=1*f;C.teteZ+=.14*B.cote*f;C.pupille=.5*f}}
// Il se roule sur le dos, ventre offert, pattes en l'air.
G.roule={d:[4.2,5.4],poids:.6,entre:.08,si:B=>!B.sage&&!B.face&&B.appui===null&&B.assis<.4&&!B.dodo,fait(B,C,u,k,s){const a=W(.06,.24,.74,.92,u),g=sin(s*6.5)*W(.24,.32,.66,.76,u),c=B.cote;C.haut-=.098*a+.02*W(.02,.10,.18,.30,u);C.roule+=c*1.98*a+.20*g;C.vire+=.12*g;C.tangue+=.06*a;C.cou+=.02*a;C.couZ-=c*.62*a;C.teteZ-=c*.74*a+.12*g;C.couY+=c*.18*a;C.tete-=.05*a;C.teteY+=.14*g;for(let i=0;i<4;i++)leve(C,i,L(.04,.14,u)*(1-L(.86,.96,u)),.020,i<2?-.125-.02*sin(s*9+i*2):-.135-.02*sin(s*8+i*2),i<2?-.050:-.020,-1.0);const [p]=cotes(B);C['ouvre'+p]=.72*a;C['leve'+p]=(-.35+.10*g)*a;C.rire=1*k;C.gueule=.35*W(.26,.34,.66,.74,u);C.langue=.5*W(.26,.34,.66,.74,u);ferme(C,.55*W(.30,.38,.60,.70,u));C.bat=.8*a;oreilles(C,.3*a)}}
// Une pièce d'or ! Il la pousse, la fait tourner, la cache sous sa patte : elle est à lui.
G.tresor={d:[5.4,6.4],poids:.55,bouge:1,si:B=>!B.sage&&B.appui===null&&!B.dodo&&!B.face,debut(B){B.or10={k:0}},fin(B){if(B.or10)B.or10.k=0;B.or10=null;B.regard10=null},fait(B,C,u,k,s){const O=B.or10;if(!O)return;const S=B.s,sn=sin(B.h),cs=cos(B.h),i=B.cote<0?0:1,j=1-i,tape=W(.20,.23,.25,.30,u)+W(.36,.39,.41,.46,u),lx=B.cote*(.06+.05*sin(s*1.5)*(1-L(.55,.62,u))),lz=-.30-.05*L(.21,.3,u);O.x=B.x+(cs*lx+sn*lz)*S;O.z=B.z+(-sn*lx+cs*lz)*S;O.y=B.sol(O.x,O.z);O.k=L(.01,.05,u)*(1-L(.965,1,u));O.tour=1-W(.22,.26,.50,.60,u);O.a=s*(3+9*W(.22,.26,.4,.6,u));B.piece10?.(O);v1.set(O.x,O.y+.05*S,O.z);B.regard10=O;const garde=L(.60,.68,u)*(1-L(.94,1,u));C.pupille=1*k;C.cou-=.30*k;C.tete-=.10*k;C.haut-=.03*k;C.teteZ+=.22*sin(s*2.1)*(1-garde)*k;oreilles(C,.7*k);C.bat=.5*k;leve(C,i,max(tape,garde),-.01,-.225+.06*tape*(1-garde),-.165,-.05);C.fronce=.55*garde;C.rire=.8*garde;C.teteY+=B.cote*.6*sin(PI*2*W(.72,.78,.86,.92,u))*garde;if(garde>.5)B.regard10=null}}
// Il flaire le sol, narines au ras des pavés.
G.flaire={d:[2.6,3.4],poids:.8,si:B=>!B.sage&&!B.face&&B.appui===null&&B.couche<.3,fait(B,C,u,k,s){C.haut-=.025*k;C.tangue-=.10*k;C.cou-=.95*k;C.tete+=.22*k+.05*sin(s*15)*k;C.couY+=.34*sin(s*1.9)*k;C.pupille=.3*k;oreilles(C,.4*k);C.pz=-.07*k;C.gueule=.05*k;C.crosse=.10*k}}
// Il a entendu quelque chose : une patte en l'air, les ouïes qui tournent.
G.ecoute={d:[2.2,3.0],poids:.9,sage:1,face:1,perche:1,si:B=>B.couche<.3,fait(B,C,u,k,s){const i=B.cote<0?0:1;if(B.appui===null&&!B.face)leve(C,i,k,.0,-.150,-.050,-1.2);C.cou+=.14*k;C.haut+=.010*k;C.teteY+=B.cote*.5*k;C.ouieG=(.7+.35*sin(s*5))*k;C.ouieD=(.7-.35*sin(s*5))*k;C.sourcil=.6*k;C.pupille=.35*k;C.tangue+=.03*k;C.queueX+=.12*k}}
// ---- En l'air ------------------------------------------------------------------------------------
G.tonneau={d:1.05,poids:.5,vol:true,entre:.02,sort:.02,si:B=>B.croise>.6&&abs(B.tour)<.6&&B.approche<.1,fin(B){const n=Math.round(B.c.roule/tau)*tau;B.c.roule-=n},fait(B,C,u,k,s){C.roule=B.cote*tau*ease(clamp(u*1.12));ailes(C,0,-.35*sin(PI*u));C.rire=1;C.gueule=.4*k;C.haut+=.05*sin(PI*u)}}
G.pedale={d:[1.8,2.6],poids:.9,vol:true,fait(B,C,u,k,s){for(let i=0;i<4;i++)leve(C,i,.85*k,.0,(i<2?-.110:-.140)-.040*sin(s*9+(i%2?PI:0)+(i>1?PI/2:0)),(i<2?-.075:-.010)+.045*cos(s*9+(i%2?PI:0)+(i>1?PI/2:0)),-.9);C.rire=.7*k;C.tete+=.05*k}}
G.volsouffle={d:[2.0,2.6],poids:.9,vol:true,fait(B,C,u,k,s){const p=W(.28,.36,.60,.74,u);C.cou+=.14*W(0,.18,.24,.32,u)-.10*p;C.gueule=.62*p;C.fronce=.5*p;B.brule=.9*p;if(u>.34&&!B.fait){B.fait=1;B.souffle10?.('souffle')}if(u>.5&&B.fait===1){B.fait=2;B.souffle10?.('suite')}C.rire=.9*L(.7,.8,u)*k}}
G.regardevol={d:[1.8,2.6],poids:.8,vol:true,fait(B,C,u,k,s){C.teteZ+=.40*B.cote*k;C.pupille=.5*k;C.rire=.9*k;C.sourcil=.6*k;oreilles(C,.5*k)}}
// ---- Sur appel : ce que fait son chevalier, ou ce qu'il ressent --------------------------------------
// La fête : il saute, tourne, bat des ailes et crache en l'air.
G.fete={d:[2.6,3.2],appel:1,sage:1,face:1,bouge:1,entre:.04,sort:.10,vif:1.2,debut(B){B.tour11=hasard9()<.6?1:0;B.tourne10=true},fin(B){B.tourne10=false;const n=Math.round(B.c.cap/tau)*tau;B.c.cap-=n;B.m.rotation.y-=n},fait(B,C,u,k,s){const b=s*2.15,q=pas2(b),n=floor(b);if(n!==B.fait-1&&q<.5&&u<.80){B.fait=n+1;B.cv.saut+=1.35;B.cv.haut-=.35}const h=sin(PI*q);C.tangue+=(.30+.16*sin(b*PI))*k;C.cou-=.10*k;C.gueule=(.30+.35*h)*k;C.rire=1*k;ailes(C,.92*k,(.30+.45*sin(s*19))*k);C.bat=.6*k;oreilles(C,.9*k);C.teteZ+=.20*sin(b*PI)*k;const e=k*(.4+.6*h);leve(C,0,e,.030,-.105-.03*sin(s*15),-.120,-.5);leve(C,1,e,.030,-.105+.03*sin(s*15),-.120,-.5);C.cap=B.tour11*B.cote*tau*L(.16,.62,u);B.brule=.7*k;if(u>.66&&B.feu11!==1){B.feu11=1;B.souffle10?.('haut')}if(u<.5)B.feu11=0;ferme(C,.35*h*k)}}
// Il boude : dos tourné, queue qui claque, un coup d'œil par-dessus l'épaule pour voir si ça marche.
G.boude={d:[7,9],appel:1,couche:1,entre:.06,sort:.07,debut(B){B.boude10=true},fin(B){B.boude10=false},fait(B,C,u,k,s){const o=W(.34,.38,.46,.50,u)+W(.70,.74,.80,.84,u),c=B.cote;C.haut-=.02*k;C.cou-=.24*k-.14*o;C.tete+=.02*k;C.couY+=c*(.30-.75*o)*k;C.teteY+=c*(.36-1.15*o)*k;C.fronce=.85*k-.6*o;C.rire=-1*k+.5*o;C.cilG=C.cilD=(.36-.36*o)*k;oreilles(C,(-.75+.8*o)*k);const q=pas2(s*.72);C.queueX+=(.34*W(.05,.35,.40,.46,q)-.05)*k;C.boucle=-c*.35*k;const f=pas2(s*.42);if(f<.1&&B.fait!==floor(s*.42)+1){B.fait=floor(s*.42)+1;B.souffle10?.('naseaux')}C.tangue+=.03*W(0,.08,.10,.2,f)*k}}
// Il réclame : assis bien droit, les pattes jointes, les yeux immenses.
G.reclame={d:[3.8,4.8],appel:1,face:1,perche:1,fait(B,C,u,k,s){const t1=sin(s*9)*W(.2,.3,.8,.9,u);B.force10=k;C.tangue+=.52*k;C.haut-=.014*k;C.cou-=.12*k;C.tete-=.16*k;leve(C,0,k,-.018,-.082+.022*t1,-.105,-1.0);leve(C,1,k,-.018,-.082-.022*t1,-.105,-1.0);C.pupille=1.2*k;C.sourcil=1*k;C.fronce=-.6*k;C.teteZ+=.20*sin(s*1.7)*k;C.bat=.75*k;C.batF=6;oreilles(C,(.2+.5*sin(s*2.3))*k);C.rire=.35*k;C.gueule=.14*k*(.5+.5*sin(s*7));if(B.fait<1&&u>.3){B.fait=1;B.cri10?.('doux')}}}
// Le câlin : il vient contre la jambe de son chevalier, s'y frotte la joue, les yeux fermés, la queue enroulée. cote : 1, son chevalier est à droite.
G.calin={d:[3.8,4.8],appel:1,bouge:1,face:1,perche:1,entre:.12,sort:.16,vif:.85,fait(B,C,u,k,s){const c=-B.cote,r=sin(s*2.7),w=W(.10,.24,.78,.92,u),v=.5+.5*r;C.roule+=c*.13*w;C.cote-=c*.022*w;C.couY+=c*(.34+.12*r)*w;C.couZ+=c*(.16+.08*r)*w;C.teteY+=c*(.26-.20*r)*w;C.teteZ+=c*(.30+.16*r)*w;C.cou+=(.10*r-.04)*w;C.tete+=(.10-.12*r)*w;C.haut+=.010*r*w;C.tangue+=.05*w;ferme(C,w*(.86+.14*v));C.rire=1*k;C.sourcil=.35*w;oreilles(C,(-.38+.14*r)*w);C.boucle=-c*.55*w;C.bat=.20*k;C.batF=2.4;C.gueule=.05*w*v;ailes(C,.12*w,.03*w);B.brule=.5*w;if(u>.18&&!B.fait){B.fait=1;B.cri10?.('ronron')}if(u>.84&&B.fait===1){B.fait=2;B.souffle10?.('naseaux')}}}
// Il salue comme un page : une aile ouverte, une patte repliée.
G.salue={d:[2.3,2.7],appel:1,face:1,fait(B,C,u,k,s){const [p,q]=cotes(B),i=B.cote<0?0:1;C.haut-=.060*k;C.tangue-=.26*k;C.croupe+=.16*k;C.cou-=.26*k;C.tete-=.10*k;leve(C,i,k,-.010,-.100,-.020,-1.7);C['ouvre'+p]=1*k;C['leve'+p]=.30*k;C['ouvre'+q]=.5*k;C['leve'+q]=.05*k;C['avant'+q]=.5*k;ferme(C,.8*W(.25,.4,.62,.72,u));C.rire=.7*k;C.queueX+=.3*k}}
// Il sursaute.
G.sursaut={d:[1.5,1.9],appel:1,sage:1,face:1,perche:1,bouge:1,entre:.02,sort:.3,vif:1.8,debut(B){B.cv.saut+=1.7},fait(B,C,u,k,s){const a=1-L(.35,.9,u);C.pz=.10*a;C.haut-=.03*a;C.tangue+=.10*a;C.pupille=-.5*a;C.sourcil=1.3*a;oreilles(C,1.2*a*(u<.2?1:-.4));ailes(C,.9*a,.6*a+.1*sin(s*40)*a);C.gueule=.4*W(0,.05,.2,.35,u);C.queueX+=.6*a;C.cou+=.12*a}}
// Il admire : la nouvelle tenue de son chevalier, un étal, une victoire.
G.admire={d:[2.6,3.2],appel:1,face:1,sage:1,couche:1,perche:1,fait(B,C,u,k,s){C.cou+=.12*k;C.teteZ+=.26*B.cote*sin(s*1.6)*k;C.pupille=1.1*k;C.sourcil=1.0*k;C.gueule=.30*k;C.rire=.9*k;oreilles(C,.9*k);C.bat=.6*k;C.haut+=.008*sin(s*8)*k}}
// L'œil rond, il rejoue ce qu'on lui montre : petite charge pour de rire.
G.charge={d:[2.4,2.9],poids:.55,bouge:1,sort:.05,si:B=>!B.sage&&!B.face&&B.appui===null&&B.couche<.3&&!B.dodo,fait(B,C,u,k,s){const p=W(.02,.16,.30,.36,u),f=W(.33,.42,.60,.70,u);C.haut-=.055*p;C.tangue-=.14*p;C.cou-=.30*p+.22*f;C.tete-=.05*p+.18*f;C.fronce=1*(p+f);C.dehanche+=.14*sin(s*19)*p;C.bat=.6*p;C.pz=-.42*L(.34,.50,u)*(1-L(.72,.97,u));C.queueX+=.25*f;oreilles(C,-.5*(p+f)+.7*L(.7,.8,u)*k);C.rire=.9*L(.66,.76,u)*k;C.teteY+=.5*sin(PI*2*L(.70,.92,u));if(u>.36&&!B.fait){B.fait=1;B.cv.saut+=1.1}}}
}
//@@ robes.js
'use strict'
// La matière des petits dragons : écailles qui se recouvrent, écorce, fourrure de givre, gemme, laque, nuit étoilée, peau de lagon ; lames du ventre, cornes,
// voiles que la lumière traverse, cristaux, feuilles, nuages. Une seule matière pour tous : chaque espèce ne change que des nombres (couvee.js), rien à recompiler.
// Le relief vient des coordonnées d'écailles rangées dans le fichier (attribut ecu) : la lumière accroche chaque bord, de près comme de loin.
// La peau des ailes, espèce par espèce. racine : 1, la peau du corps monte sur la voile depuis le bras et le flanc ; .5, depuis le flanc seulement (bras de bois, de cristal ou d'or). nerf : force des nervures. lisere : le bord prend la couleur des cornes. eclair : les nervures s'allument quand il se charge.
const voiles11={dragonnet:{},givre:{nerf:.55},orage:{eclair:1},foret:{racine:.5,nerf:1.25},cristal:{racine:.5,lisere:.85},lanterne:{racine:.5,lisere:.6},ombre:{nerf:.9},corail:{nerf:.8}}
const robeGLSL10=`
 uniform vec3 uTeinte[12],uIris[2],uDrape[2];uniform vec4 uOeil,uRobe,uReflet;uniform vec2 uRegard,uPlis;uniform vec4 uVoile;uniform float uGenre,uMotif,uChaleur,uTime,uAppoint,shine;
 varying vec3 vRest,vNu;varying vec4 vDye,vLock;varying vec2 vEcu;
 float hash3(vec3 p){p=fract(p*vec3(.1031,.1030,.0973));p+=dot(p,p.yxz+33.33);return fract((p.x+p.y)*p.z);}
 float noise3(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(hash3(i),hash3(i+vec3(1,0,0)),f.x),mix(hash3(i+vec3(0,1,0)),hash3(i+vec3(1,1,0)),f.x),f.y),mix(mix(hash3(i+vec3(0,0,1)),hash3(i+vec3(1,0,1)),f.x),mix(hash3(i+vec3(0,1,1)),hash3(i+vec3(1,1,1)),f.x),f.y),f.z);}
 // Rangées qui se recouvrent, bout rond : x en travers, y de la racine au bout, z un nombre par écaille, w l'ombre que porte la rangée du dessus.
 vec4 tuile(vec2 p){float r=floor(p.y),y=p.y-r,x=fract(p.x+.5*mod(r-1.,2.))-.5,b=.46*sqrt(max(0.,1.-4.*x*x));
  if(y<b){float c=floor(p.x+.5*mod(r-1.,2.));return vec4(x,(y+1.)/1.46,hash3(vec3(c,r-1.,3.)),0.);}
  float X=fract(p.x+.5*mod(r,2.))-.5,c=floor(p.x+.5*mod(r,2.));return vec4(X,y/1.46,hash3(vec3(c,r,3.)),smoothstep(.34,0.,y-b));}
 // Cellules : distance au bord et un nombre par cellule.
 vec3 cellule(vec2 p){vec2 i=floor(p),f=fract(p);float a=9.,b=9.,n=0.;for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 g=vec2(x,y),h=vec2(hash3(vec3(i+g,1.)),hash3(vec3(i+g,7.))),r=g+.15+.7*h-f;float d=dot(r,r);if(d<a){b=a;a=d;n=h.x+h.y*.37;}else if(d<b)b=d;}return vec3(sqrt(b)-sqrt(a),fract(n*7.3),sqrt(a));}
 // Zigzags d'éclair sur les flancs et la queue ; bandes de tigre sur le dos.
 float zigzag(vec3 P,float e){float q=P.z*8.2+P.y*2.4,n=floor(q+.5),z=q-n,y=(P.y-.165)*8.6+hash3(vec3(n,3.,1.))*.45,k=(abs(fract(y)-.5)-.25)*.72,w=.105*clamp(min(y*1.1,(2.15-y)*.9),0.,1.);return smoothstep(w+e*10.,w-e*4.,abs(z-k))*step(.004,w)*smoothstep(.022,.040,abs(P.x))*smoothstep(-.150,-.120,P.z);}
 float bandes(vec3 P,float b){float q=P.z*15.+1.3*noise3(P*vec3(9.,5.,9.))+abs(P.x)*3.;return smoothstep(.62,.74,abs(fract(q)-.5)*2.)*b;}
 mat3 repere10(vec3 P,vec3 N,vec2 uv){vec3 a=dFdx(P),b=dFdy(P);vec2 s=dFdx(uv),t=dFdy(uv);vec3 p=cross(b,N),q=cross(N,a),T=p*s.x+q*t.x,B=p*s.y+q*t.y;float d=max(dot(T,T),dot(B,B)),k=d==0.?0.:inversesqrt(d);return mat3(T*k,B*k,N);}`
function robe10(kind){
 const p=pelages[kind],E=especes10[kind]||{},m=new T.MeshPhongMaterial({color:0xffffff,specular:0xffffff,shininess:30,side:T.DoubleSide}),lin=h=>{const c=new T.Color(h);return new T.Vector3(c.r,c.g,c.b)},r=E.robe||{}
 const c=[...p.c];while(c.length<12)c.push(p.c[c.length%p.c.length])
 const u=m.userData.u={uTeinte:{value:c.map(lin)},uIris:{value:p.iris.map(lin)},uDrape:{value:[lin(0x1742bc),lin(0xffc83c)]},uOeil:{value:new T.Vector4(p.fente,p.pupille,r.oeil||0,r.lueurOeil||0)},uRegard:{value:new T.Vector2()},uGenre:{value:r.genre||0},uMotif:{value:r.motif||0},uRobe:{value:new T.Vector4(p.lustre,r.relief??1,r.rayure??.5,r.irise??1)},uReflet:{value:new T.Vector4(r.miroir??.3,r.brule??0,r.poudre??0,r.perce??1)},uChaleur:{value:0},uTime:airs.uTime,uSouffle:{value:0},uGonfle:{value:0},uPlis:{value:new T.Vector2(1,1)},uVoile:{value:new T.Vector4(6,voiles11[kind]?.racine??1,(voiles11[kind]?.nerf??1)*(voiles11[kind]?.eclair?-1:1),voiles11[kind]?.lisere??0)},uAppoint:{value:0},shine}
 if(mirrorSky)m.envMap=mirrorSky;m.customProgramCacheKey=()=>'robes10'
 m.onBeforeCompile=s=>{
  Object.assign(s.uniforms,u)
  s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nattribute vec4 dye,lock;attribute vec2 ecu;uniform float uSouffle,uGonfle,uTime;uniform vec2 uPlis;uniform vec4 uVoile;varying vec3 vRest,vNu;varying vec4 vDye,vLock;varying vec2 vEcu;')
   .replace('#include <begin_vertex>',`vec3 transformed=position;vRest=position;vNu=normal;vDye=vec4(floor(dye.x*255.+.5),dye.y*1.275,dye.zw);vLock=lock;vEcu=ecu/256.;
    if(vDye.x<.5||vDye.x>18.5||vDye.x>9.5&&vDye.x<10.5){float z=smoothstep(.24,.05,abs(position.z+.03));transformed+=normal*uSouffle*z*smoothstep(.09,.19,position.y)*smoothstep(.45,.33,position.y);}
    else if(vDye.x>5.5&&vDye.x<6.5){float m=sin(3.1416*lock.x),c=position.x<0.?uPlis.x:uPlis.y;if(lock.z>.33&&lock.z<.45)transformed+=vec3(vEcu*.01,(dye.z*2.-1.)*.1)*smoothstep(.35,1.,c);if(lock.z<.45)transformed+=normal*(m*lock.y*(c-1.)*uGonfle*(lock.z>.33?.25:1.)+(lock.z<.27?c*.0065*cos(3.1416*uVoile.x*lock.x)*min(1.,2.5*m)*smoothstep(0.,.35,lock.y):0.));else transformed+=normal*uGonfle*m*lock.y*.35;}
    else if(vDye.x>12.5&&vDye.x<13.5)transformed+=normal*.004*lock.y*sin(uTime*2.6+position.x*40.+position.y*23.);`)
  s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\n'+robeGLSL10)
   .replace('#include <color_fragment>',`int role=int(vDye.x+.5);float mat9=1.;if(role==19){role=0;mat9=mix(.04,1.,vLock.x*vLock.x);} /* la racine de l’aile : la robe, moins brillante dans le pli */ float ombre=min(1.,vDye.y),satin=uRobe.x,power=26.,feu=0.,duvet=0.,verre=0.,perce=0.,irise=0.,metal=0.,rel=0.,givre=0.;vec3 tint=vec3(.5),clarte=vec3(0.),P=vRest,braise=uTeinte[11];vec2 pente=vec2(0.),plan=vEcu;float A=(vDye.z-.5)*.06,B=(vDye.w-.5)*.06,grain=noise3(P*36.),fin=length(fwidth(P)),loin=clamp(1.6-fin*250.,0.,1.),pres=clamp(1.7-fin*620.,0.,1.),net=vLock.w;
    float haut=smoothstep(-.35,.75,normalize(vNu).y),e=max(.0014,fin*.7);
    if(role==0){
     bool ec=uGenre<.5||uGenre>4.5;vec4 q=ec?tuile(vEcu):vec4(0.,.5,.5,0.);
     float dos=haut*smoothstep(.15,.33,P.y),ventre=smoothstep(-e,e,A+(ec?(q.z-.5)*.009*net*loin:0.)+(noise3(P*70.)-.5)*.003),pale=smoothstep(-.029,.002,A)*(1.-ventre),raie=uMotif<.5?smoothstep(-e,e,B+(grain-.5)*.006)*(1.-ventre):uMotif<1.5?zigzag(P,e)*(1.-ventre):bandes(P,smoothstep(.24,.36,P.y+.10*step(.2,P.z))*haut*smoothstep(.52,.44,P.y))*(1.-ventre);tint=mix(uTeinte[0],uTeinte[1],clamp(.10+.85*dos+.14*(grain-.5),0.,1.));tint=mix(tint,mix(uTeinte[0],uTeinte[2],.5),pale*.42);tint=mix(tint,uTeinte[3],raie*uRobe.z);power=30.;
     if(uGenre<.5||uGenre>4.5&&uGenre<6.5){ // écailles, laque à bord doré, nuit
      float r=net*(1.-ventre)*loin,bord=smoothstep(.70,1.,q.y+1.5*q.x*q.x);pente=vec2(-2.7*q.x,.34-1.9*bord)*r;rel=r;vec3 v=tint*(.80+.36*q.z);v+=uTeinte[2]*.13*smoothstep(.62,.92,q.y)*(1.-bord)*(1.-dos*.35);v*=1.-.50*q.w;tint=mix(tint,v,r);irise=r*(.30+.70*q.z)*uRobe.w;satin=mix(uRobe.x,uRobe.x*1.35,r*(1.-q.w));
      feu=r*q.w*uReflet.y*uChaleur*(.35+.65*dos)*(.6+.4*sin(P.z*21.-uTime*2.2+q.z*3.));if(uMotif>.5&&uMotif<1.5)feu=raie*uChaleur*(.45+.35*step(.82,fract(sin(floor(uTime*9.)*7.1)*43.)));
      if(uGenre>4.5&&uGenre<5.5){float or=smoothstep(.80,.90,q.y+1.3*q.x*q.x)*r;tint=mix(tint,uTeinte[7],or*.9);metal=or;}
      if(uGenre>5.5){float v0=smoothstep(.40,.78,noise3(P*vec3(9.,11.,6.)+vec3(3.,1.,7.))*.7+.3*grain)*(1.-ventre);vec3 c=floor(P*46.),f=fract(P*46.)-.5;float h=hash3(c),gros=.20+.26*fract(h*57.),d0=length(f-(vec3(hash3(c+3.),hash3(c+5.),hash3(c+8.))-.5)*.5),et=(smoothstep(gros,.0,d0)+.35*smoothstep(gros*2.,.0,d0))*step(mix(.955,.80,v0),h)*clamp(2.1-fin*190.,0.,1.);clarte+=mix(uTeinte[9],braise,.35+.4*grain)*v0*.34+mix(braise,vec3(1.),.35)*et*(.62+.38*sin(uTime*(1.+3.*h)+h*40.))*2.3;}
     }
     else if(uGenre<1.5){ // peau de lagon : taches rondes cerclées, brillante comme mouillée
      vec3 q=cellule(vEcu*.52);float t=smoothstep(.40,.30,q.z)*step(.38,q.y)*net*(1.-ventre),c=smoothstep(.40,.35,q.z)*smoothstep(.26,.31,q.z)*step(.38,q.y)*net*(1.-ventre);tint=mix(tint,uTeinte[3],t*.55);tint=mix(tint,uTeinte[7],c*.55*loin);pente=vec2(0.);irise=.45*uRobe.w*(1.-ventre);satin=uRobe.x;power=64.;duvet=.10;}
     else if(uGenre<2.5){ // écorce : plaques allongées, sillons, mousse sur ce qui regarde le ciel
      vec3 q=cellule(vEcu*vec2(1.05,.42)+vec2(.35*sin(vEcu.y*1.3),0.));float r=max(net,.35)*(1.-ventre)*loin,s=smoothstep(.16,.02,q.x),fil=noise3(vec3(vEcu.x*9.,vEcu.y*1.6,2.));pente=vec2((fil-.5)*1.5,-.8*s)*r;rel=r;tint*=1.+r*(.30*(q.y-.5)+.30*(fil-.5)-.62*s);
      float mo=smoothstep(.50,.72,haut*smoothstep(.17,.30,P.y)+.55*(noise3(P*26.)-.5)+.25*(noise3(P*90.)-.5));vec3 mv=mix(uTeinte[8],uTeinte[9],noise3(P*170.)*.7+.3*haut);tint=mix(tint,mv,mo*(1.-ventre));duvet=mo*.8;satin=mix(uRobe.x,.03,mo);power=mix(24.,8.,mo);pente=mix(pente,(vec2(noise3(P*210.),noise3(P*210.+9.))-.5)*2.2*pres,mo);rel=max(rel,mo);}
     else if(uGenre<3.5){ // gemme : grandes facettes, chacune son inclinaison
      vec3 q=cellule(vEcu*.46);float r=max(net,.45)*(1.-ventre*.6);vec2 h=vec2(hash3(vec3(q.y*91.,1.,2.)),hash3(vec3(q.y*57.,3.,4.)))-.5;pente=h*2.1*r;rel=r;float ar=smoothstep(.07*(1.+fin*300.),.0,q.x)*r*loin;tint=mix(tint,uTeinte[3],.55*q.y*r);tint=mix(tint,uTeinte[7],ar*.55);irise=(.35+.65*q.y)*r*uRobe.w;verre=.55*r;satin=uRobe.x;power=90.;clarte+=braise*.10*r*(1.-q.y);}
     else{ // givre : fourrure courte couchée vers la queue, poudrée de cristaux
      vec2 k=vEcu*vec2(1.7,.55);float f=noise3(vec3(k*4.6,1.)),g=noise3(vec3(k*vec2(11.,6.),5.)),poil=mix(.5,.58*f+.42*g,loin);pente=vec2(f-.5,g-.5)*vec2(2.4,1.)*loin*(.35+.65*net);rel=loin;vec3 o=cellule(vEcu*.40+(f-.5)*.16);float bris=smoothstep(.40,.58,noise3(vec3(vEcu*1.25+f*.5,4.))),ro=smoothstep(.50,.36,o.z)*smoothstep(.16,.27,o.z)*step(.22,o.y)*bris*net*(1.-ventre)*smoothstep(.10,.22,P.y),co=smoothstep(.40,.16,o.z)*step(.22,o.y)*net*(1.-ventre)*smoothstep(.10,.22,P.y);tint=mix(tint,uTeinte[3],(ro*.60+co*.16)*(.55+.45*poil));tint*=.80+.36*poil;tint=mix(tint,uTeinte[2],ventre);duvet=1.;satin=uRobe.x;power=12.;givre=1.;}
     if(uGenre<3.5||uGenre>4.5){tint=mix(tint,uTeinte[2]*(.92+.12*grain),ventre*(uGenre>2.5&&uGenre<3.5?.7:1.));satin=mix(satin,.20,ventre);}
     feu=max(feu,vLock.z*uChaleur*(.42+.58*uReflet.y));
     if(role==0)tint=mix(tint,uTeinte[4],.18*smoothstep(.55,.95,vLock.z));
     satin*=mat9;verre*=mat9;irise*=mat9;
    }
    else if(role==1){float x=vLock.z;tint=x<.3?uTeinte[4]:x<.5?uTeinte[5]:x<.7?mix(uTeinte[5],vec3(.02,.012,.012),.55):x<.9?mix(vec3(.86,.27,.30),vec3(.62,.12,.17),smoothstep(.12,.0,abs(vLock.x-.5))*.7)*(.9+.2*noise3(P*260.)):vec3(.26,.028,.045);satin=x>.3&&x<.5?.9:x>.7?.75:.14;power=x>.3?44.:24.;if(x>.9)feu=uChaleur*.95;}
    else if(role==2){float v=vLock.y,an=v*17.+.5*sin(vLock.x*6.28),b=fract(an),anneau=smoothstep(0.,.16,b)*smoothstep(1.,.62,b),k=smoothstep(.96,.70,v)*loin*step(.10,P.y);pente=vec2(0.,(.5-b)*1.1*k);rel=k;plan=vLock.xy;tint=mix(uTeinte[6],uTeinte[7],smoothstep(.0,.80,v))*mix(1.,.74+.34*anneau,k)*(.88+.24*noise3(vec3(P.x*70.,P.y*150.,P.z*70.)));satin=.62;power=46.;feu=uReflet.y*.55*uChaleur*smoothstep(.18,.0,v)*step(.2,P.y);}
    else if(role==3){ // œil : l'iris est au fond, derrière la cornée ; il se décale quand on tourne autour
     vec2 e0=(vLock.xy-.5)*2.;mat3 R=repere10(-vViewPosition,normalize(vNormal),vLock.xy);vec3 V=normalize(vViewPosition);vec2 par=vec2(dot(V,R[0]),dot(V,R[1]))*.30*(1.-dot(e0,e0)*.6);vec2 q=(e0-uRegard-par*.55)/.80;float r=length(q),an=atan(q.y,q.x),fil=noise3(vec3(an*8.,r*3.4,1.)),fil2=noise3(vec3(an*19.,r*6.,4.)),bas=smoothstep(.6,-.7,q.y);
     vec3 iris=mix(uIris[0],uIris[1],clamp(bas*.72+.42*fil*r+.12,0.,1.))*(.58+.50*smoothstep(1.,.42,r)+.42*bas*smoothstep(.95,.5,r));iris*=.84+.34*fil2*smoothstep(.2,.7,r);iris=mix(iris,uIris[1]*1.25,.35*smoothstep(.10,.0,abs(r-.52-.06*fil)));
     float pu=uOeil.z>1.5&&uOeil.z<2.5?r*(1.-.34*cos(an*4.+1.57))/uOeil.y*.92:uOeil.z>.5&&uOeil.z<1.5?length(q*vec2(1.-uOeil.x*.3,1.+uOeil.x*1.6))/uOeil.y:length(q*vec2(1.+uOeil.x*2.1,1.-uOeil.x*.32))/uOeil.y;
     tint=mix(iris,vec3(.012,.009,.014),smoothstep(1.07,.93,pu));tint=mix(tint,vec3(.02,.014,.016),smoothstep(.80,.93,r));float bl=length((e0-uRegard)/.80);tint=mix(tint,vec3(.88,.85,.82)*(1.-.18*noise3(P*160.)),smoothstep(1.0,1.05,bl));tint*=1.-.55*smoothstep(.05,.95,e0.y);
     satin=1.;power=110.;verre=1.;ombre=1.;clarte=iris*smoothstep(.96,1.08,pu)*smoothstep(.90,.78,r)*(1.-.45*smoothstep(.1,.9,e0.y))*(1.+uOeil.w*5.);}
    else if(role==4){tint=vLock.z>.5?vec3(.62,.68,.80)*(.86+.22*noise3(P*vec3(40.,140.,40.))):vec3(1.,.66,.20);satin=1.;power=60.;metal=1.;}
    else if(role==5){vec2 q=vLock.xy;tint=mix(uDrape[0],uDrape[1],smoothstep(.02,.0,abs(q.y-.80)-.045));tint*=.90+.14*sin(P.x*900.)*sin(P.y*900.)*loin;satin=.08;power=9.;duvet=.25;}
    else if(role==6){ // voile : nervures en arbre, teinte par case, bord roulé ; la lumière passe au travers. z : 0 à .24 entre deux doigts, .30 le grand pan, .36 le repli de l'avant ; au-delà, les ouïes et les nageoires
     float u0=vLock.x,v=vLock.y,z0=vLock.z,aile=step(z0,.45),pan=step(.27,z0)*step(z0,.33),avant=step(.33,z0)*aile,U=u0*(1.+pan),plie=aile*(vRest.x<0.?uPlis.x:uPlis.y),br=noise3(vec3(U*8.,v*13.-abs(u0-.5)*7.,z0*40.)),milieu=sin(3.1416*u0),fx=fwidth(U)*3.,fy=fwidth(v)*6.;tint=mix(uTeinte[8],uTeinte[9],smoothstep(.15,1.0,v+.16*(br-.5)));plan=vLock.xy;
     // l'arbre des nervures : trois branches par case, et leurs rameaux qui filent vers le bord
     float q0=U*3.+.10*sin(v*7.+U*5.+z0*50.)+.05*sin(v*19.),d0=fract(q0)-.5,l0=.034*(1.-.72*v)+.004,n0=smoothstep(l0+fx,l0*.35,abs(d0)),q1=v*7.-abs(d0)*3.4+.22*sin(floor(q0)*2.4+v*3.),d1=fract(q1)-.5,l1=.050*(1.-1.5*abs(d0)),n1=smoothstep(l1+fy*1.2,l1*.3,abs(d1))*smoothstep(.02,.10,v)*(1.-.5*v);
     float os0=mix(min(u0,1.-u0),1.-u0,pan)*(1.+pan)*(.35+.65*v),doigt=aile*(1.-avant)*smoothstep(.055,.0,os0),our=smoothstep(.935,.962,v)*(1.-avant);
     if(uGenre>2.5&&uGenre<3.5){vec3 q=cellule(vec2(U*2.2+z0*31.,v*3.4));float pl=smoothstep(.085,.05,q.x)*loin;vec3 co=.5+.5*cos(6.283*(q.y+vec3(.0,.33,.62)));tint=mix(tint,mix(uTeinte[8],uTeinte[9],q.y),.7)*(.75+.5*co);tint=mix(tint,vec3(.05,.045,.075),pl);satin=.9;verre=.6*(1.-pl);pente=(vec2(hash3(vec3(q.y*31.,2.,1.)),hash3(vec3(q.y*77.,5.,2.)))-.5)*.5;rel=1.;perce=1.25*(1.-pl);} // vitrail
     else if(uGenre>4.5&&uGenre<5.5){float pli=abs(fract(U*4.)-.5)*2.;tint*=.62+.5*pli;tint=mix(tint,uTeinte[7],smoothstep(.86,.90,v)*smoothstep(.985,.95,v));pente=vec2((fract(U*4.)-.5)*2.2,0.);rel=1.;perce=.9;satin=.12;clarte+=braise*.16*uChaleur*(1.-v);} // éventail de papier
     else if(uGenre>5.5){vec2 c=vec2(U*7.+z0*90.,v*8.),i=floor(c),f=fract(c)-.5;float h=hash3(vec3(i,2.)),et=smoothstep(.17,.0,length(f-(vec2(h,hash3(vec3(i,6.)))-.5)*.6))*step(.60,h);tint*=(.55+.6*br)*(1.-.30*n0*loin-.14*n1*loin);clarte+=braise*et*(.6+.4*sin(uTime*(1.5+2.*h)+h*30.))*1.5*loin+uTeinte[9]*.22*pow(br,3.);perce=.5;satin=.3;pente=vec2(d0*n0*6.,0.)*loin;rel=1.;} // nuit
     else{tint*=.88+.20*br;float nf9=abs(uVoile.z),w=(n0*.34+n1*.17)*nf9;tint*=1.-w*loin;tint+=uTeinte[9]*.05*smoothstep(.5,.9,br)*(1.-w);pente=vec2(d0*n0*7.,d1*n1*2.5)*pres*nf9;rel=1.;if(uVoile.z<0.&&aile>.5)clarte+=braise*(n0+.6*n1)*loin*(.10+uChaleur*(.35+1.5*step(.72,fract(sin(floor(uTime*8.)*7.1)*43.))*step(.45,noise3(vec3(U*3.,v*4.,floor(uTime*8.))))));satin=uGenre>3.5?.55:.30;perce=1.-.45*w;if(uGenre>3.5){float pl=smoothstep(.35,.75,noise3(vec3(U*14.,v*22.,3.))*.6+v*.55);tint=mix(tint,vec3(.93,.98,1.),.65*pl);givre=.8;verre=.35;}}
     // près de l'os, la peau s'épaissit ; au bord, elle se roule ; fermée, elle se plisse
     tint*=1.-.20*doigt;perce*=1.-.55*doigt;pente.x+=aile*doigt*(u0>.5?-1.:1.)*.55;
     tint=mix(tint,mix(tint*.80,uTeinte[7],uVoile.w),our*.75);perce*=1.-.6*our;pente.y+=our*(v-.978)*42.;satin=mix(satin,.55,our*.6);
     {float k=3.1416*uVoile.x*u0,pf=plie*smoothstep(.02,.25,v)*(1.-avant)*min(1.,3.*milieu);pente.x+=-1.5*sin(k)*pf;tint*=1.-.30*pf*(.5-.5*cos(k));perce*=1.-.5*plie;}
     // la racine : la peau du corps s'avance sur la voile, écaille après écaille, puis s'efface ; repliée, l'aile ne montre pas le repli de l'avant
     {float os1=step(.75,uVoile.y),bout=avant*smoothstep(.91,.94,v),a0=mix(smoothstep(.10,.0,v)*os1,max(smoothstep(.20,.0,v)*os1,smoothstep(.15,.0,u0)),pan);a0=max(mix(a0,smoothstep(.60,.05,v)*os1,avant),max(avant*plie,bout)*os1)*aile;
      if(a0>.002){bool ec=uGenre<.5||uGenre>4.5;float net9=clamp(2.-fin*560.,0.,1.);vec4 q=ec?tuile(vec2(U*17.+z0*9.,v*24.)):vec4(0.,.5,noise3(P*95.)*.7+.3*noise3(P*230.),0.);q=mix(vec4(0.,.5,.5,.12),q,net9);float g0=max(smoothstep(.86,.99,a0),mix(smoothstep(.10,.75,a0),smoothstep(0.,.12,a0*1.30-.14-q.z*.85),net9))*min(1.,uVoile.y*2.),bd=smoothstep(.70,1.,q.y+1.5*q.x*q.x)*net9;
       vec3 chair=mix(uTeinte[0],uTeinte[1],gl_FrontFacing?.18:.86)*(ec?(.80+.36*q.z)*(1.-.50*q.w):.84+.30*grain);if(ec)chair+=uTeinte[2]*.10*smoothstep(.62,.92,q.y)*(1.-bd)*net9;tint=mix(tint,chair,g0);pente=mix(pente,ec?vec2(-2.7*q.x,.34-1.9*bd)*net9*.85:vec2(0.),g0);satin=mix(satin,uRobe.x,g0);perce*=1.-.88*g0;clarte*=1.-g0;verre*=1.-g0;irise=ec?g0*(.3+.7*q.z)*uRobe.w*net9:0.;}
      if(os1<.5&&bout>0.){tint=mix(tint,mix(uTeinte[6],uTeinte[7],.55),bout);perce*=1.-bout;verre*=1.-bout;satin=mix(satin,.6,bout);}}
     tint*=1.-.10*smoothstep(.94,1.,v);power=24.;perce*=uReflet.w;if(z0>.4)perce*=.55;}
    else if(role==7){float v=vLock.y,f=noise3(vec3(vLock.x*6.,v*5.-uTime*2.1,uTime*.7)),g=noise3(P*150.+vec3(0.,-uTime*.5,0.));tint=mix(braise*.55,mix(braise,vec3(1.),.55),smoothstep(.30,.80,f*.6+g*.5));feu=.65+.45*f+.5*uChaleur;satin=.3;}
    else if(role==9){float x=vLock.z,y=vLock.y,c=fract(vLock.x*30.);tint=x>.8?vec3(.42,.03,.03):mix(vec3(.20,.075,.030),vec3(.34,.13,.05),grain);if(x<.8)tint=mix(tint,vec3(.86,.70,.42),step(abs(abs(y-.5)-.21),.045)*step(.25,c)*step(c,.75)*loin);if(x>.4&&x<.8)tint=mix(uDrape[0],uDrape[1],smoothstep(.36,.42,abs(y-.5)));satin=x>.8?.7:.35;power=26.;}
    else if(role==10){ // lames du ventre : douces au milieu, bord poli, ombre sous la suivante
     float v=vLock.y,c=abs(vLock.x-.5)*2.,fil=noise3(vec3(vLock.x*26.,v*2.4,P.z*30.));tint=mix(uTeinte[2],mix(uTeinte[2],uTeinte[4],.55),.55*smoothstep(.55,1.,c)+.18*smoothstep(.5,.0,v))*(.90+.16*fil);tint*=1.+.12*smoothstep(.55,.88,v)-.30*smoothstep(.93,1.,v);satin=.34;power=34.;pente=vec2(0.,.10-.55*smoothstep(.80,1.,v));plan=vLock.xy;rel=.8;feu=vLock.z*uChaleur;
     if(uGenre>3.5&&uGenre<4.5){duvet=.7;satin=.10;}if(uGenre>4.5&&uGenre<5.5){float l=.5+.5*sin(v*3.1416);clarte+=braise*(.20+.55*uChaleur)*l*(1.-.6*c);tint=mix(tint,uTeinte[7],smoothstep(.86,.92,v)*.8);}if(uGenre>5.5)clarte+=braise*.05*(1.-c)*(1.+2.*uChaleur);}
    else if(role==11){ // cristal : clair au cœur, arêtes blanches, couleur qui s'épaissit vers le pied
     float v=vLock.y;vec3 f=vec3(dot(normalize(vNu),vec3(.61,.52,.60)),v,P.x*9.);float d=noise3(P*46.+f);tint=mix(uTeinte[6],uTeinte[7],smoothstep(.0,.95,v+.25*(d-.5)));verre=1.;satin=1.;power=140.;irise=.55*uRobe.w;clarte+=mix(braise,uTeinte[7],.35)*(.16+.30*uChaleur*(1.-v)+.10*d);perce=.45;}
    else if(role==12){ // toison, neige, crinière : des mèches, plus claires au bout
     float v=vLock.y,f=noise3(vec3(vLock.x*11.,v*3.6,P.x*24.)),x=vLock.z;vec3 a=x>.66?uTeinte[11]:x>.33?uTeinte[10]:uTeinte[8],b=x>.66?mix(uTeinte[11],vec3(1.),.45):x>.33?uTeinte[7]:uTeinte[9];tint=mix(a,b,smoothstep(.05,.95,v+.22*(f-.5)))*(.80+.34*f);duvet=1.;satin=.10;power=12.;pente=vec2((f-.5)*1.8,0.)*loin;plan=vLock.xy;rel=.7;if(uGenre>3.5&&uGenre<4.5)givre=1.;}
    else if(role==13){ // feuille : nervure, dents, un peu de lumière au travers
     float u0=abs(vLock.x-.5)*2.,v=vLock.y,n=abs(fract(v*6.-u0*1.5)-.5);tint=mix(uTeinte[8],uTeinte[9],smoothstep(.0,1.,v*.55+.45*u0)+.25*(grain-.5));if(vLock.z>.5)tint=mix(uTeinte[10],uTeinte[7],v);tint=mix(tint,tint*1.55+.05,smoothstep(.09,.0,u0)*.7);tint*=1.-.26*smoothstep(.07,.0,n)*loin*step(.09,u0);satin=.30;power=22.;perce=.9;pente=vec2(0.,(fract(v*6.-u0*1.5)-.5)*.5);plan=vLock.xy;rel=.5;}
    else if(role==14){ // corail : branches grenues, bouts pâles
     float v=vLock.y;vec3 q=cellule(vec2(vLock.x*7.,v*16.));tint=mix(uTeinte[10],uTeinte[7],smoothstep(.25,1.,v))*(.86+.24*q.y);tint=mix(tint,vec3(1.,.96,.90),smoothstep(.26,.12,q.z)*.55*loin);pente=vec2(0.);satin=.34;power=30.;duvet=.25;clarte+=uTeinte[11]*.10*uChaleur*smoothstep(.5,1.,v);}
    else if(role==15){float v=vLock.y,pli=abs(fract(v*7.)-.5)*2.;tint=mix(uTeinte[10],uTeinte[7],smoothstep(.78,.95,pli));clarte+=braise*(.30+.75*uChaleur)*(.55+.45*sin(v*3.1416));satin=.25;power=20.;metal=.6*smoothstep(.78,.95,pli);pente=vec2(0.,(fract(v*7.)-.5)*1.6);plan=vLock.xy;rel=1.;}
    else if(role==16){ // nuée : ronde, sombre dessous, un éclair dedans
     float f=noise3(P*38.+vec3(0.,uTime*.12,0.)),g=noise3(P*95.),h=normalize(vNu).y*.5+.5;tint=mix(uTeinte[8],uTeinte[9],smoothstep(.10,.95,h*.75+.35*f));tint*=.88+.20*g;duvet=1.;satin=.02;power=6.;pente=vec2(f-.5,g-.5)*1.1;plan=P.xy*30.;rel=.8;clarte+=braise*uChaleur*.55*smoothstep(.45,.85,f)*(1.-h*.5);}
    else if(role==17){vec3 q=normalize(vNu);tint=mix(vec3(.98,.93,.90),uTeinte[7],.35*grain);irise=1.1;satin=.8;power=70.;pente=vec2(0.,sin(vLock.y*40.)*.35);plan=vLock.xy;rel=.8;}
    else if(role==18){ // lames dressées : crête et sourcils
     float v=vLock.y,s=noise3(vec3(P.x*50.,v*9.,P.z*50.)),x=step(.5,vLock.z);tint=mix(mix(uTeinte[1],uTeinte[10],.35+.65*x*smoothstep(.0,.9,v)),uTeinte[7],.55*x*smoothstep(.72,1.05,v))*(.86+.26*s);satin=.55;power=44.;feu=x*uReflet.y*uChaleur*(.20+1.0*smoothstep(.45,.0,v));perce=.35*x;irise=.25*uRobe.w;}
    else{tint=uTeinte[0];}
    if(uGenre>1.5&&uGenre<2.5&&role==18){tint=mix(tint,uTeinte[0],.4);}
    diffuseColor.rgb=tint*mix(.26,1.,ombre);`)
   .replace('#include <specularmap_fragment>','float specularStrength=satin*mix(.3,1.,ombre);')
   .replace('#include <normal_fragment_maps>',`if(rel>0.&&dot(pente,pente)>.0001){mat3 R=repere10(-vViewPosition,normal,plan);normal=normalize(normal-(R[0]*pente.x+R[1]*pente.y)*.42*uRobe.y);}`)
   .replace('#include <lights_phong_fragment>','BlinnPhongMaterial material;material.diffuseColor=diffuseColor.rgb*(1.-.55*metal);material.specularColor=mix(mix(vec3(1.,.97,.92),tint,.35)*.36,tint*1.1,metal);material.specularShininess=power;material.specularStrength=specularStrength;')
   .replace('#include <lights_fragment_end>',`#include <lights_fragment_end>
    #if NUM_DIR_LIGHTS > 0
    if(perce>0.){float dos=max(0.,-dot(normal,directionalLights[0].direction));reflectedLight.directDiffuse+=diffuseColor.rgb*mix(vec3(1.2,1.05,.9),normalize(uTeinte[9]+.15)*1.7,.6)*directionalLights[0].color*dos*.36*perce;}
    if(duvet>0.){float l=dot(normal,directionalLights[0].direction);reflectedLight.directDiffuse+=diffuseColor.rgb*directionalLights[0].color*.11*duvet*smoothstep(-.45,.15,l)*smoothstep(.55,.0,l);}
    #endif`)
   .replace('#include <emissivemap_fragment>',`#include <emissivemap_fragment>
    totalEmissiveRadiance+=clarte*.42*(role==3?(.35+.65*shine)*(1.+uOeil.w*2.):1.);
    if(role==7)totalEmissiveRadiance+=tint*feu*1.05;else if(feu>0.)totalEmissiveRadiance+=mix(braise,mix(braise,vec3(1.,.95,.85),.45),min(1.,feu))*feu*.95;`)
   .replace('#include <envmap_fragment>',`
    vec3 vue=normalize(vViewPosition);float nv=clamp(abs(dot(normal,vue)),0.,1.),rim=pow(1.-nv,2.6);
    #ifdef USE_ENVMAP
     vec3 oeil=normalize(vWorldPosition-cameraPosition),wn=inverseTransformDirection(normal,viewMatrix),bond=reflect(oeil,wn),mir=textureCube(envMap,vec3(flipEnvMap*bond.x,bond.yz),role==3?1.:role==11?1.5:3.2).rgb;
     if(metal>.01)outgoingLight=mix(outgoingLight,outgoingLight*.55+mir*mix(tint*1.35,vec3(1.),rim)*(.50+.5*rim)*shine,metal);
     if(verre>.01&&role!=3){vec3 tr=refract(oeil,wn,.68),dedans=textureCube(envMap,vec3(flipEnvMap*tr.x,tr.yz),2.6).rgb;outgoingLight=mix(outgoingLight,outgoingLight*.45+dedans*tint*1.15*(.35+.65*shine)+mir*(.10+.75*rim)*shine,.72*verre);outgoingLight+=mix(tint,vec3(1.),.6)*smoothstep(.55,1.,rim)*.35*verre;}
     else outgoingLight+=mir*(satin*(role==3?.07+.32*rim:uReflet.x*(.05+rim))+duvet*.10*rim)*shine*ombre;
    #endif
    outgoingLight+=tint*duvet*rim*.46*ombre*(.35+.65*shine);
    if(givre>0.){vec3 c=floor(P*300.);float h=hash3(c),k=pow(max(0.,sin(h*90.+dot(vue,vec3(17.,23.,11.))*2.2)),26.)*step(.80,h);outgoingLight+=vec3(.85,.95,1.)*k*givre*pres*1.1*ombre*(.4+.6*shine);}
    if(uGenre>5.5&&role!=3&&role!=7){float f=noise3(P*30.+vec3(0.,-uTime*.6,0.));outgoingLight+=mix(uTeinte[9],braise,.35)*pow(1.-nv,2.0)*(.25+.75*f)*.62;}
    if(uAppoint>0.&&role!=7){float face=clamp(dot(normal,vue),0.,1.);outgoingLight+=diffuseColor.rgb*vec3(1.,.95,.87)*uAppoint*(.25+.75*face)*(role==3?.5:1.);} // la bête que l'on choisit se voit le soir aussi
    if(irise>0.){float an=dot(normal,vue);vec3 a0=.5+.5*cos(6.283*(an*.85+uReflet.z+vec3(.0,.33,.67)));outgoingLight+=a0*mix(vec3(1.),tint*2.2,.35)*irise*.17*smoothstep(1.,.30,an)*(.35+.65*shine)*ombre;}
    if(role==3){vec3 n=normalize(vNormal);float a=dot(n,normalize(vec3(-.34,.46,.82))),b=dot(n,normalize(vec3(.34,-.30,.89))),c=dot(n,normalize(vec3(-.16,.24,.96)));outgoingLight+=vec3(1.)*(smoothstep(.962,.975,a)+.50*smoothstep(.985,.993,b)+.35*smoothstep(.9965,.9985,c))*(.45+.55*shine);}`)
 }
 return m
}
//@@ couvee.js
'use strict'
// La couvée. Une ligne par espèce : teintes, yeux, matière, façon de voler, goûts, cri. Les formes sont dans bete-<nom>.txt (atelier/dragons.py, atelier/especes.py),
// la matière dans robes.js, les gestes dans caprices.js, les souffles et les traînes dans braises.js, les noms et les prix dans tenue.js (compagnon).
// Tout s'achète avec les pièces du jeu ; rien ne change en combat.
// c : 0 robe, 1 dos, 2 ventre, 3 motif, 4 peau, 5 truffe, 6 et 7 cornes (pied, pointe), 8 et 9 voiles (racine, bord), 10 crête, 11 lueur.
// robe : genre (0 écailles, 1 lagon, 2 écorce, 3 gemme, 4 givre, 5 laque, 6 nuit), relief, rayure (force du motif), irise, miroir, brule (lueur entre les écailles), perce (lumière dans les voiles), oeil (1 couché, 2 croix), lueurOeil.
// air : f battements par seconde, ample, plane (part de planés), cabre (buste dressé sur place), bat (course du corps), onde (le corps ondule).
const couvee10={
 dragonnet:{c:[0x1f9d74,0x0e6a5c,0xf7e2a8,0x0b4c4a,0xe8937a,0x163c3a,0x6b4a34,0xf6e8c4,0xb8330f,0xff9a35,0xd8481c,0xff6a1c],iris:[0xe8620c,0xffd94a],fente:.42,pupille:.50,lustre:.42,robe:{genre:0,relief:1,rayure:.55,irise:.55,miroir:.34,brule:1,perce:1,motif:2},air:{},
  cri:q=>q==='petit'?tone(520,780,.13,'triangle',.05):q==='doux'?tone(430,560,.18,'triangle',.04):(foley(900,240,.30,.10),tone(240,330,.26,'triangle',.05))},
 givre:{c:[0xc6e0f3,0x7fb2da,0xf8fcff,0x5e93c4,0xc4abd6,0x34507a,0x5fa4e2,0xf4fcff,0x6fb0e6,0xf2faff,0x9fd0f0,0x9fe4ff],iris:[0x1f62cc,0xa6f2ff],fente:.30,pupille:.52,lustre:.16,robe:{genre:4,relief:1,rayure:.4,irise:.5,miroir:.30,brule:.25,perce:1.1,poudre:.5},air:{f:1.75,ample:.84,plane:.60,cabre:.50,bat:.060},gouts:{penche:1.4,roule:1.7,grand:.5,baille:1.3},lueur:.8,
  cri:q=>{tone(1180,q==='petit'?1500:1760,.10,'sine',.040);later(()=>tone(1560,2100,.24,'sine',.032),90)}},
 orage:{c:[0x35457a,0x1b2346,0xccd3ea,0xffd437,0x8f7fb8,0x161b33,0xf2a516,0xfff6b0,0x27315e,0x9db4f2,0x51659f,0xffdf45],iris:[0x1aa2f5,0xf4ff96],fente:.55,pupille:.44,lustre:.46,robe:{genre:0,relief:.95,rayure:.95,irise:.7,miroir:.42,brule:.55,perce:.9,poudre:.6,lueurOeil:.05,motif:1},air:{f:2.85,ample:.80,plane:.35,cabre:.66,bat:.030},gouts:{grand:1.9,charge:1.9,queue:1.3,baille:.5,etire:.7},lueur:1.1,
  cri:q=>{if(q==='petit'||q==='doux'){tone(880,1240,.09,'triangle',.035);return}foley(190,60,.55,.15);tone(96,58,.42,'triangle',.06);later(()=>foley(2600,900,.08,.05),170)}},
 foret:{c:[0x8d6538,0x5b3d22,0xe9d3a0,0x46301b,0xc98a62,0x33210f,0x573a20,0xd2ab72,0x3c641f,0xa9bf45,0xcb3a20,0xc8ff5a],iris:[0x38701a,0xcfe85c],fente:0,pupille:.54,lustre:.14,robe:{genre:2,relief:1.1,rayure:.35,irise:0,miroir:.12,brule:.2,perce:1.3,oeil:1},air:{f:2.35,ample:1.0,plane:.30,cabre:.62,bat:.060},gouts:{papillon:2,flaire:1.8,baille:1.4,grand:.5,tresor:.6},lueur:.7,
  cri:q=>{tone(392,523,.16,'triangle',.05);later(()=>tone(523,440,.20,'triangle',.042),150);if(!q)foley(1500,700,.14,.04)}},
 cristal:{c:[0x6b50b4,0x38277a,0xe6daff,0x9d80e6,0xd58ac0,0x1f1644,0x7d3fe0,0xf6e8ff,0x7436d6,0x58d2ec,0x6a50bd,0xc48fff],iris:[0xc83fd4,0xffd2ff],fente:0,pupille:.42,lustre:.80,robe:{genre:3,relief:1,rayure:.5,irise:1.25,miroir:.60,brule:.35,perce:1.4,poudre:.25,oeil:2},air:{f:1.95,ample:.80,plane:.42,cabre:.55,bat:.044},gouts:{toilette:1.7,ailes:1.7,grand:1.3,roule:.3,flaire:.6},lueur:1,
  cri:q=>{tone(1046,1046,.50,'sine',.034);later(()=>tone(1568,1568,.50,'sine',.028),60);if(!q)later(()=>tone(2093,2093,.62,'sine',.018),130)}},
 lanterne:{c:[0xc4282a,0x86121f,0xffe3a4,0x64101a,0xf0a07a,0x3a0d10,0xa8701a,0xffd766,0xd4341d,0xffca52,0xda2c1c,0xffa22a],iris:[0x8a4a08,0xffe27c],fente:0,pupille:.50,lustre:.62,robe:{genre:5,relief:1,rayure:.4,irise:.25,miroir:.50,brule:.35,perce:1.2},air:{f:3.3,ample:.66,plane:.22,cabre:.40,bat:.022,onde:1},gouts:{anneau:1.6,queue:1.4,grand:1.2,ecoute:.6},lueur:1.4,
  cri:q=>{tone(1318,1318,.34,'sine',.038);later(()=>tone(1760,1760,.42,'sine',.032),q?90:130);if(!q){foley(3200,1800,.10,.03);later(()=>tone(2637,2637,.3,'sine',.018),250)}}},
 ombre:{c:[0x2b2250,0x130f27,0x63549a,0x0d0a1c,0x6b4f93,0x0a0714,0x43347a,0xe6efff,0x120d29,0x6c50d8,0x4b3a8a,0x9adcff],iris:[0x2f9fe8,0xbdf2ff],fente:.85,pupille:.36,lustre:.40,robe:{genre:6,relief:.7,rayure:.3,irise:.8,miroir:.30,brule:.3,perce:.8,poudre:.62,lueurOeil:.12},air:{f:1.5,ample:.80,plane:.78,cabre:.46,bat:.052},gouts:{cache:2.2,ecoute:1.8,charge:1.5,roule:.5,grand:.7},lueur:.9,
  cri:q=>{tone(262,208,.46,'sine',.055);later(()=>tone(349,262,q?.35:.62,'sine',.036),190)}},
 corail:{c:[0x27b5b3,0x0f7c92,0xfff1de,0x0b6480,0xff9d8c,0x0d4450,0xd4523c,0xffdcb6,0xff7059,0xffd0b0,0xf2573e,0xff8f7a],iris:[0x0a68b4,0x7cf2e2],fente:0,pupille:.58,lustre:.62,robe:{genre:1,relief:.9,rayure:.8,irise:1.1,miroir:.46,brule:.2,perce:1.2,poudre:.45},air:{f:1.45,ample:.72,plane:.35,cabre:.34,bat:.046,onde:.75},gouts:{roule:1.8,penche:1.4,toilette:1.3,charge:.5},lueur:.7,
  cri:q=>{tone(320,650,.09,'sine',.060);later(()=>tone(420,830,.09,'sine',.050),100);if(!q)later(()=>tone(360,770,.10,'sine',.045),190)}}
}
const formeSimple10=beasts.dragonnet // sans carte graphique, ou tant que le fichier n'est pas lu
for(const k in couvee10){const {robe,air,gouts,cri,lueur,...p}=couvee10[k];pelages[k]={genre:2,...p};especes10[k]=couvee10[k];naturels9[k]??={...naturels9.dragonnet};if(!flyers.includes(k))flyers.push(k);beasts[k]=(M,on,S)=>formeSimple10(M,on,S,[p.c[0],p.c[2],p.c[8]])}
const estDragon10=k=>k in couvee10
Dragon.prototype.cri10=function(q){if(this.muet||!roam.active||this.calme||this.x===null||hypot(this.x-a.x,this.z-a.z)>=7)return;if(q==='ronron'){for(let i=0;i<9;i++)later(()=>this.m.parent&&foley(96+(i%2)*22,58,.17,.018),i*270);return}this.esp.cri?.(q)} // le ronron est le même pour tous : un grelot de braise, tout bas
//@@ braises.js
'use strict'
// Tout ce qui vole autour des dragons : anneaux de fumée, flammèches, neige, éclairs, feuilles, éclats, confettis, bulles, volutes d'ombre, papillon, pièce d'or.
// Une seule réserve de grains et un seul appel de dessin pour toutes les espèces. Le mouvement se calcule dans la matière ; sans dragon à l'image, rien n'est émis ni dessiné.
// Genres : 0 bouffée, 1 anneau, 2 étincelle ou goutte, 3 braise en ronde, 4 flammèche, 5 lueur, 6 lueur au sol, 7 flocon, 8 éclair, 9 feuille, 10 éclat, 11 confetti, 12 bulle, 13 étoile, 14 volute sombre, 15 papillon, 16 pièce, 17 trace au sol.
const braises={max:104,fixes:6,libre:0,maille:null,A:null,fin:-9,foyers:null,teintes:null,pose:0,a:[]}
const souffles10={} // par espèce : ce que font la bouche, la traîne, l'arrivée au sol
if(!R.software){
 const G=braises,champs={uTime:airs.uTime,uSoir:airs.uGlow,uFoyer:{value:Array.from({length:4},()=>new T.Vector4(0,-99,0,0))},uTeinteF:{value:Array.from({length:4},()=>new T.Vector3(1,.45,.13))}};G.foyers=champs.uFoyer.value;G.teintes=champs.uTeinteF.value
 const matiere=new T.ShaderMaterial({transparent:true,depthWrite:false,blending:T.CustomBlending,blendEquation:T.AddEquation,blendSrc:T.OneFactor,blendDst:T.OneMinusSrcAlphaFactor,side:T.DoubleSide,uniforms:champs,
  vertexShader:`attribute vec4 lieu,elan,genre,teinte;uniform float uTime,uSoir;uniform vec4 uFoyer[4];uniform vec3 uTeinteF[4];varying vec2 q;varying vec4 m,c;varying float force;
  void main(){
   float k=genre.x,t=genre.y,g=genre.z,vie=elan.w,age=k>4.5&&k<6.5||k>14.5&&k<16.5?0.:uTime-lieu.w;q=position.xy;m=vec4(k,0.,g,genre.w);c=teinte;force=1.;
   if(age<0.||age>=vie){gl_Position=vec4(2.,2.,2.,1.);return;}
   float u=age/vie,tour=g*6.2832;vec3 p=lieu.xyz,D=vec3(viewMatrix[0][0],viewMatrix[1][0],viewMatrix[2][0]),H=vec3(viewMatrix[0][1],viewMatrix[1][1],viewMatrix[2][1]),F=vec3(viewMatrix[0][2],viewMatrix[1][2],viewMatrix[2][2]);vec2 e=vec2(t);
   if(k<.5||k>13.5&&k<14.5){p+=elan.xyz*(1.-exp(-age*2.4))/2.4;p.y+=(k<.5?.13:.05)*age;p.x+=.02*sin(age*3.+g*20.);e*=.35+1.5*u;tour+=(g-.5)*1.6*age;force=smoothstep(0.,.12,u)*pow(1.-u,1.4);}
   else if(k<1.5){vec3 ax=normalize(elan.xyz);p+=elan.xyz*(1.-exp(-age*1.5))/1.5;p.y+=.05*age*age;vec3 o=normalize(cameraPosition-p);ax=normalize(mix(ax,dot(ax,o)<0.?-o:o,.38));D=normalize(cross(ax,vec3(0.,1.,.001)));H=cross(D,ax);e*=.34+1.25*sqrt(u);tour=age*.7;force=smoothstep(0.,.08,u)*pow(1.-u,1.25);}
   else if(k<2.5){float gr=genre.w>0.?genre.w:2.6;vec3 v=elan.xyz;v.y-=gr*age;p+=elan.xyz*age;p.y-=.5*gr*age*age;vec3 w=(viewMatrix*vec4(v,0.)).xyz;float L=length(w.xy);vec2 d=L>.01?w.xy/L:vec2(0.,1.);H=D*d.x+H*d.y;D=normalize(cross(H,F));e=vec2(t*.45,t*(1.+L*.9));tour=0.;force=1.-u*u;}
   else if(k<3.5){float a=genre.w+elan.y*age,r=elan.x*(1.-.35*u);p+=vec3(cos(a)*r,elan.z*u+.03*sin(age*5.+g*30.),sin(a)*r);e*=1.-.45*u;tour=0.;force=smoothstep(0.,.15,u)*(1.-u)*(.65+.35*sin(uTime*19.+g*50.));}
   else if(k<4.5){vec3 w=(viewMatrix*vec4(elan.xyz,0.)).xyz;float L=length(w.xy);vec2 d=L>.01?w.xy/L:vec2(0.,1.);p+=elan.xyz*age;p.y+=.25*age*age;vec3 h=D*d.x+H*d.y;D=D*d.y-H*d.x;H=h;e=vec2(t*.55,t*(1.+.5*L))*(.45+.75*sin(3.1416*min(1.,u+.18)));tour=0.;force=smoothstep(1.,.45,u);}
   else if(k<6.5){vec4 f=uFoyer[int(lieu.x)];c.rgb=uTeinteF[int(lieu.x)];p=f.xyz;force=f.w*(.86+.14*sin(uTime*9.+lieu.x*3.)*sin(uTime*5.7));tour=0.;if(f.w<.004){gl_Position=vec4(2.,2.,2.,1.);return;}if(k>5.5){D=vec3(1.,0.,0.);H=vec3(0.,0.,1.);}}
   else if(k<7.5){p+=elan.xyz*(1.-exp(-age*1.8))/1.8;p.y-=.16*age;p.xz+=vec2(sin(age*2.1+g*40.),cos(age*1.7+g*23.))*.05*min(1.,age);tour+=age*(g-.5)*3.;float f=.55+.45*cos(age*(2.+3.*g)+g*9.);D=normalize(D+F*(1.-f)*.8);force=smoothstep(0.,.1,u)*smoothstep(1.,.7,u);}
   else if(k<8.5){vec3 L=elan.xyz;H=L*.5;p+=H;vec3 o=normalize(cameraPosition-p);D=normalize(cross(L,o));e=vec2(t,1.);tour=0.;force=step(.25,fract(sin(floor(uTime*34.)*12.9+g*78.)*43.7))*(1.-u*.6);}
   else if(k<9.5){float ch=1.-exp(-age*1.6);p+=elan.xyz*ch/1.6;p.y-=.10*age+.12*age*age*.5;p.xz+=vec2(sin(age*3.+g*40.),cos(age*2.6+g*17.))*.07*min(1.,age);float a=age*(3.+4.*g)+g*6.,b=age*(2.2+2.*g);D=vec3(cos(a),sin(b)*.5,sin(a));H=normalize(cross(D,vec3(sin(b),.4,cos(b))));D=normalize(D);tour=0.;force=smoothstep(0.,.06,u)*smoothstep(1.,.75,u);}
   else if(k<10.5){p+=elan.xyz*age;p.y-=1.5*age*age;tour+=age*(6.+8.*g);e=vec2(t*.5*(.35+.65*abs(cos(age*(9.+5.*g)))),t);force=smoothstep(1.,.6,u);}
   else if(k<11.5){p+=elan.xyz*(1.-exp(-age*2.6))/2.6;p.y-=.20*age;p.x+=.03*sin(age*6.+g*50.);tour+=age*(g-.5)*9.;e=vec2(t*.62,t*(.18+.82*abs(cos(age*(7.+6.*g)))));force=smoothstep(1.,.75,u);}
   else if(k<12.5){p+=elan.xyz*(1.-exp(-age*1.7))/1.7;p.y+=.17*age;p.xz+=vec2(sin(age*4.+g*40.),cos(age*3.3+g*30.))*.025;tour=0.;float po=smoothstep(.95,1.,u);e*=min(1.,.25+age*3.)*(1.+.35*po);e.x*=1.+.05*sin(age*9.+g*20.);force=1.-po;}
   else if(k<13.5){p+=elan.xyz*(1.-exp(-age*2.))/2.;tour=.3*sin(g*30.);e*=.35+.65*sin(3.1416*u);force=sin(3.1416*u)*(.6+.4*sin(uTime*23.+g*60.));}
   else if(k<15.5){vec3 w=vec3(cos(elan.x),0.,-sin(elan.x));float b=genre.w>.5?.30+.70*abs(sin(uTime*2.2)):abs(cos(uTime*17.+g*9.));D=w*(.12+.88*b);H=normalize(vec3(-w.z,1.3-.9*b,w.x));p+=vec3(0.,1.,0.)*abs(position.x)*t*(1.-b)*.8;tour=0.;}
   else if(k<16.5){vec3 w=vec3(cos(elan.x),0.,-sin(elan.x));D=mix(w,vec3(1.,0.,0.),elan.y);H=mix(vec3(0.,1.,0.),vec3(0.,0.,1.),elan.y);m.y=elan.x;tour=0.;}
   else{D=vec3(1.,0.,0.);H=vec3(0.,0.,1.);e*=.30+.70*(1.-exp(-age*7.));force=smoothstep(1.,.55,u);}
   if(k<14.5||k>16.5)m.y=u;float s=sin(tour),n=cos(tour);vec2 z=vec2(n*position.x*e.x-s*position.y*e.y,s*position.x*e.x+n*position.y*e.y);p+=D*z.x+H*z.y;vec4 v=viewMatrix*vec4(p,1.);force*=smoothstep(.25,.8,-v.z);gl_Position=projectionMatrix*v;}`,
  fragmentShader:`uniform float uTime,uSoir;varying vec2 q;varying vec4 m,c;varying float force;
  float h2(vec2 p){p=fract(p*vec2(.1031,.1030));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x);}
  float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}
  void main(){
   float k=m.x,u=m.y,g=m.z,r=length(q),a=0.,plein=1.;vec3 o=vec3(1.),T=c.rgb,clair=mix(T,vec3(1.),.62);float froid=c.a;if(r>1.42||force<.004)discard;
   if(k<.5){float n=n2(q*2.3+g*40.)*.65+n2(q*5.1+g*17.)*.35;a=smoothstep(u*.55,u*.55+.5,(1.-r*r)*(.45+.9*n));o=mix(mix(vec3(.46,.42,.44),T*.75,froid),mix(vec3(.88,.84,.80),clair,froid),.5+.5*q.y)*(1.-.42*uSoir)+T*.5*(1.-froid)*(1.-u)*(1.-u);a*=force*.62;}
   else if(k<1.5){float an=atan(q.y,q.x),n=n2(vec2(an*1.6+g*20.,u*3.))-.5,x=abs(r-.74+n*.10),l=mix(.15,.24,u);a=smoothstep(l,l*.15,x)*(.72+.5*n);float relief=.5+.5*q.y/max(r,.1)*sign(r-.74);o=mix(mix(vec3(.50,.47,.52),T*.7,froid),mix(vec3(1.,.98,.95),clair,froid),relief)*(1.-.35*uSoir)+T*.65*pow(1.-u,3.);a=min(1.,a*1.45)*force;}
   else if(k<2.5){a=smoothstep(1.,.1,abs(q.x))*smoothstep(1.,0.,abs(q.y))*force;o=mix(T,clair,smoothstep(.6,0.,r))*1.5;plein=froid*.5;}
   else if(k<3.5){a=pow(max(0.,1.-r),2.)*force;float w=smoothstep(.34,.08,r);o=mix(T*.8,clair,w)*1.7;plein=.25*w;}
   else if(k<4.5){float y=q.y*.5+.5,n=n2(vec2(q.x*2.+g*9.,y*3.-uTime*6.))-.5,l=.80*sqrt(max(0.,sin(3.1416*min(1.,pow(y,.62)*.94+.05))))*(1.-.35*y),d=1.-abs(q.x+n*.35*y)/max(l,.01);a=smoothstep(0.,.45,d)*smoothstep(1.02,.7,y);o=mix(T*.85,mix(T,vec3(1.,.9,.5),.35),smoothstep(.05,.5,d));o=mix(o,mix(clair,vec3(1.,.97,.8),.6),smoothstep(.45,.95,d)*smoothstep(.95,.15,y))*1.02;a*=force*.92;plein=.62;}
   else if(k<6.5){a=pow(max(0.,1.-r),k>5.5?1.7:2.4)*force;o=T*(k>5.5?.62:.8);plein=0.;}
   else if(k<7.5){float an=atan(q.y,q.x),s=abs(mod(an+.5236,1.0472)-.5236),x=r*cos(s),y=r*sin(s);a=smoothstep(.075,.02,y)*step(x,.92);for(int i=1;i<4;i++){float d=float(i)*.24;vec2 z=vec2(x-d,y);z=vec2(z.x*.5+z.y*.866,-z.x*.866+z.y*.5);a=max(a,smoothstep(.055,.015,abs(z.y))*step(0.,z.x)*step(z.x,.30-.05*float(i)));}a=max(a,.55*smoothstep(.28,.0,r))*force;o=mix(T,vec3(1.),.7)*1.12;plein=.75;}
   else if(k<8.5){float y=q.y*3.6+g*30.,z=(n2(vec2(floor(y),g*9.))*(1.-fract(y))+n2(vec2(floor(y)+1.,g*9.))*fract(y)-.5)*1.25*smoothstep(1.,.75,abs(q.y)),d=abs(q.x-z);a=(smoothstep(.16,.02,d)+.35*smoothstep(.75,.05,d))*force;o=mix(T*1.4,vec3(1.),smoothstep(.14,.0,d));plein=.25*smoothstep(.12,.0,d);}
   else if(k<9.5){float y=q.y*.5+.5,l=.62*sqrt(max(0.,sin(3.1416*pow(y,.85))))*(1.-.10*cos(y*30.));a=step(abs(q.x),l)*force;o=mix(T*.65,T*1.25,smoothstep(.0,.9,y))*(gl_FrontFacing?1.:.72);o=mix(o,o*1.5,smoothstep(.07,.02,abs(q.x)));o*=1.-.45*uSoir;}
   else if(k<10.5){float d=abs(q.x)*.9+abs(q.y);a=step(d,.96)*force;o=mix(T*.7,clair,step(0.,q.x*.6+q.y))*(1.+.7*smoothstep(.25,.0,abs(d-.5)));plein=.8;}
   else if(k<11.5){a=step(max(abs(q.x),abs(q.y)),.95)*force;o=T*(.75+.4*u)*(1.-.35*uSoir);}
   else if(k<12.5){float bo=smoothstep(.70,.96,r)*smoothstep(1.,.965,r),ec=smoothstep(.22,.08,length(q-vec2(-.38,.42))),ec2=.5*smoothstep(.14,.04,length(q-vec2(.40,-.44)));vec3 ir=.5+.5*cos(6.283*(r*1.1+q.y*.35+vec3(.0,.33,.67)+g));a=(bo*.75+ec+ec2+.07*step(r,.98))*force;o=mix(mix(T,ir,.45),vec3(1.),max(ec,.35*bo));plein=.65;}
   else if(k<13.5){float d=min(abs(q.x)+abs(q.y)*.12,abs(q.y)+abs(q.x)*.12);a=(smoothstep(.10,.0,d)*smoothstep(1.,.1,r)+smoothstep(.30,.0,r))*force;o=mix(T*1.3,vec3(1.),smoothstep(.35,.0,r));plein=.15;}
   else if(k<14.5){float n=n2(q*2.1+g*40.+u)*.65+n2(q*4.7+g*17.)*.35;a=smoothstep(u*.5,u*.5+.5,(1.-r*r)*(.45+.9*n))*force*.86;o=mix(T*.10,T*.55,smoothstep(.45,.9,n)*(.4+.6*u));float s=step(.965,h2(floor(q*9.+g*50.)));o+=clair*s*1.2;}
   else if(k<15.5){vec2 z=vec2(abs(q.x),q.y);float a1=length((z-vec2(.50,.30))*vec2(1.05,1.35)),a2=length((z-vec2(.40,-.34))*vec2(1.35,1.45));float w=min(a1,a2);a=step(w,.56);float co=step(z.x,.055)*step(abs(q.y+.02),.52);o=mix(T,clair,smoothstep(.50,.12,w));o=mix(o,vec3(.10,.06,.10),smoothstep(.40,.52,w));o=mix(o,vec3(1.),step(length(z-vec2(.68,.46)),.07));o=mix(o,vec3(.12,.07,.06),co);a=max(a,co)*force;}
   else if(k<16.5){a=smoothstep(1.,.96,r);float w=smoothstep(.80,.84,r),e=.5+.5*q.y*.7-.3*q.x;o=mix(vec3(.93,.58,.12),vec3(1.,.86,.36),e)*(1.-.30*w*(1.-e));float an=atan(q.y,q.x),cr=step(r,.52)*step(abs(q.y+.10),.22+.14*abs(sin(an*2.5)));o=mix(o,vec3(.80,.44,.06),cr*.7);o+=vec3(1.,.95,.75)*pow(max(0.,sin(m.y*1.+q.x*2.)),14.)*.8;a*=c.a;o*=1.-.35*uSoir;}
   else{float an=atan(q.y,q.x);if(m.w<.5){float s=abs(mod(an+g*6.,1.0472)-.5236),f=n2(vec2(an*5.,r*7.+g*20.));a=smoothstep(1.,.35,r+.35*f)*(.35+.65*smoothstep(.20,.02,abs(fract(r*5.+s*2.)-.5)*r));o=mix(T,vec3(1.),.65);a*=force*.75;plein=.8;}else{float x=abs(r-.80);a=smoothstep(.12,.0,x)*force*.6+smoothstep(.09,.0,abs(r-.48))*force*.3;o=clair;plein=.5;}}
   if(a<.004)discard;gl_FragColor=vec4(linearToOutputTexel(vec4(o,1.)).rgb*a,a*plein);}`})
 function monter9(){
  const N=G.max+G.fixes,g=new T.InstancedBufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3));g.setIndex([0,1,2,0,2,3]);g.instanceCount=N
  G.A=['lieu','elan','genre','teinte'].map((nom,j)=>{const d=new Float32Array(N*4);for(let i=0;i<N;i++){if(!j){d[i*4]=i<4?i:0;d[i*4+3]=1e6}if(j===1)d[i*4+3]=i<4?1:i<6?0:1;if(j===2&&i<G.fixes){d[i*4]=i<2?5:i<4?6:i===4?15:16;d[i*4+1]=i<2?.21:i<4?.62:i===4?.050:.045}if(j===3)d.set(i===4?[1,.62,.10,1]:[1,.5,.12,1],i*4)}const b=new T.InstancedBufferAttribute(d,4);b.setUsage(T.DynamicDrawUsage);g.setAttribute(nom,b);return b})
  G.maille=new T.Mesh(g,matiere);G.maille.frustumCulled=false;G.maille.renderOrder=4;G.maille.visible=false;world.add(G.maille)
 }
 coulisse10.push(()=>{if(!G.maille)monter9();return G.maille})
 // Un grain : genre, lieu, élan, durée, taille, teinte [r, v, b, froid], réglage propre au genre.
 G.grain=(k,x,y,z,vx,vy,vz,vie,taille,c,w=0)=>{if(!G.maille)monter9();const i=(G.fixes+G.libre)*4,T0=airs.uTime.value;G.libre=(G.libre+1)%G.max;G.A[0].array.set([x,y,z,T0],i);G.A[1].array.set([vx,vy,vz,vie],i);G.A[2].array.set([k,taille,hasard9(),w],i);G.A[3].array.set(c||feuC,i);for(const b of G.A)b.needsUpdate=true;G.fin=max(G.fin,t+vie)}
 const teinte=(h,froid=0)=>{const c=new T.Color(h);return [c.r,c.g,c.b,froid]},feuC=teinte(0xff7a1c),bec=V(),bout=V(),dir=V(),nez9=V(),pt9=V(),os9=(B,nom,x,y,z,v)=>{const b=B.b[nom],r=B.F.os[B.F.id[nom]].rest;return v.set(x-r.x,y-r.y,z-r.z).applyMatrix4(b.matrixWorld)}
 const g=G.grain,H=hasard9,rond=(n,f)=>{for(let i=0;i<n;i++)f(i*tau/n+H(tau/n*.6),i)},parmi=L=>L[floor(H(L.length))]
 // Où sont la bouche et le bout de la queue : lus sur l'ossature, dans la forme de chaque espèce.
 function reperes(B){const y=B.F.h.yeux.c,q=B.F.os[B.F.id['queue'+B.nq]].rest,l=B.maillons.at(-1),n=B.F.h.v===2?B.F.os[B.F.id.langue].rest:null;B.m.updateMatrixWorld(true);n?os9(B,'tete',0,n.y+.006,n.z-.150,bec):os9(B,'tete',0,.505,-.43,bec);os9(B,'queue'+B.nq,0,q.y+l.y*(n?.82:1.7),q.z+l.z*(n?.82:1.7),bout);dir.set(0,-.08,-1).transformDirection(B.b.tete.matrixWorld)}
 // ---- Les espèces. s : le souffle ; suite : ce qui le prolonge ; eternue, rugit, haut, naseaux ; traine(B,d) : ce qui le suit ; sol : quand il se pose.
 const jet=(n,k,v,e,vie,taille,c,w=0,y=0)=>{for(let i=0;i<n;i++){const a=v*(.55+.45*H());g(k,bec.x+dir.x*.02,bec.y+dir.y*.02,bec.z+dir.z*.02,dir.x*a+H(-e,e),dir.y*a+y+H(-e,e),dir.z*a+H(-e,e),vie*(.7+.5*H()),taille*(.7+.6*H()),Array.isArray(c[0])?parmi(c):c,w)}}
 const flamme=(B,n,c,k=1)=>{for(let i=0;i<n;i++)g(4,bec.x+dir.x*.03*i,bec.y+dir.y*.03*i,bec.z+dir.z*.03*i,dir.x*(.75+.3*i)+H(-.1,.1),dir.y*.7+H(-.05,.15),dir.z*(.75+.3*i)+H(-.1,.1),.34+.05*i,(.062+.012*i)*B.s*k,c)}
 const anneau=(v,y,vie,taille,c)=>g(1,bec.x,bec.y+.01,bec.z,dir.x*v,dir.y*v+y,dir.z*v,vie,taille,c)
 const S0=souffles10
 const feu=teinte(0xff7a1c),fumee=teinte(0xff7a1c,0)
 S0.dragonnet={c:feu,souffle(B){anneau(.44,.07,2.3,.155*B.s,feu)},suite(B){anneau(.62,.09,1.8,.092*B.s,feu);jet(1,0,.3,.02,1.1,.05*B.s,feu,0,.1)},eternue(B){flamme(B,4,feu);jet(B.calme?4:11,2,1.6,.7,.55,.015*B.s,feu,0,.4);jet(1,0,.5,.02,1.3,.10*B.s,feu,0,.12)},rugit(B){flamme(B,2,feu,.7);jet(2,0,.4,.1,1,.06*B.s,feu)},haut(B){flamme(B,5,feu,1.2);jet(9,2,1.4,.6,.6,.014*B.s,feu,0,.9)},
  traine(B,d,o){if((B.ronde=(B.ronde??0)-d)<0){B.ronde=(o?1.5:B.joie>.4?.07:.21)+H(.10);g(3,B.x,B.y+(.10+H(.35))*B.s,B.z,(.34+H(.16))*B.s,(H()<.8?1:-1)*(1.7+H(1.5)),.42*B.s,1.7,(.024+H(.018))*B.s,feu,H(tau))}if((B.pique=(B.pique??0)-d)<0){B.pique=(o?.9:.30)+H(.3);g(2,bout.x,bout.y,bout.z,H(-.25,.25),.35+H(.5),H(-.25,.25),.55,.012*B.s,feu)}},
  sol(B,y,o){rond(o?6:18,h=>{const v=.55+H(.75);g(2,B.x+.15*sin(h)*B.s,y+.05,B.z+.15*cos(h)*B.s,sin(h)*v,.55+H(.85),cos(h)*v,.5+H(.35),(.014+H(.008))*B.s,feu)})}}
 const glace=teinte(0x8fd4ff,1),neige=teinte(0xdff3ff,1)
 S0.givre={c:glace,souffle(B){jet(4,0,.75,.10,1.5,.085*B.s,neige);jet(13,7,1.0,.32,1.9,.030*B.s,neige)},suite(B){anneau(.55,.06,2.0,.135*B.s,glace);jet(7,7,.8,.35,2.0,.036*B.s,neige)},eternue(B){jet(16,7,1.5,.6,1.7,.028*B.s,neige,0,.25);jet(3,0,.9,.2,1.2,.10*B.s,neige)},rugit(B){jet(6,7,.8,.4,1.4,.026*B.s,neige);jet(2,0,.5,.1,1,.07*B.s,neige)},haut(B){jet(18,7,1.0,.6,2.3,.032*B.s,neige,0,.9)},
  traine(B,d,o){if((B.ronde=(B.ronde??0)-d)<0){B.ronde=(o?1.4:B.vol>.4?.09:.26)+H(.12);g(7,B.x+H(-.34,.34)*B.s,B.y+(.35+H(.35))*B.s,B.z+H(-.34,.34)*B.s,H(-.1,.1),-.02,H(-.1,.1),2.1,(.014+H(.014))*B.s,neige)}},
  sol(B,y,o){g(17,B.x,y+.014,B.z,0,0,0,4.2,.46*B.s,glace,0);rond(o?5:11,h=>g(7,B.x+.12*sin(h)*B.s,y+.06,B.z+.12*cos(h)*B.s,sin(h)*.7,.5+H(.4),cos(h)*.7,1.5,.024*B.s,neige));rond(5,h=>g(0,B.x+.16*sin(h)*B.s,y+.05,B.z+.16*cos(h)*B.s,sin(h)*.5,.03,cos(h)*.5,1.0,.085*B.s,neige))}}
 const volt=teinte(0xffe14a),arcC=teinte(0x9fd0ff),nuee=teinte(0x5b6a8c,1),arc=(p,x,y,z,e,vie=.16,c=volt)=>g(8,p.x,p.y,p.z,x,y,z,vie,e,c)
 const foudre=(B,n,l,e)=>{for(let i=0;i<n;i++){const v=l*(.6+.5*H());arc(bec,dir.x*v+H(-e,e),dir.y*v+H(-e,e)*.7,dir.z*v+H(-e,e),.030*B.s,.14+H(.12),H()<.6?volt:arcC)}}
 S0.orage={c:volt,souffle(B){jet(2,0,.35,.08,1.4,.09*B.s,nuee);foudre(B,4,.55,.16)},suite(B){foudre(B,4,.80,.26);jet(7,2,1.5,.8,.4,.011*B.s,volt,3.5);later(()=>B.m.parent&&(reperes(B),foudre(B,3,.7,.3)),110)},eternue(B){foudre(B,6,.6,.35);jet(10,2,1.8,.9,.45,.012*B.s,volt,3.5,.3)},rugit(B){foudre(B,3,.35,.2);jet(2,0,.4,.1,1.1,.08*B.s,nuee)},haut(B){for(let i=0;i<6;i++)arc(bec,H(-.3,.3),.5+H(.3),H(-.3,.3),.032*B.s,.2);jet(8,2,1.2,.8,.5,.012*B.s,volt,3.5,.8)},
  traine(B,d,o){if((B.ronde=(B.ronde??0)-d)<0){B.ronde=(o?1.6:B.joie>.4||B.brule>.3?.09:B.vol>.4?.24:.55)+H(.35);if(H()<.55){const s=H()<.5?-1:1;os9(B,'tete',.14*s,.90,.02,pt9);os9(B,'tete',-.10*s,.80,-.06,nez9);arc(pt9,nez9.x-pt9.x,nez9.y-pt9.y+.03,nez9.z-pt9.z,.018*B.s,.12)}else{arc(bout,H(-.14,.14)*B.s,H(-.06,.18)*B.s,H(-.14,.14)*B.s,.018*B.s,.13)}g(2,bout.x,bout.y,bout.z,H(-.6,.6),.3+H(.6),H(-.6,.6),.35,.009*B.s,volt,3.5)}},
  sol(B,y,o){rond(o?4:8,h=>{pt9.set(B.x+.10*sin(h)*B.s,y+.03,B.z+.10*cos(h)*B.s);arc(pt9,sin(h)*.36*B.s,.02,cos(h)*.36*B.s,.026*B.s,.18+H(.12))});rond(5,h=>g(0,B.x+.16*sin(h)*B.s,y+.06,B.z+.16*cos(h)*B.s,sin(h)*.5,.05,cos(h)*.5,1.0,.10*B.s,nuee))}}
 const vertsF=[0x7fb83a,0xb9cf4a,0xe0a23a,0xd8662a,0x5d9a35].map(h=>teinte(h,1)),pollen=teinte(0xe8e27a,1),luciole=teinte(0xc8ff5a)
 S0.foret={c:luciole,souffle(B){jet(3,0,.55,.10,1.5,.080*B.s,pollen);jet(8,9,.95,.30,2.3,.042*B.s,vertsF)},suite(B){jet(8,9,.8,.40,2.5,.036*B.s,vertsF,0,.15);jet(5,3,.1,.1,1.6,.02*B.s,luciole)},eternue(B){jet(13,9,1.6,.6,2.0,.036*B.s,vertsF,0,.3);jet(3,0,.8,.2,1.2,.09*B.s,pollen)},rugit(B){jet(5,9,.8,.4,1.6,.034*B.s,vertsF);jet(2,0,.4,.1,1.1,.06*B.s,pollen)},haut(B){jet(15,9,1.0,.5,2.6,.040*B.s,vertsF,0,1.1)},
  traine(B,d,o){const soir=airs.uGlow.value;if((B.ronde=(B.ronde??0)-d)<0){B.ronde=(o?2.2:B.vol>.4?.28:1.15)+H(.6);g(9,B.x+H(-.26,.26)*B.s,B.y+(.45+H(.35))*B.s,B.z+H(-.26,.26)*B.s,H(-.2,.2),.02,H(-.2,.2),2.4,(.022+H(.014))*B.s,parmi(vertsF))}if((B.pique=(B.pique??0)-d)<0){B.pique=(o?1.6:.55-.25*soir)+H(.4);g(3,B.x,B.y+(.15+H(.5))*B.s,B.z,(.30+H(.25))*B.s,H(-1.1,1.1),.16*B.s,2.6,(.020+.014*soir)*B.s,luciole,H(tau))}},
  sol(B,y,o){rond(o?5:12,h=>g(9,B.x+.12*sin(h)*B.s,y+.06,B.z+.12*cos(h)*B.s,sin(h)*(.6+H(.5)),.7+H(.5),cos(h)*(.6+H(.5)),1.8,.036*B.s,parmi(vertsF)));rond(4,h=>g(0,B.x+.16*sin(h)*B.s,y+.05,B.z+.16*cos(h)*B.s,sin(h)*.4,.04,cos(h)*.4,.9,.075*B.s,pollen))}}
 const gemmes=[0xc58bff,0x8fd0ff,0xff9ad5,0xa6f7e6,0xf7f0ff].map(h=>teinte(h,1)),prisme=teinte(0xc79bff)
 S0.cristal={c:prisme,souffle(B){jet(10,10,1.2,.35,.9,.026*B.s,gemmes,0,.25);jet(8,13,.8,.30,1.1,.060*B.s,gemmes)},suite(B){anneau(.7,.05,1.4,.12*B.s,teinte(0xd9b8ff,1));jet(7,13,.9,.4,1.3,.075*B.s,gemmes)},eternue(B){jet(14,10,1.7,.7,.9,.024*B.s,gemmes,0,.5);jet(5,13,1,.4,.8,.07*B.s,gemmes)},rugit(B){jet(5,13,.7,.4,.9,.06*B.s,gemmes);jet(4,10,1,.4,.7,.02*B.s,gemmes)},haut(B){jet(12,13,1.0,.6,1.4,.070*B.s,gemmes,0,.9);jet(8,10,1.2,.5,1,.022*B.s,gemmes,0,1.2)},
  traine(B,d,o){if((B.ronde=(B.ronde??0)-d)<0){B.ronde=(o?1.2:B.vol>.4?.12:.30)+H(.2);g(13,B.x+H(-.30,.30)*B.s,B.y+(.15+H(.65))*B.s,B.z+H(-.30,.40)*B.s,0,.04,0,.75,(.030+H(.030))*B.s,parmi(gemmes))}},
  sol(B,y,o){rond(o?5:12,h=>g(10,B.x+.14*sin(h)*B.s,y+.04,B.z+.14*cos(h)*B.s,sin(h)*.55,1.1+H(.8),cos(h)*.55,.9,.026*B.s,parmi(gemmes)));rond(5,h=>g(13,B.x+.20*sin(h)*B.s,y+.08,B.z+.20*cos(h)*B.s,0,.1,0,.6,.07*B.s,parmi(gemmes)))}}
 const fetes=[0xd92b2b,0xffc83c,0xf6ead0,0x2f8f6a,0x2f6fd0,0xff7ab0].map(h=>teinte(h,1)),or9=teinte(0xffb52e)
 S0.lanterne={c:or9,souffle(B){flamme(B,2,or9,.8);jet(14,11,1.5,.5,1.7,.019*B.s,fetes,0,.3)},suite(B){const x=bec.x+dir.x*.55*B.s,y=bec.y+.32*B.s,z=bec.z+dir.z*.55*B.s,c=parmi(fetes);for(let i=0;i<16;i++){const a=i*tau/16,e=H(-.5,.5);g(2,x,y,z,cos(a)*.85,sin(a)*.85+.35,sin(a+e)*.5,.75,.014*B.s,c,1.6)}g(13,x,y,z,0,0,0,.5,.20*B.s,or9)},eternue(B){flamme(B,2,or9,.8);jet(16,11,1.9,.8,1.6,.018*B.s,fetes,0,.5)},rugit(B){flamme(B,2,or9,.8);jet(5,2,1.2,.5,.6,.012*B.s,or9)},haut(B){jet(20,11,1.4,.6,2.2,.020*B.s,fetes,0,1.6)},
  traine(B,d,o){if((B.ronde=(B.ronde??0)-d)<0){B.ronde=(o?1.4:B.vol>.4?.09:.28)+H(.12);g(3,bout.x-B.x>9?B.x:bout.x,bout.y-.10*B.s,bout.z,.05*B.s,H(-2,2),-.10*B.s,1.1,(.014+H(.012))*B.s,or9,H(tau))}},
  sol(B,y,o){rond(o?6:14,h=>g(11,B.x+.12*sin(h)*B.s,y+.06,B.z+.12*cos(h)*B.s,sin(h)*(.8+H(.6)),1.5+H(.9),cos(h)*(.8+H(.6)),1.4,.018*B.s,parmi(fetes)))}}
 const encre=teinte(0x7a5cff,1),astre=teinte(0x9fd8ff)
 S0.ombre={c:astre,souffle(B){jet(5,14,.70,.12,1.8,.095*B.s,encre);jet(9,13,.8,.28,1.4,.040*B.s,astre)},suite(B){anneau(.5,.05,2.2,.150*B.s,teinte(0x4a35b0,1));jet(4,14,.5,.15,1.7,.08*B.s,encre)},eternue(B){jet(6,14,1.1,.3,1.5,.09*B.s,encre);jet(10,13,1.4,.6,1.0,.045*B.s,astre)},rugit(B){jet(4,14,.6,.2,1.3,.08*B.s,encre)},haut(B){jet(5,14,.7,.3,2,.11*B.s,encre,0,.6);jet(12,13,1,.5,1.6,.05*B.s,astre,0,.9)},
  traine(B,d,o){if((B.ronde=(B.ronde??0)-d)<0){B.ronde=(o?1.4:B.vol>.4?.10:.34)+H(.1);g(14,bout.x,bout.y,bout.z,H(-.08,.08),.02,H(-.08,.08),1.3,(.040+H(.025))*B.s,encre);if(H()<.5)g(14,B.x+H(-.15,.15)*B.s,B.y+.06*B.s,B.z+H(-.15,.15)*B.s,H(-.1,.1),.02,H(-.1,.1),1.4,.06*B.s,encre)}if((B.pique=(B.pique??0)-d)<0){B.pique=(o?1.6:.5)+H(.4);g(13,B.x+H(-.35,.35)*B.s,B.y+(.2+H(.6))*B.s,B.z+H(-.35,.35)*B.s,0,.05,0,.9,.026*B.s,astre)}},
  sol(B,y,o){rond(o?5:12,h=>g(14,B.x+.14*sin(h)*B.s,y+.05,B.z+.14*cos(h)*B.s,sin(h)*.75,.05,cos(h)*.75,1.2,.085*B.s,encre))}}
 const eau=teinte(0x8fe8f2,1),goutte=teinte(0xa8f0ff,1)
 S0.corail={c:teinte(0xff8f7a),souffle(B){jet(11,12,.75,.22,2.0,.034*B.s,eau,0,.05)},suite(B){g(12,bec.x,bec.y,bec.z,dir.x*.42,.10,dir.z*.42,2.9,.115*B.s,eau);jet(6,12,.6,.3,1.8,.022*B.s,eau)},eternue(B){jet(16,2,1.9,.6,.6,.017*B.s,goutte,5.5,.8);jet(7,12,1,.5,1.6,.026*B.s,eau)},rugit(B){jet(6,12,.7,.4,1.4,.026*B.s,eau)},haut(B){jet(14,2,.9,.4,.9,.018*B.s,goutte,4.5,2.4);jet(10,12,.8,.5,2.2,.032*B.s,eau,0,.6)},
  traine(B,d,o){if((B.ronde=(B.ronde??0)-d)<0){B.ronde=(o?1.6:B.vol>.4?.15:.55)+H(.3);g(12,B.x+H(-.28,.28)*B.s,B.y+(.12+H(.4))*B.s,B.z+H(-.28,.28)*B.s,H(-.06,.06),.02,H(-.06,.06),2.0,(.010+H(.018))*B.s,eau)}},
  sol(B,y,o){g(17,B.x,y+.014,B.z,0,0,0,1.0,.55*B.s,eau,1);rond(o?6:14,h=>g(2,B.x+.14*sin(h)*B.s,y+.04,B.z+.14*cos(h)*B.s,sin(h)*(.5+H(.4)),1.3+H(.8),cos(h)*(.5+H(.4)),.6,.016*B.s,goutte,5.5))}}
 const de=B=>S0[B.kind]||S0.dragonnet
 Dragon.prototype.souffle10=function(q){if(this.muet)return;if(q==='naseaux'){naseaux(this);return}reperes(this);(de(this)[q]||de(this).souffle)(this)}
 Dragon.prototype.nez10=function(v){this.m.updateMatrixWorld(true);const n=this.F.h.v===2?this.F.os[this.F.id.langue].rest:null;return n?os9(this,'tete',0,n.y+.092,n.z-.118,v):os9(this,'tete',0,.585,-.39,v)}
 function naseaux(B){reperes(B);const c=de(B).c,n=B.F.h.v===2?B.F.os[B.F.id.langue].rest:null;for(const f of [-1,1]){n?os9(B,'tete',f*.044,n.y+.064,n.z-.150,nez9):os9(B,'tete',f*.046,.552,-.425,nez9);const k=B.kind==='ombre'?14:B.kind==='corail'?12:0;g(k,nez9.x,nez9.y,nez9.z,dir.x*.22+.05*f*cos(B.h),.05,dir.z*.22-.05*f*sin(B.h),1.25,(k===12?.014:.052)*B.s,k===12?eau:B.kind==='dragonnet'?feu:[c[0],c[1],c[2],1])}}
 // Le papillon et la pièce ont leur place à eux.
 const fixe=(i,P,a,b,w,al=1)=>{if(!G.maille)monter9();G.A[0].array.set([P.x,P.y,P.z,0],i*4);G.A[1].array.set([a,b,0,P.k>.01?9:0],i*4);G.A[2].array[i*4+3]=w;G.A[3].array[i*4+3]=al;if(i===4)G.A[2].array[i*4+1]=.056*P.k;for(const q of G.A)q.needsUpdate=true;G.fin=max(G.fin,t+.05)}
 Dragon.prototype.papillon10=function(P){if(!this.muet&&(G.a[4]=this))fixe(4,P,this.h+sin(this.horloge*1.7)*(P.pose>.5?.1:1.2),0,P.pose>.5?1:0)}
 Dragon.prototype.piece10=function(O){if(!this.muet){G.a[5]=this;pt9.set(O.x,O.y+(O.tour>.5?.014:.046)*this.s,O.z);pt9.k=O.k;fixe(5,pt9,O.a,O.tour>.5?1:0,0,O.k)}}
 Dragon.prototype.touche=function(){if(!this.muet){const y=this.support();de(this).sol(this,y,this.calme)}}
 function vivreFeu(B,d){
  const E=de(B),calme=B.calme;reperes(B);B.fume=(B.fume??H(2))-d;if(B.fume<0){B.fume=(calme?4.2:B.dodo>.4?2.9:2.3)+H(1.6);naseaux(B)} // un souffle sur deux : deux petites bouffées aux naseaux
  E.traine(B,d,calme);for(const [i,k] of [[4,'pap10'],[5,'or10']]){const D=G.a[i];if(D&&(!D[k]||!D.m.parent)){fixe(i,{x:0,y:-9,z:0,k:0},0,0,0,0);G.a[i]=null}} // plus personne ne joue : on range le papillon, la pièce
  // Lueurs qui le suivent : la queue, et le sol sous lui quand le soir tombe.
  if(G.pose<2){const i=G.pose++,soir=airs.uGlow.value,c=E.c,sol=B.support(),f=B.esp.lueur??1;G.teintes[i].set(c[0],c[1],c[2]);G.teintes[2+i].set(c[0],c[1],c[2]);if(B.kind==='lanterne')bout.y-=.09*B.s;G.foyers[i].set(bout.x,bout.y,bout.z,(.30+.55*soir)*(.75+.5*B.chaud)*f);G.foyers[2+i].set(B.x,sol+.022,B.z,soir*(.55+.35*B.chaud)*max(0,1-(B.y-sol)*.6)*f)}
  G.fin=max(G.fin,t+.05)
 }
 Dragon.prototype.apres=function(d){if(!this.muet){if(!G.maille)monter9();vivreFeu(this,d)}}
 // Avant les bêtes : on remet les lueurs à zéro. Après : la réserve ne se dessine que s'il en reste un grain.
 const animerAvant=animerBetes;animerBetes=function(){for(let i=0;i<4;i++)G.foyers[i].w=0;G.pose=0;animerAvant();if(G.maille)G.maille.visible=t<G.fin}
}
//@@ envol.js
'use strict'
// Suivre son chevalier, à la façon d'un dragon : à pied quand il flâne, en l'air quand il court. Accroupi, il saute ; il vire penché, se repose en plané,
// freine, sort les pattes et se pose. De temps en temps, il fait un tour pour le plaisir. compagnons.js lui donne la main (palStep), chenil.js aussi pour la fête.
const allures10={haut:1.30,pied:3.3,vite:13,elan:.20,saut:2.5}
// Où se tenir : derrière l'épaule du chevalier, un peu de côté.
function placeAupres10(q,p,ecart){const side=(q.cote10??=p===a?-1:1),back=p.h+PI+side*.62,r=ecart+(p.ride?.7:0);return [p.x-sin(back)*r,p.z-cos(back)*r]}
// Une place hors des murs. Sur le sable de l'arène, d'où l'on part en ville, rien à éviter : c'est la règle des rues qui l'enverrait au loin.
function place10(x,z,r){const p=toTown(x,z);if(!roam.active||!(horsLice9(p)||p.z>18&&abs(p.x)<1.7))return {x,z};const o=settle(p,r),w=toWorld(o.x,o.z);return {x:w.x,z:w.z}}
// Le câlin se fait contre sa jambe droite, un peu en avant : la cape pend derrière lui, le fourreau à sa gauche. Si la place est prise, ce sera pour une autre fois.
function flanc10(p){const h=p.h+PI+2,x=p.x-sin(h)*.72,z=p.z-cos(h)*.72,o=place10(x,z,.2);return hypot(o.x-x,o.z-z)>.05?null:[x,z]}
function libre10(x,z,p){ // une place où se poser : hors des murs, pas dans les jambes
 const P=place10(x,z,.26),dx=P.x-p.x,dz=P.z-p.z,L=hypot(dx,dz);if(L<.8){const k=L>.01?.8/L:0;P.x=p.x+(k?dx*k:.8);P.z=p.z+(k?dz*k:0)}return P
}
// L'épaule de son chevalier : quand on s'attarde, il s'y pose tout petit et s'y endort en boule.
const epaule10=V();function surEpaule10(p,v){const m=p.hands?.[0];if(!m)return null;m.shoulder.getWorldPosition(v);const s=sin(p.h),c=cos(p.h);v.x-=c*.035;v.z+=s*.035;v.y+=.165;return v}
function suivre10(q,p,d){
 if(d<=0)return;const B=q.bete,W=B.veut,A=q.air10??={mode:'sol',vx:0,vy:0,vz:0,t:0,cours:0,vp:0,calme:0,envie:14+hasard9(16),ronde:0},P=allures10,dans=!!roomNow
 // Le pas du chevalier, lissé
 const px=(p.x-(A.px??p.x))/d,pz=(p.z-(A.pz??p.z))/d,saut=hypot(px,pz)>40;A.px=p.x;A.pz=p.z;A.vpx=saut?0:vers9(A.vpx||0,px,9,d);A.vpz=saut?0:vers9(A.vpz||0,pz,9,d);A.vp=hypot(A.vpx,A.vpz);A.calme=A.vp<.25?A.calme+d:0;A.t+=d
 if(A.calin&&(A.mode!=='sol'||A.vp>.9||p.ride||A.t>9&&!B.geste))A.calin=0;const flanc=A.calin&&flanc10(p);if(A.calin&&!flanc)A.calin=0;let [gx,gz]=flanc||placeAupres10(q,p,1.28);let dx=gx-q.x,dz=gz-q.z,L=hypot(dx,dz);if(L>9||saut&&L>4){q.x=gx;q.z=gz;q.y=level(gx,gz)+(A.mode==='sol'?0:P.haut);dx=dz=L=0;B.x=null}
 const sol0=level(q.x,q.z);q.joy=max(0,q.joy-d);A.taille=vers9(A.taille??1,A.vers==='epaule'||A.mode==='epaule'?.56:1,A.mode==='epaule'?9:2.6,d);const occupe=p.ride||p!==a||sheet||p.k||(typeof pastime==='object'&&pastime);if(p===a&&t-greeted<.1)q.joy=2.4
 if(A.mode==='sol'&&q.y-sol0>.45&&!sheet){A.mode='vol';A.t=1;A.vx=A.vpx;A.vz=A.vpz;A.vy=0} // rendu en l'air (retour du duel, tabouret) : il finit son vol et se pose, il ne tombe pas
 const change=m=>{A.mode=m;A.t=0}
 if(A.mode==='sol'){
  // À pied : il trottine, et prend l'air si le chevalier file ou s'il est trop loin.
  A.cours=A.vp>3.5||L>2.7||p.ride?A.cours+d:max(0,A.cours-d*2);const go=A.calin?L>.05&&B.geste!=='calin':L>(q.still>1.2?1.05:.34),v=go?min(P.pied,L*2.7+A.vp*.35+(A.calin?.22:0)):0;q.pace=mix(q.pace||0,v,min(1,d*7))
  if(go){q.x+=dx/L*min(L,q.pace*d);q.z+=dz/L*min(L,q.pace*d);q.h+=angleDiff(atan2(-dx,-dz),q.h)*min(1,d*8);q.still=0}else if(A.calin){ // tout contre sa jambe : il se frotte, puis reprend sa place
   q.still+=d;const f=p.h+.60;q.h+=angleDiff(f,q.h)*min(1,d*6);if(A.calin===1&&abs(angleDiff(f,q.h))<.35){A.calin=2;B.dire('calin',-1)}else if(A.calin===2&&B.geste!=='calin'){A.calin=0;q.still=1.3}}
  else{q.still+=d;if(!B.tourne10)q.h+=angleDiff(q.still>.8?angle(q,p)+(B.boude10?PI*.8:0):q.h,q.h)*min(1,d*3)}
  q.y=mix(q.y,sol0,min(1,d*16));A.envie-=q.still>5&&!B.dodo&&!dans&&p===a?d:0
  if(p===a&&!occupe&&!dans&&!A.calin&&A.calme>4.5&&q.still>3.5&&!B.geste&&!B.dodo&&(A.tendre=(A.tendre??3+hasard9(8))-d)<0){if(flanc10(p)){A.tendre=46+hasard9(50);A.calin=1;A.t=0}else A.tendre=5}
  if(A.calme>12&&q.still>8&&!A.calin&&!occupe&&!B.geste&&(A.sieste=(A.sieste??5)-d)<0){A.sieste=26+hasard9(30);A.vers='epaule';A.cours=0;change('elan')}
  else if(A.cours>.22||A.envie<0&&!B.geste){A.ronde=A.envie<0?4.6+hasard9(2.6):0;A.envie=22+hasard9(26);A.cours=0;A.tour=hasard9()<.5?-1:1;change('elan')}
 if(p===a&&!B.geste&&q.still>.8&&!B.dodo){ // il partage ce que fait son chevalier
   const jeu=typeof pastime==='object'&&pastime?pastime.kind:'';if(jeu==='banc')q.still+=d*4;if(jeu==='repas'){if((A.faim=(A.faim??.7)-d)<0){A.faim=4+hasard9(3);B.dire('reclame')}}else A.faim=.7
   if(jeu==='peche'&&(A.guet=(A.guet??4)-d)<0){A.guet=9+hasard9(8);B.dire(hasard9()<.5?'penche':'reclame')}if(typeof speech==='object'&&speech){if(!A.ecoute){A.ecoute=1;B.dire('penche')}}else A.ecoute=0
   if(q.still>20&&A.calme>20&&(A.moue=(A.moue??hasard9(18))-d)<0){A.moue=70+hasard9(60);B.dire('boude')}}
 }else if(A.mode==='elan'){ // il se ramasse avant de sauter
  B.ramasse=1;q.still=0;q.y=mix(q.y,sol0,min(1,d*16));if(A.t>P.elan){A.vy=P.saut;A.vx=A.vpx*.4;A.vz=A.vpz*.4;change('vol')}
 }else if(A.mode==='epaule'){
  A.cours=A.vp>2.7||occupe||p.look?.compagnon!==q.kind?A.cours+d:max(0,A.cours-d);const v=surEpaule10(p,epaule10);if(!v||A.cours>.25||A.t>A.reste){A.vers='';A.vx=A.vpx;A.vz=A.vpz;A.vy=1.5;q.still=0;change('vol')}else{q.x=v.x;q.y=v.y;q.z=v.z;q.still+=d;q.h+=angleDiff(p.h+.35,q.h)*min(1,d*5);q.pace=0}
 }else{
  let hy=P.haut+(p.ride?.45:0)+.10*sin(t*1.7)+.05*sin(t*3.1),but=level(p.x,p.z),k=2.5,vmax=P.vite;if(dans)hy=min(hy,1.05)
  if(A.mode==='pose'){[gx,gz]=[A.lieu.x,A.lieu.z];but=level(gx,gz);const e=hypot(gx-q.x,gz-q.z);hy=clamp((e-.12)*.75,0,.9);k=2.1;vmax=2.4;if(A.vp>1.2&&A.t>.3){A.ronde=0;change('vol')}}
  else if(A.vers==='epaule'){const v=occupe||A.vp>1.6?null:surEpaule10(p,epaule10);if(!v)A.vers='';else{gx=v.x;gz=v.z;const e=hypot(gx-q.x,gz-q.z);hy=v.y-but+min(.34,e*.8);k=3.1;vmax=3;if(e<.10&&abs(q.y-v.y)<.12){A.reste=24+hasard9(26);A.cours=0;q.still=0;B.cv.haut-=.8;change('epaule')}}}
  else if(A.ronde>0){A.ronde-=d;const u=atan2(q.x-p.x,q.z-p.z)+A.tour*.85,r=1.75;gx=p.x+sin(u)*r;gz=p.z+cos(u)*r;hy=1.05+.42*sin(A.t*1.5);k=2.9;vmax=3.4;if(A.vp>1.5)A.ronde=0}
  else if(A.calme>.9&&L<1.15&&A.t>1&&!p.ride){A.lieu=libre10(q.x+dx*.9,q.z+dz*.9,p);change('pose')}
  dx=gx-q.x;dz=gz-q.z;let ux=dx*k+(A.mode==='pose'?0:A.vpx*.86),uz=dz*k+(A.mode==='pose'?0:A.vpz*.86);const u=hypot(ux,uz);if(u>vmax){ux*=vmax/u;uz*=vmax/u}
  const g=1-Math.exp(-d*(A.mode==='pose'?5.5:3.8));A.vx+=(ux-A.vx)*g;A.vz+=(uz-A.vz)*g;q.x+=A.vx*d;q.z+=A.vz*d
  const sol=level(q.x,q.z),e=max(sol,but)+hy-q.y,vy=A.mode==='pose'?clamp(e*2.6,-1.25,.6)-(hy<.02?.16:0):clamp(e*2.4,-1.6,2.2);A.vy=vers9(A.vy,vy,A.t<.25?1.5:7,d);q.y+=A.vy*d;if(q.y<sol){q.y=sol;A.vy=max(0,A.vy)}
  const v=hypot(A.vx,A.vz),vers=v>.7?atan2(-A.vx,-A.vz):A.mode==='pose'?angle(q,p):p.h;q.h+=angleDiff(vers,q.h)*min(1,d*mix(3.2,6.5,clamp(v/3)));q.still=0;q.pace=v
  if(A.mode==='pose'&&q.y-sol<.012){A.cours=0;A.vx=A.vy=A.vz=0;q.pace=0;change('sol')}
 }
 const bas=q.y-level(q.x,q.z)<.7;if(bas&&A.mode!=='elan'&&A.mode!=='epaule'){ecarter(q,p,p.ride?.95:A.calin?.50:.66);if(p!==a)ecarter(q,a,.55)}
 if(roam.active&&A.mode!=='epaule'&&A.vers!=='epaule'){const p0=toTown(q.x,q.z);if(horsLice9(p0)||p0.z>18&&abs(p0.x)<1.7){const o=settle(p0,.2),w=toWorld(o.x,o.z);q.x=w.x;q.z=w.z}else bound(q,radius)}
 W.vol=A.mode==='vol'||A.mode==='pose'?1:0;const perche=A.mode==='epaule';W.assis=!W.vol&&(perche?q.still<2.2:A.mode==='sol'&&!A.calin&&q.still>1.7&&q.still<16)?1:0;W.couche=!W.vol&&!A.calin&&(perche?q.still>=2.2:q.still>=16)?1:0;W.dodo=perche?q.still>4.5?1:0:q.still>38?1:0;W.joie=q.joy>.2?1:0;B.vise=regarde9(q,p);B.appui=perche?q.y:null
 const y=feter(q,d,sol0);q.g.position.set(q.x,q.y+y,q.z);q.g.rotation.set(0,q.h+(q.tour9||0),0);q.g.scale.setScalar(1.15*A.taille)
}
//@@ aire.js
'use strict'
// L'aire des dragons : à la Ménagerie, chaque espèce arrive en vol, montre son souffle, se laisse admirer sur son tabouret qui tourne ; à l'achat, un œuf éclot.
// Ailleurs : les parures, les réactions à ce que fait le chevalier, la sieste sur son épaule. Aucun avantage en combat, rien d'aléatoire dans ce que l'on achète.
const famille10=all=>{const D=sheet.famille==='dragon';return Object.fromEntries(Object.entries(all).filter(([k])=>estDragon10(k)===D||!D&&k===purse.worn.compagnon).sort((p,q)=>D?p[1].price-q[1].price:0))}
const etalage10=()=>sheet&&(sheet.tab==='compagnon'||sheet.tab==='parure'||cuve12.bete()) // la bête est en vitrine : achat ou parures ou collier à teindre
Object.defineProperty(wares,'dragon',{value:{label:'Dragons',items:{}},enumerable:false})
{
 // L'onglet « Dragons » montre les mêmes articles que « Compagnon », triés à part : une seule bourse, un seul code de chevalier.
 const normer=()=>{if(sheet?.tab==='dragon'){sheet.tab='compagnon';sheet.famille='dragon';if(!estDragon10(trying||purse.worn.compagnon)&&!sheet.pris){sheet.pris=1;essayer10('dragonnet')}}}
 const viser=aim;aim=function(){normer();viser();if(sheet?.tab==='parure'){sheet.zoom=(innerWidth<=680&&innerHeight>innerWidth*.8)?3.5:3.4;sheet.turn+=.10;if(!estDragon10(a.look?.compagnon))essayer10(purse.owned.compagnon.find(estDragon10)||'dragonnet')}}
 const rendre=renderSheet;renderSheet=function(){
  normer();const C=wares.compagnon,tout=C.items,deux=sheet?.tab==='compagnon'&&sheet.shop.tabs.includes('dragon');if(deux)C.items=famille10(tout);try{rendre()}finally{C.items=tout}if(!sheet)return;const T9=$('#sheetTabs'),shop=sheet.shop;if(!T9?.children||!shop.tabs.includes('dragon'))return
  shop.tabs.forEach((k,i)=>{const b=T9.children[i];if(!b||k!=='compagnon'&&k!=='dragon')return;const on=sheet.tab==='compagnon'&&(k==='dragon')===(sheet.famille==='dragon');b.className=on?'on':'';b.setAttribute?.('aria-pressed',String(on));b.onclick=()=>{sheet.tab=k;sheet.famille=k==='dragon'?'dragon':'';sheet.pris=0;trying=null;redress();aim();renderSheet()}})
  if(sheet.famille==='dragon'&&sheet.tab==='compagnon')tirelire10()
  if(sheet.tab==='parure'&&!estDragon10(purse.worn.compagnon))$('#sheetNote').textContent='Une parure pour dragon. Choisis d’abord le tien à l’onglet Dragons.'
 }
}
shops.find(s=>s.id==='menagerie').tabs=['compagnon','dragon','parure','monture']
{const ouvrir=openSheet;openSheet=function(shop){if(shop.id==='armoire'&&!shop.tabs.includes('parure')&&estDragon10(purse.worn.compagnon))shop.tabs.splice(shop.tabs.indexOf('compagnon')+1,0,'parure');ouvrir(shop)}} // à la maison, la garde-robe montre aussi ses parures
function essayer10(k){trying=k;dress(a,{...myLook(),compagnon:k})}
// Une jauge sous l'article choisi : ce que l'on a déjà mis de côté.
function tirelire10(){
 const k=trying||purse.worn.compagnon,w=wares.compagnon.items[k],n=$('#sheetNote');if(!w||purse.owned.compagnon.includes(k)||typeof document.createElement!=='function'||!n?.append)return
 const j=document.createElement('i');j.className='jauge10';const q=Math.round(clamp(purse.coins/w.price)*100);j.style.cssText='display:block;height:10px;margin-top:8px;border-radius:6px;border:1px solid #140b06;box-shadow:inset 0 1px 3px #000a;background:linear-gradient(90deg,#e0a63a,#ffe08a '+q+'%,#2a1a10 '+q+'%)';j.setAttribute('role','img');j.setAttribute('aria-label',min(purse.coins,w.price)+' pièces sur '+w.price);n.append(j)
}
// ---- L'œuf --------------------------------------------------------------------------------------
let oeuf10=null
function oeufDe10(k){
 if(!oeuf10){
  // deux moitiés au bord dentelé, qui s'emboîtent, et une lueur dedans
  const n=26,moitie=haut=>{const P=[],C=[],I=[],N=haut?7:8;for(let j=0;j<=N;j++)for(let i=0;i<=n;i++){const z=(i%2?.055:-.055)*(j===0?1:0),v=haut?mix(.58+z,1,j/N):mix(.58+z,0,j/N),y=v*.46,r=.165*sin(PI*clamp(v,0,1)**.86)**.62*(1-.10*v),h=i/n*tau;P.push(sin(h)*r,y,cos(h)*r);const t1=.5+.5*sin(h*5+v*19)*sin(h*3-v*13);C.push(t1,v,0)}for(let j=0;j<N;j++)for(let i=0;i<n;i++){const o=j*(n+1)+i;haut?I.push(o,o+1,o+n+1,o+1,o+n+2,o+n+1):I.push(o,o+n+1,o+1,o+1,o+n+1,o+n+2)}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('color',new T.Float32BufferAttribute(C,3));g.setIndex(I);g.computeVertexNormals();return g}
  const u={cA:{value:new T.Color()},cB:{value:new T.Color()},cL:{value:new T.Color()},fente:{value:0},uTime:airs.uTime},m=new T.MeshPhongMaterial({specular:0x99907c,shininess:46,side:T.DoubleSide,vertexColors:true});if(mirrorSky)m.envMap=mirrorSky;m.reflectivity=.10
  m.onBeforeCompile=s=>{Object.assign(s.uniforms,u);s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vO;').replace('#include <begin_vertex>','#include <begin_vertex>\nvO=position;');s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nuniform vec3 cA,cB,cL;uniform float fente,uTime;varying vec3 vO;float h1(vec3 p){p=fract(p*vec3(.1031,.1030,.0973));p+=dot(p,p.yxz+33.33);return fract((p.x+p.y)*p.z);}float n1(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(h1(i),h1(i+vec3(1,0,0)),f.x),mix(h1(i+vec3(0,1,0)),h1(i+vec3(1,1,0)),f.x),f.y),mix(mix(h1(i+vec3(0,0,1)),h1(i+vec3(1,0,1)),f.x),mix(h1(i+vec3(0,1,1)),h1(i+vec3(1,1,1)),f.x),f.y),f.z);}')
   .replace('#include <color_fragment>','float t9=smoothstep(.50,.62,n1(vO*21.)*.72+n1(vO*60.)*.28);diffuseColor.rgb=mix(mix(cA,vec3(1.),.28*smoothstep(.0,.46,vO.y)),cB,t9*.85)*(.9+.16*n1(vO*140.));if(!gl_FrontFacing)diffuseColor.rgb=vec3(.96,.90,.78);')
   .replace('#include <emissivemap_fragment>','float f9=abs(n1(vO*11.+3.)-.5)+.10*n1(vO*46.);float c9=smoothstep(.055*fente,.0,f9)*step(.01,fente);totalEmissiveRadiance+=cL*c9*(1.3+.5*sin(uTime*17.));diffuseColor.rgb*=1.-c9*.7;')}
  const g=group(world),h=new T.Mesh(moitie(true),m),b=new T.Mesh(moitie(false),m);h.castShadow=b.castShadow=true;g.add(h,b);g.visible=false;oeuf10={g,h,b,u}
 }
 const c=pelages[k].c,u=oeuf10.u;u.cA.value.setHex(c[0]);u.cB.value.setHex(c[3]===c[0]?c[1]:c[8]);u.cL.value.setHex(c[11]);return oeuf10
}
coulisse10.push(()=>oeufDe10('dragonnet').h)
// ---- Sur le tabouret ------------------------------------------------------------------------------
const salut10={dragonnet:'grand',givre:'penche',orage:'grand',foret:'penche',cristal:'ailes',lanterne:'fete',ombre:'cache',corail:'penche'}
function vitrine10(q,d){
 const B=q.bete,yw=sheet.yaw,cx=sin(yw),cz=cos(yw),rx=cz,rz=-cx,S=tabouret9(),px=a.x+cx*1.34+rx*.34,pz=a.z+cz*1.34+rz*.34,py=a.floor+.442,w=B.veut,face=yw+PI-.10,O=oeuf10;S.visible=true;S.position.set(px,a.floor,pz)
 if(!q.scene){q.scene=1;q.t10=0;q.phase10=0;q.achat=0;q.joy=0;q.tour9=0;q.x=px-rx*1.5-cx*.3;q.z=pz-rz*1.5-cz*.3;q.y=py+1.15;B.x=null;B.geste='';B.memoire=[];B.boude10=B.tourne10=false;q.air10=null}
 q.t10+=d;q.still+=d;const s=q.t10;B.calme=B.sage=false;B.face=true;Object.assign(w,{vol:0,assis:0,couche:0,dodo:0,joie:0});B.incline=.06*sin(t*.6);B.u.uAppoint.value=vers9(B.u.uAppoint.value,appoint9(),5,d);B.vise=oeillade9(B,...camera.position);if(O)O.g.visible=false
 let x=px,y=py,z=pz,h=face,k=1,tourne=0
 if(q.achat>0){ // l'œuf : il tremble, se fend, éclot ; le petit rejoint son chevalier, puis revient se montrer
  q.achat-=d;const u=q.dure10-q.achat,E=oeufDe10(q.kind),nait=2.25,f=lisse9(.55,2.1,u),bouge=u<nait?(W10(.50,.60,.72,.86,u)+1.3*W10(1.05,1.15,1.30,1.48,u)+1.8*W10(1.62,1.72,2.0,2.2,u)):0;E.g.visible=u<nait+1.1
  E.u.fente.value=f;const ap=ease(clamp(u/.35)),r=.17*bouge*sin(u*27);E.g.position.set(px+rx*r*.12,py-.012+.05*abs(sin(u*27))*bouge*.3+(1-ap)*.5,pz+rz*r*.12);E.g.rotation.set(0,face,r);E.g.scale.setScalar(1.12*ap)
  if(q.coup10<3&&u>[.55,1.10,1.66][q.coup10]){q.coup10++;foley(1500-250*q.coup10,700,.05,.07);tone(700+q.coup10*90,500,.05,'square',.02);if(!B.muet&&braises.grain)for(let i=0;i<4+q.coup10*2;i++)braises.grain(2,px,py+.27,pz,hasard9(-.6,.6),.5+hasard9(.6),hasard9(-.6,.6),.5,.010,(souffles10[q.kind]||{}).c,3)}
  const o=max(0,u-nait);E.h.position.set(-.30*o,.27+(o?1.7*o-2.6*o*o:0)-.27,.35*o);E.h.rotation.set(o*5,0,o*3.4);E.b.position.y=0;E.b.scale.setScalar(o?max(.001,1-lisse9(.55,1.05,o)):1);if(o>1)E.h.scale.setScalar(max(.001,1-lisse9(.8,1.05,o)));else E.h.scale.setScalar(1)
  if(u<nait){q.g.visible=false;k=.3;B.x=null}
  else{
   if(!q.ne10){q.ne10=1;q.g.visible=true;B.reprendre();B.x=null;B.dire('fete');voix9(q.kind);cheer?.(.8);B.cv.saut=2.2;later(()=>B.m.parent&&B.souffle10?.('haut'),160)}
   const v=u-nait,av=.90,co=.74,ax=a.x+cx*av+rx*co,az=a.z+cz*av+rz*co,sol=level(ax,az),va=lisse9(1.0,1.9,v)*(1-lisse9(6.4,7.4,v)),haut=.30*sin(PI*clamp((v-.95)/1.0))+.30*sin(PI*clamp((v-6.35)/1.1));k=mix(.62,1,ease(clamp(v/.7)));x=mix(px,ax,va);z=mix(pz,az,va);y=mix(py,sol,va)+haut
   const vole=v>.9&&v<1.98||v>6.3&&v<7.45;w.vol=vole?1:0;B.appui=vole?null:va>.5?sol:py;if(vole)B.appui=va>.5?sol:py;h=mix(h,h+angleDiff(angle({x,z},a),h),lisse9(1.2,1.8,v)*(1-lisse9(6.2,6.8,v)));B.vise=v>1.2&&v<6.2?oeillade9(B,a.x,a.floor+1.5,a.z):B.vise
   if(v>2.1&&q.ne10===1){q.ne10=2;B.dire('reclame')}w.assis=v>2.1&&v<6.2?1:0;w.joie=v<1.6?1:0
  }
  if(q.achat<=0){q.t10=3;q.phase10=2;q.g.visible=true;E.g.visible=false}
 }else{
  // l'arrivée : un arc par-dessus l'épaule du chevalier, frein, pattes tendues
  const u=clamp(s/1.35),e=1-(1-u)**2.2;if(u<1){x=mix(px-rx*1.5-cx*.3,px,e);z=mix(pz-rz*1.5-cz*.3,pz,e);y=py+1.15*(1-e)**1.35+.10*sin(PI*u);w.vol=1;h=face+.9*(1-e)}else{
   w.assis=s>2.2?1:0;if(q.phase10<1){q.phase10=1;B.suite=99}if(q.phase10<2&&s>2.0){q.phase10=2;B.dire('anneau')}if(q.phase10<3&&s>5.6){q.phase10=3;w.assis=0;B.dire(salut10[q.kind]||'penche');B.suite=3}if(q.phase10>=3&&s<9.5)w.assis=B.geste==='grand'||B.geste==='fete'||B.geste==='ailes'?0:1
   // le tabouret fait un tour, lentement, puis attend
   const c=(s-10)%17;if(s>10&&!sheet.fixe)tourne=tau*ease(clamp(c/8));if(s>10&&c<8){B.vise=abs(angleDiff(tourne,0))<1.4?B.vise:null;if(B.geste==='anneau'||B.geste==='eternue')B.tait()}}
  B.appui=py
 }
 h+=tourne;S.rotation.y=tourne;q.x=x;q.z=z;q.y=y;q.h=h;B.socle=false;q.g.position.set(x,y,z);q.g.rotation.set(0,h,0);q.g.scale.setScalar(1.15*k*min(1,.6+s*1.6));return true
}
const W10=(a,b,c,d,x)=>lisse9(a,b,x)*(1-lisse9(c,d,x))
function eclore10(q){if(!q?.bete||!estDragon10(q.kind)||!etalage10())return false;q.achat=q.dure10=9.9;q.coup10=0;q.ne10=0;q.t10=3;q.phase10=3;q.g.visible=false;return true}
// L'aile et l'arrivée s'entendent à peine, et seulement tout près. Minuit, lui, ne fait aucun bruit.
{const pres=B=>roam.active&&!B.muet&&!B.calme&&B.kind!=='ombre'&&hypot(B.x-a.x,B.z-a.z)<5;Dragon.prototype.battement=function(){if(pres(this))foley(330+hasard9(120),120+hasard9(40),.10+hasard9(.04),.014+hasard9(.010))};const avant=Dragon.prototype.touche;Dragon.prototype.touche=function(){avant?.call(this);if(pres(this))foley(150+hasard9(50),70,.07,.022)}}
// ---- Les parures --------------------------------------------------------------------------------
const pieces10={collier:'collier',echarpe:'echarpe',selle:'collier selle',casque:'collier casque'}
Dragon.prototype.parer=function(k){if(k===this.porte10&&this.parure10)return;this.porte10=k;const n=pieces10[k]||pieces10.collier,p=k==='selle'?n:n+' dos';if(this.parure10===p)return;this.parure10=p;if(this.F.h.v===2)this.m.geometry=forme10(this.F,p,this.loin10)}
{const avant=Dragon.prototype.habiller;Dragon.prototype.habiller=function(look){avant.call(this,look);this.parer(look?.parure)}}
{const avant=palOf;palOf=(p,kind)=>{const q=avant(p,kind);if(q?.bete instanceof Dragon)q.bete.parer(p.look?.parure);return q}} // une parure essayée se voit tout de suite
// Vu de loin, il coûte peu : les mêmes morceaux allégés, mêmes os, mêmes gestes ; au-delà de quinze mètres, réglés une image sur deux.
{const avant=Dragon.prototype.pose;Dragon.prototype.pose=function(){if(this.F.loin&&!this.muet){const L=hypot(camera.position.x-this.x,camera.position.z-this.z),loin=!this.face&&L>(this.loin10?10:11);if(loin!==!!this.loin10){this.loin10=loin;this.m.geometry=forme10(this.F,this.parure10||'collier dos',loin)}if(loin&&L>15&&(this.saute10=!this.saute10))return}avant.call(this)}}
// La vignette d'une parure : le dragon que l'on a, avec elle.
{const avant=stagePhoto;stagePhoto=(k,id)=>{
 if(k!=='parure')return avant(k,id);const n=estDragon10(a.look?.compagnon)?a.look.compagnon:'dragonnet',o=portrait9(n);habillerMannequin();mannequin.root.visible=false;if(!o){booth.clear();return [[0,.6,-2],[0,.4,0]]}
 booth.clear();booth.add(o.g);const B=modeles9.get(n).q.bete,g=B.m.geometry;B.parer(id);const vues={selle:[[1.05,.86,-1.05],[0,.34,.02]],casque:[[-.62,.86,-1.18],[0,.62,-.16]]}[id]||[[-.50,.60,-1.22],[0,.42,-.10]];later(()=>B.parer(purse.worn.parure),0);return vues}
}
// Dans les vignettes, un peu de recul : certaines cornes montent haut.
for(const k in couvee10)poses9[k]=[.475,1.86,.34]
// À côté de la corbeille, un petit bien à lui, selon l'espèce.
function nidDe10(M,k,x,z){
 const C=pelages[k].c,X=x+.58,Z=z-.12,rond=(n,r,f,h0=.4)=>{for(let i=0;i<n;i++){const h=i*tau/n+h0;f(X+r*sin(h),Z+r*cos(h),i,h)}}
 if(k==='dragonnet')rond(6,.05,(u,v,i)=>M.ball(u,.022,v,.030,.024,.028,i%2?0x2b2226:0x4a2a22,0,6,{glow:i%2?0:.9}))
 else if(k==='givre'){M.ball(X,.012,Z,.105,.050,.095,0xf4faff,0,10);M.ball(X+.045,.020,Z-.05,.055,.040,.050,0xffffff,0,8);for(let i=0;i<3;i++)M.lathe(X-.03+.045*i,.03,Z+.02*(i-1),[[.012,0],[.014,.05],[0,.085+.02*i]],0xa9dcf6,0,5,{rz:.25*(i-1)})}
 else if(k==='orage'){for(let i=0;i<5;i++)M.ball(X+(i-2)*.042,.036+.016*(i%2),Z+.018*((i*7)%3-1),.046,.036,.042,i%2?0x7f8fbf:0x55659a,0,8)}
 else if(k==='foret')rond(5,.055,(u,v,i)=>{const h=.05+.018*(i%3);M.lathe(u,0,v,[[.012,0],[.009,h]],0xe9d3a0,0,6);M.ball(u,h,v,.030,.018,.030,i%2?0xcb3a20:0xd98a3a,0,8)})
 else if(k==='cristal')rond(6,.045,(u,v,i,h)=>M.lathe(u,0,v,[[.012,0],[.018,.03],[.014,.07+.012*(i%3)],[0,.10+.018*(i%3)]],i%2?C[7]:C[6],0,6,{rx:.35*cos(h),rz:-.35*sin(h)}))
 else if(k==='lanterne'){M.lathe(X,.0,Z,[[.028,0],[.030,.012],[.062,.040],[.066,.070],[.060,.100],[.028,.124],[.026,.136],[0,.138]],0xffb545,0,12,{glow:.8});for(const y of [.006,.130])M.lathe(X,y,Z,[[.031,-.008],[.034,0],[.031,.008]],0xd92b1c,0,12)}
 else if(k==='ombre')rond(7,.060,(u,v,i)=>M.ball(u,.018+.006*(i%2),v,.022,.018,.022,i%3?0x4b3a8a:0x9adcff,0,6,{glow:i%3?0:.7}))
 else{M.ball(X,.026,Z,.050,.030,.044,0xffdcb6,0,10);rond(4,.075,(u,v,i,h)=>M.lathe(u,0,v,[[.014,0],[.011,.045],[.014,.052],[0,.066]],i%2?0xf2573e:0xff8f7a,0,6,{rz:.25*sin(h*3)}))}
}
// ---- Ce que fait son chevalier --------------------------------------------------------------------
const estMien10=()=>{const q=pals.get(a);return q?.bete instanceof Dragon&&q.g.visible?q:null}
listeners.push((name,e)=>{
 if(name==='draw')return;if(name==='round'||name==='town')for(const q of pals.values())if(q.bete instanceof Dragon){q.air10=null;q.scene=0;q.achat=0;q.g.scale.setScalar(1.15);Object.assign(q.bete,{appui:null,regard10:null,face:false,boude10:false,tourne10:false,geste:''});if(oeuf10)oeuf10.g.visible=false}
 const q=estMien10();if(!q||!roam.active)return;const B=q.bete,sol=q.air10?.mode==='sol'&&!B.dodo
 if(name==='salute'){q.joy=0;if(sol){B.dire('salue');if(q.air10&&hypot(q.x-a.x,q.z-a.z)<3){q.air10.tendre=1.2;q.air10.calme=max(q.air10.calme,3.3)}}else B.dire('regardevol')} // un salut rendu, puis il vient se faire câliner
 else if(name==='smashed'||name==='smash'){if(sol&&q.still>.3)B.dire('sursaut')}
 else if(name==='look'&&!sheet&&sol)B.dire('admire')
 else if(name==='service'&&sol)B.dire('grand')
 else if(name==='end'&&e?.win)q.joy=4
})
//@@ livrees.js
'use strict'
// Les robes des bêtes à poil et à plumes. c : fond, dos, clair, sombre, peau, truffe, troisième teinte. masque : les taches dessinées à l'atelier.
// forme : une autre silhouette (bete-<espèce>-<forme>.txt). motif : 1 tigré, 2 écaille, 3 mouchetures, 4 bringé, 5 merle. bords : la douceur d'une teinte à l'autre.
const robes9={
 chat:[
  {id:'reglisse',nom:'Noir à gants blancs',prix:0,c:[0x34303f,0x25222f,0xf8f3ec,0x17141d,0xe99aa6,0xd9808e,0x34303f],iris:[0x2f9a4c,0xd6f58c],lustre:.62},
  {id:'tigre',nom:'Tigré gris',prix:60,masque:'tigre',c:[0xa3937e,0x83735f,0xf4ead9,0x2d251f,0xd99a8c,0xb9655c,0xa3937e],iris:[0x5d8a2a,0xe6e27a],motif:1,mot:[48,.22,.92,0],lustre:.34},
  {id:'roux',nom:'Tigré roux',prix:60,masque:'tigre',c:[0xe89a4e,0xd9803a,0xfff2df,0xb4521c,0xf0a890,0xd9806e,0xe89a4e],iris:[0xb8721a,0xffd865],motif:1,mot:[48,.18,.85,0],lustre:.34},
  {id:'siamois',nom:'Siamois',prix:80,masque:'siamois',c:[0xf0e2cb,0xdcc7a8,0xf8f0e2,0x3c2a26,0xb98a80,0x4a302c,0xf0e2cb],iris:[0x1f6fd0,0x9fdcff],bords:[.002,.020,.002],lustre:.40},
  {id:'calico',nom:'Trois couleurs',prix:80,masque:'calico',c:[0xf6efe4,0xf6efe4,0xfbf6ee,0x2f2830,0xeaa3a3,0xdd8d92,0xe38a3c],iris:[0x9a7a1c,0xf4d768],lustre:.38},
  {id:'chartreux',nom:'Chartreux',prix:60,masque:'uni',c:[0x7f8da3,0x6b788e,0xb9c3d1,0x4d586b,0x8a7f8f,0x565064,0x7f8da3],iris:[0xc26a10,0xffb83a],lustre:.55,long:1.15},
  {id:'norvegien',nom:'Chat des forêts',forme:'angora',prix:120,masque:'norvegien',c:[0x9a7a58,0x7a5c40,0xf8f0e2,0x2c211b,0xd99a8c,0xb9655c,0x9a7a58],iris:[0x4f8f3a,0xe0ea80],motif:1,mot:[44,.20,.80,0],lustre:.30},
  {id:'neige',nom:'Angora blanc',forme:'angora',prix:120,masque:'uni',c:[0xf7f3ee,0xf0eae4,0xffffff,0xd9d2cc,0xf2b0b0,0xe89aa0,0xf7f3ee],iris:[0x2a7fd8,0xa6e0ff],lustre:.34}],
 chien:[
  {id:'biscuit',nom:'Beagle',prix:0,c:[0xd09650,0xb57b3c,0xfbf0dc,0x2d2327,0xd98a86,0x2a1c1b,0x8c4c27],iris:[0x6d3b16,0xd99142],bords:[.002,.010,.002],lustre:.36},
  {id:'border',nom:'Border collie',forme:'border',prix:100,c:[0x26232b,0x1c1a21,0xf9f5ee,0x121015,0xb98a88,0x1d1718,0x26232b],iris:[0x5f3414,0xd08a3e],lustre:.60},
  {id:'merle',nom:'Border bleu merle',forme:'border',masque:'border',prix:120,c:[0x8f9db0,0x7f8da2,0xf9f5ee,0x2b2c36,0xb98a88,0x241c1e,0xc98a55],iris:[0x2f78c8,0xb5e2ff],motif:5,mot:[15,.56,.95,.10],lustre:.40},
  {id:'bouvier',nom:'Bouvier des montagnes',forme:'bouvier',prix:140,c:[0x231f24,0x1a171b,0xfbf6ee,0x121013,0xb98a88,0x191415,0xb5642c],iris:[0x54300f,0xc07c34],lustre:.55},
  {id:'shiba',nom:'Shiba roux',forme:'shiba',prix:120,c:[0xdc8a45,0xc9712f,0xfff4e4,0x9a4e1e,0xe0a090,0x241817,0xdc8a45],iris:[0x4f2a10,0xb8752e],bords:[.006,.002,.002],lustre:.28},
  {id:'levrier',nom:'Lévrier sable',forme:'levrier',prix:120,c:[0xd9b382,0xc79a66,0xfdf6ea,0x7a5636,0xd39a90,0x2c2020,0xd9b382],iris:[0x5f3414,0xc98a3e],lustre:.42},
  {id:'bleu',nom:'Lévrier bringé',forme:'levrier',masque:'levrier',prix:120,c:[0x9a7c5c,0x84684c,0xfaf4ea,0x46352a,0xa58580,0x201818,0x9a7c5c],iris:[0x54300f,0xb87a34],motif:4,mot:[150,.34,.72,0],lustre:.42},
  {id:'dalmatien',nom:'Dalmatien',masque:'dalmatien',prix:100,c:[0xf8f5ef,0xf3efe8,0xffffff,0x1e1b20,0xd99a98,0x1d1718,0xf8f5ef],iris:[0x54300f,0xc07c34],motif:3,mot:[25,.30,.40,.04],lustre:.34}],
 renard:[
  {id:'cannelle',nom:'Rousse',prix:0,c:[0xe0742c,0xc9561e,0xfff4e4,0x33201c,0xe9b496,0x241817,0xe0742c],iris:[0xb0600e,0xffcc55],lustre:.30},
  {id:'argente',nom:'Argentée',masque:'argente',prix:120,c:[0x35343d,0x26252d,0xf6f4f2,0x1a191f,0x8a7476,0x181315,0x35343d],iris:[0xb8761a,0xffd964],lustre:.45,pointe:[0xd5dae4,.22]},
  {id:'croise',nom:'Croisée',masque:'croise',prix:100,c:[0xc9793c,0xa85f2c,0xf6e8d2,0x2b1f1f,0xd9a58c,0x241817,0xc9793c],iris:[0xa8660e,0xffc850],bords:[.003,.014,.002],lustre:.30},
  {id:'polaire',nom:'Polaire',forme:'polaire',prix:140,c:[0xf5f6fa,0xeceff6,0xffffff,0xc9d1de,0xb59a9c,0x2a2326,0xf5f6fa],iris:[0x9a5a14,0xf2b04a],lustre:.30},
  {id:'fennec',nom:'Fennec des sables',forme:'fennec',prix:140,c:[0xecc88c,0xdcae6c,0xfff6e6,0x5a3a26,0xf0b9a0,0x2a1c1b,0xecc88c],iris:[0x5a3210,0xc88a3c],bords:[.008,.006,.002],lustre:.26}],
 // mot : gouttes du ventre, rareté et force des barres. mot2 : tour de l'œil, anneau du visage, bec pâle.
 hibou:[
  {id:'minerve',nom:'Moyen-duc',prix:0,c:[0xa67a4e,0x7d5533,0xf8ebd0,0x4a2f1e,0xcf9a5c,0x5a3a26,0xe2c79c],iris:[0xe8860e,0xffe063],lustre:.20,mot:[.85,0,0,0],mot2:[.5,.85,0,0]},
  {id:'grandduc',nom:'Grand-duc',prix:120,masque:'minerve',c:[0xb98a52,0x6a4a30,0xf0d9ae,0x2a1c15,0xcf9a5c,0x33211a,0xd0a467],iris:[0xe0560a,0xffae3a],lustre:.20,mot:[1,0,0,0],mot2:[.8,.95,0,0]},
  {id:'lune',nom:'Petit-duc gris',prix:120,masque:'minerve',c:[0x8f98a6,0x6a7485,0xeef1f5,0x3a404e,0xc9b28a,0x3f4656,0xc3cad6],iris:[0xc9a012,0xfff07a],lustre:.20,mot:[.8,0,0,0],mot2:[.55,.80,1,0]},
  {id:'effraie',nom:'Dame blanche',forme:'effraie',prix:140,c:[0xdcae6c,0xb98f62,0xfffaf0,0x5a4334,0xe9c9a4,0xa9743c,0xf6e6cc],iris:[0x1a1010,0x4a2c1c],pupille:.62,lustre:.20,motif:1,mot:[.35,0,0,0],mot2:[.18,.75,1,0]},
  {id:'harfang',nom:'Harfang des neiges',forme:'harfang',prix:160,c:[0xf4f6fa,0xe9edf4,0xffffff,0x4d5364,0xd9c9b0,0x39404e,0xe6ebf3],iris:[0xe0a00a,0xfff06a],lustre:.22,motif:2,mot:[0,.55,.62,0],mot2:[.12,0,0,0]}]
}
// Les parures : la première vient avec la bête. Leur forme est dans le fichier de la bête (acc).
const parures9={
 chat:[{id:'grelot',nom:'Collier à grelot',prix:0},{id:'noeud',nom:'Nœud papillon',prix:30},{id:'aucun',nom:'Rien',prix:0}],
 chien:[{id:'medaille',nom:'Collier à médaille',prix:0},{id:'bandana',nom:'Bandana',prix:30},{id:'aucun',nom:'Rien',prix:0}],
 renard:[{id:'foulard',nom:'Foulard noué',prix:0},{id:'medaille',nom:'Collier à médaille',prix:30},{id:'aucun',nom:'Rien',prix:0}],
 hibou:[{id:'ruban',nom:'Ruban et parchemin',prix:0},{id:'noeud',nom:'Nœud papillon',prix:30},{id:'aucun',nom:'Rien',prix:0}]}
const cleForme9=(k,id)=>{const o=robes9[k]?.find(o=>o.id===id)||robes9[k]?.[0];return o?.forme?k+'-'+o.forme:k}
// ---- La livrée de chacun : [robe, parure] --------------------------------------------------------------
// Celle du joueur est rangée avec sa tenue (purse.worn.livrees), ce qu'il possède dans purse.betes. Elle ne tient pas dans le code de chevalier :
// les autres chevaliers en portent une tirée de leur propre tenue, toujours la même.
let essai9=null,acheterLivree9=null
const sansMaitre9={chat:['calico','roux','tigre'],chien:['dalmatien','biscuit'],hibou:['lune','minerve'],renard:['cannelle']},compte9={}
function livreeDe9(k,look){
 const L=robes9[k],P=parures9[k];if(look?.livrees)return look.livrees[k]||[L[0].id,P[0].id]
 if(!look)return [sansMaitre9[k][(compte9[k]=(compte9[k]??-1)+1)%sansMaitre9[k].length],P[0].id]
 let n=7;for(const c of [look.armure,look.cape,look.cimier,look.heaume,look.ecu,look.blason].join())n=(n*31+c.charCodeAt(0))%9973;const T=L.filter(o=>!o.forme||menagerie9.formes.has(k+'-'+o.forme));return [T[n%T.length].id,P[n%2].id]
}
{
 // Une sauvegarde d'avant les robes, ou abîmée, retrouve la robe d'origine.
 const ranger=()=>{const B=purse.betes&&typeof purse.betes==='object'?purse.betes:{},W=purse.worn.livrees&&typeof purse.worn.livrees==='object'?purse.worn.livrees:{};purse.betes={};purse.worn.livrees={}
 for(const k in robes9){const garde=(l,L)=>[...new Set([L[0].id,...L.filter(o=>!o.prix).map(o=>o.id),...(Array.isArray(l)?l:[])])].filter(id=>L.some(o=>o.id===id)),o=purse.betes[k]={r:garde(B[k]?.r,robes9[k]),p:garde(B[k]?.p,parures9[k])},w=Array.isArray(W[k])?W[k]:[];purse.worn.livrees[k]=[o.r.includes(w[0])?w[0]:robes9[k][0].id,o.p.includes(w[1])?w[1]:parures9[k][0].id]}}
 suitesBourse.push(ranger);ranger()
}
const mienne9=k=>essai9?.k===k?essai9.v:purse.worn.livrees[k]
// ---- Les fichiers : un par silhouette, demandé quand quelqu'un la porte --------------------------------------
async function chercherForme9(cle){
 const r=await fetch('bete-'+cle+'.txt?v=48');if(!r.ok)throw r.status
 const raw=atob((await r.text()).trim()),b=new Uint8Array(raw.length);for(let i=0;i<raw.length;i++)b[i]=raw.charCodeAt(i);const F=lireBete(b.buffer);F.cle=cle;recevoirBete(F);return F
}
{
 const vouloir=vouloirBete,recevoir=recevoirBete,vetir=vetirBete
 vouloirBete=cle=>{const k=cle.split('-')[0];if(!robes9[k])return vouloir(cle);if(!menagerie9.actif||demandes9.has(cle)||menagerie9.formes.has(cle)||typeof fetch!=='function'||typeof document.createElement!=='function')return;demandes9.add(cle);chercherForme9(cle).catch(()=>{later(()=>demandes9.delete(cle),9000)})}
 recevoirBete=F=>{
  if(!robes9[F.nom])return recevoir(F);menagerie9.formes.set(F.cle||F.nom,F);for(const q of [...menagerie9.vives])if(q.kind===F.nom)vetirBete(q)
  if(typeof photos==='object')for(const k of [...photos.keys()])if(k.startsWith('livree:'+F.nom)||k==='compagnon:'+F.nom)photos.delete(k);if(typeof sheet!=='undefined'&&sheet?.tab==='compagnon'&&typeof renderSheet==='function')renderSheet()
 }
 // Une forme simple, ou une autre silhouette, cède la place à la bonne dès que son fichier est lu.
 vetirBete=q=>{
  if(!robes9[q.kind])return vetir(q);if(!menagerie9.actif)return
  const [robe,acc]=q.livree9??=livreeDe9(q.kind,q.look9),cle=cleForme9(q.kind,robe);let F=menagerie9.formes.get(cle),r=robe;if(!F){vouloirBete(cle);if(q.bete)return;F=menagerie9.formes.get(q.kind);r=undefined;if(!F){vouloirBete(q.kind);return}}
  if(q.bete?.F===F){q.bete.robe(r,acc);return}
  const vieux=q.m,B0=q.bete,B=q.bete=new Bete(F,q.parent,q.look9,r,acc);q.m=B.m;q.m.castShadow=vieux.castShadow;q.parent.remove(vieux);vieux.material.dispose()
  if(B0){B0.quitter?.();vieux.skeleton?.dispose();Object.assign(B.veut,B0.veut);for(const n of ['calme','sage','face','muet','socle','finesse9'])B[n]=B0[n];B.u.uAppoint.value=B0.u.uAppoint.value;B.reprendre()}
 }
 const pal=palOf;palOf=function(p,kind){const q=pal(p,kind);if(q&&robes9[q.kind]&&p===a){const v=mienne9(q.kind);if(!q.livree9||q.livree9[0]!==v[0]||q.livree9[1]!==v[1]){q.livree9=[...v];if(menagerie9.actif)vetirBete(q)}}return q}
 // Les vignettes de l'étal montrent la livrée du moment ; celles des robes, une photo chacune.
 const portrait=portrait9;portrait9=function(id){if(robes9[id]){const q=modeles9.get(id)?.q,v=mienne9(id);if(q&&(q.livree9?.[0]!==v[0]||q.livree9?.[1]!==v[1])){q.livree9=[...v];vetirBete(q)}}const r=portrait(id),B=modeles9.get(id)?.q.bete;if(B&&robes9[id])B.finesse9=8;return r}
 const poser=stagePhoto;stagePhoto=function(k,id){
  if(k!=='livree')return poser(k,id);const [kind,robe,acc]=id.split('/'),F=menagerie9.formes.get(cleForme9(kind,robe));habillerMannequin();mannequin.root.visible=false;booth.clear();if(!F){vouloirBete(cleForme9(kind,robe));return [[0,.5,-1.6],[0,-3,0]]}
  const g=new T.Group();booth.add(g);const B=new Bete(F,g,myLook(),robe,acc);B.muet=B.socle=true;B.finesse9=8;B.m.castShadow=false;B.u.uAppoint.value=appoint9()+.12;B.veut.assis=B.oiseau?0:1;const h=F.os[F.id.tete].rest.y,an=-.42,far=1.42,eye=[-far*sin(an),h*.86+.10,-far*cos(an)];for(let i=0;i<60;i++){B.suite=9;B.vise=null;B.vivre(1/30)}B.lacet=.16;B.tangage=0;B.regX=B.regY=0;B.clin=2;B.pose();later(()=>{g.removeFromParent();B.quitter();B.m.material.dispose();B.m.skeleton.dispose()},0);return [eye,[0,h*(B.oiseau?.80:.84),-.05]]}
}
// ---- Dehors : un rebord se saute, une étagère se garde ------------------------------------------------------
{
 const suivre=palStep;palStep=function(p,d,on=true){
  suivre(p,d,on);const q=pals.get(p),B=q?.bete;if(!on||!B?.mien||B.oiseau||q.scene||q.panier)return
  // On s'arrête : une fois sur deux, il s'assied devant son chevalier et réclame une caresse.
  if(q.still>2.6&&!q.reclame9){q.reclame9=1;if(p===a&&!B.geste&&!B.veut.joie&&hasard9()<.5)B.dire('reclame')}else if(q.still<.5)q.reclame9=0
  const saut=bondir9(q,d);if(saut)[q.y,q.g.position.y]=saut;q.vuY9=q.g.position.y
 }
 const flaner=flaner9;flaner9=function(q,B,d){flaner(q,B,d);if(B.mien)B.etroit=q.parent.position.y>.3&&q.parent.parent!==world}
}
// ---- À la Ménagerie : sous les bêtes, les robes et les parures de celle que l'on a choisie ----------------------
{
 const rendre=renderSheet,fermer=closeSheet,titre=(k,id)=>robes9[k].find(o=>o.id===id),prixDe=(k,v)=>(purse.owned.compagnon.includes(k)?0:wares.compagnon.items[k].price)+(purse.betes[k].r.includes(v[0])?0:titre(k,v[0]).prix)+(purse.betes[k].p.includes(v[1])?0:parures9[k].find(o=>o.id===v[1]).prix)
 const feter=()=>{const q=pals.get(a);if(q?.bete&&estrade9()){q.achat=3.6;q.fete=0;q.entree=1;voix9(q.kind)}}
 // Tout ce qui manque s'achète d'un coup : la bête, sa robe, sa parure.
 const prendre=(k,v)=>{
  const o=purse.betes[k],p=prixDe(k,v);if(purse.coins<p)return false;const neuf=p>0;if(!purse.owned.compagnon.includes(k))purse.owned.compagnon.push(k);if(!o.r.includes(v[0]))o.r.push(v[0]);if(!o.p.includes(v[1]))o.p.push(v[1]);purse.coins-=p;purse.worn.compagnon=k;purse.worn.livrees[k]=[...v];savePurse();return neuf?2:1}
 acheterLivree9=prendre
 renderSheet=function(){
  rendre();if(!sheet||sheet.tab!=='compagnon'||typeof document.createElement!=='function')return
  const k=trying||purse.worn.compagnon,body=$('#sheetBody'),cta=$('#sheetBuy');if(essai9&&essai9.k!==k)essai9=null;if(!robes9[k]||!body?.append||sheet.shop.mine&&!purse.owned.compagnon.includes(k))return
  const v=mienne9(k),o=purse.betes[k],porte=purse.worn.livrees[k],bande=make('div','livrees9'),rang=(nom,L,i,mien,image)=>{
   const l=make('div','rang9');l.append(...L.map(w=>{const b=make('button','robe9'+(w.id===v[i]?' on':'')+(mien.includes(w.id)?' mien':''));b.type='button';b.setAttribute('aria-pressed',String(w.id===v[i]));b.setAttribute('aria-label',w.nom);if(image)b.append(still('livree',k+'/'+w.id+'/'+v[1]));b.append(make('span','',w.nom),make('small','',mien.includes(w.id)?(w.id===porte[i]&&purse.worn.compagnon===k?'Porté':'À toi'):w.prix+' pièces'))
    b.onclick=()=>{const n=[...v];n[i]=w.id;essai9={k,v:n};if(!trying&&purse.worn.compagnon!==k)trying=k;const h=body.scrollTop,x=l.scrollLeft;foley(1300,700,.12,.1);renderSheet();body.scrollTop=h;const l2=body.querySelectorAll?.('.rang9')[i];if(l2)l2.scrollLeft=x};return b}));return [make('h3','',nom),l]}
  bande.append(...rang(k==='hibou'?'Son plumage':'Sa robe',robes9[k],0,o.r,true),...rang('Sa parure',parures9[k],1,o.p,false));body.append(bande)
  if(v[0]===porte[0]&&v[1]===porte[1])return
  const p=prixDe(k,v),manque=p-purse.coins,adopte=!purse.owned.compagnon.includes(k);cta.hidden=false;cta.disabled=manque>0;cta.textContent=manque>0?'Il te manque '+manque+' pièces':p?(adopte?'Adopter ainsi · ':'Acheter · ')+p:'Lui mettre';$('#sheetNote').textContent=titre(k,v[0]).nom+(v[1]!=='aucun'?' · '+parures9[k].find(o=>o.id===v[1]).nom.toLowerCase():'')+'. Pour le plaisir des yeux, aucun avantage.'
  cta.onclick=()=>{const r=prendre(k,v);if(!r)return;essai9=null;trying=null;redress();aim();cheer(.6);if(r>1)coinSound();burst(a,a.h+PI,'block');feter();renderSheet()}
 }
 closeSheet=function(){essai9=null;fermer()}
}
//@@ escorte.js
'use strict'
// L'escorte. Le compagnon entre en lice à côté de son chevalier, a son petit moment pendant la présentation, puis file de lui-même :
// par la porte si elle est ouverte, sinon par-dessus le rebord, du côté que l'image ne montre pas. Pendant le combat, aucune bête sur le sable.
// Sans présentation (leçon, entraînement, moins de mouvement), il attend déjà dehors. De retour en ville, il revient en courant par la porte.
// La présentation donne un plan à chacun (presente.js) : il est de celui de son chevalier, s'assied près de lui, puis sort de l'image avant la fin.
//   acte : attend (son plan n'est pas venu), marche (sous la herse), pose, part, scene (une entrée achetée le fait jouer elle-même), revient (en ville).
//   avec : il est de ce plan ; la vue lui garde sa place du début à la fin, même quand il est parti (cote : le chevalier un peu plus au centre).
const escorte={acte:'',t:0,sortie:null,marge:1.25,vite:8.8,cote:-.55,avec:false,scene:null,moment:{chien:'aboie',chat:'penche',renard:'oreilles',hibou:'ailes'}}
{
 const E=escorte,cone=new T.Frustum(),vp=new T.Matrix4(),boule=new T.Sphere(V(),.5),ici=V(),autre=V(),bord=18.5,yeux=[0,1,2].map(()=>new T.PerspectiveCamera()),dragon=q=>typeof estDragon10==='function'&&estDragon10(q.kind)
 const droite=(s,f)=>({x:a.x+cos(a.h)*s-sin(a.h)*f,z:a.z-sin(a.h)*s-cos(a.h)*f}) // s à la droite du chevalier, f devant lui
 const vole=q=>flyers.includes(q.kind)
 const aLImage=q=>{camera.updateMatrixWorld();cone.setFromProjectionMatrix(vp.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse));boule.center.set(q.g.position.x,q.g.position.y+.4,q.g.position.z);return cone.intersectsSphere(boule)}
 const nuage=(q,n=5)=>{if(!R.software&&typeof fumees==='object')fumees.poussiere?.(q.x,q.y+.04,q.z,{n,v:.9,taille:.26,force:.42,vie:.7,haut:.45,rayon:.12})}
 const humeur=(q,w)=>{const B=q.bete;if(!B)return;Object.assign(B.veut,{assis:0,couche:0,vol:0,joie:0,dodo:0},w);B.calme=B.sage=false;B.suite=max(B.suite,4)}
 function cacher(q,acte=''){E.acte=acte;E.sortie=null;if(!q)return;q.g.visible=false;q.tour9=0;q.pace=0;if(q.bete){q.bete.x=null;q.bete.fete9=0;q.bete.geste='';humeur(q,{})}}
 function montrer(q,d,saut=0){
  q.g.visible=true;q.g.position.set(q.x,q.y+saut,q.z);q.g.rotation.set(0,q.h,0);q.g.updateWorldMatrix(false,false)
  if(!q.bete){q.step+=(q.pace||0)*d*5.2;q.gait.uGait.value.set(q.step,min(.75,(q.pace||0)*.2),vole(q)&&q.y>level(q.x,q.z)+.1?1:clamp((q.pace||0)*.2,.12,.6),0);airs.uTime.value=t%3600}
 }
 // Un pas vers un point, à l'allure voulue. Rend ce qui reste à faire.
 function aller(q,x,z,v,d,vif=6){
  const dx=x-q.x,dz=z-q.z,L=hypot(dx,dz);q.pace=mix(q.pace||0,v,min(1,d*vif));const p=min(L,q.pace*d);if(L>.004){q.x+=dx/L*p;q.z+=dz/L*p;q.h+=angleDiff(atan2(-dx,-dz),q.h)*min(1,d*12)}return L-p
 }
 // La place à côté de lui : libre, de plain-pied, entière à l'image, et qui ne cache personne. Devant le portail, elle se juge sur tout le plan (vues) :
 // au-delà de l'écu d'abord, là où ni la plaque du nom ni la mention du bas ne passent.
 function placer(devant,vues=[camera]){
  let best=null,cout=1e9,rang=0;for(const v of vues)v.updateMatrixWorld()
  for(const [s,f] of devant?[[-1.32,.38],[-1.2,.5],[-1.4,.2],[-1.05,.42],[-1.2,-.55],[-1.1,-1],[1.3,.35],[1.05,.42],[1.1,.05]]:[[-1,-.2],[1,-.2],[-1,.25],[1,.25],[-.8,-.75],[.8,-.75]]){
   const o=droite(s,f),y=level(o.x,o.z);let c=devant?.02*rang++:.05*abs(f);if(abs(y-a.floor)>.3)c+=9;for(const l of barrels)if(l.state==='ground'&&dist(l,o)<.75)c+=6
   for(const p of fighters)if(p!==a&&!p.absent&&dist(p,o)<1.15)c+=8
   for(const v of vues){
    ici.set(o.x,y+.4,o.z).project(v);if(devant&&abs(ici.y)>1.1)continue;if(abs(ici.z)>1){c+=9;continue} // l'image regarde ailleurs, au ciel par exemple
    if(devant){const e=v.matrixWorld.elements;autre.set(o.x+e[0]*.21,y+.4,o.z+e[2]*.21).project(v);const w=abs(autre.x-ici.x);c+=max(0,abs(ici.x)+w-.97)*12+(v.aspect>1&&ici.x-w<.06?1.5:0)+(s>-1.15?.25:0);continue}
    c+=max(0,abs(ici.x)-.6)*14+.4*abs(ici.x);for(const p of fighters)if(p!==a&&!p.absent){autre.set(p.x,p.floor+.6,p.z).project(v);if(autre.z<1&&abs(autre.x-ici.x)<.13)c+=2}
   }
   if(c<cout){cout=c;best=o}
  }
  return best
 }
 // Au portail, il file par le côté de l'image où il se tient : deux mètres, et on ne le voit plus.
 function parLeCote(q){
  camera.updateMatrixWorld();const e=camera.matrixWorld.elements,l=hypot(e[0],e[2])||1,rx=e[0]/l,rz=e[2]/l;ici.set(q.x,q.y+.4,q.z).project(camera);const s=ici.x>=0?1:-1;let best=null,cout=1e9
  for(const w of [.35,0,.7,-.35,1.05,-.7]){const ux=rx*s*cos(w)+rz*sin(w),uz=rz*s*cos(w)-rx*sin(w);let L=3.6;while(L>1&&hypot(q.x+ux*L,q.z+uz*L)>17.9)L-=.2;const x=q.x+ux*L,z=q.z+uz*L,c=abs(w-.35)+(3.6-L)+(vole(q)||clearWay(q.x,q.z,x,z)?0:9);if(c<cout){cout=c;best={x,z,porte:true}}}
  return best
 }
 // En combien de secondes sort-on de l'image de combat en partant dans cette direction ?
 const horsImage=(q,ux,uz)=>{const f=fight.melee&&melee.large||1,D=7.06*.92*f,mx=(a.x+b.x)*.5+sin(yaw)*D,mz=(a.z+b.z)*.5+cos(yaw)*D,T9=.4557*max(.3,camera.aspect||1.4);for(let k=0;k<3;k+=.1){const r=max(0,k-.18)*E.vite,x=q.x+ux*r-mx,z=q.z+uz*r-mz,w=-(x*sin(yaw)+z*cos(yaw)),e=x*cos(yaw)-z*sin(yaw);if(w<.3||abs(e)>w*T9+.35)return k}return 3}
 // Par où filer : le bord du sable, vers l'arrière de la caméra ou sur le côté, sans passer entre les combattants ni buter sur rien.
 function issue(q){
  let best=null,cout=1e9;const lx=sin(yaw),lz=cos(yaw)
  for(let i=0;i<40;i++){
   const h=i*tau/40,x=bord*sin(h),z=bord*cos(h),dx=x-q.x,dz=z-q.z,L=hypot(dx,dz),ux=dx/L,uz=dz/L,vers=ux*lx+uz*lz,cote=ux*lz-uz*lx,place=(q.x-a.x*.5-b.x*.5)*lz-(q.z-a.z*.5-b.z*.5)*lx
   let c=L*.10+7*(1-max(vers,abs(cote)*(cote*place>=0?1:.55)))+(horsImage(q,ux,uz)-1)*3;if(i===gateIndex&&gate>.5)c-=2.5
   if(!vole(q)&&!clearWay(q.x,q.z,x,z))c+=12
   for(const p of fighters)if(!p.absent){const w=(p.x-q.x)*ux+(p.z-q.z)*uz,e=abs((p.x-q.x)*uz-(p.z-q.z)*ux);if(w>0&&w<L&&e<1)c+=p===a?4:14}
   for(const l of barrels)if(l.state==='ground'){const w=(l.x-q.x)*ux+(l.z-q.z)*uz,e=abs((l.x-q.x)*uz-(l.z-q.z)*ux);if(w>0&&w<L&&e<.7)c+=vole(q)?0:3}
   if(c<cout){cout=c;best={x,z,porte:i===gateIndex&&gate>.5}}
  }
  return best
 }
 function partir(q,vif){if(E.acte==='part')return;E.acte='part';E.t=0;E.vif=vif?1.3:E.avec?.7:1;E.fin=0;E.sortie=E.avec?parLeCote(q):issue(q);nuage(q,vif?9:5);if(q.bete){q.bete.geste='';q.bete.fete9=0}}
 // ---- Pendant la présentation -----------------------------------------------------------------------
 function escorter(d){
  const q=pals.get(a);if(!q||!E.acte||roam.active)return;if(E.acte==='attend'||E.acte==='scene')return;const B=q.bete;E.t+=d;q.next-=d
  if(E.acte==='marche'){ // il attend la herse assis, puis trotte à la hauteur de son chevalier
   const o=droite(.86,-.05),L=hypot(o.x-q.x,o.z-q.z);if(L>2.4){q.x=o.x;q.z=o.z;q.h=a.h;q.pace=0;if(B)B.x=null}
   aller(q,o.x,o.z,min(6.2,L*7),d,9);q.still=q.pace>.25?0:(q.still||0)+d;if(q.still>.15)q.h+=angleDiff(a.h,q.h)*min(1,d*6);q.y=level(q.x,q.z);humeur(q,{assis:q.still>.4?1:0});if(B)B.vise=E.t<1.2||q.still<.1?null:oeillade9(B,a.x,a.floor+1.6,a.z);montrer(q,d);return
  }
  if(E.acte==='pose'){
   if(!E.place)return // choisie sur l'image : elle attend le prochain dessin
   const long=E.duree>1.2,o=E.place,L=hypot(o.x-q.x,o.z-q.z);if(E.avec&&L>.03){aller(q,o.x,o.z,min(3.4,L*6+.35),d,14);q.y=level(q.x,q.z);humeur(q,{});if(B)B.vise=oeillade9(B,a.x,a.floor+1.6,a.z);montrer(q,d);return} // les derniers pas, à sa hauteur
   q.pace=0;q.y=level(q.x,q.z);E.la=(E.la||0)+d;if(E.avec)q.h+=angleDiff(E.cap,q.h)*min(1,d*9);humeur(q,{assis:1,joie:!E.avec&&E.t>.12&&E.t<(long?.75:9)?1:0})
   if(B){B.vise=E.avec?E.la<.35?null:oeillade9(B,...camera.position):long&&E.t>.9?oeillade9(B,...camera.position):oeillade9(B,a.x,a.floor+1.55,a.z);if(long&&!E.dit&&(E.avec?E.la>.30&&E.duree-E.t>.7:E.t>.8)){E.dit=1;B.dire(dragon(q)?'salue':E.moment[q.kind]||'regard',1)}}
   montrer(q,d,!E.avec&&q.kind==='chien'?.05*abs(sin(E.t*11))*(E.t<.7?1:0):0);if(E.t>=E.duree)partir(q);return
  }
  if(E.acte==='part'){
   const o=E.sortie,v=E.vite*E.vif*ease(clamp((E.t+.12)/.42)),L=aller(q,o.x,o.z,v,d,16),r=hypot(q.x,q.z);let saut=0
   if(vole(q)){q.y=max(level(q.x,q.z),q.y+d*(E.t<.18?.8:3.6+1.6*E.t));humeur(q,{vol:1})}
   else{ // au rebord, un bond par-dessus ; par la porte, tout droit
    q.y=level(q.x,q.z);if(L<1.5&&!o.porte){q.bond=min(1,(q.bond||0)+d*2.3);saut=2.3*sin(PI*.5*q.bond)}else q.bond=0;humeur(q,{})}
   if(B)B.vise=null;montrer(q,d,saut);if(L<.05||r>bord+1.5||E.t>3.2)cacher(q)
   if(!stage){E.fin+=d;if(E.fin>.7){nuage(q,8);cacher(q)}}return
  }
 }
 // Sorti de l'image, il n'est plus là.
 function regarder(){
  const q=pals.get(a);if(!q||roam.active||!E.acte)return
  if(E.acte==='pose'&&!E.place){E.place=placer(E.duree>1.2);const o=E.place;Object.assign(q,{x:o.x,z:o.z,y:level(o.x,o.z),pace:0,h:E.duree>1.2?atan2(o.x-camera.position.x,o.z-camera.position.z):a.h+angleDiff(angle(o,a),a.h)*.6});if(q.bete){q.bete.x=null;q.bete.reprendre();q.bete.assis=1}}
  if(E.acte==='part'&&hypot(q.x-a.x,q.z-a.z)>1.6&&!aLImage(q))cacher(q)
 }
 // ---- De retour en ville : il passe la porte et court vers son chevalier -------------------------------
 function revenir(q,d){
  if(E.acte!=='revient')return false;E.t+=d;const L=hypot(q.x-a.x,q.z-a.z);if(L<2.1||L>32||E.t>7||roomNow||sheet){E.acte='';q.still=0;q.joy=L<2.1?1.7:0;return false}
  const fly=vole(q),passe=gate>.6||q.passee;let but=a;if(passe)q.passee=1;q.g.visible=!!passe
  if(passe){if(!fly)but=route(q,a)||a;aller(q,but.x,but.z,min(8.2,2.4+L*1.6),d,5);const sol=level(q.x,q.z);q.y=fly?mix(q.y,sol+1.25,min(1,d*4)):mix(q.y,sol,min(1,d*14));humeur(q,{vol:fly?1:0});if(q.bete)q.bete.vise=oeillade9(q.bete,a.x,a.floor+1.55,a.z);montrer(q,d)}
  return true
 }
 {const suivre=palStep;palStep=function(p,d,on=true){if(p===a&&on){const q=palOf(p,p.look?.compagnon||'seul');if(q&&revenir(q,d))return}suivre(p,d,on)}}
 // ---- La présentation commence quand presente.js l'ouvre, tout le monde habillé : on la reconnaît à sa scène, pas au signal de la manche -----
 function commencer(){
  const q=palOf(a,a.look?.compagnon||'seul');cacher(q);E.avec=false;if(!q||a.outfit!=='armure')return
  Object.assign(q,{joy:0,still:0,tour9:0,scene:0,panier:0,bond:0});if(q.bete){q.bete.socle=q.bete.face=false;q.bete.u.uAppoint.value=0}
  E.t=0;E.place=null;E.dit=0
  if(stage.kind==='complete'){E.acte='marche';const o=droite(.86,-.05);Object.assign(q,{x:o.x,z:o.z,h:a.h,y:level(o.x,o.z)})}
  else if(stage.kind==='abregee'){E.acte='pose';E.duree=max(.6,(stage.fin||2.15)-E.marge)}
  else E.acte='attend'
 }
 // Son plan : il fait les derniers pas à côté de lui, puis s'assied là où l'image a de la place. L'entrée « À deux » le mène elle-même.
 function arriver(q){
  E.avec=true;if(apparat.en?.cle==='compagnon'){E.acte='scene';return}
  const S=apparat.en,D=stage?.plan?.e||stage?.plan?.d||2.6,B=q.bete,x0=a.x,z0=a.z,h0=a.h,X0=S?.X,v=yeux[1];if(S){a.x=S.x;a.z=S.z;a.h=S.h} // là où l'entrée le laissera, pas là où elle le prend
  yeux.forEach((o,i)=>{if(S)S.X=S.E.T*(.15+.3*i);const w=apparat.vue(a,0,E.cote);o.fov=w.f;o.aspect=camera.aspect;o.position.set(...w.p);o.lookAt(...w.c);o.updateProjectionMatrix()});if(S)S.X=X0
  const o=placer(true,yeux),cap=a.h;a.x=x0;a.z=z0;a.h=h0;const dx=S?x0-S.x:0,dz=S?z0-S.z:0,k=hypot(dx,dz)<2.2?1:0
  E.acte='pose';E.t=E.dit=E.la=0;E.place=o;E.cap=cap+clamp(angleDiff(atan2(o.x-v.position.x,o.z-v.position.z),cap),-.7,.7);E.duree=D>2.2?D-.86:99 // trop court pour partir de lui-même : le plan change, il n'y est plus
  Object.assign(q,{x:o.x+dx*k,z:o.z+dz*k,h:a.h,pace:k*1.2,tour9:0});q.y=level(q.x,q.z);if(B){B.x=null;B.reprendre();B.assis=k?0:1}montrer(q,0)
 }
 {const pas=step,image=draw,guetter=()=>{if(stage!==E.scene){E.scene=stage;if(stage&&!roam.active)commencer()}};step=d=>{guetter();pas(d);if(E.acte&&!roam.active)escorter(d)};draw=()=>{guetter();image();if(E.acte)regarder()}}
 listeners.push((name,e)=>{
  if(name==='round'&&!roam.active){
   if(typeof stray==='object'&&stray)stray.g.visible=false // le chat de Lison ne suit pas jusque dans le duel
   for(const [p,o] of pals)if(p!==a)o.g.visible=false
   cacher(palOf(a,a.look?.compagnon||'seul'))
  }
  if(name==='entree'){
   const q=pals.get(a),avec=E.avec,ailleurs=['nom','camp','gueules','salut'].includes(e.acte);if(ailleurs||e.acte==='passe'||e.acte==='fin')E.avec=false;if(!q||!E.acte)return
   if(e.acte==='azur')arriver(q)
   else if(ailleurs){if(E.acte!=='attend')cacher(q,'attend')} // l'image est ailleurs : il n'y est plus
   else if(e.acte==='passe'){if(E.acte==='pose'&&E.place&&!avec)partir(q,true);else if(E.acte!=='part'||avec)cacher(q)}
   else if(e.acte==='fin'&&E.acte!=='part')cacher(q)
  }
  if(name==='town'){
   const q=palOf(a,a.look?.compagnon||'seul');if(!e.open){if(typeof stray==='object'&&stray)stray.g.visible=false;return}
   if(!q)return;cacher(q);if(q.bete)q.bete.calme=q.bete.sage=false;const r=21.7,w={x:r*sin(gateAngle)+.35*cos(gateAngle),z:r*cos(gateAngle)-.35*sin(gateAngle)}
   Object.assign(q,{x:w.x,z:w.z,y:level(w.x,w.z),h:gateAngle,pace:0,passee:0,road:null,still:0,joy:0,scene:0});if(q.bete)q.bete.x=null;E.acte='revient';E.t=0
  }
 })
}
//@@ paves.js
'use strict'
// Les sols de la ville : pavés, dalles, terre battue, sable, herbe, planches, galets et briques.
// Un seul maillage, une seule matière. Les grains viennent de petits fichiers locaux (atelier/sols.py) ; l'image calcule
// la teinte de chaque pierre, le relief, la mousse des joints, l'herbe au pied des murs, l'humidité, les flaques et leurs reflets.
// Tant que ces fichiers manquent, les anciens sols de decor.js restent en place.
const soil={pave:0,dalle:1,terre:2,sable:3,herbe:4,planche:5,galet:6,brique:7},soilFiles=[...Object.keys(soil),'bruit','eau']
const soilSize=[3.2,4.8,3.6,3,2.6,2.4,2,2],soilPx=768 // côté d'un carreau en mètres, puis en points
// Deux teintes par matière : chaque pierre en choisit une nuance.
const soilTints=[[0xecd0a8,0xb9a79a],[0xe4cda8,0xb7a899],[0xb98f63,0xa17a55],[0xe6ca9b,0xcfae7d],[0x6c9a38,0xa3bb55],[0xb58a5e,0x8f7763],[0xe0caa6,0xa3a4a8],[0xbd6b4a,0x95523f]]
const soilBump=[.021,.015,.034,.022,.04,.011,.021,.013]
const soilWorks=[] // chaque quartier ajoute ses nappes : (N)=>N.patch(…)
const soils={skin:null,peau:null,sheets:[],layers:null,left:soilFiles.length,laid:false,rang:100,dehors:[]} // dehors : nappes du pays, posées par pre.js

// ---- Les nappes ---------------------------------------------------------------------------------
// Une seule surface par endroit : chaque nappe retient son contour et son rang. Avant de bâtir, celles du dessous sont taillées au trait
// de celles du dessus. Deux sols ne se superposent donc jamais, et rien ne scintille. Puis les bords se cousent point à point : aucun jour.
class Nappe{
 constructor(){this.file=null;this.n=0;this.P=[];this.N=[];this.K=[];this.T=[];this.M=[];this.R=[];this.S=[];this.I=[];this.lots=[]}
 vert(x,y,z,s,t,k,a,b,mixed,wet,rim,nx=0,nz=0,voie=9){this.P.push(x,y,z);this.N.push(nx,1,nz);this.K.push(k.r,k.g,k.b);this.T.push(s,t);this.M.push(a,b,mixed,wet);this.R.push(rim);this.S.push(voie);return this.n++}
 // plan(u,v) donne [x,z]. uv(u,v,x,z) donne la place dans la matière, en mètres. blend : part de la seconde matière.
 // rang : la plus haute recouvre. bord : la matière que la nappe montre à son contour, et que la voisine reprend. voie : distance à l'axe d'un chemin, pour les ornières.
 patch(plan,nu,nv,{rang=soils.rang++,...o}={}){this.tache(()=>this.tisse(plan,nu,nv,{rang,...o}))}
 tache(f){this.file?this.file.push(f):f()} // file : le travail attend son tour, un petit pas à la fois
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
 // Une pierre taillée en pointe, incrustée dans le pavage.
 pointe(T3,c,g=0,des=0){const i0=this.I.length,n=this.n,k=c;for(const [x,z] of T3)this.vert(x,ground(x,z),z,(z-T3[0][1])/4.8+g,(x-T3[0][0])/4.8+g,k,soil.dalle,soil.herbe,0,0,0);this.face(n,n+1,n+2);return this.lot(i0,{rang:soils.rang++,bord:soil.dalle,a:soil.dalle,b:soil.herbe,Y:ground,des,contour:[T3]})}
 // Un point entre deux autres, toutes ses valeurs mêlées. Deux faces voisines coupées au même endroit partagent le même.
 entre(v,w,u,vus){
  const clef=v<w?v+','+w:w+','+v;if(vus.has(clef))return vus.get(clef)
  const f=(L,k)=>{v*=k;w*=k;for(let i=0;i<k;i++)L.push(L[v+i]+(L[w+i]-L[v+i])*u);v/=k;w/=k};f(this.P,3);f(this.N,3);f(this.K,3);f(this.T,2);f(this.M,4);f(this.R,1);f(this.S,1)
  vus.set(clef,this.n);return this.n++
 }
 // Ôte des faces F ce que couvre un polygone convexe Q. touche(v) reçoit chaque point resté sur le trait.
 perce(F,Q,touche=()=>{}){
  const P=this.P,e=1e-5,[x0,x1,z0,z1]=Q.boite??=boiteDe(Q),hors=i=>{const a=F[i]*3,b=F[i+1]*3,c=F[i+2]*3;return max(P[a],P[b],P[c])<=x0+e||min(P[a],P[b],P[c])>=x1-e||max(P[a+2],P[b+2],P[c+2])<=z0+e||min(P[a+2],P[b+2],P[c+2])>=z1-e}
  let i=0;while(i<F.length&&hors(i))i+=3;if(i>=F.length)return F // rien à tailler ici
  const n=Q.length,out=F.slice(0,i),vus=new Map(),cotes=Q.cotes??=(()=>{let A=0;const L=[];Q.forEach(([x,z],k)=>{const [X,Z]=Q[(k+1)%n];A+=x*Z-X*z});if(abs(A)>1e-6)Q.forEach(([x,z],k)=>{const [X,Z]=Q[(k+1)%n],l=hypot(X-x,Z-z)*Math.sign(A);if(abs(l)>1e-6)L.push([(z-Z)/l,(X-x)/l,((Z-z)*x-(X-x)*z)/l])});return L})() // distance à chaque côté, positive dedans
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
   // Un point posé au milieu du bord d'un morceau voisin y est ajouté : sans lui, les deux bords ne coïncideraient plus.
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
 // Toute face regarde le ciel.
 face(a,b,c){const P=this.P,up=(P[b*3+2]-P[a*3+2])*(P[c*3]-P[a*3])-(P[b*3]-P[a*3])*(P[c*3+2]-P[a*3+2])>0;up?this.I.push(a,b,c):this.I.push(a,c,b)}
 // Vers la carte graphique, sans les points que la taille a rendus inutiles.
 geometry(){
  const id=new Int32Array(this.n).fill(-1);let n=0;for(const v of this.I)if(id[v]<0)id[v]=n++
  const g=new T.BufferGeometry();for(const [k,L,w] of [['position',this.P,3],['normal',this.N,3],['color',this.K,3],['tile',this.T,2],['mat',this.M,4],['rim',this.R,1],['voie',this.S,1]]){const A=new Float32Array(n*w);for(let v=0;v<this.n;v++){const q=id[v];if(q>=0)for(let i=0;i<w;i++)A[q*w+i]=L[v*w+i]}g.setAttribute(k,new T.BufferAttribute(A,w))}
  g.setIndex(new T.BufferAttribute((n>65535?Uint32Array:Uint16Array).from(this.I,v=>id[v]),1));g.computeBoundingSphere();return g
 }

}
// Le contour d'une nappe, en polygones convexes : un seul si tous ses bords sont droits, sinon une suite de quartiers.
const contourDe=(plan,nu,nv)=>{
 const p=(i,j)=>plan(i/nu,j/nv),droits=(n,g)=>{for(let k=1;k<n;k++){const [a,b,q]=[g(0),g(n),g(k)],L=hypot(b[0]-a[0],b[1]-a[1]);if(L>1e-6&&abs((b[0]-a[0])*(q[1]-a[1])-(b[1]-a[1])*(q[0]-a[0]))/L>1e-4)return false}return true}
 let U=true,V=true;for(let j=0;j<=nv&&U;j++)U=droits(nu,i=>p(i,j));for(let i=0;i<=nu&&V;i++)V=droits(nv,j=>p(i,j))
 const pu=U?nu:1,pv=V?nv:1,out=[];for(let j=0;j<nv;j+=pv)for(let i=0;i<nu;i+=pu)out.push([p(i,j),p(i+pu,j),p(i+pu,j+pv),p(i,j+pv)]);return out
}
const mi=(Q,a,b,c)=>{const out=[],d=Q.map(q=>a*q[0]+b*q[1]+c);Q.forEach((p,i)=>{const j=(i+1)%Q.length,q=Q[j];if(d[i]>=0)out.push(p);if(d[i]>0&&d[j]<0||d[i]<0&&d[j]>0){const u=d[i]/(d[i]-d[j]);out.push([mix(p[0],q[0],u),mix(p[1],q[1],u)])}});return out} // la part d'un polygone où a·x+b·z+c est positif
const boiteDe=Q=>[min(...Q.map(q=>q[0])),max(...Q.map(q=>q[0])),min(...Q.map(q=>q[1])),max(...Q.map(q=>q[1]))]
// Taille une nappe sous toutes celles de rang supérieur. Sur le trait, elle prend la hauteur et la matière de la voisine : la limite ne se voit pas.
function*tailler(N,nappes,p){
  let F=N.I.slice(p.i0,p.i1),B=[1e9,-1e9,1e9,-1e9];for(const v of F){const x=N.P[v*3],z=N.P[v*3+2];B=[min(B[0],x),max(B[1],x),min(B[2],z),max(B[3],z)]}
  for(const M of nappes)for(const q of M.lots)if(q.rang>p.rang&&q.contour&&p.rang>=(q.des??-9)&&(!p.seuls||q.jouxte))for(const Q of q.contour){ // le pays ne connaît que les nappes qui le jouxtent
   const b=Q.boite??=boiteDe(Q);if(b[0]>=B[1]||b[1]<=B[0]||b[2]>=B[3]||b[3]<=B[2])continue
   const avant=F;F=N.perce(F,Q,v=>{const x=N.P[v*3],z=N.P[v*3+2];const m=typeof q.bord==='function'?q.bord(x,z):q.bord;if(p.b===m)N.M[v*4+2]=1;else if(p.a===m)N.M[v*4+2]=0;N.P[v*3+1]=p.Y(x,z);p.raccord?.(v,x,z,q)});if(F!==avant)yield
  }
  p.F=F
}
// Deux nappes voisines n'ont pas les mêmes points le long de leur trait commun : un jour d'un pixel s'y ouvrirait. Chacune reçoit ceux de l'autre.
// Puis tout bord que rien ne prolonge à la même hauteur reçoit une languette, inclinée vers le bas, de cinq centimètres.
function*coudre(nappes,h=.05){
 const cases=new Map(),rangee=(x,z)=>(floor(x*2)+4096)*8192+floor(z*2)+4096;let nb=0
 const coin=(N,v)=>{ // deux points à moins de deux millimètres n'en font qu'un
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
// Pied des murs : là où l'on marche peu, la mousse et l'herbe reviennent.
const rimAt=(x,z)=>{let d=9;for(const s of solids)if(s.tall)d=min(d,s.r?hypot(x-s.x,z-s.z)-s.r:hypot(max(0,abs(x-s.x)-s.w),max(0,abs(z-s.z)-s.d)));return 1-ease((d-.05)/1.25)}
// Les creux où l'eau reste après la pluie : [x, z, rayon].
const hollows=[[-5.4,58.9,1.5],[9.6,64.4,1.3],[-9.8,71.2,1.7],[3.4,77.6,1.5],[-1.6,53.2,1.1],[12.2,72.4,1.2],[-12.6,62.4,1.2],[4.9,33.8,1.2],[-6.2,32.3,1.1],[mid(40.2)-1.1,40.2,.95],[mid(47)+.95,47,.85],[mid(43.6)+.7,43.6,.6]]
const puddle=(u,v,x,z)=>{let k=0;for(const [X,Z,r] of hollows)k=max(k,.34*Math.exp(-((x-X)**2+(z-Z)**2)/(r*r)));return k-.015}
const strip=(x0,x1,z0,z1)=>(u,v)=>[mix(x0,x1,u),mix(z0,z1,v)],hoop=(r0,r1,x=square.x,z=square.z)=>(u,v)=>{const a=tau*u,r=mix(r0,r1,v);return [x+r*sin(a),z+r*cos(a)]}
// Un anneau de pavés compte un nombre entier de carreaux : il se referme sans couture.
const around1=(r0,r1,size)=>{const n=max(1,Math.round(PI*(r0+r1)/size));return (u,v)=>[u*n*size,mix(r0,r1,v)]}

// Couleur moyenne de chaque matière, en lumière linéaire (atelier/sols.py) : elle sert à raccorder la ville et le pays.
const soilMoy=[[.476,.356,.244],[.576,.449,.311],[.458,.25,.113],[.8,.569,.302],[.107,.183,.025],[.321,.185,.097],[.371,.311,.243],[.354,.099,.05]]
// La teinte de l'herbe : drue et sombre entre les maisons, tondue aux Lices, claire et fraîche dans les prés. Toutes les nappes d'herbe la lisent.
const tonVille=new T.Color(1,1,1),tonLice=new T.Color(1.36,1.38,1.22),tonPre=new T.Color(2.05,2.12,2.1)
const tonHerbe=(x,z)=>{const c=tonVille.clone().lerp(tonLice,ease((-16.5-x)/4));return x<-16.5?c.lerp(tonPre,ease(max((-52.4-x)/2,(abs(z-68)-14.4)/3.6))):c}
// ---- La ville -----------------------------------------------------------------------------------
soilWorks.push(N=>{
 const {pave,dalle,terre,sable,herbe,galet,brique}=soil,side=(u,w)=>1-ease(min(u,1-u)/w),blanc=new T.Color(1,1,1),long=(u,v,x,z)=>[z,x+.6]
 // Les vestibules où l'on entre ont leur propre plancher, de plain-pied : le sol de la ville s'arrête à leur seuil.
 for(const p of portes){const e=embrasure(p.u/.22),q=[[e.x0-e.marge,-.02],[e.x1+e.marge,-.02],[e.x1+e.marge,e.p],[e.x0-e.marge,e.p]].map(([u,z])=>{const o=devant(p.phi,u,z);return [o.x,o.z]});N.lot(N.I.length,{rang:900,bord:null,a:dalle,b:herbe,Y:ground,contour:[q]})}
 for(const F of Object.values(foyers))if(F.ou[0]==='quai')N.lot(N.I.length,{rang:900,bord:null,a:dalle,b:herbe,Y:ground,contour:[[[-.66,F.z0+.02],[.66,F.z0+.02],[.66,F.z1+.03],[-.66,F.z1+.03]].map(([u,z])=>{const o=F.at(F.u+u,z);return [o.x,o.z]})]}) // la terre du coteau n'entre pas chez eux
 // Terre et herbe sous les maisons, jusqu'aux collines ; la pente vers le port, en marches plus fines. Tout le reste les recouvre.
 const sous={a:terre,wet:-.34,c:(u,v,x,z)=>tonHerbe(x,z)}
 const ovale=Array.from({length:56},(_,i)=>[37*.86*sin(tau*i/56),60+37*cos(tau*i/56)]) // le pays s'arrête au bord de cet ovale, sauf à gauche en sortant de l'arène
 N.patch((u,v)=>{const a=tau*u,r=v*37;return [r*sin(a)*.86,60+r*cos(a)]},56,11,{...sous,rang:0,jouxte:true,contour:[mi(ovale,-1,0,12.4),mi(mi(ovale,1,0,-12.4),0,1,-44)],blend:(u,v,x,z,e)=>.42+.45*e+.3*ease((v-.55)/.3)});N.patch(strip(17,29.2,43.8,90),12,10,{...sous,rang:1,blend:(u,v,x,z,e)=>.5+.4*e})
 // De l'arène à la rue : une allée de dalles. Le sable de la piste la recouvre d'abord, puis s'y perd.
 const ocre=new T.Color(.55,.48,.41)
 N.patch(strip(-1.8,1.8,19.7,25.3),6,12,{a:dalle,b:sable,bord:dalle,uv:long,c:(u,v)=>blanc.clone().lerp(ocre,1-ease(v/.5)),rim:u=>.8*side(u,.3),wet:-.03,blend:(u,v)=>.98*(1-ease((v-.02)/.44))+.3*side(u,.2)*(1-ease(v/.8))})
 N.patch(strip(-1.5,1.5,25.3,28.7),4,6,{a:dalle,uv:long,wet:.02});N.patch(strip(-2.2,2.2,28.7,30.3),6,3,{a:dalle,uv:long,rim:u=>.8*side(u,.2),wet:-.02})
 for(const s of [-1,1]){
  // La cour, son jardin derrière l'arcade.
  N.patch(strip(s*1.5,s*3.56,25.3,28.7),4,6,{a:pave,wet:.03,rim:u=>.75*ease((u-.45)/.5)});N.patch(strip(s*3.56,s*9.4,23.6,29),7,6,{a:herbe,b:terre,rang:2,wet:-.3,blend:(u,v,x,z)=>.62*side(u,.18)+.5*side(v,.16)})
  // Le parvis va jusqu'au pied de la façade. À gauche en sortant, ses pavés se perdent dans la terre du sentier ; à droite, la mousse les gagne.
  const pied=x=>x<5.4?30.3:mix(30.3,sqrt(max(0,29.55*29.55-x*x)),ease((x-5.4)/.5))
  N.patch((u,v)=>{const x=mix(1.72,12.4,u);return [s*x,mix(pied(x),36.6,v)]},14,9,{b:s>0?terre:herbe,jouxte:s>0,wet:puddle,blend:(u,v,x,z,e)=>s>0?ease((x-8.1)/3.5)+.3*e*ease((x-5)/3)+.35*(1-ease(v/.14))*ease((x-5)/3):.8*ease((u-.7)/.3)+.35*e,rim:(u,v)=>.7*(1-ease(v/.14))*(s>0?1-ease((u-.6)/.3):1)})
  N.patch(strip(s*1.5,s*1.72,30.3,36.6),1,9,{a:brique,c:0xf4e4dc})
 }
 N.patch(strip(-1.5,1.5,30.3,36.6),4,9,{a:dalle,uv:long})
 // Le soleil des vainqueurs, taillé dans l'allée de la cour.
 const soleil=soils.rang,cour=(r0,r1,o)=>N.patch(hoop(r0,r1,0,27),36,1,{contour:null,...o}),rond=(r,x,z,n)=>[Array.from({length:n},(_,i)=>[x+r*sin(tau*i/n),z+r*cos(tau*i/n)])]
 cour(1.2,1.42,{a:brique,bord:null,c:0xf4dcd0,uv:around1(1.2,1.42,soilSize[brique]),contour:rond(1.42,0,27,36)});cour(.5,1.2,{a:dalle,c:0xfff0d4});cour(0,.5,{a:dalle,c:new T.Color(1.15,.80,.36)})
 for(let i=0;i<12;i++){const a=i*PI/6,L=i%2?1.0:1.14;N.pointe([[.56,-.1],[.56,.1],[L,0]].map(([r,x])=>[r*sin(a)+x*cos(a),27+r*cos(a)-x*sin(a)]),i%2?new T.Color(1.12,.86,.5):new T.Color(.62,.25,.16),i*.17,soleil)}
 // Rue des Bannières : elle s'incurve, son caniveau aussi. Un trottoir de dalles longe les maisons ; sous la maison-pont, plus de trottoir.
 const lane=(p,q,z0=36.6,z1=48.7)=>(u,v)=>{const z=mix(z0,z1,v);return [mid(z)+mix(p,q,u),z]},m0=mid(36.6)
 N.lot(N.I.length,{rang:soils.rang++,bord:herbe,a:pave,b:herbe,Y:ground,contour:contourDe(lane(-3.45,3.45,36.6,46.95),1,22)})
 N.patch(strip(-3,3,46.95,48.7),6,2,{uv:(u,v,x,z)=>[x-mid(z)+m0,z],rim:u=>.6*side(u,.14)});const arche=soils.rang
 for(const s of [-1,1]){
  N.patch(lane(s*.3,s*2.6,36.6,46.95),6,22,{contour:null,uv:(u,v,x,z)=>[x-mid(z)+m0,z],rim:u=>.55*ease((u-.7)/.3),wet:(u,v,x,z)=>.05*(1-ease(u/.5))+puddle(u,v,x,z)})
  N.patch(lane(s*2.686,s*3.45,36.6,46.95),3,22,{contour:null,a:dalle,uv:(u,v,x,z)=>[z+s,s*u*.78+1.62],rim:u=>.35+.65*ease((u-.3)/.5),blend:(u,v,x,z,e)=>.62*ease((u-.45)/.4),lift:.062})
 }
 N.patch(lane(-.3,.3,36.6,46.95),2,22,{contour:null,a:dalle,uv:(u,v,x,z)=>[z*.8,u*.6+.18],c:0xd8cbb8,wet:.24});N.patch(lane(-.3,.3,46.95,48.7),2,3,{des:arche-1,a:dalle,uv:(u,v,x,z)=>[z*.8,u*.6+.18],c:0xd8cbb8,wet:.24})
 // La Grande Place : pavés en éventail, cerclés de brique et de pierre claire. Les anneaux se touchent au trait.
 const n=96,R0=15.5,R1=18.7;N.lot(N.I.length,{rang:soils.rang++,bord:(x,z)=>x<-17&&abs(z-67)<2.7?sable:x<14?herbe:null,a:pave,b:herbe,Y:ground,contour:rond(R1,square.x,square.z,n)})
 const place=soils.rang,ringed=(r0,r1,o={},i0=0,i1=n,nv=max(1,Math.round((r1-r0)/.8)))=>{const f=around1(r0,r1,soilSize[o.a??pave]);N.patch((u,v)=>hoop(r0,r1)(mix(i0,i1,u)/n,v),i1-i0,nv,{uv:(u,v)=>f(mix(i0,i1,u)/n,v),wet:puddle,contour:null,...o})}
 for(const [r0,r1] of [[3.9,6.03],[6.23,8.55],[9.5,12.08],[12.32,14.9]])ringed(r0,r1)
 for(const [r0,r1] of [[8.55,8.95],[14.9,15.5]])ringed(r0,r1,{a:brique})
 for(const [r0,r1] of [[6.03,6.23],[8.95,9.5],[12.08,12.32]])ringed(r0,r1,{a:dalle,c:0xfff2dc,uv:(u,v)=>[u*PI*(r0+r1),v*.5+1.7]})
 // La pelouse de la fontaine, au ras de sa bordure de pierre.
 N.patch(hoop(2.4,3.9),n,2,{a:herbe,b:terre,c:tonLice,contour:null,wet:-.3,blend:(u,v)=>.5*ease((v-.8)/.2)+.4*(1-ease((v-.2)/.25))})
 // Le bord de la place : l'herbe y revient, sauf aux trois rues. Vers l'allée des Tilleuls, le sable couvre peu à peu les pavés.
 const bouche=(i,j,k=2.6)=>{const d=abs((i-j+n*1.5)%n-n/2);return 1-ease((d-k)/3)}
 const bord=(i0,i1)=>ringed(R0,R1,{blend:(u,v,x,z,e)=>{const i=mix(i0,i1,u);return (.95*ease((v-.6)/.36)+.4*e)*(1-max(bouche(i,48),bouche(i,72)))},rim:(u,v)=>ease((v-.35)/.4)*(1-ease((v-.8)/.2))},i0,i1)
 bord(51,69);bord(75,96);bord(0,45);ringed(R0,R1,{b:sable,blend:(u,v)=>.95*ease((v-.12)/.72)*ease(min(u,1-u)/.16),rim:(u,v)=>.5*side(u,.2)},69,75)
 ringed(R0,18.42,{},45,51);ringed(18.42,R1,{a:dalle,c:0xf4e6cc,uv:(u,v)=>[u*3.6,v*.42+1.7]},45,51)
 // Rose des vents : pierres claires et briques taillées en pointe.
 for(let i=0;i<16;i++){const a=i*PI/8,L=i%2?6.5:8.5;for(const s of [-1,1])N.pointe([[3.9,s*.5],[3.9,0],[L,0]].map(([r,x])=>[r*sin(a)+x*cos(a),square.z+r*cos(a)-x*sin(a)]),new T.Color(s>0?0xb9674a:0xffedcc),i*.17,place)}
 // Descente du port : les pavés de la place courent jusqu'à la calade de galets, serrée entre deux bandes de dalles. La rencontre ondule : personne ne l'a tirée au cordeau.
 const calade=x=>x<17.2||x>27.2?null:herbe // la terre des côtés verdit contre les dalles, pas les pavés de la place ni ceux du quai
 N.patch((u,v)=>{const z=mix(64.9,69.1,v);return [mix(16.14+.15*sin(z*2.3)+.08*sin(z*5.9+1),29.2,u),z]},26,14,{a:galet,bord:calade,uv:(u,v,x,z)=>[x*1.02,z],rim:(u,v)=>.5*side(v,.2),wet:-.24})
 for(const s of [-1,1])N.patch(strip(16.2,29.2,67+s*2.1,67+s*3.4),26,2,{a:dalle,bord:calade,uv:(u,v,x,z)=>[x,z*s],rim:(u,v)=>.3+.7*ease(v),blend:(u,v)=>.55*ease((v-.4)/.6),wet:-.2})
})
soilWorks.push(N=>{
 const {terre,sable,herbe}=soil,side=(u,w)=>1-ease(min(u,1-u)/w),pre=(x,z)=>tonHerbe(x,z).multiplyScalar(1+.09*sin(z*PI/2.4)*(1-ease(max(abs(x+40)-10.5,abs(z-68)-12.5)/2.5))),bords=(k,x,z)=>tonVille.clone().lerp(pre(x,z),k)
 // La prairie des Lices, tondue en larges bandes autour de la piste.
 N.patch(strip(-54.4,-17,49.7,90.3),18,33,{a:herbe,b:terre,rang:3,jouxte:true,c:(u,v,x,z)=>pre(x,z),blend:(u,v,x,z,e)=>(.13+.26*e)*ease(min(u,1-u,v*1.1,1.1-v*1.1)/.08),wet:-.4,bord:herbe})
 // L'allée des Tilleuls s'évase vers la piste de joute : deux ornières de charrette, et les bords rendus à l'herbe.
 const large=x=>mix(3.05,2.35,ease((-28.4-x)/6)),berge=v=>.97*side(v,.27)
 N.patch((u,v)=>{const x=mix(-17.4,-34.3,u);return [x,67+(v-.5)*2*large(x)]},22,12,{a:sable,wet:-.3,blend:(u,v)=>berge(v),c:(u,v,x,z)=>bords(berge(v),x,z),voie:(u,v,x,z)=>z-67+.18*sin(x*.31)})
 const rive=(u,v,z)=>max(.97*side(u,.24)*(u<.5?1:ease((abs(z-67)-1.2)/1.7)),.97*side(v,.07))
 N.patch(strip(-42.2,-34.2,55.2,80.8),12,26,{a:sable,bord:(x,z)=>x>-34.6&&abs(z-67)<1.7?sable:herbe,wet:-.3,blend:(u,v,x,z)=>rive(u,v,z),c:(u,v,x,z)=>bords(rive(u,v,z),x,z),voie:(u,v,x,z)=>abs(z-68)<11.5?x+36.6+.1*sin(z*.4):9})
})
// Bordures : ressaut des trottoirs, marches de la descente, bornes aux coins des façades.
quarter='sol'
if(layered)chantier(M=>{const r=dice(77)
 for(const s of [-1,1])for(let i=0;i<12;i++){const z=36.62+i*.862,x=mid(z+.42)+s*2.6;M.box(x,.026,z+.43,.17,.11,.835,pick([0xd9c3a2,0xcbb596,0xc4ab8c],floor(r(3))),10,{ry:slant(z+.42),skip:'u',soft:.5})}
 for(const s of [-1,1])for(const k of [0,1])M.box(mid(36.6)+s*(2.88+k*.4),.026,36.58,.39,.11,.17,k?0xcbb596:0xd9c3a2,10,{skip:'u',soft:.5})
 for(let i=0;i<12;i++){const x=17.9+i*1.02,y=ground(x,67),rz=Math.atan(ground(x+.5,67)-ground(x-.5,67));for(let k=0;k<4;k++)M.box(x,y-.027,65.42+k*1.053,.2,.09,1.03,pick([0xd4bd9b,0xc2aa8a,0xb7a58f],floor(r(3))),10,{rz,skip:'u',soft:.5})} // couchées dans la pente : le pied ne bute pas
 for(const [x,z] of [[-2.35,36.3],[2.35,36.3],[mid(49.9)-2.5,50.7],[mid(49.9)+2.5,50.7],[16.75,64.95],[16.75,69.05],[28.9,63.6],[28.9,70.4]])M.lathe(x,ground(x,z),z,[[.2,0],[.19,.22],[.15,.42],[.09,.52],[0,.55]],0xcdb795,10,9,{fade:.6})
},{cast:false})

// ---- La matière ---------------------------------------------------------------------------------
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
 // Teinte, mélange des deux matières par le relief, puis eau.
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
  // Usure et poussière à grande échelle : l'œil ne retrouve pas le carreau.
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
 // L'ombre des nuages passe sur les prés comme sur les collines ; l'air bleuit ce qui s'éloigne. En ville, rien ne change.
 air:`#ifdef PAYS
  outgoingLight=mix(lointain(outgoingLight*nuage(vPlace.xz),vPlace,.0026),outgoingLight,vRim);
  #else
  if(vPlan.x<-24.)outgoingLight*=mix(1.,nuage(vPlace.xz),smoothstep(-24.,-34.,vPlan.x));
  #endif
  #include <opaque_fragment>`,
 // La pente du relief, lue d'un point à son voisin, puis couchée sur le sol : ce que l'on monte vers l'est et vers le sud. Le miroir ne se cherche que là où il y a de l'eau, de la glace ou du mouillé.
 normal:`{vec2 px=dFdx(vPlace.xz),py=dFdy(vPlace.xz),d=ground0.d*(1.-pool);float det=px.x*py.y-px.y*py.x;vec3 flatN=normal;
   d=vec2(d.x*py.y-d.y*px.y,d.y*px.x-d.x*py.x)/(abs(det)>1e-9?det:1e-9);normal=normalize(normal-d.x*viewMatrix[0].xyz-d.y*viewMatrix[2].xyz);
   gleam=max(damp*.42*smoothstep(.2,.8,ground0.h),pool);
   if(gleam>.01){vec3 see=normalize(vViewPosition),n0=normal;
    if(pool>.002){vec2 rip=vec2(0.);
     if(calme<.99){float k=log2(max(loin,1.));rip=(textureLod(uSol,vec3(vPlan*.7+uTime*vec2(.021,.013),8.),k).rg-.5)*.055+(textureLod(uSol,vec3(vPlan*2.1-uTime*vec2(.03,.045),8.),k+1.6).ba-.5)*.03;} // l'eau ne ride que les flaques
     vec3 wave=normalize(flatN+rip.x*viewMatrix[0].xyz+rip.y*viewMatrix[2].xyz);n0=normalize(mix(normal,wave,pool));}
    float graze=1.-clamp(dot(see,n0),0.,1.),F=mix(.045+.5*pow(graze,5.),.05+.95*pow(graze,3.6),pool);
    mirror=echo(vPlace,(vec4(reflect(-see,n0),0.)*viewMatrix).xyz,mix(4.6,.6,pool))*F*gleam;diffuseColor.rgb*=1.-F*pool;normal=n0;}}`,
 // Les lampes s'ajoutent avant la teinte ; l'éclat ne se calcule que là où il y en a un.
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
// ---- Lecture des grains -------------------------------------------------------------------------
// Chaque fichier range quatre images grises côte à côte : clarté, mousse, numéro, relief. Un second fil les recompose (planches.js).
function loadSoils(){soils.layers=planches.image(soilPx,soilFiles.length,8);return planches.pile(soils.layers,soilFiles.map(nom=>'sol-'+nom+'.webp?v=48'),{vue:()=>{soils.left--},repos:24})}
quarter='sol'
// On pose toutes les nappes, on les taille l'une sur l'autre, on ferme les bords, puis on bâtit : un petit pas à la fois.
if(layered)works.push(()=>{
 const L=[],suite=g=>()=>{if(!g.next().done)works.unshift(suite(g))} // un travail long rend la main entre deux morceaux
 works.unshift(...[...soilWorks,...soils.dehors].map(f=>()=>{const N=new Nappe();N.pays=soils.dehors.includes(f);N.file=[];f(N);L.push(N);works.unshift(...N.file)}),()=>works.unshift(...L.flatMap(N=>N.lots.map(p=>suite(tailler(N,L,p)))),suite(coudre(L)),...L.map(N=>()=>{
  N.I=N.lots.flatMap(p=>p.F);const m=new T.Mesh(N.geometry(),N.pays?soils.peau??=soilMaterial(true):soils.skin??=soilMaterial());m.receiveShadow=true;Object.assign(m.userData,{scenery:true,q:'sol',pays:N.pays});soils.sheets.push(m)
 })))
})
if(layered&&typeof Image==='function'&&typeof document.createElement==='function')later(loadSoils,500)

// ---- Le reflet des façades ----------------------------------------------------------------------
// Une petite vue circulaire, prise au milieu du quartier : une face par image, seulement quand la lumière ou le quartier change.
const echoes={rt:null,cube:null,face:-1,spot:null,dusk:-9,night:-9,places:{ // centre, hauteur de l'œil, rayon, et les quartiers dont les façades s'y reflètent
 place:{x:0,z:67,y:1.5,r:18.5,see:'pont hotel coeur est ouest nord sud'},quai:{x:31.4,z:66,y:0,r:15,see:'quai front large mer fond'},rue:{x:mid(43.5),z:43.5,y:1.3,r:3.6,see:'arene rue pont coeur'},parvis:{x:0,z:33.4,y:1.4,r:8.5,see:'arene rue'}}}
const echoSpot=()=>{const {place,quai,rue,parvis}=echoes.places;return here.x<-20?null:here.x>21?quai:here.z<36.6?parvis:here.z<51.4&&abs(here.x)<5?rue:place}
const echoed=4 // seules les façades, le ciel et les lampes portent ce calque : ni l'arène ni le pays ne se redessinent ici
function seekEcho(){
 if(!soils.laid||!roam.active||!outside||roomNow||R.info===undefined||typeof aisance==='object'&&aisance.voile&&aisance.file.length)return // sous le voile, le reflet attend que les matières soient prêtes
 const spot=echoSpot();if(!spot||echoes.face<0&&spot===echoes.spot&&abs(lens.dusk-echoes.dusk)<.09&&abs((lens.night||0)-echoes.night)<.12)return
 if(!echoes.rt){echoes.rt=new T.WebGLCubeRenderTarget(192,{generateMipmaps:true,minFilter:T.LinearMipmapLinearFilter,colorSpace:T.SRGBColorSpace});echoes.cube=new T.CubeCamera(.4,96,echoes.rt);for(const c of echoes.cube.children)c.layers.set(echoed)}
 const {rt,cube}=echoes;if(typeof peep==='object')peep.on=false
 if(echoes.face<0){Object.assign(echoes,{face:0,spot,dusk:lens.dusk,night:lens.night||0});const w=toWorld(spot.x,spot.z);cube.position.set(w.x,spot.y,w.z);if(cube.coordinateSystem!==R.coordinateSystem){cube.coordinateSystem=R.coordinateSystem;cube.updateCoordinateSystem()}cube.updateMatrixWorld()
  for(const o of town.children)if(o.userData.q)o.traverse(q=>q.layers.enable(echoed));backdrop.traverse(o=>o.layers.enable(echoed));world.traverse(o=>{if(o.isLight)o.layers.enable(echoed)})}
 // On cache ce qui bouge et le sol lui-même ; tout reprend sa place aussitôt.
 const on=new Set(echoes.spot.see.split(' ')),kept=town.children.map(o=>o.visible),roots=[a.root,b.root,a.shadow,b.shadow].filter(Boolean),was=roots.map(o=>o.visible),auto=R.shadowMap.autoUpdate
 for(const o of town.children){o.visible=on.has(o.userData.q);if(o.visible)o.layers.enable(echoed)}for(const o of soils.sheets)o.visible=false;for(const o of roots)o.visible=false
 R.shadowMap.autoUpdate=false;const mips=rt.texture.generateMipmaps;rt.texture.generateMipmaps=mips&&echoes.face===5
 R.setRenderTarget(rt,echoes.face);R.render(world,cube.children[echoes.face]);R.setRenderTarget(null)
 rt.texture.generateMipmaps=mips;R.shadowMap.autoUpdate=auto;town.children.forEach((o,i)=>o.visible=kept[i]);roots.forEach((o,i)=>o.visible=was[i])
 if(++echoes.face>5){echoes.face=-1;const w=toWorld(echoes.spot.x,echoes.spot.z);soils.uniforms.uEcho.value=rt.texture;soils.uniforms.uSpot.value.set(w.x,echoes.spot.y,w.z,echoes.spot.r)}
}
// Les nouveaux sols prennent la place des anciens, entiers ou découpés, dès que leurs images sont là : au menu si la ville est déjà bâtie (aisance.js), sinon en y entrant.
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
// Les magasins du môle. Derrière les grandes portes ouvertes, une vraie réserve : des tonneaux couchés, des toiles roulées, des cordages, deux lampes à huile qui ne s'éteignent
// jamais, et un escalier de charpentier qui monte au grenier, le pied dégagé. Ce que l'on voit de la rue est ce que l'on trouve dedans : la pièce où l'on marche (reserves.js)
// reprend ces formes-ci, une par une, sans en refaire aucune.
// Repère d'un magasin : celui de sa façade (batisse.js), la rue du côté de -z. La réserve a le sien : x compté du milieu de la porte, z vers le fond.
// d : le mur de droite, celui de l'escalier ; g : le mur de gauche ; haut : le dessous du plancher ; etage : le dessus. La trémie est le trou du plancher, au-dessus de l'escalier.
const magasin11={demi:1.15,naissance:2.03,fleche:.50,mur:.36,haut:2.76,etage:2.97,fond:5.20,d:-1.86,g:3.30,tremie:{x:-.50,z0:1.50,z1:4.26},escalier:{x0:-1.76,x1:-.62,z:1.50,n:13,pas:.23},
 lampes:[[.92,2.30,2.05,1.3],[2.42,2.10,3.45,1.0]],vues:{}} // la trémie s'ouvre dès la première marche : un cimier y passe ; vues : pour chaque magasin, sa forme dans la rue et les lots qui la composent
{const m=magasin11,E=m.escalier;m.R=(m.demi**2+m.fleche**2)/(2*m.fleche);m.angle=Math.asin(m.demi/m.R);m.centre=m.naissance+m.fleche-m.R
 E.h=(m.etage-.05)/E.n;E.k=E.h/E.pas;E.fin=E.z+E.pas*(E.n-1);m.montee=z=>clamp(.05+E.h+(z-E.z)*E.k,.05,m.etage)} // montee : la hauteur du pied, sur la ligne des nez de marche
// Le vide d'une porte sous un arc surbaissé, en volume (creuser8, seuils.js).
const vide11=(dx,za,zb,jeu=.02)=>{const {demi,R,angle,centre}=magasin11,L=[[1,0,0,demi+jeu-dx],[-1,0,0,demi+jeu+dx],[0,1,0,.02],[0,0,1,-za],[0,0,-1,zb]],n=10;for(let i=0;i<n;i++){const v=-angle+2*angle*(i+.5)/n,s=sin(v),c=cos(v);L.push([-s,-c,0,(R+jeu)*cos(angle/n)+c*centre+s*dx])}return L}
// La réserve elle-même, puis la trémie à travers le plancher de l'étage (y : ses deux faces) : ce qu'il faut ôter du plein de la maison.
const salle11=dx=>{const m=magasin11;return [[1,0,0,-m.d+.02-dx],[-1,0,0,m.g+.02+dx],[0,1,0,.02],[0,-1,0,m.haut+.02],[0,0,1,-m.mur],[0,0,-1,m.fond+.02]]},passage11=(dx,y0,y1)=>{const m=magasin11;return [[1,0,0,-m.d+.02-dx],[-1,0,0,.42+dx],[0,1,0,-y0],[0,-1,0,y1],[0,0,1,-m.tremie.z0+.1],[0,0,-1,m.fond+.02]]}
// Une paroi fine : ses points sont assez serrés pour que la lampe s'y dégrade, et la matière court d'un bout à l'autre sans couture. P(u,v) : le point ; n : la normale.
function paroi11(M,P,nu,nv,n,c,layer,uv){M.color(c);const f=M.n;for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++){const p=P(i/nu,j/nv);M.vert(...p,...n,...uv(p),layer)}
 const q=k=>[M.P[k*3],M.P[k*3+1],M.P[k*3+2]],A=q(f),B=q(f+1),C=q(f+nu+1),N=[0,1,2].map(i=>M.N[f*3+i]),x=[0,1,2].map(i=>B[i]-A[i]),y=[0,1,2].map(i=>C[i]-A[i]),sens=(x[1]*y[2]-x[2]*y[1])*N[0]+(x[2]*y[0]-x[0]*y[2])*N[1]+(x[0]*y[1]-x[1]*y[0])*N[2]>0
 for(let j=0;j<nv;j++)for(let i=0;i<nu;i++){const a=f+j*(nu+1)+i,b=a+1,d=a+nu+1,e=d+1;sens?(M.tri(a,b,e),M.tri(a,e,d)):(M.tri(a,e,b),M.tri(a,d,e))}}
// Une nappe libre : toile, sel, voile. P(u,v) rend le point, la normale vient de la forme elle-même (u vers v, main droite). bandes : des lés de deux couleurs, le long de u.
function nappe11(M,P,nu,nv,c,layer=9,{deux=false,uv=(u,v,p)=>[p[0],p[2]],k=()=>1,sway=0,bandes=0,c2=c}={}){
 const e=2e-3,N=(u,v)=>{const a=P(min(1,u+e),v),b=P(max(0,u-e),v),p=P(u,min(1,v+e)),q=P(u,max(0,v-e)),x=[0,1,2].map(i=>a[i]-b[i]),y=[0,1,2].map(i=>p[i]-q[i]);return [x[1]*y[2]-x[2]*y[1],x[2]*y[0]-x[0]*y[2],x[0]*y[1]-x[1]*y[0]]}
 for(let b=0;b<max(1,bandes);b++){const u0=bandes?b/bandes:0,u1=bandes?(b+1)/bandes:1;M.color(b%2?c2:c);for(const f of deux?[1,-1]:[1]){const q=M.n;for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++){const u=mix(u0,u1,i/nu),v=j/nv,p=P(u,v);M.vert(...p,...N(u,v).map(x=>x*f),...uv(u,v,p),layer,sway*v,0,k(u,v))}
  for(let j=0;j<nv;j++)for(let i=0;i<nu;i++){const a=q+j*(nu+1)+i,d=a+nu+1;f>0?(M.tri(a,a+1,d+1),M.tri(a,d+1,d)):(M.tri(a,d+1,a+1),M.tri(a,d,d+1))}}}}
// La lampe éclaire ce qui a été posé depuis « de » : clarté et tiédeur selon la distance et l'orientation, une lueur propre pour que rien ne tombe dans le noir, la nuit non plus.
function eclairer11(M,de,lampes,{fond=.30,force=1}={}){
 const L=lampes.map(([x,y,z,k=1])=>({...M.point(x,y,z),k}));for(let i=de;i<M.n;i++){const j=i*3;if(M.F[i*2+1])continue
  let e=0;for(const l of L){const dx=l.x-M.P[j],dy=l.y-M.P[j+1],dz=l.z-M.P[j+2],d=hypot(dx,dy,dz)||1e-3,c=(dx*M.N[j]+dy*M.N[j+1]+dz*M.N[j+2])/d;e+=l.k*clamp(.35+.65*c)/(1+(d/1.05)**2)}
  const k=(fond+1.25*e)*force,q=min(1,e*1.5);M.K[j]*=k*(1+.12*q);M.K[j+1]*=k*(1-.03*q);M.K[j+2]*=k*(1-.26*q);M.F[i*2+1]=-(.06+.95*min(1,e*1.1))}
}
// ---- Ce que l'on y range --------------------------------------------------------------------------
// Une futaille couchée, le fond tourné vers la porte : douelles, cercles, jable, bonde.
function futaille11(M,x,y,z,r=.30,L=.78,c=0xa8703f){M.at(x,y,z,0,()=>{const n=12,P=[[r*.80,-L/2],[r*.96,-L*.22],[r,0],[r*.96,L*.22],[r*.80,L/2]];for(let i=0;i<n;i++)M.lathe(0,0,0,P,mixColor(c,i%3?0x6a4027:0xd9a05c,.10+.10*(i*5%4)),3,1,{from:tau*(i+.03)/n,arc:tau*.94/n});M.lathe(0,0,0,[[r*.77,-L/2+.03],[r*.97,0],[r*.77,L/2-.03]],0x2f1c10,0,n)
 for(const k of [-.40,-.20,.20,.40]){const b=r*(1-.20*(k*2)**2);M.lathe(0,k*L,0,[[b+.004,-.024],[b+.016,0],[b+.004,.024]],iron,0,n)}
 M.disc(0,-L/2+.045,0,r*.79,mixColor(c,0x5a3420,.25),11,n,-1);M.disc(0,L/2-.045,0,r*.79,mixColor(c,0x5a3420,.30),11,n,1);M.lathe(0,0,0,[[r*.79,-L/2+.046],[r*.798,-L/2]],mixColor(c,0x4a2a18,.35),3,n);M.box(0,-L/2+.028,0,r*1.30,.03,.075,mixColor(c,0x4a2a18,.4),3);M.cyl(0,-L/2+.0,r*.42,.024,.032,.10,0x5a3420,3,6)},{rx:PI/2})}
// Un cordage : deux torons qui s'enroulent l'un sur l'autre le long d'une ligne de points. e : son épaisseur ; tors : combien de tours par mètre.
function cordage11(M,P,e,c,tors=9,cotes=5){const N=P.length;let l=0;const L=P.map((p,i)=>l+=i?hypot(p[0]-P[i-1][0],p[1]-P[i-1][1],p[2]-P[i-1][2]):0);for(const k of [0,PI])M.strand(P.map((p,i)=>{const a=P[max(0,i-1)],b=P[min(N-1,i+1)];let t=[b[0]-a[0],b[1]-a[1],b[2]-a[2]];const n=hypot(...t)||1;t=t.map(v=>v/n);const h=abs(t[1])>.8?[1,0,0]:[0,1,0];let u=[t[1]*h[2]-t[2]*h[1],t[2]*h[0]-t[0]*h[2],t[0]*h[1]-t[1]*h[0]];const m=hypot(...u)||1;u=u.map(v=>v/m);const w=[t[1]*u[2]-t[2]*u[1],t[2]*u[0]-t[0]*u[2],t[0]*u[1]-t[1]*u[0]],q=L[i]*tors*tau+k,s=e*.42*sin(q),o=e*.42*cos(q);return [p[0]+u[0]*s+w[0]*o,p[1]+u[1]*s+w[1]*o,p[2]+u[2]*s+w[2]*o]}),()=>e*.62,k?mixColor(c,0x6a4a28,.28):c,9,cotes)}
// Une ligne souple qui passe par quelques points.
const souple11=(P,n)=>new T.CatmullRomCurve3(P.map(p=>new T.Vector3(...p))).getPoints(n).map(v=>[v.x,v.y,v.z])
// Le cordage lové au bord du quai ou sur un pont : quatre tours empilés, un peu de travers, et le bout qui file vers l'intérieur. ry : la direction du bout, 0 vers +x et +z.
function lovage11(M,x,y,z,r=.27,c=0xc9ab74,tours=4,ry=0){M.at(x,y,z,ry,()=>{const e=r*.128,n=12,P=[];for(let i=0;i<=n*tours;i++){const v=tau*i/n,q=r*(1-.05*sin(v*.31+x)-.035*i/n/tours);P.push([q*sin(v),e*.95+i/n*e*1.66,q*cos(v)])}const h=P.at(-1)[1];P.push(...souple11([P.at(-1),[r*.46,h-.004,r*1.12],[r*.84,h*.50,r*1.27],[r*1.10,e*1.0,r*1.30],[r*1.42,e*.95,r*1.16],[r*1.86,e*.95,r*1.20]],11).slice(1));cordage11(M,P,e,c,1.5/r,4)
 M.lathe(r*1.86,e*.95,r*1.20,[[0,-e*.5],[e*1.08,-e*.5],[e*1.16,0],[e*1.08,e*.9],[0,e*.9]],0x8a5a34,9,6,{rz:PI/2})})}
// Une glène : les tours s'empilent sur une palette, le dernier retombe et traîne un peu. On reconnaît un cordage avant même de le regarder.
function glene11(M,x,y,z,r=.27,c=0xd2b277,tours=5,ry=0){M.at(x,y,z,ry,()=>{const e=.034,n=15;for(const k of [-1,0,1])M.box(k*r*.72,.050,0,r*.46,.030,r*2.35,0xb98350,3);for(const k of [-1,1])M.box(0,.018,k*r*.80,r*2.2,.036,.075,0x8a5a34,3)
 const P=[];for(let i=0;i<=n*tours;i++){const v=tau*i/n,q=r*(1-.05*sin(v*.31));P.push([q*sin(v),.066+e+i/n*e*1.86,q*cos(v)])}const h=P.at(-1)[1];P.push(...souple11([P.at(-1),[r*.10+.06,h+.03,r*1.02],[r*.42,h-.02,r*1.20],[r*.66,h*.55,r*1.30],[r*.80,.10,r*1.34],[r*1.10,.040,r*1.46],[r*1.52,.036,r*1.40]],14).slice(1));cordage11(M,P,e,c,6)
 M.lathe(P.at(-1)[0],P.at(-1)[1],P.at(-1)[2],[[.030,-.03],[.038,0],[.030,.03]],0x8a5a34,9,6,{rz:PI/2})})}
// La même, pendue à sa cheville : des boucles longues, serrées au col par quatre tours, et le bout qui pend.
function pendue11(M,x,y,z,s=1,c=0xd2b277){M.at(x,y,z,0,()=>{M.cyl(0,.035,.045,.020,.026,.20,0x5a3420,3,6,{rx:PI/2});M.ball(0,.035,-.060,.030,.030,.022,0x5a3420,3,6);const e=.026,P=[];for(let k=0;k<3;k++)for(let i=0;i<16;i++){const v=tau*(k+i/16),a=.115+.020*k,q=cos(v);P.push([a*sin(v)*(1-.42*max(0,q)),-.30+.33*q-(q<0?.03*k:0),-.018-.030*k+.012*sin(v*.5)])}cordage11(M,P,e,c,7)
 const W9=[];for(let i=0;i<=26;i++){const v=tau*i/8;W9.push([.082*sin(v),-.115-i*.0105,-.050-.058*cos(v)])}W9.push([.095,-.42,-.115],[.130,-.56,-.10],[.118,-.72,-.09],[.135,-.80,-.10]);cordage11(M,W9,e*.86,mixColor(c,0xffffff,.12),7)},{s})}
// Un fût debout, son fond un peu creux ; un baquet de poissons sur leur lit d'algues.
const douelles11=(M,P,q,c=0xa8703f)=>{for(let i=0;i<q;i++)M.lathe(0,0,0,P,mixColor(c,i%3?0x6a4027:0xd9a05c,.10+.10*(i*5%4)),3,1,{from:tau*(i+.03)/q,arc:tau*.94/q})}
function fut11(M,x,y,z,s=1,ry=0){M.at(x,y,z,ry,()=>{const q=12;douelles11(M,[[.24,0],[.29,.20],[.30,.36],[.29,.52],[.24,.72]],q);M.disc(0,.70,0,.238,0x8f5a34,11,q);M.lathe(0,0,0,[[.234,.722],[.236,.698]],0x5a3420,3,q);M.lathe(0,0,0,[[.225,.01],[.288,.36],[.225,.70]],0x2f1c10,0,q);for(const [y,b] of [[.08,.262],[.24,.296],[.48,.296],[.64,.262]])M.lathe(0,y,0,[[b-.002,-.022],[b+.012,0],[b-.002,.022]],iron,0,q)},{s})}
function baquet11(M,x,z){M.at(x,.05,z,0,()=>{const q=12;douelles11(M,[[.26,0],[.33,.40]],q);M.lathe(0,0,0,[[.310,.40],[.245,.02]],0x5a3420,3,q);M.lathe(0,0,0,[[.250,.02],[.316,.395]],0x2f1c10,0,q);M.lathe(0,.400,0,[[.330,0],[.306,0]],0x8a5a34,3,q);for(const [y,b] of [[.09,.283],[.31,.322]])M.lathe(0,y,0,[[b-.004,-.022],[b+.010,0],[b+.004,.022]],iron,0,q);M.disc(0,.30,0,.305,0x3f5a34,6,q);for(let i=0;i<9;i++){const v=i*2.4,q9=.04+.020*i;couche9(M,['maquereau','bar','dorade'][i%3],q9*sin(v),.315+.018*(i%3),q9*cos(v),v+1.2,.34)}})}
function caisse11(M,x,y,z,s=.5,ry=0,c=0xb07a48){M.at(x,y,z,ry,()=>{M.box(0,s/2,0,s*.94,s*.94,s*.94,c,11,{skip:'u'});for(const a of [-1,1]){M.box(a*s*.45,s/2,-s*.475,s*.11,s,s*.05,0x7d5030,3,{skip:'b'});M.box(0,s*(.5+a*.445),-s*.48,s*.80,s*.11,s*.05,0x7d5030,3,{skip:'blr'});M.box(s*.475*a,s*.945,0,s*.05,s*.11,s*.9,0x7d5030,3,{skip:'u'})}M.box(0,s/2,-s*.482,s*.10,s*1.06,s*.04,0x7d5030,3,{rz:.80,skip:'b'})})}
function sac11(M,x,y,z,s=1,c=0xd9bf8e,ry=0,k=0){M.at(x,y,z,ry,()=>{M.lathe(0,0,0,[[.17,0],[.25,.07],[.265,.22],[.21,.40],[.085,.50],[.075,.54],[.13,.62],[.10,.63]],c,9,9,{sx:1.12});M.lathe(0,.515,0,[[.082,-.018],[.098,0],[.082,.018]],0x8a5a34,0,7)},{s,rz:k})}
// La lampe à huile : une coupelle de laiton pendue à trois chaînes, sa flamme et le halo sur la poutre.
function lampe11(M,x,y,z,haut){M.at(x,y,z,0,()=>{M.cyl(0,.26+(haut-y-.26)/2,0,.007,.007,haut-y-.26,iron,0,4);for(let i=0;i<3;i++){const a=i*tau/3+.4;M.strand([[0,.27,0],[.115*sin(a),.03,.115*cos(a)]],()=>.005,brass,0,3)}M.lathe(0,-.07,0,[[0,-.03],[.05,-.02],[.11,.03],[.135,.09],[.125,.10],[.10,.06]],brass,0,11);M.disc(0,.012,0,.105,0xc98a2c,0,9,1,{glow:-.8})
 M.lathe(0,.015,0,[[.018,0],[.036,.035],[.030,.08],[.012,.13],[0,.17]],0xffd27a,0,7,{glow:-2.4});M.lathe(0,.02,0,[[.010,0],[.018,.03],[0,.085]],0xffffff,0,5,{glow:-2.2})})}
// L'escalier du grenier, d'équerre avec la porte : une pierre de départ, deux limons épais où s'emboîtent des marches pleines, une main courante sur ses balustres tournés, un
// poteau en bas, un poteau en haut. Il passe par la trémie et finit contre le plancher de l'étage. Rien devant le pied ; dessous, un placard de planches.
function escalier11(M){
 const {etage,haut,fond:Z,d,g,tremie:T9,escalier:{x0,x1,z,n,pas,h,k,fin:zf}}=magasin11,sol=.05,a=atan2(h,pas),nez=u=>sol+h+(u-z)*k,xm=(x0+x1)/2,chene=0xbb8448,fonce=0x86552e,long=u=>u/cos(a)
 M.box(xm+.03,sol+.035,z+.02,x1-x0+.30,.07,.34,0xd2bd98,10,{skip:'u',soft:.12}) // la pierre de départ
 for(let i=0;i<n-1;i++){const y=sol+h*(i+1),q=z+pas*i;M.box(xm,y-.030,q+pas/2-.018,x1-x0-.05,.060,pas+.050,mixColor(chene,i%3?0x9a6636:0xe0ac68,.16+.10*(i*5%3)),3);M.cyl(xm,y-.030,q-.042,.030,.030,x1-x0-.06,mixColor(chene,0xe8bc80,.35),3,8,{rz:PI/2,flat:true})
  M.box(xm,y-.060-(h-.060)/2,q+.030,x1-x0-.06,h-.056,.030,0xa06c3c,11,{skip:'btulr'})
  for(const v of [-.045,.055])M.box(x1+.052,y-.034,q+pas/2-.02+v,.020,.050,.062,mixColor(chene,0xe8bc80,.25),3,{skip:'l'})} // les tenons traversent le limon : on les compte du dehors
 {const i0=M.idx.length,L=long(zf-z)-.04,c=(z+zf)/2,o=.10,p=.22;for(const x of [x0,x1])M.box(x,nez(c)-o*cos(a)-.02-p*sin(a),c+o*sin(a)+.02-p*cos(a),.095,.30,L+2*p,fonce,3,{rx:-a});creuser8(M,i0,[[0,-1,0,sol+.071]]);creuser8(M,i0,[[0,0,-1,z-.06]]) // le pied des limons se taille à plat sur la pierre, d'aplomb derrière le poteau
  craft.face(M,[[x0-.047,sol+.07,z-.06],[x0+.047,sol+.07,z-.06],[x0+.047,nez(z-.06)+.030,z-.06],[x0-.047,nez(z-.06)+.030,z-.06]],[0,0,-1],fonce,3)}
 // Le nez du plancher où l'on arrive.
 M.box((d+T9.x)/2,(haut+etage)/2,(zf+Z)/2,T9.x-d,etage-haut+.0,Z-zf,0x8a5a34,3,{skip:'b'});M.box((d+T9.x)/2,etage-.028,zf-.012,T9.x-d,.056,.07,mixColor(chene,0xe8bc80,.3),3)
 // Poteaux, main courante, balustres.
 const pot=(q,y0,y1)=>{M.box(x1,(y0+y1)/2,q,.125,y1-y0,.125,fonce,3);for(const y of [y0+.10,y1-.16])M.box(x1,y,q,.150,.045,.150,mixColor(fonce,0xd9a05c,.35),3);M.box(x1,y1+.014,q,.165,.040,.165,mixColor(fonce,0xd9a05c,.35),3);M.lathe(x1,y1+.034,q,[[.034,0],[.030,.020],[.066,.062],[.074,.100],[.054,.146],[0,.168]],chene,3,10)}
 pot(z-.075,sol,nez(z)+.80);pot(zf+.03,etage-.30,etage+.96);{const u0=z-.075,u1=zf+.03,c=(u0+u1)/2,L=long(u1-u0)-.10;M.box(x1,nez(c)+.80,c,.082,.058,L,chene,3,{rx:-a});M.box(x1,nez(c)+.752,c,.048,.040,L,fonce,3,{rx:-a})}
 for(let i=0;i<n-1;i++){const q=z+pas*(i+.36),y=nez(q)+.045,l=.735;M.lathe(x1,y,q,[[.027,-.03],[.027,.10],[.015,.125],[.031,.235],[.022,.40],[.013,.55],[.024,.605],[.024,l]],i%2?0xd3a266:0xc99658,3,7)}
 // Sous le limon : des planches debout, et la petite porte du placard.
 const bas=u=>min(haut,nez(u)-long(.245)),N=16,u0=z+.17,w=(Z-u0)/N;for(let i=0;i<N;i++){const p=u0+w*i+.004,q=p+w-.008,c=mixColor(0xa8703c,i%3?0x7a4a26:0xd9a05c,.10+.10*(i*7%4));craft.face(M,[[x1+.018,sol,p],[x1+.018,sol,q],[x1+.018,max(sol,bas(q)),q],[x1+.018,max(sol,bas(p)),p]],[1,0,0],c,11,[.72,.72,1,1])}craft.face(M,[[x1+.008,sol,u0],[x1+.008,sol,Z],[x1+.008,haut,Z],[x1+.008,bas(u0)+.1,u0]],[1,0,0],0x2a1a10,0)
 M.at(x1+.022,0,4.10,-PI/2,()=>{M.box(0,.72,-.016,.60,1.30,.034,0x8f5c30,11,{skip:'b'});for(const y of [.30,1.14]){M.box(0,y,-.044,.56,.095,.026,0x6f4524,3,{skip:'b'});M.box(-.12,y,-.062,.32,.045,.012,iron,0,{skip:'b'})}M.lathe(.21,.74,-.052,[[.030,-.008],[.044,0],[.030,.008]],brass,0,9,{rx:PI/2})})
 // De la pièce, quand le mur s'efface devant l'œil, l'escalier montre son autre joue et son bout : des planches aussi.
 for(let i=0;i<9;i++){const p=mix(u0,Z,i/9)+.004,q=mix(u0,Z,(i+1)/9)-.004,c=mixColor(0xa8703c,i%3?0x7a4a26:0xd9a05c,.10+.10*(i*7%4));craft.face(M,[[d+.012,sol,p],[d+.012,sol,q],[d+.012,max(sol,bas(q)),q],[d+.012,max(sol,bas(p)),p]],[-1,0,0],c,11,[.72,.72,1,1])}
 craft.face(M,[[d,sol,Z-.006],[x1+.02,sol,Z-.006],[x1+.02,haut,Z-.006],[d,haut,Z-.006]],[0,0,1],0x8a5c34,11,[.72,.72,1,1])
}
// La trémie : deux fortes solives en bordent le trou. Elles vont avec le plancher : quand l'œil passe au-dessus de lui, rien ne barre plus la montée.
function chevetre11(M){const {haut,fond:Z,d,tremie:T9}=magasin11;M.box(T9.x+.05,haut+.045,(T9.z0+Z)/2-.06,.17,.27,Z-T9.z0+.12,0x7a4e2e,3,{skip:'b'});M.box((d+T9.x)/2,haut+.045,T9.z0-.06,T9.x-d+.02,.27,.17,0x7a4e2e,3)}
// L'étage, que l'on aperçoit par la trémie : ses murs crépis, sa charpente, une lueur chaude.
function cage11(M){
 const {etage,haut,fond:Z,d,tremie:T9}=magasin11,y1=5.10;paroi11(M,(u,v)=>[mix(d,.40,u),mix(haut,y1,v),Z],4,3,[0,0,-1],0xe6cfa2,1,p=>[-p[0],p[1]]);paroi11(M,(u,v)=>[d,mix(haut,y1,v),mix(T9.z0-.1,Z,u)],3,3,[1,0,0],0xe6cfa2,1,p=>[p[2],p[1]]);paroi11(M,(u,v)=>[.40,mix(etage,y1,v),mix(T9.z0-.1,Z,u)],3,2,[-1,0,0],0xdcc294,1,p=>[-p[2],p[1]]);paroi11(M,(u,v)=>[mix(d,.40,u),y1,mix(T9.z0-.1,Z,v)],2,2,[0,-1,0],0x7a5030,11,p=>[p[2],p[0]])
 for(const x of [d+.10,T9.x+.42])M.box(x,(etage+y1)/2,Z-.05,.13,y1-etage,.10,0x7a4e2e,3,{skip:'btu'});M.box((d+.4)/2,etage+.86,Z-.05,.4-d,.12,.10,0x7a4e2e,3,{skip:'blr'})
}
// Une toile roulée, vue par le bout : on compte ses tours.
function rouleau11(M,x,y,z,q,L,c){M.at(x,y,z,.4*x,()=>{const d=-L/2;M.lathe(0,0,0,[[q*.98,d+.012],[q,d+.05],[q*1.03,0],[q,-d]],c,9,12);for(const [a,b,k] of [[1,.80,0],[.78,.56,.16],[.54,.32,.05],[.30,0,.30]])M.lathe(0,0,0,[[q*b,d+(k?.018:.008)],[q*a,d+.006]],mixColor(c,0x4a3424,k+.06),9,12);for(const k of [-.26,.10])M.lathe(0,k*L*1.6,0,[[q*1.03,-.016],[q*1.08,0],[q*1.03,.016]],0x7a5a3a,9,9)},{rx:PI/2})}
// ---- Le métier de chacun --------------------------------------------------------------------------
// Le saloir : une longue auge sur ses tréteaux, le sel en tas qui brille un peu, des poissons à demi couverts, une pelle plantée dedans. Il court le long de z.
function saloir11(M,x,z,L=1.78){M.at(x,.05,z,0,()=>{const w=.64,t9=.045,c=0xa97445
 for(const q of [-1,1]){for(const s of [-1,1])M.box(s*(w/2-.09),.23,q*(L/2-.24),.085,.47,.085,0x7a4e2e,3,{skip:'u',rz:s*.09});M.box(0,.17,q*(L/2-.24),w-.14,.06,.05,0x7a4e2e,3,{skip:'lr'})}M.box(0,.17,0,.05,.05,L-.44,0x7a4e2e,3,{skip:'fb'})
 for(let j=0;j<2;j++){for(const s of [-1,1])M.box(s*(w/2-t9/2),.535+j*.162,0,t9,.156,L,mixColor(c,j?0xd9a05c:0x6a4027,.16+.05*s),3);for(const q of [-1,1])M.box(0,.535+j*.162,q*(L/2-.10),w-2*t9,.156,t9,mixColor(c,j?0x6a4027:0xd9a05c,.14),3)}M.box(0,.455,0,w-.02,.04,L-.04,0x7a4e2e,3,{skip:'t'})
 for(const q of [-.34,.34])for(const s of [-1,1])M.box(s*(w/2+.006),.615,q*L,.016,.335,.055,iron,0)
 nappe11(M,(u,v)=>{const X=mix(-w/2+t9,w/2-t9,v),Z=mix(-L/2+.12,L/2-.12,u),b=min(u*2.4,(1-u)*2.4,v,1-v);return [X,.665+.09*ease(clamp(b*3.2))+.016*sin(X*21+Z*6)*cos(Z*15-X*4)+.05*Math.exp(-((Z+.42)**2+X*X)*14),Z]},24,8,0xf4f0e6,0,{k:(u,v)=>.90+.10*sin(u*61)*sin(v*23)})
 for(const [id,X,Z,v,l,y] of [['bar',-.05,.02,.30,.44,.755],['dorade',.10,.30,2.5,.36,.75],['maquereau',-.10,.50,-.5,.40,.75],['bar',.06,-.30,2.7,.40,.765],['maquereau',-.02,-.62,.9,.38,.72]])couche9(M,id,X,y,Z,v,l,{rz:.10})
 M.at(.12,.78,-.46,.6,()=>{M.cyl(0,.36,0,.017,.019,.72,0xb98a58,3,6);M.cyl(0,.73,0,.018,.018,.13,0x8a5a34,3,6,{rz:PI/2});M.box(0,-.03,0,.17,.20,.022,0xc99a62,3)},{rx:-.42,rz:.16})})}
// L'établi du voilier : la voile que l'on coud y repose et retombe devant en plis ; fil, ciseaux, paumelle, cire. Il court le long de z, le mur du côté de +x.
function etabliVoile11(M,x,z,L=2.05){M.at(x,.05,z,0,()=>{const w=.68,h=.80
 for(const q of [-1,1]){for(const s of [-1,1])M.box(s*(w/2-.07),h/2-.02,q*(L/2-.16),.085,h-.06,.085,0x7a4e2e,3,{skip:'u'});M.box(0,.20,q*(L/2-.16),w-.16,.07,.06,0x7a4e2e,3,{skip:'lr'})}M.box(.02,.20,0,.06,.06,L-.36,0x7a4e2e,3,{skip:'fb'});M.box(0,h-.03,0,w,.055,L,0xa9713f,3);M.box(.02,h-.09,0,w-.12,.07,L-.14,0x8a5a34,3,{skip:'t'})
 // La toile : à plat sur la planche, l'arête arrondie, puis les plis qui s'ouvrent en descendant.
 const P=(u,v)=>{const Z=mix(L*.36,-L*.40,u),q=clamp(v/.42),r=clamp((v-.42)/.58),pli=.050*r*sin(Z*15.5+.6)+.022*r*sin(Z*31),b=.018*ease(clamp(v/.42))*sin(Z*9)*cos(v*17);return v<.42?[mix(.17,-w/2-.012,q),h+.012+.012*sin(Z*7+q*3)*(1-q)+b,Z]:[-w/2-.016-.055*ease(clamp(r*1.4))-abs(pli)*.4+pli*.7,h+.006-(h-.13)*r*r**.12,Z+.05*r*(Z>0?1:-.6)]}
 nappe11(M,P,3,16,0xf4e8cc,9,{bandes:9,c2:0xc9553c,uv:(u,v)=>[u*L*.76,v*1.2],k:(u,v)=>v<.42?1:.94-.14*sin(mix(L*.36,-L*.40,u)*15.5+2.2)})
 M.strand(Array.from({length:17},(_,i)=>{const p=P(i/16,.999);return [p[0]-.004,p[1],p[2]]}),()=>.012,0xd9bf8e,9,5) // la ralingue, cousue au bord
 for(const [X,Z,c] of [[.24,.66,0xf6ead0],[.25,.52,0xc9553c],[.15,.60,0x2f7391]]){M.lathe(X,h,Z,[[.036,0],[.040,.012],[.024,.024],[.030,.07],[.024,.115],[.040,.128],[.036,.14]],0xb98350,3,8);M.lathe(X,h,Z,[[.026,.022],[.036,.045],[.036,.095],[.026,.118]],c,9,8)}
 M.at(.16,h+.022,-.86,.5,()=>{for(const s of [-1,1]){M.box(s*.028,0,-.10,.026,.010,.24,0x9fb2cc,0,{ry:s*.16});M.lathe(s*.055,0,.09,[[.026,-.007],[.036,-.007],[.036,.007],[.026,.007]],0x55505a,0,8)}M.ball(0,.006,0,.014,.010,.014,brass,0,6)});M.at(-.12,h+.03,.16,.9,()=>{M.lathe(0,0,0,[[.040,-.020],[.052,-.024],[.054,.024],[.040,.020]],0x8a5a34,9,10,{sz:1.35});M.ball(0,.0,-.066,.026,.014,.022,0x9fb2cc,0,7)});M.ball(.25,h+.028,-.60,.045,.032,.040,0xe8c25a,0,8)
 M.strand([[-.10,h+.05,.12],[-.16,h+.17,.02],[-.22,h+.10,-.08],[-.20,h+.030,-.12]],()=>.0038,0xf6ead0,9,3);M.cyl(-.215,h+.045,-.155,.0045,.002,.11,0xb9c6d6,0,4,{rx:PI/2-.3,ry:.5})})}
// Une poulie de bois : la caisse, son rouet, l'erse de corde qui la tient.
const poulie11=(M,x,y,z,s=1,c=0x9a6a3c)=>M.at(x,y,z,0,()=>{M.ball(0,-.02,0,.072,.105,.050,c,3,9);M.lathe(0,-.02,0,[[.040,-.056],[.052,-.052],[.052,.052],[.040,.056]],mixColor(c,0x3a2216,.45),3,9,{rx:PI/2});M.ball(0,-.02,-.054,.018,.018,.012,0x55505a,0,6);M.strand(Array.from({length:11},(_,i)=>{const v=-2.5+5*i/10;return [.083*sin(v),-.02+.118*cos(v),0]}),()=>.011,0xd2b277,9,5);M.strand([[0,.10,0],[.012,.14,0],[0,.20,.012]],()=>.010,0xd2b277,9,5)},{s})
// Le tableau de nœuds : une planche sombre, six bouts de corde, chacun noué à sa façon. On apprend les nœuds en les regardant.
function noeuds11(M,x,y,z){M.at(x,y,z,0,()=>{M.box(0,0,.0,1.16,.60,.03,0x2f4a58,11);for(const s of [-1,1]){M.box(0,s*.305,-.008,1.24,.05,.05,0xb07a45,3);M.box(s*.60,0,-.008,.05,.60,.05,0xb07a45,3)}
 const f=[u=>[.085*sin(u*tau*1.5),.10*cos(u*tau*.75)],u=>[.10*sin(u*tau),.075*sin(u*tau*2)],u=>[(u-.5)*.24+.05*sin(u*tau*2),.075*sin(u*tau*2+.8)],u=>[.075*sin(u*tau*2)*(1-.3*u),.13-.26*u],u=>[.09*cos(u*tau*1.25),.085*sin(u*tau*1.25)-.06*(u>.85?(u-.85)*7:0)],u=>[(u-.5)*.26,.06*sin(u*tau*1.5)*(1-abs(u*2-1))+.02]]
 f.forEach((g,i)=>M.at(-.38+.38*(i%3),i<3?.14:-.14,-.022,0,()=>M.strand(Array.from({length:19},(_,k)=>{const u=k/18,[a,b]=g(u);return [a,b,-.010-.012*(k%4>1?1:0)]}),()=>.0125,[0xe0c48c,0xf2e6c8,0xd2b277][i%3],9,5)))})}
// ---- Les deux réserves ----------------------------------------------------------------------------
// genre : 'saline' (poisson salé, filets) ou 'voiles' (cordages, toiles, ancre). Tout est posé dans le repère de la porte. Le chemin de la porte à l'escalier reste libre,
// et le pied de l'escalier aussi : ce qui se range va à gauche et au fond. Rend les lots de facettes : le socle (sol, meubles, escalier, lampes), les trois murs avec ce qui y
// pend, et le haut (plancher de l'étage, solives, cage). La pièce efface un mur ou le haut quand ils se mettent entre l'œil et le chevalier ; la rue montre tout.
function reserve11(M,dx,genre){
 const {haut:H,fond:Z,d,g,mur:z0,tremie:T9,lampes}=magasin11,sec=M.sec,lots={};M.sec=false;M.at(dx,0,0,0,()=>{
  const de=M.n,sale=genre==='saline',pierre=sale?0xcbb18c:0xc6ad8c,mm=(a,b)=>(a+b)/2,lot=(nom,fn)=>{const i=M.idx.length;fn();lots[nom]=[i,M.idx.length]}
  lot('socle',()=>{
   if(sale)paroi11(M,(u,v)=>[mix(d,g,u),.05,mix(z0-.01,Z,v)],10,10,[0,1,0],0xa08a6c,2,p=>[p[0]*.72,p[2]*.72]);else{craft.face(M,[[d,.032,-.02],[g,.032,-.02],[g,.032,Z],[d,.032,Z]],[0,1,0],0x3a2414,0);for(let i=0;i<17;i++){const a=z0-.01+(Z-z0+.01)*i/17,b=z0-.01+(Z-z0+.01)*(i+1)/17-.012;paroi11(M,(u,v)=>[mix(d,g,u),.05-.006*(i%2),mix(a,b,v)],8,1,[0,1,0],mixColor(0xa8743f,i%3?0x6a4027:0xd9a05c,.10+.08*(i*5%3)),3,p=>[p[0]+i*.7,p[2]])}} // sous les lames, le noir de la terre : on voyait le jour entre deux planches. Le plancher commence derrière la pierre du seuil
   if(sale){
    // Les fûts de sel sur leur chantier, le dernier par-dessus ; un autre debout dans le coin.
    for(const v of [-.24,.24])M.box(1.86,.10,4.62+v,1.46,.10,.11,0x6d4428,3);futaille11(M,1.51,.47,4.62,.325,.90);futaille11(M,2.21,.47,4.60,.325,.90,0x99613a);futaille11(M,1.86,1.035,4.62,.315,.88,0xb67d4a);fut11(M,2.94,.05,4.74,1.04)
    // La morue sèche au fil, tendu d'une solive à l'autre, au-dessus des fûts.
    const f=u=>[mix(1.10,2.62,u),2.30-.08*sin(PI*u),4.16];for(const u of [0,1]){M.cyl(f(u)[0],2.45,4.16,.008,.008,.32,0xd9bf8e,9,4);M.lathe(f(u)[0],2.585,4.16,[[.016,-.006],[.026,0],[.016,.006]],iron,0,8,{rx:PI/2})}M.strand(Array.from({length:7},(_,i)=>f(i/6)),()=>.010,0xd9bf8e,9,4);for(let i=0;i<6;i++){const [x,y,z]=f((i+.5)/6);M.at(x,y-.27,z,PI/2+.26*sin(i*2.3),()=>poisson9(M,['bar','maquereau','dorade','maquereau','bar'][i%5],{fin:0,long:.50}),{rx:-PI/2})}
    saloir11(M,2.90,2.62);baquet11(M,2.66,1.22);caisse11(M,2.98,.05,.70,.50,.06);sac11(M,3.02,.05,3.86,.92,0xe6dcc2,.4);sac11(M,.92,.05,4.86,1.0,0xd9bf8e,1.1)
   }else{
    // Les toiles roulées sur leur râtelier.
    for(const x of [1.24,2.66])M.box(x,1.06,4.88,.10,2.02,.52,0x6d4428,3,{skip:'u'});for(let j=0;j<3;j++){M.box(1.95,.40+j*.62,4.88,1.42,.07,.56,0x8a5a34,3,{skip:'b'});for(let i=0;i<4-(j===1?1:0);i++)rouleau11(M,1.44+i*.34+(j===1?.17:0),.435+j*.62+.135,4.86,.135,.56,[0xf2e4c6,0xc9683c,0xe8d2a8,0xf6ead0,0x7f9fb4][(i+j*2)%5])}
    etabliVoile11(M,2.90,2.66);M.at(2.12,.05,2.44,.3,()=>{M.cyl(0,.46,0,.17,.18,.05,0xb07a45,3,11);for(let i=0;i<3;i++){const v=i*tau/3+.5;M.strand([[.09*sin(v),.44,.09*cos(v)],[.17*sin(v),0,.17*cos(v)]],()=>.021,0x7a4e2e,3,6)}})
    glene11(M,2.56,.05,.98,.28,0xd2b277,6,2.2);fut11(M,2.98,.05,4.72,1.0) // la grosse glène sur sa palette, sous la fenêtre ; un fût debout dans le coin
   }
   for(const [x,y,z] of lampes)lampe11(M,x,y,z,H-.14)
   escalier11(M)
  })
  // Le mur du fond et ce qui y pend.
  lot('nord',()=>{paroi11(M,(u,v)=>[mix(d,g,u),mix(0,H,v),Z],9,6,[0,0,-1],pierre,2,p=>[-p[0],p[1]])
   if(sale){for(const x of [.44,-.24])M.cyl(x,2.18,Z-.08,.020,.026,.18,0x5a3420,3,5,{rx:PI/2});craft.net(M,[-.28,2.16,Z-.10],[.48,2.16,Z-.10],1.36,{cols:8,rows:6,belly:-.09,c:0x5f8f88,sway:.004})}
   else{for(const [x,y,s,c] of [[.62,2.12,1.0,0xd2b277],[.16,2.10,.94,0xbd9a62]])pendue11(M,x,y,Z-.10,s,c);craft.anchor(M,.36,.10,Z-.30,.86,{rx:.17})}}) // à hauteur des yeux, deux cordages pendus ; l'ancre appuyée au mur dessous
  lot('est',()=>{paroi11(M,(u,v)=>[g,mix(0,H,v),mix(z0,Z,u)],9,6,[-1,0,0],pierre,2,p=>[p[2],p[1]]);M.at(g,0,2.62,PI/2,()=>{
   if(sale){ // l'étagère aux pots de grès, leurs couvercles de toile, et les outils à leurs clous
    M.box(0,1.60,-.14,1.72,.045,.28,0x8a5a34,3,{skip:'b'});for(const u of [-.70,0,.70]){M.box(u,1.47,-.11,.05,.24,.05,0x6d4428,3,{skip:'b'});M.box(u,1.52,-.13,.045,.05,.20,0x6d4428,3,{rx:.6})}
    for(const [u,r,h,c] of [[-.68,.085,.24,0xb8906a],[-.45,.075,.19,0x8d9aa5],[-.24,.090,.27,0xa77f5c],[.02,.070,.17,0xc9ab84],[.24,.085,.22,0x7f8f9c],[.50,.078,.20,0xb8906a],[.71,.066,.25,0xa77f5c]]){M.lathe(u,1.622,-.15,[[r*.72,0],[r,h*.28],[r*.98,h*.62],[r*.70,h*.86],[r*.78,h]],c,0,11);M.lathe(u,1.622+h,-.15,[[r*.86,-.018],[r*.84,.004],[r*.5,.026],[0,.030]],0xf0e2c4,9,11);M.lathe(u,1.622+h*.9,-.15,[[r*.76,-.008],[r*.82,0],[r*.76,.008]],0xc9553c,9,9)}
    for(const [u,l,g9] of [[-.52,.40,0],[-.22,.34,1],[.16,.42,2],[.48,.36,0]])M.at(u,1.34,-.035,0,()=>{M.cyl(0,.02,0,.010,.012,.07,iron,0,5,{rx:PI/2});M.cyl(0,-l*.30,-.012,.012,.015,l*.55,0x9a6236,3,6);if(g9===0)M.sheet([[-.030,-l*.55,-.014],[.030,-l*.55,-.014],[.034,-l*.86,-.014],[0,-l*1.02,-.014],[-.012,-l*.86,-.014]],0xb9c6d6,0);else if(g9===1){M.lathe(0,-l*.72,-.02,[[.006,-.045],[.052,-.02],[.058,.012]],0x55505a,0,9)}else M.strand(Array.from({length:8},(_,i)=>{const v=PI*1.25*i/7;return [.045-.045*cos(v),-l*.60-.055*sin(v),-.014]}),()=>.0075,0x8a93a8,0,5)})
   }else{ // des poulies à leurs chevilles, et le tableau de nœuds
    noeuds11(M,-.02,1.92,-.025);for(const [u,s,c] of [[-.92,1.15,0x9a6a3c],[-.72,.85,0xb58350],[.72,1.0,0x86552e],[.94,1.25,0xa3703f]]){M.cyl(u,2.10,-.06,.014,.017,.14,0x5a3420,3,5,{rx:PI/2});poulie11(M,u,2.09-.20*s,-.075,s,c)}
   }})})
  lot('ouest',()=>paroi11(M,(u,v)=>[d,mix(0,H,v),mix(z0,Z,u)],9,6,[1,0,0],pierre,2,p=>[-p[2],p[1]]))
  // Le plancher de l'étage sur ses solives, ouvert au-dessus de l'escalier, et la cage qui monte.
  lot('haut',()=>{for(const [a,b,c,e,m,n] of [[d,g,z0,T9.z0-.02,9,4],[T9.x+.02,g,T9.z0-.02,Z,7,6]])paroi11(M,(u,v)=>[mix(a,b,u),H,mix(c,e,v)],m,n,[0,-1,0],0x8a5f3c,11,p=>[p[2],p[0]])
   for(const x of [.20,.92,1.67,2.42,3.14])M.box(x,H-.075,mm(z0,Z),.15,.17,Z-z0,0x7a4e2e,3,{skip:'tfb'});for(const x of [-.52,-1.24])M.box(x,H-.075,mm(z0,T9.z0),.15,.17,T9.z0-z0,0x7a4e2e,3,{skip:'tfb'});chevetre11(M);cage11(M)})
  // Les lampes devant, et la clarté du grenier qui descend sur les dernières marches.
  eclairer11(M,de,[...lampes.map(([x,y,z,k])=>[x,y-.02,z-.02,k]),[-1.10,3.75,3.70,1.20],[.60,2.2,4.10,.32]])
 });M.sec=sec;return lots
}
// Un battant de la grande porte : cinq planches coupées à l'arc, leurs barres en Z du côté de la réserve, deux pentures et l'anneau du côté de la rue. s : le bord de sa charnière.
function battant11(M,dx,s,ouvert,c){
 const {demi,R,centre,mur}=magasin11,W=demi-.012,n=5,H=u=>centre+sqrt(max(0,(R+.015)**2-(W-u)**2)),e=.036;M.at(dx+s*(demi-.005),0,mur+.02,s*ouvert,()=>{
  for(let i=0;i<n;i++){const a=i?W*i/n+.004:0,b=i<n-1?W*(i+1)/n-.004:W,k=[.96,1.03,.99,1.05,1][i],P=z=>[[-s*a,.075,z],[-s*b,.075,z],[-s*b,H(b),z],[-s*a,H(a),z]],o=[.72*k,.72*k,k,k];craft.face(M,P(-e),[0,0,-1],c,11,o);craft.face(M,P(e),[0,0,1],c,11,o)}
  for(const [z,f] of [[-e+.012,-1],[e-.012,1]]){const P=[[0,.075,z],[-s*W,.075,z]];for(let i=0;i<=5;i++){const u=W*(1-i/5);P.push([-s*u,H(u)-.006,z])}craft.face(M,P,[0,0,f],mixColor(c,0x0c0806,.62),0)} // le fond sombre des joints
  for(const [u,f] of [[0,s],[W,-s]])craft.face(M,[[-s*u,.075,-e],[-s*u,.075,e],[-s*u,H(u),e],[-s*u,H(u),-e]],[f,0,0],mixColor(c,0x1c1210,.22),3);for(let i=0;i<5;i++){const a=W*i/5,b=W*(i+1)/5;craft.face(M,[[-s*a,H(a),-e],[-s*b,H(b),-e],[-s*b,H(b),e],[-s*a,H(a),e]],[0,1,0],mixColor(c,0x1c1210,.22),3)}
  const l=mixColor(c,0x2a1a10,.34);for(const y of [.42,1.72])M.box(-s*W/2,y,e+.022,W-.10,.13,.044,l,3,{skip:'f'});M.box(-s*W/2,1.07,e+.020,.11,1.42,.036,l,3,{rz:s*.66,skip:'f'})
  for(const y of [.42,1.72]){M.box(-s*(W*.44),y,-e-.012,W*.86,.082,.022,iron,0,{skip:'b'});M.ball(-s*W*.90,y,-e-.014,.052,.052,.020,iron,0,7);for(const u of [.14,.44,.72])M.ball(-s*W*u,y,-e-.026,.017,.017,.010,0x55505a,0,4);M.cyl(0,y,-e+.01,.030,.030,.17,iron,0,7)}
  M.lathe(-s*(W-.16),1.06,-e-.024,[[.056,-.011],[.078,0],[.056,.011]],brass,0,12,{rx:PI/2});M.ball(-s*(W-.16),1.145,-e-.03,.034,.034,.030,brass,0,7)})
}
// Le tour de la porte : arc surbaissé, sommiers, montants d'aplomb, seuil. Rien n'y dépasse vers le vide.
function portail11(M,dx){const {demi,naissance,R,angle,centre,mur}=magasin11;M.at(dx,0,0,0,()=>{M.at(0,centre,0,0,()=>arc8(M,R,.34,-.15,mur,-.002,{n:11,demi:angle,sommier:.36,clef:.075,avance:.035}));montants8(M,demi,0,naissance,-.14,mur,{n:5,l:.34,saut:.10,fade:.66});M.box(0,-.02,(mur-.34)/2+.02,2*demi+.10,.13,mur+.30,0xcdb28c,10,{skip:'bu',fade:.8})})}
// Ce qui tient l'entrée quand personne n'approche. À la saline, une barre à contrepoids qui se lève ; à la voilerie, une chaîne et son écriteau, qui se décroche. Les deux bougent
// (reserves.js) ; leurs ferrures, elles, sont scellées dans les montants.
const entree11={barre:{x:1.25,y:.86,z:-.205,long:2.40,queue:.50,haut:1.466},chaine:{x:1.088,y:.96,haut:1.92,z:.05,n:27,long:2.36}}
function ferrures11(M,dx,genre){const {demi}=magasin11,{barre:B,chaine:C}=entree11;M.at(dx,0,0,0,()=>{
 if(genre==='saline'){M.box(B.x+.02,B.y,-.158,.20,.36,.030,iron,0,{skip:'b'});for(const y of [-.13,.13])M.ball(B.x+.02,B.y+y,-.176,.018,.018,.012,0x55505a,0,5);for(const s of [-1,1])M.box(B.x+s*.062,B.y,-.215,.018,.17,.11,iron,0,{skip:'b'})
  M.box(-demi-.10,B.y,-.158,.13,.24,.030,iron,0,{skip:'b'});M.box(-demi-.045,B.y-.080,-.205,.17,.030,.10,iron,0);M.box(-demi-.045,B.y-.020,-.262,.17,.12,.018,iron,0);return}
 for(const [s,y] of [[1,C.y],[1,C.haut],[-1,C.y]]){M.box(s*(demi-.012),y+.01,C.z,.03,.17,.13,iron,0);for(const v of [-1,1])M.ball(s*(demi-.030),y+.01+v*.055,C.z,.012,.016,.016,0x55505a,0,5)}
 M.lathe(demi-.045,C.y,C.z,[[.030,-.009],[.043,0],[.030,.009]],0x55505a,0,9,{rz:PI/2});for(const [s,y] of [[1,C.haut],[-1,C.y]])M.strand([[s*(demi-.02),y+.035,C.z],[s*(demi-.055),y+.030,C.z],[s*(demi-.080),y,C.z],[s*(demi-.075),y-.030,C.z],[s*(demi-.050),y-.040,C.z],[s*(demi-.040),y-.020,C.z]],u=>.013-.005*u,0x55505a,0,6)})}
// L'écriteau de la chaîne : une ancre bleue sur fond crème. Origine : le maillon qui le porte.
function ecriteau11(M){M.at(0,-.30,0,0,()=>{for(const s of [-1,1])M.strand([[0,.29,0],[s*.10,.20,0],[s*.19,.055,0]],()=>.008,iron,0,5);M.box(0,-.10,0,.54,.29,.035,0xf0dcae,3);for(const v of [-1,1])M.box(0,-.10+v*.145,-.004,.58,.040,.055,0x28506f,3);for(const v of [-1,1])M.box(v*.27,-.10,-.004,.040,.29,.055,0x28506f,3)
 for(const f of [-1,1])M.at(0,-.195,f*.024,f>0?PI:0,()=>{M.box(0,.095,0,.022,.17,.012,0x28406f,0);M.box(0,.142,0,.094,.020,.012,0x28406f,0);M.lathe(0,.198,0,[[.014,-.006],[.026,0],[.014,.006]],0x28406f,0,8,{rx:PI/2});M.lathe(0,.082,0,[[.066,-.006],[.084,-.006],[.084,.006],[.066,.006]],0x28406f,0,9,{rx:PI/2,arc:PI*1.02,from:PI*.49})})})}
// La barre, couchée le long de -x depuis son axe : un mât ferré au bout, deux bandes blanches, et derrière l'axe la pierre qui fait contrepoids.
function barreMobile11(M){const {long:L,queue:Q}=entree11.barre;M.cyl((Q-L)/2,0,0,.046,.040,L+Q,0xa8743f,3,9,{rz:PI/2});for(const [x,c] of [[-L+.05,0x28506f],[-L*.62,0xf4ead2],[-L*.40,0xf4ead2]])M.lathe(x,0,0,[[.046,-.075],[.048,-.07],[.048,.07],[.046,.075]],c,3,9,{rz:PI/2});M.lathe(-L-.005,0,0,[[0,-.03],[.040,-.022],[.050,.0],[.050,.05]],iron,0,9,{rz:-PI/2})
 M.cyl(0,0,.02,.028,.028,.13,0x55505a,0,8,{rx:PI/2});M.lathe(0,0,0,[[.048,-.05],[.056,-.04],[.056,.04],[.048,.05]],iron,0,9,{rz:PI/2});M.box(Q-.09,0,-.018,.24,.27,.15,0xb9ab93,2,{soft:.2});for(const v of [-.065,.065])M.box(Q-.09+v,0,-.018,.034,.284,.164,iron,0)}
// L'emprise au sol d'un magasin : deux ailes et un fond, avec entre eux la niche de la porte où l'on fait un pas. x : son milieu ; w : sa façade.
const murs11=(x,w)=>{const p=x+w*.13,a=x-w/2-.1,b=x+w/2+.1,g=p-magasin11.demi,d=p+magasin11.demi,z0=39,z1=44.2,n=42.3;return [[(a+g)/2,(z0+z1)/2,g-a,z1-z0],[(d+b)/2,(z0+z1)/2,b-d,z1-z0],[(g+d)/2,(z0+n)/2,d-g,n-z0]]}
// La trappe du grenier à voiles, au-dessus : une vraie profondeur, des sacs et une lueur. y0 : le bas de l'étage ; b : son milieu ; z : le nu du mur.
const trappe11=(M,b,z)=>[[1,0,0,.68],[-1,0,0,.68],[0,1,0,.90-b],[0,-1,0,.90+b],[0,0,1,-z+.16],[0,0,-1,z+.12]]
function grenier11(M,b,z,genre){const sec=M.sec;M.sec=false;const de=M.n,w=.70,h=.90,p=1.25,F=(...o)=>craft.face(M,...o),c=0xb98a58;M.at(0,b,z,0,()=>{F([[-w,-h,-.02],[w,-h,-.02],[w,-h,p],[-w,-h,p]],[0,1,0],0xa9713f,11);F([[-w,h,-.02],[w,h,-.02],[w,h,p],[-w,h,p]],[0,-1,0],0x7a5030,11);for(const s of [-1,1])F([[s*w,-h,-.02],[s*w,-h,p],[s*w,h,p],[s*w,h,-.02]],[-s,0,0],c,11);F([[-w,-h,p],[w,-h,p],[w,h,p],[-w,h,p]],[0,0,-1],c,11)
 // Ce qui dépasse là-haut dit ce que l'on y trouvera : la longue-vue pointée vers le large, ou le chat qui dort au bord (greniers.js, le même garni que dedans).
 M.at(-(grenier12.trappe[genre][0]+grenier12.trappe[genre][1])/2,-b,-z,0,()=>garniTrappe12(M,genre))
 eclairer11(M,de,[[.1,.62,.55,.95]],{fond:.34})});M.sec=sec}
// ---- L'enseigne du saleur --------------------------------------------------------------------------
// Un grand panneau de trois planches peintes, bordé d'un cordage doré : la mer en bas, une ancre au milieu, deux poissons qui se font face. Origine : le milieu de la face avant.
function enseigne11(M){
 const W=2.62,H=.64,or=0xe0ac42,sec=M.sec;M.sec=false;for(let j=0;j<3;j++)M.box(0,(j-1)*H/3,.05,W-.04-.05*(j===1?0:1),H/3-.008,.07,[0x23486b,0x28527a,0x2c5a84][j],3);M.box(0,0,.105,W-.12,H-.05,.05,0x4a3020,3)
 for(const s of [-1,1]){M.box(s*W*.30,0,.0,.075,H+.10,.026,iron,0);M.box(s*W*.30,H/2+.045,.13,.075,.026,.28,iron,0);for(const y of [-.23,.23])M.ball(s*W*.30,y,-.018,.018,.018,.012,0x55505a,0,5)}
 // Le cordage du bord, ses torons torsadés.
 const n=112,x=W/2-.03,y=H/2-.02,T9=2*(2*x+2*y),P=u=>{let q=((u%1)+1)%1*T9;if(q<2*x)return [-x+q,y];q-=2*x;if(q<2*y)return [x,y-q];q-=2*y;if(q<2*x)return [x-q,-y];q-=2*x;return [-x,-y+q]};for(const k of [0,PI])M.strand(Array.from({length:n+1},(_,i)=>{const [a,b]=P(i/n),t=i*1.12+k,ox=abs(b)>=y-1e-6;return [a+(ox?0:.013*sin(t)),b+(ox?.013*sin(t):0),.004-.013*cos(t)]}),()=>.0165,k?or:mixColor(or,0x8a5a1c,.35),9,4)
 // La mer : deux rangs de vagues en écailles, le second décalé, chacune ourlée d'écume.
 for(const [j,c,z,y] of [[0,0x2f86ae,.008,-.272],[1,0x5fb4d4,-.008,-.318]])for(let i=0;i<11+j;i++){const x0=(i-5-j*.5)*.222,q=.112,lim=W/2-.07,X=v=>clamp(x0+q*sin(v),-lim,lim),V8=k=>-PI/2+PI*k/8;M.sheet([[X(PI/2),max(y,-H/2+.03),z],[X(-PI/2),max(y,-H/2+.03),z],...Array.from({length:7},(_,k)=>[X(V8(k+1)),y+q*cos(V8(k+1)),z])],c,0,{single:true})
  M.strand(Array.from({length:9},(_,k)=>[X(V8(k)),y+(q-.006)*cos(V8(k)),z-.006]),()=>.0095,0xf2fafd,0,4)}
 // L'ancre dorée et son bout de corde.
 M.at(0,-.13,-.012,0,()=>{M.cyl(0,.15,0,.017,.021,.34,or,0,7);M.lathe(0,.352,0,[[.024,-.010],[.038,0],[.024,.010]],or,0,10,{rx:PI/2});M.cyl(0,.255,0,.014,.014,.22,or,0,6,{rz:PI/2});for(const s of [-1,1])M.ball(s*.115,.255,0,.021,.021,.021,or,0,6);M.strand(Array.from({length:9},(_,i)=>{const v=-1.22+2.44*i/8;return [.165*sin(v),.125-.150*cos(v),0]}),u=>.020-.007*abs(u*2-1),or,0,6);for(const s of [-1,1])M.sheet([[s*.118,.042,-.012],[s*.196,.128,0],[s*.166,.036,-.012]],or,0)
  M.strand(Array.from({length:15},(_,i)=>{const u=i/14;return [.036*sin(u*15),.02+.30*u,-.024-.014*cos(u*15)]}),()=>.0078,0xe9dcc0,9,4)})
 M.sec=sec
}
const poissonsEnseigne11=M=>{for(const s of [-1,1])M.at(s*.72,.075,-.050,s*PI/2,()=>poisson9(M,s>0?'rouget':'bar',{fin:1,long:.80}),{rx:-.06})}
// ---- La glace de l'étal -----------------------------------------------------------------------------
// Un lit de glace pilée, à petites facettes, d'où sortent des glaçons francs : chaque éclat prend la lumière à sa façon, un sur neuf étincelle. De -X à X, de z0 à z1, posé en y.
// Il reste bas : un poisson à demi enfoui ne se reconnaissait plus. Un tirage à part : la pêche garde ses places.
function litDeGlace11(M,X,z0,z1,y,graine){
 const r=dice(graine),nu=32,nv=15,G=[];for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++){const b=min(i,nu-i,j,nv-j);G.push([mix(-X,X,(i+(b?r(-.34,.34):0))/nu),y+(b?r(.002,.022)+.005*min(b,2):0),mix(z0,z1,(j+(b?r(-.34,.34):0))/nv)])}
 const eclat=(a,b,c)=>{const u=[0,1,2].map(i=>b[i]-a[i]),v=[0,1,2].map(i=>c[i]-a[i]),N=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]],l=hypot(...N)||1;if(N[1]<0)return eclat(a,c,b);M.color(mixColor(0xffffff,[0xa8d4ea,0xc9e6f4,0x8fc4e0][floor(r(3))],r(.05,.55)));const f=M.n,g=r()<.11?-.42:-.10;for(const p of [a,b,c])M.vert(...p,N[0]/l,N[1]/l,N[2]/l,0,0,0,0,g);M.tri(f,f+1,f+2)}
 for(let j=0;j<nv;j++)for(let i=0;i<nu;i++){const a=j*(nu+1)+i,b=a+nu+1;if((i+j)%2){eclat(G[a],G[b],G[a+1]);eclat(G[a+1],G[b],G[b+1])}else{eclat(G[a],G[b],G[b+1]);eclat(G[a],G[b+1],G[a+1])}}
 // Les glaçons : des pavés un peu écrasés, basculés, à demi pris dans le lit ; plus nombreux sur le devant et entre les rangs.
 for(let i=0;i<58;i++){const devant=i<24,s=r(.030,.056),x=r(-X+.06,X-.06),z=devant?r(z0+.03,z0+.16):r(z0+.1,z1-.05);M.box(x,y+.024+(devant?.010:0),z,s*r(.9,1.4),s*r(.7,1.1),s*r(.9,1.3),mixColor(0xf6fcff,[0x9fd0ea,0xbfe2f4,0xffffff][i%3],r(.2,.7)),0,{ry:r(6),rx:r(-.6,.6),rz:r(-.6,.6),soft:0,taper:r(.05,.25),glow:-.16,skip:'u'})}
}
//@@ greniers.js
'use strict'
// Les greniers des deux magasins du môle : leur coque, leur charpente, et ce que chacun garde là-haut. À la saline, les filets, le hamac et la longue-vue pointée vers le large ;
// à la voilerie, les grandes voiles suspendues, le coffre d'un marin et le chat qui dort au bord de la trappe.
// Même repère que la réserve (magasins.js) : x depuis le milieu de la porte, z vers le fond, y depuis le quai. La trappe est celle que l'on voit du môle, la trémie celle de l'escalier.
// av : le nu intérieur du mur de façade ; sol : le plancher ; genou : le haut des murs bas ; faite : le faîtage, à l'aplomb de mi.
const grenier12={av:.20,sol:2.976,genou:4.95,faite:7.02,mi:.72,bas:3.796,haut:5.596,trappe:{saline:[.10,1.46],voiles:[.126,1.486]},lampes:[[1.78,5.40,3.90,1.35],[-.62,5.40,1.35,1.0]],fermes:[1.35,3.90],entrait:5.70,hamac:{x0:1.14,x1:3.22,y:4.40,z:3.90,l:.82},lunette:[.78,4.34,.12],coffre:[1.95,4.52],chat:[1.13,.02]}
{const G=grenier12,m=magasin11;G.dx=(m.g-m.d)/2;G.pente=atan2(G.faite-G.genou,G.dx);G.toit=x=>G.faite-(G.faite-G.genou)*min(1,abs(x-G.mi)/G.dx)}
// Un mur debout dans le plan z, percé d'arcs ou de baies, débité en petits panneaux pour que la lampe s'y dégrade. haut(x) : son bord supérieur ; trous : {x0,x1,y0(x),y1(x),n} ; f : où il regarde, 1 vers +z.
function murPerce12(M,z,x0,x1,bas,haut,trous,f,c,layer,{pas=.55,coupes=[],k=()=>1}={}){
 const X=new Set([x0,x1,...coupes]),n=Math.ceil((x1-x0)/pas),e=1e-4;for(let i=1;i<n;i++)X.add(mix(x0,x1,i/n));for(const t of trous)for(let i=0;i<=(t.n||1);i++)X.add(mix(t.x0,t.x1,i/(t.n||1)))
 const L=[...X].filter(x=>x>=x0-e&&x<=x1+e).sort((a,b)=>a-b);M.color(c)
 for(let i=0;i<L.length-1;i++){const a=L[i],b=L[i+1],m=(a+b)/2;if(b-a<.004)continue;let y=()=>bas;const T9=trous.filter(t=>m>t.x0&&m<t.x1).sort((p,q)=>p.y0(m)-q.y0(m))
  for(const [lo,hi] of [...T9.map(t=>{const p=[y,t.y0];y=t.y1;return p}),[y,haut]]){const la=lo(a),lb=lo(b),ha=hi(a),hb=hi(b),h=max(ha-la,hb-lb);if(h<.006)continue;const q=max(1,Math.ceil(h/pas))
   for(let j=0;j<q;j++){const o=M.n;for(const [x,y9] of [[a,mix(la,ha,j/q)],[b,mix(lb,hb,j/q)],[b,mix(lb,hb,(j+1)/q)],[a,mix(la,ha,(j+1)/q)]])M.vert(x,y9,z,0,0,f,x*f,y9,layer,0,0,k(x,y9));f>0?M.quad(o,o+1,o+2,o+3):M.quad(o,o+3,o+2,o+1)}}}
}
// Le côté de la rue, vu de dedans : la grande porte et son arc, les battants rabattus, la fenêtre. Seule la pièce le montre ; de la rue, on lui tournerait le dos.
function devant12(M,{genre,porte,pierre}){const m=magasin11,{demi,R,centre,mur:z0,haut:H,d,g}=m,de=M.n
 portail11(M,0);battant11(M,0,1,2.95,porte);battant11(M,0,-1,2.18,porte)
 murPerce12(M,z0,d,g,0,()=>H,[{x0:-demi,x1:demi,y0:()=>0,y1:x=>centre+sqrt(max(0,R*R-x*x)),n:14},{x0:2.30,x1:3.10,y0:()=>1.42,y1:()=>2.28}],1,pierre,2)
 for(const [a,b,N] of [[[2.30,1.42],[2.30,2.28],[1,0,0]],[[3.10,1.42],[3.10,2.28],[-1,0,0]],[[2.30,1.42],[3.10,1.42],[0,1,0]],[[2.30,2.28],[3.10,2.28],[0,-1,0]]])craft.face(M,[[...a,.12],[...b,.12],[...b,z0],[...a,z0]],N,0xd2bd98,10,[.8,.8,1,1])
 M.box(2.70,1.40,z0+.03,.96,.05,.14,0xcdb28c,10,{soft:.2});for(const x of [2.566,2.833])M.box(x,1.85,.20,.035,.86,.045,0x5a3626,3,{skip:'tu'});M.box(2.70,1.90,.20,.80,.035,.045,0x5a3626,3,{skip:'lr'})
 eclairer11(M,de,m.lampes.map(([x,y,z,k])=>[x,y-.02,z-.02,k]))}
// Le bord d'une pièce coupée : une dalle sombre sous le sol, et sur chaque mur bas une lisse de bois. cote : 'nord','sud','est','ouest'.
const chaperon12=(M,cote,z0,z1,y)=>{const {d,g}=magasin11,mi=(d+g)/2,c=0x6b4630;cote==='nord'?M.box(mi,y+.03,z1+.11,g-d+.46,.10,.28,c,3):cote==='sud'?M.box(mi,y+.03,z0-.11,g-d+.46,.10,.28,c,3):M.box(cote==='est'?g+.11:d-.11,y+.03,(z0+z1)/2,.28,.10,z1-z0,c,3,{skip:'fb'})}
const dalle12=M=>{const {d,g,mur,fond}=magasin11;M.box((d+g)/2,-.17,(mur+fond)/2,g-d+.5,.34,fond-mur+.5,0x3a2620,11)}
// ---- La longue-vue, la même du môle et du grenier ----------------------------------------------------
// Trois tubes l'un dans l'autre, cuir et laiton, sur une fourche de fer plantée dans l'appui. L'œil vers +z, le large vers -z ; l'origine est l'axe de la fourche ; pied : sa hauteur.
function lunette12(M,x,y,z,{pied=.50,ry=0,rx=0}={}){M.at(x,y,z,0,()=>{M.cyl(0,-pied/2-.06,0,.019,.026,pied-.12,iron,0,8);M.lathe(0,-pied,0,[[.075,0],[.070,.018],[.030,.034],[.026,.06]],iron,0,11);M.strand(Array.from({length:9},(_,i)=>{const v=-PI/2+PI*i/8;return [.082*sin(v),-.015-.082*cos(v),0]}),()=>.013,iron,0,6)
 M.at(0,.0,0,ry,()=>{const T9=(z0,z1,a,b,c,l=0,n=14)=>M.lathe(0,0,0,[[a,z0],[b,z1]],c,l,n,{rx:PI/2}),V9=(z9,r,e=.018)=>M.lathe(0,0,0,[[r-.003,z9-e],[r+.007,z9-e*.6],[r+.007,z9+e*.6],[r-.003,z9+e]],brass,0,14,{rx:PI/2})
  T9(-.60,.02,.064,.057,0x5a2f20,9);T9(.02,.30,.046,.046,brass);T9(.30,.54,.037,.037,brass);T9(.54,.60,.040,.052,0x2a2430);M.lathe(0,0,0,[[.052,.60],[.022,.606],[.018,.585]],0x2a2430,0,14,{rx:PI/2});for(const [q,r,e] of [[-.585,.064,.026],[-.30,.061,.012],[.01,.057,.022],[.29,.046,.016]])V9(q,r,e)
  M.at(0,0,-.588,0,()=>M.disc(0,0,0,.054,0x9fd0ea,0,14,1,{glow:-.18}),{rx:-PI/2});for(const s of [-1,1])M.cyl(s*.074,0,0,.016,.016,.030,brass,0,8,{rz:PI/2})},{rx})})}
// ---- La coque ----------------------------------------------------------------------------------------
// Un maçon par morceau qui s'efface : le socle, les quatre murs, les deux pans du toit, les deux fermes, et ce qui bouge (hamac, couvercle, chat).
// Une suite de petits pas : le grenier se monte pendant que l'on traverse la salle du bas, sans qu'une image attende.
function* coque12(genre){
 const G=grenier12,{d,g,fond:Z,haut:H,tremie:T9,escalier:{fin}}=magasin11,{av,sol:F,genou:K,faite:Y,mi,pente:A,dx,toit}=G,sale=genre==='saline',S={},de=k=>S[k]??=new Mason(),mur=sale?0xe6cfa2:0xd8bda6,peau=sale?1:7,bois=0x7a4e2e,vieux=0x6b4630,[h0,h1]=G.trappe[genre],mm=(a,b)=>(a+b)/2,L9=dx/cos(A)
 // Le plancher : des lames dans la longueur, ouvert à la trémie ; dessous, le noir des joints, et la tranche que l'on voit quand un mur s'efface.
 {const M=de('socle'),n=18,w=(g-d)/n,z9=T9.z0-.15;craft.face(M,[[d,F-.010,av],[g,F-.010,av],[g,F-.010,z9],[d,F-.010,z9]],[0,1,0],0x2a1a10,0);craft.face(M,[[T9.x+.11,F-.010,z9],[g,F-.010,z9],[g,F-.010,Z],[T9.x+.11,F-.010,Z]],[0,1,0],0x2a1a10,0)
  const bord=T9.x+.11,X=[];for(let i=0;i<=n;i++){const x=d+w*i;X.push(x);if(x<bord&&x+w>bord)X.push(bord)} // une lame change au bord de la trémie
  for(let i=0;i<X.length-1;i++){const a=X[i],b=X[i+1]-.010,c=mixColor(0xa8743f,i%3?0x6a4027:0xd9a05c,.10+.08*(i*5%3));for(const [p,q] of a<bord-.001?[[av-.02,z9],[fin-.02,Z]]:[[av-.02,Z]])paroi11(M,(u,v)=>[mix(a,b,u),F-.004*(i%2),mix(p,q,v)],1,max(2,Math.round((q-p)/.5)),[0,1,0],c,3,p=>[p[2]+i*.7,p[0]])}
  for(const [x,z,w9,l] of [[mm(d,g),av-.06,g-d+.24,.12],[mm(d,g),Z+.06,g-d+.24,.12],[g+.06,mm(av,Z),.12,Z-av+.24],[d-.06,mm(av,Z),.12,Z-av+.24]])M.box(x,mm(H,F),z,w9,F-H+.01,l,vieux,3)
  // Le garde-corps de la trémie, sur deux côtés : on ne tombe pas, et l'on voit d'en haut le chemin par où l'on est monté.
  const zg=T9.z0-.09,rail=(x0,z0,x1,z1)=>{const l=hypot(x1-x0,z1-z0),lx=abs(x1-x0)>.01,n9=Math.round(l/.19);M.box(mm(x0,x1),F+.90,mm(z0,z1),lx?l+.05:.075,.055,lx?.075:l+.05,0xbb8448,3);M.box(mm(x0,x1),F+.10,mm(z0,z1),lx?l:.05,.045,lx?.05:l,0x86552e,3);for(let i=1;i<n9;i++)M.lathe(mix(x0,x1,i/n9),F+.10,mix(z0,z1,i/n9),[[.022,0],[.013,.05],[.026,.20],[.018,.42],[.012,.60],[.022,.70],[.022,.79]],i%2?0xd3a266:0xc99658,3,6)}
  const pot=(x,z)=>{M.box(x,F+.47,z,.115,.98,.115,0x86552e,3,{skip:'u'});M.box(x,F+.97,z,.150,.035,.150,0xa06c3c,3);M.lathe(x,F+.985,z,[[.030,0],[.062,.045],[.066,.080],[.046,.120],[0,.140]],0xbb8448,3,9)};rail(-.44,zg+.03,-.44,fin-.10);rail(d+.03,zg,-.50,zg);pot(-.44,zg);pot(-.44,fin-.06)
  chevetre11(M);for(const [x,y,z] of G.lampes)lampe11(M,x,y,z,G.entrait-.10)} // pendues aux fermes, plus haut qu'un cimier
 yield // Les pignons. Au nord, plein, avec ses bois ; au sud, percé de la trappe, ses deux volets rabattus, son appui épais.
 const pans=(M,z,f)=>{for(const s of [-1,1]){M.box(mi+s*dx/2,mm(K,Y)-.07,z+f*.05,L9,.17,.13,bois,3,{rz:-s*A});M.box(mi+s*dx/2,mm(K,Y)+.05,z-f*.11,L9+.14,.10,.30,vieux,3,{rz:-s*A})}M.box(mi,mm(G.entrait,Y)-.06,z+f*.045,.15,Y-G.entrait-.10,.10,bois,3,{skip:'tu'});M.box(mi,G.entrait,z+f*.05,2*dx*(Y-G.entrait)/(Y-K)+.02,.17,.13,bois,3,{skip:'lr'})}
 {const M=de('nord');murPerce12(M,Z,d,g,H-.05,toit,[],-1,mur,peau,{coupes:[mi]});pans(M,Z,-1);for(const x of [d+.08,-.62,2.02,g-.08])M.box(x,mm(F,G.entrait),Z-.05,.15,min(G.entrait,toit(x)-.06)-F,.12,bois,3,{skip:'btu'});M.box(mi,F+.09,Z-.05,g-d,.18,.12,vieux,3,{skip:'blr'});for(const [x,s] of [[-1.20,1],[2.66,-1]])M.box(x,4.0,Z-.045,.11,2.0,.09,bois,3,{rz:s*.42,skip:'btu'})}
 {const M=de('sud'),w=h1-h0,x=mm(h0,h1),e=sale?-.20:-.02;murPerce12(M,av,d,g,H-.05,toit,[{x0:h0,x1:h1,y0:()=>G.bas,y1:()=>G.haut}],1,mur,peau,{coupes:[mi]});pans(M,av,1);for(const q of [d+.08,h0-.075,h1+.075,g-.08])M.box(q,mm(F,G.entrait),av+.05,.15,min(G.entrait,toit(q)-.06)-F,.12,bois,3,{skip:'ftu'});M.box(mi,F+.09,av+.05,g-d,.18,.12,vieux,3,{skip:'flr'});
  for(const s of [-1,1])craft.face(M,[[s>0?h1:h0,G.bas,e],[s>0?h1:h0,G.bas,av],[s>0?h1:h0,G.haut,av],[s>0?h1:h0,G.haut,e]],[-s,0,0],0xb98a58,11,[.8,1,1,.8]);craft.face(M,[[h0,G.haut,e],[h1,G.haut,e],[h1,G.haut,av],[h0,G.haut,av]],[0,-1,0],0x8a5f3c,11);M.box(x,G.bas-.035,mm(e,av)+.07,w+.10,.07,av-e+.14,0xa9713f,3);for(const s of [-1,1])M.box(x+s*(w/2-.12),G.bas-.17,av+.10,.08,.22,.12,bois,3,{rx:-.35,skip:'f'})
  for(const s of [-1,1]){const u=x+s*(w/2+.15+.33);if(s<0?u-.33<d+.2:u+.33>g-.2)continue;M.box(u,mm(G.bas,G.haut),av+.045,.64,G.haut-G.bas-.02,.040,0x8f5c30,11,{skip:'f'});for(const y of [G.bas+.30,G.haut-.30]){M.box(u,y,av+.080,.58,.09,.030,0x6f4524,3,{skip:'f'});M.box(u-s*.10,y,av+.100,.44,.045,.012,iron,0,{skip:'f'})}}
  garniTrappe12(M,genre,false)}
 yield // Les murs bas, leurs poteaux et la sablière.
 for(const [k,x,s] of [['est',g,-1],['ouest',d,1]]){const M=de(k);paroi11(M,(u,v)=>[x,mix(H-.05,K,v),mix(av,Z,u)],9,4,[s,0,0],mur,sale?1:11,p=>sale?[-s*p[2],p[1]]:[p[1],p[2]]);for(let i=0;i<=4;i++)M.box(x+s*.05,mm(F,K),mix(av+.07,Z-.07,i/4),.12,K-F,.15,bois,3,{skip:s>0?'ltu':'rtu'});M.box(x+s*.05,K-.08,mm(av,Z),.15,.17,Z-av,bois,3);M.box(x+s*.05,F+.08,mm(av,Z),.12,.16,Z-av,vieux,3,{skip:'fb'});M.box(x-s*.12,K+.02,mm(av,Z),.28,.10,Z-av+.4,vieux,3)}
 yield // Le toit : la volige entre les chevrons, une panne à mi-pente, le faîtage. On ne le voit que d'en dessous.
 for(const s of [-1,1]){const M=de('toit'+s),z0=av-.30,z1=Z+.30,P=(u,z)=>[mi+s*dx*(1-u),mix(K,Y,u),z];paroi11(M,(u,v)=>P(u,mix(z0,z1,v)),6,6,[-s*sin(A),-cos(A),0],0x7a5030,11,p=>[p[2],hypot(p[0],p[1])]);for(let i=0;i<=8;i++)M.box(mi+s*dx/2,mm(K,Y)-.075,mix(av+.1,Z-.1,i/8),L9,.12,.10,bois,3,{rz:-s*A,skip:'t'});M.box(mi+s*dx/2,mm(K,Y)-.19,mm(av,Z),.17,.17,Z-av,vieux,3,{rz:-s*A});if(s>0)M.box(mi,Y-.12,mm(av,Z),.17,.20,Z-av,vieux,3)}
 // Les deux fermes : entrait, poinçon, contrefiches.
 G.fermes.forEach((z,i)=>{const M=de('ferme'+i),l=2*dx*(Y-G.entrait)/(Y-K)+.16;M.box(mi,G.entrait,z,l,.20,.17,bois,3);M.box(mi,mm(G.entrait,Y)+.02,z,.15,Y-G.entrait-.16,.14,bois,3,{skip:'tu'});for(const s of [-1,1]){M.box(mi+s*dx/2,mm(K,Y)-.13,z,L9-.10,.16,.14,bois,3,{rz:-s*A});M.box(mi+s*.44,G.entrait+.52,z,.10,1.05,.10,bois,3,{rz:-s*.78})}for(const s of [-1,1])M.ball(mi+s*l*.30,G.entrait,z-.09,.020,.020,.012,iron,0,5)})
 yield;yield* (sale?filets12:voiles12)(de,G);yield
 // Chacun de ces morceaux reçoit la même lumière. Le hamac, le couvercle et le chat ont leur propre repère : on la leur porte à leur place.
 const lampes=[...G.lampes.map(([x,y,z,k])=>[x,y-.03,z,k]),[mm(h0,h1),4.75,.85,.55],[-1.2,2.0,3.2,.35]];for(const k in S){const [x,y,z]=S[k].place12||[0,0,0];eclairer11(S[k],0,lampes.map(([a,b,c,f])=>[a-x,b-y,c-z,f]),{fond:.36});yield}
 return S
}
// Ce qui se tient au bord de la trappe, vu du môle comme du grenier. Le chat du grenier respire : là, il a son maillage à lui.
function garniTrappe12(M,genre,chat=true){const G=grenier12;if(genre==='saline'){const [x,y,z]=G.lunette;lunette12(M,x,y,z,{ry:.16,rx:.05});sac11(M,1.28,G.bas,.02,.66,0xd9bf8e,.3);sac11(M,.27,G.bas,.05,.60,0xc9a878,1.1);return}
 const [x,z]=G.chat;sac11(M,.29,G.bas,.04,.66,0xd9bf8e,.3);M.box(x,G.bas+.030,z+.02,.54,.06,.34,0x7f9fb4,9,{soft:.3});M.box(x+.01,G.bas+.075,z+.02,.48,.04,.30,0xf2e4c6,9,{soft:.3});if(chat)chatDort11(M,x,G.bas+.095,z,2.5,1.0,0xd98a45)}
// ---- Le grenier aux filets ---------------------------------------------------------------------------
function* filets12(de,G){
 const M=de('socle'),{sol:F}=G,{d,g,fond:Z}=magasin11
 // Un filet qui sèche à ses chevilles, tout le long du mur de gauche ; un autre au fond, ses lièges en rang.
 {const E=de('est');for(const z of [.75,1.75,2.75])E.cyl(g-.08,4.66,z,.018,.024,.20,0x5a3420,3,5,{rz:PI/2});E.at(g-.17,0,1.75,PI/2,()=>craft.net(E,[-1.05,4.62,0],[1.05,4.62,0],1.45,{cols:11,rows:7,belly:-.12,c:0x5f8f88,sway:.004}))}
 {const N=de('nord');N.at(1.30,0,Z-.15,0,()=>craft.net(N,[-.72,5.02,0],[.72,5.02,0],1.30,{cols:9,rows:6,belly:-.10,c:0xa8795a,sway:.004}));for(const x of [.56,2.04])N.cyl(x,5.06,Z-.09,.018,.024,.18,0x5a3420,3,5,{rx:PI/2});for(const [x,k,c] of [[-.18,.10,0x2f7391],[.10,.05,0xc5452f]])N.at(x,F,Z-.36,0,()=>craft.oar(N,0,0,0,{c}),{rx:.13,rz:-k,s:.86})}
 yield // Un tas de filets au pied du mur, ses flotteurs rouges et blancs, une corde par-dessus.
 M.at(2.68,F,.98,0,()=>{M.ball(0,.02,0,.50,.27,.46,0x5f8f88,9,13,{cap:PI/2,bump:.15});M.ball(.10,.14,.08,.32,.24,.30,0x6f9f96,9,11,{cap:PI/2,bump:.20});for(let k=0;k<3;k++)M.strand(Array.from({length:11},(_,i)=>{const v=tau*i/10+k*.8,q=.30+.09*k;return [q*sin(v)*1.05,.26-.085*k+.025*sin(v*3+k),q*cos(v)]}),()=>.014,0xd2b277,9,5);for(let i=0;i<9;i++){const v=i*2.4,q=.20+.030*i;M.ball(q*sin(v),.30-.024*i,q*cos(v),.052,.045,.052,i%3?0xb98a58:i%2?0xf4ead2:0xc5452f,0,8)}})
 // Trois nasses empilées dans le coin, une caisse, un baquet de lièges.
 for(const [x,y,z,r] of [[2.86,0,4.84,.1],[2.24,0,4.86,-.12],[2.55,.36,4.86,.06]])craft.trap(M,x,F+.02+y,z,r,1.0);caisse11(M,-.18,F,.62,.42,.2);M.at(.24,F,.50,.4,()=>{M.lathe(0,0,0,[[.15,0],[.19,.24]],0xa8703f,3,10);M.disc(0,.19,0,.175,0x5a3420,3,10);for(const y of [.05,.18])M.lathe(0,y,0,[[.158+y*.14,-.014],[.172+y*.14,0],[.158+y*.14,.014]],iron,0,10);for(let i=0;i<7;i++){const v=i*2.4;M.ball(.022*i*sin(v),.225,.022*i*cos(v),.045,.040,.045,i%3?0xb98a58:0xc5452f,0,7)}})
 yield // Le treuil : on montait les barils par la trappe. Un tambour, ses deux manivelles, la corde qui file à la poulie de la ferme.
 M.at(-1.20,F,.90,0,()=>{for(const s of [-1,1]){for(const q of [-1,1])M.box(s*.42,.36,q*.17,.09,.80,.09,0x6b4630,3,{rx:q*.36,skip:'u'});M.box(s*.42,.05,0,.12,.10,.74,0x7a4e2e,3,{skip:'u'});M.cyl(s*.52,.70,0,.024,.024,.16,iron,0,7,{rz:PI/2});M.box(s*.60,.70+s*.12,0,.030,.28,.045,iron,0);M.cyl(s*.68,.70+s*.24,0,.026,.026,.18,0xb98350,3,7,{rz:PI/2})}
  M.cyl(0,.70,0,.105,.105,.80,0x8a5a34,3,12,{rz:PI/2});cordage11(M,Array.from({length:73},(_,i)=>{const v=tau*i/12;return [-.26+.52*i/72,.70+.128*cos(v),-.128*sin(v)]}),.036,0xd2b277,4,4)})
 {const f=de('ferme0');poulie11(f,-.98,G.entrait-.20,1.35,1.3);M.strand([[-.96,F+.83,.90],[-.98,F+1.6,1.12],[-.98,G.entrait-.32,1.35]],()=>.015,0xd2b277,9,5)}
 // Les lièges enfilés, pendus d'une ferme à l'autre comme un collier.
 {const P=u=>[2.52+.10*sin(PI*u),5.30-.36*4*u*(1-u),mix(1.35,3.90,u)];M.strand(Array.from({length:15},(_,i)=>P(i/14)),()=>.008,0xd2b277,9,4);for(let i=1;i<14;i++){const p=P(i/14);M.ball(p[0],p[1]-.01,p[2],.050,.046,.056,i%4===2?0xc5452f:i%4===0?0xf4ead2:0xb98a58,0,7)}}
 yield // Le hamac, dans son repère à lui : l'axe des deux crochets. Rayé, bordé d'une corde ; un coussin rouge au bout.
 {const B=G.hamac,H=de('hamac'),X=(B.x1-B.x0)/2,l=B.l,y9=-.86,P=(u,v)=>{const s=2*v-1,e=2*u-1;return [l*s,y9*(1-s*s)-.02-.13*(1-e*e)*(1-s**4),e*.45*(1-.80*s**6)]};H.place12=[(B.x0+B.x1)/2,B.y,B.z]
  nappe11(H,P,1,16,0xf4e8cc,9,{deux:true,bandes:9,c2:0x2f7391,uv:(u,v)=>[u*.9,v*2.2]});for(const e of [0,1])H.strand(Array.from({length:17},(_,i)=>P(e,i/16)),()=>.014,0xd2b277,9,5);for(const s of [-1,1]){for(let i=0;i<6;i++)H.strand([[s*X,0,0],P(i/5,s>0?.995:.005)],()=>.007,0xd2b277,9,4);H.lathe(s*X,0,0,[[.026,-.008],[.038,0],[.026,.008]],iron,0,9,{rx:PI/2})}
  H.at(.56,-.44,0,0,()=>H.box(0,0,0,.30,.11,.36,0xc9402c,9,{soft:.34}),{rz:.78});const E=de('est');E.strand([[g+.02,B.y,B.z],[g-.05,B.y+.03,B.z],[g-.09,B.y,B.z],[g-.06,B.y-.03,B.z]],()=>.012,iron,0,6);
  // De l'autre côté, une corde descend de l'entrait et tire en biais : pas de poteau entre l'œil et la trappe.
  cordage11(M,souple11([[B.x0-.22,G.entrait+.13,B.z],[B.x0-.20,G.entrait-.12,B.z],[B.x0-.09,B.y+.46,B.z],[B.x0+.005,B.y+.02,B.z]],14),.030,0xd2b277,7,4);for(const s of [-1,1])M.lathe(B.x0-.21,G.entrait+s*.035,B.z,[[.118,-.022],[.135,0],[.118,.022]],0xd2b277,9,9,{sx:1.0,sz:.86})}
}
// ---- Le grenier aux voiles ---------------------------------------------------------------------------
function* voiles12(de,G){
 const M=de('socle'),{sol:F}=G,{d,g,fond:Z}=magasin11
 // La grand-voile rayée, pendue à sa vergue le long du mur de gauche : ses plis descendent jusqu'au plancher.
 {const x=2.74,z0=.62,z1=3.42;M.cyl(x,5.05,(z0+z1)/2,.045,.045,z1-z0+.36,0x9a6a3c,3,9,{rx:PI/2});for(let i=0;i<=8;i++){const z=mix(z0+.05,z1-.05,i/8);M.lathe(x,5.03,z,[[.050,-.007],[.062,0],[.050,.007]],0xd2b277,9,8,{rx:PI/2})}for(const z of [z0+.2,z1-.2])M.strand([[x,5.09,z],[x+.02,5.38,z]],()=>.012,0xd2b277,9,5)
  nappe11(M,(u,v)=>{const z=mix(z0,z1,u),y=mix(4.98,F+.10,v),p=.075*sin(u*31)*(.25+.75*v)+.03*sin(u*13+v*3);return [x-.05*v-p-.10*v*v,y+.05*v*sin(u*31+1),z]},5,11,0xf2e4c6,9,{deux:true,bandes:7,c2:0xb23a2c,uv:(u,v)=>[u*2.8,v*2],sway:.012,k:(u,v)=>.88+.12*cos(u*31)})}
 yield // La voile latine, ocre, tendue au mur du fond, sa ralingue et ses œillets. Les lés vont de gauche à droite : la toile regarde ainsi la pièce.
 {const N=de('nord'),A=[-.36,3.52,Z-.13],B=[2.92,3.36,Z-.13],C=[1.02,6.10,Z-.13],P=(u,v)=>[mix(mix(B[0],A[0],u),C[0],v),mix(mix(B[1],A[1],u),C[1],v)-.05*sin(PI*u)*(1-v),A[2]-.09*sin(PI*u)*sin(PI*min(.98,v*.9+.05))];nappe11(N,P,2,10,0xc98a3c,9,{bandes:6,c2:0xd9a050,uv:(u,v,p)=>[p[0],p[1]]})
  for(const [p,q] of [[A,C],[B,C],[A,B]])N.strand(Array.from({length:9},(_,i)=>[mix(p[0],q[0],i/8),mix(p[1],q[1],i/8)-(p===A&&q===B?.05*sin(PI*i/8):0),Z-.15]),()=>.014,0xe9dcc0,9,5);for(const p of [A,B,C])N.lathe(p[0],p[1],Z-.16,[[.024,-.006],[.036,0],[.024,.006]],brass,0,9,{rx:PI/2})}
 // Les pavillons de signaux, sur leur drisse, au-dessus de l'escalier : ils ne coupent pas la vue du large.
 {const P=u=>[mix(-.70,-1.06,u),5.52-.20*4*u*(1-u),mix(3.82,.32,u)];M.strand(Array.from({length:13},(_,i)=>P(i/12)),()=>.007,0xe9dcc0,9,4);const T9=[[0xc52323,0xf6ead0],[0x2f7391,0xf6c244],[0xf6ead0,0x2f7391],[0xf6c244,0xc52323],[0x3f7d5a,0xf6ead0],[0xf6ead0,0xc52323],[0x2f7391,0xf6ead0]];T9.forEach(([a,b],i)=>{const u=(i+.62)/7.3,p=P(u),q=P(u+.082),h=.34,y=(k,v)=>[mix(p[0],q[0],k)+.02*sin(v*4+i),mix(p[1],q[1],k)-.01-h*v,mix(p[2],q[2],k)+.03*v*sin(i*2.1),.016*v];
   if(i%3===0)M.sheet([y(0,0),y(1,0),y(.5,1)],a,9);else if(i%3===1){M.sheet([y(0,0),y(1,0),y(1,.5),y(0,.5)],a,9);M.sheet([y(0,.5),y(1,.5),y(1,1),y(0,1)],b,9)}else{M.sheet([y(0,0),y(.34,0),y(.34,1),y(0,1)],a,9);M.sheet([y(.34,0),y(.67,0),y(.67,1),y(.34,1)],b,9);M.sheet([y(.67,0),y(1,0),y(1,1),y(.67,1)],a,9)}})}
 yield // La toile que l'on taille, à plat au milieu : un trait de craie, les ciseaux, la grande règle.
 {const P=(u,v)=>[mix(-.12,2.10,v)+.03*sin(u*17),F+.012+.006*sin(u*23)*sin(v*19)+.010*(1-ease(clamp(min(u,1-u,v,1-v)*14))),mix(.98,3.16,u)+.04*sin(v*11)];nappe11(M,P,3,9,0xf4e8cc,9,{bandes:7,c2:0xe6d2a4,uv:(u,v,p)=>[p[0],p[2]]});M.strand(Array.from({length:9},(_,i)=>{const u=i/8;return [mix(.10,1.86,u),F+.026,mix(1.22,2.90,u)+.10*sin(u*3)]}),()=>.0055,0xc5452f,0,3);M.box(1.10,F+.034,2.62,1.30,.016,.075,0xd9a86a,3,{ry:.22});M.at(.34,F+.032,1.46,.9,()=>{for(const s of [-1,1]){M.box(s*.036,0,-.13,.034,.012,.30,0x9fb2cc,0,{ry:s*.15});M.lathe(s*.066,0,.11,[[.032,-.008],[.044,-.008],[.044,.008],[.032,.008]],0x55505a,0,9)}M.ball(0,.008,0,.017,.012,.017,brass,0,6)})}
 // Des voiles pliées, en pile ; des toiles roulées debout dans un fût ; deux vergues sur les entraits.
 M.at(2.70,F,4.52,0,()=>{for(const [i,c,r] of [[0,0xf2e4c6,.03],[1,0xc9683c,-.05],[2,0xe8d2a8,.06],[3,0x7f9fb4,-.02],[4,0xf6ead0,.08]])M.box(.01*i,.075+i*.135,0,.80-.03*i,.135,.62-.02*i,c,9,{ry:r,soft:.30})});for(const [x,r,c] of [[-.02,.05,0xf2e4c6],[.10,.052,0xb23a2c],[.03,.045,0x7f9fb4]])M.at(-.14+x*1.4,F,.58+r,x*9,()=>M.cyl(0,.60,0,r,r,1.10,c,9,9),{rx:.05,rz:-x*.8});fut11(M,-.12,F,.60,.74)
 for(const [x,r,c] of [[-.46,.055,0x9a6a3c],[-.62,.045,0xb58350]])de('toit-1').cyl(x,G.entrait+.10+r,2.62,r*.8,r,3.9,c,3,8,{rx:PI/2})
 yield // Le coin du marin : son coffre peint, et le contenu que l'on ne voit que couvercle levé.
 {const [x,z]=G.coffre;M.at(x,F,z,0,()=>coffre12(M));const C=de('couvercle');C.place12=[x,F+.46,z+.25];couvercle12(C)}
 {const C=de('chat'),[x,z]=G.chat;C.place12=[x,G.bas+.095,z];chatDort11(C,0,0,0,2.5,1.0,0xd98a45)}
}
// Le coffre du marin : des planches peintes en bleu, ferrées, une rose des vents sur la face. Origine : au sol, au milieu ; il regarde vers -z.
function coffre12(M){const w=.94,p=.52,h=.46,c=0x2f5f7a;for(const [x,z,W9,D9,s] of [[0,-p/2+.02,w,.04,''],[0,p/2-.02,w,.04,''],[-w/2+.02,0,.04,p-.08,'fb'],[w/2-.02,0,.04,p-.08,'fb']])M.box(x,h/2+.02,z,W9,h-.04,D9,c,11,{skip:s});M.box(0,.05,0,w-.04,.04,p-.04,0x4a2e20,3);for(const s of [-1,1]){M.box(s*.33,h/2+.02,-p/2-.006,.055,h-.04,.014,iron,0,{skip:'b'});M.box(s*w/2+s*.006,h*.60,0,.014,.05,.20,iron,0);M.strand(Array.from({length:7},(_,i)=>{const v=PI*i/6;return [s*(w/2+.02+.03*sin(v)),h*.60-.03*sin(v),.09*cos(v)]}),()=>.011,0xd2b277,9,5);for(const q of [-1,1])M.box(s*(w/2-.03),.025,q*(p/2-.05),.09,.05,.09,0x4a2e20,3)}
 M.box(0,h-.075,-p/2-.012,.12,.13,.020,brass,0);M.box(0,h-.090,-p/2-.024,.020,.045,.010,0x2a2430,0);for(let i=0;i<8;i++){const v=i*PI/4,r=i%2?.060:.105,q=[sin(v)*r,.20+cos(v)*r],n=[sin(v+PI/2)*.017,cos(v+PI/2)*.017];M.sheet([[n[0],.20+n[1],-p/2-.004],[q[0],q[1],-p/2-.004],[-n[0],.20-n[1],-p/2-.004]],i%2?0xf0dcae:0xe0ac42,0)}
 // Dedans : une vareuse pliée, un compas de laiton, un petit bateau en bouteille, un coquillage, la lettre.
 M.box(0,.30,0,w-.10,.05,p-.10,0x5a3626,3);M.box(-.24,.355,.04,.36,.085,.34,0x28406f,9,{soft:.3});M.box(-.24,.405,.04,.30,.03,.26,0x34507f,9,{soft:.3});for(let i=0;i<3;i++)M.ball(-.24,.424,-.04+i*.07,.013,.008,.013,brass,0,6)
 M.at(.03,.35,-.09,0,()=>{M.lathe(0,0,0,[[.070,-.025],[.076,-.015],[.076,.020],[.068,.026]],brass,0,14);M.disc(0,.021,0,.066,0xf6f0de,0,14);M.box(0,.026,0,.012,.004,.098,0xc52323,0,{ry:.6});M.ball(0,.030,0,.008,.005,.008,brass,0,6)});M.at(.27,.385,.05,.24,()=>{M.lathe(0,0,0,[[.0,-.20],[.050,-.19],[.066,-.15],[.066,.06],[.026,.13],[.024,.19]],0xa9cfd2,0,12,{rz:PI/2});M.cyl(-.20,0,0,.026,.028,.05,0xb98a58,3,8,{rz:PI/2});M.box(.03,-.022,0,.13,.026,.038,0x7a4a30,3);M.cyl(.03,.012,0,.004,.004,.066,0x7a4a30,3,4);M.sheet([[.035,.046,0],[.035,-.004,0],[.088,-.004,.004]],0xf6ead0,9);M.sheet([[.022,.040,0],[-.018,-.004,.004],[.022,-.004,0]],0xc52323,9)})
 M.at(.30,.335,-.16,.5,()=>{for(let i=0;i<5;i++)M.ball(.022*i-.04,.022,.0,.026-.004*i,.024-.004*i,.026-.004*i,i%2?0xf0c8a8:0xf6e0cc,0,8)});M.box(.02,.332,.12,.20,.006,.14,0xf6ead0,0,{ry:-.25});M.ball(.02,.338,.12,.018,.006,.018,0xb23a2c,0,7)}
// Le couvercle bombé, son axe à l'origine : il s'ouvre vers le mur.
function couvercle12(M){const w=.96,p=.52;M.at(0,0,-.25,0,()=>{M.lathe(0,-.005,0,[[p/2+.012,-w/2],[p/2+.012,w/2]],0x3a6f8c,11,10,{rz:PI/2,arc:PI,from:0,sx:.62});M.lathe(0,-.004,0,[[p/2-.012,w/2-.02],[p/2-.012,-w/2+.02]],0x4a2e20,3,10,{rz:PI/2,arc:PI,from:0,sx:.62});for(const s of [-1,1])for(const f of [-1,1]){const P=[[s*w/2*(f>0?1:.96),0,p/2]];for(let i=0;i<=8;i++){const v=PI*i/8;P.push([s*w/2*(f>0?1:.96),.62*(p/2+.010)*sin(v),(p/2+.010)*cos(v)])}P.push([s*w/2*(f>0?1:.96),0,-p/2]);craft.face(M,P,[s*f,0,0],f>0?0x2f5f7a:0x4a2e20,11)}
 for(const s of [-1,1])M.lathe(s*.33,-.003,0,[[p/2+.018,-.028],[p/2+.018,.028]],iron,0,10,{rz:PI/2,arc:PI,from:0,sx:.62});M.box(0,.0,-p/2-.018,.075,.11,.018,brass,0)})}
//@@ venelle.js
'use strict'
// Les deux coins du port. Entre les murs d'enceinte et les maisons restaient deux fentes, et derrière elles, le vide.
// Au sud, le mur vient s'appuyer à la maison de brique et s'ouvre d'une poterne : un portillon clos, quatre marches fleuries, et la porte de la vieille tour, sous sa lanterne.
// Au nord, une porte de jardin ferme le passage, sous son petit toit et ses roses. On regarde, on n'entre pas : ce qui est clos se voit.
// Repère de la venelle : celui du mur (quais.js) : x le long du quai, z vers l'intérieur des terres, y depuis le quai.
const venelle11={x:-2.12,R:.50,naissance:1.56,mur:.34,fond:2.25,g:-3.24,d:-1.02,pas:.27,haut:.165,tour:[-3.2,3.1,1.9]} // la poterne : milieu, demi-largeur, naissance de l'arc ; la cour : ses deux murs, son fond ; ses degrés ; la tour (decor.js) : milieu et rayon
// Le vide de la poterne, en plein cintre, puis celui de la cour, taillés dans le mur d'enceinte.
const vides11=()=>{const {x,R,naissance:t,mur,fond,g,d}=venelle11,q=R+.02,L=[[1,0,0,q-x],[-1,0,0,q+x],[0,1,0,.05],[0,0,1,.3],[0,0,-1,mur+.02]];for(let i=0;i<10;i++){const v=-PI/2+PI*(i+.5)/10,s=sin(v),c=cos(v);L.push([-s,-c,0,q*cos(PI/20)+c*t+s*x])}
 return [L,[[1,0,0,-g],[-1,0,0,d],[0,1,0,.05],[0,-1,0,9],[0,0,1,-mur],[0,0,-1,fond]]]}
// Un chat roulé en boule, le nez dans la queue.
function chatDort11(M,x,y,z,ry,s=1,c=0xd98a45){M.at(x,y,z,ry,()=>{const d=mixColor(c,0x6a3a1c,.45),p=mixColor(c,0xffffff,.62);M.ball(0,.085,0,.175,.095,.135,c,0,9);M.ball(-.10,.105,-.055,.085,.075,.075,c,0,8);M.ball(.115,.075,.03,.090,.075,.095,mixColor(c,d,.25),0,8)
 for(const f of [-1,1])M.sheet([[-.135+f*.045-.026,.155,-.055],[-.135+f*.045+.026,.155,-.055],[-.138+f*.050,.222,-.045]],d,0);M.ball(-.158,.088,-.085,.034,.026,.028,p,0,6);M.ball(-.183,.096,-.094,.010,.007,.008,0xd06a5a,0,4)
 M.strand([[.17,.05,.06],[.15,.045,-.08],[.03,.045,-.150],[-.10,.045,-.145],[-.155,.050,-.115]],u=>.036*(1-u*.45),d,0,6);for(let i=0;i<3;i++)M.lathe(-.02+i*.058,.085,0,[[.098-.006*i,-.007],[.1005-.006*i,0],[.098-.006*i,.007]],d,0,9,{rz:PI/2,sx:.96,sz:1.36,arc:PI*.9,from:PI*1.05})},{s})}
// Un pot et sa touffe, sans obstacle : personne ne monte là.
const pot11=(M,x,y,z,s,graine,fleurs,terre=0xb9603c)=>M.at(x,y,z,0,()=>{M.lathe(0,0,0,[[.12,0],[.165,.17],[.19,.24],[.205,.285],[.17,.29]],terre,0,10);futaie.touffe(M,0,.40,0,.215,{graine,fleurs,n:7,nf:6})},{s})
// Des planches debout, coupées en pointe ou au trait d'un dessus « haut(u) », leurs traverses et leurs ferrures. x0 à x1 ; f : l'épaisseur, en z.
function planches11(M,x0,x1,z,n,haut,c,pointe=0){const w=(x1-x0)/n,e=.028;for(let i=0;i<n;i++){const a=x0+.006+w*i,b=a+w-.012,m=(a+b)/2,k=[.94,1.04,.98,1.02,.95][i%5],A=haut(a),B=haut(b),P=q=>[[a,.07,q],[b,.07,q],[b,B,q],...(pointe?[[m,(A+B)/2+pointe,q]]:[]),[a,A,q]],o=[.74*k,.74*k,k,...(pointe?[k]:[]),k];for(const [q,f] of [[z-e,-1],[z+e,1]])craft.face(M,P(q),[0,0,f],c,11,o)
  for(const [u,f,H] of [[a,-1,A],[b,1,B]])craft.face(M,[[u,.07,z-e],[u,.07,z+e],[u,H,z+e],[u,H,z-e]],[f,0,0],mixColor(c,0x1c1210,.3),3);const D=mixColor(c,0xffffff,.10);if(pointe)for(const [u,f,H] of [[a,-1,A],[b,1,B]])craft.face(M,[[u,H,z-e],[u,H,z+e],[m,(A+B)/2+pointe,z+e],[m,(A+B)/2+pointe,z-e]],[f*.7,.7,0],D,3);else craft.face(M,[[a,A,z-e],[b,B,z-e],[b,B,z+e],[a,A,z+e]],[0,1,0],D,3)}}
const loquet11=(M,x,y,z,s=1)=>{M.lathe(x,y,z-.052,[[.036,-.009],[.052,0],[.036,.009]],brass,0,10,{rx:PI/2});M.box(x+s*.05,y+.11,z-.045,.20,.034,.022,iron,0,{skip:'b'})},penture11=(M,x,y,z,l,s=1)=>{M.box(x-s*l/2,y,z-.040,l,.062,.020,iron,0,{skip:'b'});M.ball(x-s*l,y,z-.042,.040,.040,.018,iron,0,6);M.cyl(x,y,z-.02,.026,.026,.12,iron,0,6)}
// La lumière d'une lanterne sur ce qui l'entoure : rien le jour, une tiédeur à la tombée de la nuit. Posée sur les pierres depuis « de ».
function tiedeur11(M,de,x,y,z,force=.5,portee=.9){const l=M.point(x,y,z);for(let i=de;i<M.n;i++){const j=i*3;if(M.F[i*2+1])continue;const dx=l.x-M.P[j],dy=l.y-M.P[j+1],dz=l.z-M.P[j+2],d=hypot(dx,dy,dz)||1e-3,c=(dx*M.N[j]+dy*M.N[j+1]+dz*M.N[j+2])/d;M.F[i*2+1]=force*clamp(.25+.75*c)/(1+(d/portee)**2)*min(1,(M.K[j]+M.K[j+1]+M.K[j+2])*.55)}}
function venelle(M,r){
 const {x,R,naissance:t,mur,fond:Z,g,d,pas,haut:h,tour:[tx,tz,tr]}=venelle11,sec=M.sec,cx=(g+d)/2,L=d-g,de=M.n;M.sec=false
 // La poterne : arc, montants d'aplomb, seuil usé, portillon bas ; on voit par-dessus.
 M.at(x,t,0,0,()=>arc8(M,R,.25,-.12,mur,-.002,{n:9,clef:.06,tons:[limestone,0xcbb08a]}));M.at(x,0,0,0,()=>montants8(M,R,0,t,-.11,mur+.01,{n:4,l:.22,saut:.07}));M.box(x,-.01,mur/2-.06,2*R+.06,.12,mur+.26,0xcdb28c,10,{skip:'bu',fade:.8})
 {const q=R-.012,z=.12,c=0x9a4a38;planches11(M,x-q,x+q,z,5,()=>.98,c,.075);for(const y of [.26,.80]){M.box(x,y,z+.050,2*q-.04,.095,.045,mixColor(c,0x2a1a10,.30),3);penture11(M,x-q,y,z,q*1.12,-1)}loquet11(M,x+q*.70,.60,z)}
 // Quatre degrés, le nez arrondi par les pas, jusqu'au seuil de la tour.
 const n=4,z0=mur+.09,y=i=>h*(i+1);for(let i=0;i<n;i++){const a=z0+pas*i,b=i===n-1?Z:a+pas+.03;M.box(cx,y(i)/2-.05,(a+b)/2,L,y(i)+.10,b-a,[0xc2a882,0xb9a07c,0xcbb18a,0xbfa680][i],10,{skip:'bu',fade:.86,soft:.05});M.box(cx,y(i)-.022,a-.012,L-.02,.045,.05,0xdcc6a0,10,{skip:'bu',soft:.3})}
 // Le dos du mur du quai, repris derrière l'arc ; de chaque côté, moellon en bas, crépi doux au-dessus.
 craft.pierced(M,g,d,0,3.92,mur,x,R+.03,t,0,1,0xcbb393,2,{shade:(u,v)=>mix(.62,1,clamp(v/1.3))})
 for(const [u,f,c,z1] of [[g-.14,1,0xe9c9a0,1.50],[d+.14,-1,0xdfe0cf,Z+.2]]){const o={skip:'fbu'+(f>0?'l':'r')},l=z1-mur,m=(mur+z1)/2;M.box(u,1.15,m,.28,2.4,l,0xcbb393,2,{...o,fade:.7});M.box(u,3.08,m,.24,1.48,l,c,1,o);M.box(u+f*.02,2.36,m,.30,.09,l,limestone,10,{skip:'fb'});M.box(u,3.86,m+.02,.42,.10,l+.06,limestone,10)}
 M.box(-1.30,1.9,Z+.10,.86,3.9,.24,0xdfe0cf,1,{skip:'bu',fade:.7});M.box(-1.30,3.88,Z+.10,.96,.10,.36,limestone,10)
 // La vieille tour descend jusqu'ici : son pied s'évase, un cordon marque l'ancien sol, sa petite porte regarde le quai.
 M.lathe(tx,0,tz,[[tr+.26,-.2],[tr+.24,h*n-.30],[tr+.10,h*n-.10],[tr+.01,h*n-.02],[tr,1.62]],0xdcc39c,2,22,{fade:.7});M.lathe(tx,1.66,tz,[[tr-.02,-.08],[tr+.09,-.03],[tr+.09,.05],[tr-.02,.10]],0xe9d6b2,10,22)
 {const v=.36,q=tr-.02;M.at(tx+q*sin(v),y(n-1),tz-q*cos(v),-v,()=>{M.at(0,0,-.02,0,()=>craft.door(M,0,.74,1.52,0x2f7f6a,r,{arch:true,steps:0}));M.box(0,-.03,-.20,1.10,.10,.34,0xdcc6a0,10,{skip:'bu'});M.sheet([[-.15,1.98,-.02],[.15,1.98,-.02],[.15,2.20,-.02],[0,2.30,-.02],[-.15,2.20,-.02]].reverse(),0x28406f,0,{single:true});M.at(0,2.13,-.024,0,()=>craft.sun(M,.21,0xf0c85a))})}
 // La lanterne pend à la clef ; les pots grimpent d'un côté, le chat dort de l'autre.
 {const z=mur+.10,k=.60;M.cyl(x,t+R-.055,z,.007,.007,.13,iron,0,4);M.box(x,t+R-.0,z-.05,.030,.030,.14,iron,0);craft.lampBody(M,x,t+R-.34,z,k)}
 for(const [i,u,v,s,c,b] of [[0,g+.24,.5,1.05,[0xe8483f,0xff8a3d,0xffffff],0xb9603c],[1,g+.20,.55,.80,[0xf59ab8,0xffffff],0x3f7f8f],[2,d-.22,.5,.86,[0xffffff,0xf6c244],0xb9603c],[3,d-.24,.7,1.12,[0xe8483f,0xf59ab8],0x3f7f8f],[3,-1.50,2.6,.92,[0xb565c9,0xffffff],0xc98a4c]])pot11(M,u,y(i),z0+pas*(i+v),s,i*7+3+(u<-2?0:4),c,b)
 chatDort11(M,d-.44,y(1),z0+pas*1.5,.5,1.0)
 M.at(d,0,1.30,-PI/2,()=>{for(const [a,l] of [[-.26,.34],[.10,.44]]){M.cyl(a,2.12,-.04,.012,.016,.10,0x5a3420,3,4,{rx:PI/2});M.strand([[a,2.12,-.06],[a,2.12-l,-.07]],()=>.012,0xc9ab74,9,3);M.ball(a,2.10-l,-.08,.075,.095,.075,a<0?0xc5452f:0x2f7391,0,7)}}) // des flotteurs pendus
 tiedeur11(M,de,x,t+R-.36,mur+.22,.85,.75)
 // Le mur rejoint la maison : un contrefort bouche l'angle, sous le même couronnement ; un pêcheur y range ses avirons.
 M.box(-2.89,2.0,-.095,.22,4.0,.99,0xcdb794,2,{fade:.72,skip:'u'});M.box(-3.24,2.0,-.18,.50,4.0,1.16,0xcdb794,2,{fade:.72,skip:'u'});M.box(-2.99,.22,-.10,.46,.46,1.03,0xa99078,2,{skip:'u',fade:.6});M.box(-3.12,4.03,-.05,.76,.13,1.16,limestone,10)
 M.sec=true;for(const [u,v,a,b,c] of [[-2.66,-.24,.045,.0,0x2f7391],[-2.60,-.42,.075,-.05,0xc5452f]])craft.oar(M,u,0,v,{rx:b,rz:a,c});M.sec=false
 // Du linge, de la fenêtre de la maison jusqu'au mur.
 {const A=[-2.70,3.42,-1.12],B=[-1.18,3.55,-.03],P=u=>[mix(A[0],B[0],u),mix(A[1],B[1],u)-.05*4*u*(1-u),mix(A[2],B[2],u)],l=hypot(B[0]-A[0],B[2]-A[2]),ux=(B[0]-A[0])/l,uz=(B[2]-A[2])/l;craft.rope(M,A,B,.05,.009,0xd9bf8e,5);for(const p of [A,B])M.lathe(p[0],p[1],p[2],[[.02,-.012],[.034,0],[.02,.012]],iron,0,6,{rx:PI/2})
  for(const [u,w,H,c] of [[.20,.34,.40,0xf4e6c8],[.46,.28,.52,0x9fc4dd],[.72,.36,.34,0xe8a08a]]){const [X,Y,q]=P(u);M.sheet([[X-ux*w/2,Y,q-uz*w/2,0],[X+ux*w/2,Y,q+uz*w/2,0],[X+ux*w/2,Y-H,q+uz*w/2,.035,.86],[X-ux*w/2,Y-H,q-uz*w/2,.035,.86]],c,9);for(const s of [-1,1])M.box(X+s*ux*w*.36,Y+.005,q+s*uz*w*.36,.014,.055,.018,0xb98350,3)}}
 M.sec=sec
}
// ---- Le coin du nord ------------------------------------------------------------------------------
// La porte du jardin : deux montants, sept planches au dessus cintré, un cœur découpé, un auvent de tuiles, des roses. Repère : le milieu du passage, le quai du côté de -z ; l : sa largeur.
function porteDeJardin11(M,l,r){
 const sec=M.sec,c=0x4f8f7a,de=M.n,q=l/2-.09;M.sec=false;for(const s of [-1,1])M.box(s*(l/2-.05),1.16,0,.13,2.36,.15,0x6a4630,3,{fade:.7,skip:'u'});M.box(0,2.26,0,l+.02,.13,.15,0x6a4630,3)
 planches11(M,-q,q,.01,6,u=>1.80+.24*cos(PI/2*u/q),c);for(const y of [.34,1.52]){M.box(0,y,.062,2*q-.03,.10,.045,mixColor(c,0x1c2a24,.35),3);penture11(M,-q,y,.01,q*1.25,-1)}loquet11(M,q*.72,1.02,.01)
 M.sheet([[0,1.46],[.075,1.555],[.070,1.605],[.036,1.625],[0,1.595],[-.036,1.625],[-.070,1.605],[-.075,1.555]].map(([x,y])=>[x,y,-.0215]),0x1c1612,0,{single:true}) // le cœur
 for(const s of [-1,1])M.at(0,2.50,.0,s>0?0:PI,()=>craft.pan9(M,l+.20,.50,.34,0xb5482f));M.box(0,2.86,0,l+.22,.09,.12,0x9a3f2a,4);for(const s of [-1,1])M.box(s*(l/2-.05),2.40,-.22,.07,.07,.44,0x6a4630,3,{rx:-.5})
 // Les roses montent le long des montants et passent sous l'auvent.
 const R9=[];for(let i=0;i<9;i++)R9.push([-l/2+.0+.05*sin(i*2.1),.30+i*.24,-.12-.03*(i%2)]);for(let i=1;i<6;i++)R9.push([-l/2+.02+i*l/6,2.32+.05*sin(i*1.7),-.16]);for(let i=0;i<4;i++)R9.push([l/2-.0,2.24-i*.26,-.13]);M.strand(R9.filter((_,i)=>i<14).map(([x,y,z])=>[x,y,z+.05]),()=>.014,0x5a4a30,3,4)
 R9.forEach(([x,y,z],i)=>{futaie.touffe(M,x,y,z,.13+.02*(i%3),{graine:i*5+1,n:3,nf:0,c:i%2?0x5f8f3f:0x78a84a});if(i%2===0||i>8)M.ball(x+.05*sin(i*3),y+.03*cos(i*2),z-.10,.052,.046,.036,[0xe8483f,0xf59ab8,0xf6d0dc][i%3],0,6)})
 M.glaze(de,(X,Y)=>mix(.74,1,ease((Y-quayLevel)/.9)));M.sec=sec
}
//@@ quais.js
'use strict'
// Le port de Heaumebourg. Un bassin fermé sur trois côtés : le quai des Mouettes, le môle des Voiliers et sa tour, la cale de radoub.
// Tout se range en quelques maillages. Les bateaux tanguent dans la carte graphique ; amarres et reflets les suivent.
const port={west:35.95,south:48.6,north:87.2,east:57.4}
const tar=0x2b2a30,weed=0x3f5a34,hemp=0xc9ab74,oldwood=0x8a6a4a,plank=0xa97f52

// ---- Pièces de port -----------------------------------------------------------------------------
Object.assign(craft,{
 // Cordage : il pend entre deux points.
 rope(M,a,b,sag=.2,r=.022,c=hemp,n=8,o={}){const p=[];for(let i=0;i<=n;i++){const u=i/n;p.push([mix(a[0],b[0],u),mix(a[1],b[1],u)-sag*4*u*(1-u),mix(a[2],b[2],u)])}M.strand(p,()=>r,c,9,4,o)},
 coil(M,x,y,z,r=.26,c=hemp,rows=4,ry=0){lovage11(M,x,y,z,r,c,rows,ry)}, // magasins.js : de vrais tours, deux torons, un bout qui file ; des anneaux empilés passaient pour une assiette
 bollard(M,x,z,y=ground(x,z),rope=true){M.at(x,y,z,x+z,()=>{M.lathe(0,0,0,[[.23,0],[.2,.06],[.16,.2],[.145,.42],[.17,.5],[.215,.56],[.21,.64],[.13,.7],[0,.71]],0x3b3844,0,11);if(rope)for(const k of [.2,.265,.33])M.lathe(0,k,0,[[.155,-.034],[.2,0],[.155,.034]],k===.265?0xb99a63:hemp,9,11)})},
 // Anneau de fer scellé dans la pierre, face à -z.
 mooring(M,x,y,z){M.box(x,y+.12,z-.03,.13,.13,.08,iron);const p=[];for(let i=0;i<=9;i++){const a=i*tau/9;p.push([x+.14*sin(a),y-.02+.14*cos(a),z-.07-.02*cos(a)])}M.strand(p,()=>.021,0x4a4652,0,5)},
 // Nasse à homards : arceaux, lattes et filet.
 trap(M,x,y,z,turn=0,s=1){M.at(x,y,z,turn,()=>{M.box(0,.03,0,.84,.05,.5,oldwood,3);for(const X of [-.38,0,.38]){const p=[];for(let i=0;i<=6;i++){const a=PI*i/6;p.push([X,.05+.32*sin(a),-.23*cos(a)])}M.strand(p,()=>.024,oldwood,3,5)}
  for(let i=1;i<6;i++){const a=PI*i/6;M.box(0,.05+.33*sin(a),-.24*cos(a),.82,.022,.05,plank,3,{rx:a-PI/2})}for(const X of [-.375,.375]){const q=[[X,.05,-.22],[X,.05,.22],[X,.28,.13],[X,.35,0],[X,.28,-.13]];M.sheet(X>0?q:q.reverse(),0x7d8f78,9)}},{s})},
 // Filet de pêche : de vraies mailles, des flotteurs de liège. Il pend entre deux coins hauts et ondule.
 net(M,a,b,drop,{cols=12,rows=6,belly=.25,c=0x6f8f86,sway=.03,corks=true}={}){
  const at=(u,v)=>{const s=sin(PI*u);return [mix(a[0],b[0],u)+.05*sin(v*7+u*9),mix(a[1],b[1],u)-drop*v*(.86+.14*sin(u*11))-.16*s*(1-v*.4),mix(a[2],b[2],u)+belly*sin(PI*v*.9)*(.5+.5*s)]},w=.0085
  const thread=(p,q,s0,s1)=>{const dx=q[0]-p[0],dy=q[1]-p[1],dz=q[2]-p[2],L=hypot(dx,dy,dz)||1,flat=abs(dy)>L*.6,ox=flat?w*(b[0]-a[0])/hypot(b[0]-a[0],b[2]-a[2]):0,oz=flat?w*(b[2]-a[2])/hypot(b[0]-a[0],b[2]-a[2]):0,oy=flat?0:w;M.sheet([[p[0]-ox,p[1]-oy,p[2]-oz,s0],[q[0]-ox,q[1]-oy,q[2]-oz,s1],[q[0]+ox,q[1]+oy,q[2]+oz,s1],[p[0]+ox,p[1]+oy,p[2]+oz,s0]],c,9)}
  for(let j=0;j<rows;j++)for(let i=0;i<cols;i++){const u=(i+(j%2)*.5)/cols,v=j/rows,V1=(j+1)/rows;if(u<=1)for(const s of [-.5,.5]){const U=u+s/cols;if(U>=0&&U<=1)thread(at(u,v),at(U,V1),sway*v,sway*V1)}}
  M.strand(Array.from({length:9},(_,i)=>at(i/8,0)),()=>.022,hemp,9,4);M.strand(Array.from({length:9},(_,i)=>at(i/8,1)),()=>.016,hemp,9,4,{sway})
  if(corks)for(let i=0;i<cols;i++){const p=at((i+.5)/cols,0);M.ball(p[0],p[1],p[2],.05,.045,.045,i%3?0xb98a58:0xc5452f,0,6)}
 },
 oar(M,x,y,z,o={}){M.at(x,y,z,o.ry||0,()=>{M.cyl(0,1.05,0,.022,.026,2.1,0xb98d5c,3,5);M.box(0,2.3,0,.15,.55,.025,o.c||0xc9a06a,3)},{rx:o.rx||0,rz:o.rz||0})},
 anchor(M,x,y,z,s=1,o={}){M.at(x,y,z,o.ry||0,()=>{M.cyl(0,.6,0,.035,.045,1.2,iron,0,7);M.box(0,1.08,0,.06,.06,.8,oldwood,3);const p=[];for(let i=0;i<=8;i++){const a=-1.15+2.3*i/8;p.push([.55*sin(a),.55-.55*cos(a),0])}M.strand(p,q=>.05-.03*abs(q*2-1),iron,0,6);for(const f of [-1,1])M.sheet([[f*.42,.2,.1],[f*.6,.46,0],[f*.42,.2,-.1]],iron,0);const g=[];for(let i=0;i<=8;i++){const a=i*tau/8;g.push([.09*sin(a),1.28+.09*cos(a),0])}M.strand(g,()=>.018,iron,0,5)},{rx:o.rx||0,rz:o.rz||0,s})},
 // Mur de quai de (ax,az) à (bx,bz) : couronnement, deux assises, algues au ras de l'eau. L'eau est à gauche du trajet.
 // porte : là où un ponton s'embarque, le couronnement s'efface sous les planches.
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
 // Pieu battu, coiffé et mangé d'algues.
 pile(M,x,z,top,r=.15,o={}){M.lathe(x,0,z,[[r*1.02,seaLevel-1],[r*1.04,seaLevel+.05],[r*.98,seaLevel+.32],[r*.94,top-.06],[r*.8,top],[0,top+.03]],0x7a5a40,3,8,o);M.lathe(x,seaLevel,z,[[r*1.12,-.3],[r*1.17,.02],[r*1.06,.2]],weed,6,8)}
})
// Entrepôt à pignon : pierre en bas, portes charretières, bois ou brique au-dessus, palan sous le faîte.
function buildStore(M,{seed=1,w=6.2,d=5.6,low=3.3,up=2.6,wall=0xd9b48a,tile=0xa8452d,brick=false,door=0x7a4a34,crest=null}={}){
 const r=dice(seed),from=M.n,i0=M.idx.length,wood=pick(palette.bois,seed),dx=-w*.13,{mur}=magasin11
 M.box(0,.28,d/2,w+.24,.56,d+.2,0x9c8a72,2,{fade:.55});M.box(0,low/2,d/2,w,low,d,0xcdb796,2,{fade:.84,skip:'u'})
 // La grande porte perce vraiment le mur : son arc, ses deux battants rabattus dedans, et derrière, la réserve (magasins.js).
 creuser8(M,i0,vide11(dx,-.3,mur+.02));creuser8(M,i0,salle11(dx))
 for(const s of [-1,1])for(let j=0;j<8;j++)M.box(s*(w/2-.12+(j%2)*.04),.55+(low-.6)*(j+.5)/8,-.02,.36+(j%2)*.16,(low-.6)/8-.02,.16,limestone,2)
 portail11(M,dx);battant11(M,dx,1,2.95,door);battant11(M,dx,-1,2.18,door);ferrures11(M,dx,crest?'saline':'voiles') // la barre et la chaîne, qui bougent, sont dans reserves.js
 M.at(0,0,0,0,()=>craft.window(M,w*.32,1.85,.8,.86,r,{stone:true,cols:3,rows:2,sill:true}));for(let i=0;i<4;i++)M.box(w*.32-.3+i*.2,1.85,-.1,.03,.86,.03,iron)
 // Étage : pans de bois serrés ou brique, trappe de chargement.
 const jut=brick?0:.22;let y=low
 if(!brick)for(let i=0;i<=6;i++)M.box(-w/2+.14+i*(w-.28)/6,y-.12,-jut*.5,.16,.24,jut+.3,wood,3)
 M.box(0,y+.1,d/2-jut/2,w+(brick?.16:.1),.2,d+jut+.06,brick?limestone:wood,brick?2:3);M.box(0,y+.2+up/2,d/2-jut/2,w,up,d+jut,brick?0xb5684a:wall,brick?7:1,{fade:.94,dim:.78,skip:'ut'})
 creuser8(M,i0,passage11(dx,y-.05,y+.25)) // l'escalier de la réserve passe au travers du plancher
 M.at(0,y+.2,-jut,0,()=>{
  if(!brick){for(let i=0;i<=8;i++)if(i!==4)M.box(-w/2+.08+i*(w-.16)/8,up/2,-.035,.13,up,.09,wood,3,{skip:'btu'});for(const v of [.07,up*.5,up-.07])M.box(0,v,-.04,w,.13,.095,wood,3,{skip:'b'});for(const s of [-1,1])for(const k of [0,1])M.box(s*(w*.31),up*(.27+.46*k),-.03,.1,1.5,.08,wood,3,{rz:s*(k?-.62:.62),skip:'btu'})}
  else for(const s of [-1,1])for(const v of [.4,1.3,2.2])M.box(s*(w/2-.1),v,-.02,.4,.36,.1,limestone,2,{skip:'b'})
  creuser8(M,i0,trappe11(M,up*.46,0)) // la trappe de chargement s'ouvre sur le grenier
  for(const s of [-1,1]){M.at(s*.68,up*.46,-.08,s*1.9,()=>{for(let i=0;i<3;i++)M.box(-s*(.11+i*.215),0,0,.205,1.74,.05,mixColor(door,0xc9a070,.2),3)});M.box(s*.76,up*.46,-.08,.14,2,.12,brick?limestone:wood,brick?2:3,{skip:'b'})}M.box(0,up*.46+1,-.08,1.8,.16,.14,brick?limestone:wood,brick?2:3,{skip:'b'});M.box(0,up*.46-.95,-.24,1.7,.1,.42,wood,3)
 })
 y+=up+.2;const h=2.2+w*.26,D=d+jut;let top=0
 M.at(0,y,D/2-jut,0,()=>{
  const q=craft.roof(M,w,D,h,tile,r,{trim:brick?0xc9b394:wood,front:brick?.16:.5});top=y+q.top;craft.gableWall(M,w,h,q,-D/2+.02,brick?0xb5684a:wall,brick?7:1);craft.gableWall(M,w,h,q,D/2-.02,brick?0xb5684a:wall,brick?7:1,1)
  if(brick)for(const s of [-1,1])for(let i=0;i<5;i++){const x=w*.5*(1-i/5.4)-.12;M.box(s*x,q.at(x/q.W)+.16,-D/2-.04,w*.105,.62,.34,limestone,2)}
  M.at(0,0,-D/2+.02,0,()=>{M.cyl(0,q.at(0)*.52,-.05,.42,.42,.07,brick?limestone:wood,brick?2:3,16,{rx:PI/2});M.cyl(0,q.at(0)*.52,-.07,.31,.31,.05,0x6f7d92,0,14,{rx:PI/2,glow:1});M.box(0,q.at(0)*.52,-.11,.04,.62,.03,wood,3);M.box(0,q.at(0)*.52,-.11,.62,.04,.03,wood,3)
   const Y=q.at(0)-.5;M.box(0,Y,-.85,.2,.24,1.7,wood,3);M.box(0,Y-.36,-.4,.12,.12,.86,wood,3,{rx:-.72});M.cyl(0,Y-.24,-1.5,.15,.15,.1,iron,0,10,{rz:PI/2});M.cyl(0,Y-1.35,-1.5,.014,.014,2.1,hemp,9,4);M.lathe(0,Y-3.1,-1.5,[[.16,0],[.25,.1],[.26,.34],[.18,.56],[.04,.72]],0xd9bf8e,9,9)})
 })
 if(crest)M.at(0,low+.12,-jut-.19,0,()=>crest(M)) // l'enseigne : magasins.js
 M.glaze(from,(X,Y)=>mix(.62,1,ease((Y-quayLevel)/1.2)));return {top}
}
// Pin maritime ou cyprès : léger, il habille les pentes.
craft.pine=(M,x,y,z,s,r,wide=1)=>layered?futaie.pin(M,x,y,z,s,r,wide):M.at(x,y,z,x*7,()=>{M.lathe(0,-.3,0,[[.16,0],[.1,.9],[.07,2]],0x6d4c36,3,6);for(let i=0;i<4;i++){const k=1-i*.21;M.lathe(r(-.05,.05),.75+i*.72,r(-.05,.05),[[.98*k*wide,0],[.86*k*wide,.12],[.42*k*wide,.72],[.05,1.24]],mixColor(0x3f6a3c,0x86a850,i*.14+r(.1)),6,8,{sway:.012*i})}},{s})
// Rocher : bosselé, clair dessus, noirci et verdi au ras de l'eau.
craft.rock=(M,x,y,z,s,r,c=0x9f9184,n=9)=>{const from=M.n;M.ball(x,y,z,s*r(.8,1.25),s*r(.6,.95),s*r(.8,1.25),mixColor(c,r()<.5?0x7f7a76:0xbcab92,r(.55)),12,n,{bump:.24,ry:r(tau)});const w=seaLevel+.02
 for(let i=from;i<M.n;i++){const j=i*3,Y=M.P[j+1],k=mix(.55,1.08,clamp(M.N[j+1]*.5+.5)),wet=y<seaLevel+1.4?1-ease((Y-w-.05)/.4):0;M.K[j]*=k*mix(1,.34,wet);M.K[j+1]*=k*mix(1,.44,wet);M.K[j+2]*=k*mix(1,.30,wet)}}

// ---- Bateaux ------------------------------------------------------------------------------------
// Coque à clins : des virures qui se recouvrent, l'étrave relevée, un tableau ou un étambot à l'arrière. L'avant regarde +z.
function buildHull(M,{L=3,W=.9,H=.62,draft=.35,c=0x8a5434,band=0xd9a441,rail=0x6b452b,n=18,k=6,stern=.45,sheer=.5,rake=.16,deck=.45,wood=0xb58a5c,under=tar}={}){
 const wide=u=>W*(u>0?sqrt(max(0,1-u**2.7)):mix(1,stern,(-u)**2.6)),rim=u=>H*(1+sheer*(u>0?1.15*u**2.3:.8*(-u)**2.2)),low=u=>-draft+(u>0?(rim(1)*.55+draft)*u**7:(rim(-1)*.25+draft)*(-u)**12)
 const P=(u,v,f,off=0)=>{const w=wide(u),y=mix(rim(u),low(u),v),x=w*max(0,1-v**2.5)**.6;return [f*(x+off*(x>.02?1:0)),y,u*L+(u>0?u**3*rake*L*(1-v*.9):-((-u)**5)*rake*.35*L*(1-v))]}
 for(const f of [-1,1])for(let j=0;j<k;j++){
  const top=j===0,wet=j>=k-2;M.color(top?band:wet?under:j%2?c:mixColor(c,0x2a1a14,.12));const first=M.n
  for(let i=0;i<=n;i++)for(const e of [0,1]){const u=i/n*2-1,v=(j+e)/k-(e||!j?0:.045),p=P(u,v,f,e?.02+W*.012:0),a=P(min(1,u+.03),v,f),b=P(max(-1,u-.03),v,f),q=P(u,min(1,v+.05),f),o=P(u,max(0,v-.05),f),A=[a[0]-b[0],a[1]-b[1],a[2]-b[2]],B=[q[0]-o[0],q[1]-o[1],q[2]-o[2]];let N=[A[1]*B[2]-A[2]*B[1],A[2]*B[0]-A[0]*B[2],A[0]*B[1]-A[1]*B[0]];if(N[0]*f<0)N=N.map(v=>-v);if(hypot(...N)<1e-6)N=[f,0,0];M.vert(p[0],p[1],p[2],N[0],N[1]+(e?-.25:.2)*hypot(...N),N[2],u*L,v*2.2+j*.37,3,0,0,e?.78:1.04)}
  for(let i=0;i<n;i++){const a=first+i*2;f>0?(M.tri(a,a+2,a+1),M.tri(a+1,a+2,a+3)):(M.tri(a,a+1,a+2),M.tri(a+1,a+3,a+2))}
 }
 // Tableau arrière.
 M.color(mixColor(c,band,.15));{const first=M.n;for(let j=0;j<=k;j++)for(const f of [-1,1]){const p=P(-1,j/k,f);M.vert(p[0],p[1],p[2],0,0,-1,p[0],p[1],11,0,0,1-.3*j/k)}for(let j=0;j<k;j++){const a=first+j*2;M.tri(a,a+1,a+2);M.tri(a+1,a+3,a+2)}}
 // Pavois intérieur, pont, lisse, étrave.
 for(const f of [-1,1]){M.color(wood);const first=M.n;for(let i=0;i<=n;i++){const u=i/n*2-1,p=P(u,0,f),y=H*deck+(rim(u)-H)*.55,q=wide(u)*.96;M.vert(p[0]*.95,p[1],p[2],-f,.2,0,u*L,0,3,0,0,.9);M.vert(f*q*.95,y,p[2]*.985,-f,.2,0,u*L,.5,3,0,0,.6)}for(let i=0;i<n;i++){const a=first+i*2;f>0?(M.tri(a,a+1,a+2),M.tri(a+1,a+3,a+2)):(M.tri(a,a+2,a+1),M.tri(a+1,a+2,a+3))}
  M.strand(Array.from({length:n+1},(_,i)=>{const p=P(i/n*2-1,0,f);return [p[0],p[1]+.02,p[2]]}),()=>.035+W*.018,rail,3,5)
  if(k>5)M.strand(Array.from({length:n+1},(_,i)=>{const p=P(i/n*2-1,1.05/k,f,.02);return p}),()=>.02+W*.013,rail,3,5)}
 M.color(wood);{const d=M.n;for(let i=0;i<=n;i++)for(const f of [1,-1]){const u=i/n*2-1,p=P(u,0,1);M.vert(f*wide(u)*.95,H*deck+(rim(u)-H)*.55,p[2]*.985,0,1,0,u*L,f*W,11,0,0,.82)}for(let i=0;i<n;i++){const a=d+i*2;M.tri(a,a+1,a+2);M.tri(a+1,a+3,a+2)}}
 M.strand(Array.from({length:8},(_,j)=>{const p=P(1,j/7,1);return [0,p[1]+(j?0:.22+H*.12),p[2]+.02]}),()=>.05+W*.022,rail,3,6);M.box(0,(rim(-1)+low(-1))/2+.08,-L*(1+rake*.35)-.03,.1+W*.03,rim(-1)-low(-1)+.3,.1,rail,3)
 return {rim,wide,P,deckAt:u=>H*deck+(rim(u)-H)*.55}
}
// Voile serrée sur sa vergue : un boudin de toile, ficelé.
craft.furl=(M,a,b,r,c,ties=6,seed=3)=>{const g=dice(seed),p=[],q=g.length;for(let i=0;i<=14;i++){const u=i/14;p.push([mix(a[0],b[0],u),mix(a[1],b[1],u)-r*.75-.02*sin(u*17),mix(a[2],b[2],u)+.02*sin(u*23)])}M.strand(p,u=>r*(.42+.58*sin(PI*clamp(u*.94+.03))**.5)*(1-.2*abs(sin(u*PI*ties))),c,9,7,{shade:.35});for(let i=0;i<ties;i++){const u=(i+.5)/ties,P=[mix(a[0],b[0],u),mix(a[1],b[1],u)-r*.5,mix(a[2],b[2],u)],R0=r*1.05*sin(PI*clamp(u*.94+.03))**.5;const o=[];for(let k=0;k<=6;k++){const h=k*tau/6;o.push([P[0],P[1]-r*.25+R0*cos(h),P[2]+R0*sin(h)])}M.strand(o,()=>.014,hemp,9,3)}}
// Haubans et leurs enfléchures : une échelle de corde de chaque bord.
craft.shrouds=(M,top,foot,n=3,steps=7,c=0x4a3f38)=>{for(let i=0;i<n;i++)craft.rope(M,[top[0],top[1],top[2]+(i-(n-1)/2)*.06],foot(i/(n-1)),0,.016,c,1);for(let j=1;j<=steps;j++){const u=j/(steps+1.5),p=i=>{const f=foot(i);return [mix(f[0],top[0],u),mix(f[1],top[1],u),mix(f[2],top[2],u)]},a=p(0),b=p(1);M.box((a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2,.014,.014,hypot(a[0]-b[0],a[2]-b[2]),c,9,{ry:atan2(b[0]-a[0],b[2]-a[2])})}}
craft.pennon=(M,x,y,z,l,h,c,dir=[1,0],sway=.12)=>{for(let k=0;k<5;k++){const a=k/5,b=(k+1)/5,p=(u,e)=>[x+dir[0]*l*u,y-.06*u-(e?h*(1-u*.9):0),z+dir[1]*l*u,sway*u];M.sheet([p(a,0),p(b,0),p(b,1),p(a,1)],c,9)}}
// La grande nef : château arrière crénelé, gaillard, hune, vergue et voile serrée, haubans, écus peints.
function buildNave(M,{L=6.6,W=2,H=1.75,c=0x8a5434,band=0xd9a441,sail=0xf2e4c6,stripe=0xb52a2a,flag=0x1f4d9c,shields=[0xc52323,0xf6ead0],half=false,lateen=false,seed=5}={}){
 const r=dice(seed),h=buildHull(M,{L,W,H,draft:.9,c,band,n:22,k:8,stern:.62,sheer:.42,deck:.5,rake:.2}),dk=h.deckAt(0)
 // Château arrière : plancher, balustres, merlons, porte et fanal.
 const zc=-L*.74,cw=W*1.5,cl=L*.46,cy=h.rim(-.8)+.28;M.box(0,cy,zc,cw+.18,.16,cl,0x7a4f30,3);M.box(0,(dk+cy)/2,zc+cl/2-.12,cw-.1,cy-dk,.12,0x9a6a40,11);M.box(-.3,dk+.62,zc+cl/2-.03,.6,1.15,.06,0x4a3026,11)
 for(const [x,z,w,d] of [[0,zc-cl/2,cw,.1],[-cw/2,zc,.1,cl],[cw/2,zc,.1,cl],[0,zc+cl/2,cw,.1]]){const long=w>d,len=long?w:d,n=Math.round(len/.42);M.box(x,cy+.52,z,w+.06,.09,d+.06,band,3);for(let i=0;i<=n;i++){const q=(i/n-.5)*len;M.box(x+(long?q:0),cy+.28,z+(long?0:q),.08,.46,.08,0x8a5a38,3)}M.box(x,cy+.2,z,long?w:.05,.2,long?.05:d,c,11);if(!(long&&z>zc))for(let i=0;i<n;i+=1){const q=((i+.5)/n-.5)*len;if(i%2===0)M.box(x+(long?q:0),cy+.72,z+(long?0:q),long?len/n:.1,.32,long?.1:len/n,mixColor(c,0xc99a60,.35),11)}}
 M.at(0,cy+.55,zc-cl/2-.06,PI,()=>craft.lampBody(M,0,.62,0,1.35));M.cyl(0,cy+.65,zc-cl/2-.06,.03,.04,.5,iron,0,6)
 // Gaillard d'avant.
 const fz=L*.86,fy=h.rim(.75)+.18;M.box(0,fy,fz,W*.98,.13,L*.24,0x7a4f30,3);for(const s of [-1,1])for(let i=0;i<4;i++)M.box(s*W*.47,fy+.26,fz-L*.1+i*L*.066,.08,.42,.08,0x8a5a38,3);for(const s of [-1,1])M.box(s*W*.47,fy+.48,fz,.1,.08,L*.24,band,3);M.box(0,fy+.48,fz+L*.12,W*.98,.08,.1,band,3);M.box(0,fy+.28,fz+L*.12,W*.94,.3,.06,c,11)
 // Beaupré, écus, écoutille, gouvernail.
 M.cyl(0,fy+.75,L*1.32,.05,.09,L*.42,0x8a5a34,3,7,{rx:PI/2-.42});for(const s of [-1,1])for(let i=0;i<7;i++){const u=-.42+i*.14;M.cyl(s*(h.wide(u)+.05),h.rim(u)-.05,u*L,.33,.33,.06,shields[i%2],0,12,{rz:PI/2});M.cyl(s*(h.wide(u)+.09),h.rim(u)-.05,u*L,.09,.07,.06,brass,0,8,{rz:PI/2})}
 M.box(0,dk+.12,L*.42,1.2,.26,1.2,0x6b452b,3);for(let i=0;i<4;i++)M.box(-.42+i*.28,dk+.27,L*.42,.07,.05,1.1,0x9a6a40,3);M.box(0,.2,-L*1.1,.14,1.9,.5,0x5a3a28,3);for(const y of [.1,.8])M.box(0,y,-L*1.07,.18,.09,.6,iron)
 for(const [x,z,k] of [[-W*.5,L*.16,0],[-W*.44,L*.26,1],[W*.5,-L*.1,0],[W*.46,L*.05,2]])k===2?craft.coil(M,x,dk,z,.24,hemp,4,-2.48):M.at(0,0,0,0,()=>k?craft.sack(M,x,z,0xd9bf8e,.9,dk):craft.barrel(M,x,z,.8,dk))
 // Mâts : hune, vergue, voile, haubans et étais.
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
// Barque de pêche : bancs, avirons, nasses, un petit mât et sa voile roulée.
function buildSmack(M,{L=2.4,W=.82,H=.58,c=0x2f7391,band=0xf6ead0,sail=0xc9683c,mast=true,load=1,seed=3}={}){
 const h=buildHull(M,{L,W,H,draft:.3,c,band,n:12,k:5,stern:.5,sheer:.62,deck:.34}),r=dice(seed),y=h.deckAt(0);for(const u of [-.62,-.05,.45])M.box(0,H*.74+(h.rim(u)-H)*.6,u*L,h.wide(u)*1.86,.05,.24,plank,3)
 for(const s of [-1,1]){M.cyl(s*W*.36,H*.86,.1,.02,.024,L*1.05,0xc9a06a,3,5,{rx:PI/2,ry:s*.08});M.box(s*(W*.36+L*.04),H*.86,L*.6,.14,.025,.46,0xc9a06a,3)}
 if(mast){M.cyl(0,y+L*.62,L*.3,.035,.055,L*1.24,0x9a6c42,3,7);const a=[.1,y+.5,L*.36],b=[-.08,y+L*1.02,-L*.12];M.strand([[0,y+L*1.12,L*.34],[0,y+.62,-L*.55]],()=>.03,0x8a5a34,3,6);craft.furl(M,[.03,y+L*1.06,L*.3],[.03,y+.72,-L*.5],.105,sail,5,seed);craft.rope(M,[0,y+L*1.2,L*.3],[0,h.rim(1)+.1,L*1.12],.06,.011,0x4a3f38,3);craft.rope(M,[0,y+L*1.2,L*.3],[0,h.rim(-1),-L],.1,.011,0x4a3f38,4);craft.pennon(M,0,y+L*1.24,L*.3,.5,.16,band,[.45,-.9],.06)}
 if(load){craft.trap(M,.12,y,-L*.34,.4,.72);craft.coil(M,-.2,y,L*.18,.17,hemp,3,.66);for(let i=0;i<7;i++)M.ball(r(-.3,.3)*W,y+.06,L*.62*r(.75,1),.16,.09,.13,i%2?0x6f8f86:0x5f7f78,9,6)}
 return h
}

// ---- Le bassin ----------------------------------------------------------------------------------
// Rivages : l'écume suit ces contours. Boîtes [x0,x1,z0,z1], ronds [x,z,r], coques [x,z,demi-longueur,demi-largeur,cap].
const shores={boxes:[[0,port.west,20,port.north+3],[0,port.east,20,port.south],[0,36.5,80,130],[43.6,53,port.north,130],[36.4,43.7,89.4,130],[35.9,37.1,68.9,72.5]],rounds:[[57.9,45.9,2.75]],hulls:[]}
const slipY=z=>quayLevel-clamp((94.2-z)*.19,0,1.72) // la cale plonge sous l'eau
// Le pays d'alentours.js, s'il est chargé, garde la grève et le sentier au sud ; le port n'y ajoute qu'un talus au dos des maisons.
port.land=typeof lande==='object'?lande:null
const bank=(x,z)=>{ // relief derrière les quais : prés et falaises, jusqu'à la mer
 const n=.5*sin(x*.31+z*.17)+.35*sin(x*.13-z*.29+2),sea=ease((x-57)/9)
 return z<68?port.land?mix(-1.72,-5.2,ease((38.8-z)/6)):mix(-1.72+7.4*ease((40.5-z)/19)*(1+.12*n),-4,sea):mix(-1.72+7*ease((z-97)/20)*(1+.14*n)*mix(.5,1,ease((x-14)/20)),-4,ease((x-53.5-.16*(z-88))/8))}
const hilltop=(x,z)=>max(bank(x,z),port.land?port.land.sol(x,z):-9)
// Sous le port et au large, ce pays passe sous l'eau : son relief s'arrêtait à l'ancien quai et fermait la mer d'un banc de sable.
if(port.land?.maillage){const {H,rive,maillage}=port.land,P=maillage.geometry.attributes.position;for(let i=0;i<P.count;i++){const x=P.getX(i),z=P.getZ(i);if(x>25&&z>20&&z<160&&(x>rive(z)+2||z>(x>34.2?39.5:41)&&z<97))P.setY(i,H[i]=min(H[i],-4.6));else if(x>33&&x<41&&z>38.6&&z<41.1)P.setY(i,H[i]=min(H[i],x<34.2?-1.58:-1.63))}P.needsUpdate=true} // au ras de la réserve du saleur, le pré reste sous le plancher, jusque dans son coin du couchant
if(port.land){shores.boxes[1][2]=38;for(let z=18;z<40;z++){let a=20,b=60;for(let k=0;k<9;k++){const m=(a+b)/2;port.land.sol(m,z+.5)>seaLevel?a=m:b=m}shores.boxes.push([0,a,z,z+1])}}
soilWorks.push(N=>{
 const {dalle,herbe,terre,planche,galet,brique,pave}=soil,flat=(x,z)=>quayLevel-ground(x,z),pools=[[33.6,54.3,1.5],[30.6,64.6,1.4],[33.2,70.4,1.7],[31.2,78.6,1.5],[33.9,82.4,1.1],[39.5,46.8,1.3],[50.4,46.4,1.2],[46.4,88.7,1.3]]
 const soak=(x,z)=>{let k=.02;for(const [X,Z,r] of pools)k=max(k,.36*Math.exp(-((x-X)**2+(z-Z)**2)/(r*r)));return k}
 // Quai des Mouettes : de grandes dalles le long de l'eau, des pavés devant les maisons, un filet de brique entre les deux.
 N.patch(strip(31.05,35.4,43.8,89.2),6,50,{a:dalle,uv:(u,v,x,z)=>[z,x-31.05],wet:(u,v,x,z)=>soak(x,z)+.13*ease((x-33)/2.4)})
 N.patch(strip(27.4,30.85,43.8,89.2),5,50,{a:pave,rang:9,uv:(u,v,x,z)=>[z,x],wet:(u,v,x,z)=>soak(x,z),blend:(u,v,x,z,e)=>.45*e*(1-u)})
 N.patch(strip(30.85,31.05,43.8,89.2),1,50,{a:brique,uv:(u,v,x,z)=>[z,.3+u*.2],c:0xf0dfd6})
 // Môle des Voiliers, terre-plein de la cale.
 N.patch(strip(35.4,59.4,43.4,48.2),30,7,{a:dalle,uv:(u,v,x,z)=>[x,z-43.4],wet:(u,v,x,z)=>soak(x,z)+.12*ease((z-46)/2),blend:(u,v,x,z,e)=>.3*e*(1-v)})
 N.patch(strip(43.6,53.4,87.6,93),12,7,{a:dalle,uv:(u,v,x,z)=>[x,z],wet:(u,v,x,z)=>soak(x,z)+.03,blend:(u,v,x,z,e)=>.9*ease((v-.5)/.4)+.8*ease((u-.72)/.28)})
 N.patch(strip(35.2,36.4,87.4,96),2,9,{a:dalle,bord:null,uv:(u,v,x,z)=>[z,x],wet:.05,blend:(u,v)=>.7*ease((v-.6)/.4)})
 // La cale : galets et longrines, mouillée jusqu'au plan d'eau.
 N.patch(strip(36.4,43.6,84.6,96),12,18,{a:galet,b:terre,uv:(u,v,x,z)=>[x,z],c:(u,v,x,z)=>z<90.2?0xb4bd98:0xfff2de,wet:(u,v,x,z)=>.02+.34*ease((91.6-z)/2),blend:(u,v)=>.7*ease((v-.86)/.14),lift:(x,z)=>slipY(z)-ground(x,z)+.01})
 // Le ponton : des planches lavées par les embruns.
 for(const [x0,x1,z0,z1,n] of [[35.2,46.95,74.72,77.28,18],[46.95,51.65,73.7,78.3,8]])N.patch(strip(x0,x1,z0,z1),n,5,{a:planche,bord:null,uv:(u,v,x,z)=>[z,x],c:new T.Color(.92,1.06,1.40),wet:(u,v,x,z)=>.0+.2*(1-ease(min(v,1-v)/.24))+.16*Math.exp(-((x-42.5)**2+(z-75.7)**2)/1.6)+.18*Math.exp(-((x-49.6)**2+(z-77)**2)/1.2)})
 // Prés, talus et falaises : le port ne donne jamais sur du vide.
 // Là où le relief du pays passe au-dessus du talus, celui-ci plonge franchement : les deux se croisent net, sans jamais courir l'un contre l'autre.
 const land=(x,z)=>{const b=bank(x,z),s=port.land?port.land.sol(x,z):-99;return b-1.4*ease((s-b+.3)/.4)-ground(x,z)};N.patch(port.land?(u,v)=>[mix(25,64,u),mix(43.8,32.8,v)]:(u,v)=>[mix(12,68,u),mix(43.8,14,v**1.15)],26,port.land?6:16,{a:herbe,b:terre,blend:(u,v,x,z,e)=>.22+.3*e+.75*ease((x-56)/4),wet:-.4,lift:land,rang:5,contour:null})
 const north={a:herbe,b:terre,blend:(u,v,x,z,e)=>.2+.3*e+.75*ease((x-50-.12*(z-88))/5),wet:-.4,lift:land,rang:5,contour:null}
 N.patch(strip(12,35.3,88.6,96),9,4,north);N.patch(strip(43.7,70,88.6,96),12,4,north);N.patch((u,v)=>[mix(12,70,u),mix(96,134,v**1.2)],24,13,north)
})

quarter='quai'
// Murs du bassin, anneaux, échelles et escalier d'eau.
chantier(M=>{const r=dice(191),q=quayLevel
 craft.seawall(M,port.west,port.south,port.west,port.north,r,{porte:[74.7-port.south,77.3-port.south]});craft.seawall(M,port.east-.2,port.south,port.west,port.south,r);craft.seawall(M,port.west,port.north,36.4,port.north,r);craft.seawall(M,43.6,port.north,52.6,port.north,r)
 craft.seawall(M,36.4,port.north+.07,36.4,95.4,r);craft.seawall(M,43.6,95.4,43.6,port.north+.07,r)
 for(const z of [50.6,55.2,61.6,66.4,80.6,84.6])M.at(port.west,0,z,-PI/2,()=>craft.mooring(M,0,q-.42,-.02));for(const x of [38.6,42.8,47,51.6,55.4])M.at(x,0,port.south,PI,()=>craft.mooring(M,0,q-.42,-.02))
 for(const [x,z,y] of [[port.west,64.4,-PI/2],[port.west,82.6,-PI/2],[45,port.south,PI]])M.at(x,q,z,y,()=>{for(const s of [-1,1])M.box(s*.24,-.55,-.09,.05,1.5,.05,iron);for(let i=0;i<5;i++)M.box(0,.02-i*.27,-.09,.46,.035,.035,iron)})
 // Escalier d'eau : on y accoste les barques.
 for(let i=0;i<7;i++){const top=q+.06-i*.155,z=69.3+i*.46;M.box(36.52,(top-3.3)/2,z,1.14,top+3.3,.5,i>4?0x6f7a58:pick([0xc9b290,0xbba383],i),i>4?2:10,{soft:.2})}M.box(37.12,q-.75,70.7,.16,1.5,3.5,0xa08a6c,2)
 // Bittes, glènes, défenses de bois.
 for(const z of [50.2,53.6,61.9,66,73.6,80,84.2])craft.bollard(M,35.56,z,q+.12);for(const x of [39.4,43.6,49.8,54.6])craft.bollard(M,x,48.22,q+.12);for(const x of [46,50.4])craft.bollard(M,x,87.62,q+.12)
 for(const [x,z,ry] of [[34.7,53.2,-2.5],[34.8,62.4,-2.2],[34.75,79.5,-2.8],[44.2,47.7,2.2],[50.4,47.6,2.5],[47,88.5,-.9]]){craft.coil(M,x,q,z,.27,hemp,4,ry);post(x,z,.26)}
 for(const z of [51.8,58.6,60,78.6,82])craft.pile(M,36.16,z,q-.08,.13);for(const x of [40.8,45.6,48.6,53])craft.pile(M,x,48.8,q-.08,.13)
 for(const [x,z] of [[29,64.2],[29,69.8],[34.3,86.2],[33.4,48.05],[41.4,48],[52.6,48],[46.2,88.2]])craft.lampPost(M,x,z,2.7)
 // Ponton : longrines, pieux, garde-corps de corde, échelle et panier de pêche.
 for(const s of [-1,1]){M.box(41.2,q-.13,76+s*1.24,11.9,.2,.16,0x7d5c40,3);M.box(49.3,q-.13,76+s*2.25,4.75,.2,.16,0x7d5c40,3)}M.box(51.6,q-.13,76,.16,.2,4.5,0x7d5c40,3);M.box(46.95,q-.13,76,.16,.2,4.5,0x7d5c40,3);M.box(43.4,q-.06,76,16.2,.1,2.3,0x3a2f2a,3,{skip:'t'})
 for(let i=0;i<8;i++)for(const s of [-1,1]){const x=36.7+i*2.05,wide=i>4,z=76+s*(wide?2.32:1.38),tall=i%2===0||wide;craft.pile(M,x,z,q+(tall?.78:.1),.13)}
 for(const s of [-1,1])for(let i=0;i<2;i++){const x=36.7+i*4.1;craft.rope(M,[x,q+.68,76+s*1.38],[x+4.1,q+.68,76+s*1.38],.16,.022,hemp,7)}for(const s of [-1,1])craft.rope(M,[46.95,q+.7,76+s*2.32],[51.05,q+.7,76+s*2.32],.17,.022,hemp,7)
 craft.lampPost(M,50.9,78,2.4);craft.barrel(M,50.9,74.2,.85);craft.trap(M,47.7,q,74.1,.3,.8);craft.trap(M,48.6,q,74,-.2,.8);craft.coil(M,47.6,q,77.8,.24,hemp,4,2.2);craft.basket(M,50.2,q,74.1,r,(x,y,z)=>{M.disc(x,y-.005,z,.205,0x454a34,0,14);let h=y+.012;for(const [id,L,u,w,c,suite] of [['bar',.47,-.010,-.076,.42],['maquereau',.45,.018,.062,.30+PI,1],['dorade',.40,.030,.005,1.92,1],['rouget',.35,-.040,.004,-.62]]){couche9(M,id,x+u,h,z+w,c,L,id==='rouget'?{rz:.13}:{});if(suite)h+=flanc9(id,L)*(id==='dorade'?.95:1.35)}});for(const [x,z,r] of [[47.7,74.1,.34],[48.6,74,.34],[47.6,77.8,.24],[50.2,74.1,.26],[50.9,74.2,.3]])post(x,z,r) // nasses, cordage, panier et baril : on les contourne
 for(const [x,z,k] of [[51.3,77.4,.12],[51.35,77.0,.07]])craft.oar(M,x,q,z,{rz:-k,c:0x2f7391})
})
// Le mobilier du quai : grue, nasses, filets qui sèchent, poisson pendu, ancre, charrette.
chantier(M=>{const r=dice(193),q=quayLevel
 for(const [x,z,s] of [[28.8,55.7,.72],[28.74,56.5,.6],[29.42,56.2,.5],[29.7,79.4,.7],[34,85.4,.8]])craft.crate(M,x,z,s);for(const [x,z] of [[29.6,55],[30.3,54.7],[34.1,66.4],[28.95,84.5]])craft.barrel(M,x,z);craft.barrel(M,29.9,54.8,.85,q+.86)
 // Grue à roue : l'écureuil de bois marche dans la grande roue, la charge monte au-dessus du bateau.
 M.at(33.75,q,59.7,0,()=>{
  M.box(0,.09,0,2.9,.18,3.5,0x7a5838,3,{fade:.6});for(const x of [-1.25,1.25])for(const z of [-1.5,1.5]){M.box(x,2.3,z,.24,4.4,.24,0x7d5637,3,{fade:.7});M.box(x*.86,3.95,z,.13,1.15,.13,0x7d5637,3,{rz:x>0?.72:-.72})}
  for(const z of [-1.5,1.5]){M.box(0,4.4,z,2.9,.24,.24,0x7d5637,3);M.box(0,2.02,z,2.5,.2,.18,0x7d5637,3)}for(const x of [-1.25,1.25]){M.box(x,4.4,0,.24,.24,3.2,0x7d5637,3);M.box(x,1.05,0,.13,3,.13,0x7d5637,3,{rx:x>0?.95:-.95})}
  M.at(0,4.5,0,PI/2,()=>{const o=craft.roof(M,3.6,2.9,1.7,0x9a4a3a,r,{front:.35,back:.35,over:.35});for(const f of [-1,1])craft.gableWall(M,3.6,1.7,o,f*1.44,0xa9794c,11,f)})
  // Flèche, contrefiche, poulie.
  M.box(2.75,5.05,-1.5,5.7,.26,.28,0x8a6240,3,{rz:.3});M.box(1.95,3.35,-1.5,3.7,.2,.22,0x8a6240,3,{rz:.86});M.box(.2,2.6,-1.5,.3,5,.3,0x7d5637,3);M.cyl(5.32,5.72,-1.5,.24,.24,.14,iron,0,12,{rx:PI/2});M.cyl(5.32,5.72,-1.5,.1,.1,.34,brass,0,8,{rx:PI/2});craft.rope(M,[5.32,5.95,-1.5],[.2,4.95,-1.3],.05,.02,hemp,5);craft.rope(M,[.2,4.95,-1.3],[.1,2.4,-.4],.02,.02,hemp,3)
 });wall(33.75,59.7,2.7,3.3)
 // Nasses empilées, filets tendus entre des perches, morues au vent.
 for(const [x,z,k,t] of [[34.03,82.95,0,.1],[33.98,83.65,0,-.08],[34.03,84.35,0,.05],[33.98,83.3,1,0],[34.03,84.0,1,.12],[34,83.65,2,-.05]])craft.trap(M,x,q+.02+k*.36,z,PI/2+t,1.05);post(34.03,83.15,.5);post(34.03,84.15,.5) // la porte de la halle aux Voiles (81,2) reste dégagée
 for(const [z,c,k] of [[73.95,0x6f8f86,1],[74.9,0xa8795a,-1]]){for(const s of [-1,1]){M.cyl(30.3+s*1.02,q+1.15,z,.045,.06,2.3,oldwood,3,7);M.box(30.3+s*1.02,q+.5,z+.28*k,.06,1.15,.06,oldwood,3,{rx:-.5*k})}M.cyl(30.3,q+2.18,z,.035,.035,2.3,oldwood,3,6,{rz:PI/2});craft.net(M,[29.32,q+2.12,z],[31.28,q+2.12,z],1.75,{belly:.22*k,c})}wall(30.3,74.05,2.16,.44,false);wall(30.3,74.8,2.16,.44,false)
 M.at(29.15,q,77.5,PI/2,()=>{for(const s of [-1,1]){M.cyl(s*.95,1.05,0,.045,.055,2.1,oldwood,3,6);M.box(s*.95,.06,0,.1,.12,.8,oldwood,3)}for(const y of [1.25,1.98])M.cyl(0,y,0,.028,.028,2,oldwood,3,5,{rz:PI/2});for(let i=0;i<13;i++){const y=i%2?1.25:1.98,x=-.84+i*.14;M.at(x,y-.24,.03,PI/2+.25*sin(i*3),()=>poisson9(M,['bar','maquereau','dorade'][i%3],{fin:0,long:.44}),{rx:-PI/2})}});wall(29.15,77.5,.44,2.04,false)
 craft.anchor(M,28.9,q+.1,70.9,1.15,{ry:-PI/2,rx:-.2});post(28.9,70.9,.4)
 M.at(33.8,q,64,.5,()=>{ // charrette à bras
  for(const s of [-1,1]){const w=[];for(let i=0;i<=14;i++){const a=i*tau/14;w.push([s*.52,.42+.4*sin(a),.4*cos(a)])}M.strand(w,()=>.035,0x7d5637,3,5);for(let i=0;i<4;i++)M.box(s*.52,.42,0,.03,.78,.05,0x8a6240,3,{rx:i*PI/4});M.cyl(s*.52,.42,0,.08,.08,.14,iron,0,8,{rz:PI/2});M.box(s*.4,.58,-.5,.06,.07,2.3,0x8a6240,3,{rx:.06})}
  M.box(0,.56,.1,.9,.06,1.3,plank,11);for(const s of [-1,1])M.box(s*.44,.76,.1,.05,.34,1.3,0x9a6a40,11);M.box(0,.76,.74,.9,.34,.05,0x9a6a40,11);for(let i=0;i<9;i++)couche9(M,['bar','rouget','dorade'][i%3],r(-.32,.32)*.7,.62+r(.12),r(-.35,.6)*.85,r(6),.42)});post(33.8,64,.7)
 for(const [x,z,s] of [[39.28,44.86,.7],[39.92,44.88,.52],[35.40,44.82,.5],[51.17,45.02,.56],[46.2,45.1,.6]])craft.crate(M,x,z,s);for(const [x,z] of [[34.1,45.2],[34.8,45],[50.52,45.08],[45.3,45]])craft.barrel(M,x,z);craft.barrel(M,34.45,45.1,.85,q+.86);for(const [x,z,c] of [[39.62,45.42,0xd9bf8e],[40.12,45.36,0xc9a878],[51.2,45.48,0xd9bf8e]])craft.sack(M,x,z,c);craft.crate(M,39.36,44.84,.55,q+.7,.4)
 // Billes de bois, planches et chevalets de la cale.
 for(let k=0;k<3;k++)for(let i=0;i<4-k;i++)M.cyl(45.1+i*.5+k*.25,q+.24+k*.42,91.2,.23,.25,3.4,i%2?0xb08c68:0x9a7558,grain.ecaille,9,{rx:PI/2,ry:r(-.03,.03)});for(let i=0;i<7;i++)M.box(48.7,q+.08+i*.11,91.6+r(-.05,.05),.9,.09,3,i%2?0xc99c68:0xb98a58,3,{ry:r(-.04,.04)});for(const [x,z,s] of [[50.4,88.6,.62],[51.1,89.1,.5]])craft.crate(M,x,z,s);craft.trap(M,49.2,q+.02,88.7,.4);craft.trap(M,49.3,q+.38,88.7,.2)
})
wall(39.6,44.86,1.3,.72,false);for(const [x,z,r] of [[34.4,45.1,.62],[50.9,45.15,.64],[45.7,45.1,.75]])post(x,z,r) // entre deux portes, jamais devant : la caisse du milieu barrait celle de la maison

// ---- Les rangées qui ferment le port ------------------------------------------------------------
const quayRow=(list,o)=>chantier(M=>{for(const [x,z,turn,fn] of list)M.at(x,quayLevel,z,turn,()=>fn(M))},o)
const houseHere=o=>M=>buildHouse(M,{d:4.8,ivy:false,...o})
quayRow([[31.2,44.2,PI,houseHere({seed:44,w:4.8,floors:3,wall:0xf3c8a4,shutter:0x2f7391})],[36.7,44.2,PI,M=>buildStore(M,{seed:7,w:6,wall:0xe2c092,tile:0xa8452d,crest:enseigne11})]])
quayRow([[42.3,44.2,PI,houseHere({seed:29,w:4.6,floors:2,wall:0xcfe0dc,plan:'long',barrel:false})],[48,44.2,PI,M=>buildStore(M,{seed:12,w:6.2,brick:true,tile:0x4a6d94,door:0x35566a})],[53.5,44.2,PI,houseHere({seed:51,w:4.5,floors:2,wall:0xf6e2b4,barrel:false})]])
quayRow([[31.5,88.9,0,houseHere({seed:47,w:5,floors:3,wall:0xd6dfe6,shutter:0xc9553c,barrel:false})],[49.4,94.4,0,houseHere({seed:62,w:4.4,floors:1,wall:0xf4e4c8,tile:0x62717f,plan:'long',barrel:false})]],{cast:false})
// Ce que l'on voit par les portes des deux magasins : un maillage pour chacun, sans ombre, que l'on ne dessine que du côté de la rue et d'assez près (boutiques.js).
// La pièce où l'on marche (reserves.js) reprend ce maillage, lot par lot.
for(const [x,w,brique,g] of [[36.7,6,false,'saline'],[48,6.2,true,'voiles']]){chantier(M=>M.at(x,quayLevel,44.2,PI,()=>{magasin11.vues[g]={lots:reserve11(M,-w*.13,g)};grenier11(M,3.3+.2+2.6*.46,brique?0:-.22,g);if(brique)M.at(48-36.7,3.42,-.41,0,()=>poissonsEnseigne11(M))}),{cast:false}) // les poissons de l'enseigne du saleur vont avec l'autre magasin : ceux de la saline servent aussi dans la pièce
 works.push(()=>{const m=magasin11.vues[g].m=town.children.at(-1);montres9.push({m,x,z:44.2,phi:PI})})}
for(const [x,z,w,d] of [[31.2,41.8,5,4.8],...murs11(36.7,6),[42.3,41.8,4.8,4.8],...murs11(48,6.2),[53.5,41.8,4.7,4.8],[31.5,91.3,5.2,4.8],[49.4,96.8,4.6,4.8],[27.5,47.2,1.2,5.4],[27.5,86.6,1.2,4.6],[28.4,44.18,.74,.48],[28.5,89.08,.94,.24]])wall(x,z,w,d);post(28.52,44.6,.15) // les deux derniers : le contrefort de la venelle, la porte du jardin ; puis les avirons
// Murs d'enceinte aux deux angles, percés d'une porte fermée ; la tour du môle ; ses rochers.
chantier(M=>{const r=dice(197),q=quayLevel
 for(const [z,w,c,poterne] of [[47.2,5.6,0x35566a,true],[86.6,4.8,0x7a4a34,false]])M.at(28.1,q,z,-PI/2,()=>{const f=M.n,i0=M.idx.length;M.box(0,2,.55,w,4,1.1,0xd2bb98,2,{fade:.8})
  // Au sud, une poterne s'ouvre à côté de la grande porte, sur l'escalier d'une venelle (venelle.js) ; là, le mur s'amincit.
  let a=-w/2-.05;if(poterne){for(const v of vides11())creuser8(M,i0,v);a=venelle11.d;M.box((a-w/2-.05)/2,3.98,.13,a+w/2+.05,.16,.50,limestone,10)}M.box((a+w/2+.05)/2,3.98,.5,w/2+.05-a,.16,1.24,limestone,10)
  for(let i=0;i<5;i++){const x=-w/2+(i+.5)*w/5,e=poterne&&!i?.36:.5;M.box(x,4.25,e/2+.05-(e<.5?.03:0),w/9,.62,e,0xe0caa6,2)}
  craft.door(M,0,1.7,2.7,c,r,{arch:true});if(poterne){craft.ivy(M,-2.05,2.45,1.5,1.35,r,0xffffff);craft.ivy(M,2.25,.2,.9,3.5,r,0xffffff)}else craft.ivy(M,-w*.3,.2,1.4,3.4,r,0xffffff);craft.bracketLamp(M,1.35,2.4);M.glaze(f,(X,Y)=>mix(.66,1,ease((Y-q)/1.1)));if(poterne)venelle(M,r)})
 M.at(28.52,q,88.98,0,()=>porteDeJardin11(M,.94,r)) // le coin du nord
 for(const [x,l] of [[33.65,.5],[39.86,.4],[44.75,.7],[51.18,.6],[56,1.4]])M.box(x,q+2.4,41.6,l,5,.4,0xc4ae90,2) // ce qui bouche les fentes entre deux maisons, et rien que cela : un mur d'un seul tenant traversait les magasins
  const ty=q;if(typeof tour11!=='function'){tower(M,57.9,45.9,8.6,2.05,0xa8452d,q);M.at(57.9,ty,45.9,0,()=>{ // sinon la tour du Guet : bientour.js
  M.lathe(0,0,0,[[2.62,-2.4],[2.5,.1],[2.3,.5]],0xbda788,2,16);for(const y of [3,5.9])M.lathe(0,y,0,[[2.1,-.1],[2.2,0],[2.1,.1]],limestone,2,16)
  M.at(-2.05,0,.55,PI/2+.26,()=>craft.door(M,0,1,2.1,0x35566a,r,{arch:true,steps:1}));for(const [a,y] of [[-.3,4.4],[-1.7,4.4],[.9,4.4],[-1,2.2]])M.at(2.04*sin(a),y,-2.04*cos(a),-a,()=>craft.window(M,0,0,.42,.86,r,{stone:true,cols:1,rows:3,sill:false,rond:true}))
  M.box(0,4.3,2.12,.5,.95,.12,0x6f7d92,0,{glow:.8});for(const s of [-1,1])M.box(s*.32,4.3,2.16,.13,1.1,.14,limestone,2)
  craft.banner(M,0,3.7,.9,1.6,0x1f4d9c,m=>craft.sun(m,.6))})
 M.at(57.9,ty+3.3,48.0,PI,()=>craft.bracketLamp(M,0,0,.5))}
 // Enrochement du môle, balise de bois.
 for(const [x,z,k] of [[60.4,47.2,1.5],[61.7,45.6,1.7],[60.9,43.4,1.8],[62.9,47.6,1.3],[64.2,46.6,1.5],[65.6,48.1,1.2],[63.4,44.1,1.9],[66.9,47.4,1.2],[68,48.9,1.1],[59.7,49,.9],[62.2,49.2,.8],[65,42.6,1.6]])craft.rock(M,x,seaLevel+.12,z,k,r);for(const [x,z] of [[68.3,49],[66.2,47.8],[64,46.9]])M.at(x,seaLevel+.8,z,x,()=>{M.cyl(0,1,0,.06,.09,2.6,oldwood,3,6);M.box(0,2.2,0,.5,.1,.1,x>68?0xc5452f:0xf6ead0,3)})
},{});wall(57.9,45.9,4.4,4.4)
for(const [x,z,k] of [[60.4,47.2,1.5],[61.7,45.6,1.6],[62.9,47.6,1.3],[64.2,46.6,1.4],[65.6,48.1,1.1],[66.9,47.4,1.1],[68,48.9,1],[59.7,49,.85],[62.2,49.2,.8]])shores.rounds.push([x,z,k*.92])

// La cale de radoub : une coque en chantier sur ses tins, le hangar ouvert, la marmite de brai.
chantier(M=>{const r=dice(199),q=quayLevel
 M.at(40,slipY(91.6)+.34,91.9,PI,()=>{
  const h=buildHull(M,{L:3.5,W:1.28,H:1.06,draft:.62,c:0xc99c68,band:0xd9b07a,rail:0xb98a58,under:0xb98a58,n:16,k:7,stern:.5,sheer:.5,deck:.12,wood:0xb98a58})
  // Couples encore nus : on voit la carcasse du navire.
  for(let i=0;i<9;i++){const u=-.72+i*.175,w=h.wide(u)*.93,y0=h.deckAt(u),y1=h.rim(u)+.62;for(const s of [-1,1])M.strand([[0,y0-.02,u*3.5],[s*w*.72,y0+.05,u*3.5],[s*w*.98,mix(y0,y1,.4),u*3.5],[s*w*1.03,y1,u*3.5]],()=>.05,0xb0824f,3,5)}
  for(const s of [-1,1]){M.strand(Array.from({length:9},(_,i)=>{const u=-.72+i*.175;return [s*(h.wide(u)*.97+.04),h.rim(u)+.42,u*3.5]}),()=>.045,0xd1a770,3,4);for(let i=0;i<5;i++){const u=-.6+i*.3,x=h.wide(u);M.box(s*(x+.62),.12,u*3.5,.13,2.05,.13,0x8a6240,3,{rz:s*.62});M.box(s*(x+1.2),-.72,u*3.5,.42,.12,.42,0x7a5838,3)}}
  for(let i=0;i<6;i++)M.box(0,-.86,-2.9+i*1.15,.95,.42,.34,0x7a5838,3)
 },{rx:-.12});post(40,91.6,1.9,true,1.9);post(40,89.4,1.3,true,1.3);post(40,94,1.4,true,1.4)
 for(const x of [38.2,41.8])M.box(x,slipY(90)-.02,90,.24,.2,10.4,0x7a5a40,3,{rx:-.188})
 // Barque tirée au sec.
 M.at(42.5,slipY(89.9)+.36,89.9,2.72,()=>buildSmack(M,{L:1.65,W:.62,H:.46,c:0xc5452f,band:0xf6ead0,mast:false,load:0,seed:8}),{rx:.17,rz:.26})
 // Hangar : poteaux, fermes, toit de tuiles brunes, établi, planches qui sèchent.
 M.at(40,q,97.4,0,()=>{for(const x of [-3.9,-1.3,1.3,3.9])for(const z of [-2.2,2.2]){M.box(x,1.75,z,.26,3.5,.26,0x7d5637,3,{fade:.6});M.box(x,.12,z,.5,.24,.5,0xb7a48b,2)}for(const z of [-2.2,2.2]){M.box(0,3.5,z,8.6,.26,.26,0x7d5637,3);for(const x of [-3.9,-1.3,1.3,3.9])for(const s of [-1,1])if(abs(x+s*.6)<4.2)M.box(x+s*.42,3.05,z,.12,1.15,.12,0x7d5637,3,{rz:s*.72})}
  M.at(0,3.6,0,PI/2,()=>{const o=craft.roof(M,4.9,8.3,2.1,0x8a4a38,r,{front:.4,back:.4,over:.6});for(const f of [-1,1])craft.gableWall(M,4.9,2.1,o,f*4.05,0xa9794c,11,f)});M.box(0,1.7,2.32,7.9,3.4,.1,0x9a6f45,11);for(let i=0;i<5;i++)M.box(-3+i*1.5,1.7,2.24,.1,3.4,.1,0x7d5637,3)
  M.box(-2.5,.86,.9,2.1,.1,.8,plank,3);for(const x of [-3.3,-1.7])M.box(x,.42,.9,.12,.84,.7,0x7d5637,3);for(let i=0;i<4;i++)M.cyl(-3.1+i*.4,1,.9,.025,.03,.5,i%2?iron:0xb98d5c,3,5,{rz:PI/2,ry:i});for(let i=0;i<6;i++)M.box(2.6,.7+i*.24,1.95,2.3,.07,.36,i%2?0xc99c68:0xb98a58,3);for(const s of [-1,1])M.box(2.6+s*.9,1.2,1.95,.1,2.4,.4,0x7d5637,3)
  for(let i=0;i<5;i++)craft.oar(M,-3.7+i*.24,0,2.1,{rx:.05,c:[0x2f7391,0xc5452f,0xf6ead0][i%3]});craft.lampBody(M,0,3.05,-1.9,1.1);M.cyl(0,3.4,-1.9,.012,.012,.4,iron,0,4)})
 for(const s of [-1,1])wall(40+s*3.9,97.4,.5,5);wall(40,99.7,8.4,.6)
 // Marmite de brai sur son feu.
 M.at(45.6,q,89.2,0,()=>{for(let i=0;i<8;i++){const a=i*tau/8;M.ball(.42*sin(a),.08,.42*cos(a),.15,.12,.14,0x8a7f74,2,6,{bump:.2})}M.lathe(0,.34,0,[[.0,0],[.26,.05],[.36,.24],[.35,.42],[.39,.46]],0x2a2830,0,12);M.disc(0,.74,0,.33,0x141216,0,12);for(let i=0;i<3;i++){const a=i*tau/3;M.cyl(.3*sin(a),.75,.3*cos(a),.022,.028,1.7,iron,0,5,{rx:-.2*cos(a),rz:.2*sin(a)})}for(let i=0;i<5;i++)M.ball(.16*sin(i*2),.16,.16*cos(i*2),.09,.13,.09,i%2?0xff8a2a:0xffc24a,0,6,{glow:-1.5})});post(45.6,89.2,.5)
},{cast:false})
fires.push([{x:45.6,y:quayLevel+.35,z:89.2}])

quarter='large'
// Le phare sur sa pointe, la maison du gardien, les pins ; au large, îlots et tour en ruine.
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
 // Îlots : herbe, pins, une tour ruinée, une balise.
 for(const [X,Z,k,n] of [[74,57,1,9],[88,80,1.35,8],[80,36,1.2,8],[92,58,.8,5]]){for(let i=0;i<n;i++){const a=i*tau/n+r(.5),q=2.6*k*r(.6,1.1);craft.rock(M,X+q*sin(a),seaLevel,Z+q*cos(a),k*r(1.1,2),r,0x93887e,7)}M.ball(X,seaLevel+.5*k,Z,2.9*k,1.75*k,2.7*k,0x7f9a55,8,11,{bump:.12,shade:.35});for(let i=0;i<3;i++)craft.pine(M,X+r(-1.5,1.5)*k,seaLevel+1.9*k,Z+r(-1.5,1.5)*k,k*r(.75,1.05),r)}
 M.at(74,seaLevel+1.8,57,.5,()=>{M.lathe(0,0,0,[[1.35,-.6],[1.2,.3],[1.12,3.4]],0xc7b08c,2,12);for(let i=0;i<8;i++){const a=i*tau/8,h=[.9,.3,1.4,.6,0,.2,1.1,.5][i];if(h)M.box(1.02*sin(a),3.4+h/2,1.02*cos(a),.7,h,.3,0xbda582,2,{ry:a})}M.box(0,1,-1.16,.6,1.4,.2,0x3a3036)})
},{cast:false});for(const [X,Z,q] of [[58,92.4,5.6],[54.6,88,2],[61,98,2.4],[74,57,3.4],[88,80,4.4],[80,36,4],[92,58,2.7]])shores.rounds.push([X,Z,q])
wall(58,92,4.4,4.4)
// Pins et buissons des pentes : ils ferment l'horizon derrière les toits.
quarter='quai'
chantier(M=>{const r=dice(71)
 for(const [x,z,s] of [[33.4,37.4,1.5],[29.5,34,1.9],[39.6,36.6,1.7],[45,37,1.4],[51,36,1.8],[56,38.6,1.3],[36.4,31,2.1],[47.5,30.6,2.2],[24,37.5,1.6],[59.6,40.8,1.1],[54,31,1.9],[25.4,97,1.5],[29.5,100.5,1.8],[34.4,103.5,1.5],[43,105,2],[50,103,1.6],[53.6,99.4,1.2],[38,110,2.2],[47,111,2.1],[31,112,2.2],[56,101.5,1.1],[23,104,1.9]])if(hilltop(x,z)>seaLevel+.1)craft.pine(M,x,hilltop(x,z)-.1,z,s,r,r(.9,1.35))
 for(const [x,z,k] of [[58.6,42.6,1.2],[60,40.6,1.5],[60.6,37,1.8],[61.4,33,2],[53,98.6,1.2],[55.4,97.4,1.3],[56.8,100,1.5],[46.2,94,.6],[53.4,93.2,.8]])craft.rock(M,x,bank(x,z)+.1,z,k,r)
 for(const [x,z] of [[45.6,95.6],[52.8,95],[53.6,91],[34.7,95],[34.4,97.6]])for(let i=0;i<3;i++)futaie.boule(M,x+r(-.7,.7),quayLevel+.45,z+r(-.7,.7),r(.5,.8),r(.5,.8),r(.5,.8),i%2?0x5f8a3e:0x78a34a,13)
},{cast:false});works.push(()=>{town.children.at(-1).userData.dry=true})

// ---- La flotte ----------------------------------------------------------------------------------
// Chaque sommet connaît son bateau : la carte graphique le berce. Une amarre suit à moitié.
quarter='large'
const swell={value:1}
function floatMaterial(){
 const m=cityMaterial();if(!layered)return m
 const base=m.onBeforeCompile;m.customProgramCacheKey=()=>'heaumebourg-flot'
 m.onBeforeCompile=s=>{base(s);s.uniforms.uSwell=swell;s.vertexShader=s.vertexShader.replace('attribute vec3 uvw;','attribute vec3 uvw;attribute vec4 joint;uniform float uSwell;').replace('#include <project_vertex>',`if(joint.z>0.){float s=joint.x*1.7+joint.y;vec3 q=transformed-vec3(joint.x,${seaLevel.toFixed(1)},joint.y);vec2 f=vec2(sin(joint.w),cos(joint.w));
   float roll=.030*sin(uTime*.85+s*2.)+.012*sin(uTime*1.63+s),pitch=.013*sin(uTime*.7+s),up=.055*sin(uTime*.9+s);transformed+=joint.z*uSwell*(cross(vec3(f.x*roll+f.y*pitch,0.,f.y*roll-f.x*pitch),q)+vec3(0.,up,0.));}
   #include <project_vertex>`)};return m
}
const fleet=[ // x, z, cap, demi-longueur et demi-largeur au ras de l'eau, dessin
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
for(const part of [[0,1],[2,3,4,5,6,7]])works.push(()=>{ // les deux navires, puis les barques et les bouées
 const M=new Mason(true);works.unshift(...part.map(i=>()=>{const [x,z,turn,,,make]=fleet[i];M.limb=[x,z,1,turn];M.at(x,seaLevel,z,turn,()=>make(M))}),()=>{
  for(const [i,x,z,X,Y,Z] of ties.filter(q=>part.includes(q[0]))){const [bx,bz,turn]=fleet[i],a=[x,quayLevel+.42,z],b=[bx+X*cos(turn)+Z*sin(turn),seaLevel+Y,bz-X*sin(turn)+Z*cos(turn)],from=M.n;M.limb=[bx,bz,0,turn];craft.rope(M,a,b,.16*hypot(b[0]-a[0],b[2]-a[2])*.35,.024,hemp,9);if(M.J)for(let k=from;k<M.n;k++)M.J[k*4+2]=floor((k-from)/5)/9}
  if(part[0])for(const [x,z,c] of buoys){M.limb=[x,z,1,0];M.at(x,seaLevel,z,0,()=>{M.lathe(0,0,0,[[.05,-.3],[.24,-.1],[.27,.08],[.18,.26],[.06,.36],[.05,.62]],c,0,10);M.lathe(0,.02,0,[[.268,-.045],[.285,0],[.268,.045]],0xf6ead0,0,10);M.lathe(0,.66,0,[[.05,-.03],[.075,0],[.05,.03]],iron,0,7)})}
  const m=M.build(town,{material:floatSkin??=floatMaterial(),cast:false});m.userData.q='large';if(part[0])smacks=m // le soleil vient des terres : leur ombre tombe sur l'eau
 })
})
for(const [x,z] of buoys)shores.rounds.push([x,z,.2])
for(const [x,z,turn,l,w] of fleet)shores.hulls.push([x,z,l,w,turn]);for(let i=0;i<8;i++)for(const s of [-1,1])shores.rounds.push([36.7+i*2.05,76+s*(i>4?2.32:1.38),.13])
// Un navire n'est pas un point de vue : la caméra s'arrête avant sa coque.
for(const k of [-1,0,1])post(38.75,55.9+k*3.6,2,true,1.9);for(const k of [-1,0,1])post(46.7+k*3,51.25,1.75,true,1.6)

// ---- La mer -------------------------------------------------------------------------------------
// Houle, reflet exact du port (une petite vue miroir), chemin de soleil ou de lune, écume qui lèche les murs et les coques.
const brine={mesh:null,mat:null,rt:null,cam:null,shore:null,on:0,frame:0,plane:new T.Plane(),clip:new T.Vector4(),q:new T.Vector4()}
const shoreBox=port.land?[28,20,64,88]:[28,36,64,72],shoreGrid=[160,180] // x, z, largeur, profondeur ; puis finesse
function shoreMap(px,from,to){ // distance au rivage, en mètres, de 0 à 8
 const [X,Z,W,D]=shoreBox,[w,h]=shoreGrid
 for(let j=from;j<to;j++)for(let i=0;i<w;i++){const x=X+(i+.5)*W/w,z=Z+(j+.5)*D/h;let d=8
  for(const [a,b,c,e] of shores.boxes)d=min(d,hypot(max(a-x,0,x-b),max(c-z,0,z-e)));for(const [a,b,r] of shores.rounds)d=min(d,hypot(x-a,z-b)-r)
  for(const [a,b,l,n,t] of shores.hulls){const dx=x-a,dz=z-b,u=(dx*sin(t)+dz*cos(t))/l,v=(dx*cos(t)-dz*sin(t))/n,k=hypot(u,v);d=min(d,(k-1)*hypot(u*l,v*n)/max(k,.01))}
  px[j*w+i]=255*clamp(d/8)}
}
const shoreTexture=px=>{const [w,h]=shoreGrid,t=new T.DataTexture(px,w,h,T.RedFormat);t.minFilter=t.magFilter=T.LinearFilter;t.unpackAlignment=1;t.needsUpdate=true;return t
}
// Avant l'arrivée des grains, une eau plate.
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
 // Une seule nappe, fine dans le bassin, large à l'horizon.
 const spread=(n,c,a,k)=>Array.from({length:n+1},(_,i)=>{const u=i/n*2-1;return c+a*u+k*Math.sign(u)*abs(u)**5}),X=spread(46,50,24,74),Zs=spread(50,68,30,92),P=[],I=[];for(const z of Zs)for(const x of X)P.push(x,0,z)
 for(let j=0;j<50;j++)for(let i=0;i<46;i++){const o=j*47+i;I.push(o,o+47,o+1,o+1,o+47,o+48)}
 const px=new Uint8Array(shoreGrid[0]*shoreGrid[1]);works.unshift(...[0,1,2,3].map(k=>()=>shoreMap(px,k*45,k*45+45)),()=>{
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setIndex(I);g.computeBoundingSphere();brine.shore=shoreTexture(px);brine.mat=seaMaterial();const m=new T.Mesh(g,brine.mat);m.position.y=seaLevel;Object.assign(m.userData,{sea:true,q:'large'});town.add(m);brine.mesh=m
 })
})
// Le miroir : on redessine en petit les bateaux, les façades et le ciel, vus de sous l'eau. Le sol, les gens et les objets n'y sont pas.
const mirrored=3
function drawMirror(){
 const M=brine.mat;if(!M)return
 if(!soils.left)M.uniforms.uSol.value=soils.layers;const sees=!soils.left&&brine.mesh.visible&&here.x>25&&here.z>40&&!roomNow&&outside&&pace.level<3
 const e=toWorld(mix(.86,.62,lens.night||0),mix(-.12,.62,lens.night||0));M.uniforms.uSun.value.set(e.x,mix(mix(.46,.17,lens.dusk),.50,lens.night||0),e.z).normalize()
 brine.on=mix(brine.on,sees?1:0,sees&&!brine.rt?0:.2);M.uniforms.uOn.value=brine.on;R.getDrawingBufferSize(M.uniforms.uSize.value);if(!sees)return
 const W=M.uniforms.uSize.value.x,H=M.uniforms.uSize.value.y,w=Math.round(min(brine.fin||720,W*(brine.fin?.8:.5))),h=Math.round(w*H/W) // brine.fin : un miroir plus fin, quand on ne regarde que lui (reflet.js)
 if(!brine.rt){brine.rt=new T.WebGLRenderTarget(w,h,{colorSpace:T.SRGBColorSpace,generateMipmaps:false});brine.cam=new T.PerspectiveCamera();brine.cam.layers.set(mirrored);M.uniforms.uPlane.value=brine.rt.texture}
 if(brine.rt.width!==w||brine.rt.height!==h)brine.rt.setSize(w,h)
 // Un objet entre dans le miroir quand sa ligne le dit ; les lampes aussi, sinon chaque matière serait recalculée.
 if(brine.count!==town.children.length||brine.frame%240===0){brine.count=town.children.length;brine.kin=town.children.filter(o=>['quai','front','large','mer'].includes(o.userData.q)&&o!==brine.mesh&&!o.userData.dry);for(const o of brine.kin)o.traverse(q=>q.layers.enable(mirrored));world.traverse(o=>{if(o.isLight)o.layers.enable(mirrored)});backdrop.traverse(o=>o.layers.enable(mirrored))}
 for(const o of brine.kin)o.layers.enable(mirrored) // le tri de regard.js remet les calques à zéro à chaque image
 // Une image sur deux suffit : l'eau relit la dernière à la place exacte où elle fut prise (uMiroir), le reflet ne glisse pas quand la vue tourne.
 brine.frame++;if(brine.on>.05&&!brine.fin&&brine.frame%2)return
 const c=brine.cam;camera.updateMatrixWorld();c.position.set(camera.position.x,2*seaLevel-camera.position.y,camera.position.z);const f=camera.getWorldDirection(new T.Vector3());c.up.set(0,1,0);c.lookAt(c.position.x+f.x,c.position.y-f.y,c.position.z+f.z);c.near=camera.near;c.far=camera.far;c.updateMatrixWorld();c.projectionMatrix.copy(camera.projectionMatrix)
 // Le plan proche se pose sur l'eau : rien de ce qui est noyé ne passe dans le reflet.
 const p=brine.plane.set(up,-seaLevel-.02).applyMatrix4(c.matrixWorldInverse),k=brine.clip.set(p.normal.x,p.normal.y,p.normal.z,p.constant),m=c.projectionMatrix.elements,q=brine.q.set((Math.sign(k.x)+m[8])/m[0],(Math.sign(k.y)+m[9])/m[5],-1,(1+m[10])/m[14]);k.multiplyScalar(2/k.dot(q));m[2]=k.x;m[6]=k.y;m[10]=k.z+1;m[14]=k.w;c.projectionMatrixInverse.copy(c.projectionMatrix).invert()
 M.uniforms.uMiroir.value.multiplyMatrices(c.projectionMatrix,c.matrixWorldInverse);const auto=R.shadowMap.autoUpdate;R.shadowMap.autoUpdate=false;R.setRenderTarget(brine.rt);R.render(world,c);R.setRenderTarget(null);R.shadowMap.autoUpdate=auto;brine.cost=[R.info.render.calls,R.info.render.triangles]
}

// Les mouettes ont leur fichier : mouettes.js.
// ---- Voiles au large ----------------------------------------------------------------------------
const sailors=[{x:78,z:20,v:.55,s:1.15},{x:90,z:104,v:-.42,s:1.4},{x:69,z:122,v:-.7,s:.72},{x:84,z:62,v:.35,s:1},{x:73.2,z:78.7,v:0,s:1.05}];let sailing=null // le dernier est à l’ancre, entre deux routes : c’est lui que l’on cherche à la longue-vue (reserves.js)
works.push(()=>{
 if(R.software)return
 const M=new Mason();buildHull(M,{L:3.4,W:1,H:.9,draft:.4,c:0x7a4a30,band:0xe3c27a,n:10,k:4});M.cyl(0,3.4,.3,.05,.08,5.6,0x8a5a34,3,5);M.cyl(0,2.6,-1.9,.04,.06,3.6,0x8a5a34,3,5)
 const sheetAt=(w,y0,y1,z,c1,c2,out)=>{for(let i=0;i<4;i++)for(let k=0;k<3;k++){const p=(u,v)=>[(u-.5)*w*(1-.12*v),mix(y0,y1,v),z+out*sin(PI*u)*sin(PI*(v*.8+.1))];M.sheet([p((i+1)/4,k/3),p(i/4,k/3),p(i/4,(k+1)/3),p((i+1)/4,(k+1)/3)],i%2?c1:c2,9)}};sheetAt(3.2,1.7,5.4,.34,0xf6ead0,0xe7d5ae,.8);sheetAt(2,1.6,3.9,-1.86,0xf2dfba,0xd9b98a,.5);craft.pennon(M,0,6.3,.3,1.1,.34,0xc52323,[0,1],0)
 sailing=new T.InstancedMesh(M.geometry(),stoneWork??=cityMaterial(),sailors.length);sailing.frustumCulled=false;town.add(sailing)
})
function liveSails(d){if(!sailing?.visible)return;sailors.forEach((o,i)=>{o.z+=o.v*d;if(o.z>150)o.z=-20;if(o.z<-20)o.z=150;gullPose.position.set(o.x,seaLevel+.05*sin(t*.8+i),o.z);gullPose.rotation.set(.015*sin(t*.6+i),o.v>0?0:PI,.035*sin(t*.7+i*2));gullPose.scale.setScalar(o.s);gullPose.updateMatrix();sailing.setMatrixAt(i,gullPose.matrix)});sailing.instanceMatrix.needsUpdate=true}

// ---- La grue travaille --------------------------------------------------------------------------
const hoist={wheel:null,load:null,line:null};quarter='quai'
works.push(()=>{
 const M=new Mason();for(const s of [-1,1]){const w=[];for(let i=0;i<=20;i++){const a=i*tau/20;w.push([s*.42,1.62*sin(a),1.62*cos(a)])}M.strand(w,()=>.075,0x8a6240,3,5);for(let i=0;i<4;i++)M.box(s*.42,0,0,.08,3.2,.12,0x7d5637,3,{rx:i*PI/4})}for(let i=0;i<20;i++){const a=i*tau/20;M.box(0,1.56*sin(a),1.56*cos(a),.86,.05,.3,i%2?0xa97f52:0x96703f,3,{rx:-a})}M.cyl(0,0,0,.13,.13,1.9,0x6b452b,3,9,{rz:PI/2})
 const g=group(town,33.75,quayLevel+2.02,59.7);M.build(g);hoist.wheel=g
 const L=new Mason();L.lathe(0,-.95,0,[[.3,0],[.37,.22],[.39,.46],[.37,.7],[.31,.92]],0xa8703f,3,12);L.disc(0,-.04,0,.3,0x8f5a34,11,12);for(const k of [-.82,-.62,-.34,-.15])L.lathe(0,k,0,[[.36,-.03],[.385,0],[.36,.03]],iron,0,12);for(const s of [-1,1]){craft.rope(L,[0,.52,0],[s*.38,-.2,0],0,.02,hemp,3);craft.rope(L,[0,.52,0],[0,-.2,s*.38],0,.02,hemp,3)}L.lathe(0,.5,0,[[.05,0],[.075,.08],[.04,.18]],iron,0,7)
 const h=group(town,39.07,1,58.2);L.build(h);hoist.load=h;const K=new Mason();K.cyl(0,.5,0,.018,.018,1,hemp,9,5);const k=group(town,39.07,0,58.2);K.build(k);hoist.line=k
})
function liveHoist(){if(!hoist.wheel)return;const u=.5-.5*Math.cos(t*.21),y=mix(.9,3.05,ease(u)),top=quayLevel+5.6;hoist.wheel.rotation.x=(y-.9)*2.1;hoist.load.position.y=y;hoist.load.rotation.set(.04*sin(t*1.1),t*.13,.05*sin(t*1.3+1));hoist.line.position.y=y+.6;hoist.line.scale.y=max(.1,top-y-.6)}

// ---- Promenade ----------------------------------------------------------------------------------
{const q=zones.find(z=>z.k==='quai');q.z0=45.5;q.z1=87.3;zones.push({k:'mole',x0:34.4,x1:55.2,z0:45.4,z1:47.75,m:.4,sea:true,name:'Môle des Voiliers'})
 sight.mole=sight.quai+' hauts';if(typeof enVue!=='function')sight.ponton=sight.bout=sight.quai // sinon regard.js a mesuré ce que voit le ponton
 nodes.mole=[46,46.8];nodes.molefin=[54.4,46.8];links.push(['quaisud','mole'],['mole','molefin'])}
listeners.push(name=>{
 if(!roam.active){peep.on=false;return} // de la place droit au duel : la ville ne cache plus l'intérieur de l'arène, sinon chevaliers, rampes et sable manqueraient
 if(name==='draw'){if(gulls){gulls.removeFromParent();gulls=null}drawGulls()}
 else if(name==='view'){if(peep.n!==town.children.length){peep.n=town.children.length;boxUp()}trimPort();peep.on=false;drawMirror();const c=toTown(camera.position.x,camera.position.z);peep.x=c.x;peep.y=camera.position.y;peep.z=c.z;peep.on=outside&&!roomNow}
})
// Le port vit au rythme de la ville.
// Depuis le port, on ne dessine que les habitants visibles par l'arche ; la place et la fontaine n'apparaissent que dans son axe.
const throughGate=(cam,x,z)=>{const q=cam.z+(z-cam.z)*(cam.x-17.4)/max(.1,cam.x-x);return q>64.1&&q<69.9}
function trimPort(){
 for(const o of stabled)o.g.visible=here.x<-14.4 // les chevaux des lices sont trop loin de la place pour qu'on les voie
 if(roomNow||!outside)return
 const c=toTown(camera.position.x,camera.position.z);if(smacks)smacks.visible=c.x>11||here.x>11;if(here.x<21||c.x<24){if(peep.cut){peep.cut=false;seen=''}return} // en quittant le port, chaque quartier retrouve sa règle
 peep.cut=true
 for(const n of folk)if(n.g.position.x<20&&n.g.visible)n.g.visible=throughGate(c,n.g.position.x,n.g.position.z)
 const axis=throughGate(c,0,67)||throughGate(c,-12,62)||throughGate(c,-12,72);for(const o of town.children){const q=o.userData.q;if(q==='coeur')o.visible=axis;else if(q==='ouest')o.visible=axis&&c.x<45}
}
const lifeBefore=liveFolk;liveFolk=d=>{lifeBefore(d);if(here.x>-14&&!roomNow){liveSails(d);liveHoist()}if(here.x>9&&!roomNow)liveGulls(d)}

// ---- Ce que l'œil peut voir ---------------------------------------------------------------------
// Les quartiers sont de grands maillages : une sphère les croit partout visibles. Une boîte serrée, puis l'ouverture des deux portes
// de la place, disent mieux ce qui entre dans l'image. Rien ne change à l'écran, seulement ce que l'on demande à la tablette.
// Par où l'œil sort de la place, de chaque côté : l'arche, et les fentes entre deux maisons. Relevées image contre image, avec la règle et sans elle : sans les fentes, un mur manquait au bout.
const gates=[{x:17.4,z0:63.9,z1:70.3,side:1,fentes:[[55.2,57.9]]},{x:-17.2,z0:62.4,z1:71.4,side:-1,fentes:[[54.7,57.4]]}],peep={on:false,x:0,y:2,z:0,ball:new T.Sphere()}
// Vrai : cette boîte est au-delà de la porte g, plus basse que les toits, et ni l'arche ni une fente ne la découvre.
function derriere(g,cx,cy,cz,x0,x1,y1,z0,z1){
 if((cx-g.x)*g.side>-.6||(g.side>0?x0<g.x+1.4:x1>g.x-1.4))return false
 const dx=g.x-cx;if(cy+(y1-cy)*dx/((g.side>0?x0:x1)-cx)>6.2)return false
 for(let i=-1;i<g.fentes.length;i++){const a=i<0?g.z0:g.fentes[i][0],b=i<0?g.z1:g.fentes[i][1];let A=-1e9,B=1e9;for(let k=0;k<4;k++){const x=(k&1?x1:x0)-cx,z=dx*((k&2?z1:z0)-cz);A=max(A,(z-(a-cz)*x)*g.side);B=min(B,(z-(b-cz)*x)*g.side)}if(A>=0&&B<=0)return false}
 return true}
function boxUp(){ // une fois la ville bâtie
 town.updateMatrixWorld(true);const c=new T.Vector3(),h=new T.Vector3()
 for(const o of town.children)if(o.isMesh&&!o.isInstancedMesh&&!o.userData.box&&o.userData.q&&o.geometry.attributes.position.count>60){const g=o.geometry;g.boundingBox??g.computeBoundingBox();g.boundingBox.getCenter(c);g.boundingBox.getSize(h).multiplyScalar(.5).addScalar(.3);const x=c.x+o.position.x,z=c.z+o.position.z,w=toWorld(x,z);if(o.rotation.y)continue;o.userData.box={x:w.x,y:c.y+o.position.y,z:w.z,X:h.x,Y:h.y,Z:h.z,x0:x-h.x,x1:x+h.x,z0:z-h.z,z1:z+h.z}}
}
const wideSight=T.Frustum.prototype.intersectsObject
T.Frustum.prototype.intersectsObject=function(o){
 if(o.isInstancedMesh&&o.userData.partout)return o.count>0 // une série vide ne se dessine pas (aisance.js)
 const q=o.userData.box
 if(!q){ // de la place et du port, l'intérieur de l'arène est caché par la ville
  if(!wideSight.call(this,o))return false;if(!peep.on||peep.z<51||o===a.root||!o.geometry?.boundingSphere||o.matrixWorld.elements[13]>90)return true
  peep.ball.copy(o.geometry.boundingSphere).applyMatrix4(o.matrixWorld);return hypot(peep.ball.center.x,peep.ball.center.z)+peep.ball.radius>27
 }
  for(let i=0;i<6;i++){const {normal:n,constant}=this.planes[i];if(n.x*q.x+n.y*q.y+n.z*q.z+constant<-(abs(n.x*gC-n.z*gS)*q.X+abs(n.y)*q.Y+abs(n.x*gS+n.z*gC)*q.Z))return false}
 if(peep.on)for(const g of gates)if(derriere(g,peep.x,peep.y,peep.z,q.x0,q.x1,q.y+q.Y,q.z0,q.z1))return false
 return true
}
//@@ mouettes.js
'use strict'
// Les mouettes du port. Un goéland de près (moins de 3 000 facettes), sa version légère au loin, une seule matière.
// L'aile a une épaule et un poignet, le cou deux charnières, la mandibule s'ouvre, les pattes marchent. Tout plie dans la carte graphique.
// Le vol : une ronde, des planés, des virages penchés, puis l'approche, ailes ouvertes et pattes en avant. Au sol : quelques pas,
// un coup de bec, un brin de toilette, un cri. On approche : elle s'écarte en marchant, puis s'envole.
const flight={mesh:null,loin:null,birds:[],perches:[],cry:4,essai:false,toits:null,vie:null,pose:null}
const plumes9={blanc:0xf8f8f6,dos:0x8494aa,dos2:0x6f8098,noir:0x15161c,bec:0xf5b52e,tache:0xe0361f,patte:0xeea08c,oeil:0xf6e27c}
// Le corps, du front à la queue : z, hauteur de l'axe, demi-largeur, dessus, dessous.
const corps9=[[-.330,.098,.012,.013,.012],[-.322,.099,.027,.028,.022],[-.302,.102,.043,.045,.034],[-.275,.105,.052,.055,.043],[-.243,.104,.055,.058,.050],[-.208,.093,.053,.055,.056],[-.168,.073,.060,.056,.066],[-.118,.050,.078,.067,.080],[-.055,.031,.097,.080,.094],[.018,.021,.104,.084,.095],[.090,.019,.097,.077,.083],[.158,.023,.077,.060,.062],[.218,.031,.052,.040,.042],[.262,.037,.031,.024,.025],[.296,.040,.012,.010,.010]]
const axe9=[1,2,3,4].map(k=>courbe9(corps9.map(r=>[r[0],r[k]])))
// Une mouette. Chaque sommet dit comment il plie : membre = [genre, poids du cou, tête ou pied, côté] ; genre 1 aile, 2 queue, 3 patte, 4 mandibule.
// plume = [le long, en travers, rôle, épaisseur] : 0 duvet, 1 couvertures en écailles, 2 rémiges, 3 corne, 4 œil, 5 palme.
function goeland9(fin=1){
 const A=new Amas9(),{blanc,dos,dos2,noir,bec,tache,patte,oeil}=plumes9,cou=z=>1-ease((z+.235)/.115),tete=z=>1-ease((z+.268)/.050)
 A.R=[];const s9=A.s.bind(A);A.s=(p,k,t,q,g,r)=>{A.R.push(...(r||p));return s9(p,k,t,q,g)}
 const corpsG=z=>[0,cou(z),tete(z),0]
 {const L=fin?corps9:[1,3,4,6,8,10,12,14].map(i=>corps9[i]),n=fin?16:7,v0=A.n,i0=A.I.length;for(const [z,y,w,h,b] of L)for(let j=0;j<=n;j++){const a=j/n*tau,C=cos(a),S=sin(a),m=ease((z+.155)/.05)*ease((.215-z)/.06)*ease((C+.05)/.30),k=z<-.2&&fin?mel9(blanc,0xe4e8ee,.0):blanc
   A.s([w*S,y+(C>0?h:b)*C,z],mel9(k,dos,m),[0,0],[z*22,a*2.4,m>.5?1:0,0],corpsG(z))}A.grille(v0,L.length,n+1);A.lisse(v0,i0);for(let i=v0;i<v0+n+1;i++)A.N.splice(i*3,3,0,0,-1)}
 // Bec : mandibule haute crochue, mandibule basse tachée de rouge, narine.
 const corne=(pts,g,k)=>{const n=fin?8:4,v0=A.n,i0=A.I.length;for(const [z,y,w,h,b,c] of pts)for(let j=0;j<=n;j++){const a=j/n*tau,C=cos(a);A.s([w*sin(a),y+(C>0?h:b)*C,z],c,[0,0],[z*30,a,3,0],g)}A.grille(v0,pts.length,n+1,true);A.lisse(v0,i0)}
 corne(fin?[[-.312,.103,.020,.017,.004,bec],[-.345,.101,.0135,.0135,.003,bec],[-.378,.098,.0105,.0125,.003,bec],[-.402,.094,.0085,.0110,.004,0xf2a020],[-.418,.086,.0050,.0080,.006,0xe89a28],[-.423,.078,.0010,.0010,.001,0xd98a24]]:[[-.312,.100,.018,.018,.014,bec],[-.380,.096,.011,.012,.012,bec],[-.422,.080,.001,.001,.001,tache]],[0,1,1,0],1)
 if(fin){corne([[-.310,.097,.017,.004,.012,bec],[-.345,.095,.0115,.002,.0105,bec],[-.372,.093,.0095,.002,.0115,tache],[-.392,.091,.0075,.002,.0095,tache],[-.404,.088,.0010,.001,.001,bec]],[4,1,1,0],1)
  for(const s of [-1,1]){A.boule(s*.0105,.105,-.352,.0022,.0024,.0075,0x6a4a18,{n:5,l:3,peau:()=>[0,0,3,0],geste:[0,1,1,0]})
   // Œil : cercle orangé, iris jaune pâle, pupille, éclat ; un trait de sourcil lui donne l'air décidé.
   const at=(a,b,h)=>[s*(.0462+h+.10*a*(-1)*.6),.121+b,-.284+a],T9=[[1.28,-.0015,0xc9682a],[1.06,.0012,0xe88a3a],[.96,.0022,oeil],[.52,.0040,0xfff2b0],[.48,.0042,0x08080c],[0,.0052,0x08080c]],r=.0122,m=12,v0=A.n,i0=A.I.length;for(const [R,h,c] of T9)for(let j=0;j<=m;j++){const a=j/m*tau;A.s(at(R*r*cos(a),R*r*sin(a),h),c,[0,0],[0,0,4,0],[0,1,1,0])}A.grille(v0,T9.length,m+1,s<0);A.lisse(v0,i0);A.boule(...at(-.0042,.0046,.0048),.0021,.0021,.0021,0xffffff,{n:5,l:3,peau:()=>[0,0,4,1],geste:[0,1,1,0]})
   A.boyau([at(-.019,.0095,.0005),at(-.004,.0150,.0030),at(.013,.0130,-.001)],[.0014,.0030,.0012],0xe9ebee,{n:5,bout:false,peau:()=>[0,0,0,0],geste:()=>[0,1,1,0]})}}
 else for(const s of [-1,1]){const v0=A.n;for(const [a,b] of [[-.012,0],[0,.012],[.012,0],[0,-.012]])A.s([s*.050,.120+b,-.284+a],0x15151a,[0,0],[0,0,4,0],[0,1,1,0]);s>0?(A.tri(v0,v0+1,v0+2),A.tri(v0,v0+2,v0+3)):(A.tri(v0,v0+2,v0+1),A.tri(v0,v0+3,v0+2));for(let i=v0;i<A.n;i++)A.N.splice(i*3,3,s,0,0)}
 // Queue : six rectrices en éventail.
 {const N=fin?7:3;for(let i=0;i<N;i++){const f=N>1?i/(N-1)*2-1:0,a=f*.34,w=.027*(fin?1:2.1),L=.178-.018*abs(f),v0=A.n,i0=A.I.length,K=fin?3:1;for(let k=0;k<=K;k++)for(const e of [-1,0,1]){const u=k/K,W=w*(.55+.45*sin(PI*min(1,u*.75+.2)))*(u>.99&&e?.55:1),q=.255+L*u;A.s([sin(a)*L*u+e*W,.043-.0035*abs(f*3)-.006*u+(e?0:.004),q-.012*abs(e)*(u>.9?1:0)],mel9(blanc,0xdfe4ea,.3*u),[0,0],[u,e,2,0],[2,0,0,f])}A.grille(v0,K+1,3);A.lisse(v0,i0,false)}}
 // Ailes. u : de l'épaule (0) au poignet (.48) puis à la pointe (1). v : du bord d'attaque (0) au bord de fuite (1).
 const attaque=u=>u<.48?mix(-.105,-.185,sin(PI/2*u/.48)):mix(-.185,.060,((u-.48)/.52)**1.55),racine=u=>u<.48?mix(.085,.018,u/.48):mix(.018,.085,((u-.48)/.52)**2.2),large=u=>.058+.815*u
 // Repliée : la couverture coiffe le flanc, le poignet vient à la poitrine, la main file vers la queue et se croise au-dessus d'elle.
 const plie=(u,v,h=0)=>{const q=clamp(u/.48),r=clamp((u-.48)/.52),za=mix(-.128+.012*q,.205-.045*q,v),ya=mix(.094,-.024,q**.92)+.012*v*(1-q),zm=mix(za,.452-.050*v-.060*(1-r)*v,r**.85),ym=mix(ya,.060-.018*v,r**.62),z=r>0?zm:za,zz=clamp(z,-.32,.29),w=axe9[1](zz),yc=axe9[0](zz),y=min(r>0?ym:ya,yc+axe9[2](zz)+.002),t9=clamp((y-yc)/max(.012,y>yc?axe9[2](zz):axe9[3](zz)),-1,1);return [max(.014+.006*(1-v),w*sqrt(max(.0,1-t9*t9*.96))+.0015+.0065*ease(v*2.6)+h*.6*ease(v*3)+.004*q*(1-r)*ease(v*2)),y+h*.30+(q<.2?.004*ease(v*2):0),z]}
 for(const s of [-1,1]){
  const g=[1,0,0,s],put=(u,v,y,k,q)=>{const x=large(u),z=mix(attaque(u),racine(u),v),r=plie(u,v*.62,(1-v)*.006);return A.s([s*x,.052+y,z],k,[0,0],q,g,[s*r[0],r[1],r[2]])}
  // Couvertures : un profil bombé, bord d'attaque arrondi, dessous blanc.
  {const N=fin?12:4,M=fin?[[.55,-.010],[.12,-.013],[0,0],[.05,.011],[.28,.017],[.62,.012],[1,.002]]:[[.0,0],[.40,.014],[1,.002]],v0=A.n,i0=A.I.length;for(let i=0;i<=N;i++){const u=i/N*.985;for(const [v,y] of M){const e=y*(1-.62*u),k=y<0?0xeef1f4:u>.86?mel9(dos2,noir,ease((u-.80)/.12)):mel9(v<.06?0xe9edf1:dos,dos2,.55*clamp(v-.2)+.2*u);put(u,v,e,k,[u*26,v*5.2,1,0])}}A.grille(v0,N+1,M.length,s>0);A.lisse(v0,i0)}
  // Rémiges : des plumes une à une. Secondaires grises à bout blanc, primaires noires à miroirs blancs.
  const plume=(u,L,w,a,k0,k1,bout,ordre,mir)=>{const Q9=fin?[[0,.72],[.42,1],[.76,.94],[.93,.66],[1,.20]]:[[0,.8],[1,.6]],K=Q9.length-1,x=large(u),z0=racine(u)-.022,v0=A.n,i0=A.I.length,hy=.052+.0012*ordre-.004*u;for(let k=0;k<=K;k++)for(const e of [-1,0,1]){const [t9,l9]=Q9[k],W=w*l9,X=x+sin(a)*L*t9+e*W*cos(a),Z=z0+cos(a)*L*t9-e*W*sin(a),c=t9>.90?bout:t9>.5?k1:k0,m=u>.48?1:0,r=plie(u,m?.62:1,m?.004+.0012*ordre:0),z2=m?r[2]+L*.86*t9:r[2]-.050+L*.42*t9,y2=r[1]+(m?.004*t9:-.004*t9)+e*W*(m?.55:.70),x2=m?max(.012+.0008*ordre,r[0]*(1-.62*t9)+.002):max(.012,r[0]-.0035);A.s([s*X,hy+(e?-.0022:.0022)-.006*t9,Z],mir&&k===K-2?mel9(noir,mir,.75):c,[0,0],[t9,e,2,0],g,[s*x2,y2,z2])}A.grille(v0,K+1,3,s<0);A.lisse(v0,i0,false)}
  const nS=fin?10:3,nP=fin?8:3;for(let i=0;i<nS;i++){const u=.045+.435*(i+.5)/nS;plume(u,.142-.020*(i/nS),fin?.0300:.085,.03+.12*i/nS,dos2,dos,0xffffff,i)}
  for(let i=0;i<nP;i++){const q=(i+.5)/nP,u=.49+.485*q;plume(u,mix(.165,.270,sin(PI*min(1,.18+.62*q)))*(q>.9?.92:1),fin?.0262:.070,.20+1.02*q**1.1,q>.30?noir:mel9(dos2,noir,q*1.8),q>.16?noir:mel9(dos,noir,.35),!fin?noir:q>.45?0xffffff:mel9(noir,0xffffff,.45),i+4,fin&&(i===nP-1||i===nP-2)?0xffffff:null)}
 }
 // Pattes : cuisse duveteuse, tarse, trois doigts et leurs palmes. L'articulation est à la hanche ; le pied reste à plat.
 for(const s of [-1,1]){const x=s*.040,g=(w)=>[3,0,w,s];if(fin){A.boyau([[x,-.030,.030],[x,-.080,.034],[x,-.098,.032]],[.030,.022,.010],blanc,{n:7,peau:()=>[0,0,0,0],geste:()=>g(0)});A.boyau([[x,-.092,.032],[x,-.140,.030],[x,-.192,.030],[x,-.203,.028]],[.0068,.0056,.0066,.0072],patte,{n:6,peau:u=>[u*9,0,5,0],geste:()=>g(0)})
   const o=[x,-.2025,.026],D=[-.52,0,.52].map(a=>[x+s*0+sin(a)*.066,-.2085,.026-cos(a)*.070]);for(const d of D)A.boyau([o,[mix(o[0],d[0],.5),-.2030,mix(o[2],d[2],.5)],d],[.0062,.0050,.0022],patte,{n:4,bout:false,peau:u=>[u*6,0,5,0],geste:()=>g(1)});A.boyau([o,[x,-.2065,.048]],[.0045,.0015],patte,{n:4,bout:false,peau:()=>[0,0,5,0],geste:()=>g(1)})
   for(const [p,q] of [[D[0],D[1]],[D[1],D[2]]]){const v0=A.n,i0=A.I.length;for(const [a,b] of [[o,o],[p.map((v,i)=>mix(o[i],v,.55)),q.map((v,i)=>mix(o[i],v,.55))],[p,q]]){A.s(a,0xf2b09c,[0,0],[0,0,5,0],g(1));A.s([mix(a[0],b[0],.5),-.2062,mix(a[2],b[2],.5)+(a===o?0:.008)],0xf6c0ac,[0,0],[.5,0,5,0],g(1));A.s(b,0xf2b09c,[0,0],[0,0,5,0],g(1))}A.grille(v0,3,3);A.lisse(v0,i0)}}
  else{const v0=A.n;for(const [a,b,c] of [[-.008,-.06,.030],[.008,-.06,.030],[0,-.20,.028],[-.04,-.206,-.030],[.04,-.206,-.030]])A.s([x+a,b,c],patte,[0,0],[0,0,5,0],g(b<-.19?1:0));A.tri(v0,v0+2,v0+1);A.tri(v0,v0+1,v0+2);A.tri(v0+2,v0+4,v0+3);A.tri(v0+2,v0+3,v0+4);for(let i=v0;i<A.n;i++)A.N.splice(i*3,3,0,.5,-.8)}}
 return A
}
// ---- La matière ---------------------------------------------------------------------------------------
// vol : phase de la battue, ampleur, repli (1 : fermées), dièdre. port : tête de côté, tête en bas, bec ouvert, queue en éventail.
// pas9 : patte gauche, patte droite, queue rabattue, cou dressé. Angles en radians.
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
const nuees9={pres:6,loin:17} // les plus proches ont droit au détail
function serie9(fin,n,m){
 const g=geoOiseau9(fin);for(const k of ['vol','port','pas9']){const b=new T.InstancedBufferAttribute(new Float32Array(n*4),4);b.setUsage(T.DynamicDrawUsage);g.setAttribute(k,b)}
 const o=new T.InstancedMesh(g,m,n);o.frustumCulled=false;o.castShadow=false;o.count=0;return o
}
// ---- Où passer sans rien traverser --------------------------------------------------------------------
// La hauteur des toits, des mâts et des rochers du port, lue une fois dans les maillages, par cases de cinquante centimètres.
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
 // Les perchoirs prennent la hauteur exacte de ce qui les porte ; ceux qu'un toit recouvre, ou qui encombrent, s'en vont.
 T9.pret=true;for(let i=juste.length-1;i>=0;i--){const o=juste[i];if(o.k==='haut'&&o.vrai>-8&&abs(o.vrai-o.y)<2.6&&toit9(o.x,o.z)<o.vrai+1.1)o.y=o.vrai;else if(o.k==='haut'||o.k==='sol'&&!quaiLibre(o.x,o.z)){if(o.by){Object.assign(o.by,{seat:null,goal:null,rise:2,y:max(o.y,autour9(o.x,o.z))+1.4});o.by=null}juste.splice(i,1)}}
 return true
}
if(!R.software){const suite=()=>{if(!(toits9.pret=leveToits(7)))finitions.unshift(suite)};finitions.push(suite)} // pendant le chantier, jamais en jeu
const toit9=(x,z)=>{const i=floor((x-toits9.x0)/toits9.pas),j=floor((z-toits9.z0)/toits9.pas),bas=x<35.4&&z>45?quayLevel:seaLevel;return !toits9.h||i<0||j<0||i>=toits9.nx||j>=toits9.nz?bas:max(bas,toits9.h[j*toits9.nx+i])}
const autour9=(x,z,r=.45)=>max(toit9(x,z),toit9(x+r,z),toit9(x-r,z),toit9(x,z+r),toit9(x,z-r))
// ---- Mise en place -------------------------------------------------------------------------------------
quarter='large'
works.push(()=>{
 const F=flight,q=quayLevel,put=(x,y,z,k='haut')=>F.perches.push({x,y,z,k,by:null})
 // Perchoirs : bittes, pieux, faîtages, vergues, rochers, dalles du quai et creux de vague.
 for(const z of [50.2,53.6,61.9,66,73.6,80,84.2])put(35.56,q+.12+.9,z);for(const x of [39.4,43.6,49.8,54.6])put(x,q+1.02,48.22);for(const [x,s] of [[36.7,1],[40.8,-1],[44.9,1],[46.95,-1],[51.05,1]])put(x,q+.98,76+s*(x>46?2.32:1.38))
 for(const [x,y,z] of [[31.2,8.6,43.4],[33.75,4.62,59.2],[57.9,15.1,45.9],[40,4.4,96.2],[60.4,-1.3,47.2],[62.9,-1.6,47.6],[53.4,-1.6,88.2],[55.6,-1.2,88.6]])put(x,y,z);for(const [x,z] of [[31.9,56.4],[32.6,69.8],[33.4,76.6],[31.8,82.6],[40.6,46.8],[47.6,46.6],[49.4,75.2],[33.1,63.2]])put(x,q+.02,z,'sol');for(const [x,z] of [[42.6,62.8],[47,69.4],[53.4,71.4],[44.6,83.8],[55.6,58.4]])put(x,seaLevel+.10,z,'eau')
 const n=17;for(let i=0;i<n;i++){const o=i<7?F.perches[(i*7+3)%F.perches.length]:null,b={i,s:.96+.05*(i%4),x:o?o.x:44+i%6,y:o?o.y:6+i*.4,z:o?o.z:60+i*1.4,h:i*2.1,v:o?0:5,vy:0,roll:0,tang:0,fold:o?1:0,beat:i,amp:0,died:.1,wait:o?5+i*3:0,ring:i*1.7,far:5.5+i%5*1.25,tall:4.6+i%6*1.35,cx:46+(i%3)*3,cz:60+(i%4)*5.4,turn:i%2?1:-1,seat:o,goal:null,rest:6+i*2.3,etat:'',et:0,yaw:0,pit:0,bec:0,queue:0,jg:o?0:-1.5,jd:o?0:-1.5,frein:0,cou:o?.55:0,pas:0,but:null,rise:0};if(o)o.by=b;F.birds.push(b)}
 if(R.software)return
 const m=plumage9();F.mesh=serie9(1,nuees9.pres,m);F.loin=serie9(0,nuees9.loin,m);F.mesh.userData.dry=F.loin.userData.dry=false;town.add(F.mesh,F.loin)
})
// ---- Leur vie -------------------------------------------------------------------------------------------
const nearPlayer=(x,z)=>hypot(x-here.x,z-here.z),sort9m=(a=1,b)=>b===undefined?Math.random()*a:a+(b-a)*Math.random()
const quaiSec9=(x,z)=>(!toits9.pret||autour9(x,z,.3)<quayLevel+.4)&&zones.some(q=>['quai','mole','bout'].includes(q.k)&&inside(q,x,z,-.35))&&!pres(x,z).some(s=>{const R=(s.r||hypot(s.w,s.d))+.2;return abs(x-s.x)<R&&abs(z-s.z)<R&&horsDe(s,{x,z},.16)}),quaiLibre=(x,z)=>quaiSec9(x,z)&&!folk.some(n=>!n.absent&&hypot(n.x-x,n.z-z)<n.r+.25)
function envole9(b,dx,dz){const o=b.seat;b.seat=null;if(o&&o.by===b)o.by=null;b.but=null;b.etat='';b.v=1.4;b.h=atan2(dx,dz)+PI;b.rise=1.7;b.rest=sort9m(9,24);b.ring=atan2(b.x-b.cx,b.z-b.cz);if(o&&nearPlayer(b.x,b.z)<9&&!roomNow){foley(1300,2300,.26,.03);if(sort9m()<.5)flight.cry=min(flight.cry,.15)}}
// Au sol ou perchée : de petits gestes, un à la fois. Chacun dit où vont la tête, le bec et le cou.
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
 // On approche : un pas de côté d'abord, l'envol ensuite.
 if(!roomNow&&outside){const peur=sol?V9>4?3.6:2.3:o.y<1.2?1.7:0;if(L<peur){envole9(b,b.x-here.x,b.z-here.z);return}
  if(sol&&L<peur+1.6&&!b.but){const a=atan2(b.x-here.x,b.z-here.z)+sort9m(-.7,.7),x=b.x+1.1*sin(a),z=b.z+1.1*cos(a);if(quaiLibre(x,z)){b.but=[x,z,1.5];b.etat=''}}}
 if(b.wait<0){if(lens.night>.5&&sort9m()<.75)b.wait=sort9m(10,30);else{const a=sort9m(tau);envole9(b,sin(a),cos(a));return}}
 b.vy9=0;b.vp9=.10;b.vc9=.55;b.becGo=0;b.secoue=0
 if(b.but){ // elle marche, la tête en contretemps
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
 // Devant, plus haut que soi ? On monte, et l'on vire du côté dégagé.
 const sx=-sin(b.h),sz=-cos(b.h),loin=b.goal&&L9<3;let haut=-9;if(!loin)for(const k of [.8,1.8,3.2,4.8])haut=max(haut,autour9(b.x+sx*k,b.z+sz*k,.5));const gene=haut+.55-b.y
 const dx=gx-b.x,dz=gz-b.z,L=hypot(dx,dz)||1,off=angleDiff(atan2(-dx,-dz),b.h),near=b.goal?clamp(L/5,.24,1):1;let vire=clamp(off,-1,1)*(b.goal&&L<3?5:2)
 if(gene>.6){const g=autour9(b.x-sin(b.h+.8)*2.6,b.z-cos(b.h+.8)*2.6),r=autour9(b.x-sin(b.h-.8)*2.6,b.z-cos(b.h-.8)*2.6);vire=(g<r?1:g>r?-1:b.turn)*2.6}
 b.h+=vire*d;b.roll=mix(b.roll,clamp(vire*.42,-.95,.95)*(b.goal&&L<2.4?.35:1),min(1,d*2.8));b.v=mix(b.v,b.goal?5.6*near:5.4,min(1,d*2.2))
 let climb=clamp(gy-b.y,-2.4,b.rise?3.6:1.9);if(gene>0)climb=max(climb,min(4.2,1.2+gene*1.4));b.vy=mix(b.vy,climb,min(1,d*5));const y=b.y+b.vy*d*(b.goal&&L<2?1.7:1),x=b.x-sin(b.h)*b.v*d,z=b.z-cos(b.h)*b.v*d
 // La règle : jamais plus bas que ce qui se trouve dessous, sauf sur son propre perchoir.
 const chez=b.goal&&hypot(x-b.goal.x,z-b.goal.z)<1.05,seuil=chez?b.goal.y-.04:autour9(x,z,.38)+.30
 if(y>=seuil){b.x=x;b.z=z;b.y=y}else if(autour9(b.x,b.z,.38)+.30<=b.y+4*d||b.y<seuil){b.y=max(b.y+3.4*d,y);b.h+=b.turn*2.2*d;b.v*=1-min(1,d*3);if(b.y>=seuil){b.x=x;b.z=z}}
 // Battre pour monter ou freiner, planer au sommet. À la pose : cabrée, queue ouverte, pattes en avant.
 const pose=b.goal?ease(1-clamp((L9-.4)/2.6)):0,plane=!b.goal&&b.vy<.8&&!b.rise?ease((sin(t*.42+b.i*1.9)+.55)/.5):0,force=clamp(.30+b.vy*.22+(b.rise?.5:0)+pose*.55,.12,1)*(1-.94*plane)
 b.amp=mix(b.amp,force*.86,min(1,d*3.6));b.beat+=d*(7+9*force);b.died=mix(b.died,plane?.20:.07+.16*pose,min(1,d*3));b.fold=mix(b.fold,0,min(1,d*8))
 b.tang=mix(b.tang,clamp(b.vy*.07,-.24,.30)+pose*.62,min(1,d*4.5));b.queue=mix(b.queue,clamp(pose+abs(b.roll)*.35),min(1,d*5));b.frein=mix(b.frein,pose*.55,min(1,d*5))
 const pa=pose>.05?mix(-1.5,.75,pose):-1.5;b.jg=mix(b.jg,pa,min(1,d*6));b.jd=mix(b.jd,pa,min(1,d*6));b.vy9=clamp(vire*.12,-.4,.4)+.25*sin(t*.6+b.i*3)*plane;b.vp9=.04+b.tang*.9;b.vc9=.05;b.becGo=0
}
function liveGulls(d){
 const F=flight;if(R.software?!F.essai:!F.mesh?.visible&&!F.loin?.visible)return
 if(!toits9.pret)toits9.pret=leveToits(2)
 for(const b of F.birds){b.seat?posee9(b,d):vole9(b,d);const k=min(1,d*7);b.yaw=mix(b.yaw,b.vy9||0,k);b.pit=mix(b.pit,b.vp9||0,min(1,d*11));b.cou=mix(b.cou,b.vc9??.5,min(1,d*6));b.bec=mix(b.bec,b.becGo||0,min(1,d*18))}
 // Les cris : rares, plus sourds de loin, et toujours d'une mouette que l'on peut voir ouvrir le bec.
 F.cry-=d;if(F.cry<0&&ambience<30&&!roomNow){F.cry=sort9m(7,19)*(lens.night>.5?2.5:1);const L=F.birds.map(b=>[nearPlayer(b.x,b.z),b]).sort((x,y)=>x[0]-y[0]);if(L[0]?.[0]<17&&here.x>18){const [q,b]=L.slice(0,3)[floor(sort9m(3))]||L[0];cri9(b,q)}}
}
function cri9(b,L){
 if(b.seat&&!b.but){b.etat='crie';b.et=0;b.duree=1.9}const f=sort9m(1080,1340),v=.017*clamp(1.35-L/16,.15,1),n=2+floor(sort9m(3));for(let i=0;i<n;i++)later(()=>{if(roomNow)return;const g=f*(1+.05*sin(i*2.2)-.03*i);tone(g*.78,g,.05,'triangle',v*.7);later(()=>tone(g,g*.60,.20,'triangle',v),46);later(()=>tone(g*2.02,g*1.22,.14,'sine',v*.35),52);if(!b.seat)b.bec=.45},(b.seat?480:0)+i*265)
}
// Une prise au bout du ponton : une curieuse vient se poser sur le pieu le plus proche.
function curieuse9(x,z){const o=flight.perches.filter(o=>!o.by&&o.k==='haut'&&nearPlayer(o.x,o.z)>1.9).sort((p,q)=>hypot(p.x-x,p.z-z)-hypot(q.x-x,q.z-z))[0],b=flight.birds.filter(b=>!b.seat&&!b.goal).sort((p,q)=>hypot(p.x-x,p.z-z)-hypot(q.x-x,q.z-z))[0];if(o&&b){b.goal=o;o.by=b;b.voie=0;b.rest=0}}
// ---- L'image --------------------------------------------------------------------------------------------
const gullPose=new T.Object3D(),oeil9m=V()
function drawGulls(){
 const F=flight;if(!F.mesh)return;const c=toTown(camera.position.x,camera.position.z);let p=0,l=0
 const L=F.birds.map(b=>[hypot(b.x-c.x,b.z-c.z,b.y-camera.position.y),b]).sort((x,y)=>x[0]-y[0])
 for(const [D,b] of L){const pres9=p<nuees9.pres&&D<13,o=pres9?F.mesh:F.loin,i=pres9?p++:l++,s=b.s,sol=b.seat&&b.seat.k!=='eau',a=b.tang,h=.1635*s
  // Debout, le corps bascule autour des hanches et les pattes restent d'aplomb.
  gullPose.position.set(b.x,b.y,b.z);gullPose.rotation.set(a,b.h,b.roll,'YXZ');gullPose.scale.setScalar(s);if(sol){const y=-.045*s,z=.030*s,Y=y*cos(a)-z*sin(a),Z=y*sin(a)+z*cos(a);gullPose.position.set(b.x-Z*sin(b.h),b.y+h+.045*s-(Y+.045*s)+.0,b.z-Z*cos(b.h))}
  gullPose.updateMatrix();o.setMatrixAt(i,gullPose.matrix);const g=o.geometry.attributes;g.vol.setXYZW(i,b.beat%tau,b.amp+(b.secoue||0)*.10,b.fold-(b.secoue||0)*.16*abs(sin(b.et*40)),b.died);g.port.setXYZW(i,b.yaw,b.pit-(sol?a*.8:0)*0,b.bec,b.queue+(b.secoue||0)*.5);g.pas9.setXYZW(i,b.jg-(sol?a:0),b.jd-(sol?a:0),b.frein,b.cou)}
 for(const [o,n] of [[F.mesh,p],[F.loin,l]]){o.count=n;o.instanceMatrix.needsUpdate=true;for(const k of ['vol','port','pas9'])o.geometry.attributes[k].needsUpdate=true}
}
//@@ etals.js
'use strict'
// Les étals. Un par métier, et aucun ne ressemble à l'autre : charpente chevillée, toiles qui respirent au vent,
// marchandises que l'on reconnaît de loin. Le client arrive du côté -z ; le marchand se tient derrière, vers +z.
Object.assign(craft,{
 // Toile tendue, lisse des deux côtés, à lés de couleur. f(u,v) donne un point ; sway(u,v) son jeu au vent.
 cloth(M,f,{lanes=8,across=1,down=5,colors=[0xf6ead0],sway=()=>0,scale=1.6,dim=()=>1}={}){
  const e=.02,sub=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]]
  for(const side of [1,-1])for(let k=0;k<lanes;k++){M.color(colors[k%colors.length]);const first=M.n
   for(let j=0;j<=down;j++)for(let i=0;i<=across;i++){const u=(k+i/across)/lanes,v=j/down,p=f(u,v),A=sub(f(min(1,u+e),v),f(max(0,u-e),v)),B=sub(f(u,min(1,v+e)),f(u,max(0,v-e))),n=[A[1]*B[2]-A[2]*B[1],A[2]*B[0]-A[0]*B[2],A[0]*B[1]-A[1]*B[0]];M.vert(p[0],p[1],p[2],n[0]*side,n[1]*side,n[2]*side,u*scale,v*scale,9,sway(u,v),0,dim(u,v)*(side>0?1:.86))}
   for(let j=0;j<down;j++)for(let i=0;i<across;i++){const a=first+j*(across+1)+i,b=a+across+1;side>0?(M.tri(a,a+1,b),M.tri(a+1,b+1,b)):(M.tri(a,b,a+1),M.tri(a+1,b,b+1))}}
 },
 // Lambrequin : festons, pointes ou frange droite sous le bord d'une toile.
 valance(M,f,{lanes=8,drop=.24,colors,kind='rond',sway=.03}={}){
  for(let k=0;k<lanes;k++){const a=f(k/lanes),b=f((k+1)/lanes),m=f((k+.5)/lanes),c=colors[k%colors.length],lo=kind==='pointe'?[[m,drop]]:kind==='droit'?[[b,drop],[a,drop]]:[[b,drop*.55],[f((k+.8)/lanes),drop*.86],[m,drop],[f((k+.2)/lanes),drop*.86],[a,drop*.55]];M.sheet([[a[0],a[1],a[2],0],[b[0],b[1],b[2],0],...lo.map(([p,d])=>[p[0],p[1]-d,p[2],sway,.86])],c,9)}
 },
 // Poteau équarri : pied, chanfrein, cheville.
 stud(M,x,z,h,s=.1,c=0x7d5637,o={}){M.box(x,h/2,z,s,h,s,c,3,{fade:.62,soft:.3,...o});M.box(x,.05,z,s*1.7,.1,s*1.7,mixColor(c,0x3a2a20,.35),3)},
 peg(M,x,y,z,o={}){M.cyl(x,y,z,.016,.02,.05,0xd9b98a,3,6,{rx:PI/2,...o})},
 trestle(M,x,z,h,w,c=0x8a6240){for(const f of [-1,1])M.box(x,h/2,z+f*w*.3,.07,h*1.04,.07,c,3,{rx:f*.2,fade:.6});M.box(x,h-.05,z,.08,.08,w*.8,c,3);M.box(x,h*.42,z,.05,.05,w*.52,c,3)},
 decking(M,x,y,z,w,d,n,c,r){for(let i=0;i<n;i++)M.box(x,y+r(-.004,.004),z+(i-(n-1)/2)*d/n,w+r(-.03,.03),.055,d/n-.012,mixColor(c,0x7a5230,r(.35)),3)},
 // Cageot à claire-voie, vu incliné vers le client.
 tray(M,x,y,z,w,d,h=.16,c=0xc09058,tilt=.24){M.at(x,y,z,0,()=>{M.box(0,.012,0,w,.02,d,mixColor(c,0x5a4030,.4),3);for(const s of [-1,1]){for(const k of [.05,.12])M.box(0,k*h/.16,s*d/2,w+.02,.052,.018,c,3);for(const k of [.05,.12])M.box(s*w/2,k*h/.16,0,.018,.052,d,mixColor(c,0x9a6a40,.4),3);for(const f of [-1,1])M.box(s*(w/2-.015),h/2,f*(d/2-.015),.035,h+.03,.035,0x8a6240,3)}},{rx:tilt})},
 fruit(M,x,y,z,r,c,o={}){M.ball(x,y,z,r,r*(o.tall||.94),r,c,0,o.n||7,{shade:.32,bump:o.bump||0});if(o.stem!==0)M.cyl(x,y+r*.98,z,.006,.008,r*.55,0x5a4326,0,3,{rz:.3})},
 carrot(M,x,y,z,ry,c=0xe8762c,L=.24){M.at(x,y,z,ry,()=>{M.lathe(0,0,0,[[.004,-L],[.02,-L*.6],[.034,-L*.1],[.03,0],[0,.012]],c,0,6,{rx:PI/2});for(let i=0;i<3;i++)M.sheet([[.0,.01,-.01],[.03*(i-1)+.018,.05,-.13],[.03*(i-1)-.02,.03,-.17]],i%2?0x5f9a3a:0x7db348,6)})},
 cabbage(M,x,y,z,r,c=0x8fb85a){M.ball(x,y+r*.8,z,r*.82,r*.78,r*.82,mixColor(c,0xd8e6a0,.4),6,8,{bump:.08,shade:.3});for(let i=0;i<6;i++){const a=i*tau/6+x,s=sin(a),k=cos(a);M.sheet([[x+s*r*.4,y+.02,z+k*r*.4],[x+s*r*.95-k*r*.5,y+r*.55,z+k*r*.95+s*r*.5],[x+s*r*1.02,y+r*1.02,z+k*r*1.02,0,1.1],[x+s*r*.95+k*r*.5,y+r*.55,z+k*r*.95-s*r*.5]],mixColor(c,0x4f7f35,i%2*.4),6)}},
 pumpkin(M,x,y,z,r,c=0xe0792c){for(let i=0;i<7;i++){const a=i*tau/7;M.ball(x+sin(a)*r*.46,y+r*.62,z+cos(a)*r*.46,r*.56,r*.62,r*.56,mixColor(c,0xc85a20,i%2*.35),0,6,{shade:.35})}M.lathe(x,y+r*1.12,z,[[.03,0],[.02,.06],[.028,.1]],0x6f7a3a,3,5,{rz:.2})},
 grapes(M,x,y,z,c=0x6a3a78){for(let i=0;i<13;i++){const k=i<5?0:i<9?1:i<12?2:3,a=i*2.4;M.ball(x+sin(a)*.05*(1-k*.24),y-.042*k,z+cos(a)*.05*(1-k*.24),.03,.03,.03,mixColor(c,0xa06ab0,i%3*.22),0,5)}M.sheet([[x,y+.05,z],[x+.08,y+.05,z-.05],[x+.02,y+.09,z-.09],[x-.07,y+.05,z-.04]],0x5f8f3f,6)},
 // Poisson : dos sombre, ventre clair, œil, queue fourchue, nageoires.
 fish(M,x,y,z,ry,L=.3,c=0x7f9db0,o={}){M.at(x,y,z,ry,()=>{const h=o.h||.2,w=.13;const n=L>.35?8:6;M.ball(0,.0,0,L*.5,L*w,L*h*.5,0xdfe8ec,0,n);M.ball(0,L*.03,0,L*.485,L*w*.92,L*h*.46,c,0,n);M.sheet([[L*.44,.01,0],[L*.66,.012,L*.15],[L*.6,.012,0],[L*.66,.012,-L*.15]],c,0);M.sheet([[-L*.05,L*w,0],[L*.12,L*w*1.55,.004],[L*.2,L*w*.8,0]],c,0);for(const s of [-1,1])M.ball(-L*.36,L*w*.45,s*L*h*.3,.012,.012,.01,0x15151c,0,4);if(o.spots)for(let i=0;i<5;i++)M.ball(-L*.2+i*L*.12,L*w*.93,(i%2?1:-1)*L*.02,.012,.006,.012,o.spots,0,4)},{rz:o.rz||0,rx:o.rx||0})},
 loaf(M,x,y,z,ry,s=1,c=0xdb9c52){M.at(x,y,z,ry,()=>{M.ball(0,.075,0,.17,.1,.115,c,12,9,{shade:.4});for(const k of [-.07,0,.07])M.box(k,.166-abs(k)*.18,0,.018,.014,.13,0xf0d9a8,0,{ry:.5})},{s})},
 baguette(M,a,b,c=0xd09a54){const p=[];for(let i=0;i<=6;i++){const u=i/6;p.push([mix(a[0],b[0],u),mix(a[1],b[1],u)+.012*sin(PI*u),mix(a[2],b[2],u)])}M.strand(p,u=>.036*sin(PI*clamp(u*.92+.04))**.4,c,12,7,{shade:.3})},
 brioche(M,x,y,z,s=1){M.lathe(x,y,z,[[.05*s,0],[.085*s,.05*s],[.08*s,.07*s]],0xb8743a,0,9);M.ball(x,y+.085*s,z,.09*s,.055*s,.09*s,0xd9974a,12,8);M.ball(x,y+.15*s,z,.042*s,.04*s,.042*s,0xc88038,12,7)},
 pretzel(M,x,y,z,s=1,o={}){M.at(x,y,z,o.ry||0,()=>{const p=[];for(let i=0;i<=22;i++){const a=i/22*tau*.86+tau*.07+PI/2,k=i/22;p.push([Math.cos(a)*.13*s*(1+.12*sin(k*tau)),sin(a)*.1*s,.012*sin(k*PI*4)])}M.strand([[.03*s,-.075*s,.015],...p.slice(1,-1),[-.03*s,-.075*s,-.015]],()=>.02*s,0xa9642c,12,6);M.strand([[.03*s,-.075*s,.02],[0,-.01*s,.02],[-.07*s,.06*s,.02]],()=>.018*s,0xa9642c,12,5);M.strand([[-.03*s,-.075*s,-.02],[0,-.01*s,-.02],[.07*s,.06*s,-.02]],()=>.018*s,0xa9642c,12,5)},{rx:o.rx||0})},
 // Meule de fromage, entière ou entamée ; la croûte et la pâte n'ont pas la même couleur.
 wheel(M,x,y,z,r,h,rind,paste,{cut=0,holes=false,turn=0,cloth=null}={}){const arc=tau-cut;M.at(x,y,z,turn,()=>{M.lathe(0,0,0,[[r*.94,0],[r,h*.16],[r,h*.84],[r*.94,h]],rind,0,cut?14:16,{arc,from:cut/2});
   if(!cut)M.disc(0,h,0,r*.95,mixColor(rind,paste,.35),0,14);else{M.color(mixColor(rind,paste,.35));const c=M.vert(0,h,0,0,1,0,0,0,0),f=M.n;for(let i=0;i<=12;i++){const a=cut/2+arc*i/12;M.vert(sin(a)*r*.95,h,-cos(a)*r*.95,0,1,0,0,0,0)}for(let i=0;i<12;i++)M.tri(c,f+i+1,f+i);for(const s of [-1,1]){const a=s*cut/2,q=[[0,0,0],[sin(a)*r,0,-cos(a)*r],[sin(a)*r,h,-cos(a)*r],[0,h,0]];M.sheet(s>0?q:q.reverse(),paste,0,{});if(holes)for(const [u,v] of [[.3,.35],[.55,.65],[.75,.3]])M.ball(sin(a)*r*u,h*v,-cos(a)*r*u,.02,.02,.02,mixColor(paste,0xa87a20,.45),0,5)}}
   if(cloth)M.lathe(0,h*.3,0,[[r*1.01,0],[r*1.015,h*.4]],cloth,9,16)})},
 // Tas d'épice : un cône bien net dans son sac roulé ou son écuelle.
 spice(M,x,y,z,r,c,{sack=true,h=1}={}){if(sack){M.lathe(x,y,z,[[r*.82,0],[r*1.06,r*.5],[r*1.02,r*1.1]],0xcdb083,9,10);M.lathe(x,y+r*1.1,z,[[r*1.02,-r*.12],[r*1.2,0],[r*1.04,r*.14],[r*.9,r*.06]],0xdcc296,9,10)}else M.lathe(x,y,z,[[r*.5,0],[r*.98,r*.42],[r*1.04,r*.5],[r*.92,r*.46]],0xa9603c,0,10);const b=y+r*(sack?1.08:.42);M.lathe(x,b,z,[[r*.95,0],[r*.5,r*.5*h],[r*.12,r*.92*h],[0,r*h]],c,12,11);M.at(x+r*.35,b+r*.42*h,z-r*.3,.6,()=>{M.box(0,.03,-.02,.05,.02,.07,0xb98a50,3,{rx:-.5});M.cyl(0,.09,.05,.008,.009,.14,0xb98a50,3,4,{rx:.9})})},
 // Balance : fléau, chaînes et deux plateaux de laiton.
 scales(M,x,y,z,s=1,ry=0,tip=.12){M.at(x,y,z,ry,()=>{M.lathe(0,0,0,[[.12,0],[.11,.03],[.03,.05],[.018,.12],[.016,.5],[.03,.53],[0,.56]],brass,0,10);M.box(0,.5,0,.56,.022,.02,brass,0,{rz:tip});for(const f of [-1,1]){const X=f*.27*cos(tip),Y=.5+f*.27*sin(tip);for(const [dx,dz] of [[-.08,.05],[.08,.05],[0,-.09]])M.box(X+dx/2,Y-.12,dz/2,.005,.25,.005,0x8a7a4a,0,{rz:dx*1.4,rx:-dz*1.4});M.lathe(X,Y-.26,0,[[.02,0],[.085,.012],[.105,.04]],brass,0,12);M.disc(X,Y-.25,0,.08,0xd9a441,0,10)}},{s})},
 jug(M,x,y,z,s,c,band=null,o={}){M.at(x,y,z,o.ry||0,()=>{M.lathe(0,0,0,[[.07,0],[.13,.09],[.14,.18],[.085,.29],[.06,.34],[.085,.4],[.075,.4]],c,0,11);if(band)for(const [k,q] of [[.12,.137],[.2,.138]])M.lathe(0,k,0,[[q,-.012],[q+.004,0],[q,.012]],band,0,11);if(o.handle!==false){const p=[];for(let i=0;i<=6;i++){const a=PI*i/6;p.push([.07+.08*sin(a),.36-.1*(1-cos(a)),0])}M.strand(p,()=>.014,c,0,5)}},{s})},
 plate(M,x,y,z,r,c,band,o={}){M.at(x,y,z,o.ry||0,()=>{M.lathe(0,0,0,[[r*.5,0],[r*.62,.012],[r,.045],[r*.98,.055],[r*.6,.024],[0,.02]],c,0,14);M.lathe(0,.004,0,[[r*.8,.034],[r*.87,.045]],band,0,14);M.disc(0,.026,0,r*.3,band,0,9)},{rx:o.rx||0})},
 bouquet(M,x,y,z,s,c1,c2,r,kind=0){const n=13;for(let i=0;i<n;i++){const a=i*2.4,q=.035+.034*sqrt(i),X=x+sin(a)*q*s*1.7,Z=z+cos(a)*q*s*1.7,Y=y+(.36-q*.9+r(.05))*s;M.cyl((x+X)/2,(y+Y)/2+.03*s,(z+Z)/2,.006,.006,.3*s,0x5f8f3f,6,3,{rz:-(X-x)*2.2,rx:(Z-z)*2.2,sway:.004});const c=i%3?c1:c2
   if(kind===1){M.lathe(X,Y-.02*s,Z,[[.012*s,0],[.042*s,.03*s],[.046*s,.075*s],[.02*s,.1*s]],c,0,6,{sway:.012})} // tulipe
   else if(kind===2)M.lathe(X,Y-.03*s,Z,[[.01*s,0],[.036*s,.02*s],[.024*s,.045*s],[.031*s,.065*s],[.018*s,.095*s],[.022*s,.115*s],[0,.16*s]],c,0,5,{sway:.012}) // lavande, lupin
   else{ // marguerite : cinq pétales découpés dans une étoile
    M.sheet(Array.from({length:10},(_,k)=>{const b=k*tau/10+i,q=(k%2?.026:.062)*s;return [X+sin(b)*q,Y+(k%2?.0:.012)*s,Z+cos(b)*q,.012,k%2?.8:1.08]}),c,0);M.lathe(X,Y,Z,[[.02*s,-.004*s],[.016*s,.012*s],[0,.016*s]],c===0xf6c244?0x8a4a20:0xf6c244,0,5,{sway:.012})}}
  for(let i=0;i<5;i++){const a=i*1.26+x;M.sheet([[x,y+.12*s,z,0],[x+sin(a+.3)*.13*s,y+.2*s,z+cos(a+.3)*.13*s,.008],[x+sin(a)*.2*s,y+.18*s,z+cos(a)*.2*s,.012],[x+sin(a-.3)*.13*s,y+.2*s,z+cos(a-.3)*.13*s,.008]],i%2?0x5f8f3f:0x7dab49,6)}},
 bolt(M,x,y,z,r,L,c,o={}){M.at(x,y,z,o.ry||0,()=>{M.cyl(0,0,0,r,r,L,c,9,11,{rz:PI/2});for(const f of [-1,1]){M.cyl(f*(L/2+.012),0,0,r*.72,r*.72,.012,mixColor(c,0xffffff,.28),9,11,{rz:PI/2});M.cyl(f*(L/2+.02),0,0,.022,.022,.06,0xa97f52,3,6,{rz:PI/2})}},{rx:o.rx||0,rz:o.rz||0})},
 // Panonceau suspendu par deux chaînettes.
 placard(M,x,y,z,w,h,c,draw,ry=0){M.at(x,y,z,ry,()=>{for(const s of [-1,1])M.cyl(s*w*.36,h*.5+.1,0,.007,.007,.22,iron,0,4);M.box(0,0,0,w,h,.05,c,3);for(const s of [-1,1])M.box(0,s*h/2,-.004,w+.05,.045,.065,0x8a6240,3);M.at(0,0,-.03,0,()=>draw(M));M.at(0,0,.03,PI,()=>draw(M))})}
})
// Barrière invisible d'un étal : six cercles le long du comptoir, comme les anciens étals.
// flancs : ce qui se tient au sol de part et d'autre, [u, v, rayon].
const fenceStall=(x,z,turn,w=2.3,r=.66,flancs=[])=>{for(const [u,v,q] of flancs)post(x+u*cos(turn)+v*sin(turn),z-u*sin(turn)+v*cos(turn),q);auvents.push({x,z,c:cos(turn),s:sin(turn),y0:ground(x,z)+1.8,y1:ground(x,z)+3});for(let i=0;i<6;i++){const u=(i/5-.5)*w;post(x+u*cos(turn),z-u*sin(turn),r)}}
const stand=(M,x,z,turn,fn)=>M.at(x,ground(x,z),z,turn,()=>{const from=M.n;fn(M);const g=ground(x,z);M.glaze(from,(X,Y)=>mix(.66,1,ease((Y-g)/.7)))})

// ---- Les sept étals -----------------------------------------------------------------------------
const frameUp=(M,W,zb,zf,hb,hf,c,s=.1)=>{ // quatre poteaux, sablières, liens et chevilles
 for(const f of [-1,1]){craft.stud(M,f*W,zb,hb,s,c);craft.stud(M,f*W,zf,hf,s,c);M.box(f*W,(hb+hf)/2-.04,(zb+zf)/2,.08,.09,hypot(zb-zf,hb-hf)+.3,c,3,{rx:-atan2(hb-hf,zb-zf)});M.box(f*W,hf-.3,zf+.2,.06,.55,.06,c,3,{rx:.72});for(const [z,h] of [[zb,hb],[zf,hf]]){M.box(f*(W-.24),h-.3,z,.06,.62,.06,c,3,{rz:-f*.78});craft.peg(M,f*(W-.07),h-.1,z-s*.55)}}
 M.box(0,hb-.05,zb,W*2+.36,.1,.09,c,3);M.box(0,hf-.05,zf,W*2+.36,.1,.09,c,3)
}
const tentAt=(W,zb,zf,yb,yf,sag=.13)=>(u,v)=>[mix(-W,W,u),mix(yb,yf,v)-sag*sin(PI*v)*(.55+.45*sin(PI*u))-.03*sin(PI*u*2)**2*sin(PI*v),mix(zb,zf,v)]
const breath=(a=.026)=>(u,v)=>a*sin(PI*v)*(.4+.6*sin(PI*u))
// Chaque pièce posée porte son nom (boutiques.js). O : un ouvrage dessiné dans le repère de l'étal.
const poseur=M=>({P:(n,x,y,z,ry,fn,o)=>craft.pose(M,n,x,y,z,ry,fn,o),O:(n,fn)=>craft.pose(M,n,0,0,0,0,fn)})
const abri=(M,top,o,bord)=>{const from=M.n;craft.cloth(M,top,o);craft.valance(M,u=>top(u,1),bord);craft.translucide(M,from,.1)},ficelle=(M,x,y0,y1,z)=>M.cyl(x,(y0+y1)/2,z,.006,.006,y1-y0,hemp,9,3)
const stallTrades={
 // Maraîcher : trois gradins de cageots, tresses d'ail, courges au pied, balance.
 fruits(M,r){
  const {P,O}=poseur(M),wood=0x8a6240;O('bâti charpente',()=>frameUp(M,1.36,.66,-.62,2.62,2.2,wood));const top=tentAt(1.56,.86,-1.2,2.84,2.31);O('bâti toile',()=>abri(M,top,{lanes:9,colors:[0x2f8f6a,0xf6ead0],sway:breath()},{lanes:9,colors:[0x2f8f6a,0xf6ead0],drop:.27}))
  O('bâti gradins',()=>{for(const [z,y] of [[-.5,.5],[-.08,.72],[.34,.94]]){M.box(0,y-.05,z,2.5,.06,.46,0xb98350,11);for(const s of [-1,0,1])M.box(s*1.15,(y-.08)/2,z,.09,y-.08,.4,wood,3,{fade:.6})}for(const s of [-1,1])M.box(s*1.275,.62,-.08,.05,.95,1.34,0x9a6a40,11,{fade:.7});M.box(0,.26,-.75,2.5,.42,.04,0x9a6a40,11,{fade:.7})})
  // Cageots calés vers le client, pleins à ras bord.
  const set=(X,z,y,n,fn)=>P('cageot de '+n,X,y+.069,z-.078,0,()=>{craft.tray(M,0,0,0,.58,.42,.16,0xc09058,.36);M.box(0,.035,.15,.5,.1,.05,wood,3);M.at(0,.05,0,0,()=>fn(),{rx:.36})}),heap=(c,q,rows,o={})=>()=>{for(let j=0;j<rows;j++)for(let i=0;i<4;i++)craft.fruit(M,(i-1.5)*.132+(j%2)*.03-.01,q*.95+(j===1?.03:0),-.13+j*.13,q,pick(c,i+j*3),{n:6,...o});for(let j=0;j<2;j++)for(let i=0;i<3;i++)craft.fruit(M,(i-1)*.135+j*.04-.02,q*2.35,-.075+j*.125,q,pick(c,i+j+1),{n:6,...o})}
  set(-.93,-.5,.5,'pommes',heap([0xd8342c,0xe04a3c,0xc22a2a],.07,3));set(-.31,-.5,.5,'poires',heap([0xa9cc4a,0xc4d860],.066,3,{tall:1.12}));set(.31,-.5,.5,'oranges',heap([0xf6922c,0xf08020],.07,3,{stem:0}));set(.93,-.5,.5,'carottes',()=>{for(let i=0;i<9;i++)craft.carrot(M,-.22+i*.055,.05+.035*(i%2),-.0+r(-.02,.02),PI+r(-.12,.12))})
  set(-.93,-.08,.72,'choux',()=>{for(const [x,z] of [[-.15,-.04],[.13,-.06],[-.01,.09]])craft.cabbage(M,x,.02,z,.12,x>0?0x9a6a9a:0x9fc46a)});set(-.31,-.08,.72,'prunes',heap([0x8a2f5a,0x6a2a62],.055,3,{stem:0}));set(.31,-.08,.72,'citrons',heap([0xf8d83c,0xf4c82c],.06,3,{tall:1.2}));set(.93,-.08,.72,'poireaux',()=>{for(let i=0;i<6;i++){M.cyl(-.2+i*.08,.085,-.03,.023,.027,.28,0xf2f0dc,0,6,{rx:PI/2-.2});M.box(-.2+i*.08,.14,.13,.06,.02,.12,0x5f8f3f,6,{ry:r(-.2,.2),rx:-.3})}})
  set(-.62,.34,.94,'potirons',()=>{craft.pumpkin(M,-.13,.01,0,.125);craft.pumpkin(M,.14,.01,.02,.11,0xcfa040)});set(.1,.34,.94,'raisins',()=>{for(const [x,z,c] of [[-.16,-.05,0x5a2f6a],[0,.03,0x8fae4a],[.15,-.04,0x5a2f6a]])craft.grapes(M,x,.15,z,c)})
  P('balance',.92,.92,.36,-.2,()=>craft.scales(M,0,0,0,1.05));for(const [x,c] of [[-1.05,0xf0e8d6],[-.82,0xd9a066],[-.55,0xf0e8d6]])O('tresse',()=>{ficelle(M,x,1.62,2.53,.62);for(let i=0;i<6;i++)M.ball(x+.03*(i%2?1:-1),2.02-i*.08,.62,.046,.045,.046,c,0,6)});for(const s of [-1,1])O('piment pendu',()=>{ficelle(M,.3+s*.3,2.02,2.53,.62);M.ball(.3+s*.3,1.93,.62,.05,.13,.05,s>0?0xc52323:0xd8662c,0,6)})
  O('citrouille',()=>craft.pumpkin(M,1.66,0,-.52,.23));O('citrouille',()=>craft.pumpkin(M,1.72,0,.02,.18,0xcfa040));O('citrouille',()=>craft.pumpkin(M,1.58,.0,.42,.15));P('corbeille d’oignons',-1.7,0,-.46,0,()=>{craft.corbeille(M,0,0,0,.24,.17);for(let i=0;i<9;i++)M.ball(.12*sin(i*2.4)*(i<7?1:.3),.13+(i<7?0:.07),.12*cos(i*2.4)*(i<7?1:.3),.058,.054,.058,i%3?0xd9a066:0x9a3a5a,0,6)});P('corbeille de pommes de terre',-1.66,0,.14,0,()=>{craft.corbeille(M,0,0,0,.22,.16,0xa8854a);for(let i=0;i<9;i++)M.ball(.11*sin(i*2.4)*(i<7?1:.3),.12+(i<7?0:.06),.11*cos(i*2.4)*(i<7?1:.3),.055,.046,.064,0xb98a5a,12,6)})
  P('panonceau',.82,1.86,-1.1,0,()=>{craft.placard(M,0,0,0,.56,.36,0x2f6a4a,M=>{craft.fruit(M,-.1,.0,-.03,.1,0xd8483c);craft.carrot(M,.15,.05,-.03,PI/2+.2,0xf08a2c,.22)});for(const s of [-1,1])ficelle(M,s*.2,.36,.452,0)});O('lanterne',()=>{craft.lampBody(M,-1.2,1.84,-.78,.8);ficelle(M,-1.2,2.11,2.34,-.78)})
 },
 // Potière : perches liées de corde, étagère en escalier, plats debout, grandes jarres, tour de potier.
 pots(M,r){
  const {P,O}=poseur(M),wood=0x9a7a52,clay=[0xc2683f,0xd07f50,0xb05a38,0xdcae80],glazeC=[0x3f8f9f,0x55a074,0xe0b84a,0x2f669a];O('bâti charpente',()=>{for(const s of [-1,1])for(const [z,h] of [[.7,2.55],[-.66,2.3]]){M.cyl(s*1.34,h/2,z,.045,.062,h,wood,3,7,{rz:s*.02});for(const k of [0,.03,.06])M.lathe(s*1.32,h-.16+k,z,[[.055,-.014],[.07,0],[.055,.014]],hemp,9,7)}
   M.cyl(0,2.42,.7,.04,.04,3,wood,3,6,{rz:PI/2});M.cyl(0,2.17,-.66,.04,.04,3,wood,3,6,{rz:PI/2});for(const s of [-1,1])M.cyl(s*1.33,2.3,.02,.034,.034,1.7,wood,3,6,{rx:PI/2+.18})})
  // La toile repose sur les perches au lieu de les laisser passer.
  const top=(u,v)=>[mix(-1.52,1.52,u),mix(2.72,2.3,v)-.05*sin(PI*v)*(.5+.5*sin(PI*u))-.02*sin(PI*u*3)**2*sin(PI*v),mix(.92,-1.16,v)];O('bâti toile',()=>{abri(M,top,{lanes:5,across:2,colors:[0xe0a050,0xdc984a,0xe4a858],sway:breath(.03)},{lanes:15,colors:[0xb5562c,0xf4e2bc,0xe0a050],drop:.2,kind:'pointe'});const from=M.n;craft.cloth(M,(u,v)=>[1.5+.04*sin(v*5),mix(2.6,1.02,v),mix(.62,-.4,u)+.05*sin(v*4+u*3)],{lanes:3,colors:[0xd88f42,0xe0a050],sway:(u,v)=>.045*v,down:4});craft.translucide(M,from,.08)})
  O('bâti gradins',()=>{for(let k=0;k<3;k++){const y=.46+k*.27,z=-.52+k*.4;craft.decking(M,0,y,z,2.4,.4,2,0xc79a60,r);for(const s of [-1,0,1])M.box(s*1.1,y/2-.02,z,.07,y-.03,.34,0x8a6240,3,{fade:.6})}})
  for(let i=0;i<7;i++)P('cruche',-1.03+i*.343,.488,-.52,i*1.3,()=>craft.jug(M,0,0,0,.64+.1*(i%2),i%2?pick(glazeC,i):pick(clay,i),i%2?0xf6ead0:0x4a3a2a));for(let i=0;i<6;i++)P(i%3===1?'pile d’assiettes':'bol',-1.0+i*.4,.758,-.12,0,()=>{if(i%3===1)for(let j=0;j<4;j++)craft.plate(M,0,j*.03,0,.14,pick(clay,j+i),0xf6e6c4);else{const c=i%2?pick(glazeC,i+1):0xdcb894;M.lathe(0,0,0,[[.05,0],[.1,.03],[.138,.1],[.126,.104],[.09,.04],[0,.03]],c,0,12)}})
  for(const [x,k] of [[-.72,0],[-.24,1],[.24,2],[.72,0]])k===1?P('plat debout',x,1.028,.3,0,()=>{M.box(0,.02,.04,.2,.04,.1,wood,3);craft.plate(M,0,.17,-.0,.165,glazeC[3],0xf6ead0,{rx:-1.25})}):P('grand pichet',x,1.028,.28,2.4,()=>craft.jug(M,0,0,0,.86+.1*(k%2),k?0xe0b84a:glazeC[0],0xf6ead0))
  for(const [x,z,s,c] of [[1.76,-.62,1,0xc2683f],[1.84,-.02,.82,0xd07f50],[1.7,.48,.66,0xb05a38]])P('jarre',x,0,z,0,()=>{M.lathe(0,0,0,[[.12,0],[.22,.16],[.27,.4],[.22,.62],[.12,.74],[.11,.8],[.17,.86],[.15,.87],[.09,.8],[0,.78]],c,0,14);for(const k of [.34,.46])M.lathe(0,k,0,[[.262,-.012],[.272,0],[.262,.012]],0x5a3020,0,14);M.strand([[.2,.44,0],[.29,.52,0],[.25,.64,0],[.15,.72,0]],()=>.022,c,0,6);M.strand([[-.2,.44,0],[-.29,.52,0],[-.25,.64,0],[-.15,.72,0]],()=>.022,c,0,6)},{s})
  P('tour de potier',-1.82,0,-.25,0,()=>{M.lathe(0,.12,0,[[.34,-.04],[.37,0],[.34,.04]],0x9a7a52,3,14);M.disc(0,.16,0,.34,0xa98a5a,3,14);M.cyl(0,.34,0,.045,.05,.6,0x8a6240,3,7);M.cyl(0,.62,0,.2,.2,.05,0xb98a58,3,14);M.lathe(0,.645,0,[[.09,0],[.12,.08],[.1,.18],[.075,.22],[.095,.26],[.08,.26],[.06,.2],[0,.18]],0xb39a86,0,12);for(const f of [-1,1])for(const z of [.12,.42])M.box(f*.42,.29,z,.065,.58,.065,0x8a6240,3,{fade:.6});M.box(0,.6,.42,1,.05,.3,0xb98350,3);M.box(0,.6,.12,1,.05,.07,0xb98350,3)})
  P('panonceau',.85,1.7,-1.0,0,()=>{craft.placard(M,0,0,0,.5,.4,0x7a3f2a,M=>{M.lathe(0,-.13,-.02,[[.05,0],[.1,.07],[.1,.13],[.05,.2],[.07,.25]],0xf0d2a0,0,10,{sz:.4})});for(const s of [-1,1])ficelle(M,s*.18,.38,.6,0)})
 },
 // Fromager : petite halle de planches à toit de bardeaux, meules entamées, fromages pendus, baratte.
 cheese(M,r){
  const {P,O}=poseur(M),wood=0x7d5637,cream=0xf6e6b4;O('bâti charpente',()=>{for(const s of [-1,1]){craft.stud(M,s*1.36,.7,2.2,.12,wood);craft.stud(M,s*1.36,-.66,2.2,.12,wood);M.box(s*1.36,2.18,.02,.12,.12,1.7,wood,3);for(const z of [.7,-.66])M.box(s*1.1,1.92,z,.07,.66,.07,wood,3,{rz:-s*.78});M.box(s*1.38,.62,.02,.05,1.1,1.3,0xa9794c,11,{fade:.7})}
   for(const z of [.7,-.66])M.box(0,2.18,z,2.9,.12,.12,wood,3);M.at(0,2.2,.02,PI/2,()=>{const q=craft.roof(M,1.7,2.9,.82,0x8a7f74,r,{front:.18,back:.18,over:.34,n:4,trim:wood,sag:.03});for(const f of [-1,1])craft.gableWall(M,1.7,.82,q,f*1.39,0xb98a58,11,f)})})
  O('bâti lambrequin',()=>{const from=M.n;craft.valance(M,u=>[mix(-1.5,1.5,u),2.1,-.92],{lanes:10,colors:[0x1f4d9c,0xf6ead0],drop:.3,sway:.035});craft.translucide(M,from,.1)})
  // Comptoir de pierre claire, façade à panneaux.
  O('bâti comptoir',()=>{M.box(0,.42,-.12,2.5,.84,.92,0xb98350,11,{fade:.65});for(let i=0;i<4;i++)M.box(-.93+i*.62,.44,-.6,.5,.62,.04,0xcf9a62,11);for(let i=0;i<5;i++)M.box(-1.24+i*.62,.44,-.6,.07,.84,.07,wood,3);M.box(0,.88,-.12,2.72,.08,1.1,0xe9dfcc,10,{soft:.4})})
  P('meule entamée',-.95,.92,-.12,0,()=>craft.wheel(M,0,0,0,.27,.2,0xe0a03a,0xfade80,{cut:.95,holes:true,turn:.3}));P('meules empilées',-.3,.92,.12,0,()=>{craft.wheel(M,0,0,0,.24,.16,0xc24a2c,0xf4dc92,{turn:1});craft.wheel(M,0,.16,0,.22,.14,0xd0ae70,cream,{cut:.8,turn:.2})});P('fromages blancs',.32,.92,.1,0,()=>{craft.wheel(M,0,0,0,.23,.13,0xf6eeda,0xfdf6de,{});craft.wheel(M,0,.13,0,.17,.1,0x8a9a6a,0xf4ecc8,{cut:1.1,turn:-.3})})
  P('crottins',-.18,.92,-.36,0,()=>{M.box(0,.012,.06,.66,.024,.34,0x9a6a40,3);for(let i=0;i<7;i++)M.lathe(-.24+(i%4)*.16,.024,-.02+floor(i/4)*.14,[[.05,0],[.062,.02],[.058,.055],[0,.06]],i%3?0xfaf4e2:0xe4dcc0,0,9)});P('planche et couteau',.86,.92,-.24,0,()=>{M.box(0,.022,0,.5,.045,.36,0x9a6a40,3);M.at(-.06,.045,0,.4,()=>{M.sheet([[-.14,0,0],[.12,0,-.09],[.12,.09,-.09],[-.14,.09,0]],0xf6d778,0);M.sheet([[-.14,0,0],[.12,0,.09],[.12,.09,.09],[-.14,.09,0]].reverse(),0xf6d778,0);M.sheet([[-.14,.09,0],[.12,.09,-.09],[.12,.09,.09]],0xe0ac48,0);M.sheet([[.12,0,-.09],[.12,0,.09],[.12,.09,.09],[.12,.09,-.09]],0xd99a3a,0)});M.at(.1,.052,-.13,.35,()=>{M.box(.06,0,0,.24,.012,.035,0xd6e0ea);M.box(-.1,.002,0,.12,.024,.03,0x5a3626,3)})})
  P('balance',.96,.92,.24,.3,()=>craft.scales(M,0,0,0,.9,0,-.1));for(let i=0;i<5;i++){const x=[.68,.46,-.27,-.49,-.71][i];P('fromage pendu',x,1.58,-.66,0,()=>{M.lathe(0,0,0,[[0,0],[.07,.05],[.085,.14],[.05,.23],[.03,.26],[.045,.3],[0,.33]],i%2?0xe8ba60:0xd8a04c,0,9);ficelle(M,0,.31,.55,0)})}
  O('bâti étagère',()=>{M.box(0,1.805,.62,1.84,.05,.26,0xb98350,3);for(const s of [-1,1])M.box(s*.82,1.97,.69,.03,.3,.02,iron)});for(let i=0;i<4;i++)P('petite meule',-.66+i*.44,1.83,.61,0,()=>craft.wheel(M,0,0,0,.125,.09,[0xe0a03a,0xf6eeda,0xc24a2c,0xe6c878][i],cream,{}))
  P('baratte',1.76,0,-.32,0,()=>{M.lathe(0,0,0,[[.2,0],[.17,.4],[.13,.72]],0xc09058,3,12);for(const k of [.1,.36,.64])M.lathe(0,k,0,[[.2-k*.09,-.02],[.21-k*.09,0],[.2-k*.09,.02]],iron,0,12);M.cyl(0,.72,0,.14,.14,.03,0xa97f52,3,11);M.cyl(0,1,0,.018,.018,.6,0xb98d5c,3,5)});P('bidon de lait',1.78,0,.28,0,()=>{M.lathe(0,0,0,[[.17,0],[.19,.3],[.12,.42],[.12,.5],[.15,.52],[.14,.52],[.1,.48],[0,.48]],0xb9c4d0,0,12);for(const s of [-1,1])M.lathe(s*.15,.4,0,[[.03,-.008],[.042,0],[.03,.008]],0x8a94a4,0,8,{rx:PI/2})});P('caisse et sa meule',-1.8,0,-.2,.1,()=>{craft.crate(M,0,0,.5,0,0);craft.wheel(M,0,.505,0,.2,.13,0xe0a03a,cream,{})})
  P('panonceau',-.92,1.7,-.948,0,()=>{craft.placard(M,0,0,0,.56,.34,0x1f4d9c,M=>{craft.wheel(M,-.02,-.11,-.02,.15,.12,0xf0b43c,0xfbe39a,{cut:1,turn:.4,holes:true})});for(const s of [-1,1])ficelle(M,s*.2,.36,.42,0)})
 },
 // Fleuriste : une charrette à deux roues, des gradins de seaux, un grand parasol festonné, une arche fleurie.
 flowers(M,r){
  const {P,O}=poseur(M),wood=0x7f9a8a,trim=0xf4ead6;O('bâti charrette',()=>{M.box(0,.56,.05,2.4,.1,1.2,wood,3);for(const s of [-1,1]){M.box(0,.7,.05+s*.6,2.4,.22,.05,wood,11);M.box(s*1.2,.7,.05,.05,.22,1.15,wood,11);const w=[];for(let i=0;i<=16;i++){const a=i*tau/16;w.push([s*1.34,.42+.4*sin(a),.1+.4*cos(a)])}M.strand(w,()=>.04,trim,3,5);for(let i=0;i<4;i++)M.box(s*1.34,.42,.1,.035,.78,.05,trim,3,{rx:i*PI/4});M.cyl(s*1.32,.42,.1,.09,.09,.16,0xd8587a,0,9,{rz:PI/2});craft.stud(M,s*1.0,-.45,.5,.08,wood)}M.cyl(0,.42,.1,.03,.03,2.6,wood,3,6,{rz:PI/2})
   for(const [y,z] of [[.82,-.3],[1.02,.12]]){M.box(0,y-.04,z,2.26,.05,.36,0xd9c7a4,3);for(const s of [-1,0,1])M.box(s*1.06,(y-.06+.61)/2,z,.06,y-.67,.3,wood,3)}})
  const pairs=[[0xf04a40,0xf8a0bc,1],[0xf8cc48,0xff9a3d,0],[0xffffff,0xf59ab8,0],[0x8a5fc9,0xb58ae0,2],[0xe0407a,0xffffff,0],[0xf8cc48,0xffffff,1],[0x4f6fd0,0x9fb4f0,2],[0xf04a40,0xf8cc48,0]],pail=(x,y,z,s,k)=>P('seau de fleurs',x,y,z,0,()=>{M.lathe(0,0,0,[[.085*s,0],[.12*s,.17*s],[.127*s,.2*s],[.114*s,.2*s],[.1*s,.16*s],[0,.16*s]],[0x9fb0b8,0xb9603c,0x7f97a8,0xd9b795][k%4],0,11);const p=pairs[k%8];craft.bouquet(M,0,.1*s,0,s,p[0],p[1],r,p[2])})
  for(let i=0;i<6;i++)pail(-.95+i*.38,.805,-.3,.9,i);for(const i of [0,1,3,4])pail(-.84+i*.42,1.005,.12,1.0,i+3);for(const [x,z,s,k] of [[1.74,-.52,1.25,4],[1.74,.1,1.05,6],[-.62,-.86,.95,7],[.72,-.86,1,1],[-1.5,-.74,1.12,2]])pail(x,0,z,s,k)
  // Parasol festonné, tout entier devant la maison : le mur est derrière.
  O('bâti parasol',()=>{const from=M.n;M.lathe(.42,.6,.36,[[.05,0],[.045,.9],[.06,1],[.04,1.1],[.035,1.97]],trim,3,8);const n=12,R0=1.62,cx=0,cz=-.3,rim=u=>{const a=u*tau;return [cx+R0*sin(a),2.32+.03*Math.cos(a*6)**2,cz+.93*cos(a)]},c=[0xe8648c,0xfff2e6];craft.cloth(M,(u,v)=>{const e=rim(u);return [mix(.42,e[0],v),mix(2.86,e[1],v)+.07*sin(PI*v),mix(.36,e[2],v)]},{lanes:n,down:4,colors:c,sway:(u,v)=>.02*v*v});craft.valance(M,u=>rim(u),{lanes:n,colors:c,drop:.22,sway:.03});craft.translucide(M,from,.09);for(let i=0;i<n;i++){const e=rim(i/n);craft.rope(M,[.42,2.62,.36],[e[0]*.96+.02,e[1]-.045,e[2]*.96],-.04,.014,trim,2)}M.ball(.42,2.93,.36,.07,.07,.07,0xd8587a,0,8)})
  // Guirlande de roses le long de la ridelle, au lieu d'une arche plantée dans la fenêtre.
  O('guirlande de roses',()=>{for(let i=0;i<=16;i++){const u=i/16,x=-1.16+2.32*u,y=.72-.09*sin(PI*((u*4)%1));futaie.boule(M,x,y,-.6,.07,.06,.05,i%2?0x5f8f3f:0x7dab49,3);if(i%2)M.ball(x,y+.015,-.645,.04,.036,.034,pick(palette.fleur,i),0,6,{sway:.004})}})
  P('panonceau',0,.3,-.662,0,()=>craft.placard(M,0,0,0,.8,.26,0xd8587a,M=>{for(const s of [-1,0,1]){for(let k=0;k<5;k++){const b=k*tau/5;M.ball(s*.22+sin(b)*.045,cos(b)*.045,-.01,.032,.032,.012,s?0xfff2e6:0xf6c244,0,6)}M.ball(s*.22,0,-.025,.025,.025,.015,s?0xf6c244:0xfff2e6,0,6)}}))
 },
 // Poissonnière : une dalle inclinée et mouillée, la pêche rangée par espèce, paniers de moules et de crabes, toile à pointes.
 fish(M,r){
  const wood=0x6f7f86;const {P,O}=poseur(M);O('bâti charpente',()=>frameUp(M,1.38,.7,-.66,2.6,2.24,wood));const top=tentAt(1.58,.92,-1.22,2.82,2.34,.12);O('bâti toile',()=>abri(M,top,{lanes:11,colors:[0x2f7391,0xf6ead0],sway:breath(.03)},{lanes:11,colors:[0xf6ead0,0x2f7391],drop:.28,kind:'pointe',sway:.036}))
  O('bâti tréteaux',()=>{for(const x of [-1.1,0,1.1])craft.trestle(M,x,.0,.66,1.05,wood);M.box(0,.43,-.72,2.62,.5,.04,0x7f969c,11,{fade:.7});for(const s of [-1,1])M.box(s*1.3,.4,0,.04,.46,1.4,0x7f969c,11,{fade:.7})})
  // La dalle penche vers le client ; une rigole la borde, des algues et du sel dessus.
  P('dalle et sa pêche',0,.86,-.04,0,()=>{M.box(0,0,0,2.66,.09,1.36,0x5f6f7c,10,{soft:.3});M.box(0,.05,-.66,2.66,.1,.05,0x4f5f6c,10);litDeGlace11(M,1.27,-.60,.60,.045,31);for(let i=0;i<16;i++){const x=r(-1.25,1.25),z=r(-.55,.55),a=r(6);M.sheet([[x,.055,z],[x+.1*sin(a),.075,z+.1*cos(a)],[x+.2*sin(a+.3),.058,z+.2*cos(a+.3)],[x+.09*sin(a+.5),.06,z+.09*cos(a+.5)]],i%2?0x4f6f3a:0x3f5a34,6)}
   const y=.085;for(let i=0;i<6;i++)craft.fish(M,-1.12+i*.125,y,-.3+.02*(i%2),PI/2+.06,.4,0x2f6f8a,{h:.17,spots:0x173a4a});for(let i=0;i<3;i++)craft.fish(M,-.18+i*.22,y+.01,-.28,PI/2-.1,.52,0xd9705a,{h:.26});for(let i=0;i<3;i++)craft.fish(M,.62+i*.24,y+.015,-.27+.03*i,PI/2+.05,.56,0x8a93a0,{h:.3,spots:0x3a4450})
   for(let i=0;i<6;i++)craft.fish(M,-1.14+i*.125,y,.3,PI/2-.04,.27,0x8fa9bd,{h:.17});for(const [x,k] of [[-.18,1],[.14,.9]])M.at(x,y-.010,.3,x*3,()=>poisson9(M,'sole',{fin:0,long:.44*k}))
   // Poulpe et homards.
   M.at(.56,y-.035,.27,.5,()=>poisson9(M,'poulpe',{fin:0,long:.37,sol:1}));M.at(1.02,y-.035,.29,.3,()=>poisson9(M,'homard',{fin:0,long:.52,sol:1}))
  },{rx:-.2})
  // Paniers : moules, coquilles, crabes.
  for(const [x,z,k] of [[-1.74,-.5,0],[1.74,-.46,1],[1.72,.14,2]])P(['corbeille de moules','corbeille de coquilles','corbeille de crabes'][k],x,0,z,0,()=>{craft.corbeille(M,0,0,0,.25,.17);const [X,Y,Z]=[0,.1,0];for(let i=0;i<[8,5,3][k];i++){const a=i*2.4,q=.03+(k?.026:.017)*i;k<2?M.at(X+sin(a)*q,Y+.030+.004*(i%3),Z+cos(a)*q,a,()=>poisson9(M,k?'coquille':'moule',{fin:0,long:k?.13:.105}),{rx:.35*sin(i*3),rz:k?.25*cos(i*2):.9*sin(i*5)}):M.at(X+sin(a)*.10,Y+.022+.012*(i%2),Z+cos(a)*.10,a+1,()=>poisson9(M,i>1?'etoile':'crabe',{fin:0,long:i>1?.17:.21}),{rx:.12*sin(i*2)})}})
  P('cuve aux sardines',-1.78,0,.2,0,()=>{M.lathe(0,0,0,[[.25,0],[.31,.2],[.32,.4],[.29,.62],[.265,.62],[.265,.5]],0x9a7448,3,13);for(const [k,q] of [[.12,.295],[.5,.31]])M.lathe(0,k,0,[[q-.004,-.03],[q+.014,0],[q-.004,.03]],iron,0,13);M.disc(0,.56,0,.27,0xb9cfd8,0,12);for(let i=0;i<6;i++){const a=i*2.4;craft.fish(M,.1*sin(a),.6+.012*(i%3),.1*cos(a),a,.24,i%2?0x93acbe:0x9fb8cc,{h:.2})}})
  for(let i=0;i<4;i++)P('poisson pendu',[-.66,-.32,.5,.84][i],1.98,.655,0,()=>{ficelle(M,0,-.045,.57,0);M.at(0,-.26,0,PI/2+.3*sin(i*4),()=>poisson9(M,['maquereau','rouget','bar','dorade'][i%4],{fin:0,long:.46}),{rx:-PI/2})})
  P('billot et balance',1.82,0,.68,.3,()=>{M.lathe(0,0,0,[[.21,0],[.19,.05],[.18,.6]],0x9a7a58,grain.ecorce,12);M.disc(0,.6,0,.18,0xcfa878,3,12);craft.scales(M,0,.6,0,.86,0,.14)});O('lanterne',()=>{craft.lampBody(M,-.92,1.84,-.82,.8);ficelle(M,-.92,2.11,2.35,-.82)});P('panonceau',.86,1.84,-1.08,0,()=>{craft.placard(M,0,0,0,.62,.3,0x28506f,M=>craft.fish(M,.0,0,-.02,PI,.46,0xf6ead0,{h:.34,rx:-PI/2}));for(const s of [-1,1])ficelle(M,s*.22,.33,.5,0)})
 },
 // Drapier : des étoffes tendues sur une haute tringle, des rouleaux en râtelier, des piles pliées, l'aune de bois.
 cloths(M,r){
  const wood=0x6a4a3a,dyes=[0x7a2a8c,0xc52323,0x1f4d9c,0xf0b43c,0x2f8f6a,0xf6ead0,0xd8587a,0x28506f];const {P,O}=poseur(M);O('bâti charpente',()=>frameUp(M,1.4,.72,-.6,2.86,2.36,wood,.11));const top=tentAt(1.6,.92,-1.18,3.06,2.47,.15);O('bâti toile',()=>{abri(M,top,{lanes:3,across:3,colors:[0x5a3a86,0x6a4698,0x5a3a86],sway:breath(.03)},{lanes:9,colors:[0xf0c04a,0x5a3a86],drop:.22,kind:'droit',sway:.03});for(let i=0;i<=9;i++){const p=top(i/9,1);M.ball(p[0],p[1]-.25,p[2],.03,.05,.03,0xf0c04a,9,5,{sway:.03})}})
  // Étoffes pendues : elles ondulent.
  O('étoffes à la tringle',()=>{M.cyl(0,2.2,.62,.022,.022,2.76,0xa97f52,3,6,{rz:PI/2});for(const f of [-1,1])M.box(f*1.318,2.2,.64,.05,.06,.1,wood,3);for(let k=0;k<4;k++){const x0=[-1.34,-.82,.3,.84][k],w=.5,c=dyes[(k*3+1)%8];craft.cloth(M,(u,v)=>[x0+w*u,2.2-1.05*v-.03*sin(u*PI)*v,.62+.05*sin(u*PI*4)*(.35+.65*v)],{lanes:1,across:8,down:4,colors:[c],sway:(u,v)=>.05*v});for(const y of [.86,.94])M.sheet([[x0+w*.0,2.2-1.05*y-.03,.585,.045],[x0+w,2.2-1.05*y-.03,.585,.045],[x0+w,2.2-1.05*y-.075,.585,.045],[x0,2.2-1.05*y-.075,.585,.045]],0xf0c04a,9)}})
  O('rideau rayé',()=>craft.cloth(M,(u,v)=>[-1.5-.06*sin(v*3),mix(2.592,.72,v),mix(.7,-.5,u)+.05*sin(v*5+u*8)],{lanes:4,colors:[0xc52323,0xf0b43c],down:5,sway:(u,v)=>.05*v}))
  // Comptoir : plateau sur tréteaux, tapis, piles, rouleaux inclinés.
  O('bâti comptoir',()=>{for(const x of [-1.05,0,1.05])craft.trestle(M,x,-.08,.82,.9,wood);craft.decking(M,0,.86,-.08,2.6,.96,5,0xb98350,r)});O('tapis',()=>craft.cloth(M,(u,v)=>v<.5?[mix(-1.05,.2,u),.912,mix(.3,-.57,v*2)]:[mix(-1.05,.2,u),mix(.912,.34,v*2-1),-.575-.02*sin(u*9)],{lanes:5,colors:[0x1f4d9c,0xf6ead0,0x1f4d9c,0xc52323],down:6,sway:(u,v)=>v>.6?.02*(v-.6):0}))
  for(let i=0;i<5;i++){const x=.42+(i%3)*.36,k=floor(i/3),h=.05;P('pile d’étoffes',x,.8875,-.24+k*.4,0,()=>{for(let j=0;j<4-k;j++)M.box(0,.025+j*h,0,.3,h-.004,.3-.012*(j%2),dyes[(i*3+j*2)%8],9,{ry:r(-.04,.04),soft:.45})})}
  P('rouleaux du comptoir',-.42,.912,-.05,0,()=>{for(let i=0;i<5;i++)craft.bolt(M,-.36+i*.166,.079,0,.079,.66,dyes[(i*5+2)%8],{ry:PI/2});for(let i=0;i<4;i++)craft.bolt(M,-.277+i*.166,.216,0,.079,.62,dyes[(i*3+4)%8],{ry:PI/2})})
  P('râtelier de rouleaux',1.86,0,-.1,0,()=>{for(const s of [-1,1])for(const z of [-.4,.4]){M.box(s*.235,.52,z,.045,1.04,.045,wood,3,{fade:.6});}for(let k=0;k<3;k++){for(const z of [-.4,.4])M.box(0,.15+k*.3,z,.5,.045,.045,wood,3);for(let i=0;i<2;i++)craft.bolt(M,(i-.5)*.2,.265+k*.3,0,.092,1.05,dyes[(k*2+i*5+1)%8],{ry:PI/2})}})
  P('aune',.66,.8875,-.475,.03,()=>{M.box(0,.011,0,.95,.022,.045,0xe2c08a,3);for(let i=0;i<9;i++)M.box(-.42+i*.105,.024,0,.008,.004,.04,ink)});P('ciseaux',-1.17,.8875,-.36,0,()=>{for(const s of [-1,1]){M.box(s*.03,.008,-.05,.026,.01,.2,0xc9d4e4,0,{ry:s*.3});M.lathe(s*.065,.008,.07,[[.028,-.007],[.042,0],[.028,.007]],0x3b3f55,0,9)}})
  P('panonceau',-.86,1.98,-1.06,0,()=>{craft.placard(M,0,0,0,.56,.38,0x7a2a8c,M=>{for(const s of [-1,1])M.at(s*.09,0,-.02,0,()=>{M.cyl(0,0,0,.055,.055,.24,s>0?0xf0c04a:0xf6ead0,9,9);M.sheet([[0,.12,-.05],[s*.13,.1,-.05],[s*.12,-.14,-.05],[0,-.12,-.05]],s>0?0xf0c04a:0xf6ead0,9)})});for(const s of [-1,1])ficelle(M,s*.2,.37,.496,0)});O('lanterne',()=>{craft.lampBody(M,1.2,1.9,-.78,.8);ficelle(M,1.2,2.17,2.51,-.78)})
 },
 // Épicière : sacs roulés et écuelles de poudres vives, bocaux, piments, mortier, dais à glands dorés.
 spices(M,r){
  const wood=0x8a5a3a,dust=[0xf0aa1c,0xd0401c,0xe4cc4a,0x8a4420,0x6a8f38,0xf4dfb0,0x9a2f42,0xe87a2c,0x4a3428],{P,O}=poseur(M);O('bâti charpente',()=>{for(const s of [-1,1])for(const [z,h] of [[.7,2.7],[-.62,2.5]]){M.lathe(s*1.36,0,z,[[.1,0],[.1,.08],[.05,.12],[.05,.9],[.075,.96],[.045,1.02],[.045,h-.2],[.07,h-.12],[.05,h]],wood,3,8);M.ball(s*1.36,h+.05,z,.055,.06,.055,brass,0,8)}for(const [z,h] of [[.7,2.62],[-.62,2.42]])M.cyl(0,h,z,.032,.032,2.8,wood,3,6,{rz:PI/2});for(const s of [-1,1])M.cyl(s*1.36,2.52,.04,.03,.03,1.5,wood,3,6,{rx:PI/2+.15})})
  const top=(u,v)=>{const q=tentAt(1.5,.9,-.98,2.84,2.54,.08)(u,v);q[1]+=.42*sin(PI*u)**1.4*sin(PI*clamp(v*.9+.05))**1.2;return q};O('bâti toile',()=>{abri(M,top,{lanes:8,across:1,down:6,colors:[0x9a2f52,0xe8a83c],sway:breath(.028)},{lanes:8,colors:[0xe8a83c,0x9a2f52],drop:.24,sway:.03});for(let i=0;i<8;i++){const p=top((i+.5)/8,1);M.lathe(p[0],p[1]-.36,p[2],[[.002,0],[.03,.02],[.022,.08],[.012,.12]],brass,9,6,{sway:.03})}})
  // Table basse en deux marches, tapis brodé.
  O('bâti table',()=>{craft.decking(M,0,.58,-.36,2.5,.6,3,0xa9713f,r);craft.decking(M,0,.84,.2,2.5,.56,3,0xa9713f,r);for(const x of [-1.13,0,1.13]){M.box(x,.27,-.36,.08,.54,.5,wood,3,{fade:.6});M.box(x,.4,.2,.08,.8,.46,wood,3,{fade:.6})}});O('bâti jupe',()=>craft.cloth(M,(u,v)=>[mix(-1.25,1.25,u),mix(.6,.12,v),-.668-.02*sin(u*22)*v],{lanes:14,colors:[0x9a2f52,0xe8a83c,0x28607f,0xe8a83c],down:2,sway:(u,v)=>.018*v}))
  for(let i=0;i<5;i++)P('sac d’épice',-1.0+i*.5,.6095,-.36,0,()=>craft.spice(M,0,0,0,.175,dust[i],{h:1.1+.1*(i%2)}));for(let i=0;i<4;i++)P('écuelle d’épice',-.6+i*.32,.8695,.12,0,()=>craft.spice(M,0,0,0,.135,dust[i+5],{sack:false,h:1.15}))
  for(let i=0;i<4;i++)P('bocal',.66+(i%2)*.2,.8695,.08+floor(i/2)*.24,0,()=>craft.bocal(M,0,0,0,1.15,[0x5f8f3f,0xd97a2c,0x9a2f42,0xf0d9a8][i]));P('mortier',1.1,.8695,.06,0,()=>{M.lathe(0,0,0,[[.06,0],[.045,.03],[.09,.1],[.1,.16],[.085,.16],[.05,.08],[0,.06]],0xb9b2a6,2,12);M.cyl(.03,.17,-.01,.016,.026,.24,0xcfc8bc,2,7,{rz:-.42})});P('balance',-1.0,.8695,.24,.25,()=>craft.scales(M,0,0,0,.8,0,.08))
  // Guirlandes de piments et d'ail, bottes de cannelle.
  for(let k=0;k<6;k++)O(k%2?'piments pendus':'tresse d’ail',()=>{const x=-1.05+k*.42,c=k%2?0xd22c1c:0xf6eedc;ficelle(M,x,1.79,2.62,.67);for(let i=0;i<8;i++){const y=2.32-i*.07,a=i*2.4;k%2?M.strand([[x,y,.66],[x+sin(a)*.05,y-.03,.66+cos(a)*.04],[x+sin(a)*.075,y-.1,.66+cos(a)*.06]],u=>.016*(1-u*.75),c,0,4):M.ball(x+sin(a)*.035,y,.66+cos(a)*.03,.036,.034,.036,c,0,6)}})
  for(let k=0;k<3;k++)P('botte de cannelle',-.36+k*.17,.928,.38,.3*(k-1),()=>{for(let i=0;i<5;i++)M.cyl((i-2)*.022,.0+.018*(i%2),0,.012,.012,.24,0x9a5a30,3,5,{rx:PI/2});M.lathe(0,.005,0,[[.05,-.012],[.058,0],[.05,.012]],0xc52323,9,8,{rx:PI/2})})
  for(const [x,z,k] of [[1.74,-.46,1],[1.76,.12,2],[-1.7,-.62,0]])P('grand sac d’épice',x,0,z,0,()=>craft.spice(M,0,0,0,.24,dust[k],{h:.95}));for(const f of [-1,1])O('lanterne',()=>{craft.lampBody(M,f*.72,2.0,-.76,.75);ficelle(M,f*.72,2.25,2.645,-.76)})
  P('panonceau',0,2.0,-.9,0,()=>{craft.placard(M,0,0,0,.5,.32,0xb8862c,M=>{M.lathe(0,-.1,-.02,[[.1,0],[.13,.05],[.12,.1]],0x8a2a4a,0,10,{sz:.4});M.lathe(0,0,-.02,[[.11,0],[.05,.08],[0,.13]],0xe8481c,0,10,{sz:.4})});for(const s of [-1,1])ficelle(M,s*.18,.34,.62,0)})
 }
}
// ---- Mise en place ------------------------------------------------------------------------------
// [métier, x, z, orientation, graine]. Les marchands gardent leur poste derrière le comptoir.
const flancs={fruits:[[1.68,-.34,.32],[1.7,.12,.26],[-1.69,-.2,.36]],pots:[[1.78,-.4,.36],[1.76,.3,.32],[-1.82,-.1,.42]],cloths:[[1.86,-.34,.34],[1.86,.14,.34]],cheese:[[1.77,-.3,.24],[1.78,.26,.22],[-1.8,-.2,.36]],flowers:[[1.74,-.4,.24],[1.74,.1,.2],[-.62,-.86,.16],[.72,-.86,.16],[-1.5,-.74,.2]],fish:[[1.74,-.2,.42],[1.82,.6,.24],[-1.76,-.2,.42]],spices:[[1.75,-.2,.42],[-1.7,-.62,.3]]}
const pitches={coeur:[['fruits',8.6,55.4,2.55,81],['pots',12,60.2,1.95,82],['cloths',4.4,55.2,2.78,83]],rue:[['cheese',-6.4,33.5,-PI/2,85],['flowers',4.99,34.69,.324,86]],quai:[['fish',30.2,50.65,-PI/2,87],['spices',30.3,62.4,-PI/2,84]]}
for(const [q,list] of Object.entries(pitches)){quarter=q;for(const [k,x,z,turn,seed] of list){chantier(M=>stand(M,x,z,turn,M=>stallTrades[k](M,dice(seed))));fenceStall(x,z,turn,2.3,.66,flancs[k])}}
post(10.45,55.2,.66) // entre le maraîcher et le comptoir du Registre, un recoin en V coinçait la marche
// Derrière le drapier et le maraîcher passe l'allée de l'hôtel des Colombes, de l'arche jusqu'à sa porte (bienhotel.js) : la réserve des marchands se range le long de la pile du pont.
quarter='coeur';chantier(M=>{craft.crate(M,3.70,50.40,.74);craft.crate(M,3.74,50.38,.52,.74,.35);craft.barrel(M,4.56,50.36);craft.barrel(M,5.29,50.44,.92);craft.sack(M,3.42,53.28,0xc9a878,.85)})
// Deux nouveaux marchands sur la place.
quarter='peuple'
lodge({id:'aldric',name:'Aldric',job:'drapier',at:[4.76,54.24],turn:2.78,do:'attend',spec:{skin:skins[4],hair:hairs[4],style:'court',beard:'moustache',top:0x4a2f6a,low:0x3a3040,trim:0xf0c04a,hat:'beret',hatColor:0xc52323,scarf:0xf0b43c},lines:['Touche ce velours. Voilà. Maintenant, touche ton armure.','Une aune de lin, deux compliments : c’est mon prix de gros.','Le vent choisit ses couleurs. Moi, je les mets en rang.']})
lodge({id:'safiya',name:'Safiya',job:'épicière',at:[29.27,62.4],turn:-PI/2,do:'attend',spec:{skin:skins[3],hair:hairs[4],style:'long',top:0x8a2a4a,robe:0x8a2a4a,trim:0xe0a03c,apron:0xe0a03c,hat:'fichu',hatColor:0xe0a03c,laugh:true},lines:['Safran, poivre long, cannelle : trois mers dans un sac.','Une pincée de piment avant un duel ? À tes risques.','Le gros sel, c’est pour la soupe. Et pour les rivaux trop sûrs d’eux.']})
//@@ mets.js
'use strict'
// Les mets, vus de près. Chaque forme est une surface fine, colorée point par point, que l'on peut mordre : la bouchée se creuse là où est la bouche et montre
// la mie. Repère d'un mets : x va d'une main à l'autre, y monte, +z regarde le visage. La scène du repas est dans repas.js, les prix dans gourmandise.js.
const mets=(()=>{
 const {pow,exp}=Math,bosse9=(x,l)=>exp(-(x*x)/(l*l)),bruit9=(x,y,z=0)=>{const s=sin(x*127.1+y*311.7+z*74.7)*43758.5453;return s-floor(s)},mel=mixColor
 // Une peau : f(u,v) rend le point, ton(u,v,p) sa couleur. Les normales viennent de la pente ; sens les retourne.
 const peau=(M,nu,nv,f,ton,sens=1)=>{
  const o=M.n,e=2e-3;for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++){
   const u=i/nu,v=j/nv,p=f(u,v),a=f(u-e,v),b=f(u+e,v),c=f(u,max(0,v-e)),d=f(u,min(1,v+e)),ux=b[0]-a[0],uy=b[1]-a[1],uz=b[2]-a[2],vx=d[0]-c[0],vy=d[1]-c[1],vz=d[2]-c[2];let x=uy*vz-uz*vy,y=uz*vx-ux*vz,z=ux*vy-uy*vx;const L=hypot(x,y,z)
   if(L<1e-9){const q=f(u,v<.5?.03:.97);x=p[0]-q[0];y=p[1]-q[1];z=p[2]-q[2];const s=hypot(x,y,z)||1;M.color(ton(u,v,p));M.vert(...p,x/s,y/s,z/s,0,0,0);continue} // un pôle
   M.color(ton(u,v,p));M.vert(...p,x*sens/L,y*sens/L,z*sens/L,0,0,0)}
  for(let j=0;j<nv;j++)for(let i=0;i<nu;i++){const a=o+j*(nu+1)+i,b=a+1,c=a+nu+1,d=c+1;sens>0?M.idx.push(a,b,c,b,d,c):M.idx.push(a,c,b,b,c,d)}
 }
 // Un pain allongé le long de x : section de rayon r(x), dessous aplati.
 const pain=(M,L,r,ton,{nu=58,nv=36,plat=.8,creux=()=>0}={})=>peau(M,nv,nu,(u,v)=>{const x=-L*cos(v*PI),h=u*tau,q=r(x/L),k=q+creux(x,h)*min(1,q/.03);return [x,k*cos(h)*(cos(h)<0?plat:1),k*sin(h)]},(u,v,p)=>ton(p[0],u*tau,p),1)
 // Un tour de potier : profil [rayon, hauteur], couleur par rang ; onde ride le tour.
 const tour=(M,P,ton,{n=36,m=4,onde=null}={})=>{const K=P.length-1;peau(M,n,K*m,(u,v)=>{const q=min(K-1e-6,v*K),i=floor(q),k=q-i,A=P[max(0,i-1)],B=P[i],C=P[i+1],D=P[min(K,i+2)],s=d=>.5*(2*B[d]+(C[d]-A[d])*k+(2*A[d]-5*B[d]+4*C[d]-D[d])*k*k+(3*B[d]-A[d]-3*C[d]+D[d])*k*k*k),h=u*tau,r=max(0,s(0))*(onde?1+onde(h,v):1);return [r*sin(h),s(1),-r*cos(h)]},(u,v,p)=>ton(v,u*tau,p),-1)}
 // Une part taillée dans un rond : pointe vers le visage, croûte au bout. haut(r,a) et bas(r) donnent l'épaisseur.
 const part=(M,L,A,haut,bas,ton,flanc)=>{const n=18,m=20,pt=(r,a,y)=>[r*L*sin(a),y,L*.5-r*L*cos(a)]
  peau(M,m,n,(u,v)=>pt(u,mix(-A,A,v),haut(u,mix(-A,A,v))),(u,v,p)=>ton(u,mix(-A,A,v),1,p),-1);peau(M,m,n,(u,v)=>pt(u,mix(-A,A,v),bas(u)),(u,v,p)=>ton(u,mix(-A,A,v),-1,p),1)
  for(const s of [-1,1])peau(M,m,6,(u,v)=>pt(u,s*A,mix(bas(u),haut(u,s*A),v)),(u,v,p)=>flanc(u,v,p),s);peau(M,n,6,(u,v)=>pt(1,mix(-A,A,u),mix(bas(1),haut(1,mix(-A,A,u)),v)),(u,v,p)=>ton(1,mix(-A,A,u),2,p),-1)}
 const croute=(k,q=0)=>mel(mel(0xf0b45e,0xc27a30,clamp(k)),0x7a4218,clamp(q)),goutte=(M,x,y,z,a,b,c,t,n=9,o={})=>M.ball(x,y,z,a,b,c,t,0,n,o)
 // ---- Les formes --------------------------------------------------------------------------------------
 const F={
  miche:M=>{const coupe=(x,h)=>{let g=0,l=0;const s=angleDiff(h,0);for(const k of [-.15,-.05,.05,.15]){const d=x-k-s*.045,w=bosse9(s,.75);g=max(g,bosse9(d,.013)*w);l=max(l,bosse9(d-.021,.011)*w)}return [g,l]}
   pain(M,.255,q=>.122*pow(max(0,1-pow(abs(q),2.7)),.5),(x,h)=>{const [g,l]=coupe(x,h),c=cos(h),n=bruit9(Math.round(x*90),Math.round(h*9));let t=croute(.55-.35*c+.35*n*.5,.22*max(0,-c)+l*.75);if(c>.1&&n>.62&&l<.4)t=mel(t,0xf6ead0,.55*c);return mel(t,0xf8e6bc,g)},{creux:(x,h)=>{const [g,l]=coupe(x,h);return -.016*g+.010*l}})},
  bretzel:M=>{
   F.fil(M,F.noeud(),u=>.0205+.016*bosse9(u-.5,.16),(u,h)=>{const v=bosse9(u-.5,.07)*bosse9(angleDiff(h,1.6),.5);return mel(croute(.95,.55+.25*cos(h)),0xf4dcae,v)},84,11);const Q=F.noeud();for(let i=0;i<26;i++){const q=Q[4+Math.round(i*2.05)]||Q[30],r=dice(900+i);M.box(q[0]+r(-.014,.014),q[1]+r(-.004,.02),q[2]+.021+r(0,.006),.0095,.0095,.0085,0xfffdf4,0,{rx:r(3),ry:r(3)})}},
  // Le nœud du bretzel : un cœur dont les deux bouts se croisent et reviennent sur le ventre.
  noeud:()=>{const K=[[-.105,-.052,.034],[-.050,.012,.034],[.004,.058,.030],[.050,.098,.012],[.110,.112,0],[.156,.060,0],[.150,-.020,0],[.096,-.090,0],[0,-.122,0],[-.096,-.090,0],[-.150,-.020,0],[-.156,.060,0],[-.110,.112,0],[-.050,.098,-.004],[-.004,.058,.004],[.050,.012,.022],[.105,-.052,.034]],P=[];for(let i=0;i<K.length-1;i++)for(let k=0;k<4;k++){const q=k/4,A=K[max(0,i-1)],B=K[i],C=K[i+1],D=K[min(K.length-1,i+2)];P.push([0,1,2].map(d=>.5*(2*B[d]+(C[d]-A[d])*q+(2*A[d]-5*B[d]+4*C[d]-D[d])*q*q+(3*B[d]-A[d]-3*C[d]+D[d])*q*q*q)))}P.push(K.at(-1));return P},
  // Un boudin de pâte le long d'une ligne, en anneaux : c'est par anneaux qu'on le mange.
  fil:(M,P,r,ton,m=60,n=10)=>{const K=P.length-1,at=u=>{const q=clamp(u)*K,i=min(K-1,floor(q)),k=q-i;return P[i].map((x,d)=>mix(x,P[i+1][d],k))};let N=[0,0,1];const rep=u=>{const a=at(u-.012),b=at(u+.012),t9=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],L=hypot(...t9)||1,T9=t9.map(x=>x/L),d=N[0]*T9[0]+N[1]*T9[1]+N[2]*T9[2],n9=N.map((x,i)=>x-d*T9[i]),l=hypot(...n9)||1,A=n9.map(x=>x/l);return [at(u),A,[T9[1]*A[2]-T9[2]*A[1],T9[2]*A[0]-T9[0]*A[2],T9[0]*A[1]-T9[1]*A[0]]]}
   const o=M.n;for(let i=0;i<=m;i++){const u=i/m,[c,A,B]=rep(u),bout=sqrt(max(0,1-pow(max(0,1-min(i,m-i)/1.6),2))),R9=r(u)*bout;for(let j=0;j<=n;j++){const h=j/n*tau,x=cos(h),y=sin(h);M.color(ton(u,h));M.vert(c[0]+(A[0]*x+B[0]*y)*R9,c[1]+(A[1]*x+B[1]*y)*R9,c[2]+(A[2]*x+B[2]*y)*R9,A[0]*x+B[0]*y,A[1]*x+B[1]*y,A[2]*x+B[2]*y,0,0,0)}}for(let i=0;i<m;i++)for(let j=0;j<n;j++){const a=o+i*(n+1)+j,b=a+n+1;M.idx.push(a,a+1,b,a+1,b+1,b)}},
  brioche:M=>{const cote=(h,v)=>v>.12&&v<.62?.055*cos(h*9)*sin((v-.12)/.5*PI):0;tour(M,[[0,-.105],[.078,-.105],[.098,-.07],[.128,.0],[.138,.035],[.118,.072],[.066,.092],[0,.094]],(v,h)=>mel(croute(v<.55?.1+.35*(.5-.5*cos(h*9)):.55,v>.55?.12:0),0xffd890,bosse9(v-.5,.07)*.6),{onde:cote,n:54,m:3});goutte(M,.006,.112,.004,.066,.058,.064,0xc9782c,20,{shade:.25});for(let i=0;i<9;i++){const r=dice(41+i),h=r(tau),q=r(.02,.05);M.box(.006+q*sin(h),.112+.058*sqrt(1-(q/.066)**2)+.001,.004+q*cos(h),.011,.006,.011,0xfffaf0,0,{ry:r(3),rx:q*6*cos(h),rz:-q*6*sin(h)})}},
  tourte:M=>{const fente=(h,v)=>v>.60&&v<.93?max(...[0,1,2,3,4].map(k=>bosse9(angleDiff(h,k*tau/5+.3)*(1.08-v)*3.2,.075)*bosse9(v-.77,.11))):0;tour(M,[[0,-.05],[.118,-.05],[.146,.0],[.156,.022],[.162,.036],[.146,.046],[.128,.040],[.075,.064],[0,.074]],(v,h)=>{const f=fente(h,v),n=bruit9(Math.round(h*12),Math.round(v*30));return f>.45?mel(0x7fa85a,0xf4ecc0,n):croute(.25+.4*n*.6+(v<.4?.3:0),(v>.42&&v<.56?.12+.12*cos(h*16):0)+f*1.2)},{onde:(h,v)=>v>.36&&v<.66?.032*cos(h*16)*sin((v-.36)/.3*PI):0,n:80,m:3})},
  tarte:M=>{part(M,.27,.42,(r,a)=>r>.82?.018+(.036+.004*cos(a*26))*pow(sin(clamp((r-.82)/.18)*PI*.93),.6):.018*min(1,r*8),r=>-.022*min(1,r*8)+(r>.86?.004:0),(r,a,f)=>f===1&&r<.82?mel(0xf0b23a,0xd9862a,.3+.4*bruit9(Math.round(r*20),Math.round(a*20))):croute(.35+.3*bruit9(Math.round(r*18),Math.round(a*16)),r>.95?.25:.05),(u,v,p)=>u>.83||v<.36?croute(.2,.0):mel(0xffe08a,0xf0b23a,v))
   // Les quartiers de pommes, rangés en écailles et vernis.
   for(let k=0;k<4;k++)for(let i=0;i<=k;i++){const r=.17+k*.185,a=k?mix(-.27,.27,i/k)*(.9+.02*k):0,x=r*.27*sin(a),z=.135-r*.27*cos(a);goutte(M,x,.024+.002*(i%2),z,.026+.005*min(2,k),.0085,.016,i%2?0xf8dc84:0xf2c65a,12,{ry:-a+.35*(i%2?1:-1),rx:.22});goutte(M,x,.0265+.002*(i%2),z-.009,.022,.006,.006,0xd06a2a,8,{ry:-a+.35*(i%2?1:-1)})}},
  // Un bonhomme de pain d'épices : on commence par la tête.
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
  // Le trognon : deux calottes rouges, le cœur et ses pépins.
  trognon:M=>{tour(M,[[0,-.078],[.030,-.093],[.066,-.080],[.060,-.058],[.032,-.030],[.026,.0],[.032,.034],[.058,.060],[.060,.080],[.040,.092],[.018,.078],[0,.058]],v=>v<.24||v>.70?0xc8242a:mel(0xfdf4d8,0xe8d0a0,bosse9(v-.45,.12)),{n:26,m:3,onde:(h,v)=>v>.25&&v<.7?.16*cos(h*3+v*9):0});M.strand([[0,.066,0],[.004,.10,.002],[.014,.128,.004]],u=>.0062+.002*u,0x5a3a1e,0,7);for(const s of [-1,1])goutte(M,s*.018,-.004,.024,.0065,.012,.005,0x4a2412,7,{rz:s*.4})},
  tomme:M=>{part(M,.23,.40,r=>.052*min(1,r*9),r=>-.052*min(1,r*9),(r,a,f)=>f===2?mel(0xc88a3a,0x8a5a2a,bruit9(Math.round(a*30),5)):mel(0xfbe08a,0xf2c860,r*.6+.3*bruit9(Math.round(r*14),Math.round(a*14))),(u,v)=>u>.955?0xb87a34:mel(0xfbe490,0xf4cf68,.5*bruit9(Math.round(u*16),Math.round(v*8))));for(const [r,a,y,q] of [[.45,-.40,.012,.017],[.7,-.40,-.018,.013],[.72,.40,.02,.018],[.42,.40,-.012,.012],[.58,-.1,.052,.015],[.8,.2,.052,.011]])goutte(M,r*.23*sin(a),y,.115-r*.23*cos(a),q,q*.8,q,0xe0a93e,10)},
  // La sardine, et ce qu'il en reste.
  sardine:M=>{const r=x=>.043*pow(max(0,1-pow(abs((x-.02)/.165),2.2)),.62);peau(M,16,40,(u,v)=>{const x=mix(-.145,.185,v),h=u*tau,q=r(x)*(x>.15?.95:1)+.0012;return [x,q*1.12*cos(h),q*.66*sin(h)]},(u,v,p)=>{const c=cos(u*tau),b=[-.075,-.03,.015,.06].some(k=>abs(p[0]-k-.012*c)<.0065)&&c>-.55;return b?0x2a2220:p[0]>.122?mel(0x8a97a2,0x5a6672,.5+.5*c):mel(mel(0xe6ecee,0x5f7486,clamp(.5+.75*c)),0xd9a25a,.22+.2*bruit9(Math.round(p[0]*90),Math.round(u*16)))},1)
   for(const s of [-1,1]){goutte(M,.142,.012,s*.0165,.0085,.0085,.005,0xfff4d8,9);goutte(M,.143,.012,s*.0208,.0046,.0046,.0028,0x17121a,7)}M.sheet([[-.140,.0,0],[-.195,.052,.002],[-.178,.0,0],[-.195,-.052,-.002]],0x6a7a88,0);M.sheet([[.03,.044,0],[-.045,.066,0],[-.055,.038,0]],0x5f7080,0);M.sheet([[.03,-.044,0],[-.02,-.064,0],[-.025,-.042,0]],0x8a98a4,0)},
  arete:M=>{const o=0xf6f0e0;M.strand([[-.150,0,0],[0,.004,0],[.115,0,0]],()=>.0058,o,0,7);for(let i=0;i<8;i++){const x=-.095+i*.027,l=.034*sin((i+1.6)/10*PI)+.006;for(const s of [-1,1])M.strand([[x,0,0],[x-.008,s*l*.6,.004],[x-.020,s*l,.006]],u=>.0042-.0022*u,o,0,5)}goutte(M,.142,.0,0,.036,.030,.019,0xd8d2c0,12);for(const s of [-1,1])M.strand([[.134,.018,s*.019],[.150,.0,s*.019]],()=>.0032,0x2a2220,0,4),M.strand([[.150,.018,s*.019],[.134,.0,s*.019]],()=>.0032,0x2a2220,0,4);M.sheet([[-.146,0,0],[-.195,.050,.002],[-.176,0,0],[-.195,-.050,-.002]],0xc9ccc4,0)},
  // La brochette du jour : le bâton, puis chaque morceau à part.
  baton:M=>{M.cyl(.02,0,0,.0068,.0068,.50,0xcfa468,0,8,{rz:PI/2});M.lathe(-.228,0,0,[[.0068,0],[0,-.03]],0xcfa468,0,8,{rz:-PI/2})},
  viande:M=>{peau(M,18,12,(u,v)=>{const h=u*tau,w=(v-.5)*PI,k=(x,p)=>Math.sign(x)*pow(abs(x),p),q=1+.05*sin(h*3+v*7);return [.036*k(sin(w),.6),.046*q*k(cos(w),.55)*k(cos(h),.7),.044*q*k(cos(w),.55)*k(sin(h),.7)]},(u,v)=>mel(mel(0x8a4a26,0x5a2a16,bruit9(Math.round(u*14),Math.round(v*9))),0x24140e,bosse9(sin(u*tau*2+v*5),.25)*.7),1)},
  poivron:M=>{peau(M,18,8,(u,v)=>{const h=u*tau,q=.045*(1+.07*cos(h*4)),w=(v-.5)*PI;return [.017*sin(w),q*pow(max(0,cos(w)),.3)*cos(h),q*pow(max(0,cos(w)),.3)*sin(h)]},(u,v)=>mel(0xd8262a,0x9a1418,bruit9(Math.round(u*18),1)*.6),1)},
  oignon:M=>{peau(M,18,8,(u,v)=>{const h=u*tau,w=(v-.5)*PI,q=.042*pow(max(0,cos(w)),.35);return [.016*sin(w),q*cos(h),q*sin(h)]},(u,v)=>mel(0xfbf2dc,0xc890a8,bosse9(v-.5,.16)*.7+(bruit9(Math.round(u*12),2)>.7?.3:0)),1)},
  // Ce qui se boit : le récipient, puis ce qu'il contient, à part, pour qu'il baisse.
  tasse:M=>{tour(M,[[0,-.080],[.056,-.080],[.062,-.072],[.050,-.064],[.078,-.030],[.092,.030],[.096,.066],[.088,.068],[.084,.030],[.066,-.030],[0,-.046]],(v,h)=>v>.3&&v<.52&&cos(h*8)>.3?0x3f7f5a:0xfaf2de,{n:40,m:3});M.strand(Array.from({length:9},(_,i)=>{const h=PI*i/8;return [.086+.046*sin(h),.034-.040*(1-cos(h)),0]}),()=>.0105,0xfaf2de,0,8)},
  fiole:M=>{tour(M,[[0,-.090],[.046,-.090],[.062,-.074],[.064,-.030],[.052,.012],[.024,.040],[.020,.072],[.029,.080],[.029,.090],[.018,.092],[.014,.07]],(v,h)=>v<.52?mel(0x7a2a6a,0xb05a9a,bosse9(angleDiff(h,2.2),.35)*.9):mel(0xb8dcd4,0xffffff,bosse9(angleDiff(h,2.2),.4)),{n:28,m:3});M.sheet([[.030,-.066,-.0585],[-.030,-.066,-.0585],[-.030,-.016,-.0585],[.030,-.016,-.0585]].reverse(),0xf6ead0,0)},
  bouchon:M=>M.lathe(0,0,0,[[0,-.018],[.013,-.018],[.017,.014],[.012,.020],[0,.020]],0xc08a54,0,12),
  bol:M=>{tour(M,[[0,-.066],[.060,-.066],[.058,-.054],[.108,-.020],[.140,.040],[.144,.062],[.134,.064],[.126,.036],[.088,-.022],[0,-.036]],(v,h)=>v>.36&&v<.60?(cos(h*12)>0?0xc8552a:0xf4e6c8):mel(0xb98050,0x9a6238,bruit9(Math.round(h*10),Math.round(v*12))),{n:44,m:3})},
  cuillere:M=>{M.strand([[.015,.004,0],[.07,.012,0],[.15,.010,0],[.205,.004,0]],u=>.0085-.002*sin(u*PI),0xb98a58,3,8);M.ball(-.016,-.002,0,.034,.011,.024,0xc89a66,0,14,{shade:.2})},
  chope:M=>{tour(M,[[0,-.105],[.080,-.105],[.090,-.098],[.082,-.070],[.078,.040],[.084,.082],[.088,.092],[.078,.094],[.072,.060],[.072,-.060],[0,-.080]],(v,h)=>{const y=v*10;return y>1.2&&y<2.6||y>5.2&&y<7.2?0x8a94a4:mel(0xb07a44,0x7a4c26,.25+.55*(cos(h*14)>.86?1:.3*bruit9(Math.round(h*2.2),1)))},{n:56,m:3});M.strand(Array.from({length:11},(_,i)=>{const h=PI*i/10;return [.076+.066*pow(sin(h),.7),.056-.056*(1-cos(h)),0]}),()=>.0135,0x8a94a4,0,8)},
  mousse:M=>{for(let i=0;i<15;i++){const h=i*2.399,q=.072*sqrt(i/15);goutte(M,q*sin(h),.004+.010*bruit9(i,2)+.012*(1-q/.072),q*cos(h),.027,.020+.006*bruit9(i,1),.027,i%3?0xfffaf0:0xf6ecd8,9)}}
 }
 // La fête de l'hiver : le bonhomme à l'écharpe glacée, le cœur au miel, le sucre d'orge tors, la châtaigne fendue et son cornet, la tasse de grès du chaudron.
 Object.assign(F,{
  bonhomme12:M=>{const c=0xa9652f,b=(x,y,a,q,rz=0)=>goutte(M,x,y,0,a,q,.022,c,20,{rz,shade:.18}),gl=(P,t=0xfff8ea,r=.0050)=>M.strand(P.map(([x,y,z=.0190])=>[x,y,z]),()=>r,t,0,6),point=(x,y,r,t,z=.0200)=>goutte(M,x,y,z,r,r,.0062,t,9)
   b(0,.128,.069,.064);b(0,.015,.066,.082);for(const f of [-1,1]){b(f*.088,.045,.056,.030,f*.42);b(f*.044,-.085,.036,.075,f*.16)
    gl([[f*.110,.082],[f*.117,.070],[f*.112,.058],[f*.121,.046],[f*.117,.034]]);gl([[f*.020,-.126],[f*.032,-.117],[f*.045,-.126],[f*.057,-.117],[f*.069,-.126]]) // les parements des manches et des bottes
    point(f*.024,.136,.0080,0x2a1610);point(f*.0225,.1385,.0026,0xffffff,.0255);point(f*.040,.116,.0098,0xe0705c)}
   gl([[-.024,.110],[-.012,.101],[0,.0985],[.012,.101],[.024,.110]]);gl([[-.050,.160,.0150],[-.034,.170,.0165],[-.017,.163,.0185],[0,.172,.0165],[.017,.163,.0185],[.034,.170,.0165],[.050,.160,.0150]],0xfff8ea,.0066)
   for(const [t,d] of [[0xc8262c,0],[0xe2473f,.0085]])gl([[-.050,.078-d,.0150],[-.022,.069-d,.0215],[.006,.067-d,.0225],[.034,.071-d,.0205],[.052,.079-d,.0145]],t,.0078);gl([[.018,.062,.0235],[.023,.040,.0245],[.021,.018,.0240]],0xc8262c,.0088);gl([[.010,.022,.0245],[.021,.019,.0265],[.032,.021,.0245]],0xfff8ea,.0042) // l'écharpe, un pan sur le ventre
   for(const [y,t] of [[.040,0x2f6fb4],[.010,0xfff8ea],[-.020,0x2f6fb4]])point(-.012,y,.0098,t)},
  coeur12:M=>{const e=.0074,X=q=>16*sin(q)**3*e,Y=q=>(13*cos(q)-5*cos(2*q)-2*cos(3*q)-cos(4*q))*e,miel=(x,y)=>mel(0xb56f30,0x8f4f20,.55*bruit9(Math.round(x*90),Math.round(y*90)))
   peau(M,60,22,(u,v)=>{const q=u*tau,k=pow(max(0,sin(v*PI)),.62);return [X(q)*k,Y(q)*k,.0265*Math.sign(cos(v*PI))*pow(abs(cos(v*PI)),.55)]},(u,v,p)=>{const k=pow(sin(v*PI),.62);return v<.5&&k<.70?mel(0xc4322e,0xe2584a,bosse9(k-.45,.30)*.6):miel(p[0],p[1])},1)
   const bord=k=>Array.from({length:41},(_,i)=>{const q=i/40*tau;return [X(q)*k,Y(q)*k,.0205]});M.strand(bord(.735),()=>.0048,0xfff8ea,0,6);for(let i=0;i<30;i++){const q=(i+.5)/30*tau;goutte(M,X(q)*.865,Y(q)*.865,.0170,.0066,.0066,.0062,0xfff8ea,7)} // un cordon de sucre, puis des perles
   for(let i=0;i<3;i++){const h=i*PI/3+PI/2,c=cos(h)*.040,s9=sin(h)*.040;M.strand([[-c,.006-s9,.0265],[0,.006,.0282],[c,.006+s9,.0265]],()=>.0040,0xfff8ea,0,6);for(const f of [-1,1])for(const d of [-1,1]){const a9=h+d*.72;M.strand([[f*c*.58,.006+f*s9*.58,.0272],[f*(c*.58+cos(a9)*.0145),.006+f*(s9*.58+sin(a9)*.0145),.0268]],()=>.0032,0xfff8ea,0,5)}}},
  orge12:M=>{F.fil(M,[[-.170,0,0],[-.100,.001,0],[-.030,0,0],[.040,0,0],[.095,0,0],[.136,.007,0],[.163,.029,0],[.169,.060,0],[.153,.088,0],[.124,.098,0],[.100,.090,0]],()=>.0185,(u,h)=>{const q=sin(u*88+h);return q>.18?mel(0xd42f35,0xf0605a,clamp(cos(h-.8))*.55):q>-.02?0x2f8f6a:mel(0xfff8f0,0xf3dfd8,.5+.5*cos(h+2.4))},88,10)},
  marrons12:M=>{tour(M,[[0,-.0285],[.018,-.0275],[.031,-.0150],[.0355,.0020],[.0300,.0175],[.0160,.0280],[.0045,.0340],[0,.0385]],(v,h)=>v<.20?mel(0xcaa06a,0xb58450,bruit9(Math.round(h*6),Math.round(v*30))):mel(mel(0x6a341c,0x3c190c,.5+.5*cos(h*3+v*5)),0xa8643a,bosse9(angleDiff(h,2.4),.30)*bosse9(v-.52,.20)*.8),{n:26,m:3,onde:h=>.05*cos(h*2)}) // la peau luisante, le talon pâle
   for(const [w,l] of [[0,.019],[PI/2,.013]])goutte(M,0,.0215,-.0160,l,.0062,.0062,0xf6dfa4,9,{ry:w?.5:0,rx:-.62,rz:w});M.strand([[-.017,.0262,-.0140],[0,.0300,-.0150],[.017,.0262,-.0140]],()=>.0021,0x24100a,0,5)},
  cornet12:M=>{tour(M,[[0,-.135],[.010,-.133],[.040,-.050],[.071,.036],[.0745,.044],[.068,.044],[.050,.012],[0,.006]],(v,h)=>v>.60?0xe6d2aa:sin(h*4+v*9)>.72?0xc8322e:mel(0xf4e6c8,0xdcc496,bruit9(Math.round(h*5),Math.round(v*16))*.7),{n:32,m:3});M.sheet([[.022,-.085,-.030],[.052,.020,-.054],[.068,.041,-.030],[.036,-.050,-.016]].reverse(),0xeedcb4,0)
   for(let i=0;i<8;i++){const h=i*2.4,q=i<6?.043:.014,x=q*sin(h),z=q*cos(h),y=.038+(i>5?.018:0)+.006*(i%3);goutte(M,x,y,z,.026,.022,.024,i%3?0x5e2c16:0x7a4022,12,{ry:h,rz:.5*sin(i*1.7),shade:.2});goutte(M,x*1.06,y+.0170,z*1.06,.0105,.0052,.0048,0xf2d898,7,{ry:h*1.3})}},
  tasse12:(M,ton=0x4f7d9c)=>{const sombre=mel(ton,0x1a1410,.34);tour(M,[[0,-.080],[.058,-.080],[.066,-.072],[.062,-.062],[.086,-.028],[.094,.026],[.092,.060],[.095,.067],[.087,.069],[.083,.030],[.066,-.030],[0,-.046]],(v,h)=>{const n=bruit9(Math.round(h*11),Math.round(v*40));return v>.80?0x5a4438:v>.60?0xf3ead6:v>.47?mel(0xf3ead6,ton,n*.35):mel(ton,sombre,.35*n+.4*bosse9(angleDiff(h,2.2),.7))},{n:44,m:3}) // du grès, le bord laissé clair
   for(let i=0;i<6;i++){const h=i*tau/6+.26,r=.0935,pt=(a9,b9)=>[r*sin(h+a9),.002+b9,-r*cos(h+a9)];for(let k=0;k<3;k++){const w=k*PI/3;M.strand([pt(-cos(w)*.17,-sin(w)*.0155),pt(0,0),pt(cos(w)*.17,sin(w)*.0155)],()=>.0022,0xf6fbff,0,4)}} // une ronde de flocons
   M.strand(Array.from({length:9},(_,i)=>{const h=PI*i/8;return [.086+.046*sin(h),.034-.040*(1-cos(h)),0]}),()=>.0110,ton,0,8)},
  // Ce qui flotte sur le chaud d'épices : une tranche d'orange, deux bâtons de cannelle contre le bord d'en face, trois clous de girofle. Zéro est la surface.
  canelle12:M=>{for(const [x,z,l,rz] of [[-.022,-.034,.150,.36],[-.006,-.046,.122,.24]])M.lathe(x,-.034,z,[[0,0],[.0085,0],[.0105,l*.5],[.0092,l],[.0050,l],[.0050,l*.88],[0,l*.88]],z>-.04?0x7a4222:0x9a5a30,0,10,{rz,rx:-.16});M.lathe(.034,-.003,.004,[[0,0],[.0265,0],[.0288,.0035],[.0265,.0070],[0,.0072]],0xf08a2a,0,18);M.lathe(.034,.0035,.004,[[0,0],[.0222,0],[.0222,.0045],[0,.0048]],0xffbf58,0,14);for(let i=0;i<6;i++)M.at(.034,.0084,.004,i*PI/3,()=>M.box(0,0,.011,.0016,.0012,.019,0xfff0c8,0));for(let i=0;i<3;i++){const h=i*2.1+.4;goutte(M,-.030+.020*sin(h),.0015,.034+.014*cos(h),.0050,.0042,.0050,0x3a1a12,7)}}})
 // Ce qui se boit ou se mange à la cuillère : un disque qui se plisse un peu.
 F.liquide=(M,r,c)=>{M.disc(0,0,0,r,c,0,26,1);if(c===0xd8742a)for(let i=0;i<9;i++){const h=i*2.4,q=r*.72*sqrt((i+.5)/9);i%3?M.sheet([[q*sin(h),.003,q*cos(h)],[q*sin(h)+.012,.003,q*cos(h)+.006],[q*sin(h)+.004,.003,q*cos(h)+.014]].reverse(),0x4f8a3a,0,{single:true}):M.box(q*sin(h),.004,q*cos(h),.020,.014,.020,0xf0cc84,0,{ry:h})}}
 const forme=(k,...x)=>{const M=new Mason();F[k](M,...x);return M}
 // ---- Mordre ----------------------------------------------------------------------------------------------
 // Tout point pris dans une des boules recule dans le sens de la bouchée jusqu'à la paroi d'en face : la matière se creuse, la peau reste fermée, et le creux
 // prend la couleur du dedans. S'il ne reste rien derrière, les faces s'en vont.
 const mordre=(m,boules,n,mie,plein=null)=>{
  const g=m.geometry,P=g.attributes.position.array,N=g.attributes.normal.array,K=g.attributes.color.array,c=new T.Color(),k=P.length/3,vide=plein?new Uint8Array(k):null;let pris=0
  for(let i=0;i<k;i++){let x=P[i*3],y=P[i*3+1],z=P[i*3+2],b=null;for(let tour9=0;tour9<2;tour9++)for(const q of boules){const X=x-q[0],Y=y-q[1],Z=z-q[2],d=X*X+Y*Y+Z*Z;if(d>=q[3]*q[3])continue;const s=X*n[0]+Y*n[1]+Z*n[2],a=-s+sqrt(max(0,s*s-d+q[3]*q[3]));x+=n[0]*a;y+=n[1]*a;z+=n[2]*a;b=q}
   if(!b)continue;pris++;P[i*3]=x;P[i*3+1]=y;P[i*3+2]=z;let X=b[0]-x,Y=b[1]-y,Z=b[2]-z;const L=hypot(X,Y,Z)||1;N[i*3]=X/L;N[i*3+1]=Y/L;N[i*3+2]=Z/L;c.setHex(typeof mie==='function'?mie(x,y,z):mie);const e=.86+.22*bruit9(Math.round(x*160),Math.round(y*160),Math.round(z*160));K[i*3]=c.r*e;K[i*3+1]=c.g*e;K[i*3+2]=c.b*e;if(vide&&!plein(x,y,z))vide[i]=1}
  if(vide){const I=g.index.array;for(let i=0;i<I.length;i+=3)if(vide[I[i]]&&vide[I[i+1]]&&vide[I[i+2]])I[i]=I[i+1]=I[i+2];g.index.needsUpdate=true}
  for(const q of ['position','normal','color'])g.attributes[q].needsUpdate=true;return pris
 }
 // Un boudin perd ses anneaux dans la boule ; le bout coupé se referme sur la mie. n : points par anneau.
 const ronger=(m,q,mie,n)=>{const g=m.geometry,P=g.attributes.position.array,K=g.attributes.color.array,L=g.userData.anneaux;if(!L)return 0;const c=new T.Color(mie),w=n+1,C=[];let pris=0
  for(let i=0;i<L;i++){let x=0,y=0,z=0;for(let j=0;j<n;j++){const k=(i*w+j)*3;x+=P[k]/n;y+=P[k+1]/n;z+=P[k+2]/n}C.push([x,y,z,hypot(x-q[0],y-q[1],z-q[2])<q[3]])}
  for(let i=0;i<L;i++)if(C[i][3]){pris++;let v=-1;for(let d=1;d<L&&v<0;d++){if(i-d>=0&&!C[i-d][3])v=i-d;else if(i+d<L&&!C[i+d][3])v=i+d}const o=C[v]||C[i];for(let j=0;j<w;j++){const k=(i*w+j)*3;for(let s=0;s<3;s++)P[k+s]=o[s];K[k]=c.r;K[k+1]=c.g;K[k+2]=c.b}}
  for(let k=L*w*3;k<P.length;k+=3)if(hypot(P[k]-q[0],P[k+1]-q[1],P[k+2]-q[2])<q[3]*1.12){P[k]=q[0];P[k+1]=q[1];P[k+2]=q[2]} // les grains de sel partent avec
  for(const s of ['position','color'])g.attributes[s].needsUpdate=true;return pris}
 // La chair de la sardine s'en va jusqu'à x : les points déjà passés rentrent dans l'arête.
 const ecailler=(m,x)=>{const A=m.geometry.attributes.position,P=A.array,O=m.userData.chair9??=P.slice();for(let i=0;i<P.length;i+=3){const k=O[i]<x+.016*(bruit9(Math.round(O[i+1]*120),Math.round(O[i+2]*90))-.5)?.05:1;P[i+1]=O[i+1]*k;P[i+2]=O[i+2]*k}A.needsUpdate=true}
 return {F,forme,mordre,ronger,ecailler,bosse:bosse9,bruit:bruit9,outils:{peau,pain,tour,part,croute,goutte}}
})()
//@@ herboristerie.js
'use strict'
// L'herboristerie « À la Sauge d'Argent » : chaque chose s'y comprend au premier regard et se regarde de près.
// Tout passe par l'orfèvre (orfevre.js), donc par la matière d'intérieur, qui rend le feu, les lampes et les fenêtres sans jamais brûler.
// Six matières de plus, rangées au-delà de 60 : cuivre martelé, écailles, fiole, image peinte, eau, feuille sèche. Les images : herbier.webp, peint par atelier/herbier.cjs.
// Repère de chaque forme : posée sur y=0, face vers -z. gourmandise.js dit où elles vont et ce qui arrête le pas.
const herbo11={martele:60,ecaille:61,fiole:62,image:63,eau:64,seche:65,losange:66,marbre:67,matiere:null}
{
 const H=herbo11
 // ---- Les matières ------------------------------------------------------------------------------------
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
 // La même matière que la maison, avec l'image de l'herboristerie à la place des tableaux. Un seul programme pour les deux.
 const vide=layered?new T.DataTexture(new Uint8Array([120,100,70,255]),1,1):null;if(vide)vide.needsUpdate=true
 H.reglages={uTableaux:{value:vide},uPretes:{value:new T.Vector3(0,0,0)}}
 // Rien ne passe entre l'œil et le chevalier : ce qui s'y trouve se troue en pointillé, de même que tout ce qui frôle l'objectif.
 H.moi={value:new T.Vector4(0,1.25,0,0)}
 // L'image : demandée en entrant en ville, rendue à la carte graphique quand on en sort.
 H.lire=()=>{if(H.lue||!layered||typeof Image!=='function'||typeof document.createElement!=='function')return;H.lue=true;const i=new Image();i.onerror=()=>{H.lue=false};i.onload=()=>{const t=H.image11=new T.Texture(i);t.colorSpace=T.SRGBColorSpace;t.generateMipmaps=true;t.minFilter=T.LinearMipmapLinearFilter;t.anisotropy=min(4,R.capabilities.getMaxAnisotropy());t.needsUpdate=true;H.reglages.uTableaux.value=t;H.reglages.uPretes.value.x=1};i.src='herbier.webp?v=48'}
 // Rien ne passe flou devant l'œil : ce qui touche l'objectif, ou se met entre lui et toi, se dissout.
 const voit='uniform vec4 uMoiH;float voit9(vec3 p){vec3 D=p-cameraPosition,K=uMoiH.xyz-cameraPosition;float k=dot(D,K)/dot(K,K),v=smoothstep(.50,1.15,length(D));if(uMoiH.w>.5&&k<.93&&k>0.)v=min(v,smoothstep(.62,1.05,length(D-K*k)/(1.32*k))+smoothstep(.86,.93,k));return v;}'
 H.peau=()=>{if(H.matiere)return H.matiere;const m=H.matiere=matiereInterieure({...interieur.u,...H.reglages});if(!layered)return m
  const avant=m.onBeforeCompile;m.customProgramCacheKey=()=>'herbo11';m.onBeforeCompile=S=>{avant(S);S.uniforms.uMoiH=H.moi;S.fragmentShader=S.fragmentShader.replace('#include <common>','#include <common>\n'+voit).replace('#include <clipping_planes_fragment>',`#include <clipping_planes_fragment>
   {float v9=voit9(vSol);if(v9<.995&&v9<fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))*.98+.01)discard;}`)};return m}
 listeners.push((name,e)=>{
  if(name==='draw'){if(!roomNow?.herbo)return;{const {k,n}=soleil9();H.heure.value.set(k,n)}H.moi.value.set(a.x,a.floor+1.25,a.z,pastime||sheet?0:1);if(H.croco)H.croco.rotation.set(.030*sin(t*.83)+.008*sin(t*2.1),0,.014*sin(t*.61+1))}
  else if(name==='town'){if(e.open)later(H.lire,2500);else if(H.image11){H.image11.dispose();H.image11=null;H.lue=false;H.reglages.uTableaux.value=vide;H.reglages.uPretes.value.x=0}}
  else if(name==='room'&&roomNow?.herbo)H.lire()})
 const metier=()=>metier9(),pose=(M,g,o={})=>M.genreDe?M.build(g,{...o,material:H.peau()}):M.build(g,o)
 // ---- L'image de l'herboristerie : ses cases [x, y, largeur, hauteur], lues aussi par le peintre (atelier/herbier.cjs) ----
 const cases11={vitrail:[4,4,580,840],carte:[596,4,720,520],lune:[1324,4,360,360],enseigne:[1692,4,352,150],faience0:[1692,162,352,168],faience1:[1692,334,352,168],faience2:[1692,506,352,168],faience3:[1692,678,352,168],etiquettes:[596,532,720,212],avis:[596,752,720,92],grimoire:[1324,372,360,250],mandragore:[1324,630,360,214],
  sauge:[4,852,262,372],lavande:[272,852,262,372],pavot:[540,852,262,372],camomille:[808,852,262,372],digitale:[1076,852,262,372],tapis:[1352,852,692,460],rinceau:[1352,1320,692,100],dos:[1352,1428,692,104],papillons:[4,1232,1336,300]}
 // Le contour d'une aile droite, racine à l'origine : aile de devant, puis aile de derrière. Une unité vaut 150 points dans l'image.
 const ailes11={machaon:[[[0,0],[.06,.30],[.40,.66],[.84,.86],[.94,.80],[.86,.52],[.74,.24],[.62,.02],[.30,-.04]],[[0,.02],[.34,.02],[.60,-.10],[.66,-.32],[.60,-.52],[.64,-.86],[.54,-.90],[.48,-.60],[.30,-.58],[.10,-.38]]],
  morpho:[[[0,0],[.08,.34],[.46,.74],[.90,.84],[.98,.72],[.90,.42],[.84,.14],[.60,-.04],[.28,-.06]],[[0,.02],[.40,.0],[.74,-.12],[.80,-.36],[.66,-.60],[.42,-.72],[.20,-.58],[.06,-.30]]],
  paon:[[[0,0],[.08,.30],[.42,.62],[.80,.74],[.92,.66],[.82,.50],[.86,.30],[.72,.10],[.54,-.02],[.26,-.05]],[[0,.02],[.34,.01],[.64,-.06],[.76,-.26],[.68,-.46],[.56,-.52],[.48,-.62],[.24,-.52],[.08,-.30]]],
  monarque:[[[0,0],[.08,.32],[.46,.70],[.92,.84],[.98,.74],[.84,.46],[.76,.18],[.58,-.01],[.26,-.05]],[[0,.02],[.36,.0],[.66,-.08],[.74,-.30],[.62,-.52],[.40,-.62],[.18,-.50],[.05,-.26]]],
  vulcain:[[[0,0],[.08,.30],[.40,.60],[.76,.74],[.88,.68],[.80,.50],[.80,.28],[.66,.08],[.50,-.03],[.24,-.05]],[[0,.02],[.34,.01],[.60,-.07],[.70,-.26],[.62,-.46],[.42,-.56],[.20,-.46],[.06,-.26]]],
  citron:[[[0,0],[.10,.32],[.44,.62],[.72,.70],[.90,.76],[.84,.56],[.78,.24],[.62,-.02],[.28,-.05]],[[0,.02],[.36,.0],[.64,-.08],[.72,-.26],[.74,-.44],[.56,-.52],[.36,-.60],[.16,-.46],[.05,-.24]]],
  sphinx:[[[0,0],[.10,.24],[.50,.52],[.94,.70],[1.0,.62],[.82,.34],[.60,.08],[.40,-.06],[.18,-.06]],[[0,.0],[.28,-.03],[.50,-.10],[.60,-.26],[.50,-.42],[.32,-.46],[.14,-.36],[.04,-.18]]],
  lune:[[[0,0],[.10,.30],[.44,.60],[.84,.72],[.92,.64],[.78,.40],[.70,.16],[.52,-.01],[.24,-.05]],[[0,.02],[.32,.01],[.54,-.08],[.60,-.26],[.50,-.44],[.46,-.66],[.54,-.92],[.44,-.98],[.32,-.78],[.24,-.50],[.08,-.28]]]}
 const uv11=(nom,a,b)=>{const [x,y,w,h]=cases11[nom];return [(x+.5+(w-1)*a)/2048,1-(y+.5+(h-1)*(1-b))/1536]}
 // ---- Outils ------------------------------------------------------------------------------------------
 const cuivre=0xdf8a54,laiton=0xf0b445,fer=teintes19.fer,brique=0xa85a42,brique2=0xc07a58,pierre=0xc9b594,vert=0x44695a,chene=0x6f4529,clair=0x9a6f45
 const lin=c=>{tmpColor.setHex(c);return [tmpColor.r,tmpColor.g,tmpColor.b]},encre=(M,a,b,t)=>{M.r=mix(a[0],b[0],t);M.g=mix(a[1],b[1],t);M.b=mix(a[2],b[2],t)}
 // Une peau tendue sur des anneaux : f(u,v) rend un point ; u fait le tour, v va d'un bout à l'autre. centre(v) : le dedans, pour tourner la peau vers le dehors.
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
 // Un mur de brique ou de pierre, chanfreiné : les arêtes arrondies prennent la lumière.
 const bloc=(M,x,y,z,w,h,d,c,l=g9.brique,o={})=>M.box(x,y,z,w,h,d,c,l,{soft:.10,...o})
 // ---- L'alambic ---------------------------------------------------------------------------------------
 // Le fourneau : soubassement de pierre, brique, bouche voûtée à claveaux, porte de fonte ouverte sur les braises, et la réserve de bûches.
 H.fourneau=M=>{
  const W=.68,D=.54,R9=.29,y0=.17,yc=.40,h=.86,n=10,A=i=>{const a=-PI/2+PI*i/n;return [R9*sin(a),yc+R9*cos(a)*.94]}
  bloc(M,0,.045,.02,1.50,.09,1.20,0xa99a86,g9.pierre);for(const s of [-1,1])bloc(M,s*(R9+W)/2,(h+.09)/2,0,W-R9,h-.09,2*D,brique)
  M.color(brique);for(let i=0;i<n;i++){const [x,y]=A(i),[u,v]=A(i+1);facette9(M,[[x,y,-D],[u,v,-D],[u,h,-D],[x,h,-D]],[0,0,-1],[[x,y],[u,v],[u,h],[x,h]],g9.brique);facette9(M,[[x,y,-D],[u,v,-D],[u,v,D*.72],[x,y,D*.72]],[-x,yc-y,0],[[i*.09,0],[i*.09+.09,0],[i*.09+.09,.93],[i*.09,.93]],g9.brique,[.62,.62,.16,.16])}
  for(const s of [-1,1])facette9(M,[[s*R9,.09,-D],[s*R9,yc,-D],[s*R9,yc,D*.72],[s*R9,.09,D*.72]],[-s,0,0],[[0,0],[0,.31],[.93,.31],[.93,0]],g9.brique,[.55,.62,.16,.14]);facette9(M,[[-R9,.09,D*.72],[R9,.09,D*.72],[R9,yc+R9,D*.72],[-R9,yc+R9,D*.72]],[0,0,-1],[[0,0],[.6,0],[.6,.6],[0,.6]],g9.brique,.20)
  bloc(M,0,.12,-.02,2*R9,.10,1.02,0x5a4a44,g9.pierre);for(const s of [-1,1])for(const [y,t] of [[.16,0],[.29,1]])bloc(M,s*(R9+.068-.0*t),y-.005,-D-.020,.158-.012*t,.122,.062,t?0xd8c4a0:0xc9b490,g9.pierre)
  const N9=9,E9=(a,q,z)=>[sin(a)*q,yc+cos(a)*q*.97,z];for(let i=0;i<N9;i++){const a=-PI/2+PI*(i+.03)/N9,b=-PI/2+PI*(i+.97)/N9,k=i===4,R1=R9-.012,R2=R9+(k?.195:.150),z=-D-(k?.066:i%2?.050:.044),h=(a+b)/2;M.color(i%2?0xd8c4a0:0xc9b490);const F=(P,n,q=1)=>facette9(M,P,n,P.map(([x,y,w])=>[x+w,y+i*.3]),g9.pierre,q)
   F([E9(a,R1,z),E9(b,R1,z),E9(b,R2,z),E9(a,R2,z)],[0,0,-1]);F([E9(a,R1,z),E9(b,R1,z),E9(b,R1,.05-D),E9(a,R1,.05-D)],[-sin(h),-cos(h),0],.7);F([E9(a,R2,z),E9(b,R2,z),E9(b,R2,-D),E9(a,R2,-D)],[sin(h),cos(h),0]);for(const [v,s] of [[a,-1],[b,1]])F([E9(v,R1,z),E9(v,R2,z),E9(v,R2,-D),E9(v,R1,-D)],[s*cos(v),-s*sin(v),0],.8)}
  // La tablette de pierre, où la chaudière est assise ; le massif de derrière, et son conduit.
  bloc(M,0,h+.035,-.01,1.46,.07,1.16,pierre,g9.pierre,{soft:.2});bloc(M,0,.68,.84,1.36,1.36,.60,brique);bloc(M,0,1.39,.83,1.46,.07,.66,pierre,g9.pierre,{soft:.2})
  M.lathe(0,h+.07,-.03,[[.45,0],[.455,.035],[.42,.055],[.36,.05],[.34,0]],0x6a5a50,g9.pierre,30)
  // Porte de fonte : charnière à droite, ouverte vers le tonneau pour laisser voir le feu et les bûches ; pentures et bouton de laiton.
  M.at(R9+.05,0,-D-.055,-2.80,()=>{const f=0x37353d,q=[];for(let i=0;i<=8;i++){const a=-PI/2+PI*i/8;q.push([-R9+R9*sin(a),.40+R9*cos(a)*.94])}const P=[[0,.18],...q.reverse(),[-2*R9,.18]];for(const [z,N] of [[-.018,-1],[.018,1]]){M.color(f);facette9(M,P.map(([x,y])=>[x,y,z]),[0,0,N],P,g9.metal)}
   for(let i=0;i<P.length;i++){const [a,b]=P[i],[c,d]=P[(i+1)%P.length];M.color(0x4c4a54);facette9(M,[[a,b,-.018],[c,d,-.018],[c,d,.018],[a,b,.018]],[b-d>0?1:-1,(c-a)*-1||.01,0],[[0,0],[.1,0],[.1,.03],[0,.03]],g9.metal)}
   for(const y of [.28,.50])for(const z of [-.026,.026])M.box(-R9*.92,y,z,2*R9*.86,.036,.012,0x55525e,g9.metal);for(const y of [.28,.50])for(let i=0;i<4;i++)rivet(M,-.08-i*.14,y,-.034,.011,0x7a7682);for(let i=0;i<5;i++)M.box(-R9+(i-2)*.055,.39,-.021,.020,.10,.006,0xff7a24,g9.lueur,{glow:-.35+.03*(i%2)});M.ball(-2*R9+.06,.40,-.045,.024,.024,.020,laiton,g9.metal,9)
   for(const y of [.25,.55])M.cyl(.012,y,0,.016,.016,.07,0x55525e,g9.metal,8)})
  // Bûches en réserve, au sec contre le massif, dans leur berceau de fer.
  M.at(-.93,0,-.20,PI/2,()=>{const r=dice(5);for(const x of [-.24,.24]){tube(M,[[x,.02,-.19],[x,.04,.0],[x,.02,.19]],()=>.013,fer);for(const s of [-1,1])tube(M,[[x,.03,s*.18],[x,.24,s*.21],[x,.44,s*.19],[x,.48,s*.23]],()=>.011,fer,g9.metal,6)}for(const [z,y] of [[-.13,.095],[0,.095],[.13,.095],[-.065,.205],[.065,.205],[-.12,.315],[.01,.318],[.125,.31]]){const R=.056+r(.008),L=.60+r(.08);M.at(r(-.02,.02),y,z,0,()=>{M.lathe(0,0,0,[[R,-L/2],[R*.96,0],[R*1.02,L/2]],i9(r),g9.bois,10);for(const s of [-1,1])M.disc(0,s*(L/2+.001),0,R*.99,0xd2a468,g9.bois,10,s)},{rz:PI/2})}})
 }
 const i9=r=>[0x5a4030,0x6a4c36,0x4e382a][Math.floor(r(3))]
 // La chaudière, son chapiteau, le col de cygne, le serpentin dans son tonneau, le robinet et la fiole.
 H.alambic=M=>{
  const y=.93,B=[[.33,0],[.42,.030],[.478,.105],[.500,.215],[.478,.325],[.405,.430],[.290,.512],[.222,.552],[.204,.590],[.204,.632]],C=[[.204,0],[.238,.018],[.300,.075],[.334,.155],[.326,.240],[.272,.325],[.188,.392],[.128,.436],[.104,.475]]
  const lisse=(P,k)=>courbe29(P.map(p=>[...p,0]),k).map(p=>[p[0],p[1]]),tourne=(P,y0,l,c,n)=>{const Q=lisse(P,2);let L=0;const run=Q.map((p,i)=>i?L+=hypot(p[0]-Q[i-1][0],p[1]-Q[i-1][1]):0),R=max(...P.map(p=>p[0]));M.color(c);peau(M,n,Q.length-1,(u,v)=>{const p=Q[Math.round(v*(Q.length-1))],a=u*tau;return [p[0]*sin(a),y0+p[1],p[0]*cos(a)]},l,{uv:(u,v)=>[u*tau*R,run[Math.round(v*(Q.length-1))]],centre:v=>[0,y0+Q[Math.round(v*(Q.length-1))][1],0],k:(u,v)=>mix(.80,1.04,v)})}
  M.at(0,0,-.03,0,()=>{
   tourne(B,y,H.martele,cuivre,28);tourne(C,y+.660,H.martele,mixColor(cuivre,0xffa060,.18),24)
   anneau(M,0,y+.215,0,.500,.016,mixColor(cuivre,0x8a3a18,.35),28);for(let i=0;i<18;i++){const a=(i+.5)*tau/18;for(const d of [-.040,.040])rivet(M,sin(a)*.500,y+.215+d,cos(a)*.500,.0125,0xe89a52)}
   anneau(M,0,y+.632,0,.212,.020);anneau(M,0,y+.668,0,.216,.016);for(let i=0;i<4;i++){const a=i*PI/2+PI/4;M.at(sin(a)*.236,y+.65,cos(a)*.236,a,()=>{M.box(0,0,0,.030,.085,.030,laiton,g9.metal);M.ball(0,.052,.0,.020,.014,.020,laiton,g9.metal,7)})}anneau(M,0,y+.995,0,.236,.010,laiton,28)
   // Deux anses, un robinet de vidange, et la plaque à la feuille de sauge.
   for(const s of [-1,1]){tube(M,[[s*.470,y+.36,-.07],[s*.560,y+.40,-.07],[s*.590,y+.40,0],[s*.560,y+.40,.07],[s*.470,y+.36,.07]],()=>.017,laiton,g9.metal,8);for(const z of [-.07,.07])M.ball(s*.458,y+.355,z,.030,.030,.024,laiton,g9.metal,8)}
   M.at(0,y+.12,-.475,0,()=>{M.cyl(0,0,-.03,.026,.026,.09,laiton,g9.metal,10,{rx:PI/2});M.ball(0,0,-.085,.034,.034,.034,laiton,g9.metal,10);M.box(0,.050,-.085,.090,.014,.018,laiton,g9.metal);M.cyl(0,.030,-.085,.010,.010,.05,laiton,g9.metal,7);tube(M,[[0,0,-.10],[0,-.02,-.135],[0,-.065,-.140]],()=>.017,laiton)})
   M.at(0,y+.335,-.470,0,()=>{M.lathe(0,0,0,[[.112,0],[.104,.012],[.088,.010],[0,.012]],laiton,g9.metal,16,{rx:-PI/2,sx:1,sz:.70});for(let i=0;i<5;i++)for(const s of [-1,1])feuillette(M,[s*.002,-.044+i*.017,-.014],[s*.80,.60,-.05],[0,.05,-1],.040-.004*i,.0085,0xdfe8e4);M.cyl(0,-.005,-.014,.0035,.0035,.09,0xdfe8e4,g9.metal,5)},{rx:.62})
   // Le col : il monte, se courbe comme un cygne, puis plonge en s'affinant dans le tonneau.
   const col=[[0,y+1.10,0],[.010,y+1.21,0],[.070,y+1.325,-.005],[.190,y+1.385,-.012],[.335,y+1.350,-.022],[.490,y+1.205,-.034],[.625,y+.965,-.046],[.732,y+.670,-.054],[.795,y+.400,-.058],[.815,y+.215,-.060]];M.strand(courbe29(col,4),u=>mix(.112,.033,ease(min(1,u*1.12))),mixColor(cuivre,0xffa060,.10),g9.metal,10)
   for(const [p,r] of [[[0,y+1.112,0],.120]])anneau(M,...p,r,.013);M.at(.490,y+1.205,-.034,0,()=>anneau(M,0,0,0,.067,.012,laiton,18),{rz:-2.20});M.at(.732,y+.670,-.054,0,()=>anneau(M,0,0,0,.044,.011,laiton,16),{rz:-2.80})
  })
  // Le tonneau réfrigérant : douves de chêne, cercles de fer, eau claire et serpentin rond.
  M.at(1.02,0,-.09,0,()=>{
   const P=[[.300,0],[.345,.20],[.362,.44],[.350,.70],[.318,.95]];for(let i=0;i<16;i++)M.lathe(0,0,0,P,[0x9a6a40,0x8a5c36,0xa87648,0x92643c][(i*7)%4],g9.bois,1,{from:tau*(i+.02)/16,arc:tau*.96/16});M.lathe(0,0,0,[[.290,.03],[.350,.44],[.306,.94]],0x3a2416,g9.bois,16);M.lathe(0,0,0,[[.318,.95],[.292,.952],[.290,.80]],0x7a5232,g9.bois,24)
   for(const k of [.10,.30,.66,.85]){const b=.362-.30*(k-.44)**2*1.15,q=k<.44?.006:-.006;M.lathe(0,k,0,[[b-q-.004,-.026],[b-q+.012,-.024],[b+q+.012,.024],[b+q-.004,.026]],fer,g9.metal,16);rivet(M,-.03,k,-b-.013,.010,0x7a7682);rivet(M,.03,k,-b-.013,.010,0x7a7682)}
   M.disc(0,.868,0,.294,0x4fa3a8,H.eau,24);const S=[[-.205,1.150,.0],[-.206,1.105,.012]];for(let i=2;i<=46;i++){const v=i/46,a=-PI/2+v*3.25*tau;S.push([.205*sin(a),1.075-.27*v-.012*Math.exp(-i*.6),.205*cos(a)])}M.strand(S,()=>.0215,cuivre,g9.metal,5)
   for(const s of [-1,1]){M.at(s*.235,.96,.0,0,()=>{M.box(0,.035,0,.030,.13,.050,chene,g9.bois);M.ball(0,.10,0,.024,.024,.030,laiton,g9.metal,7)})}M.box(0,1.035,0,.52,.030,.050,chene,g9.bois)
   // Le robinet de laiton, tourné vers la salle.
   M.at(.12,.60,-.345,-.33,()=>{M.lathe(0,0,0,[[.046,0],[.050,.010],[.034,.018],[.026,.022]],laiton,g9.metal,14,{rx:-PI/2});M.cyl(0,0,-.075,.019,.019,.12,laiton,g9.metal,10,{rx:PI/2});M.ball(0,0,-.115,.031,.033,.031,laiton,g9.metal,10);M.cyl(0,.045,-.115,.012,.012,.06,laiton,g9.metal,8);M.box(0,.082,-.115,.105,.018,.022,laiton,g9.metal,{soft:.3});for(const s of [-1,1])M.ball(s*.052,.082,-.115,.015,.015,.015,laiton,g9.metal,7);tube(M,[[0,0,-.13],[0,-.006,-.185],[0,-.035,-.208],[0,-.070,-.210]],u=>.018-.004*u,laiton,g9.metal,9)})
  })
  // La fiole sur son trépied : elle se remplit goutte à goutte, un entonnoir de verre au col.
  M.at(1.213,0,-.630,0,()=>{M.cyl(0,.150,0,.150,.150,.030,clair,g9.bois,18);for(let i=0;i<3;i++){const a=i*tau/3+.4;tube(M,[[sin(a)*.09,.14,cos(a)*.09],[sin(a)*.125,.07,cos(a)*.125],[sin(a)*.150,.0,cos(a)*.150]],()=>.017,chene,g9.bois,7,2)}M.ornement=7;H.ballon(M,0,.165,0,1,0x4fdc92);M.ornement=0
   M.lathe(0,.462,0,[[.012,-.045],[.014,0],[.052,.045],[.056,.047],[.050,.043]],0xcfe6da,H.fiole,10)})
 }
 // Un ballon de verre au long col. La hauteur va de 0 à 1 dans l'image : la liqueur y lit son niveau.
 H.profil=(M,x,y,z,P,c,l,n=16)=>{const h=P.at(-1)[1]||1,R=max(...P.map(p=>p[0])),Q=courbe29(P.map(p=>[...p,0]),2);M.color(c);peau(M,n,Q.length-1,(u,v)=>{const p=Q[Math.round(v*(Q.length-1))],a=u*tau;return [x+p[0]*sin(a),y+p[1],z+p[0]*cos(a)]},l,{uv:(u,v)=>[u*tau*R,Q[Math.round(v*(Q.length-1))][1]/h],centre:v=>[x,y+Q[Math.round(v*(Q.length-1))][1],z]})}
 {const avant=interieur.regler;interieur.regler=r=>{avant(r);if(r.herbo){teindre9(interieur.u.uSolA,0x7d4230);teindre9(interieur.u.uSolB,0xb07a55)}}}
 // ---- Le crocodile ------------------------------------------------------------------------------------
 // Entier, du mufle au bout de la queue : écailles, crête, ventre clair, pattes pendantes, yeux de verre, et un sourire. Tête vers -x ; le milieu du dos est à l'origine.
 const suit=(L,v)=>{let i=1;while(i<L.length-1&&v>L[i][0])i++;const [a,p]=L[i-1],[b,q]=L[i],t=clamp((v-a)/(b-a));return mix(p,q,t*t*(3-2*t)*.5+t*.5)}
 H.crocodile=M=>{
  const dos=lin(0x55703a),flanc=lin(0x7f9450),ventre=lin(0xe6d8a4),sombre=lin(0x3c5230),A=courbe29([[-.95,.050,-.105],[-.72,.038,-.034],[-.50,.012,0],[-.10,-.010,0],[.30,.004,0],[.54,.020,-.004],[.84,.045,-.040],[1.12,.095,-.150],[1.34,.170,-.320],[1.46,.275,-.510]],4),n=A.length-1
  const bout=j=>A[clamp(j,0,n)],cadre9=v=>{const j=Math.round(v*n),p=bout(j),a=bout(j-1),b=bout(j+1),t=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],L=hypot(...t);t.forEach((q,i)=>t[i]=q/L);let S=[-t[2],0,t[0]];const k=hypot(...S);S=S.map(q=>q/k);return {p,t,S,U:[S[1]*t[2]-S[2]*t[1],S[2]*t[0]-S[0]*t[2],S[0]*t[1]-S[1]*t[0]].map((q,i,V9)=>V9[1]<0?-q:q)}}
  const large=v=>suit([[0,.118],[.07,.160],[.12,.170],[.20,.215],[.36,.262],[.50,.205],[.58,.140],[.70,.088],[.84,.050],[1,.006]],v),haut=v=>suit([[0,.090],[.07,.124],[.12,.126],[.20,.150],[.36,.168],[.50,.145],[.58,.128],[.70,.112],[.84,.075],[1,.008]],v),bas=v=>suit([[0,.080],[.07,.118],[.12,.128],[.20,.170],[.36,.205],[.50,.160],[.58,.115],[.70,.090],[.84,.055],[1,.006]],v)
  const sur=(v,a,q=1)=>{const {p,S,U}=cadre9(v),x=Math.sign(sin(a))*abs(sin(a))**.86*large(v)*q,c=cos(a),y=(c>0?haut(v)*c**.78:-bas(v)*(-c)**.92)*q;return [0,1,2].map(i=>p[i]+S[i]*x+U[i]*y)}
  peau(M,16,n,(u,v)=>sur(v,u*tau),H.ecaille,{uv:(u,v)=>[v*3.0,(u-.5)*.95*(1-.45*v)],centre:v=>cadre9(v).p,teinte:(u,v)=>{const c=cos(u*tau),t=.5+.5*sin(v*41+3*sin(u*12.6))*sin(u*18.8+v*9);M.ornement=c<-.52?1:0;if(c<-.40)encre(M,flanc,ventre,ease((-.40-c)/.24));else if(c>.25)encre(M,flanc,t>.62?sombre:dos,ease((c-.25)/.4));else encre(M,flanc,dos,.35*t)}})
  M.ornement=0
  // La crête : deux rangs de pointes qui se rejoignent sur la queue, et de petites bosses de part et d'autre.
  const pointe=(v,a,h,l,e,c)=>{const p=sur(v,a,.97),q=sur(v,a,1+h/haut(v)),{t}=cadre9(v),{S}=cadre9(v),k=(o,m,w)=>[0,1,2].map(i=>p[i]+t[i]*o*l+S[i]*m*e+(w?q[i]-p[i]:0)),P=[k(-.55,0),k(0,-.5),k(.62,0),k(0,.5)],T9=k(.30,0,1);M.color(c);for(let i=0;i<4;i++){const x=P[i],y=P[(i+1)%4],m=[0,1,2].map(j=>(x[j]+y[j])/2-p[j]);facette9(M,[x,y,T9],m.map((q9,j)=>q9*1.6+(q[j]-p[j])*.6),[[0,0],[.03,0],[.015,.03]],g9.corne)}}
  for(let i=0;i<13;i++){const v=.13+i*.032;for(const s of [-1,1]){pointe(v,s*.34,.046-.0008*i,.074,.052,0x6f8248);pointe(v+.016,s*.80,.026,.056,.040,0x5f7640)}}for(let i=0;i<16;i++){const v=.555+i*.0265;if(i<6)for(const s of [-1,1])pointe(v,s*.26*(1-i/7),.058,.066,.026,0x6f8248);else pointe(v,0,.066-.0034*(i-6),.060,.018,0x6f8248)}
  // Les pattes, molles, avec leurs doigts et leurs griffes.
  for(const s of [-1,1])for(const [P,r0,r1,d] of [[[[-.50,-.03,s*.155],[-.45,-.13,s*.275],[-.40,-.215,s*.315],[-.455,-.315,s*.325],[-.500,-.375,s*.335]],.074,.036,-1],[[[.27,-.02,s*.145],[.205,-.105,s*.275],[.14,-.180,s*.325],[.215,-.285,s*.345],[.255,-.365,s*.350]],.088,.040,-1]]){
   const Q=courbe29(P,2);M.strand(Q,u=>mix(r0,r1,u)*(1+.16*sin(u*9)),0x6c8246,H.ecaille,8);const [x,y,z]=P[4];M.ball(x-.020,y-.026,z,.058,.026,.060,0x6c8246,H.ecaille,8,{rz:.95});for(let i=0;i<5;i++){const f=(i-2)*.36,l=.100-.011*abs(i-2),q=[x-.030-.42*l,y-.045-l*.42,z+f*.150],w=[q[0]-l*.40,q[1]-l*.62,q[2]+f*.075];M.strand([[x-.012,y-.016,z+f*.060],q,w],u=>.0185-.0050*u,0x7f9450,H.ecaille,5);M.lathe(w[0],w[1],w[2],[[.0095,.004],[0,-.040]],0xefe2c0,g9.corne,5,{rz:-.42})}}
  // La tête, tournée vers celui qui entre.
  M.at(-.845,.052,-.070,1.10,()=>{
   const L=z=>suit([[-.735,.030],[-.720,.070],[-.690,.095],[-.62,.108],[-.50,.100],[-.36,.112],[-.24,.142],[-.13,.176],[-.02,.188],[.05,.168],[.10,.105],[.12,.02]],z),T9=z=>suit([[-.735,.030],[-.715,.062],[-.68,.082],[-.62,.080],[-.50,.066],[-.36,.078],[-.24,.112],[-.15,.150],[-.07,.164],[.02,.150],[.09,.090],[.12,.03]],z),ri=z=>suit([[-.735,.020],[-.60,.004],[-.42,-.012],[-.24,-.004],[-.10,.030],[.02,.052],[.12,.05]],z),zz=v=>mix(.12,-.735,v<.86?v*.97:mix(.8342,1,(v-.86)/.14))
   peau(M,16,20,(u,v)=>{const z=zz(v),a=(u-.5)*2*PI,c=cos(a),y=ri(z);return c>-.18?[L(z)*Math.sign(sin(a))*abs(sin(a))**.72,y+T9(z)*max(0,(c+.18)/1.18)**.72,z]:[L(z)*Math.sign(sin(a))*abs(sin(a))**.9*.86,y+.004,z]},H.ecaille,{uv:(u,v)=>[zz(v)*1.05,(u-.5)*.62],centre:v=>[0,ri(zz(v))+.03,zz(v)],teinte:(u,v)=>{const c=cos((u-.5)*tau),z=zz(v);if(c<-.12)encre(M,lin(0xb0525a),lin(0x7a3038),.5);else encre(M,flanc,dos,ease(c*1.2)*(.6+.4*sin(z*40+c*6)))}})
   // La mâchoire, entrouverte : langue rose, dents, menton clair.
   M.at(0,.030,.02,0,()=>{const yb=z=>suit([[-.735,.018],[-.70,.034],[-.55,.044],[-.30,.060],[-.12,.092],[.02,.096],[.08,.05],[.10,.012]],z);peau(M,14,16,(u,v)=>{const z=zz(v)*.975-.02,a=(u-.5)*2*PI,c=cos(a),y=ri(z)-.046,l=L(z)*.90;return c>.12?[l*Math.sign(sin(a))*abs(sin(a))**.8*.92,y,z]:[l*Math.sign(sin(a))*abs(sin(a))**.72,y-yb(z)*max(0,(.12-c)/1.12)**.75,z]},H.ecaille,{uv:(u,v)=>[zz(v)*1.05,(u-.5)*.62],centre:v=>[0,ri(zz(v)*.975-.02)-.075,zz(v)*.975-.02],teinte:u=>{const c=cos((u-.5)*tau);M.ornement=c<-.3?1:0;if(c>.05)encre(M,lin(0xc4646c),lin(0x8a3840),.35);else encre(M,flanc,ventre,ease((.05-c)*1.9))}});M.ornement=0
    M.ball(0,-.026,-.30,.060,.020,.27,0xd4737c,g9.email,12);for(const s of [-1,1])for(let i=0;i<9;i++){const z=-.655+i*.058,l=L(z)*.84,h=.034+.012*(i%3===1);M.lathe(s*l,ri(z)-.050,z,[[.0110,0],[0,h]],0xfaf3de,g9.corne,5,{rz:-s*.10})}
   },{rx:-.235})
   for(const s of [-1,1])for(let i=0;i<11;i++){const z=-.690+i*.054,l=L(z)*.93,h=.036+.016*(i%4===1)+.006*(i%2);M.lathe(s*l,ri(z)+.008,z-.006,[[0,-h],[.0120,0]],0xfdf6e4,g9.corne,5,{rz:s*.12})}
   for(const s of [-1,1])M.lathe(s*.030,ri(-.70)+.004,-.716,[[0,-.046],[.0095,-.02],[.0125,0]],0xfdf6e4,g9.corne,5)
   // Les yeux de verre, sous leurs grosses paupières ; les narines.
   for(const s of [-1,1]){M.ball(s*.094,.172,-.128,.060,.056,.068,0x5d7440,H.ecaille,9);M.ball(s*.108,.186,-.142,.049,.047,.051,0xf4b52e,g9.email,11);M.ball(s*.128,.189,-.172,.010,.031,.018,0x140f12,g9.email,6,{ry:-s*.75});M.ball(s*.121,.206,-.182,.0085,.0085,.006,0xffffff,g9.lueur,4,{glow:-.9});M.ball(s*.098,.222,-.120,.058,.022,.062,0x4c6236,H.ecaille,8,{rz:-s*.22,rx:.12});M.ball(s*.036,ri(-.67)+.082,-.672,.024,.018,.026,0x66803f,H.ecaille,7);M.ball(s*.040,ri(-.67)+.092,-.690,.0085,.0065,.010,0x1e2416,g9.mat,4)}
   for(let i=0;i<3;i++)for(const s of [-1,1])M.ball(s*(.032+.018*i),.192-.006*i,-.005+i*.034,.022,.013,.026,0x4c6236,H.ecaille,5)
  },{rx:-.02})
  // Les deux sangles de cuir où s'accrochent les chaînes.
  for(const v of [.215,.505]){const P=[];for(let i=0;i<=22;i++)P.push(sur(v,i/22*tau,1.035));M.strand(P,()=>.013,0x6a3c22,g9.cuir,4,{flat:2.1});const t=sur(v,0,1.04);M.ball(t[0],t[1]+.012,t[2],.022,.014,.030,laiton,g9.metal,8);anneau(M,t[0],t[1]+.044,t[2],.026,.007,laiton,12,{rx:PI/2})}
  return [.215,.505].map(v=>{const t=sur(v,0,1.04);return [t[0],t[1]+.068,t[2]]}) // où prennent les chaînes
 }
 const chaine=(M,a,b,r=.019,c=0x6f6c78)=>{const D=[0,1,2].map(i=>b[i]-a[i]),L=hypot(...D),n=max(2,Math.round(L/(r*2.6))),y=atan2(D[0],D[2]),p=Math.asin(D[1]/L);for(let i=0;i<n;i++){const t=(i+.5)/n;M.at(a[0]+D[0]*t,a[1]+D[1]*t,a[2]+D[2]*t,y,()=>M.at(0,0,0,0,()=>{const P=[];for(let k=0;k<=6;k++){const h=k*tau/6;P.push([r*.62*sin(h),0,r*1.55*cos(h)])}M.strand(P,()=>r*.27,c,g9.metal,3)},{rz:i%2?PI/2:0}),{rx:-p})}}
 // ---- Petites aides du décor -----------------------------------------------------------------------------
 // Une image posée sur quatre coins : bas gauche, bas droit, haut droit, haut gauche, tels qu'on les regarde. o : le support (voir la matière 63).
 const image=(M,nom,P,N,o=0,[a,b,c,d]=[0,0,1,1],t=0xffffff)=>{const k=1/M.s,q=(u,v)=>uv11(nom,u,v).map(w=>w*k);M.color(t);M.ornement=o;facette9(M,P,N,[q(a,b),q(c,b),q(c,d),q(a,d)],H.image);M.ornement=0}
 const plaque=(M,nom,x,y,z,w,h,o=0,r=undefined,t=undefined)=>image(M,nom,[[x+w/2,y-h/2,z],[x-w/2,y-h/2,z],[x-w/2,y+h/2,z],[x+w/2,y+h/2,z]],[0,0,-1],o,r,t) // face vers -z : la gauche du regard est vers +x
 const etiquette=(M,i,x,y,z,w,h)=>plaque(M,'etiquettes',x,y,z,w,h,0,[(i%4)/4+.004,1-((i>>2)%4+1)/4+.02,(i%4+1)/4-.004,1-((i>>2)%4)/4-.02]),avis=(M,i,x,y,z,w,h)=>plaque(M,'avis',x,y,z,w,h,0,[i/4+.004,.01,(i+1)/4-.004,.99])
 // Le verre clair se taille à part : un seul maillage pour toute la salle, sous le même repère que la pièce qui le porte.
 const vitre=(M,f)=>{const G=M.vitre;if(!G)return;const m=G.m,s=G.s;G.m=M.m;G.s=M.s;craft.pose(G,'verre',0,0,0,0,()=>f(G));G.m=m;G.s=s}
 const galon=(M,x0,x1,y,z,h,c,o,l=g9.metal)=>{if(!M.genreDe)return;const L=(x1-x0)/2,m=(x0+x1)/2;M.color(c);M.ornement=o;M.mesure(L,h/2);facette9(M,[[x1,y-h/2,z],[x0,y-h/2,z],[x0,y+h/2,z],[x1,y+h/2,z]],[0,0,-1],[[-L,-h/2],[L,-h/2],[L,h/2],[-L,h/2]],l);M.demi=0;M.ornement=0}
 const jus=[0x39b878,0xe0622c,0x4a8fd8,0xc23f84,0xecb93a,0x8464d8,0x2fa8a0,0xd83a3a],liege=(M,x,y,z,r,h=.030)=>M.lathe(x,y,z,[[r,0],[r*.86,h],[0,h]],0xb98a58,g9.mat,6)
 // Cinq fioles : ballon, dame-jeanne, flacon carré, burette, pot à bec. n : jusqu'où elle est pleine, de 1 à 6.
 const formes=[[[.045,0],[.082,.012],[.098,.058],[.084,.112],[.036,.150],[.026,.180],[.026,.220],[.034,.226]],[[.060,0],[.090,.014],[.096,.090],[.086,.150],[.040,.190],[.024,.212],[.024,.240],[.033,.246]],[[.056,0],[.062,.010],[.062,.130],[.054,.148],[.024,.166],[.022,.204],[.030,.210]],[[.036,0],[.058,.014],[.050,.080],[.026,.140],[.018,.200],[.018,.262],[.027,.268]],[[.066,0],[.076,.010],[.076,.150],[.062,.172],[.056,.180],[.062,.190]]]
 H.flacon=(M,x,y,z,k,s,c,n=4)=>{const P=formes[k%5].map(p=>p.map(q=>q*s)),h=P.at(-1)[1],r=P.at(-1)[0];M.ornement=n;const Q=courbe29(P.map(p=>[...p,0]),1);M.color(c);const m=k%5===2?4:8;peau(M,m,Q.length-1,(u,v)=>{const p=Q[Math.round(v*(Q.length-1))],a=(u+(m===4?.125:0))*tau,e=m===4?1.25:1;return [x+p[0]*e*sin(a),y+p[1],z+p[0]*e*cos(a)]},H.fiole,{uv:(u,v)=>[u*.4,Q[Math.round(v*(Q.length-1))][1]/h],centre:v=>[x,y+Q[Math.round(v*(Q.length-1))][1],z]});M.ornement=0;liege(M,x,y+h-.008,z,r*.82,.034*s)}
 // Un pot de pharmacie en faïence peinte, son couvercle et son bouton.
 H.pot=(M,x,y,z,k,s,tour=0)=>{const P=[[.060,0],[.074,.018],[.064,.090],[.067,.175],[.075,.226],[.061,.262]];M.at(x,y,z,tour,()=>{const q=1/M.s;M.color(0xffffff);M.ornement=1;peau(M,9,P.length-1,(u,v)=>{const p=P[Math.round(v*(P.length-1))],a=(u-.5)*tau;return [p[0]*sin(a),p[1],-p[0]*cos(a)]},H.image,{uv:(u,v)=>{const p=P[Math.round(v*(P.length-1))];return uv11('faience'+k%4,1-u,clamp(p[1]/.262)).map(w9=>w9*q)},centre:v=>[0,P[Math.round(v*(P.length-1))][1],0]});M.ornement=0
   M.lathe(0,.262,0,[[.067,0],[.066,.012],[.014,.036],[.019,.056],[0,.070]],0xf8f2e4,g9.email,7)},{s})}
 // ---- Les bouquets à sécher -------------------------------------------------------------------------------
 // Pendus la tête en bas, noués d'une ficelle : lavande, sauge, camomille, pavot, tresse d'ail, eucalyptus, millepertuis, roses, piments, menthe. On les reconnaît de loin à leur silhouette et à leur couleur.
 const feuillette=(M,p,d,n,l,w,c)=>{M.color(c);const t=[d[1]*n[2]-d[2]*n[1],d[2]*n[0]-d[0]*n[2],d[0]*n[1]-d[1]*n[0]],q=(a,b,e)=>[0,1,2].map(i=>p[i]+d[i]*l*a+t[i]*w*b+n[i]*w*e),A=p,B=q(.42,1,-.35),C9=q(1,0,-.15),D=q(.42,-1,-.35);for(const f of [1,-1]){const N=n.map(v=>v*f),m=M.n;[[A,0,0],[B,.42,1],[C9,1,0],[D,.42,-1]].forEach(([P,u,v],i)=>M.vert(P[0],P[1],P[2],N[0]+t[0]*v*.45*f,N[1]+t[1]*v*.45*f,N[2]+t[2]*v*.45*f,u*l,v,H.seche,0,0,i?1:.72));M.tri(m,m+1,m+2);M.tri(m,m+2,m+3)}}
 // Un épi de lavande, d'une seule pièce : quatre faces, trois renflements.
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
 // Une perche et ses bouquets, tenue par deux crochets de fer.
 H.perche=(M,x0,x1,y,z,L,g=1)=>{M.cyl((x0+x1)/2,y,z,.021,.021,x1-x0,0x7a5434,g9.bois,8,{rz:PI/2});for(const x of [x0+.12,x1-.12])tube(M,[[x,y+.02,-.02],[x,y+.03,z*.6],[x,y-.012,z-.032],[x,y+.030,z-.030]],()=>.010,fer,g9.metal,6,2);L.forEach((k,i)=>{if(k)H.bouquet(M,mix(x0+.24,x1-.24,L.length<2?.5:i/(L.length-1)),y-.012,z,k,1,i*1.7,g+i)})}
 // ---- Les cadres ------------------------------------------------------------------------------------------
 H.cadre=(M,x,y,nom,w,h,style='fin',o=0,penche=.03)=>M.at(x,y,-.012,0,()=>{plaque(M,nom,0,0,-.014,w,h,o);moulure9(M,w/2,h/2,style);M.box(0,0,-.006,w+.03,h+.03,.008,0x5a4030,g9.bois,{skip:'f'})},{rx:-penche})
 // Un papillon épinglé, ailes à demi levées : l'image donne le dessin, le contour est taillé.
 const noms11=['machaon','morpho','paon','monarque','vulcain','citron','sphinx','lune']
 H.papillon=(M,x,y,z,nom,s)=>{const i=noms11.indexOf(nom),[X,Y]=cases11.papillons,k=1/M.s;M.color(0xffffff);M.ornement=4;for(const q of [-1,1])ailes11[nom].forEach((A,j)=>{const L=courbe29([...A,A[0]].map(p=>[...p,0]),2).slice(0,-1),leve=j?.26:.36,P=L.map(([a,b])=>[x-q*a*s*cos(leve),y+b*s,z-.010-a*s*sin(leve)-(j?0:.004)]),U=L.map(([a,b])=>[(X+i*166+8+150*a)/2048*k,(1-(Y+142-150*b)/1536)*k]);const c=P.reduce((o,p)=>o.map((v,m)=>v+p[m]/P.length),[0,0,0]),u=U.reduce((o,p)=>o.map((v,m)=>v+p[m]/U.length),[0,0]),n=P.length;{const N=[q*sin(leve),0,-cos(leve)],m=M.n;M.vert(...c,...N,...u,H.image);for(let w=0;w<n;w++)M.vert(...P[w],...N,...U[w],H.image);for(let w=0;w<n;w++)M.tri(m,m+1+w,m+1+(w+1)%n)}});M.ornement=0
  const c=nom==='lune'?0xf2ead6:nom==='citron'?0xc9c08a:0x2a1e1a;M.ball(x,y+.02*s,z-.026,.050*s,.150*s,.045*s,c,g9.velours,5);M.ball(x,y-.26*s,z-.024,.044*s,.230*s,.040*s,mixColor(c,0xffffff,.08),g9.velours,5);M.ball(x,y+.20*s,z-.030,.042*s,.045*s,.040*s,c,g9.velours,5);for(const q of [-1,1])M.strand([[x+q*.02*s,y+.23*s,z-.034],[x+q*.13*s,y+.46*s,z-.046],[x+q*.20*s,y+.66*s,z-.050]],()=>.0055*s,0x2a1e1a,g9.corne,3);M.cyl(x,y+.03*s,z-.052,.0022,.0022,.045,0xc8ccd4,g9.metal,4,{rx:PI/2});M.ball(x,y+.03*s,z-.076,.0055,.0055,.0055,0xe8483f,g9.email,6)}
 // Un scarabée : élytres laquées, six pattes, antennes. k : sa couleur et ses cornes.
 H.scarabee=(M,x,y,z,k,s)=>{const c=[0x1f9a6a,0x2a5fc0,0xb8452a,0x3a2a4a,0xc99a2a,0x1a8a92][k%6],n=0x1c1820;for(const q of [-1,1])for(const [v,l] of [[.34,.62],[-.02,.66],[-.40,.74]])M.strand([[x+q*.20*s,y+v*s,z-.012],[x+q*.46*s,y+(v+.10*Math.sign(v+.1))*s,z-.030],[x+q*l*s,y+(v*1.55-.04)*s,z-.006]],()=>.026*s,n,g9.email,3);for(const q of [-1,1])M.ball(x+q*.135*s,y-.20*s,z-.030,.205*s,.50*s,.17*s,c,g9.metal,8,{rz:q*.05});M.ball(x,y+.34*s,z-.032,.27*s,.20*s,.15*s,mixColor(c,0,.22),g9.metal,7);M.ball(x,y+.56*s,z-.028,.16*s,.13*s,.11*s,n,g9.email,5);M.box(x,y-.20*s,z-.030-.165*s,.012*s,.80*s,.012*s,mixColor(c,0,.6),g9.metal)
  if(k%3===0)M.strand([[x,y+.62*s,z-.030],[x,y+.86*s,z-.050],[x,y+1.02*s,z-.080]],u=>.055*s*(1-.7*u),n,g9.email,4);else for(const q of [-1,1])M.strand([[x+q*.06*s,y+.64*s,z-.03],[x+q*(k%3===1?.22:.16)*s,y+.84*s,z-.045],[x+q*(k%3===1?.10:.30)*s,y+1.02*s,z-.05]],u=>(k%3===1?.045:.018)*s*(1-.5*u),n,g9.email,3);M.cyl(x,y+.05*s,z-.060,.002,.002,.05,0xc8ccd4,g9.metal,4,{rx:PI/2});M.ball(x,y+.05*s,z-.086,.005,.005,.005,0xf4c95e,g9.metal,6)}
 // La boîte vitrée : fond de liège clair, étiquettes, moulure de chêne, verre devant.
 H.boite=(M,x,y,w,h,f)=>M.at(x,y,-.012,0,()=>{M.box(0,0,-.010,w,h,.012,0xf2e8d0,g9.mat,{skip:'b'});M.at(0,0,-.052,0,()=>moulure9(M,w/2,h/2,'fin'));for(const s of [-1,1]){M.box(s*(w/2+.006),0,-.034,.014,h+.02,.05,0x5a3a26,g9.bois);M.box(0,s*(h/2+.006),-.034,w+.02,.014,.05,0x5a3a26,g9.bois)}M.at(0,0,-.016,0,()=>f(M));vitre(M,G=>{G.color(0xffffff);facette9(G,[[w/2,-h/2,-.066],[-w/2,-h/2,-.066],[-w/2,h/2,-.066],[w/2,h/2,-.066]],[0,0,-1],[[0,0],[1,0],[1,1],[0,1]],g9.email)})})
 // ---- Le grand meuble : tiroirs étiquetés, pots de faïence et fioles jusqu'à la corniche ----
 H.meuble=(M,r9)=>{const x0=-2.42,x1=4.30,W=x1-x0,m=(x0+x1)/2,v1=0x5f8a72,v2=0x54795f,dos=0x2e4a3e,r=dice(77);bloc(M,m,.06,-.32,W+.04,.12,.60,0x2f4a40,g9.bois);M.box(m,.79,-.30,W,1.34,.56,vert,g9.planche);bloc(M,m,1.49,-.335,W+.14,.065,.70,0x9a6a40,g9.bois,{soft:.2});galon(M,x0-.05,x1+.05,1.488,-.688,.040,0x8a5a34,orn9.oves,g9.bois)
  const n=11,p=W/n;for(let j=0;j<4;j++)for(let i=0;i<n;i++){const x=x0+(i+.5)*p,y=.275+j*.325;M.box(x,y,-.585,p-.055,.275,.034,(i+j)%2?v1:v2,g9.bois,{soft:.16,skip:'b'});M.box(x,y,-.606,p-.15,.175,.012,mixColor((i+j)%2?v1:v2,0xffffff,.07),g9.bois,{soft:.12,skip:'b'});etiquette(M,(i*5+j*7)%16,x,y+.045,-.6135,.30,.082);M.ball(x,y-.045,-.622,.019,.019,.015,laiton,g9.metal,5)}
  for(let i=0;i<=4;i++){const x=x0+.035+(W-.07)*i/4;M.box(x,2.46,-.215,.07,1.90,.36,vert,g9.bois);M.lathe(x,1.525,-.40,[[.034,0],[.020,.05],[.026,.42],[.020,1.78],[.034,1.84]],0x7fa088,g9.bois,6)}
  M.box(m,2.46,-.168,W,1.90,.03,dos,g9.planche,{skip:'b'});const Y=[1.522,2.02,2.47,2.92];for(const y of Y.slice(1)){M.box(m,y-.018,-.215,W-.06,.036,.36,0x9a6a40,g9.bois);galon(M,x0+.07,x1-.07,y-.018,-.399,.030,0xd9a441,orn9.perles)}
  bloc(M,m,3.38,-.245,W+.06,.08,.44,vert,g9.bois);bloc(M,m,3.46,-.275,W+.22,.085,.54,0x4f7a66,g9.bois,{soft:.3});galon(M,x0-.03,x1+.03,3.375,-.470,.055,0xe0b048,orn9.feuilles)
  // Quatre rangs : faïences et fioles, avec quelques trouvailles entre elles.
  Y.forEach((y,k)=>{for(let c=0;c<4;c++){const a=x0+.07+(W-.07)*c/4+.02,b=x0+.07+(W-.07)*(c+1)/4-.11,h=k?.40:.44;let x=a+.085,i=0;const cle=c+k*4,curio={2:'sablier',5:'crane',7:'corail',8:'livres',11:'cristal',13:'hibou',15:'coquille',0:'gros'}[cle];while(x<b){if(curio&&i===2){H.trouvaille(M,curio,x+.09,y,-.285);x+=.36;i++;continue}const s=1.16+r(.22);if((i*7+k*3+c)%5<3)H.pot(M,x,y,-.276+r(-.014,.014),(i+c+k*2)%4,s*1.10,r(-.35,.35));else H.flacon(M,x,y,-.276+r(-.014,.014),floor(r(5)),s*1.24,jus[floor(r(8))],2+floor(r(4)));x+=.190*s+r(.012,.034);i++}}})
  // L'enseigne au milieu de la corniche, et deux rameaux d'argent.
  M.at(m-.05,3.80,-.36,0,()=>{plaque(M,'enseigne',0,0,-.026,1.22,.52,2);moulure9(M,.61,.26,'chene');M.box(0,0,.0,1.25,.55,.04,0x3a2a1e,g9.bois,{skip:'f'})},{rx:-.10})
  // L'échelle roulante et sa tringle de laiton.
  M.cyl(m,3.22,-.475,.016,.016,W-.1,laiton,g9.metal,8,{rz:PI/2});for(let i=0;i<=4;i++){const x=x0+.1+(W-.2)*i/4;M.box(x,3.22,-.43,.035,.05,.09,laiton,g9.metal);M.ball(x,3.22,-.475,.026,.026,.026,laiton,g9.metal,8)}
  M.at(-1.36,0,0,0,()=>{const A=[0,.05,-1.16],B=[0,3.36,-.54],l=hypot(B[1]-A[1],B[2]-A[2]),t=Math.atan2(B[2]-A[2],B[1]-A[1]);for(const s of [-1,1]){M.at(s*.235,(A[1]+B[1])/2,(A[2]+B[2])/2,0,()=>M.box(0,0,0,.040,l,.070,0x8a5a34,g9.bois),{rx:t});M.at(s*.235,.055,-1.165,0,()=>{M.cyl(0,0,0,.055,.055,.026,laiton,g9.metal,14,{rz:PI/2});M.box(0,.05,.01,.052,.10,.050,fer,g9.metal)});tube(M,[[s*.235,3.30,-.555],[s*.235,3.36,-.50],[s*.235,3.30,-.462],[s*.235,3.22,-.470]],()=>.013,laiton)}for(let i=0;i<10;i++){const u=.075+i*.095;M.box(0,mix(A[1],B[1],u),mix(A[2],B[2],u)-.004,.46,.026,.085,0xa9764a,g9.bois)}})}
 // Les trouvailles posées entre les pots.
 H.trouvaille=(M,k,x,y,z)=>M.at(x,y,z,0,()=>{
  if(k==='sablier'){for(const h of [0,.235])M.cyl(0,h+.010,0,.066,.066,.020,0x6a3a22,g9.bois,12);for(let i=0;i<3;i++){const a=i*tau/3+.5;M.cyl(.052*sin(a),.125,.052*cos(a),.0065,.0065,.215,laiton,g9.metal,6)}M.lathe(0,.020,0,[[.014,0],[.046,.010],[.044,.052],[.010,.082]],0xe8c98a,g9.mat,10);M.lathe(0,.122,0,[[.007,0],[.028,.026],[.036,.050],[0,.046]],0xe8c98a,g9.mat,10);vitre(M,G=>G.lathe(0,.020,0,[[.050,0],[.054,.05],[.012,.105],[.054,.165],[.050,.215]],0xffffff,g9.email,12))}
  else if(k==='crane'){const o=0xeadfc4;M.ball(0,.098,.012,.070,.072,.082,o,g9.corne,9);M.ball(0,.050,-.040,.046,.040,.044,o,g9.corne,7);for(const s of [-1,1]){M.ball(s*.027,.088,-.056,.0185,.020,.018,0x1c120e,g9.mat,6);M.ball(s*.048,.062,-.034,.020,.013,.024,o,g9.corne,5)}M.ball(0,.064,-.082,.008,.013,.008,0x1c120e,g9.mat,6);for(let i=0;i<7;i++)M.box((i-3)*.0105,.024,-.070+abs(i-3)*.004,.0088,.016,.008,0xf6f0e0,g9.corne);}
  else if(k==='corail'){for(let i=0;i<7;i++){const a=i*2.4;M.strand(courbe29([[0,0,0],[.030*sin(a),.07+.012*(i%3),.030*cos(a)],[.065*sin(a+.4),.13+.02*(i%3),.055*cos(a+.4)],[.085*sin(a+.2),.20+.018*(i%4),.070*cos(a+.2)]],1),u=>.0135*(1-.45*u),0xe0563f,g9.corne,4)}M.cyl(0,.010,0,.060,.070,.022,0x2a2024,g9.bois,12)}
  else if(k==='cristal'){for(const [a,q,h,t] of [[0,0,.21,0],[1.1,.040,.14,.35],[2.6,.042,.16,.30],[3.9,.040,.12,.42],[5.2,.044,.15,.36]])M.at(q*sin(a),0,q*cos(a),0,()=>M.lathe(0,0,0,[[.024,0],[.028,h*.72],[0,h]],0x9a6ae0,H.fiole,6),{rx:cos(a)*t,rz:-sin(a)*t});M.ball(0,.0,0,.085,.030,.075,0x6a6270,g9.pierre,10)}
  else if(k==='hibou'){const b=0x7a5434;M.cyl(0,.012,0,.050,.056,.024,0x3a2618,g9.bois,12);M.ball(0,.100,0,.054,.080,.050,b,g9.bois,8);M.ball(0,.185,-.006,.050,.046,.046,b,g9.bois,8);for(const s of [-1,1]){M.ball(s*.021,.190,-.040,.020,.021,.012,0xe8d6ae,g9.bois,7);M.ball(s*.021,.190,-.050,.0105,.0105,.006,0x1c120e,g9.email,5);M.lathe(s*.032,.214,-.006,[[.014,0],[0,.032]],b,g9.bois,5);M.ball(s*.048,.095,.0,.016,.058,.034,0x5a3a22,g9.bois,5)}M.lathe(0,.176,-.052,[[.007,.008],[0,-.012]],0xe0a03c,g9.corne,5)}
  else if(k==='coquille'){const L=[];for(let i=0;i<=18;i++){const v=i/18,a=v*2.3*tau,q=.066*Math.pow(1-v,1.3)+.004;L.push([q*sin(a),.062+.075*v,q*cos(a)])}M.strand(L,u=>.036*(1-u)+.003,0xf0c8a4,g9.email,6);M.cyl(0,.008,0,.060,.066,.018,0x3a2618,g9.bois,12)}
  else if(k==='livres'){for(let i=0;i<4;i++)M.at(.008*(i%2?1:-1),.022+i*.043,0,.22*i-.3,()=>{M.box(0,0,0,.215-.014*i,.040,.165,[0x7a2420,0x1f3f6c,0x2f5a40,0x8a5a24][i],g9.cuir,{soft:.2});M.box(.004,0,-.004,.205-.014*i,.030,.163,0xf0e4c4,g9.mat,{skip:'b'})});M.ball(0,.205,0,.030,.030,.030,0x2f6f94,g9.email,10);M.lathe(0,.176,0,[[.022,0],[.010,.006]],laiton,g9.metal,8)}
  else{H.pot(M,.02,0,0,1,1.62,.1)}})
 // ---- Le comptoir de marbre -------------------------------------------------------------------------------
 H.comptoir=M=>{const W=3.96,D=.70,v1=0x5f8a72;bloc(M,0,.055,.02,W-.06,.11,D-.06,0x2f4a40,g9.bois);M.box(0,.56,.02,W-.10,.92,D-.08,vert,g9.planche);for(let i=0;i<5;i++){const x=-W/2+.08+i*(W-.16)/4;bloc(M,x,.54,-D/2+.035,.13,.90,.075,0x4f7a66,g9.bois);M.ball(x,.985,-D/2+.005,.040,.030,.026,laiton,g9.metal,8);bloc(M,x,.125,-D/2+.030,.16,.09,.095,0x3a5a4c,g9.bois)}
  for(let i=0;i<4;i++){const x=-W/2+.08+(i+.5)*(W-.16)/4,w=(W-.16)/4-.19;M.box(x,.49,-D/2+.055,w,.62,.03,v1,g9.bois,{soft:.12,skip:'b'});M.box(x,.49,-D/2+.036,w-.12,.50,.018,0x4a705c,g9.bois,{soft:.10,skip:'b'});M.at(x,.49,-D/2+.030,0,()=>moulure9(M,(w-.17)/2,.215,'fin'));plaque(M,'rinceau',x,.905,-D/2+.030,w,.125,2,[i%2*.333,.02,i%2*.333+.333,.98]);
   for(const s of [-1,1])for(let j=0;j<4;j++)feuillette(M,[x+s*.004,.36+j*.055,-D/2+.020],[s*.72,.69,-.05],[0,.05,-1],.105-.012*j,.024-.002*j,j%2?0xc3d8cc:0xdcebe2);M.strand([[x,.30,-D/2+.022],[x,.46,-D/2+.018],[x,.64,-D/2+.020]],()=>.006,0x9fb8a8,H.seche,5);for(let j=0;j<4;j++)M.ball(x+(j%2?.010:-.010),.590+j*.020,-D/2+.014,.013,.013,.010,0x8464cc,g9.velours,6)}
  bloc(M,0,1.045,-.035,W+.10,.07,D+.16,0xeee8dc,H.marbre,{soft:.24});bloc(M,0,1.002,-.02,W+.02,.025,D+.06,0x8a5a34,g9.bois)}
 // Le mortier de bronze et son pilon ; la balance ; le grimoire sur son lutrin ; les bocaux de douceurs ; la sonnette ; le chandelier.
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
 // La rainette dans son bocal, sur sa petite échelle : quand elle monte, il fera beau.
 H.rainette=(M,x,y,z,s=1)=>M.at(x,y,z,-.35,()=>{const v=0x58b43e,b=0xe8f0b4;M.disc(0,.050,0,.104,0x4fa3a8,H.eau,18);for(let i=0;i<6;i++)M.ball(.070*sin(i*2.4)*sqrt((i+1)/6),.012,.070*cos(i*2.4)*sqrt((i+1)/6),.030,.018,.027,[0x8a8478,0xa89c88,0x6f6a62][i%3],g9.pierre,5);for(const q of [-1,1])M.box(q*.030+.030,.120,.030,.007,.24,.009,0xb98350,g9.bois,{rx:.16});for(let i=0;i<5;i++)M.box(.030,.050+i*.044,.040-i*.0071,.062,.006,.008,0xc99c68,g9.bois);
   M.at(.030,.176,-.004,0,()=>{M.ball(0,0,0,.034,.030,.042,v,g9.email,9,{rx:-.35});M.ball(0,-.010,-.012,.029,.022,.030,b,g9.email,7);M.ball(0,.026,-.030,.030,.021,.026,v,g9.email,9);for(const q of [-1,1]){M.ball(q*.020,.045,-.030,.0130,.0135,.0130,v,g9.email,7);M.ball(q*.0225,.046,-.0385,.0092,.0092,.0068,0xf2c22e,g9.email,6);M.ball(q*.0235,.046,-.0442,.0050,.0030,.0025,0x100c0e,g9.email,4);M.strand(courbe29([[q*.026,-.006,-.016],[q*.050,-.020,-.026],[q*.044,-.040,-.036]],1),u=>.0085-.004*u,v,g9.email,4);M.strand(courbe29([[q*.026,-.010,.022],[q*.060,.006,.012],[q*.052,-.026,.004],[q*.060,-.042,-.012]],1),u=>.0115-.006*u,v,g9.email,4);for(const [u,w] of [[.044,-.044],[.060,-.020]])M.ball(q*u,-.045,w,.0125,.0034,.0060,mixColor(v,0xffffff,.2),g9.email,5)}M.strand(courbe29([[-.021,.018,-.050],[0,.013,-.0575],[.021,.018,-.050]],2),()=>.0016,0x2f6a24,g9.mat,3)});
   vitre(M,G=>G.lathe(0,0,0,[[.106,0],[.114,.012],[.116,.200],[.100,.240],[.086,.252],[.092,.262]],0xffffff,g9.email,20));M.lathe(0,.258,0,[[.094,0],[.096,.006],[.080,.012],[0,.014]],0xe8dcc0,g9.etoffe,14);ring3(M,0,.250,0,.0925,.004,0xb8302a,g9.etoffe,12);M.at(.0,.052,-.150,0,()=>{avis(M,1,0,0,-.006,.150,.088);M.box(0,0,0,.156,.094,.008,0xe8d6ae,g9.mat,{skip:'f'})},{rx:.34})},{s})
 // La mandragore endormie dans son pot, sous une cloche.
 H.mandragore=(M,x,y,z,s=1)=>M.at(x,y,z,.1,()=>{const c=0xcfa670;M.lathe(0,0,0,[[.135,0],[.140,.010],[.140,.022],[.128,.030],[0,.030]],0x5a3a26,g9.bois,22);M.lathe(0,.030,0,[[.060,0],[.078,.070],[.084,.076],[.084,.090],[.072,.090],[.070,.080],[0,.080]],0xb9603c,g9.mat,14);M.ball(0,.112,0,.056,.026,.056,0x3a2820,g9.velours,10);M.ball(0,.150,-.006,.040,.046,.036,c,g9.bois,12);M.ball(0,.196,-.008,.036,.032,.033,c,g9.bois,12);for(const q of [-1,1]){M.strand(courbe29([[q*.034,.150,-.016],[q*.050,.128,-.036],[q*.016,.128,-.046]],2),u=>.0105-.004*u,c,g9.bois,6);M.strand(courbe29([[q*.024,.199,-.037],[q*.015,.195,-.0405],[q*.006,.199,-.041]],2),()=>.0017,0x4a2a16,g9.mat,3);M.ball(q*.022,.187,-.037,.0065,.0045,.003,0xe08a6a,g9.velours,5)}M.strand(courbe29([[-.007,.184,-.0405],[0,.180,-.0415],[.007,.184,-.0405]],2),()=>.0015,0x4a2a16,g9.mat,3);for(let i=0;i<9;i++){const a=i*2.4;feuillette(M,[.010*sin(a),.222,.010*cos(a)-.006],[sin(a)*.72,.62,cos(a)*.72],[-sin(a)*.5,.8,-cos(a)*.5],.105-.006*(i%3),.024,[0x6fa34c,0x5a8f3e,0x86b862][i%3])}M.ball(.012,.232,.004,.012,.012,.012,0x9a7ae0,g9.velours,6)
   vitre(M,G=>G.lathe(0,.030,0,[[.122,0],[.122,.170],[.108,.232],[.070,.276],[.020,.292],[.012,.300],[.020,.312],[0,.324]],0xffffff,g9.email,22))},{s})
 // ---- L'établi de préparation -------------------------------------------------------------------------------
 H.etabli=M=>{const L=1.96,D=.70,b=0x8a5a34;for(const x of [-L/2+.09,L/2-.09])for(const z of [-D/2+.08,D/2-.08]){bloc(M,x,.42,z,.10,.84,.10,b,g9.bois);bloc(M,x,.04,z,.13,.08,.13,0x6a4326,g9.bois)}M.box(0,.22,0,L-.12,.035,D-.10,0x7a4f2e,g9.planche);M.box(0,.76,-D/2+.075,L-.22,.12,.035,0x7a4f2e,g9.bois);for(const x of [-.55,.05,.62]){M.box(x,.76,-D/2+.050,.44,.095,.022,0x9a6a40,g9.bois,{soft:.12});M.ball(x,.76,-D/2+.030,.015,.015,.013,laiton,g9.metal,7)}bloc(M,0,.875,0,L,.075,D,0xa9764a,g9.bois,{soft:.18})
  const y=.913;H.mortier(M,.60,y,-.02,1.30,0xb9b0a2,.42);
  M.at(-.02,y,-.10,.10,()=>{M.box(0,.014,0,.52,.028,.34,0xc99c68,g9.bois,{soft:.2});const r=dice(4);for(let i=0;i<22;i++){const x=r(-.16,.10),z=r(-.10,.10);feuillette(M,[x,.034+r(.012),z],[sin(i),.05,cos(i)],[0,1,0],.034,.010,[0x5f9a4a,0x7fb862,0x4f8640][i%3])}M.strand(courbe29([[-.135,.150,.02],[-.120,.050,.02],[.02,.032,.02],[.160,.050,.02],[.175,.150,.02]],2),()=>.0055,0xd8dfe8,g9.metal,4,{flat:3.2});for(const q of [-.135,.175])M.lathe(q,.140,.02,[[.012,0],[.018,.020],[.015,.050],[.019,.066],[0,.074]],0x6a3a22,g9.bois,9)});
  M.at(-.60,y,-.12,-.5,()=>{for(let i=0;i<8;i++){const q=(i-3.5)*.018;M.strand([[-.20,.018+.006*(i%2),q*.6],[.12,.024,q*1.9]],()=>.0032,0x8a9a68,H.seche,3);M.at(.10,.026+.004*(i%3),q*1.75,0,()=>epi(M,0,0,0,.125,i),{rz:-PI/2})}ring3(M,-.05,.021,0,.032,.006,0xc9a56b,g9.etoffe,9,{rz:PI/2})});
  [[-.86,.18,0,1.0],[-.70,.22,3,.95],[-.54,.20,1,1.05],[.18,.24,4,1.0],[.34,.22,2,1.0]].forEach(([x,z,k,s],i)=>H.flacon(M,x,y,z,k,s*1.15,jus[(i*3+1)%8],2+i%4));H.pot(M,-.34,y,.22,3,1.15,.2);H.pot(M,.88,y,.20,1,1.20,-.2);H.chandelier(M,.36,y,-.20,.085)
  M.lathe(.02,y,.22,[[.012,0],[.013,.05],[.056,.110],[.060,.112],[.054,.106]],0xd07a42,g9.metal,14);
  // Dessous : un panier de racines, un sac de tilleul, des pots de terre emboîtés.
  M.at(-.62,.238,0,0,()=>{M.lathe(0,0,0,[[.16,0],[.21,.07],[.23,.17],[.215,.18],[.19,.12]],0xb98a4c,g9.etoffe,16);for(const h of [.05,.11,.17])ring3(M,0,h,0,.175+h*.34,.010,0x8a6236,g9.etoffe,12);for(let i=0;i<7;i++){const a=i*2.4;M.strand(courbe29([[.10*sin(a),.14,.10*cos(a)],[.05*sin(a+1),.20,.06*cos(a+1)],[.13*sin(a+2),.22+.01*(i%3),.12*cos(a+2)]],1),u=>.020-.012*u,[0xc9a070,0xb98a58,0xd8b88a][i%3],g9.bois,5)}});
  M.at(.04,.238,.02,0,()=>{M.lathe(0,0,0,[[.13,0],[.18,.06],[.185,.17],[.14,.26],[.16,.29],[.10,.24]],0xdac8a0,g9.etoffe,11);M.ball(0,.235,0,.125,.050,.125,0xb9b26a,g9.velours,10)});for(const [x,z,n] of [[.52,.06,3],[.80,-.04,2]])for(let i=0;i<n;i++)M.lathe(x,.238+i*.045,z,[[.070,0],[.098,.115],[.106,.118],[.106,.140],[.094,.140]],i%2?0xb9603c:0xc8704a,g9.mat,11)}
 // ---- La serre miniature --------------------------------------------------------------------------------------
 // Une caisse de laiton et de verre sur son pied : fougères, mousse, orchidée, champignons, et la lumière du vitrail dessus.
 H.serre=M=>{const W=1.10,D=.56,y=.74,h=.52,k=laiton;for(const x of [-W/2+.05,W/2-.05])for(const z of [-D/2+.05,D/2-.05])pied29(M,x,z,.66,0x6a4326,.034);bloc(M,0,.695,0,W+.06,.07,D+.06,0x7a4a2c,g9.bois,{soft:.2});galon(M,-W/2,W/2,.695,-D/2-.032,.045,0xd9a441,orn9.feuilles);M.box(0,.16,0,W-.12,.028,D-.10,0x6a4326,g9.bois);M.box(0,y+.045,0,W-.04,.10,D-.04,0x5a7a68,g9.metal,{skip:'t'});M.ball(0,y+.085,0,W/2-.035,.050,D/2-.035,0x5f8a3a,g9.velours,12)
  const L=(a,b,r=.0095)=>M.strand([a,b],()=>r,k,g9.metal,4),X=W/2-.02,Z=D/2-.02,t=y+h,f=t+.20;for(const s of [-1,1])for(const q of [-1,1]){L([s*X,y,q*Z],[s*X,t,q*Z],.012);L([s*X,t,q*Z],[s*X*.80,f,0])}for(const s of [-1,1]){L([-X,t,s*Z],[X,t,s*Z],.012);L([-X,y+.10,s*Z],[X,y+.10,s*Z]);L([s*X,t,-Z],[s*X,t,Z],.012);L([s*X,y+.10,-Z],[s*X,y+.10,Z]);for(const x of [-X/3,X/3]){L([x,y+.10,s*Z],[x,t,s*Z],.007);L([x,t,s*Z],[x*.80,f,0],.007)}}L([-X*.80,f,0],[X*.80,f,0],.012);for(const s of [-1,1])M.lathe(s*X*.80,f,0,[[.014,0],[.020,.012],[.010,.024],[.013,.036],[0,.052]],k,g9.metal,8)
  vitre(M,G=>{const N=(P,n)=>{G.color(0xffffff);facette9(G,P,n,P.map(()=>[0,0]),g9.email)};for(const s of [-1,1]){N([[-X,y+.10,s*Z],[X,y+.10,s*Z],[X,t,s*Z],[-X,t,s*Z]],[0,0,s]);N([[s*X,y+.10,-Z],[s*X,y+.10,Z],[s*X,t,Z],[s*X,t,-Z]],[s,0,0]);N([[-X,t,s*Z],[X,t,s*Z],[X*.8,f,0],[-X*.8,f,0]],[0,.8,s*.6]);N([[s*X,t,-Z],[s*X,t,Z],[s*X*.8,f,0]],[s*.9,.3,0])}})
  // Les plantes
  const r=dice(23),fougere=(x,z,n,l,c)=>{for(let i=0;i<n;i++){const a=i*tau/n+r(.5),P=courbe29([[x,y+.10,z],[x+sin(a)*l*.35,y+.10+l*.62,z+cos(a)*l*.30],[x+sin(a)*l*.72,y+.10+l*.74,z+cos(a)*l*.58],[x+sin(a)*l*.95,y+.10+l*.52,z+cos(a)*l*.76]],2);M.strand(P,()=>.0032,0x4f7a34,H.seche,3);for(let j=1;j<P.length;j++){const e=.070*sin(PI*(j+.8)/(P.length+.8));for(const s of [-1,1])feuillette(M,P[j],[cos(a)*s*.9+sin(a)*.3,-.06,-sin(a)*s*.9+cos(a)*.3],[0,1,0],e,.0150,c)}}};fougere(-.30,.03,7,.32,0x6fb84e);fougere(.34,.08,6,.28,0x86c45a);fougere(.05,-.13,5,.19,0x9ad06a)
  M.at(.10,y+.12,.05,0,()=>{for(let i=0;i<4;i++)feuillette(M,[0,0,0],[sin(i*1.7)*.8,.55,cos(i*1.7)*.8],[-sin(i*1.7)*.5,.8,-cos(i*1.7)*.5],.17,.030,0x3f8a48);M.strand(courbe29([[0,0,0],[.02,.17,0],[.07,.30,-.02],[.16,.34,-.05]],3),()=>.0042,0x5f8a3a,H.seche,4);for(let i=0;i<5;i++){const x=.040+i*.031,Y=.225+.028*i-.006*i*i;M.at(x,Y,-.030,.2*i,()=>fleur9(M,0,0,0,.032,i%2?0xf6c4e0:0xe88ac4,0xf4d24a,5))}});for(const [x,z,s] of [[-.06,-.10,1],[-.115,-.075,.7],[-.02,-.165,.6]]){M.cyl(x,y+.115+.022*s,z,.010*s,.012*s,.055*s,0xf4ead2,g9.mat,7);M.lathe(x,y+.135+.022*s,z,[[.036*s,0],[.032*s,.014*s],[.016*s,.027*s],[0,.030*s]],0xd83a2c,g9.email,10);for(let i=0;i<4;i++)M.ball(x+.021*s*sin(i*1.6),y+.151+.022*s,z+.021*s*cos(i*1.6),.0050*s,.0030*s,.0050*s,0xfff4e4,g9.mat,4)}
  for(let i=0;i<7;i++)M.ball(r(-.46,.46),y+.120,r(-.18,.18),.030,.018,.026,[0x8a8478,0xa89c88][i%2],g9.pierre,5)}
 // ---- La bibliothèque ----------------------------------------------------------------------------------------------
 H.bibliotheque=M=>{const W=2.30,H9=3.02,D=.36,v1=vert,r=dice(313);bloc(M,0,.06,-D/2+.02,W+.06,.12,D+.02,0x2f4a40,g9.bois);M.box(0,H9/2,-.172,W,H9,.026,0x2e4a3e,g9.planche,{skip:'b'});for(const s of [-1,0,1]){M.box(s*(W/2-.03),H9/2,-D/2,.06,H9,D,v1,g9.bois);bloc(M,s*(W/2-.03),1.55,-D-.004,.085,2.86,.030,0x4f7a66,g9.bois)}bloc(M,0,H9+.03,-D/2-.03,W+.18,.09,D+.12,0x4f7a66,g9.bois,{soft:.3});galon(M,-W/2,W/2,H9-.045,-D-.022,.055,0xe0b048,orn9.feuilles)
  const Y=[.13,.70,1.21,1.72,2.20,2.63];for(const y of Y){M.box(0,y,-D/2,W-.06,.036,D-.02,0x9a6a40,g9.bois);galon(M,-W/2+.05,W/2-.05,y,-D+.004,.028,0xd9a441,orn9.perles)}
  Y.forEach((y,k)=>{for(const s of [-1,1]){const a=s<0?-W/2+.08:.05,b=s<0?-.05:W/2-.08,h=(Y[k+1]||2.98)-y-.10,objet=(k*2+(s>0?1:0))%5===2;let x=a,i=0;const fin9=objet?b-.34:b;while(x<fin9-.05){const e=r(.045,.078),l=h*r(.72,.98),i9=floor(r(16)),p=i>3&&x>fin9-.18?.14:0;if(x+e+p*l>fin9)break;M.box(x+e/2+p*l*.5,y+.018+l/2,-D/2-.01+r(.015),e*.97,l,.22,[0x5a1c1a,0x1a3050,0x26452f,0x6a4420,0x3a2246,0x4a3020][i9%6],g9.cuir,{rz:p?-p:0,soft:.10,skip:'fb'});const z=-D/2-.122+r(.012);if(p)M.at(x+e/2+p*l*.5,y+.018+l/2,0,0,()=>plaque(M,'dos',0,0,z,e*.95,l,2,[i9/16+.004,.02,(i9+1)/16-.004,.98]),{rz:-p});else plaque(M,'dos',x+e/2,y+.018+l/2,z,e*.95,l,2,[i9/16+.004,.02,(i9+1)/16-.004,.98]);x+=e+(p?p*l:0);i++}
    if(objet)H.trouvaille(M,['crane','sablier','cristal','coquille','hibou','livres'][(k+(s>0?1:0))%6],b-.15,y+.018,-D/2-.085)}})
  H.trouvaille(M,'livres',-.62,H9+.075,-.20);H.trouvaille(M,'gros',.55,H9+.075,-.20);H.flacon(M,.90,H9+.075,-.20,1,1.7,0x39b878,4);H.flacon(M,.26,H9+.075,-.20,0,1.5,0x8464d8,3)}
 // La commode aux racines : six tiroirs, un dessus de marbre, et la mandragore sous sa cloche, à hauteur des yeux ; une étagère de bocaux au-dessus.
 H.commode=M=>{const W=1.30,D=.44,v1=0x5f8a72,v2=0x54795f;bloc(M,0,.06,-D/2+.01,W-.04,.12,D-.04,0x2f4a40,g9.bois);M.box(0,.50,-D/2+.01,W-.04,.78,D-.03,vert,g9.planche,{skip:'b'});for(const s of [-1,1])bloc(M,s*(W/2-.035),.50,-D+.03,.075,.80,.060,0x4f7a66,g9.bois);bloc(M,0,.915,-D/2,W+.08,.055,D+.05,0xeee8dc,H.marbre,{soft:.24});galon(M,-W/2+.07,W/2-.07,.868,-D+.004,.034,0xe0b048,orn9.feuilles)
  for(let j=0;j<3;j++)for(let i=0;i<2;i++){const w=(W-.15)/2,x=(i-.5)*(w+.012),y=.245+j*.225;M.box(x,y,-D+.012,w-.03,.195,.034,(i+j)%2?v1:v2,g9.bois,{soft:.16,skip:'b'});etiquette(M,(i*7+j*3+4)%16,x,y+.022,-D-.0065,.30,.082);for(const s of [-1,1])M.ball(x+s*.215,y,-D-.014,.019,.019,.015,laiton,g9.metal,5)}
  H.mandragore(M,.02,.943,-.23,1.10);avis(M,3,.02,.990,-D+.045,.17,.085);H.flacon(M,-.47,.943,-.21,1,2.1,0x39b878,4);H.flacon(M,.46,.943,-.20,0,1.9,0x8464d8,3);H.trouvaille(M,'sablier',-.27,.943,-.27)
  H.rayon(M,0,1.76,1.26,39)}
 // ---- Le coin d'attente -----------------------------------------------------------------------------------------------
 H.banc=M=>{const W=1.66,b=0x7a4f2e;for(const x of [-W/2+.10,W/2-.10]){M.box(x,.21,0,.075,.42,.42,b,g9.bois);M.strand(courbe29([[x,.42,.19],[x,.66,.215],[x,.96,.235]],2),u=>.034-.008*u,b,g9.bois,7);M.strand(courbe29([[x,.62,.20],[x,.65,-.02],[x,.60,-.19],[x,.42,-.20]],2),()=>.026,b,g9.bois,7)}M.box(0,.435,0,W,.050,.46,0x8a5c36,g9.planche,{soft:.2});M.box(0,.16,.0,W-.22,.05,.05,b,g9.bois);M.box(0,.90,.235,W-.06,.10,.035,b,g9.bois,{soft:.2});M.box(0,.60,.215,W-.10,.045,.028,b,g9.bois);for(let i=0;i<11;i++)M.lathe(-W/2+.18+i*(W-.36)/10,.62,.224,[[.012,0],[.017,.06],[.010,.12],[.017,.18],[.012,.24]],0x9a6a40,g9.bois,5)
  coussin9(M,-.40,.505,-.01,.74,.42,.105,0x9a2f38);coussin9(M,.40,.505,-.01,.74,.42,.105,0x9a2f38);coussin9(M,-.58,.70,.10,.36,.36,.14,0x2f6f5c,{rx:-1.15,ry:.18});coussin9(M,.60,.69,.11,.34,.34,.13,0xd9a83a,{rx:-1.15,ry:-.22})}
 H.gueridon=M=>{M.lathe(0,0,0,[[.030,.10],[.045,.14],[.030,.20],[.036,.34],[.026,.42],[.050,.47],[.090,.50]],0x7a4a2c,g9.bois,10);for(let i=0;i<3;i++){const a=i*tau/3+.3;M.strand(courbe29([[0,.16,0],[.11*sin(a),.13,.11*cos(a)],[.21*sin(a),.03,.21*cos(a)],[.24*sin(a),.012,.24*cos(a)]],2),u=>.026-.010*u,0x7a4a2c,g9.bois,6)}M.lathe(0,.50,0,[[.05,0],[.300,.004],[.312,.018],[.300,.034],[0,.034]],0x9a6a40,g9.bois,24);
  const y=.534,p=0xe9f0e6,b=0x2f6f94;M.lathe(-.06,y,.05,[[.050,0],[.086,.020],[.098,.062],[.080,.106],[.044,.126]],p,g9.email,14);M.lathe(-.06,y+.128,.05,[[.046,0],[.036,.014],[.010,.020],[.014,.032],[0,.040]],p,g9.email,14);for(const h of [.040,.060])M.lathe(-.06,y+h,.05,[[.0955,-.003],[.0985,0],[.0955,.003]],b,g9.email,12);M.strand(courbe29([[-.150,y+.040,.05],[-.195,y+.064,.05],[-.212,y+.112,.05]],2),u=>.020-.009*u,p,g9.email,8);M.strand(courbe29([[.026,y+.092,.05],[.072,y+.100,.05],[.076,y+.050,.05],[.034,y+.034,.05]],2),()=>.0085,p,g9.email,6);for(const [x,z] of [[.14,-.08],[-.04,-.17]]){M.lathe(x,y,z,[[.030,0],[.062,.006],[.066,.012],[.058,.010]],p,g9.email,14);M.lathe(x,y+.010,z,[[.020,0],[.036,.018],[.042,.050],[.038,.050],[.034,.040]],p,g9.email,12);M.disc(x,y+.050,z,.036,0xc98a2c,H.eau,12);ring3(M,x+.050,y+.036,z,.014,.0035,b,g9.email,8,{rx:PI/2})}M.lathe(.12,y,.13,[[.050,0],[.070,.010],[.074,.016]],b,g9.email,12);for(let i=0;i<5;i++)M.box(.12+.026*sin(i*2.4),y+.018+.008*(i>2),.13+.026*cos(i*2.4),.030,.014,.024,0xf6e2b8,g9.mat,{ry:i,soft:.3})}
 // Le chaudron qui mijote sur ses trois pieds.
 H.chaudron=M=>{const f=0x3f3d47;M.lathe(0,.12,0,[[.10,0],[.22,.030],[.305,.120],[.315,.215],[.270,.300],[.248,.325],[.282,.358],[.245,.350],[.245,.290]],f,g9.metal,20);M.disc(0,.430,0,.248,0x4fc47a,H.eau,22);for(let i=0;i<7;i++){const a=i*2.4,q=.19*sqrt((i+.4)/7);M.ball(q*sin(a),.430,q*cos(a),.026-.002*i,.018,.026-.002*i,0x8fe6a6,H.fiole,6)}for(let i=0;i<3;i++){const a=i*tau/3;tube(M,[[.20*sin(a),.17,.20*cos(a)],[.255*sin(a),.08,.255*cos(a)],[.27*sin(a),.0,.27*cos(a)]],u=>.030-.010*u,f,g9.metal,7,2)}for(const s of [-1,1])ring3(M,s*.300,.40,0,.042,.009,f,g9.metal,10,{ry:PI/2,rx:PI/2});tube(M,[[.05,.40,.02],[.13,.60,.05],[.22,.86,.09],[.24,.92,.10]],()=>.013,0x9a6a40,g9.bois,7);M.ball(.245,.925,.10,.022,.022,.022,0x9a6a40,g9.bois,7)}
 // Un baquet de bois et son laurier taillé en boule, de part et d'autre de la porte.
 H.laurier=(M,x,z)=>M.at(x,0,z,0,()=>{for(let i=0;i<10;i++)M.lathe(0,0,0,[[.165,0],[.205,.32]],[0x8a5c36,0x7a4f2e][i%2],g9.bois,1,{from:tau*(i+.03)/10,arc:tau*.94/10});for(const h of [.07,.25])ring3(M,0,h,0,.180+h*.10,.010,fer,g9.metal,16);M.disc(0,.29,0,.192,0x3a2a20,g9.velours,14);M.cyl(0,.60,0,.024,.030,.66,0x6a4a30,g9.bois,7);const r=dice(9);M.ball(0,1.10,0,.215,.215,.215,0x35602c,g9.velours,10);for(let i=0;i<110;i++){const a=i*2.4,v=1-2*(i+.5)/110,q=sqrt(1-v*v),n=[q*sin(a),v,q*cos(a)],t=r(tau),d=[cos(t)*cos(a)-sin(t)*v*sin(a)*.6+n[0]*.5,sin(t)*.7+n[1]*.5,-cos(t)*sin(a)+n[2]*.5],l=hypot(...d);feuillette(M,n.map((c,j)=>c*.205+(j===1?1.10:0)),d.map(c=>c/l),n,.095,.022,[0x4f8a3a,0x6aa84c,0x3f7430][i%3])}})
 // ---- Les murs et ce qu'ils portent ----------------------------------------------------------------------------------
 // Repère d'un mur : x le long, z=0 au nu du mur, la salle vers -z. L'étage monte jusqu'à haut11 : l'œil le plus bas n'y trouve jamais de vide.
 const haut11=6.5
 const paroisHautes=(M,o,len)=>{const h=o.h+.10,H9=haut11-h;M.box(0,h+H9/2,.14,len+.5,H9,.26,o.wall,1,{dim:.62});const n=Math.round(len/2.6);for(let i=0;i<=n;i++)M.box(mix(-len/2+.1,len/2-.1,i/n),h+H9/2,-.05,.17,H9,.16,oak,3);M.box(0,5.35,-.045,len,.14,.13,oak,3);M.box(0,haut11-.08,-.09,len+.3,.24,.26,oak,3)}
 // Une baie en plein cintre, cerclée de pierre : l'image du vitrail, ou des losanges clairs.
 H.baie=(M,x,y,w,h,vitrail)=>M.at(x,y,0,0,()=>{const R9=w/2,yc=h/2-R9,t=[limestone,0xcdb892],n=14,P=[];for(let i=0;i<=n;i++){const a=-PI/2+PI*i/n;P.push([-sin(a)*R9,yc+cos(a)*R9])}const L=[[R9,-h/2],...P,[-R9,-h/2]];if(vitrail){const k=1/M.s;M.color(0xffffff);M.ornement=5;facette9(M,[[0,0,-.014],...L.map(([u,v])=>[u,v,-.014]),[R9,-h/2,-.014]],[0,0,-1],[[0,0],...L,[R9,-h/2]].map(([u,v])=>uv11('vitrail',.5-u/w*.985,.5+v/h*.985).map(q=>q*k)),H.image);M.ornement=0}
  else{M.color(0xffffff);facette9(M,[[0,0,-.012],...L.map(([u,v])=>[u,v,-.012]),[R9,-h/2,-.012]],[0,0,-1],[[0,0],...L,[R9,-h/2]],H.losange)}
  // Le cadre : claveaux, piédroits en chaîne, appui et corbeaux ; l'ébrasement tourne vers le verre.
  const N9=11,e=.17,z=-.13;for(let i=0;i<N9;i++){const a=-PI/2+PI*(i+.02)/N9,b=-PI/2+PI*(i+.98)/N9,k=i===5?.05:0,R0=R9-.02,R1=R9+e+k,zz=z-(k?.03:i%2?.012:0),q=(v,r9,w9)=>[-sin(v)*r9,yc+cos(v)*r9,w9],m=(a+b)/2;M.color(t[i%2]);const F=(P9,N,s9=1)=>facette9(M,P9,N,P9.map(([u,v,w9])=>[u+w9,v+i*.37]),g9.pierre,s9);F([q(a,R0,zz),q(b,R0,zz),q(b,R1,zz),q(a,R1,zz)],[0,0,-1]);F([q(a,R0,zz),q(b,R0,zz),q(b,R0-.02,-.012),q(a,R0-.02,-.012)],[sin(m),-cos(m),-.2],.82);F([q(a,R1,zz),q(b,R1,zz),q(b,R1,0),q(a,R1,0)],[-sin(m),cos(m),0],.9)}
  for(const s of [-1,1]){const n9=Math.max(2,Math.round((h-R9)/.27)),l=(h-R9)/n9;for(let i=0;i<n9;i++)bloc(M,s*(R9+(e+(i%2?.05:0))/2-.01),-h/2+(i+.5)*l,z/2-(i%2?.008:0),e+(i%2?.05:0)+.02,l-.010,-z,t[(i+(s>0?1:0))%2],g9.pierre)}
  bloc(M,0,-h/2-.055,-.135,w+2*e+.16,.11,.27,limestone,g9.pierre,{soft:.2});for(const s of [-1,1])bloc(M,s*(R9+.02),-h/2-.18,-.09,.15,.16,.17,0xcdb892,g9.pierre,{taper:-.25})})
 // Sur l'étage : une étagère haute, ses dames-jeannes et ses gros livres.
 H.murs={
  nord:(M,L,r)=>{H.meuble(M,r);H.perche(M,-2.3,4.2,4.18,-.34,['lavande','sauge','camomille','ail','millepertuis',null,'roses','menthe','pavot','lavande','piments'],3);H.rayon(M,-.35,4.72,2.3,5);H.rayon(M,2.75,4.72,2.3,9)
   // Le conduit du fourneau traverse la salle jusqu'au toit.
   const [x]=H.feu;M.at(x,0,0,0,()=>{bloc(M,0,2.75,-.20,.62,2.66,.44,brique);bloc(M,0,4.10,-.215,.74,.10,.50,pierre,g9.pierre);bloc(M,0,5.30,-.17,.54,2.40,.38,brique);H.cadre(M,0,2.62,'mandragore',.50,.297,'fin')});H.bouquet(M,-4.57,3.30,-.235,'ail',1.35,0,4)},
  est:(M,L,r)=>{H.baie(M,0,2.34,1.44,2.08,true)
   // La collection : huit papillons, douze scarabées, deux planches.
   H.boite(M,2.50,2.06,1.18,.80,M=>['morpho','machaon','monarque','lune','paon','citron','vulcain','sphinx'].forEach((n,i)=>{const x=.44-(i%4)*.293,y=.185-floor(i/4)*.385;H.papillon(M,x,y,0,n,.150);etiquette(M,(i*3+2)%16,x,y-.158,-.002,.13,.036)}));H.boite(M,2.50,2.80,1.18,.40,M=>{for(let i=0;i<8;i++){const x=.50-i*.143;H.scarabee(M,x,.030,0,i,.098);etiquette(M,(i*5+1)%16,x,-.135,-.002,.105,.030)}})
   H.cadre(M,3.46,2.18,'sauge',.44,.625,'fin');H.cadre(M,1.60,2.18,'lavande',.44,.625,'fin');
   H.cadre(M,-1.95,2.18,'digitale',.44,.625,'fin');H.cadre(M,-2.62,2.18,'pavot',.44,.625,'fin');M.at(-3.28,2.26,-.012,0,()=>{const n=30,k=1/M.s;M.color(0xffffff);M.ornement=0;const P=[],U=[];for(let i=0;i<=n;i++){const a=i*tau/n;P.push([-.255*sin(a),.255*cos(a),-.012]);U.push(uv11('lune',.5+.485*sin(a),.5+.485*cos(a)).map(q=>q*k))}facette9(M,[[0,0,-.012],...P],[0,0,-1],[uv11('lune',.5,.5).map(q=>q*k),...U],H.image);rondeur9(M,.255,'fin',30)});
   H.perche(M,1.45,3.62,3.52,-.24,['roses','sauge','lavande','menthe'],21);H.perche(M,-3.62,-1.48,3.52,-.24,['camomille','piments','lavande'],31);for(const x of [-2.55,2.55])H.fenetre(M,x,4.62,.80,.92);H.rayon(M,0,4.60,2.0,13)},
  ouest:(M,L,r)=>{M.at(1.62,0,0,0,()=>H.bibliotheque(M));M.at(-.55,0,0,0,()=>H.commode(M));H.cadre(M,-2.30,2.16,'carte',1.50,1.083,'chene',6);H.perche(M,-3.40,-1.48,3.52,-.24,['menthe','lavande','ail','sauge'],41);H.perche(M,-1.10,.05,3.52,-.22,['roses','eucalyptus'],51);for(const x of [-2.55,2.55])H.fenetre(M,x,4.62,.80,.92);H.rayon(M,0,4.60,2.0,17)},
  sud:(M,L,r)=>{for(const s of [-1,1]){H.baie(M,s*2.95,2.12,1.12,1.60,false);H.cadre(M,s*1.70,2.05,s>0?'camomille':'lavande',.44,.625,'fin')}H.perche(M,-4.3,-1.1,3.52,-.24,['sauge','lavande','roses'],61);H.perche(M,1.1,4.3,3.52,-.24,['pavot','ail','menthe'],71);for(const x of [-2.95,2.95])H.fenetre(M,x,4.62,.80,.92)}}
 H.fenetre=(M,x,y,w,h)=>{M.at(x,y,0,0,()=>{M.color(0xffffff);facette9(M,[[w/2,-h/2,-.012],[-w/2,-h/2,-.012],[-w/2,h/2,-.012],[w/2,h/2,-.012]],[0,0,-1],[[w/2,-h/2],[-w/2,-h/2],[-w/2,h/2],[w/2,h/2]],H.losange);for(const s of [-1,1]){M.box(s*(w/2+.04),0,-.05,.09,h+.18,.10,0x5a3626,g9.bois);M.box(0,s*(h/2+.04),-.052,w+.18,.09,.104,0x5a3626,g9.bois)}M.box(0,0,-.034,.035,h,.045,0x5a3626,g9.bois)})}
 H.rayon=(M,x,y,w,g)=>M.at(x,y,0,0,()=>{const r=dice(g);M.box(0,0,-.20,w,.045,.38,0x8a5c36,g9.bois);for(const s of [-1,1])M.strand(courbe29([[s*w*.38,-.02,-.34],[s*w*.38,-.10,-.20],[s*w*.38,-.26,-.03]],2),()=>.022,0x6a4326,g9.bois,6);let v=-w/2+.20,i=0;while(v<w/2-.16){const k=floor(r(3));if(k===0){H.flacon(M,v,.022,-.255,1,1.9+r(.5),jus[floor(r(8))],2+floor(r(4)));v+=.36}else if(k===1){H.pot(M,v,.022,-.265,floor(r(4)),1.55+r(.3),r(-.3,.3));v+=.30}else{for(let j=0;j<3;j++){const h=r(.30,.44),e=r(.055,.080);M.box(v,.022+h/2,-.225,e*.96,h,.24,[0x7a2420,0x1f3f6c,0x2f5a40,0x8a5a24,0x4a2c58][(i+j)%5],g9.cuir,{soft:.12});plaque(M,'dos',v,.022+h/2,-.347,e*.94,h,2,[((i*3+j)%16)/16+.004,.02,((i*3+j)%16+1)/16-.004,.98]);v+=e}v+=.12}i++}})
 // ---- L'œil et l'air -------------------------------------------------------------------------------------------------------
 // Le verre : on n'en voit que les bords, l'éclat d'une fenêtre et celui d'une lampe.
 H.glace=()=>H.glaceM??=layered?new T.ShaderMaterial({transparent:true,depthWrite:false,side:T.DoubleSide,blending:T.AdditiveBlending,fog:false,uniforms:{uAmb:interieur.u.uAmb,uJourC:interieur.u.uJourC,uCielC:interieur.u.uCielC,uMoiH:H.moi},vertexShader:'varying vec3 n9,v9,w9;void main(){vec4 q=modelMatrix*vec4(position,1.);n9=normalize(mat3(modelMatrix)*normal);v9=cameraPosition-q.xyz;w9=q.xyz;gl_Position=projectionMatrix*viewMatrix*q;}',
  fragmentShader:voit+`varying vec3 n9,v9,w9;uniform vec3 uAmb,uJourC,uCielC;void main(){float L=length(v9);vec3 V9=v9/L,N=normalize(n9);if(dot(N,V9)<0.)N=-N;float nv=dot(N,V9),f=pow(1.-nv,2.6);vec3 r=reflect(-V9,N);float a=smoothstep(.16,.10,abs(r.y-.42))*smoothstep(.34,.26,abs(atan(r.x,r.z)-1.9)),b=pow(max(0.,dot(r,normalize(vec3(-.35,.72,.60)))),70.);
   vec3 c=vec3(.62,.80,.76)*uAmb*(f*.62+.020)+uCielC*a*.20+vec3(1.,.80,.52)*b*.50;c*=smoothstep(.8,1.8,L)*voit9(w9);if(max(c.r,max(c.g,c.b))<.004)discard;gl_FragColor=vec4(linearToOutputTexel(vec4(c,1.)).rgb*.72,1.);}`}):null
 // La vapeur des cuivres et du chaudron, la goutte qui tombe dans la fiole, la poussière dans le soleil : des points, et tout le mouvement dans la carte graphique.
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
 // La couleur du vitrail, couchée sur le sol et floue comme un reflet : elle suit la course du soleil dans la salle.
 H.lueur=(r,x,y,w,h)=>{if(!layered)return;const d=V(...r.rai).normalize(),P=[],U=[],I=[],n=6,X0=r.w/2-.02;for(let j=0;j<=n;j++)for(let i=0;i<=n;i++){const u=i/n,v=j/n,z=(u-.5)*w,Y=y+(v-.5)*h,t=Y/-d.y;P.push(r.x+X0+d.x*t,.013,r.z+x+z+d.z*t);U.push(...uv11('vitrail',.012+.976*u,.012+.976*v))}for(let j=0;j<n;j++)for(let i=0;i<n;i++){const a=j*(n+1)+i,b=a+n+1;I.push(a,a+1,b+1,a,b+1,b,a,b+1,a+1,a,b,b+1)}
  const G=new T.BufferGeometry();G.setAttribute('position',new T.Float32BufferAttribute(P,3));G.setAttribute('uv',new T.Float32BufferAttribute(U,2));G.setIndex(I);const m=new T.Mesh(G,new T.ShaderMaterial({transparent:true,depthWrite:false,fog:false,blending:T.AdditiveBlending,uniforms:{carte:H.reglages.uTableaux,pret:H.reglages.uPretes,uJourC:interieur.u.uJourC},vertexShader:'varying vec2 q;void main(){q=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
   fragmentShader:'varying vec2 q;uniform sampler2D carte;uniform vec3 pret,uJourC;void main(){if(pret.x<.5)discard;vec3 c=vec3(0.);for(int i=0;i<6;i++){float a=float(i)*1.0472;c+=texture2D(carte,q+vec2(cos(a)*.0036,sin(a)*.0048),2.6).rgb;}c/=6.;float l=dot(c,vec3(.3,.6,.1));c=max(vec3(0.),mix(vec3(l),c,1.9))*uJourC;gl_FragColor=vec4(linearToOutputTexel(vec4(c*.34,1.)).rgb*.70,1.);}'}));m.renderOrder=3;m.userData.scenery=true;m.userData.sand=true;town.add(m)}
 // Autour de la salle, le dehors : un jardin de simples au pied des murs, puis la ville au loin dans la brume. Jamais le noir.
 H.dehors=(M,r)=>{const W=r.w/2+.28,D=r.d/2+.28,y=-.335,q=dice(57);M.color(0xb39c78);for(const [x0,z0,x1,z1] of [[-W-1.95,-D-1.95,W+1.95,-D-.75],[-W-1.95,D+.75,W+1.95,D+1.95],[-W-1.95,-D-.75,-W-.75,D+.75],[W+.75,-D-.75,W+1.95,D+.75],[-1.1,-D-.75,1.1,-D]])facette9(M,[[x0,y,z0],[x1,y,z0],[x1,y,z1],[x0,y,z1]],[0,1,0],[[x0,z0],[x1,z0],[x1,z1],[x0,z1]],g9.pierre,.66)
  const lit=(x,z,w,d,k)=>{M.box(x,y+.05,z,w,.12,d,0x4a3324,g9.velours);for(const [X,Z,a,b] of [[x,z-d/2,w+.06,.05],[x,z+d/2,w+.06,.05],[x-w/2,z,.05,d+.06],[x+w/2,z,.05,d+.06]])M.box(X,y+.08,Z,a,.20,b,0x7a5a3a,g9.bois);const e=z<-D?.42:.62,nx=max(1,Math.round(w/e)),nz=max(1,Math.round(d/e));for(let i=0;i<nx;i++)for(let j=0;j<nz;j++){const X=x-w/2+w*(i+.5)/nx+q(-.05,.05),Z=z-d/2+d*(j+.5)/nz+q(-.05,.05),n=4;for(let t=0;t<n;t++){const a=t*tau/n+q(1),v=[sin(a)*.55,.83,cos(a)*.55];feuillette(M,[X,y+.10,Z],v,[-v[0],.5,-v[2]],k===0?.30:.27,k===1?.060:.040,[0x7f9a68,0x86ac8c,0x5f8f48,0x8fa85a][k])}if(k===0)for(let t=0;t<2;t++)M.lathe(X+q(-.09,.09),y+.24,Z+q(-.09,.09),[[.006,0],[.030,.08],[0,.20]],0x7a5cc4,g9.velours,4);if(k>1)M.ball(X+q(-.05,.05),y+.31+q(.04),Z+q(-.05,.05),.040,.020,.040,k===2?0xf6f0e0:0xf0c23a,g9.velours,5)}}
  for(const s of [-1,1]){lit(s*(W/2+.55),-D-.42,W-1.15,.62,s>0?0:1);lit(s*(W/2+.1),D+.42,W-.3,.62,s>0?2:0);lit(s*(W+.42),-D/2,.62,D-.2,s>0?3:0);lit(s*(W+.42),D/2,.62,D-.2,s>0?1:2)}
  M.box(0,y+.10,-D-.30,1.7,.18,.56,0xb9a88c,g9.pierre)}
 H.heure={value:new T.Vector2(.3,0)} // le soir, la nuit : lus par le ciel et par le pré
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
  // Le pré : herbe rase, pâquerettes et boutons d'or, des pas de pierre jusqu'à la porte, l'ombre de la maison au pied des murs.
  const g=new T.Mesh(new T.PlaneGeometry(52,52).rotateX(-PI/2),new T.ShaderMaterial({fog:false,uniforms:{uVoile:ciel.commun.uVoile,uHeure:H.heure,uCote:{value:new T.Vector2(r.w/2+2.23,r.d/2+2.23)}},vertexShader:'varying vec2 p;void main(){p=position.xz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
   fragmentShader:`varying vec2 p;uniform sampler2D uVoile;uniform vec2 uHeure,uCote;void main(){float n=texture2D(uVoile,p*.045).r,m=texture2D(uVoile,p*.42+.3).g,b=texture2D(uVoile,p*vec2(2.1,1.3)).r;vec3 c=mix(vec3(.060,.118,.030),vec3(.150,.205,.058),n)*(.70+.40*m+.34*b);
    vec2 g=p/.58,i=floor(g),f=fract(g)-.5;float h=fract(sin(dot(i,vec2(127.1,311.7)))*43758.5),k=length(f-(vec2(h,fract(h*57.))-.5)*.62),t=step(.70,fract(h*13.+n));c=mix(c,h<.55?vec3(.74,.73,.66):h<.80?vec3(.78,.56,.10):vec3(.44,.30,.66),t*smoothstep(.075,.055,k));c=mix(c,vec3(.62,.44,.08),t*step(h,.55)*smoothstep(.030,.020,k));
    vec2 q=vec2(p.x+.10*sin(p.y*1.7),fract(p.y/.92)-.5);float e=length(q*vec2(1.5,1.85)+.05*(b-.5));c=mix(c,vec3(.34,.31,.25)*(.75+.5*m),smoothstep(.70,.63,e)*step(p.y,-uCote.y+.30));
    vec2 d=max(abs(p)-uCote,0.);c*=.62+.38*smoothstep(0.,1.6,length(d));c*=mix(mix(vec3(1.),vec3(1.02,.70,.46),uHeure.x),vec3(.085,.115,.20),uHeure.y);c=mix(c,vec3(.10,.125,.060)*mix(1.,.12,uHeure.y),smoothstep(15.,25.,length(p))*.55);gl_FragColor=vec4(linearToOutputTexel(vec4(c,1.)).rgb,1.);}`}));g.position.set(r.x,-.36,r.z);g.renderOrder=2;g.userData.scenery=true;g.userData.sand=true;town.add(g)}
 // Les poutres et le plafond : un ciel peint, étoiles d'or sur bleu, posé sur ses solives. On ne le voit que d'en dessous.
 H.plafond=r=>{const W=r.w/2,D=r.d/2,y=haut11,g=group(town,r.x,0,r.z),M=metier();dessous9(M,[[-W-.2,y,-D-.2],[W+.2,y,-D-.2],[W+.2,y,D+.2],[-W-.2,y,D+.2]],g9.ciel,0x24386e);for(let i=0;i<=9;i++)M.box(mix(-W+.1,W-.1,i/9),y-.10,0,.13,.17,2*D,0x5a3a26,g9.bois,{skip:'t'});M.box(0,y-.28,0,2*W,.24,.26,0x4a2e1e,g9.bois);pose(M,g,{cast:false});g.children[0].userData.sand=true;g.userData={plan:[0,-1,0,-(y-.05)],q:r.k};(r.hauts??=[]).push(g)
  // La poutre du crocodile, sur ses deux corbeaux sculptés.
  const P=metier(),z=.10,yp=4.36;craft.pose(P,'poutre',r.x,0,r.z,0,()=>{bloc(P,0,yp,z,2*W,.21,.19,0x5a3626,g9.bois);for(const s of [-1,1]){P.strand(courbe29([[s*(W-.30),yp-.62,z],[s*(W-.34),yp-.48,z],[s*(W-.48),yp-.26,z],[s*(W-.74),yp-.10,z]],3),u=>.075-.020*u,0x5a3626,g9.bois,8);P.ball(s*(W-.300),yp-.64,z,.085,.085,.085,0x5a3626,g9.bois,10)}for(const x of [.61,1.49]){P.lathe(x,yp-.10,z,[[.030,-.020],[.052,-.008],[.052,.0]],fer,g9.metal,10);ring3(P,x,yp-.150,z,.030,.008,fer,g9.metal,10,{rx:PI/2})}});pose(P,town,{cast:false})}
 // ---- La salle ----------------------------------------------------------------------------------------
 // Le sol, les quatre murs et ce qu'ils portent : chaque mur s'efface avec tout ce qui y tient dès que l'œil passe derrière.
 H.feu=[-3.2,2.48] // où brûle le feu, dans la salle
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
 // Chaque meuble porte son nom (craft.pose) : tests/commerces.test.js vérifie ainsi que rien n'entre dans rien et que rien ne flotte.
 H.meubler=(M,r)=>{const [x,z]=H.feu,P=(n,x,z,ry,f)=>craft.pose(M,n,x,0,z,ry,()=>f(M)),O=(n,f)=>craft.pose(M,n,0,0,0,0,f)
  P('four et alambic',x,z+.22,0,M=>{H.fourneau(M);H.alambic(M)});P('comptoir',1.2,1.30,0,H.comptoir);{const y=1.080;O('balance',()=>H.balance(M,.05,y,1.28,1.22,.12,.09));O('mortier',()=>H.mortier(M,.62,y,1.18,1.05));O('grimoire',()=>H.grimoire(M,1.35,y,1.24));for(let i=0;i<4;i++)O('bocal '+i,()=>H.bocal(M,1.98+i*.245,y,1.30,1,i));O('rainette',()=>H.rainette(M,-.52,y,1.24,.92));O('chandelier',()=>H.chandelier(M,3.00,y,1.42));O('sonnette',()=>H.sonnette(M,.98,y,1.06))}
  P('établi',4.23,-2.42,PI/2,H.etabli);P('serre',4.27,0,PI/2,H.serre);P('banc',-4.36,-2.32,-PI/2,H.banc);P('guéridon',-3.45,-2.22,.4,H.gueridon);P('chaudron',-3.96,1.48,PI/2,H.chaudron);for(const q of [-1,1])O('laurier '+q,()=>H.laurier(M,q*1.35,-3.52))
  // Le tapis à la sauge, devant le comptoir ; un petit tapis de laine au coin d'attente.
  O('tapis à la sauge',()=>{const w=2.90,d=1.93,X=.75,Z=-1.52;M.box(X,.007,Z,w,.014,d,0x5a1a22,g9.etoffe,{skip:'u'});image(M,'tapis',[[X-w/2,.0150,Z-d/2],[X+w/2,.0150,Z-d/2],[X+w/2,.0150,Z+d/2],[X-w/2,.0150,Z+d/2]],[0,1,0],3);frange(M,X,Z,w,d,0xe8d8b0)})
  P('tapis de laine',-3.52,-2.27,PI/2,M=>{const w=1.90,d=1.30,T9=[[0,0x7a2a30,0],[.05,0xe0b45a,0],[.065,0x7a2a30,0],[.20,0xe0b45a,0],[.215,0x2f5a4c,0]];M.box(0,.007,0,w,.014,d,0x7a2a30,g9.etoffe,{skip:'u'});T9.forEach(([e,c],i)=>bande19(M,-w/2+e,w/2-e,-d/2+e,d/2-e,.0148+i*.0012,c,0));for(const s of [-1,1])bande19(M,-w/2+.08,w/2-.08,s*(d/2-.132)-.050,s*(d/2-.132)+.050,.0215,0xe0b45a,orn9.feuilles);for(let i=0;i<5;i++)for(let j=0;j<3;j++)losange29(M,(i-2)*.30,(j-1)*.26,.055,.075,.0222,(i+j)%2?0xe0b45a:0xc9707c);frange(M,0,0,w,d,0xe8d8b0)})
 }
 H.ballon=(M,x,y,z,s,c)=>H.profil(M,x,y,z,[[.045,0],[.095,.012],[.124,.070],[.118,.130],[.080,.182],[.036,.212],[.027,.245],[.027,.290],[.036,.300]].map(p=>p.map(q=>q*s)),c,H.fiole,14)
}
//@@ gourmandise.js
'use strict'
// Manger en ville. Deux échoppes où l'on entre, la boulangerie et l'apothicaire, et quelques étals qui vendent à croquer.
// On paie en pièces gagnées, on mange sur place ou l'on emporte dans sa besace. Un repas donne un peu d'entrain, en ville seulement :
// jamais rien en duel.
const foods={
 miche:{name:'Miche de campagne',price:3,at:'pain',pep:1.08,last:50,word:'La croûte chante.',make:M=>craft.loaf(M,0,-.08,0,.3,1.05)},
 bretzel:{name:'Bretzel au sel',price:3,at:'pain',pep:1.08,last:45,word:'Noué trois fois, avalé en trois.',make:M=>craft.pretzel(M,0,0,0,1.25,{ry:.2})},
 brioche:{name:'Brioche à tête',price:4,at:'pain',pep:1.1,last:50,word:'Encore tiède au milieu.',make:M=>craft.brioche(M,0,-.09,0,1.35)},
 tourte:{name:'Tourte aux poireaux',price:6,at:'pain',pep:1.12,last:70,word:'De quoi faire le tour des remparts.',make:M=>craft.pie(M,0,-.04,0,.15,0xd9a45a,0xe9c27a,true)},
 tarte:{name:'Tarte aux pommes',price:5,at:'pain',pep:1.1,last:60,word:'Les pommes viennent de chez Colas.',make:M=>craft.pie(M,0,-.03,0,.15,0xc98a48,0xe9b04a,false)},
 epices:{name:'Pain d’épices',price:4,at:'pain',pep:1.1,last:55,word:'Le miel d’abord, le poivre après.',make:M=>{M.box(0,0,0,.24,.09,.15,0x8a4a26,12,{soft:.5});for(let i=0;i<3;i++)M.sheet([[-.07+i*.07,.05,-.03],[-.045+i*.07,.05,0],[-.07+i*.07,.05,.03],[-.095+i*.07,.05,0]],0xfff0d2,0)}},
 tisane:{name:'Tisane de tilleul',price:3,at:'simples',pep:1.08,last:60,drink:0xd9b84a,word:'Le calme, avec un peu de fumée dessus.',make:M=>craft.cup(M,0xf6ead0,0xd9b84a)},
 sureau:{name:'Sirop de sureau',price:4,at:'simples',pep:1.1,last:60,drink:0x7a2a6a,word:'Violet jusqu’aux gantelets.',make:M=>craft.cup(M,0x9fd0c0,0x7a2a6a)},
 coing:{name:'Pâte de coing',price:4,at:'simples',pep:1.1,last:55,word:'Un cube de soleil.',make:M=>{for(const [x,y,z,t] of [[-.05,-.02,0,.2],[.06,-.02,.03,.9],[.0,.07,0,.5]])M.box(x,y,z,.09,.09,.09,0xe8862c,12,{ry:t,soft:.6})}},
 dragees:{name:'Dragées à l’anis',price:3,at:'simples',pep:1.08,last:45,word:'Croque lentement : elles se vengent.',make:M=>{for(let i=0;i<9;i++)M.ball(.055*sin(i*2.4)*(1-i*.05),-.02+.018*(i>>2),.055*cos(i*2.4)*(1-i*.05),.032,.024,.024,[0xf6d0dc,0xf8f4ea,0xc4dcee][i%3],0,7,{ry:i})}},
 reglisse:{name:'Bâton de réglisse',price:2,at:'simples',pep:1.08,last:40,word:'Parfait pour réfléchir.',make:M=>{for(let i=0;i<3;i++)M.cyl(-.03+i*.03,.02,0,.014,.014,.3,0x3a2420,3,6,{rz:.12*(i-1)});M.lathe(0,0,0,[[.05,-.02],[.056,0],[.05,.02]],0xc52323,9,8)}},
 nougat:{name:'Nougat aux amandes',price:5,at:'simples',pep:1.12,last:65,word:'Il tient au corps, et aux dents.',make:M=>{M.box(0,0,0,.2,.08,.12,0xf6ecd4,12,{soft:.5});for(let i=0;i<8;i++)M.ball(-.08+i*.023,.03*(i%2?1:-.4),i%2?-.061:.061,.016,.012,.01,0xa9682c,0,5)}},
 pomme:{name:'Pomme rouge',price:1,at:'colas',pep:1.06,last:35,word:'Bien plus douce que le rival.',make:M=>craft.fruit(M,0,0,0,.1,0xc9342c,{n:10})},
 tomme:{name:'Part de tomme',price:3,at:'thibaud',pep:1.08,last:50,word:'Trois ans de cave, trois bouchées.',make:M=>craft.wheel(M,0,-.05,0,.17,.1,0xd99a3a,0xf6d778,{cut:tau*.8,turn:.4,holes:true})},
 sardine:{name:'Sardine grillée',price:2,at:'rozenn',pep:1.08,last:45,word:'La mer, avec un peu de braise.',make:M=>{craft.fish(M,0,0,0,.2,.32,0x6a7884,{h:.2});for(let i=0;i<3;i++)M.box(-.06+i*.06,.035,0,.012,.02,.05,0x2a2220,0)}},
 datte:{name:'Dattes au miel',price:3,at:'safiya',pep:1.1,last:50,word:'Tout le soleil d’une autre mer.',make:M=>{for(let i=0;i<5;i++)M.ball(.06*sin(i*1.3),.0+.03*(i%2),.06*cos(i*1.3),.05,.03,.03,0x6a3420,0,8,{ry:i*1.3,shade:.2});M.lathe(0,-.05,0,[[.06,0],[.12,.03],[.125,.05]],0xd9b795,0,12)}}}
Object.assign(craft,{
 pie(M,x,y,z,r,crust,fill,lid){M.lathe(x,y,z,[[r*.72,0],[r,r*.34],[r*1.06,r*.42],[r*.95,r*.44],[r*.9,r*.34]],crust,12,14);if(lid){M.lathe(x,y+r*.34,z,[[r*.96,0],[r*.6,r*.2],[0,r*.26]],fill,12,14);for(let i=0;i<4;i++)M.box(x+sin(i*PI/2+.4)*r*.42,y+r*.53,z+cos(i*PI/2+.4)*r*.42,r*.06,r*.05,r*.34,0x7a4a26,0,{ry:i*PI/2+.4})}else{M.disc(x,y+r*.36,z,r*.92,fill,12,14);for(let k=0;k<2;k++)for(let i=0;i<9-k*4;i++){const a=i*tau/(9-k*4)+k,q=r*(.66-k*.38);M.ball(x+sin(a)*q,y+r*.38,z+cos(a)*q,r*.2,r*.05,r*.11,i%2?0xf2cf7a:0xe0a040,0,6,{ry:a})}}},
 cup(M,c,liquid){M.lathe(0,-.09,0,[[.05,0],[.065,.01],[.085,.09],[.09,.15],[.078,.15],[.072,.12]],c,0,14);M.disc(0,.035,0,.074,liquid,0,12);const p=[];for(let i=0;i<=6;i++){const a=PI*i/6;p.push([.085+.045*sin(a),.03-.05*(1-cos(a)),0])}M.strand(p,()=>.011,c,0,5)},
 // Bouquet d'herbes sèches, tête en bas.
 herbs(M,x,y,z,s,c,c2){M.cyl(x,y+.16*s,z,.006,.006,.3*s,hemp,9,3);M.lathe(x,y,z,[[.0,-.42*s],[.09*s,-.34*s],[.11*s,-.2*s],[.05*s,-.04*s],[.022*s,.02*s],[.035*s,.08*s]],c,6,8,{sway:.006});for(let i=0;i<7;i++){const a=i*2.4;M.ball(x+sin(a)*.075*s,y-.3*s-.03*(i%3)*s,z+cos(a)*.075*s,.026*s,.03*s,.026*s,c2,0,5,{sway:.006})}},
 // Pot de pharmacie : faïence blanche, bandeau peint, couvercle.
 albarello(M,x,y,z,s,band,body=0xf6efe0){M.lathe(x,y,z,[[.06*s,0],[.075*s,.02*s],[.062*s,.1*s],[.075*s,.19*s],[.055*s,.215*s],[.066*s,.24*s],[.04*s,.262*s],[.012*s,.27*s],[.018*s,.295*s],[0,.305*s]],body,0,9);M.lathe(x,y,z,[[.0655*s,.075*s],[.0635*s,.1*s],[.0655*s,.128*s]],band,0,9)},
 flask(M,x,y,z,s,c,glow=-.18){M.lathe(x,y,z,[[.05*s,0],[.085*s,.03*s],[.08*s,.1*s],[.03*s,.15*s],[.026*s,.21*s],[.036*s,.22*s]],c,0,9,{glow});M.cyl(x,y+.235*s,z,.026*s,.022*s,.04*s,0xb98a58,3,6)}
})
// Le module des portes, s'il est chargé, perce de vraies baies dans les salles.
const openings=typeof portes!=='undefined'
// ---- Le Pain Doré -------------------------------------------------------------------------------
const bakery=salle('boulangerie',{name:'Le Pain Doré',x:-150,z:160,w:9.8,d:7.8,h:3.5,floor:0xb5895c,wall:0xf8e8c8,wood:0x9a6a44,porte:{w:1.24,h:2.4,arc:true,c:0x6d4b8a},zoom:7.6,lights:[[-2.9,1.35,1.9,14,true],[1.6,2.6,-.3,15]]},(M,r)=>{
 const g=dice(301)
 // Le four : socle de pierre, voûte de briques, gueule en arc où rougeoie la braise, bois dessous.
 craft.pose(M,'four',-2.9,0,3.15,0,()=>{M.box(0,.48,0,3,.96,1.5,0xc4ae90,2,{fade:.7});M.box(0,.98,-.06,3.15,.12,1.7,0xa99078,10);M.ball(0,1.02,.1,1.42,1.28,.95,0xb5684a,7,18,{cap:PI*.52,shade:.15});M.box(0,1.5,-.5,1.75,1.1,.5,0xb5684a,7);M.box(0,2.1,-.5,1.95,.14,.62,0xd9c3a2,2)
  for(let i=0;i<9;i++){const a=-PI/2+PI*(i+.5)/9;M.box(sin(a)*.56,1.22+cos(a)*.52,-.77,.24,.2,.14,i%2?0xd9b48a:0xc98a64,2,{rz:-a})}for(const s of [-1,1])M.box(s*.56,1.13,-.77,.2,.26,.14,0xd9b48a,2)
  const arch=[[.46,1.04,-.765],[-.46,1.04,-.765]];for(let i=0;i<=8;i++){const a=-PI/2+PI*i/8;arch.push([sin(a)*.46,1.22+cos(a)*.42,-.765])}M.sheet(arch,0x1c1214,0,{single:true});M.ball(0,1.08,-.72,.36,.09,.06,0xff7a24,0,10,{glow:-1.5});for(let i=0;i<7;i++)M.ball(-.3+i*.1,1.09+.03*(i%2),-.78,.05,.045,.04,i%2?0xffb43a:0xff6a1c,0,6,{glow:-1.6})
  M.box(0,.42,-.76,1.5,.6,.04,0x3a2a28,0);for(let k=0;k<3;k++)for(let i=0;i<6-k;i++)M.cyl(-.56+i*.22+k*.11,.22+k*.19,-.72,.095,.095,.22,i%2?0xb08c68:0x94725a,grain.ecorce,7,{rx:PI/2});M.lathe(.2,2.1,.15,[[.5,0],[.42,.5],[.36,1.5]],0xc4ae90,2,10)
  // Pelles à pain, tisonnier.
  M.at(1.72,0,-.55,0,()=>{M.cyl(0,1.05,0,.022,.026,2.1,0xb98d5c,3,5);M.box(0,2.2,0,.34,.44,.03,0xcfa06a,3)},{rx:.12,rz:-.06});M.at(1.95,0,-.45,0,()=>{M.cyl(0,.95,0,.022,.026,1.9,0xb98d5c,3,5);M.box(0,2.02,0,.28,.4,.03,0xb98a58,3)},{rx:.14,rz:-.12});M.cyl(-1.7,.7,-.7,.014,.014,1.3,iron,0,5,{rx:.14})})
 // Comptoir, présentoirs, le boulanger derrière.
 M.box(2.3,.5,1.35,4.2,1,.66,0xa9713f,11,{fade:.7});M.box(2.3,1.04,1.32,4.4,.09,.92,0xe0b27a,3);for(let i=0;i<6;i++)M.box(.36+i*.77,.52,1.0,.08,.86,.06,oak,3);for(let i=0;i<5;i++)M.box(.74+i*.77,.55,1.01,.56,.6,.03,0xc98f56,11)
 M.at(.75,1.09,1.35,0,()=>{craft.basket(M,0,0,0,g,(x,y,z)=>{for(let i=0;i<6;i++){const a=i*1.05;craft.baguette(M,[x+.07*sin(a),y-.06,z+.07*cos(a)],[x+.17*sin(a),y+.5+.05*(i%2),z+.17*cos(a)])}})},{s:1.15})
 M.at(1.6,1.09,1.3,0,()=>{M.lathe(0,0,0,[[.13,0],[.04,.03],[.035,.16],[.27,.2],[.28,.22]],0xf6ead0,0,16);M.disc(0,.215,0,.26,0xfdf6e6,0,16);for(let i=0;i<6;i++)craft.brioche(M,.165*sin(i*1.05),.218,.165*cos(i*1.05),.92);craft.brioche(M,0,.345,0,.95)})
 craft.pie(M,2.35,1.09,1.2,.2,0xc98a48,0xe9b04a,false);craft.pie(M,2.8,1.09,1.42,.19,0xd9a45a,0xe9c27a,true);M.at(3.35,1.09,1.3,0,()=>{M.box(0,.02,0,.5,.03,.3,0x9a6a40,3);for(let i=0;i<5;i++)M.box(-.18+i*.09,.075,0,.075,.08,.24,0x8a4a26,12,{soft:.5})});craft.scales(M,4.1,1.09,1.4,.95,.2,.1)
 M.at(1.28,1.09,1.66,0,()=>{for(const s of [-1,1])M.cyl(s*.36,.34,0,.016,.02,.68,oak,3,5);M.cyl(0,.62,0,.014,.014,.8,oak,3,5,{rz:PI/2});for(let i=0;i<5;i++)craft.pretzel(M,-.28+i*.14,.5,0,.72,{ry:1.2})})
 // Étagères de miches, au mur du fond.
 for(const [y,n] of [[1.62,11],[2.12,12],[2.62,9]]){M.box(2.7,y,3.52,3.9,.06,.46,0xa9713f,3);for(const x of [.86,2.7,4.54])M.box(x,y-.14,3.62,.06,.26,.3,oak,3);const dore=[0xe2a55a,0xcf8a44,0xedb96c];for(let i=0;i<n;i++){const x=1+i*(3.4/(n-1));y>2.5?craft.pie(M,x,y+.03,3.46,.155,0xe0a85c,i%2?0xf0cc84:0xf0b04c,i%2):y>2?i%4===3?M.at(x,y+.03,3.46,PI/2,()=>{for(let k=0;k<3;k++)craft.baguette(M,[-.21,.04+.055*(k>1),-.045+.09*(k%2)+.045*(k>1)],[.21,.045+.055*(k>1),-.045+.09*(k%2)+.045*(k>1)],dore[k])}):craft.loaf(M,x,y+.055,3.46,PI/2+.08*sin(i*5),1.05,dore[i%3]):i%3===1?M.at(x,y+.03,3.46,0,()=>{craft.corbeille(M,0,0,0,.15,.1);for(let k=0;k<6;k++)M.ball(k<5?.075*sin(k*1.26):0,k<5?.1:.15,k<5?.075*cos(k*1.26):0,.055,.045,.055,dore[k%3],12,7,{shade:.25})}):craft.loaf(M,x,y+.055,3.46,PI/2+.1*sin(i*3),1.12,dore[(i*2)%3])}}
 // Pétrin, pâte qui lève, farine en sacs, tamis.
 M.at(.02,0,2.85,0,()=>{M.box(0,.62,0,1.3,.34,.68,0xb98a58,11,{taper:-.08});for(const s of [-1,1])M.box(s*.5,.26,0,.09,.52,.6,oak,3);M.box(0,.8,0,1.24,.03,.6,0xf2e8d2,12);for(const [x,q] of [[-.36,.17],[.02,.2],[.4,.16]])M.ball(x,.84,-.02,q,q*.7,q*.95,0xf4e6c4,0,10,{shade:.2});M.cyl(.1,.95,.24,.035,.035,.62,0xc99c68,3,8,{rz:PI/2-.1})})
 for(const [x,z,s] of [[-4.35,1.3,1],[-4.3,.62,.95],[-3.75,1.05,.9]])craft.sack(M,x,z,0xf0e6d2,s,0);craft.sack(M,-4.1,.95,0xe6dcc6,.85,.5);M.lathe(-3.2,.03,.8,[[.28,0],[.3,.1],[.28,.11]],0xc09058,3,16)
 // Échelle de cuisson, au mur du couchant.
 M.at(-4.35,0,-1.0,PI/2,()=>{for(const s of [-1,1])for(const z of [-.26,.26])M.box(s*.62,1.0,z,.06,2,.06,oak,3);for(let k=0;k<4;k++){M.box(0,.36+k*.46,0,1.24,.035,.52,0xc09058,3);for(let i=0;i<4;i++)k%2?craft.loaf(M,-.45+i*.3,.38+k*.46,0,1.57,.78,i%2?0xd9a45a:0xc98a48):craft.brioche(M,-.45+i*.3,.38+k*.46,.0,.85)}})
 // Table des gourmands, nappe à carreaux, deux tabourets.
 M.at(-1.55,0,-1.55,0,()=>{M.lathe(0,0,0,[[.3,0],[.12,.08],[.09,.64],[.24,.74]],oak,3,9);M.cyl(0,.77,0,.68,.68,.06,0xb98350,11,20);craft.cloth(M,(u,v)=>{const a=u*tau,k=v<.7?v/.7*.7:.7,d=v<.7?0:(v-.7)/.3*.2;return [sin(a)*(k+.012),.808-d,cos(a)*(k+.012+.02*sin(a*9)*d*5)]},{lanes:20,down:4,colors:[0xc9483a,0xfaf0dc],sway:()=>0});M.lathe(-.2,.81,.1,[[.1,0],[.17,.02],[.18,.035]],0xf6ead0,0,14);craft.loaf(M,-.2,.82,.1,.8,.62);M.lathe(.28,.81,-.14,[[.06,0],[.1,.08],[.07,.2],[.08,.25]],0x3f7f8f,0,11);M.at(.1,.9,.3,0,()=>craft.cup(M,0xf6ead0,0xd9b84a),{s:.8});candle(M,.02,.81,-.32)});stool(M,-2.45,-1.75);stool(M,-.72,-1.2)
 // Panier de pommes, confitures, tresses de blé.
 craft.basket(M,4.15,0,-2.5,g,(x,y,z)=>{for(let i=0;i<9;i++)craft.fruit(M,x+.13*sin(i*2.4),y+.04*(i%3),z+.13*cos(i*2.4),.07,i%3?0xc9342c:0x9fc04a)});craft.crate(M,4.3,-1.5,.6,0,.1);for(let i=0;i<6;i++){const x=4.12+(i%3)*.18,z=-1.6+floor(i/3)*.2;M.lathe(x,.6,z,[[.065,0],[.075,.03],[.075,.13],[.06,.15]],[0xb82a3a,0xe8862c,0x7a2a5a][i%3],0,9,{glow:-.06});M.lathe(x,.74,z,[[.078,0],[.07,.03],[0,.035]],0xf6ead0,9,9)}
 M.box(.3,3.38,0,9.6,.24,.28,oak,3);M.box(.3,3.38,-2.4,9.6,.24,.28,oak,3);for(let i=0;i<9;i++)craft.herbs(M,-3.9+i*.98,2.965,i%2?0:-2.4,.95,0xbd9648,0xd6b46a);M.cyl(1.6,3.05,-.3,.016,.016,.5,iron,0,5);M.lathe(1.6,2.62,-.3,[[.5,-.04],[.56,0],[.5,.04]],0x7a4a2c,3,18);for(let i=0;i<3;i++)M.box(1.6,2.62,-.3,1.04,.04,.04,oak,3,{ry:i*PI/3});for(let i=0;i<6;i++)candle(M,1.6+.53*sin(i*PI/3),2.65,-.3+.53*cos(i*PI/3))
},{est:(M,L)=>{const r=dice(303);craft.window(M,-.9,2.0,1.3,1.35,r,{lit:true,box:0xf6c244});craft.window(M,1.9,2.0,1.1,1.35,r,{lit:true})},
 ouest:(M,L)=>{const r=dice(304);craft.window(M,2.4,2.1,1.1,1.2,r,{lit:true});M.at(-2.2,2.3,-.08,0,()=>{M.box(0,0,0,1.1,.8,.05,0x2f3a34,0);M.box(0,0,.01,1.22,.92,.04,oak,3);for(let i=0;i<4;i++){M.box(-.12,.24-i*.16,-.035,.56,.03,.01,0xf0ead8);M.box(.38,.24-i*.16,-.035,.12,.05,.01,0xf0c04a)}})},
 sud:(M,L)=>{if(!openings)craft.door(M,0,1.5,2.35,0x6d4b8a,dice(305),{steps:0,arch:true});const r=dice(306);for(const s of [-1,1])craft.window(M,s*3.1,1.95,1.4,1.4,r,{lit:true,cols:3})}})
flame(bakery,-2.9,1.06,2.5,.5)
for(const [x,z,w,d] of [[-2.9,3.15,3.3,1.9],[2.3,1.35,4.5,1],[2.7,3.6,4,.6],[.02,2.85,1.4,.8],[-4.35,-1,.7,1.4]])wall(bakery.x+x,bakery.z+z,w,d,false);for(const [x,z,q] of [[-4.1,1,.62],[-1.55,-1.55,.72],[-2.45,-1.75,.22],[-.72,-1.2,.22],[4.15,-2.5,.35],[4.3,-1.5,.45]])post(bakery.x+x,bakery.z+z,q)

// ---- À la Sauge d'Argent ------------------------------------------------------------------------
const herbalist=salle('apothicaire',{name:'À la Sauge d’Argent',x:-150,z:210,w:9.4,d:7.8,h:3.7,chez:true,wall:0xefe6cc,wood:0x44695a,porte:{w:1.24,h:2.4,arc:true,c:0x2f7f6a},zoom:7.6,lights:[[-3.0,1.15,1.75,6.5,true],[.2,2.5,-1.9,14]],decor:{sol:'tomettes',mur:'creme'},foyer:{x:-3.2,y:.30,z:2.10,nz:-1,force:.62},fen:[[4.66,2.34,0,-1,0,.64,.94,.34],[2.95,2.12,-3.86,0,1,.50,.72,.6],[-2.95,2.12,-3.86,0,1,.50,.72,.6]],rai:[-.66,-.60,-.24]},()=>{})
if(typeof herbo11!=='undefined')herbo11.batir(herbalist)
// Ce qui arrête le pas : le grand meuble et l'échelle, le comptoir, le fourneau, le tonneau, l'établi, la serre, la bibliothèque, le banc.
for(const [x,z,w,d] of [[.94,3.5,6.9,.9],[1.2,1.28,4.06,.90],[-3.2,3.0,1.46,1.8],[4.23,-2.42,.74,1.98],[4.27,0,.62,1.14],[-4.50,1.62,.40,2.34],[-4.46,-.55,.48,1.34],[-4.36,-2.32,.52,1.68]])wall(herbalist.x+x,herbalist.z+z,w,d,false);for(const [x,z,q] of [[-2.18,2.62,.38],[-1.99,2.07,.17],[-3.96,1.48,.32],[-3.45,-2.22,.31],[-1.35,-3.52,.21],[1.35,-3.52,.21],[-1.36,2.80,.30]])post(herbalist.x+x,herbalist.z+z,q)

// ---- Les façades --------------------------------------------------------------------------------
// Une porte de plus au fournil, et l'apothicaire s'installe au coin du parvis de la place.
const stepIn=(id,name,phi,X)=>{
 const sx=(square.r+.9)*sin(phi),sz=square.z+(square.r+.9)*cos(phi),r=rooms[id];doors.push({id,name,x:sx+X*cos(phi)-1.25*sin(phi),z:sz-X*sin(phi)-1.25*cos(phi),facing:phi,open:()=>entre(portes.find(p=>p.id===id))})
 if(openings)zones.push({k:id,room:true,seuil:true,x0:r.x-.2,x1:r.x+.2,z0:r.z0-.75,z1:r.z0+.75,m:9,name}) // on en sort aussi en marchant
}
stepIn('boulangerie','Le Pain Doré',1.97,-4.9*.22);stepIn('apothicaire','À la Sauge d’Argent',-2.62,-4.7*.22)
// Deux carrefours de plus : le plan contourne les caisses posées devant la boulangerie, et le banc du haut de la place.
Object.assign(nodes,{pain:[14.6,66.4],banc:[8.3,76.2]});links.push(['pain','est'],['pain','portemer'],['banc','ne'])
quarter='est'
chantier(M=>{const r=dice(321);around(M,1.97,()=>{
 // Éventaire du matin : nappe, corbeilles, miches en gradin et bretzels pendus sous un auvent rayé.
 const P=(n,x,y,z,ry,fn,o)=>craft.pose(M,n,x,y,z,ry,fn,o),O=(n,fn)=>P(n,0,0,0,0,fn),croute=[0xd0924c,0xe0aa60,0xc07c40]
 O('bâti table',()=>{craft.trestle(M,.3,-.78,.78,.8);craft.trestle(M,1.85,-.78,.78,.8);craft.decking(M,1.08,.82,-.78,2.1,.8,4,0xc98f56,r);M.box(1.08,.93,-.5,1.98,.16,.3,0xc98f56,3)});O('nappe',()=>craft.cloth(M,(u,v)=>[mix(.03,2.13,u),v<.334?.858:mix(.858,.38,(v-.3333)/.6667),v<.334?mix(-.67,-1.2,v*3):-1.2-.018*sin(u*24)*(v-.3)],{lanes:10,down:6,colors:[0xfff6e2,0xe8943c],sway:(u,v)=>v>.6?.018*(v-.6):0}))
 for(let i=0;i<4;i++)P('miche',.3+i*.33,1.036,-.5,PI/2+.12*(i-1.5),()=>craft.loaf(M,0,-.0,0,0,.98,croute[i%3]));P('baguettes',1.76,1.01,-.5,0,()=>{craft.corbeille(M,0,0,0,.15,.2);for(let i=0;i<6;i++){const a=i*1.05;craft.baguette(M,[.05*sin(a),.03,.05*cos(a)],[.12*sin(a),.55+.04*(i%2),.12*cos(a)],croute[i%3])}})
 for(let i=0;i<5;i++)P('brioche',.2+i*.2,.86,-1.0,0,()=>craft.brioche(M,0,0,0,.92));P('tarte aux pommes',1.36,.86,-.98,0,()=>craft.pie(M,0,0,0,.15,0xd0924c,0xf0bc54,false));P('panier de petits pains',1.82,.86,-.96,0,()=>{craft.corbeille(M,0,0,0,.17,.08,0xb98a4c);for(let i=0;i<7;i++){const a=i*2.4,q=i<6?.09:0;M.ball(q*sin(a),.085+(i<6?0:.05),q*cos(a),.056,.045,.056,croute[i%3],12,8,{shade:.25})}})
 const top=(u,v)=>[mix(-.12,2.3,u),mix(2.84,2.36,v)-.08*sin(PI*v),mix(-.04,-1.42,v)];O('bâti toile',()=>{const from=M.n;craft.cloth(M,top,{lanes:8,colors:[0xe8943c,0xfff6e2],sway:(u,v)=>.02*sin(PI*v)});craft.valance(M,u=>top(u,1),{lanes:8,colors:[0xe8943c,0xfff6e2],drop:.22});craft.translucide(M,from,.1);for(const x of [-.08,2.26]){M.box(x,2.47,-.72,.045,.045,1.42,oak,3,{rx:-.32});M.box(x,2.06,-.5,.045,1.1,.045,oak,3,{rx:-.95})}M.cyl(1.09,2.27,-1.36,.02,.02,2.36,oak,3,6,{rz:PI/2})})
 for(let i=0;i<4;i++)P('bretzel pendu',.42+i*.45,2.02,-1.36,PI,()=>{ficelle(M,0,-.01,.23,0);craft.pretzel(M,0,0,0,.85)})
 P('enseigne potence',0,0,0,0,()=>craft.sign(M,-1.95,3.25,1.55,m=>craft.pretzel(m,0,0,-.03,1.5)));P('enseigne',.2,3.62,-.47,0,()=>craft.enseigne(M,0,0,0,0x8a4a26,0xe0b04a,m=>{m.at(0,0,-.03,0,()=>craft.pretzel(m,0,0,0,1.75));for(const f of [-1,1]){m.at(f*.48,-.02,-.02,0,()=>{for(let i=0;i<7;i++){const y=-.17+i*.055;for(const q of [-1,1])m.ball(q*.032*(i<6?1:0),y,0,.022,.036,.014,0xf6d278,0,6,{rz:-q*.5})}m.box(0,-.08,.004,.012,.3,.008,0xd9a441)},{rz:-f*.25})}}));O('sac de farine',()=>craft.sack(M,2.6,-.42,0xf6ecd8,.95,0));})})
quarter='ouest'
chantier(M=>{const r=dice(322);around(M,-2.62,()=>{
 // Devanture de l'apothicaire : gradin à simples, herbes pendues, lanterne verte, mortier d'enseigne.
 const P=(n,x,y,z,ry,fn,o)=>craft.pose(M,n,x,y,z,ry,fn,o),O=(n,fn)=>P(n,0,0,0,0,fn),X=1.15,Z=-.64
 O('bâti gradin',()=>{craft.decking(M,X,.5,Z-.24,1.8,.3,2,0x5a8a74,r);craft.decking(M,X,.78,Z+.06,1.8,.3,2,0x5a8a74,r);for(const s of [-1,1]){M.box(X+s*.8,.24,Z-.24,.07,.47,.26,0x44695a,3,{fade:.6});M.box(X+s*.8,.38,Z+.06,.07,.75,.26,0x44695a,3,{fade:.6})}})
 for(let i=0;i<5;i++)P('simple en pot',X-.68+i*.34,.8075,Z+.06,0,()=>{M.lathe(0,0,0,[[.07,0],[.11,.14],[.118,.17],[.1,.17],[.09,.13],[0,.13]],i%2?0xc2683f:0x9fb8b0,0,11);i%2?craft.bouquet(M,0,.07,0,.78,0x8a5fc9,0xb58ae0,r,2):futaie.boule(M,0,.25,0,.13,.14,.13,[0x7dab49,0x8fb0a0,0x5f8f3f][i>>1],6)})
 ;[[0,0x3fae7a],[1,0xe0b43a],[2,0xb03a7a],[3,0x4f8fd0]].forEach(([i,c])=>P('flacon',X-.7+i*.28,.5275,Z-.25,0,()=>craft.flask(M,0,0,0,1.25,c,-.25)));P('corbeille de tilleul',X+.55,.5275,Z-.25,0,()=>{craft.corbeille(M,0,0,0,.16,.12);for(let i=0;i<9;i++)M.ball(.09*sin(i*2.4),.1+.02*(i%3),.09*cos(i*2.4),.045,.03,.045,i%2?0xc9cc7a:0xa8b05a,6,6)})
 O('herbes pendues',()=>{M.cyl(X,2.52,-.32,.022,.022,1.8,oak,3,6,{rz:PI/2});for(const s of [-1,1])M.box(X+s*.82,2.52,-.16,.04,.04,.32,iron);for(let i=0;i<6;i++)craft.herbs(M,X-.72+i*.29,2.27,-.32,.95,[0x6a8f4c,0x94a562,0x7a9f68][i%3],[0x8a5fc9,0xe0b43a,0xd8587a][i%3])})
 P('enseigne potence',0,0,0,0,()=>craft.sign(M,.28,3.25,1.55,m=>{m.lathe(0,-.17,0,[[.1,0],[.05,.04],[.13,.14],[.15,.22]],0x9fb0b8,0,12,{sz:.4});m.cyl(.06,.1,0,.018,.03,.3,0x9fb0b8,0,6,{rz:-.5});for(const s of [-1,1])m.sheet([[s*.02,.0,-.05],[s*.12,.08,-.05],[s*.17,.2,-.05],[s*.05,.12,-.05]].slice(0,4)[s>0?'slice':'reverse'](),0x3fae7a,0)}))
 P('enseigne',1.2,3.62,-.47,0,()=>craft.enseigne(M,0,0,0,0x2f6f5c,0xe0b04a,m=>{m.lathe(0,-.2,0,[[.12,0],[.06,.05],[.05,.08],[.17,.2],[.19,.3]],0xe6ecee,0,14,{sz:.32});m.lathe(0,.09,0,[[.19,-.012],[.205,0],[.19,.014]],0xe0b04a,0,14,{sz:.32});m.cyl(.09,.16,-.01,.02,.034,.34,0xcfd8dc,0,7,{rz:-.55});for(const f of [-1,1]){m.strand([[f*.3,-.2,0],[f*.42,-.05,-.005],[f*.5,.14,-.005]],()=>.01,0x3f7f4a,0,4);for(let i=0;i<5;i++){const x=.31+.045*i,y=-.17+.075*i;for(const q of [-1,1])m.sheet([[f*x,y,-.012],[f*(x+q*.055),y+.055-.02*q,-.016],[f*(x+q*.075),y+.1-.03*q,-.012],[f*(x+q*.018),y+.055,-.012]],q>0?0x6fc46a:0x4fa45a,0)}}}));O('pot de fleurs',()=>craft.pot(M,-2.16,-.5,r,.86,0));P('lanterne',0,0,0,0,()=>craft.bracketLamp(M,-1.85,2.7,.4))})})
for(const [phi,X,Z,w] of [[1.97,1.08,-.78,.7],[-2.62,1.15,-.68,.52]])for(const s of [-1,0,1]){const sx=(square.r+.9)*sin(phi),sz=square.z+(square.r+.9)*cos(phi),x=X+s*.7;post(sx+x*cos(phi)+Z*sin(phi),sz-x*sin(phi)+Z*cos(phi),w)}
// Les artisans, chacun derrière son comptoir.
quarter='peuple'
lodge({id:'aubry',name:'Maître Aubry',job:'boulanger',at:[bakery.x+2.7,bakery.z+2.35],turn:0,do:'attend',keeps:true,spec:{skin:skins[1],hair:hairs[1],style:'court',beard:'moustache',top:0xf6ead0,low:0x8a6a4a,apron:0xffffff,hat:'toque',belly:.09,laugh:true},lines:['La pâte se lève à trois heures. Moi aussi, hélas.','Perrine tient l’éventaire, je tiens le four. On se retrouve autour du beurre.']})
lodge({id:'sibylle',name:'Dame Sibylle',job:'apothicaire',at:[herbalist.x+.75,herbalist.z+2.3],turn:0,do:'attend',keeps:true,spec:{skin:skins[4],hair:0xd9d4cc,style:'chignon',top:0x2f7f6a,robe:0x2f7f6a,trim:0xd9e4f2,apron:0xe6ead8,scarf:0xf6ead0,held:'livre'},lines:['Le crocodile ? Il est là depuis avant moi. Il ne mord que les impatients.','Rien ici ne rend plus fort. Tout y rend de meilleure humeur.']})

// ---- La besace et le repas ----------------------------------------------------------------------
const bag=keep.get('besace',{})||{},tasted=new Set((keep.get('gouts',[])||[]).filter(k=>foods[k])),bagRoom=8
for(const k of Object.keys(bag))if(!foods[k]||!(bag[k]>0))delete bag[k];else bag[k]=min(bagRoom,floor(bag[k]))
const bagSize=()=>Object.values(bag).reduce((s,n)=>s+n,0),saveBag=()=>{keep.set('besace',bag);showBag()},pep={left:0,k:1}
// Payer : les pièces du jeu, et rien d'autre.
function payFood(k){const f=foods[k];if(!f||purse.coins<f.price)return false;purse.coins-=f.price;savePurse();coinSound();hudKey='';return true}
function stow(k){if(bagSize()>=bagRoom){say('Ta besace est pleine. Mange d’abord quelque chose !',2.6);return false}bag[k]=(bag[k]||0)+1;saveBag();say(foods[k].name+' dans ta besace · '+bagSize()+' sur '+bagRoom,2.4);return true}
// Où se tourner pour manger, et d'où le voir : de face, un peu de côté, avec le champ libre. Devant un étal, le chevalier se tourne vers la rue.
function tableView(z){
 const A=camera.aspect||1.4,k=max(1,2.56/(.87*max(.25,A)*7.06))*(1+.3*clamp((.85-A)/.4,0,1)),r=roomNow // un écran étroit recule la caméra : même calcul que la promenade
 const open=(y,s)=>{const p=toTown(a.x+s*sin(y),a.z+s*cos(y));return r?p.x>r.x0+.7&&p.x<r.x1-.7&&p.z>r.z0+.5&&p.z<r.z1-1.15:!solids.some(q=>q.r?hypot(p.x-q.x,p.z-q.z)<q.r+.3:abs(p.x-q.x)<q.w+.3&&abs(p.z-q.z)<q.d+.3)}
 let best=null,score=-9;for(const u of [0,.5,-.5,1,-1,1.5,-1.5,2,-2,2.5,-2.5,PI])for(const o of [-.55,.55]){const y=a.h+u+PI+o;let s=.6;while(s<z*k&&open(y,s+.15))s+=.15;const v=min(s,z*k)-.3*abs(u);if(v>score){score=v;best={h:a.h+u,yaw:y,zoom:clamp(s/k,2.5,z)}}}
 return best
}
// Manger ou boire : la scène est dans repas.js, ce qu'elle rapporte est ici. « Passer » saute à la fin sans rien perdre.
function eat(k){
 const f=repas9.carte(k);if(!f||meal.k||pastime||!roam.active)return false
 hush();if(a.ride)dismount(a);if(sheet)closeSheet();if(typeof clearInput==='function')clearInput();const view=tableView(2.75);Object.assign(meal,{k,time:0,bites:0,turn:view.h,oeil:angleDiff(view.yaw,view.h+PI)});repas9.servir(k)
 pastime={kind:'repas',label:'Passer',time:0,shot:{yaw:view.yaw,zoom:view.zoom,pitch:.12,x:0,z:0,y:.16,k:4.6},pres:view.zoom,step:dineStep,key(q){if(q==='leave')endMeal(false);else if(q==='act')repas9.passer()},end(){endMeal(false)},pose:dinePose};a.pose=dinePose;hudKey='';return true
}
const dinePose=(A,B)=>repas9.mains(A,B)
function dineStep(d){if(!repas9.carte(meal.k)){endMeal(false);return}meal.time+=d;a.h+=angleDiff(meal.turn,a.h)*min(1,d*6);a.cheerful=max(a.cheerful||0,.2);const s=pastime.shot,h=repas9.enlair()?1:0;s.zoom=pastime.pres*(1+.42*h);s.y=.16+.26*h;if(repas9.suivre(d))endMeal(true)} // tant que le heaume est en l'air, la vue s'écarte pour le montrer entier
function endMeal(done){
 const k=meal.k,f=repas9.carte(k);repas9.desservir();meal.k=null;if(pastime?.kind==='repas')pastime=null;if(a.pose===dinePose)a.pose=null;hudKey=''
 if(!f)return;if(!done){if(meal.bites<1&&foods[k]){bag[k]=min(bagRoom,(bag[k]||0)+1);saveBag()}return}
 // L'entrain : le pas un peu plus vif, le temps d'une promenade. La carte de la taverne ne compte pas parmi les gourmandises à goûter.
 pep.left=max(pep.left,f.last);pep.k=max(pep.k,f.pep);roam.pep=pep.k;a.cheerful=3;tone(523,784,.16,'triangle',.05);const fresh=!!foods[k]&&!tasted.has(k);if(foods[k]){tasted.add(k);keep.set('gouts',[...tasted])}say(f.word+' Quel entrain !',2.8);signal('repas',{k})
 if(fresh&&tasted.size===Object.keys(foods).length)later(()=>{gain(40,'toutes les gourmandises goûtées');cheer?.(.8)},900)
}
function digest(d){if(pep.left<=0)return;pep.left-=d;if(pep.left<=0){pep.left=0;pep.k=1;roam.pep=1;if(roam.active)say('Tu reprends ton pas de tous les jours',2)}}
const calmDown=()=>{if(meal.k)endMeal(false);pep.left=0;pep.k=1;roam.pep=1}
// ---- Acheter ------------------------------------------------------------------------------------
const plural=n=>n>1?n+' pièces':n+' pièce'
// L'artisan tend l'achat : on croque tout de suite, ou l'on garde pour la route.
function serve(k,who,n){
 if(!payFood(k)){speak(who,'Il te manque '+plural(foods[k].price-purse.coins)+'. Un duel, et tu reviens.',[['Entendu',hush]],n);return false}
 speak(who,'Et voilà : '+foods[k].name.toLowerCase()+'. '+(foods[k].drink?'Tu bois ici ?':'Tu manges ici ?'),[[foods[k].drink?'Boire ici':'Manger ici',()=>eat(k)],['Emporter',()=>{if(!stow(k))eat(k)}]],n);return true
}
const shelf=at=>Object.keys(foods).filter(k=>foods[k].at===at)
function tiles(body,list,mark,choose){body.className='grid';body.replaceChildren(...list.map(k=>{const b=make('button','ware'+(k===trying?' on':'')+(tasted.has(k)?' mine':''));b.type='button';b.setAttribute('aria-pressed',String(k===trying));b.append(R.software||typeof HTMLCanvasElement!=='function'?make('i','swatch',foods[k].name[0]):still('mets',k),make('span','',foods[k].name),make('small','',mark(k)));b.onclick=()=>{trying=k;foley(1300,700,.1,.08);const top=body.scrollTop;choose();body.scrollTop=top};return b}))}
panes.gourmandises=(body,cta)=>{
 const list=shelf(sheet.shop.at);if(!list.includes(trying))trying=list[0];tiles(body,list,k=>plural(foods[k].price),renderSheet);const f=foods[trying],short=f.price-purse.coins
 $('#sheetNote').textContent='« '+f.word+' » Un peu d’entrain en ville. Aucun effet en duel. Goûtées : '+tasted.size+' sur '+Object.keys(foods).length+'.'
 cta.hidden=false;cta.disabled=short>0;cta.textContent=short>0?'Il te manque '+plural(short):'Acheter · '+f.price;cta.onclick=()=>{const k=trying,s=sheet?.shop;if(!s)return;closeSheet();serve(k,s.who,folk.find(n=>n.id===s.seller))}
}
panes.besace=(body,cta)=>{
 const list=Object.keys(bag);cta.hidden=!list.length;if(!list.length){body.className='pane';body.replaceChildren(make('span','','Ta besace est vide. La boulangerie et l’apothicaire ouvrent sur la place.'));$('#sheetNote').textContent='';return}
 if(!list.includes(trying))trying=list[0];tiles(body,list,k=>'× '+bag[k],renderSheet);$('#sheetNote').textContent='« '+foods[trying].word+' » '+bagSize()+' sur '+bagRoom+' dans la besace.'
 cta.disabled=false;cta.textContent=foods[trying].drink?'Boire':'Manger';cta.onclick=()=>{const k=trying;closeSheet();if(!eat(k))return;bag[k]--;if(!bag[k])delete bag[k];saveBag()}
}
const openBag=()=>openSheet({id:'besace',name:'Ta besace',who:'Provisions',tabs:['besace'],say:'Un chevalier bien nourri marche plus gaiement.',facing:angleDiff(a.h,gateAngle)})
doors.push({id:'etal-pain',name:'Choisir une gourmandise',...inRoom('boulangerie',2.7,.35),facing:0,inside:true,open(){openSheet({id:'boulangerie',name:'Le Pain Doré',who:'Maître Aubry, boulanger',seller:'aubry',at:'pain',tabs:['gourmandises'],say:'Tout est sorti du four ce matin. Sauf moi.',facing:0})}})
doors.push({id:'etal-simples',name:'Choisir une douceur',...inRoom('apothicaire',1,.3),facing:0,inside:true,open(){openSheet({id:'apothicaire',name:'À la Sauge d’Argent',who:'Dame Sibylle, apothicaire',seller:'sibylle',at:'simples',tabs:['gourmandises'],say:'Rien ici ne rend plus fort. Tout y rend de meilleure humeur.',facing:0})}})
// Une photo de chaque mets, prise comme celles des échoppes.
const stageBefore=stagePhoto;stagePhoto=(k,id)=>{
 if(k!=='mets')return stageBefore(k,id);stageBefore('monture','pied');const g=group(booth,0,1,0),M=new Mason();foods[id].make(M);const m=M.build(g,{cast:false});g.rotation.y=.35;const b=m.geometry.boundingSphere,q=max(.12,b.radius);return [[-.35*q*3.3,1+b.center.y+q*2,-q*3.3],[0,1+b.center.y,0]]
}
// Un marchand s'entend par-dessus son étal : on lui parle d'un peu plus loin. Tout tient à son nom, jamais à sa place.
const overCounter=new Set(['colas','jehanne','thibaud','mahaut','rozenn','aldric','safiya','perrine'])
const findBefore=findAction;findAction=()=>{findBefore();if(talkTo||nearShop||nearDoor||guestNear||pastime||roomNow||typeof passe!=='undefined'&&passe)return;talkTo=folk.filter(n=>overCounter.has(n.id)&&n.close<3.3).sort((p,q)=>p.close-q.close)[0]||null}
// Les marchands de bouche proposent aussi leur en-cas, une fois leurs services rendus.
const peddle={colas:['pomme','Une pomme pour la route ? Lustrée sur la manche.'],thibaud:['tomme','Goûte-moi cette tomme avant de parler politique.'],rozenn:['sardine','Grillée du jour, avec le sel de ce matin.'],safiya:['datte','Une datte au miel ? Elles ont traversé trois mers pour toi.'],perrine:['brioche','Ma brioche du matin. La vraie victoire.']}
const talkBefore=talk;talk=n=>{
 const p=peddle[n.id],busy=p&&(Object.keys(duty.open).some(k=>stepOf(k)?.talk===n.id)||Object.keys(errands).some(k=>errands[k].from===n.id&&!duty.done.includes(k)&&!duty.open[k]))
 if(!p||busy||n.sold){n.sold=false;talkBefore(n);return}
 n.sold=true;n.hop=.5;n.wave=.7;const who=n.name+', '+n.job;speak(who,p[1],[[foods[p[0]].name+' · '+foods[p[0]].price,()=>serve(p[0],who,n)],['Pas faim',hush]],n)
}
// ---- Le bouton de la besace ---------------------------------------------------------------------
let bagButton=null
function showBag(){if(!bagButton)return;const n=bagSize();bagButton.hidden=!n;bagButton.setAttribute('aria-label','Ouvrir ta besace, '+n+(n>1?' provisions':' provision'))}
el('#cityTools',o=>{if(typeof o.append!=='function'||typeof document.createElement!=='function')return;const b=document.createElement('button');if(!b.setAttribute)return;b.id='bagButton';b.type='button';b.innerHTML='<svg viewBox="0 0 32 32"><path d="M8 12h16l2 15H6zM11 12c0-9 10-9 10 0M8 18h16M16 18v4"/></svg>';b.onclick=()=>{if(sheet||pastime||speech||!roam.active)return;openBag()};o.append(b);bagButton=b;showBag()})
// « Arène » depuis une salle : on en sort d'abord, sinon la sortie remettait le chevalier en ville après que le duel l'a placé.
listeners.unshift(name=>{if(name!=='round'||!roomNow)return;const {x,z,h,floor}=a,view=[yaw,pitch,zoom];leaveRoom(true);Object.assign(a,{x,z,h,floor});[yaw,pitch,zoom]=view})
listeners.push((name,e)=>{
 if(name==='town'){if(e.open)showBag();else calmDown()}
 else if(name==='room'&&['boulangerie','apothicaire'].includes(e.k))foley(420,300,.4,.03)
})
const lifeBefore2=townLife;townLife=d=>{lifeBefore2(d);digest(d)}
//@@ maree.js
'use strict'
// La marée : ce que la mer fait vivre. Les ombres sous le ponton, le poisson au bout de la ligne, la prise que l'on présente,
// le vivier de la maison et l'étal de Rozenn. Les formes viennent de mer.js ; les règles de la pêche restent dans jeux.js.
const eau9={goutte:[.80,.93,.99],or:[1,.82,.36],tic:0,prochain:4,sauteur:null,ombres:null,banc:[]}
const houle9=(x,z)=>{const T9=airs.uTime.value,k=1-ease((hypot(x-44,z-68)-14)/46);return seaLevel+k*(.030*sin(x*.52+T9*.9)+.028*sin(z*.63-T9*.72+x*.21)+.016*sin(x*1.1+z*.9+T9*1.3))}
// Gouttes et ronds : les grains de fumees.js, en repère de la ville. Sans carte graphique, il ne se passe rien.
const goutte9=(x,y,z,n,v,haut,{taille=.022,teinte=eau9.goutte,vie=.55,genre=5}={})=>{const G=fumees.grain;if(!G)return;for(let i=0;i<n;i++){const a=Math.random()*tau,s=v*(.3+.7*Math.random()),w=toWorld(x+.06*sin(a),z+.06*cos(a)),q=toWorld(x+sin(a),z+cos(a)),o=toWorld(x,z);G(genre,w.x,y,w.z,taille*(.6+.9*Math.random()),.9,vie*(.7+.6*Math.random()),(q.x-o.x)*s,haut*(.45+.75*Math.random()),(q.z-o.z)*s,teinte)}}
const cercle9m=(x,z,taille=.9,force=.55,vie=1.1)=>{const w=toWorld(x,z);fumees.grain?.(6,w.x,houle9(x,z)+.03,w.z,taille,force,vie,0,0,0,[.86,.96,1])}
const gerbe9=(x,z,k=1)=>{goutte9(x,houle9(x,z)+.03,z,floor(9*k)+4,.75*sqrt(k),1.9*sqrt(k),{taille:.026});cercle9m(x,z,.75*k+.35);later(()=>cercle9m(x,z,1.25*k+.4,.35,1.4),140)}
// Taille d'une prise en main : assez grande pour qu'on la voie bien, sans perdre l'échelle des espèces.
const taille9={sardine:.80,maquereau:.94,rouget:.94,dorade:.92,bar:1.10,homard:.90,poulpe:.76,botte:.52,calmar:1.04,raie:1.06,lune:1.02,espadon:1.82},longueur9=id=>especes9[id]?.L||sculpteurs9[id]?.L||.7
const lutte9=id=>mix(1.42,.95,clamp((taille9[id]-.8)/1)) // dans l'eau, une petite bête se voit de loin
const grandeur9=(id,cm)=>{const f=fishes[id];return taille9[id]*mix(.92,1.16,clamp((cm-f.size[0])/max(1,f.size[1]-f.size[0])))}
// ---- Au bout de la ligne --------------------------------------------------------------------------------
// Ferré, il se bat à la surface : la tête vers la canne, le corps en arrière, des bonds quand la ligne se tend.
const peche9={
 ferre(p){this.lache(p);const g=group(town),b=bete9(p.id);b.scale.setScalar(taille9[p.id]*lutte9(p.id)/longueur9(p.id));g.add(b);p.bete=g;p.chair=b;p.bond=null;p.repit=.5;p.ph9=0;p.cote=1;p.eau9=0;gerbe9(p.x,p.z,1);foley(760,260,.3,.16)},
 lache(p,fuite=false){if(!p.bete)return;if(fuite){const q=p.bete.position;gerbe9(q.x,q.z,.8);foley(620,220,.28,.12);const o=eau9.banc[0];if(o)Object.assign(o,{x:q.x,z:q.z,h:p.bete.rotation.y,v:4.6,peur:2.2,but:null})}town.remove(p.bete);p.bete=p.chair=null},
 // Rend la place de la bouche : c'est là que finit la ligne.
 suit(p,d,x,y,z,tip){
  if(!p.bete)return [x,y,z];const b=p.bete,u=p.chair.userData,D=taille9[p.id]*lutte9(p.id),F9=p.force,vers=atan2(-(tip.x-x),-(tip.z-z)),T9=p.time;p.repit-=d
  if(!p.bond&&p.repit<0){p.bond={u:0,T:.62+.16*F9,h:.42+.62*F9*(.6+.6*Math.random()),r:(Math.random()<.5?-1:1)*(.5+.7*Math.random())};p.repit=1.0+1.5*Math.random();gerbe9(x,z,.7+.5*F9);foley(980,340,.22,.12)}
  let h=0,tang=0,roul=.42*sin(T9*6.1);if(p.bond){const q=p.bond;q.u+=d/q.T;h=q.h*sin(PI*min(1,q.u));tang=.95*Math.cos(PI*min(1,q.u));roul=q.r*sin(PI*min(1,q.u));if(q.u>=1){p.bond=null;gerbe9(x,z,1+.5*F9);foley(560,180,.3,.17)}}
  const vif=p.bond?1:.72,cap=vers+(.85*sin(T9*(2.2+1.5*F9))+.35*sin(T9*5.3))*(p.bond?.5:1);p.ph9+=d*(15+13*F9)*vif;u.vie.set(p.ph9,.30*vif+.12*p.tension,.55*sin(T9*(5+4*F9))*vif,.55+.45*sin(T9*9))
  b.rotation.order='YXZ';b.rotation.set(tang,cap,roul);b.position.set(x+sin(cap)*D*.42,houle9(x,z)-.035-.05*D+h,z+cos(cap)*D*.42);u.eclat.value=.45+(p.bond?.55:0)
  p.eau9-=d;if(p.eau9<0){p.eau9=p.bond?.035:.10;const e=(Math.random()-.3)*D*.6;goutte9(b.position.x+sin(cap)*e,b.position.y+.04,b.position.z+cos(cap)*e,p.bond?2:3,.55,p.bond?.5:1.35,{taille:.019});if(!p.bond&&Math.random()<.35)cercle9m(x,z,.6+.4*F9,.4)}
  return [x,b.position.y+.05,z]
 },
 // La prise : elle jaillit de l'eau, arrive dans les mains, se montre de profil, puis tourne de trois quarts en frétillant.
 prise(p,cm){
  const D=grandeur9(p.id,cm),depart=p.bete?p.bete.position.clone():V(p.x,seaLevel,p.z);this.lache(p);const g=group(town),b=bete9(p.id);b.scale.setScalar(D/longueur9(p.id));g.add(b);g.userData={b,D,depart,rare:!!fishes[p.id].when||p.id==='espadon',goutte:0,ph:0};
  gerbe9(depart.x,depart.z,1.5);later(()=>typeof curieuse9==='function'&&curieuse9(here.x,here.z),900)
  if(g.userData.rare)for(const [i,f] of [659,880,1046,1318].entries())later(()=>tone(f,f*1.004,.34,'triangle',.05),260+i*110);return g
 },
 montre(p,d,g){
  const o=g.userData,u=o.b.userData,T9=p.time,D=o.D,w=toTown(a.x-sin(a.h)*.74,a.z-cos(a.h)*.74),sol=ground(here.x,here.z),k=ease(T9/.52),face=a.h-gateAngle+PI/2,bas={poulpe:.06,botte:-.06,raie:.06}[p.id]||0,penche={raie:-1.05,homard:-.65,calmar:-.12}[p.id]||0
  // De profil d'abord, puis la tête vient vers nous ; ensuite il balance doucement entre les deux.
  const tour=ease((T9-1.9)/1.1),q=tour*(.56+.20*sin(max(0,T9-3)*.55)),e=T9<.5?1:Math.exp(-((T9-.5)%2.7)*3)*(T9<9?1:.55);o.ph+=d*(5+25*e);u.vie.set(o.ph,(.055+.27*e)*(['poulpe','calmar'].includes(p.id)?.8:1),.42*e*sin(T9*19),.30+.30*sin(T9*4.6)+.35*e)
  g.rotation.order='YXZ';g.position.set(mix(o.depart.x,w.x,k),mix(o.depart.y,sol+1.00+bas+.03*D+.010*sin(t*3.1),k)+1.15*sin(PI*k)*(1-k*.35)*(k<1?1:0),mix(o.depart.z,w.z,k)-1.25*sin(PI*k)*(k<1?1:0));g.rotation.set(.05*e*sin(T9*23),face-q+(1-k)*4.2,.10*sin(T9*21)*e+penche*k+(1-k)*1.2)
  u.eclat.value=ease(T9/.6)*(lens.night>.4?1.25:.95)
  o.goutte-=d;if(o.goutte<0&&T9<5){o.goutte=T9<.55?.018:.05+.05*T9;const s=(Math.random()-.5)*D*.8,h=g.rotation.y;goutte9(g.position.x+sin(h)*s,g.position.y-.04*D,g.position.z+cos(h)*s,T9<.55?3:1+floor(3*e),.35+.9*e,.25+1.3*e,{taille:.019});if(o.rare&&T9<3.4&&Math.random()<.6)goutte9(g.position.x+sin(h)*s,g.position.y+.05,g.position.z+cos(h)*s,2,.8,.9,{genre:4,taille:.012,teinte:eau9.or,vie:.7})}
 }}
// ---- Les ombres sous la surface ----------------------------------------------------------------------
// Des silhouettes vues de dessus, qui ondulent avec la houle. Elles rôdent, tournent autour du bouchon, filent au moindre plouf.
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
 g.setAttribute('vie',new T.InstancedBufferAttribute(new Float32Array(n*4),4));g.attributes.vie.setUsage(T.DynamicDrawUsage);const o=new T.InstancedMesh(g,m,n);o.frustumCulled=false;o.renderOrder=1;o.userData.dry=true;town.add(o);eau9.ombres=o;rangerBanc19() // à leur place tout de suite : sinon les treize attendaient au milieu de l'arène que l'on aille au port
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
// Le bouchon tombe : les plus proches s'écartent, deux curieux reviennent.
function plouf9(x,z){const L=[...eau9.banc].sort((p,q)=>hypot(p.x-x,p.z-z)-hypot(q.x-x,q.z-z));L.forEach((b,i)=>{b.leurre=i<3?1:0;if(hypot(b.x-x,b.z-z)<2.2){b.peur=.7;b.but=[b.x*2-x,b.z*2-z]}});gerbe9(x,z,.45)}
function viePort(d){
 if(!eau9.ombres?.visible||here.x<34||roomNow)return;nageOmbres(d)
 // De temps en temps, un poisson saute au large du ponton.
 const E=eau9;E.prochain-=d;if(E.prochain<0&&!E.saut){E.prochain=9+Math.random()*15;let n=0,x,z;do{x=53+Math.random()*9;z=66+Math.random()*19}while((hypot(x-(pastime?.x||0),z-(pastime?.z||0))<2.4||abs(z-76)<3&&x<54)&&n++<20);const id=lens.night>.5?'lune':Math.random()<.6?'sardine':'maquereau';if(!E.sauteurs)E.sauteurs={};let g=E.sauteurs[id];if(!g){g=E.sauteurs[id]=vivant9(id==='lune'?'sardine':id,{fin:1});g.scale.setScalar(.62);town.add(g)}g.visible=true;E.saut={g,x,z,h:Math.random()*tau,u:0};gerbe9(x,z,.7);if(nearPlayer(x,z)<14)foley(880,320,.18,.06)}
 if(E.saut){const s=E.saut,k=s.u+=d/.86,L=1.25;s.g.rotation.order='YXZ';s.g.position.set(s.x-sin(s.h)*L*k,seaLevel-.08+.82*sin(PI*min(1,k)),s.z-cos(s.h)*L*k);s.g.rotation.set(1.05*Math.cos(PI*min(1,k)),s.h,.8*sin(PI*k));s.g.userData.vie.set(k*22,.26,.25*sin(k*9),0);s.g.userData.eclat.value=.6;if(Math.random()<d*40)goutte9(s.g.position.x,s.g.position.y,s.g.position.z,1,.3,.2,{taille:.015});if(k>=1){s.g.visible=false;gerbe9(s.x-sin(s.h)*L,s.z-cos(s.h)*L,.8);if(nearPlayer(s.x,s.z)<14)foley(560,190,.22,.07);E.saut=null}}
}
const marque9=new T.Object3D()
function dessineOmbres(){if(eau9.ombres?.visible&&here.x>=34)rangerBanc19()}
function rangerBanc19(){const o=eau9.ombres,A=o.geometry.attributes.vie;eau9.banc.forEach((b,i)=>{marque9.position.set(b.x,seaLevel,b.z);marque9.rotation.set(0,b.h,0);marque9.scale.setScalar(b.s*1.9);marque9.updateMatrix();o.setMatrixAt(i,marque9.matrix);A.setXYZW(i,b.ph%tau,b.am,b.co,b.luit>.02?min(1,b.luit*1.4):0)});o.instanceMatrix.needsUpdate=true;A.needsUpdate=true}
{const avant=liveFolk;liveFolk=d=>{avant(d);if(here.x>-14&&!roomNow)viePort(d)}}
listeners.push(name=>{if(name==='draw'&&roam.active&&!roomNow)dessineOmbres()})
// ---- Le vivier de la maison ------------------------------------------------------------------------------
// Quatre prises au plus, chacune à son allure : les uns croisent, la raie plane au fond, le poulpe s'installe dans un coin.
function vivier9(v,list){
 const eau=new T.Mesh(new T.BoxGeometry(1.36,.7,.5),new T.MeshBasicMaterial({color:0x7fd0e6,transparent:true,opacity:.26,depthWrite:false}));eau.renderOrder=2;v.add(eau)
 list.forEach((k,i)=>{const f=vivant9(k,{fin:1}),L={dorade:.34,rouget:.36,bar:.40,lune:.34,raie:.36,poulpe:.30,calmar:.38,sardine:.26,maquereau:.33}[k]||.32;f.scale.setScalar(L/longueur9(k));f.userData.eclat.value=.35;v.add(f);tank.push({f,i,k,L,ph:i*2,x:0,z:0,h:0})})
}
function nage9(){
 for(const o of tank){const {f,i,k,L}=o;if(!f.userData.vie){const h=t*(.5+.12*i)+i*1.7;f.position.set(.46*sin(h),-.16+.13*i,.1*cos(h*1.3));continue}
  if(k==='poulpe'){f.position.set(i%2?.44:-.44,-.335+.10*L,.02);f.rotation.y=(i%2?1:-1)*(1.1+.3*sin(t*.3));f.userData.vie.set(t*2.1,.16+.08*sin(t*.7),0,0);continue}
  const w=({raie:.34,lune:.26,calmar:.42}[k]||.46+.07*i)*(i%2?1:-1),A=.66-L*.62,B=.22-L*.32,h=t*w+i*1.7,y=k==='raie'?-.24:[-.02,.14,-.16,.05][i%4]+.03*sin(t*.8+i*2),x=A*sin(h),z=B*sin(h*2+.6)*.9,vx=A*Math.cos(h)*w,vz=B*Math.cos(h*2+.6)*2*w*.9;
  // Il tourne court au bout de la cuve : le cap suit, le corps se plie.
  const cap=atan2(-vx,-vz),q=angleDiff(cap,o.h),lent=min(1,(t-(o.t??t-.016))*3.4);o.t=t;o.h+=q*lent;f.position.set(x,y,z);f.rotation.set(0,o.h,clamp(-q*.25,-.25,.25));f.userData.vie.set(t*(k==='raie'?2.6:5.2)+i,k==='raie'?.16:.12+.10*min(1,abs(q)),clamp(q*.5,-.6,.6),.10+.10*sin(t*2.4+i))}
}
// ---- L'étal, et partout où l'on pose un poisson ------------------------------------------------------------
// Les anciens appels gardent leur forme : craft.fish(M,x,y,z,cap,longueur,couleur). La couleur dit l'espèce.
{const especeDe=c=>({0x2f6f8a:'maquereau',0xd9705a:'rouget',0x8a93a0:'bar',0x8fa9bd:'sardine',0x7f9db0:'dorade',0x6a7884:'sardine'})[c],bois=craft.fish
 craft.fish=(M,x,y,z,ry,L=.3,c=0x7f9db0,o={})=>{const id=o.espece||especeDe(c);return id?couche9(M,id,x,y-L*.1,z,ry,L*1.12,{...o,grille:c===0x6a7884}):bois(M,x,y,z,ry,L,c,o)}}
// Une matière neuve se prépare au menu, jamais en pleine pêche (aisance.js).
if(!R.software)coulisses.file.push(()=>{if(typeof aisance==='object')aisance.figurants.push(()=>vivant9('sardine',{fin:0}),()=>new T.Mesh(geo9('sardine',0),nacre9()))})
//@@ faubourg.js
'use strict'
// Le faubourg des Lices. Vues du pré, les maisons de la ville ne montraient que des murs nus. Elles ont ici leurs façades de derrière :
// rez-de-chaussée de pierre, pans de bois, fenêtres à volets, portes de service, lierre, bois de chauffe et lessive.
// Elles ne se dessinent que depuis l'allée et les Lices (regard.js).
{
 const avant=quarter;quarter='faubourg'
 // Une façade de derrière, dans le plan z=0, tournée vers -z. low : hauteur du rez-de-chaussée.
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
 // Bûches rangées contre le mur.
 const bucher=(M,x,k=6)=>{for(let i=0;i<4;i++)for(let j=0;j<k-i;j++)M.cyl(x+(j-(k-1-i)/2)*.27,.15+i*.235,-.42,.13,.13,.62,[0xa88462,0x94725a,0xb58c64][(i+j)%3],grain.ecorce,7,{rx:PI/2});for(const s of [-1,1])M.box(x+s*(k*.135+.08),.55,-.42,.08,1.1,.08,oak,grain.bois)}
 // Les maisons de derrière la place : même tirage que dans decor.js, on n'habille que celles que montre le pré.
 const derriere=(phi,R,w,h,mur,tuile,o)=>chantier(M=>{const r=dice(o.seed),D=5
  M.at(R*sin(phi),0,square.z+R*cos(phi),phi,()=>{
   M.at(0,0,D/2+.01,PI,()=>{
    arriere(M,w,h,r,{...o,X:-w*.2,fenetre:o.rez===false?null:w*.24})
    // Le pignon, sous le toit déjà posé.
    const q=craft.roof(new Mason(),w,D,2.6,tuile,()=>.5,{n:3,caps:false})
    M.at(0,h,0,0,()=>{craft.gableWall(M,w,2.6,q,-.01,mur,1);const Y=q.at(0)-.3,x1=w*.24;M.box(0,.07,-.05,w,.15,.1,o.bois,3,{skip:'b'});M.box(0,Y/2,-.045,.13,Y,.08,o.bois,3,{skip:'b'})
     for(const s of [-1,1]){const y=q.at(x1/q.W)-.1;M.box(s*x1,y/2,-.045,.11,y,.08,o.bois,3,{skip:'b'})}M.box(0,Y*.55,-.05,w*.44,.12,.09,o.bois,3,{skip:'b'});M.cyl(0,Y*.27+.06,-.06,.34,.34,.06,o.bois,3,16,{rx:PI/2});M.cyl(0,Y*.27+.06,-.075,.25,.25,.05,0x6f7d92,0,16,{rx:PI/2,glow:1})})
    if(o.lierre)craft.ivy(M,o.lierre*w*.4,.2,1.3,h*.62,r,0xf3a6c0);if(o.buches)bucher(M,o.buches*w*.27)
   })
   // Côté cour : du pré, on les voit de biais entre les pignons.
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
 // Deux autres se voient aussi du parvis, à droite en sortant de l'arène.
 quarter='bourg'
 derriere(-2.471,28,6.76,9.66,mur[2],toit[0],{seed:301,bois:0x5a3626,volet:0x3f7d5a,fleur:null,style:1,cotes:[1]})
 derriere(-2.706,29.68,4.62,8.31,mur[1],toit[2],{seed:308,bois:0x5a3626,volet:0x2f7391,fleur:null,style:3,cotes:[-1,1]})
 // Celles du sentier des Terres Sauvages, à gauche en sortant de l'arène.
 quarter='sente'
 derriere(2.706,28.13,5.3,9.26,mur[3],toit[4],{seed:324,bois:0x55603f,volet:0x3f7d5a,fleur:0xf6c244,style:2,porte:0x3f7d5a,cotes:[-1,1],lierre:-1,buches:1,devant:false})
 derriere(2.471,31.84,6.5,10.69,mur[2],toit[2],{seed:325,bois:0x5a3626,volet:0xa03c33,fleur:0xffffff,style:3,porte:0x28506f,cotes:[-1,1],lierre:1,buches:-1,devant:false})
 // Au-dessus du quai, celles qui dépassent des toits du port. Leur pied ne se voit pas.
 quarter='hauts'
 const haut=(phi,R,w,h,m,t,seed,bois,volet,cotes)=>derriere(phi,R,w,h,mur[m],toit[t],{seed,bois,volet,fleur:null,style:seed%4,rez:false,devant:false,cotes})
 haut(.588,28.51,5.8,9.43,1,0,315,0x5a3626,0x2f7391,[1]);haut(.824,30.47,6.71,10.07,2,3,316,0x6b3a2a,0x3f7d5a,[-1,1]);haut(1.059,26.73,6.32,7,3,2,317,0x46505f,0xa03c33,[-1,1])
 haut(2,25.81,5.66,9.13,0,5,321,0x5a3626,0x6d4b8a,[-1,1]);haut(2.236,29.32,6.26,9.24,1,3,322,0x4d3a33,0x2f7391,[-1,1]);haut(2.471,31.84,6.5,10.69,2,2,323,0x46505f,0xd59a38,[-1,1])
 quarter='faubourg'
 // Les maisons de la place, côté cour. d : profondeur, rez : hauteur du rez-de-chaussée, faces : dos et flanc sur l'allée.
 const cour=(phi,w,d,rez,bois,volet,fleur,seed,flanc)=>chantier(M=>{const r=dice(seed),W=w+.17,h=rez+2.7;around(M,phi,()=>{
  M.at(0,0,d+.02,PI,()=>{if(stores.find(s=>s.phi===phi)?.murs?.haut==='gradins')for(const x of [-1,1])craft.window(M,x*w*.22,rez+1.5,.9,1.3,r,{stone:true,shutter:volet,box:x<0?0xf6c244:null});else arriere(M,W,h,r,{low:rez+.1,bois,volet,fleur,style:seed%4,rez:false});craft.window(M,-w*.24,1.7,.8,.9,r,{stone:true,shutter:volet});craft.door(M,w*.2,.98,2.05,volet,r,{arch:false,lamp:true})})
  if(flanc)M.at(flanc*(W/2+.03),0,d/2-.12,-flanc*PI/2,()=>{arriere(M,d+.24,h,r,{low:rez+.1,bois,volet,fleur,style:(seed+1)%4,rez:false});for(const s of [-1,1])craft.window(M,s*d*.24,1.75,.82,1,r,{stone:true,shutter:volet,box:s>0?fleur:null})})
 })})
 cour(-1.16,5.6,4.8,3.25,pick(palette.bois,21),0x6d4b8a,0xf59ab8,21,-1)
 cour(-1.97,4.9,4.8,3.25,pick(palette.bois,30),0x3f7d5a,0xf6c244,30,1)
 cour(-.84,5.2,5,2.95,0x46505f,0x28506f,0xf59ab8,7,0);cour(-2.3,5.6,4.8,3.25,pick(palette.bois,26),0xa03c33,null,26,0)
 // Cours et jardins : lessive tendue, potager, ruches, brouette, un pommier.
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
// Les gestes. Toucher Frappe garde l'enchaînement d'origine. Depuis le même bouton, glisser ou maintenir change le coup :
//  vers le haut, coup plongeant sur la tête ; vers le bas, fauchage des jambes ; vers un côté, revers sur le bras de ce côté ;
//  maintien, coup appuyé : chaque arme a le sien. Le rival frappe avec les mêmes gestes, aux mêmes conditions.
// d : durée par rapport au coup de base ; at : moment du contact ; arc : largeur (cosinus) ; guard : ce qu'il en coûte de le bloquer.
const gestes={
 plongeant:{name:'Plongeant',d:1.42,at:[.47,.6],dmg:1.4,reach:0,arc:.74,push:1.1,sway:1,guard:1.6,step:[.4,.56,3.3],trail:[.4,.62]},
 fauche:{name:'Fauche',d:1.2,at:[.42,.58],dmg:1.1,reach:.08,arc:.5,push:.8,sway:0,guard:1.1,step:[.3,.54,2.8],trail:[.38,.62]},
 revers:{name:'Revers',d:1.16,at:[.4,.57],dmg:1.1,reach:.1,arc:.36,push:1.25,sway:0,guard:1,step:[.28,.52,3.4],trail:[.36,.6]},
 appuye:{name:'Appuyé',d:1.5,at:[.38,.54],dmg:1.3,reach:0,arc:.7,push:1.2,sway:1,guard:1.7,step:[.3,.46,5.4],trail:[.32,.56],hold:.3},
 tete:{name:'Tête',d:1.35,at:[.42,.58],dmg:1,reach:.05,arc:.6,push:1.7,sway:1,guard:1,step:[.3,.52,3.6],trail:[2,2]}}
const styles=['','plongeant','fauche','revers','appuye','tete']
// Le coup appuyé de chaque arme : allonge, élan et pose.
const masters={
 hands:{name:'Uppercut',pose:'uppercut',reach:.05,step:4.2},
 sword:{name:'Estoc',pose:'estoc',reach:.5,step:5.6},
 sun:{name:'Rai d’or',pose:'estoc',reach:.6,step:6},
 spear:{name:'Percée',pose:'estoc',reach:.45,step:6.2},
 axe:{name:'Tourbillon',pose:'tourbillon',reach:.16,step:2.7,arc:-1.1},
 hammer:{name:'Tonnerre',pose:'tonnerre',reach:-9,step:2.6,dmg:.84}}
const armless=p=>!!p.corps&&p.corps.perdu.has('brasG')&&p.corps.perdu.has('brasD')
fight.reach=p=>{const x=typeof allonge==='object'&&allonge.on&&porteeMax(p.weapon,clef9(p));if(x)return x;const g=gestes[p.geste],m=p.geste==='appuye'?masters[p.weapon]:null;return weaponStats[p.weapon].reach+(m?m.reach*(.55+.45*(p.charge||0)):g?g.reach:0)}
// Force d'un coup : le coup appuyé monte avec le temps d'élan, de 1,3 à 2,2.
fight.power=q=>q.k!=='hit'||!q.geste?1:q.geste==='appuye'?(gestes.appuye.dmg+.9*(q.charge||0))*(masters[q.weapon].dmg||1):gestes[q.geste].dmg
fight.sway=q=>q.k==='hit'&&q.geste?gestes[q.geste].sway:0
// Un coup appuyé ne se laisse pas interrompre par une simple taille : hache et marteau dès l'élan, les autres une fois lancé.
fight.steady=(p,q,kind)=>p.k==='hit'&&p.geste==='appuye'&&kind==='hit'&&!(q.k==='hit'&&q.geste)&&(!p.held||p.weapon==='hammer'||p.weapon==='axe')&&p.balance<4
// Pas en avant pendant un geste. La lame retenue, on avance à petits pas.
fight.step=(p,u,d)=>{
 if(p.held){if(p===a){const c=controls();move(p,c.dir,1.55*c.strength*d*(fight.pace?.(p)??1))}else if(bot&&!wire&&dist(p,a)>1.9)return 1.1;return 0}
 const g=gestes[p.geste],s=g.step;return u>s[0]&&u<s[1]&&!p.done?p.geste==='appuye'?masters[p.weapon].step*(.75+.4*(p.charge||0)):s[2]:0
}
// ---- Choisir et changer de geste ----------------------------------------------------------------
function setStyle(p,k,side){
 const g=gestes[k],spent=p.u*p.d;keepPose(p)
 Object.assign(p,{geste:k,cote:side||(k==='fauche'?-(p.swept||1):0),whoosh:false,charge:0,span:0,d:weaponStats[p.weapon].duration*g.d,held:k==='appuye'?g.hold:0})
 if(k==='fauche')p.swept=p.cote
 // L'élan déjà pris compte : passer de l'enchaînement à un autre coup ne fait rien perdre.
 p.u=min(g.at[0]-.2,.8*spent/p.d);signal('style',{p,k,side:p.cote})
}
fight.strike=p=>{
 const g=armless(p)?{k:'tete'}:p.next||(p===b&&bot&&!wire?rivalStyle(p,other(p)):null);p.next=null;p.cote=0;p.span=0
 if(g){p.u=0;setStyle(p,g.k,g.side)}
 else if(p===a&&touch&&!touch.done)p.held=.25 // le doigt est encore posé : l'élan attend de savoir
}
fight.call=(k,side=0)=>{
 if(roam?.active||paused||closing>0||ended||a.carry||a.air||['hold','held','fall'].includes(a.k)||wire&&t<wire.hold||pointerGuard())return
 // Le coup vient de partir : son élan se transforme.
 if(a.k==='hit'&&!a.done&&!armless(a)&&(a.held||!a.geste&&a.u<.27)){setStyle(a,k,side);return}
 a.next={k,side}
 if(!a.k)act(a,'hit');else buffered={key:'hit',until:t+.74}
}
// Le doigt sur Frappe : bref, il touche ; il glisse d'un quart de bouton, il choisit ; il reste, il appuie.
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
 // Esquive pendant l'élan : le coup retenu est rangé.
 cancel(){if(a.k!=='hit'||!a.held||a.geste!=='appuye')return false;Object.assign(a,{k:'',u:0,held:0,charge:0});act(a,'evade');return true}
}
fight.label=()=>armless(a)?'Tête':a.k==='hit'&&a.geste?a.geste==='appuye'?masters[a.weapon].name:gestes[a.geste].name:''
function holdStrike(p,d){
 p.span=(p.span||0)+(p.u>=p.held-.001?d:0)
 const far=wire&&p===b,down=p===a?!!touch&&!touch.done:far?!!wire.held:t<p.letGo
 if(!p.geste){if(!down)p.held=0;else if(p.span>.12)setStyle(p,'appuye',0);return}
 p.dir=angle(p,other(p));if(p.u<p.held-.001)return
 const plein=fight.fonce?.(p)??1;p.charge=min(clamp(p.span/.85),plein);if(down&&p.span<(plein<1?.85*plein+.35:1.5))return // à bout, on ne tient pas l'arme levée longtemps : elle retombe d'elle-même
 if(far&&wire.charge>=0)p.charge=wire.charge
 p.held=0;foley(1700,240,.2,.2+.16*p.charge);signal('release',{p})
}
// ---- Poses clés ---------------------------------------------------------------------------------
// Repère du chevalier : x à droite, y en haut, z derrière lui. p et r déplacent et tournent le buste ; a et b placent les mains,
// d oriente la lame, q couche (0) ou dresse (1) son tranchant, s déplace les pieds, o fait tourner le corps, g rapproche la lame du sol.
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
 // La lance plonge par-dessus l'épaule, pointe en avant.
 pique:film([.18,{p:[0,-.04,.05],r:[.08,-.4,0],a:[-.48,.42,-.56],b:[.66,.66,.06],d:[.02,.12,-.99],q:.5}],[.42,{p:[0,.05,.07],r:[.22,-.4,0],a:[-.5,.55,-.6],b:[.62,1,.12],d:[-.06,-.12,-.99],s:[0,.1,0,.18]}],[.53,{p:[0,-.1,-.26],r:[-.4,.2,0],a:[-.62,.2,-.1],b:[.24,.74,-.84],d:[-.03,-.24,-.97],s:[0,.22,.03,-.34]},1],[.64,{p:[0,-.16,-.28],r:[-.5,.24,0],b:[.2,.52,-.86],d:[-.02,-.38,-.92],g:.05}],[.8,{p:[0,-.12,-.18],r:[-.34,.1,0],b:[.3,.4,-.72],d:[.05,-.2,-.98]}]),
 // À mains nues.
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
// Garde l'image affichée au moment de changer de geste : la suivante s'y fond en un dixième de seconde.
function keepPose(p){if(!p.seen9)return;p.from9??={A:V(),B:V(),D:V()};for(const k of 'ABD')p.from9[k].copy(p.seen9[k]);p.melt=1}
function keyPose(p){
 const keys=filmOf(p),o=reel9,u=p.u;let i=1;while(i<keys.length-1&&u>keys[i].u)i++
 const k=keys[i-1],q=keys[i],s=clamp((u-k.u)/(q.u-k.u)),e=q.fast?s*s*(1.6-.6*s):ease(s),m=n=>mix(k[n][0],q[n][0],e),v=(n,out)=>out.set(mix(k[n][0],q[n][0],e),mix(k[n][1],q[n][1],e),mix(k[n][2],q[n][2],e))
 v('p',o.pos);v('r',o.rot);v('a',o.A);v('b',o.B);v('d',o.D).normalize();for(let j=0;j<4;j++)o.feet[j]=mix(k.s[j],q.s[j],e)
 o.tour=m('o');o.gap=m('g');o.sweep=m('w');o.w=min(1,u/.1)*min(1,(1-u)/.12)
 // La lame retenue vibre : l'effort se voit.
 if(p.held&&p.geste==='appuye'){const z=.012*(.4+p.charge);o.B.x+=z*sin(t*61);o.B.y+=z*sin(t*73);o.pos.y-=.03*p.charge;o.rot.y*=1+.12*p.charge}
 p.seen9??={A:V(),B:V(),D:V()}
 if(p.melt>0&&p.from9){const f=ease(p.melt);o.A.lerp(p.from9.A,f);o.B.lerp(p.from9.B,f);o.D.lerp(p.from9.D,f).normalize()}
 for(const n of 'ABD')p.seen9[n].copy(o[n])
 const lie=m('q');o.E.set(-o.D.z*(1-lie),-o.D.z*lie,o.D.x*(1-lie)+o.D.y*lie)
 if(p.gaucher){o.D.x*=-1;o.E.x*=-1;const [x,z,X,Z]=o.feet;o.feet[0]=-X;o.feet[1]=Z;o.feet[2]=-x;o.feet[3]=z;o.tour*=-1}
 spin9(o.D,p.h+o.tour);spin9(o.E,p.h+o.tour);return o
}
// ---- Le rival ------------------------------------------------------------------------------------
// Il varie, il vise ce qui est à découvert, et chaque champion a ses coups favoris.
let rivalHeat=1.1,rivalWise=.24 // rivalWise : il protège mieux son bras d'arme quand le même revers revient sans cesse
const tastes={axe:{appuye:1.6,plongeant:1.3},spear:{appuye:2,revers:.6},hammer:{appuye:3.4,plongeant:1.2},sun:{appuye:1.4},sword:{},hands:{revers:1.3}}
function rivalStyle(p,q){
 const taste={...tastes[p.weapon],...manner?.gout},m=(manner?.wit??(skill<.5?.25:.7)),c=q.corps,w={'':3.6,plongeant:.85*m,fauche:.7*m,revers1:.55*m,revers2:.55*m,appuye:.62*m}
 for(const k in taste)if(k==='revers'){w.revers1*=taste[k];w.revers2*=taste[k]}else w[k]*=taste[k]
 if(q.guarding){w.appuye*=2;w.plongeant*=1.7}
 // Un gros coup se place quand l'autre ne frappe pas : sous une pluie de coups, il répond vite.
 const hot=q.k==='hit'||t-(q.lastStrike??-9)<rivalHeat;if(hot){w.plongeant*=.22;w.appuye*=.22;w.fauche*=.5;w.revers1*=.5;w.revers2*=.5}else if(q.k==='hurt'){w.plongeant*=1.8;w.appuye*=1.4}
 if(q.k==='rush')w.fauche*=2.4;if(q.k==='evade'){w.revers1*=2;w.revers2*=2}
 // Ce qu'il ne peut plus payer, il l'évite, d'autant mieux qu'il est aguerri : un écuyer s'essouffle tout seul.
 if(energie.on)for(const k in w)if(prixDe(p,'hit',k.startsWith('revers')?'revers':k,.4)>p.tenue)w[k]*=1-min(.94,.95*skill)
 // Un membre déjà entaillé attire ses coups.
 if(c){w.revers2*=1+.9*c.coups.brasD;w.revers1*=1+.9*c.coups.brasG;w.fauche*=1+.7*max(c.coups.jambeG,c.coups.jambeD);if(c.fer.tete<=0)w.plongeant*=1.5}
 let r=Math.random()*Object.values(w).reduce((s,x)=>s+x,0);for(const k in w)if((r-=w[k])<0){
  if(!k)return null
  if(k==='appuye')p.letGo=t+weaponStats[p.weapon].duration*gestes.appuye.d*.3+(.18+.55*Math.random())*(manner?.calm||1)
  return k==='revers1'?{k:'revers',side:1}:k==='revers2'?{k:'revers',side:-1}:{k}
 }
 return null
}
// Contre un geste long, il ne parie pas au départ : il regarde la lame, et répond juste avant le contact.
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
 // Un geste répété finit par être lu, et paré au dernier moment.
 if(!slam&&rivalPlan?.(p,q,'defend')==='parry'){p.sharp=true;p.guardUntil=t+.3;p.wait=.16;return true}
 const sure=([.14,.32,.55,.72][min(3,p.pressure)]+(chain>2&&q.geste==='revers'&&q.cote<0?rivalWise:0))*skill*(manner?.guard??1);if(Math.random()>=sure)return false
 if(slam||armless(p)){p.orbit=Math.random()<.5?-1:1;act(p,'evade');p.wait=.06;return false}
 p.guardUntil=t+.42;p.wait=.16;return true
}
// ---- Horloge, annonce et duel en direct ----------------------------------------------------------
let glint=null
if(!R.software){glint=new T.Sprite(new T.SpriteMaterial({map:softDot(),color:0xfff3c4,transparent:true,depthTest:false,depthWrite:false,blending:T.AdditiveBlending}));glint.visible=false;glint.renderOrder=5;world.add(glint)}
// Tache douce, blanche au centre : sert au repère de visée, aux éclats de lame et aux armes posées.
function softDot(){const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d'),r=g.createRadialGradient(32,32,1,32,32,31);r.addColorStop(0,'#fff');r.addColorStop(.3,'#fffd');r.addColorStop(.55,'#fff5');r.addColorStop(1,'#fff0');g.fillStyle=r;g.fillRect(0,0,64,64);return softDot.map??=new T.CanvasTexture(c)}
// Varier paie : la série que le rival apprend à parer ne compte que les coups identiques.
let lastStyle='',serial=0
listeners.push((name,e)=>{
 // plain : une frappe simple, qui peut encore se transformer sous le doigt.
 if(name==='act'&&e.p===a&&e.k==='hit'){serial=chain;const k=a.geste||'';if(k!==lastStyle)chain=1;if(k)lastStyle=k;else a.plain=true}
 if(name==='style'&&e.p===a&&a.plain){a.plain=false;chain=e.k===lastStyle?serial:1;lastStyle=e.k}
 if(name==='tick'&&a.plain&&a.k!=='hit'){a.plain=false;lastStyle=''}
 if(name==='round'||name==='town'){lastStyle='';touch=null;for(const p of fighters)Object.assign(p,{next:null,held:0,charge:0,geste:null,melt:0,letGo:0,read:0,saw:0,swept:0})}
 if(name==='tick'){
  for(const p of fighters){if(p.melt>0)p.melt=max(0,p.melt-e.d/.1);if(p.k==='hit'&&p.held)holdStrike(p,e.d);else if(p.k!=='hit'){p.held=0;p.charge=0}}
  // Un éclat au bout de la lame, au sommet de l'élan : le signal qu'un gros coup va tomber.
  if(glint){const p=[b,a].find(p=>p.k==='hit'&&(p.geste==='plongeant'&&p.u>.3&&p.u<.46||p.geste==='appuye'&&p.u>.24&&(p.held||p.u<.36))&&p.sword.visible);glint.visible=!!p
   if(p){const s=p.held?.3+.5*p.charge+.05*sin(t*40):.55*sin(PI*clamp((p.u-.3)/.16));p.sword.localToWorld(glint.position.set(0,0,-({spear:2,hammer:1,axe:1.1}[p.weapon]||1.3)));glint.scale.setScalar(max(.01,s));glint.material.color.setHex(p.held&&p.charge>=1?0xffb23c:0xfff3c4)}}
 }
})
// L'autre appareil apprend le geste par un nombre, signé selon le côté, et sait si la lame est encore retenue.
tells.push(o=>{o.m=a.k==='hit'?styles.indexOf(a.geste||'')*(a.cote<0?-1:1):0;o.i=a.held&&a.geste?-1:Math.round((a.charge||0)*10)})
hears.push((d,w)=>{
 const k=styles[abs(d.m)|0];w.held=d.i===-1;w.charge=finite(d.i,10)&&d.i>=0?d.i/10:-1
 if(d.k!=='hit'||!k||k==='tete')return
 const side=d.m<0?-1:1;if(d.c!==w.c)b.next={k,side};else if(b.k==='hit'&&!b.done&&b.geste!==k)setStyle(b,k,side)
})
// ---- Se faire connaître --------------------------------------------------------------------------
// Une nouveauté se présente d'une phrase, dans un moment calme, deux fois au plus. Elle se tait dès qu'elle a servi.
const hints=[['geste','Glisse depuis Frappe : d’autres coups']],met9=keep.get('appris',{});let hintIn=0
const learn9=(k,n=2)=>{if((met9[k]||0)<n){met9[k]=n;keep.set('appris',met9)}}
listeners.push((name,e)=>{
 if(name==='style'&&e.p===a)learn9('geste')
 if(name==='round')hintIn=2
 if(name!=='tick'||hintIn<=0||(hintIn-=e.d)>0||roam.active||wire||school||closing>0||ended)return
 if(msg>0||a.k){hintIn=.4;return}
 const seen=h=>met9[h[0]]||0,h=hints.filter(h=>seen(h)<2).sort((x,y)=>seen(x)-seen(y))[0]
 if(h){learn9(h[0],seen(h)+1);say(h[1],2.8);hintIn=12}
})
//@@ blessures.js
'use strict'
// Les blessures. Un coup touche une zone, selon le geste et le côté d'où il vient.
//  1. L'armure encaisse tant qu'elle tient. Chaque pièce a sa tenue, comptée en coups d'épée.
//  2. Une zone nue ne craint que les lames : épée, lame solaire, hache. Au troisième coup de lame sur le même membre, il est perdu,
//     y compris quand on pare avec les bras nus. Pieds, poings, marteau, lance et tonneaux ne tranchent jamais.
//  3. La lance fait saigner : 1 PV toutes les sept secondes, jamais le dernier. Trois secondes de garde arrêtent le sang.
// Tout revient à la manche suivante. En direct, chaque appareil tient le compte de son propre chevalier et le raconte à l'autre.
const places={tete:{name:'Tête',fer:5,y:1.66},torse:{name:'Torse',fer:6,y:1.2},brasG:{name:'Bras gauche',fer:3,y:1.14},brasD:{name:'Bras droit',fer:3,y:1.14},jambeG:{name:'Jambe gauche',fer:3,y:.44},jambeD:{name:'Jambe droite',fer:3,y:.44}}
const spots9=Object.keys(places),members=spots9.slice(2)
const toll={hands:.25,sword:1,sun:1.3,spear:.8,axe:1.5,hammer:2.5},blades=new Set(['sword','sun','axe']),blunt={kick:.4,rush:.5,slam:.7,barrel:1.4,onde:1.1,lutte:2.3}
const bleedEvery=7,bandage=3
let gore=keep.get('sang',true)!==false // l'option du menu : couper le sang et les membres perdus
const hasShield=p=>p.ecu??p.armed
const newBody=p=>({fer:Object.fromEntries(spots9.map(z=>[z,p.outfit==='armure'?places[z].fer:0])),coups:Object.fromEntries(spots9.map(z=>[z,0])),perdu:new Set(),jambe:0,sang:0,plaie:'torse',calme:0,gouttes:0,boite:0})
const armsLeft=p=>p.corps?2-p.corps.perdu.has('brasG')-p.corps.perdu.has('brasD'):2
// Rend un chevalier entier : armure, membres, écu, main droite.
function mend(p){p.corps=newBody(p);p.ecu=null;p.gaucher=false;p.sonne=0;p.daze=0;p.sure=0;p.hands[1].hand.add(p.sword);signal('mend',{p});showBody(p)}
// ---- Où tombe le coup ---------------------------------------------------------------------------
// cote : le côté d'où vient la lame, vu de celui qui frappe (1 à droite, -1 à gauche).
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
 // L'enchaînement fait le tour du corps : torse, bras, tête, torse, l'autre bras, jambe. Celui qui frappait a son bras d'arme devant lui.
 if(p.k==='hit'&&p.u<.56&&!p.corps?.perdu.has('brasD'))return 'brasD'
 const n=(q.act||0)%6;return n===1?side(turn,'bras'):n===2?'tete':n===4?side(-turn,'bras'):n===5?side(turn,'jambe'):'torse'
}
fight.spot=(p,q,kind,h)=>{
 const c=p.corps;if(!c||kind==='shove')return null
 let z=zoneHit(p,q,kind,h);if(c.perdu.has(z))z=z.startsWith('jambe')?z==='jambeG'?'jambeD':'jambeG':'torse'
 const nu=c.fer[z]<=0,sharp=kind==='hit'&&(blades.has(q.weapon)||q.weapon==='spear')
 return {z,nu,y:places[z].y,fx:kind==='rush'?'dust':!nu?'block':sharp&&gore?'blood':'mild'}
}
// Ce que coûte un coup bloqué : plus cher contre un gros geste, et sans bouclier.
fight.guard=(p,q,kind)=>(kind==='hit'&&q.k==='hit'&&q.geste?gestes[q.geste].guard*(q.geste==='appuye'?.75+.55*(q.charge||0):1):1)*(!p.corps||hasShield(p)?1:p.armed?1.35:1.15)
// ---- Encaisser ----------------------------------------------------------------------------------
const mine9=p=>!(wire&&p===b) // en direct, l'autre appareil décide pour son chevalier
function erode(p,z,load,info){
 const c=p.corps,was=c.fer[z];c.fer[z]=max(0,+(was-load).toFixed(2));if(c.fer[z]<.12)c.fer[z]=0
 signal('dent',{p,z,load,was,...info});if(!c.fer[z])signal('bare',{p,z,...info})
}
function gash(p,z,info={}){
 const c=p.corps;if(c.perdu.has(z))return
 const limb=members.includes(z),leg=z.startsWith('jambe'),spared=!limb||leg&&!!c.jambe // une seule jambe se perd
 c.coups[z]=min(spared?2:3,c.coups[z]+1);signal('cut',{p,z,n:c.coups[z],...info})
 if(z==='tete')p.daze=max(p.daze||0,.6)
 if(!spared&&c.coups[z]>=3)sever(p,z,info)
 else if(limb&&!spared&&c.coups[z]===2)say(p===a?places[z].name+' : plus qu’un coup':'Encore un coup sur '+(leg?'cette jambe':'ce bras')+' !',1.2)
}
function sever(p,z,info={}){
 const c=p.corps;c.perdu.add(z)
 if(z==='jambeG')c.jambe=-1;if(z==='jambeD')c.jambe=1
 // Une main perdue lâche ce qu'elle tenait.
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
 // Un revers sur le bras d'arme, juste avant que son coup ne parte, fait lâcher l'arme : c'est un contre, pas une habitude.
 if(info.geste==='revers'&&z==='brasD'&&p.k==='hit'&&!p.done&&p.u<.42&&!p.gaucher)disarm(p,h)
}
function disarm(p,h){if(!p.armed||t<(p.sure||0)||!mine9(p)||!fight.unhand)return;p.sure=t+18;fight.unhand(p,h,4.2);say(p===a?'Désarmé ! Ramasse ton arme':'Désarmé !',1.5);signal('disarm',{p})}
// Ce qu'un corps diminué ne peut plus faire. ask : c'est le joueur qui demande, on lui répond.
fight.able=(p,k,ask)=>{
 const c=p.corps;if(!c||!c.perdu.size)return true
 const n=armsLeft(p),ok=k==='kick'?!c.jambe:['pickup','grip','throw'].includes(k)?n===2:['loot','guard'].includes(k)?n>0:true
 if(!ok&&ask&&p===a)say(k==='kick'?'Pas sur une seule jambe':'Il faut deux bras',.9)
 return ok
}
fight.pace=p=>{const c=p.corps;return !c?1:c.jambe?.64:c.boite>t?.74:1}
// Le rival blessé recule derrière son écu pour arrêter le sang, si on lui en laisse le temps.
fight.tend=(p,q,L)=>!!p.corps?.sang&&L>2.9&&q.k!=='rush'&&!p.quest9&&p.tenue>.45&&armsLeft(p)>0
// ---- Horloge du sang ----------------------------------------------------------------------------
function bleedStep(p,d){
 const c=p.corps;if(!c?.sang)return
 if(p.guarding){c.calme+=d;if(c.calme>=bandage){c.sang=0;c.calme=0;signal('bleed',{p,on:false});say(p===a?'Le sang s’arrête':'Il a pansé sa plaie',1.2);return}}else c.calme=max(0,c.calme-d*.6)
 if(t<c.sang||closing)return
 c.sang=t+bleedEvery;c.gouttes++;if(p.hp>1)p.hp--;signal('drip',{p,z:c.plaie})
}
// ---- Silhouettes sous les barres de vie ----------------------------------------------------------
// La tienne se lit de dos, celle du rival de face : ce que tu vises à gauche est dessiné à gauche.
const vues14={a:new Float64Array(6).fill(-9),b:new Float64Array(6).fill(-9)} // ce que la silhouette montre déjà, une zone par case : perdue, ce qu'il reste de fer, ou le nombre de plaies
function showBody(p){
 const c=p.corps,k=p===a?'a':p===b?'b':'';if(!c||!k)return
 const V9=vues14[k];for(let i=0;i<6;i++){const z=spots9[i],e14=c.perdu.size&&c.perdu.has(z)?-1:c.fer[z]>0?100+c.fer[z]:c.coups[z];if(V9[i]===e14)continue;V9[i]=e14
  const f=c.fer[z]/places[z].fer,s=c.perdu.has(z)?'gone':f>.67?'full':f>.34?'worn':f>0?'loose':'bare n'+c.coups[z];const key=k+z;if(showBody[key]===s)continue;showBody[key]=s;$('#'+k+z)?.setAttribute('class',s)}
 const s=c.sang?'on':'';if(showBody[k]!==s){showBody[k]=s;$('#'+k+'drop')?.setAttribute('class',s)}
}
// ---- À l'écoute du combat ------------------------------------------------------------------------
listeners.push((name,e)=>{
 if(name==='round'||name==='town'&&e.open)for(const p of fighters)mend(p)
 else if(name==='revive'){mend(e.p);if(e.p.gear&&!e.p.armed)equip(e.p,e.p===a?purse.worn.arme:'sword')}
 else if(name==='tick'){for(const p of fighters)if(p.corps){if(mine9(p))bleedStep(p,e.d);showBody(p)}}
 else if(name==='hit'&&e.spot&&mine9(e.p)&&e.p.corps&&e.p.hp>0)takeHit(e.p,e.q,e.kind,e.spot.z,e.h)
 else if(name==='guard'&&mine9(e.p)&&e.p.corps&&(e.kind==='hit'||e.kind==='onde')){
  const {p,q,h}=e,info={q,kind:e.kind,h,weapon:q.weapon,geste:q.geste,cote:q.cote||(q.second?-1:1)}
  if(hasShield(p))signal('dent',{p,z:'ecu',load:toll[q.weapon],...info})
  else if(!p.armed&&e.kind==='hit'){
   // Parade à bras nus : le bras de garde prend la lame. Toujours le même, sauf si un revers cherche l'autre.
   const c=p.corps,lead=c.perdu.has('brasG')?'brasD':'brasG',aimed=q.geste==='revers'?zoneHit(p,q,'hit',h):lead,z=c.perdu.has(aimed)?lead:aimed
   if(c.fer[z]>0)erode(p,z,toll[q.weapon]*.8,info);else if(blades.has(q.weapon))gash(p,z,{...info,parade:true})
  }
 }
 // Au tapis : le heaume roule la première fois, le plastron cède la deuxième. On se relève à découvert.
 else if(name==='tapis'&&mine9(e.p)&&e.p.corps&&e.p.outfit==='armure'){const z=e.n===1?'tete':'torse';if(e.p.corps.fer[z]>0)erode(e.p,z,99,{q:other(e.p),kind:'sol',h:e.p.dir,weapon:'barrel',geste:null,cote:e.p.spin||1})}
 // Parade parfaite contre un gros coup : l'arme du frappeur s'envole.
 else if(name==='style'){if(e.k==='plongeant'||e.k==='appuye')e.p.heavy=t}
 else if(name==='parry'&&t-(e.q.heavy??-9)<1.9){e.q.heavy=-9;if(mine9(e.q))disarm(e.q,e.p.h)}
 else if(name==='take'){
  // Ramasser d'une seule main : la gauche lâche l'écu si la droite manque.
  const {p}=e,c=p.corps;if(!c)return
  if(c.perdu.has('brasD')){if(hasShield(p)&&p.ecu)signal('shield',{p,h:p.h});p.gaucher=true;p.ecu=false;p.hands[0].hand.add(p.sword)}
  else if(p.ecu)p.ecu=c.perdu.has('brasG')?false:null
 }
})
// ---- Duel en direct : l'état du corps tient en quinze signes ---------------------------------------
const bodyCode=(c,p)=>spots9.map(z=>Math.ceil(9*c.fer[z]/places[z].fer)).join('')+spots9.map(z=>c.coups[z]).join('')+members.reduce((n,z,i)=>n|(c.perdu.has(z)?1<<i:0),0).toString(16)+(c.sang?1:0)+(hasShield(p)?1:0)
tells.push(o=>{if(a.corps){o.u=bodyCode(a.corps,a);o.v=a.corps.gouttes}})
hears.push((d,w)=>{
 const c=b.corps;if(!c||typeof d.u!=='string'||!/^[0-9]{6}[0-3]{6}[0-9a-f][01]{2}$/.test(d.u))return
 if(finite(d.v,999)&&d.v>c.gouttes){w.bled=d.v-c.gouttes;c.gouttes=d.v;signal('drip',{p:b,z:c.plaie})}
 if(d.u===w.body)return;w.body=d.u
 const info={q:a,kind:'hit',h:finite(d.r,99)?d.r:b.h,weapon:a.weapon,geste:a.geste,cote:a.cote||1},lost=parseInt(d.u[12],16)
 spots9.forEach((z,i)=>{const f=+d.u[i]/9*places[z].fer,was=c.fer[z],n=+d.u[6+i];if(f<was-.01){c.fer[z]=f;c.plaie=z;signal('dent',{p:b,z,load:was-f,was,...info});if(!f)signal('bare',{p:b,z,...info})}else c.fer[z]=f;if(n>c.coups[z]){c.coups[z]=n;signal('cut',{p:b,z,n,...info})}else c.coups[z]=n})
 members.forEach((z,i)=>{if(lost&1<<i&&!c.perdu.has(z)){c.perdu.add(z);if(z==='jambeG')c.jambe=-1;if(z==='jambeD')c.jambe=1;signal('lost',{p:b,z,...info});say(places[z].name+(gore?z.startsWith('jambe')?' perdue !':' perdu !':' hors de combat !'),1.6)}})
 // Main droite perdue, l'arme passe à gauche ; l'écu peut rester sans arme.
 const left=c.perdu.has('brasD')&&d.w!=='hands';if(left!==!!b.gaucher){b.gaucher=left;b.hands[left?0:1].hand.add(b.sword)}b.ecu=d.u[14]==='1'
 const bleeding=d.u[13]==='1';if(bleeding!==!!c.sang){c.sang=bleeding?1e9:0;signal('bleed',{p:b,on:bleeding})}
})
// ---- L'option ------------------------------------------------------------------------------------
// Éteinte : ni sang ni coupure. Un membre « perdu » reste en place, bandé, et ne sert plus. Les règles ne changent pas.
function setGore(on){gore=!!on;keep.set('sang',gore);signal('gore',{on:gore})}
{const o=$('#gore');if(o){o.checked=gore;o.onchange=()=>setGore(o.checked)}}
//@@
