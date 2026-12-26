// Les Heaumes : 15 scripts du jeu réunis en un fichier, chacun après sa marque. depart.js les lance un par un, dans l’ordre.
//@@ regards-ville.js
'use strict'
// Écrit par outils/regards.cjs : ce qui se dresse en ville entre 0,90 m et 3,30 m, par carreaux de vingt centimètres. Ne pas retoucher à la main.
const regardsVille17={pas:0.2,x0:-62,z0:17,nx:620,nz:400,ville:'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cODsADHs4HAwMAAqfwAI4GoAT/v7+LgAAYCAgABPwPDw4X8AX8hYUHBgAAEBAD0PDw8HAKowMHDg4AAx4OBwMDAAKWMAWP/7+4nT0IAAUAgICODgAAI/fwBd4EBAYGAAAQEBAEoDBgQIGAAPAQCIAwMDMzNz4OAAMeDgcDAwACgDewBW//v7uYMDAeDgAFEICAwABAE/AFzgQEBgYABREDBgwACVAwMCMjNz4OAAMeDgcDAwACgDAFf7u5uDAQMAAeDgwAAZAQAcAQAbDB8fAAQBAFvAQEBgYABVgACUAwMCMjNz4OAAMeDgcDAwACcDYwBXiYMDAAXAwAAKQAANAQABAQAcAQANQAANHx8AYPBAQGBgACYBABEBALEDAwMzM3Pg4AAx4OBwMDAAJwN/AFcDAQEAEBD//xAAKQEADBD//xAAbvBAQGBgACYBBwAQAQC0MDBw4OAAMeDgcDAwACdjAGsQ//8QACuAAAoQ//8QAG7wQEBgYAAmAQ0ADwQNAJoDAwEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBATExceHhADHh4XExMQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEdHH8AbEAALMD//4CAAAlAAAhgYEAAZPBAQGBgACYBGQAQGQCaAwMBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQExMXHh4f/////////////////////////////w8PDw8P/////////////////////////////h4XExMQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEdfACXAQEBQH//8NCAgAAPYH9/cEAAY+BAQGBgACYREAAQEQCaAQEAGDAwcODgwICAgoKCgoKfv7+AgICAwODAwICAgICwsLCAgICAwND42ICAgICAgoKCgoKCgoCAwODgcDAwACQBAWcAlwEBQWFhX39f38DAgIAADCBjc3l4QEAAYchYUHBgACYhABEhAJoBAQAYMDBw4ODAgAANQGDAwICAAAeAgMDQeFgADYDA4OBwMDAAFAICAA4BbwBZQEAAPQEBQWBgQEFDX19Q0MCAgIAACCAxMyNnaXxgQAAEQEAAWshYcHBgAAIHBwcAIWEAEWFAAJkBAQAYMDBw4ODAgAANQGDAwICAAAeAgMDAYEAADYDA4OBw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'}
//@@ regards.js
'use strict'
// Les regards. Dehors non plus, rien ne reste devant le chevalier : ni le dos d'un panneau d'affichage, ni la toile de l'estrade, ni une enseigne d'étal.
// Les murs avaient leur règle (regard.js) ; tout le reste de la ville a été relevé une fois pour toutes, par carreaux de vingt centimètres (regards-ville.js, écrit par outils/regards.cjs).
//  · Un grand panneau arrête l'œil comme un mur : il passe devant, ou glisse du côté où la vue s'ouvre.
//  · Un poteau, une lanterne, une enseigne : quand on s'arrête, l'œil se décale doucement, juste assez. Un doigt, un pouce sur la manette ont toujours raison : il attend que l'on remarche.
// Rien à la carte graphique : quelques dizaines de lectures dans un petit tableau.
const regards17={on:true,carte:null,pans:null,glisse:null,court:0} // court : le recul accepté à l'arrêt, dans un recoin
{
 const O=regards17,D=regardsVille17,BAS=.9,ETAGE=.3
 // ---- La carte ----------------------------------------------------------------------------------------------------------
 const lettres='ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/'
 const octets=s=>{const T9=new Uint8Array(128);for(let i=0;i<64;i++)T9[lettres.charCodeAt(i)]=i;const n=s.length,fin=s.endsWith('==')?2:s.endsWith('=')?1:0,B=new Uint8Array(n/4*3-fin);for(let i=0,j=0;i<n;i+=4){const v=T9[s.charCodeAt(i)]<<18|T9[s.charCodeAt(i+1)]<<12|T9[s.charCodeAt(i+2)&127]<<6|T9[s.charCodeAt(i+3)&127];if(j<B.length)B[j++]=v>>16;if(j<B.length)B[j++]=v>>8&255;if(j<B.length)B[j++]=v&255}return B}
 O.lire=()=>{
  const {nx,nz}=D,L=octets(D.ville),C=new Uint8Array(nx*nz);for(let i=0,c=0;i<L.length;){if(L[i])C[c++]=L[i++];else if(L[i+1]<255){c+=L[i+1];i+=2}else{c+=L[i+2]<<8|L[i+3];i+=4}}
  // Les grands panneaux : des carreaux pleins de la poitrine au sommet du heaume, qui se touchent sur quatre-vingts centimètres au moins.
  const B=new Uint8Array(nx*nz),vu=new Uint8Array(nx*nz),plein=c=>(C[c]&14)===14;for(let c0=0;c0<C.length;c0++){if(vu[c0]||!C[c0]||!plein(c0))continue;const F=[c0];vu[c0]=1;let x0=1e9,x1=-1,z0=1e9,z1=-1
   for(let i=0;i<F.length;i++){const c=F[i],x=c%nx,z=(c-x)/nx;x0=min(x0,x);x1=max(x1,x);z0=min(z0,z);z1=max(z1,z);for(let u=-1;u<2;u++)for(let v=-1;v<2;v++){const X=x+u,Z=z+v,q=Z*nx+X;if(X<0||Z<0||X>=nx||Z>=nz||vu[q]||!plein(q))continue;vu[q]=1;F.push(q)}}
   if(hypot(x1-x0+1,z1-z0+1)*D.pas>=.8)for(const c of F)B[c]=1}
  O.carte=C;O.pans=B}
 const pris=(x,z,y,B)=>{const i=floor((x-D.x0)/D.pas),k=floor((z-D.z0)/D.pas);if(i<0||k<0||i>=D.nx||k>=D.nz)return false;const c=k*D.nx+i;if(!(B?B[c]:O.carte[c]))return false;const h=floor((y-ground(x,z)-BAS)/ETAGE);return h>=0&&h<8&&(O.carte[c]>>h&1)===1}
 const dehors=()=>O.on&&outside&&roam.active&&!roomNow&&!pastime // la pêche, la joute, une scène : elles ont leur propre œil
 // ---- Un grand panneau : à quelle distance du chevalier ? ------------------------------------------------------------------
 O.panneau=(h,p,want,tx,ty,tz)=>{
  if(!O.carte)O.lire();const u=cos(p),A=toTown(tx,tz),E=toTown(tx+sin(h)*u*want,tz+cos(h)*u*want),y0=a.floor+1.66+.62*high,y1=ty+want*sin(p),n=Math.ceil(want/.13)
  for(let i=4;i<=n;i++){const s=i/n;if(pris(mix(A.x,E.x,s),mix(A.z,E.z,s),mix(y0,y1,s),O.pans))return max(.8,want*s-.24)}
  return 99}
 {const avant=portee;portee=(h,p,want,tx,ty,tz,n,e)=>{const r=avant(h,p,want,tx,ty,tz,n,e);return dehors()?min(r,O.panneau(h,p,want,tx,ty,tz)):r}}
 // ---- Le reste : combien de points du chevalier sont cachés, vus de là ? Le heaume compte double. ----------------------------
 const vises=[[0,1.66,2],[0,2.02,1],[-.34,1.62,1],[.34,1.62,1],[0,1.2,1]]
 O.cache=(h,p,R9)=>{
  if(!O.carte)O.lire();const u=cos(p),ty=a.floor+1.217+.62*high,[X,Z]=cadre(a.x,a.z),E=toTown(X+sin(h)*u*R9,Z+cos(h)*u*R9),P=toTown(a.x,a.z),y1=ty+R9*sin(p),dx=E.x-P.x,dz=E.z-P.z,l=hypot(dx,dz)||1,n=Math.ceil(l/.15);let s9=0
  for(const [c,y,w] of vises){const x=P.x-dz/l*c,z=P.z+dx/l*c;for(let i=5;i<n;i++){const s=i/n;if(pris(mix(x,E.x,s),mix(z,E.z,s),mix(a.floor+y+.62*high,y1,s),null)){s9+=w;break}}}
  return s9}
 // ---- S'arrêter, et voir -------------------------------------------------------------------------------------------------
 let repos=0,X0=0,Z0=0,lacet=0,juge=0,vitesse=0,tenue=false
 const glisser=d=>{
  const bouge=hypot(here.x-X0,here.z-Z0),pousse9=abs(angleDiff(yaw,lacet))>.002;X0=here.x;Z0=here.z
  if(!dehors()||sheet||speech||pastime||veiled||efface9){repos=O.court=0;O.glisse=null;tenue=false;return}
  if(fingers.size||pousse9&&bouge<.2*d&&!versant&&repos>.1){tenue=true;repos=O.court=0;O.glisse=null;return} // on regarde soi-même : l'œil n'y touche plus
  if(bouge>.35*d||versant){repos=O.court=0;O.glisse=null;if(bouge>.35*d)tenue=false;return}
  if(tenue)return;repos+=d;if(repos<.4)return
  if(O.glisse===null){
   if(t<juge)return;juge=t+.35;if(O.cache(yaw,pitch,reach)<3)return
   // Le plus petit pas de côté d'où l'on voit tout. Entre deux étals, mieux vaut voir de plus près que ne rien voir : l'œil accepte alors un recul plus court, le temps de l'arrêt.
   const want=voulu(),ty=a.floor+1.217+.62*high,[X,Z]=cadre(a.x,a.z);let mieux=2.6,cap=null
   for(let k=1;k<=14;k++)for(const s of [1,-1]){const h=yaw+s*k*.1,L=portee(h,pitch,want,X,ty,Z,16,.3);if(L<2.3)continue;const n=O.cache(h,pitch,L);if(n>1)continue;const q=n*.5+max(0,min(want,3.6)-L)*.8+k*.06;if(q<mieux){mieux=q;cap=h;O.court=L<3.6?L:0}}
   if(cap===null)return;O.glisse=cap;vitesse=0}
  const e=angleDiff(O.glisse,yaw);if(abs(e)<.012){O.glisse=null;return}
  vitesse=min(1.05,vitesse+d*2.4);yaw+=Math.sign(e)*min(abs(e),d*min(vitesse,abs(e)*3.2+.05))}
 // La carte se lit en entrant en ville, sous le voile, et pas au milieu d'une marche.
 {const avant=roam.enter;roam.enter=(...x)=>{const r=avant.apply(roam,x);if(!O.carte)O.lire();return r}}
 {const avant=longeMur;longeMur=d=>{if(O.court&&repos>0&&!fingers.size)versant=serre=0;else avant(d);glisser(d);lacet=yaw}}
}
//@@ cabine.js
'use strict'
// La cabine. Devant un marchand, on vient voir une pièce : elle doit être là, entière, bien en face, et rien ne doit passer devant.
// L'œil se recule et prend une longue focale ; ce qui le sépare de ce que l'on regarde, toile d'étal, poteau, guirlande, n'est tout simplement pas dessiné. Il choisit aussi le côté où rien ne touche le chevalier.
// Lui n'est jamais entamé : ni le museau de son heaume, ni son cimier, ni ses mains, si loin qu'ils viennent vers nous.
// Chez le forgeron, c'est l'arme que l'on vient voir, et au rayon des écus, l'écu : la pièce seule, en grand, que le doigt fait tourner. Un bouton la montre portée.
// Le reste se cadre sur ce que l'on choisit : la tête pour un heaume, tout le corps pour une armure, le dos pour une cape, au milieu de la place que la fiche laisse libre.
const cabine19={on:true,s:0,loin:6.6,porte:false,tour:0,tangue:0,oisif:9,libre:null,groupe:null}
{
 const K=cabine19,dom=!R.software&&typeof document.createElement==='function'&&!!document.body
 // y : le milieu de ce que l'on regarde, au-dessus du sol ; h et l : ce qui doit tenir dans la place libre ; r : ce que l'on garde devant lui, tout le reste est écarté
 const plans={armure:{y:1.17,h:2.62,l:1.9,r:1.25},heaume:{y:1.77,h:1.46,l:1.42,r:1.05},cimier:{y:2.02,h:1.52,l:1.42,r:1.05},cape:{y:1.13,h:2.55,l:2.0,r:1.25},blason:{y:1.02,h:2.0,l:1.75,r:1.25},ecu:{y:1.16,h:2.62,l:2.2,r:1.5},lame:{y:1.30,h:2.9,l:2.3,r:1.6},arme:{y:1.34,h:3.0,l:2.3,r:1.7},lance:{y:1.62,h:3.7,l:2.4,r:1.7},corps:{y:1.17,h:2.74,l:2.0,r:1.25},monture:{y:1.36,h:3.1,l:3.05,r:2.7},tete:{y:1.96,h:1.62,l:1.45,r:1.05},compagnon:{y:1.12,h:2.5,l:2.35,r:1.8}},pieces=['lame','arme','ecu']
 const marge={rencontre:2.4}
 // Le miroir : la tête et toute sa coiffure, si haut ou si bas qu'elle aille ; de tout près pour les traits ; le torse pour le corps.
 const visages26={tete:{y:1.70,h:1.36,l:1.30,r:1.15,tombe:true},traits:{y:1.62,h:.92,l:1.10,r:1.05,serre:true},corps:{y:1.27,h:1.94,l:1.80,r:1.25}},visage26=()=>{const v=typeof psyche==='object'?psyche.vu:'';return v==='corps'?visages26.corps:['yeux','sourcils','nez','bouche','marques'].includes(v)?visages26.traits:visages26.tete}
 const vaut=()=>K.on&&!!sheet&&sheet.turn!==undefined&&!sheet.fixe&&!R.software&&!(typeof reflet13==='object'&&reflet13.on), // dans la barque, l'œil a sa place, juste au-dessus de l'eau : il y reste
  seule=()=>vaut()&&pieces.includes(sheet.tab)&&!K.porte
 // Une grande page (la teinture, l'emblème, la penderie) dit par son recul ce qu'elle montre : une tête, un corps, un cheval. Les bêtes sur leur tabouret gardent leur propre cadrage.
 const plan=()=>{if(!vaut()||!K.libre||marge[sheet.tab])return null;if(sheet.tab==='visage')return visage26();const p=plans[sheet.tab==='dragon'||sheet.tab==='parure'?'compagnon':sheet.tab==='arme'&&a.weapon==='spear'?'lance':sheet.tab];if(p)return p;if(!sheet.large)return plans.corps;const z=sheet.zoom/(sheet.libre?.k||1);return z<3.7?null:z<4?plans.tete:z>6?plans.monture:plans.corps}
 // ---- La place que la fiche laisse libre ----------------------------------------------------------------
 K.mesurer=()=>{if(!dom)return;const r=$('#boutique')?.getBoundingClientRect?.();if(!r?.width){if(K.libre){K.libre=null;poser()}return}const W=innerWidth,H=innerHeight;const F=r.left>W*.15?[0,0,r.left,H]:r.top>H*.24?[0,0,W,r.top]:null;if(F?.join()!==K.libre?.join()){K.libre=F;poser()}}
 // ---- Le côté dégagé ------------------------------------------------------------------------------------
 // De ce côté-là, jusqu'où rien ne touche le chevalier : une colonne large comme ses épaules, du genou au front. La toile au-dessus de sa tête ne compte pas.
 K.devant=(Y,max=1.6)=>{const sx=sin(Y),sz=cos(Y),{x:X,z:Z}=K.marche||a;for(let r=.55;r<max;r+=.12)for(const u of [0,-.42,.42]){const p=toTown(X+sx*r+sz*u,Z+sz*r-sx*u);for(const y of [.55,1.2])if(!clearView(p.x,p.z,a.floor+y,.04))return r
   if(pres(p.x,p.z).some(s=>!s.tall&&horsDe(s,{x:p.x,z:p.z},.04)))return r+.35}
  return max}
 // Au large, on garde un bon mètre devant lui, son compagnon compris. Serré entre deux étals, on coupe juste devant sa cuirasse.
 const serrer=()=>{const v=roomNow?9:K.devant(sheet.yaw,2.4);K.garde=v>=2.39?9:clamp(v-.05,.45,.74)}
 K.choisir=()=>{ // le plus près de la vue prévue ; un seul obstacle au bord vaut mieux que de tourner le dos à l'étal
  const Y0=sheet.yaw;let best=0,mieux=-1e9;for(let i=0;i<24;i++){const e=(i%2?1:-1)*Math.ceil(i/2)*PI/12,v=K.devant(Y0+e)-.24*abs(e);if(v>mieux+.03){mieux=v;best=e}if(!i&&v>=1.59)break}
  sheet.yaw+=best;sheet.turn+=best}
 // Il s'avance jusqu'à la place marquée devant l'étal : là, rien ne le touche, et l'on voit le marchand derrière lui. Si quelque chose lui barre la route, il reste où il est, et l'œil s'arrange.
 // Et il sort de sous la toile, d'un pas ou deux : un panache, des cornes ou un croissant de lune ne la crèvent pas.
 const abri=(x,z)=>auvents.some(q=>{const X=x-q.x,Z=z-q.z,y=ground(x,z)+2.35;return y>q.y0&&y<q.y1+.6&&abs(X*q.c-Z*q.s)<(q.w||1.72)+.34&&abs(X*q.s+Z*q.c+(q.w?0:.17))<(q.d||1.12)+.34})||stores.some(q=>{const [u,v]=chez(q.phi,x,z);return v<0&&v>-2.6&&abs(u)<(q.w||5.6)/2+.3}),libre9=(x,z)=>!pres(x,z).some(q=>!q.tall&&horsDe(q,{x,z},.40))
 const avancer=()=>{const s=!roomNow&&!sheet.shop?.mine&&shops.find(s=>s.id===sheet.shop?.id),L=s?hypot(here.x-s.x,here.z-s.z):9;if(!(L<3.4)){K.marche=null;return}
  const w=toWorld(s.x,s.z),Y=gateAngle+sheet.shop.facing+PI;let p={x:w.x,z:w.z};for(let d=0;d<1.25;d+=.1){const x=w.x+sin(Y)*d,z=w.z+cos(Y)*d,q=toTown(x,z);if(d&&!libre9(q.x,q.z))break;p={x,z};if(!abri(q.x,q.z))break}
  const q=toTown(p.x,p.z);K.marche=hypot(here.x-q.x,here.z-q.z)>.12?{...p,t:0}:null},marcher=d=>{
  const m=K.marche;if(!m)return;const dx=m.x-a.x,dz=m.z-a.z,L=hypot(dx,dz);if(!sheet||L<.02){K.marche=null;return}if((m.t+=d)>1.2){K.marche=null;aim();return}move(a,atan2(-dx,-dz),min(L,d*max(1.6,L*6)));here=toTown(a.x,a.z);a.floor=ground(here.x,here.z)}
 {const avant=direct;direct=function(d){avant(d);if(vaut())marcher(d)}} // après le relevé de sa place, avant de l'animer : ses jambes font les pas
 {const avant=aim;aim=function(...x){avant(...x);if(!vaut())return;if(K.fiche!==sheet){K.fiche=sheet;K.porte=false;K.tour=K.tangue=0;K.oisif=9;K.libre=null;avancer()}if(sheet.tab!=='rencontre'&&!roomNow)K.choisir();serrer();K.mesurer();poser()}}
 // ---- La pièce seule --------------------------------------------------------------------------------------
 // On reprend exactement ce que le chevalier a en main ou au bras : mêmes formes, mêmes matières, même teinture.
 let G=null,quoi='',boite=new T.Box3(),milieu=V(),taille=V();const bX=V(),bY=V(),bZ=V(),M=new T.Matrix4(),Q1=new T.Quaternion(),axe=V()
 const source=()=>sheet.tab==='ecu'?a.shield:a.sword.children.find(o=>o.visible&&o.userData.forme)
 const garnir=()=>{
  const S=source();if(!S){if(G)G.visible=false;return false}
  const L=[];S.updateMatrixWorld(true);S.traverse(m=>{if(!m.isMesh||m.isSkinnedMesh||!m.visible)return;let p=m.parent;while(p&&p!==S){if(!p.visible)return;p=p.parent}L.push(m)})
  const cle=L.map(m=>m.geometry.uuid+(m.material.uuid||'')+m.material.version).join();if(!G){G=K.groupe=new T.Group();G.name='cabine';G.userData.vivant=true;G.visible=false;world.add(G)}
  if(cle===quoi)return L.length>0;quoi=cle;G.clear();boite.makeEmpty();const inv=S.matrixWorld.clone().invert()
  for(const m of L){const c=new T.Mesh(m.geometry,m.material);c.matrixAutoUpdate=false;c.matrix.multiplyMatrices(inv,m.matrixWorld);c.castShadow=c.receiveShadow=false;c.frustumCulled=false;m.geometry.boundingBox||m.geometry.computeBoundingBox();boite.union(new T.Box3().copy(m.geometry.boundingBox).applyMatrix4(c.matrix));G.add(c)}
  boite.getCenter(milieu);boite.getSize(taille);return L.length>0}
 // L'arme en biais, la pointe en haut, le plat vers l'œil ; l'écu de face. La pièce respire de quelques degrés, et suit le doigt.
 const orienter=(cam,C,F)=>{ // C : où elle est ; rend ce qu'elle prend de place, en mètres
  bZ.subVectors(cam,C).setY(0).normalize();bX.set(bZ.z,0,-bZ.x);bY.set(0,1,0);const tour=K.tour+.30*sin(t*.55)*K.calme,ecu=sheet.tab==='ecu'
  let h,l
  if(ecu){M.makeBasis(bX.clone().negate(),bY,bZ.clone().negate());G.quaternion.setFromRotationMatrix(M);h=taille.y;l=taille.x} // il regarde vers -z
  else{const D9=clamp(atan2(F[3]-F[1],F[2]-F[0]),.62,1.2),dir=V().addScaledVector(bX,cos(D9)).addScaledVector(bY,sin(D9)),plat=bZ.clone();M.makeBasis(V().crossVectors(dir,plat),plat,dir.clone().negate());G.quaternion.setFromRotationMatrix(M);h=taille.z*sin(D9)+taille.x*cos(D9);l=taille.z*cos(D9)+taille.x*sin(D9)}
  Q1.setFromAxisAngle(axe.set(0,1,0),tour);G.quaternion.premultiply(Q1);Q1.setFromAxisAngle(bX,K.tangue);G.quaternion.premultiply(Q1)
  G.position.copy(milieu).applyQuaternion(G.quaternion).negate().add(C);return [h,l]}
 K.calme=1;K.partis=[];K.anneau=a.shadow?.children?.[2]
 // Derrière la pièce, le décor baisse d'un ton, comme un rideau de gaze : la lame se détache, l'atelier reste là.
 // Il naît du pavé, sans ligne au sol.
 let gaze=null;const tendre=()=>{const c=document.createElement('canvas');c.width=4;c.height=128;const g=c.getContext('2d'),A=g.createImageData(4,128),D=A.data;for(let i=0;i<D.length;i+=4){const v=1-(i/16|0)/127;D[i]=7;D[i+1]=10;D[i+2]=22;D[i+3]=255*(.47*ease(clamp(v/.2))+.10*v)}g.putImageData(A,0,0)
  const m=new T.CanvasTexture(c);m.colorSpace=T.SRGBColorSpace;gaze=new T.Mesh(new T.PlaneGeometry(1,1).translate(0,.5,0),new T.MeshBasicMaterial({map:m,transparent:true,depthWrite:false,fog:false}));gaze.name='gaze19';gaze.frustumCulled=false;gaze.renderOrder=60;gaze.visible=false;world.add(gaze)}
 if(dom)tendre()
 // ---- Lui, tout entier -----------------------------------------------------------------------------------
 // Le décor ne commence qu'à une certaine distance de l'œil ; le chevalier, sa monture, son compagnon et la pièce montrée, tout de suite. Un même œil, donc, et deux premiers plans dans la même image.
 // Leurs profondeurs s'accordent : (1/près - 1/z) suit 1/z en ligne droite, et depthRange fait l'autre moitié du chemin. Une lame qui passe derrière un poteau reste derrière lui.
 const decor=new T.PerspectiveCamera();let coupe=0,creux=0,etage=0,ami=null
 const gl=typeof R.getContext==='function'?R.getContext():null,entier=!!gl&&typeof gl.depthRange==='function'&&typeof R.renderBufferDirect==='function'
 const lui=o=>{for(let p=o;p;p=p.parent)if(p===a.root||p===G||p===ami)return true;return false} // demandé au moment de dessiner : une pièce neuve se pose parfois entre la vue et le dessin
 if(entier){const direct=R.renderBufferDirect,monter=n=>{if(etage!==n){etage=n;gl.depthRange(n?creux:0,1)}}
  R.renderBufferDirect=function(c,s,g,m,o,gr){if(!coupe&&!etage){direct.call(R,c,s,g,m,o,gr);return}const d=coupe>0&&c===camera&&!lui(o);monter(d?1:0);direct.call(R,d?decor:c,s,g,m,o,gr)}}
 const couper=L=>{ // L : à quelle distance de l'œil commence le décor ; 0 : partout, comme d'habitude
  if(!(L>camera.near*1.05)){coupe=0;if(etage){etage=0;gl.depthRange(0,1)}return}
  const n=camera.near,f=camera.far;coupe=L;creux=(1/n-1/L)/(1/n-1/f);etage=-1;ami=pals.get(a)?.g||null
  const E=decor.projectionMatrix.copy(camera.projectionMatrix).elements;E[10]=-(f+L)/(f-L);E[14]=-2*f*L/(f-L);decor.projectionMatrixInverse.copy(decor.projectionMatrix).invert();decor.matrixWorld.copy(camera.matrixWorld);decor.matrixWorldInverse.copy(camera.matrixWorldInverse);decor.near=L;decor.far=f;decor.fov=camera.fov;decor.aspect=camera.aspect}
 // Un croissant de lune, de grandes cornes, un panache : la vue recule juste assez pour les montrer entiers. Rend la hauteur du plus haut point au-dessus du sol, et la plus grande largeur d'un côté.
 const coin=V(),large=K.large={h:0,l:0,b:9},coiffe=(o,cx,cz)=>{if(!o.visible)return;const g=o.isMesh&&!o.isSkinnedMesh&&!o.isInstancedMesh&&o.geometry;if(g){if(!g.boundingBox)g.computeBoundingBox();const B=g.boundingBox;if(!B.isEmpty())for(let i=0;i<8;i++){coin.set(i&1?B.max.x:B.min.x,i&2?B.max.y:B.min.y,i&4?B.max.z:B.min.z).applyMatrix4(o.matrixWorld);large.h=max(large.h,coin.y-a.floor);large.b=min(large.b,coin.y-a.floor);large.l=max(large.l,abs((coin.x-a.x)*cx-(coin.z-a.z)*cz))}}for(const c of o.children)coiffe(c,cx,cz)}
 // ---- L'œil ---------------------------------------------------------------------------------------------
 const P0=V(),Q0=V(),P1=V(),C1=V(),ici={x:0,y:1.2,z:0,h:2.7,l:2,pente:.07,r:1.3,cx:0,cy:0,vu:0};let sort=0,quand=0,vue=false,devant9=.075
 K.cadrer=d=>{ // appelé juste avant de dessiner : la vue de tous les jours est posée, on la remplace peu à peu
  const V9=vaut(),but=V9?1:0;K.s=but?min(1,K.s+d*2.3):max(0,K.s-d*3.2);if(!V9){if(bouton19&&!bouton19.hidden)poser() // la fiche s'est fermée par un autre chemin : le bouton s'en va avec elle
   if(G)G.visible=false;if(gaze)gaze.visible=false}if(K.s<=0){if(vue){vue=false;couper(0);camera.near=.075;camera.updateProjectionMatrix()}ici.vu=0;return}
  const e=ease(K.s),W=innerWidth,H=innerHeight,k=ici.vu?1-Math.exp(-d*7.5):1;P0.copy(camera.position)
  if(V9){
   if(!K.libre||(K.age=(K.age||0)+d)>.4){K.age=0;K.mesurer()}
   const p=plan(),solo=seule()&&!!K.libre&&garnir(),F=[...K.libre||[0,0,W,H]],want=voulu(),lift=1.05*clamp(1-want/3.4),tx=a.x+focus.x,tz=a.z+focus.z,ty=a.floor+1.217+focus.y+.62*high
   K.solo=solo;if(G)G.visible=solo
   let y,h,l,pente,r,cx,cy
   if(p){y=solo?1.42:p.y;pente=solo?.02:p.y>1.6?.05:.075;r=solo?.32+.5*taille.z*(abs(sin(K.tour))*.8+abs(sin(K.tangue))):p===plans.compagnon?p.r:min(p.r,K.garde??9);cx=(F[0]+F[2])/2;cy=(F[1]+F[3])/2;h=p.h;l=p.l
    if(!solo&&a.head){if((K.rang=(K.rang|0)+1)%6===1){a.head.updateWorldMatrix(true,true);large.h=large.l=0;large.b=9;coiffe(a.head,cos(yaw),sin(yaw))}if(!p.serre){let bas=p.y-p.h/2;if(p.tombe&&large.b<bas+.06){const b9=max(.30,large.b-.06);h+=bas-b9;bas=b9}const trop=large.h+(p.tombe?.13:.05)-(p.y+p.h/2);if(trop>0&&trop<2)h+=trop;y=bas+h/2;if(large.l<2)l=max(l,2*large.l+.06)}}
    if(solo){C1.set(a.x,a.floor+y,a.z);P1.set(a.x+sin(yaw)*4,a.floor+y,a.z+cos(yaw)*4);[h,l]=orienter(P1,C1,F);h=max(h,.72);l=max(l,.55)}
    else if(fingers.size||ici.lache>0)pente=clamp(pitch,-.02,.5)}
   else{ // une page qui a déjà son cadrage : on le garde, on ne change que la focale et ce qui passe devant
    y=lift*.5+ty-a.floor;pente=atan2(want*sin(pitch)+lift*.5,want*cos(pitch));r=marge[sheet.tab]||min(sheet.large?1.6:1.5,K.garde??9);h=l=0;const o=camera.view?.enabled?camera.view:null;cx=W/2-(o?.offsetX||0);cy=H/2-(o?.offsetY||0)}
   const plein=p?H/min((F[3]-F[1])*.90/h,(F[2]-F[0])*.92/l):2*want*Math.tan(49*PI/360) // ce que montre tout l'écran, de haut en bas, à hauteur du sujet
   for(const [q,v] of [['x',p?a.x:tx],['z',p?a.z:tz],['y',y],['h',plein],['pente',pente],['r',r],['cx',cx],['cy',cy]])ici[q]=ici.vu?mix(ici[q],v,k):v;ici.vu=1;ici.yaw=yaw;ici.sol=a.floor}
  const D=K.loin,Y=ici.yaw,cp=cos(ici.pente);C1.set(ici.x,ici.sol+ici.y,ici.z);P1.set(C1.x+sin(Y)*D*cp,C1.y+D*sin(ici.pente),C1.z+cos(Y)*D*cp)
  // La vue de tous les jours regarde droit devant elle : son point visé, à la même distance que le nôtre.
  camera.getWorldDirection(Q0);const L0=max(1.2,P0.distanceTo(C1));Q0.multiplyScalar(L0).add(P0);const t0=L0*Math.tan(49*PI/360),t1=ici.h/2,o=camera.view?.enabled?camera.view:null,ox=o?.offsetX||0,oy=o?.offsetY||0
  P1.lerpVectors(P0,P1,e);Q0.lerp(C1,e);const L=P1.distanceTo(Q0);camera.position.copy(P1);camera.lookAt(Q0);camera.fov=2*atan2(mix(t0,t1,e),L)*180/PI;{const haut9=max(.3,P1.y-ici.sol),u9=Math.atan(Math.tan(camera.fov*PI/360)*max(0,(K.libre?.[3]??H)-mix(H/2-oy,ici.cy,e))*2/H),bas9=atan2(P1.y-Q0.y,hypot(P1.x-Q0.x,P1.z-Q0.z))+u9,pave=bas9>.02?haut9/sin(bas9)*cos(u9)*.985:1e9;devant9=max(.075,min(L-ici.r,pave)*ease(min(1,K.s*2.2)));camera.near=entier?.075:devant9};vue=true
  if(V9||e>.01)camera.setViewOffset(W,H,mix(ox,W/2-ici.cx,e),mix(oy,H/2-ici.cy,e),W,H)
  camera.updateProjectionMatrix();camera.updateMatrixWorld();if(entier)couper(devant9)
  if(gaze){const f=K.solo&&V9?e:0;gaze.visible=f>.02;if(gaze.visible){const h9=max(5,2.6*ici.h);gaze.position.set(C1.x-sin(Y)*1.2,ici.sol+.02,C1.z-cos(Y)*1.2);gaze.rotation.y=Y;gaze.scale.set(h9*max(1.2,camera.aspect*1.3),h9,1);gaze.material.opacity=f}}
  // Le compagnon s'écarte quand la pièce est seule, et plutôt que d'être coupé en deux devant nous.
  const o9=pals.get(a),g=o9?.g;if(g?.visible&&V9&&(K.cache()||!/^(compagnon|dragon|parure|rencontre)$/.test(sheet.tab)&&(o9.x-a.x)*sin(Y)+(o9.z-a.z)*cos(Y)>ici.r-.62&&K.s>.5)){g.visible=false;K.partis.push(g)}
  // Un seul anneau au sol : celui de l'échoppe.
  if(V9&&K.s>.4&&!roomNow&&K.anneau?.visible){K.anneau.visible=false;K.partis.push(K.anneau)}}
 // Le chevalier s'efface quand la pièce est seule : on ne regarde qu'elle.
 K.cache=()=>!!K.solo&&vaut()&&K.s>.35 // lu par regard.js (tropPres)
 listeners.push(name=>{if(name==='draw'&&K.partis.length){for(const o of K.partis)o.visible=true;K.partis.length=0}
  if(name==='view'&&roam.active){const n=typeof performance==='object'?performance.now()/1000:t,d=clamp(n-quand,0,.1);quand=n;if(!R.software)K.cadrer(d)}
  else if(name==='town'){K.s=0;K.solo=false;if(G)G.visible=false;if(entier)couper(0)}})
 // ---- Le doigt ------------------------------------------------------------------------------------------
 // Un doigt sur l'image fait tourner la pièce, ou tourne autour du chevalier.
 {const pas=roam.step;let y0=0,p0=0;roam.step=function(d){
   const V9=vaut();if(V9&&fingers.size===1){const dy=angleDiff(yaw,y0),dp=pitch-p0
     if(K.solo){K.tour-=dy*1.25;K.tangue=clamp(K.tangue+dp*1.4,-.9,.9);yaw=y0;pitch=p0;K.oisif=0}
     else if(!/^(rencontre|compagnon|dragon|parure|visage)$/.test(sheet.tab)&&abs(dy)+abs(dp)>1e-4){sheet.yaw=yaw;ici.lache=1;serrer()}}
   else if(V9){K.oisif+=d;if(K.oisif>3.5&&K.solo){const u=min(1,d*1.4);K.tour=angleDiff(K.tour,0)*(1-u);K.tangue*=1-u}}
   K.calme=mix(K.calme,K.oisif>1.2?1:0,min(1,d*2.5));dresser(V9&&pieces.includes(sheet.tab)&&a.armed);pas.call(this,d);y0=yaw;p0=pitch}}
 // Portée, l'arme se tient droite, le plat vers nous : elle reste entière dans l'image, lance comprise.
 const brandir=(A,B)=>{const m=a.gaucher?A:B;m.lerp(bX.set((a.gaucher?-1:1)*.66,.24,-.40),.9)},dresser=on=>{if(on){if(!a.pose)a.pose=brandir;if(a.pose===brandir)a.point=[-.10,1.24]}else if(a.pose===brandir)a.pose=a.point=null}
 // ---- Le bouton -------------------------------------------------------------------------------------------
 let bouton19=null
 const poser=()=>{if(!dom)return;const on=vaut()&&pieces.includes(sheet.tab)&&!!K.libre
  if(!bouton19){bouton19=document.createElement('button');bouton19.id='cabine19';bouton19.type='button';bouton19.onpointerdown=e=>e.stopPropagation();bouton19.onclick=()=>{K.porte=!K.porte;K.tour=K.tangue=0;foley(1100,620,.08,.09);poser()};document.body.append(bouton19)}
  bouton19.hidden=!on;if(!on)return;const dit=K.porte?({ecu:'Voir l’écu'}[sheet.tab]||'Voir l’arme'):'Voir sur moi';if(bouton19.textContent!==dit)bouton19.textContent=dit;const F=K.libre;bouton19.style.left=F[2]+'px';bouton19.style.top=F[3]+'px'}
 // Sur un téléphone couché, chaque page dit de quelle place elle a besoin (telephone.css) : la cuve et la toile un établi, la carte presque tout l'écran, les autres une fiche au bord.
 // Et peu d'articles, une fiche plus étroite : deux colonnes pour un ou deux, trois pour trois, quatre au-delà.
 const ranger26=()=>{const B=dom&&$('#boutique'),C=$('#sheetBody');if(!B?.classList||!C?.classList)return;const L=C.classList,G9=L.contains('grid')?C:C.querySelector?.('.goods,.cintres12a'),n=G9?G9.children.length:0,etabli=L.contains('brodoir12a')||L.contains('teint12a'),plan9=!etabli&&!!C.querySelector?.(':scope>.chart')
  B.classList.toggle('etabli26',etabli);B.classList.toggle('plan26',plan9);B.classList.toggle('fiche26',!etabli&&!plan9);B.classList.toggle('peu26',!etabli&&!plan9&&n>0&&n<4&&!L.contains('nid'));B.style.setProperty('--col26',L.contains('nid')?4:n<3?2:n===3||G9?.classList.contains('cintres12a')?3:4)}
 {const avant=renderSheet;renderSheet=function(...x){avant(...x);ranger26();if(sheet)K.mesurer();poser()}}
 {const avant=closeSheet;closeSheet=function(...x){avant(...x);K.fiche=null;K.solo=false;dresser(false);poser()}}
 if(dom&&typeof addEventListener==='function')addEventListener('resize',()=>setTimeout(()=>{if(sheet){K.mesurer();poser()}},120))
}
//@@ temoin.js
'use strict'
// Le témoin. Une tablette n'a pas de fenêtre où lire ce qui s'est passé : quand l'application ferme la page au milieu d'un chargement, il n'en reste rien.
// Chaque passage sous le voile laisse donc une trace, effacée quand le lieu est là. Une trace restée ouverte dit où le jeu s'est arrêté, et la fois d'après le même passage se fait avec prudence :
//  · niveau 1 : une image plus légère, le chemin de dessin le plus éprouvé, les matières par petits lots, et rien de préparé d'avance ;
//  · niveau 2 : en plus, le décor se dessine à l'ancienne, sans grand tas.
// Six passages réussis de suite, et l'on redescend d'un niveau. Le relevé (cadence.js) et ces traces restent dans la sauvegarde du joueur.
const temoin18={niveau:0,la:'',et:'',noter(){},ouvrir(){},lever(){},fermer(){}}
if(!R.software&&typeof carnet==='object'&&typeof document.createElement==='function'){
 const W=temoin18,V=+(document.querySelector?.('script[src*="carnet.js"]')?.src?.match?.(/v=(\d+)/)?.[1])||48,cle='temoin18';partie.communs?.add(cle)
 const lire=()=>{const q=keep.get(cle,null);return q&&typeof q==='object'&&!Array.isArray(q)?q:{}},ecrire=q=>keep.set(cle,q),E=lire();let de=0,dernier=0,etapes=[],leve=0,mat=0
 E.p=Array.isArray(E.p)?E.p.slice(-7):[];E.n=[0,1,2].includes(E.n)?E.n:0;E.ok|=0
 if(E.la){ // le dernier passage ne s'est pas fini
  E.p.push({v:E.v,la:E.la,et:E.et||'',s:E.s||0,j:E.j||0,g:E.g||0,n:E.n,c:E.cache?1:0})
  if(!E.cache||E.s>12){E.n=min(2,E.n+1);E.ok=0}
  E.la='';E.cache=0;ecrire(E)
 }
 // Une version neuve repart au mieux : ce qui obligeait à la prudence est ce qu'elle répare. Si elle échoue à son tour, la prudence revient dès le passage suivant.
 if(E.n&&E.v!==V){E.n=0;E.ok=0;ecrire(E)}
 W.niveau=E.n;W.traces=()=>E.p
 // Le jeu prudent. Se décide avant que la ville se bâtisse.
 if(W.niveau>0){if(typeof plat14==='object')plat14.direct=false;if(typeof rail14==='object')rail14.on=false;if(typeof aisance==='object'){aisance.prudent=true;aisance.lots21=4}}
 if(W.niveau>1&&typeof tas14==='object')tas14.on=false
 W.ouvrir=la=>{de=performance.now();dernier=0;etapes=[];leve=0;mat=R.info.programs?.length||0;W.la=la;E.la=la;E.et='';E.s=0;E.g=0;E.cache=0;E.v=V;E.j=Date.now();ecrire(E);carnet.envoyer?.()}
 // Une étape : gardée sur l'appareil à chaque fois, sans déranger le réseau plus d'une fois par seconde et demie.
 W.noter=(et,force)=>{if(!W.la)return;W.et=et;const now=performance.now(),mot=et.split(/[ ,]/)[0];if(etapes.at(-1)?.[0]!==mot&&etapes.length<9)etapes.push([mot,Math.round(now-de),R.info.programs?.length||0]);if(!force&&now-dernier<400)return;dernier=now;E.et=et;E.s=+((now-de)/1000).toFixed(1);E.g=R.info.programs?.length||0;ecrire(E)}
 // Le voile se lève : c'est là que finit l'attente. La trace, elle, reste ouverte le temps des premières images.
 W.lever=()=>{leve=performance.now()}
 W.fermer=()=>{if(!W.la)return;const s=+(((leve||performance.now())-de)/1000).toFixed(2);E.d=[...(Array.isArray(E.d)?E.d:[]).slice(-13),{v:V,la:W.la,s,g:R.info.programs?.length||0,g0:mat,n:W.niveau,j:Date.now(),e:etapes}];W.la=E.la='';if(++E.ok>=6&&E.n>0){E.n--;E.ok=0}ecrire(E)}
 // Combien de temps pour arriver au menu : les fichiers, le jeu lu, la porte, le toucher, le menu. Les cinq dernières ouvertures.
 if(typeof setTimeout==='function'){let fois=0;const noterDepart=()=>{const o=depart.temps;if(!o?.menu){if(++fois<60)setTimeout(noterDepart,2000);return}E.o=[...(Array.isArray(E.o)?E.o:[]).slice(-4),{v:V,j:Date.now(),...o}];ecrire(E)};setTimeout(noterDepart,2000)}
 // Parti de lui-même pendant l'attente : ce n'est pas une panne, sauf si l'attente était déjà longue.
 document.addEventListener('visibilitychange',()=>{if(!W.la)return;E.cache=document.hidden?1:0;W.noter(W.et,true);if(document.hidden)carnet.envoyer?.()})
}
//@@ etalon.js
'use strict'
// L'étalon. Le jeu veut soixante images par seconde partout ; pour savoir quoi alléger, il faut savoir ce qui coûte sur la tablette du joueur, et une puce d'Apple ne se devine pas.
// Menu ouvert, personne n'y touche depuis cinq secondes : il chronomètre la carte graphique sur l'arène, dessinée d'une façon puis d'une autre dans une image que l'on ne voit pas, une façon toutes les deux secondes :
//   entiere (quatre échantillons par point), nue (un seul), demi (quatre fois moins de points), formes (un seul point : il ne reste que les sommets et les ombres), sansombre (les ombres d'avant),
//   rase (les matières vues de biais lues une fois), unie (une seule couleur partout : ni matières, ni lumières), sansable, seuls (rien que les combattants), sanseux, ecran (la vraie image, telle quelle), encore (la première, refaite à la fin : la tablette a-t-elle changé d'allure ?).
// Une fois par version ; une seconde fois après sept minutes de jeu, tablette chaude. Le premier doigt posé arrête l'essai en cours, le reste se fera plus tard. Le relevé va dans la sauvegarde du joueur, à côté de mesure14.
const etalon19={V:45,joue:0,vu:0,occupe:false,stop:false,borne:900}
if(!R.software&&R.getContext&&typeof MessageChannel==='function'&&typeof performance==='object'&&typeof document.createElement==='function'&&document.body){
 const E=etalon19,g=R.getContext(),{round}=Math,neuf=()=>({v:E.V,e:pace.ecran(),t:[innerWidth,innerHeight],s:[screen.width,screen.height,devicePixelRatio,navigator.hardwareConcurrency||0,g.getParameter(g.MAX_SAMPLES)],r:{}})
 let su=null,garde=true;E.su=()=>{if(!su||su.e!==pace.ecran()){const v=keep.get('etalon19',null);su=v&&v.v===E.V&&v.e===pace.ecran()&&v.r?v:neuf()}return su}
 if(typeof partie==='object'&&partie.communs)partie.communs.add('etalon19') // un relevé de l'appareil, le même dans toutes les parties
 for(const q of ['pointerdown','keydown','wheel'])addEventListener(q,()=>{E.vu=performance.now();E.stop=true},{capture:true,passive:true})
 // La carte a-t-elle fini ? On le lui demande sans la presser, entre deux tâches du navigateur, comme cadence.js.
 const fini=t0=>new Promise(ok=>{const s=g.fenceSync(g.SYNC_GPU_COMMANDS_COMPLETE,0),C=new MessageChannel();g.flush();let n=0
  C.port1.onmessage=()=>{const e=performance.now()-t0;if(g.isContextLost()||e>E.borne||++n>4e6){C.port1.close();ok(-1)}else if(g.getSyncParameter(s,g.SYNC_STATUS)===g.SIGNALED){g.deleteSync(s);C.port1.close();ok(e)}else C.port2.postMessage(0)};C.port2.postMessage(0)})
 // Une salve : la carte est d'abord au repos, puis n images d'un coup. On garde le temps de tout, et celui du processeur seul.
 const salve=async(f,n)=>{await fini(performance.now());const t0=performance.now();for(let i=0;i<n;i++)f();const c=performance.now()-t0;return [await fini(t0),c]}
 // Une image de plus dans la salve, c'est le prix d'une image : l'attente et l'aller-retour, eux, se paient une fois. Deux images d'échauffement, puis le meilleur de deux essais : [une image de plus, une image seule, le processeur].
 const prix=async(f,n=5)=>{await salve(f,2);let u=1e9,v=1e9,c=1e9;for(let i=0;i<2&&!E.stop;i++){const a=await salve(f,1),b=await salve(f,n);if(a[0]<0||b[0]<0)return null;u=min(u,a[0]);v=min(v,b[0]);c=min(c,b[1]/n)}return E.stop||u>1e8?null:[+((v-u)/(n-1)).toFixed(2),+u.toFixed(1),+c.toFixed(1)]}
 const points=k=>k*R.getPixelRatio()/(finesse||1) // les points de l'écran au cran le plus fin, quel que soit le cran du moment : les relevés se comparent d'une fois à l'autre
 const toile=(k,n)=>{const c=new T.WebGLRenderTarget(max(2,round(innerWidth*points(k))),max(2,round(innerHeight*points(k))),{samples:n,colorSpace:T.SRGBColorSpace,generateMipmaps:false});c.texture.internalFormat='RGBA8';c.isXRRenderTarget=true;return c} // « XR » : les mêmes programmes que pour l'écran, rien ne se compile
 const dans=(c,cacher)=>()=>{const la=R.getRenderTarget(),L=cacher?cacher().filter(o=>o?.visible):[];for(const o of L)o.visible=false;R.setRenderTarget(c);try{R.render(world,camera)}finally{R.setRenderTarget(la);for(const o of L)o.visible=true}}
 const S=R.shadowMap,F=typeof filtres14==='object'&&filtres14.regler?filtres14:null
 const facons={entiere:c=>prix(dans(c)),nue:[1,0],demi:[.5,4],
  formes:c=>{c.scissor.set(0,0,1,1);c.scissorTest=true;return prix(dans(c))},
  sansombre:c=>{const f=dans(c);return prix(()=>{const auto=S.autoUpdate;S.autoUpdate=false;try{f()}finally{S.autoUpdate=auto}})},
  rase:async c=>{if(!F)return [0,0,0];const n=F.plafond;F.regler(1);try{return await prix(dans(c))}finally{F.regler(n)}},
  unie:c=>{const m=new T.MeshBasicMaterial({color:0x8a93a6}),L=[],f=dans(c,()=>L);world.traverse(o=>{if(o.visible&&o.material&&(Array.isArray(o.material)?o.material:[o.material]).some(x=>x.transparent))L.push(o)})
   return prix(()=>{world.overrideMaterial=m;try{f()}finally{world.overrideMaterial=null}}).finally(()=>m.dispose())},
  sansable:c=>prix(dans(c,()=>land.children.filter(o=>o.userData.sand))),
  seuls:c=>prix(dans(c,()=>[land])),
  sanseux:c=>prix(dans(c,()=>[a.root,b.root])),
  ecran:()=>prix(dans(null),4),
  encore:c=>prix(dans(c))}
 E.reste=()=>{const v=E.su(),L=Object.keys(facons);for(const n of L)if(!(n in v.r))return ['r',n];if(E.joue>420)for(const n of L)if(!(n in (v.c||{})))return ['c',n];return null}
 const ranger=()=>{if(garde)return;garde=true;su.j=Date.now();su.n=pace.level;keep.set('etalon19',su)}
 E.essai=async()=>{ // un relevé ; rend vrai quand il est pris
  const q=E.reste();if(!q)return true;const [ou,nom]=q,f=facons[nom],v=E.su();E.occupe=true;E.stop=false;let c=null
  try{c=toile(...(Array.isArray(f)?f:[1,4]));const x=await(Array.isArray(f)?prix(dans(c)):f(c));if(!x||E.stop||paused!==true||document.hidden)return false;(v[ou]||(v[ou]={}))[nom]=x;if(ou==='c')v.cj=E.joue;garde=false;return true}
  catch(e){E.erreur=nom+' '+e;return false}
  finally{c?.dispose();E.occupe=false;if(E.reste()?.[0]!==ou)ranger()}}
 E.tout=async()=>{let n=0;while(E.reste()?.[0]==='r'&&n++<30)if(!await E.essai())break;return E.reste()?.[0]!=='r'} // tout d'affilée, pour les essais
 const calme=()=>paused&&$('#menu')?.open&&coulisses.pret&&pace.sue&&builtTown&&!aisance.file.length&&!aisance.travaux.length&&!stage&&!roam?.active&&!document.hidden&&performance.now()-E.vu>5e3&&!(typeof manette==='object'&&manette.actif)&&!g.isContextLost()
 const veiller=()=>{
  if(!paused)E.joue+=2
  if(!garde&&!E.occupe&&!calme())ranger()
  if(!E.occupe&&(E.rates||0)<6&&E.reste()&&calme())E.essai().then(ok=>{if(!ok&&!E.stop)E.rates=(E.rates||0)+1})
  later(veiller,2000)}
 later(veiller,4000)
}
//@@ bande.js
'use strict'
// La bande-son de la présentation. Chaque façon d'entrer a sa musique, écrite sur son image : une attente, un vrai silence, le coup, puis le motif de l'ouverture. Vraies prises de son
// (orage, corbeaux, roche, étoffe, gradins) et le même orchestre que le film d'arrivée ; partition, outils et sources dans atelier/entrees, licences dans entrees-LICENSE.txt.
//   bande18.joue                 ce qui accompagne l'entrée en cours, ou null
//   bande18.geste(nom, force)    un geste entre deux entrées (peau, écriteau, regard, fer croisé) ; faux s'il n'est pas prêt : l'ancienne voix prend le relais
//   bande18.voix(nom, force)     la voix d'un compagnon, par-dessus la musique
//   bande18.vouloir([noms])      à lire et à décoder d'avance
// Les octets restent (trois mégaoctets et demi) ; le son décodé, vingt fois plus lourd, ne vit que pour les entrées qui viennent. La lame de feu garde sa propre voix.
const bande18={joue:null,sourd:false,octets:{},vives:{},rates:{},volume:.66,
 // nom : [l'instant de l'image où tombe le grand coup, la durée du son, l'instant où tout se tait avant lui, celui où le son revient si ce n'est pas avec le coup]
 fiches:{foudre:[3.80,8.3,3.36],foudreC:[1.50,4.6,1.40],ciel:[2.84,8.3,2.24],cielC:[1.08,4.5,.96],statue:[3.88,8.6,3.60],statueC:[1.92,5.3,1.70],corbeaux:[3.88,7.9,3.34],corbeauxC:[2.28,5.2,2.12],cape:[4.24,8,3.34,3.68],capeC:[2.54,5,1.88,2.00],petales:[3.84,8.2,3.24],petalesC:[2,4.6,1.86],
  banniere:[3.76,8.2,3.48],banniereC:[.92,4.6],foule:[3.94,8,3.48],fouleC:[2.6,4.8],tambour:[3.78,7.9,3.36],tambourC:[2.32,5.2],geant:[3.66,7.7,3.22],geantC:[2.4,4.8],compagnon:[4.02,7.9,3.04,3.30],seul:[3.46,7.9,3.14],compagnonC:[1.22,4.8],base:[1.76,4.2],herse:[2.25,5.6],fer:[0,3.2],gestes:[0,24.1]},
 gestes:{tambour:[.1,1],pouls:[1.22,.42],pouls2:[1.76,.4],coeur:[2.28,.7],pas:[3.1,.55],pied:[3.77,1.2],gant:[5.09,.6],lame:[5.81,1.3],yeux:[7.23,1.7],etoffe:[9.05,.8],camp:[9.97,.8],montee:[10.89,.5],separe:[11.51,.7],plaque:[12.33,.5],garde:[12.95,1.5],
  chienA:[14.57,.75],chienB:[15.44,.8],chatA:[16.36,.85],chatB:[17.33,.9],renardA:[18.35,.7],renardB:[19.17,.75],hibouA:[20.04,1],hibouB:[21.16,.85],dragonA:[22.13,.85],dragonB:[23.1,.95]}} // les dernières : la voix des compagnons, l'appel (A) et la joie (B)
{
 const B=bande18,A=apparat,F=B.fiches,BLANC=.08,entendu=audioOn // la porte de tous les sons ; pendant une entrée qui a sa musique, les bruits calculés se taisent
 audioOn=()=>!B.sourd&&entendu()
 // ---- Lire, décoder -----------------------------------------------------------------------------------------
 let enRoute=null,decode=null,voulus=[],bus=null,reste=null
 const lire=n=>{if(enRoute||B.octets[n]||B.rates[n]>2||typeof fetch!=='function'||typeof location!=='object'||location.protocol==='file:')return;enRoute=n;const rate=()=>{B.rates[n]=(B.rates[n]||0)+1};fetch('e-'+n+'.mp3?v=50',{priority:'low'}).then(r=>r.ok?r.arrayBuffer():null).then(o=>{if(o)B.octets[n]=o;else rate()},rate).finally(()=>{enRoute=null;B.veiller()})}
 // Le clic en tête dit de combien le décodeur a décalé le fichier.
 B.recevoir=(n,b)=>{const k=min(b.length,floor(b.sampleRate*.1)),x=new Float32Array(k);if(b.copyFromChannel)b.copyFromChannel(x,0);else x.set(b.getChannelData(0).subarray(0,k));let haut=0,i=0;for(let q=0;q<k;q++)haut=max(haut,abs(x[q]));while(i<k&&abs(x[i])<haut*.35)i++;return B.vives[n]={b,de:i/b.sampleRate+BLANC}}
 const decoder=n=>{if(decode||B.vives[n]||!B.octets[n]||!sound||typeof ouverture16==='object'&&ouverture16.calme&&!ouverture16.calme())return;decode=n;new Promise((ok,non)=>{const p=sound.decodeAudioData(B.octets[n].slice(0),ok,non);p?.catch?.(non)}).then(b=>B.recevoir(n,b),()=>{delete B.octets[n];B.rates[n]=(B.rates[n]||0)+1}).finally(()=>{decode=null;B.veiller()})}
 // « À deux » sans compagnon a sa propre musique : c'est la foule qui répond au sifflet.
 const accompagne=p=>p===a&&(a.look?.compagnon||'seul')!=='seul'
 // Les entrées qui viennent : la mienne, en entier ; celles des autres, courtes.
 B.nom=(cle,E,p)=>{const n=E&&E!==entrees9[cle]?cle+'C':cle==='compagnon'&&p&&!accompagne(p)?'seul':cle;return F[n]&&!R.software?n:null} // sans carte graphique, les entrées sont les anciennes, plus courtes : leurs bruits aussi
 B.aVenir=()=>{const L=['gestes','fer'];for(const p of [a,...fighters.filter(p=>p!==a)]){if(p.absent)continue;const cle=A.de(p),n=B.nom(cle,p===a?entrees9[cle]:entrees9[cle]?.court||entrees9[cle],p);if(n&&!L.includes(n))p===a?L.unshift(n):L.push(n)}if(typeof entree==='object'&&!entree.faite)L.push('herse');return L}
 B.vouloir=L=>{voulus=L;B.veiller()}
 B.veiller=()=>{
  // En ville, personne n'entre en lice : les sons décodés rendent leur place (une quinzaine de mégaoctets), leurs octets restent.
  const L=[...voulus,...(typeof roam==='object'&&roam.active&&!stage?[]:B.aVenir())];for(const n in B.vives)if(!L.includes(n)&&B.joue?.n!==n&&reste?.n!==n)delete B.vives[n]
  const m=L.find(n=>!B.vives[n]&&B.octets[n]);if(m)decoder(m);const q=L.find(n=>!B.octets[n]&&!(B.rates[n]>2));if(q)lire(q)
 }
 // ---- Jouer --------------------------------------------------------------------------------------------------
 const ici=()=>sound.currentTime,vers=()=>{if(bus?.s!==sound||bus.m!==master){const g=sound.createGain();g.gain.value=B.volume/1.55;g.connect(master);bus={s:sound,m:master,g}}return bus.g} // master porte déjà 1,55 et se coupe avec le haut-parleur
 const poser=(n,de,fondu)=>{const v=B.vives[n],q=sound.createBufferSource(),g=sound.createGain(),i=ici()+.012;q.buffer=v.b;g.gain.setValueAtTime(fondu?.0001:1,i);if(fondu)g.gain.linearRampToValueAtTime(1,i+fondu);q.connect(g);g.connect(vers());q.start(i,v.de+max(0,de));const o={n,q,g,i,de};q.onended=()=>{try{g.disconnect()}catch{}if(reste===o)reste=null};return o}
 const eteindre=(o,d=.08)=>{if(!o||o.mort)return;o.mort=true;try{const n=ici(),v=o.g.gain.value;o.g.gain.cancelScheduledValues?.(n);o.g.gain.setValueAtTime(v,n);o.g.gain.linearRampToValueAtTime(.0001,n+d);o.q.stop(n+d+.03)}catch{}}
 B.eteindre=(d=.25)=>{eteindre(B.joue?.o,d);eteindre(reste,d);reste=null;if(B.joue)B.joue.o=null}
 // Où en est le son quand l'image en est à x : le grand coup tombe toujours sur le geste, même si l'entrée est pressée.
 const place=(S,n,x)=>{const c=F[n][0];return S.t0<c?c-(c-S.t0)/S.v+x:S.t0+x}
 // Appelé à chaque image de l'entrée. Le son part, se tait avec une pause, et se recale si l'image a pris du retard.
 const suivre=(S,x)=>{
  let J=B.joue;if(J?.S!==S){J=B.joue={S,n:S.n18,o:null,vu:0,cale:-1,sauts:[0,0]}}
  J.vu=performance.now();if(!entendu())return
  const muet=S.X>=F[J.n][2]&&S.X<(F[J.n][3]??F[J.n][0]);fond(muet?.03:.4) // les gradins, le vent et l'eau s'effacent ; juste avant le coup, il ne reste rien
  const p=place(S,J.n,x);if(!J.o){if(B.vives[J.n]&&(J.parti||x<.05||S.X<F[J.n][0]-.25)){eteindre(reste,.5);reste=null;if(!J.parti)rumeur.taire?.(.14);J.o=poser(J.n,p,p>.03||J.parti?.05:0);J.parti=true}return}
  // C'est dans le silence que l'on remet le son à l'heure : personne ne l'entend, et le coup tombe juste. Ailleurs, seulement pour un vrai retard, et trois fois au plus.
  const e=ici()-J.o.i+J.o.de-p;if(abs(e)>(muet?.028:.25)&&J.sauts[+muet]<3+muet&&ici()-J.cale>.12&&p<F[J.n][1]-.1){J.cale=ici();J.sauts[+muet]++;eteindre(J.o,.03);J.o=poser(J.n,p,muet?.012:.04)}
 }
 const fond=k=>{if((rumeur.fond??1)===k)return;rumeur.fond=k;try{rumeur.respirer?.(0)}catch{}}
 const debut=A.debut,pas=A.pas,fin=A.fin
 A.debut=(p,d,cle=A.de(p))=>{
  if(B.joue)quitter();const n=B.nom(cle,A.version(cle,d),p),la=!!n&&!!(B.vives[n]||B.octets[n]||enRoute===n);B.sourd=la;let S;try{S=debut(p,d,cle)}finally{B.sourd=dansPas&&la}
  S.n18=la?n:null;if(la){suivre(S,0);if(!B.vives[n])B.vouloir([n])}return S
 }
 A.pas=(p,x,k)=>{const S=A.en;if(!S?.n18||S.p!==p)return pas(p,x,k);if(!B.vives[S.n18]&&!B.joue?.parti&&x>1.1){S.n18=null;B.joue=null;B.sourd=false;fond(1);return pas(p,x,k)} // le fichier n'arrive pas : l'ancienne voix reprend
  const de=B.sourd;B.sourd=true;try{pas(p,x,k)}finally{B.sourd=de}if(k>0)suivre(S,x)}
 // La fin : si l'entrée est allée à son terme, la salle finit de sonner ; si on l'a passée, le son s'en va.
 const quitter=()=>{const J=B.joue;B.joue=null;B.sourd=false;fond(1);if(!J?.o)return;if(J.S.X>J.S.E.T-.35){eteindre(reste,.3);reste=J.o}else eteindre(J.o,.22)}
 A.fin=p=>{const S=A.en;fin(p);if(B.joue&&A.en!==B.joue.S)quitter()}
 // Pendant l'image d'une entrée qui a sa musique, plus rien d'autre ne sonne : ni les pas, ni les cris calculés.
 let dansPas=false,H=null;const image=step;step=d=>{dansPas=true;B.sourd=!!(B.joue||H?.o);try{image(d)}finally{dansPas=B.sourd=false}}
 // ---- Les gestes -----------------------------------------------------------------------------------------------
 B.geste=(nom,force=1)=>{
  if(B.joue)return true;if(A.en&&!A.en.n18)return false // la lame de feu, elle, garde tout ce qu'elle avait
  const seul=nom==='fer',v=B.vives[seul?'fer':'gestes'];if(!v||!entendu())return false
  return morceau(v,seul?[0,F.fer[1]]:B.gestes[nom],force)
 }
 const morceau=(v,[de,d],force)=>{try{const q=sound.createBufferSource(),g=sound.createGain();q.buffer=v.b;g.gain.value=force;q.connect(g);g.connect(vers());q.start(ici()+.004,v.de+de,d);q.onended=()=>g.disconnect()}catch{return false}return true}
 // La voix d'une bête passe par-dessus la musique : c'est elle que l'on attend (adeux.js). Faux si l'enregistrement n'est pas là.
 B.voix=(nom,force=1)=>{const v=B.vives.gestes,G=B.gestes[nom];return !!v&&!!G&&entendu()&&morceau(v,G,force)}
 const S9=parade.son,vieux={...S9},un=(k,nom,f=v=>v)=>{S9[k]=(...l)=>{if(!B.geste(nom,f(...l)))vieux[k](...l)}}
 un('tambour','tambour',(v=1)=>.85*v);un('coeur','coeur',(v=1)=>v);un('etoffe','etoffe',(v=1)=>v);un('fer','fer');un('montee','montee',(d,v=.13)=>min(1,v*8))
 {const p0=parade.pouls;parade.pouls=(x,b9,s)=>{if(!B.vives.gestes||A.en&&!A.en.n18)return p0(x,b9,s);const n=floor(x/b9+1e-6);if(n===s.pouls)return;s.pouls=n;if(n>0&&!B.joue&&!reste)B.geste(n%2?'pouls2':'pouls')}}
 // La foule qui se lève au premier plan : on la voit, mais si l'entrée qui vient a sa musique, c'est elle qui la fait entendre.
 B.muet=f=>{const de=B.sourd,n=quiEntre();B.sourd=!!n&&!!B.vives[n];try{f()}finally{B.sourd=de}}
 // ---- La herse : sa propre musique, à la place de la fanfare, quand l'entrée qui suit a la sienne -----------------------
 const quiEntre=()=>B.nom(A.de(a),entrees9[A.de(a)],a)
 B.herse=x=>{if(H?.non)return false;if(!H){if(!B.vives.herse||!entendu()||!quiEntre()||x>.3){H={non:true};return false}H={o:poser('herse',x,x>.03?.05:0)}}else if(H.o){const e=ici()-H.o.i+H.o.de-x;if(abs(e)>.13&&x<4){eteindre(H.o,.03);H.o=poser('herse',x,.03)}}H.vu=performance.now();return true}
 B.tient=()=>!!H?.o
 B.herseFinie=()=>{if(H?.o){eteindre(reste,.1);reste=H.o}H=null}
 // ---- Autour -----------------------------------------------------------------------------------------------------
 listeners.push((name,e)=>{
  if(name==='entree'&&e.acte==='passe'){B.eteindre(.25);eteindre(H?.o,.25);H=null}
  if(name==='round'){H=null;if(!stage)B.eteindre(.2)}
  if(name==='round'||name==='end'||name==='town'||name==='ready'||name==='essai'){voulus=[];B.veiller()}
 })
 // Une image qui ne vient plus (pause, réglages, autre application) : le son s'arrête avec elle, et reprendra au même endroit.
 if(typeof setInterval==='function'&&typeof document==='object'&&typeof performance==='object'){
  setInterval(()=>{const n=performance.now(),J=B.joue;if(J?.o&&n-J.vu>240){eteindre(J.o,.08);J.o=null}if(H?.o&&n-H.vu>240){eteindre(H.o,.08);H.o=null}if(J&&!J.o&&!A.en){B.joue=null;fond(1)}},120)
  setInterval(()=>{if(!document.hidden&&!B.joue)B.veiller()},900)
 }
}
//@@ machinerie.js
'use strict'
// La machinerie. Ce que partagent trois grandes entrées, celles de vivats.js, de tambour.js et de colosse.js : un public qu'une lame fait lever ou qui tape du pied d'un seul élan,
// une arme que l'on pose au centimètre, que l'on plante et que l'on lâche, des sons forgés d'avance, la mise au point de l'image, le compagnon qui attend son tour.
// Hors d'une entrée, rien ne se voit, rien ne s'entend, et rien ici ne touche au combat. Sans carte graphique, les entrées de pompes.js restent.
//   machinerie18.vague : ce qui se lève [où, de 0 à tau autour de l'arène ; force ; largeur du front ; traîne derrière lui, signée : le sens de la marche].
//   machinerie18.pied  : tout le monde saute et retombe [secondes depuis l'élan ; hauteur ; d'où part le bruit ; part de ceux qui sont debout].
//   machinerie18.sable : un morceau de lice qui a du relief (un sillon, une vague, une empreinte).
//   machinerie18.rider : une onde qui court dans le sable, et ses rides.
//   machinerie18.grandes : ce que l'on sait des trois entrées { cle : { sons:[…], preparer(p) } }.
const machinerie18={vague:{value:null},pied:{value:null},grandes:{}}
if(!R.software&&layered){
 const M18=machinerie18,A=apparat,L=entrees9,R9=reveils,{etape,alea}=A.outils
 M18.vague.value=new T.Vector4(0,0,.2,1);M18.pied.value=new T.Vector4(9,0,0,0)
 // ---- Le public ---------------------------------------------------------------------------------------------------------
 // Deux gestes de plus dans la matière des spectateurs (public.js), avant qu'elle ne soit préparée : la vague qui suit une pointe, et le coup de pied.
 coulisses.file.push(()=>{
  const faits=new Set(),mal=[],change=(s,de,vers)=>{if(!s.includes(de))mal.push(de.slice(0,40));return s.replace(de,vers)}
  for(const q of tribunes.secteurs)for(const m of q.peuple||[]){if(faits.has(m)||!m.onBeforeCompile)continue;faits.add(m);const f0=m.onBeforeCompile,k0=m.customProgramCacheKey;m.customProgramCacheKey=()=>k0.call(m)+'+18';m.needsUpdate=true;m.onBeforeCompile=(s,r)=>{
   f0.call(m,s,r);s.uniforms.uVague18=M18.vague;s.uniforms.uPied18=M18.pied;let v=s.vertexShader
   v=change(v,'vec3 teinte(float c)',`uniform vec4 uVague18,uPied18;
    float loin18(float h){return atan(sin(h-uVague18.x),cos(h-uVague18.x))*(uVague18.w<0.?-1.:1.);}
    float vague18(float h){float e=loin18(h);return uVague18.y*(e>0.?smoothstep(uVague18.z,0.,e):smoothstep(-uVague18.z*abs(uVague18.w),-uVague18.z*.4,e));}
    float crete18(float h){float e=loin18(h)/uVague18.z+.45;return uVague18.y*exp(-e*e*1.3);}
    vec3 teinte(float c)`)
   v=change(v,'vague=uOla.y*smoothstep(.62,.0,ecart(h,uOla.x));','vague=max(uOla.y*smoothstep(.62,.0,ecart(h,uOla.x)),vague18(h)),reflet18=crete18(h-.035*(fract(phase*2.9)-.5));float u18=(uPied18.x-.035*fract(phase*5.3)-.05*ecart(h,uPied18.z))/.27,saut18=uPied18.y*(1.-.8*step(6.5,metier)*step(metier,7.5))*max(0.,4.*u18*(1.-u18))*step(0.,u18)*step(u18,1.);')
   v=change(v,'float debout=max(1.-etat.x,','float debout=max(max(1.-etat.x,uPied18.w*step(fract(phase*3.7),.94)),')
   v=change(v,'q.y+=debout*.2+bond+.06*sursaut;','q.y+=debout*.2+bond+.06*sursaut+saut18+.30*reflet18*(1.-.8*noble);')
   // Le fer renvoie le soleil : là où passe la vague, un reflet chaud court sur les visages.
   v=change(v,'float o=clarte*etat.w;vA=c*o;','vec3 o=clarte*etat.w*(vec3(1.)+reflet18*vec3(1.7,1.25,.65)+.85*vague18(h));vA=c*o;')
   s.vertexShader=v;if(mal.length&&!M18.mal){M18.mal=mal;console.error('machinerie : le public a changé',mal.join(' | '))}}}
 })
 // Où, dans les gradins, tombe le regard qui passe par ce point : l'angle, compté comme tribunes.ola.
 M18.azimut=(q,o=R9.oeil,r=23)=>{const dx=q.x-o.x,dz=q.z-o.z,a9=dx*dx+dz*dz||1e-6,b9=o.x*dx+o.z*dz,k=(sqrt(max(0,b9*b9-a9*(o.x*o.x+o.z*o.z-r*r)))-b9)/a9;return atan2(o.x+dx*k,o.z+dz*k)}
 M18.calme=()=>{M18.vague.value.set(0,0,.2,1);M18.pied.value.set(9,0,0,0)}
 // Un camp puis l'autre, d'un seul geste : 0, tout le monde retient son souffle ; 1,5, l'arène entière exulte.
 M18.humeur=(v,chut=0)=>{tribunes.joie[0]=tribunes.joie[1]=v;tribunes.chut=chut}
 // ---- Après la pose --------------------------------------------------------------------------------------------------------
 // Le corps est posé (knight.js), la main fermée sur sa poignée (figurines.js) : l'entrée en cours a le dernier mot. E.apres(p, S, X, pas).
 {const a0=animate;animate=function(p,d){a0(p,d);const S=A.en;if(S?.p===p&&S.E.apres)S.E.apres(p,S,S.X,d)}}
 // Des jambes que l'on mène pied par pied : p.jambes18 = [la gauche, la droite], chacune { x, z : où est le pied dans le monde ; y : à quelle hauteur du sol ; rx : de combien la pointe se lève }. La marche ordinaire reprend dès qu'il n'y a plus rien.
 {const g0=gait,ha=V(),ch=V(),ge=V(),pl=V(),ax=V();gait=function(p,d,X,Z,height,flop){
   const J=p.jambes18;if(!J){g0(p,d,X,Z,height,flop);return}p.pelvis=mix(p.pelvis,0,.2);p.bond=0;const cs=cos(p.h),sn=sin(p.h)
   for(const l of p.legs){const q=J[l.f<0?0:1],{leg,knee,foot,f}=l,x=cs*(q.x-p.x)-sn*(q.z-p.z),z=sn*(q.x-p.x)+cs*(q.z-p.z);leg.rotation.y=0;leg.position.set(f*.222,0,0);ha.set(p.body.position.x*.66,height+.025,p.body.position.z*.72);ch.set(x-f*.222,.151+q.y+level(q.x,q.z)-p.floor,z)
    ax.copy(ch).sub(ha);const L9=ax.length(),bas=ch.y;let peler=0;if(L9>.655){ch.copy(ha).addScaledVector(ax,.655/L9);ax.copy(ch).sub(ha);if(q.y<.03)peler=Math.asin(clamp((ch.y-bas)/.24,0,.7))} // jambe tendue, pied encore à terre : le talon se lève, la pointe reste où elle est
    pl.set(0,0,-1).projectOnPlane(ge.copy(ax).normalize()).normalize();ge.copy(ha).lerp(ch,.5).addScaledVector(pl,sqrt(max(.002,.34**2-ax.lengthSq()/4)))
    knee.position.copy(ge);l.b.knee.position.copy(ge);foot.position.copy(ch);foot.rotation.set((q.rx||0)-peler,-.08*f,0);jamber13(p,l,ha,ge,ch,pl);if(l.perdu){l.cap.position.copy(ge);l.cap.quaternion.copy(l.thigh.quaternion)}l.px=q.x;l.pz=q.z;l.heading=p.h;l.swing=null}}}
 // Où il regarde, combien il ouvre les yeux, ce qu'il en pense : p.regard18 = [de côté, vers le haut, ouverture, colère, joie]. Rien n'est écrit quand il n'est pas là.
 {const l0=lookAlive;lookAlive=(p,d)=>{l0(p,d);const k=p.regard18;if(k&&p.lids){p.lids.lid.value.set(k[2],k[0],k[1]);p.lids.mood.value.set(k[3],k[4],0,0)}}}
 // ---- L'arme, au centimètre ----------------------------------------------------------------------------------------------------
 // En combat, une arme s'arrête toujours au-dessus du sol. Ici elle obéit : cap et hauteur dans le monde, tour sur elle-même.
 // sol, de 0 à 1 : elle s'abaisse (ou se relève) jusqu'à ce que son point le plus bas entre de « mord » dans le sable.
 const qA=new T.Quaternion(),qB=new T.Quaternion(),eA=new T.Euler(),vA=V(),mA=new T.Matrix4(),un9=V(1,1,1)
 // Les points extrêmes d'une arme, vus de quarante côtés : le plus bas est toujours l'un d'eux, où que penche le fer.
 const extremes=g=>{const P=g.attributes.position,L=new Set();for(let i=0;i<40;i++){const y=1-2*(i+.5)/40,r=sqrt(1-y*y),h=i*2.39996,d=[r*cos(h),r*sin(h),y];let m=-9,ou=0;for(let k=0;k<P.count;k++){const v=P.getX(k)*d[0]+P.getY(k)*d[1]+P.getZ(k)*d[2];if(v>m){m=v;ou=k}}L.add(ou)}return new Float32Array([...L].flatMap(k=>[P.getX(k),P.getY(k),P.getZ(k)]))}
 const plusBas=(p,m)=>{const B=m.geometry.userData.extremes18??=extremes(m.geometry),E=m.matrixWorld.elements;let bas=9;for(let i=0;i<B.length;i+=3){const x=E[0]*B[i]+E[4]*B[i+1]+E[8]*B[i+2]+E[12],y=E[1]*B[i]+E[5]*B[i+1]+E[9]*B[i+2]+E[13],z=E[2]*B[i]+E[6]*B[i+1]+E[10]*B[i+2]+E[14];bas=min(bas,y-level(x,z))}return bas}
 M18.pointer=(p,cap,haut,{tour=0,sol=0,mord=.015}={})=>{
  const main=p.sword.parent,m=p.weapons?.[p.weapon]?.children[0];if(!main||main===world||!p.sword.visible)return;main.updateWorldMatrix(true,false);main.getWorldQuaternion(qB).invert()
  const poser=h=>{p.sword.quaternion.copy(qB).multiply(qA.setFromEuler(eA.set(h,cap,tour,'YXZ')))};poser(haut)
  if(sol>0&&m){let h=haut;for(let i=0;i<4;i++){p.sword.updateWorldMatrix(false,true);const e=plusBas(p,m)+mord;if(abs(e)<.002)break;h=clamp(h-Math.asin(clamp(e/(allonge9[p.weapon]||1.3),-.6,.6)),-1.5,1.4);poser(h)}poser(mix(haut,h,sol))}
  if(figurines.pret)tenir(p,0)
 }
 // Une arme trop longue pour le geste se relève d'elle-même : jamais rien sous le sable.
 const vD=V(),vN=V();M18.relever=(p,marge=.02)=>{const m=p.weapons?.[p.weapon]?.children[0],main=p.sword.parent;if(!m||!p.sword.visible||main===world)return;for(let i=0;i<4;i++){p.sword.updateWorldMatrix(true,true);const e=plusBas(p,m)-marge;if(e>-.002)return;vD.set(0,0,-1).transformDirection(p.sword.matrixWorld);vN.set(-vD.z,0,vD.x);if(vN.lengthSq()<1e-4)return;main.getWorldQuaternion(qB).invert();vN.normalize().applyQuaternion(qB);p.sword.quaternion.premultiply(qA.setFromAxisAngle(vN,Math.asin(clamp(-e/(allonge9[p.weapon]||1.3),0,.6))))}}
 // Le point le plus haut d'une pièce, dans le monde.
 const vB=V();M18.sommet=(m,v)=>{const B=m.geometry.userData.extremes18??=extremes(m.geometry);let h=-99;for(let i=0;i<B.length;i+=3){vB.set(B[i],B[i+1],B[i+2]).applyMatrix4(m.matrixWorld);if(vB.y>h){h=vB.y;v.copy(vB)}}return v}
 // Plantée : elle garde sa place dans le monde, que la main soit dessus ou non. S.fiche18 : la matrice ; ficher la relève, garder la remet à chaque image (k : de 1, plantée, à 0, revenue dans la main).
 M18.ficher=(p,S)=>{p.sword.updateWorldMatrix(true,false);S.fiche18=p.sword.matrixWorld.clone()}
 const tenirLa=(o,M,k)=>{o.parent.updateWorldMatrix(true,false);if(k<1)qB.copy(o.quaternion);mA.copy(o.parent.matrixWorld).invert().multiply(M).decompose(o.position,o.quaternion,vA);if(k<1){o.position.multiplyScalar(k);o.quaternion.slerpQuaternions(qB,qA.copy(o.quaternion),k)}}
 M18.garder=(p,S,k=1)=>{if(!S.fiche18||p.sword.parent===world)return;tenirLa(p.sword,S.fiche18,k)}
 M18.rendreArme=(p,S)=>{if(S)S.fiche18=null;p.sword.position.set(0,0,0);p.sword.scale.copy(un9)}
 // Planter loin de la main une arme, un écu : la pointe au point voulu [x, , z], le reste où il tombe. Rend sa place dans le monde.
 const enfonce={hammer:.05,axe:.10,spear:.24}
 M18.planter=(p,S,[x,,z],{cap=0,haut=-1.46,mord}={})=>{
  const m=p.weapons?.[p.weapon]?.children[0],q=new T.Quaternion().setFromEuler(eA.set(haut,S.h+cap,0,'YXZ')),l=V(0,0,-(allonge9[p.weapon]||1.3)).applyQuaternion(q),o=V(x-l.x,S.sol+1.4,z-l.z),M=S.fiche18=new T.Matrix4().compose(o,q,un9);if(!m)return M
  M18.garder(p,S);p.sword.updateWorldMatrix(false,true);o.y-=plusBas(p,m)+(mord??enfonce[p.weapon]??.16);return M.compose(o,q,un9)}
 M18.planterEcu=(p,S,[x,,z],{cap=0,penche=.18,mord=.07}={})=>{
  const m=p.worn?.ecu?.m,q=new T.Quaternion().setFromEuler(eA.set(penche,S.h+cap,0,'YXZ')),o=V(x,S.sol+.6,z),M=S.ecu18=new T.Matrix4().compose(o,q,un9);S.bras18??=p.shield.position.clone();if(!m)return M
  M18.garderEcu(p,S);p.shield.updateWorldMatrix(false,true);o.y-=plusBas(p,m)+mord;return M.compose(o,q,un9)}
 M18.garderEcu=(p,S)=>{if(S.ecu18&&p.shield.parent!==world)tenirLa(p.shield,S.ecu18,1)}
 M18.rendreEcu=(p,S)=>{if(!S?.bras18)return;p.shield.position.copy(S.bras18);p.shield.quaternion.identity();p.shield.scale.copy(un9);S.ecu18=S.bras18=null}
 // L'écu se tourne vers l'œil, k de 0 à 1 : à la dernière image, on doit lire ses armes.
 M18.montrerEcu=(p,k)=>{const o=p.shield;if(k<.01||!o.visible||o.parent!==p.hands[0].hand)return;o.updateWorldMatrix(true,false);vD.set(0,0,-1).transformDirection(o.matrixWorld);vN.setFromMatrixPosition(o.matrixWorld);const e=angleDiff(atan2(R9.oeil.x-vN.x,R9.oeil.z-vN.z),atan2(vD.x,vD.z)),h=clamp(e*.75,-.62,.62)*k;o.parent.getWorldQuaternion(qB).invert();o.quaternion.premultiply(qA.setFromAxisAngle(vN.set(0,1,0).applyQuaternion(qB),h))}
 // Les poings se ferment sur autre chose que l'arme et l'écu : qD, qG, l'orientation dans le monde de ce que tiennent la droite et la gauche, le long de -z.
 const vX=V(1,0,0);M18.serrer=(p,qD,qG)=>{if(!figurines.pret||!p.sword.visible)return;for(const [m,o,q,x] of [[p.hands[1],p.sword,qD,0],[p.hands[0],p.shield,qG,-PI/2]]){if(!q||o.parent!==m.hand)continue;m.hand.getWorldQuaternion(qB).invert();o.quaternion.copy(qB).multiply(q);if(x)o.quaternion.multiply(qA.setFromAxisAngle(vX,x))}tenir(p,0)}
 // ---- Une main ouverte ---------------------------------------------------------------------------------------------------------
 // L'index se lève : le vrai gantelet de l'armure portée, dont on redresse un doigt, phalange par phalange. La vraie main s'efface pendant ce temps.
 // Ce que l'on sait d'une main fermée (atelier) : les doigts partent du dos (z négatif), plient sous la paume et reviennent. À droite, l'index est du côté des x négatifs, contre le pouce.
 const doigts=new WeakMap(),PH=[{d:[-.038,-.085],f:[-.095,-.012],a:.20},{d:[-.080,-.020],f:[-.075,.070],a:.13},{d:[-.068,.062],f:[.030,.088],a:.22}] // début et fin de chaque phalange (y, z), et de combien elle plie encore une fois tendue
 M18.index=G=>{
  let g=doigts.get(G);if(g)return g;const J=G.attributes.skinIndex,P=G.attributes.position,X=G.index,N=G.attributes.normal,D=G.attributes.dye,T9=[],os=joints.indexOf('fistR');for(let i=0;i<X.count;i+=3)if(J.getX(X.getX(i))===os)T9.push([X.getX(i),X.getX(i+1),X.getX(i+2)])
  // Les morceaux qui se touchent, chacun dans sa boîte.
  const cle=i=>P.getX(i).toFixed(4)+P.getY(i).toFixed(4)+P.getZ(i).toFixed(4),pere=new Map(),tete=k=>{while(pere.get(k)!==k)k=pere.get(k);return k};for(const q of T9){const K=q.map(cle);for(const k of K)if(!pere.has(k))pere.set(k,k);for(const k of K)pere.set(tete(k),tete(K[0]))}
  const boites=new Map();for(const q of T9){const r=tete(cle(q[0])),b=boites.get(r)||boites.set(r,{lo:[9,9,9],hi:[-9,-9,-9]}).get(r);for(const i of q)[P.getX(i),P.getY(i),P.getZ(i)].forEach((v,c)=>{b.lo[c]=min(b.lo[c],v);b.hi[c]=max(b.hi[c],v)})}
  let trouves=0;for(const b of boites.values()){b.ph=b.lo[0]>-.112&&b.hi[0]<-.045&&b.lo[1]>-.125&&b.hi[1]-b.lo[1]<.13?b.hi[2]<.004&&b.lo[2]>-.102&&b.lo[1]<-.09?0:b.lo[2]>.03?2:b.hi[2]>.05&&b.lo[2]<0?1:-1:-1;if(b.ph>=0)trouves|=1<<b.ph}
  const entier=trouves===7,p9=[],n9=[],d9=[],s9=[],chaine=[];{let y=PH[0].d[0],z=PH[0].d[1],cumul=0;for(const h of PH){const l=hypot(h.f[0]-h.d[0],h.f[1]-h.d[1]),a0=atan2(h.f[1]-h.d[1],h.f[0]-h.d[0]);cumul+=h.a;const a1=PI-cumul;chaine.push({y,z,w:a1-a0,dy:h.d[0],dz:h.d[1]});y+=cos(a1)*l;z+=sin(a1)*l}}
  // Une main de cuir ou nue est d'un seul tenant : on lui ajoute un doigt tendu, pris au gantelet d'acier, teint comme elle.
  const pose=(i,h,G9=G)=>{const P9=G9.attributes.position,N9=G9.attributes.normal,D9=G9.attributes.dye;let x=P9.getX(i),y=P9.getY(i),z=P9.getZ(i),a=N9.getX(i),b=N9.getY(i),c=N9.getZ(i);if(h>=0){const q=chaine[h],co=cos(q.w),si=sin(q.w),u=y-q.dy,v=z-q.dz;y=q.y+co*u-si*v;z=q.z+si*u+co*v;const e=co*b-si*c;c=si*b+co*c;b=e}p9.push(x,y,z);n9.push(a,b,c);d9.push(D9.getX(i),D9.getY(i),D9.getZ(i));s9.push(os,0,0,0)}
  for(const q of T9){const h=entier?boites.get(tete(cle(q[0]))).ph:-1;for(const i of q)pose(i,h)}
  if(!entier){const F=figurine('suit',0)||G,X2=F.index,J2=F.attributes.skinIndex,P2=F.attributes.position,ton=D.getX(T9[0]?.[0]||0);for(let i=0;i<X2.count;i+=3){const K=[0,1,2].map(k=>X2.getX(i+k));if(J2.getX(K[0])!==os)continue;const c=[0,1,2].map(k=>K.reduce((s,j)=>s+P2.array[j*3+k],0)/3),h=c[0]>-.050||c[0]<-.103||c[1]>.03?-1:c[2]>.045&&c[1]>-.085?2:c[2]>-.012&&c[1]<-.045&&c[2]<.08?1:c[2]>-.098&&c[1]<-.03&&c[2]<-.004?0:-1;if(h<0)continue;const n=d9.length/3;for(const j of K)pose(j,h,F);for(let k=n;k<n+3;k++)d9[k*3]=ton}}
  g=new T.BufferGeometry();for(const [k,x,w] of [['position',p9,3],['normal',n9,3],['dye',d9,3],['skinIndex',s9,4]])g.setAttribute(k,new T.Float32BufferAttribute(x,w));g.userData.entier=entier;doigts.set(G,g);return g
 }
 let main18=null;coulisses.file.push(()=>{main18=M18.main=new T.Mesh(new T.BufferGeometry(),a.cloak);main18.frustumCulled=false;main18.castShadow=true;main18.visible=false})
 // k : la main levée remplace la vraie. axe : vers où pointe le doigt, dos : vers où regarde le dos de la main, tous deux dans le repère du corps.
 const xA=V(),yA=V(),zA=V()
 M18.lever=(p,axe,dos)=>{const m=main18,o=p.hands[1];if(!m||p.outfit!=='armure'||!p.suit?.geometry)return false;if(m.parent!==p.body)p.body.add(m);m.geometry=M18.index(p.suit.geometry);m.material=p.suit.material;m.visible=true;yA.copy(axe).normalize().negate();zA.copy(dos).negate();zA.addScaledVector(yA,-zA.dot(yA)).normalize();xA.crossVectors(yA,zA);m.quaternion.setFromRotationMatrix(mA.makeBasis(xA,yA,zA));m.position.copy(o.hand.position);o.b.fist.scale.set(.001,.001,.001);return true}
 M18.baisser=p=>{if(main18?.parent){main18.parent.remove(main18);main18.visible=false}p.hands[1].b.fist.scale.set(1,1,1)}
 // ---- L'image ------------------------------------------------------------------------------------------------------------------
 // Ces entrées ont leurs plans et leur lumière : l'habillage commun de la présentation (gros plans d'ouverture, étendard, pluie d'or) leur laisse la place, à qui les a payées seulement.
 // S.flou18, de 0 à 1 : le fond se voile derrière lui (parade.js), le temps d'un gros plan. S.point18 : à combien de mètres l'image est nette.
 const grande=k=>!!M18.grandes[k]&&A.en?.cle===k&&!!L[k].court&&A.en.E===L[k]
 {const a0=parade.aide;parade.aide=k=>k===undefined?(grande(A.en?.cle)?(A.en.flou18||0)>.02:a0()):grande(k)?false:a0(k)}
 // Quand il renverse la tête, la maille ferme le bas du heaume (coiffe.js), comme pour l'orage.
 if(typeof coiffe13==='object'){const h0=coiffe13.pour.has.bind(coiffe13.pour);coiffe13.pour.has=k=>h0(k)||grande(k)}
 {const p0=parade.prises;parade.prises=(p,...q)=>{const k=A.de(p);if(!M18.grandes[k])return p0(p,...q);if(A.longue(p))return [];const E=L[k];if(!E?.court)return p0(p,...q);L[k]=E.court;try{return p0(p,...q)}finally{L[k]=E}}} // un rival a la version serrée : ses gros plans d'ouverture restent
 // Même quand le sol tremble, l'œil ne passe jamais dessous.
 {const v0=A.vue;A.vue=(p,x,cote)=>{const r=v0(p,x,cote);if(grande(A.en?.cle)||M18.grandes[A.en?.cle]){const y=level(r.p[0],r.p[2])+.11;if(r.p[1]<y)r.p[1]=y}return r}}
 M18.nettete=S=>{parade.flou=S.flou18||0;if(parade.sujet&&S.flou18>.02)Object.assign(parade.sujet,{d:S.point18||0,r:4.4})}
 // Du sable qui a du relief. La matière même de la lice (lice.js), au même endroit du monde : même grain, mêmes ornières, même ombre ; on lui donne seulement une hauteur, et le jour y accroche.
 // hauteur : en GLSL, le corps de « float haut18(vec2 P, vec2 q) », en mètres, lu pour les sommets et pour la lumière ; q : l'attribut trait du maillage. couleur : le corps de « vec3 ton18(vec2 P, vec2 q) », qui multiplie le sable.
 // mouille : le corps de « float eau18(vec2 P, vec2 q) », de 0 à 1 ; à 1, une flaque où le ciel se mire. fondu : le bord se défait en grains (trait va de -1 à 1).
 M18.sable=(cle,u,{tete='',hauteur='return 0.;',couleur='return vec3(1.);',mouille='',fondu=0})=>{
  const q=piste.sol.material,m=new T.MeshLambertMaterial({color:0xffffff,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),F=`${tete}\nfloat haut18(vec2 P,vec2 q){${hauteur}}`;m.customProgramCacheKey=()=>'sable18'+cle
  m.onBeforeCompile=(s,r)=>{q.onBeforeCompile.call(m,s,r);Object.assign(s.uniforms,u);const mal=[],change=(t9,de,vers)=>{if(!t9.includes(de))mal.push(de);return t9.replace(de,vers)}
   s.vertexShader=change(change(s.vertexShader,'void main() {',`attribute vec2 trait;varying vec2 vTrait;${F}\nvoid main() {`),'#include <begin_vertex>','#include <begin_vertex>\nvTrait=trait;transformed.y+=haut18((modelMatrix*vec4(position,1.)).xz,trait);')
   let f9=change(s.fragmentShader,'void main() {',`varying vec2 vTrait;${F}\nvec3 ton18(vec2 P,vec2 q){${couleur}}${mouille?`\nfloat eau18(vec2 P,vec2 q){${mouille}}`:''}\nvoid main() {`)
   f9=change(f9,'NmS=normalize(vec3(dh.x*dPy.y-dh.y*dPx.y,det,dh.y*dPx.x-dh.x*dPy.x)*sign(det));','NmS=normalize(vec3(dh.x*dPy.y-dh.y*dPx.y,det,dh.y*dPx.x-dh.x*dPy.x)*sign(det));{vec2 tx=dFdx(vTrait),ty=dFdy(vTrait);float dt=dPx.x*dPy.y-dPx.y*dPy.x,h0=haut18(P,vTrait),e9=.006;if(abs(dt)>1e-12){vec2 qx=(tx*dPy.y-ty*dPx.y)/dt,qz=(ty*dPx.x-tx*dPy.x)/dt;vec2 g9=vec2(haut18(P+vec2(e9,0.),vTrait+qx*e9),haut18(P+vec2(0.,e9),vTrait+qz*e9))-h0;NmS=normalize(vec3(NmS.x-NmS.y*g9.x/e9,NmS.y,NmS.z-NmS.y*g9.y/e9));}}');f9=change(f9,'diffuseColor.rgb=mix(sableC,dallage,inc*.93);','diffuseColor.rgb=mix(sableC,dallage,inc*.93)*ton18(P,vTrait);')
   if(fondu)f9=f9.replace('void main() {','void main() {\n{float b18=max(abs(vTrait.x),abs(vTrait.y))+.46*(texture2D(uVoile,vLieu.xz*.55).r-.5)+.14*(texture2D(uVoile,vLieu.xz*3.1).g-.5);if(b18>.90-.16*fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))))discard;}') // le bord se défait en grains : pas de couture
   if(mouille)f9=change(f9,',flaque=smoothstep(.80,.88,mouille);',';mouille=max(mouille,eau18(P,vTrait));float flaque=smoothstep(.80,.88,mouille);')
   if(mouille)f9=f9.replace('-mouille*.35);','-mouille*.35)*(1.-smoothstep(.40,.72,eau18(P,vTrait)));') // la neige n'y tient pas : l'eau a gelé, on s'y mire encore
   s.fragmentShader=f9;if(mal.length)console.error('machinerie : le sable a changé',mal.join(' | '))}
  return m}
 // Une onde dans le sable : un anneau qui court autour d'un point, et derrière lui des rides qui restent. Une seule nappe : douze cercles qui dorment, vingt-six qui suivent la crête.
 // rider(où [x, y, z], où en est la crête, sa hauteur, celle des rides, { jusque : jusqu'où elles vont ; traine : ce qui suit la crête }) ; sans rien, elle se couche.
 const uCentre={value:new T.Vector4()},uOnde={value:new T.Vector4(0,0,0,5)};let onde18=null
 coulisses.file.push(()=>{
  const V9=[],P=[],N9=[],I=[],nt=108,L9=[];for(let j=0;j<=13;j++)L9.push([0,j/13]);for(let j=0;j<=26;j++)L9.push([1,j/26]);L9.forEach(([q,v],j)=>{for(let i=0;i<=nt;i++){const h=i*tau/nt;P.push(sin(h),0,cos(h));N9.push(0,1,0);V9.push(q,v);if(j<L9.length-1&&L9[j+1][0]===q&&i<nt){const a=j*(nt+1)+i,b=a+nt+1;I.push(a,b,a+1,a+1,b,b+1)}}})
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('normal',new T.Float32BufferAttribute(N9,3));g.setAttribute('trait',new T.Float32BufferAttribute(V9,2));g.setIndex(I)
  const m=M18.sable('onde',{uCentre,uOnde,uBlanc:fumees.blanc},{tete:`uniform float uBlanc;uniform vec4 uCentre,uOnde;
     float cret18(float d,float l){return d>0.?exp(-d*d/(l*l*.45)):exp(-d*d/(l*l*1.9));}`,
    hauteur:`vec2 v=P-uCentre.xz;float r=length(v),n=textureLod(uVoile,P*.55,0.).r,k=mix(textureLod(uVoile,P*3.7,0.).g,textureLod(uVoile,P*1.3,0.).g,uBlanc),d=r-uOnde.x-(n-.5)*.34;float o=uOnde.y*(cret18(d,.36)*(.62+.76*n)*(.86+.28*k)+.34*cret18(d+1.05,.30)*(.5+n)+.15*cret18(d+1.95,.26));
     float l=smoothstep(.74,1.15,r)*smoothstep(uOnde.w,uOnde.w*.52,r)*smoothstep(-.35,-1.1,d),e=.5+.5*cos((r+(n-.5)*.20)*15.7);return .0035+o+uOnde.z*l*e*e*(.35+1.15*n)*(.8+.4*k);`,
    couleur:'float h=haut18(P,q)-.0035;return mix(vec3(1.),mix(vec3(.88,.82,.78),vec3(1.),uBlanc),clamp(h*7.,0.,.7));'})
  const f0=m.onBeforeCompile;m.onBeforeCompile=(s,r)=>{f0(s,r);s.vertexShader=s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nfloat r18=trait.x<.5?(uOnde.z<.001?0.:mix(.62,uOnde.w,trait.y)):max(.30,uOnde.x+mix(-uCentre.w,.95,trait.y));transformed.xz=uCentre.xz+position.xz*r18;transformed.y=uCentre.y;').replace('haut18((modelMatrix*vec4(position,1.)).xz,trait)','haut18(transformed.xz,trait)')
   s.fragmentShader=s.fragmentShader.replace('void main() {','void main() {\nif(length(vLieu.xz)>20.35)discard;')}
  onde18=M18.nappe=new T.Mesh(g,m);onde18.receiveShadow=true;onde18.userData.sol18=true;onde18.frustumCulled=false;onde18.visible=false;world.add(onde18)})
 M18.rider=(ou,front=0,haut=0,rides=0,{jusque=5.4,traine=2.35}={})=>{if(!onde18)return;ou=haut>.001||rides>.001?ou:null;onde18.visible=!!ou;if(ou){uCentre.value.set(ou[0],ou[1],ou[2],traine);uOnde.value.set(front,haut,rides,jusque)}}
 // Un éclat de soleil au bout d'un fer : une étoile à quatre branches, toujours face à l'œil. taille en mètres ; 0 : il s'éteint.
 let feu18=null;coulisses.file.push(()=>{feu18=M18.etoile=new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({transparent:true,depthWrite:false,blending:T.AdditiveBlending,fog:false,uniforms:{ou:{value:V()},k:{value:new T.Vector2(1,1)},teinte:{value:new T.Color()}},
  vertexShader:'uniform vec3 ou;uniform vec2 k;varying vec2 q;void main(){q=position.xy;vec4 v=viewMatrix*vec4(ou,1.);v.xyz*=1.-.12/max(.3,-v.z);v.xy+=q*k.x;gl_Position=projectionMatrix*v;}',
  fragmentShader:'uniform vec2 k;uniform vec3 teinte;varying vec2 q;void main(){float r=length(q),c=exp(-r*r*46.)+.30*exp(-r*r*7.)*(1.-r),b=exp(-abs(q.x)*46.)*exp(-abs(q.y)*4.2)+exp(-abs(q.y)*46.)*exp(-abs(q.x)*4.2);float e=(c+b*.9)*smoothstep(1.,.55,r)*k.y;if(e<.004)discard;gl_FragColor=vec4(mix(teinte,vec3(1.),min(1.,c*.9))*e,1.);}'}));feu18.frustumCulled=false;feu18.renderOrder=6;feu18.visible=false;world.add(feu18)})
 M18.eclat=(q,taille,force=1,couleur=0xffd890)=>{if(!feu18)return;feu18.visible=taille>.01&&force>.01;if(!feu18.visible)return;const u=feu18.material.uniforms;u.ou.value.copy(q);u.k.value.set(taille,force);u.teinte.value.setHex(couleur)}
 // De nos mètres vers les siens : [à sa droite, devant lui, au-dessus du sable]. L'envers de R9.la.
 M18.ici=(S,q)=>{const x=q.x-S.x,z=q.z-S.z,c=cos(S.h),s=sin(S.h);return [x*c-z*s,-x*s-z*c,q.y-S.sol]}
 // ---- Ce que l'eau montre ------------------------------------------------------------------------------------------------------------
 // Un vrai reflet, tant que S.mire18 existe (parade.js l'appelle juste avant de composer l'image). L'œil passe sous l'eau, à la même profondeur qu'il est haut, et regarde vers le ciel : il voit celui qui entre, avec son
 // heaume à lui, et derrière lui les gradins. Le cadre se resserre sur la flaque : l'image est petite, et fine. Les gradins, qui ne bougent pas, ne sont pris qu'une fois.
 {const oeil=new T.PerspectiveCamera(),av=V(),ht=V(),dr=V(),ar=V(),v4=new T.Vector4(),m4=new T.Matrix4(),moitie=new T.Matrix4().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),ton=new T.Color();oeil.matrixAutoUpdate=oeil.matrixWorldAutoUpdate=false
  const U9=M18.mire={uMire:{value:null},uMireM:{value:new T.Matrix4()},uMireF:{value:null},uMireD:{value:new T.Matrix4()},uMireO:{value:V()},uMireK:{value:new T.Vector2()}},rts=[null,null]
  const cadrer=(y,bords,marge)=>{const E=camera.matrixWorld.elements;ht.set(E[4],-E[5],E[6]);ar.set(E[8],-E[9],E[10]);dr.crossVectors(ht,ar).normalize();ht.crossVectors(ar,dr);oeil.matrixWorld.makeBasis(dr,ht,ar).setPosition(E[12],2*y-E[13],E[14]);oeil.matrixWorldInverse.copy(oeil.matrixWorld).invert();m4.multiplyMatrices(camera.projectionMatrix,oeil.matrixWorldInverse)
   let x0=9,x1=-9,y0=9,y1=-9;for(const [x,z] of bords){v4.set(x,y,z,1).applyMatrix4(m4);const w=max(.05,v4.w),X=clamp(v4.x/w,-1.1,1.1),Y=clamp(v4.y/w,-1.1,1.1);x0=min(x0,X);x1=max(x1,X);y0=min(y0,Y);y1=max(y1,Y)}
   const mx=(x1-x0)*marge+.02,my=(y1-y0)*marge+.02;x0-=mx;x1+=mx;y0-=my;y1+=my;const sx=2/(x1-x0),sy=2/(y1-y0);oeil.projectionMatrix.set(sx,0,0,-(x0+x1)/(x1-x0),0,sy,0,-(y0+y1)/(y1-y0),0,0,1,0,0,0,0,1).multiply(camera.projectionMatrix);oeil.projectionMatrixInverse.copy(oeil.projectionMatrix).invert()}
  const tirer=(k,W,H,enfants)=>{const rt=rts[k]??=new T.WebGLRenderTarget(W,H,{samples:4,generateMipmaps:false,minFilter:T.LinearFilter,magFilter:T.LinearFilter}),cible=R.getRenderTarget(),fond=world.background,garde=world.children,lie=world.matrixWorldAutoUpdate,ombres=R.shadowMap.autoUpdate,voile=R.getClearAlpha(),avant=world.onBeforeRender,apres=world.onAfterRender;R.getClearColor(ton)
   const L=[];world.traverseVisible(o=>{if(o.isLight)L.push(o)});world.children=[...L,...enfants];world.background=null;world.matrixWorldAutoUpdate=false;world.onBeforeRender=world.onAfterRender=()=>{};R.setClearColor(0,0);R.shadowMap.autoUpdate=false
   try{R.setRenderTarget(rt);R.clear();R.render(world,oeil)}finally{R.setRenderTarget(cible);world.children=garde;world.background=fond;world.matrixWorldAutoUpdate=lie;world.onBeforeRender=avant;world.onAfterRender=apres;R.setClearColor(ton,voile);R.shadowMap.autoUpdate=ombres}return rt.texture}
  // bords : des points du tour de la flaque [x, z] ; sauf : ce que l'eau ne doit pas montrer (elle-même).
  M18.mirer=(S,y,bords,sauf)=>{const p=S.p;if(shadowSun&&!shadowSun.shadow.map)return;p.root.updateMatrixWorld(true) // sans carte des ombres (la finesse vient de changer), les matières éclairées ne se dessinent pas : l'image d'avant reste
   if(!U9.uMireF.value){const caches=[...sauf,p.root,p.shadow,skyDome].filter(o=>o?.visible);for(const o of caches)o.visible=false;cadrer(y,bords,.30);try{U9.uMireF.value=tirer(1,512,256,world.children.filter(o=>!o.isLight&&o.visible))}finally{for(const o of caches)o.visible=true}U9.uMireD.value.copy(moitie).multiply(oeil.projectionMatrix).multiply(oeil.matrixWorldInverse);U9.uMireO.value.setFromMatrixPosition(oeil.matrixWorld)}
   cadrer(y,bords,.16);const L=[];p.root.traverseVisible(o=>{if(o.frustumCulled){o.frustumCulled=false;L.push(o)}});try{U9.uMire.value=tirer(0,768,448,[p.root])}finally{for(const o of L)o.frustumCulled=true}U9.uMireM.value.copy(moitie).multiply(oeil.projectionMatrix).multiply(oeil.matrixWorldInverse);U9.uMireK.value.x=1}
  M18.rts18=rts;M18.ternir=()=>{rts.forEach((q,i)=>{q?.dispose();rts[i]=null});U9.uMire.value=U9.uMireF.value=null;U9.uMireK.value.x=0}}
 // Rendre flou celui qui entre, le temps d'un plan où l'on regarde autre chose : il passe avec le décor, que la parade (parade.js) dessine derrière et sans détail.
 M18.flouter=(p,oui)=>{const o=oui?land:world;for(const m of [p.root,p.shadow]){if(m.parent!==o)o.add(m);if(oui)m.updateMatrixWorld(true)}}
 // ---- Le compagnon ----------------------------------------------------------------------------------------------------------------
 // Tant que « cacher » est vrai, il n'est pas encore là : on ne le verrait qu'à moitié, ou sous la lame. Appelé juste avant l'image.
 M18.bete=(p,cacher)=>{if(p!==a||typeof escorte!=='object'||!escorte.avec)return;const q=pals.get(a);if(q&&cacher)q.g.visible=false}
 // Une clameur qui prend d'un coup : dix mille gorges ouvertes à la fois, des cris qui dépassent, deux ou trois sifflets. Celles de la bande (rumeur.js) montent plus lentement et viennent par-dessous.
 {const {mouler,mode,souffle,masse,al}=grenier,va=(k,e=.5)=>k*al(1-e,1+e)
  mouler('clameur18',2.1,0.17,2,x=>{for(const [lo,hi,k,a9,d9,r9] of [[420,820,2.3,.045,.75,9],[760,1300,1.9,.030,.62,12],[1500,2300,.85,.025,.50,15],[2500,3600,.45,.03,.40,19],[180,420,1.5,.06,.70,6]])souffle(x,al(0,.05),{a:a9,d:d9*al(.85,1.1),lo:lo*al(.94,1.06),hi:hi*al(.94,1.06),k,rude:r9*al(.8,1.2)})
   for(let i=0;i<20;i++){const q=.02+.9*al(0,1)**1.6,f=al(190,460),d9=al(.07,.16),k=va(.18);for(let h=1;h<5;h++)mode(x,q,f*h*al(.995,1.005),d9*(h<3?1:.6),k*[1,.9,1.1,.6][h-1])}
   for(let i=0;i<3;i++){const q=.25+.6*al(0,1),f=al(1900,2600);masse(x,q,f,f*al(1.25,1.5),al(.10,.18),.10);masse(x,q+.16,f*1.4,f*.9,.12,.08)}})}
 // ---- Prêt avant l'heure -----------------------------------------------------------------------------------------------------------
 // Au menu et entre deux manches, un petit geste à la fois : les sons se forgent, les emblèmes se peignent. Vrai tant qu'il reste à faire.
 M18.loger=(L9=[a,b].map(p=>[p,A.de(p)]))=>{for(const [p,k] of L9){const G=M18.grandes[k];if(!G||!A.longue(p))continue;if(G.sons?.some(q=>grenier.garnir?.(q)))return true;if(G.preparer?.(p))return true}return false}
 // À l'étal d'Aubin, tout se fait derrière le voile noir, avant la première image.
 M18.voile=k=>{if(veiled)while(M18.loger([[a,k]]));}
 M18.bruit=(S,k,o)=>R9.bruit(k,S.son9?{...o,vers:S.son9.g}:o)
 coulisses.file.push(()=>{if(typeof aisance!=='object'||!aisance.loge)return;const l0=aisance.loge;aisance.loge=()=>l0()||!!figurines.pret&&!roam.active&&M18.loger()})
 listeners.push(name=>{if(name==='round'&&coulisses.pret)etaler((function*(){while(M18.loger())yield})(),'machinerie')})
 M18.finir=(p,S)=>{M18.calme();M18.baisser(p);M18.rendreArme(p,S);M18.rendreEcu(p,S);S.flou18=0;p.regard18=p.jambes18=null;M18.eclat(null,0);M18.rider(null);M18.flouter(p,false)}
}
//@@ vivats.js
'use strict'
// Les vivats. « Salut à la foule », en grand : la pointe de sa lame traîne dans le sable ; elle se lève, et partout où elle passe les gradins se lèvent avec elle ; il la plante,
// porte un doigt à sa visière : plus un bruit. Puis le fer jaillit vers le ciel et l'arène entière explose, fleurs et serpentins ; une rose vient se poser sur lui.
// Qui l'a payée voit tout cela. Les rivaux gardent la version serrée de pompes.js. Sans carte graphique, elle sert à tout le monde.
//   vivats18.objets : la rose, les fleurs, les serpentins, le sillon ; tous naissent en coulisse et dorment cachés.
const vivats18={}
if(machinerie18.pointer){
 const U18=vivats18,M18=machinerie18,A=apparat,L=entrees9,R9=reveils,{film,piste,tenir,canal,etape,alea,secousse,boum,clameur,poussiere,onde,bout,grains}=A.outils,doux=R9.doux
 const lin=c=>{const k=new T.Color(c);return [k.r,k.g,k.b]},mele=(p,q,u)=>p.map((v,i)=>mix(v,q[i],u))
 const capeDe=p=>wares.cape.items[(p===a?myLook():p.look)?.cape]||{main:p.team,second:p.team,hem:gold}
 // ---- Une fleur ---------------------------------------------------------------------------------------------------------------
 // Un pétale : une feuille courbe, née sur l'axe, qui s'ouvre de « ouvre » radians, se creuse en cuillère et roule son bord. Chaque point garde sa couleur, du cœur sombre au bord clair.
 class Fleur{constructor(){this.P=[];this.N=[];this.K=[];this.I=[]}
  nappe(L9,c){const n0=this.P.length/3,m=L9[0].length;for(const l of L9)for(const q of l){this.P.push(q[0],q[1],q[2]);this.K.push(...q[3]||c)}for(let j=1;j<L9.length;j++)for(let i=1;i<m;i++){const a=n0+(j-1)*m+i-1,b=a+1,d=a+m,e=d+1;this.I.push(a,d,b,b,d,e)}return this}
  petale({tour,ouvre,l,w,roule=.9,creux=.55,y0=0,r0=.004,nu=4,nv=4,cs,cb,ple=0}){
   const X=[sin(tour),0,cos(tour)],Y=[cos(tour),0,-sin(tour)],L9=[];let r=r0,y=y0,av=0;for(let j=0;j<=nv;j++){const v=j/nv,th=ouvre*v**.7+roule*max(0,(v-.62)/.38)**2;if(j){const dv=v-av;r+=sin(th)*l*dv;y+=cos(th)*l*dv}av=v
    const large=w*sin(PI*(.10+.76*v))**.62,rang=[];for(let i=0;i<=nu;i++){const u=i/nu*2-1,e=u*u,bord=v>.99?-.10*l*e+.03*l*(abs(u)<.2?-1:0):0,x=u*large,q=r-creux*e*large+ple*sin(u*5+v*4)*.12*w*v,c=mele(cs,cb,min(1,(.15+.85*v)*(.75+.25*e)));rang.push([X[0]*q+Y[0]*x,y+bord+.10*w*e*v,X[2]*q+Y[2]*x,c])}L9.push(rang)}
   return this.nappe(L9)}
  tige(Q,r,c,n=5){let av=null;const L9=Q.map(([x,y,z],k)=>Array.from({length:n+1},(_,i)=>{const h=i/n*tau,s=typeof r==='function'?r(k/(Q.length-1)):r;return [x+s*cos(h),y,z+s*sin(h),c]}));return this.nappe(L9)}
  feuille(p,h,l,w,c,pen=.7){const X=[sin(h)*cos(pen),sin(pen),cos(h)*cos(pen)],Y=[cos(h),0,-sin(h)],n=5,L9=[];for(let j=0;j<=n;j++){const v=j/n,e=w*sin(PI*min(1,.06+v*.94))**.8*(1-.25*v);L9.push([-1,0,1].map(u=>[p[0]+X[0]*l*v+Y[0]*e*u,p[1]+X[1]*l*v-.35*l*v*v+(u?.22*e:-.05*e),p[2]+X[2]*l*v+Y[2]*e*u,mele(c,[c[0]*1.7,c[1]*1.6,c[2]*1.5],u?.75:0)]))}return this.nappe(L9)}
  geometrie(){const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(this.P,3));g.setAttribute('color',new T.Float32BufferAttribute(this.K,3));g.setIndex(this.I);g.computeVertexNormals();return g}
 }
 // La rose : un cœur serré, trois rangs de pétales de plus en plus ouverts, cinq sépales, une tige qui penche, deux épines, trois feuilles. Origine au bas du cœur, tige vers le bas.
 const rose18=()=>{const F=new Fleur(),r=dice(71),s=lin(0x5c0510),b=lin(0xd0142c),b2=lin(0xee4a52),v=lin(0x2f5a1f),v2=lin(0x1f4417)
  for(let i=0;i<3;i++)F.petale({tour:i*tau/3+.3,ouvre:-.06,l:.078,w:.040,roule:.35,creux:1.1,r0:.006,y0:.010,cs:s,cb:mele(s,b,.65),nu:4,nv:4})
  for(let i=0;i<4;i++)F.petale({tour:i*tau/4+.9+r(-.1,.1),ouvre:.20,l:.092,w:.052,roule:.75,creux:.85,r0:.012,cs:s,cb:b,nu:4,nv:4})
  for(let i=0;i<5;i++)F.petale({tour:i*tau/5+.2+r(-.12,.12),ouvre:.52+r(-.05,.05),l:.104,w:.062,roule:1.15,creux:.60,r0:.012,cs:mele(s,b,.3),cb:mele(b,b2,.55),nu:4,nv:5,ple:.6})
  for(let i=0;i<5;i++)F.petale({tour:i*tau/5+.85+r(-.12,.12),ouvre:1.02+r(-.08,.08),l:.108,w:.066,roule:1.35,creux:.42,r0:.010,cs:mele(s,b,.45),cb:b2,nu:4,nv:5,ple:1})
  for(let i=0;i<5;i++)F.feuille([.008*sin(i*tau/5),.004,.008*cos(i*tau/5)],i*tau/5+.4,.062,.011,v,-.25)
  const T9=Array.from({length:8},(_,i)=>{const u=i/7;return [.050*u*u,-.36*u,.022*sin(u*2.4)]});F.tige([[0,.006,0],...T9.slice(1)],u=>.0125-.0045*u,v2,6)
  for(const [k,h] of [[2,.4],[4,2.9]])F.feuille(T9[k],h,.026,.0055,v2,.5);for(const [k,h,l] of [[3,1.2,.13],[3,2.0,.10],[5,4.2,.12]])F.feuille(T9[k],h,l,.030,v,.35)
  return F.geometrie()}
 // Une fleur lancée : la même, en beaucoup plus simple. Ce qui est rouge prendra la teinte de chacune.
 const fleur18=()=>{const F=new Fleur(),s=[.30,.30,.30],b=[1,1,1],v=lin(0x2f5a1f);for(let i=0;i<5;i++)F.petale({tour:i*tau/5,ouvre:.95,l:.100,w:.060,roule:.9,creux:.35,cs:s,cb:b,nu:2,nv:3});for(let i=0;i<4;i++)F.petale({tour:i*tau/4+.5,ouvre:.30,l:.080,w:.046,roule:.6,creux:.7,cs:s,cb:[.86,.86,.86],nu:2,nv:2})
  F.tige([[0,.004,0],[.006,-.10,0],[.020,-.21,.004]],.0085,v,3);F.feuille([.008,-.11,0],1.1,.095,.026,v,.4);return F.geometrie()}
 // ---- Ce qui vole ---------------------------------------------------------------------------------------------------------------
 // uX : l'heure de la fête, qui sait ralentir. Chaque chose connaît d'avance d'où elle part, où elle tombe et en combien de temps.
 const uX={value:-9},uSol={value:0},VOL=`uniform float uX,uSol;attribute vec4 depart,but,robe;
  float h18(float n){return fract(sin(n*12.9898)*43758.5453);}
  vec3 lieu18(float t,vec4 d,vec4 b){float u=clamp((t-d.w)/b.w,0.,1.),h=1.25*b.w*b.w;vec3 p=mix(d.xyz,b.xyz,u*(1.12-.12*u));p.y=mix(d.y,b.y,u)+h*4.*u*(1.-u)*.62;return p;}
  mat3 tourne18(vec3 a){vec3 c=cos(a),s=sin(a);return mat3(c.y*c.z,c.y*s.z,-s.y,s.x*s.y*c.z-c.x*s.z,s.x*s.y*s.z+c.x*c.z,s.x*c.y,c.x*s.y*c.z+s.x*s.z,c.x*s.y*s.z-s.x*c.z,c.x*c.y);}`
 const serie=(g,n)=>{const q=new T.InstancedBufferGeometry();for(const k in g.attributes)q.setAttribute(k,g.attributes[k]);q.setIndex(g.index);for(const k of ['depart','but','robe']){const b=new T.InstancedBufferAttribute(new Float32Array(n*4),4);b.setUsage(T.DynamicDrawUsage);q.setAttribute(k,b)}q.instanceCount=n;return q}
 // Un voile de lumière à travers les pétales : ce qui est à contre-jour s'allume au lieu de noircir.
 const translucide='{float d18=max(0.,dot(-normal,normalize(vec3(viewMatrix*vec4(uSoleil18,0.)))));outgoingLight+=diffuseColor.rgb*(.10+.42*d18);}\n#include <opaque_fragment>'
 coulisses.file.push(()=>{
  const O=U18.objets={},cacher=m=>{m.visible=false;m.frustumCulled=false;world.add(m);return m},soleil=s=>{s.uniforms.uSoleil18=airs.uJour;s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nuniform vec3 uSoleil18;').replace('#include <opaque_fragment>',translucide)}
  const mR=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide});mR.customProgramCacheKey=()=>'rose18';mR.onBeforeCompile=soleil
  O.rose=cacher(new T.Mesh(rose18(),mR));O.rose.castShadow=true
  // Les fleurs : trois couleurs de pétales par arène, tirées de sa cape ; elles tournoient, puis restent couchées sur le sable.
  const mF=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide});mF.customProgramCacheKey=()=>'fleurs18';mF.onBeforeCompile=s=>{Object.assign(s.uniforms,{uX,uSol});soleil(s)
   s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\n'+VOL).replace('#include <beginnormal_vertex>',`float t18=uX-depart.w,g18=robe.w,u18=clamp(t18/but.w,0.,1.),fin18=smoothstep(.90,1.,u18);vec3 a18=vec3(g18*9.+t18*(3.+4.*g18),g18*40.+t18*2.*(g18-.5),t18*(2.+3.*h18(g18*7.)));a18=mix(a18,vec3(1.35+.5*(h18(g18*3.)-.5),g18*40.,.35*(h18(g18*5.)-.5)),fin18);mat3 M18=tourne18(a18);vec3 objectNormal=M18*normal;`)
    .replace('#include <begin_vertex>','vec3 transformed=M18*(position*(.85+.5*h18(g18*11.)))+lieu18(uX,depart,but);transformed.y=max(transformed.y,uSol+.012+.02*h18(g18*13.)*step(.01,position.y));if(t18<0.)transformed=vec3(0.,-60.,0.);').replace('#include <color_vertex>','#include <color_vertex>\nvColor.rgb=color.g>color.r*1.3?color:color*robe.rgb;')}
  O.fleurs=cacher(new T.Mesh(serie(fleur18(),U18.N=170),mF))
  // Les serpentins : une bande enroulée autour de sa propre course. La tête file, le reste se déroule derrière elle et retombe en spirale.
  {const n=30,P=[],I=[];for(let i=0;i<=n;i++){P.push(i/n,-1,0,i/n,1,0);if(i<n){const a=i*2;I.push(a,a+1,a+2,a+1,a+3,a+2)}}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setIndex(I)
   const m=new T.MeshLambertMaterial({color:0xffffff,side:T.DoubleSide});m.customProgramCacheKey=()=>'serpentins18';m.onBeforeCompile=s=>{Object.assign(s.uniforms,{uX,uSol});soleil(s)
    s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vRobe18;\n'+VOL).replace('#include <beginnormal_vertex>',`float k18=position.x,g18=robe.w,t18=uX-k18*(.34+.22*g18),nait=smoothstep(0.,.10,uX-depart.w-.02);vec3 p18=lieu18(t18,depart,but),q18=lieu18(t18+.03,depart,but),V18=q18-p18;float v18=length(V18);V18=v18>1e-4?V18/v18:vec3(0.,1.,0.);
     vec3 N18=normalize(cross(V18,vec3(.31,.95,.12))),B18=cross(V18,N18);float pose18=smoothstep(.86,1.,(t18-depart.w)/but.w),a18=k18*(17.+9.*h18(g18*3.))+uX*(3.+2.*g18)+g18*40.,r18=(.05+.13*k18)*(1.+.5*h18(g18*9.))*nait;vec3 D18=cos(a18)*N18+sin(a18)*B18,objectNormal=normalize(D18+.35*V18);
     vRobe18=mix(robe.rgb,vec3(1.,.93,.76),step(.5,fract(k18*7.+g18))*step(.45,h18(g18*17.)));`)
     .replace('#include <begin_vertex>',`vec3 transformed=p18+D18*r18+V18*position.y*.023*(1.-.35*k18);transformed.xz+=pose18*.42*k18*vec2(cos(g18*50.+k18*3.),sin(g18*50.+k18*3.));transformed.y=max(transformed.y,uSol+.010+.05*max(0.,sin(a18))*pose18);if(uX<depart.w+.01||uX<depart.w+k18*.02)transformed=lieu18(uX,depart,but)-vec3(0.,60.*step(uX,depart.w),0.);`)
    s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vRobe18;').replace('#include <color_fragment>','diffuseColor.rgb=vRobe18;')}
   O.serpentins=cacher(new T.Mesh(serie(g,U18.R=70),m))}
  // Le sillon : une bande de sable à deux bourrelets, le long de la course de la pointe. Il n'existe que derrière elle.
  {const n=U18.nS=84,m9=U18.mS=12,P=new Float32Array((n+1)*(m9+1)*3),V9=[],N9=[],I=[];for(let i=0;i<=n;i++)for(let j=0;j<=m9;j++){V9.push(i/n,j/m9*2-1);N9.push(0,1,0);if(i<n&&j<m9){const a=i*(m9+1)+j,b=a+m9+1;I.push(a,a+1,b,a+1,b+1,b)}}
   const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(P,3));g.setAttribute('normal',new T.Float32BufferAttribute(N9,3));g.setAttribute('trait',new T.Float32BufferAttribute(V9,2));g.setIndex(I);const u=O.sillonU={uFront:{value:0}}
   const m=M18.sable('sillon',u,{tete:'uniform float uFront;',
    hauteur:`float a=abs(q.y),n=textureLod(uVoile,P*1.7,0.).r,k=textureLod(uVoile,P*5.3,0.).g+.6*(textureLod(uVoile,P*17.,0.).r-.5),vif=smoothstep(0.,.05,q.x)*smoothstep(0.,.022,uFront-q.x);return .001+vif*(.031*exp(-pow((a-.42+.12*(k-.5))/.20,2.))*(.30+1.25*n)*(.80+.4*k)*smoothstep(1.,.80,a));`,
    couleur:`float a=abs(q.y),vif=smoothstep(0.,.05,q.x)*smoothstep(0.,.022,uFront-q.x);return mix(vec3(1.),vec3(.50,.44,.40),vif*smoothstep(.30,.06,a))*mix(1.,.88,vif*smoothstep(1.,.5,a));`})
   m.side=T.DoubleSide;O.sillon=cacher(new T.Mesh(g,m));O.sillon.receiveShadow=true;O.sillon.userData.sol18=true}
 })
 const {mouler,mode,souffle,masse,al,chance}=grenier,va=(k,e=.5)=>k*al(1-e,1+e)
 // Le fer qui traîne : des grains sous l'acier, et l'acier qui chante à peine. Le souffle d'un doigt : « chut ». Les serpentins : un petit pop de carton. La foule qui monte comme une marée.
 mouler('racle18',1.5,0.1,2,x=>{souffle(x,0,{a:.30,d:.42,lo:900,hi:5600,k:1.1,rude:13});souffle(x,.05,{a:.3,d:.4,lo:260,hi:1300,k:1.0,rude:9});souffle(x,0,{a:.2,d:.5,lo:1800,hi:7600,k:1.3,n:520});for(let i=0;i<14;i++){const q=al(.02,1.1);mode(x,q,al(2300,2700),al(.02,.06),va(.10));mode(x,q,al(3900,4700),al(.01,.03),va(.07))}})
 mouler('chut18',.62,0.12,2,x=>{souffle(x,0,{a:.07,d:.13,lo:2300,hi:8200,k:1.7});souffle(x,.02,{a:.09,d:.10,lo:1200,hi:3000,k:.35})})
 mouler('houle18',2.2,.13,2,x=>{for(let i=0;i<3;i++)souffle(x,i*.45,{a:.62,d:.42,lo:260+100*i,hi:820+420*i,k:1.2+.6*i,rude:5+i*2});souffle(x,.5,{a:.9,d:.36,lo:1100,hi:2600,k:.9,rude:9})})
 mouler('pop18',.22,0.13,5,x=>{masse(x,0,al(210,320),90,.018,1.4);souffle(x,0,{a:.0006,d:.007,lo:500,hi:6400,k:2.4});souffle(x,.01,{a:.02,d:.05,lo:1800,hi:7000,k:.5,n:900})})
 mouler('petales18',1.6,0.06,2,x=>{souffle(x,0,{a:.3,d:.32,lo:1500,hi:6800,k:.8,rude:6});souffle(x,.1,{a:.4,d:.3,lo:2600,hi:8000,k:.7,n:240})})
 // ---- La partition ----------------------------------------------------------------------------------------------------------------------------
 //   quitte : la pointe se détache du sable ; plante : elle s'y enfonce ; doigt : l'index à la visière [monte de, à ; redescend de, à] ; tait : plus un souffle ; coup : tout explose ;
 //   lent : le ralenti d'après [vitesse, s'installe de, à, se lève de, à], compté depuis le coup ; pose : l'œil revient à lui ; rose : elle se pose.
 const Q18=U18.Q={quitte:1.26,plante:3.06,serre:3.22,doigt:[3.12,3.38,3.78,3.90],tait:3.48,coup:3.94,lent:[.15,.07,.20,.70,1.32],pose:5.06,rose:5.78,fin:6.80}
 // Le geste : un seul grand cercle. La pointe traîne derrière lui, passe à sa droite, monte au-dessus des gradins pendant qu'il tourne, redescend devant lui et se plante.
 // b : la main droite, a : l'écu, c : le corps (dans l'ordre de noms), cap, haut : où pointe la lame, comptés depuis la place qu'il aura à la fin (0 : droit vers l'œil, tau : le cercle est bouclé), sol : de combien elle est tenue au sable.
 const GESTE={noms:['rx','ry','rz','tx','ty','bas','py'],
  tour:[[0,2.52],[1.20,2.84],[1.50,3.14],[1.78,3.62],[2.06,4.74],[2.46,5.40],[2.76,5.86],[2.92,6.18],[3.06,tau]],
  cap:[[0,-.40],[1.06,.40],[1.26,.60],[1.50,1.32],[1.78,2.20],[2.04,3.68],[2.44,4.20],[2.74,4.66],[2.88,5.44],[3.00,6.18],[3.06,tau]],
  haut:[[1.20,-.50],[1.42,-.12],[1.62,.34],[1.80,.62],[2.08,.86],[2.46,.62],[2.70,.72],[2.86,1.26],[2.93,.66],[3.0,-1.0],[3.04,-1.42]],
  sol:[[1.08,1],[1.28,0],[2.97,0],[3.05,1]],
  b:[[0,.70,-.06,.20],[1.20,.74,-.02,.20],[1.50,.90,.36,.04],[1.80,.88,.72,-.02],[2.08,.80,.90,-.30],[2.46,.84,.82,-.36],[2.70,.78,.88,-.34],[2.86,.48,1.14,-.28],[2.96,.26,.92,-.50],[3.05,.10,.42,-.58],[3.12,.10,.44,-.57]],
  a:[[0,-.60,.04,-.20],[1.20,-.52,.10,-.34],[1.80,-.66,-.02,.14],[2.50,-.64,-.05,.16],[2.86,-.70,.10,-.08],[3.06,-.58,.04,-.24],[3.12,-.58,.04,-.24]],
  c:[[0,-.14,.10,0,-.18,.12,.06,0],[1.10,-.18,.16,0,-.16,.26,.10,0],[1.32,-.10,.18,0,-.02,.30,.10,0],[1.90,.06,.06,0,.14,.40,.01,.02],[2.60,.14,-.04,0,.18,.16,0,.03],[2.84,.18,0,0,.16,0,0,.04],[3.02,-.24,0,0,-.10,0,.15,-.02],[3.10,-.26,0,0,-.12,0,.17,-.02],[3.32,-.10,.02,0,-.04,0,.06,0]],
  s:[[0,-.04,-.08,.05,.10],[2.84,-.10,-.16,.12,.14]]}
 // Une lance est trop longue pour raser la terrasse : elle se dresse d'abord, elle tourne ensuite.
 const LONGUE={cap:[[0,-.30],[1.06,.24],[1.30,.36],[1.48,.62],[1.78,2.20],[2.04,3.68],[2.44,4.20],[2.74,4.66],[2.88,5.44],[2.98,6.18],[3.06,tau]],haut:[[1.20,-.26],[1.32,-.04],[1.50,.98],[1.66,1.12],[1.84,1.06],[2.10,.96],[2.46,.72],[2.70,.78],[2.86,1.26],[2.95,.50],[3.02,-.42],[3.06,-.42]],sol:[[1.08,1],[1.28,0],[2.94,0],[3.00,1]]}
 const partie=(p,k)=>p.armed&&(allonge9[p.weapon]||1.3)>1.7?LONGUE[k]:GESTE[k]
 // Le bond de joie, les deux bras au ciel ; puis la lame qui s'abaisse et l'écu qui se tourne vers l'œil.
 const FETE={noms:GESTE.noms,
  b:[[3.32,.10,.44,-.57],[3.90,.44,.40,-.50],[4.04,.58,1.18,-.16],[4.80,.60,1.14,-.16],[5.30,.86,.62,-.12],[5.74,.88,.48,-.16],[6.80,.88,.47,-.16]],
  a:[[3.32,-.58,.02,-.24],[3.90,-.62,.10,-.30],[4.06,-.90,.62,.02],[4.80,-.90,.58,.0],[5.36,-.76,.24,-.26],[6.80,-.75,.23,-.27]],
  c:[[3.32,-.10,.02,0,-.02,0,.06,0],[3.90,-.16,0,0,-.06,0,.20,0],[4.04,.20,0,0,.12,0,-.03,.05],[4.80,.17,0,0,.10,0,0,.04],[5.26,.09,0,0,.06,0,.02,.02],[5.66,.07,.02,0,.03,.08,.01,.01],[5.86,.07,.02,0,-.06,.46,.01,.01],[6.22,.07,.02,0,-.06,.46,.01,.01],[6.46,.07,.01,0,.05,.06,0,.01],[6.86,.07,.01,0,.05,.06,0,.01]],
  l:[[3.90,.10,.30],[4.03,.02,1.50],[4.80,.02,1.46],[5.30,-1.05,.62],[5.74,-1.18,.38],[6.80,-1.18,.40]]}
 // Combien le public se retient : il murmure tant que la lame monte (seule la vague le lève), il exulte quand elle se plante, il se tait, il explose.
 const PUBLIC=[[0,.97],[2.72,.95],[3.04,.10],[3.16,.10],[3.46,1.13],[3.92,1.13],[3.94,0]],DOIGT=[.03,.575,-.67]
 // Où vont ses yeux pendant qu'il fait taire l'arène : un côté, l'autre, puis toi. [de côté, vers le haut, ouverture, colère, joie]
 const YEUX=[[3.12,0,0,1,.2,0],[3.42,0,0,.74,.35,0],[3.50,.085,.004,.70,.35,0],[3.60,.085,.004,.70,.35,0],[3.66,-.085,.004,.70,.35,0],[3.76,-.085,.004,.70,.35,0],[3.82,0,0,.86,.25,0],[3.94,0,0,1,.1,0]]
 const v1=V(),v2=V(),v3=V(),vHaut=V(-.06,1,-.04),vDos=V(.36,.05,-1)
 const doigter=X=>etape(...Q18.doigt.slice(0,2),X)*(1-etape(...Q18.doigt.slice(2),X)),AVANCE=.62 // les premières fleurs sont parties avec le cri : à la coupe, elles volent déjà
 const saluer={T:Q18.fin,bref:.2,dit:Q18.coup+.42,Q:Q18,gros:false,film:film([0,{a:[-.60,.04,-.20],b:[.74,-.02,.14],l:[0,0]}],[Q18.fin,{}]),
  debut(p,S){
   const O=U18.objets;M18.voile('foule');S.son9=canal();S.feu9={};S.image9=()=>M18.nettete(S);S.suite=0;S.seme=0;S.trace=[];S.flou18=0;S.nez=[-.6,1.3,0];uSol.value=S.sol;uX.value=-9;p.h=S.h+piste(GESTE.tour,S.t0)[0];presente.poser(p,S.x,S.z,p.h);for(const k in O)if(O[k].isMesh)O[k].visible=false
   const c=capeDe(p);S.teintes=[c.main,c.second??c.main,c.hem??0xffcb53,0xfff4e4,0xd8323c];O.sillonU.uFront.value=0},
  pas(p,S,X,d){
   const Q=Q18,u=X-Q.coup,apres=u>=0,bruit=(k,o)=>M18.bruit(S,k,o)
   p.h=S.h+piste(GESTE.tour,X)[0]-(X>=Q.serre?tau:0);tenir(p,X<Q.serre+.10?GESTE:FETE,X);{const k=doigter(X),m=p.mise9;if(m&&k>0)m.b=m.b.map((v,i)=>mix(v,DOIGT[i],k)+(i===1?.07*sin(PI*k)*(X<Q.tait?1:0):0))}
   p.regard18=X>Q.plante&&X<Q.coup?piste(YEUX,X):null
   // Le temps : après l'explosion, tout reste un instant suspendu.
   {const [v,a0,a1,b0,b1]=Q.lent;S.lent=apres?mix(mix(1,v,etape(a0,a1,u)),1,etape(b0,b1,u)):1}if(apres)S.suite+=d*S.lent;uX.value=apres?S.suite+AVANCE:-9
   // Le public : il murmure, se lève sous la pointe, exulte quand la lame se plante, se tait d'un doigt, puis bondit d'un seul élan, et retombe au ralenti.
   const tait=etape(Q.doigt[0]+.06,Q.tait,X)*(apres?0:1);M18.humeur(apres?1.5:.2,piste(PUBLIC,X)[0]);if(apres)M18.pied.value.set(S.suite<.5?S.suite*.62+.04:(S.suite-.5)%.62*.55,S.suite<.5?.46:.24*Math.exp(-(S.suite-.5)*.9),S.h,1)
   if(apres)S.une('sonne',Q.coup,()=>{if(typeof cohue==='object')cohue.sonne=t+3})
   // La lumière : elle baisse à mesure que l'on se tait ; il n'y a plus que lui. Puis tout le soleil d'un coup.
   const nuit=etape(1.2,1.7,X)*(1-etape(2.80,3.06,X));Object.assign(S.feu9,{hemi:(1-.26*nuit)*mix(1,.62,tait)*(apres?1+.22*Math.exp(-u*3):1),soleil:(1-.36*nuit)*mix(1,.66,tait)*(apres?1+.30*Math.exp(-u*3):1),froid:1,expo:apres?1+.10*Math.exp(-u*4)*(doux?.3:1):1})
   this.sons(p,S,X,bruit);if(p.cape)parade.souffler(p,apres?.95*Math.exp(-S.suite*1.5)+.14:.34*etape(1.4,2.0,X)*(1-etape(2.7,3.0,X)),1);if(apres)p.cime9=[.34*Math.exp(-S.suite*2.4)*cos(S.suite*9),.05*sin(X*3)]
   if(apres)this.fete(p,S,X,d,u)
  },
  // Ce que l'on entend.
  sons(p,S,X,bruit){
   const Q=Q18
   S.une('racle',.04,()=>bruit('racle18',{g:.95,v:.86,q:0}));S.une('leve',Q.quitte-.02,()=>{foley(420,1500,1.1,.10);const q=bout(p,1);poussiere(q.x,q.z,{n:4,v:.9,taille:.16,force:.4,haut:.5,rayon:.04})})
   S.une('houle',Q.quitte+.10,()=>bruit('houle18',{g:.95,v:1.1}));for(const [i,x] of [[0,1.62],[1,2.06],[2,2.50]])S.une('oh'+i,x,()=>{const q=bout(p,1);rumeur.jouer?.(i>1?'hourra':'oh',{gain:.20+.10*i,vitesse:.94+.06*i,x:q.x*1.5,z:q.z*1.5})})
   S.une('plante',Q.plante,()=>{const q=bout(p,1);boum(58,.52,.6);foley(1500,240,.16,.34);tone(1180,1160,.9,'sine',.05);tone(1770,1745,.7,'sine',.025);R9.secoue(1.0);poussiere(q.x,q.z,{n:18,v:2.2,taille:.32,force:.5,haut:.5,rayon:.12})})
   S.une('chut',Q.doigt[1]-.04,()=>bruit('chut18',{g:1,v:.92}));S.une('tait',Q.tait,()=>S.son9?.taire(.14));S.une('coeur',Q.tait+.02,()=>parade.son.coeur(.40))
   S.une('coup',Q.coup,()=>{S.son9?.rendre();boum(52,.62,.9);boum(104,.30,.35);foley(2600,420,.6,.40);tone(1320,1290,.8,'sine',.06);bruit('clameur18',{g:1.25});cheer(1.9);rumeur.jouer?.('hourra',{gain:.95,plat:true});rumeur.jouer?.('bravo',{gain:.55,plat:true,attente:.5});rumeur.jouer?.('appel1',{gain:.42,plat:true,attente:.18});R9.secoue(1.3);poussiere(S.x,S.z,{n:22,v:3.4,taille:.46,force:.5,haut:.5,rayon:.4})
    for(let i=0;i<7;i++)bruit('pop18',{g:alea(.35,.8),v:alea(.8,1.25),q:.02+i*.07+alea(.05)})});S.une('petales',Q.coup+.25,()=>bruit('petales18',{g:.9}));S.une('hourra2',Q.coup+1.35,()=>rumeur.jouer?.('hourra',{gain:.5,vitesse:.92,plat:true}));S.une('rose',Q.rose,()=>{tone(1568,1560,.5,'sine',.045);tone(2349,2340,.4,'sine',.02);foley(2600,900,.08,.12)})
  },
  // La fête : un premier bouquet part des gradins avec le cri, un second passe par-dessus l'œil, et il en pleut encore jusqu'à la dernière image.
  // Rien de long ne retombe entre l'œil et lui : il reste bien en vue.
  semer(p,S){
   const O=U18.objets,F=O.fleurs.geometry.attributes,G9=O.serpentins.geometry.attributes,lib=S.teintes.map(lin),poser=(B,i,de,vers,t0,vol,c)=>{B.depart.array.set([...de,t0],i*4);B.but.array.set([...vers,vol],i*4);B.robe.array.set([...c,Math.random()],i*4)}
   const gradin=h=>{const r=21.6+alea(3);return [r*sin(h),3.6+(r-21.3)*.66,r*cos(h)]},ombre=(s,f)=>s*.46+f*.89>.2&&abs(s*.89-f*.46)<1.25,la=(s,f,y)=>R9.la(S,s,f,y),derriere=()=>la(alea(-2.2,3.2),alea(-3.4,-.7),.02),dessus=()=>la(alea(-3.6,3.6),alea(4.4,6.4),alea(2.2,4.4))
   const ici=(r0,r1,long)=>{for(let k=0;k<14;k++){const h=alea(tau),r=r0+(r1-r0)*sqrt(alea()),s=r*sin(h),f=r*cos(h)*.85+.35;if(long&&ombre(s,f))continue;const q=la(s,f,0);if(level(q[0],q[2])<S.sol+.05)return [q[0],S.sol+.02,q[2]]}return la(1.6,-1.2,.02)}
   for(let i=0;i<U18.N;i++){const c=lib[[4,3,0,2,1][i%5]];if(i<72)poser(F,i,gradin(S.h+alea(-.85,.85)),ici(.8,3.6),alea(-.14,.42),alea(1.2,1.8),c);else if(i<104)poser(F,i,dessus(),derriere(),alea(-.10,.34),alea(1.1,1.6),c);else poser(F,i,gradin(S.h+alea(-1.1,1.1)),ici(.75,3.4),alea(.65,2.15),alea(1.4,2.1),c)}
   for(let i=0;i<U18.R;i++){const c=lib[i%4];if(i<34)poser(G9,i,gradin(S.h+alea(-.9,.9)),ici(1.0,4.2,1),alea(-.18,.26),alea(1.1,1.7),c);else if(i<48)poser(G9,i,dessus(),derriere(),alea(-.16,.20),alea(1.05,1.5),c);else poser(G9,i,gradin(S.h+alea(-1.1,1.1)),ici(1.1,4.2,1),alea(.7,1.9),alea(1.3,1.9),c)}
   for(const B of [F,G9])for(const k of ['depart','but','robe'])B[k].needsUpdate=true;O.fleurs.visible=O.serpentins.visible=true
   for(let i=0;i<130;i++){const h=alea(tau),r=alea(.5,4.0),c=S.teintes[i%5];grains.jette(5,S.x+sin(h)*r,S.sol+alea(.9,5.0),S.z+cos(h)*r,sin(h)*alea(.1,.9),alea(-.1,.8),cos(h)*alea(.1,.9),alea(.042,.090),alea(2.2,3.6),c)}
   fumees.fleurs?.(S.x,S.z,{n:90,duree:1.3,rayon:3.2})},
  fete(p,S,X,d,u){
   if(!S.seme){S.seme=1;this.semer(p,S)}
   // Des pétales, partout dans l'air, qui finissent de tomber avec l'image.
   S.pet=(S.pet||0)+d*S.lent*46;while(S.pet>1){S.pet--;const h=alea(tau),r=alea(.4,3.4);grains.jette(5,S.x+sin(h)*r,S.sol+alea(2.2,4.6),S.z+cos(h)*r,alea(-.5,.5),-alea(.1,.7),alea(-.5,.5),alea(.030,.058),alea(1.5,2.5),S.teintes[floor(alea(S.teintes.length))])}
  },
  // La main sur l'arme, le doigt, la rose : réglés quand le corps est posé.
  apres(p,S,X){
   const Q=Q18,O=U18.objets
   if(p.armed){
    if(X<Q.plante){const s=piste(partie(p,'sol'),X)[0];M18.pointer(p,S.h+piste(partie(p,'cap'),X)[0],piste(partie(p,'haut'),X)[0],{sol:s,mord:X>2.5?mix(.02,.16,etape(2.98,3.06,X)):.022})}
    else if(X<Q.coup){if(!S.fiche18){M18.pointer(p,S.h,-1.42,{sol:1,mord:.16});M18.ficher(p,S)}M18.garder(p,S)}
    else if(S.fiche18)M18.rendreArme(p,S)}
   // L'index devant la visière.
   const k=doigter(X);if(X>Q.doigt[0]&&X<Q.doigt[3]+.02&&k>.01)M18.lever(p,vHaut,vDos);else M18.baisser(p)
   // Le sillon derrière la pointe ; l'œil la suit tant qu'elle traîne.
   const q=p.armed?bout(p,1,v1):p.hands[1].hand.getWorldPosition(v1);if(X<Q.quitte-.04)S.nez=M18.ici(S,q)
   if(X<Q.quitte+.3&&p.armed){const T9=S.trace,l=T9.at(-1);if(X<Q.quitte-.04&&(!l||hypot(q.x-l[0],q.z-l[1])>.012))T9.push([q.x,q.z]);this.creuser(S)}
   if(X>Q.pose)M18.montrerEcu(p,etape(Q.pose,Q.pose+.6,X));if(X>Q.coup+.5)this.tomber(p,S,X)
  },
  creuser(S){const O=U18.objets,T9=S.trace,g=O.sillon.geometry,P=g.attributes.position.array,n=U18.nS,m=U18.mS;if(T9.length<3){O.sillon.visible=false;return}O.sillon.visible=true;O.sillonU.uFront.value=min(1,(T9.length-1)/n)
   for(let i=0;i<=n;i++){const k=min(i,T9.length-1),q=T9[k],e=T9[max(0,k-3)],f=T9[min(T9.length-1,k+3)],l=hypot(f[0]-e[0],f[1]-e[1])||1,nx=-(f[1]-e[1])/l,nz=(f[0]-e[0])/l;for(let j=0;j<=m;j++){const x=(j/m*2-1)*.165,o=(i*(m+1)+j)*3;P[o]=q[0]+nx*x;P[o+1]=S.sol;P[o+2]=q[1]+nz*x}}g.attributes.position.needsUpdate=true},
  // La rose descend en tournant, et se pose sur l'épaule droite, du côté de l'œil.
  tomber(p,S,X){const O=U18.objets,Q=Q18,k=clamp((X-Q.coup-.5)/(Q.rose-Q.coup-.5)),r=O.rose;r.visible=true;const e=p.hands[1].shoulder;e.updateWorldMatrix(true,false);const but=e.localToWorld(v2.set(.10,.235,-.10)),h=1-k,la=R9.la(S,.5+1.5*h*h+.22*sin(k*9)*h,.35+1.1*h,0)
   r.position.set(mix(la[0],but.x,k*k),but.y+3.2*h*h*(1.2-.2*h)+.02*abs(sin((X-Q.rose)*14))*Math.exp(-max(0,X-Q.rose)*7)*(X>Q.rose?1:0),mix(la[2],but.z,k*k));const pose=etape(.82,1,k);r.rotation.set(mix(.5+k*5,-.62,pose),S.h+mix(k*7,.5,pose),mix(.6*sin(k*8),-.95,pose),'YXZ');r.scale.setScalar(1.25)},
  vue:(()=>{
   const Q=Q18
   // Au ras du sable, tout contre la pointe qui traîne ; elle se lève, l'œil recule et s'ouvre avec elle, en glissant à l'envers du cercle. Le doigt, de tout près. L'explosion, d'en bas. Et lui.
   const LARGE=[[1.02,-.35,3.15,.17,-.75,1.0,.30,35],[1.45,-.60,4.10,.24,-.10,.2,1.10,42],[1.86,-.74,5.05,.32,.50,-.2,1.66,42],[2.45,-.84,5.70,.40,1.02,-.6,1.92,41],[3.06,-.72,5.55,.48,.50,-.2,1.48,38],[3.30,-.70,5.50,.48,.50,-.2,1.46,38]]
   const v=R9.vues(
    [Q.serre,(u,X,p,S)=>{const q=piste(LARGE,X),k=etape(1.02,1.76,X),[s,f,y]=S.nez,x=X/1.2,w=p.armed?0:y;return {de:mele([s+mix(.50,.34,x),f+mix(1.0,1.24,x),mix(.105,.15,x)+w*.8],q.slice(0,3),k),a:mele([s-.09,f-.12,mix(.13,.19,x)+w*.8],q.slice(3,6),k),f:mix(34,q[6],k),large:.55}}],
    [Q.coup,u=>({de:[mix(.44,.30,ease(u)),mix(2.04,1.80,ease(u)),mix(1.26,1.32,u)],a:[.02,.10,mix(1.47,1.51,u)],cote:-.06,large:.3,f:mix(36,34,u)})],
    [Q.pose,(u,X)=>{const x=X-Q.coup;return {phi:mix(.02,.14,u),D:mix(2.75,4.55,ease(x/1.15)),y:mix(.17,.30,u),vise:mix(1.62,1.96,ease(x/1.15)),f:mix(62,56,u),cote:-.2}}],
    [Q.fin,(u,X)=>{const x=X-Q.pose;return {phi:mix(-.62,-.36,etape(0,1.5,x)),D:mix(4.7,4.35,etape(0,1.5,x)),y:mix(.62,.86,etape(0,1.4,x)),vise:mix(1.50,1.40,etape(0,1.2,x)),f:mix(44,41,etape(0,1.4,x))}}])
   return (p,S,X,u)=>{
    const r=v(p,S,X,u);R9.cadrer(S,r);const O=U18.objets,serre=X>=Q.serre&&X<Q.coup,q=p.armed?bout(p,1,v3):p.hands[1].hand.getWorldPosition(v3)
    // Les gradins se lèvent là où pointe le fer, et restent debout après lui.
    {const f=etape(Q.quitte+.06,Q.quitte+.40,X)*(1-etape(2.90,3.20,X)),az=M18.azimut(q,p.armed?p.hands[1].hand.getWorldPosition(v2):p.hands[1].shoulder.getWorldPosition(v2),22.5);if(f>0&&X<2.76){S.az0??=az;S.az=az;const e=angleDiff(az,S.az0);if(abs(e)>.03)S.sens18=e<0?-1:1}M18.vague.value.set(S.az??az,f,.15,9*(S.sens18||1))}
    // Un éclat de soleil au bout de l'arme, tant qu'elle passe sur les gradins, et quand elle jaillit.
    {const x=X-Q.coup,e=x>=0?Math.exp(-x*2.2)*1.3:.62*etape(1.40,1.66,X)*(1-etape(2.74,2.92,X))*(.8+.2*sin(X*31));M18.eclat(q,e>.02&&!serre?.26+.14*e:0,e*.9,0xffd890)}
    S.flou18=serre?.85:X>=Q.pose?.30*etape(0,.5,X-Q.pose):X<1.7?.80*(1-etape(1.05,1.62,X)):0;S.point18=serre?1.55:X<1.7?mix(1.12,3.6,etape(1.0,1.6,X)):0
    // Sous la visière, une lueur chaude ; dans son dos, un liseré.
    if(serre){R9.eclaire(p,S,0,0xffd9a8,.75,.9,1.5,1.45,3.4);R9.eclaire(p,S,1,0xffc27a,5,-1.0,-1.3,2.3,5)}else R9.eteint(p,S)
    M18.bete(p,X<Q.pose);O.sillon.visible&&=X<Q.serre;return r}
  })(),
  fin(p,S){S.son9?.taire(.4);M18.finir(p,S);R9.eteint(p,S);S.feu9=null;const O=U18.objets;for(const k in O)if(O[k].isMesh)O[k].visible=false;uX.value=-9;p.h=S.h;p.cime9=null;if(p.cape)parade.souffler(p,0);tribunes.chut=0;p.oeil11=undefined}}
 machinerie18.grandes.foule={sons:['clameur18','racle18','chut18','houle18','pop18','petales18']}
 L.foule=Object.assign(saluer,{name:L.foule.name,price:L.foule.price,note:'Là où passe ta lame, les gradins se lèvent. Un doigt, et tout se tait. Puis tout explose.',court:L.foule})
}
//@@ tambour.js
'use strict'
// Le tambour. « Tambour de guerre », en grand : un désert de tout près, et c'est la peau d'un tambour ; la mailloche tombe et le sable saute. Un second coup, et les pieds du public répondent. Le
// roulement se serre, le sable danse, et il dessine l'emblème de celui qui frappe. Les mailloches en l'air, plus un bruit. Un dernier coup : la lice entière se ride jusqu'au mur. Il jette ses mailloches, et d'un bond, l'arme au poing, il est debout sur son tambour.
// Qui l'a payé voit tout cela. Les rivaux gardent la version serrée de pompes.js. Sans carte graphique, elle sert à tout le monde.
//   tambour18.objets : la caisse, la peau, le sable qui dort dessus, les mailloches ; tous naissent en coulisse et dorment cachés.
const tambour18={}
if(machinerie18.pointer){
 const U18=tambour18,M18=machinerie18,A=apparat,L=entrees9,R9=reveils,{film,piste,tenir,canal,etape,alea,secousse,boum,poussiere,bout,grains}=A.outils,doux=R9.doux
 const capeDe=p=>wares.cape.items[(p===a?myLook():p.look)?.cape]||{main:p.team,second:p.team,hem:gold},hexa=c=>'#'+new T.Color(c).getHexString()
 // ---- Les mesures ------------------------------------------------------------------------------------------------------------------------------
 // Tout se compte depuis la place qu'il aura à la fin, qui est celle du tambour : à sa droite, devant lui. LUI : où il se tient pour frapper. FER, ECU : son arme et son écu, plantés en attendant. RAYON, HAUT : la peau ; PENTE : de combien elle s'incline vers l'œil.
 const LUI=[0,-.90],FER=[1.22,.10],ECU=[-1.16,.04],RAYON=.47,HAUT=.82,PENTE=.115,TETE=.092,MANCHE=.38
 // ---- La partition ----------------------------------------------------------------------------------------------------------------------------
 //   un, deux : les coups lents ; roule : le roulement, de, à ; leve : les mailloches au ciel ; coup : le dernier ; lent : le ralenti d'après [vitesse, s'installe de, à, se lève de, à], compté depuis lui ;
 //   jette : les mailloches s'envolent ; pose : il est en l'air ; pied : il retombe debout sur la peau ; toc : une mailloche retombe à son tour.
 const Q18=U18.Q={un:.92,deux:1.82,roule:[2.44,3.27],leve:3.32,coup:3.78,lent:[.16,.06,.18,.62,1.0],jette:4.26,pose:4.80,pied:4.98,toc:5.62,fin:6.68}
 // Chaque coup : [quand, quelle main (1 : la droite), sa force]. Les pieds du public : quand ils touchent les planches.
 const COUPS=[[Q18.un,1,1],[Q18.deux,0,1.05],[Q18.deux,1,1.05],...[2.44,2.62,2.78,2.91,3.02,3.11,3.19,3.27].map((x,i)=>[x,1-i%2,.42+.05*i]),[Q18.coup,0,1.5],[Q18.coup,1,1.5]],PIEDS=[2.12,2.36,2.62,2.84,3.02,3.17]
 // ---- Les objets -------------------------------------------------------------------------------------------------------------------------------
 // uPli : la peau qui vibre [creux du milieu, hauteur des rides, leur course]. uOmbres : l'ombre des deux têtes [x, z, rayon, force]. uDanse : [où en est le dessin de 0 à 3, le tremblement, l'heure, depuis le dernier coup]. uSauts : [depuis le premier coup, depuis le second, depuis le petit, force du petit].
 const uPli={value:V()},uOmbres={value:[new T.Vector4(0,0,.2,0),new T.Vector4(0,0,.2,0)]},uDanse={value:new T.Vector4()},uSauts={value:new T.Vector4(-1,-1,-1,0)}
 const N18=U18.N=1700
 coulisses.file.push(()=>{
  const O=U18.objets={},cacher=m=>{m.visible=false;m.frustumCulled=false;world.add(m);return m}
  // La caisse : un ventre de bois peint, deux cercles de fer doré cloutés, des cordes en zigzag et leurs tirants de cuir, la peau rabattue sur le bord, un berceau de quatre pieds.
  {const M=new Mason(),y0=HAUT-.74;M.lathe(0,y0,0,[[.415,0],[.475,.09],[.525,.28],[.525,.44],[.475,.65],[.430,.735]],0x8d2a21,3,26)
   for(let i=0;i<13;i++){const h=i*tau/13,k=h+tau/26,g=h+tau/13;for(const [u,v,s] of [[h,k,1],[k,g,0]]){const haut=y0+.655,bas=y0+.085,yu=s?haut:bas,yv=s?bas:haut;M.strand([[.490*sin(u),yu,.490*cos(u)],[.532*sin(u+(v-u)*.3),yu+(yv-yu)*.3,.532*cos(u+(v-u)*.3)],[.540*sin(u+(v-u)*.55),yu+(yv-yu)*.55,.540*cos(u+(v-u)*.55)],[.490*sin(v),yv,.490*cos(v)]],[.013,.013,.013,.013],0xe9d7ae,9,5)}M.box(.541*sin(k-tau/52),y0+.30,.541*cos(k-tau/52),.050,.075,.022,0x5b3018,0,{ry:k-tau/52})}
   for(const y of [y0+.07,y0+.665]){M.lathe(0,y,0,[[.470,-.045],[.503,-.032],[.507,0],[.503,.032],[.470,.045]],0xd99a34,4,28);for(let i=0;i<20;i++){const h=(i+.5)*tau/20;M.ball(.506*sin(h),y,.506*cos(h),.016,.016,.016,0xf2c766,4,6)}}
   M.lathe(0,HAUT,0,[[.483,-.075],[.492,-.055],[.488,-.020],[.476,-.004],[RAYON-.004,-.003]],0xdcc59a,0,28);for(let i=0;i<26;i++){const h=i*tau/26;M.ball(.492*sin(h),HAUT-.045,.492*cos(h),.012,.012,.012,0x3a2a20,4,5)}
   for(let i=0;i<4;i++){const h=i*tau/4+tau/8,s=sin(h),c=cos(h);M.strand([[.42*s,y0+.16,.42*c],[.56*s,y0+.10,.56*c],[.66*s,.05,.66*c],[.76*s,-.03+.06*-c,.76*c]],[.036,.040,.040,.046],0x5e3a22,3,7)}M.lathe(0,y0-.005,0,[[0,-.01],[.42,0]],0x4a2d1b,3,20)
   const g=cacher(group(world));M.build(g);O.caisse=g;g.rotation.order='YXZ'}
  // La peau, et sur le devant de la caisse, les armes peintes : une seule image pour les deux (la moitié gauche, la moitié droite).
  {const P=[],U=[],K=[],I=[],nr=16,nt=44,B=R=>[-R]
   for(let j=0;j<=nr;j++){const r=j/nr;for(let i=0;i<=nt;i++){const h=i*tau/nt,x=RAYON*r*sin(h),z=RAYON*r*cos(h);P.push(x,HAUT+.012*(1-r*r),z);U.push((.5-x/(2*RAYON)*.985)*.5,.5+z/(2*RAYON)*.985);K.push(r);if(j<nr&&i<nt){const a=j*(nt+1)+i,b=a+nt+1;I.push(a,b,a+1,a+1,b,b+1)}}}
   const n0=P.length/3,na=12,nh=7,y0=HAUT-.74,ventre=v=>{const L9=[[.09,.475],[.28,.525],[.44,.525],[.65,.475]];for(let i=1;i<L9.length;i++)if(v<=L9[i][0]){const u=(v-L9[i-1][0])/(L9[i][0]-L9[i-1][0]);return mix(L9[i-1][1],L9[i][1],clamp(u))}return .475}
   for(let j=0;j<=nh;j++){const v=.115+.52*j/nh,r=ventre(v)+.016;for(let i=0;i<=na;i++){const h=PI+(i/na-.5)*1.12;P.push(r*sin(h),y0+v,r*cos(h));U.push(.5+.5*(.02+.96*i/na),.02+.96*j/nh);K.push(-1);if(j<nh&&i<na){const a=n0+j*(na+1)+i,b=a+na+1;I.push(a,a+1,b,a+1,b+1,b)}}}
   const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('uv',new T.Float32BufferAttribute(U,2));g.setAttribute('loin',new T.Float32BufferAttribute(K,1));g.setIndex(I);g.computeVertexNormals()
   const c=document.createElement('canvas');c.width=1024;c.height=512;const map=O.image=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;map.anisotropy=8;map.minFilter=T.LinearMipmapLinearFilter
   const m=new T.MeshLambertMaterial({map,alphaTest:.5});m.customProgramCacheKey=()=>'peau18';m.onBeforeCompile=s=>{Object.assign(s.uniforms,{uPli,uOmbres,uVoile:ciel.commun.uVoile})
    s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nattribute float loin;uniform vec3 uPli;varying vec3 vPeau;').replace('#include <beginnormal_vertex>','#include <beginnormal_vertex>\nvPeau=vec3(position.x,position.z,loin);if(loin>=0.){float b18=1.-loin*loin,e=11.*loin-uPli.z,dr=-2.*loin*(uPli.x+uPli.y*cos(e))-b18*uPli.y*11.*sin(e);vec2 u18=position.xz/max(.02,length(position.xz));objectNormal=normalize(vec3(-u18.x*dr/.47,1.,-u18.y*dr/.47));}').replace('#include <begin_vertex>','#include <begin_vertex>\nif(loin>=0.)transformed.y+=(1.-loin*loin)*(uPli.x+uPli.y*cos(11.*loin-uPli.z));')
    s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vPeau;uniform vec4 uOmbres[2];uniform sampler2D uVoile;').replace('#include <map_fragment>',`#include <map_fragment>
     if(vPeau.z>=0.){float n18=texture2D(uVoile,vPeau.xy*3.1).g,m18=texture2D(uVoile,vPeau.xy*13.+.3).r;diffuseColor.rgb*=(.80+.40*n18)*(.90+.20*m18);for(int i=0;i<2;i++){float d=length(vPeau.xy-uOmbres[i].xy);diffuseColor.rgb*=1.-uOmbres[i].w*smoothstep(uOmbres[i].z,uOmbres[i].z*.25,d);}diffuseColor.rgb*=1.-.45*smoothstep(.90,1.,vPeau.z);}`)}
   O.peau=new T.Mesh(g,m);O.peau.receiveShadow=true;O.peau.frustumCulled=false;O.caisse.add(O.peau)}
  // Le sable qui dort sur la peau : des centaines de petits cailloux taillés. Chacun connaît quatre places : éparse, en cercles, en étoile, puis dans l'emblème.
  {const f=new T.BoxGeometry(1.3,1.0,1.2),q=f.attributes.position;for(let i=0;i<q.count;i++){const x=Math.sign(q.getX(i)),y=Math.sign(q.getY(i)),z=Math.sign(q.getZ(i)),s=1+.30*sin(x*2.1+y*3.7+z*5.3),k=1-.22*(y>0?1:0)*(.5+.5*sin(x*4+z*9));q.setXYZ(i,q.getX(i)*s*k,q.getY(i)*s,q.getZ(i)*(2-s)*k)}f.computeVertexNormals()
   const g=new T.InstancedBufferGeometry();g.setAttribute('position',f.attributes.position);g.setAttribute('normal',f.attributes.normal);g.setIndex(f.index);for(const k of ['lieuxA','lieuxB','grain']){const b=new T.InstancedBufferAttribute(new Float32Array(N18*4),4);g.setAttribute(k,b)}g.instanceCount=N18
   const r=dice(1871),G9=g.attributes.grain.array,PA=g.attributes.lieuxA.array,PB=g.attributes.lieuxB.array,disque=(r0,r1)=>{const h=r(0,tau),d=sqrt(r(r0*r0,r1*r1));return [d*sin(h),d*cos(h)]}
   for(let i=0;i<N18;i++){let a=disque(0,.93);for(let k=0;k<3&&sin(a[0]*9+1)*cos(a[1]*8-.6)+.25<r(0,.9);k++)a=disque(0,.93);const C=[.34,.60,.86][i%3],h=r(0,tau),e=C+r(-1,1)*r(0,1)*.055,b=[e*sin(h),e*cos(h)],k=floor(r(0,8)),ry=r(.12,.92),l=r(-1,1)*r(0,1)*.05,ph=k*tau/8+.2,c=i%4?[ry*sin(ph)+l*cos(ph),ry*cos(ph)-l*sin(ph)]:[(.88+l)*sin(h),(.88+l)*cos(h)]
    PA.set([a[0]*RAYON,a[1]*RAYON,b[0]*RAYON,b[1]*RAYON],i*4);PB.set([c[0]*RAYON,c[1]*RAYON,0,0],i*4);G9.set([r(0,1)**3*.0062+.0030,r(0,1),r(0,1),r(0,1)],i*4)}
   const m=new T.MeshLambertMaterial({color:0xffffff,flatShading:true});m.customProgramCacheKey=()=>'grains18';m.onBeforeCompile=s=>{Object.assign(s.uniforms,{uDanse,uSauts,uPli,uOmbres})
    s.vertexShader=s.vertexShader.replace('#include <common>',`#include <common>
     attribute vec4 lieuxA,lieuxB,grain;uniform vec4 uDanse,uSauts,uOmbres[2];uniform vec3 uPli;varying vec3 vTon18;
     mat3 tour18(vec3 a){vec3 c=cos(a),s=sin(a);return mat3(c.y*c.z,c.y*s.z,-s.y,s.x*s.y*c.z-c.x*s.z,s.x*s.y*s.z+c.x*c.z,s.x*c.y,c.x*s.y*c.z+s.x*s.z,c.x*s.y*s.z-s.x*c.z,c.x*c.y);}
     // Un saut : parti à 0, haut de « h », d'autant plus long qu'il est haut ; puis un petit rebond.
     float saut18(float t,float h){float d=2.*sqrt(2.*h/9.8),u=t/max(.01,d),v=(t-d)/max(.01,d*.42);return t<0.?0.:u<1.?h*4.*u*(1.-u):v<1.?h*.16*4.*v*(1.-v):0.;}`)
     .replace('#include <beginnormal_vertex>',`float e18=uDanse.x,g18=grain.y,p18=clamp(e18*1.35-g18*.35,0.,1.),q18=clamp((e18-1.)*1.35-g18*.35,0.,1.),z18=clamp((e18-2.)*1.5-g18*.5,0.,1.);
      vec2 w18=mix(mix(mix(lieuxA.xy,lieuxA.zw,p18),lieuxB.xy,q18),lieuxB.zw,z18*z18*(3.-2.*z18));float l18=length(w18)/.47,f18=.30+.70*exp(-l18*l18*3.),b18=1.-l18*l18;
      float k18=.4+1.1*grain.z*grain.z,y18=max(saut18(uSauts.x-l18*.02,.200*k18*f18),saut18(uSauts.y-l18*.02,.190*k18*f18));y18=max(y18,saut18(uSauts.z-l18*.02,uSauts.w*k18*f18));
      float r18=uDanse.z*(31.+14.*g18)+grain.w*6.28;y18+=uDanse.y*(.4+k18)*.030*abs(sin(r18));w18+=uDanse.y*.012*vec2(sin(r18*.37+g18*40.),cos(r18*.41+grain.w*40.));
      // Le dernier coup les jette tous dehors, en gerbe ; quelques-uns restent.
      float s18=uDanse.w,reste18=step(g18,.10);vec2 d18=normalize(w18+vec2(sin(g18*60.),cos(g18*60.))*.05);if(s18>0.){float v18=(1.2+3.6*grain.z)*(1.-reste18*.94),u18=(1.8+3.4*grain.w)*(1.-reste18*.72);w18+=d18*v18*s18;float a18=u18*s18-4.9*s18*s18;y18=max(y18,reste18>.5?max(0.,a18):a18);}
      vec3 t18=vec3(g18*40.,grain.z*40.,grain.w*40.)+vec3(3.,5.,4.)*(y18*22.);mat3 R18=tour18(t18);vec3 f19=vec3(.72+.62*fract(g18*7.),.60+.50*fract(g18*13.),.72+.62*fract(g18*23.)),objectNormal=R18*(normal/f19);
      float o18=1.;for(int i=0;i<2;i++)o18*=1.-uOmbres[i].w*smoothstep(uOmbres[i].z,uOmbres[i].z*.25,length(w18-uOmbres[i].xy))*exp(-y18*12.);
      vTon18=(g18<.46?vec3(.90,.60,.24):g18<.76?vec3(.98,.76,.40):g18<.90?vec3(.66,.36,.13):vec3(1.,.90,.70))*(.74+.42*grain.w)*o18;`)
     .replace('#include <begin_vertex>','vec3 transformed=R18*(position*f19*grain.x)+vec3(w18.x,.82+.012*b18+max(0.,b18)*(uPli.x+uPli.y*cos(11.*l18-uPli.z))*step(0.,b18)+y18+grain.x*.62,w18.y);if(s18>0.&&transformed.y<-.1)transformed=vec3(0.,-9.,0.);')
    s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vTon18;').replace('#include <color_fragment>','diffuseColor.rgb=vTon18;')}
   O.grains=new T.Mesh(g,m);O.grains.frustumCulled=false;O.caisse.add(O.grains);O.places=g.attributes.lieuxB}
  // Les mailloches : un manche tourné, une tête bourrée, gainée de cuir cousu et cerclée. La tête est à MANCHE de la main, vers l'avant.
  O.mailloches=[0,1].map(()=>{const M=new Mason();M.at(0,0,0,0,()=>{M.lathe(0,-.17,0,[[0,-.012],[.026,-.008],[.030,.012],[.021,.03],[.0195,.24],[.024,.36],[.024,.46]],0x9a6536,3,9);M.lathe(0,-.06,0,[[.0245,-.05],[.0275,-.04],[.0275,.055],[.0245,.065]],0x4b2816,0,9)
    const TOUR=Array.from({length:12},(_,i)=>{const e=(i/11-.5)*PI*.97;return [max(.004,TETE*cos(e)**.86),.100*sin(e)]});M.lathe(0,MANCHE,0,TOUR,0xe3cda2,9,26);M.lathe(0,MANCHE-.086,0,[[.030,-.022],[.051,-.015],[.058,.004],[.054,.016]],0xd99a34,4,16);M.lathe(0,MANCHE+.0935,0,[[.043,-.006],[.041,.002],[.030,.006],[0,.0075]],0x6d3420,0,16);for(let i=0;i<8;i++){const h=i*tau/8;M.ball(.035*sin(h),MANCHE+.0985,.035*cos(h),.0045,.0035,.0045,0xe9d7ae,0,5)}},{rx:-PI/2});const g=cacher(new T.Group());M.build(g);world.add(g);g.traverse(m=>{m.castShadow=false});return g})
 })
 // ---- L'image de la peau --------------------------------------------------------------------------------------------------------------------------
 // À gauche, le parchemin : ses veines, ses taches, l'endroit que l'on frappe, et l'emblème presque effacé. À droite, les armes peintes sur le bois. Refait seulement si l'emblème ou les couleurs changent.
 U18.peindre=p=>{
  const O=U18.objets;if(!O?.image)return false;const nom=R9.nomBlason(p),c=capeDe(p),cle=[nom,c.main,c.hem].join();if(O.cle===cle)return false;O.cle=cle;const g=O.image.image.getContext('2d'),r=dice(77),S=512;if(!g)return false
  g.clearRect(0,0,1024,512);g.save();g.beginPath();g.rect(0,0,S,S);g.clip();const f=g.createRadialGradient(256,256,20,256,256,262);f.addColorStop(0,'#8a5c33');f.addColorStop(.30,'#96683b');f.addColorStop(.74,'#875a31');f.addColorStop(1,'#5b381d');g.fillStyle=f;g.fillRect(0,0,S,S)
  for(let i=0;i<60;i++){g.globalAlpha=r(.04,.13);g.fillStyle=i%3?'#4e2e17':'#c08f58';g.beginPath();g.ellipse(r(0,S),r(0,S),r(12,80),r(8,40),r(0,3),0,tau);g.fill()}
  g.lineCap='round';for(let i=0;i<40;i++){let x=r(0,S),y=r(0,S),h=r(0,tau);g.globalAlpha=r(.12,.30);g.strokeStyle='#40230f';g.lineWidth=r(.7,2.1);g.beginPath();g.moveTo(x,y);for(let k=0;k<9;k++){h+=r(-.5,.5);x+=cos(h)*r(8,22);y+=sin(h)*r(8,22);g.lineTo(x,y)}g.stroke()}
  // Un cercle aux couleurs de celui qui frappe, et les marques des coups au milieu.
  g.globalAlpha=.85;g.strokeStyle=hexa(c.main);g.lineWidth=13;g.beginPath();g.arc(256,256,228,0,tau);g.stroke();g.globalAlpha=.9;g.strokeStyle=hexa(c.hem??0xe0a840);g.lineWidth=3;for(const l of [219,237]){g.beginPath();g.arc(256,256,l,0,tau);g.stroke()}
  g.globalCompositeOperation='source-atop';for(let i=0;i<300;i++){g.globalAlpha=r(.08,.30);g.fillStyle=i%2?'#7b4f2a':'#b98a55';const h=r(0,tau),d=i<180?r(0,1)**.8*110:r(200,250);g.beginPath();g.ellipse(256+d*cos(h),256+d*sin(h),r(2,11),r(1,5),r(0,3),0,tau);g.fill()}g.restore()
  // Les armes : un écu cerné d'or, l'emblème dedans, un peu de peinture écaillée.
  g.save();g.translate(768,256);const ecu=k=>{g.beginPath();g.moveTo(-190*k,-214*k);g.lineTo(190*k,-214*k);g.lineTo(190*k,-10*k);g.bezierCurveTo(190*k,120*k,80*k,190*k,0,226*k);g.bezierCurveTo(-80*k,190*k,-190*k,120*k,-190*k,-10*k);g.closePath()};g.globalAlpha=1;ecu(1);g.fillStyle='#e2a63c';g.fill();ecu(.90);g.fillStyle='#2a1710';g.fill();ecu(.875);g.fillStyle=hexa(c.main);g.fill()
  g.fillStyle=hexa(blasons[nom]?.color??0xffcb53);R9.embleme(g,nom,0,-22,122);g.fill('evenodd');g.globalCompositeOperation='source-atop';for(let i=0;i<70;i++){g.globalAlpha=r(.12,.5);g.fillStyle=i%2?'#3a1d12':'#7a2a1e';g.beginPath();g.ellipse(r(-190,190),r(-214,226),r(1,7),r(1,4),r(0,3),0,tau);g.fill()}g.restore();O.image.needsUpdate=true;R.initTexture?.(O.image)
  // Où vont les grains pour dessiner l'emblème : on le peint en petit, et l'on tire au sort dans ce qui est plein. Vu de l'œil, le haut est du côté de celui qui frappe.
  try{const n=120,d=U18.brouillon??=Object.assign(document.createElement('canvas'),{width:n,height:n}),q=d.getContext('2d',{willReadFrequently:true});q.clearRect(0,0,n,n);q.fillStyle='#fff';R9.embleme(q,nom,n/2,n/2,n*.355);q.fill('evenodd');const D=q.getImageData(0,0,n,n).data,pleins=[];for(let i=0;i<n*n;i++)if(D[i*4+3]>128)pleins.push(i);const B=O.places.array,e=dice(9)
   for(let i=0;i<N18;i++){let x,z;if(i%5===0||pleins.length<20){const h=e(0,tau),l=.90+e(-1,1)*.022;x=l*sin(h);z=l*cos(h)}else{const k=pleins[floor(e(0,pleins.length))];x=-(((k%n)+e(0,1))/n*2-1);z=-((floor(k/n)+e(0,1))/n*2-1)}B[i*4+2]=x*RAYON;B[i*4+3]=z*RAYON}O.places.needsUpdate=true}catch{}
  return true}
 // ---- Les sons ---------------------------------------------------------------------------------------------------------------------------------
 const {mouler,mode,souffle,masse,al,chance}=grenier,va=(k,e=.5)=>k*al(1-e,1+e)
 // Une grande peau : les notes d'une membrane ronde, qui descendent un peu ; la claque de la mailloche ; le bois de la caisse. Le sable qui retombe. Mille pieds sur des planches. Une dune qui court.
 mouler('peau18',1.5,0.085,3,x=>{masse(x,0,118,52,.34,3.4);for(const [r,d,k] of [[1,.40,1.5],[1.59,.26,.9],[2.14,.17,.55],[2.30,.14,.4],[2.65,.11,.32],[3.16,.08,.2]])mode(x,.001,58*r*al(.99,1.01),d,va(k,.15));souffle(x,0,{a:.0008,d:.012,lo:240,hi:2600,k:2.0});souffle(x,0,{a:.002,d:.055,lo:70,hi:520,k:2.6});mode(x,.002,al(232,246),.05,.5);mode(x,.002,al(402,420),.03,.3)})
 mouler('gravier18',.8,0.07,3,x=>{for(let i=0;i<150;i++){const q=.05+.62*al(0,1)**.8,k=va(.5,.8)*(1-q);mode(x,q,al(2600,7400),al(.0015,.005),k);if(chance(.3))souffle(x,q,{a:.0003,d:.0015,lo:2500,hi:9000,k})}})
 mouler('pieds18',.7,0.1,3,x=>{for(let i=0;i<34;i++){const q=.004+.085*al(0,1),k=va(.42);masse(x,q,al(86,128),al(46,60),al(.05,.10),k);souffle(x,q,{a:.001,d:.012,lo:160,hi:1200,k:k*.7})}souffle(x,.02,{a:.02,d:.12,lo:50,hi:260,k:1.7})})
 mouler('dune18',2.2,0.1,2,x=>{souffle(x,0,{a:.10,d:.42,lo:180,hi:1500,k:1.6,rude:9});souffle(x,.06,{a:.35,d:.55,lo:900,hi:5200,k:1.1,rude:15});souffle(x,.1,{a:.5,d:.5,lo:2200,hi:8200,k:.7,n:900});souffle(x,0,{a:.02,d:.5,lo:34,hi:120,k:2.2,rude:7})})
 // ---- Le corps ---------------------------------------------------------------------------------------------------------------------------------
 // leve : de combien chaque mailloche est levée, 0 sur la peau, 1 tout en haut. Entre deux coups elle remonte vite, plane, puis tombe en prenant de la vitesse.
 const leve=(X,i)=>{let p=null,n=null;for(const c of COUPS)if(c[1]===i){if(c[0]<=X)p=c;else if(!n)n=c}const un=p&&p[0]===Q18.un,T9=n&&n[0]===Q18.un?.36:n&&n[0]===Q18.deux?.26:.15,monte=p?1-Math.exp(-max(0,X-p[0]-(un?.10:.018))*(un?5.5:n&&n[0]-p[0]<.4?15:8.5)):1,bat=p&&n?min(1,(n[0]-p[0])*2.1+.12):1,chute=n?1-clamp((X-n[0]+T9)/T9)**2.2:1;return max(0,monte)*chute*bat}
 U18.pli=()=>uPli.value.x*.8 // de combien la peau s'enfonce sous la mailloche
 const GESTE={noms:['rx','ry','rz','tx','ty','bas','py'],
  c:[[0,.02,0,0,-.06,0,.05,0],[.60,.06,.05,0,-.04,0,.03,.01],[.92,-.10,.05,0,-.16,0,.09,0],[1.04,-.09,.05,0,-.15,0,.09,0],[1.40,.10,.04,0,.02,.0,.03,.02],[1.72,.16,-.05,0,.06,0,.0,.03],[1.82,-.20,-.05,0,-.14,0,.12,-.02],[2.30,.0,.0,0,.0,0,.06,0],[3.24,-.16,0,0,-.10,0,.12,0],[3.40,.16,0,0,.10,0,.0,.04],[3.62,.20,0,0,.10,0,.0,.05],[3.78,-.30,0,0,-.14,0,.20,-.03],[4.10,-.26,0,0,-.04,0,.18,-.02],[4.44,.02,0,0,.02,0,.06,0],[4.56,.16,0,0,.12,0,-.02,.04],[5.10,.06,0,0,.04,0,.02,.01]]}
 // À la fin : il retombe debout sur la peau, plie les genoux, se redresse, et la lame s'ouvre.
 const FINALE={noms:GESTE.noms,
  b:[[4.80,.62,1.10,-.16],[4.94,.66,1.04,-.10],[5.02,.74,.56,-.06],[5.16,.78,.52,-.08],[5.44,.88,.62,-.10],[5.70,.88,.52,-.17],[6.70,.88,.51,-.17]],
  a:[[4.80,-.86,.62,.04],[4.94,-.90,.58,.04],[5.04,-.74,.02,-.22],[5.18,-.74,.0,-.24],[5.50,-.78,.28,-.28],[6.70,-.77,.26,-.29]],
  c:[[4.80,.10,0,0,-.04,0,0,.03],[4.96,.04,0,0,-.10,0,0,.02],[5.04,-.30,0,0,-.10,0,.22,-.05],[5.16,-.30,0,0,-.08,0,.20,-.04],[5.46,.12,0,0,.08,0,.0,.03],[5.74,.06,.02,0,.02,.0,.02,.01],[6.70,.07,.02,0,.03,.0,.01,.01]],
  l:[[4.80,.05,1.30],[4.96,.0,1.36],[5.05,-.90,-.30],[5.18,-1.05,-.34],[5.46,-1.10,.62],[5.74,-1.12,.42],[6.70,-1.12,.45]]}
 // Combien le public se retient : silence, puis ses pieds, puis plus rien, puis tout.
 const PUBLIC=[[0,1],[1.90,.98],[2.05,.80],[3.20,.72],[3.36,1.13],[3.76,1.13],[3.78,0]]
 const v1=V(),v2=V(),v3=V(),qA=new T.Quaternion(),mA=new T.Matrix4(),eA=new T.Euler()
 const frapper={T:Q18.fin,bref:.2,dit:Q18.coup+.60,Q:Q18,gros:false,film:film([0,{a:[-.42,1.0,-.2],b:[.42,1.0,-.2],l:[0,0]}],[Q18.fin,{}]),
  debut(p,S){
   const O=U18.objets;M18.voile('tambour');S.son9=canal();S.feu9={};S.image9=()=>M18.nettete(S);S.suite=0;S.flou18=0;U18.peindre(p);p.armed=S.arme
   {const q=toTown(S.x,S.z);airs.uSec18?.value.set(q.x,q.z,S.sol+3.4,2.9)} // on vient de l'apporter : ni la caisse ni les mailloches n'ont blanchi
   S.C=[S.x,S.sol,S.z];const l=R9.la(S,...LUI);presente.poser(p,l[0],l[2],S.h);O.caisse.position.set(S.x,S.sol,S.z);O.caisse.rotation.set(-PENTE,S.h,0);O.caisse.visible=true;O.caisse.updateWorldMatrix(true,true);O.mailloches.forEach(m=>{m.visible=true})
   uPli.value.set(0,0,0);uDanse.value.set(0,0,0,0);uSauts.value.set(-1,-1,-1,0);for(const o of uOmbres.value)o.w=0;S.vol=null},
  pas(p,S,X,d){
   const Q=Q18,O=U18.objets,u=X-Q.coup,apres=u>=0,bruit=(k,o)=>M18.bruit(S,k,o),fin=X>=Q.pose
   // Le temps : au premier coup, le sable reste un instant en l'air ; au dernier, tout.
   {const [v,a0,a1,b0,b1]=Q.lent,w=X-Q.un;S.lent=apres?mix(mix(1,v,etape(a0,a1,u)),1,etape(b0,b1,u)):w>0?1-.62*etape(.02,.07,w)*(1-etape(.24,.46,w)):1}S.suite+=d*S.lent;const T9=S.suite;S.une('t1',Q.un,()=>{S.t1=T9});S.une('t2',Q.deux,()=>{S.t2=T9});S.une('t3',Q.coup,()=>{S.t3=T9});S.une('t4',Q.pied,()=>{S.t4=T9})
   // Il frappe derrière sa caisse ; quand la vague est passée sur l'œil, il est en l'air, et il retombe debout dessus.
   {const l=R9.la(S,...(fin?[0,0]:LUI)),w=max(0,Q.pied-X),y=HAUT+.014+4.9*w*w*1.6;p.x=l[0];p.z=l[2];p.h=S.h;p.floor=S.sol+(fin?y:0);tenir(p,fin?FINALE:GESTE,X);p.jambes18=fin?[-1,1].map(c=>{const q=R9.la(S,c*.235,c*.05),r=min(1,w*8);return {x:q[0],y:y+.16*r*(c>0?1.2:.8),z:q[2],rx:-.35*r}}):null}
   if(!fin&&p.mise9){const k0=leve(X,0),k1=leve(X,1),haut=etape(Q.leve-.06,Q.leve+.10,X)*(1-etape(Q.coup-.13,Q.coup-.03,X)),jet=etape(Q.jette-.10,Q.jette+.03,X),bras=(k,c)=>{const b=X>=Q.coup?.16*k:k,e=[c*(mix(.17,.70,ease(b))),mix(.27,.98,b)+.10*sin(PI*b),mix(-.54,-.20,b)];e[0]=mix(e[0],c*.66,haut);e[1]=mix(e[1],1.17,haut);e[2]=mix(e[2],-.16,haut);return [mix(e[0],c*.80,jet),mix(e[1],1.02,jet),mix(e[2],-.18,jet)]};p.mise9.a=bras(k0,-1);p.mise9.b=bras(k1,1);S.leve=[k0,k1];S.haut=haut;S.jet=jet}
   // La peau vibre, le sable suit.
   {let pli=0,ride=0,ph=0;for(const [x,,k] of COUPS){const w=X-x;if(w>=0&&w<.8){const e=k*Math.exp(-w*9);pli-=.040*e*cos(w*62);ride+=.007*k*Math.exp(-w*6);ph=w*60}}if(S.t4!==undefined){const w=T9-S.t4;pli-=.026*Math.exp(-w*9)*cos(w*62)+.008*min(1,w*20);ride+=.004*Math.exp(-w*6);ph=w*60}uPli.value.set(pli,min(.012,ride),ph)
    const roule=etape(Q.roule[0]-.04,Q.roule[0]+.20,X)*(1-etape(Q.roule[1],Q.roule[1]+.05,X)),e=S.t1===undefined?0:min(1,(T9-S.t1)/.30)+(S.t2===undefined?0:min(1,(T9-S.t2)/.30))+etape(Q.roule[0]+.06,Q.roule[1]+.02,X)
    uDanse.value.set(e,roule*(.55+.6*etape(...Q.roule,X)),T9,S.t3===undefined?0:max(1e-4,T9-S.t3));uSauts.value.set(S.t1===undefined?-1:T9-S.t1,S.t2===undefined?-1:T9-S.t2,S.t4===undefined?-1:T9-S.t4,.11)}
   // La vague de sable : elle part de la caisse et court jusqu'au mur ; ses rides restent.
   if(apres){const deux=S.t4!==undefined,w=T9-(deux?S.t4:S.t3),r=deux?.45+11*w:.45+11.6*w;S.front=r;M18.rider(S.C,r,(deux?.085:.27)*etape(0,.05,w)/(1+.05*r)*(1-etape(5.5,8.5,r)),fin&&!deux?0:.044*etape(0,.3,w))}
   // Le public.
   M18.humeur(apres?1.5:.2,piste(PUBLIC,X)[0]);{const n=PIEDS.find(x=>X<x+.10);if(apres){const w=T9-S.t3-(5.8-.45)/11.6;M18.pied.value.set(w>-.05?w+.05:-1,.50*Math.exp(-max(0,w)*1.2),S.h,1)}else M18.pied.value.set(n?X-n+.27:-1,.15,S.h,etape(1.86,2.04,X))}
   // La lumière baisse de coup en coup ; au dernier, elle claque.
   const ombre=.16*etape(Q.un,Q.un+.3,X)+.12*etape(Q.deux,Q.deux+.3,X)+.14*etape(...Q.roule,X);Object.assign(S.feu9,{hemi:(apres?1+.25*Math.exp(-u*4):1-ombre),soleil:(apres?1+.30*Math.exp(-u*4):1-ombre*.9),froid:1,expo:apres?1+.10*Math.exp(-u*5)*(doux?.3:1):1})
   this.sons(p,S,X,bruit);if(p.cape)parade.souffler(p,apres?1.0*Math.exp(-(T9-S.t3)*1.6)+.10:.10,1);if(apres)p.cime9=[.40*Math.exp(-(T9-S.t3)*2.4)*cos((T9-S.t3)*9),.04*sin(X*3)]
   if(apres)this.suites(p,S,X,d,T9-S.t3)
  },
  sons(p,S,X,bruit){
   const Q=Q18,[x,,z]=S.C;COUPS.forEach(([q,i,k],n)=>{if(n&&COUPS[n-1][0]===q)return;S.une('c'+n,q,()=>{const gros=q===Q.un||q===Q.deux,der=q===Q.coup;if(der)S.son9?.rendre();bruit('peau18',{g:der?1.5:gros?1.05:.34+.42*k,v:der?.80:gros?.94:1.06+.03*(n%2)});if(gros){boum(62,.34,.5);R9.secoue(.8);bruit('gravier18',{g:.9,q:.20})}else if(der){boum(44,.62,1.2);boum(88,.40,.6);foley(900,90,.7,.45);bruit('pieds18',{g:1.1,q:.0});bruit('dune18',{g:1.2,q:.04});R9.secoue(1.3)}else R9.secoue(.16+.05*n)})})
   PIEDS.forEach((q,i)=>S.une('p'+i,q,()=>{bruit('pieds18',{g:.95-.07*i,v:.92+.02*i});R9.secoue(.55);if(i<3)for(let k=0;k<9;k++){const h=S.h+alea(-.6,.6);poussiere(20.1*sin(h),20.1*cos(h),{n:1,v:.5,taille:.30,force:.30,haut:2.4,rayon:.3})}}))
   S.une('tait',Q.roule[1]+.06,()=>S.son9?.taire(.10));S.une('coeur',Q.leve+.14,()=>parade.son.coeur(.55))
   S.une('cri',Q.coup+.30,()=>{bruit('clameur18',{g:.95,v:.94});cheer(1.8);rumeur.jouer?.('hourra',{gain:.50,plat:true});rumeur.jouer?.('oh',{gain:.40,plat:true})});S.une('mur',Q.coup+1.02,()=>{bruit('pieds18',{g:.6,v:.8});boum(56,.30,.7)});S.une('bravo',Q.pied+.55,()=>{rumeur.jouer?.('hourra',{gain:.42,vitesse:.94,plat:true});rumeur.jouer?.('bravo',{gain:.40,plat:true,attente:.5})})
   S.une('jette',Q.jette,()=>{foley(700,2200,.18,.20)});S.une('passe',Q.pose-.20,()=>{foley(300,1500,.40,.34);const o=R9.oeil,q=R9.la(S,0,0),l=hypot(o.x-q[0],o.z-q[2])||1;for(let i=0;i<7;i++)poussiere(o.x-(o.x-q[0])/l*(.5+.12*i),o.z-(o.z-q[2])/l*(.5+.12*i),{n:3,v:.9,taille:.62,force:.62,haut:.6,rayon:.5})})
   S.une('pied',Q.pied,()=>{bruit('peau18',{g:1.35,v:.88});boum(54,.44,.9);foley(420,1900,.40,.24);tone(1320,1290,.9,'sine',.05);tone(1980,1950,.7,'sine',.025);R9.secoue(1.1);bruit('gravier18',{g:.8,q:.12});cheer(1.2);poussiere(S.x,S.z,{n:18,v:2.8,taille:.42,force:.5,haut:.5,rayon:.6})})
   S.une('toc',Q.toc,()=>{bruit('sable1',{g:.8});foley(240,120,.10,.20)});S.une('toc2',Q.toc+.30,()=>foley(260,140,.07,.10))
  },
  // Ce qui suit le dernier coup : la gerbe de sable, la poussière derrière la crête, le mur qui la reçoit.
  suites(p,S,X,d,w){
   S.une('gerbe',Q18.coup,()=>{for(let i=0;i<34;i++){const h=alea(tau),v=alea(.6,3.2);grains.jette(7,S.C[0]+.3*sin(h),S.sol+HAUT+.05,S.C[2]+.3*cos(h),sin(h)*v,alea(1.4,3.6),cos(h)*v,alea(.02,.05),alea(.9,1.8),0xf0c987)}poussiere(S.C[0],S.C[2],{n:20,v:4.2,taille:.5,force:.5,haut:.5,rayon:.6})})
   S.pous=(S.pous||0)+d*S.lent*70;while(S.pous>1){S.pous--;if(S.front<16){const h=S.h+PI+alea(-1.5,1.5)+(Math.random()<.5?PI:0),r=S.front-alea(.1,.7),x=S.C[0]+r*sin(h),z=S.C[2]+r*cos(h);if(hypot(x,z)<20)poussiere(x,z,{n:1,v:1.4,taille:.38,force:.34,haut:.7,rayon:.2})}}
   S.une('mur9',Q18.coup+1.0,()=>{for(let i=0;i<15;i++){const h=S.h+(i-7)*.095;poussiere(20.0*sin(h),20.0*cos(h),{n:3,v:2.2,taille:.62,force:.42,haut:1.5,rayon:.3})}})
  },
  apres(p,S,X){
   const Q=Q18,O=U18.objets,fin=X>=Q.pose
   if(!fin){
    // Les mailloches : la main les tient, la peau les arrête. Au moment du coup, la tête est exactement dessus.
    if(S.jet<.98||!S.vol)for(const i of [0,1]){const m=O.mailloches[i],c=i?1:-1,k=S.leve?.[i]??1,h=p.hands[i].hand.getWorldPosition(v1),haut=S.haut||0;const ouvre=X>=Q.coup?.16*k:k;let phi=mix(mix(-.30,1.16,clamp(ouvre)**.8),1.20,haut);phi=mix(phi,1.1,S.jet||0);const yaw=S.h+c*mix(mix(.16,-.95,clamp(ouvre)),-1.05,max(haut,S.jet||0))
      for(let j=0;j<5;j++){v2.set(-sin(yaw)*cos(phi),sin(phi),-cos(yaw)*cos(phi)).multiplyScalar(MANCHE).add(h);O.caisse.worldToLocal(v3.copy(v2));const y=HAUT+.012+uPli.value.x*.8+TETE*.96,e=y-v3.y,dessus=hypot(v3.x,v3.z)<RAYON+.06;if(!dessus||e<0&&!(k<.03))break;phi=clamp(phi+clamp(e/MANCHE,-.3,.3),-1.1,1.4)}
      m.quaternion.setFromEuler(eA.set(phi,yaw,0,'YXZ'));m.position.copy(h);m.updateMatrixWorld();O.caisse.worldToLocal(v3.copy(v2));const o=uOmbres.value[i],e=max(0,v3.y-HAUT-TETE);o.set(v3.x-.10*e,v3.z+.16*e,TETE*(1.15+1.5*e),.62*Math.exp(-e*2.6))}
    if(X>=Q.jette&&!S.vol){S.vol=O.mailloches.map((m,i)=>({p:m.position.clone(),v:R9.la({x:0,z:0,sol:0,h:S.h},(i?1:-1)*alea(1.0,1.5),alea(-.4,.3),4.6),r:alea(9,13)*(i?1:-1)}));S.volT=S.suite}
    if(S.vol){const w=S.suite-S.volT;O.mailloches.forEach((m,i)=>{const o=S.vol[i];m.position.set(o.p.x+o.v[0]*w,o.p.y+o.v[1]*w-4.9*w*w,o.p.z+o.v[2]*w);m.rotation.set(o.r*w,S.h,0,'YXZ');uOmbres.value[i].w=0})}
    // L'arme et l'écu attendent, plantés de part et d'autre.
    if(S.vol&&X>Q.pose-.02)O.mailloches.forEach(m=>{m.visible=false});if(p.armed){M18.serrer(p,O.mailloches[1].quaternion,O.mailloches[0].quaternion);S.fer??=M18.planter(p,S,R9.la(S,...FER),{haut:-1.46});S.fiche18=S.fer;M18.garder(p,S);if(!S.ecu18)M18.planterEcu(p,S,R9.la(S,...ECU),{cap:.24,penche:.20});M18.garderEcu(p,S)}
   }else{
    if(S.fiche18)M18.rendreArme(p,S);M18.rendreEcu(p,S);M18.montrerEcu(p,etape(Q.pied+.1,5.6,X))
    // L'une des mailloches retombe dans le sable, rebondit, et roule un peu.
    const m=O.mailloches[1],w=X-Q.toc,y=w<0?4.9*w*w:w<.30?4.9*w*(.30-w):w<.44?4.9*(w-.30)*(.44-w):0,l=max(0,min(w,.9)),q=R9.la(S,-1.02-.34*ease(l/.9),.72+.10*l,TETE*.98+y);m.position.set(q[0],q[1],q[2]);m.rotation.set(w<0?-.12+w*10:.10*y,S.h+.9+.8*ease(l/.9),0,'YXZ');m.visible=w>-.7;O.mailloches[0].visible=false;for(const o of uOmbres.value)o.w=0
   }
  },
  vue:(()=>{
   const Q=Q18
   const v=R9.vues(
    // 1. Un désert, au ras des dunes ; la mailloche y tombe comme une montagne, et l'œil saute avec le sable.
    [1.36,(u,X)=>{const k=etape(0,1.0,X),l=etape(Q.un,1.36,X);return {de:[mix(.20,.03,k),mix(.63,.57,k)+.20*l,mix(.848,.862,k)+.150*l],a:[mix(.03,.0,k),-.05,mix(.850,.858,k)+.030*l],f:mix(30,31,k)+3*l,large:.35}}],
    // 2. En grand, d'en bas : lui, son tambour, son arme et son écu plantés ; et les gradins qui répondent.
    [2.44,(u,X)=>({de:[mix(.46,.24,u),mix(3.70,3.05,ease(u)),mix(.32,.40,u)],a:[0,-.35,mix(1.38,1.33,u)],f:mix(48,46,u),large:.5})],
    // 3. Au-dessus de la peau : le sable danse et dessine.
    [3.30,(u,X)=>{const k=ease(u);return {de:[mix(.40,.06,k),mix(1.10,.70,k),mix(1.66,2.06,k)],a:[0,mix(-.08,.0,k),mix(.90,.84,k)],f:mix(40,36,k),large:.3}}],
    // 4. Plus un bruit : ses yeux, et les deux mailloches ouvertes au-dessus de lui.
    [Q.coup,u=>({de:[mix(.30,.20,ease(u)),mix(2.50,2.20,ease(u)),mix(1.02,1.10,u)],a:[0,-.85,mix(1.80,1.84,u)],f:mix(43,41,u),large:.45})],
    // 5. Le dernier coup, au ras du sable : la vague vient droit sur l'œil et lui passe dessus.
    [Q.pose,(u,X,p,S)=>{const w=X-Q.coup,e=[mix(.46,.60,u),mix(3.55,3.80,ease(w/.9)),mix(.27,.25,u)],r=hypot(e[0],e[1])-(S.front||0);e[2]+=.10*Math.exp(-r*r/.35);return {de:e,a:[mix(.06,.0,u),-.4,mix(1.02,1.16,u)],f:mix(48,46.5,u),large:.5}}],
    // 6. Et lui, debout sur son tambour.
    [Q.fin,(u,X)=>{const x=X-Q.pose;return {phi:mix(-.54,-.26,etape(0,1.45,x)),D:mix(5.0,4.65,etape(0,1.45,x)),y:mix(.34,.60,etape(0,1.4,x)),vise:mix(1.74,1.72,etape(0,1.2,x)),f:mix(46,43.5,etape(0,1.4,x))}}])
   return (p,S,X,u)=>{
    const r=v(p,S,X,u);R9.cadrer(S,r);const gros=X<1.36,yeux=X>=3.30&&X<Q.coup
    M18.flouter(p,gros);S.flou18=gros?1:X>=2.44&&X<3.30?.40:yeux?.80:X>=Q.pose?.26*etape(0,.5,X-Q.pose):0;S.point18=gros?.62:X<3.30?1.25:yeux?3.2:0
    if(yeux){R9.eclaire(p,S,0,0xffd2a0,.8,.6,1.4,1.3,3.8);R9.eclaire(p,S,1,0xffb870,4,-1.1,-2.2,2.3,5)}else if(gros){R9.eclaire(p,S,0,0xffc98a,.50,-.62,.18,1.06,1.5)}else R9.eteint(p,S)
    M18.bete(p,X<Q.pose);return r}
  })(),
  fin(p,S){S.son9?.taire(.4);M18.finir(p,S);R9.eteint(p,S);S.feu9=null;airs.uSec18?.value.set(0,0,0,0);const O=U18.objets;if(O){O.caisse.visible=false;O.mailloches.forEach(m=>{m.visible=false})}p.h=S.h;p.x=S.x;p.z=S.z;for(const l of p.legs){l.px=null;l.swing=null}p.cime9=null;if(p.cape)parade.souffler(p,0);tribunes.chut=0}}
 machinerie18.grandes.tambour={sons:['clameur18','peau18','gravier18','pieds18','dune18'],preparer:p=>U18.peindre(p)}
 L.tambour=Object.assign(frapper,{name:L.tambour.name,price:L.tambour.price,note:'Le sable saute sur la peau et dessine ton emblème. Au dernier coup, la lice se ride.',court:L.tambour})
}
//@@ colosse.js
'use strict'
// Le colosse. « Pas de géant », en grand : au ras du sable, une flaque où dort le ciel, des cailloux, une coccinelle. Boum. L'eau se ride, les cailloux sautillent ; dans le reflet, quelque chose
// d'énorme approche, et ses yeux brûlent. Boum. Vu d'en bas, chaque pas soulève les gradins. La semelle passe au-dessus de l'œil, plus un bruit ; elle s'abat dans la flaque. Il se penche, et il te regarde.
// Qui l'a payé voit tout cela. Les rivaux gardent la version serrée de pompes.js. Sans carte graphique, elle sert à tout le monde.
//   colosse18.objets : le sable et sa flaque, les cailloux et les gouttes, la couronne d'eau, la semelle, la coccinelle ; tous naissent en coulisse et dorment cachés.
const colosse18={}
if(machinerie18.pointer){
 const U18=colosse18,M18=machinerie18,A=apparat,L=entrees9,R9=reveils,{film,piste,tenir,canal,etape,alea,secousse,boum,poussiere,bout,grains}=A.outils,doux=R9.doux
 const capeDe=p=>wares.cape.items[(p===a?myLook():p.look)?.cape]||{main:p.team,second:p.team,hem:gold}
 // ---- La partition ----------------------------------------------------------------------------------------------------------------------------
 // PAS : [quand le pied touche, quel pied (1 : le droit), où : à sa droite, devant lui]. Le dernier est le grand. LUI : où en est son corps, devant lui, à chaque instant.
 const Q18=U18.Q={vole:.98,large:1.36,semelle:2.70,tait:3.22,coup:3.66,lent:[.15,.05,.16,.62,1.10],pose:4.46,penche:5.02,revient:5.72,fin:6.56}
 const PAS=[[-1,-1,-.27,-3.68],[-.5,1,.27,-3.46],[.64,1,.27,-2.86],[1.30,-1,-.27,-2.04],[1.96,1,.27,-1.22],[2.60,-1,-.27,-.40],[3.66,1,.25,.42],[4.40,-1,-.27,-.26]]
 const LUI=[[0,-3.70],[.12,-3.66],[.64,-3.24],[.80,-3.18],[1.30,-2.42],[1.46,-2.36],[1.96,-1.60],[2.12,-1.54],[2.60,-.78],[2.80,-.70],[3.26,-.12],[3.54,-.07],[3.66,.02],[4.0,.0],[4.4,0]]
 const EAU=[.10,.66,.46,.31],FORCES=[.42,.68,.86,1,1.7] // la flaque : à sa droite, devant lui, ses deux rayons ; ce que pèse chaque pas
 const CHOCS=PAS.slice(2,7).map((p,i)=>[p[0],FORCES[i],p[2],p[3]])
 // ---- Les objets -------------------------------------------------------------------------------------------------------------------------------
 // Tout est bâti dans son repère : x à sa droite, z derrière lui ; on pose l'ensemble à sa place. uChocs : [depuis combien de temps ce pas a touché, sa force, où : x, z].
 const uChocs={value:Array.from({length:5},()=>new T.Vector4(-1,0,0,0))},uLui={value:new T.Vector4()},uPieds={value:new T.Vector2()},uCoul={value:[V(),V(),V()]},uAile={value:new T.Vector4()},uRide={value:new T.Vector4()},uChute={value:-1},uCour={value:new T.Vector4()},uNet18={value:0}
 const uLa={value:new T.Matrix4()},uPlace={value:new T.Vector4()} // de nos mètres vers les siens ; sa place et son cap
 coulisses.file.push(()=>{
  const O=U18.objets={},cacher=m=>{m.visible=false;m.frustumCulled=false;world.add(m);return m}
  // Le sable autour de la flaque : la matière de la lice, un bord relevé, de l'eau. Ce que l'eau renvoie : le ciel, et lui, que l'on dessine en silhouette sur un plan debout à l'endroit où il marche.
  {const nx=52,nz=46,W=3.3,D=2.9,P=[],N9=[],V9=[],I=[];for(let j=0;j<=nz;j++)for(let i=0;i<=nx;i++){const x=(i/nx-.5)*W+EAU[0],z=-((j/nz-.5)*D+EAU[1]-.10);P.push(x,0,z);N9.push(0,1,0);V9.push(i/nx*2-1,j/nz*2-1);if(i<nx&&j<nz){const a=j*(nx+1)+i,b=a+nx+1;I.push(a,a+1,b,a+1,b+1,b)}}
   const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('normal',new T.Float32BufferAttribute(N9,3));g.setAttribute('trait',new T.Float32BufferAttribute(V9,2));g.setIndex(I)
   const m=M18.sable('flaque',{uChocs,uLui,uPieds,uCoul,uPlace,uRide,uZen18:skyDome.material.uniforms.zenith,uMil18:skyDome.material.uniforms.milieu,uBas18:skyDome.material.uniforms.bas,...M18.mire,uNet18},{tete:`uniform float uNet18;uniform vec4 uChocs[5],uLui,uPlace,uRide;uniform vec2 uPieds,uMireK;uniform vec3 uCoul[3],uZen18,uMil18,uBas18,uMireO;uniform sampler2D uMire,uMireF;uniform mat4 uMireM,uMireD;
     vec2 chez18(vec2 P){vec2 v=P-uPlace.xy;return vec2(v.x*uPlace.z-v.y*uPlace.w,-v.x*uPlace.w-v.y*uPlace.z);}
     float bord18(vec2 s){vec2 v=(s-vec2(${EAU[0].toFixed(2)},${EAU[1].toFixed(2)}))/vec2(${EAU[2].toFixed(2)},${EAU[3].toFixed(2)});float h=atan(v.y,v.x);return length(v)*(1.+.13*sin(h*2.+.8)+.08*sin(h*3.-1.1)+.05*sin(h*5.+2.));}`,
    hauteur:`vec2 s=chez18(P);float d=bord18(s),n=textureLod(uVoile,P*1.3,0.).r,k=textureLod(uVoile,P*4.9,0.).g,fond=smoothstep(1.,.72,max(abs(q.x),abs(q.y)));
     float h=.030*exp(-pow((d-1.30)/.24,2.))*(.45+1.1*n)*(.8+.4*k)+.016*(n-.32)*smoothstep(1.0,1.7,d);h=max(h,0.)*smoothstep(.98,1.16,d);
     // Le grand pas : un cratère sous la semelle, une crête qui s'en va.
     float r=length((s-uRide.xy)*vec2(1.25,.86)),e=r-uRide.z;h+=uRide.w*(.085*exp(-e*e/(e>0.?.010:.045))*(.6+.8*n))*smoothstep(3.0,.6,uRide.z);
     return .0025+h*fond;`,
    couleur:`vec2 s=chez18(P);float d=bord18(s),fond=smoothstep(1.,.72,max(abs(q.x),abs(q.y)));return mix(vec3(1.),vec3(.52,.46,.42),smoothstep(1.55,1.02,d)*fond);`,
    fondu:1,mouille:`vec2 s=chez18(P);return smoothstep(1.055,.915,bord18(s))*(1.-smoothstep(.2,1.4,uRide.z)*.55*uRide.w);`})
   const f0=m.onBeforeCompile;m.onBeforeCompile=(s,r)=>{f0(s,r);const mal=[],change=(t9,de,vers)=>{if(!t9.includes(de))mal.push(de);return t9.replace(de,vers)};let f9=s.fragmentShader
    // Lui, vu dans l'eau : un plan debout, face à l'œil, là où il en est. uLui : [devant lui, hauteur de la foulée, éclat des yeux, présence]. uCoul : ses couleurs (cape, plumet, yeux).
    f9=change(f9,'vec3 ton18(vec2 P,vec2 q){',`vec3 lui18(vec3 P,vec3 r,vec3 fond){
      vec2 s=chez18(P.xz),v=chez18(r.xz+uPlace.xy);float t=(uLui.x-s.y)/min(-.02,v.y);if(v.y>-.02||t<0.||uLui.w<.01)return fond;if(uMireK.x>.5){vec4 k=uMireM*vec4(P+r*t,1.);vec2 u=k.xy/max(.01,k.w);vec4 l=texture2D(uMire,u);l*=step(0.,u.x)*step(u.x,1.)*step(0.,u.y)*step(u.y,1.);return mix(fond,l.rgb/max(.05,l.a)*vec3(.86,.90,.97),l.a*uLui.w);}float x=s.x+v.x*t,y=P.y+r.y*t-uLui.y;vec3 c=fond;float e=.012+.004*t;
      float jambe=min(max(abs(x-.24)-.15,abs(y-.32-uPieds.x*.5)-.34),max(abs(x+.24)-.15,abs(y-.32-uPieds.y*.5)-.34)),torse=length(max(abs(vec2(x,y-.98))-vec2(.30,.26),0.))-.14,tete=length(vec2(x*.98,y-1.66))-.49,ecu=length(vec2(x+.66,y-.98))-.45,plume=min(length(vec2(x+.02,y-2.25))-.17,min(length(vec2(x+.17,y-2.40))-.18,min(length(vec2(x+.36,y-2.43))-.135,length(vec2(x+.50,y-2.34))-.085)));
      vec3 fer=mix(vec3(.10,.115,.15),vec3(.30,.33,.40),smoothstep(-.4,1.,x+y-1.1));c=mix(c,uCoul[1]*.55,smoothstep(e,-e,plume));c=mix(c,fer*.75,smoothstep(e,-e,jambe));c=mix(c,fer*.9,smoothstep(e,-e,torse));c=mix(c,vec3(.55,.33,.08),smoothstep(e,-e,ecu));c=mix(c,uCoul[0]*.45,smoothstep(e,-e,ecu+.05));
      c=mix(c,fer+vec3(.42,.27,.12)*smoothstep(.10,.0,abs(tete+.045))*smoothstep(-.05,.4,x)+.20*smoothstep(.030+e,.0,abs(x))*step(1.88,y),smoothstep(e,-e,tete));c=mix(c,vec3(.60,.36,.09),smoothstep(e,-e,max(tete,abs(y-1.86)-.03)));c=mix(c,vec3(.006),smoothstep(e,-e,max(abs(x)-.31,abs(y-1.70)-.075)));
      float yeux=length((vec2(abs(x)-.155,y-1.70))/vec2(.085,.046));c+=uCoul[2]*uLui.z*(smoothstep(1.15,.75,yeux)*2.4+.55*exp(-yeux*yeux*.32));return mix(fond,c,uLui.w);}
     // Des ronds dans l'eau, un par pas, qui partent du bord d'où il vient.
     vec3 ronds18(vec2 P){vec2 s=chez18(P),o=vec2(0.);for(int i=0;i<5;i++){float a=uChocs[i].x;if(a<=0.||a>1.6)continue;vec2 v=s-vec2(${EAU[0].toFixed(2)}+.10,${(EAU[1]-.10).toFixed(2)});float d=length(v),f=smoothstep(a*1.15,a*1.15-.16,d)*exp(-a*2.5)*exp(-d*1.1);o+=v/max(d,.02)*f*uChocs[i].y*sin(d*62.-a*46.);}
      // Après le grand pas, l'eau qui reste clapote dans tous les sens.
      o+=uRide.w*(vec2(textureLod(uVoile,P*2.7+uRide.z*.30,0.).r,textureLod(uVoile,P.yx*2.7-uRide.z*.26,0.).g)+.5*vec2(textureLod(uVoile,P*7.9-uRide.z*.5,0.).g,textureLod(uVoile,P.yx*7.9+uRide.z*.4,0.).r)-.75)*3.2;return vec3(o.x*uPlace.z-o.y*uPlace.w,0.,-o.x*uPlace.w-o.y*uPlace.z);}
     vec3 ton18(vec2 P,vec2 q){`)
    f9=change(f9,'float flaque=smoothstep(.80,.88,mouille);','float flaque=smoothstep(.80,.88,mouille);bool sec18=uNet18>.5&&flaque<.5;');f9=change(f9,'*.011*flaque);','*.004*flaque+ronds18(P)*.20*flaque);');f9=change(f9,'mix(3.6,.6,flaque)).rgb;','mix(3.6,.6,flaque)).rgb;if(flaque>.5){float h9=max(.02,rebond.y);image=mix(uBas18,uMil18,smoothstep(-.03,.2,h9));image=mix(image,uZen18,smoothstep(.1,.72,h9));if(uMireK.x>.5){vec4 k9=uMireD*vec4(uMireO+rebond*24.,1.);vec2 u9=k9.xy/max(.01,k9.w);vec4 l9=texture2D(uMireF,u9);image=mix(image,l9.rgb/max(.05,l9.a)*vec3(.80,.84,.92),l9.a*step(0.,u9.x)*step(u9.x,1.)*step(0.,u9.y)*step(u9.y,1.));}image=lui18(vLieu,rebond,image);image=mix(image,image*vec3(.62,.54,.48),.55*uRide.w);}');f9=change(f9,'image,clamp(brille*(.10+.9*rasant),0.,.92)','image,clamp(brille*(.10+.9*rasant)+.62*flaque,0.,.94)')
    f9=change(f9,'#include <opaque_fragment>','if(sec18)discard;\n#include <opaque_fragment>') // tout à la fin : le relief se lit de point en point, et un point jeté trop tôt trouble ses voisins
    s.fragmentShader=f9;if(mal.length)console.error('colosse : le sable a changé',mal.join(' | '))}
   O.flaque=cacher(new T.Mesh(g,m));O.flaque.receiveShadow=true;O.flaque.userData.sol18=true;O.flaque.userData.net18=uNet18}
  // Les cailloux : quatre-vingts pierres roulées, qui sautent à chaque pas ; et les grains que perd la semelle. Un seul maillage.
  {const f=new T.OctahedronGeometry(1,1),q=f.attributes.position,nn=f.attributes.normal,v=V();for(let i=0;i<q.count;i++){const x=q.getX(i),y=q.getY(i),z=q.getZ(i),s=1+.15*sin(x*3.1+y*2.3)+.09*sin(z*4.7-x*2.);v.set(x+.16*sin(y*5+z*3),y/.66,z/.88+.16*sin(x*6)).normalize();nn.setXYZ(i,v.x,v.y,v.z);q.setXYZ(i,x*s,y*s*.66,z*s*.88)}
   const n0=U18.np=84,n2=60,n=n0+n2,g=new T.InstancedBufferGeometry();g.setAttribute('position',q);g.setAttribute('normal',f.attributes.normal);const A9=['lieu','sorte','elan'].map(k=>{const b=new T.InstancedBufferAttribute(new Float32Array(n*4),4);g.setAttribute(k,b);return b.array});g.instanceCount=n
   const r=dice(404),pose=(i,L9)=>L9.forEach((v,j)=>A9[j].set(v,i*4)),[ex,ey,ea,eb]=EAU,C=[0xa88a68,0x8a6a4c,0xc3ab86,0x6d5a4a,0xb79a72,0x94836e].map(c=>new T.Color(c))
   // Les grosses, choisies : elles tiennent le premier plan ; la première porte la coccinelle.
   const G9=[[-.17,.94,.056],[-.47,.78,.030],[.62,.98,.044],[.50,1.14,.024],[-.12,1.22,.021],[.30,1.26,.030],[-.62,1.16,.036],[.70,.56,.034],[-.40,.41,.028],[.16,1.12,.016]]
   for(let i=0;i<n0;i++){let s,f9,t9;if(i<G9.length)[s,f9,t9]=G9[i];else for(let k=0;k<20;k++){const h=r(0,tau),l=r(1.22,3.1);s=ex+cos(h)*ea*l*.95;f9=ey+sin(h)*eb*l*1.1;t9=.006+.016*r(0,1)**2.2;if(f9>.08&&f9<1.48)break}const c=C[floor(r(0,C.length))],k=r(.75,1.15);pose(i,[[s,t9*.42,-f9,t9],[r(0,1),r(0,1),r(0,1),0],[c.r*k,c.g*k,c.b*k,0]])}
   for(let i=0;i<n2;i++)pose(n0+i,[[PAS[6][2]+r(-.12,.12),.585,-(PAS[6][3]+.16+r(-.24,.24)),r(.0022,.0050)],[r(0,1),r(0,1),r(0,1),2],[.86,.56,.26,0]])
   const m=new T.MeshPhongMaterial({color:0xffffff,shininess:26,specular:0x3a3a3a});m.customProgramCacheKey=()=>'cailloux18';m.onBeforeCompile=s=>{Object.assign(s.uniforms,{uChocs,uChute})
    s.vertexShader=s.vertexShader.replace('#include <common>',`#include <common>
     attribute vec4 lieu,sorte,elan;uniform vec4 uChocs[5];uniform float uChute;varying vec3 vTon18;
     mat3 tour18(vec3 a){vec3 c=cos(a),s=sin(a);return mat3(c.y*c.z,c.y*s.z,-s.y,s.x*s.y*c.z-c.x*s.z,s.x*s.y*s.z+c.x*c.z,s.x*c.y,c.x*s.y*c.z+s.x*s.z,c.x*s.y*s.z-s.x*c.z,c.x*c.y);}
     float saut18(float t,float h){float d=2.*sqrt(2.*h/9.8),u=t/max(.01,d),v=(t-d)/max(.01,d*.45);return t<0.?0.:u<1.?h*4.*u*(1.-u):v<1.?h*.18*4.*v*(1.-v):0.;}`)
     .replace('#include <beginnormal_vertex>',`vec3 p18=lieu.xyz;float t18=lieu.w,y18=0.,tour9=0.;
      for(int i=0;i<4;i++){float d=length(p18.xz-uChocs[i].zw),h=.020*uChocs[i].y*uChocs[i].y*(.35+1.3*sorte.x)*exp(-d*.10)*(.022/(.012+t18));float a=uChocs[i].x-.02*sorte.y;if(uChocs[i].x>0.){y18=max(y18,saut18(a,h));tour9+=smoothstep(0.,.2,a)*h*(9.+14.*sorte.z);}}
      // Le grand pas : ce qui est près s'envole, et retombe plus loin.
      {float a=uChocs[4].x;vec2 v=p18.xz-uChocs[4].zw;float d=max(.05,length(v)),k=exp(-d*.9)*(.45+.9*sorte.y);if(sorte.w>1.5){float b=mod(uChute-sorte.x*.9,.9);y18=uChute>sorte.x*.9&&uChocs[4].x<=0.&&b<.35?-4.9*b*b:-9.;}
       else if(a>0.){float vy=(1.2+2.6*sorte.x)*k*(.030/(.016+t18)),T=2.*vy/9.8,b=min(a,T);p18.xz+=v/d*(.4+1.5*sorte.z)*k*b;y18=vy*b-4.9*b*b;tour9+=b*(8.+14.*sorte.y);}}
      mat3 R18=tour18(vec3(sorte.x*6.28,sorte.y*6.28,sorte.z*6.28)*(1.-sorte.w)+vec3(tour9,tour9*.6,tour9*.8));vec3 objectNormal=R18*normal;vTon18=elan.rgb*(sorte.w>.5?1.:.62+.38*smoothstep(-.8,.5,(R18*position).y));`)
     .replace('#include <begin_vertex>','vec3 transformed=R18*(position*t18)*(sorte.w>.5?.8:1.)+p18+vec3(0.,y18,0.);if(transformed.y<-.2)transformed=vec3(0.,-9.,0.);')
    s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vTon18;').replace('#include <color_fragment>','diffuseColor.rgb=vTon18;')}
   O.cailloux=cacher(new T.Mesh(g,m));O.cailloux.castShadow=false}
  // La gerbe : la nappe d'eau que chasse le dernier pas. Elle s'ouvre en corolle basse ; son bord épais ondule en quinze doigts ronds, et de chaque doigt se détache un chapelet de gouttes. uCour : [où : x, z, depuis quand].
  {const DOIGTS=15,phase=a=>a*DOIGTS+1.1*sin(a*2+.7)+.9*sin(a*3-1),sky=skyDome.material.uniforms,NAPPE=`
      uniform vec4 uCour;
      // x : le doigt (0 au creux, 1 au bout, tout en rondeur) ; y : la nappe, plus haute d'un côté que de l'autre.
      vec2 dent18(float a){float f=.5+.5*cos(a*${DOIGTS}.+1.1*sin(a*2.+.7)+.9*sin(a*3.-1.));return vec2(f*f*(3.-2.*f)*(.62+.38*sin(a*4.+1.3)*cos(a*3.+.4)),.5+.5*sin(a*2.-.6)*cos(a*3.+1.));}
      vec3 nappe18(float a,float v,float w){float vie=sin(3.1416*min(1.,(w+.03)/.52)),s=min(1.,v/.60),t=max(0.,(v-.60)/.40)*4.9;vec2 d=dent18(a);
       float H=vie*(.24+.13*d.y+.27*d.x),r=(.0115+.0215*d.x)*(.40+.60*vie),R=.26+1.05*w+(.13+.70*w)*s+(.07+.06*d.x+.34*w)*s*s*s,y=H*s*(1.36-.36*s*s);
       vec2 q=vec2(R,y)+vec2(.70,.71)*r*sin(t)+vec2(.71,-.70)*r*(1.-cos(t));return vec3(uCour.x+q.x*sin(a)*.94,max(-.05,q.y-.02),uCour.y+q.x*cos(a)*1.05);}`,
    CIEL=`uniform vec3 uZen18,uMil18;vec3 dehors18(vec3 n){return mix(vec3(.50,.30,.15),mix(uMil18,uZen18,smoothstep(.1,.9,n.y)),smoothstep(-.12,.16,n.y));}`
   const nu=240,nv=20,P=[],I=[];for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++)P.push(i/nu*tau,j/nv,0);for(const i of Array.from({length:nu},(_,i)=>i).sort((a,b)=>cos((b+.5)/nu*tau)-cos((a+.5)/nu*tau)))for(let j=0;j<nv;j++){const a=j*(nu+1)+i,b=a+nu+1;I.push(a,a+1,b,a+1,b+1,b)} // le fond d'abord, le devant ensuite : une seule passe suffit à la transparence
   const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('normal',new T.Float32BufferAttribute(P.map((_,i)=>i%3===2?1:0),3));g.setIndex(I)
   const m=new T.MeshPhongMaterial({color:0xffffff,side:T.DoubleSide,shininess:140,specular:0xffffff,transparent:true,forceSinglePass:true});m.customProgramCacheKey=()=>'couronne18c';m.onBeforeCompile=s=>{Object.assign(s.uniforms,{uCour,uVoile:ciel.commun.uVoile,uZen18:sky.zenith,uMil18:sky.milieu})
    s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec4 vEau;'+NAPPE)
     .replace('#include <beginnormal_vertex>','float w18=max(0.,uCour.z);vec3 q18=nappe18(position.x,position.y,w18),objectNormal=normalize(cross(nappe18(position.x+.012,position.y,w18)-nappe18(position.x-.012,position.y,w18),nappe18(position.x,position.y+.012,w18)-nappe18(position.x,position.y-.012,w18))+vec3(0.,1e-6,0.));vEau=vec4(position.xy,w18,dent18(position.x).x);').replace('#include <begin_vertex>','vec3 transformed=q18;')
    s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec4 vEau;uniform sampler2D uVoile;'+CIEL).replace('#include <color_fragment>',`float v18=min(1.,vEau.y/.60),levre18=smoothstep(.56,.70,vEau.y);vec2 c18=vec2(cos(vEau.x),sin(vEau.x));float n18=texture2D(uVoile,c18*.62+vec2(v18*.34-vEau.z*.5,v18*.22)).r,l18=texture2D(uVoile,c18*1.7+vec2(v18*.10-vEau.z*.9,.4)).g;
      // Elle se perce en ronds, tard, d'abord là où elle est mince : jamais en éclats.
      float plein18=(n18-.20)*1.7+.34*(1.-v18)+.22*levre18-1.25*smoothstep(.16,.50,vEau.z)*(.55+.45*v18);if(plein18<0.)discard;float bord18=smoothstep(.10,.02,plein18);
      diffuseColor.rgb=mix(vec3(.30,.56,.66),vec3(.92,.97,1.),clamp(.55*levre18+.8*bord18+.45*smoothstep(.20,.0,v18)+.35*smoothstep(.46,.70,l18),0.,1.));diffuseColor.a=clamp(.24+.26*smoothstep(.36,.68,l18)+.46*smoothstep(.30,.0,v18)+.36*levre18+.55*bord18,0.,1.);`)
     .replace('#include <opaque_fragment>',`vec3 oeil18=normalize(vViewPosition),r18=inverseTransformDirection(reflect(-oeil18,normal),viewMatrix);float ras18=pow(1.-abs(dot(normal,oeil18)),2.2),brille18=min(1.,dot(reflectedLight.directSpecular,vec3(.33))*1.6);
      outgoingLight=mix(outgoingLight,dehors18(r18)*1.25,.18+.62*ras18)+reflectedLight.directSpecular*1.2;diffuseColor.a=min(1.,diffuseColor.a+.55*ras18+brille18);\n#include <opaque_fragment>`)}
   O.couronne=cacher(new T.Mesh(g,m));O.couronne.castShadow=false
   // Les gouttes. Quatre se suivent au bout de chaque doigt, avec sa vitesse ; les autres giclent sous la semelle. Chacune est une petite image tournée vers l'œil, étirée dans le sens où elle file : une vraie boule d'eau, qui montre le ciel à l'envers.
   {const r=dice(733),L9=[];for(let k=0;k<DOIGTS;k++){let a=0,b=tau;const but=(Math.ceil(phase(0)/tau)+k)*tau;for(let i=0;i<40;i++){const c=(a+b)/2;phase(c)<but?a=c:b=c}for(let q=0;q<4;q++)L9.push([(a+b)/2+r(-.012,.012),.05+.065*q+r(0,.03),(.026-.0038*q)*r(.75,1.2),0])}
    for(let i=0;i<230;i++)L9.push([r(0,tau),r(0,1),.0065+.020*r(0,1)**2.4,1+r(0,.99)])
    const g=new T.InstancedBufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3));g.setAttribute('normal',new T.Float32BufferAttribute([0,0,1,0,0,1,0,0,1,0,0,1],3));g.setIndex([0,1,2,0,2,3]);g.setAttribute('sorte',new T.InstancedBufferAttribute(new Float32Array(L9.flat()),4));g.instanceCount=L9.length
    const m=new T.MeshPhongMaterial({color:0xffffff,shininess:160,specular:0xffffff,transparent:true});m.customProgramCacheKey=()=>'gouttes18';m.onBeforeCompile=s=>{Object.assign(s.uniforms,{uCour,uZen18:sky.zenith,uMil18:sky.milieu})
     s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nattribute vec4 sorte;varying vec2 vRond;varying vec4 vAxe;'+NAPPE).replace('#include <project_vertex>',`float w18=uCour.z,de18=0.,k18=fract(sorte.w);vec3 p18,e18;
       if(sorte.w<.5){de18=sorte.y;p18=nappe18(sorte.x,.82,de18);e18=(nappe18(sorte.x,.82,de18+.012)-nappe18(sorte.x,.82,de18-.012))/.024;e18.y=max(e18.y,0.)+.25;}
       else{vec2 d=vec2(sin(sorte.x),cos(sorte.x));float f=sorte.y*sorte.y;p18=vec3(uCour.x,.0,uCour.y)+vec3(d.x*.20,.01,d.y*.23);e18=vec3(d.x,0.,d.y)*(.55+3.1*f+.5*k18);e18.y=1.2+3.9*k18*(1.-.55*f);}
       float a18=w18-de18;vec3 c18=p18+e18*a18-vec3(0.,4.9*a18*a18,0.);e18.y-=9.8*a18;float t18=sorte.z*smoothstep(0.,.03,a18);if(a18<=0.||c18.y<-.03)t18=0.;
       vec4 mvPosition=modelViewMatrix*vec4(c18,1.);vec3 f18=mat3(modelViewMatrix)*e18;float l18=length(f18.xy);vec2 x18=l18>.05?f18.xy/l18:vec2(0.,1.);mvPosition.xy+=x18*position.y*t18*(1.+min(1.5,l18*.26))+vec2(x18.y,-x18.x)*position.x*t18;vRond=position.xy;vAxe=vec4(x18,vec2(x18.y,-x18.x));gl_Position=projectionMatrix*mvPosition;`)
     s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec2 vRond;varying vec4 vAxe;'+CIEL).replace('#include <normal_fragment_begin>','float d18=length(vRond),bout18=fwidth(d18)*1.4;if(d18>1.)discard;vec2 u18=vRond.y*vAxe.xy+vRond.x*vAxe.zw;vec3 normal=normalize(vec3(u18,sqrt(max(.0004,1.-d18*d18)))),nonPerturbedNormal=normal;').replace('#include <normal_fragment_maps>','')
      .replace('#include <opaque_fragment>',`vec3 n18=inverseTransformDirection(normal,viewMatrix);float ras18=pow(1.-normal.z,1.6);vec3 dedans18=dehors18(vec3(-n18.x,-n18.y*1.3-.05,-n18.z));outgoingLight=mix(dedans18*vec3(.80,.93,1.),dehors18(n18)*1.1,ras18*.7)+reflectedLight.directSpecular*2.5;diffuseColor.a=min(1.,.62+.38*ras18+dot(reflectedLight.directSpecular,vec3(.5)))*smoothstep(1.,1.-bout18,d18);\n#include <opaque_fragment>`)}
    O.gouttes=cacher(new T.Mesh(g,m));O.gouttes.castShadow=false}}
  // La semelle de la botte droite, que l'on verra d'en dessous : du cuir cousu, des clous de fer, un fer au talon. Origine à la cheville.
  {const M=new Mason(),bord=(h,k=1)=>{const z=-.055-.249*k*cos(h),w=.149*k*(1-.17*Math.exp(-(((z-.045)/.075)**2)));return [w*sin(h),z]},n=30;M.color(0x40281a);const c=M.vert(0,-.1545,-.055,0,-1,0,0,0,0);let av=null;for(let i=0;i<=n;i++){const [x,z]=bord(i*tau/n),q=M.vert(x,-.1535,z,.15*x,-1,.1*z,x,z,0);if(av!==null)M.tri(c,av,q);av=q}
   M.strand(Array.from({length:n+1},(_,i)=>{const [x,z]=bord(i*tau/n,.985);return [x,-.150,z]}),Array(n+1).fill(.0095),0x6b4a2c,0,5);for(let i=0;i<22;i++){const [x,z]=bord((i+.5)*tau/22,.80);if(z<.07)M.lathe(x,-.1535,z,[[0,-.0085],[.008,-.0075],[.0125,-.003],[.0135,.001]],0xb9bcc6,4,9)}
   for(const [x,z] of [[0,-.225],[-.045,-.175],[.045,-.175],[0,-.125],[-.05,-.075],[.05,-.075],[0,-.02]])M.lathe(x,-.1535,z,[[0,-.009],[.009,-.008],[.0135,-.003],[.0145,.001]],0xb9bcc6,4,9);M.strand(Array.from({length:13},(_,i)=>{const [x,z]=bord(PI+(i/12-.5)*2.5,.80);return [x,-.157,z]}),Array(13).fill(.0115),0x9a9da8,4,6)
   const g=cacher(new T.Group());M.build(g);world.add(g);g.traverse(m=>{m.castShadow=false});O.semelle=g}
  // La coccinelle : une demi-sphère rouge en deux élytres, une tête noire, six pattes, deux ailes. uAile : [élytres ouverts, battement, marche, ?]. Elle tient dans une seule matière.
  {const P=[],N9=[],K=[],B=[],I=[],coque=(cote)=>{const n0=P.length/3,na=16,nb=12;for(let j=0;j<=nb;j++)for(let i=0;i<=na;i++){const h=PI*i/na,e=PI*.5*j/nb,x=cote*sin(h)*cos(e)*.82,z=-cos(h)*cos(e),y=sin(e)*.72;P.push(x,y+.10,z);N9.push(x/.7,y/.55,z);const pts=[[.36,.56,-.40],[.40,.56,.16],[.62,.22,-.10],[.34,.36,.66]],noir=pts.some(([a9,b9,c9])=>hypot(abs(x)-a9,(y-b9)*.8,z-c9)<.125);K.push(...(noir?[.02,.015,.015]:[.95,.035,.018]));B.push(cote);if(i<na&&j<nb){const a=n0+j*(na+1)+i,b=a+na+1;I.push(a,b,a+1,a+1,b,b+1)}}}
   coque(1);coque(-1)
   const boule=(x,y,z,rx,ry,rz,c,part=0)=>{const n0=P.length/3,na=10,nb=6;for(let j=0;j<=nb;j++)for(let i=0;i<=na;i++){const h=tau*i/na,e=PI*(j/nb-.5),X=cos(e)*sin(h),Y=sin(e),Z=cos(e)*cos(h);P.push(x+X*rx,y+Y*ry,z+Z*rz);N9.push(X/rx,Y/ry,Z/rz);K.push(...c);B.push(part);if(i<na&&j<nb){const a=n0+j*(na+1)+i,b=a+na+1;I.push(a,a+1,b,a+1,b+1,b)}}}
   boule(0,.14,.02,.70,.20,.88,[.03,.025,.03]);boule(0,.24,-.94,.42,.30,.30,[.03,.025,.03]);for(const c of [-1,1]){boule(c*.26,.34,-1.12,.10,.11,.07,[.95,.93,.86]);boule(c*.15,.40,-1.32,.028,.028,.20,[.03,.025,.03]);for(let k=0;k<3;k++)boule(c*.78,.05,-.55+.5*k,.38,.05,.055,[.04,.03,.03],c*(3+k))}
   for(const c of [-1,1]){const n0=P.length/3;const tour=[[.95,.08],[.05,-.52],[.35,-.64],[.80,-.62],[1.30,-.42],[1.70,-.05],[1.88,.35],[1.80,.66],[1.50,.80],[1.10,.72],[.65,.42],[.20,-.10]];for(const [x,z] of tour){P.push(c*x,.46,z);N9.push(0,1,0);K.push(x/1.9,(z+.65)/1.45,2);B.push(c*2)}for(let k=1;k<tour.length;k++)I.push(n0,n0+k,n0+(k+1<tour.length?k+1:1))} // une aile de gaze : sa teinte dit où l'on est, pour les nervures
   const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('normal',new T.Float32BufferAttribute(N9,3));g.setAttribute('color',new T.Float32BufferAttribute(K,3));g.setAttribute('morceau',new T.Float32BufferAttribute(B,1));g.setIndex(I)
   const m=new T.MeshPhongMaterial({vertexColors:true,side:T.DoubleSide,shininess:60,specular:0x777777});m.customProgramCacheKey=()=>'coccinelle18b';m.onBeforeCompile=s=>{Object.assign(s.uniforms,{uAile});s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nattribute float morceau;uniform vec4 uAile;')
     .replace('#include <begin_vertex>',`vec3 transformed=position;float m18=abs(morceau),c18=sign(morceau);
      if(m18>.5&&m18<1.5){float a=uAile.x*1.25*c18;vec3 v=transformed-vec3(0.,.35,-.85);float co=cos(a),si=sin(a);v.xz=vec2(co*v.x+si*v.z,-si*v.x+co*v.z);v.y+=uAile.x*.45*(v.z*.5+.2);transformed=v+vec3(0.,.35,-.85);}
      else if(m18>1.5&&m18<2.5){float a=uAile.x<.05?0.:sin(uAile.y)*1.05;transformed.y+=abs(position.x)*sin(a);transformed.x*=cos(a)*smoothstep(0.,.35,uAile.x);if(uAile.x<.05)transformed=vec3(0.,.2,0.);}
      else if(m18>2.5){transformed.z+=.12*sin(uAile.z+m18*2.1+c18*1.57);transformed.y-=.02;}`)
    s.fragmentShader=s.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
      if(vColor.b>1.5){vec2 w=vColor.rg;float v18=smoothstep(.040,.014,min(min(abs(w.y-.12-.30*w.x),abs(w.y-.08-.62*w.x)),abs(w.y-.04-.95*w.x*w.x)));if(fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))>.30+.55*v18)discard;diffuseColor.rgb=mix(vec3(.66,.55,.44),vec3(.16,.10,.08),v18);}`)}
   O.bete=cacher(new T.Mesh(g,m));O.bete.castShadow=false}
 })
 // ---- Les sons ---------------------------------------------------------------------------------------------------------------------------------
 const {mouler,mode,souffle,masse,al,chance}=grenier,va=(k,e=.5)=>k*al(1-e,1+e)
 // Un pas de géant : la terre qui cède, très bas, puis l'acier qui se tasse, et le sable qui grince. Les cailloux qui retombent. L'eau que l'on chasse. Un petit moteur de coccinelle. Une armure qui se penche.
 mouler('pas18',1.3,0.085,3,x=>{masse(x,0,74,34,.26,3.6);masse(x,.012,128,58,.10,1.5);souffle(x,0,{a:.002,d:.07,lo:40,hi:380,k:3.0});souffle(x,.01,{a:.006,d:.06,lo:500,hi:3000,k:.7,rude:8});for(let i=0;i<7;i++)mode(x,.05+.16*al(0,1),al(700,2600),al(.02,.06),va(.12));souffle(x,.05,{a:.04,d:.20,lo:60,hi:260,k:1.3})})
 mouler('cailloux18',.55,0.06,4,x=>{for(let i=0;i<26;i++){const q=.02+.34*al(0,1)**.8,b=al(1500,4200),k=va(.8,.6)*(1-q);mode(x,q,b,al(.003,.009),k);mode(x,q,b*al(1.7,2.4),al(.002,.005),k*.5);souffle(x,q,{a:.0003,d:.0014,lo:1800,hi:8000,k:k*.7})}})
 mouler('gerbe18',1.1,0.12,2,x=>{souffle(x,0,{a:.003,d:.09,lo:300,hi:5200,k:2.8});souffle(x,.03,{a:.05,d:.22,lo:900,hi:7800,k:1.5,n:1200});masse(x,0,190,70,.05,1.4);for(let i=0;i<34;i++){const q=.12+.7*al(0,1),f=al(700,2300);mode(x,q,f,al(.006,.016),va(.35)*(1-q));mode(x,q+.004,f*1.5,.006,va(.2)*(1-q))}})
 mouler('aile18',.9,0.05,2,x=>{souffle(x,0,{a:.10,d:.30,lo:140,hi:900,k:1.6,rude:118});souffle(x,.02,{a:.12,d:.26,lo:900,hi:3000,k:.5,rude:118})})
 mouler('plaque18',.9,0.07,3,x=>{for(let i=0;i<9;i++){const q=.02+.6*al(0,1),b=al(380,1500);mode(x,q,b,al(.03,.09),va(.4));mode(x,q,b*al(2.1,2.9),al(.015,.05),va(.22));souffle(x,q,{a:.004,d:.03,lo:600,hi:3600,k:va(.25)})}souffle(x,0,{a:.16,d:.24,lo:90,hi:420,k:.9,rude:16})})
 // ---- Le corps ---------------------------------------------------------------------------------------------------------------------------------
 // Chaque pied : posé jusqu'à ce que l'autre ait porté le poids ; puis il pèle, monte, avance, plane, et tombe de tout son poids.
 const piedsA=(X,cote)=>{let p=null,n=null;for(const k of PAS)if(k[1]===cote){if(k[0]<=X)p=k;else if(!n)n=k}if(!n)return {s:p[2],f:p[3],y:0,rx:0,u:-1};const grand=n[0]===Q18.coup,petit=n[0]>Q18.coup,de=petit?n[0]-.42:n[0]===PAS[2][0]?.10:(PAS.filter(k=>k[0]<n[0]).at(-1)[0]+(grand?.16:.12)),u=clamp((X-de)/(n[0]-de)),H=petit?.07:grand?.60:.30
  const haut=grand?(u<.42?ease(u/.42):u<.885?1:1-((u-.885)/.115)**2.4):(u<.5?ease(u/.5):u<.68?1:1-((u-.68)/.32)**2.6),av=grand?ease(clamp(u/.60)):ease(clamp((u-.08)/.80));return {s:mix(p[2],n[2],av)+.03*cote*sin(PI*u),f:mix(p[3],n[3]+(grand?.10*(1-ease(clamp((u-.885)/.115))):0),av),y:H*haut,rx:u<=0||u>=1?0:grand?mix(-.5*sin(PI*min(1,u*2.2)),.30,ease(clamp((u-.45)/.25)))*(u>.9?1-(u-.9)/.1:1):(-.55*sin(PI*min(1,u*2.1))+.34*sin(PI*clamp((u-.45)/.55))),u}}
 const CORPS={noms:['rx','ry','rz','tx','ty','bas','py'],
  a:[[0,-.76,.02,-.10],[3.0,-.80,.06,-.08],[3.56,-.86,.22,.02],[3.70,-.84,.06,-.18],[4.46,-.82,.10,-.20],[5.10,-.70,.30,-.44],[6.56,-.70,.31,-.45]],
  b:[[0,.78,.0,-.06],[3.0,.82,.06,-.02],[3.56,.90,.34,.10],[3.70,.92,.10,-.10],[4.46,.88,.30,-.08],[5.00,.86,.62,-.06],[6.56,.86,.63,-.06]],
  c:[[0,.03,0,0,-.06,0,.02,0],[2.7,.05,0,0,-.12,0,.02,0],[3.50,.16,0,0,-.10,0,-.02,.03],[3.66,-.16,.05,0,-.14,0,.17,-.03],[3.90,-.20,.05,0,-.10,0,.19,-.03],[4.46,-.10,.02,0,-.10,0,.10,0],[5.02,-.44,-.05,.03,-.34,.06,.13,0],[5.62,-.45,-.05,.03,-.36,.07,.13,0],[5.82,-.44,-.03,.03,-.42,-.26,.13,0],[6.14,-.44,-.03,.03,-.42,-.26,.13,0],[6.36,-.45,-.04,.03,-.36,.07,.13,0],[6.56,-.45,-.04,.03,-.36,.07,.13,0]],
  l:[[0,-1.15,-.40],[3.0,-1.10,-.30],[3.56,-1.0,.30],[3.72,-1.25,-.35],[4.46,-1.0,.40],[5.02,-.62,1.18],[6.56,-.60,1.20]]}
 const YEUX=[[4.9,0,-.004,1,.35,0],[5.10,0,-.006,1.12,.35,0],[5.70,0,-.006,1.12,.35,0],[5.84,-.085,-.008,1.15,0,0],[6.10,-.085,-.008,1.10,0,.15],[6.30,0,-.004,.95,0,.85],[6.6,0,-.004,.95,0,.85]] // [de côté, vers le haut, ouverture, colère, joie]
 const PUBLIC=[[0,.97],[1.30,.95],[2.70,.93],[3.24,1.13],[3.64,1.13],[3.66,0]]
 const v1=V(),v2=V(),v3=V()
 const marcher={T:Q18.fin,bref:.2,dit:Q18.coup+.74,Q:Q18,gros:false,film:film([0,{a:[-.76,.02,-.10],b:[.78,.0,-.06],l:[-1.15,-.40]}],[Q18.fin,{}]),
  debut(p,S){
   const O=U18.objets;M18.voile('geant');S.son9=canal();S.feu9={};S.image9=()=>M18.nettete(S);S.suite=0;S.flou18=0;S.sortie=0
   for(const m of [O.flaque,O.cailloux,O.couronne,O.gouttes]){m.position.set(S.x,S.sol,S.z);m.rotation.y=S.h;m.visible=m===O.flaque||m===O.cailloux;m.updateMatrixWorld()}O.bete.visible=true
   uPlace.value.set(S.x,S.z,cos(S.h),sin(S.h));uRide.value.set(PAS[6][2],PAS[6][3]+.08,0,0);for(const c of uChocs.value)c.x=-1;const c=capeDe(p);[new T.Color(c.main),new T.Color(c.second??c.main),p.lids?p.lids.tone.value:new T.Color(0xffc048)].forEach((k,i)=>uCoul.value[i].set(k.r,k.g,k.b))
   const l=R9.la(S,0,piste(LUI,S.t0)[0]);presente.poser(p,l[0],l[2],S.h);p.legs[1].foot.add(O.semelle);O.semelle.position.set(0,0,0);O.semelle.visible=false},
  pas(p,S,X,d){
   const Q=Q18,O=U18.objets,u=X-Q.coup,apres=u>=0,bruit=(k,o)=>M18.bruit(S,k,o)
   // Le temps : lourd tant qu'il marche ; suspendu quand la semelle s'abat.
   {const [v,a0,a1,b0,b1]=Q.lent;S.lent=apres?mix(mix(1,v,etape(a0,a1,u)),1,etape(b0,b1,u)):.80}S.suite+=d*(apres?S.lent:1)
   const l=R9.la(S,0,piste(LUI,X)[0]);p.x=l[0];p.z=l[2];p.h=S.h;tenir(p,CORPS,X)
   // Les jambes : posées pied par pied (machinerie.js). Le bassin pèse sur la jambe qui porte.
   const D9=piedsA(X,1),G9=piedsA(X,-1);S.pieds=[G9,D9];p.jambes18=S.pieds.map(q=>{const w=R9.la(S,q.s,q.f,q.y);return {x:w[0],y:q.y,z:w[2],rx:q.rx}})
   if(p.mise9){const k=clamp((D9.y-G9.y)/.3,-1,1),c=CHOCS.reduce((s,[x,f9])=>{const w=X-x;return w>=0&&w<.5?max(s,min(1,f9)*Math.exp(-w*8)*min(1,w/.03)):s},0),m=p.mise9,h=X<Q.pose?1:0;m.bas=(m.bas||0)+.055*CHOCS.reduce((s,[x])=>x<Q.coup?max(s,etape(x-.12,x,X)*(1-etape(x+.10,x+.44,X))):s,0);m.rz=(m.rz||0)+.085*k*h;m.px=(m.px||0)-.05*k*h;m.py=(m.py||0)-.050*c+.02*abs(k)*h;m.rx-=.05*c;m.a[2]+=.10*k*h;m.b[2]-=.10*k*h}
   p.regard18=X>4.9?piste(YEUX,X):null
   // Ce que la terre renvoie de chaque pas.
   CHOCS.forEach(([x,f9,s,f],i)=>{const c=uChocs.value[i];S.une('h'+i,x,()=>{S['s'+i]=S.suite});c.set(S['s'+i]===undefined?-1:max(1e-4,S.suite-S['s'+i]),f9,s,-(f+.08))})
   {const w=S.s4===undefined?0:S.suite-S.s4,r=.52+10.5*w;uRide.value.z=.18+1.9*w;uRide.value.w=w>0?etape(0,.03,w)*Math.exp(-w*.9):0;S.front=w>0?r:0;if(w>0){const q=R9.la(S,PAS[6][2],PAS[6][3]+.08);M18.rider(q,r,.125*etape(0,.05,w)/(1+.08*r)*(1-etape(5.5,8.5,r)),0,{traine:.75})}}
   uLui.value.set(piste(LUI,X)[0],p.mise9?-(p.mise9.bas||0)*.3:0,.9+.25*sin(X*5),1-etape(Q.semelle-.1,Q.semelle+.5,X));uPieds.value.set(D9.y,G9.y)
   // Le public saute à chaque pas, malgré lui ; au dernier, il est soulevé de son banc.
   M18.humeur(apres?1.4:.2,piste(PUBLIC,X)[0]);{let k=-1,f9=0;for(const [x,q9] of CHOCS)if(X>=x){k=X-x;f9=q9}if(apres)k=S.suite-S.s4;M18.pied.value.set(k,min(.5,.10+.26*f9*f9),S.h,apres?1:.0)}
   // La lumière : il passe devant le soleil.
   const nuit=etape(1.96,3.30,X)*(1-etape(Q.coup,Q.coup+.05,X));Object.assign(S.feu9,{hemi:(1-.40*nuit)*(apres?1+.22*Math.exp(-u*4):1),soleil:(1-.52*nuit)*(apres?1+.26*Math.exp(-u*4):1),froid:1,expo:apres?1+.08*Math.exp(-u*5)*(doux?.3:1):1})
   this.sons(p,S,X,bruit);if(p.cape)parade.souffler(p,apres?.8*Math.exp(-max(0,S.suite-(S.s4||0))*1.8)+.10:.16,1);if(apres)p.cime9=[.34*Math.exp(-(S.suite-S.s4)*2.4)*cos((S.suite-S.s4)*9),.04*sin(X*3)]
   uChute.value=X>3.0?X-3.0:-1;uCour.value.set(PAS[6][2],-(PAS[6][3]+.10),S.s4===undefined?-1:S.suite-S.s4,0)
   this.voler(p,S,X)
  },
  sons(p,S,X,bruit){
   const Q=Q18;CHOCS.forEach(([x,f9,s,f],i)=>S.une('b'+i,x,()=>{const grand=i===4,q=R9.la(S,s,f+.06);if(grand)S.son9?.rendre();bruit('pas18',{g:grand?1.6:.55+.55*f9,v:grand?.78:1.02-.05*i});bruit('cailloux18',{g:.35+.5*f9,q:.10+.02*i,v:alea(.9,1.1)});boum(grand?40:62-4*i,grand?.62:.26+.16*f9,grand?1.3:.6);R9.secoue(grand?1.7:.35+.55*f9)
     poussiere(q[0],q[2],{n:grand?9:8+i*3,v:grand?4.4:1.5+.4*i,taille:grand?.44:.34+.03*i,force:grand?.34:.5,haut:.5,rayon:.22});if(grand){bruit('gerbe18',{g:1.1});foley(1200,140,.5,.4)}}))
   S.une('vole',Q.vole,()=>bruit('aile18',{g:.9,q:0}));S.une('plaque',Q.semelle+.10,()=>bruit('plaque18',{g:.55}));S.une('tait',Q.tait,()=>S.son9?.taire(.12));S.une('coeur',Q.tait+.12,()=>parade.son.coeur(.55))
   S.une('cri',Q.coup+.34,()=>{bruit('clameur18',{g:.85,v:.9});cheer(1.6);rumeur.jouer?.('oh',{gain:.9,plat:true});rumeur.jouer?.('hourra',{gain:.55,plat:true,attente:.7})});S.une('penche',Q.pose+.05,()=>bruit('plaque18',{g:1.0,v:.88}));S.une('souffle',Q.penche,()=>foley(160,70,.9,.16));S.une('vient',Q.revient-.42,()=>bruit('aile18',{g:.8,v:1.06}));S.une('pose',Q.revient+.06,()=>tone(1760,1740,.35,'sine',.035));S.une('sourit',6.30,()=>{tone(1175,1172,.5,'sine',.03);tone(1568,1560,.6,'sine',.03)})
  },
  // La coccinelle : sur sa pierre, elle s'en va au premier coup ; à la fin, elle se pose sur le bord de l'écu.
  voler(p,S,X){const O=U18.objets,m=O.bete,Q=Q18,t18=.024;let q,cap,ouvre=0,pique=0,roule=0;const saut=(w,h)=>{const D9=2*sqrt(2*h/9.8);return w<0||w>D9?0:h*4*(w/D9)*(1-w/D9)}
   if(X<Q.vole){const k=.02*sin(X*1.4),h=saut(X-CHOCS[0][0],.016);q=[-.17+.010*sin(X*2.1),.945+.012*X,.056*.72+.012+h];cap=2.1+.6*X+k;pique=-.05}
   else if(X<Q.large){const w=X-Q.vole,k=w/(Q.large-Q.vole);ouvre=min(1,w/.10);q=[-.17+.16*k+.10*k*k+.04*sin(w*22),.96+.16*k,.062+.50*k**1.4+.02*sin(w*31)];cap=2.9+1.2*k;pique=.5*k}
   else if(X<Q.revient-.62){m.visible=false;return}
   else{const w=clamp((X-Q.revient+.62)/.62),e=this.rebord(p);if(!e){m.visible=false;return}const h=1-w,c=R9.la(S,.9*h+.12*sin(w*13)*h,1.0*h,0),b=R9.la(S,0,0,0);ouvre=w<1?1:1-ease(clamp((X-Q.revient-.12)/.16));m.position.set(e.x+(c[0]-b[0]),e.y-.55*h*h+.10*sin(w*9)*h,e.z+(c[2]-b[2]));m.rotation.set(.35*h,S.h+mix(.4,1.5,w)+.10*sin(X*3),0,'YXZ');m.scale.setScalar(t18*1.35);m.visible=true;uAile.value.set(ouvre,X*150,X>Q.revient?X*9:0,0);return}
   const w9=R9.la(S,q[0],q[1],q[2]);m.position.set(w9[0],w9[1],w9[2]);m.rotation.set(pique,S.h+cap,roule,'YXZ');m.scale.setScalar(t18);m.visible=true;uAile.value.set(ouvre,X*150,X<Q.vole?X*14:0,0)},
  // Le point le plus haut du bord de l'écu ; à défaut, le dos du gantelet gauche.
  rebord(p){const m=p.shield.visible&&p.worn?.ecu?.m;if(!m){p.hands[0].hand.updateWorldMatrix(true,false);return p.hands[0].hand.localToWorld(v1.set(0,.10,-.02))}m.updateWorldMatrix(true,false);return M18.sommet(m,v1)},
  vue:(()=>{
   const Q=Q18
   const v=R9.vues(
    // 1. La flaque, de tout près. Au fond, flou, quelque chose marche ; on ne voit son visage que dans l'eau.
    [Q.large,(u,X)=>({de:[mix(.24,.16,u),mix(1.80,1.68,u),mix(.455,.53,u)],a:[mix(.10,.09,u),-.10,mix(.04,.07,u)],f:mix(38,36,u),large:.25})],
    // 2. D'en bas, il vient ; l'œil recule devant lui.
    [Q.semelle,(u,X,p,S)=>{const f=piste(LUI,X)[0];return {de:[mix(1.15,.95,u),f+mix(3.05,2.62,u),.17],a:[mix(-.05,.0,u),f-.2,mix(1.18,1.28,u)],f:mix(52,57,u),large:.45}}],
    // 3. Sous la semelle.
    [Q.coup,(u,X)=>{const k=ease(clamp(u*1.25));return {de:[mix(.44,.31,k),mix(1.36,1.00,k),mix(.17,.115,k)],a:[mix(.10,.255,k),mix(-.10,.38,k),mix(.86,.60,k)],f:mix(56,64,k),large:.3}}],
    // 4. Elle s'abat : l'eau, le sable, les cailloux, tout l'air.
    [Q.pose,(u,X)=>({de:[mix(1.22,1.50,ease(u)),mix(2.05,2.72,ease(u)),mix(.27,.33,u)],a:[mix(.12,.04,u),.20,mix(.80,1.14,ease(u))],f:mix(57,52,u),large:.45})],
    // 5. Il se penche, et il te regarde.
    [Q.fin,(u,X)=>{const k=ease(clamp((X-Q.pose)/.9)),l=clamp((X-Q.pose)/(Q.fin-Q.pose));return {de:[mix(.70,.92,l),mix(2.10,2.36,l),mix(.26,.46,l)],a:[mix(.02,.0,k),.30,mix(1.12,1.33,k)],cote:.24,f:mix(60,55.5,l),large:.35}}])
   return (p,S,X,u)=>{
    const r=v(p,S,X,u);R9.cadrer(S,r);const un=X<Q.large,trois=X>=Q.semelle&&X<Q.coup
    if(un&&!parade.mire){const O=U18.objets,tour=Array.from({length:14},(_,i)=>{const h=i/14*tau,q=R9.la(S,EAU[0]+cos(h)*EAU[2]*1.12,EAU[1]+sin(h)*EAU[3]*1.12);return [q[0],q[2]]});parade.mire=()=>M18.mirer(S,S.sol+.003,tour,[O.flaque,O.cailloux,O.couronne,O.bete])}else if(!un&&parade.mire){parade.mire=null;M18.ternir()}
    S.flou18=un?1:trois?.35:X>=Q.pose?.38*etape(0,.5,X-Q.pose):0;S.point18=un?2.2:trois?2.0:X>=Q.pose?1.9:0
    if(trois){R9.eclaire(p,S,0,0xffb878,1.15*etape(2.95,3.25,X),.62,1.10,.16,1.7);R9.eclaire(p,S,1,0xffb870,2.4,-1.3,-1.4,1.9,4.5)}else if(X>=Q.pose)R9.eclaire(p,S,0,0xffe0b4,1.1*etape(0,.4,X-Q.pose),.9,1.9,.55,3.6);else R9.eteint(p,S)
    {const O=U18.objets;O.flaque.visible=O.cailloux.visible=true;O.semelle.visible=trois&&!p.legs[1].perdu;O.couronne.visible=uCour.value.z>0&&uCour.value.z<.50&&X<Q.pose;O.gouttes.visible=uCour.value.z>0&&uCour.value.z<1.1&&X<Q.pose}M18.flouter(p,un);M18.bete(p,X<Q.pose);return r}
  })(),
  fin(p,S){parade.mire=null;M18.ternir();S.son9?.taire(.4);p.jambes18=null;for(const l of p.legs){l.px=null;l.swing=null}M18.finir(p,S);R9.eteint(p,S);S.feu9=null;const O=U18.objets;if(O){for(const k in O)O[k].visible=false;world.add(O.semelle)}p.h=S.h;p.x=S.x;p.z=S.z;p.cime9=null;if(p.cape)parade.souffler(p,0);tribunes.chut=0}}
 marcher.apres=(p,S,X)=>{if(p.armed&&X<Q18.pose+.4)M18.relever(p);if(X>Q18.pose)M18.montrerEcu(p,etape(Q18.pose+.1,Q18.penche+.2,X));if(X>Q18.revient-.7)marcher.voler(p,S,X)}
 machinerie18.grandes.geant={sons:['clameur18','pas18','cailloux18','gerbe18','aile18','plaque18']}
 L.geant=Object.assign(marcher,{name:L.geant.name,price:L.geant.price,note:'Les cailloux sautent avant qu’on te voie. Puis tu te penches, et tu regardes.',court:L.geant})
}
//@@ fresque.js
'use strict'
// La fresque. Quand on partait pour un lieu qui n'était pas encore prêt, on regardait du noir. On regarde maintenant ce lieu, peint : l'image est là tout de suite, elle s'approche doucement,
// la barre avance dessous, et le vrai lieu prend sa place dès qu'il est prêt. Le navigateur l'anime seul : elle ne saute pas, même quand le jeu bâtit toute la ville d'un trait.
// Les portes, elles, ne durent qu'un clin d'œil : rien n'y change.
//   fresque19.montrer()   tendre l'image du lieu où l'on va (fresque19.but : la planche touchée au menu) ; fresque19.ranger() : le lieu est là
const fresque19={but:'',montrer(){},ranger(){}}
{
 const W=fresque19,o=$('#veil'),dom=!R.software&&typeof document.createElement==='function'&&!!document.body&&typeof Image==='function'&&typeof setTimeout==='function'&&typeof o?.append==='function'
 const titres={maison:'Ta maison',histoire:'Ton histoire'},conseils=['Reste un instant au menu : la ville s’y prépare toute seule, et elle s’ouvre bien plus vite.','Devant un marchand, ton doigt fait tourner l’arme ou le bouclier que tu regardes.','La foire t’attend : tir à l’arc, course de chevaux et quilles. Cherche son grand panneau sur la place.',
  'En duel, glisse depuis Frappe : chaque direction donne un autre coup.','Un bon repas te donne de l’entrain : tu marches plus vite.','Les habitants n’oublient pas ce que vous vous êtes dit.','Un ami peut venir se promener dans ta ville : « Avec un ami », au menu.','Dans ta garde-robe, tu changes de visage quand tu veux.']
 const hiver=()=>{try{return saisons12.but().sol>.3}catch{return false}},vues=['place','rue','port'],tour=keep.get('fresque19',0)|0
 const milieux={maison:24,port:84,hiver:30,place:52,rue:42} // écran étroit : ce que l'on garde au milieu, en pour cent de la largeur
 // En ville, une peinture par séance, chacune à son tour ; sous la neige, le sapin de la place.
 const quelle=()=>['maison','chevalier'].includes(W.but)?'maison':W.but==='histoire'?'rue':hiver()?'hiver':vues[tour%vues.length]
 if(dom){
  const T9=make('div','fresque19'),bas=make('div','bas19'),nom=make('b',''),mot=make('p','');bas.append(nom,mot);const images={};let la='',voulue='',fin=0,n=tour
  const charger=k=>{let i=images[k];if(i)return i;i=images[k]=new Image();i.alt='';i.decoding='async';if(i.style)i.style.objectPosition=milieux[k]+'% 50%';i.onload=()=>{i.prete19=true;if(voulue===k)poser(k)};i.src='voile-'+k+'.webp?v=50';return i}
  const poser=k=>{if(la!==k){for(const q of [...T9.children])if(q!==bas)q.remove();T9.prepend(images[k]);la=k}o.classList.add('peinte19')}
  T9.append(bas);o.append(T9);keep.set('fresque19',(tour+1)%840)
  W.montrer=()=>{if(voulue)return;const k=quelle();voulue=k;clearTimeout(fin);nom.textContent=titres[k==='maison'?'maison':W.but]||'Heaumebourg';mot.textContent=conseils[n++%conseils.length];if(charger(k).prete19)poser(k)}
  // Le voile s'efface avec elle : on ne la range qu'une fois invisible.
  W.ranger=()=>{if(!voulue)return;voulue='';clearTimeout(fin);fin=setTimeout(()=>{if(!voulue)o.classList.remove('peinte19')},700)}
  // Celle de la ville voyage avant que l'on touche quoi que ce soit ; celle de la maison, un peu plus tard.
  charger(quelle());setTimeout(()=>charger('maison'),9000)
 }
}
//@@ parties.js
'use strict'
// Les parties. La partie libre et le mode Histoire vivent dans le même jeu : chacune a sa bourse, sa maison, ses victoires et son visage ; les réglages sont communs (carnet.js).
//   partie.courante            'libre' ou 'histoire'
//   partie.entrer('histoire')  met la partie libre de côté, ouvre celle de l'histoire et rhabille le chevalier ; rend vrai si elle commence tout juste
//   partie.sortir()            revient à la partie libre, telle qu'on l'avait laissée
//   partie.vierge              ce que contient une histoire neuve, sujet par sujet : ce qui n'y est pas part de zéro
//   partie.monder('n')         ouvre un monde à part (debuts.js) ; partie.monder('') revient au sien
//   partie.effacer(nom)        recommence une partie depuis le début ; on y garde sa tête
// Un module qui garde quelque chose l'annonce : partie.volet('sujet',relire,tenir). Il entend signal('partie',{courante,sujets}) quand tout a changé.
// Le même chemin sert quand la page en ligne répond tard : les sujets retrouvés prennent leur place sans rouvrir le jeu.
{
 const P=partie,rempli=(o,v)=>{for(const k of Object.keys(o))if(!(k in v))delete o[k];return Object.assign(o,v)} // le même objet, un autre contenu : tout le jeu le tient par la main
 const nb=(x,n=0)=>Number.isFinite(+x)&&x!==null?max(0,floor(+x)):n,objet=v=>v&&typeof v==='object'&&!Array.isArray(v)?v:{},liste=v=>Array.isArray(v)?v:[],tri=(v,ok)=>Object.fromEntries(Object.entries(objet(v)).filter(([k])=>ok[k])),refaire=(L,N)=>{L.splice(0,L.length,...N)}
 // ---- Ce qui appartient à chaque partie -------------------------------------------------------------------
 P.volet('bourse',v=>ouvrirBourse(v),()=>purse)
 P.volet('emblemes',v=>armorial12.ouvrir(v),()=>armorial12.tenir()) // avant les blasons, qui les portent
 P.volet('blasons',v=>ouvrirBlasons(v),()=>book)
 P.volet('penderie',v=>penderie12.ouvrir(v),()=>penderie12.tenues)
 P.volet('achats',v=>refaire(bought,liste(v).filter(k=>furnishings[k])),()=>bought)
 P.volet('meubles',v=>{meubles=liste(v).filter(k=>furnishings[k])})
 P.volet('nid',v=>{rempli(nid,lireNid(v));meubles=[];nidRevoir()},()=>nid)
 P.volet('etages',v=>{Object.assign(etages,lireEtages(v));revoirPieces()},()=>({ouvert:etages.ouvert,acquis:etages.acquis,decor:etages.decor}))
 P.volet('bras',v=>{strength=clamp(nb(v),0,2)},()=>strength)
 P.volet('services',v=>{const d=objet(v);duty.open=tri(d.open,errands);duty.done=liste(d.done).filter(k=>errands[k])},()=>duty)
 P.volet('plumes',v=>{refaire(treasure,liste(v).filter(i=>feathers[i]));if(builtTown)scatter()},()=>treasure)
 P.volet('album',v=>rempli(album,tri(v,fishes)),()=>album)
 P.volet('quintaine',v=>{jousted=nb(v)},()=>jousted)
 P.volet('lauriers',v=>rempli(laurels,{titres:0,vaincus:[],...objet(v)}),()=>laurels)
 P.volet('contrat',v=>{contract=contracts[v]?v:null},()=>contract)
 P.volet('besace',v=>rempli(bag,Object.fromEntries(Object.entries(tri(v,foods)).filter(([,n])=>n>0).map(([k,n])=>[k,min(bagRoom,floor(n))]))),()=>bag)
 P.volet('gouts',v=>{tasted.clear();for(const k of liste(v))if(foods[k])tasted.add(k)},()=>[...tasted])
 P.volet('palmares',v=>rempli(palmares,lirePalmares(objet(v))),()=>palmares)
 P.volet('grandtournoi',v=>rempli(gala.book,{titres:0,editions:0,...objet(v)}),()=>gala.book)
 P.volet('renom',v=>{auxGradins.renom=clamp(nb(v,20),0,999)},()=>auxGradins.renom)
 P.volet('causeries',v=>rempli(souvenirs7,relit7(v)),()=>souvenirs7)
 P.volet('modes',v=>rempli(annales,lireAnnales(objet(v))),()=>annales)
 P.volet('rivaux',v=>refaire(panoplies.vus,liste(v).filter(n=>typeof n==='string')),()=>panoplies.vus)
 P.volet('visage',v=>rempli(visage,visagePropre(v||{})))
 // ---- Ce qui est commun : seulement pour une réponse tardive ----------------------------------------------
 P.volet('appris',v=>rempli(met9,objet(v)));P.volet('lecon',v=>{learned=!!v});P.volet('amis',v=>refaire(friends,liste(v).filter(c=>typeof c==='string'&&decodeKnight(c)).slice(0,12)));P.volet('partage',v=>{shareMe=v!==false&&v!==0})
 P.volet('habits',v=>{habits={...freshHabits(),...objet(v)}});P.volet('niveau',v=>{if(niveaux[v]){niveau=v;skill=niveaux[v];const o=$('#rival');if(o&&o.value!=='passif')o.value=v}});P.volet('sang',v=>{gore=v!==false});P.volet('vise',v=>setMire(v!==false,true));P.volet('dirigee',v=>{escrime.option=v===true})
 P.volet('heure',v=>{if(moods[v])mood=v});P.volet('taille',v=>{if(+v)document.documentElement?.style?.setProperty('--taille',+v)});P.volet('agres',v=>v===null?rempli(ressorts.vus,{}):Object.assign(ressorts.vus,objet(v)))
 // ---- La maison d'une partie à l'autre --------------------------------------------------------------------
 // Ses meubles se reposent à l'entrée de chaque pièce ; si l'on y est, tout de suite.
 function nidRevoir(){if(roomNow&&roomNow===nidR){roomNow.enter?.();nidBuild()}}
 // Les pièces ouvertes, celles qui se vendent encore, les planches clouées en travers, les tentures.
 function revoirPieces(){
  for(const [k,r] of Object.entries(rooms)){
   if(r.origine||etages.decor[k]){const voulu={...r.origine,...etages.decor[k]},change=JSON.stringify(voulu)!==JSON.stringify(r.decor);r.decor=voulu;if(change&&r.bati&&r.murs)try{habiller9(r,'mur')}catch(e){console.error('decor',e)}}
   for(const q of r.issues||[])if(q.clef){
    const oui=ouvert9(q),i=zones.indexOf(q.zone);if(oui&&i<0)zones.push(q.zone);else if(!oui&&i>=0)zones.splice(i,1)
    if(k===devis9[q.clef].de){ // du côté d'où l'on achète
     if(!oui&&!q.achat){const D=devis9[q.clef],v=dansVille(r,q,0,-.72);q.achat={id:'achat-'+q.clef,name:D.nom+' · '+D.prix,x:v.x,z:v.z,facing:cotes9[q.cote][2],inside:true,reach:1.2,open(){proposer9(q)}}}
     const d=q.achat?doors.indexOf(q.achat):-1;if(!oui&&d<0)doors.push(q.achat);else if(oui&&d>=0)doors.splice(d,1)
     if(oui&&q.barre){q.barre.parent?.remove(q.barre);q.barre.traverse(o=>o.geometry?.dispose());q.barre=null;bois9b(r,q.cote)}else if(!oui&&!q.barre&&r.bati&&r.murs?.[q.cote]){bois9b(r,q.cote);barrer9(r,q)}}
    if(oui&&k===q.clef&&!r.bati&&builtTown)batir9(r)}}
  if(builtTown&&typeof facade9==='function'&&revoirPieces.toit!==etages.ouvert.filter(k=>k==='chambre'||k==='tourelle').length)facade9()
  revoirPieces.toit=etages.ouvert.filter(k=>k==='chambre'||k==='tourelle').length
 }
 revoirPieces.toit=etages.ouvert.filter(k=>k==='chambre'||k==='tourelle').length
 // ---- Passer de l'une à l'autre -----------------------------------------------------------------------------
 const propre=k=>!P.communs.has(k)
 P.garder=()=>{for(const [k,v] of Object.entries(P.volets))if(propre(k)&&v.tenir){const x=v.tenir();if(x!==undefined)keep.set(k,x)}} // rien à tenir : la page reste comme elle est
 P.relire=sujets=>{
  const nom=P.prefixe(),L=(sujets||Object.keys(P.volets).filter(propre)).filter(k=>!sujets||(P.communs.has(k)?true:nom?k.startsWith(nom):!/^[a-z]{1,2}_/.test(k))).map(k=>nom&&k.startsWith(nom)?k.slice(nom.length):k)
  // Toutes les pages d'abord, les modules ensuite : l'un d'eux qui range sa bourse en s'ouvrant ne doit pas écrire celle d'avant par-dessus une page que l'on n'a pas encore lue.
  const vus=P.vus=Object.fromEntries(L.map(k=>[k,keep.get(k,undefined)]))
  for(const k of Object.keys(P.volets))if(L.includes(k)){const v=vus[k];try{P.volets[k].relire(v===undefined&&nom?structure(P.vierge[k]):v??null)}catch(e){if(!document.body)throw e;console.error('partie',k,e)}}
  redress();if(typeof donnerVisage==='function')donnerVisage(a,teintesDe(visage))
  hudKey='';seen='';updateHud();if(roam.active)townHud?.();if(typeof showBag==='function')showBag();if(typeof showContract==='function')showContract()
  signal('partie',{courante:P.courante,sujets:L})
 }
 const structure=v=>v===undefined?null:JSON.parse(JSON.stringify(v))
 const changer=nom=>{ // on quitte la ville et ce que l'on y faisait : une partie ne commence pas au milieu d'une autre
  if(roam.active)roam.leave();if(typeof closeSheet==='function')closeSheet();if(typeof hush==='function')hush();P.garder();P.courante=nom;const neuve=keep.get('bourse',null)===null;P.relire();return neuve}
 P.entrer=(nom='histoire')=>{if(P.courante===nom)return false;const neuve=changer(nom);if(neuve)P.garder();return neuve}
 P.sortir=()=>{if(P.courante!=='libre')changer('libre')}
 P.effacer=(nom=P.courante)=>{const ici=P.courante;P.courante=nom;for(const k of Object.keys(P.volets))if(propre(k)&&k!=='visage'&&(P.volets[k].tenir||keep.get(k,null)!==null))keep.set(k,null);if(nom===ici)P.relire();P.courante=ici}
 // Un monde à part : les mêmes parties, d'autres pages. On quitte celle où l'on est, on range, on ouvre l'autre ; ce que l'on a appris y suit aussi. neuf : ce monde-là repart de rien, jamais le vrai.
 P.monder=(m='',neuf=false)=>{
  if(m===P.monde&&!neuf||neuf&&!m)return false;if(P.courante!=='libre')changer('libre');if(roam.active)roam.leave();if(typeof closeSheet==='function')closeSheet();if(typeof hush==='function')hush();P.garder()
  if(neuf)for(const k of carnet.clefs())if(k.startsWith(m+'_')||k.startsWith(m+'h_'))carnet.ecrire(k,null)
  P.monde=m;if(m&&!niveaux[keep.get('niveau',null)])keep.set('niveau','ecuyer');P.relire();for(const k of P.experience)P.volets[k]?.relire(keep.get(k,null));if(P.courante==='libre'&&keep.get('bourse',null)===null)P.garder();return true}
 P.commencee=(nom='histoire')=>{const ici=P.courante;P.courante=nom;const oui=keep.get('bourse',null)!==null;P.courante=ici;return oui}
 // La réponse en ligne arrive alors que l'on joue déjà : ce que l'on vient de gagner s'ajoute à ce que l'on avait, et ce que l'on vient de mettre reste sur soi.
 const mis13=ici=>Object.fromEntries(kinds.filter(k=>typeof ici.worn?.[k]==='string'&&ici.worn[k]!==starter[k]).map(k=>[k,ici.worn[k]])),libre13=(la,ici)=>{const t9=[...(la.t||[])],n=[...(la.n||[1,1,1])],vu=[...(la.vu||[])];(ici.t||[]).forEach((D,i)=>{const j=D?[i,0,1,2].find(q=>!t9[q]):-1;if(j>=0){t9[j]=D;vu[j]=ici.vu?.[i]??null;n[j]=max(n[j]||1,ici.n?.[i]||1)}});return {...la,t:t9,n,vu}}
 carnet.fondre={bourse:(ici,la)=>({...la,coins:max(la.coins||0,ici.coins||0),wins:(la.wins||0)+(ici.wins||0),duels:(la.duels||0)+(ici.duels||0),owned:Object.fromEntries(kinds.map(k=>[k,[...new Set([...(la.owned?.[k]||[]),...(ici.owned?.[k]||[])])]])),
   worn:{...la.worn,...mis13(ici)},teints:Object.fromEntries([...new Set([...Object.keys(la.teints||{}),...Object.keys(ici.teints||{})])].map(k=>[k,{...la.teints?.[k],...ici.teints?.[k]}])),flacons:[...new Set([...(la.flacons||[]),...(ici.flacons||[])])],harnais:ici.harnais||la.harnais||'',collier:ici.collier||la.collier||''}),
  blasons:(ici,la)=>({...la,worn:ici.worn&&ici.worn!=='croix'?ici.worn:la.worn,won:[...new Set([...(la.won||[]),...(ici.won||[])])]}),
  emblemes:(ici,la)=>libre13(la,ici),penderie:(ici,la)=>Array.isArray(la)&&Array.isArray(ici)?[...la,...ici]:la}
}
//@@ plein.js
'use strict'
// Le plein écran. Un lien ouvre le jeu dans une page qui garde ses barres : celles du navigateur, et l'en-tête de Claude quand le jeu est chez lui.
// Ordinateur et Android : au premier geste (la porte, ou le premier bouton du menu), le jeu prend tout l'écran. Qui en sort (Échap, retour) n'y est pas remis de force.
// iPad : Safari le permet, mais un geste vers le bas en fait sortir et ses alertes tombent où elles veulent : seulement quand on le demande.
// iPhone : Safari ne le permet à aucun jeu. Une carte montre les gestes qui marchent.
const plein19={refus:false,voulu:false,adresse:'https://les-heaumes.github.io/',site:globalThis.site19===true}
{
 const P=plein19,E=document.documentElement,dom=typeof document.createElement==='function'&&!!document.body&&!!E&&typeof document.body.append==='function',nav=globalThis.navigator||{},ua=String(nav.userAgent||'')
 const prendre=E?.requestFullscreen||E?.webkitRequestFullscreen,rendre=document.exitFullscreen||document.webkitExitFullscreen
 P.iphone=/iPhone|iPod/.test(ua);P.ipad=/iPad/.test(ua)||/Macintosh/.test(ua)&&(nav.maxTouchPoints||0)>1
 // Lu une fois, au départ : en plein écran, la page répondrait « oui » elle aussi.
 P.app=nav.standalone===true||!!globalThis.matchMedia?.('(display-mode: standalone),(display-mode: fullscreen),(display-mode: minimal-ui)')?.matches
 P.permis=()=>!!prendre&&(document.fullscreenEnabled??document.webkitFullscreenEnabled)===true
 P.plein=()=>!!(document.fullscreenElement||document.webkitFullscreenElement)
 P.auto=()=>keep.get('plein',!P.ipad)!==false
 P.entrer=()=>{if(!P.permis()||P.plein())return false;P.voulu=true;try{prendre.call(E,{navigationUI:'hide'})?.catch?.(()=>{P.refus=true})}catch{P.refus=true}if(dom)guetter();return true}
 // Safari pose la page en plein écran par-dessus les fenêtres déjà ouvertes : le menu est encore là, mais dessous ; on ne voit que l'arène, et rien ne répond. On le repose sur le dessus de la pile, sans le fermer (fermer lancerait le duel qui attend derrière).
 P.remonter=()=>{
  for(const d of document.querySelectorAll?.('dialog[open]')||[]){
   const z=d.getBoundingClientRect(),e=document.elementFromPoint(z.left+z.width/2,z.top+z.height/2);if(!e||e.closest('dialog[open]')||!d.matches(':modal'))continue
   const lieu=d.parentNode,apres=d.nextSibling,foyer=d.contains(document.activeElement)?document.activeElement:null,defile=[...d.querySelectorAll('*')].filter(e=>e.scrollTop||e.scrollLeft).map(e=>[e,e.scrollTop,e.scrollLeft])
   d.remove();d.removeAttribute('open');lieu.insertBefore(d,apres);d.showModal()
   try{for(const n of d.getAnimations({subtree:true}))if(n.effect?.getTiming().iterations!==Infinity)n.finish()}catch{} // les planches sont déjà posées : elles ne retombent pas
   for(const [e,y,x] of defile){e.scrollTop=y;e.scrollLeft=x}foyer?.focus?.({preventScroll:true})}}
 const guetter=()=>{let n=0;const voir=()=>{if(P.plein())P.remonter();if(++n<100)requestAnimationFrame(voir)};requestAnimationFrame(voir)}
 P.sortir=()=>{P.voulu=false;try{rendre?.call(document)?.catch?.(()=>{})}catch{}}
 // À la porte (« Touche pour entrer », depart.js) : le tout premier geste. suite : le film, une fois l'écran replacé. Refusé là, on réessaie au premier bouton du menu.
 P.seuil=suite=>{
  if(!P.amorcer())return false;let parti=false;const noms=['fullscreenchange','webkitfullscreenchange','fullscreenerror','webkitfullscreenerror'],va=e=>{if(parti)return;parti=true;setTimeout(()=>{if(e&&!P.plein())P.refus=P.voulu=false;suite()},e?90:0)}
  for(const n of noms)document.addEventListener(n,va,{once:true});setTimeout(va,900);return true}
 // Au premier bouton du menu : c'est lui qui donne le droit. Rien à gagner si le jeu remplit déjà l'écran.
 P.amorcer=()=>{if(P.refus||P.app||!P.auto()||!P.permis()||P.plein()||globalThis.innerHeight>=(globalThis.screen?.height||1e9)-4)return false;return P.entrer()}
 if(dom){
  // On en sort sans l'avoir demandé au jeu : il ne nous y remet pas, et le combat se met en pause le temps que l'écran se replace.
  const change=()=>{const la=P.plein();document.body.classList.toggle('plein19',la);if(la){P.remonter();setTimeout(P.remonter,120)}if(!la){if(P.voulu){P.refus=true;if(!paused&&!ended&&!roam.active&&!wire&&!$('#menu').open)togglePause()}P.voulu=false}if(typeof accueil==='object'&&accueil.ouvert){accueil.pose9=true;accueil.redire()}boutonner()}
  for(const n of ['fullscreenchange','webkitfullscreenchange'])document.addEventListener(n,change)
  $('#menu')?.addEventListener('click',e=>{if(e.isTrusted!==false&&e.target?.closest?.('.fleche,.medaille,.gold,.avis9 button:not(.ferme9)'))P.amorcer()},true)
  const dessin=on=>'<svg viewBox="0 0 32 32" aria-hidden="true"><path d="'+(on?'M12 5v7H5M27 12h-7V5M20 27v-7h7M5 20h7v7':'M5 12V5h7M20 5h7v7M27 20v7h-7M12 27H5v-7')+'"/></svg>'
  const rond=make('button','rond19');rond.type='button'
  const boutonner=()=>{const on=P.plein(),utile=!P.app&&(P.permis()||P.iphone);rond.hidden=!utile;const n=on?'Quitter le plein écran':'Plein écran';if(rond.title!==n){rond.title=n;rond.setAttribute('aria-label',n);rond.innerHTML=dessin(on)}}
  rond.onclick=()=>{if(typeof sonMenu==='function')sonMenu('reglage');if(P.iphone&&!P.permis())P.carte();else if(P.plein()){P.sortir();P.refus=true}else{P.refus=false;P.entrer()}}
  // La page qui porte le jeu sur un iPhone (ecran.html) remet sa planche « glisse vers le haut » quand Safari ressort ses barres : le combat l'attend.
  if(P.site)globalThis.pause19=()=>P.pause()
  P.pause=()=>{if(!paused&&!ended&&!roam.active&&!wire&&!$('#menu')?.open)togglePause()}
  boutonner();const tete=$('#menu')?.querySelector?.('.tete');tete?.append(rond)
  // ---- Son adresse à lui ----------------------------------------------------------------------------------------------
  // Chez Claude, une barre reste autour du jeu. À son adresse, il est seul, et un simple lien suffit pour jouer à deux. La partie part dans le lien, derrière le # : elle ne passe par aucun serveur.
  let colis='',colisDe=0;const lien=()=>P.adresse+(colis?'#partie='+colis:'')
  const preparer=()=>{if(P.site||!P.adresse||typeof amis!=='object'||!amis.emporter||Date.now()-colisDe<2500)return;colisDe=Date.now();amis.emporter().then(c=>{colis=c||'';for(const l of document.querySelectorAll('.aller19'))l.href=lien()}).catch(()=>{})}
  P.aller=(classe,...dedans)=>{preparer();const l=make('a',classe+' aller19');l.append(...dedans);l.href=lien();l.target='_blank';l.rel='noopener';l.addEventListener('pointerdown',()=>{colisDe=0;preparer()});l.addEventListener('click',()=>keep.set('adresse19vu',true));return l}
  P.partir=()=>{const l=P.aller('');l.hidden=true;($('#menu')?.open?$('#menu'):document.body).append(l);l.click();setTimeout(()=>l.remove(),900)}
  // ---- L'iPhone : ce qui marche, en images -----------------------------------------------------------------------------
  const icones={page:'<path d="M6 5h20v13H6z"/><path d="M6 23h20M6 28h13"/>',points:'<circle cx="7" cy="16" r="2.6"/><circle cx="16" cy="16" r="2.6"/><circle cx="25" cy="16" r="2.6"/>',partage:'<path d="M11 12H7v16h18V12h-4M16 21V4M10.500 9 16 3.500 21.500 9"/>',plus:'<path d="M6 6h20v20H6zM16 11v10M11 16h10"/>'}
  const touche=(k,mot)=>{const s=make('span','touche19'+(k==='points'?' pleine19':''));s.innerHTML='<svg viewBox="0 0 32 32" aria-hidden="true">'+icones[k]+'</svg>';if(mot)s.append(make('b','',mot));return s}
  const pas=(titre,...L)=>{const a=make('article',''),d=make('div','suite19');L.forEach((o,i)=>{if(i)d.append(make('i','','›'));d.append(typeof o==='string'?make('b','',o):o)});a.append(make('h3','',titre),d);return a}
  let carte=null
  P.carte=()=>{
   if(!carte){
    carte=make('dialog','');carte.id='carte19';const fermer=button('J’ai compris',()=>carte.close(),'gold');const boite=make('div','boite19');boite.append(make('h2','','Tout l’écran pour le jeu'))
    if(P.adresse&&!P.site)boite.append(P.aller('gold ouvrir19','Ouvrir le jeu seul'))
    const un=pas('Le mieux : comme une application',touche('partage','Partager'),touche('plus','Sur l’écran d’accueil'));if(P.site)un.append(make('small','','Fais-le avant de commencer : l’application garde sa propre partie.'))
    // Sur son adresse à lui, le jeu est posé dans une page qui défile (ecran.html) : un doigt vers le haut, et Safari range ses barres.
    const glisser=button('Cacher les barres',()=>{carte.close();try{parent.postMessage('glisse19',location.origin)}catch{}},'puce');glisser.type='button'
    boite.append(un,P.site&&parent!==globalThis?pas('Ou tout de suite',glisser):pas('Ou tout de suite, dans Safari',touche('page'),touche('points'),'Masquer la barre d’outils'),fermer)
    carte.append(boite);carte.addEventListener('click',e=>{if(e.target===carte)carte.close()});document.body.append(carte)}
   if(!carte.open)carte.showModal();keep.set('plein19vu',true)}
  if(typeof accueil==='object'){
   const seul=o=>P.site||!P.adresse?null:P.aller('inter geste10',o.el2('span','',make('strong','','Le jeu à son adresse'),make('small','','Sans rien autour, et ta partie te suit')),make('i',''))
   accueil.rayons.unshift(o=>P.app?null:P.permis()?o.rayon('Écran','confort',o.inter('Plein écran',P.ipad?'Un geste vers le bas en fait sortir':'Le jeu prend tout l’écran dès que tu joues',P.plein()||P.auto()&&!P.ipad,()=>{const on=!(P.plein()||P.auto()&&!P.ipad);keep.set('plein',on);if(on){P.refus=false;P.entrer()}else P.sortir()}),seul(o)):P.iphone?o.rayon('Écran','confort',o.geste('Plein écran','Les gestes qui marchent sur un iPhone',P.carte),seul(o)):P.site?null:o.rayon('Écran','confort',seul(o)))
   accueil.avis.unshift(()=>{if(P.site||!P.adresse||keep.get('adresse19vu',false)||online.size||visite.active)return null;preparer();return {petit:'Le jeu a son adresse',grand:'Joue sans rien autour',texte:'Un simple lien pour tes amis, et ta partie te suit.',bouton:'Y aller',fn:P.partir,ferme:()=>keep.set('adresse19vu',true)}})
   accueil.avis.push(()=>P.iphone&&!P.app&&!P.permis()&&!keep.get('plein19vu',false)?{petit:'Sur ton iPhone',grand:'Joue en plein écran',texte:'Deux gestes, et les barres s’en vont.',bouton:'Montre-moi',fn:P.carte}:null)}
 }
}
//@@ essai.js
'use strict'
// Le banc d'essai. Tant que le jeu se met au point, la partie libre a une bourse toujours pleine : tout s'achète, tout se regarde, tout se porte. L'histoire compte ses vraies pièces.
//   banc10.remplir()  complète la bourse si elle descend trop    banc10.tout()  donne tout ce qui se possède    banc10.zero()  recommence la partie libre
//   banc10.suites     ce que d'autres modules savent donner aussi : banc10.suites.push(()=>…)
// Le jour où le jeu sort pour de bon : retirer ce fichier de la page. Rien d'autre n'en dépend.
const banc10={on:false,plein:99999,bas:30000,suites:[]}
{
 const E=banc10,dom=typeof document.createElement==='function'&&!!document.body
 // Hors d'un vrai écran (les essais), la bourse reste celle que l'on a écrite.
 E.on=dom&&keep.get('essai',true)!==false
 E.remplir=()=>{if(!E.on||partie.monde||partie.courante!=='libre'||purse.coins>=E.bas)return false;purse.reel??=purse.coins;purse.coins=E.plein;savePurse();hudKey='';updateHud();if(typeof accueil==='object'&&accueil.ouvert)setText('#purseMenu',String(purse.coins));return true}
 E.regler=v=>{E.on=!!v;keep.set('essai',E.on);if(E.on)E.remplir();else if(partie.courante==='libre'&&purse.reel!==undefined){purse.coins=purse.reel;delete purse.reel;savePurse()}hudKey='';updateHud()}
 E.tout=()=>{
  for(const k of kinds)purse.owned[k]=Object.keys(wares[k].items)
  if(typeof entrees9==='object')purse.entrees=Object.keys(entrees9);if(typeof robes9==='object')for(const k in robes9)purse.betes[k]={r:robes9[k].map(o=>o.id),p:parures9[k].map(o=>o.id)}
  for(const k in blasons)if(!book.won.includes(k))book.won.push(k);keep.set('blasons',book)
  // La maison : toutes les pièces, tous les décors, et un exemplaire de chaque meuble au magasin.
  partie.volets.etages.relire({ouvert:Object.keys(devis9),acquis:Object.fromEntries(Object.entries(decors9).map(([g,L])=>[g,Object.keys(L)])),decor:etages.decor});sauver9()
  for(const [k,G] of Object.entries(nidGoods))if(!G.gift&&!(nid.stock[k]>0)&&!ouPose9(k).length)nid.stock[k]=1;nidSave()
  for(const f of E.suites)try{f()}catch(e){if(!dom)throw e;console.error('essai',e)}
  savePurse();hudKey='';updateHud();return true
 }
 E.zero=()=>{partie.effacer('libre');E.remplir()}
 let n=0;listeners.push(name=>{if(name==='partie'||name==='round'||name==='town'||name==='ready'||name==='draw'&&!(++n%240))E.remplir()});E.remplir()
 // ---- Dans les Réglages --------------------------------------------------------------------------------------
 let sur=0
 accueil.rayons.push(o=>{
  if(partie.courante!=='libre')return null // rien de tout cela dans l'histoire
  // Le jeu tel que le découvre un nouveau joueur, à côté du sien : debuts.js.
  if(partie.monde)return o.rayon('À l’essai','confort',o.geste('Revenir à ma partie','Ton chevalier, ta bourse et ta maison t’attendent',()=>{o.bruit('destination');debut13.monde(false)}),o.geste('Recommencer à neuf','Une chemise, trois sous, tout à refaire',()=>{o.bruit('destination');debut13.monde(true,true)}))
  const fait=(s,k='reglage')=>{o.peindre();o.mot(s);o.bruit(k)},efface=o.geste(sur?'Appuie encore pour effacer':'Repartir de zéro',sur?'Tenues, pièces, maison et victoires de la partie libre':'Pour essayer le jeu comme la première fois',()=>{
   if(!sur){sur=setTimeout(()=>{sur=0;if(accueil.ouvert)o.peindre()},4000);o.bruit('choix');o.peindre();return}clearTimeout(sur);sur=0;E.zero();fait('La partie libre repart de zéro.')})
  if(sur)efface.classList.add('sur10')
  return o.rayon('À l’essai','confort',
   o.inter('Bourse pleine',E.on?'Toujours de quoi tout acheter, sauf dans l’histoire':'Tu comptes tes vraies pièces',E.on,()=>E.regler(!E.on)),
   o.geste('Voir comme un nouveau joueur','En chemise et sans armure. Ta partie reste à côté, intacte',()=>{o.bruit('destination');debut13.monde(true)}),
   o.geste('Tout débloquer','Tenues, armes, bêtes, broderies, meubles et pièces de la maison',()=>{E.tout();fait('Tout est à toi. Passe au miroir de ta maison.')}),efface)})
}
//@@ manette.js
'use strict'
// La manette. Associée en Bluetooth à la tablette, elle mène tout le jeu : le duel, la ville, les boutiques, la maison et les menus. Rien à régler : le premier bouton pressé la réveille.
//  En duel     manche gauche : marcher · X ou gâchette droite : frapper, tenu : coup appuyé · manche droit d'un coup sec, ou croix : plongeant, fauche, revers
//              A : esquiver · B : pied · Y : saisir · gâchette gauche : garder · RB : charger · LB : ramasser, viser et lancer · R3 : verrouiller la vue · L3 : la recentrer
//  En ville    A : agir · B : quitter · Y : saluer · X : en selle · LB : le plan · manche droit : regarder · gâchettes : s'approcher, s'éloigner
//  Au menu     le bouton visé s'éclaire, manche ou croix pour aller de l'un à l'autre · A : choisir · B : revenir · LB, RB : l'onglet d'à côté · manche droit : faire défiler
//  À la maison une main dorée remplace le doigt pour poser les meubles
// Toucher l'écran rend les boutons de l'écran ; toucher la manette les efface.
//   manette.plans : où l'on choisit, du plus haut au plus bas ; un module ajoute le sien par manette.plans.unshift(()=>élément ou rien)
const manette={actif:false,nom:'',famille:'xbox',cible:null,vibre:true,inverse:false,plans:[],x:.5,y:.45}
{
 const M=manette,dom=typeof document.createElement==='function'&&!!document.body,nav=globalThis.navigator
 {const o=keep.get('manette',null);if(o&&typeof o==='object'){M.vibre=o.vibre!==false;M.inverse=o.inverse===true}}
 const garder=()=>keep.set('manette',{vibre:M.vibre,inverse:M.inverse})
 // ---- Ce qui est écrit sur ses boutons ---------------------------------------------------------------------
 const noms={xbox:['A','B','X','Y','LB','RB','LT','RT'],sony:['✕','○','□','△','L1','R1','L2','R2'],nintendo:['B','A','Y','X','L','R','ZL','ZR']}
 M.bouton=i=>noms[M.famille][i]
 M.deviner=id=>/dual|playstation|sony|054c/i.test(id)?'sony':/nintendo|joy-?con|switch|057e/i.test(id)?'nintendo':'xbox'
 // ---- Un appui de manette vaut l'appui du clavier : même chemin, mêmes règles ---------------------------------
 M.envoyer=(code,bas)=>{document.dispatchEvent(new KeyboardEvent(bas?'keydown':'keyup',{code,key:{Enter:'Enter',Escape:'Escape',Space:' '}[code]||code,bubbles:true,cancelable:true}))}
 const coup=code=>{M.envoyer(code,true);M.envoyer(code,false)}
 const tenus=new Map() // bouton -> touche enfoncée : elle se relâche avec lui, où que l'on soit alors
 const appuyer=(i,code)=>{if(tenus.has(i))relacher(i);tenus.set(i,code);M.envoyer(code,true)},relacher=i=>{const c=tenus.get(i);if(c===undefined)return;tenus.delete(i);M.envoyer(c,false)}
 // Elle tient le manche comme le ferait un doigt : un doigt déjà posé passe avant elle.
 const piloter=(x,y)=>{if(stick===null||stick==='manette'){stick='manette';stickX=x;stickZ=y}},rendre=()=>{if(stick==='manette'){stick=null;stickX=stickZ=0}}
 // ---- Lire la manette ------------------------------------------------------------------------------------------
 const val=(g,i)=>{const b=g.buttons?.[i];return b===undefined||b===null?0:typeof b==='number'?b:max(+b.value||0,b.pressed?1:0)}
 const manche=(x,y,mort)=>{x=+x||0;y=+y||0;const L=hypot(x,y);if(L<mort)return {x:0,y:0,L:0};const k=min(1,(L-mort)/(.93-mort));return {x:x/L*k,y:y/L*k,L:k}}
 const prises=()=>{try{return [...(nav?.getGamepads?.()||[])].filter(g=>g&&g.connected!==false&&g.buttons?.length>3)}catch{return []}}
 const remue=g=>[...g.buttons].some((b,i)=>val(g,i)>.4)||[...g.axes||[]].slice(0,4).some(v=>abs(v)>.45)
 // ---- Où l'on choisit --------------------------------------------------------------------------------------------
 const ouvert=o=>!!o&&!o.hidden&&o.isConnected!==false
 M.plans.push(()=>dom&&document.querySelector('dialog[open]'),()=>$('#talk'),()=>$('#boutique'),()=>$('#finish'))
 const plan=()=>{if(!dom)return null;for(const f of M.plans){const o=f();if(ouvert(o))return o}return paused&&!ended?document.body:null} // en pause, les boutons du haut et « Reprendre »
 const visible=o=>!o.disabled&&o.getClientRects().length>0&&!o.closest('[hidden],[inert]')&&getComputedStyle(o).visibility!=='hidden'
 const prenables=P=>[...(P===document.body?document.querySelectorAll('#pauseLabel,header button'):P.querySelectorAll('button,select,input,summary')),...(P.id==='boutique'?[$('#cabine19')].filter(Boolean):[])].filter(visible) // le bouton de la cabine vit à côté de la fiche
 let dernier=null,ou={x:0,y:0,texte:''},lieu=null
 M.viser=(o,bruit=true)=>{
  if(M.cible===o)return;M.cible?.classList?.remove('vise10');M.cible=o;if(!o)return
  o.classList.add('vise10');o.scrollIntoView?.({block:'nearest',inline:'nearest'});const r=o.getBoundingClientRect();ou={x:(r.left+r.right)/2,y:(r.top+r.bottom)/2,texte:o.textContent};if(bruit&&typeof sonMenu==='function')sonMenu('survol')}
 // La page s'est redessinée sous la main : on reprend le même bouton, ou le plus proche de l'endroit où l'on était.
 const retrouver=L=>L.find(o=>o.textContent===ou.texte&&ou.texte)||L.map(o=>{const r=o.getBoundingClientRect();return [hypot((r.left+r.right)/2-ou.x,(r.top+r.bottom)/2-ou.y),o]}).sort((p,q)=>p[0]-q[0])[0]?.[1]
 const premier=(P,L)=>L.find(o=>o.matches('.combattre,#again,#pauseLabel'))||(P.id==='talk'?L[0]:null)||L.find(o=>o.closest('#sheetBody')&&o.matches('.on'))||L.find(o=>o.closest('#sheetBody,.corps')&&!o.matches('.retour'))||L.find(o=>o.matches('.gold'))||L[0]
 M.suivre=P=>{const L=prenables(P);if(!L.length){M.viser(null);return L}const page=P.id+'/'+(P.id==='menu'?accueil.vue:P.id==='boutique'?sheet?.shop?.id:P.id==='talk'?$('#talkText').textContent:'');if(lieu!==page){lieu=page;M.viser(premier(P,L),false)}else if(!M.cible||!M.cible.isConnected||!L.includes(M.cible))M.viser(retrouver(L),false);return L}
 M.aller=(P,dx,dy)=>{
  const L=M.suivre(P),o=M.cible;if(!o)return false
  if(dx&&o.matches('input[type=range]')){o.value=+o.value+dx*(+o.step||1)*(((+o.max||100)-(+o.min||0))/(+o.step||1)>40?4:1);for(const n of ['input','change'])o.dispatchEvent(new Event(n,{bubbles:true}));return true}
  if(dx&&o.tagName==='SELECT'){const i=clamp(o.selectedIndex+dx,0,o.options.length-1);if(i!==o.selectedIndex){o.selectedIndex=i;o.dispatchEvent(new Event('change',{bubbles:true}))}return true}
  const c=o.getBoundingClientRect(),cx=(c.left+c.right)/2,cy=(c.top+c.bottom)/2;let best=null,s=1e9
  for(const q of L){if(q===o||q.contains(o)||o.contains(q))continue;const r=q.getBoundingClientRect(),x=(r.left+r.right)/2,y=(r.top+r.bottom)/2;if((dx?dx*(x-cx):dy*(y-cy))<7)continue
   const devant=max(0,dx?dx>0?r.left-c.right:c.left-r.right:dy>0?r.top-c.bottom:c.top-r.bottom),ecart=dx?max(0,r.top-c.bottom,c.top-r.bottom):max(0,r.left-c.right,c.left-r.right),n=devant+ecart*3.2+(dx?abs(y-cy):abs(x-cx))*.34;if(n<s){s=n;best=q}}
  if(best){M.viser(best);return true}return false}
 M.choisir=P=>{M.suivre(P);const o=M.cible;if(!o)return;enableAudio();if(o.tagName==='SELECT'){o.selectedIndex=(o.selectedIndex+1)%o.options.length;o.dispatchEvent(new Event('change',{bubbles:true}))}else o.click()}
 M.revenir=P=>{
  if(P===document.body){togglePause();return}
  const q=s=>[...P.querySelectorAll(s)].find(visible)
  if(P.id==='talk')hush();else if(P.id==='boutique')$('#sheetClose').click();else{const o=q('.retour,.fermer,[aria-label="Fermer"]')||q('.reprise');o?.click()}}
 M.onglet=(P,s)=>{ // l'onglet d'à côté, ou le mode de combat suivant
  if(accueil.touches&&P.id==='menu'){accueil.touches(s);return}
  const L=[...P.querySelectorAll(P.id==='boutique'?'#sheetTabs button':'[role=tab],.onglets button')].filter(o=>!o.disabled),i=L.findIndex(o=>o.matches('.on,[aria-selected=true]'));if(L.length<2)return
  const o=L[(max(0,i)+s+L.length)%L.length];o.click();o.scrollIntoView?.({block:'nearest',inline:'center'});ou.texte=''}
 const defilant=P=>{for(let e=M.cible;e&&e!==P.parentNode;e=e.parentElement)if(e.scrollHeight>e.clientHeight+4&&/auto|scroll/.test(getComputedStyle(e).overflowY))return e;return [...P.querySelectorAll('#sheetBody,.defile9,.liste9,.long12c')].find(e=>e.scrollHeight>e.clientHeight+4)||null}
 // ---- La main dorée : un doigt à la manette, pour ce qui se pose du bout du doigt ------------------------------------
 const ID=4242;let main=null,tient=null
 if(dom&&globalThis.Element?.prototype?.setPointerCapture)for(const n of ['setPointerCapture','releasePointerCapture']){const f=Element.prototype[n];Element.prototype[n]=function(id){if(id!==ID)return f.call(this,id)}} // ce doigt-là n'existe pas pour le navigateur
 const doigt=(type,o)=>o?.dispatchEvent(new PointerEvent(type,{pointerId:ID,pointerType:'touch',isPrimary:true,button:0,buttons:type==='pointerup'?0:1,clientX:M.x*innerWidth,clientY:M.y*innerHeight,bubbles:true,cancelable:true}))
 const sous=()=>document.elementFromPoint(M.x*innerWidth,M.y*innerHeight)||C
 const montrerMain=on=>{if(!dom)return;if(!main){if(!on)return;main=make('div','');main.id='main10';main.innerHTML='<svg viewBox="0 0 40 44"><path d="M13 3c2.300 0 3.600 1.700 3.600 4v10l1-.200c1-1.700 4.700-1.500 5.200.500 1.600-1.200 4.600-.500 4.800 1.700 1.900-.600 4.400.600 4.400 3.200v7.800c0 6.300-3.800 10.500-10.200 10.500-5.200 0-7.700-2-10-6L6.600 25c-1.200-2.100.300-4.500 2.700-4.300V7c0-2.300 1.400-4 3.700-4z"/></svg>';document.body.append(main)}main.hidden=!on;if(on)main.style.transform=`translate(${(M.x*innerWidth).toFixed(1)}px,${(M.y*innerHeight).toFixed(1)}px) scale(${tient?.88:1})`}
 const lacherMain=()=>{if(!tient)return;const q=tient;tient=null;doigt('pointerup',q.o===C?C:sous())}
 // ---- Une image de manette --------------------------------------------------------------------------------------------
 const bas=[];let repete=0,sens='',fouet=false,visee='',vivant=0
 const sensDe=(m,g)=>{const x=(val(g,15)>.5?1:0)-(val(g,14)>.5?1:0),y=(val(g,13)>.5?1:0)-(val(g,12)>.5?1:0);if(x||y)return [x,x?0:y];if(m.L<.5)return [0,0];return abs(m.x)>abs(m.y)?[Math.sign(m.x),0]:[0,Math.sign(m.y)]}
 const flotte=()=>a.sol||a.sous||typeof fer9==='object'&&fer9.actif // au tapis, sous un autre, fer contre fer : n'importe quel bouton, vite
 M.pas=(g,d)=>{
  const neuf=i=>val(g,i)>.5&&!bas[i],fini=i=>val(g,i)<=.5&&!!bas[i],mg=manche(g.axes?.[0],g.axes?.[1],.2),md=manche(g.axes?.[2],g.axes?.[3],.22)
  const scene=typeof stage==='object'&&stage,film=dom&&(depart.encours||!!arrivee.acte&&arrivee.acte!=='fini'),P=film?null:plan(),nid=!P&&pastime?.kind==='nid',assis=!P&&typeof auxGradins==='object'&&auxGradins.assis,apercu=typeof essayage==='object'&&essayage.actif
  for(const i of [...tenus.keys()])if(fini(i)||P&&i<8)relacher(i)
  if(nid||P||assis||film||apercu)rendre()
  montrerMain(nid&&M.actif);if(!nid)lacherMain()
  if(!P){if(M.cible)M.viser(null);lieu=null}
  const [sx,sy]=sensDe(mg,g),cle=sx+','+sy;let pousse=false;if(!sx&&!sy){sens='';repete=0}else if(cle!==sens){sens=cle;repete=.36;pousse=true}else if((repete-=d)<=0){repete=.13;pousse=true}
  const un=[0,1,2,3].some(neuf)
  if(film||apercu||scene&&!paused&&!P){if(un||neuf(9))coup('Enter')}
  else if(P){
   M.suivre(P);if(pousse&&!M.aller(P,sx,sy)&&sy){const e=defilant(P);if(e)e.scrollTop+=sy*90}
   if(neuf(0))M.choisir(P);else if(neuf(1))M.revenir(P);else if(neuf(4))M.onglet(P,-1);else if(neuf(5))M.onglet(P,1);else if(neuf(9)&&P===document.body)togglePause()
   else if((neuf(8)||neuf(9))&&P.id==='menu')M.revenir(P)
   if(md.L){const e=defilant(P);if(e&&abs(md.y)>.1)e.scrollTop+=md.y*d*1000;if(P.id==='boutique'&&sheet?.turn!==undefined&&abs(md.x)>abs(md.y)){if(sheet.fixe)tournette13.manche(md.x,0,d);else if(cabine19.solo){cabine19.tour+=md.x*d*3.2;cabine19.oisif=0}else sheet.turn+=md.x*d*3.2}}
  }
  else if(assis){if(un&&!neuf(1))coup('Enter');if(neuf(1))coup('Escape');const x=abs(md.x)>abs(mg.x)?md.x:mg.x;if(abs(x)>.3){auxGradins.cap=clamp(auxGradins.cap-x*d*1.6,-1.5,1.5);auxGradins.repos=0}if(neuf(9))coup('KeyP')}
  else if(nid){
   const v=tient?.38:.62,k=min(innerWidth,innerHeight);M.x=clamp(M.x+mg.x*d*v*k/innerWidth*1.5,.01,.99);M.y=clamp(M.y+mg.y*d*v*k/innerHeight*1.5,.01,.99)
   if(neuf(0)){const o=sous();tient={o,x:M.x,y:M.y};doigt('pointerdown',o)}else if(tient&&mg.L)doigt('pointermove',tient.o)
   if(fini(0)&&tient){const q=tient,b=q.o.closest?.('button');lacherMain();if(b&&sous().closest?.('button')===b)b.click()}
   if(md.L)tournette13.manche(md.x,md.y*(M.inverse?-1:1),d);if(neuf(10)||neuf(11))tournette13.remettre()
   {const z=val(g,7)-val(g,6);if(abs(z)>.1){if(accrocher9.plan==='mur')pastime.shot.zoom=clamp(pastime.shot.zoom*Math.exp(-z*d),4.5,16);else tournette13.loupe(Math.exp(-z*d))}}
   if(neuf(2)||neuf(5))nidTurn();if(neuf(4))nidStow();if(neuf(3)){const L=[...document.querySelectorAll('#nidVues button')].filter(visible),i=L.findIndex(o=>o.matches('.on')||o.dataset.plan===accrocher9.plan);L[(i+1)%max(1,L.length)]?.click()}if(neuf(1)||neuf(9))$('#nidDone').click()
  }
  else if(!paused&&!veiled9()){
   piloter(mg.x,mg.y)
   if(roam.active){
    yaw-=md.x*d*2.7;pitch=clamp(pitch+md.y*d*1.35*(M.inverse?-1:1),.073,1.27);const z=val(g,7)-val(g,6)+(val(g,12)>.5?1:0)-(val(g,13)>.5?1:0);if(abs(z)>.1&&!pastime)zoom=clamp(zoom*Math.exp(-z*d*.9),3.3,14)
    if(neuf(0))appuyer(0,'Enter');if(neuf(1)&&pastime)pastime.key('leave');if(neuf(3)&&!pastime)coup('KeyG');if(neuf(2)&&!pastime)$('#rideButton').onclick?.();if(neuf(4)&&!pastime)openMap();if(neuf(10)||neuf(11))resetCamera()
   }else if(flotte()){for(const i of [0,1,2,3,4,5,7])if(neuf(i))coup('Space');if(neuf(6))appuyer(6,'ShiftLeft')}
   else{
    if(neuf(0))coup('KeyC');if(neuf(1))coup('KeyK');if(neuf(3))coup('KeyG');if(neuf(5))coup('KeyR')
    if(neuf(2))appuyer(2,'Space');if(neuf(7))appuyer(7,'KeyF');if(neuf(4))appuyer(4,'KeyE');if(neuf(6))appuyer(6,'ShiftLeft')
    if(neuf(11))fight.lock?.();if(neuf(10))resetCamera()
    // Le manche droit, d'un coup sec, donne le coup : en haut le plongeant, en bas la fauche, sur les côtés les revers. La garde levée, il l'oriente. Vue libre, il regarde.
    const s=md.L>.72?abs(md.x)>abs(md.y)?md.x<0?'KeyU':'KeyO':md.y<0?'KeyI':'KeyJ':'',garde=pointerGuard()
    if(fight.locked||garde){if(s&&!fouet){fouet=true;visee=s;garde?M.envoyer(s,true):coup(s)}else if(!s&&md.L<.45){if(visee&&garde)M.envoyer(visee,false);visee='';fouet=false}}
    else{yaw-=md.x*d*2.7;pitch=clamp(pitch+md.y*d*1.35*(M.inverse?-1:1),.073,1.27)}
    for(const [i,c] of [[12,'KeyI'],[13,'KeyJ'],[14,'KeyU'],[15,'KeyO']])if(neuf(i))appuyer(i,c)
   }
   if(neuf(9))coup('KeyP');if(neuf(8)){if(acharne.actif)acharne.finir();else $('#kit').onclick?.()} // le vaincu que l'on frappe encore : ce bouton-là termine
  }
  for(let i=0;i<17;i++)bas[i]=val(g,i)>.5
 }
 const veiled9=()=>roam.active&&typeof veiled!=='undefined'&&!!veiled
 // Tout lâcher : la manette se débranche, ou l'on quitte l'application.
 M.poser=()=>{for(const i of [...tenus.keys()])relacher(i);lacherMain();bas.length=0;rendre();if(M.cible)M.viser(null);lieu=null;fouet=false;visee=''}
 M.prendre=on=>{if(M.actif===on)return;M.actif=on;if(dom){document.body.classList.toggle('manette10',on);document.body.dataset.manette=M.famille;for(const [k,i] of [['A',0],['B',1],['X',2],['Y',3],['G',4],['D',5]])document.body.style.setProperty('--b'+k,'"'+M.bouton(i)+'"')}if(!on)M.poser();hudKey=''}
 // ---- Elle répond dans la main --------------------------------------------------------------------------------------------
 M.secouer=(fort,doux,ms)=>{if(!M.vibre||!M.actif||!dernier)return;try{const v=dernier.vibrationActuator;const p=v?.playEffect?v.playEffect('dual-rumble',{duration:ms,strongMagnitude:clamp(fort),weakMagnitude:clamp(doux)}):dernier.hapticActuators?.[0]?.pulse?.(clamp(max(fort,doux)),ms);p?.catch?.(()=>{})}catch{}}
 listeners.push((name,e)=>{
  if(!M.actif||roam.active&&name!=='smash')return
  if(name==='hit'){if(e.q===a)M.secouer(.45+.05*min(10,e.points||0),.6,150);else if(e.p===a)M.secouer(.1,.38,70)}
  else if(name==='block'){if(e.p===a||e.q===a)M.secouer(.2,.5,80)}else if(name==='parry'){if(e.p===a)M.secouer(.7,.7,120)}else if(name==='land'){if(e.p===a&&e.loss)M.secouer(.8,.4,180)}else if(name==='end')M.secouer(.6,.8,420)
 })
 // ---- L'horloge ---------------------------------------------------------------------------------------------------------------
 // Elle bat même quand le jeu est en pause ou au menu. Sans manette, un simple coup d'œil deux fois par seconde.
 M.nommer=g=>{dernier=g;const f=M.deviner(g.id||'');if(f!==M.famille){M.famille=f;if(M.actif){M.actif=false;M.prendre(true)}}M.nom=String(g.id||'Manette').replace(/\s*\(.*?\)\s*|extended gamepad|wireless controller/gi,' ').replace(/\s+/g,' ').trim()||'Manette'}
 M.saluer=()=>{if(M.salue)return;M.salue=true;say(`Manette · ${M.bouton(2)} frappe, ${M.bouton(0)} esquive, ${M.bouton(6)} garde`,4.6)}
 if(dom&&typeof nav?.getGamepads==='function'){
  let avant=0;const tour=(now,seul)=>{ // seul : une lecture de plus, qui ne commande pas la suivante (le relais de cadence.js)
   const L=prises();if(!L.length){if(M.actif)M.prendre(false);M.la=false;if(seul!==true)setTimeout(()=>requestAnimationFrame(tour),500);return}
   M.la=true;const d=min(.05,max(0,(now-avant)/1000));avant=now;const g=L.find(q=>q.index===dernier?.index&&q.id===dernier?.id)&&(!L.some(q=>q.index!==dernier.index&&remue(q)))?L.find(q=>q.index===dernier.index):L.find(remue)||L[0]
   if(!dernier||g.index!==dernier.index||g.id!==dernier.id){M.nommer(g);if(accueil.ouvert&&accueil.vue==='duel')accueil.redire?.()}dernier=g;if(remue(g))M.vive=now // le travail de fond attend que l'on ne touche plus à rien (aisance.js)
   if(!M.actif&&remue(g)){enableAudio();M.prendre(true);M.saluer();for(let i=0;i<17;i++)bas[i]=val(g,i)>.5;if(!plan()&&!paused){}} // le premier appui la réveille, il ne frappe pas
   else if(M.actif&&!document.hidden)M.pas(g,d)
   if(seul!==true)requestAnimationFrame(tour)}
  M.relire=now=>{if(M.la)tour(now,true)}
  requestAnimationFrame(tour);window.addEventListener('gamepaddisconnected',()=>{if(!prises().length&&M.actif){M.prendre(false);if(!roam.active&&!paused&&!ended&&!$('#menu').open)togglePause();say('La manette s’est éteinte',2.6)}})
  document.addEventListener('pointerdown',e=>{if(M.actif&&e.isTrusted)M.prendre(false)},{capture:true,passive:true})
 }
 // ---- Dans les Réglages ----------------------------------------------------------------------------------------------------------
 M.legende=()=>[[M.bouton(2),'Frapper, tenir pour un coup appuyé'],['Manche droit','Plongeant, fauche, revers'],[M.bouton(0),'Esquiver'],[M.bouton(6),'Garder'],[M.bouton(5),'Charger'],[M.bouton(3),'Saisir'],[M.bouton(1),'Pied'],[M.bouton(4),'Ramasser, viser, lancer']]
 accueil.rayons.push(o=>{
  const la=M.la,l=make('div','legende10');for(const [b,s] of M.legende())l.append(o.el2('span','',make('b','',b),document.createTextNode(s)))
  const etat=o.el2('div','etat10',make('strong','',la?(M.nom||'Manette')+' est prête':'Aucune manette pour l’instant'),make('small','',la?'Elle mène aussi la ville, les boutiques et les menus.':'Allume-la, associe-la dans les réglages Bluetooth de ta tablette, reviens ici et appuie sur un de ses boutons.'))
  return o.rayon('Manette','confort manette9',etat,o.inter('Vibrations','Elle tremble quand un coup porte',M.vibre,()=>{M.vibre=!M.vibre;garder();M.secouer(.5,.5,160)}),o.inter('Vue inversée','Manche droit vers le haut : regarder en bas',M.inverse,()=>{M.inverse=!M.inverse;garder()}),l)})
}
//@@
