// Les Heaumes : 23 scripts du jeu réunis en un fichier, chacun après sa marque. depart.js les lance un par un, dans l’ordre.
//@@ foulees.js
'use strict'
// Les foulées. La neige garde les pas : bottes, sabots, pattes, boules qui s'écrasent. Une carte de quarante mètres suit le promeneur ;
// un octet par point : 128 est la neige intacte, au-dessus c'est creux, en dessous c'est le bourrelet que le pied a poussé.
// Quand la carte avance, seules les cases neuves sont écrites ; quand il neige, les creux se comblent, case après case.
const foulees12={cote:40,k:32,case:4,octets:null,carte:null,centre:null,passants:[],sales:new Set(),neuves:new Set()}
if(layered){
 const F=foulees12,N=F.cote*F.k,C=F.case*F.k,Q9=32,nc=F.cote/F.case,nq=N/Q9,D=F.octets=new Uint8Array(N*N).fill(128)
 const carte=F.carte=new T.DataTexture(D,N,N,T.RedFormat,T.UnsignedByteType);carte.wrapS=carte.wrapT=T.RepeatWrapping;carte.minFilter=carte.magFilter=T.LinearFilter;carte.unpackAlignment=1;carte.needsUpdate=true
 airs.uTrace12.value=carte
 const grande=new T.DataTexture(new Uint8Array(C*C),C,C,T.RedFormat,T.UnsignedByteType),petite=new T.DataTexture(new Uint8Array(Q9*Q9),Q9,Q9,T.RedFormat,T.UnsignedByteType),coin=new T.Vector2();for(const q of [grande,petite])q.unpackAlignment=1
 const envoie=(x,y,n,q)=>{const d=q.image.data;for(let j=0;j<n;j++)d.set(D.subarray((y+j)*N+x,(y+j)*N+x+n),j*n);R.copyTextureToTexture?.(coin.set(x,y),q,carte)},mod=(i,n)=>((i%n)+n)%n
 // ---- Une empreinte ---------------------------------------------------------------------------------
 // d : distance au bord de la forme (1 au bord). La semelle a une pointe et un talon ; le sabot, un arc ouvert vers l'arrière.
 const formes={
  pied:{L:.150,W:.078,d:(u,v)=>min(hypot((u-.22)/.74,v/(1-.10*u)),hypot((u+.66)/.36,v/.80))},
  sabot:{L:.075,W:.070,d:(u,v)=>{const r=hypot(u,v);return abs(r-.68)/.34+(u<-.55?(-.55-u)*3:0)}},
  patte:{L:.045,W:.040,d:(u,v)=>min(hypot((u+.35)/.55,v/.62),hypot((u-.55)/.32,(v-.5)/.30),hypot((u-.70)/.32,v/.28),hypot((u-.55)/.32,(v+.5)/.30))},
  boule:{L:.17,W:.17,d:(u,v)=>hypot(u,v)*(1+.16*sin(atan2(u,v)*7))}
 }
 F.marque=(x,z,h,forme='pied',force=1,ecran=true)=>{
  const f=formes[forme],k=F.k,R9=max(f.L,f.W)*1.75,s=sin(h),c=cos(h),x0=Math.floor((x-R9)*k),x1=Math.ceil((x+R9)*k),z0=Math.floor((z-R9)*k),z1=Math.ceil((z+R9)*k)
  if(F.centre&&(abs(x-F.centre.x)>F.cote/2-.5||abs(z-F.centre.z)>F.cote/2-.5))return
  for(let j=z0;j<=z1;j++){const J=mod(j,N);for(let i=x0;i<=x1;i++){const dx=(i+.5)/k-x,dz=(j+.5)/k-z,d=f.d((dx*s+dz*c)/f.L,(dx*c-dz*s)/f.W);if(d>1.7)continue
   const o=J*N+mod(i,N),creux=1-ease((d-.70)/.44),bord=ease((d-1)/.22)*(1-ease((d-1.22)/.46));D[o]=creux>.02?max(D[o],128+127*force*creux):D[o]<=130?min(D[o],128-64*force*bord):D[o]}}
  if(ecran)for(let j=Math.floor(z0/Q9);j<=Math.floor(z1/Q9);j++)for(let i=Math.floor(x0/Q9);i<=Math.floor(x1/Q9);i++)F.sales.add(mod(j,nq)*nq+mod(i,nq))
 }
 // ---- Les allées et venues d'avant ton arrivée ---------------------------------------------------------
 // Des chemins d'une porte à l'autre, toujours les mêmes : la place n'est jamais une page blanche.
 let anciens=null;const bande=[] // les cases neuves dont les vieilles traces attendent leur tour
 function preparer(){
  anciens=new Map();const r=dice(2412),buts=[...doors.map(d=>[d.x??d[0],d.z??d[1]]),[0,63],[3.4,69],[-3.4,65.6],[-5,60.4],[1.2,71.6],[-8,72],[6,72.4],[0,52],[0,45],[0,38],[15,67],[-16,67],[-22,67]].filter(p=>Number.isFinite(p[0])&&Number.isFinite(p[1])&&p[1]>31&&p[1]<92&&abs(p[0])<30)
  const pose=(x,z,h,forme,f)=>{const k=Math.floor(x/F.case)+','+Math.floor(z/F.case);let L=anciens.get(k);if(!L)anciens.set(k,L=[]);L.push([x,z,h,forme,f])}
  for(let n=0;n<96;n++){const A9=buts[r()*buts.length|0],B9=buts[r()*buts.length|0],L=hypot(B9[0]-A9[0],B9[1]-A9[1]);if(L<4||L>34)continue
   const w=r(-1.6,1.6),bete=n%11===7,pas=bete?.62:r(.34,.42),h0=atan2(B9[0]-A9[0],B9[1]-A9[1]),f=r(.45,.95),m=Math.floor(L/pas);let x=A9[0],z=A9[1]
   for(let i=0;i<m;i++){const u=i/m,v=u+.02,P=u=>{const X=mix(A9[0],B9[0],u)+cos(h0)*w*sin(PI*u),Z=mix(A9[1],B9[1],u)-sin(h0)*w*sin(PI*u),q=hypot(X,Z-67),e=q<4.3?4.3/max(q,.1):1;return [X*e,67+(Z-67)*e]},[X,Z]=P(u),[X1,Z1]=P(v),h=atan2(X1-X,Z1-Z),c=(i&1?1:-1)*(bete?.10:.085);x=X+cos(h)*c;z=Z-sin(h)*c;pose(x,z,h+(i&1?.12:-.12)+r(-.08,.08),bete?'sabot':'pied',f*r(.75,1))
    if(bete)pose(x-sin(h)*.34,z-cos(h)*.34,h,'sabot',f)}}
  for(let n=0;n<26;n++){let x=r(-13,13),z=r(55,80),h=r(tau);for(let i=0,m=r(9,30);i<m;i++){h+=r(-.22,.22);x+=sin(h)*.13;z+=cos(h)*.13;if(hypot(x,z-67)>4)pose(x+cos(h)*(i&1?.04:-.04),z-sin(h)*(i&1?.04:-.04),h,'patte',.8)}}
 }
 // ---- La fenêtre avance --------------------------------------------------------------------------------
 F.suivre=(x,z)=>{
  const X=Math.round(x/F.case)*F.case,Z=Math.round(z/F.case)*F.case,c=F.centre;if(c&&c.x===X&&c.z===Z)return;if(!anciens)preparer()
  const avant=c;F.centre={x:X,z:Z};airs.uFoulee12.value.set(X,Z,1/F.cote,1);const i0=X/F.case-nc/2,j0=Z/F.case-nc/2
  for(let j=j0;j<j0+nc;j++)for(let i=i0;i<i0+nc;i++){if(avant){const a0=avant.x/F.case-nc/2,b0=avant.z/F.case-nc/2;if(i>=a0&&i<a0+nc&&j>=b0&&j<b0+nc)continue}
   const x0=mod(i,nc)*C,y0=mod(j,nc)*C;for(let y=0;y<C;y++)D.fill(128,(y0+y)*N+x0,(y0+y)*N+x0+C);F.neuves.add(mod(j,nc)*nc+mod(i,nc))}
  for(let j=j0;j<j0+nc;j++)for(let i=i0;i<i0+nc;i++){if(avant){const a0=avant.x/F.case-nc/2,b0=avant.z/F.case-nc/2;if(i>=a0&&i<a0+nc&&j>=b0&&j<b0+nc)continue}for(const L of [anciens.get(i+','+j)||[]])if(L.length){if(avant&&!F.presse)bande.push([i,j,L]);else for(const q of L)F.marque(...q,false)}}
  if(!avant||F.neuves.size>nc*4){carte.needsUpdate=true;F.neuves.clear();F.sales.clear()}
 }
 // ---- Qui marche ? --------------------------------------------------------------------------------------
 // Le chevalier pose le pied quand sa jambe touche terre ; les habitants et les bêtes laissent une trace à chaque longueur de pas.
 const suivi=new WeakMap(),chemine=(o,x,z,pas,ecart,forme,force)=>{let s=suivi.get(o);if(!s){suivi.set(o,s={x,z,g:1});return}const dx=x-s.x,dz=z-s.z,L=hypot(dx,dz);if(L>1.4){s.x=x;s.z=z;return}if(L<pas)return;const h=atan2(dx,dz);s.g=-s.g;s.x=x;s.z=z;F.marque(x+cos(h)*ecart*s.g,z-sin(h)*ecart*s.g,h+.12*s.g,forme,force)}
 let tour=0,reste=0
 F.avancer=d=>{
  const neige=saisons12.air;if(!roam.active||roomNow||neige.sol<.03){if(neige.sol<.03&&F.centre){F.centre=null;D.fill(128);carte.needsUpdate=true;airs.uFoulee12.value.w=0}return}
  F.suivre(here.x,here.z)
  for(const n of folk){if(n.absent||n.x<-60||abs(n.x-here.x)>19||abs(n.z-here.z)>19||n.haut>.1)continue;chemine(n,n.x,n.z,.36,.085,'pied',.85)}
  // Il neige : un creux sur cent se comble à chaque passage, une case à la fois.
  if(neige.neige>.1&&(reste-=d)<0){reste=.22;const i=tour%nc,j=(tour/nc|0)%nc;tour++;const x0=i*C,y0=j*C,k=.90;let vu=false;for(let y=y0;y<y0+C;y++)for(let o=y*N+x0,e=o+C;o<e;o++){const v=D[o];if(v!==128){D[o]=128+((v-128)*k|0);vu=true}}if(vu)F.neuves.add(j*nc+i)}
  // Une bande de quatre mètres porte des centaines de vieilles traces : une case par image, à vingt mètres du promeneur, là où l'œil ne va pas encore.
  for(let k=0;k<1&&bande.length;k++){const [i,j,L]=bande.shift(),c=F.centre,i0=c.x/F.case-nc/2,j0=c.z/F.case-nc/2;if(i<i0||i>=i0+nc||j<j0||j>=j0+nc)continue;for(const q of L)F.marque(...q,false);F.neuves.add(mod(j,nc)*nc+mod(i,nc))}
  // Deux grandes cases et huit petites par image, pas davantage.
  let g=2;for(const c of F.neuves){envoie(c%nc*C,(c/nc|0)*C,C,grande);F.neuves.delete(c);if(!--g)break}
  g=8;for(const c of F.sales){envoie(c%nq*Q9,(c/nq|0)*Q9,Q9,petite);F.sales.delete(c);if(!--g)break}
 }
 // Quatre fers, quatre arcs dans la neige.
 if(typeof hoofBeat==='function'){const h0=hoofBeat;hoofBeat=function(i,s){h0(i,s);const f=a.ride?.horse?.feet?.[i];if(f&&F.centre&&roam.active&&!roomNow&&saisons12.air.sol>.05){const q=toTown(f.x,f.z);F.marque(q.x,q.z,a.h-gateAngle,'sabot',1)}}}
 let avant=0
 listeners.push((name,e)=>{
  if(name==='step'&&roam.active&&!roomNow&&F.centre&&saisons12.air.sol>.05&&e?.p&&e.l){const p=e.p,l=e.l;if(!p.ride&&(p.y||0)<.1&&l.px!=null){const q=toTown(l.px,l.pz);F.marque(q.x,q.z,l.heading-gateAngle,'pied',1)}}
  if(name==='draw'){const n=horloge12(),d=clamp(n-avant,0,.1);avant=n;F.avancer(d)}
 })
}
// ---- La neige sous le pied ---------------------------------------------------------------------------
// Elle crisse : des milliers de cristaux qui cassent, puis le tassement, un grincement court. Sur la glace, la semelle claque clair. Le sabot, lui, s'étouffe.
{
 const {mouler,souffle,masse,al,choisir}=grenier,va=(k,e=.5)=>k*al(1-e,1+e)
 mouler('neigeT',.30,.040,8,x=>{masse(x,0,al(86,100),56,.022,va(.3));souffle(x,0,{a:al(.018,.040),d:al(.030,.055),lo:al(480,820),hi:al(2500,3900),k:va(2,.35),n:al(3400,6500)});souffle(x,al(.010,.032),{a:al(.028,.055),d:al(.020,.040),lo:al(300,480),hi:al(1150,1950),k:va(1.3,.5),rude:al(56,98)})})
 mouler('neigeP',.32,.034,8,x=>{souffle(x,0,{a:al(.016,.044),d:al(.032,.066),lo:al(700,1150),hi:al(2900,4700),k:va(1.7,.4),n:al(2400,5200)});souffle(x,al(.018,.05),{a:al(.02,.042),d:al(.018,.034),lo:al(420,660),hi:al(1450,2350),k:va(.9,.6),rude:al(68,122)})})
 sols9.neige={f:1.05,h:'neige'};sols9.glace={m:'dalle',f:.7,v:1.2,h:'glace'}
 // Où l'on foule la neige : dehors, à ciel ouvert, dès qu'elle tient. L'arène garde son sable.
 const sol=semelle.sol,sabot=semelle.sabot,tient=()=>saisons12.air.sol>.3&&roam?.active&&!roomNow
 semelle.sol=function(X,Z,salle=null){const r=sol.call(this,X,Z,salle);if(salle||!tient()||r.k==='creux'||r.echo)return r;const p=toTown(X,Z);if(!horsLice9(p))return r;const q=hypot(p.x-square.x,p.z-square.z),F=typeof fete12==='object'?fete12:null;return {...r,k:F?.on&&F.glace&&q>F.glace.r0&&q<F.glace.r1?'glace':'neige',k2:undefined,eau:0}}
 semelle.sabot=function(i,s){const o=sabot.call(this,i,s);if(o.sol==='neige'){const c=o.couches[0];o.mou=true;o.couches=[{...c,k:'sabotM',i:choisir('sabotM')},{k:'neigeP',i:choisir('neigeP'),g:c.g*.8,v:al(.86,1.05),q:.006}]}return o}
 // Ce que le pied soulève est blanc ; et par ce froid, chaque souffle se voit.
 if(typeof fumees==='object'&&fumees.poussiere){const leve=fumees.poussiere;fumees.poussiere=(x,y,z,o={})=>leve(x,y,z,o.teinte||!tient()?o:{...o,teinte:[.80,.86,.97]})
  const haleine=(x,y,z,h,k=1)=>{for(let i=0;i<2;i++)fumees.grain?.(0,x-sin(h)*.40*k,y,z-cos(h)*.40*k,al(.10,.17)*k,al(.13,.22),al(.9,1.5),-sin(h)*al(.18,.42),al(.05,.20),-cos(h)*al(.18,.42),[.88,.93,1],0)};let quand=0,rang=0
  listeners.push(name=>{if(name!=='draw'||t<quand&&t>quand-4||!tient()||R.software)return;quand=t+al(.45,.8);const L=folk.filter(n=>n.id&&!n.absent&&!n.dedans&&n.close<8&&n.x>-60);const k=rang++%(L.length+2);if(k>=L.length){if(k===L.length)haleine(a.x,a.floor+1.42,a.z,a.h);return}const n=L[k],w=toWorld(n.x,n.z);haleine(w.x,ground(n.x,n.z)+(n.haut||0)+1.28*n.size,w.z,n.h+gateAngle,n.size)})}
}
//@@ pluie.js
'use strict'
// Le ciel qui bouge : la pluie et ses éclaboussures, l'arc-en-ciel d'après, les feuilles que le vent emporte, la brume du matin au port,
// les bonnets et les écharpes de l'hiver, les parapluies et les capuches des jours de pluie. Rien n'est ajouté tant que le temps n'en demande pas.
const pluie12={gouttes:null,arc:null,coiffes:null,etoffes:null,tenue:''}
{
 const W=pluie12,A=saisons12.air
 // ---- L'ombre des nuages, le vent -------------------------------------------------------------------------
 airs.uNue12={value:0};airs.uVent12={value:ciel.commun.uVent.value}
 if(layered){
  const nue='if(uNue12>.004){float n12=uNue12*smoothstep(.46,.60,texture2D(VOILE,(vSol.xz-uVent12)*.0125).r);outgoingLight-=reflectedLight.directDiffuse*n12*.86;}\n',G=neige12.glsl
  G.nue=nue;G.outils+=' uniform vec2 uVent12;uniform float uNue12;\n';const p0=parements.assembler;parements.assembler=()=>{const o=p0();return {...o,eclat:nue.replace('VOILE','uVoile12')+o.eclat}}
  soilGLSL.head=soilGLSL.head.replace('uniform vec4 uCadre12,uEtat12;float neigeux=0.;','uniform vec4 uCadre12,uEtat12;uniform vec2 uVent12;uniform float uNue12;float neigeux=0.;');soilGLSL.air=nue.replace('VOILE','uVoile')+soilGLSL.air
  const s0=soilMaterial,mes=()=>Object.assign(soils.uniforms,{uNue12:airs.uNue12,uVent12:airs.uVent12});soilMaterial=function(...q){const m=s0(...q);mes();return m};if(soils.uniforms)mes()
 }
 // ---- Gouttes, éclaboussures, feuilles : un seul maillage de petites cartes ----------------------------------
 // sorte 0 : un trait de pluie ; 1 : la couronne qui saute là où la goutte touche, au sol ou sur un toit ; 2 : une feuille en plein vent.
 if(!R.software){
  const nG=950,nE=420,nF=90,n=nG+nE+nF,r=dice(3131),P=[],K9=[],I=[];for(let i=0;i<n;i++){const s=i<nG?0:i<nG+nE?1:2,q=[r(1),r(1),r(1)],o=s===0?i/nG:s===1?(i-nG)/nE:(i-nG-nE)/nF,g=r(1);for(const [u,v] of [[-1,-1],[1,-1],[1,1],[-1,1]]){P.push(...q);K9.push(u,v,s+o*.98,g)}const k=i*4;I.push(k,k+1,k+2,k,k+2,k+3)}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('carte',new T.Float32BufferAttribute(K9,4));g.setIndex(I)
  const u={uTime:airs.uTime,uNight:airs.uNight,uDusk:airs.uDusk,uGlow:airs.uGlow,uPlan:airs.uPlan,uCadre12:airs.uCadre12,uAbri12:airs.uAbri12,uLueur12:airs.uLueur12,force:{value:new T.Vector3()},boite:{value:new T.Vector3(20,9,20)},vent:{value:new T.Vector2()},devant:{value:0},roux:{value:1}}
  const m=new T.Mesh(g,new T.ShaderMaterial({transparent:true,depthWrite:false,side:T.DoubleSide,uniforms:u,
   vertexShader:`attribute vec4 carte;uniform sampler2D uAbri12,uLueur12;uniform vec4 uCadre12;uniform vec2 uPlan,vent;uniform vec3 force,boite;uniform float uTime,uNight,uDusk,uGlow,devant,roux;varying vec4 c;varying vec3 q;
   float abri(vec2 X,out float or){vec2 p=vec2(X.x*uPlan.x-X.y*uPlan.y,X.x*uPlan.y+X.y*uPlan.x),k=(p-uCadre12.xy)*uCadre12.zw;or=0.;if(uCadre12.z<=0.||k.x<0.||k.x>1.||k.y<0.||k.y>1.)return 0.;k.y=1.-k.y;or=textureLod(uLueur12,k,0.).r;or*=or*uGlow;float h=textureLod(uAbri12,k,0.).r;return h<-3.?(p.x>17.?-1.6*smoothstep(18.,29.2,p.x):0.):h;}
   void main(){float s=floor(carte.z),o=fract(carte.z)/.98,g=carte.w;gl_Position=vec4(2.,2.,2.,1.);c=vec4(0.);q=vec3(carte.xy,s);float or;vec3 coin=cameraPosition-boite*vec3(.5,.40,.5);
    if(s<.5){if(o>=force.x)return;vec3 v=vec3(vent.x,-8.6-2.*g,vent.y),p=position*boite+v*uTime;p=coin+mod(p-coin,boite);if(p.y<abri(p.xz,or))return;vec4 w=viewMatrix*vec4(p,1.),w2=viewMatrix*vec4(p-v*(.030+.012*g),1.);if(w.z>-.6||-w.z<devant)return;vec2 d=normalize(w2.xy-w.xy+1e-5),e=vec2(-d.y,d.x)*max(.0042,-w.z*.00055);vec4 f=mix(w,w2,carte.y*.5+.5);f.xy+=e*carte.x;gl_Position=projectionMatrix*f;
     vec3 j=mix(mix(vec3(.84,.90,.96),vec3(.86,.78,.82),uDusk*.6),vec3(.42,.52,.80),uNight);c=vec4(j+vec3(1.,.6,.25)*or*1.2,(.34+.22*g)*smoothstep(.6,2.2,-w.z)*(1.-smoothstep(boite.x*.32,boite.x*.5,length(p.xz-cameraPosition.xz))));}
    else if(s<1.5){if(o>=force.x)return;float T=.34+.16*g,k=floor(uTime/T+g*17.),a=fract(uTime/T+g*17.);vec2 X=fract(position.xz+vec2(k*.381,k*.617)+g*3.)*boite.xz;X=coin.xz+mod(X-coin.xz,boite.xz);float h=abri(X,or);vec3 p=vec3(X.x,h+.012+.05*a,X.y);vec4 w=viewMatrix*vec4(p,1.);if(w.z>-.8||-w.z<devant||p.y>cameraPosition.y+3.)return;float t=(.020+.050*a)*(.7+.6*g);w.xy+=carte.xy*vec2(t,t*.62);gl_Position=projectionMatrix*w;q.z=1.+a*.9;
     c=vec4(mix(vec3(.88,.93,.98),vec3(.46,.56,.84),uNight)+vec3(1.,.6,.25)*or,(1.-a)*.62*(1.-smoothstep(9.,16.,-w.z)));}
    else{if(o>=force.y)return;float v=1.6+1.8*g;vec3 p=position*boite*vec3(1.5,.62,1.5)+vec3(vent.x*v*uTime+sin(uTime*(1.1+g)+g*40.)*.7,sin(uTime*(1.7+g*1.3)+g*60.)*.55-uTime*.35,vent.y*v*uTime+cos(uTime*(1.3+g)+g*23.)*.7),L=boite*vec3(1.5,.62,1.5);vec3 b=cameraPosition-L*vec3(.5,.45,.5);p=b+mod(p-b,L);float h=abri(p.xz,or);if(p.y<h+.02){if(h>1.)return;p.y=h+.03+.05*g;}
     vec4 w=viewMatrix*vec4(p,1.);if(w.z>-.9||-w.z<devant)return;float a=uTime*(3.+4.*g)+g*50.,k=cos(a*1.3+g*9.);vec2 e=mat2(cos(a),sin(a),-sin(a),cos(a))*(carte.xy*vec2(.052,.034*max(.22,abs(k))));w.xy+=e*(.8+.6*g);gl_Position=projectionMatrix*w;vec3 t=g<.3?vec3(.78,.34,.10):g<.6?vec3(.88,.62,.16):g<.82?vec3(.55,.24,.10):vec3(.42,.52,.18);t=mix(vec3(.36,.52,.16),t,roux);c=vec4(t*(.62+.5*abs(k))*mix(1.,.34,uNight)*mix(vec3(1.),vec3(1.1,.86,.80),uDusk),smoothstep(.9,2.4,-w.z));}}`,
   fragmentShader:`varying vec4 c;varying vec3 q;void main(){float a;if(q.z<.5)a=(1.-q.x*q.x)*smoothstep(-1.,-.2,q.y)*smoothstep(1.,.5,q.y);else if(q.z<1.95){float d=length(q.xy),k=q.z-1.;a=smoothstep(.30,.10,abs(d-.62))*step(-.35,q.y)+.5*smoothstep(.35,.0,d)*(1.-k);}else{float d=abs(q.y)+q.x*q.x*.95;a=smoothstep(1.,.86,d);}a*=c.a;if(a<.012)discard;gl_FragColor=vec4(c.rgb,a);
    #include <colorspace_fragment>
   }`}));m.frustumCulled=false;m.renderOrder=6;m.visible=false;m.name='averse';world.add(m);W.gouttes=m
  W.tomber=()=>{const duel=!roam.active,dehors=!roomNow||roomNow.dehors,k=A.pluie*(duel?.5:1),mois=saisons12.maintenant().getMonth(),f=(duel?.25:1)*clamp((A.vent-.55)*2.4)*(1-A.sol);m.visible=dehors&&(k>.01||f>.02);if(!m.visible)return;u.force.value.set(k,f,0);u.roux.value=mois>7&&mois<11?1:.28;const w=.3+A.vent;u.vent.value.set(ciel.vent.x*.16*w,ciel.vent.z*.16*w);u.devant.value=duel?1.4+max(...[a,b].filter(p=>p?.root?.visible!==false).map(p=>hypot(p.x-camera.position.x,p.z-camera.position.z))):0}
  // ---- L'arc-en-ciel ------------------------------------------------------------------------------------------
  // Un grand demi-cercle au loin, du côté opposé au soleil, qui naît quand la pluie s'éloigne et s'efface en quelques minutes.
  const ga=new T.RingGeometry(.86,1,72,1,-.05,PI+.1),arc=new T.Mesh(ga,new T.ShaderMaterial({transparent:true,depthWrite:false,side:T.DoubleSide,blending:T.AdditiveBlending,uniforms:{force:{value:0}},vertexShader:'varying vec2 q;void main(){q=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
   fragmentShader:'varying vec2 q;uniform float force;void main(){float r=(length(q)-.86)/.14,x=1.-r;vec3 c=clamp(abs(fract(vec3(0.,.667,.333)+x*.80)*6.-3.)-1.,0.,1.);c=mix(c,vec3(1.),.24);float a=smoothstep(0.,.22,r)*smoothstep(1.,.80,r)*force*(.55+.45*smoothstep(0.,.5,q.y));gl_FragColor=vec4(c*a*.62,a);}'}))
  arc.name='arc12';arc.visible=false;arc.renderOrder=-7;arc.frustumCulled=false;world.add(arc);W.arc=arc
  W.courber=()=>{const f=A.arc*(1-(lens.night||0))*(1-.5*A.brume);arc.visible=f>.01&&!roomNow;if(!arc.visible)return;arc.material.uniforms.force.value=f;const s=ciel.commun.uSoleil.value,h=atan2(-s.x,-s.z),D=250;arc.position.set(camera.position.x+sin(h)*D,-46,camera.position.z+cos(h)*D);arc.rotation.y=h+PI;arc.scale.setScalar(150)}
 }else{W.tomber=()=>{};W.courber=()=>{}}
 // ---- Ce que portent les habitants ------------------------------------------------------------------------------
 // Deux maillages pour toute la ville : ce qui couvre la tête (bonnet l'hiver, capuche sous l'averse), ce qui se porte autour (écharpe, ou parapluie tenu à la main).
 const teintes=[0xc22a2f,0x2f6fb4,0x2f8f6a,0xe0a03a,0x7a3f8c,0xd0563c,0x3f7f8c,0xb5486a],place=new T.Matrix4(),local=new T.Matrix4(),couleur=new T.Color()
 const formes={
  bonnet:M=>{const c=0xffffff,b=0xf2e6d2,y=1.34;M.lathe(0,y+.045,.012,[[.262,0],[.296,.012],[.300,.062],[.286,.082],[.272,.100],[.262,.155],[.205,.232],[.110,.285],[.030,.302],[0,.303]],c,9,15,{sz:.98});M.lathe(0,y+.045,.012,[[.290,.006],[.306,.018],[.309,.062],[.290,.084]],b,9,15,{sz:.98});M.ball(0,y+.385,.012,.066,.060,.066,b,9,8,{bump:.22})},
  capuche:M=>{const y=1.34;M.lathe(0,y-.17,.02,[[.215,-.10],[.265,-.02],[.318,.10],[.325,.21],[.290,.33],[.190,.43],[.075,.485],[.02,.50]],0xffffff,9,16,{arc:PI*1.42,from:PI*.29,sz:1.05});M.lathe(0,y-.17,.02,[[.205,-.10],[.255,-.02],[.308,.10],[.315,.21],[.280,.33],[.180,.42]].reverse(),0x8a8078,9,16,{arc:PI*1.42,from:PI*.29,sz:1.05})},
  echarpe:M=>{M.lathe(0,1.0,0,[[.115,-.02],[.182,-.010],[.200,.028],[.186,.074],[.120,.092]],0xffffff,9,15,{sz:.94});for(const [k,x] of [[0,.055],[1,.105]]){M.strand([[x-.02,1.02,-.175],[x,.90,-.225],[x+.012,.76,-.243],[x+.006,.66,-.240]],()=>.040,k?0xf2e6d2:0xffffff,9,5,{flat:.32});for(let i=0;i<3;i++)M.box(x-.018+i*.018,.622,-.240,.009,.040,.010,0xf2e6d2,9)}},
  parapluie:M=>{ // toile cirée à huit pans, manche de frêne, pommeau de laiton : tenu à main droite
   const n=8,R9=.66;M.at(.30,.50,-.10,0,()=>{M.cyl(0,.62,0,.013,.013,1.52,0x8a5a34,3,6);M.ball(0,-.15,0,.026,.026,.026,0xb9803a,0,7);M.cyl(0,1.43,0,.006,.012,.10,0xb9803a,0,5);const P=[[.02,1.385],[R9*.40,1.335],[R9*.76,1.205],[R9,1.030]];for(const f of [1,-1])for(let i=0;i<n;i++){const a9=i*tau/n,b9=(i+1)*tau/n;M.color(f>0?(i%2?0xffffff:0xe6dcc8):0x9a8f84);const o=M.n;P.forEach(([r,y],j)=>{for(const u of [0,.5,1]){const h=mix(a9,b9,u),k=u===.5?.955:1,yy=y-(u===.5?.012*j:0);M.vert(sin(h)*r*k,yy-(f<0?.006:0),-cos(h)*r*k,f*sin(h)*.5,f,-f*cos(h)*.5,h*r,r,9,0,0,1)}});for(let j=0;j<3;j++)for(let u=0;u<2;u++){const q=o+j*3+u,p=q+3;f>0?(M.tri(q,p,q+1),M.tri(q+1,p,p+1)):(M.tri(q,q+1,p),M.tri(q+1,p+1,p))}}for(let i=0;i<n;i++){const h=i*tau/n;M.ball(sin(h)*R9,1.026,-cos(h)*R9,.012,.012,.012,0xb9803a,0,4)}})}}
 const maille={},prendre=k=>maille[k]??=(()=>{const M=new Mason();formes[k](M);return M.geometry()})()
 let tissu=null // leur propre matière : ces séries ont des couleurs, les autres (voiliers, tonneaux) n'en ont pas, et la matière commune changeait de programme de l'une à l'autre (programmes.js)
 const instances=k=>{const m=new T.InstancedMesh(prendre(k),tissu??=cityMaterial(),24);m.frustumCulled=false;m.castShadow=false;m.receiveShadow=true;m.count=0;m.setColorAt(0,couleur.setHex(0xffffff));town.add(m);m.userData.q='peuple';m.userData.sansAbri=true;return m}
 const os=(n,k,s)=>{const o=n.os,i=k*12;local.set(o[i],o[i+1],o[i+2],o[i+3],o[i+4],o[i+5],o[i+6],o[i+7],o[i+8],o[i+9],o[i+10],o[i+11],0,0,0,1);place.multiplyMatrices(n.g.matrix,local);if(s!==1){local.makeScale(s,s,s);place.multiply(local)}return place}
 W.habiller=()=>{
  if(R.software||!builtTown||!roam.active||roomNow){if(W.coiffes)W.coiffes.count=W.etoffes.count=0;return}
  const hiver=saisons12.enFete()||A.sol>.5,mouille=A.pluie>.25,tenue=mouille?'averse':hiver?'hiver':'';if(tenue!==W.tenue){W.tenue=tenue;if(tenue){W.coiffes??=instances('bonnet');W.etoffes??=instances('echarpe');W.coiffes.geometry=prendre(mouille?'capuche':'bonnet');W.etoffes.geometry=prendre(mouille?'parapluie':'echarpe')}for(const n of folk)delete n.pluie12}
  if(!tenue){if(W.coiffes)W.coiffes.count=W.etoffes.count=0;return}
  let i=0,j=0,ci=mouille?1:0,cj=ci;const C9=W.coiffes.instanceColor,E9=W.etoffes.instanceColor;for(const n of folk){if(n.absent||!n.g?.visible||n.x<-60||n.close>30||!n.os)continue;const k=Math.floor((n.graine??n.name.length)*3.7)%teintes.length;n.g.updateMatrix()
   if(mouille){const tient=[].concat(n.spec?.held||[]).length>0,assis=n.assis||n.fixe&&n.haut,para=n.size>=1&&!tient&&!assis&&k%4!==0;n.pluie12=para&&libre12js(n);if(n.pluie12){W.etoffes.setMatrixAt(j,os(n,OS.objetD,1));cj=(cj*9+k+1)%1e9;W.etoffes.setColorAt(j++,couleur.setHex(teintes[k]))}else if(tete12(n)&&libre12js(n)){W.coiffes.setMatrixAt(i,os(n,OS.tete,1));ci=(ci*9+k+1)%1e9;W.coiffes.setColorAt(i++,couleur.setHex(mixColor(teintes[k],0x4a3a33,.45)))}}
   else{if(tete12(n)){W.coiffes.setMatrixAt(i,os(n,OS.tete,1));ci=(ci*9+k+1)%1e9;W.coiffes.setColorAt(i++,couleur.setHex(teintes[k]))}if(!n.spec?.scarf){W.etoffes.setMatrixAt(j,os(n,OS.buste,1));cj=(cj*9+k+1)%1e9;W.etoffes.setColorAt(j++,couleur.setHex(teintes[(k+3)%teintes.length]))}}
   if(i>23||j>23)break}
  // Les mêmes gens dans le même ordre ont les mêmes couleurs : elles sont déjà sur la carte.
  for(const [m,q,c,C] of [[W.coiffes,i,ci,C9],[W.etoffes,j,cj,E9]]){m.count=q;m.visible=q>0;if(q){m.instanceMatrix.needsUpdate=true;if(C&&m.suite14!==c){m.suite14=c;C.needsUpdate=true}}}
 }
 // Ni chapeau, ni coiffe, ni grande chevelure : on mesure la tête une fois, et le bonnet ne se pose que là où il tient.
 const tete12=n=>n.nue12??=(()=>{const M=n.peau;if(!M?.P||!M.W)return !n.spec?.hat;for(let i=0;i<M.n;i++){if(M.W[i*4]<.9||M.J[i*4]!==OS.tete)continue;const x=M.P[i*3],y=M.P[i*3+1],z=M.P[i*3+2];if(y>1.715||y>1.42&&hypot(x,z)>.335)return false}return true})()
 // Sous un auvent, on ferme son parapluie : la même carte que les matières, relue ici au plus simple.
 const libre12js=n=>clearView(n.x,n.z,3.4)
 // La main qui tient le manche se lève.
 if(typeof poser==='function'){const p0=poser;poser=function(n,d,v){const P9=n.port;if(n.pluie12)n.port={...P9,mdx:(P9?.mdx||0)-.06,mdy:(P9?.mdy||0)+.40,mdz:(P9?.mdz||0)-.18,cdx:.4};p0(n,d,v);n.port=P9}}
 // ---- La brume et l'air ---------------------------------------------------------------------------------------------
 // Le lointain a son propre air (ciel.js) : la brume y dort en bas, au pied des collines, et les sommets en sortent. Rien n'est encore compilé quand on lit ceci.
 ciel.commun.uEpais12={value:0};ciel.glsl=ciel.glsl.replace('uniform vec3 uSoleil,uBrume,uFond;','uniform vec3 uSoleil,uBrume,uFond;uniform float uEpais12;').replace('exp(-L*force*(.55+.75*bas))','exp(-L*(force*(.55+.75*bas)+uEpais12*exp(-max(0.,lieu.y)*.055)))')
 W.air=()=>{
  airs.uNue12.value=clamp((A.voile-.12)/.2)*(1-ease((A.voile-.55)/.3))*(1-(lens.night||0))*(1-A.brume);airs.uBrise.value=.55+A.vent*1.15
  ciel.commun.uEpais12.value=A.brume*.021+A.neige*.0035+A.pluie*.002
  if(!world.fog)return;const B=A.brume;if(roam.active&&!roomNow){if(!outside)return;const port=glide(12,30,here.x);world.fog.near=mix(30,mix(9,1,port),B)-6*A.neige;world.fog.far=mix(104,mix(58,30,port),B)*(1-.22*A.neige-.16*A.pluie)}
  else if(!roam.active&&(B>.02||A.neige>.02||A.pluie>.02)){world.fog.near=30-14*B-5*A.neige;world.fog.far=190-75*B-40*A.neige-28*A.pluie}
 }
 // ---- Le bruit du temps ----------------------------------------------------------------------------------------------
 // Un souffle continu, taillé en averse ou en rafales : une seule boucle de bruit, deux filtres.
 let son=null
 W.bruire=()=>{
  if(typeof audioOn!=='function'||!audioOn()||!sound?.createBufferSource){return}
  const dehors=roam.active?(roomNow&&!roomNow.dehors?.22:1):.5,pl=A.pluie*dehors*.060,ve=clamp((A.vent-.4)/.6)*dehors*.050;if(!son&&pl+ve<.002)return
  if(!son){const F=sound.sampleRate,b=sound.createBuffer(1,F*3,F),d=b.getChannelData(0);let l=0;for(let i=0;i<d.length;i++){const v=Math.random()*2-1;l=.72*l+.28*v;d[i]=v*.55+l*.9}for(let i=0;i<2000;i++){const k=i/2000;d[i]=d[i]*k+d[d.length-2000+i]*(1-k)}const s=sound.createBufferSource();s.buffer=b;s.loop=true;s.loopEnd=3-2000/F
   const voie=(type,f,q)=>{const x=sound.createBiquadFilter(),g=sound.createGain();x.type=type;x.frequency.value=f;x.Q.value=q;g.gain.value=0;s.connect(x);x.connect(g);g.connect(master);return {x,g}};son={s,pluie:voie('bandpass',2600,.45),vent:voie('bandpass',420,1.1)};s.start()}
  const n=sound.currentTime,raf=.62+.38*sin(t*.41)*sin(t*.173+1);son.pluie.g.gain.setTargetAtTime(pl,n,.5);son.vent.g.gain.setTargetAtTime(ve*raf,n,.4);son.vent.x.frequency.setTargetAtTime(330+260*raf,n,.5)
 }
 listeners.push(name=>{if(name==='draw'){W.air();W.tomber();W.courber();W.bruire()}else if(name==='view')W.habiller()})
}
//@@ fete.js
'use strict'
// La fête de l'hiver. De la mi-décembre à la mi-janvier, ou quand on veut par les Réglages : lampions d'une maison à l'autre, grand sapin,
// couronnes aux portes, trois étals, bonshommes de neige, fontaine gelée. Tout est bâti d'un coup, en peu de morceaux, dans les matières du jeu ;
// hors de la fête, rien n'est dessiné. Aucune lumière n'est ajoutée au monde : les lampions versent leur or dans la carte des lueurs (neige.js).
const fete12={morceaux:[],posee:false,feux:[],halos:[],sapin:{x:9.95,z:71.6,h:8.6},glace:{r0:4.05,r1:8.35},etals:[],bonshommes:[],solides:[],portes:[]}
// ---- Les pièces --------------------------------------------------------------------------------------
Object.assign(craft,{
 // Un lampion de papier plissé : le cœur brille, les bouts s'assombrissent, un gland pend dessous. c : sa couleur ; forme : tonneau, long ou ventru.
 lampion12(M,x,y,z,s,c,forme=0){M.at(x,y,z,x*7+z*3,()=>{
  const n=6,P=forme===1?[[.045,-.165],[.098,-.10],[.086,-.04],[.104,.03],[.090,.09],[.050,.150]]:forme===2?[[.045,-.12],[.132,-.04],[.146,.015],[.106,.07],[.050,.125]]:[[.045,-.125],[.112,-.085],[.146,-.01],[.114,.07],[.050,.125]],K=P.length;M.color(c);const a=M.n
  P.forEach(([r,h],j)=>{const u=j/(K-1),v=sin(PI*u),q=.52+.62*v+(j%2?.10:-.06);for(let i=0;i<=n;i++){const t9=tau*i/n,o=sin(t9),k=-cos(t9);M.vert(o*r,h,k*r,o,.2-u*.4,k,i*.1,h,0,0,-(1.02+.55*v+(j%2?.12:0)),q)}})
  for(let j=0;j<K-1;j++)for(let i=0;i<n;i++){const q=a+j*(n+1)+i,b=q+n+1;M.tri(q,b,q+1);M.tri(q+1,b,b+1)}
  const h1=P[K-1][1],h0=P[0][1];M.lathe(0,h1,0,[[.058,-.010],[.012,.022]],0x7a5228,0,6);M.lathe(0,h0-.125,0,[[.024,0],[.012,.125]],0xf0c04a,9,3)},{s})},
 // Une guirlande de lampions entre deux points, qui pend. Chaque lampion donne sa part de lumière à la rue.
 guirlande12(M,a,b,{creux=.9,n=9,s=1,tons=[0xe8483f,0xf6b944,0x2f9a6a,0xf08a3c,0x3f7fc4,0xd8569a],decale=0}={}){
  const P=u=>[mix(a[0],b[0],u),mix(a[1],b[1],u)-creux*4*u*(1-u),mix(a[2],b[2],u)],K=max(8,n*2);M.strand(Array.from({length:K+1},(_,i)=>P(i/K)),()=>.011,0x3a2a22,0,4)
  for(let i=0;i<n;i++){const [x,y,z]=P((i+.5)/n);craft.lampion12(M,x,y-.24*s,z,s,tons[(i+decale)%tons.length],(i+decale)%3);const p=M.point(x,y-.24*s,z);fete12.feux.push([p.x,p.y,p.z,.34*s]);fete12.halos.push([p.x,p.y,p.z,.95*s,tons[(i+decale)%tons.length]])}},
 // Un rameau de houx : feuilles à piquants, luisantes, et trois baies.
 houx12(M,x,y,z,s,rz=0,n=3,baies=3){M.at(x,y,z,0,()=>{for(let i=0;i<n;i++){const h=(i-(n-1)/2)*.95,L=.17,c=i%2?0x2f6b3a:0x245a34;M.at(0,0,0,0,()=>{const B=baies<3?[[0,0],[.044,.04],[.026,.07],[.050,.10],[0,L]]:[[0,0],[.042,.03],[.026,.055],[.052,.085],[.028,.108],[.034,.14],[0,L]];M.sheet([...B.map(([u,v])=>[u,v,-.012-.10*u]),...B.slice(1,-1).reverse().map(([u,v])=>[-u,v,-.012-.10*u])].reverse(),c,0,{single:true})},{rz:-h})}for(const [u,v] of [[-.022,.012],[.022,.008],[0,-.024]].slice(0,baies))M.ball(u,v,-.03,.021,.021,.021,0xd42a2a,0,baies<3?4:6)},{s,rz})},
 // Une couronne : un tore de branches bosselé, des feuilles de houx, des baies et un nœud rouge.
 couronne12(M,x,y,z,s=1){M.at(x,y,z,0,()=>{
  const n=12,R=.205,P=[];for(let i=0;i<=n;i++){const a9=tau*i/n;P.push([sin(a9)*R,cos(a9)*R,-.035-.012*(i%2)])}M.strand(P,u=>.066+.018*sin(u*n*PI*2.7)+.010*sin(u*n*PI*5.1),0x2f6a3c,6,5,{shade:.35})
  for(let i=0;i<5;i++){const a9=i*tau/5+.35,X=sin(a9)*R,Y=cos(a9)*R;for(const f of [-1,1]){const h=a9+f*1.05,o=(u,v)=>[X+u*cos(h)+v*sin(h),Y-u*sin(h)+v*cos(h),-.092-.35*abs(u)];M.sheet([o(0,-.01),o(-.036,.035),o(-.030,.080),o(0,.125),o(.030,.080),o(.036,.035)],f>0?0x3f7d48:0x2a6038,0,{single:true})}for(const [u,v] of [[-.018,.010],[.020,-.006]])M.lathe(X+u,Y+v,-.112,[[0,-.020],[.021,0],[0,.020]],0xd42a2a,0,5)}
  for(const f of [-1,1]){const tour9=L=>f>0?L:L.reverse();M.sheet(tour9([[0,-R+.012,-.115],[f*.075,-R+.062,-.118],[f*.125,-R+.012,-.104],[f*.070,-R-.036,-.112]]),0xc22a2f,9,{single:true});M.sheet(tour9([[0,-R,-.112],[f*.085,-R-.19,-.075],[f*.052,-R-.21,-.080],[f*.030,-R-.10,-.098]]),0xa82026,9,{single:true})}M.ball(0,-R,-.116,.03,.026,.020,0xd8383a,9,5)},{s})},
 // Bonhomme de neige : trois boules pas tout à fait rondes, un nez, des bras de branche ; coiffe au choix.
 bonhomme12(M,x,z,ry,s,{coiffe='heaume',c=0xc22a2f,c2=0xf6ead0}={}){M.at(x,ground(x,z),z,ry,()=>{const B=0xe9eef6;
  M.ball(0,.33,0,.46,.40,.45,B,0,13,{bump:.022});M.ball(0,.90,0,.335,.31,.33,B,0,11,{bump:.02});M.ball(0,1.38,0,.255,.25,.25,B,0,11,{bump:.016});M.lathe(0,-.03,0,[[.64,0],[.60,.06],[.50,.11],[.40,.15]],B,0,12)
  for(const f of [-1,1])M.ball(f*.085,1.435,-.225,.028,.034,.022,0x1f1a1e,0,5);for(let i=0;i<5;i++){const a=(i-2)*.34;M.ball(sin(a)*.115,1.315-.028*cos(a)+.02*a*a,-.238+.012*a*a,.0145,.0145,.012,0x1f1a1e,0,4)}
  M.lathe(0,1.385,-.235,[[.036,0],[.034,.05],[.020,.16],[0,.26]],0xe8842c,0,6,{rx:-PI/2-.06});for(const [y,q] of [[1.03,.326],[.90,.336],[.77,.325]])M.ball(0,y,-q,.024,.024,.018,0x2a2226,0,5)
  for(const f of [-1,1]){M.strand([[f*.29,.98,0],[f*.52,1.10,-.05],[f*.70,1.30,-.08]],u=>.021-.009*u,0x5a3f2c,3,5);for(const [u,v] of [[.62,1.36],[.78,1.32]])M.strand([[f*.62,1.21,-.07],[f*u,v,-.10-(u-.6)*.2]],()=>.009,0x5a3f2c,3,4)}
  // L'écharpe fait le tour du cou, un pan devant.
  M.lathe(0,1.135,0,[[.205,-.02],[.262,-.005],[.275,.035],[.262,.075],[.20,.09]],c,9,13);for(const [k,X] of [[0,.10],[1,.155]])M.strand([[X-.03,1.14,-.255],[X,1.0,-.31],[X+.03,.84,-.335],[X+.02,.72,-.33]],()=>.052,k?mixColor(c,c2,.75):c,9,6,{flat:.3})
  if(coiffe==='heaume'){const f=0x9fb2cc;M.lathe(0,1.47,0,[[.272,0],[.285,.02],[.272,.05],[.255,.13],[.19,.235],[.08,.29],[0,.30]],f,0,13);M.lathe(0,1.49,0,[[.282,-.012],[.296,.004],[.282,.02]],0xf5ab39,0,13);M.box(0,1.45,-.283,.035,.17,.02,f);for(let i=0;i<7;i++){const a=-.9+i*.3;M.strand([[0,1.77+.03*cos(a),.02+a*.10],[0,1.93+.05*cos(a),.07+a*.17]],u=>.03*(1-.5*u),i%2?c:c2,9,4,{flat:.5})}}
  else if(coiffe==='seau')M.at(0,1.585,0,.2,()=>{M.lathe(0,0,0,[[.215,0],[.17,.27],[0,.275]],0xb06a3a,3,14);for(const y of [.04,.22])M.lathe(0,y,0,[[.21-.165*y/.27*.27,-.012],[.219-.165*y/.27*.27,0],[.21-.165*y/.27*.27,.012]],iron,0,14)},{rz:.16})
  else{M.lathe(0,1.50,0,[[.258,0],[.283,.02],[.283,.075],[.255,.09],[.235,.17],[.15,.27],[.06,.315],[0,.32]],c,9,12);M.lathe(0,1.50,0,[[.27,-.004],[.292,.02],[.292,.07],[.268,.092]],c2,9,12);M.ball(0,1.85,0,.062,.058,.062,c2,9,7,{bump:.2})}
 },{s});fete12.bonshommes.push({x,z,h:ry,s});fete12.solides.push({x,z,r:.42*s,tall:false})}
})
// ---- Le grand sapin ----------------------------------------------------------------------------------
// Treize étages de branches couchées, des boules soufflées, une spirale de petites flammes et une étoile qui veille.
Object.assign(craft,{
 grandSapin12(M,x,z,h,{l=2.32,graine=24}={}){M.at(x,ground(x,z),z,.6,()=>{
  const g=dice(graine),bois=0x7a5a42,n=13,vert=0x35704a,sombre=0x18331f,haut=0x6fa35c,R=t=>l*((1-t)**.90*.95+.05),Y=t=>h*mix(.125,.90,t**.96)
  M.lathe(0,0,0,[[.36,-.05],[.25,.10],[.21,.34],[.19,.95],[.12,h*.55],[.05,h*.93]],bois,grain.ecaille,11,{fade:.7})
  // Le pied : une cuve de bois cerclée, bourrée de paille et de neige.
  M.lathe(0,0,0,[[.60,0],[.68,.30],[.70,.52],[.64,.53]],0x8a5632,3,16);for(const y of [.10,.42])M.lathe(0,y,0,[[.615+.12*y,-.03],[.640+.12*y,0],[.625+.12*y,.03]],iron,0,16);M.disc(0,.50,0,.65,0xe9eef6,0,14)
  for(let i=0;i<n;i++){
   const t9=i/(n-1),y=Y(t9),r=R(t9),dh=h*mix(.105,.075,t9),m=Math.round(mix(15,5,t9)),a0=g(tau)
   M.lathe(0,y,0,[[r*.74,-dh*.42],[r*.34,dh*.20],[0,dh*.70]],sombre,grain.feuille,10,{sway:.006,fade:.7})
   if(layered)for(let j=0;j<m;j++){const a9=a0+(j+g(-.16,.16))*tau/m,s=sin(a9),k=cos(a9),q=r*g(.94,1.12),w=(r*tau/m*.86+.13)*g(.95,1.12),y1=y+dh*.52,y2=y-dh*g(.40,.72),v=g(.86,1.12),c=futaie.teint(futaie.teint(vert,sombre,.18),haut,clamp(.18+.30*t9+g(-.16,.22)));futaie.carte(M,[[-k*w,y1,s*w],[k*w,y1,-s*w],[s*q+k*w,y2,k*q-s*w],[s*q-k*w,y2,k*q+s*w]],futaie.unit(s*.62,.80,k*.62),2,c,{k:[.50*v,.50*v,1.10*v,1.10*v],sway:.010})}}
  if(layered)for(let j=0;j<4;j++){const a9=j*tau/8,s=sin(a9)*l*.12,k=cos(a9)*l*.12;futaie.carte(M,[[-s,h*.90,-k],[s,h*.90,k],[s,h*1.0,k],[-s,h*1.0,-k]],[0,1,0],2,haut,{k:1.05,sway:.008})}
  // Un point de la robe de l'arbre : u de bas en haut, a autour.
  const peau=(u,a9,e=0)=>{const r=R(u)*1.03+e;return [sin(a9)*r,Y(u)-h*.030,cos(a9)*r]}
  const L=[];for(let i=0;i<=74;i++){const u=.015+.93*i/74,a9=i/74*tau*6.2,[X,V9,Z]=peau(u,a9,.03);L.push([X,V9-.05*abs(sin(i*.65)),Z])}M.strand(L,()=>.021,0xe9b23a,0,3)
  for(let i=0;i<116;i++){const u=.01+.95*(i/116)**.94,a9=i/116*tau*6.2+g(-.14,.14)+.32,[X,V9,Z]=peau(u,a9,g(.0,.10)),q=.030+g(.012);M.lathe(X,V9,Z,[[0,-q*1.3],[q,0],[0,q*1.3]],[0xffe2a0,0xffd27a,0xffc46a,0xff9a5a,0xffe9c0][i%5],0,4,{glow:-1.75});if(i%2){const p=M.point(X,V9,Z);fete12.halos.push([p.x,p.y,p.z,.34,0xffc36a])}}
  const tons=[0xc5262c,0xe8b23a,0x2f6fb4,0xc5262c,0x7a2f8c,0xe8b23a,0x2f8f6a];for(let i=0;i<52;i++){const u=.02+.86*((i+.5)/52)**.92,a9=i*2.39996,[X,V9,Z]=peau(u,a9,.02),q=mix(.150,.075,u)*g(.85,1.12);M.ball(X,V9-q*.9,Z,q,q,q,tons[i%7],0,6);M.lathe(X,V9+q*.12,Z,[[.020,-.022],[.016,.024]],brass,0,4)}
  // L'étoile : cinq branches taillées à facettes, sur sa tige.
  M.cyl(0,h*.985,0,.028,.03,.42,brass,0,6);M.at(0,h+.30,0,.5,()=>{const P=[...Array(10)].map((_,i)=>{const a9=i*PI/5,r=i%2?.155:.37;return [sin(a9)*r,cos(a9)*r,0]});for(const f of [-1,1])for(let i=0;i<10;i++){const p=P[i],q=P[(i+1)%10],T9=[[0,0,f*.085],p,q];M.sheet(f<0?T9:T9.reverse(),i%2?0xffd978:0xffc04a,0,{single:true,glow:-1.6})}})
  for(let i=0;i<7;i++){const u=.06+i*.14,q=peau(u,i*2.6);const p=M.point(...q);fete12.feux.push([p.x,p.y,p.z,.55*(1-u*.5)])}const p=M.point(0,h+.3,0);fete12.feux.push([p.x,4,p.z,.8]);fete12.halos.push([p.x,p.y,p.z,1.9,0xffc85a])
 });fete12.solides.push({x,z,r:1.5,tall:true,view:2.05})},
 // Sucre d'orge, bonhomme de pain d'épices, cœur de pain d'épices : de quoi garnir un étal ou un sapin.
 orge12(M,x,y,z,s,rz=0,c=0xd42f35){M.at(x,y,z,0,()=>{const P=[];for(let i=0;i<=4;i++)P.push([0,.15*i/4,0]);for(let i=1;i<=4;i++){const a9=PI*i/4;P.push([.042-.042*cos(a9),.15+.042*sin(a9),0])}for(let i=0;i<P.length-1;i++)M.strand([P[i],P[i+1]],()=>.013,i%2?c:0xfaf3e8,0,4)},{s,rz})},
 epice12(M,x,y,z,s,rz=0,forme='bonhomme'){M.at(x,y,z,0,()=>{const c=0xa9652f,b=0xfff6e6
  if(forme==='coeur'||forme==='simple'){const P=[],k9=12;for(let i=0;i<k9;i++){const a9=tau*i/k9;P.push([.056*1.18*sin(a9)**3,.05*(.8125*cos(a9)-.3125*cos(2*a9)-.125*cos(3*a9)-.0625*cos(4*a9))*1.35,0])}for(const [k,q,d] of [[1,c,0],[.80,0xc9803f,-.004]])M.sheet(P.map(([u,v])=>[u*k,v*k,-.012+d]),q,0,{single:true});if(forme==='coeur')M.sheet(P.map(([u,v])=>[u,v,.006]).reverse(),0x7a4520,0,{single:true});for(let i=0;i<k9;i++){const [u,v]=P[i],[u1,v1]=P[(i+1)%k9];M.sheet([[u,v,-.012],[u1,v1,-.012],[u1,v1,.006],[u,v,.006]],c,0,{single:true});if(i%2===0)M.lathe(u*.88,v*.88,-.014,[[0,-.0055],[.0060,0],[0,.0055]],b,0,3)}}
  else{M.ball(0,.105,0,.034,.034,.012,c,0,8);M.ball(0,.045,0,.032,.042,.012,c,0,7);for(const f of [-1,1]){M.ball(f*.040,.062,0,.030,.015,.011,c,0,5,{rz:-f*.35});M.ball(f*.021,-.002,0,.016,.034,.011,c,0,5,{rz:f*.22});M.ball(f*.012,.112,-.012,.004,.004,.003,b,0,4)}for(const v of [.062,.044,.026])M.ball(0,v,-.013,.0045,.0045,.003,[0xd42f35,b,0x2f8f6a][v*100%3|0],0,4);M.strand([[-.014,.095,-.0125],[0,.090,-.014],[.014,.095,-.0125]],()=>.0025,b,0,3)}
 },{s,rz})}
})
// ---- Les étals de fête -------------------------------------------------------------------------------
// Une charpente légère, un toit de planches, une toile rayée au bord, une rangée de petites flammes. Le marchand se tient derrière.
function etal12(M,x,z,phi,genre){
 const W=2.7,D=1.35,bois=0x7a4c2c,clair=0xa9713f,[c1,c2]={epices:[0xb52a2a,0xf6ead0],marrons:[0x2f6b4a,0xf6ead0],chaud:[0x7a2a4c,0xf4d9a0]}[genre],r=dice(genre.length*31)
 M.at(x,ground(x,z),z,phi,()=>{
  for(const s of [-1,1])for(const [d,h] of [[-D/2,2.12],[D/2,2.46]])M.box(s*(W/2-.05),h/2,d,.10,h,.10,bois,3,{fade:.7})
  for(const s of [-1,1])M.box(s*(W/2-.05),2.29,0,.09,.09,D+.24,bois,3,{rx:.25});M.box(0,2.10,-D/2,W+.1,.10,.09,bois,3);M.box(0,2.46,D/2,W+.1,.10,.09,bois,3)
  // Toit de planches à recouvrement.
  M.at(0,2.40,-.02,0,()=>{const n=8;for(let i=0;i<n;i++){const u=(i+.5)/n;M.box(0,.012*(i%2),mix(-D/2-.34,D/2+.26,u),W+.46,.035,(D+.66)/n+.05,i%2?0x8a5a36:0x7d5030,3,{ry:0,rx:.0,soft:.2})}},{rx:-.25})
  // Lambrequin festonné.
  const n=9,y0=2.235,zb=-D/2-.40;for(let i=0;i<n;i++){const a9=-W/2-.20+(W+.40)*i/n,b9=-W/2-.20+(W+.40)*(i+1)/n,m=(a9+b9)/2;M.sheet([[b9,y0,zb,0],[a9,y0,zb,0],[a9,y0-.20,zb-.02,.010],[mix(a9,m,.4),y0-.265,zb-.03,.014],[m,y0-.285,zb-.03,.014],[mix(b9,m,.4),y0-.265,zb-.03,.014],[b9,y0-.20,zb-.02,.010]],i%2?c1:c2,9)}
  // Comptoir : planches debout, tablette épaisse.
  for(let i=0;i<10;i++)M.box(mix(-W/2+.13,W/2-.13,i/9),.43,-D/2+.02,.268,.86,.045,i%2?0x9a6438:0x8d5a32,3,{fade:.72,soft:.2});for(const s of [-1,1])M.box(s*(W/2-.10),.43,-.12,.05,.86,D*.62,0x8d5a32,11,{fade:.72});M.box(0,.885,-D/2+.18,W+.10,.06,.62,clair,3);M.box(0,.50,.42,W-.24,.05,.36,clair,3)
  // Guirlande de sapin au bord du comptoir, nœuds rouges.
  for(let i=0;i<18;i++){const u=(i+.5)/18,X=mix(-W/2,W/2,u),V9=.80-.11*sin(PI*((u*3)%1));M.ball(X,V9,-D/2-.05,.100,.047,.05,i%2?0x2c5e38:0x3a7446,6,5,{rz:(i%3-1)*.4,bump:.12})}for(let i=0;i<4;i++){const X=mix(-W/2,W/2,i/3);for(const f of [-1,1])M.ball(X+f*.045,.80,-D/2-.095,.045,.03,.018,0xc22a2f,9,4,{rz:f*.5});M.ball(X,.80,-D/2-.105,.02,.02,.016,0xd8383a,9,4)}
  // Petites flammes sous l'avancée.
  for(let i=0;i<13;i++){const u=i/12,X=mix(-W/2-.12,W/2+.12,u),V9=1.985-.055*sin(PI*((u*4)%1));M.lathe(X,V9,-D/2-.34,[[0,-.038],[.028,0],[0,.038]],[0xffe2a0,0xffc46a,0xffd890][i%3],0,5,{glow:-1.8});if(i%2===0){const p=M.point(X,V9,-D/2-.34);fete12.halos.push([p.x,p.y,p.z,.40,0xffc36a])}}M.strand([...Array(25)].map((_,i)=>{const u=i/24;return [mix(-W/2-.12,W/2+.12,u),2.02-.055*sin(PI*((u*4)%1)),-D/2-.34]}),()=>.006,0x3a2a22,0,3)
  craft.lampBody(M,-W/2+.30,1.86,-.30,.8)
  const T9=.915,Zc=-D/2+.12
  if(genre==='epices'){
   for(let i=0;i<5;i++)for(let k=0;k<2;k++)M.at(-1.10+i*.17,T9+.016+k*.017,Zc+(k?.02:-.02)+(i%2)*.12,i*.7+k,()=>craft.epice12(M,0,0,0,1,0,'simple'),{rx:PI/2})
   for(let i=0;i<7;i++)craft.epice12(M,-1.05+i*.35,1.62+.025*(i%2),-D/2+.02,1.35,(i%3-1)*.10,i%2?'coeur':'bonhomme');M.strand([[-W/2+.1,1.86,-D/2+.02],[0,1.80,-D/2+.02],[W/2-.1,1.86,-D/2+.02]],()=>.007,0xc22a2f,9,3)
   for(let k=0;k<3;k++)M.at(.05+(k%2)*.02,T9+.045+k*.082,Zc+.04,.12*k,()=>{const c=[0x8a4c22,0x9a5628,0x7d431e][k];M.lathe(-.155+.012*k,0,0,[[.045,0],[.050,.02],[.050,.29-.024*k],[.045,.31-.024*k]],c,0,9,{rz:-PI/2,sz:1.75});for(let i=0;i<4;i++)M.strand([[-.11+i*.07,.047,-.05],[-.10+i*.07,.052,0],[-.11+i*.07,.044,.05]],()=>.005,0xfff6e6,0,4)});M.at(.52,T9,Zc+.02,0,()=>{M.lathe(0,0,0,[[.085,0],[.10,.02],[.10,.16],[.075,.19]],0xcfe3ea,0,10);for(let i=0;i<6;i++)craft.orge12(M,.05*sin(i*2.4),.10,.05*cos(i*2.4),1.05,(i-2.5)*.15,[0xd42f35,0x2f8f6a,0xd42f35][i%3])})
   for(let i=0;i<9;i++)M.ball(.86+(i%3)*.085,T9+.035+(i>5?.05:0),Zc-.06+(i/3|0)%2*.09,.040,.032,.040,[0xf0dcc0,0xc98a4a,0xe8c890][i%3],0,5);M.box(1.05,T9+.012,Zc,.34,.02,.28,0x8a5632,3)
  }else if(genre==='marrons'){
   // Le poêle percé, ses braises, la grille et les marrons fendus.
   M.at(-.62,0,-D/2-.62,0,()=>{for(let i=0;i<3;i++){const a9=i*tau/3;M.box(.24*sin(a9),.16,.24*cos(a9),.05,.34,.05,iron,0)}M.lathe(0,.28,0,[[.20,0],[.31,.10],[.33,.34],[.36,.40],[.33,.42]],0x3b3844,0,14);for(let i=0;i<9;i++){const a9=i*tau/9;M.lathe(.325*sin(a9),.50,.325*cos(a9),[[0,-.03],[.03,0],[0,.03]],0xff7a2a,0,4,{glow:-1.7})}M.disc(0,.655,0,.32,0x2a1c1a,0,14);for(let i=0;i<16;i++){const a9=r(tau),q=.27*sqrt(r());M.ball(q*sin(a9),.64,q*cos(a9),.056,.03,.056,[0xff6a1e,0xff9a3c,0x8a2a12][i%3],0,4,{glow:i%3===2?0:-1.5})}M.lathe(0,.70,0,[[.30,0],[.35,.01],[.36,.05]],0x2a2430,0,14);for(let i=0;i<22;i++){const a9=r(tau),q=.27*sqrt(r());M.ball(q*sin(a9),.735+r(.02),q*cos(a9),.036,.027,.032,i%4?0x5a2c18:0x7a3c1e,0,5,{ry:r(3)});if(i%2)M.box(q*sin(a9),.762,q*cos(a9),.030,.004,.006,0xe8c890,0,{ry:r(3),skip:'ulrb'})}M.strand([[.34,.72,0],[.50,.75,.02],[.70,.80,.03]],()=>.018,iron,0,5)});{const p=M.point(-.62,0,-D/2-.62);fete12.solides.push({x:p.x,z:p.z,r:.42,tall:false})};{const p=M.point(-.62,.7,-D/2-.62);fete12.feux.push([p.x,p.y,p.z,.9]);fete12.brasero=p}
   for(let i=0;i<6;i++)M.lathe(.15+i*.15,T9+.09,Zc+(i%2)*.10,[[0,-.09],[.055,.07]],[0xf2e3c2,0xe9d2a4,0xf6ead0][i%3],0,8,{rx:.0}),M.ball(.15+i*.15,T9+.155,Zc+(i%2)*.10,.045,.028,.045,0x5a2c18,0,5)
   craft.sack(M,1.02,.45,0xc9ae7c,.9,0);for(let i=0;i<11;i++)M.ball(1.02+r(-.14,.14),.50+r(.04),.45+r(-.14,.14),.038,.028,.036,0x5a2c18,0,4)
  }else{
   // Le chaudron de cuivre, sa louche, les oranges et la cannelle.
   M.at(-.50,T9,Zc+.06,0,()=>{M.lathe(0,0,0,[[.13,0],[.23,.05],[.275,.16],[.265,.29],[.29,.315],[.275,.33]],0xb9803a,0,15);M.disc(0,.285,0,.262,0x7a1f2c,0,16);for(let i=0;i<5;i++){const a9=i*1.3;M.lathe(.15*sin(a9),.292,.15*cos(a9),[[.045,0],[.043,.010],[0,.011]],0xf08a2a,0,9)}for(const f of [-1,1])M.lathe(f*.285,.24,0,[[.045,-.009],[.062,0],[.045,.009]],0xb9803a,0,10,{rz:PI/2});M.strand([[.10,.30,.02],[.17,.46,.04],[.23,.60,.05]],()=>.012,0x8a5632,3,5)});fete12.vapeur=M.point(-.50,T9+.34,Zc+.06)
   for(let i=0;i<8;i++)M.at(.08+(i%4)*.155,T9,Zc-.06+(i>3?.17:0),0,()=>{M.lathe(0,0,0,[[.044,0],[.056,.02],[.054,.10],[.046,.10]],i%2?0x9a4a34:0x6d7f8a,0,8);M.lathe(.066,.052,0,[[.020,-.006],[.031,0],[.020,.006]],i%2?0x9a4a34:0x6d7f8a,0,6,{rx:PI/2});if(i>3)M.disc(0,.085,0,.045,0x7a1f2c,0,8)})
   for(let i=0;i<9;i++)M.ball(.86+(i%3)*.12,T9+.05+(i>5?.085:0),Zc+(i/3|0)%2*.11,.055,.053,.055,0xf08a2a,0,7);for(let i=0;i<5;i++)M.strand([[.80,T9+.02+i*.016,Zc-.13],[1.12,T9+.02+i*.016,Zc-.12+i*.006]],()=>.011,0x8a4a22,3,5)
   for(let i=0;i<6;i++)M.at(-1.05+i*.42,1.84,.30,0,()=>{M.lathe(0,-.12,0,[[.044,0],[.056,.02],[.054,.10],[.046,.10]],i%2?0x9a4a34:0x6d7f8a,0,7)})
  }
  // L'enseigne découpée, au-dessus du toit.
  M.at(0,2.62,-D/2-.20,0,()=>{for(const s of [-1,1])M.box(s*.34,-.10,.02,.045,.34,.045,bois,3);M.box(0,.14,0,1.0,.40,.05,0x5f3a24,3,{soft:.4});M.box(0,.14,-.03,.90,.31,.02,0xf4e2ba,1,{soft:.2});if(genre==='epices'){craft.epice12(M,-.22,.055,-.05,1.5);craft.epice12(M,.04,.13,-.05,1.7,0,'coeur');craft.orge12(M,.28,.03,-.05,1.15)}else if(genre==='marrons')for(let i=0;i<5;i++){M.ball(-.26+i*.13,.12+.045*(i%2),-.055,.062,.054,.03,0x6a341c,0,7);M.ball(-.26+i*.13,.085+.045*(i%2),-.062,.034,.016,.024,0xc99a62,0,5)}else{for(const f of [-1,1])M.at(f*.20,.02,-.055,0,()=>{M.lathe(0,0,0,[[.055,0],[.070,.02],[.066,.13],[.056,.13]],0x9a4a34,0,10,{sz:.4});M.strand([[-.02,.16,0],[.012,.20,0],[-.012,.24,0],[.016,.28,0]],()=>.008,0x8aa0b4,0,4)})}})
  const p=M.point(0,0,-.10),s9=M.point(0,0,.42),v9=M.point(0,0,-1.35);fete12.solides.push({x:p.x,z:p.z,w:W/2+.04,d:.60,c:cos(phi),s:sin(phi),tall:false},{x:p.x,z:p.z,w:1.62,d:1.22,c:cos(phi),s:sin(phi),y0:1.72,y1:3.1,toile:true});fete12.etals.push({genre,x,z,phi,marchand:s9,client:v9});const q=M.point(0,1.9,-D/2-.3);fete12.feux.push([q.x,q.y,q.z,1.0])
 })}

// ---- La fontaine gelée ---------------------------------------------------------------------------------
// Le jet s'est arrêté en l'air ; des glaçons pendent dessous et tout autour de la vasque, des étals et du tableau des contrats.
const glacon12=(M,x,y,z,l,r)=>{M.lathe(x,y-l,z,[[0,0],[r*.52,l*.46],[r*1.15,l]],0xffffff,0,4)}
function glaces12(M){
 const J=puits.jet,r=dice(1224),Z=square.z,vole=u=>{const t9=u*J.T1;return [square.x,J.y0+J.vy*t9-J.g/2*t9*t9,Z+J.z0-J.vh*t9]},L=[];for(let i=0;i<=22;i++){const p=vole(i/22);p[0]+=.010*sin(i*1.9);L.push(p)}M.strand(L,u=>.034+.014*sin(u*31)+.010*sin(u*13+1)+.030*ease((u-.72)/.28),0xffffff,0,8)
 for(let i=2;i<20;i++){const p=vole(i/22);glacon12(M,p[0]+r(-.02,.02),p[1]+.01,p[2],r(.08,.30)*(1-abs(i-9)/16),r(.014,.026))}
 const c=vole(1);for(let i=0;i<13;i++){const a=i*2.4,q=.05+.018*i,h=r(.10,.34)*(1-i/18);M.lathe(c[0]+sin(a)*q,puits.eau,c[2]+cos(a)*q,[[.045,0],[.026,h*.55],[0,h]],0xffffff,0,5,{rx:cos(a)*.3,rz:-sin(a)*.3})}
 for(let i=0;i<58;i++){const a=tau*i/58+r(-.03,.03);glacon12(M,square.x+sin(a)*2.86,.545,Z+cos(a)*2.86,r(.06,.26)*(.55+.45*sin(i*1.7)**2),r(.016,.030))}
 for(let i=0;i<20;i++){const a=tau*i/20+r(-.05,.05);glacon12(M,square.x+sin(a)*.70,1.245,Z+cos(a)*.70,r(.05,.20),r(.012,.022))}
 for(const e of fete12.etals)M.at(e.x,0,e.z,e.phi,()=>{for(let i=0;i<17;i++)if(r()<.72)glacon12(M,mix(-1.5,1.5,i/16)+r(-.04,.04),2.21,-1.02,r(.05,.17),r(.010,.018))})
}
// ---- Où chaque chose se pose ---------------------------------------------------------------------------
{
 const F=fete12
 // Chaque porte que le jeu bâtit retient sa place : une couronne s'y accrochera.
 const porte=craft.door;craft.door=function(M,x,w,h,...q){if(M.s===1&&abs(M.m[5]-1)<.01)F.portes.push({m:[...M.m],x,w,h});return porte.call(this,M,x,w,h,...q)}
 const haut=(phi,y,e=-.15)=>{const p=spotAt(phi,.9+e);return [p.x,y,p.z]}
 // Chaque morceau : son nom, ce qu'il pose, s'il porte ombre.
 // Deux morceaux seulement : ce qui se dresse et se suspend, puis les étals, les bonshommes et le calendrier.
 F.plan=[
  ['sapin',function*(M){craft.grandSapin12(M,F.sapin.x,F.sapin.z,F.sapin.h);yield;const S=[F.sapin.x,F.sapin.h-.35,F.sapin.z]
   for(const [phi,y,n,c] of [[.50,5.7,6,.8],[1.16,5.0,4,.5],[1.97,5.1,8,1.3],[2.62,5.5,11,2.1],[-.17,6.2,7,1.2]])craft.guirlande12(M,S,haut(phi,y),{n,creux:c,decale:n});yield
   for(const [a9,b9,y,n,c] of [[2.62,-2.62,5.3,9,1.1],[-2.62,-1.97,5.0,5,.7],[-1.97,-1.16,5.0,7,1.0]])craft.guirlande12(M,haut(a9,y),haut(b9,y),{n,creux:c,decale:n+2})
   for(const [z,y] of [[39.2,4.5],[42.6,4.7],[45.9,4.4]]){const x=mid(z);craft.guirlande12(M,[x-3.35,y,z-.4],[x+3.35,y+.2,z+.4],{n:5,creux:.55,s:.95,decale:z|0})}yield
   const vu=new Set(),m0=M.m;for(const p of F.portes){M.m=p.m;const q=M.point(p.x,1,-.2),c=Math.round(q.x*2)+','+Math.round(q.z*2);if(vu.has(c)||q.x>18||q.x<-18||q.z<36||q.z>92)continue;vu.add(c);craft.couronne12(M,p.x,min(1.95,p.h*.70),-.135,p.w>1.4?1.15:.95)}M.m=m0}],
  ['etals',function*(M){etal12(M,10.35,60.6,2.13,'epices');yield;etal12(M,-7.6,56.3,-2.52,'chaud');yield;etal12(M,5.55,56.3,2.665,'marrons');yield
   craft.bonhomme12(M,-8.3,71.0,-1.12,1.05,{coiffe:'heaume',c:0xc22a2f});craft.bonhomme12(M,10.5,76.0,.42,.82,{coiffe:'bonnet',c:0x2f6fb4,c2:0xf6ead0});craft.bonhomme12(M,-3.3,51.9,2.7,.92,{coiffe:'seau',c:0x2f8f6a,c2:0xf0c04a});yield
   if(typeof calendrier12==='object')calendrier12.bois?.(M)}]
 ]
 // La matière de la glace : claire, un peu bleue, et brillante.
 const glace=()=>new T.MeshPhongMaterial({color:0xb4d4e8,specular:0xffffff,shininess:110,emissive:0x1d3d56,emissiveIntensity:.55,transparent:true,opacity:.80})
 // L'eau de la vasque prend : la même image, sans une ride, blanchie et fendue.
 works.push(()=>{for(const m of basins){const q=m.material;if(!q?.uniforms?.uChute||q.uniforms.uGel12)continue;q.uniforms.uGel12=airs.uGel12;q.fragmentShader=q.fragmentShader.replace('uniform float uNight,uDusk;','uniform float uNight,uDusk,uGel12;').replace('col=mix(col,col*vec3(.20,.27,.46)',`if(uGel12>.003){float a9=bruit(q*1.7)*.6+bruit(q*4.3)*.4,f9=smoothstep(.030,.0,abs(bruit(q*2.3+3.)-.5))+.7*smoothstep(.024,.0,abs(bruit(q*3.7-1.)-.5));vec3 z9=reflect(-v,normalize(R*vec3(0.,1.,0.)+vec3(bruit(q*9.)-.5,0.,bruit(q*9.+4.)-.5)*.05)),c9=mix(vec3(.80,.90,.97),vec3(.48,.70,.92),clamp(z9.y*1.3,0.,1.));c9=mix(c9,mix(vec3(.78,.70,.86),vec3(.40,.50,.82),clamp(z9.y*1.3,0.,1.)),uDusk);
     vec3 g9=mix(vec3(.40,.60,.72),vec3(.66,.80,.88),a9);g9=mix(g9,vec3(.86,.93,.97),clamp(f9*.55,0.,.8));g9=mix(g9,vec3(.80,.86,.92),smoothstep(.56,.78,a9)*.55);g9=mix(g9,c9,.10+.62*pow(1.-clamp(v.y,0.,1.),3.));g9=mix(g9,g9*vec3(.72,.74,.92),uDusk*.6);col=mix(col,g9,uGel12);}
    col=mix(col,col*vec3(.20,.27,.46)`)}})
 F.batir=function*(){
  F.feux.length=F.halos.length=F.bonshommes.length=F.etals.length=F.solides.length=0;F.solides.la=false
  for(const [nom,pose] of F.plan){const M=new Mason();yield* pose(M);yield;const m=M.build(town);m.name='fete-'+nom;m.userData.q='sans12';m.userData.fete=true;m.userData.abrite=true;m.visible=false;for(const c of m.children)c.userData.q='sans12';F.morceaux.push(m);yield}
  {const M=new Mason();glaces12(M);const m=new T.Mesh(M.geometry(),F.glaceM??=glace());m.name='fete-glace';m.renderOrder=3;m.castShadow=false;m.receiveShadow=false;Object.assign(m.userData,{q:'sans12',fete:true});m.visible=false;town.add(m);F.morceaux.push(m);yield}
  halos();yield
  F.posee=true;F.montrer();neige12.lueurAFaire?.()
 }
 // Un halo doux autour de chaque flamme : un seul appel de dessin, qui s'éteint avec le jour.
 const halos=()=>{if(R.software)return;const L=F.halos,n=L.length,P=new Float32Array(n*3),K9=new Float32Array(n*4),c=new T.Color();L.forEach(([x,y,z,q,h],i)=>{P.set([x,y,z],i*3);c.setHex(h);K9.set([c.r,c.g,c.b,q],i*4)})
  const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(P,3));g.setAttribute('teinte',new T.BufferAttribute(K9,4));const m=new T.Points(g,new T.ShaderMaterial({transparent:true,depthWrite:false,userData:{eteint14:()=>airs.uGlow.value<=.12},blending:T.AdditiveBlending,uniforms:{uTime:airs.uTime,uGlow:airs.uGlow,echelle:{value:400}},
   vertexShader:'attribute vec4 teinte;uniform float uTime,uGlow,echelle;varying vec4 c;void main(){vec4 w=modelViewMatrix*vec4(position,1.);w.z+=.12;gl_Position=projectionMatrix*w;float t=.92+.08*sin(uTime*(2.3+fract(position.x*7.))+position.z*9.);gl_PointSize=clamp(teinte.a*echelle/max(.3,-w.z),2.,150.);c=vec4(teinte.rgb,smoothstep(.12,.7,uGlow)*.55*t*(1.-smoothstep(38.,60.,-w.z)));}',
   fragmentShader:'varying vec4 c;void main(){float d=length(gl_PointCoord-.5)*2.,a=exp(-d*d*5.5)-.004;if(a*c.a<.004)discard;gl_FragColor=vec4(c.rgb*a*c.a,a*c.a);\n#include <colorspace_fragment>\n}'}));m.name='fete-halos';m.renderOrder=5;m.visible=false;m.frustumCulled=false;Object.assign(m.userData,{q:'sans12',fete:true});town.add(m);F.lueurs=m;F.morceaux.push(m)}
 F.montrer=()=>{const on=F.on;saisons12.obstacles(F.solides,on&&F.posee);for(const m of F.morceaux)saisons12.montrer(m,'coeur',on);airs.uGel12.value=on?1:0}
 F.on=false
 // Chaque image : la fête commence ou s'arrête quand la ville est debout.
 F.tenir=()=>{if(R.software)return;const v=saisons12.enFete();if(v&&!F.posee&&!F.enCours&&builtTown&&coulisses.pret){F.enCours=true;F.on=true;etaler(F.batir(),'fete')}if(v!==F.on){F.on=v;F.montrer();neige12.lueurAFaire?.();signal('fete',{on:v})}}
 // La première fois que la fête est là, un mot le dit. Une fois par hiver, jamais plus.
 F.annoncer=()=>{const d=saisons12.maintenant(),an=d.getFullYear()-(d.getMonth()<6?1:0);if(!F.on||partie.courante!=='libre'||keep.get('feteVue',0)===an)return false;keep.set('feteVue',an);say('Fête de l’hiver : trouve la maison aux 24 portes',5.5);return true}
 listeners.push((name,e)=>{if(name==='town'&&e?.open&&F.on)later?.(()=>{if(roam.active&&!roomNow&&!speech&&!sheet&&!pastime)F.annoncer()},4200)
  if(name!=='draw')return;F.tenir()
  if(!F.on||!F.posee)return;if(F.lueurs)F.lueurs.material.uniforms.echelle.value=R.domElement.height*.5/Math.tan(camera.fov*PI/360)
  if(typeof jetVu!=='undefined'&&jetVu){jetVu.visible=perles.visible=mirage.visible=false;clapot=t+1} // l'eau s'est tue
 })
}
//@@ congeres.js
'use strict'
// Les congères : l'épaisseur de la neige. Chaque toit, chaque cône de tour et chaque rebord que le maçon pose retient sa forme ;
// quand la neige vient, une couche ronde se pose dessus, déborde un peu à l'égout, et s'affaisse quand elle fond. La ville n'est pas doublée :
// il n'y a que la couche elle-même, rangée par quartiers en quelques maillages, bâtie en petits pas la première fois qu'il neige.
const congeres12={toits:[],cones:[],plats:[],mailles:[],etat:'',pas:null}
if(layered){
 const C=congeres12,loin=q=>/fond|large|bourg|lices|allee/.test(q),droit=M=>abs(M.m[5]-M.s)<.02*M.s
 // ---- Ce que le maçon pose -----------------------------------------------------------------------------
 {const f=craft.roof;craft.roof=function(M,w,d,h,c,r,o={}){const q=f.call(this,M,w,d,h,c,r,o);if(!builtTown&&!loin(quarter)&&droit(M)){const {front=.42,back=.3,k=.36}=o;C.toits.push({m:M.m,s:M.s,W:q.W,L:d+front+back,z0:-front-d/2,h,k,at:q.at,q:quarter})}return q}}
 {const f=Mason.prototype.lathe;Mason.prototype.lathe=function(x,y,z,P,c,layer=0,n=14,o={}){if(layer===4&&!builtTown&&!o.rx&&!o.rz&&!o.arc&&P[0][0]>.32&&P.length>2&&droit(this)&&!loin(quarter)&&this.constructor===Mason)C.cones.push({m:this.m,s:this.s,x,y,z,P:P.map(p=>[...p]),q:quarter});return f.call(this,x,y,z,P,c,layer,n,o)}}
 {const f=Mason.prototype.box;Mason.prototype.box=function(x,y,z,w,h,d,c,layer=0,o={}){if(!builtTown&&!o.rx&&!o.rz&&!o.glow&&this.constructor===Mason&&!this.joints&&w>.16&&d>.10&&w*d*this.s*this.s>.045&&w*d*this.s*this.s<7&&!(o.skip||'').includes('t')&&layer!==4&&layer!==9&&droit(this)&&!loin(quarter))C.plats.push({m:this.m,s:this.s,x,y:y+h/2,z,w,d,ry:o.ry||0,q:quarter});return f.call(this,x,y,z,w,h,d,c,layer,o)}}
 // ---- La hauteur du ciel, au plus simple ------------------------------------------------------------------
 // Une grille de huit points par mètre : la plus haute surface retenue en chaque lieu. Elle dit ce qui est à découvert.
 const X0=-34,Z0=26,LX=68,LZ=72,K=6,GX=LX*K,GZ=LZ*K;let haut=null
 const place=(m,x,y,z)=>[m[0]*x+m[1]*y+m[2]*z+m[3],m[4]*x+m[5]*y+m[6]*z+m[7],m[8]*x+m[9]*y+m[10]*z+m[11]]
 const triangle=(a,b,c)=>{const i0=max(0,Math.floor((min(a[0],b[0],c[0])-X0)*K)),i1=min(GX-1,Math.ceil((max(a[0],b[0],c[0])-X0)*K)),j0=max(0,Math.floor((min(a[2],b[2],c[2])-Z0)*K)),j1=min(GZ-1,Math.ceil((max(a[2],b[2],c[2])-Z0)*K)),D=(b[0]-a[0])*(c[2]-a[2])-(c[0]-a[0])*(b[2]-a[2]);if(abs(D)<1e-6)return
  for(let j=j0;j<=j1;j++)for(let i=i0;i<=i1;i++){const x=X0+(i+.5)/K,z=Z0+(j+.5)/K,u=((x-a[0])*(c[2]-a[2])-(c[0]-a[0])*(z-a[2]))/D,v=((b[0]-a[0])*(z-a[2])-(x-a[0])*(b[2]-a[2]))/D;if(u<-.02||v<-.02||u+v>1.02)continue;const y=a[1]+u*(b[1]-a[1])+v*(c[1]-a[1]),o=j*GX+i;if(y>haut[o])haut[o]=y}}
 const lire=(x,z)=>{const i=Math.floor((x-X0)*K),j=Math.floor((z-Z0)*K);return i<0||j<0||i>=GX||j>=GZ?-9:haut[j*GX+i]}
 // ---- La couche ----------------------------------------------------------------------------------------------
 // Une nappe de points : la normale se déduit des voisins, et chaque point sait de combien il s'affaisse quand la neige s'en va.
 const bruit=(x,z)=>.5+.25*sin(x*2.1+z*1.3)+.25*sin(x*.9-z*2.7+1.4)
 class Couche{
  constructor(){this.P=[];this.N=[];this.F=[];this.I=[]}
  nappe(L,m,sens){ // L : rangées de [point, affaissement] ; m : repère
   const r=L.length,c=L[0].length,o=this.P.length/3,W=L.map(q=>q.map(([p,f])=>[place(m,...p),[m[0]*f[0]+m[1]*f[1]+m[2]*f[2],m[4]*f[0]+m[5]*f[1]+m[6]*f[2],m[8]*f[0]+m[9]*f[1]+m[10]*f[2]]]))
   for(let j=0;j<r;j++)for(let i=0;i<c;i++){const p=W[j][i][0],a=W[j][max(0,i-1)][0],b=W[j][min(c-1,i+1)][0],d=W[max(0,j-1)][i][0],e=W[min(r-1,j+1)][i][0],u=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],v=[e[0]-d[0],e[1]-d[1],e[2]-d[2]];let n=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]];const l=(hypot(...n)||1)*sens;this.P.push(...p);this.N.push(n[0]/l,n[1]/l,n[2]/l);this.F.push(...W[j][i][1])}
   for(let j=0;j<r-1;j++)for(let i=0;i<c-1;i++){const a=o+j*c+i,b=a+c;sens>0?this.I.push(a,a+1,b,a+1,b+1,b):this.I.push(a,b,a+1,a+1,b,b+1)}
  }
 }
 // Un pan : de la crête à l'égout, puis un bourrelet rond qui passe le bord ; les rives s'arrondissent aussi.
 const toit=(M,T9)=>{const {W,L,z0,h,k,at,m}=T9,n=3,c=max(2,Math.round(L/1.7));for(const s of [-1,1]){const R9=[]
  for(let j=0;j<=n+2;j++){const t9=min(1,j/n),lip=j>n?(j-n)/2:0,sl=h*(-1-k+2*k*t9),q=hypot(sl,W),nx=-sl*s/q,ny=W/q,dx=ny*s,dy=-abs(nx),Q=[]
   for(let i=-2;i<=c+2;i++){const u=clamp(i/c),bord=i<0?-i:i>c?i-c:0,z=z0+L*u+(i<0?-1:1)*(bord?.045+.012*(bord-1):0),e0=.105*(.70+.55*bruit(m[3]+s*W*t9*2,m[11]+z*1.3))*(1+.40*t9*t9)*(j===0?1.12:1),e=bord===2?-.05:bord===1?e0*.55:e0,A9=lip*PI*.80,a9=e*cos(A9),b9=max(0,e)*sin(A9)*1.05
    Q.push([[s*W*t9+nx*a9+dx*b9,at(t9,u)+ny*a9+dy*b9-(lip===1?.02:0),z],[-nx*(e0+.03),-ny*(e0+.03)-lip*.05,0]])}
   R9.push(Q)}
  M.nappe(R9,m,s)}}
 const cone=(M,T9)=>{const {P,x,y,z,m}=T9,n=12,R9=[],K9=P.length,plein=i=>1-.92*i/(K9-1)
  const Q=[[P[0][0]+.005,P[0][1]-.055,.08],[P[0][0]+.050,P[0][1]-.030,.09],[P[0][0]+.075,P[0][1]+.030,.10]];for(let i=0;i<K9-1;i++){const a=P[i],b=P[i+1],d=hypot(b[0]-a[0],b[1]-a[1])||1,e=.10*plein(i)+.012,nx=(b[1]-a[1])/d,ny=(a[0]-b[0])/d;if(i===0)Q.push([a[0]+nx*e*.8,a[1]+ny*e+.02,e]);else Q.push([a[0]+nx*e,a[1]+ny*e,e]);if(i===K9-2)Q.push([mix(a[0],b[0],.55)+nx*.02,mix(a[1],b[1],.55)+ny*.02,.03])}
  for(const [r,h,e] of Q){const q=[];for(let i=0;i<=n;i++){const a=tau*i/n,g=1+(e>.07?.10*(bruit(sin(a)*3+m[3],cos(a)*3)-.5):0);q.push([[x+sin(a)*r*g,y+h,z-cos(a)*r*g],[-sin(a)*e*.8,-e*.9,cos(a)*e*.8]])}R9.push(q)}M.nappe(R9,m,-1)}
 // Un coussin sur un rebord : trois anneaux de huit points et un sommet.
 const coussin=(M,T9,e)=>{const {x,y,z,w,d,ry,m}=T9,s=1/T9.s,c=cos(ry),o=sin(ry),X=w/2,Z=d/2,R9=[];e*=s;e=min(e,min(w,d)*.55);for(const [g,h] of [[.018*s,-.012*s],[.020*s,e*.52],[-e*.42,e*.95]]){const q=[],A=X+g,B=Z+g,r=min(A,B)*.34;for(const [u,v] of [[-A+r,-B],[A-r,-B],[A,-B+r],[A,B-r],[A-r,B],[-A+r,B],[-A,B-r],[-A,-B+r],[-A+r,-B]])q.push([[x+u*c+v*o,y+h*(1+.22*(bruit(m[3]+u*3,m[11]+v*3)-.5)),z-u*o+v*c],[0,-e*1.1-.012*s,0]]);R9.push(q)}
  R9.push(R9[2].map(()=>[[x,y+e*1.05,z],[0,-e*1.1,0]]));M.nappe(R9,m,1)}
 // ---- Bâtir, une fois ------------------------------------------------------------------------------------------
 const peau=()=>{const m=cityMaterial(),b=m.onBeforeCompile;m.customProgramCacheKey=()=>'congeres12';m.onBeforeCompile=s=>{b(s);s.vertexShader=s.vertexShader.replace('attribute vec3 uvw;','attribute vec3 uvw;attribute vec3 fonte;uniform vec4 uEtat12;').replace('#include <project_vertex>','transformed+=fonte*(1.-smoothstep(.30,.92,uEtat12.x));\n#include <project_vertex>')};return m}
 function* batir(){
  haut=new Float32Array(GX*GZ).fill(-9);const zone=(x,z)=>z<51?'rue':x>18.5?'mer':x<0?'O':'E',S={},dans=k=>S[k]??=new Couche();let pas9=0
  for(const T9 of C.toits){const {W,L,z0,at,m}=T9;for(const s of [-1,1])for(let j=0;j<3;j++){const p=(t9,u)=>place(m,s*W*t9,at(t9,u),z0+L*u);const a=p(j/3,0),b=p(j/3,1),c=p((j+1)/3,1),d=p((j+1)/3,0);triangle(a,b,c);triangle(a,c,d)}if(++pas9%4===0)yield}yield
  for(const T9 of C.cones){const p=place(T9.m,T9.x,T9.y,T9.z),r=T9.P[0][0]*T9.s;if(++pas9%12===0)yield;for(let i=0;i<8;i++){const a=i*tau/8,b=a+tau/8;triangle([p[0],p[1]+T9.P.at(-1)[1],p[2]],[p[0]+r*sin(a),p[1],p[2]+r*cos(a)],[p[0]+r*sin(b),p[1],p[2]+r*cos(b)])}}yield
  const coins=q=>{const c=cos(q.ry),o=sin(q.ry);return [[-1,-1],[1,-1],[1,1],[-1,1]].map(([u,v])=>place(q.m,q.x+u*q.w/2*c+v*q.d/2*o,q.y,q.z-u*q.w/2*o+v*q.d/2*c))}
  for(const q of C.plats){const [a,b,c,d]=q.P4=coins(q);triangle(a,b,c);triangle(a,c,d);if(++pas9%90===0)yield}yield
  let n=0;for(const T9 of C.toits){const p=place(T9.m,0,0,0);if(p[2]<33||p[2]>96||abs(p[0])>34)continue;toit(dans(zone(p[0],p[2])),T9);if(++n%3===0)yield}
  for(const T9 of C.cones){const p=place(T9.m,T9.x,T9.y,T9.z);if(p[2]<33||p[2]>96||abs(p[0])>34)continue;cone(dans(zone(p[0],p[2])),T9);if(++n%6===0)yield}yield
  // Les rebords : à ciel ouvert, ou tout au bord d'un abri ; les plus utiles d'abord.
  const L=[];for(const q of C.plats){if(++pas9%220===0)yield;const y=q.P4[0][1],cx=(q.P4[0][0]+q.P4[2][0])/2,cz=(q.P4[0][2]+q.P4[2][2])/2;if(y<.12||y>13||cz<36||cz>92||abs(cx)>30)continue
   if(lire(cx,cz)>y+.03&&lire(cx,cz)<y+.5)continue // quelque chose est posé dessus
   let libre=0;for(const [u,v] of [[0,0],[1,0],[-1,0],[0,1],[0,-1]]){const c=cos(q.ry),o=sin(q.ry),p=place(q.m,q.x+u*(q.w/2+.14/q.s)*c+v*(q.d/2+.14/q.s)*o,q.y,q.z-u*(q.w/2+.14/q.s)*o+v*(q.d/2+.14/q.s)*c);if(lire(p[0],p[2])<y+.12)libre++}
   if(!libre)continue;const A9=q.w*q.d*q.s*q.s;L.push([min(A9,1.2)*(libre/5)/(1+max(0,hypot(cx,cz-67)-14)*.12),q,libre])}
  L.sort((a,b)=>b[0]-a[0]);C.compte=[C.toits.length,C.cones.length,C.plats.length,L.length];let k=0;for(const [,q,libre] of L.slice(0,C.max||230)){coussin(dans(zone(q.P4[0][0],q.P4[0][2])),q,libre<3?.045:.075);if(++k%24===0)yield}
  const mat=peau(),blanc=new T.Color(0xe9eef6);for(const z in S){const q=S[z],v=q.P.length/3,g=new T.BufferGeometry(),K9=new Float32Array(v*3),U=new Float32Array(v*3);for(let i=0,j=0;i<v;i++){K9[j++]=blanc.r;K9[j++]=blanc.g;K9[j++]=blanc.b}for(let i=0;i<v*3;i+=3)if(abs(q.N[i])+abs(q.N[i+1])+abs(q.N[i+2])<1e-5)q.N[i+1]=1e-3 // jamais de normale nulle : son point n'aurait pas de couleur
   g.setAttribute('position',new T.Float32BufferAttribute(q.P,3));g.setAttribute('normal',new T.Float32BufferAttribute(q.N,3));g.setAttribute('color',new T.BufferAttribute(K9,3));g.setAttribute('uvw',new T.BufferAttribute(U,3));g.setAttribute('fx',new T.BufferAttribute(new Float32Array(v*2),2));g.setAttribute('fonte',new T.Float32BufferAttribute(q.F,3));g.setIndex(new T.BufferAttribute(v>65535?new Uint32Array(q.I):new Uint16Array(q.I),1));g.computeBoundingSphere()
   const m=new T.Mesh(g,mat);m.castShadow=false;m.receiveShadow=true;m.name='congere-'+z;Object.assign(m.userData,{scenery:true,q:'sans12',zone:z==='rue'?'rue':z==='mer'?'mer':'coeur',sansAbri:true});m.visible=false;town.add(m);C.mailles.push(m);yield}
  haut=null;C.plats.length=C.toits.length=C.cones.length=0;C.etat='pret';C.montrer()
 }
 // La rue et le port n'ont leur épaisseur que de près : de la place, on n'en voit que la couleur.
 C.montrer=()=>{const v=saisons12.air.sol>.28;for(const m of C.mailles){const k=m.userData.zone;saisons12.montrer(m,k,v&&(k==='rue'?here.z<54:k==='mer'?here.x>11.5:here.z>44&&here.x<24))}}
 // Au menu si la ville est déjà bâtie (avance.js), sinon en y entrant. Vrai si le chantier vient de s'ouvrir.
 C.commencer=()=>{if(C.etat||!builtTown||!coulisses.pret||!(saisons12.but().sol>.3))return false;C.etat='chantier';etaler(batir(),'congeres');return true}
 listeners.push(name=>{if(name!=='draw')return;if(roam.active)C.commencer();if(C.etat==='pret')C.montrer()})
}
//@@ boules.js
'use strict'
// La bataille de boules de neige. Dès que la neige tient, un tas de boules attend près du petit fort : on ramasse, on vise, on lance.
// Milo, Lison et les voisins esquivent, ripostent, rient ; personne ne tombe, personne ne perd rien. On s'arrête quand on veut.
// Une touche brève vise tout seul le plus proche ; en gardant le doigt, on règle la portée et on voit la courbe.
const boules12={on:false,lieu:{x:-10.0,z:64.3},balles:[],joueurs:[],touches:0,recues:0,mains:3,t:0,vise:0,geste:0,ramasse:0,record:0,max:26,prete:false}
{
 const B=boules12,G9=8.6,V0=8.4
 B.record=(n=>Number.isFinite(n)&&n>0?min(999,Math.floor(n)):0)(keep.get('boules',0))
 // ---- Le fort et le tas -----------------------------------------------------------------------------
 // Deux murets de neige crénelés, un tas en pyramide entre les deux. Ils n'existent que lorsque la neige est assez haute.
 const batir=()=>{
  const M=new Mason(),B9=0xe9eef6,r=dice(515),{x,z}=B.lieu;M.at(x,0,z,-1.27,()=>{
   for(const s of [-1,1])M.at(s*1.25,0,-.1,s*.42,()=>{const n=5;for(let j=0;j<3;j++)for(let i=0;i<n-(j===2?0:j%2);i++){if(j===2&&i%2)continue;const X=(i-(n-1-(j%2&&j<2?1:0))/2)*.33;M.ball(X+r(-.02,.02),.13+j*.235,r(-.02,.02),.195,.155,.20,B9,0,7,{bump:.10})}M.lathe(0,-.03,0,[[1.0,0],[.95,.06],[.74,.105],[.5,.14]],B9,0,12,{sz:.36})})
   for(let j=0,k=3;k>0;j++,k--)for(let a9=0;a9<k;a9++)for(let b9=0;b9<k;b9++)M.ball((a9-(k-1)/2)*.17,.085+j*.128,-.42+(b9-(k-1)/2)*.17,.088,.088,.088,B9,0,7)
   M.lathe(0,-.03,-.42,[[.42,0],[.385,.06],[.30,.08],[.16,.10]],B9,0,10)
  });const m=M.build(town,{cast:true});m.name='fort12';m.userData.q='sans12';m.userData.fete=true;m.visible=false;B.fort=m
  if(!R.software){const g=new T.IcosahedronGeometry(1,2);B.vue=new T.InstancedMesh(g,new T.MeshLambertMaterial({color:0xe6ecf6,emissive:0x2a3450,emissiveIntensity:.35}),B.max);B.vue.frustumCulled=false;B.vue.count=0;B.vue.castShadow=false;world.add(B.vue)
   const c=new T.BufferGeometry();c.setAttribute('position',new T.BufferAttribute(new Float32Array(26*3),3));B.courbe=new T.Points(c,new T.PointsMaterial({color:0xffffff,size:.085,transparent:true,opacity:.85,depthWrite:false,fog:false}));B.courbe.frustumCulled=false;B.courbe.visible=false;B.courbe.renderOrder=5;world.add(B.courbe)}
  B.solides=[-1.25,0,1.25].map(u=>({x:x+u*cos(-1.27)-.42*sin(-1.27)*(u?0:1),z:z-u*sin(-1.27)-.42*cos(-1.27)*(u?0:1),r:u?.62:.40,tall:false}))
  doors.push({id:'boules',name:'Bataille de boules de neige',get x(){return B.fort?.userData.la&&!B.on?B.lieu.x+1.15:-999},z:B.lieu.z+.35,facing:-1.27,reach:1.9,open:()=>B.commencer()});B.prete=true
 }
 // ---- Une boule part ----------------------------------------------------------------------------------
 // La vitesse d'arrivée est choisie, la hauteur suit : la boule tombe là où l'on vise.
 const vers=(x,y,z,X,Y,Z,v=V0)=>{const L=hypot(X-x,Z-z)||.01,T9=max(.22,L/v);return [(X-x)/T9,(Y-y)/T9+G9*T9/2,(Z-z)/T9,T9]}
 B.lance=(de,X,Y,Z,v=V0)=>{const q=toWorld(X,Z),m=de===a?[a.x-sin(a.h)*.42+cos(a.h)*.24,a.floor+1.28,a.z-cos(a.h)*.42-sin(a.h)*.24]:(()=>{const p=toWorld(de.x-sin(de.h)*.3,de.z-cos(de.h)*.3);return [p.x,ground(de.x,de.z)+1.22*de.size,p.z]})();const [vx,vy,vz]=vers(...m,q.x,Y,q.z,v);B.balles.push({de,x:m[0],y:m[1],z:m[2],vx,vy,vz,t:0,vu:new Set()});if(B.balles.length>B.max)B.balles.shift();foley(900,260,.10,de===a?.16:.07)}
 // Elle s'écrase : une poignée de neige, une marque au sol, rien de plus.
 const eclate=(q,h=0)=>{fumees.eclats?.(q.x,q.y,q.z,h,{n:9,v:1.8,taille:.055,teinte:[.80,.86,.96],ouvert:tau});fumees.poussiere?.(q.x,q.y-.1,q.z,{n:3,v:.7,taille:.26,force:.42,vie:.6,haut:.4,rayon:.08,teinte:[.86,.91,1.]});foley(480,120,.14,.13);tone(150,90,.07,'sine',.03)}
 const rires=n=>{const f=n.size<1?520:300;for(let i=0;i<4;i++)later?.(()=>tone(f*(1.08-.05*i),f*(.9-.04*i),.075,'triangle',.028),i*95)}
 // ---- Les voisins ----------------------------------------------------------------------------------------
 // Chacun garde ses distances, se penche pour ramasser, arme son bras, lance, et s'écarte quand une boule arrive.
 metiers.ramasse12=(Q,n,T9)=>{const k=sin(PI*clamp(T9/.75));Q.urx=-.95*k;Q.py=-.10*k;Q.trx=.25*k;mainD(Q,.12,.20+.4*(1-k),-.30);mainG(Q,-.10,.22+.4*(1-k),-.30);coudes(Q,.5,-.4,.5)}
 metiers.arme12=(Q,n,T9)=>{const k=ease(clamp(T9/.35));mainD(Q,.34,mix(.7,1.28,k),mix(0,.20,k));mainG(Q,-.26,.92,-.34*k);coudes(Q,.7,-.1,.6);Q.ury=.35*k;Q.sourcil=.5;Q.bouche=.3}
 metiers.jette12=(Q,n,T9)=>{const k=ease(clamp(T9/.16));mainD(Q,mix(.34,.06,k),mix(1.28,.86,k),mix(.20,-.42,k));mainG(Q,-.30,.66,.06);coudes(Q,.7,-.1,.6);Q.ury=mix(.35,-.40,k);Q.urx=-.16*k;Q.bouche=.7}
 metiers.touche12=(Q,n,T9)=>{const k=clamp(1-T9/.35);sursaute?.(Q,n,k);if(T9>.3)rit(Q,n,clamp((T9-.3)*4))}
 const change=(j,e,t9)=>{j.etat=e;j.reste=t9;const n=j.n,k={ramasse:'ramasse12',arme:'arme12',jette:'jette12',touche:'touche12'}[e];n.action=k||'marche';n.T0=n.T;if(k)n.vx=n.vz=0}
 const but=j=>{const n=j.n;let best=null,s=-1e9;for(let k=0;k<8;k++){const h=rand()*tau,r=5+rand()*4,x=here.x+r*sin(h),z=here.z+r*cos(h);if(hypot(x,z-67)>13.6||hypot(x,z-67)<3.3||!clearView(x,z,.5))continue;const q=-hypot(x-n.x,z-n.z)*.6-B.joueurs.reduce((u,o)=>o===j?u:u+3/(1+hypot(o.n.x-x,o.n.z-z)),0)+rand()*2;if(q>s){s=q;best=[x,z]}}j.but=best||[n.x,n.z];j.presse=1.4+rand()*1.6}
 function joue(j,d){
  const n=j.n;j.reste-=d;n.haut=0;n.assis=false;n.sursaut=max(0,(n.sursaut||0)-d*2);j.alerte=max(0,(j.alerte||0)-d)
  // Une boule arrive droit sur lui : un pas de côté, une fois sur deux, selon l'œil de chacun.
  if(j.etat!=='touche')for(const q of B.balles)if(q.de!==n&&!q.vu.has(n)){const p=toTown(q.x,q.z),L=hypot(p.x-n.x,p.z-n.z);if(L>4.2)continue;const w=toWorld(n.x,n.z),vx=q.vx,vz=q.vz,V9=hypot(vx,vz)||1,e=abs((w.x-q.x)*vz-(w.z-q.z)*vx)/V9;if((w.x-q.x)*vx+(w.z-q.z)*vz<0||e>.8)continue;q.vu.add(n);if(rand()<j.vif){const s=rand()<.5?-1:1,o=toTown(vz/V9*s,-vx/V9*s);j.pas=[o.x,o.z];j.alerte=.34;j.etat='esquive';j.reste=.34;n.action='marche';if(rand()<.4)rires(n)}}
  if(j.etat==='esquive'){const v=3.6*d;avance(n,j.pas[0]*v,j.pas[1]*v);n.reel=2.4;tourneVers(n,atan2(n.x-here.x,n.z-here.z),d,6);if(j.reste<=0)change(j,'cherche',0);return}
  if(j.etat==='cherche'){
   if(!j.but)but(j);j.presse-=d;const fini=marche(n,j.but[0],j.but[1],n.size<1?3.5:2.9,d,.35),L=hypot(n.x-here.x,n.z-here.z);if(fini||j.presse<=0||n.bute>.5){j.but=null;n.bute=0;if(!j.boule){change(j,'ramasse',.75);foley(700,300,.12,.06)}else if(L<11)change(j,'arme',.42+rand()*.35)}
   if(n.id&&rand()<d*.12)n.bavard=.8;return}
  n.vx=n.vz=0;n.reel=0;const cible=j.cible||(j.cible=rand()<.62||B.joueurs.length<2?a:(o=>o===j?a:o.n)(B.joueurs[rand()*B.joueurs.length|0])),C=cible===a?here:cible;tourneVers(n,atan2(n.x-C.x,n.z-C.z),d,j.etat==='touche'?2:9)
  if(j.reste>0)return
  if(j.etat==='ramasse'){j.boule=true;j.cible=null;change(j,'cherche',0)}
  else if(j.etat==='arme'){change(j,'jette',.34);j.boule=false;const T9=hypot(C.x-n.x,C.z-n.z)/V0,e=.55,vx=cible===a?joueurV[0]:C.vx||0,vz=cible===a?joueurV[1]:C.vz||0;B.lance(n,C.x+vx*T9*.7+(rand()-.5)*e*2,(cible===a?a.floor+1.0:ground(C.x,C.z)+.95*C.size)+(rand()-.5)*.35,C.z+vz*T9*.7+(rand()-.5)*e*2)}
  else{j.cible=null;change(j,'cherche',0)}
 }
 {const v0=vieDuJour;vieDuJour=function(n,d){const j=n.jeu12;if(!j)return v0(n,d);if(B.on)joue(j,d);return true}}
 // ---- Commencer, finir -------------------------------------------------------------------------------------
 B.commencer=()=>{
  if(B.on||pastime||roomNow||!roam.active)return;if(a.ride)dismount(a,true);closeSheet();hush();goal=null
  const veut=n=>n.x>-60&&!n.assis&&!n.keeps&&!['garin'].includes(n.id)&&!(n.vie?.forge)&&!(n.spec?.held?.length),L=[...folk.filter(n=>n.size<1),...folk.filter(n=>n.size>=1&&veut(n)&&!n.absent&&n.close<26).sort((p,q)=>p.close-q.close)].slice(0,5)
  B.joueurs=L.map((n,i)=>{const h=(i-(L.length-1)/2)*.55+atan2(-here.x,67-here.z),x=here.x+7*sin(h),z=here.z+7*cos(h),q=hypot(x,z-67),e=q<4?4/max(q,.1):1;if(n.cause)finit?.(n.cause);if(n.absent||n.close>17||n.dedans){n.x=x*e;n.z=67+(z-67)*e;n.absent=false;n.voile=1;n.dedans=null}const j={n,etat:'cherche',reste:0,but:null,boule:i%2===0,vif:n.size<1?.58:.40,avant:{jour:n.jour&&{...n.jour}}};n.jeu12=j;n.assis=false;n.bute=0;n.pense=0;return j})
  B.on=true;B.touches=B.recues=0;B.mains=3;B.t=0;B.balles.length=0;hudKey='';montrerHud(true);say(B.joueurs.length?'Lance ! Garde le doigt pour viser toi-même.':'Personne dehors. Vise le bonhomme de neige !',3.2);tone(523,784,.16,'triangle',.06);tone(784,1046,.2,'triangle',.05);signal('boules',{debut:true})
 }
 B.finir=(dit=true)=>{
  if(!B.on)return;B.on=false;B.vise=0;for(const j of B.joueurs){const n=j.n;delete n.jeu12;n.action='marche';n.T0=n.T;n.reel=0;n.wave=1.4;if(n.jour){n.jour.saute=false}}
  B.joueurs=[];B.balles.length=0;montrerHud(false);if(B.courbe)B.courbe.visible=false;if(a.pose===poseBoule)a.pose=null;hudKey=''
  if(B.touches>B.record){B.record=B.touches;keep.set('boules',B.record)}if(dit&&roam.active){a.cheerful=2;const n=B.touches;speak('Belle bataille !',(n?n+(n>1?' touches':' touche'):'Tout le monde a esquivé')+(B.recues?' · '+B.recues+' reçue'+(B.recues>1?'s':''):' · pas une reçue')+(n&&n===B.record?'\nTon plus beau score !':B.record?'\nTon record : '+B.record:'')+'\nTout le monde rit, et personne n’a mal.',[['Encore !',()=>B.commencer()],['J’ai froid aux doigts',hush]])}signal('boules',{fin:true,touches:B.touches})
 }
 // ---- Ton bras ------------------------------------------------------------------------------------------------
 // Bras droit : il arme, il lance, il ramasse. Le corps suit le regard.
 const pRam=V(.10,.22,-.42),pArme=V(.42,1.30,.16),pJet=V(.04,.80,-.62)
 function poseBoule(A9,B9){const g=B.geste,r=B.ramasse;if(r>0){const k=sin(PI*clamp(1-r/.55));B9.lerp(pRam,k);A9.lerp(pRam,k*.8)}else if(B.vise>0)B9.lerp(pArme,ease(clamp(B.vise*6)));else if(g>0){const k=1-g/.30;B9.lerp(pArme,clamp(1-k*4));B9.lerp(pJet,sin(PI*clamp(k*.9+.1)))}}
 // La cible toute trouvée : le plus proche dans le champ, un peu en avance sur sa course.
 B.cible=()=>{const v=camera.getWorldDirection(new T.Vector3()),h=atan2(v.x,v.z)-gateAngle;let best=null,s=1e9;for(const j of B.joueurs){const n=j.n,L=hypot(n.x-here.x,n.z-here.z),e=abs(angleDiff(atan2(n.x-here.x,n.z-here.z),h));if(L>14||e>1.15)continue;const q=L+e*7;if(q<s){s=q;best=n}}return best}
 const bonhommes=()=>typeof fete12==='object'&&fete12.on?fete12.bonshommes:[]
 B.tirer=(fort=0)=>{
  if(!B.on||B.ramasse>0||B.geste>.12)return;if(!B.mains){B.ramasser();return}
  B.mains--;B.geste=.30;let X,Y9,Z;const c=fort?null:B.cible();if(c){const L=hypot(c.x-here.x,c.z-here.z),T9=L/V0;X=c.x+(c.vx||0)*T9*.8;Z=c.z+(c.vz||0)*T9*.8;Y9=ground(X,Z)+.95*c.size}
  else{const v=camera.getWorldDirection(new T.Vector3()),h=atan2(v.x,v.z)-gateAngle,L=fort||7.5;X=here.x+sin(h)*L;Z=here.z+cos(h)*L;Y9=ground(X,Z)+.5}
  const w=toWorld(X,Z);a.h=atan2(a.x-w.x,a.z-w.z);B.lance(a,X,Y9,Z);hud()
 }
 B.ramasser=()=>{if(B.ramasse>0||B.mains>=3)return;B.ramasse=.55;foley(620,240,.22,.12);hud()}
 B.portee=()=>4+9*(.5-.5*cos(min(1,B.vise/1.1)*PI))
 // ---- Ce que l'on voit -----------------------------------------------------------------------------------------
 let boite=null,bouton,compte,points
 function monter(){
  if(boite||typeof document.createElement!=='function'||!document.body?.append)return;const o=make('div');if(!o.append)return;o.id='boules12';o.hidden=true
  compte=make('div','score12');compte.setAttribute?.('role','status');bouton=make('button','jet12');bouton.type='button';points=make('span','mains12');bouton.append(make('strong','','Lancer'),points)
  el('#leavePlay',o=>o.addEventListener?.('click',()=>{if(B.on)B.finir()})) // « Quitter », là où il est toujours
  const appuie=e=>{e.preventDefault?.();if(!B.on)return;if(!B.mains){B.ramasser();return}B.vise=.001;bouton.setPointerCapture?.(e.pointerId)},lache=e=>{e.preventDefault?.();if(!B.vise)return;const v=B.vise;B.vise=0;B.tirer(v>.26?B.porteeDe(v):0)}
  B.porteeDe=v=>{const q=B.vise;B.vise=v;const p=B.portee();B.vise=q;return p}
  bouton.addEventListener('pointerdown',appuie);bouton.addEventListener('pointerup',lache);bouton.addEventListener('pointercancel',()=>B.vise=0);bouton.addEventListener('click',e=>{if(e.detail===0)B.tirer()}) // clavier et manette : un appui, un lancer
  o.append(compte,bouton);document.body.append(o);boite=o
 }
 const hud=()=>{if(!boite)return;compte.textContent=B.touches+(B.touches>1?' touches':' touche')+(B.recues?' · '+B.recues+' reçue'+(B.recues>1?'s':''):'');bouton.firstChild.textContent=B.mains?'Lancer':'Ramasser';bouton.setAttribute('aria-label',B.mains?'Lancer une boule de neige, il en reste '+B.mains:'Ramasser de la neige');points.textContent='●'.repeat(B.mains)+'○'.repeat(3-B.mains)}
 const montrerHud=v=>{monter();if(boite)boite.hidden=!v;document.body?.classList?.toggle('bataille12',v);if(v)hud()}
 // ---- Chaque image ------------------------------------------------------------------------------------------------
 const place=new T.Object3D()
 B.avancer=d=>{
  if(!B.prete)return;const haute=saisons12.air.sol>.45;if(!B.on){saisons12.montrer(B.fort,'coeur',haute);saisons12.obstacles(B.solides,haute)}
  if(B.on&&(!roam.active||roomNow||saisons12.air.sol<.2||sheet||hypot(here.x,here.z-67)>24)){B.finir(roam.active&&!roomNow&&!sheet);}
  if(B.on){el('#leavePlay',o=>{if(o.hidden)o.hidden=false});B.t+=d;if(B.vise>0)B.vise+=d;if(B.geste>0)B.geste=max(0,B.geste-d);if(B.ramasse>0&&(B.ramasse-=d)<=0){B.ramasse=0;B.mains=3;hud()}if(a.pose!==poseBoule&&!a.pose)a.pose=poseBoule
   if(B.vise>.26){const v=camera.getWorldDirection(new T.Vector3());a.h+=angleDiff(atan2(-v.x,-v.z),a.h)*min(1,d*12)}}
  for(let i=B.balles.length-1;i>=0;i--){const q=B.balles[i];q.t+=d;let mort=false
   for(let k=0;k<3&&!mort;k++){const e=d/3;q.x+=q.vx*e;q.y+=q.vy*e-G9*e*e/2;q.z+=q.vz*e;q.vy-=G9*e;const p=toTown(q.x,q.z),sol=ground(p.x,p.z)
    if(q.y<sol+.05){q.y=sol+.06;eclate(q);if(typeof foulees12==='object'&&foulees12.marque)foulees12.marque(p.x,p.z,q.t*9,'boule',.7);mort=true;break}
    if(q.de!==a&&q.t>.12){const y=q.y-a.floor;if(hypot(q.x-a.x,q.z-a.z)<.44&&y>.05&&y<1.75){eclate(q,atan2(-q.vx,-q.vz));B.recues++;hud();a.cheerful=max(a.cheerful||0,.9);if(typeof jolt==='function')jolt(.10);if(q.de.wave!==undefined)rires(q.de);mort=true;break}}
    for(const j of B.joueurs){const n=j.n;if(n===q.de)continue;const y=q.y-ground(n.x,n.z);if(hypot(p.x-n.x,p.z-n.z)<.40*max(.85,n.size)&&y>.05&&y<1.62*n.size){eclate(q,atan2(-q.vx,-q.vz));rires(n);if(q.de===a){B.touches++;hud();tone(880,1174,.09,'triangle',.05)}n.sursaut=.6;j.boule=false;j.but=null;change(j,'touche',1.25);mort=true;break}}
    if(!mort)for(const s of bonhommes())if(hypot(p.x-s.x,p.z-s.z)<.46*s.s&&q.y<1.7*s.s){eclate(q);mort=true;break}
    if(!mort&&q.y<4.5&&!clearView(p.x,p.z,q.y)){eclate(q);mort=true}
    if(q.t>4)mort=true}
   if(mort)B.balles.splice(i,1)}
  if(B.vue){let i=0;for(const q of B.balles){place.position.set(q.x,q.y,q.z);place.rotation.set(q.t*9,q.t*5,0);place.scale.setScalar(.078);place.updateMatrix();B.vue.setMatrixAt(i++,place.matrix)}if(i||B.vue.count){B.vue.count=i;B.vue.instanceMatrix.needsUpdate=true}B.vue.visible=i>0
   const montre=B.on&&B.vise>.26;B.courbe.visible=montre;if(montre){const v=camera.getWorldDirection(new T.Vector3()),h=atan2(v.x,v.z),L=B.portee(),X=a.x+sin(h)*L,Z=a.z+cos(h)*L,x=a.x-sin(a.h)*.42+cos(a.h)*.24,y=a.floor+1.28,z=a.z-cos(a.h)*.42-sin(a.h)*.24,[vx,vy,vz,T9]=vers(x,y,z,X,a.floor+.5,Z),P=B.courbe.geometry.attributes.position;for(let i=0;i<26;i++){const u=T9*(i+1)/26*1.08;P.setXYZ(i,x+vx*u,max(a.floor+.05,y+vy*u-G9*u*u/2),z+vz*u)}P.needsUpdate=true}}
 }
 // ---- Branchements ---------------------------------------------------------------------------------------------------
 {const f=findAction;findAction=()=>{if(B.on){nearShop=nearDoor=talkTo=guestNear=null;return}f()}}
 if(typeof roam==='object'&&roam.key){const cle=roam.key;roam.key=function(k,...q){if(B.on&&!sheet&&!speech){if(['act','take','hit'].includes(k)){B.tirer();return}if(k==='leave'||k==='menu'&&false){B.finir();return}}return cle.call(this,k,...q)}}
 {const q=quarter;quarter='coeur';works.push(batir);quarter=q}
 let avant=0;listeners.push(name=>{if(name!=='draw')return;const n=horloge12(),d=clamp(n-avant,0,.05);avant=n;if(roam.active||B.on)B.avancer(paused?0:d)})
}
//@@ patinage.js
'use strict'
// Le patinage. La fontaine a gelé et débordé : un anneau de glace fait le tour de la place. On chausse les patins au bord, on se laisse glisser,
// on tourne, on saute, on file sur une jambe ; les voisins s'approchent et applaudissent. On ne tombe pas : la glace pardonne tout.
const patinage12={on:false,x:0,z:0,vx:0,vz:0,phase:0,sorte:'',u:0,tenu:0,faites:0,tour:0,public:[],figures:{pirouette:['Pirouette',1],saut:['Saut tourné',2],double:['Double saut',4],arabesque:['Arabesque',8],boucle:['Le grand tour',16]}}
{
 const P=patinage12,O={x:square.x,z:square.z},R0=4.45,R1=8.0,ouvert=()=>typeof fete12==='object'&&fete12.on&&fete12.posee&&!P.on
 P.lire=()=>{const n=keep.get('patins',0);P.vues=Number.isInteger(n)?n&31:0};P.lire()
 {const q=quarter;quarter='coeur';works.push(()=>{doors.push({id:'patins',name:'Chausser les patins',get x(){return ouvert()?-2.5:-999},z:58.05,facing:PI,reach:1.5,open:()=>P.commencer()})});quarter=q}
 // ---- Les jambes -----------------------------------------------------------------------------------------
 // Une jambe porte et plie, l'autre pousse vers le côté et revient ; pendant une figure, chacune a sa place.
 const marche9=gait,anime9=animate
 gait=function(p,d,X,Z,height,flop){
  if(!p.patine){marche9(p,d,X,Z,height,flop);return}
  const s=P.sorte,u=P.u,v=min(1,hypot(P.vx,P.vz)/4),cy=sin(P.phase);p.pelvis=mix(p.pelvis,0,.2)
  for(const l of p.legs){const {leg,thigh,shin,knee,foot,f}=l,pousse=max(0,cy*f)*v;leg.rotation.y=0;leg.position.set(f*.18,0,0);let ax=f*(.02+.20*pousse),ay=.151+.09*pousse*pousse,az=.02+.30*pousse,rx=.35*pousse
   if(s==='arabesque'&&f<0){ax=f*.02;ay=.151+.52*u;az=.02+.62*u;rx=1.15*u}
   else if(s==='pirouette'&&f<0){ax=f*(-.10)*u;ay=.151+.22*u;az=-.10*u;rx=-.2*u}
   else if((s==='saut'||s==='double')){ax=f*mix(.03,-.055,u);ay=.151+.05*u;az=.03*u;rx=.45*u}
   const hip=V(p.body.position.x*.66,height+.025,p.body.position.z*.72),ank=V(ax,ay,az),axis=ank.clone().sub(hip),bend=V(0,.25,-1).projectOnPlane(axis.clone().normalize()).normalize(),mid=hip.clone().lerp(ank,.5).addScaledVector(bend,Math.sqrt(max(.002,.34**2-axis.lengthSq()/4)))
   knee.position.copy(mid);l.b.knee.position.copy(mid);foot.position.copy(ank);foot.rotation.set(rx,-.12*f*(1+pousse*3),0)
   jamber13(p,l,hip,mid,ank,bend)
   l.px=null;l.swing=null}
 }
 animate=function(p,d){anime9(p,d);if(!p.patine)return;const s=P.sorte,u=P.u,v=min(1,hypot(P.vx,P.vz)/4);p.rig.position.y+=(P.haut||0)-.030*v*(s?0:1);p.body.rotation.x+=s==='arabesque'?.62*u:s?0:.16*v;p.body.rotation.z+=(P.penche||0)}
 const hD=V(),hG=V();function bras12(A9,B9){const s=P.sorte,u=P.u,v=min(1,hypot(P.vx,P.vz)/4),b=sin(P.phase)*.16*v
  if(s==='pirouette'||s==='saut'||s==='double'){hG.set(-.10,mix(.92,s==='pirouette'?1.55:1.0,u),-.22);hD.set(.10,mix(.92,s==='pirouette'?1.55:1.0,u),-.22)}
  else if(s==='arabesque'){hG.set(-.74,1.06,-.14);hD.set(.74,1.06,-.14)}else{hG.set(-.50,.80,-.10-b);hD.set(.50,.80,-.10+b)}
  const k=s?u:.86;A9.lerp(hG,k);B9.lerp(hD,k)}
 // ---- Le public --------------------------------------------------------------------------------------------
 metiers.bravo12=(Q,n,T9)=>{const k=abs(sin(T9*9+(n.graine||0)));mainD(Q,.03+.16*k,1.02,-.30);mainG(Q,-.03-.16*k,1.02,-.30);coudes(Q,.9,-.2,.2);Q.bouche=.45+.3*k;Q.sourcil=.7;Q.py=.014*k;Q.trx=.06}
 {const v0=vieDuJour;vieDuJour=function(n,d){const j=n.public12;if(!j)return v0(n,d)
  if(j.reste>0){j.reste-=d;n.vx=n.vz=0;n.reel=0;if(n.action!=='bravo12'){n.action='bravo12';n.T0=n.T}tourneVers(n,atan2(n.x-here.x,n.z-here.z),d,6);if(j.reste<=0)n.action='marche';return true}
  if(hypot(n.x-j.x,n.z-j.z)>.35&&!(n.bute>.8)){marche(n,j.x,j.z,2.1,d,.3);return true}
  n.vx=n.vz=0;n.reel=0;n.bute=0;tourneVers(n,atan2(n.x-here.x,n.z-here.z),d,4);return true}}
 const reunir=()=>{const L=folk.filter(n=>!n.absent&&n.x>-60&&!n.assis&&!n.keeps&&!n.jeu12&&!n.dedans&&!n.vie?.forge&&!(n.haut>.1)&&n.close<24).sort((p,q)=>p.close-q.close).slice(0,6);P.public=L;L.forEach((n,i)=>{const h=atan2(n.x-O.x,n.z-O.z)+(rand()-.5)*.3;if(n.cause)finit(n.cause);n.public12={x:O.x+sin(h)*(R1+1.15+.3*(i%2)),z:O.z+cos(h)*(R1+1.15+.3*(i%2)),reste:0};n.bute=0})}
 const applaudir=k=>{for(const n of P.public)if(n.public12)n.public12.reste=1.6+rand()*.9+k*.4;for(let i=0;i<10+8*k;i++)later?.(()=>foley(1500+900*rand(),900,.03,.035+.02*k),i*70+rand()*50);if(k>1)cheer(.45)}
 // ---- Commencer, finir ----------------------------------------------------------------------------------------
 P.commencer=()=>{
  if(P.on||pastime||roomNow||!roam.active)return;if(a.ride)dismount(a,true);hush();closeSheet();goal=null;P.on=true;Object.assign(P,{x:here.x,z:here.z,vx:0,vz:0,phase:0,sorte:'',u:0,tenu:0,faites:0,tour:0,entre:0,de:[here.x,here.z],angle:atan2(here.x-O.x,here.z-O.z),haut:0,penche:0,fil:0,clic:false,muet:false,dite:false,serie:new Set()});a.patine=1;a.pose=bras12
  pastime={kind:'patin',label:'Pirouette',time:0,shot:{yaw,zoom:6.2,pitch:.20,k:3,x:0,y:.1,z:0},step:pas,key(k){if(k==='leave')P.finir();else if(k==='act')P.clic=true},end:()=>P.finir()};reunir();say('Touche : une figure. Garde le doigt : une jambe.',4);foley(1900,600,.16,.10);hudKey=''
 }
 P.finir=()=>{if(!P.on)return;P.on=false;a.patine=0;if(a.pose===bras12)a.pose=null;pastime=null;hudKey='';a.v=0;for(const l of a.legs){l.px=null;l.swing=null}
  const h=atan2(here.x-O.x,here.z-O.z),x=O.x+sin(h)*(R1+.75),z=O.z+cos(h)*(R1+.75),w=toWorld(x,z);a.x=w.x;a.z=w.z;here={x,z};a.floor=ground(x,z);for(const n of P.public)delete n.public12;P.public=[];if(roam.active&&P.serie.size){a.cheerful=1.6;say(P.serie.size>1?'Belle glisse : '+P.serie.size+' figures':'Belle glisse',2.6)}}
 // ---- Les figures ---------------------------------------------------------------------------------------------------
 P.figure=k=>{if(P.sorte&&P.sorte!=='arabesque')return;const V9=hypot(P.vx,P.vz);k??=V9<2.1?'pirouette':V9>4.3?'double':'saut';P.sorte=k;P.fil=0;P.u=0;P.h0=a.h;if(k==='pirouette')foley(1400,900,.5,.07);else foley(900,1700,.12,.14);tone(k==='pirouette'?660:523,880,.22,'triangle',.05)}
 const reussie=k=>{const [nom,bit]=P.figures[k];P.serie.add(k);const neuve=!(P.vues&bit);P.vues|=bit;if(neuve)keep.set('patins',P.vues);P.faites++;const tout=P.vues===31&&neuve;say(nom+(tout?' ! Tu connais toutes les figures':neuve?' ! Première fois':' !'),2.2);applaudir(tout?2:P.serie.size>2?1:0)}
 function pas(d){
  const p=pastime;p.time+=d;const c=controls(),dir=c.dir-gateAngle
  // Un appui bref fait une figure au relâcher ; un doigt (ou une touche) qui reste posé garde la jambe levée.
  if(P.clic&&!held){P.clic=false;if(!P.muet&&P.entre===1)P.figure();P.muet=false}
  // On entre sur la glace en trois quarts de seconde.
  if(P.entre<1){P.entre=min(1,P.entre+d/.75);const k=ease(P.entre),r=mix(hypot(P.de[0]-O.x,P.de[1]-O.z),6.6,k);P.x=O.x+sin(P.angle)*r;P.z=O.z+cos(P.angle)*r;if(P.entre===1){P.vx=-sin(P.angle)*.2+cos(P.angle)*1.4;P.vz=-cos(P.angle)*.2-sin(P.angle)*1.4}}
  else{
   const vol=P.sorte==='saut'||P.sorte==='double',f=vol?0:c.strength*5.4*(P.sorte==='pirouette'?.15:P.sorte==='arabesque'?.45:1);P.vx+=-sin(dir)*f*d;P.vz+=-cos(dir)*f*d;const g=Math.exp(-d*(P.sorte==='pirouette'?1.6:P.sorte==='arabesque'?.16:.42));P.vx*=g;P.vz*=g;const v=hypot(P.vx,P.vz);if(v>5.6){P.vx*=5.6/v;P.vz*=5.6/v}
   P.x+=P.vx*d;P.z+=P.vz*d;const dx=P.x-O.x,dz=P.z-O.z,r=hypot(dx,dz)||1,n=[dx/r,dz/r],s=P.vx*n[0]+P.vz*n[1]
   // Au bord, la glace renvoie doucement le long de l'anneau.
   for(const [lim,sens] of [[R1,1],[R0,-1]]){const e=(r-lim)*sens;if(e>-.55&&s*sens>0){const k=min(1,(e+.55)/.55)*min(1,d*14);P.vx-=n[0]*s*k*1.05;P.vz-=n[1]*s*k*1.05}if(e>0){P.x=O.x+n[0]*lim;P.z=O.z+n[1]*lim}}
   // La petite scène, un bonhomme, un banc : on les contourne, comme à pied.
   const q9=settle({x:P.x,z:P.z},.40),mx=q9.x-P.x,mz=q9.z-P.z,ml=hypot(mx,mz);if(ml>.001&&ml<1.5){P.x=q9.x;P.z=q9.z;const u=mx/ml,w9=mz/ml,s9=P.vx*u+P.vz*w9;if(s9<0){P.vx-=u*s9*1.05;P.vz-=w9*s9*1.05}}
   const a9=atan2(P.x-O.x,P.z-O.z),q=angleDiff(a9,P.angle);P.angle=a9;P.tour=v>1.2?P.tour+q:0;if(abs(P.tour)>tau){P.tour=0;if(!P.sorte)reussie('boucle')}
  }
  const v=hypot(P.vx,P.vz),w=toWorld(P.x,P.z);a.x=w.x;a.z=w.z;here={x:P.x,z:P.z};a.floor=ground(P.x,P.z);a.v=0;const cap9=atan2(-P.vx,-P.vz)+gateAngle,vire=angleDiff(cap9,a.h);P.haut=0
  if(!P.sorte||P.sorte==='arabesque'){if(v>.35)a.h+=vire*min(1,d*6);P.phase+=d*(2.2+v*1.15)*(c.strength>.1&&!P.sorte?1:.25);P.penche=mix(P.penche,clamp(-vire*.5,-.24,.24)*min(1,v/2.5),min(1,d*6));if(abs(vire)>.28&&v>2.6&&rand()<d*16)fumees.poussiere?.(a.x,a.floor+.03,a.z,{n:1,v:.7,taille:.16,force:.4,vie:.4,haut:.35,rayon:.10,teinte:[.86,.93,1.]});if(v>1.4&&(P.son=(P.son||0)-d)<0){P.son=.34-.02*v;foley(2600+500*rand(),1500,.20,.012+.006*v)}}
  // Une jambe levée tant que le doigt reste posé.
  P.tenu=held&&P.entre===1&&(!P.sorte||P.sorte==='arabesque')?P.tenu+d:0
  if(P.tenu>.30&&v>.9&&!P.sorte){P.sorte='arabesque';P.u=0;P.fil=0}
  if(P.sorte==='arabesque'){P.muet=held;const tient=held&&v>.7;P.u=clamp(P.u+(tient?d*3.2:-d*3.6));P.fil+=tient?d:0;if(tient&&P.fil>1.25&&!P.dite){P.dite=true;reussie('arabesque')}if(!tient&&P.u<=0){P.sorte='';P.dite=false}}
  else if(P.sorte){P.fil+=d;const k=P.sorte,T9=k==='pirouette'?1.65:k==='double'?.86:.66,x=min(1,P.fil/T9),tours=k==='pirouette'?3:k==='double'?2:1;P.u=ease(min(1,x*5))*ease(min(1,(1-x)*4.5));a.h=P.h0+tours*tau*(x*x*(3-2*x))+(k==='pirouette'?0:angleDiff(cap9,P.h0)*x);if(k!=='pirouette')P.haut=(k==='double'?.92:.62)*4*x*(1-x);if(x===1){a.h=P.h0+(k==='pirouette'?0:angleDiff(cap9,P.h0));P.sorte='';P.haut=0;if(k!=='pirouette'){foley(1300,420,.14,.18);fumees.poussiere?.(a.x,a.floor+.03,a.z,{n:4,v:1.1,taille:.22,force:.45,vie:.5,haut:.4,rayon:.14,teinte:[.86,.93,1.]})}reussie(k)}}
  const nom=v<2.1?'Pirouette':v>4.3?'Double saut':'Saut';if(p.label!==nom){p.label=nom;hudKey=''}
  // La caméra revient derrière le patineur quand aucun doigt ne la tient, et ne tourne pas avec les pirouettes.
  if(v>1.1&&!fingers.size&&(!P.sorte||P.sorte==='arabesque')){const off=angleDiff(a.h,yaw);yaw+=sin(clamp(off,-PI/2,PI/2))*(abs(off)>2.6?0:1)*d*1.25}
  p.shot.yaw=yaw;p.shot.zoom=mix(p.shot.zoom,6.0+v*.22,.05)
 }
 listeners.push(name=>{if((name==='round'||name==='room'||name==='town')&&P.on)P.finir();if(name==='partie')P.lire()})
}
//@@ cadeaux.js
'use strict'
// Les cadeaux de l'hiver qui se portent : la cape d'hiver, le cimier étoile, l'écharpe, et le bonnet du compagnon. Ceux qui se posent chez soi sont dans veillee.js.
// Rien ici ne change un coup : ce sont des choses à porter ou à regarder. Elles attendent derrière les portes du calendrier (calendrier.js).
// Les nouveautés s'ajoutent toujours à la fin des listes : leur rang est écrit dans les codes de chevalier.
const cadeaux12={porte:{echarpe:false,bonnet:false}}
{
 const K=cadeaux12,rouge=0xc22a2f,ivoire=0xf6ead0
 // ---- La cape et le cimier ----------------------------------------------------------------------------------
 wares.cape.items.hiver={name:'Cape d’hiver',gift:'Derrière la douzième porte du calendrier',main:0x1f4a86,second:0xf2f6ff,hem:0xffffff,motif:'semis'}
 wares.cimier.items.etoile={name:'Étoile de l’hiver',gift:'Derrière la dernière porte du calendrier',kind:'etoile',main:0xffc84a,second:0xf4f8ff,glow:.35}
 {const forge0=forgeCrest;forgeCrest=k=>{if(k!=='etoile')return forge0(k);const M=new Smith().on('cimier'),{plumeA:A,plumeB:B,brass:G,gold:O}=hue
  // Huit branches à facettes, quatre longues et quatre courtes, posées dans un nid de givre.
  M.at(0,.46,0,0,()=>{const n=16,P=[...Array(n)].map((_,i)=>{const a9=i*tau/n,r=i%2?.085:i%4?.205:i%8?.30:.37;return [sin(a9)*r,cos(a9)*r]});for(const f of [-1,1])for(let i=0;i<n;i++){const p=P[i],q=P[(i+1)%n];M.patch((u,v)=>{const x=mix(p[0],q[0],u)*v,y=mix(p[1],q[1],u)*v;return [x,y,f*.070*(1-v),i%2?1:.80]},1,1,f*(i%2?1:-1)>0?A:O,{out:[0,0,-f]})}M.ball(0,0,0,.055,.055,.085,B,0,seg(12))})
  M.lathe(0,-.03,0,[[.10,0],[.115,.04],[.055,.09],[.034,.14],[.045,.17],[.030,.20]],G,0,seg(14));for(let i=0;i<9;i++){const a9=i*tau/9;M.ball(.075*sin(a9),.035+.012*(i%2),.075*cos(a9),.040,.032,.040,B,0,seg(7))}return M}}
 // ---- L'écharpe du chevalier ---------------------------------------------------------------------------------
 // Deux tours de laine sous le heaume, un pan sur le plastron, l'autre rejeté sur l'épaule.
 K.donner=(k,vrai=true)=>{K.porte[k]=vrai;K.habiller()}
 const echarpe=()=>{const M=new Mason(),n=22,tour=(r,y,q,c,k)=>M.strand([...Array(n+1)].map((_,i)=>{const h=tau*i/n;return [sin(h)*r*1.12,y+.014*sin(h*3+k)-.030*cos(h),-cos(h)*r]}),u=>q*(1+.07*sin(u*tau*7+k)),c,9,7,{flat:1.2});tour(.262,.535,.070,rouge,0);tour(.250,.605,.056,0xd8453f,2)
  const pan=(L,l,ry)=>{M.strand(L,u=>l*(.86+.18*u),rouge,9,7,{flat:.26});const a9=L.at(-1),b9=L.at(-2),dy=a9[1]-b9[1],dz=a9[2]-b9[2],dx=a9[0]-b9[0];for(const k of [-.55,-.15]){const X=a9[0]+dx*k,Y=a9[1]+dy*k,Z=a9[2]+dz*k;M.box(X,Y,Z,l*2.06,.030,l*.62,ivoire,9,{ry})}for(let i=0;i<6;i++)M.box(a9[0]+(i-2.5)*l*.34*cos(ry),a9[1]-.030,a9[2]-(i-2.5)*l*.34*sin(ry),.014,.066,.014,ivoire,9)}
  pan([[-.115,.545,-.300],[-.135,.44,-.365],[-.150,.32,-.392],[-.160,.19,-.392]],.080,0)
  return M.geometry()}
 // ---- Le bonnet du compagnon -----------------------------------------------------------------------------------
 // À la mesure de sa tête : le sommet du crâne et sa largeur se lisent dans la forme de la bête, entre les oreilles.
 const bonnet=F=>{if(F.bonnet12)return F.bonnet12;const g=F.g,P=g.attributes.position.array,I=g.attributes.skinIndex,W=g.attributes.skinWeight,e=I?.itemSize||4,n9=W?.normalized?255:1,k=F.id.tete,o=F.os[k].rest,L=[];let y=-9,z=0,r=0
  for(let i=0;i<P.length/3;i++){let v=0;for(let j=0;j<e;j++)if(I.array[i*e+j]===k)v+=W.array[i*e+j]/n9;if(v<.6)continue;const q=[P[i*3],P[i*3+1],P[i*3+2]];L.push(q);if(abs(q[0])<.03&&q[1]>y){y=q[1];z=q[2]}}
  for(const q of L)if(q[1]<y-.030&&q[1]>y-.075&&abs(q[2]-z)<.08)r=max(r,abs(q[0]));r=clamp(r||.08,.055,.13);if(y<-8)return F.bonnet12=null
  const M=new Mason(),n=12;M.at(0,y-o.y-.038,z-o.z+.008,0,()=>{M.lathe(0,0,0,[[r*1.02,.012],[r*1.06,.05],[r*.92,.098],[r*.50,.138],[0,.150]],rouge,9,n);M.lathe(0,0,0,[[r*1.03,-.014],[r*1.15,.004],[r*1.15,.032],[r*1.03,.046]],ivoire,9,n);M.ball(.004,.170,0,.034,.032,.034,ivoire,9,7,{bump:.2})},{rz:-.12,rx:.10});return F.bonnet12=M.geometry()}
 K.habiller=()=>{
  if(R.software||typeof a!=='object'||!a?.body)return
  if(K.porte.echarpe&&!K.echarpe){const m=K.echarpe=new T.Mesh(echarpe(),stoneWork??=cityMaterial());m.castShadow=false;m.name='echarpe12';a.body.add(m)}
  if(K.echarpe)K.echarpe.visible=!!K.porte.echarpe
  const B=typeof pals==='object'?pals.get(a)?.bete:null;if(K.bete!==B){K.bonnet?.removeFromParent();K.bonnet=null;K.bete=B}
  if(K.porte.bonnet&&B?.b?.tete&&!K.bonnet){const g=bonnet(B.F);if(g){const m=K.bonnet=new T.Mesh(g,stoneWork??=cityMaterial());m.castShadow=false;m.name='bonnet12';B.b.tete.add(m)}}
  if(K.bonnet)K.bonnet.visible=!!K.porte.bonnet
 }
 // La bête change de robe, l'armure s'enlève : on y regarde deux fois par seconde.
 let vu9=0;listeners.push(name=>{if(name==='draw'&&(K.porte.echarpe||K.porte.bonnet)&&(t-vu9>.5||t<vu9)){vu9=t;K.habiller()}})
}
//@@ calendrier.js
'use strict'
// Le calendrier de l'hiver. Vingt-quatre petites portes sur la façade d'une maison de la place.
// Pendant la fête, chaque duel gagné et chaque service rendu donnent une clé ; une clé ouvre la porte suivante, dans l'ordre, quand on veut.
// Rien n'est caché : une petite fenêtre montre ce que garde chaque porte. Rien n'expire : les clés et les portes attendent d'une année à l'autre,
// et le réglage « Toute l'année » garde la fête ouverte pour finir quand il plaît. Aucun achat n'ouvre une porte.
const calendrier12={clefs:0,ouvertes:0,lieu:{phi:.5,u:0,y:3.34,z:-.80},mots:[
 'La première fournée de l’hiver est pour toi. Souffle dessus : elle sort du four. Perrine',
 'On m’a dit que tu te battais dans la neige. Mets une écharpe, et passe te réchauffer au fournil. Perrine',
 'Ce matin, il y avait des pas de renard jusqu’à ma porte. Je lui ai laissé une miche. Ne le dis à personne. Perrine',
 'La ville est plus gaie depuis que tu y marches. Voilà, c’est dit. Joyeux hiver, chevalier. Perrine'],
 // Ce que garde chaque porte : genre, nom, valeur.
 portes:[['mot','Un mot de Perrine',0],['pieces','20 pièces',20],['objet','Une couronne de houx','couronne12'],['echarpe','Une écharpe de laine'],['pieces','25 pièces',25],['objet','Une guirlande de lampions','guirlande12'],
  ['mot','Un mot de Perrine',1],['bonnet','Un bonnet pour ton compagnon'],['objet','Une grande chaussette','bas12'],['pieces','30 pièces',30],['objet','Des pains d’épices','epices12'],['cape','La cape d’hiver','hiver'],
  ['mot','Un mot de Perrine',2],['objet','Une étoile de paille','paille12'],['pieces','35 pièces',35],['objet','Quatre bougies','bougies12'],['objet','Un traîneau de bois','traineau12'],['pieces','40 pièces',40],
  ['objet','Une boule à neige','boule12'],['mot','Un mot de Perrine',3],['objet','Un bonhomme qui ne fond pas','neige12'],['pieces','60 pièces',60],['objet','Un sapin de fête','sapin12'],['cimier','L’étoile de l’hiver','etoile']]}
{
 const C=calendrier12,N=C.portes.length,entier=(n,m)=>Number.isInteger(n)?clamp(n,0,m):0
 // ---- La sauvegarde ------------------------------------------------------------------------------------
 C.lire=()=>{const s=keep.get('calendrier',null)||{},g=typeof cadeaux12==='object'?cadeaux12.porte:{};C.ouvertes=entier(s.o,N);C.clefs=entier(s.c,N-C.ouvertes);g.echarpe=!!s.e&&C.ouvertes>3;g.bonnet=!!s.b&&C.ouvertes>7;if(typeof cadeaux12==='object')cadeaux12.habiller()
  // Une sauvegarde reprise ailleurs retrouve ce que ses portes ouvertes ont donné à porter.
  if(C.ouvertes>11&&!purse.owned.cape.includes('hiver'))purse.owned.cape.push('hiver');if(C.ouvertes>23&&!purse.owned.cimier.includes('etoile'))purse.owned.cimier.push('etoile');C.peindre3D?.()}
 C.tenir=()=>{const g=typeof cadeaux12==='object'?cadeaux12.porte:{};keep.set('calendrier',{c:C.clefs,o:C.ouvertes,e:g.echarpe?1:0,b:g.bonnet?1:0})}
 C.reste=()=>N-C.ouvertes;C.prete=()=>C.clefs>0&&C.reste()>0
 // ---- Gagner une clé --------------------------------------------------------------------------------------
 // Un duel gagné ou un service rendu, pendant la fête : une clé, jamais plus qu'il ne reste de portes.
 C.gagner=pourquoi=>{if(partie.courante==='visite'||!saisons12.enFete()||C.clefs>=C.reste())return false;C.clefs++;C.tenir();later?.(()=>{if(C.prete())say('Une clé du calendrier de l’hiver est à toi',3.2)},2600);signal('calendrier',{clef:true,pourquoi});C.rafraichir?.();return true}
 listeners.push((name,e)=>{
  if(name==='end'&&e?.win&&!e.draw&&!e.essai)C.gagner('duel')
  if(name==='service')C.gagner('service')
  if(name==='partie'||name==='ready')C.lire()
 })
 // ---- Ouvrir --------------------------------------------------------------------------------------------------
 C.ouvrir=()=>{
  if(!C.prete()||partie.courante==='visite')return null;const i=C.ouvertes,[g,nom,v]=C.portes[i];C.ouvertes++;C.clefs--
  if(g==='pieces'){purse.coins+=v;savePurse()}
  else if(g==='objet'){nid.stock[v]=(nid.stock[v]||0)+1;nidSave()}
  else if(g==='cape'||g==='cimier'){if(!purse.owned[g].includes(v))purse.owned[g].push(v);savePurse()}
  // L'écharpe et le bonnet attendent que l'on touche « Porter » : ce que l'on reçoit ne s'enfile jamais tout seul.
  C.tenir();foley(1500,520,.10,.16);foley(420,200,.16,.10);for(const [k,f] of [523,659,784,1046].entries())later?.(()=>tone(f,f*1.004,.32,'triangle',.05),90+k*85);if(typeof hudKey!=='undefined')hudKey='';C.peindre3D?.(i);signal('calendrier',{porte:i+1});return i
 }
 C.suite=i=>{const [g,nom,v]=C.portes[i];return g==='pieces'?'Dans ta bourse.':g==='objet'?'Dans ta maison, prêt à poser.':g==='cape'?'Dans ta garde-robe, au Fil d’Or et au miroir.':g==='cimier'?'À poser sur ton heaume, chez la heaumière et au miroir.':g==='echarpe'||g==='bonnet'?(p=>g==='echarpe'?p?'Autour de ton cou.':'Bien chaude. Touche « Porter » pour la nouer.':p?'Sur la tête de ton compagnon.':'À la taille de ton compagnon. Touche « Porter » pour le lui mettre.')(typeof cadeaux12==='object'&&cadeaux12.porte[g]):C.mots[v]}
 // ---- Les images des portes --------------------------------------------------------------------------------------
 const S=(d,o='')=>`<path d="${d}" ${o}/>`,rond=(x,y,r,o='')=>`<circle cx="${x}" cy="${y}" r="${r}" ${o}/>`,R9='fill="#c5282d"',V9='fill="#2f6b41"',O9='fill="#f0b43c"',B9='fill="#fbf4e4"',M9='fill="#8a5632"'
 C.dessins={
  mot:S('M7 12h34v25H7z',B9)+S('M7 12l17 14 17-14','fill="none" stroke="#b99a62" stroke-width="2"')+rond(24,29,5.5,R9)+S('M24 26.4l1 2 2.2.3-1.6 1.5.4 2.2-2-1-2 1 .4-2.2-1.6-1.5 2.2-.3z',B9),
  pieces:[[17,31,O9],[31,31,'fill="#e0982a"'],[24,20,'fill="#ffd267"']].map(([x,y,f])=>rond(x,y,10,f)+rond(x,y,7,'fill="none" stroke="#a86a16" stroke-width="1.5"')+S(`M${x-3} ${y+3}v-5l3 2 3-2v5z`,'fill="#a86a16"')).join(''),
  couronne12:rond(24,22,13,'fill="none" stroke="#2f6b41" stroke-width="8"')+rond(24,22,13,'fill="none" stroke="#4f9a5a" stroke-width="3" stroke-dasharray="3 4"')+[[13,15],[35,15],[12,27],[36,27],[24,9]].map(([x,y])=>rond(x,y,2.4,R9)).join('')+S('M24 35l-9-5v10zM24 35l9-5v10zM22 36l-4 9h4l3-8zM26 36l4 9h-4l-3-8z',R9),
  echarpe:S('M10 13c8 6 20 6 28 0l2 8c-9 7-23 7-32 0z',R9)+S('M27 22l9-3 3 22-9 2z','fill="#a81f26"')+S('M29 33l8.6-1.6.5 3-8.6 1.6z',B9)+S('M30 43v4M33 42.5v4M36 42v4','stroke="#fbf4e4" stroke-width="1.6"'),
  guirlande12:S('M3 9q21 16 42 0','fill="none" stroke="#6b4a30" stroke-width="1.8"')+[[10,16,'#e8483f'],[24,20,'#f6b944'],[38,16,'#2f9a6a']].map(([x,y,c])=>S(`M${x-2} ${y-3}h4v2h-4z`,M9)+`<ellipse cx="${x}" cy="${y+7}" rx="6.5" ry="8" fill="${c}"/>`+`<ellipse cx="${x}" cy="${y+7}" rx="2.6" ry="8" fill="#ffffff55"/>`+S(`M${x} ${y+15}v5`,'stroke="#f0b43c" stroke-width="2"')).join(''),
  bonnet:S('M10 33c0-22 28-22 28 0z','fill="#2f6fb4"')+S('M7 31h34v8H7z',B9)+rond(24,11,5,B9)+S('M13 33v4M19 33v4M25 33v4M31 33v4M36 33v4','stroke="#d9cbb0" stroke-width="1.5"'),
  bas12:S('M17 6h15v20c0 4 3 5 6 7 5 3 3 10-3 10H23c-6 0-8-4-7-9z',R9)+S('M15 5h19v8H15z',B9)+S('M17 18h15M17 22h15','stroke="#2f6b41" stroke-width="2.4"')+S('M34 43c5 0 7-7 4-9l-4 3z',B9),
  epices12:S('M24 4a7 7 0 0 1 5 12c2 1 8 2 11 2a4 4 0 0 1 0 8c-3 0-6-.5-8-1 0 5 3 10 6 14a4 4 0 0 1-7 4c-3-4-5-7-7-7s-4 3-7 7a4 4 0 0 1-7-4c3-4 6-9 6-14-2 .5-5 1-8 1a4 4 0 0 1 0-8c3 0 9-1 11-2A7 7 0 0 1 24 4z','fill="#b06a33"')+rond(21,10,1.2,B9)+rond(27,10,1.2,B9)+S('M20.5 13q3.5 2.6 7 0','fill="none" stroke="#fbf4e4" stroke-width="1.3"')+[21,26,31].map(y=>rond(24,y,1.5,R9)).join('')+S('M11 22h4M33 22h4M15 40l3 2M33 40l-3 2','stroke="#fbf4e4" stroke-width="1.5"'),
  hiver:S('M16 6h16l9 34c-11 5-23 5-34 0z','fill="#1f4a86"')+S('M16 6h16l1 5H15z',B9)+S('M7 40c11 5 23 5 34 0l1 4c-12 5-24 5-36 0z',B9)+[[17,20],[27,17],[22,28],[32,27],[14,33],[27,36]].map(([x,y])=>S(`M${x} ${y-3}l1 2 2 1-2 1-1 2-1-2-2-1 2-1z`,B9)).join(''),
  paille12:[0,45,90,135].map(r=>`<g transform="rotate(${r} 24 24)">`+S('M22 4h1.3v40H22zM24.7 4H26v40h-1.3z','fill="#e3b94e"')+'</g>').join('')+rond(24,24,4,R9),
  bougies12:S('M6 36q18 12 36 0v6q-18 8-36 0z',V9)+[[12,18],[20,15],[28,15],[36,18]].map(([x,y],i)=>S(`M${x-2.5} ${y}h5v20h-5z`,i%2?B9:R9)+S(`M${x} ${y-9}q4 5 0 8q-4-3 0-8z`,'fill="#ffb43a"')).join(''),
  traineau12:S('M8 24h30v5H8zM8 31h30v4H8z',M9)+S('M4 12q-3 28 6 28h28q6 0 6-5','fill="none" stroke="#c5282d" stroke-width="3.2"')+S('M14 26v14M32 26v14','stroke="#8a5632" stroke-width="3"')+S('M18 12h12v12H18z',V9)+S('M23 12h2v12h-2zM18 17h12v2H18z',O9),
  boule12:rond(24,21,16,'fill="#cfe6f5"')+S('M9.5 27q14.5-6 29 0a16 16 0 0 1-29 0z',B9)+S('M19 26v-7l5-5 5 5v7z','fill="#e0a86a"')+S('M17 20l7-8 7 8z',R9)+[[15,14],[33,13],[30,8],[18,8],[13,20],[35,20]].map(([x,y])=>rond(x,y,1.3,'fill="#fff"')).join('')+S('M12 37h24l3 7H9z',M9)+S('M13 12q4-6 9-7','fill="none" stroke="#fff" stroke-width="2"'),
  neige12:rond(24,34,11,B9)+rond(24,18,8,B9)+S('M15 13c0-12 18-12 18 0z',R9)+S('M14 11h20v4H14z','fill="#efe0c2"')+rond(24,4,2.6,'fill="#efe0c2"')+rond(21,18,1.1,'fill="#33261d"')+rond(27,18,1.1,'fill="#33261d"')+S('M24 20l6 2-6 1z','fill="#f0842c"')+S('M16 24h16v4H16z',R9)+S('M12 32L4 26M36 32l8-6','stroke="#6b4a30" stroke-width="1.8"'),
  sapin12:S('M24 5l10 13h-5l8 10h-6l8 11H9l8-11h-6l8-10h-5z',V9)+S('M21 39h6v6h-6z',M9)+[[20,17,'#f0b43c'],[27,22,'#c5282d'],[19,28,'#c5282d'],[29,33,'#f0b43c'],[17,36,'#3f7fc4']].map(([x,y,c])=>rond(x,y,2.2,`fill="${c}"`)).join('')+S('M24 1l1.5 3 3.3.4-2.4 2.2.6 3.3-3-1.6-3 1.6.6-3.3-2.4-2.2 3.3-.4z',O9),
  etoile:S('M24 3l4 14 14-6-8 13 12 8-15 1 1 13-8-10-8 10 1-13-15-1 12-8-8-13 14 6z',O9)+S('M24 3l4 14 14-6-8 13 12 8-15 1 1 13-8-10z','fill="#ffd97a"')+rond(24,24,4,B9)}
 C.dessin=i=>{const [g,,v]=C.portes[i];return `<svg viewBox="0 0 48 48" aria-hidden="true">${C.dessins[typeof v==='string'?v:g]||''}</svg>`}
 // ---- La page : au menu et devant la façade, la même ----------------------------------------------------------------
 C.page=()=>{
  if(typeof document.createElement!=='function')return null;const boite=make('div','calendrier12'),mur=make('div','mur12'),dit=make('p','dit12'),pied=make('div','pied12');let vue=min(C.ouvertes,N-1),vient=-1;dit.setAttribute?.('role','status')
  const peindre=()=>{
   const n=C.clefs;mur.replaceChildren(...C.portes.map(([g,nom],i)=>{const o=i<C.ouvertes,ici=i===C.ouvertes&&n>0,b=make('button','porte12 ton12-'+(i+Math.floor(i/8))%4+(o?' ouverte12':'')+(ici?' prete12':'')+(i===vue?' vue12':'')+(i===vient?' vient12':''));b.type='button';b.setAttribute('aria-label',`Porte ${i+1}, ${nom}. ${o?'Ouverte':ici?'Prête à s’ouvrir':'Fermée'}`);b.innerHTML=`<span class="niche12">${C.dessin(i)}</span><span class="vantail12"><b>${i+1}</b><i>${C.dessin(i)}</i></span>`
    b.onclick=()=>{vue=i;vient=-1;if(ici){vient=C.ouvrir();if(typeof vient!=='number')vient=-1}else foley(700,420,.05,.06);peindre()};return b}))
   const [g,nom]=C.portes[vue],o=vue<C.ouvertes,avant=vue-C.ouvertes;dit.replaceChildren(make('strong','',`${vue+1} · ${nom}`),make('span','',o?C.suite(vue):avant===0&&n>0?'Cette porte est prête : touche-la.':avant<n?'Ta clé l’ouvrira juste après.':`Encore ${avant-n+1} ${avant-n?'victoires ou services':'victoire ou service'} pendant la fête.`))
   pied.replaceChildren(make('span','clefs12',C.reste()?`${n} clé${n>1?'s':''} · ${C.ouvertes} porte${C.ouvertes>1?'s':''} sur ${N}`:'Les vingt-quatre portes sont ouvertes'))
   if(o&&(g==='echarpe'||g==='bonnet')&&typeof cadeaux12==='object'){const p=cadeaux12.porte,b=make('button','porter12',p[g]?'Ranger':'Porter');b.type='button';b.onclick=()=>{cadeaux12.donner(g,!p[g]);C.tenir();foley(800,500,.06,.08);peindre()};pied.append(b)}
   else if(o&&g==='mot'&&typeof courrier12==='object'&&roam.active&&!$('#menu').open&&courrier12.etat.l['hiver'+(C.portes[vue][2]+1)]){const b=make('button','porter12','Lire la lettre');b.type='button';b.onclick=()=>courrier12.ouvrir('hiver'+(C.portes[vue][2]+1),{relire:true,retour:()=>C.regarder()});pied.append(b)} // courrier.js : le même mot, de sa main
   else if(C.prete()){const b=make('button','porter12 or12',`Ouvrir la porte ${C.ouvertes+1}`);b.type='button';b.onclick=()=>{vue=C.ouvertes;vient=C.ouvrir()??-1;peindre()};pied.append(b)}
  }
  peindre();const regle=make('p','regle12',saisons12.enFete()?'Chaque duel gagné et chaque service rendu donnent une clé. Rien ne presse : tout reste là.':'Les clés se gagnent pendant la fête de l’hiver. Tu peux la garder toute l’année dans les Réglages.');boite.append(regle,dit,pied,mur);C.rafraichir=()=>{if(boite.isConnected)peindre()};return boite
 }

 // ---- La façade ------------------------------------------------------------------------------------------------------
 // Une loge de bois accrochée au premier étage de la maison de brique, sous un petit toit chargé de neige : on voit de toute la place ses portes s'ouvrir une à une.
 // Les chiffres et les images sont peints une fois sur une seule toile ; seules quarante-huit cartes changent de place quand une porte s'ouvre.
 const L12=4.24,H12=1.74,NX=8,NY=3,PX=L12/NX,PY=H12/NY,cx=i=>L12/2-PX*(i%NX+.5),cy=i=>H12-PY*(Math.floor(i/NX)+.5) // vu de face, la première porte est en haut à gauche
 const tracer=(g,texte,x,y,k)=>{g.save();g.translate(x,y);g.scale(k,k);const lire=(q,n)=>q.match(new RegExp('(?:^|\\s)'+n+'="([^"]*)"'))?.[1];for(const [,fin,nom,q] of texte.matchAll(/<(\/?)(path|circle|ellipse|g)([^>]*)>/g)){if(nom==='g'){if(fin)g.restore();else{g.save();const r=lire(q,'transform')?.match(/rotate\(([\d.]+) ([\d.]+) ([\d.]+)\)/);if(r){g.translate(+r[2],+r[3]);g.rotate(r[1]*PI/180);g.translate(-r[2],-r[3])}}continue}
   const f=lire(q,'fill')??'#000',t9=lire(q,'stroke');let c;if(nom==='path')c=new Path2D(lire(q,'d'));else{c=new Path2D();const X=+lire(q,'cx'),Y=+lire(q,'cy');nom==='circle'?c.arc(X,Y,+lire(q,'r'),0,tau):c.ellipse(X,Y,+lire(q,'rx'),+lire(q,'ry'),0,0,tau)}
   if(f!=='none'){g.fillStyle=f;g.fill(c)}if(t9){g.strokeStyle=t9;g.lineWidth=+(lire(q,'stroke-width')||1);const p=lire(q,'stroke-dasharray');g.setLineDash?.(p?p.split(' ').map(Number):[]);g.stroke(c)}}g.restore()}
 const peindre=()=>{const c=document.createElement('canvas'),w=128,h=140;c.width=w*NX*2;c.height=h*NY;const g=c.getContext('2d');if(!g||typeof Path2D!=='function')return null;const fonds=[['#2f6b4a','#1d4730'],['#b5342f','#771e1d'],['#2b5a93','#1b3a62'],['#c98f33','#8b5e20']]
  for(let i=0;i<N;i++){const x=i%NX*w,y=Math.floor(i/NX)*h,[a9,b9]=fonds[(i+Math.floor(i/NX))%4],G=g.createLinearGradient(x,y,x+w,y+h);G.addColorStop(0,a9);G.addColorStop(1,b9);g.fillStyle=G;g.fillRect(x,y,w,h);g.strokeStyle='#f0d9a0';g.lineWidth=4;g.strokeRect(x+7,y+7,w-14,h-14);g.fillStyle='#00000030';for(let k=1;k<4;k++)g.fillRect(x+k*w/4-1,y+9,2,h-18)
   const r=g.createRadialGradient(x+w/2,y+46,4,x+w/2,y+48,34);r.addColorStop(0,'#ffe6ac');r.addColorStop(1,'#c77a32');g.fillStyle=r;g.beginPath();g.arc(x+w/2,y+48,33,0,tau);g.fill();g.strokeStyle='#f6e3b4';g.lineWidth=5;g.stroke();tracer(g,C.dessin(i),x+w/2-24,y+24,1)
   g.fillStyle='#fdf3da';g.font='bold 42px Georgia,serif';g.textAlign='center';g.textBaseline='middle';g.fillText(String(i+1),x+w/2,y+h-31)
   const X=x+w*NX,q=g.createRadialGradient(X+w/2,y+h*.42,8,X+w/2,y+h*.46,h*.62);q.addColorStop(0,'#ffe9b4');q.addColorStop(.6,'#e8a145');q.addColorStop(1,'#6e3614');g.fillStyle=q;g.fillRect(X,y,w,h);tracer(g,C.dessin(i),X+w/2-46,y+h/2-46,1.92)}
  const t9=new T.CanvasTexture(c);t9.colorSpace=T.SRGBColorSpace;t9.anisotropy=min(8,R.capabilities.getMaxAnisotropy?.()||1);return t9}
 let cartes=null;const vole=new Float32Array(N)
 C.peindre3D=()=>{
  if(!cartes)return;const P=cartes.geometry.attributes.position,Q=cartes.geometry.attributes.normal;for(let i=0;i<N;i++){const X=cx(i),Y=cy(i),w=PX*.43,h=PY*.43,a9=vole[i]*1.92,c=cos(a9),s=sin(a9),k=i*4 // la charnière est à gauche, vue de face
   for(let j=0;j<4;j++){const u=j===0||j===3?0:1,v=j<2?-1:1;P.setXYZ(k+j,X+w-u*2*w*c,Y+v*h,-.052-u*2*w*s);Q.setXYZ(k+j,s,0,-c);const n=(N+i)*4+j;P.setXYZ(n,X+w-u*2*w,Y+v*h,-.018);Q.setXYZ(n,0,0,-1)}}
  P.needsUpdate=Q.needsUpdate=true}
 const bois12=M=>{const c=0x6d4226,d=0x7b4c2c,mur=.56,X=L12/2+.09,H9=H12+.10,F9=.60 // mur : ce qui sépare les portes de la façade
  M.box(0,H12/2,mur/2-.01,L12+.12,H12+.12,mur,c,11,{skip:'b'});for(const s of [-1,1]){M.box(s*X,H12/2,-.035,.13,H12+.30,.13,d,3);M.lathe(s*X,H12+.15,-.035,[[.05,0],[.075,.04],[.045,.10],[0,.17]],brass,0,7)}for(const y of [-.09,H12+.07])M.box(0,y,-.035,L12+.18,.13,.13,d,3)
  M.at(0,0,mur,0,()=>{for(const x of [-1,-.34,.34,1])craft.corbeau(M,x*(L12/2-.08),-.14,mur+.02,.50,.13,d)})
  for(let i=1;i<NX;i++)M.box(L12/2-PX*i,H12/2,-.024,.035,H12,.05,d,3,{skip:'btu'});for(let j=1;j<NY;j++)M.box(0,PY*j,-.024,L12,.035,.05,d,3,{skip:'blr'})
  // Le fronton, son étoile, deux pans de planches et leur charge de neige.
  craft.face(M,[[-X,H9,-.02],[X,H9,-.02],[0,H9+F9-.03,-.02]],[0,0,-1],c,11);M.at(0,H9+.25,-.035,0,()=>{const P=[...Array(10)].map((_,i)=>{const a9=i*PI/5,r=i%2?.075:.18;return [sin(a9)*r,cos(a9)*r,0]});for(let i=0;i<10;i++)M.sheet([[0,0,-.05],P[i],P[(i+1)%10]],i%2?0xffd978:0xf0b440,0,{single:true,glow:.5})})
  const q9=atan2(F9,X+.22),l9=hypot(X+.22,F9);for(const s of [-1,1]){M.box(s*(X+.22)/2,H9+F9/2,mur/2-.18,l9+.03,.055,mur+.36,0x8a5a36,3,{rz:-s*q9});const pts=[];for(let i=0;i<=7;i++){const u=i/7;pts.push([s*mix(-.02,X+.25,u),H9+mix(F9,0,u)+.075+.010*sin(i*2.1+s),mur/2-.19])}M.strand(pts,u=>u>.99?.20:.47+.02*sin(u*9+s),0xe9eef6,0,8,{flat:.19})}
  for(let i=0;i<17;i++){const u=(i+.5)/17,x=mix(-L12/2,L12/2,u);M.ball(x,H12+.075-.10*sin(PI*((u*4)%1)),-.115,.14,.052,.055,i%2?0x2f6a3c:0x3a7446,6,5,{bump:.14,rz:(i%3-1)*.3})}for(let i=0;i<5;i++){const x=mix(-L12/2,L12/2,i/4);for(const f of [-1,1])M.ball(x+f*.055,H12+.085,-.165,.056,.036,.02,0xc22a2f,9,4,{rz:f*.5});M.ball(x,H12+.085,-.18,.024,.024,.018,0xd8383a,9,4)}
  for(const s of [-1,1]){M.box(s*X,H12+.02,-.20,.035,.035,.24,iron,0);craft.lampBody(M,s*X,H12-.24,-.31,.72);const p=M.point(s*X*.6,H12-.2,-.5);fete12.feux.push([p.x,p.y,p.z,.8]);const q=M.point(s*X,H12-.26,-.31);fete12.halos.push([q.x,q.y,q.z,.8,0xffc36a])}}
 // Le bois se bâtit avec les étals de la fête (fete.js) : un seul appel de dessin pour tous.
 C.bois=M=>{const {phi,u,y,z=0}=C.lieu,n=lamps.length;M.at((square.r+.9+z)*sin(phi)+u*cos(phi),y,square.z+(square.r+.9+z)*cos(phi)-u*sin(phi),phi,()=>bois12(M));lamps.length=n}
 C.batir=()=>{
  const {phi,u,y,z=0}=C.lieu;C.pret=true
  if(!R.software&&typeof document.createElement==='function'){const t9=peindre();if(t9){const g=new T.BufferGeometry(),U=new Float32Array(N*16),I=[];for(let i=0;i<N*2;i++){const f=i<N?0:1,k=i%N,x=(k%NX+f*NX)/(NX*2),y9=1-(Math.floor(k/NX)+1)/NY,e=.0012;U.set([x+e,y9+e*2,x+1/(NX*2)-e,y9+e*2,x+1/(NX*2)-e,y9+1/NY-e*2,x+e,y9+1/NY-e*2],i*8);const o=i*4;I.push(o,o+1,o+2,o,o+2,o+3)}
   g.setAttribute('position',new T.BufferAttribute(new Float32Array(N*24),3));g.setAttribute('normal',new T.BufferAttribute(new Float32Array(N*24),3));g.setAttribute('uv',new T.BufferAttribute(U,2));g.setIndex(I);cartes=new T.Mesh(g,new T.MeshLambertMaterial({map:t9,emissiveMap:t9,emissive:0xffffff,emissiveIntensity:.12,side:T.DoubleSide}));cartes.frustumCulled=false;cartes.name='portes12';cartes.userData.q='sans12';cartes.visible=false;const w=[(square.r+.9+z)*sin(phi)+u*cos(phi),y,square.z+(square.r+.9+z)*cos(phi)-u*sin(phi)];cartes.position.set(...w);cartes.rotation.y=phi;town.add(cartes);C.cartes=cartes;for(let i=0;i<C.ouvertes;i++)vole[i]=1;C.peindre3D()}}
  const p={x:(square.r-1.35)*sin(phi)+u*cos(phi),z:square.z+(square.r-1.35)*cos(phi)-u*sin(phi)};doors.push({id:'calendrier',name:'Le calendrier de l’hiver',get x(){return C.la?p.x:-999},z:p.z,facing:phi,reach:1.9,open(){C.regarder()}});C.place=p}
 C.regarder=()=>openSheet({id:'calendrier',name:'Le calendrier de l’hiver',who:'Perrine l’a peint cet automne',tabs:['calendrier'],say:C.prete()?'Tu as une clé. À toi d’ouvrir !':'Chaque porte attendra le temps qu’il faudra.',facing:C.lieu.phi})
 {const q=quarter;quarter='coeur';works.push(()=>C.batir());quarter=q}
 listeners.push(name=>{if(name!=='draw'||!C.pret)return;const v=C.la=typeof fete12==='object'&&fete12.on&&fete12.posee;saisons12.montrer(cartes,'coeur',v);if(!v||!cartes||!roam.active)return
  cartes.material.emissiveIntensity=.10+.62*airs.uGlow.value;let bouge=false;for(let i=0;i<N;i++){const b=i<C.ouvertes?1:0;if(abs(vole[i]-b)>.002){vole[i]=mix(vole[i],b,.09);bouge=true}else vole[i]=b}if(bouge)C.peindre3D()})
 if(typeof accueil==='object'){accueil.vues.calendrier={titre:'Le calendrier de l’hiver',corps(){return C.page()||make('div')}};accueil.medailles.push(['calendrier','Calendrier'])}
 if(typeof panes==='object')panes.calendrier=body=>{body.className='pane calendrier';const p=C.page();if(p)body.replaceChildren?.(p)}
 if(typeof partie==='object'&&partie.volet)partie.volet('calendrier',()=>C.lire(),()=>C.tenir())
 if(typeof visite==='object'&&visite.sujets){visite.sujets.add('calendrier');visite.etapes?.push(()=>typeof fete12==='object'&&fete12.on?[{titre:'La fête de l’hiver',sous:C.ouvertes?C.ouvertes+(C.ouvertes>1?' portes ouvertes au calendrier':' porte ouverte au calendrier'):'Le grand sapin de la place',t:5.4,lieu:{x:5.4,z:63.4,h:-.5},geste:'salut',oeil:u=>[mix(-2.5,.8,u),mix(1.9,3.2,u),mix(58.5,60.5,u)],but:u=>[mix(6.5,9.1,u),mix(1.6,4.2,u),mix(68,72.5,u)]}]:[])}
 // La partie d'essai a toutes ses clés.
 if(typeof depart==='object'&&depart.quand)depart.quand(()=>{if(typeof banc10==='object')banc10.suites.push(()=>{C.clefs=C.reste();C.tenir()})})
 C.lire()
}
//@@ regals.js
'use strict'
// Les régals et les voix de la fête : pains d'épices, cornets de châtaignes et chaud d'épices sans alcool aux trois étals, avec leurs marchands ;
// un petit chœur près du sapin quand le soir tombe ; et ce que les habitants disent du temps qu'il fait. Rien de tout cela ne sert en duel.
const regals12={marchands:['nanon','gaspard','oriane'],choeur:[],chant:null,attente:6}
{
 const G=regals12,A=saisons12.air,fete=()=>typeof fete12==='object'&&fete12.on&&fete12.posee
 // ---- À goûter ------------------------------------------------------------------------------------------
 Object.assign(foods,{
  bonhomme12:{name:'Bonhomme d’épices',price:4,at:'epices12',pep:1.1,last:55,word:'On commence toujours par les pieds. Ou par la tête. Jamais par le milieu.',make:M=>craft.epice12(M,0,-.09,0,1.5)},
  coeur12:{name:'Cœur au miel',price:4,at:'epices12',pep:1.1,last:55,word:'À offrir. Ou pas.',make:M=>craft.epice12(M,0,0,0,1.7,0,'coeur')},
  orge12:{name:'Sucre d’orge',price:2,at:'epices12',pep:1.08,last:45,word:'Il dure trois tours de fontaine.',make:M=>craft.orge12(M,0,-.13,0,1.35)},
  marrons12:{name:'Cornet de châtaignes',price:3,at:'marrons12',pep:1.1,last:60,word:'Ça réchauffe d’abord les mains.',make:M=>{M.lathe(0,-.13,0,[[0,0],[.075,.17]],0xf2e3c2,0,9);for(let i=0;i<7;i++)M.ball(.036*sin(i*2.4),.045+.014*(i%3),.036*cos(i*2.4),.030,.024,.028,i%2?0x6a341c:0x55280f,0,7,{ry:i})}},
  chaud12:{name:'Chaud d’épices',price:4,at:'chaud12',pep:1.1,last:60,drink:0x7a1f2c,word:'Raisin, orange, cannelle et girofle. Sans alcool, avec des moustaches.',make:M=>{craft.cup(M,0x9a4a34,0x7a1f2c);M.lathe(.02,.037,.01,[[.030,0],[.029,.006],[0,.007]],0xf08a2a,0,9);M.strand([[-.03,.02,-.02],[-.06,.13,-.05]],()=>.007,0x8a4a22,3,5)}},
  lait12:{name:'Lait chaud au miel',price:3,at:'chaud12',pep:1.08,last:60,drink:0xf6ecd8,word:'Pour les gorges qui ont trop chanté.',make:M=>craft.cup(M,0x6d7f8a,0xf6ecd8)}
 })
 const etals={epices:{id:'fete-epices',name:'Pains d’épices de Nanon',who:'Nanon, pain d’épices',seller:'nanon',at:'epices12',say:'Celui-là a un sourire de travers. Il est meilleur, tu verras.'},
  marrons:{id:'fete-marrons',name:'Châtaignes grillées',who:'Gaspard, marron chaud',seller:'gaspard',at:'marrons12',say:'Chaud, chaud ! Souffle avant, chevalier.'},
  chaud:{id:'fete-chaud',name:'Au Chaudron d’épices',who:'Oriane, chaud d’épices',seller:'oriane',at:'chaud12',say:'Une louche contre le froid, une louche pour la chance.'}}
 for(const [k,o] of Object.entries(etals)){const E=()=>fete()?fete12.etals.find(e=>e.genre===k):null;doors.push({id:o.id,name:o.name,get x(){return E()?.client.x??-999},get z(){return E()?.client.z??0},facing:0,reach:1.7,open(){const e=E();if(e)openSheet({...o,tabs:['gourmandises'],facing:e.phi})}})}
 // ---- Les marchands ----------------------------------------------------------------------------------------
 // Ils arrivent avec la fête et repartent avec elle ; derrière leur comptoir, ils attendent, font signe et tapent du pied contre le froid.
 if(!R.software&&layered){
  const [s0,s1,s2]=[skins[1],skins[3],skins[0]];const neufs=[
   {id:'nanon',name:'Nanon',job:'pain d’épices',at:[-300,-300],turn:0,do:'attend',spec:{skin:s0,hair:hairs[3],style:'chignon',top:0xb5342f,robe:0x8a2a2c,apron:0xfdf4e2,trim:0xf6ead0,hat:'fichu',hatColor:0xf6ead0,laugh:true},lines:['Un cœur pour quelqu’un, un bonhomme pour toi.','Le miel vient des ruches du moulin. Les abeilles dorment, chut.']},
   {id:'gaspard',name:'Gaspard',job:'marron chaud',at:[-300,-300],turn:0,do:'attend',spec:{skin:s1,hair:hairs[4],style:'court',beard:'pleine',top:0x2f6b4a,low:0x4a3a33,apron:0x5a3a2c,hat:'bonnet',hatColor:0xc22a2f,scarf:0xf0b43c,belly:.06},lines:['Écoute-les craquer. C’est leur façon de dire oui.','Le secret, c’est la fente. Sinon : boum.']},
   {id:'oriane',name:'Oriane',job:'chaud d’épices',at:[-300,-300],turn:0,do:'attend',spec:{skin:s2,hair:hairs[6],style:'tresses',top:0x7a2a4c,robe:0x4a2a5a,apron:0xf4d9a0,trim:0xf4d9a0,shawl:true,cape:0xe0a03a,laugh:true},lines:['Il n’y a pas une goutte d’alcool là-dedans. Rien que du raisin et du courage.','Regarde la vapeur : elle fait des dragons.']}]
  // Leurs habits de fête : Nanon en charlotte et corsage lacé, un bonhomme dans la poche ; Gaspard sous son bonnet rouge, le cornet à la ceinture ; Oriane couronnée de houx.
  Object.assign(mises,{
   nanon:{taille:[1.12,.93],port:{urx:.02,trx:.03,sourcil:.3},spec:{style:'rien',hat:null,hair:0xb5482a,top:0xb5342f,coupe:'corsage',c2:0xf6d070,c3:0xfdf8ee,robe:0x8a2a2c,basque:'semis',b2:0xfdf4e2,b3:0xf6d070,jupon:0xfdf8ee,sleeves:0xfdf8ee,brasNus:true,trim:0xf6d070,col:'rabat',colC:0xffffff,apron:0xfdf4e2,a2:0xb5342f,bavette:false,belly:.05,belt:0x5a1c1e,fard:1,iris:0x5a7a3a,laugh:undefined}},
   gaspard:{taille:[1.16,.98],port:{urx:-.03,sourcil:.2},spec:{style:'rien',top:0x2f6b4a,coupe:'matelas',c2:0x3f8560,c3:0xf0c04a,basque:'plis',b3:0xf0c04a,manche:'revers',m2:0xf0c04a,m3:0x24523a,low:0x4a3a33,apron:0x6a4028,a2:0x3a2218,tissu7:'cuir',trim:0xf6ead0,scarf:0xf0b43c,belly:.08,boots:true,belt:0x3a2218,iris:0x5a3a22}},
   oriane:{taille:[.96,1.03],port:{urx:.04,trz:.04,sourcil:.3},spec:{style:'rien',hair:0xe8cf8a,top:0x7a2a4c,coupe:'corsage',c2:0xf0c04a,c3:0xfdf6ea,robe:0x4a2a5a,basque:'brode',b2:0xf0c04a,b3:0xe8a0c0,plis:13,sleeves:0xfdf6ea,manche:'galon',m2:0x7a2a4c,m3:0xf0c04a,trim:0xf0c04a,col:'rabat',colC:0xfdf6ea,apron:0xf4d9a0,a2:0x7a2a4c,bavette:false,shawl:undefined,cape:undefined,belt:0x3a1c4a,iris:0x4a7ab0,laugh:undefined}}})
  Object.assign(parures,{
   nanon(M,os){os('tete');minois19.charlotte(M,0xfffaf0,{ruban:0xb5342f});os('buste');bouffe5(M,os,0xfdf8ee,.118,0xb5342f);os('bassin');poche5(M,.12,.44,-.33,.15,.13,0xb5342f);M.at(.12,.53,-.345,0,()=>{const b=0xb8722e,g=0xfff2dc;M.ball(0,.04,0,.036,.036,.014,b,0,10);M.ball(0,-.012,0,.034,.036,.013,b,0,10);for(const f of [-1,1]){M.ball(f*.036,.0,0,.022,.013,.011,b,0,8,{rz:f*.5});M.ball(f*.013,.048,-.013,.0045,.0045,.003,g,0,5)}M.ball(0,-.006,-.013,.0045,.0045,.003,g,0,5);M.strand([[-.016,.030,-.0145],[0,.024,-.0155],[.016,.030,-.0145]],()=>.0028,g,0,4)},{rz:.12})},
   gaspard(M,os){os('bassin');M.at(-.25,.47,-.17,0,()=>{M.lathe(0,-.10,0,[[.006,0],[.050,.12],[.054,.13],[.046,.128]],0xf2e6c8,3,12);for(let i=0;i<7;i++){const v=i*2.1,r=i?.024:0;M.ball(r*sin(v),.045+.012*(i%2),r*cos(v),.019,.017,.019,i%3?0x5a2a16:0x7a3f20,0,7)}},{rz:.18});gantelet5(M,os,-1,0x5a3a22)},
   oriane(M,os){os('tete');minois19.houx(M);os('buste');bouffe5(M,os,0xfdf6ea,.116,0x7a2a4c,0xf0c04a);cape7(M,0xe0a03a,{long:.62,arc:1.0,n:7,doublure:0x7a2a4c});os('bassin');M.at(.27,.50,-.05,0,()=>{M.lathe(0,-.05,0,[[0,0],[.042,.004],[.050,.04],[.040,.075],[.034,.072]],0xb8763a,0,12);M.strand([[.03,.0,-.02],[.075,.0,-.045],[.07,-.03,-.04],[.034,-.035,-.02]],()=>.007,0xb8763a,0,5)})}})
  const q=quarter;quarter='peuple';for(const c of neufs){citizens.push(c);works.push(()=>{const n=naitre(c);n.fete12=true;n.absent=true})}quarter=q
  metiers.froid12=(Q,n,T9)=>{const k=sin(T9*7);mainG(Q,-.05,.92+.02*k,-.28);mainD(Q,.05,.92-.02*k,-.28);coudes(Q,.8,-.3,.3);Q.py=.010*abs(k);Q.pgy=max(0,sin(T9*5))*.045;Q.pdy=max(0,-sin(T9*5))*.045;Q.sourcil=.5}
  metiers.hele12=(Q,n,T9)=>{mainD(Q,.42,1.42+.07*sin(T9*8),-.12);coudes(Q,.8,-.1,.4);mainG(Q,-.16,1.10,-.26);Q.bouche=.5+.35*abs(sin(T9*6));Q.trx=.06}
  const v0=vieDuJour;vieDuJour=function(n,d){if(!n.fete12)return v0(n,d);const genre=['epices','marrons','chaud'][G.marchands.indexOf(n.id)],e=fete()?fete12.etals.find(o=>o.genre===genre):null
   n.absent=!e;if(!e){n.x=-300;n.z=-300;return true}if(abs(n.x-e.marchand.x)>.01||abs(n.z-e.marchand.z)>.01){n.x=e.marchand.x;n.z=e.marchand.z;n.h=e.phi;n.voile=1}
   n.vx=n.vz=0;n.reel=0;n.fixe=true;n.turn=e.phi;n.fin-=d;if(n.fin<=0){const k=n.action==='froid12'||n.action==='hele12'?'repos':n.close<11&&rand()<.5?'hele12':'froid12';n.action=k;n.T0=n.T;n.fin=k==='repos'?3+rand()*4:1.8+rand()*1.6}
   if(n.close<4&&n.wave<=0&&!n.vuJ){n.vuJ=t;n.wave=1.5}if(n.close>9)n.vuJ=0;tourneVers(n,n.close<5?n.turn+clamp(angleDiff(atan2(n.x-here.x,n.z-here.z),n.turn),-.6,.6):n.turn,d,4);return true}
  overCounter.add('nanon');overCounter.add('gaspard');overCounter.add('oriane')
 }
 // ---- Le petit chœur ------------------------------------------------------------------------------------------
 // Un air à trois voix, écrit pour Heaumebourg. Trois habitants se rangent près du sapin, un livret à la main, et chantent quand la nuit vient.
 const air=[[62,1],[67,1],[69,1],[71,2],[69,1],[67,2],[64,1],[62,3],[62,1],[67,1],[69,1],[71,2],[74,1],[69,3],[0,1],[71,1],[72,1],[74,1],[76,2],[74,1],[71,2],[67,1],[69,3],[62,1],[67,1],[69,1],[71,2],[69,1],[66,1],[67,1],[64,1],[67,4]]
 const tierce=m=>{const g=[62,64,66,67,69,71,72,74,76],i=g.indexOf(m);return i<2?m-5:g[i-2]},basse=[43,43,48,50,43,43,50,43,48,43,50,43,50,43]
 metiers.chante12=(Q,n,T9)=>{const k=sin(T9*2.6+(n.graine||0));mainG(Q,-.09,.93,-.31);mainD(Q,.09,.93,-.31);coudes(Q,.8,-.35,.35);Q.trx=.10+.06*k;Q.bouche=G.chant?.35+.45*abs(sin(T9*4.1+(n.graine||0))):.05;Q.sourcil=.6;Q.urz=.05*k}
 G.rassembler=()=>{const S=fete12.sapin,L=folk.filter(n=>!n.absent&&n.x>-60&&!n.assis&&!n.keeps&&!n.fete12&&!n.jeu12&&!n.public12&&!n.dedans&&!n.vie?.forge&&!n.vie?.jeu&&!(n.haut>.1)&&!n.fixe&&hypot(n.x-S.x,n.z-S.z)<26).sort((p,q)=>hypot(p.x-S.x,p.z-S.z)-hypot(q.x-S.x,q.z-S.z)).slice(0,3);G.choeur=L;L.forEach((n,i)=>{if(n.cause)finit(n.cause);const h=atan2(square.x-S.x,square.z-S.z)+(i-1)*.36;n.chante12={x:S.x+sin(h)*2.75,z:S.z+cos(h)*2.75,h};n.bute=0})}
 G.disperser=()=>{for(const n of G.choeur){delete n.chante12;n.action='marche';n.bute=0}G.choeur=[]}
 {const v0=vieDuJour;vieDuJour=function(n,d){const c=n.chante12;if(!c)return v0(n,d);if(hypot(n.x-c.x,n.z-c.z)>.3&&!(n.bute>1.2)){marche(n,c.x,c.z,1.7,d,.25);return true}n.vx=n.vz=0;n.reel=0;n.bute=0;if(n.action!=='chante12'){n.action='chante12';n.T0=n.T}tourneVers(n,c.h+PI,d,4);return true}}
 // Trois voix : une source chacune, deux couleurs de voyelle, et le volume qui suit la distance.
 G.chanter=()=>{
  if(!audioOn()||!sound?.createOscillator)return false;const n0=sound.currentTime+.15,b=.46,sortie=sound.createGain();sortie.gain.value=0;sortie.connect(master);let duree=0;for(const [,l] of air)duree+=l*b
  const voix=[[m=>m,.030,1],[m=>tierce(m),.022,1.003],[null,.026,.998]].map(([f,force,faux])=>{const o=sound.createOscillator(),v=sound.createOscillator(),vg=sound.createGain(),g=sound.createGain(),F1=sound.createBiquadFilter(),F2=sound.createBiquadFilter(),g2=sound.createGain();o.type='sawtooth';v.frequency.value=5.1+faux*.2;vg.gain.value=2.4;v.connect(vg);vg.connect(o.detune);F1.type=F2.type='bandpass';F1.frequency.value=520;F1.Q.value=3.2;F2.frequency.value=960;F2.Q.value=4.5;g2.gain.value=.55;g.gain.value=0;o.connect(F1);o.connect(F2);F1.connect(g);F2.connect(g2);g2.connect(g);g.connect(sortie);let T9=n0,mes=0
   const note=(m,l)=>{const q=440*2**((m-69)/12)*faux;o.frequency.setTargetAtTime(q,T9,.018);g.gain.setTargetAtTime(force,T9,.045);g.gain.setTargetAtTime(force*.62,T9+l*b*.45,.12);g.gain.setTargetAtTime(0,T9+l*b-.07,.035);F1.frequency.setTargetAtTime(mes++%3?600:440,T9,.06)}
   if(f)for(const [m,l] of air){if(m)note(f(m),l);T9+=l*b}else{let i=0,r=duree/b;while(r>0){const l=min(3,r);note(basse[i++%basse.length]+12,l);T9+=l*b;r-=l}}
   o.start(n0);v.start(n0);o.stop(n0+duree+.6);v.stop(n0+duree+.6);return o});G.chant={sortie,fin:sound.currentTime+duree+.6};voix[0].onended=()=>{sortie.disconnect();G.chant=null};return true
 }
 G.avancer=d=>{
  const soir=fete()&&roam.active&&!roomNow&&(lens.dusk>.55||(lens.night||0)>.3),S=fete12.sapin,L=hypot(here.x-S.x,here.z-S.z);if(G.chant)G.chant.sortie.gain.setTargetAtTime(roomNow?.12:clamp(1.25-L/24)*1.0,sound.currentTime,.25)
  if(!soir||L>34){if(G.choeur.length)G.disperser();G.attente=min(G.attente,8);return}
  if(!G.choeur.length&&(G.regroupe=(G.regroupe??0)-d)<0){G.regroupe=6;G.rassembler()}
  const la=G.choeur.filter(n=>n.chante12&&hypot(n.x-n.chante12.x,n.z-n.chante12.z)<.5).length;if(G.chant)return;if(la>=2&&L<26&&(G.attente-=d)<0){G.attente=26+rand()*18;G.chanter()}
 }
 // ---- Ce qu'on dit du temps ---------------------------------------------------------------------------------------
 const dits12={neige:['Regarde tes traces : on sait toujours où tu vas.','Tire la langue. Allez, personne ne regarde.','La ville a mis sa cape blanche.','Milo dit qu’il y a un flocon pareil à un autre. Il cherche depuis ce matin.'],
  gel:['La fontaine a gelé d’un coup. Le petit chevalier en a l’air vexé.','Les patins sont au bord de la glace. Vas-y, elle porte !','Ça pique le nez, ce froid. Ça réveille les oreilles.'],
  fete:['Tu as vu le sapin ? On a mis deux jours à le planter droit.','Le chœur chante mieux quand on l’écoute de près.','Garde une châtaigne dans chaque gant. Vieux truc de garde.','Au calendrier, chaque porte attend. Même en retard, même l’an prochain.','La bataille de boules, c’est près du petit fort. Je ne t’ai rien dit.'],
  pluie:['Une armure sous la pluie, ça chante. Écoute !','Mets ta capuche, chevalier. Enfin… ton heaume.','Après la pluie, regarde au-dessus de l’hôtel de ville.'],
  brume:['Ce matin, le port a disparu. Il revient toujours.','Dans la brume, on se dit bonjour deux fois.'],vent:['Tiens ton panache, il a des envies de voyage !','Le vent a encore volé une page à Ysée.'],nuages:['Celui-là, là-haut, on dirait un cheval. Ou une tarte.'],soleil:['Quelle lumière ! Même les pierres sourient.']}
 if(typeof replique==='function'){const r0=replique;replique=function(n){const L=[...(fete()?dits12.fete:[]),...(A.neige>.5?dits12.neige:A.sol>.6?[...dits12.gel.slice(fete()?0:2),dits12.neige[0]]:dits12[saisons12.quel]||[])];if(L.length&&!n.fete12&&rand()<.36){let s=L[rand()*L.length|0];if(s===G.dernier)s=L[(L.indexOf(s)+1)%L.length];G.dernier=s;return n.dernier=s}return r0(n)}}
 // « Il fait doux, ce soir » ne se dit pas les pieds dans la neige.
 const doux12=typeof bribes==='object'?bribes.soir.indexOf('Il fait doux, ce soir.'):-1;G.parler=()=>{if(doux12>=0)bribes.soir[doux12]=A.sol>.3||A.neige>.3?'Ça pince, ce soir.':A.pluie>.3?'Quel temps, ce soir !':'Il fait doux, ce soir.'}
 let avant=0;listeners.push(name=>{if(name==='temps'||name==='town')G.parler();if(name!=='draw')return;const n=horloge12(),d=clamp(n-avant,0,.1);avant=n;if(roam.active&&!paused)G.avancer(d)})
}
//@@ foire.js
'use strict'
// La foire : ce que partagent les trois jeux d'adresse de la ville. Le tir à l'arc est dans tiralarc.js, la course dans cavalcade.js, les quilles dans quilles.js.
//   foire12.jeux.arc={nom,niveaux:[{nom,dit}…],gens:[[[nom,score]…]…],unite,ecrit(score),bas}   ce qu'un jeu déclare ; bas : le plus petit score gagne (la course)
//   foire12.fini('arc',niveau,score,{place,faits:['fendue']})   range le score, verse la prime du jour, donne ce qui se gagne ; rend {record,prime,lots}
//   signal('foire',{jeu,niveau,score,place,faits,lots})   annoncé à chaque partie finie, pour qui veut s'en souvenir
//   foire12.panneau({titre,lignes,boutons…})   un tableau peint au milieu de l'écran ; foire12.leve() l'ôte
//   pastime.doigt=(quoi,e)=>…   un jeu en cours reçoit le doigt avant tout le monde : 'down', 'move', 'up' ou 'cancel'
// Rien n'expire, rien ne se perd : on quitte quand on veut, les flèches déjà tirées sont offertes par la maison.
// Les gens de la foire logent à l'auberge : ils n'ont pas de maison en ville, et ne quittent pas leur jeu.
if(typeof auComptoir==='object')for(const id of ['tancrede12','josselin12','eglantine12','griotte12','cornebut12','toussaint12','pivoine12','ferreol12','ondine12'])auComptoir[id]='taverne'
const foire12={jeux:{},ordre:['arc','course','quilles'],lots:{},primes:[40,60,90],etat:null}
{
 const F=foire12,dom=typeof document==='object'&&typeof document.createElement==='function'&&typeof document.body?.append==='function'
 // ---- Ce qui se garde ------------------------------------------------------------------------------------------------------------------------
 // niv : la difficulté choisie ; rec : les dix meilleurs scores ; paye : le jour de la dernière prime ; lots : ce qui est gagné ; porte : ce qui se montre en ville.
 const neuf=()=>({v:1,niv:{},rec:{},paye:{},lots:[],porte:{},choix:{},faits:{},fantome:null}),E=F.etat=neuf()
 const objet=v=>v&&typeof v==='object'&&!Array.isArray(v)?v:{},nombre=v=>typeof v==='number'&&isFinite(v)
 // Une sauvegarde peut avoir été abîmée : on ne garde que ce qui a un sens.
 F.sain=v=>{
  v=objet(v);const o=neuf()
  for(const j of F.ordre){const n=objet(v.niv)[j];if(nombre(n)&&n>=0&&n<=2)o.niv[j]=floor(n);for(let i=0;i<3;i++){const k=j+i,L=objet(v.rec)[k],p=objet(v.paye)[k];if(Array.isArray(L))o.rec[k]=L.filter(x=>nombre(x)&&x>=0&&x<1e6).slice(0,10);if(typeof p==='string'&&p.length<12)o.paye[k]=p}}
  if(Array.isArray(v.lots))o.lots=[...new Set(v.lots.filter(k=>typeof k==='string'&&F.lots[k]))]
  for(const [k,x] of Object.entries(objet(v.porte)))if(o.lots.includes(x)&&F.lots[x].ou===k)o.porte[k]=x
  for(const [k,x] of Object.entries(objet(v.choix)))if(typeof x==='string'&&x.length<20&&Object.keys(o.choix).length<12)o.choix[k]=x
  for(const [k,x] of Object.entries(objet(v.faits)))if(nombre(x)&&k.length<20&&Object.keys(o.faits).length<24)o.faits[k]=x
  o.fantome=F.fantomeSain?.(v.fantome)??null;return o
 }
 F.garder=()=>keep.set('foire',E)
 F.relire=v=>{const o=F.sain(v);for(const k in E)delete E[k];Object.assign(E,o);F.habille?.()}
 if(typeof partie==='object'&&partie.volet)partie.volet('foire',v=>F.relire(v),()=>E)
 // ---- Records et primes ----------------------------------------------------------------------------------------------------------------------------
 const jour=()=>{const d=new Date();return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate()}
 F.jour=jour
 const tri=(j,L)=>L.sort((p,q)=>(F.jeux[j].bas?1:-1)*(p.score-q.score))
 // Le tableau d'un jeu : les gens de la ville et toi, du meilleur au dernier.
 F.tableau=(j,n)=>tri(j,[...(F.jeux[j].gens?.[n]||[]).map(([nom,score])=>({nom,score})),...(E.rec[j+n]||[]).slice(0,3).map(score=>({nom:'Toi',score,moi:true}))])
 F.meilleur=(j,n)=>{const L=E.rec[j+n];return L?.length?(F.jeux[j].bas?min(...L):max(...L)):null}
 F.don=k=>{if(!F.lots[k]||E.lots.includes(k))return false;E.lots.push(k);const L=F.lots[k];if(L.ou&&!E.porte[L.ou])E.porte[L.ou]=k;return true}
 F.fini=(j,n,score,{place=9,faits=[],garde=true}={})=>{
  const J=F.jeux[j],k=j+n,avant=F.meilleur(j,n),record=garde&&(avant===null||(J.bas?score<avant:score>avant)),lots=[];let prime=0
  if(garde){E.rec[k]=tri(j,[...(E.rec[k]||[]),score].map(score=>({score}))).map(o=>o.score).slice(0,10)}
  if(place===1&&E.paye[k]!==jour()){E.paye[k]=jour();prime=F.primes[n]} // une première place par jour, par jeu et par difficulté
  if(place===1)faits=[...faits,'premier'+n];for(const f of faits){E.faits[j+'-'+f]=(E.faits[j+'-'+f]||0)+1;for(const [l,o] of Object.entries(F.lots))if(o.jeu===j&&o.fait===f&&F.don(l))lots.push(l)}
  if(prime){purse.coins+=prime;savePurse();hudKey=''}F.garder();F.habille?.();F.affiche?.();signal('foire',{jeu:j,niveau:n,score,place,faits,lots});return {record,prime,lots,avant}
 }
 // Parti avant le tableau, mais après la dernière flèche, la ligne ou la dernière boule : ce qui est gagné est gagné, et une ligne le dit.
 F.solder=(r,place)=>{const L=[place===1?'Première place':'',r.record?'Ton meilleur résultat':'',r.prime?'+'+r.prime+' pièces':'',...r.lots.map(k=>F.lots[k].nom)].filter(Boolean);if(L.length)later(()=>say(L.join(' · '),3.4),300)}
 // essai.js et manette.js se lisent après ce fichier : on les attend. « Tout débloquer » donne tous les prix ; la manette sait se promener dans un tableau.
 F.tout=()=>{for(const k in F.lots)F.don(k);F.garder();F.habille?.();F.affiche?.()}
 if(typeof depart==='object')depart.quand?.(()=>{if(typeof banc10==='object')banc10.suites.push(F.tout);if(typeof manette==='object')manette.plans?.unshift(()=>document.querySelector('.pan12f'))})
 F.ms=()=>typeof performance==='object'?performance.now():t*1000 // l'heure des doigts, en millièmes de seconde
 // La fiche ouverte efface les voisins (moeurs.js) ; quand le jeu commence, ils sont là d'un coup, pas en pointillé.
 F.presents=()=>{for(const n of folk)if(n.u?.uFondu&&!n.absent&&!n.hors11&&(n.x<-60)===!!roomNow&&hypot(n.x-here.x,n.z-here.z)<16)n.u.uFondu.value=1}
 // L'anneau bleu au sol sert à se retrouver en ville ; dans un jeu filmé, il n'a rien à montrer.
 // ---- La paille ------------------------------------------------------------------------------------------------------------------------------------------
 // Les tons sont ceux de la natte du potager. Une image peinte une fois : à gauche les flancs, des brins couchés dans la longueur, pincés sous les deux ficelles ; à droite les bouts, des tuyaux coupés.
 // Rouge, vert et bleu nuancent la couleur, l'alpha donne le relief : la même langue que les autres grains de la ville (batisse.js).
 let trame9;const trame=()=>{
  if(trame9!==undefined)return trame9;const c0=dom&&layered?document.createElement('canvas'):null;if(!c0?.getContext)return trame9=null
  const n=512,faire=c=>{c.width=2*n;c.height=n;return c.getContext('2d',{willReadFrequently:true})},g=faire(c0),H=faire(document.createElement('canvas')),r=dice(1207),gris=v=>`rgb(${v|0},${v|0},${v|0})`,ton=(v,k=1)=>`rgb(${min(255,v*k*268)|0},${min(255,v*k*250)|0},${min(255,v*k*(150+72*v))|0})`
  g.fillStyle=ton(.21);g.fillRect(0,0,2*n,n);H.fillStyle=gris(16);H.fillRect(0,0,2*n,n);g.lineCap=H.lineCap='round'
  const trait=(q,x,y,l,a,w,arc,s,dy=0)=>{const c=cos(a)*l/2,k=sin(a)*l/2;q.strokeStyle=s;q.lineWidth=w;q.beginPath();q.moveTo(x-c,y-k+dy);q.quadraticCurveTo(x,y+arc+dy,x+c,y+k+dy);q.stroke()}
  const brin=(x,y,l,a,w,v,z,arc)=>{for(const d of y<60?[0,n]:y>n-60?[0,-n]:[0]){const Y=y+d;trait(g,x,Y,l,a,w+1.8,arc,ton(v,.46));trait(g,x,Y,l,a,w,arc,ton(v));trait(g,x,Y,l*.96,a,w*.30,arc,ton(v,1.26),-w*.20);trait(H,x,Y,l,a,w+1,arc,gris(z*120));trait(H,x,Y,l,a,w*.62,arc,gris(z*195));trait(H,x,Y,l,a,w*.26,arc,gris(z*250))}}
  // Les flancs : du plus profond au plus haut ; quelques-uns s'échappent de travers.
  for(const q of [g,H]){q.save();q.beginPath();q.rect(0,0,n,n);q.clip()}
  for(let i=0;i<1050;i++){const u=i/1050,l=r(70,250);brin(r(-20,n+20),r(n),l,r(-.055,.055)+(r()<.10?r(-.42,.42):0),r(3.4,8.8)*(1-.15*u),(.36+.42*u)*r(.80,1.16),.30+.70*u,r(-7,7))}
  // Des mèches, plus claires ou plus sombres : de loin, c'est elles que l'on voit.
  for(let i=0;i<34;i++){const x=r(n),y=r(n),R=r(60,170),k=r(7,17);for(const d of [-n,0,n]){g.save();g.translate(x,y+d);g.scale(R,k);const q=g.createRadialGradient(0,0,0,0,0,1),s=i%2?'70,38,8':'255,240,180';q.addColorStop(0,`rgba(${s},${i%2?.34:.26})`);q.addColorStop(1,`rgba(${s},0)`);g.fillStyle=q;g.beginPath();g.arc(0,0,1,0,tau);g.fill();g.restore()}}
  // Sous chaque ficelle, la paille se pince et l'ombre s'y tient.
  for(const x of [n*.25,n*.75])for(const [q,s,f] of [[g,'44,22,6',.80],[H,'0,0,0',.85]]){const d=q.createLinearGradient(x-30,0,x+30,0);d.addColorStop(0,`rgba(${s},0)`);d.addColorStop(.36,`rgba(${s},${f*.34})`);d.addColorStop(.5,`rgba(${s},${f})`);d.addColorStop(.64,`rgba(${s},${f*.34})`);d.addColorStop(1,`rgba(${s},0)`);q.fillStyle=d;q.fillRect(x-30,0,60,n)}
  for(const q of [g,H])q.restore()
  // Les bouts : des tuyaux coupés, serrés, chacun avec son creux ; des brins pliés entre eux.
  for(const q of [g,H]){q.save();q.beginPath();q.rect(n,0,n,n);q.clip()}
  const rond=(q,x,y,R,e,a,s)=>{q.fillStyle=s;q.beginPath();q.ellipse(x,y,R,R*e,a,0,tau);q.fill()}
  for(let i=0;i<1500;i++){const u=i/1500,x=n+r(n),y=r(n),v=(.40+.42*u)*r(.82,1.14),z=.35+.65*u
   if(r()<.16)brin(x,y,r(24,74),r(tau),r(4,7),v,z,r(-8,8));else{const R=r(5,9.4),e=r(.62,1),a=r(tau);rond(g,x,y,R+1.6,e,a,ton(v,.42));rond(g,x,y,R,e,a,ton(v,1.10));rond(g,x,y,R*.52,e,a,ton(.17));rond(H,x,y,R+1,e,a,gris(z*120));rond(H,x,y,R*.86,e,a,gris(z*250));rond(H,x,y,R*.50,e,a,gris(z*46))}}
  for(const q of [g,H])q.restore()
  const A9=g.getImageData(0,0,2*n,n).data,B9=H.getImageData(0,0,2*n,n).data,data=new Uint8Array(2*n*n*4);for(let i=0;i<data.length;i+=4){data[i]=A9[i];data[i+1]=A9[i+1];data[i+2]=A9[i+2];data[i+3]=128+(B9[i]-128)*.46}
  const m=new T.DataTexture(data,2*n,n,T.RGBAFormat);m.wrapS=T.ClampToEdgeWrapping;m.wrapT=T.RepeatWrapping;m.minFilter=T.LinearMipmapLinearFilter;m.magFilter=T.LinearFilter;m.generateMipmaps=true;m.anisotropy=min(6,R.capabilities.getMaxAnisotropy());m.needsUpdate=true;return trame9=m}
 // La matière : celle de la ville (soleil, pluie, neige), où le grain de l'herbe laisse sa place à la paille.
 let paille9=null;const GRAIN=F.GRAIN='weave=texture(uLayers,vec3(vUvw.xy,vCode.x>16.5?1.:vCode.x>12.5?3.:vCode.x));'
 F.pailleux=()=>{if(paille9)return paille9;const m=paille9=cityMaterial(),im=trame();if(im){const avant=m.onBeforeCompile;m.customProgramCacheKey=()=>'paille12';m.onBeforeCompile=s=>{avant(s);s.uniforms.uPaille12={value:im};s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nuniform sampler2D uPaille12;').replace(GRAIN,'if(vCode.x>7.5&&vCode.x<8.5)weave=texture2D(uPaille12,vUvw.xy);else '+GRAIN)}}return m}
 // Une botte : un mètre de long, posée à l'origine par son milieu. Ses flancs sont bombés, ses arêtes rondes et jamais tout à fait droites, deux ficelles la creusent, des brins s'en échappent.
 F.formeBotte=M=>{
  const W=.51,n=18,G8=layered?grainSize[8]:1,g=dice(46),X=[-1,-.985,-.945,-.86,-.60,-.535,-.50,-.465,-.40,0,.40,.465,.50,.535,.60,.86,.945,.985,1],E=[.80,.90,.965,1,1.02,.965,.885,.965,1.03,1.045,1.03,.965,.885,.965,1.02,1,.965,.90,.80],K=X.length
  const houle=(u,q)=>1+.020*sin(u*4.1+q*2+1)+.016*sin(u*7.3-q*3)+.012*sin(q*5+u*2.2),pt=(i,j,e=E[i])=>{const q=j/n*tau+PI/n,c=cos(q),s=sin(q),k=e*houle(X[i],q);return [Math.sign(s)*abs(s)**.50*.258*k,Math.sign(c)*abs(c)**.50*.298*k,Math.sign(s)*abs(s)**1.5,Math.sign(c)*abs(c)**1.5]}
  M.color(0xecca78);const f0=M.n,B=[-1,-.92,-.60,-.18,0,.55,0,-.55,-.10,0,.10,.55,0,-.55,0,.18,.60,.92,1];X.forEach((u,i)=>{for(let j=0;j<=n;j++){const [Y,Z,ny,nz]=pt(i,j),b=B[i],k=sqrt(max(.05,1-b*b));M.vert(u*W,Y,Z,b,ny*k,nz*k,(.005+(u+1)/2*.488)*G8,j/n*2*G8,8,0,0,Y<-.19?.62:Y<-.05?.86:1)}})
  for(let i=0;i<K-1;i++)for(let j=0;j<n;j++){const a=f0+i*(n+1)+j,b=a+n+1;M.tri(a,b,a+1);M.tri(a+1,b,b+1)}
  for(const s of [-1,1]){const i=s<0?0:K-1,r0=M.n;M.color(0xf4dc9c);for(const [e,dx] of [[E[0],0],[.50,.012]])for(let j=0;j<=n;j++){const [Y,Z]=pt(i,j,e);M.vert(s*(W+dx),Y,Z,s,Y*.5,Z*.5,(.75+Z*.72)*G8,(.5+Y*1.44)*G8,8,0,0,Y<-.17?.72:1)}const m=M.vert(s*(W+.016),0,0,s,0,0,.75*G8,.5*G8,8,0,0,1);for(let j=0;j<n;j++){const a=r0+j,b=a+n+1;s>0?(M.tri(a,b,a+1),M.tri(a+1,b,b+1),M.tri(m,b+1,b)):(M.tri(a,a+1,b),M.tri(a+1,b+1,b),M.tri(m,b,b+1))}}
  for(const [i,s] of [[6,-1],[12,1]]){M.strand(Array.from({length:n+1},(_,j)=>{const [Y,Z]=pt(i,j,.905);return [s*.50*W,Y,Z]}),()=>.0110,0xb07a3e,9,3);const y0=.258*.905+.010;for(const f of [-1,1])M.strand([[s*.50*W,y0+.004,.05*s],[s*.50*W+f*.026,y0+.020,.05*s+.024],[s*.50*W+f*.050,y0-.004,.05*s+.058]],[.0085,.0070,.0050],0xc08a4a,9,3)}
  for(let i=0;i<27;i++){const bout=i<10,s=i%2?1:-1,q=g(-.15,PI+.15),c=cos(q),z9=sin(q),k=g(.05,.15),v=g(-.13,.13),Y=Math.sign(z9)*abs(z9)**.5*.252,Z=Math.sign(c)*abs(c)**.5*.292,t9=[0xecca78,0xf4dfa0,0xc79a48,0xe0b860][i%4];if(bout){const y=g(-.19,.21),z=g(-.24,.24);M.strand([[s*(W-.01),y,z],[s*(W+k*.6),y+g(-.012,.020),z+g(-.02,.02)],[s*(W+k),y+g(-.045,.030),z+g(-.04,.04)]],[.0062,.0055,.0030],t9,0,3)}else{const u=g(-.95,.95)*W;M.strand([[u,Y,Z],[u+v*.6,Y+k*.55*z9+.008,Z+k*.55*c],[u+v,Y+k*z9*.8-.012,Z+k*c]],[.0062,.0054,.0028],t9,0,3)}}
 }
 // Des bottes en nombre, d'un seul dessin. placer(i,x,y,z,cap,tangage,longueur,taille,numéro) : y est son milieu ; une sur trois montre l'autre bout, elles n'ont jamais l'air jumelles.
 let moule9=null;F.bottes=(parent,nb,ombre=true)=>{const forme=moule9??=(()=>{const M=new Mason();F.formeBotte(M);return M.geometry()})(),o=new T.InstancedMesh(forme,F.pailleux(),nb),M4=new T.Matrix4(),Q4=new T.Quaternion(),E4=new T.Euler(0,0,0,'YXZ'),S4=V(),P4=V();o.count=0;o.castShadow=ombre&&!R.software;o.receiveShadow=true;o.userData.solide=true;parent.add(o)
  o.placer=(i,x,y,z,ry,rx=0,l=1,s=1,k=i)=>o.setMatrixAt(i,M4.compose(P4.set(x,y,z),Q4.setFromEuler(E4.set(k%3===1?-rx:rx,ry+(k%3===1?PI:0),0)),S4.set(l*s,s,s)));return o}
 // Une botte posée dans un ouvrage de la ville, là où le maçon travaille : celles d'un même ouvrage se dessinent ensemble ; quelques brins tombent autour d'elle.
 const tas9=new WeakMap();F.botte=(M,x,y,z,h,l=1.02,{sol=false,s:k9=1}={})=>{
  const m=M.m,X=m[0]*x+m[1]*y+m[2]*z+m[3],Y=m[4]*x+m[5]*y+m[6]*z+m[7],Z=m[8]*x+m[9]*y+m[10]*z+m[11],h9=atan2(m[2],m[10])+h;let o=tas9.get(M);if(!o)tas9.set(M,o=F.bottes(town,8))
  o.placer(o.count,X,Y+.262*k9,Z,h9,0,l/1.02,k9);o.count++;o.instanceMatrix.needsUpdate=true;o.computeBoundingSphere?.();if(sol)F.brins(M,x,y,z,h,l*.5,k9)}
 F.brins=(M,x,y,z,h,W,k9=1,n=17,g=dice(floor(abs(x*31+z*17)*5)+3))=>M.at(x,y,z,h,()=>{for(let i=0;i<n;i++){const s=g()<.5?-1:1,cote=g()<.72,u=cote?g(-1.05,1.05)*W:s*(W+g(.03,.24)),v=cote?s*(.30+g(.02,.22)):g(-.34,.34),a=g(tau),k=g(.05,.13);M.strand([[u-k*cos(a),.010,v-k*sin(a)],[u,.013+g(.006),v],[u+k*cos(a),.010,v+k*sin(a)]],()=>.0056,[0xecca78,0xc79a48,0xe0b860][i%3],0,3)}},{s:k9})
 // L'ombre au pied de ce que l'on pose en nombre : un rectangle doux, plein au milieu, fondu au bord. poser(i,x,y,z,cap,demi-largeur,demi-profondeur).
 F.ombres=(parent,nb,force=.42)=>{const g=new T.BufferGeometry(),P=[],K=[],I=[],n=4;for(let r=0;r<3;r++)for(let c=0;c<4;c++)for(let i=0;i<n;i++){const a=c*PI/2+PI/2*i/(n-1),e=[0,.16,.34][r],x=(c===0||c===3?1:-1),z=(c<2?1:-1);P.push(x*.80+cos(a)*e*(r?1:0),0,z*.74+sin(a)*e*(r?1:0));K.push(1,1,1,[1,.62,0][r])}
  const m=n*4;for(let r=0;r<2;r++)for(let i=0;i<m;i++){const a=r*m+i,b=r*m+(i+1)%m;I.push(a,b,a+m,b,b+m,a+m)}I.push(0,n,2*n,0,2*n,3*n);g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('color',new T.Float32BufferAttribute(K,4));g.setIndex(I)
  const o=new T.InstancedMesh(g,new T.MeshBasicMaterial({color:0x2a1a24,vertexColors:true,transparent:true,opacity:force,depthWrite:false,side:T.DoubleSide,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),nb);o.count=0;o.frustumCulled=false;o.renderOrder=1;parent.add(o);const M4=new T.Matrix4(),Q4=new T.Quaternion(),S4=V(),P4=V(),H4=V(0,1,0);o.poser=(i,x,y,z,h,w,d)=>{o.setMatrixAt(i,M4.compose(P4.set(x,y,z),Q4.setFromAxisAngle(H4,h),S4.set(w,1,d)))};return o}
 // Une matière de ville à soi, pour ce qui se dessine en nombre ; abri : ni neige ni mousse dessus.
 F.matiere=(abri=false)=>{const m=cityMaterial();if(layered&&abri){const avant=m.onBeforeCompile;m.onBeforeCompile=s=>{avant(s);s.uniforms.uAbri={value:1}}}return m}
 // fin : un trait mince, pour qui court ; sinon l'anneau de la ville.
 F.anneau=(p,on,fin=false)=>{const o=p?.shadow?.children?.find(o=>o.geometry?.type==='RingGeometry');if(!o)return;o.visible=on;if(fin&&!o.plein12){const g=o.geometry.parameters;o.plein12=o.geometry;o.geometry=new T.RingGeometry(g.outerRadius-(g.outerRadius-g.innerRadius)*.38,g.outerRadius,72)}else if(!fin&&o.plein12){o.geometry.dispose();o.geometry=o.plein12;delete o.plein12}}
 // Effacer un corps en un clin d'œil. L'image est lissée par quatre points : on n'en garde que trois, deux, un, puis rien. Un vrai fondu, sans changer de matière ; v : 1 il est là, 0 il n'y est plus.
 F.fondu=racine=>{const f={v:1,L:[],vers(but,d,vite=.16){f.v+=clamp(but-f.v,-d/vite,d/(vite*1.5));racine.visible=f.v>.12;return f.v},finit(){for(const [m,av,ap] of f.L){m.onBeforeRender=av;m.onAfterRender=ap}f.L.length=0;racine.visible=true}};if(R.software)return f
  const gl=R.getContext();racine.traverse(m=>{if(!m.isMesh)return;const av=m.onBeforeRender,ap=m.onAfterRender;f.L.push([m,av,ap]);m.onBeforeRender=function(...x){av.apply(this,x);if(f.v<.98){gl.enable(gl.SAMPLE_COVERAGE);gl.sampleCoverage(max(.20,f.v),false)}};m.onAfterRender=function(...x){if(f.v<.98)gl.disable(gl.SAMPLE_COVERAGE);ap.apply(this,x)}});return f}
 // ---- Ressorts ----------------------------------------------------------------------------------------------------------------------------------------
 F.res=x=>({x,v:0})
 F.glisse=(s,but,w,d)=>{const e=Math.exp(-w*d),x=s.x-but,q=(s.v+w*x)*d;s.v=(s.v-w*q)*e;return s.x=but+(x+q)*e}
 // ---- Le doigt ------------------------------------------------------------------------------------------------------------------------------------------
 // Pendant un jeu, tout l'écran lui appartient, sauf les boutons. Le bouton doré compte comme l'écran : on peut y poser le pouce et glisser.
 if(typeof document==='object'&&document.addEventListener)for(const type of ['pointerdown','pointermove','pointerup','pointercancel'])document.addEventListener(type,e=>{
  const p=pastime;if(!p?.doigt||typeof paused!=='undefined'&&paused||sheet)return
  if(type==='pointerdown'){const b=e.target?.closest?.('button,a,input,dialog,#talk,#menu,.pan12f');if(b&&b.id!=='act'||e.button>0)return}
  if(p.doigt(type.slice(7),e)){e.stopImmediatePropagation();e.preventDefault()}},{capture:true,passive:false})
 // ---- L'habillage de l'écran -----------------------------------------------------------------------------------------------------------------------------
 let boite=null;const el9=(tag,cls,...L)=>{const e=document.createElement(tag);if(cls)e.className=cls;for(const x of L)if(x!==null&&x!==undefined)e.append(x);return e}
 F.el=el9
 F.dom=dom
 F.scene=()=>{if(!dom)return null;if(!boite){boite=el9('div');boite.id='foire12';document.body.append(boite)}return boite}
 // Entrer dans un jeu : la ville range ses boutons. En sortir : elle les remet.
 F.ouvre=nom=>{const b=F.scene();if(!b)return null;b.replaceChildren();document.body.classList.add('foire12','jeu12-'+(F.nom=nom));return b}
 F.ferme=()=>{F.leve();boite?.replaceChildren();boite?.classList.remove('cliche12');if(dom)document.body.classList.remove('foire12','photo12','jeu12-'+F.nom)}
 const couleur=c=>'#'+c.toString(16).padStart(6,'0')
 F.couleur=couleur
 // Les fanions des concurrents, en haut : nom, couleurs, points. L.maj([[nom,points]…]) les tient à jour, le premier penché en avant.
 F.fanions=L=>{
  const b=F.scene();if(!b)return {maj(){},tour(){}};const o=el9('div','fanions12'),P=L.map(q=>{const n=el9('b','','0'),f=el9('div','fanion12'+(q.moi?' moi':''),el9('i'),el9('span','',q.nom),n);f.style.setProperty('--a',couleur(q.a));f.style.setProperty('--b',couleur(q.b));o.append(f);return {f,n,v:0}});b.append(o)
  return {o,maj(V){const m=max(...V);P.forEach((p,i)=>{if(p.v!==V[i]){p.v=V[i];p.n.textContent=F.nombre?F.nombre(V[i]):String(V[i]);p.f.classList.remove('saute');void p.f.offsetWidth;p.f.classList.add('saute')}p.f.classList.toggle('tete',V[i]===m&&m>0)})},tour(i){P.forEach((p,k)=>p.f.classList.toggle('tour',k===i))}}
 }
 // Une ligne qui passe : l'annonce, la réplique d'un voisin. Elle ne masque rien et s'en va seule.
 let ligne=null,fin=0
 F.dit=(texte,qui='',dur=2.4)=>{const b=F.scene();if(!b){return}if(!ligne||!ligne.isConnected){ligne=el9('p','ligne12f');b.append(ligne)}ligne.replaceChildren(...(qui?[el9('b','',qui)]:[]),qui?' « '+texte+' »':texte);ligne.classList.remove('la');void ligne.offsetWidth;ligne.classList.add('la');fin=t+dur}
 F.tait=()=>{fin=0;ligne?.classList.remove('la')}
 // La même consigne, dite pour la main qui joue : le doigt, la souris, les touches ou la manette ({A} : le nom de son bouton).
 let outil='doigt';F.outil=()=>typeof manette==='object'&&manette.actif?'manette':outil
 if(typeof document==='object'&&document.addEventListener){document.addEventListener('pointerdown',e=>{outil=e.pointerType==='mouse'?'souris':'doigt'},{capture:true,passive:true});document.addEventListener('keydown',e=>{if(e.isTrusted&&/^(Arrow|Key|Enter|Space)/.test(e.code||''))outil='touches'},{capture:true,passive:true})}
 F.consigne=(o,dur=2.4)=>{const s=o[F.outil()]??o.doigt;F.dit(s.replace('{A}',typeof manette==='object'?manette.bouton(0):'A'),'',dur)}
 listeners.push(name=>{if(name==='draw'&&ligne&&fin&&t>fin)F.tait()})
 // Un grand titre, le temps de le lire.
 F.titre=(grand,petit='',dur=2.2)=>{const b=F.scene();if(!b)return;const o=el9('div','titre12f',el9('strong','',grand),petit?el9('span','',petit):null);b.append(o);if(typeof later==='function')later(()=>o.remove(),dur*1000);return o}
 // Des points qui jaillissent là où la flèche s'est plantée. x, y : en pixels.
 F.points=(texte,x,y,cls='')=>{const b=F.scene();if(!b)return;const o=el9('b','points12 '+cls,texte);o.style.left=clamp(x,50,innerWidth-50)+'px';o.style.top=clamp(y,90,innerHeight-60)+'px';b.append(o);if(typeof later==='function')later(()=>o.remove(),1500)}
 // Le tableau peint : classement, prime, récompenses, et de quoi repartir ou s'en aller.
 let pan=null
 F.leve=()=>{pan?.remove();pan=null}
 F.panneau=({titre,sous='',lignes=[],note='',lots=[],boutons=[],ecrit=String})=>{
  F.leve();const b=F.scene();if(!b)return null;for(const o of b.querySelectorAll('.titre12f'))o.remove();const L=el9('ol','rang12');lignes.forEach((q,i)=>{const r=el9('li',(q.moi?'moi':'')+(i<3?' p'+(i+1):''),el9('i','',String(i+1)),el9('span','',q.nom),el9('b','',ecrit(q.score)));r.style.setProperty('--i',i);if(q.a!==undefined)r.style.setProperty('--a',couleur(q.a));L.append(r)})
  pan=el9('div','pan12f',el9('strong','',titre),sous?el9('em','',sous):null,L);if(note)pan.append(el9('p','',note))
  for(const k of lots){const o=F.lots[k],c=document.createElement('canvas');const q=el9('div','lot12',c,el9('span','',el9('small','','Tu gagnes'),el9('b','',o.nom),o.dit));pan.append(q);if(o.forme)F.portrait(c,o.forme,o.vue)}
  const r=el9('div','boutons12');boutons.forEach(([texte,fn,cls],i)=>r.append(button(texte,fn,cls||(i?'':'gold'))));pan.append(r);b.append(pan);const p=pan;requestAnimationFrame?.(()=>p.classList.add('la'));if(typeof manette==='object'&&document.body.classList.contains('manette10'))r.firstChild?.focus?.({preventScroll:true});return pan
 }
 // Quelqu'un dans une foule. La foule tient dans un seul maillage : ses articulations se comptent dans le repère de la ville, et seuls les bras bougent.
 F.badaud=(M,x,y,z,h,o,s=1)=>M.at(x,y,z,h,()=>{const de=M.n,dos=sin(h)>.5;person(M,o);for(let v=de;v<M.n;v++){const j=v*4,p=M.point(M.J[j],M.J[j+1],M.J[j+2]),b=M.J[j+3];M.J[j]=p.x;M.J[j+1]=p.y;M.J[j+2]=p.z;M.J[j+3]=b===3?dos?9:3:b===2?2:0}},{s})
 // ---- Un portrait sans carte graphique : la forme d'un maçon dessinée à plat, du fond vers l'avant -----------------------------------------------------------
 F.portrait=(toile,forme,{rx=0,ry=.6,rz=0,zoom=.92,large=150,haut=150}={})=>{
  const g=toile?.getContext?.('2d');if(!g)return;const e=min(2,globalThis.devicePixelRatio||1),W=toile.width=large*e,H=toile.height=haut*e,M=new Mason();M.at(0,0,0,ry,()=>forme(M),{rx,rz})
  const P=M.P,K=M.K,N9=M.N;let x0=9e9,x1=-9e9,y0=9e9,y1=-9e9;for(let i=0;i<M.n;i++){x0=min(x0,P[i*3]);x1=max(x1,P[i*3]);y0=min(y0,P[i*3+1]);y1=max(y1,P[i*3+1])}
  const s=min(W/(x1-x0||1),H/(y1-y0||1))*zoom,X=i=>W/2-(P[i*3]-(x0+x1)/2)*s,Y=i=>H/2-(P[i*3+1]-(y0+y1)/2)*s,F9=[] // vue de face : le regard va vers +z, la gauche de l'objet est à droite
  for(let i=0;i<M.idx.length;i+=3){const [a,b,c]=[M.idx[i],M.idx[i+1],M.idx[i+2]],ax=X(a),ay=Y(a),q=(X(b)-ax)*(Y(c)-ay)-(X(c)-ax)*(Y(b)-ay);if(abs(q)<.05)continue;const nx=(N9[a*3]+N9[b*3]+N9[c*3])/3,ny=(N9[a*3+1]+N9[b*3+1]+N9[c*3+1])/3,nz=(N9[a*3+2]+N9[b*3+2]+N9[c*3+2])/3;if(nz>.35)continue;F9.push([(P[a*3+2]+P[b*3+2]+P[c*3+2])/3,a,b,c,clamp(.50+.34*ny-.30*nz+.24*nx,.30,1.16)])}
  F9.sort((p,q)=>q[0]-p[0]);g.clearRect(0,0,W,H);g.lineJoin='round';for(const [,a,b,c,l] of F9){const v=k=>{const x=clamp((K[a*3+k]+K[b*3+k]+K[c*3+k])/3*l);return Math.round(255*clamp(x<=.0031308?x*12.92:1.055*x**(1/2.4)-.055))},q=`rgb(${v(0)},${v(1)},${v(2)})`;g.fillStyle=g.strokeStyle=q;g.lineWidth=.8*e;g.beginPath();g.moveTo(X(a),Y(a));g.lineTo(X(b),Y(b));g.lineTo(X(c),Y(c));g.closePath();g.fill();g.stroke()}
 }
 // ---- La fiche d'un jeu, chez qui le tient --------------------------------------------------------------------------------------------------------------------
 // options : ce que le jeu ajoute (le choix de l'arc, la forme de la course…), entre les difficultés et les records.
 if(typeof panes==='object')F.fiche=(body,cta,j,{options=()=>[],bouton='Commencer',lance,essai})=>{
  const J=F.jeux[j],n=E.niv[j]||0,refaire=()=>{const h=body.scrollTop;renderSheet();body.scrollTop=h},rang=el9('div','niv12');body.classList.add('fiche12f')
  J.niveaux.forEach((q,i)=>{const m=F.meilleur(j,i),b=button('',()=>{E.niv[j]=i;F.garder();tone(440+i*110,660+i*110,.12,'triangle',.06);refaire()},'niveau12'+(i===n?' on':''));b.setAttribute('aria-pressed',String(i===n));b.append(el9('i','',...Array.from({length:i+1},()=>el9('u'))),el9('strong','',q.nom),el9('span','',q.dit),el9('small','',m===null?'Pas encore essayé':'Ton record : '+J.ecrit(m)));rang.append(b)})
  const L=F.tableau(j,n).slice(0,7),ol=el9('ol','rang12');L.forEach((q,i)=>ol.append(el9('li',(q.moi?'moi':'')+(i<3?' p'+(i+1):''),el9('i','',String(i+1)),el9('span','',q.nom),el9('b','',J.ecrit(q.score)))))
  const R=Object.entries(F.lots).filter(([,o])=>o.jeu===j),gains=el9('div','gains12');for(const [k,o] of R){const eu=E.lots.includes(k),c=document.createElement('canvas'),mis=o.ou&&E.porte[o.ou]===k,b=button('',()=>{if(!eu)return;if(o.ou){E.porte[o.ou]=mis?null:k;F.garder();F.habille?.();refaire()}},'gain12'+(eu?' eu':'')+(mis?' mis':''));b.disabled=!eu||!o.ou;b.append(c,el9('strong','',o.nom),el9('small','',eu?o.ou?mis?'Porté':'À toi':'À toi':o.comment));gains.append(b);if(o.forme)F.portrait(c,o.forme,{large:96,haut:96,...o.vue})}
  body.replaceChildren(rang,...options(refaire),el9('h3','','Les meilleurs de la ville'),ol,...(R.length?[el9('h3','','À gagner'),gains]:[]))
  $('#sheetNote').textContent=E.paye[j+n]===jour()?'La prime du jour est déjà gagnée. Le plaisir, lui, reste entier.':'Première place du jour : '+F.primes[n]+' pièces.'
  cta.hidden=false;cta.disabled=false;cta.textContent=bouton;cta.onclick=()=>{closeSheet();lance(n)}
  if(essai){const b=button('S’entraîner',()=>{closeSheet();essai(n)},'essai12');rang.after(b)}
 }
}
//@@ archerie.js
'use strict'
// L'archerie : les arcs (leur dessin, leur bois qui plie, leur corde) et les flèches (encochées, en vol, plantées, fendues).
// Aucun arc ne tire mieux qu'un autre : c'est affaire de goût. Le concours est dans tiralarc.js, la colline et ses cibles dans butte.js.
// Repère d'un arc : le passage de la flèche à l'origine, +y vers le haut, la cible vers -z, la corde vers +z. Il est dessiné tout droit le long de y,
// puis plié : chaque point garde sa place sur le bois, il n'est donc jamais étiré ; la corde garde sa longueur, c'est elle qui dit combien les branches ploient.
const archerie12={dessins:{},plumes:{},ordre:[],fleches:[],main:-.095,LONG:.98,max:84}
{
 const A=archerie12,N=26,C0=-.045 // C0 : le milieu du bois, un peu sous le passage de la flèche
 const OR=0xf0b445,CORNE=0xf2e2bd,ENCRE=0x2a1d1c
 // ---- La courbe du bois ------------------------------------------------------------------------------------------------------------------
 // f(u) : l'angle du bois à la part u d'une branche. Au repos c'est le dessin ; la main qui tire y ajoute b.
 const courbe=(D,b)=>{const Y=new Float32Array(N+1),Z=new Float32Array(N+1),F=new Float32Array(N+1);let y=0,z=0;for(let i=0;i<=N;i++){const u=i/N,f=F[i]=D.repos(u)+b*u*(1.75-.75*u);if(i){const m=(f+F[i-1])/2;y+=cos(m)*D.S/N;z+=sin(m)*D.S/N}Y[i]=y;Z[i]=z}return {Y,Z,F}}
 const lis=(L,u)=>{const x=clamp(u)*N,i=min(N-1,floor(x));return mix(L[i],L[i+1],x-i)}
 // Pour chaque tension de 0 à 1, de combien le bois doit ployer pour que la corde tendue garde sa longueur.
 const regler=D=>{const r=courbe(D,0),h=lis(r.Y,D.coche),z0=lis(r.Z,D.coche);D.vide=z0;D.fond=D.vide+D.allonge;D.table=Array.from({length:33},(_,i)=>{const zn=z0+D.allonge*i/32;let a=0,b=2.6;for(let k=0;k<22;k++){const m=(a+b)/2,q=courbe(D,m);hypot(lis(q.Y,D.coche),zn-lis(q.Z,D.coche))>h?a=m:b=m}return (a+b)/2})}
 const ploie=(D,e)=>courbe(D,e<=0?D.table[0]:lis2(D.table,e)),lis2=(L,e)=>{const x=clamp(e)*(L.length-1),i=min(L.length-2,floor(x));return mix(L[i],L[i+1],x-i)}
 // Un point dessiné droit devient un point de l'arc ployé.
 const pose=(D,q,x,y,z,nx,ny,nz,o)=>{const s=y-C0,g=s<0?-1:1,u=abs(s)/D.S,k=min(1,u),f=lis(q.F,k),plus=(u-k)*D.S,c=cos(f),i=sin(f),Y=lis(q.Y,k)+plus*c-z*i,Z=lis(q.Z,k)+plus*i+z*c;o[0]=x;o[1]=C0+g*Y;o[2]=Z;o[3]=nx;o[4]=ny*c-g*nz*i;o[5]=g*ny*i+nz*c;return o}
 const sorti=[0,0,0,0,0,0]
 // ---- Ce que tous les arcs ont en commun -----------------------------------------------------------------------------------------------------
 // fin : la finesse du tour. Un arc que l'on ne tient pas soi-même (râtelier, main d'un voisin) se contente de moitié moins de facettes.
 let fin=1;const pans=n=>max(6,Math.round(n*fin))
 // Entre deux mesures du dessin, trois rangs de plus : tout contre l'œil, la branche ploie d'un seul mouvement, sans cassure.
 const serre9=L=>{if(fin<1)return L;const O=[];for(let i=0;i<L.length-1;i++){const p=L[max(0,i-1)],q=L[i],r=L[i+1],s=L[min(L.length-1,i+2)];for(let k=0;k<4;k++){const x=k/4,m0=(r[0]-p[0])/2,m1=(s[0]-q[0])/2;O.push([(2*x**3-3*x*x+1)*q[0]+(x**3-2*x*x+x)*m0+(3*x*x-2*x**3)*r[0]+(x**3-x*x)*m1,mix(q[1],r[1],x)])}}O.push(L.at(-1));return O}
 const branches=(M,D,prof0,c,{n=12,sz=.60,couche=3}={},prof=serre9(prof0))=>M.lathe(0,C0,0,[...prof.slice().reverse().map(([r,u])=>[r,-u*D.S]),...prof.map(([r,u])=>[r,u*D.S])],c,couche,pans(n),{sz})
 const peins=(M,de,fn)=>{const k=new T.Color();for(let i=de;i<M.n;i++){const j=i*3,c=fn((M.P[j+1]-C0),M.P[j],M.P[j+2],M.N[j+2],M.N[j]);if(c!==null&&c!==undefined){k.setHex(c);M.K[j]=k.r;M.K[j+1]=k.g;M.K[j+2]=k.b}}}
 const bague=(M,s,r,c=OR,e=.012,n=12,sz=.74)=>M.lathe(0,C0+s,0,[[r*.92,-e],[r,-e*.55],[r*1.03,0],[r,e*.55],[r*.92,e]].filter((_,i)=>fin===1||i%2===0),c,0,pans(n),{sz})
 const poignee=(M,c,r=.029,tours=9)=>{ // un lacet de cuir serré, deux bagues, un petit appui pour la flèche
  tours=Math.round(tours*fin);const a=-.172,b=.012,L=[];for(let i=0;i<=tours*2;i++)L.push([r*(i%2?1.05:.97),a+(b-a)*i/(tours*2)-C0]);M.lathe(0,C0,0,L,c,9,pans(14),{sz:.80});for(const y of [a,b])bague(M,y-C0,r*1.18);M.box(-.020,.004,-.004,.034,.014,.036,CORNE,0)}
 const cornes=(M,D,c=CORNE,l=.052)=>{for(const g of [-1,1])M.at(0,C0+g*D.S*.985,0,0,()=>{M.lathe(0,0,0,[[.0125,-.030],[.0150,-.022],[.0135,.004],[.0105,.018],[0,l]],c,0,pans(9));M.lathe(0,-.014,0,[[.0150,-.005],[.0185,0],[.0150,.005]],OR,0,pans(9))},g<0?{rz:PI}:{})}
 // ---- Les dessins ----------------------------------------------------------------------------------------------------------------------------------
 const D9=(k,o)=>{A.dessins[k]={k,S:.78,coche:.985,allonge:.745,repos:u=>.37*u,...o};A.ordre.push(k);regler(A.dessins[k])}
 D9('if',{nom:'L’Arc d’if',dit:'Le bois d’une vieille haie. Deux teintes, aucune dorure.',S:.82,bati(M,D){
  branches(M,D,[[.026,.10],[.0255,.26],[.0225,.48],[.0185,.70],[.0135,.90],[.0095,.985]],0x9a4f24,{n:14,sz:.80});peins(M,0,(s,x,z,nz)=>nz<-.18?0xefd49a:nz<.05?0xc98d50:0x9a4f24);poignee(M,0x2f6b46);cornes(M,D);for(const s of [-1,1])for(const u of [.30,.335,.37])bague(M,s*u*D.S,.0265-.004*(u-.3)*10,0x6a3318,.005)}})
 D9('corne',{nom:'La Corne de bélier',dit:'Court et nerveux. Ses bouts se recourbent comme deux cornes.',S:.70,allonge:.735,repos:u=>1.30*u-2.15*ease((u-.60)/.42),bati(M,D){
  branches(M,D,[[.030,.10],[.034,.22],[.035,.40],[.030,.58],[.021,.74],[.0155,.88],[.0125,.985]],0xb5302a,{n:14,sz:.46});peins(M,0,(s,x,z,nz)=>{const u=abs(s)/D.S;return u>.62?(floor(u*38)%2?0x4a3226:CORNE):nz>.62?0x3a2620:abs(x)<.0055&&nz<0?0xf4c65a:0xb5302a});poignee(M,0x3b2a26,.031);cornes(M,D,0x4a3226,.040);for(const s of [-1,1]){bague(M,s*.60*D.S,.032,OR,.012,14,.52);bague(M,s*.215*D.S,.037,OR,.010,14,.50)}}})
 D9('lierre',{nom:'Le Lierre',dit:'Une tige a grimpé dessus. Personne n’a eu le cœur de l’ôter.',S:.80,bati(M,D){
  branches(M,D,[[.0245,.10],[.024,.28],[.0215,.50],[.0175,.72],[.013,.90],[.009,.985]],0x8a6a3e,{n:12,sz:.84});poignee(M,0x6a4426);cornes(M,D,0xd9c08a);const g=dice(77)
  for(const s of [-1,1]){const P=[],de=fin<1?6:3;for(let i=0;i<=40;i++){const u=.21+.72*i/40,a=i*.52+(s<0?1.4:0),r=mix(.031,.016,(u-.2)/.75);P.push([r*sin(a),C0+s*u*D.S,r*.9*cos(a)])}M.strand(fin<1?P.filter((_,i)=>i%2===0):P,u=>.0062*(1-.45*u),0x5a7a34,0,fin<1?3:5)
   for(let i=2;i<40;i+=de){const [x,y,z]=P[i],a=i*.52+(s<0?1.4:0),q=.034*(1-.35*i/40)*g(.85,1.2),c=[0x3f8a3a,0x5aa646,0x2f7238][floor(g(3))];M.at(x*1.15,y,z*1.15,a,()=>{const L=[[0,-.35],[.62,-.55],[.95,-.05],[.50,.18],[.42,.62],[0,1.05],[-.42,.62],[-.50,.18],[-.95,-.05],[-.62,-.55]].map(([u,v])=>[u*q,v*q,.006+.18*q*abs(u)]);M.sheet(L,c,0)},{rz:s*(.5+g(-.4,.4)),rx:-.25});if(i%9===2)for(const k of [0,1,2])M.ball(x*1.5+.008*k,y+.012*k,z*1.5,.0082,.0082,.0082,0xf0b445,0,6)}}}})
 D9('lune',{nom:'La Lune claire',dit:'On l’a peint une nuit sans dormir. Un croissant à chaque bout.',S:.76,repos:u=>.72*u-.72*ease((u-.64)/.40),bati(M,D){
  branches(M,D,[[.027,.10],[.029,.24],[.0285,.44],[.024,.64],[.0175,.82],[.0125,.985]],0x24357c,{n:14,sz:.52});peins(M,0,(s,x,z,nz)=>nz>.2?0x18224f:abs(s)/D.S>.86?0x3f57ad:null);poignee(M,0xdfe6f2,.030);const g=dice(31)
  for(const s of [-1,1]){M.at(0,C0+s*D.S*.985,0,0,()=>{const L=[];for(let i=0;i<=12;i++){const a=-2.2+4.4*i/12;L.push([.050*sin(a),.050-.050*cos(a)])}for(let i=0;i<12;i++){const [a,b]=[L[i],L[i+1]],w=x=>.0032+.017*sin(PI*clamp(x/12)),k=(q,x)=>{const r=hypot(q[0],q[1]-.050)||1;return [q[0]*(1-w(x)/r),.050+(q[1]-.050)*(1-w(x)/r)]},A1=k(a,i),B1=k(b,i+1);for(const f of [-.007,.007])M.sheet([[a[0],a[1],f],[b[0],b[1],f],[B1[0],B1[1],f],[A1[0],A1[1],f]],0xe9eef8,0,{glow:.18})}M.lathe(0,-.012,0,[[.0135,-.012],[.0175,0],[.0135,.010]],0xe9eef8,0,10)},s<0?{rz:PI}:{})
   for(let i=0;i<9;i++){const u=.24+.066*i,x=(i%2?1:-1)*g(.004,.013),q=g(.0055,.0095),y=C0+s*u*D.S;for(const k of [0,1])M.sheet([[x-q*(k?.28:1),y,-.0175],[x,y+q*(k?1:.28),-.0178],[x+q*(k?.28:1),y,-.0175],[x,y-q*(k?1:.28),-.0178]],0xf4f7ff,0,{glow:.45})}}}})
 D9('paon',{nom:'La Roue du paon',dit:'Trois plumes à chaque bout. Il ne passe pas inaperçu.',S:.78,bati(M,D){
  branches(M,D,[[.0255,.10],[.025,.28],[.0225,.50],[.018,.72],[.0135,.90],[.0095,.985]],0x11807e,{n:12,sz:.74});peins(M,0,(s,x,z,nz)=>{const u=abs(s)/D.S;return floor(u*24)%4===0&&u>.2?OR:nz<-.3?0x1fa39a:null});poignee(M,0x2b3f9c);cornes(M,D,OR,.030)
  for(const s of [-1,1])for(const k of [-1,0,1])M.at(k*.012,C0+s*D.S*.99,.004,0,()=>{const l=k?.150:.185,w=.026,P=(u,c)=>[c*w*sin(PI*clamp(.06+u*.90))**.7*(.45+.75*u),u*l,.012*sin(u*2.4)];for(const q of [-1,1])for(let i=0;i<6;i++)M.sheet([P(i/6,0),P(i/6,q),P((i+1)/6,q),P((i+1)/6,0)],i%2?0x1c9a72:0x2fb88a,0);for(const [r,c,z] of [[.0165,OR,.004],[.0115,0x19b5c2,.007],[.0066,0x233a9a,.010]])for(const f of [-1,1])M.lathe(0,l*.76,f*z+.012*sin(1.8),[[r,0],[0,.0006]],c,0,12,{rx:f*PI/2,sz:1.25});M.strand([[0,-.02,0],[0,l*.72,.012]],()=>.0032,0xf0e2b0,0,4)},{rz:(s<0?PI:0)+s*k*-.42})}})
 D9('soleil',{nom:'Le Grand soleil',dit:'Le plus bel arc de la ville. Il ne se vend pas : il se gagne.',S:.77,repos:u=>.95*u-1.25*ease((u-.62)/.42),bati(M,D){
  branches(M,D,[[.029,.12],[.032,.26],[.0315,.44],[.026,.62],[.0185,.80],[.0135,.985]],0xf5ab39,{n:14,sz:.50,couche:0});peins(M,0,(s,x,z,nz)=>{const u=abs(s)/D.S;return u>.30&&u<.80&&abs(x)<.010*(1-(u-.3))&&nz<-.2?0xc8342a:null});poignee(M,0xb02a26,.031)
  M.at(0,C0+.118,0,0,()=>{for(const f of [-1,1]){M.lathe(0,0,f*.020,[[.034,0],[.030,.007],[0,.011]],0xffd05c,0,18,{rx:f*PI/2});for(let i=0;i<12;i++){const a=i*tau/12,l=i%2?.066:.082,w=.010;M.sheet([[.034*sin(a)-w*cos(a),.034*cos(a)+w*sin(a),f*.020],[l*sin(a),l*cos(a),f*.022],[.034*sin(a)+w*cos(a),.034*cos(a)-w*sin(a),f*.020]],i%2?0xe8892a:0xf5ab39,0)}}})
  for(const s of [-1,1])M.at(0,C0+s*D.S*.98,0,0,()=>{for(const [k,l,c] of [[-1,.062,0xe8892a],[1,.062,0xe8892a],[0,.092,0xffd05c]])M.sheet([[-.013+k*.006,-.01,0],[k*.026-.004,l*.5,.004],[k*.030,l,0],[k*.012+.010,l*.42,-.004],[.013+k*.006,-.01,0]],c,0);M.lathe(0,-.012,0,[[.0145,-.012],[.0195,0],[.0145,.010]],0xf5ab39,0,10)},s<0?{rz:PI}:{});for(const s of [-1,1]){bague(M,s*.275*D.S,.034,0xb02a26,.007,14,.52);bague(M,s*.82*D.S,.0205,0xb02a26,.007,12,.60)}}})
 const droit=(D,leger)=>{const k=leger?'esquisse':'masse';if(!D[k]){const M=new Mason();fin=leger?.55:1;D.bati(M,D);fin=1;D[k]=M}return D[k]}
 // Le même arc, immobile, posé dans un autre ouvrage : râtelier du pas de tir, boutique, chambre.
 for(const k of A.ordre)A.dessins[k].forme=(M,e=0,leger=false)=>{
  const D=A.dessins[k],G=droit(D,leger),q=ploie(D,e),n0=M.n,m=M.m,r=1/M.s;while(M.n+G.n+40>=M.cap)M.grow()
  for(let i=0;i<G.n;i++){const j=i*3,n=M.n++*3,[x,y,z,a,b,c]=pose(D,q,G.P[j],G.P[j+1],G.P[j+2],G.N[j],G.N[j+1],G.N[j+2],sorti);M.P[n]=m[0]*x+m[1]*y+m[2]*z+m[3];M.P[n+1]=m[4]*x+m[5]*y+m[6]*z+m[7];M.P[n+2]=m[8]*x+m[9]*y+m[10]*z+m[11];M.N[n]=(m[0]*a+m[1]*b+m[2]*c)*r;M.N[n+1]=(m[4]*a+m[5]*b+m[6]*c)*r;M.N[n+2]=(m[8]*a+m[9]*b+m[10]*c)*r;for(let l=0;l<3;l++){M.K[n+l]=G.K[j+l];M.U[n+l]=G.U[j+l]}M.F[n/3*2]=G.F[i*2];M.F[n/3*2+1]=G.F[i*2+1]}
  for(const i of G.idx)M.idx.push(i+n0);const h=lis(q.Y,D.coche),z=lis(q.Z,D.coche);M.strand([[0,C0+h,z],[0,C0-h,z]],()=>.0052,0xf6ead0,0,4)}
 // ---- La matière de ce que l'on tient ---------------------------------------------------------------------------------------------------------------
 // La même que la ville, comme à l'abri : la neige et la mousse ne se posent pas sur un arc que l'on porte ni sur une flèche qui vole.
 // Tout contre l'œil, la carte graphique coupe ce qui est trop près : une flèche encochée y montrerait sa tranche. Ses points se rangent donc au ras de la vitre, et le fût file jusqu'au bord de l'image.
 const colle=s=>{s.vertexShader=s.vertexShader.replace('#include <project_vertex>','#include <project_vertex>\n if(gl_Position.w>.02&&gl_Position.z<-gl_Position.w)gl_Position.z=-gl_Position.w*.99999;')}
 let tenue9=null,trait9=null;A.matiere=(trait=false)=>{if(!layered)return stoneWork??=cityMaterial();if(trait?trait9:tenue9)return trait?trait9:tenue9;const m=cityMaterial(),avant=m.onBeforeCompile;m.onBeforeCompile=s=>{avant(s);s.uniforms.uAbri={value:1};if(trait)colle(s)};if(trait)m.customProgramCacheKey=()=>'heaumebourg-trait';return trait?trait9=m:tenue9=m}
 // ---- Un arc tenu en main ----------------------------------------------------------------------------------------------------------------------------
 // Un seul maillage, branches et corde. `tire(e)` le ploie ; `vise(x,y,z,dx,dy,dz)` le place dans la ville, la flèche passant par ce point dans cette direction.
 const SC=A.fils=7,GARNI=[0,0,1,1,1,0,0],ZB=V(),XB=V(),YB=V(),Mb=new T.Matrix4()
 A.Arc=class{
  constructor(k,taille=1){
   const D=this.D=A.dessins[k]||A.dessins.if,G=droit(D,taille<1),M=new Mason();this.k=D.k;this.taille=taille;this.e=-1;this.choc=0;this.temps=9
   while(M.cap<=G.n+SC*5+4)M.grow();for(const c of 'PNKUF'){M[c].set(G[c].subarray(0,G.n*(c==='F'?2:3)))}M.n=G.n;M.idx=[...G.idx];this.n=G.n
   this.fil=M.n;for(let i=0;i<SC;i++){M.color(GARNI[i]?0xb8402f:0xf6ead0);for(let j=0;j<=4;j++)M.vert(0,0,0,0,0,1,j/4,i,0)}for(let i=0;i<SC-1;i++)for(let j=0;j<4;j++){const a=this.fil+i*5+j,b=a+5;M.tri(a,b,a+1);M.tri(a+1,b,b+1)}
   this.P0=M.P.slice(0,G.n*3);this.N0=M.N.slice(0,G.n*3);this.g=new T.Group();this.m=M.build(this.g,{receive:false,material:A.matiere()});this.m.frustumCulled=false;this.m.geometry.attributes.position.setUsage?.(T.DynamicDrawUsage);this.m.geometry.attributes.normal.setUsage?.(T.DynamicDrawUsage)
   this.g.matrixAutoUpdate=false;this.g.userData.q='tir';town.add(this.g);this.coche=V();this.tire(0)
  }
  // e : la tension, de 0 à 1. Après le lâcher, la corde claque et vibre un instant.
  tire(e,d=0){
   this.temps+=d;const v=this.temps<.5?.030*this.choc*sin(this.temps*88)*Math.exp(-this.temps*9):0;if(abs(e-this.e)<.0015&&!v&&!this.v)return;this.e=e;this.v=v
   const D=this.D,q=ploie(D,e),P=this.m.geometry.attributes.position.array,N9=this.m.geometry.attributes.normal.array,P0=this.P0,N0=this.N0
   for(let i=0;i<this.n;i++){const j=i*3,o=pose(D,q,P0[j],P0[j+1],P0[j+2],N0[j],N0[j+1],N0[j+2],sorti);P[j]=o[0];P[j+1]=o[1];P[j+2]=o[2];N9[j]=o[3];N9[j+1]=o[4];N9[j+2]=o[5]}
   const h=lis(q.Y,D.coche),zt=lis(q.Z,D.coche),zn=(e>.004?D.vide+D.allonge*e:zt)+v;this.coche.set(0,0,zn);const L=[[C0+h,zt],[.092,mix(zn,zt,.092/(C0+h))],[.084,mix(zn,zt,.084/(C0+h))],[0,zn],[-.084,mix(zn,zt,.084/(h-C0))],[-.092,mix(zn,zt,.092/(h-C0))],[C0-h,zt]]
   for(let i=0;i<SC;i++)for(let j=0;j<=4;j++){const a=j*PI/2,r=GARNI[i]?.0068:.0046,o=(this.fil+i*5+j)*3;P[o]=r*sin(a);P[o+1]=L[i][0];P[o+2]=L[i][1]+r*cos(a);N9[o]=sin(a);N9[o+1]=0;N9[o+2]=cos(a)}
   this.m.geometry.attributes.position.needsUpdate=this.m.geometry.attributes.normal.needsUpdate=true
  }
  lache(){this.choc=clamp(this.e,.2,1);this.temps=0}
  vise(x,y,z,dx,dy,dz,penche=0){
   ZB.set(-dx,-dy,-dz).normalize();XB.set(ZB.z,0,-ZB.x).normalize();YB.crossVectors(ZB,XB);if(penche){const c=cos(penche),s=sin(penche),a=XB.x,b=XB.y,e=XB.z;XB.set(a*c+YB.x*s,b*c+YB.y*s,e*c+YB.z*s);YB.set(YB.x*c-a*s,YB.y*c-b*s,YB.z*c-e*s)}
   Mb.makeBasis(XB,YB,ZB);Mb.scale(ZB.setScalar(this.taille));Mb.setPosition(x,y,z);this.g.matrix.copy(Mb);this.g.matrixWorldNeedsUpdate=true
  }
  // Où sont, dans la ville, la main qui tient, la main qui tire, le dos de la flèche.
  point(o,y,z){return o.set(0,y,z).applyMatrix4(this.g.matrix)}
  finit(){town.remove(this.g);this.m.geometry.dispose()}
 }
 // ---- Ce que voit l'archer -------------------------------------------------------------------------------------------------------------------------------
 // En joue, l'image se resserre sur la cible ; l'arc, lui, reste vu comme on le voit vraiment : entier, courbé, la corde tirée jusqu'à la joue, les doigts autour de la poignée.
 // Il se dessine donc avec son propre angle (`vue`), par-dessus la ville. Repère de l'œil : x à droite, y en haut, la cible vers -z.
 const long3=(x,y,z)=>hypot(x,y,z)||1,uni3=v=>{const l=long3(...v);return v.map(x=>x/l)},vec3=(p,q)=>[p[1]*q[2]-p[2]*q[1],p[2]*q[0]-p[0]*q[2],p[0]*q[1]-p[1]*q[0]]
 // Une lame de tôle qui suit une courbe : P(u) son milieu, N(u) son dehors, ra et rb ses demi-épaisseurs ; de a0 à a1 autour d'elle. Fermée, elle fait une phalange ; ouverte, une plaque.
 const lame9=(M,P,N,ra,rb,c,{a0=0,a1=tau,nu=9,nv=14,plein=true}={})=>{const U=plein?[0,.05,.13,.26,.5,.74,.87,.95,1]:[0,.07,.2,.4,.6,.8,.93,1],E=plein?[0,.70,.95,1.02,1,1.02,.99,.74,0]:[.93,1,1,1,1,1,1.03,.95],K=plein?[.5,.62,.9,1,1,1,.96,.7,.5]:[.55,.95,1,1,1,1,1,.6]
  M.patch((x,v,i,j)=>{const u=U[i],p=P(u),q0=P(max(0,u-.03)),q1=P(min(1,u+.03)),t9=uni3(q1.map((w,k)=>w-q0[k])),n0=N(u),d=n0[0]*t9[0]+n0[1]*t9[1]+n0[2]*t9[2],n=uni3(n0.map((w,k)=>w-d*t9[k])),b=vec3(t9,n),w=a0+(a1-a0)*v,bord=!plein&&(j===0||j===nv)?.94:1,A9=ra(u)*E[i]*cos(w)*bord,B9=rb(u)*E[i]*sin(w)*bord;return [p[0]+n[0]*A9+b[0]*B9,p[1]+n[1]*A9+b[1]*B9,p[2]+n[2]*A9+b[2]*B9,K[i]*(bord<1?.6:1)]},U.length-1,nv,c,{out:P(.5)})}
 const ligne3=(...L)=>u=>{const x=clamp(u)*(L.length-1),i=min(L.length-2,floor(x)),k=x-i,a=L[max(0,i-1)],b=L[i],c=L[i+1],d=L[min(L.length-1,i+2)];return b.map((_,m)=>.5*(2*b[m]+(c[m]-a[m])*k+(2*a[m]-5*b[m]+4*c[m]-d[m])*k*k+(3*b[m]-a[m]-3*c[m]+d[m])*k*k*k))}
 const versY=d=>{const [x,y,z]=uni3(d);return [atan2(x,z),Math.acos(clamp(y,-1,1))]}
 // La manchette évasée et l'avant-bras, du poignet W vers le coude, le long de d.
 const manche9=(M,W,d,k)=>{const h=hue,[ry,rx]=versY(d);M.at(...W,ry,()=>{M.tube([[.050,-.030,.5],[.060,-.012],[.067,.010],[.070,.034],[.062,.040,.6]],h.metal,{n:26});M.tube([[.058,.026,.6],[.068,.044],[.082,.080],[.102,.128],[.113,.150],[.106,.153,.6],[.080,.100,.45]],h.trim,{n:28}).hoop(.112,.151,.0085,h.brass,{n:28});M.hoop(.071,.030,.0055,h.brass,{n:26});for(let i=0;i<7;i++){const a=i/7*tau+.3;M.stud(.079*sin(a),.074,-.079*cos(a),.0070,h.gold,.7,8)}
   M.tube([[.060,.095,.4],[.072,.112],[.080,.200],[.084,.330],[.083,.560],[.082,1.05]],h.metal,{n:26,ridge:.010,rw:.3});M.tube([[.084,.205,.7],[.091,.213],[.092,.244],[.085,.252,.7]],h.trim,{n:26})},{rx,s:k})}
 // La main qui tient. L'origine est au milieu de la poignée ; les doigts en font le tour par-devant et se referment à droite, le pouce passe par-dessus.
 const tient9=M=>{const h=hue,tour=(y,R)=>f=>[-R*sin(f),y,R*cos(f)],arc=(y,R,f0,f1)=>u=>tour(y,R)(mix(f0,f1,u)),dehors=(f0,f1)=>u=>{const f=mix(f0,f1,u);return [-sin(f),0,cos(f)]};M.on('fistL')
  for(let i=0;i<4;i++){const y=.053-i*.0372,g=[1,1.05,1.02,.92][i],R=.0465,L=[[1.18,2.36,h.metal],[2.24,3.42,h.trim],[3.30,4.40*(i===3?.97:1),h.metal]];for(const [f0,f1,c] of L)lame9(M,arc(y,R,f0,f1),dehors(f0,f1),()=>.0172*g,()=>.0186*g,c,{nv:12});const q=tour(y,.0665)(1.20);M.stud(...q,.0088,h.gold,.9,8)}
  // La paume, puis deux plaques sur le dos de la main, du poignet aux jointures.
  const W=[-.082,-.014,.146],P=ligne3([.006,-.003,.052],[-.034,-.006,.094],W),N=()=>[-.80,.34,-.22];lame9(M,P,N,u=>mix(.040,.050,u),u=>mix(.074,.056,u),h.leather,{nv:16})
  const dos=ligne3([-.048,-.002,.006],[-.054,-.004,.052],[-.068,-.010,.100],[-.086,-.014,.142]);lame9(M,u=>dos(.02+.55*u),N,()=>.030,()=>.076,h.metal,{a0:-1.45,a1:1.45,plein:false,nv:14});lame9(M,u=>dos(.42+.56*u),N,()=>.036,u=>mix(.074,.062,u),h.trim,{a0:-1.55,a1:1.55,plein:false,nv:14})
  // Le pouce, posé contre la poignée.
  lame9(M,ligne3([-.006,.050,.100],[.026,.052,.080],[.047,.050,.046]),()=>[.72,.60,.34],u=>mix(.021,.018,u),()=>.021,h.trim,{nv:12});lame9(M,ligne3([.044,.050,.054],[.056,.044,.022],[.054,.034,-.012]),()=>[.92,.36,.10],u=>mix(.0180,.0155,u),()=>.0195,h.metal,{nv:12})
  manche9(M,W,[-.56,-.10,.82],1)}
 // La main qui tire. L'origine est à l'encoche : l'index au-dessus de la flèche, deux doigts dessous, la corde dans le pli de la dernière phalange.
 const tire9=M=>{const h=hue;M.on('fistR');for(const [i,y] of [[0,.0345],[1,-.0345],[2,-.0705],[3,-.1040]]){const petit=i===3,k=petit?.90:1,C9=petit?ligne3([.086,y*.88,.078],[.084,y*.95,.034],[.062,y,.004],[.036,y,.014],[.026,y+.002,.048],[.040,y+.004,.070]):ligne3([.086,y*.84,.080],[.086,y*.92,.030],[.058,y,-.014],[.022,y,-.0300],[-.0140,y,-.0230],[-.0290,y,.0040],[-.0240,y,.0260]),dehors=u=>{const p=C9(u);return [p[0]-.018,0,p[2]-.034]}
   for(const [de,a9,c,r] of [[0,.42,h.trim,.0182],[.35,.70,h.metal,.0174],[.63,1,h.trim,.0162]])lame9(M,u=>C9(mix(de,a9,u)),u=>dehors(mix(de,a9,u)),()=>r*k,()=>(r+.0010)*k,c,{nv:12});const K=C9(.02);M.stud(K[0]+.017,K[1],K[2]-.012,.0088,h.gold,.9,8)}
  const W=[.092,-.046,.206],P=ligne3([.070,-.030,.070],[.082,-.036,.130],W),N=()=>[.92,.14,-.10];lame9(M,P,N,u=>mix(.034,.046,u),u=>mix(.078,.055,u),h.leather,{nv:16});const dos=ligne3([.092,-.028,.062],[.104,-.032,.108],[.112,-.038,.152],[.108,-.044,.196]);lame9(M,u=>dos(.02+.55*u),N,()=>.022,()=>.082,h.metal,{a0:-1.5,a1:1.5,plein:false,nv:14});lame9(M,u=>dos(.42+.56*u),N,()=>.029,u=>mix(.078,.062,u),h.trim,{a0:-1.55,a1:1.55,plein:false,nv:14})
  {const P9=ligne3([.074,.034,.150],[.058,.040,.112],[.040,.032,.086],[.016,.014,.074],[-.002,.000,.070]);for(const [de,a9,c,r] of [[0,.60,h.trim,.0195],[.50,1,h.metal,.0176]])lame9(M,u=>P9(mix(de,a9,u)),()=>[-.25,.90,.34],()=>r,()=>r+.0012,c,{nv:12})}
  manche9(M,W,[.05,-.30,.95],1)}
 A.gantelets=k=>{const M=new Smith();(k==='tient'?tient9:tire9)(M);return M.suitGeometry()}
 // L'angle propre de l'arc : ses points se resserrent autour du milieu de l'image, et sa profondeur se range tout contre l'œil.
 const loupe9={value:1},contre=m=>{const avant=m.onBeforeCompile,k0=m.customProgramCacheKey;m.customProgramCacheKey=()=>(k0?.call(m)||'')+'-vue12';m.onBeforeCompile=s=>{avant?.(s);s.uniforms.uLoupe12=loupe9;s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nuniform float uLoupe12;').replace('#include <project_vertex>','#include <project_vertex>\n gl_Position.xy*=uLoupe12;gl_Position.z=-gl_Position.w+(gl_Position.z+gl_Position.w)*.05;')};return m}
 const mains9=new Map();let bois9=null;A.loupe=loupe9
 A.Vue=class{
  constructor(k,plume,corps){
   this.g=new T.Group();this.g.userData.q='tir';this.g.matrixAutoUpdate=false;this.g.visible=false;world.add(this.g)
   const arc=this.arc=new A.Arc(k);town.remove(arc.g);this.g.add(arc.g);bois9??=contre(layered?(()=>{const m=cityMaterial(),av=m.onBeforeCompile;m.onBeforeCompile=s=>{av(s);s.uniforms.uAbri={value:1}};return m})():cityMaterial());arc.m.material=bois9;arc.m.castShadow=false;for(let i=0;i<arc.n;i++)arc.P0[i*3]*=1.22 // de si près, une branche un peu plus large se lit mieux
   const p9=A.plumes[plume]||A.plumes.ecarlate;this.f=new T.Group();this.g.add(this.f);const pl=c=>contre(new T.MeshLambertMaterial({vertexColors:true,color:c}));this.pl=[pl(p9.a),pl(p9.b)]
   for(const [g,m] of [[futBois(),bois9],[vane([0,tau/3]),this.pl[0]],[vane([-tau/3]),this.pl[1]]])this.f.add(new T.Mesh(g,m))
   let u=null;corps?.root.traverse(m=>{if(!u&&m.isMesh&&m.material?.userData?.suit)u=m.material.userData});this.peau=typeof suitMaterial==='function'&&!R.software?contre(suitMaterial(u?{palette:u.palette,motif:u.motif}:undefined)):new T.MeshLambertMaterial({color:0x8fa6c8})
   for(const n of ['tient','tire']){let g=mains9.get(n);if(!g)mains9.set(n,g=A.gantelets(n));this[n]=new T.Mesh(g,this.peau);this.g.add(this[n])}
   this.g.traverse(m=>{if(m.isMesh){m.frustumCulled=false;m.castShadow=false;m.receiveShadow=false;m.renderOrder=20}});this.k=0;this.x={T:null}}
  // k : de rien (0) à en joue (1) ; e : la tension ; fov et large : l'image ; tremble : la main ; flèche : encochée ou partie.
  pose({k,e,d,fov,aspect,mx=0,my=0,fleche=true,prend=1}){
   const o=ease(clamp(k));this.g.visible=k>.004;if(!this.g.visible)return;const s9=clamp((aspect-.5)/.8),V9=mix(74,52,s9);loupe9.value=Math.tan(fov*PI/360)/Math.tan(V9*PI/360)
   const S9=mix(.88,1.0,s9),D9=this.arc.D,penche=mix(.34,.62,s9),zN=-mix(.64,.60,s9),x0=mix(-.034,-.078,s9)+mx,y0=mix(-.275,-.256,s9)+my-.70*(1-o)-.020*(1-e);this.arc.tire(e,d)
   const L=D9.vide+D9.allonge,z0=zN-L*S9 // la poignée ne bouge pas : c'est la main droite qui recule jusqu'à la joue
   this.arc.taille=S9;const M4=this.M4??=new T.Matrix4(),E4=this.E4??=new T.Euler(),Q4=this.Q4??=new T.Quaternion(),v=this.v??=V(),q=this.q??=V();E4.set(-.62*(1-o),.10*(1-o),penche+.35*(1-o));Q4.setFromEuler(E4);M4.compose(v.set(x0,y0,z0),Q4,q.setScalar(S9));this.arc.g.matrix.copy(M4);this.arc.g.matrixWorldNeedsUpdate=true
   const zc=this.arc.coche.z;for(const [m,y,z] of [[this.tient,A.main,0],[this.tire,0,zc+(prend<1?.16*(1-prend):0)]]){m.matrixAutoUpdate=false;m.matrix.copy(M4).multiply((this.M6??=new T.Matrix4()).makeTranslation(prend<1&&m===this.tire?.10*(1-prend):0,y+(prend<1&&m===this.tire?-.12*(1-prend):0),z));m.matrixWorldNeedsUpdate=true}
   this.f.visible=fleche;this.f.matrixAutoUpdate=false;this.f.matrix.copy(M4).multiply(this.M6.makeTranslation(0,0,zc-L9));this.f.matrixWorldNeedsUpdate=true}
  // L'œil bouge : l'arc le suit.
  suis(cam){cam.updateMatrixWorld();this.g.matrix.copy(cam.matrixWorld);this.g.matrixWorldNeedsUpdate=true}
  finit(){world.remove(this.g);this.arc.m.geometry.dispose();for(const m of [...this.pl,this.peau])m.dispose();for(const m of this.f.children)m.geometry.dispose()}
 }
 // ---- Les flèches --------------------------------------------------------------------------------------------------------------------------------------------
 // Repère d'une flèche : la pointe à l'origine, le fût vers +z. Les plumes prennent la couleur de qui tire.
 const PL=(k,nom,a,b)=>A.plumes[k]={k,nom,a,b}
 PL('ecarlate','Écarlate',0xe0342c,0xfff0d2);PL('azur','Azur',0x2f6fd6,0xf6f0e2);PL('safran','Safran',0xf5b52e,0x7a3a1c);PL('menthe','Menthe',0x35b58a,0xfdf4dc);PL('prune','Prune',0x8a3fa8,0xf3d9f0);PL('neige','Neige',0xf7f4ec,0xc8342a)
 let bois=null,plume=null,coq=null,eclats=null;const L9=A.LONG,I4=new T.Matrix4(),nul=new T.Matrix4().makeScale(0,0,0),kc=new T.Color(),DB=V(),PB=V(),QB=new T.Quaternion()
 const futBois=()=>{const M=new Mason();M.lathe(0,0,L9*.5,[[.0140,-L9*.5+.055],[.0152,-L9*.2],[.0152,L9*.2],[.0130,L9*.5]],0xd9ab6c,3,10,{rx:PI/2});M.lathe(0,0,.058,[[0,-.058],[.0085,-.040],[.0205,-.006],[.0150,.006],[.0165,.026]],0x9aa9bd,0,8,{rx:PI/2});M.lathe(0,0,L9-.006,[[.0118,-.020],[.0165,-.014],[.0160,.010],[.0085,.016]],0xfff1d0,0,7,{rx:PI/2});for(const z of [.090,L9-.235,L9-.045])M.lathe(0,0,z,[[.0132,-.012],[.0165,0],[.0132,.012]],0xb8402f,9,7,{rx:PI/2});return M.geometry()}
 // Une plume : la hampe, le milieu, le bord ; les barbes penchent vers l'encoche, une sur deux est plus claire, et le bord a une petite brèche.
 const vane=liste=>{const g=new T.BufferGeometry(),P=[],N9=[],K=[],I=[],n=10;for(const a of liste){const s=sin(a),c=cos(a);for(const f of [1,-1]){const o=P.length/3;for(let i=0;i<=n;i++){const u=i/n,h=.073*(u<.70?sin(PI/2*u/.70)**.75:1-.12*(u-.70)/.30)*(i===4?.86:1),z=L9-.238+.182*u;for(const [v,k] of [[0,.58],[.45,.90],[1,1.05]]){const r=.0105+h*v;P.push(s*r,c*r,z+.036*v*(1-.30*u));N9.push(c*f,-s*f,.12);const e=k*(i%2?1:.80);K.push(e,e,e)}}for(let i=0;i<n;i++)for(const j of [0,1]){const q=o+i*3+j,r=q+3;f>0?I.push(q,q+1,r,q+1,r+1,r):I.push(q,r,q+1,q+1,r,r+1)}}}g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('normal',new T.Float32BufferAttribute(N9,3));g.setAttribute('color',new T.Float32BufferAttribute(K,3));g.setIndex(I);return g}
 // Une flèche fendue : quatre éclats du fût, ouverts comme une fleur autour de celle qui l'a prise par le dos.
 const fendu=()=>{const M=new Mason();for(let i=0;i<4;i++){const a=i*PI/2+.4,s=sin(a),c=cos(a);M.strand(Array.from({length:8},(_,j)=>{const u=j/7,r=.010+.105*u*u*(i%2?1:.78);return [s*r,c*r,L9*.42+L9*.50*u*(1-.10*u*(i%2))]}),u=>.0095*(1-.55*u),i%2?0xe6bd80:0xc58f50,0,5)}M.lathe(0,0,L9*.41,[[.014,-.012],[.019,0],[.014,.012]],0xb8402f,9,7,{rx:PI/2});return M.geometry()}
 A.poser=()=>{
  if(bois)return;const m=(g,mt,n)=>{const o=new T.InstancedMesh(g,mt,n);o.count=0;o.frustumCulled=false;o.castShadow=false;o.userData.q='tir';town.add(o);return o};bois=m(futBois(),A.matiere(true),A.max);const mt=new T.MeshLambertMaterial({vertexColors:true});if(layered){mt.onBeforeCompile=colle;mt.customProgramCacheKey=()=>'plume12'}
  plume=m(vane([0,tau/3]),mt,A.max);coq=m(vane([-tau/3]),mt,A.max);eclats=m(fendu(),A.matiere(),6);for(const o of [plume,coq])o.setColorAt(0,kc.setHex(0xffffff));A.m={bois,plume,coq,eclats}
 }
 // Une flèche : la place de sa pointe et sa direction (ville), ou celles-ci dans le repère de la chose qu'elle a touchée (o).
 A.neuve=(k='ecarlate',e=1)=>{A.poser();const L=A.fleches;if(L.length>=A.max-1){const i=L.findIndex(f=>f.etat==='plantee');L.splice(max(0,i),1)}const f={k,e,x:0,y:-50,z:0,dx:-1,dy:0,dz:0,t:9,amp:0,o:null,etat:'corde',roule:Math.random()*tau,fendue:false};L.push(f);return f}
 A.ote=f=>{const i=A.fleches.indexOf(f);if(i>=0)A.fleches.splice(i,1)}
 A.vide=()=>{A.fleches.length=0;if(bois){bois.count=plume.count=coq.count=eclats.count=0}}
 // Où elle est vraiment : utile aux flèches qui tournent avec la roue ou partent avec un pantin.
 A.lieu=(f,p,q)=>{p.set(f.x,f.y,f.z);q.set(f.dx,f.dy,f.dz);if(f.o){f.o.updateWorldMatrix(true,false);I4.copy(town.matrixWorld).invert().multiply(f.o.matrixWorld);p.applyMatrix4(I4);q.transformDirection(I4)}return f}
 A.trace=d=>{
  if(!bois)return;let n=0,e=0
  for(const f of A.fleches){
   f.t+=d;A.lieu(f,PB,DB);ZB.copy(DB).negate();XB.set(ZB.z,0,-ZB.x);if(XB.lengthSq()<1e-6)XB.set(1,0,0);XB.normalize();YB.crossVectors(ZB,XB)
   if(f.amp&&f.t<1.1){const w=f.amp*sin(f.t*74)*Math.exp(-f.t*6.5);ZB.addScaledVector(YB,w).addScaledVector(XB,w*.35).normalize();XB.crossVectors(YB,ZB).normalize();YB.crossVectors(ZB,XB)}
   if(f.etat==='vol')f.roule+=d*16;I4.makeBasis(XB,YB,ZB);I4.multiply(Mb.makeRotationZ(f.roule));I4.scale(ZB.setScalar(f.e));I4.setPosition(PB)
   if(f.fendue){if(e<6){eclats.setMatrixAt(e++,I4)}bois.setMatrixAt(n,nul);plume.setMatrixAt(n,nul);coq.setMatrixAt(n,nul)}else{bois.setMatrixAt(n,I4);plume.setMatrixAt(n,I4);coq.setMatrixAt(n,I4)}
   const p=A.plumes[f.k]||A.plumes.ecarlate;plume.setColorAt(n,kc.setHex(p.a));coq.setColorAt(n,kc.setHex(p.b));n++
  }
  bois.count=plume.count=coq.count=n;eclats.count=e;for(const o of [bois,plume,coq,eclats])o.instanceMatrix.needsUpdate=true;if(plume.instanceColor)plume.instanceColor.needsUpdate=coq.instanceColor.needsUpdate=true
 }
}
//@@ butte.js
'use strict'
// La butte. Le pas de tir des Lices et tout ce que l'on y vise, posés sur la colline du couchant : quatre paillons, la roue, les pantins, les pommes, la cloche.
// Ici, les formes, leur place, leur mouvement et ce qu'une flèche rencontre. Le concours lui-même est dans tiralarc.js, les arcs et les flèches dans archerie.js.
// Repère de la ville : on tire vers le couchant (-x) ; le sol de la colline est celui du pays (lande.sol).
const butte12={
 pas:{x:-51.15,z:57.7}, // où l'on tire
 // Les paillons : place, rayon, distance peinte sur leur planchette (en pas), hauteur du centre.
 paillons:[{x:-62.6,z:54.5,r:.80,pas:12,h:1.16},{x:-70.2,z:61.3,r:.74,pas:20,h:1.12},{x:-79.4,z:54.7,r:.72,pas:30,h:1.14},{x:-89.6,z:60.3,r:.72,pas:40,h:1.14}],
 anneaux:[[.24,10],[.44,8],[.63,6],[.82,4],[1.02,2]], // part du rayon, points : or, bleu, crème, rouge, crème
 roue:{x:-66.3,z:57.9,h:2.12,R:1.08,r:.33,a:0,w:.9},
 rail:{x:-74.4,z0:49.9,z1:64.9,h:.30,s:1.3},
 lanceur:{x:-64.2,z:61.4},
 cloche:{x:-93.6,z:55.1,h:2.62,r:.62,a:0,va:0},
 mats:[[-57.6,60.35,3.5,1.55,.46,0x2f8f6a,0xf6ead0],[-59.4,52.7,3.7,1.55,.46,0xc8342a,0xf6ead0]], // x, z, hauteur, longueur et largeur de la flamme, ses couleurs
 vent:{h:0,f:.4,vu:.4}, // d'où il vient (cap de la ville), sa force, celle que montrent les fanions
 bati:false,mobiles:[],drapeaux:[]
}
{
 const B=butte12,sol=(x,z)=>lande.sol(x,z),PAILLE=0xe2c57c,PAILLE2=0xc99f4e,CREME=0xf8efdb,ROUGE=0xc8342a,BLEU=0x2b5cad,OR=0xf4c234,LAITON=0xf0b445,BRONZE=0xb9803a,VERT=0x2f7d52,CHENE=0x6b4529 // OR se peint, LAITON et BRONZE brillent (batisse.js, metaux)
 // Vers le tireur : l'angle d'un objet dont la face (-z) le regarde.
 const face=(x,z)=>atan2(B.pas.x-x,B.pas.z-z)+PI
 B.face=face
 // ---- Un paillon : une galette de paille cordée, sa toile peinte, son chevalet --------------------------------
 // Repère : le centre du paillon, la face vers -z.
 const galette=(M,r,e=.20)=>{
  const n=36,rangs=6;M.lathe(0,0,0,[[0,-e*.5],[r*.985,-e*.5],[r*1.02,-e*.32],[r*1.035,0],[r*1.02,e*.32],[r*.97,e*.5],[0,e*.5]],PAILLE,9,n,{rx:PI/2})
  for(let i=0;i<2;i++){const q=r*(1-i/rangs)-.02;if(q>.05)M.lathe(0,0,e*.5+.004,[[q-.052,-.012],[q-.026,.020],[q,-.012]],i%2?PAILLE:PAILLE2,9,max(12,n-i*3),{rx:PI/2})} // le dos, que l'on aperçoit à peine, montre ses premiers tours de corde
  for(const v of [-.62,0,.62])M.lathe(0,0,v*e*.52,[[r*1.028,-.013],[r*1.052,0],[r*1.028,.013]],PAILLE2,9,n,{rx:PI/2})
  // Les liens : une ficelle qui passe d'une face à l'autre, tout autour.
  for(let i=0;i<14;i++){const a=i*tau/14+.2;M.box(r*1.045*sin(a),r*1.045*cos(a),0,.030,.022,e*.98,0x9a6a34,9,{rz:-a})}
 }
 // La toile peinte : cinq anneaux tracés au compas, usés par endroits, un filet brun entre deux couleurs. n : la finesse du tour ; g : ses blessures (trous de pointes, une pièce recousue).
 const toile=(M,r,L=B.anneaux,C=[OR,BLEU,CREME,ROUGE,CREME],z=-.105,n=42,g=null)=>{
  const de=M.n,Z=z-.0035*L.length;for(let i=L.length-1;i>=0;i--){const q=min(1,L[i][0])*r,o=i?L[i-1][0]*r-.004:0;M.at(0,0,Z,0,()=>M.lathe(0,0,0,o?[[q,0],[mix(q,o,.5),.0005],[o,.001]]:[[q,0],[q*.45,.0005],[0,.001]],C[i],9,n,{rx:-PI/2}))}
  for(let i=0;i<L.length-1;i++){const q=L[i][0]*r;M.at(0,0,Z-.0015,0,()=>M.lathe(0,0,0,[[q-.0065,0],[q+.0065,.0008]],0x3b2417,0,n,{rx:-PI/2}))}
  M.glaze(de,(x,y,w)=>1-.13*(.5+.5*sin(x*7.3+y*9.1+w*6.7))*(.5+.5*sin(y*17.3-w*13.9+x*11.1))) // le soleil et la pluie ne passent pas partout pareil
  if(!g)return;const trou=(x,y,e)=>M.at(x,y,Z-.0026,0,()=>M.lathe(0,0,0,[[e,0],[0,.0005]],0x24160e,0,7,{rx:-PI/2}))
  for(let i=0;i<20;i++){const a=g(tau),d=r*.60*sqrt(g())*g(.35,1);trou(d*sin(a),d*cos(a),g(.0055,.0095))}
  {const a=g(tau),d=r*g(.66,.74),X=d*sin(a),Y=d*cos(a),e=r*.115,k=g(-.5,.5);M.at(X,Y,Z-.0030,0,()=>{M.sheet([[e,-e*.86,0],[-e*.94,-e,0],[-e,e*.90,0],[e*.92,e,0]],0xd9c39a,9,{single:true});for(let j=0;j<4;j++)for(let i=0;i<4;i++){const u=(i-1.5)*e*.52,[x,y]=[[u,e],[e,u],[u,-e],[-e,u]][j];M.box(x,y,-.002,j%2?e*.34:.0055,j%2?.0055:e*.34,.003,0x6a4426,0,{skip:'b'})}},{rz:k})} // une pièce, seize points de couture
 }
 const brins=(M,r,g,n=16)=>{for(let i=0;i<n;i++){const a=g(tau),q=r*1.03,l=g(.05,.13),s=sin(a),c=cos(a),t=g(-.5,.5);M.strand([[q*s,q*c,g(-.06,.06)],[(q+l)*s+t*.05*c,(q+l)*c-t*.05*s,g(-.10,.08)]],u=>.007*(1-.6*u),i%3?PAILLE:0xf0dda0,0,3)}}
 // Le chevalet : trois pieds, une traverse où repose le paillon, une chaîne.
 const chevalet=(M,h,r,pied)=>{ // pied(x,z) : hauteur du sol sous un pied, comptée depuis le centre
  for(const s of [-1,1]){const x=s*(r*.62+.10),y0=pied(x*1.22,-.02);M.strand([[x*.34,r*.98,.20],[x*1.22,y0-.08,-.02]],()=>.050,CHENE,3,7)}
  {const y0=pied(0,1.02);M.strand([[0,r*.92,.22],[0,y0-.08,1.02]],()=>.046,CHENE,3,7)}
  M.box(0,-r-.055,.04,r*1.72,.085,.30,0x7d5230,3);for(const s of [-1,1])M.cyl(s*r*.76,-r-.03,-.12,.022,.022,.10,iron,0,6,{rx:PI/2});M.lathe(0,r*.98+.03,.20,[[.075,-.05],[.085,0],[.075,.05]],iron,0,9,{rz:PI/2})
 }
 // La planchette des pas : un chiffre romain, en bâtons peints.
 const romain=n=>'X'.repeat(floor(n/10))+(n%10?'I'.repeat(n%10):''),planchette=(M,x,y,z,n)=>M.at(x,y,z,.18,()=>{M.box(0,-.10,.02,.055,.62,.05,CHENE,3);M.box(0,.22,0,.62,.27,.045,0xb98a52,11);const T9=romain(n),w=.088,x0=(T9.length-1)*w/2;[...T9].forEach((c,i)=>{const X=x0-i*w;if(c==='X')for(const s of [-1,1])M.box(X,.22,-.026,.018,.17,.008,0x3b2417,0,{rz:s*.42,skip:'b'});else M.box(X,.22,-.026,.018,.165,.008,0x3b2417,0,{skip:'b'})})})
 // ---- Les pantins : un sac de paille sur sa croix, un seau pour heaume, une cible au ventre, un chariot -----------
 const pantin=(M,c,k)=>{
  M.box(0,.10,0,.80,.09,.42,0x8a5a34,3);for(const s of [-1,1])for(const f of [-1,1])M.cyl(s*.28,.07,f*.20,.095,.095,.05,CHENE,3,11,{rx:PI/2});M.cyl(0,.62,0,.036,.042,1.02,CHENE,3,7)
  M.box(0,1.16,.01,1.02,.062,.062,CHENE,3);for(const s of [-1,1]){M.strand([[s*.16,1.17,0],[s*.34,1.16,.0],[s*.49,1.12,-.02]],[.115,.100,.082],c,9,9);for(let i=0;i<5;i++)M.strand([[s*.49,1.12,-.02],[s*(.60+.02*(i%2)),1.05+.045*i-.05,-.05+.03*(i%3)]],()=>.012,PAILLE,0,3)}
  M.lathe(0,.62,0,[[.16,0],[.255,.05],[.285,.20],[.250,.40],[.235,.52],[.16,.62]],c,9,16,{sz:.82,fade:.8});M.lathe(0,.77,0,[[.268,-.022],[.285,0],[.268,.022]],0x5a3320,9,16,{sz:.84});for(let i=0;i<9;i++){const a=i*tau/9;M.strand([[.20*sin(a),.65,.17*cos(a)],[.255*sin(a),.50+.03*(i%2),.215*cos(a)]],()=>.014,PAILLE,0,3)}
  M.at(0,.96,-.236,0,()=>{M.lathe(0,0,0,[[.215,0],[0,.004]],CREME,9,32,{rx:-PI/2});M.lathe(0,0,-.004,[[.144,0],[0,.003]],ROUGE,9,28,{rx:-PI/2});M.lathe(0,0,-.008,[[.073,0],[0,.003]],OR,9,20,{rx:-PI/2})})
  // La tête : toile bourrée, deux boutons, une bouche cousue.
  M.ball(0,1.46,0,.212,.222,.205,0xe6cfa0,9,14);for(const s of [-1,1]){M.lathe(s*.080,1.490,-.192,[[.034,0],[.030,.010],[0,.012]],0x2a1a14,0,9,{rx:-PI/2});for(const q of [-1,1])M.box(s*.080+q*.008,1.490,-.207,.004,.024,.002,0xe6cfa0,0)}
  for(let i=0;i<5;i++){const u=(i-2)*.032;M.box(u,1.392+u*u*9,-.199+u*u*1.3,.006,.030,.008,0x6a2f22,0)}M.strand([[-.078,1.440,-.196],[-.040,1.396,-.203],[0,1.388,-.204],[.040,1.396,-.203],[.078,1.440,-.196]],()=>.0065,0x6a2f22,0,4)
  if(k%2)M.at(0,1.64,.0,0,()=>{M.lathe(0,0,0,[[.225,-.10],[.200,.10],[.195,.13],[.0,.135]],0x8f9db4,0,16);for(const y of [-.07,.07])M.lathe(0,y,0,[[.226-y*.16,-.013],[.236-y*.16,0],[.226-y*.16,.013]],iron,0,16);M.strand([[-.215,.0,0],[-.20,.17,-.06],[0,.235,-.09],[.20,.17,-.06],[.215,0,0]],()=>.010,iron,0,4)},{rz:.13,rx:-.08}) // un seau
  else M.at(0,1.62,0,0,()=>{M.lathe(0,0,0,[[.40,-.030],[.39,-.006],[.235,.028],[.215,.13],[.145,.205],[0,.22]],0xd9b25a,9,16);M.lathe(0,.034,0,[[.240,0],[.232,.045]],ROUGE,9,16)},{rz:-.10}) // un chapeau
 }
 // ---- La cloche et sa potence, tout en haut -----------------------------------------------------------------------
 const potence=M=>{const {x,z,h}=B.cloche,y=sol(x,z);M.at(x,y,z,face(x,z),()=>{for(const s of [-1,1]){M.box(s*1.02,1.55,0,.20,3.5,.20,CHENE,3,{fade:.7});M.box(s*1.02,.10,0,.44,.38,.44,limestone,2);M.box(s*.70,2.86,0,.12,.92,.12,CHENE,3,{rz:s*.78});M.box(s*1.02,.9,.42,.12,1.9,.12,CHENE,3,{rx:-.42})}M.box(0,3.26,0,2.62,.24,.24,CHENE,3);for(const s of [-1,1])M.lathe(s*1.31,3.26,0,[[.150,-.06],[.172,-.045],[.172,.0],[.150,.018],[.142,.040],[.118,.066],[.066,.086],[0,.092]],LAITON,0,22,{rz:-s*PI/2})
   for(const s of [-1,1]){M.at(0,3.44,0,s>0?0:PI,()=>craft.pan9(M,2.9,.62,.40,0xa8452d));M.box(s*1.02,3.56,0,.15,.56,.15,CHENE,3)}M.box(0,3.86,0,2.94,.10,.13,0x8a3a26,4)})}
 const cloche=M=>{const n=40;M.lathe(0,0,0,[[.548,-.672],[.572,-.655],[.585,-.620],[.578,-.585],[.548,-.545],[.505,-.480],[.462,-.415],[.424,-.350],[.392,-.270],[.368,-.190],[.350,-.110],[.334,-.040],[.312,.010],[.276,.056],[.222,.092],[.150,.118],[.070,.130],[0,.133]],BRONZE,0,n)
  M.lathe(0,0,0,[[.544,-.668],[.512,-.560],[.442,-.420],[.372,-.270],[.330,-.080],[.250,.020],[0,.050]].reverse(),0x4a2f1a,0,28) // dedans, l'ombre et la suie
  for(const [y,r,e] of [[-.552,.556,.013],[-.520,.534,.008],[-.402,.458,.009],[-.180,.369,.009],[-.150,.362,.013],[-.022,.331,.010]])M.lathe(0,y,0,[[r-.006,-e],[r+e*.9,-e*.35],[r+e*.9,e*.35],[r-.006,e]],LAITON,0,n) // les filets que le tourneur a laissés
  for(let i=0;i<8;i++){const a=i*PI/4,y=-.292,r=.400;M.at((r+.004)*sin(a),y,-(r+.004)*cos(a),-a,()=>{M.lathe(0,0,0,[[.036,0],[.032,.008],[.016,.012],[0,.013]],LAITON,0,14,{rx:-PI/2});for(let k=0;k<10;k++){const b=k*tau/10,l=k%2?.060:.074;M.sheet([[.037*sin(b-.20),.037*cos(b-.20),-.002],[l*sin(b),l*cos(b),-.001],[.037*sin(b+.20),.037*cos(b+.20),-.002]],LAITON,0)}},{rx:-.13})}
  for(const s of [-1,1])M.strand([[s*.055,.10,0],[s*.085,.17,0],[s*.05,.235,0],[0,.255,0]],()=>.026,BRONZE,0,9);M.lathe(0,.20,0,[[.05,-.07],[.085,-.03],[.085,.03],[.05,.07]],iron,0,14,{rz:PI/2}) // les anses et l'axe
  M.cyl(0,-.34,0,.024,.020,.60,iron,0,10);M.lathe(0,-.70,0,[[0,-.150],[.030,-.146],[.036,-.112],[.078,-.090],[.108,-.050],[.118,0],[.108,.050],[.078,.090],[.030,.112]],iron,0,18)
 }
 // ---- La roue : six rais, une jante, quatre petites cibles, un moyeu doré --------------------------------------------
 const roue=M=>{const {R,r}=B.roue;M.lathe(0,0,0,[[R-.055,-.045],[R+.050,-.045],[R+.050,.045],[R-.055,.045],[R-.055,-.045]],0x8a5a34,3,34,{rx:PI/2});for(let i=0;i<4;i++)M.box(0,0,.012+.004*(i%2),.095,2*R-.06,.060,i%2?VERT:CREME,11,{rz:i*PI/4+PI/8});M.lathe(0,0,0,[[0,-.13],[.06,-.128],[.12,-.112],[.155,-.08],[.17,-.04],[.17,.09],[0,.11]],LAITON,0,24,{rx:PI/2})
  for(let i=0;i<4;i++){const a=i*PI/2;M.at(R*sin(a),R*cos(a),-.045,0,()=>{M.lathe(0,0,0,[[0,-.05],[r*.97,-.05],[r*1.03,0],[r*.97,.05],[0,.05]],PAILLE,9,32,{rx:PI/2});toile(M,r,[[.34,10],[.68,8],[1,6]],[OR,ROUGE,CREME],-.052,34);M.lathe(0,0,0,[[r*1.02,-.014],[r*1.05,0],[r*1.02,.014]],0x9a6a34,9,32,{rx:PI/2})})}
  for(let i=0;i<8;i++){const a=i*PI/4+PI/8,c=[ROUGE,OR,BLEU,CREME][i%4];M.sheet([[(R+.04)*sin(a),(R+.04)*cos(a),.0,.004],[(R+.30)*sin(a+.10),(R+.30)*cos(a+.10),.0,.03],[(R+.04)*sin(a+.15),(R+.04)*cos(a+.15),.0,.004]],c,9)}}
 const pied=M=>{const {x,z,h}=B.roue,y=sol(x,z);M.at(x,y,z,face(x,z),()=>{for(const s of [-1,1])M.strand([[s*.10,h+.08,.26],[s*.86,-.10,.34]],()=>.072,CHENE,3,8);M.strand([[0,h+.02,.30],[0,-.05,1.36]],()=>.066,CHENE,3,8);M.box(0,.62,.33,1.16,.11,.09,0x7d5230,3);M.cyl(0,h,.20,.052,.052,.42,iron,0,10,{rx:PI/2})})}
 // ---- Le muret d'osier du lanceur, les deux écrans d'où sortent les pantins, leur voie ------------------------------
 const claies=M=>{
  {const {x,z}=B.lanceur,h=face(x,z);M.at(x,sol(x,z)-.06,z,h,()=>{for(let i=-3;i<=3;i++)M.cyl(i*.27,.42,-.46,.026,.030,.92,0x7d5230,3,6);for(let j=0;j<7;j++)M.strand(Array.from({length:13},(_,i)=>[(i-6)*.150,.10+j*.115,-.46+.040*((i+j)%2?1:-1)]),()=>.030,j%2?0xb98a52:0xa97a44,9,5);M.lathe(1.06,.0,-.30,[[.15,0],[.20,.17],[.21,.20],[.18,.19]],0xb98a4c,9,11);for(let i=0;i<7;i++)M.ball(1.06+.09*sin(i*2.4),.22+.03*(i%3),-.30+.09*cos(i*2.4),.066,.062,.066,i%3?0xd23a2c:0xe8b23a,0,8)})}
  const {x,z0,z1,h}=B.rail;for(const [z,s] of [[z0,-1],[z1,1]]){const y=sol(x+.35,z);M.at(x+.42,y-.12,z+s*.1,face(x,z),()=>{for(let i=0;i<8;i++){const X=(i-3.5)*.285;M.box(X,1.18+.06*(i%2),0,.265,2.52+.12*(i%2),.075,mixColor(i%2?VERT:CREME,0x3a2a1a,.12),11,{fade:.8});M.lathe(X,2.44+.12*(i%2),0,[[.16,0],[0,.17]],OR,0,4,{from:PI/4,sz:.34})}for(const Y of [.55,1.95])M.box(0,Y,.075,2.3,.11,.07,CHENE,3);for(const q of [-1,1])M.box(q*.9,.95,.40,.10,2.0,.10,CHENE,3,{rx:-.36})})}
  const n=18;for(let i=0;i<n;i++){const a=mix(z0,z1,i/n),b=mix(z0,z1,(i+1)/n),m=(a+b)/2,ya=B.voie(a),yb=B.voie(b),rx=-atan2(yb-ya,b-a);for(const s of [-1,1])M.box(x+s*.20,(ya+yb)/2-.045,m,.075,.075,hypot(b-a,yb-ya)+.02,0x8a5a34,3,{rx});if(i%2===0){const u=sol(x,m);M.box(x,(u+B.voie(m))/2-.10,m,.09,max(.1,B.voie(m)-u+.12),.09,CHENE,3);M.box(x,B.voie(m)-.10,m,.62,.06,.11,CHENE,3)}}
 }
 // La hauteur de la voie des pantins : une droite tendue d'un écran à l'autre, au-dessus du sol.
 {const {x,z0,z1,h}=B.rail;const a=sol(x,z0)+h,b=sol(x,z1)+h;let d=0;for(let i=0;i<=24;i++){const u=i/24;d=max(d,sol(x,mix(z0,z1,u))+h-mix(a,b,u))}B.voie=z=>mix(a,b,(z-z0)/(z1-z0))+d}
 // ---- Le pas de tir : portique, comptoir, râteliers, plancher ------------------------------------------------------------
 const portique=M=>{
  const x=-52.42,z0=54.20,z1=59.18,m=(z0+z1)/2,L=z1-z0,H=4.62
  for(const [z,s] of [[z0,-1],[z1,1]]){M.box(x,.17,z,.52,.40,.52,limestone,2);M.box(x,H/2+.2,z,.27,H,.27,CHENE,3,{fade:.75});M.lathe(x,H*.5,z,[[.185,-.05],[.215,0],[.185,.05]],iron,0,12);M.box(x,H+.06,z,.40,.16,.40,0x7d5230,3);M.box(x,H-.52,z-s*.44,.14,1.18,.14,CHENE,3,{rx:s*.78});M.ball(x,H+.78,z,.15,.15,.15,LAITON,0,18);M.cyl(x,H+.42,z,.045,.055,.62,CHENE,3,8)}
  M.box(x,H-.06,m,.26,.30,L+.9,CHENE,3);for(const s of [-1,1])M.at(x,H+.20,m,s>0?-PI/2:PI/2,()=>craft.pan9(M,L+1.2,.62,.38,0x4a6d94));M.box(x,H+.60,m,.13,.11,L+1.26,0x3b5a7c,4)
  // L'enseigne : une flèche d'or en travers d'un écu, des deux côtés.
  for(const s of [-1,1])M.at(x+s*.16,H-.10,m,s>0?-PI/2:PI/2,()=>{const E=(q,c,z)=>M.sheet([[.44*q,.40*q,z],[-.44*q,.40*q,z],[-.44*q,-.06*q,z],[-.25*q,-.36*q,z],[0,-.54*q,z],[.25*q,-.36*q,z],[.44*q,-.06*q,z]],c,0,{single:true});E(1.12,OR,-.02);E(1,VERT,-.035);M.box(0,-.02,-.055,.74,.045,.03,0xf6e6c0,0,{rz:.5});M.sheet([[-.40,-.30,-.066],[-.25,-.10,-.066],[-.16,-.26,-.066]],0xdfe8f2,0);for(const k of [0,1,2])M.box(.235+k*.05,.145+k*.028,-.066,.035,.17,.02,ROUGE,0,{rz:-.2})
   M.strand([[-.05,.36,-.06],[.19,.20,-.07],[.25,-.05,-.07],[.10,-.31,-.06]],[.012,.026,.026,.012],0x8a4a22,3,6);M.strand([[-.05,.36,-.06],[.10,-.31,-.06]],()=>.006,0xfff4dc,0,3)})
  // Fanions courts sous la poutre : ils encadrent la vue sans rien cacher.
  for(let i=0;i<9;i++){const z=z0+.55+i*(L-1.1)/8,c=[VERT,CREME,OR,ROUGE][i%4];M.sheet([[x-.02,H-.22,z-.24,0],[x-.02,H-.22,z+.24,0],[x-.02,H-.70,z,.035]],c,9)}
  // Le comptoir : planches vertes et crème, lisse de cuir, une gouttière où dorment les flèches.
  const n=12;for(let i=0;i<n;i++){const z=z0+.16+(L-.32)*(i+.5)/n;M.box(x,.47,z,.075,.86,(L-.32)/n-.018,i%2?CREME:VERT,11,{fade:.78})}M.box(x+.01,.955,m,.24,.085,L-.24,0x7d5230,3);M.box(x+.01,1.005,m,.18,.020,L-.40,0x5a2f22,9);for(let i=0;i<11;i++)for(const s of [-1,1])M.ball(x+.01+s*.082,1.016,z0+.42+i*(L-.84)/10,.012,.009,.012,LAITON,0,8)
  // Quatre carquois de bois tourné, un par tireur, leurs flèches aux couleurs de chacun.
  for(const [z,c] of [[54.72,0x35b58a],[55.46,0xf5b52e],[57.16,0xe0342c],[58.66,0x8a3fa8]])carquois(M,x+.22,.50,z,c)
  // Le plancher, à fleur d'herbe, et les pieds usés dans le bois.
  for(let i=0;i<9;i++)M.box(x+1.36,.012,z0+.30+(L-.6)*(i+.5)/9,2.36,.034,(L-.6)/9-.020,i%3===1?0xb98a56:0xa97847,11,{skip:'u'})
  // Au fond, deux chevalets où attendent des arcs, un tonneau de flèches, une botte de paille.
  ratelier(M,-47.5,54.42,.0);M.at(-49.55,0,59.05,0,()=>{craft.barrel(M,0,0,.80,0);for(let i=0;i<9;i++){const a=i*2.4,q=.035+.085*sqrt(i/9);M.at(q*sin(a)*1.4,.52,q*cos(a)*1.4,a,()=>trait(M,i%2?ROUGE:CREME),{rx:-.10-.10*(i%3)})}})
  foire12.botte(M,-50.12,0,54.60,.07,1.04,{sol:true});foire12.botte(M,-50.04,.514,54.58,-.20,1.0)
 }
 // Une flèche debout, la pointe en bas : pour les carquois et les tonneaux.
 const trait=(M,c)=>{M.cyl(0,.18,0,.0105,.0105,.86,0xd0a56a,3,5);for(let i=0;i<3;i++){const a=i*tau/3;M.sheet([[.010*sin(a),.40,.010*cos(a)],[.056*sin(a),.425,.056*cos(a)],[.056*sin(a),.535,.056*cos(a)],[.010*sin(a),.585,.010*cos(a)]],c,9)}M.cyl(0,.605,0,.012,.013,.035,0xfff4dc,0,5)}
 const carquois=(M,x,y,z,c)=>M.at(x,y,z,0,()=>{M.lathe(0,0,0,[[.070,-.24],[.088,-.21],[.082,.02],[.094,.20],[.108,.22],[.086,.215]],0x7a4a2c,9,12);for(const v of [-.19,.18])M.lathe(0,v,0,[[.090,-.012],[.106,0],[.090,.012]],LAITON,0,16);M.box(-.10,.02,0,.05,.26,.10,CHENE,3);for(let i=0;i<5;i++){const a=i*2.5;M.at(.034*sin(a),.10+.02*(i%2),.034*cos(a),a,()=>trait(M,i===4?CREME:c),{rx:.05*(i%2?1:-1),s:.92})}},{})
 // Trois arcs au râtelier : le même établi que ceux que l'on porte (archerie.js).
 const ratelier=(M,x,z,h)=>M.at(x,0,z,h,()=>{for(const s of [-1,1]){M.box(s*.78,.72,.05,.09,1.48,.09,CHENE,3,{fade:.7});M.box(s*.78,.05,0,.12,.10,.62,CHENE,3)}for(const [y,q] of [[1.36,-.02],[.30,-.12]])M.box(0,y,q,1.70,.085,.10,0x7d5230,3);[['if',-.42],['corne',.06],['if',.50]].forEach(([k,X],i)=>M.at(X,.86,-.17,PI/2+.0,()=>archerie12.dessins[k]?.forme(M,0,true),{rz:.0,s:.92}));for(let i=0;i<6;i++)M.cyl(-.62+i*.25,1.36,-.09,.014,.014,.10,iron,0,5,{rx:PI/2})})
 Object.assign(B,{galette,toile,brins,trait,carquois})
 // La colline vécue : le sentier que les tireurs ont tracé d'un paillon à l'autre, des touffes sur ses bords, des pâquerettes, et quelques flèches que personne n'a retrouvées.
 const colline=M=>{
  const g=dice(508),L=[[-52.4,57.1],[-54.6,57.3],...B.paillons.map(q=>{const h=face(q.x,q.z);return [q.x-1.05*sin(h),q.z-1.05*cos(h)]}).sort((p,q)=>q[0]-p[0])],P=[];for(let i=0;i<L.length-1;i++){const a=L[max(0,i-1)],b=L[i],c=L[i+1],d=L[min(L.length-1,i+2)],n=max(3,Math.round(hypot(c[0]-b[0],c[1]-b[1])/.42));for(let k=0;k<n;k++){const u=k/n;P.push([0,1].map(m=>.5*(2*b[m]+(c[m]-a[m])*u+(2*a[m]-5*b[m]+4*c[m]-d[m])*u*u+(3*b[m]-a[m]-3*c[m]+d[m])*u*u*u)))}}P.push(L.at(-1))
  const f0=M.n,C9=[[-1,0x86a04c,.010],[-.62,0xa99a5e,.022],[0,0xc0a26c,.026],[.62,0xad9c60,.022],[1,0x86a04c,.010]],bord=P.map((_,i)=>.36+.07*sin(i*1.7)+.05*sin(i*3.1+1)),N9=P.map((p,i)=>{const a=P[max(0,i-1)],b=P[min(P.length-1,i+1)],l=hypot(b[0]-a[0],b[1]-a[1])||1;return [-(b[1]-a[1])/l,(b[0]-a[0])/l]})
  P.forEach(([x,z],i)=>{const fin=min(1,i/3,(P.length-1-i)/2);for(const [u,c,h] of C9){const w=u*bord[i]*(.25+.75*fin),X=x+N9[i][0]*w,Z=z+N9[i][1]*w;M.color(c);M.vert(X,sol(X,Z)+h,Z,0,1,0,X,Z,12,0,0,g(.92,1.06))}});for(let i=0;i<P.length-1;i++)for(let j=0;j<4;j++){const a=f0+i*5+j,b=a+5,[ax,az]=[M.P[a*3],M.P[a*3+2]],[bx,bz]=[M.P[b*3],M.P[b*3+2]],[cx,cz]=[M.P[a*3+3],M.P[a*3+5]],haut=(bz-az)*(cx-ax)-(bx-ax)*(cz-az)>0;haut?(M.tri(a,b,a+1),M.tri(a+1,b,b+1)):(M.tri(a,a+1,b),M.tri(a+1,b+1,b))}
  const touffe=(X,Z,k)=>{const Y=sol(X,Z);for(let j=0;j<6;j++){const b=j*1.05+k,l=g(.12,.26);M.sheet([[X-.018*cos(b),Y-.02,Z+.018*sin(b)],[X+.018*cos(b),Y-.02,Z-.018*sin(b)],[X+l*.42*sin(b),Y+l,Z+l*.42*cos(b)]],[0x7fae4a,0x95c25a,0x6d9c40][j%3],0,{sway:.02,upright:true})}}
  P.forEach(([x,z],i)=>{for(const s of [-1,1])if(g()<.42){const w=s*(bord[i]+g(.02,.30));touffe(x+N9[i][0]*w,z+N9[i][1]*w,i)}});for(let i=0;i<46;i++){const q=P[floor(g(P.length))],s=g()<.5?-1:1,X=q[0]+g(-1.2,1.2),Z=q[1]+s*g(.9,5.2);if(X>-53)continue;touffe(X,Z,i);if(i%2){const Y=sol(X,Z);for(let k=0;k<3;k++){const x=X+g(-.35,.35),z=Z+g(-.35,.35),h=g(.08,.15);M.strand([[x,sol(x,z)-.01,z],[x+.01,sol(x,z)+h,z]],()=>.005,0x6d9c40,0,3);M.lathe(x+.01,sol(x,z)+h,z,[[.040,.002],[.030,.012],[0,.010]],k%3?0xfffaf0:0xf6c244,0,7);M.ball(x+.01,sol(x,z)+h+.012,z,.013,.008,.013,0xf0b445,0,6,4)}}}
  for(const [i,dx,dz,c,r] of [[0,-1.9,1.3,ROUGE,.75],[1,-1.6,-1.5,0xf5b52e,.95],[1,-2.9,.7,0x35b58a,.62],[2,-1.8,1.1,0x8a3fa8,.85],[3,-1.5,-1.2,ROUGE,.7],[3,-2.6,.9,CREME,1.0]]){const q=B.paillons[i],X=q.x+dx,Z=q.z+dz;M.at(X,sol(X,Z)+.13,Z,0,()=>trait(M,c),{rz:-r,rx:g(-.12,.12)})}
 }
 // ---- Bâtir ------------------------------------------------------------------------------------------------------------------
 B.batir=()=>{
  if(B.bati)return;B.bati=true
  const M=new Mason(),g=dice(1212)
  for(const [i,q] of B.paillons.entries()){
   const y=sol(q.x,q.z),h=face(q.x,q.z),k=.13;q.y=y+q.h;q.ry=h;q.rx=k;q.g=new T.Object3D();q.g.rotation.order='YXZ';q.g.position.set(q.x,q.y,q.z);q.g.rotation.set(k,h,0);q.g.updateMatrix();q.inv=q.g.matrix.clone().invert();town.add(q.g);q.g.userData.q='tir'
   M.at(q.x,q.y,q.z,h,()=>{galette(M,q.r);toile(M,q.r,undefined,undefined,undefined,undefined,dice(40+i*7));brins(M,q.r,g)},{rx:k});M.at(q.x,q.y,q.z,h,()=>chevalet(M,q.h,q.r,(u,v)=>{const c=cos(h),s=sin(h);return sol(q.x+u*c+v*s,q.z-u*s+v*c)-q.y}))
   {const u=(i%2?-1:1)*(q.r+.62),v=-.20,c=cos(h),s=sin(h),X=q.x+u*c+v*s,Z=q.z-u*s+v*c;M.at(X,sol(X,Z)+.10,Z,h,()=>planchette(M,0,.16,0,q.pas))}
   {const c=cos(h),s=sin(h),X=q.x+.02*s,Z=q.z+.02*c;M.cyl(X+.10*s,q.y+q.r+.40,Z+.10*c,.013,.016,.78,CHENE,3,5);B.drapeaux.push({x:X+.10*s,y:q.y+q.r+.76,z:Z+.10*c,L:.52+.03*i,H:.22,a:OR,b:i%2?BLEU:ROUGE,p:i*1.7})}
   // Une touffe d'herbe et trois cailloux au pied : posé là depuis longtemps.
   for(let k=0;k<5;k++){const a=g(tau),d=g(.5,1.2),X=q.x+d*sin(a),Z=q.z+d*cos(a),Y=sol(X,Z);if(k<3)M.ball(X,Y+.02,Z,g(.05,.11),g(.04,.07),g(.05,.10),0xa99a84,2,6);else for(let j=0;j<5;j++){const b=j*1.3+k,l=g(.16,.30);M.sheet([[X-.02*cos(b),Y-.02,Z+.02*sin(b)],[X+.02*cos(b),Y-.02,Z-.02*sin(b)],[X+l*.4*sin(b),Y+l,Z+l*.4*cos(b)]],j%2?0x7fae4a:0x95c25a,0,{sway:.02,upright:true})}}
  }
  pied(M);claies(M);potence(M);portique(M);{const g=new T.Object3D();g.position.set(B.rail.x+.42,0,57);g.rotation.y=face(B.rail.x,57);g.updateMatrix();B.ecrans={inv:g.matrix.clone().invert()}}
  for(const [x,z,h,L,H,a,b] of B.mats){const y=sol(x,z);M.cyl(x,y+h/2-.1,z,.045,.060,h+.2,CHENE,3,8);M.ball(x,y+h+.05,z,.075,.075,.075,LAITON,0,14);M.lathe(x,y+.02,z,[[.24,-.06],[.20,.06],[.08,.10]],limestone,2,9);B.drapeaux.push({x,y:y+h-.10,z,L,H,a,b,p:x,flamme:true})}
  colline(M);B.maille=M.build(town);const quartier=o=>{o.userData.q='tir';return o};quartier(B.maille)
  // Ce qui bouge : chacun son maillage, dans la matière de la ville.
  const mobile=(f,x,y,z,ry)=>{const N=new Mason(),o=new T.Group();f(N);o.rotation.order='YXZ';o.position.set(x,y,z);o.rotation.set(0,ry,0);town.add(quartier(o));if(N.n)o.userData.m=N.build(o);o.updateMatrix();return o}
  {const q=B.roue,h=face(q.x,q.z);q.g=mobile(()=>{},q.x,sol(q.x,q.z)+q.h,q.z,h);q.tour=new T.Group();q.g.add(q.tour);const N=new Mason();roue(N);N.build(q.tour,{cast:false});q.inv=q.g.matrix.clone().invert()}
  {const q=B.cloche;q.y=sol(q.x,q.z)+3.10;q.g=mobile(()=>{},q.x,q.y,q.z,face(q.x,q.z));q.bat=new T.Group();q.g.add(q.bat);const N=new Mason();N.at(0,-.18,0,0,()=>cloche(N));N.build(q.bat,{cast:false});q.inv=q.g.matrix.clone().invert()}
  B.pantins=[[0xb5552f,0],[0x3f6fa8,1]].map(([c,k])=>{const q={g:mobile(N=>pantin(N,c,k),B.rail.x,B.voie(B.rail.z0),B.rail.z0,face(B.rail.x,57)),z:B.rail.z0-1.2,v:0,sens:1,attend:0,a:0,va:0,k,la:false};q.g.scale.setScalar(B.rail.s);q.m=q.g.userData.m;q.m.visible=false;return q})
  // Les pommes : une seule forme, que chacun reconnaît à sa couleur ; fendues, elles montrent leur chair.
  {const foule=(N,n)=>{const o=new T.InstancedMesh(N.geometry(),new T.MeshLambertMaterial({vertexColors:true}),n);o.count=0;o.frustumCulled=false;o.castShadow=false;town.add(quartier(o));o.setColorAt(0,new T.Color(1,1,1));return o},N=new Mason(),D=new Mason()
   N.lathe(0,0,0,[[0,-.150],[.050,-.165],[.120,-.120],[.168,-.030],[.172,.050],[.128,.128],[.060,.142],[0,.112]],0xffffff,0,16);N.cyl(.012,.185,0,.011,.014,.13,0x8a6a4a,0,5,{rz:-.2});N.sheet([[.02,.20,0],[.080,.265,.03],[.160,.250,.0],[.090,.205,-.03]],0xa8d060,0);B.pomme=foule(N,8)
   D.lathe(0,0,0,[[0,-.150],[.050,-.165],[.120,-.120],[.168,-.030],[.172,.050],[.128,.128],[.060,.142],[0,.112]],0xffffff,0,9,{arc:PI,from:-PI/2});D.sheet([[0,-.155,0],[-.165,-.03,0],[-.170,.05,0],[-.125,.125,0],[0,.115,0],[.125,.125,0],[.170,.05,0],[.165,-.03,0]],0xfff6cf,0);for(const u of [-1,1])D.ball(u*.030,-.005,-.004,.012,.022,.008,0x5a3020,0,5);B.quart=foule(D,44);B.pommes=[];B.moities=[];const N9=new Mason();N9.strand([[0,-.5,0],[.05,-.12,.03],[.02,.5,-.02]],[.055,.050,.040],0xffffff,0,3);B.brins=foule(N9,72);B.fetus=[]}
  tisser()
 }
 // ---- Les fanions : une étoffe par mât, toutes dans un seul maillage refait à chaque image -------------------------------------
 let toileF=null;const NS=9
 function tisser(){
  const n=B.drapeaux.length,g=new T.BufferGeometry(),P=new Float32Array(n*(NS+1)*2*3),K=new Float32Array(n*(NS+1)*2*3),N=new Float32Array(n*(NS+1)*2*3),I=[],c=new T.Color()
  B.drapeaux.forEach((f,k)=>{for(let i=0;i<=NS;i++)for(let j=0;j<2;j++){const v=(k*(NS+1)+i)*2+j;c.setHex(f.flamme?(j?f.b:f.a):floor(i/3)%2?f.b:f.a);K.set([c.r,c.g,c.b],v*3);if(i<NS&&!j)I.push(v,v+1,v+2,v+1,v+3,v+2)}})
  g.setAttribute('position',new T.BufferAttribute(P,3).setUsage(T.DynamicDrawUsage));g.setAttribute('normal',new T.BufferAttribute(N,3).setUsage(T.DynamicDrawUsage));g.setAttribute('color',new T.BufferAttribute(K,3));g.setIndex(I)
  toileF=new T.Mesh(g,new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide}));toileF.frustumCulled=false;toileF.castShadow=false;toileF.userData.q='tir';town.add(toileF);B.etoffe=toileF;B.flotter(0)
 }
 // Le vent se lit là : de face la flamme retombe, par vent fort elle claque à plat.
 B.flotter=d=>{
  if(!toileF)return;const V=B.vent;V.vu=mix(V.vu,V.f,d?min(1,d*1.6):1);V.hv??=V.h;V.hv+=angleDiff(V.h,V.hv)*(d?min(1,d*1.4):1)
  const P=toileF.geometry.attributes.position.array,N=toileF.geometry.attributes.normal.array;let q=0
  for(const f of B.drapeaux){
   const raf=V.vu*(1+.16*sin(t*.9+f.p)+.10*sin(t*2.3+f.p*2)),k=clamp(raf*1.25),chute=mix(1.45,.05,ease(clamp(k*1.15))),h=V.hv+.14*sin(t*.7+f.p)*(1-.5*k),ux=sin(h),uz=cos(h),sx=uz,sz=-ux // la flamme file sous le vent
   let x=f.x,y=f.y,z=f.z;const l=f.L/NS
   for(let i=0;i<=NS;i++){const u=i/NS,onde=(.05+.09*k)*sin(t*(3.2+5.5*k)-u*(4.5+2*k)+f.p)*u*(f.flamme?1.2:.7),a=chute*(1-.25*u)+.16*sin(t*(2.6+4*k)-u*5+f.p)*u*k,H=f.H*(f.flamme?1-.62*u:1-.28*u)/2,X=x+sx*onde,Z=z+sz*onde
    P[q]=X;P[q+1]=y+H;P[q+2]=Z;P[q+3]=X;P[q+4]=y-H;P[q+5]=Z;const nx=sx-ux*onde*2,nz=sz-uz*onde*2,L=hypot(nx,nz)||1;for(const o of [0,3]){N[q+o]=nx/L;N[q+o+1]=.25;N[q+o+2]=nz/L}q+=6
    x+=ux*cos(a)*l;y-=sin(a)*l;z+=uz*cos(a)*l}
  }
  toileF.geometry.attributes.position.needsUpdate=toileF.geometry.attributes.normal.needsUpdate=true
 }

 // ---- Le temps des cibles ----------------------------------------------------------------------------------------------------------------
 // Tout ce qui bouge sait où il sera dans tau secondes : une flèche est jugée au départ, l'image ne fait que la suivre. À trente images par seconde comme à cent vingt, elle touche la même chose.
 const GP=4.5,M4=new T.Matrix4(),VA=V(),VB=V(),VC=V(),KC=new T.Color(),QU=new T.Quaternion(),EU=new T.Euler()
 B.etat={roue:.35,pantins:false,vite:1.6} // ce qui est en marche : la roue flâne, les pantins sortent quand on les appelle
 const angle9=tau9=>B.roue.a+B.roue.w*tau9,zPantin=(q,x)=>clamp(q.z+q.v*x,B.rail.z0-1.2,B.rail.z1+1.2)
 B.pommeA=(q,x)=>[q.x+q.vx*x,q.y+q.vy*x-GP*x*x/2,q.z+q.vz*x]
 // Où viser : le milieu d'une cible dans tau secondes.
 B.milieu=(sorte,i=0,x=0)=>{
  if(sorte==='paillon'){VA.set(0,0,-.125).applyMatrix4(B.paillons[i].g.matrix);return [VA.x,VA.y,VA.z]}
  if(sorte==='roue'){const w=i*PI/2-angle9(x);VA.set(B.roue.R*sin(w),B.roue.R*cos(w),-.10).applyMatrix4(B.roue.g.matrix);return [VA.x,VA.y,VA.z]}
  if(sorte==='pantin'){const q=B.pantins[i],z=zPantin(q,x),h=q.g.rotation.y,s=B.rail.s;return [B.rail.x-sin(h)*.236*s,B.voie(z)+.96*s,z-cos(h)*.236*s]}
  if(sorte==='pomme'){const q=B.pommes[i];return q?B.pommeA(q,x):[B.lanceur.x,sol(B.lanceur.x,B.lanceur.z)+3,B.lanceur.z]}
  VA.set(0,-.55,-.4).applyMatrix4(B.cloche.g.matrix);return [VA.x,VA.y,VA.z]
 }
 // Une flèche va de p à q pendant l'instant tau : ce qu'elle rencontre d'abord. Les mesures se rendent dans le repère de la chose touchée.
 const plan=(inv,p,q,z0)=>{VA.set(p[0],p[1],p[2]).applyMatrix4(inv);VB.set(q[0],q[1],q[2]).applyMatrix4(inv);if(VA.z>z0||VB.z<=z0)return null;const s=(z0-VA.z)/(VB.z-VA.z);return [s,mix(VA.x,VB.x,s),mix(VA.y,VB.y,s)]}
 let troncs=null
 B.touche=(p,q,x,{large=0,moi=0}={})=>{
  let b=null;const garde=(s,o)=>{if(!b||s<b.s){b=o;o.s=s}}
  B.paillons.forEach((k,i)=>{const r=plan(k.inv,p,q,-.125);if(r){const d=hypot(r[1],r[2])/k.r;if(d<1.045)garde(r[0],{sorte:'paillon',i,d,x:r[1],y:r[2],z:-.125,o:k.g})}})
  {const k=B.roue,r=plan(k.inv,p,q,-.10);if(r){const w=angle9(x),c=cos(w),s=sin(w),X=r[1]*c+r[2]*s,Y=-r[1]*s+r[2]*c;for(let j=0;j<4;j++){const a=j*PI/2,d=hypot(X-k.R*sin(a),Y-k.R*cos(a))/k.r;if(d<1.05+large)garde(r[0],{sorte:'roue',i:j,d:min(1,d),x:X,y:Y,z:-.10,o:k.tour})}const D=hypot(X,Y);if(!b&&(abs(D-k.R)<.065||D<.17))garde(r[0],{sorte:'bois',d:9,x:X,y:Y,z:-.05,o:k.tour})}}
  for(const k of B.pantins){if(!k.la)continue;const z=zPantin(k,x),h=k.g.rotation.y,c=cos(h),s=sin(h),e=B.rail.s,y=B.voie(z),L=w=>{const X=w[0]-B.rail.x,Z=w[2]-z;return [(X*c-Z*s)/e,(w[1]-y)/e,(X*s+Z*c)/e]},P=L(p),Q9=L(q);if(P[2]>-.236||Q9[2]<=-.236)continue
   const u=(-.236-P[2])/(Q9[2]-P[2]),X=mix(P[0],Q9[0],u),Y=mix(P[1],Q9[1],u),d=hypot(X,Y-.96)/.215,ou=d<1.03+large?'ventre':hypot(X,Y-1.46)<.245?'tete':(X/.29)**2+((Y-.90)/.41)**2<1?'corps':abs(X)<.62&&abs(Y-1.13)<.09?'bras':abs(X)<.40&&Y<.20&&Y>-.04?'bois':null
   if(ou)garde(u,{sorte:ou==='bois'?'bois':'pantin',ou,d:min(1,d),k,x:X,y:Y,z:-.236+(ou==='tete'?.05:0),o:k.g})}
  for(const k of B.pommes){if(!k.vif)continue;const c=B.pommeA(k,x),D=[q[0]-p[0],q[1]-p[1],q[2]-p[2]],L=D[0]**2+D[1]**2+D[2]**2,u=clamp(((c[0]-p[0])*D[0]+(c[1]-p[1])*D[1]+(c[2]-p[2])*D[2])/L),d=hypot(p[0]+D[0]*u-c[0],p[1]+D[1]*u-c[1],p[2]+D[2]*u-c[2]);if(d<.172+(k.qui===moi?large*.20:0))garde(u,{sorte:'pomme',k,d:d/.18})}
  {const k=B.cloche,r=plan(k.inv,p,q,-.30);if(r){const d=hypot(r[1],r[2]+.46)/k.r;if(d<1+large*.4&&r[2]<.02&&r[2]>-1.02)garde(r[0],{sorte:'cloche',d,x:r[1],y:r[2],z:-.30})}}
  {const r=plan(B.ecrans.inv,p,q,0);if(r)for(const Z of [B.rail.z0,B.rail.z1]){const X=Z-57;if(abs(r[1]-X)<1.2&&r[2]<B.voie(Z)+2.4)garde(r[0],{sorte:'bois',d:9})}}
  troncs??=lande.plants.filter(k=>k.haut>3&&k.x<-53&&k.x>-101&&k.z>44&&k.z<73).map(k=>[k.x,k.z,k.y,k.haut])
  for(const [X,Z,y,h] of troncs){if(min(p[0],q[0])>X+.3||max(p[0],q[0])<X-.3)continue;const u=clamp((p[0]-X)/(p[0]-q[0]||1)),z=mix(p[2],q[2],u),Y=mix(p[1],q[1],u);if(abs(z-Z)<.17&&Y<y+h*.42)garde(u,{sorte:'bois',d:9})}
  {const h=sol(q[0],q[2]);if(q[1]<h){const h0=p[1]-sol(p[0],p[2]);garde(clamp(h0/(h0-q[1]+h||1)),{sorte:'sol',d:9})}}
  return b
 }
 // Ce que vaut un tir. En finale, la distance compte : le plus proche paillon plafonne à six, le plus lointain monte à douze.
 B.plafond=[6,8,10,12]
 B.valeur=(h,finale=false,moi=0)=>{
  if(h.sorte==='paillon'){const n=(B.anneaux.find(([r])=>h.d<=r)||[0,2])[1];return finale?max(1,Math.round(n*B.plafond[h.i]/10)):n}
  if(h.sorte==='roue')return h.d<=.34?10:h.d<=.68?8:6
  if(h.sorte==='pantin')return h.ou==='ventre'?h.d<=.34?10:h.d<=.67?8:6:h.ou==='tete'?8:h.ou==='corps'?4:3
  if(h.sorte==='pomme')return h.k.qui===moi?10:2
  return h.sorte==='cloche'?15:0
 }
 // Hop ! Une pomme par archer, chacune sa couleur, et elles s'ouvrent en éventail.
 B.lancer=(L,haut=1)=>{const {x,z}=B.lanceur,y=sol(x,z)+.9;B.pommes=L.map(([qui,c],i)=>{const u=L.length>1?i/(L.length-1)-.5:0;return {qui,c,vif:true,x:x-.1,y,z:z-.2+u*.5,vx:-.35+u*.5,vy:(6.7+.55*((i*7)%3-1)*.6)*haut,vz:-1.05+u*2.2,r:i*1.9,w:2.2+i*.4,y0:y}})}
 B.fendre=(k,d)=>{if(!k.vif)return;k.vif=false;for(const s of [-1,1])B.moities.push({x:k.x,y:k.y,z:k.z,vx:d[0]*1.6+s*.4,vy:1.5+Math.random(),vz:d[2]*1.6+s*(1.1+Math.random()*.6),r:Math.random()*6,w:s*(6+Math.random()*4),c:k.c,t:0,e:1});for(let i=0;i<5;i++)B.moities.push({x:k.x,y:k.y,z:k.z,vx:d[0]*3*Math.random()+Math.random()*2-1,vy:1+Math.random()*2.4,vz:Math.random()*3-1.5,r:i,w:9,c:0xfff2c2,t:0,e:.22+.12*Math.random()});while(B.moities.length>44)B.moities.shift()}
 // Quelques brins sautent quand la pointe entre : de la paille, de l'herbe ou du bois.
 // Ce que la pointe arrache en entrant : des brins de paille, d'herbe ou de bois, longs et légers, qui tournoient et retombent.
 B.miettes=(p,d,c,n)=>{if(c===undefined)return;const paille=c===0xf0dc9a;for(let i=0;i<n*2;i++){const l=Math.random();B.fetus.push({x:p[0]-d[0]*.05,y:p[1],z:p[2],vx:-d[0]*(.8+2.6*l)+Math.random()*1.2-.6,vy:.3+2.0*Math.random(),vz:-d[2]*2+Math.random()*2.6-1.3,r:Math.random()*6,w:(4+Math.random()*9)*(i%2?1:-1),c:paille?[0xecca78,0xf4dfa0,0xc79a48][i%3]:c,t:3.2+Math.random()*1.2,e:.07+.10*Math.random()})}while(B.fetus.length>72)B.fetus.shift()}
 B.sonner=f=>{B.cloche.va+=2.6*f}
 B.pousser=(k,f=1)=>{k.va+=2.4*f}
 // Une image de plus : la roue tourne, les pantins vont d'un écran à l'autre, la cloche se balance, les pommes retombent.
 B.anime=d=>{
  if(!B.bati)return;const R9=B.roue,C=B.cloche,S=B.etat;R9.w+=(S.roue-R9.w)*min(1,d*1.8);R9.a=(R9.a+R9.w*d)%tau;R9.tour.rotation.z=R9.a
  C.va+=(-16*C.a-.55*C.va)*d;C.a+=C.va*d;C.bat.rotation.x=C.a
  for(const k of B.pantins){
   const actif=S.pantins&&(k.k===0||S.pantins==='deux');if(!k.la&&actif){k.la=true;k.z=B.rail.z0-1.2;k.sens=1;k.attend=k.k*2.4}if(k.la&&!actif&&(k.z<=B.rail.z0-1.15||k.z>=B.rail.z1+1.15))k.la=false
   k.m.visible=k.la;if(!k.la)continue;if(k.attend>0){k.attend-=d;k.v=0}else k.v=k.sens*S.vite;k.z+=k.v*d;if(k.z>B.rail.z1+1.2&&k.sens>0||k.z<B.rail.z0-1.2&&k.sens<0){k.z=clamp(k.z,B.rail.z0-1.2,B.rail.z1+1.2);k.sens*=-1;k.attend=.7;k.v=0}
   k.va+=(-60*k.a-5.5*k.va)*d;k.a+=k.va*d;k.g.position.set(B.rail.x,B.voie(k.z),k.z);k.g.rotation.set(k.a,k.g.rotation.y,.035*sin(k.z*4.2)*(k.v?1:0));k.g.updateMatrix()
  }
  let n=0;for(const k of B.pommes){if(!k.vif)continue;k.x+=k.vx*d;k.y+=k.vy*d-GP*d*d/2;k.z+=k.vz*d;k.vy-=GP*d;k.r+=k.w*d;if(k.y<sol(k.x,k.z)+.12){k.vif=false;continue}M4.compose(VA.set(k.x,k.y,k.z),QU.setFromEuler(EU.set(k.r*.7,k.r,.3)),VC.set(1,1,1));B.pomme.setMatrixAt(n,M4);B.pomme.setColorAt(n++,KC.setHex(k.c))}
  B.pomme.count=n;if(n){B.pomme.instanceMatrix.needsUpdate=true;B.pomme.instanceColor.needsUpdate=true}
  n=0;for(let i=B.moities.length-1;i>=0;i--){const k=B.moities[i],h=sol(k.x,k.z)+.05;k.t+=d;if(k.y>h||k.vy>0){k.x+=k.vx*d;k.y=max(h,k.y+k.vy*d);k.z+=k.vz*d;k.vy-=9*d;k.r+=k.w*d}if(k.t>5){B.moities.splice(i,1);continue}const e=k.e*clamp((5-k.t)*2);M4.compose(VA.set(k.x,k.y,k.z),QU.setFromEuler(EU.set(k.r,k.r*.6,0)),VC.set(e,e,e));B.quart.setMatrixAt(n,M4);B.quart.setColorAt(n++,KC.setHex(k.c))}
  {let m=0;for(let i=B.fetus.length-1;i>=0;i--){const k=B.fetus[i],h=sol(k.x,k.z)+.02;k.t+=d;if(k.y>h||k.vy>0){const f=Math.exp(-d*1.6);k.vx*=f;k.vz*=f;k.x+=k.vx*d;k.y=max(h,k.y+k.vy*d);k.z+=k.vz*d;k.vy=max(-2.6,k.vy-7*d);k.r+=k.w*d;if(k.y<=h)k.pose=1}if(k.t>5.2){B.fetus.splice(i,1);continue}const e=k.e*clamp((5.2-k.t)*2);M4.compose(VA.set(k.x,k.y,k.z),QU.setFromEuler(k.pose?EU.set(PI/2,k.r,0):EU.set(k.r,k.r*.6,k.r*.3)),VC.set(e,e,e));B.brins.setMatrixAt(m,M4);B.brins.setColorAt(m++,KC.setHex(k.c))}B.brins.count=m;B.brins.instanceMatrix.needsUpdate=true;if(B.brins.instanceColor)B.brins.instanceColor.needsUpdate=true}
  B.quart.count=n;if(n){B.quart.instanceMatrix.needsUpdate=true;B.quart.instanceColor.needsUpdate=true}
  B.flotter(d)
 }
}
quarter='tir'
works.push(()=>butte12.batir())
//@@ tiralarc.js
'use strict'
// Le concours d'arc. On tient pour bander, on glisse pour viser, on lâche. Les cibles et la colline : butte.js ; les arcs et les flèches : archerie.js.
// Le geste. Le doigt se pose où il veut ; il pousse la mire, il ne la remplace pas. Un geste lent vise fin, un geste vif va loin, et la mire ralentit sur une cible.
// Un doigt qui se lève tremble toujours un peu : on tire là où l'on visait juste avant. La flèche part exactement où la mire se trouve ; le vent et la hauteur font le reste.
// Chaque tir est jugé au départ (butte.js, touche) : l'image suit la flèche, elle ne décide de rien.
const tir12={V:38,G:5.5,air:1.15,vue:49}
{
 const TI=tir12,B=butte12,A=archerie12,F=foire12,{res,glisse}=F,deg=PI/180,P0=B.pas,W0=PI/2,Va=V(),Vb=V(),Vc=V()
 const cap=h=>[-sin(h),-cos(h)],droite=h=>[cos(h),-sin(h)],gauss=()=>sqrt(-2*Math.log(1-Math.random()*.9999))*cos(tau*Math.random())
 // ---- Le jeu, ses difficultés, ses adversaires ------------------------------------------------------------------------------------------------------
 // aide 2 : l'arc se lève tout seul à la bonne hauteur ; 1 : des encoches sur la mire ; 0 : rien que l'œil. large : la tolérance sur ce qui bouge, pour toi seulement. adresse : le tremblement des trois autres ; le meilleur d'entre eux fait d'ordinaire 72, 90 puis 106 (outils : essais-foire/piste/archers.cjs).
 TI.niveaux=[
  {nom:'Petite brise',dit:'L’arc trouve la hauteur tout seul. Le vent est doux.',vent:[.10,.50],aide:2,souffle:.0020,large:.34,adresse:2.5,vite:1.5,haut:1},
  {nom:'Bon vent',dit:'À toi de lever l’arc : des encoches t’aident.',vent:[.35,.95],aide:1,souffle:.0030,large:.18,adresse:1.75,vite:2.1,haut:1.02},
  {nom:'Grand vent',dit:'Plus d’encoches. Tout se lit au fanion.',vent:[.70,1.65],aide:0,souffle:.0040,large:.06,adresse:1.22,vite:2.8,haut:1.06}]
 TI.manches=[
  {nom:'Les quatre distances',dit:'Une flèche à chaque paillon, du plus proche au plus loin',tirs:[['paillon',0],['paillon',1],['paillon',2],['paillon',3]]},
  {nom:'Ce qui bouge',dit:'La roue, les pantins, les pommes',tirs:[['roue'],['roue'],['pantin'],['pomme'],['pomme']]},
  {nom:'La finale',dit:'Trois flèches où tu veux. La cloche vaut quinze',tirs:[['libre'],['libre'],['libre']]}]
 F.jeux.arc={nom:'Le concours d’arc',lieu:'Les Lices',niveaux:TI.niveaux,ecrit:n=>n+(n>1?' points':' point'),gens:[[['Dame Églantine',88],['Josselin',79],['Mère Griotte',74],['Aubin',61],['Garin',47]],[['Dame Églantine',99],['Mère Griotte',88],['Josselin',85],['Isaure',70],['Garin',52]],[['Dame Églantine',110],['Josselin',97],['Mère Griotte',96],['Isaure',78],['Aubin',66]]]}
 // Trois archers de la ville. err : l'écart d'une main sûre, en millièmes de tour d'horizon ; tot : quand chacun lâche, après l'annonce.
 const RIV=[
  {id:'josselin12',nom:'Josselin',long:'Josselin Vif-Argent',k:'safran',arc:'corne',at:[-51.32,55.44],err:.0074,pomme:1,tot:[.75,1.25],finale:['cloche'],
   bon:['Et de une ! Ou de cent.','Je n’ai même pas visé.','Tu as vu ? Moi non plus, trop rapide.'],rate:['Le vent ! Le vent m’en veut.','Je saluais un ami.','Celle-là ne comptait pas.']},
  {id:'eglantine12',nom:'Églantine',long:'Dame Églantine',k:'menthe',arc:'if',at:[-51.30,54.66],err:.0047,pomme:1.1,tot:[1.9,3.1],finale:['paillon',3],
   bon:['Une seule suffit.','Le bois pousse droit, la flèche aussi.','Bien.'],rate:['Une feuille a bougé.','Je l’avais vue partir.']},
  {id:'griotte12',nom:'Griotte',long:'Mère Griotte',k:'prune',arc:'lierre',at:[-51.24,58.74],err:.0066,pomme:.40,tot:[5.5,7],finale:['paillon',2],
   bon:['Hé hé. Pas mal, pour une vieille chouette.','Mes lunettes ont fait tout le travail.','Celle-là, je l’ai tricotée.'],rate:['Il y a deux cibles, ou c’est moi ?','Attends, je nettoie mes verres.']}]
 TI.rivaux=RIV
 // ---- L'envol : la vitesse qu'il faut pour passer par un point, puis ce que la flèche rencontre --------------------------------------------------------------
 const vent=()=>{const v=B.vent;return [TI.air*v.f*sin(v.h),-TI.G,TI.air*v.f*cos(v.h)]}
 TI.lance=(O,X,ac,v)=>{let T9=.5,u=null;for(let i=0;i<9;i++){const q=X(T9);u=[0,1,2].map(j=>(q[j]-O[j])/T9-.5*ac[j]*T9);T9=clamp(T9*hypot(...u)/v,.05,3)}return {u,T:T9}}
 TI.vole=(O,u,ac,o={})=>{ // {T,h,pomme} : quand et sur quoi elle s'arrête, et la pomme traversée en chemin
  const pas=.010,at=x=>[O[0]+u[0]*x+ac[0]*x*x/2,O[1]+u[1]*x+ac[1]*x*x/2,O[2]+u[2]*x+ac[2]*x*x/2];let p=at(0),pomme=null
  for(let x=0;x<3;x+=pas){const q=at(x+pas),h=B.touche(p,q,x+pas/2,o);if(h){const T9=x+pas*h.s;if(h.sorte==='pomme'){if(!pomme)pomme={...h,T:T9}}else return {T:T9,h,pomme,at}}p=q}
  return {T:3,h:{sorte:'loin',d:9},pomme,at}
 }
 const vitesse=(u,ac,x)=>[u[0]+ac[0]*x,u[1]+ac[1]*x,u[2]+ac[2]*x],norme=v=>{const L=hypot(...v)||1;return v.map(x=>x/L)}
 TI.vols=[]
 // Une flèche quitte la corde. fin(vol) est appelée quand elle s'arrête.
 const part=(f,O,u,ac,o,fin)=>{const r=TI.vole(O,u,ac,o),v={f,O,u,ac,...r,t:0,fin,moi:o?.moi||0};f.etat='vol';f.o=null;v.fendue=r.h.o&&fendra(f,r)||null;TI.vols.push(v);return v}
 TI.essaie=(f,O,u,ac,o={})=>part(f,O,u,ac,o,null)
 // Fendra-t-elle une flèche déjà plantée ? Il faut arriver sur son talon.
 const fendra=(f,r)=>{if(!['paillon','roue'].includes(r.h.sorte))return null;let m=.062,g=null;for(const q of A.fleches)if(q!==f&&q.o===r.h.o&&q.etat==='plantee'&&!q.fendue&&!q.dedans){const d=hypot(q.x-r.h.x,q.y-r.h.y);if(d<m){m=d;g=q}}return g}
 const plante=v=>{ // la pointe s'enfonce, le fût vibre
  const {f,h}=v,d=norme(vitesse(v.u,v.ac,v.T)),p=v.at(v.T);f.t=0;f.etat='plantee';d[1]-=.13+.05*Math.random();d[2]+=(Math.random()-.5)*.16;{const L=hypot(...d);for(let i=0;i<3;i++)d[i]/=L} // plantée, elle pique du nez : on voit son fût
  if(h.sorte==='loin'){A.ote(f);return}
  if(h.sorte==='cloche'){f.etat='chute';f.vx=-d[0]*3.2;f.vy=1.2;f.vz=(Math.random()-.5)*2;f.x=p[0]-d[0]*.1;f.y=p[1];f.z=p[2];[f.dx,f.dy,f.dz]=d;f.tourne=5+Math.random()*4;return}
  f.amp=h.sorte==='sol'?.030:h.sorte==='bois'?.055:.075;const e=h.sorte==='sol'?.13:h.sorte==='bois'?.05:.15
  B.miettes(p,d,{paillon:0xf0dc9a,roue:0xf0dc9a,pantin:0xf0dc9a,sol:typeof saisons12==='object'&&saisons12.air.sol>.4?0xf4f8ff:0x7fae4a,bois:0x9a6a3c}[h.sorte],h.sorte==='sol'?5:9)
  if(h.o){Vb.set(...d);h.o.updateWorldMatrix(true,false);Vb.transformDirection(town.matrixWorld);Vb.transformDirection(Va4.copy(h.o.matrixWorld).invert());f.o=h.o;f.dx=Vb.x;f.dy=Vb.y;f.dz=Vb.z;f.x=h.x+Vb.x*e;f.y=h.y+Vb.y*e;f.z=h.z+Vb.z*e
   const g=v.fendue;if(g&&!g.fendue){g.fendue=true;f.dedans=true;f.dx=g.dx;f.dy=g.dy;f.dz=g.dz;const l=A.LONG*g.e*.42;f.x=g.x-g.dx*l;f.y=g.y-g.dy*l;f.z=g.z-g.dz*l;f.amp=.02}}
  else{f.x=p[0]+d[0]*e;f.y=p[1]+d[1]*e;f.z=p[2]+d[2]*e;[f.dx,f.dy,f.dz]=d}
 }
 const Va4=new T.Matrix4()
 const bruits={
  corde(e){tone(205+60*e,84,.16,'triangle',.20);foley(1500,320,.07,.26);foley(2800,900,.26,.05*e)},paillon(){foley(230,70,.13,.42);tone(120,62,.12,'sine',.20)},roue(){bruits.paillon();foley(420,160,.09,.2)},pantin(){foley(180,60,.16,.40);tone(150,70,.14,'sine',.15)},
  sol(){foley(160,60,.10,.20)},bois(){foley(620,150,.09,.34);tone(240,170,.10,'triangle',.12)},pomme(){foley(1100,220,.10,.36);foley(500,120,.16,.2)},fend(){foley(2600,300,.16,.5);tone(880,300,.14,'square',.05);foley(900,200,.22,.3)},
  cloche(){for(const [f,l,g] of [[392,3.2,.20],[784,2.4,.11],[1178,1.7,.07],[1650,1.1,.045]])tone(f,f*.997,l,'sine',g);foley(2400,700,.05,.3)},loin(){}}
 TI.bruits=bruits
 // Les flèches avancent, touchent, retombent. Une seule boucle, au concours comme le reste du temps.
 TI.avance=d=>{
  for(let i=TI.vols.length-1;i>=0;i--){
   const v=TI.vols[i],f=v.f;v.t+=d;if(v.pomme&&!v.pomme.fait&&v.t>=v.pomme.T){v.pomme.fait=true;B.fendre(v.pomme.k,norme(v.u));bruits.pomme();v.perce?.()}
   if(v.t>=v.T){TI.vols.splice(i,1);plante(v);bruits[v.fendue?'fend':v.h.sorte]?.();if(v.h.sorte==='pantin')B.pousser(v.h.k,v.h.ou==='tete'?1.3:1);if(v.h.sorte==='cloche')B.sonner(1);v.fin?.(v);continue}
   const p=v.at(v.t),q=norme(vitesse(v.u,v.ac,v.t));f.x=p[0];f.y=p[1];f.z=p[2];[f.dx,f.dy,f.dz]=q;if(f.e<.92)f.e=min(.92,f.e+d*1.2)
  }
  for(const f of A.fleches)if(f.etat==='chute'){f.vy-=9*d;f.x+=f.vx*d;f.y+=f.vy*d;f.z+=f.vz*d;const a=f.tourne*d,c=cos(a),s=sin(a);[f.dx,f.dy]=[f.dx*c-f.dy*s,f.dx*s+f.dy*c];const h=lande.sol(f.x,f.z);if(f.y<h+.03){f.y=h+.03;f.etat='plantee';f.t=9;const L=hypot(f.dx,f.dz)||1;f.dx/=L;f.dz/=L;f.dy=-.02}}
  B.anime(d);A.trace(d)
 }
 // ---- L'arc de la joueuse : où il se tient, où sont les deux mains ----------------------------------------------------------------------------------------------
 // leve : de l'arc au repos à l'arc en joue ; e : la corde. On pousse d'une main en tirant de l'autre : l'arc avance, le buste s'ouvre, l'épaule recule.
 const main={G:V(),D:V()}
 const tenir=(p,d)=>{
  const k=ease(p.leve.x),e=p.e.x,h=p.hv,F9=cap(h),R9=droite(h),dir=p.dir,ouvre=ease(e)**1.25,lat=mix(.05,.40,ouvre),loin=mix(.58,.985,ease(min(1,e*1.25)))-.22*max(0,dir[1])
  const J=[P0.x+R9[0]*lat+dir[0]*loin,1.205+dir[1]*loin,P0.z+R9[1]*lat+dir[2]*loin],r0=cap(h+.38),O0=[P0.x+F9[0]*.47+R9[0]*.10,.90+.010*sin(t*1.7),P0.z+F9[1]*.47+R9[1]*.10],d0=norme([r0[0]*.80,-.55,r0[1]*.80]),D9=norme([0,1,2].map(i=>mix(d0[i],dir[i],k))),O=[0,1,2].map(i=>mix(O0[i],J[i],k))
  p.O=O;p.D=D9;p.psi=mix(.30,mix(.42,1.42,ouvre),k);p.arc.vise(...O,...D9,mix(.52,.10,k));p.arc.tire(e,d)
  p.arc.point(main.G,A.main,.005);const n=p.arc.point(main.D,-.004,p.arc.coche.z+.02),q=p.prend // la main droite va chercher la flèche suivante au carquois
  if(q<1){const c=[P0.x-R9[0]*-.34-F9[0]*.12,.86,P0.z-R9[1]*-.34-F9[1]*.12],u=q<.5?ease(q*2):1-ease(q*2-1);if(p.suit>0){const s=ease(clamp(p.suit*3));n.x-=D9[0]*.16*s;n.y-=D9[1]*.16*s-.03*s;n.z-=D9[2]*.16*s}n.lerp(Va.set(...c),u*(p.suit>0?0:1))}
  const f=p.fleche;if(f){const c=p.arc.point(Va,0,p.arc.coche.z),L=A.LONG;if(q>=.62){f.x=c.x+D9[0]*L;f.y=c.y+D9[1]*L;f.z=c.z+D9[2]*L;[f.dx,f.dy,f.dz]=D9}else f.y=-60}
 }
 TI.pose=(G,D)=>{if(pastime?.kind!=='arc'||!pastime.O)return;a.body.updateWorldMatrix(true,false);const k=pastime.arrive;for(const [o,m] of [[G,main.G],[D,main.D]]){Vb.copy(m).applyMatrix4(town.matrixWorld);a.body.worldToLocal(Vb);o.lerp(Vb,k)}}
 const C12={px:0,py:0,pz:0,rx:0,ry:0,rz:0,tx:0,ty:0,tz:0}
 {const avant=fight.corps;fight.corps=(q,d)=>{const o=avant?.(q,d),p=pastime;if(q!==a||p?.kind!=='arc'||q.light||!p.O)return o;const r=o||C12;if(!o)for(const k in r)r[k]=0;const k=ease(p.leve.x)*p.arrive,s=sin(t*1.7);r.rz-=.62*Math.asin(clamp(p.dir[1],-.3,.5))*k;r.ty+=clamp(p.psi,0,1.22)*p.arrive;r.tx+=.62*Math.asin(clamp(p.dir[1],-.3,.5))*k+.015*s;r.tz+=.10*k*p.e.x;r.px+=.03*k*p.e.x;r.pz+=.02*s*(1-k);r.py-=.02*k*p.e.x;return r}}
 // ---- Viser -------------------------------------------------------------------------------------------------------------------------------------------------------
 // Le regard part de l'œil : on cherche ce qui se trouve sous la mire, puis l'arc se règle pour y envoyer la flèche.
 const regard=(h,p9)=>[-sin(h)*cos(p9),sin(p9),-cos(h)*cos(p9)]
 const sous=(p,E,d)=>{ // le point sous la mire ; ce qui bouge compte comme un mur à sa distance, que l'on vise devant ou dessus
  const vers=x=>{const s=(x-E[0])/d[0];return [E[0]+d[0]*s,E[1]+d[1]*s,E[2]+d[2]*s]},mur=p.sorte==='pantin'?B.rail.x:p.sorte==='pomme'?B.lanceur.x-.6:p.sorte==='roue'?B.roue.x:null;if(d[0]>-.2)return [E[0]+d[0]*46,E[1]+d[1]*46,E[2]+d[2]*46];if(mur!==null)return vers(mur)
  let borne=-1e3;const w=vers(B.roue.x),v9=vers(B.rail.x);if(B.etat.pantins&&v9[2]>B.rail.z0-.3&&v9[2]<B.rail.z1+.3&&v9[1]>B.voie(v9[2])&&v9[1]<B.voie(v9[2])+2.3)borne=B.rail.x;if(hypot(w[1]-B.roue.g.position.y,w[2]-B.roue.z)<B.roue.R+B.roue.r+.12)borne=B.roue.x
  let q=E;for(let s=1.6;s<62;s+=.6){const n=[E[0]+d[0]*s,E[1]+d[1]*s,E[2]+d[2]*s],r=B.touche(q,n,0,p.mode==='essai'?{moi:0,large:1}:{moi:-1});if(r&&(r.sorte!=='pomme'||p.mode==='essai')&&r.sorte!=='bois'){return [0,1,2].map(i=>mix(q[i],n[i],r.s))}if(n[0]<borne)return vers(borne);q=n}
  return [E[0]+d[0]*46,E[1]+d[1]*46,E[2]+d[2]*46]
 }
 const force=e=>TI.V*(.55+.45*clamp(e))
 const regler=p=>{const N=TI.niveaux[p.niv],v=force(max(.35,p.e.x));if(N.aide===2){const {u}=TI.lance(p.tete||p.O,()=>p.X,[0,-TI.G,0],v);return norme(u)}const O=p.tete||p.O;return norme([0,1,2].map(i=>p.X[i]-O[i]))}
 // La main tremble : beaucoup quand on arrive au bout, presque plus une seconde après, puis de nouveau quand le bras fatigue.
 const tremble=p=>{const N=TI.niveaux[p.niv],s=N.souffle*(1+2.6*Math.exp(-p.tenu*2.4)+2.4*ease((p.tenu-4.2)/4)),x=p.phase;return [s*(sin(x*1.31)+.45*sin(x*2.77+1.3)),s*(.8*sin(x*1.73+.6)+.4*sin(x*3.19))]}
 // ---- Le doigt et les touches ----------------------------------------------------------------------------------------------------------------------------------------
 const bornes=p=>{p.h=clamp(p.h,W0-.43,W0+.43);p.p=clamp(p.p,-.12,.46)}
 const pousse=(p,dx,dy,v)=>{ // dx, dy : en pixels ; v : la vivacité du geste, en pixels par seconde
  const k=2*Math.tan(TI.fov*deg/2)/innerHeight*mix(.72,1.45,ease((v-40)/900))*p.frein;p.bh-=dx*k;p.bp-=dy*k;p.bh=clamp(p.bh,W0-.43,W0+.43);p.bp=clamp(p.bp,-.12,.46)}
 const bande=(p,qui)=>{if(p.etat!=='pret'||p.main)return false;p.main=qui;p.veut=1;p.tenu=0;p.phase=Math.random()*9;p.trace.length=0;foley(420,240,.16,.07);return true}
 const doigt=(p,quoi,e)=>{
  if(quoi==='down'){
   if(p.passe()){p.attend={id:e.pointerId,x:e.clientX,y:e.clientY};return true}
   if(p.main&&p.main!=='clef'){p.second={id:e.pointerId,t:F.ms()};return true}
   if(!bande(p,e.pointerId))p.attend={id:e.pointerId,x:e.clientX,y:e.clientY};p.der=[e.clientX,e.clientY,F.ms()];return true}
  if(quoi==='move'){if(p.attend?.id===e.pointerId){p.attend.x=e.clientX;p.attend.y=e.clientY;return true}if(p.main!==e.pointerId)return false;const m=F.ms(),[x,y,q]=p.der,dx=e.clientX-x,dy=e.clientY-y,v=hypot(dx,dy)/max(.004,(m-q)/1000);p.viv=mix(p.viv||0,v,.4);pousse(p,dx,dy,p.viv);p.der=[e.clientX,e.clientY,m];return true}
  if(p.attend?.id===e.pointerId)p.attend=null
  if(p.second?.id===e.pointerId){if(F.ms()-p.second.t<260)repose(p,true);p.second=null;return true} // un petit coup du second doigt : on repose l'arc sans tirer
  if(p.main===e.pointerId){quoi==='cancel'?repose(p):lache(p,.075);return true}return false
 }
 const repose=(p,dit)=>{p.main=null;p.veut=0;p.tenu=0;if(dit)foley(300,200,.12,.06)}
 // ---- Lâcher ---------------------------------------------------------------------------------------------------------------------------------------------------------------
 const lache=(p,recul=0)=>{
  if(p.etat!=='pret'||!p.main)return;p.main=null;const e=p.e.x;if(e<.28){repose(p);return} // trop tôt : l'arc se repose, rien n'est perdu
  if(recul){const L=p.trace;let i=L.length-1;while(i>0&&t-L[i][2]<recul)i--;if(L[i]&&p.viv>60){p.hv=L[i][0];p.pv=L[i][1];p.X=sous(p,p.E,regard(p.hv,p.pv));p.dir=regler(p)}}
  const N=TI.niveaux[p.niv],O=p.tete,u=p.dir.map(x=>x*force(e)),f=p.fleche;p.arc.lache();p.e.x=p.e.v=0;p.veut=0;p.fleche=null;p.suit=.42;p.prend=0;bruits.corde(e);F.tait();if(typeof manette==='object')manette.secouer?.(.25,.5,90)
  const v=part(f,O,u,vent(),{moi:0,large:N.large},q=>arrive(p,q));v.perce=()=>{p.touche=v.pomme};p.vol=v;p.etat='vol';p.T=0;p.fin=v.at(v.pomme&&!(v.h.o||v.h.sorte==='cloche')?v.pomme.T:v.T);p.perdue=null;if(!v.h.o&&!v.pomme&&v.h.sorte!=='cloche'){let cache=v.h.sorte==='loin';for(let i=2;i<19&&!cache;i++){const u=i/20,x=mix(P0.x,p.fin[0],u),z=mix(P0.z,p.fin[2],u);cache=mix(1.6,p.fin[1],u)<lande.sol(x,z)+.05}const q=manquee(p,v.T),e=cache?0:hypot(p.fin[1]-q[1],p.fin[2]-q[2])/2;if(cache)p.fin=[...q];p.perdue={C:p.fin.map((x,i)=>(x+q[i])/2),e:min(7,e)+1.25}}
  const pts=v.pomme?B.valeur(v.pomme,false,0):B.valeur(v.h,p.manche===2),beau=v.fendue||v.h.sorte==='cloche'||p.dernier&&pts>=8||pts>=10&&hypot(p.fin[0]-O[0],p.fin[2]-O[2])>27;p.suivie=beau&&v.T>.4&&p.mode!=='essai'||!!v.fendue;p.libre=p.mode==='essai';if(p.suivie)suspend(1.7,clamp(v.T/1.75,.2,.55))
 }
 // Ce que l'on visait, à peu près : la cible du tour, ou la plus proche de la mire.
 const manquee=(p,T9)=>{if(p.sorte==='roue')return [B.roue.x,B.roue.g.position.y,B.roue.z];if(p.sorte==='pantin')return B.milieu('pantin',0,T9);if(p.sorte==='pomme')return [B.lanceur.x,lande.sol(B.lanceur.x,B.lanceur.z)+1.7,B.lanceur.z];if(p.sorte==='paillon')return B.milieu('paillon',p.i);let m=9,k=0;for(const [i,q] of B.paillons.entries()){const f=abs(angleDiff(atan2(p.E[0]-q.x,p.E[2]-q.z),p.hv));if(f<m){m=f;k=i}}return B.milieu('paillon',k)}
 // La flèche de la joueuse est arrivée.
 const ecran=(q)=>{Va.set(...q).applyMatrix4(town.matrixWorld).project(camera);return [(Va.x*.5+.5)*innerWidth,(.5-Va.y*.5)*innerHeight]}
 const mots={10:['En plein cœur !','Dans l’or !'],15:['La cloche !'],0:['À côté','Pas loin','Dans l’herbe']}
 const arrive=(p,v)=>{
  if(pastime!==p)return;const h=v.pomme||v.h,finale=p.manche===2;let n=B.valeur(h,finale,0),texte='+'+n;const plus=v.fendue?5:0;n+=plus;p.pts[0]+=n;p.serie.push(n);p.bilan.push({sorte:h.sorte,n,fendue:!!v.fendue});p.etat='voir';p.T=0;p.hud?.maj(p.pts)
  if(v.fendue){p.faits.add('fendue');texte='+'+n;F.titre('Flèche fendue !','Cinq points de mieux',2.4);suspend(.5,.3);cheer(1)}else if(h.sorte==='cloche'){p.faits.add('cloche');F.titre('La cloche !','Toute la colline l’a entendue',2.2);cheer(1)}
  else if(n>=10){cheer(.75);tone(784,1174,.18,'triangle',.07);tone(1174,1568,.2,'triangle',.05)}else if(n>=6)cheer(.3)
  const [x,y]=ecran(p.fin);F.points(n?texte:mots[0][floor(Math.random()*3)],x,y,n>=10?'or':n>=6?'bleu':n?'':'rien');if(typeof manette==='object'&&n)manette.secouer?.(.5,.2,70)
  if(p.mode==='essai')p.essais=(p.essais||0)+1
 }
 // ---- Les rivaux tirent -----------------------------------------------------------------------------------------------------------------------------------------------------
 // Chacun a son rythme. L'arc se place dans leur main, là où elle est vraiment ; la corde suit l'autre main.
 const marche9={leve:.40,bande:.62,tient:.35,lache:.45}
 const ordonne=(r,sorte,i,dans)=>{r.but={sorte,i};r.dans=dans;r.etat='attend'}
 const cible9=(r)=>{const b=r.but;return x=>B.milieu(b.sorte,b.i,x)}
 const rival=(r,d)=>{
  const n=r.n;if(!n||!r.arc)return;const g=n.os&&n.g.visible;r.arc.m.visible=!!g;r.T=(r.T||0)+d
  if(r.etat==='attend'){r.dans-=d;if(r.dans<=0){r.etat='leve';r.T=0}}
  else if(r.etat==='leve'&&r.T>marche9.leve){r.etat='bande';r.T=0}
  else if(r.etat==='bande'&&r.T>marche9.bande){r.etat='tient';r.T=0}
  else if(r.etat==='tient'&&r.T>marche9.tient*(r===RIV[2]?2.6:r===RIV[1]?1.6:.5)*(pastime?.etat==='voir'?.45:1)&&!(r.but.sorte==='pomme'&&!B.pommes.some(q=>q.qui===r.num&&q.vif&&q.vy<1.2)))decocheRival(r)
  else if(r.etat==='lache'&&r.T>marche9.lache){r.etat='repos';r.T=0;r.fleche=null}
  const k=r.etat==='leve'?ease(r.T/marche9.leve):['bande','tient'].includes(r.etat)?1:r.etat==='lache'?1-ease(r.T/marche9.lache):0;r.k=k;r.tire=r.etat==='bande'?ease(r.T/marche9.bande):r.etat==='tient'?1:0
  if(r.but&&k>0&&r.etat!=='lache'){const X=cible9(r)(.6);r.cap=atan2(n.x-X[0],n.z-X[2]);r.haut=atan2(X[1]-1.1,hypot(X[0]-n.x,X[2]-n.z))+.05}
  if(!g){if(r.fleche&&r.fleche.etat==='corde')r.fleche.y=-60;return}
  // La main gauche telle que l'image la montre.
  const ps=angleDiff(r.cap??W0,n.h),cp=cos(r.haut||0),H=(i,f)=>{const o=n.os,b=OS[i]*12,h=handRest(f);return [0,4,8].map(j=>o[b+j]*h[0]+o[b+j+1]*h[1]+o[b+j+2]*h[2]+o[b+j+3])},L=H('avantG',-1),D9=H('avantD',1),c=cos(n.h),s=sin(n.h),z=n.g.scale,V9=q=>[n.x+(q[0]*c+q[2]*s)*z.x,ground(n.x,n.z)+(n.haut||0)+q[1]*z.y,n.z+(-q[0]*s+q[2]*c)*z.x],G9=V9(L),N9=V9(D9)
  const w=cap(r.cap??W0),dj=[w[0]*cp,sin(r.haut||0),w[1]*cp],dr=norme([w[0]*.62,-.78,w[1]*.62]),q=norme([0,1,2].map(i=>mix(dr[i],dj[i],k))),e=r.tire>0?clamp((((G9[0]-N9[0])*q[0]+(G9[1]-A.main*.58-N9[1])*q[1]+(G9[2]-N9[2])*q[2])/.58-r.arc.D.vide)/r.arc.D.allonge):0
  r.arc.vise(G9[0],G9[1]-A.main*.58,G9[2],...q,.12);r.arc.tire(e,d);if(k>.05&&!r.fleche&&r.etat!=='lache')r.fleche=A.neuve(r.k9,.60)
  if(r.fleche&&r.fleche.etat==='corde'){const f=r.fleche,m=r.arc.point(Va,0,r.arc.coche.z);f.x=m.x+q[0]*A.LONG*.6;f.y=m.y+q[1]*A.LONG*.6;f.z=m.z+q[2]*A.LONG*.6;[f.dx,f.dy,f.dz]=q}
 }
 const decocheRival=r=>{
  const p=pastime?.kind==='arc'?pastime:null,N=TI.niveaux[p?p.niv:0],f=r.fleche||A.neuve(r.k9,.6),O=f.y>-20?[f.x,f.y,f.z]:[r.n.x-.5,1.1,r.n.z],X=cible9(r),L=hypot(X(0)[0]-O[0],X(0)[2]-O[2]),s=r.err*(p?N.adresse:1.6)*(r.but.sorte==='pomme'?r.pomme*1.1:r.but.sorte==='cloche'?1.6:['roue','pantin'].includes(r.but.sorte)?1.15:1)*L,ex=gauss()*s,ey=gauss()*s*.85,ac=vent()
  const {u}=TI.lance(O,x=>{const q=X(x);return [q[0],q[1]+ey,q[2]+ex]},ac,TI.V);r.arc.lache();r.etat='lache';r.T=0;r.fleche=null;if(r.n.close<14)bruits.corde(.35)
  const v=part(f,O,u,ac,{moi:r.num,large:.06},q=>{if(!p||pastime!==p)return;const h=q.pomme||q.h,k=B.valeur(h,p.manche===2,r.num)+(q.fendue?5:0);p.pts[r.num]+=k;p.tirs[r.num]++;p.hud?.maj(p.pts);r.fait=true;if((p.T>.25||p.etat==='pret')&&Math.random()<(k>=10||!k?.55:.12)&&!p.main){F.dit((k>=8?r.bon:r.rate)[floor(Math.random()*(k>=8?r.bon:r.rate).length)],r.nom,2.6)}if(h.sorte==='cloche')cheer(.7)});return v
 }
 metiers.tire12=(Q,n,T9)=>{
  const r=n.rival12;coudes(Q,.5,-.5,.5);if(!r||!(r.k>.01)){Q.px=.02*sin(t*.4+n.graine);mainG(Q,-.27,.66,-.20);mainD(Q,-.02,.66,-.27);if(n.id==='josselin12'){mainD(Q,.22,.66,-.05);Q.cdx=1;Q.cdy=-.1;Q.trz=.05*sin(t*1.1)}Q.urx=.012*sin(t*2+n.graine);Q.sourcil=.2;return}
  const k=ease(r.k),e=r.tire,ps=clamp(angleDiff(r.cap,n.h),-.4,1.9),pi=r.haut||0,u=[-sin(ps)*cos(pi),sin(pi),-cos(ps)*cos(pi)],L0=[.02,1.055,-.175],g=mix(.30,.455,e),q=g-(r.arc.D.vide+r.arc.D.allonge*e)*.58
  Q.mgx=mix(-.27,L0[0]+u[0]*g,k);Q.mgy=mix(.66,L0[1]+u[1]*g+A.main*.58,k);Q.mgz=mix(-.20,L0[2]+u[2]*g,k);Q.mdx=mix(-.02,L0[0]+u[0]*q,k);Q.mdy=mix(.66,L0[1]+u[1]*q,k);Q.mdz=mix(-.27,L0[2]+u[2]*q,k);if(r.etat==='lache')Q.mdx+=.12*k;Q.cgx=-.35;Q.cgy=-.9;Q.cgz=.1;Q.cdx=1;Q.cdy=.22;Q.cdz=.8
  Q.try=clamp(ps,-.6,1.1)*k;Q.trx=.35*pi*k;Q.ury=(ps-1.05)*.5*k;Q.urz=-.35*pi*k;Q.sourcil=-.25*k;if(n.id==='griotte12'&&r.etat==='tient'){Q.clin=.6;Q.trz=.12*sin(t*3)}
 }
 // Entre deux concours, ils s'exercent : une flèche de temps en temps, et la colline n'est jamais tout à fait vide.
 TI.vie=d=>{
  const p=pastime?.kind==='arc'?pastime:null
  for(const [i,r] of RIV.entries()){r.num=i+1;r.k9=r.k;}
  for(const r of RIV){if(!r.n)continue;r.k9=r.plume;if(!p&&(!r.etat||r.etat==='repos')){r.pause=(r.pause??2+Math.random()*6)-d;if(r.pause<0&&!r.n.auJoueur&&r.n.close<34){r.pause=7+Math.random()*9;const u=Math.random();ordonne(r,u<.75?'paillon':'roue',u<.75?floor(Math.random()*4):floor(Math.random()*4),.1)}}rival(r,d)}
  if(!p){let k=0;for(let i=A.fleches.length-1;i>=0;i--)if(A.fleches[i].etat==='plantee'&&++k>14){A.fleches.splice(i,1);break}}
 }
 // ---- L'œil ------------------------------------------------------------------------------------------------------------------------------------------------------------------
 // Couché, l'image est large : on se tient près de l'épaule. Debout, elle est étroite : on recule et l'on ouvre l'angle.
 TI.cadre={b:[.28,.28],c:[.47,.57],y:1.36} // en joue, [debout, couché] : recul, écart à droite, hauteur
 // Loin de lui, on voit l'archer ; contre son épaule, on voit ce qu'il voit : son corps s'efface, l'arc monte dans l'image, entier, la corde à la joue (A.Vue, archerie.js).
 const NEAR=camera.near,enJoue=(p,d)=>{
  const F9=cap(p.hc.x),b=(P0.x-p.E[0])*F9[0]+(P0.z-p.E[2])*F9[1],l=abs((p.E[0]-P0.x)*F9[1]-(p.E[2]-P0.z)*F9[0]),contre=p.etat!=='intro'&&l<1.3&&b<1.55&&b>-1.6,monte=p.etat==='pret'&&!!p.main&&contre||p.etat==='vol'&&!p.suivie&&p.T<.24&&contre
  p.corps??=F.fondu(a.root);p.corps.vers(contre?0:1,d,.13);a.shadow.visible=p.corps.v>.5;p.arc.m.visible=p.corps.v>.5;if(contre&&p.fleche?.etat==='corde')p.fleche.y=-60
  p.monte=clamp((p.monte||0)+(monte?d/.30:-d/.20));if(p.suivie&&p.etat!=='pret')p.monte=0;const k=.0022*sin(t*1.7),q=p.etat==='pret'
  p.vue.pose({k:p.monte,e:p.e.x,d,fov:p.o.f.x,aspect:camera.aspect||1.4,mx:clamp((p.hv-p.hc.x)*-.55,-.05,.05)+k,my:clamp((p.pv-p.pc.x)*.55,-.05,.05)+k*.7,fleche:q&&p.prend>=.62,prend:q?clamp((p.prend-.5)*2):0})}
 const large=(v,mini)=>max(v,2*Math.atan(Math.tan(mini*deg/2)/(camera.aspect||1.4))/deg)
 const plan=p=>{
  const h=p.hc.x,pi=p.pc.x,F9=cap(h),R9=droite(h),A9=camera.aspect||1.4,s=clamp((A9-.5)/.8),k=ease(p.leve.x)*ease(clamp(p.e.x*1.3)),E=(b,c,y)=>[P0.x-F9[0]*b+R9[0]*c,y,P0.z-F9[1]*b+R9[1]*c]
  if(p.etat==='intro'){let q=p.T,i=0;const L=p.plans;while(i<L.length-1&&q>L[i][0])q-=L[i++][0];const [d,E,E2,C,C2,f=44]=L[i],u=clamp(q/d),z=mix(u,ease(u),.45),saut=p.scene!==i;p.scene=i;return {E:E.map((x,j)=>mix(x,E2[j],z)),C:C.map((x,j)=>mix(x,C2[j],z)),fov:large(f,30),w:60,colle:true,saut}}
  if(p.etat==='vol'&&p.suivie){const v=p.vol,q=v.at(min(v.t,v.T)),d=norme(vitesse(v.u,v.ac,min(v.t,v.T))),l=mix(1.0,1.2,s),z=clamp(v.t*7);return {E:[q[0]-d[0]*l,q[1]-d[1]*l+.30,q[2]-d[2]*l-mix(.34,.58,s)],C:[q[0]+d[0]*1.1,q[1]+d[1]*1.1-.02,q[2]+d[2]*1.1],fov:large(40,24),w:z<1?22:60,colle:v.t>.16}}
  if(p.etat==='voir'&&p.suivie){const f=p.fin,L=hypot(f[0]-P0.x,f[2]-P0.z),u=[(P0.x-f[0])/L,(P0.z-f[2])/L],a9=.32+.20*min(1.6,p.T),haute=p.vol?.h?.sorte==='cloche',r=haute?3.9:2.2,c=cos(a9),q=sin(a9);return {E:[f[0]+(u[0]*c+u[1]*q)*r,f[1]+(haute?-1.15:.35),f[2]+(u[1]*c-u[0]*q)*r],C:f,fov:large(38,26),w:5}}
  if((p.etat==='vol'||p.etat==='voir')&&p.perdue){const q=p.perdue,O=E(mix(...TI.cadre.b,s)+.05,mix(...TI.cadre.c,s)+.07,TI.cadre.y+.14),a=clamp(2*Math.atan(q.e/hypot(q.C[0]-O[0],q.C[2]-O[2]))/deg,5,30),u=p.etat==='voir'?1:ease(p.vol.t/max(.2,min(1.4,p.vol.T))*1.1);return {E:O,C:[0,1,2].map(i=>mix(p.X[i],q.C[i],u)),fov:large(a,a),w:p.etat==='voir'?9:7}}
  if(p.etat==='vol'||p.etat==='voir'){const f=p.fin,L=hypot(f[0]-P0.x,f[1]-1.6,f[2]-P0.z),v=p.vol,u=p.etat==='voir'?1:ease(v.t/max(.2,v.T)*1.1);return {E:E(mix(...TI.cadre.b,s)+.05,mix(...TI.cadre.c,s)+.07,TI.cadre.y+.14),C:[0,1,2].map(i=>mix(p.X[i],f[i],u)),fov:large(clamp(2*Math.atan(1.12/L)/deg,5,24),clamp(2*Math.atan(.75/L)/deg,3.6,18)),w:p.etat==='voir'?10:8}}
  const e=1-k,K=TI.cadre,b=mix(mix(...K.b,s),mix(3.3,2.95,s),e),c=mix(mix(...K.c,s),mix(.55,.98,s),e),y=mix(K.y,mix(2.35,2.12,s),e),O=E(b,c,y),d=regard(h,pi-mix(0,.02,e));return {E:O,C:[O[0]+d[0]*20,O[1]+d[1]*20,O[2]+d[2]*20],fov:mix(large(27,21),large(47,36),e),w:p.main?9:5.5}
 }
 const suis=(p,d)=>{
  const q=plan(p),o=p.o;if(q.saut)coupe(p,q);else if(q.colle){for(let i=0;i<3;i++){o.E[i].x=mix(o.E[i].x,q.E[i],1-Math.exp(-d*26));o.E[i].v=0;o.C[i].x=mix(o.C[i].x,q.C[i],1-Math.exp(-d*30));o.C[i].v=0}}else for(let i=0;i<3;i++){glisse(o.E[i],q.E[i],q.w,d);glisse(o.C[i],q.C[i],q.w*1.1,d)}
  glisse(o.f,q.fov,q.w*1.05,d);TI.fov=o.f.x;p.E=o.E.map(x=>x.x);p.C=o.C.map(x=>x.x)
 }
 const coupe=(p,q=plan(p))=>{for(let i=0;i<3;i++){p.o.E[i].x=q.E[i];p.o.C[i].x=q.C[i];p.o.E[i].v=p.o.C[i].v=0}p.o.f.x=q.fov;p.o.f.v=0;TI.fov=q.fov;p.E=[...q.E];p.C=[...q.C]}
 const oeil=()=>{const p=pastime;if(p?.kind!=='arc'||!p.E||sheet)return false;const e=toWorld(p.E[0],p.E[2]),c=toWorld(p.C[0],p.C[2]);camera.position.set(e.x,p.E[1],e.z);camera.lookAt(c.x,p.C[1],c.z);if(p.monte>0)p.vue.suis(camera);return true}
 // ---- La mire ------------------------------------------------------------------------------------------------------------------------------------------------------------------
 let mire=null
 const faitMire=b=>{if(!F.dom)return;const S=svg;mire={o:F.el('div','mire12')};mire.bord=S('circle',{r:26,class:'bord'});mire.anneau=S('circle',{r:26,class:'anneau'});mire.point=S('circle',{r:3,class:'point'});mire.crans=[...'12345'].map((_,i)=>{const g=S('g',{class:'cran'});g.append(S('path',{d:'M-9 0h18',class:'bord'}),S('path',{d:'M-9 0h18'}),S('text',{x:17,y:6}));g.lastChild.textContent=i<4?B.paillons[i].pas:'cloche';return g});mire.devant=S('path',{d:'M-7 0h14M0-7v14',class:'devant'});mire.s=S('svg',{viewBox:'-60 -60 120 300'},...mire.crans,mire.bord,mire.anneau,mire.point);mire.o.append(mire.s);mire.d=F.el('div','devant12');mire.d.append(S('svg',{viewBox:'-10 -10 20 20'},mire.devant));b.append(mire.o,mire.d)}
 const montreMire=p=>{
  if(!mire)return;const on=p.etat==='pret'&&p.leve.x>.25&&p.X;mire.o.classList.toggle('la',!!on);const N=TI.niveaux[p.niv];let dv=false
  if(on){
   const d=regard(p.hv,p.pv);Va.set(p.E[0]+d[0]*20,p.E[1]+d[1]*20,p.E[2]+d[2]*20).applyMatrix4(town.matrixWorld).project(camera);const x=(Va.x*.5+.5)*innerWidth,y=(.5-Va.y*.5)*innerHeight,e=p.e.x;mire.o.style.transform=`translate(${x.toFixed(1)}px,${y.toFixed(1)}px)`
   {const R9=(mix(42,17,ease(e))+(p.tenu>4.2?1.6*sin(t*30):0)).toFixed(1);mire.anneau.setAttribute('r',R9);mire.bord.setAttribute('r',R9)}{let k=p.sorte==='paillon'?p.i:-1,m=9;if(k<0)for(const [i,q] of [...B.paillons,...p.sorte==='libre'?[B.cloche]:[]].entries()){const f=abs(angleDiff(atan2(p.E[0]-q.x,p.E[2]-q.z),p.hv));if(f<m){m=f;k=i}}mire.k=k}mire.o.classList.toggle('plein',e>.97);mire.o.classList.toggle('las',p.tenu>4.2)
   for(const [i,c] of mire.crans.entries()){const v=N.aide===1&&(i<2||['paillon','libre'].includes(p.sorte)&&(i<4||p.sorte==='libre')),q=i<4?B.paillons[i]:B.cloche;c.style.display=v?'':'none';if(v){const L=hypot(q.x-P0.x,q.z-P0.z),T9=L/force(max(.35,e)),ang=Math.atan(.5*TI.G*T9*T9/L),px=Math.tan(ang)/Math.tan(TI.fov*deg/2)*innerHeight/2;c.setAttribute('transform',`translate(0 ${px.toFixed(1)})`);c.classList.toggle('la',i===mire.k)}}
   if(N.aide===2&&['pantin','roue','pomme'].includes(p.sorte)&&e>.5){const i=p.sorte==='roue'?p.roue():0,q=p.sorte==='pomme'?B.pommes.find(q=>q.qui===0&&q.vif):true;if(q){const O=p.O,j=p.sorte==='pomme'?B.pommes.indexOf(q):i,M9=B.milieu(p.sorte,j,0),T9=hypot(M9[0]-O[0],M9[1]-O[1],M9[2]-O[2])/force(e),X=B.milieu(p.sorte,j,T9+.05),[u,v]=ecran(X);mire.d.style.transform=`translate(${u.toFixed(1)}px,${v.toFixed(1)}px)`;dv=true}}
  }mire.d.classList.toggle('la',dv)
 }
 // Le fanion de l'écran : d'où vient le vent, et combien. Au plus haut degré, il n'y a plus que ceux du champ.
 let brise=null
 const faitVent=(b,p)=>{if(!F.dom)return;brise=null;if(TI.niveaux[p.niv].aide===0)return;const o=F.el('div','vent12');const f=svg('path',{class:'flamme'}),m=svg('path',{d:'M0 26V-24',class:'mat'}),r=svg('circle',{cx:0,cy:-26,r:2.6,class:'pomme'});o.append(svg('svg',{viewBox:'-44 -32 88 62'},f,m,r),F.el('span','',''));b.append(o);brise={o,f}}
 const montreVent=p=>{if(!brise)return;const v=B.vent,R9=droite(p.hv||W0),c=sin(v.hv??v.h)*R9[0]+cos(v.hv??v.h)*R9[1],k=clamp(v.vu*1.1),L=38*clamp(.35+k),s=c<0?-1:1,o=t*(3+5*k);let d='M0-22';const P9=[],Q9=[];for(let i=0;i<=6;i++){const u=i/6,x=s*L*u*mix(.35,1,clamp(abs(c)*1.6))*mix(.45,1,k),y=-14+u*(1-k)*24+3.4*k*sin(o-u*5)*u,h=8*(1-.7*u);P9.push(`${x.toFixed(1)} ${(y-h).toFixed(1)}`);Q9.unshift(`${x.toFixed(1)} ${(y+h).toFixed(1)}`)}brise.f.setAttribute('d','M'+[...P9,...Q9].join('L')+'Z');brise.o.lastChild.textContent=abs(c)*v.f<.12?'Calme':v.f<.45?'Doux':v.f<.95?'Franc':'Fort'}
 // ---- Le déroulement -----------------------------------------------------------------------------------------------------------------------------------------------------------
 const tireVent=(p,doux)=>{const [m,M]=TI.niveaux[p.niv].vent,f=doux?.14:m+(M-m)*Math.random(),s=Math.random()<.5?0:PI;Object.assign(B.vent,{h:s+(Math.random()-.5)*1.3,f})}
 const vise0=(p,q,dh=.075,dp=-.045)=>{const E=[P0.x+1.1,1.7,P0.z-.85],L=hypot(q[0]-E[0],q[2]-E[2]);p.bh=atan2(E[0]-q[0],E[2]-q[2])+(Math.random()<.5?-1:1)*dh*(.5+Math.random()*.5);p.bp=atan2(q[1]-E[1],L)+dp}
 const annonce=p=>{
  const M=TI.manches[p.manche],[sorte,i]=M.tirs[p.tir],N=TI.niveaux[p.niv],S=B.etat;p.sorte=sorte;p.i=i;p.dernier=p.tir===M.tirs.length-1;p.etat='pret';p.T=0;p.touche=null;p.lance=0;tireVent(p,p.manche===0&&p.tir===0&&p.niv===0)
  S.roue=sorte==='roue'?[.75,1.0,1.3][p.niv]*(p.tir?-1:1):.30;S.pantins=sorte==='pantin';S.vite=N.vite;for(const r of RIV)r.fait=false
  if(sorte==='paillon'){vise0(p,B.milieu('paillon',i));F.dit(['Le paillon des douze pas','Le paillon des vingt pas','Le paillon des trente pas','Le paillon des quarante pas'][i],'',2)}
  else if(sorte==='roue'){vise0(p,[B.roue.x,B.roue.g.position.y,B.roue.z],.05,-.02);F.dit(p.tir?'La roue repart dans l’autre sens':'Vise une cible de la roue, là où elle sera','',2.4)}
  else if(sorte==='pantin'){vise0(p,[B.rail.x,B.voie(57)+1.2,57],.02,-.03);F.dit('Un pantin traverse : vise devant lui','',2.4)}
  else if(sorte==='pomme'){vise0(p,[B.lanceur.x,lande.sol(B.lanceur.x,B.lanceur.z)+3.0,B.lanceur.z-.6],.02,-.02);F.dit('Bande l’arc : les pommes partent quand tu es en joue','',2.8)}
  else{vise0(p,[-86,12,57.4],.03,-.03);if(!p.tir)F.dit('Le plus loin rapporte le plus. La cloche vaut quinze','',3)}
  RIV.forEach((r,k)=>{const b=sorte==='paillon'?['paillon',i]:sorte==='roue'?['roue',(k+floor(Math.random()*2))%4]:sorte==='pantin'?['pantin',0]:sorte==='pomme'?['pomme',k+1]:r.finale;ordonne(r,b[0],b[1]||0,sorte==='pomme'?99:r.tot[0]+(r.tot[1]-r.tot[0])*Math.random()+(p.tir===0?.5:0))})
  p.reste=M.tirs.length-p.tir;dessineReste(p)
 }
 const dessineReste=p=>{if(!p.cadre)return;p.cadre.replaceChildren(...Array.from({length:TI.manches[p.manche].tirs.length},(_,i)=>F.el('i',i<p.tir?'tiree':i===p.tir?'la':'')))}
 // Avant chaque manche, l'œil va voir les cibles de près, puis revient à l'épaule.
 const intro=p=>{
  const M=TI.manches[p.manche];p.etat='intro';p.T=0;p.tir=-1;if(p.cadre)p.cadre.replaceChildren();F.titre(M.nom,M.dit,2.7);tone(392,523,.22,'triangle',.07);later?.(()=>tone(523,784,.3,'triangle',.07),190);B.etat.pantins=p.manche===1;B.etat.vite=1.6;B.etat.roue=p.manche===1?.9:.3
  const c=B.milieu('cloche');p.scene=-1;p.plans=[
   [[1.5,[-55.9,1.80,59.2],[-55.5,1.72,55.4],[-51.2,1.30,57.2],[-51.2,1.24,56.3],40],[1.5,[-57.0,2.5,55.2],[-61.0,3.7,54.0],[-68.5,2.7,57.4],[-77,5.4,57],44]],
   [[2.9,[-61.4,2.9,60.6],[-64.4,4.6,53.4],[-66.4,2.9,57.9],[-74,5.2,57.6],44]],
   [[2.9,[c[0]+6.2,c[1]-1.3,c[2]+3.0],[c[0]+9.5,c[1]-1.6,c[2]+1.2],[c[0],c[1]+.2,c[2]],[c[0]-1,c[1]-.6,c[2]],42]]][p.manche];p.dure=p.plans.reduce((n,q)=>n+q[0],0)
 }
 const classe=p=>[0,1,2,3].map(i=>({i,score:p.pts[i]})).sort((x,y)=>y.score-x.score||x.i-y.i),qui=i=>i?RIV[i-1].nom:'Toi',plumeDe=i=>A.plumes[i?RIV[i-1].plume:TI.plume()]
 const lignes=p=>classe(p).map(q=>({nom:i9(q.i),score:q.score,moi:!q.i,a:plumeDe(q.i).a})),i9=i=>i?RIV[i-1].long:'Toi'
 const entre=p=>{p.etat='entre';p.T=0;const n=p.manche+1;F.panneau({titre:['Première manche','Deuxième manche'][p.manche],sous:'Ensuite : '+TI.manches[n].nom.toLowerCase(),lignes:lignes(p),ecrit:F.jeux.arc.ecrit,boutons:[['Continuer',p.valide=()=>{if(p.etat==='entre'){F.leve();p.manche++;intro(p)}}]]})}
 // Le compte final se fait une seule fois : au tableau, ou en partant après la dernière flèche.
 const resultat=p=>{if(p.resultat)return p.resultat;const C=classe(p),place=C.findIndex(q=>!q.i)+1,premier=TI.manches[0].tirs.length;if(p.serie.slice(0,premier).every(n=>n>=10))p.faits.add('sansfaute');return p.resultat={place,...F.fini('arc',p.niv,p.pts[0],{place,faits:[...p.faits]})}}
 const bilan=p=>{
  p.etat='bilan';p.T=0;const r=resultat(p),place=r.place
  F.panneau({titre:['Le prix est à toi !','Deuxième place','Troisième place','Quatrième place'][place-1],sous:r.record?'Ton meilleur concours':'Ton record : '+F.jeux.arc.ecrit(F.meilleur('arc',p.niv)),lignes:lignes(p),ecrit:F.jeux.arc.ecrit,note:r.prime?'Prime du jour : +'+r.prime+' pièces':place===1?'La prime du jour est déjà dans ta bourse.':'',lots:r.lots,boutons:[['Encore',p.valide=()=>{const n=p.niv,m=p.mode;p.end();TI.commence(m,n)}],['Ranger l’arc',()=>p.end()]]})
  if(place===1){cheer(1);for(const [i,f] of [523,659,784,1046].entries())later?.(()=>tone(f,f,.30,'triangle',.08),i*140);if(r.prime)later?.(coinSound,700)}else cheer(.4)
 }
 // Personne ne perd une flèche : celles qui volent encore comptent tout de suite, celles qui attendaient partent.
 const solde=p=>{for(const r of RIV){if(r.fait||r.dans>90||!['attend','leve','bande','tient'].includes(r.etat))continue;if(r.but.sorte==='pomme'&&!B.pommes.some(q=>q.qui===r.num&&q.vif)){r.etat='repos';r.fait=true;continue}decocheRival(r)}for(const v of [...TI.vols])if(v.moi&&v.fin){const f=v.fin;v.fin=null;f(v)}}
 const suite=p=>{if(p.mode!=='essai'&&p.tir>=0)solde(p);if(p.mode==='essai'){p.etat='pret';p.T=0;p.sorte='libre';if(p.essais%4===0&&p.essais!==p.ventA){p.ventA=p.essais;tireVent(p)}return}p.tir++;if(p.tir<TI.manches[p.manche].tirs.length)annonce(p);else if(p.manche<2)entre(p);else bilan(p)}
 // ---- Une image du jeu ----------------------------------------------------------------------------------------------------------------------------------------------------------
 const pas=d=>{
  const p=pastime;p.T+=d;p.arrive=min(1,p.arrive+d*2.2);{const k=ease(p.arrive),w=toWorld(mix(p.de[0],P0.x,k),mix(p.de[1],P0.z,k));a.x=w.x;a.z=w.z;here=toTown(a.x,a.z);a.floor=ground(here.x,here.z)}
  // Le clavier et la manette : tenir Entrée (ou A) bande, les flèches ou un manche visent.
  if(held&&!p.main&&!p.cle){p.cle=true;if(['entre','bilan'].includes(p.etat)){if(p.T>.5){p.valide?.();return}}else if(p.passe()){}else if(!bande(p,'clef'))p.cleAttend=true}else if(held&&p.cleAttend&&p.etat==='pret'&&bande(p,'clef'))p.cleAttend=false
  if(!held&&p.cle){p.cle=p.cleAttend=false;if(p.main==='clef')lache(p)}
  if(p.attend&&p.etat==='pret'&&p.T>.12&&bande(p,p.attend.id)){p.der=[p.attend.x,p.attend.y,F.ms()];p.attend=null}
  {const c=controls(),x=c.strength?1:0;if(x||keys.size){let u=stickX,v=stickZ;u+=+(keys.has('KeyD')||keys.has('ArrowRight'))- +(keys.has('KeyA')||keys.has('KeyQ')||keys.has('ArrowLeft'));v+=+(keys.has('KeyS')||keys.has('ArrowDown'))- +(keys.has('KeyW')||keys.has('KeyZ')||keys.has('ArrowUp'));const L=hypot(u,v);if(L>.05){p.elan=min(1,(p.elan||0)+d*1.6);const s=(60+330*p.elan*min(1,L))*d*innerHeight/820;pousse(p,u/L*s*min(1,L),v/L*s*min(1,L),200)}else p.elan=0}}
  {const dy=angleDiff(yaw,p.yaw),dq=pitch-p.pitch;if(abs(dy)+abs(dq)>1e-5&&p.arrive>=1){p.bh+=dy*.42;p.bp-=dq*.42}p.yaw=yaw=p.yaw0;p.pitch=pitch=.16;p.bh=clamp(p.bh,W0-.43,W0+.43);p.bp=clamp(p.bp,-.12,.46)} // le manche droit tourne la vue de la ville : ici, il vise
  // La tension.
  const N=TI.niveaux[p.niv],plein=p.e.x>.97;glisse(p.leve,p.main||p.etat==='vol'||p.suit>0?1:0,p.main?11:5.5,d);p.suit=max(0,p.suit-d);if(p.etat!=='intro'&&p.etat!=='bilan')p.prend=min(1,p.prend+d*(p.suit>0?0:1.9));if(p.prend>=.62&&!p.fleche&&p.etat!=='vol'){p.fleche=A.neuve(TI.plume());foley(900,600,.05,.08)}
  if(p.main&&p.prend>=.95){p.e.x=min(1,p.e.x+d/.72*(1.15-.35*p.e.x));p.tenu=plein?p.tenu+d:0;if(!plein&&(p.gri=(p.gri||0)-d)<0){p.gri=.085;foley(150+170*p.e.x,110+120*p.e.x,.055,.028+.02*p.e.x)}if(!plein&&p.e.x>=.97)tone(660,680,.05,'triangle',.05)}else if(!p.main)p.e.x=max(0,p.e.x-d*3.2)
  // La mire glisse vers le doigt, sans saut ; elle s'alourdit sur une cible.
  p.phase+=d;glisse(p.vh,p.bh,p.main?26:9,d);glisse(p.vp,p.bp,p.main?26:9,d);p.h=p.vh.x;p.p=p.vp.x;bornes(p);const s=p.e.x>.2?tremble(p):[0,0];p.hv=p.h+s[0]*p.e.x;p.pv=p.p+s[1]*p.e.x;p.trace.push([p.hv,p.pv,t]);if(p.trace.length>30)p.trace.shift();glisse(p.hc,p.h,p.main?17:7,d);glisse(p.pc,p.p,p.main?17:7,d)
  if(p.E){if(p.etat==='pret'){const r=regard(p.hv,p.pv);p.X=sous(p,p.E,r);let f=1;const L=p.sorte==='paillon'?[p.i]:p.sorte==='libre'?[0,1,2,3]:[];for(const i of L){const q=B.milieu('paillon',i),D=hypot(q[0]-p.E[0],q[1]-p.E[1],q[2]-p.E[2]),c=((q[0]-p.E[0])*r[0]+(q[1]-p.E[1])*r[1]+(q[2]-p.E[2])*r[2])/D,m=Math.acos(clamp(c,-1,1))*D/B.paillons[i].r;f=min(f,mix(.52,1,ease((m-.5)/1.1)))}p.frein=N.aide===1?mix(1,f,.4):f}else p.frein=1
   p.dir=p.X&&p.O?regler(p):regard(p.hv,p.pv)}
  a.h+=angleDiff(gateAngle+p.hv-p.psi,a.h)*min(1,d*(p.main?13:8));tenir(p,d);{const D9=p.D,c=p.arc.point(Vc,0,p.arc.coche.z);p.tete=[c.x+D9[0]*A.LONG,c.y+D9[1]*A.LONG,c.z+D9[2]*A.LONG]}
  // Où en est-on ?
  if(p.etat==='intro'){if(p.T>p.dure||p.saute){p.saute=false;p.suivie=false;suite(p);const q=plan(p);q.E[0]+=.9;q.E[1]+=.25;coupe(p,q)}}
  else if(p.etat==='pret'){
   if(p.mode==='essai'&&t>(p.hop??t+4)){p.hop=t+6.5;B.lancer([[0,A.plumes[TI.plume()].a]],N.haut);foley(600,240,.12,.2)}else if(p.mode==='essai')p.hop??=t+4
   if(p.sorte==='pomme'&&!p.lance&&p.tenu>.25){p.lance=t;B.lancer([[0,A.plumes[TI.plume()].a],...RIV.map((r,i)=>[i+1,A.plumes[r.plume].a])],N.haut);foley(600,240,.12,.2);tone(392,880,.16,'triangle',.06);RIV.forEach((r,i)=>r.dans=[.0,.12,.3][i])}
   if(p.sorte==='pomme'&&p.lance&&!B.pommes.some(q=>q.qui===0&&q.vif)&&t-p.lance>.4&&p.main){p.lance=0;p.tenu=0;for(const r of RIV)if(r.etat==='attend')r.dans=99;F.dit('Raté ? On relance, garde l’arc bandé','',1.8)} // la pomme est retombée : le maître en relance une
   if(!p.lecon&&p.mode!=='essai'&&p.manche===0){const n=!p.main?0:p.e.x<.97?1:2;if(n!==p.dit9){p.dit9=n;F.consigne([{doigt:'Pose le doigt et garde-le',souris:'Appuie et garde appuyé',touches:'Tiens la touche Entrée',manette:'Tiens {A}'},{doigt:'Glisse pour viser',touches:'Vise avec les flèches',manette:'Vise avec un manche'},{doigt:'Lâche !'}][n],9)}}}
  else if(p.etat==='vol'){p.lecon=true;if(p.vol?.h.sorte==='loin'&&p.vol.t>1.5)p.vol.t=max(p.vol.t,p.vol.T-.02);if(!F.etat.faits.tir){F.etat.faits.tir=1;F.garder()}if(p.vol.fini)p.vol=null}
  else if(p.etat==='voir'){
   for(const r of RIV)if(!r.fait&&r.etat==='attend'&&p.mode!=='essai'&&r.dans<90)r.dans=min(r.dans,.12+.4*RIV.indexOf(r)*.5)
   const tous=p.mode==='essai'||p.sorte==='libre'&&!p.dernier||RIV.every(r=>r.fait||r.dans>90),D9=p.suivie?1.9:p.mode==='essai'?.75:1.05;if(p.T>D9&&(tous||p.T>(p.dernier?6:3.4))||p.saute&&p.T>.35){p.saute=false;const s=p.suivie;p.suivie=false;suite(p);if(s&&p.etat==='pret'){p.hc.x=p.bh;p.pc.x=p.bp;p.vh.x=p.bh;p.vp.x=p.bp;p.leve.x=0;coupe(p)}}}
  suis(p,d);TI.fov=p.o.f.x;enJoue(p,d)
 }
 TI.plume=()=>A.plumes[F.etat.choix.plume]?F.etat.choix.plume:'ecarlate';TI.arc=()=>{const k=F.etat.choix.arc,D=A.dessins[k];return D&&(!D.lot||F.etat.lots.includes(D.lot))?k:'if'}
 const touche=k=>{const p=pastime;if(k==='leave'){p.end();return}} // « act » se tient : voir held, dans pas
 TI.commence=(mode='concours',niv=0)=>{
  hush();closeSheet?.();goal=null;const rode=a.ride?.kind;if(a.ride)dismount(a,true);B.batir();A.poser();A.vide();TI.vols.length=0;B.pommes=[];for(const r of RIV){r.etat='repos';r.fleche=null}
  const de=toTown(a.x,a.z),v=camera.getWorldDirection(V()),e=toTown(camera.position.x,camera.position.z),c=toTown(camera.position.x+v.x*9,camera.position.z+v.z*9),b=F.ouvre('arc'),p={kind:'arc',mode,niv,label:'Bander',etat:'pret',sorte:'libre',T:0,manche:0,tir:-1,pts:[0,0,0,0],tirs:[0,0,0,0],serie:[],bilan:[],faits:new Set(),arrive:0,de:[de.x,de.z],trace:[],lecon:!!F.etat.faits.tir,essais:0,
   h:W0,p:.05,bh:W0,bp:.05,hv:W0,pv:.05,vh:res(W0),vp:res(.05),hc:res(W0),pc:res(.05),dir:[-1,0,0],e:res(0),leve:res(0),veut:0,main:null,tenu:0,phase:0,suit:0,prend:0,frein:1,psi:.3,fleche:null,arc:new A.Arc(TI.arc()),vue:new A.Vue(TI.arc(),TI.plume(),a),yaw,yaw0:yaw,pitch:.16,
   o:{E:[res(e.x),res(camera.position.y),res(e.z)],C:[res(c.x),res(camera.position.y+v.y*9),res(c.z)],f:res(49)},step:pas,key:touche,oeil,roue(){let m=9,k=0;for(let i=0;i<4;i++){const q=B.milieu('roue',i,0),d=hypot(q[1]-p.X[1],q[2]-p.X[2]);if(d<m){m=d;k=i}}return k},doigt:(q,x)=>doigt(p,q,x),passe(){if(['intro','voir'].includes(p.etat)&&p.T>.3){p.saute=true;return true}return false},
   end(){
    if(pastime!==p)return;if(p.etat==='vol'&&p.vol?.fin){const f=p.vol.fin;p.vol.fin=null;f(p.vol)}if(mode!=='essai'&&!p.resultat&&p.manche===2&&p.serie.length===12){solde(p);F.solder(resultat(p),p.resultat.place)}p.arc.finit();p.vue.finit();p.corps?.finit();a.shadow.visible=true;if(p.fleche)A.ote(p.fleche);p.sac?.removeFromParent();a.pose=null;B.etat.pantins=false;B.etat.roue=.3;B.vent.f=.4;pastime=null;F.ferme();hush();hudKey='';mire=brise=null;camera.near=NEAR;camera.updateProjectionMatrix();for(const l of a.legs||[]){l.px=null;l.swing=null}
    if(p.E&&roam.active){a.h=gateAngle+W0;yaw=a.h+.35;pitch=.16;zoom=7.06;kept=null;TI.sortie=TI.fov;focus.x=focus.y=focus.z=0}for(const r of RIV)if(r.etat==='attend')r.etat='repos';if(rode&&roam.active&&!roomNow)mountUp(a,rode,true)}}
  pastime=p;a.calm=1;a.armed=false;a.pose=TI.pose;F.presents();p.sac=group(a.body,.30,-.16,.10);{const M=new Mason();carquois9(M,A.plumes[TI.plume()].a,F.etat.lots.includes('carquois'));M.build(p.sac,{material:A.matiere()})}p.sac.rotation.set(-.22,.3,-.20)
  if(b){if(mode!=='essai'){p.hud=F.fanions([0,1,2,3].map(i=>({...plumeDe(i),nom:qui(i),moi:!i})));p.cadre=F.el('div','reste12');b.append(p.cadre)}faitVent(b,p);faitMire(b)}
  if(mode==='essai'){tireVent(p);Object.assign(B.etat,{roue:.6,pantins:true,vite:TI.niveaux[niv].vite});vise0(p,B.milieu('paillon',0),.02,-.02);p.etat='pret';F.dit('Tire où tu veux, aussi longtemps que tu veux','',3)}else intro(p)
  hudKey='';return p
 }
 // Celui que l'on gagne a trois anneaux d'or.
 const carquois9=(M,plume,or=true)=>{B.carquois(M,0,0,0,plume);if(or)for(const v of [-.10,.03,.13])M.lathe(0,v,0,[[.092,-.007],[.0985,-.003],[.0985,.003],[.092,.007]],0xf0c050,0,14)}
 // ---- Chez maître Cornebut ---------------------------------------------------------------------------------------------------------------------------------------------------------
 // Le carquois se porte au pas de tir, à la hanche, et se rend en partant avec l'arc : en ville, dans le dos, il traversait la cape et le heaume dès que l'on courait.
 const LOTS={carquois:{jeu:'arc',fait:'premier0',nom:'Le carquois des Lices',dit:'Cerclé d’or. Tu le portes au pas de tir.',comment:'Première place par petite brise',forme:M=>carquois9(M,0xe0342c),vue:{ry:.5,rz:.35}},
  arclune:{jeu:'arc',fait:'premier1',nom:'La Lune claire',dit:'Un arc bleu de nuit, un croissant à chaque bout.',comment:'Première place par bon vent',forme:M=>A.dessins.lune.forme(M,.25),vue:{ry:PI/2-.35}},
  laurier:{jeu:'arc',fait:'premier2',nom:'La couronne de laurier',dit:'Elle se pose sur le heaume.',comment:'Première place par grand vent',ou:'tete'},
  arcsoleil:{jeu:'arc',fait:'premier2',nom:'Le Grand soleil',dit:'Le plus bel arc de la ville.',comment:'Première place par grand vent',forme:M=>A.dessins.soleil.forme(M,.25),vue:{ry:PI/2-.35}},
  arcpaon:{jeu:'arc',fait:'fendue',nom:'La Roue du paon',dit:'Trois plumes à chaque bout.',comment:'Fendre une flèche',forme:M=>A.dessins.paon.forme(M,.25),vue:{ry:PI/2-.35}}}
 Object.assign(F.lots,LOTS);A.dessins.lune.lot='arclune';A.dessins.soleil.lot='arcsoleil';A.dessins.paon.lot='arcpaon'
 if(typeof panes==='object'){wares.arc12={label:'Le tir',items:{}};panes.arc12=(body,cta)=>F.fiche(body,cta,'arc',{bouton:'Entrer au concours',lance:n=>TI.commence('concours',n),essai:n=>TI.commence('essai',n),options:refaire=>{
  const L=F.el('div','arcs12'),P9=F.el('div','plumes12');for(const k of A.ordre){const D=A.dessins[k],eu=!D.lot||F.etat.lots.includes(D.lot),b=button('',()=>{if(!eu)return;F.etat.choix.arc=k;F.garder();foley(420,240,.16,.1);refaire()},'arc12'+(k===TI.arc()?' on':'')+(eu?'':' clos')),c=document.createElement('canvas');b.disabled=!eu;b.setAttribute('aria-pressed',String(k===TI.arc()));b.append(c,F.el('strong','',D.nom),F.el('small','',eu?D.dit:F.lots[D.lot].comment));L.append(b);F.portrait(c,M=>D.forme(M,.22),{ry:PI/2-.30,rz:.18,large:110,haut:128})}
  for(const [k,q] of Object.entries(A.plumes)){const b=button('',()=>{F.etat.choix.plume=k;F.garder();foley(900,600,.06,.1);refaire()},'plume12'+(k===TI.plume()?' on':''));b.style.setProperty('--a',F.couleur(q.a));b.style.setProperty('--b',F.couleur(q.b));b.setAttribute('aria-label','Plumes '+q.nom.toLowerCase());b.setAttribute('aria-pressed',String(k===TI.plume()));b.append(F.el('i'),F.el('span','',q.nom));P9.append(b)}
  return [F.el('h3','','Ton arc'),L,F.el('h3','','Tes plumes'),P9]}})}
 TI.accueille=()=>openSheet({id:'tiralarc',name:'Le concours d’arc',who:'Cornebut',tabs:['arc12'],say:'Tiens pour bander, glisse pour viser, et lâche quand ton cœur est d’accord.',facing:-W0})
 doors.push({id:'tiralarc',name:'Tirer à l’arc',x:-49.45,z:57.2,facing:W0,open:TI.accueille})
 listeners.push(name=>{
  if(!roam.active||!B.bati)return
  if(name==='draw'){for(const g of [B.roue.g,B.cloche.g])if(g){const v=hypot(here.x-B.pas.x,here.z-B.pas.z)<27;if(g.userData.sombre!==v){g.userData.sombre=v;g.traverse(o=>{if(o.isMesh)o.castShadow=v&&!R.software})}} // la roue et la cloche ne portent ombre que pour qui est au pas de tir
   const d=clamp(t-(TI.avant??t),0,.1);TI.avant=t;if(!d||roomNow||!B.maille.visible&&pastime?.kind!=='arc')return;TI.vie(d);TI.avance(d)}
  else if(name==='view'){const p=pastime?.kind==='arc'&&!sheet?pastime:null;if(p){camera.fov=TI.fov;camera.updateProjectionMatrix();montreMire(p);montreVent(p)}else if(TI.sortie){camera.near=NEAR;TI.sortie=mix(TI.sortie,49,.14);if(abs(TI.sortie-49)<.2)TI.sortie=0;else{camera.fov=TI.sortie;camera.updateProjectionMatrix()}}}
 })
 {const avant=enVue;enVue=function(k,x,z){const L=avant(k,x,z);return k==='lices'||k==='allee'&&x<-21?L+' tir':L}}
 // ---- Les gens du pas de tir ------------------------------------------------------------------------------------------------------------------------------------------------------------
 const c12=(k,o)=>caracteres[k]={salut:'main',faire:[['tire12',40]],...o};c12('josselin12',{tenue:'hanches'});c12('eglantine12',{tenue:'ballants',salut:'tete'});c12('griotte12',{tenue:'ventre',salut:'main'});caracteres.cornebut12={tenue:'croises',salut:'chapeau',faire:[['hele',2.4],['appuie',6],['hele',2.4]]}
 const plumet=(M,on,c,x=.17,y=1.60,z=-.02,l=.30)=>{on('tete');for(const s of [-1,1])for(let i=0;i<6;i++){const u=i/6,v=(i+1)/6,w=q=>.045*sin(PI*clamp(.1+q*.85))**.7,p=(q,f)=>[x+f*w(q)+.02*sin(q*3),y+l*q*.75,z+.10+l*q*.85];M.sheet([p(u,0),p(u,s),p(v,s),p(v,0)],i%2?c:mixColor(c,0xffffff,.22),0)}}
 Object.assign(mises,{
  josselin12:{taille:[.93,1.05],port:{urx:-.05,trx:.04,sourcil:.25},spec:{style:'boucles',hair:0xb5482a,skin:skins[1],hat:'beret',hatColor:0xb52a2a,beard:'bouc',top:0xd98a1c,coupe:'losange',c2:0xb5401f,c3:0xfff0c8,basque:'etages',b2:0xfff0c8,b3:0xb5401f,manche:'creves',m2:0xfff0c8,m3:0xb5401f,low:0x6a2f24,bouffant:.3,trim:0xfff0c8,col:'rabat',colC:0xfff6e2,belt:0x5a2a1c,boots:true,iris:0x4a7a3a,bouche:{biais:1,w:.056}}},
  eglantine12:{taille:[.95,1.08],port:{urx:.03},spec:{style:'natte',ruban:0x9fcf6a,hair:0x1f1a1c,skin:skins[4],top:0x3f6b45,coupe:'lacee',c2:0x6fa05a,c3:0xe8d9a8,basque:'devant',b2:0x2f5238,b3:0xcfe0a8,sleeves:0xe9dfc0,manche:'galon',m2:0x3f6b45,m3:0xcfe0a8,low:0x4a3a2a,trim:0xcfe0a8,col:'montant',cape:0x2f5238,belt:0x5a3a22,boots:true,iris:0x5a7a3a,bouche:{w:.042}}},
  griotte12:{taille:[1.04,.90],port:{urx:-.08,trx:-.04,sourcil:.3},spec:{style:'chignonHaut',hair:0xd9d4cc,skin:skins[0],vieux:true,top:0x7a4a9a,coupe:'fleurs',c2:0xf0c0d8,c3:0xf6c244,robe:0x8a5aa8,basque:'etages',b2:0x6a3f88,b3:0xf3d9f0,apron:0xfff4e0,a2:0xb06a8a,bavette:false,sleeves:0xf3e6f0,manche:'uni',m3:0xb06a8a,trim:0xf3d9f0,col:'rabat',colC:0xffffff,belly:.04,belt:0x5a3a6a,nez:[.042,.036,.046],fard:.7,iris:0x5a6a9a,bouche:{w:.052,dy:.016}}},
  cornebut12:{taille:[1.14,.99],port:{urx:.04},spec:{style:'couronne',hair:0x8a7a68,beard:'fleuve',skin:skins[2],hat:'beret',hatColor:0x2f6b46,top:0x8a3226,coupe:'pourpoint',c2:0xa84a34,c3:0xf0c96a,basque:'plis',b3:0xf0c96a,manche:'revers',m2:0xf0c96a,m3:0x5a2018,low:0x3f3226,trim:0xf0c96a,col:'montant',belly:.08,belt:0x3a2218,boots:true,vieux:true,iris:0x5a4a2a}}})
 Object.assign(parures,{
  josselin12(M,on){plumet(M,on,0xf5b52e);gantelet5(M,on,-1,0x6a3a22);on('buste');M.strand([[-.17,1.0,-.12],[.0,.84,-.225],[.19,.65,-.2]],()=>.020,0x5a2a1c,9,5,{flat:1.6})},
  eglantine12(M,on){gantelet5(M,on,-1,0x4a3420);on('tete');minois19.houx(M,{av:34,co:26,ar:18,k:.040,vert:[0x4f8f3a,0x7fbe50],baies:[0xf3a0c0,0xf6d0e0,0xe06a9a],pique:0,L:.095,taille:.021})},
  griotte12(M,on){on('tete');lunettes5(M,0xd9a441,.074);gantelet5(M,on,-1,0x7a5a8a);on('tete');for(const [x,y,z] of [[.16,1.63,.05],[.20,1.58,.09]]){M.ball(x,y,z,.032,.032,.032,0xc01f3a,0,8);M.strand([[x,y+.03,z],[x-.02,y+.08,z-.01]],()=>.005,0x4f7a30,0,4)}},
  cornebut12(M,on){plumet(M,on,0xe0342c,-.17,1.58,.0,.36);on('buste');M.lathe(.23,.66,-.24,[[.010,-.11],[.026,-.02],[.050,.10],[.058,.13],[.050,.128]],0xf2e2bd,0,10,{rz:1.0,rx:.2});M.lathe(.23,.66,-.24,[[.050,.085],[.058,.098],[.054,.112]],0xf0b445,0,10,{rz:1.0,rx:.2});M.strand([[-.17,1.0,-.12],[.02,.82,-.245],[.21,.68,-.25]],()=>.013,0x2f6b46,9,5)}})
 const GENS=[
  {id:'josselin12',name:'Josselin Vif-Argent',job:'Tire plus vite que son ombre',at:RIV[0].at,turn:W0-1.05,do:'tire12',spec:{},lines:['Tu veux un conseil ? Tire avant de réfléchir. Moi, ça me réussit presque.','Une fois, ma flèche est arrivée avant que je la lâche. Demande à n’importe qui.','La cloche ? Je la fais sonner pour réveiller les paresseux.','Églantine gagne souvent. C’est parce que je la laisse finir.']},
  {id:'eglantine12',name:'Dame Églantine',job:'Garde les bois du couchant',at:RIV[1].at,turn:W0-1.05,do:'tire12',spec:{},lines:['Regarde le fanion, puis la cible. Jamais l’inverse.','Quand le vent tourne, attends. Il finit toujours par se raviser.','Je compte trois battements de cœur, et je lâche au silence.','Les quarante pas ? C’est la distance d’un chevreuil poli.']},
  {id:'griotte12',name:'Mère Griotte',job:'Doyenne des archers',at:RIV[2].at,turn:W0-1.05,do:'tire12',spec:{},lines:['À mon âge, on ne vise plus la cible : on lui demande gentiment.','Les pommes, je les connais. J’en ai épluché dix mille.','Prends ton temps, mon petit cœur. La cible, elle, n’a rien d’autre à faire.','Celui qui rit de mes lunettes finit derrière moi au classement.']},
  {id:'cornebut12',name:'Maître Cornebut',job:'Tient la butte',at:[-48.95,58.95],turn:-1.15,do:'hele',spec:{},lines:['Trois manches, douze flèches, et la colline pour juge.','L’arc se choisit au plaisir de l’œil. Ils tirent tous aussi droit que toi.','On m’a rendu des flèches plantées dans des choses que je ne nommerai pas.','Fendre une flèche ? J’ai vu ça quatre fois. Trois fois, c’était Griotte.']}]
 TI.peuple=()=>{for(const g of GENS){const n=naitre({...g,keeps:false});if(typeof dits==='object')dits[g.id]={l:g.lines};const r=RIV.find(r=>r.id===g.id);if(r){r.n=n;n.rival12=r;r.plume=r.k;r.k=0;r.etat='repos';r.arc=new A.Arc(r.arc,.58)}}}
 quarter='peuple';works.push(()=>TI.peuple())
 quarter='tir';works.push(()=>{post(-49.55,59.05,.40);meuble(-47.5,54.42,1.8,.5,0,true);meuble(-50.12,54.60,1.08,.66,0)})
}
//@@ cavalcade.js
'use strict'
// La cavalcade : la course de chevaux de la foire. Porte, rue des Bannières, Grande Place, quai, allée, Lices ; deux passages devant la tribune.
// La piste est une ligne : on sait où l'on en est (s, en mètres), à combien du milieu (u, à droite) et à quelle allure (v). Le cheval suit le chemin tout seul ;
// la main le déporte, le pousse, le retient et le fait sauter. Personne ne peut donc entrer dans un mur, et l'intérieur d'un virage est vraiment plus court.
// Trois formes : contre trois cavaliers (course), contre la montre et son propre fantôme (montre), course d'obstacles (haies).
const cavalcade12={vue:49,on:false}
{
 const C=cavalcade12,F=foire12,{res,glisse}=F,deg=PI/180,Va=V(),Vb=V()
 // ---- Le chemin, en mètres de la ville. Mesuré contre tout ce qui arrête, grand sapin et bonshommes de neige compris (outils : essais-foire/piste) -------------------------------------------------
 const ENTREE=[[0,23.5],[0,27],[0,31.5],[0,34.5],[.35,38],[.7,41.5],[.6,45],[.1,48.4],[0,52],[.6,56],[2.6,59.8],[6.5,62.6]]
 const BOUCLE=[[10,64.0],[13.8,65.8],[17.4,66.05],[21,66.1],[24.8,66.15],[28.8,66.3],[32.2,67.9],[34.5,71.3],[34.6,75.05],[34.8,77.5],[33.8,79.25],[33.2,79.85],[33.0,79.95],[30.8,79.4],[30.3,77.7],[30.9,76.15],[32.5,76.0],[32.7,74.3],[32.4,71.85],[31.0,69.5],[27.1,67.4],[26.6,67.95],[24.8,67.9],[21,67.95],[17.4,67.95],[14.0,66.96],[11.4,66.55],[8.4,67.5],[5.7,69.3],[2.7,71.05],[-.5,71.6],[-3.8,70.65],[-7.7,68.95],[-11.2,68.4],[-15.5,68.4],[-21,68.3],[-27,68.4],[-31.4,69.8],[-35.0,74],[-36.9,78.2],[-39.0,80.55],[-42.0,80.55],[-44.6,78.0],[-45.7,74],[-45.9,66],[-45.6,60.5],[-44.4,57.4],[-42.2,56.05],[-39.6,55.98],[-37.2,57.0],[-34.6,60.4],[-31.4,63.8],[-27,65.5],[-21,65.75],[-15.5,65.85],[-12.6,65.6],[-9,64.0],[-5,62.4],[0,61.9],[5,62.3]]
 const ARRIVEE=[-45.85,67.4],PAS=.5
 // Les haies, là où on les saute ; o : seulement dans la course d'obstacles ; un : au premier tour, on l'ôte pour l'arrivée. Les bottes barrent une moitié de la voie : cote -1 la gauche, 1 la droite.
 const HAIES=[{x:.68,z:42.6},{x:12.3,z:65.1,o:1},{x:28.2,z:66.3},{x:20.4,z:67.95,o:1},{x:0,z:71.6},{x:-19.2,z:68.35,o:1},{x:-45.75,z:74.4,un:1},{x:-34.2,z:60.9,o:1},{x:-19.2,z:65.8},{x:-5.17,z:62.52,o:1}]
 const BOTTES=[{x:5.4,z:62.5,cote:1},{x:7.0,z:68.35,cote:-1},{x:-45.9,z:63.6,cote:1},{x:-31.8,z:70.0,cote:-1,o:1},{x:-9.9,z:68.6,cote:1,o:1}]
 // ---- Le tracé : une seule courbe lisse, de la porte à la seconde arrivée, un point tous les cinquante centimètres --------------------------------------------
 const courbe=P=>{const O=[],n=P.length,L=(a,b)=>sqrt(max(1e-3,hypot(b[0]-a[0],b[1]-a[1])));for(let i=0;i<n-1;i++){const a=P[max(0,i-1)],b=P[i],c=P[i+1],e=P[min(n-1,i+2)],t1=L(a,b),t2=t1+L(b,c),t3=t2+L(c,e),m=max(2,Math.round(hypot(c[0]-b[0],c[1]-b[1])/.2));for(let k=0;k<m;k++){const q=t1+(t2-t1)*k/m,O2=[];for(const j of [0,1]){const A1=(t1-q)/t1*a[j]+q/t1*b[j],A2=(t2-q)/(t2-t1)*b[j]+(q-t1)/(t2-t1)*c[j],A3=(t3-q)/(t3-t2)*c[j]+(q-t2)/(t3-t2)*e[j],B1=(t2-q)/t2*A1+q/t2*A2,B2=(t3-q)/(t3-t1)*A2+(q-t1)/(t3-t1)*A3;O2.push((t2-q)/(t2-t1)*B1+(q-t1)/(t2-t1)*B2)}O.push(O2)}}O.push([...P[n-1]]);return O}
 const lisser=(P,k)=>{for(;k--;){const Q=P.map(p=>[...p]);for(let i=1;i<P.length-1;i++)for(const j of [0,1])P[i][j]=Q[i-1][j]*.25+Q[i][j]*.5+Q[i+1][j]*.25}return P}
 const egal=P=>{const O=[[...P[0]]];let r=PAS;for(let i=1;i<P.length;i++){const [x0,z0]=P[i-1],[x1,z1]=P[i],L=hypot(x1-x0,z1-z0);let u=r;while(u<=L){O.push([mix(x0,x1,u/L),mix(z0,z1,u/L)]);u+=PAS}r=u-L}return O}
 // Ce qui reste de libre autour d'un point, obstacles compris.
 const libre9=(x,z,S)=>{let m=9;for(const s of S){const dx=x-s.x,dz=z-s.z;let q;if(s.r)q=hypot(dx,dz)-s.r;else{let u=dx,v=dz;if(s.c!==undefined){u=dx*s.c-dz*s.s;v=dx*s.s+dz*s.c}q=hypot(max(0,abs(u)-s.w),max(0,abs(v)-s.d));if(!q)q=-.01}if(q<m)m=q}return m}
 // La ligne du milieu cherche le large : là où un banc ou une lanterne la serre d'un côté, elle s'en écarte d'un mètre au plus, pour que deux chevaux passent de front.
 const aise=(P,S)=>{const n=P.length,N=P.map((p,i)=>{const a=P[max(0,i-1)],b=P[min(n-1,i+1)],l=hypot(b[0]-a[0],b[1]-a[1])||1;return [-(b[1]-a[1])/l,(b[0]-a[0])/l]}),pres=P.map(([x,z])=>S.filter(s=>{const r=s.r||hypot(s.w,s.d);return abs(s.x-x)<r+3.4&&abs(s.z-z)<r+3.4})),D=new Float32Array(n),fixe=i=>i*PAS<11,courbe9=P.map((p,i)=>{const a=P[max(0,i-3)],b=P[min(n-1,i+3)];return ((a[0]+b[0]-2*p[0])*N[i][0]+(a[1]+b[1]-2*p[1])*N[i][1])/(9*PAS*PAS)}),plie=P.map((_,i)=>{let m=0;for(let j=max(0,i-7);j<=min(n-1,i+7);j++)if(abs(courbe9[j])>abs(m))m=courbe9[j];return m}) // vers le creux d'un virage, on ne bouge presque pas : il se refermerait
  const place=(i,o)=>min(1.72,libre9(P[i][0]+N[i][0]*o,P[i][1]+N[i][1]*o,pres[i]));for(let tour=0;tour<5;tour++){for(let i=0;i<n;i++){if(fixe(i)||!pres[i].length)continue;let o9=D[i],m=place(i,D[i])+.012;for(let k=-9;k<=9;k++){const o=k*.125;if(o*plie[i]>.10)continue;const g=place(i,o)-.05*abs(o)-.03*abs(o-D[i]);if(g>m){m=g;o9=o}}D[i]=mix(D[i],o9,.8)}for(let k=0;k<9;k++){let av=D[0];for(let i=1;i<n-1;i++){const c=D[i];D[i]=av*.25+c*.5+D[i+1]*.25;av=c}}}
  return egal(lisser(P.map(([x,z],i)=>[x+N[i][0]*D[i],z+N[i][1]*D[i]]),5))}
 C.tracer=()=>{
  if(C.X)return C;const fin=BOUCLE.findIndex(p=>p[0]===-45.9),S=solids.filter(s=>s.x>-62&&s.x<40&&s.z>26&&s.z<88&&!s.toile&&!(typeof s.view==='number'&&s.view===3)),P=aise(egal(lisser(egal(courbe([...ENTREE,...BOUCLE,...BOUCLE.slice(0,fin+7)])),14)),S),n=P.length,X=C.X=new Float32Array(n),Z=C.Z=new Float32Array(n),H=C.H=new Float32Array(n),K=C.K=new Float32Array(n),W=C.W=new Float32Array(n);C.n=n
  P.forEach(([x,z],i)=>{X[i]=x;Z[i]=z});for(let i=0;i<n;i++){const a=max(0,i-1),b=min(n-1,i+1),h=atan2(X[a]-X[b],Z[a]-Z[b]);H[i]=i?H[i-1]+angleDiff(h,H[i-1]):h}
  for(let i=0;i<n;i++){const a=max(0,i-3),b=min(n-1,i+3);K[i]=-(H[b]-H[a])/((b-a)*PAS)} // positif : on tourne à droite
  const brut=new Float32Array(n);for(let i=0;i<n;i++)brut[i]=libre9(X[i],Z[i],S)-.45
  const voie=(x,z)=>x>14&&x<30||x<-13.5&&x>-29?1.08:x>=30?1.25:x<-40&&z>58&&z<77?2.6:z<36?1.7:z<52?1.35:2.2;for(let i=0;i<n;i++){let m=9;for(let j=max(0,i-2);j<=min(n-1,i+2);j++)m=min(m,brut[j]);W[i]=clamp(min(m,voie(X[i],Z[i])),.30,3)}for(let k=0;k<4;k++)for(let i=1;i<n-1;i++)W[i]=min(W[i],(W[i-1]+W[i]+W[i+1])/3+.02)
  // Où l'on passe la ligne, et où tombent haies et bottes, à chaque tour.
  const pres=(x,z,r=1.1)=>{const L=[];for(let i=1;i<n-1;i++){const q=hypot(X[i]-x,Z[i]-z);if(q<r&&q<=hypot(X[i-1]-x,Z[i-1]-z)&&q<hypot(X[i+1]-x,Z[i+1]-z)&&(!L.length||i*PAS-L.at(-1)>6))L.push(i*PAS)}return L}
  C.passages=pres(...ARRIVEE,2.4);C.fin=C.passages.at(-1);C.depart=9.5;C.haies=[];C.bottes=[];HAIES.forEach((o,i)=>{for(const s of pres(o.x,o.z).slice(0,o.un?1:9))C.haies.push({...o,i,s})});BOTTES.forEach((o,i)=>{for(const s of pres(o.x,o.z))C.bottes.push({...o,i,s})});C.haies.sort((p,q)=>p.s-q.s);C.bottes.sort((p,q)=>p.s-q.s)
  // Les virages serrés, un par un : d'où à où, et jusqu'où ils se referment. Et le temps d'un galop égal, point par point : c'est la montre des trois cavaliers.
  C.virages=[];for(let i=floor(C.depart/PAS);i<n;i++){const k=abs(K[i]),v=C.virages.at(-1),q=i*PAS;if(k<.19)continue;if(v&&q-v.b<3.2){v.b=q;v.k=max(v.k,k)}else C.virages.push({a:q,b:q,k,g:Math.sign(K[i])})}C.virages=C.virages.filter(v=>v.b-v.a>1.4&&v.a<C.fin);for(const v of C.virages)v.v=clamp(sqrt(21/v.k),6.3,9.5)
  C.tr=new Float32Array(n);for(let i=1;i<n;i++)C.tr[i]=C.tr[i-1]+(i*PAS<C.depart?0:PAS/min(10.6,sqrt(21/max(.05,abs(K[i])))));return C
 }
 const lit=(A,s)=>{const x=clamp(s/PAS,0,C.n-1.001),i=floor(x);return mix(A[i],A[i+1],x-i)}
 // Un point de la piste : la place dans la ville, et le cap.
 C.en=(s,u=0,o={})=>{const h=lit(C.H,s);o.x=lit(C.X,s)+cos(h)*u;o.z=lit(C.Z,s)-sin(h)*u;o.h=h;return o}
 // ---- Le jeu ---------------------------------------------------------------------------------------------------------------------------------------------------
 C.niveaux=[{nom:'Au trot',dit:'Le cheval tient sa voie et saute presque seul.',v:.955,aide:1,mou:1.3,adv:[42.4,43.6,45.0]},{nom:'Au galop',dit:'À toi de prendre les virages et de lancer les sauts.',v:1,aide:.35,mou:.9,adv:[39.0,40.8,42.6]},{nom:'Ventre à terre',dit:'Tout va plus vite. Les autres aussi.',v:1.05,aide:0,mou:.5,adv:[38.6,39.7,40.9]}]
 const temps=s=>{const m=floor(s/60),r=s-m*60;return (m?m+' min ':'')+(m&&r<10?'0':'')+r.toFixed(2).replace('.',',')+' s'}
 C.temps=temps
 const gens=L=>L.map(M=>M.map(([n,s])=>[n,s]))
 const commun={niveaux:C.niveaux,ecrit:temps,bas:true}
 F.ordre.splice(2,0,'montre','haies')
 F.jeux.course={nom:'Contre trois cavaliers',court:'Trois cavaliers',lieu:'La porte',...commun,gens:gens([[['Rosemonde',40.4],['Ysolde',41.5],['Gaspard',42.6],['Garin',51.2]],[['Rosemonde',38.6],['Ysolde',40.2],['Gaspard',41.7],['Isaure',47.0]],[['Rosemonde',36.6],['Ysolde',37.7],['Gaspard',38.8],['Isaure',44.6]]])}
 F.jeux.montre={nom:'Contre la montre',court:'La montre',...commun,gens:gens([[['Rosemonde',38.4],['Ysolde',39.9],['Aubin',44.0]],[['Rosemonde',37.4],['Ysolde',38.9],['Aubin',43.0]],[['Rosemonde',36.2],['Ysolde',37.6],['Aubin',41.5]]])}
 F.jeux.haies={nom:'Course d’obstacles',court:'Les obstacles',...commun,gens:gens([[['Ysolde',39.0],['Rosemonde',40.4],['Garin',47.0]],[['Ysolde',38.4],['Rosemonde',39.9],['Garin',46.0]],[['Ysolde',37.4],['Rosemonde',39.0],['Garin',44.5]]])}
 const RIV=[
  {nom:'Rosemonde',long:'Rosemonde Cours-Vite',monture:'blanc',look:{armure:'argent',cape:'pourpre',cimier:'blanc',lame:'claire',blason:'soleil'},a:0xb04fc0,b:0xffffff,style:{elan:1,garde:.2,virage:.97,saut:.05},mot:'Essaie de voir autre chose que ma cape.'},
  {nom:'Gaspard',long:'Gaspard Tête-au-Vent',monture:'pie',look:{armure:'bronze',cape:'tournoi',cimier:'cornes',lame:'mer',blason:'renard'},a:0xf0a03c,b:0x7a3a1c,style:{elan:1.35,garde:.0,virage:.88,saut:.22},mot:'Premier au premier virage, c’est tout ce qui compte.'},
  {nom:'Ysolde',long:'Ysolde la Patiente',monture:'frison',look:{armure:'jade',cape:'foret',cimier:'eventail',lame:'claire',blason:'forge'},a:0x2f9a66,b:0xf6ead0,style:{elan:.55,garde:1,virage:1.02,saut:.03},mot:'La course se gagne à la fin. Comme la soupe.'}]
 C.rivaux=RIV
 // ---- Courir : la même règle pour tout le monde. c : {x : main, y : pousser ou retenir, saut} ------------------------------------------------------------------------
 const GS=11.5,VS=4.75
 const cavalier=(o={})=>({s:9.5,u:0,v:0,du:0,y:0,vy:0,end:1,h:0,saute:0,coup:0,fini:null,penal:0,haie:0,mainx:0,elan:0,pousse:0,...o})
 C.avance=(r,c,d,E)=>{
  const w=lit(C.W,r.s),k=lit(C.K,r.s),N=E.N,sol=r.y<=0&&r.vy<=0
  // L'allure : au naturel un bon galop ; pousser puise dans le souffle, retenir le rend.
  const veut=c.y<-.35?6.4:c.y>.35&&r.end>.02?13.0:10.6;r.pousse=mix(r.pousse,c.y>.35&&r.end>.02?1:0,min(1,d*4));r.end=clamp(r.end+d*(c.y>.35?-.17:c.y<-.35?.20:.055)*(sol?1:.3));let but=veut*N.v*(r.k||1)+r.elan
  if(r.arret!==undefined)but=max(0,(r.arret-r.s)*1.4);r.elan=max(0,r.elan-d*1.35);r.coup=max(0,r.coup-d);if(r.coup>0)but*=.62
  // Le virage serré : à la bonne allure il se prend à la corde, et qui a retenu son cheval avant d'y entrer en ressort comme une flèche ; trop vite, on part au large.
  const q9=C.virages[r.vi||0];if(q9){if(r.s<q9.a){if(c.y<-.35&&!c.aide&&r.s>q9.a-14)r.retenu=1}else if(r.s<q9.b){if(!r.vire){r.choc9=0;r.vire=r.v>q9.v*1.13?2:1;if(r.vire===2)E.large?.(r,q9)}but=min(but,q9.v*(r.vire===2?.70:1.06))}
   else{r.vi=(r.vi||0)+1;if(r.vire===2)r.coup=max(r.coup,.3);else if(r.retenu&&!r.choc9){r.elan=min(4,r.elan+2.2+2*clamp((q9.k-.22)/.3));r.end=min(1,r.end+.10);r.virages=(r.virages||0)+1;E.virage?.(r,q9)}r.retenu=r.vire=0}}
  const tenue=12.5*(r.adresse||1),fuite=k*r.v*r.v;if(sol){r.v+=clamp(but-r.v,(r.fini===null?-9:-15)*d,(r.v<5?9:3.6+2.4*r.elan)*d);if(abs(fuite)>tenue)r.v-=min(r.v*.9,(abs(fuite)-tenue)*.17*d)}
  const pousseE=clamp(-(fuite-Math.sign(fuite)*tenue*.55)*(abs(fuite)>tenue*.55?1:0)*(r.vire===2?.26:r.vire===1?.08:.16),-3.6,3.6),vx=sol?c.x*(2.5+.20*r.v)+pousseE:r.du;r.du+=(vx-r.du)*min(1,d*(sol?8.5:.8))
  const cosp=r.v/hypot(r.v,r.du||0)||1;r.s+=r.v*cosp*d/max(.45,1-k*r.u);r.u+=r.du*d
  if(abs(r.u)>w){const g=Math.sign(r.u),f=max(0,r.du*g);r.u=g*w;if(f>.7&&r.v>4){const large=abs(fuite)>tenue*1.5;r.v*=1-min(large?.40:.30,f*(large?.12:.055));if(large)r.coup=max(r.coup,.42);r.choc=min(1,f/4);if(f>1.7)r.choc9=1;r.du=-g*f*.42;E.frotte?.(r,g,f)}else r.du=min(0,r.du*g)*g}
  // Le saut. Trop tôt ou trop tard, on emporte la haie ; juste au bon endroit, on repart plus vite.
  if(c.saut&&sol&&r.v>3.5){r.vy=VS;r.y=.001;r.saute=1;r.appel=r.s;E.saute?.(r)}
  if(!sol||r.y>0){r.vy-=GS*d;r.y+=r.vy*d;if(r.y<=0){r.y=0;r.vy=0;r.saute=0;E.pose?.(r)}}
  // Au sol, c'est le poitrail qui arrive sur la haie ; en l'air, on juge au milieu du saut, et des sabots qui traînent la font trembler. Une haie à terre s'enjambe d'un petit bond.
  const bond=()=>{r.vy=2.3;r.y=max(r.y,.02);r.saute=1};for(const o of E.haies){if(o.s<r.der||o.s>r.s+1.05||r.vues.has(o))continue;const nez=o.s>r.s;if(nez&&r.y>=.20)continue;r.vues.add(o);const bas=nez||r.y<.50;if(bas){if(o.bas>t){if(r.y<.2)bond();continue}r.v*=N.aide===1?.70:.46;r.coup=N.aide===1?.5:.95;r.elan=0;r.touches=(r.touches||0)+1;bond();E.renverse?.(r,o)}else{r.nettes=(r.nettes||0)+1;const a=o.s-r.appel,b=r.v*.40,q=abs(a-b)/max(1,b);if(q<.42){r.elan=min(3.2,r.elan+(q<.2?2.3:1.3));r.end=min(1,r.end+(q<.2?.20:.10));E.beau?.(r,o,q<.2)}if(r.vy<0&&r.y<.80)E.frole?.(r,o)}}
  for(const o of E.bottes){if(o.s-r.s>1.35||o.s-r.s<-1.0||r.vues.has(o))continue;const g=o.cote,u0=g>0?.10*w:-w-.5,u1=g>0?w+.5:-.10*w;if(r.y<.62&&r.u>u0-.22&&r.u<u1+.22){r.vues.add(o);r.v*=.60;r.coup=.4;r.paille=(r.paille||0)+1;r.du=-g*2.6;E.botte?.(r,o)}}
  r.der=r.s;r.h=lit(C.H,r.s)-atan2(r.du,max(3,r.v))*.8;if(r.fini===null&&r.s>=C.fin){const trop=(r.s-C.fin)/max(1,r.v);r.fini=E.temps-trop+r.penal;E.arrive?.(r)}return r
 }
 // Choisir sa voie : loin des bottes, à un mètre et demi de qui court à côté, et jamais entre l'œil et toi quand il y a la place.
 const voie9=(r,E,but,w)=>{
  const b=E.bottes.find(o=>o.s>r.s&&o.s-r.s<14),V9=[but];if(b)V9.push(but=-b.cote*w*.72);if(r.voie!==undefined)V9.push(r.voie);const autour=[];for(const q of E.tous){if(q===r||q.fantome)continue;const e=q.s-r.s,devant=e>-3.1&&e<7.5,vue=q===E.moi&&e>=2.8&&e<9;if(!devant&&!vue)continue;autour.push([q.u,devant?6-.35*max(0,e):3]);V9.push(q.u+1.64,q.u-1.64)}
  if(autour.length){const but0=but;let m=1e9;for(const v of V9){const u=clamp(v,-w*.95,w*.95);let k=abs(u-but0)*.6+abs(u-r.u)*.25-(v===r.voie?.35:0);for(const [u9,f9] of autour)k+=f9*max(0,1.58-abs(u-u9));if(b&&(b.cote>0?u>.10*w-.34:u<-.10*w+.34))k+=30;if(k<m){m=k;but=u}}}return r.voie=but}
 // Ce que voit un cavalier de la ville : la haie qui vient, le virage qui suit, celui qu'il double.
 C.pense=(r,E,d)=>{
  const c=r.c??={x:0,y:0,saut:false},A9=r.A;c.saut=false;const loin=r.s+r.v*.62,k=lit(C.K,loin),w=lit(C.W,r.s+2),reste=(C.fin-r.s)/C.fin
  let but=clamp(k*9,-1,1)*w*.62*A9.virage+r.biais*w*.35;const h=E.haies.find(o=>o.s>r.s);if(h){const D=h.s-r.s,q=r.v*(.40+r.faute);if(D<q&&D>q-r.v*.05-.35&&r.y<=0&&!r.vues.has(h)&&r.prevu!==h){r.prevu=h;c.saut=true;r.faute=(Math.random()-.5)*2*(.10+A9.saut)}}
  but=voie9(r,E,but,w)
  c.x=clamp((clamp(but,-w*.92,w*.92)-r.u)*1.5-r.du*.22,-1,1);const kv=abs(lit(C.K,r.s+r.v*.45)),vi=C.virages[r.vi||0];if(r.vj!==(r.vi||0)){r.vj=r.vi||0;r.tard=Math.random()<(1-A9.virage)*3?2.4:0}c.y=vi&&r.s<vi.a&&r.v>vi.v*1.05&&vi.a-r.s<(r.v*r.v-vi.v*vi.v)/18+.7-r.tard?-1:0
  // Chacun mène sa course : l'un part à fond, l'autre garde son souffle pour la fin.
  const plan=reste>.55?A9.elan:1-.4*A9.garde+(reste<.34?A9.garde*1.2:0);if(c.y===0&&r.end>.18&&plan>.8&&kv<.12&&sin(r.s*.21+r.biais*5)>-.2*plan)c.y=1;return c
 }
 // Deux chevaux ne se traversent pas. D'une épaule à l'autre il faut un mètre et demi ; du nez de l'un à la queue de l'autre, trois mètres.
 // Là où la voie est large, on se pousse et l'on se frotte. Là où elle se serre, on passe l'un derrière l'autre : qui a le nez devant garde la place, l'autre retient son cheval à temps.
 const LARGE9=1.5,LONG9=2.85,etroit=s=>{for(let x=0;x<=14;x++)if(lit(C.W,s+x)*2<LARGE9+.06)return x;return 99}
 const epaule=(L,E,d=1/60)=>{
  const F9=E.file??=new Map(),r0=E.moi
  for(let tour=0;tour<2;tour++)for(let i=0;i<L.length;i++)for(let j=i+1;j<L.length;j++){
   const p=L[i],q=L[j],e=q.s-p.s,cle=i*8+j;if(abs(e)>LONG9+1.2){F9.delete(cle);continue}
   let tete=F9.get(cle);if(tete===undefined||abs(e)>1.3)F9.set(cle,tete=e>0);if(E.N.aide===1&&abs(e)<=1.3&&(p===r0||q===r0))F9.set(cle,tete=q===r0) // au trot, à égalité, la place est à toi
   const A9=tete?q:p,R9=tete?p:q,eg=A9.s-R9.s,f=q.u-p.u,m=LARGE9-abs(f),manque=LONG9-eg
   if(manque<=0){if(m>.25&&manque>-.6)R9.v=min(R9.v,A9.v+.4);continue}
   const ou=etroit(A9.s-1),file=ou<=1||m>.62&&eg>2.0;if(file||ou<99&&manque/2.5>ou/max(4,R9.v)-.12){R9.v=min(R9.v,max(3.6,A9.v-.4-min(2.6,manque*3)));if(file&&m>0){const mord=max(0,min(1.34-abs(f),2.55-eg));R9.s-=min(manque,((ou<=1?1.2:.5)+7*mord)*d);R9.der=min(R9.der,R9.s)}}
   if(m<=0)continue;const g=f?Math.sign(f):(i+j)%2?1:-1,k=min(m,1.7*d+m*.09),pp=max(0,lit(C.W,p.s)+g*p.u),pq=max(0,lit(C.W,q.s)-g*q.u),y=min(k-min(k/2,pp),pq),x=min(k-y,pp);p.u-=g*x;q.u+=g*y
   if((q.du-p.du)*g<0){const n=(p.du+q.du)/2;p.du=n-g*.3;q.du=n+g*.3}if(m>.08&&abs(e)<2.2)E.serre?.(p,q);if(m-x-y>.3&&!file&&eg>.5)R9.v=min(R9.v,A9.v-1.6)} // pas la place à trois de front
  for(const p of L){const w=lit(C.W,p.s);p.u=clamp(p.u,-w,w)}}
 C.ecarts={LARGE9,LONG9}
 C.large=s=>lit(C.W,s) // de quoi se déporter, de chaque côté du milieu
 // ---- Le décor de la course ------------------------------------------------------------------------------------------------------------------------------------------------
 // Cordes, fanions, bottes, haies, foule : on le monte à la première course, on le range après.
 const BOIS=0x7a4d2c
 // La haie se fait par mètres : une jardinière, du buis taillé, une lisse ; deux poteaux rayés la ferment. Large ou étroite, elle garde ses proportions.
 const metreHaie=M=>{M.box(0,.105,0,1,.17,.30,0x8a5a34,3);M.box(0,.195,0,1,.022,.33,0xa9713f,3);for(const s of [-1,1])M.box(s*.30,.10,-.158,.05,.13,.02,0xf6ead0,3)
  if(layered)for(let i=0;i<5;i++){futaie.touffe(M,-.40+i*.20,.33,.012*(i%2?1:-1),.165,{graine:40+i,n:7,nf:0,plat:.95,c:i%2?0x5d8f3a:0x548636,sway:.003});futaie.touffe(M,-.40+i*.20,.475,0,.135,{graine:60+i*3,n:6,nf:i%2?2:1,plat:.70,c:i%2?0x6a9c42:0x76a94a,fleurs:[0xffffff,0xf6c244,0xe0608a],sway:.003})}
  else for(let i=0;i<6;i++)M.ball(-.42+i*.168,.36,0,.155,.20,.17,i%2?0x5fa646:0x4f8f3a,6,7,{bump:.10})
  M.box(0,.625,0,1.012,.052,.062,0xfff6e4,3)}
 const poteauHaie=M=>{M.cyl(0,.44,0,.066,.072,.88,0xfff6e4,3,12);for(const y of [.24,.60])M.lathe(0,y,0,[[.070,-.075],[.0755,-.066],[.0745,.066],[.069,.075]],0xc8342a,3,12);M.lathe(0,.88,0,[[.066,0],[.092,.012],[.092,.030],[.050,.046],[.076,.088],[.090,.128],[.076,.170],[.040,.196],[0,.204]],0xf0b445,0,14);M.box(0,.04,0,.17,.08,.66,BOIS,3)}
 // Où sauter : trois chevrons dorés au sol, à la bonne foulée devant chaque haie. Ils s'allument quand c'est le moment. Largeur : deux, d'un bord à l'autre.
 const APPEL=4.3,chevrons=M=>{for(let i=0;i<3;i++){const z=.62-i*.62;for(const s of [-1,1])for(const [e,y,c] of [[.040,0,0x4a2412],[0,.005,0xffc22e]]){const P=[[0,y,z-.34-e*1.4],[s*(.88+e),y,z-e*.9],[s*(.88+e),y,z+.21+e*.6],[0,y,z-.13+e]];if(s>0)P.reverse();M.sheet(P,c,0,{single:true,glow:e?0:.55})}}}
 C.formes={metreHaie,poteauHaie,chevrons};C.appel=APPEL
 C.batir=()=>{
  if(C.g)return;C.tracer();const g=C.g=group(town);g.userData.q='course12';C.bord=[];const M=new Mason(),r=dice(77),n=C.n,U=[],G=group(g),fixes=[];let foule=[]
  const loinDe=(x,z,s,m)=>{for(let i=0;i<n;i+=2)if(abs(i*PAS-s)>7&&hypot(C.X[i]-x,C.Z[i]-z)<m)return false;return true},S=solids.filter(s=>s.x>-62&&s.x<40&&s.z>26&&s.z<88)
  // Un seul tour suffit : le second repasse au même endroit.
  const fin=min(C.passages.length>1?C.passages[1]:C.fin,C.fin)+6
  for(const c of [-1,1]){let prec=null;for(let s=C.depart+1;s<fin;s+=1.9){
   const w=lit(C.W,s),q=C.en(s,c*(w+.78)),y=ground(q.x,q.z),juge=c>0&&abs(s-C.passages[0]-1.4)<4.4,tas=C.bottes.some(o=>o.cote===c&&abs(o.s-s)<2.5),ok=!juge&&!tas&&libre9(q.x,q.z,S)>.22&&loinDe(q.x,q.z,s,1.35)&&!U.some(p=>hypot(p[0]-q.x,p[1]-q.z)<1.1);if(!ok){prec=null;continue}U.push([q.x,q.z])
   M.cyl(q.x,y+.46,q.z,.035,.045,.92,0xf6ead0,3,6);M.ball(q.x,y+.95,q.z,.058,.058,.058,0xf0b445,0,7);M.cyl(q.x,y+.02,q.z,.13,.10,.05,BOIS,3,7)
   if(prec){const [X,Y,Z]=prec,P=Array.from({length:6},(_,i)=>{const u=i/5;return [mix(X,q.x,u),mix(Y,y,u)+.80-.16*sin(PI*u),mix(Z,q.z,u)]});M.strand(P,()=>.018,0xc8342a,9,5);const m=P[2];M.sheet([[m[0],m[1],m[2],0],[mix(X,q.x,.55),m[1]-.0,mix(Z,q.z,.55),0],[mix(X,q.x,.48),m[1]-.24,mix(Z,q.z,.48),.03]],[0x2f6fd6,0xf5b52e,0x2f8f6a,0xf6ead0][U.length%4],9)}prec=[q.x,y,q.z]
   // Derrière la corde, des gens : seuls, par deux, un enfant devant.
   if(r()<.62&&!C.bottes.some(o=>o.cote===c&&abs(o.s-s)<3.2)){const b=C.en(s+r(-.5,.5),c*(w+1.62+r(0,.35)));if(libre9(b.x,b.z,S)>.24&&loinDe(b.x,b.z,s,2.0)&&!foule.some(p=>hypot(p.x-b.x,p.z-b.z)<.62))foule.push({x:b.x,z:b.z,h:b.h+c*PI/2+r(-.25,.25)})}}}
  // Les virages serrés se bordent de bottes.
  for(let s=C.depart;s<fin;s+=1.25){const k=lit(C.K,s+.6);if(abs(k)<.20)continue;const c=k>0?-1:1,w=lit(C.W,s),q=C.en(s,c*(w+.95));if(libre9(q.x,q.z,S)<.18||!loinDe(q.x,q.z,s,1.5))continue;{const y=ground(q.x,q.z),h=q.h+PI/2+r(-.06,.06);fixes.push([q.x,y,q.z,h]);C.bord.push([q.x,y+.262,q.z,h,1.04]);F.brins(M,q.x,y,q.z,h,.53,1,9);if(r()<.34)C.bord.push([q.x,y+.772,q.z,h+.16,.98])}}
  // Avant chaque virage serré et tout le long, des pavois à chevrons : on lit de loin de quel côté il tourne.
  const pavois=(x,y,z,h,g)=>M.at(x,y,z,h,()=>{for(const s of [-1,1])M.cyl(s*.34,.62,.05,.032,.038,1.24,BOIS,3,6);M.box(0,.98,0,.96,.62,.05,0xfff6e4,3);M.box(0,1.305,0,1.02,.05,.075,0xf0b445,3);M.box(0,.655,0,1.02,.05,.075,0xf0b445,3);for(let i=0;i<3;i++){const a=g*(-.33+i*.27);for(const e of [-1,1]){const P=[[a-g*.10,.98+e*.25],[a+g*.05,.98+e*.25],[a+g*.19,.98],[a+g*.04,.98]];if(e*g<0)P.reverse();for(const f of [1,-1])M.sheet((f>0?P:[...P].reverse()).map(q=>[q[0],q[1],f*.032,.004]),0xc8342a,9,{single:true})}}})
  C.pavois=[];for(const v of C.virages){if(v.a>fin)continue;const g=Math.sign(lit(C.K,(v.a+v.b)/2+.01)*(v.b-v.a>7?0:1)+lit(C.K,v.a+2)*.5)||v.g;for(const [s,e] of [[v.a-.6,1.25],[v.a+1.6,1.15],[v.a+3.6,1.15],[v.a+5.8,1.15]]){if(s>v.b+.5)continue;let pose=null;for(const x of [e,e+.35,e+.7,e+1.1]){const q=C.en(s,-g*(lit(C.W,s)+x));if(libre9(q.x,q.z,S)>.30&&loinDe(q.x,q.z,s,1.45)){pose=q;break}}if(!pose||C.pavois.some(p=>hypot(p.x-pose.x,p.z-pose.z)<1.25))continue;const o=C.en(max(C.depart,s-6.5));C.pavois.push({x:pose.x,z:pose.z});pavois(pose.x,ground(pose.x,pose.z),pose.z,atan2(o.x-pose.x,o.z-pose.z),g)}}
  // Au milieu de l'allée et de la descente, une corde basse sépare l'aller du retour.
  for(const [x0,x1] of [[-27.6,-15.4],[18.9,23.6]])for(let x=x0;x<=x1;x+=2.05){const y=ground(x,67);M.cyl(x,y+.31,67,.030,.038,.62,0xf6ead0,3,6);M.ball(x,y+.64,67,.046,.046,.046,0xf0b445,0,6);if(x+2.05<=x1){const Y=ground(x+2.05,67);M.strand(Array.from({length:5},(_,i)=>{const u=i/4;return [x+2.05*u,mix(y,Y,u)+.54-.10*sin(PI*u),67]}),()=>.015,0x2f6fd6,9,4)}}
  // L'arrivée : deux mâts, une bannière à damier, une ligne à damier sur le sable.
  {const q=C.en(C.passages[0]),w=2.95;M.at(q.x,0,q.z,q.h,()=>{for(const s of [-1,1]){M.cyl(s*w,2.45,0,.075,.10,4.9,0xf6ead0,3,9);for(let i=0;i<6;i++)M.lathe(s*w,.5+i*.72,0,[[.094,-.17],[.092,.17]],i%2?0xc8342a:0x2f6fd6,3,9);M.ball(s*w,5.02,0,.14,.14,.14,0xf0b445,0,10);M.lathe(s*w,0,0,[[.30,0],[.26,.16],[.12,.22]],limestone,2,9)}
   const X=14,Y=3;for(let i=0;i<X;i++)for(let j=0;j<Y;j++){const a=-w+2*w*i/X,b=-w+2*w*(i+1)/X,s=u=>.16*(1-(u/w)**2),y0=4.72-j*.27,y1=y0-.27;for(const f of [-1,1])M.sheet(f>0?[[a,y0-s(a),.02,.004],[b,y0-s(b),.02,.004],[b,y1-s(b),.02,.012],[a,y1-s(a),.02,.012]]:[[b,y0-s(b),.0,.004],[a,y0-s(a),.0,.004],[a,y1-s(a),.0,.012],[b,y1-s(b),.0,.012]],(i+j)%2?0x2a1d1c:0xfff6e4,9,{single:true})}
   for(let i=0;i<12;i++)for(let j=0;j<2;j++)if((i+j)%2)M.box(-2.75+i*.5,.022,-.25+j*.5,.5,.012,.5,0x3a2a22,0,{skip:'u'});else M.box(-2.75+i*.5,.022,-.25+j*.5,.5,.012,.5,0xfff6e4,0,{skip:'u'})})}
  // Le départ : une guirlande en travers du parvis, et la craie des quatre places.
  {const q=C.en(C.depart+2.3),w=2.35;M.at(q.x,0,q.z,q.h,()=>{for(const s of [-1,1]){M.cyl(s*w,2.45,0,.07,.10,4.9,0xf6ead0,3,9);M.ball(s*w,5.0,0,.14,.14,.14,0xf0b445,0,9);M.lathe(s*w,0,0,[[.28,0],[.24,.15],[.11,.2]],limestone,2,9)}M.strand(Array.from({length:9},(_,i)=>{const u=i/8*2-1;return [u*w,4.74-.30*(1-u*u),0]}),()=>.02,0xc8342a,9,5);for(let i=0;i<13;i++){const u=(i-6)/6.4,y=4.72-.30*(1-u*u);M.sheet([[u*w-.17,y,0,0],[u*w+.17,y,0,0],[u*w,y-.42,0,.035]],[0x2f6fd6,0xf6ead0,0xc8342a,0xf5b52e][i%4],9)}});for(const [s,u] of C.grille)M.at(0,0,0,0,()=>{const p=C.en(s+1.15,u);M.box(p.x,.021,p.z,.92,.012,.10,0xfff6e4,0,{ry:p.h,skip:'u'})})}
  // Sous chaque tas, une litière : elle reste quand les bottes s'envolent.
  for(const o of BOTTES){const h=C.bottes.find(k=>k.x===o.x&&k.z===o.z);if(!h)continue;const w=lit(C.W,h.s),u0=o.cote>0?.10*w:-w-.5,u1=o.cote>0?w+.5:-.10*w;for(let i=0;i<34;i++){const q=C.en(h.s+r(-.62,.62),r(u0-.2,u1+.2)),y=ground(q.x,q.z),a=r(tau),k=r(.06,.15);M.strand([[q.x-k*sin(a),y+.010,q.z-k*cos(a)],[q.x,y+.014+r(.010),q.z],[q.x+k*sin(a),y+.010,q.z+k*cos(a)]],()=>.0058,i%3?0xe6c676:0xc79a48,0,3)}}
  {const m=M.build(G,{receive:true,cast:false});if(!R.software&&m.geometry.index)morcele(m,(x,z)=>Math.floor(x/14+.5)+','+Math.floor(z/14+.5))} // par carrés de quatorze mètres : on ne dessine que ceux que l'on a devant soi
  // Haies, flèches d'appel, bottes : une forme de chaque, autant de places qu'il en faut (poseHaies).
  {const nombre=(f,n,mt=C.mat??=F.matiere())=>{const N=new Mason();f(N);const o=new T.InstancedMesh(N.geometry(),mt,n);o.count=0;o.frustumCulled=false;o.castShadow=!R.software;o.receiveShadow=true;G.add(o);o.userData.feuillu=N.feuillu;return o},l=HAIES.length
   C.mh=nombre(metreHaie,48);C.mp=nombre(poteauHaie,l*2);C.ma=nombre(chevrons,l,C.mat2??=F.matiere(true));C.ma.castShadow=false;C.ma.setColorAt(0,K8.setHex(0xffffff));C.mb=F.bottes(G,BOTTES.length*5+C.bord.length,false);C.mb.frustumCulled=false;for(const o of [C.mh,C.mp])o.castShadow=false;C.mp.setColorAt(0,K8.setHex(0xffffff));C.ms=new T.InstancedMesh(new T.BoxGeometry(1,1,1),new T.MeshBasicMaterial({colorWrite:false,depthWrite:false}),BOTTES.length*5+C.bord.length+l);C.ms.castShadow=!R.software;C.ms.frustumCulled=false;G.add(C.ms);C.eh=HAIES.map(()=>({bas:0,a:0,va:0,tr:-9}));C.tb=BOTTES.map((_,i)=>tas(i));C.mo=F.ombres(G,fixes.length+l+BOTTES.length*5);C.fixes=fixes.length;fixes.forEach(([x,y,z,h],i)=>C.mo.poser(i,x,y+.017,z,h,.58,.37))
   const f=C.mh.userData.feuillu;if(f?.n){const m0=futaie.matiere(0),m=C.mat3??=Object.assign(m0.clone(),{onBeforeCompile:m0.onBeforeCompile,customProgramCacheKey:m0.customProgramCacheKey});C.mv=new T.InstancedMesh(f.geometry(),m,48);C.mv.count=0;C.mv.frustumCulled=false;C.mv.receiveShadow=true;C.mv.visible=!!airs.uPret.value;if(!C.mv.visible)essences.feuillages.push(C.mv);G.add(C.mv)}else C.mv=null}
  // La foule, par quartier : elle lève les bras quand les chevaux passent.
  C.foules=[];const lots=[p=>p.z<53,p=>abs(p.x)<15.5,p=>p.x>=15.5,p=>p.x<=-15.5];for(const f of lots){const L=foule.filter(p=>f(p)&&!p.pris).slice(0,15);if(!L.length)continue;const N=new Mason(true),e={value:new T.Vector4(0,0,0,0)};for(const p of L){p.pris=true;const o={light:true,skin:pick(skins,floor(r(6))),hair:pick(hairs,floor(r(7))),top:pick([0x3f7257,0xb5552f,0x3f6fa8,0xc9a03a,0x7a4a9a,0xd98a58,0x2f8f6a,0xa03c33],floor(r(8))),low:pick([0x4a3a33,0x6a4a2a,0x33405a,0x5a2a24],floor(r(4))),laugh:r()<.7,style:pick(['court','carre','queue','long','boucle'],floor(r(5))),robe:r()<.4?pick([0x8a5aa8,0x6fa84c,0x9a4a30,0x3f7d8a],floor(r(4))):undefined,hat:r()<.34?pick(['beret','paille','bonnet','fichu'],floor(r(4))):undefined,hatColor:pick([0xb52a2a,0x2f6b46,0x2b5cad,0xf0b43c],floor(r(4)))};F.badaud(N,p.x,ground(p.x,p.z),p.z,p.h,o,r()<.22?.74:r(.94,1.08))}
   const m=N.build(G,{material:cityMaterial({uGait:e,uLook:{value:new T.Vector4(0,0,0,0)}}),receive:false,cast:false}),c=L.reduce((q,p)=>[q[0]+p.x/L.length,q[1]+p.z/L.length],[0,0]);C.foules.push({m,e,c,v:0,L})}
  // Le drapeau à damier, dans la main d'un spectateur près de la ligne.
  {const D=group(G),q=C.en(C.passages[0],-(lit(C.W,C.passages[0])+.75));D.position.set(q.x,1.0,q.z);D.rotation.y=q.h;const N=new Mason();N.cyl(0,.75,0,.018,.022,1.6,BOIS,3,6);for(let i=0;i<6;i++)for(let j=0;j<4;j++){const s=(i+.0)/6,x0=i*.17,y0=1.50-j*.17;for(const f of [-1,1])N.sheet(f>0?[[x0,y0,0,.01*i],[x0+.17,y0,0,.01*(i+1)],[x0+.17,y0-.17,0,.01*(i+1)],[x0,y0-.17,0,.01*i]]:[[x0+.17,y0,-.004,.01*(i+1)],[x0,y0,-.004,.01*i],[x0,y0-.17,-.004,.01*i],[x0+.17,y0-.17,-.004,.01*(i+1)]],(i+j)%2?0x2a1d1c:0xfff6e4,9,{single:true})}N.build(D,{receive:false});C.drapeau=D}
  C.montre(false)
 }
 C.grille=[[9.6,-.78],[9.6,.78],[6.4,-.78],[6.4,.78]];C.montre=on=>{if(!C.g)return;C.on=on;C.g.visible=on;seen=''}
 {const avant=enVue;enVue=function(k,x,z){return avant(k,x,z)+(C.on?' course12':'')}}
 // ---- Ce qui bouge sur la piste ------------------------------------------------------------------------------------------------------------------------------------------------------
 const M8=new T.Matrix4(),Q8=new T.Quaternion(),E8=new T.Euler(0,0,0,'YXZ'),S8=V(),P8=V(),K8=new T.Color(),met=(m,n,x,y,z,rx,ry,sx=1)=>{m.setMatrixAt(n,M8.compose(P8.set(x,y,z),Q8.setFromEuler(E8.set(rx,ry,0)),S8.set(sx,1,1)))}
 // Un tas de bottes : deux ou trois côte à côte, une de moins par-dessus. Là où il barre la voie, et nulle part ailleurs.
 const tas=i=>{const o=BOTTES[i],h=C.bottes.find(k=>k.i===i);if(!h)return [];const w=lit(C.W,h.s),g=o.cote,u0=g>0?.10*w:-w-.5,u1=g>0?w+.5:-.10*w,n=max(2,Math.round((u1-u0)/1.0)),l=(u1-u0)/n,L=[];L.s=h.s;L.w=w;L.g=g
  for(let e=0;e<2;e++)for(let k=0;k<n-e;k++){const u=u0+(k+.5+e*.5)*l,q=C.en(h.s+.06*sin(k*7+e*3+i),u);L.push({n:L.length,u,e,l:l*.985,x0:q.x,z0:q.z,y0:ground(q.x,q.z)+.262+e*.512,h0:q.h+.09*sin(k*5+i*3+e*2)})}remonte(L);return L}
 const remonte=L=>{L.epars=false;for(const b of L)Object.assign(b,{x:b.x0,y:b.y0,z:b.z0,ry:b.h0,rx:0,vx:0,vy:0,vz:0,wx:0,wy:0,vif:false})}
 // Percuté, le tas s'ouvre : les bottes partent devant le cheval et vers le dehors, roulent, et finissent à plat.
 const eparpille=(L,r)=>{const f=[-sin(r.h),-cos(r.h)],d=[cos(r.h),-sin(r.h)];L.epars=true;for(const b of L){const pres=abs(b.u-r.u)<1.05,k=pres?1:b.e?.7:.35,l9=L.g*clamp((L.w+.85-L.g*b.u)*1.7,.5,4.6)*k,v9=(r.v*1.06+.6*Math.random())*k;Object.assign(b,{vif:true,vx:f[0]*v9+d[0]*l9,vz:f[1]*v9+d[1]*l9,vy:(1.5+1.1*Math.random()+.6*b.e)*k,wx:-(3+4*Math.random())*k,wy:L.g*(1+3*Math.random())*k*-1})}}
 const roule=(b,d)=>{b.vy-=9.8*d;b.x+=b.vx*d;b.y+=b.vy*d;b.z+=b.vz*d;b.ry+=b.wy*d;b.rx+=b.wx*d;const s=ground(b.x,b.z)+abs(cos(b.rx))*.262+abs(sin(b.rx))*.298;if(b.y<=s){b.y=s;if(b.vy<0)b.vy*=-.24;const k=Math.exp(-d*5.2),but=Math.round(b.rx/(PI/2))*PI/2;b.vx*=k;b.vz*=k;b.wy*=k;b.wx=(but-b.rx)*10;if(hypot(b.vx,b.vz)<.06&&abs(but-b.rx)<.012&&abs(b.vy)<.12)b.vif=false}}
 const ombre9=(n,x,y,z,ry,rx,a9,b9,c9)=>C.ms.setMatrixAt(n,M8.compose(P8.set(x,y,z),Q8.setFromEuler(E8.set(rx,ry,0)),S8.set(a9,b9,c9)))
 const voit9=(x,z,r)=>{if(R.software||typeof oeil14==='undefined')return true;const w=toWorld(x,z);return oeil14.voit(w.x,.8,w.z,r)}
 const poseHaies=(E,d)=>{let n=0,k=0,l=0,q9=0,o9=C.fixes,s9=0;const r=E.moi,ici9=C.en(r.s,r.u);let juste=false
  HAIES.forEach((o,i)=>{const h=C.haies.find(k=>k.i===i),st=C.eh[i];if(!h||!E.haies.some(k=>k.i===i)||o.un&&r.s>h.s+26)return
   if(st.bas>0){st.va+=(st.a<1.5?16:0)*d;st.a=min(1.5,st.a+st.va*d);if(t>st.bas){st.a=max(0,st.a-d*3);if(!st.a){st.bas=0;st.va=0}}}
   const w=lit(C.W,h.s)+.42,c=C.en(h.s);if(!voit9(c.x,c.z,w+2.5))return;const y=ground(c.x,c.z)+.01,u9=t-st.tr,a9=-st.a-(u9<1.2&&u9>=0?.17*Math.exp(-u9*4)*sin(u9*15):0),m=max(2,Math.round(2*w/1.02)),sx=2*w/m,rx=cos(c.h),rz=-sin(c.h)
   for(let j=0;j<m&&n<48;j++){const u=(j+.5)*sx-w;met(C.mh,n,c.x+rx*u,y,c.z+rz*u,a9,c.h,sx);C.mv?.setMatrixAt(n,M8);n++}const v=E.haies.find(q=>q.i===i&&q.s>r.s),D=v?v.s-r.s:99,b=r.v*.40,oui=r.fini===null&&r.y<=0&&r.v>3.5&&D<b*1.30&&D>b*.70;if(oui&&v===E.haies.find(q=>q.s>r.s))juste=true
   for(const s of [-1,1]){C.mp.setColorAt(k,oui?K8.setRGB(1.55,1.28,.72):K8.setRGB(1,1,1));met(C.mp,k++,c.x+rx*w*s,y,c.z+rz*w*s,a9,c.h)}C.mo.poser(o9++,c.x,y+.008,c.z,c.h,w,.24);ombre9(s9++,c.x-.33*sin(-a9)*sin(c.h),y+.33*cos(a9),c.z-.33*sin(-a9)*cos(c.h),c.h,a9,2*w,.64,.26)
   const p=C.en(h.s-APPEL),e=C.en(h.s-APPEL+.8),f=C.en(h.s-APPEL-.8);met(C.ma,l,p.x,ground(p.x,p.z)+.020,p.z,atan2(ground(e.x,e.z)-ground(f.x,f.z),1.6),p.h,lit(C.W,h.s-APPEL));C.ma.setColorAt(l++,oui?K8.setRGB(1.9,1.7,1.25):K8.setRGB(.95,.95,.95))})
  C.tb.forEach((L,i)=>{if(!E.bottes.some(k=>k.i===i))return;if(L.epars&&r.s>L.s+34&&!E.tous.some(q=>!q.fantome&&abs(q.s-L.s)<12))remonte(L);for(const b of L){if(b.vif&&d)roule(b,d);C.mb.placer(q9++,b.x,b.y,b.z,b.ry,b.rx,b.l/1.02,1,i*5+b.n);ombre9(s9++,b.x,b.y,b.z,b.ry,b.rx,b.l,.50,.56);if(!b.e||L.epars){const y=ground(b.x,b.z),e=1-.35*clamp((b.y-y-.27)*1.4);C.mo.poser(o9++,b.x,y+.017,b.z,b.ry,.58*b.l*e,.37*e)}}})
  C.bord.forEach(([x,y,z,h,l9],i)=>{if(hypot(x-ici9.x,z-ici9.z)>44||!voit9(x,z,2.2))return;C.mb.placer(q9++,x,y,z,h,0,l9/1.02,1,i);ombre9(s9++,x,y,z,h,0,l9,.50,.56)})
  for(const [m,c] of [[C.mh,n],[C.mv,n],[C.mp,k],[C.ma,l],[C.mb,q9],[C.mo,o9],[C.ms,s9]])if(m){m.count=c;m.instanceMatrix.needsUpdate=true}for(const m of [C.ma,C.mp])if(m.instanceColor)m.instanceColor.needsUpdate=true
  if(F.dom&&C.juste!==juste){C.juste=juste;document.body.classList.toggle('juste12',juste)}}
 // ---- Le cheval en l'air ----------------------------------------------------------------------------------------------------------------------------------------------------------
 // Le haras pose ses pieds au sol ; pendant un saut, ils se replient sous lui, l'avant d'abord, l'arrière ensuite.
 {const avant=rideStep;rideStep=function(p,d,v,turn){avant(p,d,v,turn);const q=p.saut12,s=p.ride?.horse;if(!q||!s){if(q===null&&s){s.stand();p.saut12=undefined}return}
  const u=q.u,plie=sin(PI*clamp(u))**.7,b=.24*cos(PI*clamp(u*1.05));s.feet.forEach((f,i)=>{const av=i<2,[x,z]=s.spot(i,(av?-.30+.42*plie:.34-.30*plie*u));f.x=x;f.z=z;f.u=.5;f.from=0;f.lift=0;f.y=s.at.y+(av?.06+.46*plie*(1-.35*u)+b:.04+.40*plie*(.45+.55*u)-b)});p.ride.lean*=.5}}
 // ---- Une course ------------------------------------------------------------------------------------------------------------------------------------------------------------------------
 const place9=(p,r)=>{const q=C.en(r.s,r.u),w=toWorld(q.x,q.z),H=p.h;p.x=w.x;p.z=w.z;p.h=gateAngle+r.h;p.floor=ground(q.x,q.z)+r.y;if(p.ride)p.ride.v=r.v;if(r.saute)p.saut12={u:clamp(.5-r.vy/(2*VS))};else if(p.saut12)p.saut12=null;return H}
 const champ9=(v,mini)=>max(v,2*Math.atan(Math.tan(mini*deg/2)/(camera.aspect||1.4))/deg)
 // Dans une épingle, l'œil monte et se rapproche : il passe au-dessus des filets, des étals et des poteaux, et l'on voit où va la piste.
 C.cadre={haut:1.35,pres:.7}
 // Pour le tableau d'arrivée : un coin de pré libre, à cinq mètres du museau, d'où l'on voit le cheval de trois quarts.
 // On essaie trente places et on garde celle où rien ne passe devant lui : ni mur, ni pavois, ni spectateur trop près de l'œil. Ce qui tombe derrière le tableau ne gêne pas.
 const coin9=r=>{const S=solids.filter(s=>s.x>-62&&s.x<-20&&s.z>40&&s.z<90),s9=max(r.s,r.arret||0),b=C.en(s9,r.range||0),h0=lit(C.H,s9),A9=camera.aspect||1.4,couche=A9>1?1:0,tv=Math.tan(champ9(52,40)*deg/2)*A9,cw=min(430,.46*innerWidth)/innerWidth+.032,monde=[...(C.foules||[]).flatMap(q=>q.L),...folk.filter(n=>!n.absent&&!n.hors11&&n.x>-60)].map(p=>[p.x,p.z,.42]).concat((C.pavois||[]).map(p=>[p.x,p.z,.55]));let mieux=null
  for(const D of [5.2,4.7,4.2])for(const a9 of [.62,-.62,.9,-.9,.35,-.35,1.2,-1.2,1.5,-1.5]){const h=h0+PI+a9,f0=-sin(h),f1=-cos(h),ex=b.x-f0*D,ez=b.z-f1*D,k9=cw*D*tv*couche,L=hypot(D,k9),g0=(f0*D-f1*k9)/L,g1=(f1*D+f0*k9)/L,moi=-k9/D/tv;let c=(5.2-D)*.3+(libre9(ex,ez,S)<.4?8:0);for(const u of [.2,.4,.6])if(libre9(ex+f0*D*u,ez+f1*D*u,S)<.10)c+=3
   for(const [x9,z9,q] of monde){const X=x9-ex,Z=z9-ez,z=X*g0+Z*g1;if(z>D-.8)continue;if(z<.3){if(hypot(X,Z)<.7)c+=6;continue}const n=(Z*g0-X*g1)/(z*tv),w=q/(z*tv);if(abs(n)-w>1)continue;c+=couche&&n-w>1-2*cw?.1:abs(n-moi)<.36+w?5+w*4:w*3}
   if(!mieux||c<mieux.c)mieux={a:a9,D,c}}return mieux}
 const plan=(p,d)=>{
  const r=p.moi,serre=(a,b)=>{let m=0;for(let q=a;q<=b;q++)m=max(m,abs(lit(C.K,r.s+q)));return ease(clamp((m-.24)/.16))},vire=serre(-4,4),monte=serre(-9,4)
  const A9=camera.aspect||1.4,s9=clamp((A9-.5)/.8),e=clamp((r.v-6)/8),D=mix(5.4,4.6,s9)+.5*e-C.cadre.pres*monte,H9=mix(mix(3.05,2.28,s9),2.28,ease(clamp((39-r.s)/5)))+C.cadre.haut*monte,o=p.o // rue des Bannières, l'œil reste bas, même au téléphone debout : il passe sous les guirlandes, jamais au travers
  if(p.etat==='avant'&&p.T<1.8){const u=ease(p.T/1.8),c=C.en(C.depart+5.3,mix(-1.55,1.25,u)),b=C.en(C.depart-1.4,mix(.25,-.1,u));return {E:[c.x,ground(c.x,c.z)+mix(1.05,1.45,u),c.z],C:[b.x,1.46,b.z],fov:champ9(48,42),w:20,colle:true}}
  const net=p.etat==='avant'&&p.T<1.9;if(p.etat==='photo'){const c=C.en(C.fin+2.9,mix(4.35,4.05,min(1,p.T*.4))),b=C.en(C.fin+.3,-.3);return {E:[c.x,1.12,c.z],C:[b.x,1.52,b.z],fov:champ9(51,48),w:60,colle:true}}
  if(p.etat==='apres'){ // l'œil attend devant et de côté, là où rien ne gêne : le cavalier entier, à gauche du tableau couché, au-dessus de lui debout
   const b=C.en(r.s,r.u),couche=A9>1?1:0,q=p.coin??=coin9(r),D9=q.D+mix(.5,0,s9),h9=r.h+PI+q.a+.05*sin(t*.3),ex=b.x+D9*sin(h9),ez=b.z+D9*cos(h9),fx=(b.x-ex)/D9,fz=(b.z-ez)/D9,fv=champ9(52,40),k9=(min(430,.46*innerWidth)/innerWidth+.032)*D9*Math.tan(fv*deg/2)*A9*couche,y=ground(b.x,b.z);return {E:[ex,y+1.55,ez],C:[b.x-fz*k9,y+(couche?1.62:mix(.62,.55,clamp((A9-.5)/.2))),b.z+fx*k9],fov:fv,w:6,colle:p.T<.05}}
  // L'œil se tient un peu de côté, vers l'intérieur du virage qui vient : le cavalier laisse voir la haie et la suite de la piste.
  {const k=lit(C.K,r.s+8);if(abs(k)>.05)p.flanc=Math.sign(k)}const cote9=glisse(p.fl??=res(0),(p.flanc||1)*mix(.36,.66,s9)*clamp((min(lit(C.W,r.s-D),lit(C.W,r.s-D*.5))-.45)/.6),1.7,d||0)
  const me=C.en(r.s,r.u),c=C.en(r.s-D,r.u*.72+cote9),b=C.en(r.s+5.4+2*e,r.u*.55+cote9),h=glisse(p.hs??=res(lit(C.H,r.s)),lit(C.H,r.s),6,d||0),fx=-sin(h),fz=-cos(h);if(vire){c.x=mix(c.x,me.x-fx*D,vire);c.z=mix(c.z,me.z-fz*D,vire);b.x=mix(b.x,me.x+fx*3.4,vire);b.z=mix(b.z,me.z+fz*3.4,vire)}
  {const u=atan2(b.x-c.x,b.z-c.z),v=atan2(me.x-c.x,me.z-c.z),k=angleDiff(u,v),lim=mix(.14,.27,s9);if(abs(k)>lim){const q=v+Math.sign(k)*lim,L=hypot(b.x-c.x,b.z-c.z);b.x=c.x+sin(q)*L;b.z=c.z+cos(q)*L}}
  const y=max(ground(c.x,c.z),ground(me.x,me.z)-.5),y1=ground(b.x,b.z);return {E:[c.x,y+H9+r.y*.30,c.z],C:[b.x,mix(y1,ground(lit(C.X,r.s),lit(C.Z,r.s)),.5)+1.22+r.y*.35,b.z],fov:champ9(56+9*e+4*r.pousse+3*min(1,r.elan/2),44+6*e),w:9,colle:net}
 }
 // Ce qui passe entre l'œil et toi s'efface en un clin d'œil (F.fondu) : ni verre ni brume.
 const Oq2={},refaire=q=>{q.fondu?.finit();q.fondu=null}
 const eclaircir=(p,d=0)=>{const E=p.E,r=p.moi;if(!E)return;const M9=C.en(r.s,r.u,Oq),mx=M9.x-E[0],mz=M9.z-E[2],L=hypot(mx,mz)||1,fx=mx/L,fz=mz/L,joue=p.etat!=='avant'||p.T>1.85
  for(const q of p.tous){if(!q.p)continue;const c=C.en(q.s,q.u,Oq2),hx=-sin(q.h),hz=-cos(q.h),f=q.fondu??=F.fondu(q.p.root);let gene=false;if(joue)for(let k=-1.1;k<=1.4;k+=.5){const x=c.x+hx*k-E[0],z=c.z+hz*k-E[2],a9=x*fx+z*fz,l=abs(x*fz-z*fx);if(a9>-.4&&a9<L-.9&&l<.74+.62*clamp(a9/L)||hypot(x,z)<1.55){gene=true;break}}
   let but=gene?0:1;if(q.fantome&&but&&abs(q.s-r.s)<2.6&&abs(q.u-r.u)<1.3)but=.34;f.vers(but,d);q.gene=gene;if(q.fantome&&p.spectre)p.spectre.m.opacity=.52*f.v;q.p.shadow.visible=f.v>.5&&!q.fantome}}
 // Le fanion de qui te talonne, au ras du bas de l'image : du côté où il vient, plus grand quand il est près.
 const talons=p=>{const L=p.h9?.talons;if(!L)return;const V9=[];for(const [q,o] of L){const e=p.moi.s-q.s,on=p.etat==='court'&&p.moi.fini===null&&e>.95&&e<12&&(q.gene||e>4);if(on)V9.push({o,e,x:clamp((q.u-p.moi.u)*.11,-.28,.28)*innerWidth});else o.classList.remove('la')}
  V9.sort((x,y)=>x.e-y.e);V9.splice(2).forEach(q=>q.o.classList.remove('la'));if(V9.length===2){const [x,y]=V9[0].x<=V9[1].x?V9:[V9[1],V9[0]],m=max(0,112-(y.x-x.x))/2;x.x-=m;y.x+=m}
  for(const q of V9){q.o.classList.add('la');q.o.style.transform=`translateX(${q.x.toFixed(1)}px) translateX(-50%) scale(${(.80+.35*(1-clamp((q.e-1)/11))).toFixed(3)})`}}
 // ---- Le vent de la course --------------------------------------------------------------------------------------------------------------------------------------------------------------
 // Quelques filets blancs au ras du sol, laissés par qui galope, et la poussière de ses sabots.
 const NF=30,filet9=()=>{const g=new T.BufferGeometry(),P=[],K=[],I=[],n=8;for(let i=0;i<=n;i++){const u=i/n,w=.5*sin(PI*u)**.7,y=.020*sin(u*7),a9=sin(PI*u)**1.4;for(const s of [-1,1]){P.push(s*w,y,.5-u);K.push(1,1,1,a9)}}for(let i=0;i<n;i++){const a9=i*2;I.push(a9,a9+1,a9+2,a9+1,a9+3,a9+2)}g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('color',new T.Float32BufferAttribute(K,4));g.setIndex(I);return g}
 const souffler=(p,d)=>{
  if(!C.mf){C.mf=new T.InstancedMesh(filet9(),new T.MeshBasicMaterial({color:0xffffff,vertexColors:true,transparent:true,opacity:.62,depthWrite:false,side:T.DoubleSide}),NF);C.mf.frustumCulled=false;C.mf.renderOrder=3;C.g.add(C.mf);C.filets=[]}
  const L=C.filets;for(const f of L)f.t+=d;while(L.length&&L[0].t>L[0].vie)L.shift()
  if(d&&p.etat!=='avant')for(const q of p.tous){if(q.fantome||q.p&&!q.p.root.visible||q.v<7||q.s-p.moi.s>24)continue;const moi=q===p.moi,loin=abs(q.s-p.moi.s)
   q.vent=(q.vent||0)+d*(moi?15:7)*clamp((q.v-8.2)/3)*(q.elan>.6?1.6:1);if(q.vent>1&&L.length<NF){q.vent-=1;const s=Math.random()<.5?-1:1,o=C.en(q.s-.5-1.5*Math.random(),q.u+s*(.50+.55*Math.random()));L.push({x:o.x,z:o.z,h:o.h,y:ground(o.x,o.z)+q.y*.8+.05+.34*Math.random()**2,l:1.1+1.5*Math.random(),t:0,vie:.30+.16*Math.random()})}
   if(q.y<=0&&(q.pous=(q.pous||0)-d)<=0&&loin<20&&typeof fumees==='object'){q.pous=moi?.13:.20;const o=C.en(q.s-.95,q.u+(Math.random()-.5)*.36),w=toWorld(o.x,o.z),terre=o.x<-30||o.z>57&&o.x<-24;fumees.poussiere?.(w.x,ground(o.x,o.z)+.02,w.z,{n:terre?2:1,h:gateAngle+q.h+PI,v:1.1,ouvert:1.3,taille:terre?.28:.24,force:terre?.30:.22,vie:.55,haut:.32,rayon:.16,teinte:terre?fumees.teintes?.terre:undefined})}}
  L.forEach((f,i)=>{const u=f.t/f.vie,g=ease(clamp(u*4)),l=f.l*g*(1-.35*u),w=.034*(1-u*u);met(C.mf,i,f.x,f.y,f.z,0,f.h);C.mf.setMatrixAt(i,M8.scale(S8.set(w,1,l)))});C.mf.count=L.length;C.mf.instanceMatrix.needsUpdate=true}
 const suis=(p,d)=>{const q=plan(p,d),o=p.o;for(let i=0;i<3;i++)if(q.colle){o.E[i].x=q.E[i];o.C[i].x=q.C[i];o.E[i].v=o.C[i].v=0}else{glisse(o.E[i],q.E[i],q.w*1.15,d);glisse(o.C[i],q.C[i],q.w*.95,d)}q.colle?(o.f.x=q.fov,o.f.v=0):glisse(o.f,q.fov,min(q.w,6),d);C.vue=o.f.x;const k=p.secousse;p.secousse=max(0,k-d*2.4);p.E=o.E.map((x,i)=>x.x+(k?.05*k*k*sin(t*(61+i*13)):0));p.C=o.C.map(x=>x.x)}
 const oeil=()=>{const p=pastime;if(p?.kind!=='course'||!p.E||sheet)return false;const e=toWorld(p.E[0],p.E[2]),c=toWorld(p.C[0],p.C[2]);camera.position.set(e.x,p.E[1],e.z);camera.lookAt(c.x,p.C[1],c.z);return true}
 // ---- La main ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
 // Le pouce se pose où il veut : à gauche, à droite, le cheval se déporte ; vers le haut il pousse, vers le bas il retient. Un coup sec vers le haut, un second doigt ou le bouton doré : il saute.
 const doigt=(p,quoi,e)=>{
  const n=F.ms();if(quoi==='down'){if(['photo','avant'].includes(p.etat)&&p.T>.4)p.presse=true;const or=e.target?.closest?.('#act');if(or||p.pouce){p.cmd.saut=true;return true}p.pouce={id:e.pointerId,x:e.clientX,y:e.clientY,ax:e.clientX,ay:e.clientY,t:n,vy:0};return true}
  const q=p.pouce;if(!q||q.id!==e.pointerId)return quoi!=='move';if(quoi==='move'){const m=max(.004,(n-q.t)/1000),vy=(q.ay-e.clientY)/m;q.vy=mix(q.vy,vy,.5);if(q.vy>1500&&q.y-e.clientY>38&&!q.fait){q.fait=true;p.cmd.saut=true}if(q.vy<300)q.fait=false;q.ax=e.clientX;q.ay=e.clientY;q.t=n;const L=min(innerWidth,innerHeight)*.105;p.mx=clamp((e.clientX-q.x)/L,-1,1);p.my=clamp((q.y-e.clientY)/L,-1,1);if(abs(e.clientX-q.x)>L*1.25)q.x=e.clientX-Math.sign(e.clientX-q.x)*L*1.25;if(abs(e.clientY-q.y)>L*1.3)q.y=e.clientY+Math.sign(q.y-e.clientY)*L*1.3;montrePouce(p);return true}
  p.pouce=null;p.mx=p.my=0;montrePouce(p);return true}
 let rond=null;const montrePouce=p=>{if(!F.dom)return;const b=F.scene();if(!rond||!rond.isConnected){rond=F.el('div','pouce12',F.el('i'));b.append(rond)}const q=p.pouce;rond.classList.toggle('la',!!q);if(q){rond.style.transform=`translate(${q.x}px,${q.y}px)`;const L=min(innerWidth,innerHeight)*.075;rond.firstChild.style.transform=`translate(${p.mx*L}px,${-p.my*L}px)`}}
 // ---- L'écran -----------------------------------------------------------------------------------------------------------------------------------------------------------------------------
 const ecran=p=>{const b=F.scene();if(!b)return;p.h9={rang:F.el('strong','rang9'),temps:F.el('span','temps9'),tour:F.el('em','tour9'),souffle:F.el('i'),fil:F.el('div','fil12')};const g=F.el('div','selle12',p.h9.rang,F.el('div','',p.h9.temps,p.h9.tour),F.el('div','souffle12',p.h9.souffle));p.h9.pts=p.tous.map(r=>{const o=F.el('i',r===p.moi?'moi':'');o.style.setProperty('--a',F.couleur(r.a));p.h9.fil.append(o);return o});b.append(g,p.h9.fil);if(p.forme==='course'){const L=F.el('div','talons12');p.h9.talons=p.tous.slice(1).map((q,i)=>{const o=F.el('div','talon12',F.el('i'),F.el('span','',RIV[i].nom));o.style.setProperty('--a',F.couleur(q.a));L.append(o);return [q,o]});b.append(L)}}
 const peint=p=>{const h=p.h9;if(!h)return;const r=p.moi,L=C.fin-C.depart,rang=p.tous.filter(q=>q!==r&&!q.fantome&&(q.fini!==null?r.fini===null||q.fini<r.fini:r.fini===null&&q.s>r.s)).length+1;p.rang=rang;const c=p.forme==='course'?rang+(rang===1?'er':'e'):'';if(h.r!==c){h.r=c;h.rang.textContent=c;h.rang.classList.remove('saute');void h.rang.offsetWidth;h.rang.classList.add('saute')}h.temps.textContent=temps(p.temps+(r.penal||0));const tour=r.s<C.passages[0]?'Premier passage':'Dernier passage';if(h.t!==tour){h.t=tour;h.tour.textContent=tour;if(r.s>C.passages[0])F.titre('Dernier passage !','',1.6)}h.souffle.style.transform=`scaleX(${r.end.toFixed(3)})`;h.souffle.classList.toggle('bas',r.end<.2);p.tous.forEach((q,i)=>h.pts[i].style.left=(clamp((q.s-C.depart)/L)*100).toFixed(1)+'%')}
 // ---- Le fantôme --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
 // Ta meilleure course, gardée en peu de lettres : cinq fois par seconde, la place sur la piste et l'écart au milieu.
 const b36=(n,l)=>max(0,Math.round(n)).toString(36).padStart(l,'0').slice(-l)
 C.ecris=L=>L.map(([s,u])=>b36(s*20,3)+b36((u+3.2)*30,2)).join('');C.lis=q=>{const L=[];for(let i=0;i+5<=q.length;i+=5){const s=parseInt(q.slice(i,i+3),36)/20,u=parseInt(q.slice(i+3,i+5),36)/30-3.2;if(!isFinite(s)||!isFinite(u))return null;L.push([s,u])}return L.length>20?L:null}
 F.fantomeSain=v=>{const o={};if(v&&typeof v==='object')for(const k of ['0','1','2'])if(typeof v[k]==='string'&&v[k].length<4000&&/^[0-9a-z]*$/.test(v[k])&&C.lis(v[k]))o[k]=v[k];return o}
 F.etat.fantome??={}
 // Ton fantôme : un cavalier de lune, bleu clair, que l'on voit au travers. Il se dessine du plus proche au plus loin et ne laisse pas voir ses dessous.
 const SPECTRE=0x8fd0ff,lune9=()=>{const m=new T.MeshLambertMaterial({color:0xb4dcff,emissive:0x2f66a8,emissiveIntensity:.5,opacity:.52});if(R.software)m.transparent=true;else{m.blending=T.CustomBlending;m.blendSrc=T.SrcAlphaFactor;m.blendDst=T.OneMinusSrcAlphaFactor}return m}
 // Les partants, sans leur corps : de quoi courir, et de quoi mesurer mille courses sans rien dessiner.
 C.partants=(forme,niv)=>{const N=C.niveaux[niv],rang=forme==='course'?C.grille[2]:[9.5,0],moi=cavalier({a:0xe0342c,s:rang[0],u:rang[1],vues:new Set(),der:0,nom:'Toi',h:lit(C.H,rang[0])}),tous=[moi];if(forme==='course')RIV.forEach((R9,i)=>{const [s,u]=C.grille[[0,1,3][i]];tous.push(cavalier({s,u,a:R9.a,nom:R9.long,A:R9.style,vues:new Set(),der:0,biais:[-.5,.6,.1][i],faute:0,but:N.adv[[0,2,1][i]]+(Math.random()-.5)*.9,k:1,h:lit(C.H,s)}))});return {forme,niv,N,moi,tous,temps:0,trace:[],cmd:{x:0,y:0,saut:false},haies:C.haies.filter(o=>forme==='haies'||!o.o),bottes:forme==='montre'?[]:C.bottes.filter(o=>forme==='haies'||!o.o)}}
 C.lache=p=>{for(const q of p.tous){q.v=2;q.elan=q.fantome?0:1.2}if(p.cmd.y>.5)p.moi.elan=3}
 // Un pas de course pour tout le monde.
 C.court=(p,d)=>{
  const r=p.moi,N=p.N;p.temps+=d;const c={...p.cmd};p.cmd.saut=false
  if(r.fini===null){ // au plus doux, le cheval aide : il garde le milieu, ralentit dans l'épingle et saute de lui-même si l'on oublie
   const h=p.haies.find(o=>o.s>r.s),D=h?h.s-r.s:99;if(N.aide===1&&!c.saut&&D<r.v*.25&&D>r.v*.14&&r.y<=0&&!r.vues.has(h))c.saut=true
   if(N.aide){const w=lit(C.W,r.s),k=lit(C.K,r.s+r.v*.3),but=voie9(r,{...p,bottes:N.aide===1?p.bottes:[]},clamp(k*8,-1,1)*w*.15,w);c.x=clamp(c.x+(abs(c.x)<.25?clamp((but-r.u)*1.1-r.du*.2,-1,1)*N.aide*.8:0),-1,1);const vi=C.virages[r.vi||0];if(N.aide===1&&c.y>-.35&&vi&&r.s<vi.a&&r.v>vi.v*1.08&&vi.a-r.s<(r.v*r.v-vi.v*vi.v)/18+.5){c.y=-1;c.aide=true}}
  }else{c.x=clamp(((r.range||0)-r.u)*1.4-r.du*.3,-1,1);c.y=-1;c.saut=false}
  const tf=lit(C.tr,C.fin);for(const q of p.tous){if(q.fantome){const i=min(q.L.length-1.001,p.temps*5),j=floor(i),s=q.s;q.s=mix(q.L[j][0],q.L[j+1][0],i-j);q.u=mix(q.L[j][1],q.L[j+1][1],i-j);q.v=clamp((q.s-s)/max(d,.004),0,16);q.h=lit(C.H,q.s);continue}
   if(q===r){C.avance(r,c,d,p);continue}const e=C.pense(q,p,d);if(q.fini!==null){e.y=-1;e.saut=false;e.x=clamp(((q.range||0)-q.u)*1.4-q.du*.3,-1,1)}else if(C.fin-q.s>14){ // chacun court après sa montre, et regarde un peu où tu en es : la course reste serrée, et qui va plus vite gagne
     const but=q.but+N.mou*clamp((q.s-r.s)/14,-1,1),part=1-lit(C.tr,q.s)/tf,il=max(.8,but-p.temps);q.k=mix(q.k,clamp(tf/but*C.regle*(part*but/il)**1.6,.70,1.16),min(1,d*2))}C.avance(q,e,d,p)}
  epaule(p.tous.filter(q=>!q.fantome),p,d);if(r.fini===null){const n=floor(p.temps*5);while(p.trace.length<=n)p.trace.push([r.s,r.u])}
 }
 C.regle=1.03
 // ---- Prendre le départ -----------------------------------------------------------------------------------------------------------------------------------------------------------------------
 const annonces=['À vos selles…','Prêts…','Au galop !']
 C.commence=(forme='course',niv=0)=>{
  hush();closeSheet?.();goal=null;const avant=a.ride?.kind||null,mien=avant||(steeds[purse.worn?.monture]&&purse.worn.monture!=='pied'?purse.worn.monture:null);{const h=typeof fete12==='object'&&!!fete12.on;if(C.g&&C.hiver!==h){C.montre(false);C.g.traverse(o=>o.geometry?.dispose());C.g.removeFromParent();C.g=C.X=C.mf=null}C.hiver=h} // la fête de l'hiver pose ses étals : on remesure la piste, on retend les cordes
  C.batir();C.montre(true)
  if(a.ride?.kind!==(mien||'bai'))mountUp(a,mien||'bai',true)
  const depart=C.partants(forme,niv),{moi,tous}=depart
  const de=camera.position,v=camera.getWorldDirection(V()),e=toTown(de.x,de.z),c=toTown(de.x+v.x*8,de.z+v.z*8)
  const p={...depart,kind:'course',label:'Sauter',etat:'avant',T:0,mx:0,my:0,prete:!mien,avant,secousse:0,compte:-1,o:{E:[res(e.x),res(de.y),res(e.z)],C:[res(c.x),res(de.y+v.y*8),res(c.z)],f:res(49)},oeil,step:pas,doigt:(q,x)=>doigt(p,q,x),key(k){if(k==='leave')p.end();else if(k==='act')p.cmd.saut=true},
   frotte(r,g,f){if(r===moi){p.secousse=min(1,.35+f*.12);foley(700,180,.14,.22);manette?.secouer?.(.4,.2,80)}burst(corps(r),corps(r).h+g*PI/2,'dust')},
   saute(r){if(r===moi){foley(300,700,.22,.16);snort9()}},pose(r){const q=corps(r);burst(q,q.h+PI,'dust');if(r===moi){foley(170,60,.14,.36);tone(86,52,.10,'sine',.16);p.secousse=max(p.secousse,.25);manette?.secouer?.(.35,.1,60)}},
   frole(r,o){C.eh[o.i].tr=t;if(r===moi)foley(1300,420,.05,.16)},
    renverse(r,o){const st=C.eh[o.i];st.bas=t+3.4;st.va=max(4,r.v*1.9);st.a=max(st.a,.05);o.bas=t+3.4;const q=corps(r);burst(q,q.h,'block');foley(520,110,.18,.36);if(r===moi){p.secousse=.9;if(forme==='haies'){r.penal+=2;F.dit('Une haie à terre : deux secondes de plus','',1.6)}else F.dit('La haie ! Saute sur les flèches dorées','',1.8)}},
   botte(r,o){const q=corps(r),L=C.tb[o.i],y=(q.floor||0)+.55;if(L){eparpille(L,r);if(typeof fumees==='object')fumees.eclats?.(q.x-.9*sin(q.h),y,q.z-.9*cos(q.h),q.h,{n:18,v:3.4,taille:.10,teinte:fumees.teintes?.paille,ouvert:3.4,sol:.55})}burst(q,q.h,'dust');foley(260,80,.18,.34);foley(1500,500,.16,.12);if(r===moi){p.secousse=.8;F.dit('Contourne les bottes','',1.4)}},
   beau(r,o,tres){if(r!==moi)return;if(tres){F.points('Parfait !',innerWidth/2,innerHeight*.42,'or petit');tone(784,1174,.14,'triangle',.07)}else F.points('Bien !',innerWidth/2,innerHeight*.42,'bleu petit');cheer(tres?.5:.25)},
   virage(r){if(r!==moi)return;F.etat.faits.virage=1;F.points('Beau virage !',innerWidth/2,innerHeight*.42,'or petit');tone(587,1174,.18,'triangle',.08);foley(420,1500,.2,.16);cheer(.4);manette?.secouer?.(.15,.35,90)},
   large(r){if(r!==moi)return;p.secousse=max(p.secousse,.7);foley(900,160,.34,.30);burst(a,a.h,'dust');F.dit('Trop vite ! Retiens ton cheval avant le virage','',1.7)},
   serre(q,r){if((q===moi||r===moi)&&(p.dern||0)<t){p.dern=t+.5;foley(260,120,.10,.2);p.secousse=max(p.secousse,.2)}},
   arrive(r){r.elan=0;{const k=tous.filter(q=>q.fini!==null&&!q.fantome).length-1,L=p.couloirs??=[-2.2,-.72,.76,2.24];r.range=L.splice(L.reduce((m,u,i)=>abs(u-r.u)<abs(L[m]-r.u)?i:m,0),1)[0]??0;r.arret=C.fin+5.5-.4*k} // chacun s'arrête dans le couloir libre le plus proche : quatre chevaux de front, un mètre et demi entre eux
    if(r===moi)arrivee(p);else cheer(.3)},
   end(){if(pastime!==p)return;if(F.dom){C.juste=false;document.body.classList.remove('juste12')}if(moi.fini!==null&&!p.resultat)F.solder(resultat(p),p.resultat.place);pastime=null;for(const q of [a,...tous.map(corps)])F.anneau(q,true);C.montre(false);F.ferme();rond=null;hush();hudKey='';rends(p);const q=C.en(clamp(moi.s,0,C.fin+6),moi.u);a.saut12=undefined;if(p.prete||!avant)dismount(a,true);else if(a.ride)a.ride.v=0;const k=moi.fini!==null?[-43.2,65.2,PI]:[q.x,q.z,q.h],w=toWorld(k[0],k[1]);a.x=w.x;a.z=w.z;a.h=gateAngle+k[2];a.floor=ground(k[0],k[1]);here=toTown(a.x,a.z);for(const l of a.legs){l.px=null;l.swing=null}a.ride?.horse?.stand();yaw=a.h;pitch=.16;zoom=7.06;kept=null;C.sortie=C.vue;for(const n of folk)if(n.piste12){delete n.piste12;delete n.hors11}}}
  const corps=r=>r===moi?a:r.p;p.corps=corps
  if(forme==='course')recrute(p);else if(forme==='montre'){const L=F.etat.fantome?.[niv]&&C.lis(F.etat.fantome[niv]);if(L)revenant(p,L)}
  pastime=p;a.pose=null;const b=F.ouvre('course');if(b)ecran(p);for(const st of C.eh)Object.assign(st,{bas:0,a:0,va:0,tr:-9});C.tb.forEach(remonte);F.presents();for(const q of tous)F.anneau(corps(q),q===moi,q===moi);for(const h of C.haies)h.bas=0;hudKey='';poseHaies(p,0);place9(a,moi);a.ride?.horse?.stand();return p
 }
 const snort9=()=>{if(typeof snort==='function')snort()}
 // Trois cavaliers de la ville. Les corps sont ceux des passants à cheval : on les emprunte, on les rend après.
 const recrute=p=>{const corps9=[];C.gardes=crew.splice(0);for(const q of C.gardes)q.root.visible=q.shadow.visible=false;RIV.forEach((R9,i)=>{let q=C.gardes[i];if(q)crew.push(q);else q=newcomer();q.id='c12'+i;q.code='';q.live=null;q.home=[0,0,0];if(q.tag)q.tag.style.display='none';dress(q,R9.look);q.root.traverse(m=>{m.castShadow=false});mountUp(q,R9.monture,true);q.root.visible=q.shadow.visible=true;corps9.push(q);const r=p.tous[i+1];r.p=q;place9(q,r);q.ride?.horse?.stand()});p.corps9=corps9;C.garde9=true}
 const revenant=(p,L)=>{const q=(C.gardes=crew.splice(0),C.gardes[0]);for(const g of C.gardes)g.root.visible=g.shadow.visible=false;const f=q?(crew.push(q),q):newcomer();f.id='c12f';f.code='';f.live=null;f.home=[0,0,0];if(f.tag)f.tag.style.display='none';dress(f,myLook());mountUp(f,a.ride?.kind||'bai',true);f.root.visible=true;f.shadow.visible=false;const m9=lune9(),mis=[];f.root.traverse(m=>{if(m.isMesh){mis.push([m,m.material,m.renderOrder]);m.material=m9;m.renderOrder=40;m.castShadow=false}});const r=cavalier({p:f,a:SPECTRE,nom:'Ton fantôme',L,fantome:true,vues:new Set(),der:0,s:L[0][0],u:L[0][1]});p.tous.push(r);p.spectre={f,mis,m:m9};C.garde9=true}
 const rends=p=>{if(!C.garde9)return;C.garde9=false;for(const q of p.tous)refaire(q);if(p.spectre){for(const [m,x,o] of p.spectre.mis){m.material=x;m.renderOrder=o}p.spectre.m.dispose()}const mes=crew.splice(0);for(const q of mes){dismount(q,true);q.saut12=undefined;q.id=null;q.code='';q.root.visible=q.shadow.visible=false}crew.push(...C.gardes,...mes.filter(q=>!C.gardes.includes(q)));C.gardes=null}
 // La tribune se remplit quand on approche des Lices à pied ; au galop, elle est pleine dès le départ : personne n'y paraît en pointillé.
 {const avant=tribuneA;tribuneA=function(){if(pastime?.kind!=='course'||!gradins)return avant();tribuneT=t;tribune.value=1;gradins.visible=true}}
 {const avant=roam.guests;roam.guests=d=>{if(pastime?.kind==='course')return;avant?.(d)}}
 // ---- Une image de course -------------------------------------------------------------------------------------------------------------------------------------------------------------------------
 const pas=d=>{
  const p=pastime,r=p.moi,N=p.N;p.T+=d
  // Le clavier et la manette parlent la même langue que le pouce.
  {let x=p.mx,y=p.my;if(!p.pouce){x=stickX;y=-stickZ;x+=+(keys.has('KeyD')||keys.has('ArrowRight'))- +(keys.has('KeyA')||keys.has('KeyQ')||keys.has('ArrowLeft'));y+=+(keys.has('KeyW')||keys.has('KeyZ')||keys.has('ArrowUp'))- +(keys.has('KeyS')||keys.has('ArrowDown'))}p.cmd.x=clamp(x,-1,1);p.cmd.y=clamp(y,-1,1);if(held&&!p.tenait)p.cmd.saut=true;p.tenait=held}
  if(p.etat==='avant'){const n=p.T<1.0?-1:p.T<1.9?0:p.T<2.8?1:2;if(n!==p.compte){p.compte=n;if(n>=0){F.titre(annonces[n],'',n===2?1.1:.85);n===2?(tone(784,1174,.4,'triangle',.12),cheer(.9)):tone(392,392,.16,'triangle',.09)}}if(p.presse&&p.T<.9)p.T=.95;p.presse=false;p.cmd.saut=false;if(p.T>3.0){p.etat='court';p.T=0;C.lache(p);typeof whinny==='function'&&whinny()}}
  else if(p.etat==='court'||p.etat==='photo'||p.etat==='apres'){
   C.court(p,d)
   if(p.etat==='photo'){if(p.T>(p.serree?3.2:2.0)||p.presse&&p.T>.7){p.presse=false;p.etat='apres';p.T=0;F.scene()?.classList.remove('cliche12');if(F.dom)document.body.classList.remove('photo12')}}
   else if(p.etat==='apres'&&!p.bilan&&(p.T>.6)){const reste=p.tous.filter(q=>q.fini===null&&!q.fantome);if(!reste.length||p.T>4)bilan(p)}
  }
  p.presse=false;poseHaies(p,d);const H=a.h;place9(a,r);here=toTown(a.x,a.z);a.calm=1
  for(const q of p.tous)if(q.p){const f=q.p,L=hypot(f.x-a.x,f.z-a.z),H0=place9(f,q),vu=L<46;f.root.visible=vu;f.shadow.visible=vu&&!q.fantome;if(vu){rideStep(f,d,q.v,angleDiff(f.h,H0)/max(d,.004));animate(f,d);f.cape.flush()}f.accents.signal.visible=false}
  // Les passants s'écartent ; la foule crie quand un cheval approche.
  if((p.tri=(p.tri||0)-d)<0){p.tri=.4;for(const n of folk){let m=9;for(let i=0;i<C.n;i+=2)m=min(m,hypot(C.X[i]-n.x,C.Z[i]-n.z)-C.W[i]);if(m<1.0&&n.x>-60){if(!n.hors11){n.hors11=1;n.piste12=1}}else if(n.piste12&&m>1.3){delete n.piste12;delete n.hors11}}}
  for(const f of C.foules){const L=min(...p.tous.map(q=>{const o=C.en(q.s,0,Oq);return hypot(o.x-f.c[0],o.z-f.c[1])}));f.v=mix(f.v,L<17?1:L<30?.45:.12,min(1,d*3));f.e.value.z=f.v*(.55+.45*sin(t*7.5+f.c[0]));f.e.value.x=t*9;f.e.value.y=.10*f.v}
  if(C.drapeau){const on=r.s>C.fin-34||p.etat!=='court';C.drapeau.rotation.z=(on?.85*sin(t*6.5):.25*sin(t*1.4))-.2;C.drapeau.rotation.x=on?.25*cos(t*6.5):0}
  suis(p,d);eclaircir(p,d);talons(p);souffler(p,d);lecon(p);peint(p)
 },Oq={}
 // ---- La première course s'apprend en courant : une consigne à la fois, au moment où elle sert, dans les mots de la main qui joue -------------------------------------------------
 const lecon=p=>{const r=p.moi,f=F.etat.faits;if(r.fini!==null)return
  if(!f.course&&p.etat==='avant'&&p.T>1.0&&!p.dit1){p.dit1=1;F.consigne({doigt:'Pose le pouce : vers le haut il galope, vers le bas il se retient',souris:'Appuie et glisse : vers le haut il galope, vers le bas il se retient',touches:'Flèche du haut : il galope. Flèche du bas : il se retient',manette:'Manche vers le haut : il galope. Vers le bas : il se retient'},3.2)}
  if(p.etat!=='court')return;const h=p.haies.find(o=>o.s>r.s),D=h?h.s-r.s:99;if(!f.course&&D<17&&D>7&&(r.nettes||0)<2&&p.dit2!==h){p.dit2=h;F.consigne({doigt:'Une haie ! Touche « Sauter » sur les flèches dorées',souris:'Une haie ! Clique « Sauter » sur les flèches dorées',touches:'Une haie ! Entrée sur les flèches dorées',manette:'Une haie ! {A} sur les flèches dorées'},1.9)}
  const v=C.virages[r.vi||0],V=v?v.a-r.s:99;if(!f.virage&&V<20&&V>8&&p.avis!==v){p.avis=v;F.consigne({doigt:'Virage serré : pouce vers le bas, puis vers le haut',souris:'Virage serré : glisse vers le bas, puis vers le haut',touches:'Virage serré : flèche du bas, puis flèche du haut',manette:'Virage serré : manche vers le bas, puis vers le haut'},1.9)}}
 // ---- L'arrivée : un instantané, puis le classement ------------------------------------------------------------------------------------------------------------------------------------------------
 const arrivee=p=>{F.anneau(a,false);const r=p.moi,autres=p.tous.filter(q=>q!==r&&!q.fantome),serree=autres.some(q=>abs(q.s-r.s)<3.2);p.serree=serree;p.etat='photo';p.T=0;F.tait();if(!F.etat.faits.course){F.etat.faits.course=1;F.garder()}suspend(serree?1.7:1.1,serree?.12:.22);foley(3200,900,.12,.4);cheer(1);const b=F.scene();if(b){b.classList.add('cliche12');document.body.classList.add('photo12');const o=F.el('div','eclair12');b.append(o);later(()=>o.remove(),700);F.titre(serree?'Au ras du museau !':p.rang===1&&p.forme==='course'?'Première place !':'Arrivée !',temps(r.fini),1.9)}}
 // Le compte final se fait une seule fois : au tableau, ou en partant après la ligne. Qui court encore garde son rang : son temps se déduit de ce qui lui reste.
 const resultat=p=>{
  if(p.resultat)return p.resultat;for(const q of p.tous)if(q.fini===null&&!q.fantome)q.fini=p.temps+(C.fin-q.s)/9.5
  const r=p.moi,j=p.forme,score=Math.round(r.fini*100)/100,T9=F.jeux[j],L=j==='course'?p.tous.map(q=>({nom:q===r?'Toi':q.nom,score:q===r?score:q.fini,moi:q===r,a:q.a})).sort((x,y)=>x.score-y.score):F.tableau(j,p.niv).concat({nom:'Toi',score,moi:true}).sort((x,y)=>x.score-y.score).filter((q,i,M)=>!q.moi||M.findIndex(o=>o.moi)===i).slice(0,6)
  const place=j==='course'?L.findIndex(q=>q.moi)+1:(T9.gens[p.niv].filter(q=>q[1]<score).length+1),faits=[];if(!r.touches&&j==='haies')faits.push('sansfaute');const avant=F.meilleur(j,p.niv);if(j==='montre'&&(avant===null||score<avant))F.etat.fantome={...F.etat.fantome,[p.niv]:C.ecris(p.trace)}
  return p.resultat={L,score,place,...F.fini(j,p.niv,score,{place,faits})}}
 const bilan=p=>{
  p.bilan=true;const r=p.moi,j=p.forme,q=resultat(p),{L,score,place}=q
  F.panneau({titre:j==='course'?['Tu gagnes la course !','Deuxième place','Troisième place','Quatrième place'][place-1]:q.record?'Ton meilleur temps !':temps(score),sous:q.record?(q.avant===null?'Premier temps inscrit au tableau':'Tu gagnes '+temps(q.avant-score)):'Ton record : '+temps(F.meilleur(j,p.niv)),lignes:L,ecrit:temps,note:[r.penal?'Haies à terre : +'+r.penal+' secondes':r.touches?'':'Pas une haie touchée',r.virages?'Beaux virages : '+r.virages+' sur '+C.virages.length:'',q.prime?'Prime du jour : +'+q.prime+' pièces':''].filter(Boolean).join(' · '),lots:q.lots,boutons:[['Encore',p.valide=()=>{const f=p.forme,n=p.niv;p.end();C.commence(f,n)}],['Descendre',()=>p.end()]]})
  if(place===1){for(const [i,f] of [523,659,784,1046].entries())later(()=>tone(f,f,.30,'triangle',.08),i*140);if(q.prime)later(coinSound,700)}
 }
 // ---- Chez Tancrède, près de la porte -------------------------------------------------------------------------------------------------------------------------------------------------------------------
 const ruban=(c,d)=>M=>{for(const f of [-1,1]){M.nappe9;const P=[[0,0],[f*.34,.16],[f*.40,-.02],[f*.30,-.17]];for(const z of [-.05,.05])M.sheet([[P[0][0],P[0][1],0],[P[1][0],P[1][1],z],[P[2][0],P[2][1],z*1.6],[P[3][0],P[3][1],z]],z>0?c:d,9);M.sheet([[f*.02,-.05,0],[f*.12,-.05,.02],[f*.26,-.62,.05],[f*.16,-.56,.04],[f*.10,-.64,.03]],c,9)}M.ball(0,0,-.05,.10,.12,.09,d,9,10);M.lathe(0,0,-.14,[[.055,0],[.05,.012],[0,.02]],0xf0b445,0,12,{rx:-PI/2})}
 Object.assign(F.lots,{
  ruban0:{jeu:'course',fait:'premier0',nom:'Le ruban rouge',dit:'Il se noue à la selle de ta monture.',comment:'Gagner au trot',ou:'selle',forme:ruban(0xc8342a,0xf6ead0)},
  ruban1:{jeu:'course',fait:'premier1',nom:'Le ruban bleu',dit:'Il se noue à la selle de ta monture.',comment:'Gagner au galop',ou:'selle',forme:ruban(0x2f6fd6,0xf6ead0)},
  ruban2:{jeu:'course',fait:'premier2',nom:'Le grand ruban d’or',dit:'Il se noue à la selle de ta monture.',comment:'Gagner ventre à terre',ou:'selle',forme:ruban(0xf0b445,0xc8342a)},
  rosette:{jeu:'haies',fait:'sansfaute',nom:'La rosette sans faute',dit:'Pas une haie touchée. Elle se noue à la selle.',comment:'Finir sans toucher une haie',ou:'selle',forme:ruban(0x2f9a66,0xffffff)}})
 const formes=[['course','Trois cavaliers'],['montre','La montre'],['haies','Les obstacles']];C.forme=()=>formes.some(([k])=>k===F.etat.choix.course)?F.etat.choix.course:'course'
 if(typeof panes==='object'){wares.course12={label:'La course',items:{}};panes.course12=(body,cta)=>{const k=C.forme(),J=F.jeux[k];F.fiche(body,cta,k,{bouton:'En selle !',lance:n=>C.commence(k,n),options:()=>[F.el('p','note12f',k==='course'?(steeds[purse.worn?.monture]&&purse.worn.monture!=='pied'?'':'Pas de monture ? Tancrède te prête Noisette. ')+'Les haies se sautent sur les flèches dorées ; retiens ton cheval avant un virage serré.':k==='montre'?'Seul contre le temps, avec ton propre fantôme pour te tenir compagnie.':'Deux fois plus de haies. Chacune à terre coûte deux secondes.')]});const L=F.el('div','formes12');for(const [q,n] of formes){const b=button(n,()=>{F.etat.choix.course=q;F.garder();foley(520,320,.10,.1);renderSheet()},q===k?'on':'');b.setAttribute('aria-pressed',String(q===k));L.append(b)}body.prepend(L)}}
 C.accueille=()=>openSheet({id:'course12',name:'La cavalcade',who:'Tancrède',tabs:['course12'],say:'Deux passages devant la tribune, et le premier museau sur la ligne l’emporte.',facing:-.9})
 doors.push({id:'course12',name:'Courir à cheval',x:-2.35,z:32.9,facing:.9,open:C.accueille})
 listeners.push(name=>{if(name!=='view'||!roam.active)return;const p=pastime?.kind==='course'&&!sheet;if(p){camera.fov=C.vue;camera.updateProjectionMatrix()}else if(C.sortie){C.sortie=mix(C.sortie,49,.12);if(abs(C.sortie-49)<.2)C.sortie=0;else{camera.fov=C.sortie;camera.updateProjectionMatrix()}}})
 // Tancrède donne le départ.
 caracteres.tancrede12={tenue:'hanches',salut:'main',held:['drapeau12'],faire:[['hele',2.4],['appuie',7],['hele',2.4],['appuie',5]]}
 outils.drapeau12=(M,on)=>{on(3);M.cyl(HX,HY+.22,-.03,.016,.018,1.5,BOIS,3,6);M.ball(HX,HY+.99,-.03,.032,.032,.032,0xf0b445,0,7);for(let i=0;i<5;i++)for(let j=0;j<3;j++){const x=HX+.02+i*.13,y=HY+.93-j*.14;M.sheet([[x,y,-.03,.008*i],[x+.13,y,-.03,.008*(i+1)],[x+.13,y-.14,-.03,.008*(i+1)],[x,y-.14,-.03,.008*i]],(i+j)%2?0x2a1d1c:0xfff6e4,9)}}
 Object.assign(mises,{tancrede12:{taille:[.94,1.08],port:{urx:-.04,sourcil:.2},spec:{style:'crin',hair:0x6a3a20,skin:skins[3],beard:'moustache',top:0x2b5cad,coupe:'rayeV',c2:0xf6ead0,c3:0xf0b445,basque:'etages',b2:0xf6ead0,b3:0xf0b445,manche:'creves',m2:0xf6ead0,m3:0xf0b445,low:0x7a2f24,bouffant:.25,trim:0xf0b445,col:'rabat',colC:0xffffff,belt:0x3a2218,boots:true,hat:'beret',hatColor:0xc8342a,iris:0x3a6a9a,bouche:{w:.058,dy:.018}}}})
 const TAN={id:'tancrede12',name:'Tancrède Lève-Fanion',job:'Donne le départ',at:[-3.52,32.62],turn:-1.5,do:'hele',spec:{},lines:['Le cheval connaît le chemin. Toi, tu connais le moment.','Avant l’épingle du quai, retiens. Tout le monde l’oublie, et la mer rigole.','Une haie se saute à quatre foulées, pas à deux. À deux, on la mange.','Ysolde a l’air de dormir. Méfie-toi, elle compte.']}
 C.peuple=()=>{naitre(TAN);if(typeof dits==='object')dits.tancrede12={l:TAN.lines}}
 quarter='peuple';works.push(()=>C.peuple())
}
//@@ quilles.js
'use strict'
// Le jeu de quilles de la taverne : neuf quilles en losange, le roi au milieu, une boule de buis. Deux boules par tour, cinq tours, contre quelqu'un de la ville.
// La physique est simple et sûre. Une quille est une tige qui pivote sur son pied et dont le pied glisse ; la boule est une sphère. Tout se choque deux à deux,
// à pas fixe (un deux-cent-quarantième de seconde) : la même boule fait toujours la même chute, à trente images par seconde comme à cent vingt.
const quilles12={L:.60,RB:.17,LARGE:.95,LIGNE:-3.4,TETE:4.2,BORD:5.86,FOND:6.62,RIGOLE:.185,CREUX:.165,FOSSE:.176} // RIGOLE : du bord de la piste à l'axe de la rigole ; CREUX : sa profondeur ; FOSSE : la marche au bout
{
 const Q9=quilles12,{L,RB,LARGE,LIGNE,TETE,BORD,FOND,RIGOLE,CREUX,FOSSE}=Q9,MB=7,MP=.8,IP=MP*L*L/3,H9=1/240,BASC=.14,MINI=.13,ECLAT=1.8 // ECLAT : une quille part volontiers de côté, la chute est plus belle
 const PLAN=Q9.plan=[[0,0],[-.3,.3],[.3,.3],[-.6,.6],[0,.6],[.6,.6],[-.3,.9],[.3,.9],[0,1.2]] // la cinquième est le roi
 const corps9=s=>s<.33?.094:s<.45?.050:.062 // le ventre, le col, la tête
 // ---- Une table de jeu : l'état des quilles et de la boule, sans rien d'affiché --------------------------------------------------------------------------
 Q9.Table=class{
  constructor(){this.q=PLAN.map(([x,z],i)=>({i,x,z:TETE+z,vx:0,vz:0,y:0,A:[0,1,0],O:[0,0,0],la:true,bas:false,fosse:0}));this.b=null;this.t=0;this.reste=0;this.bruits=[];this.impact=0;this.bandes=false}
  tient(q){return q.la&&q.A[1]>.90&&!q.fosse}
  debout(){return this.q.filter(q=>this.tient(q)).length}
  tombees(){return this.q.filter(q=>q.la&&!this.tient(q)).map(q=>q.i)}
  // x : d'où part la boule ; v : sa vitesse ; an : son angle (à droite, positif) ; ef : l'effet, de -1 à 1.
  lance(x,v,an,ef=0){this.b={x,z:LIGNE,y:RB,vx:v*sin(an),vz:v*cos(an),ef,r:0,dans:true,fini:false,rigole:0};this.t=0;this.impact=0;this.bruits.length=0}
  avance(d){this.reste+=min(d,.1);let n=0;while(this.reste>=H9&&n++<40){this.pas(H9);this.reste-=H9}}
  calme(){return (!this.b||this.b.fini)&&this.q.every(q=>!q.la||hypot(q.vx,q.vz)<.06&&hypot(...q.O)<.14)}
  pas(d){
   this.t+=d;const b=this.b,Q=this.q
   if(b&&!b.fini){ // la boule roule, dérive avec son effet, tombe dans la rigole ou rebondit sur la bande de cuir
    const v=hypot(b.vx,b.vz);if(!b.rigole){b.vx+=b.ef*1.55*clamp((b.z-LIGNE)/5)*d;b.vx*=1-.05*d;b.vz-=.22*d;if(abs(b.x)>LARGE-.04){if(this.bandes&&b.z<TETE-.3){b.x=Math.sign(b.x)*(LARGE-.04);b.vx*=-.62;this.bruit('bande',v)}else if(abs(b.x)>LARGE+.06){b.rigole=Math.sign(b.x);this.bruit('rigole',v)}}}
    else{b.x+=(b.rigole*(LARGE+RIGOLE)-b.x)*min(1,d*12);b.y=max(RB-CREUX,b.y-1.6*d);b.vx=0;b.vz-=.5*d}
    b.x+=b.vx*d;b.z+=b.vz*d;b.r+=v*d/RB;if(b.z>BORD){b.vy=(b.vy||0)-9.8*d;b.y=max(RB-FOSSE,b.y+b.vy*d)}if(b.z>FOND-.07){b.z=FOND-.07;b.fini=true;this.bruit('fond',v)} // passé le bord, elle tombe dans la fosse et s'arrête contre le rideau
    if(!b.rigole&&!b.fini)for(const q of Q)if(q.la){ // la boule contre une quille
     const s=clamp((b.x-q.x)*q.A[0]+RB*q.A[1]+(b.z-q.z)*q.A[2],.02,L),x=b.x-q.x-s*q.A[0],y=RB-s*q.A[1],z=b.z-q.z-s*q.A[2],D=hypot(x,y,z),r=RB+corps9(s);if(D>=r||D<1e-5||q.fosse>.2!==b.z>BORD+.05)continue
     const n=[x/D,y/D,z/D],nh=hypot(n[0],n[2])||1e-6;q.x-=n[0]*(r-D)*.9;q.z-=n[2]*(r-D)*.9;const A=q.A,vp=[q.vx+s*(q.O[1]*A[2]-q.O[2]*A[1]),s*(q.O[2]*A[0]-q.O[0]*A[2]),q.vz+s*(q.O[0]*A[1]-q.O[1]*A[0])],vn=(b.vx-vp[0])*n[0]+(0-vp[1])*n[1]+(b.vz-vp[2])*n[2];if(vn>=0)continue
     const T9=[s*(A[1]*n[2]-A[2]*n[1]),s*(A[2]*n[0]-A[0]*n[2]),s*(A[0]*n[1]-A[1]*n[0])],k=nh*nh/MB+nh*nh/MP+(T9[0]**2+T9[1]**2+T9[2]**2)/IP,J=-1.4*vn/k;b.vx+=J*n[0]/MB;b.vz+=J*n[2]/MB;this.pousse(q,[n[0]*ECLAT,n[1],n[2]],-J,T9);if(!this.impact)this.impact=this.t;this.bruit('choc',-vn)}
   }
   for(let i=0;i<9;i++){const p=Q[i];if(!p.la)continue;for(let j=i+1;j<9;j++){const q=Q[j];if(!q.la||p.fosse>.2!==q.fosse>.2||(p.x-q.x)**2+(p.z-q.z)**2>1.6)continue;this.heurt(p,q)}}
   for(const q of Q)if(q.la)this.pivote(q,d)
   this.separe()
  }
  // Couchées, elles ne s'enfoncent pas l'une dans l'autre : on les écarte jusqu'à ce qu'elles se touchent seulement. Dans une même rigole, elles se suivent bout à bout.
  separe(){
   const Q=this.q.filter(q=>q.la&&q.A[1]<.45),D9=this.q.filter(q=>q.la&&q.A[1]>.9);if(!Q.length||Q.length+D9.length<2)return;const dedans=q=>{const x0=min(q.x,q.x+q.A[0]*L),x1=max(q.x,q.x+q.A[0]*L),z1=max(q.z,q.z+q.A[2]*L),g=LARGE+RIGOLE*2-.075;if(x1>g)q.x-=x1-g;if(x0<-g)q.x-=x0+g;if(z1>FOND-.075)q.z-=z1-(FOND-.075)}
   for(let n=0;n<5;n++){let mal=false;for(let i=0;i<Q.length;i++)for(let j=i+1;j<Q.length;j++){const p=Q[i],q=Q[j],X9=p.x+p.A[0]*L/2-q.x-q.A[0]*L/2,Z9=p.z+p.A[2]*L/2-q.z-q.A[2]*L/2;if(X9*X9+Z9*Z9>.62)continue
     if((p.goutte||0)>.3&&(q.goutte||0)>.3&&p.x*q.x>0){const e=L+.012-abs(Z9);if(e>0){const g=Z9<0?-1:1;p.z+=g*e*.5;q.z-=g*e*.5;mal=true}continue}
     let m=0,nx=0,nz=0;for(let a=0;a<=6;a++){const s=a/6*L,px=p.x+p.A[0]*s-q.x,pz=p.z+p.A[2]*s-q.z,py=p.y+p.A[1]*s-q.y,u=clamp(px*q.A[0]+py*q.A[1]+pz*q.A[2],0,L),x=px-u*q.A[0],y=py-u*q.A[1],z=pz-u*q.A[2],h=hypot(x,z),r=corps9(s)+corps9(u)+.004,e=sqrt(max(0,r*r-y*y))-h;if(e>m){m=e;if(h>.02){nx=x/h;nz=z/h}else{const l=hypot(X9,Z9)||1,c=X9*q.A[2]-Z9*q.A[0];nx=q.A[2]*(c<0?-1:1);nz=-q.A[0]*(c<0?-1:1);if(l<.02){nx=1;nz=0}}}}
     if(m>.002){const e=min(m,.045)*.5;p.x+=nx*e;p.z+=nz*e;q.x-=nx*e;q.z-=nz*e;mal=true}}
    for(const q of Q)for(const p of D9){const X=p.x-q.x,Z=p.z-q.z,u=clamp(X*q.A[0]+Z*q.A[2],0,L),x=q.x+u*q.A[0]-p.x,z=q.z+u*q.A[2]-p.z,h=hypot(x,z)||1,m=corps9(u)+corps9(clamp(q.y+u*q.A[1]+.09,0,L))+.003-h;if(m>.002){q.x+=x/h*min(m,.045);q.z+=z/h*min(m,.045);mal=true}} // une quille debout ne bouge pas : c'est la couchée qui s'écarte
    for(const q of Q)dedans(q);if(!mal)break}
  }
  pousse(q,n,J,T9){q.vx+=J*n[0]/MP;q.vz+=J*n[2]/MP;for(const i of [0,1,2])q.O[i]+=J*T9[i]/IP}
  // Deux quilles : le plus court chemin entre deux tiges, puis un choc à cet endroit.
  heurt(p,q){
   const A=p.A,B=q.A,x=p.x-q.x,z=p.z-q.z,b=A[0]*B[0]+A[1]*B[1]+A[2]*B[2],c=A[0]*x+A[2]*z,f=B[0]*x+B[2]*z,den=1-b*b;let s=den>1e-5?clamp((b*f-c)/den,0,L):L*.3,u=clamp(b*s+f,0,L);s=clamp(b*u-c,0,L)
   const X=x+s*A[0]-u*B[0],Y=s*A[1]-u*B[1],Z=z+s*A[2]-u*B[2],D=hypot(X,Y,Z),r=corps9(s)+corps9(u);if(D>=r||D<1e-6)return
   const n=[X/D,Y/D,Z/D],e=(r-D)*.45;p.x+=n[0]*e;p.z+=n[2]*e;q.x-=n[0]*e;q.z-=n[2]*e
   const vit=(k,s9)=>[k.vx+s9*(k.O[1]*k.A[2]-k.O[2]*k.A[1]),s9*(k.O[2]*k.A[0]-k.O[0]*k.A[2]),k.vz+s9*(k.O[0]*k.A[1]-k.O[1]*k.A[0])],vp=vit(p,s),vq=vit(q,u),vn=(vp[0]-vq[0])*n[0]+(vp[1]-vq[1])*n[1]+(vp[2]-vq[2])*n[2];if(vn>=0)return
   const Tp=[s*(A[1]*n[2]-A[2]*n[1]),s*(A[2]*n[0]-A[0]*n[2]),s*(A[0]*n[1]-A[1]*n[0])],Tq=[u*(B[1]*n[2]-B[2]*n[1]),u*(B[2]*n[0]-B[0]*n[2]),u*(B[0]*n[1]-B[1]*n[0])],nh=n[0]**2+n[2]**2,k=2*nh/MP+(Tp[0]**2+Tp[1]**2+Tp[2]**2+Tq[0]**2+Tq[1]**2+Tq[2]**2)/IP,J=-(vn<-.25?1.6:1)*vn/max(k,.05)
   this.pousse(p,n,J,Tp);this.pousse(q,n,-J,Tq);if(vn<-.4)this.bruit('bois',-vn)
  }
  // Une quille seule : elle se redresse tant qu'elle tient sur son pied, tombe au-delà, puis roule et s'arrête.
  pivote(q,d){
   const A=q.A,O=q.O,h=hypot(A[0],A[2]),couche=A[1]<=MINI+.02;let f=couche?3.2:q.vx*q.vx+q.vz*q.vz>.0004?5.2:9;const v=hypot(q.vx,q.vz);if(v>0){const k=max(0,v-f*d)/v;if(!couche){const g=1.5/L*v*(1-k)*A[1];O[0]+=q.vz/v*g;O[2]-=q.vx/v*g}q.vx*=k;q.vz*=k} // le pied freine, la tête continue
   if(!couche){const a=Math.acos(clamp(A[1],-1,1)),g=1.5*9.81/L*(sin(a)-BASC*min(1,a/.02)*cos(a));if(h>1e-6){O[0]+=A[2]/h*g*d;O[2]-=A[0]/h*g*d}const k=a<BASC?1-3.4*d:1-.5*d;O[0]*=k;O[1]*=1-3*d;O[2]*=k}else{const k=1-6*d;O[0]*=k;O[1]*=1-2.6*d;O[2]*=k}
   const X=O[1]*A[2]-O[2]*A[1],Y=O[2]*A[0]-O[0]*A[2],Z=O[0]*A[1]-O[1]*A[0];A[0]+=X*d;A[1]+=Y*d;A[2]+=Z*d
   if(A[1]<MINI){const e=(MINI-A[1]);A[1]=MINI;if(!q.bas){q.bas=true;this.bruit('sol',hypot(O[0],O[2])*.3)}const r=hypot(A[0],A[2])||1,m=O[0]*A[2]/r-O[2]*A[0]/r;if(m>0){O[0]-=1.22*m*A[2]/r;O[2]+=1.22*m*A[0]/r}void e}
   const n=hypot(A[0],A[1],A[2]);A[0]/=n;A[1]/=n;A[2]/=n;q.x+=q.vx*d;q.z+=q.vz*d
   if(q.z>BORD){q.fosse+=d;q.y=-min(FOSSE,4.6*q.fosse*q.fosse);if(A[1]>MINI+.05&&q.fosse<.5)O[0]+=26*d} // passé le bord, elle bascule dans la fosse
   if(q.x>1.22||q.x<-1.22){q.x=Math.sign(q.x)*1.22;q.vx*=-.45}if(q.z>FOND-.06){q.z=FOND-.06;q.vz*=-.28}
   const tx=q.x+A[0]*L,tz=q.z+A[2]*L;if(abs(tx)>1.25){const g=Math.sign(tx);O[2]+=g*.6*A[1]*d*60*.2;q.vx-=g*.8*d*8;A[0]-=g*(abs(tx)-1.25)*.4}
   // Couchée, le ventre au-delà du bord : elle glisse au fond de la rigole et s'y range dans le sens de la longueur.
   if(couche&&!q.fosse&&abs(q.x+A[0]*.24)>LARGE+.01){const g=Math.sign(q.x+A[0]*.24),k=min(1,d*9),s=A[2]<0?-1:1;q.goutte=min(1,(q.goutte||0)+d*4.6);A[0]-=A[0]*k;A[2]+=(s*sqrt(max(0,1-A[1]*A[1]-A[0]*A[0]))-A[2])*k;q.x+=(g*(LARGE+RIGOLE)-A[0]*.24-q.x)*k;q.vx*=1-k;q.y=-(CREUX-.012)*q.goutte*q.goutte*(3-2*q.goutte)}if(tz>FOND+.02){q.z-=(tz-FOND-.02)*.5;q.vz=min(q.vz,0)}
  }
  bruit(k,v){if(this.bruits.length<24)this.bruits.push([k,v])}
  // Relever : les quilles tombées montent au bout de leur ficelle ; toutes se reposent quand le tour recommence.
  // comptees : celles que l'on a comptées à terre. Une quille qui se redresse après coup ne compte pas deux fois ; une qui tombe trop tard se relève.
  range(tout,comptees=null){for(const q of this.q){if(tout||(comptees?q.la&&!comptees[q.i]:this.tient(q))){const [x,z]=PLAN[q.i];if(tout){q.x=x;q.z=TETE+z;q.la=true;q.fosse=q.goutte=0;q.y=0}q.vx=q.vz=0;q.A=[0,1,0];q.O=[0,0,0];q.bas=false}else q.la=false}this.b=null}
 }
}
// ---- À partir d'ici, tout ce qui se voit : la salle, la boule dans la main, la partie ------------------------------------------------------------------------
{
 const Q9=quilles12,F=foire12,{res,glisse}=F,{L,RB,LARGE,LIGNE,TETE,BORD,FOND,RIGOLE,CREUX,FOSSE}=Q9,X0=-280,Z0=120,LX=.55,SOL=.20,deg=PI/180,Va=V(),Vb=V(),CREME=0xf3e2c0,ROUGE=0xc8342a,BOIS=0x7a4a2c
 Q9.niveaux=[
  {nom:'Pour rire',dit:'Des bandes de cuir gardent la boule sur la piste.',bandes:true,guide:7.4,aide:.55,derive:0,adv:0},
  {nom:'Pour de bon',dit:'Plus de bandes : gare à la rigole.',bandes:false,guide:2.6,aide:.8,derive:0,adv:1},
  {nom:'Pour la gloire',dit:'La piste penche un peu, et personne ne te montre la ligne.',bandes:false,guide:0,aide:1,derive:.10,adv:2}]
 F.jeux.quilles={nom:'Les quilles de la taverne',lieu:'Au Rival Éternel',niveaux:Q9.niveaux,ecrit:n=>n+(n>1?' points':' point'),gens:[[['Ferréol',52],['Pivoine',46],['Toussaint',37],['Gros-Louis',33]],[['Ferréol',57],['Pivoine',49],['Ondine',44],['Toussaint',38]],[['Ferréol',61],['Ondine',52],['Pivoine',50],['Tibère',41]]]}
 // Trois habitués. x, a, v : l'écart de leur main, en place, en angle, en force ; ef : l'effet qu'ils savent donner.
 const ADV=[
  {id:'toussaint12',nom:'Toussaint',a:0x2f9a66,b:0xf6ead0,x:.23,an:.046,v:5.9,dv:1.1,ef:0,vise:.05,bon:['Tu as vu ça ? Moi non plus, j’ai fermé les yeux !','Elles sont tombées toutes seules !'],rate:['Elle a glissé. C’est la boule.','Je visais le mur du fond. Presque.']},
  {id:'pivoine12',nom:'Pivoine',a:0xd0508a,b:0xfff0f4,x:.12,an:.024,v:6.8,dv:.7,ef:0,vise:.12,bon:['Voilà. On range.','C’est comme les mauvaises herbes : à la racine.'],rate:['Je m’échauffe.','La prochaine sera la bonne, je lui ai parlé.']},
  {id:'ferreol12',nom:'Ferréol',a:0x2b5cad,b:0xf0b445,x:.038,an:.006,v:7.8,dv:.3,ef:.22,vise:.12,bon:['En mer, on joue sur un pont qui bouge. Ici, c’est reposant.','Le roi salue. Je salue le roi.'],rate:['Une vague. Si, si. J’ai senti une vague.','Hum. Le sel, dans les doigts.']}]
 Q9.adversaires=ADV
 const ONDINE={neuf:['Tout par terre ! C’est moi qui paie le jus de pomme !','Neuf ! Même le roi s’est couché !'],reste:['Et voilà, table rase.','Du beau ménage. Je t’embauche.'],roi:['Le roi tient bon. Il est têtu, comme ses clients.','Le roi reste debout, tout seul. Quelle dignité.'],bien:['Joli paquet.','Ça, c’est du bruit que j’aime.'],peu:['Une petite chute. On ne juge pas.','Elles t’ont vu venir.'],rien:['Le mur du fond te dit bonjour.','La rigole a toujours soif.']}
 // ---- La salle -------------------------------------------------------------------------------------------------------------------------------------------------------------
 // Le galbe d'une quille : la même courbe, passée au rabot (des points en plus entre les points). Le pied est un bout de bois plein, à peine bombé, avec son cerne brûlé.
 const GALBE=(P=>{const Q=[],n=P.length;for(let i=0;i<n-1;i++){const [p0,p1,p2,p3]=[P[max(0,i-1)],P[i],P[i+1],P[min(n-1,i+2)]];for(const u of [0,.5])Q.push([0,1].map(k=>.5*(2*p1[k]+(p2[k]-p0[k])*u+(2*p0[k]-5*p1[k]+4*p2[k]-p3[k])*u*u+(3*p1[k]-p0[k]-3*p2[k]+p3[k])*u*u*u)))}Q.push(P[n-1]);return Q.map(([r,y])=>[max(0,r),y])})([[.057,.006],[.066,.024],[.078,.075],[.093,.165],[.088,.245],[.062,.330],[.046,.390],[.050,.430],[.066,.480],[.063,.535],[.040,.578],[0,.592]])
 const quille=(M,roi)=>{const c=roi?0xf0d8a0:CREME,f0=M.n;M.lathe(0,0,0,GALBE,c,3,24);for(let j=0;j<GALBE.length;j++)for(let i=0;i<=24;i++)M.U[(f0+j*25+i)*3+1]=(i/24*tau*.072+.31)/grainSize[3] // le fil du bois suit la quille du pied à la tête, sans chevrons
  M.lathe(0,0,0,[[0,0],[.018,.0005],[.034,.0018],[.0465,.0035]],0xb07c48,0,20);for(const r of [.013,.024,.036])M.lathe(0,-.0004+r*r*1.5,0,[[r,0],[r+.0022,.0001]],0x7d5230,0,20);M.lathe(0,0,0,[[.0465,.0035],[.053,.0046],[.057,.006],[.0585,.009]],0x4a2a16,0,24)
  for(const [y,r,k] of [[.348,.060,ROUGE],[.382,.050,ROUGE],[.075,.080,roi?0xd9a441:0x2f6b46]])M.lathe(0,y,0,[[r-.004,-.011],[r+.0035,-.005],[r+.0035,.005],[r-.004,.011]],k,0,22)
  if(roi){M.lathe(0,.545,0,[[.060,0],[.066,.012],[.066,.030],[.058,.032]],0xf0b445,0,14);for(let i=0;i<7;i++){const a=i*tau/7;M.sheet([[.064*sin(a-.36),.574,-.064*cos(a-.36)],[.072*sin(a),.640,-.072*cos(a)],[.064*sin(a+.36),.574,-.064*cos(a+.36)]],0xf5bb3c,0);M.ball(.072*sin(a),.645,-.072*cos(a),.012,.012,.012,i%2?0xc8342a:0x2f6fd6,0,6)}}}
 const boule=M=>{M.ball(0,0,0,RB,RB,RB,0x8a4a22,3,28);for(const y of [-.052,.052]){const r=sqrt(RB*RB-y*y);M.lathe(0,y,0,[[r-.001,-.008],[r+.0035,0],[r-.001,.008]],0xf0b445,0,30)}for(const [a,b] of [[.0,.0],[.30,.0],[.15,.27]])M.at(0,0,0,a,()=>M.lathe(0,0,-RB+.004,[[.026,0],[0,.003]],0x2a1510,0,10,{rx:-PI/2}),{rx:b})}
 // Les bandes de cuir du premier degré : deux boudins cousus, couchés dans les rigoles, contre lesquels la boule rebondit.
 const bandes9=M=>{const de=LIGNE+.35,a=TETE-.42,n=9;for(const s of [-1,1]){const x=s*(LARGE-.04+RB+.10);for(let i=0;i<n;i++){const z0=mix(de,a,i/n),z1=mix(de,a,(i+1)/n),l=z1-z0;M.lathe(x,.085,(z0+z1)/2,[[.040,-l/2+.004],[.086,-l/2+.030],[.100,-l/2+.085],[.103,0],[.100,l/2-.085],[.086,l/2-.030],[.040,l/2-.004]],i%2?0xb5402f:0xa03428,9,16,{rx:PI/2});M.lathe(x,.085,z1,[[.060,-.022],[.092,-.014],[.092,.014],[.060,.022]],0xf0b445,0,16,{rx:PI/2});M.box(x,-.045,(z0+z1)/2,.12,.12,.10,0x5a3626,3)}}}
 // Le rideau du fond : un drap lourd qui tombe en plis, plus serrés en haut, un ourlet d'or, une tringle et ses anneaux.
 const rideau9=M=>{const n=78,H=[2.50,2.30,1.70,.95,.36,.25,.07],pli=(x,y)=>{const u=(x-LX)/1.32,k=mix(.026,.048,clamp((2.5-y)/2.4)),a9=u*30+.55*sin(u*7+1)+.10*(2.5-y)*sin(u*5);return [x+.012*sin(a9*2),FOND+.150+k*sin(a9)+.012*sin(u*4+y),cos(a9)*k*22]}
  for(let j=0;j<H.length-1;j++){const or=j===4,f0=M.n;M.color(or?0xd9a441:0x9a2f28);for(const y of [H[j],H[j+1]])for(let i=0;i<=n;i++){const x0=LX-1.32+2.64*i/n,[x,z,p]=pli(x0,y),creux=clamp((z-FOND-.105)/.09);M.vert(x,y+(j===H.length-2&&y<.1?.012*sin(x*19):0),z-(or?.004:0),p,.02,-1,x*3,y*3,or?0:9,y>.4?.004:.010,0,mix(1.16,.50,creux))}for(let i=0;i<n;i++){const a9=f0+i,b=a9+n+1;M.tri(a9,a9+1,b);M.tri(a9+1,b+1,b)}}
  M.cyl(LX,2.545,FOND+.150,.022,.022,2.76,0xb9803a,0,10,{rz:PI/2});for(let i=0;i<14;i++)M.lathe(LX-1.24+i*.19,2.545,FOND+.150,[[.034,-.005],[.040,0],[.034,.005]],0xd9a441,0,12,{rz:PI/2})}
 const salle12=()=>{const avant=quarter;Q9.salle=salle('quilles12',{name:'Les quilles du Rival',x:X0,z:Z0,w:7.6,d:15.4,h:3.9,floor:0x8a5a34,wall:0xefd9ae,wood:0x6a3f26,porte:{w:1.24,h:2.4,arc:true,c:0xa03c33},zoom:7.2,lights:[[-1.7,2.5,-2.6,13,true],[.55,2.10,4.05,15]],enter(){if(typeof later==='function')later(()=>{if(roomNow===Q9.salle&&!veiled&&!passe&&!pastime&&!sheet&&!speech)Q9.accueille()},vraiJeu?1250:0)}},(M,r)=>{
   // La piste : du frêne en longues lames, deux rigoles, des triangles de cuivre pour viser, une fosse au bout.
   const z0=LIGNE,z1=BORD,l=z1-z0,m=(z0+z1)/2;for(let i=0;i<9;i++)M.box(LX+(i-4)*.2115,SOL-.03,m,.208,.06,l,[0xe3bd84,0xd9b078,0xe8c690][i*7%3],11,{skip:'u'});M.box(LX,(SOL-.06)/2,m,1.89,SOL-.06,l-.03,0x6a4028,11,{skip:'ut'});
    // Une rigole : une gouge creusée dans une longue pièce de bois, entre la piste et son garde-corps.
    for(const s of [-1,1]){const c=LX+s*(LARGE+RIGOLE),pr=u=>SOL-CREUX+CREUX*.80*abs(u)**2.6;for(let i=0;i<8;i++){const a=-1+i/4,b=a+.25,xa=c+a*RIGOLE,xb=c+b*RIGOLE;M.sheet([[xa,pr(a),z1],[xb,pr(b),z1],[xb,pr(b),z0-.05],[xa,pr(a),z0-.05]],mixColor(0x4a2c1a,0x7a4c2c,abs(i-3.5)/3.5),3,{single:true})}M.box(c,(SOL-CREUX)/2-.005,z0-.03,RIGOLE*2,SOL-CREUX+.02,.05,0x5a3626,3);M.box(LX+s*(LARGE+RIGOLE*2+.045),.165,m,.09,.33,l+.1,BOIS,3);M.box(LX+s*(LARGE+RIGOLE*2+.045),.340,m,.13,.030,l+.1,0xd9a441,3)}
   M.box(LX,SOL+.001,z0-.03,1.92,.012,.07,0x2a1510,0,{skip:'u'});for(let i=-3;i<=3;i++)M.sheet([[LX+i*.24-.045,SOL+.004,z0+2.6-abs(i)*.22],[LX+i*.24,SOL+.004,z0+2.85-abs(i)*.22],[LX+i*.24+.045,SOL+.004,z0+2.6-abs(i)*.22]],0xc98a2c,0);for(const [x,z] of Q9.plan){M.lathe(LX+x,SOL,TETE+z,[[.075,.001],[0,.002]],0xb98a50,0,12)}
   for(const s of [-1,1])for(let i=0;i<4;i++)M.lathe(LX+s*.55,SOL+.001,z0+.7+i*.35,[[.022,.001],[0,.002]],0x6a3f26,0,8)
   // La fosse, son rideau de cuir, et le lambrequin peint qui cache les ficelles.
   M.box(LX,.012,(BORD+FOND)/2+.09,2.80,.024,FOND-BORD+.20,0x5a2f22,9,{skip:'u'});M.box(LX,SOL/2-.005,BORD+.012,1.90,SOL-.01,.024,0x4a2c1a,3);rideau9(M)
   M.box(LX,2.42,TETE-.62,3.0,1.10,.07,0x2f5f4a,11);M.box(LX,2.99,TETE-.62,3.14,.10,.14,0xd9a441,3);for(let i=0;i<10;i++){const x=LX-1.5+i*.3;M.sheet([[x,1.88,TETE-.665],[x+.3,1.88,TETE-.665],[x+.15,1.70,TETE-.665]],i%2?CREME:ROUGE,9)}M.at(LX,2.44,TETE-.67,0,()=>{for(const [i,[x,z]] of Q9.plan.entries())M.at(x*.52,(z-.6)*.52,0,0,()=>M.lathe(0,0,0,[[.085,0],[0,.012]],i===4?0xf0b445:CREME,0,14,{rx:-PI/2}));for(const s of [-1,1])M.at(s*1.02,0,0,0,()=>craft.sun(M,.34,0xf0c96a))})
   for(const s of [-1,1]){M.box(LX+s*1.5,1.5,TETE-.62,.16,3.0,.16,oak,3);M.box(LX+s*1.42,1.1,(TETE+FOND)/2,.07,2.2,FOND-TETE+1.1,0x5a3626,11)}
   // Le retour des boules : une gouttière de bois sur chevalets, et le berceau où elles attendent.
   const gx=LX-LARGE-.72;for(const s of [-1,1])M.box(gx+s*.13,.46,1.2,.05,.13,8.2,BOIS,3,{rx:.018});M.box(gx,.405,1.2,.24,.04,8.2,0x9a6a3c,11,{rx:.018});for(const z of [-2.6,-.2,2.2,4.6])for(const s of [-1,1])M.box(gx+s*.12,.20,z,.07,.42,.07,oak,3,{rz:s*-.12});M.box(gx,.50,-3.15,.56,.10,.72,BOIS,3);for(const s of [-1,1])M.box(gx+s*.27,.58,-3.15,.05,.14,.72,0xd9a441,3);for(const [x,z,c] of [[-.12,-3.0,0],[.13,-3.32,1]])M.ball(gx+x,.70,z,.15,.15,.15,c?0x5a3a7a:0x2f6b46,3,14)
   // À gauche, les gens : deux bancs, une table, des chopes, un tonneau.
   for(const z of [-.6,2.6])M.at(-2.55,0,z,PI/2,()=>{M.box(0,.44,0,2.3,.08,.38,0xb07a45,11);for(const s of [-1,1])M.box(s*.95,.21,0,.09,.42,.32,oak,3)});trestle(M,-2.72,-4.6,1.5,PI/2);for(const [x,z] of [[-2.6,-4.9],[-2.85,-4.2],[-2.55,-4.45]])mug(M,x,.8,z);candle(M,-2.75,.8,-4.62);craft.barrel(M,-3.1,5.0,1.05,0);craft.barrel(M,-3.05,6.0,.95,0);craft.barrel(M,-2.35,5.9,.9,.4);craft.sack(M,3.1,-6.6,0xd9bf8e,1,0)
   const g=dice(44);for(const [x,z,h] of [[-2.60,-1.35,-PI/2],[-2.58,-.55,-PI/2],[-2.60,.20,-PI/2],[-2.60,1.85,-PI/2],[-2.58,2.62,-PI/2],[-2.60,3.35,-PI/2]])Q9.assis.push([x,z,h])
   // Des lanternes au-dessus de la piste, des écus, une guirlande.
   for(const z of [-1.2,2.0]){M.cyl(LX,3.55,z,.012,.012,.7,iron,0,5);M.lathe(LX,3.02,z,[[.05,0],[.13,.03],[.13,.05],[.02,.20]],0xb07c2a,0,8);M.lathe(LX,2.80,z,[[.11,0],[.12,.02],[.12,.20],[.11,.22]],0xffd88a,0,8,{glow:.95});M.lathe(LX,2.78,z,[[.05,0],[.13,.012],[.13,.03]],0xb07c2a,0,8)}
   for(let i=0;i<16;i++){const u=i/15,x=-3.6+7.2*u,y=3.30-.42*sin(PI*((u*2)%1));M.sheet([[x-.12,y,-3.9,0],[x+.12,y,-3.9,0],[x,y-.30,-3.9,.03]],[ROUGE,CREME,0x2f6b46,0xf0b445][i%4],9)}
   M.box(.2,3.62,-5.6,7.4,.24,.26,oak,3);M.box(.2,3.62,.4,7.4,.24,.26,oak,3)
  },{ouest:(M,len)=>{ // le passe-plat : Ondine s'y accoude ; à côté, l'ardoise des records et l'étagère des coupes
    M.box(2.6,1.62,-.02,1.9,1.35,.10,0x2a1810,0,{skip:'b'});for(const s of [-1,1])M.box(2.6+s*1.02,1.62,-.09,.14,1.5,.16,oak,3);M.box(2.6,2.40,-.09,2.2,.14,.18,oak,3);M.box(2.6,.93,-.36,2.24,.08,.36,0xb07a45,11);M.box(2.6,.45,-.47,2.1,.90,.06,BOIS,11);for(const s of [-1,1])M.box(2.6+s*1.04,.45,-.26,.08,.90,.46,oak,3);for(const x of [1.85,3.42])mug(M,x,.97,-.38)
    M.box(-.6,2.05,-.08,1.7,1.05,.05,0x26302c,0);for(const s of [-1,1]){M.box(-.6+s*.88,2.05,-.10,.08,1.2,.09,BOIS,3);M.box(-.6,2.05+s*.56,-.10,1.84,.08,.09,BOIS,3)}for(let i=0;i<5;i++)for(let j=0;j<2;j++)M.box(-1.18+j*.62,2.36-i*.16,-.112,j?.24:.42,.022,.004,0xe9efe8,0);for(let k=0;k<4;k++)M.box(.02+k*.045,2.36-floor(k/2)*.16,-.112,.012,.09,.004,0xe9efe8,0,{rz:.1})
    M.box(-3.4,1.95,-.17,1.7,.06,.30,0x9a6a3c,11);for(const s of [-1,1])M.box(-3.4+s*.62,1.80,-.12,.05,.26,.20,oak,3)},
   est:(M,len)=>{const r=dice(5);for(const x of [-4.4,.4])craft.window(M,x,2.1,1.15,1.35,r,{lit:true});for(const [x,c,k] of [[-2.0,0x1f4d9c,0xf0b445],[2.8,0xa03c33,CREME]])craft.banner(M,x,2.95,.8,1.15,c,m=>craft.sun(m,.42))},
   sud:(M,len)=>{const r=dice(6);for(const s of [-1,1])craft.window(M,s*2.6,2.1,1.0,1.25,r,{lit:true})}})
  solids.push({x:X0+LX,z:Z0+(LIGNE+FOND)/2+.12,w:1.42,d:(FOND-LIGNE)/2,tall:false},{x:X0+LX-LARGE-.72,z:Z0+.9,w:.30,d:4.4,tall:false},{x:X0-2.6,z:Z0-4.6,w:.55,d:.9,tall:false},{x:X0-2.6,z:Z0-.6,w:.35,d:1.2,tall:false},{x:X0-2.6,z:Z0+2.6,w:.35,d:1.2,tall:false},{x:X0-2.7,z:Z0+5.6,r:.9,tall:false},{x:X0+3.1,z:Z0-6.6,r:.5,tall:false})
  // La salle n'a pas de porte à elle sur la place : on ressort à côté de la taverne.
  {const r0=ressort;ressort=function(r){if(r!==Q9.salle)return r0(r);const h=.84,q={x:12.75,z:74.35};muette=t+1.1;const k=r.monte||null;r.monte=null;if(k&&vraiJeu)later(()=>{if(roam.active&&!roomNow&&!a.ride)mountUp(a,k)},120);return {...q,h:h+PI,vue:h+PI+.2}}}
  doors.push({id:'jouer12',name:'Jouer aux quilles',x:X0+LX-.1,z:Z0+LIGNE-1.15,facing:PI,inside:true,open:()=>Q9.accueille()});quarter=avant}
 Q9.assis=[];if(typeof salle==='function')salle12()
 const QP='quilles12'
 // ---- Quilles, ficelles, boule, flèche de visée : cinq dessins en tout ------------------------------------------------------------------------------------------------------------
 let mq=null,mr=null,mf=null,mb=null,mg=null,mc=null,mo=null,G=null;const M4=new T.Matrix4(),QT=new T.Quaternion(),QU=new T.Quaternion(),UP=V(0,1,0),UN=V(1,1,1)
 // Le plafond : des planches sur solives, de poutre en poutre. Il ne fait pas d'ombre : la lumière des fenêtres garde son chemin.
 const plafond12=M=>{const x=-LX,y=3.86-SOL;for(let i=0;i<13;i++)M.box(x-3.6+i*.6,y+.05,0,.594,.03,15.4,[0x6e4a30,0x64422a,0x785236][i*7%3],3,{skip:'u'});for(let i=0;i<18;i++)M.box(x,y-.03,-7.45+i*.876,7.6,.13,.10,0x523420,3,{skip:'u'})}
 Q9.monter=()=>{if(G)return;G=Q9.g=group(town,X0+LX,SOL,Z0);G.userData.q=QP;const N=new Mason(),K=new Mason(),C=new Mason(),B=new Mason(),A9=new Mason();quille(N,false);quille(K,true);C.cyl(0,.5,0,.006,.006,1,0xe9dcc0,9,4,{open:true});boule(B)
  for(let i=0;i<26;i++){const z=.35+i*.27;A9.box(0,.004,z,.045,.006,.15,0xffc83c,0,{glow:.5,skip:'u'})}A9.sheet([[-.10,.008,7.35],[0,.008,7.65],[.10,.008,7.35]],0xffc83c,0,{glow:.5})
  const im=(m,n)=>{const o=new T.InstancedMesh(m.geometry(),Q9.mat??=F.matiere(true),n);o.frustumCulled=false;o.castShadow=!R.software;o.receiveShadow=true;G.add(o);return o};mq=im(N,8);mr=im(K,1);mf=im(C,9);mf.castShadow=false;mb=B.build(G);mg=A9.build(G,{cast:false,receive:false});mg.visible=false;mb.visible=false;mo=F.ombres(G,10,.50);mo.count=10;for(let i=0;i<10;i++)mo.poser(i,0,-9,0,0,1e-4,1e-4);{const N9=new Mason();bandes9(N9);mc=N9.build(G);mc.visible=false}{const N9=new Mason();plafond12(N9);N9.build(G,{cast:false,receive:false})}Q9.table=new Q9.Table();Q9.poseQ(Q9.table,0)
 }
 // leve[i] : de combien une quille est montée au bout de sa ficelle.
 // Debout, elle pose sur son pied ; penchée, sur l'arête de son pied ; couchée, sur le ventre et la tête, qui pique un peu du nez. Elle n'entre jamais dans le bois.
 const TOUR=[[0,.052],[.012,.062],[.075,.078],[.120,.087],[.165,.093],[.205,.0915],[.245,.088],[.330,.062],[.430,.050],[.480,.066],[.535,.063],[.578,.040]],appui=y=>{const c=sqrt(max(0,1-y*y));let m=0;for(const [s,r] of TOUR){const v=r*c-s*y;if(v>m)m=v}return m}
 Q9.appui=appui
 Q9.leve=new Float32Array(9);Q9.poseQ=(T9,d)=>{if(!mq)return;let n=0;for(const q of T9.q){const y=Q9.leve[q.i],s=y>0?.05*sin(t*5+q.i*1.7)*clamp(y*2):0,la=q.la||y>0,A1=q.A[1],k=ease(clamp((.36-A1)/.22)),v=mix(A1,-.086,k),h9=hypot(q.A[0],q.A[2])||1,f=sqrt(max(0,1-v*v))/h9;Va.set(A1>.9999?s:q.A[0]*f+s,v,A1>.9999?s*.6:q.A[2]*f+s*.6).normalize();QT.setFromUnitVectors(UP,Va);M4.compose(Vb.set(q.x,(q.y||0)+y+appui(v),q.z),QT,la?UN:Va.setScalar(1e-4));if(q.i===4)mr.setMatrixAt(0,M4);else mq.setMatrixAt(n++,M4);const h=3.6-y-L;M4.compose(Vb.set(q.x,y+L-.02,q.z),QU,Va.set(y>.02?1:1e-4,max(.01,h),y>.02?1:1e-4));mf.setMatrixAt(q.i,M4)
  // Son ombre, au ras du bois : ronde sous le pied quand elle est debout, longue quand elle est couchée ; elle s'efface quand la ficelle la tire.
  {const X9=q.A[0],Z9=q.A[2],l=hypot(X9,Z9),e=la?clamp(1-y/.8):0,m=L*.5*l;mo.poser(q.i,q.x+(l>.02?X9*L*.5:0),(q.y||0)+.005,q.z+(l>.02?Z9*L*.5:0),atan2(X9,Z9),max(1e-4,(.088-.012*l)*e),max(1e-4,(.088+m*.86)*e))}}for(const o of [mq,mr,mf,mo])o.instanceMatrix.needsUpdate=true}
 const roule=(b,sol)=>{mb.visible=!!b;if(b){mb.position.set(b.x,b.y,b.z);mb.rotation.set(b.r,0,-(b.vx||0)*.05)}const e=b&&sol?.135:1e-4;mo.poser(9,b?b.x:0,b&&sol?b.y-RB+.005:-9,b?b.z:0,0,e,e);mo.instanceMatrix.needsUpdate=true}
 // ---- Le corps -----------------------------------------------------------------------------------------------------------------------------------------------------------------------------
 const C12={px:0,py:0,pz:0,rx:0,ry:0,rz:0,tx:0,ty:0,tz:0},mD=V(),mG=V()
 const bras=(p)=>{const u=p.arme.x,w=p.jet;if(w>0){const k=clamp(w/.22),s=ease(clamp((w-.18)/.35));mD.set(mix(mix(.46,.40,k),.26,s),mix(mix(.02,-.36,sin(PI*min(1,k*.9)))*1,.40,s),mix(mix(.44,-.42,k),-.62,s));mG.set(-.52,.18,-.12);return}
  mD.set(mix(.14,.47,ease(u*1.3)),mix(.10,.0,ease(u))-.22*sin(PI*clamp(u))*.6,mix(-.50,.46,ease(u)));mG.set(mix(-.14,-.52,ease(u*1.5)),mix(.10,.20,u),mix(-.50,-.16,ease(u)))}
 Q9.pose=(A9,B9)=>{const p=pastime;if(p?.kind!=='quilles')return;const k=p.tour9===0&&p.tient?1:p.jet>0?1:0;p.kb=mix(p.kb??0,k,.2);if(p.kb<.01)return;bras(p);A9.lerp(mG,p.kb);B9.lerp(mD,p.kb)}
 {const avant=fight.corps;fight.corps=(q,d)=>{const o=avant?.(q,d),p=pastime;if(q!==a||p?.kind!=='quilles'||q.light)return o;const r=o||C12;if(!o)for(const k in r)r[k]=0;const u=ease(p.arme.x)*(p.tient?1:0),w=p.jet>0?sin(PI*clamp(p.jet/.7)):0;r.rx-=.34*u+.52*w;r.py-=.10*u+.16*w;r.pz-=.06*w;r.ry+=.22*u-.16*w;r.tx+=.30*u+.44*w;r.ty+=clamp(-p.an.x*1.2,-.4,.4)*u;return r}}
 metiers.quille12=(Q,n,T9)=>{const s=n.lance12;coudes(Q,.5,-.5,.5);if(!s){repos(Q,n);return}const u=s.u,w=s.w;Q.urx=-.30*u-.34*sin(PI*clamp(w));Q.py=-.03*u-.06*sin(PI*clamp(w));Q.trx=.24*u;if(w>0){const k=ease(clamp(w*3)),q=ease(clamp((w-.35)*2));mainD(Q,.26,mix(mix(.62,.34,sin(PI*k)),1.12,q),mix(mix(.34,-.34,k),-.32,q));mainG(Q,-.40,.70,-.05)}else{mainD(Q,mix(.08,.34,u),mix(.80,.62,u),mix(-.34,.32,ease(u)));mainG(Q,mix(-.08,-.40,u),mix(.80,.72,u),mix(-.34,-.05,u))}}
 // ---- La partie --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
 const HP=SOL-.055,TOURS=5,champ9=(v,mini)=>max(v,2*Math.atan(Math.tan(mini*deg/2)/(camera.aspect||1.4))/deg),auHasard9=L9=>L9[floor(Math.random()*L9.length)],W=(x,z)=>toWorld(X0+x,Z0+z)
 const plan=p=>{const A9=camera.aspect||1.4,s=clamp((A9-.5)/.8),b=Q9.table.b
  if(p.etat==='intro'){const k=ease(clamp(p.T/2.2));return {E:[LX+mix(-.9,.55,k),mix(.75,1.75,k)+HP,mix(TETE-2.6,LIGNE-2.5,k)],C:[LX+mix(.1,0,k),mix(.45,.55,k)+HP,mix(TETE+.6,TETE-1.6,k)],fov:champ9(46,34),w:16}}
  if(['roule','compte'].includes(p.etat)&&(b||p.etat==='compte')){ // L'œil double celui qui lance par la gauche, au-dessus de l'épaule ; il ne descend vers les quilles qu'une fois devant lui. Son heaume ne bouche jamais la piste.
   const z=min(b?b.z:TETE,TETE-.2),k=ease(clamp((z-LIGNE)/5.2)),u=ease(clamp((p.o.E[2].x-Z0-LIGNE+.35)/4.4));return {E:[LX+mix(max(1.14,(p.xj??0)+1.10),.86,u),mix(2.12,.74,u)+HP,mix(LIGNE-1.2,TETE-1.95,k)],C:[LX+(b?b.x*.35*(1-k):0)+.04*k,mix(.45,.27,k)+HP,mix(TETE-1.5,TETE+.66,k)],fov:champ9(mix(47,45,k),34),w:p.etat==='compte'?3.4:7}}
  const x=p.tour9===0?p.xs.x:.15;return {E:[LX+x*.75+mix(.46,1.14,s),mix(2.25,2.10,s),LIGNE-mix(3.3,3.35,s)-.25*p.arme.x],C:[LX+x*.35+p.an.x*3.2+.78*s,mix(.30,.42,s)+HP,TETE-2.2],fov:champ9(45,34),w:4.6}}
 const suis=(p,d)=>{const q=plan(p),o=p.o;for(let i=0;i<3;i++){glisse(o.E[i],q.E[i]+(i===0?X0:i===2?Z0:0),q.w,d);glisse(o.C[i],q.C[i]+(i===0?X0:i===2?Z0:0),q.w*1.1,d)}glisse(o.f,q.fov,q.w,d);Q9.vue=o.f.x;p.E=o.E.map(x=>x.x);p.C=o.C.map(x=>x.x)}
 const oeil=()=>{const p=pastime;if(p?.kind!=='quilles'||!p.E||sheet)return false;const e=toWorld(p.E[0],p.E[2]),c=toWorld(p.C[0],p.C[2]);camera.position.set(e.x,p.E[1],e.z);camera.lookAt(c.x,p.C[1],c.z);return true}
 // Le pouce. On tire vers soi : le bras recule, la flèche se dessine ; de côté, on vise. On lance d'un geste vers les quilles, ou en levant le doigt.
 // Un geste qui finit de travers donne de l'effet. Tant que le bras n'a pas reculé, glisser de côté fait changer de place.
 const doigt=(p,quoi,e)=>{const n=F.ms();if(quoi==='down'){if(p.etat==='intro'||p.etat==='compte'&&p.T>.5||p.tour9===1){p.presse=true;return true}if(p.etat!=='pret'||p.main)return true;p.main={id:e.pointerId,x:e.clientX,y:e.clientY,ax:e.clientX,ay:e.clientY,x0:p.xb,t:n,vx:0,vy:0,bas:0};return true}
  const m=p.main;if(!m||m.id!==e.pointerId)return quoi!=='move';const H=innerHeight,dt=max(.004,(n-m.t)/1000)
  if(quoi==='move'){m.vx=mix(m.vx,(e.clientX-m.ax)/dt,.45);m.vy=mix(m.vy,(m.ay-e.clientY)/dt,.45);m.ax=e.clientX;m.ay=e.clientY;m.t=n;const dy=(e.clientY-m.y)/(H*.24),dx=e.clientX-m.x;m.bas=max(m.bas,dy)
   if(m.bas<.12){p.xb=clamp(m.x0+dx/innerWidth*2.6*(innerWidth<600?.6:1),-.66,.66);m.xa=e.clientX}else{p.veut=clamp(dy);p.ab=clamp((e.clientX-(m.xa??m.x))/(H*.42),-1,1)*.115;p.arrive9=max(p.arrive9||0,p.veut)}
   if(m.vy>900&&m.bas>.14&&dy<m.bas-.10)jette(p,clamp(m.vy/3000),m);return true}
  if(quoi==='up'&&m.bas>.16&&p.main)jette(p,clamp(m.vy/3000),m);else{p.main=null;p.veut=0}return true}
 const jette=(p,vif,m)=>{if(p.etat!=='pret'||!p.tient)return;const N=p.N,f=clamp(max(p.arrive9||0,.25)*.62+vif*.55),v=mix(5.0,9.4,f),h=clamp(((m?.vx||0)/max(500,abs(m?.vy||0)+400)),-1,1);p.main=null;p.veut=0;p.arrive9=0;p.jet=.001;p.tient=false;p.etat='jette';p.T=0;F.tait();p.coup={x:clamp(p.xs.x+.02,-.72,.72),v,an:p.an.x*N.aide*1.0+h*.018*N.aide,ef:clamp(h*.9*N.aide,-1,1)+N.derive};foley(420,180,.18,.12)}
 const lance9=(p,c)=>{const T9=Q9.table;p.xj=c.x;T9.bandes=p.N.bandes;T9.lance(c.x,c.v,c.an,c.ef);p.etat='roule';p.T=0;p.avant=T9.debout();foley(170,90,.16,.40);tone(96,58,.14,'sine',.18)}
 // Le compte : combien sont tombées, ce que cela vaut, ce qu'en dit la patronne.
 const compte=p=>{
  const T9=Q9.table,reste=T9.debout(),n=p.avant-reste,j=p.tour9,plus=!reste?(p.boule===0?6:3):0,roi=reste===1&&T9.tient(T9.q[4]);p.etat='compte';p.T=0;p.chute=n;p.tombe=T9.q.map(q=>!T9.tient(q));p.pts[j]+=n+plus;p.cases[j].push(n);p.hud?.maj(p.pts);peintDalle(p)
  const k=!n?'rien':!reste?(p.boule===0?'neuf':'reste'):roi?'roi':n>=6?'bien':n<=2?'peu':'';F.points(n?'+'+(n+plus):'0',innerWidth/2,innerHeight*.36,!reste?'or':n>=6?'bleu':n?'':'rien');if(!reste){if(!j)p.faits.add(p.boule===0?'neuf':'reste');F.titre(p.boule===0?'Tout par terre !':'Table rase !',p.boule===0?'Six points de mieux':'Trois points de mieux',1.9);cheer(p.boule===0?1:.7);tone(784,1174,.2,'triangle',.08)}else if(n>=6)cheer(.45)
  if(j===1&&Math.random()<.6)F.dit(auHasard9(n>=6||!reste?p.adv.bon:p.adv.rate),p.adv.nom,2.4);else if(k&&(k!=='bien'||Math.random()<.6))F.dit(auHasard9(ONDINE[k]),'Ondine',2.4)
 }
 const suite=p=>{
  const vide=p.tombe.every(x=>x);if(p.boule===0&&!vide){p.boule=1;releve(p,false);return}
  p.boule=0;if(p.tour9===1)p.tour++;p.tour9=1-p.tour9;if(p.tour>=TOURS){fin(p);return}releve(p,true)
 }
 const releve=(p,tout)=>{p.etat='releve';p.T=0;p.tout=tout;const T9=Q9.table;p.de=T9.q.map(q=>({x:q.x,z:q.z,y:max(-.3,q.y||0),A:[...q.A],la:q.la,tient:q.la&&!p.tombe[q.i]}));foley(300,520,.5,.05)}
 const pret=p=>{p.etat='pret';p.T=0;p.jet=0;p.tient=p.tour9===0;p.arrive9=0;p.veut=0;p.ab=0;p.main=null;peintDalle(p);if(p.tour9===1){p.etat='autre';p.T=0}else if(p.tour===0&&p.boule===0&&!F.etat.faits.quille)F.consigne({doigt:'Tire vers toi, vise, puis lance vers les quilles',souris:'Appuie, tire vers toi, vise, puis lance vers les quilles',touches:'Flèches : vise. Tiens Entrée pour armer, lâche pour lancer',manette:'Manche : vise. Tiens {A} pour armer, lâche pour lancer'},5)}
 // Où viserait quelqu'un du métier : entre la première et sa voisine ; ensuite, là où il en reste le plus.
 const vise9=(p)=>{const T9=Q9.table,A9=p.adv,L9=T9.q.filter(q=>T9.tient(q)),g=()=>sqrt(-2*Math.log(1-Math.random()*.999))*cos(tau*Math.random());let x=(Math.random()<.5?-1:1)*A9.vise;if(L9.length<9){let m=-1;for(const q of L9){const n=L9.reduce((s,k)=>s+(abs(k.x-q.x)<.34?1:0)-(k.z<q.z&&abs(k.x-q.x)<.1?.2:0),0);if(n>m){m=n;x=q.x+(q.x>.05?-.07:.07)}}}return {x:clamp(x+g()*A9.x-A9.ef*.55,-.78,.78),v:A9.v+g()*A9.dv,an:g()*A9.an,ef:A9.ef+p.N.derive*.4}}
 // Le compte final se fait une seule fois : au tableau, ou en partant après la dernière boule.
 const resultat=p=>{if(!p.resultat){const gagne=p.pts[0]>=p.pts[1];p.resultat={gagne,...F.fini('quilles',p.niv,p.pts[0],{place:gagne?1:2,faits:[...p.faits]})}}return p.resultat}
 const fin=p=>{p.etat='bilan';p.T=0;const r=resultat(p),gagne=r.gagne;F.panneau({titre:gagne?'Tu gagnes la partie !':p.adv.nom+' gagne la partie',sous:r.record?'Ta meilleure partie':'Ton record : '+F.jeux.quilles.ecrit(F.meilleur('quilles',p.niv)),ecrit:F.jeux.quilles.ecrit,lignes:[{nom:'Toi',score:p.pts[0],moi:true,a:0xe0342c},{nom:p.adv.nom,score:p.pts[1],a:p.adv.a}].sort((x,y)=>y.score-x.score||(x.moi?-1:1)),note:r.prime?'Prime du jour : +'+r.prime+' pièces':'',lots:r.lots,boutons:[['Encore',p.valide=()=>{const n=p.niv;p.end();Q9.commence(n)}],['Reposer la boule',()=>p.end()]]});if(gagne){cheer(1);for(const [i,f] of [523,659,784,1046].entries())later(()=>tone(f,f,.30,'triangle',.08),i*140);if(r.prime)later(coinSound,700)}}
 // L'ardoise de l'écran : neuf ronds, et les tours déjà joués.
 const faitDalle=(b,p)=>{const S=(k,o)=>svg(k,o),s=S('svg',{viewBox:'-46 -8 92 92'});p.ronds=Q9.plan.map(([x,z],i)=>{const c=S('circle',{cx:-x*62,cy:74-z*58,r:i===4?9.5:8,class:i===4?'roi':''});s.append(c);return c});p.dalle=F.el('div','dalle12',s,p.txt=F.el('span','',''));b.append(p.dalle)}
 const peintDalle=p=>{if(!p.ronds)return;const T9=Q9.table;p.ronds.forEach((c,i)=>c.classList.toggle('bas',!T9.tient(T9.q[i])));p.txt.textContent='Tour '+min(TOURS,p.tour+1)+' sur '+TOURS+' · '+(p.boule?'seconde boule':'première boule')}
 // ---- Une image -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
 const pas=d=>{
  const p=pastime,T9=Q9.table;p.T+=d;p.dedans=min(1,(p.dedans||0)+d*2);if(held&&!p.cle){p.cle=true;if(p.etat==='bilan'){if(p.T>.5){p.valide?.();return}}else if(p.etat!=='pret')p.presse=true}
  // Au clavier et à la manette : de côté, on vise ; tenir Entrée arme le bras, lâcher lance.
  {let u=stickX+ +(keys.has('KeyD')||keys.has('ArrowRight'))- +(keys.has('KeyA')||keys.has('KeyQ')||keys.has('ArrowLeft'));if(p.etat==='pret'&&abs(u)>.1){if(held)p.ab=clamp(p.ab+u*d*.11,-.115,.115);else p.xb=clamp(p.xb+u*d*.75,-.66,.66)}if(p.etat==='pret'&&!p.main){if(held&&p.cle&&p.T>.25){p.veut=min(1,p.veut+d*.8);p.arrive9=p.veut;p.clef=true}else if(!held&&p.clef){p.clef=false;jette(p,.35,null)}}}if(!held)p.cle=false
  glisse(p.xs,p.xb,11,d);glisse(p.an,p.ab,13,d);glisse(p.arme,p.veut,p.veut?15:10,d)
  // Où se tient chacun : à la ligne pour lancer, de côté pour regarder.
  {const moi=p.tour9===0||p.etat==='intro'&&p.tour===0,x=moi?LX+p.xs.x-.30:-1.35,z=moi?LIGNE-.62+(p.jet>0?.34*ease(p.jet/.3):-.16*p.arme.x):LIGNE-1.35,w=W(x,z),k=1-Math.exp(-d*(moi&&!p.jet?6:9)),L9=hypot(w.x-a.x,w.z-a.z);if(L9>2.5){a.x=w.x;a.z=w.z}else{const m=min(L9,3.6*d+L9*k*.6);if(L9>.002){a.x+=(w.x-a.x)/L9*m;a.z+=(w.z-a.z)/L9*m}}a.h+=angleDiff(gateAngle+PI-(moi?p.an.x*.8:-.35),a.h)*min(1,d*7);a.floor=0;here=toTown(a.x,a.z)}
  if(p.jet>0)p.jet+=d
  const n=p.n;if(n){const ici=p.tour9===1&&!['bilan'].includes(p.etat),c=p.lan,x=X0+(ici?LX+(c?c.x:0)-.24:n.at12[0]),z=Z0+(ici?LIGNE-.60+(n.lance12?.w>0?.25:0):n.at12[1]),dx=x-n.x,dz=z-n.z,L9=hypot(dx,dz),v=min(L9,1.9*d);if(L9>.01){n.x+=dx/L9*v;n.z+=dz/L9*v;n.reel=L9>.12?1.9:0;n.h+=angleDiff(L9>.3?atan2(-dx,-dz):ici?PI:n.turn12,n.h)*min(1,d*8)}else{n.reel=0;n.h+=angleDiff(ici?PI:n.turn12,n.h)*min(1,d*8)}n.turn=n.h}
  if(p.etat==='intro'){if(p.T>2.3||p.presse&&p.T>.3)pret(p)}
  else if(p.etat==='jette'){if(p.jet>.17){if(!F.etat.faits.quille){F.etat.faits.quille=1;F.garder()}lance9(p,p.coup)}}
  else if(p.etat==='autre'){const s=n?n.lance12??={u:0,w:0}:{u:0,w:0};p.lan??=vise9(p);const q=p.presse?3:1;s.u=ease(clamp((p.T-.75)/.55));if(p.T*q>1.5||p.T>1.5){s.w+=d*2.6;if(s.w>.34&&!p.lachee){p.lachee=true;lance9(p,p.lan)}}}
  else if(p.etat==='roule'){
   T9.avance(d);let bois=0;for(const [k,v] of T9.bruits){if(k==='choc'){foley(1500+300*Math.random(),320,.08,min(.5,.10*v));tone(420,210,.07,'triangle',.05*min(3,v));if(!p.boum){p.boum=true;const fort=v>3.5;if(fort){suspend(.75,.34);p.sec=1}manette?.secouer?.(.6,.4,110)}}else if(k==='bois'&&bois++<3){foley(1900+500*Math.random(),500,.05,min(.24,.07*v));tone(640+160*Math.random(),380,.05,'triangle',.025*min(3,v))}else if(k==='sol')foley(900,260,.05,.06);else if(k==='bande')foley(300,140,.08,.2);else if(k==='rigole')foley(200,90,.35,.28);else if(k==='fond')foley(150,60,.18,.35)}T9.bruits.length=0
   const b=T9.b;if(b&&!b.fini&&b.y>=RB-.01&&(p.gro=(p.gro||0)-d)<0){p.gro=.085;foley(120+12*hypot(b.vx,b.vz),78,.10,.055)}
   if(T9.calme()&&p.T>.8||T9.impact&&T9.t-T9.impact>3.3||p.T>7)compte(p)}
  else if(p.etat==='compte'){T9.avance(d);if(p.T>(p.tour9===1?1.15:1.5)||p.presse&&p.T>.35){if(n?.lance12)n.lance12=null;p.lan=null;p.lachee=false;p.boum=false;suite(p)}}
  else if(p.etat==='releve'){ // les ficelles tirent : ce qui est tombé monte ; au tour suivant, tout redescend à sa place
   const k=ease(clamp(p.T/.55)),r=ease(clamp((p.T-.62)/.55));T9.q.forEach((q,i)=>{const o=p.de[i],[x,z]=Q9.plan[i];if(!p.tout&&o.tient)return;const y0=o.la?max(0,o.y):2.1;if(p.tout){q.x=mix(o.la?o.x:x,x,k);q.z=mix(o.la?o.z:TETE+z,TETE+z,k);Q9.leve[i]=o.tient&&p.tout?.35*sin(PI*clamp(p.T/1.1)):mix(mix(y0,2.1,k),0,r)}else if(o.la){q.x=mix(o.x,x,k);q.z=mix(o.z,TETE+z,k);Q9.leve[i]=mix(y0,2.1,k)}q.y=mix(min(0,o.y),0,k);const A9=o.la?o.A:[0,1,0];q.A=[mix(A9[0],0,k),mix(A9[1],1,k),mix(A9[2],0,k)];const m=hypot(...q.A)||1;q.A=q.A.map(v=>v/m)});p.ret=clamp(p.T/1.0)
   if(p.T>(p.tout?1.22:.62)||p.presse&&p.T>.62){T9.range(p.tout,p.tombe);for(let i=0;i<9;i++)Q9.leve[i]=T9.q[i].la?0:2.1;if(p.tout)for(let i=0;i<9;i++)foley(1300+80*i,500,.03,.03);pret(p)}}
  p.presse=false;Q9.poseQ(T9,d)
  // La boule : dans la main, sur la piste, ou dans la gouttière du retour.
  const b=T9.b;if(p.tient||p.etat==='jette'){a.hands[1].hand.getWorldPosition(Va);const q=toTown(Va.x,Va.z),l=p.arme.x<.15&&!p.jet?1:0;roule({x:q.x-X0-LX-.10*l,y:Va.y-SOL-.10,z:q.z-Z0+.05*l,r:p.arme.x*-1.2})}else if(p.etat==='autre'&&n&&!p.lachee){const o=n.os,k=OS.avantD*12,h=handRest(1),g=j=>o[k+j]*h[0]+o[k+j+1]*h[1]+o[k+j+2]*h[2]+o[k+j+3],x=g(0),y=g(4),z=g(8),c=cos(n.h),s=sin(n.h),e=n.g.scale;roule({x:n.x+(x*c+z*s)*e.x-X0-LX,y:max(.17,y*e.y-SOL-.09),z:n.z+(-x*s+z*c)*e.z-Z0,r:0})}else if(b&&p.etat!=='releve')roule(b,true);else if(p.etat==='releve'){const u=p.ret||0;roule({x:-LARGE-.72,y:.60-SOL,z:mix(5.2,-2.8,u),r:-u*40})}else roule(null)
  if(mg){const N=p.N,on=p.etat==='pret'&&p.tient&&N.guide&&p.arme.x>.12;mg.visible=!!on;if(on){mg.position.set(p.xs.x+.02,.004,LIGNE+.1);mg.rotation.y=-p.an.x*N.aide*-1;mg.scale.set(1,1,N.guide/7.6*mix(.35,1,ease(p.arme.x)))}}
  Q9.gradin.v=mix(Q9.gradin.v||0,p.etat==='compte'?(p.chute>=7?1:p.chute>=4?.55:.1):.04,min(1,d*5));Q9.gradin.value.z=Q9.gradin.v*(.55+.45*sin(t*8));suis(p,d)
 }
 Q9.gradin={value:new T.Vector4(0,0,0,0),v:0}
 Q9.commence=(niv=0)=>{
  hush();closeSheet?.();goal=null;Q9.monter();const N=Q9.niveaux[niv],adv=ADV[N.adv],n=folk.find(q=>q.id===adv.id),de=camera.position,v=camera.getWorldDirection(V()),e=toTown(de.x,de.z),c=toTown(de.x+v.x*7,de.z+v.z*7);Q9.table.range(true);Q9.leve.fill(0)
  const p={kind:'quilles',niv,N,adv,n,label:'Lancer',etat:'intro',T:0,tour:0,tour9:0,boule:0,pts:[0,0],cases:[[],[]],faits:new Set(),xs:res(0),xb:0,an:res(0),ab:0,arme:res(0),veut:0,jet:0,tient:false,main:null,o:{E:[res(e.x),res(de.y),res(e.z)],C:[res(c.x),res(de.y+v.y*7),res(c.z)],f:res(49)},oeil,step:pas,doigt:(q,x)=>doigt(p,q,x),key(k){if(k==='leave')p.end()},
   end(){if(pastime!==p)return;if(!p.resultat&&p.etat==='compte'&&p.tour9===1&&p.tour===TOURS-1&&(p.boule===1||p.tombe.every(x=>x)))F.solder(resultat(p),p.resultat.gagne?1:2);pastime=null;a.pose=null;F.ferme();hush();hudKey='';if(mb)roule(null);if(mg)mg.visible=false;if(mc)mc.visible=false;F.anneau(a,true);Q9.table.range(true);Q9.leve.fill(0);Q9.poseQ(Q9.table,0);Q9.gradin.value.z=0;if(n){n.lance12=null;n.reel=0;[n.x,n.z]=[X0+n.at12[0],Z0+n.at12[1]];n.turn=n.h=n.turn12}for(const l of a.legs){l.px=null;l.swing=null}yaw=gateAngle+PI;pitch=.34;zoom=7.2;kept=null;Q9.sortie=Q9.vue}}
  pastime=p;a.calm=1;a.armed=false;a.pose=Q9.pose;mc.visible=!!N.bandes;F.anneau(a,false);F.presents();const b=F.ouvre('quilles');if(b){p.hud=F.fanions([{nom:'Toi',moi:true,a:0xe0342c,b:0xfff0d2},{nom:adv.nom,a:adv.a,b:adv.b}]);faitDalle(b,p)}peintDalle(p);F.titre('Les quilles du Rival','Contre '+adv.nom+', en cinq tours',2.2);hudKey='';return p
 }
 // ---- Chez Ondine --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
 const coupe=(c,d)=>M=>{M.lathe(0,0,0,[[.115,0],[.120,.014],[.060,.034],[.026,.060],[.030,.110],[.022,.130],[.070,.165],[.120,.235],[.135,.310],[.128,.312],[.110,.240],[.055,.180],[0,.170]],c,0,22);for(const s of [-1,1])M.strand([[s*.125,.290,0],[s*.190,.285,0],[s*.195,.225,0],[s*.110,.200,0]],()=>.011,c,0,6);M.lathe(0,.262,0,[[.128,-.010],[.137,0],[.133,.010]],d,0,22);M.ball(0,.075,0,.034,.026,.034,d,0,10)}
 Object.assign(F.lots,{coupe0:{jeu:'quilles',fait:'premier0',nom:'La coupe d’étain',dit:'Elle t’attend sur l’étagère d’Ondine.',comment:'Gagner pour rire',forme:coupe(0xa9b2bd,0x6f7a88)},coupe1:{jeu:'quilles',fait:'premier1',nom:'La coupe d’argent',dit:'Elle t’attend sur l’étagère d’Ondine.',comment:'Gagner pour de bon',forme:coupe(0xe4eaf2,0xf0b445)},coupe2:{jeu:'quilles',fait:'premier2',nom:'La coupe d’or',dit:'Elle t’attend sur l’étagère d’Ondine.',comment:'Gagner pour la gloire',forme:coupe(0xf5b93a,0xc8342a)}})
 // Les coupes gagnées, sur l'étagère du mur.
 Q9.etagere=()=>{Q9.ge?.removeFromParent();Q9.ge=null;const L9=['coupe0','coupe1','coupe2'].filter(k=>F.etat.lots.includes(k));if(!L9.length||!builtTown)return;const g=Q9.ge=group(town,X0-3.8,0,Z0);g.rotation.y=-PI/2;g.userData={q:QP,face:[-1,0]};const M=new Mason();L9.forEach((k,i)=>M.at(-3.4+(i-1)*.48,1.98,-.18,.2*(i-1),()=>F.lots[k].forme(M),{s:1.1}));M.build(g,{cast:false});(Q9.salle.hung??=[]).splice(0);Q9.salle.hung.push(g);g.visible=roomNow===Q9.salle}
 {const avant=F.affiche;F.affiche=()=>{avant?.();Q9.etagere()}}
 if(typeof panes==='object'){wares.quilles12={label:'Les quilles',items:{}};panes.quilles12=(body,cta)=>F.fiche(body,cta,'quilles',{bouton:'Prendre la boule',lance:n=>Q9.commence(n),options:()=>[F.el('p','note12f','Cinq tours, deux boules par tour. Neuf d’un coup : six points de plus. Contre '+['Toussaint','Pivoine','Ferréol'][F.etat.niv.quilles||0]+'.')]})}
 Q9.accueille=()=>openSheet({id:'quilles12',name:'Les quilles du Rival',who:'Ondine',tabs:['quilles12'],say:'Tire la boule vers toi, vise entre deux quilles, et laisse le bruit faire le reste.',facing:0})
 doors.push({id:'quilles12',name:'Jouer aux quilles',x:13.5,z:75.0,facing:.84,open(){if(vraiJeu&&(passe||veiled||roomNow))return;const r=Q9.salle;r.monte=a.ride?.kind||null;if(a.ride)dismount(a,true);enterRoom('quilles12')}})
 listeners.push(name=>{if(name!=='view'||!roam.active)return;const p=pastime?.kind==='quilles'&&!sheet;if(p){camera.fov=Q9.vue;camera.updateProjectionMatrix()}else if(Q9.sortie){Q9.sortie=mix(Q9.sortie,49,.14);if(abs(Q9.sortie-49)<.2)Q9.sortie=0;else{camera.fov=Q9.sortie;camera.updateProjectionMatrix()}}})
 // ---- Les habitués -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
 for(const k of ADV)caracteres[k.id]={tenue:k.id==='pivoine12'?'hanches':k.id==='ferreol12'?'croises':'ballants',salut:'main',faire:[['quille12',40]]};caracteres.ondine12={...caracteres.ondine};if(mises.ondine)mises.ondine12=mises.ondine;if(parures.ondine)parures.ondine12=parures.ondine
 Object.assign(mises,{
  toussaint12:{taille:[.92,.92],port:{sourcil:.35},spec:{style:'epis',hair:0xc9772e,skin:skins[1],top:0x2f7a5a,coupe:'rayeH',c2:0xf6ead0,c3:0x7a3a20,basque:'rayeH',b2:0xf6ead0,b3:0x2f7a5a,manche:'uni',m3:0xf6ead0,low:0x6a4a30,trim:0xf6ead0,belt:0x4a2a1c,boots:true,rousseur:19,oeil:1.08,iris:0x4a7a9a,bouche:{w:.060,dy:.022}}},
  pivoine12:{taille:[1.0,1.0],port:{urx:.02,sourcil:.2},spec:{style:'bandeaux',hair:0x2c1a16,skin:skins[3],top:0xd0508a,coupe:'fleurs',c2:0xfff0f4,c3:0xf6c244,robe:0x7a2f5a,basque:'plis',b3:0xfff0f4,sleeves:0xfff0f4,manche:'galon',m2:0xd0508a,m3:0xf6c244,bouffe:.02,lien:0xd0508a,trim:0xf6c244,apron:0xf6e6ee,a2:0xd0508a,bavette:false,col:'rabat',colC:0xffffff,belt:0x4a1c3a,fard:.6,iris:0x5a3a2a,bouche:{w:.052,dy:.016}}},
  ferreol12:{taille:[1.10,1.02],port:{urx:.05},spec:{style:'couronne',hair:0xe6e2da,beard:'fleuve',beardColor:0xf0ece4,skin:skins[2],top:0x23457c,coupe:'boutons',c2:0xf0b445,c3:0xf0b445,basque:'devant',b2:0x1c3560,b3:0xf0b445,manche:'revers',m2:0xf0b445,m3:0x1c3560,low:0xe9dfc8,bouffant:.2,trim:0xf0b445,col:'montant',belly:.05,belt:0x3a2218,boots:true,vieux:true,hat:'bonnet',hatColor:0xa8322a,iris:0x3a7a9a}}})
 const GENS=[{id:'toussaint12',name:'Toussaint',job:'Apprenti tonnelier',at12:[-1.75,-3.1],turn:PI+.9,lines:['Je m’entraîne avec des bouteilles vides. Ma mère dit que je les vide exprès.','Pour rire, je suis le meilleur. Pour de bon, on verra.']},{id:'pivoine12',name:'Pivoine',job:'Tient le jardin des simples',at12:[-1.55,-5.2],turn:PI+.6,lines:['Une quille, c’est une fleur qui n’a pas encore compris.','Je joue le jeudi. Aujourd’hui, c’est jeudi. C’est toujours jeudi.']},{id:'ferreol12',name:'Ferréol',job:'Vieux timonier',at12:[2.95,-.9],turn:PI*.5+.15,lines:['J’ai joué aux quilles sur un pont, en pleine tempête. J’ai perdu la boule.','L’effet, c’est dans le poignet. Et dans le mensonge.']}]
 Q9.peuple=()=>{for(const g of GENS){const n=naitre({...g,at:[X0+g.at12[0],Z0+g.at12[1]],do:'quille12',spec:{}});n.turn12=g.turn;if(typeof dits==='object')dits[g.id]={l:g.lines}}naitre({id:'ondine12',name:'Ondine',job:'tavernière',at:[X0-3.62,Z0+2.6],turn:-PI/2,do:'attend',spec:{skin:skins[3]},lines:['Je vous sers à travers le mur. C’est plus sûr, avec les boules.','Le roi, au milieu, c’est mon grand-père qui l’a tourné.']})
  const M=new Mason(true),g=dice(91);Q9.assis.forEach(([x,z,h],i)=>F.badaud(M,X0+x,-.02,Z0+z,h,{light:i%2===0,sit:true,skin:pick(skins,(i*5+1)%6),hair:pick(hairs,(i*3+2)%7),top:[0xb5552f,0x3f6fa8,0x7a4a9a,0xc9a03a,0x2f8f6a,0xa03c33][i%6],low:[0x4a3a33,0x33405a,0x5a2a24][i%3],style:['court','carre','queue','boucle','long','tresses'][i%6],hat:[null,'beret',null,'paille',null,'bonnet'][i%6],hatColor:0x2f6b46,beard:i===3?'pleine':undefined,laugh:i%3!==1}));const m=M.build(town,{material:cityMaterial({uGait:Q9.gradin,uLook:{value:new T.Vector4(0,0,0,0)}}),receive:false,cast:false});m.userData.q=QP}
 quarter=QP;works.push(()=>{Q9.monter();Q9.peuple();Q9.etagere()})
 // Devant la taverne, trois quilles géantes et une boule disent où l'on joue.
 quarter='est';chantier(M=>{for(const [x,z,s,k] of [[14.22,75.10,1.15,0],[14.62,75.30,1.35,1],[14.30,75.57,1.0,0]])craft.pose(M,k?'quille du roi':'quille',x,0,z,.4,()=>quille(M,!!k),{s});craft.pose(M,'boule de quilles',13.92,.17,75.40,.7,()=>boule(M))})
 post(14.40,75.32,.38);post(13.92,75.40,.17) // entre la meule et les tonneaux : on ne marche pas dessus
}
//@@ champfoire.js
'use strict'
// Le champ de foire : le grand panneau de la place, qui mène aux trois jeux, et ce que l'on y gagne, porté en ville.
// Rien de tout cela ne paraît en duel : la couronne et le ruban restent au vestiaire dès que l'on entre dans l'arène. L'arc et le carquois, eux, se rendent en quittant le pas de tir (tiralarc.js).
const champ12={lieu:[8.6,75.35,.89],taille:.76} // entre la fontaine et la taverne, tourné vers la place : on ne le croise sur aucun chemin tout droit
{
 const P9=champ12,F=foire12,E=F.etat,[X,Z,H]=P9.lieu,S9=P9.taille,OR=0xf0b445,CREME=0xf8efdb,ROUGE=0xc8342a,BOIS=0x6b4529
 // ---- Le panneau : trois écus peints sous un petit toit, la foire en trois images --------------------------------------------------------------------------
 const medaillon=(M,x,y,r,c,fn)=>M.at(x,y,-.075,0,()=>{M.lathe(0,0,0,[[r,0],[0,.004]],c,9,30,{rx:-PI/2});M.lathe(0,0,-.004,[[r*.98,0],[r*1.08,.012],[r*1.08,.030],[r*.99,.034]],OR,0,30,{rx:-PI/2});M.at(0,0,-.012,0,()=>fn(M),{s:r/.40})})
 const cible=M=>{for(const [q,c,i] of [[.30,CREME,0],[.235,ROUGE,1],[.17,CREME,2],[.105,OR,3]])M.lathe(0,0,-.004*i,[[q,0],[0,.003]],c,9,26,{rx:-PI/2});M.at(.02,.01,-.05,0,()=>{M.box(.16,.105,0,.40,.024,.02,0x6a3318,0,{rz:.58});for(const s of [-1,1])M.sheet([[.29+s*.018,.190-s*.027,-.004],[.375+s*.030,.245-s*.045,-.004],[.405+s*.030,.265-s*.045,-.004],[.345+s*.018,.227-s*.027,-.004]],0x2f6fd6,0)})}
 // Une tête de cheval d'enlumineur : un contour d'un seul trait, une joue claire, une liste blanche, la crinière en mèches et la bride rouge.
 const cheval=M=>{
  const L=[[-.30,-.30],[-.285,-.10],[-.205,.075],[-.105,.195],[-.050,.240],[-.018,.345],[.030,.250],[.090,.200],[.170,.100],[.242,-.004],[.286,-.066],[.284,-.124],[.238,-.156],[.194,-.136],[.122,-.088],[.048,-.078],[.052,-.170],[.090,-.300]],n=L.length,rond=(K,z,c,m,k=3)=>{const P=[],n=K.length;for(let i=0;i<n;i++){const [a,b,d,e]=[K[(i+n-1)%n],K[i],K[(i+1)%n],K[(i+2)%n]];for(let q=0;q<k;q++){const u=q/k;P.push([0,1].map(w=>.5*(2*b[w]+(d[w]-a[w])*u+(2*a[w]-5*b[w]+4*d[w]-e[w])*u*u+(3*b[w]-a[w]-3*d[w]+e[w])*u*u*u)))}}for(let i=0;i<P.length;i++){const a=P[i],b=P[(i+1)%P.length];M.sheet([[m[0],m[1],z],[a[0],a[1],z],[b[0],b[1],z]],c,0)}},ovale=(x,y,a,b,r,z,c)=>rond(Array.from({length:9},(_,i)=>{const h=i/9*tau,p=a*cos(h),q=b*sin(h);return [x+p*cos(r)-q*sin(r),y+p*sin(r)+q*cos(r)]}),z,c,[x,y],2)
  rond(L.map(([x,y])=>[x*1.045-.002,y*1.045]),-.003,0x2a160d,[-.01,.02]);rond(L,-.006,0x8f5330,[-.01,.02]);ovale(.045,.045,.105,.075,-.75,-.0085,0xab6c40);ovale(-.125,-.075,.080,.150,-.45,-.0085,0x9c5d36);ovale(.236,-.082,.062,.052,-.75,-.0085,0x6a3c24);rond([[.060,.205],[.092,.190],[.160,.098],[.214,.022],[.196,.018],[.130,.092],[.072,.170]],-.0095,0xf6ead0,[.13,.105],2);ovale(.262,-.080,.012,.009,.6,-.0115,0x24120b)
  M.strand([[.284,-.118,-.0115],[.236,-.112,-.0125],[.205,-.122,-.0115]],()=>.0050,0x2a160d,0,4,{flat:.4});rond([[-.040,.246],[-.018,.322],[.012,.252]],-.0095,0x5a3320,[-.015,.27],2);ovale(.098,.112,.029,.024,-.5,-.0105,0x1a0f0a);ovale(.105,.120,.008,.008,0,-.0125,0xfff8e8)
  for(let i=0;i<9;i++){const u=i/8,x=mix(-.030,-.292,u),y=mix(.262,-.170,u)+.095*sin(u*PI),l=.105+.035*sin(i*2.1);M.strand([[x+.022,y-.006,-.013],[x-.035,y+.018,-.018],[x-.080,y-.035,-.019],[x-.075-.03*(i%2),y-.040-l,-.016]],q=>.030*(1-q)**.7+.003,i%2?0x3a1f14:0x5c3420,0,6,{flat:.35})}M.strand([[-.005,.268,-.013],[.040,.245,-.018],[.062,.190,-.017],[.050,.140,-.014]],q=>.020*(1-q)**.7+.002,0x3a1f14,0,6,{flat:.35})
  for(const P of [[[.222,.016,-.012],[.196,-.052,-.0145],[.172,-.116,-.012]],[[.205,-.030,-.0145],[.130,.030,-.0145],[.040,.095,-.0145],[-.055,.192,-.012]],[[.040,.095,-.0145],[.030,.010,-.0145],[.048,-.070,-.012]],[[.040,.095,-.0145],[.066,.150,-.0145],[.098,.186,-.012]]])M.strand(P,()=>.0095,ROUGE,0,5,{flat:.5});for(const [x,y] of [[.198,-.040],[.040,.095]])M.lathe(x,y,-.020,[[.019,0],[.012,.006],[0,.008]],OR,0,12,{rx:-PI/2})}
 const quilles=M=>{for(const [x,s] of [[-.17,.92],[.0,1.12],[.17,.92]])M.at(x,-.26,-.03,0,()=>{M.lathe(0,0,0,[[.040,0],[.062,.07],[.066,.13],[.048,.22],[.034,.28],[.047,.345],[.040,.395],[0,.42]],CREME,0,14,{sz:.3});for(const y of [.245,.275])M.lathe(0,y,0,[[.038,-.008],[.044,0],[.038,.008]],ROUGE,0,14,{sz:.32})},{s});M.lathe(.12,-.20,-.06,[[.095,0],[.07,.03],[0,.045]],0x7a4522,0,18,{rx:-PI/2})}
 P9.batir=M=>M.at(X,0,Z,H,()=>{
  for(const s of [-1,1]){M.box(s*1.72,.16,0,.42,.34,.42,limestone,2);M.box(s*1.72,1.75,0,.19,3.3,.19,BOIS,3,{fade:.72});M.lathe(s*1.72,3.50,0,[[.05,-.10],[.13,-.02],[.13,.03],[.06,.10],[0,.26]],OR,0,12);M.box(s*1.38,2.98,.0,.11,.86,.11,BOIS,3,{rz:s*.80})}
  // Le corps du panneau, ses moulures, un ciel peint et une prairie.
  M.box(0,1.86,0,3.25,1.78,.10,0x7d5230,11);
  // Peint des deux côtés : la course passe derrière lui.
  for(const dos of [0,PI])M.at(0,0,0,dos,()=>{M.box(0,2.02,-.055,3.02,1.34,.02,0x86bfe0,9,{skip:'b'});M.sheet([[1.51,1.36,-.068],[-1.51,1.36,-.068],[-1.51,1.66,-.068],[-.7,1.76,-.068],[.1,1.67,-.068],[.9,1.77,-.068],[1.51,1.68,-.068]],0x7fae4a,9,{single:true})
   for(const y of [1.32,2.72])M.box(0,y,-.06,3.2,.09,.07,OR,3);for(const s of [-1,1])M.box(s*1.56,2.02,-.06,.09,1.46,.07,OR,3)
   medaillon(M,1.0,2.03,.43,0x2f7d52,cible);medaillon(M,0,2.07,.47,0x2b5cad,cheval);medaillon(M,-1.0,2.03,.43,0x9a3a2a,quilles)})
  for(const s of [-1,1])M.at(0,3.02,0,s>0?0:PI,()=>craft.pan9(M,3.9,.62,.42,0xa8452d));M.box(0,3.45,0,3.94,.10,.13,0x8a3a26,4);M.box(0,2.98,0,3.7,.13,.17,BOIS,3)
  // Des fanions d'un mât à l'autre, une botte, un baril de prix.
  for(let i=0;i<11;i++){const u=(i-5)/5.4,y=2.94-.0*(1-u*u);M.sheet([[u*1.62-.11,y,-.10,0],[u*1.62+.11,y,-.10,0],[u*1.62,y-.23,-.11,.03]],[ROUGE,CREME,0x2f7d52,OR][i%4],9)}
  F.botte(M,1.08,0,-.62,.18,1.0,{sol:true});M.at(1.05,.534,-.62,.4,()=>{M.lathe(0,0,0,[[.10,0],[.105,.012],[.05,.03],[.024,.055],[.028,.10],[.06,.14],[.105,.20],[.118,.27],[.11,.27],[.05,.16],[0,.15]],OR,0,18);for(const s of [-1,1])M.strand([[s*.11,.25,0],[s*.165,.245,0],[s*.17,.195,0],[s*.095,.175,0]],()=>.010,OR,0,5)});craft.barrel(M,-1.15,-.60,.86,0);M.at(-1.15,.74,-.60,0,()=>{for(let i=0;i<7;i++)M.ball(.15*sin(i*.9),.02+.03*(i%2),.15*cos(i*.9),.075,.07,.075,i%3?0xd23a2c:0xe8b23a,0,8)})
 },{s:S9})
 quarter='coeur';chantier(M=>P9.batir(M));works.push(()=>{for(const s of [-1,1]){const c=cos(H),q=sin(H);post(X+s*1.72*S9*c,Z-s*1.72*S9*q,.24,true)}meuble(X-.6*S9*sin(H),Z-.6*S9*cos(H),3.2*S9,.62*S9,H);meuble(X,Z,3.3*S9,.24,H,true)}) // la planche peinte arrête aussi l'œil : la caméra ne passe pas derrière elle
 // Le nom de la foire, écrit au pinceau.
 works.push(()=>{
  if(!layered||R.software||!F.dom)return;const c=document.createElement('canvas');c.width=768;c.height=150;const g=c.getContext?.('2d');if(!g)return;g.fillStyle='#7d5230';g.fillRect(0,0,768,150);g.fillStyle='#5f3c20';for(let i=0;i<9;i++)g.fillRect(0,i*17+Math.random()*5,768,1.5);g.font='400 118px Rocker,Georgia,serif';g.textAlign='center';g.textBaseline='middle';g.lineWidth=9;g.strokeStyle='#2a160b';g.strokeText('La Foire',384,78);const d=g.createLinearGradient(0,20,0,130);d.addColorStop(0,'#fff0b8');d.addColorStop(1,'#f0ae35');g.fillStyle=d;g.fillText('La Foire',384,78)
  const m=new T.CanvasTexture(c);m.colorSpace=T.SRGBColorSpace;m.anisotropy=4;const o=new T.Mesh(new T.PlaneGeometry(1.62*S9,.316*S9),new T.MeshLambertMaterial({map:m}));o.position.set(X-.075*S9*sin(H),1.115*S9,Z-.075*S9*cos(H));o.rotation.y=H+PI;o.receiveShadow=true;town.add(o);const v=o.clone();v.position.set(X+.075*S9*sin(H),1.115*S9,Z+.075*S9*cos(H));v.rotation.y=H;town.add(v)
 })
 // ---- La fiche de la foire : un jeu par ligne, où en est chacun, et « M'y conduire » ---------------------------------------------------------------------------------
 const jeux=[['arc','tiralarc','Le concours d’arc','Aux Lices : quatre distances, ce qui bouge, puis la finale.'],['course','course12','La cavalcade','À la porte : contre trois cavaliers, la montre ou les haies.'],['quilles','quilles12','Les quilles du Rival','À la taverne : cinq tours, neuf quilles, un roi.']]
 if(typeof panes==='object'){wares.foire12={label:'La foire',items:{}};panes.foire12=(body,cta)=>{cta.hidden=true;$('#sheetNote').textContent='Chaque première place du jour rapporte sa prime. Rien ne presse : la foire ne ferme pas.'
  const L=jeux.map(([k,d,nom,dit])=>{const J=F.jeux[k],n=E.niv[k]||0,m=F.meilleur(k,n),o=doors.find(q=>q.id===d),eu=Object.values(F.lots).filter(q=>q.jeu===k||k==='course'&&q.jeu==='haies'),mien=Object.entries(F.lots).filter(([l,q])=>eu.includes(q)&&E.lots.includes(l)).length,b=button('',()=>o&&guideTo({name:o.name,x:o.x,z:o.z}),'task');b.append(make('strong','',nom),make('span','',dit),make('small','',(m===null?'Pas encore essayé':'Ton record : '+J.ecrit(m))+' · '+mien+' prix sur '+eu.length+' · M’y conduire'));return b})
  // Ce que l'on porte : on l'ôte ou on le remet d'un doigt.
  const portes12=Object.entries(F.lots).filter(([k,q])=>q.ou&&E.lots.includes(k)),V9=F.el('div','gains12');for(const [k,q] of portes12){const c=document.createElement('canvas'),on=E.porte[q.ou]===k,b=button('',()=>{E.porte[q.ou]=on?null:k;F.garder();F.habille();foley(520,320,.10,.1);renderSheet()},'gain12 eu'+(on?' mis':''));b.setAttribute('aria-pressed',String(on));b.append(c,F.el('strong','',q.nom),F.el('small','',on?'Porté en ville':'Au vestiaire'));V9.append(b);if(q.forme)F.portrait(c,q.forme,{large:96,haut:96,...q.vue})}
  body.replaceChildren(...L,...(portes12.length?[F.el('h3','','Ce que tu portes en ville'),V9]:[]));body.classList.add('fiche12f')}}
 {const ax=-sin(H),az=-cos(H);doors.push({id:'foire12',name:'La Foire',x:X+ax*1.55,z:Z+az*1.55,facing:H+PI,open:()=>openSheet({id:'foire12',name:'La Foire',who:'Cornebut',tabs:['foire12'],say:'L’arc aux Lices, les chevaux à la porte, les quilles à la taverne. Choisis ton plaisir.',facing:H})})} // la fiche nous montre de face, le panneau derrière
 // ---- Ce qui se porte ---------------------------------------------------------------------------------------------------------------------------------------------------------
 // Le relief d'une pièce d'armure : à chaque angle et à chaque hauteur, jusqu'où elle va. Cornes et pointes ne comptent pas. Ce que l'on pose dessus la touche, sans la traverser.
 const relief9=(g,{y0,y1,ny=8,na=40,os=null,defaut=.49}={})=>{const P=g?.attributes?.position,I=g?.index,B=g?.attributes?.skinIndex,T9=new Float32Array((ny+1)*na);if(!P||!I)return ()=>defaut
  const met=(x,y,z)=>{const r=hypot(x,z),j=Math.round((y-y0)/(y1-y0)*ny);if(r>.80||j<0||j>ny)return;const k=((Math.round(atan2(x,-z)/tau*na)%na)+na)%na;T9[j*na+k]=max(T9[j*na+k],r)}
  for(let i=0;i<I.count;i+=3){const [a9,b,c]=[I.getX(i),I.getX(i+1),I.getX(i+2)];if(os&&!os.includes(Math.round(B?.getX(a9)??0)))continue;const ya=P.getY(a9),yb=P.getY(b),yc=P.getY(c);if(max(ya,yb,yc)<y0-.05||min(ya,yb,yc)>y1+.05)continue;for(let u=0;u<=4;u++)for(let v=0;v<=4-u;v++){const p=u/4,q=v/4,w=1-p-q;met(P.getX(a9)*p+P.getX(b)*q+P.getX(c)*w,ya*p+yb*q+yc*w,P.getZ(a9)*p+P.getZ(b)*q+P.getZ(c)*w)}}
  let bon=null;for(let j=0;j<=ny;j++){const L=T9.subarray(j*na,j*na+na),S=[...L].filter(v=>v>0).sort((p,q)=>p-q),m=S.length>na*.4?S[S.length>>1]:0;if(!m){if(bon)L.set(bon);continue}for(let k=0;k<na;k++)if(!(L[k]>m*.80&&L[k]<m*1.22))L[k]=m;const C=[...L];for(let k=0;k<na;k++)L[k]=max(C[k],(C[(k+1)%na]+C[k]+C[(k+na-1)%na])/3);if(!bon)for(let i=0;i<j;i++)T9.set(L,i*na);bon=[...L]}if(!bon)return ()=>defaut
  return (a9,y)=>{const u=((a9/tau+2)%1)*na,k=floor(u),v=clamp((y-y0)/(y1-y0))*ny,j=min(ny-1,floor(v)),at=(j,k)=>T9[j*na+k%na];return mix(mix(at(j,k),at(j,k+1),u-k),mix(at(j+1,k),at(j+1,k+1),u-k),v-j)}}
 // Une surface mince, vue des deux côtés : P(u,v) rend un point, K(u,v) sa nuance. dehors : vers où elle regarde.
 const nappe9=(M,P,U,V9,c,K=()=>1,dehors=null)=>{const e=.004,nu=U.length,nv=V9.length,pts=[],nor=[];for(const u of U)for(const v of V9){const p=P(u,v),a9=P(min(1,u+e),v),b=P(max(0,u-e),v),q=P(u,v+e),r=P(u,v-e),x=[a9[0]-b[0],a9[1]-b[1],a9[2]-b[2]],y=[q[0]-r[0],q[1]-r[1],q[2]-r[2]];let n=[x[1]*y[2]-x[2]*y[1],x[2]*y[0]-x[0]*y[2],x[0]*y[1]-x[1]*y[0]];const l=hypot(...n)||1,o=dehors?dehors(p):[p[0],0,p[2]],s=n[0]*o[0]+n[1]*o[1]+n[2]*o[2]<0?-1:1;nor.push(n.map(w=>w*s/l));pts.push([p,s])}
  M.color(c);for(const f of [1,-1]){const n0=M.n;pts.forEach(([p],i)=>{const n=nor[i];M.vert(p[0]+(f<0?-n[0]*.0022:0),p[1]+(f<0?-n[1]*.0022:0),p[2]+(f<0?-n[2]*.0022:0),n[0]*f,n[1]*f,n[2]*f,0,0,0,0,0,K(U[floor(i/nv)],V9[i%nv])*(f<0?.72:1))});const s=pts[floor(nu/2)*nv+floor(nv/2)][1]*f;for(let i=0;i<nu-1;i++)for(let j=0;j<nv-1;j++){const a9=n0+i*nv+j,b=a9+nv;s>0?(M.tri(a9,b,a9+1),M.tri(a9+1,b,b+1)):(M.tri(a9,a9+1,b),M.tri(a9+1,b+1,b))}}}
 // La couronne : deux rameaux partent de la nuque et se rejoignent presque au-dessus du front. Chaque feuille est une lame étroite, creusée le long de sa nervure, couchée sur le métal, la pointe à peine relevée. Un ruban la noue derrière.
 const laurier=(M,R9=()=>.485)=>{
  const VERT=[0x5fa646,0x4f8f3a,0x74b552,0x458237],pt=(a9,y,o)=>{const r=R9(a9,y)+o;return [r*sin(a9),y,-r*cos(a9)]}
  const feuille=(a0,y0,s,th,L,w,c,leve)=>{const r0=R9(a0,y0),ct=cos(th),st=sin(th),large=u=>w*sin(PI*clamp(u*.95+.05))**.80*(1-.34*u*u),P=(u,v)=>{const l=L*(u+.02*v*v),q=large(u)*v;return pt(a0+s*(l*ct-q*st)/r0,y0+l*st+q*ct,.007+.016*sin(PI*u*.92)+leve*u*u*u+.011*abs(v)**1.5)};nappe9(M,P,[0,.14,.34,.58,.82,1],[-1,-.5,0,.5,1],c,(u,v)=>abs(v)<.2?1.26:(1.04-.20*abs(v))*(floor(u*9+abs(v)*3)%2?.94:1.05));M.strand([.02,.3,.6,.92].map(u=>{const p=P(u,0),k=1+.0030/hypot(p[0],p[2]);return [p[0]*k,p[1],p[2]*k]}),u=>.0030*(1-.6*u),0xb4dc7c,0,3)}
  for(const s of [-1,1]){const A9=u=>s*mix(2.86,.27,u),Y9=u=>.045*sin(u*PI)+.050*u,n=13
   M.strand(Array.from({length:22},(_,i)=>{const u=i/21;return pt(A9(u),Y9(u),.009)}),u=>.0085*(1-.5*u),0x6b6a2e,3,5)
   for(let i=0;i<n;i++){const u=i/(n-1),g=dice(i*7+(s>0?3:11));for(const f of [-1,1])feuille(A9(u)+s*f*.030,Y9(u)+f*.006,-s,f*mix(.66,.52,u)+g(-.06,.06),mix(.152,.122,u)*g(.94,1.07),.031,VERT[(i*2+(f>0?1:0)+(s>0?1:0))%4],.010+.008*g());if(i%3===1)for(const [d,y,o] of [[.012,.014,.026],[-.030,-.010,.028]]){const b=pt(A9(u)-s*d,Y9(u)+y,o);M.ball(...b,.0165,.0165,.0165,OR,0,10,8)}}
   feuille(A9(1),Y9(1),-s,.10,.118,.028,VERT[2],.010)}
  // Le nœud : deux boucles, deux pans qui pendent, un ourlet d'or.
  const RUBAN=0xc8342a,ourle=(P,U)=>{for(const [v0,v1,c] of [[-1,-.74,OR],[-.74,.74,RUBAN],[.74,1,OR]])nappe9(M,(u,v)=>P(u,mix(v0,v1,clamp((v+1)/2,-.01,1.01))),U,[-1,0,1],c)},U9=[0,.12,.28,.45,.62,.80,.92,1]
  for(const s of [-1,1]){ourle((u,v)=>{const q=sin(PI*u);return pt(PI+s*(.02+.30*q*(1-.25*u)),.004+.050*sin(tau*u)*.9+v*.026*(.45+.55*q),.018+.040*q+(u>.5?.016:0))},U9);ourle((u,v)=>pt(PI+s*(.03+.17*u+.02*sin(u*6))+v*.050*(.55+.45*u)/R9(PI,0),-.010-.27*u-(u>.9?.030*(1-abs(v)):0),.016+.014*sin(u*5+s)+.012*u),U9)}
  {const p=pt(PI,.002,.034);M.ball(...p,.036,.031,.022,RUBAN,9,12,8);M.ball(p[0],p[1],p[2]+.004,.014,.031,.022,OR,0,10,8)}}
 P9.laurier=laurier;if(F.lots.laurier)Object.assign(F.lots.laurier,{forme:laurier,vue:{rx:-.5,ry:.2}})
 let mis={},casque=null;const oter=k=>{const g=mis[k];if(!g)return;g.removeFromParent();g.traverse(o=>o.geometry?.dispose());delete mis[k]}
 const poser=(k,parent,fn,x,y,z,r,s=1)=>{const g=group(parent,x,y,z),M=new Mason();g.rotation.set(...r);g.scale.setScalar(s);fn(M);const m=M.build(g,{receive:false,material:archerie12.matiere()});m.frustumCulled=false;g.userData.foire12=k;g.visible=roam.active;mis[k]=g;return g}
 F.habille=()=>{
  if(typeof a!=='object'||!a?.body)return;for(const k of Object.keys(mis))oter(k);const p=E.porte
  casque=a.worn?.heaume?.m?.geometry;if(p.tete==='laurier'&&a.head){const R9=relief9(casque,{y0:-.12,y1:.36});poser('tete',a.head,M=>laurier(M,(b,y)=>R9(b,y+.185)),0,.185,0,[0,0,0])}
  F.selle()
 }
 F.selle=()=>{oter('selle');const k=E.porte.selle,r=a.ride,L=k&&F.lots[k];if(!L?.forme||!r)return;const os=r.horse?.b?.tronc||r.g;poser('selle',os,M=>{for(const s of [-1,1])M.at(s*.345,0,0,s*PI/2,()=>L.forme(M),{s:.62})},0,r.horse?.10:1.12,-.36,[0,0,0])}
 {const m0=mountUp;mountUp=function(p,k,q){const r=m0(p,k,q);if(r&&p===a)later(()=>F.selle(),0);return r};const d0=dismount;dismount=function(p,q){if(p===a)oter('selle');return d0(p,q)}}
 listeners.push(name=>{if(name==='town'||name==='round')for(const k in mis)mis[k].visible=roam.active;if(name==='draw'&&roam.active){if(mis.tete&&casque!==a.worn?.heaume?.m?.geometry)F.habille();for(const k in mis)mis[k].visible=true}})
 if(typeof depart==='object'&&depart.quand)depart.quand(()=>F.habille());else F.habille()
}
//@@ forains.js
'use strict'
// Ce que racontent les gens de la foire : le starter, les archers, les joueurs de quilles. L'écriture est expliquée dans causeries.js.
// Deux conditions de plus : joue:arc (course, quilles), dès que l'on a essayé ce jeu ; prix:arc, quand on y a déjà fini premier. Chacun glisse un vrai conseil sur son jeu.
{const v0=vrai7;vrai7=function(k,n,m){const i=k.indexOf(':'),q=i>0?k.slice(0,i):'';if(q==='joue'||q==='prix'){const j=k.slice(i+1),E=foire12.etat;return q==='joue'?Object.keys(E.rec).some(r=>r.startsWith(j)):Object.keys(E.faits).some(r=>r.startsWith(j+'-premier'))}return v0(k,n,m)}}
Object.assign(conges7,{
 tancrede12:['Le fanion m’attend. Il déteste attendre.','Va. Et tiens tes talons bas.','Prochain départ quand tu veux. J’ai le bras souple.'],
 josselin12:['J’ai déjà fini de parler. Tu n’as rien vu.','Allez, je file. Je suis arrivé.','On se revoit hier.'],
 eglantine12:['Chut. Une branche a bougé.','Le vent tourne. À plus tard.','Marche doucement en partant.'],
 griotte12:['File, mon petit cœur. Et mange quelque chose.','Je retourne à mes pommes.','Couvre-toi, le vent est sournois.'],
 cornebut12:['Bon. J’ai des flèches à compter.','Écarte-toi de la cible en partant. Par principe.','Au travail ! Enfin, au leur.'],
 toussaint12:['Il faut que je range les bouteilles. Je les range debout, puis couchées.','Je m’entraîne. Ne regarde pas.','Bon, à toi la piste !'],
 pivoine12:['Mes boutures m’attendent. Elles sont ponctuelles.','À jeudi. Donc à demain.','Sens bon, joue droit.'],
 ferreol12:['Je lève l’ancre. Jusqu’au banc.','Bon vent. Même ici.','Assez parlé, la boule refroidit.'],
 ondine12:['On m’appelle de l’autre côté du mur.','Je retourne à mon guichet.','Bois frais, vise bas.']})
Object.assign(cadeaux7,{
 tancrede12:['Un fil rouge du premier fanion','Il s’est effiloché le jour où j’ai cessé d’avoir peur. Garde-le dans ta poche, côté cheval.'],
 josselin12:['Une plume tordue','Celle de ma flèche la plus lente. Elle a touché, celle-là. Ne le répète pas.'],
 eglantine12:['Un gland du plus vieux chêne','Plante-le où tu voudras rester. C’est tout ce que je sais des maisons.'],
 griotte12:['Un ruban d’épluchure, d’un seul tenant','Une pomme entière, sans casser. Dix mille essais, une seule réussite. Elle est pour toi, mon petit cœur.'],
 cornebut12:['La pointe d’une flèche fendue','La quatrième fois, ce n’était pas Griotte. C’était moi, la nuit, sans témoin. Maintenant, il y en a un.'],
 toussaint12:['Un bouchon de liège bien rond','C’est la première chose ronde que j’ai faite. Elle roule droit. Presque.'],
 pivoine12:['Un sachet de graines sans nom','Je ne sais pas ce que c’est. Personne ne le sait. C’est le plus beau cadeau du monde.'],
 ferreol12:['Un nœud de marin','Il ne sert à rien, il ne se défait pas. C’est ce que j’appelle un ami.'],
 ondine12:['Un jeton de bois marqué d’une couronne','Une tournée offerte. N’importe quand. Même quand je serai de mauvaise humeur.']})
textes7.tancrede12=`
* [neuf] Halte ! … Voilà. C’est tout ce que je sais dire aux gens que je ne connais pas.
* [cheval] Belle bête. Elle te regarde comme si tu étais une bonne idée.
* [prix:course] Voilà mon premier museau sur la ligne ! Enfin, celui de ton cheval.
* [joue:course !prix:course] Tu tiens la distance. Il te manque une encolure. C’est court, une encolure.
* [gagne] Tu sors de l’arène ? Ici aussi, on gagne assis.
* [perdu] Tu boites ? À cheval, personne ne le voit.
* [soir] Le soir, les chevaux courent mieux. Ils sentent l’avoine.
* Le fanion est propre, la piste est ratissée. Il ne manque que toi.
* Regarde ma main, pas mon visage. Mon visage part toujours trop tôt.
* [n2] {nom} ! J’ai gardé la corde du dedans. Personne ne le saura.
~ aubin Le héraut veut souffler le départ à ma place. Avec une trompette. Pauvres bêtes.
~ garde1 Hermine a chronométré mon bras. Trois dixièmes. Elle me l’a dit comme un compliment.
= Le fanion
? Ça s’apprend, lever un fanion ?
Lever, non. Tout le monde lève. C’est le baisser qui demande dix ans.
> Dix ans, vraiment ? #curieux + | Huit pour le poignet. Deux pour ne pas sourire avant.
> Un bâton et un chiffon, quoi. #dur | Et toi, tu es une boîte de conserve avec des plumes. On a tous notre dignité.
! Il a mis dix ans à apprendre à baisser son fanion.
? Tu t’es déjà trompé ?
Une fois. J’ai éternué. Le fanion est tombé, ils sont tous partis, et j’ai dit : « Bon départ. »
> Et personne n’a rien vu ? + | Rosemonde a gagné. Elle a trouvé le départ excellent.
> Tu aurais dû le dire. #direct | À qui ? Aux chevaux ? Eux, ils savaient.
? [n2] Et si ton bras fatigue, un jour ?
Alors je le donnerai à quelqu’un qui sait attendre. C’est rare. Ils veulent tous courir.
> Je pourrais essayer. #patient + | … Tends le bras. Non. Moins fier. Voilà. On en reparle au printemps.
> Tu tiendras encore vingt ans. + | Dix-neuf. J’ai compté.
= Les trois cavaliers
? Lequel des trois est à craindre ?
Tous, mais pas au même endroit. Gaspard part trop fort. Rosemonde tourne au cordeau. Ysolde ne fait rien, et puis elle est devant.
> Alors je reste derrière Gaspard ? #ruse + | Tu as compris. Il coupe le vent, il se fatigue, et tu passes à l’épingle.
> Je partirai plus fort que lui. #direct | Ça se tente. Une fois. Le cheval, lui, s’en souviendra au deuxième tour.
! Gaspard part trop fort, Rosemonde tourne au plus près, Ysolde attend la fin.
? Et pour les virages ?
Retiens avant, relâche au milieu, pousse en sortant. Ce n’est pas la vitesse d’entrée qui paie. C’est celle de sortie.
> Et l’épingle du quai ? + | Encore avant. Si tu crois que c’est trop tôt, c’est l’heure.
> Je préfère foncer. #direct | La mer aussi aime ceux qui foncent. Elle en garde un par an.
= Il ne monte jamais
? On ne te voit jamais à cheval.
Moi ? Non. Quelqu’un doit rester au bord. C’est… une question d’organisation.
> Tu as peur des chevaux ? #curieux | Pas si fort ! … J’ai du respect. Un énorme respect. Ils ont des genoux partout.
> C’est vrai, il faut un bord. + | Merci. Personne ne remercie jamais le bord.
! Il donne le départ des courses, et il a peur des chevaux.
? [n1] Tu as déjà essayé, pourtant ?
@curieux Puisque tu sais… Une fois. Le cheval s’est tourné, il m’a regardé, et il a soupiré.
Une fois. J’ai tenu jusqu’à l’abreuvoir. C’est là qu’on l’avait attaché.
> On ira au pas, tous les deux. + | … Tu tiendrais la bride ? Tu ne la lâcherais pas ? Bon. Un matin où il n’y a personne.
> Reste au bord, tu y es bien. | Je crois aussi. On voit mieux les visages, d’ici.
`
textes7.josselin12=`
* [neuf] Bonjour, enchanté, au revoir. … Ah, tu voulais parler ? Lentement ? D’accord.
* [prix:arc] Premier au concours ! Moi, j’étais premier à avoir fini. Chacun sa gloire.
* [joue:arc !prix:arc] J’ai vu tes flèches. J’ai eu le temps de les voir. C’est ton problème.
* [gagne] Tu as gagné ton duel ? En combien ? Trop long.
* [perdu] Perdu ? Oublie. Moi, c’est déjà fait.
* [soir] La nuit, je tire à l’oreille. La cible ne dit rien, mais elle le dit mal.
* J’ai tiré trois flèches pendant que tu disais bonjour. Je ne sais pas où.
* On me dit de ralentir. Le temps qu’on me le dise, c’est trop tard.
* [n2] {nom} ! J’allais t’attendre. J’ai même essayé. Quatre secondes.
~ eglantine12 Églantine t’a parlé ? Plus de trois mots ? Lesquels ? Dans quel ordre ?
~ griotte12 Griotte dit que je suis un courant d’air avec des bras. Elle le dit gentiment.
= Plus vite que son ombre
? C’est vrai, cette histoire d’ombre ?
J’ai tourné la tête, elle était encore en train de tendre l’arc. Elle ne m’a plus parlé de la journée.
> Et maintenant, ça va mieux ? #doux + | On s’est rabibochés à midi. À midi, elle est toute petite, elle n’ose pas.
> Tu inventes. #dur | J’invente vite. Avoue que tu l’avais presque cru.
! Il s’est disputé avec son ombre parce qu’elle tirait trop lentement.
? Tirer vite, ça sert à quoi ?
À ne pas penser. Si je pense, je tremble. Si je tremble, je rate. Alors je tire avant.
> Tu trembles, toi ? #doux + | … Un peu. Avant la cloche, surtout. Garde ça pour toi, d’accord ? Vite.
> Essaie de respirer. | J’ai essayé. Il paraît qu’il faut aussi souffler. Personne ne m’avait prévenu.
? Un conseil, pour de vrai ?
Quand la cible bouge, n’attends pas qu’elle passe. Vise l’endroit où elle s’ennuie : au bout, elle s’arrête.
> Au bout de sa course ? #ruse + | Là. Elle hésite avant de repartir. C’est le seul moment où elle est plus lente que moi.
> Je préfère viser devant. | Ça marche aussi. C’est plus beau, même. Et plus cher en flèches.
= La cloche
? Pourquoi tu vises toujours la cloche ?
Pour réveiller les paresseux. … Bon. Et parce qu’à la cloche, Églantine lève la tête.
> Tu l’aimes bien. #curieux + | Moi ? Qui ? Où ? Regarde, un pigeon !
> Dis-lui bonjour, ça suffit. #direct | Bonjour. Bonjour… Ça ne sonne pas du tout pareil.
! Il fait sonner la cloche pour qu’Églantine lève la tête.
? Elle a levé la tête, aujourd’hui ?
@direct J’ai dit « bonjour », comme tu m’avais dit. Elle a répondu : « Le vent tourne. » C’est bon signe ?
Deux fois. La deuxième, c’était pour un écureuil. Mais la première, c’était presque pour moi.
> C’est très bon signe. + | Tu crois ? Alors demain je dis « Bonjour, ça va ». Deux d’un coup. Je suis fou.
> Offre-lui une plume. #doux + | Une plume… Oui. Pas une rapide. Une belle.
`
textes7.eglantine12=`
* [neuf] Tu marches fort. Ce n’est pas un reproche. Tu ne savais pas qu’on t’écoutait.
* [prix:arc] Belle victoire. Tu respires mieux qu’à ton arrivée.
* [joue:arc !prix:arc] Tu lâches bien. Tu regardes mal. L’un s’apprend plus vite que l’autre.
* [gagne] Tu as gagné. Les oiseaux se sont tus deux fois.
* [perdu] Assieds-toi un moment. L’herbe ne juge personne.
* [soir] C’est l’heure où les bois parlent bas.
* [compagnon] {compagnon} m’a sentie avant toi. Garde-le près de toi.
* Le vent vient de la mer. Il sera bavard jusqu’au soir.
* Il y a une mésange dans la butte. On tire à côté, aujourd’hui.
* [n2] {nom}. Je t’avais entendu venir. J’ai souri d’avance.
~ josselin12.doux Josselin respire, depuis peu. On l’entend moins. Il touche davantage. C’est toi ?
~ basile Basile parle aux pigeons. Moi, j’écoute les pinsons. On se comprend.
= Les bois du couchant
? Tu gardes les bois de quoi ?
Du bruit, surtout. Les arbres supportent la hache. Ils ne supportent pas qu’on crie leur nom.
> Les arbres ont un nom ? #curieux + | Le grand, près du ruisseau, s’appelle Personne. Quand on appelle, il répond.
> Tu vis là-bas ? | J’y dors. Vivre, je le fais un peu partout.
! Elle garde les bois du couchant, et les arbres y ont un nom.
? Tu n’as jamais peur, seule là-bas ?
Une nuit, un cerf est resté devant ma porte jusqu’au matin. Je crois que c’est lui qui avait peur.
> Il est revenu ? #doux + | Chaque automne. Il vieillit. Il baisse la tête, maintenant. Moi aussi.
> Tu aurais pu tirer. #dur | On ne tire pas sur quelqu’un qui monte la garde.
? [n1] Et le cerf, cette année ?
@doux Il est venu avec un petit. Il me l’a montré. Je n’ai pas dormi, j’ai souri.
Il est venu tard. J’ai laissé la porte ouverte. Ce n’est pas prudent. C’est poli.
> J’aimerais le voir. #patient + | Viens un soir. Sans armure. Il faudra se taire longtemps.
> Prends soin de toi. + | C’est fait. Quelqu’un veille devant ma porte.
= Le vent
? Comment tu fais, avec le vent ?
Je regarde le fanion. S’il se tend, je vise à côté. S’il se balance, j’attends qu’il se repose.
> À côté, de quel côté ? #curieux + | D’où il vient. Tu envoies ta flèche contre lui. Il se charge de la ramener.
> Moi, je tire quand même. #direct | Je sais. J’ai retrouvé ta flèche. Elle avait vu du pays.
! Elle vise du côté d’où vient le vent, et il ramène la flèche.
? Et à quarante pas ?
Là, la flèche tombe. Vise le haut du blason, pas le cœur. La distance fait le reste.
> Plus haut que l’or, donc. + | D’une main. Deux, si le vent est de face.
> C’est loin, quarante pas. | C’est la distance d’un chevreuil poli. Il te laisse le temps de changer d’avis.
`
textes7.griotte12=`
* [neuf] Approche, mon petit cœur, que je te voie. … Ah non. Trop près. Recule. Là.
* [prix:arc] Tu m’as battue ! C’est très vilain. Prends une pomme.
* [joue:arc !prix:arc] Presque ! À mon âge, presque, c’est de la gourmandise.
* [gagne] Tu as gagné ? Je n’en ai jamais douté. Contre qui ?
* [perdu] Oh, viens là. On va dire que l’autre a triché.
* [soir] La nuit tombe. Ne t’inquiète pas, je vois aussi mal que le jour.
* [longtemps] Je t’avais cru mort. J’avais commencé à raconter du bien de toi.
* Tu manges, au moins ? On ne dirait pas. L’armure, ça ne nourrit pas.
* Mes genoux annoncent la pluie. Mes coudes disent le contraire. On verra.
* [n2] {nom} ! Assieds-toi. J’ai gardé la pomme sans trou.
~ josselin12 Le petit Josselin court partout. Un jour, il se croisera.
~ colas Colas me vend ses pommes. Les moches. C’est moi qui les demande : elles roulent moins.
= Les lunettes
? Tu vois bien, avec ces lunettes ?
Pas du tout. Il n’y a plus de verres depuis neuf ans.
> Alors pourquoi les porter ? #curieux + | Pour que les autres croient que je vois. Ils se tiennent mieux.
> Comment tu vises, alors ? #direct | Au jugé, mon petit cœur. Je juge très bien les gens. La cible aussi.
! Ses lunettes n’ont plus de verres depuis neuf ans.
? Tu devrais en refaire faire.
Et découvrir la tête de mes voisins ? À quatre-vingt-un ans ? Non merci. Je les aime comme je les imagine.
> Et moi, tu m’imagines comment ? #doux + | Avec de bonnes joues. Ne me détrompe pas.
> Tu rates peut-être de belles choses. | Ce qui est beau, on me le raconte. C’est encore mieux.
= Les pommes
? Tu tires vraiment sur des pommes ?
Je tirais. Maintenant, je les prends au vol, je les cuis, et j’appelle ça une compote de concours.
> Il y en a une pour moi ? #gourmand + | Demain. Celle d’aujourd’hui a encore une flèche dedans.
> Pauvres pommes. #doux | Elles adorent ça. Une pomme qui n’a pas volé, c’est triste comme un dimanche.
! Elle fait de la compote avec les pommes du concours.
? Un truc pour toucher la pomme ?
Elle tombe toujours pareil, la mignonne. Elle monte, elle s’arrête, elle réfléchit. Tire quand elle réfléchit.
> Tout en haut, alors. #ruse + | Tout en haut. Là, elle est à tout le monde.
> Je tire quand elle descend. | Ça fait plus de jus. Mais il faut courir après.
? [n2] Qui t’a appris à tirer ?
Mon frère. Il visait mieux que moi. Un jour, il m’a laissée gagner. J’étais furieuse. Je m’entraîne depuis, pour qu’il ait eu raison.
> Il serait fier de toi. #doux + | … C’est l’oignon. Je sais bien qu’il n’y a pas d’oignon. Tais-toi et mange.
> Tu l’as rattrapé, je crois. + | Depuis trente ans. J’ai continué, au cas où.
`
textes7.cornebut12=`
* [neuf] Reste derrière la ligne ! … Tu y es déjà. Très bien. C’est rare. Bienvenue.
* [prix:arc] Le prix est à toi. J’ai vérifié deux fois. La deuxième, c’était pour le plaisir.
* [joue:arc !prix:arc] J’ai rangé tes flèches. Je les ai toutes retrouvées. Presque toutes.
* [gagne] Un vainqueur ! Tu veux que je sonne ? Non ? Je sonne quand même.
* [perdu] Ici, quand on rate, personne ne saigne. Reviens quand tu veux.
* [soir] Je range la butte à la lanterne. C’est là qu’on retrouve les flèches qui ont honte.
* On ne court pas devant la cible. C’est la seule règle. Tu serais surpris.
* J’ai regarni le paillon ce matin. Il a bonne mine. Il ne se doute de rien.
* [n2] {nom} ! Je te garde le couloir du milieu. C’est le plus honnête.
~ griotte12 Griotte t’a raconté pour ses lunettes ? À moi, elle dit qu’elles sont neuves.
~ perrine Perrine a retrouvé une flèche dans une miche. Elle l’a vendue comme brochette.
= Les flèches perdues
? Où vont les flèches perdues ?
J’en ai trouvé une dans l’enseigne du boulanger, deux dans mon chapeau, et une dans un chapeau qui n’était pas le mien.
> Et le propriétaire du chapeau ? #curieux + | Il a gardé la flèche. Il dit que ça se porte beaucoup, à la capitale.
> C’est dangereux, ton jeu. #dur | Pour les chapeaux, oui. J’ai demandé aux chapeaux. Ils sont d’accord.
! Il a retrouvé une flèche perdue dans un chapeau, et on l’a gardée pour la mode.
? Tu les comptes vraiment ?
Chaque soir. Il en manque toujours une. Pas toujours la même. J’ai fini par lui mettre un couvert.
> Je t’aiderai à chercher. #doux + | Vraiment ? Prends la haie, je prends le ruisseau. On a l’air bête à deux, c’est plus gai.
> Une flèche, ce n’est rien. | C’est ce qu’on dit. Et puis on dort mal.
= Fendre une flèche
? C’est possible, fendre une flèche ?
Il en faut une déjà plantée en plein cœur, et une seconde qui lui en veut. Je l’ai vu quatre fois.
> Comment on fait ? #curieux + | Même place, même souffle, même doigt. Tu ne vises plus la cible. Tu vises ta première flèche.
> Quatre fois, c’est de la chance. #dur | Trois fois, c’était Griotte. Va lui dire que c’est de la chance. Je te regarde y aller.
! Pour fendre une flèche, on ne vise plus la cible : on vise la première flèche.
? Et la quatrième fois ?
La quatrième… Il faisait nuit. On n’a pas bien su qui.
> C’était toi ! #ruse + | Chut ! … La plus belle de ma vie, et pas un témoin. Même la cible regardait ailleurs.
> Un fantôme, sûrement. | Voilà. Un fantôme. Très adroit. Avec un beau chapeau.
`
textes7.toussaint12=`
* [neuf] Oh. Bonjour. J’allais lancer. Je lance mieux quand on ne me regarde pas. Tu regardes ?
* [prix:quilles] Tu as gagné ! Tu peux refaire le geste ? Plus lentement ? Encore plus ?
* [joue:quilles !prix:quilles] La rigole aussi, elle t’aime bien ? Moi, elle m’attend tous les soirs.
* [gagne] Tu as gagné en vrai ? Avec des gens qui tapent ? Moi, les quilles me suffisent.
* [perdu] Perdre, c’est mon point fort. Je peux te donner des conseils.
* [soir] Il faut que je rentre avant la fermeture des volets. Maman compte les bouteilles.
* Je fais des progrès. Hier, j’ai touché la bonne piste.
* Un tonneau, c’est une quille qui a réussi.
* [n2] {nom} ! Je t’ai gardé la boule qui roule droit. Celle avec la rayure.
~ pivoine12 Pivoine m’a donné une fleur pour me calmer les mains. Je l’ai serrée trop fort.
~ ferreol12 Ferréol dit que l’effet est dans le mensonge. J’ai menti toute la journée. Rien.
= Apprenti
? C’est dur, d’apprendre à faire des tonneaux ?
Le premier fuyait. Le deuxième roulait tout seul. Le troisième, on habite dedans avec le chat.
> Et le quatrième ? #curieux + | Il est commandé par Baudouin Double-Fond ! Il a dit : « Fais-le solide, je dors dessus. »
> Tu n’es peut-être pas fait pour ça. #dur | C’est ce que dit le chat. Mais il reste dans le troisième.
! Son troisième tonneau sert de maison à son chat.
? Baudouin a eu son tonneau ?
Il l’a cogné, il l’a porté, il s’est assis dessus. Il a dit : « Il tient. » J’ai pleuré dans la sciure.
> Bravo, Toussaint ! + | Tu l’as dit fort ! Tout le monde a entendu ! … Tu peux le redire ?
> Il tient depuis combien de temps ? #ruse | Depuis mardi. On est mercredi. C’est un record.
= Lancer droit
? Tu lances comment, toi ?
Je recule la boule, je ferme les yeux et je pense à ma mère. Ondine dit que c’est le deuxième qui ne va pas.
> Ouvre les yeux, alors. #doux + | … Oh ! Il y a une ligne, sur le bois ! Elle a toujours été là ?
> Pense à autre chose. | À quoi ? Quand je pense à rien, je pense à la rigole.
! Il lançait la boule les yeux fermés.
? [joue:quilles] Tu as un secret, maintenant ?
@doux J’ouvre les yeux, et je vise entre le roi et sa voisine. Pas le roi : à côté. Il tombe avec les autres.
Vise à côté du roi. Si tu le touches de face, il tombe tout seul, et il a l’air de t’en vouloir.
> Entre deux quilles, donc. #ruse + | Voilà ! C’est Pivoine qui me l’a dit. Enfin, elle parlait de carottes.
> Moi, je veux le roi. | Tout le monde veut le roi. C’est pour ça qu’il est de mauvaise humeur.
`
textes7.pivoine12=`
* [neuf] Tu sens le fer et la course. Ça se soigne. Assieds-toi.
* [prix:quilles] Bravo ! J’ai mis une fleur à ta place. Elle a gagné aussi.
* [joue:quilles !prix:quilles] Tu as bien semé, ce tantôt. Ça poussera.
* [gagne] Tu as gagné ? Mets de l’arnica quand même. La victoire fait des bleus aussi.
* [perdu] Prends cette feuille. Ne la mange pas. Tiens-la, c’est tout.
* [soir] Le soir, le basilic boude. Il ne faut rien lui promettre.
* [compagnon] {compagnon} a mangé de l’herbe à chats ? Non ? C’est donc son caractère.
* Je suis venue pour une partie. C’était jeudi. Lequel, je ne sais plus.
* Une quille qui tombe, c’est une fleur qui salue.
* [n2] {nom} ! J’ai rêvé de toi. Tu étais une courgette. Une belle courgette.
~ sibylle Sibylle m’achète mes simples. Elle me paie en silences. J’en ai un plein tiroir.
~ toussaint12.doux Toussaint ouvre les yeux, depuis que tu lui as parlé. Il a découvert les murs.
= Le jeudi
? Pourquoi est-ce toujours jeudi ?
Parce que mercredi, on attend, et vendredi, on regrette. Le jeudi, on joue. J’ai choisi d’y rester.
> On peut choisir ça ? #curieux + | Bien sûr. Tu vois quelqu’un qui m’en empêche ? Un calendrier ? Ici ?
> Aujourd’hui, on n’est pas jeudi. #dur | Tu as l’air fatigué. C’est le mercredi qui fait ça.
! Pour elle, c’est toujours jeudi : elle a choisi d’y rester.
? Je peux venir habiter jeudi, moi aussi ?
Il reste de la place près de la fenêtre. Il faut apporter une chaise et une bonne raison.
> Ma raison : me reposer. #doux + | C’est la meilleure. On t’attendait depuis jeudi.
> Ma raison : te battre aux quilles. #direct + | Ha ! Alors apporte deux chaises. Une pour ta défaite.
= Son jardin
? Tu fais pousser quoi ?
Du thym contre la toux, de la menthe contre les bavards, et de la rue contre la rue.
> De la menthe contre les bavards ? #curieux + | On mâche, donc on se tait. J’en donne à Ferréol par bouquets entiers.
> Tu as quelque chose pour bien viser ? #ruse | De la camomille. La main tremble moins quand le cœur a sommeil.
! Elle offre de la menthe aux bavards : pendant qu’ils mâchent, ils se taisent.
? Un conseil pour la piste ?
Vise entre deux fleurs, jamais sur une fleur. La boule s’ouvre un chemin, et toute la plate-bande se couche.
> À côté du roi, alors. + | Juste à côté. Les rois détestent qu’on les évite. Ils tombent de vexation.
> Et la force ? #direct | Comme on arrose. Trop, et tout part dans la rigole.
`
textes7.ferreol12=`
* [neuf] Ho, du bord ! Tu tangues. C’est l’armure, ou c’est la terre ?
* [prix:quilles] Tu m’as coulé ! Par le travers ! Ondine, une chope pour le pirate !
* [joue:quilles !prix:quilles] Tu tiens la boule comme un gouvernail. C’est bien. Maintenant, lâche.
* [gagne] Victoire ? Hisse quelque chose ! N’importe quoi ! Hisse un torchon !
* [perdu] J’ai coulé quatre fois. Regarde : sec comme une planche.
* [nuit] La nuit, je compte les étoiles. J’en perds toujours deux dans la chope.
* [soir] Le soir, la piste penche. Non, c’est moi.
* À terre, tout est trop droit. Heureusement, il y a la bière.
* On m’a dit : « Pose-toi, Ferréol. » Je me suis posé là. Il y avait un banc.
* [n2] {nom} ! Monte à bord ! Assieds-toi, je veux dire. L’habitude.
~ goulven Goulven dit que ma tempête était une averse. Il n’y était pas. Moi non plus, au milieu.
~ pivoine12.ruse Pivoine m’a donné de la menthe. J’ai mâché, je me suis tu. J’ai trouvé ça long.
= La tempête
? C’est vrai, les quilles en pleine tempête ?
Des vagues comme des granges ! On avait planté les quilles sur le pont. Elles tombaient avant qu’on lance.
> Qui a gagné ? #curieux + | La mer. Neuf d’un coup, à chaque tour. Elle ne fait même pas semblant.
> C’était quoi, comme bateau ? #ruse | Un grand. Un moyen. … Une barque. Mais une barque avec un pont.
! Il a joué aux quilles en pleine tempête, et c’est la mer qui a gagné.
? Et la boule que tu as perdue ?
Par-dessus bord. Trois ans plus tard, un pêcheur la remonte. Dans un filet. Avec une moule dessus. C’est cette boule-là.
> Tu l’as gardée ! #doux + | Tu l’as eue dans la main, tout à l’heure. Elle roule un peu vers le large.
> Je ne te crois pas. #dur | Sens-la. … Elle sent la mer ou elle sent la taverne ? Tu vois. On ne peut pas savoir.
? [n2] La mer te manque ?
Quand il y a du vent, je tiens la porte. Des deux mains. Ondine me laisse faire.
> On ira au port ensemble. #doux + | … Pas trop près. Je serais capable de monter. Non. Tout près, tiens. Tout près.
> Elle ne t’a pas oublié. + | Elle oublie tout. C’est pour ça qu’on lui pardonne.
= L’effet
? C’est quoi, l’effet ?
Tu lances la boule vers la gauche, et elle change d’avis. Comme ma sœur.
> Tu m’apprends ? #curieux + | Quand ton doigt remonte, courbe un peu la fin. La boule fait la même chose, plus tard.
> C’est de la triche. #dur | C’est de la politesse : elle contourne au lieu de bousculer.
! Pour donner de l’effet, on courbe la fin du geste, et la boule tourne plus tard.
? [joue:quilles] Et sur la piste qui penche ?
Ah, la piste des grands ! Elle tire à droite, comme mon genou. Pars un peu à gauche et laisse-la revenir.
> Elle triche aussi, alors. | Elle penche. C’est honnête, de pencher. On voit bien où l’on va.
> Un cap, et de la patience. #patient + | Ça, c’est parlé comme quelqu’un qui a eu le mal de mer.
`
textes7.ondine12=`
* [neuf] De ce côté du mur, on boit après la partie. Avant, ça fait des trous dans le plancher.
* [prix:quilles] Le tableau est à refaire. J’ai mis ton nom en gros. J’avais de la craie à finir.
* [joue:quilles !prix:quilles] Tu progresses. Mes carreaux te remercient.
* [gagne] Un vainqueur, ça trinque. Assis. Loin de la piste.
* [perdu] La maison offre le banc. La chope, on en reparle.
* [soir] C’est l’heure où ils jouent moins bien et parlent plus fort.
* Je vous entends d’ici comme de là-bas. Surtout Ferréol.
* Neuf quilles, un roi, zéro carreau cassé depuis lundi. Je touche du bois.
* [n2] {nom}. Ta place est essuyée. Ne le dis pas aux autres.
~ groslouis Gros-Louis dit qu’il pourrait jouer d’une seule main. Il lui en faut deux pour la chope.
~ toussaint12 Toussaint m’a demandé une boule plus légère. Je lui ai donné un pain. Il a fait sept.
= Le roi des quilles
? Qui a peint le roi ?
Moi. Un soir de colère. Regarde bien son nez.
> On dirait quelqu’un… #curieux + | Mon ancien patron. Il me devait trois mois. Il tombe douze fois par soir, depuis.
> Il est très réussi. #doux | Merci. J’ai mis du cœur dans le nez.
! Elle a peint le roi des quilles à la figure de son ancien patron.
? Il est revenu, ton patron ?
@curieux Il est venu jouer. Il a dit : « Tiens, ce roi a une bonne tête. » J’ai servi. J’ai souri. J’ai presque été payée.
Une fois. Il a joué, il a perdu, il a payé. Je n’en demandais pas tant.
> Tu lui as dit ? #direct + | Quand il est parti. À voix basse. Le roi était d’accord.
> La vengeance roule lentement. #ruse + | Et elle fait un joli bruit au bout.
= Deux salles, une Ondine
? Tu fais comment, pour être partout ?
Il y a une trappe derrière le comptoir. Je passe, je sers, je repasse. Les ivrognes croient que nous sommes deux.
> Et tu les laisses croire ? #ruse + | L’autre est plus sévère. Quand je veux qu’ils paient, je dis : « Attention, je vais chercher ma sœur. »
> C’est épuisant ! #doux + | Le soir, je m’assieds au milieu de la trappe. Un pied dans chaque salle. C’est ma maison de campagne.
! Elle passe par une trappe entre la taverne et les quilles : on croit qu’elles sont deux.
? Et ta sœur, elle va bien ?
Laquelle ? … Ah ! Elle est furieuse. Il manque onze pièces dans la caisse de gauche.
> Pas moi, promis ! | Je sais. Toi, tu poses toujours ta pièce côté face.
> Dis-lui de se reposer. #doux + | Je lui dirai. Elle dit merci. On s’entend bien, au fond.
`
//@@ exploits.js
'use strict'
// Les hauts faits. Ce que la partie raconte déjà (victoires, pêches, plumes, meubles, amitiés, maisons…), compté et nommé : une partie d'avant retrouve tout de suite ce qu'elle mérite.
//   exploits12.domaines              neuf pages : { id, nom, mot, faits:[…] } ; un fait : { id, nom, dit, but, vaut(), seuil, titre }
//   exploits12.nombre()              combien sont acquis ; un haut fait gagné ne se perd plus, même si la bourse se vide
//   exploits12.verifier()            regarde ce qui vient d'être gagné, l'annonce hors combat, et prévient : signal('exploit',{neufs})
//   exploits12.neufs()               ceux dont le sceau n'a pas encore frappé la page (grandlivre.js)
//   exploits12.titres()              les titres gagnés ; exploits12.porter(id) ; exploits12.titre() : celui que l'on porte, ou rien
//   exploits12.etat.c                les compteurs propres : ce que le jeu ne gardait pas (tonneaux, parades, armes…)
// Rien ici ne donne d'avantage en duel. Rien n'expire. Pour ajouter une page ou un fait depuis un autre module : exploits12.ajouter('lice',{id,nom,dit,but,vaut,seuil,titre}).
const exploits12={domaines:[],faits:{},etat:null}
{
 const X=exploits12,nb=x=>Number.isFinite(+x)?max(0,floor(+x)):0,somme=L=>L.reduce((s,n)=>s+n,0),taille=o=>o?Object.keys(o).length:0,ai=k=>purse.owned[k]?.length||0
 // ---- Ce que l'on garde ---------------------------------------------------------------------------------------------------------------------------
 const neuf=()=>({acquis:[],sceaux:[],titre:'',c:{},armes:{},beau:null,suite:'',statue:null})
 const lire=v=>{const o=neuf();if(!v||typeof v!=='object'||Array.isArray(v))return o;const L=q=>[...new Set((Array.isArray(q)?q:[]).filter(k=>typeof k==='string'&&k.length<24))].slice(0,400);o.acquis=L(v.acquis);o.sceaux=L(v.sceaux);if(typeof v.titre==='string'&&v.titre.length<24)o.titre=v.titre
  const table=(q,m)=>Object.fromEntries(Object.entries(q&&typeof q==='object'&&!Array.isArray(q)?q:{}).filter(([k,n])=>/^[a-z0-9]{1,14}$/i.test(k)&&Number.isFinite(+n)).slice(0,60).map(([k,n])=>[k,clamp(floor(+n),0,m)]))
  o.c=table(v.c,1e7);o.armes=table(v.armes,1e6);if(v.beau&&typeof v.beau==='object'&&+v.beau.points>0)o.beau={points:clamp(floor(+v.beau.points),1,200),arme:weaponStats[v.beau.arme]?v.beau.arme:'sword',sur:typeof v.beau.sur==='string'?v.beau.sur.slice(0,40):'',genre:typeof v.beau.genre==='string'?v.beau.genre.slice(0,12):''}
  if(typeof v.suite==='string')o.suite=v.suite.replace(/[^01=]/g,'').slice(-40) // les quarante derniers combats : 1 gagné, 0 perdu, = égalité
  if(v.statue&&typeof v.statue==='object')o.statue=v.statue;return o}
 X.etat=lire(keep.get('exploits',null))
 X.garder=()=>keep.set('exploits',X.etat)
 const C=k=>X.etat.c[k]||0,plus=(k,n=1)=>{X.etat.c[k]=min(1e7,(X.etat.c[k]||0)+n)}
 // ---- Les neuf pages ----------------------------------------------------------------------------------------------------------------------------------
 const poissons=()=>somme(Object.values(album).map(o=>nb(o?.n))),pris=k=>nb(album[k]?.n),amis=()=>Object.values(souvenirs7.g).filter(m=>m.n>0).length,liens=k=>Object.keys(souvenirs7.g).filter(id=>amitie7(id)>=k).length
 const poses=()=>nid.pose.length+somme(Object.values(nid.salles||{}).map(L=>Array.isArray(L)?L.length:0)),maisons=()=>typeof biens==='object'?biens.miens():[],betes=()=>max(0,ai('compagnon')-1),dragons=()=>purse.owned.compagnon.filter(k=>typeof estDragon10==='function'&&estDragon10(k)).length,chevaux=()=>max(0,ai('monture')-1)
 const coupes=()=>[...new Set(Object.values(wares.armure.items).map(w=>w.coupe).filter(Boolean))].filter(k=>purse.owned.heaume.includes(k)&&purse.owned.armure.some(q=>wares.armure.items[q]?.coupe===k)).length,vagues=()=>max(0,...Object.values(annales.lice))
 const chapitre=()=>{if(typeof recit!=='object')return 0;const s=recit.etiquette();return s==='Commencer'?0:nb((/\d+/.exec(s)||[9])[0])} // neuf : l'histoire est finie
 const poche12=()=>nb(purse.reel??purse.coins) // l'argent d'essai (essai.js) ne compte pas
 const page=(id,nom,mot,buts,L)=>{const B=buts.split('|');const D={id,nom,mot,faits:[]};X.domaines.push(D);L.forEach(([k,n,dit,vaut,seuil,titre],i)=>D.faits.push(X.faits[k]={id:k,page:id,nom:n,dit,but:B[i],vaut,seuil,titre:titre||''}))}
 page('lice','La lice','Ce que le sable a vu','Gagner un duel|Gagner dix duels|Gagner vingt-cinq duels|Gagner cinquante duels|Gagner cent duels|Livrer cinquante duels|Gagner trois duels de suite|Gagner sept duels de suite|Gagner douze duels de suite|Gagner en moins de trente secondes|Gagner avec huit points de vie ou moins|Gagner sans perdre un seul point|Gagner trois fois au soleil couchant|Atteindre soixante de renom dans les gradins',[
  ['premiere','La première','Ton rival était par terre. Toi, non. Tout est parti de là.',()=>purse.wins,1,'Graine de légende'],
  ['dixsable','Dix sur le sable','Le sable commence à reconnaître ton pas.',()=>purse.wins,10],
  ['habitude','L’habitude','Tu salues, tu gagnes, tu rentres dîner.',()=>purse.wins,25],
  ['charrettes','On change le sable','Cinquante victoires. Il a fallu trois charrettes.',()=>purse.wins,50,'Gloire des gradins'],
  ['centaine','La centaine','Cent victoires. Le crieur n’a plus de voix.',()=>purse.wins,100,'Cent fois debout'],
  ['volontaire','Toujours volontaire','Cinquante duels. Tu connais le prénom du râteau.',()=>purse.duels,50],
  ['trois','Jamais deux sans trois','Trois de suite. La quatrième tremblait déjà.',()=>palmares.mieux,3],
  ['semaine','La semaine parfaite','Sept de suite. Un jour de repos aurait gâché le compte.',()=>palmares.mieux,7,'Jamais à terre'],
  ['partage','Sans partage','Douze de suite. Tes rivaux tirent à la courte paille.',()=>palmares.mieux,12,'Cauchemar des rivaux'],
  ['soupe','Avant que la soupe refroidisse','Un duel gagné en moins d’une demi-minute.',()=>C('eclair'),1,'Plus vite que la soupe'],
  ['cheveu','À un cheveu','Gagné avec presque plus de vie. Presque, c’est encore de la vie.',()=>C('cheveu'),1,'Toujours debout'],
  ['blanc','Pas une égratignure','Tu aurais pu venir en habit blanc.',()=>C('intact'),1],
  ['couchant','La lame du soir','Trois victoires au soleil couchant. Même les ombres ont applaudi.',()=>C('soir'),3,'la Lame du soir'],
  ['coqueluche','La coqueluche des gradins','Les gradins crient ton nom. Quelqu’un le crie faux.',()=>auxGradins.renom,60,'Coqueluche des gradins']])
 page('armes','Les armes','Ce que tes mains savent faire','Livrer un duel, ou suivre la leçon|Toucher un rival avec un tonneau|Toucher vingt-cinq fois avec un tonneau|Parer dix coups|Parer cent coups|Gagner cinq duels à la hache|Gagner cinq duels au marteau|Gagner cinq duels à la lance|Donner le dernier coup sans arme|Posséder les quatre armes|Retirer vingt-cinq points d’un seul coup|Faire tomber trois rivaux de haut|Casser dix étals dans la Cour du marché',[
  ['bonbout','Le bon bout','Tu tiens l’épée par le bon côté. C’est déjà beaucoup.',()=>+(learned===true||purse.duels>0),1],
  ['livraison','Livraison à domicile','Un tonneau, un rival, une rencontre.',()=>C('tonneau'),1],
  ['fleau','Le fléau des tonneaux','Vingt-cinq tonneaux arrivés à bon port. Le tonnelier t’envoie ses vœux, et la facture.',()=>C('tonneau'),25,'Fléau des tonneaux'],
  ['nonmerci','Non merci','Dix coups refusés avec politesse.',()=>C('parade'),10],
  ['porteclose','La porte close','Cent parades. On frappe, personne n’ouvre.',()=>C('parade'),100,'la Porte close'],
  ['hache','La hache a dit oui','Cinq duels gagnés à la hache. Elle ne sait pas dire non.',()=>C('axe'),5,'la Hache bavarde'],
  ['marteau','Un marteau, des clous','Cinq duels au marteau. Tout s’est mis à ressembler à un clou.',()=>C('hammer'),5,'Grand Marteau'],
  ['lance','À distance polie','Cinq duels à la lance. On se parle de loin, c’est plus courtois.',()=>C('spear'),5,'la Pointe polie'],
  ['mainsnues','À mains nues','Un duel fini sans arme. L’épée était de trop.',()=>C('hands'),1,'Mains nues'],
  ['ratelier','Le râtelier complet','Épée, lance, hache, marteau. Le mur n’a plus un clou de libre.',()=>ai('arme'),4],
  ['beaucoup','Le beau coup','Un seul coup, vingt-cinq points. On l’a entendu depuis le port.',()=>X.etat.beau?.points||0,25,'Coup de tonnerre'],
  ['marche','Attention à la marche','Trois rivaux ont pris l’escalier sans les marches.',()=>C('chute'),3],
  ['etals','Casse du marché','Dix étals en miettes. Les melons n’ont rien vu venir.',()=>C('etal'),10,'Terreur des étals']])
 page('tournois','Tournois et Légendes','Les grands noms, et le tien','Participer au Grand Tournoi|Gagner le Grand Tournoi|Gagner trois fois le Grand Tournoi|Gagner le tournoi des Huit Heaumes|Battre les sept champions|Battre la première Légende|Battre quatre Légendes|Battre les huit Légendes|Tenir trois vagues dans la lice|Tenir huit vagues dans la lice|Réussir un défi du jour|Réussir dix défis du jour|Gagner à un contre deux|Gagner trois mêlées',[
  ['tableau','Ton nom au tableau','Le Grand Tournoi. L’encre n’était pas sèche que tu saluais déjà.',()=>nb(gala.book.editions),1],
  ['couronne','La couronne','Huit au départ. Un nom à la fin : le tien.',()=>nb(gala.book.titres),1,'Couronne du Grand Tournoi'],
  ['triple','Encore toi','Trois couronnes. Le forgeron prend tes mesures d’avance.',()=>nb(gala.book.titres),3,'Triple Couronne'],
  ['heaumes','Les Huit Heaumes','Le Dragon du tournoi dort chez toi. Il ronfle.',()=>nb(laurels.titres),1,'Dragon des Huit Heaumes'],
  ['champions','Tout le tableau','Les sept champions, l’un après l’autre. Ils ont formé un club.',()=>laurels.vaincus.length,taille(champions),'Casse-tête des champions'],
  ['murmure','Un nom qu’on murmure','La première Légende est tombée. On a murmuré un peu plus fort.',()=>annales.legendes,1],
  ['quatre','À mi-chemin des étoiles','Quatre Légendes. Les quatre autres vérifient leurs lacets.',()=>annales.legendes,4,'l’Ombre des Légendes'],
  ['toutes','Les huit Légendes','Toutes. Il faudra en écrire d’autres.',()=>annales.legendes,8,'Fléau des Légendes'],
  ['vagues','Trois vagues','Ils arrivaient par paquets. Tu as gardé l’emballage.',vagues,3],
  ['tenir','Tenir la lice','Huit vagues. On t’a proposé un tabouret.',vagues,8,'Rempart de la lice'],
  ['defi','Le défi du jour','Réussi. Demain, un autre.',()=>annales.defis,1],
  ['matins','Dix matins','Dix défis du jour. Le soleil te demande la permission.',()=>annales.defis,10,'Lève-tôt de la lice'],
  ['deux','Ils étaient deux','C’était leur problème. Toi, tu avais tes deux mains.',()=>nb(annales.gagnes.deux),1,'Face à deux'],
  ['melee','La mêlée','Tout le monde tapait sur tout le monde. Tu tapais mieux.',()=>nb(annales.gagnes.melee),3]])
 page('ville','La ville et ses gens','Ceux qui t’attendent dehors','Parler à cinq habitants|Parler à quinze habitants|Gagner l’amitié de quelqu’un|Nouer cinq grandes amitiés|Rendre un service|Rendre tous les services|Trouver une plume d’or|Trouver les douze plumes d’or|Goûter huit gourmandises|Goûter à tout|Marquer sept points à la quintaine|Avoir cinq cents pièces en bourse|Remplir cinq contrats',[
  ['bonjour','Cinq bonjours','Cinq personnes connaissent ton prénom. Une le prononce bien.',amis,5],
  ['bavardages','Bavardages','Quinze habitants. Tu sais qui ronfle, et depuis quand.',amis,15,'Oreille de la ville'],
  ['amitie','Une chaise pour toi','Une vraie amitié : quelqu’un te garde toujours une place.',()=>liens(3),1],
  ['table','La table est mise','Cinq grandes amitiés. Il te faudrait cinq dîners.',()=>liens(4),5,'Cœur de la ville'],
  ['service','Rendre service','Le premier. On ne t’a rien demandé d’autre. Enfin, si.',()=>duty.done.length,1],
  ['tout','À tout faire','Tous les services rendus. Il ne reste plus rien à porter.',()=>duty.done.length,taille(errands),'Bras droit de tout le monde'],
  ['plume','La première plume','De l’or, coincé dans une gouttière. Les goélands nient tout.',()=>treasure.length,1],
  ['douze','Les douze plumes','La ville n’a plus un recoin secret. Elle boude un peu.',()=>treasure.length,feathers.length,'Œil de faucon'],
  ['gourmet','Fine gueule','Huit gourmandises goûtées. Pour la science.',()=>tasted.size,8],
  ['festin','Tout goûté','Tout. Même la tisane.',()=>tasted.size,taille(foods),'Gloire du goûter'],
  ['quintaine','Le mannequin a mal','Sept points à la quintaine. Il demande une pause.',()=>jousted,7,'Pointe de la quintaine'],
  ['bourse','Une jolie bourse','Cinq cents pièces. Elle fait du bruit quand tu cours.',()=>max(poche12(),C('or')),500],
  ['promesses','Promesses tenues','Cinq contrats honorés. Le tableau se vide, ta bourse non.',()=>C('contrat'),5]])
 page('peche','La pêche','Ce que la mer t’a prêté','Sortir une prise de l’eau|Pêcher dix sardines|Remonter une vieille botte|Pêcher un homard|Pêcher un poulpe|Pêcher cinq espèces|Pêcher une raie, la nuit|Pêcher un poisson-lune, la nuit|Pêcher un espadon|Pêcher une prise de deux mètres|Pêcher cinquante prises|Pêcher toutes les espèces',[
  ['camord','Ça mord','La première prise. Elle était grande comme ça.',poissons,1],
  ['sardines','Dompte-sardines','Dix sardines. Elles te saluent, maintenant.',()=>pris('sardine'),10,'Dompte-sardines'],
  ['pointure','Pointure quarante-trois','Une vieille botte. L’autre court toujours.',()=>pris('botte'),1,'Pied marin'],
  ['homard','Pouce contre pince','Un homard du phare. Il a gagné la première manche.',()=>pris('homard'),1],
  ['poulpe','Huit bras contre deux','Le poulpe farceur. Il a failli t’emmener.',()=>pris('poulpe'),1],
  ['cinq','L’album se remplit','Cinq espèces. Il prend l’odeur du port.',()=>taille(album),5],
  ['etoiles','Des étoiles dans le seau','Une raie aux étoiles, pêchée en pleine nuit.',()=>pris('raie'),1,'Veille-étoiles'],
  ['lune','Décrocher la lune','Le poisson-lune. Il a fait la tête, mais elle est comme ça.',()=>pris('lune'),1],
  ['espadon','L’espadon chevalier','Il avait une épée. Toi aussi. C’est toi qui racontes.',()=>pris('espadon'),1,'Rival de l’espadon'],
  ['metres','Plus long que toi','Une prise de deux mètres. Pour une fois, tu n’exagères pas.',()=>max(0,...Object.values(album).map(o=>nb(o?.best))),200],
  ['mouettes','Cinquante prises','Les mouettes te suivent. Par politesse, disent-elles.',poissons,50,'Idole des mouettes'],
  ['album','L’album complet','Toutes les espèces, botte comprise.',()=>taille(album),taille(fishes),'Mémoire du port']])
 page('maison','La maison et les murs','Ce qui a une serrure à ton nom','Poser dix meubles|Poser quarante meubles|Acheter trois tentures ou peintures|Ouvrir une nouvelle pièce|Ouvrir l’armurerie|Ouvrir toutes les pièces|Acheter une deuxième maison|Acheter le moulin de la Butte|Acheter la tour du Guet|Acheter trois maisons|Acheter toutes les maisons',[
  ['chezsoi','Chez toi','Dix meubles posés. Il reste de la place pour marcher. Un peu.',poses,10],
  ['porteurs','Le déménagement','Quarante meubles. Les porteurs ont noté ton adresse, pour l’éviter.',poses,40,'Cauchemar des porteurs'],
  ['couleurs','Couleurs maison','Trois tentures, trois humeurs. Les murs te remercient.',()=>somme(Object.values(etages.acquis||{}).map(L=>L.length)),3],
  ['murs','Une pièce de plus','Tu as poussé les murs. Ils ont cédé.',()=>etages.ouvert.length,1],
  ['armurerie','Le mur aux heaumes','L’armurerie est ouverte. Tes rivaux y ont leur plaque.',()=>+etages.ouvert.includes('armes'),1],
  ['tourelle','De la cave à la tourelle','Toutes les pièces sont ouvertes. On s’y perd, c’est bon signe.',()=>etages.ouvert.length,taille(devis9),'Clef de toutes les portes'],
  ['deuxieme','La deuxième clef','Une maison de plus. Laquelle a la meilleure cheminée ?',()=>maisons().length,1],
  ['moulin','Le moulin est à toi','Il moud surtout du vent, et il en est fier.',()=>+maisons().includes('moulin'),1,'Cœur de moulin'],
  ['guet','La tour du Guet','Tu vois tout. Surtout les pigeons.',()=>+maisons().includes('tour'),1,'Vigie des pigeons'],
  ['toits','Trois toits','Quand il pleut, chez toi, il pleut trois fois.',()=>maisons().length,3],
  ['moitie','La moitié de la ville','Toutes les maisons à vendre. Le registre n’a plus une ligne vide.',()=>maisons().length,typeof biens==='object'?max(1,taille(biens.liste)):6,'Six toits et demi']])
 page('betes','Compagnons et montures','Ceux qui mangent dans ta main','Adopter un compagnon|Adopter quatre compagnons|Adopter tous les compagnons|Adopter un petit dragon|Adopter huit dragons|Offrir une robe à un compagnon|Acheter un cheval|Avoir quatre montures|Acheter le destrier|Gagner la licorne|Parcourir dix lieues en selle',[
  ['adeux','À deux, c’est mieux','Un compagnon à tes côtés. Il a choisi, pas toi.',betes,1],
  ['troupe','La petite troupe','Quatre compagnons, quatre gamelles, une seule couverture.',betes,4,'Chef de meute'],
  ['menagerie','Toute la ménagerie','Tous. Même celui qui mord.',betes,taille(wares.compagnon.items)-1,'Cœur de ménagerie'],
  ['dragon','Un dragon à la maison','Le dragon est petit. La facture des rideaux, moins.',dragons,1,'Souffle de dragon'],
  ['nid','Le nid au complet','Huit dragonneaux. La cheminée a pris sa retraite.',dragons,8,'Nid de dragons'],
  ['robe','Une robe neuve','Ton compagnon a changé de robe. Il passe ses journées devant la fontaine.',()=>max(0,...Object.values(purse.betes||{}).map(o=>(o?.r?.length||1)-1)),1],
  ['selle','En selle','Un cheval à toi. Il te trouve un peu lourd, mais il t’aime.',chevaux,1],
  ['ecurie','L’écurie','Quatre montures. L’avoine connaît ton nom.',chevaux,4,'Crinière au vent'],
  ['destrier','À tes couleurs','Un destrier assorti, jusqu’au bout de la queue.',()=>+purse.owned.monture.includes('destrier'),1],
  ['licorne','La licorne','On disait qu’elles n’existaient pas. On le disait devant elle.',()=>+purse.owned.monture.includes('licorne'),1,'Crin d’étoile'],
  ['lieues','Dix lieues','Dix lieues en selle. Tu marches un peu en canard.',()=>floor(C('galop')/400),10,'Jambes arquées']])
 page('chevalier','Le chevalier','Ce que dit ton miroir','Avoir deux armures|Avoir huit armures|Avoir toutes les armures|Avoir six heaumes|Avoir tous les heaumes|Réunir une panoplie|Réunir quatre panoplies|Avoir six capes|Avoir cinq cimiers|Avoir cinq lames|Avoir neuf écus|Gagner trois broderies|Gagner toutes les broderies|Avoir trois entrées en lice',[
  ['acier','Un autre acier','Ta deuxième armure. La première fait semblant de ne pas être jalouse.',()=>ai('armure'),2],
  ['garderobe','La garde-robe','Huit armures. Choisir prend plus de temps que le duel.',()=>ai('armure'),8,'Belle Armure'],
  ['armee','Toutes les armures','Toutes. Tu pourrais lever une armée de toi.',()=>ai('armure'),taille(wares.armure.items),'Armée à une place'],
  ['tetes','Têtes de rechange','Six heaumes. Une seule tête, pour l’instant.',()=>ai('heaume'),6],
  ['visages','Toutes les têtes','Tous les heaumes. Les chapeaux, c’est pour les autres.',()=>ai('heaume'),taille(wares.heaume.items),'Mille Visages'],
  ['encap','De pied en cap','Une panoplie complète. Même les lacets vont ensemble.',coupes,1],
  ['voyage','Quatre panoplies','Le Nord, l’arène, la croisade, le levant. Tu voyages sans bouger.',coupes,4,'Tour du monde en acier'],
  ['cape','La cape au vent','Six capes. Il suffit d’un courant d’air.',()=>ai('cape'),6,'Cape au vent'],
  ['cimiers','Plus haut que la porte','Cinq cimiers. Les linteaux deviennent un sujet.',()=>ai('cimier'),5],
  ['lames','Une lame par humeur','Cinq lames. La noire, c’est pour le lundi.',()=>ai('lame'),5],
  ['ecus','Neuf écus','Tu pourrais recevoir huit personnes à dîner, soupe comprise.',()=>ai('ecu'),9],
  ['aiguille','L’aiguille et le fil','Trois broderies gagnées. Ta cape raconte mieux que toi.',()=>book.won.length,3],
  ['blason','Toutes les broderies','Toutes. La brodeuse a des crampes.',()=>book.won.length,taille(blasons),'Blason vivant'],
  ['entree','L’entrée en scène','Trois façons d’entrer. Une seule de sortir : en gagnant.',()=>purse.entrees?.length||0,3,'Entrée remarquée']])
 page('histoire','L’histoire','Ce qu’on racontera plus tard','Finir le chapitre 1 de l’Histoire|Finir le chapitre 2 de l’Histoire|Finir le chapitre 3 de l’Histoire|Finir le chapitre 4 de l’Histoire|Finir l’Histoire|Croiser dix rivaux|Perdre dix duels|Échanger un code de chevalier|Dix hauts faits|Trente hauts faits|Soixante hauts faits',[
  ['vides','Les mains vides','Premier chapitre : une arme rouillée, et un nom dans le registre.',chapitre,2],
  ['ecole','L’école de Dame Brune','Des jambières, une cape, des bleus. Dans cet ordre.',chapitre,3],
  ['quai','Le quai des coups bas','Un casque avec une bosse, et un chien. Surtout un chien.',chapitre,4],
  ['clef','Une porte à soi','Une clef. Elle grince, et c’est la tienne.',chapitre,5],
  ['fin','Fin de l’histoire','Une coupe, un secret, une école. Et le lendemain, on recommence.',chapitre,9,'Tête d’école'],
  ['rivaux','Visages connus','Dix rivaux croisés. Tu les reconnais à leurs bosses.',()=>max(panoplies.vus.length,taille(palmares.eux)),10],
  ['bosses','Qui tombe apprend','Dix défaites. Chacune t’a appris quelque chose. Surtout la sixième.',()=>max(0,purse.duels-purse.wins),10,'Tête dure'],
  ['enface','Quelqu’un en face','Un code échangé, un vrai duel à deux. Le thé était tiède après.',()=>typeof friends==='object'?friends.length:0,1],
  ['pierre','Sur un socle','Dix hauts faits : la ville t’a mis en pierre. Ne tombe pas.',()=>X.base(),10,'Cœur de pierre'],
  ['bronze','Le bronze','Le fondeur a gardé un peu de ton nez, en souvenir.',()=>X.base(),30,'Cœur de bronze'],
  ['dore','Tout en or','On te voit depuis le large. Les pêcheurs se guident sur ton cimier.',()=>X.base(),60,'Phare de la place']])
 X.ajouter=(pg,f)=>{const D=X.domaines.find(d=>d.id===pg);if(!D||X.faits[f.id])return false;D.faits.push(X.faits[f.id]={titre:'',...f,page:pg});return true}
 // ---- Compter -----------------------------------------------------------------------------------------------------------------------------------------------
 const soi=new Set(['pierre','bronze','dore']) // ceux-là comptent les autres : ils ne se comptent pas eux-mêmes
 const vaut=f=>{try{return nb(f.vaut())}catch{return 0}},aQui=new Set()
 const chez=()=>typeof visite==='object'&&visite.active // chez un ami, le livre et la statue sont les siens : on ne compte que ce qu'il a gagné, lui
 X.vaut=f=>min(vaut(f),f.seuil);X.brut=vaut;X.acquis=f=>X.etat.acquis.includes(f.id)||!chez()&&vaut(f)>=f.seuil
 X.base=()=>{let n=0;for(const k in X.faits)if(!soi.has(k)&&X.acquis(X.faits[k]))n++;return n}
 let vu12=-1,quand=-9;X.nombre=()=>{if(vu12>=0&&t-quand<1.5&&t>=quand)return vu12;quand=t;return vu12=Object.values(X.faits).filter(X.acquis).length};X.total=()=>taille(X.faits)
 X.neufs=()=>Object.values(X.faits).filter(f=>X.acquis(f)&&!X.etat.sceaux.includes(f.id))
 X.sceller=id=>{if(!X.faits[id]||X.etat.sceaux.includes(id))return false;X.etat.sceaux.push(id);X.garder();return true}
 // Ce qui vient d'être gagné. La toute première fois, une partie déjà longue reçoit tout d'un coup : une seule annonce.
 X.verifier=(dire=true)=>{if(chez())return [];const N=[];for(const k in X.faits){const f=X.faits[k];if(!X.etat.acquis.includes(k)&&vaut(f)>=f.seuil){X.etat.acquis.push(k);N.push(f)}}if(!N.length)return N;vu12=-1;X.garder();signal('exploit',{neufs:N});if(dire)X.annoncer?.(N);return N}
 // ---- Les titres -------------------------------------------------------------------------------------------------------------------------------------------------
 X.titres=()=>Object.values(X.faits).filter(f=>f.titre&&X.acquis(f));X.tousTitres=()=>Object.values(X.faits).filter(f=>f.titre)
 X.titre=()=>{const f=X.faits[X.etat.titre];return f&&f.titre&&X.acquis(f)?f.titre:''}
 X.porter=id=>{const f=X.faits[id];if(id&&!(f?.titre&&X.acquis(f)))return false;X.etat.titre=id||'';X.garder();signal('exploit',{titre:X.titre()});return true}
 // Un nom de titre s'écrit avec sa majuscule quand il est seul sur sa ligne.
 X.beau=s=>s?s[0].toUpperCase()+s.slice(1):s
 // ---- Les compteurs propres : ils écoutent, sans rien changer au combat -------------------------------------------------------------------------------------------------
 let duel=null
 listeners.push((name,e)=>{
  if(name==='round'){duel={de:t,coups:{},dernier:'',perdu:0};return}
  if(name==='hit'){
   if(!duel)return;if(e.p===a){duel.perdu+=e.points||0;return}if(e.q&&e.q!==a)return
   const k=e.kind==='hit'?a.weapon:e.kind;duel.dernier=k;if(e.kind==='barrel')plus('tonneau');else if(e.kind==='hit'){const s=a.weapon;X.etat.armes[s]=min(1e6,(X.etat.armes[s]||0)+1)}
   const p=floor(e.points||0);if(p>(X.etat.beau?.points||0))X.etat.beau={points:p,arme:weaponStats[a.weapon]?a.weapon:'sword',sur:typeof presente==='object'?presente.nom(e.p):'',genre:String(e.kind||'').slice(0,12)}
  }else if(name==='parry'&&e.p===a)plus('parade');else if(name==='drop'&&e.p!==a&&e.loss>0&&duel)plus('chute');else if(name==='stall'&&(!e.p||e.p===a))plus('etal')
  else if(name==='end'&&duel){const D=duel;duel=null;X.etat.suite=(X.etat.suite+(e.draw?'=':e.win?'1':'0')).slice(-40);if(e.win){const T9=t-D.de;if(T9>3&&T9<30)plus('eclair');if(a.hp>0&&a.hp<=8)plus('cheveu');if(D.perdu<=0&&T9>3)plus('intact');if(lens.dusk>.5&&lens.night<.6)plus('soir');if(D.dernier in weaponStats)plus(D.dernier)}X.garder()}
  else if(name==='town'&&e.open)bientot=2.2;else if(name==='partie'||name==='ready')bientot=1.2;else if(name==='meuble'||name==='service'||name==='repas'||name==='room')bientot=min(bientot,1)
 })
 // En ville, un regard de temps en temps : on y achète, on y pêche, on y parle. Jamais pendant un combat.
 let bientot=3,x0=null,z0=null,sale=false,note=0
 listeners.push(name=>{if(name!=='draw'||!roam.active)return;if(a.ride&&!pastime&&x0!==null){const d=hypot(here.x-x0,here.z-z0);if(d<1.2&&d>0){plus('galop',d);sale=true}}x0=here.x;z0=here.z;if(poche12()>C('or'))X.etat.c.or=poche12()
  bientot-=1/60;if(bientot>0||sheet||speech||pastime)return;bientot=2.5;X.verifier();if(sale&&(note-=2.5)<=0){note=20;sale=false;X.garder()}})
 {const paie=payday;payday=e=>{const avait=contract,g=paie(e);try{if(g&&avait&&!contract)plus('contrat')}catch{}return g}}
 // Le titre porté passe devant celui que le jeu donnait tout seul : présentation, visite, tournoi le lisent au même endroit.
 if(typeof presente==='object'){const seul=presente.monTitre;X.titreSeul=seul;presente.monTitre=()=>X.beau(X.titre())||seul()}
 partie.volet('exploits',v=>{X.etat=lire(v);vu12=-1;if(typeof monument12==='object')monument12.relire?.();bientot=1.2},()=>X.etat);if(typeof visite==='object')visite.sujets.add('exploits')
 // Pour l'essai (essai.js) : « tout donner » donne aussi les hauts faits.
 if(typeof banc10==='object')banc10.suites.push(()=>{X.etat.acquis=Object.keys(X.faits);vu12=-1;X.garder();signal('exploit',{neufs:[]})})
}
//@@ piedestal.js
'use strict'
// Le piédestal. La statue du joueur sur la Grande Place, à droite du perron de l'hôtel de ville (le Grand Livre est à gauche) : son socle, sa plaque, ses lanternes, ses bouquets, et ce que l'on garde d'elle.
// Dix hauts faits la dressent en pierre ; trente la coulent en bronze ; soixante la dorent. Avant, un bloc attend, d'où sort à peine un heaume.
//   monument12.etat                 { pose, look, matiere, fleurs, vue } : relu avec méfiance, gardé avec les hauts faits (exploits.js)
//   monument12.rang()               0 le bloc, 1 la pierre, 2 le bronze, 3 le bronze doré
//   monument12.refaire({pose,…})    change ce que l'on veut et retaille ; sans rien : à ton image d'aujourd'hui
//   monument12.ouvrir()             le panneau : la pose, la matière, les fleurs
//   monument12.vue                  d'où elle se regarde le mieux : plein sud, entre l'estrade et le sapin de l'hiver
const monument12={x:4.7,z:80,h:.30,vue:PI,ech:1.35,seuils:[10,30,60],matieres:['pierre','bronze','dore'],noms:{pierre:'La pierre',bronze:'Le bronze',dore:'Le bronze doré'},W:1.10,D:1.22,etat:null,bati:null,perches:[],loin:18}
{
 const U=monument12,E=effigie12,G9=grain,pale=0xf0dfbf,sable=0xdcc49c,brun=0xc3a67e,creme=0xf8eedc
 // ---- Le tailleur de pierre : un socle à pans coupés, des moulures qui en font le tour --------------------------------------------------------
 // Un contour : le rectangle aux angles abattus, débordé de e. De face vers la gauche ; huit côtés.
 const contour=(W,D,c,e=0)=>{const w=W+e,d=D+e,k=c+e*.586;return [[w-k,-d],[k-w,-d],[-w,k-d],[-w,d-k],[k-w,d],[w-k,d],[w,d-k],[w,k-d]]}
 const arc=(e,y,r,a0,a1,n=5)=>Array.from({length:n+1},(_,i)=>{const h=mix(a0,a1,i/n);return [e+r*cos(h),y+r*sin(h)]}),tore=(e,y,r,n=6)=>arc(e,y,r,-PI/2,PI/2,n)
 // P : le profil, [débord, hauteur] de bas en haut. Une arête reste vive là où il tourne franchement.
 function moulure(M,W,D,c,P,ton,couche=G9.statue,{k=()=>1}={}){
  const n=P.length,S=[];for(let r=0;r<n-1;r++){const x=P[r+1][0]-P[r][0],y=P[r+1][1]-P[r][1],l=hypot(x,y)||1e-6;S.push([y/l,-x/l,l])}
  const nor=(r,q)=>{const a9=S[r],b9=S[q];if(!b9||a9[0]*b9[0]+a9[1]*b9[1]<.62)return a9;const x=a9[0]+b9[0],y=a9[1]+b9[1],l=hypot(x,y)||1;return [x/l,y/l]},C=P.map(([e])=>contour(W,D,c,e)),mur=couche===G9.pierre||couche===G9.dalle
  for(let i=0;i<8;i++){const j=(i+1)%8,A=C[0][i],B=C[0][j],tx=B[0]-A[0],tz=B[1]-A[1],L=hypot(tx,tz),nx=-tz/L,nz=tx/L;M.color(ton);let v=0
   for(let r=0;r<n-1;r++){if(S[r][2]<1e-5)continue;if(mur)M.mesure(L/2,S[r][2]/2);const lo=nor(r,r-1),hi=nor(r,r+1),q=M.n;[C[r][i],C[r][j],C[r+1][j],C[r+1][i]].forEach((o,h)=>{const N=h<2?lo:hi,u=((o[0]-A[0])*tx+(o[1]-A[1])*tz)/L-L/2,y=P[h<2?r:r+1][1];M.vert(o[0],y,o[1],nx*N[0],N[1],nz*N[0],u,mur?(h<2?-.5:.5)*S[r][2]:v+(h<2?0:S[r][2]),couche,0,0,k(y))});M.quad(q,q+1,q+2,q+3);v+=S[r][2]}M.demi=0}}
 const dessus=(M,W,D,c,e,y,ton,couche=G9.dalle)=>{const C=contour(W,D,c,e);M.color(ton);const m=M.vert(0,y,0,0,1,0,0,0,couche);C.forEach(([x,z])=>M.vert(x,y,z,0,1,0,x,z,couche));for(let i=0;i<8;i++)M.tri(m,m+1+i,m+1+(i+1)%8)}
 // Une face du socle, dessinée comme une façade : le mur en z=0, le dehors vers -z. 0 devant, 1 à sa droite… puis les quatre pans coupés.
 const faces=(M,W,D,c,k,fn)=>{const L=[[0,-D,0],[-W,0,PI/2],[0,D,PI],[W,0,-PI/2],[-W+c/2,-D+c/2,PI/4],[-W+c/2,D-c/2,PI*3/4],[W-c/2,D-c/2,-PI*3/4],[W-c/2,-D+c/2,-PI/4]][k];M.at(L[0],0,L[1],L[2],fn);return M}
 const cadre=(M,w,h,y,e,t9,ton)=>{const l=G9.statue;for(const s of [-1,1]){M.box(s*(w/2-e/2),y,-t9/2,e,h,t9,ton,l,{skip:'b'});M.box(0,y+s*(h/2-e/2),-t9/2,w-e*2,e,t9,ton,l,{skip:'blr'})}}
 // Les hauteurs du socle, selon le rang : du sol au dé, du dé à la corniche, puis le dessus.
 const niveaux12=[null,{pas:.30,bas:.44,de:.72,H:1.36},{pas:.34,bas:.54,de:.88,H:1.66},{pas:.38,bas:.60,de:1.00,H:1.90}];U.niveaux=niveaux12
 function maconner(M,r){
  const {W,D}=U,c=.30,N=niveaux12[r],{pas,bas,de,H}=N,y1=bas+de,ombre=y=>mix(.72,1,ease(y/.35)),pierre=G9.pierre,fin=G9.statue
  // Deux marches usées, puis la base : un tore, un listel, une gorge.
  const q=pas/2;moulure(M,W,D,c,[[.50,-.10],[.50,q-.022],[.478,q]],brun,pierre,{k:ombre});dessus(M,W,D,c,.478,q,brun);moulure(M,W,D,c,[[.28,q],[.28,pas-.022],[.258,pas]],sable,pierre);dessus(M,W,D,c,.258,pas,sable)
  const h=bas-pas;moulure(M,W,D,c,[[.15,pas],[.15,pas+h*.34],...tore(.135,pas+h*.52,h*.17),[.105,pas+h*.72],...arc(.105,bas,h*.26,-PI/2,-PI,4).map(([e,y])=>[e,y]),[-.0,bas]],pale,fin)
  // Le dé : de vraies pierres de taille ; au dernier rang, du marbre veiné entre des montants clairs.
  moulure(M,W,D,c,[[0,bas-.002],[0,y1]],r>2?creme:pale,pierre)
  // La corniche : gorge, denticules, larmier, doucine, puis la tablette.
  const g=H-y1;moulure(M,W,D,c,[[0,y1-.004],[.022,y1-.004],[.022,y1+g*.10],...arc(.022+g*.30,y1+g*.10,g*.30,PI,PI/2,5),[.165,y1+g*.42],[.165,y1+g*.62],[.185,y1+g*.64],...arc(.185,y1+g*.80,g*.14,-PI/2,PI/2,5),[.12,H]],pale,fin);dessus(M,W,D,c,.121,H,pale)
  if(r>1){const Z=contour(W,D,c,.05);for(let i=0;i<8;i++){const A=Z[i],B=Z[(i+1)%8],L=hypot(B[0]-A[0],B[1]-A[1]),n=Math.round(L/.145),ry=[0,PI/4,PI/2,PI*3/4,PI,-PI*3/4,-PI/2,-PI/4][i];for(let j=0;j<n;j++){const u=(j+.5)/n;M.box(mix(A[0],B[0],u),y1+g*.27,mix(A[1],B[1],u),.074,g*.24,.13,creme,fin,{ry,skip:'tb'})}}}
  // Les quatre faces : un panneau encadré. Les pans coupés : un pilastre, sa base et son chapiteau.
  for(let k=0;k<4;k++)faces(M,W,D,c,k,()=>{const w=(k%2?D:W)*2-c*2-.10,h9=de-.13,y=bas+de/2;if(r>2)M.box(0,y,-.006,w-.09,h9-.09,.012,[0x9c5a4c,0x5d7365,0x9c5a4c,0x5d7365][k],fin,{skip:'btulr'});cadre(M,w,h9,y,.055,r>1?.034:.022,creme);if(r>2)cadre(M,w-.15,h9-.15,y,.020,.022,0xf5c14e)})
  if(r>1)for(let k=4;k<8;k++)faces(M,W,D,c,k,()=>{const w=.29,y=bas+de/2;M.box(0,y,-.030,w,de,.062,creme,fin,{skip:'btu'});for(const s of [-1,1])M.box(s*.062,y,-.064,.030,de*.66,.012,brun,fin,{skip:'b'});M.box(0,bas+.035,-.044,w+.05,.070,.090,creme,fin,{skip:'bu'});M.box(0,bas+.090,-.038,w+.03,.040,.078,pale,fin,{skip:'b'});M.box(0,y1-.045,-.044,w+.05,.090,.090,creme,fin,{skip:'bt'});M.lathe(0,y1-.105,-.040,[[.030,-w/2],[.036,0],[.030,w/2]],pale,fin,9,{rz:PI/2})})
  // Le pavage autour : une couronne de dalles claires, à fleur.
  M.lathe(0,0,0,[[2.30,.004],[2.285,.020],[1.60,.024],[1.0,.024]],pale,G9.dalle,40,{fade:.8});for(let i=0;i<8;i++){const a9=tau*(i+.5)/8;M.box(1.98*sin(a9),.024,1.98*cos(a9),.20,.012,.20,r>2?0xf5c14e:brun,fin,{ry:a9+PI/4,skip:'u'})}
  return N}
 // Deux lanternes au pied, devant : leur flamme lèche la statue, la nuit.
 const feux=[[1.42,-1.54],[-1.42,-1.54]]
 const lanterne=(M,x,z)=>{const n=lamps.length;M.at(x,0,z,0,()=>{M.lathe(0,0,0,[[.17,0],[.17,.06],[.13,.09],[.075,.12],[.060,.19],[.075,.24],[.075,.27]],pale,G9.statue,14);craft.lampBody(M,0,.42,0,.86)});lamps.length=n} // sa lueur est posée à sa vraie place, plus bas : celle-ci, comptée depuis le socle, brillait au milieu de la place
 // Un bouquet posé sur la marche : la ville t'aime bien.
 const tons=[[0xff8fa6,0xffffff],[0xf6d04a,0xffffff],[0xb48ae8,0xf7c6d8],[0xff6a4d,0xf6d04a],[0x7cb6f2,0xffffff]]
 function bouquet(M,x,y,z,ry,g){const [c1,c2]=tons[g%5],r=dice(g*7+3);M.at(x,y,z,ry,()=>{for(let i=0;i<9;i++){const a9=i*2.4,q=.035+.012*i,X=q*sin(a9),Z=-.05-q*cos(a9)*.8,h=.15+.05*r();M.sheet([[X*.3-.006,.012,Z*.2,0,.6],[X*.3+.006,.012,Z*.2,0,.6],[X+.004,h,Z,.006],[X-.004,h,Z,.006]],0x6f9e46,0);M.ball(X,h+.012,Z,.034,.026,.034,i%3?c1:c2,0,6,{sway:.006});M.ball(X,h+.034,Z,.013,.009,.013,0xf6c33c,0,4,{sway:.006})}for(let i=0;i<5;i++){const a9=i*1.26+.4;M.sheet([[0,.02,-.03,0,.6],[.05*sin(a9)+.02,.09,-.05-.05*cos(a9),0,.9],[.13*sin(a9),.13,-.05-.13*cos(a9),.006],[.05*sin(a9)-.02,.09,-.05-.05*cos(a9),0,.9]],0x5f8f3f,0)}M.lathe(0,.052,-.030,[[.032,-.02],[.036,0],[.032,.02]],[0xc9402f,0x2f62c9,0xf5c14e][g%3],G9.toile,8)})}
 const bouquets=[[-.52,-1.60],[.50,-1.62],[-.86,-1.58],[.84,-1.56],[-.18,-1.64],[.18,-1.63],[-1.46,-.55],[1.46,-.50],[-1.46,.10],[1.46,.16],[-1.46,.62],[1.46,.66]]
 // ---- Le bloc qui attend : la pierre brute, l'échelle, les outils ------------------------------------------------------------------------------------
 function attendre(M){
  const {W,D}=U,c=.30;moulure(M,W,D,c,[[.50,-.10],[.50,.128],[.478,.15]],brun,G9.pierre,{k:y=>mix(.72,1,ease(y/.35))});dessus(M,W,D,c,.478,.15,brun);moulure(M,W,D,c,[[.28,.15],[.28,.278],[.258,.30]],sable,G9.pierre);dessus(M,W,D,c,.258,.30,sable)
  M.lathe(0,0,0,[[2.30,.004],[2.285,.020],[1.60,.024],[1.0,.024]],pale,G9.dalle,40,{fade:.8})
  const bois=0xa9764a,b=G9.bois,X=1.14,Z=1.12;for(const s of [-1,1])for(const f of [-1,1])M.box(s*X,1.14,f*Z,.075,1.70,.075,bois,b,{rz:s*.035});for(const s of [-1,1]){M.box(s*(X-.02),1.46,0,.06,.065,Z*2+.34,bois,b);M.box(s*(X-.02),.72,0,.05,.055,Z*2+.20,bois,b)}for(const f of [-1,1])M.box(0,1.53,f*(Z+.06),X*2+.40,.065,.06,bois,b);M.box(0,1.60,Z-.10,X*2+.30,.035,.26,0xb98a58,b);M.box(0,1.60,Z+.18,X*2+.22,.035,.24,0xc09463,b)
  // Des cordes aux nœuds, un chiffon oublié.
  for(const s of [-1,1])for(const f of [-1,1])M.lathe(s*(X-.03),1.44,f*(Z+.02),[[.066,-.05],[.074,-.02],[.066,.01],[.075,.04],[.066,.07]],0xd9c08a,G9.toile,8);M.sheet([[-.52,1.57,-Z-.10],[-.20,1.57,-Z-.10],[-.24,1.18,-Z-.13,.02],[-.44,1.24,-Z-.13,.02]],0xf3ead6,G9.toile)
  M.at(-1.17,.17,.30,-PI/2,()=>{for(const s of [-1,1])M.box(s*.17,.92,.14,.05,1.92,.05,bois,b,{rx:-.17});for(let i=0;i<6;i++)M.box(0,.25+i*.28,.24-i*.047,.34,.035,.035,0xc09463,b)},{})
  // Maillet, ciseaux, éclats.
  M.at(.72,.30,-1.20,.7,()=>{M.cyl(0,.055,0,.055,.055,.15,0x8a5a34,b,10,{rz:PI/2});M.cyl(0,.05,.14,.016,.018,.22,0xb98a58,b,7,{rx:PI/2});for(const s of [-1,1])M.at(.17+s*.035,.018,.06,s*.3,()=>{M.cyl(0,0,0,.012,.012,.17,0x55505a,0,6,{rx:PI/2});M.box(0,0,-.10,.026,.008,.05,0x9fb2cc,0)})});const r=dice(5);for(let i=0;i<22;i++){const a9=r(tau),q=1.05+r(.75);M.box(q*sin(a9)*1.0,.035+(q<1.35?.27:0),q*cos(a9)*1.1,.03+r(.07),.03+r(.03),.03+r(.06),pale,0,{ry:r(3),rx:r(1)})}}
 // ---- Les ornements de métal : même coulée que la statue ------------------------------------------------------------------------------------------------------
 // Une feuille de laurier, couchée contre le mur : de la tige à la pointe, un pli au milieu.
 const feuille=(M,x,y,z,a9,l,w,role=hue.brass)=>M.at(x,y,z,0,()=>M.patch((u,v)=>{const s=w*sin(PI*v**.85)**.8*(u*2-1),b=.018+.030*sin(PI*v)-abs(u*2-1)*.012;return [s,v*l,-b,.82+.3*v]},2,3,role,{out:[0,l/2,.2]}),{rz:a9})
 // Un feston entre deux clous : feuilles tournées vers les bouts, baies, ruban.
 function feston(M,x0,x1,y,creux,z=-.012){const n=15,P=u=>[mix(x0,x1,u),y-creux*4*u*(1-u)];for(let i=0;i<=n;i++){const u=i/n,[x,Y]=P(u),[p,q]=P(min(1,u+.02)),[o,m]=P(max(0,u-.02)),t9=atan2(q-m,p-o),s=u<.5?1:-1,l=.095+.035*sin(PI*u);for(const [d,k] of [[.62,1],[-.62,1],[0,1.15]])feuille(M,x,Y,z-(d?0:.012),t9-PI/2+(s>0?0:PI)+d,l*k,.026);if(i%2)M.ball(x,Y,z-.040,.017,.017,.017,hue.gold,0,6)}for(const [x,s] of [[x0,-1],[x1,1]]){M.ball(x,y,z-.030,.036,.036,.030,hue.gold,0,9);for(const d of [-.30,.22])M.patch((u,v)=>[(u-.5)*(.030+.045*v)+sin(v*3.4+d*4)*.020+d*v*.25,-v*.30,-.016-.014*sin(v*7)],2,7,hue.brass,{out:[0,-.15,.3]})}}
 // Un mufle de lion et son anneau, pour les pans coupés.
 const mufle=(M,y,k=1)=>M.at(0,y,-.066,0,()=>{for(let i=0;i<13;i++)feuille(M,0,0,.004,tau*i/13+.12,.150,.034,hue.brass);for(let i=0;i<11;i++)feuille(M,0,.004,-.014,tau*i/11,.112,.028,hue.brass);M.ball(0,.004,-.030,.074,.080,.055,hue.gold,0,10);M.ball(0,-.026,-.078,.042,.034,.034,hue.gold,0,7);M.ball(0,-.010,-.108,.018,.012,.012,hue.brass,0,5);for(const s of [-1,1]){M.ball(s*.030,.026,-.074,.011,.010,.010,hue.ink,0,5);M.ball(s*.028,.042,-.068,.024,.009,.014,hue.gold,0,5);M.ball(s*.058,.056,-.024,.020,.024,.014,hue.gold,0,6)}M.lathe(0,-.105,-.070,Array.from({length:9},(_,i)=>{const a9=tau*i/8;return [.056+.010*cos(a9),.010*sin(a9)]}),hue.brass,0,16,{rx:PI/2})},{s:k})
 // La plaque : un cadre mouluré, quatre rosettes ; le texte est du relief, dans la même image que la broderie de la cape.
 const plaque={w:1.18,h:.59}
 function encadrer(M,w,h,y,r){M.box(0,y,-.020,w+.10,h+.10,.040,hue.trim,0,{skip:'b'});const e=.040,P9=Array.from({length:7},(_,i)=>{const a9=PI*i/6;return [-cos(a9)*e/2,-.040-sin(a9)*.022]});for(const [X,Y,L,rz] of [[0,h/2+.024,w+.09,0],[0,-h/2-.024,w+.09,0],[-w/2-.024,0,h+.09,PI/2],[w/2+.024,0,h+.09,PI/2]])M.at(X,y+Y,0,0,()=>M.patch((u,v)=>[(u-.5)*L,P9[Math.round(v*6)][0],P9[Math.round(v*6)][1]],1,6,hue.gold,{out:[0,0,.1]}),{rz});for(const s of [-1,1])for(const f of [-1,1]){const x=s*(w/2+.024),Y=y+f*(h/2+.024);for(let i=0;i<6;i++)feuille(M,x,Y,-.050,tau*i/6,.046,.017,hue.gold);M.ball(x,Y,-.072,.016,.016,.012,hue.bright,0,7)}
  if(r>1)for(const s of [-1,1])for(let i=0;i<9;i++){const u=i/8,x=s*(.04+u*.50),Y=y-h/2-.055-.07*sin(u*1.5)+.10*u*u;for(const d of [.55,-.55])feuille(M,x,Y,-.004,s*-(PI/2-.25-u*.35)+d,.082,.023)}}
 const texte12=()=>{const {w,h}=plaque,g=new T.BufferGeometry(),n=[0,0,-1];g.setAttribute('position',new T.Float32BufferAttribute([w/2,-h/2,0,-w/2,-h/2,0,-w/2,h/2,0,w/2,h/2,0],3));g.setAttribute('normal',new T.Float32BufferAttribute([...n,...n,...n,...n],3));g.setAttribute('dye',new T.Float32BufferAttribute([4,1,0,4,1,0,4,1,0,4,1,0],3));g.setAttribute('uv',new T.Float32BufferAttribute([0,1,1,1,1,0,0,0],2));g.setIndex([0,1,2,0,2,3]);return g}
 const casques=new Map() // les quatre petits heaumes des coins, allégés une fois pour toutes
 // Tout ce qui est de métal sur le socle, dans le repère du monument, ramené à l'échelle de la statue.
 function orner(C,r,look,n){
  const {W,D}=U,c=.30,N=niveaux12[r],k=1/U.ech,S=new T.Matrix4().makeScale(k,k,k).setPosition(0,-N.H*k-.285,0),y=N.bas+N.de/2,met=r>2?2:1,f0=fineness;fineness=n>1?.55:.9
  try{const M=new Smith();faces(M,W,D,c,0,()=>encadrer(M,plaque.w,plaque.h,y,r));if(r>1&&n<2)for(const q of [1,2,3])faces(M,W,D,c,q,()=>feston(M,-.62,.62,y+N.de*.30,.20));if(r>1)for(let q=4;q<8;q++)faces(M,W,D,c,q,()=>mufle(M,y+N.de*.16,.92));if(r>2){for(let i=0;i<60;i++){const a9=tau*i/60,x=(W-.16)*sin(a9),z=-(D-.14)*cos(a9);M.at(x,N.H+.012,z,-a9+PI/2,()=>{for(const s of [-1,1])M.at(0,.012,0,0,()=>feuille(M,0,0,0,0,.115,.028,hue.brass),{rx:-1.15,rz:s*.5});if(i%3===0)M.ball(0,.030,.02,.018,.018,.018,hue.gold,0,6)})}}
   C.pose(M.suitGeometry(),S,{matiere:met});const T9=texte12();C.pose(T9,S.clone().multiply(new T.Matrix4().makeTranslation(0,y,-D-.0415)),{uv:T9.attributes.uv,plaque:true,matiere:met})
   // Ton écu, sur les deux flancs : de la même main que celui que tu portes.
   const ec=E.formes.ecu(look.ecu,look.blason,2);for(const s of [-1,1])C.pose(ec,S.clone().multiply(new T.Matrix4().makeRotationY(-s*PI/2).setPosition(s*(W+.045),y-.02,0)).multiply(new T.Matrix4().makeScale(.62,.62,.62)),{matiere:r>1?met:3})
   if(r>2)['bec','droit','rond','barbute'].forEach((q,i)=>{const a9=[-1,1,1,-1][i],b9=[-1,-1,1,1][i],g=casques.get(q)||stock('heaume-'+q,()=>forgeHead(q),2),x=a9*(W+.13),z=b9*(D+.13);C.pose(g,S.clone().multiply(new T.Matrix4().makeRotationY(atan2(-x,-z)).setPosition(x,N.pas+.155,z)).multiply(new T.Matrix4().makeScale(.40,.40,.40)),{matiere:2})})
  }finally{fineness=f0}}
 U.outils={moulure,dessus,faces,maconner,attendre,orner,bouquet,lanterne,bouquets,feux,plaque}
 // ---- Ce que l'on garde -----------------------------------------------------------------------------------------------------------------------------------------
 const nombre=x=>Number.isFinite(+x)?max(0,floor(+x)):0
 U.propre=o=>{o=o&&typeof o==='object'&&!Array.isArray(o)?o:{};let look=null;if(o.look&&typeof o.look==='object'){look={};for(const k in starter)look[k]=wares[k]?.items[o.look[k]]?o.look[k]:starter[k];const b=o.look.blason;look.blason=typeof b==='string'&&(blasons[b]||/^mien[123](\.|$)/.test(b))?b:'croix'} // le blason n'est pas dans « starter » ; un emblème brodé se lit parfois avant les tiroirs
  return {pose:E.poses[o.pose]?o.pose:'ciel',look,matiere:U.matieres.includes(o.matiere)?o.matiere:null,fleurs:min(bouquets.length,nombre(o.fleurs)),vue:min(3,nombre(o.vue)),...(Number.isFinite(+o.gerbe)?{gerbe:nombre(o.gerbe)}:{})}}
 U.etat=U.propre(null)
 const compte=()=>typeof exploits12==='object'?exploits12.nombre():0,garder=()=>{if(typeof exploits12==='object')exploits12.garder()}
 U.rang=()=>{const n=compte();return U.seuils.reduce((r,q)=>r+ +(n>=q),0)}
 // La matière portée : celle que l'on a choisie, sinon la plus belle que l'on ait gagnée. Le socle suit la matière.
 U.niveau=()=>{const r=U.rang(),i=U.matieres.indexOf(U.etat.matiere);return i>=0?min(r,i+1):r}
 // Un emblème retouché depuis change de clef : la statue montre sa dernière version.
 const image12=l=>{const b=armorial12.juste(l.blason)||(blasons[l.blason]?l.blason:'croix');return b===l.blason?l:{...l,blason:b}}
 U.image=()=>U.etat.look?image12(U.etat.look):(typeof visite==='object'&&visite.active&&visite.hote?.look?{...starter,...visite.hote.look}:myLook())
 // ---- L'ouvrage ---------------------------------------------------------------------------------------------------------------------------------------------------
 let g=null,socle=null,du=true,commande=0,fait='',loin12=false
 const titre12=()=>{const T9=typeof exploits12==='object'?exploits12.beau(exploits12.titre()):'';return T9||(chezAutre()?visite.titre:typeof presente==='object'?presente.monTitre():'')};U.titre=()=>titre12()||''
 const chezAutre=()=>typeof visite==='object'&&visite.active&&visite.hote,nom12=()=>knightName(chezAutre()?visite.hote.name:purse.name)
 // Trois choses changent séparément : les formes (longues à tailler), les bouquets du socle, et ce qui est écrit sur la plaque.
 const signe=()=>[U.niveau(),U.niveau()?U.etat.pose:'',JSON.stringify(U.image())].join('|'),ecrit=()=>[nom12(),U.titre(),U.etat.look?.blason||'',U.rang()?'':compte()].join('|');let ecrit12='',fleurs12=-1
 const mesh=(k,G)=>{let m=U[k];if(m){m.geometry.dispose();m.geometry=G}else{m=U[k]=new T.Mesh(G,E.matiere());m.castShadow=m.receiveShadow=!R.software;m.userData={q:'coeur',scenery:true};g.add(m)}return m}
 function* batir(n){
  const r=U.niveau(),sg=signe();let F=null
  if(r){const N=niveaux12[r],look={...starter,...U.image()};yield
   if(r>2&&typeof alleger11==='function')for(const q of ['bec','droit','rond','barbute'])if(!casques.has(q))casques.set(q,yield* alleger11(stock('heaume-'+q,()=>forgeHead(q),2),720))
   F=yield* E.fondre({pose:U.etat.pose,look,orner:(C,q,l)=>orner(C,r,l,q)});if(n!==commande)return jeter(F)
   E.patine(U.matieres[r-1],{motif:wares.armure.items[look.armure]?.motif||0});U.haut=N.H;U.taille=N.H+(.285+F.haut)*U.ech}
  else{const look={...starter,...myLook()},k=1/U.ech,W=U.W,D=U.D,G=yield* E.couler(C=>{const m=new Smith();E.tailler.brut(m,{w:1.66*k,h:1.13,d:1.58*k});C.pose(m.suitGeometry(),new T.Matrix4());C.pose(E.formes.heaume(look.heaume,2),new T.Matrix4().makeRotationFromEuler(new T.Euler(.10,-.18,.06)).setPosition(.02,1.235,-.05));const e=new Smith();e.box(0,0,-.012,.62,.30,.026,hue.trim,0,{skip:'b'});const P=new T.Matrix4().setPosition(0,.52,-.79*k-.045);C.pose(e.suitGeometry(),P,{matiere:1});const t9=texte12();C.pose(t9,P.clone().multiply(new T.Matrix4().makeScale(.49,.44,1).setPosition(0,0,-.027)),{uv:t9.attributes.uv,plaque:true,matiere:1})});if(n!==commande)return G.dispose()
   E.patine('pierre',{age:.35});F={pres:G,loin:null};U.haut=.30;U.taille=2.3}
  const m=mesh('pres',F.pres),l=mesh('fin',F.loin||F.pres.clone());for(const q of [m,l]){q.scale.setScalar(U.ech);q.position.y=U.haut+(r?.285*U.ech:.004)}yield
  asseoir(r);fait=sg;U.bati=r;graver();percher(r,F.pres);loin12=null;hudKey='';couvrir(r)}
 // Le socle seul : quelques millièmes de seconde, d'un trait.
 function asseoir(r){const M=new Mason();if(r){const N=maconner(M,r);for(let i=0;i<U.etat.fleurs;i++){const [x,z]=bouquets[i];bouquet(M,x,N.pas/2+.002,z,atan2(-x,-z)+PI+(i%2?.3:-.3),i)}}else attendre(M);for(const [x,z] of feux)lanterne(M,x,z);if(socle){socle.geometry.dispose();socle.removeFromParent()}socle=M.build(g);socle.userData.q='coeur';fleurs12=U.etat.fleurs}
 const jeter=F=>{F.pres.dispose();F.loin.dispose()}
 // Le nom et le titre, en relief sur la plaque. On repeint quand la belle écriture est arrivée.
 function graver(){
  ecrit12=ecrit()
  if(R.software||typeof document.createElement!=='function'||typeof HTMLCanvasElement!=='function')return
  const k=document.createElement('canvas'),q=k.getContext('2d',{willReadFrequently:true});k.width=1024;k.height=512
  const peindre=()=>{q.fillStyle='#000';q.fillRect(0,0,1024,512);q.fillStyle=q.strokeStyle='#fff';q.textAlign='center';q.textBaseline='middle';const ligne=(s,y,h,w=930,g9='700')=>{do{q.font=g9+' '+h+'px Almendra,Georgia,serif';h-=3}while(h>20&&q.measureText(s).width>w);q.fillText(s,512,y)}
   if(U.bati){ligne(nom12(),196,132);const s=U.titre?.()||'';if(s)ligne(s,304,74,880);q.lineWidth=4;for(const f of [-1,1]){q.beginPath();q.moveTo(512+f*34,372);q.lineTo(512+f*330,372);q.stroke();q.beginPath();q.arc(512+f*344,372,7,0,tau);q.fill()}q.save();q.translate(512,372);q.rotate(PI/4);q.fillRect(-11,-11,22,22);q.restore();ligne(U.devise(),430,46,900)
    if(typeof reveils==='object'&&reveils.embleme)try{reveils.embleme(q,(U.image().blason)||'croix',512,76,50);q.fill('evenodd')}catch{}for(const f of [-1,1])for(let i=0;i<9;i++){const u=i/8,x=512+f*(84+u*200),y=92-26*sin(u*2.2);for(const d of [-1,1]){q.save();q.translate(x,y);q.rotate(f*(-.15-u*.35)+d*.75*f);q.beginPath();q.ellipse(f*15,0,17,6.5,0,0,tau);q.fill();q.restore()}}}
   else{const n=compte(),v=U.seuils[0]-n;ligne('Place à prendre',190,120);ligne(n?'Encore '+v+(v>1?' hauts faits':' haut fait'):'Dix hauts faits, et quelqu’un en sort',330,64,900)}
   const I=q.getImageData(0,0,1024,512).data,L=new Uint8Array(1024*512);for(let i=0;i<L.length;i++)L[i]=I[i*4];E.graver(L)}
  peindre();const f=document.fonts;if(f?.check&&!f.check('700 60px Almendra'))f.load('700 60px Almendra').then(peindre).catch(()=>{})}
 U.devises=['La ville lui doit beaucoup','Le boulanger lui doit une brioche','Ne craint ni les coups, ni les sardines','Heaumebourg, qui dort mieux depuis','Les tonneaux s’en souviennent'];U.devise=()=>{const n=chezAutre()?visite.hote.name:purse.name;return U.devises[(n[0]*3+n[1])%U.devises.length]}
 // Les pigeons : le sommet du heaume, une épaule, la corniche. Chaque hauteur est relevée sur la vraie forme.
 function percher(r,G){
  for(const p of U.perches){const i=perchoirs.indexOf(p);if(i>=0)perchoirs.splice(i,1)}U.perches=[];const P=G.attributes.position.array,haut=(x,z,q)=>{let y=-9;for(let i=0;i<P.length;i+=3)if(abs(P[i]-x)<q&&abs(P[i+2]-z)<q)y=max(y,P[i+1]);return y},c=cos(U.h),s=sin(U.h),met=(x,y,z,h)=>{const p=[U.x+c*x+s*z,y,U.z-s*x+c*z,h];U.perches.push(p);perchoirs.push(p)},b9=U.haut+(r?.285*U.ech:0)
  if(r){for(const [x,z,q] of [[0,0,.09],[.50,.02,.07],[-.50,.02,.07]]){const y=haut(x,z,q);if(y>.5)met(x*U.ech,b9+y*U.ech,z*U.ech,U.h+x)}for(const [x,z] of [[-U.W,-U.D],[U.W,-U.D],[U.W,U.D]])met(x*.93,U.haut,z*.93,U.h+(x<0?1:-1))}else met(0,b9+haut(0,0,.1)*U.ech,0,U.h)}
 // On retaille quand quelque chose a changé, et que toutes les formes sont là.
 U.redresser=()=>{du=true};U.pret=()=>fait===signe()
 const veiller=()=>{if(!g||!du)return;if(fait===signe()){du=false;if(U.pres){if(fleurs12!==U.etat.fleurs)asseoir(U.bati);if(ecrit12!==ecrit())graver()}return}if(U.niveau()&&!U.etat.look&&!(typeof visite==='object'&&visite.active)){U.etat.look=myLook();garder()}const l={...starter,...U.image()};if(!E.prete(l,U.niveau()?U.etat.pose:''))return;du=false;if(U.enCours===signe())return;const n=++commande,s=U.enCours=signe();etaler(function*(){try{yield* batir(n)}finally{if(U.enCours===s)U.enCours=null}}(),'statue du joueur')}
 quarter='coeur'
 works.push(()=>{g=U.g=group(town,U.x,0,U.z);g.rotation.y=U.h;g.userData.q='coeur';if(R.software)return;const c=cos(U.h),s=sin(U.h);for(const [x,z] of feux){const X=U.x+c*x+s*z,Z=U.z-s*x+c*z;lamps.push([X,.62,Z]);pools.push([X,Z,.62])}veiller()})
 solids.push({x:U.x,z:U.z,r:1.72,view:.7,tall:true})
 // Un cavalier passe entre l'estrade et elle : les pas dorés du plan aussi, sans faire le tour (gala.js pose ce carrefour).
 // Au pied des marches, un carrefour de plus : on rejoint Eudes et la porte sans revenir en arrière, et sans frôler les marches de la statue.
 if(typeof nodes==='object'&&nodes.cotene){nodes.cotene=[2.95,78.2];nodes.perron=[1.9,80.1];links.push(['cotene','perron'],['perron','nord'])}
 // La statue ferme le passage vers la terrasse de la taverne, et le panneau de la foire (champfoire.js) celui du banc : on y vient par la forge, en passant derrière le panneau.
 if(typeof nodes==='object'&&nodes.banc){const i=links.findIndex(l=>l[0]==='banc'&&l[1]==='ne');if(i>=0)links.splice(i,1);nodes.foire12=[9.9,73.3];nodes.banc=[10.6,75.2];nodes.terrasse=[7.3,78];links.push(['ne','foire12'],['foire12','banc'],['banc','terrasse'])}
 const devant=(d,x=0)=>[U.x-sin(U.h)*d+cos(U.h)*x,U.z-cos(U.h)*d-sin(U.h)*x]
 {const [x,z]=devant(2.62);U.porte={id:'statue12',name:'Ta statue',x,z,facing:U.h+PI,reach:1.9,open(){U.ouvrir()}};doors.push(U.porte)}
 // ---- L'œil : autour de la statue tant que le panneau est ouvert ------------------------------------------------------------------------------------------------------
 const Pm=V(),Pl=[V(),V()];let haut12=3
 const tourne=()=>sheet?.shop?.id==='statue12'||pastime?.kind==='statue12'
 listeners.push((name,e)=>{
  if(name==='partie'||name==='look'||name==='exploit'){du=true;return}
  if(name!=='view'||!g||roomNow)return
  if(!R.software)veiller()
  g.getWorldPosition(Pm);if(tourne()){const f=Math.tan(camera.fov*PI/360),tel=(innerWidth<=680&&innerHeight>innerWidth*.8),h=U.taille||5,serre=min(1,camera.aspect*(tel?1.25:.82)),d=(h*.56+.35)/f/serre*(U.zoom||1),y=h*.50,p=clamp(sheet?.pitch??.10,-.10,.9),yw=yaw;haut12=mix(haut12,y,.2)
   camera.position.set(Pm.x+sin(yw)*d*cos(p),Pm.y+haut12+d*sin(p)-h*.16,Pm.z+cos(yw)*d*cos(p));camera.lookAt(Pm.x,Pm.y+haut12,Pm.z);camera.updateMatrixWorld();if(!fingers.size){if(sheet){const e=angleDiff(yaw,gateAngle+U.vue);if(abs(e)>.24)U.sens=e>0?-1:1;U.pas=mix(U.pas||0,(U.sens||1)*.0013,.03);sheet.yaw=yaw+=U.pas}}else if(sheet){sheet.yaw=yaw;sheet.pitch=pitch}}
  const d=camera.position.distanceTo(Pm),l=d>U.loin+(loin12?-1:1);if(l!==loin12&&U.pres){loin12=l;U.pres.visible=!l;U.fin.visible=l}
  if(E.u&&E.u.uFonte){const n=airs.uGlow.value;E.u.uFonte.value.w=n;if(!U.places){U.places=true;feux.forEach(([x,z],i)=>{Pl[i].set(x,.95,z).applyMatrix4(g.matrixWorld);E.u.uFanal.value[i].set(Pl[i].x,Pl[i].y,Pl[i].z,2.1)})}}
 })
 // La carte graphique apprend la matière et le drap au menu : rien n'accroche à la première vue.
 if(typeof figurer12==='function')figurer12(()=>{const h=new T.Group(),M=new Smith();M.box(0,0,0,.01,.01,.01,hue.metal);const q=E.couler(C=>C.pose(M.suitGeometry(),new T.Matrix4()),{ombre:false});let s;while(!(s=q.next()).done);h.add(new T.Mesh(s.value,E.matiere()),new T.Mesh(new T.PlaneGeometry(.01,.01).setAttribute('color',new T.Float32BufferAttribute(new Array(12).fill(1),3)),new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide,transparent:true})));h.traverse(o=>{if(o.isMesh)o.castShadow=o.receiveShadow=true});return h})
 // ---- Le panneau ---------------------------------------------------------------------------------------------------------------------------------------------------------------
 wares.statue12={label:'Pose',items:{}};wares.matiere12={label:'Matière',items:{}};wares.fleurs12={label:'Fleurs',items:{}}
 U.ouvrir=()=>{
  const n=compte(),r=U.rang()
  if(typeof visite==='object'&&visite.active){speak('La statue de '+visite.prenom,r?'« '+(U.titre?.()||'')+' ». Les gens d’ici lui apportent des fleurs.':'Un bloc de pierre. Quelqu’un va en sortir, un jour.',[['Belle bête',hush]]);return}
  if(!r){const v=U.seuils[0]-n;speak('Le bloc du sculpteur',(n?'Tu as '+n+(n>1?' hauts faits':' haut fait')+'. ':'')+'À dix, la ville dresse ta statue ici même. '+(v>1?'Encore '+v+'.':'Encore un seul.'),[...(typeof livre12==='object'?[['Le Grand Livre',()=>{hush();livre12.ouvrir()}]]:[]),['J’y travaille',hush]]);return}
  openSheet({id:'statue12',name:'Ta statue',who:'Le sculpteur',tabs:['statue12','matiere12','fleurs12'],say:['Ne bouge plus.','Le menton un peu plus haut.','De ce côté, c’est ton bon profil.'][floor(rand()*3)],facing:U.h+PI,mine:true})
  if(sheet?.shop?.id==='statue12'){sheet.fixe='statue12';const w=gateAngle+U.vue+.10;yaw=w;sheet.yaw=w;sheet.pitch=.10;sheet.turn=gateAngle+U.h+PI}}
 U.refaire=(o={})=>{const E0=U.etat;if('pose' in o&&E.poses[o.pose])E0.pose=o.pose;if('matiere' in o)E0.matiere=o.matiere;if(!Object.keys(o).length||o.image)E0.look=myLook();else E0.look??=myLook();du=true;garder();voiler()}
 const later12=(f,ms)=>typeof setTimeout==='function'&&setTimeout(f,ms)
 const vignette=k=>{const s=make('i','swatch'),i=Object.keys(E.poses).indexOf(k);s.style.cssText=`background:url(statue-poses.webp?v=50) ${(i%5)*25}% ${floor(i/5)*50}%/500% 300%`;return s}
 const carte=(cls,vue,nom,etat,fait9)=>{const b=make('button','ware'+cls);b.type='button';b.append(vue,make('span','',nom),make('small','',etat));b.onclick=fait9;return b},pareil=()=>{const p=U.image(),q=myLook();return [...Object.keys(starter),'blason'].every(k=>p[k]===q[k])}
 const repeindre=()=>{const o=$('#sheetBody'),y=o.scrollTop;renderSheet();o.scrollTop=y}
 const bouton12=cta=>{cta.hidden=false;const p=pareil();cta.disabled=p;cta.textContent=p?'C’est bien toi':'Refaire à ton image d’aujourd’hui';cta.onclick=()=>{U.refaire({image:true});repeindre()}}
 panes.statue12=(body,cta)=>{body.className='grid';const L=Object.values(E.poses).filter(p=>!p.veut||p.veut());body.replaceChildren(...L.map(p=>{const on=p.cle===U.etat.pose,b=carte(' mine'+(on?' on':''),vignette(p.cle),p.nom,on?'En place':'',()=>{if(U.etat.pose!==p.cle){U.refaire({pose:p.cle});repeindre()}});b.setAttribute('aria-pressed',String(on));return b}));$('#sheetNote').textContent=E.poses[U.etat.pose].note;bouton12(cta)}
 panes.matiere12=(body,cta)=>{const r=U.rang(),v=U.niveau();body.className='grid';body.replaceChildren(...U.matieres.map((k,i)=>{const s=make('i','swatch');s.style.background=['radial-gradient(circle at 34% 28%,#fff4dc,#d9c3a2 46%,#8f7a5a)','radial-gradient(circle at 34% 28%,#ffcf94,#8a4a1e 44%,#2f1a10)','radial-gradient(circle at 34% 28%,#fff6cf,#f2b93c 44%,#7c4410)'][i];const ok=r>i,on=v===i+1,b=carte((ok?' mine':'')+(on?' on':''),s,U.noms[k],on?'En place':ok?'À toi':U.seuils[i]+' hauts faits',()=>{if(ok&&!on){U.refaire({matiere:k});repeindre()}});b.setAttribute('aria-pressed',String(on));b.disabled=!ok;return b}));const n=compte(),s=U.seuils[r];$('#sheetNote').textContent=s?'Tu as '+n+' hauts faits. À '+s+', '+U.noms[U.matieres[r]].toLowerCase()+'.':'Tu as '+n+' hauts faits. Plus beau, il n’y a pas.';bouton12(cta)}
 panes.fleurs12=(body,cta)=>{body.className='pane';const n=U.etat.fleurs;body.replaceChildren(make('p','',n?n+(n>1?' bouquets':' bouquet')+' au pied de ta statue. '+(n>=bouquets.length?'On ne voit plus la marche.':'Ils ne fanent pas. Personne ne sait pourquoi.'):'Rien encore. Les gens d’ici n’osent pas commencer.'));$('#sheetNote').textContent='Fleurir sa propre statue, c’est permis. On fait semblant de ne pas voir.';cta.hidden=false;cta.disabled=n>=bouquets.length;cta.textContent=n>=bouquets.length?'Toute la marche est fleurie':'Poser un bouquet';cta.onclick=()=>{U.etat.fleurs=min(bouquets.length,n+1);du=true;garder();foley(1500,500,.10,.08);renderSheet()}}
 // ---- Ce que l'on en dit -----------------------------------------------------------------------------------------------------------------------------------------------------
 // Qui passe devant, et t'a sous les yeux, lâche une phrase. Rarement : une statue que l'on commente sans cesse n'impressionne plus personne.
 const mots12=[
  ['Un bloc tout neuf. Ça sera qui, à ton avis ?','Le sculpteur cherche un modèle qui tient debout.','Il y a un heaume qui sort. Je te jure.','Pour l’instant, c’est surtout un caillou.'],
  ['Tiens, on dirait toi. En plus calme.','Au moins, celle-là ne piétine pas mes salades.','Le nez est ressemblant. Je crois.','Elle bouge, la nuit. Je l’ai vue.','Il manque une brioche dans la main.','Les pigeons l’ont adoptée. Ils sont difficiles, pourtant.','C’est toi, là-haut ? Descends, on va dîner.'],
  ['J’ai prêté deux chaudrons pour la fondre.','Quand il pleut, elle fait ploc. C’est joli.','Le bronze, ça garde la chaleur. Les chats le savent.','Ma soupe a un goût de bronze depuis. Je ne regrette rien.','On se donne rendez-vous à tes pieds, maintenant.'],
  ['On n’allume plus la lanterne, de ce côté.','Elle brille tant que le coq chante deux fois.','Les bateaux se guident sur ton cimier. Vrai de vrai.','Je lui dis bonjour le matin. À toi aussi, tiens.','Tu as un peu de poussière d’or, là.']]
 let bavard=9
 const commenter=d=>{bavard-=d;if(bavard>0||sheet||speech||pastime||typeof dire!=='function'||typeof visite==='object'&&visite.active)return;bavard=4;if(hypot(here.x-U.x,here.z-U.z)>13)return
  const L=folk.filter(n=>n.x>-60&&hypot(n.x-U.x,n.z-U.z)<8.5&&n.close<9&&!n.cause);if(!L.length)return;const n=L[floor(rand()*L.length)],M9=mots12[U.bati||0],m=M9[floor(rand()*M9.length)];if(m!==U.dit&&dire(n,m,3)){U.dit=m;bavard=26+rand()*30}}
 // Trois victoires, et quelqu'un vient poser un bouquet. On ne sait jamais qui.
 const fleurir=()=>{const E0=U.etat;if(!U.rang()||E0.gerbe===undefined||typeof visite==='object'&&visite.active)return;if(E0.gerbe>purse.wins)E0.gerbe=purse.wins;const n=floor((purse.wins-E0.gerbe)/3);if(n>0&&E0.fleurs<8){E0.gerbe+=n*3;E0.fleurs=min(8,E0.fleurs+n);du=true;garder()}}
 let derniere=0
 listeners.push((name,e)=>{if(name==='town'&&e.open)fleurir();else if(name==='view'&&g&&!roomNow){const n=typeof performance==='object'?performance.now()/1000:0;const d=clamp(n-derniere,0,.2);commenter(d);bouger(d);derniere=n}})
 // ---- Le dévoilement : une seule fois par matière ----------------------------------------------------------------------------------------------------------------------------------
 // Un drap blanc cache l'ouvrage. On arrive, la place se tait, le drap tombe, les pigeons s'envolent. Un appui, et l'on reprend la main.
 let drap=null
 function draper(){
  const P=U.pres.geometry.attributes.position.array,na=66,nh=18,y0=-.27;let y1=0;for(let i=1;i<P.length;i+=3)y1=max(y1,P[i]);y1+=.05;const R9=Array.from({length:nh+1},()=>new Float32Array(na).fill(.03)),lis=new Float32Array(na)
  for(let i=0;i<P.length;i+=3){if(P[i+1]<y0)continue;const j=clamp(floor((P[i+1]-y0)/(y1-y0)*nh),0,nh),k=floor((atan2(P[i],-P[i+2])/tau+1)%1*na)%na;R9[j][k]=max(R9[j][k],hypot(P[i],P[i+2])+.075)}
  // À chaque hauteur, la toile est tendue d'une saillie à l'autre : l'enveloppe des points les plus écartés.
  for(const L9 of R9){const S9=[[0,0]];for(let k=0;k<na;k++)if(L9[k]>.05){const h=tau*(k+.5)/na;S9.push([L9[k]*sin(h),L9[k]*cos(h)])}if(S9.length<4)continue;S9.sort((p,q)=>p[0]-q[0]||p[1]-q[1]);const E9=[],tour=(o,p,q)=>(p[0]-o[0])*(q[1]-o[1])-(p[1]-o[1])*(q[0]-o[0]);for(const sens of [S9,[...S9].reverse()]){const d=E9.length;for(const p of sens){while(E9.length>d+1&&tour(E9.at(-2),E9.at(-1),p)<=0)E9.pop();E9.push(p)}E9.pop()}
   for(let k=0;k<na;k++){const h=tau*(k+.5)/na,x=sin(h),y=cos(h);let l=0;for(let i=0;i<E9.length;i++){const A=E9[i],B=E9[(i+1)%E9.length],bx=B[0]-A[0],by=B[1]-A[1],d=x*by-y*bx;if(abs(d)<1e-7)continue;const u=(A[0]*by-A[1]*bx)/d,v=(A[0]*y-A[1]*x)/d;if(u>0&&v>=-1e-4&&v<=1.0001)l=max(l,u)}L9[k]=max(L9[k],l)}}
  for(let j=nh;j>=0;j--){for(let q=0;q<4;q++){for(let k=0;k<na;k++)lis[k]=max(R9[j][k]*.98,(R9[j][(k+na-1)%na]+R9[j][k]+R9[j][(k+1)%na])/3);R9[j].set(lis)}if(j<nh)for(let k=0;k<na;k++)R9[j][k]=max(R9[j][k],R9[j+1][k]*.985+.012)}
  const V9=[],I=[],K9=[];for(let j=0;j<=nh;j++)for(let k=0;k<=na;k++){const u=1-j/nh,h=tau*k/na,pli=.62*sin(h*11+.5*sin(h*3))+.38*sin(h*5+j*.18),r=R9[j][k%na]+(.03+.10*u)*(pli*.5+.5),o=mix(.60,1,clamp(.55+.5*pli))*mix(1,.93,u);K9.push(o,o*.985,o*.96);V9.push(r*sin(h),mix(y0,y1,j/nh)+(j?0:.03*sin(h*13)),-r*cos(h))}for(let j=0;j<nh;j++)for(let k=0;k<na;k++){const q=j*(na+1)+k,n=q+na+1;I.push(q,q+1,n,n,q+1,n+1)}const o=V9.length/3;V9.push(0,y1+.02,0);K9.push(1,.985,.96);for(let k=0;k<na;k++)I.push(nh*(na+1)+k,nh*(na+1)+k+1,o)
  const G=new T.BufferGeometry();G.setAttribute('position',new T.Float32BufferAttribute(V9,3));G.setAttribute('color',new T.Float32BufferAttribute(K9,3));G.setIndex(I);G.computeVertexNormals();const m=new T.Mesh(G,new T.MeshLambertMaterial({color:0xe9dfca,vertexColors:true,side:T.DoubleSide,forceSinglePass:true,transparent:true}));m.castShadow=true;m.scale.setScalar(U.ech);m.position.copy(U.pres.position);m.userData={q:'coeur',scenery:true,y:m.position.y};g.add(m);return m}
 const oter=()=>{geste=null;if(!drap)return;drap.removeFromParent();drap.geometry.dispose();drap.material.dispose();drap=null}
 // Tant que l'on n'est pas venu voir, le drap reste dessus : de loin, on devine déjà quelque chose. Après un coup de ciseau, il glisse aussitôt.
 const couvrir=r=>{const voile12=!!geste;oter();if(!r)return;if(r===U.rang()&&r>U.etat.vue&&!(typeof visite==='object'&&visite.active)&&!voile12)drap=draper();else if(voile12){drap=draper();geste={t:0,sens:1};foley(2200,300,.45,.16)}}
 const tendre=(k,b9=1)=>{drap.scale.set(U.ech*(b9+.42*k),U.ech*max(.03,1-k),U.ech*(b9+.42*k));drap.position.x=.5*k}
 // On change de pose : le drap tombe sur la statue, le ciseau tape dessous, le drap glisse et montre la nouvelle.
 let geste=null
 const envoler=()=>{for(const b of voliere)if(b.etat!=='vol'&&hypot(b.x-U.x,b.z-U.z)<3)decolle(b,b.x-U.x,b.z-U.z,1.1)}
 const voiler=()=>{if(R.software||!U.pres||pastime)return;if(!drap){drap=draper();geste={t:0,sens:-1,coup:.45}}else if(!geste||geste.sens>0){tendre(0);drap.material.opacity=1;geste={t:.4,sens:-1,coup:.5}}envoler();foley(1700,420,.20,.10)}
 const bouger=d=>{const G=geste;if(!G||!drap)return;G.t+=d
  if(G.sens<0){const u=clamp(G.t/.36),k=1-(1-u)*(1-u);tendre(0,1+.010*sin(G.t*31)*(G.t>.4)+.05*sin(PI*u)*(u<1));drap.position.y=drap.userData.y+(1-k)*1.7;drap.material.opacity=clamp(u*3);if(G.t>G.coup){G.coup=G.t+.17+rand()*.16;foley(2600+rand()*900,900,.045,.085);foley(620,240,.05,.05)}if(U.enCours&&typeof aisance==='object'&&aisance.travaux.length)aisance.avancer(7);else if(!du&&!U.enCours&&U.pret())geste={t:0,sens:1}}
  else{const u=clamp(G.t/.95);tendre(u*u*(3-2*u));drap.material.opacity=1-clamp((G.t-.62)/.55);if(G.t>1.2)oter()}}
 U.devoiler=()=>{
  const r=U.rang();U.etat.vue=r;U.etat.gerbe??=purse.wins;garder();if(!r||!U.pres||R.software)return false;geste=null;drap??=draper();clearInput();yaw=gateAngle+U.vue;U.zoom=1.12;let T9=0,note=0,chute=false;const air=[[2.15,523],[2.35,659],[2.55,784],[2.95,784],[3.15,880],[3.55,1046]]
  const but9=goal,fin=()=>{oter();U.zoom=1;if(pastime?.kind==='statue12')pastime=null;goal??=but9;hudKey=''} // les pas dorés reprennent
  hush();goal=null;pastime={kind:'statue12',label:'',oeil:()=>true,key(){if(T9>1.2)fin()},end:fin,step(d){
   T9+=d;a.h+=angleDiff(atan2(here.x-U.x,here.z-U.z)+gateAngle,a.h)*min(1,d*6);const u=clamp((T9-1.15)/1.05),k=u*u*(3-2*u);if(drap){tendre(k,1+.012*sin(T9*5));drap.material.opacity=1-clamp((T9-2.5)/.9);if(T9>3.4)oter()}
   if(!chute&&T9>1.1){chute=true;foley(2200,300,.55,.20);later12(()=>foley(500,140,.22,.22),620);for(const b of voliere)if(b.etat!=='vol'&&hypot(b.x-U.x,b.z-U.z)<13)decolle(b,b.x-U.x,b.z-U.z,1.1)}
   while(note<air.length&&T9>air[note][0]){tone(air[note][1],air[note][1],.17,'triangle',.10);tone(air[note][1]*.5,air[note][1]*.5,.17,'sawtooth',.025);note++}
   if(T9>2.1&&!this.dit){this.dit=true;cheer(.9);a.cheerful=3;for(const n of folk)if(n.x>-60&&hypot(n.x-U.x,n.z-U.z)<17)n.wave=1.2+rand()*.8;say(['','La ville dresse ta statue : c’est bien toi','Du bronze. Il est encore tiède.','De l’or ! On te voit depuis le large.'][r],4)}
   if(T9>6.4)fin()}};return true}
 listeners.push(name=>{if(name!=='view'||!g||roomNow||sheet||speech||pastime||!roam.active||typeof visite==='object'&&visite.active)return;const r=U.rang();if(r>U.etat.vue&&r===U.bati&&U.pret()&&hypot(here.x-U.x,here.z-U.z)<14&&!a.ride)U.devoiler()})
 // ---- La statue dans la visite : elle se montre aussi --------------------------------------------------------------------------------------------------------------------------
 if(typeof visite==='object')visite.etapes.push(()=>{const r=U.rang();if(!r)return [];const k=u=>u*u*(3-2*u),l=()=>clamp(1.25-camera.aspect,0,.6);return [{titre:'Sa statue',sous:(typeof exploits12==='object'&&exploits12.titre()?exploits12.beau(exploits12.titre())+' · ':'')+['en pierre','en bronze','en bronze doré'][U.niveau()-1],note:compte()+' hauts faits',t:6,geste:'salut',lieu:{x:U.x-.9,z:U.z-3.2,h:3.42},
  oeil:u=>{const h=U.vue+mix(-.15,.13,k(u)),q=mix(9.4,7.4,k(u))*(1+l()*.7);return [U.x+sin(h)*q,mix(1.15,2.7,k(u)),U.z+cos(h)*q]},but:u=>[U.x,mix(2.35,3.05,k(u)),U.z]}]})
 // Relue avec la partie : celle d'un autre, celle de l'histoire, ou la tienne.
 U.relire=()=>{U.etat=U.propre(typeof exploits12==='object'?exploits12.etat.statue:null);if(typeof exploits12==='object')exploits12.etat.statue=U.etat;du=true}
 U.relire()
}
//@@ grandlivre.js
'use strict'
// Le Grand Livre. Un vrai livre : deux pages de parchemin que l'on tourne du doigt, une double page par domaine, un sceau de cire pour chaque haut fait (exploits.js).
//   livre12.ouvrir(page)      ouvre le livre, au menu comme sur le lutrin ; page : 'lice', 'peche', 'titres', 'parcours'… ou rien
//   livre12.fermer()          le referme ; le jeu reprend là où il en était
//   livre12.cotes             les pages dans l'ordre, gauche puis droite : { cle, titre, faire(o) }
// Le doigt tient la feuille : elle se courbe en cinq lames, suit le doigt, puis retombe d'un côté ou de l'autre. Sur un écran étroit, une page à la fois.
// Le sceau ne frappe qu'une fois : la première fois que la page s'ouvre après le haut fait.
const livre12={ouvert:false,double:true,i:0,cotes:[],onglets:[]}
{
 const L=livre12,X=exploits12,dom=typeof document.createElement==='function'&&!!document.body&&typeof document.body.append==='function'&&typeof HTMLElement==='function'
 const el6=(tag,cls,...k)=>{const e=make(tag,cls);e.append(...k.filter(x=>x!==null&&x!==undefined&&x!==''));return e},but6=(cls,fn,...k)=>{const b=el6('button',cls,...k);b.type='button';b.onclick=fn;return b},hache=s=>{let h=7;for(const c of s)h=(h*31+c.charCodeAt(0))%9973;return h}
 const petits6='zéro,un,deux,trois,quatre,cinq,six,sept,huit,neuf,dix,onze,douze,treize,quatorze,quinze,seize'.split(','),dizaines6=',,vingt,trente,quarante,cinquante,soixante'.split(',')
 // Dans une chronique, un nombre s'écrit en toutes lettres. elle : le mot compté est féminin (vingt et une victoires).
 const nombre6=(n,elle)=>{const q=n<17?petits6[n]:n<20?'dix-'+petits6[n-10]:n<70?dizaines6[floor(n/10)]+(n%10?n%10===1?' et un':'-'+petits6[n%10]:''):n===71?'soixante et onze':n<80?'soixante-'+nombre6(n-60):n===80?'quatre-vingts':n<100?'quatre-vingt-'+nombre6(n-80):n<1000?(n>199?petits6[floor(n/100)]+' cent'+(n%100?'':'s'):'cent')+(n%100?' '+nombre6(n%100):''):String(n);return elle?q.replace(/un$/,'une'):q}
 const pl=(n,un,des)=>n+' '+(n>1?des:un),de6=s=>(/^[aeiouyéèêàâîôûh]/i.test(s)?'d’':'de ')+s,cap=s=>s?s[0].toUpperCase()+s.slice(1):s
 const rangs=Object.fromEntries(Object.keys(X.faits).map((k,i)=>[k,i]))
 // ---- Une ligne du livre : la vignette, le nom, la phrase ; ou ce qu'il reste à faire ---------------------------------------------------------------
 const vignette6=(f,cls='')=>{const i=rangs[f.id]??0,s=make('i','vign12 '+cls);s.style.backgroundPosition=`${(i%12)/11*100}% ${floor(i/12)/9*100}%`;return s}
 const ligne=f=>{const ok=X.acquis(f),v=X.vaut(f),p=make('p','',ok?f.dit:f.but);if(ok&&f.titre)p.append(' ',make('b','titre12','Titre : '+X.beau(f.titre)));const e=el6('div','fait12'+(ok?' gagne':''),vignette6(f),el6('div','',make('strong','',f.nom),p));e.dataset.id=f.id
  if(!ok&&f.seuil>1){const j=el6('div','jauge12',make('u',''),make('small','',(v>999?floor(v):v)+' sur '+f.seuil));j.firstChild.style.setProperty('--k',v/f.seuil);e.lastChild.append(j)}
  if(ok&&X.etat.sceaux.includes(f.id))e.append(cire(f));return e}
 const cire=f=>{const h=hache(f.id),c=make('i','cire12');c.style.setProperty('--r',(h%50-25)+'deg');c.style.setProperty('--x',(h%7-3)+'px');c.style.setProperty('--y',(floor(h/7)%7-3)+'px');return c}
 // ---- Les pages ---------------------------------------------------------------------------------------------------------------------------------------------
 const cote=(cle,titre,faire)=>L.cotes.push({cle,titre,faire}),entete=(o,petit,grand)=>o.append(make('small','sur12',petit),make('h2','',grand))
 const lettrine=(s,cls='')=>{const p=make('p','chant12 '+cls),k=make('i','lettre12 l-'+s[0].normalize('NFD')[0].toUpperCase());k.setAttribute('aria-hidden','true');k.textContent=s[0];p.append(k,make('span','voix12',s),make('span','',s.slice(1)));p.children[2].setAttribute('aria-hidden','true');return p}
 cote('titre','Le Grand Livre',o=>{
  const n=X.nombre(),r=typeof monument12==='object'?monument12.rang():0,s=typeof monument12==='object'?monument12.seuils[r]:0;o.classList.add('garde12')
  o.append(make('small','sur12','Le Grand Livre'),el6('h1','',...de6(knightName(purse.name)).replace(/^d/,'D').split(' ').flatMap((m,i)=>[i?' ':'',make('span','',m)])));if(typeof presente==='object'){let k=make('canvas','ecu12');k.width=343;k.height=406;const g=k.getContext?.('2d');if(g?.save){g.scale?.(2.6,2.6);const l=myLook();try{presente.ecu(g,wares.cape.items[l.cape],blasons[l.blason]||blasons.croix,blue);const im=make('img','ecu12');im.alt='';im.src=k.toDataURL();k=im}catch{}}o.append(k); // une image, pas une toile : la feuille que l'on tourne en montre des copies
  o.append(make('em','',presente.monTitre()))}
  o.append(el6('p','compte12',make('b','',String(n)),make('span','',n>1?'hauts faits sur':'haut fait sur'),make('b','petit12',String(X.total()))),make('p','suite12',!r?n?'Encore '+(s-n)+', et la ville dresse ta statue.':'Toutes les pages sont blanches. C’est le meilleur moment d’un livre.':s?'Encore '+(s-n)+', et '+['','ta statue passe au bronze','ta statue passe à l’or'][r]+'.':'Ta statue est en or. Le reste est pour le plaisir.'))})
 cote('table','Table',o=>{entete(o,'Ce que raconte ce livre','Table des pages');const T9=make('div','table12b');for(const D of X.domaines){const g=D.faits.filter(X.acquis).length,neuf=D.faits.filter(f=>X.acquis(f)&&!X.etat.sceaux.includes(f.id)).length,b=but6('ligne12',()=>aller(D.id),make('i','puce12 p-'+D.id),el6('span','',make('strong','',D.nom),make('small','',D.mot)),make('b','',g+' / '+D.faits.length));if(neuf)b.append(make('u','neuf12',String(neuf)));T9.append(b)}
  T9.append(but6('ligne12',()=>aller('titres'),make('i','puce12 p-titres'),el6('span','',make('strong','','Les titres'),make('small','','Ce qu’on dit après ton nom')),make('b','',X.titres().length+' / '+X.tousTitres().length)),but6('ligne12',()=>aller('parcours'),make('i','puce12 p-parcours'),el6('span','',make('strong','','Ton parcours'),make('small','','Écrit par quelqu’un qui a tout vu'))));o.append(T9)})
 for(const D of X.domaines){const moitie=()=>max(5,D.faits.length-8) // huit lignes au plus à droite, l'image à gauche
  cote(D.id,D.nom,o=>{o.append(el6('div','scene12 s-'+D.id,make('i',''),make('span','devise12',D.mot)));const g=D.faits.filter(X.acquis).length;o.append(el6('div','tete12'+(D.nom.length>16?' long12':''),make('h2','',D.nom),make('b','pages12',g+' sur '+D.faits.length)));for(const f of D.faits.slice(0,moitie()))o.append(ligne(f))})
  cote(D.id+'2',D.nom,o=>{for(const f of D.faits.slice(moitie()))o.append(ligne(f))})}
 // Les titres : un ruban par titre gagné, de la couleur de sa page ; un toucher le met sous ton nom. Autant de doubles pages qu'il en faut, refaites à chaque ouverture.
 const ruban=(id,nom,on,dit,cls='')=>{const b=but6('ruban12 '+cls+(on?' on':''),()=>{if(X.porter(id)){frapper12();L.redire()}},make('strong','',nom),dit?make('small','',dit):null);b.setAttribute('aria-pressed',String(on));return b}
 const dort6=()=>X.tousTitres().filter(f=>!X.acquis(f)).sort((p,q)=>X.vaut(q)/q.seuil-X.vaut(p)/p.seuil);let titres6=[[]]
 const coteTitres=k=>({cle:'titres'+(k?k+1:''),titre:'Les titres',faire(o){o.classList.add('titres12');if(!k)entete(o,'Ce qu’on dit après ton nom','Les titres'),o.append(make('p','dit12',X.titres().length?'Choisis celui que l’on criera quand tu entres : dans l’arène, sur la place, au tournoi.':'Aucun encore. Chaque titre dort sous un haut fait : on le réveille en passant.'))
  for(const e of titres6[k]||[])o.append(e.auto?ruban('',X.titreSeul?.()||'Nouvelle recrue',!X.titre(),'Comme la ville t’appelle d’elle-même','p-table'):e.n?make('small','sur12 attend12',pl(e.n,'titre dort encore','titres dorment encore')):e.dort?el6('div','ruban12 dort',make('strong','',X.beau(e.dort.titre)),make('small','',e.dort.but)):ruban(e.f.id,X.beau(e.f.titre),X.etat.titre===e.f.id,e.f.nom,'p-'+e.f.page))}})
 L.paginer=()=>{const S=titres6=[[]],G=X.titres(),D9=dort6();let reste=8;const poser6=(e,c)=>{if(c>reste){S.push([]);reste=10.2}reste-=c;S[S.length-1].push(e)}
  poser6({auto:true},1);for(const f of G)poser6({f},1);if(D9.length){if(reste<3.2)reste=0;poser6({n:D9.length},.7);for(let i=0;i<D9.length&&(reste>=.85||S.length%2);i++)poser6({dort:D9[i]},.85)}if(S.length%2)S.push([])
  const i=L.cotes.findIndex(c=>c.cle==='titres'),q=L.cotes.filter(c=>c.cle.startsWith('titres')).length;L.cotes.splice(i<0?L.cotes.length:i,q,...S.map((_,k)=>coteTitres(k)))}
 L.paginer()
 // ---- Ton parcours : une chronique, et trois images qui comptent --------------------------------------------------------------------------------------------------
 const armes6={sword:['l’épée','Épée'],axe:['la hache','Hache'],hammer:['le marteau','Marteau'],spear:['la lance','Lance'],hands:['les poings','Poings'],sun:['la lame solaire','Lame solaire']}
 const parArme=()=>Object.entries(X.etat.armes).filter(([k,n])=>armes6[k]&&n>0).sort((p,q)=>q[1]-p[1]),rivaux6=()=>Object.entries(palmares.eux).map(([nom,e])=>({nom,toi:e[3]||0,lui:e[4]||0})).filter(r=>r.toi+r.lui>0)
 L.chronique=()=>{
  const nom=knightName(purse.name),D=purse.duels,V9=purse.wins,A=parArme(),R9=rivaux6(),dur=R9.filter(r=>r.lui>0).sort((p,q)=>q.lui-p.lui||p.toi-q.toi)[0],B=X.etat.beau,S=[],peche=Object.values(album).reduce((s,o)=>s+(o?.n||0),0),amis6=Object.values(souvenirs7.g).filter(m=>m.n>0).length
  S.push(D?'On vit '+nom+' entrer '+nombre6(D,1)+' fois'+' dans l’arène, et en sortir '+(V9===D?'toujours debout':V9?nombre6(V9,1)+' fois en levant les bras':'avec du sable partout')+'.':'On attend encore que '+nom+' entre dans l’arène. Le sable est ratissé.')
  if(A.length)S.push('Sa main préfère '+armes6[A[0][0]][0]+(A[1]?', même si '+armes6[A[1][0]][0]+' ne se plaint pas':', et ne regarde rien d’autre')+'.')
  if(palmares.mieux>1)S.push('Sa plus belle série compte '+nombre6(palmares.mieux,1)+' victoires'+(palmares.serie===palmares.mieux?', et elle court encore':'')+'.')
  if(B)S.push('Un soir, un seul coup retira '+nombre6(B.points)+' points à '+(B.sur||'quelqu’un')+(B.genre==='barrel'?', et c’était un tonneau':'')+'. On en parle encore.')
  if(dur)S.push('Un nom résiste : '+dur.nom+', '+nombre6(dur.lui,1)+' victoire'+(dur.lui>1?'s':'')+' contre '+nombre6(dur.toi,1)+'.')
  if(peche||amis6)S.push('Le reste du temps, on l’a vu'+' '+[peche?'sortir '+nombre6(peche,1)+' prise'+(peche>1?'s':'')+' de l’eau':'',amis6?'parler avec '+nombre6(amis6,1)+' personne'+(amis6>1?'s':''):''].filter(Boolean).join(' et ')+'.')
  S.push(X.nombre()?'La suite n’est pas écrite. L’encre est prête.':'Tout commence. L’encre est fraîche.');return S}
 cote('parcours','Ton parcours',o=>{o.classList.add('chronique12');entete(o,'Écrit par quelqu’un qui a tout vu','Ton parcours');const S=L.chronique();o.append(lettrine(S[0]));for(const s of S.slice(1))o.append(make('p','chant12',s));o.append(el6('div','chiffres12',...[[purse.duels,'duels livrés'],[purse.wins,'gagnés'],[palmares.mieux,'de suite'],[X.etat.beau?.points||0,'d’un seul coup']].map(([n,t9])=>el6('div','chiffre12',make('b','',String(n)),make('small','',t9)))))})
 const svg6=(vue,corps,cls)=>{const s=make('div','dessin12 '+(cls||''));s.innerHTML=`<svg viewBox="${vue}" aria-hidden="true"><defs><linearGradient id="or12" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffeaa6"/><stop offset=".45" stop-color="#eeb53c"/><stop offset="1" stop-color="#9a5a14"/></linearGradient></defs>${corps}</svg>`;return s}
 const echappe=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'})[c]),court=s=>s.length>19?s.slice(0,18)+'…':s
 // Une lance par arme : plus elle est longue, plus elle a servi.
 const lances=()=>{const A=parArme().slice(0,5),m=A[0]?.[1]||1;let s='';A.forEach(([k,n],i)=>{const y=17+i*27,l=60+190*sqrt(n/m);s+=`<text x="0" y="${y+5}" class="t">${armes6[k][1]}</text><path d="M92 ${y}H${92+l}" stroke="#3a1c0a" stroke-width="9"/><path d="M93 ${y}H${91+l}" stroke="${i?'#23479a':'#b22a22'}" stroke-width="6"/><path d="M93 ${y-1.6}H${91+l}" stroke="#fff" stroke-opacity=".35" stroke-width="1.4"/>`;for(let q=106;q<84+l;q+=15)s+=`<path d="M${q} ${y-3}l5 6" stroke="#ffe7ae" stroke-width="1.6"/>`;s+=`<path d="M${90+l} ${y-8}l24 8l-24 8l5 -8z" fill="url(#or12)" stroke="#3a1c0a" stroke-width="1.4" stroke-linejoin="round"/><circle cx="92" cy="${y}" r="5" fill="url(#or12)" stroke="#3a1c0a" stroke-width="1.2"/><text x="${121+l}" y="${y+5}" class="n">${n}</text>`});return svg6('0 0 400 '+(A.length*27+8),s)}
 // Le rinceau des duels : une feuille par combat, d'or vers le haut si tu gagnes, brune vers le bas sinon.
 const treille=()=>{const S=(X.etat.suite||'').slice(-26),n=S.length;let s='',d='M4 40';for(let i=0;i<=n;i++){const x=10+i*380/max(12,n+1);d+=`Q${x-7} ${40+(i%2?-7:7)} ${x} 40`}s+=`<path d="${d}" fill="none" stroke="#3a1c0a" stroke-width="3.4" stroke-linecap="round"/><path d="${d}" fill="none" stroke="#4f7d43" stroke-width="1.6"/>`;[...S].forEach((c,i)=>{const x=10+(i+.5)*380/max(12,n+1),h=c==='1'?-1:1;s+=`<g transform="translate(${x} 40) scale(1 ${h}) rotate(${(i*37)%22-11})"><path d="M0 0Q-2 7 0 12" fill="none" stroke="#3a1c0a" stroke-width="1.4"/><path d="M0 10C-9 12 -11 20 0 33C11 20 9 12 0 10Z" fill="${c==='1'?'url(#or12)':c==='='?'#8a94a8':'#8c5a34'}" stroke="#3a1c0a" stroke-width="1.3"/><path d="M0 12V29" stroke="#3a1c0a" stroke-opacity=".5" stroke-width=".9"/></g>`});return svg6('0 0 400 80',s)}
 // La balance des rivaux : ce que tu leur as pris, ce qu'ils t'ont pris.
 const balance=()=>{const R9=rivaux6().sort((p,q)=>q.lui-p.lui||(q.toi+q.lui)-(p.toi+p.lui)).slice(0,5),m=max(1,...R9.map(r=>max(r.toi,r.lui)));let s='';R9.forEach((r,i)=>{const y=16+i*28,u=r.toi/m*92,v=r.lui/m*92;s+=`<text x="0" y="${y+5}" class="t">${echappe(court(r.nom))}</text><path d="M${288-u} ${y-7}H288V${y+7}H${288-u}Z" fill="url(#or12)" stroke="#3a1c0a" stroke-width="1.2"/><path d="M288 ${y-7}H${288+v}V${y+7}H288Z" fill="#b22a22" stroke="#3a1c0a" stroke-width="1.2"/><path d="M288 ${y-12}V${y+12}" stroke="#3a1c0a" stroke-width="2.4"/><text x="${283-u}" y="${y+5}" class="n g">${r.toi}</text><text x="${293+v}" y="${y+5}" class="n">${r.lui}</text>`});return svg6('0 0 400 '+(R9.length*28+4),s)}
 cote('parcours2','Ton parcours',o=>{o.classList.add('images12');const vide=(t9)=>make('p','dit12',t9);o.append(make('h3','','Tes armes, à la longueur de leurs services'),parArme().length?lances():vide('Aucune n’a encore servi. Elles s’ennuient au mur.'),make('h3','','Tes derniers combats'),X.etat.suite?treille():vide('La treille attend sa première feuille.'),X.etat.suite?make('p','cle12','Une feuille d’or pour une victoire, une brune pour une leçon.'):null||'',make('h3','','Ceux qui te résistent'),rivaux6().length?balance():vide('Personne, pour l’instant. Profites-en.'),rivaux6().length?make('p','cle12','En or, ce que tu leur as pris. En rouge, ce qu’ils t’ont pris.'):'')})
 const aller=cle=>{const i=L.cotes.findIndex(c=>c.cle===cle);if(i<0)return;const j=L.double?i-i%2:i;if(j===L.i)return;filer(j>L.i?1:-1,j)}
 L.aller=aller
 // ---- Le livre à l'écran ------------------------------------------------------------------------------------------------------------------------------------------------
 let D=null,tome,gauche,droite,feuillet,onglets=null,avant=null,tour=null,feuille=null
 const faire=(i,cls)=>{const c=L.cotes[i],p=make('div','page12 '+cls);if(!c){p.classList.add('nue12');return p}const o=make('div','corps12');p.append(o);p.dataset.cle=c.cle;try{c.faire(o)}catch(e){console.error('livre',c.cle,e)}return p}
 const paire=()=>L.double?2:1,fin=()=>L.double?L.cotes.length-L.cotes.length%2-(L.cotes.length%2?0:2):L.cotes.length-1
 function dresser(){
  if(D||!dom)return;D=document.createElement('dialog');D.id='livre12';D.setAttribute('aria-label','Le Grand Livre');gauche=make('div','cote12 g');droite=make('div','cote12 d');feuillet=make('div','feuillet12');feuillet.hidden=true;tome=el6('div','tome12',make('i','couverture12'),make('i','tranche12'),gauche,droite,make('i','pli12'),feuillet)
  onglets=make('nav','onglets12');const suite=[['table','Table'],...X.domaines.map(d=>[d.id,d.nom]),['titres','Les titres'],['parcours','Ton parcours']];for(const [k,n] of suite){const b=but6('onglet12 p-'+k,()=>aller(k));b.setAttribute('aria-label',n);b.dataset.cle=k;onglets.append(b)}
  const prec=but6('coin12 prec',()=>filer(-1)),suiv=but6('coin12 suiv',()=>filer(1)),x=but6('ferme12',()=>L.fermer(),'×');prec.setAttribute('aria-label','Page précédente');suiv.setAttribute('aria-label','Page suivante');x.setAttribute('aria-label','Fermer');Object.assign(L,{prec,suiv})
  tome.append(onglets,prec,suiv);tome.tabIndex=-1;D.append(tome,x);document.body.append(D);D.addEventListener('close',()=>{if(L.ouvert&&!D.open)ranger()});D.addEventListener('cancel',e=>{e.preventDefault();L.fermer()})
  D.addEventListener('keydown',e=>{const s={ArrowRight:1,PageDown:1,ArrowLeft:-1,PageUp:-1}[e.key];if(s){e.preventDefault();filer(s)}e.stopPropagation()})
  // Le doigt : de côté, il prend la feuille ; de haut en bas, il fait défiler la page.
  let P0=null;tome.addEventListener('pointerdown',e=>{if(e.button>0||tour)return;if(feuille&&!feuille.doigt){if(anim)cancelAnimationFrame(anim);anim=0;finir(feuille.vise>.5)}/* la feuille lâchée finit sa course avant que l'on prenne la suivante */P0={x:e.clientX,y:e.clientY,t:performance.now(),id:e.pointerId,x1:e.clientX,v:0}})
  D.addEventListener('pointermove',e=>{if(!P0||e.pointerId!==P0.id)return;const dx=e.clientX-P0.x,dy=e.clientY-P0.y;if(!P0.pris){if(abs(dy)>12&&abs(dy)>abs(dx)){P0=null;return}if(abs(dx)<9)return;const s=dx<0?1:-1;if(!peut(s)){P0=null;return}P0.pris=s;try{D.setPointerCapture(e.pointerId)}catch{}lever(s)}
   const n=performance.now(),dt=max(1,n-(P0.t1||P0.t));P0.v=mix(P0.v,(e.clientX-P0.x1)/dt,.5);P0.x1=e.clientX;P0.t1=n;const l=tome.clientWidth*(L.double?.80:1.05);if(feuille){feuille.vise=clamp(-P0.pris*dx/l,0,1);feuille.doigt=true;animer()}})
  const lache=e=>{if(!P0||e.pointerId!==P0.id)return;const q=P0;P0=null;if(!q.pris||!feuille)return;const v=-q.pris*q.v;feuille.doigt=false;feuille.vise=v>.35||feuille.p>.42&&v>-.35?1:0;L.traine=performance.now();animer()};D.addEventListener('pointerup',lache);D.addEventListener('pointercancel',lache)
  D.addEventListener('click',e=>{if(performance.now()-(L.traine||-999)<260){e.stopPropagation();e.preventDefault()}},true)
  addEventListener?.('resize',()=>{if(L.ouvert)mesurer()})
 }
 const peut=s=>{const j=L.i+s*paire();return j>=0&&j<=fin()}
 function mesurer(){const W=innerWidth,H=innerHeight,ras=H<400&&W>H*1.7,bas=!ras&&H<560,double=ras||!bas&&W>=740&&W/H>1.02;const neuf=double!==L.double;L.double=double;D.classList.toggle('simple12',!double);D.classList.toggle('bas12',bas);D.classList.toggle('ras15',ras) // ras : un téléphone couché, deux pages basses côte à côte, chacune glisse sous le doigt
  // Un écran bas ne rapetisse pas l'écriture : le livre garde sa largeur, et on le fait glisser.
  const l=ras?min(W-100,(H-22)*2.6):double?min((H-54)*1.44,W-120):bas?min(W-14,580):W-14,h=ras?H-22:double?l/1.44:bas?l*1.38:H-74;tome.style.width=Math.round(l)+'px';tome.style.height=Math.round(h)+'px';D.style.setProperty('--pt',(ras?clamp(H/365,.75,1):double?clamp(h/760,.86,1.14):bas?clamp(h/860,.86,1.1):clamp(l/386,.86,1.2)).toFixed(3));if(neuf&&double)L.i-=L.i%2;poser()}
 function poser(){const i=L.i;feuillet.hidden=true;feuillet.replaceChildren();if(L.double){gauche.replaceChildren(faire(i,'g'));droite.replaceChildren(faire(i+1,'d'))}else{gauche.replaceChildren();droite.replaceChildren(faire(i,i%2?'d':'g'))}tome.classList.remove('leve12');for(const o of tome.querySelectorAll('.cote12 .corps12')){const voir=()=>o.parentNode?.classList.toggle('defile12',o.scrollHeight-o.clientHeight-o.scrollTop>9);o.addEventListener('scroll',voir,{passive:true});voir()}nav()}
 function nav(){L.prec.disabled=!peut(-1);L.suiv.disabled=!peut(1);const c=L.cotes[L.i]?.cle?.replace(/\d+$/,'');for(const b of onglets.children){b.classList.toggle('on',b.dataset.cle===c||c==='titre'&&b.dataset.cle==='table');b.classList.toggle('neuf',!!X.domaines.find(q=>q.id===b.dataset.cle)?.faits.some(f=>X.acquis(f)&&!X.etat.sceaux.includes(f.id)))}}
 L.redire=()=>{if(!L.ouvert)return;const y=[gauche,droite].map(o=>o.querySelector('.corps12')?.scrollTop||0);poser();[gauche,droite].forEach((o,k)=>{const c=o.querySelector('.corps12');if(c)c.scrollTop=y[k]})}
 // ---- La feuille qui tourne : cinq lames l'une au bout de l'autre, le recto devant, le verso derrière --------------------------------------------------------------------------
 const N12=5;let anim=0
 function lever(s,but=null){
  const i=L.i,j=but??i+s*paire(),W=tome.clientWidth,l=L.double?W/2:W,h=tome.clientHeight,av=s>0,recto=L.double?faire(av?i+1:j+1,'d'):faire(av?i:j,(av?i:j)%2?'d':'g'),verso=L.double?faire(av?j:i,'g'):make('div','page12 dos12')
  feuille={s,j,p:av?0:1,vise:0,l,doigt:false,lames:[]};if(!av)feuille.q0=1
  // Ce que l'on découvre dessous.
  if(L.double){if(av)droite.replaceChildren(faire(j+1,'d'));else gauche.replaceChildren(faire(j,'g'))}else if(av)droite.replaceChildren(faire(j,j%2?'d':'g'))
  feuillet.replaceChildren();feuillet.hidden=false;feuillet.style.width=l+'px';feuillet.style.left=(L.double?l:0)+'px';tome.classList.add('leve12');let hote=feuillet;const w=l/N12
  for(let k=0;k<N12;k++){const lame=make('div','lame12'),A=make('div','face12 a'),B=make('div','face12 b'),ra=k?recto.cloneNode(true):recto,rb=k?verso.cloneNode(true):verso,va=[make('i','voile12 g'),make('i','voile12 d')],vb=[make('i','voile12 g'),make('i','voile12 d')];lame.style.width=w+'px';lame.style.left=(k?w:0)+'px';for(const [f,r,x] of [[A,ra,-k*w],[B,rb,-(N12-1-k)*w]]){r.style.width=l+'px';r.style.height=h+'px';r.style.left=x+'px'}A.append(ra,...va);B.append(rb,...vb);lame.append(A,B);hote.append(lame);hote=lame;feuille.lames.push({lame,va,vb})}
  froisser(.10);tourner(feuille.p)}
 // p : 0 à plat à droite, 1 à plat à gauche. Le bord que l'on tire part devant, puis traîne derrière.
 function tourner(p){const F9=feuille,n=N12,b=26*sin(tau*p)*(L.double?1:.8),t0=clamp(180*p-b*(n-1)/2*.5,0,180);let s=t0;F9.p=p
  const P9=F9.lames.map((o,k)=>{const d=k?b*.5:t0;if(k)s+=d;o.lame.style.transform=`rotateY(${-d}deg)`;const c=cos(clamp(s,0,180)*PI/180);return [clamp(.62*(1-max(0,c))+.03*k*sin(PI*p)),clamp(.58*(1-max(0,-c)))]});
  F9.lames.forEach((o,k)=>{const P=P9[max(0,k-1)],Q=P9[k],R9=P9[min(n-1,k+1)];for(const f of [0,1]){const g=(P[f]+Q[f])/2,d=(Q[f]+R9[f])/2,v=f?o.vb:o.va;v[0].style.opacity=f?d:g;v[1].style.opacity=f?g:d}});tome.style.setProperty('--om',sin(PI*p).toFixed(3));tome.style.setProperty('--av',p.toFixed(3))}
 function animer(){if(anim)return;let de=performance.now();const pas=()=>{anim=0;if(!feuille)return;const n=performance.now(),d=min(.05,(n-de)/1000);de=n;const F9=feuille,cible=F9.s>0?F9.vise:1-F9.vise;let p=F9.p;if(F9.doigt)p=mix(p,cible,1-Math.exp(-d*26));else{F9.w=(F9.w||0)+(cible>p?1:-1)*d*7.5;F9.w=clamp(F9.w,-2.6,2.6);p+=F9.w*d;if((F9.w>0&&p>=cible)||(F9.w<0&&p<=cible)){tourner(clamp(cible));return finir(F9.vise>.5)}}
   tourner(clamp(p));anim=requestAnimationFrame(pas)};anim=requestAnimationFrame(pas)}
 function finir(oui){const F9=feuille;feuille=null;tour=null;if(oui)L.i=F9.j;froisser(.06,true);poser();if(oui)sceller()}
 // Un bouton, une touche, un onglet : la feuille tourne seule.
 function filer(s,but=null){if(!L.ouvert||feuille||but===null&&!peut(s))return;lever(s,but);tour=true;feuille.vise=1;feuille.doigt=false;animer()}
 L.filer=filer
 const froisser=(v,pose)=>{foley(pose?700:2600,pose?240:900,pose?.10:.20,v);if(!pose)foley(5200,1800,.13,v*.5)}
 // ---- Le sceau --------------------------------------------------------------------------------------------------------------------------------------------------------------------
 const attendre6=(f,ms)=>typeof setTimeout==='function'?setTimeout(f,ms):f()
 const frapper12=()=>{tone(120,58,.16,'sine',.20);foley(420,110,.12,.22);foley(1800,500,.05,.08)}
 let frappe=0
 function sceller(){const n=++frappe,N=[...D.querySelectorAll('.cote12 .fait12.gagne')].filter(e=>!X.etat.sceaux.includes(e.dataset.id));N.forEach((e,k)=>attendre6(()=>{if(n!==frappe||!L.ouvert||!e.isConnected)return;const f=X.faits[e.dataset.id];if(!X.sceller(f.id))return;const c=cire(f);c.classList.add('frappe12');e.append(c);e.classList.add('vient12');attendre6(()=>{frapper12();e.classList.add('coup12');nav()},190)},360+k*(N.length>6?170:420)))}
 L.sceller=sceller
 // ---- Ouvrir, fermer --------------------------------------------------------------------------------------------------------------------------------------------------------------
 L.ouvrir=(cle=null)=>{if(!dom||L.ouvert)return false;X.verifier(false);L.paginer();dresser();L.ouvert=true;avant=$('#menu').open?null:paused;if(avant!==null){paused=true;clearInput()}
  const i=cle?L.cotes.findIndex(c=>c.cle===cle):-1;L.i=i>=0?i-i%2:0;if(D.showModal)D.showModal();else D.setAttribute('open','');mesurer();D.scrollTop=0;tome.focus?.({preventScroll:true});froisser(.12);tone(196,147,.20,'triangle',.05);attendre6(()=>L.ouvert&&sceller(),420);signal('livre',{ouvert:true});return true}
 const ranger=()=>{L.ouvert=false;frappe++;feuille=null;tour=null;if(anim)cancelAnimationFrame?.(anim);anim=0;if(avant!==null)paused=avant;avant=null;signal('livre',{ouvert:false});if($('#menu').open&&typeof accueil==='object')accueil.redire?.()}
 L.fermer=()=>{if(!L.ouvert)return;froisser(.09,true);ranger();if(D.close)D.close();else D.removeAttribute('open')}
 // ---- Où le trouver : un bouton rond au menu, un lutrin à l'hôtel de ville -----------------------------------------------------------------------------------------------------------
 if(typeof accueil==='object'){accueil.vues.livre={titre:'Grand Livre',corps(){accueil.vue='jeu';attendre6(()=>{accueil.redire();L.ouvrir()},0)}};accueil.medailles.push(['livre','Grand Livre'])}
 // À la manette : de bouton en bouton comme partout, et les deux gâchettes du haut tournent les pages.
 if(typeof manette==='object'){manette.plans.unshift(()=>L.ouvert?D:null);const onglet0=manette.onglet;manette.onglet=(P,s)=>L.ouvert&&P===D?filer(s):onglet0?.(P,s)}
 // Un haut fait vient d'être gagné : un petit ruban en haut de l'écran, jamais pendant un combat. Le toucher ouvre la page.
 let billet=null,file12=[],seul12=0
 const suivant=()=>{if(!file12.length){seul12=0;return}if(typeof billets==='object'&&billets.annonce()){seul12=1;attendre6(suivant,1300);return} // l'annonce du tournoi d'abord, une chose à la fois
  const N=file12.shift(),f=N[0],n=N.length;seul12=1;if(!billet){billet=but6('sceau12',()=>{billet.classList.remove('la');const k=billet.dataset.page;attendre6(()=>L.ouvrir(k),60)});document.body.append(billet)}
  billet.dataset.page=n>1?'table':f.page;billet.replaceChildren(make('i','cire12'),el6('span','',make('small','',n>1?'Le Grand Livre':'Haut fait'),make('strong','',n>1?n+' hauts faits t’attendent':f.nom),f.titre&&n===1?make('em','','Un titre : '+X.beau(f.titre)):null));billet.classList.add('la');tone(523,784,.16,'triangle',.05);attendre6(()=>tone(784,1046,.22,'triangle',.05),150)
  attendre6(()=>{billet.classList.remove('la');attendre6(suivant,420)},n>1?5200:4200)}
 X.annoncer=N=>{if(!dom||L.ouvert)return;file12.push(N.length>3?N:N.slice(0,1));if(N.length>1&&N.length<=3)for(const f of N.slice(1))file12.push([f]);if(!seul12)suivant()}
 listeners.push(name=>{if((name==='round'||name==='shop')&&billet){file12=[];billet.classList.remove('la')}})
 // Au menu, une place pour ce qui attend d'être scellé.
 if(typeof accueil==='object')accueil.avis.push(()=>{if(!dom)return null;X.verifier(false);const N=X.neufs();return N.length?{petit:'Le Grand Livre',grand:N.length>1?N.length+' sceaux t’attendent':'Un sceau t’attend',texte:N.length>1?'De quoi remplir quelques pages.':'« '+N[0].nom+' »',bouton:'Ouvrir',fn(){L.ouvrir(N.length>3?'table':N[0].page)}}:null})
 // Le lutrin, sous son petit toit, devant l'hôtel de ville. Le livre y reste ouvert, jour et nuit.
 const pose12={x:-2.15,z:81.05};quarter='hotel'
 chantier(M=>M.at(pose12.x,0,pose12.z,0,()=>{
  const chene=0x6b4028,clair=0x9a6a3a,g9=grain;M.lathe(0,0,0,[[.46,-.04],[.46,.09],[.40,.12],[.30,.13]],0xe2c9a0,g9.pierre,8);M.lathe(0,.12,0,[[.15,0],[.15,.05],[.075,.12],[.060,.34],[.090,.44],[.060,.54],[.070,.76],[.13,.86],[.15,.90]],chene,g9.bois,12)
  // Le pupitre penche vers le lecteur ; la couverture, les deux liasses, le signet, les coins d'or.
  M.at(0,1.10,.02,0,()=>{M.box(0,0,0,.86,.045,.60,clair,g9.bois);M.box(0,.045,-.29,.86,.05,.035,chene,g9.bois);M.box(0,.034,.02,.76,.022,.50,0x7a1c16,0)
   for(const f of [-1,1]){const n=6;for(let i=0;i<n;i++){const u=i/n,v=(i+1)/n,y=k=>.052+.050*sin(PI*min(1,k*1.05+.10))*(1-.35*k);M.sheet([[f*.36*u,y(u),-.215],[f*.36*v,y(v),-.215],[f*.36*v,y(v),.245],[f*.36*u,y(u),.245]][f>0?'reverse':'slice'](),0xf4e6c2,0,{single:true});M.sheet([[f*.36*u,.046,-.216],[f*.36*v,.046,-.216],[f*.36*v,y(v),-.216],[f*.36*u,y(u),-.216]],0xd9bf8a,0)}M.box(f*.362,.066,.015,.006,.040,.46,0xd9bf8a,0)
    for(let i=0;i<7;i++)M.box(f*.19,.105-.012*0,.165-i*.050,.24-.05*(i%3===2),.003,.012,i?0x5a3a20:0xa8231b,0);M.box(f*.075,.103,.150,.055,.004,.060,f<0?0x23479a:0xf0b445,0);M.box(f*.372,.048,-.225,.05,.012,.05,0xf0b445,0);M.box(f*.372,.048,.255,.05,.012,.05,0xf0b445,0)}
   M.sheet([[-.012,.10,.20],[.016,.10,.20],[.020,.09,-.24],[-.008,.09,-.24]],0xc9402f,g9.toile);M.sheet([[-.008,.09,-.24],[.020,.09,-.24],[.024,-.10,-.31],[-.004,-.10,-.31]],0xc9402f,g9.toile)},{rx:-.42})
  // Deux montants et un toit de tuiles : il pleut aussi sur les héros.
  for(const f of [-1,1]){M.box(f*.55,1.06,.24,.075,2.02,.075,chene,g9.bois);M.box(f*.55,1.92,.02,.06,.06,.62,chene,g9.bois);M.box(f*.42,1.90,.24,.05,.05,.34,chene,g9.bois,{rz:f*.8})}M.box(0,2.03,.24,1.24,.07,.07,chene,g9.bois);M.box(0,2.03,-.24,1.24,.06,.06,chene,g9.bois)
  for(const f of [-1,1])M.at(0,2.30,.0,0,()=>M.box(0,0,f*.29,1.36,.045,.66,0xb95d3a,g9.tuile),{rx:f*.55});M.cyl(0,2.475,0,.045,.045,1.38,0x9a4a2c,g9.tuile,8,{rz:PI/2})}))
 solids.push({x:pose12.x,z:pose12.z+.10,w:.62,d:.34,c:1,s:0,tall:false}) // le pied, et les deux montants du toit
 doors.push({id:'livre12',name:'Le Grand Livre',x:pose12.x,z:pose12.z-1.05,facing:PI,reach:1.35,open(){const n=X.nombre();if(typeof visite==='object'&&visite.active){speak('Le Grand Livre de '+visite.prenom,n?pl(n,'haut fait','hauts faits')+' sur '+X.total()+(X.titre()?'. On dit « '+X.beau(X.titre())+' ».':'.'):'Des pages blanches. Le début de quelque chose.',[['Joli',hush]]);return}L.ouvrir()}})
}
//@@ brodoir.js
'use strict'
// Le brodoir : la page « Ton emblème », chez Odile et au miroir de la garde-robe. Un tambour à broder, le doigt qui tient l'aiguille, huit fils, des figures à poser et des partitions d'écu.
// Tout ce que l'on fait est cousu aussitôt sur soi et gardé tout seul ; on revient en arrière d'un toucher. Le dessin et son fil : broderie.js ; les trois tiroirs : emblemes.js.
//   brodoir12.fils      les soies et les fils de métal proposés      brodoir12.vignette(dessin,taille)   une petite image brodée, peinte à son tour
const brodoir12={i:0,D:null,outil:'aiguille',fil:0,gros:1,miroir:true,page:'figures',genre:'betes',choix:-1,pile:[],suite:[],vue:'cape',Q:600}
{
 const M=brodoir12,A=armorial12,B=brodeur12,N=B.N,{floor,round}=Math,dom=typeof document.createElement==='function'&&!!document.body&&typeof document.body.append==='function'
 // Fils de métal, puis soies, des plus claires aux plus sombres dans chaque famille.
 M.fils=[[0xf2b83c,'Fil d’or'],[0xffdf8c,'Or pâle'],[0xe9edf4,'Fil d’argent'],[0x9fb2cc,'Étain'],[0xc9743a,'Cuivre'],[0xe6a07c,'Or rose'],[0xfffaf0,'Blanc de lait'],[0xf3e2bd,'Ivoire'],[0xd9b27c,'Sable'],[0xa8743c,'Noisette'],[0x7a4a2a,'Écorce'],[0x4a2c1c,'Terre'],[0x201a26,'Noir d’encre'],[0x6a7488,'Ardoise'],
  [0xf0b8b0,'Rose thé'],[0xf08a94,'Églantine'],[0xd83a4a,'Garance'],[0xb82a2a,'Carmin'],[0x7a1626,'Bordeaux'],[0xf27a4a,'Corail'],[0xe8742a,'Orange'],[0xf6a42e,'Safran'],[0xffd45a,'Jonquille'],[0xc8d64a,'Tilleul'],[0x7ab84a,'Pousse tendre'],[0x2f8a4e,'Vert des prés'],[0x1f5a3a,'Sapin'],[0x3fb8a8,'Turquoise'],
  [0x8fd4ec,'Ciel d’avril'],[0x2f70d2,'Azur'],[0x1f3f9a,'Bleu roi'],[0x141c44,'Bleu de nuit'],[0xc4a8e6,'Lavande'],[0x8a4fc4,'Violette'],[0x6a2a86,'Pourpre'],[0xd85ab0,'Fuchsia']]
 const nomFil=c=>M.fils.find(f=>f[0]===c)?.[1]||'Fil teint',hexa=c=>'#'+(c>>>0).toString(16).padStart(6,'0'),copie=o=>JSON.parse(JSON.stringify(o))
 // Le fil le plus proche d'une couleur, à l'œil plutôt qu'au nombre.
 const ecart=(a,b)=>{const r=(a>>16&255)-(b>>16&255),v=(a>>8&255)-(b>>8&255),c=(a&255)-(b&255),m=((a>>16&255)+(b>>16&255))/512;return sqrt((2+m)*r*r+4*v*v+(3-m)*c*c)}
 M.ecart=ecart
 // ---- Le dessin en cours ----------------------------------------------------------------------------------------
 const neuf=()=>B.propre({}),peau=()=>typeof livery==='function'?livery().main:0x1742bc
 M.ouvrir=i=>{M.i=i;M.D=A.tiroirs[i]?B.propre(copie(A.tiroirs[i])):neuf();M.pile=[];M.suite=[];M.choix=-1}
 const retenir=()=>{M.pile.push(JSON.stringify(M.D));if(M.pile.length>60)M.pile.shift();M.suite=[]}
 // Garder, et recoudre sur soi. Plusieurs retouches coup sur coup ne font qu'un seul ouvrage.
 let attente=0;const coudre=()=>{if(M.tient&&attente){clearTimeout(attente);attente=setTimeout(coudre,160);return}clearTimeout(attente);attente=0;const avant=book.worn,k=A.mettre(M.i,M.D);if(k&&book.worn!==k&&(A.sien(avant)<0||M.prendre)){book.worn=k;keep.set('blasons',book)}M.prendre=false;fillWardrobe();if(M.vue==='ecu'&&!armorie())dress(a,{...myLook(),ecu:'ecu'});else redress();A.balayer()}
 M.garder=(vite=false)=>{if(typeof setTimeout!=='function'||vite){coudre();return}clearTimeout(attente);attente=setTimeout(coudre,220)}
 M.finir=()=>{if(attente){M.tient=null;coudre()}}
 const armorie=()=>['ecu','targe'].includes(purse.worn.ecu)
 const revenir=(de,vers)=>{const q=de.pop();if(!q)return;vers.push(JSON.stringify(M.D));M.D=B.propre(JSON.parse(q));if(M.choix>=M.D.figs.length)M.choix=-1;M.garder();foley(700,500,.05,.06);tout();accorder()}
 // ---- Les gestes sur les cases ------------------------------------------------------------------------------------
 const caseEn=(x,y)=>[floor((x+1)*N/2),floor((y+1)*N/2)],lire=(i,j)=>i<0||j<0||i>=N||j>=N?'':M.D.cases[j*N+i]
 M.poser=(L,v)=>{const Q=[...M.D.cases];let n=0;for(const [i,j] of L)if(i>=0&&j>=0&&i<N&&j<N&&Q[j*N+i]!==v){Q[j*N+i]=v;n++}if(n)M.D.cases=Q.join('');return n}
 const pointe=(i,j)=>{const g=M.gros,L=[];for(let y=0;y<g;y++)for(let x=0;x<g;x++){const p=i+x-(g>>1),q=j+y-(g>>1);if(g===3&&(x!==1&&y!==1))continue;L.push([p,q]);if(M.miroir)L.push([N-1-p,q])}return L}
 const ligne=(a9,b9)=>{const n=max(abs(b9[0]-a9[0]),abs(b9[1]-a9[1])),L=[];for(let k=0;k<=n;k++){const f=n?k/n:0;L.push([round(mix(a9[0],b9[0],f)),round(mix(a9[1],b9[1],f))])}return L}
 // Ce qui se trouve sous un point : une case brodée, un morceau de figure, le champ, ou rien.
 M.sous=(x,y)=>{const V=B.vue(1,1,x-.001,y-.001,.002,.002),K=B.tracer(M.D,V);return K.G[K.I[0]]||null}
 // Le fil change tout le morceau que l'on touche. Dans le vide, il remplit l'intérieur d'un contour fermé.
 M.remplir=(x,y)=>{
  const g=M.sous(x,y),D=M.D,c=M.fil,[i,j]=caseEn(x,y);if(g?.n===2){D.figs[g.f].c[g.t-1]=c;if(M.miroir)for(const f of D.figs){const o=D.figs[g.f];if(f!==o&&f.k===o.k&&f.m!==o.m&&abs(f.x+o.x)<.02&&abs(f.y-o.y)<.02)f.c[g.t-1]=c}return true}
  if(g?.n===1){if(g.m===3)D.champ.bord=c;else{const K=B.champs[D.champ.p],q=K.n>1?K.f(x,y):0;D.champ.c[q]=c}return true}
  const de=lire(i,j);if(de==='')return false;const vus=new Set([j*N+i]),file=[[i,j]];let ouvert=false;while(file.length){const [p,q]=file.pop();for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){const u=p+dx,v=q+dy;if(u<0||v<0||u>=N||v>=N){ouvert=true;continue}const k=v*N+u;if(!vus.has(k)&&D.cases[k]===de){vus.add(k);file.push([u,v])}}}
  if(de==='.'&&ouvert)return null;const L=[...vus].map(k=>[k%N,floor(k/N)]);return M.poser(M.miroir?[...L,...L.map(([p,q])=>[N-1-p,q])].filter(([p,q])=>lire(p,q)===de):L,String(c))>0}
 // Déplacer ou agrandir ce qui est brodé à la main, case par case.
 M.decaler=(dx,dy)=>{const Q=M.D.cases;let s='';for(let j=0;j<N;j++)for(let i=0;i<N;i++){const p=i-dx,q=j-dy;s+=p<0||q<0||p>=N||q>=N?'.':Q[q*N+p]}M.D.cases=s}
 M.etirer=k=>{const Q=M.D.cases,m=(N-1)/2;let s='';for(let j=0;j<N;j++)for(let i=0;i<N;i++){const p=round((i-m)/k+m),q=round((j-m)/k+m);s+=p<0||q<0||p>=N||q>=N?'.':Q[q*N+p]}M.D.cases=s}
 // ---- Poser une figure -----------------------------------------------------------------------------------------------
 // Ses couleurs prennent les fils les plus proches déjà sur le tambour ; un fil qui ne sert à rien cède sa place à celui qui manque.
 const servis=()=>{const u=new Set(M.D.cases.match(/[0-7]/g)?.map(Number));for(const f of M.D.figs)for(const {c} of B.pieces(f.k))u.add(f.c[c-1]);if(M.D.champ.p!=='sans'){for(let i=0;i<B.champs[M.D.champ.p].n;i++)u.add(M.D.champ.c[i]);if(M.D.champ.bord!==null)u.add(M.D.champ.bord)}if(M.D.cerne!==null)u.add(M.D.cerne);return u}
 M.placer=k=>{
  const f=B.figures[k];if(!f)return false;if(M.D.figs.length>=B.max){dire('Huit figures au plus. Retires-en une d’abord.');return false}
  retenir();const c=[0,1,2].map(i=>{const t9=f.teintes[i];let b=0;for(let q=1;q<8;q++)if(ecart(M.D.fils[q],t9)<ecart(M.D.fils[b],t9))b=q;if(ecart(M.D.fils[b],t9)>90){const u=servis(),libre=[7,6,5,4,3,2,1,0].find(q=>!u.has(q)&&!prises.has(q));if(libre!==undefined){M.D.fils[libre]=t9;b=libre}}prises.add(b);return b});prises.clear()
  const seul=!M.D.figs.length,champ=M.D.champ.p!=='sans';M.D.figs.push({k,x:seul?0:.06*(M.D.figs.length%3-1),y:champ?-.06:0,s:seul?champ?.74:1:.55,r:0,m:0,c});M.choix=M.D.figs.length-1;M.outil='main';return true}
 const prises=new Set()
 M.changer=(cle,v)=>{const f=M.D.figs[M.choix];if(!f)return;retenir();if(cle==='s')f.s=clamp(f.s*v,.15,2.2);else if(cle==='r')f.r=((f.r+v)%360+360)%360;else if(cle==='m')f.m=f.m?0:1;else if(cle==='ote'){M.D.figs.splice(M.choix,1);M.choix=-1}else if(cle==='rang'){const j=clamp(M.choix+v,0,M.D.figs.length-1);M.D.figs.splice(M.choix,1);M.D.figs.splice(j,0,f);M.choix=j}
  else if(cle==='double'){if(M.D.figs.length>=B.max){M.pile.pop();dire('Huit figures au plus.');return}M.D.figs.push({...copie(f),x:-f.x||.5,m:f.m?0:1,r:(360-f.r)%360});if(!f.x)f.x=-.5;M.choix=M.D.figs.length-1}M.garder();tout();accorder()}
 // ---- Les petites images ---------------------------------------------------------------------------------------------------
 // Peintes une à une, seulement celles que l'on voit ; gardées tant que rien n'y change.
 const petites=new Map(),aPeindre=[]
 M.vignette=(D,t9=96,fond=null,marge=1.12)=>{const cle=JSON.stringify([D,t9,fond,marge]),c=make('canvas','brode12a'),I=petites.get(cle);c.width=c.height=t9;if(I)c.getContext('2d').putImageData(I,0,0);else aPeindre.push({c,cle,D,t9,fond,marge});return c}
 const visible=c=>{if(!c.isConnected)return false;const r=c.getBoundingClientRect(),b=c.closest('.defile12a,#sheetBody')?.getBoundingClientRect();return r.width>0&&(!b||r.bottom>b.top-90&&r.top<b.bottom+140)}
 const peindrePetite=({c,cle,D,t9,fond,marge})=>{let I=petites.get(cle);if(!I){if(petites.size>320)petites.delete(petites.keys().next().value);I=new ImageData(B.eclairer(B.fini(B.coudre(B.propre(D),B.vue(t9,t9,-marge,-marge,2*marge,2*marge),{drap:fond??peau(),gros:1.5})),{fond}),t9,t9);petites.set(cle,I)}c.getContext('2d').putImageData(I,0,0)}
 M.avancer=()=>{if(!aPeindre.length)return;for(let k=aPeindre.length;k--;)if(!aPeindre[k].c.isConnected)aPeindre.splice(k,1);const de=performance.now();do{const i=aPeindre.findIndex(o=>visible(o.c));if(i<0)return;peindrePetite(aPeindre.splice(i,1)[0])}while(performance.now()-de<7)}
 M.peindreTout=()=>{while(aPeindre.length)peindrePetite(aPeindre.shift())}
 listeners.push(name=>{if(name==='draw'&&dom&&!R.software)M.avancer()})
 // ---- Le tambour ------------------------------------------------------------------------------------------------------------------
 const MA=1.10,ici={};let toile=null,fondT=null,ouvrage=null,sale=null,lent=0
 const enPx=v=>(v+MA)/(2*MA)*M.Q
 // L'étoffe tendue : la couleur de la cape, sa trame, et vingt-quatre cases à peine tracées.
 const tendre=()=>{const Q=M.Q,c=fondT??=make('canvas');c.width=c.height=Q;const g=c.getContext('2d'),m=peau(),clair=luisance9(m)>.55;g.fillStyle=hexa(m);g.fillRect(0,0,Q,Q)
  g.globalAlpha=.10;for(let i=0;i<Q;i+=3){g.fillStyle=i%2?'#fff':'#000';g.fillRect(i,0,1,Q);g.fillRect(0,i,Q,1)}g.globalAlpha=1;const l=g.createRadialGradient(Q*.36,Q*.28,Q*.05,Q*.5,Q*.5,Q*.78);l.addColorStop(0,'#ffffff30');l.addColorStop(.5,'#ffffff00');l.addColorStop(1,'#00000066');g.fillStyle=l;g.fillRect(0,0,Q,Q)
  g.strokeStyle=clair?'#3a20103a':'#ffffff2c';g.lineWidth=1;g.beginPath();for(let i=0;i<=N;i++){const p=round(enPx(i*2/N-1))+.5;g.moveTo(p,enPx(-1));g.lineTo(p,enPx(1));g.moveTo(enPx(-1),p);g.lineTo(enPx(1),p)}g.stroke()
  g.strokeStyle=clair?'#3a201066':'#ffffff55';g.lineWidth=1.5;g.setLineDash([9,7]);g.beginPath();g.moveTo(Q/2,enPx(-1));g.lineTo(Q/2,enPx(1));g.moveTo(enPx(-1),Q/2);g.lineTo(enPx(1),Q/2);g.stroke();g.setLineDash([])}
 // Recoudre une fenêtre de la toile, avec ce qu'il faut de marge pour que son bord tombe juste. brouillon : deux fois moins fin, pendant qu'une figure voyage.
 function recoudre(x0,y0,x1,y1,brouillon=false){
  const Q=M.Q,m=brouillon?0:ceil9(.18/(2*MA)*Q),a9=brouillon?0:max(0,floor(enPx(x0))-m),b9=brouillon?0:max(0,floor(enPx(y0))-m),c9=brouillon?Q:min(Q,ceil9(enPx(x1))+m),d9=brouillon?Q:min(Q,ceil9(enPx(y1))+m),k=brouillon?2:1,W=(c9-a9)/k|0,H=(d9-b9)/k|0;if(W<2||H<2)return
  const V=B.vue(W,H,-MA+a9/Q*2*MA,-MA+b9/Q*2*MA,(c9-a9)/Q*2*MA,(d9-b9)/Q*2*MA),e=B.eclairer(B.fini(B.coudre(M.D,V,{drap:peau()}))),o=ouvrage??=make('canvas');if(o.width!==Q)o.width=o.height=Q;const g=o.getContext('2d'),I=new ImageData(e,W,H)
  if(brouillon){const p=ici.petit??=make('canvas');p.width=W;p.height=H;p.getContext('2d').putImageData(I,0,0);g.clearRect(0,0,Q,Q);g.drawImage(p,0,0,Q,Q);return}
  const u=a9?m*.35|0:0,v=b9?m*.35|0:0,p=c9<Q?m*.35|0:0,q=d9<Q?m*.35|0:0;g.clearRect(a9+u,b9+v,W-u-p,H-v-q);g.putImageData(I,a9,b9,u,v,W-u-p,H-v-q)}
 const ceil9=Math.ceil
 const cadreDe=f=>{const h=f.r*PI/180,c=abs(cos(h)),s=abs(sin(h)),l=f.s*.93*(c+s);return [f.x-l,f.y-l,f.x+l,f.y+l]}
 function montrer(){ // l'étoffe, l'ouvrage, puis ce qui aide la main
  if(!toile)return;const g=toile.getContext('2d'),Q=M.Q;if(!fondT)tendre();g.drawImage(fondT,0,0);if(ouvrage)g.drawImage(ouvrage,0,0)
  if(B.vide(M.D)&&!M.tient){g.fillStyle=luisance9(peau())>.55?'#3a2010':'#ffeec2';g.font='400 '+round(Q*.044)+'px Germania,sans-serif';g.textAlign='center';g.globalAlpha=.86;g.fillText('Dessine du bout du doigt,',Q/2,Q*.46);g.fillText('ou pose une figure.',Q/2,Q*.53);g.globalAlpha=1}
  if(M.miroir&&(M.outil==='aiguille'||M.outil==='ciseaux')){g.strokeStyle='#ffd675';g.lineWidth=2.5;g.setLineDash([10,8]);g.beginPath();g.moveTo(Q/2,enPx(-1.04));g.lineTo(Q/2,enPx(1.04));g.stroke();g.setLineDash([])}
  const f=M.outil==='main'?M.D.figs[M.choix]:null;if(f){const l=f.s*.95/(2*MA)*Q;g.save();g.translate(enPx(f.x),enPx(f.y));g.rotate(f.r*PI/180);for(const [c,w] of [['#1a0a06',5],['#ffe39a',2.5]]){g.strokeStyle=c;g.lineWidth=w;g.setLineDash([12,8]);g.strokeRect(-l,-l,2*l,2*l)}g.setLineDash([]);for(const [x,y] of [[l,-l],[l,l]]){g.beginPath();g.arc(x,y,Q*.026,0,tau);g.fillStyle='#1a0a06';g.fill();g.beginPath();g.arc(x,y,Q*.020,0,tau);g.fillStyle='#ffd675';g.fill()}
   g.strokeStyle='#4a2008';g.lineWidth=2.6;g.lineCap='round';g.beginPath();g.arc(l,-l,Q*.010,-2.3,1.9);g.stroke();g.beginPath();g.moveTo(l-Q*.009,l-Q*.009);g.lineTo(l+Q*.009,l+Q*.009);g.moveTo(l+Q*.009,l);g.lineTo(l+Q*.009,l+Q*.009);g.lineTo(l,l+Q*.009);g.stroke();g.restore()}
  if(M.vise&&M.tient?.outil!=='main'){const q=2/N/(2*MA)*Q;g.lineWidth=2;for(const [i,j] of pointe(...M.vise)){if(i<0||j<0||i>=N||j>=N)continue;g.strokeStyle='#fff7d8';g.strokeRect(enPx(i*2/N-1)+1,enPx(j*2/N-1)+1,q-2,q-2)}}}
 const tout=(brouillon=false)=>{if(!toile)return;recoudre(-MA,-MA,MA,MA,brouillon);montrer()}
 M.tout=tout
 const plus=(i,j)=>{const x=i*2/N-1,y=j*2/N-1,w=2/N;sale=sale?[min(sale[0],x),min(sale[1],y),max(sale[2],x+w),max(sale[3],y+w)]:[x,y,x+w,y+w]}
 let prevu=0;const bientot=()=>{if(prevu)return;prevu=requestAnimationFrame(()=>{prevu=0;if(sale==='tout'){sale=null;tout(true);return}if(sale){recoudre(sale[0]-.09,sale[1]-.09,sale[2]+.09,sale[3]+.09);sale=null}montrer()})}
 // ---- Le doigt --------------------------------------------------------------------------------------------------------------------------
 const doigts=new Map(),lieu=e=>{const r=toile.getBoundingClientRect();return [((e.clientX-r.left)/r.width*2-1)*MA,((e.clientY-r.top)/r.height*2-1)*MA]}
 function bas(e){
  if(e.button>0)return;e.preventDefault();e.stopPropagation();toile.setPointerCapture?.(e.pointerId);const p=lieu(e);doigts.set(e.pointerId,p)
  if(doigts.size===2&&M.D.figs[M.choix]&&M.outil==='main'){const [u,v]=[...doigts.values()],f=M.D.figs[M.choix];M.tient={outil:'main',genre:'pince',f,d:hypot(u[0]-v[0],u[1]-v[1])||.1,h:atan2(v[1]-u[1],v[0]-u[0]),x:(u[0]+v[0])/2,y:(u[1]+v[1])/2,s0:f.s,r0:f.r,x0:f.x,y0:f.y,bouge:true};return}
  if(M.tient)return;const [x,y]=p,ij=caseEn(x,y)
  if(M.outil==='remplir'){retenir();const r=M.remplir(x,y);if(!r){M.pile.pop();dire(r===null?'Ferme d’abord le contour, ou choisis un fond.':'Rien à recoudre ici.');foley(300,220,.06,.07);return}piquer();M.garder();tout();accorder();return}
  if(M.outil==='main'){
   const s=M.D.figs[M.choix];if(s){const h=s.r*PI/180,l=s.s*.95,c=cos(h),n=sin(h),coin=(u,v)=>hypot(s.x+(u*c-v*n)*l-x,s.y+(u*n+v*c)*l-y);if(coin(1,-1)<.15||coin(1,1)<.15){retenir();M.tient={outil:'main',genre:'coin',f:s,d:hypot(x-s.x,y-s.y)||.1,h:atan2(y-s.y,x-s.x),s0:s.s,r0:s.r,tourne:coin(1,-1)<coin(1,1)};return}}
   let i=-1;const g=M.sous(x,y);if(g?.n===2)i=g.f;if(i<0)for(let k=M.D.figs.length;k--;){const f=M.D.figs[k];if(hypot(f.x-x,f.y-y)<f.s*.62){i=k;break}}
   retenir();if(i>=0){const change=M.choix!==i;M.choix=i;const f=M.D.figs[i];M.tient={outil:'main',genre:'figure',f,dx:f.x-x,dy:f.y-y,x,y};if(change)accorder();montrer()}else{M.choix=-1;M.tient={outil:'main',genre:'cases',ij,Q:M.D.cases};accorder();montrer()}return}
  retenir();M.tient={outil:M.outil,ij,vus:new Set(),n:0};tracer(ij,ij)}
 function tracer(u,v){
  const T9=M.tient;for(const q of ligne(u,v))for(const [i,j] of pointe(...q)){const k=j*N+i;if(i<0||j<0||i>=N||j>=N||T9.vus.has(k))continue;T9.vus.add(k);const de=lire(i,j);let v9=String(M.fil)
   if(T9.outil==='ciseaux'){if(/[0-7]/.test(de))v9='.';else{const g=de==='.'?M.sous((i+.5)*2/N-1,(j+.5)*2/N-1):null;if(g?.n!==2)continue;v9='x'}}if(M.poser([[i,j]],v9)){T9.n++;plus(i,j);if(T9.n%3===1)piquer(T9.outil)}}
  M.vise=v;bientot()}
 function glisser(e){
  if(!doigts.has(e.pointerId)){if(e.pointerType==='mouse'&&!M.tient&&(M.outil==='aiguille'||M.outil==='ciseaux')){const q=caseEn(...lieu(e));if(M.vise?.join()!==q.join()){M.vise=q;montrer()}}return}
  e.preventDefault();const p=lieu(e);doigts.set(e.pointerId,p);const T9=M.tient,[x,y]=p;if(!T9)return
  if(T9.outil!=='main'){const L=e.getCoalescedEvents?.();for(const q of L?.length?L:[e]){const v=caseEn(...lieu(q));if(v.join()!==T9.ij.join()){tracer(T9.ij,v);T9.ij=v}}return}
  if(T9.genre==='pince'){if(doigts.size<2)return;const [u,v]=[...doigts.values()],f=T9.f;f.s=clamp(T9.s0*hypot(u[0]-v[0],u[1]-v[1])/T9.d,.15,2.2);f.r=((T9.r0+(atan2(v[1]-u[1],v[0]-u[0])-T9.h)*180/PI)%360+360)%360;f.x=clamp(T9.x0+(u[0]+v[0])/2-T9.x,-1.2,1.2);f.y=clamp(T9.y0+(u[1]+v[1])/2-T9.y,-1.2,1.2)}
  else if(T9.genre==='coin'){const f=T9.f;f.s=clamp(T9.s0*hypot(x-f.x,y-f.y)/T9.d,.15,2.2);if(T9.tourne){let r=((T9.r0+(atan2(y-f.y,x-f.x)-T9.h)*180/PI)%360+360)%360;const c=round(r/45)*45;if(abs(r-c)<5)r=c%360;f.r=r}T9.bouge=true}
  else if(T9.genre==='figure'){const f=T9.f;if(!T9.bouge&&hypot(x-T9.x,y-T9.y)<.03)return;T9.bouge=true;let u=x+T9.dx,v=y+T9.dy;if(abs(u)<.035)u=0;f.x=clamp(u,-1.2,1.2);f.y=clamp(v,-1.2,1.2)} // elle s'aimante au milieu
  else{const [i,j]=caseEn(x,y),dx=i-T9.ij[0],dy=j-T9.ij[1];M.D.cases=T9.Q;if(dx||dy){M.decaler(dx,dy);T9.bouge=true}}
  sale='tout';bientot()}
 function lever(e){
  if(!doigts.delete(e.pointerId))return;const T9=M.tient;if(!T9||T9.genre==='pince'&&doigts.size)return;M.tient=null;M.vise=null
  if(T9.outil==='main'?!T9.bouge:!T9.n){M.pile.pop();montrer();return}
  if(T9.outil==='main'){lacher();tout();foley(900,500,.05,.05)}else finirTrait();M.garder();accorder()}
 // Le dernier morceau du trait. Chaque fenêtre tombe juste sur le reste : rien d'autre à recoudre.
 const lacher=()=>{if(prevu){cancelAnimationFrame(prevu);prevu=0}sale=null},finirTrait=()=>{const s=sale;lacher();if(Array.isArray(s))recoudre(s[0]-.09,s[1]-.09,s[2]+.09,s[3]+.09);montrer()}
 // Le bruit d'une aiguille qui traverse l'étoffe tendue, ou des ciseaux.
 const piquer=o=>{if(o==='ciseaux'){foley(5200,3100,.03,.05);foley(3400,2600,.04,.035)}else{foley(2600,1500,.025,.045);tone(190+rand()*30,120,.05,'triangle',.018)}}
 // ---- La page ------------------------------------------------------------------------------------------------------------------------------
 const svg=d=>{const e=make('i','svg12a');e.innerHTML='<svg viewBox="0 0 32 32" aria-hidden="true">'+d+'</svg>';return e}
 const dessins={aiguille:'<path class="p" d="M4.500 27.500 21.500 10.500l3-3a3.400 3.400 0 0 1 2.300 2.300l-3 3z"/><path d="M24 9.500c5.500-6 6.500 1.500 2 4s-10 1-9 6.500 8 5 10.500 2"/>',ciseaux:'<circle cx="8.500" cy="24" r="4.200"/><circle cx="23.500" cy="24" r="4.200"/><path class="p" d="M10.500 20.500 21.500 4c1.800 2 1.600 4.500.500 6.500L13.500 23zM21.500 20.500 10.500 4c-1.800 2-1.600 4.500-.500 6.500l3.400 5.300z"/>',
  remplir:'<path class="p" d="M8 4h16v4.500H8zM8 23.500h16V28H8z"/><path d="M10.500 8.500v15h11v-15M10.500 12l11 2M10.500 15.500l11 2M10.500 19l11 2M21.500 21c4 0 6 1.500 6 5"/>',main:'<path class="p" d="M16 2.500l4.500 5.200h-3v6.800h6.800v-3L29.500 16l-5.200 4.500v-3h-6.800v6.800h3L16 29.500l-4.500-5.200h3v-6.800H7.700v3L2.500 16l5.200-4.500v3h6.800V7.700h-3z"/>',
  miroir:'<path d="M16 3v26" stroke-dasharray="3.200 2.800"/><path class="p" d="M12.500 8v16H3zM19.500 8v16H29z"/>',annuler:'<path class="p" d="M12 4v5.500h6.500a9 9 0 0 1 0 18H9v-4.500h9a4.500 4.500 0 0 0 0-9h-6V19.500L3.500 12z"/>',tourner:'<path d="M25.500 18.500A10 10 0 1 1 22 9"/><path class="p" d="M26.500 3.500v9h-9z"/>',plus:'<path d="M16 6v20M6 16h20" stroke-width="4.600"/>',moins:'<path d="M6 16h20" stroke-width="4.600"/>',
  devant:'<path d="M12 20H5V5h15v7"/><path class="p" d="M12 12h15v15H12z"/>',double:'<path class="p" d="M4 9h10v17H4z"/><path d="M18 6h10v17H18z"/>',ote:'<path d="M6 9.500h20M12.500 9.500V5.500h7v4M13.500 14v9M18.500 14v9"/><path d="M8.500 9.500l1.200 18h12.600l1.200-18"/>',fin:'<circle class="p" cx="16" cy="16" r="3.500"/>',large:'<circle class="p" cx="16" cy="16" r="8.500"/>',vider:'<path d="M7 7l18 18M25 7 7 25" stroke-width="4"/>',voir:'<path d="M3 16c6-9 20-9 26 0-6 9-20 9-26 0z"/><circle class="p" cx="16" cy="16" r="4"/>'}
 M.dessins=dessins;M.svg=svg
 const el2=(t,cls,...k)=>{const e=make(t,cls||'');e.append(...k.filter(q=>q!==null&&q!==undefined&&q!==false));return e}
 const bouton=(cls,titre,fn,...k)=>{const b=el2('button',cls,...k);b.type='button';b.setAttribute('aria-label',titre);b.title=titre;b.onclick=fn;return b},coche=(b,on)=>{b.classList.toggle('on',!!on);b.setAttribute('aria-pressed',String(!!on));return b}
 M.outils={svg,el2,bouton,coche,dessins,hexa}
 let mot12=null,silence=0;const dire=s=>{if(!mot12){say(s,2.4);return}mot12.textContent=s;mot12.classList.add('dit');clearTimeout(silence);silence=setTimeout(()=>{mot12.classList.remove('dit');aider()},3200)}
 const aides={aiguille:'Touche ou glisse : chaque case est un point.',ciseaux:'Découds un point, ou découpe dans une figure.',remplir:'Touche un morceau : il prend le fil choisi.',main:'Glisse, pince et tourne la figure.'}
 const aider=()=>{if(mot12&&!mot12.classList.contains('dit'))mot12.textContent=aides[M.outil]}
 const pose={};let accorder=()=>{}
 // Une bobine : le fil enroulé, vu de près.
 const bobine=(c,i)=>{const b=bouton('bobine12a',nomFil(c),()=>{if(M.fil===i&&M.page!=='fils'){M.page='fils';foley(900,600,.04,.05);accorder();return}M.fil=i;foley(1000,700,.04,.05);accorder()});b.style.setProperty('--c',hexa(c));if(B.metaux.has(c))b.classList.add('metal');return b}
 const pastille=(c,titre,fn,on)=>{const b=bouton('fil12a',titre,fn);b.style.setProperty('--c',hexa(c));if(B.metaux.has(c))b.classList.add('metal');return coche(b,on)}
 // Un petit choix de fils, pour le champ, la bordure, une couleur de figure.
 const choixFil=(titre,vaut,fn,vide=null)=>{const r=el2('div','rang12a'+(vide!==null?' vide12a':''),make('span','nom12a',titre));if(vide!==null)r.append(coche(bouton('puce12a',vide,()=>fn(null),vide),vaut===null));M.D.fils.forEach((c,i)=>r.append(pastille(c,titre+' : '+nomFil(c),()=>fn(i),vaut===i)));return r}
 const modifier=f=>{retenir();f();M.garder();tout();accorder()}
 const pages={
  figures:()=>{
   const z=el2('div','page12a'),f=M.D.figs[M.choix]
   if(f){const F=B.figures[f.k],nb=max(...B.pieces(f.k).map(p=>p.c)),outil=(d,t9,fn)=>bouton('outil12a petit',t9,fn,svg(dessins[d]))
    z.append(el2('div','fiche12a',el2('div','titre12a',make('strong','',F.nom),outil('moins','Réduire',()=>M.changer('s',1/1.12)),outil('plus','Agrandir',()=>M.changer('s',1.12)),outil('tourner','Tourner',()=>M.changer('r',15)),outil('miroir','Retourner',()=>M.changer('m')),outil('double','Lui donner une jumelle',()=>M.changer('double')),M.D.figs.length>1?outil('devant',M.choix<M.D.figs.length-1?'Passer devant':'Passer derrière',()=>M.changer('rang',M.choix<M.D.figs.length-1?1:-M.choix)):null,outil('ote','Retirer',()=>M.changer('ote'))),
     ...[0,1,2].slice(0,nb).map(i=>choixFil(['Fil principal','Deuxième fil','Troisième fil'][i],f.c[i],v=>modifier(()=>{f.c[i]=v})))))}
   const G=el2('div','genres12a',...Object.entries(B.genres).map(([k,n])=>coche(bouton('puce12a',n,()=>{M.genre=k;foley(1000,700,.04,.05);accorder()},n),M.genre===k)))
   const T9=el2('div','tuiles12a',...Object.entries(B.figures).filter(([,q])=>q.genre===M.genre).map(([k,q])=>bouton('tuile12a',q.nom,()=>{if(M.placer(k)){tone(520,780,.10,'triangle',.05);M.garder();tout();accorder()}},M.vignette(A.seule(k),96),make('span','',q.nom))))
   z.append(G,T9);return z},
  champ:()=>{
   const D=M.D,z=el2('div','page12a'),K=B.champs[D.champ.p],essai=k=>({fils:D.fils,champ:{...D.champ,p:k}})
   if(D.champ.p!=='sans'){for(let i=0;i<K.n;i++)z.append(choixFil(['Première couleur','Seconde couleur','Troisième couleur'][i],D.champ.c[i],v=>modifier(()=>{D.champ.c[i]=v})));z.append(choixFil('Bordure',D.champ.bord,v=>modifier(()=>{D.champ.bord=v}),'Sans'))
    z.append(el2('div','rang12a',make('span','nom12a','Forme sur la cape'),...[['ecu','Écu'],['tournoi','Targe'],['rond','Rond'],['losange','Losange'],['banniere','Bannière'],['carre','Carré']].map(([k,n])=>coche(bouton('puce12a',n,()=>modifier(()=>{D.champ.forme=k}),n),D.champ.forme===k))))}
   z.append(el2('div','tuiles12a',...Object.entries(B.champs).map(([k,q])=>coche(bouton('tuile12a',q.nom,()=>{modifier(()=>{D.champ.p=k});tone(440,660,.10,'triangle',.05)},M.vignette(essai(k),96),make('span','',q.nom)),D.champ.p===k))));return z},
  fils:()=>{
   const D=M.D,z=el2('div','page12a'),c0=D.fils[M.fil];z.append(el2('div','titre12a seul',make('strong','','Sur la bobine '+(M.fil+1)+' : '+nomFil(c0).toLowerCase())))
   const change=(c,fin=true)=>{if(D.fils[M.fil]===c)return;if(fin)retenir();D.fils[M.fil]=c;M.garder();tout();accorder()}
   z.append(el2('div','fils12a',...M.fils.map(([c,n])=>pastille(c,n,()=>{change(c);foley(1000,700,.04,.05)},c===c0))))
   if(typeof cuve12==='object'&&cuve12.roue)z.append(make('p','petit12a','Un autre fil ? Teins-le toi-même.'),cuve12.roue({valeur:c0,petite:true,pendant:c=>{if(!pose.roue){pose.roue=true;retenir()}D.fils[M.fil]=c;sale='tout';bientot()},fin:c=>{pose.roue=false;D.fils[M.fil]=c;M.garder();tout();accorder()}}))
   z.append(choixFil('Contour',D.cerne,v=>modifier(()=>{D.cerne=v}),'Sombre'));return z},
  autres:()=>{const z=el2('div','page12a'),v=A.vue(M.i);z.append(make('p','petit12a','Dans la ville et en duel en direct, les autres joueurs voient cette figure-ci, jamais ton dessin.'),el2('div','tuiles12a',...A.publiques.filter(k=>B.figures[k]).map(k=>coche(bouton('tuile12a',B.figures[k].nom,()=>{A.vus[M.i]=k;A.garder();tone(440,660,.10,'triangle',.05);accorder()},M.vignette(A.seule(k),96),make('span','',B.figures[k].nom)),v===k))));return z}}
 const noms12={figures:'Figures',champ:'Fond',fils:'Fils'}
 M.page12=(body,cta)=>{
  cta.hidden=true;if(!M.D||!M.pret){M.ouvrir(max(0,A.sien(book.worn)));M.pret=true}body.className='pane brodoir12a';$('#sheetNote').textContent=''
  doigts.clear();M.tient=M.vise=sale=null // une page repeinte sous le doigt ne garde pas ce doigt-là
  fondT=ouvrage=null;toile=make('canvas','toile12a pousse9');toile.width=toile.height=M.Q;toile.setAttribute('role','img');toile.setAttribute('aria-label','La toile de ton emblème')
  for(const [n,f] of [['pointerdown',bas],['pointermove',glisser],['pointerup',lever],['pointercancel',lever]])toile.addEventListener(n,f);toile.addEventListener('pointerleave',()=>{if(!M.tient&&M.vise){M.vise=null;montrer()}});toile.addEventListener('contextmenu',e=>e.preventDefault());toile.tabIndex=0;toile.addEventListener('keydown',touches);toile.addEventListener('blur',()=>{if(M.brode&&!manette.actif)M.empoigner(false)});M.brode=false
  const prise=bouton('prise12a','Prendre l’aiguille',()=>M.empoigner(true),make('span','','Broder ici'))
  const tiroirs=el2('div','tiroirs12a'),outils=el2('div','outils12a'),fils=el2('div','bobines12a'),onglets=el2('div','onglets12a'),fond=el2('div','defile12a');mot12=make('p','mot12a',aides[M.outil]);mot12.setAttribute('role','status')
  const autres=bouton('autres12a','Ce que voient les autres joueurs',()=>{M.page=M.page==='autres'?'figures':'autres';foley(900,600,.04,.05);accorder()})
  const outil=(k,n,fn,on,mot=n)=>coche(bouton('outil12a',n,fn,svg(dessins[k]),make('span','',mot)),on),prendre=k=>()=>{M.outil=k;if(k!=='main')M.choix=-1;foley(1000,700,.04,.05);montrer();accorder()}
  accorder=()=>{
   const D=M.D,p=fond.dataset.page===M.page?fond.scrollTop:0,vis=manette?.cible?.getAttribute?.('aria-label')
   tiroirs.replaceChildren(...[0,1,2].map(i=>{const q=i===M.i?D:A.tiroirs[i],plein=q&&!B.vide(q),b=bouton('tiroir12a','Emblème '+(i+1)+(plein?'':', toile vierge'),()=>{M.finir();if(i!==M.i){M.ouvrir(i);M.prendre=true;if(plein){M.garder(true)}fondT=ouvrage=null;tout();foley(900,600,.05,.06)}accorder()},plein?M.vignette(copie(q),88):make('b','','+'),make('span','',['I','II','III'][i]));if(plein&&book.worn===A.cle(i))b.append(make('em','','porté'));return coche(b,i===M.i)}))
   outils.replaceChildren(outil('aiguille','Broder',prendre('aiguille'),M.outil==='aiguille'),outil('ciseaux','Découdre',prendre('ciseaux'),M.outil==='ciseaux'),outil('remplir','Remplir d’un fil',prendre('remplir'),M.outil==='remplir','Remplir'),outil('main','Déplacer',prendre('main'),M.outil==='main'),
    M.outil==='main'?outil('ote','Tout retirer',()=>{modifier(()=>{M.D=B.propre({fils:D.fils});M.choix=-1})},false,'Vider'):outil(M.gros>1?'large':'fin',['Point fin','Point large','Gros point'][M.gros-1],()=>{M.gros=M.gros%3+1;foley(900,600,.04,.05);accorder()},false,['Point fin','Point large','Gros point'][M.gros-1]),
    outil('miroir','Broder des deux côtés à la fois',()=>{M.miroir=!M.miroir;foley(900,600,.04,.05);montrer();accorder()},M.miroir,'Miroir'),(b=>{b.disabled=!M.pile.length;return b})(outil('annuler','Annuler',()=>revenir(M.pile,M.suite))),(b=>{b.disabled=!M.suite.length;b.classList.add('envers12a');return b})(outil('annuler','Refaire',()=>revenir(M.suite,M.pile))))
   fils.replaceChildren(...D.fils.map((c,i)=>coche(bobine(c,i),i===M.fil)))
   onglets.replaceChildren(...Object.entries(noms12).map(([k,n])=>coche(bouton('onglet12a',n,()=>{M.page=k;foley(1000,700,.04,.05);accorder()},n),M.page===k)),coche(bouton('onglet12a vue12a',M.vue==='cape'?'Voir l’écu':'Voir la cape',()=>{M.vue=M.vue==='cape'?'ecu':'cape';foley(900,600,.05,.06);M.cadrer(true);accorder()},svg(dessins.voir),M.vue==='cape'?'Écu':'Cape'),false))
   const v=A.vue(M.i);autres.replaceChildren(M.vignette(A.seule(v),64),make('span','','Les autres joueurs ne voient pas ton dessin, mais cette figure toute faite.'),make('b','',M.page==='autres'?'Fermer':'Changer'))
   fond.replaceChildren((pages[M.page]||pages.figures)());fond.dataset.page=M.page;fond.scrollTop=p;aider();if(vis&&typeof manette==='object'&&manette.actif){const b=[...body.querySelectorAll('button')].find(o=>o.getAttribute('aria-label')===vis);if(b)manette.viser(b,false)}}
  body.replaceChildren(el2('div','etabli12a',el2('div','gauche12a',el2('div','cadre12a',el2('div','tambour12a',toile,prise)),mot12,fils,outils,autres),el2('div','droite12a',tiroirs,onglets,fond)));accorder();tout();M.placer9()}
 // ---- Au clavier et à la manette ----------------------------------------------------------------------------------------------------------------
 // La toile prise en main, on va de case en case : un coup pique, le suivant pique ailleurs. Une figure choisie se déplace de même. B, ou Échap, repose l'aiguille.
 const curseur={i:11,j:11};M.brode=false
 M.bouger=(x,y)=>{const f=M.outil==='main'?M.D.figs[M.choix]:null;if(f){if(!M.pousse){retenir();M.pousse=true}f.x=clamp(f.x+x*.045,-1.2,1.2);f.y=clamp(f.y+y*.045,-1.2,1.2);if(abs(f.x)<.02)f.x=0;tout(true);M.garder();return}
  curseur.i=clamp(curseur.i+x,0,N-1);curseur.j=clamp(curseur.j+y,0,N-1);M.vise=[curseur.i,curseur.j];montrer()}
 M.piquer=()=>{
  const {i,j}=curseur,x=(i+.5)*2/N-1,y=(j+.5)*2/N-1;M.pousse=false;if(M.outil==='main'){const n=M.D.figs.length;if(n){M.choix=(M.choix+1)%n;foley(900,600,.04,.05);tout();accorder()}return}
  retenir();let ok;if(M.outil==='remplir')ok=M.remplir(x,y);else{M.tient={outil:M.outil,ij:[i,j],vus:new Set(),n:0};tracer([i,j],[i,j]);ok=M.tient.n;M.tient=null;M.vise=[i,j]}
  if(!ok){M.pile.pop();foley(300,220,.05,.06);return}if(M.outil==='remplir'){piquer();lacher();tout()}else finirTrait();M.garder();accorder()}
 M.empoigner=on=>{M.brode=on;M.pousse=false;M.vise=on?[curseur.i,curseur.j]:null;if(on)dire(M.outil==='main'?'Le manche déplace la figure. A : la suivante.':'Le manche va de case en case. A pique, B repose l’aiguille.');toile?.parentNode?.classList.toggle('pris12a',on);tout()}
 // manette.js est lue après nous : on lui parle quand tout est lu.
 const relayer=()=>{if(M.relais||typeof manette!=='object')return;M.relais=true;const va=manette.aller,choix9=manette.choisir,retour9=manette.revenir,ici=()=>M.brode&&toile?.isConnected
  manette.aller=(P,x,y)=>{if(typeof cuve12==='object'&&cuve12.loupe){cuve12.loupe.bouger(x,y);return true}if(ici()){M.bouger(x,y);return true}return va(P,x,y)}
  manette.choisir=P=>{if(typeof cuve12==='object'&&cuve12.loupe){cuve12.loupe.prendre();return}if(ici()){M.piquer();return}choix9(P)}
  manette.revenir=P=>{if(typeof cuve12==='object'&&cuve12.loupe){cuve12.loupe.finir();return}if(ici()){M.empoigner(false);return}retour9(P)}}
 depart.quand(relayer)
 const touches=e=>{const d={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key];if(d){if(!M.brode)M.empoigner(true);M.bouger(...d)}else if(e.key===' '||e.key==='Enter'){if(!M.brode)M.empoigner(true);else M.piquer()}else if((e.ctrlKey||e.metaKey)&&e.key==='z')revenir(M.pile,M.suite);else if(e.key==='Escape'&&M.brode)M.empoigner(false);else return;e.preventDefault();e.stopPropagation()}
 // ---- La vue sur soi --------------------------------------------------------------------------------------------------------------------------------
 // De dos pour la cape ; de face, l'écu levé, quand on veut le voir. Sans écu armorié, on en essaie un : rien ne s'achète ici.
 const ouvert=()=>typeof sheet==='object'&&sheet?.tab==='embleme'&&sheet.turn!==undefined
 // Une grande fiche mesure la place qu'elle laisse : le chevalier se tient au milieu (sheet.libre, lu par frameSheet), et l'œil recule d'autant qu'il faut pour le voir en entier.
 M.mesurer=()=>{if(!dom||!sheet?.large)return;const r=$('#boutique')?.getBoundingClientRect?.();if(!r?.width)return;const haut=r.top>innerHeight*.2;sheet.libre={haut,part:.5-(haut?r.top/2/innerHeight:r.left/2/innerWidth),k:max(1,haut?.58*innerHeight/r.top:.485*innerHeight/max(60,r.left))}}
 M.loin=z=>z*(sheet?.libre?.k||1)
 M.cadreurs={embleme:()=>M.cadrer()};M.placer9=()=>{M.mesurer();M.cadreurs[sheet?.tab]?.()}
 if(dom&&typeof addEventListener==='function')addEventListener('resize',()=>{if(sheet?.large){M.placer9();setTimeout(M.placer9,320)}})
 M.cadrer=(change=false)=>{if(!ouvert())return;const b=gateAngle+sheet.shop.facing,ecu=M.vue==='ecu';sheet.turn=b+(ecu?-.62:PI-.28);sheet.yaw=b+PI+.3;sheet.zoom=M.loin(ecu?4.1:4.3);a.armed=ecu;equip(a,'sword');a.armed=ecu
  if(change){if(ecu&&!armorie()){dress(a,{...myLook(),ecu:'ecu'});dire('Un écu armorié montre ton emblème : la heaumière en vend.')}else redress()}}
 {const cadre=aim;aim=function(){cadre();sheet.large=sheet.tab==='embleme';if(sheet.large)M.cadrer()}} // teinturier.js et penderie.js, lues ensuite, disent la même chose de leur page
 {const ferme=closeSheet;closeSheet=function(){M.finir();M.pret=false;toile=null;ferme()}}
 if(typeof glisse==='object')glisse.zones+=',.defile12a' // nos listes montrent aussi qu'il reste à voir, et se tirent à la souris
 wares.embleme={label:'Emblème',items:{}}
 panes.embleme=(body,cta)=>M.page12(body,cta)
 // Chez Odile, et devant le miroir : la page passe juste avant les broderies de l'arène.
 for(const o of [shops.find(s=>s.id==='tailleur')].filter(Boolean))if(!o.tabs.includes('embleme'))o.tabs.splice(o.tabs.indexOf('blason'),0,'embleme')
 {const ouvre=openSheet;openSheet=function(shop,...o){if(shop.tabs?.includes('blason')&&!shop.tabs.includes('embleme'))shop.tabs.splice(shop.tabs.indexOf('blason'),0,'embleme');return ouvre(shop,...o)}}
 listeners.push(name=>{if(name==='partie'){M.pret=false;M.D=null}})
}
//@@ teinturier.js
'use strict'
// Le teinturier : la page « Teintures », chez Odile et au miroir. On choisit une pièce, un pot, une couleur ; elle se voit aussitôt sur soi, en pleine lumière. Essayer ne coûte rien.
// Une teinte se paie une fois, puis elle est à soi pour toujours : la fiole reste sur l'étagère. Les noms teints et ce que chaque matière supporte : cuve.js.
//   cuve12.roue({valeur,matiere,petite,pendant,fin})   la roue pour le pouce : l'anneau des teintes, la vivacité, la clarté ; pendant(c) sous le doigt, fin(c) quand il se lève
//   cuve12.pipette(fin)                                prendre une couleur dans le décor : le prochain toucher la choisit
//   cuve12.page                                        ce que la page montre et ce que l'on essaie
{
 const C=cuve12,{svg,el2,bouton,coche,hexa}=brodoir12.outils,{floor,round}=Math,dom=typeof document.createElement==='function'&&!!document.body&&typeof document.body.append==='function'
 const D=C.page={lot:'armure',canal:'m',E:null,pile:[]},vide={x:{}},articles=['armure','cape','cimier','lame']
 const lots={armure:'Armure',cape:'Cape',cimier:'Cimier',lame:'Lame',harnais:'Harnais',collier:'Collier'}
 const monte=()=>purse.worn.monture!=='pied'?purse.worn.monture:purse.owned.monture.find(k=>k!=='pied'),aBete=()=>purse.worn.compagnon!=='seul'
 const sans=k=>k==='harnais'||k==='collier',de=k=>sans(k)?vide:wares[k].items
 // ---- Ce que l'on essaie --------------------------------------------------------------------------------------------
 const ouvrir=()=>{D.E={};for(const k of articles)D.E[k]=purse.worn[k];D.E.harnais=purse.harnais||'';D.E.collier=purse.collier||'';D.pile=[]}
 const lire=k=>C.lire(k,sans(k)?D.E[k]||'x':D.E[k],de(k))||{base:sans(k)?'x':starter[k],c:{}}
 const ecrire=(k,b,c)=>{const r=C.ecrire(k,b,c,de(k));D.E[k]=sans(k)&&r==='x'?'':r}
 // Les canaux d'une pièce. Une cape unie n'a pas de motif à teindre.
 const canaux=k=>Object.entries(C.canaux[k]).filter(([l])=>!(k==='cape'&&l==='s'&&!wares.cape.items[lire(k).base]?.motif))
 // La couleur que porte aujourd'hui un pot : la sienne, ou celle dont il hérite.
 const valeur=(k,l)=>{
  const cape=wares.cape.items[D.E.cape],champ=C.canaux[k][l][1];if(sans(k)){const o=C.fils(k,D.E[k]);return o[champ]??(l==='s'?cape.second??cape.hem:champ==='metal'?0xf0b040:champ==='cuir'?0x6a3a22:cape.main)}
  const o=wares[k].items[D.E[k]];if(o[champ]!==undefined)return o[champ];if(k==='armure')return l==='t'?cape.main:l==='d'?cape.second??paler(cape.main):suitRoles.leather[0];return k==='cape'&&l==='d'?cape.second!==undefined?cape.second:fondre(cape.main,luisance9(cape.main)>.6?0x8a6a4a:0xffffff,.22):0xffffff}
 const matiere=()=>C.canaux[D.lot][D.canal][2]
 // Se regarder. D'un seul trait, au plus une fois par image.
 let prevu=0;const montrer=()=>{prevu=0;if(!D.E)return;dress(a,{...myLook(),...D.E});(a.ride?.horse||a.ride)?.dress?.(a.look)}
 const bientot=()=>{if(!prevu)prevu=requestAnimationFrame(montrer)}
 const poser=(l,c)=>{const q=lire(D.lot),k={...q.c};if(c===null)delete k[l];else k[l]=l==='f'?c:C.sage(C.canaux[D.lot][l][2],c);ecrire(D.lot,q.base,k)}
 const retenir=()=>{D.pile.push(JSON.stringify([D.E,D.lot,D.canal]));if(D.pile.length>60)D.pile.shift()}
 const changer=f=>{retenir();f();montrer();dire()}
 // ---- Le prix -----------------------------------------------------------------------------------------------------------
 const nouvelles=()=>{const N=new Set();for(const k in D.E)if(D.E[k]!==(sans(k)?purse[k]||'':purse.worn[k]))for(const c of C.neuves(k,D.E[k]))N.add(c);return [...N]},change=()=>!!D.E&&Object.keys(D.E).some(k=>D.E[k]!==(sans(k)?purse[k]||'':purse.worn[k]))
 // Teindre pour de bon : les fioles neuves se paient, la pièce garde sa teinte même quand on la range.
 D.teindre=()=>{
  if(!change())return false;const N=nouvelles(),prix=N.length*C.prix;if(purse.coins<prix)return false
  purse.coins-=prix;purse.flacons=[...purse.flacons,...N].slice(-160);for(const k of articles){const b=souche12(D.E[k]);purse.worn[k]=D.E[k];if(D.E[k]===b)delete purse.teints[k][b];else purse.teints[k][b]=D.E[k]}
  purse.harnais=D.E.harnais;purse.collier=D.E.collier;savePurse();D.pile=[];redress();signal('look',{});if(typeof fillWardrobe==='function')fillWardrobe();return true}
 // ---- La roue ---------------------------------------------------------------------------------------------------------------
 // L'anneau montre les teintes telles que la matière les prendra ; au milieu, la goutte. Dessous, la vivacité et la clarté, avec de quoi y aller cran par cran.
 C.roue=({valeur:c0=0x2f70d2,matiere:m='drap',petite=false,pendant=()=>{},fin=()=>{}}={})=>{
  let [h,s,v]=C.tvc(c0),dernier=c0,tient=false,prevu=0;const juste=m===null?c=>c:c=>C.sage(m,c),val=()=>juste(C.de(h,s,v))
  const anneau=make('div','anneau12a pousse9'),goutte=make('i','goutte12a'),bille=make('b','bille12a'),boite=el2('div','roue12a'+(petite?' petite':''));anneau.append(goutte,bille)
  const reglette=nom=>{const p=make('div','piste12a pousse9'),b=make('b','bille12a');p.append(b);p.setAttribute('role','slider');p.setAttribute('aria-label',nom);return {p,b}},V=reglette('Vivacité'),K=reglette('Clarté')
  const suite=(n,f)=>[...Array(n+1)].map((_,i)=>hexa(juste(f(i/n)))).join(',')
  const peindre=()=>{const c=val(),r=.415,x=h*tau;anneau.style.background='conic-gradient('+suite(24,k=>C.de(k,max(.55,s),max(.55,v)))+')';goutte.style.setProperty('--c',hexa(c));bille.style.left=50+r*100*sin(x)+'%';bille.style.top=50-r*100*cos(x)+'%';bille.style.setProperty('--c',hexa(juste(C.de(h,max(.6,s),max(.6,v)))))
   V.p.style.background='linear-gradient(90deg,'+suite(8,k=>C.de(h,k,v))+')';K.p.style.background='linear-gradient(90deg,'+suite(8,k=>C.de(h,s,k))+')';for(const [o,k] of [[V,s],[K,v]]){o.b.style.left='calc('+k*100+'% + '+(.5-k)*30+'px)';o.b.style.setProperty('--c',hexa(c));o.p.setAttribute('aria-valuenow',round(k*100))}}
  const dire=()=>{peindre();if(prevu)return;prevu=requestAnimationFrame(()=>{prevu=0;const c=val();if(c!==dernier&&tient){dernier=c;pendant(c)}})},lever=()=>{if(!tient)return;tient=false;if(prevu){cancelAnimationFrame(prevu);prevu=0}dernier=val();fin(dernier)}
  const suivre=(o,f)=>{o.addEventListener('pointerdown',e=>{if(e.button>0)return;e.preventDefault();o.setPointerCapture?.(e.pointerId);tient=true;f(e,true);dire()});o.addEventListener('pointermove',e=>{if(tient&&(o.hasPointerCapture?.(e.pointerId)??true)){f(e);dire()}});for(const n of ['pointerup','pointercancel','lostpointercapture'])o.addEventListener(n,lever)}
  suivre(anneau,e=>{const r=anneau.getBoundingClientRect(),x=e.clientX-r.left-r.width/2,y=e.clientY-r.top-r.height/2;if(hypot(x,y)<r.width*.12)return;h=((atan2(x,-y)/tau)+1)%1;if(s<.12)s=.6;if(v<.2)v=.55})
  const part=(o,e)=>{const r=o.getBoundingClientRect();return clamp((e.clientX-r.left-15)/(r.width-30))};suivre(V.p,e=>{s=part(V.p,e)});suivre(K.p,e=>{v=part(K.p,e)})
  const cran=(nom,sig,f)=>bouton('cran12a',nom,()=>{f();peindre();foley(1000,700,.04,.05);dernier=val();fin(dernier)},sig)
  boite.append(el2('div','cercle12a',anneau,cran('Teinte précédente','‹',()=>{h=(h+1-1/36)%1}),cran('Teinte suivante','›',()=>{h=(h+1/36)%1})),el2('div','reglages12a',make('span','nom12a','Vivacité'),cran('Moins vif','−',()=>{s=clamp(s-.08)}),V.p,cran('Plus vif','+',()=>{s=clamp(s+.08)}),make('span','nom12a','Clarté'),cran('Plus sombre','−',()=>{v=clamp(v-.06)}),K.p,cran('Plus clair','+',()=>{v=clamp(v+.06)})))
  boite.mettre=c=>{[h,s,v]=(([a,b,d])=>[b<.02?h:a,b,d])(C.tvc(c));dernier=c;peindre()};peindre();return boite}
 // ---- La pipette -------------------------------------------------------------------------------------------------------------
 // Un voile invisible prend le prochain toucher ; une loupe montre la couleur qui est dessous. L'image se redessine pour être lue : dix fois par seconde au plus.
 const lirePixel=(x,y)=>{const g=R.getContext?.();if(!g?.readPixels)return null;const r=R.domElement.getBoundingClientRect(),k=R.domElement.width/r.width,n=5,B=new Uint8Array(n*n*4);R.setRenderTarget(null);R.render(world,camera);g.readPixels(round((x-r.left)*k)-2,round((r.bottom-y)*k)-2,n,n,g.RGBA,g.UNSIGNED_BYTE,B);let q=[0,0,0];for(let i=0;i<B.length;i+=4)for(let c=0;c<3;c++)q[c]+=B[i+c]/(n*n);return (round(q[0])<<16|round(q[1])<<8|round(q[2]))>>>0}
 C.pipette=fin=>{
  if(!dom)return;const voile=make('div','pipette12a pousse9'),loupe=make('i','loupe12a');let c=null,t0=0,pose9=false;voile.append(loupe,make('p','','Touche une couleur du décor'));document.body.append(voile)
  // Au-dessus de la fiche, on prend la couleur du pot que l'on touche ; ailleurs, celle du décor.
  const lire9=(x,y)=>{voile.style.pointerEvents='none';const o=document.elementFromPoint(x,y);voile.style.pointerEvents='';if(!o||o===R.domElement||!o.closest('.sheet'))return lirePixel(x,y);const p=o.closest('[style*="--c"]')?.style.getPropertyValue('--c').trim();return /^#[0-9a-f]{6}$/i.test(p||'')?parseInt(p.slice(1),16):null}
  const annule=bouton('geste12a','Annuler',()=>finir(),make('span','','Annuler'));for(const n of ['pointerdown','pointerup'])annule.addEventListener(n,e=>e.stopPropagation());voile.append(annule)
  const voir=e=>{const n=performance.now();loupe.style.left=e.clientX+'px';loupe.style.top=e.clientY+'px';loupe.classList.add('la');if(n-t0>90){t0=n;c=lire9(e.clientX,e.clientY)??c;if(c!==null)loupe.style.setProperty('--c',hexa(c))}},finir=()=>{voile.remove();removeEventListener('keydown',ech,true);C.loupe=D.voile=null},ech=e=>{if(e.code==='Escape'){e.stopImmediatePropagation();finir()}}
  voile.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();pose9=true; /* sinon le décor, dessous, prend le doigt pour tourner la vue */voile.setPointerCapture?.(e.pointerId);t0=0;voir(e)});voile.addEventListener('pointermove',voir);voile.addEventListener('pointerup',e=>{if(!pose9)return;t0=0;voir(e);finir();if(c!==null)fin(c)});voile.addEventListener('pointercancel',finir);addEventListener('keydown',ech,true);D.voile=finir
  // À la manette, le manche promène la loupe et A choisit (brodoir.js lui passe la main).
  let x=innerWidth*.22,y=innerHeight*.5;C.loupe={bouger(u,v){x=clamp(x+u*innerWidth*.025,4,innerWidth-4);y=clamp(y+v*innerHeight*.03,4,innerHeight-4);t0=0;voir({clientX:x,clientY:y})},prendre(){this.bouger(0,0);finir();if(c!==null)fin(c)},finir};if(manette?.actif)C.loupe.bouger(0,0)}
 // ---- La page ---------------------------------------------------------------------------------------------------------------------
 const pot=(c,titre,fn,on=false,cls='')=>{const b=bouton('pot12a '+cls,titre,fn);b.style.setProperty('--c',hexa(c));return coche(b,on)}
 const prendre=c=>changer(()=>{poser(D.canal,c);foley(900,600,.05,.06);tone(300+rand()*60,180,.09,'sine',.03)}) // une goutte tombe dans la cuve
 const etagere=(titre,L,cls='')=>L.length?el2('div','etagere12a',make('span','nom12a',titre),el2('div','pots12a',...L.map(([nom,c,fn])=>{const vu=C.sage(matiere(),c);return pot(vu,nom,fn||(()=>prendre(c)),vu===valeur(D.lot,D.canal),cls)}))):null
 let dire=()=>{}
 D.montrerPage=(body,cta)=>{
  if(!D.E)ouvrir();body.className='pane teint12a';$('#sheetNote').textContent='';cta.hidden=false
  if(D.lot==='harnais'&&!monte()||D.lot==='collier'&&!aBete())D.lot='armure';if(!C.canaux[D.lot][D.canal]||!canaux(D.lot).some(([l])=>l===D.canal))D.canal=canaux(D.lot)[0][0]
  const rayons=el2('div','rayons12a'),bases=el2('div','bases12a'),rail=el2('div','rail13a',bases),pots=el2('div','canaux12a'),cuve=el2('div','bassin12a'),choix=el2('div','defile12a'),gestes=el2('div','gestes12a');let roue=null,cleRoue='',va13=true
  dire=()=>{
   const k=D.lot,q=lire(k),vis=manette?.cible?.getAttribute?.('aria-label'),y=choix.scrollTop,m=matiere(),cape=wares.cape.items[D.E.cape]
   rayons.replaceChildren(...Object.entries(lots).filter(([l])=>l==='harnais'?monte():l==='collier'?aBete():true).map(([l,n])=>coche(bouton('puce12a',n,()=>{if(D.lot===l)return;D.lot=l;D.canal=canaux(l)[0][0];foley(1000,700,.04,.05);aim();montrer();choix.scrollTop=0;dire()},n),l===k)))
   // Les pièces que l'on possède : leur forme, leur motif. Celle que l'on touche garde ses propres teintes.
   const L=sans(k)?[]:purse.owned[k];rail.hidden=bases.hidden=L.length<2;if(bases.dataset.cle!==k+L.length||bases.dataset.la!==q.base){const neuf=bases.dataset.cle!==k+L.length;bases.dataset.cle=k+L.length;bases.dataset.la=q.base;const x=bases.scrollLeft;bases.style.setProperty('--n13',L.length);bases.replaceChildren(...L.map(id=>coche(bouton('base12a',wares[k].items[id].name,()=>changer(()=>{D.E[k]=C.mien(k,id);if(!canaux(k).some(([l])=>l===D.canal))D.canal='m';foley(1300,700,.10,.08)}),swatch(k,C.mien(k,id)),make('span','',wares[k].items[id].name)),id===q.base)));bases.scrollLeft=x;if(neuf)va13=true}
   pots.replaceChildren(...canaux(k).map(([l,[n]])=>coche(el2('button','canal12a',(b=>{b.style.setProperty('--c',hexa(valeur(k,l)));b.className='pot12a grand '+C.canaux[k][l][2];return b})(make('i')),make('span','',n)),l===D.canal)));[...pots.children].forEach((b,i)=>{const l=canaux(k)[i][0];b.type='button';b.setAttribute('aria-label',C.canaux[k][l][0]);b.onclick=()=>{D.canal=l;foley(1000,700,.04,.05);dire()}})
   const cle=k+D.canal;if(cleRoue!==cle){cleRoue=cle;let avant=null;roue=C.roue({valeur:valeur(k,D.canal),matiere:m,pendant:c=>{if(!avant){avant=JSON.stringify([D.E,D.lot,D.canal]);a.cape.essai?.(true)}poser(D.canal,c);bientot();potVif(valeur(D.lot,D.canal))},fin:c=>{D.pile.push(avant||JSON.stringify([D.E,D.lot,D.canal]));avant=null;poser(D.canal,c);a.cape.essai?.(false);montrer();dire()}});cuve.replaceChildren(roue)}else roue.mettre(valeur(k,D.canal))
   const potVif=c=>pots.querySelector('.on .pot12a')?.style.setProperty('--c',hexa(c))
   let fini=null,metaux=null,cuirs=null,fioles=null
   if(k==='armure'&&(D.canal==='m'||D.canal==='l')){if(D.canal==='m')fini=el2('div','etagere12a',make('span','nom12a','Fini'),el2('div','pots12a',...Object.entries(C.finis).map(([f,n])=>coche(bouton('puce12a',n,()=>changer(()=>{poser('f',f==='p'?null:f);tone(900,1200,.12,'triangle',.04)}),n),(q.c.f||'p')===f))))
    metaux=etagere('Métaux',C.metaux.map(([n,c,l,f])=>[n,c,()=>changer(()=>{poser(D.canal,c);if(D.canal==='m'){poser('l',l);poser('f',f==='p'?null:f)}tone(660,990,.16,'triangle',.05)})]),'metal')}
   if(k==='harnais'&&D.canal==='g')metaux=etagere('Métaux',C.metaux.filter(o=>o[3]!=='e').map(([n,c])=>[n,c]),'metal')
   if(m==='cuir')cuirs=etagere('Cuirs',C.cuirs,'cuir')
   const moi=k==='cape'?valeur(k,D.canal):null,vus=[...new Set([cape.main,cape.second,cape.doublure,cape.hem].filter(c=>c!==undefined&&c!==moi))],comme=etagere(k==='cape'?'Comme le reste de ma cape':'Comme ma cape',vus.map((c,i)=>['Comme ma cape'+(i?', '+(i+1):''),c]))
   if(purse.flacons.length)fioles=etagere('Tes fioles',[...purse.flacons].reverse().slice(0,24).map(c=>['Ta fiole',c]),'fiole')
   const mois=new Date().getMonth(),s0=floor(((mois+10)%12)/3),[la,...plus]=[0,1,2,3].map(i=>{const [n,S]=C.saisons[(s0+i)%4];return etagere(n,S.map((c,j)=>[n+' '+(j+1),c]))})
   // Sur un téléphone, la couleur d'abord : une rangée entière de nuances sous les yeux ; le fini, les couleurs déjà sur soi et les vignettes des pièces passent après.
   const petit=petit13(),R9=petit?[metaux,cuirs,fini,fioles,la,comme,...plus]:[fini,metaux,cuirs,comme,fioles,la,...plus]
   const x9=bases.scrollLeft;choix.replaceChildren(...R9.filter(Boolean),...(petit&&!bases.hidden?[el2('div','etagere12a',make('span','nom12a','Tes '+{armure:'armures',cape:'capes',cimier:'cimiers',lame:'lames'}[k]),rail)]:[]));choix.scrollTop=y;bases.scrollLeft=x9
   if(va13&&bases.clientWidth){va13=false;const on=bases.querySelector('.on'),i=on?[...bases.children].indexOf(on):0,vus=Math.round(bases.clientWidth/max(1,on?.offsetWidth||80));bases.scrollLeft=i<vus?0:on.offsetLeft-bases.children[0].offsetLeft} // en arrivant sur un rayon, la pièce portée est sous les yeux
   reste13()
   const change9=q.c&&Object.keys(q.c).length>0;gestes.replaceChildren((b=>{b.disabled=!D.pile.length;return b})(bouton('geste12a','Annuler',()=>{const p=D.pile.pop();if(!p)return;[D.E,D.lot,D.canal]=JSON.parse(p);cleRoue='';foley(700,500,.05,.06);aim();montrer();dire()},svg(brodoir12.dessins.annuler),make('span','','Annuler'))),
    bouton('geste12a','Prendre une couleur dans le décor',()=>C.pipette(prendre),svg('<path class="p" d="M20 4.500a4.500 4.500 0 0 1 7.500 7.500l-4 4-7.500-7.500z"/><path d="M17.500 10 6.500 21c-1.500 1.500-1.200 3-2.500 6.500 3.500-1.300 5-1 6.500-2.500l11-11"/>'),make('span','','Pipette')),
    (b=>{b.disabled=!change9;return b})(bouton('geste12a','Rendre ses couleurs d’origine',()=>changer(()=>{ecrire(k,q.base,{});cleRoue='';foley(500,900,.14,.08)}),svg('<path class="p" d="M16 4c5 6.500 8.500 10.500 8.500 15a8.500 8.500 0 0 1-17 0C7.500 14.500 11 10.500 16 4z"/><path d="M11.500 20a4.500 4.500 0 0 0 4.500 4.500"/>'),make('span','','D’origine'))))
   const N=nouvelles().length,prix=N*C.prix,manque=prix-purse.coins;setText('#purseCount2',String(purse.coins));cta.disabled=!change()||manque>0;cta.textContent=!change()?'Rien à teindre':manque>0?'Il te manque '+manque+' pièces':prix?'Teindre · '+prix:'Garder ces teintes'
   $('#sheetNote').textContent=!change()?'Essayer ne coûte rien.':N?(N>1?N+' teintes neuves':'Une teinte neuve')+', à toi pour toujours.':'Ces teintes sont déjà à toi.'
   if(vis&&typeof manette==='object'&&manette.actif){const b=[...body.querySelectorAll('button')].find(o=>o.getAttribute('aria-label')===vis);if(b)manette.viser(b,false)}}
  // Il en reste sur les côtés : une flèche le dit, dans la marge.
  const reste13=()=>{const r=typeof glisse==='object'?glisse.reste(bases,3):'';if(rail.dataset.reste!==r)rail.dataset.reste=r};bases.addEventListener('scroll',reste13,{passive:true})
  cta.onclick=()=>{const prix=nouvelles().length;if(!D.teindre())return;if(prix)coinSound();foley(420,240,.30,.14);tone(523,784,.18,'triangle',.05);cheer(.6);burst(a,a.h+PI,'block');cleRoue='';bases.dataset.cle='';montrer();dire()}
  body.replaceChildren(rayons,el2('div','etabli12a',el2('div','gauche12a',cuve,gestes),el2('div','droite12a',petit13()?null:rail,pots,choix)));tourne13=petit13();dire();montrer();brodoir12.placer9()}
 // Un téléphone que l'on tourne : la page se range autrement.
 let tourne13=false;const petit13=()=>(innerWidth<=680&&innerHeight>innerWidth*.8)||innerHeight<=520;if(dom&&typeof addEventListener==='function')addEventListener('resize',()=>{if(sheet?.tab==='teinture'&&petit13()!==tourne13)renderSheet()})
 // ---- La vue sur soi ---------------------------------------------------------------------------------------------------------------------
 const cadrer=()=>{
  const b=gateAngle+sheet.shop.facing,k=D.lot;sheet.turn=b+(k==='cape'?PI-.28:k==='harnais'?.84:k==='lame'?.40:k==='collier'?.22:.26);sheet.yaw=b+PI+.3;sheet.zoom=brodoir12.loin({armure:4.5,cape:4.3,cimier:3.9,lame:4.3,harnais:7.3,collier:3.5}[k])
  if(k==='harnais'){const m=monte();if(m&&a.ride?.kind!==m)mountUp(a,m,true)}else dismount(a,true);a.armed=k==='lame';equip(a,'sword');a.armed=k==='lame'}
 brodoir12.cadreurs.teinture=cadrer
 {const cadre=aim;aim=function(){cadre();if(sheet?.tab==='teinture'){sheet.large=true;cadrer()}else{D.E=null;D.voile?.()}}} // quitter la page sans teindre, c'est ne rien changer
 {const ferme=closeSheet;closeSheet=function(){D.voile?.();D.voile=null;D.E=null;a.cape.essai?.(false);if(sheet?.tab==='teinture'&&D.lot==='harnais'&&purse.worn.monture==='pied')dismount(a,true);ferme()}}
 wares.teinture={label:'Teintures',items:{}}
 panes.teinture=(body,cta)=>D.montrerPage(body,cta)
 // Chez Odile et au miroir. Au miroir, l'onglet vient juste après la cape.
 const glisser=o=>{if(o.tabs?.includes('cape')&&!o.tabs.includes('teinture'))o.tabs.splice(o.tabs.indexOf('cape')+1,0,'teinture')}
 for(const o of [shops.find(s=>s.id==='tailleur')].filter(Boolean))glisser(o)
 {const ouvre=openSheet;openSheet=function(shop,...o){if(shop.id==='armoire'||shop.id==='tailleur')glisser(shop);return ouvre(shop,...o)}}
 listeners.push(name=>{if(name==='partie')D.E=null})
 // « Tout débloquer » remplit aussi l'étagère.
 depart.quand(()=>{if(typeof banc10==='object')banc10.suites.push(()=>{purse.flacons=[...new Set([...C.metaux.flatMap(o=>[o[1],o[2]]),...C.cuirs.map(o=>o[1]),...C.saisons.flatMap(o=>o[1]),...purse.flacons])].slice(-160)})})
}
//@@ penderie.js
'use strict'
// La penderie. Douze tenues complètes, chacune avec sa photo et un nom choisi dans une liste : armure, heaume, écu, cape, cimier, lame, emblème, teintes, arme, compagnon, monture.
// On range celle que l'on porte ; on en remet une d'un toucher, au miroir, chez Odile, ou depuis les Réglages du menu. Une tenue ne donne que ce que l'on possède déjà.
//   penderie12.tenues        [{n:nom, w:{ce que l'on porte}, b:emblème, h:harnais, c:collier}]      penderie12.noms   les noms possibles
//   penderie12.ranger(i)     range la tenue portée, à la place de la i-ième s'il y en a une           penderie12.mettre(i)   la remet ; vrai si c'est fait
//   penderie12.portee()      le rang de la tenue que l'on a sur le dos, sinon -1                     penderie12.image(i)    sa photo
const penderie12={tenues:[],max:12,choix:-1,renomme:false,
 noms:['Grand tournoi','Habits du dimanche','Veille de bataille','Bal des moissons','Nuit de garde','Matin de brume','Retour de chasse','Fête au village','Cœur de lion','Vent du large','Neige fraîche','Feu de camp','Ombre du bois','Roi d’un jour','Rose des vents','Premier duel','Longue route','Soleil de midi','Soir d’orage','Or et velours','Fer et cuir','Loup des neiges','Dragon rouge','Bleu roi','Vert des prés','Tout en noir','Blanc d’hermine','Printemps','Été','Automne','Hiver','Escorte royale','Visite à un ami','Jour de marché','Au coin du feu','La revanche','Porte-bonheur','Tenue secrète','Champion','Chevalier errant']}
{
 const P=penderie12,{floor}=Math,dom=typeof document.createElement==='function'&&!!document.body&&typeof document.body.append==='function',rayons=['armure','heaume','ecu','cape','cimier','lame','arme','compagnon','monture','parure']
 // ---- Garder, relire ---------------------------------------------------------------------------------------------
 const lire=o=>{
  if(!o||typeof o!=='object'||!o.w||typeof o.w!=='object')return null;const w={};for(const k of rayons){const id=o.w[k],r=typeof id==='string'?cuve12.canaux[k]?cuve12.relire(k,id):wares[k].items[id]?id:null:null;w[k]=r||starter[k]}
  return {n:Number.isInteger(o.n)&&P.noms[o.n]?o.n:0,w,b:typeof o.b==='string'&&(blasons[o.b]||/^mien[123](\.\d+)?$/.test(o.b))?o.b:'croix',h:cuve12.seul('harnais',o.h),c:cuve12.seul('collier',o.c)}}
 P.ouvrir=v=>{P.tenues.splice(0,P.tenues.length,...(Array.isArray(v)?v:[]).map(lire).filter(Boolean).slice(0,P.max));P.choix=-1;P.renomme=false}
 P.garder=()=>keep.set('penderie',P.tenues)
 const actuelle=n=>({n,w:Object.fromEntries(rayons.map(k=>[k,purse.worn[k]])),b:book.worn,h:purse.harnais||'',c:purse.collier||''})
 // Un emblème retouché reste le même emblème : la tenue prend sa dernière version.
 const blasonDe=b=>armorial12.sien(b)>=0?armorial12.juste(b):book.won.includes(b)?b:null
 const juste=o=>({...o.w,blason:blasonDe(o.b)||'croix',harnais:o.h,collier:o.c})
 P.look=i=>P.tenues[i]?juste(P.tenues[i]):myLook()
 P.portee=()=>{const m=JSON.stringify(juste(actuelle(0)));return P.tenues.findIndex(o=>JSON.stringify(juste(o))===m)}
 // Un nom pas encore pris, au hasard des couleurs que l'on porte.
 const nomLibre=()=>{const pris=new Set(P.tenues.map(o=>o.n));let n=(wares.cape.items[purse.worn.cape].main*7+P.tenues.length*11)%P.noms.length;for(let i=0;i<P.noms.length&&pris.has(n);i++)n=(n+1)%P.noms.length;return n}
 P.ranger=(i=-1)=>{if(i<0&&P.tenues.length>=P.max)return -1;if(i>=0&&P.tenues[i])P.tenues[i]=actuelle(P.tenues[i].n);else{P.tenues.push(actuelle(nomLibre()));i=P.tenues.length-1}P.garder();return i}
 // Remettre : seulement ce qui est à soi. Ce qui manquerait (une autre partie, une vieille sauvegarde) garde ce que l'on porte.
 P.mettre=i=>{
  const o=P.tenues[i];if(!o)return false;for(const k of rayons){const id=o.w[k];if(purse.owned[k]?.includes(souche12(id))){purse.worn[k]=id;if(purse.teints?.[k])if(id===souche12(id))delete purse.teints[k][id];else purse.teints[k][souche12(id)]=id}}
  const b=blasonDe(o.b);if(b){book.worn=b;keep.set('blasons',book)}purse.harnais=o.h;purse.collier=o.c;savePurse();if(cuve12.page)cuve12.page.E=null;redress();if(typeof fillWardrobe==='function')fillWardrobe();signal('look',{});return true}
 P.retirer=i=>{if(!P.tenues[i])return;P.tenues.splice(i,1);P.choix=-1;P.garder()}
 P.nommer=(i,n)=>{if(P.tenues[i]&&P.noms[n]){P.tenues[i].n=n;P.garder()}}
 // La photo : la tenue entière, prise dans la vitrine comme celles du magasin. Elle se refait quand la tenue change.
 P.image=i=>{const o=P.tenues[i];return R.software||typeof HTMLCanvasElement!=='function'?make('i','swatch'):still('tenue',JSON.stringify(juste(o)))}
 // ---- La page ------------------------------------------------------------------------------------------------------------
 const {svg,el2,bouton,coche}=brodoir12.outils
 const enfiler=i=>{if(!P.mettre(i))return false;P.choix=i;foley(1300,700,.14,.11);tone(523,784,.14,'triangle',.05);burst(a,a.h+PI,'block');cheer(.5);return true}
 const cintre='<path d="M16 9.500c0-3 4-2.500 4-5.200A3.600 3.600 0 0 0 12.800 4M16 9.500 4 19.500c-1.500 1.300-.8 3 1 3h22c1.800 0 2.500-1.700 1-3z"/>'
 const carte=(o,i,fn,porte)=>{const b=bouton('tenue12a',P.noms[o.n]+(porte?', portée':''),fn,P.image(i),make('span','',P.noms[o.n]));if(porte)b.append(make('em','','portée'));return b}
 P.page=(body,cta)=>{
  cta.hidden=true;body.className='pane penderie12a';const porte=P.portee();if(P.choix<0||!P.tenues[P.choix])P.choix=porte;const c=P.choix,o=P.tenues[c],refaire=()=>renderSheet()
  $('#sheetNote').textContent=P.tenues.length?porte<0?'Ta tenue du moment n’est pas encore rangée.':'Touche une tenue : elle est sur toi.':'Range ici tes tenues, pour les remettre d’un seul toucher.'
  const neuve=bouton('tenue12a neuve','Ranger ta tenue ici',()=>{const i=P.ranger();if(i<0)return;P.choix=i;P.renomme=true;foley(700,400,.16,.10);tone(440,660,.14,'triangle',.05);refaire()},svg(cintre),make('span','',P.tenues.length?'Ranger celle-ci':'Ranger ta tenue'))
  const mur=el2('div','cintres12a',...P.tenues.map((t9,i)=>coche(carte(t9,i,()=>{if(P.portee()!==i)enfiler(i);else P.choix=i;P.renomme=false;refaire()},i===porte),i===c)),P.tenues.length<P.max&&porte<0?neuve:null)
  const L=[];if(o){
   const outil=(d,n,fn,on)=>coche(bouton('geste12a',n,fn,svg(d),make('span','',n)),on)
   L.push(el2('div','fiche12a',el2('div','titre12a',make('strong','',P.noms[o.n])),el2('div','gestes12a',outil('<path class="p" d="M6 23.500 21.500 8l4.500 4.500L10.500 28H6z"/><path d="M19 10.500l4.500 4.500"/>','Autre nom',()=>{P.renomme=!P.renomme;foley(1000,700,.04,.05);refaire()},P.renomme),
    porte<0?outil(cintre,'Garder les changements',()=>{P.ranger(c);foley(700,400,.16,.10);tone(440,660,.14,'triangle',.05);refaire()}):null,outil(brodoir12.dessins.ote,'Retirer',()=>{P.retirer(c);foley(400,260,.14,.10);refaire()})),
    P.renomme?el2('div','noms12a',...P.noms.map((n,k)=>coche(bouton('puce12a',n,()=>{P.nommer(c,k);P.renomme=false;foley(1000,700,.04,.05);refaire()},n),k===o.n))):null))}
  const y=body.scrollTop;body.replaceChildren(mur,...L);body.scrollTop=y;brodoir12.placer9()}
 wares.penderie={label:'Penderie',items:{}}
 panes.penderie=(body,cta)=>P.page(body,cta)
 const cadrer=brodoir12.cadreurs.penderie=()=>{const b=gateAngle+sheet.shop.facing;sheet.turn=b+.30;sheet.yaw=b+PI+.3;sheet.zoom=brodoir12.loin(4.6)}
 {const cadre=aim;aim=function(){cadre();if(sheet?.tab==='penderie'){sheet.large=true;cadrer();P.choix=-1;P.renomme=false}}}
 // Au miroir, la penderie vient juste après le visage ; chez Odile, au bout.
 const glisser=o=>{if(o.tabs.includes('penderie'))return;const i=o.tabs.indexOf('visage');o.tabs.splice(i<0?o.tabs.length:i+1,0,'penderie')}
 for(const o of [shops.find(s=>s.id==='tailleur')].filter(Boolean))glisser(o)
 {const ouvre=openSheet;openSheet=function(shop,...o){if((shop.id==='armoire'||shop.id==='tailleur')&&shop.tabs.includes('cape'))glisser(shop);return ouvre(shop,...o)}}
 // ---- La garde-robe : treize pages, cinq rayons -------------------------------------------------------------------------------------
 // Comme dans Aménager : les rayons en haut, leurs tiroirs dessous. Tout se voit d'un coup, aucun mot n'est coupé, aucune rangée ne défile ; et la fiche garde la même largeur d'une page à l'autre.
 // Chez Odile, cinq pages : une seule rangée, un signe et un mot court.
 const signes13={visage:'<circle class="p" cx="16" cy="16.500" r="11.500"/><path class="n" d="M11.800 13.500v2.200M20.200 13.500v2.200M10.800 20c2.800 3.600 7.600 3.600 10.400 0"/>',penderie:cintre,armure:'<path class="p" d="M10.500 4.500c2 2.600 9 2.600 11 0l5.500 3-1.700 7c1.300 5-.4 9.300-3.300 13H10c-2.900-3.700-4.600-8-3.300-13L5 7.500z"/><path class="n" d="M16 8.500v18.500M9 15.500c4.200 3.200 9.800 3.200 14 0"/>',
  couleurs:'<path class="p" d="M16 3.500c5 6.500 9 11 9 16a9 9 0 0 1-18 0c0-5 4-9.500 9-16z"/><path class="n" d="M11.300 20.500a4.900 4.900 0 0 0 4.700 4.700"/>',betes:'<path class="p" d="M16 15.500c5 0 9 4.500 9 8.500 0 3-2.500 4.500-5 3.700-2.700-.9-5.300-.9-8 0-2.500.8-5-.7-5-3.700 0-4 4-8.500 9-8.500z"/><circle class="p" cx="6.500" cy="13.500" r="3.100"/><circle class="p" cx="12.300" cy="7.800" r="3.400"/><circle class="p" cx="19.700" cy="7.800" r="3.400"/><circle class="p" cx="25.500" cy="13.500" r="3.100"/>',
  cape:'<path class="p" d="M11 4.500h10l2.500 3.500c.6 7.500 2.300 13 4 18.500-7.500 3-15.500 3-23 0C6.200 21 7.900 15.500 8.500 8z"/><path class="n" d="M13.300 11.500l-2 15M18.700 11.500l2 15"/>',embleme:brodoir12.dessins.aiguille,blason:'<path class="p" d="M5.500 5.500c4.200 1.500 16.800 1.500 21 0 1 11-2.500 18-10.500 22-8-4-11.500-11-10.500-22z"/><path class="n" d="M16 9l1.900 4.100 4.400.5-3.300 3 .9 4.400-3.900-2.200-3.900 2.200.9-4.400-3.300-3 4.400-.5z"/>'}
 signes13.teinture=signes13.couleurs
 const rayons13=[['visage','Visage',['visage']],['penderie','Penderie',['penderie']],['armure','Armure',['armure','heaume','cimier','ecu','lame','arme']],['couleurs','Couleurs',['cape','teinture','embleme','blason']],['betes','Bêtes',['compagnon','dragon','parure','monture']]],tiroir13={}
 const large13=P.large=()=>typeof sheet==='object'&&!!sheet&&sheet.shop.id==='armoire'&&sheet.shop.tabs.length>6,mienne13=()=>['embleme','teinture','penderie'].includes(sheet?.tab)
 const vaste13=()=>typeof sheet==='object'&&!!sheet&&(large13()||sheet.shop.tabs.some(k=>k==='embleme'||k==='penderie'))
 // Les pages rangées : à chaque rayon ses tiroirs, dans l'ordre. Une page que l'on ne connaît pas va au dernier rayon : rien ne disparaît.
 const rangees13=P.rangees=L=>{const F=rayons13.map(([k,n,T9])=>({k,n,L:T9.filter(t9=>L.includes(t9))})),mis=new Set(F.flatMap(f=>f.L));F.at(-1).L.push(...L.filter(k=>!mis.has(k)));return F.filter(f=>f.L.length)}
 function ranger13(){
  const T9=$('#sheetTabs');if(!dom||!sheet||!T9?.children?.length)return;const L=sheet.shop.tabs,B=[...T9.children],deux=large13(),un=!deux&&vaste13();T9.classList.toggle('deux13a',deux);T9.classList.toggle('signes13a',un);if(B.length!==L.length)return
  T9.style.setProperty('--o13',deux?rangees13(L).length:L.length);if(un){B.forEach((b,i)=>{const n=b.textContent;b.replaceChildren(svg(signes13[L[i]]||''),make('span','',n))});return}if(!deux)return
  const F=rangees13(L),ici=F.find(f=>f.L.includes(sheet.tab));if(ici)tiroir13[ici.k]=sheet.tab
  const haut=el2('div','rayons13a',...F.map(f=>{const k=f.L.includes(tiroir13[f.k])?tiroir13[f.k]:f.L[0];return coche(bouton(f===ici?'on':'',f.n,()=>{if(f!==ici)B[L.indexOf(k)].onclick()},svg(signes13[f.k]||''),make('span','',f.n)),f===ici)})),bas=ici&&ici.L.length>1?el2('div','tiroirs13a',...ici.L.map(k=>{const b=B[L.indexOf(k)];if(k==='cape')b.textContent='Capes';return b})):null
  T9.classList.toggle('seul13a',!bas);T9.replaceChildren(...[haut,bas].filter(Boolean))}
 {const peint=renderSheet;renderSheet=function(...x){$('#boutique')?.classList?.toggle?.('atelier13a',vaste13());peint(...x);ranger13();if(sheet?.large&&!mienne13()&&!sheet.vu13){sheet.vu13=true;brodoir12.mesurer();aim()}}}
 // La fiche est large à toutes les pages : le chevalier se tient dans la place qu'elle laisse, comme devant la toile.
 {const cadre=aim;aim=function(){cadre();if(vaste13()&&!mienne13()){sheet.large=true;brodoir12.mesurer();if(sheet.tab!=='visage')sheet.zoom=brodoir12.loin(sheet.zoom)}}}
 {const cadre=psyche.cadrer;psyche.cadrer=()=>{cadre();if(vaste13()&&sheet.tab==='visage')sheet.zoom=brodoir12.loin(sheet.zoom)/((innerWidth<=680&&innerHeight>innerWidth*.8)?1.38:1)}}
 if(dom&&typeof addEventListener==='function')addEventListener('resize',()=>setTimeout(()=>{if(sheet&&vaste13()&&!mienne13()){aim();renderSheet()}},90))
 // ---- La lumière de l'essayage ------------------------------------------------------------------------------------------------------
 // Celle d'un duel qui commence, chaude et franche, quels que soient l'heure et le temps dehors : une couleur choisie ici est la même dans l'arène. Elle vient et s'en va en douceur.
 // Devant une boutique, le soleil peut être derrière : la seconde lampe passe alors du côté de celui qui regarde, en haut à droite, et se réchauffe. Elle ne jette pas d'ombre : rien ne bouge dans la rue.
 if(typeof daylight==='function'&&!R.software&&sunMain&&hemi){
  const dehors=daylight,place13=coolSun?.position.clone(),froid13=coolSun?.color.clone(),vers13=V(0,0,0),chaud13=new T.Color(0xffecd4);let k13=0,t13=0,tic=1e-6,duel13=null;const refaire=()=>{shownDusk=-1;lens.dusk+=tic=-tic} // les modules de lumière ne recalculent que ce qui a bougé
  daylight=function(){
   const n=performance.now(),d=min(.1,(n-t13)/1000),but=vaste13()?roomNow&&!roomNow.dehors?.35:1:0;t13=n;if(k13>0)refaire()
   if(but&&!duel13){for(const f of skies)f(1,.12,0);duel13=[sunMain.color,hemi.color,hemi.groundColor].map(c=>c.clone());refaire()}
   dehors();const avant=k13;k13=but>k13?min(but,k13+d*1.6):max(but,k13-d*1.6);if(coolSun&&(avant>0||k13>0)){const y=sheet?.yaw??yaw;vers13.set(sin(y)*.72+cos(y)*.52,.62,cos(y)*.72-sin(y)*.52).multiplyScalar(place13.length());coolSun.position.copy(place13).lerp(vers13,ease(k13));coolSun.color.copy(froid13).lerp(chaud13,ease(k13));coolSun.updateMatrixWorld()}if(k13<=0)return
   const q=ease(k13);[sunMain.color,hemi.color,hemi.groundColor].forEach((c,i)=>c.lerp(duel13[i],q));sunMain.intensity=mix(sunMain.intensity,3.70,q);hemi.intensity=mix(hemi.intensity,1.03,q);if(coolSun)coolSun.intensity=mix(coolSun.intensity,1.5,q)}
 }
 // Dans les Réglages du menu : les tenues rangées, à mettre avant un duel.
 if(typeof accueil==='object')accueil.rayons.push(o=>{if(!P.tenues.length)return null;const porte=P.portee();return o.rayon('Ta penderie','tenues12a',...P.tenues.map((t9,i)=>coche(o.bouton('carte',()=>{if(enfiler(i))o.peindre()},make('strong','',P.noms[t9.n]),i===porte?make('small','','sur toi'):null),i===porte)))})
 P.ouvrir(keep.get('penderie',null))
}
//@@
