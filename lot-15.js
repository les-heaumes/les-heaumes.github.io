// Les Heaumes : 28 scripts du jeu réunis en un fichier, chacun après sa marque. depart.js les lance un par un, dans l’ordre.
//@@ dressage.js
'use strict'
// Le dressage. On se penche devant son compagnon et l'on joue : un trait du pouce demande un tour, une friandise réveille l'attention, la main qui frotte caresse.
//   au doigt : on trace le geste n'importe où sur l'image, ou l'on touche le tour ; on frotte la bête pour la caresser
//   au clavier : N ouvre et referme, 1 à 9 et 0 demandent un tour, C caresse, F donne une friandise · à la manette : croix de droite, puis on choisit un bouton
// Chacun apprend à sa façon : le chien fait tout à la fois, la renarde pense à la friandise, le chat n'a rien entendu, la chouette calcule, le petit dragon éternue.
// Un essai raté rapproche toujours du bon. Un tour appris l'est pour toujours. Rien de tout cela n'aide en duel.
//   dressage12.ouvrir() · .demander(tour) · .caresser() · .friandise() · .pour(bête) : les tours qu'elle peut apprendre
const dressage12={tours:{},ouvert:false,b:0,extra:[],crochets:[]} // crochets : ce que d'autres scripts font à chaque image de séance (le concours)
{
 const D=dressage12,X=complices12,M=mimes12,Z=menestrel12,{pic,fen,bond,ecrase,met,vers,pied,glissePied}=M.outils,riche=!R.software,dom=typeof document.createElement==='function'&&!!document.body
 const dragon=k=>typeof estDragon10==='function'&&estDragon10(k),vole=k=>flyers.includes(k),bete=()=>pals.get(a)
 // ---- Les tours --------------------------------------------------------------------------------------------------------------------------------
 // trace : ce que le pouce dessine · coeur : à partir de combien de cœurs · dragon : pour eux seuls
 const T9=D.tours={
  assis:{nom:'Assis',hibou:'En boule',trace:'bas',dit:'un trait vers le bas',coeur:0},
  patte:{nom:'La patte',trace:'cote',dit:'un trait de côté',coeur:0},
  tourne:{nom:'Tourne',trace:'rond',dit:'un rond',coeur:0},
  mort:{nom:'Fais le mort',trace:'deux',dit:'deux petits coups',coeur:1},
  anneau:{nom:'Dans l’anneau',trace:'arc',dit:'un pont, d’un bord à l’autre',coeur:1},
  cercle:{nom:'Anneau de feu',givre:'Anneau de givre',orage:'Anneau d’orage',foret:'Anneau de feuilles',cristal:'Anneau de lumière',ombre:'Anneau de nuit',corail:'Anneau d’écume',trace:'long',dit:'le doigt posé, sans bouger',coeur:1,dragon:1},
  danse:{nom:'Danse',trace:'zigzag',dit:'un zigzag',coeur:2},
  epaule:{nom:'Sur l’épaule',chien:'Dans mes bras',trace:'haut',dit:'un trait vers le haut',coeur:2},
  bougies:{nom:'Les bougies',trace:'trois',dit:'trois petits coups',coeur:2,dragon:1},
  looping:{nom:'Looping',trace:'ronds',dit:'deux ronds sans lever le doigt',coeur:3,dragon:1}}
 D.pour=k=>k&&k!=='seul'?Object.keys(T9).filter(n=>(!T9[n].dragon||dragon(k))&&(!T9[n].si||T9[n].si(k))):[]
 D.nomDe=(n,k)=>T9[n]?.[k]||T9[n]?.nom||''
 // Combien d'essais avant de comprendre, et ce qu'il fait en attendant : [geste, ce qu'on en dit, durée].
 const essais={chien:2,renard:2,chat:4,hibou:3},combien=k=>essais[k]||3
 const rates={
  chien:[['joie','fait tout, sauf ça.',1.9],['donne','te donne la patte. Ça marche toujours, d’habitude.',2.4],['penche','penche la tête. Il cherche le mot dans sa mémoire.',1.9]],
  renard:[['cabriole','a une bien meilleure idée.',1.7],['flaire','cherche d’abord où est la friandise.',2.2]],
  chat:[['refuse12','n’a rien entendu du tout.',3.1],['toilette','a quelque chose de plus important à faire.',2.9],['refuse12','regarde ailleurs. Mais une oreille a bougé…',3.1]],
  hibou:[['tourne','se demande à qui tu parles.',3.0],['triangule','mesure la distance. Au centimètre.',2.4]],
  dragon:[['eternue','… À tes souhaits !',2.6],['fete','est bien trop content pour écouter.',2.4]]}
 // ---- Les friandises : une petite bourse que l'on remplit en rentrant en ville ----------------------------------------------------------------------
 const ranger=()=>{const n=+purse.friandises;purse.friandises=Number.isFinite(n)?clamp(floor(n),0,9):5};suitesBourse.push(ranger);ranger()
 const gouter=k=>k==='chien'?['Un os','os']:k==='chat'?['Un petit poisson','poisson']:k==='hibou'?['Un biscuit','biscuit']:dragon(k)?['Un charbon grillé','charbon']:['Une mûre','mure']
 // ---- La place où l'on joue --------------------------------------------------------------------------------------------------------------------------
 // Repère de la séance : f devant le chevalier, r à sa droite, là où se tient l'œil. La bête fait face au chevalier, un peu tournée vers nous.
 let S=null
 const lieu=(f,r)=>({x:S.ax-sin(S.h)*f+cos(S.h)*r,z:S.az-cos(S.h)*f-sin(S.h)*r}),sol=(x,z)=>level(x,z)
 const enVille=(H,f,r)=>toTown(a.x-sin(H)*f+cos(H)*r,a.z-cos(H)*f-sin(H)*r),clair=(H,f,r,R0=.28)=>{const p=enVille(H,f,r);return placeLibre(p.x,p.z,R0,null,true)},vueLibre=(H,f,r,y)=>{for(let i=1;i<=6;i++){const p=enVille(H,mix(.6,f,i/6),mix(0,r,i/6));if(!clearView(p.x,p.z,a.floor+y))return false}return true}
 // [œil : devant, à droite, hauteur ; ce qu'il regarde : devant, à droite, hauteur ; où le chevalier fait face, compté depuis la bête]
 const vues={gisant:[.52,2.70,1.36, .62,.06,.56, -.44],comedie:[.50,3.25,1.34, .60,.06,.82, -.44],face:[.14,3.05,1.12, .60,.06,.82, -.50],pres:[.42,2.46,1.04, .50,.06,.70, -.46],anneau:[-2.62,1.98,.98, .05,.64,.92, 3.50],danse:[.56,3.40,1.12, .56,.05,.94, -1.32],epaule:[.34,2.42,1.60, .18,.08,1.30, -2.05],cercle:[.34,3.50,1.12, .78,.40,.98, -.55],bras:[1.22,2.50,1.40, .24,.17,1.10, -.46],bougies:[.86,3.20,1.06, .90,0,.80, -.42],large:[.92,4.75,1.35, .92,0,1.45, -.60],remise:[1.02,2.74,1.04, .50,.10,.88, -.40],podium:[.30,4.05,1.18, .52,.05,1.12, -.70]}
 D.vues=vues
 D.peut=()=>{const q=bete();return roam.active&&!!q&&!!X.kind()&&q.kind===X.kind()&&(!!q.bete||!riche)&&!pastime&&!sheet&&!speech&&!veiled&&!a.ride&&a.k!=='fall'&&!a.siege&&!(typeof passe!=='undefined'&&passe)&&!(typeof escorte==='object'&&escorte.acte)&&!(typeof auxGradins==='object'&&auxGradins.assis)&&!paused}
 D.ouvrir=({h=null}={})=>{
  if(S||!D.peut())return false;const q=bete(),k=q.kind;let H=0,C0=1e9
  // On garde l'œil où il est : c'est le chevalier qui se tourne. S'il manque de place, on tourne un peu tout le monde.
  for(let i=0;i<=24;i++){const j=(i%2?1:-1)*Math.ceil(i/2),h=yaw-PI/2+j*PI/12;let c=.12*abs(j);if(!clair(h,1.12,.15))c+=4;if(!clair(h,1.75,0))c+=.8;if(!vueLibre(h,.14,3.05,1.12))c+=2.5;if(!vueLibre(h,.75,4.4,1.35))c+=.6;for(const [f,r] of [[2.7,1.02],[1.6,1.02],[.4,1.02],[-1.1,1.02]])if(!clair(h,f,r,.24))c+=.9;if(c<C0){C0=c;H=h}}
  if(h!==null)H=h;if(a.mime12)M.oublier(a);goal=null;hush();const large=h!==null||[[2.7,1.02],[1.6,1.02],[.4,1.02],[-1.1,1.02]].every(([f,r])=>clair(H,f,r,.22)),dir=camera.getWorldDirection(V());X.arreter?.()
  S=D.S={q,kind:k,ax:a.x,az:a.z,h:H,large,etat:'attend',x:0,t:0,fait:{},tour:null,vue:'face',loin:1.12,E:camera.position.clone(),C:camera.position.clone().addScaledVector(dir,3),air:{},oisif:0,gourmand:false,mot:'',haut:q.epaule12?1:0,cadre:h!==null?1:0};if(q.epaule12){q.epaule12=0;S.etat='descend'}
  guette=0;badauds=0;rond12(false);pastime={kind:'dressage',label:'',shot:null,oeil,step:pas,key(c){if(c==='leave')D.fermer()},end(){D.fermer()}};hudKey='';D.ouvert=true;q.joy=0;q.tour9=0;M.jouer(a,'veille12');voix9(k);bati();document.body?.classList?.add('dresse12');conseil();peindre();signal('dressage',{k,ouvre:1});return true}
 // Pendant la séance : plus d'anneau de couleur sous les pieds, et personne entre l'œil et la bête. Deux ou trois passants s'arrêtent de l'autre côté, attendris.
 const rond12=oui=>{const o=a.rond11??=a.shadow?.children.find(o=>o.geometry?.type==='RingGeometry')||{};o.visible=oui}
 let guette=0,badauds=0
 const ecarter=d=>{
  if((guette-=d)>0||roomNow||!folk.length)return;guette=.12;echos12.couloir(S.E,[S.q,a,S.tour==='anneau'?lieu(3.1,1.1):null],{large:.85,pres:2.4,autour:1.05,gene:D.gene}) // personne à moins d'un mètre de la bête, personne devant l'œil
  if(!badauds&&S.t>1.2&&!echos12.bal){badauds=1;echos12.attrouper?.({h:S.h,n:3,r:2.9,luth:false,loin:12,fait:()=>'ecoute12',places:[[1.45,0],[1.95,.25],[1.02,.45],[2.35,-.05]]})}}
 const applaudir=()=>{const B=echos12.bal;if(!B?.public)return;for(const q of B.gens)q.fait='bravo12';later(()=>{for(const q of B.gens)q.fait='ecoute12'},2300)}
 D.fermer=()=>{
  if(!S)return;S.mode?.fin?.();rond12(true);echos12.degager();if(echos12.bal?.public)echos12.finir(false)
  const {q,E}=S,B=q.bete;for(const o of Object.values(props))if(o)o.visible=false;tir.length=0;for(const o of [anneauFeu,anneauFeu?.nappe,flammes])if(o)o.visible=false
  if(B){B.temps12=undefined;B.figure12=null;B.boucle12=undefined;B.serre12=0;B.saut12=0;if(/12$/.test(B.geste||'')&&!S.perche)B.geste='';B.face=B.sage=false;Object.assign(B.veut,{assis:0,couche:0,vol:0,joie:0,dodo:0})}
  if(S.perche){q.epaule12=1;if(q.air10)Object.assign(q.air10,{mode:'epaule',reste:900,cours:0,t:0,taille:PERCHOIR10.taille})}else{q.g.scale.setScalar(1.15);if(q.air10)Object.assign(q.air10,{mode:'sol',calme:0,t:0,vx:0,vy:0,vz:0,taille:1})}
  if(B?.port12)X.enGueule(q,null);if(a.mime12)M.finir(a);yaw=atan2(E.x-a.x,E.z-a.z);reach=clamp(hypot(E.x-a.x,E.z-a.z),1.4,7);S=D.S=null;D.ouvert=false;q.still=1.3;q.pace=0;if(pastime?.kind==='dressage')pastime=null;hudKey='';fantome(null);trait([]);if(U)U.hidden=true;document.body?.classList?.remove('dresse12');savePurse();signal('dressage',{ouvre:0})}
 // Un jeu à part, le temps qu'il dure : { mene(q,d,B,W), pas(d), trait(L), plan(), cap, fin() }. La balle et le concours s'en servent.
 D.entrer=m=>{if(!S)return false;S.mode=m;S.etat='mode';S.x=0;S.fait={};S.tour=null;peindre();return true}
 D.sortir=()=>{if(!S||S.etat!=='mode')return;const m=S.mode;S.mode=null;m.fin?.();fini()}
 // ---- L'œil -------------------------------------------------------------------------------------------------------------------------------------------
 const EE=V(),CC=V()
 function viser(d){
  const s=camera.aspect||1.4,debout=clamp((1.05-s)/.5),plat=clamp((s-1.6)/.4),k=(1+.52*clamp((1.25-s)/.75))*(1+.12*plat),p9=S.mode?.plan?.();if(p9){CC.set(...p9.c);EE.set(...p9.e).sub(CC)}else{const w=vues[S.vue]||vues.face,g=S.vue==='cercle'?.44*debout:['face','pres','gisant','comedie'].includes(S.vue)?.20*debout:0,e=lieu(w[0]+g,w[1]),c=lieu(w[3]+g,w[4]);CC.set(c.x,a.floor+w[5]-.18*debout-.12*plat,c.z);EE.set(e.x,a.floor+w[2]-.12*plat,e.z).sub(CC).multiplyScalar(k*(S.vue==='cercle'?1+.18*debout:1))}
  const L=EE.length(),h=atan2(EE.x,EE.z),p=Math.asin(clamp(EE.y/L,-1,1)),l=portee(h,p,L,CC.x,CC.y,CC.z,10);EE.multiplyScalar(max(1.15,l)/L).add(CC);if(S.vue==='large'&&!p9)CC.y+=.9*(1-min(1,l/L));if(S.cadre){S.cadre=0;S.E.copy(EE);S.C.copy(CC)}const v=1-Math.exp(-d*(S.t<.9?4.2:3.4));S.E.lerp(EE,p9?.vifE?1-Math.exp(-d*p9.vifE):v);S.C.lerp(CC,p9?.vif?1-Math.exp(-d*p9.vif):v)}
 function oeil(){if(!S||sheet)return false;camera.position.copy(S.E);camera.lookAt(S.C);return true}
 // ---- Mener la bête -------------------------------------------------------------------------------------------------------------------------------------
 const une=(k,x,f)=>{if(S.x>=x&&!S.fait[k]){S.fait[k]=1;f()}},pose12=(k,x,L,B,f)=>{if(S.fait[k]||S.x<x)return;if(L<.07&&abs(B?.v||0)<.10||S.x>x+1.3){S.fait[k]=1;f()}}, // pose12 : la bête est arrivée et ne bouge plus, le geste peut commencer
  vers12=(p,q)=>atan2(p.x-q.x,p.z-q.z)
 // Jamais à travers toi : quand tu es sur son chemin, la bête fait le tour, du côté le plus court. R : à quelle distance elle passe.
 const autour=(q,p,R)=>{const ax=q.x-a.x,az=q.z-a.z,bx=p.x-a.x,bz=p.z-a.z,dx=bx-ax,dz=bz-az,L=dx*dx+dz*dz;if(L<.02)return p;const u=clamp(-(ax*dx+az*dz)/L);if(u<.02||u>.98||hypot(ax+dx*u,az+dz*u)>=R)return p;const w=atan2(ax,az),e=angleDiff(atan2(bx,bz),w),n=w+(e<0?-1:1)*min(abs(e),.62),r=max(R*1.05,min(hypot(ax,az),R*1.3));return {x:a.x+sin(n)*r,z:a.z+cos(n)*r}}
 // Un pas vers un point. Rend ce qui reste.
 const aller=(q,but9,v,d,{vif=8,cap=null,tourne=10}={})=>{const p=autour(q,but9,min(dragon(q.kind)?1.0:.84,hypot(but9.x-a.x,but9.z-a.z)-.03)),fait=p!==but9,dx=p.x-q.x,dz=p.z-q.z,l9=hypot(dx,dz),L=fait?l9+hypot(but9.x-p.x,but9.z-p.z):l9,W=q.bete?.veut,air=vole(q.kind)&&(L>1.3||S.air1);q.pace=mix(q.pace||0,min(v,L*3.4+.25),min(1,d*vif));const s=min(l9,q.pace*d);if(l9>.004){q.x+=dx/l9*s;q.z+=dz/l9*s}const recule=cap!==null&&!fait&&L<.75&&abs(angleDiff(atan2(-dx,-dz),cap))>1.7 // deux pas en arrière ne valent pas un demi-tour
  if(L>.12&&!recule)q.h+=angleDiff(atan2(-dx,-dz),q.h)*min(1,d*tourne);else if(cap!==null)q.h+=angleDiff(cap,q.h)*min(1,d*7)
  S.air1=air&&L>.5;if(W)W.vol=S.air1?1:0;q.y=mix(q.y,sol(q.x,q.z)+(S.air1?.75:0),min(1,d*(S.air1?4:9)));return L-s}
 const tenir=(q,d,loin=S.loin,cap=.34,r=.30)=>aller(q,lieu(loin,r),3.2,d,{cap:S.h+PI+cap})
 const regard=(B,ou='lui')=>{if(B)B.vise=ou==='oeil'?oeillade9(B,camera.position.x,camera.position.y,camera.position.z):oeillade9(B,a.x,a.floor+1.42,a.z)}
 const os=(B,L,v)=>{for(const n of L){const b=B?.b?.[n];if(b)return b.getWorldPosition(v)}return null},gueule=(B,v)=>{const p=B?.nez10?B.nez10(v):os(B,['machoire','tete'],v);if(p&&B&&!B.nez10)p.set(p.x-sin(B.h)*.10*B.s,p.y-.01,p.z-cos(B.h)*.10*B.s);return p}
 // ---- Ce que fait chaque tour ---------------------------------------------------------------------------------------------------------------------------
 // vue : d'où on regarde · mime : ce que fait le chevalier · dur : combien de temps · mene(q,x,d,B,W) : la bête, rend [hauteur du saut, tour sur elle-même]
 const J=D.jeux={
  assis:{vue:'face',mime:'bas12',dur:3.7,mene(q,x,d,B,W){tenir(q,d);if(W)W.assis=x>.45&&!B.oiseau?1:0;une('s',.72,()=>{foley(230,90,.09,.09);poudre(q,3)});une('f',.95,()=>B?.dire(B.oiseau?'ebouriffe':'fier12',-1));regard(B,x>2?'oeil':'lui')}},
  patte:{vue:'pres',mime:'tends12',dur:5.2,mene(q,x,d,B,W){const L=tenir(q,d,.80,.16,.20);if(W)W.assis=x>.35&&!B.oiseau?1:0;pose12('p',.70,L,B,()=>B?.dire('patte12',-1));une('v',2.3,()=>voix9(q.kind));regard(B)}},
  tourne:{vue:'face',mime:'rond12',dur:3.6,mene(q,x,d,B,W){tenir(q,d);const n=q.kind==='renard'?3:2,u=clamp((x-.50)/(.82*n)),e=u<.5?2*u*u:1-2*(1-u)*(1-u);regard(B);if(W)W.assis=x>2.9&&!B.oiseau?1:0;une('w',.6,()=>foley(700,240,.5,.05));une('e',.52+.82*n,()=>{if(B)B.dire(dragon(q.kind)?'fete':B.oiseau?'sautille':q.kind==='chien'?'fretille':'penche')});return [u>0&&u<1?(B?.oiseau?.11:.045)*abs(sin(PI*u*n*2)):0,tau*n*e]}},
  mort:{vue:'comedie',mime:'meurs12',dur:8.6,mene(q,x,d,B,W){const L=tenir(q,d,1.02,.50,.26);regard(B);S.vue=x>2.7&&x<6.9?'gisant':'comedie';pose12('m',.80,L,B,()=>{B?.dire('mort12',1);tone(392,196,.7,'triangle',.05)});une('b',2.35,()=>{foley(210,70,.12,.12);poudre(q,6)});une('l',3.1,()=>M.jouer(a,'penche12'));une('r',6.95,()=>{voix9(q.kind);M.jouer(a,'joie12')});if(W&&x>7.1)W.joie=1}},
  // Il prend son élan de loin, s'envole une demi-seconde, plane un souffle au milieu de l'anneau, et vient s'asseoir devant nous, tout fier.
  anneau:{vue:'anneau',mime:'anneau12',dur:7.2,avant(){poserAnneau()},mene(q,x,d,B,W){
   const O=S.anneau,fly=vole(q.kind),s0=2.75,A9=fly?.80:.92,creux=dragon(q.kind)?.10:{chat:.04,renard:.10}[q.kind]||0;let h=0 // creux : les grandes oreilles et les cornes passent plus bas, sans toucher l'anneau
   if(x<1.45){aller(q,lieu(s0,O.r),fly?3.6:4.4,d,{cap:S.h+PI});if(fly&&W&&x>.5){W.vol=1;S.air1=1;q.y=mix(q.y,sol(q.x,q.z)+.95,min(1,d*3))}regard(B);une('g',1.0,()=>{if(B&&!fly)B.dire(q.kind==='chat'?'guette':q.kind==='renard'?'guette':'jeu')});S.s=s0;return}
   if(S.s>-1.40){
    const plane=1-.36*Math.exp(-(S.s/.34)*(S.s/.34)),vole9=S.s<A9&&S.s>-A9,v=4.3*ease(clamp((x-1.45)/.34))*(S.s>=A9?1:vole9?.73*plane:clamp((S.s+1.58)/.66,.20,.73)),av=S.s;S.s-=v*d;const p=lieu(S.s,O.r);q.x=p.x;q.z=p.z;q.pace=v;q.h+=angleDiff(S.h+PI,q.h)*min(1,d*12);const u=S.s/A9,bond=!fly&&abs(u)<1.03;if(B){if(bond){B.x=null;B.arc12=clamp(u,-1,1);if(B.geste!=='saut12')B.dire('saut12',1)}else if(B.geste)B.geste=''}
    if(fly){if(W)W.vol=1;const e=Math.exp(-(S.s/.95)*(S.s/.95));q.y=mix(sol(q.x,q.z)+mix(.98,O.y-.40-creux,e),q.y,Math.exp(-d*16));if(B)B.serre12=Math.exp(-(S.s/.55)*(S.s/.55))}
    else{q.y=sol(q.x,q.z);h=abs(u)<1?(.345-creux)*(1-u*u):S.s>A9&&S.s<A9+.30?-.025*sin(PI*(S.s-A9)/.30):S.s<-A9?-.030*sin(PI*clamp((-A9-S.s)/.40)):0}
    if(av>.12&&S.s<=.12){O.coup=1;foley(1500,420,.34,.09);if(S.neuf||S.su&&rand()<.5)cheer(.5);confettis(lieu(-.1,O.r),O.y,S.neuf?26:14)}if(av>A9&&S.s<=A9&&!fly)foley(500,900,.12,.05);if(av>-A9&&S.s<=-A9&&!fly){foley(260,90,.10,.10);poudre(q,5)}regard(B,'oeil');return [h,0]}
   if(B){B.serre12=0;if(B.geste==='saut12')B.geste=''}S.loin=1.12;const L=aller(q,lieu(-1.02,.50),2.4,d,{cap:S.h-2.35,tourne:7});if(L<.1){if(W)W.assis=B?.oiseau?0:1;pose12('f',4.1,L,B,()=>B?.dire('fier12',-1))}regard(B,'oeil')}},
  // Quatre figures, sur les temps de la ronde : un tour sur lui-même, des pas croisés d'un côté puis de l'autre, deux petits bonds, et un dernier tour, dans l'autre sens, pour saluer.
  danse:{vue:'danse',mime:'tape12',dur:10.2,mene(q,x,d,B,W){
   const b=D.b=max(0,(x-.5)*112/60),lat=.30*(ease((b-6.0)/1.8)-ease((b-8.1)/1.8)),va=b<8.05?1:0,L=aller(q,lieu(1.05+lat,.18),3,d,{cap:S.h-PI/2+.20}),saute=(b0,h)=>{const u=(b-b0)/.92;return u>0&&u<1?h*4*u*(1-u):0}
   regard(B,'oeil');if(B){B.temps12=b;const u=(b*1)%1,p=fen(b,5.9,6.2,9.7,10);B.figure12={croise:p*sin(PI*u),pied:va?3:2,bond:b>10.7&&b<13.1?1:0}}pose12('d',.60,L,B,()=>B?.dire('danse12'));if(x<9.9)Z.suivre('ronde',b,S.air,{luth:.9,g:.9});for(let i=0;i<5;i++)une('n'+i,1.4+i*1.7,()=>signe('note',q));for(const [i,b0] of [11.92,13.02].entries())une('p'+i,.5+b0*60/112,()=>{poudre(q,4);foley(240,90,.08,.07)})
   const w=tau*(ease((b-3.3)/2.0)-ease((b-13.6)/2.2)),h=q.h,z=B?.oiseau?0:(B?.F.pattes?.[2]?.D.z||0)*q.g.scale.x*(dragon(q.kind)?.7:1);return [saute(11,.14)+saute(12.1,.19),w,z*(sin(h)-sin(h+w)),z*(cos(h)-cos(h+w))]}},
  epaule:{vue:'epaule',mime:'epaule12',get dur(){return S?.q.kind==='chien'?6.7:5.4},mene(q,x,d,B,W){
   if(q.kind==='chien'){porter(q,x,d,B);return [0,0]}
   if(x<.92){tenir(q,d,.92,.1,.10);regard(B);if(B)B.ramasse=x>.7?1:0;const g=sol(q.x,q.z);S.saut0=[q.x,g,q.z];return}
   const u=clamp((x-.92)/(vole(q.kind)?.75:.52)),e=ease(u),v=epaule(EE,q),Y=S.saut0;const large=.24*sin(PI*u);q.x=mix(Y[0],v.x,e)-cos(a.h)*large;q.z=mix(Y[2],v.z,e)+sin(a.h)*large;q.y=mix(Y[1],v.y,1-(1-u)*(1-u));q.h+=angleDiff(cape12(q),q.h)*min(1,d*(u<1?6:9));q.pace=0;q.g.scale.setScalar(1.15*mix(1,petit(q.kind),e));if(B){B.saut12=u<1&&!vole(q.kind)?1:0;if(u>=1)B.x=null;if(W)W.vol=u<1&&vole(q.kind)?1:0}
   if(u>=1){regard(B,'oeil');S.perche=1;S.haut=1;if(W){W.couche=dragon(q.kind)?1:0}une('p',1.6,()=>{B?.dire('perche12',-1);voix9(q.kind);signe('coeur',q)})}return [u>0&&u<1?.24*sin(PI*u):0,0]}},
  cercle:{vue:'cercle',mime:'souffle12',dur:6.8,mene(q,x,d,B,W){const L=aller(q,lieu(1.34,-.10),3,d,{cap:S.h-PI/2+.24});if(W)W.assis=x>.4?1:0;pose12('c',.75,L,B,()=>{if(B){B.cercle12=()=>lancerCercle(q);B.dire('cercle12',-1)}});if(anneauFeu?.visible&&B)B.vise=oeillade9(B,anneauFeu.position.x,anneauFeu.position.y,anneauFeu.position.z);else regard(B,'oeil')}},
  bougies:{vue:'bougies',mime:'compte12',dur:9.2,avant(){poserBougies()},mene(q,x,d,B,W){
   const O=props.bougies,L=aller(q,lieu(1.86,0),3,d,{cap:S.h+PI+.22});if(W)W.assis=x>.6?1:0;const i=clamp(floor((x-1.25)/1.55),0,2),c=O&&bougie(i,CC);if(B&&c)B.vise=oeillade9(B,c.x,c.y-.02,c.z);for(let j=0;j<3;j++)une('a'+j,1.25+j*1.55,()=>{if(B){B.flamme12=()=>souffler(q,j);B.geste='';B.dire('allume12',-1)}else allumer(j)})
   une('f',6.4,()=>{B?.dire('fier12',-1);M.jouer(a,'applaudir')});if(x>6.4)regard(B,'oeil')}},
  looping:{vue:'large',mime:'boucle12',dur:7.4,mene(q,x,d,B,W){
   if(W)W.vol=x>.55&&x<6.5?1:0;const [f,r,y,phi]=voltige(x);if(phi===null&&x<.55){tenir(q,d);if(B)B.ramasse=x>.35?1:0;return}const p=lieu(f,r),h0=q.h,dx=p.x-q.x,dz=p.z-q.z;q.x=p.x;q.z=p.z;q.y=a.floor+y;q.pace=min(5,hypot(dx,dz)/max(d,.004))
   if(phi!==null){q.h+=angleDiff(S.h+PI,q.h)*min(1,d*14);if(B){B.boucle12=phi;if(B.geste!=='looping12')B.dire('looping12',-1)}une('w',S.x,()=>foley(500,1500,.9,.08))}else{if(hypot(dx,dz)>.004*60*d)q.h+=angleDiff(atan2(-dx,-dz),h0)*min(1,d*7);if(B){B.boucle12=undefined;if(B.geste==='looping12')B.geste=''}}
   if(x>5.2)q.h+=angleDiff(S.h+PI+.4,q.h)*min(1,d*4);une('b',4.1,()=>{cheer(.6);M.jouer(a,'joie12')});une('p',6.6,()=>{poudre(q,8);B?.dire('fier12',-1)});if(x>6.6){tenir(q,d);if(W)W.assis=1}regard(B,x>6.6?'oeil':'lui')}}}
 // Dans mes bras : il vient de profil, on s'accroupit, un bras sous l'arrière-train, l'autre autour du poitrail, et on le soulève pour de bon. La joue contre le heaume, il ne bouge plus que la queue.
 const contre=(f,r)=>({x:a.x-sin(a.h)*f+cos(a.h)*r,z:a.z-cos(a.h)*f-sin(a.h)*r}),LEVE=1.25,POSE=5.15,BRAS=D.bras={f:.560,r:.035,y:.64,cap:1.80,mains:[[.165,-.03],[.05,-.15]]}
 const leve12=x=>ease((x-LEVE)/.85)*(1-ease((x-POSE)/.80))
 const porter=(q,x,d,B)=>{
  S.vue='bras';const l=leve12(x),p=contre(mix(.74,BRAS.f,l),BRAS.r),cap=a.h-BRAS.cap;if(l<=0){aller(q,p,2.6,d,{cap,tourne:9});if(B)B.saut12=0;if(x>POSE)une('f',POSE+.86,()=>{B?.dire('fretille');foley(230,90,.09,.09);poudre(q,3)})}
  else{q.x=mix(q.x,p.x,min(1,d*14));q.z=mix(q.z,p.z,min(1,d*14));q.h+=angleDiff(cap,q.h)*min(1,d*12);q.pace=0;q.y=sol(q.x,q.z)+BRAS.y*l+.012*sin(x*2.1)*l;if(B){B.x=null;B.saut12=1}}
  une('b',LEVE-.10,()=>B?.dire('bras12',1));une('v',LEVE+.55,()=>voix9(q.kind));for(const [i,u] of [2.3,3.0,3.7,4.4].entries())une('k'+i,u,()=>signe('coeur',q,.1*(i%2?1:-1)));regard(B,x>2.2&&x<POSE?'oeil':'lui')}
 // Le vol du looping : il décolle, prend son élan au loin, monte, passe sur le dos, redescend, tourne autour du chevalier et se pose. Rend [devant, à droite, hauteur, part de la boucle].
 const R9=.70,VOL=[[.55,1.12,.30,0, 0,-.3,1.4],[1.55,2.75,-.35,1.0, .9,-.2,.7],[2.10,2.98,.0,1.10, -.9,.5,0],[2.70,1.66,.10,1.0, -2.95,0,0]],APRES=[[4.20,1.66,.42,1.0, -2.95,.6,0],[4.75,-.35,.95,1.25, -2.2,.5,.5],[5.55,-.55,-.65,1.15, 1.2,-1.6,-.4],[6.30,.62,-.30,.55, 1.2,.5,-.9],[6.62,1.12,.30,0, .3,.1,-.3]]
 const passer=(L,x)=>{let i=0;while(i<L.length-2&&x>L[i+1][0])i++;const A=L[i],B=L[i+1],T1=B[0]-A[0],u=clamp((x-A[0])/T1),u2=u*u,u3=u2*u;return [1,2,3].map(j=>(2*u3-3*u2+1)*A[j]+(u3-2*u2+u)*T1*A[j+3]+(3*u2-2*u3)*B[j]+(u3-u2)*T1*B[j+3])}
 const voltige=x=>{if(x<2.70)return [...passer(VOL,max(.55,x)),null];if(x<4.20){const u=(x-2.70)/1.5,w=tau*u;return [1.66-R9*sin(w),.10+.32*u,1.0+R9*(1-cos(w)),u]}return [...passer(APRES,min(6.62,x)),null]}
 D.voltige=voltige
 // Où il se tient, perché : l'épaule gauche, contre la joue du heaume (envol.js). Il garde presque sa taille.
 const petit=()=>PERCHOIR10.taille,epaule=(v,q)=>percher10(a,q,v)||v.set(a.x,a.floor+1.4,a.z),cape12=q=>a.h+perchoir10(q.kind)[3],pencher12=(q,k)=>{const P=perchoir10(q.kind);q.g.rotation.order='YXZ';q.g.rotation.x=P[4]*k;q.g.rotation.z=P[5]*k}
 // Rend vrai quand la bête est à nous : pendant la séance, dans son carnet, ou perchée.
 D.mene=(q,d)=>{
  if(sheet?.tab==='complice'&&sheet.turn!==undefined&&roam.active){q.epaule12=0;const k=sheet.tab;sheet.tab='compagnon';try{return menerIci(q,d)}finally{sheet.tab=k}} // dans son carnet, il monte sur le tabouret, comme à la Ménagerie
  if(!S)return percher(q,d);if(S.q!==q){D.fermer();return false}
  const B=q.bete,W=B?.veut;if(B){B.face=B.sage=true;B.u.uAppoint.value=vers9(B.u.uAppoint.value,appoint9()*.5,3,d);if(!B.geste&&S.etat!=='attend')B.suite=max(B.suite||0,2.5);B.ramasse=0}if(W)Object.assign(W,{assis:0,couche:0,dodo:0,vol:0,joie:0});let o=null
  if(S.etat==='mode')o=S.mode.mene(q,d,B,W);else if(S.etat==='joue')o=J[S.tour].mene(q,S.x,d,B,W);else if(S.etat==='rate')o=rater(q,d,B,W);else if(S.etat==='mange')o=manger(q,d,B,W);else if(S.etat==='aime')o=aimer(q,d,B,W);else if(S.etat==='descend')o=descendre(q,d,B,W);else if(S.haut)o=surEpaule(q,d,B,W)
  else{ // il attend, assis, le nez levé vers toi ; de temps en temps, un coup d'œil vers nous
   const L=tenir(q,d);if(q.kind==='chien'&&L<.05&&!B.geste&&S.etat==='attend'&&S.x>.5&&S.halete!==S.oisif){S.halete=S.oisif;if(rand()<d*1.6)B.dire('halete')}if(W)W.assis=L<.14&&!B.oiseau?1:0;regard(B,S.oisif%7.5>4.4?'oeil':'lui');if(S.etat==='fete'&&W){W.assis=0;q.joy=.6;const f=feter(q,d,sol(q.x,q.z));o=[f,q.tour9||0];if(!vole(q.kind))W.vol=0}else{q.joy=0;if(q.tour9)feter(q,d,sol(q.x,q.z))}}
  q.g.visible=true;q.g.position.set(q.x+(o?.[2]||0),q.y+(o?.[0]||0),q.z+(o?.[3]||0));q.g.rotation.set(0,q.h+(o?.[1]??0),0);q.pli12=clamp((q.pli12||0)+(S.perche?5:-6)*d);if(q.pli12>0)pencher12(q,ease(q.pli12));q.still=S.etat==='attend'?1:0;q.bond9=null;if(q.air10){q.air10.mode='sol';q.air10.calme=0;q.air10.px=a.x;q.air10.pz=a.z}if(B)B.appui=S.haut?q.y:null;return true}
 const surEpaule=(q,d,B,W)=>{const v=epaule(EE,q);q.x=v.x;q.y=v.y;q.z=v.z;q.h+=angleDiff(cape12(q),q.h)*min(1,d*8);q.pace=0;if(B){B.x=null;if(B.geste!=='perche12'&&!dragon(q.kind))B.dire('perche12',-1);else if(B.gt>60)B.gt=20;if(dragon(q.kind)){W.assis=S?.oisif%14<7?1:0;W.couche=1-W.assis}}q.g.scale.setScalar(1.15*petit(q.kind));regard(B,'oeil');if(S)S.vue='epaule';return null}
 const descendre=(q,d,B,W)=>{const u=clamp(S.x/.5),e=ease(u),v=epaule(EE,q),p=lieu(1.0,0),g=sol(p.x,p.z);S.perche=0;if(u<=.02&&B){B.geste='';B.x=null}const large=.24*sin(PI*u);q.x=mix(v.x,p.x,e)-cos(a.h)*large;q.z=mix(v.z,p.z,e)+sin(a.h)*large;q.y=mix(v.y,g,u*u);q.h+=angleDiff(S.h+PI,q.h)*min(1,d*9);q.g.scale.setScalar(1.15*mix(petit(q.kind),1,e));if(B)B.saut12=u<1&&!vole(q.kind)?1:0;if(W)W.vol=vole(q.kind)&&u<1?1:0;if(u>=1){S.haut=0;poudre(q,4);foley(260,90,.09,.08);if(B)B.saut12=0;S.etat='attend';S.vue='face';S.x=0;if(S.suite){const n=S.suite;S.suite=null;D.demander(n)}}return [.18*sin(PI*u),0]}
 // Après la séance, il reste perché et l'on se promène ainsi. Il descend pour un duel, un cheval, ou si on le lui demande.
 const percher=(q,d)=>{
  if(!q.epaule12)return false;const B=q.bete;if(!B||a.ride||sheet&&sheet.tab!=='mimes'||pastime&&!['banc','repas'].includes(pastime.kind)||typeof escorte==='object'&&escorte.acte||a.k==='fall'){q.epaule12=0;q.g.scale.setScalar(1.15);if(B&&B.geste==='perche12')B.geste='';q.x=a.x+cos(a.h)*.8;q.z=a.z-sin(a.h)*.8;return false}
  if(dragon(q.kind)){if(q.air10?.mode!=='epaule')q.epaule12=0;return false}const v=epaule(EE,q);q.x=v.x;q.y=v.y;q.z=v.z;q.h=cape12(q);q.pace=0;Object.assign(B.veut,{assis:0,couche:0,vol:0,joie:0,dodo:0});B.x=null;if(B.geste!=='perche12')B.dire('perche12',-1);else if(B.gt>60)B.gt=20;B.vise=null;q.g.visible=true;q.g.scale.setScalar(1.15*petit(q.kind));q.g.position.set(q.x,q.y,q.z);q.g.rotation.set(0,q.h,0);q.pli12=1;pencher12(q,1);q.still=0;return true}
 // Il se trompe, à sa façon.
 const rater=(q,d,B,W)=>{const [g,,T0]=S.rate;tenir(q,d);if(W)W.assis=B.oiseau||g==='joie'||g==='cabriole'||g==='fete'?0:1;regard(B);if(g==='joie'){if(W){W.assis=0;W.joie=1}q.joy=.8;const f=feter(q,d,sol(q.x,q.z));return [f,q.tour9||0]}une('g',.25,()=>B?.dire(g,S.sens=-(S.sens||1)));if(S.x>T0-.1)S.x=max(S.x,T0);return null}
 // ---- Une image de séance ---------------------------------------------------------------------------------------------------------------------------------
 const fini=()=>{S.mode=null;if(autreRang)rangTours();S.etat='attend';S.x=0;S.fait={};S.vue='face';S.tour=null;S.neuf=false;S.oisif=0;for(const k of ['anneau','gouter'])if(props[k])props[k].visible=false;if(S.q.bete){S.q.bete.temps12=undefined;S.q.bete.figure12=null;S.q.bete.serre12=0}M.jouer(a,'veille12');conseil();peindre()}
 function pas(d){
  if(!S)return;const q=S.q;if(sheet||speech||a.ride||!q.g.visible&&S.t>.5||hypot(a.x-S.ax,a.z-S.az)>.9){D.fermer();return}
  S.t+=d;S.x+=d;S.oisif+=d;a.x=mix(a.x,S.ax,min(1,d*5));a.z=mix(a.z,S.az,min(1,d*5));viser(d);const w=vues[S.vue]||vues.face;a.h+=angleDiff(S.mode?.cap??S.h+w[6],a.h)*min(1,d*6);if(S.etat==='mode'){S.mode.pas(d);if(!S)return}el('#leavePlay',o=>o.hidden=true)
  if(S.etat==='attend'&&!a.mime12)M.jouer(a,S.haut?'porteur12':'veille12')
  if(S.etat==='ordre'&&S.x>=S.pre){ // le tour est demandé : il sait, il comprend, ou il fait autre chose
   if(S.su||S.compris){S.etat='joue';S.x=0;S.fait={};const j=J[S.tour];S.vue=j.vue;S.neuf=!S.su;j.avant?.();if(j.mime)M.jouer(a,j.mime);if(S.kind==='chat'&&S.neuf)mot(X.nom(S.kind)+' regarde ailleurs… et le fait.')}
   else{S.etat='rate';S.x=0;S.fait={};mot(X.nom(S.kind)+' '+S.rate[1]);peindre()}}
  else if(S.etat==='rate'&&S.x>=S.rate[2]){const n=S.tour,k=S.kind;fini();mot('Encore ! '+majuscule(T9[n].dit)+' : '+D.nomDe(n,k).toLowerCase()+'.')}
  else if(S.etat==='joue'&&S.x>=J[S.tour].dur){const n=S.tour,neuf=S.neuf;if(neuf)appris(n);else{reussi(n);if(S.perche){S.etat='attend';S.x=0;S.tour=null;M.jouer(a,'porteur12');conseil();peindre()}else fini()}}
  else if(S.etat==='fete'&&S.x>1.9)fini();else if(S.etat==='mange'&&S.x>2.1)fini();else if(S.etat==='aime'&&S.x>4.1)fini()
  choses(d);ecarter(d);for(const f of D.crochets){f(d);if(!S)return}if(S.haut&&S.etat==='attend')S.vue='epaule'
 }
 const majuscule=s=>s[0].toUpperCase()+s.slice(1),dernierGain={},refus=()=>{if(typeof sonMenu==='function')sonMenu('refus')}
 const reussi=n=>{const k=S.kind;if(t-(dernierGain[k+n]??-99)>25){dernierGain[k+n]=t;X.gagne(k,1,n)}if(['anneau','cercle','danse','bougies','looping'].includes(n))applaudir();signal('tour',{k,n})}
 const appris=n=>{const k=S.kind,m=X.de(k),visite=partie.courante==='visite';S.etat='fete';S.x=0;S.fait={};S.vue=S.perche?'epaule':'face';applaudir();if(props.anneau)props.anneau.visible=false;if(!visite&&!m.su.includes(n)){m.su.push(n);delete m.ess[n]}X.gagne(k,6,n);M.jouer(a,'joie12');cheer(.55);for(const [i,f] of [523,659,784,1046].entries())later(()=>tone(f,f*1.01,.22,'triangle',.05),i*105);confettis(S.q,S.q.y+.7,24);signe('coeur',S.q);mot(k==='chat'?X.nom(k)+' l’a fait. C’était son idée, bien sûr.':X.nom(k)+' a appris un tour : '+D.nomDe(n,k).toLowerCase()+' !');if(S.perche){S.etat='attend';S.tour=null;M.jouer(a,'porteur12')}peindre();savePurse();signal('tourAppris',{k,n})}
 // Demander un tour, du pouce ou du bouton.
 D.demander=n=>{
  if(!S||!T9[n])return false;if(S.etat==='mode')D.sortir();const k=S.kind,q=S.q,B=q.bete,m=X.de(k);if(!D.pour(k).includes(n)){penser('?');return false}if(S.etat==='joue'||S.etat==='ordre'||S.etat==='mange'||S.etat==='aime'||S.etat==='descend')return false
  if(S.haut&&S.etat==='attend'){S.suite=n==='epaule'?null:n;S.etat='descend';S.x=0;M.jouer(a,'veille12');return true}
  if(T9[n].fait)return T9[n].fait();const c=T9[n].coeur;if(X.coeurs(k)<c){mot('Pour ça, il faut '+c+' cœur'+(c>1?'s':'')+'. Joue encore avec '+X.nom(k)+'.');penser('?');refus();return false}
  if(n==='anneau'&&!S.large||n==='looping'&&roomNow){mot('Il manque de la place, ici. Dehors, ce sera parfait.');penser('?');return false}
  const su=m.su.includes(n);S.tour=n;S.su=su;S.etat='ordre';S.x=0;S.fait={};S.pre=su?.12:.62;S.oisif=0;S.compris=false;q.joy=0
  if(!su){const N=combien(k),e=(m.ess[n]||0)+1+(S.gourmand?1:0);S.gourmand=false;if(partie.courante!=='visite'){m.ess[n]=min(9,e);X.gagne(k,1,'essai')}S.compris=e>=N;const L=rates[dragon(k)?'dragon':k]||rates.dragon;S.rate=L[(e-1+(k==='chat'?0:Object.keys(T9).indexOf(n)))%L.length];M.jouer(a,'ordre12');mot(D.nomDe(n,k)+' !')}else mot(D.nomDe(n,k)+' !');peindre();fantome(null);return true}
 const conseil=()=>{const k=S.kind,m=X.de(k),L=D.pour(k),n=L.find(i=>!m.su.includes(i)&&X.coeurs(k)>=T9[i].coeur&&!(i==='anneau'&&!S.large)),v=L.find(i=>!m.su.includes(i));mot(S.haut?'Bien installé. Un autre tour, et il descend.':n?majuscule(T9[n].dit)+' : '+D.nomDe(n,k).toLowerCase()+'.':v?'Encore '+(X.seuils[T9[v].coeur]-m.p)+' points de complicité pour apprendre : '+D.nomDe(v,k).toLowerCase()+'.':X.nom(k)+' sait tout faire. Demande-lui ce que tu veux !')}
 // ---- La caresse et la friandise -----------------------------------------------------------------------------------------------------------------------------
 D.caresser=()=>{if(S?.etat==='mode')D.sortir();if(!S||!['attend','rate','fete'].includes(S.etat)||S.haut)return false;S.etat='aime';S.x=0;S.fait={};S.vue='pres';S.oisif=0;S.q.joy=0;M.jouer(a,'caresse12');X.caresse(S.kind);mot(({chien:'Biscuit ferme les yeux. Encore ! Encore !',chat:'Ça ronronne là-dedans. Il dira que non.',renard:'Derrière les oreilles, surtout. Voilà.',hibou:'Elle gonfle ses plumes. C’est très bon signe.'})[S.kind]?.replace('Biscuit',X.nom('chien'))||X.nom(S.kind)+' chauffe comme une petite marmite.');peindre();return true}
 const aimer=(q,d,B,W)=>{const L=tenir(q,d,.80,.62,.22);if(W)W.assis=B.oiseau?0:1;pose12('g',.50,L,B,()=>{B?.dire('aime12',-1);if(q.kind==='chat')for(let i=0;i<9;i++)later(()=>foley(170,120,.18,.05),i*230);else if(q.kind!=='hibou')voix9(q.kind)});for(const [i,u] of [1.1,1.8,2.5].entries())une('c'+i,u,()=>signe('coeur',q,i%2?.12:-.08));regard(B);return null}
 D.friandise=()=>{
  if(S?.etat==='mode')D.sortir();if(!S||!['attend','rate','fete'].includes(S.etat)||S.haut)return false;if(!(purse.friandises>0)){mot('Plus de friandises ! Il y en aura d’autres après une promenade ou un duel.');refus();return false}if(partie.courante!=='visite'){purse.friandises--;savePurse()}
  S.etat='mange';S.x=0;S.fait={};S.vue='face';S.oisif=0;S.q.joy=0;S.gourmand=true;M.jouer(a,'lance12');X.gagne(S.kind,1,'friandise');mot(gouter(S.kind)[0]+' ! Maintenant, '+X.nom(S.kind)+' t’écoute.');peindre();return true}
 const manger=(q,d,B,W)=>{tenir(q,d);if(W)W.assis=S.x<.25||S.x>1.0?(B.oiseau?0:1):0;regard(B);une('a',.33,()=>B?.dire('attrape12',-1));const g=objet('gouter');if(!g)return null;const u=(S.x-.36)/.42;if(u<0){g.visible=false;const p=a.hands[1].hand.getWorldPosition(VA9);S.de=[p.x,p.y,p.z]}else if(u<1){const f=gueule(B,VB9)||VB9.set(q.x,q.y+.55,q.z),D9=S.de||[a.x,a.floor+1,a.z];g.visible=true;g.position.set(mix(D9[0],f.x,u),mix(D9[1],f.y,u)+.42*4*u*(1-u)*.8,mix(D9[2],f.z,u));g.rotation.set(u*7,u*4,0)}else{g.visible=false;une('m',.80,()=>{for(let i=0;i<4;i++)later(()=>foley(dragon(q.kind)?900:1500,500,.05,.09),i*130)})}return null}
 const VA9=V(),VB9=V()
 // ---- Les choses : l'anneau de bois, les bougies, la friandise. Une pièce chacune, faite la première fois qu'on s'en sert ----------------------------------------
 const props={},tir=[];let anneauFeu=null
 const matiere=()=>X.outils.brille||new T.MeshBasicMaterial({vertexColors:true})
 const poser9=(k,g)=>{const m=new T.Mesh(g,matiere());m.castShadow=riche;m.visible=false;world.add(m);return props[k]=m}
 function objet(k){
  if(k!=='gouter')return props[k]||null;const c=gouter(S.kind)[1],nom='gouter-'+c;for(const n in props)if(n.startsWith('gouter-')&&n!==nom)props[n].visible=false;if(props[nom])return props.gouter=props[nom]
  const Q=new X.outils.Couture(null);if(c==='os'){Q.tour(V(-.045,0,0),V(1,0,0),[[.010,0],[.009,.045],[.010,.09]],0xf3e8cc,10);for(const x of [-.05,.05])for(const y of [-.012,.012])Q.boule(V(x,y,0),.017,.015,.014,0xf3e8cc,10)}
  else if(c==='poisson'){Q.boule(V(0,0,0),.048,.021,.012,(u,v)=>v<.5?0x5f8fb5:0xe6eef2,14);Q.nappe(1,1,(u,v)=>V(.040+.030*u,(v-.5)*(.014+.040*u),0),()=>0x4f7ea6);Q.boule(V(-.030,.006,.010),.005,.005,.004,0x1a1a22,6);Q.boule(V(-.030,.006,-.010),.005,.005,.004,0x1a1a22,6)}
  else if(c==='biscuit'){Q.tour(V(0,-.008,0),V(0,1,0),[[.0,0],[.034,0],[.038,.007],[.034,.014],[0,.015]],0xd39a52,14);for(let i=0;i<5;i++)Q.boule(V(.020*cos(i*1.26),.008,.020*sin(i*1.26)),.005,.003,.005,0x5a3018,6)}
  else if(c==='charbon'){Q.boule(V(0,0,0),.034,.028,.030,(u,v)=>sin(u*40)*sin(v*23)>.35?0xff7a22:0x2a2422,12)}
  else{for(let i=0;i<13;i++){const y=1-2*(i+.5)/13,s=sqrt(1-y*y);Q.boule(V(.018*s*cos(i*2.4),.020*y,.018*s*sin(i*2.4)),.010,.010,.010,i%3?0x4a1f52:0x6b2d74,7)}Q.nappe(4,1,(u,v)=>V((u-.5)*.03,.024+.014*v,.004*sin(u*9)),()=>0x5f9a3e)}
  poser9(nom,Q.nue());return props.gouter=props[nom]}
 // L'anneau : un cerceau de frêne, un ruban rouge et crème enroulé, deux nœuds et leurs pans.
 function poserAnneau(){
  const q=S.q,fly=vole(q.kind),R0=fly?.64:.47,k=fly?'anneau-g':'anneau-p';if(!props[k]){
   const Q=new X.outils.Couture(null),n=64,m=8,r=.021;Q.nappe(n,m,(u,v)=>{const w=tau*u,p=tau*v;return V((R0+r*cos(p))*sin(w),(R0+r*cos(p))*cos(w),r*sin(p))},(u,v)=>{const s=(u*22+v)%1;return s<.42?[0xc9302a,1]:s<.5?[0xf2b632,1]:[0xf6ead0,1]})
   for(const s of [-1,1]){const w=s*.62,x=R0*sin(w),y=R0*cos(w);for(const e of [-1,1])Q.boule(V(x+e*.036*cos(w),y-e*.036*sin(w)*s*.2+.010,.012),.034,.021,.018,0xf2b632,10);Q.boule(V(x,y+.008,.020),.014,.014,.014,0xd9931e,8);for(const e of [-1,1])Q.nappe(3,9,(u,v)=>V(x+e*(.012+.045*v)+(u-.5)*.026,y-.02-.20*v+.012*sin(v*8+e),.014+.014*sin(v*6)),(u,v)=>v>.9?0xc9302a:0xf2b632)}
   poser9(k,Q.nue())}
  for(const n of ['anneau-p','anneau-g'])if(props[n])props[n].visible=n===k;const m=props.anneau=props[k],r9=fly?1.24:1.08,y9=(fly?.30:.33)+R0,c=lieu(.02,r9),t9=lieu(.02,r9-.64*R0);S.anneau={r:r9,R:R0,y:y9,x:c.x,z:c.z,px:t9.x,pz:t9.z,py:y9+.77*R0,coup:0,k:0};m.rotation.set(0,S.h,0);m.visible=true;m.scale.setScalar(.001)}
 const poserLe=(m,O,d)=>{ // il pend à la main gauche ; il se balance quand la bête passe
  O.k=min(1,O.k+d*2.6);O.coup=max(0,O.coup-d*.9);m.scale.setScalar(max(.001,ease(O.k)*(1+.10*sin(PI*min(1,O.k)))));const f=S.x>J.anneau.dur-1.3?ease((J.anneau.dur-S.x)/.45):1;m.position.set(O.x,a.floor+O.y+(1-ease(O.k))*.3,O.z);m.rotation.set(.16*O.coup*sin(t*13),S.h,.10*O.coup*sin(t*11+1));if(S.x>J.anneau.dur-1.5)m.scale.multiplyScalar(max(.001,f))}
 // Les bougies : un pied de fer forgé, trois branches, trois chandelles de cire.
 const HB=[[-.17,.585],[0,.70],[.17,.585]],bougie=(i,v)=>{const m=props.bougies;if(!m)return null;return v.set(HB[i][0],HB[i][1]+.012,0).applyAxisAngle(V(0,1,0),m.rotation.y).add(m.position)}
 function poserBougies(){
  if(!props.bougies){const Q=new X.outils.Couture(null),F9=0x3a3330,F2=0x5a5048;Q.tour(V(0,0,0),V(0,1,0),[[.150,0],[.155,.010],[.090,.026],[.030,.050],[.020,.080],[.026,.20],[.015,.235],[.017,.46],[.026,.49],[.016,.52],[.018,.60]],F9,16);for(let i=0;i<3;i++){const w=i*tau/3;Q.boule(V(.140*sin(w),.012,.140*cos(w)),.030,.016,.030,F2,8)}
   for(const s of [-1,1])Q.nappe(8,18,(u,v)=>{const w=PI*v,x=s*.17*(1-cos(w))/2*1.0,y=.44-.085*sin(w)+.075*v*v,p=tau*u;return V(x,y+.009*cos(p),.009*sin(p))},()=>F9);Q.boule(V(0,.47,0),.020,.020,.020,0xb98a3a,10)
   HB.forEach(([x,y],i)=>{const b=y-.13;Q.tour(V(x,b-.028,0),V(0,1,0),[[.008,0],[.036,.012],[.040,.020],[.034,.022],[.010,.020]],F2,14);Q.tour(V(x,b-.008,0),V(0,1,0),[[.020,0],[.0205,.10],[.0195,.122],[.017,.127],[.004,.122]],(u,v)=>v>.7&&sin(u*31)>.3?0xfff4d8:0xf4e6c0,12);for(const [w,l] of [[.6,.05],[2.9,.075],[4.7,.035]])Q.boule(V(x+.021*cos(w),b+.112-l*.5,.021*sin(w)),.006,l*.5,.006,0xf8ecc8,6);Q.tour(V(x,b+.115,0),V(0,1,0),[[.0022,0],[.0018,.016]],0x2a1d18,5)});poser9('bougies',Q.nue());props.bougies.feux=[0,0,0]}
  const m=props.bougies,p=lieu(.97,.02);m.position.set(p.x,sol(p.x,p.z)+.002,p.z);m.rotation.set(0,S.h+PI/2,0);m.visible=true;m.k=0;m.feux.fill(0);m.vus=[0,0,0];poudre({x:p.x,y:m.position.y,z:p.z},6);foley(320,120,.10,.10);if(flammes)flammes.visible=true;else allumette()}
 // Trois flammes, une seule pièce. La couleur est celle de son feu : bleue pour le givre, dorée pour la lanterne.
 let flammes=null
 const allumette=()=>{if(!riche)return;const g=new T.BufferGeometry(),P=new Float32Array(36),Q=new Float32Array(48),I=[];for(let i=0;i<3;i++)I.push(i*4,i*4+1,i*4+2,i*4,i*4+2,i*4+3);g.setAttribute('position',new T.BufferAttribute(P,3));g.setAttribute('coin',new T.BufferAttribute(Q,4));g.setIndex(I)
  flammes=new T.Mesh(g,new T.ShaderMaterial({transparent:true,depthWrite:false,blending:T.AdditiveBlending,uniforms:{uTemps:airs.uTime,uC:{value:V(1,.45,.1)}},vertexShader:'attribute vec4 coin;uniform float uTemps;varying vec2 q;varying float g;void main(){g=coin.z;vec3 D=normalize(vec3(viewMatrix[0][0],0.,viewMatrix[2][0]));vec4 w=vec4(position,1.);w.xyz+=D*coin.x*coin.w+vec3(0.,coin.y*coin.w,0.);w.xyz+=normalize(cameraPosition-w.xyz)*.03;q=vec2(sign(coin.x),coin.y>0.?1.:-.1);gl_Position=projectionMatrix*viewMatrix*w;}',
   fragmentShader:'uniform float uTemps;uniform vec3 uC;varying vec2 q;varying float g;void main(){float T=uTemps*1.6+g*17.,y=(q.y+.1)/1.1,x=q.x+.34*y*y*(sin(T*3.1)+.6*sin(T*7.3+g*5.))*.5,h=.80+.10*sin(T*5.1)+.06*sin(T*11.7+g),v=y/h,w=.30*sqrt(max(0.,v))*pow(max(0.,1.-v),.62)*2.1,d=1.-abs(x)/max(w,.001);float a=smoothstep(0.,.45,d)*step(v,1.),c=smoothstep(.25,.9,d)*smoothstep(.95,.2,v);vec3 k=mix(uC,mix(uC,vec3(1.,.95,.78),.80),c);float o=exp(-(x*x*2.2+(y-.42)*(y-.42)*5.))*.34*smoothstep(1.,.35,abs(q.x))*smoothstep(0.,.30,y)*smoothstep(1.,.62,y);gl_FragColor=vec4(k*a*1.3+uC*o,1.);\n#include <colorspace_fragment>\n}'}));flammes.frustumCulled=false;flammes.renderOrder=5;world.add(flammes)}
 const teinte=q=>souffles10[q.kind]?.c||[1,.45,.10,0]
 const allumer=j=>{const m=props.bougies;if(!m||m.feux[j])return;m.feux[j]=.01;tone([523,659,784][j],[525,661,786][j],.5,'sine',.07);foley(1800,500,.18,.06);const v=bougie(j,VA9);if(riche)for(let i=0;i<5;i++)braises.grain(2,v.x,v.y+.03,v.z,hasard9(-.4,.4),.5+hasard9(.5),hasard9(-.4,.4),.5,.012,teinte(S.q))}
 const souffler=(q,j)=>{const p=gueule(q.bete,VA9),v=bougie(j,VB9);if(!p||!v){allumer(j);return}foley(700,1900,.22,.09);tir.push({j,t:0,a:[p.x,p.y,p.z],b:[v.x,v.y+.03,v.z],q})}
 // L'anneau de feu grandit, avance, monte un peu, et s'éparpille en étincelles. Il est fait comme la Crête de feu (coiffures.js) : un cercle de braise mince, et tout autour des langues effilées qui montent, courtes en bas, longues en haut. Une seule pièce, une lueur derrière, et sa lampe.
 const forgerAnneau=()=>{
  const K9=[],S9=[],I=[],pt=(a9,u,s9,g,k,l)=>{K9.push(a9,u,s9,g);S9.push(k,l);return K9.length/4-1},tresse=(n,m,f)=>{const o=K9.length/4;for(let i=0;i<=n;i++)for(let j=0;j<=m;j++)f(i/n,j/m);for(let i=0;i<n;i++)for(let j=0;j<m;j++){const b9=o+i*(m+1)+j,c=b9+m+1;I.push(b9,b9+1,c,b9+1,c+1,c)}},h=n=>{const x=sin(n*127.1+3.7)*43758.5;return x-floor(x)}
  tresse(84,6,(u,v)=>pt(tau*u,0,tau*v,0,0,1));const N=54;for(let i=0;i<N;i++){const g=h(i+1),w=tau*(i+.35*(h(i+40)-.5))/N+PI/2,haut=.5+.5*sin(w);tresse(9,6,(u,v)=>pt(w,u,tau*v,g,1,(.26+.62*haut**1.3)*(i%3===0?1:i%3===1?.70:.46)*(.86+.28*h(i+80))))}
  const G=new T.BufferGeometry();G.setAttribute('position',new T.Float32BufferAttribute(new Float32Array(K9.length/4*3),3));G.setAttribute('rac',new T.Float32BufferAttribute(K9,4));G.setAttribute('sorte',new T.Float32BufferAttribute(S9,2));G.setIndex(I)
  const U9={uT:{value:0},uR:{value:.2},uF:{value:1},uA:{value:V(1,.62,.10)},uB:{value:V(1,.24,.02)},uC:{value:V(.62,.018,.004)}},m=anneauFeu=new T.Mesh(G,new T.ShaderMaterial({side:T.DoubleSide,uniforms:U9,vertexShader:`attribute vec4 rac;attribute vec2 sorte;uniform float uT,uR,uF;varying vec3 vN,vV;varying vec3 q;
   float ventre(float u){return pow(max(0.,1.-u),.74)*(.50+.80*pow(sin(1.5708*min(1.,u/.3)),1.3)-.30*smoothstep(.3,.64,u)+.34*sin(3.1416*clamp((u-.46)/.54,0.,1.)));}
   vec3 langue(float a,float u,float g,float L){vec2 r=vec2(cos(a),sin(a));float h=.5+.5*r.y;vec2 d=normalize(r*(.34+.16*h)+vec2(.16*sin(g*40.),1.));float o=.62*sin(uT*5.3-u*4.4+g*6.28)+.38*sin(uT*8.9-u*7.3+g*14.4),e=u-.10*u*u*u;
    vec3 p=vec3(r*uR,0.);p.xy+=d*L*e+vec2(-d.y,d.x)*L*u*(.13*o+.085*sin(u*6.2+g*9.));p.z+=L*u*(.12*cos(uT*4.6-u*3.9+g*10.7)+.34*(fract(g*7.3)-.5));return p;}
   void main(){float a=rac.x,u=rac.y,s=rac.z,g=rac.w;vec3 p,n;q=vec3(u,g,sorte.x);
    if(sorte.x<.5){vec3 r=vec3(cos(a),sin(a),0.);n=r*cos(s)+vec3(0.,0.,sin(s));p=r*uR*(1.+.016*sin(a*5.+uT*6.)+.010*sin(a*9.-uT*8.))+n*(.0125+.0035*sin(a*13.-uT*7.))*min(1.,uF*1.4);}
    else{float L=sorte.y*uR*(.80+.20*sin(uT*7.3+g*50.))*uF;vec3 c=langue(a,u,g,L),t=normalize(langue(a,min(1.,u+.04),g,L)-langue(a,max(0.,u-.04),g,L)+vec3(0.,1e-5,0.)),b=normalize(cross(t,vec3(.2,0.,1.))),f=cross(b,t);n=b*cos(s)+f*sin(s);p=c+(b*cos(s)+f*sin(s)*.72)*ventre(u)*L*.150;}
    vec4 w=modelViewMatrix*vec4(p,1.);vN=normalMatrix*n;vV=-w.xyz;gl_Position=projectionMatrix*w;}`,
   fragmentShader:`uniform float uT;uniform vec3 uA,uB,uC;varying vec3 vN,vV,q;
   vec3 feu(float c){vec3 o=mix(uC*.62,uC,smoothstep(0.,.14,c));o=mix(o,uB,smoothstep(.16,.42,c));o=mix(o,uA,smoothstep(.44,.74,c));return mix(o,mix(uA,vec3(1.,.95,.80),.72)*1.25,smoothstep(.76,1.02,c));}
   void main(){float f=abs(dot(normalize(vN),normalize(vV))),o=.5+.25*(sin(q.x*9.-uT*7.3+q.y*6.28)+sin(q.x*17.-uT*11.1+q.y*17.));gl_FragColor=vec4(q.z<.5?feu(.86+.22*f):feu(1.02-.86*q.x+(f*f-.62)*.60+(o-.5)*.34),1.);
#include <colorspace_fragment>
}`}));m.visible=false;m.frustumCulled=false;m.renderOrder=5;world.add(m)
  const H9=new T.Mesh(new T.RingGeometry(.001,1,56,1),new T.ShaderMaterial({transparent:true,depthWrite:false,side:T.DoubleSide,blending:T.AdditiveBlending,uniforms:{uR:U9.uR,uF:U9.uF,uB:U9.uB,uT:U9.uT},vertexShader:'uniform float uR;varying vec2 q;void main(){q=position.xy*(uR+.42);gl_Position=projectionMatrix*modelViewMatrix*vec4(q.x,q.y,-.03,1.);}',fragmentShader:'uniform float uR,uF,uT;uniform vec3 uB;varying vec2 q;void main(){float r=length(q),e=r-uR,g=exp(-e*e*(e>0.?46.:120.))*smoothstep(uR+.42,uR+.12,r);gl_FragColor=vec4(uB*g*.30*uF*(.92+.08*sin(uT*11.)),1.);\n#include <colorspace_fragment>\n}'}));H9.frustumCulled=false;H9.renderOrder=4;m.add(H9)
  // Au grand jour, une lampe ne rougit pas la neige : une nappe chaude la teinte autour de l'anneau. Elle multiplie, elle ne cache rien.
  const N9=m.nappe=new T.Mesh(new T.CircleGeometry(1,40).rotateX(-PI/2),new T.ShaderMaterial({transparent:true,depthWrite:false,blending:T.MultiplyBlending,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2,uniforms:{uF:U9.uF,uB:U9.uB,uT:U9.uT},vertexShader:'varying vec2 q;void main(){q=position.xz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'uniform float uF,uT;uniform vec3 uB;varying vec2 q;void main(){float r=length(q),k=pow(max(0.,1.-r),1.35)*uF*(.94+.06*sin(uT*13.+q.x*4.));gl_FragColor=vec4(mix(vec3(1.),mix(vec3(1.),pow(max(uB,vec3(.04)),vec3(.34)),.92),k),1.);}'}));N9.renderOrder=-1;N9.visible=false;world.add(N9)}
 D.feu=()=>{if(!anneauFeu)forgerAnneau();return anneauFeu}
 // Sa lampe est l'une des deux que le jeu possède déjà (ville.js, reveils.js) : on n'en ajoute jamais, on la déplace, une fois la ville dessinée. La neige, l'armure et les écailles rougeoient, puis on la rend.
 let pretee=null;const eclairer12=()=>{
  const m=anneauFeu,k=m?.visible?m.material.uniforms.uF.value*min(1,m.material.uniforms.uR.value/.35):0,l=pretee||(b.root.visible&&b.accents?.lamp?.visible?b:a).accents?.lamp;if(!l)return
  if(k<.01){if(pretee){pretee=null;l.color.setHex(0xffad33);if(!(airs.uGlow.value>.001)){l.intensity=0;l.distance=3.8;l.decay=2;l.position.set(0,1,-1.03)}}return}
  if(k<.14&&l.intensity>.01&&!pretee){l.intensity*=1-k/.14;return} // le soir, le réverbère qui la tenait s'efface d'abord
  const o=m.o,c=teinte(o.q),f=1+.07*sin(o.t*23)+.05*sin(o.t*41);pretee=l;l.color.setRGB(c[0],mix(c[1],.42,.35),c[2]);l.distance=6.5;l.decay=2;l.intensity=6.5*k*f;l.position.set(m.position.x+sin(o.h)*.12,m.position.y+.06,m.position.z+cos(o.h)*.12);if(l.parent!==world){l.parent.updateWorldMatrix(true,false);l.parent.worldToLocal(l.position)}}
 if(riche)listeners.push(name=>{if(name==='view'&&(pretee||anneauFeu?.visible))eclairer12()})
 const lancerCercle=q=>{
  const p=gueule(q.bete,VA9)||VA9.set(q.x,q.y+.6,q.z),h=q.h;foley(420,1400,.7,.13);foley(180,90,.8,.10);if(!riche)return;if(!anneauFeu)forgerAnneau()
  const c=teinte(q),U9=anneauFeu.material.uniforms,vif=c[0]>=c[2];if(vif&&c[1]<.6){U9.uA.value.set(1,.62,.10);U9.uB.value.set(1,.24,.02);U9.uC.value.set(.62,.018,.004)}else{U9.uA.value.set(...c.slice(0,3).map(v=>mix(v,1,.62)));U9.uB.value.set(c[0],c[1],c[2]);U9.uC.value.set(...c.slice(0,3).map(v=>v*v*.45))}anneauFeu.visible=true;anneauFeu.o={t:0,x:p.x,y:p.y,z:p.z,h,q,g:0};anneauFeu.rotation.set(0,h,0);cheer(.4)}
 const poudre=(p,n)=>{if(riche)fumees.poussiere?.(p.x,p.y+.03,p.z,{n,v:.9,taille:.22,force:.40,haut:.4,rayon:.14})}
 const fete9=[0xd92b2b,0xffc83c,0xf6ead0,0x2f8f6a,0x2f6fd0,0xff7ab0].map(h=>{const c=new T.Color(h);return [c.r,c.g,c.b,1]})
 const confettis=(p,y,n)=>{if(!riche||typeof braises.grain!=='function')return;for(let i=0;i<n;i++){const w=i*2.4,v=.6+hasard9(1.3);braises.grain(11,p.x+.1*sin(w),y,p.z+.1*cos(w),sin(w)*v,1.1+hasard9(1.6),cos(w)*v,1.7+hasard9(.7),.020+hasard9(.012),fete9[i%6])}}
 D.confettis=confettis
 function choses(d){
  const A9=props.anneau;if(A9?.visible&&S.anneau)poserLe(A9,S.anneau,d);const m=props.bougies
  if(m?.visible){m.k=min(1,(m.k||0)+d*3);m.scale.setScalar(max(.001,ease(m.k)));for(let j=0;j<3;j++)if(m.feux[j])m.feux[j]=min(1,m.feux[j]+d*2.4);if(S.etat==='joue'&&S.tour!=='bougies')m.reste=min(m.reste??9,.01);if(!(S.etat==='joue'&&S.tour==='bougies')&&(m.reste=(m.reste??9)-d)<0){m.visible=false;m.reste=9;if(flammes)flammes.visible=false;poudre({x:m.position.x,y:m.position.y,z:m.position.z},5)}else if(S.etat==='joue'&&S.tour==='bougies')m.reste=9
   if(flammes&&m.visible){flammes.visible=true;const P=flammes.geometry.attributes.position,Q=flammes.geometry.attributes.coin,c=teinte(S.q);flammes.material.uniforms.uC.value.set(c[0],c[1]*.9,c[2]);for(let i=0;i<3;i++){const v=bougie(i,VA9),f=m.feux[i],k=f?ease(f)*(1+.5*sin(PI*min(1,f))):0;for(let j=0;j<4;j++){P.setXYZ(i*4+j,v.x,v.y,v.z);Q.setXYZW(i*4+j,[-1,1,1,-1][j]*.066,[-.018,-.018,.155,.155][j],i*.37,k)}}P.needsUpdate=Q.needsUpdate=true}}
  for(let i=tir.length-1;i>=0;i--){const o=tir[i];o.t+=d/.30;const u=min(1,o.t);if(riche)for(let j=0;j<2;j++){const w=min(1,u+j*.05);braises.grain(4,mix(o.a[0],o.b[0],w),mix(o.a[1],o.b[1],w)+.05*sin(PI*w),mix(o.a[2],o.b[2],w),(o.b[0]-o.a[0])*1.2,.15,(o.b[2]-o.a[2])*1.2,.22,.050,teinte(o.q))}if(u>=1){allumer(o.j);tir.splice(i,1)}}
  if(anneauFeu?.visible){const o=anneauFeu.o,U9=anneauFeu.material.uniforms;o.t+=d;const e=1-Math.exp(-o.t*2.3),l=.12+1.05*e;anneauFeu.position.set(o.x-sin(o.h)*l,o.y+.10*e+.10*o.t,o.z-cos(o.h)*l);anneauFeu.rotation.set(0,o.h,0);U9.uT.value=o.t;U9.uR.value=.05+.47*(1-Math.exp(-o.t*2.6));U9.uF.value=min(1,.35+o.t*2.2)*(1-ease((o.t-2.1)/.6))
   // des étincelles s'en détachent et montent
   if((o.g+=d*34)>1&&o.t<2.3){o.g%=1;const w=hasard9(tau),R0=U9.uR.value,x=cos(w)*R0,y=sin(w)*R0;braises.grain(2,anneauFeu.position.x+cos(o.h)*x,anneauFeu.position.y+y,anneauFeu.position.z-sin(o.h)*x,cos(o.h)*x*.5+hasard9(.3)-.15,.55+hasard9(.75),-sin(o.h)*x*.5+hasard9(.3)-.15,.55+hasard9(.6),.010+hasard9(.008),teinte(o.q))}
   if(o.t>1.9&&!o.fin){o.fin=1;const R0=U9.uR.value,c=teinte(o.q);for(let i=0;i<22;i++){const w=i*tau/22,x=cos(w)*R0,y=sin(w)*R0;braises.grain(2,anneauFeu.position.x+cos(o.h)*x,anneauFeu.position.y+y,anneauFeu.position.z-sin(o.h)*x,cos(o.h)*x*1.3,y*1.3+.5,-sin(o.h)*x*1.3,.8+hasard9(.5),.016,c)}}if(o.t>2.75)anneauFeu.visible=false
   const N9=anneauFeu.nappe,p9=anneauFeu.position;N9.visible=anneauFeu.visible;if(N9.visible){const [gx,gz]=groundTilt(p9.x,p9.z);N9.position.set(p9.x,level(p9.x,p9.z)+.03,p9.z);N9.rotation.set(gx,0,gz);N9.scale.setScalar(.4+1.5*min(1,U9.uR.value/.45))}}
 }
 // ---- Les petits signes au-dessus des têtes : un cœur, une note, un point d'interrogation ---------------------------------------------------------------------------
 let lettres=null
 const forme=k=>{
  const P=[],I=[],K=[],ajoute=(L,c,z,e=1)=>{const o=P.length/3,q=new T.Color(c);let x=0,y=0;for(const [u,v] of L){x+=u;y+=v}x/=L.length;y/=L.length;P.push(x,y,z);K.push(q.r,q.g,q.b);for(const [u,v] of L){const l=hypot(u-x,v-y)||1;P.push(u+(u-x)/l*(e-1),v+(v-y)/l*(e-1),z);K.push(q.r,q.g,q.b)}for(let i=0;i<L.length;i++)I.push(o,o+1+i,o+1+(i+1)%L.length)},N9=0x2c1510
  const coeur=s=>Array.from({length:26},(_,i)=>{const w=tau*i/26;return [s*.60*Math.pow(sin(w),3),s*(.50*cos(w)-.19*cos(2*w)-.075*cos(3*w)-.035*cos(4*w)+.03)]}),rond=(x,y,r,e=1,w0=0,w1=tau,n=16)=>Array.from({length:n},(_,i)=>{const w=mix(w0,w1,i/n);return [x+r*cos(w),y+r*e*sin(w)]}),rect=(x0,y0,x1,y1)=>[[x0,y0],[x1,y0],[x1,y1],[x0,y1]]
  if(k==='coeur'){ajoute(coeur(1),N9,0,1.12);ajoute(coeur(1),0xe8384c,.01);ajoute(rond(-.26,.20,.11,.8),0xffc2ca,.02)}
  else if(k==='note'){for(const [z,e,c] of [[0,1.11,N9],[.01,1,0xffcf4a]]){ajoute(rond(-.22,-.36,.20,.78),c,z,e);ajoute(rect(-.08,-.36,.03,.48),c,z+.001,e);ajoute([[-.08,.48],[.03,.48],[.34,.22],[.34,.02],[.03,.24]],c,z+.002,e)}}
  else{for(const [z,e,c] of [[0,1.11,N9],[.01,1,0xffe9a8]]){const A9=[];for(let i=0;i<=12;i++){const w=PI*(1.0-1.25*i/12);A9.push([.27*cos(w),.24+.27*sin(w)])}for(let i=0;i<12;i++){const p=A9[i],q=A9[i+1],l=hypot(q[0]-p[0],q[1]-p[1])||1,nx=-(q[1]-p[1])/l*.085,ny=(q[0]-p[0])/l*.085;ajoute([[p[0]+nx,p[1]+ny],[q[0]+nx,q[1]+ny],[q[0]-nx,q[1]-ny],[p[0]-nx,p[1]-ny]],c,z+.0005*i,e)}ajoute(rect(-.085,-.24,.085,.06),c,z+.01,e);ajoute(rond(0,-.44,.11),c,z+.01,e)}}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('color',new T.Float32BufferAttribute(K,3));g.setIndex(I);return g}
 const signe=D.signe=(k,q,dx=0)=>{if(!riche)return;lettres??={};let L=lettres[k];if(!L){const m=new T.InstancedMesh(forme(k),new T.MeshBasicMaterial({vertexColors:true,transparent:true,side:T.DoubleSide,fog:false,depthWrite:false}),6);m.frustumCulled=false;m.renderOrder=6;m.count=0;m.visible=false;world.add(m);L=lettres[k]={m,L:[]}}const v=os(q.bete,['tete'],VA9)||VA9.set(q.x,q.y+.6,q.z);L.L.push({x:v.x+dx*cos(yaw),y:v.y+.24,z:v.z-dx*sin(yaw),t:0,g:.118,s:L.L.length%2?1:-1});if(L.L.length>6)L.L.shift()}
 const penser=c=>{signe('?',S.q);S.q.bete?.dire('penche')},zo=new T.Object3D()
 const voler=d=>{if(!lettres)return;for(const k in lettres){const {m,L}=lettres[k];if(!L.length){m.visible=false;continue}for(let i=L.length-1;i>=0;i--)if((L[i].t+=d)>1.6)L.splice(i,1);m.visible=L.length>0;m.count=L.length;L.forEach((z,i)=>{const u=z.t/1.6,g=z.g*ease(min(1,u*6))*(1+.25*sin(PI*min(1,u*4)))*(1-ease((u-.72)/.28));zo.position.set(z.x+.05*sin(z.t*4)*z.s,z.y+.42*ease(u*.9),z.z);zo.quaternion.copy(camera.quaternion);zo.rotateZ(.16*sin(z.t*3.4)*z.s);zo.scale.setScalar(max(.001,g));zo.updateMatrix();m.setMatrixAt(i,zo.matrix)});if(L.length)m.instanceMatrix.needsUpdate=true}}
 {const e0=M.effets;M.effets=d=>{e0(d);voler(d)}}
 // ---- Les gestes du chevalier : ceux-là ne sont pas sur la roue --------------------------------------------------------------------------------------------------------
 const but=V(),mainA=(o,i,x,y,z,k)=>{but.set(x,y,z);a.body.updateWorldMatrix(true,false);a.body.worldToLocal(but);const f=i?1:-1,dx=but.x-f*.435,dy=but.y-.47,dz=but.z,L=hypot(dx,dy,dz),m=min(1,.80/max(L,.01));vers(i?o.b:o.a,f*.435+dx*m,.47+dy*m,dz*m,k);o[i?'vb':'va']=k}
 const suis=(o,k,haut=0)=>{const q=bete();if(!q)return;o.ty=clamp(angleDiff(angle(a,q),a.h),-1.05,1.05)*k;const p=atan2(q.y+.42-(a.floor+1.40),max(.4,hypot(q.x-a.x,q.z-a.z)));o.tx=clamp(p*.62-o.rx*.5+haut,-.62,.34)*k},campe=(o,k,e=.27)=>{for(const i of [0,1]){const f=i?1:-1;glissePied(o,i,f*e,f*.03+(i?.05:-.03),k,0,-.14*f,.03)}},genoux=(o,k,h=0)=>{vers(o.a,-.30,-.04+h,-.44,k);vers(o.b,.30,-.04+h,-.44,k);if(k>.3){o.ca=[-1,.15,.25];o.cb=[1,.15,.25]}}
 Object.assign(M.liste,{
  veille12:{nom:'Attendre',T:0,fait(o,x){const k=ease(x/.45),r=sin(x*1.7);o.bas=(.135-.006*r)*k;o.rx=(-.23+.012*r)*k;o.pz=.05*k;genoux(o,k);campe(o,k);suis(o,k);o.tz=.09*sin(x*.6)*k},mine:()=>'sourire'},
  ordre12:{nom:'Demander',T:1.5,fait(o,x){const k=fen(x,.04,.24,1.1,1.45),j=pic(x,.34,.60)+pic(x,.62,.88);genoux(o,1);vers(o.b,.26,.50+.10*j,-.66-.03*j,k);if(k>.3)o.cb=[1,-.5,.1];o.bas=.135-.03*j;o.rx=-.20+.05*k;o.pz=.05;campe(o,1);suis(o,1,.05*k)},bruit(p,x,une){une('h',.34,()=>Z.dit('hein12',p,{g:.30,v:1.12}))},mine:()=>'sourire'},
  bas12:{nom:'Assis',T:2.4,fait(o,x){const k=fen(x,.02,.20,1.7,2.2),j=ease((x-.36)/.26);genoux(o,1);vers(o.b,.24,mix(.78,.04,j),-.64,k);if(k>.3)o.cb=[1,-.4,.2];o.bas=.10+.16*j*k;o.rx=-.14-.16*j*k;o.pz=.05;campe(o,1);suis(o,1)},mine:()=>'sourire'},
  tends12:{nom:'La patte',T:0,elan:{y:0,t:-9,v:0},fait(o,x){const k=ease(x/.5),q=bete(),B=q?.bete,bas=B?.oiseau?1:0;o.bas=(.315+.055*bas)*k;o.rx=-(.36+.16*bas)*k;o.pz=(.10-.03*bas)*k;genoux(o,k,.02);campe(o,k,.30);suis(o,k,.06);const v=x>.95&&os(B,['patteG','piedG'],VA9);if(v){const E=this.elan,d=t-E.t;if(d>0){E.v=d<.1?mix(E.v,(v.y-E.y)/d,.55):0;E.y=v.y;E.t=t}mainA(o,0,v.x,v.y-.035+clamp(E.v,-2,2)*.060,v.z,ease((x-.7)/.4))}else{const s=q?q.h:a.h+PI;mainA(o,0,(q?q.x:a.x)-sin(s)*.30,a.floor+.34,(q?q.z:a.z)-cos(s)*.30,ease((x-.2)/.4))}o.ca=[-1,-.3,.2];const w=B?.geste==='patte12'?B.secoue12||0:0;o.rz-=.075*w;o.ry+=.05*w;o.py+=.012*w;o.tx+=.13*w;o.tz+=.05*w},mine:()=>'rire'},
  rond12:{nom:'Tourne',T:2.5,fait(o,x){const k=fen(x,.05,.25,1.9,2.4),w=tau*1.25*(x-.2);genoux(o,1);vers(o.b,.26+.15*cos(w),.40,-.66+.15*sin(w),k);if(k>.3)o.cb=[1,-.2,.2];o.bas=.13+.02*sin(w);o.rx=-.20;o.pz=.05;o.px=.03*cos(w)*k;campe(o,1);suis(o,.8)},mine:()=>'rire'},
  // Ah ! Je me meurs. La main au front, il vacille, et regarde si l'autre suit.
  meurs12:{nom:'Faire le mort',T:2.9,fait(o,x){const k=fen(x,.04,.34,1.7,2.3),v=sin(x*5.2)*pic(x,.3,1.8);vers(o.b,.12,.90,-.50,k);if(k>.3)o.cb=[1,.1,.1];vers(o.a,-.80,.30+.10*v,.05,k);o.rx=.20*k;o.rz=.12*v;o.px=.08*v;o.tx=.20*k;o.tz=.16*v+.10*k;o.bas=.05*k+.06*pic(x,1.5,2.4);campe(o,1)},bruit(p,x,une){une('h',.3,()=>Z.dit('hein12',p,{g:.42,v:.80}))},mine:()=>'aie'},
  penche12:{nom:'Regarder de près',T:3.7,fait(o,x){const k=fen(x,.05,.6,3.0,3.6),p=pic(x,1.5,1.9)+pic(x,2.0,2.4);genoux(o,1,.02);o.bas=.16+.12*k;o.rx=-.22-.28*k;o.pz=.05+.08*k;campe(o,1);suis(o,1,.04);o.tz=.20*sin(x*1.6)*k;const q=bete();if(q)mainA(o,0,q.x,q.y+.40+.05*p,q.z,ease((x-1.2)/.3)*(1-ease((x-2.6)/.4)));o.ca=[-1,-.3,.1]},mine:()=>'surpris'},
  joie12:{nom:'Bravo',T:1.8,fait(o,x){const k=fen(x,.10,.30,1.30,1.72),e=bond(x,.24,.40,.17)+bond(x,.72,.36,.11);o.haut=e;o.bas=.10*pic(x,0,.26)+.12*ecrase(x,.64)+.08*ecrase(x,1.08);vers(o.a,-.79,1.01,-.17,k);vers(o.b,.79,1.01,-.17,k);o.ca=[-1,-.7,.1];o.cb=[1,-.7,.1];o.rx=.10*k;o.tx=.10*k;for(const i of [0,1])pied(o,i,(i?1:-1)*.26,.6*e,(i?1:-1)*.04,-1.6*e);o.vif=1.7},bruit(p,x,une){une('c',.26,()=>Z.dit('cri12',p,{g:.34,v:1.18}));une('p',.64,()=>Z.dit('pietine12',p,{g:.26}))},mine:()=>'rire'},
  // Il tient l'anneau à bout de bras, bien droit, et ne bouge plus d'un cil.
  anneau12:{nom:'Tenir l’anneau',T:0,fait(o,x){const O=S?.anneau,k=ease(x/.55),c=O?.coup||0;o.bas=.06*k;o.rx=-.05*k;o.rz=.05*k;if(O)mainA(o,0,O.px,a.floor+O.py+.012*c*sin(t*13),O.pz,k);if(k>.3)o.ca=[-1,-.5,.1];const v=S&&S.s<.2?ease((.2-S.s)/.5):0;vers(o.b,.40,-.02,-.20,k);vers(o.b,.62,1.02,-.22,v*(1-ease((x-4.7)/.5)));if(v>.3)o.cb=[1,-.3,.1];o.px=.03*c*sin(t*12);campe(o,k,.28);suis(o,k,.10)},mine:()=>S&&S.s<.2?'rire':'calme'},
  // Il frappe dans ses mains, en mesure, et se dandine avec lui.
  tape12:{nom:'Marquer la mesure',T:0,fait(o,x){const b=D.b,k=ease(x/.4),f=.5+.5*cos(tau*b),s=sin(PI*b),l=abs(s);vers(o.a,-(.10+.16*(1-f)),.52,-.62,k);vers(o.b,.10+.16*(1-f),.52,-.62,k);o.ca=[-1,-.4,.1];o.cb=[1,-.4,.1];o.bas=.03+.07*(1-l);o.px=.10*s*k;o.rz=-.10*s*k;o.tz=.13*s*k;o.rx=-.04-.03*f;o.ry=.08*s;suis(o,.7,.05);o.tz=.12*s;for(const i of [0,1]){const g=i?1:-1,u=max(0,-g*s);pied(o,i,g*.25,.13*u,g*.03,-.5*u,-.10*g)}o.vif=1.8},bruit(p,x,une){const n=floor(D.b);if(n>0&&n<40)une('t'+n,x,()=>Z.dit('gant12',p,{g:.26,v:.96+.05*(n%2)}))},mine:()=>'rire'},
  epaule12:{nom:'Monte',T:0,fait(o,x){const k=fen(x,.04,.24,.88,1.12),p=pic(x,.24,.46)+pic(x,.46,.68),r=ecrase(x,1.44,.16),la=ease((x-1.1)/.4);vers(o.b,-.24,.62-.08*p,-.24,k);if(k>.3)o.cb=[1,-.2,-.2];o.bas=.10*k+.12*r;o.rz=.09*k+.05*la;o.rx=-.05*k;o.tz=-.10*la;o.ty=.42*la*(1-ease((x-3.4)/.5));o.tx=.05*la;vers(o.b,-.16,.56,-.40,la*(1-ease((x-3.6)/.5)));if(la>.3)o.cb=[1,-.4,0];campe(o,1)},bruit(p,x,une){une('t',.42,()=>Z.dit('gant12',p,{g:.26,v:1.05}));une('u',.64,()=>Z.dit('gant12',p,{g:.26,v:1.1}));une('r',1.46,()=>Z.dit('bord12',p,{g:.2}))},mine:x=>x>1.4?'rire':'sourire'},
  // Il a quelqu'un sur l'épaule : il se tient droit, et lui jette un coup d'œil de temps en temps.
  porteur12:{nom:'Porter',T:0,fait(o,x){const k=ease(x/.5),r=sin(x*1.6),c=x%7,v=fen(c,1.2,1.6,3.4,3.9);o.bas=(.02-.008*r)*k;o.rx=(.03+.012*r)*k;vers(o.a,-.50,.02,-.12,k);vers(o.b,.48,.05,-.12,k);if(k>.3)o.cb=[1,.05,.42];o.ty=.50*v*k;o.tx=.06*v*k;o.tz=-.06*k+.10*v;o.rz=.04*k;campe(o,k,.25)},mine:()=>'sourire'},
  // Les mains en porte-voix : il gonfle, il souffle. Comme ça !
  souffle12:{nom:'Souffler',T:5.6,fait(o,x){const k=fen(x,.05,.30,1.55,1.9),i=fen(x,.15,.62,.80,.95),s=fen(x,.90,1.05,1.40,1.6),w=ease((x-2.2)/.4)*(1-ease((x-5)/.5));vers(o.a,-.20,.80,-.56,k);vers(o.b,.20,.80,-.56,k);if(k>.3){o.ca=[-1,-.4,.1];o.cb=[1,-.4,.1]}o.rx=.14*i-.20*s;o.tx=.12*i-.06*s+.10*w;o.py=.04*i;o.pz=-.05*s;o.bas=.04+.05*s;vers(o.a,-.60,.62,-.42,w);vers(o.b,.60,.62,-.42,w);if(w>.3){o.ca=[-.6,-1,.2];o.cb=[.6,-1,.2]}campe(o,1);const F9=anneauFeu?.visible?anneauFeu.position:null;o.ty=F9?clamp(angleDiff(angle(a,F9),a.h),-1,1)*w:0},bruit(p,x,une){une('s',.95,()=>foley(1500,2600,.35,.05))},mine:x=>x>2?'surpris':'sourire'},
  compte12:{nom:'Montrer les bougies',T:0,fait(o,x){const i=clamp(floor((x-1.0)/1.55),0,2),u=(x-1.0)-i*1.55,k=ease((x-.5)/.3)*(1-ease((x-5.7)/.4)),v=bougie(i,VB9),j=pic(u,.05,.35);genoux(o,1);o.bas=.27;o.rx=-.28;o.pz=.07;campe(o,1,.29);if(v){mainA(o,1,v.x-(v.x-a.x)*.34,v.y+.05-.05*j,v.z-(v.z-a.z)*.34,k);o.ty=clamp(angleDiff(angle(a,v),a.h),-.8,.8);o.tx=-.10}o.cb=[1,-.3,.2]},mine:x=>x>2.4?'rire':'surpris'},
  boucle12:{nom:'Un looping',T:3.6,fait(o,x){const k=fen(x,.04,.26,2.9,3.4),w=tau*clamp((x-.3)/.9)*2-PI/2;vers(o.b,.42+.22*cos(w),.86+.32*sin(w),-.30,k);o.cb=[1,-.4,.1];o.px=.05*cos(w)*k;o.rx=.10*k;campe(o,1);const q=bete();if(q){o.ty=clamp(angleDiff(angle(a,q),a.h),-1,1)*.9;o.tx=clamp(atan2(q.y+.3-(a.floor+1.4),max(.5,hypot(q.x-a.x,q.z-a.z)))*.6,-.4,.45)}},mine:()=>'rire'},
  // La main sur la tête, puis le long du cou. Tout doucement.
  caresse12:{nom:'Caresser',T:4.2,fait(o,x){const k=ease(x/.5)*(1-ease((x-3.7)/.45)),q=bete(),i9=!S&&q&&(q.x-a.x)*cos(a.h)-(q.z-a.z)*sin(a.h)>.12?1:0,v=os(q?.bete,['tete'],VA9),c=.5-.5*cos((x-.6)*3.9);o.bas=.325*k;o.rx=-.40*k;o.pz=.11*k;genoux(o,1,.02*k);campe(o,1,.30);suis(o,1,.08);o.tz=.16*k+.05*sin(x*2)*k;if(v){const h=q.h,l=.075+.15*c;mainA(o,i9,v.x+sin(h)*l,v.y+.180-.05*c*c,v.z+cos(h)*l,ease((x-.35)/.45)*(1-ease((x-3.6)/.4)))}if(k>.3)o[i9?'cb':'ca']=[i9?1:-1,-.2,.1]},mine:()=>'sourire'},
  // Un genou qui plie, les deux mains au collier : il épingle la cocarde, recule un peu la tête, et regarde l'effet.
  epingle12:{nom:'Épingler',T:2.7,fait(o,x){const k=ease(x/.5)*(1-ease((x-2.2)/.45)),q=bete(),v=os(q?.bete,['cou','tete'],VA9),j=pic(x,1.05,1.5),l=ease((x-1.5)/.3)*k;o.bas=.32*k;o.rx=-.36*k+.10*l;o.pz=.10*k;genoux(o,1,.02*k);campe(o,1,.30);suis(o,1,.05);o.tz=.16*l;o.tx+=.10*l;if(v){const h=q.h,m=ease((x-.35)/.45)*(1-ease((x-1.95)/.4));for(const i of [0,1]){const s=i?1:-1;mainA(o,i,v.x-sin(h)*(.19+.05*j)+cos(h)*s*.075,v.y-.03-.02*j,v.z-cos(h)*(.19+.05*j)-sin(h)*s*.075,m)}}o.ca=[-1,-.5,.1];o.cb=[1,-.5,.1]},mine:x=>x>1.5?'rire':'sourire'},
  lance12:{nom:'Lancer',T:1.3,fait(o,x){const k=fen(x,0,.10,.95,1.25),a9=fen(x,0,.18,.20,.34),j=ease((x-.22)/.16);genoux(o,1);vers(o.b,.52,-.12,.26,k*(1-j));vers(o.b,.30,.46,-.74,k*j);o.ry=-.16*a9+.18*j*k;o.bas=.13+.04*a9;o.rx=-.20;o.pz=.05;campe(o,1);suis(o,1)},bruit(p,x,une){une('l',.30,()=>foley(900,300,.10,.06))},mine:()=>'sourire'}})
 for(const k of ['meurs12','souffle12'])M.liste[k].touche=1 // la main se pose vraiment sur le heaume
 // Le chien ne monte pas sur l'épaule : on s'accroupit, on ouvre les bras.
 {const F0=M.liste.epaule12.fait;M.liste.epaule12.fait=(o,x,X9)=>{if(bete()?.kind!=='chien'){F0(o,x,X9);return}
  const l=leve12(x),p=ease((x-.55)/.5)*(1-ease((x-6.05)/.4)),s=sin(x*2.1)*l,t9=ease((x-.80)/.35)*(1-ease((x-6.0)/.25)),q=bete(),v=os(q?.bete,['tronc'],VA9),w=os(q?.bete,['bassin'],VB9);o.bas=(.34*(1-l)+.03)*p+.03*pic(x,LEVE+.7,LEVE+1.1);o.rx=(-.30*(1-l)+.09*l)*p+.012*s;o.pz=(.10*(1-l)-.035*l)*p;o.rz=.035*s;o.px=.03*s;genoux(o,ease(x/.4)*(1-t9));campe(o,1,.29)
  if(v&&w&&t9>.01){const c=cos(q.h),n=sin(q.h);const [[d1,h1],[d0,h0]]=D.bras.mains;mainA(o,1,v.x-c*d1-n*.04,v.y+h1+.015*s,v.z+n*d1-c*.04,t9);mainA(o,0,w.x-c*d0+n*.02,w.y+h0,w.z+n*d0+c*.02,t9)}
  o.ca=[-1,-.35,.05];o.cb=[1,-.35,.05];suis(o,1-l,.05);o.ty+=-.20*l+.05*s;o.tz=-.13*l+.03*s;o.tx+=.05*l};M.liste.epaule12.mine=x=>bete()?.kind==='chien'?x>1.4&&x<5.4?'rire':'sourire':x>1.4?'rire':'sourire'}
 // ---- Le trait du pouce ---------------------------------------------------------------------------------------------------------------------------------------------------
 // L : [x,y,t] en points d'écran et en secondes. Rend 'bas','haut','cote','rond','ronds','arc','zigzag','touche', ou rien.
 D.lire=L=>{
  if(L.length<2)return 'touche';let long=0,tour=0,rev=0,x0=1e9,x1=-1e9,y0=1e9,y1=-1e9,pa=null;const G=[L[0]];for(const p of L){x0=min(x0,p[0]);x1=max(x1,p[0]);y0=min(y0,p[1]);y1=max(y1,p[1])}const w=x1-x0,h=y1-y0,D9=hypot(w,h);if(D9<16)return 'touche';if(D9<38)return null
  const lisse=L.map((p,i)=>i&&i<L.length-1?[(L[i-1][0]+2*p[0]+L[i+1][0])/4,(L[i-1][1]+2*p[1]+L[i+1][1])/4]:p);for(const p of lisse){const q=G[G.length-1];if(hypot(p[0]-q[0],p[1]-q[1])>max(6,D9*.055))G.push(p)}
  // Un demi-tour sec n'est pas un bout de cercle : il compte pour le zigzag, pas pour le rond.
  for(let i=1;i<G.length;i++){const dx=G[i][0]-G[i-1][0],dy=G[i][1]-G[i-1][1],k=atan2(dy,dx);long+=hypot(dx,dy);if(pa!==null){const e=angleDiff(k,pa);if(abs(e)<1.9)tour+=e}pa=k}
  for(const [j,E9] of [[0,w],[1,h]]){let sens=0,ax=L[0][j],n=0;for(const p of G){const e=p[j]-ax;if(sens===0){if(abs(e)>E9*.18){sens=Math.sign(e);ax=p[j]}}else if(e*sens>0)ax=p[j];else if(abs(e)>E9*.30){sens=-sens;n++;ax=p[j]}}if(E9>max(30,D9*.22))rev=max(rev,n)} // on compte les allers-retours, couchés ou debout : un W se lit comme un Z
  const A=L[0],B=L[L.length-1],dx=B[0]-A[0],dy=B[1]-A[1],net=hypot(dx,dy);if(abs(tour)>9.6&&min(w,h)>D9*.24)return 'ronds';if(abs(tour)>4.3&&min(w,h)>D9*.24)return 'rond';if(rev>=2&&abs(tour)<4.6)return 'zigzag'
  if(w>50&&abs(dy)<w*.45&&net>w*.55){const base=G.map(p=>p[1]-(A[1]+dy*(p[0]-A[0])/(dx||1))),c=min(...base);if(-c>w*.20&&-c>max(...base)*1.8)return 'arc'}
  if(net<long*.62)return null;return abs(dy)>abs(dx)*1.25?(dy>0?'bas':'haut'):abs(dx)>abs(dy)*1.1?'cote':null}
 const parTrace=c=>S&&D.pour(S.kind).find(n=>T9[n].trace===c)||null
 D.tracer=c=>{if(!S||!c)return false;const n=parTrace(c);if(!n){if(c==='touche')S.q.bete?.dire(dragon(S.kind)?'penche':'penche');else{mot(X.nom(S.kind)+' ne connaît pas ce geste-là.');penser('?')}return false}return D.demander(n)}
 const bout=V();function surBete(x,y){const q=S?.q;if(!q)return false;bout.set(q.g.position.x,q.g.position.y+.42*q.g.scale.x,q.g.position.z);const L=bout.distanceTo(camera.position);bout.project(camera);const X9=(bout.x*.5+.5)*innerWidth,Y9=(.5-bout.y*.5)*innerHeight,r=.50*q.g.scale.x*innerHeight/(L*.911);return bout.z<1&&hypot((x-X9)*.95,y-Y9)<max(46,r)}
 let doigt=null,L9=[],frotte=0,coups=0,quand=-9,tenu=0,surElle=false
 const poseDoigt=(id,x,y)=>{doigt=id;L9=[[x,y,t]];surElle=surBete(x,y);frotte=0;tenu=t;trait(L9)}
 const bougeDoigt=(x,y)=>{const p=L9[L9.length-1],l=hypot(x-p[0],y-p[1]);if(l<2)return;L9.push([x,y,t]);if(L9.length>240)L9.shift();if(surElle&&S.etat!=='mode'&&surBete(x,y)){frotte+=l;if(frotte>max(150,innerHeight*.26)&&D.caresser()){frotte=-1e6;L9=[];trait([])}}else surElle=surElle&&frotte>30;trait(L9)}
 const leveDoigt=()=>{if(S?.etat==='mode'){const L=L9;doigt=null;trait([],1);L9=[];coups=0;tenu=0;S.mode.trait?.(L);return}const c=L9.length?D.lire(L9):null;doigt=null;trait([],1);if(frotte<-1e5||tenu<0){tenu=0;return}if(c==='touche'){if(t-quand>.55)coups=0;coups++;quand=t;return}coups=0;if(surElle&&frotte>60){D.caresser();return}if(c)D.tracer(c);else if(L9.length>3){penser('?')}}
 // Les petits coups se comptent ; le doigt qui reste posé sans bouger appelle le feu.
 const guetter=()=>{if(!S||S.etat==='mode')return;if(doigt!==null&&tenu>0&&L9.length&&t-tenu>.80){const A=L9[0],loin=L9.reduce((m,p)=>max(m,hypot(p[0]-A[0],p[1]-A[1])),0);if(loin<18){tenu=-1;L9=[];trait([]);if(dragon(S.kind))D.tracer('long')}}
  if(coups&&doigt===null&&t-quand>.38){const n=coups;coups=0;if(n>=3&&parTrace('trois'))D.tracer('trois');else if(n>=2)D.tracer('deux');else if(surElle)D.caresser();else D.tracer('touche')}}
 {const p0=pas;pas=function(d){p0(d);guetter()}}
 // ---- L'écran ------------------------------------------------------------------------------------------------------------------------------------------------------------------
 // Dessin du trait à faire, dans un carré de 48 : le même signe sert au bouton et au doigt fantôme.
 const dessin={bas:'M24 8V35',cote:'M8 24H36',haut:'M24 40V13',rond:'M35 14A15 15 0 1 0 38.500 26',deux:'',trois:'',jet:'M8 38C12 18 25 10 38 12',arc:'M8 35C10 7 36 7 39 32',zigzag:'M6 15L15 34 24 15 33 34 42 15',long:'',ronds:'M38 14A17 17 0 1 0 40.500 26M31 18A8.500 8.500 0 1 0 32.500 26'},pointes={jet:'M30.500 4.500l8.500 7.500-8 8.500',bas:'M15 27l9 11 9-11',cote:'M29 15l11 9-11 9',haut:'M15 21l9-11 9 11',rond:'M26 13.500l10 1.500 1.500-10.500',arc:'M31 25l8.500 9 5-11',ronds:'M29 13l10 2 1-10.500',zigzag:'',deux:'',trois:'',long:''}
 const signeDe=n=>{const c=T9[n].trace,pts=c==='deux'?[17,31]:c==='trois'?[10.500,24,37.500]:c==='long'?[24]:[];return `<svg viewBox="0 0 48 48" aria-hidden="true">${pts.map(x=>`<circle class="plein12k" cx="${x}" cy="24" r="4.800"/>`).join('')}${c==='long'?'<circle cx="24" cy="24" r="13"/>':''}${dessin[c]?`<path d="${dessin[c]}${pointes[c]}"/>`:''}</svg>`}
 let U=null,TR=null,FA=null,motT=''
 function bati(){
  if(!dom)return;if(!U){
   U=make('div','');U.id='dresse12';const h=make('div','tete12k'),n=make('b',''),c=make('span','coeurs12k'),m=make('p','mot12');for(let i=0;i<5;i++)c.append(make('i',''));h.append(n,c,m);const T1=make('div','tours12'),K=make('div','aides12');U.append(h,T1,K);Object.assign(U,{n,c,m,T1,K});U.addEventListener('pointerdown',e=>{if(e.target.closest('button'))e.stopPropagation()});document.body.append(U)
   const bouton=(cle,ico,nom,f)=>{const b=make('button','aide12');b.type='button';b.dataset.k=cle;let i;if(ico==='croix'){b.classList.add('fin12');i=make('i','rond12');i.innerHTML='<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M14 14L34 34M34 14L14 34"/></svg>'}else i=make('i','ico12 i-'+ico);const s=make('span','',nom);b.append(i,s);b.onclick=f;K.append(b);return b}
   U.car=bouton('caresse','patte','Caresse',()=>D.caresser());U.fri=bouton('friandise','friandise','Friandise',()=>D.friandise());U.com=make('em','');U.fri.append(U.com);for(const o of D.extra)U['x-'+o.cle]=bouton(o.cle,o.ico,o.nom,o.fait);U.car9=bouton('carnet','coeur','Carnet',()=>D.carnet());U.fin=bouton('fin','croix','Terminer',()=>D.fermer());U.fin.classList.add('fermer')
   const NS='http://www.w3.org/2000/svg';TR=document.createElementNS(NS,'svg');TR.id='trait12';TR.setAttribute('aria-hidden','true');for(const k of ['ombre12','or12b']){const p=document.createElementNS(NS,'path');p.setAttribute('class',k);TR.append(p)}FA=make('div','');FA.id='fantome12';FA.hidden=true;document.body.append(TR,FA)}
  U.hidden=false;rangTours()}
 let autreRang=false
 const rangTours=D.rangTours=()=>{autreRang=false;if(!U||!S)return;const k=S.kind;U.T1.replaceChildren(...D.pour(k).map((n,i)=>{const b=make('button','tour12');b.type='button';b.dataset.t=n;const d=make('span','rond12');d.innerHTML=signeDe(n);const s=make('small','',D.nomDe(n,k)),p=make('span','points12k');b.append(d,p,s);b.onclick=()=>{if(!X.de(k).su.includes(n)&&X.coeurs(k)>=T9[n].coeur)fantome(n);D.demander(n)};return b}))}
 // Un autre rang de boutons, le temps d'un jeu : [{cle,nom,ico,fait,on}].
 D.rang=L=>{autreRang=true;if(!U||!S)return;U.T1.replaceChildren(...L.map(o=>{const b=make('button','tour12 jouet12'+(o.on?' su12':''));b.type='button';const r=make('span','rond12');if(o.trait)r.innerHTML='<svg viewBox="0 0 48 48" aria-hidden="true">'+o.trait+'</svg>';else r.append(make('i','ico12 i-'+o.ico));b.append(r,make('span','points12k'),make('small','',o.nom));b.onclick=o.fait;return b}))}
 function peindre(){
  if(!U||!S)return;const k=S.kind,m=X.de(k),c=X.coeurs(k),f=X.part(k);U.n.textContent=X.nom(k);[...U.c.children].forEach((o,i)=>{o.style.setProperty('--p',(i<c?100:i===c?f*100:0).toFixed(0)+'%')});U.c.setAttribute('aria-label',c+' cœurs sur 5');U.com.textContent=purse.friandises;U.fri.classList.toggle('vide12k',!(purse.friandises>0));const occupe=!['attend','rate','fete','mode'].includes(S.etat);U.classList.toggle('occupe12',occupe)
  if(S.etat==='mode')return;for(const b of U.T1.children){const n=b.dataset.t;if(!n)continue;const su=m.su.includes(n),clos=c<T9[n].coeur,N=combien(k);b.classList.toggle('su12',su);b.classList.toggle('clos12',clos);b.classList.toggle('la12',S.tour===n&&occupe);const p=b.children[1];p.textContent=clos?'♥ '+T9[n].coeur:su?'':'';if(!clos&&!su){p.replaceChildren(...Array.from({length:N},(_,i)=>{const o=make('i','');if(i<(m.ess[n]||0))o.className='fait12k';return o}))}b.setAttribute('aria-label',D.nomDe(n,k)+(su?' : il sait le faire':clos?' : à partir de '+T9[n].coeur+' cœurs':' : '+T9[n].dit))}}
 function mot(s){if(S)S.mot=s;if(U&&motT!==s){motT=s;U.m.textContent=s;U.m.classList.remove('neuf12k');void U.m.offsetWidth;U.m.classList.add('neuf12k')}}
 D.mot=mot
 // Un cœur de plus : ça se fête en grand, au milieu de l'image.
 D.annonce=(n,texte)=>{if(!U||!S)return false;if(typeof concours12==='object'&&concours12.en){concours12.apres=texte;return true} // en piste, la cocarde d'abord : le reste se dit en partant
  const o=make('div','annonce12');const c=make('span','coeurs12k grand12k');for(let i=0;i<5;i++){const h=make('i','');h.style.setProperty('--p',(i<n?100:0)+'%');if(i===n-1)h.className='neuf12c';c.append(h)}o.append(c,make('b','',texte));U.append(o);setTimeout(()=>o.remove(),3600);return true}
 // Le trait suit le doigt comme un ruban doré, et s'efface quand on le lâche.
 function trait(L,part=0){if(!TR)return;if(L.length>1){let s='M'+L[0][0].toFixed(0)+' '+L[0][1].toFixed(0);for(let i=1;i<L.length;i++)s+='L'+L[i][0].toFixed(0)+' '+L[i][1].toFixed(0);for(const p of TR.children)p.setAttribute('d',s);TR.classList.remove('part12b');TR.classList.add('la12')}else if(part)TR.classList.add('part12b');else{TR.classList.remove('la12')}}
 // Le doigt fantôme : il montre une fois le geste au milieu de l'image.
 let fantomeT=0;function fantome(n){if(!FA)return;clearTimeout?.(fantomeT);if(!n){FA.hidden=true;return}FA.innerHTML=signeDe(n);FA.hidden=false;FA.classList.remove('vu12');void FA.offsetWidth;FA.classList.add('vu12');fantomeT=setTimeout(()=>{if(FA)FA.hidden=true},1500)}
 if(dom&&typeof document.addEventListener==='function'){
  const mien=e=>S&&e.target===R.domElement
  document.addEventListener('pointerdown',e=>{if(!mien(e)||e.button>0)return;e.preventDefault();e.stopImmediatePropagation();enableAudio();if(doigt!==null)return;poseDoigt(e.pointerId,e.clientX,e.clientY)},{capture:true})
  document.addEventListener('pointermove',e=>{if(!S||e.pointerId!==doigt)return;e.stopImmediatePropagation();for(const p of e.getCoalescedEvents?.()||[e])bougeDoigt(p.clientX,p.clientY)},{capture:true})
  for(const n of ['pointerup','pointercancel'])document.addEventListener(n,e=>{if(e.pointerId!==doigt)return;if(S)e.stopImmediatePropagation();if(!S||n==='pointercancel'){doigt=null;L9=[];trait([]);return}leveDoigt()},{capture:true})
  document.addEventListener('keydown',e=>{
   if($('#menu').open||paused||['INPUT','SELECT','TEXTAREA'].includes(e.target?.tagName)||e.altKey||e.ctrlKey||e.metaKey)return;const k=e.code
   if(!S){if(k==='KeyN'&&!e.repeat&&D.peut()){e.preventDefault();e.stopImmediatePropagation();D.ouvrir()}return}
   const n=/^(Digit|Numpad)(\d)$/.exec(k);if(k==='KeyN'||k==='Escape')D.fermer();else if(n){const L=D.pour(S.kind),i=(+n[2]+9)%10;if(L[i])D.demander(L[i])}else if(k==='KeyC')D.caresser();else if(k==='KeyF')D.friandise();else{const o=D.extra.find(o=>o.touche===k);if(!o)return;o.fait()}
   e.preventDefault();e.stopImmediatePropagation()},{capture:true})}
 // ---- Y entrer : le rond « patte », le bouton d'action devant sa bête, la manette ---------------------------------------------------------------------------------------------
 let rond=null
 if(dom)el('#cityTools',o=>{if(typeof o.append!=='function')return;rond=make('button','');rond.id='patte12';rond.type='button';rond.hidden=true;rond.setAttribute('aria-label','Jouer avec ton compagnon');rond.innerHTML='<svg viewBox="0 0 32 32"><path d="M16 17c-4 0-7 4-7 7 0 2.500 2 3.500 3.700 3 1.200-.300 2-.700 3.300-.700s2.100.400 3.300.700c1.700.500 3.700-.500 3.700-3 0-3-3-7-7-7zM7.500 14.500c-1.500-1.500-1.800-4-.500-4.800s3.200.700 3.600 2.800-1.500 3.600-3.100 2M13 10.500c-1.400-1.500-1.500-5 .300-5.600s3 2.200 2.600 4.300-1.600 2.700-2.900 1.300M24.500 14.500c1.500-1.500 1.800-4 .500-4.800s-3.200.700-3.600 2.800 1.500 3.600 3.100 2M19 10.500c1.400-1.500 1.500-5-.300-5.600s-3 2.200-2.600 4.300 1.600 2.700 2.900 1.300"/></svg>';rond.onclick=()=>{if(!D.ouvrir()&&X.kind())say(a.ride?'Descends d’abord de cheval':X.nom()+' arrive…',1.6)};o.append(rond)})
 {const f0=findAction;findAction=()=>{f0();const q=bete();if(nearShop||nearDoor||talkTo||guestNear||S||!D.peut()||q.quete12||q.epaule12||a.mime12)return;const L=hypot(q.x-a.x,q.z-a.z);if(L<1.9&&L>.4&&abs(angleDiff(angle(a,q),a.h))<.55&&(q.still||0)>.9)nearDoor={id:'dressage12',name:'Jouer avec '+X.nom(),x:here.x,z:here.z,open:()=>D.ouvrir()}}}
 depart.quand(()=>{if(typeof manette!=='object'||D.manette)return;D.manette=1;manette.plans.unshift(()=>S?U:null);const p0=manette.pas;let av=0;manette.pas=(g,d)=>{const b=g.buttons?.[15],v=(typeof b==='number'?b:b?.pressed?1:0)>.5?1:0,neuf=v&&!av;av=v;if(neuf&&!S&&D.peut()&&!$('#menu').open){D.ouvrir();return}p0(g,d)}})
 // ---- Le carnet : ses cœurs, ses tours, ce qu'il porte, ce qu'il a trouvé ----------------------------------------------------------------------------------------------------------
 wares.complice={label:'Complicité',items:{}}
 D.carnet=()=>{const k=X.kind();if(!k)return false;D.fermer();openSheet({id:'carnet12',name:'Le carnet de '+X.nom(k),who:X.nom(k)+' et toi',tabs:['complice'],say:'Tout ce que vous savez faire à deux.',x:here.x,z:here.z,facing:angleDiff(a.h,gateAngle)});return true}
 panes.complice=(body,cta)=>{
  const k=X.kind();cta.hidden=true;if(!k){body.replaceChildren(make('p','','Aucun compagnon pour l’instant. La Ménagerie est au bord de la grande place.'));return}
  const m=X.de(k),c=X.coeurs(k),P=[];body.className='pane complice12';const h=make('div','coeurs12k grand12k');for(let i=0;i<5;i++){const o=make('i','');o.style.setProperty('--p',(i<c?100:i===c?X.part(k)*100:0).toFixed(0)+'%');h.append(o)}P.push(h,make('p','phrase12',c>=5?'Vous vous comprenez sans un mot.':'Encore '+(X.seuils[c+1]-m.p)+' points pour le prochain cœur. Jouer, caresser, apprendre un tour : tout compte, et rien ne se perd.'))
  P.push(make('h3','','Ses tours'));const g=make('div','liste12');g.append(...D.pour(k).map(n=>{const su=m.su.includes(n),b=make('div','ligne12k'+(su?' su12':''));const r=make('span','rond12');r.innerHTML=signeDe(n);b.append(r,make('b','',D.nomDe(n,k)),make('small','',su?majuscule(T9[n].dit):c<T9[n].coeur?'À partir de '+T9[n].coeur+' cœur'+(T9[n].coeur>1?'s':''):majuscule(T9[n].dit)+' · '+(m.ess[n]||0)+' essai'+((m.ess[n]||0)>1?'s':'')+' sur '+combien(k)));return b}));P.push(g)
  P.push(make('h3','','Ce qu’il porte'));const w=make('div','porte12k');w.append(...[...X.ordre,...(X.accessoires.cocarde?['cocarde']:[])].map(n=>{const A9=X.accessoires[n],ouvre=X.ouvert(n,k),on=m.porte===n,b=make('button','ware'+(on?' on':'')+(ouvre?' mine':''));b.type='button';b.disabled=!ouvre;b.append(make('span','',X.nomDe(n,k)),make('small','',on?'Il le porte':ouvre?'Lui mettre':A9.si?'À gagner sur la place':'À '+A9.coeur+' cœurs'));b.onclick=()=>{const y=body.scrollTop;X.porter(k,n);voix9(k);renderSheet();body.scrollTop=y};return b}));P.push(w)
  const nt=min(m.tr,X.tresors.length);P.push(make('h3','','Ce qu’il t’a rapporté · '+nt+' sur '+X.tresors.length));if(!nt)P.push(make('p','phrase12',c<1?'Rien encore. Il lui faut un premier cœur pour partir en chasse.':'Rien encore. Promène-toi en ville : un jour, il reviendra avec quelque chose dans la gueule.'));else{const u=make('ul','tresors12');u.append(...X.tresors.slice(0,nt).map(([n,s])=>{const l=make('li','');l.append(make('b','',n),' : '+s);return l}));P.push(u)}
  body.replaceChildren(...P);$('#sheetNote').textContent='Rien de tout cela n’aide en duel. C’est entre vous.'}
 D.outils={lieu,aller,tenir,regard,os,gueule,mainA:(...x)=>mainA(...x),suis,campe,genoux,poudre,confettis,signe,mot,peindre,fini,une,trait,combien,appris:n=>appris(n),reussi,majuscule,matiere,epaule,petit}
 // ---- Le reste ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------
 const remplir=n=>{if(partie.courante==='visite')return;const v=clamp((purse.friandises||0)+n,0,9);if(v!==purse.friandises){purse.friandises=v;savePurse()}}
 let guet=0,rappel=false
 listeners.push((name,e)=>{
  if(name==='town'&&e.open&&!rappel)later(()=>{if(roam.active&&X.kind()&&!S&&!rappel&&!Object.values(purse.complices).some(m=>m.p>0)&&!sheet&&!speech&&!pastime){rappel=true;say('Touche la patte : '+X.nom()+' veut jouer',4)}},9000)
  if(name==='end'&&bot)remplir(3);if(name==='town'&&e.open)remplir(2);if((name==='round'||name==='town')&&S)D.fermer();if(name==='round'){const q=bete();if(q?.epaule12){q.epaule12=0;q.g.scale.setScalar(1.15)}}
  if(name==='draw'&&rond&&(guet=(guet+1)%15)===0){const on=!!X.kind()&&!sheet;if(rond.hidden===on)rond.hidden=!on}})
}
//@@ balle.js
'use strict'
// La balle. On la lance d'un coup de pouce, il court, il saute, il l'attrape au vol ou se prend les pattes dedans, et il la rapporte. Ou pas.
// Quatre jouets : la balle de cuir, le bâton, la pelote, la plume. Chacun a le sien, mais tout le monde joue avec tout.
//   Au doigt : on glisse vers le haut et l'on lâche ; plus le trait est long, plus elle va loin. Au clavier et à la manette : le bouton Lancer.
// Rapporter s'apprend comme un tour (dressage.js), en lançant. Avant de savoir, chacun a sa façon de ne pas le faire.
const balle12={sorte:null,etat:'',jouets:{}}
{
 const J=balle12,D=dressage12,X=complices12,M=mimes12,Z=menestrel12,O=D.outils,{pic,fen,met,vers,glissePied}=M.outils,riche=!R.software
 // r : rayon · g : pesanteur · rebond · frein : ce que le sol lui prend · air : ce que l'air lui prend
 Object.assign(J.jouets,{
  balle:{nom:'La balle',ico:'balle',r:.062,g:11.5,rebond:.62,frein:1.1,air:.05,son:()=>foley(340,120,.07,.13)},
  baton:{nom:'Le bâton',ico:'baton',r:.030,g:11.5,rebond:.34,frein:3.4,air:.10,son:()=>{foley(900,420,.05,.12);later(()=>foley(780,380,.05,.08),70)}},
  pelote:{nom:'La pelote',ico:'pelote',r:.075,g:10.5,rebond:.40,frein:1.5,air:.12,son:()=>foley(220,90,.08,.09)},
  plume:{nom:'La plume',ico:'plume',r:.05,g:2.1,rebond:.0,frein:6,air:1.9,son:()=>foley(2600,1800,.05,.02)}})
 J.favori=k=>({chien:'baton',chat:'pelote',renard:'balle',hibou:'plume'})[k]||'balle'
 {const r=+0;const ranger=()=>{if(!J.jouets[purse.jouet])purse.jouet=''};suitesBourse.push(ranger);ranger()}
 // ---- Les formes -----------------------------------------------------------------------------------------------------------------------------------
 const mailles={};let brulee=false
 function maille(k){
  const nom=k==='balle'&&brulee?'cendre':k;if(mailles[nom])return mailles[nom];const Q=new X.outils.Couture(null)
  if(nom==='balle'||nom==='cendre'){const r=.062,c=nom==='cendre'?[0x2c2422,0x4a3b36,0x6b5a50]:[0xc23a2c,0xf3e2bd,0xe8b03a];Q.nappe(24,14,(u,v)=>V(r*sin(PI*v)*cos(tau*u),r*cos(PI*v),r*sin(PI*v)*sin(tau*u)),(u,v)=>{const s=(u*6)%1,b=abs(s-.5)>.455||abs(v-.5)<.022;return b?[c[2],1.05]:[floor(u*6)%2?c[0]:c[1],.92+.10*sin(PI*s)]})
   for(const s of [-1,1])Q.boule(V(0,s*r*.985,0),.013,.006,.013,c[2],8)}
  else if(k==='baton'){const n=12,pl=u=>V((u-.5)*.40,.012*sin(u*7)+.010*sin(u*3.1),.012*cos(u*5)),r=u=>.0185+.0035*sin(u*23)+.0025*sin(u*41);Q.nappe(9,n,(u,v)=>{const p=pl(v),w=tau*u;return V(p.x,p.y+r(v)*cos(w),p.z+r(v)*sin(w))},(u,v)=>sin(v*34+u*9)>.55?0x6b4326:sin(u*tau*2+v*11)>.5?0x9a6a3c:0x84552e);for(const e of [0,1]){const p=pl(e);Q.boule(p,.007,.0178,.0178,0xe8cf9c,9)}Q.nappe(1,5,(u,v)=>V(.06+(u-.5)*.004+.03*v,.018+.05*v,(u-.5)*.012),()=>0x7a4e2a);Q.nappe(4,5,(u,v)=>V(.094+(u-.5)*.034*sin(PI*min(.98,v+.04)),.066+.046*v,.010*sin(u*PI)),(u,v)=>abs(u-.5)<.08?0x4f8a3f:0x7fb84a)}
  else if(k==='pelote'){const r=.075;Q.nappe(30,18,(u,v)=>{const s=sin(u*tau*3+v*31)*.5+sin(u*tau*2-v*27+1)*.5,q=r*(1+.030*s);return V(q*sin(PI*v)*cos(tau*u),q*cos(PI*v),q*sin(PI*v)*sin(tau*u))},(u,v)=>{const s=sin(u*tau*3+v*31),w=sin(u*tau*2-v*27+1);return [s>.55?0x8a3f8f:w>.6?0xd9a0dc:0xb765bd,.86+.18*max(s,w)]});Q.ruban(u=>V(.05+.10*u,-r*.6-.012*sin(u*9)-.004,.05+.05*sin(u*4)),.007,()=>V(0,1,0),()=>0xd9a0dc,12)}
  else{Q.nappe(2,10,(u,v)=>V((u-.5)*.008,.0+(v-.5)*.34,.018*sin(v*3)),()=>0xf6ead0);for(const s of [-1,1])Q.nappe(5,14,(u,v)=>{const l=.052*sin(PI*Math.pow(v,.7))*(.86+.14*sin(v*37));return V(s*u*l,-.075+.245*v-.030*u,.018*sin((v*.8+.25)*3)+.010*u)},(u,v)=>v>.80?0xf2b632:sin(v*30+u*4)>.5?0x2f8fb8:0x3fa9cf);Q.boule(V(0,-.17,0),.011,.011,.011,0xf2b632,8)}
  const m=new T.Mesh(Q.nue(),O.matiere());m.castShadow=riche;m.visible=false;world.add(m);return mailles[nom]=m}
 J.maille=maille
 // ---- Où lancer : la direction où il y a le plus de place, en partant de là où l'on regarde ------------------------------------------------------------------
 const libreVers=(h,L9=10)=>{for(let r=1.2;r<=L9;r+=.5){const p=toTown(a.x-sin(h)*r,a.z-cos(h)*r);if(!placeLibre(p.x,p.z,.30,null,true))return r-.5}return L9}
 const choisir=()=>{const v=camera.getWorldDirection(V()),h0=atan2(-v.x,-v.z);let H=h0,B=-9;for(let i=0;i<24;i++){const j=(i%2?1:-1)*Math.ceil(i/2),h=h0+j*PI/12,s=libreVers(h)-.35*abs(j);if(s>B){B=s;H=h}}return H}
 // ---- Le jeu, pendant la séance ------------------------------------------------------------------------------------------------------------------------------
 let G=null
 const v1=V(),v2=V(),main=(v=v1)=>a.hands[1].hand.getWorldPosition(v)
 // Avant de savoir rapporter : ce qu'il fait, et ce qu'on en dit.
 const manies={chien:['garde','L’a ! … Et il la garde.'],chat:['snobe','regarde la pelote. Puis toi. Va la chercher, alors.'],renard:['cache','l’a cachée quelque part. Très fière.'],hibou:['pese','l’a pesée, mesurée, et laissée là.'],dragon:['oublie','a couru très vite. Sans la balle.']}
 const genre=()=>{const n=J.sorte;return n==='baton'?'le bâton':n==='pelote'?'la pelote':n==='plume'?'la plume':'la balle'}
 const M9={ // le jeu tel que dressage.js le mène
  get cap(){return G?.h},plan(){const c=G,p=c.p,h=c.h,haut=camera.aspect<.8,q=D.S.q,r=cos(h),n=-sin(h),pt=(av,co)=>[a.x-sin(h)*av+r*co,a.z-cos(h)*av+n*co];
   if(c.va==='rend'&&c.e!=='main'){const E9=haut?pt(-.7,4.0):pt(-.45,2.65),C9=haut?pt(.62,-.1):pt(.58,.02);return {e:[E9[0],a.floor+(haut?1.5:1.24),E9[1]],c:[C9[0],a.floor+(haut?.66:.78),C9[1]],vif:3.4}}
   // Avant le jet : dans le dos du chevalier, assez loin pour voir où l'on lance. Il tourne autour de nous : un grand plan de côté. Sinon l'œil court derrière lui, bas,
   // et recule devant lui quand il revient : on le voit partir, bondir, et rentrer la balle dans la gueule.
   if(c.e==='main'||c.e==='lance'||c.va==='attend'){const E9=haut?pt(-4.9,.75):pt(-3.9,1.7),C9=pt(2.3,haut?.05:.30);return {e:[E9[0],a.floor+(haut?2.7:2.15),E9[1]],c:[C9[0],a.floor+.62,C9[1]],vif:3.4}}
   if(c.va==='andouille'){const E9=pt(haut?-2.4:-1.6,haut?4.6:3.9),C9=pt(.5,0);return {e:[E9[0],a.floor+1.75,E9[1]],c:[C9[0],a.floor+.62,C9[1]],vif:3.4}}
   const av=-(q.x-a.x)*sin(h)-(q.z-a.z)*cos(h),co=(q.x-a.x)*r+(q.z-a.z)*n,de=av-(haut?3.3:2.6),E9=pt(de,co+mix(1.6,.75,clamp((de-.2)/1.4))),k=c.tient?0:.28,vol=max(0,q.y-level(q.x,q.z)),v9=.09*(q.pace||0),X9=q.x-sin(q.h)*v9,Z9=q.z-cos(q.h)*v9;return {e:[E9[0],a.floor+(haut?1.5:1.02)+.3*vol,E9[1]],c:[mix(X9,p[0],k),a.floor+.40+vol,mix(Z9,p[2],k)],vif:10,vifE:4.6}}, // on vise où il sera, pas où il était
  mene:(q,d,B,W)=>mener(q,d,B,W),pas:d=>pas(d),trait:L=>jet(L),fin(){if(!G)return;for(const k in mailles)mailles[k].visible=false;const q=D.S?.q||pals.get(a);if(q)X.enGueule(q,null);if(q?.bete){q.bete.saut12=0;q.bete.gueule=0}G=null;J.etat=''}}
 J.ouvrir=()=>{
  const S=D.S;if(!S||S.haut)return false;if(roomNow&&!roomNow.cour&&!roomNow.ciel&&libreVers(a.h,6)<3.4&&libreVers(choisir(),6)<3.4){O.mot('Pas ici : on va casser quelque chose. Dehors, ou dans la cour !');return false}
  const k=S.kind;J.sorte=purse.jouet||J.favori(k);brulee=false;G={e:'main',x:0,h:choisir(),p:[a.x,a.floor+1,a.z],v:[0,0,0],r:0,w:0,n:0,tours:0};D.entrer(M9);J.etat='main';rang();prendre();conseil();voix9(k);return true}
 const conseil=()=>O.mot(D.S&&!X.de(D.S.kind).su.includes('rapporte')?'Glisse vers le haut et lâche : on va lui apprendre à rapporter.':'Glisse vers le haut et lâche. Un long trait, elle va loin !')
 const rang=()=>D.rang([{nom:'Lancer',ico:'main',fait:()=>jet(null),on:true},...Object.entries(J.jouets).map(([k,o])=>({nom:o.nom,ico:o.ico,on:J.sorte===k,fait:()=>{if(!G||G.e!=='main')return;mailles[J.sorte]&&(mailles[J.sorte].visible=false);J.sorte=k;purse.jouet=k===J.favori(D.S.kind)?'':k;savePurse();brulee=false;prendre();rang();foley(900,500,.06,.07)}})),{nom:'Ranger',ico:'patte',fait:()=>D.sortir()}])
 const prendre=()=>{G.e='main';G.x=0;J.etat='main';M.jouer(a,'vise12');X.enGueule(D.S.q,null);const m=maille(J.sorte);for(const k in mailles)mailles[k].visible=mailles[k]===m}
 // Le jet : la direction et la longueur du trait. Rien : tout droit, à mi-force.
 const jet=J.jeter=L=>{
  if(!G||G.e!=='main'||G.x<.25)return false;let c=0,f=.62;if(L){if(L.length<3)return false;const A9=L[0],B9=L[L.length-1],dx=B9[0]-A9[0],dy=B9[1]-A9[1],n=hypot(dx,dy);if(n<34)return false;c=clamp(atan2(dx,-dy),-1.25,1.25);f=clamp(n/(innerHeight*.50),.22,1);const T9=max(.05,B9[2]-A9[2]);f=clamp(f*.75+.25*min(1,n/innerHeight/T9/2.2),.22,1)}
  G.h-=c*.72;G.f=f;G.e='lance';G.x=0;J.etat='lance';M.jouer(a,'jette12');O.mot('Va chercher !');const B=D.S.q.bete;if(B)B.geste='';return true}
 const partir=()=>{ // elle quitte la main
  const K=J.jouets[J.sorte],h=G.h,L=min(libreVers(h,12),mix(2.8,9.2,G.f)),p=main();G.p=[p.x,p.y,p.z];const lent=J.sorte==='plume',T9=lent?.9:mix(.62,1.05,G.f),v=(lent?L*.55:L*.70)/T9;G.v=[-sin(h)*v*(lent?1.7:1),lent?3.4:K.g*T9*.5-(p.y-a.floor)/T9*.6,-cos(h)*v*(lent?1.7:1)];G.r=0;G.w=lent?2:9;G.e='vol';G.x=0;G.n=0;J.etat='vol';G.va='attend';G.reac=.16+.14*rand();foley(1300,380,.16,.10);G.but=null;G.saute=0;G.niais=0;G.tours++}
 // Un pas de la balle : l'air, le sol, les murs. Elle ne traverse rien.
 const vole=d=>{
  const K=J.jouets[J.sorte],p=G.p,v=G.v,lent=J.sorte==='plume';for(let n=0,h=d/2;n<2;n++){
   v[1]-=K.g*h;for(const i of [0,1,2])v[i]*=Math.exp(-K.air*h);if(lent){v[1]=max(v[1],-.62);v[0]+=.9*sin(G.x*3.1)*h*cos(G.h);v[2]+=.9*sin(G.x*3.1)*h*-sin(G.h)}p[0]+=v[0]*h;p[1]+=v[1]*h;p[2]+=v[2]*h
   const q=toTown(p[0],p[2]),de={x:q.x,z:q.z};let mur=false;for(const s of pres(q.x,q.z)){if(!s.tall&&p[1]-ground(q.x,q.z)>.95)continue;if(horsDe(s,q,K.r+.03))mur=true}if(!zones.some(z=>inside(z,q.x,q.z,-.05))){settle(q,K.r+.03);mur=mur||hypot(q.x-de.x,q.z-de.z)>.002}
   if(mur){const nx=q.x-de.x,nz=q.z-de.z,l=hypot(nx,nz);if(l>1e-4){const w=toWorld(q.x,q.z),N=toWorld(nx/l,nz/l),s=v[0]*N.x+v[2]*N.z;p[0]=w.x;p[2]=w.z;if(s<0){v[0]-=1.5*s*N.x;v[2]-=1.5*s*N.z;if(-s>.9){K.son();G.w*=-.6}}}}
   const sol=level(p[0],p[2])+K.r;if(p[1]<sol){p[1]=sol;if(v[1]<-.9&&K.rebond){const u=-v[1];v[1]=u*K.rebond;v[0]*=.80;v[2]*=.80;if(u>1.2){K.son();G.n++}if(J.sorte==='baton')G.w=(rand()-.5)*16}else{v[1]=0;const k=Math.exp(-K.frein*h);v[0]*=k;v[2]*=k;G.w*=k;if(hypot(v[0],v[2])<.10)v[0]=v[2]=0}G.sol=1}else G.sol=0}
  G.r+=d*(J.sorte==='baton'?G.w:hypot(v[0],v[2])/max(.04,K.r)*.7)}
 // Où sera-t-elle dans un instant ? Il court là où elle va, pas là où elle est.
 const visee=q=>{const v=G.v,L=hypot(G.p[0]-q.x,G.p[2]-q.z),u=min(.55,L/7);return {x:G.p[0]+v[0]*u,z:G.p[2]+v[2]*u}}
 const VIT={chien:7.0,renard:7.0,chat:6.0,hibou:6.4}
 const court=(q,p,v,d,air)=>{const B=q.bete,W=B?.veut,fly=flyers.includes(q.kind)&&air!==false,o=fly?p:route(q,p)||p,dx=o.x-q.x,dz=o.z-q.z,L=hypot(dx,dz);q.pace=mix(q.pace||0,min(v,L*4+.5),min(1,d*7));const s=min(L,q.pace*d);if(L>.004){q.x+=dx/L*s;q.z+=dz/L*s}if(L>.10)q.h+=angleDiff(atan2(-dx,-dz),q.h)*min(1,d*10);const T9=toTown(q.x,q.z);if(!fly){settle(T9,.16);const w=toWorld(T9.x,T9.z);q.x=w.x;q.z=w.z}if(W)W.vol=fly&&hypot(p.x-q.x,p.z-q.z)>.5?1:0;q.y=mix(q.y,level(q.x,q.z)+(W?.vol?.55:0),min(1,d*(W?.vol?5:10)));return hypot(p.x-q.x,p.z-q.z)}
 const attrape=q=>{const m=maille(J.sorte);m.visible=false;G.tient=1;const g=m.geometry,B=q.bete;X.enGueule(q,g,m.material,1/1.15*(J.sorte==='plume'?.85:1));if(B?.port12&&J.sorte==='plume')B.port12.rotation.set(0,0,1.3);foley(1200,500,.06,.12)}
 const mener=(q,d,B,W)=>{
  const S=D.S,k=q.kind,g=G;if(!g)return null;const sait=X.de(k).su.includes('rapporte'),cible=()=>{if(B)B.vise=oeillade9(B,g.p[0],g.p[1],g.p[2])};let saut=0
  if(g.e==='main'||g.e==='lance'){ // il ne quitte pas le jouet des yeux ; la croupe en l'air, prêt à bondir
   const c=cos(g.h),n=sin(g.h),L=court(q,{x:a.x-n*1.15+c*.42,z:a.z-c*1.15-n*.42},3.4,d,false);if(L<.14){q.h+=angleDiff(g.e==='lance'?g.h:angle(q,a),q.h)*min(1,d*7);if(W)W.assis=g.x<.9&&!B?.oiseau?1:0;if(B&&!B.geste&&g.x>.9&&g.e==='main')B.dire({chien:'jeu',renard:'guette',chat:'guette',hibou:'sautille'}[k]||'fete')}cible();return null}
  if(g.va==='attend'){cible();if((g.reac-=d)<0){g.va='court';if(B)B.geste='';O.poudre(q,5);if(k==='chien')voix9(k)}return null}
  if(g.va==='court'){
   if(!sait&&k==='chat'){ // le chat ne court pas : il regarde passer
    g.va='niais';g.y=0;B?.dire('refuse12',1);g.snob=1;return null}
   const p=visee(q),L=court(q,p,VIT[k]||6.6,d),h=g.p[1]-level(g.p[0],g.p[2]),pres9=hypot(g.p[0]-q.x,g.p[2]-q.z);cible();if(B)B.gueule=pres9<1.4?.5:.15
   // Au vol ! S'il sait, s'il est dessous, et si elle redescend à sa portée.
   if(!g.saute&&sait&&X.coeurs(k)>=2&&!flyers.includes(k)&&g.v[1]<0&&h>.42&&h<1.05&&pres9<.80&&g.but===null){g.but=rand()<.6;if(g.but){g.saute=.001}}
   if(g.saute){g.saute+=d;const u=g.saute/.44;saut=.40*4*u*(1-u);if(u>.42&&!g.tient){attrape(q);cheer(.45);O.confettis(q,q.y+.7,8);g.vol12=1}if(u>=1){g.saute=0;g.va='prend';g.y=.3;O.poudre(q,4)}return [saut,0]}
   if(pres9<.34&&h<.45||g.x>7&&pres9<1.2){g.va='prend';g.y=0;g.v[0]*=.2;g.v[2]*=.2;q.pace*=.3}return null}
  if(g.va==='prend'){g.y+=d;q.pace=0;if(W)W.vol=0;cible();if(!g.tient&&g.y>.16)attrape(q);if(!g.tient){const f=.25;q.x=mix(q.x,g.p[0]+sin(q.h)*f,min(1,d*8));q.z=mix(q.z,g.p[2]+cos(q.h)*f,min(1,d*8))}
   if(g.y>.42){if(!sait){g.va='niais';g.y=0;g.mal=1}else{const r=rand();g.va=r<.32?'andouille':'rentre';g.y=0;if(g.va==='andouille'&&dragonne(k)&&J.sorte!=='baton'){B?.dire('eternue')}else if(g.va==='andouille')B?.dire({chien:'fretille',renard:'cabriole',chat:'roule',hibou:'tourne'}[k]||'fete')}}return null}
  if(g.va==='niais')return niais(q,d,B,W)
  if(g.va==='andouille'){ // il fait l'andouille : un tour de piste, une galipette… ou la balle prend un coup de chaud
   g.y+=d;q.pace=mix(q.pace,0,min(1,d*8));if(B&&g.y<2.2)B.vise=oeillade9(B,a.x,a.floor+1.4,a.z);if(k==='chien'){const w=(g.w0??=atan2(q.x-a.x,q.z-a.z))+g.y*2.3,r=2.5,p={x:a.x+sin(w)*r,z:a.z+cos(w)*r},t9=toTown(p.x,p.z);if(placeLibre(t9.x,t9.z,.2,null,true))court(q,p,6.4,d);if(g.y>2.6){g.va='rentre';g.w0=undefined}return null}
   if(dragonne(k)&&J.sorte!=='baton'&&g.y>1.35&&!brulee){brulee=J.sorte==='balle';if(brulee){attrape(q);O.mot('Oups. Elle est un peu grillée.');if(riche)fumees.poussiere?.(q.x,q.y+.6,q.z,{n:7,v:.5,taille:.3,force:.5,haut:1})}}if(g.y>2.3){g.va='rentre';if(B)B.geste=''}return null}
  if(g.va==='rentre'){const p={x:a.x-sin(g.h)*.98,z:a.z-cos(g.h)*.98},L=court(q,p,k==='chat'?3.2:5.8,d);if(B){B.vise=oeillade9(B,a.x,a.floor+1.4,a.z);B.gueule=.3}if(L<.16){g.va='rend';g.y=0;B?.dire('porte12',-1);voix9(k)}return null}
  if(g.va==='rend'){g.y+=d;q.pace=0;q.h+=angleDiff(angle(q,a),q.h)*min(1,d*8);if(W)W.assis=B?.oiseau?0:1;if(B)B.vise=oeillade9(B,a.x,a.floor+1.3,a.z);if(!g.pris&&g.y>.45){g.pris=1;M.jouer(a,'prend12')}if(g.tient&&g.y>1.15){g.tient=0;X.enGueule(q,null);if(B)B.geste='';rendu(q)}if(g.y>1.9){g.pris=0;prendre();conseil2()}return null}
  return null}
 const dragonne=k=>typeof estDragon10==='function'&&estDragon10(k)
 const conseil2=()=>O.mot(['Encore ?','Il attend. Il attendra toute la journée s’il le faut.','Un long trait, elle va loin. Un petit, elle tombe à ses pieds.','Encore une. Rien qu’une.'][(G.tours-1)%4])
 const rendu=q=>{const k=q.kind;X.gagne(k,1,'balle');signal('balle',{k,vol:!!G.vol12});if(G.vol12){O.mot('Au vol ! Quel saut !');G.vol12=0;for(const [i,f] of [784,1046].entries())later(()=>tone(f,f*1.01,.18,'triangle',.05),i*90)}O.signe('coeur',q)}
 // Ne pas rapporter, à sa manière. À force, il comprend : c'est un tour comme un autre, appris en jouant.
 const niais=(q,d,B,W)=>{
  const g=G,k=q.kind,[f,dit]=manies[dragonne(k)?'dragon':k]||manies.dragon;g.y+=d;q.pace=0;if(W)W.vol=0;if(!g.dit){g.dit=1;O.mot(X.nom(k)+' '+(k==='chien'?dit[0].toLowerCase()+dit.slice(1):dit))}
  if(f==='garde'){const w=g.y*1.9,p={x:g.cx??=q.x,z:g.cz??=q.z};if(g.y<2.1)court(q,{x:p.x+sin(w)*1.2,z:p.z+cos(w)*1.2},4.6,d);else{if(W)W.couche=1;if(B)B.vise=oeillade9(B,a.x,a.floor+1.4,a.z)}}
  else if(f==='snobe'){if(W)W.assis=1;if(g.y>3.0&&B&&B.geste!=='toilette')B.dire('toilette')}
  else if(f==='cache'){if(g.y>.2&&g.y<1.8&&B&&B.geste!=='creuse')B.dire('creuse');if(g.y>1.5&&g.tient){g.tient=0;X.enGueule(q,null);O.poudre(q,7)}if(g.y>1.9){court(q,{x:a.x-sin(g.h)*1.1,z:a.z-cos(g.h)*1.1},5,d);if(g.y>3.2){q.h+=angleDiff(angle(q,a),q.h)*min(1,d*7);if(W)W.assis=1}}}
  else if(f==='pese'){if(g.y>.3&&g.y<2.4&&B&&B.geste!=='triangule')B.dire('triangule');if(g.y>1.1&&g.tient){g.tient=0;X.enGueule(q,null);const m=maille(J.sorte);m.visible=true}if(g.y>2.5)court(q,{x:a.x-sin(g.h)*1.1,z:a.z-cos(g.h)*1.1},4.5,d)}
  else{if(g.tient&&g.y>.1){g.tient=0;X.enGueule(q,null);maille(J.sorte).visible=true}if(g.y>.2){court(q,{x:a.x-sin(g.h)*1.0,z:a.z-cos(g.h)*1.0},6.6,d);if(g.y>2)q.h+=angleDiff(angle(q,a),q.h)*min(1,d*7)}}
  if(g.y>4.2)essai(q);return null}
 // Un essai de plus. Au bon, il rapporte pour de vrai : il repart la chercher et revient la poser dans ta main.
 const essai=q=>{const k=q.kind,m=X.de(k),N=O.combien(k),e=(m.ess.rapporte||0)+1;if(partie.courante!=='visite'){m.ess.rapporte=min(9,e);X.gagne(k,1,'essai')}G.y=0;G.dit=0;G.cx=G.cz=undefined
  if(e>=N){if(partie.courante!=='visite'&&!m.su.includes('rapporte')){m.su.push('rapporte');delete m.ess.rapporte}X.gagne(k,6,'rapporte');savePurse();signal('tourAppris',{k,n:'rapporte'});O.mot(k==='chat'?'Il se lève… il y va… il la rapporte ! On n’a rien vu, promis.':X.nom(k)+' a compris : il faut la rapporter !');cheer(.5);for(const [i,f] of [523,659,784,1046].entries())later(()=>tone(f,f*1.01,.22,'triangle',.05),i*105);O.signe('coeur',q);if(!G.tient)attrape(q);G.va='rentre'}
  else{G.tient=0;X.enGueule(q,null);O.mot('Encore ! '+(N-e>1?'Il commence à comprendre.':'Il a presque compris.'));prendre()}}
 // ---- Une image -------------------------------------------------------------------------------------------------------------------------------------------------------
 const pas=d=>{
  const g=G;if(!g)return;g.x+=d;const m=maille(J.sorte);if(g.e==='main'||g.e==='lance'){if(g.e==='lance'&&g.x>.20){partir();return}const p=main();g.p=[p.x,p.y+.02,p.z];m.visible=true;m.position.set(p.x,p.y+.02,p.z);m.rotation.set(0,a.h+PI/2,J.sorte==='baton'?.3:0);return}
  if(!g.tient&&['attend','court','prend'].includes(g.va)||!g.tient&&g.va==='niais')vole(d);if(!g.tient){m.position.set(...g.p);if(J.sorte==='baton')m.rotation.set(0,g.h+g.r,g.sol?0:.4*sin(g.r));else if(J.sorte==='plume')m.rotation.set(1.2*(g.sol?1.2:sin(g.x*3)),g.h+g.x,1.1*sin(g.x*2.3));else m.rotation.set(-g.r,g.h,0)}else m.visible=false
  if(['court','prend','niais'].includes(g.va)&&!a.mime12)M.jouer(a,'suit12')
  if(g.x>16&&g.va!=='rend'){g.tient=0;X.enGueule(D.S.q,null);prendre();conseil()}}
 // ---- Les gestes du chevalier -----------------------------------------------------------------------------------------------------------------------------------------------
 const suivreBalle=(o,k)=>{if(!G)return;o.ty=clamp(angleDiff(atan2(a.x-G.p[0],a.z-G.p[2]),a.h),-1,1)*k;o.tx=clamp(atan2(G.p[1]-(a.floor+1.4),max(.6,hypot(G.p[0]-a.x,G.p[2]-a.z)))*.6,-.5,.4)*k}
 Object.assign(M.liste,{
  vise12:{nom:'Viser',T:0,fait(o,x){const k=ease(x/.35),s=sin(x*3.4);vers(o.b,.60,.40+.03*s,.10,k);o.cb=[1,-.5,.4];vers(o.a,-.30,.52,-.62,k);if(k>.3)o.ca=[-1,-.4,.1];o.ry=-.30*k;o.ty=.26*k;o.rx=.05*k;o.pz=.05*k;o.bas=(.07+.012*s)*k;o.rz=-.04*k;glissePied(o,0,-.22,-.20,k,0,.05);glissePied(o,1,.27,.20,k,0,-.42)},mine:()=>'sourire'},
  jette12:{nom:'Jeter',T:1.1,fait(o,x){const a9=fen(x,0,.10,.12,.22),j=ease((x-.12)/.12),f=1-ease((x-.62)/.42);vers(o.b,.62,.52,.30,a9);vers(o.b,.26,.52-.35*ease((x-.26)/.25),-.92,j*f);o.cb=[1,-.5,.3];vers(o.a,-.62,.10,.20,j*f);o.ry=(-.42*a9+.42*j)*f;o.rx=(.10*a9-.26*j)*f;o.pz=(-.12*j+.08*a9)*f;o.bas=(.08+.07*j)*f;glissePied(o,0,-.24,-.30,f,0,.04,.05);glissePied(o,1,.24,.24,f,-.5*j*f,-.2,.03);suivreBalle(o,.8*f);o.vif=2},bruit(p,x,une){une('h',.12,()=>Z.dit('hein12',p,{g:.34,v:1.08}))},mine:()=>'dents'},
  suit12:{nom:'Regarder courir',T:0,fait(o,x){const k=ease(x/.4),s=sin(x*5.2);o.bas=(.08+.03*abs(s))*k;o.rx=-.12*k;vers(o.a,-.34,.02,-.42,k);vers(o.b,.34,.02,-.42,k);o.ca=[-1,.1,.3];o.cb=[1,.1,.3];o.pz=.03*k;o.rz=.03*s*k;for(const i of [0,1])glissePied(o,i,(i?1:-1)*.27,0,k,0,0,.02);suivreBalle(o,k)},mine:()=>'rire'},
  prend12:{nom:'Reprendre',T:1.35,fait(o,x){const k=fen(x,.02,.34,.95,1.3),B=D.S?.q.bete,p=O.gueule(B,v2);o.bas=.31*k;o.rx=-.34*k;o.pz=.10*k;O.genoux(o,k,.02);O.campe(o,k,.30);O.suis(o,k,.05);if(p&&x<.85)O.mainA(o,1,p.x,p.y-.02,p.z,ease((x-.12)/.3));else vers(o.b,.34,.40,-.50,1-ease((x-1.1)/.25));o.cb=[1,-.3,.2]},mine:()=>'rire'}})
 // ---- Le tour « rapporte », et le bouton ----------------------------------------------------------------------------------------------------------------------------------------
 const T0=D.tours,neuf={};for(const k in T0){neuf[k]=T0[k];if(k==='tourne')neuf.rapporte={nom:'Rapporte',trace:'jet',dit:'lance-lui sa balle',coeur:0,fait:()=>J.ouvrir()};}for(const k in T0)delete T0[k];Object.assign(T0,neuf);D.jeux.rapporte={vue:'face',mime:'vise12',dur:0,mene(){}}
 D.extra.push({cle:'balle',ico:'balle',nom:'Jouer',touche:'KeyX',fait:()=>{if(D.S?.etat==='mode'){J.jeter(null);return}J.ouvrir()}})
 J.partie=()=>G
}
//@@ luthier.js
'use strict'
// Le luthier. Trois instruments à acheter chez Florimond, et à jouer du bout du pouce : cinq cordes, cinq trous, cinq peaux.
//   Jeu libre : cinq notes qui vont toujours ensemble ; le haut de la planche joue une octave plus haut. On glisse d'une corde à l'autre.
//   Suivre un air : les notes descendent vers le chevalet, on touche quand elles y sont. On se trompe ? L'air continue, personne ne se fâche.
// Sur la place, les gens s'arrêtent, tapent du pied, dansent, et lancent quelques pièces. Florimond accompagne s'il est là. Rien n'aide en duel.
//   purse.instruments : ceux que l'on a · purse.airs : { air : étoiles } · L au clavier, l'instrument au bord de la roue des gestes (roue.js)
const luthier12={instruments:{},airs:['berceuse','marche','port','ronde','ours','gigue'],jeu:null,coup:[0,0],b:0}
{
 const L=luthier12,Z=menestrel12,M=mimes12,X=echos12,{pic,fen,met,vers,pied,glissePied}=M.outils,riche=!R.software,dom=typeof document.createElement==='function'&&!!document.body
 Object.assign(L.instruments,{
  luth:{nom:'Le luth',prix:120,ico:'luth',mime:'luth12',note:'Cinq cordes, une caisse en érable, et des années de voisins patients.'},
  flute:{nom:'La flûte',prix:80,ico:'flute',mime:'flute12',note:'On souffle doucement. Même sous un heaume, ça passe.'},
  tambour:{nom:'Le tambour',prix:60,ico:'tambour',mime:'tambour12',note:'Impossible de jouer faux. Impossible aussi de le faire discrètement.'}})
 const ranger=()=>{purse.instruments=[...new Set(Array.isArray(purse.instruments)?purse.instruments:[])].filter(k=>L.instruments[k]);const o=purse.airs,r={};if(o&&typeof o==='object')for(const k of L.airs)if(Number.isFinite(+o[k])&&+o[k]>0)r[k]=clamp(floor(+o[k]),1,3);purse.airs=r;if(!L.instruments[purse.instrument])purse.instrument=''};suitesBourse.push(ranger);ranger()
 L.a=k=>purse.instruments.includes(k)
 L.acheter=k=>{const o=L.instruments[k];if(!o||L.a(k)||purse.coins<o.prix||partie.courante==='visite')return false;purse.coins-=o.prix;purse.instruments.push(k);purse.instrument=k;savePurse();signal('instrument',{k});return true}
 L.tout=()=>{purse.instruments=Object.keys(L.instruments);savePurse();return 3}
 depart.quand(()=>{if(typeof banc10==='object'&&!L.banc){L.banc=1;banc10.suites.push(L.tout)}})
 // ---- Lire un air pour le pouce --------------------------------------------------------------------------------------------------------------------------
 // Toutes les notes sonnent ; on ne touche que celles qui ont la place d'être touchées : jamais deux à moins de « serre » secondes. Les autres viennent toutes seules, dans le geste.
 L.partition=(k,ins='luth',serre=.36)=>{
  const A=Z.lire(k),spb=60/A.bpm,N=[],tours=A.N*spb<26?2:1;if(ins==='tambour'){let nD=0,nt=0;for(let n=0;n<tours*A.N/A.tamN;n++)for(const o of A.tam){const q=o.q+n*A.tamN;N.push({q,d:.5,n:0,c:o.c==='D'?nD++%2:o.c==='t'?2+nt++%2:4})}
   if(N.length/(tours*A.N*spb)<1)for(let q=0;q<tours*A.N;q++)if(!N.some(o=>abs(o.q-q)<.4))N.push({q,d:.5,n:0,c:2+q%2})} // un air très calme : on remplit doucement les temps vides
  else{const S=[...new Set(A.notes.map(o=>o.n))].sort((p,q)=>p-q);for(let n=0;n<tours;n++)for(const o of A.notes)N.push({q:o.q+n*A.N,d:o.d,n:o.n,c:min(4,floor(S.indexOf(o.n)*5/S.length))})}
  N.sort((p,q)=>p.q-q.q);let der=-9;for(const o of N){const fort=abs(o.q-Math.round(o.q))<.01;o.pouce=(o.q-der)*spb>=serre-(fort?.02:0)&&(fort||o.d>=.5&&(o.q-der)*spb>=serre*1.35);if(o.pouce)der=o.q}
  return {k,ins,N,bpm:A.bpm,fin:tours*A.N,total:N.filter(o=>o.pouce).length}}
 // ---- Les instruments, taillés sur place -----------------------------------------------------------------------------------------------------------------------
 const mailles={}
 function forger(k){
  if(mailles[k])return mailles[k];const Q=new complices12.outils.Couture(null)
  if(k==='luth'){
   const w=v=>.150*Math.pow(max(0,sin(PI*Math.pow(clamp(v),.66))),.62)*(1-.10*v),y0=-.21,y1=.215,y=v=>mix(y0,y1,v)
   Q.nappe(18,14,(u,v)=>{const a9=(u-.5)*PI,W=w(v);return V(W*sin(a9),y(v),.016+.80*W*cos(a9))},(u,v)=>{const i=floor(u*9);return abs(u*9-i-.5)>.44?0x3a1f10:i%2?0xa8642e:0x7c4420});Q.nappe(16,14,(u,v)=>V(w(v)*(1-2*u),y(v),.016-.006*sin(PI*v)),(u,v)=>{const x=w(v)*(1-2*u),Y=y(v),r=hypot(x,Y-.035);return r<.040?(sin(atan2(Y-.035,x)*8)*sin(r*230)>-.1?0x2a150b:0x8a5226):r<.050?0xf2b632:w(v)-abs(x)<.009?0x5a3018:abs(Y+.125)<.009&&abs(x)<.07?0x2a150b:sin(x*260)>.7?0xd9ab68:0xe6bf80})
   Q.nappe(8,2,(u,v)=>{const p=tau*u;return V(.022*cos(p),mix(.19,.52,v),.006+.018*max(-.5,sin(p)))},(u)=>u>.5?0x24130b:0x8a5226);for(let i=0;i<6;i++)Q.nappe(2,1,(u,v)=>V((u-.5)*.046,.24+i*.044+(v-.5)*.005,-.0045),()=>0xf2d58a)
   Q.nappe(6,3,(u,v)=>{const p=tau*u;return V(.024*cos(p),.52+.10*v,.008+.012*sin(p)+.070*v*v+.015*v)},()=>0x6b3a1c);for(let i=0;i<5;i++){const s=i%2?-1:1,Y=.535+.019*i,z=.008+.070*(i/5)**2+.012*i/5;Q.tour(V(s*.022,Y,z),V(s,0,0),[[.0045,0],[.0045,.028],[.009,.031],[.010,.044],[.004,.050]],0xe8cf9c,7)}
   for(let i=0;i<5;i++){const x=(i-2)*.0085,X9=(i-2)*.020;Q.nappe(1,1,(u,v)=>V(mix(X9,x,v)+(u-.5)*.0028,mix(-.125,.522,v),-.0135+.003*v),()=>0xfff0c0)}}
  else if(k==='flute'){const T9=[[.0085,-.245],[.0150,-.243],[.0155,-.20],[.0190,-.195],[.0190,-.180],[.0150,-.176],[.0155,-.02],[.0165,.10],[.0205,.108],[.0205,.125],[.0165,.130],[.0170,.21],[.0150,.232],[.0085,.250],[.0045,.252]];Q.tour(V(0,0,0),V(0,1,0),T9.map(([r,y])=>[r,y]),(u,v)=>{const y=mix(-.245,.252,v);return abs(y+.188)<.012||abs(y-.116)<.014?0xf2b632:sin(u*tau*3+y*60)>.6?0x8a4f26:0x9c5f30},14);for(let i=0;i<5;i++)Q.boule(V(0,.060-.050*i,-.0155),.0052,.0062,.003,0x140a05,8);Q.boule(V(0,.178,-.0158),.008,.0045,.003,0x140a05,8)}
  else{const r=.165,h=.075;Q.nappe(28,4,(u,v)=>V(r*sin(tau*u),mix(-h,h,v),-r*cos(tau*u)),(u,v)=>{const s=(u*14)%1,d=abs(s-.5)*2,l=abs(d-(v*2%1<0?0:abs(v*2-1)));return v<.14||v>.86?0xb3241b:l<.12?0xf6ead0:floor(u*14)%2?0x2f5f9e:0x2a5590});for(const s of [-1,1]){Q.nappe(28,4,(u,v)=>V(r*.985*v*sin(tau*u),s*(h+.004+.004*(1-v)),-r*.985*v*cos(tau*u)*1),(u,v)=>v>.93?0x7a4a2a:v<.38?0xd9b98a:0xf3e2c0);Q.tour(V(0,s*h,0),V(0,1,0),[[r,-.010],[r+.010,-.006],[r+.010,.006],[r,.010]],0xf2b632,28)}
   Q.ruban(u=>V(r*1.0*cos(PI*(.12+.76*u)),h*.4+.40*sin(PI*u),.10+.22*sin(PI*u)),.022,()=>V(0,.3,1).normalize(),()=>0x7a4326,20)}
  const m=new T.Mesh(Q.nue(),complices12.outils.brille||new T.MeshBasicMaterial({vertexColors:true}));m.castShadow=riche;m.visible=false;return mailles[k]=m}
 // Le tenir : où il est, dans le repère du buste.
 const tenir=(p,k)=>{const m=forger(k),v=(p.mime12?.X.v||.42),c=(p.mime12?.X.c||.44);if(m.parent!==p.body)p.body.add(m);m.visible=true;if(k==='luth'){m.position.set(.05,.03,-(v+.10));m.rotation.set(-.10,.10,1.16)}else if(k==='flute'){m.position.set(0,.60,-(c+.205));m.rotation.set(.50,0,0)}else{m.position.set(0,.06,-(v+.20));m.rotation.set(.62,0,0)}m.scale.setScalar(k==='luth'?1.12:1.1)}
 const poserTout=()=>{for(const k in mailles)mailles[k].visible=false}
 // ---- Les gestes : la main droite pince, la gauche court sur le manche ; le corps, lui, danse un peu ---------------------------------------------------------------------
 const bercer=(o,k,f=1)=>{const b=L.b,v=sin(PI*b/2),w=.5+.5*cos(tau*b);o.rz=-.05*v*k*f;o.px=.035*v*k*f;o.tz=.09*v*k*f;o.ry=.07*sin(PI*b/4)*k*f;o.bas=(.03+.028*w*f)*k;o.tx=(-.04-.05*w*f)*k;pied(o,0,-.24,0,-.03);const u=max(0,sin(tau*b));pied(o,1,.27,0,-.05,.26*u*k*f,-.22);o.vif=1.2}
 Object.assign(M.liste,{
  luth12:{nom:'Jouer du luth',T:0,fait(o,x,X9){const k=ease(x/.5),c=L.coup[0],g=L.case||0;bercer(o,k);vers(o.b,.19+.012*c,.10-.075*c,-(X9.v+.20),k);vers(o.a,-.40+.055*g,.25-.028*g+.012*sin(L.b*3.1),-(X9.v+.14),k);if(k>.3){o.cb=[1,-.35,.25];o.ca=[-1,-.55,.10]}o.ty=(.16+.10*sin(L.b*.4))*k},mine:()=>L.fier?'rire':'sourire'},
  flute12:{nom:'Jouer de la flûte',T:0,touche:1,fait(o,x,X9){const k=ease(x/.5),c=L.coup[0];bercer(o,k,1.25);vers(o.a,-.075,.60+.010*c,-(X9.c+.20),k);vers(o.b,.075,.47-.010*c,-(X9.c+.27),k);if(k>.3){o.ca=[-1,-.55,.1];o.cb=[1,-.55,.1]}o.rx+=.03*sin(PI*L.b/2)*k;o.tx=(-.10-.05*c)*k},mine:()=>'calme'},
  tambour12:{nom:'Jouer du tambour',T:0,fait(o,x,X9){const k=ease(x/.4),[g,d]=L.coup;bercer(o,k,1.5);vers(o.a,-.14,.42-.24*g,-(X9.v+.24),k);vers(o.b,.14,.42-.24*d,-(X9.v+.24),k);if(k>.3){o.ca=[-1,-.1,.2];o.cb=[1,-.1,.2]}o.bas+=.02*(g+d)*k;o.vif=2.2},mine:()=>'rire'}})
 // Les autres joueurs voient aussi que l'on joue : mêmes numéros que les gestes, à la suite (cadran12.reseau).
 C12reseau()
 function C12reseau(){for(const k in L.instruments)cadran12.reseau.push(L.instruments[k].mime)}
 // ---- Jouer --------------------------------------------------------------------------------------------------------------------------------------------------------------
 let G=null
 const gamme=[62,65,67,69,72],tons=['#d9483c','#ef9f2f','#e6cf49','#4fae6a','#4391d2'],duree=q=>q*60/G.P.bpm
 L.peut=()=>roam.active&&!pastime&&!sheet&&!speech&&!veiled&&!a.ride&&a.k!=='fall'&&!paused&&!(typeof passe!=='undefined'&&passe)&&!(typeof auxGradins==='object'&&auxGradins.assis)
 // L'œil : tu tiens en entier au-dessus de la planche, et rien de planté (une barrière, un banc, un tonneau) ne passe entre lui et toi.
 const choisir=()=>{let B=1e9,Y=yaw;for(let i=0;i<=20;i++){const j=(i%2?1:-1)*Math.ceil(i/2),y=yaw+j*PI/12;let c=.22*abs(j);for(let n=1;n<=10;n++){const l=mix(.75,6.4,n/10),p=toTown(a.x+sin(y)*l,a.z+cos(y)*l);if(!clearView(p.x,p.z,a.floor+1))c+=3;if(!placeLibre(p.x,p.z,.16,null,true))c+=n<9?1.6:.6}if(c<B){B=c;Y=y}}return Y}
 const cadrer=()=>{const s=camera.aspect||1.4,o=pastime?.shot;if(!o||pastime.kind!=='musique')return;const F9=clamp(1-((H2||.43*innerHeight)+14+(innerWidth<=700&&innerWidth<innerHeight?78:0))/innerHeight,.34,1),D=clamp(2.55/(.86*F9*.911),4.8,8.2);o.zoom=D/(1+.3*clamp((.85-s)/.4));o.y=1.17-(.5-F9/2)*.911*D-1.217}
 L.ouvrir=k=>{
  k=L.a(k)?k:L.a(purse.instrument)?purse.instrument:purse.instruments[0];if(!k||G||!L.peut())return false;const h=choisir()-PI-.30;goal=null;hush();purse.instrument=k
  G=L.jeu={k,h,mode:'libre',air:L.airs.find(n=>!purse.airs[n])||'ronde',t:0,P:null,b:0,x:0,V:[0,0,0,0,0],tenus:new Map(),ardeur:0,E:{},mots:[],n:0,der:-9,gagne:0,flash:[0,0,0,0,0],yaw0:yaw}
  pastime={kind:'musique',label:'',shot:{yaw:h+PI+.30,zoom:5.3,pitch:.2,k:3.4,x:0,y:-1.1,z:0},step:pas,key(c){if(c==='leave')L.fermer()},end(){L.fermer()}};hudKey='';M.jouer(a,L.instruments[k].mime);bati();cadrer();document.body?.classList?.add('luth12');signal('musique',{k,ouvre:1});return true}
 L.fermer=()=>{if(!G)return;const g=G;for(const r of g.tenus.values())r?.lacher?.();G=L.jeu=null;poserTout();if(X.bal?.public)X.finir(g.n>8);if(a.mime12)M.finir(a);if(pastime?.kind==='musique')pastime=null;hudKey='';if(U)U.hidden=true;document.body?.classList?.remove('luth12');if(g.gagne)savePurse();signal('musique',{ouvre:0})}
 L.changer=k=>{if(!G||!L.a(k))return false;poserTout();G.k=k;purse.instrument=k;M.jouer(a,L.instruments[k].mime);if(G.mode!=='libre')L.libre();fond=null;peindreBords();return true}
 L.libre=()=>{if(!G)return;G.mode='libre';G.P=null;G.res=null;G.b=0;peindreBords()}
 // Suivre un air : quatre coups pour rien, et l'on part.
 L.suivre=k=>{if(!G||!L.airs.includes(k))return false;G.air=k;G.P=L.partition(k,G.k);G.mode='air';G.b=-4.5;G.E={};G.res=null;G.bons=G.juste=0;G.suite=0;G.compte=-5;for(const o of G.P.N)o.fait=0;peindreBords();return true}
 const coup=c=>{L.coup[G.k==='tambour'?(G.n%2):0]=1;L.case=c-2;G.V[c]=1;G.n++;G.der=G.t}
 const son=(c,haut,force=1,n=null,tient=0)=>{ // la note elle-même
  if(G.k==='tambour'){const [m,v,g]=[['peau12',.88,.95],['peau12',1.12,.8],['bord12',.95,.62],['bord12',1.28,.55],['grelot12',1,.95]][c];if(audioOn())grenier.voix(m,{g:g*force,v});return null}
  const m=n??gamme[c]+(haut?12:0)+(G.k==='flute'?12:0);if(G.k==='flute')return Z.souffler(min(m,91),.62*force,0,tient);return Z.pincer(m,.95*force)}
 // Un doigt sur la voie c. Rend ce qui se tient (la flûte), ou rien.
 L.frapper=(c,haut=false,glisse=false)=>{
  if(!G||c<0||c>4)return null;if(G.mode!=='air'||G.b<-.6){coup(c);G.ardeur=min(1,G.ardeur+.045);return son(c,haut,glisse?.8:1)}
  // Dans un air : la note la plus proche de cette voie, à un tiers de seconde près.
  let q=null,D=.34;for(const o of G.P.N)if(o.pouce&&!o.fait&&o.c===c){const e=abs(duree(o.q-G.b));if(e<D){D=e;q=o}else if(o.q>G.b+2)break}
  if(!q){coup(c);G.suite=0;son(c,false,.28);return null}
  q.fait=1;coup(c);const e=D<.10?2:D<.20?1:0;G.bons++;G.juste+=[.6,.85,1][e];G.suite++;G.flash[c]=1;G.mots.push({c,t:0,s:['Presque !','Bien !','Parfait !'][e],e});G.ardeur=min(1,G.ardeur+.05+.02*e);L.fier=e===2;return son(c,false,1,q.n,G.k==='flute'?max(.16,duree(q.d)*.92):0)}
 // ---- Une image ------------------------------------------------------------------------------------------------------------------------------------------------------------
 function pas(d){
  if(!G)return;const g=G;if(sheet||speech||a.ride){L.fermer();return}g.t+=d;g.x+=d;el('#leavePlay',o=>o.hidden=true);a.h+=angleDiff(g.h,a.h)*min(1,d*6);if(!a.mime12||a.mime12.cle!==L.instruments[g.k].mime)M.jouer(a,L.instruments[g.k].mime);tenir(a,g.k)
  for(const i of [0,1])L.coup[i]*=Math.exp(-d*(g.k==='tambour'?13:9));for(let i=0;i<5;i++){g.V[i]*=Math.exp(-d*3.2);g.flash[i]*=Math.exp(-d*6)}for(let i=g.mots.length-1;i>=0;i--)if((g.mots[i].t+=d)>.7)g.mots.splice(i,1)
  if(g.mode==='air'){
   const spb=60/g.P.bpm;g.b+=d/spb;const n=floor(g.b);if(n!==g.compte){g.compte=n;if(n<0&&n>=-4&&audioOn())grenier.voix('bord12',{g:.6,v:n===-4?1.2:1})}
   if(g.b>=-.2)Z.suivre(g.air,max(0,g.b),g.E,{flute:g.k==='tambour'?.9:0,luth:g.k==='luth'?.45:.85,tambour:g.k==='tambour'?0:.75,g:.8});L.b=g.b
   for(const o of g.P.N){if(o.q>g.b+.2)break;if(o.fait)continue;if(!o.pouce&&o.q<=g.b){o.fait=1;if(g.k!=='tambour'){son(o.c,false,g.suite?.7:.3,o.n,g.k==='flute'?duree(o.d)*.9:0);g.V[o.c]=max(g.V[o.c],.5)}else son(o.c,false,g.suite?.6:.25)}else if(o.pouce&&duree(g.b-o.q)>.36){o.fait=-1;g.suite=0;g.ardeur=max(0,g.ardeur-.035);L.fier=false}}
   if(g.b>g.P.fin+1)finir()}
  else L.b+=d*1.6
  g.ardeur=max(0,g.ardeur-d*(g.mode==='air'?.012:g.t-g.der>3?.10:.02));public9(d);jeter(d);dessiner()}
 // La place écoute : on s'approche quand ça prend, on repart quand ça s'éteint.
 function public9(d){
  const B=X.bal;if(B?.public){B.b=max(0,L.b);B.b16=B.b%16;if(G.ardeur<.02&&G.mode==='libre'&&G.t-G.der>7)X.finir(false)}
  else if(!B&&!roomNow&&G.ardeur>.22&&(G.appel=(G.appel||0)-d)<0){G.appel=6;const danse=G.mode==='air'&&['ronde','gigue','ours'].includes(G.air);X.attrouper({h:G.h+.20,n:9,r:2.35,places:[[1.30,0],[-1.30,0],[1.72,.10],[-1.72,.10],[2.14,.20],[-2.14,.20],[2.58,.25],[-2.58,.25],[1.10,1.0],[-1.10,1.0],[1.50,1.05],[-1.50,1.05]],fait:n=>n.size<1?(danse?G.air+'12':'ronde12'):G.air==='berceuse'&&G.mode==='air'?'ecoute12':danse&&rand()<.35?G.air+'12':rand()<.3?'ecoute12':'tape12'})}
  if(B?.public&&B.t>2.5&&(G.sou=(G.sou??3)-d)<0&&G.ardeur>.45){G.sou=entre2(1.6,3.4);const q=B.gens.filter(q=>q.la&&!q.luth);if(q.length)lancer(q[floor(rand()*q.length)].n)}}
 const etoiles=r=>r>=.90?3:r>=.70?2:r>=.40?1:0
 function finir(){
  const g=G,r=g.P.total?g.juste/g.P.total:0,e=etoiles(r),avant=purse.airs[g.air]||0,neuf=e>avant,visite=partie.courante==='visite',gens=X.bal?.gens.filter(q=>q.la).length||0;if(neuf&&!visite)purse.airs[g.air]=e
  // Les pièces : un peu pour l'air, un peu par personne. Le même air, tout de suite après, ne rapporte presque rien.
  const tard=(L.paye??={})[g.air];let n=visite?0:e?min(9,e*2+min(3,floor(gens/2))):0;if(tard!==undefined&&t-tard<300)n=min(n,1);L.paye[g.air]=t;if(neuf&&!visite)n+=3*(e-avant);g.gagne+=n;if(n)gain(n,'La quête');for(let i=0;i<min(n,8);i++){const q=X.bal?.gens.filter(q=>q.la&&!q.luth);if(q?.length)later(()=>G&&lancer(q[i%q.length].n),i*140)}
  g.res={e,n,neuf,r,gens};g.mode='fin';cheer(.3+.25*e);L.fier=e>1;savePurse();for(const [i,f] of [523,659,784].slice(0,max(1,e)).entries())later(()=>tone(f,f*1.01,.25,'triangle',.05),i*150);signal('air',{k:g.air,ins:g.k,e});peindreBords()}
 // ---- Les pièces que l'on jette ---------------------------------------------------------------------------------------------------------------------------------------------------
 let sous=null;const vols=[],zo=new T.Object3D()
 const lancer=n=>{if(!riche||!n)return;if(!sous){const g=new T.CylinderGeometry(.034,.034,.009,12);sous=new T.InstancedMesh(g,new T.MeshPhongMaterial({color:0xf2b632,specular:0xfff0b0,shininess:60}),12);sous.frustumCulled=false;sous.castShadow=false;sous.count=0;world.add(sous)}const w=toWorld(n.x,n.z),y=ground(n.x,n.z),A9=[w.x,y+.95*n.size,w.z],T9=.62+.12*rand(),B9=[a.x+(rand()-.5)*1.1-sin(a.h)*.8,a.floor+.012,a.z+(rand()-.5)*1.1-cos(a.h)*.8];vols.push({a:A9,b:B9,t:0,T:T9,w:rand()*9});if(vols.length>12)vols.shift();later(()=>{if(typeof coinSound==='function'&&G)tone(1760+300*rand(),2100,.09,'triangle',.03)},T9*1000)}
 function jeter(d){if(!sous)return;for(let i=vols.length-1;i>=0;i--)if((vols[i].t+=d)>4)vols.splice(i,1);sous.count=vols.length;sous.visible=vols.length>0;vols.forEach((o,i)=>{const u=min(1,o.t/o.T),v=clamp((o.t-o.T)/.32),h=.75*4*u*(1-u)+(u>=1?.10*4*v*(1-v):0);zo.position.set(mix(o.a[0],o.b[0],u),mix(o.a[1],o.b[1],u)+h,mix(o.a[2],o.b[2],u));zo.rotation.set((1-u)*11+(u>=1?0:o.w),o.w,(1-u)*7);zo.scale.setScalar(o.t>3.6?max(.001,(4-o.t)/.4):1);zo.updateMatrix();sous.setMatrixAt(i,zo.matrix)});if(vols.length)sous.instanceMatrix.needsUpdate=true}
 // ---- La planche : cinq voies sous le pouce ------------------------------------------------------------------------------------------------------------------------------------------
 let U=null,C2=null,W2=0,H2=0,E2=1,fond=null
 const tailler=()=>{const w=min(620,innerWidth-(innerWidth>700?300:12)),h=Math.round(clamp(innerHeight*(innerWidth<innerHeight?.36:.43),176,350));if(w===W2&&h===H2)return;W2=w;H2=h;cadrer();E2=min(2,globalThis.devicePixelRatio||1);C2.width=Math.round(w*E2);C2.height=Math.round(h*E2);C2.style.width=w+'px';C2.style.height=h+'px';fond=null}
 function bati(){
  if(!dom)return;if(!U){
   U=make('div','');U.id='luth12';const h=make('div','tete12k'),n=make('b',''),e=make('span','etoiles12'),m=make('p','mot12');h.append(n,e,m);C2=make('canvas','planche12');const g=make('div','aides12 gauche12'),K=make('div','aides12');U.append(h,g,C2,K);Object.assign(U,{n,e,m,g,K});document.body.append(U)
   U.addEventListener('pointerdown',e=>{if(e.target.closest('button'))e.stopPropagation()});const lieu=e=>{const r=C2.getBoundingClientRect();return [floor((e.clientX-r.left)/r.width*5),(e.clientY-r.top)/r.height]}
   C2.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();enableAudio();if(!G)return;C2.setPointerCapture?.(e.pointerId);const [c,y]=lieu(e);G.tenus.set(e.pointerId,Object.assign(L.frapper(clamp(c,0,4),y<.46)||{},{c12:clamp(c,0,4)}))})
   C2.addEventListener('pointermove',e=>{const o=G?.tenus.get(e.pointerId);if(!o||G.mode==='air')return;const [c0,y]=lieu(e),c=clamp(c0,0,4);if(c===o.c12||G.k==='tambour')return;o.lacher?.();G.tenus.set(e.pointerId,Object.assign(L.frapper(c,y<.46,true)||{},{c12:c}))})
   for(const n of ['pointerup','pointercancel','lostpointercapture'])C2.addEventListener(n,e=>{const o=G?.tenus.get(e.pointerId);if(!o)return;if(G.mode!=='air')o.lacher?.();G.tenus.delete(e.pointerId)})}
  U.hidden=false;W2=0;tailler();peindreBords()}
 const bouton=(ico,nom,f,on)=>{const b=make('button','aide12'+(on?' su12':''));b.type='button';if(ico==='croix'){b.classList.add('fin12');const i=make('i','rond12');i.innerHTML='<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M14 14L34 34M34 14L14 34"/></svg>';b.append(i)}else b.append(make('i','ico12 i-'+ico));b.append(make('span','',nom));b.onclick=f;return b}
 function peindreBords(){
  if(!U||!G)return;const g=G,A9=Z.airs[g.air],r=g.res;U.n.textContent=g.mode==='libre'?L.instruments[g.k].nom:A9.nom;const e=g.mode==='fin'?r.e:purse.airs[g.air]||0;U.e.replaceChildren(...(g.mode==='libre'?[]:[1,2,3].map(i=>make('i',i<=e?'la12':''))))
  U.m.textContent=g.mode==='libre'?(g.k==='tambour'?'Tape où tu veux. À gauche c’est grave, à droite ça tinte.':'Joue ce que tu veux : tout va ensemble. En haut, c’est plus aigu.'):g.mode==='air'?A9.sous:(r.e===3?'Superbe ! On t’a entendu jusqu’au port.':r.e===2?'Très joli ! Florimond a hoché la tête.':r.e===1?'Bien joué ! Encore une fois, et ce sera parfait.':'L’air est sauvé, c’est l’essentiel. On recommence ?')+(r.n?' · '+r.n+' pièces':'')
  const i=L.airs.indexOf(g.air),suivant=L.airs[(i+1)%L.airs.length];U.g.replaceChildren(...purse.instruments.map(k=>bouton(L.instruments[k].ico,L.instruments[k].nom.split(' ')[1],()=>L.changer(k),k===g.k)))
  U.K.replaceChildren(g.mode==='libre'?bouton('note','Un air',()=>L.suivre(g.air)):bouton('note',g.mode==='fin'?'Encore':'Reprendre',()=>L.suivre(g.air)),bouton('plume','Air suivant',()=>{g.air=suivant;g.mode==='libre'?(g.mode='choix',L.suivre(suivant)):L.suivre(suivant)}),...(g.mode==='libre'?[]:[bouton('main','Jeu libre',()=>L.libre())]),Object.assign(bouton('croix','Terminer',()=>L.fermer()),{className:'aide12 fin12 fermer'}))}
 // Le fond, peint une fois : une table d'épicéa et sa rosace, un tuyau de poirier, ou une peau tendue.
 const alea=n=>{let s=n;return ()=>(s=s*16807%2147483647)/2147483647}
 function peindreFond(){
  const c=make('canvas','');c.width=C2.width;c.height=C2.height;const x=c.getContext('2d'),W=c.width,H=c.height,u=E2,r=alea(G.k.length*977+5),k=G.k,rr=(X9,Y,w,h,q)=>{x.beginPath();x.moveTo(X9+q,Y);x.arcTo(X9+w,Y,X9+w,Y+h,q);x.arcTo(X9+w,Y+h,X9,Y+h,q);x.arcTo(X9,Y+h,X9,Y,q);x.arcTo(X9,Y,X9+w,Y,q);x.closePath()}
  rr(2*u,2*u,W-4*u,H-4*u,20*u);x.save();x.clip();const g=x.createLinearGradient(0,0,0,H),T9=k==='luth'?['#e9c283','#c98f4c']:k==='flute'?['#8a4f28','#5e3115']:['#f1e0bd','#d6b787'];g.addColorStop(0,T9[0]);g.addColorStop(1,T9[1]);x.fillStyle=g;x.fillRect(0,0,W,H)
  if(k!=='tambour'){for(let i=0;i<110;i++){const a9=r()*W;x.strokeStyle=`rgba(${k==='luth'?'110,60,20':'30,12,4'},${.05+.13*r()})`;x.lineWidth=(.6+1.6*r())*u;x.beginPath();x.moveTo(a9,0);x.bezierCurveTo(a9+(r()-.5)*16*u,H*.3,a9+(r()-.5)*16*u,H*.7,a9+(r()-.5)*10*u,H);x.stroke()}}else for(let i=0;i<60;i++){x.fillStyle=`rgba(140,90,40,${.03+.05*r()})`;x.beginPath();x.ellipse(r()*W,r()*H,(20+60*r())*u,(10+26*r())*u,r()*3,0,7);x.fill()}
  if(k==='luth'){const cx=W/2,cy=H*.40,R0=min(W,H)*.27;for(const [q,cl] of [[1.10,'#3a1f10'],[1.04,'#e8b545'],[.98,'#2a150b']]){x.fillStyle=cl;x.beginPath();x.arc(cx,cy,R0*q,0,7);x.fill()}x.strokeStyle='#8a5a2c';x.lineWidth=2.4*u;for(let i=0;i<16;i++){const w=i*PI/8;x.beginPath();x.moveTo(cx+R0*.16*cos(w),cy+R0*.16*sin(w));x.quadraticCurveTo(cx+R0*.6*cos(w+.5),cy+R0*.6*sin(w+.5),cx+R0*.94*cos(w),cy+R0*.94*sin(w));x.moveTo(cx+R0*.16*cos(w),cy+R0*.16*sin(w));x.quadraticCurveTo(cx+R0*.6*cos(w-.5),cy+R0*.6*sin(w-.5),cx+R0*.94*cos(w),cy+R0*.94*sin(w));x.stroke()}x.fillStyle='#a9713c';x.beginPath();x.arc(cx,cy,R0*.17,0,7);x.fill()}
  const ligne=H*.80;if(k==='flute'){const g2=x.createLinearGradient(0,ligne-H*.17,0,ligne+H*.17);g2.addColorStop(0,'#6b3a1a');g2.addColorStop(.28,'#d39a5c');g2.addColorStop(.6,'#a4672f');g2.addColorStop(1,'#3f1f0c');x.fillStyle=g2;x.fillRect(0,ligne-H*.16,W,H*.32);for(const X9 of [.018,.965]){x.fillStyle='#e8b545';x.fillRect(W*X9,ligne-H*.17,W*.018,H*.34)}}
  if(k==='luth'){x.fillStyle='#2a150b';x.fillRect(0,ligne-5*u,W,10*u);x.fillStyle='#f3e2bd';x.fillRect(0,ligne-5*u,W,2.4*u)}
  for(let i=0;i<5;i++){const X9=(i+.5)*W/5,q=min(W/5*.36,H*.13);if(k==='flute'){x.fillStyle='#1c0c05';x.beginPath();x.ellipse(X9,ligne,q*.72,q*.62,0,0,7);x.fill();x.strokeStyle='#f0c78a66';x.lineWidth=2*u;x.beginPath();x.ellipse(X9,ligne+1.5*u,q*.76,q*.66,0,.2,2.9);x.stroke()}else if(k==='tambour'){const s=[1.0,.92,.84,.76,.68][i];x.fillStyle='#7a4a2a';x.beginPath();x.arc(X9,ligne-H*.04,q*1.32*s,0,7);x.fill();x.fillStyle='#f6ead0';x.beginPath();x.arc(X9,ligne-H*.04,q*1.16*s,0,7);x.fill();x.strokeStyle='#e8b545';x.lineWidth=3*u;x.beginPath();x.arc(X9,ligne-H*.04,q*1.25*s,0,7);x.stroke()}
   x.fillStyle=tons[i];x.globalAlpha=.9;x.beginPath();x.arc(X9,H-13*u,5*u,0,7);x.fill();x.globalAlpha=1}
  if(k!=='tambour'&&G.mode==='libre'){x.strokeStyle='#e8b54588';x.lineWidth=1.6*u;x.setLineDash([7*u,6*u]);x.beginPath();x.moveTo(12*u,H*.46);x.lineTo(W-12*u,H*.46);x.stroke();x.setLineDash([])}
  const o=x.createLinearGradient(0,0,0,H);o.addColorStop(0,'#1a0a0655');o.addColorStop(.16,'#1a0a0600');o.addColorStop(.9,'#1a0a0600');o.addColorStop(1,'#1a0a0677');x.fillStyle=o;x.fillRect(0,0,W,H);x.restore();x.lineWidth=5*u;x.strokeStyle='#2a140a';rr(3*u,3*u,W-6*u,H-6*u,19*u);x.stroke();x.lineWidth=2*u;x.strokeStyle='#e0ac48';rr(5.5*u,5.5*u,W-11*u,H-11*u,17*u);x.stroke();fond={c,mode:G.mode==='libre'}}
 function dessiner(){
  if(!C2||!G)return;tailler();if(!fond||fond.mode!==(G.mode==='libre'))peindreFond();const x=C2.getContext('2d'),W=C2.width,H=C2.height,u=E2,g=G,ligne=H*.80,v=H*.235,R0=min(W/5*.30,H*.115);x.clearRect(0,0,W,H);x.drawImage(fond.c,0,0)
  for(let i=0;i<5;i++){const X9=(i+.5)*W/5;if(g.k==='luth'){const A9=g.V[i]*7*u*sin(g.t*92+i),e=(4.2-.55*i)*u;for(const [w,c] of [[e+2.4*u,'#2a150b99'],[e,'#f7e3a4']]){x.lineWidth=w;x.strokeStyle=c;x.beginPath();x.moveTo(X9,6*u);x.quadraticCurveTo(X9+A9,H*.45,X9,ligne);x.lineTo(X9,H-22*u);x.stroke()}}
   else if(g.k==='flute'&&g.V[i]>.03){x.globalAlpha=min(1,g.V[i]);const q=x.createRadialGradient(X9,ligne,2*u,X9,ligne,R0*1.7);q.addColorStop(0,'#fff3c8');q.addColorStop(1,'#ffcf6a00');x.fillStyle=q;x.fillRect(X9-R0*2,ligne-R0*2,R0*4,R0*4);x.globalAlpha=1}
   else if(g.k==='tambour'&&g.V[i]>.03){x.globalAlpha=g.V[i]*.8;x.lineWidth=4*u;x.strokeStyle=tons[i];x.beginPath();x.arc(X9,ligne-H*.04,R0*(1+1.1*(1-g.V[i])),0,7);x.stroke();x.globalAlpha=1}
   if(g.mode==='air'){x.lineWidth=3*u;x.strokeStyle=tons[i];x.globalAlpha=.75+.25*g.flash[i];x.beginPath();x.arc(X9,ligne-(g.k==='tambour'?H*.04:0),R0*(1.05+.35*g.flash[i]),0,7);x.stroke();x.globalAlpha=1}}
  if(g.mode==='air'){const L0=ligne-(g.k==='tambour'?H*.04:0)
   for(const o of g.P.N){if(!o.pouce||o.fait===1)continue;const y=L0-(o.q-g.b)*v;if(y<-R0*2)break;if(y>H+R0)continue;const X9=(o.c+.5)*W/5,m=o.fait<0?.28:1;x.globalAlpha=m;if(o.d>1.4&&g.k!=='tambour'){x.fillStyle=tons[o.c]+'88';const h=(o.d-.4)*v;x.fillRect(X9-R0*.30,y-h,R0*.60,h)}x.fillStyle='#24100a';x.beginPath();x.arc(X9,y,R0*.98,0,7);x.fill();x.fillStyle=tons[o.c];x.beginPath();x.arc(X9,y,R0*.84,0,7);x.fill();x.fillStyle='#fff8';x.beginPath();x.ellipse(X9-R0*.26,y-R0*.34,R0*.28,R0*.17,-.6,0,7);x.fill();x.globalAlpha=1}
   if(g.b<0){x.fillStyle='#fff1c4';x.strokeStyle='#2a0c06';x.lineWidth=7*u;x.font=`${H*.34}px Rocker,Georgia,serif`;x.textAlign='center';x.textBaseline='middle';const s=String(max(1,min(4,Math.ceil(-g.b))));x.strokeText(s,W/2,H*.40);x.fillText(s,W/2,H*.40)}
   x.font=`${max(17,H2*.085)*u}px Germania,sans-serif`;x.textAlign='center';for(const o of g.mots){const k=o.t/.7;x.globalAlpha=1-k*k;x.lineWidth=5*u;x.strokeStyle='#2a0c06';x.fillStyle=o.e===2?'#ffe38a':o.e?'#fff1d0':'#e8c9a4';const X9=(o.c+.5)*W/5,y=L0-R0*1.7-26*u*k,bord=x.measureText(o.s).width/2+16*u,X8=clamp(X9,bord,W-bord);x.strokeText(o.s,X8,y);x.fillText(o.s,X8,y)}x.globalAlpha=1}}
 // ---- Clavier et manette ------------------------------------------------------------------------------------------------------------------------------------------------------------------------
 const touches=['Digit1','Digit2','Digit3','Digit4','Digit5'],autres=['KeyD','KeyF','KeyG','KeyH','KeyJ'],voie=k=>{const i=touches.indexOf(k);return i>=0?i:autres.indexOf(k)}
 if(dom&&typeof document.addEventListener==='function'){
  document.addEventListener('keydown',e=>{
   if($('#menu').open||paused||['INPUT','SELECT','TEXTAREA'].includes(e.target?.tagName)||e.altKey||e.ctrlKey||e.metaKey)return;const k=e.code;if(!G){if(k==='KeyL'&&!e.repeat&&purse.instruments.length&&L.peut()){e.preventDefault();e.stopImmediatePropagation();enableAudio();L.ouvrir()}return}
   const c=voie(k);if(c>=0){if(!e.repeat){G.tenus.get(k)?.lacher?.();G.tenus.set(k,L.frapper(c,e.shiftKey)||{})}}else if(k==='Escape'||k==='KeyL')L.fermer();else if(k==='Enter'||k==='Space')L.suivre(G.air);else if(k==='ArrowRight'||k==='ArrowLeft'){const i=L.airs.indexOf(G.air);L.suivre(L.airs[floorMod(i+(k==='ArrowRight'?1:-1),L.airs.length)])}else return
   e.preventDefault();e.stopImmediatePropagation()},{capture:true});document.addEventListener('keyup',e=>{if(!G)return;const o=G.tenus.get(e.code);if(o){if(G.mode!=='air')o.lacher?.();G.tenus.delete(e.code)}},{capture:true})}
 // À la manette : ← ↑ → X A sont les cinq voies, Y change d'air, B range l'instrument.
 depart.quand(()=>{if(typeof manette!=='object'||L.manette)return;L.manette=1;const p0=manette.pas,avant=new Array(17).fill(0),V9=[[14],[12,13],[15],[2],[0]];manette.pas=(g,d)=>{const la=i=>{const b=g.buttons?.[i];return (typeof b==='number'?b:b?max(+b.value||0,b.pressed?1:0):0)>.5?1:0},et=avant.map((_,i)=>la(i));if(!G||$('#menu').open){et.forEach((v,i)=>avant[i]=v);p0(g,d);return}
   V9.forEach((L9,c)=>{const v=L9.some(i=>et[i]),w=L9.some(i=>avant[i]),k='m'+c;if(v&&!w){enableAudio();G.tenus.get(k)?.lacher?.();G.tenus.set(k,L.frapper(c,et[5]||et[4])||{})}else if(!v&&w){if(G.mode!=='air')G.tenus.get(k)?.lacher?.();G.tenus.delete(k)}});const neuf=i=>et[i]&&!avant[i];if(neuf(1))L.fermer();else if(neuf(3)){const i=L.airs.indexOf(G.air);L.suivre(G.mode==='libre'?G.air:L.airs[(i+1)%L.airs.length])}else if(neuf(9))togglePause();et.forEach((v,i)=>avant[i]=v)}})
 // ---- Chez Florimond ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
 wares.instruments={label:'Instruments',items:{}};if(!cadran12.malle.tabs.includes('instruments'))cadran12.malle.tabs.push('instruments')
 let vu=null
 panes.instruments=(body,cta)=>{
  const k=L.instruments[trying]?trying:vu||Object.keys(L.instruments).find(k=>!L.a(k))||'luth',o=L.instruments[k],su=L.a(k),manque=o.prix-purse.coins;body.className='pane mimes12';const g=make('div','grille12 trois12');g.append(...Object.entries(L.instruments).map(([id,q])=>{const b=make('button','ware'+(id===k?' on':'')+(L.a(id)?' mine':''));b.type='button';b.setAttribute('aria-pressed',String(id===k));b.append(make('i','ico12 i-'+q.ico),make('span','',q.nom),make('small','',L.a(id)?'À toi':q.prix+' pièces'));b.onclick=()=>{trying=vu=id;const y=body.scrollTop;renderSheet();body.scrollTop=y;essayer(id)};return b}))
  const l=make('div','airs12');l.append(make('h3','','Les airs que l’on joue ici'),...L.airs.map(n=>{const p=make('div','air12');const e=make('span','etoiles12');for(let i=1;i<4;i++)e.append(make('i',i<=(purse.airs[n]||0)?'la12':''));p.append(make('b','',Z.airs[n].nom),e,make('small','',Z.airs[n].sous));return p}));body.replaceChildren(g,l)
  $('#sheetNote').textContent=o.note;cta.hidden=false;cta.disabled=su||manque>0;cta.textContent=su?'À toi':manque>0?'Il te manque '+manque+' pièces':'Acheter · '+o.prix;cta.onclick=()=>{if(!L.acheter(k))return;coinSound();cheer(.5);essayer(k);renderSheet()}}
 // Quelques notes pour entendre : l'instrument dans les mains, le temps d'une phrase.
 const essayer=k=>{poserTout();M.jouer(a,L.instruments[k].mime);L.essai={k,t:0,n:0};L.coup=[0,0]}
 {const s0=roam.step;roam.step=d=>{s0.call(roam,d);const e=L.essai;if(e){if(!sheet||sheet.tab!=='instruments'){L.essai=null;poserTout();if(!G&&a.mime12&&/^(luth|flute|tambour)12$/.test(a.mime12.cle))M.oublier(a)}else{e.t+=d;L.b=e.t*1.9;L.coup[0]*=Math.exp(-d*9);L.coup[1]*=Math.exp(-d*13);tenir(a,e.k);const n=floor((e.t-.35)/.26);if(n>=0&&n<8&&n!==e.der){e.der=n;const c=[0,2,3,4,3,2,1,0][n];L.coup[e.k==='tambour'?n%2:0]=1;L.case=c-2;if(e.k==='tambour'){const [m,v]=[['peau12',.9],['bord12',1],['bord12',1.2],['grelot12',1]][n%4];if(audioOn())grenier.voix(m,{g:.8,v})}else if(e.k==='flute')Z.souffler(gamme[c]+12,.55,0,.24);else Z.pincer(gamme[c],.9)}}}}}
 // ---- La roue porte les instruments à son bord ------------------------------------------------------------------------------------------------------------------------------------------------------
 cadran12.sac.push(...Object.entries(L.instruments).map(([k,o])=>({cle:k,ico:o.ico,nom:o.nom,si:()=>L.a(k)&&roam.active,fait:()=>L.ouvrir(k)})))
 listeners.push(name=>{if((name==='round'||name==='town')){if(G)L.fermer();poserTout();L.essai=null}})
 // Un autre joueur joue : on voit son instrument, et l'on entend l'air de loin.
 {const p0=M.effets;M.effets=d=>{p0(d);for(const p of crew){const k=p.mime12?.cle,i=/^(luth|flute|tambour)12$/.exec(k||'')?.[1];if(p.id&&i&&!G&&!p.mime12.sort)tenir(p,i)}}}
}
//@@ concours.js
'use strict'
// Le concours des compagnons. Une petite piste sur la grande place, trois épreuves, trois juges qui ne sont jamais d'accord, et un public attendri.
//   1. Le bon élève : on demande trois tours, on trace le geste du pouce (ou l'on touche le bouton).
//   2. Le parcours : il court tout seul, zigzague, et saute quand on touche l'écran. Le cercle au sol se ferme : c'est le moment.
//   3. Le grand numéro : deux tours au choix. Les juges aiment ce qu'ils n'ont pas encore vu.
// Pas de droit d'entrée, rien à perdre : tout le monde repart avec une cocarde, et la plus belle reste. Rien n'aide en duel.
//   concours12.inscrire() · .ouvrir() · purse.concours = { bête: 1 bronze, 2 argent, 3 or }
const concours12={en:null,medailles:['','bronze','argent','or']}
{
 const K=concours12,D=dressage12,X=complices12,M=mimes12,Z=menestrel12,E9=echos12,O=D.outils,riche=!R.software,dom=typeof document.createElement==='function'&&!!document.body
 const ranger=()=>{const o=purse.concours,r={};if(o&&typeof o==='object')for(const k in wares.compagnon.items)if(k!=='seul'&&+o[k]>0)r[k]=clamp(floor(+o[k]),1,3);purse.concours=r};suitesBourse.push(ranger);ranger()
 K.medaille=(k=X.kind())=>purse.concours[k]||0
 // ---- La piste : tout se compte depuis son milieu, u vers la porte de la Mer, v vers le nord ------------------------------------------------------------------------
 const C0=K.lieu={x:9.6,z:66.5,panneau:[13.6,70.4]},T2=(u,v)=>({x:C0.x+u,z:C0.z+v}),W2=(u,v)=>toWorld(C0.x+u,C0.z+v),cap=(du,dv)=>gateAngle+atan2(-du,-dv)
 const BLEU=0x2a4f9e,ROUGE=0xb3241b,CREME=0xf6ead0,OR=0xf0b43a,BOIS=0x8a5a2f
 let decor=null,agres=null,barres=null,marque=null;const pancartes=[],bz=new T.Object3D()
 // Trois rangs : le zigzag, les haies, puis le cerceau et l'estrade.
 const V1=-1.55,V2=.05,V3=1.65,poteaux=[-2.6,-1.5,-.4,.7,1.8],haies=[1.9,.2,-1.5],cerceau=-.5,estrade=2.55
 function batir(){
  if(decor)return;decor=group(town);agres=group(town);decor.visible=agres.visible=false;const M9=new Mason(),r=dice(77)
  // La table des juges, sa nappe, sa coupe, et la bannière à la patte.
  M9.at(C0.x+3.95,0,C0.z,0,()=>{M9.box(0,.56,0,.62,.05,3.5,BOIS,3);M9.box(-.30,.29,0,.03,.54,3.46,BLEU,9);M9.box(-.318,.06,0,.012,.05,3.46,OR);M9.box(-.318,.50,0,.012,.03,3.46,OR);for(const s of [-1,1])M9.box(0,.29,s*1.73,.60,.54,.03,BLEU,9);for(let i=0;i<9;i++)M9.ball(-.322,.10,-1.6+i*.4,.016,.030,.030,OR,0,7)
   M9.lathe(.02,.585,0,[[.075,0],[.078,.015],[.030,.030],[.022,.085],[.050,.105],[.105,.17],[.118,.27],[.110,.275],[.095,.18],[.020,.115]],OR,4,20);for(const s of [-1,1])M9.strand([[.02,.82,s*.11],[.02,.83,s*.17],[.02,.76,s*.175],[.02,.70,s*.09]],()=>.010,OR,0,6)
   for(const z of [-1.15,1.15]){M9.cyl(.02,.60,z,.040,.034,.05,0x5f8f6a,0,10);M9.ball(.02,.66,z,.055,.05,.055,0x6f9a45,6,8,{bump:.2});for(let i=0;i<5;i++)M9.ball(.02+.04*sin(i*1.26),.69+.012*(i%2),z+.04*cos(i*1.26),.018,.018,.018,i%2?0xf08fb4:0xffd86a,0,6)}})
  for(const s of [-1,1]){M9.cyl(C0.x+5.05,1.35,C0.z+s*2.15,.055,.045,2.7,BOIS,3,9);M9.ball(C0.x+5.05,2.75,C0.z+s*2.15,.085,.085,.085,OR,4,10)}
  M9.at(C0.x+5.03,2.18,C0.z,0,()=>{M9.box(0,0,0,.03,.80,3.9,ROUGE,9);for(const y of [-.37,.37])M9.box(-.018,y,0,.012,.045,3.9,OR);for(const s of [-1,1])M9.sheet([[0,-.40,s*1.95],[0,-.40,s*1.15],[0,-.72,s*1.55]],ROUGE,9);const p=(y,z,ry,rz)=>M9.ball(-.022,y,z,.012,ry,rz,CREME,0,14);p(-.06,0,.13,.165);for(const [y,z,a,b] of [[.13,-.20,.075,.055],[.20,-.075,.085,.058],[.20,.075,.085,.058],[.13,.20,.075,.055]])p(y,z,a,b);for(const s of [-1,1])for(let i=0;i<5;i++){const w=i*tau/5;M9.ball(-.022,.045*cos(w)*2.0,s*1.05+.045*sin(w)*2.0,.010,.030,.030,OR,0,7)}})
  // Une corde basse entre des piquets peints ; elle s'ouvre du côté d'où l'on regarde.
  const P=[[-4.7,-1.2],[-4.7,.8],[-4.7,2.5],[-2.6,2.62],[-.4,2.62],[1.8,2.62],[3.5,2.62]],Q=[[-1.8,-2.45],[.2,-2.45],[2.0,-2.45],[3.5,-2.45]];for(const L of [P,Q])L.forEach(([u,v],i)=>{const {x,z}=T2(u,v);M9.cyl(x,.22,z,.042,.036,.44,i%2?ROUGE:CREME,0,9);M9.ball(x,.47,z,.055,.055,.055,OR,4,9);if(i){const q=T2(...L[i-1]),pt=[];for(let j=0;j<=7;j++){const k=j/7;pt.push([mix(q.x,x,k),.38-.12*4*k*(1-k),mix(q.z,z,k)])}M9.strand(pt,()=>.016,0xd9b98a,0,6)}})
  for(const [p,q] of [[[-4.7,2.5],[5.05,2.15]],[[5.05,-2.15],[3.5,-2.45]]]){const A9=T2(...p),B9=T2(...q);M9.cyl(A9.x,1.25,A9.z,.035,.03,2.5,BOIS,3,8);craft.bunting(M9,[A9.x,2.42,A9.z],[B9.x,2.62,B9.z],.55,r)}
  // Un tapis rond pour les deux épreuves où l'on reste sur place. On vient de le dérouler : la neige n'a pas eu le temps de le couvrir (uSec18, neige.js).
  M9.cyl(C0.x+.3,.012,C0.z,1.75,1.75,.022,CREME,9,40);M9.cyl(C0.x+.3,.016,C0.z,1.60,1.60,.022,BLEU,9,40);M9.cyl(C0.x+.3,.020,C0.z,1.18,1.18,.022,CREME,9,36);M9.cyl(C0.x+.3,.024,C0.z,1.08,1.08,.022,ROUGE,9,36)
  M9.build(decor)
  const A9=new Mason();poteaux.forEach((u,i)=>{const {x,z}=T2(u,V1);A9.cyl(x,.03,z,.13,.10,.06,BOIS,3,12);for(let j=0;j<6;j++)A9.cyl(x,.14+j*.17,z,.028,.028,.17,j%2?ROUGE:CREME,0,9);A9.sheet([[x,1.09,z],[x,.90,z],[x+.24,.995,z+.02]],i%2?OR:BLEU,9)})
  haies.forEach((u,i)=>{const {x,z}=T2(u,V2);for(const s of [-1,1]){A9.cyl(x,.02,z+s*.56,.12,.10,.04,BOIS,3,10);A9.cyl(x,.23,z+s*.56,.038,.034,.42,i%2?BLEU:ROUGE,0,9);A9.ball(x,.47,z+s*.56,.05,.05,.05,OR,4,9);A9.box(x-.045,.27,z+s*.53,.05,.02,.08,OR)}})
  {const {x,z}=T2(cerceau,V3);A9.lathe(x,.63,z,[[.415,-.022],[.462,-.022],[.462,.022],[.415,.022],[.415,-.022]],CREME,0,36,{rz:PI/2});for(let i=0;i<26;i++){const w=i*tau/26;A9.ball(x+.012*(i%2?1:-1),.63+.44*cos(w),z+.44*sin(w),.040,.040,.040,[0x6f9a45,0xf08fb4,0x86ad4e,0xffd86a][i%4],i%2?0:6,7)}for(const s of [-1,1]){A9.cyl(x,.33,z+s*.47,.024,.022,.66,BOIS,3,8);A9.cyl(x,.02,z+s*.47,.12,.10,.04,BOIS,3,10)}}
  {const {x,z}=T2(estrade,V3);A9.cyl(x,.17,z,.60,.56,.34,ROUGE,9,28);A9.cyl(x,.335,z,.60,.60,.03,OR,0,28);A9.cyl(x,.03,z,.63,.62,.05,OR,0,28);for(let i=0;i<10;i++){const w=i*tau/10;A9.ball(x+.585*sin(w),.17,z+.585*cos(w),.032,.032,.032,CREME,0,7)}}
  A9.build(agres)
  if(riche){const g=new X.outils.Couture(null);for(let i=0;i<6;i++)g.tour(V(0,0,-.54+i*.18),V(0,0,1),[[.021,0],[.021,.18]],i%2?0xd8443a:0xf8efdc,10);barres=new T.InstancedMesh(g.nue(),new T.MeshPhongMaterial({vertexColors:true,side:T.DoubleSide}),3);barres.frustumCulled=false;barres.castShadow=true;town.add(barres)
   marque=new T.Mesh(new T.RingGeometry(.86,1,40).rotateX(-PI/2),new T.MeshBasicMaterial({color:0xffd86a,transparent:true,opacity:.95,depthWrite:false,fog:false}));marque.visible=false;marque.renderOrder=4;town.add(marque)
   for(let i=0;i<3;i++){const c=document.createElement('canvas');c.width=c.height=160;const x=new T.CanvasTexture(c);x.colorSpace=T.SRGBColorSpace;const s=new T.Group(),m=new T.Mesh(new T.PlaneGeometry(.52,.52),new T.MeshBasicMaterial({map:x,transparent:true,fog:false}));s.add(m,new T.Mesh(new T.CylinderGeometry(.014,.014,.42,8).translate(0,-.42,-.01),new T.MeshPhongMaterial({color:0x8a5a2f})));s.visible=false;world.add(s);pancartes.push({s,c,x,k:0,n:null})}}
 }
 const chiffre=(p,n)=>{const x=p.c.getContext('2d'),c=80;x.clearRect(0,0,160,160);for(const [q,f] of [[78,'#3a1c10'],[73,'#f0b43a'],[65,'#7a2018'],[61,'#f8ecd0']]){x.fillStyle=f;x.beginPath();x.arc(c,c,q,0,7);x.fill()}x.font='92px Rocker,Georgia,serif';x.textAlign='center';x.textBaseline='middle';x.fillStyle=n>=10?'#b3241b':'#3a1c10';x.fillText(String(n),c,c+7);p.x.needsUpdate=true}
 // ---- Les juges : une exigeante, un tendre, et un enfant qui met dix à tout le monde ----------------------------------------------------------------------------------------
 const envies=[['odile','isaure','clarisse','anselme','brune','maelle'],['perrine','jehanne','colas','basile','thibaud','mahaut'],['lison','milo','nine','ysee']]
 const mots=[
  {10:'Je n’ai rien à redire. C’est très désagréable.',9:'Du beau travail. J’ai vu une oreille de travers.',8:'C’est bien. J’attendais mieux de cette queue.',7:'Il manque un peu de tenue. Et de peigne.',0:'Hum. On travaillera.'},
  {10:'J’ai pleuré dans mon tablier !',9:'Quel amour ! On peut le caresser ?',8:'Oh, la bonne bête. Oh, la bonne bête !',0:'Il a essayé de tout son cœur, et ça se voit.'},
  {10:'DIX ! Dix, dix, dix !',9:'Neuf, parce que dix c’est pour quand il me lèchera.',0:'Moi je mets huit. Je ne sais pas compter plus bas.'}]
 const phrase=(i,n)=>{const L=mots[i];for(const s of Object.keys(L).map(Number).sort((p,q)=>q-p))if(n>=s)return L[s];return ''}
 const inviter=()=>{const loin=n=>hypot(n.x-C0.x,n.z-C0.z),venir=n=>{const e=n.jour;if(n.id==='florimond'||!e||n.x<-60||n.fixe0||n.cause||n.service12||e.dedans||!['chez','sort','va'].includes(e.etat))return false;auPoste7(n);return E9.dispo(n,99)}, // la place est vide, de bonne heure : on vient de chez soi, un concours ne se manque pas
   libres=folk.filter(n=>E9.dispo(n,99)&&n.id!=='florimond');for(const id of envies.flat()){if(libres.length>=10)break;const n=folk.find(n=>n.id===id);if(n&&!libres.includes(n)&&venir(n))libres.push(n)}libres.sort((p,q)=>loin(p)-loin(q));const J9=[];for(const L of envies){const n=L.map(id=>libres.find(n=>n.id===id&&!J9.includes(n))).find(Boolean)||libres.filter(n=>!J9.includes(n))[0];if(n)J9.push(n)}
  const gens=J9.map((n,i)=>({n,...T2(4.55,(i-1)*1.12),fait:'ecoute12',juge:i})),reste=libres.filter(n=>!J9.includes(n));for(const [u,v] of [[-2.7,3.15],[2.05,3.2],[-1.75,3.4],[3.1,3.1],[-5.35,1.5],[-3.7,3.2],[-5.45,.1]]){const p=T2(u,v),n=reste[0];if(!n)break;if(!placeLibre(p.x,p.z,.3,n,true))continue;reste.shift();gens.push({n,...p,fait:'ecoute12'})}
  E9.reunir({x:C0.x+.3,z:C0.z,loin:6,gens});return J9}
 const publicFait=(f,s=2.4)=>{const B=E9.bal;if(!B?.public)return;for(const q of B.gens)q.fait=f;later(()=>{for(const q of B.gens)q.fait='ecoute12'},s*1000)}
 // ---- S'inscrire ---------------------------------------------------------------------------------------------------------------------------------------------------------------
 const pret=k=>k?X.de(k).su.filter(n=>D.tours[n]&&!D.tours[n].fait):[]
 K.inscrire=()=>{
  const k=X.kind(),L=pret(k),n=X.nom(k),m=K.medaille(k);if(!k){speak('Le concours des compagnons','Trois épreuves, trois juges. Il ne te manque qu’un compagnon : la Ménagerie est au bout de la place.',[['J’y cours',hush]]);return false}
  if(L.length<3){speak('Le concours des compagnons',n+' connaît '+(L.length?L.length+' tour'+(L.length>1?'s':''):'encore zéro tour')+'. Il en faut trois pour entrer en piste. Touche la patte, en haut, pour lui en apprendre.',[['D’accord',hush]]);return false}
  speak('Le concours des compagnons',m?n+' a déjà la cocarde '+(m===3?'d’or':m===2?'d’argent':'de bronze')+'. On recommence, pour le plaisir'+(m<3?' et pour mieux':'')+' ?':'Trois épreuves, trois juges, et du public. '+n+' est prêt ?',[['En piste !',()=>{hush();K.ouvrir()}],['Plus tard',hush]]);return true}
 K.ouvrir=()=>{
  if(K.en||!roam.active||roomNow||pretManque())return false;veil(()=>{
   closeSheet();hush();if(D.S)D.fermer();if(a.ride)dismount(a,true);batir();const p=W2(.3,-.55);Object.assign(a,{x:p.x,z:p.z,h:cap(0,1)});here=T2(.3,-.55);a.floor=ground(here.x,here.z);for(const l of a.legs){l.px=null;l.swing=null}a.cape.reset?.();yaw=cap(1,0);const q=pals.get(a),w=W2(.0,.75);if(q){Object.assign(q,{x:w.x,z:w.z,y:level(w.x,w.z),pace:0,epaule12:0});if(q.bete){q.bete.x=null;q.bete.geste=''}}
   if(!D.ouvrir({h:cap(0,1)})){say('Reviens quand '+X.nom()+' sera disponible',3);return}
   libererPiste();decor.visible=true;agres.visible=false;airs.uSec18?.value.set(C0.x+.3,C0.z,1,3.2);K.en={k:X.kind(),e:'intro',t:0,ep:0,notes:[],vus:new Set(),pts:[],juges:inviter(),lance:0};E9.bal&&(E9.bal.loin=6);panneaux();O.mot('Le concours commence ! Première épreuve : le bon élève.');roulement();signal('concours',{ouvre:1,k:K.en.k})});return true}
 const pretManque=()=>pret(X.kind()).length<3,roulement=()=>{for(let i=0;i<7;i++)later(()=>grenier.voix?.('peau12',{g:.5+.06*i,v:1+.04*(i%2)}),i*95)}
 K.fermer=()=>{const C=K.en;if(!C)return;K.en=null;K.montre=0;if(K.apres){const s=K.apres;K.apres='';later(()=>say(s,4.2),700)}{const q=pals.get(a);if(q){q.essai12=undefined;X.habiller()}}if(decor)decor.visible=agres.visible=false;airs.uSec18?.value.set(0,0,0,0);if(barres)barres.visible=false;if(marque)marque.visible=false;for(const p of pancartes){p.s.visible=false;p.n=null}if(U2)U2.hidden=true;if(E9.bal?.public)E9.finir(false);alleger();signal('concours',{ouvre:0})}
 listeners.push((name,e)=>{if(name==='dressage'&&!e.ouvre&&K.en)K.fermer()})
 // Personne ne traverse la piste : qui s'y trouve s'efface, un chevalier de passage est prié de se mettre derrière la corde.
 const dedans=(x,z)=>x>C0.x-4.9&&x<C0.x+5.3&&z>C0.z-2.7&&z<C0.z+2.85;D.gene=n=>!!K.en&&dedans(n.x,n.z)
 const libererPiste=()=>{let i=0;for(const p of crew)if(p!==a){const q=toTown(p.x,p.z);if(dedans(q.x,q.z)){const w=W2(-3.6+1.3*i++,3.5);p.x=w.x;p.z=w.z;for(const l of p.legs){l.px=null;l.swing=null}p.cape?.reset?.()}}}
 // ---- Les demandes : le tour qu'il faut, et tracé du pouce, c'est plus beau ----------------------------------------------------------------------------------------------------------
 {const d0=D.demander,t0=D.tracer,c0=D.caresser,f0=D.friandise;let pouce=false;D.tracer=c=>{pouce=true;try{return t0(c)}finally{pouce=false}};D.caresser=()=>K.en?false:c0();D.friandise=()=>{if(K.en){O.mot('Pas de friandise en piste : les juges regardent.');return false}return f0()}
  D.demander=n=>{const C=K.en,S=D.S;if(!C)return d0(n);if(C.passe===n){C.passe=null;return d0(n)}if(!S||S.etat!=='attend'||C.lance||!['demande','numero'].includes(C.e))return false
   const haut=S.haut;if(!X.de(C.k).su.includes(n)||D.tours[n]?.fait)return false;if(!d0(n))return false;if(haut)C.passe=n;C.lance=1;C.fini=0
   if(C.e==='demande'){const ok=n===C.n;C.pts.push(ok?(C.reste>4.8?10:8.6)-(pouce?0:.8):5.5);C.bon=ok;if(!ok)O.mot('Ce n’était pas ça… Mais c’était joli.')}
   else C.pts.push(clamp(7.2+D.tours[n].coeur+(pouce?.3:0)-(C.vus.has(n)?1.3:0)-(C.choix.includes(n)?3:0),4,10)),C.choix.push(n)
   C.vus.add(n);return true}}
 const demande=()=>{const C=K.en,L=pret(C.k).filter(n=>n!=='epaule'&&!C.vus.has(n)),T9=L.length?L:pret(C.k).filter(n=>n!=='epaule');C.n=T9[floor(rand()*T9.length)];C.e='demande';C.t=0;C.reste=9;C.lance=0;C.bon=null;O.mot('« '+D.nomDe(C.n,C.k)+' ! » demande '+(C.juges[C.pts.length%C.juges.length]?.name||'la juge')+'.')}
 // ---- Noter --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
 const moyenne=L=>L.length?L.reduce((s,v)=>s+v,0)/L.length:4,juger=b=>[clamp(b>=9.55?10:Math.round(b-.75),3,10),clamp(Math.ceil(b+.15),4,10),b>=6.2?10:rand()<.5?9:8]
 K.juger=juger
 const noter=()=>{const C=K.en,b=moyenne(C.pts);C.notes.push(juger(b));C.pts=[];C.e='notes';C.t=0;C.montre=0;C.lance=0;agres.visible=false;if(barres)barres.visible=false;if(marque)marque.visible=false;if(D.S?.etat==='mode')D.sortir();D.entrer(VUEJ);O.mot(['Les juges ont vu. Les juges se penchent. Les juges chuchotent…','Quel parcours ! Les juges comptent sur leurs doigts…','Le public retient son souffle…'][C.ep])}
 // L'œil sur les juges, pendant qu'ils lèvent leurs notes.
 const VUEJ={get cap(){return cap(1,.05)},plan(){const s=camera.aspect||1.4,L=s>1?1:1.96,e=W2(4.5-3.35*L,s>1?-1.35:-3.05),c=W2(4.55,s>1?.05:-.14);return {e:[e.x,s>1?1.62:1.95,e.z],c:[c.x,1.28,c.z],vif:3.2}},mene(q,d,B,W){const p=W2(.75,.45),L=O.aller(q,p,3,d,{cap:cap(1,.1)});if(W)W.assis=L<.12&&!B.oiseau?1:0;const j=W2(4.5,0);if(B)B.vise=oeillade9(B,j.x,1.5,j.z);return null},pas(){},trait(){}}
 // ---- Le parcours ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
 // Le chemin, en points serrés : on y court à la distance s.
 const chemin=(()=>{const P=[],aj=(u,v)=>P.push([u,v]);for(let u=-3.9;u<=3.3;u+=.1){const i=(u+3.15)/1.1,k=ease(clamp((u+3.3)/.5))*(1-ease(clamp((u-2.1)/.6)));aj(u,V1+.36*k*sin(PI*i))}for(let i=0;i<=16;i++){const w=-PI/2+PI*i/16;aj(3.3+.8*cos(w),(V1+V2)/2+.8*sin(w))}for(let u=3.2;u>=-2.9;u-=.1)aj(u,V2);for(let i=0;i<=16;i++){const w=-PI/2+PI*i/16;aj(-2.9-.8*cos(w),(V2+V3)/2+.8*sin(w))}for(let u=-2.8;u<=estrade+.001;u+=.1)aj(u,V3)
  let s=0;const S=[0];for(let i=1;i<P.length;i++)S.push(s+=hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]));return {P,S,L:s}})()
 const ou=s=>{const {P,S}=chemin,i=clamp(S.findIndex(v=>v>=s),1,P.length-1),k=clamp((s-S[i-1])/max(1e-4,S[i]-S[i-1]));return {u:mix(P[i-1][0],P[i][0],k),v:mix(P[i-1][1],P[i][1],k),du:P[i][0]-P[i-1][0],dv:P[i][1]-P[i-1][1]}}
 const sDe=(u,v)=>{let b=0,D9=1e9;chemin.P.forEach((p,i)=>{const e=hypot(p[0]-u,p[1]-v);if(e<D9){D9=e;b=chemin.S[i]}});return b}
 // Les sauts : où est l'obstacle, d'où l'on s'élance, et de combien l'on monte.
 const sauts=K.sauts=[...haies.map((u,i)=>({k:'haie',i,s:sDe(u,V2),l:.62,h:.40})),{k:'cerceau',i:0,s:sDe(cerceau,V3),l:.66,h:.36},{k:'estrade',i:0,s:chemin.L-.02,l:.52,h:.34}]
 K.chemin=chemin;K.ou=ou
 let G=null
 const mots2=['Raté… mais quel style !','Bien !','Parfait !']
 const PARC={get cap(){const q=D.S?.q;return G?.dir??(q?angle(a,q):a.h)},plan(){ // un œil bas, de côté, à trois mètres : il court avec lui, un pas en avant, et montre l'obstacle qui vient
   const s=camera.aspect||1.4,L=s>1?1:1.42,q=D.S.q,g=G,p=toTown(q.x,q.z),u=p.x-C0.x,v=p.z-C0.z,av=g?.av??1,fini=g&&(g.e==='fin'||g.e==='rentre'),D9=(fini?2.5:3.0)*L,x=u+av*(fini?.9:1.35),e=W2(v<-.7?min(x,1.8):x,v-D9),c=W2(u+av*.62*(fini?.3:1),v+.10),y=max(0,q.y-level(q.x,q.z));return {e:[e.x,s>1?(fini?.98:.78):(fini?1.45:2.15),e.z],c:[c.x,.46+.45*y+.12*(L-1),c.z],vif:8,vifE:6}},
  mene(q,d,B,W){
   const g=G;if(!g)return null;if(g.e==='place'||g.e==='compte'){const o=ou(0),p=W2(o.u,o.v),L=O.aller(q,p,3.6,d,{cap:cap(o.du,o.dv)});if(L<.1){if(W)W.assis=g.e==='place'&&!B?.oiseau?1:0;if(B){B.vise=oeillade9(B,a.x,a.floor+1.4,a.z);if(g.e==='compte'&&!B.geste&&!B.oiseau)B.dire({chien:'jeu',chat:'guette',renard:'guette'}[C9()]||'fete')}}g.la=L<.12;return null}
   if(g.e==='fin'){const p=W2(estrade,V3);q.x=mix(q.x,p.x,min(1,d*8));q.z=mix(q.z,p.z,min(1,d*8));q.y=mix(q.y,level(q.x,q.z)+.35,min(1,d*14));q.pace=0;q.h+=angleDiff(cap(-1,-.6),q.h)*min(1,d*6);if(B){B.appui=q.y;if(!g.fier){g.fier=1;B.geste='';B.dire('fier12',1)}}if(W)W.assis=B?.oiseau?0:1;O.regard(B,'oeil');return null}
   // Il court. Un tour de rein à chaque poteau, un élan avant chaque haie.
   const fly=flyers.includes(q.kind),n=sauts[g.n],u=n?(g.s-n.s)/n.l:9,vite=g.s<7?2.7:3.35;g.v=mix(g.v,vite*(g.tombe>0?.35:1),min(1,d*5));g.tombe=max(0,g.tombe-d);const s0=g.s;g.s=min(chemin.L,g.s+g.v*d);const o=ou(g.s),p=W2(o.u,o.v);let h=0
   if(n&&u>-1&&u<1){if(!g.saut){g.saut=1;foley(700,300,.10,.06)}h=n.h*(1-u*u)+(n.k==='estrade'?.34*ease(clamp((u+1)/.9)):0)}
   q.x=p.x;q.z=p.z;q.pace=g.v;q.h+=angleDiff(cap(o.du,o.dv),q.h)*min(1,d*13);const sol=level(q.x,q.z);q.y=fly?mix(q.y,sol+.42,min(1,d*6)):sol;if(W)W.vol=fly?1:0;if(B){if(!fly&&g.saut&&u<1){B.x=null;B.arc12=clamp(-u,-1,1);if(B.geste!=='saut12')B.dire('saut12',1)}else if(B.geste==='saut12')B.geste='';B.vise=n?(()=>{const w=ou(min(chemin.L,g.s+1.2)),z=W2(w.u,w.v);return oeillade9(B,z.x,.5,z.z)})():null}
   if(n&&s0<n.s&&g.s>=n.s-.001||n&&n.k==='estrade'&&g.s>=chemin.L-.001){ // au-dessus de l'obstacle : c'était bien touché, ou non
    const e=g.touche;g.notes.push(e===2?10:e===1?8.3:5);O.mot(e?mots2[e]:n.k==='estrade'?'Un peu court ! Il grimpe quand même.':n.k==='haie'?'Patatras ! La barre est tombée. Il continue !':'Il a frôlé les fleurs…');if(e===2){cheer(.4);O.confettis({x:q.x,z:q.z},q.y+.5,10);for(const [i,f] of [784,1046].entries())later(()=>tone(f,f*1.01,.14,'triangle',.05),i*70)}else if(!e&&n.k==='haie'){g.barre[n.i]=.001;foley(900,300,.10,.16);later(()=>foley(700,260,.09,.12),240);g.tombe=.35}else foley(1200,420,.08,.06);g.n++;g.saut=0;g.touche=null
    if(g.n>=sauts.length){g.e='fin';g.x=0;O.poudre({x:q.x,y:.34,z:q.z},5);voix9(q.kind);cheer(.6);publicFait('bravo12')}}
   return [h,0]},
  trait(){K.sauter()},
  pas(d){
   const g=G,C=K.en;if(!g||!C)return;g.x+=d;g.av=mix(g.av??1,g.e==='court'?clamp(ou(min(chemin.L,g.s+.5)).du*12,-1,1):1,min(1,d*2.2));for(let i=0;i<3;i++)if(g.barre[i])g.barre[i]=min(1,g.barre[i]+d*3.2);const S=D.S
   if(g.e==='place'){ // le chevalier gagne le bord de la piste
    const p=W2(1.02,2.72),dx=p.x-S.ax,dz=p.z-S.az,L=hypot(dx,dz),v=min(L,2.1*d);g.dir=L>.35?atan2(-dx,-dz):undefined;if(L>.02){S.ax+=dx/L*v;S.az+=dz/L*v}else if(g.la||g.x>5){g.e='compte';g.x=0;g.c=-1}}
   else if(g.e==='compte'){const n=floor(g.x/.62);if(n!==g.c){g.c=n;if(n<3){O.mot(['Trois…','Deux…','Un…'][n]);tone(392,394,.12,'triangle',.06)}else{g.e='court';g.x=0;O.mot('Partez !');tone(784,790,.3,'triangle',.07);cheer(.35);const B=S.q.bete;if(B)B.geste='';M.jouer(a,'encourage12')}}}
   else if(g.e==='court'){if(!a.mime12)M.jouer(a,'encourage12')}
   else if(g.e==='fin'){if(!g.joie){g.joie=1;M.jouer(a,'joie12')}if(g.x>2.4){C.pts=g.notes;g.e='rentre';g.x=0}}
   else if(g.e==='rentre'){const p=W2(.3,-.55),dx=p.x-S.ax,dz=p.z-S.az,L=hypot(dx,dz),v=min(L,2.4*d);g.dir=L>.35?atan2(-dx,-dz):undefined;if(L>.02){S.ax+=dx/L*v;S.az+=dz/L*v}else{G=null;S.q.bete&&(S.q.bete.appui=null);noter();return}}
   bouger()},fin(){G=null;if(marque)marque.visible=false}}
 const C9=()=>K.en?.k
 // Toucher : juste avant l'obstacle, quand le cercle se ferme.
 K.sauter=()=>{const g=G;if(!g||g.e!=='court')return false;const n=sauts[g.n];if(!n||g.touche!==null&&g.touche!==undefined)return false;const e=(n.s-n.l-g.s)/max(.5,g.v);if(e>.62)return false;g.touche=abs(e)<.10?2:abs(e)<.24?1:0;Z.dit('mains12',a,{g:.6});return true}
 const bouger=()=>{ // le cercle au sol, et les barres
  const g=G;if(!g||!riche)return;const n=sauts[g.n];if(g.e==='court'&&n&&(g.touche??null)===null){const e=(n.s-n.l-g.s)/max(.5,g.v),o=ou(n.s-n.l);marque.visible=e<1.1&&e>-.25;const k=clamp(e/1.1),r=.34+.85*k;marque.position.set(C0.x+o.u,.035,C0.z+o.v);marque.scale.set(r,1,r);marque.material.color.setHex(abs(e)<.10?0xffffff:abs(e)<.24?0xffe9a0:0xf0b43a);marque.material.opacity=.35+.6*(1-k)}else marque.visible=false
  haies.forEach((u,i)=>{const k=g.barre[i],p=T2(u,V2),e=ease(k);bz.position.set(p.x+.16*e,mix(.29,.03,k*k),p.z+.05*e);bz.rotation.set(0,.35*e,0);bz.updateMatrix();barres.setMatrixAt(i,bz.matrix)});barres.instanceMatrix.needsUpdate=true}
 const parcourir=()=>{G={e:'place',x:0,s:0,v:0,n:0,saut:0,touche:null,notes:[],barre:[0,0,0],tombe:0};K.parcours=()=>G;agres.visible=true;K.monte=0;if(barres)barres.visible=true;if(a.mime12)M.finir(a);if(D.S?.etat==='mode')D.sortir();D.entrer(PARC);O.poudre({...W2(0,0),y:.05},8);foley(320,110,.16,.12);D.rang([{nom:'Saute !',trait:'<path d="M7 33C11 10 33 7 40 26"/><path d="M31.500 22.500L40.500 27.500L43.500 17.500"/><path d="M17 43V32M31 43V32M14 36H34"/>',on:true,fait:()=>K.sauter()}]);O.mot('Deuxième épreuve : le parcours. Touche quand le cercle se ferme !')}
 // ---- Le fil du concours -------------------------------------------------------------------------------------------------------------------------------------------------------------------------
 // En piste, l'écran ne garde que ce qui sert : pas de rangée de tours quand on ne demande rien, pas de friandises sous le nez des juges.
 let tenue19='';const alleger=()=>{const C=K.en,v=!C?'':['demande','numero','parcours'].includes(C.e)?'piste12k':'piste12k muet12k';if(v===tenue19||!dom)return;tenue19=v;const P=$('#dresse12');if(!P?.classList)return;P.classList.remove('piste12k','muet12k');if(!C)P.classList.remove('prix12k');if(v)P.classList.add(...v.split(' '))}
 D.crochets.push(d=>{
  const C=K.en,S=D.S;if(!C||!S)return;alleger();C.t+=d;if(agres.visible&&K.monte<1){K.monte=min(1,K.monte+d*2.6);agres.scale.set(1,ease(K.monte)*(1+.12*sin(PI*K.monte)),1);if(barres)barres.scale.copy(agres.scale)}
  if(C.e==='intro'){if(C.t>2.8)demande()}
  else if(C.e==='demande'){if(!C.lance){if(S.etat==='attend')C.reste-=d;if(C.reste<0){C.lance=2;C.fini=0;C.pts.push(4.4);S.q.bete?.dire('penche');O.mot(X.nom(C.k)+' attendait ton geste. On passe à la suite.')}}
   else if(S.etat==='attend'&&!C.passe&&(C.fini+=d)>(C.lance===2?1.8:.45)){if(C.pts.length>=3)noter();else demande()}}
  else if(C.e==='notes'){ // une note après l'autre, et chacun son mot
   const L=C.notes[C.ep],n=floor((C.t-1.3)/1.15);while(C.montre<=n&&C.montre<3){const i=C.montre++,v=L[i];O.mot('« '+phrase(i,v)+' »');lever(i,v);tone([523,587,659][i]*(v>=10?1.26:1),0,.22,'triangle',.06);if(v>=10){cheer(.3);publicFait('bravo12',1.6)}peindreNotes()}
   for(const p of pancartes)if(p.n!==null)p.k=min(1,p.k+d*4);if(C.t>6.0){for(const p of pancartes){p.n=null;p.s.visible=false}C.ep++;D.sortir();if(C.ep===1){C.e='parcours';parcourir()}else if(C.ep===2){C.e='numero';C.t=0;C.choix=[];C.lance=0;D.rangTours();O.mot('Dernière épreuve : le grand numéro. Deux tours, à toi de choisir !')}else terminer()}}
  else if(C.e==='numero'){if(!C.lance&&S.etat==='attend'&&(C.seul=(C.seul||0)+d)>14){ // personne ne lui demande rien : il improvise
    C.seul=0;const L=pret(C.k).filter(n=>!C.choix.includes(n)&&n!=='epaule'),n=L[floor(rand()*L.length)];if(n&&D.demander(n)){C.pts[C.pts.length-1]=6;O.mot(X.nom(C.k)+' en a assez d’attendre. '+X.nom(C.k)+' improvise !')}else C.pts.push(4),C.lance=1,C.fini=0}
   if(C.lance&&S.etat==='attend'&&!C.passe&&(C.fini+=d)>.5){C.lance=0;C.seul=0;if(C.pts.length>=2){noter()}else O.mot('Et pour finir ? Garde le plus beau pour la fin.')}}
  else if(C.e==='fin'){while(C.fil?.length&&C.t>=C.fil[0][0])C.fil.shift()[1]();if(C.t>8.6){C.e='';D.fermer();return}}
  const B=E9.bal;for(const [i,p] of pancartes.entries()){if(p.n===null)continue;const q=B?.gens.find(q=>q.juge===i)?.n,o=q?toWorld(q.x,q.z):W2(4.5,(i-1)*1.12),k=ease(p.k)*(1+.2*sin(PI*p.k));p.s.visible=true;p.s.position.set(o.x,(q?1.86*q.size*(q.hauteur||1):1.8)+.46*k-.1,o.z);p.s.scale.setScalar(max(.01,k));p.s.quaternion.copy(camera.quaternion);p.s.rotateZ(.06*sin(t*3+i))}
 })
 const lever=(i,v)=>{const p=pancartes[i];if(!p)return;p.n=v;p.k=0;chiffre(p,v)}
 const terminer=()=>{
  const C=K.en,k=C.k,T9=C.notes.flat().reduce((s,v)=>s+v,0),m=T9>=80?3:T9>=66?2:1,avant=K.medaille(k),neuf=m>avant,visite=partie.courante==='visite';C.total=T9;C.m=m;C.e='fin';C.t=0;if(neuf&&!visite)purse.concours[k]=m;K.montre=m
  const tot=t-(K.paye??-999)<240;K.paye=t;let n=visite?0:tot?2:[0,4,7,12][m];if(neuf&&!visite)n+=10*(m-avant);if(n)gain(n,'Le concours');X.gagne(k,tot?2:8,'concours');savePurse()
  // Le chevalier met un genou en terre et l'épingle lui-même ; l'œil est tout près. Puis il se relève, les poings au ciel, et la place avec lui.
  const S=D.S,B=S.q.bete;S.vue='remise';S.loin=.92;if(a.mime12)M.finir(a);M.jouer(a,'epingle12');if(B)B.geste='';C.fil=[
   [1.30,()=>{S.q.essai12='cocarde';X.habiller();O.confettis(S.q,S.q.y+.5,8);foley(1900,900,.05,.12);tone(1046,1568,.22,'triangle',.07);O.signe('coeur',S.q);if(neuf&&!visite&&!X.de(k).porte)X.de(k).porte='cocarde';savePurse();signal('cocarde',{k,m,total:T9})}],
   [1.75,()=>{O.mot(['','Une cocarde de bronze ! Le public l’adore déjà.','Une cocarde d’argent ! '+X.nom(k)+' marche sur des nuages.','La cocarde d’or ! La place entière est debout !'][m]);annoncer(m,T9);cheer(.5+.25*m);for(const [i,f] of [523,659,784,1046,1318].slice(0,3+m-1).entries())later(()=>tone(f,f*1.01,.26,'triangle',.06),i*130)}],
   [2.10,()=>B?.dire('fier12',-1)],[2.75,()=>{S.vue='podium';S.loin=1.02;M.jouer(a,'joie12');publicFait('vivat12',4);for(let i=0;i<2+m;i++)later(()=>D.S&&O.confettis(D.S.q,D.S.q.y+.9,22),i*420)}],[4.7,()=>{S.vue='remise';S.loin=.98}]]}
 // ---- L'écran : trois jetons sous le titre, et la cocarde à la fin -----------------------------------------------------------------------------------------------------------------------------------------
 let U2=null
 const panneaux=()=>{if(!dom)return;const P=$('#dresse12');if(!P)return;if(!U2){U2=make('div','notes12');P.append(U2)}U2.hidden=false;peindreNotes()}
 const peindreNotes=()=>{if(!U2||!K.en)return;const C=K.en;U2.replaceChildren(...['Le bon élève','Le parcours','Le numéro'].map((n,j)=>{const b=make('div','note12n'+(j===C.ep?' la12':'')),L=C.notes[j]||[],vu=j<C.ep?3:j===C.ep&&C.e==='notes'?C.montre:0;b.append(make('small','',n),make('b','',vu?String(L.slice(0,vu).reduce((s,v)=>s+v,0)):'·'));return b}))}
 const annoncer=(m,T9)=>{const P=dom&&$('#dresse12');if(!P)return;peindreNotes();P.classList.add('prix12k');const o=make('div','annonce12 cocarde12 m'+m);o.append(make('i','ico12 i-coupe'),make('b','',['','Cocarde de bronze','Cocarde d’argent','Cocarde d’or'][m]),make('span','',T9+' points sur 90'));P.append(o);setTimeout(()=>{o.remove();P.classList.remove('prix12k')},5200)}
 // ---- Il encourage, au bord de la piste ----------------------------------------------------------------------------------------------------------------------------------------------------------------------
 M.liste.encourage12={nom:'Encourager',T:0,fait(o,x){const k=ease(x/.35),b=x*2.1,s=sin(PI*b),l=abs(s);M.outils.vers(o.a,-.42-.10*s,.62+.34*max(0,s),-.44,k);M.outils.vers(o.b,.42-.10*s,.62+.34*max(0,-s),-.44,k);if(k>.3){o.ca=[-1,-.4,.1];o.cb=[1,-.4,.1]}o.haut=.05*l*k;o.bas=(.10-.05*l)*k;o.rz=-.05*s*k;o.rx=-.05*k;o.tz=.10*s*k;o.vif=1.9;for(const i of [0,1]){const g=i?1:-1;M.outils.pied(o,i,g*.27,.07*max(0,g*s),0,-.35*max(0,g*s),-.12*g)}const q=pals.get(a);if(q)o.ty=clamp(angleDiff(angle(a,q),a.h),-1,1)*k},bruit(p,x,une){const n=floor(x/2.6);une('a'+n,n*2.6+.4,()=>Z.dit('cri12',p,{g:.22,v:1.1+.08*(n%2)}))},mine:()=>'rire'}
 // ---- La cocarde : gagnée ici, portée partout -----------------------------------------------------------------------------------------------------------------------------------------------------------------------
 X.accessoires.cocarde={nom:'La cocarde du concours',coeur:9,si:k=>K.medaille(k)>0,cle:k=>K.montre||K.medaille(k),couper:(Q,M,k)=>X.atelier.cocarde(Q,M,K.montre||K.medaille(k)||1)} // sa forme : bourrelier.js
 {const o0=X.ouvert;X.ouvert=(k,kind=X.kind())=>X.accessoires[k]?.si?!!X.accessoires[k].si(kind):o0(k,kind)}
 // ---- Le panneau, au bord de la place : on le voit de loin, une patte et une cocarde peintes --------------------------------------------------------------------------------------------------------------------------------
 {const q9=quarter;quarter='coeur';const [px,pz]=C0.panneau,ry=.64;doors.push({id:'concours12',name:'Le concours des compagnons',x:px-sin(ry)*.95,z:pz-cos(ry)*.95,facing:ry,reach:1.5,open:()=>K.inscrire()})
  chantier(M9=>M9.at(px,ground(px,pz),pz,ry,()=>{
   for(const s of [-1,1]){M9.box(s*.40,.58,.0,.055,1.18,.05,BOIS,3,{rx:-.10});M9.box(s*.36,.52,.24,.05,1.08,.045,0x7a4d2c,3,{rx:.24})}
   M9.at(0,.70,-.045,0,()=>{M9.box(0,0,0,.92,.74,.035,0xf0dfb4,3);for(const y of [-.36,.36])M9.box(0,y,-.022,.96,.05,.03,ROUGE);for(const x of [-.455,.455])M9.box(x,0,-.022,.05,.76,.03,ROUGE)
    const p=(x,y,a,b,c=0x5a2f1c)=>M9.ball(x,y,-.024,a,b,.012,c,0,12);p(-.17,-.07,.095,.080);for(const [x,y,a,b] of [[-.29,.05,.034,.045],[-.215,.105,.034,.050],[-.125,.105,.034,.050],[-.05,.05,.034,.045]])p(x,y,a,b)
    for(let i=0;i<14;i++){const w=i*tau/14;p(.22+.095*cos(w),.07+.095*sin(w),.030,.030,i%2?OR:0xfff0c4)}p(.22,.07,.070,.070,0xb3241b);p(.22,.07,.036,.036,OR);for(const s of [-1,1])M9.box(.22+s*.045,-.13,-.022,.045,.22,.012,s>0?OR:0xb3241b,0,{rz:s*.16})
    M9.box(0,-.265,-.022,.62,.022,.010,0x5a2f1c)},{rx:-.10})
   M9.ball(-.40,1.20,-.06,.045,.045,.045,OR,4,9);M9.ball(.40,1.20,-.06,.045,.045,.045,OR,4,9)}))
  post(px,pz,.50,false,.62);quarter=q9}
}
//@@ manieres.js
'use strict'
// Les manières du peintre. Une image du jeu devient une toile à l'huile, une aquarelle, une page enluminée ou une gravure, sur la carte graphique, en quelques millisecondes.
//   L'huile : de vrais coups de brosse, du plus large au plus fin. Chacun naît quelque part sur la toile, prend deux couleurs voisines, suit la forme qu'il trouve, s'arrête à son bord et
//   garde la trace de ses poils. Le fond se brosse large, le chevalier de près ; des rehauts épais posés en dernier accrochent la lumière ; la trame de la toile passe dessous.
//   L'aquarelle : des lavis plus foncés au bord là où l'eau s'est arrêtée, le grain du papier, un trait de crayon dessous ; le fond se perd dans le blanc de la feuille, le chevalier non.
//   L'enluminure : une page de manuscrit. L'encre d'abord, l'or en feuille ensuite, puis les pigments l'un après l'autre, chacun en trois tons, et une marge de rinceaux et de fleurs.
//   La gravure : des sillons réguliers qui tournent avec les formes, gonflent dans l'ombre, se croisent dans le noir et meurent en pointe dans la lumière ; un contour au burin, la marque
//   de la plaque, et un peu de couleur posée à la main.
// Ce n'est pas un filtre posé partout pareil : l'objectif écrit dans l'image (en alpha) ce qui est près du modèle et ce qui est loin, et chaque manière s'en sert.
// L'image de départ et la recette suffisent : la même recette redonne la même œuvre, à n'importe quelle taille. L'album ne garde donc qu'une petite image, et la peint quand on la regarde.
//   manieres12.peindre(texture, {maniere, reglages, graine}, cible, {L, H, h0})   texture : les couleurs telles qu'on les voit, tête en haut, et le calque en alpha ; cible : une toile, ou null pour l'écran
//   manieres12.optique(scene, profondeur, reglages, cible)   le flou, la brume et la couleur de l'objectif, avant le pinceau ; c'est lui qui écrit le calque
//   manieres12.reunir(image, calque, cible)                  l'inverse, pour une image de l'album : deux petites images redeviennent une
const manieres12={
 liste:{
  nette:{nom:'Image nette',mot:'Comme dans un miroir',r:[['eclat','Éclat',.5],['chaleur','Chaleur',.5]]},
  huile:{nom:'Huile',mot:'De vrais coups de brosse',r:[['brosse','Brosse',.4],['pate','Épaisseur',.55]]},
  aquarelle:{nom:'Aquarelle',mot:'Des lavis et un crayon',r:[['eau','Eau',.5],['crayon','Crayon',.5]]},
  enluminure:{nom:'Enluminure',mot:'De l’or et des fleurs',r:[['or','Or du fond',.5],['encre','Encre',.5]]},
  gravure:{nom:'Gravure',mot:'Des traits au burin',r:[['trait','Finesse',.6],['couleur','Couleur',.4]]}},
 pret:false,peindre:()=>false,optique:()=>false,reunir:()=>false,ambiance(){},plier(){}
}
if(!R.software&&R.capabilities.isWebGL2){
 const M=manieres12,plein=new T.PlaneGeometry(2,2),oeil=new T.OrthographicCamera(-1,1,1,-1,0,1),scene=new T.Scene(),carreau=new T.Mesh(plein,null);carreau.frustumCulled=false;scene.add(carreau);scene.matrixWorldAutoUpdate=false
 const droit='varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}'
 // ---- Ce que toutes partagent : du hasard toujours pareil, un nuage doux, la clarté d'une couleur ----------------------------------
 const outils=`
 float h1(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
 vec3 h3(vec2 p){vec3 q=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));q+=dot(q,q.yxz+33.33);return fract((q.xxy+q.yzz)*q.zyx);}
 float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);}
 float nuee(vec2 p){float s=0.,a=.5;for(int i=0;i<4;i++){s+=a*n2(p);p=mat2(1.6,1.2,-1.2,1.6)*p+17.1;a*=.5;}return s/.9375;}
 float lum(vec3 c){return dot(c,vec3(.299,.587,.114));}
 vec3 satur(vec3 c,float k){float l=lum(c);return clamp(l+(c-l)*k,0.,1.);}
 vec3 teinter(vec3 c,float a){float k=.57735,o=cos(a);return max(c*o+cross(vec3(k),c)*sin(a)+vec3(k)*dot(vec3(k),c)*(1.-o),0.);} // la même clarté, une teinte à côté
 `
 // Le sens des formes, rangé en angle double pour que deux bords opposés s'ajoutent au lieu de s'annuler. rg : le sens, b : la netteté du bord.
 const sens='uniform sampler2D tSens;vec2 sensA(vec2 u){vec2 z=textureLod(tSens,u,0.).xy*2.-1.;float a=.5*atan(z.y,z.x);return vec2(cos(a),sin(a));}'
 const mat=(u,fragmentShader,o={})=>new T.ShaderMaterial({depthTest:false,depthWrite:false,toneMapped:false,fog:false,blending:T.NoBlending,uniforms:Object.fromEntries(Object.entries(u).map(([k,v])=>[k,{value:v}])),vertexShader:droit,fragmentShader:'precision highp float;precision highp int;varying vec2 u;'+outils+fragmentShader,...o})
 const v2=(x=1,y=1)=>new T.Vector2(x,y),X={}
 // Les bords : on compare chaque point à ses voisins, dans les trois couleurs.
 X.tenseur=mat({tSrc:null,uPas:v2(),uNiv:0},`uniform sampler2D tSrc;uniform vec2 uPas;uniform float uNiv;vec3 q(float x,float y){return textureLod(tSrc,u+vec2(x,y)*uPas,uNiv).rgb;}
 void main(){vec3 a=q(-1.,1.),b=q(0.,1.),c=q(1.,1.),d=q(-1.,0.),f=q(1.,0.),g=q(-1.,-1.),h=q(0.,-1.),i=q(1.,-1.),X=(c+2.*f+i)-(a+2.*d+g),Y=(a+2.*b+c)-(g+2.*h+i);
  float E=dot(X,X),F=dot(X,Y),G=dot(Y,Y),m=min(1.,sqrt(E+G)*.62);vec2 v=vec2(E-G,2.*F)/max(E+G,1e-5)*m;gl_FragColor=vec4((v*127.+128.)/255.,m,1.);}`)
 // Du plus près au plus large : là où rien ne se passe, le sens vient de plus loin, puis d'un vent léger. Une brosse ne tourne jamais au hasard.
 X.sens=mat({tTen:null,uGraine:0,uRap:1,uBase:0},`uniform sampler2D tTen;uniform float uGraine,uRap,uBase;
 void main(){vec2 v=vec2(0.);float w=1.,d=0.;for(int k=0;k<8;k++){vec4 q=textureLod(tTen,u,float(k)+uBase);vec2 z=(q.xy*255.-128.)/127.;v+=z*w*(1.+float(k)*.55);w*=.80;}for(int k=0;k<3;k++)d=max(d,textureLod(tTen,u,float(k)).z*(1.-.12*float(k)));
  float a=6.2832*(.33+.30*nuee(vec2(u.x*uRap,u.y)*1.7+uGraine));v-=.030*vec2(cos(a),sin(a));float L=length(v);v=L>1e-4?-v/L:vec2(1.,0.);gl_FragColor=vec4(v*.5+.5,d,min(1.,L));}`)
 // Des aplats aux bords nets : huit quartiers autour du point, le plus uni l'emporte (filtre de Kuwahara), étirés dans le sens de la forme.
 X.aplat=mat({tSrc:null,tSens:null,uPas:v2(),uRayon:6,uNiv:0},sens+`uniform sampler2D tSrc;uniform vec2 uPas;uniform float uRayon,uNiv;
 void main(){vec2 t=sensA(u);float k=textureLod(tSens,u,0.).z,e=1.+.9*smoothstep(.02,.4,k);vec2 A=t*uRayon*e,B=vec2(-t.y,t.x)*uRayon/e;vec3 o=textureLod(tSrc,u,uNiv).rgb,S=vec3(0.);float W=0.;
  for(int s=0;s<8;s++){float a=.7854*float(s);vec3 m=o*.7,q=o*o*.7;float w=.7;for(int j=0;j<6;j++){float r=j<1?.34:j<3?.64:.98,z=a+(j==1?-.26:j==2?.26:j==3?-.36:j==5?.36:0.);vec3 c=textureLod(tSrc,u+(A*cos(z)+B*sin(z))*r*uPas,uNiv).rgb;float g=1.15-r*.5;m+=c*g;q+=c*c*g;w+=g;}
   m/=w;q=abs(q/w-m*m);float v=1./(1.+pow(900.*(q.r+q.g+q.b),4.));S+=m*(v+1e-6);W+=v+1e-6;}gl_FragColor=vec4(S/W,textureLod(tSrc,u,uNiv).a);}`)
 // Le trait de contour, en deux temps : le creux en travers du bord, puis on suit le bord pour en faire une ligne qui ne tremble pas.
 X.creux=mat({tSrc:null,tSens:null,uPas:v2(),uGros:1.2},sens+`uniform sampler2D tSrc;uniform vec2 uPas;uniform float uGros;
 void main(){vec2 t=sensA(u),n=vec2(-t.y,t.x)*uPas;float a=0.,b=0.,wa=0.,wb=0.;for(int i=-6;i<=6;i++){float x=float(i)*uGros*.62,l=lum(textureLod(tSrc,u+n*x,0.).rgb),p=exp(-x*x/(2.*uGros*uGros)),q=exp(-x*x/(5.12*uGros*uGros));a+=l*p;wa+=p;b+=l*q;wb+=q;}
  gl_FragColor=vec4(vec3(clamp(.5+(a/wa-.985*b/wb)*3.2,0.,1.)),1.);}`)
 X.contour=mat({tCreux:null,tSens:null,uPas:v2(),uGros:1.2,uSeuil:.5,uDur:9},sens+`uniform sampler2D tCreux;uniform vec2 uPas;uniform float uGros,uSeuil,uDur;
 void main(){float s=textureLod(tCreux,u,0.).r,w=1.;for(int f=0;f<2;f++){vec2 x=u,t=sensA(u)*(f>0?-1.:1.);for(int i=1;i<=7;i++){x+=t*uPas*uGros*.9;vec2 z=sensA(x);if(dot(z,t)<0.)z=-z;t=z;float g=exp(-float(i*i)*.055);s+=textureLod(tCreux,x,0.).r*g;w+=g;}}
  s/=w;gl_FragColor=vec4(vec3(clamp((uSeuil-s)*uDur,0.,1.)),1.);}`)

 // La gamme : les clairs chauds et crémeux, les ombres fraîches et transparentes, jamais noires, le fond qui recule d'un ton. C'est ce qui sépare une palette d'une photo.
 X.gamme=mat({tSrc:null,uNiv:0},`uniform sampler2D tSrc;uniform float uNiv;
 void main(){vec4 t=textureLod(tSrc,u,uNiv);vec3 c=t.rgb,f=textureLod(tSrc,u,uNiv+5.2).rgb,m=textureLod(tSrc,vec2(.5),20.).rgb;float loin=1.-smoothstep(.30,.92,t.a);
  c=clamp(c+(c-f)*mix(.26,.08,loin),0.,1.2);float l=lum(c);c=mix(c,l*vec3(1.05,1.,.90),.50*smoothstep(.70,1.,l));
  c*=mix(vec3(.90,.92,1.17),vec3(1.06,1.005,.905),smoothstep(.06,.62,l));c=satur(c,1.10+.10*smoothstep(.75,.35,l));
  c=mix(c,mix(l*vec3(.96,.99,1.07),m*(.45+1.05*l),.55),.24*loin);vec3 n=vec3(.082,.050,.066);c=n+c*(1.-n);gl_FragColor=vec4(clamp(c,0.,1.),t.a);}`)

 // ---- La brosse et la plume : un ruban souple par coup ------------------------------------------------------------------------------
 // Huit crans de chaque côté de son milieu. Le coup marche dans le sens de la forme et s'arrête quand la couleur change : il ne bave pas d'une chose sur l'autre.
 const crans=5,ruban=(()=>{const P=[],I=[],n=crans*2;for(let i=0;i<=n;i++)for(const s of [-1,1])P.push(i/n*2-1,s,0);for(let i=0;i<n;i++){const k=i*2;I.push(k,k+1,k+2,k+1,k+3,k+2)}const g=new T.InstancedBufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setIndex(I);g.instanceCount=1;return g})()
 const marche=`uniform sampler2D tSrc;uniform vec2 uTaille;uniform ivec4 uSemis;uniform vec4 uCoup;uniform float uGraine,uEcart,uNiv;
 vec2 Mi,Di;float Fin;
 // Le n-ième coup : une case tirée dans le désordre, pour que rien ne se recouvre en rangs.
 vec3 semer(out vec2 p){int N=uSemis.x*uSemis.y,i=int((uint(gl_InstanceID)*uint(uSemis.z)+uint(uSemis.w))%uint(N));vec2 c=vec2(float(i%uSemis.x),float(i/uSemis.x));vec3 al=h3(c*1.37+uGraine*7.1+float(uSemis.w)*.013);p=(c+.5+(al.xy-.5)*uCoup.w)*uTaille/vec2(uSemis.xy);return al;}
 // Part de p, marche de L points de chaque côté ; au cran f (de -1 à 1), rend la place Mi, le sens Di, et Fin : la part du chemin faite avant un bord.
 void suivre(vec2 p,vec2 d0,vec3 col,float L,float f,float tourne){
  float S=f<0.?-1.:1.,pas=L/float(${crans}),E=0.,co=cos(tourne),si=sin(tourne);vec2 d=d0*S,x=p,P[${crans+1}],D[${crans+1}];P[0]=p;D[0]=d;
  for(int k=1;k<=${crans};k++){vec2 z=sensA(x/uTaille);z=vec2(co*z.x-si*z.y,si*z.x+co*z.y);if(dot(z,d)<0.)z=-z;d=normalize(mix(d,z,.75));vec2 y=x+d*pas;vec3 c=textureLod(tSrc,y/uTaille,uNiv).rgb;if(distance(c,col)>uEcart&&k>1){break;}x=y;P[k]=x;D[k]=d;E=float(k);}
  float q=abs(f)*E;int i=int(q);float r=q-float(i);if(i>=${crans}){i=${crans-1};r=1.;}if(float(i)+1.>E){i=max(0,int(E)-1);r=E>0.?1.:0.;}
  Mi=mix(P[i],P[i+1],E>0.?r:0.);Di=normalize(mix(D[i],E>0.?D[i+1]:D[i],r))*S;Fin=E/float(${crans});}
 `
 const matRuban=(u,vertexShader,fragmentShader,o={})=>new T.ShaderMaterial({depthTest:false,depthWrite:false,toneMapped:false,fog:false,side:T.DoubleSide,blending:T.NoBlending,uniforms:Object.fromEntries(Object.entries({tSrc:null,tSens:null,uTaille:v2(),uSemis:new T.Vector4(1,1,1,0),uCoup:new T.Vector4(),uGraine:0,uEcart:.3,uNiv:0,...u}).map(([k,v])=>[k,{value:v}])),
  vertexShader:'precision highp float;precision highp int;'+outils+sens+marche+vertexShader,fragmentShader:'precision highp float;'+outils+fragmentShader,...o})
 X.brosse=matRuban({uDetail:0,uVif:1,uHaut:0,uBout:.5,uLoin:1,uPres:1,uEclat:0},`uniform float uDetail,uVif,uHaut,uLoin,uPres,uEclat;varying vec2 q;varying vec3 c,c2,al;varying float ep;
 void main(){vec2 p;al=semer(p);vec2 w=p/uTaille;vec4 S9=textureLod(tSrc,w,uNiv);float pres=smoothstep(.30,.92,S9.a),R9=uCoup.x*(.74+.58*al.z)*mix(uLoin,uPres,pres),d=textureLod(tSens,w,0.).z;c=S9.rgb;
  // Les petites brosses ne viennent que là où il y a quelque chose à dire : le chevalier d'abord.
  if(uDetail>0.&&d<uDetail*(.45+.95*al.x)*mix(2.1,1.,pres)){gl_Position=vec4(2.,2.,2.,1.);return;}
  // Les rehauts : seulement sur ce qui brille plus que son voisinage.
  if(uEclat>0.){vec2 z=uCoup.x*3.4/uTaille;float l=lum(c),v=max(max(lum(textureLod(tSrc,w+vec2(z.x,0.),uNiv).rgb),lum(textureLod(tSrc,w-vec2(z.x,0.),uNiv).rgb)),max(lum(textureLod(tSrc,w+vec2(0.,z.y),uNiv).rgb),lum(textureLod(tSrc,w-vec2(0.,z.y),uNiv).rgb)));if(l<.70||pres<.85||al.y>.62||l-v<uEclat*(.6+.9*al.x)){gl_Position=vec4(2.,2.,2.,1.);return;}c=mix(c*1.10+.03,vec3(1.,.965,.86),.22);}
  float L=R9*uCoup.y*(.62+.76*al.y)*(1.-.35*smoothstep(.1,.6,d));suivre(p,sensA(w),S9.rgb,L,position.x,(al.z-.5)*mix(.62,.34,pres));
  float f=position.x,large=R9*(1.-.30*f*f*f*f)*(.92+.16*sin(f*3.+al.x*9.))*mix(.7,1.,Fin);vec2 x=Mi+vec2(-Di.y,Di.x)*position.y*large+Di*sign(f)*step(.999,abs(f))*large*.55;
  // Deux couleurs dans la même brosse, l'une plus chaude, l'autre plus froide ; de loin en loin, au fond, une touche franchement chaude ou froide, de la même clarté.
  float va=mix(.62,.30,pres),l=lum(c);if(al.y>.90&&uEclat<=0.)c=mix(c,l*(al.x>.5?vec3(1.34,.95,.58):vec3(.70,.96,1.36)),mix(.42,.16,pres));
  c=satur(teinter(c,(al.x-.5)*va*.55),uVif)*(1.+mix(.26,.13,pres)*(al.y-.5));c2=teinter(c,(al.z-.5)*va*1.9)*(1.+.30*(al.x-.5));q=position.xy;ep=uHaut;gl_Position=vec4(x/uTaille*2.-1.,0.,1.);}`,
 `varying vec2 q;varying vec3 c,c2,al;varying float ep;uniform float uBout;
 void main(){float poils=n2(vec2(q.y*9.+al.x*61.,q.x*1.3+al.y*37.)),fin=n2(vec2(q.y*23.+al.z*83.,q.x*2.1+al.x*19.)),b=.62*poils+.38*fin,bord=1.-abs(q.y);
  // Le début est rond et chargé, la fin s'effile : les poils se séparent.
  float s=bord*3.4-(b-.35)*1.5,tete=1.-smoothstep(.80,1.02,-q.x+.18*q.y*q.y),queue=(1.-q.x)*2.1-smoothstep(.1,1.,b)*uBout*2.4;if(s<.25||tete<.5||q.x>.35&&queue<.18)discard;
  float creme=smoothstep(.0,.30,bord)*(1.-.55*smoothstep(.30,.75,bord)),h=ep+.30*b+.20*creme+.12*smoothstep(-.4,-.95,q.x);vec3 o=mix(c,c2,.62*smoothstep(.42,.74,fin*.55+poils*.45));gl_FragColor=vec4(clamp(o*(.90+.20*b)+.035*(creme-.4),0.,1.),h);}`)
 // Le burin. Les sillons naissent d'un semis au hasard, qu'on peigne dans le sens des formes puis qu'on espace en travers : au bout de quelques passages, ils se sont rangés
 // d'eux-mêmes, à égale distance, et tournent avec la joue, le heaume ou le nuage (c'est ainsi que se dessinent les lignes d'un doigt).
 const tourne=sens+`uniform sampler2D tS;uniform vec2 uPas;uniform float uAngle;vec2 fil(vec2 x){vec2 z=sensA(x);float c=cos(uAngle),s=sin(uAngle);return vec2(c*z.x-s*z.y,s*z.x+c*z.y);}`
 X.semis=mat({uGraine:0},`uniform float uGraine;void main(){gl_FragColor=vec4(vec3(h1(gl_FragCoord.xy*.731+uGraine*13.7)),1.);}`)
 X.long=mat({tS:null,tSens:null,uPas:v2(),uAngle:0},tourne+`
 void main(){float s=textureLod(tS,u,0.).r-.5,w=1.;for(int f=0;f<2;f++){vec2 x=u,t=fil(u)*(f>0?-1.:1.);for(int i=1;i<=5;i++){x+=t*uPas*1.35;vec2 z=fil(x);if(dot(z,t)<0.)z=-z;t=z;float g=exp(-float(i*i)*.075);s+=(textureLod(tS,x,0.).r-.5)*g;w+=g;}}gl_FragColor=vec4(vec3(s/w+.5),1.);}`)
 X.travers=mat({tS:null,tSens:null,uPas:v2(),uAngle:0,uGain:3.4},tourne+`uniform float uGain;
 void main(){vec2 t=fil(u),n=vec2(-t.y,t.x)*uPas;float s=0.,w=0.;for(int i=-7;i<=7;i++){float x=float(i),g=exp(-x*x*.0556);s+=(textureLod(tS,u+n*x,0.).r-.5)*g*cos(x*1.2566);w+=g;}gl_FragColor=vec4(vec3(clamp(s/w*uGain+.5,0.,1.)),1.);}`)

 // ---- Les finitions ----------------------------------------------------------------------------------------------------------------------
 X.fond=mat({tSrc:null,uNiv:4,uTaille:v2()},`uniform sampler2D tSrc;uniform float uNiv;uniform vec2 uTaille;void main(){vec3 c=textureLod(tSrc,u,uNiv).rgb;float n=nuee(u*uTaille/uTaille.y*26.);c=mix(c*(.80+.24*n),vec3(.47,.30,.16),.20);gl_FragColor=vec4(c,.05+.08*n);}`)
 // Le vernis : la lumière rasante d'une fenêtre, en haut à gauche, sur la pâte et sur le lin. Un fil passe dessus, l'autre dessous, aucun n'a la même grosseur ; la trame ne se voit que là
 // où la peinture est mince.
 X.vernis=mat({tPate:null,uPas:v2(),uTaille:v2(),uRelief:1,uTrame:1,uEch:1},`uniform sampler2D tPate;uniform vec2 uPas,uTaille;uniform float uRelief,uTrame,uEch;
 float trame(vec2 p){vec2 q=p/3.3;q+=(vec2(n2(vec2(q.x*.7,q.y*.045)),n2(vec2(q.x*.045,q.y*.7)+9.))-.5)*1.3;vec2 c=floor(q),f=(fract(q)-.5)*2.;float a=1.-f.x*f.x,b=1.-f.y*f.y,s=step(.5,fract((c.x+c.y)*.5));return mix(a*(.45+.55*b),b*(.45+.55*a),s)*(.55+.9*n2(p*.05));}
 float hau(vec2 w){float h=texture2D(tPate,w).a;return h+uTrame*.15*(1.-smoothstep(.10,.46,h))*trame(w*uTaille/uEch);}
 void main(){vec4 o=texture2D(tPate,u);vec2 e=uPas*max(1.,uEch);float x=hau(u+vec2(e.x,0.))-hau(u-vec2(e.x,0.)),y=hau(u+vec2(0.,e.y))-hau(u-vec2(0.,e.y));vec3 n=normalize(vec3(-x*uRelief*2.6,-y*uRelief*2.6,1.)),l=normalize(vec3(-.58,.66,.62));
  float d=dot(n,l)/l.z,s=pow(max(0.,dot(n,normalize(l+vec3(0.,0.,1.)))),46.),k=lum(o.rgb);vec3 c=o.rgb*(1.+.60*(d-1.)*(.70+.30*smoothstep(.02,.30,k)));
  c+=s*.10*uRelief*(.35+.65*k)-.10*uRelief*.42*smoothstep(.0,.25,k);c=mix(c,c*vec3(1.045,1.0,.93),.45);vec2 v=u*2.-1.;c*=1.-.13*smoothstep(.55,1.7,dot(v,v));gl_FragColor=vec4(clamp(c,0.,1.),1.);}`)
 // L'eau : les bords d'un lavis tremblent, le pigment s'y dépose ; il se loge aussi dans les creux du papier et nuage là où deux eaux se rencontrent.
 X.lavis=mat({tAplat:null,tTrait:null,tSrc:null,uPas:v2(),uTaille:v2(),uEau:.5,uCrayon:.5,uGraine:0,uEch:1,uAvance:1},`uniform sampler2D tAplat,tTrait,tSrc;uniform vec2 uPas,uTaille;uniform float uEau,uCrayon,uGraine,uEch,uAvance;
 float papier(vec2 p){float a=n2(p*.30),b=n2(p*.13+7.),c=n2(p*.72+3.);return .45*b+.35*a+.20*c;}
 vec3 dense(vec3 c,float d){return clamp(c-(c-c*c)*(d-1.),0.,1.);} // plus ou moins de pigment, sans jamais salir la couleur
 void main(){vec2 p=u*uTaille/uEch,r=vec2(uTaille.x/uTaille.y,1.);float P=papier(p);vec2 tr=vec2(n2(p*.055+uGraine),n2(p*.055+31.+uGraine))-.5,tf=vec2(n2(p*.22+5.),n2(p*.22+77.))-.5;vec2 w=u+(tr*mix(5.,11.,uEau)+tf*2.6)*uPas*uEch;
  vec4 A9=texture2D(tAplat,w);vec3 c=A9.rgb,g=vec3(0.);float pres=smoothstep(.34,.90,A9.a);vec2 e=uPas*uEch*mix(2.2,3.4,uEau);vec3 X=texture2D(tAplat,w+vec2(e.x,0.)).rgb-texture2D(tAplat,w-vec2(e.x,0.)).rgb,Y=texture2D(tAplat,w+vec2(0.,e.y)).rgb-texture2D(tAplat,w-vec2(0.,e.y)).rgb;float b=min(1.,sqrt(dot(X,X)+dot(Y,Y))*1.35);
  c=1.-pow(1.-c,vec3(mix(1.55,1.24,pres)));c=satur(c,mix(1.42,1.14,pres));float l=lum(c);c=mix(c,vec3(1.),mix(.10,.28,uEau)+.30*smoothstep(.70,.96,l)+.16*(1.-pres));
  // Le tour de la feuille : le pinceau s'arrête avant le bord, en baies et en pointes, et laisse filer quelques gouttes.
  vec2 z=(.5-abs(u-.5))*r;float dB=min(z.x,z.y),ro=1.-smoothstep(0.,.20,length(max(vec2(.13)-z,0.))),B=dB-mix(.052,.022,pres)-mix(.150,.030,pres)*nuee(u*r*3.3+uGraine)-.020*n2(u*r*17.+uGraine*3.)+.016*ro,feuille=smoothstep(-.0035,.0045,B),ourlet=feuille*(1.-smoothstep(.0,.020,B));
  float nuage9=nuee(u*r*2.4+uGraine+tr*.3)-.5,flaque=smoothstep(.46,.50,nuee(u*r*4.3+uGraine*1.7))-smoothstep(.50,.57,nuee(u*r*4.3+uGraine*1.7)),d=.94+mix(.75,1.35,uEau)*nuage9+.92*b*(1.-.45*(1.-l))+.75*ourlet+mix(.10,.42,uEau)*flaque+.85*(P-.47)*(1.1-l*.5);
  vec3 blanc=vec3(.985,.968,.930),o=dense(c,max(.15,d));
  // Quelques gouttes, de la couleur du lavis le plus proche.
  vec2 cz=floor(u*r*15.);vec3 gz=h3(cz+uGraine*5.);vec2 gc=(cz+.2+.6*gz.xy)/15.;float gr=mix(.0015,.0105,gz.z*gz.z*gz.z),gd=length(u*r-gc),goutte=(1.-feuille)*step(.80,h1(cz+9.+uGraine))*smoothstep(gr,gr*.72,gd);vec3 gcol=dense(mix(texture2D(tAplat,mix(gc/r,vec2(.5),.22)).rgb,vec3(1.),.18),1.05+.6*smoothstep(gr*.55,gr*.95,gd));
  float front=.62*nuee(u*r*2.2+uGraine*2.3)+.52*length((u-vec2(.46,.58))*r),av=(uAvance-.24)*1.75,mouille=uAvance>.999?1.:smoothstep(-.02,.05,av-front);o=mix(o*(1.-.22*smoothstep(.09,.0,av-front)*step(uAvance,.999)),vec3(1.),1.-mouille);
  vec3 q=mix(vec3(1.),o,feuille);q=mix(q,gcol,goutte*mouille);
  float t=texture2D(tTrait,u+tf*uPas*1.1*uEch).r,mine=smoothstep(.30,.72,P+.22*n2(p*.5+11.))*.7+.3,cr=t*mine*uCrayon*smoothstep(-.02,.06,uAvance*3.6-(u.x*.55+(1.-u.y)*.75+.25*n2(u*r*4.)))*(.35+.65*smoothstep(-.03,.03,B+.018));q*=1.-cr*vec3(.80,.80,.76);
  float re=papier(p+vec2(.9,-.9))-papier(p-vec2(.9,-.9));q*=blanc*(1.+.16*re);gl_FragColor=vec4(clamp(q,0.,1.),1.);}`)
 // Ce que le graveur voit : des clairs et des sombres, chaque chose un peu plus contrastée que dans la vie.
 X.valeurs=mat({tSrc:null,tAplat:null,uFin:1},`uniform sampler2D tSrc,tAplat;uniform float uFin;float cl(vec3 c){return mix(lum(c),max(c.r,max(c.g,c.b)),.38);}void main(){vec4 A9=textureLod(tAplat,u,0.);float pres=smoothstep(.30,.92,A9.a),l=mix(cl(textureLod(tSrc,u,uFin).rgb),cl(A9.rgb),.50*pres),a=cl(textureLod(tSrc,u,uFin+3.5).rgb),b=cl(textureLod(tSrc,u,6.5).rgb);l=l+mix(.95,.42,pres*smoothstep(.50,.84,l))*(l-a)+.30*(a-b);l=clamp((l-.03)/.90,0.,1.);gl_FragColor=vec4(vec3(pow(l,.94)),1.);}`)
 X.tirage=mat({tUn:null,tDeux:null,tVal:null,uFil:.5,tTrait:null,tAplat:null,uPas:v2(),uTaille:v2(),uCouleur:.3,uGraine:0,uEch:1,uAvance:1},`uniform sampler2D tUn,tDeux,tVal,tTrait,tAplat;uniform vec2 uPas,uTaille;uniform float uCouleur,uGraine,uEch,uFil,uAvance;
 // Un sillon de largeur w (0 : rien, 1 : tout noir), aux bords nets.
 float taille(sampler2D t,vec2 x,float k,float gros){if(k<=0.)return 0.;float w=(.155+(gros-.155)*pow(min(1.,k),1.25))*smoothstep(0.,.055,k),s=(textureLod(t,x,0.).r-.5)*2.12;return smoothstep(-uFil,uFil,s-cos(3.1416*w))*smoothstep(0.,.03,k);}
 void main(){vec2 p=u*uTaille/uEch,r=vec2(uTaille.x/uTaille.y,1.);float f=n2(p*vec2(.06,.9))*.5+n2(p*vec2(.9,.06)+9.)*.5,g=n2(p*.42),ta=nuee(u*r*1.6+uGraine);
  vec3 pap=vec3(.957,.918,.832)*(1.+.045*(f-.5)+.05*(g-.5))*mix(vec3(1.),vec3(.93,.88,.78),smoothstep(.52,.88,ta)*.55);
  vec2 z=(.5-abs(u-.5))*r;float dB=min(z.x,z.y),m=dB-.046,cuv=smoothstep(.0,.0022,m)-smoothstep(.0022,.0062,m);pap*=1.-.055*step(0.,m)*.6;pap*=1.-.16*cuv+.07*(smoothstep(-.005,-.001,m)-smoothstep(-.001,.0004,m)); // la plaque a pressé le papier
  float im=smoothstep(.0,.0030,m-.018-.0015*(n2(p*.2)-.5));
  vec4 A9=texture2D(tAplat,u+(vec2(n2(p*.06),n2(p*.06+40.))-.5)*7.*uPas*uEch);float pres=smoothstep(.30,.92,A9.a);vec3 c=satur(A9.rgb,1.25);float l=lum(c);c=mix(c/max(l,.18)*.78,c,.35);c=mix(vec3(1.),clamp(c,0.,1.),im*uCouleur*smoothstep(.62,1.,uAvance)*(.80+.35*(nuee(u*r*5.+uGraine)-.5)+.16*(g-.5)));
  float vient=uAvance>.999?1.:smoothstep(-.05,.30,uAvance*1.75-(1.-u.y)*.95-.40*n2(u*r*3.+uGraine)),no=(1.-textureLod(tVal,u,0.).r+.10*(n2(p*.11+4.)-.5)+.05*(g-.5)-.045*(1.-pres))*mix(.45,1.,vient)-(1.-vient)*.45,e=max(taille(tUn,u,(no-.085)/.80,.74),taille(tDeux,u,(no-.58)/.40,.50)),t=texture2D(tTrait,u+(vec2(n2(p*.3),n2(p*.3+9.))-.5)*uPas*uEch).r,en=im*max(e,t*(.78+.4*g)*mix(.66,1.06,pres)*(1.-.45*pres*smoothstep(.55,.88,textureLod(tVal,u,1.).r))*smoothstep(.0,.35,vient))*(.90+.18*g);
  float ca=smoothstep(.0011,.0004,abs(m-.0145))*(.75+.25*g);en=max(en,ca*.85);vec3 o=pap*c;o=mix(o,vec3(.115,.085,.080),clamp(en,0.,1.)*.94);gl_FragColor=vec4(o,1.);}`)
 X.nette=mat({tSrc:null,uEclat:.5,uChaleur:.5,uTaille:v2(),uAvance:1},`uniform sampler2D tSrc;uniform float uEclat,uChaleur,uAvance;uniform vec2 uTaille;void main(){vec3 c=texture2D(tSrc,u).rgb,f=textureLod(tSrc,u,3.).rgb;float k=(uEclat-.5)*2.,w=(uChaleur-.5)*2.;c+=(c-f)*max(0.,k)*.35;c=mix(c,smoothstep(-.02,1.02,c),.5*k);c=satur(c,1.+.34*k);c*=mix(vec3(1.),w>0.?vec3(1.075,1.0,.86):vec3(.90,.985,1.10),abs(w));vec2 v=u*2.-1.;c*=1.-(.10+.10*max(0.,k))*smoothstep(.6,1.9,dot(v,v));c=mix(vec3(.955,.93,.87),c,smoothstep(0.,.45,uAvance*1.75-lum(c)*.85-.35*n2(u*vec2(5.,6.))));gl_FragColor=vec4(clamp(c,0.,1.),1.);}`)
 // Le mur de l'atelier : un enduit sombre qui prend les couleurs du tableau, une lampe au-dessus, l'ombre du cadre, et le chevalet qui le porte.
 X.ambiance=mat({tSrc:null,uTrou:new T.Vector4(0,0,1,1),uTaille:v2()},`uniform sampler2D tSrc;uniform vec4 uTrou;uniform vec2 uTaille;
 float boite(vec2 p,vec2 c,vec2 h){vec2 q=abs(p-c)-h;return length(max(q,0.))+min(max(q.x,q.y),0.);}
 vec4 bois(vec2 p,vec2 a,vec2 b,float l){vec2 d=b-a,e=p-a;float L=length(d),k=clamp(dot(e,d)/(L*L),0.,1.);vec2 n=e-d*k;float s=dot(n,vec2(d.y,-d.x)/L),m=length(n),f=n2(vec2(s*1.7,k*L*.035+a.x))*.6+n2(vec2(s*.5,k*L*.012))*.4,r=clamp(s/l,-1.,1.),lu=.55+.45*r*sign(d.y+.001);return vec4(mix(vec3(.17,.095,.05),vec3(.50,.31,.16),f*.75+.25)*(.35+.95*lu),smoothstep(.8,-.8,m-l));}
 void main(){vec2 p=u*uTaille,h=uTrou.zw*.5,c=uTrou.xy+h;float H=uTaille.y,e=H/800.;vec2 w=(p-c)/(h*2.);
  vec3 a=textureLod(tSrc,clamp(w*.62+.5,.02,.98),6.).rgb*.6+textureLod(tSrc,clamp(w*.8+.5,.02,.98),5.).rgb*.4;float n=nuee(p*.010/e)*.6+n2(p*.21/e)*.22+n2(p*.9/e)*.18;vec3 o=mix(vec3(.255,.190,.140),a*.62,.42)*(.74+.42*n);
  float r=length((p-c-vec2(0.,h.y*.55))*vec2(1.,.92))/(H*.98);o*=mix(1.55,.30,smoothstep(.08,1.05,r));
  float pied=c.y-h.y,som=c.y+h.y;vec4 b;
  b=bois(p,vec2(c.x,som-20.*e),vec2(c.x,som+H*.22),9.*e);o=mix(o,b.rgb*(1.-.5*r),b.a);
  b=bois(p,vec2(c.x-h.x*.42,pied),vec2(c.x-h.x*.66,pied-H*.6),10.*e);o=mix(o,b.rgb*.72,b.a);b=bois(p,vec2(c.x+h.x*.42,pied),vec2(c.x+h.x*.66,pied-H*.6),10.*e);o=mix(o,b.rgb*.72,b.a);
  float d=boite(p-vec2(9.,-15.)*e,c,h);o*=1.-.70*exp(-max(d,0.)/(26.*e));
  b=bois(p,vec2(c.x-h.x*.82,pied-9.*e),vec2(c.x+h.x*.82,pied-9.*e),9.*e);o=mix(o,b.rgb*1.05,b.a);
  gl_FragColor=vec4(o,1.);}`)
 X.copie=mat({tSrc:null,uNiv:0},`uniform sampler2D tSrc;uniform float uNiv;void main(){gl_FragColor=vec4(textureLod(tSrc,u,uNiv).rgb,1.);}`)

 // ---- L'objectif : le flou du fond, la brume, l'ombre du bord -------------------------------------------------------------------------------
 // Le flou suit la vraie distance de chaque point ; ce qui est net devant ne bave pas sur ce qui est flou derrière. Les lumières deviennent des pastilles.
 X.optique=mat({tSrc:null,tFond:null,uTaille:v2(),uPlan:v2(.1,100),uNet:4,uFlou:0,uBrume:0,uVoile:new T.Color(.8,.85,.9),uSombre:0,uInv:new T.Matrix4(),uSol:0,uOr:new T.Vector4()},`uniform sampler2D tSrc;uniform highp sampler2D tFond;uniform vec2 uTaille,uPlan;uniform float uNet,uFlou,uBrume,uSombre,uSol;uniform vec3 uVoile;uniform mat4 uInv;uniform vec4 uOr;
 float loin(vec2 w){float z=textureLod(tFond,w,0.).r*2.-1.;return 2.*uPlan.x*uPlan.y/(uPlan.y+uPlan.x-z*(uPlan.y-uPlan.x));}
 float disque(float d){float k=(d-uNet)/max(d,.2);return clamp(abs(k)*1.95-.20,0.,1.)*(k<0.?.8:1.);}
 void main(){float d0=loin(u),c0=disque(d0),R9=.030*uFlou*uTaille.y;vec3 o=textureLod(tSrc,u,0.).rgb,s=o;float w=1.;
  if(uFlou>.01){float a=h1(gl_FragCoord.xy)*6.28;s=o*o;for(int i=0;i<44;i++){float r=sqrt((float(i)+.5)/44.);a+=2.39996;vec2 q=u+vec2(cos(a),sin(a))*r*R9/uTaille;float d=loin(q),c=disque(d);if(d>d0+.05)c=min(c,c0*1.6);float k=smoothstep(r-.12,r+.02,c);vec3 z=textureLod(tSrc,q,log2(max(1.,c*R9*.16))).rgb;k*=1.+3.5*smoothstep(.72,1.,max(z.r,max(z.g,z.b)));s+=z*z*k;w+=k;}s=sqrt(s/w);}
  if(uBrume>.01){vec4 m=uInv*vec4(u*2.-1.,textureLod(tFond,u,0.).r*2.-1.,1.);float y=m.y/m.w-uSol,b=uBrume*(1.-exp(-max(0.,d0-uNet*.7)*.075))*mix(1.,.42,smoothstep(.6,7.,y));b=max(b,uBrume*.62*smoothstep(1.5,-.1,y)*smoothstep(uNet*.6,uNet*1.5,d0));s=mix(s,uVoile,clamp(b*.92,0.,.94));}
  vec2 v=u*2.-1.;s*=1.-uSombre*smoothstep(.30,1.35,length(v*vec2(.92,.86)));s=1.-(1.-s)*(1.-uOr.rgb*uOr.a*exp(-1.5*length(v-vec2(-.85,.95))));float x=max(0.,d0-uNet-1.7)/4.;gl_FragColor=vec4(clamp(s,0.,1.),mix(.22,1.,1./(1.+pow(x,1.3)))*(1.-smoothstep(52.,62.,d0)));}`)
 // Le calque, seul, en gris ; et le chemin inverse : une petite image et son petit calque redeviennent une image. Le calque est quatre fois plus grossier : ses bords suivent ceux des couleurs.
 X.calque=mat({tSrc:null,uNiv:0},`uniform sampler2D tSrc;uniform float uNiv;void main(){gl_FragColor=vec4(vec3(textureLod(tSrc,u,uNiv).a),1.);}`)
 X.reunir=mat({tSrc:null,tCal:null,uCal:0,uPas:v2()},`uniform sampler2D tSrc,tCal;uniform float uCal;uniform vec2 uPas;
 void main(){vec3 c=textureLod(tSrc,u,0.).rgb;float a=1.;if(uCal>.5){float s=0.,w=0.;for(int y=-2;y<=2;y++)for(int x=-2;x<=2;x++){vec2 q=u+vec2(float(x),float(y))*uPas*.8;vec3 z=textureLod(tSrc,q,2.).rgb-c;float g=exp(-float(x*x+y*y)*.28-dot(z,z)*42.);s+=textureLod(tCal,q,0.).r*g;w+=g;}a=s/max(w,1e-4);}gl_FragColor=vec4(c,a);}`)

 // ---- Les toiles de travail : gardées d'une image à l'autre, refaites quand la taille change, rendues quand on range ----------------------------------
 const toiles=new Map(),toile=(nom,L,H,o={})=>{L=max(4,Math.round(L));H=max(4,Math.round(H));let q=toiles.get(nom);if(q&&(q.width!==L||q.height!==H)){q.dispose();q=null}if(!q){q=new T.WebGLRenderTarget(L,H,{depthBuffer:false,generateMipmaps:!!o.mip,minFilter:o.mip?T.LinearMipmapLinearFilter:T.LinearFilter,magFilter:T.LinearFilter,samples:o.n||0});toiles.set(nom,q)}return q}
 M.toile=toile;M.plier=()=>{for(const q of toiles.values())q.dispose();toiles.clear()}
 const regler=(m,o)=>{for(const k in o){const q=m.uniforms[k],v=o[k];if(!q)continue;if(Array.isArray(v))q.value.set(...v);else q.value=v}return m}
 const tirer=(m,cible,o)=>{carreau.material=regler(m,o);const a9=R.autoClear,om=R.shadowMap.autoUpdate;R.autoClear=false;R.shadowMap.autoUpdate=false;R.setRenderTarget(cible);try{R.render(scene,oeil)}finally{R.setRenderTarget(null);R.autoClear=a9;R.shadowMap.autoUpdate=om}return cible}
 const rubans=new T.Scene(),porteur=new T.Mesh(ruban,X.brosse);porteur.frustumCulled=false;rubans.add(porteur);rubans.matrixWorldAutoUpdate=false
 // Un semis de coups : tous les « pas » points, dans le désordre.
 const semer=(m,cible,L,H,pas,o,plus=0,part=1)=>{const nx=max(1,Math.round(L/pas)),ny=max(1,Math.round(H/pas)),N=nx*ny,A=N%48611?48611:39979;ruban.instanceCount=max(1,Math.round(N*part));porteur.material=regler(m,{uTaille:[L,H],uSemis:[nx,ny,A,plus],...o});const a9=R.autoClear;R.autoClear=false;R.setRenderTarget(cible);try{R.render(rubans,oeil)}finally{R.setRenderTarget(null);R.autoClear=a9}M.coups=(M.coups||0)+N}
 const pas9=(L,H)=>[1/L,1/H]
 // Les bords et leur sens, à une taille qui suffit : la moitié d'une image de tablette.
 const lireSens=(src,L,H,h0,g,base=0)=>{const k=min(1,640/max(L,H)),l=L*k,h=H*k,t9=toile('tenseur',l,h,{mip:true}),s=toile('sens',l,h);tirer(X.tenseur,t9,{tSrc:src,uPas:pas9(l,h),uNiv:max(0,Math.log2(1/k))});tirer(X.sens,s,{tTen:t9.texture,uGraine:g,uRap:L/H,uBase:base});return s.texture}
 // Le sujet : la part de la hauteur que prend sa tête (la recette la garde). Vu en pied, le chevalier se peint avec des brosses plus fines que le décor ; de près, tout est à sa taille.
 M.sujet=r=>{const q=r?.reglages?.sujet;return Number.isFinite(q)?clamp(q):.35}
 M.lire=(r,k)=>{const q=r?.reglages?.[k];if(Number.isFinite(q))return clamp(q);for(const [n,,d] of M.liste[r?.maniere]?.r||[])if(n===k)return d;return .5}
 // Peint src (des niveaux de réduction sont nécessaires) dans cible. L, H : la taille de cible ; h0 : la hauteur du cadre, en points, qui donne la grosseur des coups.
 M.peindre=(src,r,cible,{L,H,h0=H,vite=false,avance=1})=>{
  const k=M.liste[r.maniere]?r.maniere:'nette',v=n=>M.lire(r,n),g=(r.graine||0)%97,n0=max(0,Math.log2((src.image?.height||src.source?.data?.height||H)/H));M.coups=0
  if(k==='nette'){tirer(X.nette,cible,{tSrc:src,uEclat:v('eclat'),uChaleur:v('chaleur'),uTaille:[L,H],uAvance:avance});return true}
  const s=lireSens(src,L,H,h0,g,k==='gravure'?1.6:0),e=h0/1000
  if(k==='huile'){
   const q=vite?1:min(1.5,Math.sqrt(5.2e6/(L*H))),l=Math.round(L*q),h=Math.round(H*q),p=toile('pate',l,h),b=mix(.55,1.75,v('brosse')),u=h0*q,gm=toile('gamme',L,H,{mip:true}),niv=x=>max(0,Math.log2(x*H/h)),R0=[.040*b,.0200*b,.0100*b**.6,.0051*b**.35,.0048*b**.3].map(x=>x*u)
   tirer(X.gamme,gm,{tSrc:src,uNiv:n0});tirer(X.fond,p,{tSrc:gm.texture,uNiv:niv(R0[0]*.9),uTaille:[l,h]})
   // grosseur ; pas du semis ; longueur ; ce qu'il faut de détail ; l'écart de couleur qui arrête le coup ; la pâte ; l'élan au fond ; ce qu'il faut d'éclat
   const jeu=[[R0[0],1.06,3.1,0,.42,.0,1.55,0],[R0[1],1.00,3.5,0,.34,.10,1.45,0],[R0[2],.98,3.7,.075,.24,.19,1.25,0],[R0[3],.92,4.2,.17,.17,.25,1.1,0],[R0[4],.95,1.9,0,.5,.36,1,.105]]
   // Pendant qu'on la peint, les grosses brosses passent d'abord, les fines ensuite, et les rehauts finissent.
   const temps=[[0,.24],[.14,.48],[.36,.76],[.62,.92],[.86,1]]
   jeu.forEach(([R9,pas,long,detail,ecart,haut,loin,eclat],i)=>{if(R9<1.05||vite&&i===3&&R9<2.2)return;const part=avance>=1?1:clamp((avance-temps[i][0])/(temps[i][1]-temps[i][0]));if(part<=0)return;semer(X.brosse,p,l,h,max(2.4,R9*pas),{tSrc:gm.texture,tSens:s,uCoup:[R9,long,0,1.15],uGraine:g,uEcart:ecart,uNiv:niv(max(1,R9*(i===4?.5:i>1?.26:.42))),uDetail:detail,uVif:1.07,uHaut:haut,uBout:.55,uLoin:loin,uPres:i?clamp(mix(.5,1,(M.sujet(r)-.12)/.24),.5,1):1,uEclat:eclat},i*977,part)})
   tirer(X.vernis,cible,{tPate:p.texture,uPas:pas9(L,H),uTaille:[L,H],uRelief:mix(.22,1.3,v('pate')),uTrame:mix(1.25,.8,v('pate')),uEch:max(.55,e*1.05)});return true}
  // Aquarelle et gravure partent des mêmes aplats, plus larges pour l'eau.
  const eau=k==='aquarelle',page=k==='enluminure',ka=min(1,(eau?620:560)/max(L,H)),la=Math.round(L*ka),ha=Math.round(H*ka),a9=toile('aplat',la,ha),a8=toile('aplat2',la,ha),ra=max(2,h0*ka*(eau?mix(.0095,.0165,v('eau')):page?.0085:.011)),nA=max(0,Math.log2((src.image?.height||H)/ha)-.4)
  tirer(X.aplat,a8,{tSrc:src,tSens:s,uPas:pas9(la,ha),uRayon:ra,uNiv:nA});tirer(X.aplat,a9,{tSrc:a8.texture,tSens:s,uPas:pas9(la,ha),uRayon:ra*.8,uNiv:0})
  const c=toile('creux',L,H),d=toile('trait',L,H),gros=max(.85,e*(eau?1.15:page?mix(1.0,1.75,v('encre')):mix(1.55,1.0,v('trait'))));tirer(X.creux,c,{tSrc:src,tSens:s,uPas:pas9(L,H),uGros:gros});tirer(X.contour,d,{tCreux:c.texture,tSens:s,uPas:pas9(L,H),uGros:gros,uSeuil:eau?.485:page?.480:.476,uDur:eau?9:15})
  if(eau){tirer(X.lavis,cible,{tAplat:a9.texture,tTrait:d.texture,tSrc:src,uPas:pas9(L,H),uTaille:[L,H],uEau:v('eau'),uCrayon:v('crayon')*1.25,uGraine:g,uEch:max(.6,e*1.15),uAvance:avance});return true}
  if(page&&M.marge){ // des stries dans le sens des formes : la main du peintre, au bout d'un pinceau de trois poils
   const lf=Math.round(L*min(1,900/max(L,H))),hf=Math.round(H*min(1,900/max(L,H)));let A=toile('strie',lf,hf),B=toile('strie2',lf,hf);tirer(X.semis,A,{uGraine:g});for(let i=0;i<2;i++){tirer(X.long,B,{tS:A.texture,tSens:s,uPas:pas9(lf,hf),uAngle:0});[A,B]=[B,A]}
   tirer(X.enluminure,cible,{tAplat:a9.texture,tTrait:d.texture,tFil:A.texture,tBord:M.marge(L,H,g).texture,uPas:pas9(L,H),uTaille:[L,H],uGraine:g,uEch:max(.6,e*1.1),uAvance:avance,uOr:v('or'),uEncre:v('encre'),uMarge:M.bord,uFond:(q=>q<.22?mix(.25,.40,clamp((q-.13)/.09)):mix(.40,.655,clamp((q-.22)/.11)))(M.sujet(r))});return true} // de loin, l'or ne prend que le ciel ; en pied, les maisons aussi ; de près, tout ce qui n'est pas lui
  const vl=toile('valeurs',L/2,H/2,{mip:true});tirer(X.valeurs,vl,{tSrc:src,tAplat:a9.texture,uFin:n0+1})
  // Cinq points d'un sillon à l'autre. En bougeant, on repart des sillons d'avant : ils glissent au lieu de sauter.
  const ecart=max(3.2,.0078*mix(1.45,.68,v('trait'))*h0),ls=Math.round(L*5/ecart),hs=Math.round(H*5/ecart),ps=pas9(ls,hs),un=[]
  for(const [i,an] of [[0,0],[1,1.12]]){let A=toile('sillon'+i,ls,hs),B=toile('peigne',ls,hs);const neuf=!vite||A.vu12!==ls+'x'+hs,n=neuf?7:2;if(neuf)tirer(X.semis,A,{uGraine:g+i*31});for(let k=0;k<n;k++){tirer(X.long,B,{tS:A.texture,tSens:s,uPas:ps,uAngle:an});tirer(X.travers,A,{tS:B.texture,tSens:s,uPas:ps,uAngle:an,uGain:k===n-1?1.9:3.4})}A.vu12=vite?ls+'x'+hs:'';un.push(A.texture)}
  tirer(X.tirage,cible,{tUn:un[0],tDeux:un[1],tVal:vl.texture,uFil:min(.9,3.4/ecart),tTrait:d.texture,tAplat:a9.texture,uPas:pas9(L,H),uTaille:[L,H],uCouleur:v('couleur')*1.15,uGraine:g,uEch:max(.6,e*1.1),uAvance:avance});return true}
 M.optique=(src,fond,o,cible,{L,H})=>{tirer(X.optique,cible,{tSrc:src,tFond:fond,uTaille:[L,H],...o});return true}
 // q : le trou de la toile, en points de l'écran, compté d'en haut ; q.dehors : le tour du cadre, s'il en a un.
 M.ambiance=(src,q,W,H)=>{const o=q.dehors||q;tirer(X.ambiance,null,{tSrc:src,uTrou:[o.x,H-o.y-o.h,o.l,o.h],uTaille:[W,H]})}
 M.copier=(src,cible,niv=0)=>tirer(X.copie,cible,{tSrc:src,uNiv:niv})
 M.calque=(src,cible,niv=0)=>tirer(X.calque,cible,{tSrc:src,uNiv:niv})
 M.reunir=(src,calque,cible)=>tirer(X.reunir,cible,{tSrc:src,tCal:calque,uCal:calque?1:0,uPas:calque?.image?[1/calque.image.width,1/calque.image.height]:[1,1]})
 // Ce qu'une manière rangée dans son propre fichier peut prendre ici (enluminure.js) ; porteurs : les matières qui ne se dessinent pas sur un simple carreau.
 M.atelier={mat,v2,toile,tirer,regler,X,oeil,outils,porteurs:new Map([[X.brosse,[rubans,porteur]]])};M.matieres=X;M.pret=true
 // Ses matières se préparent derrière le rideau, quand rien ne presse : la première image peinte ne fige pas l'écran.
 M.preparer=function*(){const q=new T.WebGLRenderTarget(4,4,{depthBuffer:false});try{for(const m of Object.values(X)){const [sc,o]=M.atelier.porteurs.get(m)||[scene,carreau];o.material=m;R.setRenderTarget(q);try{R.compile?.(sc,oeil)}finally{R.setRenderTarget(null)}yield}}finally{q.dispose()}M.chaud=true}
}
//@@ enluminure.js
'use strict'
// L'enluminure : l'image du jeu devient une page de manuscrit (manieres.js). Un parchemin, un tableau cerné d'or, et une marge où court un rinceau : tige, vrilles, feuilles, fleurs,
// fraises, lierre d'or et besants. Plus de ciel : un fond d'or poinçonné, un échiquier d'or et de couleurs, ou un azur semé d'étoiles, selon le hasard des coups ; près du chevalier, il prend aussi les maisons du fond.
// Tout est dessiné : la marge est une forme, chaque feuille cernée d'encre puis remplie, à la taille qu'il faut. Rien n'est une image collée.
//   manieres12.bord            la largeur de la marge, la page ayant 1 de haut        manieres12.marge(L, H, graine)   la marge, en couleurs déjà multipliées par ce qu'elles couvrent
if(manieres12.pret){
 const M=manieres12,{mat,v2,toile,X,oeil}=M.atelier,U=M.bord=.098
 // L'or en feuille, sur une couche de terre rouge, bruni à la dent de loup. h : ce que le poinçon y a creusé ou relevé.
 const or=`uniform float uGraine;vec3 feuilleOr(vec2 p,float h){float n=nuee(p*.011+uGraine)*.60+n2(p*.06)*.25+n2(p*vec2(.9,.25))*.15,k=clamp(.20+.74*n+.30*h+.10*sin(dot(p,vec2(.0052,-.0071))+uGraine),0.,1.);
 vec3 o=mix(mix(vec3(.43,.23,.07),vec3(.84,.59,.16),smoothstep(0.,.52,k)),vec3(1.,.945,.65),smoothstep(.50,1.,k));return mix(o,vec3(.60,.21,.11),.26*smoothstep(.76,.94,n2(p*.17+5.)*.6+n2(p*.55)*.4));}`
 X.enluminure=mat({tAplat:null,tTrait:null,tFil:null,tBord:null,uPas:v2(),uTaille:v2(),uGraine:0,uEch:1,uAvance:1,uOr:.5,uEncre:.5,uMarge:U,uFond:.4},or+`uniform sampler2D tAplat,tTrait,tFil,tBord;uniform vec2 uPas,uTaille;uniform float uEch,uAvance,uOr,uEncre,uMarge,uFond;
 const int NP=12;const vec3 PI9[12]=vec3[12](vec3(.13,.25,.60),vec3(.47,.66,.86),vec3(.80,.19,.11),vec3(.87,.52,.50),vec3(.20,.45,.26),vec3(.55,.68,.29),vec3(.87,.64,.25),vec3(.45,.27,.15),vec3(.94,.74,.59),vec3(.62,.66,.72),vec3(.45,.25,.52),vec3(.93,.89,.80));
 float vient(float a0,float a1,float x){return uAvance>.999?1.:smoothstep(-.05,.03,(uAvance-a0)/(a1-a0)*1.12-x);}
 vec3 fond(vec2 q,vec2 px){
  float v=mod(uGraine,3.);vec2 a=mat2(.7071,.7071,-.7071,.7071)*q*14.,i=floor(a),f=fract(a)-.5;float R=length(f),A=atan(f.y,f.x),bo=.5-max(abs(f.x),abs(f.y));
  if(v<.5){ // l'or losangé : un sillon, une fleur poinçonnée, une perle à chaque croisée
   float fl=R-(.170+.060*cos(4.*A)),h=-1.2*smoothstep(.040,.012,bo)-1.1*smoothstep(.030,.004,abs(fl))+.9*smoothstep(.085,.045,length(abs(f)-.5));vec3 o=feuilleOr(px,h);return mix(o,mod(i.x+i.y,2.)<.5?vec3(.70,.13,.09):vec3(.13,.25,.60),smoothstep(.066,.044,R)*.92);}
  if(v<1.5){ // l'échiquier : un losange d'or, un d'azur, un d'or, un de vermillon
   vec3 o;if(mod(i.x+i.y,2.)<.5)o=feuilleOr(px,-1.*smoothstep(.026,.004,abs(R-.21))+.9*smoothstep(.075,.035,R));
   else{float fl=R-(.185+.085*cos(4.*A));o=(mod(i.x,2.)<.5?vec3(.13,.25,.60):vec3(.74,.15,.10))*(.86+.28*n2(px*.3));o=mix(o,vec3(.98,.94,.85),smoothstep(.036,.014,abs(fl))*.94);o=mix(o,vec3(.95,.74,.28),smoothstep(.066,.044,R));}
   return mix(o,vec3(.17,.09,.06),smoothstep(.034,.014,bo)*.92);}
  vec2 b=q*12.;b.x+=.5*mod(floor(b.y),2.);vec2 j=floor(b),e=fract(b)-.5;float w=atan(e.y,e.x)+.5*(h1(j)-.5),st=length(e)-(.085+.105*pow(.5+.5*cos(6.*w),1.5))*(.72+.5*h1(j+3.)),pt=length(abs(e)-.5); // l'azur semé
  vec3 o=mix(vec3(.31,.51,.80),vec3(.09,.17,.47),smoothstep(-.42,.38,q.y))*(.82+.36*nuee(px*.02+uGraine));o=mix(o,vec3(.05,.08,.24),smoothstep(.035,.0,st)*.55);o=mix(o,feuilleOr(px,.5-3.*st),smoothstep(.010,-.008,st));return mix(o,vec3(.97,.95,.88),smoothstep(.040,.022,pt)*.92);}
 void main(){float r=uTaille.x/uTaille.y;vec2 q=(u-.5)*vec2(r,1.),px=u*uTaille/uEch;float g=n2(px*.42),f9=n2(px*vec2(.05,.8))*.5+n2(px*vec2(.8,.05)+9.)*.5,ta=nuee(u*vec2(r,1.)*1.7+uGraine),bas=.34*n2(px*.02)+.66*(.5-q.y);
  float dE=min(.5*r-abs(q.x),.5-abs(q.y));vec3 pap=vec3(.952,.902,.795)*(1.+.055*(f9-.5)+.05*(g-.5));pap=mix(pap,vec3(.87,.77,.61),smoothstep(.50,.90,ta)*.42);pap*=mix(vec3(.82,.71,.56),vec3(1.),smoothstep(0.,.014+.020*n2(px*.02),dE));
  vec2 hi=vec2(r,1.)*.5-uMarge,d2=abs(q)-hi;float d=max(d2.x,d2.y),s=max(2.*hi.x/r,2.*hi.y);vec3 o9=pap,encre=vec3(.150,.086,.060);
  if(d<.002){
   vec2 w=q/s/vec2(r,1.)+.5,tr=(vec2(n2(px*.10),n2(px*.10+41.))-.5)*1.7*uPas*uEch,e=uPas*uEch*1.25;vec4 A=texture2D(tAplat,w+tr);vec3 c=A.rgb;float v=max(c.r,max(c.g,c.b)),l=lum(c);
   // Chaque couleur va vers le pigment le plus proche, puis se pose en trois tons : l'ombre, le corps, le rehaut.
   vec3 k=c/max(v,.05),pg=vec3(0.);float W=1e-4;for(int i=0;i<NP;i++){vec3 P=PI9[i],z=k-P/max(P.r,max(P.g,P.b));float n=exp(-dot(z,z)*34.);pg+=P*n;W+=n;}pg=mix(satur(c,1.2),pg/W,smoothstep(1e-4,.02,W));float vp=max(pg.r,max(pg.g,pg.b)),t=v/max(vp,.05),fi=texture2D(tFil,w).r-.5;
   vec3 o=mix(pg*vec3(.47,.43,.54),pg,smoothstep(.34,.66,t+.20*fi));o=mix(o,mix(pg,vec3(1.,.97,.89),.44),smoothstep(.94,1.20,t+.24*fi));o=mix(o,vec3(.995,.975,.925),smoothstep(.86,.97,l+.12*fi)*.9);o*=1.+.34*fi*(1.-.45*l);o=mix(o,satur(c,1.22),.20);o=mix(vec3(.13,.095,.115),o,smoothstep(.05,.21,v));
   float ro=(c.r-c.b)/max(c.r,.05),go=c.g/max(c.r,.05),mo=smoothstep(.64,.77,ro)*smoothstep(.50,.60,go)*(1.-smoothstep(.88,.97,go))*smoothstep(.30,.50,v);o=mix(o,feuilleOr(px,(v-.62)*2.2)*(.46+.72*v)*mix(vec3(1.10,.90,.66),vec3(1.),smoothstep(.30,.85,v)),mo*.90); // ce qui est d'or se dore à la feuille
   float se=uOr<.5?mix(-.1,uFond,uOr*2.):mix(uFond,.95,uOr*2.-1.),z=1.-smoothstep(se-.028,se+.028,A.a),hu=atan(1.732*(c.g-c.b),2.*c.r-c.g-c.b)/6.2832+.5;vec4 a4=vec4(texture2D(tAplat,w+vec2(e.x,0.)).a,texture2D(tAplat,w-vec2(e.x,0.)).a,texture2D(tAplat,w+vec2(0.,e.y)).a,texture2D(tAplat,w-vec2(0.,e.y)).a),z4=smoothstep(vec4(se-.028),vec4(se+.028),a4);vec2 gm=a4.xz-a4.yw;
   float sil=max(smoothstep(.10,.32,length(gm))*(.55+.45*smoothstep(-.2,.5,uOr)),smoothstep(.30,.80,max(abs(z4.x-z4.y),abs(z4.z-z4.w)))),bc=length(texture2D(tAplat,w+tr*.2+vec2(e.x,0.)).rgb-texture2D(tAplat,w+tr*.2-vec2(e.x,0.)).rgb)+length(texture2D(tAplat,w+tr*.2+vec2(0.,e.y)).rgb-texture2D(tAplat,w+tr*.2-vec2(0.,e.y)).rgb),cerne=smoothstep(mix(.42,.20,uEncre),mix(.78,.44,uEncre),bc)*(1.-z),en=clamp(max(max(texture2D(tTrait,w).r*(1.-z),cerne),sil),0.,1.)*(.80+.34*g)*mix(.70,1.,uEncre); // l'encre cerne chaque couleur
   float us=smoothstep(.80,.90,n2(px*.28)*.55+n2(px*.08+7.)*.45)*.26*(1.-smoothstep(.45,.85,A.a)); // de loin en loin, une écaille est tombée
   o9=mix(o9,fond(q,px),z*vient(.24,.48,.5*fract(q.x*.8+.5)+.5*bas));o9=mix(o9,mix(o,pap,us),(1.-z)*vient(.42+.30*hu,.64+.30*hu,bas));o9=mix(o9,encre,en*vient(0.,.30,bas));
   o9*=1.-.30*smoothstep(-.010,.001,d);
  }else{float vm=vient(.70,.99,fract(atan(q.y,q.x)/6.2832+.75));vec4 b=texture2D(tBord,u),ob=texture2D(tBord,u+vec2(-1.,1.4)*uPas*uEch*1.1);o9*=1.-.20*ob.a*vm*(1.-b.a);o9=o9*(1.-b.a*vm)+b.rgb*vm;}
  // Le filet : or bombé, encre, une bande d'azur et de vermillon ponctuée de blanc, et un petit carreau d'or à chaque angle.
  if(d>-.0004&&d<.0192){float t=d2.x>d2.y?q.y:q.x,b=(d-.0016)/.0080;vec3 f=encre;if(b>0.&&b<1.)f=feuilleOr(px,1.1-3.2*abs(b-.38));else if(d>.0110&&d<.0174){f=mod(floor(t*13.+.5),2.)<.5?vec3(.13,.25,.60):vec3(.76,.17,.11);f*=.86+.26*g;f=mix(f,vec3(.98,.95,.87),smoothstep(.0012,.0005,abs(d-.0142))*step(.34,fract(t*52.)));}o9=mix(o9,f,vient(.24,.46,bas));}
  vec2 cn=abs(q)-hi-.0094;float co=max(abs(cn.x),abs(cn.y));if(co<.0165){float R=length(cn),A9=atan(cn.y,cn.x);vec3 f=feuilleOr(px,1.2*smoothstep(.0165,.0130,co)-.8);f=mix(f,vec3(.13,.25,.60),smoothstep(.0008,-.0008,R-(.0078+.0026*cos(4.*A9))));f=mix(f,vec3(.98,.95,.87),smoothstep(.0009,.0003,abs(R-(.0064+.0020*cos(4.*A9)))));f=mix(f,vec3(.80,.19,.11),smoothstep(.0032,.0022,R));f=mix(f,encre,smoothstep(.0145,.0155,co));o9=mix(o9,f,vient(.24,.46,bas));}
  gl_FragColor=vec4(clamp(o9,0.,1.),1.);}`)
 // ---- La marge : un dessin ---------------------------------------------------------------------------------------------------------------------------------------------
 const E=[.165,.095,.065],B=[.985,.955,.885],azur=[.13,.26,.62],ciel=[.52,.71,.90],verm=[.79,.17,.10],corail=[.93,.44,.32],rose=[.84,.42,.46],pale=[.98,.78,.76],vert=[.17,.41,.24],tendre=[.56,.71,.33],creux=[.28,.28,.28],bosse=[.95,.95,.95],ep=U*.0125
 const de9=g=>{let s=(g*7919+13)>>>0;return ()=>{s=s+0x6d2b79f5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return ((t^t>>>14)>>>0)/4294967296}}
 function dessiner(r,g){
  const P=[],K=[],I=[],de=de9(g);let n=0
  const pt=(x,y,c,o)=>{P.push(x,y,o);K.push(c[0],c[1],c[2]);return n++}
  // Un trait, plein ou délié : e donne sa largeur, en tout point du chemin.
  const trait=(L,e,c,o=0)=>{let a=-1,b=-1;const m=L.length-1;for(let i=0;i<=m;i++){const p=L[max(0,i-1)],q=L[min(m,i+1)],dx=q[0]-p[0],dy=q[1]-p[1],d=hypot(dx,dy)||1,w=(typeof e==='function'?e(i/m):e)/2,x=-dy/d*w,y=dx/d*w,A=pt(L[i][0]+x,L[i][1]+y,c,o),D=pt(L[i][0]-x,L[i][1]-y,c,o);if(i)I.push(a,b,A,A,b,D);a=A;b=D}}
  // Une forme pleine : son cerne d'encre, puis sa couleur, du cœur au bord.
  const forme=(x,y,L,c0,c1,o=0,e=ep*2)=>{if(e)trait([...L,L[0],L[1]],e,E);const m=pt(x,y,c0,o);let d=-1,a=-1;for(const q of L){const k=pt(q[0],q[1],c1,o);if(a<0)d=k;else I.push(m,a,k);a=k}I.push(m,a,d)}
  const tour=(x,y,rot,F,k=26)=>Array.from({length:k},(_,i)=>{const a=i/k*tau,q=F(a);return [x+q*cos(a+rot),y+q*sin(a+rot)]}),rond=(x,y,R9,c0,c1,o=0,e)=>forme(x,y,tour(x,y,0,()=>R9,14),c0,c1,o,e)
  const place=(x,y,a)=>(p,q)=>[x+p*cos(a)-q*sin(a),y+p*sin(a)+q*cos(a)]
  // Une feuille en amande : la tige au bout, une nervure claire, un côté plus sombre que l'autre.
  const feuille=(x,y,a,l,w,c0,c1,o=0)=>{const Q=place(x,y,a),G=[],D=[];for(let i=0;i<=8;i++){const v=i/8,e=w*Math.pow(sin(PI*min(1,.05+.95*v)),.78)*(1-.20*v);G.push(Q(v*l,e));if(i&&i<8)D.unshift(Q(v*l,-e))}forme(...Q(l*.45,w*.12),[...G,...D],c0,c1,o);trait([Q(l*.10,0),Q(l*.5,w*.10),Q(l*.86,0)],v=>ep*(1.1-.7*v),o?E:B)}
  const petale=(x,y,a,R9,c0,c1,o=0)=>{const Q=place(x,y,a),L=[];for(let i=0;i<14;i++){const h=i/14*tau;L.push(Q(R9*(.58+.44*cos(h)),R9*.40*sin(h)*(1+.18*cos(h))))}forme(...Q(R9*.30,0),L,c0,c1,o);trait([Q(R9*.86,-R9*.17),Q(R9*.93,0),Q(R9*.86,R9*.17)],ep*.9,B)}
  const coeur=(x,y,R9)=>{rond(x,y,R9,bosse,creux,1);for(let i=0;i<5;i++){const h=i/5*tau+.3;rond(x+R9*.55*cos(h),y+R9*.55*sin(h),ep*.42,verm,verm,0,0)}}
  const motifs=[
   (x,y,a,R9)=>{for(let i=0;i<5;i++)petale(x,y,a+i*tau/5,R9,verm,corail);coeur(x,y,R9*.27)},
   (x,y,a,R9)=>{const F=h=>R9*(.42+.60*Math.pow(abs(cos(1.5*h)),.62));forme(x,y,tour(x,y,a,F,36),azur,ciel);for(let i=0;i<3;i++){const Q=place(x,y,a+i*tau/3);trait([Q(0,0),Q(R9*.45,0),Q(R9*.82,0)],v=>ep*(1.5-1.1*v),B);for(const s of [-1,1])trait([Q(R9*.40,0),Q(R9*.62,s*R9*.16)],ep*.7,B)}rond(x,y,R9*.13,bosse,creux,1)},
   (x,y,a,R9)=>{forme(x,y,tour(x,y,a,h=>R9*(.40+.64*Math.pow(abs(cos(2.5*h)),1.35)),50),bosse,creux,1);for(let i=0;i<5;i++){const Q=place(x,y,a+i*tau/5);trait([Q(0,0),Q(R9*.74,0)],v=>ep*(1.0-.6*v),E)}},
   (x,y,a,R9)=>{for(let i=0;i<6;i++)petale(x,y,a+i*tau/6,R9,rose,pale);coeur(x,y,R9*.25)},
   (x,y,a,R9)=>{const Q=place(x,y,a),L=[];for(let i=0;i<20;i++){const h=i/20*tau,c=cos(h);L.push(Q(R9*(.10+.86*c*(c>0?1:.70)),R9*.66*sin(h)*(1-.30*c)))}forme(...Q(-R9*.05,R9*.1),L,corail,verm);for(const [p,q] of [[.55,0],[.25,.28],[.25,-.28],[-.02,0],[-.10,.44],[-.10,-.44],[-.34,.20],[-.34,-.20]])rond(...Q(R9*p,R9*q),ep*.62,bosse,bosse,1,ep*.8);for(let i=-2;i<=2;i++)feuille(...Q(-R9*.48,0),a+PI+i*.62,R9*.52,R9*.13,tendre,vert)},
   (x,y,a,R9)=>{for(let i=0;i<5;i++)petale(x,y,a+i*tau/5,R9,azur,ciel);for(let i=0;i<5;i++)petale(x,y,a+(i+.5)*tau/5,R9*.62,verm,corail);coeur(x,y,R9*.20)}]
  const besant=(x,y,R9,a,k=3)=>{for(let i=0;i<k;i++){const Q=place(x,y,a+(i-(k-1)/2)*.62);trait([Q(R9*1.1,0),Q(R9*2.6,0)],v=>ep*(.9-.5*v),E);rond(...Q(R9*2.75,0),ep*.55,E,E,0,0)}rond(x,y,R9,bosse,creux,1)}
  const verdure=[[tendre,vert,0],[tendre,vert,0],[bosse,creux,1],[ciel,azur,0],[tendre,vert,0],[corail,verm,0]]
  let rang=floor(de()*motifs.length)
  const cote=(x0,y0,dx,dy,len,nx,ny)=>{
   const k9=max(2,Math.round(len/(U*1.16))),pas=len/k9,A=.185*U,Q=(t,o)=>[x0+dx*t+nx*o,y0+dy*t+ny*o],onde=t=>A*sin(PI*t/pas),tige=[];for(let i=0;i<=k9*14;i++){const t=i/(k9*14)*len;tige.push(Q(t,onde(t)))}
   // D'abord les vrilles, puis la tige qui passe dessus, puis les feuilles et les fleurs.
   const V9=[];for(let k=0;k<k9;k++){const s=k%2?-1:1,t0=(k+.5)*pas,sens=de()<.5?1:-1,L=[Q(t0-sens*pas*.47,onde(t0-sens*pas*.47))],pied=o=>[t0+sens*o[0]*U,-s*(.080*U+o[1]*U)];for(let i=0;i<=34;i++){const v=i/34,h=3.42-v*6.7,q=mix(.405,.122,Math.pow(v,.85));L.push(Q(...pied([q*cos(h)*1.02,q*sin(h)])))}V9.push([k,s,t0,L])}
   for(const [,,,L] of V9){trait(L,v=>U*mix(.034,.016,v)+ep*2,E)}trait(tige,U*.040+ep*2,E);for(const [,,,L] of V9){trait(L,v=>U*mix(.034,.016,v),vert);trait(L,v=>U*mix(.012,.004,v),tendre)}trait(tige,U*.040,vert);trait(tige,U*.013,tendre)
   for(const [k,s,t0,L] of V9){
    [.10,.22,.35,.49,.64].forEach((v,i)=>{const j=1+floor(v*34),p=L[j],q=L[j+1],a=atan2(q[1]-p[1],q[0]-p[0]),c=L.at(-1),ext=(p[0]-c[0])*(-sin(a))+(p[1]-c[1])*cos(a)>0?1:-1,[c0,c1,o]=verdure[(k+i+g)%verdure.length],w=1-.28*v,la=(x,y)=>abs((x-x0)*nx+(y-y0)*ny),b=a+ext*(.62+.25*de()),l=U*.150*w,hors=la(p[0]+l*cos(b),p[1]+l*sin(b))>U*.455;feuille(p[0],p[1],hors?a+ext*.16:b,l*(hors?.80:1),U*.040*w,c0,c1,o);if(i%2)feuille(p[0],p[1],a-ext*.66,U*.10*w,U*.028*w,tendre,vert)})
    const c=Q(t0,-s*.080*U);motifs[(rang+k*(1+g%2*2))%motifs.length](c[0],c[1],atan2(-s*ny,-s*nx)+.4*(de()-.5),U*.150)
    const h=atan2(s*ny,s*nx);for(const e of [-1,1]){const t=t0+e*pas*.17,p=Q(t,onde(t));feuille(p[0],p[1],h+e*.75*(dx*ny-dy*nx),U*.13,U*.034,...verdure[(k+(e>0?1:3))%verdure.length])}
    const p=Q(t0,s*.372*U);besant(p[0],p[1],U*.036,h,0);if(k){const p=Q(k*pas,.33*U),q=Q(k*pas,-.33*U);besant(p[0],p[1],U*.026,atan2(ny,nx),3);besant(q[0],q[1],U*.026,atan2(-ny,-nx),3)}
   }rang+=k9}
  const b=.88*U,x1=r/2,h1=x1-U/2,v1=.5-U/2;cote(-x1+b,v1,1,0,r-2*b,0,1);cote(h1,.5-b,0,-1,1-2*b,1,0);cote(x1-b,-v1,-1,0,r-2*b,0,-1);cote(-h1,-.5+b,0,1,1-2*b,-1,0)
  // Les quatre angles : un carreau d'or, une rosace.
  for(const [x,y] of [[-h1,v1],[h1,v1],[h1,-v1],[-h1,-v1]]){const c=(R9,k=0)=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([p,q])=>[x+p*R9,y+q*R9]);forme(x,y,c(U*.40),bosse,[.55,.55,.55],1,ep*2.4);trait([...c(U*.345),...c(U*.345).slice(0,2)],ep*1.1,verm);for(let i=0;i<4;i++)feuille(x,y,PI/4+i*PI/2,U*.40,U*.085,tendre,vert);for(let i=0;i<4;i++)petale(x,y,i*PI/2,U*.29,azur,ciel);for(let i=0;i<4;i++)petale(x,y,PI/4+i*PI/2,U*.17,verm,corail);coeur(x,y,U*.062)}
  const G=new T.BufferGeometry();G.setAttribute('position',new T.Float32BufferAttribute(P,3));G.setAttribute('teinte',new T.Float32BufferAttribute(K,3));G.setIndex(I);return G}
 const plume=new T.ShaderMaterial({depthTest:false,depthWrite:false,toneMapped:false,fog:false,side:T.DoubleSide,blending:T.NoBlending,uniforms:{uGraine:{value:0},uRap:{value:1},uEch:{value:1}},
  vertexShader:'attribute vec3 teinte;uniform float uRap;varying vec3 c;varying float o;varying vec2 pg;void main(){c=teinte;o=position.z;pg=position.xy;gl_Position=vec4(position.x*2./uRap,position.y*2.,0.,1.);}',
  fragmentShader:'precision highp float;varying vec3 c;varying float o;varying vec2 pg;uniform float uEch;'+M.atelier.outils+or+'void main(){vec2 px=pg*uEch;gl_FragColor=vec4(o>.5?feuilleOr(px,(c.r-.55)*1.9):c*(.87+.26*n2(px*.55)),1.);}'})
 X.plume=plume;const feuillet=new T.Scene(),dessin=new T.Mesh(new T.BufferGeometry(),plume);dessin.frustumCulled=false;feuillet.add(dessin);feuillet.matrixWorldAutoUpdate=false;M.atelier.porteurs.set(plume,[feuillet,dessin]);let fait=''
 M.marge=(L,H,g)=>{
  const t=toile('marge',L,H,{n:4}),cle=L+'x'+H+':'+g;if(t.cle12===cle)return t;const r=(L/H).toFixed(4)+':'+g;if(r!==fait){fait=r;dessin.geometry.dispose();dessin.geometry=dessiner(L/H,Math.round(g))}
  plume.uniforms.uGraine.value=g;plume.uniforms.uRap.value=L/H;plume.uniforms.uEch.value=H/max(.6,H/1000*1.1);const c0=R.getClearColor(new T.Color()),a0=R.getClearAlpha(),auto=R.autoClear,om=R.shadowMap.autoUpdate;R.setClearColor(0,0);R.autoClear=true;R.shadowMap.autoUpdate=false;R.setRenderTarget(t);try{R.render(feuillet,oeil)}finally{R.setRenderTarget(null);R.autoClear=auto;R.shadowMap.autoUpdate=om;R.setClearColor(c0,a0)}t.cle12=cle;return t}
}
//@@ poses.js
'use strict'
// Les poses. Fier, songeur, le poing au ciel ou à plat ventre dans l'herbe : une trentaine de façons de se tenir devant un peintre.
// Une pose est une phrase : où est le bassin, comment penche le dos, où vont les mains et les pieds. Le corps suit tout seul, avec les bras et les jambes
// d'empoignade.js : rien ne s'étire, rien n'entre dans le sol, et l'on glisse d'une pose à l'autre. Il respire ; il ne tremble pas.
//   b : le bassin [à droite, haut, derrière], depuis ses pieds        d : le dos [en arrière, à gauche, penché]        k : les hanches, si elles ne suivent pas le dos
//   t : la tête                                                       m : les mains, [gauche, droite], mesurées depuis le bassin et dans le sens du dos ; sol:1 les mesure depuis ses pieds
//   c : vers où pointent les coudes                                   p : les pieds [à droite, derrière, pointe, haut, cou-de-pied]        g : vers où pointent les genoux
//   l : vers où va la lame      e : comment se tient l'écu      arme : il lui faut une arme      duo : il lui faut quelqu'un      ami : son compagnon      selle : la même, à cheval
const poses12={bas:0,liste:{},genres:[['debout','Debout'],['elan','Dans l’élan'],['arme','L’arme à la main'],['sol','Au sol'],['deux','À deux']],actif:p=>!!p.peint12,prendre(){},quitter(){}}
{
 const Z=poses12,{repere,ici,vers,tourne,duCorps,bascule}=empoigne.outils,v1=V(),v2=V(),v3=V(),v4=V(),v5=V(),q1=new T.Quaternion(),q2=new T.Quaternion(),e1=new T.Euler(),crane12=p=>p.head.visible?({noir:.6,gladiateur:.6,viking:.585,croise:.56,samourai:.59,oni:.58,general:.575,dragon:.62,lion:.62,lune:.585}[p.look?.heaume]||.565):.44
 const hanche=[[-.52,.03,-.09],[.52,.03,-.09]],dehors=[[-1,.08,.5],[1,.08,.5]],libre=[[-.57,-.05,-.12],[.57,-.05,-.12]],bas=[[-.9,-.3,.5],[.9,-.3,.5]],pieds=[[-.29,.05,.26],[.29,-.05,-.26]],croises=[[.15,.29,-.58],[-.15,.38,-.64]],serres=[[-.95,-.42,-.05],[.95,-.42,-.05]]
 const P=(nom,genre,mot,o)=>{Z.liste[nom]={nom:mot,genre,b:[0,.71,0],d:[0,0,0],t:[0,0,0],m:libre,c:bas,p:pieds,...o}}
 const G=(m,...r)=>r.reduce((o,q,i)=>{if(q)o[i]=q;return o},[...m]) // la même chose, sauf une main (ou un pied)
 // ---- Debout --------------------------------------------------------------------------------------------------------------------------------------------
 P('fiere','debout','Fière',{b:[0,.76,0],d:[.07,0,0],t:[.06,0,0],m:hanche,c:dehors,p:[[-.33,.03,.3],[.33,-.03,-.3]],mine:'calme'})
 P('bras','debout','Bras croisés',{b:[.05,.73,0],d:[.05,.14,-.03],t:[.05,-.10,.04],m:croises,c:serres,p:[[-.30,-.14,.4],[.25,.06,-.2]],mine:'calme'})
 P('salut','debout','Un grand salut',{b:[-.03,.75,0],d:[.05,-.08,.05],t:[.06,0,.09],m:[[-.52,.03,-.09],[.80,.90,-.18]],c:[[-1,.08,.5],[.5,-.9,.25]],vit:(o,x)=>{o.dm[1][0]=.075*sin(x*6)},mine:'rire',selle:{a:null,b:[.80,.86,-.2],c:{tx:.06,tz:.07}}})
 P('coeur','debout','La main sur le cœur',{b:[0,.75,0],d:[.04,.10,0],t:[.10,-.06,-.04],m:[[-.57,-.05,.02],[.04,.34,-.55]],c:[[-.9,-.2,.6],[.9,-.42,-.1]],p:[[-.24,.02,.22],[.24,-.02,-.22]],mine:'calme'})
 P('songe','debout','Songeuse',{b:[.05,.72,0],d:[-.04,.16,-.04],t:[.04,.10,.14],m:[[.04,.20,-.53],[.13,.50,-.55]],c:[[-.9,-.45,-.1],[.75,-.75,-.1]],p:[[-.27,-.16,.42],[.23,.05,-.12]],mine:'ferme'})
 P('viens','debout','Viens donc !',{b:[0,.71,-.04],d:[-.12,-.16,0],t:[.14,.08,.08],m:[[-.52,.03,-.09],[.40,.40,-.64]],c:[[-1,.08,.5],[.8,-.6,.1]],p:[[-.28,.16,.4],[.24,-.26,-.08]],mine:'sourire'})
 P('dos','debout','Par-dessus l’épaule',{b:[0,.75,0],d:[.03,-.46,0],t:[.05,-.62,-.04],m:[[-.55,-.02,-.06],[.52,.03,-.09]],c:[[-.9,-.2,.5],[1,.08,.5]],p:[[-.30,.03,.3],[.30,-.06,-.2]],cap:2.42,mine:'calme'})
 P('hercule','debout','Hercule',{b:[0,.74,0],d:[.10,0,0],t:[.05,.18,0],m:[[-.76,.78,-.10],[.76,.78,-.10]],c:[[-.62,-.8,0],[.62,-.8,0]],p:[[-.36,0,.4],[.36,0,-.4]],vit:(o,x)=>{const k=.05*max(0,sin(x*3.4))**3;o.dm[0][0]=k;o.dm[1][0]=-k},mine:'dents'})
 P('rire','debout','Morte de rire',{b:[0,.70,-.05],d:[.22,0,0],t:[.20,0,.10],m:[[-.15,.06,-.50],[.15,.12,-.52]],c:[[-1,-.2,.1],[1,-.2,.1]],p:[[-.31,.02,.3],[.31,-.06,-.3]],vit:(o,x)=>{const k=sin(x*15);o.b[1]+=.010*k;o.t[0]+=.035*k},mine:'rire'})
 // ---- Dans l'élan -----------------------------------------------------------------------------------------------------------------------------------------
 P('victoire','elan','Victoire !',{b:[0,.80,0],d:[.13,0,0],t:[.12,0,0],m:[[-.74,.96,-.10],[.74,.96,-.10]],c:[[-.8,-.35,.3],[.8,-.35,.3]],p:[[-.31,.02,.25,.17,-.12],[.31,-.02,-.25,.17,-.12]],mine:'rire',selle:{a:[-.74,.94,-.12],b:[.74,.94,-.12],c:{rx:.1,tx:.12}}})
 P('bond','elan','Un bond de joie',{b:[0,1.18,.02],d:[.08,.18,.06],t:[.10,-.10,-.04],m:[[-.80,.80,-.12],[.78,.94,-.14]],c:[[-.6,-.7,.3],[.6,-.7,.3]],p:[[-.30,-.02,.35,.62,-.55],[.27,.44,-.15,.78,-1.15]],g:[[-.3,.2,-1],[.25,.05,-1]],air:1,mine:'rire'})
 P('course','elan','En pleine course',{b:[0,.76,0],d:[-.20,.18,0],t:[.16,-.10,0],m:[[-.50,.10,.28],[.33,.40,-.50]],c:[[-.6,-.2,1],[.8,-.7,.2]],p:[[-.20,-.46,0,.40,.22],[.20,.54,0,.44,-1.25]],g:[[-.1,.6,-1],[.1,-.2,-1]],air:1,mine:'dents'})
 P('danse','elan','Un pas de danse',{b:[-.05,.76,0],d:[.03,-.30,.09],t:[.04,.22,.10],m:[[-.26,.24,-.55],[.66,.98,-.20]],c:[[-1,-.1,-.1],[.85,-.3,.35]],p:[[-.10,.02,.7],[.20,-.40,-.75,.21,-.42]],g:[[-.5,.1,-1],[.75,.2,-1]],vit:(o,x)=>{o.d[1]+=.05*sin(x*2.2);o.b[1]+=.012*abs(sin(x*2.2))},mine:'sourire'})
 P('vol','elan','Comme un oiseau',{b:[.02,.76,.02],d:[-.42,0,0],k:[-.30,0,0],t:[.44,0,0],m:[[-1.02,.58,.08],[1.02,.58,.08]],c:[[-.3,-.7,.6],[.3,-.7,.6]],p:[[-.06,-.03,.1],[.22,.66,0,.62,-1.35]],g:[[-.1,.1,-1],[.1,-.6,-.6]],mine:'rire'})
 P('heros','elan','Tombée du ciel',{b:[0,.47,.04],d:[-.40,.16,0],k:[-.12,.1,0],t:[.40,-.14,0],m:[[-.86,.50,.26],[.34,.12,-.60,1]],c:[[-.4,-.3,.9],[.9,.35,.3]],p:[[-.38,-.26,.5],[.24,.40,-.1,.16,-2.15]],g:[[-.55,.7,-.6],[.35,-.3,-1]],mine:'dents'})
 // ---- L'arme à la main ---------------------------------------------------------------------------------------------------------------------------------------
 P('ciel','arme','Le fer au ciel',{arme:1,b:[0,.77,0],d:[.10,-.12,-.03],t:[.14,-.06,0],m:[[-.52,.03,-.09],[.70,.98,-.08]],me:[-.64,.22,-.30],c:[[-1,.08,.5],[.9,-.25,.35]],p:[[-.35,.03,.35],[.34,-.10,-.3]],l:[-.12,1,-.06],mine:'dents',selle:{a:null,b:[.68,.98,-.12],l:[0,1.45],c:{rx:.1,tx:.14}}})
 P('epaule','arme','Le fer sur l’épaule',{arme:1,b:[-.05,.73,0],d:[.06,-.14,.04],t:[.05,.12,-.05],m:[[-.52,.03,-.09],[.58,.28,-.38]],me:[-.60,.16,-.26],c:[[-1,.08,.5],[.8,-.75,.1]],p:[[-.24,.05,.2],[.31,-.12,-.42]],l:[.26,.62,.80],mine:'sourire'})
 P('plante','arme','Le fer planté',{arme:1,b:[0,.76,0],d:[.03,0,0],t:[.02,0,0],m:null,c:[[-.95,-.35,.1],[.95,-.35,.1]],p:[[-.31,.03,.3],[.31,.03,-.3]],canne:1,mine:'ferme'})
 P('garde','arme','En garde',{arme:1,b:[0,.65,.02],d:[-.08,-.30,0],t:[.06,.26,0],m:[[-.40,.36,-.50],[.64,.22,-.20]],me:[-.34,.36,-.56],c:[[-.9,-.4,.1],[.8,-.3,.6]],p:[[-.24,-.30,.12],[.31,.28,-.62]],l:[-.10,.52,-.85],e:[-.05,.30,0],mine:'dents'})
 P('fente','arme','À l’assaut',{arme:1,b:[0,.57,-.10],d:[-.32,.42,0],k:[-.12,.2,0],t:[.28,-.34,0],m:[[-.80,.50,.26],[.46,.52,-.60]],me:[-.76,.40,.10],c:[[-.4,-.4,.9],[.7,-.7,.2]],p:[[-.24,-.66,.05],[.27,.50,-.75,.17,-.4]],g:[[-.2,.5,-1],[.3,.1,-1]],l:[-.06,.12,-1],mine:'furieux'})
 P('serment','arme','Le serment',{arme:1,b:[.02,.50,.06],d:[-.10,0,0],k:[-.04,0,0],t:[-.18,0,0],m:null,c:[[-.95,-.25,.3],[.95,-.25,.3]],p:[[-.27,-.38,.16],[.25,.30,-.12,.16,-2.2]],g:[[-.42,.75,-.6],[.28,-.3,-1]],canne:.72,mine:'calme'})
 // ---- Au sol --------------------------------------------------------------------------------------------------------------------------------------------------
 P('assise','sol','Assise, un genou levé',{b:[.02,.25,.12],d:[.12,.10,-.02],t:[.02,-.08,.05],m:[[-.52,.12,.44,1],[.36,.60,-.26,1]],c:[[-.6,-.1,1],[.8,-.4,.2]],p:[[-.26,-.60,.34,.165,.62],[.24,-.34,-.2]],g:[[-.3,1,-.1],[.35,1,-.35]],mine:'sourire'})
 P('tailleur','sol','En tailleur',{b:[0,.245,.10],d:[.03,0,0],t:[.04,0,0],m:[[-.47,.33,-.28,1],[.47,.33,-.28,1]],c:[[-.95,-.2,.4],[.95,-.2,.4]],p:[[.13,-.26,-1.1,.16,-.15],[-.13,-.38,1.1,.16,-.15]],g:[[-1,.3,-.55],[1,.3,-.55]],mine:'calme'})
 P('boude','sol','Boudeuse',{b:[0,.245,.10],d:[.02,.12,.02],t:[.14,-.62,.05],fixe:1,m:croises,c:serres,p:[[.13,-.26,-1.1,.16,-.15],[-.13,-.38,1.1,.16,-.15]],g:[[-1,.3,-.55],[1,.3,-.55]],vit:(o,x)=>{o.dp[1][4]=.28*max(0,sin(x*9))},mine:'triste'})
 P('repos','sol','Les jambes au soleil',{b:[0,.25,.10],d:[.34,0,0],t:[-.02,.12,.03],m:[[-.55,.12,.56,1],[.55,.12,.56,1]],c:[[-.6,-.1,1],[.6,-.1,1]],p:[[-.20,-.60,.3,.17,.75],[.02,-.66,-.1,.36,.72]],g:[[-.2,1,-.1],[.3,1,-.1]],mine:'sourire'})
 P('sieste','sol','La sieste',{couche:1,cap:1.95,b:[0,0,.06],d:[0,0,.03],t:[-.12,.18,.10],m:[[-.13,.10,-.48],[.13,.14,-.52]],c:[[-1,-.35,-.1],[1,-.35,-.1]],p:[[-.24,-.40,.2],[.03,-.62,-.75,.50,.65]],g:[[-.25,1,-.2],[.65,.9,-.25]],yeux:0,vit:(o,x)=>{const k=.012*sin(x*1.3);o.dm[0][2]=o.dm[1][2]=-k},mine:'dort'})
 P('ventre','sol','À plat ventre',{cap:.35,b:[0,.33,.12],d:[-1.18,0,0],k:[-1.46,0,0],t:[1.02,0,.05],m:[[.12,.13,-.80,1],[-.12,.15,-.88,1]],c:[[-1,.1,.2],[1,.1,.2]],p:[[-.17,.62,0,.56,-2.8],[.17,.52,0,.62,-3.0]],g:[[-.1,-1,.3],[.1,-1,.3]],vit:(o,x)=>{o.dp[0][1]=.09*sin(x*2.6);o.dp[1][1]=-.09*sin(x*2.6)},mine:'sourire'})
 P('endormie','sol','Endormie assise',{b:[0,.25,.12],d:[-.16,.05,.05],t:[-.34,.10,.20],m:[[-.36,.38,-.36,1],[.36,.38,-.36,1]],c:[[-.9,-.3,.3],[.9,-.3,.3]],p:[[-.25,-.38,.2],[.25,-.42,-.2]],g:[[-.25,1,-.35],[.25,1,-.35]],yeux:0,fixe:1,vit:(o,x)=>{o.d[0]+=.022*sin(x*1.2);o.t[0]+=.03*sin(x*1.2)},mine:'dort'})
 // ---- À deux -----------------------------------------------------------------------------------------------------------------------------------------------------
 // ou : la place de l'autre [à droite, derrière, son cap] ; lui : ce qu'il fait de son côté.
 P('dosados','deux','Dos à dos',{duo:1,b:[0,.74,.02],d:[.10,.06,0],t:[.02,.10,0],m:croises,c:serres,p:[[-.28,-.10,.36],[.26,-.02,-.24]],ou:[0,.98,PI],lui:'bras',cap:1.22,mine:'calme'})
 P('amis','deux','Bras dessus, bras dessous',{duo:1,b:[.03,.74,0],d:[.04,-.06,-.05],t:[.03,-.06,-.10],m:[[-.52,.03,-.09],[.94,.46,.12]],c:[[-1,.08,.5],[.2,-.6,.9]],ou:[1.02,.02,0],lui:'amis2',mine:'rire'})
 P('amis2','',"",{b:[-.03,.74,0],d:[.04,.06,.05],t:[.03,.06,.10],m:[[-.94,.46,.12],[.52,.03,-.09]],c:[[-.2,-.6,.9],[1,.08,.5]],mine:'rire'})
 // Les mains se touchent devant, sous les visages : on voit tout. Z.bas : de combien la main descend pour un plus petit que soi.
 P('tope','deux','Tope là !',{duo:1,b:[.02,.76,-.03],d:[.02,.16,0],t:[.08,-.06,0],m:[[-.52,.03,-.09],[.40,.42,-.62]],c:[[-1,.08,.5],[.85,-.55,.05]],p:[[-.28,.12,.35],[.26,-.14,-.12]],ou:[.10,-1.16,PI],cap:1.12,lui:'tope',vit:(o,x)=>{o.dm[1][1]=Z.bas},mine:'rire'})
 P('ronde','deux','La ronde',{duo:1,b:[0,.76,-.02],d:[.05,.10,.05],t:[.06,0,-.08],m:[[-.36,.30,-.56],[.36,.30,-.56]],c:[[-.9,-.5,.1],[.9,-.5,.1]],p:[[-.24,.04,.3],[.24,-.36,-.3,.24,-.3]],ou:[0,-1.08,PI],cap:1.15,lui:'ronde',vit:(o,x)=>{o.dm[0][1]=o.dm[1][1]=Z.bas;o.b[1]+=.02*abs(sin(x*2.4));o.d[2]+=.04*sin(x*2.4)},mine:'rire'})
 P('caresse','deux','Une caresse',{ami:1,b:[-.03,.50,.08],d:[-.30,.05,0],k:[-.10,0,0],t:[.02,-.12,-.08],m:[[-.40,.44,-.34,1],[.34,.62,-.62,1]],c:[[-.9,-.2,.3],[.9,-.2,.3]],p:[[-.27,-.34,.24],[.24,.30,-.12,.16,-2.2]],g:[[-.42,.75,-.6],[.28,-.3,-1]],pal:[.34,-.98,PI,0,'assis'],vit:(o,x)=>{o.dm[1][2]=.05*sin(x*3)},mine:'sourire'})
 P('calin','deux','Dans les bras',{ami:1,b:[0,.75,.02],d:[.08,0,0],t:[-.10,.12,.10],m:[[-.20,.16,-.56],[.20,.20,-.60]],c:[[-1,-.35,-.05],[1,-.35,-.05]],pal:[0,-.66,.35,.86,'couche'],mine:'sourire'})
 // ---- Du mot au corps ----------------------------------------------------------------------------------------------------------------------------------------------
 // Rien ne touche le casque ni le plastron par hasard : la main glisse à leur surface.
 const horsDuCorps=(v,p,R1)=>{let x=v.x,y=v.y-.943,z=v.z,n=hypot(x,y,z);const r=R1+.095;if(n<r&&n>.05)v.set(x*r/n,.943+y*r/n,z*r/n);const a9=.50,b9=.46,c9=p.coupe==='viking'?.70:p.coupe==='nu'||p.outfit!=='armure'?.40:.52;x=v.x/a9;y=(v.y-.36)/b9;z=v.z/c9;n=hypot(x,y,z);if(n<1&&n>.05){v.x/=n;v.z/=n;v.y=.36+(v.y-.36)/n}}
 const dm=[[0,0,0],[0,0,0]],dp=[[0,0,0,0,0],[0,0,0,0,0]],o9={b:[0,0,0],d:[0,0,0],t:[0,0,0],dm,dp}
 function dresser(p,o,A){
  const D=A.D,x=A.t,s9=p.gaucher&&!D.duo?-1:1,R1=crane12(p),souf=sin(x*1.75);for(const L of [dm,dp])for(const q of L)q.fill(0);for(const k of ['b','d','t'])for(let i=0;i<3;i++)o9[k][i]=D[k][i];D.vit?.(o9,x)
  o9.b[1]+=.006*souf;o9.d[0]+=.010*souf;o9.t[0]-=.006*souf
  repere(p,p.h);const haut=D.couche?({viking:.42,croise:.42}[p.coupe]||.40)+.02:o9.b[1];ici(o.b,o9.b[0]*s9,haut,o9.b[2]);tourne(o.q,(D.couche?bascule(p):0)+o9.d[0],o9.d[1]*s9,o9.d[2]*s9);if(D.k)tourne(o.k,D.k[0],D.k[1]*s9,D.k[2]*s9);else o.k.copy(o.q)
  // La tête : ce que dit la pose, puis vers celui qui peint. Droite dans le monde, et jamais plus tournée qu'un cou ne le permet.
  o.h.setFromEuler(e1.set(o9.t[0],o9.t[1]*s9,o9.t[2]*s9,'YXZ'))
  if(A.vise&&!D.fixe&&D.yeux!==0){v1.copy(A.vise).sub(duCorps(v2,o,0,.96,0));const L=hypot(v1.x,v1.z)||1,X=clamp(atan2(v1.y,L),-.5,.75);q2.setFromEuler(e1.set(X+o9.t[0]*.35,atan2(-v1.x,-v1.z),o9.t[2]*s9,'YXZ')).premultiply(q1.copy(o.q).invert());const w=o.h.angleTo(q2),k=A.part??.86;if(w<2.7)o.h.slerp(q2,min(k,1.02/max(w,.01)))}
  const ecu=p.shield.visible,arme=p.armed&&p.sword.visible
  for(const j of [0,1]){
   const i=s9<0?1-j:j,f=s9 // un gaucher prend la même pose dans un miroir
   const F=D.p[j]||pieds[j],g=D.g?.[j]||[(j?1:-1)*.22,.08,-1];ici(o.P[i],F[0]*f,F[3]??.151,(F[1]+dp[j][1]));vers(o.G[i],g[0]*f,g[1],g[2]);tourne(o.F[i],(F[4]||0)+dp[j][4],F[2]*f,0)
   const c=D.c[j];o.C[i].set(c[0]*f,c[1],c[2]).applyQuaternion(o.q);if(p.hands[i].perdu)continue
   let m=D.m?.[j]||libre[j];if(A.porte&&j===0){m=[-.84,.36,-.42];o.C[i].set(-.85*f,.35,.45).applyQuaternion(o.q)} // le bras passe par-dessus le heaume
   if(ecu&&i===0&&D.me)m=[D.me[0]*f,D.me[1],D.me[2]];const X=m[0]*f+dm[j][0]*f,Y=m[1]+dm[j][1],W=m[2]+dm[j][2]
   if(m[3])ici(o.M[i],X,Y,W);else{v1.set(X,Y,W);horsDuCorps(v1,p,R1);duCorps(o.M[i],o,v1.x,v1.y,v1.z)}
  }
  A.sens=null
  if(D.canne&&arme){ // la pointe au sol, les deux mains sur la garde ; une lance se tient debout, le talon par terre
   const l=allonge9[p.weapon]||1.3,i=p.gaucher?0:1,g=A.garde??=V(),S=A.lame??=V();if(p.weapon==='spear'){ici(g,.40*s9,min(1.05,D.canne*1.05),-.40);vers(S,.03*s9,1,-.02)}else{const y=min(D.canne*1.24,l-.04),z=sqrt(max(.0004,l*l-y*y));ici(g,.03*s9,y,-.54);vers(S,0,-y,-z)}
   o.M[i].copy(g);if(!ecu&&p.weapon!=='spear')o.M[1-i].copy(g).add(v2.set(0,.10,0)).addScaledVector(S,-.02);A.sens=S;if(ecu)duCorps(o.M[0],o,-.62,.20,-.26)
  }else if(D.canne){for(const i of [0,1])if(!p.hands[i].perdu){const s=i?1:-1;v1.set(s*.52,.03,-.09);duCorps(o.M[i],o,v1.x,v1.y,v1.z)}}
  else if(D.l&&arme)A.sens=vers(A.lame??=V(),D.l[0]*s9,D.l[1],D.l[2])
 }
 agonie.poses.peint12=dresser
 // La lame va où dit la pose, l'écu regarde devant.
 const mb=new T.Matrix4()
 function tenir(p){
  const A=p.agonie,m=p.hands[p.gaucher?0:1].hand;if(p.armed&&p.sword.visible&&p.sword.parent===m){p.root.updateMatrixWorld(true);const S=A.sens||vers((repere(p,p.h),v5),(p.gaucher?-1:1)*.16,-.52,-.72),fz=v1.copy(S).negate(),fx=v2.set(cos(p.h),0,-sin(p.h));fx.addScaledVector(fz,-fx.dot(fz));if(fx.lengthSq()<.01)fx.set(sin(p.h),0,cos(p.h)).addScaledVector(fz,-fz.x*sin(p.h)-fz.z*cos(p.h));fx.normalize();const fy=v3.crossVectors(fz,fx);q1.setFromRotationMatrix(mb.makeBasis(fx,fy,fz));p.sword.quaternion.copy(q1.premultiply(m.getWorldQuaternion(q2).invert()))}
  if(p.shield.visible&&p.shield.parent!==world){const e=A.D.e||[-.08,.55,.04];repere(p,p.h);tourne(q1,e[0],e[1],e[2]);p.body.getWorldQuaternion(q2);p.shield.quaternion.copy(q2.invert().multiply(q1))}
 }
 {const a0=animate;animate=function(p,d){a0(p,d);if(p.peint12&&p.k==='agonie'&&p.agonie?.D)tenir(p)}}
 // Prendre une pose, en changer (il y va en une demi-seconde), la quitter.
 Z.prendre=(p,nom,passe=.55)=>{const D=Z.liste[nom];if(!D||R.software)return false;const neuf=!p.peint12
  if(neuf)p.peint12={k:p.k,u:p.u,d:p.d,agonie:p.agonie,h:p.h,mine:p.mine9,calme:p.calm}
  Object.assign(p,{k:'agonie',u:0,force:0,done:true,geste:null,block:0,guarding:false,salute:0,wobble:0,balance:0})
  const A=p.agonie?.D?p.agonie:p.agonie={quoi:'epilogue',phase:'epilogue',i:0,t:0,res:0,graine:3,peur:0,main:[V(),V()],pris:[false,false],L:[],bloc:0,pares:0,cap:p.h,reste:99}
  A.pose='peint12';A.i++;A.nom=nom;A.D=D;A.passe=neuf?.35:passe;p.mine9=D.mine||'calme';return true}
 Z.quitter=p=>{const s=p.peint12;if(!s)return;p.peint12=null;Object.assign(p,{k:s.k==='agonie'?'agonie':'',u:s.k==='agonie'?s.u:0,agonie:s.agonie||null,mine9:s.mine||null,calm:s.calme});for(const l of p.legs){l.px=null;l.swing=null}}
 Z.temps=(p,d)=>{if(p.agonie?.D)p.agonie.t+=d}
}
//@@ cadres.js
'use strict'
// Les cadres et les bandeaux du peintre. Une moulure est une forme avant d'être une image : on donne la hauteur du bois en chaque point, le relief sculpté, et la lumière
// d'une fenêtre, en haut à gauche, fait le reste : l'or accroche, le creux s'assombrit, l'onglet se voit dans les coins. Tout se calcule une fois et se garde.
//   cadres12.moulure(style, L, H) → une toile dont le milieu est vide, à poser sur un tableau de L par H points ; cadres12.marge(style) : sa largeur, en part du petit côté.
//   cadres12.habiller(ctx, {x, y, l, h}, {bandeau, nom, titre, blason, cape}) : le bandeau, par-dessus.
const cadres12={
 liste:{or:{nom:'Or sculpté',m:.115,t3:'or'},chene:{nom:'Chêne',m:.095,t3:'chene'},noir:{nom:'Ébène',m:.092,t3:'noir'},argent:{nom:'Argent',m:.092,t3:'argent'},rustique:{nom:'Planches',m:.082,t3:'rustique'},fin:{nom:'Baguette',m:.046,t3:'fin'},aucun:{nom:'Sans cadre',m:0,t3:'fin'}},
 bandeaux:{ruban:{nom:'Ruban'},plaque:{nom:'Plaque'},ecu:{nom:'Écusson'},aucun:{nom:'Rien'}},
 marge(k){return (this.liste[k]||this.liste.aucun).m}}
{
 const C=cadres12,{PI,sin,cos,min,max,abs,sqrt,exp,floor,hypot,atan2,pow}=Math,borne=(v,a=0,b=1)=>v<a?a:v>b?b:v,lisse=(a,b,x)=>{x=borne((x-a)/(b-a));return x*x*(3-2*x)},mele=(a,b,t)=>a+(b-a)*t,frac=x=>x-floor(x)
 const h1=(x,y)=>{let n=Math.imul(x|0,374761393)+Math.imul(y|0,668265263)|0;n=Math.imul(n^n>>>13,1274126177);return ((n^n>>>16)>>>0)/4294967296},n2=(x,y)=>{const i=floor(x),j=floor(y),u=x-i,v=y-j,a=u*u*(3-2*u),b=v*v*(3-2*v);return mele(mele(h1(i,j),h1(i+1,j),a),mele(h1(i,j+1),h1(i+1,j+1),a),b)}
 // ---- Les reliefs : s va du dehors (0) au tableau (1), t court le long du côté, en largeurs de moulure -----------------------------------------------------
 const jonc=(s,c,l)=>{const x=(s-c)/l;return x*x<1?sqrt(1-x*x):0},bute=(t,p)=>frac(t/p+.5)-.5
 const perles=(s,t,c,l,p)=>{const x=bute(t,p)*p/l,y=(s-c)/l,r=x*x+y*y;return r<1?sqrt(1-r):0}
 // Une feuille d'acanthe : large au pied, pointue au bout, une nervure, des lobes qui se soulèvent.
 const feuille=(x,y)=>{if(y<0||y>1)return 0;const w=.50*pow(sin(PI*min(1,.16+.84*y)),.62)*(1+.13*cos(y*21)),k=abs(x)/w;if(k>=1)return 0;return sqrt(1-k*k)*(.72+.28*sin(PI*y))-.30*exp(-x*x*420)*(1-y)+.10*cos(k*9-y*8)*(1-k)}
 const frise=(s,t,a,b,p)=>{const y=(b-s)/(b-a);return max(feuille(bute(t,p),y),.62*feuille(bute(t+p/2,p),y*1.12))}
 const oves=(s,t,a,b,p)=>{const y=(s-a)/(b-a);if(y<0||y>1)return 0;const x=bute(t,p),r=hypot(x*2.7,(y-.42)*2.1),o=r<1?sqrt(1-r*r):0,c=abs(r-1.22);return max(o,c<.17?.62*sqrt(1-c*c/.0289):0)}
 const styles={
  or:{h:(s,t)=>.10+.20*jonc(s,.045,.045)+.42*lisse(.09,.16,s)*(1-lisse(.50,.60,s))*(.55+.45*sin(PI*borne((s-.09)/.5)))+.20*frise(s,t,.12,.56,.52)+.36*lisse(.55,.61,s)*(1-lisse(.80,.83,s))*.6+.17*perles(s,t,.665,.052,.115)+.05*lisse(.83,.86,s)*(1-lisse(.97,1,s))+.08*jonc(s,.945,.035),coin:.62,p:'or'},
  argent:{h:(s,t)=>.10+.18*jonc(s,.05,.05)+.46*jonc(s,.36,.28)+.13*frise(s,t,.14,.58,.34)*jonc(s,.36,.27)+.10*jonc(s,.67,.030)+.16*oves(s,t,.71,.90,.17)+.07*jonc(s,.95,.03),coin:.5,p:'argent'},
  chene:{h:(s,t)=>.12+.26*jonc(s,.10,.10)+.34*lisse(.18,.44,s)*(1-lisse(.62,.76,s))+.09*jonc(s,.80,.035)+.06*jonc(s,.93,.055)-.03*n2(t*3,s*40),coin:0,p:'chene',filet:[.875,1]},
  noir:{h:(s,t)=>.10+.24*jonc(s,.09,.09)+(s>.20&&s<.44?.028*sin(t*74)*sin(PI*(s-.2)/.24):0)+.30*jonc(s,.55,.15)+(s>.70&&s<.84?.022*sin(t*96)*sin(PI*(s-.7)/.14):0)+.10*jonc(s,.93,.06),coin:0,p:'noir',filet:[.875,1],fil2:[.665,.695]},
  rustique:{h:(s,t)=>.34*pow(sin(PI*borne(.035+.93*s)),.22)+.035*(n2(t*1.3,s*26)-.5)-.05*exp(-pow((s-.52+.05*sin(t*2))*26,2)),coin:0,p:'bois',clous:1},
  fin:{h:(s,t)=>.14+.34*jonc(s,.44,.44)*(.7+.3*lisse(0,.4,s))+.10*jonc(s,.90,.09),coin:0,p:'noyer',filet:[.80,1]}}
 // Du sombre au clair : ce que renvoie chaque matière quand la lumière monte.
 const rampes={or:[[38,17,6],[104,56,16],[186,119,35],[240,184,76],[255,226,140],[255,250,222]],argent:[[24,26,34],[70,76,90],[128,138,154],[184,194,208],[226,232,242],[255,255,255]],chene:[[26,13,7],[66,37,19],[110,67,36],[150,97,56],[190,135,86],[236,196,146]],noyer:[[18,8,5],[48,25,14],[84,46,26],[120,70,40],[160,102,62],[218,168,118]],bois:[[36,24,16],[84,60,40],[136,102,70],[178,142,102],[208,176,134],[240,216,178]],noir:[[7,5,6],[20,15,17],[38,30,33],[64,54,58],[118,106,112],[226,218,222]]}
 const teinte=(R,k,o)=>{k=borne(k)*4.999;const i=floor(k),u=k-i,A=R[i],B=R[min(5,i+1)];o[0]=A[0]+(B[0]-A[0])*u;o[1]=A[1]+(B[1]-A[1])*u;o[2]=A[2]+(B[2]-A[2])*u}
 // Calcule la moulure : pour chaque point, sa hauteur, sa pente, sa couleur.
 function* tailler(style,L,H){
  const S=styles[style];if(!S)return null;const W=Math.round(C.marge(style)*min(L,H)),X=L+2*W,Y=H+2*W,D=new Uint8ClampedArray(X*Y*4),R=rampes[S.p],Or=rampes.or,o=[0,0,0],e=1.2/W,lx=-.52,ly=-.60,lz=.61,hx=lx,hy=ly,hz=lz+1,hn=hypot(hx,hy,hz),bois=S.p!=='or'&&S.p!=='argent'
  const coin=(s,t,a,b)=>{ // un bouquet dans chaque angle : a, b, la place dans le carré du coin
   const x=a-.5,y=b-.5,r=hypot(x,y)/S.coin;if(r>=1)return 0;const w=atan2(y,x);return (sqrt(1-r*r)*(.52+.13*cos(w*8)*lisse(.12,.4,r))+.20*max(0,1-r*r*14))*lisse(1,.82,r)}
  for(let y=0;y<Y;y++){if(y%6===5)yield;for(let x=0;x<X;x++){
   if(x>=W&&x<W+L&&y>=W&&y<W+H){x=W+L-1;continue}
   const g=x+.5,d=X-x-.5,h=y+.5,b=Y-y-.5,m=min(g,d,h,b),cote=m===h?0:m===b?1:m===g?2:3,s=m/W,t=(cote<2?x+.5-X/2:y+.5-Y/2)/W,ha=(q,r)=>{let v=S.h(q,r);if(S.coin){const u=(cote<2?X:Y)/(2*W)-abs(r);if(u<1.2)v=max(v,.10+coin(q,r,u,q))}return v}
   const v=ha(s,t),ds=(ha(s+e,t)-v)/e,dt=(ha(s,t+e)-v)/e;let nx,ny;if(cote===0){nx=-dt;ny=-ds}else if(cote===1){nx=-dt;ny=ds}else if(cote===2){nx=-ds;ny=-dt}else{nx=ds;ny=-dt}
   const k=.42,n=hypot(nx*k,ny*k,1),A=nx*k/n,B=ny*k/n,N=1/n,dif=max(0,A*lx+B*ly+N*lz),sp=max(0,(A*hx+B*hy+N*hz)/hn),onglet=(cote<2?min(g,d):min(h,b))-m<1.1?.70:1,dore=!bois||S.filet&&s>S.filet[0]&&s<S.filet[1]||S.fil2&&s>S.fil2[0]&&s<S.fil2[1]
   let l=(.20+.62*dif)*(.55+.75*borne(v/.6))*onglet;const gr=bois&&!dore?n2(t*2.2+cote*17,s*30+cote*9)*.55+n2(t*9,s*85)*.45:n2(x*.11,y*.11)*.5+n2(x*.7,y*.7)*.5;l*=bois&&!dore?.72+.56*gr:.90+.20*gr;l+=dore?.50*pow(sp,26)+.12*pow(sp,6):S.p==='noir'?.42*pow(sp,30):.14*pow(sp,14)
   if(S.clous){const u=(cote<2?X:Y)/(2*W)-abs(t),r=hypot(u-.5,s-.5)/.085;if(r<1){l=.15+.5*sqrt(1-r*r)*(1-r*.4)-(u-.5)*1.6;teinte(rampes.argent,l*.72,o)}else{l*=r<1.7?.62+.38*(r-1)/.7:1;l*=abs(u-1)<.018?.35:1;teinte(R,l,o)}}else teinte(dore&&bois?Or:R,dore&&bois?l*1.05:l*(S.p==='or'?.80:S.p==='argent'?.86:1),o)
   // L'or s'use sur les arêtes : la terre rouge affleure.
   if(S.p==='or'){const u=lisse(.50,.82,n2(x*.05,y*.05)*.7+n2(x*.31,y*.31)*.3)*lisse(.30,.62,v)*.55;o[0]*=1-.16*u;o[1]*=1-.42*u;o[2]*=1-.50*u}
   const f=s<.03?.55+15*s:s>.985?.62:1,i=(y*X+x)*4;D[i]=o[0]*f;D[i+1]=o[1]*f;D[i+2]=o[2]*f;D[i+3]=255}}
  // L'ombre que le cadre jette sur la toile, en haut et à gauche surtout.
  const p=max(3,Math.round(W*.16));for(let y=0;y<H;y++)for(let x=0;x<L;x++){const a=x/p,b=y/p,c=(L-1-x)/(p*.4),d=(H-1-y)/(p*.4);if(min(a,b,c,d)>=1){if(x<L-p-1&&x>=p)x=L-p-1;continue}const q=1-(1-.62*max(0,1-a)**1.6)*(1-.62*max(0,1-b)**1.6)*(1-.3*max(0,1-c))*(1-.3*max(0,1-d)),i=((y+W)*X+x+W)*4;D[i]=22;D[i+1]=10;D[i+2]=4;D[i+3]=q*255}
  return {D,X,Y,W}
 }
 C.points=(style,L,H)=>{const g=tailler(style,L,H);for(;;){const q=g.next();if(q.done)return q.value}}
 const gardees=new Map(),poserToile=(cle,P)=>{if(!P)return null;const c=make('canvas');c.width=P.X;c.height=P.Y;c.getContext('2d').putImageData(new ImageData(P.D,P.X,P.Y),0,0);c.marge=P.W;while(gardees.size>11)gardees.delete(gardees.keys().next().value);gardees.set(cle,c);return c}
 C.moulure=(style,L,H)=>{const cle=style+L+'x'+H;return gardees.get(cle)||poserToile(cle,C.points(style,L,H))}
 // La même, taillée par petits copeaux : l'écran ne se fige jamais. Rend une promesse.
 const enCours=new Map();C.douce=(style,L,H)=>{const cle=style+L+'x'+H,c=gardees.get(cle);if(c||!styles[style])return Promise.resolve(c||null);let p=enCours.get(cle);if(p)return p
  p=new Promise(fin=>{const g=tailler(style,L,H),pas=()=>{const de=performance.now();let q;do q=g.next();while(!q.done&&performance.now()-de<9);if(q.done){enCours.delete(cle);fin(poserToile(cle,q.value))}else later(pas,0)};later(pas,0)});enCours.set(cle,p);return p}
 C.prete=(style,L,H)=>gardees.has(style+L+'x'+H);C.oublier=()=>gardees.clear()
 const fonds={or:['#f3cf72','#b87a22'],chene:['#96603a','#5a3218'],noir:['#4a3c42','#1c1517'],argent:['#e6ecf4','#7f8a9c'],rustique:['#b48c5e','#6e4d2c'],fin:['#8a5630','#4e2a16']}
 C.ebauche=(g,style,l,h,w)=>{const [a,b]=fonds[style]||fonds.or,q=g.createLinearGradient(0,0,l+2*w,h+2*w);q.addColorStop(0,a);q.addColorStop(1,b);g.fillStyle=q;g.fillRect(0,0,l+2*w,h+2*w);g.clearRect(w,w,l,h);g.strokeStyle='#2a1408';g.lineWidth=max(1,w*.05);g.strokeRect(w,w,l,h);g.strokeRect(0,0,l+2*w,h+2*w)}
 // ---- Les bandeaux -----------------------------------------------------------------------------------------------------------------------------------------------------
 // Une police tient dans sa place : on la réduit jusqu'à ce que le nom entre.
 const ajuste=(g,txt,police,px,large)=>{g.font=px+'px '+police;const w=g.measureText(txt).width;if(w>large){px*=large/w;g.font=px+'px '+police}return px}
 const TITRE='Rocker,Georgia,serif',MOT='Germania,"Trebuchet MS",sans-serif'
 const ecusson=(g,x,y,h,o)=>{const c=make('canvas');c.width=132;c.height=156;const q=c.getContext('2d');if(typeof presente==='object'&&presente.ecu&&o.blason)presente.ecu(q,o.cape,o.blason,o.couleur);const l=h*132/156;g.save();g.shadowColor='#1a0803b0';g.shadowBlur=h*.10;g.shadowOffsetY=h*.05;g.imageSmoothingQuality='high';g.drawImage(c,x-l/2,y-h/2,l,h);g.restore()}
 // Le grain du parchemin et ses taches : semés d'avance, posés en filigrane.
 let grain=null;const parchemin=()=>{if(grain)return grain;const c=make('canvas'),n=192;c.width=c.height=n;const g=c.getContext('2d'),d=g.createImageData(n,n);for(let y=0;y<n;y++)for(let x=0;x<n;x++){const v=n2(x*.08,y*.08)*.5+n2(x*.31,y*.31)*.3+h1(x,y)*.2,i=(y*n+x)*4;d.data[i]=96;d.data[i+1]=58;d.data[i+2]=22;d.data[i+3]=max(0,v-.42)*150}g.putImageData(d,0,0);return grain=c}
 function ruban(g,X,Y,L,h,o){ // un ruban de parchemin qui ondule, replié aux deux bouts
  const f=h*.17,fil=(a,b,k,n=26)=>{const P=[];for(let i=0;i<=n;i++){const u=mele(a,b,i/n);P.push([X+u*L/2,Y+f*(cos(u*PI*1.05)-.35)+k*h/2])}return P},forme=P=>{g.beginPath();P.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.closePath()}
  g.save();g.lineJoin='round'
  for(const s of [-1,1]){const x0=X+s*L*.43,x1=X+s*L*.60,dy=h*.30,P=[[x0,Y-h*.5+dy],[x1,Y-h*.62+dy],[x1-s*h*.34,Y-h*.08+dy],[x1,Y+h*.42+dy],[x0,Y+h*.5+dy]],G=g.createLinearGradient(x0,0,x1,0);G.addColorStop(0,'#7d5528');G.addColorStop(.35,'#cda768');G.addColorStop(1,'#b88f50');g.shadowColor='#12050299';g.shadowBlur=h*.22;g.shadowOffsetY=h*.12;forme(P);g.fillStyle=G;g.fill();g.shadowColor='transparent';g.lineWidth=max(1,h*.028);g.strokeStyle='#4c2c10';g.stroke()
   forme([[x0,Y+h*.5+dy],[X+s*L*.5,Y+h*.5+f*(cos(PI*1.05)-.35)],[x0,Y+h*.5+f*(cos(PI*.9)-.35)]]);g.fillStyle='#4a2b10';g.fill()}
  const haut=fil(-1,1,-1),bas=fil(1,-1,1),G=g.createLinearGradient(X-L/2,0,X+L/2,0);for(const [k,c] of [[0,'#c79c58'],[.10,'#ecd19a'],[.30,'#fbeecb'],[.55,'#f7e6bd'],[.86,'#ead09a'],[1,'#b98a48']])G.addColorStop(k,c)
  g.shadowColor='#12050299';g.shadowBlur=h*.26;g.shadowOffsetY=h*.14;forme([...haut,...bas]);g.fillStyle=G;g.fill();g.shadowColor='transparent';g.save();g.clip();g.globalAlpha=.55;g.fillStyle=g.createPattern(parchemin(),'repeat');g.fillRect(X-L,Y-h*2,L*2,h*4);g.globalAlpha=1;g.lineWidth=h*.045;g.strokeStyle='#a8752d99';for(const k of [-.80,.80]){const P=fil(-1,1,k);g.beginPath();P.forEach((p,i)=>i?g.lineTo(...p):g.moveTo(...p));g.stroke()}g.restore();forme([...haut,...bas]);g.lineWidth=max(1,h*.03);g.strokeStyle='#4c2c10';g.stroke()
  // Le nom suit la courbe du ruban, lettre après lettre.
  const suivre=(txt,police,px,dy,coul)=>{const p=ajuste(g,txt,police,px,L*.80);g.textAlign='left';g.textBaseline='alphabetic';const w=g.measureText(txt).width;let x=-w/2;for(let i=0;i<txt.length;i++){const a=g.measureText(txt.slice(0,i)).width,b=g.measureText(txt.slice(0,i+1)).width,u=(x+(a+b)/2)/(L/2),yy=Y+f*(cos(u*PI*1.05)-.35),pente=-f*PI*1.05*sin(u*PI*1.05)/(L/2);g.save();g.translate(X+x+(a+b)/2,yy+dy);g.rotate(Math.atan(pente));g.fillStyle='#fff8e066';g.fillText(txt[i],-(b-a)/2,max(.6,p*.035));g.fillStyle=coul;g.fillText(txt[i],-(b-a)/2,0);g.restore()}return p}
  if(o.titre){suivre(o.nom,TITRE,h*.50,h*.045,'#4a160c');suivre(o.titre,MOT,h*.235,h*.335,'#7a4c1c')}else suivre(o.nom,TITRE,h*.56,h*.17,'#4a160c');g.restore()
 }
 function plaque(g,X,Y,L,h,o){ // une plaque de laiton vissée sur le bas du cadre
  const r=h*.16,forme=(m=0)=>{const x=X-L/2+m,y=Y-h/2+m,l=L-2*m,k=h-2*m,q=max(2,r-m*.4);g.beginPath();g.moveTo(x+q,y);g.lineTo(x+l-q,y);g.arc(x+l,y,q,PI,PI/2,true);g.lineTo(x+l,y+k-q);g.arc(x+l,y+k,q,-PI/2,PI,true);g.lineTo(x+q,y+k);g.arc(x,y+k,q,0,-PI/2,true);g.lineTo(x,y+q);g.arc(x,y,q,PI/2,0,true);g.closePath()}
  g.save();g.shadowColor='#0d0402b8';g.shadowBlur=h*.16;g.shadowOffsetY=h*.09;const G=g.createLinearGradient(X-L*.3,Y-h/2,X+L*.3,Y+h/2);for(const [k,c] of [[0,'#fff0b4'],[.22,'#e2ad4e'],[.5,'#f7d586'],[.72,'#c98a2e'],[1,'#8a5617']])G.addColorStop(k,c);forme();g.fillStyle=G;g.fill();g.shadowColor='transparent';g.lineWidth=max(1,h*.03);g.strokeStyle='#5c360c';g.stroke();forme(h*.10);g.lineWidth=max(1,h*.022);g.strokeStyle='#7a4a12b0';g.stroke()
  for(const s of [-1,1]){const x=X+s*(L/2-h*.27),q=g.createRadialGradient(x-h*.02,Y-h*.03,0,x,Y,h*.075);q.addColorStop(0,'#fff6cf');q.addColorStop(1,'#7a4a12');g.fillStyle=q;g.beginPath();g.arc(x,Y,h*.07,0,7);g.fill();g.strokeStyle='#4a2a08';g.lineWidth=h*.018;g.beginPath();g.moveTo(x-h*.045,Y-h*.03);g.lineTo(x+h*.045,Y+h*.03);g.stroke()}
  g.textAlign='center';g.textBaseline='alphabetic';const mot=(txt,police,px,y)=>{ajuste(g,txt,police,px,L-h*1.05);g.fillStyle='#fff3c4';g.fillText(txt,X,y+h*.022);g.fillStyle='#43210a';g.fillText(txt,X,y)};if(o.titre){mot(o.nom,TITRE,h*.46,Y+h*.10);mot(o.titre,MOT,h*.225,Y+h*.36)}else mot(o.nom,TITRE,h*.52,Y+h*.19);g.restore()
 }
 // q : la place du tableau dans la toile ; W : la largeur du cadre. Le bandeau tient au bas du cadre, il ne mange presque pas l'image.
 C.habiller=(g,q,o,W=0)=>{
  const k=o.bandeau;if(!k||k==='aucun')return;const m=min(q.l,q.h),X=q.x+q.l/2
  if(k==='ruban'){const h=m*.135,Y=q.y+q.h+W*.5-h*.36;ruban(g,X,Y,min(q.l*.80,m*1.02),h,o);if(o.blason)ecusson(g,X,Y-h*.86,h*.92,o)}
  else if(k==='plaque'){const h=max(W*.86,m*.088);plaque(g,X,q.y+q.h+(W?W*.5:-h*.75),min(q.l*.62,m*.66),h,o);}
  else if(k==='ecu'&&o.blason)ecusson(g,q.x+q.l-m*.105,q.y+q.h-m*.115,m*.17,o)
 }
 C.debord=(k,m)=>k==='ruban'?m*.05:0 // ce que le ruban demande en plus sous un tableau sans cadre
 // Le tableau fini : l'image, son cadre, son bandeau. image : ce qui se dessine (toile, image) ; rend une toile.
 C.composer=(image,L,H,o)=>{const W=Math.round(C.marge(o.cadre)*min(L,H)),b=W?0:Math.round(C.debord(o.bandeau,min(L,H))),c=make('canvas');c.width=L+2*W;c.height=H+2*W+b;const g=c.getContext('2d');if(b){g.fillStyle='#efe2c4';g.fillRect(0,0,c.width,c.height)}g.drawImage(image,W,W,L,H);const f=W&&C.moulure(o.cadre,L,H);if(f)g.drawImage(f,0,0);C.habiller(g,{x:W,y:W,l:L,h:H},o,W);return c}
}
//@@ peintre.js
'use strict'
// L'œil du peintre. Le temps s'arrête, ou ralentit ; la place, la maison et l'arène deviennent un atelier. Un cadre vide attend sur un chevalet : on tourne autour du
// chevalier d'un doigt, on s'approche de deux, on choisit sa pose, son regard, sa lumière, l'heure et l'air du temps, et la toile se peint sous les yeux.
//   peintre12.ouvrir({pose}) : depuis la ville, la maison, ou l'arène avant le premier coup et après le dernier ; jamais pendant un duel.
//   peintre12.fermer() : tout reprend où on l'avait laissé, au pas près. Rien de ce qui se fait ici ne touche aux règles ni à la bourse.
// Tout l'état est dans peintre12.actif ; l'écran et ses boutons sont dans chevalet.js, les poses dans poses.js, les manières dans manieres.js.
const peintre12={actif:null,suites:[],
 formats:{portrait:{nom:'Debout',r:4/5,L:1200,H:1500},paysage:{nom:'Couché',r:4/3,L:1600,H:1200},carre:{nom:'Carré',r:1,L:1350,H:1350}},
 plans:{visage:{nom:'Visage',d:2.55,y:.52},buste:{nom:'Buste',d:3.7,y:.26},pied:{nom:'En pied',d:5.9,y:.06},large:{nom:'De loin',d:10.5,y:.35}},
 heures:{telle:{nom:'Telle quelle'},matin:{nom:'Matin',k:[.5,0]},jour:{nom:'Plein jour',k:[.10,0]},soir:{nom:'Couchant',k:[.93,0]},bleue:{nom:'Heure bleue',k:[.94,.52]},nuit:{nom:'Nuit',k:[.9,1]}},
 // a : d'où vient la lampe, comptée depuis l'œil ; h : sa hauteur ; i : sa force ; ciel, soleil : ce qu'il reste du jour ; sombre : l'ombre autour ; or : la lueur d'un coin
 lampes:{telle:{nom:'Telle quelle'},fenetre:{nom:'Fenêtre',a:-.85,h:3.2,c:0xfff0d6,i:2.5,ciel:.80,soleil:.62,sombre:.20},contre:{nom:'Contre-jour',a:PI-.5,h:3.0,c:0xffcf8c,i:5.4,ciel:.58,soleil:.36,sombre:.20,or:[1,.70,.34,.36]},bougie:{nom:'Bougie',a:.55,h:.35,c:0xffb873,i:2.6,ciel:.34,teinte:0xffcfa4,soleil:.12,sombre:.60,or:[1,.55,.20,.09]},theatre:{nom:'Théâtre',a:.18,h:6.4,c:0xfff6e2,i:4.3,ciel:.22,soleil:.08,sombre:.78}},
 regards:{oeil:'Vers toi',loin:'Au loin',coin:'Ailleurs',pose:'Selon la pose'},
 mines:{pose:'Selon la pose',calme:'Calme',sourire:'Souriant',rire:'Hilare',ferme:'Décidé',dents:'Rageur',furieux:'Furieux',surpris:'Ébahi',triste:'Boudeur',dort:'Endormi'},
 casques:{mis:'Sur la tête',bras:'Sous le bras',ote:'Rangé'},
 airs:{petales:'Pétales',feuilles:'Feuilles',etincelles:'Étincelles',or:'Poudre d’or',neige:'Neige'}}
{
 const Z=peintre12,M=manieres12,P=poses12,riche=!R.software&&M.pret,v1=V(),v2=V(),v3=V(),v4=V(),q1=new T.Quaternion(),c1=new T.Color(),c2=new T.Color(),c3=new T.Color(),m1=new T.Matrix4()
 // ---- Quand peut-on peindre ? --------------------------------------------------------------------------------------------------------------------------
 // En lice, dès le premier coup donné ou paré, le peintre range ses pinceaux jusqu'à la fin du duel.
 let engage=true;listeners.push((n,e)=>{if(n==='round')engage=false;else if(n==='hit'||n==='guard'||n==='act'&&e.k&&e.k!=='salute')engage=true;else if((n==='round'||n==='town')&&Z.actif)Z.fermer(true)})
 const enLice=()=>!roam.active&&!wire&&!stage&&!(typeof school!=='undefined'&&school)&&!(typeof melee==='object'&&melee.actif)&&(ended||!engage)
 Z.peut=voile=>riche&&!Z.actif&&(voile||!veiled)&&(roam.active?!pastime&&!sheet&&!passe&&!(typeof essayage==='object'&&essayage.actif)&&!a.siege:enLice())
 Z.pourquoi=()=>!riche?'Cet appareil ne sait pas peindre.':!roam.active&&!enLice()?'Pas au milieu des coups : le peintre t’attend après le duel.':'Finis d’abord ce que tu fais.'
 // ---- Ce que l'on rendra en partant -----------------------------------------------------------------------------------------------------------------------
 const garder=()=>{const L=[lens.dusk,lens.night,lens.gold,lens.x,lens.y,lens.z,lens.fov],q=pals.get(a)
  return {p:{x:a.x,z:a.z,h:a.h,floor:a.floor,armed:a.armed,ecu:a.ecu,arme:a.weapon,pose:a.pose,point:a.point,mise9:a.mise9,mine9:a.mine9,siege:a.siege,calm:a.calm,nu:!a.head.visible,k:a.k,fige9:a.fige9},monte:a.ride?.kind||null,L,A:[airs.uDusk.value,airs.uNight.value,airs.uGlow.value,shine.value],vue:[yaw,pitch,zoom,reach],fov:camera.fov,ici:{...here},temps:t,pause:paused,pal:q?{q,x:q.x,z:q.z,h:q.h,y:q.y,g:q.g.position.toArray(),r:q.g.rotation.y}:null,rival:!roam.active?{x:b.x,z:b.z,h:b.h,vu:b.root.visible}:null,fenetre:!!$('#menu').open,fin:!$('#finish').hidden}}
 // Un œil neuf : de face, en pied, la lumière du jour. Ce que l'on a choisi la dernière fois revient, sauf la place de l'œil.
 let gout={regard:'oeil',mine:'pose',heure:'telle',lampe:'telle',tour:0,flou:.35,brume:0,vent:.35,air:[],maniere:'huile',reglages:{},cadre:'or',bandeau:'ruban',format:'portrait',vie:'fige'};{const g=keep.get('peintre12',null);if(g&&typeof g==='object')for(const k in gout)if(typeof g[k]===typeof gout[k]&&g[k]!==null&&(!Array.isArray(gout[k])||Array.isArray(g[k])))gout[k]=g[k]}
 {const sur=(k,L,d)=>{if(!L[gout[k]])gout[k]=d};sur('maniere',M.liste,'huile');sur('heure',Z.heures,'telle');sur('lampe',Z.lampes,'telle');sur('regard',Z.regards,'oeil');sur('mine',Z.mines,'pose');sur('format',Z.formats,'portrait');sur('cadre',cadres12.liste,'or');sur('bandeau',cadres12.bandeaux,'ruban');gout.air=gout.air.filter(k=>Z.airs[k]);gout.casque=null}
 const retenir=()=>{const S=Z.actif;if(!S)return;for(const k in gout)if(k!=='casque')gout[k]=S[k];keep.set('peintre12',{...gout,air:[...S.air],reglages:{...S.reglages}})}
 Z.ouvrir=(o={})=>{
  if(speech&&roam.active)hush();if(!Z.peut(o.voile)){say(Z.pourquoi(),2.2);return false}
  const R0=garder();if(R0.fenetre){oldPause=false;$('#menu').close()}clearInput();paused=false
  const S=Z.actif={...gout,air:[...gout.air],reglages:{...gout.reglages},pose:P.liste[o.pose]?o.pose:'fiere',casque:a.head.visible?'mis':'ote',recu:R0,lieu:roomNow&&!roomNow.dehors?'salle':roam.active?'ville':'arene',t:0,h9:t%3600,vieux:0,arme:0,monte:!!a.ride,autre:null,jour:[lens.dusk,lens.night],sale:9,pas:40,fin:1,rythme:16,oeuvre:null,graine:1+Math.floor(Math.random()*90),
   cam:null,but:{h:0,p:.06,d:5.9,x:0,y:.06,f:32},C:V(),trou:null}
  if(!P.liste[S.pose]||P.liste[S.pose].duo)S.pose='fiere'
  // De quel côté se mettre : là où l'œil du joueur était déjà, si l'on voit son visage ; sinon devant lui.
  const y0=atan2(camera.position.x-a.x,camera.position.z-a.z),face=a.h+PI;S.but.h=abs(angleDiff(y0,face))<1.25?y0:face+.35*(Math.sign(angleDiff(y0,face))||1);S.cam={...S.but};S.cap=0
  a.pose=a.point=null;a.mise9=null;a.fige9=null;a.siege=0;a.k='';a.u=0;pastime={kind:'peintre12',label:'',step(){},key(k){if(k==='leave')Z.fermer()},end(){if(Z.actif)Z.fermer(true)},oeil:()=>{placer();return true}}
  document.body?.classList.add('peintre12');centrer(1);poser(S.pose,true);if(S.casque==='ote'&&a.nippes&&!a.nippes.casque)S.sansCasque=true;degagerOeil();S.cam={...S.but};souffler(.6)
  S.h0=S.but.h
  for(const f of Z.suites)f('ouvre',S);signal('peintre',{open:true});return true
 }
 Z.fermer=brusque=>{
  const S=Z.actif;if(!S)return;retenir();for(const f of Z.suites)f('ferme',S);Z.actif=null;document.body?.classList.remove('peintre12');const o=S.recu,q=o.p
  autre(null,S);casque('mis',S,true);P.quitter(a);if(!!a.ride!==!!o.monte||a.ride&&a.ride.kind!==o.monte){if(o.monte)mountUp(a,o.monte,true);else dismount(a,true)}
  if(a.weapon!==q.arme)equip(a,q.arme);Object.assign(a,{x:q.x,z:q.z,h:q.h,floor:q.floor,armed:q.armed,ecu:q.ecu,pose:q.pose,point:q.point,mise9:q.mise9,mine9:q.mine9||null,siege:q.siege,calm:q.calm,k:brusque?'':q.k,fige9:q.fige9});teteNue(a,q.nu);for(const l of a.legs){l.px=null;l.swing=null}
  if(cape0){a.cape.pose=cape0;cape0=null}a.cape.reset?.();a.root.visible=true
  if(o.rival&&!brusque){Object.assign(b,{x:o.rival.x,z:o.rival.z,h:o.rival.h});b.root.visible=o.rival.vu}
  if(o.pal){const {q:n,x,z,h,y,g,r}=o.pal;Object.assign(n,{x,z,h,y});n.g.position.fromArray(g);n.g.rotation.set(0,r,0)}
  [lens.dusk,lens.night,lens.gold,lens.x,lens.y,lens.z,lens.fov]=o.L;[airs.uDusk.value,airs.uNight.value,airs.uGlow.value,shine.value]=o.A
  if(pastime?.kind==='peintre12')pastime=null;[yaw,pitch,zoom,reach]=o.vue;t=o.temps;if(roam.active)here=toTown(a.x,a.z)
  const G=grains();if(G?.A){for(let i=0;i<G.max;i++)G.A[0].array[i*4+3]=1e6;G.A[0].needsUpdate=true;G.fin()}
  camera.clearViewOffset?.();camera.aspect=innerWidth/innerHeight;camera.fov=o.fov;camera.updateProjectionMatrix();plierToiles();last=performance.now();clearInput();hudKey='';updateHud()
  if(!brusque){if(o.pause)paused=true;if(o.fenetre)$('#kit')?.click();else if(o.fin)$('#finish').hidden=false}
  signal('peintre',{open:false})
 }
 // ---- La pose, le heaume, l'arme, la monture, l'autre ----------------------------------------------------------------------------------------------------------
 const grains=()=>apparat.outils.grains,parDeux=k=>P.liste[k]?.duo,film=(D)=>{const s=D?.selle||{},f=apparat.outils.film,w=s.a||s.b||s.l||s.c?1:0;return f([0,{w,...(s.a?{a:s.a}:{}),...(s.b?{b:s.b}:{}),...(s.l?{l:s.l}:{}),c:s.c||{}}],[9,{}])}
 function poser(k,neuf){
  const S=Z.actif,D=P.liste[k];if(!S||!D)return false;if(D.duo&&!S.autre&&!autre(proche()))return false;if(!D.duo&&S.autre)autre(null)
  S.pose=k;const veut=D.arme?max(1,S.arme):S.arme;armer(veut,D.arme);a.h=S.cap0=S.but.h+PI+(D.cap||0)+(S.cap||0)
  if(a.ride){P.quitter(a);S.selle=film(D);apparat.outils.poser(a,S.selle,1)}else{a.pose=a.point=null;a.mise9=null;P.prendre(a,k,neuf?.01:.5);if(neuf)for(let i=0;i<14;i++){P.temps(a,.03);animate(a,.03)}}
  humeur();casque(S.casque,S);if(S.autre)placerAutre();compagnon();S.sale=9;return true
 }
 const humeur=()=>{const S=Z.actif,D=P.liste[S.pose];a.mine9=S.mine==='pose'?D.mine||'calme':S.mine}
 // Rangées, l'épée, ou l'épée et l'écu. Une pose qui réclame une arme la sort toute seule, et la range quand on en change.
 function armer(n,force){const S=Z.actif,voulue=purse.worn.arme||'sword',m=force?max(1,n):n;if(m&&a.weapon!==voulue&&voulue!=='hands')equip(a,voulue);a.armed=m>0;a.ecu=m>1;S.armeVue=m}
 // Le heaume ôté tient sous le bras quand la main gauche est libre ; sinon il attend par terre, à côté de lui.
 let copie=null;function casque(k,S=Z.actif,fin){
  if(copie){copie.parent?.remove(copie);copie=null}if(a.agonie)a.agonie.porte=0;if(fin)return;if(a.outfit!=='armure')return;S.casque=k;teteNue(a,k!=='mis');a.aPeindre=true;S.porte=0;if(k!=='bras')return
  const nu=a.head.visible,vu=a.face.visible;a.head.visible=true;a.head.updateWorldMatrix(true,true);const inv=a.head.matrixWorld.clone().invert(),g=new T.Group()
  a.head.traverse(o=>{if(!o.isMesh||o===a.eyes)return;for(let q=o;q&&q!==a.head;q=q.parent)if(!q.visible)return;const m=new T.Mesh(o.geometry,o.material);m1.multiplyMatrices(inv,o.matrixWorld).decompose(m.position,m.quaternion,m.scale);m.castShadow=true;g.add(m)});a.head.visible=nu;a.face.visible=vu
  const D=P.liste[S.pose],m=D.m?.[0],libre=!a.ride&&!a.ecu&&D.genre!=='sol'&&D.genre!=='elan'&&m&&!m[3]&&m[0]<-.45&&m[1]<.3;copie=g;S.porte=libre?1:0
  if(a.agonie)a.agonie.porte=S.porte;if(libre){a.body.add(g);g.position.set(-.90,-.06,-.10);g.rotation.set(.06,.42,-.12);g.scale.setScalar(.94)}else{world.add(g);v1.set(-.96,0,-.42).applyAxisAngle(up,a.h);const x=a.x+v1.x,z=a.z+v1.z;let bas=.55;const h=a.worn?.heaume?.m?.geometry;if(h){h.boundingBox||h.computeBoundingBox();bas=-h.boundingBox.min.y}g.position.set(x,level(x,z)+bas*.94-.01,z);g.rotation.set(-.10,a.h+.45,.06)}
 }
 Z.changer=(k,v)=>{const S=Z.actif;if(!S)return
  if(k==='pose')return poser(v);if(k==='casque')casque(v);else if(k==='mine'){S.mine=v;humeur()}else if(k==='arme'){S.arme=v;armer(v,P.liste[S.pose].arme);casque(S.casque)}
  else if(k==='monte'){if(v){const m=purse.worn.monture;if(!m||m==='pied')return false;P.quitter(a);mountUp(a,m,true);if(S.autre)autre(null);if(P.liste[S.pose].duo||P.liste[S.pose].ami)S.pose='fiere'}else dismount(a,true);S.monte=!!v;S.but.d=max(S.but.d,v?6.8:0);poser(S.pose,true);centrer(1)}
  else if(k==='cap'){S.cap=v;a.h=S.cap0=S.but.h+PI+(P.liste[S.pose].cap||0)+v;if(S.autre)placerAutre();casque(S.casque)}
  else if(k==='air'){const i=S.air.indexOf(v);if(i<0)S.air.push(v);else S.air.splice(i,1);souffler(i<0?1:0,v)}
  else if(k==='format'){S.format=v}else if(k==='plan'){const q=Z.plans[v];Object.assign(S.but,{d:q.d*(a.ride?1.25:1),x:0,y:q.y});S.but.p=clamp(S.but.p,-.05,.25)}
  else S[k]=v
  S.sale=9;return true
 }
 // ---- L'autre : l'habitant le plus proche, ou le rival du jour ---------------------------------------------------------------------------------------------------
 const proche=()=>{const S=Z.actif;if(S?.autre)return S.autre;if(!roam.active)return b.root.visible&&b.outfit&&!b.corps?.perdu?.size&&!b.agonie?.tronc?{p:b}:null;let n=null,L=16;for(const q of folk){if(q.absent||q.dedans||q.hors11||q.assis||q.fixe&&q.haut||(q.x<-60)!==!!roomNow)continue;const d=hypot(q.x-here.x,q.z-here.z)+(q.size<.9?6:0);if(d<L){L=d;n=q}}return n?{n}:null}
 Z.proche=()=>{const q=proche();return q?q.n?q.n.name:(foeLook?.name||'Ton rival'):null}
 function autre(o,S=Z.actif){
  const q=S.autre;if(q&&q!==o){if(q.n)Object.assign(q.n,q.de,{vx:0,vz:0,reel:0});else{P.quitter(q.p);Object.assign(q.p,q.de);q.p.agonie=q.ago;q.p.mise9=q.mise;q.p.pose=q.pose;q.p.point=q.point;q.p.mine9=q.mine}S.autre=null}
  if(!o)return false;if(o.n){const n=o.n;o.de={x:n.x,z:n.z,h:n.h,action:n.action,T0:n.T0,cause:n.cause,wave:n.wave,haut:n.haut}}else{const p=o.p;o.ago=p.agonie;o.mise=p.mise9;o.pose=p.pose;o.point=p.point;o.mine=p.mine9;o.de={x:p.x,z:p.z,h:p.h,floor:p.floor,k:p.k,u:p.u,d:p.d,armed:p.armed};p.mise9=p.pose=p.point=null;p.k='';p.agonie=null}
  S.autre=o;S.vieux=1;return true
 }
 const gestes12={bras:'pose12bras',amis2:'pose12amis',tope:'pose12tope',ronde:'pose12ronde'}
 if(typeof metiers==='object'){
  // Ce qu'il tenait, il l'a posé. Leurs mains se rejoignent : l'un baisse la sienne, l'autre lève la sienne d'autant qu'il est petit.
  const haut12=(n,y)=>clamp(y/((n.size||1)*.80),.9,1.74),libres12=Q=>{Q.tientG=Q.tientD=0}
  metiers.pose12bras=(Q,n,T9)=>{libres12(Q);mainG(Q,.09,1.02,-.30);mainD(Q,-.09,1.08,-.33);coudes(Q,.95,-.45,.1);Q.trx=.08;Q.sourcil=.2;Q.bouche=.1;Q.py=.004*sin(T9*2)}
  metiers.pose12amis=(Q,n,T9)=>{libres12(Q);mainG(Q,-.46,1.16,.06);mainD(Q,.25,.72,-.10);coudes(Q,.7,-.5,.6);Q.trz=.10;Q.urz=.05;Q.bouche=.45;Q.sourcil=.6}
  metiers.pose12tope=(Q,n,T9)=>{libres12(Q);mainG(Q,-.33,haut12(n,1.18),-.48);mainD(Q,.25,.72,-.10);coudes(Q,.8,-.5,.1);Q.ury=-.12;Q.trx=.08;Q.bouche=.6;Q.sourcil=.8}
  metiers.pose12ronde=(Q,n,T9)=>{libres12(Q);const y=haut12(n,1.06);mainG(Q,-.27,y,-.44);mainD(Q,.27,y,-.44);coudes(Q,.8,-.5,.1);Q.trx=.08;Q.bouche=.6;Q.sourcil=.7;Q.pgy=.12*max(0,sin(T9*4))}}
 function placerAutre(){
  const S=Z.actif,o=S.autre,D=P.liste[S.pose];P.bas=0;if(!o||!D.ou)return;const e=o.n?(o.n.size||1)*.80:1,[x,z,h]=D.ou;v1.set(x*(x?mix(.86,1,e):1),0,z*(o.n?(z<0?.90:.84):1)).applyAxisAngle(up,a.h);const X=a.x+v1.x,W=a.z+v1.z,H=a.h+h
  P.bas=o.n?min(0,1.74*e-(D.lui==='tope'?1.18:1.06)):0;if(o.n){const p=toTown(X,W);Object.assign(o.n,{x:p.x,z:p.z,h:H-gateAngle,action:gestes12[D.lui]||'pose12bras',T0:o.n.T-1,cause:null,wave:0,sursaut:0,adieu:0,ecart:0,vx:0,vz:0,reel:0,haut:0,close:hypot(p.x-here.x,p.z-here.z),dort14:1});if(o.n.u?.uFondu)o.n.u.uFondu.value=1;S.vieux=1.4}
  else{const p=o.p;Object.assign(p,{x:X,z:W,h:H,floor:level(X,W),armed:false});p.root.position.set(X,p.floor,W);P.prendre(p,D.lui||'bras',.01);p.mine9='sourire';for(let i=0;i<10;i++){P.temps(p,.03);animate(p,.03)}}
 }
 // ---- Son compagnon s'assied près de lui, ou prend la pose avec lui ------------------------------------------------------------------------------------------------
 Z.ami=()=>{const q=pals.get(a);return q?.g&&q.kind!=='seul'?q:null}
 function compagnon(){
  const S=Z.actif,q=Z.ami();if(!q)return;const D=P.liste[S.pose],o=!a.ride&&D.pal||[a.ride?1.5:.86,-.40,null,0,'assis'];v1.set(o[0],0,o[1]).applyAxisAngle(up,a.h);q.x=a.x+v1.x;q.z=a.z+v1.z;q.h=o[2]===null?S.but.h+PI:a.h+o[2];
  const l=S.autre,w=l?.n?toWorld(l.n.x,l.n.z):l?.p;if(w&&!(o[3]>.2)){const h=S.but.h,c=cos(h),s=-sin(h),g=(w.x-a.x)*c+(w.z-a.z)*s>0?-1:1;q.x=a.x+g*c*1.12+sin(h)*.34;q.z=a.z+g*s*1.12+cos(h)*.34;q.h=h+PI} // à deux, il s'assied de l'autre côté
  q.still=9;S.amiHaut=o[3];S.amiFait=o[4]
 }
 const tenirAmi=d=>{const S=Z.actif,q=Z.ami();if(!q)return;const B=q.bete,porte=S.amiHaut>.2;let y=level(q.x,q.z)+(S.amiHaut||0);if(porte){a.body.updateWorldMatrix(true,false);v1.set(0,.20,-.62);a.body.localToWorld(v1);q.x=v1.x;q.z=v1.z;y=v1.y-.10}q.y=y;q.g.visible=true;q.g.position.set(q.x,y,q.z);q.g.rotation.set(0,q.h,0);if(B){Object.assign(B.veut,{vol:0,assis:S.amiFait==='assis'?1:0,couche:S.amiFait==='couche'?1:0,dodo:S.mineAmi||0,joie:0});B.vise=S.regard==='oeil'?camera.position:null;B.temps=t-min(.1,d)}}
 // ---- Le regard ----------------------------------------------------------------------------------------------------------------------------------------------------------
 const loin=V();{const c0=figure.cible;figure.cible=p=>{const S=Z.actif;if(!S||p!==a&&p!==S.autre?.p)return c0(p);if(P.liste[S.pose].yeux===0)return null;const q=vise(p);return q?[q.x,q.y+.02,q.z]:null}}
 const vise=p=>{const S=Z.actif;if(S.regard==='oeil')return camera.position;if(S.regard==='loin')return loin.set(-sin(p.h)*40,6,-cos(p.h)*40).add(v4.set(p.x,p.floor,p.z));if(S.regard==='coin')return loin.set(-sin(p.h+.95)*9,1.4,-cos(p.h+.95)*9).add(v4.set(p.x,p.floor,p.z));return null}
 // ---- Le vent dans la cape -------------------------------------------------------------------------------------------------------------------------------------------------
 let cape0=null;const venter=()=>{if(cape0||!a.cape?.pose)return;cape0=a.cape.pose;a.cape.pose=function(d,v,cote,temps,...r){const S=Z.actif;if(!S)return cape0.call(this,d,v,cote,temps,...r);const w=S.vent*.85;return cape0.call(this,d,max(v,w*(.86+.14*sin(S.h9*3.1))),(cote||0)+.35*w*sin(S.h9*1.3),S.h9*1.6,...r)}}
 // ---- Ce qui flotte dans l'air : semé d'un coup, puis entretenu ------------------------------------------------------------------------------------------------------------
 const semences={petales:[9,26,9,()=>[.10+.22*Math.random(),-.42-.2*Math.random(),.12-.24*Math.random()],()=>.034+.022*Math.random(),[0xffb3c7,0xff8fae,0xffe1ea,0xf7708f]],feuilles:[9,16,8,()=>[.18+.2*Math.random(),-.5-.2*Math.random(),.1-.2*Math.random()],()=>.055+.03*Math.random(),[0xe08a2c,0xc8541f,0xf0b43c,0x9a3d1c]],
  etincelles:[1,34,2.6,()=>[.2-.4*Math.random(),.6+.7*Math.random(),.2-.4*Math.random()],()=>.020+.022*Math.random(),[0xffa040,0xffc860,0xff7a28]],or:[6,46,7,()=>[.05-.1*Math.random(),.03+.05*Math.random(),.05-.1*Math.random()],()=>.016+.018*Math.random(),[0xffd873,0xfff0b8,0xffc648]],neige:[8,70,8,()=>[.10,-.55-.25*Math.random(),.05],()=>.018+.026*Math.random(),[0xffffff,0xeaf2ff]]}
 const semer=(k,passe=0)=>{const S=Z.actif,G=grains();if(!G?.A)return;const [genre,,vie,elan,taille,L]=semences[k],r=.5+3.6*Math.sqrt(Math.random()),w=Math.random()*tau,e=elan(),haut=genre===1?.1+1.2*Math.random():genre===6?.2+2.9*Math.random():2.2+2.2*Math.random();G.jette(genre,a.x+sin(w)*r,a.floor+haut,a.z+cos(w)*r,e[0],e[1],e[2],taille(),vie,L[Math.floor(Math.random()*L.length)],{dans:S.h9-passe-t%3600})}
 function souffler(plein,seul){const S=Z.actif,G=grains();if(!G?.A)return;if(!S.air.length||!plein){for(let i=0;i<G.max;i++)G.A[0].array[i*4+3]=1e6;G.A[0].needsUpdate=true}for(const k of S.air)if(!plein||!seul||k===seul){const [,n,vie]=semences[k];for(let i=0;i<n*vie*.5&&i<150;i++)semer(k,Math.random()*vie)}}
 function flotter(d){const S=Z.actif,G=grains();if(!G?.A)return;if(!S.air.length){G.m.visible=false;return}for(const k of S.air){S['n'+k]=(S['n'+k]||0)+d*semences[k][1]*.5;while(S['n'+k]>1){S['n'+k]--;semer(k)}}G.vif=9;G.m.visible=true;G.m.material.uniforms.uTemps.value=S.h9}
 // ---- L'œil : autour de lui, jamais à travers rien -----------------------------------------------------------------------------------------------------------------------------
 const meubles=()=>{const S=Z.actif;if(S.lieu!=='salle'||typeof nidMeshes!=='object')return [];if(S.meubles)return S.meubles;const L=[];for(const g of nidMeshes){const o=g.userData.nid,K=o&&nidGoods[o.k];if(!K||['tapis','plafond','mur'].includes(K.kind))continue;const B=new T.Box3(),b9=new T.Box3();g.traverse(m=>{if(!m.isMesh||!m.geometry)return;m.geometry.boundingBox||m.geometry.computeBoundingBox();b9.copy(m.geometry.boundingBox);if(m!==g){m.updateMatrix();if(m.parent===g)b9.applyMatrix4(m.matrix)}B.union(b9)});if(!B.isEmpty())L.push([g.position,cos(o.h),sin(o.h),B.expandByScalar(.09)])}return S.meubles=L}
 function air(x,y,z){
  if(y<level(x,z)+.13)return false;if(!roam.active)return hypot(x,z)<radius-.42
  const p=toTown(x,z),r=roomNow;if(r&&!r.dehors&&(abs(p.x-r.x)>r.w/2-.24||abs(p.z-r.z)>r.d/2-.24||y>(r.h||3.4)-.14))return false
  for(const [o,c,s,B] of meubles()){const X=p.x-o.x,W=p.z-o.z;if(B.containsPoint(v4.set(X*c-W*s,y-o.y,X*s+W*c)))return false}
  return clearView(p.x,p.z,y,.07)
 }
 // Une salle a quatre murs et un plafond : l'œil n'en sort jamais, même parti de tout contre. m : ce qu'il laisse entre eux et lui.
 const enSalle=()=>roam.active&&roomNow&&!roomNow.dehors?roomNow:null,hors=(x,y,z,m)=>{const r=enSalle();if(!r)return false;const p=toTown(x,z);return abs(p.x-r.x)>r.w/2-m||abs(p.z-r.z)>r.d/2-m||y>(r.h||3.4)-m}
 const rentrer=v=>{const r=enSalle();if(!r||!hors(v.x,v.y,v.z,.12))return;const p=toTown(v.x,v.z),w=toWorld(clamp(p.x,r.x-r.w/2+.13,r.x+r.w/2-.13),clamp(p.z,r.z-r.d/2+.13,r.z+r.d/2-.13));v.set(w.x,min(v.y,(r.h||3.4)-.13),w.z)}
 // La part du chemin de A à B que l'on peut faire sans rien toucher. On part parfois collé à un meuble : on en sort d'abord.
 const chemin=(A,B)=>{const L=A.distanceTo(B),n=max(2,Math.ceil(L/.13));let pris=!air(A.x,A.y,A.z);for(let i=1;i<=n;i++){const u=i/n,x=mix(A.x,B.x,u),y=mix(A.y,B.y,u),z=mix(A.z,B.z,u);if(hors(x,y,z,.12))return max(0,(i-1)/n);const ok=air(x,y,z);if(ok)pris=false;else if(!pris||u*L>.8)return max(0,(i-1)/n)}return 1}
 function centrer(k){const S=Z.actif;a.root.updateMatrixWorld(true);a.head.getWorldPosition(v1);a.body.getWorldPosition(v2);v1.lerp(v2,.5);v1.y=max(v1.y,a.floor+.42);const o=S.autre,w=o?.n?toWorld(o.n.x,o.n.z):o?.p;if(w){v1.x+=(w.x-a.x)*.46;v1.z+=(w.z-a.z)*.46}if(k>=1)S.C.copy(v1);else S.C.lerp(v1,k)}
 const V9={P:V(),E:V(),X:V(),Y:V(),D:V(),f:32,d:6}
 function viser(q,o=V9){
  const S=Z.actif,cp=cos(q.p),sp=sin(q.p),sh=sin(q.h),ch=cos(q.h);o.X.set(ch,0,-sh);o.Y.set(-sh*sp,cp,-ch*sp);o.D.set(sh*cp,sp,ch*cp)
  o.P.copy(S.C).addScaledVector(o.X,q.x).addScaledVector(o.Y,q.y);const k=chemin(S.C,o.P);if(k<1)o.P.lerpVectors(S.C,o.P,k);o.k=k
  o.E.copy(o.P).addScaledVector(o.D,q.d);const j=chemin(o.P,o.E),d=j<1?max(.45,q.d*j-.12):q.d;o.libre=j;o.E.copy(o.P).addScaledVector(o.D,d);v3.copy(o.E);rentrer(o.E);o.P.add(o.E).sub(v3);o.E.y=max(o.E.y,level(o.E.x,o.E.z)+.14)
  o.f=clamp(2*Math.atan(Math.tan(q.f*PI/360)*q.d/d)*180/PI,12,74);o.d=d;return o
 }
 function placer(){const S=Z.actif;if(!S)return;const o=viser(S.cam);camera.up.set(0,1,0);camera.position.copy(o.E);camera.lookAt(o.P);objectif()}
 function objectif(){const S=Z.actif,w=Z.formats[S.format].r;if(camera.view?.enabled)camera.clearViewOffset();if(abs(camera.fov-V9.f)>.01||abs(camera.aspect-w)>.001){camera.fov=V9.f;camera.aspect=w;camera.updateProjectionMatrix()}camera.updateMatrixWorld()}
 // En ouvrant, si un mur gêne, on cherche autour de lui le côté le plus dégagé.
 function degagerOeil(){const S=Z.actif,o={P:V(),E:V(),X:V(),Y:V(),D:V()},h0=S.but.h;let best=h0,mieux=-9;for(let i=0;i<17;i++){const h=h0+(i%2?1:-1)*Math.ceil(i/2)*PI/9,q=viser({...S.but,h},o),n=q.libre-.03*i;if(n>mieux+.02){mieux=n;best=h}if(!i&&q.libre>.95)break}if(best!==h0){S.but.h=best;poser(S.pose,true);centrer(1)}}
 listeners.unshift(n=>{if(n==='view'&&Z.actif)objectif()})
 {const c0=fight.cadre;fight.cadre=()=>{if(Z.actif)placer();else c0?.()}}
 // Le doigt : tourner, déplacer, s'approcher. dx, dy : en parts du cadre.
 Z.tourner=(dx,dy)=>{const S=Z.actif;if(!S)return;S.but.h-=dx*2.7;S.but.p=clamp(S.but.p+dy*1.9,-.55,1.35);S.sale=6}
 Z.glisser=(dx,dy)=>{const S=Z.actif;if(!S)return;const k=2*Math.tan(S.but.f*PI/360)*S.but.d,m=3.4;S.but.x=clamp(S.but.x-dx*k*Z.formats[S.format].r,-m,m);S.but.y=clamp(S.but.y+dy*k,-1.6,m);S.sale=6}
 Z.approcher=f=>{const S=Z.actif;if(!S)return;S.but.d=clamp(S.but.d*f,1.15,S.lieu==='salle'?9:16);S.sale=6}
 // ---- La lumière : la lampe froide du ciel devient la nôtre, le temps d'une image ---------------------------------------------------------------------------------------------------
 const heure=(k,n)=>{lens.dusk=k;lens.night=n;airs.uDusk.value=k;airs.uNight.value=n;airs.uGlow.value=clamp(k*1.5-.62)*.8+n*.3;shine.value=1-.5*n}
 function eclairer(){
  // De nuit, une lanterne amie éclaire toujours un peu son visage : un portrait tout noir ne plaît à personne.
  const S=Z.actif,L=Z.lampes[S.lampe].i?Z.lampes[S.lampe]:lens.night>.25&&S.lieu!=='salle'?{a:-.7,h:3.2,c:0xffdcae,i:.55+.95*lens.night,ciel:1+.16*lens.night,soleil:1.05}:null;if(!L||!coolSun)return ()=>{};const q=coolSun.position,av=[q.x,q.y,q.z,hemi.intensity,sunMain.intensity,coolSun.intensity];c1.copy(coolSun.color);c2.copy(hemi.color)
  const az=atan2(camera.position.x-a.x,camera.position.z-a.z)+L.a+S.tour*PI,n=lens.night,dedans=S.lieu==='salle';q.set(sin(az)*4.6,L.h,cos(az)*4.6);coolSun.color.set(L.c);coolSun.intensity=L.i*(dedans?.82:1)*mix(1,.72,n);hemi.intensity*=L.ciel;sunMain.intensity*=L.soleil;if(L.teinte)hemi.color.lerp(c3.set(L.teinte),.6);coolSun.updateMatrixWorld()
  return ()=>{q.set(av[0],av[1],av[2]);hemi.intensity=av[3];sunMain.intensity=av[4];coolSun.intensity=av[5];coolSun.color.copy(c1);hemi.color.copy(c2);coolSun.updateMatrixWorld()}
 }
 // ---- L'image du monde, dans une toile à nous ------------------------------------------------------------------------------------------------------------------------------------------------
 const toiles={};let fond0=new T.Color();const plierToiles=()=>{for(const k in toiles){toiles[k].depthTexture?.dispose?.();toiles[k].dispose();delete toiles[k]}M.plier()}
 const toileMonde=(nom,L,H,n=4)=>{let q=toiles[nom];if(q&&(q.width!==L||q.height!==H)){q.depthTexture?.dispose?.();q.dispose();q=null}if(!q){const d=new T.DepthTexture(L,H,T.UnsignedIntType);d.minFilter=d.magFilter=T.NearestFilter;q=toiles[nom]=new T.WebGLRenderTarget(L,H,{samples:n,depthTexture:d,generateMipmaps:true,minFilter:T.LinearMipmapLinearFilter,magFilter:T.LinearFilter})}return q}
 const toileNette=(nom,L,H)=>{let q=toiles[nom];if(q&&(q.width!==L||q.height!==H)){q.dispose();q=null}return q||(toiles[nom]=new T.WebGLRenderTarget(L,H,{depthBuffer:false,generateMipmaps:true,minFilter:T.LinearMipmapLinearFilter,magFilter:T.LinearFilter}))}
 Z.toileNette=toileNette;Z.plierToiles=plierToiles
 function monde(){ // le jeu prépare son image comme toujours, avec notre œil ; seul le dernier trait est retenu
  const rend=R.render;R.render=(w,c)=>{if(c!==camera)rend.call(R,w,c)};try{roam.active?roam.draw():draw()}finally{R.render=rend}a.root.visible=true;if(a.outfit==='armure'&&!a.ride?.nu){const nu=Z.actif.casque!=='mis';a.head.visible=!nu;a.face.visible=nu}if(!roam.active){placer();for(const w of walls)w.visible=true}
 }
 const anneau=p=>(p.rond11??=p.shadow.children.find(o=>o.geometry?.type==='RingGeometry')||{}).isMesh?p.rond11:null // le cercle de couleur au sol est un repère de jeu : pas dans un tableau
 // Ce qui se tient entre l'œil et lui n'entre pas dans le tableau : le chevalet et le parasol de Maître Lucas quand on recule jusque chez lui, un passant qui traverse.
 const entre=(x,z,r)=>{const E=camera.position,C=Z.actif.C,dx=C.x-E.x,dz=C.z-E.z,L2=dx*dx+dz*dz||1,k=((x-E.x)*dx+(z-E.z)*dz)/L2;return k>-.35&&k<.86&&hypot(E.x+dx*max(0,k)-x,E.z+dz*max(0,k)-z)<r}
 const genants=()=>{const S=Z.actif,L=[];if(S.lieu==='arene'){for(const o of world.children)if(o.visible&&!o.isLight&&o!==a.root&&o!==S.autre?.p?.root&&(o.position.x||o.position.z)&&entre(o.position.x,o.position.z,o===b.root?.95:.80))L.push(o);for(const o of heap)if(!o.rest&&o.g.visible&&o.g.position.y>a.floor+.5&&hypot(o.g.position.x-a.x,o.g.position.z-a.z)<2.4&&!L.includes(o.g))L.push(o.g);return L} // les valets et leur civière, le rival, un tonneau ; et ce qui vole encore autour de lui, son heaume qu'il vient de jeter
  if(S.lieu!=='ville')return L;if(typeof lucas12==='object'&&lucas12.coin){const w=toWorld(lucas12.x,lucas12.z);if(entre(w.x,w.z,2.1)){L.push(lucas12.coin);const n=folk.find(n=>n.id==='lucas');if(n?.g)L.push(n.g)}}
  for(const n of folk){if(n===S.autre?.n||!n.g?.visible||abs(n.x-here.x)+abs(n.z-here.z)>24)continue;const w=toWorld(n.x,n.z);if(entre(w.x,w.z,.62))L.push(n.g)}for(const q of crew)if(q.root.visible&&q!==S.autre?.p&&entre(q.x,q.z,.95))L.push(q.root);return L}
 function photo(nom,L,H,n){
  const S9=Z.actif,q=toileMonde(nom,L,H,n),expo=R.toneMappingExposure,rends=eclairer(),brume=c3.copy(world.fog.color).clone(),fond=world.background,off=[];for(const o of [throwGuide,a.accents.signal,a.accents.stars,a.accents.swipe,b.accents.signal,anneau(a),anneau(b),...(typeof guide13==='object'?[guide13.fil,guide13.marque]:[]),...genants()])if(o?.visible){o.visible=false;off.push(o)}
  world.fog.color.convertLinearToSRGB();if(fond?.isColor)world.background=fond0.copy(fond).convertLinearToSRGB();R.setRenderTarget(q);if(!q.isXRRenderTarget){q.isXRRenderTarget=true;q.texture.colorSpace=R.outputColorSpace}const x=R.toneMappingExposure=expo*mix(1,1.14,S9.lieu==='salle'?0:lens.night),ombre=R.shadowMap,rendre=ombre.render
  ombre.render=function(...r){rendre.apply(this,r);R.toneMappingExposure=x} // en rendant la main, la carte des ombres croit dessiner un reflet : on redonne la vraie lumière
  if(typeof plat14==='object')plat14.neuve?.();try{R.render(world,camera)}finally{ombre.render=rendre;R.setRenderTarget(null);R.toneMappingExposure=expo;world.fog.color.copy(brume);world.background=fond;for(const o of off)o.visible=true;rends()}
  return q
 }
 // La distance de son visage : c'est là que l'image est nette.
 const nettete=()=>{a.head.getWorldPosition(v1);camera.getWorldDirection(v2);return max(.5,v1.sub(camera.position).dot(v2)-.30)}
 function objectifDe(q,nom,L,H){
  const S=Z.actif,l=Z.lampes[S.lampe],f=toileNette(nom,L,H),n=lens.night,k=lens.dusk;c1.set(0xdfe7ee).lerp(c2.set(0xe6b7a0),k*.75*(1-n)).lerp(c2.set(0x5a6fae),n);if(S.lieu==='salle')c1.set(0xd9b48a)
  M.optique(q.texture,q.depthTexture,{uPlan:[camera.near,camera.far],uNet:nettete(),uFlou:S.flou,uBrume:S.brume,uVoile:c1,uSombre:l.sombre||.10,uInv:m1.multiplyMatrices(camera.matrixWorld,camera.projectionMatrixInverse),uSol:a.floor,uOr:l.or||[0,0,0,0]},f,{L,H});return f
 }
 // La recette : la manière, ses deux réglages, le hasard des coups, et la part de l'image que prend sa tête (les brosses et le fond d'or en dépendent).
 const recette=()=>{const S=Z.actif;return {maniere:S.maniere,reglages:{...Object.fromEntries(M.liste[S.maniere].r.map(([k,,d])=>[k,S.reglages[S.maniere+'.'+k]??d])),sujet:Math.round(clamp(.78/(2*Math.tan(V9.f*PI/360)*max(.5,V9.d)))*1e3)/1e3},graine:S.graine}}
 Z.recette=recette
 // ---- Une image de l'atelier ----------------------------------------------------------------------------------------------------------------------------------------------------------------------
 // Le mur prend la couleur du tableau ; la toile se peint dans son trou. Quand rien ne bouge, elle ne se repeint que de loin en loin : elle respire, l'appareil aussi.
 const place={x:0,y:0,l:300,h:375,dehors:null};Z.placeDe=null
 function voir(){
  const S=Z.actif,q=Z.placeDe?.(S)||place,W=innerWidth,H=innerHeight,pr=R.getPixelRatio(),k=min(pr,S.maniere==='nette'?2:1.6)*S.fin,L=max(64,Math.round(q.l*k)),h=max(64,Math.round(q.h*k));monde();const p=objectifDe(photo('vue',L,h,S.fin<.8?0:4),'nette',L,h)
  const a9=R.autoClear;R.autoClear=false;R.setRenderTarget(null);R.setViewport(0,0,W,H);M.ambiance(p.texture,q,W,H);R.setViewport(q.x,H-q.y-q.h,q.l,q.h);R.setScissor(q.x,H-q.y-q.h,q.l,q.h);R.setScissorTest(true)
  try{M.peindre(p.texture,recette(),null,{L:Math.round(q.l*pr),H:Math.round(q.h*pr),h0:Math.round(q.h*pr),vite:true})}finally{R.setScissorTest(false);R.setViewport(0,0,W,H);R.setScissor(0,0,W,H);R.autoClear=a9}
 }
 Z.voir=voir
 function vivre(d){
  const S=Z.actif,D=P.liste[S.pose];S.t+=d;S.h9+=d*(S.vie==='fige'?.45:.7);venter()
  if(S.vie!=='fige'){const e=d*.18,n=S.autre?.n,i=n?folk.indexOf(n):-1;t+=e;if(roam.active){if(i>=0)folk.splice(i,1);try{townLife(e);fx(e)}finally{if(i>=0)folk.splice(i,0,n)}}}
  // Le corps : il suit l'œil du regard, sans lâcher sa pose.
  const vers=p=>{if(p.agonie?.D){const q=vise(p);p.agonie.vise=q?(p.vise12??=V()).copy(q):null;p.agonie.part=S.regard==='coin'?.6:.86}P.temps(p,d)};vers(a);if(a.ride){apparat.outils.poser(a,S.selle||film(D),1);const q=vise(a);if(q&&a.mise9){v1.copy(q);a.root.worldToLocal(v1);a.mise9.ty=clamp(atan2(-v1.x,-v1.z),-.95,.95);a.mise9.tx=(D.selle?.c?.tx||0)+clamp(atan2(v1.y-2.1,hypot(v1.x,v1.z)),-.3,.5)*.7}rideStep(a,d,0,0)}
  a.floor=level(a.x,a.z);if(roam.active)a.floor=S.recu.p.floor;animate(a,d);if(S.vent>.05)a.plume.rotation.x+=.20*S.vent;const o=S.autre?.p;if(o){vers(o);animate(o,d)}if(S.vieux>0){S.vieux-=d;if(typeof apres==='number')apres=t-.08}tenirAmi(d);flotter(d)
  const k=min(1,d*9);S.jour9=Z.heures[S.heure].k||S.recu.L.slice(0,2);for(const i of [0,1])S.jour[i]=mix(S.jour[i],S.jour9[i],min(1,d*3.2));if(S.lieu!=='salle')heure(S.jour[0],S.jour[1])
  const c=S.cam,u=S.but,n=abs(angleDiff(u.h,c.h))+abs(u.p-c.p)+abs(u.d-c.d)*.2+abs(u.x-c.x)+abs(u.y-c.y);c.h+=angleDiff(u.h,c.h)*min(1,d*13);for(const q of ['p','d','x','y','f'])c[q]=mix(c[q],u[q],min(1,d*(q==='d'?10:13)));if(n>.004)S.sale=max(S.sale,4);centrer(k*.7)
  // Un décalage que les murs refusent ne s'accumule pas sous le doigt.
  if(V9.k<1&&!S.doigts){u.x=mix(u.x,u.x*V9.k,k);u.y=mix(u.y,u.y*V9.k,k)}
 }
 Z.image=now=>{
  const S=Z.actif,brut=now-(S.last??now-16);S.last=now;const d=min(.05,max(0,brut/1000));if(typeof document==='object'&&document.hidden)return
  S.rythme=mix(S.rythme,min(200,brut),.06);for(const f of Z.suites)f('image',S,d);if(!Z.actif)return
  // Ce qui se sculpte en coulisse (les cheveux sous le heaume que l'on vient d'ôter, une panoplie) avance ici aussi : l'image se refait dès que c'est prêt.
  if(typeof aisance==='object'&&aisance.travaux?.length){aisance.avancer(9);S.sale=max(S.sale,2)}
  if(S.oeuvre)return;vivre(d)
  // Vite quand la main bouge, doucement quand tout est calme. Un appareil qui peine peint moins souvent, puis moins fin.
  const nette=S.maniere==='nette',attente=S.sale>0?nette?0:S.pas:nette?30:110;S.depuis=(S.depuis??999)+brut;if(S.depuis<attente)return;S.depuis=0;S.sale=max(0,S.sale-1);voir()
  if(S.t>1.5){if(S.rythme>42){if(S.pas<110)S.pas+=8;else if(S.fin>.62)S.fin-=.06;S.rythme=30}else if(S.rythme<19&&S.pas>34)S.pas-=1}
 }
 {const f0=frame;frame=function(now){if(!Z.actif)return f0(now);requestAnimationFrame(frame);try{Z.image(now)}catch(e){console.error('peintre',e);Z.fermer(true)}}}
 // ---- Peindre pour de bon -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
 // L'image nette, en grand : c'est elle que l'on garde (en petit), avec la recette. Rend {vue, L, H, recette}.
 Z.saisir=()=>{const S=Z.actif;if(!S)return null;const f=Z.formats[S.format],k=min(1,(R.capabilities.maxTextureSize||4096)/2048,S.fin<.8?.8:1),L=Math.round(f.L*k),H=Math.round(f.H*k);monde();const q=photo('grande',L,H,4),n=objectifDe(q,'oeuvre',L,H);q.depthTexture?.dispose?.();q.dispose();delete toiles.grande;return {vue:n,L,H,recette:recette(),format:S.format,maniere:S.maniere}}
}
//@@ chevalet.js
'use strict'
// Le chevalet : l'écran du peintre. Au milieu, la toile dans son vrai cadre ; à côté, une palette à tiroirs : la pose, le visage, le cadrage, l'ambiance, la manière, le cadre.
// Un doigt sur la toile tourne autour du chevalier, deux doigts s'approchent et déplacent ; à la souris, la molette ; au clavier, les flèches ; à la manette, le bâton droit.
// « Peindre » : la toile se couvre sous les yeux, coup après coup, puis le tableau fini se montre en grand et entre dans l'album (oeuvres.js).
{
 const Z=peintre12,M=manieres12,P=poses12,K=cadres12,dom=typeof document.createElement==='function'&&!!document.body&&typeof document.body.append==='function',bruit=k=>{if(typeof sonMenu==='function')sonMenu(k)}
 // ---- Qui signe ---------------------------------------------------------------------------------------------------------------------------------------
 Z.signature=()=>({nom:knightName(purse.name),titre:typeof presente==='object'?presente.monTitre():'',blason:book.worn,cape:purse.worn.cape})
 Z.habits=o=>{const b=blasons[o.blason]||blasons[book.worn]||blasons.croix,c=wares.cape.items[o.cape]||wares.cape.items[purse.worn.cape];return {cadre:o.cadre,bandeau:o.bandeau,nom:o.nom||'',titre:o.titre||'',blason:b,cape:c,couleur:0x1c4a92}}
 if(dom&&M.pret){
  const svg=(d,n=32)=>{const s=make('i','ico12p');s.innerHTML='<svg viewBox="0 0 '+n+' '+n+'" aria-hidden="true">'+d+'</svg>';return s},el9=(tag,cls,...k)=>{const e=make(tag,cls);e.append(...k.filter(x=>x!==null&&x!==undefined&&x!==''));return e},bouton=(cls,fn,...k)=>{const b=el9('button',cls,...k);b.type='button';b.onclick=fn;return b},coche=(b,on)=>{b.classList.toggle('on',!!on);b.setAttribute('aria-pressed',String(!!on));return b}
  const dessins={pose:'<circle cx="16" cy="7" r="4.6"/><path d="M16 12v9M16 14l-7 4 2 4M16 14l7-3 1-6M16 21l-5 8M16 21l5 8"/>',visage:'<path d="M7 8q9-6 18 0v8q0 9-9 12-9-3-9-12z"/><path d="M11.500 14.500h2M18.500 14.500h2M12 20q4 3 8 0"/>',cadrage:'<path d="M4 11V4h7M21 4h7v7M28 21v7h-7M11 28H4v-7"/><circle cx="16" cy="13" r="3.600"/><path d="M9.500 24q.5-6 6.500-6t6.500 6"/>',ambiance:'<circle cx="16" cy="16" r="5.500"/><path d="M16 3v4M16 25v4M3 16h4M25 16h4M7 7l3 3M22 22l3 3M25 7l-3 3M10 22l-3 3"/>',maniere:'<path d="M27 4L15 17M12 16l5 5q-2 7-12 7 4-3 3-7 1-4 4-5z"/>',cadre:'<path d="M4 5h24v22H4zM9 10h14v12H9zM4 5l5 5M28 5l-5 5M28 27l-5-5M4 27l5-5"/>',peindre:'<path d="M27 4L15 17M12 16l5 5q-2 7-12 7 4-3 3-7 1-4 4-5z"/>'}
  const O=make('div','');O.id='oeil12';O.hidden=true;O.setAttribute('role','dialog');O.setAttribute('aria-label','L’atelier du peintre')
  const toile=make('div','toile12p'),cadre=make('canvas','cadre12p'),fermer=bouton('fermer12p',()=>{bruit('retour');Z.fermer()},'✕'),aide=make('p','aide12p'),palette=make('div','palette12p'),onglets=make('div','onglets12p'),tiroir=make('div','tiroir12p'),peindre=bouton('gold peindre12p',()=>commencer(),svg(dessins.peindre),make('span','','Peindre')),oeuvre=make('div','oeuvre12p'),pinceau=make('i','pinceau12p')
  toile.tabIndex=0;toile.setAttribute('role','img');toile.setAttribute('aria-label','Ton tableau. Les flèches tournent autour de toi, plus et moins t’approchent.');cadre.setAttribute('aria-hidden','true');fermer.setAttribute('aria-label','Fermer');onglets.setAttribute('role','tablist');oeuvre.hidden=true;pinceau.hidden=true;pinceau.setAttribute('aria-hidden','true')
  pinceau.innerHTML='<svg viewBox="0 0 60 150"><path d="M30 2q9 10 6 52l-1 20h-10l-1-20Q21 12 30 2z" fill="#7a3f1c" stroke="#2b1408" stroke-width="2"/><path d="M24 74h12l2 24H22z" fill="#d9a441" stroke="#5c360c" stroke-width="2"/><path d="M22 98h16q5 22-8 48-13-26-8-48z" fill="#3a2418" stroke="#1a0c06" stroke-width="2"/></svg>'
  palette.append(onglets,tiroir,peindre);O.append(toile,cadre,pinceau,aide,fermer,palette,oeuvre);document.body.append(O)
  // Rien de ce qui se passe ici n'arrive jusqu'au jeu.
  for(const n of ['pointerdown','pointermove','pointerup','pointercancel','click','dblclick','wheel','touchstart','touchmove'])O.addEventListener(n,e=>e.stopPropagation(),{passive:n!=='wheel'})
  // ---- Les petits bonshommes des poses : la vraie pose, dessinée d'après ses nombres ------------------------------------------------------------------------------
  const e9=new T.Euler(),q9=new T.Quaternion(),dessiner=(c,nom)=>{
   const D=P.liste[nom],g=c.getContext('2d'),W=c.width,L=[],figure=(D,dx,dz,cap,coul)=>{
    const h=.36+cap,rot=v=>{const x=v.x+dx,z=v.z+dz,c0=cos(h),s0=sin(h),X=v.x*c0+v.z*s0+dx*cos(.36)+dz*sin(.36),Zz=-v.x*s0+v.z*c0-dx*sin(.36)+dz*cos(.36);return [X,v.y,Zz]},b=V(D.b[0],D.couche?.42:D.b[1],D.b[2]);q9.setFromEuler(e9.set(D.d[0]+(D.couche?1.2:0),D.d[1],D.d[2],'YXZ'));const du=(x,y,z)=>V(x,y,z).applyQuaternion(q9).add(b),coude=(A,B,p,l=.34)=>{const ax=B.clone().sub(A),n=ax.length();if(n>l*2)B=A.clone().addScaledVector(ax,l*2/n);ax.normalize();const pl=p.clone().addScaledVector(ax,-p.dot(ax)).normalize();return A.clone().lerp(B,.5).addScaledVector(pl,sqrt(max(.0004,l*l-min(n,l*2)**2/4)))},os=(A,B,w,k,z=0)=>{const a9=rot(A),b9=rot(B);L.push({a:a9,b:b9,w,k,z:(a9[2]+b9[2])/2+z})}
    const main=D.m||[[-.05,.50,-.52],[.05,.50,-.52]],B0=du(0,.02,0),B1=du(0,.50,0),tete=du(0,.97,0)
    for(const j of [0,1]){const s=j?1:-1,A=du(s*.40,.47,0),m=main[j],H=m[3]?V(m[0],m[1],m[2]):du(m[0],m[1],m[2]),C=coude(A,H,V(...D.c[j]).applyQuaternion(q9));os(A,C,.20,coul);os(C,H,.17,coul);const p=(D.p||[])[j]||[s*.28,0,0],F=V(p[0],p[3]??.151,p[1]),I=V(b.x+s*.2,b.y+.03,b.z),kn=coude(I,F,V(...(D.g?.[j]||[s*.2,.1,-1])));os(I,kn,.23,coul);os(kn,F,.20,coul);const y=-(p[2]||0),t9=V(F.x+sin(y)*.18,F.y-.04-(p[4]?.12*sin(-p[4]*.6):0),F.z-cos(y)*.18);os(F,t9,.17,coul)}
    os(B0,B1,.62,coul,.02);if(D.arme){const m=main[1],H=D.canne?V(.03,D.canne*1.2,-.54):du(m[0],m[1],m[2]),d9=D.canne?V(0,-1,-.25):V(...D.l).normalize();L.push({a:rot(H),b:rot(H.clone().addScaledVector(d9,1.15)),w:.085,k:'#dfe7f0',z:rot(H)[2]-.2});}
    const t9=rot(tete);L.push({tete:t9,k:coul,w:.98,z:t9[2]-.05,ry:D.t[1]+D.d[1]+cap*0+(D.cap?-.7:0)})}
   figure(D,0,0,D.cap||0,'#f0cf8c');if(D.duo&&D.ou){const E=P.liste[D.lui]||D;figure({...E,cap:0},D.ou[0],D.ou[1],D.ou[2],'#86a7cf')}
   let x0=9,x1=-9,y0=9,y1=-9;for(const o of L)for(const p of o.tete?[o.tete]:[o.a,o.b]){const w=o.w/2;x0=min(x0,p[0]-w);x1=max(x1,p[0]+w);y0=min(y0,p[1]-w);y1=max(y1,p[1]+w)}if(D.ami){x1=max(x1,.95);y0=min(y0,0)}const k=min((W-10)/(x1-x0),(W-10)/(y1-y0),W/2.3),X=x=>W/2+(x-(x0+x1)/2)*k,Y=y=>W-6-(y-y0)*k;g.clearRect(0,0,W,W);g.lineCap=g.lineJoin='round'
   L.sort((p,q)=>q.z-p.z);for(const o of L){if(o.tete){const [x,y]=[X(o.tete[0]),Y(o.tete[1])],r=o.w/2*k;g.fillStyle='#2b1509';g.beginPath();g.arc(x,y,r+2.4,0,7);g.fill();g.fillStyle=o.k;g.beginPath();g.arc(x,y,r,0,7);g.fill();if(!(abs(o.ry)>1.6)){const d=-clamp(o.ry-.10,-.8,.8)*r*.7;g.save();g.clip();g.fillStyle='#2b1509';g.fillRect(x+d-r*.68,y-r*.10,r*1.36,r*.26);g.fillStyle='#ffe9a8';for(const s of [-1,1]){g.beginPath();g.arc(x+d+s*r*.32,y+r*.02,r*.09,0,7);g.fill()}g.restore()}continue}
    for(const [c9,p] of [['#2b1509',4.6],[o.k,0]]){g.strokeStyle=c9;g.lineWidth=o.w*k+p;g.beginPath();g.moveTo(X(o.a[0]),Y(o.a[1]));g.lineTo(X(o.b[0]),Y(o.b[1]));g.stroke()}}
   if(D.ami){const x=X(nom==='calin'?.05:.72),y=Y(nom==='calin'?.92:.24),r=.24*k;g.fillStyle='#2b1509';g.beginPath();g.arc(x,y,r+2,0,7);g.fill();g.fillStyle='#d98a4a';for(const s of [-1,1]){g.beginPath();g.moveTo(x+s*r*.9,y-r*.3);g.lineTo(x+s*r*.75,y-r*1.45);g.lineTo(x+s*r*.1,y-r*.85);g.fill()}g.beginPath();g.arc(x,y,r,0,7);g.fill();g.fillStyle='#2b1509';for(const s of [-1,1]){g.beginPath();g.arc(x+s*r*.38,y-r*.05,r*.13,0,7);g.fill()}}}
  // ---- Les tiroirs ------------------------------------------------------------------------------------------------------------------------------------------------------
  let tab='pose',genre='debout',suivis=[];const pages={pose:'Pose',visage:'Visage',cadrage:'Cadrage',ambiance:'Ambiance',maniere:'Manière',cadre:'Cadre'}
  const groupe=(titre,cls,...k)=>el9('section','groupe12p '+cls,make('h3','',titre),el9('div','rang12p',...k)),puces=(titre,cle,L,cls='')=>{const S=Z.actif;return groupe(titre,cls,...Object.entries(L).map(([k,v])=>coche(bouton('puce12p',()=>{if(Z.changer(cle,k)===false)return bruit('refus');bruit('choix');montrer()},v.nom||v),S[cle]===k)))}
  const reglette=(titre,lire,ecrire,{min:m=0,max:n=1,pas=.05}={})=>{const r=make('input','');r.type='range';r.min=m;r.max=n;r.step=pas;r.value=lire();suivis.push([r,lire]);r.setAttribute('aria-label',titre);r.oninput=()=>{ecrire(+r.value);if(Z.actif)Z.actif.sale=8};r.onchange=()=>bruit('reglage');return el9('label','reglette12p',make('span','',titre),r)}
  const contenus={
   pose(S){const ami=Z.ami(),qui=Z.proche(),L=Object.entries(P.liste).filter(([k,D])=>D.genre===genre&&(!D.ami||ami&&!a.ride)&&(!D.duo||qui&&!a.ride)),grille=el9('div','poses12p',...L.map(([k,D])=>{const c=make('canvas','');c.width=c.height=112;dessiner(c,k);const b=coche(bouton('pose12p',()=>{if(Z.changer('pose',k)===false)return bruit('refus');bruit('choix');montrer()},c,make('span','',D.nom)),S.pose===k);b.dataset.pose=k;return b}))
    const arme=a.outfit==='armure'&&purse.worn.arme!=='hands',monte=purse.worn.monture&&purse.worn.monture!=='pied'&&S.lieu==='ville'
    return [el9('div','rang12p genres12p',...P.genres.map(([k,n])=>coche(bouton('puce12p',()=>{genre=k;bruit('survol');montrer()},n),genre===k))),grille,genre==='deux'?make('p','note12p',qui?'Avec '+qui+(ami?', ou avec ton compagnon.':'.'):ami?'Personne d’autre dans les parages.':'Personne dans les parages. Approche-toi de quelqu’un.'):null,
     reglette('Le tourner',()=>S.cap||0,v=>Z.changer('cap',v),{min:-3.1,max:3.1,pas:.05}),
     arme?groupe('Ses armes','',...['Rangées','En main','Avec l’écu'].map((n,i)=>coche(bouton('puce12p',()=>{Z.changer('arme',i);bruit('choix');montrer()},n),S.arme===i))):null,
     monte?groupe('Sa monture','',coche(bouton('puce12p',()=>{Z.changer('monte',false);bruit('choix');montrer()},'À pied'),!a.ride),coche(bouton('puce12p',()=>{Z.changer('monte',true);bruit('choix');montrer()},'En selle'),!!a.ride)):null]},
   visage(S){return [puces('Il regarde','regard',Z.regards),a.outfit==='armure'?puces('Son heaume','casque',Z.casques):null,puces('Son humeur','mine',Z.mines),S.casque==='mis'?make('p','note12p','Ôte-lui son heaume pour voir sa mine.'):null]},
   // Le doigt suffit : ces curseurs sont là pour la précision, et pour qui n'a pas dix doigts libres.
   cadrage(S){const loin=S.lieu==='salle'?9:16,pres=1.15,k=Math.log(loin/pres);return [groupe('Le plan','',...Object.entries(Z.plans).map(([k,v])=>bouton('puce12p',()=>{Z.changer('plan',k);bruit('choix')},v.nom))),
    reglette('Tourner autour',()=>angleDiff(S.but.h,S.h0),v=>{S.but.h=S.h0+v},{min:-3.14,max:3.14,pas:.02}),reglette('Monter',()=>S.but.p,v=>{S.but.p=v},{min:-.5,max:1.3,pas:.02}),reglette('S’approcher',()=>1-Math.log(max(pres,S.but.d)/pres)/k,v=>{S.but.d=pres*Math.exp((1-v)*k)},{pas:.01}),
    puces('La toile','format',Z.formats),bouton('puce12p autre12p',()=>{Object.assign(S.but,{h:S.h0,p:.06,x:0,y:Z.plans.pied.y,d:Z.plans.pied.d*(a.ride?1.25:1)});S.sale=9;bruit('choix')},'Se remettre en face')]},
   ambiance(S){return [S.lieu==='salle'?null:puces('L’heure','heure',Z.heures),puces('La lampe','lampe',Z.lampes),S.lampe!=='telle'?reglette('Tourner la lampe',()=>S.tour,v=>{S.tour=v},{min:-1,max:1}):null,reglette('Flou du fond',()=>S.flou,v=>{S.flou=v}),
    groupe('Dans l’air','',...Object.entries(Z.airs).map(([k,n])=>coche(bouton('puce12p',()=>{Z.changer('air',k);bruit('choix');montrer()},n),S.air.includes(k)))),reglette('Brume',()=>S.brume,v=>{S.brume=v}),reglette('Vent dans la cape',()=>S.vent,v=>{S.vent=v}),puces('Autour de lui','vie',{fige:'Tout s’arrête',ralenti:'La vie, au ralenti'})]},
   maniere(S){const m=M.liste[S.maniere];return [el9('div','manieres12p',...Object.entries(M.liste).map(([k,v])=>{const b=coche(bouton('maniere12p '+k,()=>{Z.changer('maniere',k);bruit('choix');montrer()},make('i',''),make('strong','',v.nom),make('small','',v.mot)),S.maniere===k);return b})),...m.r.map(([k,n,d])=>reglette(n,()=>S.reglages[S.maniere+'.'+k]??d,v=>{S.reglages[S.maniere+'.'+k]=v})),S.maniere==='nette'?null:bouton('puce12p autre12p',()=>{S.graine=1+Math.floor(Math.random()*90);S.sale=8;bruit('choix')},'D’autres coups de pinceau')]},
   cadre(S){return [puces('Le cadre','cadre',K.liste,'cadres12p'),puces('Le bandeau','bandeau',K.bandeaux),make('p','note12p','Ton nom, ton titre et ton emblème signent le tableau.')]}}
  function montrer(garde=true){
   const S=Z.actif;if(!S)return;const y=garde?tiroir.scrollTop:0,vise=document.activeElement,cle=vise?.dataset?.pose||vise?.textContent,dedans=!!vise&&!!tiroir.contains?.(vise);
   onglets.replaceChildren(...Object.entries(pages).map(([k,n])=>{const b=bouton('onglet12p'+(k===tab?' on':''),()=>{tab=k;bruit('survol');montrer(false);onglets.querySelector('.on')?.scrollIntoView?.({inline:'center',block:'nearest'})},svg(dessins[k]),make('span','',n));b.setAttribute('role','tab');b.setAttribute('aria-selected',String(k===tab));return b}))
   tiroir.dataset.page=tab;suivis=[];tiroir.replaceChildren(...contenus[tab](S).filter(Boolean));tiroir.scrollTop=y;if(dedans&&cle){const b=[...tiroir.querySelectorAll('button')].find(b=>(b.dataset.pose||b.textContent)===cle);b?.focus({preventScroll:true})}placer()
  }
  Z.montrer=montrer
  // ---- La toile à sa place -----------------------------------------------------------------------------------------------------------------------------------------------------
  let place=null,cleCadre='';Z.placeDe=()=>place
  function placer(){
   const S=Z.actif;if(!S)return;const W=innerWidth,H=innerHeight,cote=W>H*1.02&&W>=620;O.classList.toggle('cote12p',cote);const p=S.oeuvre?{left:W,top:H}:palette.getBoundingClientRect(),R9={x:0,y:0,l:cote?p.left:W,h:cote?H:p.top}, // pendant qu'il se peint, la palette est rangée : toute la place est à lui
    r=Z.formats[S.format].r,m=K.marge(S.cadre),pad=min(R9.l,R9.h)*.045+6,haut=cote?pad:max(pad,8),bas=S.bandeau==='ruban'?.030:0,h=min((R9.l-2*pad)/(r+2*m*min(r,1)),(R9.h-haut-pad)/(1+2*m*min(r,1)+bas)),l=h*r,w=m*min(l,h)
   const x=Math.round(R9.x+(R9.l-l)/2),y=Math.round(R9.y+haut+(R9.h-haut-pad-h-2*w-bas*h)/2+w);for(const [k,v] of [['--milieux12p',x+l/2],['--milieuy12p',y+h/2],['--large12p',min(240,l*.6)]])$('#veil').style?.setProperty?.(k,Math.round(v)+'px'); // « Un instant » s'écrit au milieu de la toile
   aide.style.left=R9.x+R9.l/2+'px';aide.style.maxWidth=min(400,R9.l-156)+'px';place={x,y,l:Math.round(l),h:Math.round(h),dehors:{x:x-w,y:y-w,l:l+2*w,h:h+2*w}};S.sale=max(S.sale,3)
   Object.assign(toile.style,{left:R9.x+'px',top:R9.y+'px',width:R9.l+'px',height:R9.h+'px'});encadrer()
  }
  // Le cadre se taille en coulisse, une fois par modèle et par format ; en attendant, une simple baguette de la même couleur.
  function encadrer(){
   const S=Z.actif;if(!S||!place)return;const f=Z.formats[S.format],n=620,L=f.r<1?n:Math.round(n*f.r),H=f.r<1?Math.round(n/f.r):n,pose=pret=>{
    if(!Z.actif||S!==Z.actif||!place)return;const {l,h}=place,k=min(2,devicePixelRatio||1),w=K.marge(S.cadre)*min(l,h),bas=Math.round(min(l,h)*.10);cadre.width=Math.round((l+2*w)*k);cadre.height=Math.round((h+2*w+bas)*k);Object.assign(cadre.style,{left:place.x-w+'px',top:place.y-w+'px',width:l+2*w+'px',height:h+2*w+bas+'px'});const g=cadre.getContext('2d');g.imageSmoothingQuality='high'
    if(K.liste[S.cadre].m){const c=pret?K.moulure(S.cadre,L,H):null;if(c)g.drawImage(c,0,0,(l+2*w)*k,(h+2*w)*k);else K.ebauche(g,S.cadre,l*k,h*k,w*k)}if(!S.oeuvre)K.habiller(g,{x:w*k,y:w*k,l:l*k,h:h*k},Z.habits({...Z.signature(),cadre:S.cadre,bandeau:S.bandeau}),w*k)}
   const cle=[S.cadre,S.format,S.bandeau,place.x,place.y,place.l,place.h,!!S.oeuvre].join();if(cle===cleCadre)return;cleCadre=cle;pose(K.prete(S.cadre,L,H));if(K.liste[S.cadre].m)K.douce(S.cadre,L,H).then(()=>{if(cleCadre===cle)pose(true)})
  }
  globalThis.addEventListener?.('resize',()=>{if(Z.actif){cleCadre='';placer()}});document.fonts?.ready?.then(()=>{cleCadre='';if(Z.actif)encadrer()})
  // ---- Le doigt, la molette, les touches, la manette -------------------------------------------------------------------------------------------------------------------------------
  const doigts=new Map();let tape=0
  toile.addEventListener('pointerdown',e=>{if(e.button>1)return;e.preventDefault();toile.setPointerCapture?.(e.pointerId);doigts.set(e.pointerId,[e.clientX,e.clientY,e.button||e.shiftKey?1:0]);if(Z.actif)Z.actif.doigts=doigts.size;cacherAide();if(Z.actif?.oeuvre)finirVite()})
  toile.addEventListener('pointermove',e=>{const p=doigts.get(e.pointerId);if(!p||!place||Z.actif?.oeuvre)return;const x=e.clientX,y=e.clientY,dx=(x-p[0])/place.l,dy=(y-p[1])/place.h;if(doigts.size===1)p[2]?Z.glisser(dx,dy):Z.tourner(dx,dy);else{const q=[...doigts].find(([k])=>k!==e.pointerId)?.[1];if(q){const a0=hypot(p[0]-q[0],p[1]-q[1]),a1=hypot(x-q[0],y-q[1]);if(a0>12&&a1>12)Z.approcher(a0/a1);Z.glisser(dx/2,dy/2)}}p[0]=x;p[1]=y})
  for(const n of ['pointerup','pointercancel','lostpointercapture'])toile.addEventListener(n,e=>{doigts.delete(e.pointerId);if(Z.actif)Z.actif.doigts=doigts.size})
  O.addEventListener('wheel',e=>{if(e.target.closest?.('.palette12p,.oeuvre12p'))return;e.preventDefault();if(!Z.actif?.oeuvre)Z.approcher(Math.exp(e.deltaY*.0011))},{passive:false})
  document.addEventListener('keydown',e=>{
   if(!Z.actif)return;const k=e.key,S=Z.actif,range=e.target?.type==='range';if(k==='Tab')return;if(k==='Escape'){e.preventDefault();e.stopImmediatePropagation();if(S.oeuvre)reprendre();else Z.fermer();return}
   const F={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[k];if(F&&!range&&!S.oeuvre){e.preventDefault();e.shiftKey?Z.glisser(F[0]*.04,F[1]*.04):Z.tourner(-F[0]*.05,-F[1]*.05)}else if((k==='+'||k==='=')&&!S.oeuvre)Z.approcher(.92);else if(k==='-'&&!S.oeuvre)Z.approcher(1.09)
   e.stopImmediatePropagation()},{capture:true});document.addEventListener('keyup',e=>{if(Z.actif)e.stopImmediatePropagation()},{capture:true})
  const baton=d=>{const L=navigator.getGamepads?.()||[];for(const p of L){if(!p?.connected)continue;const z=v=>abs(v||0)<.16?0:v,x=z(p.axes[2]),y=z(p.axes[3]),g=p.buttons[6]?.value||0,r=p.buttons[7]?.value||0;if(x||y)Z.tourner(-x*d*.55,-y*d*.5);if(g>.1||r>.1)Z.approcher(Math.exp((g-r)*d*1.3))}}
  if(typeof manette==='object')manette.plans.unshift(()=>Z.actif?O:null)
  // Une ligne d'aide, une fois ou deux, puis plus jamais.
  const cacherAide=()=>{if(aide.classList.contains('vu'))return;aide.classList.add('vu')}
  // ---- Peindre ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------
  const durees={nette:1.3,huile:3.2,aquarelle:3.0,gravure:2.8,enluminure:3.8};let grand=null
  function commencer(){
   const S=Z.actif;if(!S||S.oeuvre)return;enableAudio?.();const o=Z.saisir();if(!o)return;S.oeuvre={...o,t:0,T:durees[o.maniere]||2.4,...Z.signature(),cadre:S.cadre,bandeau:S.bandeau,lieu:roomNow?roomNow.name:roam.active?placeName():'L’arène',quand:Date.now()};O.classList.add('peint12p');S.glisse={de:{...place},t:0};cleCadre='';placer();enChemin(S,0);pinceau.hidden=o.maniere==='nette';tone(523,784,.22,'triangle',.05);cacherAide()
   // Pendant que la toile se couvre, on taille le grand cadre et l'on range la petite image.
   if(K.liste[S.cadre].m)K.douce(S.cadre,o.L,o.H);signal('portrait',{maniere:o.maniere,lieu:S.lieu,pose:S.pose})
  }
  // De sa place à côté de la palette, il glisse au milieu et grandit ; le cadre l'accompagne.
  const enChemin=(S,d)=>{const g=S.glisse;if(!g)return place;g.t+=S.oeuvre?.t>=S.oeuvre?.T?9:d;const k=ease(clamp(g.t/.75)),q=place,w=q.x-q.dehors.x,l=mix(g.de.l,q.l,k),s=l/q.l,x=mix(g.de.x,q.x,k),y=mix(g.de.y,q.y,k);if(k>=1){S.glisse=null;cadre.style.transform='';return q}
   cadre.style.transform=`translate(${(x-w*s-q.x+w).toFixed(2)}px,${(y-w*s-q.y+w).toFixed(2)}px) scale(${s.toFixed(5)})`;return {x,y,l,h:q.h*s,dehors:{x:x-w*s,y:y-w*s,l:l+2*w*s,h:(q.h+2*w)*s}}}
  const finirVite=()=>{const o=Z.actif?.oeuvre;if(o&&!o.fini&&o.t>.35)o.t=max(o.t,o.T*.97)}
  let rayure=0;function couvrir(S,d){ // une image de la toile en train de se peindre
   const o=S.oeuvre;if(o.fini)return;o.t+=d;const u=min(1,o.t/o.T),k=u<.98?mix(u,ease(u),.35):1,W=innerWidth,H=innerHeight,pr=R.getPixelRatio(),q=enChemin(S,d);S.depuis=(S.depuis||0)+d*1000;if(S.depuis<(o.maniere==='nette'||S.glisse?0:S.pas)&&u<1)return;S.depuis=0
   const a9=R.autoClear;R.autoClear=false;R.setRenderTarget(null);R.setViewport(0,0,W,H);M.ambiance(o.vue.texture,q,W,H);R.setViewport(q.x,H-q.y-q.h,q.l,q.h);R.setScissor(q.x,H-q.y-q.h,q.l,q.h);R.setScissorTest(true);try{M.peindre(o.vue.texture,o.recette,null,{L:Math.round(place.l*pr),H:Math.round(place.h*pr),h0:Math.round(place.h*pr),vite:true,avance:k})}finally{R.setScissorTest(false);R.setViewport(0,0,W,H);R.setScissor(0,0,W,H);R.autoClear=a9}
   if(!pinceau.hidden){const w=o.t*(o.maniere==='gravure'?9:6.5),y=o.maniere==='gravure'?k:.5+.42*sin(w*.31)*(1-k*.3),x=.5+.40*sin(w);pinceau.style.transform=`translate(${q.x+q.l*x-15}px,${q.y+q.h*y-q.h*.02}px) rotate(${28+14*cos(w)}deg)`;pinceau.style.setProperty('--h',q.h*.24+'px');if((rayure-=d)<0){rayure=.085+.05*Math.random();if(o.maniere==='gravure')foley(3600,2500,.07,.035);else foley(o.maniere==='huile'?1500:2300,o.maniere==='huile'?520:1100,.13,.045)}}
   if(u>=1){o.fini=true;pinceau.hidden=true;finir(S,o)}
  }
  // Le tableau fini, à sa vraie finesse : relu, encadré, signé.
  Z.lire=(rt,L,H)=>{const b=new Uint8Array(L*H*4);R.readRenderTargetPixels(rt,0,0,L,H,b);const c=make('canvas');c.width=L;c.height=H;const g=c.getContext('2d'),d=g.createImageData(L,H),l=L*4;for(let y=0;y<H;y++)d.data.set(b.subarray((H-1-y)*l,(H-y)*l),y*l);for(let i=3;i<d.data.length;i+=4)d.data[i]=255;g.putImageData(d,0,0);return c}
  Z.tirer=(texture,recette,L,H)=>{const f=Z.toileNette('finale',L,H),a9=R.autoClear;M.peindre(texture,recette,f,{L,H,h0:H});const c=Z.lire(f,L,H);R.autoClear=a9;return c}
  async function finir(S,o){
   const c=Z.tirer(o.vue.texture,o.recette,o.L,o.H);if(K.liste[o.cadre].m)await K.douce(o.cadre,o.L,o.H);if(Z.actif!==S||S.oeuvre!==o)return
   const fini=K.composer(c,o.L,o.H,Z.habits(o)),blob=await new Promise(f=>fini.toBlob?fini.toBlob(f,'image/jpeg',.93):f(null));if(Z.actif!==S||S.oeuvre!==o)return;o.blob=blob;o.toile=fini;let range=null;try{range=await oeuvres12.ajouter(o)}catch(e){console.error('album',e)}if(Z.actif!==S||S.oeuvre!==o)return;o.range=range
   for(const [f,q] of [[523,0],[659,90],[784,180],[1047,290]])later(()=>tone(f,f*1.002,.5,'triangle',.05),q);exposer(o)
  }
  // ---- Garder l'image hors du jeu -------------------------------------------------------------------------------------------------------------------------------
  // « downloads » peut ne pas exister, arriver tard, ou se retirer : le bouton ne se montre que s'il sait faire. Sans lui, une vraie image, que l'on garde du bout du doigt.
  Z.fichiers=null;Z.guetteurs=new Set();const dire=()=>{for(const f of Z.guetteurs)f()}
  if(typeof globalThis.claude?.use==='function')Promise.resolve().then(()=>globalThis.claude.use('downloads')).then(d=>{if(typeof d?.save==='function'){Z.fichiers=d;dire()}}).catch(()=>{})
  Z.nomFichier=o=>'heaumes-'+(String(o.nom||'chevalier').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^A-Za-z0-9]+/g,' ').trim().toLowerCase().replace(/ /g,'-').slice(0,40)||'chevalier')+'-'+({nette:'image'}[o.maniere]||o.maniere||'tableau')+'.jpg'
  Z.consigne=()=>Z.fichiers?'':'Pour l’avoir dans tes photos : laisse le doigt dessus, puis « Enregistrer ».'
  Z.enregistrer=async o=>{ // dans le geste du doigt ; rend ce qu'il faut dire
   const d=Z.fichiers;if(!d||!o.blob)return Z.consigne();try{await d.save({filename:Z.nomFichier(o),data:o.blob});return 'C’est gardé dans ton appareil.'}
   catch(e){const c=e?.code;if(c==='declined')return 'D’accord, rien n’est parti. Il reste dans ton album.';if(c==='rate_limited')return 'Un instant : une demande est déjà ouverte. Recommence dans un moment.';if(c==='too_large'||c==='bad_request')return 'Cette image n’a pas pu partir. Laisse le doigt dessus, puis « Enregistrer ».';Z.fichiers=null;dire();return Z.consigne()}}
  // Le grand tableau devant soi.
  Z.exposition=(o,actes)=>{const im=make('img','');im.alt='Ton tableau'+(o.nom?' : '+o.nom:'');im.decoding='async';if(grand)URL.revokeObjectURL?.(grand);grand=null;im.src=o.blob?grand=URL.createObjectURL(o.blob):o.toile.toDataURL('image/jpeg',.92);im.draggable=true;const mot=make('p','consigne12p',Z.consigne());mot.setAttribute('role','status');const e=el9('div','vitrine12p',el9('div','cimaise12p',im),mot,el9('div','actes12p',...actes));e.mot=mot;return e}
  const etats=q=>!q||q.refus?'L’album n’a pas pu le garder.':q.plein?'Ton album est plein : choisis le tableau dont il prendra la place.':q.visite?'Il entrera dans ton album à la fin de la visite.':q.abri||carnet.etat==='en ligne'?'Il est dans ton album.':'Il est dans ton album, mais cet appareil n’a plus de place : il s’effacera avec le jeu. Garde-le ailleurs.'
  function exposer(o){
   const S=Z.actif,q=o.range,la=q&&(q.i>=0||q.id),actes=e=>{const garder=Z.fichiers?bouton('',async()=>{bruit('choix');garder.disabled=true;const m=await Z.enregistrer(o);garder.disabled=false;e.mot.textContent=m},'Garder sur mon appareil'):null,jeter=la?bouton('ote12p',()=>{if(!jeter.sur){jeter.sur=true;jeter.textContent='Oui, le jeter';jeter.classList.add('sur');bruit('refus');return}bruit('retour');if(q.i>=0)oeuvres12.retirer(q.i);else oeuvres12.renoncer(q.id);reprendre()},'Jeter'):null
     return [bouton('',()=>{bruit('choix');reprendre()},'Une autre'),garder,q?.i>=0&&partie.courante!=='visite'?bouton('',()=>{bruit('destination');Z.fermer();galerie12.accrocher(q.i)},'L’accrocher chez moi'):q?.plein?bouton('',()=>{bruit('ouvre');Z.fermer();galerie12.placer(q.id)},'Lui faire une place'):null,jeter,bouton('gold',()=>{bruit('retour');Z.fermer()},'C’est fini')].filter(Boolean)}
   const e=Z.exposition(o,[]),ligne=e.lastChild,remplir=()=>{if(!e.isConnected||Z.actif!==S){Z.guetteurs.delete(remplir);return}ligne.replaceChildren(...actes(e));if(!e.mot.textContent||!Z.fichiers)e.mot.textContent=Z.consigne();else if(Z.fichiers&&e.mot.textContent.startsWith('Pour l’avoir'))e.mot.textContent=''}
   e.prepend(make('p','titre12p',etats(q)));oeuvre.replaceChildren(e);oeuvre.hidden=false;O.classList.add('expose12p');Z.guetteurs.add(remplir);remplir();ligne.querySelector('.gold')?.focus?.({preventScroll:true})
  }
  function reprendre(){const S=Z.actif;if(!S)return;S.oeuvre=S.glisse=null;cadre.style.transform='';S.graine=1+Math.floor(Math.random()*90);S.sale=9;oeuvre.hidden=true;oeuvre.replaceChildren();pinceau.hidden=true;O.classList.remove('peint12p','expose12p');cleCadre='';montrer()}
  Z.suites.push((quoi,S,d)=>{
   if(quoi==='ouvre'){tab='pose';genre=P.liste[S.pose]?.genre||'debout';O.hidden=false;O.classList.remove('peint12p','expose12p');oeuvre.hidden=true;cleCadre='';const n=keep.get('aide12',0);aide.textContent=globalThis.matchMedia?.('(pointer:coarse)').matches?'Un doigt tourne autour de toi. Deux doigts s’approchent et déplacent.':'Glisse pour tourner autour de toi, la molette pour t’approcher, Maj pour déplacer.';aide.classList.toggle('vu',n>=3);if(n<3)keep.set('aide12',n+1);montrer(false);later(()=>aide.classList.add('vu'),7000)}
   else if(quoi==='ferme'){O.hidden=true;cadre.style.transform='';doigts.clear();place=null;oeuvre.replaceChildren();O.classList.remove('peint12p','expose12p');if(grand){URL.revokeObjectURL?.(grand);grand=null}}
   else if(quoi==='image'){baton(d);if(S.oeuvre){couvrir(S,d);return}if(!M.chaud&&S.t>.8&&!(S.pasM=(S.pasM||0)+1&3)){M.suite??=M.preparer();try{M.suite.next()}catch(e){M.chaud=true}}
    if(tab==='cadrage'&&S.sale>0)for(const [r,lire] of suivis)if(r!==document.activeElement)r.value=lire()}})
  // ---- Les portes de l'atelier : en ville et à la maison, un rond de plus ; après un duel, un bouton du bilan ----------------------------------------------------------------------------------------------
  const rond=bouton('peindre9',()=>{bruit('ouvre');Z.ouvrir()},svg(dessins.peindre));rond.id='peindreButton';rond.setAttribute('aria-label','Peindre');rond.title='Peindre';$('#cityTools')?.append(rond)
  const apresDuel=bouton('',()=>{bruit('ouvre');Z.ouvrir({pose:ended9&&!ended9.win&&!ended9.draw?'boude':'victoire'})},'Peindre');apresDuel.id='peindreFin';$('#finish .row')?.insertBefore?.(apresDuel,$('#again'))
 }
}
//@@ galerie.js
'use strict'
// La galerie : les tableaux du joueur accrochés chez lui, et la page « Tes tableaux » du menu.
// Les toiles posées au mur vivent dans une seule grande image, partagée en cases ; chaque case se repeint à l'entrée de la maison, l'une après l'autre, d'après l'album (oeuvres.js).
// La carte graphique la rend quand on sort. Un tableau coûte un dessin, comme n'importe quel cadre de la boutique.
// Une image reste sur l'appareil de celui qui l'a peinte : le code d'une ville n'en emporte aucune. Chez un ami, ses cadres portent les paysages du pays.
//   galerie12.accrocher(i)        ouvre la page à cette image       galerie12.accrocher(i,'a'|'b'|'c'|'h')  la met au mur, ou au-dessus de la cheminée
//   galerie12.placer(id)          ouvre la page pour choisir le tableau dont celui qui attend prend la place
const galerie12={honneur:null,cases:new Map(),n:0,texture:null,matiere:null,vu:-1,attend:''}
{
 const A=galerie12,O=oeuvres12,dom=typeof document.createElement==='function'&&!!document.body&&typeof document.body.append==='function',nn=i=>String(i).padStart(2,'0'),mien=k=>typeof k==='string'&&k.startsWith('oeuvre12_'),riche=!R.software&&manieres12.pret&&dom&&typeof Image==='function',plusTard=(f,ms)=>typeof setTimeout==='function'?setTimeout(f,ms):0
 const cles=i=>Object.keys(O.tailles).map(t9=>'oeuvre12_'+t9+'_'+nn(i)),oublier=i=>{for(const k of cles(i)){boites9.delete(k);teignable9?.delete?.(k);etude29.places.delete(k);photos.delete('meuble:'+k)}}
 for(let i=0;i<O.max;i++)for(const k of cles(i)){const G=nidGoods[k],t9=k[9];if(!G)continue;Object.defineProperty(G,'size',{get:()=>[O.large(i,t9),.12],configurable:true})}
 // ---- La grande image des murs ------------------------------------------------------------------------------------------------------------------------------
 // Deux, trois, quatre ou cinq cases de côté, selon le nombre de tableaux : peu nombreux, ils sont plus fins.
 const COTE=2048;let suite=0
 const preparer=()=>{
  if(!riche)return;const L=O.auMur();if(!L.length){for(const i of A.cases.keys()){delete peints9['oeuvre12-'+i];oublier(i)}A.cases.clear();return}
  const n=L.length<=4?2:L.length<=9?3:L.length<=16?4:5;if(n!==A.n){A.n=n;for(const i of A.cases.keys())delete peints9['oeuvre12-'+i];A.cases.clear()}
  for(const [i,c] of [...A.cases])if(!L.includes(i)||c.id!==O.de(i)?.id){A.cases.delete(i);delete peints9['oeuvre12-'+i];oublier(i)}
  const c=COTE/n,pris=new Set([...A.cases.values()].map(q=>q.p));for(const i of L)if(!A.cases.has(i)){let p=0;while(pris.has(p))p++;pris.add(p);const e=O.de(i),[w,h]=O.dimensions(e,c-16),x=(p%n)*c+8,y=Math.floor(p/n)*c+8;A.cases.set(i,{p,id:e.id,x,y,w,h,fait:false});peints9['oeuvre12-'+i]=[x,y,w,h];oublier(i)}
  if(!A.toile){A.toile=make('canvas');A.toile.width=A.toile.height=COTE;const g=A.toile.getContext('2d');g.fillStyle='#8d7a5e';g.fillRect(0,0,COTE,COTE);const t=A.texture=new T.CanvasTexture(A.toile);t.colorSpace=T.SRGBColorSpace;t.generateMipmaps=true;t.minFilter=T.LinearMipmapLinearFilter;t.anisotropy=min(8,R.capabilities.getMaxAnisotropy());A.u={...interieur.u,uTableaux:{value:t},uPretes:{value:new T.Vector3(1,0,0)}};A.matiere=matiereInterieure(A.u)}
  peindre()
 }
 // Une toile à la fois, entre deux images : on entre chez soi sans attendre. Une image qui ne revient pas laisse une toile bise, jamais un trou.
 const peindre=()=>{const moi=++suite,pas=async()=>{for(const [i,c] of A.cases){if(moi!==suite)return;if(c.fait)continue;c.fait=true;const k=await O.peindre(i,max(c.w,c.h));if(moi!==suite){c.fait=false;return}if(k&&A.cases.get(i)===c){const g=A.toile.getContext('2d');g.drawImage(k,c.x-6,c.y-6,c.w+12,c.h+12);g.drawImage(k,c.x,c.y,c.w,c.h);A.texture.needsUpdate=true;R.invalidate?.()}await new Promise(f=>plusTard(f,70))}};pas().catch(e=>console.error('galerie',e))}
 A.prete=()=>[...A.cases.values()].every(c=>c.fait)
 listeners.push((n,e)=>{if(n==='draw'&&A.texture){const ici=!!roomNow;if(ici)A.la=true;else if(A.la){A.la=false;A.texture.dispose()}}
  if(n==='oeuvres'&&riche){for(const [i,c] of [...A.cases])if(e?.i===i||!O.de(i)||c.id!==O.de(i).id)oublier(i);clearTimeout(A.tard);A.tard=plusTard(()=>{if(roomNow&&roomNow===nidR&&!A.occupe)nidBuild()},300)}})
 const habiller=g=>g.traverse(m=>{if(m.isMesh&&A.matiere&&m.material===interieur.matiere)m.material=A.matiere})
 // ---- Au-dessus de la cheminée --------------------------------------------------------------------------------------------------------------------------------
 // Posé sur le manteau, appuyé contre la hotte.
 const poserHonneur=()=>{
  if(A.honneur){const g=A.honneur;town.remove(g);g.traverse(m=>m.geometry?.dispose());A.honneur=null;if(home.hung)home.hung=home.hung.filter(q=>q!==g)}const i=O.expo.h,e=i>=0?O.de(i):null;if(!e||!builtTown||!home.foyer)return
  const r=O.ratio(e),[w,h]=r<1?[.70,.70/r]:r>1?[1.04,1.04/r]:[.80,.80],q=large9(O.cadre3(e)),g=group(town,home.x+home.foyer.x,1.668+q+h/2,home.z+home.d/2-.845),M=metier9();g.rotation.x=.135;O.forme(M,i,w,h,{cordon:0});M.build(g);g.userData={q:home.k,face:[0,1],honneur12:true};habiller(g);(home.hung??=[]).push(g);A.honneur=g;g.visible=roomNow===home;R.invalidate?.()
 }
 {const b0=nidBuild;nidBuild=function(){A.occupe=true;try{preparer();b0();for(const g of nidMeshes)if(mien(g.userData.nid?.k))habiller(g);if(nidR===home)poserHonneur()}finally{A.occupe=false}}}
 {const s0=stagePhoto;stagePhoto=(k,cle)=>{const r=s0(k,cle);if(k==='meuble'&&mien(cle)&&riche)later(()=>vignette(cle),40);return r}} // dans la réserve, la vraie toile remplace la forme
 const vignette=async cle=>{const c=photos.get('meuble:'+cle),i=+cle.slice(-2);if(!c?.getContext)return;const k=await O.encadree(i,170);if(!k)return;const g=c.getContext('2d'),q=min(190/k.width,190/k.height);g.clearRect(0,0,c.width,c.height);g.imageSmoothingQuality='high';g.drawImage(k,(c.width-k.width*q)/2,(c.height-k.height*q)/2,k.width*q,k.height*q)}
 // ---- Mettre au mur ---------------------------------------------------------------------------------------------------------------------------------------------
 const ouEst=i=>{const L=[];if(O.expo.h===i)L.push('h');for(const P of nidTous())for(const o of P||[])if(mien(o.k)&&+o.k.slice(-2)===i&&!L.includes(o.k[9]))L.push(o.k[9]);return L};A.ouEst=ouEst
 const ouvrir=()=>{const k=$('#kit');if(k&&!$('#menu').open)k.click();accueil.vue='tableaux';accueil.redire()}
 A.placer=id=>{A.vu=-1;A.attend=id||'';ouvrir()}
 A.accrocher=(i,ou)=>{
  if(!ou){A.vu=i;A.attend='';ouvrir();return true}
  if(!O.liste[i]||partie.courante==='visite')return false
  const chezMoi=roomNow&&(roomNow===nidR)&&!pastime&&(ou!=='h'||roomNow===home),poser=()=>{
   if(ou==='h'){O.honorer(i);const w=toWorld(home.x+1.5,home.z+home.d/2-3.1);Object.assign(a,{x:w.x,z:w.z,h:gateAngle+PI-.35});here=toTown(a.x,a.z);yaw=gateAngle-.30;pitch=.02;zoom=5.2;for(const l of a.legs){l.px=null;l.swing=null}say('Au-dessus de ta cheminée',2.4);tone(523,784,.3,'triangle',.06);return}
   const k='oeuvre12_'+ou+'_'+nn(i);nid.stock[k]=(nid.stock[k]||0)+1;const q=nidTake(k);if(q){nidStart(q);say('Fais-le glisser le long du mur',2.6)}else nidSave()} // sans place au mur, il attend dans la réserve du logis : rien ne se perd
  if(chezMoi){oldPause=false;if($('#menu').open)$('#menu').close();later(poser,60)}
  else if(roam.active&&(roomNow===home||etages.ouvert.includes(roomNow?.k))&&ou==='h'){oldPause=false;$('#menu').close();veil(()=>{etages.aller('logis');poser()})}
  else accueil.partir(()=>{const d=doors.find(o=>o.id==='logis');accueil.surPlace(d.x,d.z,atan2(-d.x,-(d.z-67))+PI);accueil.entrer('logis');later(poser,80)})
  return true}
 A.decrocher=i=>{let n=0;if(O.expo.h===i){O.honorer(-1);n++}for(const P of nidTous())for(let j=(P||[]).length-1;j>=0;j--)if(mien(P[j].k)&&+P[j].k.slice(-2)===i){P.splice(j,1);n++}for(const k of cles(i))if(nid.stock[k]){delete nid.stock[k];n++}if(n){nidSave();if(roomNow&&roomNow===nidR)nidBuild()}return n}
 // ---- Dans le film de sa propre ville ---------------------------------------------------------------------------------------------------------------------------
 if(typeof visite==='object')visite.etapes.push(()=>{
  if(!visite.soi)return [];const n=O.auMur().length;if(!n)return [];const d=u=>ease(clamp(u)),L=[]
  if(O.expo.h>=0&&O.de(O.expo.h)&&home.foyer){const x=home.x+home.foyer.x,z=home.z+home.d/2;L.push({titre:'Son portrait',sous:'Au-dessus de la cheminée',t:5.2,lieu:{salle:'logis',coin:true},oeil:u=>[x-mix(1.7,.5,d(u)),mix(1.55,1.95,d(u)),z-mix(4.4,2.7,d(u))],but:()=>[x,2.12,z-.7]})}
  const P=(nid.pose||[]).filter(o=>mien(o.k)&&O.de(+o.k.slice(-2))).sort((p,q)=>q.k[9].localeCompare(p.k[9]))[0];if(P){const nx=-sin(P.h),nz=-cos(P.h),X=home.x+P.x,W=home.z+P.z,tx=nz,tz=-nx;L.push({titre:'Peint par Maître Lucas',sous:n>1?n+' tableaux au mur':'Un tableau au mur',t:4.8,lieu:{salle:'logis',coin:true},oeil:u=>{const q=mix(3.2,2.0,d(u)),s=mix(.9,-.15,d(u));return [clamp(X+nx*q+tx*s,home.x-home.w/2+.4,home.x+home.w/2-.4),P.y,clamp(W+nz*q+tz*s,home.z-home.d/2+.4,home.z+home.d/2-.4)]},but:()=>[X,P.y,W]})}
  return L})
 // ---- La page « Tes tableaux » ------------------------------------------------------------------------------------------------------------------------------------
 // Un mur de galerie : étoffe rouge, cimaise dorée, chaque toile pendue à son clou. On en touche une : elle vient seule sous la lampe, avec tout ce que l'on peut en faire.
 if(dom&&riche&&typeof accueil==='object'){
  let ote=-1,choix=-1,grand=null,dit='';const mois=['janvier','février','mars','avril','mai','juin','juillet','août','septembre','octobre','novembre','décembre'],date=q=>{if(!q)return '';const d=new Date(q);return d.getDate()+' '+mois[d.getMonth()]},K=cadres12
  const revenir=o=>{A.vu=-1;ote=-1;dit='';o.bruit('retour');accueil.redire()}
  // Le même tableau, quand seul son cadre change : l'image reste, rien ne clignote.
  let montree='';const montrer=async(i,cadre)=>{const e=O.liste[i],cle=e.id+e.c+e.b;if(montree!==cle)A.blob=null;const c=await O.encadree(i,e.f==='paysage'?1200:1100);if(A.vu!==i||!cadre.isConnected)return;if(!c){cadre.replaceChildren(make('p','note12p','Cette image n’est pas revenue sur cet appareil.'));return}
   c.toBlob(b=>{if(A.vu!==i||!cadre.isConnected||!b)return;if(grand)URL.revokeObjectURL(grand);const im=make('img','');im.alt='Ton tableau';im.src=grand=URL.createObjectURL(b);A.blob=b;montree=cle;cadre.replaceChildren(im);cadre.classList.add('la12p')},'image/jpeg',.92)}
  // À qui le donner : ceux que l'on connaît, les plus proches d'abord. Maître Lucas en peint une copie : l'original reste ici.
  const offrir=(o,i)=>{if(typeof offerts12!=='object')return null;const {el2,bouton,bruit,rayon,coche}=o,e=O.liste[i],L=offerts12.connus().slice(0,12),q=e.o&&personne(e.o);if(q&&!L.includes(e.o))L[min(L.length,11)]=e.o;return rayon('L’offrir','',...L.map(id=>coche(bouton('puce',()=>{const deja=e.o===id;bruit(offerts12.offrir(i,deja?'':id)?deja?'choix':'destination':'refus');accueil.redire()},personne(id).name),e.o===id)),make('p','note12p',q?offerts12.recu(e.o)?'Ta copie est au mur, chez '+q.name+'.':'Une copie attend '+q.name+'. Passe lui dire bonjour.':L.length?'Maître Lucas en peindra une copie : celui-ci reste à toi.':roam.active?'Parle d’abord à quelqu’un, en ville.':'En ville, tu pourras le donner à ceux que tu connais.'))}
  const seul=(o,i)=>{
   const {el2,bouton,bruit,rayon,coche}=o,e=O.liste[i],L=ouEst(i),cadre=el2('div','tableau12p'),puce=(on,fn,nom)=>coche(bouton('puce',fn,nom),on);cadre.append(make('i','attend12p'));if(grand&&montree){const im=make('img','');im.alt='Ton tableau';im.src=grand;cadre.replaceChildren(im);cadre.classList.add('la12p')}montrer(i,cadre).catch(e=>console.error('galerie',e))
   const regle=(k,v)=>()=>{O.changer(i,{[k]:v});bruit('choix');accueil.redire()},garder=peintre12.fichiers?bouton('puce',async()=>{bruit('choix');if(!A.blob)return;dit=await peintre12.enregistrer({blob:A.blob,nom:e.n,maniere:e.m});accueil.redire()},'Garder sur mon appareil'):null
   const fiche=el2('div','fiche12p',el2('p','plaque12p',make('strong','',manieres12.liste[e.m].nom),make('span','',[e.l,date(e.q)].filter(Boolean).join(' · '))),
    O.abri(i)?null:make('p','note12p alerte12p','Cet appareil n’a plus de place : cette image s’effacera avec le jeu. Garde-la ailleurs, ou jettes-en une autre.'),
    rayon('L’accrocher chez toi','',puce(L.includes('h'),()=>{bruit('destination');A.accrocher(i,'h')},'Sur la cheminée'),...Object.entries(O.tailles).map(([k,t9])=>puce(L.includes(k),()=>{bruit('destination');A.accrocher(i,k)},t9.nom)),L.length?bouton('puce ote12p',()=>{A.decrocher(i);bruit('choix');accueil.redire()},'Le décrocher'):null),
    rayon('Son cadre','',...Object.entries(K.liste).map(([k,q])=>puce(e.c===k,regle('c',k),q.nom))),rayon('Son bandeau','',...Object.entries(K.bandeaux).map(([k,q])=>puce(e.b===k,regle('b',k),q.nom))),
    rayon('Le garder ailleurs','',garder,make('p','note12p',dit||(garder?'Une belle image de lui, dans son cadre.':peintre12.consigne()))),
    offrir(o,i),
    rayon('Le jeter','',bouton('puce ote12p'+(ote===i?' sur':''),()=>{if(ote!==i){ote=i;bruit('refus');accueil.redire();return}O.retirer(i);revenir(o)},ote===i?'Oui, le jeter pour de bon':'Le jeter'),ote===i?make('p','note12p',L.length?'Il quittera aussi tes murs.':'On ne pourra pas le reprendre.'):null))
   return el2('div','galerie12p seul12p',cadre,fiche)}
  const mur=o=>{
   const {el2,bouton,bruit}=o,visite9=partie.courante==='visite',n=O.nombre(),page9=el2('div','galerie12p'),attend=!visite9&&O.attente.length&&n>=O.max?O.attente.find(([e])=>e.id===A.attend)||O.attente[0]:null,peu=visite9?[]:O.fragiles()
   page9.append(make('p','note12p',visite9?'Tu es en visite : ton album t’attend chez toi.':attend?'Ton album est plein. Touche le tableau dont le nouveau prendra la place.':n?n+(n>1?' tableaux':' tableau')+' sur '+O.max+'. Touche une toile pour la voir de près.':'Ton mur est nu. Prends la pose : le tableau se peint sous tes yeux.'))
   if(peu.length)page9.append(make('p','note12p alerte12p',peu.length>1?'Cet appareil n’a plus de place : '+peu.length+' tableaux s’effaceront avec le jeu. Garde-les ailleurs, ou jettes-en d’autres.':'Cet appareil n’a plus de place : un tableau s’effacera avec le jeu. Garde-le ailleurs, ou jettes-en un autre.'))
   if(visite9)return page9;const g=el2('div','mur12p');for(let i=0;i<O.max;i++){const q=O.liste[i];if(!q){if(i<max(8,Math.ceil((n+1)/4)*4)&&i<O.max)g.append(make('div','vide12p',''));continue}
    const b=bouton('oeuvrette12p '+q.f+(choix===i?' choix12p':''),()=>{if(attend){if(choix!==i){choix=i;bruit('choix');accueil.redire();return}O.remplacer(i,attend[0].id);A.attend='';choix=-1;bruit('destination');accueil.redire();return}A.vu=i;ote=-1;dit='';montree='';bruit('ouvre');accueil.redire()});b.setAttribute('aria-label',(attend?'Prendre la place du tableau ':'Tableau ')+(i+1)+(q.l?', '+q.l:''));const s=make('span','');b.append(s,make('small','',choix===i&&attend?'Prendre sa place ?':ouEst(i).length?'Au mur':q.o&&typeof personne==='function'&&personne(q.o)?(typeof offerts12==='object'&&offerts12.recu(q.o)?'Chez ':'Pour ')+personne(q.o).name:q.l||'Tableau '+(i+1)));g.append(b);attente.push([i,s])}
   page9.append(g);avancer();return page9}
  accueil.vues.tableaux={titre:'Tes tableaux',
   corps(o){if(A.vu>=0&&(partie.courante==='visite'||!O.liste[A.vu]))A.vu=-1;return A.vu>=0?seul(o,A.vu):mur(o)},
   pied(o){const {bouton,bruit,el2}=o;if(A.vu>=0)return [bouton('large',()=>revenir(o),'Tous les tableaux')];const peut=peintre12.peut(),b=bouton('gold large',()=>{bruit('destination');oldPause=false;$('#menu').close();later(()=>peintre12.ouvrir(),30)},'Prendre la pose ici');b.disabled=!peut;return peut?[b]:[el2('p','note12p',peintre12.pourquoi())]}}
  // Les vignettes se peignent une par une, pendant qu'on regarde.
  const attente=[];let enRoute=false;const avancer=async()=>{if(enRoute)return;enRoute=true;try{while(attente.length){const [i,s]=attente.shift();await new Promise(f=>plusTard(f,16));if(!s.isConnected)continue;const c=await O.encadree(i,260);if(!s.isConnected)continue;if(!c){s.replaceChildren(make('i','perdue12p'));continue}const k=make('canvas');k.width=c.width;k.height=c.height;k.getContext('2d').drawImage(c,0,0);s.replaceChildren(k)}}catch(e){console.error('galerie',e)}finally{enRoute=false}}
  accueil.medailles.push(['tableaux','Tes tableaux']);peintre12.guetteurs?.add(()=>{if(accueil.ouvert&&accueil.vue==='tableaux'&&A.vu>=0)accueil.redire()})
 }
}
//@@ lucas.js
'use strict'
// Maître Lucas, peintre sur la Grande Place. Un béret trop grand, une moustache qui trempe dans le bleu, un parasol rayé, et un chevalet où sèche ton dernier tableau.
// Il propose ton portrait, ou une image de ce moment. Il ne fait jamais payer : il dit que le bleu est cher, mais que les chevaliers sont rares.
// Sa place, en coordonnées de la ville : lucas12.x, lucas12.z ; son coin tient dans un rond d'un mètre soixante, entre le registre et la ménagerie, à l'écart de la piste et des allées : il ne barre l'entrée d'aucune boutique.
const lucas12={x:-11.5,z:59.5,cap:-2.085,rayon:1.6,modele:null,toile:null,vu:0}
if(typeof auComptoir==='object')auComptoir.lucas='taverne' // de passage dans la ville : il loge à l'auberge, et peint aussi à la lanterne
{
 const L=lucas12,s=sin(L.cap),c=cos(L.cap),ici=(x,z)=>[L.x+c*x+s*z,L.z-s*x+c*z] // x à sa droite, -z devant lui
 L.modele={x:ici(0,-5.2)[0],z:ici(0,-5.2)[1],h:L.cap+PI} // là où il te fait poser : la fontaine juste derrière
 // ---- Ce qu'il tient ----------------------------------------------------------------------------------------------------------------------------------
 const bleu=0x2c5fc4,taches=[0xd8483c,0xf0b43c,0x3f8f4a,bleu,0xf6f0e2,0x7a3fa0]
 if(typeof outils==='object'){
  outils.palette12=(M,on)=>{on(2);M.at(-HX-.02,HY+.045,-.10,0,()=>{M.lathe(0,0,0,[[0,-.008],[.165,-.008],[.172,0],[.165,.008],[0,.008]],0xb07a45,3,28);M.box(.06,.004,.13,.12,.02,.08,0xb07a45,3,{ry:.4});for(let i=0;i<6;i++){const a=-1.9+i*.62;M.ball(.112*sin(a),.016,-.112*cos(a),.030,.014,.026,taches[i],0,10)}M.ball(.02,.013,.02,.045,.008,.035,0x6f8fd0,0,10)})}
  outils.pinceau12=(M,on)=>{on(3);M.cyl(HX,HY,-.10,.0085,.011,.36,0x8a4a22,3,9,{rx:PI/2-.10});M.cyl(HX,HY+.021,-.300,.013,.012,.05,0xd9a441,0,11,{rx:PI/2-.10});M.ball(HX,HY+.027,-.345,.017,.017,.036,bleu,0,10)}}
 // ---- Comment il travaille : il peint, il trempe, il recule d'une tête, un œil fermé et le pouce levé -------------------------------------------------------
 if(typeof metiers==='object')metiers.peint12=(Q,n,T9)=>{
  const u=cadence(T9,6.4),k=ease(clamp((u-.50)/.07))-ease(clamp((u-.62)/.07)),m=ease(clamp((u-.74)/.07))-ease(clamp((u-.95)/.05)),p=1-max(k,m),v=T9*5.4
  mainG(Q,-.20,.80+.01*sin(T9*1.7),-.24);Q.ogx=.14;Q.ogz=.10
  mainD(Q,mix(mix(.14+.085*sin(v*.5)*p,-.10,k),.20,m),mix(mix(1.03+.10*sin(v*.31)+.018*sin(v),.93,k),1.26,m),mix(mix(-.37-.02*sin(v),-.30,k),-.44,m));Q.odx=mix(mix(.25,-.55,k),1.2,m);coudes(Q,.75,-.5,.35)
  Q.urx=mix(-.05,.10,m);Q.ury=.06*p;Q.trx=mix(mix(-.02,-.24,k),.10,m);Q.try=mix(-.05,.10,m);Q.trz=.05+.13*m;Q.clin=max(Q.clin,.55*m);Q.sourcil=.25+.5*m;Q.bouche=.12*p*(.5+.5*sin(v*.23));Q.py=.004*sin(T9*2.1)}
 // ---- Lui -----------------------------------------------------------------------------------------------------------------------------------------------------
 // Ses boucles s'écrasent sous le béret : ce qui monterait au travers se tasse dessous, le reste déborde sur les oreilles.
 if(coupes.boucles)coupes.sousberet12=(M,o,c,y)=>{const a_lui=Object.hasOwn(M,'nappe'),n0=M.nappe,H=y+.115;M.nappe=function(f,...r){return n0.call(this,(u,v)=>{const p=f(u,v);if(p[1]>H){p[1]=H+(p[1]-H)*.2;const q=hypot(p[0],p[2]);if(q>.25){p[0]*=.25/q;p[2]*=.25/q}}return p},...r)};try{coupes.boucles(M,o,c,y)}finally{if(a_lui)M.nappe=n0;else delete M.nappe}}
 mises.lucas={taille:[1.05,1.0],port:{urx:-.03,trz:.05,sourcil:.3},spec:{style:coupes.boucles?'sousberet12':'boucles',hair:0x7a4a26,hat:null,beard:'crocs',beardColor:0x6a3e20,top:0xf4ead2,coupe:'sobre',c3:0xf4ead2,sleeves:0xf4ead2,manche:'revers',m2:0xe6d6b4,m3:0xe6d6b4,basque:'plis',b3:0xe6d6b4,low:0x3d4f73,trim:0xe6d6b4,col:'rabat',colC:0xffffff,belly:.03,belt:0x7a4a2c,held:['palette12','pinceau12'],nez:[.040,.038,.052],iris:0x3a6aa0,cils:true,bouche:{biais:1,w:.05}}}
 parures.lucas=(M,os)=>{
  os('tete') // le béret, large comme une galette, penché sur l'oreille ; il épouse le crâne comme les autres couvre-chefs
  const neuf=typeof peau19!=='undefined'&&peau19;if(neuf)minois19.beret(M,0x24468c,{av:37,co:31,ar:25,k:.026,cote:62,R:.415,tire:.070,bande:0x18305f,mou:.011})
  else{M.at(-.055,YT+.200,.015,0,()=>{matiere5(M,'feutre',4);M.nappe((u,v)=>{const h=u*tau,r=courbe7([[0,.262],[.22,.385],[.48,.372],[.78,.21],[1,0]])(v),y=courbe7([[0,-.045],[.2,.0],[.45,.055],[.78,.098],[1,.104]])(v)-.030*max(0,-sin(h))*(1-v);return [r*sin(h),y,-r*cos(h),.88+.12*v]},M.fin?36:14,M.fin?9:5,0x24468c,0,{tour:true,sens:-1,pole2:[0,1,0]});M.coupe();M.cyl(.0,.118,0,.010,.014,.042,0x24468c,9,6)},{rz:.27});M.lathe(0,YT+.128,0,[[.262,-.012],[.282,-.002],[.284,.026],[.268,.036]],0x18305f,9,16,{rz:.05});for(const f of [-1,1])M.ball(f*.176,YT-.052,-.232,.024,.021,.019,bleu,0,7)}
  // Un pinceau oublié sur l'oreille, encore jaune.
  if(M.fin){const P=neuf?[minois19.sur(124,17,.040),minois19.sur(88,15,.050),minois19.sur(56,13,.074)]:[[.262,YT+.075,.10],[.292,YT+.060,-.06],[.300,YT+.052,-.20]],[p,q]=[P[1],P[2]],e=V(q[0]-p[0],q[1]-p[1],q[2]-p[2]).normalize(),L=(k,r)=>[q[0]+e.x*k,q[1]+e.y*k,q[2]+e.z*k];tube5(M,P,()=>.0075,0x8a4a22,3,6);M.strand([L(-.004),L(.026)],()=>.0095,0xd9a441,0,7);M.strand([L(.024),L(.042),L(.066)],u=>.0105*(1-.8*u*u),0xf0b43c,0,7)}
  os('buste');M.lathe(0,0,0,[[.108,.985],[.158,1.005],[.150,1.062],[.098,1.082]],0xc23b2e,9,14,{sz:.93});M.ball(.03,1.0,-.165,.032,.030,.024,0xc23b2e,9,7);M.sheet([[.02,1.0,-.175],[.075,.90,-.205],[.015,.87,-.205]],0xc23b2e,9);M.sheet([[.03,1.0,-.172],[.0,.89,-.208],[-.045,.91,-.205]],0xa8302a,9)
  if(M.fin){const r=dice(23);for(let i=0;i<13;i++){const x=r(-.15,.15),y=r(.62,.92),k=r(.010,.024);M.ball(x,y,-.176-.030*cos(x*9)-.004,k*1.2,k,.006,taches[i%6],0,5)}}}
 lodge({id:'lucas',name:'Maître Lucas',job:'peintre',at:[L.x,L.z],turn:L.cap,do:'peint12',spec:{skin:skins[1],hair:hairs[1],style:'court',beard:'moustache',top:0xf4ead2,low:0x3d4f73,hat:'beret',hatColor:0x24468c,scarf:0xc23b2e,laugh:true},lines:['Ne bouge plus ! … Trop tard, tu as bougé.','J’ai du bleu dans la moustache ? C’est du ciel. Il en reste toujours un peu.','Un chevalier, un cadre, et plus personne ne t’oublie.']})
 // ---- Son coin d'atelier ------------------------------------------------------------------------------------------------------------------------------------------
 works.push(()=>{
  const g=L.coin=group(town,L.x,0,L.z),M=new Mason();g.rotation.y=L.cap;g.userData.q='coeur';const b=0xa9713f,b2=0x7a4a2c
  // Le chevalet : deux pieds devant, une béquille derrière, la tablette et ses pinces.
  const E=[-.34,-.94,.42] // à sa gauche, devant lui, tourné vers lui
  M.at(E[0],0,E[1],E[2],()=>{
   for(const f of [-1,1])M.strand([[f*.42,0,.12],[f*.22,.95,-.02],[f*.05,1.94,-.15]],()=>.021,b,3,10);M.strand([[0,0,-.62],[0,1.0,-.33],[0,1.86,-.15]],()=>.018,b2,3,9);M.box(0,.56,.06,.62,.035,.05,b,3);M.box(0,.735,.075,.70,.040,.115,b,3);M.box(0,.755,.128,.70,.022,.016,b2,3);M.box(0,1.90,-.115,.13,.07,.06,b2,3)
   for(let i=0;i<4;i++)M.cyl(-.22+i*.15,.770,.095,.007,.009,.15,[0xc23b2e,0x2c5fc4,0xf0b43c,0x3f8f4a][i],0,8,{rz:PI/2,ry:.1*i})
   M.box(0,1.27,-.062,.80,1.0,.026,0xd9c49a,3,{rx:-.10})}) // le châssis ; la toile elle-même est à part
  // Le tabouret aux pots, la caisse aux toiles roulées, deux petits paysages qui sèchent.
  M.at(.62,0,-.42,.3,()=>{M.lathe(0,.4775,0,[[0,0],[.182,0],[.197,.012],[.201,.028],[.194,.042],[.18,.047],[0,.045]],b,3,24);for(let i=0;i<3;i++){const h=i*2.1+.4;M.cyl(.13*sin(h),.24,.13*cos(h),.018,.022,.50,b2,3,9,{rx:-.10*cos(h),rz:.10*sin(h)})}
   for(const [x,z,q,k] of [[-.08,-.05,0xd8483c,1],[.07,-.08,bleu,1.1],[.02,.08,0xf0b43c,.9],[-.10,.07,0x3f8f4a,.8]]){M.lathe(x,.522,z,[[.040*k,0],[.048*k,.02],[.046*k,.085*k],[.050*k,.092*k],[.044*k,.094*k],[.042*k,.080*k]],0xe8dcc2,0,18);M.disc(x,.522+.080*k,z,.043*k,q,0,18);M.strand([[x+.046*k*sin(k*9),.522+.088*k,z+.046*k*cos(k*9)],[x+.052*k*sin(k*9),.522+.070*k,z+.052*k*cos(k*9)],[x+.050*k*sin(k*9),.522+.030*k,z+.050*k*cos(k*9)]],u=>.009*k*(1-.55*u),q,0,7)}
   M.lathe(.12,.522,.06,[[.034,0],[.042,.02],[.036,.12],[.042,.135],[.036,.136],[.031,.118],[0,.112]],0x9a6a3c,0,16);for(let i=0;i<4;i++)M.cyl(.12+.02*cos(i*1.7),.72,.06+.02*sin(i*1.7),.005,.007,.22,[b,b2,0xc23b2e,0x24468c][i],0,7,{rx:.12*cos(i*2.1),rz:.14*sin(i*2.1)})})
  M.at(.98,0,.28,-.4,()=>{M.box(0,.16,0,.52,.30,.34,b,11);for(const y of [.05,.27])M.box(0,y,-.176,.54,.035,.012,b2,3);M.box(0,.309,0,.45,.006,.27,0x24150c,0);for(const f of [-1,1]){M.box(f*.243,.316,0,.034,.020,.34,b2,3);M.box(0,.316,f*.153,.452,.020,.034,b2,3)}for(let i=0;i<5;i++)M.lathe(-.17+i*.085,.24+.03*(i%2),.02*(i%3),[[.030,0],[.030,.52],[.0245,.521],[.0225,.40],[.016,.40],[.0145,.515],[.010,.515],[.009,.40],[0,.40]],[0xf3e6c8,0xe6d2a4,0xf6eed8,0xead9b4,0xf3e6c8][i],9,14,{rx:[.05,-.06,.04,-.05,.03][i],rz:[.10,.04,-.02,-.05,-.11][i]})})
  const petite=(x,z,ry,w,h,C)=>M.at(x,0,z,ry,()=>M.at(0,h/2+.05,0,0,()=>{M.box(0,0,0,w,h,.02,0xf6ecd4,0);M.box(0,h*.22,-.012,w*.92,h*.46,.006,C[0],0);M.box(0,-h*.24,-.012,w*.92,h*.42,.006,C[1],0);M.ball(w*.20,h*.24,-.015,w*.09,w*.09,.005,C[2],0,8);for(let i=0;i<5;i++)M.ball(-w*.34+i*w*.15,-h*.03+.02*(i%2),-.017,w*.08,h*.09,.006,C[3],0,6);for(const s of [-1,1]){M.box(s*w*.5,0,-.006,.030,h+.05,.036,0xe0a03c,0);M.box(0,s*h*.5,-.006,w+.05,.030,.036,0xe0a03c,0)}},{rx:.20}))
  petite(-1.02,.10,.75,.40,.32,[0x8fc0ea,0x6fa04a,0xffe08a,0x3f7a44]);petite(-.86,.52,1.0,.30,.38,[0xf0a878,0x2f5f8f,0xffd070,0x24468c])
  // Le parasol : dix lés cousus, bombés, crème et bleu, un volant festonné, des baleines dessous ; un peu de travers.
  M.at(.52,0,.62,0,()=>{M.lathe(0,0,0,[[.21,0],[.205,.05],[.07,.085],[.045,.13]],0x8a8478,2,24);M.lathe(0,0,0,[[.030,.08],[.027,1.2],[.037,1.25],[.037,1.31],[.026,1.36],[.021,2.42]],b2,3,13)
   const n=10,R1=1.30,rim=u=>{const h=u*tau;return [R1*sin(h),2.05+.032*cos(h*n/2)**2,R1*cos(h)]},teintes=[0x2f5f9f,0xf4ead2],de=M.n;craft.cloth(M,(u,v)=>{const e=rim(u);return [e[0]*v,mix(2.50,e[1],v)+.085*sin(PI*v),e[2]*v]},{lanes:n,down:5,colors:teintes,sway:(u,v)=>.02*v*v});craft.valance(M,u=>rim(u),{lanes:n,colors:teintes,drop:.17,sway:.03});craft.translucide(M,de,.09)
   for(let i=0;i<n;i++){const e=rim(i/n);craft.rope(M,[0,2.27,0],[e[0]*.97,e[1]-.035,e[2]*.97],-.03,.011,b2,2)}M.ball(0,2.56,0,.042,.055,.042,0xe0a03c,0,13)},{rz:.07,rx:-.05})
  const r=dice(9);for(let i=0;i<12;i++){const a=r(0,tau),d=r(.35,1.2);M.disc(d*sin(a)-.2,.011+.0006*i,d*cos(a)-.45,r(.018,.055),taches[i%6],0,13)} // des gouttes sur le pavé
  M.build(g)
  // La toile en cours : ton dernier tableau, ou une esquisse de la place.
  if(typeof document.createElement==='function'&&!R.software){
   const k=make('canvas');k.width=192;k.height=240;const q=k.getContext('2d');if(q?.fillRect){esquisse(q);const t9=new T.CanvasTexture(k);t9.colorSpace=T.SRGBColorSpace;const G=new T.PlaneGeometry(.76,.95),m=L.toile=new T.Mesh(G,new T.MeshLambertMaterial({map:t9})),e=new T.Object3D();e.position.set(E[0],0,E[1]);e.rotation.y=E[2];e.updateMatrix();const h=new T.Object3D();h.position.set(0,1.27,-.047);h.rotation.x=-.10;h.updateMatrix();m.applyMatrix4(h.matrix.premultiply(e.matrix));m.receiveShadow=true;g.add(m);L.dessin=k;L.texture=t9}}
  const o=(x,z,r9)=>{const [X,Z]=ici(x,z);post(X,Z,r9)};o(E[0],E[1]-.10,.40);o(.62,-.42,.24);o(1.0,.28,.32);o(-.95,.30,.26);auvents.push({x:ici(.52,.62)[0],z:ici(.52,.62)[1],c:1,s:0,w:1.2,d:1.2,y0:1.9,y1:2.7})
 })
 function esquisse(q){ // la place en quelques aplats : le ciel, deux tours, l'hôtel de ville, la fontaine
  const W=192,H=240,f=(c,...p)=>{q.fillStyle=c;q.beginPath();p.forEach(([x,y],i)=>i?q.lineTo(x,y):q.moveTo(x,y));q.fill()};q.fillStyle='#f3e8cf';q.fillRect(0,0,W,H);const r=dice(5);for(let i=0;i<70;i++){q.fillStyle=['#8fbfe6','#a8cdea','#cfe2ee','#7fb2e0'][i%4];q.fillRect(r(-10,W),r(4,120),r(18,46),r(5,11))}
  f('#d9c49a',[24,150],[24,84],[50,84],[50,150]);f('#3f6aa8',[20,86],[37,44],[54,86]);f('#e2cda2',[66,158],[66,96],[150,96],[150,158]);f('#4a76b4',[60,98],[78,72],[138,72],[156,98]);f('#c8553d',[150,152],[150,108],[184,108],[184,152]);f('#8f3a2a',[146,110],[167,84],[188,110]);for(let i=0;i<5;i++)f('#4a3a30',[74+i*15,112],[80+i*15,112],[80+i*15,128],[74+i*15,128])
  for(let i=0;i<60;i++){q.fillStyle=['#d8b684','#c9a06a','#e6cda0','#b98d5a'][i%4];q.fillRect(r(-10,W),r(156,H),r(16,40),r(4,9))}f('#8fa7b8',[52,206],[62,190],[132,190],[142,206],[130,218],[64,218]);f('#cfe6f2',[62,200],[132,200],[126,192],[68,192]);f('#e8eef2',[92,194],[96,164],[100,164],[104,194])}
 // Il finit toujours par peindre ce que tu as aimé : ton dernier tableau vient sur son chevalet.
 let montre='';const accorder=async()=>{if(!L.dessin||partie.courante==='visite'||!manieres12.pret)return;let i=-1,q=0;oeuvres12.liste.forEach((e,j)=>{if(e&&e.q>q){q=e.q;i=j}});const e=i>=0?oeuvres12.liste[i]:null,cle=e?e.id:'';if(cle===montre)return;montre=cle;const g=L.dessin.getContext('2d');if(!e){esquisse(g);L.texture.needsUpdate=true;return}const k=await oeuvres12.peindre(i,320);if(!k||montre!==cle)return;const r=max(192/k.width,240/k.height);g.fillStyle='#f3e8cf';g.fillRect(0,0,192,240);g.drawImage(k,(192-k.width*r)/2,(240-k.height*r)/2,k.width*r,k.height*r);L.texture.needsUpdate=true;R.invalidate?.()}
 listeners.push((n,e)=>{if(n==='oeuvres'&&roam.active||n==='town'&&e.open)later(()=>accorder().catch(()=>{}),n==='town'?2600:500)})
 // ---- Ce qu'il dit -----------------------------------------------------------------------------------------------------------------------------------------------------
 const jour=()=>{const h=new Date().getHours();return h<6||h>21?'nuit':h<10?'matin':h>17?'soir':'jour'},mots={
  bienvenue:'Ne bouge plus ! … Trop tard, tu as bougé. Je suis Lucas. Maître Lucas, les jours de grand bleu. Approche : je peins les chevaliers, et je ne fais pas payer. Le bleu est cher, mais les chevaliers sont rares.',
  jour:['Cette lumière ! Elle ne durera pas. Toi non plus, si tu gigotes. Une image de ce moment ?','J’ai du bleu dans la moustache ? C’est du ciel. Il en reste toujours un peu.','Au théâtre du visage, le heaume est un rideau. Lève-le, pour voir.','Le roi voulait un portrait flatteur. J’ai peint son cheval. Il était ravi. Le cheval aussi.','Tiens-toi comme si personne ne te regardait. Moi, je te regarde.','Un tableau, c’est un duel : on avance, on recule, et il ne faut jamais frapper deux fois au même endroit.','Ton compagnon pose mieux que toi. Ne lui dis pas.'],
  matin:['Le matin, tout est à l’eau. Même l’huile. Une image de ce moment ?','Regarde les toits : du rose, et personne n’est levé pour le voir. Sauf toi, moi et le boulanger.'],
  soir:['L’heure dorée ! Vite, mets-toi là. Même un âne aurait l’air d’un prince.','Le soir allonge les ombres et raccourcit les discours. Ton portrait ?'],
  nuit:['La nuit, je peins au bruit. C’est pour ça que mes hiboux sont si ressemblants.','Une bougie, un visage, le noir autour : il ne faut rien de plus.'],
  neige:['La neige : du blanc sur du blanc. Mon tableau le moins cher. Mets-toi devant, qu’on voie quelque chose.','J’ai les doigts gelés. Mes traits tremblent. Les critiques vont adorer.'],
  nu:['Ta cheminée est toute nue. Je dis ça, je ne dis rien.','J’ai rêvé d’un mur vide. Je me suis réveillé en sueur. C’était le tien ?'],
  riche:n=>n+' tableaux ! Bientôt, il faudra une maison pour tes murs.',
  fini:['Regarde-moi ça. On dirait toi, en plus calme.','Hm. … Hm ! Je signe où ? Non : signe, toi.','Voilà. Dans cent ans, un enfant demandera qui c’était.','Je n’ai rien inventé. Un peu le menton. Rien d’autre.'],
  presque:['Tu t’en vas ? Bon. Je finirai de mémoire. J’ai une très mauvaise mémoire.']},tire=L9=>{let i;do i=Math.floor(Math.random()*L9.length);while(L9.length>1&&L9[i]===L.dit);return L.dit=L9[i]}
 let causer=null
 const quoiDire=()=>{
  if(!keep.get('lucas12',0)){keep.set('lucas12',1);return mots.bienvenue}const n=oeuvres12.nombre(),r=Math.random();if(n&&!oeuvres12.auMur().length&&r<.35)return tire(mots.nu);if(n>8&&r<.12)return mots.riche(n)
  if(typeof saisons12==='object'&&saisons12.air?.sol>.4&&r<.55)return tire(mots.neige);const h=jour();return tire(h!=='jour'&&r<.6?mots[h]:mots.jour)}
 const lieuLibre=()=>{const m=L.modele,p=settle({x:m.x,z:m.z},.45);return hypot(p.x-m.x,p.z-m.z)<.9?{...p,h:m.h}:null}
 L.poser=()=>{ // il te place, et te regarde
  const go=()=>{const m=lieuLibre();if(m){accueil.surPlace(m.x,m.z,m.h);for(const n of folk)if(n.id!=='lucas'&&hypot(n.x-m.x,n.z-m.z)<1.3&&!n.fixe){n.x+=1.8;n.z+=1.2}}if(peintre12.ouvrir({pose:'fiere',voile:true})){const S=peintre12.actif;S.lucas=true;if(m){const h=gateAngle+m.h+PI;Object.assign(S.but,{h,d:3.9,f:40,p:.05,x:0,y:.05});Object.assign(S.cam,S.but);peintre12.changer('pose','fiere')}}};veil(go)}
 // Quand il parle, on le voit : l'œil tourne autour de lui jusqu'à trouver son visage de trois quarts et, si l'on peut, ce qu'il est en train de peindre ; jamais ton dos, ni le dos de sa toile.
 const surPlace=(u,v)=>ici(u,-v) // u : à sa droite ; v : devant lui
 L.cadrer=()=>{
  if(!speech||!roam.active||roomNow)return null;const X=here.x-L.x,Z=here.z-L.z,ju=X*c-Z*s,jv=-X*s-Z*c,g=clamp(atan2(ju,jv),-1.1,1.1),debout=camera.aspect<.8,D=debout?3.5:2.9,K=[-.34,.94],N9=[sin(.42),-cos(.42)];let mieux=-99,pris=0,toile=0
  for(let i=-26;i<=26;i++){const h=i*.1,C=[D*sin(h),D*cos(h)],e=angleDiff(h,g),w=hypot(C[0]-K[0],C[1]-K[1]),vue=((C[0]-K[0])*N9[0]+(C[1]-K[1])*N9[1])/w,q=clamp((K[0]*C[0]+K[1]*C[1])/D/D),cache=hypot(C[0]*q-K[0],C[1]*q-K[1])<.62&&q>.02;let S=1.35*cos(e)-(abs(e)<.2?.12:0)+.95*max(0,vue)-(cache?2.2:0)
   for(let k=3;k<=9;k++){const [x,z]=surPlace(C[0]*k/9,C[1]*k/9);if(!clearView(x,z,a.floor+1.55,.05)&&hypot(C[0]*k/9-K[0],C[1]*k/9-K[1])>.7){S-=.9;break}}
   const m=clamp((ju*C[0]+jv*C[1])/D/D);if(hypot(C[0]*m-ju,C[1]*m-jv)<.75&&m>.12&&hypot(C[0]-ju,C[1]-jv)>2.05)S-=2;if(S>mieux){mieux=S;pris=h;toile=vue}}
  const haut=debout&&$('#talk').getBoundingClientRect?.().top||innerHeight;const V9=toile>.25&&!debout?[-.15,.36]:[-.03,.10],T9=surPlace(...V9),C9=surPlace(V9[0]+D*sin(pris),V9[1]+D*cos(pris)),p=toWorld(...T9),o=toWorld(...C9);speech.shot={yaw:atan2(o.x-p.x,o.z-p.z),zoom:D,pitch:.05,k:5,libre:true,x:p.x-a.x,z:p.z-a.z,y:debout?.02-2.8*clamp(.55-haut/innerHeight,0,.2):-.02};return {angle:pris,score:mieux,toile}}
 const dire=(texte,options,n)=>{if(n)n.auJoueur=.01;speak('Maître Lucas, peintre',texte,options,n);L.cadrer();if(n&&typeof babil7==='function')babil7(n,texte)}
 // Personne ne s'installe dans son coin : on le contourne, d'un pas de côté, sans s'en apercevoir.
 let d0=0;listeners.push(q=>{if(q!=='draw'||!roam.active||roomNow||hypot(here.x-L.x,here.z-L.z)>18)return;const d=clamp(t-d0,0,.05);d0=t;for(const n of folk){if(n.id==='lucas'||n.fixe||n.absent||n.hors11)continue;const x=n.x-L.x,z=n.z-L.z,q9=hypot(x,z);if(q9<L.rayon+.55&&q9>.05){const k=min(d*1.1,L.rayon+.55-q9)/q9;n.x+=x*k;n.z+=z*k}}})
 L.parler=n=>{
  const O=[['Mon portrait',()=>{hush();L.poser()}],['Ce moment',()=>{hush();if(peintre12.ouvrir())peintre12.actif.lucas=true}],...(partie.courante!=='visite'&&oeuvres12.nombre()?[['Mes tableaux',()=>{hush();galerie12.placer('')}]]:[]),...(causer?[['On cause ?',()=>causer(n)]]:[]),['Une autre fois',hush]]
  dire(quoiDire(),manieres12.pret&&!R.software?O:[['Une autre fois',hush]],n)}
 if(typeof cadre7==='function'){const c0=cadre7;cadre7=function(n){c0(n);if(n?.id==='lucas')L.cadrer()}} // quand on cause aussi : son visage et sa toile, pas ton dos
 {const t0=talk;causer=t0;talk=n=>{if(n?.id==='lucas'){if(n.cause&&typeof finit==='function')finit(n.cause);tone(170,150,.12,'triangle',.05);L.parler(n);return}t0(n)}}
 // Quand on repose ses pinceaux chez lui, il a toujours un mot.
 peintre12.suites?.push((quoi,S)=>{if(quoi==='image'&&S.oeuvre?.range)S.peintAvecLui=S.oeuvre.range.i;if(quoi!=='ferme'||!S.lucas)return;const i=S.peintAvecLui,n=folk.find(n=>n.id==='lucas');later(()=>{if(!roam.active||roomNow||speech||pastime||sheet||$('#menu').open||!n||hypot(n.x-here.x,n.z-here.z)>9)return;dire(tire(i===undefined?mots.presque:mots.fini),i>=0&&partie.courante!=='visite'?[['L’accrocher chez moi',()=>{hush();galerie12.accrocher(i)}],['Merci, Maître',hush]]:[['À bientôt',hush]],n)},500)})
}
// ---- Ce qu'il raconte, quand on ne lui demande pas un portrait (l'écriture est expliquée dans causeries.js) ----------------------------------------------------------
if(typeof textes7==='object'){
conges7.lucas=['Le soleil tourne. Je tourne avec.','File, tu me fais de l’ombre. … Non, reste. … Non, file.','J’ai un ciel qui sèche.']
cadeaux7.lucas=['Un coquillage plein de bleu','C’est le fond du pot. Il y a juste assez de ciel dedans, si tu le fais petit. Garde-le pour un jour gris.']
voix7.lucas=[215,1.15]
textes7.lucas=`
* [neuf] Tourne la tête. L’autre côté. … Bonjour, pardon. Je commence toujours par la lumière.
* [compagnon] {compagnon} tient la pose mieux que toi. Ne le prends pas mal.
* [cheval] Descends ou reste, mais décide-toi : un cheval, c’est deux fois plus de bleu.
* [gagne] Une victoire ? Ne souris pas si fort, je n’ai plus de blanc.
* [perdu] Une bosse ? Parfait. Une bosse, ça prend très bien la lumière.
* [matin] Le matin, tout le monde a un beau profil. À midi, c’est fini.
* [soir] Encore une heure de doré. Après, je ne réponds plus des visages.
* [nuit] À la lanterne, tout le monde a l’air important. Même mon tabouret.
* [n2] {nom} ! J’ai gardé un fond de bleu. Pour ton heaume, pas pour ma moustache.
* On cause ? Bien. Mais ne bouge pas en causant.
* Je mélange, je mélange. Un jour, je peindrai avec.
* Ce béret ? Il est grand, oui. Il fait de l’ombre à mes idées. Elles poussent mieux.
~ basile Les oiseaux de Basile m’ont pris deux pinceaux. Leur nid est superbe, remarque.
~ aubin Aubin annonce mes tableaux avant que je les finisse. Je cours après sa trompette.
~ odile Odile veut que je peigne des rayures droites. Sur un drap qui bouge ! Je l’admire beaucoup.
= Le bleu
? Pourquoi le bleu est-il si cher ?
Il vient d’une pierre, la pierre d’une montagne, et la montagne de très loin. Moi, je viens de l’auberge.
> Alors garde-le pour le ciel. #doux + | Le ciel en a déjà. Un heaume, lui, n’en reçoit qu’une fois.
> Peins en gris, c’est moins cher. #dur | J’ai essayé tout un hiver. Les gens me demandaient ce que j’avais perdu.
! Son bleu vient d’une pierre, au bout d’une très longue route.
? Et ta moustache, alors ?
Je me penche, elle trempe. En deux ans, j’ai perdu un ciel entier, comme ça.
> Tu pourrais la couper. #direct | Couper la… ? Assieds-toi. Non, toi, ça va. C’est moi qui dois m’asseoir.
> Elle te va bien, en bleu. + | C’est la première fois qu’on me le dit sans rire. … Tu ris un peu, là.
? [n2] Il t’en reste beaucoup ?
Un fond de pot. Je le garde pour le jour où tu verras quelque chose qui en vaut la peine.
> Je vais chercher ce jour-là. #patient + | Prends ton temps. J’ai mis un bouchon.
> Et si on l’ouvrait maintenant ? #curieux | *Il ouvre le pot, puis le referme.* Voilà. Tu as vu. Je ne peux pas faire mieux.
= Le portrait du roi
? Le roi t’a vraiment commandé un portrait ?
Commandé, oui. Il a payé le cheval. C’était juste : c’est le cheval qui était sur la toile.
> Et depuis, tu ne fais plus payer ? #curieux + | Depuis, je choisis qui je peins. Ça ne coûte rien, et ça vaut très cher.
> Tu aurais dû flatter le roi. #ruse | J’ai essayé. Le pinceau n’a pas voulu. C’est du poil d’âne, il a son caractère.
! Le roi lui a payé le portrait de son cheval. Depuis, il choisit qui il peint.
? De quoi vis-tu, alors ?
De soupe. Ondine m’en garde un bol, et je repeins l’enseigne de l’auberge.
> Elle est belle, cette enseigne. + | Elle grossit chaque hiver. Au printemps, il faudra élargir la rue.
> Et quand elle sera finie ? #direct | *Il pose son pinceau.* On ne dit pas ça à un peintre qui a faim.
= Bien poser
? Comment fait-on pour bien poser ?
On fait semblant de ne pas poser. C’est très difficile. Le mieux, c’est de penser à son dîner.
> Je penserai à mon dernier duel. #direct | Alors je peindrai des dents serrées. C’est vivant, remarque.
> Au pain de Jehanne ? + | Voilà ! Ne bouge plus ! … Trop tard. Mais c’était ça, exactement.
! Pour bien poser, il faut penser à son dîner.
? Et si je garde mon heaume ?
Alors je peins le reflet. Dans un beau heaume, il y a toute la place, et moi dedans, tout petit, avec mon béret.
> Tu te peins dans mon casque ? #curieux + | Chut. Personne n’a jamais regardé d’assez près. Toi, maintenant, tu regarderas.
> Je préfère qu’on me voie, moi. | Alors ôte-le. Un visage, ça ne se loue pas, ça se prête.
? [compagnon] Et {compagnon}, ça pose, un compagnon ?
Mieux que personne : ça ne sait pas que ça pose. Je commence par lui, et je t’ajoute après.
> C’est vexant. | Oui. Mais c’est ressemblant.
> Fais-le plus grand que moi. + | Avec plaisir. Je vais manquer de toile, pas d’idées.
= La toile retournée [n1]
? Et cette toile-là, tournée contre la caisse ?
Rien. Un portrait. Je ne l’ai pas fini. Elle a bougé.
> Qui ça, elle ? #curieux + | Quelqu’un qui partait. Elle a tourné la tête pour dire au revoir, et moi, je cherchais mon rouge.
> Je ne demande rien. #doux + | Merci. … C’est le rouge de son écharpe qui me manquait. Juste ce rouge-là.
! Un portrait attend dans son coin, tourné contre la caisse. Il lui manque un rouge.
? Ce rouge, tu l’as trouvé depuis ?
@doux Tu t’en souviens. … Odile m’en a montré trente et un. C’était le trente-deuxième.
Odile m’en a montré trente et un. C’était le trente-deuxième.
> On le reconnaîtra en le voyant. #patient + | C’est ce que je me dis tous les matins. Ça fait un beau métier, finalement.
> Finis-la avec un autre rouge. #direct | Ce serait quelqu’un d’autre, alors. Il y a déjà beaucoup de monde qui n’est pas elle.
? [n3] Et si elle revenait ?
Je lui dirais : ne bouge plus. Et cette fois, je serais prêt.
> Tu auras ton rouge. #doux + | *Il hoche la tête.* Et toi, tu tiendras la palette. J’ai confiance en toi. Pas en ma moustache.
> Et si elle bouge encore ? | Alors je peindrai le mouvement. J’ai eu le temps d’apprendre.
`
}
//@@ offerts.js
'use strict'
// Les tableaux offerts. On choisit une toile de l'album, on choisit quelqu'un : Maître Lucas en peint une copie, l'original reste dans l'album.
// Celui qui l'a reçue en parle la prochaine fois qu'on le croise, et l'accroche chez lui, sur un pan de mur libre que l'on cherche vraiment, poutres et étagères comprises.
// Un habitant n'a qu'un tableau de toi à la fois : le dernier offert. Rien de tout cela ne quitte l'appareil, et rien ne sert en duel.
//   offerts12.offrir(i, id)       promettre la i-ème image à quelqu'un ('' : se raviser)        offerts12.de(id)   son tableau, ou -1        offerts12.recu(id)   il l'a eu en main
//   offerts12.connus()            ceux à qui l'on peut donner, les plus proches d'abord
//   offerts12.mur(offerts12.relever(salle, formes), l, h)   le meilleur pan libre d'une salle, pour un cadre de l sur h
const offerts12={mots:{
 odile:'*Elle regarde la cape avant le visage.* Le tombé est juste. Qui a peint ça ? Je l’embauche.',
 aldric:'Que c’est beau, tout ce… *il cherche la couleur* …ce relief !',
 garin:'*Il décroche un marteau. Il accroche le tableau. Le marteau reste par terre.* Hm.',
 jehanne:'Ça ne casse pas, ça, au moins. *Elle le pose très haut quand même.*',
 milo:'C’EST TOI ! T’es chez moi ! T’es au mur ! *Il te montre à toi-même.*',
 isaure:'*Elle le tourne vers l’étagère, pour que les heaumes le voient.* Ils disent que le peintre a triché sur les reflets. Ils sont ravis.',
 aubin:'UN PORTR… *il se reprend* …un portrait. Je l’annoncerai à midi. Tout bas. Enfin, j’essaierai.',
 basile:'*Il le penche vers la cage.* Regarde qui est là. … Elle a cligné. Deux fois ! C’est immense.',
 garde1:'Un visage. Deux yeux. Conforme. *Elle le met droit. Elle recule. Elle le remet droit.*',
 garde2:'Comme ça, tu montes la garde à ma place. *Il a déjà l’air plus reposé.*',
 perrine:'OH ! *Elle le montre à toute la rue.* C’est à MOI qu’on l’a donné ! À MOI !',
 aubry:'Qu’est-ce que c’est be… *Il s’endort debout. Il sourit au tableau.*',
 colas:'Au-dessus des poireaux. C’est la meilleure place. Ils poussent mieux quand on les regarde.',
 thibaud:'*Il s’approche tout près. Il renifle la peinture.* Alors, dis-moi. Ça sent comment ?',
 martin:'Je le mets en face d’Orage. *Il réfléchit.* Il aime bien avoir quelqu’un à regarder de travers.',
 mahaut:'Il est magnif… a… a… *Elle éternue. Le tableau a tenu.*',
 florimond:'♪ Ô portrait, ô beau portr… ♪ Ça rime déjà ! Avec lui-même !',
 ysee:'Je l’accroche là où je me cogne, d’habitude. Comme ça, je te dirai bonjour.',
 tibere:'« Et l’on mit son portrait au mur, et le mur en fut content. » Voilà. C’est écrit, maintenant.',
 nine:'Je ne dirai à personne que c’est moi qui l’ai. *Elle ouvre déjà la fenêtre.*',
 bertrande:'Enfin quelque chose de sec. *Elle l’accroche loin des seaux.*',
 anselme:'Quelle allure ! On dirait moi. *Il compte sur ses doigts.* Il y a soixante ans. Ou soixante-dix.',
 clarisse:'*Elle mesure le cadre, de chaque côté.* Égal. Je l’accepte. Cela n’influencera pas mes arbitrages.',
 lison:'Moustique veut dormir dessous. *Moustique dort déjà dessus.*',
 guilhem:'Je ne le vendrai jamais ! … Même si on m’en offre trente. *Il attend. Personne n’offre trente.*',
 pernelle:'*Elle l’accroche. Elle penche la tête. Elle penche le tableau.* Là. Maintenant, il est droit.',
 safiya:'Un visage que l’on connaît, sur un mur que l’on aime. C’est comme ça qu’un pays commence.',
 goulven:'Hmpf. *Il ôte un filet du mur. Il met le tableau à la place.* … Hmpf.',
 rozenn:'QUELLE ALLURE ! YANN ! VIENS VOIR ! *Au large, un bateau change de cap.*',
 yann:'*Il le tient du bout des doigts, loin de tout.* J’ai peur de respirer dessus. Pardon. Merci.',
 maelle:'Au-dessus de ma couchette ! *Elle le suspend à un bout. Il tangue.* Ah. Là, il est bien.',
 brune:'La garde est un peu basse. … *Elle l’accroche en face de la porte.* Ça fera réfléchir les élèves.',
 ondine:'Au-dessus du comptoir ! Comme ça, quelqu’un surveille la caisse. *Elle lui sert un verre.*',
 groslouis:'*Il le garde contre lui un long moment. On ne voit plus que le cadre.* … Je vais le mettre très haut. Là où je ne peux pas le casser.',
 sibylle:'Théophraste, salue. *Le crocodile ne bouge pas.* Il est bouleversé.'},
 vus:{},poses:[]}
{
 const X=offerts12,O=oeuvres12,A=galerie12,riche=!R.software&&manieres12.pret&&typeof document.createElement==='function'&&typeof Image==='function'
 X.vus=(v=>v&&typeof v==='object'?Object.fromEntries(Object.entries(v).filter(([k,s])=>X.mots[k]&&typeof s==='string'&&s.length<20)):{})(keep.get('offerts12',null))
 partie.volet('offerts12',v=>{X.vus=v&&typeof v==='object'?{...v}:{}})
 X.de=id=>partie.courante==='visite'?-1:O.liste.findIndex(e=>e?.o===id)
 X.connus=()=>typeof souvenirs7!=='object'?[]:Object.keys(X.mots).filter(id=>(souvenirs7.g[id]?.n||0)+(souvenirs7.g[id]?.a||0)>0&&personne(id)).sort((p,q)=>(souvenirs7.g[q]?.a||0)-(souvenirs7.g[p]?.a||0))
 X.recu=id=>{const i=X.de(id);return i>=0&&X.vus[id]===O.liste[i].id}
 // Tant qu'il ne l'a pas eu en main, on peut se raviser ; ensuite, ce qui est donné est donné.
 X.offrir=(i,id)=>{if(id?!X.mots[id]:X.recu(O.liste[i]?.o))return false;if(!O.offrir(i,id))return false;if(id){delete X.vus[id];keep.set('offerts12',X.vus)}return true}
 // ---- Ce qu'il en dit, une fois ---------------------------------------------------------------------------------------------------------------------
 {const t0=talk;talk=n=>{const i=n?X.de(n.id):-1,e=i>=0?O.liste[i]:null;if(!e||X.vus[n.id]===e.id||typeof dit7!=='function'||typeof service7==='function'&&service7(n))return t0(n)
  X.vus[n.id]=e.id;keep.set('offerts12',X.vus);if(n.cause&&typeof finit==='function')finit(n.cause);n.sourire=2.6;n.hop=.6;if(typeof courrier12==='object')courrier12.aimer?.(n.id,2);tone(392,523,.16,'triangle',.05);dit7(n,X.mots[n.id],[['C’est de bon cœur',()=>t0(n)],['À bientôt',hush]]);X.accrocheur=n.id}}
 // ---- Un pan de mur libre ------------------------------------------------------------------------------------------------------------------------------
 // Chaque facette de la salle, vue depuis chaque mur : ce qui dépasse à peine (une poutre, un lambris) porte le cadre ; ce qui dépasse plus, ou ce qui se tient devant, chasse le tableau.
 // Le relevé se fait une fois par salle ; on y cherche ensuite autant de places que l'on veut. Repère de chaque mur : s le long du mur depuis son milieu, e l'épaisseur en avant du mur.
 const pans=r=>[[r.w,(s,e)=>[r.x+s,r.z+r.d/2-e],0,[0,1]],[r.d,(s,e)=>[r.x+r.w/2-e,r.z+s],PI/2,[1,0]],[r.d,(s,e)=>[r.x-r.w/2+e,r.z+s],-PI/2,[-1,0]]]
 X.relever=(r,formes)=>{
  const v=V(),K=new T.Matrix4(),A9=new T.Matrix4(),W=r.w/2,D=r.d/2,B=[[],[],[]],note=(k,s0,s1,y0,y1,e0,e1)=>{if(e0<.62&&e1>-.02)B[k].push(s0,s1,y0,y1,e0,e1)};town.updateWorldMatrix?.(true,false);A9.copy(town.matrixWorld).invert()
  for(const m of formes){
   const g=m.geometry,P=g?.attributes?.position;if(!P)continue;m.updateMatrixWorld?.(true);K.multiplyMatrices(A9,m.matrixWorld);const n=P.count,I=g.index,N=I?I.count:n,x=new Float32Array(n),y=new Float32Array(n),z=new Float32Array(n)
   for(let i=0;i<n;i++){v.fromBufferAttribute(P,i).applyMatrix4(K);x[i]=v.x-r.x;y[i]=v.y;z[i]=v.z-r.z}
   for(let i=0;i<N;i+=3){const a9=I?I.getX(i):i,b9=I?I.getX(i+1):i+1,c9=I?I.getX(i+2):i+2,y0=min(y[a9],y[b9],y[c9]),y1=max(y[a9],y[b9],y[c9]);if(y1<.9||y0>3.1)continue
    const x0=min(x[a9],x[b9],x[c9]),x1=max(x[a9],x[b9],x[c9]),z0=min(z[a9],z[b9],z[c9]),z1=max(z[a9],z[b9],z[c9]);note(0,x0,x1,y0,y1,D-z1,D-z0);note(1,z0,z1,y0,y1,W-x1,W-x0);note(2,z0,z1,y0,y1,x0+W,x1+W)}}
  return {r,B:B.map(L=>Float32Array.from(L))}}
 X.mur=({r,B},l,h,pris=[],creux=.17)=>{ // creux : ce qui peut dépasser du mur et porter le cadre ; une bibliothèque, s'il n'y a rien d'autre
  let best=null;const L=pans(r)
  for(const [k,[len]] of L.entries()){
   const F=B[k],n=F.length,gene=[],porte=[];for(let i=0;i<n;i+=6)(F[i+4]<creux-.02&&F[i+5]<=creux?porte:gene).push(i);const touche=(i,a0,a1,b0,b1)=>F[i+1]>a0&&F[i]<a1&&F[i+3]>b0&&F[i+2]<b1
   for(const y of [1.74,1.62,1.88,2.02])for(let s=0;s<=len/2-l/2-.16;s+=.11)for(const q of s?[-s,s]:[0]){
    const base=abs(q)*.22+abs(y-1.74)*1.1+(k?.35:0);if(best&&base>=best.note)continue
    const a0=q-l/2-.05,a1=q+l/2+.05,b0=y-h/2-.05,b1=y+h/2+.05+.16*l;if(pris.some(p=>p.k===k&&p.s+p.l/2>a0&&p.s-p.l/2<a1&&p.y+p.h/2>b0&&p.y-p.h/2<b1)||gene.some(i=>touche(i,a0,a1,b0,b1)))continue
    let relief=0;for(const i of porte)if(F[i+5]>relief&&touche(i,a0,a1,b0,b1))relief=F[i+5];const note=base+relief*2;if(!best||note<best.note)best={k,s:q,y,l,h,relief,note}}}
  if(!best)return null;const [,ou,ry,face]=L[best.k],[x,z]=ou(best.s,best.relief+.004);return {...best,x,z,ry,face}}
 // ---- Chez lui --------------------------------------------------------------------------------------------------------------------------------------------
 // Une seule petite image pour toute la salle, partagée en quatre ; elle se peint quand on entre et se rend quand on sort.
 let toile=null;const rendre=()=>{if(!toile)return;const q=toile;toile=null;if(q.r.hung)q.r.hung=q.r.hung.filter(g=>!X.poses.includes(g));for(const g of X.poses){g.parent?.remove(g);g.traverse(m=>m.geometry?.dispose?.())}X.poses=[];for(const k of q.noms)delete peints9[k];q.t.dispose();q.m.dispose()}
 X.garnir=(r,gens,formes)=>{
  rendre();if(!riche||partie.courante==='visite')return 0;const L=gens.filter(X.recu).map(id=>[id,X.de(id)]).slice(0,4);if(!L.length)return 0
  const COTE=1024,k9=make('canvas');k9.width=k9.height=COTE;const g9c=k9.getContext('2d');g9c.fillStyle='#8d7a5e';g9c.fillRect(0,0,COTE,COTE);const t9=new T.CanvasTexture(k9);t9.colorSpace=T.SRGBColorSpace;t9.generateMipmaps=true;t9.minFilter=T.LinearMipmapLinearFilter;t9.anisotropy=min(8,R.capabilities.getMaxAnisotropy())
  const moi=toile={r,t:t9,noms:[],m:matiereInterieure({...interieur.u,uTableaux:{value:t9},uPretes:{value:new T.Vector3(1,0,0)}})},murs=X.relever(r,formes),pris=[],aPeindre=[];let n=0
  for(const [id,i] of L){const e=O.de(i),ra=O.ratio(e),style=O.cadre3(e),bord=large9(style)
   for(const [K,creux] of [[.78,.17],[.62,.17],[.48,.17],[.70,.41],[.52,.41]]){const l=ra<1?K*ra:K,h=ra<1?K:K/ra,q=X.mur(murs,l+2*bord,h+2*bord,pris,creux);if(!q)continue
    const c=COTE/2,X0=(n%2)*c,Y0=(n>>1)*c,[w9,h9]=O.dimensions(e,c-12),nom='offert12-'+n;peints9[nom]=[(X0+6)*2,(Y0+6)*2,w9*2,h9*2];moi.noms.push(nom)
    const g=group(town,q.x,q.y,q.z),M=metier9();g.rotation.y=q.ry;tableau9(M,nom,l,h,style,{coins:false,cordon:.16,penche:.03,c:0xa83a34,plaque:null});M.build(g);g.traverse(m=>{if(m.isMesh&&m.material===interieur.matiere)m.material=moi.m});g.userData={q:r.k,face:q.face,offert12:id};(r.hung??=[]).push(g);X.poses.push(g);pris.push(q);aPeindre.push([i,X0+6,Y0+6,w9,h9]);n++;break}}
  (async()=>{for(const [i,x,y,w,h] of aPeindre){const c=await O.peindre(i,max(w,h));if(toile!==moi)return;if(c){g9c.drawImage(c,x-5,y-5,w+10,h+10);g9c.drawImage(c,x,y,w,h);t9.needsUpdate=true;R.invalidate?.()}}})().catch(e=>console.error('offerts',e))
  return n}
 // Ceux qui vivent au-dessus de leur comptoir : la salle existe déjà, le tableau s'y accroche quand on entre.
 const maillesDe=L=>L.flatMap(o=>{const M=[];o.traverse?.(m=>{if(m.isMesh)M.push(m)});return M});
 const ici=()=>{const k=roomNow?.k,chez=k==='chez',gens=!k?[]:chez?foyers[chez7.k]?.gens||[]:typeof auComptoir==='object'?Object.keys(auComptoir).filter(id=>auComptoir[id]===k):[];if(gens.length)try{X.garnir(roomNow,gens,maillesDe(chez?chez7.objets:town.children.filter(o=>o.userData.q===k)))}catch(x){console.error('offerts',x)}return gens}
 listeners.push((n,e)=>{if(n==='room'&&roomNow?.k===e?.k&&e.k!=='chez')ici()
  if(n!=='draw')return;if(toile&&!veiled&&roomNow!==toile.r)rendre()
  if(X.accrocheur&&!speech){const id=X.accrocheur;X.accrocheur='';if(roomNow&&foyerDe(id)===(roomNow.k==='chez'?chez7.k:roomNow.k)){ici();foley(420,260,.10,.05)}}}) // on le lui donne chez lui : le temps de se dire au revoir, il est au mur
 {const b0=batir7;batir7=function(k){const r=b0(k);try{X.garnir(r,foyers[k].gens,maillesDe(chez7.objets))}catch(e){console.error('offerts',e)}return r}
  const d0=defait7;defait7=function(){rendre();return d0()}}
}
//@@ relance.js
'use strict'
// Relance. L'appareil peut reprendre la carte graphique au jeu : on passe dans une autre application, la mémoire manque. Au retour, tout ce qui ne vivait que dans la carte
// a disparu : les grains du bois, des murs et des sols (planches.js), les reflets, la rue vue par la porte. Sans rien faire, la ville revient noire.
// three.js renvoie de lui-même ce qu'il a gardé ; ici, on refait le reste sous le voile, et le duel attend, en pause.
// Si la carte ne revient pas, un bouton relance le jeu : la partie est enregistrée au fur et à mesure.
const relance13={perdue:false,fois:0,at:0,vu:0}
if(!R.software&&typeof C.addEventListener==='function'&&typeof document.createElement==='function'){
 const Q=relance13,voile=$('#veil');let mot=null
 const dire=(texte,secours)=>{
  mot?.remove();mot=null;if(!texte)return
  mot=document.createElement('div');mot.className='relance13';mot.setAttribute('role','status');const p=document.createElement('p');p.textContent=texte;mot.append(p)
  if(secours){const b=document.createElement('button');b.type='button';b.textContent='Relancer le jeu';b.onclick=()=>{b.disabled=true;location.reload()};mot.append(b)}
  ;($('#menu')?.open?$('#menu'):document.body).append(mot)
 }
 const patience=()=>{ // toujours perdue, et on nous regarde : au bout de sept secondes, on propose de relancer
  if(!Q.perdue)return;if(document.hidden)Q.vu=performance.now();else if(performance.now()-max(Q.at,Q.vu)>7e3){dire('L’image s’est arrêtée. Ta partie est gardée.',true);return}
  setTimeout(patience,500)}
 C.addEventListener('webglcontextlost',()=>{Q.perdue=true;Q.fois++;Q.at=Q.vu=performance.now();blurGame();if(coulisses.pret){veiled=true;voile?.classList.add('on');dire('Le décor revient…')}setTimeout(patience,500)})
 // Le reflet de l'arène sur les casques se prend dans l'arène, même quand on est en ville.
 const refleter=()=>{if(!miroir.target)return;const v=land.visible,w=town.visible;land.visible=true;town.visible=false;try{reflect(true)}finally{land.visible=v;town.visible=w}} // la ville n'y est pas : elle ne se voit pas de l'arène, et un seul point sans valeur y noircirait tout un reflet
 C.addEventListener('webglcontextrestored',()=>{
  Q.perdue=false;if(typeof aisance!=='object')return;aisance.oublier?.()
  if(typeof echoes==='object'){echoes.face=-1;echoes.spot=null;if(soils.uniforms)soils.uniforms.uClear.value=0} // les flaques
  if(typeof rue8==='object')rue8.lieu='' // la rue par la porte
  if(typeof pace==='object')pace.last=0
  let grains=false;planches.relire().then(()=>{grains=true},()=>{grains=true})
  if(!coulisses.pret){miroir.face=0;return} // encore derrière le rideau : le démarrage prépare tout lui-même
  const de=performance.now();let vus=false;aisance.voile=true;aisance.recense()
  const suite=()=>{
   if(Q.perdue)return
   const tard=performance.now()-de>12e3;if(!tard&&aisance.file.length)aisance.pendant()
   if(!tard&&(!grains||aisance.file.length)){setTimeout(suite,aisance.attend?30:8);return}
   if(!vus){vus=true;try{refleter()}catch(e){console.error('relance',e)}setTimeout(suite,20);return}
   aisance.voile=aisance.noir=false;dire('');draw();draw();setTimeout(()=>{if(!Q.perdue){voile?.classList.remove('on');veiled=false}},60)
  }
  setTimeout(suite,30)
 })
}
//@@ reserves.js
'use strict'
// On entre dans les deux magasins du môle, et l'on monte au grenier. La barre se lève, la chaîne se décroche ; on passe la vraie porte, on fait un pas, et la marche continue dans une
// pièce qui reprend, forme pour forme, ce que l'on voyait de la rue (magasins.js). L'escalier se monte marche après marche ; à mi-hauteur, un clin d'œil, et le grenier (greniers.js)
// paraît autour du chevalier sans que ni la vue ni le pas ne sautent. Là-haut : la longue-vue et le hamac d'un côté, le coffre d'un marin et un chat de l'autre.
const reserves12={liste:{},pris:{coffre:false,vu:0},ms:0}
{
 const R9=reserves12,m=magasin11,G=grenier12,E=m.escalier,mi=(m.d+m.g)/2,file=(E.x0+E.x1)/2-.03,HAUT=1.75,BAS=1.42,cale=60,saut=15 // file : l'axe de la montée ; HAUT, BAS : à quelle hauteur l'on change d'étage, en montant et en descendant
 // Ce que l'on a pris ou vu là-haut ne se prend qu'une fois. Relu avec méfiance.
 const lire=v=>{v=v&&typeof v==='object'?v:{};R9.pris={coffre:v.coffre===true,vu:Number.isInteger(v.vu)?clamp(v.vu,0,3):0};for(const k in R9.liste)R9.liste[k].couvercle?.rotation.set(R9.pris.coffre?1.9:0,0,0)},sauver=()=>keep.set('reserves',R9.pris)
 // ---- Les deux magasins ------------------------------------------------------------------------------
 for(const S of [{g:'saline',k:'saline',nom:'La saline',titre:'Le grenier aux filets',x:36.7,w:6,ox:-300,porte:0x7a4a34,pierre:0xcbb18c},{g:'voiles',k:'voilerie',nom:'La voilerie',titre:'Le grenier aux voiles',x:48,w:6.2,ox:-330,porte:0x35566a,pierre:0xc6ad8c}]){
  S.px=S.x+S.w*.13;S.pz=44.2;S.ouv=S.but=0;R9.liste[S.k]=S;const [h0,h1]=G.trappe[S.g]
  // Une fiche de salle, comme celles de logis.js. ox, oz : où tombe le milieu de la porte ; la ville se voit par la porte ou par la trappe, à sa vraie place (panorama.js).
  const fiche=(k,name,etage,z0,z1,o)=>{const oz=cale+saut*etage,zc=(z0+z1)/2,r=rooms[k]={k,reserve:S,etage,name,ox:S.ox,oz,x:S.ox+mi,z:oz+zc,w:m.g-m.d,d:z1-z0,zoom:7.2,walls:[],hauts:[],murs:{},...o};Object.assign(r,{x0:r.x-r.w/2,x1:r.x+r.w/2,z0:oz+z0,z1:oz+z1,enter:()=>paraitre(r)});r.lights=o.lights.map(([x,y,z,...q])=>[x-mi,y,z-zc,...q]);alentour9.lieux[k]={x:S.px-mi,z:S.pz-zc,h:quayLevel,cap:PI,vif:'quai large front hauts mer'};return r}
  S.bas=fiche(S.k,S.nom,0,m.mur,m.fond,{h:m.haut,lights:[[.92,2.2,2.0,6.5,true],[2.42,2.0,3.4,5]],cotes:{sud:{vides:[[mi-m.demi,mi+m.demi,0,m.naissance+m.fleche]],fenetres:[{u:mi-2.70,y:1.85,w:.8,h:.86}]}}})
  S.haut=fiche('grenier-'+S.k,S.titre,1,G.av,m.fond,{h:4.2,lights:[[1.6,5.1,3.6,9,true],[.78,4.7,.95,6]],cotes:{sud:{vides:[[mi-h1,mi-h0,G.bas,G.haut]]}},rai:[.22,-.60,.77]});S.haut.fen=[[(h0+h1)/2-mi,(G.bas+G.haut)/2,G.av-(G.av+m.fond)/2,0,1,(h1-h0)/2,.90,.6]]
  // Où l'on marche. En bas, la salle et le pas de la porte ; en haut, le plancher entre les murs. Les obstacles : ce que l'on voit, au plus juste.
  const {ox}=S;for(const r of [S.bas,S.haut])zones.push({k:r.k,m:9,room:true,name:r.name,x0:ox+m.d+.42,x1:ox+m.g-.42,z0:r.oz+(r.etage?.66:.80),z1:r.oz+m.fond-(r.etage?.36:.42)});zones.push({k:S.k,m:9,room:true,seuil:true,name:S.nom,x0:ox-.66,x1:ox+.66,z0:cale-.4,z1:cale+1.2})
  const pose=oz=>[(x,z,w,d,ry)=>ry===undefined?wall(ox+x,oz+z,w,d,false):meuble(ox+x,oz+z,w,d,ry),(x,z,r)=>post(ox+x,oz+z,r)],[mur,rond]=pose(cale),[mur2,rond2]=pose(cale+saut)
  mur(-.60,(1.66+m.fond)/2,.10,m.fond-1.66);rond(-.60,1.50,.07);mur(-1.47,.847,1.10,.10,-2.18) // la rampe, son poteau, le battant de droite
  if(S.g==='saline'){mur(1.86,4.62,1.46,.94);rond(2.94,4.74,.32);mur(2.90,2.62,.70,1.82);rond(2.66,1.22,.34);mur(2.98,.70,.50,.50);rond(3.02,3.86,.25);rond(.92,4.86,.27)}
  else{mur(1.95,4.88,1.54,.56);mur(2.88,2.66,.76,2.08);rond(2.12,2.44,.19);rond(2.56,.98,.40);rond(2.98,4.72,.32);mur(.36,4.94,.80,.34)}
  const zg=m.tremie.z0-.09;mur2(-.60,2.92,.10,2.40);rond2(-.62,E.fin+.03,.03);rond2(-.44,E.fin-.06,.03);mur2(-.44,(zg+E.fin-.1)/2,.07,E.fin-.1-zg);mur2((m.d-.44)/2,zg,-.44-m.d,.08)
  if(S.g==='saline'){mur2((G.hamac.x0+G.hamac.x1)/2,G.hamac.z,2.1,.62);mur2(-1.20,.90,1.30,.56);rond2(2.68,.98,.44);mur2(2.55,4.86,1.3,.5);rond2(-.44,.56,.24);rond2(1.98,.46,.18)}
  else{mur2(...G.coffre,.98,.56);mur2(2.72,4.52,.80,.62);mur2(2.80,2.02,.30,2.9);rond2(-.52,.58,.24)}
  // Les boutons : entrer, sortir, l'escalier. Chacun fait aussi bien marcher que pousser le manche.
  doors.push({id:'magasin-'+S.k,name:'Entrer · '+S.nom,x:S.px,z:S.pz+.98,facing:PI,reach:1.45,open:()=>aller(S)},{id:'sortir',name:'Sortir',x:ox+.12,z:cale+.92,facing:0,reach:.80,inside:true,open:()=>sortir(S)},{id:'monter-'+S.k,name:'Monter au grenier',x:ox-1.02,z:cale+1.12,facing:PI,reach:.80,inside:true,open:()=>monter(S)},{id:'descendre-'+S.k,name:'Descendre',x:ox-.10,z:cale+saut+4.74,facing:0,reach:.62,inside:true,open:()=>descendre(S)})
 }
 const L=Object.values(R9.liste),dela=(r,x,z)=>toWorld(r.ox+x,r.oz+z)
 // La niche de la porte : le môle s'y prolonge d'un pas, sous l'arc.
 for(const S of L)zones.push({k:'mole',x0:S.px-.70,x1:S.px+.70,z0:S.pz-1.5,z1:45.6,m:0,roof:2.2,sea:true,name:'Môle des Voiliers'})
 {const avant=marches9;marches9=(x,z)=>{for(const S of L){const X=x-S.ox;if(abs(X-mi)<4){const e=z>cale+saut/2+1,Z=z-cale-(e?saut:0);return e?X<-.50&&Z>m.tremie.z0-.05&&Z<E.fin?m.montee(Z):G.sol:X<-.62&&Z>E.z-E.pas?m.montee(Z):.05}}return avant(x,z)}} // sur l'escalier, le pied suit le nez des marches
 // ---- Bâtir et rendre ----------------------------------------------------------------------------------
 // Un lot de la rue, montré dans la pièce : les mêmes points, déjà sur la carte graphique, dont on ne dessine qu'une tranche. Rien n'est refait, rien n'est copié.
 const lot=(S,nom)=>{const V=m.vues[S.g],g0=V.m.geometry,g=new T.BufferGeometry(),[a,b]=V.lots[nom];for(const k in g0.attributes)g.setAttribute(k,g0.attributes[k]);g.setIndex(g0.index);g.setDrawRange(a,b-a);g.boundingSphere=g0.boundingSphere;const o=new T.Mesh(g,V.m.material);o.rotation.y=PI;o.position.set(S.ox+S.px,-quayLevel,cale+S.pz);if(nom==='socle'&&S.g==='saline')for(const c of V.m.children){const k=new T.Mesh(c.geometry,c.material);k.receiveShadow=true;o.add(k)}o.traverse(q=>{q.frustumCulled=false;q.receiveShadow=true;q.userData.scenery=true});return o} // les poissons ont leur propre peau : un maillage enfant (mer.js)
 const face=(o,x,z)=>{o.userData.face=[x,z];return o},faces={nord:[0,1],sud:[0,-1],est:[1,0],ouest:[-1,0]}
 function ouvrir(S){
  if(S.groupe)return;for(const Q of L)if(Q!==S)fermer(Q);const de=heure9(),g=S.groupe=group(town),P=S.P={},monte=(M,o)=>{const k=M.build(o,{cast:false});k.frustumCulled=false;return k}
  g.userData.q=S.k;for(const nom of ['socle','nord','est','ouest','sud','haut']){const o=P[nom]=group(g);if(nom!=='sud')o.add(S.lots?.[nom]??((S.lots??={})[nom]=lot(S,nom)));const M=new Mason();M.at(S.ox,0,cale,0,()=>{if(nom==='sud')devant12(M,S);if(nom==='socle')dalle12(M);if(faces[nom])chaperon12(M,nom,m.mur,m.fond,m.haut)});if(M.n)monte(M,o)}
  alentour9.vitrer?.(S.bas,'sud',P.sud)
  S.bas.walls=Object.entries(faces).map(([k,q])=>face(P[k],...q));S.bas.murs={sud:P.sud};P.haut.userData.plan=[0,-1,0,-(m.haut-.06)];S.bas.hauts=[P.haut];S.bas.jours9=S.haut.jours9=null
  R9.ms=heure9()-de;S.suite=t+.25
 }
 // Le grenier se monte par petits pas une fois que l'on est entré (trois millièmes de seconde par image) ; si l'on court dans l'escalier, il se finit d'un coup sous le clin d'œil.
 function* charpenter(S){
  const Q={},C=yield* coque12(S.g),A=G.pente
  for(const k in C){const M=C[k],[x,y,z]=M.place12||[0,0,0],o=Q[k]=group(S.groupe,S.ox+x,y,cale+z),n=M.build(o,{cast:false});n.frustumCulled=false;if(faces[k])face(o,...faces[k]);o.visible=false;yield}
  S.Q=Q
  S.haut.walls=['nord','est','ouest','sud'].flatMap(k=>[Q[k],S.P[k]]);S.haut.murs={sud:Q.sud};for(const s of [-1,1])Q['toit'+s].userData.plan=[-s*sin(A),-cos(A),0,-(G.dx*sin(A)+G.genou*cos(A))+.02];G.fermes.forEach((z,i)=>Q['ferme'+i].userData.ferme=cale+saut+z-S.haut.z);S.haut.hauts=[Q.toit1,Q['toit-1'],Q.ferme0,Q.ferme1]
  if(Q.couvercle){S.couvercle=Q.couvercle;Q.couvercle.rotation.x=R9.pris.coffre?1.9:0}S.hamac=Q.hamac;S.chat=Q.chat
  if(typeof rayons9==='function'){rayons9(S.haut);if(S.haut.rayon)S.haut.rayon.userData.q=S.haut.k}
  if(roomNow?.reserve===S)placer(S,roomNow)
 }
 const heure9=()=>typeof performance==='object'?performance.now():0
 function hisser(S,ms=0){ // ms : le temps que l'on s'accorde ; zéro : jusqu'au bout
  if(S.Q||!S.groupe)return;S.chantier??=charpenter(S);const de=heure9();while(!S.chantier.next().done)if(ms&&heure9()-de>ms){R9.pire=max(R9.pire||0,heure9()-de);return}S.chantier=null;R9.msHaut=heure9()-de
 }
 function fermer(S){
  if(!S.groupe)return;for(const nom in S.lots)S.lots[nom].removeFromParent();town.remove(S.groupe);S.groupe.traverse(o=>o.geometry?.dispose?.());const y=S.haut.rayon;if(y){town.remove(y);y.geometry.dispose()}Object.assign(S,{groupe:null,P:null,Q:null,chantier:null,suite:0,couvercle:null,hamac:null,chat:null});for(const r of [S.bas,S.haut])Object.assign(r,{walls:[],hauts:[],murs:{},rayon:null});seen=''
 }
 // Le même décor sert aux deux étages : on le glisse sous les pieds du chevalier, et l'on montre ce que l'on voit de là.
 function placer(S,r){
  const h=r.etage,g=S.groupe;g.userData.q=r.k;g.position.z=h*saut;for(const k in S.P)S.P[k].visible=!h||k!=='haut';for(const k in S.Q||{})S.Q[k].visible=!!h;seen=''
 }
 const paraitre=r=>{const S=r.reserve;ouvrir(S);if(r.etage)hisser(S);placer(S,r);here=toTown(a.x,a.z);a.floor=ground(here.x,here.z);if(S.biais){yaw=gateAngle+PI+S.biais;S.biais=0}}
 // ---- Entrer, sortir -------------------------------------------------------------------------------------
 const cle=S=>'magasin-'+S.k,libreIci=()=>!passe&&!veiled&&!sheet&&!speech&&!pastime
 function entrer(S){if(roomNow||!roam.active)return;hush();closeSheet();S.monture??=a.ride?.kind;if(a.ride)dismount(a);goal=null;S.vient=true;if(vraiJeu)mene([[S.px,S.pz-1.3]],0,null,2.8);enterRoom(S.k)}
 function aller(S){if(vraiJeu&&!libreIci())return;S.monture=a.ride?.kind;if(a.ride)dismount(a);S.appel=2.4;if(vraiJeu)mene([[S.px,S.pz+.80],[S.px,S.pz-.34]],0,()=>entrer(S),3.0);else entrer(S)}
 {const venir=arrive;arrive=r=>{const S=r.reserve;if(!S)return venir(r);garderElan8(gateAngle+PI);S.biais=S.vient?clamp(angleDiff(yaw,gateAngle),-.6,.6):0;S.vient=false;S.tour=null;r.monte=S.monture;S.monture=undefined // la monture attend devant la porte
  if(r.etage)return {x:S.ox+.20,z:r.oz+4.30};if(vraiJeu)mene([[S.ox,cale+1.62]],PI,null,2.8);return {x:S.ox,z:cale+(vraiJeu?.62:1.5)}}}
 function sortir(S){if(roomNow!==S.bas||vraiJeu&&(passe||veiled))return;if(vraiJeu)mene([[S.ox,cale+.5],[S.ox,cale-.38]],0,null,2.8);leaveRoom()}
 {const rendre=ressort;ressort=r=>{const S=r.reserve;if(!S)return rendre(r);const at=(v,u=0)=>({x:S.px+u,z:S.pz-v}),monte=r.monte,q=pied8(at,monte?-2.9:-2.5,-1.15),p=vraiJeu?at(-.12):q;S.bas.monte=S.haut.monte=null;passe=null;muette=t+1.1;laisser8(cle(S),S.px,S.pz);garderElan8(gateAngle+PI);if(vraiJeu)mene([[S.px,S.pz+.8],[q.x,q.z]],PI,monte?()=>{if(!a.ride)mountUp(a,monte)}:null,3.1);else if(monte)mountUp(a,monte,true);return {x:p.x,z:p.z,h:PI,vue:PI+vueLibre(q.x,q.z,PI)}}}
 // ---- L'escalier --------------------------------------------------------------------------------------------
 // On change d'étage au milieu des marches, le temps d'un clin d'œil : même pas, même vue, même place dans l'escalier.
 function changer(S,haut){
  const r=roomNow,v=haut?S.haut:S.bas;if(S.passage||r!==(haut?S.bas:S.haut))return;S.passage=true;hisser(S);const suite=haut?[[file,4.76],[-.02,4.79],[.20,4.20]]:[[file,1.02],[-.62,.92]]
  if(vraiJeu)mene([[S.ox+file,here.z+(haut?1.4:-1.4)]],0,()=>{},2.1)
  clin9(()=>{S.passage=false;if(roomNow!==r)return;roomNow=v;for(const k of ['sky','back','monte'])v[k]=r[k];const w=toWorld(here.x,here.z+v.oz-r.oz),pal=pals.get(a);if(pal){pal.x+=w.x-a.x;pal.z+=w.z-a.z}a.x=a.prevX=w.x;a.z=a.prevZ=w.z;here=toTown(a.x,a.z);a.floor=ground(here.x,here.z);for(const l of a.legs){l.px=null;l.swing=null}a.cape.reset?.()
   passe=null;kept=null;hudKey='';placer(S,v);garderElan8(gateAngle,true);if(vraiJeu)mene(suite.map(([x,z])=>[v.ox+x,v.oz+z]),0,null,haut?2.5:2.3);say(v.name,1.8);signal('room',{k:v.k})
   const q=angleDiff(gateAngle,yaw);S.tour=haut?{t:0,de:yaw,vers:yaw+(q<-2.4?q+tau:q),pente:pitch,vise:.25}:pitch<.36?{t:0,de:yaw,vers:yaw,pente:pitch,vise:.42}:null})
 }
 function monter(S){if(roomNow!==S.bas||vraiJeu&&!libreIci())return;if(vraiJeu)mene([[S.ox+file+.06,cale+1.06],[S.ox+file,cale+1.62],[S.ox+file,cale+3.7]],PI,()=>{},2.6);else changer(S,true)}
 function descendre(S){if(roomNow!==S.haut||vraiJeu&&!libreIci())return;garderElan8(gateAngle,true);if(vraiJeu)mene([[S.ox-.02,S.haut.oz+4.79],[S.ox+file,S.haut.oz+4.75],[S.ox+file,S.haut.oz+2.2]],0,()=>{},2.6);else changer(S,false)}
 // L'allure se fait plus lente sur les marches : on règle l'entrain (gourmandise.js) sans le perdre.
 {let entrain=roam.pep;Object.defineProperty(roam,'pep',{configurable:true,enumerable:true,get:()=>{const r=roomNow;return (entrain||1)*(r?.reserve&&!passe&&surMarches(r)?.56:1)},set:v=>{entrain=v}})}
 const surMarches=r=>{const X=here.x-r.ox,Z=here.z-r.oz;return X<-.62&&Z>1.3&&Z<E.fin}
 // ---- À chaque pas -------------------------------------------------------------------------------------------
 {const avant=pousse;let vers=0;pousse=d=>{
  avant(d);const r=roomNow,S=r?.reserve;for(const Q of L){if(Q.groupe&&Q!==S&&!veiled)fermer(Q);if(!r)guetter(Q,d);mouvoir(Q,d)}
  if(!r){ // sous l'arc, on est déjà entré ; en selle, on met pied à terre devant la porte
   if(!libreIci()||t<muette){vers=0;return}for(const Q of L){const u=here.x-Q.px,v=Q.pz-here.z;if(abs(u)>.95||v<-1.5||v>1.4||quitte8?.id===cle(Q))continue;const va=manche8();if(v>.28)entrer(Q);else if(a.ride&&va.strength>.3&&cos(angleDiff(va.dir-gateAngle,0))>.86){vers+=d;if(vers>.3){vers=0;aller(Q)}}}return}
  if(!S)return;if(!S.Q&&!veiled&&t>S.suite)hisser(S,3)
  if(r.etage&&!R.software&&!pastime&&typeof liveSails==='function'){liveSails(d);liveHoist()} // au large, la vie continue
  if(S.chat){const c=clamp((R9.caline||0)-t),f=1.7+2.2*ease(c);S.souffle=(S.souffle||0)+d*f;S.chat.scale.set(1+.010*sin(S.souffle),1+(.030+.022*c)*sin(S.souffle)+.006*c*sin(t*62),1+.012*sin(S.souffle+.4));S.chat.rotation.y=.16*ease(c)*sin(t*1.3)}
  tourner(S,d);balancer(S,d);if(veiled||S.passage||pastime||sheet||speech)return
  const X=here.x-r.ox,Z=here.z-r.oz,va=manche8(),sens=(x,z)=>va.strength>.3?cos(angleDiff(va.dir-gateAngle,atan2(X-x,Z-z))):-1
  if(!r.etage){
   if(a.floor>HAUT&&X<-.62){changer(S,true);return}
   if(!passe&&Z<.34&&abs(X)<.75){sortir(S);return}
   // Au pied de l'escalier, le pas se redresse vers l'axe, comme on le fait sans y penser.
   if(!passe&&Z>.80&&Z<2.3&&X<-.42&&sens(file,Z+1.2)>.6){const w=dela(r,mix(X,file,1-Math.exp(-d*6.5)),Z),q=toTown(w.x,w.z);if(enfonce(q.x,q.z,.40)<.05){a.x=w.x;a.z=w.z;here=q}}}
  else if(a.floor<BAS&&X<-.50)changer(S,false)
  else if(!passe&&Z>4.28&&X<.34&&sens(file,4.75)>.72)descendre(S)}}
 // Le regard se tourne vers la trappe quand on arrive là-haut : la mer d'abord. Un doigt sur l'écran, et on lui rend la main.
 function tourner(S,d){const T9=S.tour;if(!T9)return;if(fingers.size||pastime||speech){S.tour=null;return}T9.t+=d/1.7;const k=ease(min(1,T9.t));yaw=mix(T9.de,T9.vers,k);pitch=mix(T9.pente,T9.vise,k);if(T9.t>=1)S.tour=null}
 listeners.push(name=>{if(name==='round'||name==='town'){for(const S of L){fermer(S);Object.assign(S,{passage:false,tour:null,ouv:0,but:0,appel:0});S.repose?.()}a.siege=0;R9.berce=null;oeilleton(false)}})
 // ---- La barre et la chaîne ------------------------------------------------------------------------------------
 // Elles s'ouvrent à l'approche et se referment quand on s'éloigne. Dedans, elles restent ouvertes : on les voit par la porte.
 function guetter(S,d){const D=hypot(here.x-S.px,here.z-S.pz-.4);S.appel=max(0,(S.appel||0)-d);const but=S.appel>0||D<(S.but?4.4:3.4)?1:0;if(but!==S.but){S.but=but;S.bruit=0;S.reveil=t+3}}
 const EC=entree11.chaine,EB=entree11.barre,sonne=(S,k)=>{const D=hypot(here.x-S.px,here.z-S.pz);return roomNow||D>11?0:k*(1-D/14)}
 {const q=quarter;quarter='quai';works.push(()=>{const S=R9.liste.saline,M=new Mason(),g=S.mobile=group(town,S.px-EB.x,quayLevel+EB.y,S.pz-EB.z);g.userData.q='quai';M.sec=true;barreMobile11(M);M.build(g,{cast:false});S.angle=S.elan=0;S.repose=()=>{S.angle=S.elan=0;g.rotation.set(0,PI,0)};S.repose()})
  works.push(()=>{
   // La chaîne : des maillons passés l'un dans l'autre, un quart de tour sur deux. Elle pend, se tend et se balance pour de bon.
   const S=R9.liste.voilerie,n=EC.n,l=EC.long/n,M=new Mason(),N=new Mason(),g=S.mobile=group(town,S.px,quayLevel,S.pz);g.userData.q='quai';g.rotation.y=PI
   {const P=[],X=l*.66,Y=.030;for(let i=0;i<=12;i++){const v=tau*i/12,c=cos(v),s=sin(v);P.push([Math.sign(c)*min(X,abs(c)*X*1.18),s*Y,0])}M.strand(P,()=>.0088,0x6d6a78,0,4)}const C=S.maillons=new T.InstancedMesh(M.geometry(),stoneWork??=cityMaterial(),n);C.frustumCulled=false;C.receiveShadow=true;g.add(C)
   N.sec=true;ecriteau11(N);const E9=S.ecriteau=group(g);N.build(E9,{cast:false})
   const A=[EC.x,EC.y-.035],ferme=[-EC.x+.018,EC.y-.035],ouvert=[EC.x-.018,EC.haut-.035],X=new Float64Array(n+1),Y=new Float64Array(n+1),U=new Float64Array(n+1),V=new Float64Array(n+1),o=new T.Object3D();S.bout=0;S.pend=S.vpend=0
   const bout=u=>{const e=ease(u);return [mix(ferme[0],ouvert[0],e),mix(ferme[1],ouvert[1],e*e)-.42*sin(PI*e)*(1-.35*e)+.05*sin(PI*min(1,u*7))]}
   const dessine=()=>{for(let i=0;i<n;i++){const dx=X[i+1]-X[i],dy=Y[i+1]-Y[i];o.position.set((X[i]+X[i+1])/2,(Y[i]+Y[i+1])/2,EC.z);o.rotation.set(0,0,atan2(dy,dx));o.rotateX(i%2?PI/2:.12);o.updateMatrix();C.setMatrixAt(i,o.matrix)}C.instanceMatrix.needsUpdate=true;const k=n>>1;E9.position.set(X[k],Y[k],EC.z-.004);E9.rotation.z=S.pend}
   S.chaine=d=>{const h=min(d,.05)/3,ax0=X[n>>1];for(let q=0;q<3;q++){for(let i=1;i<n;i++){const x=X[i],y=Y[i];X[i]+=(x-U[i])*.985;Y[i]+=(y-V[i])*.985-9.8*h*h;U[i]=x;V[i]=y}
     const [bx,by]=bout(S.bout);for(let k=0;k<14;k++){X[0]=A[0];Y[0]=A[1];X[n]=bx;Y[n]=by;for(let i=0;i<n;i++){const dx=X[i+1]-X[i],dy=Y[i+1]-Y[i],D=hypot(dx,dy)||1e-6,e=(D-l)/D*.5,p=i?i<n-1?1:2:0,w=i+1<n?i?1:2:0;X[i]+=dx*e*(i?p:0);Y[i]+=dy*e*(i?p:0);X[i+1]-=dx*e*w;Y[i+1]-=dy*e*w}for(let i=1;i<n;i++){if(Y[i]<.075)Y[i]=.075;if(X[i]>EC.x+.006)X[i]=EC.x+.006}}}
    const acc=(X[n>>1]-ax0)/max(d,1e-3);S.vpend+=(-S.pend*46-S.vpend*4.2-acc*1.9)*min(d,.04);S.pend=clamp(S.pend+S.vpend*min(d,.04),-.7,.7);dessine()}
   S.repose=()=>{S.bout=S.pend=S.vpend=0;for(let i=0;i<=n;i++){const u=i/n;X[i]=U[i]=mix(A[0],ferme[0],u);Y[i]=V[i]=mix(A[1],ferme[1],u)-.42*4*u*(1-u)*.55}for(let k=0;k<90;k++)S.chaine(1/60);S.calme=true};S.repose();S.noeuds=()=>[X,Y]});quarter=q}
 function mouvoir(S,d){
  if(!S.mobile)return;const ouvre=S.but;S.bruit??=0
  if(S.g==='saline'){ // un ressort un peu dur : la barre monte vite, dépasse d'un doigt, et se pose
   const but=ouvre?1.466:0;if(abs(but-S.angle)<.0006&&abs(S.elan)<.002)return;S.elan+=((but-S.angle)*(ouvre?44:17)-S.elan*(ouvre?9.2:6.6))*min(d,.04);S.angle+=S.elan*min(d,.04);if(S.angle<0){S.angle=0;S.elan=abs(S.elan)>.3?-S.elan*.22:0}S.mobile.rotation.set(0,PI,-S.angle)
   const f=S.angle/1.466;if(S.bruit===0){S.bruit=1;foley(260,430,.42,sonne(S,.07));tone(118,176,.40,'sawtooth',sonne(S,.018))}else if(S.bruit===1&&(ouvre?f>.95:f<.03)){S.bruit=2;foley(190,90,.12,sonne(S,.12));tone(ouvre?210:150,ouvre?170:96,.10,'triangle',sonne(S,.09))}
   return}
  if(!ouvre&&S.bout===0&&S.calme||ouvre&&S.bout===1&&t>(S.reveil||0))return;S.bout=clamp(S.bout+(ouvre?d/.62:-d/1.05));if(S.bout===0&&t>(S.reveil||0))S.calme=true;else S.calme=false;S.chaine(d)
  if(S.bruit===0){S.bruit=.001;tone(2300,1700,.05,'square',sonne(S,.022));foley(5200,2600,.07,sonne(S,.07))}else if(S.bruit<8){const k=Math.floor(S.bruit);S.bruit+=d*9;if(Math.floor(S.bruit)>k)foley(4200+600*(k%3),2300,.045,sonne(S,.055-.005*k)),k%2&&tone(1500+170*(k%4),1240,.035,'square',sonne(S,.010))}
 }
 // ---- Là-haut : la longue-vue --------------------------------------------------------------------------------------
 // L'œil se pose à l'oculaire et l'on cherche trois choses, toujours les mêmes, de la plus proche à la plus lointaine. Le port est le vrai port : ses bateaux se balancent.
 const cibles=[{p:()=>[38.75,3.2,55.9],cherche:'Cherche la voile rayée',nom:'La voile rayée',dit:'La Belle-Mouette, sa voile rouge et blanche à demi ferlée. Un mousse dort dans la hune.'},{p:()=>[50.6,-1.7,63.4],cherche:'Cherche la barque prune',nom:'La barque prune',dit:'La barque prune, ses deux rames croisées. Son pêcheur est à terre : il compte ses sardines, et recompte.'},{p:()=>[73.2,-.2,78.7],cherche:'Cherche un navire au large',nom:'Le navire au large',dit:'Là-bas, le Cormoran attend la marée. On jurerait qu’un marin te fait signe.'}]
 let verre=null;const oeilleton=oui=>{if(!oui){if(verre)verre.visible=false;return}if(!verre){if(R.software)return;verre=new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({transparent:true,depthTest:false,depthWrite:false,fog:false,uniforms:{uA:{value:1}},vertexShader:'varying vec2 q;void main(){q=position.xy;gl_Position=vec4(position.xy,0.,1.);}',
   fragmentShader:'varying vec2 q;uniform float uA;void main(){vec2 p=q*vec2(max(uA,1.),max(1./uA,1.));float r=length(p)/.93,w=fwidth(r)*1.5,b=smoothstep(1.-w,1.+w,r),o=smoothstep(1.075-w,1.075+w,r),a=atan(p.y,p.x);vec3 laiton=mix(vec3(.30,.17,.05),vec3(.95,.70,.30),pow(.5+.5*sin(a*2.+.7),2.)*.8+.2*(1.-abs((r-1.037)/.038)));vec3 c=mix(laiton,vec3(.012,.010,.012),o);float v=.55*smoothstep(.55,1.,r)*(1.-b)+.10*smoothstep(.0,1.,r)*(1.-b);gl_FragColor=vec4(mix(vec3(.02,.02,.03),c,b),max(b,v));\n#include <colorspace_fragment>\n}'}));verre.frustumCulled=false;verre.renderOrder=999;world.add(verre)}verre.visible=true;verre.material.uniforms.uA.value=innerWidth/max(1,innerHeight)}
 const oeil9=S=>({x:S.ox+G.lunette[0],y:G.lunette[1]+.04,z:S.haut.oz-.68}),loupe=V(),versCible=(S,q)=>{const [X,Y,Z]=q.p(),o=oeil9(S),dx=S.ox+S.px-X-o.x,dz=S.haut.oz+S.pz-Z-o.z,dy=Y-quayLevel-o.y;return [atan2(-dx,-dz),atan2(dy,hypot(dx,dz))]} // de la ville au repère du grenier : cap depuis le plein large, et hauteur
 R9.cibles=cibles;R9.versCible=versCible
 function viser(S){
  if(pastime)return;hush();goal=null;const garde=[yaw,pitch],r=S.haut,cadre9=()=>{const q=cibles[R9.pris.vu];p.label=q?q.cherche:'Ranger la longue-vue';hudKey=''}
  const p={kind:'lunette12',label:'',time:0,cap:-.12,site:-.05,tient:0,aide:0,yaw0:yaw,pitch0:pitch,
   step(d){this.time+=d;a.v=0;const c=controls(),s=angleDiff(c.dir,yaw),k=c.strength>.12?c.strength:0,dy=angleDiff(yaw,this.yaw0),dp=pitch-this.pitch0;yaw=this.yaw0;pitch=this.pitch0 // le manche ou le doigt promène l'œil
    this.cap=clamp(this.cap+(k?sin(s)*k*.55*d:0)+dy*.30,-.42,1.22);this.site=clamp(this.site+(k?cos(s)*k*.32*d:0)-dp*.42,-.46,.30);a.h+=angleDiff(gateAngle,a.h)*min(1,d*8);const q=cibles[R9.pris.vu];if(typeof liveSails==='function'&&!R.software){liveSails(d);liveHoist()}
    if(!q||this.time<.5)return;const [u,v]=versCible(S,q),e=hypot(angleDiff(u,this.cap)*cos(v),v-this.site);this.ecart=e;this.tient=e<.062?this.tient+d:0;this.aide+=d
    if(this.tient>.55){this.tient=this.aide=0;R9.pris.vu++;sauver();tone(660,990,.22,'triangle',.06);say(q.dit,5.2);if(R9.pris.vu===3){this.paie=t+3.2}cadre9()}
    else if(this.aide>6.5){this.aide=1.5;const x=angleDiff(u,this.cap),y=v-this.site;say(abs(x)>abs(y)*1.2?x>0?'Plus à gauche…':'Plus à droite…':y>0?'Un peu plus haut…':'Un peu plus bas…',1.8)}},
   oeil(){const o=oeil9(S),w=toWorld(o.x,o.z),h=gateAngle+this.cap+.0016*sin(t*1.9),v=this.site+.0013*sin(t*2.3+1);camera.position.set(w.x,o.y,w.z);camera.lookAt(loupe.set(w.x-sin(h)*cos(v)*9,o.y+sin(v)*9,w.z-cos(h)*cos(v)*9));return true},
   key(k){if(k==='leave'||k==='act'&&(R9.pris.vu>=3||this.time>.5&&k==='leave'))this.end();else if(k==='act'){const q=cibles[R9.pris.vu];if(q)say(q.cherche,2)}},
   end(){pastime=null;r.dehors=false;oeilleton(false);[yaw,pitch]=garde;camera.fov=49;camera.updateProjectionMatrix();hudKey='';for(const l of a.legs){l.px=null;l.swing=null}if(this.paie){this.paie=0;gain(25,'le guetteur du port')}}}
  clin9(()=>{if(roomNow!==r)return;pastime=p;r.dehors=!R.software;oeilleton(true);cadre9();foley(900,500,.12,.05);say(cibles[R9.pris.vu]?cibles[R9.pris.vu].cherche:'Le port est à toi',2.4)})
 }
 // La focale se règle juste avant le dessin : le dehors et l'oculaire la partagent.
 listeners.unshift(name=>{if(name!=='view'||pastime?.kind!=='lunette12')return;camera.fov=15;camera.updateProjectionMatrix();camera.updateMatrixWorld()})
 // ---- Le hamac -----------------------------------------------------------------------------------------------------
 // On s'y assied face à la trappe, et l'on se balance : le hamac porte le chevalier, le chevalier porte le hamac.
 function bercer(S){
  if(pastime)return;hush();goal=null;const H=G.hamac,r=S.haut,x=(H.x0+H.x1)/2,assise=.86,siege=.47,de=[here.x-r.ox,here.z-r.oz];S.ang=0;S.vang=0
  pastime={kind:'hamac12',label:'Se lever',time:0,leve:0,tours:0,cote:1,shot:{yaw:gateAngle+.62,zoom:5.6,pitch:.20,x:0,y:.12,z:0,k:1.6},
   step(d){this.time+=d;if(!this.leve&&this.time>.9&&controls().strength>.35)this.leve=.001;if(this.leve)this.leve+=d;const k=this.leve?1-ease(this.leve/.55):ease((this.time-.15)/.55),h=min(d,.04),pousse9=this.leve?0:.62*ease((this.time-.8)/1.5)
    S.vang+=(-9.6*sin(S.ang)-S.vang*(this.leve?2.6:.10)+pousse9*Math.sign(S.vang||1)*(hypot(S.ang,S.vang/3.1)<.27?1:0))*h;S.ang+=S.vang*h;if(S.vang*this.cote<0){this.cote*=-1;if(!this.leve){foley(240,170,.20,.028);tone(96,88,.16,'sawtooth',.006);if(++this.tours===7)say('La corde grince. En bas, la mer respire',3.6)}}
    const X=x,Z=H.z+assise*sin(S.ang)*-1,Y=H.y-assise*cos(S.ang),pied=[x-.02,H.z-.62],q=this.leve?pied:de,w=dela(r,mix(q[0],X,k),mix(q[1],Z,k));a.x=w.x;a.z=w.z;here=toTown(w.x,w.z);a.floor=mix(G.sol,Y-siege,k);a.v=0;a.siege=k;a.h+=angleDiff(gateAngle,a.h)*min(1,d*8);R9.berce={ang:S.ang*k,k};if(this.leve>=.55)this.end()},
   key(){if(!this.leve&&this.time>.4)this.leve=.001},end(){a.siege=0;R9.berce=null;pastime=null;hudKey='';for(const l of a.legs){l.px=null;l.swing=null}}};hudKey=''
 }
 function balancer(S,d){if(!S.hamac)return;if(pastime?.kind!=='hamac12'){S.vang=(S.vang||0)+(-9.6*sin(S.ang||0)-(S.vang||0)*.55)*min(d,.04);S.ang=(S.ang||0)+S.vang*min(d,.04)}S.hamac.rotation.x=S.ang||0}
 {const anime=animate;animate=function(p,d){anime(p,d);const B=p===a&&R9.berce;if(B){p.rig.rotation.x+=B.ang;p.rig.position.z-=.42*sin(B.ang)*B.k}}}
 // ---- Le coffre et le chat --------------------------------------------------------------------------------------------
 const lettre='« À qui montera jusqu’ici. La bourse est pour toi : je n’en ai plus besoin, j’ai trouvé une île. Laisse la bouteille et le compas, le chat y tient. Il garde la place jusqu’à mon retour. — Corentin, gabier de la Belle-Mouette »'
 function coffre(S){
  if(pastime||speech)return;const neuf=!R9.pris.coffre,lire9=()=>{speak('Le coffre du marin',neuf?lettre:'Une vareuse pliée, un compas qui montre toujours le large, un petit bateau en bouteille. La lettre de Corentin est à sa place. Le chat aussi.',[[neuf?'Merci, Corentin':'Refermer les yeux un instant',hush]]);if(speech)speech.shot={yaw:gateAngle+PI-.42,zoom:4.6,pitch:.40,x:0,y:-.25,z:0,k:3}}
  a.h=gateAngle+PI;if(!neuf){lire9();return}R9.pris.coffre=true;sauver();S.leve={t:0};foley(210,340,.7,.07);tone(140,190,.6,'sawtooth',.012);pastime={kind:'coffre12',label:'',time:0,shot:{yaw:gateAngle+PI-.42,zoom:4.6,pitch:.40,x:0,y:-.25,z:0,k:3},step(d){this.time+=d;a.v=0;a.h+=angleDiff(gateAngle+PI,a.h)*min(1,d*8);const u=ease(clamp((this.time-.15)/1.0));if(S.couvercle)S.couvercle.rotation.x=1.9*u+.10*sin(PI*clamp((this.time-1.1)/.35))*(this.time>1.1?1:0);if(this.time>1.0&&!this.boum){this.boum=true;foley(160,90,.10,.08)}if(this.time>1.45){this.end();gain(50,'la bourse de Corentin');lire9()}},key(){},end(){if(S.couvercle)S.couvercle.rotation.x=1.9;pastime=null;hudKey=''}};hudKey=''
 }
 const ronrons=['Le chat ouvre un œil, te juge, et se rendort.','Ronron. Il a le ventre tiède du soleil et des poissons d’hier.','Il s’étire, sort une griffe, la range. Tu es adopté.','Il rêve de sardines : ses moustaches tremblent.'];let ronron=0
 function chat(S){R9.caline=t+3;for(let i=0;i<3;i++)tone(52+i,48,.55,'sawtooth',.020-.004*i);foley(150,120,.9,.03);a.cheerful=2;say(ronrons[ronron++%ronrons.length],3.4)}
 for(const S of L){const oz=cale+saut,q=(id,nom,x,z,open,reach=.85)=>({id,name:nom,x:S.ox+x,z:oz+z,facing:PI,reach,inside:true,open:()=>open(S)});if(S.g==='saline')doors.push(q('longuevue12','Regarder à la longue-vue',G.lunette[0],.86,viser,.80),q('hamac12','Se balancer dans le hamac',2.02,3.30,bercer,.80));else{const o=q('coffre12','',G.coffre[0],G.coffre[1]-.66,coffre,.85);Object.defineProperty(o,'name',{enumerable:true,configurable:true,get:()=>R9.pris.coffre?'Regarder dans le coffre':'Ouvrir le coffre du marin'});doors.push(o,q('chat12','Caresser le chat',1.10,.86,chat,.80))}}
 lire(keep.get('reserves',null));partie.volet('reserves',lire,()=>R9.pris)
 Object.assign(R9,{entrer,sortir,monter,descendre,changer,ouvrir,hisser,fermer,viser,bercer,coffre,chat,aller,file})
}
//@@ frottoir.js
'use strict'
// Le frottoir. Poser une arme sur un bouclier, pour de bon : la vraie tôle, facette par facette, et la vraie arme, point par point. On vise un endroit de l'écu et un
// endroit du fer, on donne un sens, et la lame avance jusqu'à ne plus que toucher : un demi-centimètre d'air au plus, jamais dedans, bosses et clous compris.
// contacts.js fait la même chose en combat avec une grille de trois centimètres, qui suffit à un choc ; ici la lame reste collée à la bordure une longue seconde, sous l'œil.
//   frottoir13.tole(forme) : les facettes d'une tôle, rangées par cases.   frottoir13.fer(forme) : les points d'une arme, larges puis serrés.
//   frottoir13.buter(tole,fer,M,n) : M porte l'arme dans le repère de la tôle, n pointe dehors ; rend l'air qui reste le long de n (négatif : dedans) et le point touché.
//   frottoir13.sol(fer,M,hauteur) : le même jeu avec le sol ; M porte l'arme dans le monde.
const frottoir13={}
{
 const F=frottoir13,CASE=.045,PAS=.024,FIN=.0075,toles=new Map(),fers=new Map(),garder=(m,k,f)=>{let o=m.get(k);if(!o){if(m.size>14)m.delete(m.keys().next().value);m.set(k,o=f())}return o}
 F.tole=g=>garder(toles,g.uuid,()=>{
  const P=g.attributes.position.array,I=g.index?g.index.array:null,n=(I?I.length:P.length/3)/3,A=new Float32Array(n*9),lo=[9,9,9],hi=[-9,-9,-9]
  for(let i=0;i<n;i++){const a=(I?I[i*3]:i*3)*3,b=(I?I[i*3+1]:i*3+1)*3,c=(I?I[i*3+2]:i*3+2)*3;for(let k=0;k<3;k++){A[i*9+k]=P[a+k];A[i*9+3+k]=P[b+k]-P[a+k];A[i*9+6+k]=P[c+k]-P[a+k];for(const q of [a,b,c]){if(P[q+k]<lo[k])lo[k]=P[q+k];if(P[q+k]>hi[k])hi[k]=P[q+k]}}}
  const N=[0,1,2].map(k=>Math.floor((hi[k]-lo[k])/CASE)+1),L=new Array(N[0]*N[1]*N[2])
  for(let i=0;i<n;i++){const o=i*9,r=[0,1,2].map(k=>{const a=A[o+k],b=a+A[o+3+k],c=a+A[o+6+k];return [Math.floor((Math.min(a,b,c)-lo[k])/CASE),Math.floor((Math.max(a,b,c)-lo[k])/CASE)]});for(let z=r[2][0];z<=r[2][1];z++)for(let y=r[1][0];y<=r[1][1];y++)for(let x=r[0][0];x<=r[0][1];x++)(L[(z*N[1]+y)*N[0]+x]??=[]).push(i)}
  return {A,N,L,lo,hi}})
 F.pret=g=>toles.has(g.uuid)||fers.has(g.uuid)
 // Un rayon, de case en case : la première facette rencontrée. Rend la distance parcourue, ou 9.
 F.viser=(s,ox,oy,oz,dx,dy,dz,loin=9)=>{
  const {A,N,L,lo,hi}=s;let t0=0,t1=loin;for(let k=0;k<3;k++){const o=k?k>1?oz:oy:ox,d=k?k>1?dz:dy:dx;if(d<1e-9&&d>-1e-9){if(o<lo[k]||o>hi[k])return 9;continue}let a=(lo[k]-o)/d,b=(hi[k]-o)/d;if(a>b){const q=a;a=b;b=q}if(a>t0)t0=a;if(b<t1)t1=b}if(t0>t1)return 9
  const px=ox+dx*(t0+1e-6),py=oy+dy*(t0+1e-6),pz=oz+dz*(t0+1e-6);let x=Math.min(N[0]-1,Math.max(0,Math.floor((px-lo[0])/CASE))),y=Math.min(N[1]-1,Math.max(0,Math.floor((py-lo[1])/CASE))),z=Math.min(N[2]-1,Math.max(0,Math.floor((pz-lo[2])/CASE)))
  const sx=dx>0?1:-1,sy=dy>0?1:-1,sz=dz>0?1:-1,ix=Math.abs(dx)<1e-9?99:CASE/Math.abs(dx),iy=Math.abs(dy)<1e-9?99:CASE/Math.abs(dy),iz=Math.abs(dz)<1e-9?99:CASE/Math.abs(dz)
  let tx=ix>98?99:(lo[0]+(x+(sx>0?1:0))*CASE-ox)/dx,ty=iy>98?99:(lo[1]+(y+(sy>0?1:0))*CASE-oy)/dy,tz=iz>98?99:(lo[2]+(z+(sz>0?1:0))*CASE-oz)/dz,mieux=9
  for(;;){
   const C=L[(z*N[1]+y)*N[0]+x];if(C)for(let j=0;j<C.length;j++){const o=C[j]*9,ax=A[o+3],ay=A[o+4],az=A[o+5],bx=A[o+6],by=A[o+7],bz=A[o+8],qx=dy*bz-dz*by,qy=dz*bx-dx*bz,qz=dx*by-dy*bx,D=ax*qx+ay*qy+az*qz;if(D<1e-10&&D>-1e-10)continue
     const e=1/D,wx=ox-A[o],wy=oy-A[o+1],wz=oz-A[o+2],u=(wx*qx+wy*qy+wz*qz)*e;if(u<-1e-5||u>1.00001)continue;const rx=wy*az-wz*ay,ry=wz*ax-wx*az,rz=wx*ay-wy*ax,v=(dx*rx+dy*ry+dz*rz)*e;if(v<-1e-5||u+v>1.00001)continue;const h=(bx*rx+by*ry+bz*rz)*e;if(h>0&&h<mieux)mieux=h}
   const fin=tx<ty?tx<tz?tx:tz:ty<tz?ty:tz;if(mieux<=fin+1e-6)return mieux;if(fin>t1)return mieux;if(tx<=ty&&tx<=tz){x+=sx;tx+=ix;if(x<0||x>=N[0])return mieux}else if(ty<=tz){y+=sy;ty+=iy;if(y<0||y>=N[1])return mieux}else{z+=sz;tz+=iz;if(z<0||z>=N[2])return mieux}}}
 // Les points d'une arme : un tous les vingt-quatre millimètres pour chercher, puis tous ceux du voisinage, à sept millimètres, pour être juste. L'étoffe du fanion ne compte pas.
 F.fer=g=>garder(fers,g.uuid,()=>{
  const P=g.attributes.position.array,D=g.attributes.dye,I=g.index?g.index.array:null,n=(I?I.length:P.length/3)/3,mou=new Set([hue.cloth,hue.lining,hue.camp,hue.lin,hue.plumeA]),cases=new Map(),vus=new Set(),X=[],cle=(x,y,z,p)=>(Math.round(x/p)*2003+Math.round(y/p))*2003+Math.round(z/p)
  for(let i=0;i<n;i++){const a=(I?I[i*3]:i*3),b=(I?I[i*3+1]:i*3+1)*3,c=(I?I[i*3+2]:i*3+2)*3,o=a*3;if(P[o+2]>-.12||D&&mou.has(D.getX(a))&&Math.hypot(P[o],P[o+1])>.06)continue
   const l=Math.max(Math.hypot(P[b]-P[o],P[b+1]-P[o+1],P[b+2]-P[o+2]),Math.hypot(P[c]-P[o],P[c+1]-P[o+1],P[c+2]-P[o+2]),Math.hypot(P[c]-P[b],P[c+1]-P[b+1],P[c+2]-P[b+2])),m=Math.min(60,Math.max(1,Math.ceil(l/FIN)))
   for(let j=0;j<=m;j++)for(let k=0;k<=m-j;k++){const u=j/m,v=k/m,w=1-u-v,x=P[o]*w+P[b]*u+P[c]*v,y=P[o+1]*w+P[b+1]*u+P[c+1]*v,z=P[o+2]*w+P[b+2]*u+P[c+2]*v,f=cle(x,y,z,FIN);if(vus.has(f))continue;vus.add(f);const q=cle(x,y,z,PAS);let C=cases.get(q);if(!C)cases.set(q,C=[]);C.push(X.length);X.push(x,y,z)}}
  const W=new Float32Array(X),larges=[];for(const [q,C] of cases)larges.push([C[C.length>>1],q]);return {W,larges,cases}})
 // Le bord d'une tôle vue de face, dans la direction (c, q) : son rayon. La face avant au point (x, y) : sa hauteur.
 F.bord=(s,c,q)=>{let a=.12,b=.9;for(let i=0;i<11;i++){const r=(a+b)/2;if(F.viser(s,r*c,r*q,-1,0,0,1,1.03)<8)a=r;else b=r}return a}
 F.face=(s,x,y)=>{const h=F.viser(s,x,y,-1,0,0,1,1.05);return h>8?null:h-1}
 // De combien le tranchant (vers -x) s'écarte du manche à s mètres de la main.
 F.saillie=(f,s)=>{if(!f.fil){const L=f.fil=new Float32Array(132),W=f.W;for(let i=0;i<W.length;i+=3){const k=Math.round(-W[i+2]/.02);if(k>=0&&k<132&&-W[i]>L[k])L[k]=-W[i]}}const k=Math.min(130,Math.max(0,s/.02)),i=Math.floor(k);return f.fil[i]+(f.fil[i+1]-f.fil[i])*(k-i)}
 const VOISINS=[];for(let x=-1;x<2;x++)for(let y=-1;y<2;y++)for(let z=-1;z<2;z++)VOISINS.push((x*2003+y)*2003+z)
 const RECUL=.9,O={d:9,x:0,y:0,z:0,l:[0,0,0],n:0},proches=[]
 F.buter=(s,f,M,n)=>{
  const e=M.elements,W=f.W,nx=n.x,ny=n.y,nz=n.z,un=i=>{const a=W[i],b=W[i+1],c=W[i+2],x=e[0]*a+e[4]*b+e[8]*c+e[12],y=e[1]*a+e[5]*b+e[9]*c+e[13],z=e[2]*a+e[6]*b+e[10]*c+e[14],h=F.viser(s,x+nx*RECUL,y+ny*RECUL,z+nz*RECUL,-nx,-ny,-nz,RECUL+.5);if(h>8)return 9;const d=h-RECUL;if(d<O.d){O.d=d;O.x=x-nx*d;O.y=y-ny*d;O.z=z-nz*d;O.l[0]=a;O.l[1]=b;O.l[2]=c}return d}
  O.d=9;proches.length=0;for(const q of f.larges){const d=un(q[0]);if(d<O.d+.03)proches.push(d,q[1])}
  const bas=O.d;if(bas>8)return O;const faits=new Set();for(let i=0;i<proches.length;i+=2)if(proches[i]<bas+.022)for(const v of VOISINS){const q=proches[i+1]+v;if(faits.has(q))continue;faits.add(q);const C=f.cases.get(q);if(C)for(const j of C)un(j)}
  return O}
 F.sol=(f,M,hauteur)=>{const e=M.elements,W=f.W;O.d=9;for(const [i] of f.larges){const a=W[i],b=W[i+1],c=W[i+2],x=e[0]*a+e[4]*b+e[8]*c+e[12],y=e[1]*a+e[5]*b+e[9]*c+e[13],z=e[2]*a+e[6]*b+e[10]*c+e[14],d=y-hauteur(x,z);if(d<O.d){O.d=d;O.x=x;O.y=y;O.z=z;O.l[0]=a;O.l[1]=b;O.l[2]=c}}return O}
}
//@@ lamefeu.js
'use strict'
// La lame de feu. Il couche le fer sur son bouclier, il pèse, puis il tire : le feu naît du frottement, à l'endroit exact où les deux métaux se touchent, et nulle part ailleurs.
// Ensuite la lame flambe, il tourne, un cercle de feu jaillit du sable, et il se redresse au milieu des braises.
//   Le contact est tenu par frottoir.js, facette par facette. Ici on dit seulement où l'on veut toucher ; la main, le poignet et le coude se déduisent du contact, jamais l'inverse :
//   le dos se courbe, l'écu recule sous le poids puis repousse, et la lame ne décolle pas d'un cheveu, ni n'entre.
//   gestes : une partition par famille d'armes, u de 0 (le fer se pose) à 1 (il quitte le bord), dans le repère du corps (x à sa droite, y en haut, z derrière lui).
//     A la main de l'écu ; R l'écu tourné ; phi où l'on touche sur l'écu (tour de bordure, part du rayon) ; s où l'on touche sur le fer, en mètres depuis la main ;
//     D où pointe l'arme ; t le plat couché sur la tôle, et la poussée vers le dehors ; prise : de combien la main remonte le long de la hampe ;
//     cap : jusqu'où une longue hampe peut pointer de côté pendant la volte ; large : de combien elle s'écarte en se relevant ; face : de combien le fer tourne sur son manche une fois dressé ; pieds : l'appui, quand l'écu descend bas.
//   GRAND, SERRE : les mêmes instants pour les deux durées. La grande, six secondes et demie, à qui l'a payée ; la serrée, aux rivaux et aux plans trop brefs.
//   lamefeu13.contact : ce qui se touche en ce moment (sur l'écu, sur l'arme, dans le monde), pour les étincelles et pour l'essai.
const lamefeu13={contact:null,brasier:null,ruban:null,cercle:null,fil:null}
if(!R.software){
 const L13=lamefeu13,O=orages,A=apparat,L=entrees9,{film,piste,etape,alea,boum,clameur,onde,poussiere}=A.outils,{lin,lisse,pulse,cacher,naitre,forger,jourGrains,voile,uT,PREMUL,ruban9,AXE,HZ,secousse,doux}=O.outils13,{poudre,trace,trait}=O,jette=(...q)=>poudre.jette(...q),{ceil}=Math,w9=V()
 // ---- Le feu qui tient à l'arme : un vrai volume, calculé le long du regard. Les langues partent du fer, montent, et traînent derrière lui quand il bouge ----------------------------------
 // uA, uB : du bas au haut de ce qui brûle ; uVa, uVb : leur vitesse ; uForme : rayon en bas, en haut, hauteur des langues, force ; uFront : jusqu'où le feu a couru.
 const brasier=L13.brasier={m:null,u:{uVoile:voile,uT,uA:{value:V()},uB:{value:V()},uVa:{value:V()},uVb:{value:V()},uForme:{value:new T.Vector4(.09,.08,.42,1)},uFront:{value:0},uRayon:{value:1.2}}}
 brasier.sommet=`uniform vec3 uA,uB;uniform vec4 uForme;uniform float uRayon;varying vec3 vP;void main(){vec3 C=(uA+uB)*.5+vec3(0.,uForme.z*.42,0.),E=normalize(cameraPosition-C),D=vec3(viewMatrix[0][0],viewMatrix[1][0],viewMatrix[2][0]),H=vec3(viewMatrix[0][1],viewMatrix[1][1],viewMatrix[2][1]);C+=E*.22;vP=C+(D*position.x+H*position.y)*uRayon;gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.);}`
 brasier.image=`uniform sampler2D uVoile;uniform float uT,uFront,uRayon;
  // La carte de bruit est lue à une finesse choisie : dans une marche, celle que devine la carte graphique change d'un appareil à l'autre.
  #if __VERSION__>=300
  #define LU(c,n) textureLod(uVoile,c,n)
  #else
  #define LU(c,n) texture2D(uVoile,c)
  #endif
  uniform vec3 uA,uB,uVa,uVb;uniform vec4 uForme;uniform mat4 projectionMatrix;varying vec3 vP;
  vec3 B9;float BB,L9;
  // Combien ça brûle au point p, et à quelle hauteur de la langue. s : où sur le fer ; h : de combien la flamme s'en est élevée.
  vec2 feu(vec3 p){vec3 w=p-uA;float s0=clamp(dot(w,B9)/BB,0.,1.);vec3 vit=mix(uVa,uVb,s0),U=normalize(vec3(0.,1.,0.)-vit*.22);float BU=dot(B9,U),Bw=dot(B9,w),Uw=dot(U,w),det=BB*1.12-BU*BU,s=clamp((1.12*Bw-BU*Uw)/det,0.,1.),h=max(0.,dot(U,w-B9*s));vec3 r=w-B9*s-U*h;
   float al=s*L9,vif=smoothstep(uFront+.02,uFront-.14,s);if(vif<=0.)return vec2(0.);float T=uT,mont=abs(B9.y)/L9;
   float H=uForme.z*vif*(.42+1.25*LU(vec2(al*.62+.17,T*.33),1.).r)*(.55+.45*smoothstep(-.03,.22,s+.02))*(1.+.35*mont*s),v=h/max(H,.02);if(v>1.25)return vec2(0.);
   float R9=mix(uForme.x,uForme.y,s)*vif*(1.+.65*v)*(1.+.75*mont*s);if(dot(r,r)>pow(2.5*R9+.06+.45*h,2.))return vec2(0.); // trop loin du fer pour brûler : rien à lire
   float X=p.x*.82+p.z*.57,Z=p.z*.82-p.x*.57;vec4 n=LU(vec2(X*1.10+Z*.35,p.y*.50-T*.80),1.5),m=LU(vec2(Z*2.3+X*.9+.37,p.y*1.10-T*1.75),2.),k=LU(vec2(X*3.9-Z*1.7,p.y*1.9-T*2.7),2.5);
   r+=vec3(n.r-.5+.3*(m.b-.5),0.,m.r-.5+.3*(n.b-.5))*(.07+.55*h);float N=.44*n.r+.30*m.r+.26*k.g;return vec2(1.14-length(r)/max(R9,.004)-.10*v-.92*v*v+(N-.51)*(2.3+1.6*v),v);}
  void main(){B9=uB-uA;BB=max(dot(B9,B9),1e-4);L9=sqrt(BB);vec3 d=normalize(vP-cameraPosition),C=(uA+uB)*.5+vec3(0.,uForme.z*.42,0.),c=cameraPosition-C;float b=dot(c,d),q=b*b-dot(c,c)+uRayon*uRayon*.92;if(q<=0.)discard;q=sqrt(q);
   // Où le regard passe au plus près du fer : on ne marche qu'autour de là.
   vec3 w0=uA-cameraPosition;float bd=dot(B9,d),dd=dot(d,w0),sm=clamp((bd*dd-dot(B9,w0))/max(BB-bd*bd,.03*BB),0.,1.),tm=dd+bd*sm,demi=.17+max(uForme.x,uForme.y)*1.5+.30*uForme.z+.5*abs(bd)*abs(bd)/L9+.02*length(uVb),t0=max(.05,tm-demi),t1=tm+demi;
   const float N=32.;float pas=(t1-t0)/N,t=t0+pas*fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))+uT*37.7);vec3 S=vec3(0.);float A=0.,z=0.,zw=0.;
   for(int i=0;i<32;i++){vec2 f=feu(cameraPosition+d*t);float D=f.x;if(D>0.){float coeur=smoothstep(.50,1.15,D)*(1.-.80*smoothstep(.08,.80,f.y));vec3 e=mix(vec3(.90,.045,.002),vec3(1.,.20,.014),smoothstep(.02,.30,D));e=mix(e,vec3(1.,.43,.06),smoothstep(.30,.80,D));e=mix(e,vec3(1.,.80,.36),coeur);
     float a=min(.7,smoothstep(0.,.46,D)*pas*7.2);S+=(1.-A)*e*a*(1.2+1.1*coeur);z+=(1.-A)*a*t;zw+=(1.-A)*a;A+=(1.-A)*a*.78;if(A>.97)break;}t+=pas;}
   vec3 w=cameraPosition+d*tm-uA;float s=clamp(dot(w,B9)/BB,0.,min(1.,uFront)),g=length(w-B9*s-vec3(0.,.07,0.)),halo=exp(-g*g*10.)*smoothstep(0.,.2,uFront)*smoothstep(0.,.55,q/uRayon);
   S+=vec3(1.,.26,.04)*halo*.20;S*=uForme.w;A*=uForme.w;S=S/(1.+.10*max(S.r,S.g));if(max(S.r,A)<.0004)discard;
   gl_FragColor=vec4(linearToOutputTexel(vec4(S,1.)).rgb,A*.82);
   #if __VERSION__>=300
   {float k=zw>.001?z/zw:max(.05,tm);vec4 u=viewMatrix*vec4(cameraPosition+d*k,1.);gl_FragDepth=clamp((projectionMatrix[2][2]*u.z+projectionMatrix[3][2])/-u.z*.5+.5,0.,1.);}
   #endif
  }`
 naitre(()=>{brasier.m=cacher(new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({...PREMUL,uniforms:brasier.u,vertexShader:brasier.sommet,fragmentShader:brasier.image})));brasier.m.renderOrder=6})
 // Ce qui brûle sur chaque arme : [bas, haut] le long du manche, écart du côté du fer, rayons, hauteur des langues.
 const brule9={hands:[.0,.2,0,.12,.12,.35],sword:[.20,1,0,.125,.105,.66],sun:[.20,1,0,.130,.110,.68],spear:[.64,1,0,.100,.130,.66],axe:[.50,.93,-.10,.100,.195,.62],hammer:[.48,.86,0,.100,.255,.64]},A9=V(),B9=V()
 brasier.suivre=(p,S,d,force,front)=>{
  const m=brasier.m,U=brasier.u;if(!m)return;const [s0,s1,cote,r0,r1,h]=brule9[p.weapon]||brule9.sword,l=allonge9[p.weapon]||1.3,w=p.weapons?.[p.weapon]?.rotation.z||0,x=cote*cos(w),y=cote*sin(w),g=S.prise||0;p.sword.updateWorldMatrix(true,false);p.sword.localToWorld(A9.set(0,0,g-l*s0));p.sword.localToWorld(B9.set(x,y,g-l*s1))
  if(S.fA&&d>0){const k=1-Math.exp(-d*16);U.uVa.value.lerp(w9.subVectors(A9,S.fA).divideScalar(d).clampLength(0,9),k);U.uVb.value.lerp(w9.subVectors(B9,S.fB).divideScalar(d).clampLength(0,14),k)}else{U.uVa.value.set(0,0,0);U.uVb.value.set(0,0,0)}
  (S.fA??=V()).copy(A9);(S.fB??=V()).copy(B9);U.uA.value.copy(A9);U.uB.value.copy(B9);U.uForme.value.set(r0,r1,h,force);U.uFront.value=front*1.2;U.uRayon.value=A9.distanceTo(B9)*.5+h*1.15+.22;m.visible=force>.01&&front>.01
 }
 // ---- Le ruban : ce que l'arme laisse derrière elle quand elle tourne. Une nappe de feu qui monte, se déchire et s'éteint -----------------------------------------------------------------
 const ruban=L13.ruban={n:72,m:null,t:[],u:{uVoile:voile,uT,uVie:{value:.62},uForce:{value:1}}}
 ruban.sommet='attribute vec3 fil;varying vec3 q;varying float d9;uniform sampler2D uVoile;uniform float uT,uVie;void main(){q=fil;float u=clamp((uT-fil.x)/uVie,0.,1.);vec3 p=position;vec4 n=texture2D(uVoile,vec2(fil.z*.21,fil.y*.4-uT*.3));p.y+=u*(.16+.40*fil.y)+u*(n.r-.5)*.45;p.xz+=(n.gb-.5)*.35*u;vec4 v=viewMatrix*vec4(p,1.);d9=-v.z;gl_Position=projectionMatrix*v;}'
 ruban.image=`varying vec3 q;varying float d9;uniform sampler2D uVoile;uniform float uT,uVie,uForce;void main(){float u=(uT-q.x)/uVie;if(u<0.||u>=1.)discard;vec4 n=texture2D(uVoile,vec2(q.z*.115,q.y*.30+u*.16-uT*.10)),m=texture2D(uVoile,vec2(q.z*.36+.3,q.y*.85-uT*.42));
   float y=q.y,nait=smoothstep(0.,.9,q.z),y9=y+(m.r-.5)*.20+(n.g-.5)*.16,bord=smoothstep(.02,.34,y9)*smoothstep(1.04,.82,y9),f=.40*n.r+.36*m.r+.24*m.g,D=f*1.62+.30*(1.-u)*y*y-u*1.0-.36+.16*(1.-u);D*=bord*nait;float a=smoothstep(.02,.24,D);if(a<.01)discard;
   vec3 e=mix(vec3(.80,.045,.002),vec3(1.,.21,.016),smoothstep(.03,.22,D));e=mix(e,vec3(1.,.47,.075),smoothstep(.20,.42,D));e=mix(e,vec3(1.,.86,.50),smoothstep(.46,.86,D+.12*(1.-u)*y));a*=uForce*smoothstep(.3,1.,d9);
   gl_FragColor=vec4(linearToOutputTexel(vec4(e*(1.05+.6*smoothstep(.4,.8,D)),1.)).rgb*a,a*.62);}`
 naitre(()=>{const N=ruban.n,K=5,g=new T.BufferGeometry(),I=[];g.setAttribute('position',new T.BufferAttribute(new Float32Array(N*K*3),3));g.setAttribute('fil',new T.BufferAttribute(new Float32Array(N*K*3).fill(-1e4),3));for(let i=0;i<N-1;i++)for(let j=0;j<K-1;j++){const a=i*K+j;I.push(a,a+K,a+1,a+1,a+K,a+K+1)}g.setIndex(I);for(const k in g.attributes)g.attributes[k].setUsage(T.DynamicDrawUsage)
  ruban.m=cacher(new T.Mesh(g,new T.ShaderMaterial({...PREMUL,side:T.DoubleSide,uniforms:ruban.u,vertexShader:ruban.sommet,fragmentShader:ruban.image})));ruban.m.renderOrder=5;ruban.K=K})
 ruban.vide=()=>{ruban.t.length=0;ruban.long=0;if(ruban.m)ruban.m.visible=false}
 ruban.trace=(A,B,oui)=>{ // une position de plus, coupée en petits pas pour que l'arc reste rond
  const R9=ruban,L=R9.t,now=uT.value;if(oui){const q=L[0];if(q){const l=B.distanceTo(q.B),n=min(6,ceil(l/.16)),c0=S9(q),c1=S9({A,B});for(let i=1;i<=n;i++){const u=i/n;R9.long+=l/n;L.unshift({A:q.A.clone().lerp(A,u),B:arc9(q.B,B,c0,c1,u),t:mix(q.t,now,u),l:R9.long})}}else L.unshift({A:A.clone(),B:B.clone(),t:now,l:0});while(L.length>R9.n)L.pop()}
  while(L.length&&now-L.at(-1).t>R9.u.uVie.value)L.pop();const m=R9.m;if(!m)return;m.visible=L.length>1;if(!m.visible)return;const P9=m.geometry.attributes.position.array,F9=m.geometry.attributes.fil.array,K=R9.K;L.forEach((q,i)=>{for(let j=0;j<K;j++){const v=j/(K-1),o=(i*K+j)*3;P9[o]=mix(q.A.x,q.B.x,v);P9[o+1]=mix(q.A.y,q.B.y,v);P9[o+2]=mix(q.A.z,q.B.z,v);F9[o]=q.t;F9[o+1]=v;F9[o+2]=q.l}})
  m.geometry.setDrawRange(0,(L.length-1)*(K-1)*6);m.geometry.attributes.position.needsUpdate=m.geometry.attributes.fil.needsUpdate=true}
 // Entre deux positions de la pointe, on garde sa distance à l'épaule qui la porte : l'arc est rond, pas une corde.
 const S9=q=>q.A,arc9=(b0,b1,c0,c1,u)=>{const c=c0.clone().lerp(c1,u),x=b0.clone().sub(c0),y=b1.clone().sub(c1),l=mix(x.length(),y.length(),u);return x.lerp(y,u).normalize().multiplyScalar(l).add(c)}
 // ---- Le cercle : trois rideaux de flammes qui jaillissent du sable et retombent -----------------------------------------------------------------------------------------------------------
 const cercle=L13.cercle={m:null,u:{uVoile:voile,uT,uRayonC:{value:2},uHaut:{value:0},uForce:{value:1},uArc:{value:new T.Vector2(0,2)}}} // uArc : d'où part le feu (en tours), et de combien il a couru des deux côtés (1 : il s'est refermé)
 naitre(()=>{const N=72,M9=4,P9=[],F9=[],I=[];for(let c=0;c<3;c++)for(let i=0;i<=N;i++)for(let j=0;j<=M9;j++){P9.push(i/N*tau,j/M9,c);if(i<N&&j<M9){const a=(c*(N+1)+i)*(M9+1)+j;I.push(a,a+M9+1,a+1,a+1,a+M9+1,a+M9+2)}}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P9,3));g.setIndex(I)
  cercle.m=cacher(new T.Mesh(g,new T.ShaderMaterial({...PREMUL,side:T.DoubleSide,uniforms:cercle.u,
   vertexShader:'uniform sampler2D uVoile;uniform float uT,uRayonC,uHaut;uniform vec2 uArc;varying vec4 q;varying float t9;void main(){float a=position.x,y=position.y,c=position.z,t=a*.1591549,k=texture2D(uVoile,vec2(t*3.+c*.3,uT*.16)).r,dev=dot(normalize(cameraPosition.xz-modelMatrix[3].xz),normalize((modelMatrix*vec4(sin(a),0.,cos(a),0.)).xz)),loin=abs(fract(t-uArc.x+.5)-.5)*2.,nait=smoothstep(uArc.y+.015,uArc.y-.10,loin),tete=exp(-pow((uArc.y-.07-loin)*10.,2.))*step(uArc.y,1.05),h=uHaut*(.80+.75*k)*(1.-.14*c)*mix(1.30,.52,smoothstep(-.35,.75,dev))*nait*(1.+.55*tete),r=uRayonC+(c-1.)*.15-y*h*.10+.16*(texture2D(uVoile,vec2(t*5.+c*.2,y*.35-uT*.4)).g-.5)*(.4+y*2.);q=vec4(t,y,c,h);vec4 v=modelViewMatrix*vec4(sin(a)*r,y*h,cos(a)*r,1.);t9=abs(dot(normalize((viewMatrix*modelMatrix*vec4(sin(a),0.,cos(a),0.)).xyz),normalize(v.xyz)));gl_Position=projectionMatrix*v;}',
   fragmentShader:`varying vec4 q;varying float t9;uniform sampler2D uVoile;uniform float uT,uForce;void main(){float y=q.y,c=q.z;vec4 n=texture2D(uVoile,vec2(q.x*3.+c*.37,y*q.w*.34-uT*.42+c*.2)),m=texture2D(uVoile,vec2(q.x*9.+c*.11,y*q.w*.80-uT*1.02));float w=texture2D(uVoile,vec2(q.x*19.-c*.3,y*q.w*1.30-uT*1.8)).g,f=.46*n.r+.31*m.r+.23*w,D=f*1.95-.42-y*(.50+.30*n.b)-.95*y*y;float a=smoothstep(.0,.34,D)*smoothstep(-.02,.30,y+.10*(m.g-.5));if(a<.004)discard;
    vec3 e=mix(vec3(.80,.035,.001),vec3(1.,.19,.012),smoothstep(.03,.30,D));e=mix(e,vec3(1.,.40,.05),smoothstep(.30,.62,D));e=mix(e,vec3(1.,.74,.30),smoothstep(.62,1.0,D)*(1.-.7*y));a*=uForce*mix(.18,1.,smoothstep(.02,.34,t9));gl_FragColor=vec4(linearToOutputTexel(vec4(e*.92,1.)).rgb*a*.80,a*.62);}`})));cercle.m.renderOrder=5})
 // Le bruit du feu : un souffle grave qui respire, des craquements. L'embrasement, le fer qui crisse sur l'écu, le tour qui fend l'air.
 forger('feu',2.6,(x,n,h)=>{let a=0,b=0,k=0,f=.1;return (i,u,v)=>{const w=h();a+=(w-a)*.05;b+=(a-b)*.09;if(h()>.9988){k=.4+.6*abs(h());f=.02+.05*abs(h())}k*=1-f;return b*(5.2+1.6*sin(u*11+3*sin(u*4.7)))*min(1,u*5)*min(1,(1-v)*4)+(w-a)*k*.55}})
 forger('embrase',1.0,(x,n,h)=>{let a=0,b=0;return (i,u,v)=>{const w=h(),c=.02+.20*sin(PI*min(1,v*1.25))**2;a+=(w-a)*c;b+=(a-b)*c;return b*sin(PI*v**.55)**1.4*(1+.35*sin(u*63))*3+(w-a)*.05*(1-v)}})
 forger('crisse',.72,(x,n,h)=>{let a=0,b=0;return (i,u,v)=>{const w=h(),g=2700+900*v+260*sin(u*41),p=i*tau/HZ;a+=(w-a)*.6;return ((w-a)*.8+.28*sin(p*g+3*sin(p*331))+.16*sin(p*g*1.53+2*sin(p*517)))*sin(PI*min(1,v*1.02))**.6*(.55+.45*sin(u*260+4*sin(u*37)))}})
 // ================ Le geste ================================================================================================================================================================
 // L'épée et la lance se posent par le talon, la lame couchée, et toute la longueur passe sur la bordure, de sa droite jusqu'en haut : l'écu s'ouvre à gauche, la main recule vers la hanche.
 // La hache et le marteau pendent du poing : le fer se couche sur le bombé, descend en raclant et accroche la bordure.
 const gestes=L13.gestes={
  sword:{A:[[0,-.335,.335,-.54],[.5,-.40,.335,-.605],[1,-.48,.36,-.64],[1.2,-.52,.37,-.65]],R:[[0,.02,.02,-.04],[.5,0,.10,.04],[1,-.04,.18,.12],[1.2,-.05,.20,.14]],phi:[[0,-.30,.97],[.5,.30,.97],[1,.95,.97],[1.2,1.12,.97]],s:[[0,.46],[.5,.82],[1,1.27],[1.2,1.55]],D:[[0,-.88,.04,-.46],[.5,-.85,.22,-.47],[1,-.76,.42,-.50],[1.2,-.70,.48,-.52]],t:[[0,.55,.35],[1.2,.55,.55]],sens:1},
  axe:{face:2.36,cap:-.60,pieds:[-.20,.02,.18,.24],A:[[0,-.43,.15,-.59],[1,-.56,.21,-.59],[1.2,-.59,.22,-.58]],R:[[0,.0,-.08,-.16],[1,.02,.05,-.05],[1.2,.02,.07,-.03]],phi:[[0,1.44,.48],[.45,.35,.42],[.75,-.50,.97],[1,-.75,.97],[1.2,-.90,.97]],s:[[0,.80],[1,.98],[1.2,1.0]],D:[[0,-.72,-.62,-.32],[1,-.22,-.88,-.42],[1.2,-.10,-.90,-.44]],t:[[0,.32,0],[1,.50,.45],[1.2,.52,.5]],sens:-1},
  hammer:{face:2.20,cap:-.60,pieds:[-.20,.02,.18,.24],A:[[0,-.44,.20,-.58],[1,-.57,.23,-.59],[1.2,-.59,.24,-.58]],R:[[0,-.02,-.05,-.20],[1,.0,.02,-.02],[1.2,.0,.04,0]],phi:[[0,1.19,.48],[.45,.30,.45],[.75,-.35,.97],[1,-.62,.97],[1.2,-.78,.97]],s:[[0,.80],[1,.92],[1.2,.94]],D:[[0,-.60,-.58,-.55],[1,-.40,-.74,-.54],[1.2,-.30,-.78,-.55]],t:[[0,.36,0],[1,.62,.25],[1.2,.64,.3]],sens:-1}}
 gestes.sun=gestes.sword;gestes.spear={...gestes.sword,prise:.95,cap:-.42,large:.15,s:[[0,1.45],[.5,1.80],[1,2.24],[1.2,2.52]],D:[[0,-.88,.04,-.46],[.5,-.86,.18,-.47],[1,-.80,.32,-.51],[1.2,-.76,.36,-.54]]}
 const AIR=.004,OUVRE=.95,BRAS=.67 // l'air entre les deux métaux ; de combien la lame est ouverte avant de se poser ; jusqu'où un bras se tend
 // ---- Du contact à la main ------------------------------------------------------------------------------------------------------------------------------------------------------
 const un9=V(1,1,1),Me=new T.Matrix4(),Mi=new T.Matrix4(),Ma=new T.Matrix4(),e9=new T.Euler(),n9=V(),d9=V(),np=V(),f9=V(),b9=V(),h9=V(),x9=V(),y9=V(),z9=V(),q9=new T.Quaternion(),K={H:V(),q:new T.Quaternion(),D:V(),n:V(),ecu:V(),arme:V(),d:9}
 // L'écu et l'arme, dans le repère du corps : l'écu tel qu'il est posé en ce moment.
 const placer=(p,M)=>{const h=p.hands[0].hand,o=p.shield;return M.compose(x9.copy(h.position).add(o.position),o.quaternion,un9)}
 // Où doit être la main pour que l'arme touche l'écu à l'instant u du geste, puis ouverte de « ouvre » radians autour du poing. Rend K : main, orientation, et ce qui se touche.
 const resoudre=(p,Q,u,ouvre=0,prise=0)=>{
  const tole=frottoir13.tole(p.worn.ecu.m.geometry),fer=frottoir13.fer(p.weapons[p.weapon].children[0].geometry),[phi,part]=piste(Q.phi,u),c=cos(phi),s=sin(phi),r=frottoir13.bord(tole,c,s)*part,[sl]=piste(Q.s,u),[tau9,pousse]=piste(Q.t,u),e=frottoir13.saillie(fer,sl),x=r*c,y=r*s
  placer(p,Me);Mi.copy(Me).invert();K.D.set(...piste(Q.D,u)).normalize();n9.set(c*sin(pousse),s*sin(pousse),-cos(pousse));d9.copy(K.D).transformDirection(Mi)
  np.copy(n9).addScaledVector(d9,-n9.dot(d9)).normalize();f9.copy(np).multiplyScalar(cos(tau9)).addScaledVector(b9.crossVectors(d9,np),sin(tau9)*Q.sens);b9.crossVectors(d9,f9);if(b9.dot(np)>0)b9.negate() // b9 : le tranchant qui mord
  h9.set(x,y,frottoir13.face(tole,x,y)??-.07).addScaledVector(d9,-sl).addScaledVector(b9,-e);x9.copy(b9).negate();z9.copy(d9).negate();y9.crossVectors(z9,x9);Ma.makeBasis(x9,y9,z9).setPosition(h9)
  const o=frottoir13.buter(tole,fer,Ma,n9);K.d=o.d;if(o.d<8)h9.addScaledVector(n9,AIR-o.d);K.ecu.set(o.x,o.y,o.z);K.arme.set(...o.l);if(prise)h9.addScaledVector(d9,prise)
  q9.setFromRotationMatrix(Ma);if(ouvre)q9.premultiply(q8.setFromAxisAngle(b9.crossVectors(d9,np).normalize(),ouvre));K.n.copy(n9);K.H.copy(h9).applyMatrix4(Me);K.q.setFromRotationMatrix(Me).multiply(q9);return K}
 const q8=new T.Quaternion(),q7=new T.Quaternion(),m9=new T.Matrix4()
 // Un dernier regard : quoi que demande la pose, le fer ne rentre pas dans l'écu. Rend l'air qui restait avant de corriger.
 const garder=(p,H,q,prise)=>{const tole=frottoir13.tole(p.worn.ecu.m.geometry),fer=frottoir13.fer(p.weapons[p.weapon].children[0].geometry);Ma.compose(z9.copy(H).addScaledVector(y9.set(0,0,1).applyQuaternion(q),prise),q,un9).premultiply(Mi.copy(placer(p,Me)).invert());const o=frottoir13.buter(tole,fer,Ma,n9);if(o.d<AIR&&o.d>-.5)H.addScaledVector(z9.copy(n9).transformDirection(Me),AIR-o.d);return o.d}
 // La main va où le contact la demande ; le bras, le poing et la lame suivent.
 const tenirBras=(p,H,q)=>{const m=p.hands[1];poseArm(m,H.clone(),.25,p.outfit!=='armure');p.sword.quaternion.copy(q);p.body.updateWorldMatrix(true,false);m.hand.updateWorldMatrix(false,true);p.lame?.set(0,0,-1).transformDirection(p.sword.matrixWorld);const e=p.elan9;if(e){e.q.copy(q);const v=m.hand.position;e.fin[12]=v.x;e.fin[13]=v.y;e.fin[14]=v.z}if(figurines.pret)tenir(p,0)}
 // Le frottement n'est pas régulier : l'arme part, accroche, repart, accroche encore, puis file. En part du temps, en part du chemin.
 const accrocs=[[0,.045],[.13,.115],[.25,.150],[.36,.27],[.55,.52],[.64,.575],[.82,.82],[1,1],[1.14,1.2]]
 const chemin=(Q,X)=>X<Q.tire?.045*ease((X-Q.touche)/(Q.tire-Q.touche))**1.6:piste(accrocs,(X-Q.tire)/(Q.lache-Q.tire))[0]
 // L'écu encaisse : un recul qui s'amortit, à la pose et quand la lame s'en va. Une formule, pas un ressort : le même mouvement quel que soit le nombre d'images.
 const rebond=x=>x<=0?0:Math.exp(-x*8)*sin(x*25)
 // Sans bouclier, la pointe laboure le sol en arc devant lui : le silex du sable fait le reste.
 const labour={b:[[0,.18,.02,-.50],[.5,.52,-.02,-.44],[1,.74,.02,-.16],[1.2,.78,.10,-.06]],l:[[0,.95,-.40],[.5,.05,-.44],[1,-1.05,-.40],[1.2,-1.35,-.20]]}
 // Ce que garde le point touché d'une image à l'autre : où, sur l'écu et sur l'arme, vers où est le dehors, à quelle vitesse cela glisse.
 const noter=(p,S,ou,u,d,sol)=>{const C=S.contact??={ecu:V(),arme:V(),monde:V(),n:V(),D:V(),u:0,v:0,sol};C.v=mix(C.v,d>1e-4&&S.la?min(2.4,ou.distanceTo(sol?C.monde:C.ecu)/d*.6+(sol?0:C.arme.distanceTo(K.arme)/d*.6)):0,part14(.35));S.la=1;C.u=u;C.D.copy(p.lame||C.D);L13.contact=C;return C}
 // Le fer sur l'écu. L'écu est tenu par la partition tant que l'arme est là, puis il revient à la main. Rend vrai s'il a posé le bras.
 const frotterEcu=(p,S,Q,X,G)=>{
  const w9b=p.weapons[p.weapon],prise=G.prise||0,tard=G.face?.10:0,u=chemin(Q,X),kE=etape(Q.vient,mix(Q.vient,Q.touche,.8),X)*(1-etape(Q.lache+.10,Q.lache+.55,X))
  if(kE>0){const o=p.shield.rotation,[rx,ry,rz]=piste(G.R,clamp(u,0,1.2)),c=.10*rebond(X-Q.touche)-.16*rebond(X-Q.lache);o.set(mix(o.x,rx,kE)+.5*c*kE,mix(o.y,ry,kE)+c*kE,mix(o.z,rz,kE))}
  S.prise=prise*etape(Q.vient,mix(Q.vient,Q.touche,.7),X)*(1-etape(Q.lache+.02,Q.lache+.26,X));w9b.position.z=S.prise
  const k=etape(Q.vient,mix(Q.vient,Q.touche,.66),X)*(1-etape(Q.lache+.02+tard,Q.lache+.20+tard,X));if(k<=0&&!(X>Q.vient&&X<Q.haut+.1))return kE>0
  const pose=X<Q.touche?1-lisse(mix(Q.vient,Q.touche,.35),Q.touche,X)**2.4:0,quitte=max(0,(X-Q.lache-tard)/.16),ouvre=OUVRE*pose+1.1*quitte*quitte;if(k>0)w9b.rotation.z*=1-k
  placer(p,Me);n9.set(0,0,-1);const H=S.H??=V(),q=S.q??=new T.Quaternion();H.copy(p.hands[1].hand.position);q.copy(p.sword.quaternion);if(k>0){resoudre(p,G,u,ouvre,S.prise);if(tard)K.H.x+=.30*ease((X-Q.lache)/.16) // une arme lourde pend sous le poing : il s'écarte d'abord, elle ne pivote qu'ensuite, et la queue du manche passe à côté de l'épaule
   // Un grand écu éloigne la main : l'écu et l'arme se rapprochent ensemble de l'épaule, un peu plus bas pour passer sous le heaume ; le contact n'en sait rien.
   const A9=p.hands[1].shoulder.position,trop=K.H.distanceTo(A9)-BRAS;if(trop>0){x9.subVectors(A9,K.H).setLength(trop);x9.y-=.35*trop;y9.copy(K.H).add(x9);const t2=y9.distanceTo(A9)-BRAS;if(t2>0)x9.add(y9.subVectors(A9,y9).setLength(t2));K.H.add(x9);const g=p.hands[0];poseArm(g,g.hand.position.clone().addScaledVector(x9,k),0,p.outfit!=='armure')}
   H.lerp(K.H,k);q.slerp(K.q,k)}
  const vrai=X>=Q.touche&&X<=Q.lache;if(!vrai)S.air=garder(p,H,q,S.prise);tenirBras(p,H,q)
  if(vrai){p.shield.updateWorldMatrix(true,true);const C=noter(p,S,K.ecu,u,S.dX||0,false);C.ecu.copy(K.ecu);C.arme.copy(K.arme);C.monde.copy(K.ecu).applyMatrix4(p.worn.ecu.m.matrixWorld);C.n.copy(K.n).transformDirection(p.shield.matrixWorld);frotter(p,S,C,S.dX||0)}
  return true}
 // Sans bouclier, au ras du sol : la main monte ou descend jusqu'à ce que le fer ne fasse que toucher.
 const labourer=(p,S,Q,X)=>{
  const k=etape(Q.vient,mix(Q.vient,Q.touche,.8),X)*(1-etape(Q.lache,Q.lache+.2,X));if(k<=0)return false;const m=p.weapons[p.weapon].children[0],fer=frottoir13.fer(m.geometry),u=chemin(Q,X),H=S.H??=V();m.updateWorldMatrix(true,false)
  H.copy(p.hands[1].hand.position);H.y+=(AIR+.05*(1-lisse(Q.vient,Q.touche,X))-frottoir13.sol(fer,m.matrixWorld,level).d)*k;tenirBras(p,H,(S.q??=new T.Quaternion()).copy(p.sword.quaternion))
  if(X>=Q.touche&&X<=Q.lache){m.updateWorldMatrix(true,false);const o=frottoir13.sol(fer,m.matrixWorld,level),C=noter(p,S,w9.set(o.x,o.y,o.z),u,S.dX||0,true);C.monde.copy(w9);C.ecu.copy(w9);C.arme.set(...o.l);C.n.set(0,1,0);frotter(p,S,C,S.dX||0)}
  return true}
 // La pointe au ras du sable : l'arme s'incline autour du poing jusqu'à ce que son point le plus bas soit à « haut » mètres du sol. k : de combien on l'y mène ; à zéro, on l'empêche seulement d'y entrer.
 const raser=(p,S,haut,k)=>{
  const m=p.weapons[p.weapon].children[0],fer=frottoir13.fer(m.geometry),q=S.q??=new T.Quaternion();q.copy(p.sword.quaternion);p.body.getWorldQuaternion(q7).invert();let but=null,bouge=false
  for(let i=0;i<4;i++){p.sword.quaternion.copy(q);p.sword.updateWorldMatrix(true,true);const o=frottoir13.sol(fer,m.matrixWorld,level);but??=max(.012,mix(o.d,haut,k));const e=but-o.d;if(abs(e)<.002||e<0&&k<=0)break;p.sword.getWorldPosition(x9);const dx=o.x-x9.x,dz=o.z-x9.z,l=max(.25,hypot(dx,dz));q.premultiply(q8.setFromAxisAngle(y9.set(-dz/l,0,dx/l).normalize().applyQuaternion(q7),clamp(e/l,-.6,.6)));bouge=true}
  if(bouge)tenirBras(p,(S.H??=V()).copy(p.hands[1].hand.position),q);return bouge}
 L13.apres=(p,S)=>{
  const Q=S.Q,X=S.X,G=S.geste,ecu=S.quoi==='ecu'&&p.shield.visible&&!!p.worn?.ecu;L13.contact=null;if(!G||!p.armed||!p.sword.visible)return
  let fait=false;const o=S.tourne;if(ecu&&o?.[0]>0){const r=p.shield.rotation;r.set(mix(r.x,o[1],o[0]),mix(r.y,o[2],o[0]),mix(r.z,o[3],o[0]));fait=true}
  if(G.face){const w=p.weapons[p.weapon].rotation;w.z=mix(w.z,G.face,etape(Q.lache+.04,Q.lache+.34,X))} // le tranchant, une fois l'arme dressée, regarde devant et dehors : il ne mord pas le heaume
  if(ecu?frotterEcu(p,S,Q,X,G):S.quoi==='sol'&&labourer(p,S,Q,X))fait=false
  // Pendant la volte et tant qu'il est bas, le fer ne rentre pas dans le sable ; à la fin du tour, il vient le frapper.
  if(X>Q.tour[0]-.15&&X<Q.releve[1]+.1&&raser(p,S,.012,etape(Q.tour[1]-.20,Q.tour[1]-.03,X)*(1-etape(Q.releve[0],Q.releve[0]+.22,X))))fait=false
  if(fait&&figurines.pret)tenir(p,0)}
 {const a0=animate;animate=function(p,d){a0(p,d);const S=A.en;if(S?.p===p&&S.cle==='flammes')L13.apres(p,S)}}
 // ---- Ce que le frottement arrache ----------------------------------------------------------------------------------------------------------------------------------------------
 // Le trait incandescent : la bordure et le tranchant rougissent là où ils ont frotté, puis refroidissent. Deux lignes, un seul dessin ; chacune tient à son métal et bouge avec lui.
 const fil=L13.fil={max:72,m:null,B:null,L:[[],[]],u:{uVoile:voile,uT,uForce:{value:1},uDevant:{value:.035}}}
 naitre(()=>{
  const N=(fil.max+2)*2,I=[];for(let i=0;i<N-1;i++){const o=i*2;I.push(o,o+1,o+2,o+1,o+3,o+2)}const r=ruban9(N,I);fil.B=r.B
  fil.m=cacher(new T.Mesh(r.g,new T.ShaderMaterial({...PREMUL,side:T.DoubleSide,uniforms:fil.u,vertexShader:trait.sommet,fragmentShader:`varying vec4 q;uniform sampler2D uVoile;uniform float uT,uForce;
   void main(){float c=min(1.25,q.z*uForce);if(c<.012||q.w<.0005)discard;float n=texture2D(uVoile,vec2(q.y*2.3,q.x*.13+uT*.05)).r-.5,x=abs(q.x)+n*.40,h=max(0.,1.-abs(q.x)),coeur=smoothstep(.62,.16,x),halo=h*h*h;
    vec3 k=mix(vec3(.30,.010,.0),vec3(1.,.10,.006),smoothstep(.04,.36,c));k=mix(k,vec3(1.,.36,.04),smoothstep(.34,.64,c));k=mix(k,vec3(1.,.80,.44),smoothstep(.62,.95,c));
    vec3 l=k*(coeur*(.30+1.55*c)+halo*.34*c);gl_FragColor=vec4(linearToOutputTexel(vec4(l,1.)).rgb,coeur*min(1.,c*1.8)*.6);}`})));fil.m.renderOrder=5})
 fil.vide=()=>{for(const l of fil.L)l.length=0;if(fil.m)fil.m.visible=false}
 // Un point de plus, au repère du métal ; coupe : la ligne s'interrompt quand le contact saute d'une bosse à l'autre.
 fil.point=(i,v,n,now,pas=.008,force=1)=>{const l=fil.L[i],q=l.at(-1),x=v.x+n.x*.003,y=v.y+n.y*.003,z=v.z+n.z*.003,e=q?hypot(x-q[0],y-q[1],z-q[2]):9;if(e<pas){q[3]=now;q[5]=max(q[5],force);return}l.push([x,y,z,now,e>.09,force]);if(l.length>fil.max)l.shift()}
 const v8=V();fil.montrer=(p,now,froid)=>{const m=fil.m;if(!m)return;m.visible=fil.L.some(l=>l.length>1);if(!m.visible)return;const {position:P9,avant:A8,apres:Z8,tour:T8}=fil.B;let o=0;const X8=fil.X??=new Float32Array((fil.max+2)*3)
  fil.L.forEach((l,i)=>{const Mw=(i?p.weapons[p.weapon]?.children[0]:p.worn?.ecu?.m)?.matrixWorld;if(!l.length||!Mw)return;const n=l.length;l.forEach((q,j)=>{v8.set(q[0],q[1],q[2]).applyMatrix4(Mw);X8[j*3]=v8.x;X8[j*3+1]=v8.y;X8[j*3+2]=v8.z})
   for(let j=-1,lon=0;j<=n;j++,o++){const c=clamp(j,0,n-1),a=j<1||l[c][4]?c:c-1,b=j<0||j>=n-1||l[c+1]?.[4]?c:c+1,nu=j<0||j===n;if(c!==a)lon+=hypot(X8[c*3]-X8[a*3],X8[c*3+1]-X8[a*3+1],X8[c*3+2]-X8[a*3+2]);const age=now-l[c][3],ch=nu?0:l[c][5]*Math.exp(-age*froid[i])*(1+.10*sin(now*31+c*2.1)),bout9=min(1,min(c,n-1-c)/2+.35)
    for(let k=0;k<2;k++){const s=(o*2+k)*3,t9=(o*2+k)*4;for(let e=0;e<3;e++){P9.array[s+e]=X8[c*3+e];A8.array[s+e]=X8[a*3+e];Z8.array[s+e]=X8[b*3+e]}T8.array[t9]=k*2-1;T8.array[t9+1]=nu||l[c][4]?0:(i?.021:.026)*bout9;T8.array[t9+2]=lon;T8.array[t9+3]=ch}}})
  m.geometry.setDrawRange(0,max(0,(o-1)*6));for(const k in fil.B){const q=fil.B[k];q.clearUpdateRanges?.();q.addUpdateRange?.(0,o*2*q.itemSize);q.needsUpdate=true}}
 // La gerbe : elle part du point touché, dans le sens où le fer est tiré et vers le dehors. Plus il glisse vite, plus elle est fournie.
 const gerbe=(S,C,n,{v0=2.2,v1=7.2,ouvert=.40,taille=1,vie=1}={})=>{const {x,y,z}=C.monde,{n:N,D}=C;for(let i=0;i<n;i++){const v=alea(v0,v1),t9=alea(.15,.85),e=()=>alea(-ouvert,ouvert),k=alea(.25,.95);jette(2,x,y,z,(N.x*k-D.x*t9+e())*v,(N.y*k-D.y*t9+alea(-.12,.62))*v,(N.z*k-D.z*t9+e())*v,alea(.009,.019)*taille,alea(.30,.95)*vie,Math.random()<.28?0xfff0d0:0xffb04a,{w:S.sol,dans:-alea(S.dX||.016)})}}
 const frotter=(p,S,C,d)=>{
  const Q=S.Q,X=S.X,now=uT.value,tire=X>Q.tire,v=C.v,{x,y,z}=C.monde;S.frotte=now;S.tire13=tire
  if(!S.choc){S.choc=1;gerbe(S,C,doux?8:26,{v0:1.2,v1:5.4,ouvert:.85,taille:.95,vie:.8});jette(6,x+C.n.x*.04,y+C.n.y*.04,z+C.n.z*.04,0,0,0,.72,.13,0xff9c48,{w:doux?.18:.5});jette(8,x+C.n.x*.06,y+C.n.y*.06,z+C.n.z*.06,0,0,0,.46,.09,0xffecc4,{w:doux?.4:.95})}
  if(!C.sol)fil.point(0,C.ecu,b9.copy(K.n),now,.008,tire?1:.55);fil.point(1,C.arme,b9.set(-1,0,0),now,.012,tire?1:.5)
  S.gr=(S.gr||0)+d*(tire?90+430*min(1,v/1.0):46*lisse(Q.touche+.12,Q.tire,X))*(doux?.4:1);{const n=floor(S.gr);S.gr-=n;gerbe(S,C,n,tire?{}:{v0:1,v1:3.2,vie:.7})}
  if((S.ec=(S.ec||0)-d)<0){S.ec=.034;const f=tire?.5+.5*min(1,v):.35*lisse(Q.touche,Q.tire,X);if(f>.05){jette(6,x+C.n.x*.03,y+C.n.y*.03,z+C.n.z*.03,0,0,0,alea(.34,.52)*(.5+f*.5),.085,0xff9436,{w:.55*f});jette(8,x+C.n.x*.05,y+C.n.y*.05,z+C.n.z*.05,0,0,0,alea(.26,.44)*(.5+f*.5),.065,0xffe2a8,{w:.8*f})}}
  if(tire&&(S.fu=(S.fu||0)-d)<0){S.fu=.055;jette(9,x,y-.015,z,0,0,0,alea(.09,.17),alea(.22,.40),0xffffff,{w:.8});if(Math.random()<.45)jette(4,x,y+.05,z,alea(-.1,.1),alea(.3,.6),alea(-.1,.1),alea(.08,.14),alea(.7,1.2),0x5a5250,{w:.22,p:.7});jette(3,x,y,z,alea(-.5,.5)-C.D.x*.5,alea(.1,.9),alea(-.5,.5)-C.D.z*.5,alea(.010,.020),alea(.6,1.3),0xff8a2e,{p:.5})}}
 // ================ L'entrée ================================================================================================================================================================
 //   jour : la lumière baisse ; vient : l'arme vient vers l'écu ; touche : elle s'y pose ; tire : après avoir pesé, elle part ; lache : elle quitte le bord ; haut : elle flambe, dressée, il respire ;
 //   tour : un tour complet ; releve : il se redresse ; ralenti : la vitesse des étincelles quand la lame s'en va, et le temps que cela dure ; retombe : combien de temps le cercle tient, puis s'éteint ; court : ce qu'il met à se refermer.
 const GRAND={jour:[.05,1.30],vient:.80,touche:1.30,tire:1.76,lache:3.02,haut:3.62,tour:[4.16,4.94],releve:[5.42,6.02],ralenti:[.30,.55],retombe:[.62,1.60],court:.46,T:6.5}
 const SERRE={jour:[0,.36],vient:.06,touche:.34,tire:.44,lache:1.10,haut:1.34,tour:[1.46,2.02],releve:[2.42,2.95],ralenti:[.6,.2],retombe:[.42,1.17],court:.34,T:3.6}
 // La pose, piste par piste : chaque main, la lame et le corps ont leur courbe. Pendant le frottement, la main de l'arme et la lame viennent du contact ; ici, seulement d'où elles partent et où elles vont.
 const NOMS=['rx','ry','rz','tx','ty','bas','py'],pose9={
  grand:Q=>{const [T0,T1]=Q.tour,L9=Q.lache,H=Q.haut,[R0,R1]=Q.releve;return {
   b:[[0,.558,.055,-.292],[.46,.68,-.06,-.24],[.92,.58,.34,-.50],[Q.touche-.06,.64,.28,-.55],[Q.tire,.70,.26,-.54],[L9,.76,.34,-.32],[L9+.14,.84,.40,-.38],[L9+.32,.84,.50,-.42],[H,.66,.50,-.47],[T0-.20,.62,.54,-.45],[T0,.90,.44,-.02],[T1,.80,.10,-.28],[T1+.16,.70,-.04,-.30],[R0,.70,-.03,-.29],[R1,.62,.33,-.50],[Q.T,.62,.35,-.50]],
   a:[[0,-.544,.165,-.37],[.50,-.56,.06,-.30],[L9,-.50,.36,-.60],[L9+.22,-.74,.34,-.42],[H,-.78,.20,-.16],[T0-.18,-.78,.18,-.14],[T0,-.72,.14,-.24],[T1-.16,-.88,.30,.04],[T1+.16,-.90,.24,.08],[R0,-.88,.24,.04],[mix(R0,R1,.45),-.84,.42,-.22],[R1,-.66,.24,-.38],[Q.T,-.63,.21,-.38]],
   l:[[0,-.337,.44],[.46,-.74,-.34],[.92,-.26,1.16],[Q.touche-.08,.90,.12],[Q.tire,1.06,.10],[L9,.96,.44],[L9+.18,.18,.88],[H,-.06,1.46],[T0-.20,-.06,1.48],[T0,-1.70,.42],[T1,-1.05,-.24],[T1+.16,-.92,-.40],[R0,-.92,-.40],[R0+.32,-.70,.50],[R1,-.10,1.38],[Q.T,-.10,1.42]],
   o:[[L9+.55,0,0,.36,0],[T0-.10,0,0,.36,0],[T1-.22,1,.05,1.12,.10],[R0,1,.05,1.08,.12],[R1-.06,0,0,.36,0]],
   c:[[0,0,0,0,-.04,0,0,0],[.50,-.08,.02,0,-.30,.02,.03,0],[.92,.02,.10,.0,-.10,-.04,.0,.01],[Q.touche-.08,-.07,.22,.02,-.20,-.10,.05,0],[Q.touche+.06,-.15,.25,.03,-.18,-.14,.11,-.01],[Q.tire-.10,-.23,.27,.04,-.02,-.16,.16,-.02],[mix(Q.tire,L9,.5),-.10,.02,.0,.02,-.04,.13,0],[L9,.05,-.32,-.05,.08,.16,.07,.01],[L9+.16,.11,-.38,-.05,.16,.14,.03,.02],[H,.10,-.10,-.01,.06,-.10,0,.03],[T0-.20,.07,.0,0,.0,-.12,.02,.02],[T0,.02,-.42,0,.04,.10,.13,0],[T1,-.16,.10,0,.04,0,.24,0],[T1+.16,-.25,.0,0,.03,-.04,.31,0],[R0,-.23,0,0,.08,-.02,.30,0],[R1,.05,0,0,-.04,0,.05,.01],[Q.T,.04,0,0,.02,0,.04,.01]],
   s:[[0,-.02,.04,.04,-.02],[.42,-.10,-.10,.12,.14],[Q.tire-.30,-.12,-.18,.14,.24],[L9+.14,-.12,-.04,.14,.20],[T1-.02,-.12,-.20,.12,.26],[R0+.10,-.08,-.10,.10,.16]]}},
  serre:Q=>{const [T0,T1]=Q.tour,L9=Q.lache,H=Q.haut,[R0,R1]=Q.releve;return {
   b:[[0,.58,.30,-.46],[Q.touche-.03,.64,.28,-.55],[Q.tire,.70,.26,-.54],[L9,.76,.34,-.32],[L9+.12,.84,.44,-.40],[H,.68,.50,-.45],[T0,.90,.44,-.02],[T1,.80,.10,-.28],[T1+.12,.70,-.04,-.30],[R0,.70,-.03,-.29],[R1,.62,.33,-.50],[Q.T,.62,.34,-.50]],
   a:[[0,-.50,.18,-.40],[L9,-.50,.36,-.60],[L9+.12,-.68,.34,-.46],[H,-.74,.20,-.22],[T0,-.72,.14,-.24],[T1-.12,-.88,.30,.04],[T1+.12,-.90,.24,.08],[R0,-.88,.24,.04],[mix(R0,R1,.45),-.84,.42,-.22],[R1,-.68,.24,-.34],[Q.T,-.66,.22,-.35]],
   l:[[0,.10,.90],[Q.touche-.05,.90,.12],[Q.tire,1.06,.10],[L9,.96,.44],[L9+.10,.18,.92],[H,-.25,1.30],[T0,-1.70,.42],[T1,-1.05,-.24],[T1+.12,-.92,-.40],[R0,-.92,-.40],[R0+.22,-.70,.50],[R1,-.06,1.36],[Q.T,-.06,1.38]],
   o:[[L9+.30,0,0,.36,0],[T0-.02,0,0,.36,0],[T1-.16,1,.05,1.12,.10],[R0,1,.05,1.08,.12],[R1-.04,0,0,.36,0]],
   c:[[0,-.02,.10,0,-.10,0,.04,0],[Q.tire-.04,-.20,.26,.04,-.04,-.14,.14,-.02],[L9,.04,-.28,-.05,.08,.14,.07,.01],[H,.08,-.12,0,.06,-.04,.02,.02],[T0,.02,-.42,0,.04,.08,.12,0],[T1,-.16,.10,0,.04,0,.24,0],[T1+.12,-.25,0,0,.02,-.03,.30,0],[R0,-.23,0,0,.06,0,.29,0],[R1,.05,0,0,-.05,0,.05,0],[Q.T,.04,0,0,0,0,.05,0]],
   s:[[0,-.08,-.06,.10,.08],[Q.tire-.06,-.12,-.18,.14,.24],[T1-.02,-.12,-.20,.12,.26],[R0+.06,-.06,-.06,.06,.12]]}}}
 // Un heaume à bec ou à museau dépasse loin devant le visage : la tête se relève juste assez pour que l'écu et le fer passent dessous. devant : de combien il dépasse ; gueule : il descend
 // devant la poitrine (le dragon du tournoi), là où l'écu devrait venir. Lu une fois sur sa forme.
 const tetes13=new WeakMap(),teteDe=p=>{const g=p.worn?.heaume?.m?.geometry;if(!g)return {devant:0,gueule:false};let o=tetes13.get(g);if(!o){const P=g.attributes.position;let v=0,b=0;for(let i=0;i<P.count;i++){const y=P.getY(i),z=-P.getZ(i);if(y>-.45&&y<.15&&z>v)v=z;if(y<-.45&&z>b)b=z}tetes13.set(g,o={devant:clamp(v-.60,0,.30),gueule:b>.70})}return o}
 const poses=new Map(),poseDe=Q=>{let q=poses.get(Q);if(!q)poses.set(Q,q=pose9[Q===GRAND?'grand':'serre'](Q));return q}
 // La pose de l'instant : la main de l'écu suit la partition du contact tant que le fer y est ; sans bouclier, l'arme laboure le sol.
 const mener=(p,S,X)=>{
  const m=p.mise9,Q=S.Q,G=poseDe(Q);if(!m)return;m.b=piste(G.b,X);m.a=piste(G.a,X);let l=piste(G.l,X);const c=piste(G.c,X);NOMS.forEach((k,i)=>{m[k]=c[i]});for(const o of G.s)if(X>=o[0])m.s=o.slice(1);if(S.geste?.pieds&&S.quoi==='ecu'&&X>Q.vient-.2&&X<Q.lache+.14)m.s=S.geste.pieds.slice()
  const kE=S.geste?etape(Q.vient,mix(Q.vient,Q.touche,.8),X)*(1-etape(Q.lache,Q.lache+.24,X)):0
  if(kE>0){const u=clamp(chemin(Q,X),0,1.2);if(S.quoi==='ecu'){const a9=piste(S.geste.A,u),t9=min(1,S.tete.devant/.2)*(1-ease(u/.4)),r=.055*rebond(X-Q.touche)-.075*rebond(X-Q.lache);a9[1]-=.06*t9;a9[2]-=.02*t9;m.a=m.a.map((v,i)=>mix(v,a9[i],kE));m.a[2]+=r*kE}else{const b=piste(labour.b,u),w=piste(labour.l,u);m.b=m.b.map((v,i)=>mix(v,b[i],kE));l=l.map((v,i)=>mix(v,w[i],kE))}}
  if(S.tete.devant>0&&S.quoi==='ecu')m.tx=mix(m.tx,max(m.tx,.95*S.tete.devant),min(1,S.tete.devant*4)*etape(mix(Q.vient,Q.touche,.2),Q.touche-.04,X)*(1-etape(Q.lache+.08,Q.lache+.40,X)))
  // Peser, c'est trembler un peu ; et une pose que l'on tient respire.
  const pese=S.geste?etape(Q.touche,Q.tire,X)*(1-etape(Q.lache-.1,Q.lache+.05,X)):0,tient=etape(Q.haut-.1,Q.haut+.1,X)*(1-etape(Q.tour[0]-.2,Q.tour[0],X))+etape(Q.releve[1]-.1,Q.releve[1]+.2,X);if(pese>0){m.rz+=.010*pese*sin(X*47);m.a[1]+=.004*pese*sin(X*53+1)}if(tient>0){const s=sin(X*3.4);m.py+=.010*tient*s;m.rx+=.016*tient*s;m.b[1]+=.012*tient*sin(X*3.4-.5);l=[l[0]+.03*tient*sin(X*2.1),l[1]+.02*tient*sin(X*2.7+1)]}
  {const r=etape(Q.tour[1]-.1,Q.tour[1]+.06,X)*(1-etape(Q.releve[0]+.08,Q.releve[1],X));m.b[0]+=.10*r+(S.geste?.large||0)*sin(PI*etape(Q.releve[0]-.05,Q.releve[1]+.12,X));m.b[1]+=.08*r;m.b[2]-=.05*r} // bas sur ses jambes, le pommeau passe à côté du genou ; la hampe se relève au large de la hanche
  if(S.geste?.face){const k=etape(Q.lache+.1,Q.haut,X)*(1-etape(Q.tour[0]-.1,Q.tour[0],X))+etape(Q.releve[0],Q.releve[1],X);m.b[0]+=.07*k}
  if(S.geste?.cap){const k=etape(Q.tour[0]-.3,Q.tour[0],X)*(1-etape(Q.releve[0],Q.releve[1],X));l[0]=mix(l[0],max(l[0],S.geste.cap),k)} // une longue hampe dépasse loin derrière la main : on la porte plus en avant, elle passe à côté du dos
  S.tourne=piste(G.o,X);if(p.point)p.point=l}
 // Un point de l'arme, de la garde (0) à la pointe (1), la main où qu'elle soit sur la hampe.
 const bout13=(p,S,s,v=V())=>p.sword.localToWorld(v.set(0,0,(S.prise||0)-(allonge9[p.weapon]||1.3)*mix(.22,1,s)))
 // De S vers le monde : s à sa droite, f devant lui, y au-dessus du sable.
 const la=(S,s,f,y)=>[S.x-f*sin(S.h)+s*cos(S.h),S.sol+y,S.z-f*cos(S.h)-s*sin(S.h)]
 const teinte13=new T.Color(),chaleur13=new T.Color(0xff9c5c) // la lisière : froide et de dos tant qu'il fait nuit, puis chaude et de face quand le feu prend
 const flamber=(Q,o)=>({...o,T:Q.T,Q,film:film([0,{w:0}],[Q===GRAND?.24:.10,{}],[Q.T,{}]),
  debut(p,S){O.debut(p,S);const U=O.voute.u;U.uAxe.value.set(S.x+AXE*sin(S.h),S.z+AXE*cos(S.h));U.uOuvre.value=0;U.uPlat.value=0;U.uTour.value=.16;U.uCharge.value=0;for(const e of U.uEclair.value)e.set(0,0,.01,0);U.uNoir.value.copy(lin(0x0d0912));U.uGris.value.copy(lin(0x2f2030));U.uClair.value.copy(lin(0x8a5a4c));if(O.voute.m)O.voute.m.visible=true
   S.Q=Q;S.dX=0;S.prise=0;S.tete=teteDe(p);S.contact=null;S.la=S.choc=0;S.quoi=!p.armed?'':hasShield(p)&&p.worn?.ecu&&!S.tete.gueule?'ecu':'sol';S.geste=S.quoi?gestes[p.weapon]||gestes.sword:null;while(S.geste&&L13.loger([[p,'flammes']])); // à l'étal d'Aubin, rien n'a pu être rangé d'avance : c'est fait ici, entre deux images
   ruban.vide();fil.vide();S.fA=S.fB=null;S.rayon9=clamp((allonge9[p.weapon]||1.3)*.62+1.12,1.75,2.55);S.trempe0=p.cloak.userData.trempe?.value.x;if(cercle.m){cercle.m.position.set(S.x,S.sol+.01,S.z);cercle.m.rotation.y=S.h}},
  pas(p,S,X,d){
   S.dX=d;const F=S.feu9,U=O.voute.u,[TOUR0,TOUR1]=Q.tour,LACHE=Q.lache,noir=etape(...Q.jour,X),tourne=X>TOUR0&&X<TOUR1,sol9=X>TOUR1-.05,s0=sin(S.h),c0=cos(S.h),vac=.82+.13*sin(X*37)+.09*sin(X*61+1),[f0,f1,cote]=brule9[p.weapon]||brule9.sword,l=allonge9[p.weapon]||1.3,C=S.contact
   // Le feu suit le frottement, un temps derrière lui ; quand la lame se dégage, il court d'un trait jusqu'à la pointe.
   const passe=C&&!C.sol?clamp((-C.arme.z/l-f0)/(f1-f0)):1,gerbe9=etape(LACHE,LACHE+.24,X);S.front=X<LACHE?max(S.front||0,min(.80*lisse(Q.tire+.14*(LACHE-Q.tire),LACHE,X),max(0,passe-.05))):mix(S.front||0,1,etape(LACHE,LACHE+.30,X));if(X<Q.tire)S.front=0;const front=S.front
   mener(p,S,X)
   const tour9=etape(TOUR0,TOUR1,X);p.h=S.h-tau*tour9;if(tourne&&p.point){const k=sin(PI*tour9),h=cos(p.h+p.point[0]-S.h+.25);p.point[1]=mix(p.point[1],.16-.62*min(1,1.4/l)*h,min(1,k*1.8));if(p.mise9)p.mise9.b[1]+=.10*k-.22*k*h}
   // Le temps des choses qui volent : il s'étire quand la lame quitte le bord, et quand le cercle jaillit.
   O.rythme=sol9?mix(.50,1,etape(TOUR1+.1,TOUR1+.9,X)):X>LACHE?mix(Q.ralenti[0],1,etape(LACHE+.06,LACHE+.06+Q.ralenti[1],X)):1
   // Le jour se voile ; c'est le feu qui éclaire, d'en face et d'en bas. Pendant le frottement, la seule lumière est au point touché.
   const b=bout13(p,S,.7),R9=S.rayon9,jaillit=sol9?etape(TOUR1-.05,TOUR1+.13,X)*(1-.93*etape(TOUR1+Q.retombe[0],TOUR1+Q.retombe[1],X)):0,chaud=front*.55+.45*gerbe9+jaillit,eclat=doux?0:pulse(X,LACHE,.02,.11),choc=doux?0:pulse(X,Q.touche+.01,.015,.13),kF=X>LACHE?1:min(1,front*2.2);U.uBouche.value=.98*noir
   F.lampes=[[b.x-s0*.80,max(b.y+.02,S.sol+.85),b.z-c0*.80,0xff7a30,(2.9*front+3.7*gerbe9)*(1-.5*sin(PI*tour9))*(1-.55*min(1,jaillit))*vac,6.5],[S.x-s0*1.55,S.sol+.90,S.z-c0*1.55,0xff6420,jaillit*12*vac,8]]
   if(C&&X>=Q.touche&&X<LACHE+.30){const q=C.monde,k=1-etape(LACHE+.06,LACHE+.30,X),f=X<Q.tire?.55*lisse(Q.touche,Q.tire,X):X<LACHE?1.25+1.9*min(1,C.v):3.2,B9=F.lampes[0],n=C.n;F.lampes[0]=[mix(B9[0],q.x+n.x*.62-s0*.12,k),mix(B9[1],q.y+n.y*.4+.10,k),mix(B9[2],q.z+n.z*.62-c0*.12,k),0xff9a4c,mix(B9[4],f*(doux?1:alea(.82,1.12)),k)+5*eclat+3.4*choc,6]}
   Object.assign(F,{hemi:mix(1,.58-.14*kF,noir)+.25*eclat+.08*choc,soleil:mix(1,.12,noir),froid:mix(1,mix(.70,.30,kF),noir)+chaud*.36*vac,teinte:.80*noir,teinteS:.5*noir,cielC:0x7a6a9c,solC:0x7a4a38,soleilC:0xffb27a,froidC:teinte13.setHex(0x9fb6e8).lerp(chaleur13,kF).getHex(),ciel:.95*noir,palette:{zenith:0x120d1a,milieu:0x261a2a,bas:0x4a2f34,halo:0x5a3630},brume:0x3a2630,fond:0x241a2a,nuit:.55*noir,expo:mix(1,.98-.06*kF,noir),reflet:mix(1,.36,noir)+.10*chaud,froidDe:[mix(s0*6+c0*6,-s0*9,kF),mix(6,2.4,kF),mix(c0*6-s0*6,-c0*9,kF)],roulis:X<LACHE?mix(.035,-.035,etape(0,LACHE,X)):X<TOUR0?mix(-.05,.02,etape(LACHE,TOUR0,X)):-.03*Math.exp(-(X-TOUR1)*4)*(X>TOUR1?1:0)})
   S.air9=sol9&&X<TOUR1+Q.retombe[0]+.3?{x:S.x,y:S.sol+1.4,z:S.z,r:1.95,force:.78*min(1,jaillit*1.3)*(1-etape(TOUR1+Q.retombe[0]+.05,TOUR1+Q.retombe[0]+.3,X))}:{x:b.x,y:b.y+.85,z:b.z,r:1,force:.55*(X<TOUR0?gerbe9*(1-etape(TOUR0-.1,TOUR0,X)):etape(TOUR1+Q.retombe[0]+.3,TOUR1+Q.retombe[0]+.7,X))} // au-dessus du fer : la lame, elle, reste droite
   poudre.u.uLampe.value.set(b.x,b.y,b.z,.6);poudre.u.uLampeC.value.set(1.5,.55,.14).multiplyScalar((.7*front+jaillit*1.6)*vac);jourGrains(mix(1,.14,noir),mix(1,.34,noir));poudre.u.uVentP.value.set(.9,0,-.4)
   if(p.vent9){p.vent9[0]=.08+.08*noir+.26*gerbe9*Math.exp(-max(0,X-LACHE)*1.1)+(sol9?.55*Math.exp(-(X-TOUR1)*1.6)+.10*etape(TOUR1+.8,TOUR1+1.5,X):0);p.vent9[1]=.25*sin(X*2.1);p.vent9[2]=1+gerbe9}chevelure.vent=S.crins9+.8*gerbe9;clameur(X>LACHE?1.4:.3);tribunes.chut=.85*etape(.1,Q.touche,X)*(1-etape(LACHE,LACHE+.15,X))
   if(p.cloak.userData.trempe&&front>.2)p.cloak.userData.trempe.value.x=trempes.braise
   // Les bruits : le jour qui baisse, le fer qui se pose, la pierre à feu, le feu qui prend, le tour.
   S.passe9('nuit',.02,()=>foley(320,120,.6,.16));S.passe9('vient',Q.vient,()=>foley(700,1500,.34,.12));S.passe9('touche',Q.touche-.01,()=>{foley(3400,900,.06,.42);tone(1560,1320,.20,'triangle',.10);tone(2410,2380,.35,'sine',.035);boum(120,.16,.22);secousse(.55)})
   if(Q.tire-Q.touche>.2)S.passe9('pese',Q.touche+.10,()=>{S.pese=O.jouer('crisse',{gain:.20,vitesse:.62,fondu:.12});foley(190,90,.5,.22)})
   S.passe9('racle',Q.tire-.02,()=>{S.pese?.taire(.08);S.racle=O.jouer('racle',{gain:.60,vitesse:1.34/(LACHE-Q.tire+.06)});O.jouer('embrase',{gain:.34,vitesse:.72,dans:.3})})
   S.une('lache',LACHE,()=>{S.racle?.taire(.05);O.jouer('embrase',{gain:1.0,vitesse:.95});S.bruit=O.jouer('feu',{gain:.75,fondu:.25});tone(2380,2350,1.1,'sine',.075);tone(3570,3530,.8,'sine',.04);tone(1210,1190,.7,'triangle',.05);foley(5200,1400,.10,.40);boum(88,.34,.45);secousse(.9);cheer(1.2)
    if(C){const {x,y,z}=C.monde;gerbe(S,C,doux?26:84,{v0:2.6,v1:9,ouvert:.62,taille:1.1,vie:1.25});jette(6,x+C.n.x*.05,y+C.n.y*.05,z+C.n.z*.05,0,0,0,1.2,.20,0xffa040,{w:doux?.2:.55});jette(8,x+C.n.x*.08,y+C.n.y*.08,z+C.n.z*.08,0,0,0,.88,.17,0xffe8bc,{w:.90});for(let i=0;i<16;i++)jette(3,x,y,z,alea(-1.2,1.2),alea(.2,2),alea(-1.2,1.2),alea(.012,.026),alea(.9,1.9),i%2?0xff7a22:0xffb347,{p:.6})}})
   S.passe9('tour',TOUR0,()=>{O.jouer('embrase',{gain:.85,vitesse:1.1});foley(1500,300,.6,.3);secousse(.4)})
   // La pointe frappe le sable : l'anneau part de là, court des deux côtés et se referme derrière lui.
   S.une('cercle',TOUR1-.04,()=>{const q=bout13(p,S,1);S.arc=Math.atan2(q.x-S.x,q.z-S.z);S.rayon9=clamp(hypot(q.x-S.x,q.z-S.z)-.06,1.70,2.55);S.cours=0;boum(74,.5,.7);foley(2600,300,.22,.34);O.jouer('embrase',{gain:1.15,vitesse:.8});O.jouer('feu',{gain:.8,vitesse:.86,dans:.25,fondu:.2});secousse(1.3);cheer(1.6);trace.poser(1,S.x,S.z,S.h,S.rayon9/.80);onde(S.x,S.z,S.rayon9*1.5,.6)
    const x=S.x+sin(S.arc)*S.rayon9,z=S.z+cos(S.arc)*S.rayon9;poussiere(x,z,{n:9,v:1.6,taille:.30,force:.40,haut:.35,rayon:.22});for(let i=0;i<(doux?14:44);i++){const h=S.arc+alea(-1.1,1.1),v=alea(1.2,5);jette(2,x,S.sol+.05,z,sin(h)*v,alea(1,5),cos(h)*v,alea(.010,.022),alea(.4,1.0),i%4?0xffb04a:0xfff0d0,{w:S.sol})}})
   if(S.cours!==undefined){const u=clamp((X-TOUR1+.04)/Q.court),f1=1-(1-u)**1.7,R1=S.rayon9;if(f1>S.cours){S.nc=(S.nc||0)+(f1-S.cours)*130;while(S.nc>1){S.nc--;const h=S.arc+(Math.random()<.5?-1:1)*PI*mix(S.cours,f1,alea()),r=R1*alea(.94,1.04),v=alea(.2,1.5),e=Math.random();jette(3,S.x+sin(h)*r,S.sol+alea(.05,.5),S.z+cos(h)*r,sin(h)*v,alea(1.2,4.2),cos(h)*v,alea(.016,.036),alea(1.1,2.3),e<.33?0xffb347:0xff7a22,{p:.5});if(e<.36)jette(2,S.x+sin(h)*R1,S.sol+.08,S.z+cos(h)*R1,sin(h)*v*2.6,alea(1,4.5),cos(h)*v*2.6,alea(.012,.024),alea(.5,1.1),0xffb35a,{w:S.sol});if(e>.89)jette(4,S.x+sin(h)*R1,S.sol+.45,S.z+cos(h)*R1,sin(h)*.5,alea(.4,.9),cos(h)*.5,alea(.4,.7),alea(1.3,2.1),0x57504e,{w:.42,p:.9})}S.cours=f1}}
   S.une('releve',Q.releve[0]+.05,()=>{foley(900,260,.40,.22);foley(420,150,.5,.14)})
   // Le feu tient à l'arme et suit son élan ; le trait incandescent refroidit ; les flammèches et les braises se détachent, la fumée monte.
   S.image9=e=>{const f=X<LACHE?.78*etape(Q.tire+.10,Q.tire+.5*(LACHE-Q.tire),X):mix(.78,1,gerbe9);brasier.suivre(p,S,e,p.armed||X>LACHE?f:0,front);brasier.u.uForme.value.z*=X<LACHE?.46:.46+.26*gerbe9+.44*etape(LACHE+.05,LACHE+.5,X)+(tourne?.12:0);fil.u.uForce.value=1-etape(TOUR0-.2,TOUR0+.2,X);fil.montrer(p,uT.value,[X<LACHE?.55:1.15,X<LACHE?.9:2.6]);ruban.trace(brasier.u.uA.value,brasier.u.uB.value,X>TOUR0+.02&&X<TOUR1+.12)}
   if(front>.05&&p.armed){const k9=X<LACHE?.55:1,q=V(),pris=(z,c=cote)=>p.sword.localToWorld(q.set(c,0,(S.prise||0)-l*z));S.br=(S.br||0)+d*(tourne?150:46)*front*k9;while(S.br>1){S.br--;pris(mix(f0,mix(f0,f1,front),alea()),cote*alea(.6,1.2));const vb=brasier.u.uVb.value;jette(3,q.x+alea(-.05,.05),q.y+alea(.02,.2),q.z+alea(-.05,.05),alea(-.35,.35)+vb.x*.10,alea(.5,1.5),alea(-.35,.35)+vb.z*.10,alea(.012,.026),alea(.7,1.6),Math.random()<.4?0xffb347:0xff7a22,{p:.8})}
    S.fl=(S.fl||0)+d*7*front*k9;while(S.fl>1){S.fl--;pris(mix(f0,mix(f0,f1,front),alea(.3,1)));jette(4,q.x,q.y+.5,q.z,alea(-.1,.1),alea(.4,.7),alea(-.1,.1),alea(.13,.24),alea(.9,1.5),0x4d4644,{w:.26,p:.8})}}
   // Le cercle au sol : il jaillit, tient, retombe, et laisse ses braises.
   const m=cercle.m,r9=etape(TOUR1-.05,TOUR1+.22,X),cours=S.cours||0;if(m){m.visible=jaillit>.02&&cours>0&&X<TOUR1+Q.retombe[1]+.15;cercle.u.uArc.value.set((S.arc-S.h)/tau,cours*1.16);cercle.u.uRayonC.value=S.rayon9;cercle.u.uHaut.value=1.15*jaillit*(1+.35*Math.exp(-max(0,X-TOUR1)*6));cercle.u.uForce.value=min(1,jaillit*2.2)}
   if(sol9){trace.u.uFront.value=.72+.28*r9;trace.u.uChaud.value=clamp(1.25-(X-TOUR1)*.42)*min(1,cours*1.4);trace.u.uLueur.value.set(.9,.26,.05).multiplyScalar(jaillit*.7*vac*cours);if(cours>.9&&X<Q.T-.3){S.bs=(S.bs||0)+d*34;while(S.bs>1){S.bs--;const h=alea(tau),R9=S.rayon9;jette(3,S.x+sin(h)*R9,S.sol+.06,S.z+cos(h)*R9,alea(-.2,.2),alea(.3,1.2),alea(-.2,.2),alea(.010,.022),alea(.8,1.7),0xff8a2e,{p:.7})}}}
   p.gaze?.(X>LACHE-.05||front>.5?0xffa62e:S.yeux0??0xffc048);if(X>LACHE&&(S.lu=(S.lu||0)-d)<0){S.lu=.07;p.head.localToWorld(w9.set(0,.03,-.56));jette(6,w9.x,w9.y,w9.z,0,0,0,.42,.13,0xff8a2a,{w:.36})}
   O.pas(p,S,X,d)
  },
  vue(p,S,X){
   // Il se campe et tout s'assombrit ; tout près, le fer sur la bordure, les yeux derrière ; sous la lame qui flambe ; un grand recul pour le tour ; au ras du cercle, lui au milieu.
   const c=S.cote9||0,[TOUR0,TOUR1]=Q.tour,LACHE=Q.lache,haut=clamp((1.2-camera.aspect)/.75)
   if(X<Q.touche-.10){const k=ease(X/Q.touche);return {phi:mix(.34,.20,k),D:mix(4.3,3.5,k),y:mix(.46,.62,k),vise:mix(1.20,1.12,k),f:mix(43,41,k),cote:c*.14}}
   if(X<LACHE+.04){const k=lisse(Q.touche-.10,LACHE+.04,X),e=ease(k),q=S.quoi==='sol'?[.10,.35,.62]:[mix(-.10,-.14,e),.45,mix(1.14,1.24,e)],D=mix(2.55,2.15,e)*(1+.42*haut),w=mix(.30,-.20,k);return {oeil:la(S,q[0]-D*sin(w),q[1]+D*cos(w),mix(.86,.98,e)),but:la(S,...q),f:mix(37,36,k)+12*haut}}
   if(X<TOUR0){const k=etape(LACHE+.04,TOUR0,X),r=doux?0:Math.exp(-(X-LACHE)*7);return {phi:mix(-.12,-.24,k),D:mix(3.7,4.5,k)-.25*r,y:mix(.30,.40,k),vise:mix(1.72,1.62,k),f:mix(51,49,k)+3*r,cote:c*.12}}
   const k=etape(TOUR0,TOUR1+.2,X),j=etape(TOUR1+Q.retombe[0]-.1,Q.T-.1,X),r=pulse(X,TOUR1,.02,.12)*(doux?0:1);return {phi:mix(mix(-.12,-.34,k),-.48,j),D:mix(mix(5.6,6.0,k),4.7,j)+.35*r,y:mix(mix(.85,.62,k),.36,j),vise:mix(mix(1.22,1.25,k),1.55,j),f:mix(mix(47,46,k),44,j)+4*r,cote:c*mix(.4,.9,j)}},
  fin(p,S){p.h=S.h;L13.contact=null;for(const k in p.weapons)p.weapons[k].position.z=0;if(S.trempe0!==undefined&&p.cloak.userData.trempe)p.cloak.userData.trempe.value.x=S.trempe0;for(const m of [brasier.m,cercle.m])if(m)m.visible=false;ruban.vide();fil.vide();O.fin(p,S)}})
 // Le fer qui racle : un grain de bruit et trois voix de métal, dont la force et la hauteur suivent les accrocs du geste.
 {const pas9=[];for(let i=0;i<=64;i++)pas9.push(max(0,(piste(accrocs,(i+.5)/65)[0]-piste(accrocs,(i-.5)/65)[0])*65));const fort=max(...pas9);forger('racle',1.34,(x,n,h)=>{let a=0,b=0,q=0,s=0;return (i,u,v)=>{const w=h(),k=v*64,j=floor(k),e=mix(pas9[j],pas9[min(64,j+1)],k-j)/fort;s+=(e-s)*.004;a+=(w-a)*(.25+.45*s);b+=(a-b)*.06;q+=tau*(1500+1500*s+160*sin(u*37))/HZ;return ((a-b)*(.55+.45*sin(u*230+5*sin(u*41)))*1.1+.24*sin(q+3*sin(q*.137))+.15*sin(q*1.51+2*sin(q*.211))+.09*sin(q*2.33))*(.10+.95*s)*min(1,i/500)*min(1,(1-v)*30)}})}
 L.flammes=Object.assign(flamber(GRAND,{bref:.7,dit:5.10,seul:3.10}),{name:'Lame de feu',price:240,note:'Le fer mord le bord de l’écu, s’embrase, et trace un cercle de feu.',court:flamber(SERRE,{bref:.7,dit:2.12,seul:.52})})
 // Prêt avant l'heure : la tôle de l'écu et les points de l'arme se rangent au menu, un par petit pas.
 L13.loger=(L9=[a,b].map(p=>[p,A.de(p)]))=>{for(const [p,k] of L9)if(k==='flammes'&&p.worn?.ecu&&p.weapons?.[p.weapon]){const e=p.worn.ecu.m.geometry,g=p.weapons[p.weapon].children[0].geometry;if(!frottoir13.pret(e)){frottoir13.tole(e);return true}if(p.armed&&!frottoir13.pret(g)){frottoir13.fer(g);return true}}return false}
 naitre(()=>{if(typeof aisance!=='object'||!aisance.loge)return;const l0=aisance.loge;aisance.loge=()=>l0()||!!figurines.pret&&!roam.active&&L13.loger()})
}
//@@ tournette.js
'use strict'
// La tournette. Pour aménager, la pièce se regarde comme une maquette posée sur un plateau de potier : l'œil en fait le tour, toujours autour du même point du sol.
// Rien d'autre ne bouge : ni le décor, ni le sol, ni ce que l'on tient. Un doigt sur un meuble le déplace ; un doigt à côté fait tourner la vue ; deux doigts la
// rapprochent, et le sol reste sous eux ; « Vue de départ » la remet en place. La même vue sert à la feuille de Pernelle et à la mise en place, dedans comme dehors :
// on passe de l'une à l'autre sans que l'œil bouge. Devant un mur (accroche.js), l'œil a son propre plan ; il retrouve celui-ci en revenant.
// Repère : celui de la pièce, origine au milieu du sol. c : d'où l'on regarde (PI : du sud) ; p : de combien on surplombe ; l : à quelle distance ; x, y, z : le point fixe.
const tournette13={la:false,seance:false,salle:'',v:null,but:null,depart:null,doigts:new Map(),elan:null,doux:.17,t:0,leve:false,
 tour:3.4,montee:1.7, // ce que tourne, et ce que lève, un doigt qui traverse l'écran, en radians
 pres:3.4,sol:.55,    // le plus près que l'on vienne ; hauteur du point fixe
 degage:{cour:7.8}}   // en plein air : jusqu'où l'œil s'éloigne du milieu sans entrer chez un voisin (panorama.js)
{
 const T9=tournette13,D9=T9.doigts,horloge=()=>typeof performance==='object'?performance.now():0
 T9.ouverte=()=>!!roomNow&&(sheet?.tab==='amenager'||pastime?.kind==='nid') // on aménage
 T9.actif=()=>T9.ouverte()&&!(pastime?.kind==='nid'&&accrocher9.plan==='mur')
 // ---- L'œil ------------------------------------------------------------------------------------------
 const borne=p=>T9.leve?clamp(p,-.34,.30):clamp(p,.24,1.36)
 // En plein air, l'œil reste dans un cercle dégagé : quand on descend, il se rapproche au lieu de reculer dans une maison.
 const rayon=(c,x,z)=>{const G=T9.degage[roomNow.k]??roomNow.degage13;if(!G)return 1e9;const s=sin(c),k=cos(c),e=x*k-z*s;return sqrt(max(1,G*G-e*e))-x*s-z*k}
 const longueur=q=>max(T9.pres,min(q.l,rayon(q.c,q.x,q.z)/max(.08,cos(q.p))))
 T9.longueur=longueur
 // Le point du sol sous un point de l'écran, pour une vue donnée : ni la caméra du moment ni son retard n'y entrent.
 T9.sous=(q,X,Y)=>{
  const u=camera.view?.enabled?camera.view:null,s=innerWidth/innerHeight,h=Math.tan(camera.fov*PI/360),nx=(2*(X+(u?.offsetX||0))/innerWidth-1)*h*s,ny=(1-2*(Y+(u?.offsetY||0))/innerHeight)*h,l=longueur(q),sc=sin(q.c),cc=cos(q.c),sp=sin(q.p),cp=cos(q.p)
  const dx=-sc*cp+nx*cc-ny*sc*sp,dy=-sp+ny*cp,dz=-cc*cp-nx*sc-ny*cc*sp;if(dy>-.03)return null;const k=(q.y+l*sp)/-dy;return [q.x+l*sc*cp+dx*k,q.z+l*cc*cp+dz*k]}
 // La vue de départ : la pièce entière, de trois quarts, à côté de la feuille si elle est ouverte. Plus l'écran est étroit, plus on la regarde de haut.
 T9.mesurer=()=>{
  const r=roomNow,s=max(.25,innerWidth/innerHeight),debout=(innerWidth<=680&&innerHeight>innerWidth*.8),h=Math.tan(49*PI/360),X=h*s*(sheet&&!debout?.6:1),Y=h*(sheet&&debout?.54:1),c=PI-(s<1?.22:.40),W=r.w/2,D=r.d/2,q={c,p:.92,l:12,x:0,y:T9.sol,z:0}
  for(const p of [.92,.98,1.04,1.10,1.16,1.22]){
   const sc=sin(c),cc=cos(c),sp=sin(p),cp=cos(p);let l=0;for(const [x,z] of [[-W,-D],[W,-D],[W,D],[-W,D]])l=max(l,x*sc*cp-q.y*sp+z*cc*cp+max(abs(x*cc-z*sc)/X,abs(-x*sc*sp-q.y*cp-z*cc*sp)/Y))
   l=clamp(l*(sheet?.76:.90),6.5,19);q.p=p;q.l=l;if(longueur(q)>=l*.93)break}
  q.l=longueur(q);return q}
 const loin=()=>T9.depart.l*1.3
 // Plus on est près, plus le point fixe peut s'écarter du milieu ; de loin, il y revient : la pièce ne se perd jamais.
 const tenir=q=>{const r=roomNow,l=longueur(q),m=clamp((T9.depart.l-l)/(T9.depart.l-T9.pres)*1.7),X=m*(r.w/2-.5),Z=m*(r.d/2-.5);q.x=clamp(q.x,-X,X);q.z=clamp(q.z,-Z,Z)}
 const approcher=(k,m0,m1=m0)=>{const q=T9.but,g=m0&&T9.sous(q,...m0);q.l=clamp(longueur(q)*k,T9.pres,loin());const n=m1&&T9.sous(q,...m1);if(g&&n){q.x+=g[0]-n[0];q.z+=g[1]-n[1]}tenir(q)}
 T9.remettre=()=>{if(!T9.but)return;const d=T9.depart,c=T9.but.c;Object.assign(T9.but,d,{c:c+angleDiff(d.c,c),y:T9.but.y});T9.elan=null;T9.doux=.20;foley(520,300,.05,.07)}
 // Les plafonds ne se voient que d'en dessous : tant que l'on choisit les siens, l'œil descend dans la pièce et lève la tête ; ensuite il remonte où il était.
 T9.regarder=haut=>{if(!T9.ouverte()||!!haut===T9.leve||!T9.but)return;T9.leve=!!haut;T9.elan=null;T9.doux=.20;if(haut){T9.avant={...T9.but};Object.assign(T9.but,{p:-.16,l:max(4.6,roomNow.d*.62),x:0,z:roomNow.d*.10,y:min(2.5,roomNow.h*.74)})}else Object.assign(T9.but,T9.avant)}
 T9.viser=plan=>{if(T9.but){T9.but.y=plan==='plafond'?1.75:T9.sol;if(plan==='plafond')T9.but.p=min(T9.but.p,.86)}} // ce qui pend se prend au-dessus du sol
 // À chaque image, juste avant que la caméra se place : c'est ici, et nulle part ailleurs, que la vue bouge pendant que l'on aménage.
 T9.placer=()=>{
  if(!T9.ouverte()){if(T9.seance)fermer();return}
  const cle=roomNow.k+(innerWidth>innerHeight?' ':'|');if(!T9.seance||T9.salle!==cle){T9.seance=true;T9.salle=cle;T9.la=T9.leve=false;T9.depart=T9.mesurer();T9.but={...T9.depart};T9.elan=null;D9.clear()}
  if(!T9.actif()){T9.la=false;D9.clear();montrer(false);return}
  const q=T9.but,f=voulu()/zoom
  if(!T9.la){const p=toTown(a.x+focus.x,a.z+focus.z);T9.v={c:q.c+angleDiff(yaw-gateAngle,q.c),p:pitch,l:reach,x:p.x-roomNow.x,y:a.floor+1.217+focus.y+.62*high,z:p.z-roomNow.z};T9.la=true;T9.doux=.17;T9.t=t} // on part d'où l'œil se trouve
  const d=T9.d=clamp(t-T9.t,0,.1),v=T9.v,e=T9.elan;T9.t=t
  if(e&&!D9.size){q.c+=e.c*d;q.p=borne(q.p+e.p*d);const k=Math.exp(-d/.15);e.c*=k;e.p*=k;if(abs(e.c)+abs(e.p)<.02)T9.elan=null}
  T9.doux=D9.size?min(T9.doux,.05):T9.doux+(.05-T9.doux)*min(1,d*1.1);const k=1-Math.exp(-d/T9.doux);for(const n of ['c','p','x','y','z'])v[n]+=(q[n]-v[n])*k;v.l*=(longueur(q)/v.l)**k
  const l=T9.leve?v.l:min(v.l,max(T9.pres,rayon(v.c,v.x,v.z)/max(.08,cos(v.p)))),w=toWorld(roomNow.x+v.x,roomNow.z+v.z)
  yaw=gateAngle+v.c;pitch=v.p;reach=l;zoom=l/f;focus.x=w.x-a.x;focus.z=w.z-a.z;focus.y=v.y-a.floor-1.217-.62*high
  if(sheet)Object.assign(sheet,{yaw,zoom,pitch});else if(pastime.shot)Object.assign(pastime.shot,{yaw,pitch,zoom,x:focus.x,y:focus.y,z:focus.z})
  montrer(abs(q.c-T9.depart.c)>.05||abs(q.p-T9.depart.p)>.04||abs(longueur(q)/T9.depart.l-1)>.04||hypot(q.x,q.z)>.1)
 }
 // On a fini : la vue de promenade revient en douceur, au lieu de sauter dans le dos du chevalier.
 function fermer(){const v=T9.v;if(T9.la&&v&&roomNow&&!sheet&&!speech&&!pastime){pitch=v.p;zoom=v.l/(voulu()/zoom);kept={zoom:roomNow.zoom||7.06,pitch:.30}}T9.seance=T9.la=T9.leve=false;T9.fin=t+1.5;T9.elan=null;D9.clear();montrer(false)}
 {const image=roam.draw;roam.draw=function(){T9.placer();return image.call(this)}}
 // ---- Les doigts -------------------------------------------------------------------------------------
 T9.pose=(e,tapis=null)=>{D9.set(e.pointerId,{x:e.clientX,y:e.clientY,x0:e.clientX,y0:e.clientY,t0:horloge(),franc:D9.size>0,seul:!D9.size,tapis,L:[]});for(const q of D9.values())if(D9.size>1){q.franc=true;q.seul=false}T9.elan=null;try{C.setPointerCapture(e.pointerId)}catch{}}
 T9.glisse=e=>{
  const q=D9.get(e.pointerId);if(!q)return false;const X=e.clientX,Y=e.clientY,L=[...D9.values()],b=T9.but;if(!b||L.indexOf(q)>1)return true
  if(L.length>1){const o=L[q===L[0]?1:0];approcher(hypot(q.x-o.x,q.y-o.y)/max(24,hypot(X-o.x,Y-o.y)),[(q.x+o.x)/2,(q.y+o.y)/2],[(X+o.x)/2,(Y+o.y)/2])}
  else if(!q.franc){if(hypot(X-q.x0,Y-q.y0)<6)return true;q.franc=true}
  else{const c=-(X-q.x)*T9.tour/max(700,innerWidth),p=(Y-q.y)*T9.montee/max(560,innerHeight),n=horloge();b.c+=c;b.p=borne(b.p+p);q.L.push([n,c,p]);while(q.L.length&&n-q.L[0][0]>90)q.L.shift()}
  q.x=X;q.y=Y;return true}
 T9.lacher=e=>{
  const q=D9.get(e.pointerId);if(!q)return false;D9.delete(e.pointerId);if(D9.size||e.type==='pointercancel')return true
  const n=horloge(),L=q.L.filter(o=>n-o[0]<90);if(q.franc){if(L.length>1&&!(typeof gentle!=='undefined'&&gentle)){const s=max(24,n-L[0][0])/1000,som=i=>L.reduce((m,o)=>m+o[i],0)/s*.5;T9.elan={c:clamp(som(1),-1.3,1.3),p:clamp(som(2),-.5,.5)}}}
  else if(q.seul&&n-q.t0<500)toucher(e,q);return true}
 // Un toucher bref : sur un meuble, on le prend en main ; à côté, on le repose.
 function toucher(e,q){if(pastime?.kind==='nid'){nidMark(q.tapis);return}const o=sheet&&nidR===roomNow?nidPouce9(e):null;if(o){closeSheet();nidStart(o)}}
 T9.manche=(x,y,d)=>{const b=T9.but;if(!b||!T9.la)return;b.c-=x*d*2.1;b.p=borne(b.p+y*d*1.1);T9.elan=null} // la manette
 T9.loupe=k=>{if(T9.but&&T9.la)approcher(k,null)}
 if(typeof document.createElement==='function'&&nidRay){
  document.addEventListener('pointerdown',e=>{if(sheet?.tab!=='amenager'||!roomNow||e.target!==C||e.button>0)return;e.stopImmediatePropagation();e.preventDefault();T9.pose(e)},true)
  document.addEventListener('pointermove',e=>{if(D9.has(e.pointerId)){e.stopImmediatePropagation();T9.glisse(e)}},true)
  for(const k of ['pointerup','pointercancel'])document.addEventListener(k,e=>{if(T9.lacher(e))e.stopImmediatePropagation()},true)
  document.addEventListener('wheel',e=>{if(!T9.la||e.target!==C)return;e.preventDefault();e.stopImmediatePropagation();T9.doux=min(T9.doux,.07);approcher(Math.exp(clamp(e.deltaY,-140,140)*.0015),[e.clientX,e.clientY])},{capture:true,passive:false})
 }
 // ---- Les murs s'estompent ---------------------------------------------------------------------------
 // En tournant, l'œil passe derrière un mur : il s'efface en un quart de seconde et revient de même, au lieu de sauter. La pièce se dessine sans lui, puis lui seul par-dessus,
 // de plus en plus clair : une fois pour sa profondeur, une fois pour sa couleur. Aucune matière n'est touchée, rien n'est à recompiler.
 const calque=13,voiles=new Map(),fondus=[],hauts={cour:{nord:2.4,ouest:2}};let lampes=false // hauts : la grange et la maison s'effacent avant que l'œil ne les passe, sinon leur toit couvre le bas de l'écran
 {const avant=drawRoom;drawRoom=()=>{
  avant();fondus.length=sombres.length=0;const r=roomNow,u=typeof soils==='object'&&soils.uniforms?.uReflet13;if(u)u.value=mix(u.value,T9.la?0:1,.15) // vu de si haut, le soleil ferait un trou blanc dans la flaque de la venelle
  ;if(!r||R.software||!T9.la&&t>(T9.fin??-1)){if(voiles.size)voiles.clear();return}if(voiles.salle!==r){voiles.clear();voiles.salle=r}
  const e=max(T9.d||0,1/120)/.24,o=toTown(camera.position.x,camera.position.z);for(const m of [...r.walls,...(r.hung||[])]){const haut=T9.la&&hauts[r.k]?.[m.userData.cote],[nx,nz]=m.userData.face,but=m.visible&&!(haut&&(o.x-r.x)*nx+(o.z-r.z)*nz>(nx?r.w:r.d)/2-haut)?1:0,v0=voiles.get(m)??but,v=v0+clamp(but-v0,-e,e);voiles.set(m,v);m.visible=v>=1;if(v>0&&v<1)fondus.push([m,v]);if(v<1&&r.dehors)sombres.push(m)}
  pieds(r)}}
 // Un mur effacé laisse son pied : on voit toujours où la cour finit, et la maison et la grange restent dessinées au sol, coupées à hauteur de genou.
 // Repère de chaque mur : x le long, z vers le dehors. [x0, z0, x1, z1] : un trait de muret.
 const traits={cour:{sud:[[-6.5,.22,-4.95,.22],[-3.45,.22,6.5,.22]],est:[[-5.5,.22,5.5,.22]],nord:[[-6.3,.2,-2.5,.2],[-2.5,.2,.3,.2],[2.1,.2,6.6,.2],[-2.3,.42,-2.3,5.6],[5.2,.42,5.2,5.6],[-2.5,5.72,5.4,5.72]],ouest:[[-5.3,.18,-2.23,.18],[-.97,.18,5.3,.18],[-5.12,.4,-5.12,5.4],[5.12,.4,5.12,5.4],[-5.3,5.5,5.3,5.5]]}}
 function pieds(r){
  const L9=traits[r.k];if(!L9||!T9.la){for(const k in traits)for(const c in rooms[k]?.pieds13||{})rooms[k].pieds13[c].visible=false;return}
  if(!r.pieds13){r.pieds13={};const n=town.children.length;for(const c in L9){const m=murDe(r,c),M=new Mason(),al=dice(613+c.length);M.at(m.x,0,m.z,m.ry,()=>{
    for(const [a,b,e,f] of L9[c])M.at((a+e)/2,0,(b+f)/2,atan2(b-f,e-a),()=>{const l=hypot(e-a,f-b)/2;craft.muret(M,-l,l,.30,.32,al,{fruit:.02})})
    // Dans la grange : des bottes de paille, un tas de foin, un tonneau.
    if(r.k==='cour'&&c==='nord'){for(const [x,y,z,h,g] of [[-1.55,.02,4.9,.06,1],[-.46,.02,4.98,-.05,2],[-1.02,.485,4.94,.12,3],[4.45,.02,1.35,1.5,4]])M.at(x,y,z,h,()=>craft.botte13(M,{graine:g,l:1.02}));M.at(3.85,.02,4.4,0,()=>craft.meule13(M,1.0,.80,5));craft.jonchee13(M,1.2,3.0,2.6,2.2,70,8,()=>.03);M.lathe(-1.75,0,1.1,[[.30,0],[.37,.38],[.30,.78],[.27,.78],[.27,.70],[0,.70]],0x9a6a3c,3,14);for(const y of [.17,.62])M.cyl(-1.75,y,1.1,.365,.365,.05,iron,0,14)}})
    r.pieds13[c]=M.build(town,{cast:false})}for(const o of town.children.slice(n))o.userData.q=r.k}
  for(const c in r.pieds13)r.pieds13[c].visible=(voiles.get(r.murs[c])??1)<1}
 // Dehors, un mur effacé garde son ombre : sans cela, le soleil sauterait sur les dalles chaque fois que l'on passe derrière lui.
 const sombres=[];{const S=R.shadowMap,rendre=S?.render;if(rendre)S.render=function(...x){if(!sombres.length||!S.autoUpdate&&!S.needsUpdate)return rendre.apply(this,x);const la=sombres.map(m=>m.visible);for(const m of sombres)m.visible=true;try{return rendre.apply(this,x)}finally{sombres.forEach((m,i)=>m.visible=la[i])}}}
 function fondre(oeil,L,v){
  const gl=R.getContext?.(),S=R.state;if(!gl||!S?.setBlending)return;if(!lampes){lampes=true;world.traverse(o=>{if(o.isLight)o.layers.enable(calque)})}
  const garde=[oeil.layers.mask,world.background,R.autoClear,R.shadowMap.autoUpdate],formes=[];for(const m of L){m.visible=true;m.traverse(o=>{if((o.isMesh||o.isPoints)&&!o.material.transparent){o.layers.enable(calque);formes.push(o)}})}
  oeil.layers.set(calque);world.background=null;R.autoClear=R.shadowMap.autoUpdate=false
  try{S.buffers.color.setMask(true);S.buffers.color.setLocked(true);gl.colorMask(false,false,false,false);R.render(world,oeil);S.buffers.color.setLocked(false);gl.colorMask(true,true,true,true)
   S.setBlending(T.NoBlending);gl.enable(gl.BLEND);gl.blendEquation(gl.FUNC_ADD);gl.blendColor(v,v,v,v);gl.blendFunc(gl.CONSTANT_ALPHA,gl.ONE_MINUS_CONSTANT_ALPHA);R.render(world,oeil)}
  finally{S.buffers.color.setLocked(false);gl.colorMask(true,true,true,true);gl.disable(gl.BLEND);S.setBlending(T.MultiplyBlending);S.setBlending(T.NoBlending);[oeil.layers.mask,world.background,R.autoClear,R.shadowMap.autoUpdate]=garde;for(const o of formes)o.layers.disable(calque);for(const m of L)m.visible=false}} // le mélange du jeu se remet de lui-même
 T9.toits=(oeil,jumeaux)=>{const v=roomNow?.k==='cour'&&voiles.get(roomNow.murs.ouest);if(v>0&&v<1)fondre(oeil,jumeaux.filter(j=>j.q==='cour-toit').map(j=>j.m),ease(v))} // le toit de la maison s'en va avec son mur (panorama.js)
 {const image=roam.draw;roam.draw=function(){const r=image.call(this);for(const [m,v] of fondus)fondre(camera,[m],ease(v));fondus.length=0;return r}}
 // ---- Le bouton --------------------------------------------------------------------------------------
 // Il ne paraît que lorsque l'on a tourné la vue.
 let bouton=null,vu=false
 function montrer(on){if(on&&bouton){const o=pastime?.kind==='nid'?$('#nidBar'):document.body;if(o&&bouton.parentNode!==o)o.append(bouton)}if(on===vu)return;vu=on;if(!bouton){if(!on||typeof document.createElement!=='function'||!document.body?.append)return;bouton=make('button','');bouton.id='vue13';bouton.type='button';bouton.append(make('i','ico9 i-view'),make('span','','Vue de départ'));bouton.onclick=()=>T9.remettre();document.body.append(bouton)}bouton.hidden=!on}
}
//@@ onglets.js
'use strict'
// Les rangées d'onglets. On les pousse du doigt ; dès qu'elles s'arrêtent, aucun mot n'est coupé : la rangée se cale sur un onglet entier, celui que le bord prendrait en travers
// se retire, et une petite flèche d'or dit qu'il y en a d'autres de ce côté. L'onglet choisi reste toujours entier : si l'on s'éloigne de lui, il attend au bord, par-dessus les autres.
// Sur un grand écran, une rangée trop longue (la garde-robe) se met sur deux rangs.
const onglets13={zones:'#sheetTabs,.kinds,.miroir .rayons,.rayons12a,.bases12a,.genres12a,.rang9,#nidStock',voir(){}}
{
 const O=onglets13,dom=typeof document.createElement==='function'&&!!document.body&&typeof getComputedStyle==='function'&&typeof WeakMap==='function'
 // ---- Le calcul, sans page ---------------------------------------------------------------------------
 // Une rangée E : L, le début et la largeur de chaque onglet ; G, son rang (0 ou 1) quand il y en a deux ; e, l'écart entre deux ; j, la marge du bord ; f, la place de la flèche ;
 // W, la largeur qui se voit ; M, jusqu'où l'on pousse ; k, l'onglet choisi, -1 s'il n'y en a pas. x : où l'on en est.
 // Ce qui précède l'onglet i quand la rangée se cale sur lui : l'onglet choisi s'il l'attend là, sinon la flèche.
 O.marge=(E,i)=>E.j+(E.k>=0&&E.L[i][0]>E.L[E.k][0]+1?E.L[E.k][1]+E.e:E.L[i][0]>E.j+1?E.f:0)
 O.arrets=E=>[...new Set([0,...E.L.map(([p],i)=>clamp(p-O.marge(E,i),0,E.M)),E.M])].sort((p,q)=>p-q)
 // Ce que l'on voit de chacun : 1 entier, 0 en travers, -1 dehors. avant, apres : il en reste de ce côté. gauche, droite : le choisi attend de ce côté.
 O.lire=(E,x)=>{const {L,G,W,M,k,j,f}=E,c=L[k],u0=c?c[0]-x:0,gauche=!!c&&u0<j-.5,droite=!!c&&!gauche&&u0+c[1]>W-j+.5,avant=x>3,apres=x<M-3
  const vus=L.map(([p,l],i)=>{if(i===k)return 1;const ici=!G||G[i]===G[k],a=gauche&&ici?j+c[1]:avant?f:0,b=droite&&ici?W-j-c[1]:apres?W-f:W,u=p-x,v=u+l;return v<=(gauche&&ici?a:0)+1||u>=(droite&&ici?b:W)-1?-1:u<a-2||v>b+2?0:1});return {vus,avant,apres,gauche,droite}}
 // Où s'arrêter pour que l'onglet i soit entier, au plus près du milieu ; à égalité, au plus près d'où l'on est.
 O.placer=(E,i,x)=>{let s=x,m=1e9;for(const q of O.arrets(E)){const r=O.lire(E,q);if(r.vus[i]!==1||i===E.k&&(r.gauche||r.droite))continue;const c=abs(E.L[i][0]+E.L[i][1]/2-q-E.W/2)+abs(q-x)*.02;if(c<m){m=c;s=q}}return s}
 // La flèche touchée : le premier onglet que l'on ne voyait pas de ce côté vient en vue, et avec lui tous ceux qui tiennent.
 O.suite=(E,x,sens)=>{const P=O.arrets(E).filter(q=>sens>0?q>x+1:q<x-1);if(!P.length)return x;const loin=E.L.map(([p,l],i)=>[i,p,l]).filter(([,p,l])=>sens>0?p+l>x+E.W-(x<E.M-3?E.f:0)+2:p<x+(x>3?E.f:0)-2),p9=(sens>0?loin[0]:loin.at(-1))?.[1]
  const B=P.filter(q=>{const r=O.lire(E,q);return loin.every(([i,p])=>abs(p-p9)>1||r.vus[i]===1&&(i!==E.k||!r.gauche&&!r.droite))});return sens>0?B.at(-1)??P[0]:B[0]??P.at(-1)}
 if(dom){
  // ---- Dans la page -----------------------------------------------------------------------------------
  const etats=new WeakMap(),places=new Map(),attentes=new WeakMap(),calme=()=>typeof gentle!=='undefined'&&!!gentle,choisi='.on,[aria-pressed=true],[aria-selected=true]'
  const poser=(o,n,v)=>{if(o.style.getPropertyValue(n)!==v)o.style.setProperty(n,v)}
  const bords=(o,E)=>{const r=O.lire(E,o.scrollLeft);o.classList.toggle('av13',r.avant&&!r.gauche);o.classList.toggle('ap13',r.apres&&!r.droite);return r}
  const arret=o=>{const E=etats.get(o);if(!E||!o.isConnected)return;const r=bords(o,E);E.B.forEach((b,i)=>b.classList.toggle('hors13',r.vus[i]===0));o.classList.add('repos13');places.set(E.cle,E.x=o.scrollLeft)}
  const aller=(o,x,doux)=>{if(abs(o.scrollLeft-x)<1.5)arret(o);else if(doux&&!calme()){o.classList.remove('repos13');o.scrollTo({left:x,behavior:'smooth'})}else{o.scrollLeft=x;arret(o)}}
  const regler=o=>{
   const B=[...o.children].filter(b=>b.offsetWidth>0),k=B.findIndex(b=>b.matches(choisi)),W=o.clientWidth;if(!B.length||!W)return;const deux=o.id==='sheetTabs'&&B.length>7&&innerHeight>=600&&W>300;o.classList.toggle('deux13',deux)
   const l=B.map(b=>b.getBoundingClientRect().width),sig=[W,k,deux,...l.map(v=>Math.round(v*4))].join(),avant=etats.get(o),neuf=avant?.B[0]!==B[0];if(!neuf&&avant.sig===sig)return
   const S=getComputedStyle(o),e=parseFloat(S.columnGap)||0,j=parseFloat(S.paddingLeft)||0;let p=j;const L=l.map((v,i)=>{const q=[p,v];if(!deux||i%2||i===l.length-1)p+=v+e;return q}),M=max(0,o.scrollWidth-W),file=M>2&&(deux||S.display==='flex'&&S.flexWrap==='nowrap')
   if(neuf)o.classList.add('net13') // une rangée toute neuve se pose sans fondu : pas un mot coupé, même le temps d'un clin d'œil
   const E={sig,B,L,G:deux?B.map((_,i)=>i%2):null,W,M,e,j,f:17,k,cle:(o.id||o.className.replace(/ ?(file13|repos13|av13|ap13|deux13)/g,''))+'|'+B.map(b=>b.textContent).join('|')};etats.set(o,E);o.classList.toggle('file13',file);poser(o,'--j13',j+'px')
   B.forEach((b,i)=>{b.classList.remove('hors13');b.style.scrollMarginLeft=file?O.marge(E,i)+'px':''});if(!file){o.classList.remove('repos13','av13','ap13');return}
   const la=places.get(E.cle);if(neuf&&la!==undefined&&abs(o.scrollLeft-la)>1)o.scrollLeft=min(la,M);const x=o.scrollLeft;aller(o,k<0?x:O.placer(E,k,x),la!==undefined);if(neuf)requestAnimationFrame(()=>requestAnimationFrame(()=>o.classList.remove('net13')))}
  O.voir=()=>{for(const o of document.querySelectorAll(O.zones))if(o.offsetParent)regler(o)}
  // Lâchée à la souris, la rangée glisse jusqu'à l'arrêt le plus proche (glisse.js).
  O.caler=o=>{const E=etats.get(o),x=o.scrollLeft;if(!E||E.M<=2)return false;aller(o,O.arrets(E).sort((p,q)=>abs(p-x)-abs(q-x))[0],true);return true}
  document.addEventListener('scroll',e=>{const o=e.target,E=o.nodeType===1&&etats.get(o);if(!E||E.M<=2||E.x!==undefined&&abs(o.scrollLeft-E.x)<1)return;E.x=undefined;o.classList.remove('repos13');bords(o,E);clearTimeout(attentes.get(o));attentes.set(o,setTimeout(()=>arret(o),130))},{capture:true,passive:true})
  // Toucher la flèche, ou la place vide à côté d'elle, amène la suite.
  document.addEventListener('click',e=>{const o=e.target,E=o.nodeType===1&&etats.get(o);if(!E||!o.classList.contains('file13'))return;const r=o.getBoundingClientRect(),sens=e.clientX>r.left+r.width/2?1:-1;aller(o,O.suite(E,o.scrollLeft,sens),true)})
  // Au clavier ou à la manette, l'onglet que l'on vise se montre en entier.
  document.addEventListener('focusin',e=>{const b=e.target,o=b.parentNode,E=o?.nodeType===1&&etats.get(o);if(!E||E.M<=2)return;const i=E.B.indexOf(b);if(i>=0&&O.lire(E,o.scrollLeft).vus[i]!==1)aller(o,O.placer(E,i,o.scrollLeft),true)})
  {const avant=glisse.voir;glisse.voir=()=>{avant();O.voir()}} // après chaque page redessinée, à chaque changement de taille, et trois fois par seconde tant qu'une fenêtre est ouverte
  if(typeof MutationObserver==='function')for(const k of ['#boutique','#nidBar']){const n=$(k);if(n?.nodeType===1)new MutationObserver(L=>{if(L.some(m=>m.addedNodes.length))O.voir()}).observe(n,{childList:true,subtree:true})}
  document.fonts?.ready?.then?.(()=>O.voir())
 }
}
//@@ caisses.js
'use strict'
// Les caisses des éclaireurs, au pied de la barrière des Terres Sauvages, et la paille. Chaque planche est une planche : son fil, ses bouts sciés, ses clous, son jeu.
// Repère d'une caisse : le milieu de son dessous ; x le long, y vers le haut, -z du côté de la marque peinte.
Object.assign(craft,{
 // Des brins de paille : trois côtés, un coude (ou pas : droit). De quoi voir de la paille de partout, sans feuilles plates.
 brins13(M,n,graine,lieu,{l=[.10,.28],e=.0036,droit=false,tons=[0xe9c870,0xd2a94e,0xb98f3a,0xf0d68a,0xc79c46]}={}){
  const r=dice(graine*131+7);for(let i=0;i<n;i++){const q=lieu(r,i),[x,y,z]=q,a=q[3]??r(tau),v=q[4]??r(-.10,.30),L=r(...l),c=cos(a),s=sin(a),m=L*(.45+r(.2)),p=r(-.05,.05)-L*.18;M.strand(droit?[[x,y,z],[x+c*L,y+L*v,z+s*L]]:[[x,y,z],[x+c*m-s*p,y+m*v,z+s*m+c*p],[x+c*L,y+L*v*.55-L*.10,z+s*L]],u=>e*(1-.45*u),tons[i%tons.length],9,3)}},
 // Un lit de paille : une nappe bosselée qui remplit un carré jusqu'à ses coins. b : de combien elle monte au milieu.
 lit13(M,l,p,b,graine,c=0xcfa650){const r=dice(graine*17+3),n=9,m=7,f=M.n,q=r(9);M.color(c);for(let j=0;j<=m;j++)for(let i=0;i<=n;i++){const u=i/n*2-1,v=j/m*2-1,h=(1-u**4)*(1-v**4)*b+.022*sin(u*7+q)*cos(v*6-q)+r(.012);M.vert(u*l/2,h,v*p/2,-u*.5,1,-v*.5,u*l/2,v*p/2,8,0,0,r(.78,1.06))}for(let j=0;j<m;j++)for(let i=0;i<n;i++){const a=f+j*(n+1)+i,d=a+n+1;M.tri(a,d,a+1);M.tri(a+1,d,d+1)}},
 // Ce que l'on peint au pochoir : la peinture suit chaque planche et s'arrête à leur jeu. forme : des points [x, y] ; H : les planches, [bas, haut].
 pochoir13(M,z,forme,c,H,r){
  const coupe=(P,k,y,sens)=>{const Q=[];P.forEach((a,i)=>{const b=P[(i+1)%P.length],u=(a[1]-y)*sens>=0,v=(b[1]-y)*sens>=0;if(u)Q.push(a);if(u!==v){const t9=(y-a[1])/(b[1]-a[1]);Q.push([mix(a[0],b[0],t9),y])}});return Q}
  H.forEach(([y0,y1],k)=>{let P=coupe(coupe(forme,k,y0+.004,1),k,y1-.004,-1);if(P.length<3)return;let aire=0;P.forEach((a,i)=>{const b=P[(i+1)%P.length];aire+=a[0]*b[1]-b[0]*a[1]});if(abs(aire)<1e-5)return;if(aire>0)P=P.reverse();M.sheet(P.map(([x,y])=>[x,y,z]),mixColor(c,r()<.5?0x7a5a3a:0xf3e2c0,r(.02,.16)),11,{single:true})})},
 // La rose des vents des éclaireurs : huit pointes, un anneau.
 rose13(M,z,x,y,R0,H,r,a=0x8f2a20,b=0xead9b2){
  const P=(q,h)=>[x+q*sin(h),y+q*cos(h)];for(let i=0;i<20;i++){const h=i*tau/20,k=h+tau/20;craft.pochoir13(M,z,[P(R0*.98,h),P(R0*.98,k),P(R0*.84,k),P(R0*.84,h)],b,H,r)}
  for(const [d,l] of [[PI/4,.60],[0,.80]])for(let i=0;i<4;i++){const h=d+i*PI/2;for(const s of [-1,1])craft.pochoir13(M,z-.0006*(d?1:2),[P(0,0),P(R0*l,h),P(R0*l*.30,h+s*PI/4)],s>0?a:b,H,r)}},
 // Le couvercle, posé à plat : ses planches le long, deux barres dessous, ses clous.
 couvercle13(M,l,p,graine,ton){
  const r=dice(graine*53+3),n=4,w=(p+.03)/n,fonce=mixColor(ton,0x5a3420,.42);for(let k=0;k<n;k++){const z=-(p+.03)/2+w*(k+.5);M.box(r(-.007,.007),.014+r(-.0015,.0015),z,l+.03+r(-.012,.012),.028,w-.007,mixColor(ton,r()<.5?0x7a4a28:0xdcaa6c,r(.04,.26)),3);for(const s of [-1,1])for(const q of [-.25,.25])craft.tete13(M,s*(l/2-.14)+r(-.004,.004),.0275,z+q*w,1,1,.0095)}
  for(const s of [-1,1])M.box(s*(l/2-.14),-.014,0,.085,.026,p-.10,fonce,3)},
 caisse13(M,{l=1.1,h=.62,p=.62,graine=1,ton=0xb0743f,rangs=4,ouverte=false,fers=true,corde=0,ou=0,marque=null}={}){
  const r=dice(graine*97+11),e=.030,y0=.05,H=h-y0,hi=H/rangs,fonce=mixColor(ton,0x5a3420,.42),teinte=()=>mixColor(ton,r()<.5?0x74462a:0xdcaa6c,r(.03,.30)),clou=(x,y,z,n)=>craft.tete13(M,x,y,z,n?2:0,Math.sign(n?z:x),.0095),rangees=Array.from({length:rangs},(_,k)=>[y0+hi*k+.0035,y0+hi*(k+1)-.0035]),from=M.n
  for(const s of [-1,1])M.box(0,y0/2,s*(p/2-.10),l-.05,y0,.075,fonce,3);if(ouverte)M.box(0,y0+.012,0,l-.05,.024,p-.05,fonce,11,{skip:'u'})
  // Les quatre côtés, planche à planche ; une fente sous le jour, un nœud, un bout un peu plus court : aucune n'est la voisine.
  for(let k=0;k<rangs;k++){const [a,b]=rangees[k],y=(a+b)/2,q=b-a
   for(const s of [-1,1]){M.box(r(-.005,.005),y,s*(p/2-e/2),l-r(.012),q,e-r(.004),teinte(),3,{rz:r(-.004,.004)});M.box(s*(l/2-e/2),y,0,e-r(.004),q,p-2*e-.004,teinte(),3)}}
  // Deux tasseaux par grand côté, cloués à chaque planche ; sur les petits, une traverse et sa poignée de corde.
  for(const s of [-1,1]){for(const x of [-1,1]){const X=x*(l/2-(l>.7?.215:.045));M.box(X,y0+H/2,s*(p/2+.012),.082,H-.012,.026,mixColor(fonce,ton,r(.35)),3,{rz:r(-.006,.006)});for(const [a,b] of rangees)for(const q of [-.021,.021])clou(X+q+r(-.003,.003),mix(a,b,.5)+r(-.012,.012),s*(p/2+.0262),1)}
   M.box(s*(l/2+.012),y0+H*.70,0,.026,.075,p-.13,mixColor(fonce,ton,r(.35)),3);for(const q of [-1,1])clou(s*(l/2+.0262),y0+H*.70+r(-.01,.01),q*(p/2-.105),0)
   cordage11(M,souple11([[s*(l/2+.026),y0+H*.70,-.085],[s*(l/2+.046),y0+H*.68,-.080],[s*(l/2+.052),y0+H*.56,-.045],[s*(l/2+.053),y0+H*.52,0],[s*(l/2+.052),y0+H*.56,.045],[s*(l/2+.046),y0+H*.68,.080],[s*(l/2+.026),y0+H*.70,.085]],14),.021,0xc9a56b,10,4)
   for(const q of [-1,1])M.ball(s*(l/2+.032),y0+H*.70,q*.085,.017,.017,.017,0xb98f55,9,6)}
  // Les cornières : deux ailes de fer battu à chaque coin, trois rivets.
  if(fers)for(const sx of [-1,1])for(const sz of [-1,1])for(const [y,b] of [[y0+.058,0],[h-.058,1]]){const f=.106,t9=.0045,ia=0x4a4652;M.box(sx*(l/2-f/2+t9),y,sz*(p/2+t9/2),f,f,t9,ia,0);M.box(sx*(l/2+t9/2),y,sz*(p/2-f/2),t9,f,f,ia,0);for(const [u,v] of [[.030,-.028],[.080,.028]]){craft.tete13(M,sx*(l/2-u),y+v*(b?1:-1),sz*(p/2+t9),2,sz,.0105,0x6d6877);craft.tete13(M,sx*(l/2+t9),y+v*(b?1:-1),sz*(p/2-u),0,sx,.0105,0x6d6877)}}
  if(!ouverte){M.at(0,h,0,0,()=>craft.couvercle13(M,l,p,graine,ton));if(fers)for(const sx of [-1,1])for(const sz of [-1,1]){M.box(sx*(l/2-.040),h+.0305,sz*(p/2-.036),.106,.0045,.100,0x4a4652,0);for(const [u,v] of [[.018,.012],[.068,.060]])craft.tete13(M,sx*(l/2-u),h+.0325,sz*(p/2-v),1,1,.0105,0x6d6877)}}
  if(marque==='rose')craft.rose13(M,-p/2-.0015,0,y0+H*.50,H*.40,rangees,r)
  if(marque==='fleches')for(const x of [-.085,.085]){const Y=y0+H*.24,k=H*.52,c=0x24365e;craft.pochoir13(M,-p/2-.0015,[[x-.016,Y],[x+.016,Y],[x+.016,Y+k*.52],[x+.052,Y+k*.52],[x,Y+k],[x-.052,Y+k*.52],[x-.016,Y+k*.52]].map(q=>q),c,rangees,r)}
  if(marque==='mont')for(const [P9,c] of [[[[-.20,.20],[-.06,.72],[.02,.50],[.08,.60],[.20,.20]],0x2f5a48],[[[-.105,.55],[-.06,.72],[-.012,.59],[-.05,.52],[-.075,.60]],0xead9b2]])craft.pochoir13(M,-p/2-.0015-(c===0xead9b2?.0008:0),P9.map(([x,y])=>[x,y0+H*y]),c,rangees,r)
  // Une corde en fait le tour, serrée à la main, nouée dessus.
  for(let i=0;i<corde;i++){const x=ou+(corde>1?(i-.5)*.20:0),z=p/2+.016,Y=h+.028+.012,P=souple11([[x,Y+.002,0],[x,Y,z*.55],[x+.002,Y-.003,z-.03],[x,Y-.030,z+.004],[x-.003,h*.5,z+.001],[x,.045,z+.001],[x,.012,z-.045],[x,.010,0],[x,.012,-z+.045],[x,.045,-z-.001],[x+.004,h*.5,-z-.001],[x,Y-.030,-z-.004],[x,Y-.003,-z+.03],[x,Y,-z*.55],[x,Y+.002,0]],50);cordage11(M,P,.024,0xcaa468,6,4)
   for(const s of [-1,1])cordage11(M,souple11([[x,Y+.012,0],[x+s*.050,Y+.030,.030*s],[x+s*.105,Y+.020,.050*s],[x+s*.120,Y+.008,.010*s],[x+s*.060,Y+.012,-.022*s],[x,Y+.014,0]],12),.020,0xcaa468,9,3);for(const s of [-1,1])cordage11(M,souple11([[x,Y+.014,0],[x+s*.030,Y+.012,-.060],[x+s*.055,Y+.005,-.120+.02*s]],8),.020,0xcaa468,9,4);M.ball(x,Y+.014,0,.022,.018,.024,0xb98f55,9,7)}
  const bas=M.point(0,0,0).y;M.glaze(from,(X,Y)=>mix(.62,1,ease((Y-bas)/.30))) // la terre et l'humidité remontent par le bas
 },
 // Ouverte : la paille déborde, trois cartes roulées et une longue-vue y sont couchées, le couvercle s'appuie contre le petit côté.
 caisseOuverte13(M,o={}){
  const {l=1,h=.58,p=.62,graine=2,ton=0xb0743f}=o;craft.caisse13(M,{...o,ouverte:true});const y=h-.075
  M.at(0,y-.035,0,0,()=>craft.lit13(M,l-.062,p-.062,.085,graine))
  craft.brins13(M,150,graine,r=>{const a=r(tau),q=sqrt(r()),x=q*cos(a)*(l/2-.05),z=q*sin(a)*(p/2-.05);return [x,y+.05*(1-q*q)+r(-.01,.02),z,r(tau),r(-.05,.55)]})
  craft.brins13(M,42,graine+1,(r,i)=>{const s=i%3,u=r(-1,1);return s<2?[u*(l/2-.08),h-.012,(s?1:-1)*(p/2-.045),(s?1:-1)*PI/2+r(-.7,.7),r(.0,.5)]:[-(l/2-.045),h-.012,u*(p/2-.08),PI+r(-.7,.7),r(.0,.5)]},{l:[.10,.20]}) // ceux qui passent par-dessus bord ; de l'autre côté, il y a le couvercle
  for(const [x,z,t9,k,ru] of [[-.20,-.06,.55,.10,0xa8322c],[-.08,.10,.28,.05,0x2f5f8a],[-.24,.13,.90,-.04,0xa8322c]])M.at(x,y+.085,z,t9,()=>{M.cyl(0,0,0,.030,.030,.46,0xf1e2bd,1,12);M.cyl(0,0,0,.0325,.0325,.030,ru,9,12);for(const s of [-1,1])for(const q of [.022,.013])M.lathe(0,s*.2305,0,[[q,0],[q-.005,.0004*s]],0x9a8458,0,10)},{rz:PI/2-k})
  M.at(.20,y+.085,.02,-.75,()=>{M.cyl(0,-.10,0,.034,.034,.20,0x5a2f22,9,12);M.cyl(0,.07,0,.027,.027,.15,brass,0,12);M.cyl(0,.20,0,.021,.021,.12,brass,0,12);for(const [q,b] of [[-.205,.040],[0,.038],[.145,.031],[.258,.026]])M.lathe(0,q,0,[[b-.004,-.012],[b,0],[b-.004,.012]],brass,0,12);M.disc(0,-.216,0,.032,0xbfe0ee,0,12,-1)},{rz:PI/2-.12})},
 // Une botte : des galettes serrées que les brins couvrent de tous les côtés, des bouts hérissés, deux liens qui la creusent. Ses arêtes s'écrasent, elle n'a rien d'un bloc.
 botte13(M,{l=1.05,h=.48,p=.52,graine=5}={}){
  const r=dice(graine*71+5),from=M.n,n=12,K=Array.from({length:n},(_,i)=>{const u=(i+.5)/n*2-1;return (1-.13*u**6-(abs(abs(u)-.46)<.09?.055:0))*r(.965,1.02)}),kx=x=>K[clamp(floor((x/l+.5)*n),0,n-1)],H9=i=>h*K[i],ton=()=>mixColor(0xcfa650,r()<.5?0x9a742a:0xecd083,r(.05,.45))
  // Chaque galette a huit pans : les coins du pavé s'arrondissent. De l'une à l'autre, la marche est fermée.
  const anneau=k=>{const H=h*k,P=p*k/2,c=.062;return [[c,-P],[H-c,-P],[H,-P+c],[H,P-c],[H-c,P],[c,P],[0,P-c],[0,-P+c]]},d=l/n/2,X9=i=>(i+.5)/n*l-l/2
  for(let i=0;i<n;i++){const Q=anneau(K[i]),x=X9(i),q=r(-.008,.008);M.color(ton());Q.forEach(([y,z],a)=>{const [y2,z2]=Q[(a+1)%8],ny=z2-z,nz=-(y2-y),f=M.n;for(const [X,Y,Z,v] of [[x-d,y,z,0],[x+d,y,z,0],[x+d,y2,z2,1],[x-d,y2,z2,1]])M.vert(X,Y,Z,0,ny,nz,(X+q)*3.2,((a+v)*.17+q*9)*3.2,8,0,0,.9+.16*(Y/h));M.quad(f,f+3,f+2,f+1)})
   for(const s of [-1,1]){const w=K[i+s];if(w!==undefined&&w>=K[i])continue;const B=w===undefined?null:anneau(w),f=M.n;if(!B){M.vert(x+s*d,H9(i)/2,0,s,0,0,H9(i)*1.6,0,8,0,0,.86);Q.forEach(([y,z])=>M.vert(x+s*d,y,z,s,0,0,y*3.2,z*3.2,8,0,0,.92));for(let a=0;a<8;a++)s>0?M.tri(f,f+1+a,f+1+(a+1)%8):M.tri(f,f+1+(a+1)%8,f+1+a);continue}
    Q.forEach(([y,z],a)=>{M.vert(x+s*d,y,z,s,0,0,y,z,8,0,0,.80);M.vert(x+s*d,B[a][0],B[a][1],s,0,0,y,z,8,0,0,.62)});for(let a=0;a<8;a++){const u=f+a*2,v=f+(a+1)%8*2;s>0?M.quad(u,v,v+1,u+1):M.quad(u,u+1,v+1,v)}}}
  const T9=[0xe9c870,0xd2a94e,0xb98f3a,0xf0d68a,0xa88030,0xdcb75c]
  craft.brins13(M,200,graine,(r,i)=>{const s=i%3,x=r(-.49,.44)*l,k=kx(x),d=r()<.5?0:PI;return s===0?[x,h*k+r(-.004,.006),r(-.42,.42)*p*k,r()<.7?d+r(-.35,.35):r(tau),r(-.02,.07)]:[x,h*k*r(.08,.92),(s===1?1:-1)*(p*k/2+r(-.003,.006)),d+(s===1?1:-1)*(d?-1:1)*r(-.01,.12),r(-.55,.55)]},{l:[.07,.21],e:.0040,droit:true,tons:T9})
  craft.brins13(M,64,graine+9,(r,i)=>{const s=i%2?1:-1;return [s*l*.485,h*r(.08,.86),r(-.42,.42)*p,(s>0?0:PI)+r(-.6,.6),r(-.45,.30)]},{l:[.05,.15],tons:T9})
  for(const s of [-1,1]){const x=s*l*.23,k=kx(x),Y=h*k+.004,z=p*k/2+.004;cordage11(M,souple11([[x,Y,0],[x,Y-.002,z*.72],[x,Y-.045,z-.008],[x,h*.5,z],[x,.045,z-.008],[x,.004,0],[x,.045,-z+.008],[x,h*.5,-z],[x,Y-.045,-z+.008],[x,Y-.002,-z*.72],[x,Y,0]],26),.013,0x7d5230,9,3);M.ball(x,Y+.006,.02,.012,.010,.016,0x6d4428,9,6)}
  const bas=M.point(0,0,0).y;M.glaze(from,(X,Y)=>mix(.66,1,ease((Y-bas)/.26)))},
 // Un tas de foin défait.
 meule13(M,R0,h,graine){const from=M.n;M.ball(0,-.02,0,R0,h,R0*.92,0xcfa650,8,15,{bump:.12,cap:PI*.52,shade:.3});M.ball(R0*.55,-.02,R0*.42,R0*.55,h*.5,R0*.5,0xc39a44,8,11,{bump:.14,cap:PI*.52,shade:.3})
  craft.brins13(M,190,graine,r=>{const a=r(tau),q=sqrt(r())*.98,y=h*sqrt(max(0,1-q*q));return [q*R0*sin(a),y*.98,q*R0*.92*cos(a),PI/2-a+r(-.9,.9),r(-.35,.25)-q*.45]},{l:[.10,.30],e:.0042});craft.jonchee13(M,0,0,R0*1.5,R0*1.4,50,graine+3);const bas=M.point(0,0,0).y;M.glaze(from,(X,Y)=>mix(.66,1,ease((Y-bas)/.4)))},
 // La paille tombée au sol, qui suit le terrain. sol : la hauteur sous un point du repère courant.
 jonchee13(M,x0,z0,rx,rz,n,graine,sol=()=>0){craft.brins13(M,n,graine,r=>{const a=r(tau),q=sqrt(r())*(.35+.65*r()),x=x0+q*rx*cos(a),z=z0+q*rz*sin(a);return [x,sol(x,z)+.008+r(.012),z,r(tau),r(-.02,.05)]},{l:[.08,.24]})}
})
//@@ plumes.js
'use strict'
// Les plumes d'or : douze petites plumes à trouver dans la ville. jeux.js dit où elles sont et ce qu'elles rapportent ; ici, leur forme et leur lumière.
// Une tige qui se courbe, des barbes rangées une à une, deux ou trois fentes. L'or y voit un monde à lui : la plume brille aussi la nuit.
//   plumes13.poser(g)   met une plume dans g, posé au sol. Elle tourne et respire toute seule : rien à faire à chaque image.
const plumes13={haut:.34,vol:.33}
{
 const G=plumes13,U={uT:{value:0}};let forme=null,peau=null
 const batir=()=>{const P=[],N=[],Q=[],I=[],H=G.haut,m=(x,y,z,nx,ny,nz,q,f,o)=>{const l=hypot(nx,ny,nz)||1;P.push(x,y,z);N.push(nx/l,ny/l,nz/l);Q.push(q,f,o);return P.length/3-1}
  const R=q=>[.030*sin(PI*q*.95),q*H,.028*q-.055*q*q],large=q=>sin(PI*clamp((q-.19)/.81*.92+.055))**.60
  // Les barbes : une lame courbe chacune, un peu creuse, tournée autrement que sa voisine pour prendre la lumière à son tour.
  const NB=20,fente={'1/6':.05,'1/7':.02,'-1/10':.055,'-1/11':.02,'-1/3':.03};for(const s of [1,-1])for(let i=0;i<NB;i++){const q0=.19+.785*i/NB,e=.785/NB,W=(s>0?.060:.047)*large(min(.985,q0+.09)),bas=fente[s+'/'+i]||0,rang=[]
   for(let k=0;k<=3;k++){const u=k/3,q=q0+(.165-.055*u)*u-bas*u,[x,y,z]=R(min(1,q)),w=W*u,l=e*(k===3?.62:1.55)*H,creux=-.26*w*w/.060+(i%2?.0009:-.0009)*u,n=[s*(.50*u+.08),(i%2?.17:-.07)-1.6*bas,-1];const a=m(x+s*w,y+(i%3===1?.002*u:0),z+creux,...n,q,s*u,0),b=m(x+s*w*.985,y+l,z+creux-.0012,...n,q+e,s*u,0);rang.push([a,b])}
   for(let k=0;k<3;k++){const [a,b]=rang[k],[c,d]=rang[k+1];I.push(a,c,b,b,c,d)}}
  // La tige : cinq pans, plus fine vers la pointe.
  {const n=9,c=5;let avant=null;for(let i=0;i<=n;i++){const q=i/n*1.0,[x,y,z]=R(q),r=mix(.0062,.0010,q**.8)*(i===0?.5:1),L=[];for(let j=0;j<c;j++){const h=j*tau/c;L.push(m(x+r*cos(h),y,z+r*sin(h),cos(h),.05,sin(h),q,0,1))}if(avant)for(let j=0;j<c;j++){const k=(j+1)%c;I.push(avant[j],L[j],avant[k],avant[k],L[j],L[k])}avant=L}}
  const n0=I.length;for(const o of [2,3]){const b=P.length/3;for(const [x,y] of [[-1,-1],[1,-1],[1,1],[-1,1]])m(x,y,0,0,1,0,x,y,o);I.push(b,b+1,b+2,b,b+2,b+3)} // la lueur au sol, et celle qui l'entoure
  const g=new T.BufferGeometry(),pose=(k,A9,n)=>g.setAttribute(k,new T.BufferAttribute(new Float32Array(A9),n));pose('position',P,3);pose('normal',N,3);pose('quoi',Q,3);g.setIndex(I);g.addGroup(0,n0,0);g.addGroup(n0,I.length-n0,1);g.boundingSphere=new T.Sphere(V(0,.45,0),.8);G.facettes=I.length/3;return g}
 const sommet=`attribute vec3 quoi;uniform float uT;varying vec3 vQ,vN,vO;varying float vPh;
void main(){vQ=quoi;vec3 o=modelMatrix[3].xyz;float ph=fract(sin(dot(o.xz,vec2(12.9,78.2)))*43758.5)*6.283;vPh=ph;vec3 p=position,n=normal;float vol=${G.vol.toFixed(2)}+.035*sin(uT*2.1+ph);
 if(quoi.z<1.5){float c=cos(.30),s=sin(.30);p=vec3(p.x*c-(p.y-.15)*s,p.x*s+(p.y-.15)*c+.15,p.z);n=vec3(n.x*c-n.y*s,n.x*s+n.y*c,n.z);float a=uT*1.05+ph;c=cos(a);s=sin(a);p=vec3(p.x*c+p.z*s,p.y+vol,-p.x*s+p.z*c);n=vec3(n.x*c+n.z*s,n.y,-n.x*s+n.z*c);vec4 w=modelMatrix*vec4(p,1.);vN=mat3(modelMatrix)*n;vO=cameraPosition-w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}
 else if(quoi.z<2.5){vec4 w=modelMatrix*vec4(p.x*.30,.034,p.y*.30,1.);vN=vec3(0.,1.,0.);vO=cameraPosition-w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}
 else{vec4 w=viewMatrix*(modelMatrix*vec4(0.,vol+.15,0.,1.));w.xy+=p.xy*.32;vN=vec3(0.,0.,1.);vO=-w.xyz;gl_Position=projectionMatrix*w;}}`
 const matieres=()=>{const m=new T.ShaderMaterial({uniforms:U,vertexShader:sommet,side:T.DoubleSide,fog:false,toneMapped:false,fragmentShader:`precision highp float;uniform float uT;varying vec3 vQ,vN,vO;varying float vPh;
void main(){vec3 n=normalize(vN),o=normalize(vO);if(dot(n,o)<0.)n=-n;vec3 r=reflect(-o,n);float h=r.y,f=abs(vQ.y);vec3 e=mix(vec3(.46,.27,.12),vec3(.86,.62,.34),smoothstep(-1.,-.05,h));e=mix(e,mix(vec3(1.16,1.02,.76),vec3(1.,.98,.94),smoothstep(.1,1.,h)),smoothstep(-.05,.34,h));
 vec3 c=vQ.z>.5?vec3(1.,.80,.40):mix(vec3(1.,.75,.27),vec3(1.,.96,.72),f*.80+.20*vQ.x);float s=pow(max(dot(r,normalize(vec3(-.45,.75,-.48))),0.),18.),g=exp(-pow((vQ.x-fract(uT*.21+vPh)*2.2+.5)*6.5,2.));gl_FragColor=vec4(c*e*(.94+.10*f)+vec3(1.,.93,.68)*(s*.55+g*.55),1.);}`})
  const l=new T.ShaderMaterial({uniforms:U,vertexShader:sommet,side:T.DoubleSide,transparent:true,depthWrite:false,premultipliedAlpha:true,fog:false,toneMapped:false,fragmentShader:`precision highp float;uniform float uT;varying vec3 vQ;varying float vPh;
void main(){float r=length(vQ.xy);if(r>1.)discard;float k=vQ.z<2.5?(exp(-r*r*5.)*.30+exp(-pow((r-.80)*15.,2.))*.24):exp(-r*r*6.)*.19;k*=(1.-r)*1.25*(.86+.14*sin(uT*2.1+vPh));gl_FragColor=vec4(vec3(1.,.74,.28)*k,k*.10);}`});return [m,l]}
 G.poser=g=>{const m=new T.Mesh(forme??=batir(),peau??=matieres());m.renderOrder=1;g.add(m);return m}
 listeners.push(name=>{if(name==='draw')U.uT.value=t%4096})
}
//@@ trace.js
'use strict'
// Le tracé. D'un endroit de la ville à un autre, un chemin où l'on marche vraiment : au large des murs, des étals et de la statue, en courbes douces.
// Une carte de la ville dit, pour chaque case de quarante centimètres, à quelle distance est le premier obstacle. Du but, on compte les pas dans toutes les
// directions ; ensuite, d'où que l'on soit, il n'y a qu'à descendre. Le chemin se retrouve donc d'un coup, sans rien recalculer, même si l'on s'égare.
//   trace13.viser(x,z)          le but ; le compte se fait en quelques images (avancer), ou d'un trait (finir)
//   trace13.suivre(x,z,L)       écrit dans L.x, L.z, L.n le chemin qui part de là, un point tous les demi-mètres (L.net : le dernier où l'on marche) ; faux s'il n'y en a pas
//   trace13.large(x,z)          distance au premier obstacle, en mètres (0 : on ne passe pas)
//   way(de,vers)                le même chemin en quelques lignes droites, pour qui veut le parcourir (jeux.js, essais)
const trace13={on:true,x0:-54,z0:17,pas:.4,nx:288,nz:186,pret:false,refaits:0,corps:.5}
{
 const X=trace13,{x0,z0,pas,nx,nz,corps}=X,N=nx*nz,LOIN=65535,D3=2.2
 const dk=[1,-1,nx,-nx,nx+1,nx-1,1-nx,-nx-1]
 X.douces=[{x:square.x,z:square.z,r:3.5}]
 // ---- La carte ----------------------------------------------------------------------------------------------
 let D=new Float32Array(N),D2=new Float32Array(N) // l'ancienne sert tant que la neuve se dessine
 const dedans=new Uint8Array(N),lot=new Int32Array(N),pile=new Int32Array(N) // lot : les cases qui se touchent portent le même numéro
 let vuN=-1,vuDer=null,vuZ=-1
 const change=()=>solids.length!==vuN||solids[solids.length-1]!==vuDer||zones.length!==vuZ
 const distance=(s,x,z)=>{let dx=x-s.x,dz=z-s.z;if(s.r)return hypot(dx,dz)-s.r;if(s.c!==undefined){const u=dx*s.c-dz*s.s;dz=dx*s.s+dz*s.c;dx=u}dx=abs(dx)-s.w;dz=abs(dz)-s.d;return dx>0&&dz>0?hypot(dx,dz):max(dx,dz)}
 const boite=q=>{if(q.poly){let a=1e9,b=-1e9,c=1e9,d=-1e9;for(const [x,z] of q.poly){a=min(a,x);b=max(b,x);c=min(c,z);d=max(d,z)}return [a,b,c,d]}if(q.c!==undefined){const r=hypot(q.w,q.d);return [q.x-r,q.x+r,q.z-r,q.z+r]}if(q.r)return [q.x-q.r,q.x+q.r,q.z-q.r,q.z+q.r];if(q.curve)return [-q.w,1.5+q.w,q.z0,q.z1];return [q.x0,q.x1,q.z0,q.z1]}
 function* dessiner(){
  const n0=solids.length,d0=solids[n0-1],z9=zones.length;let k9=0;D2.fill(D3);dedans.fill(0)
  for(const q of zones){if(q.seuil||q.room)continue;const [a,b,c,d]=boite(q),i0=max(0,floor((a-x0)/pas)),i1=min(nx-1,floor((b-x0)/pas)),j0=max(0,floor((c-z0)/pas)),j1=min(nz-1,floor((d-z0)/pas))
   for(let j=j0;j<=j1;j++){for(let i=i0;i<=i1;i++){const k=j*nx+i;if(!dedans[k]&&inside(q,x0+(i+.5)*pas,z0+(j+.5)*pas,0))dedans[k]=1}if((k9+=i1-i0)>900){k9=0;yield}}}
  // Chaque obstacle note sa distance autour de lui, jusqu'à deux mètres. Les marchands debout à leur poste comptent comme tels ; la pelouse de la fontaine se contourne, sans être un mur.
  const poser=(s,doux=-9)=>{if(s.x<-62)return;const R=(s.r||hypot(s.w,s.d))+D3,i0=max(0,floor((s.x-R-x0)/pas)),i1=min(nx-1,floor((s.x+R-x0)/pas)),j0=max(0,floor((s.z-R-z0)/pas)),j1=min(nz-1,floor((s.z+R-z0)/pas))
   for(let j=j0;j<=j1;j++)for(let i=i0;i<=i1;i++){const k=j*nx+i;if(!dedans[k])continue;const e=max(doux,distance(s,x0+(i+.5)*pas,z0+(j+.5)*pas));if(e<D2[k])D2[k]=e}k9+=(i1-i0)*(j1-j0)}
  for(let i=0;i<n0&&i<solids.length;i++){poser(solids[i]);if(k9>2600){k9=0;yield}}
  spots.forEach(([x,z],k)=>poser({x,z,r:k===2?1.16:.56})) // les chevaliers de la place (rencontres.js) ; le troisième est à cheval
  for(const q of X.douces)poser(q,corps+.02)
  for(let k=0;k<N;k++)if(!dedans[k])D2[k]=0;yield
  lot.fill(0);let num=0;for(let k=0;k<N;k++)if(D2[k]>=corps&&!lot[k]){let h=0;pile[h++]=k;lot[k]=++num;while(h){const c=pile[--h];for(let j=0;j<4;j++){const m=c+dk[j];if(m>=0&&m<N&&!lot[m]&&D2[m]>=corps){lot[m]=num;pile[h++]=m}}}if((k9+=1)%40===39)yield}
  const D9=D;D=D2;D2=D9;X.pret=true;X.refaits++;vuN=n0;vuDer=d0;vuZ=z9
 }
 const caseEn=(x,z)=>{const i=floor((x-x0)/pas),j=floor((z-z0)/pas);return i<0||j<0||i>=nx||j>=nz?-1:j*nx+i},cx=k=>x0+(k%nx+.5)*pas,cz=k=>z0+(floor(k/nx)+.5)*pas
 X.caseEn=caseEn;X.lotDe=k=>k<0?0:lot[k];X.centre=k=>[cx(k),cz(k)]
 // Entre les cases, la distance se lit en pente douce : le chemin s'y appuie sans secousse.
 const large=X.large=(x,z)=>{const u=(x-x0)/pas-.5,v=(z-z0)/pas-.5,i=floor(u),j=floor(v);if(z<17.6)return hypot(x,z)<19?D3:0;if(i<0||j<0||i>=nx-1||j>=nz-1)return 0;const k=j*nx+i,a9=u-i,b9=v-j;return (D[k]*(1-a9)+D[k+1]*a9)*(1-b9)+(D[k+nx]*(1-a9)+D[k+nx+1]*a9)*b9}
 // ---- Le compte des pas, depuis le but ------------------------------------------------------------------------
 // Un seau par coût : les coûts sont de petits entiers, les seaux tournent. Aucune mémoire prise en route.
 const F=X.pasDe=new Uint16Array(N).fill(LOIN),suite=new Int32Array(N),avant=new Int32Array(N),seau=new Int32Array(64)
 let buts=null,compte=null
 const peine=d=>d<.62?2.6:d<.85?1.7:d<1.15?.8:d<1.5?.3:0
 const franchie=k=>k>=0&&k<N&&D[k]>=corps
 // La case libre la plus proche ; de préférence là d'où l'on voit le point, pour ne pas passer derrière un comptoir. ok(k) : condition en plus.
 const proche=(x,z,ok)=>{const i0=floor((x-x0)/pas),j0=floor((z-z0)/pas);let best=1e9,out=-1;for(let b9=-9;b9<=9;b9++)for(let a9=-9;a9<=9;a9++){const i=i0+a9,j=j0+b9;if(i<0||j<0||i>=nx||j>=nz)continue;const k=j*nx+i;if(D[k]<corps||ok&&!ok(k))continue;const X9=cx(k),Z9=cz(k),d=hypot(X9-x,Z9-z);if(d>=best)continue;const n=d+(d>.7&&!degage(x,z,X9,Z9)?2.4:0);if(n<best){best=n;out=k}}return out}
 // Rien de solide entre deux points : un corps mince passerait.
 const degage=(ax,az,bx,bz)=>{const L=hypot(bx-ax,bz-az),n=Math.ceil(L/.3);for(let i=1;i<n;i++)if(large(mix(ax,bx,i/n),mix(az,bz,i/n))<.06)return false;return true}
 // Rien à portée : la case du même côté la plus proche du but, où qu'elle soit.
 const loin13=(x,z,l)=>{let best=1e9,out=-1;for(let k=0;k<N;k++)if(lot[k]===l){const d=hypot(cx(k)-x,cz(k)-z);if(d<best){best=d;out=k}}return out}
 function* compter(g){
  F.fill(LOIN);seau.fill(-1);if(g<0){X.but=-1;return}
  const mettre=(k,c)=>{const s=c&63,h=seau[s];suite[k]=h;avant[k]=-1-s;if(h>=0)avant[h]=k;seau[s]=k},oter=k=>{const p=avant[k],n=suite[k];if(p<0)seau[-1-p]=n;else suite[p]=n;if(n>=0)avant[n]=p}
  F[g]=0;mettre(g,0);let c=0,vide=0,k9=0;while(vide<64){const k=seau[c&63];if(k<0){c++;vide++;continue}vide=0;oter(k)
   for(let j=0;j<8;j++){const d=dk[j],m=k+d;if(!franchie(m))continue;if(j>3){const e=d>0?nx:-nx;if(D[k+e]<corps*.8||D[m-e]<corps*.8)continue}const v=c+Math.round((j>3?14:10)*(1+peine(D[m])));if(v<F[m]){if(F[m]!==LOIN)oter(m);F[m]=v;mettre(m,v)}}
   if(++k9>2200){k9=0;yield}}
  X.but=g}
 X.but=-1
 // Viser un but. depuis : la case d'où l'on part (la case d'arrivée doit pouvoir s'y rejoindre). Si le but n'a pas bougé d'un demi-mètre, rien à refaire.
 // ici : d'où l'on part. Une barrière coupe parfois la ville en deux : on arrive au plus près du but, de son propre côté.
 X.viser=(x,z,ici=null)=>{const l=ici&&X.pret?lot[proche(ici.x,ici.z)]||0:buts?.[3]||0;if(!buts||hypot(x-buts[0],z-buts[1])>.5||buts[2]!==X.refaits||l&&l!==buts[3]){buts=[x,z,X.refaits,l,ici?[ici.x,ici.z]:null];compte=null;X.sait=false;X.demande=true}}
 function* oeuvre(){
  if(change()||!X.pret)yield* dessiner()
  if(X.demande&&buts){X.demande=false;buts[2]=X.refaits;if(buts[4]){const k=proche(...buts[4]);buts[3]=k<0?0:lot[k]}const l=buts[3];let g=proche(buts[0],buts[1],l?k=>lot[k]===l:null);if(g<0&&l)g=loin13(buts[0],buts[1],l);yield* compter(g);X.sait=true;X.tours=(X.tours||0)+1}
 }
 // Un petit morceau de travail à chaque image ; vrai quand le chemin peut se lire.
 X.avancer=(ms=1.2)=>{if(!builtTown)return false;if(!compte&&(change()||!X.pret||X.demande)){if(change()&&buts&&X.pret)X.demande=true;compte=oeuvre()}
  if(compte){const de=performance.now();while(compte){if(compte.next().done){compte=null;break}if(performance.now()-de>ms)break}}
  return !!X.sait&&!X.demande}
 X.finir=()=>{for(let i=0;i<4&&!X.avancer(1e9);i++);return !!X.sait}
 // Peut-on aller d'ici au but ? Le nombre de mètres à marcher, à peu près ; -1 : non.
 X.reste=(x,z)=>{const k=proche(x,z,q=>F[q]<LOIN);return k<0?-1:F[k]/10*pas}
 // ---- Du compte au chemin -----------------------------------------------------------------------------------
 const MAX=620,bx=new Float32Array(MAX),bz=new Float32Array(MAX),qx=new Float32Array(MAX),qz=new Float32Array(MAX)
 const voit=(ax,az,X9,Z9,r)=>{const L=hypot(X9-ax,Z9-az),n=Math.ceil(L/.3);for(let i=1;i<=n;i++)if(large(mix(ax,X9,i/n),mix(az,Z9,i/n))<r)return false;return true}
 // Descendre de case en case, tendre le fil d'un coin à l'autre, puis l'assouplir : il s'écarte de ce qui dépasse et arrondit ses virages.
 // but : où finit le fil (sinon, la case d'arrivée). Le premier point est toujours celui d'où l'on part.
 // Depuis le sable de l'arène, on passe d'abord par le milieu et par la porte ; un but dans l'arène se rejoint de même.
 X.suivre=(x,z,L,fin=null,serre=0)=>{
  const lice=z<17.6,vers13=fin&&fin[1]<17.6;if(lice&&vers13){L.x[0]=x;L.z[0]=z;L.x[1]=fin[0];L.z[1]=fin[1];L.n=2;L.long=hypot(fin[0]-x,fin[1]-z);return true}
  let k=lice?caseEn(0,18.4):caseEn(x,z);if(k<0||F[k]===LOIN||!franchie(k))k=proche(x,z,q=>F[q]<LOIN);if(k<0)return false
  let n=0;bx[n]=x;bz[n++]=z;if(lice){if(z<8.6){bx[n]=0;bz[n++]=9.6}for(let u=max(10.2,z+.6);u<18;u+=.6){bx[n]=0;bz[n++]=u}}if(hypot(cx(k)-x,cz(k)-z)>.35){bx[n]=cx(k);bz[n++]=cz(k)}
  for(let i=0;i<MAX-4&&F[k]>0;i++){let m=k,v=F[k];for(let j=0;j<8;j++){const q=k+dk[j];if(q<0||q>=N||F[q]>=v)continue;if(j>3){const d=dk[j],e=d>0?nx:-nx;if(D[k+e]<corps*.8||D[q-e]<corps*.8)continue}v=F[q];m=q}if(m===k)break;k=m;bx[n]=cx(k);bz[n++]=cz(k)}
  if(vers13)for(let u=17.6;u>max(9.6,fin[1]+.3);u-=.6){bx[n]=0;bz[n++]=u}
  if(fin&&hypot(bx[n-1]-fin[0],bz[n-1]-fin[1])>.25){bx[n]=fin[0];bz[n++]=fin[1]}else if(fin){bx[n-1]=fin[0];bz[n-1]=fin[1]}
  // Tendre : on garde le dernier point que l'on voit en restant au large (un mètre quand il y a la place).
  let m=0,i=0;qx[m]=bx[0];qz[m++]=bz[0];while(i<n-1){let j=i+1,bon=i+1,mince=9;for(;j<n&&j<i+140;j++){mince=min(mince,large(bx[j],bz[j]));if(j>i+1&&!voit(bx[i],bz[i],bx[j],bz[j],min(1.02,max(corps*.96,mince-.03))))break;bon=j}i=bon;qx[m]=bx[i];qz[m++]=bz[i]}
  // Un point tous les demi-mètres.
  let s=0,r=0;L.x[0]=qx[0];L.z[0]=qz[0];r=1;const pas9=.5,CAP=L.x.length;let reste=pas9;for(let j=1;j<m;j++){const ax=qx[j-1],az=qz[j-1],l=hypot(qx[j]-ax,qz[j]-az);let u=reste;while(u<=l&&r<CAP-1){L.x[r]=ax+(qx[j]-ax)*u/l;L.z[r++]=az+(qz[j]-az)*u/l;u+=pas9}reste=u-l;s+=l}
  if(hypot(L.x[r-1]-qx[m-1],L.z[r-1]-qz[m-1])>.18&&r<CAP)r++;L.x[r-1]=qx[m-1];L.z[r-1]=qz[m-1];L.n=r;L.long=s
  X.assouplir(L,serre||26);egaliser(L,CAP);return true}
 // En s'assouplissant, les points se sont serrés ici et étirés là : on les remet tous à un demi-mètre, pour que rien ne s'étire ni ne saute.
 const egaliser=(L,CAP)=>{const x=L.x,z=L.z,n=min(L.n,MAX);for(let i=0;i<n;i++){bx[i]=x[i];bz[i]=z[i]}let r=1,reste=.5,s=0;for(let i=1;i<n;i++){const dx=bx[i]-bx[i-1],dz=bz[i]-bz[i-1],l=hypot(dx,dz);let u=reste;while(u<=l&&r<CAP-1){x[r]=bx[i-1]+dx*u/l;z[r++]=bz[i-1]+dz*u/l;u+=.5}reste=u-l;s+=l}
  if(hypot(x[r-1]-bx[n-1],z[r-1]-bz[n-1])>.18&&r<CAP)r++;x[r-1]=bx[n-1];z[r-1]=bz[n-1];L.n=r;L.long=s
  // Le but est parfois derrière un comptoir : net dit jusqu'où l'on marche, le reste se franchit du regard.
  L.net=r-1;for(let i=max(2,r-10);i<r;i++)if(z[i]>18&&large(x[i],z[i])<corps*.86){L.net=i-1;break}}
 // L'élastique : chaque point va vers le milieu de ses voisins, et s'écarte de ce qui est à moins d'un mètre vingt. Les deux bouts ne bougent pas.
 X.assouplir=(L,tours,de=1,a9=L.n-1)=>{const x=L.x,z=L.z;for(let q=0;q<tours;q++)for(let i=max(1,de);i<min(a9,L.n-1);i++){
   let u=(x[i-1]+x[i+1])/2-x[i],v=(z[i-1]+z[i+1])/2-z[i],X9=x[i]+u*.72,Z9=z[i]+v*.72;const d=large(X9,Z9)
   if(d<1.2){const e=.3;let gx=large(X9+e,Z9)-large(X9-e,Z9),gz=large(X9,Z9+e)-large(X9,Z9-e);const g=hypot(gx,gz);if(g>.02){const p=(1.2-d)*.34/g;X9+=gx*p;Z9+=gz*p}}
   if(large(X9,Z9)>=min(corps,large(x[i],z[i]))){x[i]=X9;z[i]=Z9}}}
 // ---- Pour qui marche de point en point -----------------------------------------------------------------------
 // Le plan d'avant (jeux.js, limites.js) allait de carrefour en carrefour ; il ne sert plus que dans les salles ou tant que la ville n'est pas bâtie.
 const L9={x:new Float32Array(560),z:new Float32Array(560),n:0},carrefours=way
 X.ancien=carrefours
 way=(de,vers9)=>{
  if(roomNow||!builtTown||vers9.x<-60||!X.on)return carrefours(de,vers9)
  X.viser(vers9.x,max(17.8,vers9.z),de);if(!X.finir()||!X.suivre(de.x,de.z,L9,[vers9.x,vers9.z]))return carrefours(de,vers9)
  const P=[[de.x,de.z]];let i=0;while(i<L9.n-1){let j=i+1;while(j+1<L9.n&&j-i<40&&voit(L9.x[i],L9.z[i],L9.x[j+1],L9.z[j+1],corps*.98)&&ecart(L9,i,j+1)<.32)j++;P.push([L9.x[j],L9.z[j]]);i=j}
  return P}
 // De combien la ligne droite s'éloigne de la courbe qu'elle remplace.
 const ecart=(L,i,j)=>{const ax=L.x[i],az=L.z[i],dx=L.x[j]-ax,dz=L.z[j]-az,l=hypot(dx,dz)||1;let e=0;for(let k=i+1;k<j;k++)e=max(e,abs((L.x[k]-ax)*dz-(L.z[k]-az)*dx)/l);return e}
}
//@@ guide.js
'use strict'
// Le guide. Une seule façon de montrer le chemin, partout en ville : plan, histoire, services, contrats, lettres. Tous posent « goal » ; ici, on le montre.
//   Au sol, un fil d'or : deux brins tressés et des feuilles en pointe de flèche, qui naissent aux pieds et coulent vers le but. Il épouse le terrain, prend les
//   virages en courbe, s'écarte des passants, s'efface derrière soi ; discret quand on marche dans le bon sens, vif quand on s'arrête ou qu'on s'égare.
//   Sur le but, une bannière de lumière que l'on voit par-dessus les toits ; de près, elle se replie en un médaillon d'émail qui dit ce qu'il y a à faire.
//   Quand le but est hors de l'image, une flèche de laiton au bord de l'écran, et la distance en pas.
//   goal={name,x,z,reach?,quoi?,haut?}   quoi : le dessin du médaillon ; sans lui, on le devine (G.devine). haut : hauteur du médaillon
//   guide13.pas     pas qui restent à faire (-1 : on ne sait pas)      guide13.vu   le but est dans l'image
// Trois appels de dessin au plus (le fil, le repère, et ce que l'on en devine derrière un mur), 4 700 facettes bâties. Les formes ne changent jamais de taille : on récrit les mêmes tableaux.
const guide13={on:true,pas:-1,vu:false,pret:false,fil:null,marque:null,presence:0,nuit:0,
 dessins:'lys combat parole bourse forge brioche quintaine poisson poing don clef coupe porte patte lanterne heaume cape mortier chope plume fer laurier livre lettre pousse ancre maison parchemin epee tambour main gant plastron jambes ecu cimier arc feuille'.split(' '),
 emaux:{lys:0x23479a,combat:0x9c1f19,parole:0x23479a,bourse:0x2f6b3c,forge:0x3d3a56,brioche:0x8a4a16,quintaine:0x1f6a72,poisson:0x1f5a8a,poing:0x9c4a16,don:0x5d2f7c,clef:0x2f6b3c,coupe:0x9c1f19,porte:0x23479a,patte:0x8a4a16,lanterne:0x2a2450,heaume:0x23479a,cape:0x5d2f7c,mortier:0x2f6b3c,chope:0x8a4a16,plume:0x23479a,fer:0x8a4a16,laurier:0x9c1f19,livre:0x5d2f7c,lettre:0x1f6a72,pousse:0x2f6b3c,ancre:0x1f5a8a,maison:0x2f6b3c,parchemin:0x9c1f19,epee:0x9c1f19,tambour:0x9c4a16,main:0x1f6a72,gant:0x3d3a56,plastron:0x3d3a56,jambes:0x3d3a56,ecu:0x9c1f19,cimier:0x9c1f19,arc:0x2f6b3c,feuille:0x8a4a16}}
{
 const G=guide13,X=trace13,dom=typeof document.createElement==='function'&&!!document.body&&typeof document.body.append==='function'
 // ---- Quel dessin ? --------------------------------------------------------------------------------------------
 const lieux13={forge:'forge',heaumier:'heaume',tailleur:'cape',menagerie:'patte',registre:'plume',boulangerie:'brioche',apothicaire:'mortier',taverne:'chope',contrats:'parchemin',logis:'clef',tournoi:'coupe',galascene:'coupe',galalice:'coupe',peche:'poisson',quintaine:'quintaine',lecon:'epee',honneur:'laurier',livre12:'livre',statue12:'laurier',boite12:'lettre',terres:'porte'}
 const dessinDe=o=>lieux13[o.id]||(/^bien-|^chez-/.test(o.id)?'maison':/^magasin-/.test(o.id)?'ancre':/^lit12/.test(o.id)?'pousse':'')
 let devine=null,devineQuoi=''
 G.devine=o=>{if(o.quoi)return o.quoi;if(o===devine)return devineQuoi;devine=o;devineQuoi='lys'
  for(const L of [shops,doors])for(const s of L)if(abs(s.x-o.x)<.3&&abs(s.z-o.z)<.3){const q=dessinDe(s);if(q)return devineQuoi=q}
  if(folk.some(n=>n.name===o.name))return devineQuoi='parole';const b=typeof biens11==='object'&&/moulin|hôtel|tour|grange|halle|pont/i.test(o.name||'')?'maison':'';return devineQuoi=b||devineQuoi}
 // ---- Le fil : où en est-on, où va-t-on ---------------------------------------------------------------------------
 const CAP=560,neuf=()=>({x:new Float32Array(CAP),z:new Float32Array(CAP),n:0,long:0,net:0,i:0,s:0,s0:0,base:0,front:0,force:0,ecart:0,fin:0,vit:0})
 let vif=neuf(),vieux=neuf(),but=null,butX=0,butZ=0,tours=-1,perdu=0,arret=0,calme13=0,instant=0
 G.vif=()=>vif
 // Où l'on est sur le fil : le point le plus proche, cherché autour du précédent.
 const situer=F=>{let best=1e9,s=F.s,k9=F.i;const a9=max(0,F.i-8),b9=min(F.n-2,F.i+16);for(let i=a9;i<=b9;i++){const x=F.x[i],z=F.z[i],dx=F.x[i+1]-x,dz=F.z[i+1]-z,l=dx*dx+dz*dz||1e-6,u=clamp(((here.x-x)*dx+(here.z-z)*dz)/l),d=hypot(x+dx*u-here.x,z+dz*u-here.z);if(d<best-1e-4){best=d;s=(i+u)*.5;k9=i}}F.i=k9;F.s=s;F.ecart=best}
 // Où s'arrête le dessin : un pas avant quelqu'un, et jamais de l'autre côté d'un comptoir.
 const bout=F=>max(.4,min((F.net??F.n-1)*.5,F.long-(goal&&goal.pres!==undefined?goal.pres:.95)))
 const chercher=(force)=>{ // un nouveau fil, si la carte est prête
  const N=vieux;if(!X.suivre(here.x,here.z,N,[goal.x,goal.z]))return false
  // Le même chemin, à peu de chose près : on le remplace sans que rien ne bouge à l'œil. Sinon, l'ancien s'éteint et le neuf naît aux pieds.
  let pareil=!force&&vif.n>2&&vif.force>.05;if(pareil){const d=round13(vif.s/.5);for(let k=4;k<26&&pareil;k+=3){const i=min(N.n-1,k),j=min(vif.n-1,d+k);if(hypot(N.x[i]-vif.x[j],N.z[i]-vif.z[j])>.9)pareil=false}}
  const M=vif;vif=N;vieux=M;Object.assign(vif,{i:0,s:0,s0:0,ecart:0,vit:M.vit});if(pareil){vif.base=M.base+M.s0;vif.front=M.front;vif.force=M.force;vieux.force=0}else{vif.base=0;vif.front=0;vif.force=0}
  if(pareil)epouser(vif,vieux);for(let q=pareil?5:18;q--;)onduler(vif,.1) // il contourne déjà les gens quand il paraît
  vif.fin=bout(vif);perdu=0;return true}
 const round13=v=>floor(v+.5)
 // Le neuf se couche dans les plis de l'ancien, là où ils se suivent : du même côté des gens, sans un sursaut.
 const epouser=(N,M)=>{const d=round13(M.s/.5);for(let i=1;i<min(N.n-2,60);i++){let best=1.4,X9=0,Z9=0;for(let j=max(0,d+i-5);j<min(M.n-1,d+i+5);j++){const x=M.x[j],z=M.z[j],dx=M.x[j+1]-x,dz=M.z[j+1]-z,u=clamp(((N.x[i]-x)*dx+(N.z[i]-z)*dz)/(dx*dx+dz*dz||1e-6)),e=hypot(x+dx*u-N.x[i],z+dz*u-N.z[i]);if(e<best){best=e;X9=x+dx*u;Z9=z+dz*u}}
  if(best>=1.4)return;const w=1-ease(clamp((i-44)/14)),x=mix(N.x[i],X9,w),z=mix(N.z[i],Z9,w);if(X.large(x,z)>=X.corps*.9||z<17.6){N.x[i]=x;N.z[i]=z}}}
 // Les passants : le fil les contourne. Celui vers qui l'on va, lui, l'attend.
 const gx=new Float32Array(28),gz=new Float32Array(28),gr=new Float32Array(28);let ng=0
 const passants13=()=>{ng=0;const mettre=(x,z,r)=>{if(ng>27||abs(x-here.x)>17||abs(z-here.z)>17||hypot(x-goal.x,z-goal.z)<1.3||hypot(x-here.x,z-here.z)<.8)return;gx[ng]=x;gz[ng]=z;gr[ng++]=r}
  for(let i=0;i<folk.length;i++){const n=folk[i];if(!n.absent&&n.x>-60)mettre(n.x,n.z,(n.r||.34)+.72)}for(let i=0;i<invites.length;i++)mettre(invites[i][0],invites[i][1],invites[i][2]+.62)
  if(typeof recit==='object'){const o=recit.acteur?.();if(o)mettre(o.x,o.z,1.1)}}
 const onduler=(F,dt)=>{const k=min(1,dt*5.5),a9=F.i+3,b9=min(F.n-4,F.i+58);passants13()
  for(let i=a9;i<b9;i++){let x=F.x[i],z=F.z[i],u=((F.x[i-1]+F.x[i+1])/2-x)*.6*k,v=((F.z[i-1]+F.z[i+1])/2-z)*.6*k
   for(let q=0;q<ng;q++){const dx=x-gx[q],dz=z-gz[q],R9=gr[q];if(abs(dx)>=R9||abs(dz)>=R9)continue;const d=hypot(dx,dz);if(d>=R9)continue;if(d<.05){u+=(F.z[i+1]-F.z[i-1])*k*.4;v-=(F.x[i+1]-F.x[i-1])*k*.4}else{u+=dx/d*(R9-d)*.55*k;v+=dz/d*(R9-d)*.55*k}}
   const d=X.large(x,z);if(d<1.1&&z>17.6){const e=.3,p=X.large(x+e,z)-X.large(x-e,z),q=X.large(x,z+e)-X.large(x,z-e),g=hypot(p,q);if(g>.02){u+=p/g*(1.1-d)*.25*k;v+=q/g*(1.1-d)*.25*k}}
   const l=hypot(u,v),m=2.2*dt;if(l>m){u*=m/l;v*=m/l}x+=u;z+=v;if(X.large(x,z)>=min(X.corps*.95,d)||z<17.6){F.x[i]=x;F.z[i]=z}}}
 // ---- Les deux objets --------------------------------------------------------------------------------------------------
 // Le fil : cent trente-deux pas de tissage, cinq points de large, deux fils (le neuf et celui qui s'éteint), et une poussière d'or qui flotte dessus.
 const NS=132,NL=5,NE=26,NV=NS*NL*2+NE*4,LARGE=[-1,-.5,0,.5,1],pasDe=k=>k*.19+.0011*k*k-1.1,OUVRE=1.0,FERME0=4.4,FERME1=12.6
 const glsl={}
 G.glsl=glsl
 glsl.filV=`attribute vec4 quoi;attribute vec2 coin;uniform vec4 uFil[2];varying vec4 vQ;varying vec2 vC;varying vec4 vF;
void main(){vQ=quoi;vC=coin;vF=quoi.w>.5&&quoi.w<1.5?uFil[1]:uFil[0];vec4 mv=modelViewMatrix*vec4(position,1.);
 if(quoi.w>1.5)mv.xy+=coin*quoi.y;
 gl_Position=vF.y<.004?vec4(2.,2.,2.,1.):projectionMatrix*mv;}`
 // Le dessin : une feuille d'or cernée d'encre, comme dans un livre d'heures. s : mètres le long du fil ; t : en travers ; u : mètres depuis les pieds.
 glsl.filF=`precision highp float;varying vec4 vQ;varying vec2 vC;varying vec4 vF;uniform float uT,uPres,uNeige,uNuit,uDeb;
#define S(a,b,x) smoothstep(a,b,x)
const vec3 OR=vec3(1.,.76,.27),CLAIR=vec3(1.,.95,.70),AMBRE=vec3(.74,.36,.05),ENCRE=vec3(.17,.065,.012);
float net(float d){return clamp(.5-d/(fwidth(d)*1.15+1e-5),0.,1.);}
// Une paire de feuilles en pointe de flèche : L longueur, W demi-largeur, E épaisseur. Rend la distance au bord, et la place dans la feuille.
vec2 feuille(float f,float y,float L,float W,float E){float u=clamp(y/W,0.,1.),c=-L*(.72*u+.28*u*u),e=E*(1.-pow(u,1.7))*(1.-.35*exp(-u*u*39.))+.004,p=L*(.72+.56*u)/W;
 return vec2(y<W?(abs(f-c)-e)/sqrt(1.+p*p):length(vec2(y-W,f+L)),(f-c)/max(e,.001));}
void main(){
 if(vQ.w>1.5){ // un grain de poussière d'or : un éclat à quatre branches
  float r=length(vC),k=exp(-r*r*7.)*.8+exp(-abs(vC.x*vC.y)*90.)*(1.-r)*step(r,1.);k*=vQ.z;if(k<.006)discard;gl_FragColor=vec4(mix(OR,CLAIR,k)*k,k*.25);return;}
 float s=vQ.x,t=vQ.y,u=vQ.z,g=vC.x,y=abs(abs(t)-g),serre=1.-.24*S(.06,.5,g),flot=s-uT*1.15,front=vF.x,force=vF.y,fin=vF.z;
 float G=S(front,front-1.5,u)*S(uDeb,uDeb+.75,u)*(1.-S(25.,37.,u))*S(fin,fin-.7,u)*force;if(G<.004)discard;
 // Trois finesses : plus c'est loin, plus les feuilles s'allongent et s'espacent ; l'œil rasant les voit toutes pareilles.
 float D=9.,nv=0.;for(int i=0;i<3;i++){float n=float(i),L=i==0?1.5:i==1?3.:6.,k=(i==0?1.-S(7.,11.,u):i==1?S(7.,11.,u)*(1.-S(17.,24.,u)):S(17.,24.,u));if(k<.02)continue;
  float f=(fract(flot/L)-.86)*L;if(f>.14*L)f-=L;vec2 q=feuille(f,y,(i==0?.66*serre:i==1?1.25:2.5)*(.55+.45*k),(i==0?.46*serre:i==1?.54:.62)*k,(i==0?.27*serre:i==1?.52:1.1)*k);if(q.x<D){D=q.x;nv=q.y;}}
 float ph=flot*4.18879,ech=1.+u*.05,am=.066*ech*(1.-S(9.,16.,u)),ep=.0165*ech,o=abs(sin(ph)*am);
 float tige=abs(y-o)-ep,d=min(D,tige),fo=D<=tige?1.:0.;
 float onde=exp(-pow((fract((s-uT*6.)/11.)-.5)*8.5,2.)),nait=exp(-pow((u-front+.8)*1.3,2.));onde=max(onde*(.35+.65*uPres),nait*1.4);
 float lisse=max(d,0.),halo=exp(-lisse*lisse/(.030*ech)),lit=(1.-S(g*.6,g+.12,abs(t)))*S(.02,.30,g),pres=uPres;
 vec3 c=mix(AMBRE,OR,S(.010,-.040,d));float haut=S(-.25,1.,nv)*fo;c=mix(c,CLAIR,clamp(haut*.80+onde*.50+(1.-fo)*.25,0.,1.));c*=1.-.34*exp(-pow((nv+.12)/.15,2.))*fo;
 // Du fond vers l'œil : l'ombre qui détache la feuille du pavé, le cerne d'encre, la feuille d'or ; puis la lumière qui passe.
 float A=exp(-lisse*lisse/(.010*ech))*(.30+.16*uNeige)*G*(.55+.45*pres);vec3 q=ENCRE*.5*A;
 float e=net(d-.030*sqrt(ech))*(.72+.18*uNeige)*G*(.72+.28*pres);q=ENCRE*e+q*(1.-e);A=e+A*(1.-e);
 e=net(d)*G*(.74+.26*pres);q=c*e+q*(1.-e);A=e+A*(1.-e);
 q+=OR*(halo*(.20+.46*onde)+lit*(.045+.14*onde))*G*(.35+.65*pres)*(.62+.50*uNuit);
 gl_FragColor=vec4(q,A);}`
 // Le repère : au sol une rosace, un rai de lumière, la bannière, et le médaillon. partie : 0 rosace, 1 rai, 2 étoffe, 3 médaillon.
 glsl.marV=`attribute vec4 part;uniform float uT,uR,uH,uBan,uTour,uVoit,uGros,uPsi,uVoile;uniform vec3 uSwing;varying vec4 vP;varying vec3 vN,vO;varying float vTon;
void main(){vP=part;vec3 p=position,n=normal;float g=part.x;vTon=1.;
 if(g<.5){float c=cos(uPsi),s=sin(uPsi);p=vec3((p.x*c-p.z*s)*uGros,p.y,(p.x*s+p.z*c)*uGros);} // la rosace ne tourne pas avec l'œil
 else if(g<1.5){float y0=uH-uR*(1.+3.6*uBan);p=vec3(p.x*uR*(.35+.65*uBan),mix(.05,max(.1,y0),p.y),0.);}
 else if(g<2.5){float v=-p.y,a=sin(uT*1.7-v*4.2)*.5+sin(uT*2.9-v*7.+p.x*2.)*.22;vTon=.5+.5*cos(uT*1.7-v*4.2+p.x*1.6);p=vec3((p.x+a*.10*v)*uR*(1.-.10*v),uH-uR*(.35+4.1*v*uBan),a*uR*.5*v-uR*.12);}
 else{float c=cos(uSwing.x),s=sin(uSwing.x);p=vec3(p.x*c+p.z*s,p.y,-p.x*s+p.z*c);n=vec3(n.x*c+n.z*s,n.y,-n.x*s+n.z*c);c=cos(uSwing.y);s=sin(uSwing.y);p=vec3(p.x,p.y*c-p.z*s,p.y*s+p.z*c);n=vec3(n.x,n.y*c-n.z*s,n.y*s+n.z*c);p=p*uR*uSwing.z+vec3(0.,uH,0.);}
 vec4 mv=modelViewMatrix*vec4(p,1.);vN=normalMatrix*n;vO=-mv.xyz;gl_Position=uVoit<.004||(g>.5&&g<2.5&&uBan<.01)||(uVoile<.99&&g<1.5)?vec4(2.,2.,2.,1.):projectionMatrix*mv;}`
 glsl.marF=`precision highp float;varying vec4 vP;varying vec3 vN,vO;varying float vTon;uniform sampler2D uRelief;uniform vec4 uCase;uniform vec3 uEmail;uniform float uT,uVoit,uBan,uNuit,uPouls,uLong,uVoile;
#define S(a,b,x) smoothstep(a,b,x)
const vec3 OR=vec3(1.,.79,.33),CLAIR=vec3(1.,.955,.74),AMBRE=vec3(.78,.40,.07),ENCRE=vec3(.16,.06,.02);
float net(float d){return clamp(.5-d/(fwidth(d)*1.15+1e-5),0.,1.);}
// L'or voit le monde : terre brune en bas, un trait sombre à l'horizon, le ciel chaud au-dessus, et le soleil en haut à gauche.
vec3 or9(vec3 n,vec3 v,float mat){vec3 r=reflect(-v,n);float h=r.y*.5+.5;vec3 c=mix(vec3(.42,.21,.06),vec3(.74,.44,.13),S(.0,.30,h));c=mix(c,vec3(.50,.27,.07),exp(-pow((h-.36)/.06,2.))*.75);c=mix(c,vec3(1.,.76,.31),S(.38,.52,h));c=mix(c,vec3(1.,.94,.70),S(.64,.92,h));
 vec3 L=normalize(vec3(-.45,.62,.64));c*=.70+.46*max(0.,dot(n,L));c+=vec3(1.,.93,.74)*pow(max(0.,dot(r,L)),mix(60.,16.,mat))*.80;return c*(1.-.18*uNuit);}
void main(){float g=vP.x;vec3 c;float a;
 if(g<.5){ // la rosace : un anneau d'or, quatre feuilles qui montrent le centre
  vec2 p=vP.yz;float r=length(p),k=atan(p.y,p.x)+uT*.22,q=(fract(k*.63662)-.5)*1.5708,f=.98-r;vec2 z=vec2(r*cos(q),r*sin(q));float y=abs(z.y),x=1.06-z.x,W=.21,u=clamp(y/W,0.,1.),m=-.30*(.72*u+.28*u*u)+.34,e=.12*(1.-pow(u,1.7))+.004,d=y<W?(abs(x-m)-e)*.58:9.;
  float an=abs(r-.98)-.022,an2=abs(r-.90)-.009;d=min(d,min(an,an2));float l=exp(-pow((r-.94)/.22,2.));a=net(d-.020)*.60;c=ENCRE*a;float b=net(d);c=mix(AMBRE,mix(OR,CLAIR,.35+.35*sin(uT*3.)),S(.01,-.03,d))*b+c*(1.-b);a=b+a*(1.-b);c+=OR*l*(.16+.30*uPouls)*(.7+.5*uNuit);float w=uVoit*(1.-S(1.06,1.22,r));gl_FragColor=vec4(c*w,a*w);return;}
 if(g<1.5){float x=abs(vP.y),v=vP.z,k=exp(-x*x*16.)*.30+exp(-x*x*420.)*.75;k*=S(0.,.05,v)*(.55+.45*v)*(.85+.15*sin(uT*2.3-v*9.));k*=uVoit*uBan;gl_FragColor=vec4(mix(OR,CLAIR,exp(-x*x*300.))*k,k*.55);return;}
 if(g<2.5){ // l'étoffe : une soie de lumière à la couleur de l'émail, bordée d'or, la queue fendue
  float x=vP.y,v=vP.z,y=abs(x),d=-min((1.-.20*(1.-y*1.9)-v)*uLong,.5-y);a=net(d);if(a<.004)discard;float bo=net(-(d+.075)),fi=net(abs(d+.120)-.013),li=net(abs(fract(v*3.4+.5*y*1.6)-.5)*.29-.022)*S(.06,.16,v);
  vec3 em=uEmail*(1.05+.9*vTon)+vec3(.05,.04,.02);c=mix(em,OR*(.72+.46*vTon),max(max(bo,fi*.9),li*.42));c=mix(ENCRE,c,S(-.0,-.028,d));c+=OR*.10*vTon;float w=uVoit*uBan*a*uVoile;gl_FragColor=vec4(c*w*(.92+.10*uNuit),w*.94);return;}
 vec3 n=normalize(vN),v=normalize(vO);float m=vP.w;a=uVoit*uVoile;
 if(m<.5)c=or9(n,v,.2); // la jante, les perles, la bélière
 else{ // l'émail et le dessin en relief
  vec2 uv=vP.yz,k=uv*.5*.98+.5;vec2 o=uCase.xy+k*uCase.zw,e=vec2(uCase.z*.012,0.),f=vec2(0.,uCase.w*.012);float h=texture2D(uRelief,o).r,hx=texture2D(uRelief,o+e).r-texture2D(uRelief,o-e).r,hy=texture2D(uRelief,o+f).r-texture2D(uRelief,o-f).r;
  float r=length(uv),t=atan(uv.y,uv.x),ray=abs(fract(t*3.50141)*2.-1.)-.5;vec3 l=normalize(vec3(-.45,.62,.64));vec3 b=uEmail*(1.08+.55*(1.-S(.1,1.,length(uv-vec2(-.28,.34)))))*(1.+.16*ray*S(.05,.3,r));b*=.78+.34*max(0.,dot(n,l));vec3 rf=reflect(-v,n);b+=vec3(1.,.96,.88)*pow(max(0.,dot(rf,l)),26.)*.45+vec3(.75,.85,1.)*S(.55,1.,rf.y*.5+.5)*.10;b*=1.-.55*S(.86,1.,r);
  vec3 g9=or9(normalize(n+vec3(-hx,-hy,0.)*1.9),v,.55)*1.06;c=mix(b,ENCRE,S(.05,.15,h)*(1.-S(.25,.34,h))*.95);c=mix(c,g9,S(.25,.34,h));}
 c+=OR*uPouls*.22;gl_FragColor=vec4(c*a,a);}`
 const uFil=[new T.Vector4(0,0,0,0),new T.Vector4(0,0,0,0)],U=G.uniformes={uT:{value:0},uPres:{value:1},uNeige:{value:0},uNuit:{value:0},uDeb:{value:-1},uFil:{value:uFil}},UM={uT:U.uT,uNuit:U.uNuit,uR:{value:.3},uH:{value:3},uBan:{value:0},uTour:{value:0},uVoit:{value:0},uGros:{value:1},uPsi:{value:0},uSwing:{value:V(0,0,1)},uRelief:{value:null},uCase:{value:new T.Vector4(0,0,.125,.2)},uEmail:{value:new T.Color(0x23479a)},uPouls:{value:0},uLong:{value:4},uVoile:{value:1}},UV={...UM,uVoile:{value:.42}};G.marques=UM
 let P=null,Q=null,C=null
 const matiere=(v,f,u)=>new T.ShaderMaterial({vertexShader:v,fragmentShader:f,uniforms:u,transparent:true,premultipliedAlpha:true,depthWrite:false,fog:false,toneMapped:false,side:T.DoubleSide})
 const tisserFil=()=>{ // la trame, une fois pour toutes ; seules les places changent
  P=new Float32Array(NV*3);Q=new Float32Array(NV*4);C=new Float32Array(NV*2);const I=[];for(let f=0;f<2;f++){const o=f*NS*NL;for(let k=0;k<NS;k++)for(let j=0;j<NL;j++){Q[(o+k*NL+j)*4+2]=pasDe(k);Q[(o+k*NL+j)*4+3]=f}for(let k=0;k<NS-1;k++)for(let j=0;j<NL-1;j++){const q=o+k*NL+j;I.push(q,q+1,q+NL,q+1,q+NL+1,q+NL)}}
  const o=NS*NL*2;for(let e=0;e<NE;e++){const q=o+e*4;[[-1,-1],[1,-1],[1,1],[-1,1]].forEach(([x,y],i)=>{C[(q+i)*2]=x;C[(q+i)*2+1]=y;Q[(q+i)*4+3]=2});I.push(q,q+1,q+2,q,q+2,q+3)}
  const g=new T.BufferGeometry(),dyn=(A,n)=>{const b=new T.BufferAttribute(A,n);b.setUsage?.(T.DynamicDrawUsage);return b};g.setAttribute('position',dyn(P,3));g.setAttribute('quoi',dyn(Q,4));g.setAttribute('coin',dyn(C,2));g.setIndex(I)
  const m=new T.Mesh(g,matiere(glsl.filV,glsl.filF,U));m.frustumCulled=false;m.renderOrder=2;m.visible=false;m.userData.scenery=true;return m}
 const NR=11;let rosace=null
 const forgerMarque=()=>{
  const p=[],n=[],a9=[],I=[],pt=(x,y,z,nx,ny,nz,g,u,v,w)=>{p.push(x,y,z);n.push(nx,ny,nz);a9.push(g,u,v,w);return p.length/3-1}
  for(let j=0;j<NR;j++)for(let i=0;i<NR;i++){const x=(i/(NR-1)*2-1)*1.24,z=(j/(NR-1)*2-1)*1.24;pt(x,0,z,0,1,0,0,x,z,0)}for(let j=0;j<NR-1;j++)for(let i=0;i<NR-1;i++){const q=j*NR+i;I.push(q,q+NR,q+1,q+1,q+NR,q+NR+1)}rosace=p.length/3
  for(let i=0;i<9;i++)for(const x of [-1,1])pt(x*.55,i/8,0,0,0,1,1,x,i/8,0);for(let i=0;i<8;i++){const q=rosace+i*2;I.push(q,q+1,q+2,q+1,q+3,q+2)}
  {const o=p.length/3,nx=7,ny=19;for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){const x=i/(nx-1)-.5,v=j/(ny-1);pt(x*1.62,-v,0,0,0,1,2,x,v,0)}for(let j=0;j<ny-1;j++)for(let i=0;i<nx-1;i++){const q=o+j*nx+i;I.push(q,q+nx,q+1,q+1,q+nx,q+nx+1)}}
  // Le médaillon, tourné comme au tour d'orfèvre : champ creux, gorge, jante bombée, dos fermé.
  const nr=44,tour=(L,m)=>{for(let k=0;k<L.length-1;k++){const [r0,z0]=L[k],[r1,z1]=L[k+1],l=hypot(r1-r0,z1-z0)||1,sr=-(z1-z0)/l,sz=(r1-r0)/l,o=p.length/3;const N9=(k0,k1)=>{const A=L[k0],B=L[k1],q=hypot(B[0]-A[0],B[1]-A[1])||1;return [-(B[1]-A[1])/q,(B[0]-A[0])/q]},doux=(i,i0)=>{if(i<1||i>L.length-2)return N9(i0,i0+1);const [a,b]=N9(i-1,i),[c,d]=N9(i,i+1);if(a*c+b*d<.55)return N9(i0,i0+1);const q=hypot(a+c,b+d);return [(a+c)/q,(b+d)/q]},A=doux(k,k),B=doux(k+1,k)
   for(let i=0;i<=nr;i++){const h=tau*i/nr,c=sin(h),s=cos(h);pt(r0*c,r0*s,z0,A[0]*c,A[0]*s,A[1],3,r0*c/.80,r0*s/.80,m);pt(r1*c,r1*s,z1,B[0]*c,B[0]*s,B[1],3,r1*c/.80,r1*s/.80,m)}
   for(let i=0;i<nr;i++){const q=o+i*2;I.push(q,q+2,q+1,q+1,q+2,q+3)}}}
  tour([[.985,-.070],[.60,-.085],[.02,-.085]],0)
  {const o=pt(0,0,.085,0,0,1,3,0,0,1);for(let i=0;i<=nr;i++){const h=tau*i/nr;pt(.80*sin(h),.80*cos(h),.085,0,0,1,3,sin(h),cos(h),1)}for(let i=0;i<nr;i++)I.push(o,o+i+2,o+i+1)}
  tour([[.795,.080],[.800,.135],[.822,.176],[.860,.200],[.900,.208],[.940,.200],[.985,.170],[1.012,.115],[1.018,.050],[1.005,-.030],[.985,-.070]],0)
  const perle=(x,y,z,r,nt=7,np=3)=>{const o=p.length/3;for(let j=0;j<=np;j++)for(let i=0;i<nt;i++){const h=tau*i/nt,f=PI/2*j/np,c=cos(f);pt(x+r*c*sin(h),y+r*c*cos(h),z+r*sin(f),c*sin(h),c*cos(h),sin(f),3,0,0,0)}for(let j=0;j<np;j++)for(let i=0;i<nt;i++){const q=o+j*nt+i,s=o+j*nt+(i+1)%nt;I.push(q,q+nt,s,s,q+nt,s+nt)}}
  for(let i=0;i<20;i++){const h=tau*(i+.5)/20;perle(.905*sin(h),.905*cos(h),.200,.050)}
  // La bélière, en haut : l'anneau par où le médaillon pend à sa lumière.
  {const o=p.length/3,A=14,B=6;for(let i=0;i<A;i++)for(let j=0;j<B;j++){const h=tau*i/A,f=tau*j/B,r=.125+.040*cos(f);pt(r*sin(h),1.115+r*cos(h),.05+.040*sin(f),cos(f)*sin(h),cos(f)*cos(h),sin(f),3,0,0,0)}for(let i=0;i<A;i++)for(let j=0;j<B;j++){const q=o+i*B+j,s=o+((i+1)%A)*B+j,q2=o+i*B+(j+1)%B,s2=o+((i+1)%A)*B+(j+1)%B;I.push(q,q2,s,s,q2,s2)}}
  const g=new T.BufferGeometry(),b=new T.BufferAttribute(new Float32Array(p),3);b.setUsage?.(T.DynamicDrawUsage);g.setAttribute('position',b);g.setAttribute('normal',new T.Float32BufferAttribute(n,3));g.setAttribute('part',new T.Float32BufferAttribute(a9,4));g.setIndex(I)
  g.addGroup(0,I.length,1);g.addGroup(0,I.length,0);const net9=matiere(glsl.marV,glsl.marF,UM),voile9=matiere(glsl.marV,glsl.marF,UV),m=new T.Mesh(g,[net9,voile9]);net9.side=voile9.side=T.FrontSide;voile9.depthFunc=T.GreaterDepth;m.frustumCulled=false;m.renderOrder=3;m.visible=false;m.userData.scenery=true;return m}
 G.batir=()=>{if(R.software||G.fil)return;G.fil=tisserFil();G.marque=forgerMarque();G.facettes=(G.fil.geometry.index.count+G.marque.geometry.index.count)/3;town.add(G.fil,G.marque)
  if(dom&&T.TextureLoader)new T.TextureLoader().load('jalons-relief.webp?v=52',t=>{t.generateMipmaps=true;t.minFilter=T.LinearMipmapLinearFilter;t.flipY=true;t.needsUpdate=true;UM.uRelief.value=t;G.pret=true;R.initTexture?.(t)})}
 // ---- Écrire le fil -------------------------------------------------------------------------------------------------------
 // Une courbe qui passe près de ses points sans jamais casser ; près des pieds, elle rejoint l'endroit où l'on est vraiment.
 const lit={x:0,z:0,tx:0,tz:1}
 const lire=(F,s)=>{const v=s/.5,i=floor(v),u=v-i,n=F.n-1,a=min(n,max(0,i-1)),b=min(n,max(0,i)),c=min(n,i+1),d=min(n,i+2),u2=u*u,u3=u2*u,w0=(1-3*u+3*u2-u3)/6,w1=(4-6*u2+3*u3)/6,w2=(1+3*u+3*u2-3*u3)/6,w3=u3/6;lit.x=F.x[a]*w0+F.x[b]*w1+F.x[c]*w2+F.x[d]*w3;lit.z=F.z[a]*w0+F.z[b]*w1+F.z[c]*w2+F.z[d]*w3
  const e0=(-1+2*u-u2)/2,e1=(-4*u+3*u2)/2,e2=(1+2*u-3*u2)/2,e3=u2/2;let tx=F.x[a]*e0+F.x[b]*e1+F.x[c]*e2+F.x[d]*e3,tz=F.z[a]*e0+F.z[b]*e1+F.z[c]*e2+F.z[d]*e3;const l=hypot(tx,tz);if(l>1e-4){lit.tx=tx/l;lit.tz=tz/l}return lit}
 G.lire=lire
 const pw={x:0,z:0},sol13=(x,z)=>{pw.x=x;pw.z=z;return horsLice9(pw)?ground(x,z):level(x*gC+z*gS,-x*gS+z*gC)}
 // Tout droit devant, le corps du chevalier cacherait un fil seul : autour de lui, le fil s'ouvre en deux brins qui passent de chaque côté, puis se referme en tresse.
 // L'ouverture se serre là où la rue est étroite, au bord des gens et dans les virages ; elle ne change jamais d'un coup.
 const OU=[new Float32Array(NS),new Float32Array(NS)],place13=new Float32Array(NS*4)
 const ecrireFil=(F,f)=>{const o=f*NS*NL,G9=OU[f],reste=F.fin-F.s0;lire(F,F.s0);const ox=f?0:here.x-lit.x,oz=f?0:here.z-lit.z,L=min(F.fin+.6,F.long)
  let tx=0,tz=0,u0=0;for(let k=0;k<NS;k++){const u=pasDe(k),s=min(L,F.s0+u);lire(F,max(0,s));const w=f?0:1-ease(clamp(u/3.4)),q=k*4,x=lit.x+ox*w+lit.tx*min(0,s),z=lit.z+oz*w+lit.tz*min(0,s);place13[q]=x;place13[q+1]=z;place13[q+2]=lit.tz;place13[q+3]=-lit.tx
   let g=OUVRE*(1-ease(clamp((u-FERME0)/(FERME1-FERME0))))*ease(clamp((reste-u-.2)/1.6));if(g>.01){if(z>18)g=min(g,X.large(x,z)-.30);for(let i=0;i<ng;i++){const e=hypot(x-gx[i],z-gz[i])-gr[i]+.34;if(e<g)g=e}if(k){const tour=abs(tx*lit.tz-tz*lit.tx)/(u-u0);if(tour>.05)g=min(g,.62/tour)}g=max(0,g)}
   G9[k]=k?min(g,G9[k-1]+(u-u0)*.42):g;tx=lit.tx;tz=lit.tz;u0=u}
  for(let k=NS-2;k>=0;k--)G9[k]=min(G9[k],G9[k+1]+(pasDe(k+1)-pasDe(k))*.42)
  for(let k=0;k<NS;k++){const u=pasDe(k),q=k*4,g=G9[k];for(let j=0;j<NL;j++){const v=o+k*NL+j,l=LARGE[j]*(.72+g),X9=place13[q]+place13[q+2]*l,Z9=place13[q+1]+place13[q+3]*l;P[v*3]=X9;P[v*3+1]=sol13(X9,Z9)+.034;P[v*3+2]=Z9;Q[v*4]=F.base+F.s0+u;Q[v*4+1]=l;C[v*2]=g}}
  uFil[f].set(F.front,F.force,reste,0)}
 const eclats=(F,force)=>{const o=NS*NL*2,B9=min(15,F.fin-F.s0-.4,F.front);for(let e=0;e<NE;e++){const g=e*.61803%1,h=e*.38197%1,s=((g*15+instant*(.55+.5*h))%15)-.2,vie=sin(PI*((s+.2)/15)),y=.10+.62*h+.10*sin(instant*1.3+e*2.1);let k=s<B9?force*vie*(.35+.65*pow13(.5+.5*sin(instant*(2.1+1.7*h)+e*1.9))):0;lire(F,max(0,min(F.long,F.s0+s)));const c=(e%2?1:-1)*OU[0][min(NS-1,max(0,floor((sqrt(.0361+.0044*(s+1.1))-.19)/.0022)))]+.30*sin(e*2.4+instant*.5),x=lit.x+lit.tz*c,z=lit.z-lit.tx*c,Y=sol13(x,z)+y,T9=.045+.05*g;for(let i=0;i<4;i++){const v=o+e*4+i;P[v*3]=x;P[v*3+1]=Y;P[v*3+2]=z;Q[v*4+1]=T9;Q[v*4+2]=k}}}
 const pow13=v=>v*v*v
 // ---- Poser le repère ----------------------------------------------------------------------------------------------------------
 const ici={x:0,z:0,y:0,haut:2.9,k:0},vue=V();let rx=1e9,rz=1e9,quoiVu=''
 const auRival=(x,z)=>{const o=typeof recit==='object'&&recit.acteur?.();return !!o&&hypot(o.x-x,o.z-z)<.8}
 const poserMarque=(x,z,haut,quoi,dt,voit)=>{ // haut : au-dessus de la tête ou de la porte
  const m=G.marque,y=sol13(x,z);if(hypot(x-rx,z-rz)>.02){rx=x;rz=z;const A=m.geometry.attributes.position,B9=A.array;for(let i=0;i<rosace;i++){const v=i*3;B9[v+1]=0}for(let i=0;i<rosace;i++){const v=i*3;B9[v+1]=sol13(x+B9[v],z+B9[v+2])-y+.036}A.needsUpdate=true}
  m.position.set(x,y,z);const CX=camera.position.x,CZ=camera.position.z,dx=CX*gC-CZ*gS-x,dz=CX*gS+CZ*gC-z,D9=hypot(dx,dz),psi=atan2(dx,dz),D=hypot(here.x-x,here.z-z),loin=ease((D-9.5)/7);ici.k=mix(ici.k,loin,min(1,dt*4));const k=ici.k
  m.rotation.y=psi;UM.uPsi.value=psi;const r=clamp(.0275*(D9+2),.24,k>.02?2.1:.60),pixel=2*D9/(camera.projectionMatrix.elements[5]*innerHeight),nomme13=quoi==='combat'||quoi==='lanterne'||auRival(x,z),pres9=nomme13?2.44+54*pixel+r:max(haut,2.42+r*1.25),h=mix(pres9+.05*sin(instant*1.9),max(pres9,2.5+.135*D),k);UM.uR.value=r*(1+.05*sin(instant*3)*(1-k));UM.uH.value=h;UM.uBan.value=ease(k);UM.uVoit.value=voit;UM.uLong.value=4.1/1.62*1.0
  UM.uSwing.value.set(.42*sin(instant*.9)*(1-k*.6),-.10+.05*sin(instant*1.3),1);UM.uPouls.value=max(0,UM.uPouls.value-dt*1.4);UM.uGros.value=1
  if(quoi!==quoiVu){quoiVu=quoi;const i=max(0,G.dessins.indexOf(quoi)),C9=8,L9=5;UM.uCase.value.set((i%C9)/C9,1-(floor(i/C9)+1)/L9,1/C9,1/L9);UM.uEmail.value.set(G.emaux[quoi]??0x23479a);const e=UM.uEmail.value;e.convertLinearToSRGB?.()}
  // Où tombe-t-il dans l'image ? La flèche du bord en a besoin.
  vue.set(x*gC+z*gS,y+h,-x*gS+z*gC)}
 // Le lieu du repère : au-dessus de quelqu'un, ou un pas vers la porte ou le comptoir.
 const oriente={o:null,x:0,z:0,haut:2.9}
 const lieuDuBut=o=>{const n=o.qui13;if(oriente.o===o&&!n&&abs(o.x-oriente.bx)<.05&&abs(o.z-oriente.bz)<.05)return oriente
  const q=G.devine(o),corps=q==='combat'||q==='parole'||q==='lanterne';oriente.o=o;oriente.bx=o.x;oriente.bz=o.z;let x=o.x,z=o.z
  if(!corps&&!roomNow&&z>18){const e=.45;let p=X.large(x+e,z)-X.large(x-e,z),r=X.large(x,z+e)-X.large(x,z-e);const l=hypot(p,r);if(l>.12){x-=p/l*.75;z-=r/l*.75}}
  oriente.x=x;oriente.z=z;oriente.haut=o.haut??(corps?3.15:q==='poisson'||q==='quintaine'||q==='lys'?2.35:2.9);return oriente}
 // ---- La flèche de laiton, au bord ---------------------------------------------------------------------------------------------------
 let fleche=null,texte9='',cote9=0
 const batirFleche=()=>{fleche=make('div','');fleche.id='fleche13';fleche.setAttribute('aria-hidden','true');const s=make('div','tourne13');s.innerHTML='<svg viewBox="0 0 120 120"><defs><linearGradient id="laiton13" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff3bd"/><stop offset=".38" stop-color="#f0b440"/><stop offset=".62" stop-color="#b87414"/><stop offset="1" stop-color="#7a4408"/></linearGradient></defs><path d="M60 3C64 14 74 25 87 32C80 31 74 32 70 36C67 33 63 31.500 60 31.500C57 31.500 53 33 50 36C46 32 40 31 33 32C46 25 56 14 60 3Z" fill="url(#laiton13)" stroke="#1c0b06" stroke-width="3.200" stroke-linejoin="round"/><path d="M60 10V28" stroke="#6b3a0c" stroke-width="2" stroke-linecap="round"/><path d="M59 11C54 20 47 26 41 29" stroke="#fffbe2" stroke-width="1.700" fill="none" stroke-linecap="round"/></svg>';const i=make('i','jalon13'),b=make('b','');fleche.append(s,i,b);fleche.tourne=s;fleche.icone=i;fleche.mot=b;document.body.append(fleche)}
 G.jalon=(e,quoi)=>{const i=max(0,G.dessins.indexOf(quoi));e.style.backgroundPosition=`${(i%8)/7*100}% ${floor(i/8)/4*100}%`}
 const montrerFleche=(quoi,oui)=>{if(!dom)return;if(!oui){if(fleche&&cote9){cote9=0;fleche.className=''}return}if(!fleche)batirFleche()
  vue.project(camera);const W=innerWidth,H=innerHeight,bas=H<=520,etroit=W<H,derriere=vue.z>1;let nx=vue.x,ny=vue.y;const dedans=!derriere&&abs(nx)<(etroit?.80:.90)&&ny<.86&&ny>-.72;G.vu=dedans;if(dedans){if(cote9){cote9=0;fleche.className=''}return}
  if(derriere){nx=-nx;ny=-ny;if(abs(nx)<.35&&abs(ny)<.9)nx=nx<0?-.35:.35;ny=min(ny,-.2)}
  // Le bord utile : sous la barre du haut, au-dessus des pouces ; ni sur le manche, ni sur les boutons.
  const x0=etroit?44:bas?64:58,x1=W-x0,y0=etroit?.26*H:bas?96:.27*H,y1=etroit?.60*H:bas?.52*H:.60*H,cx=W/2,cy=(y0+y1)/2;let dx=nx*W/2,dy=-ny*H/2;const l=hypot(dx,dy)||1;dx/=l;dy/=l;const k=min(dx?((dx>0?x1:x0)-cx)/dx:1e9,dy?((dy>0?y1:y0)-cy)/dy:1e9),x=cx+dx*k,y=cy+dy*k,a9=atan2(dx,-dy)
  if(!cote9){cote9=1;fleche.className='la';G.jalon(fleche.icone,quoi);fleche.quoi=quoi}if(fleche.quoi!==quoi){fleche.quoi=quoi;G.jalon(fleche.icone,quoi)}
  fleche.style.transform=`translate(${x.toFixed(1)}px,${y.toFixed(1)}px)`;fleche.tourne.style.transform=`rotate(${a9.toFixed(3)}rad)`;const s=G.pas>0?G.pas+(G.pas>1?' pas':' pas'):'';if(s!==texte9){texte9=s;fleche.mot.textContent=s}}
 // ---- Chaque image ---------------------------------------------------------------------------------------------------------------------
 let montre=0,arrive9=0,guette=0,viseX=1e9,viseZ=1e9
 const occupe=()=>!!(sheet||pastime||speech||typeof passe!=='undefined'&&passe||veiled||(typeof visite==='object'&&visite.film))
 const cible={name:'',x:0,z:0,quoi:'porte',haut:2.75,pres:.5}
 G.montrer=()=>{
  const dt=clamp(t-instant,0,.1);instant=t;if(!G.on)return
  if(!G.fil)G.batir()
  // Dans une salle : la suite est dehors, la porte le dit ; ou bien elle est ici, à deux pas.
  let o=goal,dedans=false;if(roomNow){o=G.dansLaSalle?.()||null;dedans=true}
  if(!o){but=null;tours=-1;vif.force=max(0,vif.force-dt*3.2);vieux.force=max(0,vieux.force-dt*4);montre=max(0,montre-dt*3.5);G.pas=-1;G.vu=false;montrerFleche('',false);dessiner(dt,null,dedans);return}
  if(!dedans){
   const L=hypot(here.x-o.x,here.z-o.z),R9=o.reach||1.3,auBout=o===but&&vif.n>1&&vif.force>.5&&vif.fin-vif.s0<.4&&L<R9+1 // au bout du fil, devant un comptoir : on y est
   if(L<R9||auBout){if(!o.recit){goal=null;tone(784,1174,.2,'triangle',.06);UM.uPouls.value=1;return}if(!arrive9){arrive9=1;tone(784,1174,.2,'triangle',.05);UM.uPouls.value=1}}else if(L>R9+1.4)arrive9=0
   if(o!==but&&!(but&&o.recit&&but.recit&&hypot(o.x-butX,o.z-butZ)<.6)){tours=-1;ici.k=ease((L-9.5)/7);arrive9=L<R9?1:0;oriente.o=null}but=o;butX=o.x;butZ=o.z
   if(tours<0||instant>guette||hypot(o.x-viseX,o.z-viseZ)>.5){guette=instant+.5;viseX=o.x;viseZ=o.z;X.viser(o.x,max(17.8,o.z),here)}
   const su=X.avancer(vif.n>1&&tours>=0?1:clamp(dt*180,3,14)) // le premier fil passe avant le reste ; sur un appareil lent, on lui donne plus de temps par image
   if(su){if(tours!==X.tours){const neuf9=tours<0;if(chercher(neuf9))tours=X.tours}else if(vif.n>1){situer(vif);perdu=vif.ecart>1.9?perdu+dt:0;if(perdu>.35||vif.ecart>4)chercher(false)}}else if(vif.n>1)situer(vif)
   if(vif.n>1){const v=(vif.s-vif.s0);vif.s0+=v*min(1,dt*12);vif.vit=mix(vif.vit,dt>0?v*12:0,min(1,dt*5));vif.front=min(80,vif.front+dt*(9+vif.front*.9));vif.force=clamp(vif.force+(arrive9?-dt*3:dt*4));onduler(vif,dt)
    const allant=clamp(vif.vit/2.6);arret=vif.vit<.5?arret+dt:0;const veut=vif.ecart>1.3||vif.vit<-.8||arret>.7?1:1-.58*allant;G.presence=mix(G.presence,veut,min(1,dt*(veut>G.presence?3.2:1.1)))
    const reste=max(0,vif.long-vif.s0);G.pas=max(1,round13(reste/.75))}
  }else{vif.force=max(0,vif.force-dt*4);G.pas=max(1,round13(hypot(here.x-o.x,here.z-o.z)/.75));G.presence=mix(G.presence,1,min(1,dt*3))}
  vieux.force=max(0,vieux.force-dt*3.6);montre=min(1,montre+dt*3);dessiner(dt,o,dedans)}
 const dessiner=(dt,o,dedans)=>{
  if(R.software){secours(o&&!dedans);return}if(!G.fil)return
  const cache=occupe(),F=G.fil,M=G.marque;U.uT.value=instant%4096;U.uPres.value=G.presence;U.uDeb.value=a.ride?-1.1:-1;U.uNeige.value=typeof neige12==='object'?neige12.etat.x:0;U.uNuit.value=max(lens.night||0,(lens.dusk||0)*.35)
  F.visible=!cache&&!dedans&&(vif.force>.004||vieux.force>.004)&&vif.n>1
  if(F.visible){ecrireFil(vif,0);if(vieux.force>.004&&vieux.n>1)ecrireFil(vieux,1);else uFil[1].set(0,0,0,0);eclats(vif,vif.force*(.35+.65*G.presence));F.geometry.attributes.position.needsUpdate=true;F.geometry.attributes.quoi.needsUpdate=F.geometry.attributes.coin.needsUpdate=true}
  const voit=o&&!cache;M.visible=montre>.004&&!!UM.uRelief.value&&!cache&&(!!o||montre>.01)
  if(o){const q=G.devine(o),L=lieuDuBut(o);poserMarque(L.x,L.z,L.haut,q,dt,montre);montrerFleche(q,voit&&G.pas>5&&!document.body?.classList?.contains?.('film9'))}else{UM.uVoit.value=montre;montrerFleche('',false)}}
 // Sans carte graphique : les flèches d'autrefois, posées sur le même chemin.
 const secours=oui=>{if(!trail){const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute([0,0,-.27,.19,0,.13,0,0,.03,-.19,0,.13],3));g.setIndex([0,2,1,0,3,2]);g.computeVertexNormals();trail=new T.InstancedMesh(g,new T.MeshBasicMaterial({color:0xffd36a,transparent:true,opacity:.92,side:T.DoubleSide}),26);trail.frustumCulled=false;trail.renderOrder=2;town.add(trail)}
  trail.visible=!!oui&&!occupe()&&vif.n>1;if(!trail.visible)return;let k=0;for(let u=.9+(instant*1.2%1.1);k<26&&vif.s0+u<vif.fin;u+=1.1){lire(vif,vif.s0+u);place4.position.set(lit.x,ground(lit.x,lit.z)+.07,lit.z);place4.rotation.set(0,atan2(-lit.tx,-lit.tz),0);place4.scale.setScalar(1.25*(1-k/34));place4.updateMatrix();trail.setMatrixAt(k++,place4.matrix)}trail.count=k;trail.instanceMatrix.needsUpdate=true}
 drawTrail=()=>G.montrer()
 // Le but dans une salle : la porte de sortie, si la suite est dehors.
 G.dansLaSalle=()=>{const r=roomNow;if(!r||!r.porte&&!r.issues)return null;const v=G.suite?.();if(!v)return null;if(inside(r,v.x,v.z,.6))return v;const d=sortie13(r);cible.x=d?d.x:r.x;cible.z=(d?d.z:r.z0+.5)-.35;cible.quoi='porte';cible.name='Sortir';return cible}
 let sortieDe=null,sortieLa=null;const sortie13=r=>{if(sortieDe!==r){sortieDe=r;sortieLa=doors.find(d=>d.id==='sortir'&&inside(r,d.x,d.z,.6))||null}return sortieLa}
 // ---- Le compagnon ouvre la marche -----------------------------------------------------------------------------------------------------
 // On suit le fil depuis une demi-seconde : il double, passe devant et trotte sur l'un des deux brins, là où son chevalier le voit. On s'arrête : il se retourne, s'assied et attend. Près du but, il y est le premier.
 // Dès qu'on s'écarte du fil, il revient dans les pas de son chevalier. En selle, il suit, comme toujours.
 let allant13=0,mene=0;const chef={x:0,z:0,h:0,floor:0,look:null,ride:null,k:null}
 const veutMener=(q,d)=>{const F=vif,reste=F.fin-F.s0;allant13=F.vit>1.4&&F.ecart<1.2?min(2,allant13+d):F.vit<-.7||F.ecart>2.2?0:max(mene?.3:0,allant13-d*.5)
  return mene=!!(G.on&&goal&&!roomNow&&F.n>1&&F.force>.5&&!a.ride&&!a.k&&!occupe()&&(allant13>.45||mene&&allant13>.05)&&(reste>5||mene&&reste>.6))}
 {const m0=menerIci;menerIci=(q,d)=>{if(m0(q,d)){q.mene13=0;return true}if(!veutMener(q,d)){if(q.mene13){q.mene13=0;q.still=0}return false}
  const F=vif,B=q.bete,s=min(F.fin-.35,F.s0+2.5+.32*max(0,F.vit));if(!q.mene13){lire(F,F.s0);const u=q.x*gC-q.z*gS,w=q.x*gS+q.z*gC;q.cote13=(u-lit.x)*lit.tz-(w-lit.z)*lit.tx<0?-1:1}lire(F,s);const c=q.cote13*min(1.15,max(.3,X.large(lit.x,lit.z)-.35)),x=lit.x+lit.tz*c,z=lit.z-lit.tx*c,X9=x*gC+z*gS,Z9=-x*gS+z*gC,cap=gateAngle+atan2(-lit.tx,-lit.tz)
  if(B instanceof Dragon){chef.x=X9-sin(cap)*.9;chef.z=Z9-cos(cap)*.9;chef.h=cap;chef.floor=a.floor;chef.look=a.look;q.mene13=1;suivre10(q,chef,d);B.vise=oeillade9(B,a.x,a.floor+1.5,a.z);return true}
  if(!q.mene13){q.mene13=1;q.joy=max(q.joy,.5)}
  const vole=flyers.includes(q.kind),dx=X9-q.x,dz=Z9-q.z,L=hypot(dx,dz);if(L>12)return false
  const go=L>(q.still>.6?.9:.22),v=go?min(max(7.4,F.vit+5.4),L*2.6+max(0,F.vit)*.55):0;q.pace=mix(q.pace||0,v,min(1,d*7));q.joy=max(0,q.joy-d)
  if(go){const m=min(L,q.pace*d);q.x+=dx/L*m;q.z+=dz/L*m;q.h+=angleDiff(atan2(-dx,-dz),q.h)*min(1,d*9);q.still=0}else{q.still+=d;q.h+=angleDiff(q.still>.35?angle(q,a):q.h,q.h)*min(1,d*4)}
  ecarter(q,a,.66);{const u=q.x*gC-q.z*gS,w=q.x*gS+q.z*gC;if(w>19.4){pw.x=u;pw.z=w;const o=settle(pw,.2);q.x=o.x*gC+o.z*gS;q.z=-o.x*gS+o.z*gC}}
  const base=level(q.x,q.z);q.y=mix(q.y,base+(vole?1.28+.09*sin(t*2.3):0),min(1,d*(vole?2.4:14)));q.step+=q.pace*d*5.2;q.next-=d;if(q.next<-.12)q.next=1.8+((q.step*7+t*9)%30)/10
  q.look=mix(q.look,0,min(1,d*4));q.gait.uGait.value.set(q.step,min(.75,q.pace*.2),vole?1:q.joy>0?1:clamp(q.pace*.2,.12,.6),q.next<0?1:0);q.gait.uLook.value.set(0,q.still>.6?-.16:0,0,0)
  let saut=0;if(B){const w=B.veut;w.vol=vole?1:0;w.assis=!vole&&q.still>1.1?1:0;w.couche=w.dodo=0;w.joie=q.joy>.2?1:0;B.vise=q.still>.3?oeillade9(B,a.x,a.floor+1.5,a.z):null;saut=feter(q,d,base)}
  q.g.position.set(q.x,q.y+saut,q.z);q.g.rotation.set(0,q.h+(q.tour9||0),0);return true}}
 G.mene=()=>mene
 // La ville bâtie, on forge les deux objets et l'on dessine la carte des passages, par petits morceaux : rien n'accroche à la première sortie.
 finitions.push(()=>{G.batir();if(typeof aisance==='object'&&aisance.etaler)aisance.etaler(function*(){for(let i=0;i<400&&!X.pret;i++){X.avancer(1.5);yield}}(),'carte des passages')})
 // Un but nouveau, ou la ville que l'on quitte : rien ne traîne d'une sortie à l'autre.
 listeners.push((name,e)=>{if(name==='town'){vif.force=vieux.force=0;vif.n=0;tours=-1;but=null;montre=0;if(!e.open)montrerFleche('',false)}else if(name==='room'){vif.force=vieux.force=0;montre=0;tours=-1}})
}
//@@ quete-textes.js
'use strict'
// Les mots de la quête (quete.js) : pour chaque pas du récit, le titre de l'étiquette et la phrase que l'on scelle ; pour chaque chose débloquée, à quoi elle sert.
//   quete13t.pas[id]      [ce que dit l'étiquette, 27 signes au plus ; ce que dit le sceau quand c'est fait, 64 au plus]
//   quete13t.usage[don]   un mot sur son usage, sous la chose montrée en grand. Rien ici ne change un combat : on dit où elle se porte et ce qu'elle ouvre en ville
const quete13t={
 petits:['miroir','arrivee','garde','ouverte'], // des moments de passage : ils n'ont pas de borne au bord de la route
 butins:{arme:'Ta première arme',bourse:'Tes premières pièces',gants:'Les gants ferrés',plastron:'Le plastron',jambes:'Les jambières',cape:'La cape des élèves',casque:'Le casque',ecu:'L’écu',chien:'Biscuit',clef:'La clef',cimier:'Le cimier',entree:'Les tambours',neuve:'Ton arme, neuve',coupe:'La coupe',ecole:'L’école d’armes'}, // sous le dessin, sur la route : vingt signes au plus
 noms:{grippesou:'Grippe-Sou',riffaud:'les jumeaux',saisie:'les huissiers'}, // comment l'étiquette les appelle, quand leur nom entier serait trop long
 // Ce que chaque chapitre fait gagner : [le pas, la chose], de gauche à droite sur la route
 butin:[[['arme','arme'],['brioche','bourse'],['gants','gants']],[['adhemar','plastron'],['jambes','jambes'],['cape','cape']],[['murene','casque'],['ecu','ecu'],['chien','chien']],[['grippesou','clef'],['cimier','cimier'],['entree','entree']],[['neuve','neuve'],['galeran','coupe'],['veilleur','ecole']]],
 pas:{
  miroir:['Choisis ton visage','C’est bien toi. On te reconnaîtra.'],
  arrivee:['Arrive à Heaumebourg','Heaumebourg. Les pieds mouillés, mais tu y es.'],
  porte:['Va jusqu’à la porte','La porte de la ville. Enfin, une barrière.'],
  garde:['Parle à Eudes','Un combat gagné, et la ville s’ouvrira.'],
  colin:['Colin, devant l’arène','Ton premier combat, et ta première victoire.'],
  arme:['Ta première arme','Elle est rouillée, et elle est à toi.'],
  ouverte:['Retourne à la porte','Ton nom est au registre. La rue est ouverte.'],
  rencontre:['Entre dans la ville','Elle s’appelle Ronce. Vous allez vous revoir.'],
  brioche:['Un coup de main à Perrine','Livrée tiède. Tes premières pièces tintent.'],
  gants:['Des gants, chez Garin','Tes mains disent merci.'],
  perrette:['Perrette et son balai','Perrette range sa lance et reprend son balai.'],
  ronce1:['Ronce, à la fontaine','Ronce avait la lumière dans les yeux. Bien sûr.'],
  brune:['Dame Brune, aux Lices','Dame Brune te prend dans son école.'],
  quintaine:['Trois points à la quintaine','Trois points, et toujours en selle.'],
  josse:['Josse, le plus ancien','Josse a perdu. Il l’a dit trois fois.'],
  adhemar:['Sire Adhémar, aux Lices','Un plastron de plus, un noble plus léger.'],
  affute:['Dérouille ton arme','Ton arme coupe autre chose que l’air.'],
  taloche:['Mère Taloche, à la taverne','Mère Taloche te garde une soupe. C’est une médaille.'],
  jambes:['Des jambières, chez Garin','Tes genoux sont à l’abri.'],
  ronce2:['Ronce veut sa revanche','Deux à zéro. Ronce compte très mal.'],
  cape:['Retrouve Dame Brune','La cape des élèves flotte dans ton dos.'],
  bras:['Gros-Louis, à la taverne','Gros-Louis a plié. La table aussi.'],
  maelle:['Maëlle, la capitaine','Trois caisses envolées. Te voilà sur l’affaire.'],
  peche:['Pêche avec Goulven','Une prise ! Sur le quai, on commence à te parler.'],
  loic:['Loïc, sur le quai','Loïc a posé ses caisses, et lâché deux noms.'],
  riffaud:['Riffaud et Raffut','Ils étaient deux. Ils recomptent.'],
  murene:['La Murène, sur le ponton','Les caisses sont là. La troisième sent le hareng.'],
  ronce3:['Ronce boude, sur le quai','Trois à zéro. Ce n’était pas la lumière.'],
  ecu:['Maëlle a un cadeau','Un couvercle de baril, et un vrai écu.'],
  chien:['Quelqu’un te suit','Biscuit te suit partout, maintenant.'],
  eudes4:['Eudes, à l’hôtel de ville','Une maison vide, sur la place. Tiens, tiens.'],
  cornebique:['La maison à louer','Cornebique recule. Ses chèvres applaudissent.'],
  ysengrine:['Quelqu’un dans ton dos','Même pas peur.'],
  huissiers:['Les deux huissiers','Deux contre deux, avec Ronce. Ça change tout.'],
  grippesou:['Grippe-Sou, à la maison','La clef est à toi. Elle grince.'],
  maison:['Ouvre ta porte','Chez toi. Et chez l’araignée.'],
  cimier:['Sœur Isaure t’attend','Ton casque a fière allure.'],
  entree:['Aubin a une idée','Quand tu entreras, les tambours joueront.'],
  clarisse:['Clarisse, près de l’estrade','Ton nom est au tableau. Quinze autres aussi.'],
  neuve:['Ton arme, chez Garin','La même arme, comme neuve. Garin s’est assis.'],
  blanchefleur:['Premier tour du tournoi','Blanchefleur s’excuse encore. Au suivant !'],
  boniface:['Quart de finale','Amen. Et la sandale est retrouvée.'],
  ronce4:['Demi-finale : Ronce','Ronce n’a perdu que contre toi.'],
  galeran:['La finale !','La coupe est à toi. Toute la ville l’a crié.'],
  veilleur:['Une lanterne, à l’arène','Le Veilleur a posé un genou à terre.'],
  fin:['À toi d’ouvrir l’école','Ton histoire est écrite. La ville est à toi.']},
 usage:{
  arme:'Elle va dans ton dos en ville, et dans ta main sur le sable. Garin saura la réparer.',
  bourse:'De quoi payer Garin. Les services en ville en rapportent d’autres.',
  neuve:'Garin a enlevé tout ce qui n’était pas elle.',
  gants:'Ils se portent tout seuls, en ville comme au combat.',
  plastron:'Il te manque des jambières. Avec les deux, Isaure t’ouvrira ses armures.',
  jambes:'Sœur Isaure te montre maintenant ses armures, au Heaume d’Argent.',
  cape:'Dame Odile t’ouvre sa boutique : des capes de toutes les couleurs.',
  casque:'Sœur Isaure a d’autres heaumes, si la bosse te lasse.',
  ecu:'Touche Bloquer, et tu te caches derrière.',
  cimier:'Sœur Isaure en a des plumes, des cornes et des ailes.',
  chien:'Il court devant quand tu suis le fil d’or. Basile a de quoi l’habiller.',
  clef:'Ta maison est sur la place. Basile peut maintenant te trouver une monture.',
  entree:'Elle se joue chaque fois que tu entres dans l’arène.',
  coupe:'Une couronne t’attend dans ta garde-robe, à la maison.',
  ecole:'Le heaume du Veilleur est dans ta garde-robe. La ville n’a plus de porte fermée.'}}
//@@ quete.js
'use strict'
// La quête : ce que l'histoire (recit.js) donne à voir. Le dessin de chaque pas, la suite quand on est dans une salle, l'étiquette d'objectif et ses étapes cochées,
// le sceau de cire quand une étape s'accomplit, ce que l'on débloque montré de près, et le carnet : une route enluminée, du sentier à la coupe.
//   recit.signe(p)              le dessin d'un pas, celui de son médaillon (guide.js)
//   quete13.etapes(p)           les étapes d'un pas : [{dit, fait}]
//   quete13.ouvrir()            le carnet ; quete13.fermer()
//   quete13.sceller(id)         la petite scène du sceau, pour ce pas
// Les mots sont dans quete-textes.js, les images sortent d'atelier/route.py et d'atelier/cires.py.
const quete13={ouvert:false}
{
 const Q=quete13,J=recit,G=guide13,W=quete13t,L9=recit9,PAS=L9.pas,dom=typeof document.createElement==='function'&&!!document.body&&typeof document.body.append==='function'
 const pasDe=id=>PAS.find(p=>p.id===id),rang=id=>PAS.findIndex(p=>p.id===id),plusTard=(f,ms)=>typeof setTimeout==='function'?setTimeout(f,ms):f()
 // ---- Un pas, un dessin ----------------------------------------------------------------------------------------------
 // Un service change de dessin avec ce qu'il reste à faire ; un achat montre déjà ce que l'on va porter.
 const services={brioche:'brioche',moustique:'patte',pages:'parchemin',sardines:'poisson',lance:'quintaine',refrain:'main',recit:'combat'},propres={arrivee:'porte',miroir:'heaume',arme:'epee',clarisse:'coupe',veilleur:'lanterne',fin:'laurier',entree:'tambour',chien:'patte',casque:'heaume',ecole:'laurier',gants:'gant'}
 const signeService=k=>{const s=duty.open[k]&&stepOf(k);return s?.talk&&['lance','refrain','recit'].includes(k)?'parole':services[k]||'parole'}
 const parType={film:()=>'parole',va:()=>'porte',parle:()=>'parole',combat:()=>'combat',achat:p=>propres[p.quoi]||p.quoi,forge:()=>'forge',service:p=>signeService(p.quoi),jeu:p=>({quintaine:'quintaine',peche:'poisson',bras:'poing'})[p.quoi]||'lys',don:p=>propres[p.quoi]||p.quoi,maison:()=>'clef'}
 J.signe=p=>!p?'lys':propres[p.id]||parType[p.t]?.(p)||'lys'
 {const w0=whereIs;whereIs=k=>{const o=w0(k);if(o&&!o.quoi)o.quoi=signeService(k);return o}}
 // ---- Dans une salle : la suite est ici, ou dehors --------------------------------------------------------------------
 const suite13={name:'',x:0,z:0,quoi:'lys',haut:2.6};let demande13=-9,rendu=null
 G.suite=()=>{if(t-demande13<.3&&t>=demande13)return rendu;demande13=t;rendu=null;const p=J.on&&!J.etat.fini&&!J.film()?J.pas():null;if(!p||p.t==='miroir'||p.t==='arme')return null
  const d=p.t==='jeu'&&roomNow&&doors.find(d=>d.id===p.quoi&&d.inside&&inside(roomNow,d.x,d.z,.6)),c=d?null:J.cible();if(!d&&!c)return null;suite13.name=J.but();suite13.x=d?d.x:c[0];suite13.z=d?d.z:c[1];suite13.quoi=J.signe(p);return rendu=suite13}
 // ---- Les étapes d'un pas ----------------------------------------------------------------------------------------------------
 // Une ou deux, jamais plus : aller, puis faire. Celle qui est faite se coche.
 const nomDe=k=>{const n=typeof personne==='function'&&personne(k);return n?n.name.replace(/^(Dame|Sœur|Maître|Capitaine) /,m=>m):''}
 Q.etapes=p=>{const E=J.etat,o=(dit,fait)=>({dit,fait:!!fait});if(!p)return []
  if(p.t==='combat'){const r=L9.rivaux[p.rival],n='Trouver '+(W.noms[p.rival]||r.nom.replace(/^(Dame|Père|Mère|Sire|Frère|Messire|Le|La) (\S+).*$/,'$1 $2').replace(/^(?!Dame|Père|Mère|Sire|Frère|Messire|Le |La )(\S+).*$/,'$1').replace(/^L([ea]) /,'l$1 '));return [o(n,E.dits[p.id]||J.duel?.p===p),o('Gagner le combat',E.gagnes[p.id])]}
  if(p.t==='achat'||p.t==='forge')return [o(p.prix+' pièces',purse.coins>=p.prix),o('Voir Garin')]
  if(p.t==='service'){const e=errands[p.quoi],d=duty.open[p.quoi],n=d?d.s:-1;return [o('Voir '+nomDe(p.a),d),...e.steps.map((s,i)=>o(s.hint.split(',')[0],n>i))]}
  if(p.t==='jeu')return p.quoi==='bras'?[o('Entrer à la taverne',roomNow?.k==='taverne'),o('Le battre au bras de fer',strength>=1)]:p.quoi==='quintaine'?[o('Se mettre en selle',pastime?.kind==='quintaine'),o('Trois points')]:[o('Aller au bout du ponton',pastime?.kind==='peche'),o('Une prise')]
  return []}
 // ---- L'étiquette d'objectif : le médaillon, un titre court, les étapes, la distance -------------------------------------------------------------
 let E9=null,vuS='',vuP=-1,vuQ=''
 J.peindre=(e,s)=>{ // recit.js garde la main sur le bouton : quand il paraît, quand il s'efface
  if(!E9){const i=make('i','jalon13'),t9=make('b',''),r=make('span','suite13'),d=make('u','');e.replaceChildren(i,make('span','corps13'),d);e.children[1].append(t9,r);E9={e,i,t9,r,d}}vuS=s;vuQ='';refaire()}
 J.toucher=()=>{if(J.on&&!J.film()&&!J.duel)Q.ouvrir()}
 const refaire=()=>{if(!E9||!vuS)return;const p=J.on&&!J.etat.fini?J.pas():null,D=J.duel,enVille=roam.active&&!D,S=enVille&&p&&vuS===J.but()?Q.etapes(p):[],titre=S.length||enVille&&p&&vuS===J.but()?W.pas[p.id]?.[0]||vuS:vuS,q=D?'combat':J.signe(p),cle=titre+'|'+q+'|'+S.map(o=>o.dit+(o.fait?1:0)).join()
  if(cle!==vuQ){vuQ=cle;G.jalon(E9.i,q);E9.t9.textContent=titre;const n=S.findIndex(o=>!o.fait);E9.r.replaceChildren(...S.map((o,i)=>make('em',o.fait?'fait13':i===n?'ici13':'',o.dit)));E9.r.hidden=!S.length;E9.e.setAttribute('aria-label',titre+(n>=0?', '+S[n].dit:''))}
  const v=enVille&&!roomNow&&G.pas>2&&goal?.recit?G.pas:0;if(v!==vuP){vuP=v;E9.d.textContent=v?v+' pas':'';E9.d.hidden=!v}}
 // Le livre s'ouvre déjà peint : ses images arrivent une à une, quelques secondes après l'entrée en ville, sans presser rien d'autre.
 let chauffe13=false;const tiedes13=[],chauffer=()=>{if(chauffe13||!J.on||!roam.active||typeof Image!=='function')return;chauffe13=true;const n=J.etat.fini?5:PAS[max(0,rang(J.etat.pas))].ch,L=['fond',n,n+'e','visages','butin','images'];for(let k=1;k<6;k++)if(k!==n)L.push(k,k+'e')
  const suite=()=>{const q=L.shift();if(q===undefined)return;const i=new Image();i.onload=i.onerror=()=>setTimeout(suite,180);i.fetchPriority='low';i.src=`route-${q}.webp?v=52`;tiedes13.push(i)};setTimeout(suite,6000)}
 let battre13=0;listeners.push(name=>{if(name!=='draw'||!E9||t-battre13<.25&&t>=battre13)return;battre13=t;chauffer();refaire()})
 // ---- Le sceau : une étape est faite --------------------------------------------------------------------------------------------------------------------
 // Une bande de parchemin se déroule en haut, la cire tombe, le cachet frappe. Rien ne s'arrête, rien n'est à toucher.
 const muets=new Set(['miroir','arrivee','garde','ouverte','arme','fin']);let file13=[],bande=null,libre=0
 const frapper=()=>{tone(120,58,.16,'sine',.18);foley(420,110,.12,.20);foley(1800,500,.05,.07)}
 Q.sceller=id=>{const p=pasDe(id);if(!p||!W.pas[id])return false;if(!dom)return true
  if(!bande){bande=make('div','');bande.id='sceau13';bande.setAttribute('role','status');bande.append(make('span',''),make('i','cire13'));document.body.append(bande)}
  bande.firstChild.textContent=W.pas[id][1];poserCire(bande.lastChild,J.signe(p));bande.classList.remove('la');void bande.offsetWidth;bande.classList.add('la');foley(2600,900,.18,.06);tone(523,784,.14,'triangle',.05);plusTard(()=>{frapper();plusTard(()=>tone(784,1174,.26,'triangle',.05),90)},520);plusTard(()=>bande.classList.remove('la'),3300);return true}
 const poserCire=(e,quoi)=>{const i=max(0,G.dessins.indexOf(quoi));e.style.backgroundPosition=`${(i%8)/7*100}% ${floor(i/8)/4*100}%`}
 const occupe=()=>!!(J.film()||pastime||speech||sheet||veiled||Q.ouvert||paused||!roam.active||dom&&document.body.classList.contains('carte9'))
 listeners.push((name,e)=>{if(name==='recit'&&e.fini&&!muets.has(e.fini))file13.push({id:e.fini,t})
  else if(name==='draw'&&file13.length){if(occupe()){libre=t;return}if(t<libre)libre=t;if(t-libre<.35)return;const o=file13.pop();file13.length=0;if(t-o.t<40&&t>=o.t)Q.sceller(o.id)}}) // plusieurs d'un coup : seul le dernier se dit
 // ---- Ce que l'on vient de débloquer : de près, sur soi ou dans la main, avec un mot sur son usage ---------------------------------------------------------
 // [recul, hauteur de l'œil, hauteur visée, côté] : la même mesure que les plans du récit.
 J.cadres={d_arme:[3.05,1.25,.96,.46],d_gants:[3.0,1.16,.93,.50],d_plastron:[2.7,1.16,.92,.42],d_jambes:[2.55,.72,.50,.48],d_casque:[2.35,1.62,1.42,.42],d_ecu:[2.7,1.16,.86,-.46],d_cape:[3.3,1.5,.92,PI-.52],d_cimier:[2.55,1.86,1.72,.62],d_chien:[3.0,1.0,.52,.40],d_clef:[2.3,1.22,1.05,.46],d_coupe:[3.0,1.35,1.30,.40],d_entree:[3.6,1.3,.92,.32],d_ecole:[2.5,1.66,1.46,.42]}
 const gestes={gants:(A,B)=>{const u=.5+.5*sin(t*2.6);A.lerp(V(-.20,.30+.05*u,-.60),.94);B.lerp(V(.20,.34-.05*u,-.58),.94)},clef:(A,B)=>{B.lerp(V(.16,.50+.02*sin(t*2),-.56),.95);A.lerp(V(-.30,.02,-.30),.6)},coupe:(A,B)=>{const u=ease(clamp((t-montre0)/.9));B.lerp(V(.135,.02+.20*u,-.60),.95);A.lerp(V(-.135,.02+.20*u,-.60),.95)}}
 let montre0=0,tenu=null,gloire=null,gloire0=0
 // Ce que l'on tient : une clef, une coupe. L'or y reflète un monde à lui (terre brune, trait sombre à l'horizon, ciel chaud, un soleil) : il brille même la nuit, et la neige ne s'y pose pas.
 let or13=null;const OR13=['varying vec3 vN,vO,vK;void main(){vec4 w=modelMatrix*vec4(position,1.);vN=mat3(modelMatrix)*normal;vO=cameraPosition-w.xyz;vK=color;gl_Position=projectionMatrix*viewMatrix*w;}',
  'precision highp float;varying vec3 vN,vO,vK;void main(){vec3 n=normalize(vN),o=normalize(vO),r=reflect(-o,n);float h=r.y;vec3 e=mix(vec3(.44,.27,.11),vec3(.90,.68,.36),smoothstep(-1.,-.05,h));e=mix(e,vec3(.30,.15,.05),exp(-pow((h+.03)/.10,2.))*.7);e=mix(e,mix(vec3(1.18,1.02,.74),vec3(.92,.96,1.05),smoothstep(.1,1.,h)),smoothstep(.02,.24,h));float s=pow(max(dot(r,normalize(vec3(-.5,.72,-.48))),0.),48.)+pow(max(dot(r,normalize(vec3(.62,.50,.60))),0.),30.)*.45,f=pow(1.-max(dot(n,o),0.),3.);gl_FragColor=vec4(pow(vK,vec3(.4545))*e*1.12+vec3(1.,.95,.78)*(s*.95+f*.16),1.);}']
 const galbe=(P,n=5)=>{const o=[],k9=P[0].length;for(let i=0;i<P.length-1;i++)for(let j=0;j<n;j++){const a=P[max(0,i-1)],b=P[i],c=P[i+1],d=P[min(P.length-1,i+2)],u=j/n,q=[];for(let k=0;k<k9;k++)q.push(.5*(2*b[k]+(c[k]-a[k])*u+(2*a[k]-5*b[k]+4*c[k]-d[k])*u*u+(3*b[k]-a[k]-3*c[k]+d[k])*u**3));o.push(q)}o.push(P[P.length-1]);return o} // un profil passe en courbe par ses points
 const forger=q=>{const g=group(world),M=new Mason();if(q==='clef')M.at(0,0,0,0,()=>{const an=[];for(let i=0;i<=28;i++)an.push([.062*sin(i*tau/28),.20+.062*cos(i*tau/28),0]);M.strand(an,()=>.013,0xd9a441,0,10);for(const s of [-1,0,1])M.ball(.080*sin(s*1.9),.20+.080*cos(s*1.9),0,.018,.018,.016,0xffdc77,0,12);M.cyl(0,.03,0,.013,.013,.24,0xd9a441,0,14);M.lathe(0,.110,0,galbe([[.013,0],[.022,.006],[.027,.018],[.022,.030],[.013,.036]],4),0xffdc77,0,18);M.lathe(0,.085,0,galbe([[.013,0],[.019,.006],[.019,.012],[.013,.018]],3),0xffdc77,0,18);M.box(.036,-.070,0,.060,.017,.017,0xd9a441,0);M.box(.030,-.036,0,.048,.017,.017,0xd9a441,0);M.box(.060,-.056,0,.014,.044,.017,0xd9a441,0);M.ball(0,-.092,0,.016,.014,.016,0xffdc77,0,10)})
  else{M.lathe(0,-.16,0,galbe([[.105,0],[.111,.012],[.092,.026],[.046,.044],[.022,.078],[.021,.096],[.032,.112],[.021,.128],[.026,.156],[.066,.186],[.106,.226],[.124,.276],[.130,.334],[.139,.344],[.138,.354],[.126,.352],[.118,.290],[.092,.236],[0,.222]],3),0xf5ab39,0,32);for(const s of [-1,1])M.strand(galbe([[s*.124,.156,0],[s*.178,.164,0],[s*.212,.126,0],[s*.190,.074,0],[s*.146,.050,0],[s*.098,.048,0]],4),()=>.011,0xf0b445,0,9);for(let i=0;i<8;i++){const h=i*tau/8;M.ball(sin(h)*.128,.138,cos(h)*.128,.012,.012,.009,i%2?0xb52a2a:0x23479a,0,9)}}
  M.build(g);or13??=new T.ShaderMaterial({vertexColors:true,fog:false,toneMapped:false,vertexShader:OR13[0],fragmentShader:OR13[1]});g.traverse(m=>{m.castShadow=false;if(m.isMesh)m.material=or13});return g}
 // Derrière lui, des rais d'or tournent lentement : une gloire, comme autour des saints des vieilles pages.
 const batirGloire=()=>{const m=new T.Mesh(new T.PlaneGeometry(5.2,5.2),new T.ShaderMaterial({transparent:true,depthWrite:false,fog:false,toneMapped:false,premultipliedAlpha:true,side:T.DoubleSide,uniforms:{uT:{value:0},uK:{value:0}},vertexShader:'varying vec2 v;void main(){v=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'precision mediump float;varying vec2 v;uniform float uT,uK;void main(){float r=length(v),a=atan(v.y,v.x),k=smoothstep(.10,.75,.5+.5*sin(a*14.+uT*.5))*.55+smoothstep(.3,.9,.5+.5*sin(a*9.-uT*.33))*.45;k*=smoothstep(1.,.18,r)*smoothstep(.04,.26,r);float h=exp(-r*r*7.)*.55;vec3 c=mix(vec3(1.,.70,.22),vec3(1.,.95,.72),h);float e=(k*.50+h)*uK;gl_FragColor=vec4(c*e,e*.35);}'}));m.frustumCulled=false;m.renderOrder=1;m.visible=false;world.add(m);return m}
 const degainer=oui=>{const k=J.etat.arme;if(!k)return;a.armed=oui;equip(a,oui?k:'sword');a.armed=oui;a.calm=oui?0:1}
 J.montrer=(q,n,s)=>{ // recit.js a déjà remis la chose ; ici, on la montre
  const cam='d_'+q;montre0=t;const u=q==='arme'?'':W.usage[q];if(tenu){tenu.removeFromParent();tenu=null}if((q==='clef'||q==='coupe')&&!R.software)tenu=forger(q)
  if(gestes[q])a.pose=gestes[q];if(!gloire&&!R.software)gloire=batirGloire();Q.montre=q
  return [['',s,{cam:J.cadres[cam]?cam:'toi',geste:q==='gants'||q==='clef'||q==='coupe'?'':'joie',qui:n}],...(u?[['',u,{cam:J.cadres[cam]?cam:'toi',qui:'À quoi ça sert ?'}]]:[])]}
 // Un achat, une réparation : le marchand parle pendant que l'on voit la chose de près ; puis à quoi elle sert ; puis la suite.
 J.remis=(q,apres)=>{const [un,...suite]=J.montrer(q,'',''),[d,...reste]=apres;return [[d[0],d[1],{...d[2],cam:un[2].cam,geste:un[2].geste}],...suite,...reste]}
 Q.cacher=()=>{if(!Q.montre)return;if(Q.montre==='arme')degainer(false);Q.montre='';if(a.pose&&Object.values(gestes).includes(a.pose))a.pose=null;if(tenu){tenu.removeFromParent();tenu.traverse(m=>m.geometry?.dispose());tenu=null}}
 const main13=V();listeners.push(name=>{if(name!=='draw')return;if(Q.montre&&!J.film())Q.cacher();if(Q.montre==='arme'&&!a.armed)degainer(true)
  if(tenu){a.root.updateMatrixWorld(true);a.hands[1].hand.getWorldPosition(main13);tenu.position.copy(main13);tenu.position.y+=Q.montre==='coupe'?.12:.205;tenu.rotation.set(0,a.h+(Q.montre==='clef'?.46+sin(t*1.4)*.38:0),Q.montre==='clef'?PI+.12:0);tenu.scale.setScalar(Q.montre==='coupe'?.86:1.12);if(Q.montre==='coupe'){a.hands[0].hand.getWorldPosition(main13);tenu.position.x=(tenu.position.x+main13.x)/2;tenu.position.z=(tenu.position.z+main13.z)/2}}
  if(gloire){const k=gloire.material.uniforms,d=clamp(t-gloire0,0,.1);gloire0=t;k.uK.value=clamp(k.uK.value+(Q.montre?d*1.5:-d*3));k.uT.value=t%900;gloire.visible=k.uK.value>.01;if(gloire.visible){const dx=a.x-camera.position.x,dz=a.z-camera.position.z,L=hypot(dx,dz)||1;gloire.position.set(a.x+dx/L*.85,a.floor+1.02,a.z+dz/L*.85);gloire.quaternion.copy(camera.quaternion)}}})
 // ---- Le carnet : la route enluminée -------------------------------------------------------------------------------------------------------------------------------
 // Un rouleau de parchemin que l'on fait glisser. Derrière soi, la route est peinte et dorée ; devant, elle n'est encore qu'un trait de plume.
 const LARGE=1500,HAUT=560,PLACES={8:[[452,423],[591,287],[747,208],[895,333],[1050,409],[1191,276],[1341,217],[1452,375]],9:[[452,423],[574,305],[701,196],[841,284],[962,403],[1104,361],[1223,239],[1357,235],[1452,375]]},BUTIN=[[712,398],[1008,216],[1292,398]],BUTINS5=[BUTIN[0],BUTIN[1],[1326,388]]
 const visages=['colin','perrette','ronce1','josse','taloche','adhemar','loic','riffaud','raffut','murene','cornebique','ysengrine','saisie','reprise','grippesou','blanchefleur','boniface','ronce4','galeran','veilleur'],choses=['sword','axe','spear','hammer','bourse','gants','plastron','jambes','cape','casque','ecu','chien','clef','cimier','entree','coupe','ecole','neuve']
 Q.bornes=[1,2,3,4,5].map(ch=>PAS.filter(p=>p.ch===ch&&!W.petits.includes(p.id)))
 const visageDe13=p=>visages.indexOf(p.rival)>=0?p.rival:/^ronce/.test(p.rival)?'ronce1':p.rival,etatDe=p=>{const E=J.etat;if(E.fini)return 'fait';const i=rang(p.id),n=rang(E.pas);return i<n?'fait':i===n?'ici':'loin'}
 let D=null,R9=null,choisi=null,avant=null,u13=1
 const carreau=(e,i,c,l)=>{e.style.backgroundPosition=`${(i%c)/(c-1)*100}% ${floor(i/c)/(l-1)*100}%`;return e}
 const dessinPas=p=>p.t==='combat'?carreau(make('i','visage13'),max(0,visages.indexOf(visageDe13(p))),5,4):(e=>{G.jalon(e,J.signe(p));return e})(make('i','jalon13'))
 const choix=(e,titre,dit,quoi,p)=>{if(choisi)choisi.classList.remove('choisi13');choisi=e;e?.classList.add('choisi13');const L=D.legende;L.image.replaceChildren(quoi);L.titre.textContent=titre;L.mot.textContent=dit;const ici=p&&etatDe(p)==='ici';L.aller.hidden=!ici;L.cire.hidden=!(p&&etatDe(p)==='fait');if(!L.cire.hidden)poserCire(L.cire,J.signe(p))}
 const batir=()=>{D=make('div','');D.id='route13';D.setAttribute('role','dialog');D.setAttribute('aria-label','Le carnet de ton histoire');const tete=make('div','tete13'),h=make('h2',''),c=make('small',''),x=make('button','','');x.type='button';x.className='ferme13';x.setAttribute('aria-label','Fermer');x.onclick=()=>Q.fermer();tete.append(h,c,x)
  R9=make('div','rouleau13');const peau=make('div','peau13');R9.append(peau);const pied=make('footer','legende13'),im=make('span','image13'),bloc=make('span','mots13'),ti=make('strong',''),mo=make('p',''),ci=make('i','cire13'),al=make('button','gold','M’y conduire');al.type='button';al.onclick=()=>{Q.fermer();if(roam.active)J.guider(true)};bloc.append(ti,mo);pied.append(im,bloc,ci,al);D.append(tete,R9,pied);D.peau=peau;D.titre=h;D.compte=c;D.legende={image:im,titre:ti,mot:mo,cire:ci,aller:al};document.body.append(D);if(typeof glisse==='object')glisse.zones+=',.rouleau13';R9.addEventListener('wheel',e=>{if(abs(e.deltaY)>abs(e.deltaX))R9.scrollLeft+=e.deltaY},{passive:true})}
 const dresser=()=>{const E=J.etat,n=E.fini?PAS.length:rang(E.pas),nom=knightName(purse.name);const de=/^[aeiouyéèêàâîôûh]/i.test(nom);D.titre.textContent='La route '+(de?'':'de ');D.titre.append(make('span','nom13',(de?'d’':'')+nom)); // un nom composé passe à la ligne d'un seul tenant
  D.compte.textContent=E.fini?'Ton histoire est écrite':'Chapitre '+PAS[n].ch+' · '+L9.chapitres[PAS[n].ch-1].nom
  D.peau.replaceChildren(...Q.bornes.map((B,k)=>{const ch=k+1,P9=PLACES[B.length],q=make('section','bande13');q.style.setProperty('--ch',k);q.dataset.ch=ch
   // jusqu'où la peinture a séché : la borne où l'on est, entre deux points de la route
   const j=B.findIndex(p=>etatDe(p)!=='fait'),X=j<0?LARGE+60:j===0?(ch===1||etatDe(B[0])==='ici'?P9[0][0]:-60):(P9[j-1][0]+P9[j][0])/2+(etatDe(B[j])==='ici'?(P9[j][0]-P9[j-1][0])/2:0),vu=E.fini||PAS[n].ch>=ch;q.style.setProperty('--x',X);q.classList.toggle('pas13',!vu)
   const trait=make('i','trait13'),peint=make('i','peint13'),mini=make('i','mini13'),h3=make('h3','',L9.chapitres[k].nom),sm=make('small','','Chapitre '+ch);trait.style.backgroundImage=`url(route-${ch}e.webp?v=52)`;peint.style.backgroundImage=`url(route-${ch}.webp?v=52)`;mini.style.backgroundPosition=`${k*25}% 0`;const ruban=make('div','ruban13');ruban.append(sm,h3);q.append(trait,peint,mini,ruban)
   for(const [i,p] of B.entries()){const e=make('button','borne13 '+etatDe(p));e.type='button';e.style.left=`calc(${P9[i][0]}*var(--u))`;e.style.top=`calc(${P9[i][1]}*var(--u))`;const s=etatDe(p);e.append(dessinPas(p));if(s==='fait')e.append(poserCire2(p));const [ti,fa]=W.pas[p.id];e.setAttribute('aria-label',s==='loin'?'Pas encore':ti);e.onclick=()=>choix(e,s==='loin'?'Plus loin sur la route':ti,s==='fait'?fa:s==='ici'?J.but():'Une chose après l’autre. Suis le fil d’or.',dessinPas(p),p);e.dataset.id=p.id;q.append(e)}
   for(const [i,[id,don]] of (W.butin[k]||[]).entries()){const p=pasDe(id),eu=etatDe(p)==='fait',e=make('button','butin13'+(eu?' eu13':'')),im=()=>carreau(make('i','chose13'),max(0,choses.indexOf(don==='arme'||don==='neuve'?E.arme||'sword':don)),5,4);e.type='button';const lieu9=(ch===5?BUTINS5:BUTIN)[i];e.style.left=`calc(${lieu9[0]}*var(--u))`;e.style.top=`calc(${lieu9[1]}*var(--u))`;const nom9=(don==='arme'||don==='neuve')&&E.arme?L9.armes[E.arme].nom[don==='arme'?0:2]:W.butins[don];e.append(im(),make('b','',eu?nom9:'?'));e.setAttribute('aria-label',eu?nom9:'À débloquer');e.onclick=()=>choix(e,eu?nom9:'À débloquer',eu?W.usage[don]||'':'Quelque chose t’attend ici.',im(),null);q.append(e)}
   return q}));mesurer()}
 const poserCire2=p=>{const e=make('i','cire13');poserCire(e,J.signe(p));return e}
 const mesurer=()=>{if(!D||!Q.ouvert)return;const h=R9.clientHeight;u13=max(.36,h/HAUT);D.style.setProperty('--u',u13.toFixed(4)+'px')}
 const viser=(id,doux)=>{const e=D.querySelector('[data-id="'+id+'"]');if(!e)return;const q=e.closest('.bande13'),x=(+q.dataset.ch-1)*LARGE*u13+parseFloat(PLACES[Q.bornes[+q.dataset.ch-1].length][Q.bornes[+q.dataset.ch-1].findIndex(p=>p.id===id)][0])*u13;R9.scrollTo({left:x-R9.clientWidth/2,behavior:doux?'smooth':'instant'});e.click()}
 Q.ouvrir=()=>{if(!dom||Q.ouvert||!J.on)return false;if(!D)batir();Q.ouvert=true;avant=paused;paused=true;clearInput();D.classList.add('la');document.body.classList.add('route13');dresser();const E=J.etat;let k=rang(E.pas);while(k>0&&W.petits.includes(PAS[k].id))k--;if(W.petits.includes(PAS[k].id))k=PAS.findIndex(p=>!W.petits.includes(p.id));viser(E.fini?'fin':PAS[k].id,false);foley(2200,700,.22,.10);tone(196,147,.20,'triangle',.05);D.legende.aller.focus?.({preventScroll:true});return true}
 Q.fermer=()=>{if(!Q.ouvert)return;Q.ouvert=false;D.classList.remove('la');document.body.classList.remove('route13');if(avant!==null)paused=avant;avant=null;foley(1500,500,.16,.08)}
 // ---- Sur le plan : le fil qui mène au but, son médaillon, et la route de l'histoire ----------------------------------------------------
 if(dom){const c0=chart;chart=function(){const r=c0(),F=G.vif(),o=goal;if(!o||roomNow||F.n<2)return r;const X=x=>(x+58).toFixed(1),Y=z=>(104-max(19.5,z)).toFixed(1);let d=`M${X(here.x)} ${Y(here.z)}`;for(let i=F.i+2;i<F.n;i+=2)d+=`L${X(F.x[i])} ${Y(F.z[i])}`;d+=`L${X(o.x)} ${Y(o.z)}`
   const trait=(c,l,p)=>svg('path',{d,fill:'none',stroke:c,'stroke-width':l,'stroke-linecap':'round','stroke-linejoin':'round',...p}),i=max(0,G.dessins.indexOf(G.devine(o))),m=svg('svg',{x:+X(o.x)-4.6,y:+Y(o.z)-9.6,width:9.2,height:9.2,viewBox:`${i%8} ${floor(i/8)} 1 1`},svg('image',{href:'jalons.webp?v=52',width:8,height:5}));for(const e of [trait('#3a1f10',2.2),trait('#ffcb55',1.3,{'stroke-dasharray':'2.4 1.9'})])r.s.insertBefore(e,r.s.lastChild);r.s.append(m);return r}
  const p0=panes.carte;panes.carte=(body,cta)=>{p0(body,cta);if(!J.on||!body.firstChild?.after)return;const p=J.etat.fini?null:J.pas(),b=button('',()=>{closeSheet();Q.ouvrir()},'task route13');b.append(make('strong','',p?W.pas[p.id]?.[0]||'Ton histoire':'Ton histoire est écrite'),make('span','',p?J.but():'Relis-la quand tu veux.'),make('small','','Ouvrir ta route'));if(p){const q=make('i','jalon13');G.jalon(q,J.signe(p));b.prepend(q)}body.firstChild.after(make('h3','','Ton histoire'),b)}}
 if(dom){window.addEventListener?.('resize',mesurer);document.addEventListener('keydown',e=>{if(Q.ouvert&&e.key==='Escape'){e.preventDefault();e.stopImmediatePropagation();Q.fermer()}},{capture:true});if(typeof manette==='object')manette.plans.unshift(()=>Q.ouvert?D:null);else if(typeof depart==='object')depart.quand?.(()=>{if(typeof manette==='object')manette.plans.unshift(()=>Q.ouvert?D:null)})}
}
//@@ verslaville.js
'use strict'
// Vers la ville. Après un combat, la ville est derrière la grande porte de l'arène : les premières fois, on le dit et on le montre.
//  1. Sur la fiche de fin, une phrase, et le bouton « En ville » qui s'éclaire. Après un duel entre amis, elle dit que l'on s'y retrouve.
//  2. Sur le sable, le fil d'or part des pieds et mène à la Grande Place, par la porte et le passage (guide.js).
//  3. Arrivé, une phrase dit ce que l'on y fait. Deux arrivées, et le jeu se tait pour toujours (met9.ville).
// Rien en histoire, en leçon, en tournoi ni en visite : là, un autre guide parle déjà.
const versVille={on:true,fois:2,mene:false,place:{name:'La Grande Place',x:0,z:57.4,reach:5.5,quoi:'porte'},
 mots:{fiche:'Tes pièces se dépensent en ville, derrière la grande porte.',amis:'Touchez tous les deux « En ville » : vous vous y retrouvez.',porte:'Suis le fil d’or : la ville est derrière la grande porte',la:'La Grande Place ! Va vers une porte ou vers quelqu’un, puis touche le bouton doré'}}
{
 const V9=versVille,ailleurs=()=>typeof recit==='object'&&recit.on||typeof visite==='object'&&visite.active||typeof school!=='undefined'&&school||typeof tour!=='undefined'&&tour||typeof gala==='object'&&gala.playing
 V9.libre=()=>V9.on&&(met9.ville||0)<V9.fois&&!ailleurs()
 const fiche=()=>{const oui=V9.libre(),ami=typeof rematch!=='undefined'&&rematch||wire;el('#versVille',o=>{o.hidden=!oui;const s=oui?ami?V9.mots.amis:V9.mots.fiche:'';if(o.textContent!==s)o.textContent=s});el('#toTown',o=>o.classList?.toggle?.('appel9',!!oui))}
 let dit=0,attend=0
 const clos=()=>typeof aisance==='object'&&(aisance.porte22||aisance.clos22||aisance.voile)
 listeners.push((name,e)=>{
  if(name==='end')fiche()
  else if(name==='town'){V9.mene=!!e.open&&V9.libre()&&!goal;dit=0;attend=0;if(V9.mene)goal={...V9.place};else if(e.open)dit=9}
  else if(name==='draw'&&V9.mene){
   if(!roam.active||roomNow||here.x<-60){V9.mene=false;return}
   if(here.z>49&&abs(here.x)<16){V9.mene=false;learn9('ville',(met9.ville||0)+1);if(goal?.name===V9.place.name)goal=null;say(V9.mots.la,4.6);return}
   if(!goal&&here.z<44&&!sheet&&!speech)goal={...V9.place} // on l'avait perdu en chemin : un plan ouvert, un banc
   if(clos()){attend=t;return}
   if(dit<2&&here.z<17.6&&t-attend>(dit?7:.5)){dit++;attend=t;say(V9.mots.porte,4.2)}
  }
 })
}
//@@ reflet.js
'use strict'
// Le reflet. L'histoire commence dans une barque, au petit matin, sur une mer toute plate : à genoux au bord, on choisit son visage et son nom au-dessus de son reflet.
// L'atelier est celui du miroir (psyche, miroir.js, barbier.js) : rien n'est refait. Ici, la scène : la barque, l'eau qui se calme, la pose, la vue, le début et la fin.
//   reflet13.ouvrir({fin,retouche,voile})   retouche : on a déjà son histoire, on repasse par la barque ; voile : un fondu au noir pour y venir
//   reflet13.on                             la scène est ouverte
//   reflet13.proposer(oui,non)              la question, posée une seule fois à qui a commencé sans elle (recit.js)
// La barque reste amarrée au môle des Voiliers : on y revient quand on veut (« Se mirer dans l’eau »).
const reflet13={on:false,lieu:[52.5,19.5],barque:null,mer:null}
{
 const R9=reflet13,{floor}=Math,riche=!R.software,dom=()=>riche&&typeof document.createElement==='function'&&!!document.body&&typeof $('#sheetBody')?.append==='function'
 const [X0,Z0]=R9.lieu,eau=seaLevel,L=1.92,W=.68,H=.44,GITE=-.17 // demi-longueur, demi-largeur, hauteur du bord ; de combien elle penche sous qui se penche
 // Le corps, compté depuis l'eau : à genoux sur une couverture pliée, les avant-bras sur le bord, le menton au-dessus des mains.
 const POSE={recul:.17,haut:.372,rx:-.80,tx:.64},bord=[[W-.005,H+.118,.47],[W+.010,H+.120,.125]]
 let S=null
 // ---- L'eau : la mer du port, qui s'apaise autour de la barque et garde les ronds --------------------------------------------------------
 // Rien ne change au large ni dans le port tant que la scène est fermée : le calme et les ronds y valent zéro.
 if(riche&&typeof seaMaterial==='function'){const s0=seaMaterial;seaMaterial=function(){
  const m=s0(),met=(de,par)=>{if(!m.fragmentShader.includes(de)){R9.manque=de;return}m.fragmentShader=m.fragmentShader.replace(de,par)}
  Object.assign(m.uniforms,{uCalme:{value:new T.Vector4(X0,Z0,7,0)},uRond:{value:new T.Vector4(X0,Z0,0,0)}});R9.mer=m.uniforms
  met('uniform vec4 uBox;','uniform vec4 uBox,uCalme,uRond;')
  met('vec2 n2=vec2(g.x*uTurn.x+g.y*uTurn.y,-g.x*uTurn.y+g.y*uTurn.x)*amp;',`float calme=uCalme.w*smoothstep(uCalme.z,uCalme.z*.4,distance(q,uCalme.xy));vec2 o9=q-uRond.xy;float r9=length(o9),f9=r9-uRond.z;g=g*amp*(1.-.93*calme)+o9/max(r9,.06)*uRond.w*exp(-f9*f9*7.)*sin(f9*19.)/(.6+r9);vec2 n2=vec2(g.x*uTurn.x+g.y*uTurn.y,-g.x*uTurn.y+g.y*uTurn.x);`)
  met(',F=.035+.965*pow(graze,mix(4.2,3.4,open));',',F=mix(.035+.965*pow(graze,mix(4.2,3.4,open)),.26+.66*graze,calme);')
  met('k*1.5+vec2(0.,.010)','k*1.5+vec2(0.,.010)*(1.-.9*calme)');met('k*2.1+vec2(0.,.026)','k*2.1+vec2(0.,.026)*(1.-.9*calme)');return m}}
 const ronds={t:9,x:0,z:0,k:0},rond=(k=1,x=X0,z=Z0-1.02)=>{Object.assign(ronds,{t:0,x,z,k})}
 // Le miroir de la mer (quais.js) ne regarde que depuis le port : ici aussi, et il voit le chevalier. Sur un écran en hauteur l'image est décalée : son reflet l'est dans l'autre sens.
 const seMire=oui=>a.root.traverse(o=>{if(!o.isLight)oui?o.layers.enable(mirrored):o.layers.disable(mirrored)})
 if(riche&&typeof drawMirror==='function'){const d0=drawMirror;drawMirror=function(){if(!R9.on||!R9.barque){d0();return}const z=here.z,m=camera.projectionMatrix.elements,v=m[9];seMire(true);here.z=60;m[9]=-v;try{d0()}finally{here.z=z;m[9]=v}}}
 // ---- La barque ------------------------------------------------------------------------------------------------------------------------------
 // L'avant regarde +z ; +x est le bord où l'on se penche.
 const coque=M=>{const h=buildHull(M,{L,W,H,draft:.26,c:0xa8402c,band:0xf3e3bd,n:18,k:5,stern:.56,sheer:.62,deck:.28,rake:.2}),pont=h.deckAt(0)
  for(const u of [-.58,.54])M.box(0,H*.72+(h.rim(u)-H)*.6,u*L,h.wide(u)*1.86,.05,.23,0xa97f52,3)
  for(let i=0;i<5;i++){const u=-.40+i*.2,w=h.wide(u);M.box(0,h.deckAt(u)+.012,u*L,w*1.7,.035,.05,0x7a5a3a,3)} // les membrures du fond
  for(const [x,y] of [[-.47,.035],[-.55,.075]]){M.cyl(x,H*.76+y,.06,.02,.024,L*1.32,0xc9a06a,3,6,{rx:PI/2,ry:.02});M.box(x-.02,H*.76+y,L*.76,.15,.024,.46,0xd9b684,3)} // les deux rames, couchées sur les bancs, du côté du large
  M.box(.30,pont+.035,0,.62,.055,.92,0x2f5f8a,9,{ry:.05,rz:-.02});M.box(.31,pont+.075,.02,.56,.035,.80,0x3f77a6,9,{ry:-.03,rz:-.02});for(const s of [-1,1])M.box(.31,pont+.095,s*.30,.55,.006,.045,0xf3e3bd,9,{ry:-.03,rz:-.02}) // une couverture pliée sous les genoux
  craft.basket(M,-.08,h.deckAt(-.36),-.70,null,(x,y,z)=>{for(let i=0;i<5;i++)M.ball(x-.09+.045*i,y-.005+.012*(i%2),z+.03*(i%3-1),.15,.032,.042,i%2?0x6f8f9c:0x8fa7ad,9,8,{ry:.35+i*.22})}) // trois sous de poisson, dans leur panier
  craft.coil(M,-.12,h.deckAt(.62),1.30,.17,hemp,3,.6)
  const bout=h.rim(.86);M.cyl(0,bout+.20,L*.90,.018,.024,.52,0x7a5236,3,7);craft.lampBody(M,0,bout+.44,L*.90,.55) // la lanterne n'est pas encore soufflée
  // Un filet à demi plié, ses lièges au bord.
  for(let i=0;i<9;i++)M.ball(-.20+.05*sin(i*2.1),h.deckAt(-.7)+.05+.015*(i%3),-1.34+.055*i,.12,.045,.07,i%3?0x5f7f78:0x6f8f86,9,7);for(let i=0;i<5;i++)M.ball(-.02+.10*cos(i*1.9),h.deckAt(-.7)+.10,-1.30+.10*i,.035,.03,.03,i%2?0xc5452f:0xb98a58,0,7)
  return {h,pont}}
 const batir=()=>{
  if(R9.barque)return R9.barque;const g=group(town,X0,eau,Z0),M=new Mason(),feux=lamps.length,{h,pont}=coque(M);lamps.length=feux;g.userData.q='large';g.rotation.order='YXZ'
  craft.rope(M,[0,h.rim(1)+.02,L*1.16],[.35,-.42,L*1.16+1.5],-.10,.012,hemp,8) // un bout file à l'ancre
  M.build(g);g.rotation.set(0,PI/2,GITE);g.visible=false;return R9.barque={g,h,pont}}
 const debatir=()=>{const B=R9.barque;if(!B)return;R9.barque=null;town.remove(B.g);B.g.traverse(o=>o.geometry?.dispose?.())}
 // ---- La pose ----------------------------------------------------------------------------------------------------------------------------------
 const corps={px:0,py:0,pz:0,rx:POSE.rx,ry:0,rz:0,tx:POSE.tx,ty:0,tz:0,bas:0,s:null,w:1},p9=V(),e9=V(),m9=V(),pli9=V(0,-.3,1),paume9=V(0,-.842,.54),x9=V(),y9=V(),z9=V(),b9=new T.Matrix4()
 const auCorps=([x,y,z],f,v)=>a.body.worldToLocal(R9.barque.g.localToWorld(v.set(x,y,z*f)))
 // Les bras se posent sur le bord : le coude d'abord, puis la main, à la longueur vraie des os.
 {const p0=poseArm;poseArm=function(arm,cible,ecart,peau){p0(arm,cible,ecart,peau);if(!a.barque13||arm.perdu||arm!==a.hands[0]&&arm!==a.hands[1])return
  const A=arm.shoulder.position,f=arm.f;auCorps(bord[0],f,e9).sub(A).setLength(.34).add(A);auCorps(bord[1],f,m9).sub(e9).setLength(.34).add(e9)
  arm.elbow.position.copy(e9);arm.hand.position.copy(m9);if(peau||arm.nu){bone(arm.upper,A,e9);bone(arm.fore,e9,m9)}ferrer13(arm.b,A,e9,m9,pli9)}}
 // Les poings l'un contre l'autre, la paume vers soi : on voit le dos des mains, pas le creux du poing. Après tenir (figurines.js), qui tourne la main vide autrement.
 {const t0=tenir;tenir=function(p,d){t0(p,d);if(p.barque13)for(const m of p.hands){if(m.perdu)continue;y9.subVectors(m.elbow.position,m.hand.position).normalize();z9.copy(paume9).addScaledVector(y9,-paume9.dot(y9)).normalize();const q=m.b.fist.quaternion.setFromRotationMatrix(b9.makeBasis(x9.crossVectors(y9,z9),y9,z9));m.garde9?.q.copy(q)}}}
 // À genoux, assis sur les talons. Les os gardent leur longueur ; la barque cache le reste, sauf de dos.
 {const g0=gait;gait=function(p,d,X,Z,height,flop){if(!p.barque13||p.corps?.jambe){g0(p,d,X,Z,height,flop);return}
  p.pelvis=mix(p.pelvis,0,.2);for(const l of p.legs){const {leg,knee,foot,f}=l;leg.rotation.y=0;leg.position.set(f*.2,0,0)
   const hanche=V(p.body.position.x*.66,height+.025,p.body.position.z*.72),sol=R9.barque.pont+.19-POSE.haut+.733,dy=hanche.y-sol,genou=V(f*.05,sol,hanche.z-sqrt(max(.01,.3067**2-dy*dy))),pied=V(f*-.02,sol-.012,genou.z+.3)
   knee.position.copy(genou);l.b.knee.position.copy(genou);foot.position.copy(pied);foot.rotation.set(-2.62,.12*f,0);jamber13(p,l,hanche,genou,pied,V(0,-.35,-1));l.px=null;l.swing=null}}}
 // Les yeux : sur l'eau tant que l'on arrive, vers nous ensuite.
 if(riche&&typeof figure==='object'&&figure.cible){const c0=figure.cible;figure.cible=p=>{if(p!==a||!S||!R9.on)return c0(p);if(S.phase==='atelier')return [camera.position.x,camera.position.y,camera.position.z];const w=toWorld(X0,Z0-1.5);return [w.x,eau-.2,w.z]}}
 // À cette heure, l'arène dort : on n'entend que l'eau, le vent et les oiseaux.
 if(typeof rumeur==='object'&&rumeur.respirer){const r0=rumeur.respirer;rumeur.respirer=d=>{if(!R9.on)return r0(d);const h=here;here={x:h.x,z:99};try{r0(d)}finally{here=h}}}
 // ---- La vue ------------------------------------------------------------------------------------------------------------------------------------
 // [recul, hauteur visée au-dessus de l'eau, plongée]. Tout près pour les traits fins, à mi-chemin pour ce qui coiffe et ce qui pare ; ailleurs, la tête entière et son reflet.
 const vues={large:[3.35,.24,.08],nom:[3.35,.24,.08],loin:[11.5,1.5,.10],base:[3.05,.30,.085],mi:[2.45,.60,.06],pres:[1.50,.90,.05]},fins=new Set(['yeux','sourcils','nez','bouche']),mi9=new Set(['cheveux','barbe','boucle','marques','peintures']),coeur=[X0,Z0-.86]
 const vueDe=()=>S.phase!=='atelier'?vues.large:fins.has(psyche.vu)?vues.pres:mi9.has(psyche.vu)?vues.mi:vues[psyche.vu]||vues.base
 const voir=d=>{const v=vueDe(),q=S.q,k=min(1,d*(S.phase==='atelier'?3.6:2.2));for(let i=0;i<3;i++)q[i]=mix(q[i],v[i],k)
  const tourne=sheet?angleDiff(sheet.turn??gateAngle,gateAngle):0;S.tour+=clamp(tourne-S.tour,-4.2*d,4.2*d)}
 let clef9='',haut9=1.7,attend9=0;const cadre9=new T.Box3(),cime=()=>{const k=[visage.coupe,visage.parure,visage.tete].join();if(k!==clef9){clef9=k;attend9=4}if(attend9&&!--attend9){a.head.updateWorldMatrix(true,true);cadre9.setFromObject(a.head,true);if(!cadre9.isEmpty())haut9=clamp(cadre9.max.y-eau,1.4,2.6)}return haut9} // le plus haut de la tête et de sa coiffure, au-dessus de l'eau
 const part26=()=>{const q=typeof cabine19==='object'&&cabine19.libre;return q&&q[2]<innerWidth*.98?clamp(q[2]/innerWidth,.2,.9):.55} // ce que la page laisse de large, mesuré
 const oeil=()=>{if(!S)return false
  let [D,y,el]=S.q,az=angleDiff(yaw,gateAngle+PI)-S.tour;if(S.phase==='vient'){const k=1-ease(clamp(S.t/3.3));D=mix(D,vues.loin[0],k*k);y=mix(y,vues.loin[1],k);el=mix(el,vues.loin[2],k);az=mix(az,.62,k)}
  // La tête tient toujours dans ce que la page laisse libre : à gauche d'elle, ou au-dessus sur un téléphone, où l'on vise le visage.
  if(sheet){const tel=(innerWidth<=680&&innerHeight>innerWidth*.8);D=max(D,(fins.has(psyche.vu)&&S.phase==='atelier'?.66:.80)/(.911*innerWidth/innerHeight*(tel?1:part26()))+.09);if(tel){y=1.02;el=.05}
   else if(S.phase==='atelier'&&!fins.has(psyche.vu)){const m=cime()+.07-(y+.4557*D);if(m>0){const f=S.haut=mix(S.haut??m,m,.12);D+=f*.9;y+=f*.6}} // une crête, des pics, un chignon : la vue s'écarte, rien n'est coupé en haut
   el+=clamp(pitch-(sheet.pitch??.03),0,1.1)}
  const dos=(1-cos(az))/2;el=mix(el,max(el,.36),dos);y=mix(y,max(y,.92),dos);const cy=max(y+D*sin(el),.17),c=toWorld(coeur[0]+D*cos(el)*sin(az),coeur[1]-D*cos(el)*cos(az)),w=toWorld(coeur[0],coeur[1]+.34*dos)
  camera.position.set(c.x,eau+cy,c.z);camera.lookAt(w.x,eau+y,w.z);return true}
 // ---- La scène -----------------------------------------------------------------------------------------------------------------------------------
 const zone={k:'barque13',x:X0,z:Z0,r:3,m:9,name:'La baie'},fiche={id:'reflet13',name:'Ton reflet',who:'',say:'',tabs:['visage'],facing:0,mine:true}
 if(typeof sight==='object')sight.barque13='fond large mer front quai hauts sente'
 const placer=()=>{const w=toWorld(X0,Z0-POSE.recul);Object.assign(a,{x:w.x,z:w.z,prevX:w.x,prevZ:w.z,h:gateAngle,v:0,walk:0,floor:eau+POSE.haut-.733});here={x:X0,z:Z0-POSE.recul};a.root.position.set(a.x,a.floor,a.z);for(const l of a.legs){l.px=null;l.swing=null}}
 const pas=d=>{const B=R9.barque;if(!S||!B)return;if(!veiled)S.t+=d;const g=B.g,flot=.012*sin(t*.9)+.006*sin(t*1.7);g.visible=true
  g.position.y=eau+flot;g.rotation.z=GITE+.016*sin(t*.8+1);g.rotation.x=.010*sin(t*.62);g.updateMatrixWorld(true)
  const w=toWorld(X0,Z0-POSE.recul);a.x=a.prevX=w.x;a.z=a.prevZ=w.z;here={x:X0,z:Z0-POSE.recul};a.h=gateAngle;a.v=0;a.floor=eau+POSE.haut-.733+flot;a.shadow.visible=false;a.calm=1;a.armed=false
  // Un peu de vie : on respire, on penche la tête, on se regarde de plus près quand quelque chose change.
  S.elan=max(0,S.elan-d*1.6);const e=sin(PI*S.elan);corps.ry=.035*sin(t*.47);corps.rx=POSE.rx-.05*e;corps.tx=POSE.tx+.03*sin(t*.61);corps.tz=.05*sin(t*.53)+.07*e*S.cote;corps.ty=.05*sin(t*.37);a.mise9=corps;a.barque13=true
  if(world.fog){world.fog.near=7;world.fog.far=66}
  const U=R9.mer;if(U){S.calme=min(1,S.calme+d*.8);U.uCalme.value.w=S.calme;ronds.t+=d;U.uRond.value.set(ronds.x,ronds.z,ronds.t*.62,ronds.k*.34*clamp(ronds.t*8)*Math.exp(-ronds.t*1.25))}
  // Une goutte tombe du menton de temps en temps : le reflet se brouille, puis revient.
  if((S.goutte-=d)<0){S.goutte=5+Math.random()*5;if(ronds.t>2.4)rond(.5)}
  if(a.traitsVus!==S.vu){if(S.vu!==undefined&&S.phase==='atelier'&&ronds.t>.35){rond(1);S.elan=1;S.cote*=-1;foley(760,260,.28,.035)}S.vu=a.traitsVus}
  if(S.phase==='vient'&&S.t>S.duree){S.phase='atelier';ouvrirFiche()}
  else if(S.phase==='atelier'&&!sheet)valider()
  else if(S.phase==='part'&&S.t>1.9&&!S.clos){S.clos=true;const f=S.fin;veil(()=>{quitter();f()})}
  if(S)voir(d)}
 const ouvrirFiche=()=>{psyche.vu='tete';psyche.tenue=null;openSheet(fiche);yaw=sheet?.yaw??yaw;S.tour=.1}
 // Le nom se choisit dans deux listes. Il s'écrit en tête de la page, tout de suite.
 const nommer=()=>{setText('#sheetTitle',knightName(purse.name));setText('#sheetWho',S?.retouche?'La barque est encore là. Penche-toi.':'Une mer toute plate. C’est toi, là, dans l’eau ?')}
 const rayon={id:'nom',nom:'Nom',contenu:A=>[0,1].map(k=>{const L9=k?epithets:firstNames,B=[],r=A.rang();L9.forEach((n,i)=>{const b=A.bouton('',n,()=>{purse.name[k]=i;savePurse();foley(900,600,.04,.06);for(const [q,j] of B)A.choisi(q,j===i);nommer()});A.choisi(b,purse.name[k]===i);B.push([b,i]);r.append(b)});return A.section(k?'Surnom':'Prénom',r)})}
 // La page de l'atelier, à la barque : le nom en plus, le corps et « Tête nue en ville » en moins, et le gros bouton.
 {const p0=panes.visage;panes.visage=(body,cta)=>{p0(body,cta);if(!R9.on||!S)return;nommer();const pied=body.lastElementChild,[retour,hasard,nue]=pied?.children||[];nue?.remove()
  if(psyche.vu==='nom'&&hasard){retour?.remove();hasard.onclick=()=>{purse.name[0]=floor(Math.random()*firstNames.length);purse.name[1]=floor(Math.random()*epithets.length);savePurse();rond(.6);tone(520,780,.12,'triangle',.06);renderSheet()}}
  $('#sheetNote').textContent='La barque restera au port : reviens quand tu veux.';cta.hidden=false;cta.disabled=false;cta.textContent='C’est moi';cta.onclick=valider}}
 // Le premier visage que l'on se fait vaut pour toutes les parties qui n'en ont pas encore ; ensuite, chacune garde le sien.
 const garder=()=>{const p=partie.parent(partie.clef('visage'));if(p&&carnet.lire(p)===undefined)carnet.ecrire(p,visage);keep.set('visage',visage);savePurse()}
 const valider=()=>{if(!S||S.phase!=='atelier')return;S.phase='part';S.t=0;garder();if(sheet)closeSheet();a.cheerful=1.6;rond(.8);tone(659,988,.2,'triangle',.07);later(()=>tone(784,1174,.3,'triangle',.05),160);say(knightName(purse.name),2)}
 {const c0=closeSheet;closeSheet=function(...x){if(R9.on&&S?.phase==='atelier'&&sheet?.shop===fiche){valider();return}return c0(...x)}}
 const entrer=o=>{
  clearInput();hush();if(sheet)closeSheet();goal=null;if(roomNow)leaveRoom(true);if(a.ride)dismount(a,true);batir()
  S={...o,phase:'vient',t:0,duree:o.retouche?1.6:3.1,q:[...vues.large],tour:0,calme:0,elan:0,cote:1,goutte:6,vu:undefined,rayons:[...psyche.rayons],vuAvant:psyche.vu,mood,arme:a.armeVille,habit:a.nippes?{...a.nippes}:null,clos:false}
  R9.on=true;brine.fin=1280;zones.push(zone);mood='matin';psyche.rayons.splice(0,psyche.rayons.length,rayon,...S.rayons.filter(r=>r.id!=='corps'));psyche.pile.length=0
  if(typeof nippes==='object')nippes.mettre(a,{});a.armeVille='';placer();setOutside(true);seen='';yaw=gateAngle+PI;pitch=.03;a.barque13=true;a.mise9=corps;a.pose=()=>a.body.updateWorldMatrix(true,false)
  pastime={kind:'reflet13',label:'',step:pas,oeil,key(k){if(k==='leave')return;if(S?.phase==='vient')S.t=max(S.t,S.duree-.05)},end(){quitter()}};hudKey='';document.body.classList.add('reflet13');ronds.t=9;signal('reflet',{ouvre:true})}
 const quitter=()=>{if(!R9.on)return;const q=S;R9.on=false;brine.fin=0;S=null;if(sheet?.shop===fiche)closeSheet();if(pastime?.kind==='reflet13')pastime=null;hudKey=''
  const i=zones.indexOf(zone);if(i>=0)zones.splice(i,1);psyche.rayons.splice(0,psyche.rayons.length,...q.rayons);psyche.vu=q.vuAvant;mood=q.mood;a.armeVille=q.arme;a.barque13=a.mise9=a.pose=null;if(typeof nippes==='object')nippes.mettre(a,q.habit);a.shadow.visible=true;for(const l of a.legs){l.px=null;l.swing=null}
  if(R9.mer){R9.mer.uCalme.value.w=0;R9.mer.uRond.value.w=0}seMire(false);debatir();document.body.classList.remove('reflet13');kept=null;zoom=7.06;pitch=.16;seen='';setOutside(outside);signal('reflet',{ouvre:false})}
 R9.quitter=quitter;R9.scene=()=>S;R9.valider=valider
 R9.ouvrir=(o={})=>{const q={fin(){},retouche:false,voile:false,...o};if(R9.on)return true
  if(!dom()||!roam.active||!builtTown){speak('Ton reflet','C’est bien toi, '+knightName(purse.name)+' ?',[['C’est moi',()=>{garder();a.cheerful=1.4;q.fin()}]]);return false}
  q.voile?veil(()=>entrer(q)):entrer(q);return true}
 R9.proposer=(oui,non)=>speak('','Une barque attend au bord de l’eau. Tu peux t’y regarder, et changer de tête ou de nom.',[['Me regarder',oui],['Je me plais comme ça',non]])
 // Une barque du port lui cède sa place et ses amarres, au bout du môle des Voiliers : pas un maillage de plus. On la déplace avant que quais.js ne la bâtisse.
 {const q=R9.quai={x:53.8,z:47.75,h:PI,eau:[54.9,50.15]},f=typeof fleet==='object'&&fleet[5];if(f){const h=shores.hulls.find(k=>k[0]===f[0]&&k[1]===f[1]),n=ties.find(k=>k[0]===5);f.splice(0,6,...q.eau,PI/2,L,W,coque);h?.splice(0,5,...q.eau,L,W,PI/2);n?.splice(1,5,54.6,48.22,.35,.52,-1.5)}
  doors.push({id:'barque13',name:'Se mirer dans l’eau',get x(){return partie.courante==='visite'?-999:q.x},z:q.z,facing:q.h,reach:1.5,open(){R9.ouvrir({retouche:true,voile:true,fin:()=>accueil.surPlace(q.x,q.z,q.h)})}})}
 if(typeof document.addEventListener==='function')document.addEventListener('pointerdown',()=>{if(S?.phase==='vient'&&S.t>.5)S.t=max(S.t,S.duree-.05)},{passive:true})
}
//@@ boiseries.js
'use strict'
// Les armes de bois et le couvercle de baril : de quoi se battre quand on n'a rien (debuts.js).
// Mêmes longueurs, même prise que l'épée et la lance de l'arène : seule la matière change.
{
 const O=orne9,anneau=(M,z,r,l=.026,h=.006,c=hue.lin,o=O.toile)=>M.fut([[z,r],[z+l*.18,r+h],[z+l*.82,r+h*.8],[z+l,r]],12,c,{sy:.94,orne:o})
 // L'épée de bois : une planche d'un seul tenant, la pointe arrondie, deux entailles là où l'on a trop tapé ; une branche pour garde, ficelée en croix.
 const coup=(u,c,l,p)=>p*max(0,1-abs(u-c)/l)**.7
 forges9['bois-sword']=(M,h)=>{
  const L=allonge9.sword,z=u=>mix(-.12,-L,u),bout=u=>u<.87?1:sqrt(max(.015,1-((u-.87)/.13)**2.3))
  const large=u=>mix(.060,.050,u)*bout(u)-coup(u,.47,.022,.012)-coup(u,.66,.016,.009),mince=u=>.0215*mix(1,.76,u)*(u>.92?mix(1,.55,(u-.92)/.08):1)
  M.bras(u=>[.011*sin(u*3.3)-.003,z(u),large(u),mince(u),1+.05*sin(u*37)-coup(u,.47,.03,.25)-coup(u,.66,.024,.2)],40,12,h.ivory,{orne:O.frene,e:.55})
  for(const s of [-1,1])M.pave(.002,s*.0205,-.52,.013,.005,.56,.002,h.wood,{ton:.62,orne:O.noyer}) // un trait de couteau, pour faire comme une vraie
  M.bras(u=>[mix(-.19,.19,u),-.135+.018*sin(PI*u)+.006*sin(u*11),mix(.022,.030,sin(PI*u)),mix(.020,.028,sin(PI*u))],10,9,h.wood,{orne:O.noyer})
  for(const q of [-.186,-.166,-.100,-.080])anneau(M,q,.040,.017,.007)
  M.fut([[-.09,.030],[.02,.034],[.15,.031]],10,h.wood,{sy:.9,orne:O.noyer});for(let i=0;i<6;i++)anneau(M,-.062+i*.030,.0335,.029,.0055)
  M.fut([[.140,.030],[.152,.047],[.180,.053],[.207,.045],[.222,0]],10,h.wood,{orne:O.noyer})}
 // Le bâton : une branche presque droite, ses nœuds, un linge là où l'on tient, un bout de ruban à sa couleur.
 forges9['bois-spear']=(M,h)=>{
  const L=allonge9.spear,z=u=>mix(.62,-L,u),noeuds=[.10,.33,.52,.71,.86],r=u=>mix(.034,.040,u)*(1+.035*sin(u*31))+noeuds.reduce((s,c)=>s+.009*Math.exp(-(((u-c)/.011)**2)),0)+(u>.955?.012*sqrt(max(0,1-((u-.985)/.03)**2)):0)
  const x=u=>.016*sin(u*5.2)+.006*sin(u*17)-.012,fin=u=>u>.985?sqrt(max(.02,1-((u-.985)/.015)**2)):u<.012?mix(.55,1,u/.012):1
  M.bras(u=>[x(u),z(u),r(u)*fin(u),r(u)*.96*fin(u),1+.06*sin(u*57)-noeuds.reduce((s,c)=>s+.26*Math.exp(-(((u-c)/.007)**2)),0)],64,10,h.wood,{orne:O.noyer})
  for(let i=0;i<9;i++)anneau(M,-.15+i*.033,.041,.032,.005);for(let i=0;i<4;i++)anneau(M,-1.02+i*.032,.0405,.031,.005)
  for(let i=0;i<3;i++)anneau(M,-L+.40+i*.020,.0425,.019,.007,h.cloth);for(const s of [-1,1])M.nappe((u,v)=>[.045+.012*sin(u*5+s),-.03-.17*u,-L+.43+s*.018+(v-.5)*.036*(1-.3*u)+s*.03*u,mix(1,.82,u)],6,1,h.cloth,{dehors:[-.4,-.1,-L+.43],orne:O.toile,deux:true})}
 // Le couvercle de baril : six planches jointes, une rainure entre deux, deux traverses clouées, un cercle de fer, la bonde encore dessus, et un rond peint à sa couleur.
 const couvercle=()=>{
  const M=new Smith().on('ecu'),h=hue,G=.475,R=G-.014,n=6,F=[0,1,2,3,4,5].map(i=>-.060-.0032*((i*7)%3)),T9=[2.55,2.05,2.75,2.30,2.90,2.15],U=[0,.045,.09,.27,.45,.62,.80,.91,.955,1]
  const devant=x=>{const q=(x+G)/(2*G)*n,i=clamp(floor(q),0,n-1),u=q-i,e=min(u,1-u);return e<.09?mix(-.047,F[i],ease(e/.09)):F[i]-.002*sin(PI*u)} // la face des planches, à hauteur de x
  const veine=(i,u,y)=>1+.13*sin(u*19+i*2.7+1.4*sin(y*5+i))+.07*sin(u*43+i+2.2*sin(y*3.1))-.34*Math.exp(-(((u-.36-.05*i)/.11)**2+((y-.17+.085*i)/.030)**2)) // le fil du bois, et un nœud par planche
  for(let i=0;i<n;i++)M.patch((_,v,k)=>{const u=U[k],x=clamp(-G+2*G*(i+u)/n,-R+.001,R-.001),Y=sqrt(max(0,R*R-x*x)),y=mix(-Y,Y,v),e=min(u,1-u);return [x,y,devant(x),T9[i]*veine(i,u,y)*(e<.03?.22:e<.07?.62:1)*(1-.30*ease((hypot(x,y)-.40)/.06))]},9,14,h.wood,{out:[0,0,.6]})
  M.patch((u,v)=>{const a=tau*u,r=(G-.01)*v;return [r*sin(a),r*cos(a),.014,1.15+.25*sin(r*sin(a)*38)]},seg(40),5,h.wood,{out:[0,0,-.8]})
  M.patch((u,v)=>{const a=tau*u,[r,z,k]=[[G-.036,-.066,.6],[G-.022,-.082,1],[G+.004,-.080,1],[G+.012,-.060,1],[G+.012,.004,.9],[G-.012,.020,.7]][Math.round(v*5)];return [r*sin(a),r*cos(a),z,k]},seg(48),5,h.trim,{out:[0,0,.3]})
  for(const y of [.225,-.225]){const l=2*sqrt((G-.05)**2-y*y);M.tone=1.62;M.box(0,y,-.080,l,.078,.030,h.wood,0,{soft:.12});M.tone=1;for(const x of [-.33,-.12,.12,.33])for(const q of [-.018,.018])M.stud(x,y+q,-.097,.0105,h.trim,.7,6)}
  for(let i=0;i<8;i++){const a=tau*(i+.5)/8;M.stud((G-.012)*sin(a),(G-.012)*cos(a),-.084,.012,h.trim,.7,6)}
  M.patch((u,v)=>{const a=tau*u,r=mix(.092,.134,v)+.004*sin(a*5)+.003*sin(a*11),x=r*sin(a);return [x,r*cos(a),min(devant(x-.007),devant(x),devant(x+.007))-.0022,.9+.1*sin(a*7)]},seg(72),1,h.cloth,{out:[0,0,.6]}) // le rond, au pinceau, pas tout à fait rond : il passe par-dessus les rainures
  M.lathe(0,0,-.062,[[.040,0],[.038,.016],[.029,.025],[0,.027]],h.leather,0,seg(14),{rx:-PI/2})
  for(const y of [.1,-.1])M.box(0,y,.036,.3,.05,.018,h.leather);M.cyl(0,0,.09,.022,.022,.22,h.leather,0,8);return M}
 {const f0=forgeShield;forgeShield=(k,art)=>k==='couvercle'?couvercle():f0(k,art)}
 // Il ne se vend pas et ne se compte pas : il n'est dans aucune liste, on peut seulement le porter.
 Object.defineProperty(wares.ecu.items,'couvercle',{enumerable:false,value:{name:'Couvercle de baril',price:0}})
}
//@@
