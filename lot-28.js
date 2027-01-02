// Les Heaumes : 20 scripts du jeu réunis en un fichier, chacun après sa marque. depart.js les lance un par un, dans l'ordre.
//@@ peintre.js
'use strict'
const peintre12={actif:null,suites:[],
 formats:{portrait:{nom:'Debout',r:4/5,L:1200,H:1500},paysage:{nom:'Couché',r:4/3,L:1600,H:1200},carre:{nom:'Carré',r:1,L:1350,H:1350}},
 plans:{visage:{nom:'Visage',d:2.55,y:.52},buste:{nom:'Buste',d:3.7,y:.26},pied:{nom:'En pied',d:5.9,y:.06},large:{nom:'De loin',d:10.5,y:.35}},
 heures:{telle:{nom:'Telle quelle'},matin:{nom:'Matin',k:[.5,0]},jour:{nom:'Plein jour',k:[.10,0]},soir:{nom:'Couchant',k:[.93,0]},bleue:{nom:'Heure bleue',k:[.94,.52]},nuit:{nom:'Nuit',k:[.9,1]}},
 lampes:{telle:{nom:'Telle quelle'},fenetre:{nom:'Fenêtre',a:-.85,h:3.2,c:0xfff0d6,i:2.5,ciel:.80,soleil:.62,sombre:.20},contre:{nom:'Contre-jour',a:PI-.5,h:3.0,c:0xffcf8c,i:5.4,ciel:.58,soleil:.36,sombre:.20,or:[1,.70,.34,.36]},bougie:{nom:'Bougie',a:.55,h:.35,c:0xffb873,i:2.6,ciel:.34,teinte:0xffcfa4,soleil:.12,sombre:.60,or:[1,.55,.20,.09]},theatre:{nom:'Théâtre',a:.18,h:6.4,c:0xfff6e2,i:4.3,ciel:.22,soleil:.08,sombre:.78}},
 regards:{oeil:'Vers toi',loin:'Au loin',coin:'Ailleurs',pose:'Selon la pose'},
 mines:{pose:'Selon la pose',calme:'Calme',sourire:'Souriant',rire:'Hilare',ferme:'Décidé',dents:'Rageur',furieux:'Furieux',surpris:'Ébahi',triste:'Boudeur',dort:'Endormi'},
 casques:{mis:'Sur la tête',bras:'Sous le bras',ote:'Rangé'},
 airs:{petales:'Pétales',feuilles:'Feuilles',etincelles:'Étincelles',or:'Poudre d\u2019or',neige:'Neige'}}
{
 const Z=peintre12,M=manieres12,P=poses12,riche=!R.software&&M.pret,v1=V(),v2=V(),v3=V(),v4=V(),q1=new T.Quaternion(),c1=new T.Color(),c2=new T.Color(),c3=new T.Color(),m1=new T.Matrix4()
 let engage=true;listeners.push((n,e)=>{if(n==='round')engage=false;else if(n==='hit'||n==='guard'||n==='act'&&e.k&&e.k!=='salute')engage=true;else if((n==='round'||n==='town')&&Z.actif)Z.fermer(true)})
 const enLice=()=>!roam.active&&!wire&&!stage&&!(typeof school!=='undefined'&&school)&&!(typeof melee==='object'&&melee.actif)&&(ended||!engage)
 Z.peut=voile=>riche&&!Z.actif&&(voile||!veiled)&&(roam.active?!pastime&&!sheet&&!passe&&!(typeof essayage==='object'&&essayage.actif)&&!a.siege:enLice())
 Z.pourquoi=()=>!riche?'Cet appareil ne sait pas peindre.':!roam.active&&!enLice()?'Pas au milieu des coups : le peintre t\u2019attend après le duel.':'Finis d\u2019abord ce que tu fais.'
 const garder=()=>{const L=[lens.dusk,lens.night,lens.gold,lens.x,lens.y,lens.z,lens.fov],q=pals.get(a)
  return {p:{x:a.x,z:a.z,h:a.h,floor:a.floor,armed:a.armed,ecu:a.ecu,arme:a.weapon,pose:a.pose,point:a.point,mise9:a.mise9,mine9:a.mine9,siege:a.siege,calm:a.calm,nu:!a.head.visible,k:a.k,fige9:a.fige9},monte:a.ride?.kind||null,L,A:[airs.uDusk.value,airs.uNight.value,airs.uGlow.value,shine.value],vue:[yaw,pitch,zoom,reach],fov:camera.fov,ici:{...here},temps:t,pause:paused,pal:q?{q,x:q.x,z:q.z,h:q.h,y:q.y,g:q.g.position.toArray(),r:q.g.rotation.y}:null,rival:!roam.active?{x:b.x,z:b.z,h:b.h,vu:b.root.visible}:null,fenetre:!!$('#menu').open,fin:!$('#finish').hidden}}
 let gout={regard:'oeil',mine:'pose',heure:'telle',lampe:'telle',tour:0,flou:.35,brume:0,vent:.35,air:[],maniere:'huile',reglages:{},cadre:'or',bandeau:'ruban',format:'portrait',vie:'fige'};{const g=keep.get('peintre12',null);if(g&&typeof g==='object')for(const k in gout)if(typeof g[k]===typeof gout[k]&&g[k]!==null&&(!Array.isArray(gout[k])||Array.isArray(g[k])))gout[k]=g[k]}
 {const sur=(k,L,d)=>{if(!L[gout[k]])gout[k]=d};sur('maniere',M.liste,'huile');sur('heure',Z.heures,'telle');sur('lampe',Z.lampes,'telle');sur('regard',Z.regards,'oeil');sur('mine',Z.mines,'pose');sur('format',Z.formats,'portrait');sur('cadre',cadres12.liste,'or');sur('bandeau',cadres12.bandeaux,'ruban');gout.air=gout.air.filter(k=>Z.airs[k]);gout.casque=null}
 const retenir=()=>{const S=Z.actif;if(!S)return;for(const k in gout)if(k!=='casque')gout[k]=S[k];keep.set('peintre12',{...gout,air:[...S.air],reglages:{...S.reglages}})}
 Z.ouvrir=(o={})=>{
  if(speech&&roam.active)hush();if(!Z.peut(o.voile)){say(Z.pourquoi(),2.2);return false}
  const R0=garder();if(R0.fenetre){oldPause=false;$('#menu').close()}clearInput();paused=false
  const S=Z.actif={...gout,air:[...gout.air],reglages:{...gout.reglages},pose:P.liste[o.pose]?o.pose:'fiere',casque:a.head.visible?'mis':'ote',recu:R0,lieu:roomNow&&!roomNow.dehors?'salle':roam.active?'ville':'arene',t:0,h9:t%3600,vieux:0,arme:0,monte:!!a.ride,autre:null,jour:[lens.dusk,lens.night],sale:9,pas:30,fin:1,rythme:16,aise:0,oeuvre:null,graine:1+Math.floor(Math.random()*90),
   cam:null,but:{h:0,p:.06,d:5.9,x:0,y:.06,f:32},C:V(),trou:null}
  if(!P.liste[S.pose]||P.liste[S.pose].duo)S.pose='fiere'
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
 const grains=()=>apparat.outils.grains,parDeux=k=>P.liste[k]?.duo,film=(D)=>{const s=D?.selle||{},f=apparat.outils.film,w=s.a||s.b||s.l||s.c?1:0;return f([0,{w,...(s.a?{a:s.a}:{}),...(s.b?{b:s.b}:{}),...(s.l?{l:s.l}:{}),c:s.c||{}}],[9,{}])}
 function poser(k,neuf){
  const S=Z.actif,D=P.liste[k];if(!S||!D)return false;if(D.duo&&!S.autre&&!autre(proche()))return false;if(!D.duo&&S.autre)autre(null)
  S.pose=k;const veut=D.arme?max(1,S.arme):S.arme;armer(veut,D.arme);a.h=S.cap0=S.but.h+PI+(D.cap||0)+(S.cap||0)
  if(a.ride){P.quitter(a);S.selle=film(D);apparat.outils.poser(a,S.selle,1)}else{a.pose=a.point=null;a.mise9=null;P.prendre(a,k,neuf?.01:.5);if(neuf)for(let i=0;i<14;i++){P.temps(a,.03);animate(a,.03)}}
  humeur();casque(S.casque,S);if(S.autre)placerAutre();compagnon();S.sale=9;return true
 }
 const humeur=()=>{const S=Z.actif,D=P.liste[S.pose];a.mine9=S.mine==='pose'?D.mine||'calme':S.mine}
 function armer(n,force){const S=Z.actif,voulue=purse.worn.arme||'sword',m=force?max(1,n):n;if(m&&a.weapon!==voulue&&voulue!=='hands')equip(a,voulue);a.armed=m>0;a.ecu=m>1;S.armeVue=m}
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
 const proche=()=>{const S=Z.actif;if(S?.autre)return S.autre;if(!roam.active)return b.root.visible&&b.outfit&&!b.corps?.perdu?.size&&!b.agonie?.tronc?{p:b}:null;let n=null,L=16;for(const q of folk){if(q.absent||q.dedans||q.hors11||q.assis||q.fixe&&q.haut||(q.x<-60)!==!!roomNow)continue;const d=hypot(q.x-here.x,q.z-here.z)+(q.size<.9?6:0);if(d<L){L=d;n=q}}return n?{n}:null}
 Z.proche=()=>{const q=proche();return q?q.n?q.n.name:(foeLook?.name||'Ton rival'):null}
 function autre(o,S=Z.actif){
  const q=S.autre;if(q&&q!==o){if(q.n)Object.assign(q.n,q.de,{vx:0,vz:0,reel:0});else{P.quitter(q.p);Object.assign(q.p,q.de);q.p.agonie=q.ago;q.p.mise9=q.mise;q.p.pose=q.pose;q.p.point=q.point;q.p.mine9=q.mine}S.autre=null}
  if(!o)return false;if(o.n){const n=o.n;o.de={x:n.x,z:n.z,h:n.h,action:n.action,T0:n.T0,cause:n.cause,wave:n.wave,haut:n.haut}}else{const p=o.p;o.ago=p.agonie;o.mise=p.mise9;o.pose=p.pose;o.point=p.point;o.mine=p.mine9;o.de={x:p.x,z:p.z,h:p.h,floor:p.floor,k:p.k,u:p.u,d:p.d,armed:p.armed};p.mise9=p.pose=p.point=null;p.k='';p.agonie=null}
  S.autre=o;S.vieux=1;return true
 }
 const gestes12={bras:'pose12bras',amis2:'pose12amis',tope:'pose12tope',ronde:'pose12ronde'}
 if(typeof metiers==='object'){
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
 Z.ami=()=>{const q=pals.get(a);return q?.g&&q.kind!=='seul'?q:null}
 function compagnon(){
  const S=Z.actif,q=Z.ami();if(!q)return;const D=P.liste[S.pose],o=!a.ride&&D.pal||[a.ride?1.5:.86,-.40,null,0,'assis'];v1.set(o[0],0,o[1]).applyAxisAngle(up,a.h);q.x=a.x+v1.x;q.z=a.z+v1.z;q.h=o[2]===null?S.but.h+PI:a.h+o[2];
  const l=S.autre,w=l?.n?toWorld(l.n.x,l.n.z):l?.p;if(w&&!(o[3]>.2)){const h=S.but.h,c=cos(h),s=-sin(h),g=(w.x-a.x)*c+(w.z-a.z)*s>0?-1:1;q.x=a.x+g*c*1.12+sin(h)*.34;q.z=a.z+g*s*1.12+cos(h)*.34;q.h=h+PI}
  q.still=9;S.amiHaut=o[3];S.amiFait=o[4]
 }
 const tenirAmi=d=>{const S=Z.actif,q=Z.ami();if(!q)return;const B=q.bete,porte=S.amiHaut>.2;let y=level(q.x,q.z)+(S.amiHaut||0);if(porte){a.body.updateWorldMatrix(true,false);v1.set(0,.20,-.62);a.body.localToWorld(v1);q.x=v1.x;q.z=v1.z;y=v1.y-.10}q.y=y;q.g.visible=true;q.g.position.set(q.x,y,q.z);q.g.rotation.set(0,q.h,0);if(B){Object.assign(B.veut,{vol:0,assis:S.amiFait==='assis'?1:0,couche:S.amiFait==='couche'?1:0,dodo:S.mineAmi||0,joie:0});B.vise=S.regard==='oeil'?camera.position:null;B.temps=t-min(.1,d)}}
 const loin=V();{const c0=figure.cible;figure.cible=p=>{const S=Z.actif;if(!S||p!==a&&p!==S.autre?.p)return c0(p);if(P.liste[S.pose].yeux===0)return null;const q=vise(p);return q?[q.x,q.y+.02,q.z]:null}}
 const vise=p=>{const S=Z.actif;if(S.regard==='oeil')return camera.position;if(S.regard==='loin')return loin.set(-sin(p.h)*40,6,-cos(p.h)*40).add(v4.set(p.x,p.floor,p.z));if(S.regard==='coin')return loin.set(-sin(p.h+.95)*9,1.4,-cos(p.h+.95)*9).add(v4.set(p.x,p.floor,p.z));return null}
 let cape0=null;const venter=()=>{if(cape0||!a.cape?.pose)return;cape0=a.cape.pose;a.cape.pose=function(d,v,cote,temps,...r){const S=Z.actif;if(!S)return cape0.call(this,d,v,cote,temps,...r);const w=S.vent*.85;return cape0.call(this,d,max(v,w*(.86+.14*sin(S.h9*3.1))),(cote||0)+.35*w*sin(S.h9*1.3),S.h9*1.6,...r)}}
 const semences={petales:[9,26,9,()=>[.10+.22*Math.random(),-.42-.2*Math.random(),.12-.24*Math.random()],()=>.034+.022*Math.random(),[0xffb3c7,0xff8fae,0xffe1ea,0xf7708f]],feuilles:[9,16,8,()=>[.18+.2*Math.random(),-.5-.2*Math.random(),.1-.2*Math.random()],()=>.055+.03*Math.random(),[0xe08a2c,0xc8541f,0xf0b43c,0x9a3d1c]],
  etincelles:[1,34,2.6,()=>[.2-.4*Math.random(),.6+.7*Math.random(),.2-.4*Math.random()],()=>.020+.022*Math.random(),[0xffa040,0xffc860,0xff7a28]],or:[6,46,7,()=>[.05-.1*Math.random(),.03+.05*Math.random(),.05-.1*Math.random()],()=>.016+.018*Math.random(),[0xffd873,0xfff0b8,0xffc648]],neige:[8,70,8,()=>[.10,-.55-.25*Math.random(),.05],()=>.018+.026*Math.random(),[0xffffff,0xeaf2ff]]}
 const semer=(k,passe=0)=>{const S=Z.actif,G=grains();if(!G?.A)return;const [genre,,vie,elan,taille,L]=semences[k],r=.5+3.6*Math.sqrt(Math.random()),w=Math.random()*tau,e=elan(),haut=genre===1?.1+1.2*Math.random():genre===6?.2+2.9*Math.random():2.2+2.2*Math.random();G.jette(genre,a.x+sin(w)*r,a.floor+haut,a.z+cos(w)*r,e[0],e[1],e[2],taille(),vie,L[Math.floor(Math.random()*L.length)],{dans:S.h9-passe-t%3600})}
 function souffler(plein,seul){const S=Z.actif,G=grains();if(!G?.A)return;if(!S.air.length||!plein){for(let i=0;i<G.max;i++)G.A[0].array[i*4+3]=1e6;G.A[0].needsUpdate=true}for(const k of S.air)if(!plein||!seul||k===seul){const [,n,vie]=semences[k];for(let i=0;i<n*vie*.5&&i<150;i++)semer(k,Math.random()*vie)}}
 function flotter(d){const S=Z.actif,G=grains();if(!G?.A)return;if(!S.air.length){G.m.visible=false;return}for(const k of S.air){S['n'+k]=(S['n'+k]||0)+d*semences[k][1]*.5;while(S['n'+k]>1){S['n'+k]--;semer(k)}}G.vif=9;G.m.visible=true;G.m.material.uniforms.uTemps.value=S.h9}
 const meubles=()=>{const S=Z.actif;if(S.lieu!=='salle'||typeof nidMeshes!=='object')return [];if(S.meubles)return S.meubles;const L=[];for(const g of nidMeshes){const o=g.userData.nid,K=o&&nidGoods[o.k];if(!K||['tapis','plafond','mur'].includes(K.kind))continue;const B=new T.Box3(),b9=new T.Box3();g.traverse(m=>{if(!m.isMesh||!m.geometry)return;m.geometry.boundingBox||m.geometry.computeBoundingBox();b9.copy(m.geometry.boundingBox);if(m!==g){m.updateMatrix();if(m.parent===g)b9.applyMatrix4(m.matrix)}B.union(b9)});if(!B.isEmpty())L.push([g.position,cos(o.h),sin(o.h),B.expandByScalar(.09)])}return S.meubles=L}
 function air(x,y,z){
  if(y<level(x,z)+.13)return false;if(!roam.active)return hypot(x,z)<radius-.42
  const p=toTown(x,z),r=roomNow;if(r&&!r.dehors&&(abs(p.x-r.x)>r.w/2-.24||abs(p.z-r.z)>r.d/2-.24||y>(r.h||3.4)-.14))return false
  for(const [o,c,s,B] of meubles()){const X=p.x-o.x,W=p.z-o.z;if(B.containsPoint(v4.set(X*c-W*s,y-o.y,X*s+W*c)))return false}
  if(typeof fete12==='object'&&fete12.on)for(const s of fete12.bonshommes)if(hypot(p.x-s.x,p.z-s.z)<.54*s.s&&y<level(x,z)+1.95*s.s)return false
  return clearView(p.x,p.z,y,.07)
 }
 const enSalle=()=>roam.active&&roomNow&&!roomNow.dehors?roomNow:null,hors=(x,y,z,m)=>{const r=enSalle();if(!r)return false;const p=toTown(x,z);return abs(p.x-r.x)>r.w/2-m||abs(p.z-r.z)>r.d/2-m||y>(r.h||3.4)-m}
 const rentrer=v=>{const r=enSalle();if(!r||!hors(v.x,v.y,v.z,.12))return;const p=toTown(v.x,v.z),w=toWorld(clamp(p.x,r.x-r.w/2+.13,r.x+r.w/2-.13),clamp(p.z,r.z-r.d/2+.13,r.z+r.d/2-.13));v.set(w.x,min(v.y,(r.h||3.4)-.13),w.z)}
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
 const cote9=V();function degagerOeil(){const S=Z.actif,o={P:V(),E:V(),X:V(),Y:V(),D:V()},h0=S.but.h;let best=h0,mieux=-9;for(let i=0;i<17;i++){const h=h0+(i%2?1:-1)*Math.ceil(i/2)*PI/9,q=viser({...S.but,h},o);let flancs=0;for(const c of [-.46,.46])if(chemin(cote9.copy(q.P).addScaledVector(q.X,c),q.E)>=1)flancs+=.5;const n=.7*q.libre+.3*flancs-.03*i;if(n>mieux+.02){mieux=n;best=h}if(!i&&q.libre>.95&&flancs===1)break}if(best!==h0){S.but.h=best;poser(S.pose,true);centrer(1)}}
 listeners.unshift(n=>{if(n==='view'&&Z.actif)objectif()})
 {const c0=fight.cadre;fight.cadre=()=>{if(Z.actif)placer();else c0?.()}}
 Z.tourner=(dx,dy)=>{const S=Z.actif;if(!S)return;S.but.h-=dx*2.7;S.but.p=clamp(S.but.p+dy*1.9,-.55,1.35);S.sale=6}
 Z.glisser=(dx,dy)=>{const S=Z.actif;if(!S)return;const k=2*Math.tan(S.but.f*PI/360)*S.but.d,m=3.4;S.but.x=clamp(S.but.x-dx*k*Z.formats[S.format].r,-m,m);S.but.y=clamp(S.but.y+dy*k,-1.6,m);S.sale=6}
 Z.approcher=f=>{const S=Z.actif;if(!S)return;S.but.d=clamp(S.but.d*f,1.15,S.lieu==='salle'?9:16);S.sale=6}
 const heure=(k,n)=>{lens.dusk=k;lens.night=n;airs.uDusk.value=k;airs.uNight.value=n;airs.uGlow.value=clamp(k*1.5-.62)*.8+n*.3;shine.value=1-.5*n}
 function eclairer(){
  const S=Z.actif,L=Z.lampes[S.lampe].i?Z.lampes[S.lampe]:lens.night>.25&&S.lieu!=='salle'?{a:-.7,h:3.2,c:0xffdcae,i:.55+.95*lens.night,ciel:1+.16*lens.night,soleil:1.05}:null;if(!L||!coolSun)return ()=>{};const q=coolSun.position,av=[q.x,q.y,q.z,hemi.intensity,sunMain.intensity,coolSun.intensity];c1.copy(coolSun.color);c2.copy(hemi.color)
  const az=atan2(camera.position.x-a.x,camera.position.z-a.z)+L.a+S.tour*PI,n=lens.night,dedans=S.lieu==='salle';q.set(sin(az)*4.6,L.h,cos(az)*4.6);coolSun.color.set(L.c);coolSun.intensity=L.i*(dedans?.82:1)*mix(1,.72,n);hemi.intensity*=L.ciel;sunMain.intensity*=L.soleil;if(L.teinte)hemi.color.lerp(c3.set(L.teinte),.6);coolSun.updateMatrixWorld()
  return ()=>{q.set(av[0],av[1],av[2]);hemi.intensity=av[3];sunMain.intensity=av[4];coolSun.intensity=av[5];coolSun.color.copy(c1);hemi.color.copy(c2);coolSun.updateMatrixWorld()}
 }
 const toiles={};let fond0=new T.Color();const plierToiles=()=>{for(const k in toiles){toiles[k].depthTexture?.dispose?.();toiles[k].dispose();delete toiles[k]}M.plier()}
 const toileMonde=(nom,L,H,n=4)=>{let q=toiles[nom];if(q&&(q.width!==L||q.height!==H)){q.depthTexture?.dispose?.();q.dispose();q=null}if(!q){const d=new T.DepthTexture(L,H,T.UnsignedIntType);d.minFilter=d.magFilter=T.NearestFilter;q=toiles[nom]=new T.WebGLRenderTarget(L,H,{samples:n,depthTexture:d,generateMipmaps:true,minFilter:T.LinearMipmapLinearFilter,magFilter:T.LinearFilter})}return q}
 const toileNette=(nom,L,H)=>{let q=toiles[nom];if(q&&(q.width!==L||q.height!==H)){q.dispose();q=null}return q||(toiles[nom]=new T.WebGLRenderTarget(L,H,{depthBuffer:false,generateMipmaps:true,minFilter:T.LinearMipmapLinearFilter,magFilter:T.LinearFilter}))}
 Z.toileNette=toileNette;Z.plierToiles=plierToiles
 function monde(){
  const rend=R.render;R.render=(w,c)=>{if(c!==camera)rend.call(R,w,c)};try{roam.active?roam.draw():draw()}finally{R.render=rend}a.root.visible=true;if(a.outfit==='armure'&&!a.ride?.nu){const nu=Z.actif.casque!=='mis';a.head.visible=!nu;a.face.visible=nu}if(!roam.active){placer();for(const w of walls)w.visible=true}
 }
 const anneau=p=>(p.rond11??=p.shadow.children.find(o=>o.geometry?.type==='RingGeometry')||{}).isMesh?p.rond11:null
 const entre=(x,z,r)=>{const E=camera.position,C=Z.actif.C,dx=C.x-E.x,dz=C.z-E.z,L2=dx*dx+dz*dz||1,k=((x-E.x)*dx+(z-E.z)*dz)/L2;return k>-.35&&k<.86&&hypot(E.x+dx*max(0,k)-x,E.z+dz*max(0,k)-z)<r}
 const genants=()=>{const S=Z.actif,L=[];if(S.lieu==='arene'){for(const o of world.children)if(o.visible&&!o.isLight&&o!==a.root&&o!==S.autre?.p?.root&&(o.position.x||o.position.z)&&entre(o.position.x,o.position.z,o===b.root?.95:.80))L.push(o);for(const o of heap)if(!o.rest&&o.g.visible&&o.g.position.y>a.floor+.5&&hypot(o.g.position.x-a.x,o.g.position.z-a.z)<2.4&&!L.includes(o.g))L.push(o.g);return L}
  if(S.lieu!=='ville')return L;if(typeof lucas12==='object'&&lucas12.coin){const w=toWorld(lucas12.x,lucas12.z);if(entre(w.x,w.z,2.1)){L.push(lucas12.coin);const n=folk.find(n=>n.id==='lucas');if(n?.g)L.push(n.g)}}
  for(const n of folk){if(n===S.autre?.n||!n.g?.visible||abs(n.x-here.x)+abs(n.z-here.z)>24)continue;const w=toWorld(n.x,n.z);if(entre(w.x,w.z,.62))L.push(n.g)}for(const q of crew)if(q.root.visible&&q!==S.autre?.p&&entre(q.x,q.z,.95))L.push(q.root);return L}
 function photo(nom,L,H,n){
  const S9=Z.actif,q=toileMonde(nom,L,H,n),expo=R.toneMappingExposure,rends=eclairer(),brume=c3.copy(world.fog.color).clone(),fond=world.background,off=[];for(const o of [throwGuide,a.accents.signal,a.accents.stars,a.accents.swipe,b.accents.signal,anneau(a),anneau(b),...(typeof guide13==='object'?[guide13.fil,guide13.marque]:[]),...genants()])if(o?.visible){o.visible=false;off.push(o)}
  world.fog.color.convertLinearToSRGB();if(fond?.isColor)world.background=fond0.copy(fond).convertLinearToSRGB();R.setRenderTarget(q);if(!q.isXRRenderTarget){q.isXRRenderTarget=true;q.texture.colorSpace=R.outputColorSpace}const x=R.toneMappingExposure=expo*mix(1,1.14,S9.lieu==='salle'?0:lens.night),ombre=R.shadowMap,rendre=ombre.render
  ombre.render=function(...r){rendre.apply(this,r);R.toneMappingExposure=x}
  if(typeof plat14==='object')plat14.neuve?.();try{R.render(world,camera)}finally{ombre.render=rendre;R.setRenderTarget(null);R.toneMappingExposure=expo;world.fog.color.copy(brume);world.background=fond;for(const o of off)o.visible=true;rends()}
  return q
 }
 const nettete=()=>{a.head.getWorldPosition(v1);camera.getWorldDirection(v2);return max(.5,v1.sub(camera.position).dot(v2)-.30)}
 function objectifDe(q,nom,L,H){
  const S=Z.actif,l=Z.lampes[S.lampe],f=toileNette(nom,L,H),n=lens.night,k=lens.dusk;c1.set(0xdfe7ee).lerp(c2.set(0xe6b7a0),k*.75*(1-n)).lerp(c2.set(0x5a6fae),n);if(S.lieu==='salle')c1.set(0xd9b48a)
  M.optique(q.texture,q.depthTexture,{uPlan:[camera.near,camera.far],uNet:nettete(),uFlou:S.flou,uBrume:S.brume,uVoile:c1,uSombre:l.sombre||.10,uInv:m1.multiplyMatrices(camera.matrixWorld,camera.projectionMatrixInverse),uSol:a.floor,uOr:l.or||[0,0,0,0]},f,{L,H});return f
 }
 const recette=()=>{const S=Z.actif;return {maniere:S.maniere,reglages:{...Object.fromEntries(M.liste[S.maniere].r.map(([k,,d])=>[k,S.reglages[S.maniere+'.'+k]??d])),sujet:Math.round(clamp(.78/(2*Math.tan(V9.f*PI/360)*max(.5,V9.d)))*1e3)/1e3},graine:S.graine}}
 Z.recette=recette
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
  const vers=p=>{if(p.agonie?.D){const q=vise(p);p.agonie.vise=q?(p.vise12??=V()).copy(q):null;p.agonie.part=S.regard==='coin'?.6:.86}P.temps(p,d)};vers(a);if(a.ride){apparat.outils.poser(a,S.selle||film(D),1);const q=vise(a);if(q&&a.mise9){v1.copy(q);a.root.worldToLocal(v1);a.mise9.ty=clamp(atan2(-v1.x,-v1.z),-.95,.95);a.mise9.tx=(D.selle?.c?.tx||0)+clamp(atan2(v1.y-2.1,hypot(v1.x,v1.z)),-.3,.5)*.7}rideStep(a,d,0,0)}
  a.floor=level(a.x,a.z);if(roam.active)a.floor=S.recu.p.floor;animate(a,d);if(S.vent>.05)a.plume.rotation.x+=.20*S.vent;const o=S.autre?.p;if(o){vers(o);animate(o,d)}if(S.vieux>0){S.vieux-=d;if(typeof apres==='number')apres=t-.08}tenirAmi(d);flotter(d)
  const k=min(1,d*9);S.jour9=Z.heures[S.heure].k||S.recu.L.slice(0,2);for(const i of [0,1])S.jour[i]=mix(S.jour[i],S.jour9[i],min(1,d*3.2));if(S.lieu!=='salle')heure(S.jour[0],S.jour[1])
  const c=S.cam,u=S.but,n=abs(angleDiff(u.h,c.h))+abs(u.p-c.p)+abs(u.d-c.d)*.2+abs(u.x-c.x)+abs(u.y-c.y);c.h+=angleDiff(u.h,c.h)*min(1,d*13);for(const q of ['p','d','x','y','f'])c[q]=mix(c[q],u[q],min(1,d*(q==='d'?10:13)));if(n>.004)S.sale=max(S.sale,4);centrer(k*.7)
  if(V9.k<1&&!S.doigts){u.x=mix(u.x,u.x*V9.k,k);u.y=mix(u.y,u.y*V9.k,k)}
 }
 Z.image=now=>{
  const S=Z.actif,brut=now-(S.last??now-16);S.last=now;const d=min(.05,max(0,brut/1000));if(typeof document==='object'&&document.hidden)return
  S.rythme=mix(S.rythme,min(200,brut),.06);for(const f of Z.suites)f('image',S,d);if(!Z.actif)return
  if(typeof aisance==='object'&&aisance.travaux?.length){aisance.avancer(9);S.sale=max(S.sale,2)}
  if(S.oeuvre)return;vivre(d)
  const nette=S.maniere==='nette',attente=S.sale>0?nette?0:S.pas:nette?30:110;S.depuis=(S.depuis??999)+brut;if(S.depuis<attente)return;S.depuis=0;S.sale=max(0,S.sale-1);if(typeof pace==='object')pace.last=0;voir()
  if(S.t>1.5){if(S.rythme>42){if(S.pas<110)S.pas+=16;else if(S.fin>.62)S.fin-=.06;S.rythme=30;S.aise=0}else if(S.rythme<19&&S.pas>30&&++S.aise>45){S.pas-=16;S.aise=0}}
 }
 let leger9=0;Z.suites.push(n=>{if(R.software||n!=='ouvre'&&n!=='ferme'||typeof pace!=='object')return;const o=n==='ouvre',f=o?max(finesse,pace.steps[1]):pace.steps[pace.level];if(f!==finesse){finesse=f;resize()}if(o){leger9=pace.leger;pace.leger=0}else pace.leger=leger9;pace.last=0})
 {const f0=frame;frame=function(now){if(!Z.actif)return f0(now);requestAnimationFrame(frame);try{Z.image(now);finir14()}catch(e){console.error('peintre',e);Z.fermer(true)}}}
 Z.saisir=()=>{const S=Z.actif;if(!S)return null;const f=Z.formats[S.format],k=min(1,(R.capabilities.maxTextureSize||4096)/2048,S.fin<.8?.8:1),L=Math.round(f.L*k),H=Math.round(f.H*k);monde();const q=photo('grande',L,H,4),n=objectifDe(q,'oeuvre',L,H);q.depthTexture?.dispose?.();q.dispose();delete toiles.grande;return {vue:n,L,H,recette:recette(),format:S.format,maniere:S.maniere}}
}
//@@ chevalet.js
'use strict'
{
 const Z=peintre12,M=manieres12,P=poses12,K=cadres12,dom=typeof document.createElement==='function'&&!!document.body&&typeof document.body.append==='function',bruit=k=>{if(typeof sonMenu==='function')sonMenu(k)}
 Z.signature=()=>({nom:knightName(purse.name),titre:typeof presente==='object'?presente.monTitre():'',blason:book.worn,cape:purse.worn.cape})
 Z.habits=o=>{const b=blasons[o.blason]||blasons[book.worn]||blasons.croix,c=wares.cape.items[o.cape]||wares.cape.items[purse.worn.cape];return {cadre:o.cadre,bandeau:o.bandeau,nom:o.nom||'',titre:o.titre||'',blason:b,cape:c,couleur:0x1c4a92}}
 if(dom&&M.pret){
  const svg=(d,n=32)=>{const s=make('i','ico12p');s.innerHTML='<svg viewBox="0 0 '+n+' '+n+'" aria-hidden="true">'+d+'</svg>';return s},el9=(tag,cls,...k)=>{const e=make(tag,cls);e.append(...k.filter(x=>x!==null&&x!==undefined&&x!==''));return e},bouton=(cls,fn,...k)=>{const b=el9('button',cls,...k);b.type='button';b.onclick=fn;return b},coche=(b,on)=>{b.classList.toggle('on',!!on);b.setAttribute('aria-pressed',String(!!on));return b}
  const dessins={pose:'<circle cx="16" cy="7" r="4.6"/><path d="M16 12v9M16 14l-7 4 2 4M16 14l7-3 1-6M16 21l-5 8M16 21l5 8"/>',visage:'<path d="M7 8q9-6 18 0v8q0 9-9 12-9-3-9-12z"/><path d="M11.500 14.500h2M18.500 14.500h2M12 20q4 3 8 0"/>',cadrage:'<path d="M4 11V4h7M21 4h7v7M28 21v7h-7M11 28H4v-7"/><circle cx="16" cy="13" r="3.600"/><path d="M9.500 24q.5-6 6.500-6t6.500 6"/>',ambiance:'<circle cx="16" cy="16" r="5.500"/><path d="M16 3v4M16 25v4M3 16h4M25 16h4M7 7l3 3M22 22l3 3M25 7l-3 3M10 22l-3 3"/>',maniere:'<path d="M27 4L15 17M12 16l5 5q-2 7-12 7 4-3 3-7 1-4 4-5z"/>',cadre:'<path d="M4 5h24v22H4zM9 10h14v12H9zM4 5l5 5M28 5l-5 5M28 27l-5-5M4 27l5-5"/>',peindre:'<path d="M27 4L15 17M12 16l5 5q-2 7-12 7 4-3 3-7 1-4 4-5z"/>'}
  const O=make('div','');O.id='oeil12';O.hidden=true;O.setAttribute('role','dialog');O.setAttribute('aria-label','L\u2019atelier du peintre')
  const toile=make('div','toile12p'),cadre=make('canvas','cadre12p'),fermer=bouton('fermer12p',()=>{bruit('retour');Z.fermer()},'\u2715'),aide=make('p','aide12p'),palette=make('div','palette12p'),onglets=make('div','onglets12p'),tiroir=make('div','tiroir12p'),peindre=bouton('gold peindre12p',()=>commencer(),svg(dessins.peindre),make('span','','Peindre')),oeuvre=make('div','oeuvre12p'),pinceau=make('i','pinceau12p')
  toile.tabIndex=0;toile.setAttribute('role','img');toile.setAttribute('aria-label','Ton tableau. Les flèches tournent autour de toi, plus et moins t\u2019approchent.');cadre.setAttribute('aria-hidden','true');fermer.setAttribute('aria-label','Fermer');onglets.setAttribute('role','tablist');oeuvre.hidden=true;pinceau.hidden=true;pinceau.setAttribute('aria-hidden','true')
  pinceau.innerHTML='<svg viewBox="0 0 60 150"><path d="M30 2q9 10 6 52l-1 20h-10l-1-20Q21 12 30 2z" fill="#7a3f1c" stroke="#2b1408" stroke-width="2"/><path d="M24 74h12l2 24H22z" fill="#d9a441" stroke="#5c360c" stroke-width="2"/><path d="M22 98h16q5 22-8 48-13-26-8-48z" fill="#3a2418" stroke="#1a0c06" stroke-width="2"/></svg>'
  palette.append(onglets,tiroir,peindre);O.append(toile,cadre,pinceau,aide,fermer,palette,oeuvre);document.body.append(O)
  for(const n of ['pointerdown','pointermove','pointerup','pointercancel','click','dblclick','wheel','touchstart','touchmove'])O.addEventListener(n,e=>e.stopPropagation(),{passive:n!=='wheel'})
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
  let tab='pose',genre='debout',suivis=[];const pages={pose:'Pose',visage:'Visage',cadrage:'Cadrage',ambiance:'Ambiance',maniere:'Manière',cadre:'Cadre'}
  const groupe=(titre,cls,...k)=>el9('section','groupe12p '+cls,make('h3','',titre),el9('div','rang12p',...k)),puces=(titre,cle,L,cls='')=>{const S=Z.actif;return groupe(titre,cls,...Object.entries(L).map(([k,v])=>coche(bouton('puce12p',()=>{if(Z.changer(cle,k)===false)return bruit('refus');bruit('choix');montrer()},v.nom||v),S[cle]===k)))}
  const reglette=(titre,lire,ecrire,{min:m=0,max:n=1,pas=.05}={})=>{const r=make('input','');r.type='range';r.min=m;r.max=n;r.step=pas;r.value=lire();suivis.push([r,lire]);r.setAttribute('aria-label',titre);r.oninput=()=>{ecrire(+r.value);if(Z.actif)Z.actif.sale=8};r.onchange=()=>bruit('reglage');return el9('label','reglette12p',make('span','',titre),r)}
  const contenus={
   pose(S){const ami=Z.ami(),qui=Z.proche(),L=Object.entries(P.liste).filter(([k,D])=>D.genre===genre&&(!D.ami||ami&&!a.ride)&&(!D.duo||qui&&!a.ride)),grille=el9('div','poses12p',...L.map(([k,D])=>{const c=make('canvas','');c.width=c.height=112;dessiner(c,k);const b=coche(bouton('pose12p',()=>{if(Z.changer('pose',k)===false)return bruit('refus');bruit('choix');montrer()},c,make('span','',D.nom)),S.pose===k);b.dataset.pose=k;return b}))
    const arme=a.outfit==='armure'&&purse.worn.arme!=='hands',monte=purse.worn.monture&&purse.worn.monture!=='pied'&&S.lieu==='ville'
    return [el9('div','rang12p genres12p',...P.genres.map(([k,n])=>coche(bouton('puce12p',()=>{genre=k;bruit('survol');montrer()},n),genre===k))),grille,genre==='deux'?make('p','note12p',qui?'Avec '+qui+(ami?', ou avec ton compagnon.':'.'):ami?'Personne d\u2019autre dans les parages.':'Personne dans les parages. Approche-toi de quelqu\u2019un.'):null,
     reglette('Le tourner',()=>S.cap||0,v=>Z.changer('cap',v),{min:-3.1,max:3.1,pas:.05}),
     arme?groupe('Ses armes','',...['Rangées','En main','Avec l\u2019écu'].map((n,i)=>coche(bouton('puce12p',()=>{Z.changer('arme',i);bruit('choix');montrer()},n),S.arme===i))):null,
     monte?groupe('Sa monture','',coche(bouton('puce12p',()=>{Z.changer('monte',false);bruit('choix');montrer()},'À pied'),!a.ride),coche(bouton('puce12p',()=>{Z.changer('monte',true);bruit('choix');montrer()},'En selle'),!!a.ride)):null]},
   visage(S){return [puces('Il regarde','regard',Z.regards),a.outfit==='armure'?puces('Son heaume','casque',Z.casques):null,puces('Son humeur','mine',Z.mines),S.casque==='mis'?make('p','note12p','Ôte-lui son heaume pour voir sa mine.'):null]},
   cadrage(S){const loin=S.lieu==='salle'?9:16,pres=1.15,k=Math.log(loin/pres);return [groupe('Le plan','',...Object.entries(Z.plans).map(([k,v])=>bouton('puce12p',()=>{Z.changer('plan',k);bruit('choix')},v.nom))),
    reglette('Tourner autour',()=>angleDiff(S.but.h,S.h0),v=>{S.but.h=S.h0+v},{min:-3.14,max:3.14,pas:.02}),reglette('Monter',()=>S.but.p,v=>{S.but.p=v},{min:-.5,max:1.3,pas:.02}),reglette('S\u2019approcher',()=>1-Math.log(max(pres,S.but.d)/pres)/k,v=>{S.but.d=pres*Math.exp((1-v)*k)},{pas:.01}),
    puces('La toile','format',Z.formats),bouton('puce12p autre12p',()=>{Object.assign(S.but,{h:S.h0,p:.06,x:0,y:Z.plans.pied.y,d:Z.plans.pied.d*(a.ride?1.25:1)});S.sale=9;bruit('choix')},'Se remettre en face')]},
   ambiance(S){return [S.lieu==='salle'?null:puces('L\u2019heure','heure',Z.heures),puces('La lampe','lampe',Z.lampes),S.lampe!=='telle'?reglette('Tourner la lampe',()=>S.tour,v=>{S.tour=v},{min:-1,max:1}):null,reglette('Flou du fond',()=>S.flou,v=>{S.flou=v}),
    groupe('Dans l\u2019air','',...Object.entries(Z.airs).map(([k,n])=>coche(bouton('puce12p',()=>{Z.changer('air',k);bruit('choix');montrer()},n),S.air.includes(k)))),reglette('Brume',()=>S.brume,v=>{S.brume=v}),reglette('Vent dans la cape',()=>S.vent,v=>{S.vent=v}),puces('Autour de lui','vie',{fige:'Tout s\u2019arrête',ralenti:'La vie, au ralenti'})]},
   maniere(S){const m=M.liste[S.maniere];return [el9('div','manieres12p',...Object.entries(M.liste).map(([k,v])=>{const b=coche(bouton('maniere12p '+k,()=>{Z.changer('maniere',k);bruit('choix');montrer()},make('i',''),make('strong','',v.nom),make('small','',v.mot)),S.maniere===k);return b})),...m.r.map(([k,n,d])=>reglette(n,()=>S.reglages[S.maniere+'.'+k]??d,v=>{S.reglages[S.maniere+'.'+k]=v})),S.maniere==='nette'?null:bouton('puce12p autre12p',()=>{S.graine=1+Math.floor(Math.random()*90);S.sale=8;bruit('choix')},'D\u2019autres coups de pinceau')]},
   cadre(S){return [puces('Le cadre','cadre',K.liste,'cadres12p'),puces('Le bandeau','bandeau',K.bandeaux),make('p','note12p','Ton nom, ton titre et ton emblème signent le tableau.')]}}
  function montrer(garde=true){
   const S=Z.actif;if(!S)return;const y=garde?tiroir.scrollTop:0,vise=document.activeElement,cle=vise?.dataset?.pose||vise?.textContent,dedans=!!vise&&!!tiroir.contains?.(vise);
   onglets.replaceChildren(...Object.entries(pages).map(([k,n])=>{const b=bouton('onglet12p'+(k===tab?' on':''),()=>{tab=k;bruit('survol');montrer(false);onglets.querySelector('.on')?.scrollIntoView?.({inline:'center',block:'nearest'})},svg(dessins[k]),make('span','',n));b.setAttribute('role','tab');b.setAttribute('aria-selected',String(k===tab));return b}))
   tiroir.dataset.page=tab;suivis=[];tiroir.replaceChildren(...contenus[tab](S).filter(Boolean));tiroir.scrollTop=y;if(dedans&&cle){const b=[...tiroir.querySelectorAll('button')].find(b=>(b.dataset.pose||b.textContent)===cle);b?.focus({preventScroll:true})}placer()
  }
  Z.montrer=montrer
  let place=null,cleCadre='';Z.placeDe=()=>place
  function placer(){
   const S=Z.actif;if(!S)return;const W=innerWidth,H=innerHeight,cote=W>H*1.02&&W>=620;O.classList.toggle('cote12p',cote);const p=S.oeuvre?{left:W,top:H}:palette.getBoundingClientRect(),R9={x:0,y:0,l:cote?p.left:W,h:cote?H:p.top},
    r=Z.formats[S.format].r,m=K.marge(S.cadre),pad=min(R9.l,R9.h)*.045+6,haut=cote?pad:max(pad,8),bas=S.bandeau==='ruban'?.030:0,h=min((R9.l-2*pad)/(r+2*m*min(r,1)),(R9.h-haut-pad)/(1+2*m*min(r,1)+bas)),l=h*r,w=m*min(l,h)
   const x=Math.round(R9.x+(R9.l-l)/2),y=Math.round(R9.y+haut+(R9.h-haut-pad-h-2*w-bas*h)/2+w);for(const [k,v] of [['--milieux12p',x+l/2],['--milieuy12p',y+h/2],['--large12p',min(240,l*.6)]])$('#veil').style?.setProperty?.(k,Math.round(v)+'px');
   {const g=(fermer.getBoundingClientRect?.().right||64)+10,d=R9.x+R9.l-10;let c=R9.x+R9.l/2,l9=2*min(c-g,d-c);if(l9<260){c=(g+d)/2;l9=d-g}aide.style.left=c+'px';aide.style.maxWidth=min(400,l9)+'px'}
   place={x,y,l:Math.round(l),h:Math.round(h),dehors:{x:x-w,y:y-w,l:l+2*w,h:h+2*w}};S.sale=max(S.sale,3)
   Object.assign(toile.style,{left:R9.x+'px',top:R9.y+'px',width:R9.l+'px',height:R9.h+'px'});encadrer()
  }
  function encadrer(){
   const S=Z.actif;if(!S||!place)return;const f=Z.formats[S.format],n=620,L=f.r<1?n:Math.round(n*f.r),H=f.r<1?Math.round(n/f.r):n,pose=pret=>{
    if(!Z.actif||S!==Z.actif||!place)return;const {l,h}=place,k=min(2,devicePixelRatio||1),w=K.marge(S.cadre)*min(l,h),bas=Math.round(min(l,h)*.10);cadre.width=Math.round((l+2*w)*k);cadre.height=Math.round((h+2*w+bas)*k);Object.assign(cadre.style,{left:place.x-w+'px',top:place.y-w+'px',width:l+2*w+'px',height:h+2*w+bas+'px'});const g=cadre.getContext('2d');g.imageSmoothingQuality='high'
    if(K.liste[S.cadre].m){const c=pret?K.moulure(S.cadre,L,H):null;if(c)g.drawImage(c,0,0,(l+2*w)*k,(h+2*w)*k);else K.ebauche(g,S.cadre,l*k,h*k,w*k)}if(!S.oeuvre)K.habiller(g,{x:w*k,y:w*k,l:l*k,h:h*k},Z.habits({...Z.signature(),cadre:S.cadre,bandeau:S.bandeau}),w*k)}
   const cle=[S.cadre,S.format,S.bandeau,place.x,place.y,place.l,place.h,!!S.oeuvre].join();if(cle===cleCadre)return;cleCadre=cle;pose(K.prete(S.cadre,L,H));if(K.liste[S.cadre].m)K.douce(S.cadre,L,H).then(()=>{if(cleCadre===cle)pose(true)})
  }
  globalThis.addEventListener?.('resize',()=>{if(Z.actif){cleCadre='';placer()}});document.fonts?.ready?.then(()=>{cleCadre='';if(Z.actif)encadrer()})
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
  const cacherAide=()=>{if(aide.classList.contains('vu'))return;aide.classList.add('vu')}
  const durees={nette:1.3,huile:3.2,aquarelle:3.0,gravure:2.8,enluminure:3.8};let grand=null
  function commencer(){
   const S=Z.actif;if(!S||S.oeuvre)return;enableAudio?.();const o=Z.saisir();if(!o)return;S.oeuvre={...o,t:0,T:durees[o.maniere]||2.4,...Z.signature(),cadre:S.cadre,bandeau:S.bandeau,lieu:roomNow?roomNow.name:roam.active?placeName():'L\u2019arène',quand:Date.now()};O.classList.add('peint12p');S.glisse={de:{...place},t:0};cleCadre='';placer();enChemin(S,0);pinceau.hidden=o.maniere==='nette';tone(523,784,.22,'triangle',.05);cacherAide()
   if(K.liste[S.cadre].m)K.douce(S.cadre,o.L,o.H);signal('portrait',{maniere:o.maniere,lieu:S.lieu,pose:S.pose})
  }
  const enChemin=(S,d)=>{const g=S.glisse;if(!g)return place;g.t+=S.oeuvre?.t>=S.oeuvre?.T?9:d;const k=ease(clamp(g.t/.75)),q=place,w=q.x-q.dehors.x,l=mix(g.de.l,q.l,k),s=l/q.l,x=mix(g.de.x,q.x,k),y=mix(g.de.y,q.y,k);if(k>=1){S.glisse=null;cadre.style.transform='';return q}
   cadre.style.transform=`translate(${(x-w*s-q.x+w).toFixed(2)}px,${(y-w*s-q.y+w).toFixed(2)}px) scale(${s.toFixed(5)})`;return {x,y,l,h:q.h*s,dehors:{x:x-w*s,y:y-w*s,l:l+2*w*s,h:(q.h+2*w)*s}}}
  const finirVite=()=>{const o=Z.actif?.oeuvre;if(o&&!o.fini&&o.t>.35)o.t=max(o.t,o.T*.97)}
  let rayure=0;function couvrir(S,d){
   const o=S.oeuvre;if(o.fini)return;o.t+=d;const u=min(1,o.t/o.T),k=u<.98?mix(u,ease(u),.35):1,W=innerWidth,H=innerHeight,pr=R.getPixelRatio(),q=enChemin(S,d);S.depuis=(S.depuis||0)+d*1000;if(S.depuis<(o.maniere==='nette'||S.glisse?0:S.pas)&&u<1)return;S.depuis=0
   const a9=R.autoClear;R.autoClear=false;R.setRenderTarget(null);R.setViewport(0,0,W,H);M.ambiance(o.vue.texture,q,W,H);R.setViewport(q.x,H-q.y-q.h,q.l,q.h);R.setScissor(q.x,H-q.y-q.h,q.l,q.h);R.setScissorTest(true);try{M.peindre(o.vue.texture,o.recette,null,{L:Math.round(place.l*pr),H:Math.round(place.h*pr),h0:Math.round(place.h*pr),vite:true,avance:k})}finally{R.setScissorTest(false);R.setViewport(0,0,W,H);R.setScissor(0,0,W,H);R.autoClear=a9}
   if(!pinceau.hidden){const w=o.t*(o.maniere==='gravure'?9:6.5),y=o.maniere==='gravure'?k:.5+.42*sin(w*.31)*(1-k*.3),x=.5+.40*sin(w);pinceau.style.transform=`translate(${q.x+q.l*x-15}px,${q.y+q.h*y-q.h*.02}px) rotate(${28+14*cos(w)}deg)`;pinceau.style.setProperty('--h',q.h*.24+'px');if((rayure-=d)<0){rayure=.085+.05*Math.random();if(o.maniere==='gravure')foley(3600,2500,.07,.035);else foley(o.maniere==='huile'?1500:2300,o.maniere==='huile'?520:1100,.13,.045)}}
   if(u>=1){o.fini=true;pinceau.hidden=true;finir(S,o)}
  }
  Z.lire=(rt,L,H)=>{const b=new Uint8Array(L*H*4);R.readRenderTargetPixels(rt,0,0,L,H,b);const c=make('canvas');c.width=L;c.height=H;const g=c.getContext('2d'),d=g.createImageData(L,H),l=L*4;for(let y=0;y<H;y++)d.data.set(b.subarray((H-1-y)*l,(H-y)*l),y*l);for(let i=3;i<d.data.length;i+=4)d.data[i]=255;g.putImageData(d,0,0);return c}
  Z.tirer=(texture,recette,L,H)=>{const f=Z.toileNette('finale',L,H),a9=R.autoClear;M.peindre(texture,recette,f,{L,H,h0:H});const c=Z.lire(f,L,H);R.autoClear=a9;return c}
  async function finir(S,o){
   const c=Z.tirer(o.vue.texture,o.recette,o.L,o.H);if(K.liste[o.cadre].m)await K.douce(o.cadre,o.L,o.H);if(Z.actif!==S||S.oeuvre!==o)return
   const fini=K.composer(c,o.L,o.H,Z.habits(o)),blob=await new Promise(f=>fini.toBlob?fini.toBlob(f,'image/jpeg',.93):f(null));if(Z.actif!==S||S.oeuvre!==o)return;o.blob=blob;o.toile=fini;let range=null;try{range=await oeuvres12.ajouter(o)}catch(e){console.error('album',e)}if(Z.actif!==S||S.oeuvre!==o)return;o.range=range
   for(const [f,q] of [[523,0],[659,90],[784,180],[1047,290]])later(()=>tone(f,f*1.002,.5,'triangle',.05),q);exposer(o)
  }
  Z.fichiers=null;Z.guetteurs=new Set();const dire=()=>{for(const f of Z.guetteurs)f()}
  if(typeof globalThis.claude?.use==='function')Promise.resolve().then(()=>globalThis.claude.use('downloads')).then(d=>{if(typeof d?.save==='function'){Z.fichiers=d;dire()}}).catch(()=>{})
  Z.nomFichier=o=>'heaumes-'+(String(o.nom||'chevalier').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^A-Za-z0-9]+/g,' ').trim().toLowerCase().replace(/ /g,'-').slice(0,40)||'chevalier')+'-'+({nette:'image'}[o.maniere]||o.maniere||'tableau')+'.jpg'
  Z.consigne=()=>Z.fichiers?'':'Pour l\u2019avoir dans tes photos : laisse le doigt dessus, puis « Enregistrer ».'
  Z.enregistrer=async o=>{
   const d=Z.fichiers;if(!d||!o.blob)return Z.consigne();try{await d.save({filename:Z.nomFichier(o),data:o.blob});return 'C\u2019est gardé dans ton appareil.'}
   catch(e){const c=e?.code;if(c==='declined')return 'D\u2019accord, rien n\u2019est parti. Il reste dans ton album.';if(c==='rate_limited')return 'Un instant : une demande est déjà ouverte. Recommence dans un moment.';if(c==='too_large'||c==='bad_request')return 'Cette image n\u2019a pas pu partir. Laisse le doigt dessus, puis « Enregistrer ».';Z.fichiers=null;dire();return Z.consigne()}}
  Z.exposition=(o,actes)=>{const im=make('img','');im.alt='Ton tableau'+(o.nom?' : '+o.nom:'');im.decoding='async';if(grand)URL.revokeObjectURL?.(grand);grand=null;im.src=o.blob?grand=URL.createObjectURL(o.blob):o.toile.toDataURL('image/jpeg',.92);im.draggable=true;const mot=make('p','consigne12p',Z.consigne());mot.setAttribute('role','status');const e=el9('div','vitrine12p',el9('div','cimaise12p',im),mot,el9('div','actes12p',...actes));e.mot=mot;return e}
  const etats=q=>!q||q.refus?'L\u2019album n\u2019a pas pu le garder.':q.plein?'Ton album est plein : choisis le tableau dont il prendra la place.':q.visite?'Il entrera dans ton album à la fin de la visite.':q.abri||carnet.etat==='en ligne'?'Il est dans ton album.':'Il est dans ton album, mais cet appareil n\u2019a plus de place : il s\u2019effacera avec le jeu. Garde-le ailleurs.'
  function exposer(o){
   const S=Z.actif,q=o.range,la=q&&(q.i>=0||q.id),actes=e=>{const garder=Z.fichiers?bouton('',async()=>{bruit('choix');garder.disabled=true;const m=await Z.enregistrer(o);garder.disabled=false;e.mot.textContent=m},'Garder sur mon appareil'):null,jeter=la?bouton('ote12p',()=>{if(!jeter.sur){jeter.sur=true;jeter.textContent='Oui, le jeter';jeter.classList.add('sur');bruit('refus');return}bruit('retour');if(q.i>=0)oeuvres12.retirer(q.i);else oeuvres12.renoncer(q.id);reprendre()},'Jeter'):null
     return [bouton('',()=>{bruit('choix');reprendre()},'Une autre'),garder,q?.i>=0&&partie.courante!=='visite'?bouton('',()=>{bruit('destination');Z.fermer();galerie12.accrocher(q.i)},'L\u2019accrocher chez moi'):q?.plein?bouton('',()=>{bruit('ouvre');Z.fermer();galerie12.placer(q.id)},'Lui faire une place'):null,jeter,bouton('gold',()=>{bruit('retour');Z.fermer()},'C\u2019est fini')].filter(Boolean)}
   const e=Z.exposition(o,[]),ligne=e.lastChild,remplir=()=>{if(!e.isConnected||Z.actif!==S){Z.guetteurs.delete(remplir);return}ligne.replaceChildren(...actes(e));if(!e.mot.textContent||!Z.fichiers)e.mot.textContent=Z.consigne();else if(Z.fichiers&&e.mot.textContent.startsWith('Pour l\u2019avoir'))e.mot.textContent=''}
   e.prepend(make('p','titre12p',etats(q)));oeuvre.replaceChildren(e);oeuvre.hidden=false;O.classList.add('expose12p');Z.guetteurs.add(remplir);remplir();ligne.querySelector('.gold')?.focus?.({preventScroll:true})
  }
  function reprendre(){const S=Z.actif;if(!S)return;S.oeuvre=S.glisse=null;cadre.style.transform='';S.graine=1+Math.floor(Math.random()*90);S.sale=9;oeuvre.hidden=true;oeuvre.replaceChildren();pinceau.hidden=true;O.classList.remove('peint12p','expose12p');cleCadre='';montrer()}
  Z.suites.push((quoi,S,d)=>{
   if(quoi==='ouvre'){tab='pose';genre=P.liste[S.pose]?.genre||'debout';O.hidden=false;O.classList.remove('peint12p','expose12p');oeuvre.hidden=true;cleCadre='';const n=keep.get('aide12',0);aide.textContent=globalThis.matchMedia?.('(pointer:coarse)').matches?'Un doigt pour tourner, deux pour t\u2019approcher.':'Glisse pour tourner autour de toi, la molette pour t\u2019approcher, Maj pour déplacer.';aide.classList.toggle('vu',n>=3);if(n<3)keep.set('aide12',n+1);montrer(false);later(()=>aide.classList.add('vu'),7000)}
   else if(quoi==='ferme'){O.hidden=true;cadre.style.transform='';doigts.clear();place=null;oeuvre.replaceChildren();O.classList.remove('peint12p','expose12p');if(grand){URL.revokeObjectURL?.(grand);grand=null}}
   else if(quoi==='image'){baton(d);if(S.oeuvre){couvrir(S,d);return}if(!M.chaud&&S.t>.8&&!(S.pasM=(S.pasM||0)+1&3)){M.suite??=M.preparer();try{M.suite.next()}catch(e){M.chaud=true}}
    if(tab==='cadrage'&&S.sale>0)for(const [r,lire] of suivis)if(r!==document.activeElement)r.value=lire()}})
  const rond=bouton('peindre9',()=>{bruit('ouvre');Z.ouvrir()},svg(dessins.peindre));rond.id='peindreButton';rond.setAttribute('aria-label','Peindre');rond.title='Peindre';$('#cityTools')?.append(rond)
  const apresDuel=bouton('',()=>{bruit('ouvre');Z.ouvrir({pose:ended9&&!ended9.win&&!ended9.draw?'boude':'victoire'})},'Peindre');apresDuel.id='peindreFin';$('#finish .row')?.insertBefore?.(apresDuel,$('#again'))
 }
}
//@@ galerie.js
'use strict'
const galerie12={honneur:null,cases:new Map(),n:0,texture:null,matiere:null,vu:-1,attend:''}
{
 const A=galerie12,O=oeuvres12,dom=typeof document.createElement==='function'&&!!document.body&&typeof document.body.append==='function',nn=i=>String(i).padStart(2,'0'),mien=k=>typeof k==='string'&&k.startsWith('oeuvre12_'),riche=!R.software&&manieres12.pret&&dom&&typeof Image==='function',plusTard=(f,ms)=>typeof setTimeout==='function'?setTimeout(f,ms):0
 const cles=i=>Object.keys(O.tailles).map(t9=>'oeuvre12_'+t9+'_'+nn(i)),oublier=i=>{for(const k of cles(i)){boites9.delete(k);teignable9?.delete?.(k);etude29.places.delete(k);photos.delete('meuble:'+k)}}
 for(let i=0;i<O.max;i++)for(const k of cles(i)){const G=nidGoods[k],t9=k[9];if(!G)continue;Object.defineProperty(G,'size',{get:()=>[O.large(i,t9),.12],configurable:true})}
 const COTE=2048;let suite=0
 const preparer=()=>{
  if(!riche)return;const L=O.auMur();if(!L.length){for(const i of A.cases.keys()){delete peints9['oeuvre12-'+i];oublier(i)}A.cases.clear();return}
  const n=L.length<=4?2:L.length<=9?3:L.length<=16?4:5;if(n!==A.n){A.n=n;for(const i of A.cases.keys())delete peints9['oeuvre12-'+i];A.cases.clear()}
  for(const [i,c] of [...A.cases])if(!L.includes(i)||c.id!==O.de(i)?.id){A.cases.delete(i);delete peints9['oeuvre12-'+i];oublier(i)}
  const c=COTE/n,pris=new Set([...A.cases.values()].map(q=>q.p));for(const i of L)if(!A.cases.has(i)){let p=0;while(pris.has(p))p++;pris.add(p);const e=O.de(i),[w,h]=O.dimensions(e,c-16),x=(p%n)*c+8,y=Math.floor(p/n)*c+8;A.cases.set(i,{p,id:e.id,x,y,w,h,fait:false});peints9['oeuvre12-'+i]=[x,y,w,h];oublier(i)}
  if(!A.toile){A.toile=make('canvas');A.toile.width=A.toile.height=COTE;const g=A.toile.getContext('2d');g.fillStyle='#8d7a5e';g.fillRect(0,0,COTE,COTE);const t=A.texture=new T.CanvasTexture(A.toile);t.colorSpace=T.SRGBColorSpace;t.generateMipmaps=true;t.minFilter=T.LinearMipmapLinearFilter;t.anisotropy=min(8,R.capabilities.getMaxAnisotropy());A.u={...interieur.u,uTableaux:{value:t},uPretes:{value:new T.Vector3(1,0,0)}};A.matiere=matiereInterieure(A.u)}
  peindre()
 }
 const peindre=()=>{const moi=++suite,pas=async()=>{for(const [i,c] of A.cases){if(moi!==suite)return;if(c.fait)continue;c.fait=true;const k=await O.peindre(i,max(c.w,c.h));if(moi!==suite){c.fait=false;return}if(k&&A.cases.get(i)===c){const g=A.toile.getContext('2d');g.drawImage(k,c.x-6,c.y-6,c.w+12,c.h+12);g.drawImage(k,c.x,c.y,c.w,c.h);A.texture.needsUpdate=true;R.invalidate?.()}await new Promise(f=>plusTard(f,70))}};pas().catch(e=>console.error('galerie',e))}
 A.prete=()=>[...A.cases.values()].every(c=>c.fait)
 listeners.push((n,e)=>{if(n==='draw'&&A.texture){const ici=!!roomNow;if(ici)A.la=true;else if(A.la){A.la=false;A.texture.dispose()}}
  if(n==='oeuvres'&&riche){for(const [i,c] of [...A.cases])if(e?.i===i||!O.de(i)||c.id!==O.de(i).id)oublier(i);clearTimeout(A.tard);A.tard=plusTard(()=>{if(roomNow&&roomNow===nidR&&!A.occupe)nidBuild()},300)}})
 const habiller=g=>g.traverse(m=>{if(m.isMesh&&A.matiere&&m.material===interieur.matiere)m.material=A.matiere})
 const poserHonneur=()=>{
  if(A.honneur){const g=A.honneur;town.remove(g);g.traverse(m=>m.geometry?.dispose());A.honneur=null;if(home.hung)home.hung=home.hung.filter(q=>q!==g)}const i=O.expo.h,e=i>=0?O.de(i):null;if(!e||!builtTown||!home.foyer)return
  const r=O.ratio(e),[w,h]=r<1?[.70,.70/r]:r>1?[1.04,1.04/r]:[.80,.80],q=large9(O.cadre3(e)),g=group(town,home.x+home.foyer.x,1.668+q+h/2,home.z+home.d/2-.845),M=metier9();g.rotation.x=.135;O.forme(M,i,w,h,{cordon:0});M.build(g);g.userData={q:home.k,face:[0,1],honneur12:true};habiller(g);(home.hung??=[]).push(g);A.honneur=g;g.visible=roomNow===home;R.invalidate?.()
 }
 {const b0=nidBuild;nidBuild=function(){A.occupe=true;try{preparer();b0();for(const g of nidMeshes)if(mien(g.userData.nid?.k))habiller(g);if(nidR===home)poserHonneur()}finally{A.occupe=false}}}
 {const s0=stagePhoto;stagePhoto=(k,cle)=>{const r=s0(k,cle);if(k==='meuble'&&mien(cle)&&riche)later(()=>vignette(cle),40);return r}}
 const vignette=async cle=>{const c=photos.get('meuble:'+cle),i=+cle.slice(-2);if(!c?.getContext)return;const k=await O.encadree(i,170);if(!k)return;const g=c.getContext('2d'),q=min(190/k.width,190/k.height);g.clearRect(0,0,c.width,c.height);g.imageSmoothingQuality='high';g.drawImage(k,(c.width-k.width*q)/2,(c.height-k.height*q)/2,k.width*q,k.height*q)}
 const ouEst=i=>{const L=[];if(O.expo.h===i)L.push('h');for(const P of nidTous())for(const o of P||[])if(mien(o.k)&&+o.k.slice(-2)===i&&!L.includes(o.k[9]))L.push(o.k[9]);return L};A.ouEst=ouEst
 const ouvrir=()=>{const k=$('#kit');if(k&&!$('#menu').open)k.click();accueil.vue='tableaux';accueil.redire()}
 A.placer=id=>{A.vu=-1;A.attend=id||'';ouvrir()}
 A.accrocher=(i,ou)=>{
  if(!ou){A.vu=i;A.attend='';ouvrir();return true}
  if(!O.liste[i]||partie.courante==='visite')return false
  const chezMoi=roomNow&&(roomNow===nidR)&&!pastime&&(ou!=='h'||roomNow===home),poser=()=>{
   if(ou==='h'){O.honorer(i);const w=toWorld(home.x+1.5,home.z+home.d/2-3.1);Object.assign(a,{x:w.x,z:w.z,h:gateAngle+PI-.35});here=toTown(a.x,a.z);yaw=gateAngle-.30;pitch=.02;zoom=5.2;for(const l of a.legs){l.px=null;l.swing=null}say('Au-dessus de ta cheminée',2.4);tone(523,784,.3,'triangle',.06);return}
   const k='oeuvre12_'+ou+'_'+nn(i);nid.stock[k]=(nid.stock[k]||0)+1;const q=nidTake(k);if(q){nidStart(q);say('Fais-le glisser le long du mur',2.6)}else nidSave()}
  if(chezMoi){oldPause=false;if($('#menu').open)$('#menu').close();later(poser,60)}
  else if(roam.active&&(roomNow===home||etages.ouvert.includes(roomNow?.k))&&ou==='h'){oldPause=false;$('#menu').close();veil(()=>{etages.aller('logis');poser()})}
  else accueil.partir(()=>{const d=doors.find(o=>o.id==='logis');accueil.surPlace(d.x,d.z,atan2(-d.x,-(d.z-67))+PI);accueil.entrer('logis');later(poser,80)})
  return true}
 A.decrocher=i=>{let n=0;if(O.expo.h===i){O.honorer(-1);n++}for(const P of nidTous())for(let j=(P||[]).length-1;j>=0;j--)if(mien(P[j].k)&&+P[j].k.slice(-2)===i){P.splice(j,1);n++}for(const k of cles(i))if(nid.stock[k]){delete nid.stock[k];n++}if(n){nidSave();if(roomNow&&roomNow===nidR)nidBuild()}return n}
 if(typeof visite==='object')visite.etapes.push(()=>{
  if(!visite.soi)return [];const n=O.auMur().length;if(!n)return [];const d=u=>ease(clamp(u)),L=[]
  if(O.expo.h>=0&&O.de(O.expo.h)&&home.foyer){const x=home.x+home.foyer.x,z=home.z+home.d/2;L.push({titre:'Son portrait',sous:'Au-dessus de la cheminée',t:5.2,lieu:{salle:'logis',coin:true},oeil:u=>[x-mix(1.7,.5,d(u)),mix(1.55,1.95,d(u)),z-mix(4.4,2.7,d(u))],but:()=>[x,2.12,z-.7]})}
  const P=(nid.pose||[]).filter(o=>mien(o.k)&&O.de(+o.k.slice(-2))).sort((p,q)=>q.k[9].localeCompare(p.k[9]))[0];if(P){const nx=-sin(P.h),nz=-cos(P.h),X=home.x+P.x,W=home.z+P.z,tx=nz,tz=-nx;L.push({titre:'Peint par Maître Lucas',sous:n>1?n+' tableaux au mur':'Un tableau au mur',t:4.8,lieu:{salle:'logis',coin:true},oeil:u=>{const q=mix(3.2,2.0,d(u)),s=mix(.9,-.15,d(u));return [clamp(X+nx*q+tx*s,home.x-home.w/2+.4,home.x+home.w/2-.4),P.y,clamp(W+nz*q+tz*s,home.z-home.d/2+.4,home.z+home.d/2-.4)]},but:()=>[X,P.y,W]})}
  return L})
 if(dom&&riche&&typeof accueil==='object'){
  let ote=-1,choix=-1,grand=null,dit='';const mois=['janvier','février','mars','avril','mai','juin','juillet','août','septembre','octobre','novembre','décembre'],date=q=>{if(!q)return '';const d=new Date(q);return d.getDate()+' '+mois[d.getMonth()]},K=cadres12
  const revenir=o=>{A.vu=-1;ote=-1;dit='';o.bruit('retour');accueil.redire()}
  let montree='';const montrer=async(i,cadre)=>{const e=O.liste[i],cle=e.id+e.c+e.b;if(montree!==cle)A.blob=null;const c=await O.encadree(i,e.f==='paysage'?1200:1100);if(A.vu!==i||!cadre.isConnected)return;if(!c){cadre.replaceChildren(make('p','note12p','Cette image n\u2019est pas revenue sur cet appareil.'));return}
   c.toBlob(b=>{if(A.vu!==i||!cadre.isConnected||!b)return;if(grand)URL.revokeObjectURL(grand);const im=make('img','');im.alt='Ton tableau';im.src=grand=URL.createObjectURL(b);A.blob=b;montree=cle;cadre.replaceChildren(im);cadre.classList.add('la12p')},'image/jpeg',.92)}
  const offrir=(o,i)=>{if(typeof offerts12!=='object')return null;const {el2,bouton,bruit,rayon,coche}=o,e=O.liste[i],L=offerts12.connus().slice(0,12),q=e.o&&personne(e.o);if(q&&!L.includes(e.o))L[min(L.length,11)]=e.o;return rayon('L\u2019offrir','',...L.map(id=>coche(bouton('puce',()=>{const deja=e.o===id;bruit(offerts12.offrir(i,deja?'':id)?deja?'choix':'destination':'refus');accueil.redire()},personne(id).name),e.o===id)),make('p','note12p',q?offerts12.recu(e.o)?'Ta copie est au mur, chez '+q.name+'.':'Une copie attend '+q.name+'. Passe lui dire bonjour.':L.length?'Maître Lucas en peindra une copie : celui-ci reste à toi.':roam.active?'Parle d\u2019abord à quelqu\u2019un, en ville.':'En ville, tu pourras le donner à ceux que tu connais.'))}
  const seul=(o,i)=>{
   const {el2,bouton,bruit,rayon,coche}=o,e=O.liste[i],L=ouEst(i),cadre=el2('div','tableau12p'),puce=(on,fn,nom)=>coche(bouton('puce',fn,nom),on);cadre.append(make('i','attend12p'));if(grand&&montree){const im=make('img','');im.alt='Ton tableau';im.src=grand;cadre.replaceChildren(im);cadre.classList.add('la12p')}montrer(i,cadre).catch(e=>console.error('galerie',e))
   const regle=(k,v)=>()=>{O.changer(i,{[k]:v});bruit('choix');accueil.redire()},garder=peintre12.fichiers?bouton('puce',async()=>{bruit('choix');if(!A.blob)return;dit=await peintre12.enregistrer({blob:A.blob,nom:e.n,maniere:e.m});accueil.redire()},'Garder sur mon appareil'):null
   const fiche=el2('div','fiche12p',el2('p','plaque12p',make('strong','',manieres12.liste[e.m].nom),make('span','',[e.l,date(e.q)].filter(Boolean).join(' · '))),
    O.abri(i)?null:make('p','note12p alerte12p','Cet appareil n\u2019a plus de place : cette image s\u2019effacera avec le jeu. Garde-la ailleurs, ou jettes-en une autre.'),
    rayon('L\u2019accrocher chez toi','',puce(L.includes('h'),()=>{bruit('destination');A.accrocher(i,'h')},'Sur la cheminée'),...Object.entries(O.tailles).map(([k,t9])=>puce(L.includes(k),()=>{bruit('destination');A.accrocher(i,k)},t9.nom)),L.length?bouton('puce ote12p',()=>{A.decrocher(i);bruit('choix');accueil.redire()},'Le décrocher'):null),
    rayon('Son cadre','',...Object.entries(K.liste).map(([k,q])=>puce(e.c===k,regle('c',k),q.nom))),rayon('Son bandeau','',...Object.entries(K.bandeaux).map(([k,q])=>puce(e.b===k,regle('b',k),q.nom))),
    rayon('Le garder ailleurs','',garder,make('p','note12p',dit||(garder?'Une belle image de lui, dans son cadre.':peintre12.consigne()))),
    offrir(o,i),
    rayon('Le jeter','',bouton('puce ote12p'+(ote===i?' sur':''),()=>{if(ote!==i){ote=i;bruit('refus');accueil.redire();return}O.retirer(i);revenir(o)},ote===i?'Oui, le jeter pour de bon':'Le jeter'),ote===i?make('p','note12p',L.length?'Il quittera aussi tes murs.':'On ne pourra pas le reprendre.'):null))
   return el2('div','galerie12p seul12p',cadre,fiche)}
  const mur=o=>{
   const {el2,bouton,bruit}=o,visite9=partie.courante==='visite',n=O.nombre(),page9=el2('div','galerie12p'),attend=!visite9&&O.attente.length&&n>=O.max?O.attente.find(([e])=>e.id===A.attend)||O.attente[0]:null,peu=visite9?[]:O.fragiles()
   page9.append(make('p','note12p',visite9?'Tu es en visite : ton album t\u2019attend chez toi.':attend?'Ton album est plein. Touche le tableau dont le nouveau prendra la place.':n?n+(n>1?' tableaux':' tableau')+' sur '+O.max+'. Touche une toile pour la voir de près.':'Ton mur est nu. Prends la pose : le tableau se peint sous tes yeux.'))
   if(peu.length)page9.append(make('p','note12p alerte12p',peu.length>1?'Cet appareil n\u2019a plus de place : '+peu.length+' tableaux s\u2019effaceront avec le jeu. Garde-les ailleurs, ou jettes-en d\u2019autres.':'Cet appareil n\u2019a plus de place : un tableau s\u2019effacera avec le jeu. Garde-le ailleurs, ou jettes-en un autre.'))
   if(visite9)return page9;const g=el2('div','mur12p');for(let i=0;i<O.max;i++){const q=O.liste[i];if(!q){if(i<max(8,Math.ceil((n+1)/4)*4)&&i<O.max)g.append(make('div','vide12p',''));continue}
    const b=bouton('oeuvrette12p '+q.f+(choix===i?' choix12p':''),()=>{if(attend){if(choix!==i){choix=i;bruit('choix');accueil.redire();return}O.remplacer(i,attend[0].id);A.attend='';choix=-1;bruit('destination');accueil.redire();return}A.vu=i;ote=-1;dit='';montree='';bruit('ouvre');accueil.redire()});b.setAttribute('aria-label',(attend?'Prendre la place du tableau ':'Tableau ')+(i+1)+(q.l?', '+q.l:''));const s=make('span','');b.append(s,make('small','',choix===i&&attend?'Prendre sa place ?':ouEst(i).length?'Au mur':q.o&&typeof personne==='function'&&personne(q.o)?(typeof offerts12==='object'&&offerts12.recu(q.o)?'Chez ':'Pour ')+personne(q.o).name:q.l||'Tableau '+(i+1)));g.append(b);attente.push([i,s])}
   page9.append(g);avancer();return page9}
  accueil.vues.tableaux={titre:'Tes tableaux',
   corps(o){if(A.vu>=0&&(partie.courante==='visite'||!O.liste[A.vu]))A.vu=-1;return A.vu>=0?seul(o,A.vu):mur(o)},
   pied(o){const {bouton,bruit,el2}=o;if(A.vu>=0)return [bouton('large',()=>revenir(o),'Tous les tableaux')];const peut=peintre12.peut(),b=bouton('gold large',()=>{bruit('destination');oldPause=false;$('#menu').close();later(()=>peintre12.ouvrir(),30)},'Prendre la pose ici');b.disabled=!peut;return peut?[b]:[el2('p','note12p',peintre12.pourquoi())]}}
  const attente=[];let enRoute=false;const avancer=async()=>{if(enRoute)return;enRoute=true;try{while(attente.length){const [i,s]=attente.shift();await new Promise(f=>plusTard(f,16));if(!s.isConnected)continue;const c=await O.encadree(i,260);if(!s.isConnected)continue;if(!c){s.replaceChildren(make('i','perdue12p'));continue}const k=make('canvas');k.width=c.width;k.height=c.height;k.getContext('2d').drawImage(c,0,0);s.replaceChildren(k)}}catch(e){console.error('galerie',e)}finally{enRoute=false}}
  accueil.medailles.push(['tableaux','Tes tableaux']);peintre12.guetteurs?.add(()=>{if(accueil.ouvert&&accueil.vue==='tableaux'&&A.vu>=0)accueil.redire()})
 }
}
//@@ lucas.js
'use strict'
const lucas12={x:-11.5,z:59.5,cap:-2.085,rayon:1.6,modele:null,toile:null,vu:0}
if(typeof auComptoir==='object')auComptoir.lucas='taverne'
{
 const L=lucas12,s=sin(L.cap),c=cos(L.cap),ici=(x,z)=>[L.x+c*x+s*z,L.z-s*x+c*z]
 L.modele={x:ici(0,-5.2)[0],z:ici(0,-5.2)[1],h:L.cap+PI}
 const bleu=0x2c5fc4,taches=[0xd8483c,0xf0b43c,0x3f8f4a,bleu,0xf6f0e2,0x7a3fa0]
 if(typeof outils==='object'){
  outils.palette12=(M,on)=>{on(2);M.at(-HX-.02,HY+.045,-.10,0,()=>{M.lathe(0,0,0,[[0,-.008],[.165,-.008],[.172,0],[.165,.008],[0,.008]],0xb07a45,3,28);M.box(.06,.004,.13,.12,.02,.08,0xb07a45,3,{ry:.4});for(let i=0;i<6;i++){const a=-1.9+i*.62;M.ball(.112*sin(a),.016,-.112*cos(a),.030,.014,.026,taches[i],0,10)}M.ball(.02,.013,.02,.045,.008,.035,0x6f8fd0,0,10)})}
  outils.pinceau12=(M,on)=>{on(3);M.cyl(HX,HY,-.10,.0085,.011,.36,0x8a4a22,3,9,{rx:PI/2-.10});M.cyl(HX,HY+.021,-.300,.013,.012,.05,0xd9a441,0,11,{rx:PI/2-.10});M.ball(HX,HY+.027,-.345,.017,.017,.036,bleu,0,10)}}
 if(typeof metiers==='object')metiers.peint12=(Q,n,T9)=>{
  const u=cadence(T9,6.4),k=ease(clamp((u-.50)/.07))-ease(clamp((u-.62)/.07)),m=ease(clamp((u-.74)/.07))-ease(clamp((u-.95)/.05)),p=1-max(k,m),v=T9*5.4
  mainG(Q,-.20,.80+.01*sin(T9*1.7),-.24);Q.ogx=.14;Q.ogz=.10
  mainD(Q,mix(mix(.14+.085*sin(v*.5)*p,-.10,k),.20,m),mix(mix(1.03+.10*sin(v*.31)+.018*sin(v),.93,k),1.26,m),mix(mix(-.37-.02*sin(v),-.30,k),-.44,m));Q.odx=mix(mix(.25,-.55,k),1.2,m);coudes(Q,.75,-.5,.35)
  Q.urx=mix(-.05,.10,m);Q.ury=.06*p;Q.trx=mix(mix(-.02,-.24,k),.10,m);Q.try=mix(-.05,.10,m);Q.trz=.05+.13*m;Q.clin=max(Q.clin,.55*m);Q.sourcil=.25+.5*m;Q.bouche=.12*p*(.5+.5*sin(v*.23));Q.py=.004*sin(T9*2.1)}
 if(coupes.boucles)coupes.sousberet12=(M,o,c,y)=>{const a_lui=Object.hasOwn(M,'nappe'),n0=M.nappe,H=y+.115;M.nappe=function(f,...r){return n0.call(this,(u,v)=>{const p=f(u,v);if(p[1]>H){p[1]=H+(p[1]-H)*.2;const q=hypot(p[0],p[2]);if(q>.25){p[0]*=.25/q;p[2]*=.25/q}}return p},...r)};try{coupes.boucles(M,o,c,y)}finally{if(a_lui)M.nappe=n0;else delete M.nappe}}
 mises.lucas={taille:[1.05,1.0],port:{urx:-.03,trz:.05,sourcil:.3},spec:{style:coupes.boucles?'sousberet12':'boucles',hair:0x7a4a26,hat:null,beard:'crocs',beardColor:0x6a3e20,top:0xf4ead2,coupe:'sobre',c3:0xf4ead2,sleeves:0xf4ead2,manche:'revers',m2:0xe6d6b4,m3:0xe6d6b4,basque:'plis',b3:0xe6d6b4,low:0x3d4f73,trim:0xe6d6b4,col:'rabat',colC:0xffffff,belly:.03,belt:0x7a4a2c,held:['palette12','pinceau12'],nez:[.040,.038,.052],iris:0x3a6aa0,cils:true,bouche:{biais:1,w:.05}}}
 parures.lucas=(M,os)=>{
  os('tete')
  const neuf=typeof peau19!=='undefined'&&peau19;if(neuf)minois19.beret(M,0x24468c,{av:37,co:31,ar:25,k:.026,cote:62,R:.415,tire:.070,bande:0x18305f,mou:.011})
  else{M.at(-.055,YT+.200,.015,0,()=>{matiere5(M,'feutre',4);M.nappe((u,v)=>{const h=u*tau,r=courbe7([[0,.262],[.22,.385],[.48,.372],[.78,.21],[1,0]])(v),y=courbe7([[0,-.045],[.2,.0],[.45,.055],[.78,.098],[1,.104]])(v)-.030*max(0,-sin(h))*(1-v);return [r*sin(h),y,-r*cos(h),.88+.12*v]},M.fin?36:14,M.fin?9:5,0x24468c,0,{tour:true,sens:-1,pole2:[0,1,0]});M.coupe();M.cyl(.0,.118,0,.010,.014,.042,0x24468c,9,6)},{rz:.27});M.lathe(0,YT+.128,0,[[.262,-.012],[.282,-.002],[.284,.026],[.268,.036]],0x18305f,9,16,{rz:.05});for(const f of [-1,1])M.ball(f*.176,YT-.052,-.232,.024,.021,.019,bleu,0,7)}
  if(M.fin){const P=neuf?[minois19.sur(124,17,.040),minois19.sur(88,15,.050),minois19.sur(56,13,.074)]:[[.262,YT+.075,.10],[.292,YT+.060,-.06],[.300,YT+.052,-.20]],[p,q]=[P[1],P[2]],e=V(q[0]-p[0],q[1]-p[1],q[2]-p[2]).normalize(),L=(k,r)=>[q[0]+e.x*k,q[1]+e.y*k,q[2]+e.z*k];tube5(M,P,()=>.0075,0x8a4a22,3,6);M.strand([L(-.004),L(.026)],()=>.0095,0xd9a441,0,7);M.strand([L(.024),L(.042),L(.066)],u=>.0105*(1-.8*u*u),0xf0b43c,0,7)}
  os('buste');M.lathe(0,0,0,[[.108,.985],[.158,1.005],[.150,1.062],[.098,1.082]],0xc23b2e,9,14,{sz:.93});M.ball(.03,1.0,-.165,.032,.030,.024,0xc23b2e,9,7);M.sheet([[.02,1.0,-.175],[.075,.90,-.205],[.015,.87,-.205]],0xc23b2e,9);M.sheet([[.03,1.0,-.172],[.0,.89,-.208],[-.045,.91,-.205]],0xa8302a,9)
  if(M.fin){const r=dice(23);for(let i=0;i<13;i++){const x=r(-.15,.15),y=r(.62,.92),k=r(.010,.024);M.ball(x,y,-.176-.030*cos(x*9)-.004,k*1.2,k,.006,taches[i%6],0,5)}}}
 lodge({id:'lucas',name:'Maître Lucas',job:'peintre',at:[L.x,L.z],turn:L.cap,do:'peint12',spec:{skin:skins[1],hair:hairs[1],style:'court',beard:'moustache',top:0xf4ead2,low:0x3d4f73,hat:'beret',hatColor:0x24468c,scarf:0xc23b2e,laugh:true},lines:['Ne bouge plus ! \u2026 Trop tard, tu as bougé.','J\u2019ai du bleu dans la moustache ? C\u2019est du ciel. Il en reste toujours un peu.','Un chevalier, un cadre, et plus personne ne t\u2019oublie.']})
 works.push(()=>{
  const g=L.coin=group(town,L.x,0,L.z),M=new Mason();g.rotation.y=L.cap;g.userData.q='coeur';const b=0xa9713f,b2=0x7a4a2c
  const E=[-.34,-.94,.42]
  M.at(E[0],0,E[1],E[2],()=>{
   for(const f of [-1,1])M.strand([[f*.42,0,.12],[f*.22,.95,-.02],[f*.05,1.94,-.15]],()=>.021,b,3,10);M.strand([[0,0,-.62],[0,1.0,-.33],[0,1.86,-.15]],()=>.018,b2,3,9);M.box(0,.56,.06,.62,.035,.05,b,3);M.box(0,.735,.075,.70,.040,.115,b,3);M.box(0,.755,.128,.70,.022,.016,b2,3);M.box(0,1.90,-.115,.13,.07,.06,b2,3)
   for(let i=0;i<4;i++)M.cyl(-.22+i*.15,.770,.095,.007,.009,.15,[0xc23b2e,0x2c5fc4,0xf0b43c,0x3f8f4a][i],0,8,{rz:PI/2,ry:.1*i})
   M.box(0,1.27,-.062,.80,1.0,.026,0xd9c49a,3,{rx:-.10})})
  M.at(.62,0,-.42,.3,()=>{M.lathe(0,.4775,0,[[0,0],[.182,0],[.197,.012],[.201,.028],[.194,.042],[.18,.047],[0,.045]],b,3,24);for(let i=0;i<3;i++){const h=i*2.1+.4;M.cyl(.13*sin(h),.24,.13*cos(h),.018,.022,.50,b2,3,9,{rx:-.10*cos(h),rz:.10*sin(h)})}
   for(const [x,z,q,k] of [[-.08,-.05,0xd8483c,1],[.07,-.08,bleu,1.1],[.02,.08,0xf0b43c,.9],[-.10,.07,0x3f8f4a,.8]]){M.lathe(x,.522,z,[[.040*k,0],[.048*k,.02],[.046*k,.085*k],[.050*k,.092*k],[.044*k,.094*k],[.042*k,.080*k]],0xe8dcc2,0,18);M.disc(x,.522+.080*k,z,.043*k,q,0,18);M.strand([[x+.046*k*sin(k*9),.522+.088*k,z+.046*k*cos(k*9)],[x+.052*k*sin(k*9),.522+.070*k,z+.052*k*cos(k*9)],[x+.050*k*sin(k*9),.522+.030*k,z+.050*k*cos(k*9)]],u=>.009*k*(1-.55*u),q,0,7)}
   M.lathe(.12,.522,.06,[[.034,0],[.042,.02],[.036,.12],[.042,.135],[.036,.136],[.031,.118],[0,.112]],0x9a6a3c,0,16);for(let i=0;i<4;i++)M.cyl(.12+.02*cos(i*1.7),.72,.06+.02*sin(i*1.7),.005,.007,.22,[b,b2,0xc23b2e,0x24468c][i],0,7,{rx:.12*cos(i*2.1),rz:.14*sin(i*2.1)})})
  M.at(.98,0,.28,-.4,()=>{M.box(0,.16,0,.52,.30,.34,b,11);for(const y of [.05,.27])M.box(0,y,-.176,.54,.035,.012,b2,3);M.box(0,.309,0,.45,.006,.27,0x24150c,0);for(const f of [-1,1]){M.box(f*.243,.316,0,.034,.020,.34,b2,3);M.box(0,.316,f*.153,.452,.020,.034,b2,3)}for(let i=0;i<5;i++)M.lathe(-.17+i*.085,.24+.03*(i%2),.02*(i%3),[[.030,0],[.030,.52],[.0245,.521],[.0225,.40],[.016,.40],[.0145,.515],[.010,.515],[.009,.40],[0,.40]],[0xf3e6c8,0xe6d2a4,0xf6eed8,0xead9b4,0xf3e6c8][i],9,14,{rx:[.05,-.06,.04,-.05,.03][i],rz:[.10,.04,-.02,-.05,-.11][i]})})
  const petite=(x,z,ry,w,h,C)=>M.at(x,0,z,ry,()=>M.at(0,h/2+.05,0,0,()=>{M.box(0,0,0,w,h,.02,0xf6ecd4,0);M.box(0,h*.22,-.012,w*.92,h*.46,.006,C[0],0);M.box(0,-h*.24,-.012,w*.92,h*.42,.006,C[1],0);M.ball(w*.20,h*.24,-.015,w*.09,w*.09,.005,C[2],0,8);for(let i=0;i<5;i++)M.ball(-w*.34+i*w*.15,-h*.03+.02*(i%2),-.017,w*.08,h*.09,.006,C[3],0,6);for(const s of [-1,1]){M.box(s*w*.5,0,-.006,.030,h+.05,.036,0xe0a03c,0);M.box(0,s*h*.5,-.006,w+.05,.030,.036,0xe0a03c,0)}},{rx:.20}))
  petite(-1.02,.10,.75,.40,.32,[0x8fc0ea,0x6fa04a,0xffe08a,0x3f7a44]);petite(-.86,.52,1.0,.30,.38,[0xf0a878,0x2f5f8f,0xffd070,0x24468c])
  M.at(.52,0,.62,0,()=>{M.lathe(0,0,0,[[.21,0],[.205,.05],[.07,.085],[.045,.13]],0x8a8478,2,24);M.lathe(0,0,0,[[.030,.08],[.027,1.2],[.037,1.25],[.037,1.31],[.026,1.36],[.021,2.42]],b2,3,13)
   const n=10,R1=1.30,rim=u=>{const h=u*tau;return [R1*sin(h),2.05+.032*cos(h*n/2)**2,R1*cos(h)]},teintes=[0x2f5f9f,0xf8efd8];craft.auvent(M,(u,v)=>{const e=rim(u);return [e[0]*v,mix(2.50,e[1],v)+.085*sin(PI*v),e[2]*v]},{lanes:n,bas:4,colors:teintes,drop:.17,bombe:.046,etroit:.8,r:.06,sway:(u,v)=>.02*v*v})
   for(let i=0;i<n;i++){const e=rim(i/n);craft.rope(M,[0,2.27,0],[e[0]*.97,e[1]-.035,e[2]*.97],-.03,.011,b2,2)}M.ball(0,2.56,0,.042,.055,.042,0xe0a03c,0,13)},{rz:.07,rx:-.05})
  const r=dice(9);for(let i=0;i<12;i++){const a=r(0,tau),d=r(.35,1.2);M.disc(d*sin(a)-.2,.011+.0006*i,d*cos(a)-.45,r(.018,.055),taches[i%6],0,13)}
  M.build(g)
  if(typeof document.createElement==='function'&&!R.software){
   const k=make('canvas');k.width=192;k.height=240;const q=k.getContext('2d');if(q?.fillRect){esquisse(q);const t9=new T.CanvasTexture(k);t9.colorSpace=T.SRGBColorSpace;const G=new T.PlaneGeometry(.76,.95),m=L.toile=new T.Mesh(G,new T.MeshLambertMaterial({map:t9})),e=new T.Object3D();e.position.set(E[0],0,E[1]);e.rotation.y=E[2];e.updateMatrix();const h=new T.Object3D();h.position.set(0,1.27,-.047);h.rotation.x=-.10;h.updateMatrix();m.applyMatrix4(h.matrix.premultiply(e.matrix));m.receiveShadow=true;g.add(m);L.dessin=k;L.texture=t9}}
  const o=(x,z,r9)=>{const [X,Z]=ici(x,z);post(X,Z,r9)};o(E[0],E[1]-.10,.40);o(.62,-.42,.24);o(1.0,.28,.32);o(-.95,.30,.26);auvents.push({x:ici(.52,.62)[0],z:ici(.52,.62)[1],c:1,s:0,w:1.2,d:1.2,y0:1.9,y1:2.7})
 })
 function esquisse(q){
  const W=192,H=240,f=(c,...p)=>{q.fillStyle=c;q.beginPath();p.forEach(([x,y],i)=>i?q.lineTo(x,y):q.moveTo(x,y));q.fill()};q.fillStyle='#f3e8cf';q.fillRect(0,0,W,H);const r=dice(5);for(let i=0;i<70;i++){q.fillStyle=['#8fbfe6','#a8cdea','#cfe2ee','#7fb2e0'][i%4];q.fillRect(r(-10,W),r(4,120),r(18,46),r(5,11))}
  f('#d9c49a',[24,150],[24,84],[50,84],[50,150]);f('#3f6aa8',[20,86],[37,44],[54,86]);f('#e2cda2',[66,158],[66,96],[150,96],[150,158]);f('#4a76b4',[60,98],[78,72],[138,72],[156,98]);f('#c8553d',[150,152],[150,108],[184,108],[184,152]);f('#8f3a2a',[146,110],[167,84],[188,110]);for(let i=0;i<5;i++)f('#4a3a30',[74+i*15,112],[80+i*15,112],[80+i*15,128],[74+i*15,128])
  for(let i=0;i<60;i++){q.fillStyle=['#d8b684','#c9a06a','#e6cda0','#b98d5a'][i%4];q.fillRect(r(-10,W),r(156,H),r(16,40),r(4,9))}f('#8fa7b8',[52,206],[62,190],[132,190],[142,206],[130,218],[64,218]);f('#cfe6f2',[62,200],[132,200],[126,192],[68,192]);f('#e8eef2',[92,194],[96,164],[100,164],[104,194])}
 let montre='';const accorder=async()=>{if(!L.dessin||partie.courante==='visite'||!manieres12.pret)return;let i=-1,q=0;oeuvres12.liste.forEach((e,j)=>{if(e&&e.q>q){q=e.q;i=j}});const e=i>=0?oeuvres12.liste[i]:null,cle=e?e.id:'';if(cle===montre)return;montre=cle;const g=L.dessin.getContext('2d');if(!e){esquisse(g);L.texture.needsUpdate=true;return}const k=await oeuvres12.peindre(i,320);if(!k||montre!==cle)return;const r=max(192/k.width,240/k.height);g.fillStyle='#f3e8cf';g.fillRect(0,0,192,240);g.drawImage(k,(192-k.width*r)/2,(240-k.height*r)/2,k.width*r,k.height*r);L.texture.needsUpdate=true;R.invalidate?.()}
 listeners.push((n,e)=>{if(n==='oeuvres'&&roam.active||n==='town'&&e.open)later(()=>accorder().catch(()=>{}),n==='town'?2600:500)})
 const jour=()=>{const h=new Date().getHours();return h<6||h>21?'nuit':h<10?'matin':h>17?'soir':'jour'},mots={
  bienvenue:'Ne bouge plus ! \u2026 Trop tard, tu as bougé. Je suis Lucas. Maître Lucas, les jours de grand bleu. Approche : je peins les chevaliers, et je ne fais pas payer. Le bleu est cher, mais les chevaliers sont rares.',
  jour:['Cette lumière ! Elle ne durera pas. Toi non plus, si tu gigotes. Une image de ce moment ?','J\u2019ai du bleu dans la moustache ? C\u2019est du ciel. Il en reste toujours un peu.','Au théâtre du visage, le heaume est un rideau. Lève-le, pour voir.','Le roi voulait un portrait flatteur. J\u2019ai peint son cheval. Il était ravi. Le cheval aussi.','Tiens-toi comme si personne ne te regardait. Moi, je te regarde.','Un tableau, c\u2019est un duel : on avance, on recule, et il ne faut jamais frapper deux fois au même endroit.','Ton compagnon pose mieux que toi. Ne lui dis pas.'],
  matin:['Le matin, tout est à l\u2019eau. Même l\u2019huile. Une image de ce moment ?','Regarde les toits : du rose, et personne n\u2019est levé pour le voir. Sauf toi, moi et le boulanger.'],
  soir:['L\u2019heure dorée ! Vite, mets-toi là. Même un âne aurait l\u2019air d\u2019un prince.','Le soir allonge les ombres et raccourcit les discours. Ton portrait ?'],
  nuit:['La nuit, je peins au bruit. C\u2019est pour ça que mes hiboux sont si ressemblants.','Une bougie, un visage, le noir autour : il ne faut rien de plus.'],
  neige:['La neige : du blanc sur du blanc. Mon tableau le moins cher. Mets-toi devant, qu\u2019on voie quelque chose.','J\u2019ai les doigts gelés. Mes traits tremblent. Les critiques vont adorer.'],
  nu:['Ta cheminée est toute nue. Je dis ça, je ne dis rien.','J\u2019ai rêvé d\u2019un mur vide. Je me suis réveillé en sueur. C\u2019était le tien ?'],
  riche:n=>n+' tableaux ! Bientôt, il faudra une maison pour tes murs.',
  fini:['Regarde-moi ça. On dirait toi, en plus calme.','Hm. \u2026 Hm ! Je signe où ? Non : signe, toi.','Voilà. Dans cent ans, un enfant demandera qui c\u2019était.','Je n\u2019ai rien inventé. Un peu le menton. Rien d\u2019autre.'],
  presque:['Tu t\u2019en vas ? Bon. Je finirai de mémoire. J\u2019ai une très mauvaise mémoire.']},tire=L9=>{let i;do i=Math.floor(Math.random()*L9.length);while(L9.length>1&&L9[i]===L.dit);return L.dit=L9[i]}
 let causer=null
 const quoiDire=()=>{
  if(!keep.get('lucas12',0)){keep.set('lucas12',1);return mots.bienvenue}const n=oeuvres12.nombre(),r=Math.random();if(n&&!oeuvres12.auMur().length&&r<.35)return tire(mots.nu);if(n>8&&r<.12)return mots.riche(n)
  if(typeof saisons12==='object'&&saisons12.air?.sol>.4&&r<.55)return tire(mots.neige);const h=jour();return tire(h!=='jour'&&r<.6?mots[h]:mots.jour)}
 const lieuLibre=()=>{const m=L.modele,p=settle({x:m.x,z:m.z},.45);return hypot(p.x-m.x,p.z-m.z)<.9?{...p,h:m.h}:null}
 L.poser=()=>{
  const go=()=>{const m=lieuLibre();if(m){accueil.surPlace(m.x,m.z,m.h);for(const n of folk)if(n.id!=='lucas'&&hypot(n.x-m.x,n.z-m.z)<1.3&&!n.fixe){n.x+=1.8;n.z+=1.2}}if(peintre12.ouvrir({pose:'fiere',voile:true})){const S=peintre12.actif;S.lucas=true;if(m){const h=gateAngle+m.h+PI;Object.assign(S.but,{h,d:3.9,f:40,p:.05,x:0,y:.05});Object.assign(S.cam,S.but);peintre12.changer('pose','fiere')}}};veil(go)}
 const surPlace=(u,v)=>ici(u,-v)
 L.cadrer=()=>{
  if(!speech||!roam.active||roomNow)return null;const X=here.x-L.x,Z=here.z-L.z,ju=X*c-Z*s,jv=-X*s-Z*c,g=clamp(atan2(ju,jv),-1.1,1.1),debout=camera.aspect<.8,D=debout?3.5:2.9,K=[-.34,.94],N9=[sin(.42),-cos(.42)];let mieux=-99,pris=0,toile=0
  for(let i=-26;i<=26;i++){const h=i*.1,C=[D*sin(h),D*cos(h)],e=angleDiff(h,g),w=hypot(C[0]-K[0],C[1]-K[1]),vue=((C[0]-K[0])*N9[0]+(C[1]-K[1])*N9[1])/w,q=clamp((K[0]*C[0]+K[1]*C[1])/D/D),cache=hypot(C[0]*q-K[0],C[1]*q-K[1])<.62&&q>.02;let S=1.35*cos(e)-(abs(e)<.2?.12:0)+.95*max(0,vue)-(cache?2.2:0)
   for(let k=3;k<=9;k++){const [x,z]=surPlace(C[0]*k/9,C[1]*k/9);if(!clearView(x,z,a.floor+1.55,.05)&&hypot(C[0]*k/9-K[0],C[1]*k/9-K[1])>.7){S-=.9;break}}
   const m=clamp((ju*C[0]+jv*C[1])/D/D);if(hypot(C[0]*m-ju,C[1]*m-jv)<.75&&m>.12&&hypot(C[0]-ju,C[1]-jv)>2.05)S-=2;if(S>mieux){mieux=S;pris=h;toile=vue}}
  const haut=debout&&$('#talk').getBoundingClientRect?.().top||innerHeight;const V9=toile>.25&&!debout?[-.15,.36]:[-.03,.10],T9=surPlace(...V9),C9=surPlace(V9[0]+D*sin(pris),V9[1]+D*cos(pris)),p=toWorld(...T9),o=toWorld(...C9);speech.shot={yaw:atan2(o.x-p.x,o.z-p.z),zoom:D,pitch:.05,k:5,libre:true,x:p.x-a.x,z:p.z-a.z,y:debout?.02-2.8*clamp(.55-haut/innerHeight,0,.2):-.02};return {angle:pris,score:mieux,toile}}
 const dire=(texte,options,n)=>{if(n)n.auJoueur=.01;speak('Maître Lucas, peintre',texte,options,n);L.cadrer();if(n&&typeof babil7==='function')babil7(n,texte)}
 let d0=0;listeners.push(q=>{if(q!=='draw'||!roam.active||roomNow||hypot(here.x-L.x,here.z-L.z)>18)return;const d=clamp(t-d0,0,.05);d0=t;for(const n of folk){if(n.id==='lucas'||n.fixe||n.absent||n.hors11)continue;const x=n.x-L.x,z=n.z-L.z,q9=hypot(x,z);if(q9<L.rayon+.55&&q9>.05){const k=min(d*1.1,L.rayon+.55-q9)/q9;n.x+=x*k;n.z+=z*k}}})
 L.parler=n=>{
  const O=[['Mon portrait',()=>{hush();L.poser()}],['Ce moment',()=>{hush();if(peintre12.ouvrir())peintre12.actif.lucas=true}],...(partie.courante!=='visite'&&oeuvres12.nombre()?[['Mes tableaux',()=>{hush();galerie12.placer('')}]]:[]),...(causer?[['On cause ?',()=>causer(n)]]:[]),['Une autre fois',hush]]
  dire(quoiDire(),manieres12.pret&&!R.software?O:[['Une autre fois',hush]],n)}
 if(typeof cadre7==='function'){const c0=cadre7;cadre7=function(n){c0(n);if(n?.id==='lucas')L.cadrer()}}
 {const t0=talk;causer=t0;talk=n=>{if(n?.id==='lucas'){if(n.cause&&typeof finit==='function')finit(n.cause);tone(170,150,.12,'triangle',.05);L.parler(n);return}t0(n)}}
 peintre12.suites?.push((quoi,S)=>{if(quoi==='image'&&S.oeuvre?.range)S.peintAvecLui=S.oeuvre.range.i;if(quoi!=='ferme'||!S.lucas)return;const i=S.peintAvecLui,n=folk.find(n=>n.id==='lucas');later(()=>{if(!roam.active||roomNow||speech||pastime||sheet||$('#menu').open||!n||hypot(n.x-here.x,n.z-here.z)>9)return;dire(tire(i===undefined?mots.presque:mots.fini),i>=0&&partie.courante!=='visite'?[['L\u2019accrocher chez moi',()=>{hush();galerie12.accrocher(i)}],['Merci, Maître',hush]]:[['À bientôt',hush]],n)},500)})
}
if(typeof textes7==='object'){
conges7.lucas=['Le soleil tourne. Je tourne avec.','File, tu me fais de l\u2019ombre. \u2026 Non, reste. \u2026 Non, file.','J\u2019ai un ciel qui sèche.']
cadeaux7.lucas=['Un coquillage plein de bleu','C\u2019est le fond du pot. Il y a juste assez de ciel dedans, si tu le fais petit. Garde-le pour un jour gris.']
voix7.lucas=[215,1.15]
textes7.lucas=`
* [neuf] Tourne la tête. L\u2019autre côté. \u2026 Bonjour, pardon. Je commence toujours par la lumière.
* [compagnon] {compagnon} tient la pose mieux que toi. Ne le prends pas mal.
* [cheval] Descends ou reste, mais décide-toi : un cheval, c\u2019est deux fois plus de bleu.
* [gagne] Une victoire ? Ne souris pas si fort, je n\u2019ai plus de blanc.
* [perdu] Une bosse ? Parfait. Une bosse, ça prend très bien la lumière.
* [matin] Le matin, tout le monde a un beau profil. À midi, c\u2019est fini.
* [soir] Encore une heure de doré. Après, je ne réponds plus des visages.
* [nuit] À la lanterne, tout le monde a l\u2019air important. Même mon tabouret.
* [n2] {nom} ! J\u2019ai gardé un fond de bleu. Pour ton heaume, pas pour ma moustache.
* On cause ? Bien. Mais ne bouge pas en causant.
* Je mélange, je mélange. Un jour, je peindrai avec.
* Ce béret ? Il est grand, oui. Il fait de l\u2019ombre à mes idées. Elles poussent mieux.
~ basile Les oiseaux de Basile m\u2019ont pris deux pinceaux. Leur nid est superbe, remarque.
~ aubin Aubin annonce mes tableaux avant que je les finisse. Je cours après sa trompette.
~ odile Odile veut que je peigne des rayures droites. Sur un drap qui bouge ! Je l\u2019admire beaucoup.
= Le bleu
? Pourquoi le bleu est-il si cher ?
Il vient d\u2019une pierre, la pierre d\u2019une montagne, et la montagne de très loin. Moi, je viens de l\u2019auberge.
> Alors garde-le pour le ciel. #doux + | Le ciel en a déjà. Un heaume, lui, n\u2019en reçoit qu\u2019une fois.
> Peins en gris, c\u2019est moins cher. #dur | J\u2019ai essayé tout un hiver. Les gens me demandaient ce que j\u2019avais perdu.
! Son bleu vient d\u2019une pierre, au bout d\u2019une très longue route.
? Et ta moustache, alors ?
Je me penche, elle trempe. En deux ans, j\u2019ai perdu un ciel entier, comme ça.
> Tu pourrais la couper. #direct | Couper la\u2026 ? Assieds-toi. Non, toi, ça va. C\u2019est moi qui dois m\u2019asseoir.
> Elle te va bien, en bleu. + | C\u2019est la première fois qu\u2019on me le dit sans rire. \u2026 Tu ris un peu, là.
? [n2] Il t\u2019en reste beaucoup ?
Un fond de pot. Je le garde pour le jour où tu verras quelque chose qui en vaut la peine.
> Je vais chercher ce jour-là. #patient + | Prends ton temps. J\u2019ai mis un bouchon.
> Et si on l\u2019ouvrait maintenant ? #curieux | *Il ouvre le pot, puis le referme.* Voilà. Tu as vu. Je ne peux pas faire mieux.
= Le portrait du roi
? Le roi t\u2019a vraiment commandé un portrait ?
Commandé, oui. Il a payé le cheval. C\u2019était juste : c\u2019est le cheval qui était sur la toile.
> Et depuis, tu ne fais plus payer ? #curieux + | Depuis, je choisis qui je peins. Ça ne coûte rien, et ça vaut très cher.
> Tu aurais dû flatter le roi. #ruse | J\u2019ai essayé. Le pinceau n\u2019a pas voulu. C\u2019est du poil d\u2019âne, il a son caractère.
! Le roi lui a payé le portrait de son cheval. Depuis, il choisit qui il peint.
? De quoi vis-tu, alors ?
De soupe. Ondine m\u2019en garde un bol, et je repeins l\u2019enseigne de l\u2019auberge.
> Elle est belle, cette enseigne. + | Elle grossit chaque hiver. Au printemps, il faudra élargir la rue.
> Et quand elle sera finie ? #direct | *Il pose son pinceau.* On ne dit pas ça à un peintre qui a faim.
= Bien poser
? Comment fait-on pour bien poser ?
On fait semblant de ne pas poser. C\u2019est très difficile. Le mieux, c\u2019est de penser à son dîner.
> Je penserai à mon dernier duel. #direct | Alors je peindrai des dents serrées. C\u2019est vivant, remarque.
> Au pain de Jehanne ? + | Voilà ! Ne bouge plus ! \u2026 Trop tard. Mais c\u2019était ça, exactement.
! Pour bien poser, il faut penser à son dîner.
? Et si je garde mon heaume ?
Alors je peins le reflet. Dans un beau heaume, il y a toute la place, et moi dedans, tout petit, avec mon béret.
> Tu te peins dans mon casque ? #curieux + | Chut. Personne n\u2019a jamais regardé d\u2019assez près. Toi, maintenant, tu regarderas.
> Je préfère qu\u2019on me voie, moi. | Alors ôte-le. Un visage, ça ne se loue pas, ça se prête.
? [compagnon] Et {compagnon}, ça pose, un compagnon ?
Mieux que personne : ça ne sait pas que ça pose. Je commence par lui, et je t\u2019ajoute après.
> C\u2019est vexant. | Oui. Mais c\u2019est ressemblant.
> Fais-le plus grand que moi. + | Avec plaisir. Je vais manquer de toile, pas d\u2019idées.
= La toile retournée [n1]
? Et cette toile-là, tournée contre la caisse ?
Rien. Un portrait. Je ne l\u2019ai pas fini. Elle a bougé.
> Qui ça, elle ? #curieux + | Quelqu\u2019un qui partait. Elle a tourné la tête pour dire au revoir, et moi, je cherchais mon rouge.
> Je ne demande rien. #doux + | Merci. \u2026 C\u2019est le rouge de son écharpe qui me manquait. Juste ce rouge-là.
! Un portrait attend dans son coin, tourné contre la caisse. Il lui manque un rouge.
? Ce rouge, tu l\u2019as trouvé depuis ?
@doux Tu t\u2019en souviens. \u2026 Odile m\u2019en a montré trente et un. C\u2019était le trente-deuxième.
Odile m\u2019en a montré trente et un. C\u2019était le trente-deuxième.
> On le reconnaîtra en le voyant. #patient + | C\u2019est ce que je me dis tous les matins. Ça fait un beau métier, finalement.
> Finis-la avec un autre rouge. #direct | Ce serait quelqu\u2019un d\u2019autre, alors. Il y a déjà beaucoup de monde qui n\u2019est pas elle.
? [n3] Et si elle revenait ?
Je lui dirais : ne bouge plus. Et cette fois, je serais prêt.
> Tu auras ton rouge. #doux + | *Il hoche la tête.* Et toi, tu tiendras la palette. J\u2019ai confiance en toi. Pas en ma moustache.
> Et si elle bouge encore ? | Alors je peindrai le mouvement. J\u2019ai eu le temps d\u2019apprendre.
`
}
//@@ offerts.js
'use strict'
const offerts12={mots:{
 odile:'*Elle regarde la cape avant le visage.* Le tombé est juste. Qui a peint ça ? Je l\u2019embauche.',
 aldric:'Que c\u2019est beau, tout ce\u2026 *il cherche la couleur* \u2026ce relief !',
 garin:'*Il décroche un marteau. Il accroche le tableau. Le marteau reste par terre.* Hm.',
 jehanne:'Ça ne casse pas, ça, au moins. *Elle le pose très haut quand même.*',
 milo:'C\u2019EST TOI ! T\u2019es chez moi ! T\u2019es au mur ! *Il te montre à toi-même.*',
 isaure:'*Elle le tourne vers l\u2019étagère, pour que les heaumes le voient.* Ils disent que le peintre a triché sur les reflets. Ils sont ravis.',
 aubin:'UN PORTR\u2026 *il se reprend* \u2026un portrait. Je l\u2019annoncerai à midi. Tout bas. Enfin, j\u2019essaierai.',
 basile:'*Il le penche vers la cage.* Regarde qui est là. \u2026 Elle a cligné. Deux fois ! C\u2019est immense.',
 garde1:'Un visage. Deux yeux. Conforme. *Elle le met droit. Elle recule. Elle le remet droit.*',
 garde2:'Comme ça, tu montes la garde à ma place. *Il a déjà l\u2019air plus reposé.*',
 perrine:'OH ! *Elle le montre à toute la rue.* C\u2019est à MOI qu\u2019on l\u2019a donné ! À MOI !',
 aubry:'Qu\u2019est-ce que c\u2019est be\u2026 *Il s\u2019endort debout. Il sourit au tableau.*',
 colas:'Au-dessus des poireaux. C\u2019est la meilleure place. Ils poussent mieux quand on les regarde.',
 thibaud:'*Il s\u2019approche tout près. Il renifle la peinture.* Alors, dis-moi. Ça sent comment ?',
 martin:'Je le mets en face d\u2019Orage. *Il réfléchit.* Il aime bien avoir quelqu\u2019un à regarder de travers.',
 mahaut:'Il est magnif\u2026 a\u2026 a\u2026 *Elle éternue. Le tableau a tenu.*',
 florimond:'\u266a Ô portrait, ô beau portr\u2026 \u266a Ça rime déjà ! Avec lui-même !',
 ysee:'Je l\u2019accroche là où je me cogne, d\u2019habitude. Comme ça, je te dirai bonjour.',
 tibere:'« Et l\u2019on mit son portrait au mur, et le mur en fut content. » Voilà. C\u2019est écrit, maintenant.',
 nine:'Je ne dirai à personne que c\u2019est moi qui l\u2019ai. *Elle ouvre déjà la fenêtre.*',
 bertrande:'Enfin quelque chose de sec. *Elle l\u2019accroche loin des seaux.*',
 anselme:'Quelle allure ! On dirait moi. *Il compte sur ses doigts.* Il y a soixante ans. Ou soixante-dix.',
 clarisse:'*Elle mesure le cadre, de chaque côté.* Égal. Je l\u2019accepte. Cela n\u2019influencera pas mes arbitrages.',
 lison:'Moustique veut dormir dessous. *Moustique dort déjà dessus.*',
 guilhem:'Je ne le vendrai jamais ! \u2026 Même si on m\u2019en offre trente. *Il attend. Personne n\u2019offre trente.*',
 pernelle:'*Elle l\u2019accroche. Elle penche la tête. Elle penche le tableau.* Là. Maintenant, il est droit.',
 safiya:'Un visage que l\u2019on connaît, sur un mur que l\u2019on aime. C\u2019est comme ça qu\u2019un pays commence.',
 goulven:'Hmpf. *Il ôte un filet du mur. Il met le tableau à la place.* \u2026 Hmpf.',
 rozenn:'QUELLE ALLURE ! YANN ! VIENS VOIR ! *Au large, un bateau change de cap.*',
 yann:'*Il le tient du bout des doigts, loin de tout.* J\u2019ai peur de respirer dessus. Pardon. Merci.',
 maelle:'Au-dessus de ma couchette ! *Elle le suspend à un bout. Il tangue.* Ah. Là, il est bien.',
 brune:'La garde est un peu basse. \u2026 *Elle l\u2019accroche en face de la porte.* Ça fera réfléchir les élèves.',
 ondine:'Au-dessus du comptoir ! Comme ça, quelqu\u2019un surveille la caisse. *Elle lui sert un verre.*',
 groslouis:'*Il le garde contre lui un long moment. On ne voit plus que le cadre.* \u2026 Je vais le mettre très haut. Là où je ne peux pas le casser.',
 sibylle:'Théophraste, salue. *Le crocodile ne bouge pas.* Il est bouleversé.'},
 vus:{},poses:[]}
{
 const X=offerts12,O=oeuvres12,A=galerie12,riche=!R.software&&manieres12.pret&&typeof document.createElement==='function'&&typeof Image==='function'
 X.vus=(v=>v&&typeof v==='object'?Object.fromEntries(Object.entries(v).filter(([k,s])=>X.mots[k]&&typeof s==='string'&&s.length<20)):{})(keep.get('offerts12',null))
 partie.volet('offerts12',v=>{X.vus=v&&typeof v==='object'?{...v}:{}})
 X.de=id=>partie.courante==='visite'?-1:O.liste.findIndex(e=>e?.o===id)
 X.connus=()=>typeof souvenirs7!=='object'?[]:Object.keys(X.mots).filter(id=>(souvenirs7.g[id]?.n||0)+(souvenirs7.g[id]?.a||0)>0&&personne(id)).sort((p,q)=>(souvenirs7.g[q]?.a||0)-(souvenirs7.g[p]?.a||0))
 X.recu=id=>{const i=X.de(id);return i>=0&&X.vus[id]===O.liste[i].id}
 X.offrir=(i,id)=>{if(id?!X.mots[id]:X.recu(O.liste[i]?.o))return false;if(!O.offrir(i,id))return false;if(id){delete X.vus[id];keep.set('offerts12',X.vus)}return true}
 {const t0=talk;talk=n=>{const i=n?X.de(n.id):-1,e=i>=0?O.liste[i]:null;if(!e||X.vus[n.id]===e.id||typeof dit7!=='function'||typeof service7==='function'&&service7(n))return t0(n)
  X.vus[n.id]=e.id;keep.set('offerts12',X.vus);if(n.cause&&typeof finit==='function')finit(n.cause);n.sourire=2.6;n.hop=.6;if(typeof courrier12==='object')courrier12.aimer?.(n.id,2);tone(392,523,.16,'triangle',.05);dit7(n,X.mots[n.id],[['C\u2019est de bon c\u0153ur',()=>t0(n)],['À bientôt',hush]]);X.accrocheur=n.id}}
 const pans=r=>[[r.w,(s,e)=>[r.x+s,r.z+r.d/2-e],0,[0,1]],[r.d,(s,e)=>[r.x+r.w/2-e,r.z+s],PI/2,[1,0]],[r.d,(s,e)=>[r.x-r.w/2+e,r.z+s],-PI/2,[-1,0]]]
 X.relever=(r,formes)=>{
  const v=V(),K=new T.Matrix4(),A9=new T.Matrix4(),W=r.w/2,D=r.d/2,B=[[],[],[]],note=(k,s0,s1,y0,y1,e0,e1)=>{if(e0<.62&&e1>-.02)B[k].push(s0,s1,y0,y1,e0,e1)};town.updateWorldMatrix?.(true,false);A9.copy(town.matrixWorld).invert()
  for(const m of formes){
   const g=m.geometry,P=g?.attributes?.position;if(!P)continue;m.updateMatrixWorld?.(true);K.multiplyMatrices(A9,m.matrixWorld);const n=P.count,I=g.index,N=I?I.count:n,x=new Float32Array(n),y=new Float32Array(n),z=new Float32Array(n)
   for(let i=0;i<n;i++){v.fromBufferAttribute(P,i).applyMatrix4(K);x[i]=v.x-r.x;y[i]=v.y;z[i]=v.z-r.z}
   for(let i=0;i<N;i+=3){const a9=I?I.getX(i):i,b9=I?I.getX(i+1):i+1,c9=I?I.getX(i+2):i+2,y0=min(y[a9],y[b9],y[c9]),y1=max(y[a9],y[b9],y[c9]);if(y1<.9||y0>3.1)continue
    const x0=min(x[a9],x[b9],x[c9]),x1=max(x[a9],x[b9],x[c9]),z0=min(z[a9],z[b9],z[c9]),z1=max(z[a9],z[b9],z[c9]);note(0,x0,x1,y0,y1,D-z1,D-z0);note(1,z0,z1,y0,y1,W-x1,W-x0);note(2,z0,z1,y0,y1,x0+W,x1+W)}}
  return {r,B:B.map(L=>Float32Array.from(L))}}
 X.mur=({r,B},l,h,pris=[],creux=.17)=>{
  let best=null;const L=pans(r)
  for(const [k,[len]] of L.entries()){
   const F=B[k],n=F.length,gene=[],porte=[];for(let i=0;i<n;i+=6)(F[i+4]<creux-.02&&F[i+5]<=creux?porte:gene).push(i);const touche=(i,a0,a1,b0,b1)=>F[i+1]>a0&&F[i]<a1&&F[i+3]>b0&&F[i+2]<b1
   for(const y of [1.74,1.62,1.88,2.02])for(let s=0;s<=len/2-l/2-.16;s+=.11)for(const q of s?[-s,s]:[0]){
    const base=abs(q)*.22+abs(y-1.74)*1.1+(k?.35:0);if(best&&base>=best.note)continue
    const a0=q-l/2-.05,a1=q+l/2+.05,b0=y-h/2-.05,b1=y+h/2+.05+.16*l;if(pris.some(p=>p.k===k&&p.s+p.l/2>a0&&p.s-p.l/2<a1&&p.y+p.h/2>b0&&p.y-p.h/2<b1)||gene.some(i=>touche(i,a0,a1,b0,b1)))continue
    let relief=0;for(const i of porte)if(F[i+5]>relief&&touche(i,a0,a1,b0,b1))relief=F[i+5];const note=base+relief*2;if(!best||note<best.note)best={k,s:q,y,l,h,relief,note}}}
  if(!best)return null;const [,ou,ry,face]=L[best.k],[x,z]=ou(best.s,best.relief+.004);return {...best,x,z,ry,face}}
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
 const maillesDe=L=>L.flatMap(o=>{const M=[];o.traverse?.(m=>{if(m.isMesh)M.push(m)});return M});
 const ici=()=>{const k=roomNow?.k,chez=k==='chez',gens=!k?[]:chez?foyers[chez7.k]?.gens||[]:typeof auComptoir==='object'?Object.keys(auComptoir).filter(id=>auComptoir[id]===k):[];if(gens.length)try{X.garnir(roomNow,gens,maillesDe(chez?chez7.objets:town.children.filter(o=>o.userData.q===k)))}catch(x){console.error('offerts',x)}return gens}
 listeners.push((n,e)=>{if(n==='room'&&roomNow?.k===e?.k&&e.k!=='chez')ici()
  if(n!=='draw')return;if(toile&&!veiled&&roomNow!==toile.r)rendre()
  if(X.accrocheur&&!speech){const id=X.accrocheur;X.accrocheur='';if(roomNow&&foyerDe(id)===(roomNow.k==='chez'?chez7.k:roomNow.k)){ici();foley(420,260,.10,.05)}}})
 {const b0=batir7;batir7=function(k){const r=b0(k);try{X.garnir(r,foyers[k].gens,maillesDe(chez7.objets))}catch(e){console.error('offerts',e)}return r}
  const d0=defait7;defait7=function(){rendre();return d0()}}
}
//@@ relance.js
'use strict'
const relance13={perdue:false,fois:0,at:0,vu:0}
if(!R.software&&typeof C.addEventListener==='function'&&typeof document.createElement==='function'){
 const Q=relance13,voile=$('#veil');let mot=null
 const dire=(texte,secours)=>{
  mot?.remove();mot=null;if(!texte)return
  mot=document.createElement('div');mot.className='relance13';mot.setAttribute('role','status');const p=document.createElement('p');p.textContent=texte;mot.append(p)
  if(secours){const b=document.createElement('button');b.type='button';b.textContent='Relancer le jeu';b.onclick=()=>{b.disabled=true;location.reload()};mot.append(b)}
  ;($('#menu')?.open?$('#menu'):document.body).append(mot)
 }
 Q.secours=()=>dire('Le décor n\u2019a pas pu revenir. Ta partie est gardée.',true)
 const patience=()=>{
  if(!Q.perdue)return;if(document.hidden)Q.vu=performance.now();else if(performance.now()-max(Q.at,Q.vu)>7e3){dire('L\u2019image s\u2019est arrêtée. Ta partie est gardée.',true);return}
  setTimeout(patience,500)}
 if(typeof partie==='object')partie.communs?.add('noirs31');let noir31=null
 const noter31=e=>{try{const M=R.info?.memory||{},L=keep.get('noirs31',null);noir31={j:Date.now(),la:typeof stage!=='undefined'&&stage?'entree':typeof fatal==='object'&&fatal.S?'finale':typeof roomNow!=='undefined'&&roomNow?'salle '+roomNow.k:roam.active?'ville':'duel',jeu:typeof pastime==='object'&&pastime?.kind||(typeof boules12==='object'&&boules12.on?'boules':''),s:Math.round(performance.now()/1000),n:pace.level,f:M.geometries||0,i:M.textures||0,a:typeof sommeil29==='object'&&sommeil29.arene?.dort?1:0,c:document.hidden?1:0,m:String(e?.statusMessage||'').slice(0,90),r:-1};keep.set('noirs31',[...(Array.isArray(L)?L:[]),noir31].slice(-8))}catch{}}
 const revenu31=()=>{if(!noir31)return;const L=keep.get('noirs31',null),q=Array.isArray(L)&&L.at(-1);if(q&&q.j===noir31.j){q.r=Math.round((Date.now()-q.j)/100)/10;keep.set('noirs31',L)}noir31=null}
 C.addEventListener('webglcontextlost',e=>{Q.perdue=true;noter31(e);Q.fois++;Q.at=Q.vu=performance.now();blurGame();if(coulisses.pret){veiled=true;voile?.classList.add('on');dire('Le décor revient\u2026')}setTimeout(patience,500)})
 const refleter=()=>{if(!miroir.target)return;const v=land.visible,w=town.visible;land.visible=true;town.visible=false;try{reflect(true)}finally{land.visible=v;town.visible=w}}
 C.addEventListener('webglcontextrestored',()=>{
  Q.perdue=false;if(typeof aisance!=='object')return;aisance.oublier?.()
  if(typeof echoes==='object'){echoes.face=-1;echoes.spot=null;if(soils.uniforms)soils.uniforms.uClear.value=0}
  if(typeof rue8==='object')rue8.lieu=''
  if(typeof pace==='object')pace.last=0
  let toiles=false;soute29.repeindre().then(()=>{toiles=true},()=>{toiles=true})
  let grains=false;planches.relire().then(()=>{grains=true},()=>{grains=true})
  if(!coulisses.pret){miroir.face=0;return}
  const de=performance.now();let vus=false;aisance.voile=true;aisance.recense()
  const suite=()=>{
   if(Q.perdue)return
   const tard=performance.now()-de>12e3;if(!tard&&aisance.file.length)try{aisance.tour(36,6e6,2,false)}catch(e){console.error('relance',e)}
   if(!tard&&(!grains||!toiles||soute29.occupee||(aisance.pressants?.()??aisance.file.length))){setTimeout(suite,aisance.attend?16:0);return}
   if(typeof tas14==='object'&&tas14.lots.some(l=>l.manque)){dire('L\u2019image s\u2019est arrêtée. Ta partie est gardée.',true);return}
   if(!vus){vus=true;try{refleter()}catch(e){console.error('relance',e)}setTimeout(suite,20);return}
   aisance.voile=aisance.noir=false;dire('');draw();draw();finir14();revenu31();setTimeout(()=>{if(!Q.perdue){voile?.classList.remove('on');veiled=false}},60)
  }
  setTimeout(suite,30)
 })
}
//@@ reserves.js
'use strict'
const reserves12={liste:{},pris:{coffre:false,vu:0},ms:0}
{
 const R9=reserves12,m=magasin11,G=grenier12,E=m.escalier,mi=(m.d+m.g)/2,file=(E.x0+E.x1)/2-.03,HAUT=1.75,BAS=1.42,cale=60,saut=15
 const lire=v=>{v=v&&typeof v==='object'?v:{};R9.pris={coffre:v.coffre===true,vu:Number.isInteger(v.vu)?clamp(v.vu,0,3):0};for(const k in R9.liste)R9.liste[k].couvercle?.rotation.set(R9.pris.coffre?1.9:0,0,0)},sauver=()=>keep.set('reserves',R9.pris)
 for(const S of [{g:'saline',k:'saline',nom:'La saline',titre:'Le grenier aux filets',x:36.7,w:6,ox:-300,porte:0x7a4a34,pierre:0xcbb18c},{g:'voiles',k:'voilerie',nom:'La voilerie',titre:'Le grenier aux voiles',x:48,w:6.2,ox:-330,porte:0x35566a,pierre:0xc6ad8c}]){
  S.px=S.x+S.w*.13;S.pz=44.2;S.ouv=S.but=0;R9.liste[S.k]=S;const [h0,h1]=G.trappe[S.g]
  const fiche=(k,name,etage,z0,z1,o)=>{const oz=cale+saut*etage,zc=(z0+z1)/2,r=rooms[k]={k,reserve:S,etage,name,ox:S.ox,oz,x:S.ox+mi,z:oz+zc,w:m.g-m.d,d:z1-z0,zoom:7.2,walls:[],hauts:[],murs:{},...o};Object.assign(r,{x0:r.x-r.w/2,x1:r.x+r.w/2,z0:oz+z0,z1:oz+z1,enter:()=>paraitre(r)});r.lights=o.lights.map(([x,y,z,...q])=>[x-mi,y,z-zc,...q]);alentour9.lieux[k]={x:S.px-mi,z:S.pz-zc,h:quayLevel,cap:PI,vif:'quai large front hauts mer'};return r}
  S.bas=fiche(S.k,S.nom,0,m.mur,m.fond,{h:m.haut,lights:[[.92,2.2,2.0,6.5,true],[2.42,2.0,3.4,5]],cotes:{sud:{vides:[[mi-m.demi,mi+m.demi,0,m.naissance+m.fleche]],fenetres:[{u:mi-2.70,y:1.85,w:.8,h:.86}]}}})
  S.haut=fiche('grenier-'+S.k,S.titre,1,G.av,m.fond,{h:4.2,lights:[[1.6,5.1,3.6,9,true],[.78,4.7,.95,6]],cotes:{sud:{vides:[[mi-h1,mi-h0,G.bas,G.haut]]}},rai:[.22,-.60,.77]});S.haut.fen=[[(h0+h1)/2-mi,(G.bas+G.haut)/2,G.av-(G.av+m.fond)/2,0,1,(h1-h0)/2,.90,.6]]
  const {ox}=S;for(const r of [S.bas,S.haut])zones.push({k:r.k,m:9,room:true,name:r.name,x0:ox+m.d+.42,x1:ox+m.g-.42,z0:r.oz+(r.etage?.66:.80),z1:r.oz+m.fond-(r.etage?.36:.42)});zones.push({k:S.k,m:9,room:true,seuil:true,name:S.nom,x0:ox-.66,x1:ox+.66,z0:cale-.4,z1:cale+1.2})
  const pose=oz=>[(x,z,w,d,ry)=>ry===undefined?wall(ox+x,oz+z,w,d,false):meuble(ox+x,oz+z,w,d,ry),(x,z,r)=>post(ox+x,oz+z,r)],[mur,rond]=pose(cale),[mur2,rond2]=pose(cale+saut)
  mur(-.60,(1.66+m.fond)/2,.10,m.fond-1.66);rond(-.60,1.50,.07);mur(-1.47,.847,1.10,.10,-2.18)
  if(S.g==='saline'){mur(1.86,4.62,1.46,.94);rond(2.94,4.74,.32);mur(2.90,2.62,.70,1.82);rond(2.66,1.22,.34);mur(2.98,.70,.50,.50);rond(3.02,3.86,.25);rond(.92,4.86,.27)}
  else{mur(1.95,4.88,1.54,.56);mur(2.88,2.66,.76,2.08);rond(2.12,2.44,.19);rond(2.56,.98,.40);rond(2.98,4.72,.32);mur(.36,4.94,.80,.34)}
  const zg=m.tremie.z0-.09;mur2(-.60,2.92,.10,2.40);rond2(-.62,E.fin+.03,.03);rond2(-.44,E.fin-.06,.03);mur2(-.44,(zg+E.fin-.1)/2,.07,E.fin-.1-zg);mur2((m.d-.44)/2,zg,-.44-m.d,.08)
  if(S.g==='saline'){mur2((G.hamac.x0+G.hamac.x1)/2,G.hamac.z,2.1,.62);mur2(-1.20,.90,1.30,.56);rond2(2.68,.98,.44);mur2(2.55,4.86,1.3,.5);rond2(-.44,.56,.24);rond2(1.98,.46,.18)}
  else{mur2(...G.coffre,.98,.56);mur2(2.72,4.52,.80,.62);mur2(2.80,2.02,.30,2.9);rond2(-.52,.58,.24)}
  doors.push({id:'magasin-'+S.k,name:'Entrer · '+S.nom,x:S.px,z:S.pz+.98,facing:PI,reach:1.45,open:()=>aller(S)},{id:'sortir',name:'Sortir',x:ox+.12,z:cale+.92,facing:0,reach:.80,inside:true,open:()=>sortir(S)},{id:'monter-'+S.k,name:'Monter au grenier',x:ox-1.02,z:cale+1.12,facing:PI,reach:.80,inside:true,open:()=>monter(S)},{id:'descendre-'+S.k,name:'Descendre',x:ox-.10,z:cale+saut+4.74,facing:0,reach:.62,inside:true,open:()=>descendre(S)})
 }
 const L=Object.values(R9.liste),dela=(r,x,z)=>toWorld(r.ox+x,r.oz+z)
 for(const S of L)zones.push({k:'mole',x0:S.px-.70,x1:S.px+.70,z0:S.pz-1.5,z1:45.6,m:0,roof:2.2,sea:true,name:'Môle des Voiliers'})
 {const avant=marches9;marches9=(x,z)=>{for(const S of L){const X=x-S.ox;if(abs(X-mi)<4){const e=z>cale+saut/2+1,Z=z-cale-(e?saut:0);return e?X<-.50&&Z>m.tremie.z0-.05&&Z<E.fin?m.montee(Z):G.sol:X<-.62&&Z>E.z-E.pas?m.montee(Z):.05}}return avant(x,z)}}
 const lot=(S,nom)=>{const V=m.vues[S.g],g0=V.m.geometry,g=new T.BufferGeometry(),[a,b]=V.lots[nom];for(const k in g0.attributes)g.setAttribute(k,g0.attributes[k]);g.setIndex(g0.index);g.setDrawRange(a,b-a);g.boundingSphere=g0.boundingSphere;const o=new T.Mesh(g,V.m.material);o.rotation.y=PI;o.position.set(S.ox+S.px,-quayLevel,cale+S.pz);if(nom==='socle'&&S.g==='saline')for(const c of V.m.children){const k=new T.Mesh(c.geometry,c.material);k.receiveShadow=true;o.add(k)}o.traverse(q=>{q.frustumCulled=false;q.receiveShadow=true;q.userData.scenery=true});return o}
 const face=(o,x,z)=>{o.userData.face=[x,z];return o},faces={nord:[0,1],sud:[0,-1],est:[1,0],ouest:[-1,0]}
 function ouvrir(S){
  if(S.groupe)return;for(const Q of L)if(Q!==S)fermer(Q);const de=heure9(),g=S.groupe=group(town),P=S.P={},monte=(M,o)=>{const k=M.build(o,{cast:false});k.frustumCulled=false;return k}
  g.userData.q=S.k;for(const nom of ['socle','nord','est','ouest','sud','haut']){const o=P[nom]=group(g);if(nom!=='sud')o.add(S.lots?.[nom]??((S.lots??={})[nom]=lot(S,nom)));const M=new Mason();M.at(S.ox,0,cale,0,()=>{if(nom==='sud')devant12(M,S);if(nom==='socle')dalle12(M);if(faces[nom])chaperon12(M,nom,m.mur,m.fond,m.haut)});if(M.n)monte(M,o)}
  alentour9.vitrer?.(S.bas,'sud',P.sud)
  S.bas.walls=Object.entries(faces).map(([k,q])=>face(P[k],...q));S.bas.murs={sud:P.sud};P.haut.userData.plan=[0,-1,0,-(m.haut-.06)];S.bas.hauts=[P.haut];S.bas.jours9=S.haut.jours9=null
  R9.ms=heure9()-de;S.suite=t+.25
 }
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
 function hisser(S,ms=0){
  if(S.Q||!S.groupe)return;S.chantier??=charpenter(S);const de=heure9();while(!S.chantier.next().done)if(ms&&heure9()-de>ms){R9.pire=max(R9.pire||0,heure9()-de);return}S.chantier=null;R9.msHaut=heure9()-de
 }
 function fermer(S){
  if(!S.groupe)return;for(const nom in S.lots)S.lots[nom].removeFromParent();town.remove(S.groupe);S.groupe.traverse(o=>o.geometry?.dispose?.());const y=S.haut.rayon;if(y){town.remove(y);y.geometry.dispose()}Object.assign(S,{groupe:null,P:null,Q:null,chantier:null,suite:0,couvercle:null,hamac:null,chat:null});for(const r of [S.bas,S.haut])Object.assign(r,{walls:[],hauts:[],murs:{},rayon:null});seen=''
 }
 function placer(S,r){
  const h=r.etage,g=S.groupe;g.userData.q=r.k;g.position.z=h*saut;for(const k in S.P)S.P[k].visible=!h||k!=='haut';for(const k in S.Q||{})S.Q[k].visible=!!h;seen=''
 }
 const paraitre=r=>{const S=r.reserve;ouvrir(S);if(r.etage)hisser(S);placer(S,r);here=toTown(a.x,a.z);a.floor=ground(here.x,here.z);if(S.biais){yaw=gateAngle+PI+S.biais;S.biais=0}}
 const cle=S=>'magasin-'+S.k,libreIci=()=>!passe&&!veiled&&!sheet&&!speech&&!pastime
 function entrer(S){if(roomNow||!roam.active)return;hush();closeSheet();S.monture??=a.ride?.kind;if(a.ride)dismount(a);goal=null;S.vient=true;if(vraiJeu)mene([[S.px,S.pz-1.3]],0,null,2.8);enterRoom(S.k)}
 function aller(S){if(vraiJeu&&!libreIci())return;S.monture=a.ride?.kind;if(a.ride)dismount(a);S.appel=2.4;if(vraiJeu)mene([[S.px,S.pz+.80],[S.px,S.pz-.34]],0,()=>entrer(S),3.0);else entrer(S)}
 {const venir=arrive;arrive=r=>{const S=r.reserve;if(!S)return venir(r);garderElan8(gateAngle+PI);S.biais=S.vient?clamp(angleDiff(yaw,gateAngle),-.6,.6):0;S.vient=false;S.tour=null;r.monte=S.monture;S.monture=undefined
  if(r.etage)return {x:S.ox+.20,z:r.oz+4.30};if(vraiJeu)mene([[S.ox,cale+1.62]],PI,null,2.8);return {x:S.ox,z:cale+(vraiJeu?.62:1.5)}}}
 function sortir(S){if(roomNow!==S.bas||vraiJeu&&(passe||veiled))return;if(vraiJeu)mene([[S.ox,cale+.5],[S.ox,cale-.38]],0,null,2.8);leaveRoom()}
 {const rendre=ressort;ressort=r=>{const S=r.reserve;if(!S)return rendre(r);const at=(v,u=0)=>({x:S.px+u,z:S.pz-v}),monte=r.monte,q=pied8(at,monte?-2.9:-2.5,-1.15),p=vraiJeu?at(-.12):q;S.bas.monte=S.haut.monte=null;passe=null;muette=t+1.1;laisser8(cle(S),S.px,S.pz);garderElan8(gateAngle+PI);if(vraiJeu)mene([[S.px,S.pz+.8],[q.x,q.z]],PI,monte?()=>{if(!a.ride)mountUp(a,monte)}:null,3.1);else if(monte)mountUp(a,monte,true);return {x:p.x,z:p.z,h:PI,vue:PI+vueLibre(q.x,q.z,PI)}}}
 function changer(S,haut){
  const r=roomNow,v=haut?S.haut:S.bas;if(S.passage||r!==(haut?S.bas:S.haut))return;S.passage=true;hisser(S);const suite=haut?[[file,4.76],[-.02,4.79],[.20,4.20]]:[[file,1.02],[-.62,.92]]
  if(vraiJeu)mene([[S.ox+file,here.z+(haut?1.4:-1.4)]],0,()=>{},2.1)
  clin9(()=>{S.passage=false;if(roomNow!==r)return;roomNow=v;for(const k of ['sky','back','monte'])v[k]=r[k];const w=toWorld(here.x,here.z+v.oz-r.oz),pal=pals.get(a);if(pal){pal.x+=w.x-a.x;pal.z+=w.z-a.z}a.x=a.prevX=w.x;a.z=a.prevZ=w.z;here=toTown(a.x,a.z);a.floor=ground(here.x,here.z);for(const l of a.legs){l.px=null;l.swing=null}a.cape.reset?.()
   passe=null;kept=null;hudKey='';placer(S,v);garderElan8(gateAngle,true);if(vraiJeu)mene(suite.map(([x,z])=>[v.ox+x,v.oz+z]),0,null,haut?2.5:2.3);say(v.name,1.8);signal('room',{k:v.k})
   const q=angleDiff(gateAngle,yaw);S.tour=haut?{t:0,de:yaw,vers:yaw+(q<-2.4?q+tau:q),pente:pitch,vise:.25}:pitch<.36?{t:0,de:yaw,vers:yaw,pente:pitch,vise:.42}:null})
 }
 function monter(S){if(roomNow!==S.bas||vraiJeu&&!libreIci())return;if(vraiJeu)mene([[S.ox+file+.06,cale+1.06],[S.ox+file,cale+1.62],[S.ox+file,cale+3.7]],PI,()=>{},2.6);else changer(S,true)}
 function descendre(S){if(roomNow!==S.haut||vraiJeu&&!libreIci())return;garderElan8(gateAngle,true);if(vraiJeu)mene([[S.ox-.02,S.haut.oz+4.79],[S.ox+file,S.haut.oz+4.75],[S.ox+file,S.haut.oz+2.2]],0,()=>{},2.6);else changer(S,false)}
 {let entrain=roam.pep;Object.defineProperty(roam,'pep',{configurable:true,enumerable:true,get:()=>{const r=roomNow;return (entrain||1)*(r?.reserve&&!passe&&surMarches(r)?.56:1)},set:v=>{entrain=v}})}
 const surMarches=r=>{const X=here.x-r.ox,Z=here.z-r.oz;return X<-.62&&Z>1.3&&Z<E.fin}
 {const avant=pousse;let vers=0;pousse=d=>{
  avant(d);const r=roomNow,S=r?.reserve;for(const Q of L){if(Q.groupe&&Q!==S&&!veiled)fermer(Q);if(!r)guetter(Q,d);mouvoir(Q,d)}
  if(!r){
   if(!libreIci()||t<muette){vers=0;return}for(const Q of L){const u=here.x-Q.px,v=Q.pz-here.z;if(abs(u)>.95||v<-1.5||v>1.4||quitte8?.id===cle(Q))continue;const va=manche8();if(v>.28)entrer(Q);else if(a.ride&&va.strength>.3&&cos(angleDiff(va.dir-gateAngle,0))>.86){vers+=d;if(vers>.3){vers=0;aller(Q)}}}return}
  if(!S)return;if(!S.Q&&!veiled&&t>S.suite)hisser(S,3)
  if(r.etage&&!R.software&&!pastime&&typeof liveSails==='function'){liveSails(d);liveHoist()}
  if(S.chat){const c=clamp((R9.caline||0)-t),f=1.7+2.2*ease(c);S.souffle=(S.souffle||0)+d*f;S.chat.scale.set(1+.010*sin(S.souffle),1+(.030+.022*c)*sin(S.souffle)+.006*c*sin(t*62),1+.012*sin(S.souffle+.4));S.chat.rotation.y=.16*ease(c)*sin(t*1.3)}
  tourner(S,d);balancer(S,d);if(veiled||S.passage||pastime||sheet||speech)return
  const X=here.x-r.ox,Z=here.z-r.oz,va=manche8(),sens=(x,z)=>va.strength>.3?cos(angleDiff(va.dir-gateAngle,atan2(X-x,Z-z))):-1
  if(!r.etage){
   if(a.floor>HAUT&&X<-.62){changer(S,true);return}
   if(!passe&&Z<.34&&abs(X)<.75){sortir(S);return}
   if(!passe&&Z>.80&&Z<2.3&&X<-.42&&sens(file,Z+1.2)>.6){const w=dela(r,mix(X,file,1-Math.exp(-d*6.5)),Z),q=toTown(w.x,w.z);if(enfonce(q.x,q.z,.40)<.05){a.x=w.x;a.z=w.z;here=q}}}
  else if(a.floor<BAS&&X<-.50)changer(S,false)
  else if(!passe&&Z>4.28&&X<.34&&sens(file,4.75)>.72)descendre(S)}}
 function tourner(S,d){const T9=S.tour;if(!T9)return;if(fingers.size||pastime||speech){S.tour=null;return}T9.t+=d/1.7;const k=ease(min(1,T9.t));yaw=mix(T9.de,T9.vers,k);pitch=mix(T9.pente,T9.vise,k);if(T9.t>=1)S.tour=null}
 listeners.push(name=>{if(name==='round'||name==='town'){for(const S of L){fermer(S);Object.assign(S,{passage:false,tour:null,ouv:0,but:0,appel:0});S.repose?.()}a.siege=0;R9.berce=null;oeilleton(false)}})
 function guetter(S,d){const D=hypot(here.x-S.px,here.z-S.pz-.4);S.appel=max(0,(S.appel||0)-d);const but=S.appel>0||D<(S.but?4.4:3.4)?1:0;if(but!==S.but){S.but=but;S.bruit=0;S.reveil=t+3}}
 const EC=entree11.chaine,EB=entree11.barre,sonne=(S,k)=>{const D=hypot(here.x-S.px,here.z-S.pz);return roomNow||D>11?0:k*(1-D/14)}
 {const q=quarter;quarter='quai';works.push(()=>{const S=R9.liste.saline,M=new Mason(),g=S.mobile=group(town,S.px-EB.x,quayLevel+EB.y,S.pz-EB.z);g.userData.q='quai';M.sec=true;barreMobile11(M);M.build(g,{cast:false});S.angle=S.elan=0;S.repose=()=>{S.angle=S.elan=0;g.rotation.set(0,PI,0)};S.repose()})
  works.push(()=>{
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
  if(S.g==='saline'){
   const but=ouvre?1.466:0;if(abs(but-S.angle)<.0006&&abs(S.elan)<.002)return;S.elan+=((but-S.angle)*(ouvre?44:17)-S.elan*(ouvre?9.2:6.6))*min(d,.04);S.angle+=S.elan*min(d,.04);if(S.angle<0){S.angle=0;S.elan=abs(S.elan)>.3?-S.elan*.22:0}S.mobile.rotation.set(0,PI,-S.angle)
   const f=S.angle/1.466;if(S.bruit===0){S.bruit=1;foley(260,430,.42,sonne(S,.07));tone(118,176,.40,'sawtooth',sonne(S,.018))}else if(S.bruit===1&&(ouvre?f>.95:f<.03)){S.bruit=2;foley(190,90,.12,sonne(S,.12));tone(ouvre?210:150,ouvre?170:96,.10,'triangle',sonne(S,.09))}
   return}
  if(!ouvre&&S.bout===0&&S.calme||ouvre&&S.bout===1&&t>(S.reveil||0))return;S.bout=clamp(S.bout+(ouvre?d/.62:-d/1.05));if(S.bout===0&&t>(S.reveil||0))S.calme=true;else S.calme=false;S.chaine(d)
  if(S.bruit===0){S.bruit=.001;tone(2300,1700,.05,'square',sonne(S,.022));foley(5200,2600,.07,sonne(S,.07))}else if(S.bruit<8){const k=Math.floor(S.bruit);S.bruit+=d*9;if(Math.floor(S.bruit)>k)foley(4200+600*(k%3),2300,.045,sonne(S,.055-.005*k)),k%2&&tone(1500+170*(k%4),1240,.035,'square',sonne(S,.010))}
 }
 const cibles=[{p:()=>[38.75,3.2,55.9],cherche:'Cherche la voile rayée',nom:'La voile rayée',dit:'La Belle-Mouette, sa voile rouge et blanche à demi ferlée. Un mousse dort dans la hune.'},{p:()=>[50.6,-1.7,63.4],cherche:'Cherche la barque prune',nom:'La barque prune',dit:'La barque prune, ses deux rames croisées. Son pêcheur est à terre : il compte ses sardines, et recompte.'},{p:()=>[73.2,-.2,78.7],cherche:'Cherche un navire au large',nom:'Le navire au large',dit:'Là-bas, le Cormoran attend la marée. On jurerait qu\u2019un marin te fait signe.'}]
 let verre=null;const oeilleton=oui=>{if(!oui){if(verre)verre.visible=false;return}if(!verre){if(R.software)return;verre=new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({transparent:true,depthTest:false,depthWrite:false,fog:false,uniforms:{uA:{value:1}},vertexShader:'varying vec2 q;void main(){q=position.xy;gl_Position=vec4(position.xy,0.,1.);}',
   fragmentShader:'varying vec2 q;uniform float uA;void main(){vec2 p=q*vec2(max(uA,1.),max(1./uA,1.));float r=length(p)/.93,w=fwidth(r)*1.5,b=smoothstep(1.-w,1.+w,r),o=smoothstep(1.075-w,1.075+w,r),a=atan(p.y,p.x);vec3 laiton=mix(vec3(.30,.17,.05),vec3(.95,.70,.30),pow(.5+.5*sin(a*2.+.7),2.)*.8+.2*(1.-abs((r-1.037)/.038)));vec3 c=mix(laiton,vec3(.012,.010,.012),o);float v=.55*smoothstep(.55,1.,r)*(1.-b)+.10*smoothstep(.0,1.,r)*(1.-b);gl_FragColor=vec4(mix(vec3(.02,.02,.03),c,b),max(b,v));\n#include <colorspace_fragment>\n}'}));verre.frustumCulled=false;verre.renderOrder=999;world.add(verre)}verre.visible=true;verre.material.uniforms.uA.value=innerWidth/max(1,innerHeight)}
 const oeil9=S=>({x:S.ox+G.lunette[0],y:G.lunette[1]+.04,z:S.haut.oz-.68}),loupe=V(),versCible=(S,q)=>{const [X,Y,Z]=q.p(),o=oeil9(S),dx=S.ox+S.px-X-o.x,dz=S.haut.oz+S.pz-Z-o.z,dy=Y-quayLevel-o.y;return [atan2(-dx,-dz),atan2(dy,hypot(dx,dz))]}
 R9.cibles=cibles;R9.versCible=versCible
 function viser(S){
  if(pastime)return;hush();goal=null;const garde=[yaw,pitch],r=S.haut,cadre9=()=>{const q=cibles[R9.pris.vu];p.label=q?q.cherche:'Ranger la longue-vue';hudKey=''}
  const p={kind:'lunette12',label:'',time:0,cap:-.12,site:-.05,tient:0,aide:0,yaw0:yaw,pitch0:pitch,
   step(d){this.time+=d;a.v=0;const c=controls(),s=angleDiff(c.dir,yaw),k=c.strength>.12?c.strength:0,dy=angleDiff(yaw,this.yaw0),dp=pitch-this.pitch0;yaw=this.yaw0;pitch=this.pitch0
    this.cap=clamp(this.cap+(k?sin(s)*k*.55*d:0)+dy*.30,-.42,1.22);this.site=clamp(this.site+(k?cos(s)*k*.32*d:0)-dp*.42,-.46,.30);a.h+=angleDiff(gateAngle,a.h)*min(1,d*8);const q=cibles[R9.pris.vu];if(typeof liveSails==='function'&&!R.software){liveSails(d);liveHoist()}
    if(!q||this.time<.5)return;const [u,v]=versCible(S,q),e=hypot(angleDiff(u,this.cap)*cos(v),v-this.site);this.ecart=e;this.tient=e<.062?this.tient+d:0;this.aide+=d
    if(this.tient>.55){this.tient=this.aide=0;R9.pris.vu++;sauver();tone(660,990,.22,'triangle',.06);say(q.dit,5.2);if(R9.pris.vu===3){this.paie=t+3.2}cadre9()}
    else if(this.aide>6.5){this.aide=1.5;const x=angleDiff(u,this.cap),y=v-this.site;say(abs(x)>abs(y)*1.2?x>0?'Plus à gauche\u2026':'Plus à droite\u2026':y>0?'Un peu plus haut\u2026':'Un peu plus bas\u2026',1.8)}},
   oeil(){const o=oeil9(S),w=toWorld(o.x,o.z),h=gateAngle+this.cap+.0016*sin(t*1.9),v=this.site+.0013*sin(t*2.3+1);camera.position.set(w.x,o.y,w.z);camera.lookAt(loupe.set(w.x-sin(h)*cos(v)*9,o.y+sin(v)*9,w.z-cos(h)*cos(v)*9));return true},
   key(k){if(k==='leave'||k==='act'&&(R9.pris.vu>=3||this.time>.5&&k==='leave'))this.end();else if(k==='act'){const q=cibles[R9.pris.vu];if(q)say(q.cherche,2)}},
   end(){pastime=null;r.dehors=false;oeilleton(false);[yaw,pitch]=garde;camera.fov=49;camera.updateProjectionMatrix();hudKey='';for(const l of a.legs){l.px=null;l.swing=null}if(this.paie){this.paie=0;gain(25,'le guetteur du port')}}}
  clin9(()=>{if(roomNow!==r)return;pastime=p;r.dehors=!R.software;oeilleton(true);cadre9();foley(900,500,.12,.05);say(cibles[R9.pris.vu]?cibles[R9.pris.vu].cherche:'Le port est à toi',2.4)})
 }
 listeners.unshift(name=>{if(name!=='view'||pastime?.kind!=='lunette12')return;camera.fov=15;camera.updateProjectionMatrix();camera.updateMatrixWorld()})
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
 const lettre='« À qui montera jusqu\u2019ici. La bourse est pour toi : je n\u2019en ai plus besoin, j\u2019ai trouvé une île. Laisse la bouteille et le compas, le chat y tient. Il garde la place jusqu\u2019à mon retour. \u2014 Corentin, gabier de la Belle-Mouette »'
 function coffre(S){
  if(pastime||speech)return;const neuf=!R9.pris.coffre,lire9=()=>{speak('Le coffre du marin',neuf?lettre:'Une vareuse pliée, un compas qui montre toujours le large, un petit bateau en bouteille. La lettre de Corentin est à sa place. Le chat aussi.',[[neuf?'Merci, Corentin':'Refermer les yeux un instant',hush]]);if(speech)speech.shot={yaw:gateAngle+PI-.42,zoom:4.6,pitch:.40,x:0,y:-.25,z:0,k:3}}
  a.h=gateAngle+PI;if(!neuf){lire9();return}R9.pris.coffre=true;sauver();S.leve={t:0};foley(210,340,.7,.07);tone(140,190,.6,'sawtooth',.012);
  const C9=S.couvercle,prises=[V(),V()],Y9=V(),Z9=V(),v9=V();pastime={kind:'coffre12',label:'',time:0,prises,Y:Y9,Z:Z9,tient:0,shot:{yaw:gateAngle+PI-.42,zoom:4.6,pitch:.40,x:0,y:-.25,z:0,k:3},step(d){this.time+=d;a.v=0;a.h+=angleDiff(gateAngle+PI,a.h)*min(1,d*8);const u=ease(clamp((this.time-.32)/1.0));if(C9)C9.rotation.x=1.9*u+.10*sin(PI*clamp((this.time-1.27)/.35))*(this.time>1.27?1:0)
    if(C9){C9.updateWorldMatrix(true,false);for(const i of [0,1])C9.localToWorld(prises[i].set(i?-.19:.19,-.052,-.535));Y9.setFromMatrixColumn(C9.matrixWorld,1).normalize();Z9.setFromMatrixColumn(C9.matrixWorld,2).normalize();const e=this.tient=ease(this.time/.26)*(1-ease((this.time-.92)/.36)),m=a.mise9??={},h=ease(clamp(u*1.5));m.rx=mix(-.62,-.40,h)*e;m.bas=mix(.26,.02,h)*e;m.tx=mix(.22,.10,h)*e;m.pz=-.04*e;a.pose??=lever9}
    if(this.time>1.17&&!this.boum){this.boum=true;foley(160,90,.10,.08)}if(this.time>1.65){this.end();gain(50,'la bourse de Corentin');lire9()}},key(){},end(){if(a.pose===lever9)a.pose=null;a.mise9=null;if(S.couvercle)S.couvercle.rotation.x=1.9;pastime=null;hudKey=''}};hudKey='';function lever9(A9,B9){const p=pastime;if(p?.kind!=='coffre12')return;a.body.worldToLocal(v9.copy(prises[0]));A9.lerp(v9,p.tient);a.body.worldToLocal(v9.copy(prises[1]));B9.lerp(v9,p.tient)}
 }
 const ronrons=['Le chat ouvre un \u0153il, te juge, et se rendort.','Ronron. Il a le ventre tiède du soleil et des poissons d\u2019hier.','Il s\u2019étire, sort une griffe, la range. Tu es adopté.','Il rêve de sardines : ses moustaches tremblent.'];let ronron=0
 function chat(S){R9.caline=t+3;for(let i=0;i<3;i++)tone(52+i,48,.55,'sawtooth',.020-.004*i);foley(150,120,.9,.03);a.cheerful=2;say(ronrons[ronron++%ronrons.length],3.4)}
 for(const S of L){const oz=cale+saut,q=(id,nom,x,z,open,reach=.85)=>({id,name:nom,x:S.ox+x,z:oz+z,facing:PI,reach,inside:true,open:()=>open(S)});if(S.g==='saline')doors.push(q('longuevue12','Regarder à la longue-vue',G.lunette[0],.86,viser,.80),q('hamac12','Se balancer dans le hamac',2.02,3.30,bercer,.80));else{const o=q('coffre12','',G.coffre[0],G.coffre[1]-.66,coffre,.85);Object.defineProperty(o,'name',{enumerable:true,configurable:true,get:()=>R9.pris.coffre?'Regarder dans le coffre':'Ouvrir le coffre du marin'});doors.push(o,q('chat12','Caresser le chat',1.10,.86,chat,.80))}}
 lire(keep.get('reserves',null));partie.volet('reserves',lire,()=>R9.pris)
 Object.assign(R9,{entrer,sortir,monter,descendre,changer,ouvrir,hisser,fermer,viser,bercer,coffre,chat,aller,file})
}
//@@ frottoir.js
'use strict'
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
 F.viser=(s,ox,oy,oz,dx,dy,dz,loin=9)=>{
  const {A,N,L,lo,hi}=s;let t0=0,t1=loin;for(let k=0;k<3;k++){const o=k?k>1?oz:oy:ox,d=k?k>1?dz:dy:dx;if(d<1e-9&&d>-1e-9){if(o<lo[k]||o>hi[k])return 9;continue}let a=(lo[k]-o)/d,b=(hi[k]-o)/d;if(a>b){const q=a;a=b;b=q}if(a>t0)t0=a;if(b<t1)t1=b}if(t0>t1)return 9
  const px=ox+dx*(t0+1e-6),py=oy+dy*(t0+1e-6),pz=oz+dz*(t0+1e-6);let x=Math.min(N[0]-1,Math.max(0,Math.floor((px-lo[0])/CASE))),y=Math.min(N[1]-1,Math.max(0,Math.floor((py-lo[1])/CASE))),z=Math.min(N[2]-1,Math.max(0,Math.floor((pz-lo[2])/CASE)))
  const sx=dx>0?1:-1,sy=dy>0?1:-1,sz=dz>0?1:-1,ix=Math.abs(dx)<1e-9?99:CASE/Math.abs(dx),iy=Math.abs(dy)<1e-9?99:CASE/Math.abs(dy),iz=Math.abs(dz)<1e-9?99:CASE/Math.abs(dz)
  let tx=ix>98?99:(lo[0]+(x+(sx>0?1:0))*CASE-ox)/dx,ty=iy>98?99:(lo[1]+(y+(sy>0?1:0))*CASE-oy)/dy,tz=iz>98?99:(lo[2]+(z+(sz>0?1:0))*CASE-oz)/dz,mieux=9
  for(;;){
   const C=L[(z*N[1]+y)*N[0]+x];if(C)for(let j=0;j<C.length;j++){const o=C[j]*9,ax=A[o+3],ay=A[o+4],az=A[o+5],bx=A[o+6],by=A[o+7],bz=A[o+8],qx=dy*bz-dz*by,qy=dz*bx-dx*bz,qz=dx*by-dy*bx,D=ax*qx+ay*qy+az*qz;if(D<1e-10&&D>-1e-10)continue
     const e=1/D,wx=ox-A[o],wy=oy-A[o+1],wz=oz-A[o+2],u=(wx*qx+wy*qy+wz*qz)*e;if(u<-1e-5||u>1.00001)continue;const rx=wy*az-wz*ay,ry=wz*ax-wx*az,rz=wx*ay-wy*ax,v=(dx*rx+dy*ry+dz*rz)*e;if(v<-1e-5||u+v>1.00001)continue;const h=(bx*rx+by*ry+bz*rz)*e;if(h>0&&h<mieux)mieux=h}
   const fin=tx<ty?tx<tz?tx:tz:ty<tz?ty:tz;if(mieux<=fin+1e-6)return mieux;if(fin>t1)return mieux;if(tx<=ty&&tx<=tz){x+=sx;tx+=ix;if(x<0||x>=N[0])return mieux}else if(ty<=tz){y+=sy;ty+=iy;if(y<0||y>=N[1])return mieux}else{z+=sz;tz+=iz;if(z<0||z>=N[2])return mieux}}}
 F.fer=g=>garder(fers,g.uuid,()=>{
  const P=g.attributes.position.array,D=g.attributes.dye,I=g.index?g.index.array:null,n=(I?I.length:P.length/3)/3,mou=new Set([hue.cloth,hue.lining,hue.camp,hue.lin,hue.plumeA]),cases=new Map(),vus=new Set(),X=[],cle=(x,y,z,p)=>(Math.round(x/p)*2003+Math.round(y/p))*2003+Math.round(z/p)
  for(let i=0;i<n;i++){const a=(I?I[i*3]:i*3),b=(I?I[i*3+1]:i*3+1)*3,c=(I?I[i*3+2]:i*3+2)*3,o=a*3;if(P[o+2]>-.12||D&&mou.has(D.getX(a))&&Math.hypot(P[o],P[o+1])>.06)continue
   const l=Math.max(Math.hypot(P[b]-P[o],P[b+1]-P[o+1],P[b+2]-P[o+2]),Math.hypot(P[c]-P[o],P[c+1]-P[o+1],P[c+2]-P[o+2]),Math.hypot(P[c]-P[b],P[c+1]-P[b+1],P[c+2]-P[b+2])),m=Math.min(60,Math.max(1,Math.ceil(l/FIN)))
   for(let j=0;j<=m;j++)for(let k=0;k<=m-j;k++){const u=j/m,v=k/m,w=1-u-v,x=P[o]*w+P[b]*u+P[c]*v,y=P[o+1]*w+P[b+1]*u+P[c+1]*v,z=P[o+2]*w+P[b+2]*u+P[c+2]*v,f=cle(x,y,z,FIN);if(vus.has(f))continue;vus.add(f);const q=cle(x,y,z,PAS);let C=cases.get(q);if(!C)cases.set(q,C=[]);C.push(X.length);X.push(x,y,z)}}
  const W=new Float32Array(X),larges=[];for(const [q,C] of cases)larges.push([C[C.length>>1],q]);return {W,larges,cases}})
 F.bord=(s,c,q)=>{let a=.12,b=.9;for(let i=0;i<11;i++){const r=(a+b)/2;if(F.viser(s,r*c,r*q,-1,0,0,1,1.03)<8)a=r;else b=r}return a}
 F.face=(s,x,y)=>{const h=F.viser(s,x,y,-1,0,0,1,1.05);return h>8?null:h-1}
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
const lamefeu13={contact:null,brasier:null,ruban:null,cercle:null,fil:null}
if(!R.software){
 const L13=lamefeu13,O=orages,A=apparat,L=entrees9,{film,piste,etape,alea,boum,clameur,onde,poussiere}=A.outils,{lin,lisse,pulse,cacher,naitre,forger,jourGrains,voile,uT,PREMUL,ruban9,AXE,HZ,secousse,doux}=O.outils13,{poudre,trace,trait}=O,jette=(...q)=>poudre.jette(...q),{ceil}=Math,w9=V()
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
 const brule9={hands:[.0,.2,0,.12,.12,.35],sword:[.20,1,0,.125,.105,.66],sun:[.20,1,0,.130,.110,.68],spear:[.64,1,0,.100,.130,.66],axe:[.50,.93,-.10,.100,.195,.62],hammer:[.48,.86,0,.100,.255,.64]},A9=V(),B9=V()
 brasier.suivre=(p,S,d,force,front)=>{
  const m=brasier.m,U=brasier.u;if(!m)return;const [s0,s1,cote,r0,r1,h]=brule9[p.weapon]||brule9.sword,l=allonge9[p.weapon]||1.3,w=p.weapons?.[p.weapon]?.rotation.z||0,x=cote*cos(w),y=cote*sin(w),g=S.prise||0;p.sword.updateWorldMatrix(true,false);p.sword.localToWorld(A9.set(0,0,g-l*s0));p.sword.localToWorld(B9.set(x,y,g-l*s1))
  if(S.fA&&d>0){const k=1-Math.exp(-d*16);U.uVa.value.lerp(w9.subVectors(A9,S.fA).divideScalar(d).clampLength(0,9),k);U.uVb.value.lerp(w9.subVectors(B9,S.fB).divideScalar(d).clampLength(0,14),k)}else{U.uVa.value.set(0,0,0);U.uVb.value.set(0,0,0)}
  (S.fA??=V()).copy(A9);(S.fB??=V()).copy(B9);U.uA.value.copy(A9);U.uB.value.copy(B9);U.uForme.value.set(r0,r1,h,force);U.uFront.value=front*1.2;U.uRayon.value=A9.distanceTo(B9)*.5+h*1.15+.22;m.visible=force>.01&&front>.01
 }
 const ruban=L13.ruban={n:72,m:null,t:[],u:{uVoile:voile,uT,uVie:{value:.62},uForce:{value:1}}}
 ruban.sommet='attribute vec3 fil;varying vec3 q;varying float d9;uniform sampler2D uVoile;uniform float uT,uVie;void main(){q=fil;float u=clamp((uT-fil.x)/uVie,0.,1.);vec3 p=position;vec4 n=texture2D(uVoile,vec2(fil.z*.21,fil.y*.4-uT*.3));p.y+=u*(.16+.40*fil.y)+u*(n.r-.5)*.45;p.xz+=(n.gb-.5)*.35*u;vec4 v=viewMatrix*vec4(p,1.);d9=-v.z;gl_Position=projectionMatrix*v;}'
 ruban.image=`varying vec3 q;varying float d9;uniform sampler2D uVoile;uniform float uT,uVie,uForce;void main(){float u=(uT-q.x)/uVie;if(u<0.||u>=1.)discard;vec4 n=texture2D(uVoile,vec2(q.z*.115,q.y*.30+u*.16-uT*.10)),m=texture2D(uVoile,vec2(q.z*.36+.3,q.y*.85-uT*.42));
   float y=q.y,nait=smoothstep(0.,.9,q.z),y9=y+(m.r-.5)*.20+(n.g-.5)*.16,bord=smoothstep(.02,.34,y9)*smoothstep(1.04,.82,y9),f=.40*n.r+.36*m.r+.24*m.g,D=f*1.62+.30*(1.-u)*y*y-u*1.0-.36+.16*(1.-u);D*=bord*nait;float a=smoothstep(.02,.24,D);if(a<.01)discard;
   vec3 e=mix(vec3(.80,.045,.002),vec3(1.,.21,.016),smoothstep(.03,.22,D));e=mix(e,vec3(1.,.47,.075),smoothstep(.20,.42,D));e=mix(e,vec3(1.,.86,.50),smoothstep(.46,.86,D+.12*(1.-u)*y));a*=uForce*smoothstep(.3,1.,d9);
   gl_FragColor=vec4(linearToOutputTexel(vec4(e*(1.05+.6*smoothstep(.4,.8,D)),1.)).rgb*a,a*.62);}`
 naitre(()=>{const N=ruban.n,K=5,g=new T.BufferGeometry(),I=[];g.setAttribute('position',new T.BufferAttribute(new Float32Array(N*K*3),3));g.setAttribute('fil',new T.BufferAttribute(new Float32Array(N*K*3).fill(-1e4),3));for(let i=0;i<N-1;i++)for(let j=0;j<K-1;j++){const a=i*K+j;I.push(a,a+K,a+1,a+1,a+K,a+K+1)}g.setIndex(I);for(const k in g.attributes)g.attributes[k].setUsage(T.DynamicDrawUsage)
  ruban.m=cacher(new T.Mesh(g,new T.ShaderMaterial({...PREMUL,side:T.DoubleSide,uniforms:ruban.u,vertexShader:ruban.sommet,fragmentShader:ruban.image})));ruban.m.renderOrder=5;ruban.K=K})
 ruban.vide=()=>{ruban.t.length=0;ruban.long=0;if(ruban.m)ruban.m.visible=false}
 ruban.trace=(A,B,oui)=>{
  const R9=ruban,L=R9.t,now=uT.value;if(oui){const q=L[0];if(q){const l=B.distanceTo(q.B),n=min(6,ceil(l/.16)),c0=S9(q),c1=S9({A,B});for(let i=1;i<=n;i++){const u=i/n;R9.long+=l/n;L.unshift({A:q.A.clone().lerp(A,u),B:arc9(q.B,B,c0,c1,u),t:mix(q.t,now,u),l:R9.long})}}else L.unshift({A:A.clone(),B:B.clone(),t:now,l:0});while(L.length>R9.n)L.pop()}
  while(L.length&&now-L.at(-1).t>R9.u.uVie.value)L.pop();const m=R9.m;if(!m)return;m.visible=L.length>1;if(!m.visible)return;const P9=m.geometry.attributes.position.array,F9=m.geometry.attributes.fil.array,K=R9.K;L.forEach((q,i)=>{for(let j=0;j<K;j++){const v=j/(K-1),o=(i*K+j)*3;P9[o]=mix(q.A.x,q.B.x,v);P9[o+1]=mix(q.A.y,q.B.y,v);P9[o+2]=mix(q.A.z,q.B.z,v);F9[o]=q.t;F9[o+1]=v;F9[o+2]=q.l}})
  m.geometry.setDrawRange(0,(L.length-1)*(K-1)*6);m.geometry.attributes.position.needsUpdate=m.geometry.attributes.fil.needsUpdate=true}
 const S9=q=>q.A,arc9=(b0,b1,c0,c1,u)=>{const c=c0.clone().lerp(c1,u),x=b0.clone().sub(c0),y=b1.clone().sub(c1),l=mix(x.length(),y.length(),u);return x.lerp(y,u).normalize().multiplyScalar(l).add(c)}
 const cercle=L13.cercle={m:null,u:{uVoile:voile,uT,uRayonC:{value:2},uHaut:{value:0},uForce:{value:1},uArc:{value:new T.Vector2(0,2)}}}
 naitre(()=>{const N=72,M9=4,P9=[],F9=[],I=[];for(let c=0;c<3;c++)for(let i=0;i<=N;i++)for(let j=0;j<=M9;j++){P9.push(i/N*tau,j/M9,c);if(i<N&&j<M9){const a=(c*(N+1)+i)*(M9+1)+j;I.push(a,a+M9+1,a+1,a+1,a+M9+1,a+M9+2)}}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P9,3));g.setIndex(I)
  cercle.m=cacher(new T.Mesh(g,new T.ShaderMaterial({...PREMUL,side:T.DoubleSide,uniforms:cercle.u,
   vertexShader:'uniform sampler2D uVoile;uniform float uT,uRayonC,uHaut;uniform vec2 uArc;varying vec4 q;varying float t9;void main(){float a=position.x,y=position.y,c=position.z,t=a*.1591549,k=texture2D(uVoile,vec2(t*3.+c*.3,uT*.16)).r,dev=dot(normalize(cameraPosition.xz-modelMatrix[3].xz),normalize((modelMatrix*vec4(sin(a),0.,cos(a),0.)).xz)),loin=abs(fract(t-uArc.x+.5)-.5)*2.,nait=smoothstep(uArc.y+.015,uArc.y-.10,loin),tete=exp(-pow((uArc.y-.07-loin)*10.,2.))*step(uArc.y,1.05),h=uHaut*(.80+.75*k)*(1.-.14*c)*mix(1.30,.52,smoothstep(-.35,.75,dev))*nait*(1.+.55*tete),r=uRayonC+(c-1.)*.15-y*h*.10+.16*(texture2D(uVoile,vec2(t*5.+c*.2,y*.35-uT*.4)).g-.5)*(.4+y*2.);q=vec4(t,y,c,h);vec4 v=modelViewMatrix*vec4(sin(a)*r,y*h,cos(a)*r,1.);t9=abs(dot(normalize((viewMatrix*modelMatrix*vec4(sin(a),0.,cos(a),0.)).xyz),normalize(v.xyz)));gl_Position=projectionMatrix*v;}',
   fragmentShader:`varying vec4 q;varying float t9;uniform sampler2D uVoile;uniform float uT,uForce;void main(){float y=q.y,c=q.z;vec4 n=texture2D(uVoile,vec2(q.x*3.+c*.37,y*q.w*.34-uT*.42+c*.2)),m=texture2D(uVoile,vec2(q.x*9.+c*.11,y*q.w*.80-uT*1.02));float w=texture2D(uVoile,vec2(q.x*19.-c*.3,y*q.w*1.30-uT*1.8)).g,f=.46*n.r+.31*m.r+.23*w,D=f*1.95-.42-y*(.50+.30*n.b)-.95*y*y;float a=smoothstep(.0,.34,D)*smoothstep(-.02,.30,y+.10*(m.g-.5));if(a<.004)discard;
    vec3 e=mix(vec3(.80,.035,.001),vec3(1.,.19,.012),smoothstep(.03,.30,D));e=mix(e,vec3(1.,.40,.05),smoothstep(.30,.62,D));e=mix(e,vec3(1.,.74,.30),smoothstep(.62,1.0,D)*(1.-.7*y));a*=uForce*mix(.18,1.,smoothstep(.02,.34,t9));gl_FragColor=vec4(linearToOutputTexel(vec4(e*.92,1.)).rgb*a*.80,a*.62);}`})));cercle.m.renderOrder=5})
 forger('feu',2.6,(x,n,h)=>{let a=0,b=0,k=0,f=.1;return (i,u,v)=>{const w=h();a+=(w-a)*.05;b+=(a-b)*.09;if(h()>.9988){k=.4+.6*abs(h());f=.02+.05*abs(h())}k*=1-f;return b*(5.2+1.6*sin(u*11+3*sin(u*4.7)))*min(1,u*5)*min(1,(1-v)*4)+(w-a)*k*.55}})
 forger('embrase',1.0,(x,n,h)=>{let a=0,b=0;return (i,u,v)=>{const w=h(),c=.02+.20*sin(PI*min(1,v*1.25))**2;a+=(w-a)*c;b+=(a-b)*c;return b*sin(PI*v**.55)**1.4*(1+.35*sin(u*63))*3+(w-a)*.05*(1-v)}})
 forger('crisse',.72,(x,n,h)=>{let a=0,b=0;return (i,u,v)=>{const w=h(),g=2700+900*v+260*sin(u*41),p=i*tau/HZ;a+=(w-a)*.6;return ((w-a)*.8+.28*sin(p*g+3*sin(p*331))+.16*sin(p*g*1.53+2*sin(p*517)))*sin(PI*min(1,v*1.02))**.6*(.55+.45*sin(u*260+4*sin(u*37)))}})
 const gestes=L13.gestes={
  sword:{A:[[0,-.335,.335,-.54],[.5,-.40,.335,-.605],[1,-.48,.36,-.64],[1.2,-.52,.37,-.65]],R:[[0,.02,.02,-.04],[.5,0,.10,.04],[1,-.04,.18,.12],[1.2,-.05,.20,.14]],phi:[[0,-.30,.97],[.5,.30,.97],[1,.95,.97],[1.2,1.12,.97]],s:[[0,.46],[.5,.82],[1,1.27],[1.2,1.55]],D:[[0,-.88,.04,-.46],[.5,-.85,.22,-.47],[1,-.76,.42,-.50],[1.2,-.70,.48,-.52]],t:[[0,.55,.35],[1.2,.55,.55]],sens:1},
  axe:{face:2.36,cap:-.60,pieds:[-.20,.02,.18,.24],A:[[0,-.43,.15,-.59],[1,-.56,.21,-.59],[1.2,-.59,.22,-.58]],R:[[0,.0,-.08,-.16],[1,.02,.05,-.05],[1.2,.02,.07,-.03]],phi:[[0,1.44,.48],[.45,.35,.42],[.75,-.50,.97],[1,-.75,.97],[1.2,-.90,.97]],s:[[0,.80],[1,.98],[1.2,1.0]],D:[[0,-.72,-.62,-.32],[1,-.22,-.88,-.42],[1.2,-.10,-.90,-.44]],t:[[0,.32,0],[1,.50,.45],[1.2,.52,.5]],sens:-1},
  hammer:{face:2.20,cap:-.60,pieds:[-.20,.02,.18,.24],A:[[0,-.44,.20,-.58],[1,-.57,.23,-.59],[1.2,-.59,.24,-.58]],R:[[0,-.02,-.05,-.20],[1,.0,.02,-.02],[1.2,.0,.04,0]],phi:[[0,1.19,.48],[.45,.30,.45],[.75,-.35,.97],[1,-.62,.97],[1.2,-.78,.97]],s:[[0,.80],[1,.92],[1.2,.94]],D:[[0,-.60,-.58,-.55],[1,-.40,-.74,-.54],[1.2,-.30,-.78,-.55]],t:[[0,.36,0],[1,.62,.25],[1.2,.64,.3]],sens:-1}}
 gestes.sun=gestes.sword;gestes.spear={...gestes.sword,prise:.95,cap:-.42,large:.15,s:[[0,1.45],[.5,1.80],[1,2.24],[1.2,2.52]],D:[[0,-.88,.04,-.46],[.5,-.86,.18,-.47],[1,-.80,.32,-.51],[1.2,-.76,.36,-.54]]}
 const AIR=.004,OUVRE=.95,BRAS=.67
 const un9=V(1,1,1),Me=new T.Matrix4(),Mi=new T.Matrix4(),Ma=new T.Matrix4(),e9=new T.Euler(),n9=V(),d9=V(),np=V(),f9=V(),b9=V(),h9=V(),x9=V(),y9=V(),z9=V(),q9=new T.Quaternion(),K={H:V(),q:new T.Quaternion(),D:V(),n:V(),ecu:V(),arme:V(),d:9}
 const placer=(p,M)=>{const h=p.hands[0].hand,o=p.shield;return M.compose(x9.copy(h.position).add(o.position),o.quaternion,un9)}
 const resoudre=(p,Q,u,ouvre=0,prise=0)=>{
  const tole=frottoir13.tole(p.worn.ecu.m.geometry),fer=frottoir13.fer(p.weapons[p.weapon].children[0].geometry),[phi,part]=piste(Q.phi,u),c=cos(phi),s=sin(phi),r=frottoir13.bord(tole,c,s)*part,[sl]=piste(Q.s,u),[tau9,pousse]=piste(Q.t,u),e=frottoir13.saillie(fer,sl),x=r*c,y=r*s
  placer(p,Me);Mi.copy(Me).invert();K.D.set(...piste(Q.D,u)).normalize();n9.set(c*sin(pousse),s*sin(pousse),-cos(pousse));d9.copy(K.D).transformDirection(Mi)
  np.copy(n9).addScaledVector(d9,-n9.dot(d9)).normalize();f9.copy(np).multiplyScalar(cos(tau9)).addScaledVector(b9.crossVectors(d9,np),sin(tau9)*Q.sens);b9.crossVectors(d9,f9);if(b9.dot(np)>0)b9.negate()
  h9.set(x,y,frottoir13.face(tole,x,y)??-.07).addScaledVector(d9,-sl).addScaledVector(b9,-e);x9.copy(b9).negate();z9.copy(d9).negate();y9.crossVectors(z9,x9);Ma.makeBasis(x9,y9,z9).setPosition(h9)
  const o=frottoir13.buter(tole,fer,Ma,n9);K.d=o.d;if(o.d<8)h9.addScaledVector(n9,AIR-o.d);K.ecu.set(o.x,o.y,o.z);K.arme.set(...o.l);if(prise)h9.addScaledVector(d9,prise)
  q9.setFromRotationMatrix(Ma);if(ouvre)q9.premultiply(q8.setFromAxisAngle(b9.crossVectors(d9,np).normalize(),ouvre));K.n.copy(n9);K.H.copy(h9).applyMatrix4(Me);K.q.setFromRotationMatrix(Me).multiply(q9);return K}
 const q8=new T.Quaternion(),q7=new T.Quaternion(),m9=new T.Matrix4()
 const garder=(p,H,q,prise)=>{const tole=frottoir13.tole(p.worn.ecu.m.geometry),fer=frottoir13.fer(p.weapons[p.weapon].children[0].geometry);Ma.compose(z9.copy(H).addScaledVector(y9.set(0,0,1).applyQuaternion(q),prise),q,un9).premultiply(Mi.copy(placer(p,Me)).invert());const o=frottoir13.buter(tole,fer,Ma,n9);if(o.d<AIR&&o.d>-.5)H.addScaledVector(z9.copy(n9).transformDirection(Me),AIR-o.d);return o.d}
 const tenirBras=(p,H,q)=>{const m=p.hands[1];poseArm(m,H.clone(),.25,p.outfit!=='armure');p.sword.quaternion.copy(q);p.body.updateWorldMatrix(true,false);m.hand.updateWorldMatrix(false,true);p.lame?.set(0,0,-1).transformDirection(p.sword.matrixWorld);const e=p.elan9;if(e){e.q.copy(q);const v=m.hand.position;e.fin[12]=v.x;e.fin[13]=v.y;e.fin[14]=v.z}if(figurines.pret)tenir(p,0)}
 const accrocs=[[0,.045],[.13,.115],[.25,.150],[.36,.27],[.55,.52],[.64,.575],[.82,.82],[1,1],[1.14,1.2]]
 const chemin=(Q,X)=>X<Q.tire?.045*ease((X-Q.touche)/(Q.tire-Q.touche))**1.6:piste(accrocs,(X-Q.tire)/(Q.lache-Q.tire))[0]
 const rebond=x=>x<=0?0:Math.exp(-x*8)*sin(x*25)
 const labour={b:[[0,.18,.02,-.50],[.5,.52,-.02,-.44],[1,.74,.02,-.16],[1.2,.78,.10,-.06]],l:[[0,.95,-.40],[.5,.05,-.44],[1,-1.05,-.40],[1.2,-1.35,-.20]]}
 const noter=(p,S,ou,u,d,sol)=>{const C=S.contact??={ecu:V(),arme:V(),monde:V(),n:V(),D:V(),u:0,v:0,sol};C.v=mix(C.v,d>1e-4&&S.la?min(2.4,ou.distanceTo(sol?C.monde:C.ecu)/d*.6+(sol?0:C.arme.distanceTo(K.arme)/d*.6)):0,part14(.35));S.la=1;C.u=u;C.D.copy(p.lame||C.D);L13.contact=C;return C}
 const frotterEcu=(p,S,Q,X,G)=>{
  const w9b=p.weapons[p.weapon],prise=G.prise||0,tard=G.face?.10:0,u=chemin(Q,X),kE=etape(Q.vient,mix(Q.vient,Q.touche,.8),X)*(1-etape(Q.lache+.10,Q.lache+.55,X))
  if(kE>0){const o=p.shield.rotation,[rx,ry,rz]=piste(G.R,clamp(u,0,1.2)),c=.10*rebond(X-Q.touche)-.16*rebond(X-Q.lache);o.set(mix(o.x,rx,kE)+.5*c*kE,mix(o.y,ry,kE)+c*kE,mix(o.z,rz,kE))}
  S.prise=prise*etape(Q.vient,mix(Q.vient,Q.touche,.7),X)*(1-etape(Q.lache+.02,Q.lache+.26,X));w9b.position.z=S.prise
  const k=etape(Q.vient,mix(Q.vient,Q.touche,.66),X)*(1-etape(Q.lache+.02+tard,Q.lache+.20+tard,X));if(k<=0&&!(X>Q.vient&&X<Q.haut+.1))return kE>0
  const pose=X<Q.touche?1-lisse(mix(Q.vient,Q.touche,.35),Q.touche,X)**2.4:0,quitte=max(0,(X-Q.lache-tard)/.16),ouvre=OUVRE*pose+1.1*quitte*quitte;if(k>0)w9b.rotation.z*=1-k
  placer(p,Me);n9.set(0,0,-1);const H=S.H??=V(),q=S.q??=new T.Quaternion();H.copy(p.hands[1].hand.position);q.copy(p.sword.quaternion);if(k>0){resoudre(p,G,u,ouvre,S.prise);if(tard)K.H.x+=.30*ease((X-Q.lache)/.16)
   const A9=p.hands[1].shoulder.position,trop=K.H.distanceTo(A9)-BRAS;if(trop>0){x9.subVectors(A9,K.H).setLength(trop);x9.y-=.35*trop;y9.copy(K.H).add(x9);const t2=y9.distanceTo(A9)-BRAS;if(t2>0)x9.add(y9.subVectors(A9,y9).setLength(t2));K.H.add(x9);const g=p.hands[0];poseArm(g,g.hand.position.clone().addScaledVector(x9,k),0,p.outfit!=='armure')}
   H.lerp(K.H,k);q.slerp(K.q,k)}
  const vrai=X>=Q.touche&&X<=Q.lache;if(!vrai)S.air=garder(p,H,q,S.prise);tenirBras(p,H,q)
  if(vrai){p.shield.updateWorldMatrix(true,true);const C=noter(p,S,K.ecu,u,S.dX||0,false);C.ecu.copy(K.ecu);C.arme.copy(K.arme);C.monde.copy(K.ecu).applyMatrix4(p.worn.ecu.m.matrixWorld);C.n.copy(K.n).transformDirection(p.shield.matrixWorld);frotter(p,S,C,S.dX||0)}
  return true}
 const labourer=(p,S,Q,X)=>{
  const k=etape(Q.vient,mix(Q.vient,Q.touche,.8),X)*(1-etape(Q.lache,Q.lache+.2,X));if(k<=0)return false;const m=p.weapons[p.weapon].children[0],fer=frottoir13.fer(m.geometry),u=chemin(Q,X),H=S.H??=V();m.updateWorldMatrix(true,false)
  H.copy(p.hands[1].hand.position);H.y+=(AIR+.05*(1-lisse(Q.vient,Q.touche,X))-frottoir13.sol(fer,m.matrixWorld,level).d)*k;tenirBras(p,H,(S.q??=new T.Quaternion()).copy(p.sword.quaternion))
  if(X>=Q.touche&&X<=Q.lache){m.updateWorldMatrix(true,false);const o=frottoir13.sol(fer,m.matrixWorld,level),C=noter(p,S,w9.set(o.x,o.y,o.z),u,S.dX||0,true);C.monde.copy(w9);C.ecu.copy(w9);C.arme.set(...o.l);C.n.set(0,1,0);frotter(p,S,C,S.dX||0)}
  return true}
 const raser=(p,S,haut,k)=>{
  const m=p.weapons[p.weapon].children[0],fer=frottoir13.fer(m.geometry),q=S.q??=new T.Quaternion();q.copy(p.sword.quaternion);p.body.getWorldQuaternion(q7).invert();let but=null,bouge=false
  for(let i=0;i<4;i++){p.sword.quaternion.copy(q);p.sword.updateWorldMatrix(true,true);const o=frottoir13.sol(fer,m.matrixWorld,level);but??=max(.012,mix(o.d,haut,k));const e=but-o.d;if(abs(e)<.002||e<0&&k<=0)break;p.sword.getWorldPosition(x9);const dx=o.x-x9.x,dz=o.z-x9.z,l=max(.25,hypot(dx,dz));q.premultiply(q8.setFromAxisAngle(y9.set(-dz/l,0,dx/l).normalize().applyQuaternion(q7),clamp(e/l,-.6,.6)));bouge=true}
  if(bouge)tenirBras(p,(S.H??=V()).copy(p.hands[1].hand.position),q);return bouge}
 L13.apres=(p,S)=>{
  const Q=S.Q,X=S.X,G=S.geste,ecu=S.quoi==='ecu'&&p.shield.visible&&!!p.worn?.ecu;L13.contact=null;if(!G||!p.armed||!p.sword.visible)return
  let fait=false;const o=S.tourne;if(ecu&&o?.[0]>0){const r=p.shield.rotation;r.set(mix(r.x,o[1],o[0]),mix(r.y,o[2],o[0]),mix(r.z,o[3],o[0]));fait=true}
  if(G.face){const w=p.weapons[p.weapon].rotation;w.z=mix(w.z,G.face,etape(Q.lache+.04,Q.lache+.34,X))}
  if(ecu?frotterEcu(p,S,Q,X,G):S.quoi==='sol'&&labourer(p,S,Q,X))fait=false
  if(X>Q.tour[0]-.15&&X<Q.releve[1]+.1&&raser(p,S,.012,etape(Q.tour[1]-.20,Q.tour[1]-.03,X)*(1-etape(Q.releve[0],Q.releve[0]+.22,X))))fait=false
  if(fait&&figurines.pret)tenir(p,0)}
 {const a0=animate;animate=function(p,d){a0(p,d);const S=A.en;if(S?.p===p&&S.cle==='flammes')L13.apres(p,S)}}
 const fil=L13.fil={max:72,m:null,B:null,L:[[],[]],u:{uVoile:voile,uT,uForce:{value:1},uDevant:{value:.035}}}
 naitre(()=>{
  const N=(fil.max+2)*2,I=[];for(let i=0;i<N-1;i++){const o=i*2;I.push(o,o+1,o+2,o+1,o+3,o+2)}const r=ruban9(N,I);fil.B=r.B
  fil.m=cacher(new T.Mesh(r.g,new T.ShaderMaterial({...PREMUL,side:T.DoubleSide,uniforms:fil.u,vertexShader:trait.sommet,fragmentShader:`varying vec4 q;uniform sampler2D uVoile;uniform float uT,uForce;
   void main(){float c=min(1.25,q.z*uForce);if(c<.012||q.w<.0005)discard;float n=texture2D(uVoile,vec2(q.y*2.3,q.x*.13+uT*.05)).r-.5,x=abs(q.x)+n*.40,h=max(0.,1.-abs(q.x)),coeur=smoothstep(.62,.16,x),halo=h*h*h;
    vec3 k=mix(vec3(.30,.010,.0),vec3(1.,.10,.006),smoothstep(.04,.36,c));k=mix(k,vec3(1.,.36,.04),smoothstep(.34,.64,c));k=mix(k,vec3(1.,.80,.44),smoothstep(.62,.95,c));
    vec3 l=k*(coeur*(.30+1.55*c)+halo*.34*c);gl_FragColor=vec4(linearToOutputTexel(vec4(l,1.)).rgb,coeur*min(1.,c*1.8)*.6);}`})));fil.m.renderOrder=5})
 fil.vide=()=>{for(const l of fil.L)l.length=0;if(fil.m)fil.m.visible=false}
 fil.point=(i,v,n,now,pas=.008,force=1)=>{const l=fil.L[i],q=l.at(-1),x=v.x+n.x*.003,y=v.y+n.y*.003,z=v.z+n.z*.003,e=q?hypot(x-q[0],y-q[1],z-q[2]):9;if(e<pas){q[3]=now;q[5]=max(q[5],force);return}l.push([x,y,z,now,e>.09,force]);if(l.length>fil.max)l.shift()}
 const v8=V();fil.montrer=(p,now,froid)=>{const m=fil.m;if(!m)return;m.visible=fil.L.some(l=>l.length>1);if(!m.visible)return;const {position:P9,avant:A8,apres:Z8,tour:T8}=fil.B;let o=0;const X8=fil.X??=new Float32Array((fil.max+2)*3)
  fil.L.forEach((l,i)=>{const Mw=(i?p.weapons[p.weapon]?.children[0]:p.worn?.ecu?.m)?.matrixWorld;if(!l.length||!Mw)return;const n=l.length;l.forEach((q,j)=>{v8.set(q[0],q[1],q[2]).applyMatrix4(Mw);X8[j*3]=v8.x;X8[j*3+1]=v8.y;X8[j*3+2]=v8.z})
   for(let j=-1,lon=0;j<=n;j++,o++){const c=clamp(j,0,n-1),a=j<1||l[c][4]?c:c-1,b=j<0||j>=n-1||l[c+1]?.[4]?c:c+1,nu=j<0||j===n;if(c!==a)lon+=hypot(X8[c*3]-X8[a*3],X8[c*3+1]-X8[a*3+1],X8[c*3+2]-X8[a*3+2]);const age=now-l[c][3],ch=nu?0:l[c][5]*Math.exp(-age*froid[i])*(1+.10*sin(now*31+c*2.1)),bout9=min(1,min(c,n-1-c)/2+.35)
    for(let k=0;k<2;k++){const s=(o*2+k)*3,t9=(o*2+k)*4;for(let e=0;e<3;e++){P9.array[s+e]=X8[c*3+e];A8.array[s+e]=X8[a*3+e];Z8.array[s+e]=X8[b*3+e]}T8.array[t9]=k*2-1;T8.array[t9+1]=nu||l[c][4]?0:(i?.021:.026)*bout9;T8.array[t9+2]=lon;T8.array[t9+3]=ch}}})
  m.geometry.setDrawRange(0,max(0,(o-1)*6));for(const k in fil.B){const q=fil.B[k];q.clearUpdateRanges?.();q.addUpdateRange?.(0,o*2*q.itemSize);q.needsUpdate=true}}
 const gerbe=(S,C,n,{v0=2.2,v1=7.2,ouvert=.40,taille=1,vie=1}={})=>{const {x,y,z}=C.monde,{n:N,D}=C;for(let i=0;i<n;i++){const v=alea(v0,v1),t9=alea(.15,.85),e=()=>alea(-ouvert,ouvert),k=alea(.25,.95);jette(2,x,y,z,(N.x*k-D.x*t9+e())*v,(N.y*k-D.y*t9+alea(-.12,.62))*v,(N.z*k-D.z*t9+e())*v,alea(.009,.019)*taille,alea(.30,.95)*vie,Math.random()<.28?0xfff0d0:0xffb04a,{w:S.sol,dans:-alea(S.dX||.016)})}}
 const frotter=(p,S,C,d)=>{
  const Q=S.Q,X=S.X,now=uT.value,tire=X>Q.tire,v=C.v,{x,y,z}=C.monde;S.frotte=now;S.tire13=tire
  if(!S.choc){S.choc=1;gerbe(S,C,doux?8:26,{v0:1.2,v1:5.4,ouvert:.85,taille:.95,vie:.8});jette(6,x+C.n.x*.04,y+C.n.y*.04,z+C.n.z*.04,0,0,0,.72,.13,0xff9c48,{w:doux?.18:.5});jette(8,x+C.n.x*.06,y+C.n.y*.06,z+C.n.z*.06,0,0,0,.46,.09,0xffecc4,{w:doux?.4:.95})}
  if(!C.sol)fil.point(0,C.ecu,b9.copy(K.n),now,.008,tire?1:.55);fil.point(1,C.arme,b9.set(-1,0,0),now,.012,tire?1:.5)
  S.gr=(S.gr||0)+d*(tire?90+430*min(1,v/1.0):46*lisse(Q.touche+.12,Q.tire,X))*(doux?.4:1);{const n=floor(S.gr);S.gr-=n;gerbe(S,C,n,tire?{}:{v0:1,v1:3.2,vie:.7})}
  if((S.ec=(S.ec||0)-d)<0){S.ec=.034;const f=tire?.5+.5*min(1,v):.35*lisse(Q.touche,Q.tire,X);if(f>.05){jette(6,x+C.n.x*.03,y+C.n.y*.03,z+C.n.z*.03,0,0,0,alea(.34,.52)*(.5+f*.5),.085,0xff9436,{w:.55*f});jette(8,x+C.n.x*.05,y+C.n.y*.05,z+C.n.z*.05,0,0,0,alea(.26,.44)*(.5+f*.5),.065,0xffe2a8,{w:.8*f})}}
  if(tire&&(S.fu=(S.fu||0)-d)<0){S.fu=.055;jette(9,x,y-.015,z,0,0,0,alea(.09,.17),alea(.22,.40),0xffffff,{w:.8});if(Math.random()<.45)jette(4,x,y+.05,z,alea(-.1,.1),alea(.3,.6),alea(-.1,.1),alea(.08,.14),alea(.7,1.2),0x5a5250,{w:.22,p:.7});jette(3,x,y,z,alea(-.5,.5)-C.D.x*.5,alea(.1,.9),alea(-.5,.5)-C.D.z*.5,alea(.010,.020),alea(.6,1.3),0xff8a2e,{p:.5})}}
 const GRAND={jour:[.05,1.30],vient:.80,touche:1.30,tire:1.76,lache:3.02,haut:3.62,tour:[4.16,4.94],releve:[5.42,6.02],ralenti:[.30,.55],retombe:[.62,1.60],court:.46,T:6.5}
 const SERRE={jour:[0,.36],vient:.06,touche:.34,tire:.44,lache:1.10,haut:1.34,tour:[1.46,2.02],releve:[2.42,2.95],ralenti:[.6,.2],retombe:[.42,1.17],court:.34,T:3.6}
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
 const tetes13=new WeakMap(),teteDe=p=>{const g=p.worn?.heaume?.m?.geometry;if(!g)return {devant:0,gueule:false};let o=tetes13.get(g);if(!o){const P=g.attributes.position;let v=0,b=0;for(let i=0;i<P.count;i++){const y=P.getY(i),z=-P.getZ(i);if(y>-.45&&y<.15&&z>v)v=z;if(y<-.45&&z>b)b=z}tetes13.set(g,o={devant:clamp(v-.60,0,.30),gueule:b>.70})}return o}
 const poses=new Map(),poseDe=Q=>{let q=poses.get(Q);if(!q)poses.set(Q,q=pose9[Q===GRAND?'grand':'serre'](Q));return q}
 const mener=(p,S,X)=>{
  const m=p.mise9,Q=S.Q,G=poseDe(Q);if(!m)return;m.b=piste(G.b,X);m.a=piste(G.a,X);let l=piste(G.l,X);const c=piste(G.c,X);NOMS.forEach((k,i)=>{m[k]=c[i]});for(const o of G.s)if(X>=o[0])m.s=o.slice(1);if(S.geste?.pieds&&S.quoi==='ecu'&&X>Q.vient-.2&&X<Q.lache+.14)m.s=S.geste.pieds.slice()
  const kE=S.geste?etape(Q.vient,mix(Q.vient,Q.touche,.8),X)*(1-etape(Q.lache,Q.lache+.24,X)):0
  if(kE>0){const u=clamp(chemin(Q,X),0,1.2);if(S.quoi==='ecu'){const a9=piste(S.geste.A,u),t9=min(1,S.tete.devant/.2)*(1-ease(u/.4)),r=.055*rebond(X-Q.touche)-.075*rebond(X-Q.lache);a9[1]-=.06*t9;a9[2]-=.02*t9;m.a=m.a.map((v,i)=>mix(v,a9[i],kE));m.a[2]+=r*kE}else{const b=piste(labour.b,u),w=piste(labour.l,u);m.b=m.b.map((v,i)=>mix(v,b[i],kE));l=l.map((v,i)=>mix(v,w[i],kE))}}
  if(S.tete.devant>0&&S.quoi==='ecu')m.tx=mix(m.tx,max(m.tx,.95*S.tete.devant),min(1,S.tete.devant*4)*etape(mix(Q.vient,Q.touche,.2),Q.touche-.04,X)*(1-etape(Q.lache+.08,Q.lache+.40,X)))
  const pese=S.geste?etape(Q.touche,Q.tire,X)*(1-etape(Q.lache-.1,Q.lache+.05,X)):0,tient=etape(Q.haut-.1,Q.haut+.1,X)*(1-etape(Q.tour[0]-.2,Q.tour[0],X))+etape(Q.releve[1]-.1,Q.releve[1]+.2,X);if(pese>0){m.rz+=.010*pese*sin(X*47);m.a[1]+=.004*pese*sin(X*53+1)}if(tient>0){const s=sin(X*3.4);m.py+=.010*tient*s;m.rx+=.016*tient*s;m.b[1]+=.012*tient*sin(X*3.4-.5);l=[l[0]+.03*tient*sin(X*2.1),l[1]+.02*tient*sin(X*2.7+1)]}
  {const r=etape(Q.tour[1]-.1,Q.tour[1]+.06,X)*(1-etape(Q.releve[0]+.08,Q.releve[1],X));m.b[0]+=.10*r+(S.geste?.large||0)*sin(PI*etape(Q.releve[0]-.05,Q.releve[1]+.12,X));m.b[1]+=.08*r;m.b[2]-=.05*r}
  if(S.geste?.face){const k=etape(Q.lache+.1,Q.haut,X)*(1-etape(Q.tour[0]-.1,Q.tour[0],X))+etape(Q.releve[0],Q.releve[1],X);m.b[0]+=.07*k}
  if(S.geste?.cap){const k=etape(Q.tour[0]-.3,Q.tour[0],X)*(1-etape(Q.releve[0],Q.releve[1],X));l[0]=mix(l[0],max(l[0],S.geste.cap),k)}
  S.tourne=piste(G.o,X);if(p.point)p.point=l}
 const bout13=(p,S,s,v=V())=>p.sword.localToWorld(v.set(0,0,(S.prise||0)-(allonge9[p.weapon]||1.3)*mix(.22,1,s)))
 const la=(S,s,f,y)=>[S.x-f*sin(S.h)+s*cos(S.h),S.sol+y,S.z-f*cos(S.h)-s*sin(S.h)]
 const teinte13=new T.Color(),chaleur13=new T.Color(0xff9c5c)
 const flamber=(Q,o)=>({...o,T:Q.T,Q,film:film([0,{w:0}],[Q===GRAND?.24:.10,{}],[Q.T,{}]),
  debut(p,S){O.debut(p,S);const U=O.voute.u;U.uAxe.value.set(S.x+AXE*sin(S.h),S.z+AXE*cos(S.h));U.uOuvre.value=0;U.uPlat.value=0;U.uTour.value=.16;U.uCharge.value=0;for(const e of U.uEclair.value)e.set(0,0,.01,0);U.uNoir.value.copy(lin(0x0d0912));U.uGris.value.copy(lin(0x2f2030));U.uClair.value.copy(lin(0x8a5a4c));if(O.voute.m)O.voute.m.visible=true
   S.Q=Q;S.dX=0;S.prise=0;S.tete=teteDe(p);S.contact=null;S.la=S.choc=0;S.quoi=!p.armed?'':hasShield(p)&&p.worn?.ecu&&!S.tete.gueule?'ecu':'sol';S.geste=S.quoi?gestes[p.weapon]||gestes.sword:null;while(S.geste&&L13.loger([[p,'flammes']]));
   ruban.vide();fil.vide();S.fA=S.fB=null;S.rayon9=clamp((allonge9[p.weapon]||1.3)*.62+1.12,1.75,2.55);S.trempe0=p.cloak.userData.trempe?.value.x;if(cercle.m){cercle.m.position.set(S.x,S.sol+.01,S.z);cercle.m.rotation.y=S.h}},
  pas(p,S,X,d){
   S.dX=d;const F=S.feu9,U=O.voute.u,[TOUR0,TOUR1]=Q.tour,LACHE=Q.lache,noir=etape(...Q.jour,X),tourne=X>TOUR0&&X<TOUR1,sol9=X>TOUR1-.05,s0=sin(S.h),c0=cos(S.h),vac=.82+.13*sin(X*37)+.09*sin(X*61+1),[f0,f1,cote]=brule9[p.weapon]||brule9.sword,l=allonge9[p.weapon]||1.3,C=S.contact
   const passe=C&&!C.sol?clamp((-C.arme.z/l-f0)/(f1-f0)):1,gerbe9=etape(LACHE,LACHE+.24,X);S.front=X<LACHE?max(S.front||0,min(.80*lisse(Q.tire+.14*(LACHE-Q.tire),LACHE,X),max(0,passe-.05))):mix(S.front||0,1,etape(LACHE,LACHE+.30,X));if(X<Q.tire)S.front=0;const front=S.front
   mener(p,S,X)
   const tour9=etape(TOUR0,TOUR1,X);p.h=S.h-tau*tour9;if(tourne&&p.point){const k=sin(PI*tour9),h=cos(p.h+p.point[0]-S.h+.25);p.point[1]=mix(p.point[1],.16-.62*min(1,1.4/l)*h,min(1,k*1.8));if(p.mise9)p.mise9.b[1]+=.10*k-.22*k*h}
   O.rythme=sol9?mix(.50,1,etape(TOUR1+.1,TOUR1+.9,X)):X>LACHE?mix(Q.ralenti[0],1,etape(LACHE+.06,LACHE+.06+Q.ralenti[1],X)):1
   const b=bout13(p,S,.7),R9=S.rayon9,jaillit=sol9?etape(TOUR1-.05,TOUR1+.13,X)*(1-.93*etape(TOUR1+Q.retombe[0],TOUR1+Q.retombe[1],X)):0,chaud=front*.55+.45*gerbe9+jaillit,eclat=doux?0:pulse(X,LACHE,.02,.11),choc=doux?0:pulse(X,Q.touche+.01,.015,.13),kF=X>LACHE?1:min(1,front*2.2);U.uBouche.value=.98*noir
   F.lampes=[[b.x-s0*.80,max(b.y+.02,S.sol+.85),b.z-c0*.80,0xff7a30,(2.9*front+3.7*gerbe9)*(1-.5*sin(PI*tour9))*(1-.55*min(1,jaillit))*vac,6.5],[S.x-s0*1.55,S.sol+.90,S.z-c0*1.55,0xff6420,jaillit*12*vac,8]]
   if(C&&X>=Q.touche&&X<LACHE+.30){const q=C.monde,k=1-etape(LACHE+.06,LACHE+.30,X),f=X<Q.tire?.55*lisse(Q.touche,Q.tire,X):X<LACHE?1.25+1.9*min(1,C.v):3.2,B9=F.lampes[0],n=C.n;F.lampes[0]=[mix(B9[0],q.x+n.x*.62-s0*.12,k),mix(B9[1],q.y+n.y*.4+.10,k),mix(B9[2],q.z+n.z*.62-c0*.12,k),0xff9a4c,mix(B9[4],f*(doux?1:alea(.82,1.12)),k)+5*eclat+3.4*choc,6]}
   Object.assign(F,{hemi:mix(1,.58-.14*kF,noir)+.25*eclat+.08*choc,soleil:mix(1,.12,noir),froid:mix(1,mix(.70,.30,kF),noir)+chaud*.36*vac,teinte:.80*noir,teinteS:.5*noir,cielC:0x7a6a9c,solC:0x7a4a38,soleilC:0xffb27a,froidC:teinte13.setHex(0x9fb6e8).lerp(chaleur13,kF).getHex(),ciel:.95*noir,palette:{zenith:0x120d1a,milieu:0x261a2a,bas:0x4a2f34,halo:0x5a3630},brume:0x3a2630,fond:0x241a2a,nuit:.55*noir,expo:mix(1,.98-.06*kF,noir),reflet:mix(1,.36,noir)+.10*chaud,froidDe:[mix(s0*6+c0*6,-s0*9,kF),mix(6,2.4,kF),mix(c0*6-s0*6,-c0*9,kF)],roulis:X<LACHE?mix(.035,-.035,etape(0,LACHE,X)):X<TOUR0?mix(-.05,.02,etape(LACHE,TOUR0,X)):-.03*Math.exp(-(X-TOUR1)*4)*(X>TOUR1?1:0)})
   S.air9=sol9&&X<TOUR1+Q.retombe[0]+.3?{x:S.x,y:S.sol+1.4,z:S.z,r:1.95,force:.78*min(1,jaillit*1.3)*(1-etape(TOUR1+Q.retombe[0]+.05,TOUR1+Q.retombe[0]+.3,X))}:{x:b.x,y:b.y+.85,z:b.z,r:1,force:.55*(X<TOUR0?gerbe9*(1-etape(TOUR0-.1,TOUR0,X)):etape(TOUR1+Q.retombe[0]+.3,TOUR1+Q.retombe[0]+.7,X))}
   poudre.u.uLampe.value.set(b.x,b.y,b.z,.6);poudre.u.uLampeC.value.set(1.5,.55,.14).multiplyScalar((.7*front+jaillit*1.6)*vac);jourGrains(mix(1,.14,noir),mix(1,.34,noir));poudre.u.uVentP.value.set(.9,0,-.4)
   if(p.vent9){p.vent9[0]=.08+.08*noir+.26*gerbe9*Math.exp(-max(0,X-LACHE)*1.1)+(sol9?.55*Math.exp(-(X-TOUR1)*1.6)+.10*etape(TOUR1+.8,TOUR1+1.5,X):0);p.vent9[1]=.25*sin(X*2.1);p.vent9[2]=1+gerbe9}chevelure.vent=S.crins9+.8*gerbe9;clameur(X>LACHE?1.4:.3);tribunes.chut=.85*etape(.1,Q.touche,X)*(1-etape(LACHE,LACHE+.15,X))
   if(p.cloak.userData.trempe&&front>.2)p.cloak.userData.trempe.value.x=trempes.braise
   S.passe9('nuit',.02,()=>foley(320,120,.6,.16));S.passe9('vient',Q.vient,()=>foley(700,1500,.34,.12));S.passe9('touche',Q.touche-.01,()=>{foley(3400,900,.06,.42);tone(1560,1320,.20,'triangle',.10);tone(2410,2380,.35,'sine',.035);boum(120,.16,.22);secousse(.55)})
   if(Q.tire-Q.touche>.2)S.passe9('pese',Q.touche+.10,()=>{S.pese=O.jouer('crisse',{gain:.20,vitesse:.62,fondu:.12});foley(190,90,.5,.22)})
   S.passe9('racle',Q.tire-.02,()=>{S.pese?.taire(.08);S.racle=O.jouer('racle',{gain:.60,vitesse:1.34/(LACHE-Q.tire+.06)});O.jouer('embrase',{gain:.34,vitesse:.72,dans:.3})})
   S.une('lache',LACHE,()=>{S.racle?.taire(.05);O.jouer('embrase',{gain:1.0,vitesse:.95});S.bruit=O.jouer('feu',{gain:.75,fondu:.25});tone(2380,2350,1.1,'sine',.075);tone(3570,3530,.8,'sine',.04);tone(1210,1190,.7,'triangle',.05);foley(5200,1400,.10,.40);boum(88,.34,.45);secousse(.9);cheer(1.2)
    if(C){const {x,y,z}=C.monde;gerbe(S,C,doux?26:84,{v0:2.6,v1:9,ouvert:.62,taille:1.1,vie:1.25});jette(6,x+C.n.x*.05,y+C.n.y*.05,z+C.n.z*.05,0,0,0,1.2,.20,0xffa040,{w:doux?.2:.55});jette(8,x+C.n.x*.08,y+C.n.y*.08,z+C.n.z*.08,0,0,0,.88,.17,0xffe8bc,{w:.90});for(let i=0;i<16;i++)jette(3,x,y,z,alea(-1.2,1.2),alea(.2,2),alea(-1.2,1.2),alea(.012,.026),alea(.9,1.9),i%2?0xff7a22:0xffb347,{p:.6})}})
   S.passe9('tour',TOUR0,()=>{O.jouer('embrase',{gain:.85,vitesse:1.1});foley(1500,300,.6,.3);secousse(.4)})
   S.une('cercle',TOUR1-.04,()=>{const q=bout13(p,S,1);S.arc=Math.atan2(q.x-S.x,q.z-S.z);S.rayon9=clamp(hypot(q.x-S.x,q.z-S.z)-.06,1.70,2.55);S.cours=0;boum(74,.5,.7);foley(2600,300,.22,.34);O.jouer('embrase',{gain:1.15,vitesse:.8});O.jouer('feu',{gain:.8,vitesse:.86,dans:.25,fondu:.2});secousse(1.3);cheer(1.6);trace.poser(1,S.x,S.z,S.h,S.rayon9/.80);onde(S.x,S.z,S.rayon9*1.5,.6)
    const x=S.x+sin(S.arc)*S.rayon9,z=S.z+cos(S.arc)*S.rayon9;poussiere(x,z,{n:9,v:1.6,taille:.30,force:.40,haut:.35,rayon:.22});for(let i=0;i<(doux?14:44);i++){const h=S.arc+alea(-1.1,1.1),v=alea(1.2,5);jette(2,x,S.sol+.05,z,sin(h)*v,alea(1,5),cos(h)*v,alea(.010,.022),alea(.4,1.0),i%4?0xffb04a:0xfff0d0,{w:S.sol})}})
   if(S.cours!==undefined){const u=clamp((X-TOUR1+.04)/Q.court),f1=1-(1-u)**1.7,R1=S.rayon9;if(f1>S.cours){S.nc=(S.nc||0)+(f1-S.cours)*130;while(S.nc>1){S.nc--;const h=S.arc+(Math.random()<.5?-1:1)*PI*mix(S.cours,f1,alea()),r=R1*alea(.94,1.04),v=alea(.2,1.5),e=Math.random();jette(3,S.x+sin(h)*r,S.sol+alea(.05,.5),S.z+cos(h)*r,sin(h)*v,alea(1.2,4.2),cos(h)*v,alea(.016,.036),alea(1.1,2.3),e<.33?0xffb347:0xff7a22,{p:.5});if(e<.36)jette(2,S.x+sin(h)*R1,S.sol+.08,S.z+cos(h)*R1,sin(h)*v*2.6,alea(1,4.5),cos(h)*v*2.6,alea(.012,.024),alea(.5,1.1),0xffb35a,{w:S.sol});if(e>.89)jette(4,S.x+sin(h)*R1,S.sol+.45,S.z+cos(h)*R1,sin(h)*.5,alea(.4,.9),cos(h)*.5,alea(.4,.7),alea(1.3,2.1),0x57504e,{w:.42,p:.9})}S.cours=f1}}
   S.une('releve',Q.releve[0]+.05,()=>{foley(900,260,.40,.22);foley(420,150,.5,.14)})
   S.image9=e=>{const f=X<LACHE?.78*etape(Q.tire+.10,Q.tire+.5*(LACHE-Q.tire),X):mix(.78,1,gerbe9);brasier.suivre(p,S,e,p.armed||X>LACHE?f:0,front);brasier.u.uForme.value.z*=X<LACHE?.46:.46+.26*gerbe9+.44*etape(LACHE+.05,LACHE+.5,X)+(tourne?.12:0);fil.u.uForce.value=1-etape(TOUR0-.2,TOUR0+.2,X);fil.montrer(p,uT.value,[X<LACHE?.55:1.15,X<LACHE?.9:2.6]);ruban.trace(brasier.u.uA.value,brasier.u.uB.value,X>TOUR0+.02&&X<TOUR1+.12)}
   if(front>.05&&p.armed){const k9=X<LACHE?.55:1,q=V(),pris=(z,c=cote)=>p.sword.localToWorld(q.set(c,0,(S.prise||0)-l*z));S.br=(S.br||0)+d*(tourne?150:46)*front*k9;while(S.br>1){S.br--;pris(mix(f0,mix(f0,f1,front),alea()),cote*alea(.6,1.2));const vb=brasier.u.uVb.value;jette(3,q.x+alea(-.05,.05),q.y+alea(.02,.2),q.z+alea(-.05,.05),alea(-.35,.35)+vb.x*.10,alea(.5,1.5),alea(-.35,.35)+vb.z*.10,alea(.012,.026),alea(.7,1.6),Math.random()<.4?0xffb347:0xff7a22,{p:.8})}
    S.fl=(S.fl||0)+d*7*front*k9;while(S.fl>1){S.fl--;pris(mix(f0,mix(f0,f1,front),alea(.3,1)));jette(4,q.x,q.y+.5,q.z,alea(-.1,.1),alea(.4,.7),alea(-.1,.1),alea(.13,.24),alea(.9,1.5),0x4d4644,{w:.26,p:.8})}}
   const m=cercle.m,r9=etape(TOUR1-.05,TOUR1+.22,X),cours=S.cours||0;if(m){m.visible=jaillit>.02&&cours>0&&X<TOUR1+Q.retombe[1]+.15;cercle.u.uArc.value.set((S.arc-S.h)/tau,cours*1.16);cercle.u.uRayonC.value=S.rayon9;cercle.u.uHaut.value=1.15*jaillit*(1+.35*Math.exp(-max(0,X-TOUR1)*6));cercle.u.uForce.value=min(1,jaillit*2.2)}
   if(sol9){trace.u.uFront.value=.72+.28*r9;trace.u.uChaud.value=clamp(1.25-(X-TOUR1)*.42)*min(1,cours*1.4);trace.u.uLueur.value.set(.9,.26,.05).multiplyScalar(jaillit*.7*vac*cours);if(cours>.9&&X<Q.T-.3){S.bs=(S.bs||0)+d*34;while(S.bs>1){S.bs--;const h=alea(tau),R9=S.rayon9;jette(3,S.x+sin(h)*R9,S.sol+.06,S.z+cos(h)*R9,alea(-.2,.2),alea(.3,1.2),alea(-.2,.2),alea(.010,.022),alea(.8,1.7),0xff8a2e,{p:.7})}}}
   p.gaze?.(X>LACHE-.05||front>.5?0xffa62e:S.yeux0??0xffc048);if(X>LACHE&&(S.lu=(S.lu||0)-d)<0){S.lu=.07;p.head.localToWorld(w9.set(0,.03,-.56));jette(6,w9.x,w9.y,w9.z,0,0,0,.42,.13,0xff8a2a,{w:.36})}
   O.pas(p,S,X,d)
  },
  vue(p,S,X){
   const c=S.cote9||0,[TOUR0,TOUR1]=Q.tour,LACHE=Q.lache,haut=clamp((1.2-camera.aspect)/.75)
   if(X<Q.touche-.10){const k=ease(X/Q.touche);return {phi:mix(.34,.20,k),D:mix(4.3,3.5,k),y:mix(.46,.62,k),vise:mix(1.20,1.12,k),f:mix(43,41,k),cote:c*.14}}
   if(X<LACHE+.04){const k=lisse(Q.touche-.10,LACHE+.04,X),e=ease(k),q=S.quoi==='sol'?[.10,.35,.62]:[mix(-.10,-.14,e),.45,mix(1.14,1.24,e)],D=mix(2.55,2.15,e)*(1+.42*haut),w=mix(.30,-.20,k);return {oeil:la(S,q[0]-D*sin(w),q[1]+D*cos(w),mix(.86,.98,e)),but:la(S,...q),f:mix(37,36,k)+12*haut}}
   if(X<TOUR0){const k=etape(LACHE+.04,TOUR0,X),r=doux?0:Math.exp(-(X-LACHE)*7);return {phi:mix(-.12,-.24,k),D:mix(3.7,4.5,k)-.25*r,y:mix(.30,.40,k),vise:mix(1.72,1.62,k),f:mix(51,49,k)+3*r,cote:c*.12}}
   const k=etape(TOUR0,TOUR1+.2,X),j=etape(TOUR1+Q.retombe[0]-.1,Q.T-.1,X),r=pulse(X,TOUR1,.02,.12)*(doux?0:1);return {phi:mix(mix(-.12,-.34,k),-.48,j),D:mix(mix(5.6,6.0,k),4.7,j)+.35*r,y:mix(mix(.85,.62,k),.36,j),vise:mix(mix(1.22,1.25,k),1.55,j),f:mix(mix(47,46,k),44,j)+4*r,cote:c*mix(.4,.9,j)}},
  fin(p,S){p.h=S.h;L13.contact=null;for(const k in p.weapons)p.weapons[k].position.z=0;if(S.trempe0!==undefined&&p.cloak.userData.trempe)p.cloak.userData.trempe.value.x=S.trempe0;for(const m of [brasier.m,cercle.m])if(m)m.visible=false;ruban.vide();fil.vide();O.fin(p,S)}})
 {const pas9=[];for(let i=0;i<=64;i++)pas9.push(max(0,(piste(accrocs,(i+.5)/65)[0]-piste(accrocs,(i-.5)/65)[0])*65));const fort=max(...pas9);forger('racle',1.34,(x,n,h)=>{let a=0,b=0,q=0,s=0;return (i,u,v)=>{const w=h(),k=v*64,j=floor(k),e=mix(pas9[j],pas9[min(64,j+1)],k-j)/fort;s+=(e-s)*.004;a+=(w-a)*(.25+.45*s);b+=(a-b)*.06;q+=tau*(1500+1500*s+160*sin(u*37))/HZ;return ((a-b)*(.55+.45*sin(u*230+5*sin(u*41)))*1.1+.24*sin(q+3*sin(q*.137))+.15*sin(q*1.51+2*sin(q*.211))+.09*sin(q*2.33))*(.10+.95*s)*min(1,i/500)*min(1,(1-v)*30)}})}
 L.flammes=Object.assign(flamber(GRAND,{bref:.7,dit:5.10,seul:3.10}),{name:'Lame de feu',price:240,note:'Le fer mord le bord de l\u2019écu, s\u2019embrase, et trace un cercle de feu.',court:flamber(SERRE,{bref:.7,dit:2.12,seul:.52})})
 L13.loger=(L9=[a,b].map(p=>[p,A.de(p)]))=>{for(const [p,k] of L9)if(k==='flammes'&&p.worn?.ecu&&p.weapons?.[p.weapon]){const e=p.worn.ecu.m.geometry,g=p.weapons[p.weapon].children[0].geometry;if(!frottoir13.pret(e)){frottoir13.tole(e);return true}if(p.armed&&!frottoir13.pret(g)){frottoir13.fer(g);return true}}return false}
 naitre(()=>{if(typeof aisance!=='object'||!aisance.loge)return;const l0=aisance.loge;aisance.loge=()=>l0()||!!figurines.pret&&!roam.active&&L13.loger()})
}
//@@ tournette.js
'use strict'
const tournette13={la:false,seance:false,salle:'',v:null,but:null,depart:null,doigts:new Map(),elan:null,doux:.17,t:0,leve:false,
 tour:3.4,montee:1.7,
 pres:3.4,sol:.55,
 degage:{cour:7.8}}
{
 const T9=tournette13,D9=T9.doigts,horloge=()=>typeof performance==='object'?performance.now():0
 T9.ouverte=()=>!!roomNow&&(sheet?.tab==='amenager'||pastime?.kind==='nid')
 T9.actif=()=>T9.ouverte()&&!(pastime?.kind==='nid'&&accrocher9.plan==='mur')
 const borne=p=>T9.leve?clamp(p,-.34,.30):clamp(p,.24,1.36)
 const rayon=(c,x,z)=>{const G=T9.degage[roomNow.k]??roomNow.degage13;if(!G)return 1e9;const s=sin(c),k=cos(c),e=x*k-z*s;return sqrt(max(1,G*G-e*e))-x*s-z*k}
 const longueur=q=>max(T9.pres,min(q.l,rayon(q.c,q.x,q.z)/max(.08,cos(q.p))))
 T9.longueur=longueur
 T9.sous=(q,X,Y)=>{
  const u=camera.view?.enabled?camera.view:null,s=innerWidth/innerHeight,h=Math.tan(camera.fov*PI/360),nx=(2*(X+(u?.offsetX||0))/innerWidth-1)*h*s,ny=(1-2*(Y+(u?.offsetY||0))/innerHeight)*h,l=longueur(q),sc=sin(q.c),cc=cos(q.c),sp=sin(q.p),cp=cos(q.p)
  const dx=-sc*cp+nx*cc-ny*sc*sp,dy=-sp+ny*cp,dz=-cc*cp-nx*sc-ny*cc*sp;if(dy>-.03)return null;const k=(q.y+l*sp)/-dy;return [q.x+l*sc*cp+dx*k,q.z+l*cc*cp+dz*k]}
 T9.mesurer=()=>{
  const r=roomNow,s=max(.25,innerWidth/innerHeight),debout=(innerWidth<=680&&innerHeight>innerWidth*.8),h=Math.tan(49*PI/360),X=h*s*(sheet&&!debout?.6:1),Y=h*(sheet&&debout?.54:1),c=PI-(s<1?.22:.40),W=r.w/2,D=r.d/2,q={c,p:.92,l:12,x:0,y:T9.sol,z:0}
  for(const p of [.92,.98,1.04,1.10,1.16,1.22]){
   const sc=sin(c),cc=cos(c),sp=sin(p),cp=cos(p);let l=0;for(const [x,z] of [[-W,-D],[W,-D],[W,D],[-W,D]])l=max(l,x*sc*cp-q.y*sp+z*cc*cp+max(abs(x*cc-z*sc)/X,abs(-x*sc*sp-q.y*cp-z*cc*sp)/Y))
   l=clamp(l*(sheet?.76:.90),6.5,19);q.p=p;q.l=l;if(longueur(q)>=l*.93)break}
  q.l=longueur(q);return q}
 const loin=()=>T9.depart.l*1.3
 const tenir=q=>{const r=roomNow,l=longueur(q),m=clamp((T9.depart.l-l)/(T9.depart.l-T9.pres)*1.7),X=m*(r.w/2-.5),Z=m*(r.d/2-.5);q.x=clamp(q.x,-X,X);q.z=clamp(q.z,-Z,Z)}
 const approcher=(k,m0,m1=m0)=>{const q=T9.but,g=m0&&T9.sous(q,...m0);q.l=clamp(longueur(q)*k,T9.pres,loin());const n=m1&&T9.sous(q,...m1);if(g&&n){q.x+=g[0]-n[0];q.z+=g[1]-n[1]}tenir(q)}
 T9.remettre=()=>{if(!T9.but)return;const d=T9.depart,c=T9.but.c;Object.assign(T9.but,d,{c:c+angleDiff(d.c,c),y:T9.but.y});T9.elan=null;T9.doux=.20;foley(520,300,.05,.07)}
 T9.regarder=haut=>{if(!T9.ouverte()||!!haut===T9.leve||!T9.but)return;T9.leve=!!haut;T9.elan=null;T9.doux=.20;if(haut){T9.avant={...T9.but};Object.assign(T9.but,{p:-.16,l:max(4.6,roomNow.d*.62),x:0,z:roomNow.d*.10,y:min(2.5,roomNow.h*.74)})}else Object.assign(T9.but,T9.avant)}
 T9.viser=plan=>{if(T9.but){T9.but.y=plan==='plafond'?1.75:T9.sol;if(plan==='plafond')T9.but.p=min(T9.but.p,.86)}}
 T9.placer=()=>{
  if(!T9.ouverte()){if(T9.seance)fermer();return}
  const cle=roomNow.k+(innerWidth>innerHeight?' ':'|');if(!T9.seance||T9.salle!==cle){T9.seance=true;T9.salle=cle;T9.la=T9.leve=false;T9.depart=T9.mesurer();T9.but={...T9.depart};T9.elan=null;D9.clear()}
  if(!T9.actif()){T9.la=false;D9.clear();montrer(false);return}
  const q=T9.but,f=voulu()/zoom
  if(!T9.la){const p=toTown(a.x+focus.x,a.z+focus.z);T9.v={c:q.c+angleDiff(yaw-gateAngle,q.c),p:pitch,l:reach,x:p.x-roomNow.x,y:a.floor+1.217+focus.y+.62*high,z:p.z-roomNow.z};T9.la=true;T9.doux=.17;T9.t=t}
  const d=T9.d=clamp(t-T9.t,0,.1),v=T9.v,e=T9.elan;T9.t=t
  if(e&&!D9.size){q.c+=e.c*d;q.p=borne(q.p+e.p*d);const k=Math.exp(-d/.15);e.c*=k;e.p*=k;if(abs(e.c)+abs(e.p)<.02)T9.elan=null}
  T9.doux=D9.size?min(T9.doux,.05):T9.doux+(.05-T9.doux)*min(1,d*1.1);const k=1-Math.exp(-d/T9.doux);for(const n of ['c','p','x','y','z'])v[n]+=(q[n]-v[n])*k;v.l*=(longueur(q)/v.l)**k
  const l=T9.leve?v.l:min(v.l,max(T9.pres,rayon(v.c,v.x,v.z)/max(.08,cos(v.p)))),w=toWorld(roomNow.x+v.x,roomNow.z+v.z)
  yaw=gateAngle+v.c;pitch=v.p;reach=l;zoom=l/f;focus.x=w.x-a.x;focus.z=w.z-a.z;focus.y=v.y-a.floor-1.217-.62*high
  if(sheet)Object.assign(sheet,{yaw,zoom,pitch});else if(pastime.shot)Object.assign(pastime.shot,{yaw,pitch,zoom,x:focus.x,y:focus.y,z:focus.z})
  montrer(abs(q.c-T9.depart.c)>.05||abs(q.p-T9.depart.p)>.04||abs(longueur(q)/T9.depart.l-1)>.04||hypot(q.x,q.z)>.1)
 }
 function fermer(){const v=T9.v;if(T9.la&&v&&roomNow&&!sheet&&!speech&&!pastime){pitch=v.p;zoom=v.l/(voulu()/zoom);kept={zoom:roomNow.zoom||7.06,pitch:.30}}T9.seance=T9.la=T9.leve=false;T9.fin=t+1.5;T9.elan=null;D9.clear();montrer(false)}
 {const image=roam.draw;roam.draw=function(){T9.placer();return image.call(this)}}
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
 function toucher(e,q){if(pastime?.kind==='nid'){nidMark(q.tapis);return}const o=sheet&&nidR===roomNow?nidPouce9(e):null;if(o){closeSheet();nidStart(o)}}
 T9.manche=(x,y,d)=>{const b=T9.but;if(!b||!T9.la)return;b.c-=x*d*2.1;b.p=borne(b.p+y*d*1.1);T9.elan=null}
 T9.loupe=k=>{if(T9.but&&T9.la)approcher(k,null)}
 if(typeof document.createElement==='function'&&nidRay){
  document.addEventListener('pointerdown',e=>{if(sheet?.tab!=='amenager'||!roomNow||e.target!==C||e.button>0)return;e.stopImmediatePropagation();e.preventDefault();T9.pose(e)},true)
  document.addEventListener('pointermove',e=>{if(D9.has(e.pointerId)){e.stopImmediatePropagation();T9.glisse(e)}},true)
  for(const k of ['pointerup','pointercancel'])document.addEventListener(k,e=>{if(T9.lacher(e))e.stopImmediatePropagation()},true)
  document.addEventListener('wheel',e=>{if(!T9.la||e.target!==C)return;e.preventDefault();e.stopImmediatePropagation();T9.doux=min(T9.doux,.07);approcher(Math.exp(clamp(e.deltaY,-140,140)*.0015),[e.clientX,e.clientY])},{capture:true,passive:false})
 }
 const calque=13,voiles=new Map(),fondus=[],hauts={cour:{nord:2.4,ouest:2}};let lampes=false
 {const avant=drawRoom;drawRoom=()=>{
  avant();fondus.length=sombres.length=0;const r=roomNow,u=typeof soils==='object'&&soils.uniforms?.uReflet13;if(u)u.value=mix(u.value,T9.la?0:1,.15)
  ;if(!r||R.software||!T9.la&&t>(T9.fin??-1)){if(voiles.size)voiles.clear();return}if(voiles.salle!==r){voiles.clear();voiles.salle=r}
  const e=max(T9.d||0,1/120)/.24,o=toTown(camera.position.x,camera.position.z);for(const m of [...r.walls,...(r.hung||[])]){const haut=T9.la&&hauts[r.k]?.[m.userData.cote],[nx,nz]=m.userData.face,but=m.visible&&!(haut&&(o.x-r.x)*nx+(o.z-r.z)*nz>(nx?r.w:r.d)/2-haut)?1:0,v0=voiles.get(m)??but,v=v0+clamp(but-v0,-e,e);voiles.set(m,v);m.visible=v>=1;if(v>0&&v<1)fondus.push([m,v]);if(v<1&&r.dehors)sombres.push(m)}
  pieds(r)}}
 const traits={cour:{sud:[[-6.5,.22,-4.95,.22],[-3.45,.22,6.5,.22]],est:[[-5.5,.22,5.5,.22]],nord:[[-6.3,.2,-2.5,.2],[-2.5,.2,.3,.2],[2.1,.2,6.6,.2],[-2.3,.42,-2.3,5.6],[5.2,.42,5.2,5.6],[-2.5,5.72,5.4,5.72]],ouest:[[-5.3,.18,-2.23,.18],[-.97,.18,5.3,.18],[-5.12,.4,-5.12,5.4],[5.12,.4,5.12,5.4],[-5.3,5.5,5.3,5.5]]}}
 function pieds(r){
  const L9=traits[r.k];if(!L9||!T9.la){for(const k in traits)for(const c in rooms[k]?.pieds13||{})rooms[k].pieds13[c].visible=false;return}
  if(!r.pieds13){r.pieds13={};const n=town.children.length;for(const c in L9){const m=murDe(r,c),M=new Mason(),al=dice(613+c.length);M.at(m.x,0,m.z,m.ry,()=>{
    for(const [a,b,e,f] of L9[c])M.at((a+e)/2,0,(b+f)/2,atan2(b-f,e-a),()=>{const l=hypot(e-a,f-b)/2;craft.muret(M,-l,l,.30,.32,al,{fruit:.02})})
    if(r.k==='cour'&&c==='nord'){for(const [x,y,z,h,g] of [[-1.55,.02,4.9,.06,1],[-.46,.02,4.98,-.05,2],[-1.02,.485,4.94,.12,3],[4.45,.02,1.35,1.5,4]])M.at(x,y,z,h,()=>craft.botte13(M,{graine:g,l:1.02}));M.at(3.85,.02,4.4,0,()=>craft.meule13(M,1.0,.80,5));craft.jonchee13(M,1.2,3.0,2.6,2.2,70,8,()=>.03);M.lathe(-1.75,0,1.1,[[.30,0],[.37,.38],[.30,.78],[.27,.78],[.27,.70],[0,.70]],0x9a6a3c,3,14);for(const y of [.17,.62])M.cyl(-1.75,y,1.1,.365,.365,.05,iron,0,14)}})
    r.pieds13[c]=M.build(town,{cast:false})}for(const o of town.children.slice(n))o.userData.q=r.k}
  for(const c in r.pieds13)r.pieds13[c].visible=(voiles.get(r.murs[c])??1)<1}
 const sombres=[];{const S=R.shadowMap,rendre=S?.render;if(rendre)S.render=function(...x){if(!sombres.length||!S.autoUpdate&&!S.needsUpdate)return rendre.apply(this,x);const la=sombres.map(m=>m.visible);for(const m of sombres)m.visible=true;try{return rendre.apply(this,x)}finally{sombres.forEach((m,i)=>m.visible=la[i])}}}
 function fondre(oeil,L,v){
  const gl=R.getContext?.(),S=R.state;if(!gl||!S?.setBlending)return;if(!lampes){lampes=true;world.traverse(o=>{if(o.isLight)o.layers.enable(calque)})}
  const garde=[oeil.layers.mask,world.background,R.autoClear,R.shadowMap.autoUpdate],formes=[];for(const m of L){m.visible=true;m.traverse(o=>{if((o.isMesh||o.isPoints)&&!o.material.transparent){o.layers.enable(calque);formes.push(o)}})}
  oeil.layers.set(calque);world.background=null;R.autoClear=R.shadowMap.autoUpdate=false
  try{S.buffers.color.setMask(true);S.buffers.color.setLocked(true);gl.colorMask(false,false,false,false);R.render(world,oeil);S.buffers.color.setLocked(false);gl.colorMask(true,true,true,true)
   S.setBlending(T.NoBlending);gl.enable(gl.BLEND);gl.blendEquation(gl.FUNC_ADD);gl.blendColor(v,v,v,v);gl.blendFunc(gl.CONSTANT_ALPHA,gl.ONE_MINUS_CONSTANT_ALPHA);R.render(world,oeil)}
  finally{S.buffers.color.setLocked(false);gl.colorMask(true,true,true,true);gl.disable(gl.BLEND);S.setBlending(T.MultiplyBlending);S.setBlending(T.NoBlending);[oeil.layers.mask,world.background,R.autoClear,R.shadowMap.autoUpdate]=garde;for(const o of formes)o.layers.disable(calque);for(const m of L)m.visible=false}}
 T9.toits=(oeil,jumeaux)=>{const v=roomNow?.k==='cour'&&voiles.get(roomNow.murs.ouest);if(v>0&&v<1)fondre(oeil,jumeaux.filter(j=>j.q==='cour-toit').map(j=>j.m),ease(v))}
 {const image=roam.draw;roam.draw=function(){const r=image.call(this);if(fondus.length)fin27(()=>{for(const [m,v] of fondus)fondre(camera,[m],ease(v));fondus.length=0});return r}}
 let bouton=null,vu=false
 function montrer(on){if(on&&bouton){const o=pastime?.kind==='nid'?$('#nidBar'):document.body;if(o&&bouton.parentNode!==o)o.append(bouton)}if(on===vu)return;vu=on;if(!bouton){if(!on||typeof document.createElement!=='function'||!document.body?.append)return;bouton=make('button','');bouton.id='vue13';bouton.type='button';bouton.append(make('i','ico9 i-view'),make('span','','Vue de départ'));bouton.onclick=()=>T9.remettre();document.body.append(bouton)}bouton.hidden=!on}
}
//@@ onglets.js
'use strict'
const onglets13={zones:'#sheetTabs,.kinds,.miroir .rayons,.rayons12a,.bases12a,.genres12a,.rang9,#nidStock',voir(){}}
{
 const O=onglets13,dom=typeof document.createElement==='function'&&!!document.body&&typeof getComputedStyle==='function'&&typeof WeakMap==='function'
 O.marge=(E,i)=>E.j+(E.k>=0&&E.L[i][0]>E.L[E.k][0]+1?E.L[E.k][1]+E.e:E.L[i][0]>E.j+1?E.f:0)
 O.arrets=E=>[...new Set([0,...E.L.map(([p],i)=>clamp(p-O.marge(E,i),0,E.M)),E.M])].sort((p,q)=>p-q)
 O.lire=(E,x)=>{const {L,G,W,M,k,j,f}=E,c=L[k],u0=c?c[0]-x:0,gauche=!!c&&u0<j-.5,droite=!!c&&!gauche&&u0+c[1]>W-j+.5,avant=x>3,apres=x<M-3
  const vus=L.map(([p,l],i)=>{if(i===k)return 1;const ici=!G||G[i]===G[k],a=gauche&&ici?j+c[1]:avant?f:0,b=droite&&ici?W-j-c[1]:apres?W-f:W,u=p-x,v=u+l;return v<=(gauche&&ici?a:0)+1||u>=(droite&&ici?b:W)-1?-1:u<a-2||v>b+2?0:1});return {vus,avant,apres,gauche,droite}}
 O.placer=(E,i,x)=>{let s=x,m=1e9;for(const q of O.arrets(E)){const r=O.lire(E,q);if(r.vus[i]!==1||i===E.k&&(r.gauche||r.droite))continue;const c=abs(E.L[i][0]+E.L[i][1]/2-q-E.W/2)+abs(q-x)*.02;if(c<m){m=c;s=q}}return s}
 O.suite=(E,x,sens)=>{const P=O.arrets(E).filter(q=>sens>0?q>x+1:q<x-1);if(!P.length)return x;const loin=E.L.map(([p,l],i)=>[i,p,l]).filter(([,p,l])=>sens>0?p+l>x+E.W-(x<E.M-3?E.f:0)+2:p<x+(x>3?E.f:0)-2),p9=(sens>0?loin[0]:loin.at(-1))?.[1]
  const B=P.filter(q=>{const r=O.lire(E,q);return loin.every(([i,p])=>abs(p-p9)>1||r.vus[i]===1&&(i!==E.k||!r.gauche&&!r.droite))});return sens>0?B.at(-1)??P[0]:B[0]??P.at(-1)}
 if(dom){
  const etats=new WeakMap(),places=new Map(),attentes=new WeakMap(),calme=()=>typeof gentle!=='undefined'&&!!gentle,choisi='.on,[aria-pressed=true],[aria-selected=true]'
  const poser=(o,n,v)=>{if(o.style.getPropertyValue(n)!==v)o.style.setProperty(n,v)}
  const bords=(o,E)=>{const r=O.lire(E,o.scrollLeft);o.classList.toggle('av13',r.avant&&!r.gauche);o.classList.toggle('ap13',r.apres&&!r.droite);return r}
  const arret=o=>{const E=etats.get(o);if(!E||!o.isConnected)return;const r=bords(o,E);E.B.forEach((b,i)=>b.classList.toggle('hors13',r.vus[i]===0));o.classList.add('repos13');places.set(E.cle,E.x=o.scrollLeft)}
  const aller=(o,x,doux)=>{if(abs(o.scrollLeft-x)<1.5)arret(o);else if(doux&&!calme()){o.classList.remove('repos13');o.scrollTo({left:x,behavior:'smooth'})}else{o.scrollLeft=x;arret(o)}}
  const regler=o=>{
   const B=[...o.children].filter(b=>b.offsetWidth>0),k=B.findIndex(b=>b.matches(choisi)),W=o.clientWidth;if(!B.length||!W)return;const deux=o.id==='sheetTabs'&&B.length>7&&innerHeight>=600&&W>300;o.classList.toggle('deux13',deux)
   const l=B.map(b=>b.getBoundingClientRect().width),sig=[W,k,deux,...l.map(v=>Math.round(v*4))].join(),avant=etats.get(o),neuf=avant?.B[0]!==B[0];if(!neuf&&avant.sig===sig)return
   const S=getComputedStyle(o),e=parseFloat(S.columnGap)||0,j=parseFloat(S.paddingLeft)||0;let p=j;const L=l.map((v,i)=>{const q=[p,v];if(!deux||i%2||i===l.length-1)p+=v+e;return q}),M=max(0,o.scrollWidth-W),file=M>2&&(deux||S.display==='flex'&&S.flexWrap==='nowrap')
   if(neuf)o.classList.add('net13')
   const E={sig,B,L,G:deux?B.map((_,i)=>i%2):null,W,M,e,j,f:17,k,cle:(o.id||o.className.replace(/ ?(file13|repos13|av13|ap13|deux13)/g,''))+'|'+B.map(b=>b.textContent).join('|')};etats.set(o,E);o.classList.toggle('file13',file);poser(o,'--j13',j+'px')
   B.forEach((b,i)=>{b.classList.remove('hors13');b.style.scrollMarginLeft=file?O.marge(E,i)+'px':''});if(!file){o.classList.remove('repos13','av13','ap13');return}
   const la=places.get(E.cle);if(neuf&&la!==undefined&&abs(o.scrollLeft-la)>1)o.scrollLeft=min(la,M);const x=o.scrollLeft;aller(o,k<0?x:O.placer(E,k,x),la!==undefined);if(neuf)requestAnimationFrame(()=>requestAnimationFrame(()=>o.classList.remove('net13')))}
  O.voir=()=>{for(const o of document.querySelectorAll(O.zones))if(o.offsetParent)regler(o)}
  O.caler=o=>{const E=etats.get(o),x=o.scrollLeft;if(!E||E.M<=2)return false;aller(o,O.arrets(E).sort((p,q)=>abs(p-x)-abs(q-x))[0],true);return true}
  document.addEventListener('scroll',e=>{const o=e.target,E=o.nodeType===1&&etats.get(o);if(!E||E.M<=2||E.x!==undefined&&abs(o.scrollLeft-E.x)<1)return;E.x=undefined;o.classList.remove('repos13');bords(o,E);clearTimeout(attentes.get(o));attentes.set(o,setTimeout(()=>arret(o),130))},{capture:true,passive:true})
  document.addEventListener('click',e=>{const o=e.target,E=o.nodeType===1&&etats.get(o);if(!E||!o.classList.contains('file13'))return;const r=o.getBoundingClientRect(),sens=e.clientX>r.left+r.width/2?1:-1;aller(o,O.suite(E,o.scrollLeft,sens),true)})
  document.addEventListener('focusin',e=>{const b=e.target,o=b.parentNode,E=o?.nodeType===1&&etats.get(o);if(!E||E.M<=2)return;const i=E.B.indexOf(b);if(i>=0&&O.lire(E,o.scrollLeft).vus[i]!==1)aller(o,O.placer(E,i,o.scrollLeft),true)})
  {const avant=glisse.voir;glisse.voir=()=>{avant();O.voir()}}
  if(typeof MutationObserver==='function')for(const k of ['#boutique','#nidBar']){const n=$(k);if(n?.nodeType===1)new MutationObserver(L=>{if(L.some(m=>m.addedNodes.length))O.voir()}).observe(n,{childList:true,subtree:true})}
  document.fonts?.ready?.then?.(()=>O.voir())
 }
}
//@@ caisses.js
'use strict'
Object.assign(craft,{
 brins13(M,n,graine,lieu,{l=[.10,.28],e=.0036,droit=false,tons=[0xe9c870,0xd2a94e,0xb98f3a,0xf0d68a,0xc79c46]}={}){
  const r=dice(graine*131+7);for(let i=0;i<n;i++){const q=lieu(r,i),[x,y,z]=q,a=q[3]??r(tau),v=q[4]??r(-.10,.30),L=r(...l),c=cos(a),s=sin(a),m=L*(.45+r(.2)),p=r(-.05,.05)-L*.18;M.strand(droit?[[x,y,z],[x+c*L,y+L*v,z+s*L]]:[[x,y,z],[x+c*m-s*p,y+m*v,z+s*m+c*p],[x+c*L,y+L*v*.55-L*.10,z+s*L]],u=>e*(1-.45*u),tons[i%tons.length],9,3)}},
 lit13(M,l,p,b,graine,c=0xcfa650){const r=dice(graine*17+3),n=9,m=7,f=M.n,q=r(9);M.color(c);for(let j=0;j<=m;j++)for(let i=0;i<=n;i++){const u=i/n*2-1,v=j/m*2-1,h=(1-u**4)*(1-v**4)*b+.022*sin(u*7+q)*cos(v*6-q)+r(.012);M.vert(u*l/2,h,v*p/2,-u*.5,1,-v*.5,u*l/2,v*p/2,8,0,0,r(.78,1.06))}for(let j=0;j<m;j++)for(let i=0;i<n;i++){const a=f+j*(n+1)+i,d=a+n+1;M.tri(a,d,a+1);M.tri(a+1,d,d+1)}},
 pochoir13(M,z,forme,c,H,r){
  const coupe=(P,k,y,sens)=>{const Q=[];P.forEach((a,i)=>{const b=P[(i+1)%P.length],u=(a[1]-y)*sens>=0,v=(b[1]-y)*sens>=0;if(u)Q.push(a);if(u!==v){const t9=(y-a[1])/(b[1]-a[1]);Q.push([mix(a[0],b[0],t9),y])}});return Q}
  H.forEach(([y0,y1],k)=>{let P=coupe(coupe(forme,k,y0+.004,1),k,y1-.004,-1);if(P.length<3)return;let aire=0;P.forEach((a,i)=>{const b=P[(i+1)%P.length];aire+=a[0]*b[1]-b[0]*a[1]});if(abs(aire)<1e-5)return;if(aire>0)P=P.reverse();M.sheet(P.map(([x,y])=>[x,y,z]),mixColor(c,r()<.5?0x7a5a3a:0xf3e2c0,r(.02,.16)),11,{single:true})})},
 rose13(M,z,x,y,R0,H,r,a=0x8f2a20,b=0xead9b2){
  const P=(q,h)=>[x+q*sin(h),y+q*cos(h)];for(let i=0;i<20;i++){const h=i*tau/20,k=h+tau/20;craft.pochoir13(M,z,[P(R0*.98,h),P(R0*.98,k),P(R0*.84,k),P(R0*.84,h)],b,H,r)}
  for(const [d,l] of [[PI/4,.60],[0,.80]])for(let i=0;i<4;i++){const h=d+i*PI/2;for(const s of [-1,1])craft.pochoir13(M,z-.0006*(d?1:2),[P(0,0),P(R0*l,h),P(R0*l*.30,h+s*PI/4)],s>0?a:b,H,r)}},
 couvercle13(M,l,p,graine,ton){
  const r=dice(graine*53+3),n=4,w=(p+.03)/n,fonce=mixColor(ton,0x5a3420,.42);for(let k=0;k<n;k++){const z=-(p+.03)/2+w*(k+.5);M.box(r(-.007,.007),.014+r(-.0015,.0015),z,l+.03+r(-.012,.012),.028,w-.007,mixColor(ton,r()<.5?0x7a4a28:0xdcaa6c,r(.04,.26)),3);for(const s of [-1,1])for(const q of [-.25,.25])craft.tete13(M,s*(l/2-.14)+r(-.004,.004),.0275,z+q*w,1,1,.0095)}
  for(const s of [-1,1])M.box(s*(l/2-.14),-.014,0,.085,.026,p-.10,fonce,3)},
 caisse13(M,{l=1.1,h=.62,p=.62,graine=1,ton=0xb0743f,rangs=4,ouverte=false,fers=true,corde=0,ou=0,marque=null}={}){
  const r=dice(graine*97+11),e=.030,y0=.05,H=h-y0,hi=H/rangs,fonce=mixColor(ton,0x5a3420,.42),teinte=()=>mixColor(ton,r()<.5?0x74462a:0xdcaa6c,r(.03,.30)),clou=(x,y,z,n)=>craft.tete13(M,x,y,z,n?2:0,Math.sign(n?z:x),.0095),rangees=Array.from({length:rangs},(_,k)=>[y0+hi*k+.0035,y0+hi*(k+1)-.0035]),from=M.n
  for(const s of [-1,1])M.box(0,y0/2,s*(p/2-.10),l-.05,y0,.075,fonce,3);if(ouverte)M.box(0,y0+.012,0,l-.05,.024,p-.05,fonce,11,{skip:'u'})
  for(let k=0;k<rangs;k++){const [a,b]=rangees[k],y=(a+b)/2,q=b-a
   for(const s of [-1,1]){M.box(r(-.005,.005),y,s*(p/2-e/2),l-r(.012),q,e-r(.004),teinte(),3,{rz:r(-.004,.004)});M.box(s*(l/2-e/2),y,0,e-r(.004),q,p-2*e-.004,teinte(),3)}}
  for(const s of [-1,1]){for(const x of [-1,1]){const X=x*(l/2-(l>.7?.215:.045));M.box(X,y0+H/2,s*(p/2+.012),.082,H-.012,.026,mixColor(fonce,ton,r(.35)),3,{rz:r(-.006,.006)});for(const [a,b] of rangees)for(const q of [-.021,.021])clou(X+q+r(-.003,.003),mix(a,b,.5)+r(-.012,.012),s*(p/2+.0262),1)}
   M.box(s*(l/2+.012),y0+H*.70,0,.026,.075,p-.13,mixColor(fonce,ton,r(.35)),3);for(const q of [-1,1])clou(s*(l/2+.0262),y0+H*.70+r(-.01,.01),q*(p/2-.105),0)
   cordage11(M,souple11([[s*(l/2+.026),y0+H*.70,-.085],[s*(l/2+.046),y0+H*.68,-.080],[s*(l/2+.052),y0+H*.56,-.045],[s*(l/2+.053),y0+H*.52,0],[s*(l/2+.052),y0+H*.56,.045],[s*(l/2+.046),y0+H*.68,.080],[s*(l/2+.026),y0+H*.70,.085]],14),.021,0xc9a56b,10,4)
   for(const q of [-1,1])M.ball(s*(l/2+.032),y0+H*.70,q*.085,.017,.017,.017,0xb98f55,9,6)}
  if(fers)for(const sx of [-1,1])for(const sz of [-1,1])for(const [y,b] of [[y0+.058,0],[h-.058,1]]){const f=.106,t9=.0045,ia=0x4a4652;M.box(sx*(l/2-f/2+t9),y,sz*(p/2+t9/2),f,f,t9,ia,0);M.box(sx*(l/2+t9/2),y,sz*(p/2-f/2),t9,f,f,ia,0);for(const [u,v] of [[.030,-.028],[.080,.028]]){craft.tete13(M,sx*(l/2-u),y+v*(b?1:-1),sz*(p/2+t9),2,sz,.0105,0x6d6877);craft.tete13(M,sx*(l/2+t9),y+v*(b?1:-1),sz*(p/2-u),0,sx,.0105,0x6d6877)}}
  if(!ouverte){M.at(0,h,0,0,()=>craft.couvercle13(M,l,p,graine,ton));if(fers)for(const sx of [-1,1])for(const sz of [-1,1]){M.box(sx*(l/2-.040),h+.0305,sz*(p/2-.036),.106,.0045,.100,0x4a4652,0);for(const [u,v] of [[.018,.012],[.068,.060]])craft.tete13(M,sx*(l/2-u),h+.0325,sz*(p/2-v),1,1,.0105,0x6d6877)}}
  if(marque==='rose')craft.rose13(M,-p/2-.0015,0,y0+H*.50,H*.40,rangees,r)
  if(marque==='fleches')for(const x of [-.085,.085]){const Y=y0+H*.24,k=H*.52,c=0x24365e;craft.pochoir13(M,-p/2-.0015,[[x-.016,Y],[x+.016,Y],[x+.016,Y+k*.52],[x+.052,Y+k*.52],[x,Y+k],[x-.052,Y+k*.52],[x-.016,Y+k*.52]].map(q=>q),c,rangees,r)}
  if(marque==='mont')for(const [P9,c] of [[[[-.20,.20],[-.06,.72],[.02,.50],[.08,.60],[.20,.20]],0x2f5a48],[[[-.105,.55],[-.06,.72],[-.012,.59],[-.05,.52],[-.075,.60]],0xead9b2]])craft.pochoir13(M,-p/2-.0015-(c===0xead9b2?.0008:0),P9.map(([x,y])=>[x,y0+H*y]),c,rangees,r)
  for(let i=0;i<corde;i++){const x=ou+(corde>1?(i-.5)*.20:0),z=p/2+.016,Y=h+.028+.012,P=souple11([[x,Y+.002,0],[x,Y,z*.55],[x+.002,Y-.003,z-.03],[x,Y-.030,z+.004],[x-.003,h*.5,z+.001],[x,.045,z+.001],[x,.012,z-.045],[x,.010,0],[x,.012,-z+.045],[x,.045,-z-.001],[x+.004,h*.5,-z-.001],[x,Y-.030,-z-.004],[x,Y-.003,-z+.03],[x,Y,-z*.55],[x,Y+.002,0]],50);cordage11(M,P,.024,0xcaa468,6,4)
   for(const s of [-1,1])cordage11(M,souple11([[x,Y+.012,0],[x+s*.050,Y+.030,.030*s],[x+s*.105,Y+.020,.050*s],[x+s*.120,Y+.008,.010*s],[x+s*.060,Y+.012,-.022*s],[x,Y+.014,0]],12),.020,0xcaa468,9,3);for(const s of [-1,1])cordage11(M,souple11([[x,Y+.014,0],[x+s*.030,Y+.012,-.060],[x+s*.055,Y+.005,-.120+.02*s]],8),.020,0xcaa468,9,4);M.ball(x,Y+.014,0,.022,.018,.024,0xb98f55,9,7)}
  const bas=M.point(0,0,0).y;M.glaze(from,(X,Y)=>mix(.62,1,ease((Y-bas)/.30)))
 },
 caisseOuverte13(M,o={}){
  const {l=1,h=.58,p=.62,graine=2,ton=0xb0743f}=o;craft.caisse13(M,{...o,ouverte:true});const y=h-.075
  M.at(0,y-.035,0,0,()=>craft.lit13(M,l-.062,p-.062,.085,graine))
  craft.brins13(M,150,graine,r=>{const a=r(tau),q=sqrt(r()),x=q*cos(a)*(l/2-.05),z=q*sin(a)*(p/2-.05);return [x,y+.05*(1-q*q)+r(-.01,.02),z,r(tau),r(-.05,.55)]})
  craft.brins13(M,42,graine+1,(r,i)=>{const s=i%3,u=r(-1,1);return s<2?[u*(l/2-.08),h-.012,(s?1:-1)*(p/2-.045),(s?1:-1)*PI/2+r(-.7,.7),r(.0,.5)]:[-(l/2-.045),h-.012,u*(p/2-.08),PI+r(-.7,.7),r(.0,.5)]},{l:[.10,.20]})
  for(const [x,z,t9,k,ru] of [[-.20,-.06,.55,.10,0xa8322c],[-.08,.10,.28,.05,0x2f5f8a],[-.24,.13,.90,-.04,0xa8322c]])M.at(x,y+.085,z,t9,()=>{M.cyl(0,0,0,.030,.030,.46,0xf1e2bd,1,12);M.cyl(0,0,0,.0325,.0325,.030,ru,9,12);for(const s of [-1,1])for(const q of [.022,.013])M.lathe(0,s*.2305,0,[[q,0],[q-.005,.0004*s]],0x9a8458,0,10)},{rz:PI/2-k})
  M.at(.20,y+.085,.02,-.75,()=>{M.cyl(0,-.10,0,.034,.034,.20,0x5a2f22,9,12);M.cyl(0,.07,0,.027,.027,.15,brass,0,12);M.cyl(0,.20,0,.021,.021,.12,brass,0,12);for(const [q,b] of [[-.205,.040],[0,.038],[.145,.031],[.258,.026]])M.lathe(0,q,0,[[b-.004,-.012],[b,0],[b-.004,.012]],brass,0,12);M.disc(0,-.216,0,.032,0xbfe0ee,0,12,-1)},{rz:PI/2-.12})},
 botte13(M,{l=1.05,h=.48,p=.52,graine=5}={}){
  const r=dice(graine*71+5),from=M.n,n=12,K=Array.from({length:n},(_,i)=>{const u=(i+.5)/n*2-1;return (1-.13*u**6-(abs(abs(u)-.46)<.09?.055:0))*r(.965,1.02)}),kx=x=>K[clamp(floor((x/l+.5)*n),0,n-1)],H9=i=>h*K[i],ton=()=>mixColor(0xcfa650,r()<.5?0x9a742a:0xecd083,r(.05,.45))
  const anneau=k=>{const H=h*k,P=p*k/2,c=.062;return [[c,-P],[H-c,-P],[H,-P+c],[H,P-c],[H-c,P],[c,P],[0,P-c],[0,-P+c]]},d=l/n/2,X9=i=>(i+.5)/n*l-l/2
  for(let i=0;i<n;i++){const Q=anneau(K[i]),x=X9(i),q=r(-.008,.008);M.color(ton());Q.forEach(([y,z],a)=>{const [y2,z2]=Q[(a+1)%8],ny=z2-z,nz=-(y2-y),f=M.n;for(const [X,Y,Z,v] of [[x-d,y,z,0],[x+d,y,z,0],[x+d,y2,z2,1],[x-d,y2,z2,1]])M.vert(X,Y,Z,0,ny,nz,(X+q)*3.2,((a+v)*.17+q*9)*3.2,8,0,0,.9+.16*(Y/h));M.quad(f,f+3,f+2,f+1)})
   for(const s of [-1,1]){const w=K[i+s];if(w!==undefined&&w>=K[i])continue;const B=w===undefined?null:anneau(w),f=M.n;if(!B){M.vert(x+s*d,H9(i)/2,0,s,0,0,H9(i)*1.6,0,8,0,0,.86);Q.forEach(([y,z])=>M.vert(x+s*d,y,z,s,0,0,y*3.2,z*3.2,8,0,0,.92));for(let a=0;a<8;a++)s>0?M.tri(f,f+1+a,f+1+(a+1)%8):M.tri(f,f+1+(a+1)%8,f+1+a);continue}
    Q.forEach(([y,z],a)=>{M.vert(x+s*d,y,z,s,0,0,y,z,8,0,0,.80);M.vert(x+s*d,B[a][0],B[a][1],s,0,0,y,z,8,0,0,.62)});for(let a=0;a<8;a++){const u=f+a*2,v=f+(a+1)%8*2;s>0?M.quad(u,v,v+1,u+1):M.quad(u,u+1,v+1,v)}}}
  const T9=[0xe9c870,0xd2a94e,0xb98f3a,0xf0d68a,0xa88030,0xdcb75c]
  craft.brins13(M,200,graine,(r,i)=>{const s=i%3,x=r(-.49,.44)*l,k=kx(x),d=r()<.5?0:PI;return s===0?[x,h*k+r(-.004,.006),r(-.42,.42)*p*k,r()<.7?d+r(-.35,.35):r(tau),r(-.02,.07)]:[x,h*k*r(.08,.92),(s===1?1:-1)*(p*k/2+r(-.003,.006)),d+(s===1?1:-1)*(d?-1:1)*r(-.01,.12),r(-.55,.55)]},{l:[.07,.21],e:.0040,droit:true,tons:T9})
  craft.brins13(M,64,graine+9,(r,i)=>{const s=i%2?1:-1;return [s*l*.485,h*r(.08,.86),r(-.42,.42)*p,(s>0?0:PI)+r(-.6,.6),r(-.45,.30)]},{l:[.05,.15],tons:T9})
  for(const s of [-1,1]){const x=s*l*.23,k=kx(x),Y=h*k+.004,z=p*k/2+.004;cordage11(M,souple11([[x,Y,0],[x,Y-.002,z*.72],[x,Y-.045,z-.008],[x,h*.5,z],[x,.045,z-.008],[x,.004,0],[x,.045,-z+.008],[x,h*.5,-z],[x,Y-.045,-z+.008],[x,Y-.002,-z*.72],[x,Y,0]],26),.013,0x7d5230,9,3);M.ball(x,Y+.006,.02,.012,.010,.016,0x6d4428,9,6)}
  const bas=M.point(0,0,0).y;M.glaze(from,(X,Y)=>mix(.66,1,ease((Y-bas)/.26)))},
 meule13(M,R0,h,graine){const from=M.n;M.ball(0,-.02,0,R0,h,R0*.92,0xcfa650,8,15,{bump:.12,cap:PI*.52,shade:.3});M.ball(R0*.55,-.02,R0*.42,R0*.55,h*.5,R0*.5,0xc39a44,8,11,{bump:.14,cap:PI*.52,shade:.3})
  craft.brins13(M,190,graine,r=>{const a=r(tau),q=sqrt(r())*.98,y=h*sqrt(max(0,1-q*q));return [q*R0*sin(a),y*.98,q*R0*.92*cos(a),PI/2-a+r(-.9,.9),r(-.35,.25)-q*.45]},{l:[.10,.30],e:.0042});craft.jonchee13(M,0,0,R0*1.5,R0*1.4,50,graine+3);const bas=M.point(0,0,0).y;M.glaze(from,(X,Y)=>mix(.66,1,ease((Y-bas)/.4)))},
 jonchee13(M,x0,z0,rx,rz,n,graine,sol=()=>0){craft.brins13(M,n,graine,r=>{const a=r(tau),q=sqrt(r())*(.35+.65*r()),x=x0+q*rx*cos(a),z=z0+q*rz*sin(a);return [x,sol(x,z)+.008+r(.012),z,r(tau),r(-.02,.05)]},{l:[.08,.24]})}
})
//@@ plumes.js
'use strict'
const plumes13={haut:.34,vol:.33}
{
 const G=plumes13,U={uT:{value:0}};let forme=null,peau=null
 const batir=()=>{const P=[],N=[],Q=[],I=[],H=G.haut,m=(x,y,z,nx,ny,nz,q,f,o)=>{const l=hypot(nx,ny,nz)||1;P.push(x,y,z);N.push(nx/l,ny/l,nz/l);Q.push(q,f,o);return P.length/3-1}
  const R=q=>[.030*sin(PI*q*.95),q*H,.028*q-.055*q*q],large=q=>sin(PI*clamp((q-.19)/.81*.92+.055))**.60
  const NB=20,fente={'1/6':.05,'1/7':.02,'-1/10':.055,'-1/11':.02,'-1/3':.03};for(const s of [1,-1])for(let i=0;i<NB;i++){const q0=.19+.785*i/NB,e=.785/NB,W=(s>0?.060:.047)*large(min(.985,q0+.09)),bas=fente[s+'/'+i]||0,rang=[]
   for(let k=0;k<=3;k++){const u=k/3,q=q0+(.165-.055*u)*u-bas*u,[x,y,z]=R(min(1,q)),w=W*u,l=e*(k===3?.62:1.55)*H,creux=-.26*w*w/.060+(i%2?.0009:-.0009)*u,n=[s*(.50*u+.08),(i%2?.17:-.07)-1.6*bas,-1];const a=m(x+s*w,y+(i%3===1?.002*u:0),z+creux,...n,q,s*u,0),b=m(x+s*w*.985,y+l,z+creux-.0012,...n,q+e,s*u,0);rang.push([a,b])}
   for(let k=0;k<3;k++){const [a,b]=rang[k],[c,d]=rang[k+1];I.push(a,c,b,b,c,d)}}
  {const n=9,c=5;let avant=null;for(let i=0;i<=n;i++){const q=i/n*1.0,[x,y,z]=R(q),r=mix(.0062,.0010,q**.8)*(i===0?.5:1),L=[];for(let j=0;j<c;j++){const h=j*tau/c;L.push(m(x+r*cos(h),y,z+r*sin(h),cos(h),.05,sin(h),q,0,1))}if(avant)for(let j=0;j<c;j++){const k=(j+1)%c;I.push(avant[j],L[j],avant[k],avant[k],L[j],L[k])}avant=L}}
  const n0=I.length;for(const o of [2,3]){const b=P.length/3;for(const [x,y] of [[-1,-1],[1,-1],[1,1],[-1,1]])m(x,y,0,0,1,0,x,y,o);I.push(b,b+1,b+2,b,b+2,b+3)}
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
const trace13={on:true,x0:-54,z0:17,pas:.4,nx:288,nz:186,pret:false,refaits:0,corps:.5}
{
 const X=trace13,{x0,z0,pas,nx,nz,corps}=X,N=nx*nz,LOIN=65535,D3=2.2
 const dk=[1,-1,nx,-nx,nx+1,nx-1,1-nx,-nx-1]
 X.douces=[{x:square.x,z:square.z,r:3.5}]
 let D=new Float32Array(N),D2=new Float32Array(N)
 const dedans=new Uint8Array(N),lot=new Int32Array(N),pile=new Int32Array(N)
 let vuN=-1,vuDer=null,vuZ=-1
 const change=()=>solids.length!==vuN||solids[solids.length-1]!==vuDer||zones.length!==vuZ
 const distance=(s,x,z)=>{let dx=x-s.x,dz=z-s.z;if(s.r)return hypot(dx,dz)-s.r;if(s.c!==undefined){const u=dx*s.c-dz*s.s;dz=dx*s.s+dz*s.c;dx=u}dx=abs(dx)-s.w;dz=abs(dz)-s.d;return dx>0&&dz>0?hypot(dx,dz):max(dx,dz)}
 const boite=q=>{if(q.poly){let a=1e9,b=-1e9,c=1e9,d=-1e9;for(const [x,z] of q.poly){a=min(a,x);b=max(b,x);c=min(c,z);d=max(d,z)}return [a,b,c,d]}if(q.c!==undefined){const r=hypot(q.w,q.d);return [q.x-r,q.x+r,q.z-r,q.z+r]}if(q.r)return [q.x-q.r,q.x+q.r,q.z-q.r,q.z+q.r];if(q.curve)return [-q.w,1.5+q.w,q.z0,q.z1];return [q.x0,q.x1,q.z0,q.z1]}
 function* dessiner(){
  const n0=solids.length,d0=solids[n0-1],z9=zones.length;let k9=0;D2.fill(D3);dedans.fill(0)
  for(const q of zones){if(q.seuil||q.room)continue;const [a,b,c,d]=boite(q),i0=max(0,floor((a-x0)/pas)),i1=min(nx-1,floor((b-x0)/pas)),j0=max(0,floor((c-z0)/pas)),j1=min(nz-1,floor((d-z0)/pas))
   for(let j=j0;j<=j1;j++){for(let i=i0;i<=i1;i++){const k=j*nx+i;if(!dedans[k]&&inside(q,x0+(i+.5)*pas,z0+(j+.5)*pas,0))dedans[k]=1}if((k9+=i1-i0)>900){k9=0;yield}}}
  const poser=(s,doux=-9)=>{if(s.x<-62)return;const R=(s.r||hypot(s.w,s.d))+D3,i0=max(0,floor((s.x-R-x0)/pas)),i1=min(nx-1,floor((s.x+R-x0)/pas)),j0=max(0,floor((s.z-R-z0)/pas)),j1=min(nz-1,floor((s.z+R-z0)/pas))
   for(let j=j0;j<=j1;j++)for(let i=i0;i<=i1;i++){const k=j*nx+i;if(!dedans[k])continue;const e=max(doux,distance(s,x0+(i+.5)*pas,z0+(j+.5)*pas));if(e<D2[k])D2[k]=e}k9+=(i1-i0)*(j1-j0)}
  for(let i=0;i<n0&&i<solids.length;i++){poser(solids[i]);if(k9>2600){k9=0;yield}}
  spots.forEach(([x,z],k)=>poser({x,z,r:k===2?1.16:.56}))
  for(const q of X.douces)poser(q,corps+.02)
  for(let k=0;k<N;k++)if(!dedans[k])D2[k]=0;yield
  lot.fill(0);let num=0;for(let k=0;k<N;k++)if(D2[k]>=corps&&!lot[k]){let h=0;pile[h++]=k;lot[k]=++num;while(h){const c=pile[--h];for(let j=0;j<4;j++){const m=c+dk[j];if(m>=0&&m<N&&!lot[m]&&D2[m]>=corps){lot[m]=num;pile[h++]=m}}}if((k9+=1)%40===39)yield}
  const D9=D;D=D2;D2=D9;X.pret=true;X.refaits++;vuN=n0;vuDer=d0;vuZ=z9
 }
 const caseEn=(x,z)=>{const i=floor((x-x0)/pas),j=floor((z-z0)/pas);return i<0||j<0||i>=nx||j>=nz?-1:j*nx+i},cx=k=>x0+(k%nx+.5)*pas,cz=k=>z0+(floor(k/nx)+.5)*pas
 X.caseEn=caseEn;X.lotDe=k=>k<0?0:lot[k];X.centre=k=>[cx(k),cz(k)]
 const large=X.large=(x,z)=>{const u=(x-x0)/pas-.5,v=(z-z0)/pas-.5,i=floor(u),j=floor(v);if(z<17.6)return hypot(x,z)<19?D3:0;if(i<0||j<0||i>=nx-1||j>=nz-1)return 0;const k=j*nx+i,a9=u-i,b9=v-j;return (D[k]*(1-a9)+D[k+1]*a9)*(1-b9)+(D[k+nx]*(1-a9)+D[k+nx+1]*a9)*b9}
 const F=X.pasDe=new Uint16Array(N).fill(LOIN),suite=new Int32Array(N),avant=new Int32Array(N),seau=new Int32Array(64)
 let buts=null,compte=null
 const peine=d=>d<.62?2.6:d<.85?1.7:d<1.15?.8:d<1.5?.3:0
 const franchie=k=>k>=0&&k<N&&D[k]>=corps
 const proche=(x,z,ok)=>{const i0=floor((x-x0)/pas),j0=floor((z-z0)/pas);let best=1e9,out=-1;for(let b9=-9;b9<=9;b9++)for(let a9=-9;a9<=9;a9++){const i=i0+a9,j=j0+b9;if(i<0||j<0||i>=nx||j>=nz)continue;const k=j*nx+i;if(D[k]<corps||ok&&!ok(k))continue;const X9=cx(k),Z9=cz(k),d=hypot(X9-x,Z9-z);if(d>=best)continue;const n=d+(d>.7&&!degage(x,z,X9,Z9)?2.4:0);if(n<best){best=n;out=k}}return out}
 const degage=(ax,az,bx,bz)=>{const L=hypot(bx-ax,bz-az),n=Math.ceil(L/.3);for(let i=1;i<n;i++)if(large(mix(ax,bx,i/n),mix(az,bz,i/n))<.06)return false;return true}
 const loin13=(x,z,l)=>{let best=1e9,out=-1;for(let k=0;k<N;k++)if(lot[k]===l){const d=hypot(cx(k)-x,cz(k)-z);if(d<best){best=d;out=k}}return out}
 function* compter(g){
  F.fill(LOIN);seau.fill(-1);if(g<0){X.but=-1;return}
  const mettre=(k,c)=>{const s=c&63,h=seau[s];suite[k]=h;avant[k]=-1-s;if(h>=0)avant[h]=k;seau[s]=k},oter=k=>{const p=avant[k],n=suite[k];if(p<0)seau[-1-p]=n;else suite[p]=n;if(n>=0)avant[n]=p}
  F[g]=0;mettre(g,0);let c=0,vide=0,k9=0;while(vide<64){const k=seau[c&63];if(k<0){c++;vide++;continue}vide=0;oter(k)
   for(let j=0;j<8;j++){const d=dk[j],m=k+d;if(!franchie(m))continue;if(j>3){const e=d>0?nx:-nx;if(D[k+e]<corps*.8||D[m-e]<corps*.8)continue}const v=c+Math.round((j>3?14:10)*(1+peine(D[m])));if(v<F[m]){if(F[m]!==LOIN)oter(m);F[m]=v;mettre(m,v)}}
   if(++k9>2200){k9=0;yield}}
  X.but=g}
 X.but=-1
 X.viser=(x,z,ici=null)=>{const l=ici&&X.pret?lot[proche(ici.x,ici.z)]||0:buts?.[3]||0;if(!buts||hypot(x-buts[0],z-buts[1])>.5||buts[2]!==X.refaits||l&&l!==buts[3]){buts=[x,z,X.refaits,l,ici?[ici.x,ici.z]:null];compte=null;X.sait=false;X.demande=true}}
 function* oeuvre(){
  if(change()||!X.pret)yield* dessiner()
  if(X.demande&&buts){X.demande=false;buts[2]=X.refaits;if(buts[4]){const k=proche(...buts[4]);buts[3]=k<0?0:lot[k]}const l=buts[3];let g=proche(buts[0],buts[1],l?k=>lot[k]===l:null);if(g<0&&l)g=loin13(buts[0],buts[1],l);yield* compter(g);X.sait=true;X.tours=(X.tours||0)+1}
 }
 X.avancer=(ms=1.2)=>{if(!builtTown)return false;if(!compte&&(change()||!X.pret||X.demande)){if(change()&&buts&&X.pret)X.demande=true;compte=oeuvre()}
  if(compte){const de=performance.now();while(compte){if(compte.next().done){compte=null;break}if(performance.now()-de>ms)break}}
  return !!X.sait&&!X.demande}
 X.finir=()=>{for(let i=0;i<4&&!X.avancer(1e9);i++);return !!X.sait}
 X.reste=(x,z)=>{const k=proche(x,z,q=>F[q]<LOIN);return k<0?-1:F[k]/10*pas}
 const MAX=620,bx=new Float32Array(MAX),bz=new Float32Array(MAX),qx=new Float32Array(MAX),qz=new Float32Array(MAX)
 const voit=(ax,az,X9,Z9,r)=>{const L=hypot(X9-ax,Z9-az),n=Math.ceil(L/.3);for(let i=1;i<=n;i++)if(large(mix(ax,X9,i/n),mix(az,Z9,i/n))<r)return false;return true}
 X.suivre=(x,z,L,fin=null,serre=0)=>{
  const lice=z<17.6,vers13=fin&&fin[1]<17.6;if(lice&&vers13){L.x[0]=x;L.z[0]=z;L.x[1]=fin[0];L.z[1]=fin[1];L.n=2;L.long=hypot(fin[0]-x,fin[1]-z);return true}
  let k=lice?caseEn(0,18.4):caseEn(x,z);if(k<0||F[k]===LOIN||!franchie(k))k=proche(x,z,q=>F[q]<LOIN);if(k<0)return false
  let n=0;bx[n]=x;bz[n++]=z;if(lice){if(z<8.6){bx[n]=0;bz[n++]=9.6}for(let u=max(10.2,z+.6);u<18;u+=.6){bx[n]=0;bz[n++]=u}}if(hypot(cx(k)-x,cz(k)-z)>.35){bx[n]=cx(k);bz[n++]=cz(k)}
  for(let i=0;i<MAX-4&&F[k]>0;i++){let m=k,v=F[k];for(let j=0;j<8;j++){const q=k+dk[j];if(q<0||q>=N||F[q]>=v)continue;if(j>3){const d=dk[j],e=d>0?nx:-nx;if(D[k+e]<corps*.8||D[q-e]<corps*.8)continue}v=F[q];m=q}if(m===k)break;k=m;bx[n]=cx(k);bz[n++]=cz(k)}
  if(vers13)for(let u=17.6;u>max(9.6,fin[1]+.3);u-=.6){bx[n]=0;bz[n++]=u}
  if(fin&&hypot(bx[n-1]-fin[0],bz[n-1]-fin[1])>.25){bx[n]=fin[0];bz[n++]=fin[1]}else if(fin){bx[n-1]=fin[0];bz[n-1]=fin[1]}
  let m=0,i=0;qx[m]=bx[0];qz[m++]=bz[0];while(i<n-1){let j=i+1,bon=i+1,mince=9;for(;j<n&&j<i+140;j++){mince=min(mince,large(bx[j],bz[j]));if(j>i+1&&!voit(bx[i],bz[i],bx[j],bz[j],min(1.02,max(corps*.96,mince-.03))))break;bon=j}i=bon;qx[m]=bx[i];qz[m++]=bz[i]}
  let s=0,r=0;L.x[0]=qx[0];L.z[0]=qz[0];r=1;const pas9=.5,CAP=L.x.length;let reste=pas9;for(let j=1;j<m;j++){const ax=qx[j-1],az=qz[j-1],l=hypot(qx[j]-ax,qz[j]-az);let u=reste;while(u<=l&&r<CAP-1){L.x[r]=ax+(qx[j]-ax)*u/l;L.z[r++]=az+(qz[j]-az)*u/l;u+=pas9}reste=u-l;s+=l}
  if(hypot(L.x[r-1]-qx[m-1],L.z[r-1]-qz[m-1])>.18&&r<CAP)r++;L.x[r-1]=qx[m-1];L.z[r-1]=qz[m-1];L.n=r;L.long=s
  X.assouplir(L,serre||26);egaliser(L,CAP);return true}
 const egaliser=(L,CAP)=>{const x=L.x,z=L.z,n=min(L.n,MAX);for(let i=0;i<n;i++){bx[i]=x[i];bz[i]=z[i]}let r=1,reste=.5,s=0;for(let i=1;i<n;i++){const dx=bx[i]-bx[i-1],dz=bz[i]-bz[i-1],l=hypot(dx,dz);let u=reste;while(u<=l&&r<CAP-1){x[r]=bx[i-1]+dx*u/l;z[r++]=bz[i-1]+dz*u/l;u+=.5}reste=u-l;s+=l}
  if(hypot(x[r-1]-bx[n-1],z[r-1]-bz[n-1])>.18&&r<CAP)r++;x[r-1]=bx[n-1];z[r-1]=bz[n-1];L.n=r;L.long=s
  L.net=r-1;for(let i=max(2,r-10);i<r;i++)if(z[i]>18&&large(x[i],z[i])<corps*.86){L.net=i-1;break}}
 X.assouplir=(L,tours,de=1,a9=L.n-1)=>{const x=L.x,z=L.z;for(let q=0;q<tours;q++)for(let i=max(1,de);i<min(a9,L.n-1);i++){
   let u=(x[i-1]+x[i+1])/2-x[i],v=(z[i-1]+z[i+1])/2-z[i],X9=x[i]+u*.72,Z9=z[i]+v*.72;const d=large(X9,Z9)
   if(d<1.2){const e=.3;let gx=large(X9+e,Z9)-large(X9-e,Z9),gz=large(X9,Z9+e)-large(X9,Z9-e);const g=hypot(gx,gz);if(g>.02){const p=(1.2-d)*.34/g;X9+=gx*p;Z9+=gz*p}}
   if(large(X9,Z9)>=min(corps,large(x[i],z[i]))){x[i]=X9;z[i]=Z9}}}
 const L9={x:new Float32Array(560),z:new Float32Array(560),n:0},carrefours=way
 X.ancien=carrefours
 way=(de,vers9)=>{
  if(roomNow||!builtTown||vers9.x<-60||!X.on)return carrefours(de,vers9)
  X.viser(vers9.x,max(17.8,vers9.z),de);if(!X.finir()||!X.suivre(de.x,de.z,L9,[vers9.x,vers9.z]))return carrefours(de,vers9)
  const P=[[de.x,de.z]];let i=0;while(i<L9.n-1){let j=i+1;while(j+1<L9.n&&j-i<40&&voit(L9.x[i],L9.z[i],L9.x[j+1],L9.z[j+1],corps*.98)&&ecart(L9,i,j+1)<.32)j++;P.push([L9.x[j],L9.z[j]]);i=j}
  return P}
 const ecart=(L,i,j)=>{const ax=L.x[i],az=L.z[i],dx=L.x[j]-ax,dz=L.z[j]-az,l=hypot(dx,dz)||1;let e=0;for(let k=i+1;k<j;k++)e=max(e,abs((L.x[k]-ax)*dz-(L.z[k]-az)*dx)/l);return e}
}
//@@ guide.js
'use strict'
const guide13={on:true,pas:-1,vu:false,pret:false,fil:null,marque:null,presence:0,nuit:0,
 dessins:'lys combat parole bourse forge brioche quintaine poisson poing don clef coupe porte patte lanterne heaume cape mortier chope plume fer laurier livre lettre pousse ancre maison parchemin epee tambour main gant plastron jambes ecu cimier arc feuille'.split(' '),
 emaux:{lys:0x23479a,combat:0x9c1f19,parole:0x23479a,bourse:0x2f6b3c,forge:0x3d3a56,brioche:0x8a4a16,quintaine:0x1f6a72,poisson:0x1f5a8a,poing:0x9c4a16,don:0x5d2f7c,clef:0x2f6b3c,coupe:0x9c1f19,porte:0x23479a,patte:0x8a4a16,lanterne:0x2a2450,heaume:0x23479a,cape:0x5d2f7c,mortier:0x2f6b3c,chope:0x8a4a16,plume:0x23479a,fer:0x8a4a16,laurier:0x9c1f19,livre:0x5d2f7c,lettre:0x1f6a72,pousse:0x2f6b3c,ancre:0x1f5a8a,maison:0x2f6b3c,parchemin:0x9c1f19,epee:0x9c1f19,tambour:0x9c4a16,main:0x1f6a72,gant:0x3d3a56,plastron:0x3d3a56,jambes:0x3d3a56,ecu:0x9c1f19,cimier:0x9c1f19,arc:0x2f6b3c,feuille:0x8a4a16}}
{
 const G=guide13,X=trace13,dom=typeof document.createElement==='function'&&!!document.body&&typeof document.body.append==='function'
 const lieux13={forge:'forge',heaumier:'heaume',tailleur:'cape',menagerie:'patte',registre:'plume',boulangerie:'brioche',apothicaire:'mortier',taverne:'chope',contrats:'parchemin',logis:'clef',tournoi:'coupe',galascene:'coupe',galalice:'coupe',peche:'poisson',quintaine:'quintaine',lecon:'epee',honneur:'laurier',livre12:'livre',statue12:'laurier',boite12:'lettre',terres:'porte'}
 const dessinDe=o=>lieux13[o.id]||(/^bien-|^chez-/.test(o.id)?'maison':/^magasin-/.test(o.id)?'ancre':/^lit12/.test(o.id)?'pousse':'')
 let devine=null,devineQuoi=''
 G.devine=o=>{if(o.quoi)return o.quoi;if(o===devine)return devineQuoi;devine=o;devineQuoi='lys'
  for(const L of [shops,doors])for(const s of L)if(abs(s.x-o.x)<.3&&abs(s.z-o.z)<.3){const q=dessinDe(s);if(q)return devineQuoi=q}
  if(folk.some(n=>n.name===o.name))return devineQuoi='parole';const b=typeof biens11==='object'&&/moulin|hôtel|tour|grange|halle|pont/i.test(o.name||'')?'maison':'';return devineQuoi=b||devineQuoi}
 const CAP=560,neuf=()=>({x:new Float32Array(CAP),z:new Float32Array(CAP),n:0,long:0,net:0,i:0,s:0,s0:0,base:0,front:0,force:0,ecart:0,fin:0,vit:0})
 let vif=neuf(),vieux=neuf(),but=null,butX=0,butZ=0,tours=-1,perdu=0,arret=0,calme13=0,instant=0
 G.vif=()=>vif
 const situer=F=>{let best=1e9,s=F.s,k9=F.i;const a9=max(0,F.i-8),b9=min(F.n-2,F.i+16);for(let i=a9;i<=b9;i++){const x=F.x[i],z=F.z[i],dx=F.x[i+1]-x,dz=F.z[i+1]-z,l=dx*dx+dz*dz||1e-6,u=clamp(((here.x-x)*dx+(here.z-z)*dz)/l),d=hypot(x+dx*u-here.x,z+dz*u-here.z);if(d<best-1e-4){best=d;s=(i+u)*.5;k9=i}}F.i=k9;F.s=s;F.ecart=best}
 const bout=F=>max(.4,min((F.net??F.n-1)*.5,F.long-(goal&&goal.pres!==undefined?goal.pres:.95)))
 const chercher=(force)=>{
  const N=vieux;if(!X.suivre(here.x,here.z,N,[goal.x,goal.z]))return false
  let pareil=!force&&vif.n>2&&vif.force>.05;if(pareil){const d=round13(vif.s/.5);for(let k=4;k<26&&pareil;k+=3){const i=min(N.n-1,k),j=min(vif.n-1,d+k);if(hypot(N.x[i]-vif.x[j],N.z[i]-vif.z[j])>.9)pareil=false}}
  const M=vif;vif=N;vieux=M;Object.assign(vif,{i:0,s:0,s0:0,ecart:0,vit:M.vit});if(pareil){vif.base=M.base+M.s0;vif.front=M.front;vif.force=M.force;vieux.force=0}else{vif.base=0;vif.front=0;vif.force=0}
  if(pareil)epouser(vif,vieux);for(let q=pareil?5:18;q--;)onduler(vif,.1)
  vif.fin=bout(vif);perdu=0;return true}
 const round13=v=>floor(v+.5)
 const epouser=(N,M)=>{const d=round13(M.s/.5);for(let i=1;i<min(N.n-2,60);i++){let best=1.4,X9=0,Z9=0;for(let j=max(0,d+i-5);j<min(M.n-1,d+i+5);j++){const x=M.x[j],z=M.z[j],dx=M.x[j+1]-x,dz=M.z[j+1]-z,u=clamp(((N.x[i]-x)*dx+(N.z[i]-z)*dz)/(dx*dx+dz*dz||1e-6)),e=hypot(x+dx*u-N.x[i],z+dz*u-N.z[i]);if(e<best){best=e;X9=x+dx*u;Z9=z+dz*u}}
  if(best>=1.4)return;const w=1-ease(clamp((i-44)/14)),x=mix(N.x[i],X9,w),z=mix(N.z[i],Z9,w);if(X.large(x,z)>=X.corps*.9||z<17.6){N.x[i]=x;N.z[i]=z}}}
 const gx=new Float32Array(28),gz=new Float32Array(28),gr=new Float32Array(28);let ng=0
 const passants13=()=>{ng=0;const mettre=(x,z,r)=>{if(ng>27||abs(x-here.x)>17||abs(z-here.z)>17||hypot(x-goal.x,z-goal.z)<1.3||hypot(x-here.x,z-here.z)<.8)return;gx[ng]=x;gz[ng]=z;gr[ng++]=r}
  for(let i=0;i<folk.length;i++){const n=folk[i];if(!n.absent&&n.x>-60)mettre(n.x,n.z,(n.r||.34)+.72)}for(let i=0;i<invites.length;i++)mettre(invites[i][0],invites[i][1],invites[i][2]+.62)
  if(typeof recit==='object'){const o=recit.acteur?.();if(o)mettre(o.x,o.z,1.1)}}
 const onduler=(F,dt)=>{const k=min(1,dt*5.5),a9=F.i+3,b9=min(F.n-4,F.i+58);passants13()
  for(let i=a9;i<b9;i++){let x=F.x[i],z=F.z[i],u=((F.x[i-1]+F.x[i+1])/2-x)*.6*k,v=((F.z[i-1]+F.z[i+1])/2-z)*.6*k
   for(let q=0;q<ng;q++){const dx=x-gx[q],dz=z-gz[q],R9=gr[q];if(abs(dx)>=R9||abs(dz)>=R9)continue;const d=hypot(dx,dz);if(d>=R9)continue;if(d<.05){u+=(F.z[i+1]-F.z[i-1])*k*.4;v-=(F.x[i+1]-F.x[i-1])*k*.4}else{u+=dx/d*(R9-d)*.55*k;v+=dz/d*(R9-d)*.55*k}}
   const d=X.large(x,z);if(d<1.1&&z>17.6){const e=.3,p=X.large(x+e,z)-X.large(x-e,z),q=X.large(x,z+e)-X.large(x,z-e),g=hypot(p,q);if(g>.02){u+=p/g*(1.1-d)*.25*k;v+=q/g*(1.1-d)*.25*k}}
   const l=hypot(u,v),m=2.2*dt;if(l>m){u*=m/l;v*=m/l}x+=u;z+=v;if(X.large(x,z)>=min(X.corps*.95,d)||z<17.6){F.x[i]=x;F.z[i]=z}}}
 const NS=132,NL=5,NE=26,NV=NS*NL*2+NE*4,LARGE=[-1,-.5,0,.5,1],pasDe=k=>k*.19+.0011*k*k-1.1,OUVRE=1.0,FERME0=4.4,FERME1=12.6
 const glsl={}
 G.glsl=glsl
 glsl.filV=`attribute vec4 quoi;attribute vec2 coin;uniform vec4 uFil[2];varying vec4 vQ;varying vec2 vC;varying vec4 vF;
void main(){vQ=quoi;vC=coin;vF=quoi.w>.5&&quoi.w<1.5?uFil[1]:uFil[0];vec4 mv=modelViewMatrix*vec4(position,1.);
 if(quoi.w>1.5)mv.xy+=coin*quoi.y;
 gl_Position=vF.y<.004?vec4(2.,2.,2.,1.):projectionMatrix*mv;}`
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
 // Trois finesses : plus c'est loin, plus les feuilles s'allongent et s'espacent ; l'\u0153il rasant les voit toutes pareilles.
 float D=9.,nv=0.;for(int i=0;i<3;i++){float n=float(i),L=i==0?1.5:i==1?3.:6.,k=(i==0?1.-S(7.,11.,u):i==1?S(7.,11.,u)*(1.-S(17.,24.,u)):S(17.,24.,u));if(k<.02)continue;
  float f=(fract(flot/L)-.86)*L;if(f>.14*L)f-=L;vec2 q=feuille(f,y,(i==0?.66*serre:i==1?1.25:2.5)*(.55+.45*k),(i==0?.46*serre:i==1?.54:.62)*k,(i==0?.27*serre:i==1?.52:1.1)*k);if(q.x<D){D=q.x;nv=q.y;}}
 float ph=flot*4.18879,ech=1.+u*.05,am=.066*ech*(1.-S(9.,16.,u)),ep=.0165*ech,o=abs(sin(ph)*am);
 float tige=abs(y-o)-ep,d=min(D,tige),fo=D<=tige?1.:0.;
 float onde=exp(-pow((fract((s-uT*6.)/11.)-.5)*8.5,2.)),nait=exp(-pow((u-front+.8)*1.3,2.));onde=max(onde*(.35+.65*uPres),nait*1.4);
 float lisse=max(d,0.),halo=exp(-lisse*lisse/(.030*ech)),lit=(1.-S(g*.6,g+.12,abs(t)))*S(.02,.30,g),pres=uPres;
 vec3 c=mix(AMBRE,OR,S(.010,-.040,d));float haut=S(-.25,1.,nv)*fo;c=mix(c,CLAIR,clamp(haut*.80+onde*.50+(1.-fo)*.25,0.,1.));c*=1.-.34*exp(-pow((nv+.12)/.15,2.))*fo;
 // Du fond vers l'\u0153il : l'ombre qui détache la feuille du pavé, le cerne d'encre, la feuille d'or ; puis la lumière qui passe.
 float A=exp(-lisse*lisse/(.010*ech))*(.30+.16*uNeige)*G*(.55+.45*pres);vec3 q=ENCRE*.5*A;
 float e=net(d-.030*sqrt(ech))*(.72+.18*uNeige)*G*(.72+.28*pres);q=ENCRE*e+q*(1.-e);A=e+A*(1.-e);
 e=net(d)*G*(.74+.26*pres);q=c*e+q*(1.-e);A=e+A*(1.-e);
 q+=OR*(halo*(.20+.46*onde)+lit*(.045+.14*onde))*G*(.35+.65*pres)*(.62+.50*uNuit);
 gl_FragColor=vec4(q,A);}`
 glsl.marV=`attribute vec4 part;uniform float uT,uR,uH,uBan,uTour,uVoit,uGros,uPsi,uVoile;uniform vec3 uSwing;varying vec4 vP;varying vec3 vN,vO;varying float vTon;
void main(){vP=part;vec3 p=position,n=normal;float g=part.x;vTon=1.;
 if(g<.5){float c=cos(uPsi),s=sin(uPsi);p=vec3((p.x*c-p.z*s)*uGros,p.y,(p.x*s+p.z*c)*uGros);} // la rosace ne tourne pas avec l'\u0153il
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
 const tisserFil=()=>{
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
  const nr=44,tour=(L,m)=>{for(let k=0;k<L.length-1;k++){const [r0,z0]=L[k],[r1,z1]=L[k+1],l=hypot(r1-r0,z1-z0)||1,sr=-(z1-z0)/l,sz=(r1-r0)/l,o=p.length/3;const N9=(k0,k1)=>{const A=L[k0],B=L[k1],q=hypot(B[0]-A[0],B[1]-A[1])||1;return [-(B[1]-A[1])/q,(B[0]-A[0])/q]},doux=(i,i0)=>{if(i<1||i>L.length-2)return N9(i0,i0+1);const [a,b]=N9(i-1,i),[c,d]=N9(i,i+1);if(a*c+b*d<.55)return N9(i0,i0+1);const q=hypot(a+c,b+d);return [(a+c)/q,(b+d)/q]},A=doux(k,k),B=doux(k+1,k)
   for(let i=0;i<=nr;i++){const h=tau*i/nr,c=sin(h),s=cos(h);pt(r0*c,r0*s,z0,A[0]*c,A[0]*s,A[1],3,r0*c/.80,r0*s/.80,m);pt(r1*c,r1*s,z1,B[0]*c,B[0]*s,B[1],3,r1*c/.80,r1*s/.80,m)}
   for(let i=0;i<nr;i++){const q=o+i*2;I.push(q,q+2,q+1,q+1,q+2,q+3)}}}
  tour([[.985,-.070],[.60,-.085],[.02,-.085]],0)
  {const o=pt(0,0,.085,0,0,1,3,0,0,1);for(let i=0;i<=nr;i++){const h=tau*i/nr;pt(.80*sin(h),.80*cos(h),.085,0,0,1,3,sin(h),cos(h),1)}for(let i=0;i<nr;i++)I.push(o,o+i+2,o+i+1)}
  tour([[.795,.080],[.800,.135],[.822,.176],[.860,.200],[.900,.208],[.940,.200],[.985,.170],[1.012,.115],[1.018,.050],[1.005,-.030],[.985,-.070]],0)
  const perle=(x,y,z,r,nt=7,np=3)=>{const o=p.length/3;for(let j=0;j<=np;j++)for(let i=0;i<nt;i++){const h=tau*i/nt,f=PI/2*j/np,c=cos(f);pt(x+r*c*sin(h),y+r*c*cos(h),z+r*sin(f),c*sin(h),c*cos(h),sin(f),3,0,0,0)}for(let j=0;j<np;j++)for(let i=0;i<nt;i++){const q=o+j*nt+i,s=o+j*nt+(i+1)%nt;I.push(q,q+nt,s,s,q+nt,s+nt)}}
  for(let i=0;i<20;i++){const h=tau*(i+.5)/20;perle(.905*sin(h),.905*cos(h),.200,.050)}
  {const o=p.length/3,A=14,B=6;for(let i=0;i<A;i++)for(let j=0;j<B;j++){const h=tau*i/A,f=tau*j/B,r=.125+.040*cos(f);pt(r*sin(h),1.115+r*cos(h),.05+.040*sin(f),cos(f)*sin(h),cos(f)*cos(h),sin(f),3,0,0,0)}for(let i=0;i<A;i++)for(let j=0;j<B;j++){const q=o+i*B+j,s=o+((i+1)%A)*B+j,q2=o+i*B+(j+1)%B,s2=o+((i+1)%A)*B+(j+1)%B;I.push(q,q2,s,s,q2,s2)}}
  const g=new T.BufferGeometry(),b=new T.BufferAttribute(new Float32Array(p),3);b.setUsage?.(T.DynamicDrawUsage);g.setAttribute('position',b);g.setAttribute('normal',new T.Float32BufferAttribute(n,3));g.setAttribute('part',new T.Float32BufferAttribute(a9,4));g.setIndex(I)
  g.addGroup(0,I.length,1);g.addGroup(0,I.length,0);const net9=matiere(glsl.marV,glsl.marF,UM),voile9=matiere(glsl.marV,glsl.marF,UV),m=new T.Mesh(g,[net9,voile9]);net9.side=voile9.side=T.FrontSide;voile9.depthFunc=T.GreaterDepth;m.frustumCulled=false;m.renderOrder=3;m.visible=false;m.userData.scenery=true;return m}
 G.batir=()=>{if(R.software||G.fil)return;G.fil=tisserFil();G.marque=forgerMarque();G.facettes=(G.fil.geometry.index.count+G.marque.geometry.index.count)/3;town.add(G.fil,G.marque)
  if(dom&&T.TextureLoader)new T.TextureLoader().load('jalons-relief.webp?v=20',t=>{t.generateMipmaps=true;t.minFilter=T.LinearMipmapLinearFilter;t.flipY=true;t.needsUpdate=true;UM.uRelief.value=t;G.pret=true;R.initTexture?.(t)})}
 const lit={x:0,z:0,tx:0,tz:1}
 const lire=(F,s)=>{const v=s/.5,i=floor(v),u=v-i,n=F.n-1,a=min(n,max(0,i-1)),b=min(n,max(0,i)),c=min(n,i+1),d=min(n,i+2),u2=u*u,u3=u2*u,w0=(1-3*u+3*u2-u3)/6,w1=(4-6*u2+3*u3)/6,w2=(1+3*u+3*u2-3*u3)/6,w3=u3/6;lit.x=F.x[a]*w0+F.x[b]*w1+F.x[c]*w2+F.x[d]*w3;lit.z=F.z[a]*w0+F.z[b]*w1+F.z[c]*w2+F.z[d]*w3
  const e0=(-1+2*u-u2)/2,e1=(-4*u+3*u2)/2,e2=(1+2*u-3*u2)/2,e3=u2/2;let tx=F.x[a]*e0+F.x[b]*e1+F.x[c]*e2+F.x[d]*e3,tz=F.z[a]*e0+F.z[b]*e1+F.z[c]*e2+F.z[d]*e3;const l=hypot(tx,tz);if(l>1e-4){lit.tx=tx/l;lit.tz=tz/l}return lit}
 G.lire=lire
 const pw={x:0,z:0},sol13=(x,z)=>{pw.x=x;pw.z=z;return horsLice9(pw)?ground(x,z):level(x*gC+z*gS,-x*gS+z*gC)}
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
 const ici={x:0,z:0,y:0,haut:2.9,k:0},vue=V();let rx=1e9,rz=1e9,quoiVu=''
 const auRival=(x,z)=>{const o=typeof recit==='object'&&recit.acteur?.();return !!o&&hypot(o.x-x,o.z-z)<.8}
 const poserMarque=(x,z,haut,quoi,dt,voit)=>{
  const m=G.marque,y=sol13(x,z);if(hypot(x-rx,z-rz)>.02){rx=x;rz=z;const A=m.geometry.attributes.position,B9=A.array;for(let i=0;i<rosace;i++){const v=i*3;B9[v+1]=0}for(let i=0;i<rosace;i++){const v=i*3;B9[v+1]=sol13(x+B9[v],z+B9[v+2])-y+.036}A.needsUpdate=true}
  m.position.set(x,y,z);const CX=camera.position.x,CZ=camera.position.z,dx=CX*gC-CZ*gS-x,dz=CX*gS+CZ*gC-z,D9=hypot(dx,dz),psi=atan2(dx,dz),D=hypot(here.x-x,here.z-z),loin=ease((D-9.5)/7);ici.k=mix(ici.k,loin,min(1,dt*4));const k=ici.k
  m.rotation.y=psi;UM.uPsi.value=psi;const r=clamp(.0275*(D9+2),.24,k>.02?2.1:.60),pixel=2*D9/(camera.projectionMatrix.elements[5]*innerHeight),nomme13=quoi==='combat'||quoi==='lanterne'||auRival(x,z),pres9=nomme13?2.44+54*pixel+r:max(haut,2.42+r*1.25),h=mix(pres9+.05*sin(instant*1.9),max(pres9,2.5+.135*D),k);UM.uR.value=r*(1+.05*sin(instant*3)*(1-k));UM.uH.value=h;UM.uBan.value=ease(k);UM.uVoit.value=voit;UM.uLong.value=4.1/1.62*1.0
  UM.uSwing.value.set(.42*sin(instant*.9)*(1-k*.6),-.10+.05*sin(instant*1.3),1);UM.uPouls.value=max(0,UM.uPouls.value-dt*1.4);UM.uGros.value=1
  if(quoi!==quoiVu){quoiVu=quoi;const i=max(0,G.dessins.indexOf(quoi)),C9=8,L9=5;UM.uCase.value.set((i%C9)/C9,1-(floor(i/C9)+1)/L9,1/C9,1/L9);UM.uEmail.value.set(G.emaux[quoi]??0x23479a);const e=UM.uEmail.value;e.convertLinearToSRGB?.()}
  vue.set(x*gC+z*gS,y+h,-x*gS+z*gC)}
 const oriente={o:null,x:0,z:0,haut:2.9}
 const lieuDuBut=o=>{const n=o.qui13;if(oriente.o===o&&!n&&abs(o.x-oriente.bx)<.05&&abs(o.z-oriente.bz)<.05)return oriente
  const q=G.devine(o),corps=q==='combat'||q==='parole'||q==='lanterne';oriente.o=o;oriente.bx=o.x;oriente.bz=o.z;let x=o.x,z=o.z
  if(!corps&&!roomNow&&z>18){const e=.45;let p=X.large(x+e,z)-X.large(x-e,z),r=X.large(x,z+e)-X.large(x,z-e);const l=hypot(p,r);if(l>.12){x-=p/l*.75;z-=r/l*.75}}
  oriente.x=x;oriente.z=z;oriente.haut=o.haut??(corps?3.15:q==='poisson'||q==='quintaine'||q==='lys'?2.35:2.9);return oriente}
 let fleche=null,texte9='',cote9=0
 const batirFleche=()=>{fleche=make('div','');fleche.id='fleche13';fleche.setAttribute('aria-hidden','true');const s=make('div','tourne13');s.innerHTML='<svg viewBox="0 0 120 120"><defs><linearGradient id="laiton13" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff3bd"/><stop offset=".38" stop-color="#f0b440"/><stop offset=".62" stop-color="#b87414"/><stop offset="1" stop-color="#7a4408"/></linearGradient></defs><path d="M60 3C64 14 74 25 87 32C80 31 74 32 70 36C67 33 63 31.500 60 31.500C57 31.500 53 33 50 36C46 32 40 31 33 32C46 25 56 14 60 3Z" fill="url(#laiton13)" stroke="#1c0b06" stroke-width="3.200" stroke-linejoin="round"/><path d="M60 10V28" stroke="#6b3a0c" stroke-width="2" stroke-linecap="round"/><path d="M59 11C54 20 47 26 41 29" stroke="#fffbe2" stroke-width="1.700" fill="none" stroke-linecap="round"/></svg>';const i=make('i','jalon13'),b=make('b','');fleche.append(s,i,b);fleche.tourne=s;fleche.icone=i;fleche.mot=b;document.body.append(fleche)}
 G.jalon=(e,quoi)=>{const i=max(0,G.dessins.indexOf(quoi));e.style.backgroundPosition=`${(i%8)/7*100}% ${floor(i/8)/4*100}%`}
 const montrerFleche=(quoi,oui)=>{if(!dom)return;if(!oui){if(fleche&&cote9){cote9=0;fleche.className=''}return}if(!fleche)batirFleche()
  vue.project(camera);const W=innerWidth,H=innerHeight,bas=H<=520,etroit=W<H,derriere=vue.z>1;let nx=vue.x,ny=vue.y;const dedans=!derriere&&abs(nx)<(etroit?.80:.90)&&ny<.86&&ny>-.72;G.vu=dedans;if(dedans){if(cote9){cote9=0;fleche.className=''}return}
  if(derriere){nx=-nx;ny=-ny;if(abs(nx)<.35&&abs(ny)<.9)nx=nx<0?-.35:.35;ny=min(ny,-.2)}
  const x0=etroit?44:bas?64:58,x1=W-x0,y0=etroit?.26*H:bas?96:.27*H,y1=etroit?.60*H:bas?.52*H:.60*H,cx=W/2,cy=(y0+y1)/2;let dx=nx*W/2,dy=-ny*H/2;const l=hypot(dx,dy)||1;dx/=l;dy/=l;const k=min(dx?((dx>0?x1:x0)-cx)/dx:1e9,dy?((dy>0?y1:y0)-cy)/dy:1e9),x=cx+dx*k,y=cy+dy*k,a9=atan2(dx,-dy)
  if(!cote9){cote9=1;fleche.className='la';G.jalon(fleche.icone,quoi);fleche.quoi=quoi}if(fleche.quoi!==quoi){fleche.quoi=quoi;G.jalon(fleche.icone,quoi)}
  fleche.style.transform=`translate(${x.toFixed(1)}px,${y.toFixed(1)}px)`;fleche.tourne.style.transform=`rotate(${a9.toFixed(3)}rad)`;const s=G.pas>0?G.pas+(G.pas>1?' pas':' pas'):'';if(s!==texte9){texte9=s;fleche.mot.textContent=s}}
 let montre=0,arrive9=0,guette=0,viseX=1e9,viseZ=1e9
 const occupe=()=>!!(sheet||pastime||speech||typeof passe!=='undefined'&&passe||veiled||(typeof visite==='object'&&visite.film))
 const cible={name:'',x:0,z:0,quoi:'porte',haut:2.75,pres:.5}
 G.montrer=()=>{
  const dt=clamp(t-instant,0,.1);instant=t;if(!G.on)return
  if(!G.fil)G.batir()
  let o=goal,dedans=false;if(roomNow){o=G.dansLaSalle?.()||null;dedans=true}
  if(!o){but=null;tours=-1;vif.force=max(0,vif.force-dt*3.2);vieux.force=max(0,vieux.force-dt*4);montre=max(0,montre-dt*3.5);G.pas=-1;G.vu=false;montrerFleche('',false);dessiner(dt,null,dedans);return}
  if(!dedans){
   const L=hypot(here.x-o.x,here.z-o.z),R9=o.reach||1.3,auBout=o===but&&vif.n>1&&vif.force>.5&&vif.fin-vif.s0<.4&&L<R9+1
   if(L<R9||auBout){if(!o.recit){goal=null;tone(784,1174,.2,'triangle',.06);UM.uPouls.value=1;return}if(!arrive9){arrive9=1;tone(784,1174,.2,'triangle',.05);UM.uPouls.value=1}}else if(L>R9+1.4)arrive9=0
   if(o!==but&&!(but&&o.recit&&but.recit&&hypot(o.x-butX,o.z-butZ)<.6)){tours=-1;ici.k=ease((L-9.5)/7);arrive9=L<R9?1:0;oriente.o=null}but=o;butX=o.x;butZ=o.z
   if(tours<0||instant>guette||hypot(o.x-viseX,o.z-viseZ)>.5){guette=instant+.5;viseX=o.x;viseZ=o.z;X.viser(o.x,max(17.8,o.z),here)}
   const su=X.avancer(vif.n>1&&tours>=0?1:clamp(dt*180,3,14))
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
 const secours=oui=>{if(!trail){const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute([0,0,-.27,.19,0,.13,0,0,.03,-.19,0,.13],3));g.setIndex([0,2,1,0,3,2]);g.computeVertexNormals();trail=new T.InstancedMesh(g,new T.MeshBasicMaterial({color:0xffd36a,transparent:true,opacity:.92,side:T.DoubleSide}),26);trail.frustumCulled=false;trail.renderOrder=2;town.add(trail)}
  trail.visible=!!oui&&!occupe()&&vif.n>1;if(!trail.visible)return;let k=0;for(let u=.9+(instant*1.2%1.1);k<26&&vif.s0+u<vif.fin;u+=1.1){lire(vif,vif.s0+u);place4.position.set(lit.x,ground(lit.x,lit.z)+.07,lit.z);place4.rotation.set(0,atan2(-lit.tx,-lit.tz),0);place4.scale.setScalar(1.25*(1-k/34));place4.updateMatrix();trail.setMatrixAt(k++,place4.matrix)}trail.count=k;trail.instanceMatrix.needsUpdate=true}
 drawTrail=()=>G.montrer()
 G.dansLaSalle=()=>{const r=roomNow;if(!r||!r.porte&&!r.issues)return null;const v=G.suite?.();if(!v)return null;if(inside(r,v.x,v.z,.6))return v;const d=sortie13(r);cible.x=d?d.x:r.x;cible.z=(d?d.z:r.z0+.5)-.35;cible.quoi='porte';cible.name='Sortir';return cible}
 let sortieDe=null,sortieLa=null;const sortie13=r=>{if(sortieDe!==r){sortieDe=r;sortieLa=doors.find(d=>d.id==='sortir'&&inside(r,d.x,d.z,.6))||null}return sortieLa}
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
 finitions.push(()=>{G.batir();if(typeof aisance==='object'&&aisance.etaler)aisance.etaler(function*(){for(let i=0;i<400&&!X.pret;i++){X.avancer(1.5);yield}}(),'carte des passages')})
 listeners.push((name,e)=>{if(name==='town'){vif.force=vieux.force=0;vif.n=0;tours=-1;but=null;montre=0;if(!e.open)montrerFleche('',false)}else if(name==='room'){vif.force=vieux.force=0;montre=0;tours=-1}})
}
//@@ quete-textes.js
'use strict'
const quete13t={
 petits:['miroir','arrivee','garde','ouverte'],
 butins:{arme:'Ta première arme',bourse:'Tes premières pièces',gants:'Les gants ferrés',plastron:'Le plastron',jambes:'Les jambières',cape:'La cape des élèves',casque:'Le casque',ecu:'L\u2019écu',chien:'Biscuit',clef:'La clef',cimier:'Le cimier',entree:'Les tambours',neuve:'Ton arme, neuve',coupe:'La coupe',ecole:'L\u2019école d\u2019armes'},
 noms:{grippesou:'Grippe-Sou',riffaud:'les jumeaux',saisie:'les huissiers'},
 butin:[[['arme','arme'],['brioche','bourse'],['gants','gants']],[['adhemar','plastron'],['jambes','jambes'],['cape','cape']],[['murene','casque'],['ecu','ecu'],['chien','chien']],[['grippesou','clef'],['cimier','cimier'],['entree','entree']],[['neuve','neuve'],['galeran','coupe'],['veilleur','ecole']]],
 pas:{
  miroir:['Choisis ton visage','C\u2019est bien toi. On te reconnaîtra.'],
  arrivee:['Arrive à Heaumebourg','Heaumebourg. Les pieds mouillés, mais tu y es.'],
  porte:['Va jusqu\u2019à la porte','La porte de la ville. Enfin, une barrière.'],
  garde:['Parle à Eudes','Un combat gagné, et la ville s\u2019ouvrira.'],
  colin:['Colin, devant l\u2019arène','Ton premier combat, et ta première victoire.'],
  arme:['Ta première arme','Elle est rouillée, et elle est à toi.'],
  ouverte:['Retourne à la porte','Ton nom est au registre. La rue est ouverte.'],
  rencontre:['Entre dans la ville','Elle s\u2019appelle Ronce. Vous allez vous revoir.'],
  brioche:['Un coup de main à Perrine','Livrée tiède. Tes premières pièces tintent.'],
  gants:['Des gants, chez Garin','Tes mains disent merci.'],
  perrette:['Perrette et son balai','Perrette range sa lance et reprend son balai.'],
  ronce1:['Ronce, à la fontaine','Ronce avait la lumière dans les yeux. Bien sûr.'],
  brune:['Dame Brune, aux Lices','Dame Brune te prend dans son école.'],
  quintaine:['Trois points à la quintaine','Trois points, et toujours en selle.'],
  josse:['Josse, le plus ancien','Josse a perdu. Il l\u2019a dit trois fois.'],
  adhemar:['Sire Adhémar, aux Lices','Un plastron de plus, un noble plus léger.'],
  affute:['Dérouille ton arme','Ton arme coupe autre chose que l\u2019air.'],
  taloche:['Mère Taloche, à la taverne','Mère Taloche te garde une soupe. C\u2019est une médaille.'],
  jambes:['Des jambières, chez Garin','Tes genoux sont à l\u2019abri.'],
  ronce2:['Ronce veut sa revanche','Deux à zéro. Ronce compte très mal.'],
  cape:['Retrouve Dame Brune','La cape des élèves flotte dans ton dos.'],
  bras:['Gros-Louis, à la taverne','Gros-Louis a plié. La table aussi.'],
  maelle:['Maëlle, la capitaine','Trois caisses envolées. Te voilà sur l\u2019affaire.'],
  peche:['Pêche avec Goulven','Une prise ! Sur le quai, on commence à te parler.'],
  loic:['Loïc, sur le quai','Loïc a posé ses caisses, et lâché deux noms.'],
  riffaud:['Riffaud et Raffut','Ils étaient deux. Ils recomptent.'],
  murene:['La Murène, sur le ponton','Les caisses sont là. La troisième sent le hareng.'],
  ronce3:['Ronce boude, sur le quai','Trois à zéro. Ce n\u2019était pas la lumière.'],
  ecu:['Maëlle a un cadeau','Un couvercle de baril, et un vrai écu.'],
  chien:['Quelqu\u2019un te suit','Biscuit te suit partout, maintenant.'],
  eudes4:['Eudes, à l\u2019hôtel de ville','Une maison vide, sur la place. Tiens, tiens.'],
  cornebique:['La maison à louer','Cornebique recule. Ses chèvres applaudissent.'],
  ysengrine:['Quelqu\u2019un dans ton dos','Même pas peur.'],
  huissiers:['Les deux huissiers','Deux contre deux, avec Ronce. Ça change tout.'],
  grippesou:['Grippe-Sou, à la maison','La clef est à toi. Elle grince.'],
  maison:['Ouvre ta porte','Chez toi. Et chez l\u2019araignée.'],
  cimier:['S\u0153ur Isaure t\u2019attend','Ton casque a fière allure.'],
  entree:['Aubin a une idée','Quand tu entreras, les tambours joueront.'],
  clarisse:['Clarisse, près de l\u2019estrade','Ton nom est au tableau. Quinze autres aussi.'],
  neuve:['Ton arme, chez Garin','La même arme, comme neuve. Garin s\u2019est assis.'],
  blanchefleur:['Premier tour du tournoi','Blanchefleur s\u2019excuse encore. Au suivant !'],
  boniface:['Quart de finale','Amen. Et la sandale est retrouvée.'],
  ronce4:['Demi-finale : Ronce','Ronce n\u2019a perdu que contre toi.'],
  galeran:['La finale !','La coupe est à toi. Toute la ville l\u2019a crié.'],
  veilleur:['Une lanterne, à l\u2019arène','Le Veilleur a posé un genou à terre.'],
  fin:['À toi d\u2019ouvrir l\u2019école','Ton histoire est écrite. La ville est à toi.']},
 usage:{
  arme:'Elle va dans ton dos en ville, et dans ta main sur le sable. Garin saura la réparer.',
  bourse:'De quoi payer Garin. Les services en ville en rapportent d\u2019autres.',
  neuve:'Garin a enlevé tout ce qui n\u2019était pas elle.',
  gants:'Ils se portent tout seuls, en ville comme au combat.',
  plastron:'Il te manque des jambières. Avec les deux, Isaure t\u2019ouvrira ses armures.',
  jambes:'S\u0153ur Isaure te montre maintenant ses armures, au Heaume d\u2019Argent.',
  cape:'Dame Odile t\u2019ouvre sa boutique : des capes de toutes les couleurs.',
  casque:'S\u0153ur Isaure a d\u2019autres heaumes, si la bosse te lasse.',
  ecu:'Touche Bloquer, et tu te caches derrière.',
  cimier:'S\u0153ur Isaure en a des plumes, des cornes et des ailes.',
  chien:'Il court devant quand tu suis le fil d\u2019or. Basile a de quoi l\u2019habiller.',
  clef:'Ta maison est sur la place. Basile peut maintenant te trouver une monture.',
  entree:'Elle se joue chaque fois que tu entres dans l\u2019arène.',
  coupe:'Une couronne t\u2019attend dans ta garde-robe, à la maison.',
  ecole:'Le heaume du Veilleur est dans ta garde-robe. La ville n\u2019a plus de porte fermée.'}}
//@@ quete.js
'use strict'
const quete13={ouvert:false}
{
 const Q=quete13,J=recit,G=guide13,W=quete13t,L9=recit9,PAS=L9.pas,dom=typeof document.createElement==='function'&&!!document.body&&typeof document.body.append==='function'
 const pasDe=id=>PAS.find(p=>p.id===id),rang=id=>PAS.findIndex(p=>p.id===id),plusTard=(f,ms)=>typeof setTimeout==='function'?setTimeout(f,ms):f()
 const services={brioche:'brioche',moustique:'patte',pages:'parchemin',sardines:'poisson',lance:'quintaine',refrain:'main',recit:'combat'},propres={arrivee:'porte',miroir:'heaume',arme:'epee',clarisse:'coupe',veilleur:'lanterne',fin:'laurier',entree:'tambour',chien:'patte',casque:'heaume',ecole:'laurier',gants:'gant'}
 const signeService=k=>{const s=duty.open[k]&&stepOf(k);return s?.talk&&['lance','refrain','recit'].includes(k)?'parole':services[k]||'parole'}
 const parType={film:()=>'parole',va:()=>'porte',parle:()=>'parole',combat:()=>'combat',achat:p=>propres[p.quoi]||p.quoi,forge:()=>'forge',service:p=>signeService(p.quoi),jeu:p=>({quintaine:'quintaine',peche:'poisson',bras:'poing'})[p.quoi]||'lys',don:p=>propres[p.quoi]||p.quoi,maison:()=>'clef'}
 J.signe=p=>!p?'lys':propres[p.id]||parType[p.t]?.(p)||'lys'
 {const w0=whereIs;whereIs=k=>{const o=w0(k);if(o&&!o.quoi)o.quoi=signeService(k);return o}}
 const suite13={name:'',x:0,z:0,quoi:'lys',haut:2.6};let demande13=-9,rendu=null
 G.suite=()=>{if(t-demande13<.3&&t>=demande13)return rendu;demande13=t;rendu=null;const p=J.on&&!J.etat.fini&&!J.film()?J.pas():null;if(!p||p.t==='miroir'||p.t==='arme')return null
  const d=p.t==='jeu'&&roomNow&&doors.find(d=>d.id===p.quoi&&d.inside&&inside(roomNow,d.x,d.z,.6)),c=d?null:J.cible();if(!d&&!c)return null;suite13.name=J.but();suite13.x=d?d.x:c[0];suite13.z=d?d.z:c[1];suite13.quoi=J.signe(p);return rendu=suite13}
 const nomDe=k=>{const n=typeof personne==='function'&&personne(k);return n?n.name.replace(/^(Dame|S\u0153ur|Maître|Capitaine) /,m=>m):''}
 Q.etapes=p=>{const E=J.etat,o=(dit,fait)=>({dit,fait:!!fait});if(!p)return []
  if(p.t==='combat'){const r=L9.rivaux[p.rival],n='Trouver '+(W.noms[p.rival]||r.nom.replace(/^(Dame|Père|Mère|Sire|Frère|Messire|Le|La) (\S+).*$/,'$1 $2').replace(/^(?!Dame|Père|Mère|Sire|Frère|Messire|Le |La )(\S+).*$/,'$1').replace(/^L([ea]) /,'l$1 '));return [o(n,E.dits[p.id]||J.duel?.p===p),o('Gagner le combat',E.gagnes[p.id])]}
  if(p.t==='achat'||p.t==='forge')return [o(p.prix+' pièces',purse.coins>=p.prix),o('Voir Garin')]
  if(p.t==='service'){const e=errands[p.quoi],d=duty.open[p.quoi],n=d?d.s:-1;return [o('Voir '+nomDe(p.a),d),...e.steps.map((s,i)=>o(s.hint.split(',')[0],n>i))]}
  if(p.t==='jeu')return p.quoi==='bras'?[o('Entrer à la taverne',roomNow?.k==='taverne'),o('Le battre au bras de fer',strength>=1)]:p.quoi==='quintaine'?[o('Se mettre en selle',pastime?.kind==='quintaine'),o('Trois points')]:[o('Aller au bout du ponton',pastime?.kind==='peche'),o('Une prise')]
  return []}
 let E9=null,vuS='',vuP=-1,vuQ=''
 J.peindre=(e,s)=>{
  if(!E9){const i=make('i','jalon13'),t9=make('b',''),r=make('span','suite13'),d=make('u','');e.replaceChildren(i,make('span','corps13'),d);e.children[1].append(t9,r);E9={e,i,t9,r,d}}vuS=s;vuQ='';refaire()}
 J.toucher=()=>{if(J.on&&!J.film()&&!J.duel)Q.ouvrir()}
 const refaire=()=>{if(!E9||!vuS)return;const p=J.on&&!J.etat.fini?J.pas():null,D=J.duel,enVille=roam.active&&!D,S=enVille&&p&&vuS===J.but()?Q.etapes(p):[],titre=S.length||enVille&&p&&vuS===J.but()?W.pas[p.id]?.[0]||vuS:vuS,q=D?'combat':J.signe(p),cle=titre+'|'+q+'|'+S.map(o=>o.dit+(o.fait?1:0)).join()
  if(cle!==vuQ){vuQ=cle;G.jalon(E9.i,q);E9.t9.textContent=titre;const n=S.findIndex(o=>!o.fait);E9.r.replaceChildren(...S.map((o,i)=>make('em',o.fait?'fait13':i===n?'ici13':'',o.dit)));E9.r.hidden=!S.length;E9.e.setAttribute('aria-label',titre+(n>=0?', '+S[n].dit:''))}
  const v=enVille&&!roomNow&&G.pas>2&&goal?.recit?G.pas:0;if(v!==vuP){vuP=v;E9.d.textContent=v?v+' pas':'';E9.d.hidden=!v}}
 let chauffe13=false;const tiedes13=[],chauffer=()=>{if(chauffe13||!J.on||!roam.active||typeof Image!=='function'||typeof setTimeout!=='function')return;chauffe13=true;const n=J.etat.fini?5:PAS[max(0,rang(J.etat.pas))].ch,L=['fond',n,n+'e','visages','butin','images'];for(let k=1;k<6;k++)if(k!==n)L.push(k,k+'e')
  const suite=()=>{const q=L.shift();if(q===undefined)return;const i=new Image();i.onload=i.onerror=()=>setTimeout(suite,180);i.fetchPriority='low';i.src=`route-${q}.webp?v=20`;tiedes13.push(i)};setTimeout(suite,6000)}
 let battre13=0;listeners.push(name=>{if(name!=='draw'||!E9||t-battre13<.25&&t>=battre13)return;battre13=t;chauffer();refaire()})
 const muets=new Set(['miroir','arrivee','garde','ouverte','arme','fin']);let file13=[],bande=null,libre=0
 const frapper=()=>{tone(120,58,.16,'sine',.18);foley(420,110,.12,.20);foley(1800,500,.05,.07)}
 Q.sceller=id=>{const p=pasDe(id);if(!p||!W.pas[id])return false;if(!dom)return true
  if(!bande){bande=make('div','');bande.id='sceau13';bande.setAttribute('role','status');bande.append(make('span',''),make('i','cire13'));document.body.append(bande)}
  bande.firstChild.textContent=W.pas[id][1];poserCire(bande.lastChild,J.signe(p));bande.classList.remove('la');void bande.offsetWidth;bande.classList.add('la');foley(2600,900,.18,.06);tone(523,784,.14,'triangle',.05);plusTard(()=>{frapper();plusTard(()=>tone(784,1174,.26,'triangle',.05),90)},520);plusTard(()=>bande.classList.remove('la'),3300);return true}
 const poserCire=(e,quoi)=>{const i=max(0,G.dessins.indexOf(quoi));e.style.backgroundPosition=`${(i%8)/7*100}% ${floor(i/8)/4*100}%`}
 const occupe=()=>!!(J.film()||pastime||speech||sheet||veiled||Q.ouvert||paused||!roam.active||dom&&document.body.classList.contains('carte9'))
 listeners.push((name,e)=>{if(name==='recit'&&e.fini&&!muets.has(e.fini))file13.push({id:e.fini,t})
  else if(name==='draw'&&file13.length){if(occupe()){libre=t;return}if(t<libre)libre=t;if(t-libre<.35)return;const o=file13.pop();file13.length=0;if(t-o.t<40&&t>=o.t)Q.sceller(o.id)}})
 J.cadres={d_arme:[3.05,1.25,.96,.46],d_gants:[3.0,1.16,.93,.50],d_plastron:[2.7,1.16,.92,.42],d_jambes:[2.55,.72,.50,.48],d_casque:[2.35,1.62,1.42,.42],d_ecu:[2.7,1.16,.86,-.46],d_cape:[3.3,1.5,.92,PI-.52],d_cimier:[2.55,1.86,1.72,.62],d_chien:[3.0,1.0,.52,.40],d_clef:[2.3,1.22,1.05,.46],d_coupe:[3.0,1.35,1.30,.40],d_entree:[3.6,1.3,.92,.32],d_ecole:[2.5,1.66,1.46,.42]}
 const gestes={gants:(A,B)=>{const u=.5+.5*sin(t*2.6);A.lerp(V(-.20,.30+.05*u,-.60),.94);B.lerp(V(.20,.34-.05*u,-.58),.94)},clef:(A,B)=>{B.lerp(V(.16,.50+.02*sin(t*2),-.56),.95);A.lerp(V(-.30,.02,-.30),.6)},coupe:(A,B)=>{const u=ease(clamp((t-montre0)/.9));B.lerp(V(.135,.02+.20*u,-.60),.95);A.lerp(V(-.135,.02+.20*u,-.60),.95)}}
 let montre0=0,tenu=null,gloire=null,gloire0=0
 let or13=null;const OR13=['varying vec3 vN,vO,vK;void main(){vec4 w=modelMatrix*vec4(position,1.);vN=mat3(modelMatrix)*normal;vO=cameraPosition-w.xyz;vK=color;gl_Position=projectionMatrix*viewMatrix*w;}',
  'precision highp float;varying vec3 vN,vO,vK;void main(){vec3 n=normalize(vN),o=normalize(vO),r=reflect(-o,n);float h=r.y;vec3 e=mix(vec3(.44,.27,.11),vec3(.90,.68,.36),smoothstep(-1.,-.05,h));e=mix(e,vec3(.30,.15,.05),exp(-pow((h+.03)/.10,2.))*.7);e=mix(e,mix(vec3(1.18,1.02,.74),vec3(.92,.96,1.05),smoothstep(.1,1.,h)),smoothstep(.02,.24,h));float s=pow(max(dot(r,normalize(vec3(-.5,.72,-.48))),0.),48.)+pow(max(dot(r,normalize(vec3(.62,.50,.60))),0.),30.)*.45,f=pow(1.-max(dot(n,o),0.),3.);gl_FragColor=vec4(pow(vK,vec3(.4545))*e*1.12+vec3(1.,.95,.78)*(s*.95+f*.16),1.);}']
 const galbe=(P,n=5)=>{const o=[],k9=P[0].length;for(let i=0;i<P.length-1;i++)for(let j=0;j<n;j++){const a=P[max(0,i-1)],b=P[i],c=P[i+1],d=P[min(P.length-1,i+2)],u=j/n,q=[];for(let k=0;k<k9;k++)q.push(.5*(2*b[k]+(c[k]-a[k])*u+(2*a[k]-5*b[k]+4*c[k]-d[k])*u*u+(3*b[k]-a[k]-3*c[k]+d[k])*u**3));o.push(q)}o.push(P[P.length-1]);return o}
 const forger=q=>{const g=group(world),M=new Mason();if(q==='clef')M.at(0,0,0,0,()=>{const an=[];for(let i=0;i<=28;i++)an.push([.062*sin(i*tau/28),.20+.062*cos(i*tau/28),0]);M.strand(an,()=>.013,0xd9a441,0,10);for(const s of [-1,0,1])M.ball(.080*sin(s*1.9),.20+.080*cos(s*1.9),0,.018,.018,.016,0xffdc77,0,12);M.cyl(0,.03,0,.013,.013,.24,0xd9a441,0,14);M.lathe(0,.110,0,galbe([[.013,0],[.022,.006],[.027,.018],[.022,.030],[.013,.036]],4),0xffdc77,0,18);M.lathe(0,.085,0,galbe([[.013,0],[.019,.006],[.019,.012],[.013,.018]],3),0xffdc77,0,18);M.box(.036,-.070,0,.060,.017,.017,0xd9a441,0);M.box(.030,-.036,0,.048,.017,.017,0xd9a441,0);M.box(.060,-.056,0,.014,.044,.017,0xd9a441,0);M.ball(0,-.092,0,.016,.014,.016,0xffdc77,0,10)})
  else{M.lathe(0,-.16,0,galbe([[.105,0],[.111,.012],[.092,.026],[.046,.044],[.022,.078],[.021,.096],[.032,.112],[.021,.128],[.026,.156],[.066,.186],[.106,.226],[.124,.276],[.130,.334],[.139,.344],[.138,.354],[.126,.352],[.118,.290],[.092,.236],[0,.222]],3),0xf5ab39,0,32);for(const s of [-1,1])M.strand(galbe([[s*.124,.156,0],[s*.178,.164,0],[s*.212,.126,0],[s*.190,.074,0],[s*.146,.050,0],[s*.098,.048,0]],4),()=>.011,0xf0b445,0,9);for(let i=0;i<8;i++){const h=i*tau/8;M.ball(sin(h)*.128,.138,cos(h)*.128,.012,.012,.009,i%2?0xb52a2a:0x23479a,0,9)}}
  M.build(g);or13??=new T.ShaderMaterial({vertexColors:true,fog:false,toneMapped:false,vertexShader:OR13[0],fragmentShader:OR13[1]});g.traverse(m=>{m.castShadow=false;if(m.isMesh)m.material=or13});return g}
 const batirGloire=()=>{const m=new T.Mesh(new T.PlaneGeometry(5.2,5.2),new T.ShaderMaterial({transparent:true,depthWrite:false,fog:false,toneMapped:false,premultipliedAlpha:true,side:T.DoubleSide,uniforms:{uT:{value:0},uK:{value:0}},vertexShader:'varying vec2 v;void main(){v=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'precision mediump float;varying vec2 v;uniform float uT,uK;void main(){float r=length(v),a=atan(v.y,v.x),k=smoothstep(.10,.75,.5+.5*sin(a*14.+uT*.5))*.55+smoothstep(.3,.9,.5+.5*sin(a*9.-uT*.33))*.45;k*=smoothstep(1.,.18,r)*smoothstep(.04,.26,r);float h=exp(-r*r*7.)*.55;vec3 c=mix(vec3(1.,.70,.22),vec3(1.,.95,.72),h);float e=(k*.50+h)*uK;gl_FragColor=vec4(c*e,e*.35);}'}));m.frustumCulled=false;m.renderOrder=1;m.visible=false;world.add(m);return m}
 const degainer=oui=>{const k=J.etat.arme;if(!k)return;a.armed=oui;equip(a,oui?k:'sword');a.armed=oui;a.calm=oui?0:1}
 J.montrer=(q,n,s)=>{
  const cam='d_'+q;montre0=t;const u=q==='arme'?'':W.usage[q];if(tenu){tenu.removeFromParent();tenu=null}if((q==='clef'||q==='coupe')&&!R.software)tenu=forger(q)
  if(gestes[q])a.pose=gestes[q];if(!gloire&&!R.software)gloire=batirGloire();Q.montre=q
  return [['',s,{cam:J.cadres[cam]?cam:'toi',geste:q==='gants'||q==='clef'||q==='coupe'?'':'joie',qui:n}],...(u?[['',u,{cam:J.cadres[cam]?cam:'toi',qui:'À quoi ça sert ?'}]]:[])]}
 J.remis=(q,apres)=>{const [un,...suite]=J.montrer(q,'',''),[d,...reste]=apres;return [[d[0],d[1],{...d[2],cam:un[2].cam,geste:un[2].geste}],...suite,...reste]}
 Q.cacher=()=>{if(!Q.montre)return;if(Q.montre==='arme')degainer(false);Q.montre='';if(a.pose&&Object.values(gestes).includes(a.pose))a.pose=null;if(tenu){tenu.removeFromParent();tenu.traverse(m=>m.geometry?.dispose());tenu=null}}
 const main13=V(),la13=(i,v)=>{const q=a.mains27?.[i]?.voulu27;return q?a.body.localToWorld(v.copy(q)):a.hands[i].hand.getWorldPosition(v)}
 Q.placer=()=>{if(!tenu)return null;a.root.updateMatrixWorld(true);la13(1,main13);tenu.position.copy(main13);tenu.position.y+=Q.montre==='coupe'?.12:.205;tenu.rotation.set(0,a.h+(Q.montre==='clef'?.46+sin(t*1.4)*.38:0),Q.montre==='clef'?PI+.12:0);tenu.scale.setScalar(Q.montre==='coupe'?.86:1.12)
  if(Q.montre==='coupe'){la13(0,main13);tenu.position.x=(tenu.position.x+main13.x)/2;tenu.position.z=(tenu.position.z+main13.z)/2}tenu.updateMatrixWorld(true);return tenu}
 listeners.push(name=>{if(name!=='draw')return;if(Q.montre&&!J.film())Q.cacher();if(Q.montre==='arme'&&!a.armed)degainer(true)
  Q.placer()
  if(gloire){const k=gloire.material.uniforms,d=clamp(t-gloire0,0,.1);gloire0=t;k.uK.value=clamp(k.uK.value+(Q.montre?d*1.5:-d*3));k.uT.value=t%900;gloire.visible=k.uK.value>.01;if(gloire.visible){const dx=a.x-camera.position.x,dz=a.z-camera.position.z,L=hypot(dx,dz)||1;gloire.position.set(a.x+dx/L*.85,a.floor+1.02,a.z+dz/L*.85);gloire.quaternion.copy(camera.quaternion)}}})
 const LARGE=1500,HAUT=560,PLACES={8:[[452,423],[591,287],[747,208],[895,333],[1050,409],[1191,276],[1341,217],[1452,375]],9:[[452,423],[574,305],[701,196],[841,284],[962,403],[1104,361],[1223,239],[1357,235],[1452,375]]},BUTIN=[[712,398],[1008,216],[1292,398]],BUTINS5=[BUTIN[0],BUTIN[1],[1326,388]]
 const visages=['colin','perrette','ronce1','josse','taloche','adhemar','loic','riffaud','raffut','murene','cornebique','ysengrine','saisie','reprise','grippesou','blanchefleur','boniface','ronce4','galeran','veilleur'],choses=['sword','axe','spear','hammer','bourse','gants','plastron','jambes','cape','casque','ecu','chien','clef','cimier','entree','coupe','ecole','neuve']
 Q.bornes=[1,2,3,4,5].map(ch=>PAS.filter(p=>p.ch===ch&&!W.petits.includes(p.id)))
 const visageDe13=p=>visages.indexOf(p.rival)>=0?p.rival:/^ronce/.test(p.rival)?'ronce1':p.rival,etatDe=p=>{const E=J.etat;if(E.fini)return 'fait';const i=rang(p.id),n=rang(E.pas);return i<n?'fait':i===n?'ici':'loin'}
 let D=null,R9=null,choisi=null,avant=null,u13=1
 const carreau=(e,i,c,l)=>{e.style.backgroundPosition=`${(i%c)/(c-1)*100}% ${floor(i/c)/(l-1)*100}%`;return e}
 const dessinPas=p=>p.t==='combat'?carreau(make('i','visage13'),max(0,visages.indexOf(visageDe13(p))),5,4):(e=>{G.jalon(e,J.signe(p));return e})(make('i','jalon13'))
 const choix=(e,titre,dit,quoi,p)=>{if(choisi)choisi.classList.remove('choisi13');choisi=e;e?.classList.add('choisi13');const L=D.legende;L.image.replaceChildren(quoi);L.titre.textContent=titre;L.mot.textContent=dit;const ici=p&&etatDe(p)==='ici';L.aller.hidden=!ici;L.cire.hidden=!(p&&etatDe(p)==='fait');if(!L.cire.hidden)poserCire(L.cire,J.signe(p))}
 const batir=()=>{D=make('div','');D.id='route13';D.setAttribute('role','dialog');D.setAttribute('aria-label','Le carnet de ton histoire');const tete=make('div','tete13'),h=make('h2',''),c=make('small',''),x=make('button','','');x.type='button';x.className='ferme13';x.setAttribute('aria-label','Fermer');x.onclick=()=>Q.fermer();tete.append(h,c,x)
  R9=make('div','rouleau13');const peau=make('div','peau13');R9.append(peau);const pied=make('footer','legende13'),im=make('span','image13'),bloc=make('span','mots13'),ti=make('strong',''),mo=make('p',''),ci=make('i','cire13'),al=make('button','gold','M\u2019y conduire');al.type='button';al.onclick=()=>{Q.fermer();if(roam.active)J.guider(true)};bloc.append(ti,mo);pied.append(im,bloc,ci,al);D.append(tete,R9,pied);D.peau=peau;D.titre=h;D.compte=c;D.legende={image:im,titre:ti,mot:mo,cire:ci,aller:al};document.body.append(D);if(typeof glisse==='object')glisse.zones+=',.rouleau13';R9.addEventListener('wheel',e=>{if(abs(e.deltaY)>abs(e.deltaX))R9.scrollLeft+=e.deltaY},{passive:true})}
 const dresser=()=>{const E=J.etat,n=E.fini?PAS.length:rang(E.pas),nom=knightName(purse.name);const de=/^[aeiouyéèêàâîôûh]/i.test(nom);D.titre.textContent='La route '+(de?'':'de ');D.titre.append(make('span','nom13',(de?'d\u2019':'')+nom));
  D.compte.textContent=E.fini?'Ton histoire est écrite':'Chapitre '+PAS[n].ch+' · '+L9.chapitres[PAS[n].ch-1].nom
  D.peau.replaceChildren(...Q.bornes.map((B,k)=>{const ch=k+1,P9=PLACES[B.length],q=make('section','bande13');q.style.setProperty('--ch',k);q.dataset.ch=ch
   const j=B.findIndex(p=>etatDe(p)!=='fait'),X=j<0?LARGE+60:j===0?(ch===1||etatDe(B[0])==='ici'?P9[0][0]:-60):(P9[j-1][0]+P9[j][0])/2+(etatDe(B[j])==='ici'?(P9[j][0]-P9[j-1][0])/2:0),vu=E.fini||PAS[n].ch>=ch;q.style.setProperty('--x',X);q.classList.toggle('pas13',!vu)
   const trait=make('i','trait13'),peint=make('i','peint13'),mini=make('i','mini13'),h3=make('h3','',L9.chapitres[k].nom),sm=make('small','','Chapitre '+ch);trait.style.backgroundImage=`url(route-${ch}e.webp?v=20)`;peint.style.backgroundImage=`url(route-${ch}.webp?v=20)`;mini.style.backgroundPosition=`${k*25}% 0`;const ruban=make('div','ruban13');ruban.append(sm,h3);q.append(trait,peint,mini,ruban)
   for(const [i,p] of B.entries()){const e=make('button','borne13 '+etatDe(p));e.type='button';e.style.left=`calc(${P9[i][0]}*var(--u))`;e.style.top=`calc(${P9[i][1]}*var(--u))`;const s=etatDe(p);e.append(dessinPas(p));if(s==='fait')e.append(poserCire2(p));const [ti,fa]=W.pas[p.id];e.setAttribute('aria-label',s==='loin'?'Pas encore':ti);e.onclick=()=>choix(e,s==='loin'?'Plus loin sur la route':ti,s==='fait'?fa:s==='ici'?J.but():'Une chose après l\u2019autre. Suis le fil d\u2019or.',dessinPas(p),p);e.dataset.id=p.id;q.append(e)}
   for(const [i,[id,don]] of (W.butin[k]||[]).entries()){const p=pasDe(id),eu=etatDe(p)==='fait',e=make('button','butin13'+(eu?' eu13':'')),im=()=>carreau(make('i','chose13'),max(0,choses.indexOf(don==='arme'||don==='neuve'?E.arme||'sword':don)),5,4);e.type='button';const lieu9=(ch===5?BUTINS5:BUTIN)[i];e.style.left=`calc(${lieu9[0]}*var(--u))`;e.style.top=`calc(${lieu9[1]}*var(--u))`;const nom9=(don==='arme'||don==='neuve')&&E.arme?L9.armes[E.arme].nom[don==='arme'?0:2]:W.butins[don];e.append(im(),make('b','',eu?nom9:'?'));e.setAttribute('aria-label',eu?nom9:'À débloquer');e.onclick=()=>choix(e,eu?nom9:'À débloquer',eu?W.usage[don]||'':'Quelque chose t\u2019attend ici.',im(),null);q.append(e)}
   return q}));mesurer()}
 const poserCire2=p=>{const e=make('i','cire13');poserCire(e,J.signe(p));return e}
 const mesurer=()=>{if(!D||!Q.ouvert)return;const h=R9.clientHeight;u13=max(.36,h/HAUT);D.style.setProperty('--u',u13.toFixed(4)+'px')}
 const viser=(id,doux)=>{const e=D.querySelector('[data-id="'+id+'"]');if(!e)return;const q=e.closest('.bande13'),x=(+q.dataset.ch-1)*LARGE*u13+parseFloat(PLACES[Q.bornes[+q.dataset.ch-1].length][Q.bornes[+q.dataset.ch-1].findIndex(p=>p.id===id)][0])*u13;R9.scrollTo({left:x-R9.clientWidth/2,behavior:doux?'smooth':'instant'});e.click()}
 Q.ouvrir=()=>{if(!dom||Q.ouvert||!J.on)return false;if(!D)batir();Q.ouvert=true;avant=paused;paused=true;clearInput();D.classList.add('la');document.body.classList.add('route13');dresser();const E=J.etat;let k=rang(E.pas);while(k>0&&W.petits.includes(PAS[k].id))k--;if(W.petits.includes(PAS[k].id))k=PAS.findIndex(p=>!W.petits.includes(p.id));viser(E.fini?'fin':PAS[k].id,false);foley(2200,700,.22,.10);tone(196,147,.20,'triangle',.05);D.legende.aller.focus?.({preventScroll:true});return true}
 Q.fermer=()=>{if(!Q.ouvert)return;Q.ouvert=false;D.classList.remove('la');document.body.classList.remove('route13');if(avant!==null)paused=avant;avant=null;foley(1500,500,.16,.08)}
 if(dom){const c0=chart;chart=function(){const r=c0(),F=G.vif(),o=goal;if(!o||roomNow||F.n<2)return r;const X=x=>(carteVille.ouest-x).toFixed(1),Y=z=>(carteVille.nord-max(9,z)).toFixed(1);let d=`M${X(here.x)} ${Y(here.z)}`;for(let i=F.i+2;i<F.n;i+=2)d+=`L${X(F.x[i])} ${Y(F.z[i])}`;d+=`L${X(o.x)} ${Y(o.z)}`
   const trait=(c,l,p)=>svg('path',{d,fill:'none',stroke:c,'stroke-width':l,'stroke-linecap':'round','stroke-linejoin':'round',...p}),i=max(0,G.dessins.indexOf(G.devine(o))),m=svg('svg',{x:+X(o.x)-4.6,y:+Y(o.z)-9.6,width:9.2,height:9.2,viewBox:`${i%8} ${floor(i/8)} 1 1`},svg('image',{href:'jalons.webp?v=20',width:8,height:5}));for(const e of [trait('#3a1f10',2.2),trait('#ffcb55',1.3,{'stroke-dasharray':'2.4 1.9'})])(r.chemin?r.chemin.append(e):r.s.insertBefore(e,r.s.lastChild));r.s.append(m);return r}
  const p0=panes.carte;panes.carte=(body,cta)=>{p0(body,cta);if(!J.on||!body.firstChild?.after)return;const p=J.etat.fini?null:J.pas(),b=button('',()=>{closeSheet();Q.ouvrir()},'task route13');b.append(make('strong','',p?W.pas[p.id]?.[0]||'Ton histoire':'Ton histoire est écrite'),make('span','',p?J.but():'Relis-la quand tu veux.'),make('small','','Ouvrir ta route'));if(p){const q=make('i','jalon13');G.jalon(q,J.signe(p));b.prepend(q)}body.firstChild.after(make('h3','','Ton histoire'),b)}}
 if(dom){window.addEventListener?.('resize',mesurer);document.addEventListener('keydown',e=>{if(Q.ouvert&&e.key==='Escape'){e.preventDefault();e.stopImmediatePropagation();Q.fermer()}},{capture:true});if(typeof manette==='object')manette.plans.unshift(()=>Q.ouvert?D:null);else if(typeof depart==='object')depart.quand?.(()=>{if(typeof manette==='object')manette.plans.unshift(()=>Q.ouvert?D:null)})}
}
//@@ verslaville.js
'use strict'
const versVille={on:true,fois:2,mene:false,place:{name:'La Grande Place',x:0,z:57.4,reach:5.5,quoi:'porte'},
 mots:{fiche:'Tes pièces se dépensent en ville, derrière la grande porte.',amis:'Touchez tous les deux « En ville » : vous vous y retrouvez.',porte:'Suis le fil d\u2019or : la ville est derrière la grande porte',la:'La Grande Place ! Va vers une porte ou vers quelqu\u2019un, puis touche le bouton doré'}}
{
 const V9=versVille,ailleurs=()=>typeof recit==='object'&&recit.on||typeof visite==='object'&&visite.active||typeof school!=='undefined'&&school||typeof tour!=='undefined'&&tour||typeof gala==='object'&&gala.playing
 V9.libre=()=>V9.on&&(met9.ville||0)<V9.fois&&!ailleurs()
 const fiche=()=>{const oui=V9.libre()&&!(typeof equipe33==='object'&&equipe33.salon),ami=typeof rematch!=='undefined'&&rematch||wire;el('#versVille',o=>{o.hidden=!oui;const s=oui?ami?V9.mots.amis:V9.mots.fiche:'';if(o.textContent!==s)o.textContent=s});el('#toTown',o=>o.classList?.toggle?.('appel9',!!oui))}
 let dit=0,attend=0
 const clos=()=>typeof aisance==='object'&&(aisance.porte22||aisance.clos22||aisance.voile)
 listeners.push((name,e)=>{
  if(name==='end')fiche()
  else if(name==='town'){V9.mene=!!e.open&&V9.libre()&&!goal;dit=0;attend=0;if(V9.mene)goal={...V9.place};else if(e.open)dit=9}
  else if(name==='draw'&&V9.mene){
   if(!roam.active||roomNow||here.x<-60){V9.mene=false;return}
   if(here.z>49&&abs(here.x)<16){V9.mene=false;learn9('ville',(met9.ville||0)+1);if(goal?.name===V9.place.name)goal=null;say(V9.mots.la,4.6);return}
   if(!goal&&here.z<44&&!sheet&&!speech)goal={...V9.place}
   if(clos()){attend=t;return}
   if(dit<2&&here.z<17.6&&t-attend>(dit?7:.5)){dit++;attend=t;say(V9.mots.porte,4.2)}
  }
 })
}
//@@ reflet.js
'use strict'
const reflet13={on:false,lieu:[52.5,19.5],barque:null,mer:null}
{
 const R9=reflet13,{floor}=Math,riche=!R.software,dom=()=>riche&&typeof document.createElement==='function'&&!!document.body&&typeof $('#sheetBody')?.append==='function'
 const [X0,Z0]=R9.lieu,eau=seaLevel,L=1.92,W=.68,H=.44,GITE=-.17
 const POSE={recul:.17,haut:.372,rx:-.80,tx:.64},bord=[[W-.005,H+.118,.47],[W+.010,H+.120,.125]]
 let S=null
 if(riche&&typeof seaMaterial==='function'){const s0=seaMaterial;seaMaterial=function(){
  const m=s0(),met=(de,par)=>{if(!m.fragmentShader.includes(de)){R9.manque=de;return}m.fragmentShader=m.fragmentShader.replace(de,par)}
  Object.assign(m.uniforms,{uCalme:{value:new T.Vector4(X0,Z0,7,0)},uRond:{value:new T.Vector4(X0,Z0,0,0)}});R9.mer=m.uniforms
  met('uniform vec4 uBox;','uniform vec4 uBox,uCalme,uRond;')
  met('vec2 n2=vec2(g.x*uTurn.x+g.y*uTurn.y,-g.x*uTurn.y+g.y*uTurn.x)*amp;',`float calme=uCalme.w*smoothstep(uCalme.z,uCalme.z*.4,distance(q,uCalme.xy));vec2 o9=q-uRond.xy;float r9=length(o9),f9=r9-uRond.z;g=g*amp*(1.-.93*calme)+o9/max(r9,.06)*uRond.w*exp(-f9*f9*7.)*sin(f9*19.)/(.6+r9);vec2 n2=vec2(g.x*uTurn.x+g.y*uTurn.y,-g.x*uTurn.y+g.y*uTurn.x);`)
  met(',F=.035+.965*pow(graze,mix(4.2,3.4,open));',',F=mix(.035+.965*pow(graze,mix(4.2,3.4,open)),.26+.66*graze,calme);')
  met('k*1.5+vec2(0.,.010)','k*1.5+vec2(0.,.010)*(1.-.9*calme)');met('k*2.1+vec2(0.,.026)','k*2.1+vec2(0.,.026)*(1.-.9*calme)');return m}}
 const ronds={t:9,x:0,z:0,k:0},rond=(k=1,x=X0,z=Z0-1.02)=>{Object.assign(ronds,{t:0,x,z,k})}
 const seMire=oui=>a.root.traverse(o=>{if(!o.isLight)oui?o.layers.enable(mirrored):o.layers.disable(mirrored)})
 if(riche&&typeof drawMirror==='function'){const d0=drawMirror;drawMirror=function(){if(!R9.on||!R9.barque){d0();return}const z=here.z,m=camera.projectionMatrix.elements,v=m[9];seMire(true);here.z=60;m[9]=-v;try{d0()}finally{here.z=z;m[9]=v}}}
 const coque=M=>{const h=buildHull(M,{L,W,H,draft:.26,c:0xa8402c,band:0xf3e3bd,n:18,k:5,stern:.56,sheer:.62,deck:.28,rake:.2}),pont=h.deckAt(0)
  for(const u of [-.58,.54])M.box(0,H*.72+(h.rim(u)-H)*.6,u*L,h.wide(u)*1.86,.05,.23,0xa97f52,3)
  for(let i=0;i<5;i++){const u=-.40+i*.2,w=h.wide(u);M.box(0,h.deckAt(u)+.012,u*L,w*1.7,.035,.05,0x7a5a3a,3)}
  for(const [x,y] of [[-.47,.035],[-.55,.075]]){M.cyl(x,H*.76+y,.06,.02,.024,L*1.32,0xc9a06a,3,6,{rx:PI/2,ry:.02});M.box(x-.02,H*.76+y,L*.76,.15,.024,.46,0xd9b684,3)}
  M.box(.30,pont+.035,0,.62,.055,.92,0x2f5f8a,9,{ry:.05,rz:-.02});M.box(.31,pont+.075,.02,.56,.035,.80,0x3f77a6,9,{ry:-.03,rz:-.02});for(const s of [-1,1])M.box(.31,pont+.095,s*.30,.55,.006,.045,0xf3e3bd,9,{ry:-.03,rz:-.02})
  craft.basket(M,-.08,h.deckAt(-.36),-.70,null,(x,y,z)=>{for(let i=0;i<5;i++)M.ball(x-.09+.045*i,y-.005+.012*(i%2),z+.03*(i%3-1),.15,.032,.042,i%2?0x6f8f9c:0x8fa7ad,9,8,{ry:.35+i*.22})})
  craft.coil(M,-.12,h.deckAt(.62),1.30,.17,hemp,3,.6)
  const bout=h.rim(.86);M.cyl(0,bout+.20,L*.90,.018,.024,.52,0x7a5236,3,7);craft.lampBody(M,0,bout+.44,L*.90,.55)
  for(let i=0;i<9;i++)M.ball(-.20+.05*sin(i*2.1),h.deckAt(-.7)+.05+.015*(i%3),-1.34+.055*i,.12,.045,.07,i%3?0x5f7f78:0x6f8f86,9,7);for(let i=0;i<5;i++)M.ball(-.02+.10*cos(i*1.9),h.deckAt(-.7)+.10,-1.30+.10*i,.035,.03,.03,i%2?0xc5452f:0xb98a58,0,7)
  return {h,pont}}
 const batir=()=>{
  if(R9.barque)return R9.barque;const g=group(town,X0,eau,Z0),M=new Mason(),feux=lamps.length,{h,pont}=coque(M);lamps.length=feux;g.userData.q='large';g.rotation.order='YXZ'
  craft.rope(M,[0,h.rim(1)+.02,L*1.16],[.35,-.42,L*1.16+1.5],-.10,.012,hemp,8)
  M.build(g);g.rotation.set(0,PI/2,GITE);g.visible=false;return R9.barque={g,h,pont}}
 const debatir=()=>{const B=R9.barque;if(!B)return;R9.barque=null;town.remove(B.g);B.g.traverse(o=>o.geometry?.dispose?.())}
 const corps={px:0,py:0,pz:0,rx:POSE.rx,ry:0,rz:0,tx:POSE.tx,ty:0,tz:0,bas:0,s:null,w:1},p9=V(),e9=V(),m9=V(),pli9=V(0,-.3,1),paume9=V(0,-.842,.54),x9=V(),y9=V(),z9=V(),b9=new T.Matrix4()
 const auCorps=([x,y,z],f,v)=>a.body.worldToLocal(R9.barque.g.localToWorld(v.set(x,y,z*f)))
 {const p0=poseArm;poseArm=function(arm,cible,ecart,peau){p0(arm,cible,ecart,peau);if(!a.barque13||arm.perdu||arm!==a.hands[0]&&arm!==a.hands[1])return
  const A=arm.shoulder.position,f=arm.f;auCorps(bord[0],f,e9).sub(A).setLength(.34).add(A);auCorps(bord[1],f,m9).sub(e9).setLength(.34).add(e9)
  arm.elbow.position.copy(e9);arm.hand.position.copy(m9);if(peau||arm.nu){bone(arm.upper,A,e9);bone(arm.fore,e9,m9)}ferrer13(arm.b,A,e9,m9,pli9)}}
 {const t0=tenir;tenir=function(p,d){t0(p,d);if(p.barque13)for(const m of p.hands){if(m.perdu)continue;y9.subVectors(m.elbow.position,m.hand.position).normalize();z9.copy(paume9).addScaledVector(y9,-paume9.dot(y9)).normalize();const q=m.b.fist.quaternion.setFromRotationMatrix(b9.makeBasis(x9.crossVectors(y9,z9),y9,z9));m.garde9?.q.copy(q)}}}
 {const g0=gait;gait=function(p,d,X,Z,height,flop){if(!p.barque13||p.corps?.jambe){g0(p,d,X,Z,height,flop);return}
  p.pelvis=mix(p.pelvis,0,.2);for(const l of p.legs){const {leg,knee,foot,f}=l;leg.rotation.y=0;leg.position.set(f*.2,0,0)
   const hanche=V(p.body.position.x*.66,height+.025,p.body.position.z*.72),sol=R9.barque.pont+.19-POSE.haut+.733,dy=hanche.y-sol,genou=V(f*.05,sol,hanche.z-sqrt(max(.01,.3067**2-dy*dy))),pied=V(f*-.02,sol-.012,genou.z+.3)
   knee.position.copy(genou);l.b.knee.position.copy(genou);foot.position.copy(pied);foot.rotation.set(-2.62,.12*f,0);jamber13(p,l,hanche,genou,pied,V(0,-.35,-1));l.px=null;l.swing=null}}}
 if(riche&&typeof figure==='object'&&figure.cible){const c0=figure.cible;figure.cible=p=>{if(p!==a||!S||!R9.on)return c0(p);if(S.phase==='atelier')return [camera.position.x,camera.position.y,camera.position.z];const w=toWorld(X0,Z0-1.5);return [w.x,eau-.2,w.z]}}
 if(typeof rumeur==='object'&&rumeur.respirer){const r0=rumeur.respirer;rumeur.respirer=d=>{if(!R9.on)return r0(d);const h=here;here={x:h.x,z:99};try{r0(d)}finally{here=h}}}
 const vues={large:[3.35,.24,.08],nom:[3.35,.24,.08],loin:[11.5,1.5,.10],base:[3.05,.30,.085],mi:[2.45,.60,.06],pres:[1.50,.90,.05]},fins=new Set(['yeux','sourcils','nez','bouche']),mi9=new Set(['cheveux','barbe','boucle','marques','peintures']),coeur=[X0,Z0-.86]
 const vueDe=()=>S.phase!=='atelier'?vues.large:fins.has(psyche.vu)?vues.pres:mi9.has(psyche.vu)?vues.mi:vues[psyche.vu]||vues.base
 const voir=d=>{const v=vueDe(),q=S.q,k=min(1,d*(S.phase==='atelier'?3.6:2.2));for(let i=0;i<3;i++)q[i]=mix(q[i],v[i],k)
  const tourne=sheet?angleDiff(sheet.turn??gateAngle,gateAngle):0;S.tour+=clamp(tourne-S.tour,-4.2*d,4.2*d)}
 let clef9='',haut9=1.7,attend9=0;const cadre9=new T.Box3(),cime=()=>{const k=[visage.coupe,visage.parure,visage.tete].join();if(k!==clef9){clef9=k;attend9=4}if(attend9&&!--attend9){a.head.updateWorldMatrix(true,true);cadre9.setFromObject(a.head,true);if(!cadre9.isEmpty())haut9=clamp(cadre9.max.y-eau,1.4,2.6)}return haut9}
 const part26=()=>{const q=typeof cabine19==='object'&&cabine19.libre;return q&&q[2]<innerWidth*.98?clamp(q[2]/innerWidth,.2,.9):.55}
 const oeil=()=>{if(!S)return false
  let [D,y,el]=S.q,az=angleDiff(yaw,gateAngle+PI)-S.tour;if(S.phase==='vient'){const k=1-ease(clamp(S.t/3.3));D=mix(D,vues.loin[0],k*k);y=mix(y,vues.loin[1],k);el=mix(el,vues.loin[2],k);az=mix(az,.62,k)}
  if(sheet){const tel=(innerWidth<=680&&innerHeight>innerWidth*.8);D=max(D,(fins.has(psyche.vu)&&S.phase==='atelier'?.66:.80)/(.911*innerWidth/innerHeight*(tel?1:part26()))+.09);if(tel){y=1.02;el=.05}
   else if(S.phase==='atelier'&&!fins.has(psyche.vu)){const m=cime()+.07-(y+.4557*D);if(m>0){const f=S.haut=mix(S.haut??m,m,.12);D+=f*.9;y+=f*.6}}
   el+=clamp(pitch-(sheet.pitch??.03),0,1.1)}
  const dos=(1-cos(az))/2;el=mix(el,max(el,.36),dos);y=mix(y,max(y,.92),dos);const cy=max(y+D*sin(el),.17),c=toWorld(coeur[0]+D*cos(el)*sin(az),coeur[1]-D*cos(el)*cos(az)),w=toWorld(coeur[0],coeur[1]+.34*dos)
  camera.position.set(c.x,eau+cy,c.z);camera.lookAt(w.x,eau+y,w.z);return true}
 const zone={k:'barque13',x:X0,z:Z0,r:3,m:9,name:'La baie'},fiche={id:'reflet13',name:'Ton reflet',who:'',say:'',tabs:['visage'],facing:0,mine:true}
 if(typeof sight==='object')sight.barque13='fond large mer front quai hauts sente'
 const placer=()=>{const w=toWorld(X0,Z0-POSE.recul);Object.assign(a,{x:w.x,z:w.z,prevX:w.x,prevZ:w.z,h:gateAngle,v:0,walk:0,floor:eau+POSE.haut-.733});here={x:X0,z:Z0-POSE.recul};a.root.position.set(a.x,a.floor,a.z);for(const l of a.legs){l.px=null;l.swing=null}}
 const pas=d=>{const B=R9.barque;if(!S||!B)return;if(!veiled)S.t+=d;const g=B.g,flot=.012*sin(t*.9)+.006*sin(t*1.7);g.visible=true
  g.position.y=eau+flot;g.rotation.z=GITE+.016*sin(t*.8+1);g.rotation.x=.010*sin(t*.62);g.updateMatrixWorld(true)
  const w=toWorld(X0,Z0-POSE.recul);a.x=a.prevX=w.x;a.z=a.prevZ=w.z;here={x:X0,z:Z0-POSE.recul};a.h=gateAngle;a.v=0;a.floor=eau+POSE.haut-.733+flot;a.shadow.visible=false;a.calm=1;a.armed=false
  S.elan=max(0,S.elan-d*1.6);const e=sin(PI*S.elan);corps.ry=.035*sin(t*.47);corps.rx=POSE.rx-.05*e;corps.tx=POSE.tx+.03*sin(t*.61);corps.tz=.05*sin(t*.53)+.07*e*S.cote;corps.ty=.05*sin(t*.37);a.mise9=corps;a.barque13=true
  if(world.fog){world.fog.near=7;world.fog.far=66}
  const U=R9.mer;if(U){S.calme=min(1,S.calme+d*.8);U.uCalme.value.w=S.calme;ronds.t+=d;U.uRond.value.set(ronds.x,ronds.z,ronds.t*.62,ronds.k*.34*clamp(ronds.t*8)*Math.exp(-ronds.t*1.25))}
  if((S.goutte-=d)<0){S.goutte=5+Math.random()*5;if(ronds.t>2.4)rond(.5)}
  if(a.traitsVus!==S.vu){if(S.vu!==undefined&&S.phase==='atelier'&&ronds.t>.35){rond(1);S.elan=1;S.cote*=-1;foley(760,260,.28,.035)}S.vu=a.traitsVus}
  if(S.phase==='vient'&&S.t>S.duree){S.phase='atelier';ouvrirFiche()}
  else if(S.phase==='atelier'&&!sheet)valider()
  else if(S.phase==='part'&&S.t>1.9&&!S.clos){S.clos=true;const f=S.fin;veil(()=>{quitter();f()})}
  if(S)voir(d)}
 const ouvrirFiche=()=>{psyche.vu='tete';psyche.tenue=null;openSheet(fiche);yaw=sheet?.yaw??yaw;S.tour=.1}
 const nommer=()=>{setText('#sheetTitle',knightName(purse.name));setText('#sheetWho',S?.retouche?'La barque est encore là. Penche-toi.':'Une mer toute plate. C\u2019est toi, là, dans l\u2019eau ?')}
 const rayon={id:'nom',nom:'Nom',contenu:A=>[0,1].map(k=>{const L9=k?epithets:firstNames,B=[],r=A.rang();L9.forEach((n,i)=>{const b=A.bouton('',n,()=>{purse.name[k]=i;savePurse();foley(900,600,.04,.06);for(const [q,j] of B)A.choisi(q,j===i);nommer()});A.choisi(b,purse.name[k]===i);B.push([b,i]);r.append(b)});return A.section(k?'Surnom':'Prénom',r)})}
 {const p0=panes.visage;panes.visage=(body,cta)=>{p0(body,cta);if(!R9.on||!S)return;nommer();const pied=body.lastElementChild,[retour,hasard,nue]=pied?.children||[];nue?.remove()
  if(psyche.vu==='nom'&&hasard){retour?.remove();hasard.onclick=()=>{purse.name[0]=floor(Math.random()*firstNames.length);purse.name[1]=floor(Math.random()*epithets.length);savePurse();rond(.6);tone(520,780,.12,'triangle',.06);renderSheet()}}
  $('#sheetNote').textContent='La barque restera au port : reviens quand tu veux.';cta.hidden=false;cta.disabled=false;cta.textContent='C\u2019est moi';cta.onclick=valider}}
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
  if(!dom()||!roam.active||!builtTown){speak('Ton reflet','C\u2019est bien toi, '+knightName(purse.name)+' ?',[['C\u2019est moi',()=>{garder();a.cheerful=1.4;q.fin()}]]);return false}
  q.voile?veil(()=>entrer(q)):entrer(q);return true}
 R9.proposer=(oui,non)=>speak('','Une barque attend au bord de l\u2019eau. Tu peux t\u2019y regarder, et changer de tête ou de nom.',[['Me regarder',oui],['Je me plais comme ça',non]])
 {const q=R9.quai={x:53.8,z:47.75,h:PI,eau:[54.9,50.15]},f=typeof fleet==='object'&&fleet[5];if(f){const h=shores.hulls.find(k=>k[0]===f[0]&&k[1]===f[1]),n=ties.find(k=>k[0]===5);f.splice(0,6,...q.eau,PI/2,L,W,coque);h?.splice(0,5,...q.eau,L,W,PI/2);n?.splice(1,5,54.6,48.22,.35,.52,-1.5)}
  doors.push({id:'barque13',name:'Se mirer dans l\u2019eau',get x(){return partie.courante==='visite'?-999:q.x},z:q.z,facing:q.h,reach:1.5,open(){R9.ouvrir({retouche:true,voile:true,fin:()=>accueil.surPlace(q.x,q.z,q.h)})}})}
 if(typeof document.addEventListener==='function')document.addEventListener('pointerdown',()=>{if(S?.phase==='vient'&&S.t>.5)S.t=max(S.t,S.duree-.05)},{passive:true})
}
//@@ boiseries.js
'use strict'
{
 const O=orne9,anneau=(M,z,r,l=.026,h=.006,c=hue.lin,o=O.toile)=>M.fut([[z,r],[z+l*.18,r+h],[z+l*.82,r+h*.8],[z+l,r]],12,c,{sy:.94,orne:o})
 const coup=(u,c,l,p)=>p*max(0,1-abs(u-c)/l)**.7
 forges9['bois-sword']=(M,h)=>{
  const L=allonge9.sword,z=u=>mix(-.12,-L,u),bout=u=>u<.87?1:sqrt(max(.015,1-((u-.87)/.13)**2.3))
  const large=u=>mix(.060,.050,u)*bout(u)-coup(u,.47,.022,.012)-coup(u,.66,.016,.009),mince=u=>.0215*mix(1,.76,u)*(u>.92?mix(1,.55,(u-.92)/.08):1)
  M.bras(u=>[.011*sin(u*3.3)-.003,z(u),large(u),mince(u),1+.05*sin(u*37)-coup(u,.47,.03,.25)-coup(u,.66,.024,.2)],40,12,h.ivory,{orne:O.frene,e:.55})
  for(const s of [-1,1])M.pave(.002,s*.0205,-.52,.013,.005,.56,.002,h.wood,{ton:.62,orne:O.noyer})
  M.bras(u=>[mix(-.19,.19,u),-.135+.018*sin(PI*u)+.006*sin(u*11),mix(.022,.030,sin(PI*u)),mix(.020,.028,sin(PI*u))],10,9,h.wood,{orne:O.noyer})
  for(const q of [-.186,-.166,-.100,-.080])anneau(M,q,.040,.017,.007)
  M.fut([[-.09,.030],[.02,.034],[.15,.031]],10,h.wood,{sy:.9,orne:O.noyer});for(let i=0;i<6;i++)anneau(M,-.062+i*.030,.0335,.029,.0055)
  M.fut([[.140,.030],[.152,.047],[.180,.053],[.207,.045],[.222,0]],10,h.wood,{orne:O.noyer})}
 forges9['bois-spear']=(M,h)=>{
  const L=allonge9.spear,z=u=>mix(.62,-L,u),noeuds=[.10,.33,.52,.71,.86],r=u=>mix(.034,.040,u)*(1+.035*sin(u*31))+noeuds.reduce((s,c)=>s+.009*Math.exp(-(((u-c)/.011)**2)),0)+(u>.955?.012*sqrt(max(0,1-((u-.985)/.03)**2)):0)
  const x=u=>.016*sin(u*5.2)+.006*sin(u*17)-.012,fin=u=>u>.985?sqrt(max(.02,1-((u-.985)/.015)**2)):u<.012?mix(.55,1,u/.012):1
  M.bras(u=>[x(u),z(u),r(u)*fin(u),r(u)*.96*fin(u),1+.06*sin(u*57)-noeuds.reduce((s,c)=>s+.26*Math.exp(-(((u-c)/.007)**2)),0)],64,10,h.wood,{orne:O.noyer})
  for(let i=0;i<9;i++)anneau(M,-.15+i*.033,.041,.032,.005);for(let i=0;i<4;i++)anneau(M,-1.02+i*.032,.0405,.031,.005)
  for(let i=0;i<3;i++)anneau(M,-L+.40+i*.020,.0425,.019,.007,h.cloth);for(const s of [-1,1])M.nappe((u,v)=>[.045+.012*sin(u*5+s),-.03-.17*u,-L+.43+s*.018+(v-.5)*.036*(1-.3*u)+s*.03*u,mix(1,.82,u)],6,1,h.cloth,{dehors:[-.4,-.1,-L+.43],orne:O.toile,deux:true})}
 const couvercle=()=>{
  const M=new Smith().on('ecu'),h=hue,G=.475,R=G-.014,n=6,F=[0,1,2,3,4,5].map(i=>-.060-.0032*((i*7)%3)),T9=[2.55,2.05,2.75,2.30,2.90,2.15],U=[0,.045,.09,.27,.45,.62,.80,.91,.955,1]
  const devant=x=>{const q=(x+G)/(2*G)*n,i=clamp(floor(q),0,n-1),u=q-i,e=min(u,1-u);return e<.09?mix(-.047,F[i],ease(e/.09)):F[i]-.002*sin(PI*u)}
  const veine=(i,u,y)=>1+.13*sin(u*19+i*2.7+1.4*sin(y*5+i))+.07*sin(u*43+i+2.2*sin(y*3.1))-.34*Math.exp(-(((u-.36-.05*i)/.11)**2+((y-.17+.085*i)/.030)**2))
  for(let i=0;i<n;i++)M.patch((_,v,k)=>{const u=U[k],x=clamp(-G+2*G*(i+u)/n,-R+.001,R-.001),Y=sqrt(max(0,R*R-x*x)),y=mix(-Y,Y,v),e=min(u,1-u);return [x,y,devant(x),T9[i]*veine(i,u,y)*(e<.03?.22:e<.07?.62:1)*(1-.30*ease((hypot(x,y)-.40)/.06))]},9,14,h.wood,{out:[0,0,.6]})
  M.patch((u,v)=>{const a=tau*u,r=(G-.01)*v;return [r*sin(a),r*cos(a),.014,1.15+.25*sin(r*sin(a)*38)]},seg(40),5,h.wood,{out:[0,0,-.8]})
  M.patch((u,v)=>{const a=tau*u,[r,z,k]=[[G-.036,-.066,.6],[G-.022,-.082,1],[G+.004,-.080,1],[G+.012,-.060,1],[G+.012,.004,.9],[G-.012,.020,.7]][Math.round(v*5)];return [r*sin(a),r*cos(a),z,k]},seg(48),5,h.trim,{out:[0,0,.3]})
  for(const y of [.225,-.225]){const l=2*sqrt((G-.05)**2-y*y);M.tone=1.62;M.box(0,y,-.080,l,.078,.030,h.wood,0,{soft:.12});M.tone=1;for(const x of [-.33,-.12,.12,.33])for(const q of [-.018,.018])M.stud(x,y+q,-.097,.0105,h.trim,.7,6)}
  for(let i=0;i<8;i++){const a=tau*(i+.5)/8;M.stud((G-.012)*sin(a),(G-.012)*cos(a),-.084,.012,h.trim,.7,6)}
  M.patch((u,v)=>{const a=tau*u,r=mix(.092,.134,v)+.004*sin(a*5)+.003*sin(a*11),x=r*sin(a);return [x,r*cos(a),min(devant(x-.007),devant(x),devant(x+.007))-.0022,.9+.1*sin(a*7)]},seg(72),1,h.cloth,{out:[0,0,.6]})
  M.lathe(0,0,-.062,[[.040,0],[.038,.016],[.029,.025],[0,.027]],h.leather,0,seg(14),{rx:-PI/2})
  for(const y of [.1,-.1])M.box(0,y,.036,.3,.05,.018,h.leather);M.cyl(0,0,.09,.022,.022,.22,h.leather,0,8);return M}
 {const f0=forgeShield;forgeShield=(k,art)=>k==='couvercle'?couvercle():f0(k,art)}
 Object.defineProperty(wares.ecu.items,'couvercle',{enumerable:false,value:{name:'Couvercle de baril',price:0}})
}
//@@
